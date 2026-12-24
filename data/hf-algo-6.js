// Head First chapter for Analysis of Algorithms Lecture 6 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Decrease and conquer and its three types, insertion sort (slide, Lab 5, key and hole versions), selection sort (Lab 4), bubble sort (older slides, Lab 6), all of Sheet 3 question 8,
// which sort for which case, and what to write in the exam. The reader makes the passes himself; every pass and count is computed by sort( ) below (‡ = not on the slides).
(function () {
  const H = window.HF; H.chapters.algo = H.chapters.algo || {};
  const { html, T } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-algo6')) {
    const s = document.createElement('style'); s.id = 'hf-css-algo6';
    s.textContent = `
.hfb .hf-algo6-c .hf-code{ font-size:13px; line-height:1.38; padding:6px 9px; } .hfb .hf-algo6-c .hf-code > div{ min-height:1.38em; }
.hfb .hf-algo6-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-algo6-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); overflow-wrap:break-word; }
.hfb .hf-algo6-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); border-top:0; } .hfb .hf-algo6-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-algo6-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; } .hfb .hf-algo6-tb code{ font-family:var(--mono); font-size:13px; }
.hfb .hf-algo6-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; } .hfb .hf-algo6-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); min-width:0; }
.hfb .hf-algo6-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--hf-k); } .hfb .hf-algo6-two p{ margin:0; font-size:13.5px; line-height:1.34; color:var(--ink); } .hf-ar .hf-algo6-two p{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.52; }
.hfb .hf-algo6-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; } .hfb .hf-algo6-ol li{ position:relative; padding-left:27px; font-size:14px; line-height:1.34; color:var(--ink); }
.hfb .hf-algo6-ol li > i{ position:absolute; left:0; top:0; width:20px; height:20px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/20px var(--body); text-align:center; font-style:normal; }
.hf-ar .hf-algo6-ol li{ font-family:"IBM Plex Sans Arabic", var(--body); padding-left:0; padding-right:27px; line-height:1.52; } .hf-ar .hf-algo6-ol li > i{ left:auto; right:0; top:1px; } .hfb .hf-algo6-ol code{ font-family:var(--mono); font-size:.88em; background:var(--hf-grey); padding:0 3px; border-radius:3px; }
.hfb .hf-algo6-rows{ display:grid; gap:4px; align-content:start; direction:ltr; } .hfb .hf-algo6-ln{ display:grid; grid-template-columns:20px minmax(0,1fr); gap:5px; align-items:center; } .hfb .hf-algo6-ln > b{ font:800 13px/1 var(--body); color:var(--graphite); text-align:right; }
.hfb .hf-algo6-r{ display:grid; gap:2px; min-width:0; } .hfb .hf-algo6-r > *{ min-width:0; height:23px; box-sizing:border-box; padding:0; text-align:center; font:700 13px/20px var(--mono); border:1.5px solid var(--faint); border-radius:5px; background:var(--paper); color:var(--ink); }
.hfb .hf-algo6-r > button{ height:36px; line-height:32px; font-size:14.5px; cursor:pointer; border-color:var(--hf-line); } .hfb .hf-algo6-r > .s{ background:color-mix(in srgb, var(--hf-k) 18%, var(--paper)); border-color:color-mix(in srgb, var(--hf-k) 45%, var(--paper)); }
.hfb .hf-algo6-r > .v{ background:var(--hf-k); border-color:var(--hf-k); color:var(--paper); } .hfb .hf-algo6-r > .p{ border-color:var(--hf-red); box-shadow:0 0 0 1px var(--hf-red); }
.hfb .hf-algo6-msg{ margin:7px 0; min-height:44px; font-size:13.5px; line-height:1.38; color:var(--ink); background:var(--hf-grey); border-radius:6px; padding:6px 9px; } .hf-ar .hf-algo6-msg{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; min-height:56px; } .hfb .hf-algo6-msg.no{ box-shadow:inset 3px 0 0 var(--hf-red); } .hfb .hf-algo6-msg.ok{ box-shadow:inset 3px 0 0 var(--ok); }
.hfb .hf-algo6-bl{ display:grid; gap:6px; margin-top:7px; direction:ltr; } .hfb .hf-algo6-bl > div{ display:grid; grid-template-columns:20px minmax(0,1fr); gap:5px; align-items:center; } .hfb .hf-algo6-bl b{ font:800 14px/1 var(--body); color:var(--hf-k); } .hfb .hf-algo6-bl span{ display:flex; gap:5px; }
.hfb .hf-algo6-bl button{ flex:1 1 auto; min-height:32px; min-width:0; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); font:600 13px/1.1 var(--mono); padding:2px 4px; cursor:pointer; } .hfb .hf-algo6-bl button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); } .hfb .hf-algo6-bl button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-algo6-tf{ display:grid; gap:9px; direction:ltr; text-align:left; } .hfb .hf-algo6-tf .r{ display:grid; grid-template-columns:minmax(0,1fr) auto; gap:4px 8px; align-items:center; border-bottom:1px dotted var(--faint); padding-bottom:7px; }
.hfb .hf-algo6-tf .r p{ margin:0; font:600 14px/1.32 var(--body); color:var(--ink); } .hfb .hf-algo6-tf .r small{ display:block; font:600 12.5px/1.3 var(--body); color:var(--graphite); } .hfb .hf-algo6-tf .b{ display:flex; gap:5px; }
.hfb .hf-algo6-tf button{ width:38px; height:34px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); font:800 14px/1 var(--body); cursor:pointer; } .hfb .hf-algo6-tf button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); } .hfb .hf-algo6-tf button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-algo6-f{ margin:0; direction:ltr; text-align:center; font:700 15px/1.5 var(--mono); color:var(--ink); background:var(--hf-grey); border-radius:6px; padding:6px 8px; }
`;
    document.head.appendChild(s);
  }

  // the three sorts, exactly as in the notes; every element is { v: key, t: mark }, so equal keys can be told apart
  const lt = (x, y, desc) => desc ? x > y : x < y;
  const wrap = a => a.map(x => typeof x === 'object' ? x : { v: x, t: '' });
  // kind: ins | inse (tests >= : not stable) | sel | bub (Lab 6 code) | bubf (slides' code with the swapped flag)
  // rows[k] = the array after pass k, with c comparisons, m shifts or swaps, the sorted part [lo, hi], hot = the places that changed
  function sort(kind, arr, { desc = false, right = false } = {}) {
    const a = wrap(arr), n = a.length, rows = [{ a: a.slice(), c: 0, m: 0, lo: 0, hi: -1, hot: [] }];
    const put = (c, m, lo, hi, hot, x) => rows.push(Object.assign({ a: a.slice(), c, m, lo, hi, hot }, x));
    if (kind === 'ins' || kind === 'inse') {
      rows[0].lo = right ? n - 1 : 0; rows[0].hi = right ? n - 1 : 0;
      for (let p = 1; p < n; p++) {
        const i = right ? n - 1 - p : p, d = right ? 1 : -1, v = a[i]; let j = i + d, c = 0, m = 0;
        while (j >= 0 && j < n) { c++; const go = right ? lt(a[j].v, v.v, desc) : lt(v.v, a[j].v, desc) || (kind === 'inse' && v.v === a[j].v); if (!go) break; a[j - d] = a[j]; m++; j += d; }
        a[j - d] = v; put(c, m, right ? i : 0, right ? n - 1 : i, [j - d], { v, from: i, to: j - d });
      }
    } else if (kind === 'sel') {
      for (let p = 1; p < n; p++) {
        const i = right ? n - p : p - 1; let s = i, c = 0;
        if (right) for (let j = i - 1; j >= 0; j--) { c++; if (lt(a[s].v, a[j].v, desc)) s = j; } else for (let j = i + 1; j < n; j++) { c++; if (lt(a[j].v, a[s].v, desc)) s = j; }
        const v = a[s], u = a[i]; a[s] = u; a[i] = v;
        put(c, s === i ? 0 : 1, right ? (p === n - 1 ? 0 : i) : 0, right ? n - 1 : p === n - 1 ? n - 1 : i, s === i ? [i] : [i, s], { v, u, from: s, to: i });
      }
    } else {
      const flag = kind === 'bubf';
      for (let i = 0; i < (flag ? n : n - 1); i++) {
        let c = 0, m = 0; const hot = new Set();
        for (let j = 0; j < (flag ? n - 1 : n - 1 - i); j++) { c++; if (lt(a[j + 1].v, a[j].v, desc)) { const x = a[j]; a[j] = a[j + 1]; a[j + 1] = x; m++; hot.add(j); hot.add(j + 1); } }
        const stop = flag && !m; put(c, m, stop || (!flag && i === n - 2) ? 0 : n - 1 - i, n - 1, m ? [n - 1 - i] : [], { v: a[n - 1 - i], stop });
        if (stop) break;
      }
    }
    return rows;
  }
  const txt = r => r.a.map(x => x.v + x.t).join(' '), sum = (rows, k) => rows.reduce((s, r) => s + r[k], 0);

  const N = s => s.trim().split(/\s+/).map(Number);
  const S3 = N('53 86 30 99 15 76 45 64 21 92'), F12 = N('23 78 45 8 32 56'), L4 = N('7 4 5 9 8 2 1'), L5 = N('4 3 2 10 12 1 5 6'), OL8 = N('14 33 27 10 35 19 42 44'), B5 = N('14 33 27 35 10'), L6 = N('7 6 4 3');
  const Cells = ({ r, plain }) => html`<span className="hf-algo6-r" style=${{ gridTemplateColumns: `repeat(${r.a.length}, minmax(0,1fr))` }}>${r.a.map((x, j) => html`<span key=${j} className=${plain ? '' : r.hot[0] === j ? 'v' : r.hot.includes(j) ? 'p' : j >= r.lo && j <= r.hi ? 's' : ''}>${x.v + x.t}</span>`)}</span>`;
  // the array after each pass; from / to choose the rows
  const Rows = ({ kind, arr, o, from = 0, to = 99 }) => html`<div className="hf-algo6-rows hf-in">${sort(kind, arr, o).map((r, p) => p < from || p > to ? null : html`<div key=${p} className="hf-algo6-ln"><b>${p}</b><${Cells} r=${r} /></div>`)}</div>`;

  // work on paper, then open one pass at a time
  function Paper({ id, kind, arr, o, n }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id, 0), rows = sort(kind, arr, o).slice(0, n + 1);
    return html`<div className="hf-in"><div className="hf-algo6-rows" style=${{ minHeight: (n + 1) * 27 - 4 + 'px' }}>${rows.slice(0, k + 1).map((r, p) => html`<div key=${p} className="hf-algo6-ln"><b>${p}</b><${Cells} r=${r} plain=${!p} /></div>`)}</div>
      <div className="hf-row" style=${{ marginTop: '7px' }}><button className="hf-btn solid" disabled=${k >= n} onClick=${() => setK(k + 1)}>${ar ? 'ورّيني الـ pass الجاية' : 'Show the next pass'}</button><button className="hf-btn" disabled=${!k} onClick=${() => setK(0)}>${ar ? 'من الأول' : 'Hide'}</button><span className="hf-score"><bdi dir="ltr">${k} / ${n}</bdi></span></div></div>`;
  }

  // you are the sort: tap the place (insertion), the element to swap (selection), or decide each pair (bubble)
  function DoPass({ id, kind, arr, o = {}, n }) {
    const ar = useAr(), [st, setSt] = H.K.useSlot(id, { k: 0, j: 0, a: null, e: 0, msg: null }), rows = sort(kind, arr, o), max = n || rows.length - 1, bub = kind === 'bub', done = st.k >= max, cur = rows[st.k], nx = rows[st.k + 1], len = arr.length;
    const now = st.a || cur.a.map(x => x.v), up = x => setSt(Object.assign({}, st, x)), bad = (en, arb) => up({ e: st.e + 1, msg: [0, en, arb] });
    const good = () => { const r = nx, last = st.k + 1 >= max, f = r.v.v; up({ k: st.k + 1, j: 0, a: null, msg: [1, (kind === 'ins' ? `Yes. ${f}: ${r.c} comparison${r.c > 1 ? 's' : ''}, ${r.m} shift${r.m === 1 ? '' : 's'}.` : kind === 'sel' ? (r.m ? `Yes. ${f} is swapped with ${r.u.v}.` : `Yes. ${f} is already in place, and the row is still written.`) : `Pass ${st.k + 1} is finished: ${f} is in place.`) + (last ? ' Done!' : ''), (kind === 'ins' ? `صح. الـ ${f}: عدد المقارنات ${r.c} والزحزحات ${r.m}.` : kind === 'sel' ? (r.m ? `صح. الـ ${f} اتبدل مع ${r.u.v}.` : `صح. الـ ${f} مكانه أصلًا، وبرضه بنكتب السطر.`) : `خلصت pass رقم ${st.k + 1}، والـ ${f} في مكانه.`) + (last ? ' خلصنا!' : '')] }); };
    const tap = j => {
      if (done) return; const a = cur.a.map(x => x.v);
      if (kind === 'ins') { const v = nx.v.v, q = nx.to; if (j === q) return good(); if (j > nx.from) return bad(`Only the place of ${v} is decided now. The right part is not touched.`, `دلوقتي بنحدد مكان ${v} بس. الجزء اليمين مش بنلمسه.`); return j > q ? bad(`Not yet: ${a[j - 1]} is still greater than ${v}, so go on to the left.`, `لسه: الـ ${a[j - 1]} أكبر من ${v}، فكمّل شمال.`) : bad(`Too far: ${a[j]} is not greater than ${v}, so it does not move.`, `زيادة عن اللزوم: الـ ${a[j]} مش أكبر من ${v}، فمش هيتحرك.`); }
      if (j === nx.from) return good(); if (j < st.k) return bad(`${a[j]} is in the sorted part. It is final.`, `الـ ${a[j]} في الجزء المترتب، وده نهائي.`); return bad(`${a[j]} is not the smallest of the unsorted part. Look again.`, `الـ ${a[j]} مش الأصغر في اللي لسه. دوّر تاني.`);
    };
    const pair = sw => { const a = now.slice(), x = a[st.j], y = a[st.j + 1], g = x > y; if (sw !== g) return bad(g ? `${x} is greater than ${y}: they are not in order.` : `${x} and ${y} are in order.`, g ? `الـ ${x} أكبر من ${y}، يبقى ترتيبهم غلط.` : `الـ ${x} والـ ${y} ترتيبهم صح.`); if (g) { a[st.j] = y; a[st.j + 1] = x; } if (st.j >= len - 2 - st.k) return good(); up({ a, j: st.j + 1, msg: [1, g ? `Swapped: ${y} ${x}.` : `${x} and ${y} stay.`, g ? `اتبدلوا، والـ ${x} اتحرك يمين.` : `الـ ${x} والـ ${y} زي ما هم.`] }); };
    const ask = done ? (ar ? 'كل الـ passes خلصت.' : 'All the passes are done.') : kind === 'ins' ? (ar ? `الدور على <b>${nx.v.v}</b>. اضغط على <b>المكان</b> اللي هيقف فيه.` : `The next element is <b>${nx.v.v}</b>. Tap the <b>place</b> where it goes.`) : kind === 'sel' ? (ar ? `في pass رقم ${st.k + 1}: اضغط على العنصر اللي هيروح للمكان رقم ${st.k + 1}.` : `Pass ${st.k + 1}: tap the element that goes to place ${st.k + 1}.`) : (ar ? `في pass رقم ${st.k + 1}: تعمل إيه في الاتنين اللي باللون الأحمر؟` : `Pass ${st.k + 1}: what do you do with the red pair?`);
    const cls = j => bub ? (!done && (j === st.j || j === st.j + 1) ? 'p' : j >= cur.lo && j <= cur.hi ? 's' : '') : !done && kind === 'ins' && j === nx.from ? 'v' : j >= cur.lo && j <= cur.hi ? 's' : '';
    return html`<div className="hf-in"><div className="hf-algo6-rows" style=${{ minHeight: max * 27 + 40 + 'px' }}>${rows.slice(0, st.k + (done ? 1 : 0)).map((r, p) => html`<div key=${p} className="hf-algo6-ln"><b>${p}</b><${Cells} r=${r} plain=${!p} /></div>`)}
        ${done ? null : html`<div className="hf-algo6-ln"><b>${st.k}</b><span className="hf-algo6-r" style=${{ gridTemplateColumns: `repeat(${len}, minmax(0,1fr))` }}>${now.map((x, j) => bub ? html`<span key=${j} className=${cls(j)}>${x}</span>` : html`<button key=${j} className=${cls(j)} onClick=${() => tap(j)}>${x}</button>`)}</span></div>`}</div>
      <p className=${'hf-algo6-msg' + (st.msg ? st.msg[0] ? ' ok' : ' no' : '')} dir=${ar ? 'rtl' : 'ltr'}>${st.msg ? html`${T(ar ? st.msg[2] : st.msg[1])}<br />` : null}${T(ask)}</p>
      <div className="hf-row">${bub ? html`<button className="hf-btn solid" disabled=${done} onClick=${() => pair(true)}>${ar ? 'بدّل' : 'Swap'}</button><button className="hf-btn solid" disabled=${done} onClick=${() => pair(false)}>${ar ? 'سيبهم' : 'Leave'}</button>` : html`<button className="hf-btn" disabled=${done} onClick=${good}>${ar ? 'اعملها إنت' : 'Do it for me'}</button>`}<button className="hf-btn" onClick=${() => setSt({ k: 0, j: 0, a: null, e: 0, msg: null })}>${ar ? 'من الأول' : 'Again'}</button><span className="hf-score">${ar ? 'غلطات ' : 'misses '}<bdi>${st.e}</bdi></span></div></div>`;
  }

  // fill the blanks of a pseudocode: qs = [options, right one, why, Arabic why]
  function Blanks({ id, lines, qs }) {
    const ar = useAr(), [pick, setPick] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null), L = last == null ? null : qs[last];
    return html`<div className="hf-algo6-c hf-in"><${H.K.Code} lines=${lines} /><div className="hf-algo6-bl">${qs.map((q, j) => html`<div key=${j}><b>${'①②③④'[j]}</b><span>${q[0].map((x, z) => html`<button key=${z} aria-pressed=${String(pick[j] === z)} className=${pick[j] !== z ? '' : z === q[1] ? 'ok' : 'no'} onClick=${() => { setPick(Object.assign({}, pick, { [j]: z })); setLast(j); }}>${x}</button>`)}</span></div>`)}</div>
      <p className="hf-algo6-msg" dir=${ar ? 'rtl' : 'ltr'}>${!L ? (ar ? 'اختار اللي يتحط في كل فراغ.' : 'Choose what goes in each blank.') : T((pick[last] === L[1] ? (ar ? 'صح. ' : 'Right. ') : (ar ? 'لأ. ' : 'No. ')) + (ar ? L[3] : L[2]))}</p></div>`;
  }

  // several of the doctors' True / False questions together: tap T or F, one place for the reason
  function TrueFalse({ id, qs }) {
    const ar = useAr(), [pick, setPick] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null), L = last == null ? null : qs[last], p = pick[last];
    return html`<div><div className="hf-algo6-tf hf-in">${qs.map(([q], j) => html`<div key=${j} className="r"><p><small className="src">${q.src || (ar ? 'سؤال تدريب' : 'Practice')}</small>${T(q.q)}</p><span className="b">${['T', 'F'].map((x, k) => html`<button key=${x} aria-label=${k ? 'False' : 'True'} aria-pressed=${String(pick[j] === k)} className=${pick[j] == null ? '' : k === q.a ? 'ok' : k === pick[j] ? 'no' : ''} onClick=${() => { if (pick[j] == null) setPick(Object.assign({}, pick, { [j]: k })); setLast(j); }}>${x}</button>`)}</span></div>`)}</div>
      <p className="hf-algo6-msg" style=${{ minHeight: '80px' }} dir=${ar ? 'rtl' : 'ltr'}>${!L ? (ar ? 'اختار T أو F، والسبب هيظهر هنا.' : 'Tap T or F. The reason appears here.') : T(ar && L[1] && L[1][p] ? L[1][p] : L[0].o[p][1])}</p></div>`;
  }

  const LINES = {
    v: ['for i = 1 to n - 1 do', '  v = A[i]', '  j = i - 1', '  while j >= 0 and A[j] > v do', '    A[j + 1] = A[j]', '    j = j - 1', '  A[j + 1] = v'],
    key: ['Insertion-Sort(A)   // from 1', 'for j = 2 to A.length', '  key = A[j]', '  i = j - 1', '  while i > 0 and A[i] > key', '    A[i + 1] = A[i]', '    i = i - 1', '  A[i + 1] = key'],
    hole: ['for i = 1 to length(A) - 1 do:', '  valueToInsert = A[i]', '  holePosition = i', '  while holePosition > 0 and', '    A[holePosition-1] >', '           valueToInsert do:', '    A[holePosition] =', '           A[holePosition-1]', '    holePosition = holePosition-1', '  end while', '  A[holePosition] = valueToInsert', 'end for'],
    java5: ['public static void Sort(int arr[])', '{', '  int i, j, key;', '  for (i=1; i < arr.length; i++)', '  {', '    key = arr[i];', '    j = i - 1;', '    while (j >= 0 && key < arr[j])', '    {', '      arr[j + 1] = arr[j];', '      j--;', '    }', '    arr[j + 1] = key;', '  }', '}'],
    sel: ['procedure selection sort', '  list : array of items', '  n    : size of list', '  for i = 1 to n - 1', '    min = i', '    for j = i + 1 to n', '      if list[j] < list[min] then', '        min = j', '      end if', '    end for', '    if min != i then', '      swap list[min] and list[i]', '    end if', '  end for', 'end procedure'],
    java4: ['public static void Sort(int arr[])', '{', '  int min;', '  for (int i=0;i<arr.length-1;i++)', '  {', '    min = i;', '    for (int j=i+1;', '         j < arr.length; j++)', '      if (arr[j] < arr[min])', '        min = j;', '    int temp = arr[min];', '    arr[min] = arr[i];', '    arr[i] = temp;', '  }', '}'],
    bub: ['procedure bubbleSort(list)', '  loop = list.count', '  for i = 0 to loop-1 do:', '    swapped = false', '    for j = 0 to loop-2 do:', '      if list[j] > list[j+1] then', '        swap(list[j], list[j+1])', '        swapped = true', '      end if', '    end for', '    if (not swapped) then', '      break', '    end if', '  end for', '  return list', 'end procedure'],
    java6: ['public static void BubbleSort(', '                    int a[])', '{', '  int i, j, temp;', '  for (i=0; i < a.length-1; i++)', '    for (j=0; j<a.length-i-1; j++)', '      if (a[j + 1] < a[j])', '      {', '        temp = a[j];', '        a[j] = a[j + 1];', '        a[j + 1] = temp;', '      }', '}'],
    short: ['begin BubbleSort(list)', '  for all elements of list', '    if list[i] > list[i+1]', '      swap(list[i], list[i+1])', '    end if', '  end for', '  return list', 'end BubbleSort'],
    selR: ['SelectionRight(A[0..n-1])', 'for i = n - 1 down to 1', '  max = i', '  for j = i - 1 down to 0', '    if A[j] > A[max]', '      max = j', '  swap A[i] and A[max]'],
    insR: ['InsertionRight(A[0..n-1])', 'for i = n - 2 down to 0', '  v = A[i]', '  j = i + 1', '  while j <= n - 1 and A[j] < v', '    A[j - 1] = A[j]', '    j = j + 1', '  A[j - 1] = v']
  };

  H.chapters.algo[6] = {
    title: 'Insertion, Selection and Bubble Sort', kicker: 'Chapter 6', run: 'the three simple sorts',
    ar: { title: 'الـ insertion والـ selection والـ bubble sort', kicker: 'الفصل 6', run: 'التلات sorts البسيطة' },
    pages(K, kit) {
      const { H1, H2, H3, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Fig, Sort, Match, MCQ, Reveal, Gap, UL, Go } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 6), arL = (window.AR && window.AR.algo && window.AR.algo.lectures && window.AR.algo.lectures[6]) || {}, arQ = arL.quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' questions (with src) and our practice questions (without)
      const find = (re, src) => lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src);
      const ask = (id, re, src) => { const i = find(re, src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const mq = (id, re) => ask(id, re, true), pq = (id, re) => ask(id, re, false), PQ = t('Practice question', 'سؤال تدريب');
      const tf = (id, res) => html`<${TrueFalse} id=${id} qs=${res.map(re => { let i = find(re, true); if (i < 0) i = find(re, false); return [lec.quiz[i], arQ[i]]; })} />`;
      const secs = lec.notes.map((s, i) => (A && arL.notes && arL.notes[i] && arL.notes[i].h) || s.h);
      let secWas = -1;
      const page = (el, sec) => { const go = typeof sec === 'number' && sec !== secWas; if (go) secWas = sec; return { el, sec: typeof sec === 'number' ? (go ? secs[sec] : undefined) : sec }; };
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const Code = ({ lines }) => html`<div className="hf-algo6-c"><${K.Code} lines=${lines} /></div>`;
      const OL = ({ items }) => html`<ol className="hf-algo6-ol hf-in">${items.map((x, i) => html`<li key=${i}><i>${i + 1}</i>${T(x)}</li>`)}</ol>`;
      const TB = ({ cols, rows, ltr }) => html`<div className="hf-algo6-tb hf-in" dir=${ltr ? 'ltr' : null} style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-algo6-two hf-in">${[a, b].map((x, i) => html`<div key=${i}><b className="t">${T(x[0])}</b><p>${T(x[1])}</p></div>`)}</div>`;
      const F = ({ children }) => html`<p className="hf-algo6-f hf-in">${children}</p>`;
      const N2 = 'O(n<sup>2</sup>)', n2 = A ? '<bdi dir="ltr">O(n<sup>2</sup>)</bdi>' : N2;
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('Take five playing cards in your hand, not sorted. Sort them. Now say in words what your hands did, so exactly that a computer could repeat it.', 'امسك خمس ورقات كوتشينة مش مترتبين ورتّبهم. دلوقتي قول إيديك عملت إيه بالظبط، بحيث كمبيوتر يقدر يكررها.')}</${Box}>
          <${Reveal} id="b0">${S('Did you pick the next card and <b>push it into its place</b>? That is insertion sort. Did you look for the <b>smallest</b> card first? That is selection sort. You already know this chapter.', 'خدت الورقة اللي عليها الدور و<b>دخّلتها في مكانها</b>؟ دي insertion sort. دوّرت على <b>الأصغر</b> الأول؟ دي selection sort. يعني إنت عارف الفصل أصلًا.')}</${Reveal}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>You do the passes.</b> Tap, or write on paper first.', '<b>إنت اللي هتعمل الـ passes.</b> اضغط، أو اكتب على ورقة الأول.')}</span></div>
            <div className="row"><span className="mk">‡</span><span>${X('True, but not on the slides, or the slide has a mistake.', 'معلومة صح بس مش في السلايدز، أو السلايد فيه غلطة.')}</span></div>
          </div>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open"><div className="hf-chap"><span className="n">6</span><span className="t">${t('insertion, selection, bubble', 'الـ insertion والـ selection والـ bubble')}</span></div></div>
          <${H1}>${t('One less to worry about', 'واحد أقل، وهمّ أقل')}</${H1}>
          <${Talk} who="dev">${X('Ten numbers to sort. Too many!', 'عندي 10 أرقام عايز أرتبهم. كتير أوي!')}</${Talk}>
          <${Talk} who="cpu" flip=${true}>${X('Then sort nine, and put the last one in its place.', 'طيب رتّب تسعة، وحط الأخير في مكانه.')}</${Talk}>
          <${Box} kind="exam" title=${t('Why this chapter pays', 'الفصل ده بيجيب درجات')}>${S('"Describe the pseudocode" of one simple sort is worth <b>5 marks</b>: insertion in 2024/25, selection and bubble in the two 2023/24 papers. The worst cases are in the MCQ and T/F of every paper.', 'سؤال <b>اكتب الـ pseudocode</b> لواحدة منهم عليه <b>5 درجات</b>: الـ insertion في 24/25، والـ selection والـ bubble في امتحانين 23/24. وأسوأ حالة بتيجي MCQ و T/F في كل امتحان.')}</${Box}>`, 0),

        page(html`
          <${H2}>${t('Decrease and conquer', 'صغّر المسألة وحلّها')}</${H2}>
          <${OL} items=${A ? ['نعمل <b>Reduce</b>: نصغّر المسألة لنسخة أصغر من <b>نفس المسألة</b>.', 'نعمل <b>Solve</b>: نحل النسخة الصغيرة.', 'نعمل <b>Extend</b>: نكمّل حل الصغيرة لحد ما يبقى حل المسألة الأصلية.'] : ['<b>Reduce</b> the problem instance to a smaller instance of the <b>same problem</b>.', '<b>Solve</b> the smaller instance.', '<b>Extend</b> the solution of the smaller instance to obtain the solution to the original instance.']} />
          <${Two} a=${A ? ['Top-down', 'بالـ recursion: المسألة الكبيرة بتنادي على الأصغر.'] : ['Top-down', 'With recursion: the big problem calls the smaller one.']} b=${A ? ['Bottom-up', 'بـ loop: بتبدأ من الصغيرة وتكبر.'] : ['Bottom-up', 'With a loop: start from the small instance and grow.']} />
          <${Box} kind="watch">${S('It has two more names: the <b>inductive</b> approach and the <b>incremental</b> approach.', 'ليها اسمين تانيين لازم تحفظهم: <b>inductive</b> و <b>incremental</b>.')}</${Box}>
          ${S('<b>Not the same as divide and conquer:</b> that one solves <b>several</b> subproblems (merge sort: two halves). Here we go down to <b>one</b> smaller instance only ‡.', '<b>الفرق عن divide and conquer:</b> هناك بنحل <b>كذا</b> مسألة أصغر (الـ merge sort بتحل نصين). هنا بننزل لمسألة <b>واحدة</b> بس ‡.')}`, 0),

        page(html`
          <${H2}>${t('Smaller by how much?', 'أصغر بقد إيه؟')}</${H2}>
          <${TB} cols="1.25fr 1fr 1fr" rows=${A ? [['النوع', 'بيصغر قد إيه', 'مثال'], ['بمقدار ثابت (by a constant)', 'غالبًا 1', 'الـ insertion sort'], ['بنسبة ثابتة (by a constant factor)', 'غالبًا النص', 'الـ binary search'], ['حجم متغير (variable-size)', 'بيختلف كل خطوة', 'الـ gcd بتاعة Euclid ‡']] : [['Type', 'How much smaller?', 'Example'], ['Decrease by a constant', 'usually by 1', 'insertion sort'], ['Decrease by a constant factor', 'usually by half', 'binary search'], ['Variable-size', 'changes from step to step', "Euclid's gcd ‡"]]} />
          ${S("The slide gives no example for variable-size. The usual one is Euclid ‡:", 'السلايد من غير مثال للنوع المتغير. والمشهور هو Euclid ‡:')}
          <${F}>gcd(m, n) = gcd(n, m mod n)</${F}>
          <${Box} kind="watch">${S('Lecture 3 also lists binary search under <b>divide and conquer</b>. Both are used in the course. If the question is about the types of <b>decrease</b>, write <b>constant factor</b>.', 'محاضرة 3 حاطة الـ binary search كمان مع الـ <b>divide and conquer</b>. الاتنين مستخدمين في المادة. لو السؤال عن أنواع الـ <b>decrease</b> اكتب <b>constant factor</b>.')}</${Box}>`, 1),

        page(html`<${Fig} name="al-6-types" head=${t('What is left after each step', 'اللي بيفضل بعد كل خطوة')} />`, 1),

        page(html`
          <${H2}>${t('Insertion sort: the idea', 'الـ insertion sort: الفكرة')}</${H2}>
          <${Def}>${X('To sort array A[0..n-1], sort A[0..n-2] recursively and then <b>insert A[n-1] in its proper place</b> among the sorted A[0..n-2].', 'عشان نرتب <bdi dir="ltr">A[0..n-1]</bdi>، نرتب <bdi dir="ltr">A[0..n-2]</bdi> الأول، وبعدها <b>ندخّل <bdi dir="ltr">A[n-1]</bdi> في مكانه المناسب</b> وسط المترتبين.')}</${Def}>
          ${S('In words: it works like sorting <b>playing cards in your hands</b>. The array is virtually split into a <b>sorted</b> part and an <b>unsorted</b> part. Values from the unsorted part are picked and placed at the correct position in the sorted part.', 'بالكلام: زي ترتيب <b>ورق الكوتشينة في إيدك</b>. الـ array متقسمة في خيالنا لجزء <b>مترتب</b> وجزء <b>لسه</b>. بناخد قيمة من اللي لسه ونحطها في مكانها الصح في المترتب.')}
          <${Rows} kind="ins" arr=${F12} from=${2} to=${3} />
          ${S('Pass 3 took 8 from the right part and pushed it in front of 23, 45 and 78.', 'الـ pass التالتة خدت 8 من الجزء اليمين ودخّلتها قبل 23 و 45 و 78.')}
          <${Talk} who="dev">${X('So the left hand is always sorted, and the right hand waits.', 'يعني الشمال مترتب دايمًا، واليمين مستني دوره.')}</${Talk}>`, 2),

        page(html`
          <${H2}>${t('The code, line by line', 'الكود سطر سطر')}</${H2}>
          <${Code} lines=${LINES.v} />
          <${UL} items=${A ? ['الـ <code>v</code> شايلة العنصر اللي هيدخل، والـ <code>j</code> بتبدأ من اللي قبله.', 'طول ما <code>A[j]</code> أكبر من <code>v</code>، <b>زحزحه</b> مكان لليمين وروح شمال.', 'لما الـ loop تقف، المكان الفاضي هو <code>j + 1</code>. حط <code>v</code> فيه.'] : ['<code>v</code> holds the element to insert. <code>j</code> starts just before it.', 'While <code>A[j]</code> is greater than v, <b>shift</b> it one place right and go left.', 'When the loop stops, the hole is at <code>j + 1</code>. Put v there.']} />
          ${S('This is the recursive idea written <b>bottom-up</b>. The new slides give only the idea; the code is the one of the older slides and Lab 5, with indexes from 0 ‡.', 'دي نفس الفكرة بس مكتوبة <b>bottom-up</b>. السلايدز الجديدة فيها الفكرة بس، والكود بتاع السلايدز القديمة و Lab 5 والعد من صفر ‡.')}`, 2),

        page(html`
          <${Box} kind="brain">${S('Why does i start at 1 and not at 0? And why is <code>j >= 0</code> written <b>before</b> <code>A[j] > v</code>?', 'ليه الـ i بتبدأ من 1 مش من صفر؟ وليه <code>j >= 0</code> مكتوبة <b>قبل</b> <code>A[j] > v</code>؟')}</${Box}>
          <${Reveal} id="b-why">${S('One element alone is <b>already sorted</b>, so we start with the second one. That leaves <b>n - 1 passes</b>.', 'العنصر الواحد لوحده <b>مترتب أصلًا</b>، فبنبدأ بالتاني. وعشان كده عدد الـ passes هو <bdi dir="ltr"><b>n - 1</b></bdi>.')}${S('When v is the smallest so far, j becomes -1. The first test stops the loop there, before anyone reads A[-1].', 'لما v تبقى أصغر واحد لحد دلوقتي، الـ j بتوصل <bdi dir="ltr">-1</bdi>. الشرط الأول بيوقّف الـ loop قبل ما حد يقرا <bdi dir="ltr">A[-1]</bdi>.')}</${Reveal}>
          <${Talk} who="lens">${X('A common slip: starting at i = 0. Then j is -1 at once and the first round does nothing.', 'غلطة شائعة: يبدأ من صفر. ساعتها الـ j بتبقى <bdi dir="ltr">-1</bdi> على طول، وأول لفة مش بتعمل حاجة.')}</${Talk}>
          <${Talk} who="cpu" flip=${true}>${X('Not wrong, only a wasted round.', 'مش غلط، بس لفة ضايعة.')}</${Talk}>`, 2),

        page(html`<${Fig} name="al-6-insert" head=${t('Inside one pass', 'جوه pass واحدة')} />`, 3),

        page(html`
          <${H2}>${t('Figure 12-8, all the passes', 'رسمة ⁦12-8⁩ بكل الـ passes')}</${H2}>
          ${S('The figure shows a <b>wall</b> after 23: sorted on the left, unsorted on the right. The arrow takes 78, the first unsorted element. The slide stops there; here is the rest.', 'الرسمة فيها <b>حيطة</b> بعد 23: الشمال مترتب واليمين لسه. السهم بياخد 78، أول عنصر لسه. السلايد وقفت هنا، ودي البقية.')}
          <${Rows} kind="ins" arr=${F12} />
          <${UL} items=${A ? ['الـ 78: مفيش زحزحة. والـ 45: زحزحت 78.', 'الـ 8: زحزحت 78 و 45 و 23. والـ 32: زحزحت 78 و 45.', 'الـ 56: زحزحت 78.'] : ['78: no shift. 45: shift 78.', '8: shift 78, 45, 23. 32: shift 78, 45.', '56: shift 78.']} />
          ${(r => S(`In all: 5 passes, <b>${sum(r, 'm')} shifts</b>, <b>${sum(r, 'c')} comparisons</b> of A[j] with v. The worst case for n = 6 is 15.`, `المجموع: 5 passes و <b>${sum(r, 'm')} زحزحات</b> و <b>${sum(r, 'c')} مقارنة</b>. وأسوأ حالة مع 6 عناصر 15.`))(sort('ins', F12))}`, 3),

        page(html`<${Box} kind="exam">${mq('q-fig', /^Insertion sort on the list of the slide figure/)}</${Box}>
          <${Box} kind="brain">${S('After 3 passes the first four are sorted. Are they in their <b>final</b> places?', 'بعد 3 passes أول أربعة مترتبين. هل هم في أماكنهم <b>النهائية</b>؟')}<${Reveal} id="b-final">${S('No. 32 and 56 will still enter between them.', 'لأ. الـ 32 والـ 56 لسه هيدخلوا بينهم.')}</${Reveal}></${Box}>`, 3),

        page(html`
          <${H2}>${t('You are the insertion sort', 'إنت الـ insertion sort')}</${H2}>
          ${S('The list of Lab 5.', 'أرقام Lab 5.')}
          <${DoPass} id="do-ins" kind="ins" arr=${L5} />`, 5),

        page(html`
          <${H2}>${t('Lab 5: the six steps', 'خطوات Lab 5 الستة')}</${H2}>
          <${OL} items=${A ? ['لو ده أول عنصر، يبقى مترتب خلاص.', 'خد العنصر اللي بعده.', 'قارنه بكل العناصر في الجزء المترتب.', 'زحزح كل اللي في المترتب و<b>أكبر</b> من القيمة دي.', 'دخّل القيمة.', 'كرر لحد ما القايمة تترتب.'] : ['If it is the first element, it is already sorted.', 'Pick the next element.', 'Compare with all the elements in the sorted sub-list.', 'Shift all the elements in the sorted sub-list that are <b>greater</b> than the value to be sorted.', 'Insert the value.', 'Repeat until the list is sorted.']} />
          ${S('In the lab figure the inserted element is green and the ones it passes are red. 10 and 12 needed one comparison and no shift. 1 had the longest way: it passed 2, 3, 4, 10 and 12.', 'في رسمة الـ lab العنصر اللي بيدخل أخضر واللي بيعدي عليهم أحمر. الـ 10 والـ 12 مقارنة واحدة من غير زحزحة. والـ 1 مشواره أطول: عدّى على 2 و 3 و 4 و 10 و 12.')}
          <${Hand}>${t('these six steps are an exam answer too', 'الست خطوات دول إجابة امتحان برضه')}</${Hand}>`, 5),

        page(html`
          <${H3}>${t('The same thing in Java (Lab 5)', 'نفس الكلام بـ Java من Lab 5')}</${H3}>
          <${Code} lines=${LINES.java5} />
          ${S('main reads the size and the elements with Scanner, calls Sort(arr), and prints "Array After Sorting": 1 2 3 4 5 6 10 12.', 'الـ main بتقرا العدد والعناصر بالـ Scanner، وتنادي Sort، وتطبع الناتج مترتب: <bdi dir="ltr">1 2 3 4 5 6 10 12</bdi>.')}
          ${S('The lab ends with O(n<sup>2</sup>) for the worst case. That line says "Selection Sort" by mistake ‡.', `الـ lab خلصان بإن أسوأ حالة ${n2}. السطر ده مكتوب فيه Selection Sort بالغلط ‡.`)}`, 5),

        page(html`
          <${H2}>${t('How much work?', 'شغل قد إيه؟')}</${H2}>
          <${Two} a=${A ? ['الأسوأ', `الـ array <b>بالعكس</b>: كل عنصر بيعدي على كل اللي قبله. مع 10 عناصر: 45. ${n2}`] : ['Worst case', '<b>Reverse order</b>: every new element passes all the sorted ones. n = 10: 45. O(n<sup>2</sup>)']} b=${A ? ['الأحسن', 'الـ array <b>مترتبة</b>: مقارنة واحدة لكل عنصر ومفيش زحزحة. <bdi dir="ltr">O(n)</bdi>'] : ['Best case', '<b>Already sorted</b>: one comparison for each element, no shift. O(n)']} />
          <${F}>1 + 2 + ... + (n-1) = n(n-1)/2</${F}>
          <${F}>best = n - 1</${F}>
          <${UL} items=${A ? ['<b>سريعة كمان لو الـ array شبه مترتبة</b>.', `المتوسط برضه ${n2}، فهي مش مناسبة للبيانات الكبيرة.`] : ['It is <b>also fast on almost sorted arrays</b>.', 'Average: O(n<sup>2</sup>) too, so it is not for large data sets.']} />
          <${Reveal} id="b-54321" label=${t('Try 5 4 3 2 1 and 1 2 3 4 5, then look', 'جرّب مترتبة ومعكوسة وبعدها بص')}>${S(`5 4 3 2 1: ${sum(sort('ins', [5, 4, 3, 2, 1]), 'c')} comparisons. 1 2 3 4 5: ${sum(sort('ins', [1, 2, 3, 4, 5]), 'c')}.`, `المعكوسة <bdi dir="ltr">5 4 3 2 1</bdi> عملت ${sum(sort('ins', [5, 4, 3, 2, 1]), 'c')} مقارنات. والمترتبة ${sum(sort('ins', [1, 2, 3, 4, 5]), 'c')} بس.`)}</${Reveal}>`, 4),

        page(html`
          <${H3}>${t('Its good character', 'أخلاقها الحلوة')}</${H3}>
          <${UL} items=${A ? ['المساحة <b>in-place</b>: مش محتاجة بره الـ array غير المتغير v.', 'هي <b>stable</b>: الشرط أكبر من <b>بس</b>، فالعنصر عمره ما بيعدي على واحد مساوي له.', 'السلايد بتقول <b>best elementary sorting algorithm overall</b>، يعني أحسن واحدة في الطرق البسيطة.', 'هي الاختيار للـ arrays الصغيرة. الـ quick sort نفسها بتحوّل عليها في الملفات الصغيرة.'] : ['Space: <b>in-place</b>. Outside the array it needs only the variable v.', 'Stability: <b>yes, stable</b>. The test is strictly greater, so an element never passes an equal one.', 'The slide calls it the <b>best elementary sorting algorithm overall</b>.', 'It is the choice for small arrays: quick sort itself switches to it on small sub files.']} />
          <${Box} kind="brain">${S('The left part is sorted. Could <b>binary search</b> find the place of v? Would the sort become O(n log n)?', 'الجزء الشمال مترتب. ينفع الـ <b>binary search</b> تلاقي مكان v؟ والـ sort هتبقى <bdi dir="ltr">O(n log n)</bdi>؟')}
            <${Reveal} id="b-bin">${S('Yes, with about log n comparisons ‡. But the elements must still be <b>shifted</b> one by one, so the time stays O(n<sup>2</sup>).', `أيوه، بحوالي log n مقارنة ‡. بس لازم برضه <b>نزحزح</b> العناصر واحد واحد، فالوقت بيفضل ${n2}.`)}</${Reveal}></${Box}>`, 4),

        page(html`<${Box} kind="exam">${mq('q-inw', /^What is the worst-case time complexity of insertion sort/)}<${Gap} />${mq('q-small', /fastest for sorting small arrays/)}</${Box}>`, 4),

        page(html`
          <${H2}>${t('Same sort, two other costumes', 'نفس الـ sort بلبس تاني')}</${H2}>
          ${S('<b>Key version</b> of the older slides. Indexes start at <b>1</b>, so it begins with j = 2 and tests i > 0.', '<b>نسخة الـ key</b> من السلايدز القديمة. العد من <b>1</b>، فبتبدأ من 2 والشرط <bdi dir="ltr">i > 0</bdi>.')}
          <${Code} lines=${LINES.key} />
          <${Box} kind="watch">${S('Do not mix the two countings in one answer. From 1: <code>j = 2</code>, <code>i > 0</code>. From 0: <code>i = 1</code>, <code>j >= 0</code>.', 'ما تخلطش العدّين في إجابة واحدة. لو من 1: <code>j = 2</code> و <code>i > 0</code>. ولو من صفر: <code>i = 1</code> و <code>j >= 0</code>.')}</${Box}>
          <${Hand}>${t('short enough for the 5 marks question', 'قصيرة وكفاية لسؤال الـ 5 درجات')}</${Hand}>`, 6),

        page(html`
          <${H3}>${t('The hole version', 'نسخة الـ hole')}</${H3}>
          ${S('holePosition is the <b>empty place</b>. While the element before it is greater, move it into the hole: the hole goes left.', 'الـ holePosition هي <b>المكان الفاضي</b>. طول ما اللي قبله أكبر، انقله في الفاضي، فالفاضي يتحرك شمال.')}
          <${Code} lines=${LINES.hole} />
          <${Box} kind="watch">${S('Two slips ‡. The slide loops to length(A) inclusive: the last index is length(A) - 1. The handout tests A[i-1]: it must be A[holePosition-1], because the hole moves.', 'فيه غلطتين ‡. السلايد بتلف لحد <code>length(A)</code>، والصح آخر index ناقص واحد. والـ handout كاتب <code>A[i-1]</code>، والصح <code>A[holePosition-1]</code> لأن الفاضي بيتحرك.')}</${Box}>`, 6),

        page(html`
          <${H3}>${t('Example of the older slides and handout', 'مثال السلايدز القديمة والـ handout')}</${H3}>
          <${Rows} kind="ins" arr=${OL8} />
          <${UL} items=${A ? ['في pass رقم 3 الـ 10 عدّت على 33 و 27 و 14.', 'الـ handout بيرسم كل زحزحة كأنها <b>تبديل جيران</b>. الـ array بعد كل pass هي هي.', 'آخر passتين مفيش فيهم تغيير، وبرضه بنكتبهم.'] : ['Pass 3: 10 passes 33, 27 and 14.', 'The handout draws each shift as a <b>swap of two neighbours</b>. The array after each pass is the same.', 'The last two passes change nothing, and we still write them.']} />
          ${S(`The older Java code writes the test as <code>(i > -1) && (array[i] > key)</code>: the same as i >= 0. On {9,14,3,2,43,11,58,22} it prints 2 3 9 11 14 22 43 58.`, 'كود الـ Java القديم كاتب الشرط <code>(i > -1) && (array[i] > key)</code>، وده هو نفسه <code>i >= 0</code>. مع <bdi dir="ltr">{9,14,3,2,43,11,58,22}</bdi> بيطبع <bdi dir="ltr">2 3 9 11 14 22 43 58</bdi>.')}`, 6),

        page(html`
          <${Box} kind="exam" title="Final 2024/25 (5 marks)"><p className="hf-p">${T('<bdi dir="ltr">Describe Insertion Sort Pseudocode.</bdi>')}</p></${Box}>
          <${Reveal} id="w-ins">
            ${S('<b>Idea:</b> like sorting cards. A sorted and an unsorted part; each unsorted value goes to its correct place in the sorted part.', '<b>الفكرة:</b> زي ترتيب الكوتشينة. جزء مترتب وجزء لسه، وكل قيمة من اللي لسه بتروح لمكانها في المترتب.')}
            <${Gap} /><${Code} lines=${LINES.key} /><${Gap} />
            <${Rows} kind="ins" arr=${L5.slice(0, 4)} /><${Gap} />
            ${S('Best O(n), sorted. Worst O(n<sup>2</sup>), reversed. In place and stable.', `الأحسن <bdi dir="ltr">O(n)</bdi> والأسوأ ${n2}. وهي in place و stable.`)}</${Reveal}>
          <${Hand}>${t('idea + code + small example + Big O', 'فكرة وكود ومثال صغير و Big O')}</${Hand}>`, 6),

        page(html`
          <${H2}>${t('Selection sort: pick the smallest', 'الـ selection sort: نقّي الأصغر')}</${H2}>
          <${Def}>${X('The <b>smallest element</b> is selected from the unsorted array and <b>swapped with the leftmost</b> element, and that element becomes a part of the sorted array.', 'بنختار <b>أصغر عنصر</b> من الجزء اللي لسه و<b>نبدّله مع أول عنصر فيه</b> (leftmost)، فيبقى جزء من المترتب.')}</${Def}>
          ${S('The boundary of the unsorted array then moves <b>one element to the right</b>, and we repeat.', 'بعدها الحد بين المترتب واللي لسه يتحرك <b>خطوة لليمين</b>، ونكرر.')}
          <${Rows} kind="sel" arr=${L4} to=${2} />
          <${Box} kind="relax">${S('<b>Lab definition:</b> repeatedly selecting the smallest (<b>or largest</b>) element from the unsorted portion and moving it to the sorted portion. At the start the sorted part is <b>empty</b>.', '<b>تعريف الـ lab:</b> كل مرة نختار الأصغر (<b>أو الأكبر</b>) من اللي لسه وننقله للمترتب. في الأول المترتب <b>فاضي</b>.')}</${Box}>`, 7),

        page(html`
          <${H3}>${t('Lab 4: the five steps', 'خطوات Lab 4 الخمسة')}</${H3}>
          <${OL} items=${A ? ['حط <code>Min</code> عند المكان صفر.', 'دوّر على أصغر عنصر في الجزء اللي لسه وحدّث <code>Min</code>.', 'بدّل العنصر اللي عند <code>Min</code> مع أول عنصر في اللي لسه.', 'رجّع <code>Min</code> لأول الجزء اللي لسه.', 'كرر الخطوات من 2 لـ 4 لحد ما الـ array تترتب.'] : ['Set Min to position 0.', 'Search for the smallest element in the unsorted subarray and update Min.', 'Swap the element at the position Min with the first element of the unsorted subarray.', 'Again set Min to the first position of the unsorted subarray.', 'Repeat steps 2 to 4 until the array gets sorted.']} />
          <${Box} kind="watch">${S('<b>min holds an index, not a value.</b> The inner loop only updates the index. The swap is <b>after</b> the inner loop: at most <b>one swap per pass</b>, so at most n - 1 in all.', '<b>الـ min بتشيل مكان مش قيمة.</b> الـ loop الداخلية بتغيّر المكان بس. والتبديل <b>بعد</b> الـ loop الداخلية: <b>تبديلة واحدة بالكتير</b> في كل pass، يعني <bdi dir="ltr">n - 1</bdi> بالكتير في الكل.')}</${Box}>
          ${S('<b>Lecture 1</b> used the same algorithm (name: smallest) to count steps: O(n<sup>2</sup>). Its inner loop count (n-1)(n-2) is too many ‡; the Big O is right.', `<b>محاضرة 1</b> عدّت خطوات نفس الكود (باسم <code>smallest</code>) وطلعت ${n2}. عدد الـ loop الداخلية هناك <bdi dir="ltr">(n-1)(n-2)</bdi> أكبر من المظبوط ‡، بس الـ Big O صح.`)}`, 7),

        page(html`
          <${H3}>${t('The pseudocode', 'الـ pseudocode')}</${H3}>
          <${Code} lines=${LINES.sel} />
          <${Box} kind="watch">${S('Slip ‡: the older slide and the handout write "if <b>indexMin</b> != i", but the variable is called min. Use one name.', 'غلطة ‡: السلايد القديمة والـ handout كاتبين <code>indexMin</code> في الشرط، والمتغير اسمه <code>min</code>. استخدم اسم واحد.')}</${Box}>`, 7),

        page(html`<${Fig} name="al-6-select" head=${t('min is a place, not a value', 'الـ min مكان مش قيمة')} />`, 8),

        page(html`
          <${H2}>${t('You are the selection sort', 'إنت الـ selection sort')}</${H2}>
          ${S('Lab 4: 7 elements need <b>6 passes</b>. The last one is then in place by itself.', 'أرقام Lab 4: 7 عناصر محتاجين <b>6 passes</b>، وآخر عنصر بيبقى مكانه لوحده.')}
          <${DoPass} id="do-sel" kind="sel" arr=${L4} />`, 8),

        page(html`<${Box} kind="exam">${mq('q-lab4', /^Selection sort on the array of the lab/)}</${Box}>
          <${Box} kind="relax">${S('The swaps in order: 7 and 1, 4 and 2, 5 and 4, 9 and 5, 8 and 7, 9 and 8. In the lab figure the sorted part is red and grows from the left.', 'التبديلات بالترتيب: 7 مع 1، و 4 مع 2، و 5 مع 4، و 9 مع 5، و 8 مع 7، و 9 مع 8. وفي رسمة الـ lab المترتب أحمر وبيكبر من الشمال.')}</${Box}>`, 8),

        page(html`
          <${H3}>${t('Lab 4 in Java', 'كود Lab 4 بالـ Java')}</${H3}>
          <${Code} lines=${LINES.java4} />
          ${S('It swaps in <b>every</b> pass, even when min = i. The result is the same: the test in the pseudocode only saves a useless swap.', 'الكود بيبدّل في <b>كل</b> pass حتى لو <code>min = i</code>. النتيجة واحدة، والشرط في الـ pseudocode بيوفّر تبديلة ملهاش لازمة.')}
          ${S('The older Java code on {9,14,3,2,43,11,58,22} prints 2 3 9 11 14 22 43 58.', 'كود الـ Java القديم مع <bdi dir="ltr">{9,14,3,2,43,11,58,22}</bdi> بيطبع <bdi dir="ltr">2 3 9 11 14 22 43 58</bdi>.')}`, 8),

        page(html`
          <${H2}>${t('It never gets lucky', 'عمرها ما بتتبسط')}</${H2}>
          <${F}>(n-1) + (n-2) + ... + 1 = n(n-1)/2</${F}>
          ${S('It must look at <b>every</b> unsorted element to be sure of the smallest. So the count is the same for every order: for n = 10 always 45. <b>Best = average = worst = O(n<sup>2</sup>)</b>. A sorted array does not help.', `لازم تبص على <b>كل</b> اللي لسه عشان تتأكد من الأصغر. فالعدد ثابت مهما كان الترتيب، ومع 10 عناصر دايمًا 45: <b>الأحسن والمتوسط والأسوأ</b> كلهم ${n2}. حتى المترتبة مش بتساعدها.`)}
          <${Box} kind="exam">${mq('q-selw', /^What is the worst-case complexity of selection sort/)}</${Box}>`, 8),

        page(html`
          <${H3}>${t('Example of the older slides', 'مثال السلايدز القديمة')}</${H3}>
          <${Rows} kind="sel" arr=${OL8} />
          ${S('From pass 5 on the array is sorted, and the algorithm still searches.', 'من pass رقم 5 الـ array مترتبة، والـ algorithm لسه بيدوّر.')}
          <${Box} kind="watch">${S('It is <b>in place</b>, but <b>not stable</b> ‡: a far swap can jump over an equal element. 5a 5b 2: swap 5a with 2, and you get 2 5b 5a. And it is not suitable for large data sets.', 'هي <b>in place</b> بس <b>مش stable</b> ‡: التبديل البعيد ممكن ينط فوق عنصر مساوي. مثال <bdi dir="ltr">5a 5b 2</bdi>: بدّل 5a مع 2 يطلع <bdi dir="ltr">2 5b 5a</bdi>. وكمان مش مناسبة للبيانات الكبيرة.')}</${Box}>`, 8),

        page(html`<${Fig} name="al-6-stable" head=${t('Stable or not?', 'دي stable ولا لأ؟')} />`, 8),

        page(html`
          <${Box} kind="exam" title="Final 2023/24 (5 marks)"><p className="hf-p">${T('<bdi dir="ltr">Describe Selection algorithm.</bdi>')}</p></${Box}>
          <${Reveal} id="w-sel">
            ${S('<b>Idea:</b> select the smallest of the unsorted part, swap it with its leftmost element, move the boundary one place right.', '<b>الفكرة:</b> اختار الأصغر من اللي لسه، وبدّله مع أول عنصر فيه، وحرّك الحد خطوة يمين.')}
            <${Gap} /><${Code} lines=${['for i = 1 to n - 1', '  min = i', '  for j = i + 1 to n', '    if list[j] < list[min]', '      min = j', '  if min != i', '    swap list[min] and list[i]']} /><${Gap} />
            <${Rows} kind="sel" arr=${L4} to=${3} /><${Gap} />
            ${S('O(n<sup>2</sup>) in the best, average and worst case.', `التلات حالات ${n2}: الأحسن والمتوسط والأسوأ.`)}</${Reveal}>
          <${Hand}>${t('write all 6 passes if you have time', 'لو معاك وقت اكتب الـ 6 passes كلهم')}</${Hand}>`, 8),

        page(html`
          <${Fireside} sub=${t('Tonight: Insertion Sort and Selection Sort. Who is lazier?', 'الليلة: الـ insertion والـ selection. مين فيهم أكسل؟')} />
          <${Chat} names=${['Insertion', 'Selection']} lines=${A ? [[0, 'لو القايمة مترتبة بخلص في لفة واحدة.'], [1, 'وأنا بدوّر برضه. لازم أتأكد.'], [0, 'بس إنت بتعمل كل المقارنات دايمًا!'], [1, 'وإنت بتزحزح طول النهار. أنا تبديلة واحدة في الـ pass.'], [0, 'وأنا عمري ما بعدّي على حد مساوي ليّا. اسمها stable.'], [1, 'طيب. بس بعد 5 passes عندي 5 عناصر نهائيين. وإنت؟'], [0, 'مفيش حاجة نهائية عندي لحد آخر pass.']] : [[0, 'If the list is sorted, I finish in one walk.'], [1, 'I still search. I have to be sure.'], [0, 'You make every comparison, always!'], [1, 'And you shift all day. I swap once per pass.'], [0, 'I never pass an equal element. That is called stable.'], [1, 'Fine. But after 5 passes I have 5 final elements. You?'], [0, 'Nothing is final with me before the last pass.']]} />
          <${Hand}>${t('last line: true, 1 may still come in at the front', 'آخر جملة صح: ممكن الأصغر ييجي في الآخر ويدخل الأول')}</${Hand}>`, 8),

        page(html`
          <${H2}>${t('Bubble sort: talk to your neighbour', 'الـ bubble sort: كلّم جارك بس')}</${H2}>
          <${Def}>${X('A simple, <b>comparison-based</b> sorting algorithm in which each pair of <b>adjacent elements</b> is compared and the elements are <b>swapped if they are not in order</b>.', 'طريقة ترتيب بسيطة و <b>comparison-based</b>: بنقارن كل عنصرين <b>جنب بعض</b> (adjacent)، و<b>نبدّلهم لو ترتيبهم غلط</b>.')}</${Def}>
          <${Rows} kind="bub" arr=${B5} to=${2} />
          ${S('After each iteration the <b>largest value of the unsorted part moves to the end</b>, like a bubble going up. The sorted part grows <b>on the right</b>.', 'بعد كل لفة <b>أكبر قيمة في اللي لسه بتوصل للآخر</b>، زي الفقاعة وهي طالعة. والمترتب بيكبر من <b>اليمين</b>.')}
          <${Box} kind="exam" title=${t('Is it still in the course?', 'هي لسه في المادة؟')}>${S('The new slides do not teach it, but Lab 6 does, and it came in 2023/24 and 2024/25. Study it.', 'السلايدز الجديدة مفيهاش bubble، بس موجودة في Lab 6 وجت في 23/24 و 24/25. ذاكرها.')}</${Box}>`, 9),

        page(html`
          <${H3}>${t('The pseudocode with the swapped flag', 'الـ pseudocode بالـ swapped flag')}</${H3}>
          <${Code} lines=${LINES.bub} />
          <${Box} kind="watch">${S('Slip ‡: the handout runs j up to loop-1. Then list[j+1] is outside the array. The last pair starts at <b>loop-2</b>.', 'غلطة ‡: الـ handout موصّل الـ j لحد <code>loop-1</code>، فـ <code>list[j+1]</code> تطلع بره الـ array. آخر زوج بيبدأ من <code>loop-2</code>.')}</${Box}>`, 9),

        page(html`
          <${H3}>${t('What is the flag for?', 'الـ flag لازمته إيه؟')}</${H3}>
          ${S('swapped is <b>false</b> before each pass and becomes <b>true</b> at any swap. A whole pass without a swap means the array is sorted: <b>break</b>. On a sorted array that is one pass of n - 1 comparisons: best case <b>O(n)</b> ‡.', 'الـ swapped بتبقى <b>false</b> قبل كل pass و <b>true</b> مع أي تبديل. لو pass كاملة من غير تبديل يبقى الـ array مترتبة: <b>break</b>. مع array مترتبة دي pass واحدة، فأحسن حالة <bdi dir="ltr"><b>O(n)</b></bdi> ‡.')}
          <${H3}>${t('The short algorithm of the older slides', 'الـ algorithm القصير القديم')}</${H3}>
          <${Code} lines=${LINES.short} />
          <${Box} kind="watch">${S('This is <b>one pass only</b>. It must be repeated n - 1 times ‡. In the exam write the version with a loop inside a loop.', 'دي <b>pass واحدة بس</b>، ولازم تتكرر <bdi dir="ltr">n - 1</bdi> مرة ‡. في الامتحان اكتب اللي فيها loop جوه loop.')}</${Box}>`, 9),

        page(html`<${Box} kind="pencil">${S('The flag has three places. Fill them:', 'الـ flag ليها 3 أماكن. املاهم:')}
            <${Blanks} id="bl-bub" lines=${['for i = 0 to loop-1 do:', '  swapped = ①', '  for j = 0 to ② do:', '    if list[j] > list[j+1] then', '      swap(list[j], list[j+1])', '      swapped = ③', '  if (not swapped) then', '    ④']} qs=${[[['true', 'false'], 1, 'No swap has happened yet in this pass.', 'لسه مفيش تبديل في الـ pass دي.'], [['loop-2', 'loop', 'loop-1'], 0, 'list[j+1] must stay inside the array.', 'لازم <code>list[j+1]</code> تفضل جوه الـ array.'], [['true', 'false'], 0, 'A swap happened, so another pass is needed.', 'حصل تبديل، يبقى محتاجين pass تانية.'], [['continue', 'break'], 1, 'No swap: the array is sorted, so leave the loop.', 'مفيش تبديل: الـ array مترتبة، فاخرج من الـ loop.']]} /></${Box}>`, 9),

        page(html`<${Fig} name="al-6-bubble" head=${t('Pair by pair', 'زوج زوج')} />`, 10),

        page(html`
          <${H2}>${t('You are the bubble sort', 'إنت الـ bubble sort')}</${H2}>
          ${S('Lab 6: 7 6 4 3, the <b>worst</b> order.', 'أرقام Lab 6: معكوسة تمامًا، يعني <b>أسوأ</b> ترتيب.')}
          <${DoPass} id="do-bub" kind="bub" arr=${L6} />
          <${Reveal} id="b-6" label=${t('How many comparisons and swaps was that?', 'كده كام مقارنة وكام تبديلة؟')}>${S('3 + 2 + 1 = <b>6 comparisons</b>, and all 6 swap. Pass 1: 6 7 4 3, 6 4 7 3, 6 4 3 7.', 'في الأولى 3 وفي التانية 2 وفي التالتة 1: <b>6 مقارنات</b>، وكلهم تبديلات.')}</${Reveal}>`, 10),

        page(html`
          <${H3}>${t('The unlucky little 10', 'الـ 10 الصغيرة المسكينة')}</${H3}>
          ${S('Pass 1 of 14 33 27 35 10, pair by pair:', 'أول pass زوج زوج:')}
          <${TB} cols="70px 1fr 1fr" ltr=${true} rows=${[['Pair', 'Decision', 'Array'], ['14, 33', 'in order', '14 33 27 35 10'], ['33, 27', '<b>swap</b>', '14 27 33 35 10'], ['33, 35', 'in order', '14 27 33 35 10'], ['35, 10', '<b>swap</b>', '14 27 33 10 35']]} />
          ${S('Now all the passes:', 'ودي كل الـ passes:')}
          <${Rows} kind="bub" arr=${B5} />
          ${S('10 moves only <b>one place to the left in each pass</b>, so all 4 passes are needed.', 'الـ 10 بتتحرك <b>مكان واحد شمال في كل pass</b>، عشان كده احتجنا الأربعة كلهم.')}`, 10),

        page(html`
          <${H3}>${t('Lab 6: words and code', 'كلام Lab 6 والكود')}</${H3}>
          ${S('To sort n elements we need <b>n - 1 iterations</b>. In each one: run a loop over the entire list; compare the element at i with the one at i + 1; if it is greater, swap both; else move to the next.', 'عشان نرتب n عنصر محتاجين <bdi dir="ltr"><b>n - 1</b></bdi> لفة. في كل لفة: امشي على القايمة، وقارن كل عنصر باللي بعده، ولو أكبر بدّلهم، وإلا كمّل.')}
          <${Code} lines=${LINES.java6} />
          ${S('The inner loop stops at <b>a.length - i - 1</b>: after i passes the last i elements are in place.', 'الـ loop الداخلية بتقف عند <code>a.length-i-1</code>، لأن بعد i لفات آخر i عناصر في مكانهم.')}`, 10),

        page(html`
          <${H2}>${t('Bubble: the bill', 'حساب الـ bubble')}</${H2}>
          <${TB} cols="84px 1fr" rows=${A ? [['الحالة', 'التكلفة'], ['الأسوأ', `معكوسة: <bdi dir="ltr">n(n-1)/2</bdi> مقارنة وزيهم تبديلات، ${n2}`], ['المتوسط', n2 + ' برضه'], ['الأحسن', 'بالـ flag <bdi dir="ltr">O(n)</bdi> ‡. كود Lab 6 مفيهوش flag فبيعمل كل المقارنات دايمًا ‡']] : [['Case', 'Cost'], ['Worst', 'reverse order: n(n-1)/2 comparisons and as many swaps, O(n<sup>2</sup>)'], ['Average', 'O(n<sup>2</sup>)'], ['Best', 'O(n) with the flag ‡. The Lab 6 code has no flag, so it always makes n(n-1)/2 comparisons ‡']]} />
          ${S('It is in place and <b>stable</b> ‡: equal neighbours are not swapped. It is not suitable for large data sets.', 'هي in place و <b>stable</b> ‡ لأن الجيران المتساويين مش بيتبدلوا. ومش مناسبة للبيانات الكبيرة.')}
          <${Box} kind="relax">${S('The older Java code uses j from 1 to n - i - 1 and compares arr[j-1] with arr[j]: the same pairs. {3,60,35,2,45,320,5} becomes 2 3 5 35 45 60 320.', 'كود الـ Java القديم بيبدأ الـ j من 1 ويقارن <code>arr[j-1]</code> بـ <code>arr[j]</code>: نفس الأزواج. ومع <bdi dir="ltr">{3,60,35,2,45,320,5}</bdi> بيطلع <bdi dir="ltr">2 3 5 35 45 60 320</bdi>.')}</${Box}>`, 10),

        page(html`<${Box} kind="exam">${mq('q-curve', /visualization of bubble sort/)}</${Box}>
          <${Hand}>${t('non-linear: cross out 3n and 2n first', 'مكتوب non-linear: اشطب 3n و 2n الأول')}</${Hand}>`, 10),

        page(html`
          <${Box} kind="exam" title="Final 2023/24 · CS205 (5 marks)"><p className="hf-p">${T('<bdi dir="ltr">Describe Bubble Sort Pseudocode.</bdi>')}</p></${Box}>
          <${Reveal} id="w-bub">
            ${S('<b>Idea:</b> compare each pair of adjacent elements, swap them if not in order. After each pass the largest is at the end.', '<b>الفكرة:</b> قارن كل اتنين جنب بعض وبدّلهم لو غلط. بعد كل pass الأكبر في الآخر.')}
            <${Gap} /><${Code} lines=${['for i = 0 to loop-1 do:', '  swapped = false', '  for j = 0 to loop-2 do:', '    if list[j] > list[j+1] then', '      swap(list[j], list[j+1])', '      swapped = true', '  if (not swapped) then', '    break']} /><${Gap} />
            <${Rows} kind="bub" arr=${B5} to=${2} /><${Gap} />
            ${S('Average and worst O(n<sup>2</sup>). With the flag the best is O(n) ‡.', `المتوسط والأسوأ ${n2}. وبالـ flag الأحسن <bdi dir="ltr">O(n)</bdi> ‡.`)}</${Reveal}>
          <${Hand}>${t('say in one line what swapped does', 'اشرح في سطر الـ swapped بتعمل إيه')}</${Hand}>`, 10),

        page(html`
          <${H2}>${t('Sheet 3, question 8.A: insertion', 'سؤال 8.A في Sheet 3: الـ insertion')}</${H2}>
          ${S('Ascending, the first sorted part on the left. Write four passes on paper, then open them.', 'تصاعدي والمترتب على الشمال. اكتب 4 passes على ورقة وبعدها افتحهم.')}
          <${Paper} id="pa-ins" kind="ins" arr=${S3} n=${4} />
          ${S('Pass 1 starts from the <b>2nd</b> element. After pass k the first k + 1 are sorted among themselves but <b>not final</b>: in pass 4, 15 enters before all of them. The right part is untouched.', 'أول pass بتبدأ من العنصر <b>التاني</b>. الجزء الشمال مترتب بينه وبين نفسه بس <b>مش نهائي</b>: في pass رقم 4 الـ 15 دخلت قبلهم كلهم. والجزء اليمين زي ما هو.')}`, 11),

        page(html`<${Box} kind="exam">${mq('q-8ai', /^Insertion sort, ascending, on 53 86.*first element is considered sorted/)}</${Box}>`, 11),

        page(html`
          <${H2}>${t('Question 8.A: selection', 'سؤال 8.A: الـ selection')}</${H2}>
          ${S('Same numbers. Now <b>you</b> make the four passes of the sheet.', 'نفس الأرقام. دلوقتي <b>إنت</b> اعمل الـ 4 passes بتوع الشيت.')}
          <${DoPass} id="do-8a" kind="sel" arr=${S3} n=${4} />
          ${S('After pass k the first k are the k smallest: <b>final</b>. Pass 3 (30) and pass 5 (53) change nothing.', 'بعد كل pass الجزء الشمال هو الأصغر و<b>نهائي</b>. في pass رقم 3 (الـ 30) ورقم 5 (الـ 53) مفيش تغيير.')}`, 11),

        page(html`<${Box} kind="exam">${mq('q-8as', /^Selection sort, ascending, on 53 86.*sorted part on the left/)}</${Box}>`, 11),

        page(html`<${Fig} name="al-6-passes" head=${t('All the passes, all the sorts', 'كل الـ passes لكل الـ sorts')} />`, 11),
        page(html`<${Fig} name="al-6-which" head=${t('Which sort made this row?', 'أنهي sort عملت السطر ده؟')} />`, 11),

        page(html`
          <${H2}>${t('Question 8.B: descending', 'سؤال 8.B: تنازلي')}</${H2}>
          <${Two} a=${A ? ['الـ selection', 'اختار <b>الأكبر</b> بدل الأصغر: <code>list[j] > list[max]</code>'] : ['Selection', 'Select the <b>largest</b> instead: <code>list[j] > list[max]</code>']} b=${A ? ['الـ insertion', 'اقلب العلامة بس: زحزح طول ما <code>A[j] < v</code>'] : ['Insertion', 'Only the sign changes: shift while <code>A[j] < v</code>']} />
          ${S('The sheet solves the selection one and leaves insertion to you. Write four passes of <b>insertion, descending</b>:', 'الشيت حالل الـ selection وسايب لك الـ insertion. اكتب 4 passes من <b>insertion تنازلي</b>:')}
          <${Paper} id="pa-8b" kind="ins" arr=${S3} o=${{ desc: true }} n=${4} />
          ${S('In pass 9 the last element 92 goes to the second place and shifts everything smaller than it.', 'في pass رقم 9 الـ 92 راحت للمكان التاني وزحزحت كل اللي أصغر منها.')}`, 12),

        page(html`<${Box} kind="exam">${mq('q-8b', /^Selection sort in descending order on 53/)}</${Box}>`, 12),

        page(html`
          <${H2}>${t('Question 8.C: sorted part on the right', 'سؤال 8.C: المترتب على اليمين')}</${H2}>
          ${S('<b>Selection:</b> each pass puts the <b>largest</b> of the unsorted part at its end. Pass 1 swaps 99 with 92.', '<b>الـ selection:</b> كل pass بتودّي <b>أكبر</b> عنصر لآخر الجزء اللي لسه. أول pass بدّلت 99 مع 92.')}
          <${Rows} kind="sel" arr=${S3} o=${{ right: true }} to=${4} />
          ${S('<b>Insertion:</b> the last element 92 is considered sorted. Pass 1 inserts 21 (no shift), pass 2 inserts 64 between 21 and 92, pass 3 inserts 45.', '<b>الـ insertion:</b> آخر عنصر 92 محسوب مترتب. أول pass للـ 21 من غير زحزحة، والتانية دخّلت 64 بين 21 و 92، والتالتة دخّلت 45.')}
          <${Rows} kind="ins" arr=${S3} o=${{ right: true }} to=${4} />
          ${S('Now the <b>left</b> part is the untouched one. The final array is the same.', 'هنا الجزء <b>الشمال</b> هو اللي زي ما هو. والناتج النهائي نفسه.')}`, 13),

        page(html`<${Box} kind="exam">${mq('q-8cs', /^Selection sort, ascending, on 53 86.*but the first sorted part is on the right/)}</${Box}>`, 13),
        page(html`<${Box} kind="exam">${mq('q-8ci', /^Insertion sort, ascending, on 53 86.*first sorted part on the right/)}</${Box}>`, 13),

        page(html`
          <${H2}>${t('Question 8.E: turn the code around', 'سؤال 8.E: اقلب الكود')}</${H2}>
          ${S('The sheet gives no solution. This code is ours; it was run and gives exactly the passes of 8.C ‡.', 'الشيت من غير حل. الكود ده بتاعنا، واتجرب وطلّع نفس الـ passes بتاعة 8.C ‡.')}
          <${Code} lines=${LINES.selR} />
          ${S('From the last index down. Look for the <b>maximum</b> and swap it with A[i].', 'من آخر index ونازل. دوّر على <b>الأكبر</b> وبدّله مع <code>A[i]</code>.')}
          <${Code} lines=${LINES.insR} />
          ${S('Start before the last, compare to the <b>right</b>, shift the smaller ones to the <b>left</b>.', 'ابدأ من قبل الأخير، وقارن ناحية <b>اليمين</b>، وزحزح الأصغر <b>لشمال</b>.')}`, 14),

        page(html`<${Box} kind="exam">${mq('q-8d', /^What is the best case complexity of insertion sort and of selection sort/)}</${Box}>
          ${S('<b>8.D also asks the worst:</b> O(n<sup>2</sup>) for both. Examples: 1 2 3 4 5 (best) and 5 4 3 2 1 (worst). Selection makes the same 10 comparisons for both.', `<b>سؤال 8.D عايز الأسوأ كمان:</b> الاتنين ${n2}. الأمثلة: <bdi dir="ltr">1 2 3 4 5</bdi> للأحسن و <bdi dir="ltr">5 4 3 2 1</bdi> للأسوأ. والـ selection بتعمل 10 مقارنات في الاتنين.`)}`, 14),

        page(html`
          <${H2}>${t('Which one do I use?', 'أستخدم أنهي واحدة؟')}</${H2}>
          <${Box} kind="exam">${mq('q-near', /if the array is nearly sorted/)}</${Box}>
          ${S('Few shifts, so the time is close to O(n).', 'الزحزحة قليلة، فالوقت قريب من <bdi dir="ltr">O(n)</bdi>.')}`, 15),
        page(html`<${Box} kind="exam">${mq('q-five', /largest five elements/)}</${Box}>
          <${Hand}>${t('5 passes, then stop', '5 passes وتقف')}</${Hand}>`, 15),
        page(html`<${Box} kind="exam">${mq('q-prio', /tasks to sort by priority/)}</${Box}>
          <${Def}>${X('<b>Stable</b> = elements with equal keys keep their original order after sorting.', 'كلمة <b>stable</b> يعني العناصر المتساوية بتفضل بنفس ترتيبها الأصلي بعد الترتيب.')}</${Def}>`, 15),

        page(html`
          <${H2}>${t('The five sorts side by side', 'الخمس sorts جنب بعض')}</${H2}>
          <${TB} ltr=${true} cols="70px 1fr 1fr 1fr" rows=${[['Sort', 'Best', 'Average', 'Worst'], ['Insertion', 'O(n)', N2, N2], ['Selection', N2, N2, N2], ['Bubble', 'O(n) with flag ‡', N2, N2], ['Merge', 'O(n log n) ‡', 'O(n log n) ‡', 'O(n log n)'], ['Quick', 'O(n log n)', 'O(n log n)', N2]]} />
          <${TB} ltr=${true} cols="70px 1fr 64px" rows=${[['Sort', 'Space', 'Stable'], ['Insertion', 'in place', 'yes'], ['Selection', 'in place', 'no ‡'], ['Bubble', 'in place ‡', 'yes ‡'], ['Merge', 'Θ(n) extra', 'yes ‡'], ['Quick', 'same array, stack only ‡', 'no ‡']]} />
          ${S('<b>Small</b> array: insertion. <b>Large</b>: quick sort on average, or merge sort when the worst case matters and there is space for n more.', 'لو الـ array <b>صغيرة</b>: insertion. ولو <b>كبيرة</b>: quick في المتوسط، أو merge لو خايف من أسوأ حالة وعندك مساحة.')}`, 15),

        page(html`<${Fig} name="al-6-count" head=${t('Count the work', 'عد الشغل')} />`, 15),

        page(html`<${Box} kind="exam">${tf('tf-ex', [/^The worst-case complexity of selection sort O/, /^The worst-case complexity of bubble sort/, /^Average case running time of Bubble/, /^Binary search can be used in an insertion sort/])}</${Box}>`, 15),

        page(html`
          <${H2}>${t('Which version do I write?', 'أكتب أنهي نسخة؟')}</${H2}>
          <${TB} cols="78px 1fr 1fr" rows=${A ? [['السؤال', 'اكتب', 'عد الـ passes كده'], ['الـ insertion', 'نسخة key أو نسخة v، الاتنين صح', 'أول pass بتدخّل العنصر التاني'], ['الـ selection', 'نسخة min، والتبديل بعد الـ loop الداخلية', 'أول pass بتحط الأصغر'], ['الـ bubble', 'نسخة الـ flag، والـ j لحد loop-2', 'أول pass بتوصّل الأكبر للآخر']] : [['Question', 'Write this', 'Count the passes like this'], ['Insertion', 'key version or v version, both right', 'pass 1 inserts the 2nd element'], ['Selection', 'min version, swap after the inner loop', 'pass 1 places the smallest'], ['Bubble', 'flag version, j up to loop-2', 'pass 1 carries the largest to the end']]} />
          <${UL} items=${A ? ['لو السؤال مش محدد: <b>تصاعدي</b> والمترتب على <b>الشمال</b>، والـ array في آخر كل pass.', 'اكتب الـ pass <b>حتى لو مفيش حاجة اتغيرت</b>. حل الشيت بيكتبها.', 'الـ bubble من غير flag <bdi dir="ltr">n - 1</bdi> passes. وبالـ flag عد كمان آخر pass اللي مفيهاش تبديل.'] : ['If the question does not say more: <b>ascending</b>, sorted part on the <b>left</b>, and the array at the end of each pass.', 'Write a pass <b>even if nothing changes</b>. The solution of the sheet does.', 'Bubble without the flag: n - 1 passes. With it, the last pass without a swap is counted too.']} />`, 16),

        page(html`
          <${Dumb} qa=${A ? [['أعرف منين إن السطر ده insertion مش selection؟', 'بص على اليمين. لو زي ما هو من الأول يبقى insertion.'], ['الزحزحة هي التبديل؟', 'لأ. الزحزحة نقل واحد لمكان فاضي. بس الناتج بعد كل pass نفسه.']] : [['How do I know a row is insertion and not selection?', 'Look at the right part. If it is still in its first order, it is insertion.'], ['Is a shift the same as a swap?', 'No. A shift is one move into a hole. The array after each pass is the same.']]} />
          <${Bullets} items=${A ? ['الـ insertion: زحزح الأكبر وحط العنصر في الفاضي. stable، والأحسن <bdi dir="ltr">O(n)</bdi>.', 'الـ selection: الأصغر مع أول اللي لسه. المقارنات ثابتة، وتبديلة واحدة.', 'الـ bubble: الجيران بس، والأكبر يوصل للآخر.', `التلاتة في المتوسط والأسوأ ${n2} لأنهم loops جوه loops.`] : ['Insertion: shift the greater ones, put v in the hole. Stable, best O(n).', 'Selection: smallest with the first unsorted. Fixed comparisons, one swap.', 'Bubble: neighbours only, the largest reaches the end.', 'All three: O(n<sup>2</sup>) on average and at worst, from two nested loops.']} />`, 16),

        page(html`
          <div className="hf-end">
            <${H1}>${t('Everything is in its place', 'كل حاجة في مكانها')}</${H1}>
            <${P}>${t('You made the passes yourself. Do Sheet 3 once more on paper, without the book.', 'إنت اللي عملت الـ passes بنفسك. حل Sheet 3 مرة كمان على ورقة من غير الكتاب.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [6], t: Date.now() } }}>${t('Take the Lecture 6 quiz', 'حل كويز المحاضرة 6')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 6, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 6, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`, 16)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
