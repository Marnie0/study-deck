// Visuals for the Analysis of Algorithms notes (names 'al-…'), built on figs.js (window.FIGKIT).
// Every label and caption comes from the course material and the site's notes. build.mjs copies this file to data/; app.js loads it on demand.
(function(){ if (!document.getElementById('fal-accent')) { const s = document.createElement('style'); s.id = 'fal-accent'; s.textContent = '[data-fig^="al-"]{ --fig-k: var(--k-compiler); --fig-s: var(--s-compiler); }'; document.head.appendChild(s); } })();
/* ── part L1 ── */
// Analysis of Algorithms visuals, Lecture 1: O, Ω and Θ on a graph with c and n0, linear search case by case, the seven input instances, selection sort and arrayMax line by line,
// adding two n-bit integers, the fixed and the variable part of the space, and the growth race of the common orders.
// Every number, curve, bound and trace is computed here from the function, the array or the chosen n.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar } = window.FIGKIT;
  const CSS = `
.alv1-ch{ display:grid; gap:6px; margin:0 0 8px; direction:ltr; }
.alv1-ch button{ min-width:0; min-height:34px; padding:3px 2px; font:700 .84rem/1.1 var(--body); border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.alv1-ch button[aria-pressed="true"]{ background:var(--fig-s, var(--s-algo)); border-color:transparent; color:#fff; }
.alv1-svg text{ font:600 15px/1 var(--body); fill:var(--ink); }
.alv1-ax{ stroke:var(--graphite); stroke-width:1.6; fill:none; }
.alv1-f{ stroke:var(--ink); stroke-width:3; fill:none; } .alv1-up{ stroke:var(--fig-k, var(--k-algo)); stroke-width:2.6; stroke-dasharray:7 4; fill:none; } .alv1-lo{ stroke:var(--ok); stroke-width:2.6; stroke-dasharray:2 4; fill:none; }
.alv1-band{ fill:color-mix(in srgb, var(--fig-k, var(--k-algo)) 16%, transparent); } .alv1-n0{ stroke:var(--graphite); stroke-width:1.6; stroke-dasharray:4 3; }
.alv1-good{ fill:var(--ok); } .alv1-bad{ fill:var(--pen); }
.alv1-lg{ display:flex; flex-wrap:wrap; gap:2px 12px; justify-content:center; margin:4px 0 4px; font:600 .8rem/1.3 var(--body); color:var(--ink); direction:ltr; } .alv1-lg svg{ display:inline-block; width:26px; height:8px; margin:0 4px 0 0; vertical-align:middle; }
.alv1-rg{ display:grid; grid-template-columns:62px minmax(0,1fr) 44px; gap:8px; align-items:center; font:700 .84rem/1.2 var(--body); color:var(--ink); direction:ltr; min-height:30px; }
.alv1-rg input{ width:100%; margin:0; min-height:28px; accent-color:var(--fig-s, var(--s-algo)); } .alv1-rg b{ text-align:right; }
.alv1-ck{ display:grid; gap:2px; margin:4px 0 0; font:600 .8rem/1.4 var(--mono); color:var(--ink); text-align:center; direction:ltr; } .alv1-ck b{ color:var(--ok); } .alv1-ck i{ color:var(--pen); font-style:normal; font-weight:700; }
.alv1-arr{ display:grid; gap:4px; direction:ltr; text-align:center; } .alv1-arr small{ display:block; font:600 .74rem/1.3 var(--body); color:var(--graphite); min-height:1.3em; }
.alv1-c{ display:grid; place-items:center; height:36px; border-radius:7px; border:1.8px solid var(--line); background:var(--paper); font:700 .98rem/1 var(--mono); color:var(--ink); }
.alv1-c.on{ border-color:var(--fig-k, var(--k-algo)); box-shadow:0 0 0 1.5px var(--fig-k, var(--k-algo)); } .alv1-c.hit{ background:color-mix(in srgb, var(--ok) 22%, var(--paper)); border-color:var(--ok); } .alv1-c.no{ color:var(--graphite); background:var(--paper-2); } .alv1-c.mn{ background:color-mix(in srgb, var(--fig-k, var(--k-algo)) 22%, var(--paper)); }
.alv1-code{ margin:0 0 8px; padding:6px 0; border-radius:8px; background:var(--paper); border:1.2px solid var(--line); direction:ltr; text-align:left; font:600 .76rem/1.42 var(--mono); color:var(--ink); }
.alv1-code div{ white-space:pre; padding:0 8px; border-left:4px solid transparent; } .alv1-code div.at{ background:color-mix(in srgb, var(--fig-k, var(--k-algo)) 18%, var(--paper)); border-left-color:var(--fig-k, var(--k-algo)); }
.alv1-vs{ display:flex; flex-wrap:wrap; gap:4px 6px; justify-content:center; margin:6px 0 0; direction:ltr; } .alv1-vs span{ font:600 .8rem/1.3 var(--mono); color:var(--ink); padding:2px 8px; border-radius:6px; background:var(--paper); border:1.2px solid var(--line); }
.alv1-row{ display:grid; grid-template-columns:78px minmax(0,1fr) 92px; gap:8px; align-items:center; direction:ltr; font:700 .8rem/1.3 var(--body); color:var(--ink); min-height:25px; } .alv1-row i{ display:block; height:13px; border-radius:3px; min-width:2px; background:var(--fig-k, var(--k-algo)); } .alv1-row b{ text-align:right; font-family:var(--mono); font-size:.78rem; }
.alv1-mem{ display:flex; flex-wrap:wrap; gap:4px; direction:ltr; } .alv1-mem span{ min-width:30px; height:28px; padding:0 6px; display:grid; place-items:center; border-radius:5px; font:700 .76rem/1 var(--body); color:var(--ink); border:1.4px solid var(--graphite); background:var(--paper); } .alv1-mem span.v{ border-color:var(--fig-k, var(--k-algo)); background:color-mix(in srgb, var(--fig-k, var(--k-algo)) 18%, var(--paper)); }
.alv1-t{ margin:6px 0 4px; font:700 .84rem/1.3 var(--body); color:var(--ink); direction:ltr; text-align:left; } .alv1-eq{ margin:8px 0 0; text-align:center; font:700 .92rem/1.4 var(--mono); color:var(--ink); direction:ltr; }
`;
  if (!document.getElementById('alv1-css')) { const s = document.createElement('style'); s.id = 'alv1-css'; s.textContent = CSS; document.head.appendChild(s); }
  const Chips = ({ items, on, pick, cols, label }) => html`<div className="alv1-ch" role="group" aria-label=${label} style=${{ gridTemplateColumns: `repeat(${cols || items.length}, minmax(0,1fr))` }}>${items.map((s, j) => html`<button key=${s} aria-pressed=${String(on === j)} onClick=${() => pick(j)}>${s}</button>`)}</div>`;
  const Frame = ({ children, en, a, ar, bar }) => html`<figure className="fig"><div className="fig-stage">${children}</div><${Cap} en=${en} ar=${a} showAr=${ar} />${bar}</figure>`;
  const Range = ({ name, v, set, min, max, step = 1, show }) => html`<label className="alv1-rg"><span>${name}</span><input type="range" min=${min} max=${max} step=${step} value=${v} onInput=${e => set(+e.target.value)} onChange=${() => {}} aria-label=${name} /><b>${show == null ? v : show}</b></label>`;
  const B = s => `<bdi dir="ltr">${s}</bdi>`;

  /* ── section 13: f(n) against c.g(n). n0 is the first n from which the condition never fails again ── */
  const FN = [
    { t: '2n + 3', g: 'n', f: n => 2 * n + 3, p: 1, N: 10, tick: 2 },
    { t: '2n² + 2n + 1', g: 'n²', f: n => 2 * n * n + 2 * n + 1, p: 2, N: 8, tick: 2 }
  ];
  const FAR = 2000;
  const firstN = test => { let last = 0; for (let n = 1; n <= FAR; n++) if (!test(n)) last = n; return last === FAR ? null : last + 1; };
  const num = x => String(+x.toFixed(2));
  function Bounds({ ar }) {
    const [m, setM] = useState(0), [k, setK] = useState(0), [hi, setHi] = useState(3), [lo, setLo] = useState(1);
    const d = FN[k], g = n => Math.pow(n, d.p), up = m !== 1, dn = m !== 0, okAt = n => (!up || d.f(n) <= hi * g(n)) && (!dn || lo * g(n) <= d.f(n)), n0 = firstN(okAt);
    const X = n => 30 + n * 236 / d.N, top = d.f(d.N) * 1.55, Y = v => 146 - v * 134 / top;
    const line = (fn, end = d.N, from = 0) => Array.from({ length: 41 }, (_, i) => { const n = from + (end - from) * i / 40; return [n, fn(n)]; });
    const path = pts => 'M' + pts.map(([n, v]) => X(n).toFixed(1) + ' ' + Y(v).toFixed(1)).join('L'), endOf = c => Math.min(d.N, Math.pow(top / c, 1 / d.p));
    const cu = n => hi * g(n), cl = n => lo * g(n), sees = n0 !== null && n0 <= d.N;
    const band = m === 2 && sees ? path(line(n => Math.min(top, cu(n)), d.N, n0)) + 'L' + line(cl, d.N, n0).reverse().map(([n, v]) => X(n).toFixed(1) + ' ' + Y(v).toFixed(1)).join('L') + 'Z' : null;
    const row = n => { const o = okAt(n), L = num(lo * g(n)), F = num(d.f(n)), U = num(hi * g(n)), a = up && d.f(n) > hi * g(n), b = dn && lo * g(n) > d.f(n); return html`<span key=${n}>n = ${n}: ${dn ? L + (b ? ' > ' : ' ≤ ') : ''}${F}${up ? (a ? ' > ' : ' ≤ ') + U : ''} ${o ? html`<b>✓</b>` : html`<i>✗</i>`}</span>`; };
    const sym = ['O', 'Ω', 'Θ'][m], G = `${sym}(${d.g})`;
    const cond = m === 0 ? `f(n) ≤ c·${d.g}` : m === 1 ? `c·${d.g} ≤ f(n)` : `c1·${d.g} ≤ f(n) ≤ c2·${d.g}`;
    const en = n0 === null ? `<b>No n0 works with ${m === 2 ? 'these constants' : 'this c'}:</b> the condition ${cond} fails again and again for large n. Move the slider.` : `<b>n0 = ${n0}.</b> From there on ${cond} always holds, so f(n) = ${d.t} is <b>${G}</b>: ${['an <b>upper bound</b>', 'a <b>lower bound</b>', '<b>both bounds</b>'][m]}. The slide calls this point k. ‡`;
    const a = n0 === null ? `<b>مفيش n0 ينفع مع ${m === 2 ? 'الثوابت دي' : 'الـ c دي'}</b>: الشرط ${B(cond)} بيتكسر مع n الكبيرة. حرّك الـ slider.` : `من عند ${B(`<b>n0 = ${n0}</b>`)} الشرط ${B(cond)} متحقق دايمًا، يبقى الـ function دي ${B(`<b>${G}</b>`)}: ${['<b>upper bound</b>', '<b>lower bound</b>', '<b>الحدين مع بعض</b>'][m]}. السلايد مسمي النقطة دي k. ‡`;
    return html`<${Frame} ar=${ar} en=${en} a=${a}>
      <${Chips} items=${['O upper', 'Ω lower', 'Θ both']} on=${m} pick=${setM} label="Notation" />
      <${Chips} items=${FN.map(x => 'f = ' + x.t)} on=${k} pick=${setK} label="Function" />
      <svg className="alv1-svg" viewBox="0 0 300 170" role="img" aria-label=${`Graph of f(n) = ${d.t} with ${up ? num(hi) + ' times ' + d.g + ' ' : ''}${dn ? num(lo) + ' times ' + d.g : ''}, n0 = ${n0 === null ? 'none' : n0}`}>
        ${band && html`<path d=${band} className="alv1-band" />`}
        <path d="M30 6V146H282" className="alv1-ax" /><text x="287" y="150">n</text><text x="4" y="16">T</text>
        ${Array.from({ length: d.N / d.tick }, (_, i) => (i + 1) * d.tick).filter(n => !sees || n !== n0).map(n => html`<text key=${n} x=${X(n)} y="164" textAnchor="middle" style=${{ fill: 'var(--graphite)' }}>${n}</text>`)}
        ${sees && html`<g><path d=${`M${X(n0)} 10V146`} className="alv1-n0" /><text x=${X(n0)} y="164" textAnchor="middle" style=${{ fontWeight: 800 }}>${n0}</text><text x=${X(n0) + 4} y="22">n0</text></g>`}
        ${up && html`<path d=${path(line(cu, endOf(hi)))} className="alv1-up" />`}${dn && html`<path d=${path(line(cl, endOf(lo)))} className="alv1-lo" />`}<path d=${path(line(d.f))} className="alv1-f" />
        ${Array.from({ length: d.N }, (_, i) => i + 1).map(n => html`<circle key=${n} cx=${X(n)} cy=${Y(d.f(n))} r="4" className=${okAt(n) ? 'alv1-good' : 'alv1-bad'} />`)}
      </svg>
      <div className="alv1-lg"><span><svg viewBox="0 0 26 8"><path d="M0 4H26" className="alv1-f" /></svg>f(n)</span>${up && html`<span><svg viewBox="0 0 26 8"><path d="M0 4H26" className="alv1-up" /></svg>${num(hi)}·${d.g}</span>`}${dn && html`<span><svg viewBox="0 0 26 8"><path d="M0 4H26" className="alv1-lo" /></svg>${num(lo)}·${d.g}</span>`}</div>
      ${dn && html`<${Range} name=${m === 2 ? 'c1 (low)' : 'c'} v=${lo} set=${setLo} min=${0.5} max=${3} step=${0.5} />`}${up && html`<${Range} name=${m === 2 ? 'c2 (up)' : 'c'} v=${hi} set=${setHi} min=${1} max=${6} step=${0.5} />`}
      <div className="alv1-ck">${n0 === null ? row(100) : html`${n0 > 1 && row(n0 - 1)}${row(n0)}`}</div>
    </${Frame}>`;
  }

  /* ── section 11: linear search on the lecture's array, one comparison a step ── */
  const LS = [10, 5, 20, 15, 30, 25];
  const costOf = key => { const i = LS.indexOf(key); return i < 0 ? LS.length : i + 1; };
  const TOTAL = LS.reduce((s, x) => s + costOf(x), 0);
  function CaseRun({ ar, keys, k, pick }) {
    const key = keys[k], at = LS.indexOf(key), n = LS.length, c = costOf(key);
    const steps = [{ en: `Look for <b>${key}</b>. Start at the first element.`, ar: `بندور على <b>${key}</b>. نبدأ من أول عنصر.` }, ...LS.slice(0, c).map((x, i) => ({ en: `Comparison ${i + 1}: is ${x} = ${key}? <b>${x === key ? 'Yes, stop.' : 'No.'}</b>`, ar: `المقارنة رقم ${i + 1}: هل ${B(`${x} = ${key}`)}؟ <b>${x === key ? 'أيوه، نقف.' : 'لأ.'}</b>` })),
      at === 0 ? { en: '<b>Best case:</b> 1 comparison, the lower bound, Ω(1).', ar: `دي الـ <b>best case</b>: مقارنة واحدة، يعني الـ lower bound، ${B('Ω(1)')}.` }
        : at === n - 1 || at < 0 ? { en: `<b>Worst case:</b> ${at < 0 ? 'not present' : 'the last element'}, n = ${c} comparisons, the upper bound, O(n).`, ar: `دي الـ <b>worst case</b>: ${at < 0 ? 'العنصر مش موجود' : 'آخر عنصر'}، يعني ${c} مقارنات، وده الـ upper bound، ${B('O(n)')}.` }
          : { en: `${c} comparisons: between the best (1) and the worst (${n}). The average over the six keys is ${TOTAL}/${n} = <b>${TOTAL / n}</b>.`, ar: `عدد المقارنات ${c}: بين الـ best (1) والـ worst (${n}). ومتوسط الست أرقام ${B(`${TOTAL}/${n} = <b>${TOTAL / n}</b>`)}.` }];
    const [i, ctl] = useSteps(steps.length, 1300), done = i === steps.length - 1, cur = done ? c - 1 : i - 1;
    return html`<${Frame} ar=${ar} en=${steps[i].en} a=${steps[i].ar} bar=${html`<${Bar} steps=${steps} i=${i} ctl=${ctl} />`}>
      <${Chips} items=${keys.map(x => 'key ' + x)} on=${k} pick=${pick} cols=${4} label="Key to search for" />
      <div className="alv1-arr" style=${{ gridTemplateColumns: `repeat(${n}, minmax(0,1fr))` }}>${LS.map((x, j) => html`<div key=${j}><small>${j === cur ? '= ?' : ''}</small><div className=${'alv1-c' + (j === cur ? (x === key ? ' hit' : ' on') : j < cur ? ' no' : '')}>${x}</div><small>${j + 1}</small></div>`)}</div>
      <div className="alv1-vs"><span>comparisons = ${Math.max(0, cur + 1)}</span><span>${at < 0 ? 'not present' : 'position ' + (at + 1)}</span></div>
      <p className="alv1-eq" style=${{ fontSize: '.8rem' }}>average = (${LS.map((_, j) => j + 1).join('+')})/${n} = ${TOTAL / n}</p>
    </${Frame}>`;
  }
  function Cases({ ar }) { const [k, setK] = useState(0), keys = [...LS, 7]; return html`<${CaseRun} key=${k} ar=${ar} keys=${keys} k=${k} pick=${setK} />`; }

  /* ── section 12: the slide's seven input instances (heights read from its figure). The average depends on how often each input comes ── */
  const IN = [['A', 5], ['B', 3.3], ['C', 4], ['D', 5], ['E', 2.5], ['F', 4.2], ['G', 3]];
  function Instances({ ar }) {
    const [w, setW] = useState(IN.map(() => 1)), sum = w.reduce((a, b) => a + b, 0), avg = IN.reduce((s, x, j) => s + x[1] * w[j], 0) / sum, hi = Math.max(...IN.map(x => x[1])), lo = Math.min(...IN.map(x => x[1])), even = w.every(x => x === w[0]);
    const Y = v => 150 - v * 25, X = j => 32 + j * 30, bump = j => setW(w.map((q, m) => m === j ? (q >= 9 ? 1 : q + 4) : q));
    const en = even ? `Worst = ${hi} ms, best = ${lo} ms. If all inputs are equally likely, the average is <b>${avg.toFixed(2)} ms</b>. <b>Tap a bar</b> to make that input more frequent.` : `The average moved to <b>${avg.toFixed(2)} ms</b>, but the best and worst lines did not move. That is why the average needs the <b>probability distribution of the input</b>.`;
    const a = even ? `الـ worst عند ${B(hi + ' ms')} والـ best عند ${B(lo + ' ms')}. لو كل الـ inputs ليها نفس الاحتمال، المتوسط ${B(`<b>${avg.toFixed(2)} ms</b>`)}. <b>دوس على عمود</b> عشان الـ input ده ييجي أكتر.` : `المتوسط اتحرك لـ ${B(`<b>${avg.toFixed(2)} ms</b>`)}، بس خطوط الـ best والـ worst مكانها. عشان كده الـ average محتاج <b>الـ probability distribution بتاعة الـ input</b>.`;
    return html`<${Frame} ar=${ar} en=${en} a=${a}>
      <svg className="alv1-svg" viewBox="0 0 310 190" role="img" aria-label="Running time of seven input instances with the worst, average and best lines">
        <path d="M26 10V150H246" className="alv1-ax" />${[1, 2, 3, 4, 5].map(v => html`<text key=${v} x="18" y=${Y(v) + 5} textAnchor="end" style=${{ fill: 'var(--graphite)' }}>${v}</text>`)}<text x="4" y="12">ms</text>
        ${IN.map(([n, v], j) => html`<g key=${n} role="button" tabIndex=${0} aria-label=${`Input ${n}, ${v} ms, weight ${w[j]}`} style=${{ cursor: 'pointer' }} onClick=${() => bump(j)} onKeyDown=${e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); bump(j); } }}><rect x=${X(j) - 3} y="14" width="28" height="172" fill="transparent" /><rect x=${X(j)} y=${Y(v)} width="21" height=${150 - Y(v)} rx="2" style=${{ fill: 'var(--fig-k, var(--k-algo))', opacity: w[j] > 1 ? 1 : .5 }} /><text x=${X(j) + 10.5} y="167" textAnchor="middle">${n}</text><text x=${X(j) + 10.5} y="184" textAnchor="middle" style=${{ fill: 'var(--graphite)' }}>×${w[j]}</text></g>`)}
        ${[[hi, 'worst', 'var(--pen)', 5], [lo, 'best', 'var(--ok)', 5]].map(([v, t, c]) => html`<g key=${t}><path d=${`M26 ${Y(v)}H250`} style=${{ stroke: c, strokeWidth: 2.2, strokeDasharray: '6 4' }} /><text x="254" y=${Y(v) + 5} style=${{ fill: c }}>${t}</text></g>`)}
        <path d=${`M26 ${Y(avg)}H250`} style=${{ stroke: 'var(--ink)', strokeWidth: 2.4 }} /><text x="254" y=${Y(avg) + 5}>average</text>
      </svg>
      <div className="alv1-ch" style=${{ gridTemplateColumns: '1fr', margin: '6px 0 0' }}><button type="button" onClick=${() => setW(IN.map(() => 1))}>All inputs equally likely</button></div>
    </${Frame}>`;
  }

  /* ── sections 6 and 7: pseudocode run line by line. The recorders run the algorithm and note every comparison ── */
  const SEL = ['for j ← 1 to n-1', '  smallest ← j', '  for i ← j + 1 to n', '    if A[i] < A[smallest]', '      smallest ← i', '  Exchange A[j] ↔ A[smallest]'];
  function recSel(A0) {
    const A = A0.slice(), n = A.length, S = []; let cmp = 0;
    for (let j = 0; j < n - 1; j++) {
      let s = j;
      for (let i = j + 1; i < n; i++) {
        const less = A[i] < A[s], old = s; cmp++; if (less) s = i;
        S.push({ A: A.slice(), at: less ? [3, 4] : [3], j, i, s, vars: [`j = ${j + 1}`, `i = ${i + 1}`, `smallest = ${s + 1}`, `comparisons = ${cmp}`], en: `Round ${j + 1}: is ${A[i]} &lt; ${A[old]}? ${less ? `<b>Yes</b>, smallest ← ${i + 1}.` : 'No.'}`, ar: `اللفة ${j + 1}: هل ${B(`${A[i]} &lt; ${A[old]}`)}؟ ${less ? `<b>أيوه</b>، يبقى ${B(`smallest ← ${i + 1}`)}.` : 'لأ.'}` });
      }
      const x = A[j], y = A[s]; A[j] = y; A[s] = x;
      S.push({ A: A.slice(), at: [5], j, i: -1, s: -1, done: j + 1, vars: [`j = ${j + 1}`, `comparisons = ${cmp}`], en: s === j ? `End of round ${j + 1}: ${y} is already in place. <b>${A.join(' ')}</b>` : `End of round ${j + 1}: exchange ${x} with ${y}. <b>${A.join(' ')}</b>`, ar: s === j ? `آخر اللفة ${j + 1}: الـ ${y} في مكانه أصلًا. ${B(`<b>${A.join(' ')}</b>`)}` : `آخر اللفة ${j + 1}: بدّل ${x} مع ${y}. ${B(`<b>${A.join(' ')}</b>`)}` });
    }
    const e = S[S.length - 1]; e.done = n; e.en += '. The last element is in place too.'; e.ar += '. وآخر عنصر بقى في مكانه لوحده.';
    return S;
  }
  const MAX = ['Algorithm arrayMax(A, n)', '  Input array A of n integers', '  Output maximum element of A', '  currentMax ← A[0]', '  for i ← 1 to n - 1 do', '    if A[i] > currentMax then', '      currentMax ← A[i]', '  return currentMax'];
  function recMax(A) {
    let m = A[0], at = 0, up = 0; const S = [{ A, at: [3], i: -1, s: 0, vars: [`currentMax = ${m}`], en: `Start: currentMax ← A[0] = <b>${m}</b>.`, ar: `البداية: ${B(`currentMax ← A[0] = <b>${m}</b>`)}.` }];
    for (let i = 1; i < A.length; i++) { const old = m, y = A[i] > m; if (y) { m = A[i]; at = i; up++; }
      S.push({ A, at: y ? [5, 6] : [5], i, s: at, vars: [`i = ${i}`, `currentMax = ${m}`], en: `Is A[${i}] = ${A[i]} &gt; ${old}? ${y ? `<b>Yes</b>, currentMax ← ${m}.` : 'No.'}`, ar: `هل ${B(`A[${i}] = ${A[i]} &gt; ${old}`)}؟ ${y ? `<b>أيوه</b>، يبقى ${B(`currentMax ← ${m}`)}.` : 'لأ.'}` }); }
    S.push({ A, at: [7], i: -1, s: at, vars: [`currentMax = ${m}`], en: `Return <b>${m}</b>. ${A.length - 1} comparisons (always n - 1), ${up} update${up === 1 ? '' : 's'}.`, ar: `بيرجع <b>${m}</b>. عدد المقارنات ${A.length - 1} (دايمًا ${B('n - 1')})، والتحديثات ${up}.` });
    return S;
  }
  function Trace({ ar, code, rec, data, k, pick, base, names }) {
    const S = rec(data[k]), [i, ctl] = useSteps(S.length, 1500), s = S[i], n = s.A.length;
    const tag = q => [q === s.j ? 'j' : '', q === s.i ? 'i' : ''].filter(Boolean).join(',');
    return html`<${Frame} ar=${ar} en=${s.en} a=${s.ar} bar=${html`<${Bar} steps=${S} i=${i} ctl=${ctl} />`}>
      <${Chips} items=${names} on=${k} pick=${pick} label="Array" />
      <div className="alv1-code">${code.map((l, q) => html`<div key=${q} className=${s.at.includes(q) ? 'at' : ''}>${l}</div>`)}</div>
      <div className="alv1-arr" style=${{ gridTemplateColumns: `repeat(${n}, minmax(0,1fr))` }}>${s.A.map((x, q) => html`<div key=${q}><small>${tag(q)}</small><div className=${'alv1-c' + (q < (s.done || (s.j || 0)) ? ' hit' : q === s.s ? ' mn' : '') + (q === s.i ? ' on' : '')}>${x}</div><small>${q + base}</small></div>`)}</div>
      <div className="alv1-vs">${s.vars.map(v => html`<span key=${v}>${v}</span>`)}</div>
    </${Frame}>`;
  }
  const D1 = [[8, 12, 5, 9, 2], [7, 3, 9, 1]], D2 = [[8, 12, 5, 9, 2], [4, 9, 2, 11, 11, 6, 15]];
  function Select({ ar }) { const [k, setK] = useState(0); return html`<${Trace} key=${k} ar=${ar} code=${SEL} rec=${recSel} data=${D1} k=${k} pick=${setK} base=${1} names=${D1.map(a => a.join(' '))} />`; }
  function ArrMax({ ar }) { const [k, setK] = useState(0); return html`<${Trace} key=${k} ar=${ar} code=${MAX} rec=${recMax} data=${D2} k=${k} pick=${setK} base=${0} names=${D2.map(a => a.join(' '))} />`; }

  /* ── section 4: adding two n-bit integers takes n steps. c = 5 time units for one pair of bits (our number) ── */
  const NB = { 4: [11, 6], 6: [45, 27], 8: [181, 110] }, BC = 5;
  function AddRun({ ar, n, ns, k, pick }) {
    const [x, y] = NB[n], bit = (v, p) => (v >> p) & 1, carry = [0]; for (let p = 0; p < n; p++) carry.push(bit(x, p) + bit(y, p) + carry[p] > 1 ? 1 : 0);
    const steps = [{ en: `Two integers of n = ${n} bits. Work from right to left, one pair of bits a step.`, ar: `رقمين كل واحد ${B(`n = ${n}`)} bits. نشتغل من اليمين للشمال، كل خطوة زوج bits.` }, ...Array.from({ length: n }, (_, p) => { const s = bit(x, p) + bit(y, p) + carry[p]; return { en: `Step ${p + 1}: ${bit(x, p)} + ${bit(y, p)} + carry ${carry[p]} = ${s}: write ${s & 1}, carry ${s >> 1}. Time so far: <b>${(p + 1) * BC}</b>.`, ar: `الخطوة ${p + 1}: ${B(`${bit(x, p)} + ${bit(y, p)} + ${carry[p]} = ${s}`)}، نكتب ${s & 1} والـ carry ${s >> 1}. الوقت لحد هنا <b>${(p + 1) * BC}</b>.` }; }),
      { en: `n steps: <b>T(n) = c * n = ${BC} * ${n} = ${BC * n}</b>. Double n and the time doubles: <b>linear</b>.`, ar: `عدد الخطوات n:<span class="ltr"><b>T(n) = c * n = ${BC} * ${n} = ${BC * n}</b></span>لو n اتضاعفت الوقت يتضاعف: <b>linear</b>.` }];
    const [i, ctl] = useSteps(steps.length, 1300), done = Math.min(n, i), cur = i >= 1 && i <= n ? i - 1 : -1, cols = Array.from({ length: n + 1 }, (_, q) => n - q), cell = (v, p, cls) => html`<div className=${'alv1-c' + (p === cur ? ' on' : '') + (cls || '')} style=${{ height: '29px' }}>${v}</div>`;
    return html`<${Frame} ar=${ar} en=${steps[i].en} a=${steps[i].ar} bar=${html`<${Bar} steps=${steps} i=${i} ctl=${ctl} />`}>
      <${Chips} items=${ns.map(q => 'n = ' + q)} on=${k} pick=${pick} label="Number of bits" />
      <div className="alv1-arr" style=${{ gridTemplateColumns: `repeat(${n + 1}, minmax(0,1fr))` }}>${cols.map(p => html`<div key=${p} style=${{ display: 'grid', gap: '3px' }}><small>${p <= done && carry[p] ? 'c 1' : ''}</small>${p < n ? cell(bit(x, p), p) : html`<div className="alv1-c" style=${{ height: '29px', borderColor: 'transparent', background: 'none' }}></div>`}${p < n ? cell(bit(y, p), p) : html`<div className="alv1-c" style=${{ height: '29px', borderColor: 'transparent', background: 'none' }}>+</div>`}${cell(p < done ? bit(x, p) ^ bit(y, p) ^ carry[p] : p === n && done === n ? carry[n] : '', p, p < done || (p === n && done === n) ? ' hit' : '')}</div>`)}</div>
      <p className="alv1-t">Time used (c = ${BC} units for one step)</p>
      <div className="alv1-row" style=${{ gridTemplateColumns: 'minmax(0,1fr) 64px' }}><i style=${{ width: 100 * done / 8 + '%' }}></i><b>${done * BC} units</b></div>
    </${Frame}>`;
  }
  function Adder({ ar }) { const [k, setK] = useState(0), ns = [4, 6, 8]; return html`<${AddRun} key=${k} ar=${ar} n=${ns[k]} ns=${ns} k=${k} pick=${setK} />`; }

  /* ── section 4: fixed part + variable part of the space ── */
  function Space({ ar }) {
    const [k, setK] = useState(0), [n, setN] = useState(4), fixed = ['program', 'constants', 'x', 'y'], rec = k === 1;
    return html`<${Frame} ar=${ar} en=${`<b>Space = fixed part + variable part.</b> Change n: the fixed part stays the same, ${rec ? 'the recursion stack gets one frame for each call' : 'the array allocated while running grows'}. (Our picture; the parts are the slide's.)`} a=${`المساحة = <b>جزء ثابت + جزء متغير</b>. غيّر n: الثابت زي ما هو، و${rec ? 'الـ recursion stack بيزيد frame مع كل call' : 'الـ array اللي اتحجزت وقت التشغيل بتكبر'}. (الرسمة من عندنا، والأجزاء من السلايد.)`}>
      <${Chips} items=${['Dynamic array', 'Recursion stack']} on=${k} pick=${setK} label="Variable part" />
      <p className="alv1-t">Fixed part: does not depend on n</p><div className="alv1-mem">${fixed.map(x => html`<span key=${x}>${x}</span>`)}</div>
      <p className="alv1-t">Variable part: depends on n</p><div className="alv1-mem" style=${{ minHeight: '92px', alignContent: 'flex-start' }}>${Array.from({ length: n }, (_, j) => html`<span key=${j} className="v">${rec ? 'f(' + (n - j) + ')' : 'A[' + j + ']'}</span>`)}</div>
      <${Range} name="n" v=${n} set=${setN} min=${1} max=${12} /><p className="alv1-eq">fixed + ${n} ${rec ? (n === 1 ? 'frame' : 'frames') : (n === 1 ? 'cell' : 'cells')}</p>
    </${Frame}>`;
  }

  /* ── section 13: the common orders for one n. Values are exact (BigInt); bar lengths are on a log scale ── */
  const show = v => { const s = String(v); return s.length <= 9 ? s.replace(/\B(?=(\d{3})+$)/g, ',') : s[0] + '.' + s[1] + ' × 10^' + (s.length - 1); };
  const orders = p => { const n = 1n << BigInt(p), q = BigInt(p); return [['O(1)', 1n], ['O(log n)', q], ['O(n)', n], ['O(n log n)', n * q], ['O(n²)', n * n], ['O(n³)', n * n * n], ['O(2ⁿ)', 1n << n]]; };
  function Growth({ ar }) {
    const [p, setP] = useState(3), n = 1 << p, R = orders(p), lg = v => Math.log2(Number(v) + 1), top = Math.max(...R.map(r => lg(r[1]))), c3 = R[5][1], ex = R[6][1];
    return html`<${Frame} ar=${ar} en=${ex > c3 ? `At n = ${n}, 2ⁿ = ${show(ex)} has passed n³ = ${show(c3)}. For large n the <b>order</b> decides, whatever happens at small n.` : `At n = ${n}, 2ⁿ = ${show(ex)} is not above n³ = ${show(c3)} yet. <b>Small n can fool you:</b> keep moving the slider.`} a=${ex > c3 ? `عند ${B('n = ' + n)} الـ ${B('2ⁿ = ' + show(ex))} عدت ${B('n³ = ' + show(c3))}. مع n الكبيرة <b>الـ order</b> هو اللي بيحكم.` : `عند ${B('n = ' + n)} الـ ${B('2ⁿ = ' + show(ex))} لسه معدتش ${B('n³ = ' + show(c3))}. <b>الـ n الصغيرة بتخدع:</b> كمّل تحريك.`}>
      <${Range} name=${'n = ' + n} v=${p} set=${setP} min=${1} max=${6} show=${''} />
      ${R.map(([t, v]) => html`<div key=${t} className="alv1-row"><span>${t}</span><i style=${{ width: Math.max(1, 100 * lg(v) / top) + '%' }}></i><b>${show(v)}</b></div>`)}
      <p className="alv1-t" style=${{ color: 'var(--graphite)', textAlign: 'center' }}>steps for this n (bars on a log scale, log base 2)</p>
    </${Frame}>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'al-1-adder': Adder, 'al-1-space': Space, 'al-1-select': Select, 'al-1-max': ArrMax, 'al-1-cases': Cases, 'al-1-instances': Instances, 'al-1-bounds': Bounds, 'al-1-growth': Growth });
})();

/* ── part L2 ── */
// Analysis of Algorithms visuals, Lecture 2: the line-by-line step counter, nested loops line by line, the growing sum (√n), the race of the counters, the loop-line rule,
// the triangle of j<=i, the measured sheet programs, two growth orders against each other, and the worst accepted order. Every count is made by running the loop, never typed.
(function () {
  const { useState, useEffect } = React;
  const { html, Cap, calm } = window.FIGKIT;
  const CSS = `
.alv2-w{ max-width:440px; margin:0 auto; color:var(--ink); display:grid; gap:8px; } .alv2-w > *{ min-width:0; }
.alv2-tabs{ display:flex; gap:4px; } .alv2-tabs button{ flex:1 1 auto; min-width:0; font:700 .78rem/1.15 var(--body); min-height:32px; padding:3px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.alv2-tabs.alv2-mono button{ font-family:var(--mono); font-variant-ligatures:none; } .alv2-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.alv2-seg{ display:grid; grid-template-columns:52px minmax(0,1fr); gap:6px; align-items:center; font:700 .8rem/1.2 var(--body); }
.alv2-tb{ border:1.5px solid var(--line); border-radius:8px; overflow:hidden; background:var(--paper); }
.alv2-tb > *{ display:grid; grid-template-columns:minmax(0,1fr) 62px; gap:4px; align-items:center; width:100%; box-sizing:border-box; padding:3px 6px; min-height:25px; border:0; border-left:4px solid transparent; background:none; color:var(--ink); font:500 .76rem/1.25 var(--mono); font-variant-ligatures:none; text-align:left; }
.alv2-tb > button{ cursor:pointer; min-height:26px; } .alv2-tb > * > span:first-child{ white-space:pre; overflow:hidden; } .alv2-tb > * > span:last-child{ text-align:right; font-weight:700; font-variant-numeric:tabular-nums; }
.alv2-tb > .alv2-h{ font:700 .75rem/1.2 var(--body); color:var(--graphite); border-bottom:1.5px solid var(--line); } .alv2-tb > .alv2-on{ background:color-mix(in srgb, var(--fig-k) 20%, var(--paper)); border-left-color:var(--fig-k); font-weight:700; }
.alv2-tb > .alv2-sum{ border-top:1.5px solid var(--line); font-weight:700; } .alv2-tb.alv2-wide > *{ grid-template-columns:minmax(0,1fr) 84px; }
.alv2-say{ border:1.5px solid var(--graphite); border-radius:8px; background:var(--paper); padding:5px 9px; font:700 .82rem/1.35 var(--mono); font-variant-ligatures:none; min-height:20px; } .alv2-say.alv2-ok{ border-color:var(--ok); } .alv2-say.alv2-no{ border-color:var(--pen); }
.alv2-say b{ color:var(--fig-k); } .alv2-n{ font:600 .78rem/1 var(--body); color:var(--graphite); font-variant-numeric:tabular-nums; }
.fig-stage .alv2-svg{ display:block; width:100%; max-width:380px; height:auto; margin:0 auto; } .alv2-svg text{ font:600 15px/1 var(--body); fill:var(--ink); } .alv2-svg text.alv2-g{ fill:var(--graphite); } .alv2-svg text.alv2-r{ fill:var(--pen); } .alv2-svg text.alv2-k{ fill:var(--fig-k); font-weight:800; }
.alv2-svg .alv2-bar{ fill:color-mix(in srgb, var(--fig-k) 45%, var(--paper)); stroke:var(--fig-k); stroke-width:1.5; } .alv2-svg .alv2-stop{ fill:color-mix(in srgb, var(--pen) 30%, var(--paper)); stroke:var(--pen); stroke-width:1.5; }
.alv2-svg .alv2-off{ fill:none; stroke:var(--line); stroke-width:1.5; } .alv2-svg .alv2-ax{ stroke:var(--graphite); stroke-width:1.6; fill:none; } .alv2-svg .alv2-lim{ stroke:var(--pen); stroke-width:1.8; stroke-dasharray:6 4; fill:none; }
.alv2-svg .alv2-la{ stroke:var(--fig-k); stroke-width:3.4; fill:none; } .alv2-svg .alv2-lb{ stroke:var(--pen); stroke-width:3; stroke-dasharray:8 4; fill:none; }
.alv2-race{ display:grid; gap:4px; } .alv2-race > div{ display:grid; grid-template-columns:70px minmax(0,1fr) 74px; gap:6px; align-items:center; border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:5px 7px; font:600 .76rem/1.25 var(--mono); font-variant-ligatures:none; } .alv2-race > div.alv2-done{ border-color:var(--ok); }
.alv2-race b{ font-weight:700; text-align:right; } .alv2-race .alv2-done b{ color:var(--ok); }
.alv2-three{ display:grid; grid-template-columns:44px minmax(0,1fr) minmax(0,1fr); border:1.5px solid var(--line); border-radius:8px; overflow:hidden; background:var(--paper); } .alv2-three.alv2-four{ grid-template-columns:34px minmax(0,1.2fr) minmax(0,1fr) minmax(0,1fr); } .alv2-three span{ padding:4px 6px; font:600 .78rem/1.3 var(--mono); text-align:right; border-top:1px solid var(--line); } .alv2-three span.alv2-h{ border-top:0; font:700 .75rem/1.25 var(--body); color:var(--graphite); }
.alv2-code{ margin:0; font:500 .76rem/1.42 var(--mono); font-variant-ligatures:none; background:var(--paper); border:1.5px solid var(--line); border-radius:8px; padding:5px 8px; white-space:pre; overflow:hidden; }
.alv2-pick{ display:grid; grid-template-columns:1fr auto 1fr; gap:6px; align-items:center; font:700 .8rem/1 var(--body); } .alv2-pick select{ min-width:0; width:100%; font:700 16px/1.2 var(--body); min-height:34px; padding:2px 6px; border-radius:8px; border:2px solid var(--fig-k); background:var(--paper); color:var(--ink); } .alv2-pick select.alv2-b{ border-color:var(--pen); border-style:dashed; }
.alv2-rng{ display:grid; grid-template-columns:84px minmax(0,1fr); gap:8px; align-items:center; font:700 .82rem/1.2 var(--mono); } .alv2-rng input{ width:100%; min-width:0; accent-color:var(--fig-k); height:28px; margin:0; }
.alv2-two{ display:grid; grid-template-columns:1fr 1fr; gap:6px; } .alv2-two > div{ min-width:0; border:1.5px solid var(--fig-k); border-radius:8px; background:var(--paper); padding:4px 7px; font:700 .78rem/1.4 var(--mono); } .alv2-two > div.alv2-b{ border-color:var(--pen); border-style:dashed; } .alv2-two small{ display:block; font:700 .75rem/1.3 var(--body); color:var(--graphite); }
.alv2-tb > .alv2-bad{ opacity:.5; } .alv2-tb > .alv2-bad > span:first-child{ text-decoration:line-through; }
`;
  if (!document.getElementById('alv2-css')) { const s = document.createElement('style'); s.id = 'alv2-css'; s.textContent = CSS; document.head.appendChild(s); }
  const cx = (...a) => a.filter(Boolean).join(' '), H = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;
  const c = s => `<bdi dir="ltr">${s}</bdi>`, L = s => `<span class="ltr">${s}</span>`, num = x => String(x).replace(/\B(?=(\d{3})+$)/g, ',');
  const Tabs = ({ list, i, set, label, mono }) => html`<div className=${cx('alv2-tabs', mono && 'alv2-mono')} role="group" aria-label=${label}>${list.map((x, j) => html`<button key=${j} aria-pressed=${String(i === j)} onClick=${() => set(j)}>${x}</button>`)}</div>`;
  const Seg = p => html`<div className="alv2-seg"><span>${p.label}</span><${Tabs} ...${p} /></div>`;
  const Frame = ({ en, ar, showAr, bar, children }) => html`<figure className="fig"><div className="fig-stage"><div className="alv2-w" dir="ltr">${children}</div></div><${Cap} en=${en} ar=${ar} showAr=${showAr} />${bar}</figure>`;
  function useRun(n, ms) {
    const [i, setI] = useState(calm() ? 1e6 : 0), [play, setPlay] = useState(!calm()), j = Math.min(i, n - 1);
    useEffect(() => { if (!play) return; if (j >= n - 1) { setPlay(false); return; } const t = setTimeout(() => setI(j + 1), ms); return () => clearTimeout(t); }, [j, play, n]);
    return [j, { go: k => { setPlay(false); setI(k); }, replay: () => { setI(0); setPlay(!calm()); } }];
  }
  const RunBar = ({ n, i, ctl }) => html`<div className="fig-bar"><span className="alv2-n">Step ${i + 1} / ${n}</span><span className="grow"></span>
    <button className="fig-btn" onClick=${() => ctl.go(Math.max(0, i - 1))} disabled=${i === 0} aria-label="Previous step">‹ Back</button>
    <button className="fig-btn" onClick=${() => ctl.go(Math.min(n - 1, i + 1))} disabled=${i === n - 1} aria-label="Next step">Next ›</button>
    <button className="fig-btn" onClick=${ctl.replay}>↻ Replay</button></div>`;

  /* ── section 1: the step counter. run(n) gives the executed lines in order: [line, message, test result] ── */
  const PR = [
    { t: 'sum of array', code: ['s = 0;', 'for(i=0; i<n; i=i+1)', '   s = s + A[i];', 'return s;'], tot: '2n + 3', f: n => 2 * n + 3,
      run: n => { const o = [[0, 's = 0']]; let i = 0; for (;;) { o.push([1, `i = ${i}: ${i} < ${n}`, i < n]); if (!(i < n)) break; o.push([2, `add A[${i}]`]); i++; } o.push([3, 'return s']); return o; } },
    { t: 'i<=n, 2 lines', code: ['total = 0;', 'for(i=1; i<=n; i++)', '   total = total+i;', '   x = x+1;', 'return total;'], tot: '3n + 3', f: n => 3 * n + 3,
      run: n => { const o = [[0, 'total = 0']]; let i = 1, s = 0; for (;;) { o.push([1, `i = ${i}: ${i} <= ${n}`, i <= n]); if (!(i <= n)) break; s += i; o.push([2, `total = ${s}`]); o.push([3, 'x = x + 1']); i++; } o.push([4, `return ${s}`]); return o; } },
    { t: 'i = i*2', code: ['sum = 0;', 'for(i=1; i<n; i=i*2)', '   sum = sum+i;'], tot: '2 log n + 2', f: null,
      run: n => { const o = [[0, 'sum = 0']]; let i = 1, s = 0; for (;;) { o.push([1, `i = ${i}: ${i} < ${n}`, i < n]); if (!(i < n)) break; s += i; o.push([2, `sum = ${s}`]); i *= 2; } return o; } }];
  function CounterRun({ p, n, ar, top }) {
    const st = p.run(n), [i, ctl] = useRun(st.length, 1100), cur = st[i], end = i === st.length - 1;
    const cnt = p.code.map((_, k) => st.slice(0, i + 1).filter(x => x[0] === k).length), sum = cnt.reduce((a, b) => a + b, 0);
    const cap = end ? [`Finished: ${sum} steps for n = ${n}. The formula gives <b>${p.tot} = ${sum}</b>. The loop line has one more than its body.`, `خلصنا، والمجموع ${sum}. والقانون:${L(`${p.tot} = ${sum}`)}سطر الـ loop أكتر من الـ body بواحد.`]
      : cur[2] === true ? ['The test is <b>true</b>: count the loop line, then go into the body.', 'الشرط <b>true</b>: نعد سطر الـ loop وندخل جوه.']
      : cur[2] === false ? ['The test is <b>false</b>. It still costs one step: this is the famous <b>+ 1</b>.', 'الشرط <b>false</b>، بس برضه بخطوة: هو ده الـ <b>+ 1</b> المشهور.'] : ['This line runs once now: add 1 to its counter.', 'السطر ده اتنفذ مرة: نزود عداده 1.'];
    return html`<${Frame} showAr=${ar} en=${cap[0]} ar=${cap[1]} bar=${html`<${RunBar} n=${st.length} i=${i} ctl=${ctl} />`}>${top}
      <div className="alv2-tb"><div className="alv2-h"><span>line</span><span>cost × times</span></div>${p.code.map((x, k) => html`<div key=${k} className=${cur[0] === k ? 'alv2-on' : ''}><span>${x}</span><span>1 × ${cnt[k]}</span></div>`)}<div className="alv2-sum"><span>steps so far</span><span>${sum}</span></div></div>
      <div className=${cx('alv2-say', cur[2] === true && 'alv2-ok', cur[2] === false && 'alv2-no')}>${cur[1]}${cur[2] == null ? '' : cur[2] ? '  ✓ true' : '  ✗ false'}</div></${Frame}>`;
  }
  function Counter({ ar }) {
    const [k, setK] = useState(0), [m, setM] = useState(2), p = PR[k], ns = p.f ? [1, 2, 3, 4, 5] : [2, 4, 8, 16, 32], n = ns[m];
    const top = html`<${React.Fragment}><${Tabs} label="Program" list=${PR.map(x => x.t)} i=${k} set=${setK} /><${Seg} label="n =" list=${ns} i=${m} set=${setM} /></${React.Fragment}>`;
    return html`<${CounterRun} key=${k + '-' + n} p=${p} n=${n} ar=${ar} top=${top} />`;
  }

  /* ── section 2: two and three nested loops, counted by running them ── */
  const NE = [
    { t: 'add: 2 loops', sp: '3n² + 3', code: ['for(i=0; i<n; i=i+1)', ' for(j=0; j<n; j=j+1)', '  C[i,j]=A[i,j]+B[i,j];'], fo: ['n+1', 'n(n+1)', 'n×n'], tot: '2n² + 2n + 1', o: 'O(n²)',
      run: n => { const k = [0, 0, 0]; for (let i = 0; k[0]++, i < n; i++) for (let j = 0; k[1]++, j < n; j++) k[2]++; return k; } },
    { t: 'multiply: 3 loops', sp: '3n² + 4', code: ['for(i=0; i<n; i=i+1)', ' for(j=0; j<n; j=j+1)', '  C[i,j]=0;', '  for(k=0; k<n; k=k+1)', '   C[i,j]+=A[i,k]*B[k,j];'], fo: ['n+1', 'n(n+1)', 'n×n', 'n×n(n+1)', 'n×n×n'], tot: '2n³ + 3n² + 2n + 1', o: 'O(n³)',
      run: n => { const k = [0, 0, 0, 0, 0]; for (let i = 0; k[0]++, i < n; i++) for (let j = 0; k[1]++, j < n; j++) { k[2]++; for (let q = 0; k[3]++, q < n; q++) k[4]++; } return k; } }];
  const NW = [['The outer line: n true tests and one false test.', 'السطر الخارجي: n مرة true ومرة أخيرة false.'], ['The j loop costs n + 1, and it <b>starts again n times</b>: multiply.', `الـ loop بتاعة j بـ ${c('n + 1')}، و<b>بتبدأ من الأول n مرة</b>: اضرب.`],
    ['Inside two loops: n rounds of i, each with n rounds of j.', 'جوه 2 loops: عدد n لفة للـ i، وفي كل واحدة n لفة للـ j.'], ['The k loop costs n + 1 and starts again for every cell: n × n times.', `الـ loop بتاعة k بـ ${c('n + 1')}، وبتبدأ من الأول مع كل خانة: ${c('n × n')} مرة.`], ['Inside three loops: this line gives the <b>highest power</b>.', 'جوه 3 loops: السطر ده هو صاحب <b>أكبر أس</b>.']];
  function Nest({ ar }) {
    const [k, setK] = useState(1), [m, setM] = useState(3), [ln, setLn] = useState(1), [mode, setMode] = useState(0), p = NE[k], n = m + 1, v = p.run(n), l = Math.min(ln, p.code.length - 1);
    return html`<${Frame} showAr=${ar} en=${NW[l][0]} ar=${NW[l][1]}><${Tabs} label="Program" list=${NE.map(x => x.t)} i=${k} set=${setK} /><${Seg} label="n =" list=${[1, 2, 3, 4, 5, 6]} i=${m} set=${setM} />
      <div className="alv2-tb alv2-wide">${p.code.map((x, j) => html`<button key=${j} className=${l === j ? 'alv2-on' : ''} aria-pressed=${String(l === j)} onClick=${() => setLn(j)}><span>${x}</span><span>${mode ? v[j] : p.fo[j]}</span></button>`)}</div>
      <${Tabs} label="Show" list=${['formula of each line', 'count for n = ' + n]} i=${mode} set=${setMode} />
      <div className="alv2-say">f(${n}) = ${v.join('+')} = <b>${v.reduce((a, b) => a + b, 0)}</b><br />${p.tot} = ${p.o}<br />space ${p.sp} = O(n²)</div></${Frame}>`;
  }

  /* ── section 3: the loop that stops when a growing sum passes n ── */
  const sums = n => { const o = []; for (let i = 1, C = 0; C <= n; i++) { C += i; o.push(C); } return o; };
  function SqrtRun({ n, ar, top }) {
    const a = sums(n), [i, ctl] = useRun(a.length, 900), C = a[i], k = i + 1, stop = C > n, W = 292 / Math.max(a.length, 6), y = v => 142 - v / a[a.length - 1] * 118;
    const cap = stop ? [`C = ${C} passed ${n}: stop after <b>${k} rounds</b>. √(2 × ${n}) = ${Math.sqrt(2 * n).toFixed(1)}, far less than ${n}.`, `الـ C عدت ${n}، فوقفنا بعد <b>${k} لفات</b>:${L(`√(2 × ${n}) = ${Math.sqrt(2 * n).toFixed(1)}`)}`] : [`Round ${k} adds ${k}. The steps get bigger, so C reaches n quickly.`, `اللفة رقم ${k} بتزود ${k}. الزيادة بتكبر كل مرة، فبنوصل بسرعة.`];
    return html`<${Frame} showAr=${ar} en=${cap[0]} ar=${cap[1]} bar=${html`<${RunBar} n=${a.length} i=${i} ctl=${ctl} />`}>${top}<div className="alv2-code">${['C=0;', 'for( i=1; C<=n; i=i+1)', '   C = C + i;'].join('\n')}</div>
      <svg className="alv2-svg" viewBox="0 0 300 164" role="img" aria-label="The sum C after every round, against the limit n"><path d="M4 142H296" className="alv2-ax" /><path d=${`M4 ${y(n)}H296`} className="alv2-lim" /><text x="6" y=${y(n) - 6} className="alv2-r">n = ${n}</text>
        ${a.slice(0, k).map((v, j) => html`<g key=${j}><rect x=${5 + j * W} y=${y(v)} width=${W - 4} height=${142 - y(v)} className=${v > n ? 'alv2-stop' : 'alv2-bar'} />${(a.length < 10 || j === i || j % 3 === 0 && i - j > 1) && html`<text x=${3 + j * W + W / 2} y="159" textAnchor="middle" className="alv2-g">${j + 1}</text>`}</g>`)}</svg>
      <div className=${cx('alv2-say', stop && 'alv2-no')}>C = k(k+1)/2 = ${k}×${k + 1}/2 = <b>${C}</b>${stop ? ' > n' : ''}</div></${Frame}>`;
  }
  function Sqrt({ ar }) { const N = [10, 30, 100], [m, setM] = useState(1); return html`<${SqrtRun} key=${m} n=${N[m]} ar=${ar} top=${html`<${Seg} label="n =" list=${N} i=${m} set=${setM} />`} />`; }

  /* ── section 4: five ways to move the counter, side by side ── */
  const RC = [['i = i+1', 1, i => i + 1, (i, n) => i < n, 'O(n)'], ['C = C+i', 0, (C, k) => C + k, (C, n) => C < n, 'O(√n)'], ['i = i*2', 1, i => i * 2, (i, n) => i < n, 'O(log n)'], ['i = i/2', null, i => i / 2, i => i > 1, 'O(log n)'], ['i = i*i', 2, i => i * i, (i, n) => i < n, 'O(log log n)']];
  const walk = (r, n) => { let v = r[1] == null ? n : r[1], o = [v], k = 0; while (r[3](v, n)) { k++; v = r[2](v, k); o.push(v); } return o; };
  function RaceRun({ n, ar, top }) {
    const w = RC.map(r => walk(r, n)), last = 1 + Math.log2(n), st = Array.from({ length: last + 1 }, (_, j) => j).concat([1e9]), [i, ctl] = useRun(st.length, 900), k = st[i], big = k === 1e9;
    const cap = big ? [`All finished. Rounds: ${w.map(x => num(x.length - 1)).join(', ')}. How the counter moves decides the order.`, `كله خلص. <b>طريقة حركة العداد</b> هي اللي بتحدد الـ order. عدد اللفات:${L(w.map(x => num(x.length - 1)).join(', '))}`] : k === 0 ? ['Five loops start together with the same n. Who reaches the end first?', 'خمس loops بدأوا مع بعض بنفس الـ n. مين هيوصل الأول؟'] : [`After ${k} round${k > 1 ? 's' : ''}: adding crawls, multiplying runs, squaring flies.`, `بعد ${k} لفة: الجمع ماشي على مهله، والضرب بيجري، والتربيع طاير.`];
    return html`<${Frame} showAr=${ar} en=${cap[0]} ar=${cap[1]} bar=${html`<${RunBar} n=${st.length} i=${i} ctl=${ctl} />`}>${top}
      <div className="alv2-race">${RC.map((r, j) => { const e = w[j].length - 1, dn = k >= e; return html`<div key=${j} className=${dn ? 'alv2-done' : ''}><span>${r[0]}</span><span>${num(w[j][Math.min(k, e)])}${dn ? html`<br />${r[4]}` : ''}</span><b>${dn ? `✓ ${num(e)}` : 'running'}</b></div>`; })}</div></${Frame}>`;
  }
  function Race({ ar }) { const N = [16, 256, 65536], [m, setM] = useState(1); return html`<${RaceRun} key=${m} n=${N[m]} ar=${ar} top=${html`<${Seg} label="n =" list=${N.map(num)} i=${m} set=${setM} />`} />`; }

  /* ── section 7: the price of a loop line ── */
  const plus = k => k === 0 ? 'n' : k > 0 ? `n + ${k}` : `n - ${-k}`;
  function LoopLine({ ar }) {
    const S = [-3, -2, 0, 1, 3], [a, setA] = useState(3), [e, setE] = useState(0), s = S[a], n = 6, ok = v => e ? v <= n : v < n, vals = []; let v = s; while (ok(v)) vals.push(v++);
    const tests = vals.length + 1, x = q => 14 + (q + 3) * 27.2, sh = s < 0 ? `(${s})` : s;
    const cap = [`Green values pass, the red one <b>breaks the condition</b>. Loop line ${plus(1 - s + e)}, body ${plus(-s + e)}.`, `الأخضر بيعدي من الشرط، والأحمر هو <b>اللي بيكسره</b>.${L(`loop: ${plus(1 - s + e)}, body: ${plus(-s + e)}`)}`];
    return html`<${Frame} showAr=${ar} en=${cap[0]} ar=${cap[1]}><${Seg} label="Start" list=${S} i=${a} set=${setA} /><${Seg} label="Test" list=${['i<n', 'i<=n']} i=${e} set=${setE} mono=${true} /><div className="alv2-code">for(i=${s}; i${e ? '<=' : '<'}n; i++)     // n = 6</div>
      <svg className="alv2-svg" viewBox="0 0 300 74" role="img" aria-label="Values of i that are tested"><path d="M4 28H296" className="alv2-ax" />${Array.from({ length: 11 }, (_, j) => j - 3).map(q => html`<g key=${q}><circle cx=${x(q)} cy="28" r="10" className=${vals.includes(q) ? 'alv2-bar' : q === v ? 'alv2-stop' : 'alv2-off'} style=${vals.includes(q) || q === v ? null : { fill: 'var(--paper)' }} /><text x=${x(q)} y="62" textAnchor="middle" className=${q === v ? 'alv2-r' : ''}>${q}</text></g>`)}</svg>
      <div className="alv2-tb alv2-wide"><div className="alv2-on"><span>line: 6 - ${sh} + 1${e ? ' + 1' : ''}</span><span>${tests} tests</span></div><div><span>body: one less</span><span>${vals.length} rounds</span></div></div></${Frame}>`;
  }

  /* ── section 8: j goes only up to i ── */
  function Tri({ ar }) {
    const [m, setM] = useState(3), [d, setD] = useState(0), n = m + 2; let body = 0; const cells = []; for (let i = 1; i <= n; i++) for (let j = 1; j <= n + 1; j++) { const on = j <= i; if (on) body++; cells.push([i, j, on]); }
    const z = Math.min(24, 168 / n), x0 = 40, lab = 1 + (n + 1) + n + (body + 1) + 2 * body, add = Array.from({ length: n }, (_, j) => j + 1).join('+');
    const cap = d ? [`A second copy turned upside down fills an n × (n+1) box: ${n * (n + 1)} cells. Half of it is <b>${body}</b>.`, `نسخة تانية مقلوبة كملت مستطيل ${c('n × (n+1)')} فيه ${n * (n + 1)} خانة. ونصه <b>${body}</b>.`] : [`Row i has only i cells: the body runs ${add} = <b>${body}</b> times, not ${n * n}.`, `الصف رقم i فيه i خانة بس. الـ body بيتنفذ:${L(`${add} = ${body}`)}`];
    return html`<${Frame} showAr=${ar} en=${cap[0]} ar=${cap[1]}><${Seg} label="n =" list=${[2, 3, 4, 5, 6, 7]} i=${m} set=${setM} /><${Tabs} label="Copy" list=${['one round = one row', 'add a flipped copy']} i=${d} set=${setD} />
      <svg className="alv2-svg" viewBox=${`0 0 300 ${n * z + 6}`} role="img" aria-label="Cells of the inner loop, one row for each i">${cells.map(([i, j, on]) => (on || d || j <= n) && html`<rect key=${i + '-' + j} x=${x0 + (j - 1) * z} y=${3 + (i - 1) * z} width=${z - 3} height=${z - 3} rx="3" className=${on ? 'alv2-bar' : d ? 'alv2-stop' : 'alv2-off'} />`)}${Array.from({ length: n }, (_, i) => html`<text key=${i} x="34" y=${3 + i * z + z / 2 + 4} textAnchor="end" className="alv2-g">i=${i + 1}</text>`)}</svg>
      <div className="alv2-say">n(n+1)/2 = ${n}×${n + 1}/2 = <b>${body}</b><br />S.E (lab form) = <b>${lab}</b></div></${Frame}>`;
  }

  /* ── section 11: run the sheet programs and divide by the answer ── */
  const lg = Math.log2, SZ = [8, 16, 32, 64];
  const SH = [
    { t: '1, 2', code: ['for (int i=1; i<=n; i++)', ' for (int j=1; j<=n; j++)', ' { printf("*"); break; }'], run: n => { let k = 0; for (let i = 1; i <= n; i++) for (let j = 1; j <= n; j++) { k++; break; } return k; }, by: [['n', n => n], ['n²', n => n * n]], cap: ['The stars are exactly n: break leaves the inner loop after one round. <b>O(n)</b>.', 'عدد النجوم n بالظبط: الـ break بتخرج بعد لفة واحدة. يبقى <b>خطي</b>.'] },
    { t: '3, 4', code: ['for (int i=n/2; i<=n; i++)', ' for (int j=1; j+n/2<=n; j++)', '  for (int k=1; k<=n; k=k*2)', '   count++;'], run: n => { let k = 0; for (let i = n / 2; i <= n; i++) for (let j = 1; j + n / 2 <= n; j++) for (let q = 1; q <= n; q *= 2) k++; return k; }, by: [['n² log n', n => n * n * lg(n)], ['n³', n => n ** 3]], cap: ['Divided by n² log n the number falls slowly towards 1/4: two halves of n. <b>O(n² log n)</b>.', `لما نقسم على ${c('n² log n')} الرقم بينزل بالراحة ناحية الربع، لأن فيه نصين n.`] },
    { t: '5, 6', code: ['for (int i=n/2; i<=n; i++)', ' for (int j=1; j<=n; j=2*j)', '  for (int k=1; k<=n; k=k*2)', '   count++;'], run: n => { let k = 0; for (let i = n / 2; i <= n; i++) for (let j = 1; j <= n; j *= 2) for (let q = 1; q <= n; q *= 2) k++; return k; }, by: [['n log² n', n => n * lg(n) ** 2], ['n²', n => n * n]], cap: ['Divided by n log² n it falls slowly towards 1/2. Divided by n² it sinks to 0: n² is too big.', `القسمة على ${c('n log² n')} بتنزل بالراحة ناحية النص. وعلى ${c('n²')} بتروح للصفر، يعني أكبر من اللازم.`] },
    { t: '7, 8', code: ['for (int i=0; i<n; i++)', ' for (int j=i; j<i*i; j++)', '  if (j%i == 0)', '   for (int k=0; k<j; k++)', '    printf("*");'], run: n => { let k = 0; for (let i = 0; i < n; i++) for (let j = i; j < i * i; j++) if (j % i === 0) k += j; return k; }, by: [['n⁴', n => n ** 4], ['n⁵', n => n ** 5]], cap: ['The slide says <b>O(n⁵)</b>: a safe upper bound. The measured stars follow n⁴/8, because of the if. ‡', `السلايد بيقول ${c('O(n⁵)')} وده upper bound سليم. بس النجوم ماشية مع ${c('n⁴/8')} بسبب الـ if. ‡`] }];
  const SHV = SH.map(p => SZ.map(p.run)), rt = x => x >= 10 ? x.toFixed(1) : x.toFixed(3);
  function Sheet2({ ar }) {
    const [k, setK] = useState(1), p = SH[k];
    return html`<${Frame} showAr=${ar} en=${p.cap[0]} ar=${p.cap[1]}><${Seg} label="Prob." list=${SH.map(x => x.t)} i=${k} set=${setK} /><div className="alv2-code">${p.code.join('\n')}</div>
      <div className="alv2-three alv2-four">${['n', 'inner line', '÷ ' + p.by[0][0], '÷ ' + p.by[1][0]].map((x, j) => html`<span key=${'h' + j} className="alv2-h">${x}</span>`)}${SZ.map((n, j) => [n, num(SHV[k][j]), rt(SHV[k][j] / p.by[0][1](n)), rt(SHV[k][j] / p.by[1][1](n))].map((x, q) => html`<span key=${j + '-' + q}>${x}</span>`))}</div></${Frame}>`;
  }

  /* ── section 12: two growth orders against each other; values come from log10 so that n! and nⁿ do not overflow ── */
  const l10 = Math.log10, lf = n => { let s = 0; for (let i = 2; i <= n; i++) s += l10(i); return s; }, stir = n => n < 3000 ? lf(Math.round(n)) : n * l10(n / Math.E) + .5 * l10(2 * Math.PI * n);
  const GF = [['1', () => 0], ['log n', n => l10(Math.log2(n))], ['√n', n => l10(n) / 2], ['n', n => l10(n)], ['n log n', n => l10(n) + l10(Math.log2(n))], ['n²', n => 2 * l10(n)], ['n³', n => 3 * l10(n)], ['2ⁿ', n => n * l10(2)], ['n!', stir], ['nⁿ', n => n * l10(n)]];
  const gv = (j, n) => 10 ** GF[j][1](n), sup = s => String(s).replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
  const show = (j, n) => { const e = GF[j][1](n); if (e === -Infinity) return '0'; if (e < 7) { const v = 10 ** e; return Math.abs(v - Math.round(v)) < 1e-6 * v || v >= 1000 ? num(Math.round(v)) : v.toFixed(1); } let f = Math.floor(e + 1e-9), m = (10 ** (e - f)).toFixed(1); if (m === '10.0') { m = '1.0'; f++; } return `${m === '1.0' ? '' : m + '×'}10${sup(f)}`; };
  function Growth({ ar }) {
    const NS = [2, 4, 8, 16, 30, 100, 1000], [a, setA] = useState(1), [b, setB] = useState(3), [ax, setAx] = useState(0), [m, setM] = useState(3), n = NS[m], lo = Math.min(a, b), hi = Math.max(a, b), slope = { 0: 0, 2: '1/2', 3: 1, 5: 2, 6: 3 };
    const N = 16, top = Math.max(3, Math.min(gv(a, N), gv(b, N)) * 1.7), pts = j => { let d = '', out = false; for (let q = 0; q <= 60 && !out; q++) { const X = ax ? .05 + q / 60 * 9.95 : 1 + q / 60 * (N - 1); let Y; if (ax) Y = GF[j][1](10 ** X) / 30; else Y = (j === 8 ? 10 ** (X % 1 ? lf(Math.floor(X)) + (X % 1) * l10(Math.floor(X) + 1) : lf(X)) : gv(j, X)) / top; if (Y > 1) { Y = 1; out = true; } if (Y < 0) Y = 0; d += (q ? 'L' : 'M') + (30 + q / 60 * 262).toFixed(1) + ' ' + (136 - Y * 124).toFixed(1); } return d; };
    const Pick = (v, set, cls, lab) => html`<select value=${v} aria-label=${lab} className=${cls} onChange=${e => set(+e.target.value)}>${GF.map((g, j) => html`<option key=${j} value=${j}>${g[0]}</option>`)}</select>`;
    const cap = a === b ? ['The same order twice. Pick two different ones.', 'اخترت نفس الـ order مرتين. اختار اتنين مختلفين.'] : ax ? [`On a log-log chart the <b>slope is the growth rate</b>${slope[a] != null && slope[b] != null ? `: slope ${slope[a]} against slope ${slope[b]}` : ''}.`, `في الـ log-log chart <b>ميل الخط هو سرعة الزيادة</b>.`] : [`<b>O(${GF[lo][0]}) grows slower</b>, so it is the faster algorithm for large n. For small n the curves may cross.`, `الأبطأ في الزيادة هو <b>${c('O(' + GF[lo][0] + ')')}</b>، يعني هو الـ algorithm الأسرع لما n تكبر.`];
    return html`<${Frame} showAr=${ar} en=${cap[0]} ar=${cap[1]}><div className="alv2-pick">${Pick(a, setA, '', 'First order')}<span>against</span>${Pick(b, setB, 'alv2-b', 'Second order')}</div><${Tabs} label="Axes" list=${['normal axes', 'log-log chart']} i=${ax} set=${setAx} />
      <svg className="alv2-svg" viewBox="0 0 300 158" role="img" aria-label=${`Curves of ${GF[a][0]} and ${GF[b][0]}`}><path d="M30 8V136H296" className="alv2-ax" /><text x="4" y="18" className="alv2-g">${ax ? '10³⁰' : 'T'}</text><text x="294" y="154" textAnchor="end" className="alv2-g">${ax ? 'n = 10¹⁰' : 'n = 16'}</text><text x="30" y="154" className="alv2-g">1</text><path d=${pts(b)} className="alv2-lb" /><path d=${pts(a)} className="alv2-la" /></svg>
      <label className="alv2-rng"><span>n = ${num(n)}</span><input type="range" min="0" max=${NS.length - 1} value=${m} aria-label="Value of n" onChange=${e => setM(+e.target.value)} /></label>
      <div className="alv2-two"><div><small>${GF[a][0]}</small>${show(a, n)} steps</div><div className="alv2-b"><small>${GF[b][0]}</small>${show(b, n)} steps</div></div></${Frame}>`;
  }

  /* ── section 12: the worst accepted order for an input length ── */
  const AC = [[10, '≤ 10', 'O(N!), O(N⁶)'], [15, '≤ 15', 'O(2ᴺ × N²)'], [20, '≤ 20', 'O(2ᴺ × N)'], [100, '≤ 100', 'O(N⁴)'], [400, '≤ 400', 'O(N³)'], [2e3, '≤ 2K', 'O(N² log N)'], [1e4, '≤ 10K', 'O(N²)'], [1e6, '≤ 1M', 'O(N log N)'], [1e8, '≤ 100M', 'O(N), O(log N), O(1)']];
  function Accept({ ar }) {
    const NS = [8, 12, 18, 50, 300, 1500, 5000, 5e5, 5e7], [m, setM] = useState(6), N = NS[m], w = AC.findIndex(r => N <= r[0]);
    return html`<${Frame} showAr=${ar} en=${`N = ${num(N)} is in the row ${AC[w][1]}. The worst accepted: <b>${AC[w][2]}</b>.${w ? ' Every row above is too slow.' : ''}`} ar=${`الـ N هنا ${num(N)}، وأسوأ حاجة مقبولة:${L(`<b>${AC[w][2]}</b>`)}${w ? 'وكل اللي فوقها بطيء زيادة.' : ''}`}>
      <label className="alv2-rng" style=${{ gridTemplateColumns: '112px minmax(0,1fr)' }}><span>N = ${num(N)}</span><input type="range" min="0" max=${NS.length - 1} value=${m} aria-label="Input length N" onChange=${e => setM(+e.target.value)} /></label>
      <div className="alv2-tb"><div className="alv2-h"><span>worst accepted algorithm</span><span>N</span></div>${AC.map((r, j) => html`<div key=${j} className=${j === w ? 'alv2-on' : j < w ? 'alv2-bad' : ''} style=${{ gridTemplateColumns: 'minmax(0,1fr) 66px' }}><span>${r[2]}</span><span>${r[1]}</span></div>`)}</div></${Frame}>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'al-2-counter': Counter, 'al-2-nest': Nest, 'al-2-sqrt': Sqrt, 'al-2-race': Race, 'al-2-loopline': LoopLine, 'al-2-tri': Tri, 'al-2-sheet': Sheet2, 'al-2-growth': Growth, 'al-2-accept': Accept });
})();

/* ── part L3 ── */
// Analysis of Algorithms visuals, Lecture 3 (recursion, divide and conquer, recurrences, master theorem): recursion trees level by level, backward substitution with a number check,
// the master theorem for decreasing functions, who wins in the three dividing cases, the master theorem solver (17 slide examples, Sheet 3, May 2026 final), factorial down and back,
// the stack and heap of the binary strings function, brute force colouring, brute force cheapest path.
// Every number, case and answer is computed here from a, b, k, p or from running the lecture's own algorithm.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar } = window.FIGKIT;
  const CSS = `
.alv3-ch{ display:grid; gap:6px; margin:0 0 10px; direction:ltr; }
.alv3-ch button{ min-width:0; min-height:36px; padding:3px 4px; font:700 .84rem/1.15 var(--body); border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.alv3-ch button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.alv3-ltr{ direction:ltr; }
.alv3-ed{ stroke:var(--graphite); stroke-width:1.6; fill:none; }
.alv3-nd{ fill:var(--paper); stroke:var(--ink); stroke-width:1.8; } .alv3-nd.cur{ stroke:var(--fig-k); stroke-width:3; } .alv3-nd.end{ stroke:var(--graphite); stroke-dasharray:3 2; }
.alv3-wb{ fill:var(--fig-k); opacity:.26; }
.alv3-off{ opacity:.14; }
.fig svg text.alv3-n{ font:700 14px var(--mono); } .fig svg text.alv3-w{ font:700 14.5px var(--body); } .fig svg text.alv3-h{ font:600 14px var(--body); fill:var(--graphite); }
.alv3-ln{ margin:0; padding:5px 8px; font:600 .9rem/1.4 var(--body); color:var(--ink); border-left:3px solid var(--line); direction:ltr; text-align:left; } .alv3-ln + .alv3-ln{ margin-top:4px; }
.alv3-ln.cur{ border-color:var(--fig-k); background:var(--paper); } .alv3-ln small{ display:inline-block; min-width:46px; font:700 .78rem var(--body); color:var(--graphite); }
.alv3-ln.hid{ visibility:hidden; }
.alv3-sel{ display:block; width:100%; min-height:38px; margin:0 0 8px; padding:4px 8px; font:600 .9rem var(--body); color:var(--ink); background:var(--paper); border:1.5px solid var(--line); border-radius:8px; direction:ltr; }
.alv3-st{ display:grid; grid-template-columns:1fr 1fr; gap:6px; direction:ltr; margin:0 0 10px; }
.alv3-st > div{ display:grid; grid-template-columns:34px minmax(0,1fr) 34px; align-items:center; border:1.5px solid var(--line); border-radius:8px; background:var(--paper); overflow:hidden; text-align:center; font:700 .92rem var(--body); color:var(--ink); }
.alv3-st button{ border:0; min-height:36px; padding:0; font:700 1.1rem/1 var(--body); background:none; color:var(--ink); cursor:pointer; } .alv3-st button:disabled{ opacity:.3; cursor:default; }
.alv3-ans{ margin:8px 0 0; padding:9px 8px; text-align:center; font:800 1.15rem/1.35 var(--body); color:var(--ink); border:2px solid var(--fig-k); border-radius:10px; background:var(--paper); direction:ltr; }
.alv3-fr{ display:grid; grid-template-columns:minmax(0,1fr) auto; align-items:center; border:1.5px solid var(--line); border-radius:7px; background:var(--paper); padding:3px 9px; min-height:29px; font:600 .9rem/1.2 var(--mono); color:var(--ink); direction:ltr; box-sizing:border-box; } .alv3-fr + .alv3-fr{ margin-top:4px; }
.alv3-fr.cur{ border-color:var(--fig-k); box-shadow:0 0 0 1px var(--fig-k); } .alv3-fr.hid{ visibility:hidden; } .alv3-fr b{ color:var(--ok); }
.alv3-two{ display:grid; grid-template-columns:minmax(0,1.05fr) minmax(0,1fr); gap:12px; direction:ltr; margin-top:8px; }
.alv3-lab{ margin:0 0 4px; font:700 .78rem/1.2 var(--body); color:var(--graphite); text-align:left; }
.alv3-stk{ display:flex; flex-direction:column; justify-content:flex-end; height:134px; gap:3px; }
.alv3-stk span{ font:600 .8rem/1 var(--mono); padding:5px 7px; border:1.5px solid var(--line); border-radius:5px; background:var(--paper); color:var(--ink); white-space:nowrap; } .alv3-stk span.top{ border-color:var(--fig-k); } .alv3-stk span.main{ background:var(--paper-2); }
.alv3-arr{ display:grid; grid-template-columns:repeat(3, 1fr); gap:3px; } .alv3-arr span{ font:700 1rem/1 var(--mono); height:30px; display:grid; place-items:center; border:1.5px solid var(--line); border-radius:5px; color:var(--graphite); background:var(--paper); } .alv3-arr span.set{ color:var(--ink); border-color:var(--fig-k); }
.alv3-out{ display:grid; grid-template-columns:1fr 1fr; gap:1px 8px; font:700 .84rem/1.35 var(--mono); color:var(--ink); height:76px; align-content:start; } .alv3-out b{ color:var(--ok); }
.alv3-gr{ display:grid; grid-template-columns:repeat(3, 58px); gap:6px; justify-content:center; direction:ltr; } .alv3-gr span{ position:relative; height:50px; display:grid; place-items:center; font:700 1.1rem var(--mono); border:1.5px solid var(--line); border-radius:8px; background:var(--paper); color:var(--ink); }
.alv3-gr span.on{ border-color:var(--fig-k); box-shadow:inset 0 0 0 2px var(--fig-k); } .alv3-gr i{ position:absolute; left:5px; top:3px; font:700 .74rem/1 var(--body); color:var(--graphite); }
.alv3-eq{ margin:10px 0 0; text-align:center; font:700 1rem/1.4 var(--body); color:var(--ink); direction:ltr; }
.alv3-cnt{ font:700 .88rem var(--body); color:var(--graphite); direction:ltr; }
.alv3-tap{ cursor:pointer; } .alv3-tap:focus-visible{ outline:2px solid var(--fig-k); }
`;
  if (!document.getElementById('alv3-css')) { const s = document.createElement('style'); s.id = 'alv3-css'; s.textContent = CSS; document.head.appendChild(s); }
  const B = s => `<bdi dir="ltr">${s}</bdi>`, raw = s => ({ dangerouslySetInnerHTML: { __html: s } });
  const Chips = ({ items, on, pick, cols }) => html`<div className="alv3-ch" style=${{ gridTemplateColumns: `repeat(${cols || items.length}, minmax(0,1fr))` }}>${items.map((s, j) => html`<button key=${j} type="button" aria-pressed=${String(on === j)} onClick=${() => pick(j)} ...${raw(s)}></button>`)}</div>`;
  const Frame = ({ children, en, a, ar, bar }) => html`<figure className="fig"><div className="fig-stage">${children}</div><${Cap} en=${en} ar=${a} showAr=${ar} />${bar}</figure>`;
  // the step bar with a counter, for runs too long for dots
  const Count = ({ n, i, ctl }) => html`<div className="fig-bar"><span className="alv3-cnt">${i + 1} / ${n}</span><span className="grow"></span>
    <button className="fig-btn" onClick=${() => ctl.go(Math.max(0, i - 1))} disabled=${i === 0} aria-label="Previous step">‹ Back</button>
    <button className="fig-btn" onClick=${() => ctl.go(Math.min(n - 1, i + 1))} disabled=${i === n - 1} aria-label="Next step">Next ›</button>
    <button className="fig-btn" onClick=${ctl.replay}>↻ Replay</button></div>`;
  const num = x => Number.isInteger(x) ? String(x) : x.toFixed(2).replace(/0$/, '');
  const lg = x => Math.log2(x);

  /* ── recursion trees: a calls per node, next() gives the size, f(size) the work, stop = the base size with T = 1 ── */
  const REC = {
    one: { a: 1, n: 4, stop: 0, next: s => s - 1, f: () => 1, name: 'T(n-1) + 1', w: () => '1',
      end: (t, n) => [`${t} calls = n + 1, each with constant work: <b>O(n)</b>.`, `عدد النداءات ${B(`${t} = n + 1`)} وكل واحد شغله ثابت، يبقى ${B('<b>O(n)</b>')}.`], sum: n => n + 1 },
    lin: { a: 1, n: 4, stop: 0, next: s => s - 1, f: s => s, name: 'T(n-1) + n', w: s => String(s),
      end: (t, n) => [`1 + 2 + … + n = n(n+1)/2 = ${t - 1}, and 1 for T(0): <b>O(n<sup>2</sup>)</b>.`, `مجموع الشغل ${B(`n(n+1)/2 = ${t - 1}`)} وواحد لـ ${B('T(0)')}، يبقى ${B('<b>O(n<sup>2</sup>)</b>')}.`], sum: n => n * (n + 1) / 2 + 1 },
    log: { a: 1, n: 4, stop: 0, next: s => s - 1, f: lg, name: 'T(n-1) + log n', w: s => `log ${s} = ${num(lg(s))}`,
      end: (t, n) => [`log 1 + … + log n = log(n!) = ${num(t - 1)}, and 1 for T(0): <b>O(n log n)</b>.`, `مجموع اللوجاريتمات ${B(`log(n!) = ${num(t - 1)}`)} وواحد لـ ${B('T(0)')}، يبقى ${B('<b>O(n log n)</b>')}.`], sum: n => lg([...Array(n)].reduce((q, _, i) => q * (i + 1), 1)) + 1 },
    two: { a: 2, n: 3, stop: 0, next: s => s - 1, f: () => 1, name: '2T(n-1) + 1', w: () => '1',
      end: (t, n) => [`1 + 2 + 4 + 8 = 2<sup>n+1</sup> - 1 = ${t} calls: <b>O(2<sup>n</sup>)</b>.`, `المجموع ${B(`2<sup>n+1</sup> - 1 = ${t}`)} نداء، يبقى ${B('<b>O(2<sup>n</sup>)</b>')}.`], sum: n => 2 ** (n + 1) - 1 },
    c1: { a: 2, n: 8, stop: 1, next: s => s / 2, f: () => 1, name: '2T(n/2) + 1', w: () => '1',
      end: (t, n) => [`Case 1: the work <b>doubles</b> at every level, so the last level (${n} small calls) wins. Total ${t} = 2n - 1: <b>O(n)</b>.`, `الحالة الأولى: الشغل <b>بيتضاعف</b> كل مستوى، فآخر مستوى (${n} نداءات صغيرة) هو الغالب. المجموع ${B(`${t} = 2n - 1`)} يعني ${B('<b>O(n)</b>')}.`], sum: n => 2 * n - 1 },
    c2: { a: 2, n: 8, stop: 1, next: s => s / 2, f: s => s, name: '2T(n/2) + n', w: s => String(s),
      end: (t, n) => [`Case 2: a <b>tie</b>. Every level costs n = ${n}, and there are log n + 1 = ${lg(n) + 1} levels. Total ${t}: <b>O(n log n)</b>.`, `الحالة التانية: <b>تعادل</b>. كل مستوى بـ ${B(`n = ${n}`)} وعدد المستويات ${B(`log n + 1 = ${lg(n) + 1}`)}. المجموع ${t} يعني ${B('<b>O(n log n)</b>')}.`], sum: n => n * lg(n) + n },
    c3: { a: 1, n: 8, stop: 1, next: s => s / 2, f: s => s, name: 'T(n/2) + n', w: s => String(s),
      end: (t, n) => [`Case 3: the work <b>halves</b> at every level, so the first level f(n) wins. Total ${t} &lt; 2n: <b>O(n)</b>.`, `الحالة التالتة: الشغل <b>بيقل للنص</b> كل مستوى، فأول مستوى ${B('f(n)')} هو الغالب. المجموع ${B(`${t} &lt; 2n`)} يعني ${B('<b>O(n)</b>')}.`], sum: n => 2 * n - 1 }
  };
  const levels = r => { const out = []; let s = r.n, c = 1; for (;;) { const end = s === r.stop, w = end ? 1 : r.f(s); out.push({ s, c, w, end, sum: c * w }); if (end) break; s = r.next(s); c *= r.a; } return out; };
  function Tree({ r, ar, top }) {
    const L = levels(r), D = L.length, tot = j => L.slice(0, j + 1).reduce((q, l) => q + l.sum, 0), mx = Math.max(...L.map(l => l.sum));
    const calls = c => c === 1 ? '1 call' : c + ' calls', callsA = c => c === 1 ? 'نداء واحد' : c === 2 ? 'نداءين' : c + ' نداءات';
    const steps = [...L.map((l, j) => ({
      en: l.end ? `Level ${j}: ${calls(l.c)} of T(${l.s}) = 1. The recursion <b>stops</b>. Total ${num(tot(j))}.` : `Level ${j}: ${calls(l.c)} of size ${l.s}, work ${num(l.w)} each. Level work ${num(l.sum)}, total so far ${num(tot(j))}.`,
      ar: l.end ? `المستوى ${j}: ${callsA(l.c)} ${B(`T(${l.s}) = 1`)} وهنا الـ recursion <b>بتقف</b>. المجموع ${num(tot(j))}.` : `المستوى ${j}: ${callsA(l.c)} بحجم ${l.s}، وشغل الواحد ${num(l.w)}. شغل المستوى ${num(l.sum)} والمجموع لحد هنا ${num(tot(j))}.` })), (e => ({ en: e[0], ar: e[1] }))(r.end(tot(D - 1), r.n))];
    const [i, ctl] = useSteps(steps.length, 2600), W = 184, rh = 36, y = j => 40 + j * rh, x = (j, m) => W * (m + .5) / L[j].c;
    return html`<${Frame} ar=${ar} en=${steps[i].en} a=${steps[i].ar} bar=${html`<${Bar} steps=${steps} i=${i} ctl=${ctl} />`}>${top}
      <svg viewBox=${`0 0 300 ${y(D - 1) + 20}`} role="img" aria-label=${'Recursion tree of ' + r.name + ' for n = ' + r.n}>
        <text x="4" y="14" className="alv3-h">size of each call</text><text x="194" y="14" className="alv3-h">level work</text>
        ${L.map((l, j) => j > 0 && html`<g key=${'e' + j} className=${j <= i ? '' : 'alv3-off'}>${Array.from({ length: l.c }, (_, m) => html`<path key=${m} className="alv3-ed" d=${`M${x(j - 1, Math.floor(m / r.a))} ${y(j - 1)}L${x(j, m)} ${y(j)}`} />`)}</g>`)}
        ${L.map((l, j) => html`<g key=${j} className=${j <= i ? '' : 'alv3-off'}>${Array.from({ length: l.c }, (_, m) => html`<g key=${m}><circle cx=${x(j, m)} cy=${y(j)} r=${10.5} className=${'alv3-nd' + (j === i ? ' cur' : l.end ? ' end' : '')} /><text x=${x(j, m)} y=${y(j) + 5} textAnchor="middle" className="alv3-n">${l.s}</text></g>`)}
          <rect x="192" y=${y(j) - 12} width=${Math.max(2, 104 * l.sum / mx)} height="24" rx="3" className="alv3-wb" /><text x="197" y=${y(j) + 5} className="alv3-w">${l.end ? (l.c > 1 ? l.c + ' × 1 = ' + l.c : 'T(' + l.s + ') = 1') : l.c > 1 ? `${l.c} × ${r.w(l.s)} = ${num(l.sum)}` : r.w(l.s)}</text></g>`)}
      </svg>
    </${Frame}>`;
  }
  const Trees = (keys, cols) => function Trees({ ar }) { const [k, setK] = useState(0), r = REC[keys[k]];
    return html`<${Tree} key=${k} r=${r} ar=${ar} top=${html`<${Chips} items=${keys.map(q => REC[q].name)} on=${k} pick=${setK} cols=${cols} />`} />`; };

  /* ── backward substitution: the line after k replacements, checked with a real n ── */
  const SUB = [
    { name: 'T(n-1) + 1', T0: 0, f: () => 1, line: k => `T(n-${k}) + ${k}`, pat: 'T(n-k) + k', val: (T, n, k) => T(n - k) + k, last: 'T(0) + n = n', O: 'O(n)' },
    { name: 'T(n-1) + 2n + 2', T0: 1, f: n => 2 * n + 2, line: k => `T(n-${k}) + ${2 * k}n` + (k * (3 - k) ? ' + ' + k * (3 - k) : ''), pat: 'T(n-k) + 2kn + C', val: (T, n, k) => T(n - k) + 2 * k * n + k * (3 - k), last: 'T(0) + 2n<sup>2</sup> + C', O: 'O(n<sup>2</sup>)' },
    { name: 'T(n-1) + log n + 1', T0: 1, f: n => lg(n) + 1, line: k => `T(n-${k}) + ` + Array.from({ length: k }, (_, j) => j ? `log(n-${j})` : 'log n').join(' + ') + ' + ' + k, pat: 'T(n-k) + log n + … + log(n-k+1) + k', val: (T, n, k) => T(n - k) + Array.from({ length: k }, (_, j) => lg(n - j)).reduce((a, b) => a + b, 0) + k, last: 'T(0) + log(n!) + n', O: 'O(n log n)' },
    { name: '2T(n-1) + 1', a: 2, T0: 1, f: () => 1, line: k => `${k > 1 ? `2<sup>${k}</sup>` : 2}T(n-${k}) + ${2 ** k - 1}`, pat: '2<sup>k</sup>T(n-k) + 2<sup>k</sup> - 1', val: (T, n, k) => 2 ** k * T(n - k) + 2 ** k - 1, last: '2<sup>n</sup>T(0) + 2<sup>n</sup> - 1 = 2<sup>n+1</sup> - 1', O: 'O(2<sup>n</sup>)' }];
  const subT = d => { const T = n => n <= 0 ? d.T0 : (d.a || 1) * T(n - 1) + d.f(n); return T; };
  function SubOne({ d, ar, top }) {
    const T = subT(d), N = 5, chk = k => { const v = d.val(T, N, k); return Math.abs(v - T(N)) < 1e-9 ? num(v) : '?'; };
    const L = [...[1, 2, 3].map(k => ['k = ' + k, d.line(k)]), ['k', d.pat], ['k = n', d.last]];
    const steps = [{ en: `The recurrence itself. Check with n = ${N}: T(${N}) = ${chk(1)}.`, ar: `دي المعادلة نفسها. جرب ${B('n = ' + N)}: الناتج ${B(`T(${N}) = ${chk(1)}`)}.` },
      { en: `Replace T(n-1) by its own equation and add. With n = ${N} the line still gives <b>${chk(2)}</b>.`, ar: `شيل ${B('T(n-1)')} وحط معادلتها واجمع. مع ${B('n = ' + N)} السطر لسه بيدي <b>${chk(2)}</b>.` },
      { en: `Once more. Still <b>${chk(3)}</b>: we rewrite, the value never changes.`, ar: `كمان مرة. لسه <b>${chk(3)}</b>: إحنا بنعيد الكتابة بس، والقيمة ثابتة.` },
      { en: 'Now you see the pattern. Write it <b>after k times</b>.' + (d.pat.endsWith('C') ? ' (C is k(3-k), not a constant ‡.)' : ''), ar: 'دلوقتي النمط ظهر. اكتبه <b>بعد k مرة</b>.' + (d.pat.endsWith('C') ? ` والـ C هي ${B('k(3-k)')} مش رقم ثابت ‡.` : '') },
      { en: `Assume n - k = 0, so k = n and T(0) = ${d.T0}: <b>${d.O}</b>.`, ar: `افرض ${B('n - k = 0')} يعني ${B('k = n')} و ${B('T(0) = ' + d.T0)}: الناتج ${B(`<b>${d.O}</b>`)}.` }];
    const [i, ctl] = useSteps(steps.length, 3200);
    return html`<${Frame} ar=${ar} en=${steps[i].en} a=${steps[i].ar} bar=${html`<${Bar} steps=${steps} i=${i} ctl=${ctl} />`}>${top}
      ${L.map(([h, s], j) => html`<p key=${j} className=${'alv3-ln' + (j === i ? ' cur' : '') + (j > i ? ' hid' : '')} ...${raw(`<small>${h}</small> ${s}`)}></p>`)}</${Frame}>`;
  }
  function Subst({ ar }) { const [k, setK] = useState(0); return html`<${SubOne} key=${k} d=${SUB[k]} ar=${ar} top=${html`<${Chips} items=${SUB.map(d => d.name)} on=${k} pick=${setK} cols=${2} />`} />`; }

  /* ── the two master theorems, as the slides write them ── */
  const pw = (b, e) => e === 0 ? '' : e === 1 ? b : `${b}<sup>${e}</sup>`;
  const lgp = p => p === 1 ? 'log n' : `log<sup>${p}</sup> n`;
  // n^k log^p n, with a negative p under the fraction line
  const fn = (k, p) => { const N = pw('n', k); return p === 0 ? N || '1' : p > 0 ? (N ? N + ' ' : '') + lgp(p) : (N || '1') + ' / ' + lgp(-p); };
  function master(a, b, k, p) {
    let L = Math.log(a) / Math.log(b); const whole = Math.abs(L - Math.round(L)) < 1e-9; if (whole) L = Math.round(L);
    const c = L > k ? 1 : L === k ? 2 : 3;
    const O = c === 1 ? (whole ? pw('n', L) : `n<sup>log<sub>${b}</sub> ${a}</sup>`) : c === 2 ? (p > -1 ? fn(k, p + 1) : p === -1 ? (k ? pw('n', k) + ' ' : '') + 'log log n' : pw('n', k) || '1') : p >= 0 ? fn(k, p) : pw('n', k);
    return { L, whole, c, sub: c === 1 ? '' : c === 2 ? (p > -1 ? 'p > -1' : p === -1 ? 'p = -1' : 'p < -1') : p >= 0 ? 'p >= 0' : 'p < 0', O: `O(${O})` };
  }
  const EX = [
    ['Slides, case 1', [2, 2, 0, 0], [4, 2, 0, 0], [4, 2, 1, 0], [8, 2, 2, 0], [16, 2, 2, 0]],
    ['Slides, case 2', [1, 2, 0, 0], [2, 2, 1, 0], [2, 2, 1, 1], [4, 2, 2, 0], [4, 2, 2, 2, '(n log n)²'], [2, 2, 1, -1], [2, 2, 1, -2]],
    ['Slides, case 3', [1, 2, 1, 0], [2, 2, 2, 0], [2, 2, 2, 1], [4, 2, 3, 2], [2, 2, 2, -1]],
    ['Sheet 3, question 9', [2, 2, 0, 0, 'c'], [1, 2, 1, -2], [2, 2, 1, 0, 'cN']],
    ['Final, May 2026', [2, 2, 2, 0, 'cN²  (quadratic)'], [2, 2, 1, 0, 'cN  (as printed)'], [4, 2, 2, -1]]];
  const SUPS = '⁰¹²³⁴', plain = (k, p) => { const N = k ? 'n' + (k > 1 ? SUPS[k] : '') : '', q = Math.abs(p), l = 'log' + (q > 1 ? SUPS[q] : '') + ' n'; return !p ? N || '1' : p > 0 ? (N ? N + ' ' : '') + l : (N || '1') + ' / ' + l; };
  const rec = ([a, b, k, p, own]) => `${a > 1 ? a : ''}T(n/${b}) + ${own || plain(k, p)}`, FLAT = EX.flatMap(g => g.slice(1));
  const Step = ({ n, v, lo, hi, set }) => html`<div><button type="button" aria-label=${n + ' minus 1'} disabled=${v <= lo} onClick=${() => set(v - 1)}>-</button><span>${n} = ${v}</span><button type="button" aria-label=${n + ' plus 1'} disabled=${v >= hi} onClick=${() => set(v + 1)}>+</button></div>`;
  function Master({ ar }) {
    const [at, setAt] = useState(3), [v, setV] = useState(FLAT[3].slice(0, 4)), [hide, setHide] = useState(false), [a, b, k, p] = v, m = master(a, b, k, p), own = at >= 0 && FLAT[at][4];
    const load = j => { setAt(j); setV(FLAT[j].slice(0, 4)); }, put = (i, x) => { setAt(-1); setV(v.map((q, j) => j === i ? x : q)); };
    const lt = m.whole ? String(m.L) : '≈ ' + m.L.toFixed(2), sg = m.c === 1 ? '&gt;' : m.c === 2 ? '=' : '&lt;', sub = m.sub.replace('<', '&lt;').replace('>', '&gt;');
    const why = hide ? ['Your turn: find the logarithm, compare it with k, and say the answer. Then show it.', 'دورك: احسب اللوجاريتم وقارنه بـ k وقول الإجابة. وبعدين اكشفها.'] : m.c === 1 ? ['The logarithm is bigger than k: the subproblems win, and the logs of f(n) disappear.', 'اللوجاريتم أكبر من k: المشاكل الصغيرة هي الغالبة، وأي log في الشغل الزيادة بيختفي.']
      : m.c === 2 ? (p > -1 ? ['Equal, and p is bigger than -1: the log gets the power <b>p + 1</b>.', `متساويين و p أكبر من ${B('-1')}: أس الـ log يبقى ${B('<b>p + 1</b>')}.`] : p === -1 ? ['Equal, and p is exactly -1: the special line, <b>log log n</b>.', `متساويين و ${B('p = -1')} بالظبط: السطر الخاص ${B('<b>log log n</b>')}.`] : ['Equal, and p is less than -1: <b>no log</b> in the answer.', `متساويين و p أقل من ${B('-1')}: الإجابة <b>من غير log</b>.`])
        : p >= 0 ? ['The logarithm is smaller than k: f(n) wins. Copy it, <b>p stays as it is</b>.', 'اللوجاريتم أصغر من k: الشغل الزيادة هو الغالب. انقله زي ما هو <b>من غير ما تزود p</b>.'] : ['Smaller, and p is negative: drop the log. The exact growth is a little smaller ‡.', 'اللوجاريتم أصغر و p سالبة: شيل الـ log. والنمو الدقيق أقل شوية ‡.'];
    let c = -1;
    return html`<${Frame} ar=${ar} en=${why[0]} a=${why[1]} bar=${html`<div className="fig-bar"><button className="fig-btn" onClick=${() => setHide(!hide)} aria-pressed=${String(hide)}>${hide ? 'Show the answer' : 'Hide the answer'}</button><span className="grow"></span><button className="fig-btn" onClick=${() => load((at + 1) % FLAT.length)}>Next example ›</button></div>`}>
      <select className="alv3-sel" aria-label="Choose an example" value=${String(at)} onChange=${e => +e.target.value >= 0 && load(+e.target.value)}>${at < 0 && html`<option value="-1">Your own numbers</option>`}${EX.map(g => html`<optgroup key=${g[0]} label=${g[0]}>${g.slice(1).map(x => { c++; return html`<option key=${c} value=${String(c)}>${rec(x)}</option>`; })}</optgroup>`)}</select>
      <div className="alv3-st"><${Step} n="a" v=${a} lo=${1} hi=${16} set=${x => put(0, x)} /><${Step} n="b" v=${b} lo=${2} hi=${4} set=${x => put(1, x)} /><${Step} n="k" v=${k} lo=${0} hi=${4} set=${x => put(2, x)} /><${Step} n="p" v=${p} lo=${-3} hi=${3} set=${x => put(3, x)} /></div>
      <p className="alv3-ln cur" ...${raw(`T(n) = ${a > 1 ? a : ''}T(n/${b}) + ${own ? own.replace(/\s+\(.*[a-z]\)$/, '') : fn(k, p)}`)}></p>
      <p className=${'alv3-ln' + (hide ? ' hid' : '')} ...${raw(`log<sub>${b}</sub> ${a} ${m.whole ? '= ' + lt : lt} &nbsp;and&nbsp; k = ${k}, p = ${p}`)}></p>
      <p className=${'alv3-ln' + (hide ? ' hid' : '')} ...${raw(`${m.whole ? m.L : m.L.toFixed(2)} ${sg} ${k}: <b>case ${m.c}</b>${sub ? ', ' + sub : ''}`)}></p>
      <div className="alv3-ans" ...${raw(hide ? 'O( ? )' : m.O)}></div>
    </${Frame}>`;
  }

  const DF = [['1', 0, 0], ['log n', 0, 1], ['n', 1, 0], ['n<sup>2</sup>', 2, 0]], DA = [[.5, '1/2'], [1, '1'], [2, '2'], [3, '3']];
  // T(n) = aT(n-b) + f(n): a < 1 f(n), a = 1 n f(n), a > 1 f(n) a^(n/b)
  function shrink(a, b, k, p) { const f = fn(k, p), one = f === '1', e = `${a}<sup>n${b > 1 ? '/' + b : ''}</sup>`; return a < 1 ? { c: 1, O: `O(${f})` } : a === 1 ? { c: 2, O: `O(${fn(k + 1, p)})` } : { c: 3, O: `O(${one ? '' : f + ' '}${e})` }; }
  const DX = [[1, 1, 0], [1, 1, 2], [1, 1, 1], [1, 1, 3], [1, 2, 0], [2, 1, 0], [3, 1, 0], [2, 1, 2], [2, 2, 2]];
  const decName = (a, b, f) => `${a === 1 ? '' : a === .5 ? '(1/2)' : a}T(n-${b}) + ${f}`;
  function Dec({ ar }) {
    const [v, setV] = useState([2, 2, 2]), [a, b, fi] = v, [f, k, p] = DF[fi], r = shrink(a, b, k, p), at = DX.findIndex(x => x.every((q, j) => q === v[j]));
    const cap = r.c === 1 ? ['a &lt; 1: the calls fade away, so f(n) of the first call wins.', `هنا ${B('a &lt; 1')}: النداءات بتدوب، فالغالب هو ${B('f(n)')} بتاع أول نداء.`] : r.c === 2 ? [`a = 1: one chain of ${b > 1 ? `n/${b}` : 'n'} calls, so <b>multiply f(n) by n</b>.`, `هنا ${B('a = 1')}: سلسلة واحدة فيها ${B(b > 1 ? `n/${b}` : 'n')} نداء، فـ <b>اضرب الشغل في n</b>.`] : [`a &gt; 1: the calls multiply by ${a} at each of the ${b > 1 ? `n/${b}` : 'n'} levels, so <b>multiply f(n) by a<sup>n/b</sup></b>.`, `هنا ${B('a &gt; 1')}: عدد النداءات بيتضرب في ${a} في كل مستوى، وعندنا ${B(b > 1 ? `n/${b}` : 'n')} مستوى، فـ <b>اضرب الشغل في</b> ${B('<b>a<sup>n/b</sup></b>')}.`];
    const Row = ({ n, items, on, pick }) => html`<div style=${{ display: 'grid', gridTemplateColumns: '44px minmax(0,1fr)', alignItems: 'baseline', direction: 'ltr' }}><b className="alv3-cnt">${n}</b><${Chips} items=${items} on=${on} pick=${pick} /></div>`;
    return html`<${Frame} ar=${ar} en=${cap[0]} a=${cap[1]}>
      <select className="alv3-sel" aria-label="Choose one of the slide conclusions" value=${String(at)} onChange=${e => +e.target.value >= 0 && setV(DX[+e.target.value])}>${at < 0 && html`<option value="-1">Your own numbers</option>`}${DX.map((x, j) => html`<option key=${j} value=${String(j)}>${decName(x[0], x[1], DF[x[2]][0].replace('<sup>2</sup>', '²'))}</option>`)}</select>
      <${Row} n="a" items=${DA.map(x => x[1])} on=${DA.findIndex(x => x[0] === a)} pick=${j => setV([DA[j][0], b, fi])} />
      <${Row} n="b" items=${['1', '2', '3']} on=${b - 1} pick=${j => setV([a, j + 1, fi])} />
      <${Row} n="f(n)" items=${DF.map(x => x[0])} on=${fi} pick=${j => setV([a, b, j])} />
      <p className="alv3-ln cur" ...${raw('T(n) = ' + decName(a, b, f))}></p>
      <div className="alv3-ans" ...${raw(r.O)}></div>
    </${Frame}>`;
  }

  /* ── factorial: down to the base case, then the multiplications on the way back ── */
  function FactOne({ n, ar, top }) {
    const val = m => m === 0 ? 1 : val(m - 1) * m, steps = [];
    for (let m = n; m >= 0; m--) steps.push(m ? { en: `F(${m}) must wait: it needs F(${m - 1}) first. No multiplication yet.`, ar: `النداء ${B(`F(${m})`)} لازم يستنى: محتاج ${B(`F(${m - 1})`)} الأول. لسه مفيش ضرب.`, down: m, up: -1 } : { en: 'n = 0: the <b>base case</b> returns 1. T(0) = 0 multiplications.', ar: `وصلنا ${B('n = 0')}: الـ <b>base case</b> بترجع 1 من غير ضرب، يعني ${B('T(0) = 0')}.`, down: 0, up: 0 });
    for (let m = 1; m <= n; m++) steps.push({ en: `F(${m}) = F(${m - 1}) · ${m} = ${val(m - 1)} · ${m} = <b>${val(m)}</b>. Multiplications so far: ${m}.` + (m === n ? ` So T(n) = n: <b>O(n)</b>.` : ''), ar: `راجعين: ${B(`F(${m}) = ${val(m - 1)} · ${m} = <b>${val(m)}</b>`)}. عدد عمليات الضرب ${m}.` + (m === n ? ` يعني ${B('T(n) = n')} والناتج ${B('<b>O(n)</b>')}.` : ''), down: 0, up: m });
    const [i, ctl] = useSteps(steps.length, 2000), s = steps[i];
    return html`<${Frame} ar=${ar} en=${s.en} a=${s.ar} bar=${html`<${Count} n=${steps.length} i=${i} ctl=${ctl} />`}>${top}
      ${Array.from({ length: n + 1 }, (_, j) => n - j).map(m => html`<div key=${m} className=${'alv3-fr' + (m < s.down ? ' hid' : '') + ((s.up < 0 ? m === s.down : m === s.up) ? ' cur' : '')}><span>F(${m})${m ? ` = F(${m - 1}) · ${m}` : ''}</span>${s.up >= m ? html`<b>${val(m)}</b>` : html`<span>${m >= s.down ? '…' : ''}</span>`}</div>`)}
    </${Frame}>`;
  }
  function Fact({ ar }) { const [k, setK] = useState(0); return html`<${FactOne} key=${k} n=${k + 3} ar=${ar} top=${html`<${Chips} items=${['F(3)', 'F(4)', 'F(5)']} on=${k} pick=${setK} />`} />`; }

  /* ── the binary strings function really runs here: one record for every call, n = 3 ── */
  const RUN = (() => { const n = 3, a = Array(n).fill('·'), out = [], log = [];
    const gen = (i, path) => { if (i === n) out.push(a.join('')); log.push({ i, path, a: a.slice(), out: out.slice() }); if (i === n) return; a[i] = '0'; gen(i + 1, path + '0'); a[i] = '1'; gen(i + 1, path + '1'); };
    gen(0, ''); log.push({ i: -1, path: null, a: a.slice(), out: out.slice() }); return log; })();
  function Bin({ ar }) {
    const steps = RUN.map((s, j) => { const last = s.path && s.path[s.path.length - 1], one = last === '1', w = `a[${s.i - 1}] = '${last}'`;
      if (s.i < 0) return { en: 'All calls returned. 1 + 2 + 4 + 8 = <b>15 calls</b>, 8 of them printed. Only main is left.', ar: `كل النداءات رجعت. المجموع ${B('1 + 2 + 4 + 8 = <b>15</b>')} نداء، منهم 8 طبعوا. وفضل الـ main بس.` };
      if (!s.i) return { en: 'main calls gen(a, 0). The array is created once, with <b>new</b>, in the heap.', ar: `الـ main نادى ${B('gen(a, 0)')}. والـ array اتعمل مرة واحدة بـ <b>new</b> في الـ heap.` };
      const pr = s.i === 3;
      return { en: (one ? `Frames above i = ${s.i - 1} are popped. It writes ${w} and calls again` : `gen(i = ${s.i - 1}) writes ${w} and calls`) + `: a new frame i = ${s.i}.` + (pr ? ` Base case: <b>print ${s.path}</b>.` : ''),
        ar: (one ? `اللي فوق ${B('i = ' + (s.i - 1))} اتشال (pop)، وهو كتب ${B(w)} ونادى تاني` : `النداء ${B('i = ' + (s.i - 1))} كتب ${B(w)} ونادى`) + `: دخل frame جديد ${B('i = ' + s.i)}.` + (pr ? ` وصلنا الـ base case: <b>اطبع</b> ${B(`<b>${s.path}</b>`)}.` : '') }; });
    const [i, ctl] = useSteps(steps.length, 2600), s = RUN[i], X = p => { const d = p.length, m = d ? parseInt(p, 2) : 0; return [300 * (m + .5) / 2 ** d, 16 + d * 36]; };
    const seen = new Set(RUN.slice(0, i + 1).map(q => q.path)), nodes = RUN.slice(0, -1).map(q => q.path);
    return html`<${Frame} ar=${ar} en=${steps[i].en} a=${steps[i].ar} bar=${html`<${Count} n=${steps.length} i=${i} ctl=${ctl} />`}>
      <svg viewBox="0 0 300 142" role="img" aria-label="Recursion tree of gen for n = 3, 15 nodes">
        ${nodes.filter(p => p).map(p => { const [x, y] = X(p), [u, v] = X(p.slice(0, -1)); return html`<path key=${'e' + p} className=${'alv3-ed' + (seen.has(p) ? '' : ' alv3-off')} d=${`M${u} ${v + 11}L${x} ${y - 11}`} />`; })}
        ${nodes.map(p => { const [x, y] = X(p); return html`<g key=${p || 'r'} className=${seen.has(p) ? '' : 'alv3-off'}><rect x=${x - 17} y=${y - 12} width="34" height="24" rx="5" className=${'alv3-nd' + (p === s.path ? ' cur' : '')} /><text x=${x} y=${y + 5} textAnchor="middle" className="alv3-n">${p.padEnd(3, '_')}</text></g>`; })}
      </svg>
      <div className="alv3-two"><div><p className="alv3-lab">Stack</p><div className="alv3-stk">${Array.from({ length: s.i + 1 }, (_, j) => s.i - j).map(j => html`<span key=${j} className=${j === s.i ? 'top' : ''}>gen: i = ${j}, a</span>`)}<span className="main">main: n = 3, a</span></div></div>
        <div><p className="alv3-lab">Heap: one array a</p><div className="alv3-arr">${s.a.map((c, j) => html`<span key=${j} className=${s.i < 0 || j < s.i ? 'set' : ''}>${c}</span>`)}</div><p className="alv3-lab" style=${{ marginTop: '8px' }}>Printed</p><div className="alv3-out">${s.out.map((o, j) => html`<span key=${j}>${j === s.out.length - 1 && s.i === 3 ? html`<b>${o}</b>` : o}</span>`)}</div></div></div>
    </${Frame}>`;
  }

  /* ── brute force colouring of the lecture's example graph: every one of the m^n colourings is really tested ── */
  const GE = [[0, 1], [0, 2], [1, 2], [2, 3]], GP = [[44, 28], [44, 122], [150, 75], [252, 75]], GC = ['var(--fig-s)', 'var(--paper)', 'var(--graphite)'], good = c => GE.every(([u, v]) => c[u] !== c[v]);
  const tryAll = m => { let ok = 0, first = null, at = 0; for (let x = 0; x < m ** 4; x++) { const c = [27, 9, 3, 1].map((_, j) => Math.floor(x / m ** (3 - j)) % m); if (good(c)) { ok++; if (!first) { first = c; at = x + 1; } } } return { all: m ** 4, ok, first, at }; };
  function Colour({ ar }) {
    const [m, setM] = useState(2), [c, setC] = useState([0, 1, 0, 1]), r = tryAll(m), bad = GE.filter(([u, v]) => c[u] === c[v]), tap = j => setC(c.map((q, i) => i === j ? (q + 1) % m : q));
    const cap = bad.length ? [`${bad.length} edge${bad.length > 1 ? 's join' : ' joins'} equal colours (dashed). With m = ${m} there are ${m}<sup>4</sup> = ${r.all} colourings and <b>${r.ok}</b> of them work.` + (r.ok ? ' Tap the nodes to find one.' : ''), `عدد الـ edges اللي طرفيها نفس اللون: ${bad.length} (المتقطعة). مع ${B('m = ' + m)} عندنا ${B(`${m}<sup>4</sup> = ${r.all}`)} تلوين، والصح منهم <b>${r.ok}</b>.` + (r.ok ? ' دوس على الـ nodes ودور على واحد.' : '')]
      : [`Valid: every edge joins two different colours. It is one of the ${r.ok} good ones out of ${r.all}. The program stops at number ${r.at}: [${r.first.join(', ')}].`, `تلوين صح: كل edge طرفيها لونين مختلفين. ده واحد من ${r.ok} صح من ${r.all}. والبرنامج بيقف عند رقم ${r.at} وهو ${B(`[${r.first.join(', ')}]`)}.`];
    return html`<${Frame} ar=${ar} en=${cap[0]} a=${cap[1]}>
      <${Chips} items=${['m = 1', 'm = 2', 'm = 3']} on=${m - 1} pick=${j => { setM(j + 1); setC(c.map(q => q % (j + 1))); }} />
      <svg viewBox="0 0 300 150" role="img" aria-label="Graph with nodes 0 to 3 and edges 0-1, 0-2, 1-2, 2-3">
        ${GE.map(([u, v], j) => { const e = c[u] === c[v]; return html`<path key=${j} d=${`M${GP[u]}L${GP[v]}`} style=${{ stroke: e ? 'var(--pen)' : 'var(--ok)', strokeWidth: e ? 4 : 3, strokeDasharray: e ? '6 5' : 'none' }} />`; })}
        ${GP.map(([x, y], j) => html`<g key=${j} className="alv3-tap" role="button" tabIndex=${0} aria-label=${`Node ${j}, colour ${c[j]}`} onClick=${() => tap(j)} onKeyDown=${e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tap(j); } }}><circle cx=${x} cy=${y} r="23" style=${{ fill: GC[c[j]], stroke: 'var(--ink)', strokeWidth: 2 }} /><text x=${x} y=${y + 6} textAnchor="middle" style=${{ font: '800 17px var(--body)', fill: c[j] === 0 ? '#fff' : c[j] === 1 ? 'var(--ink)' : 'var(--paper)' }}>${c[j]}</text><text x=${x} y=${y < 40 ? y + 41 : y + 41 > 148 ? y - 29 : y + 41} textAnchor="middle" className="alv3-h">node ${j}</text></g>`)}
      </svg></${Frame}>`;
  }

  /* ── brute force cheapest path: the lecture's go() runs on the sheet's matrix and records every complete path ── */
  const MX = [[3, 1, 3], [8, 16, 2], [2, 2, 2]];
  const PATHS = (() => { const out = [], seen = MX.map(r => r.map(() => false)); const go = (r, c, p) => { if (r < 0 || c < 0 || r > 2 || c > 2 || seen[r][c]) return; p = p.concat([[r, c]]); if (r === 2 && c === 2) { out.push(p); return; } seen[r][c] = true; go(r, c + 1, p); go(r + 1, c, p); go(r, c - 1, p); go(r - 1, c, p); seen[r][c] = false; }; go(0, 0, []); return out; })();
  function Path({ ar }) {
    const C = PATHS.map(p => p.reduce((s, [r, c]) => s + MX[r][c], 0)), N = C.length, best = j => Math.min(...C.slice(0, j + 1)), [i, ctl] = useSteps(N, 1900), p = PATHS[i], nw = !i || C[i] < best(i - 1), end = i === N - 1;
    return html`<${Frame} ar=${ar} en=${`Path ${i + 1} costs ${C[i]}. ` + (nw ? '<b>New best.</b>' : `Not better, the best stays <b>${best(i)}</b>.`) + (end ? ` All ${N} paths are tried: the answer is <b>${best(i)}</b>.` : '')}
      a=${`الطريق رقم ${i + 1} تكلفته ${C[i]}. ` + (nw ? '<b>ده أرخص واحد لحد دلوقتي.</b>' : `مش أحسن، والأرخص لسه <b>${best(i)}</b>.`) + (end ? ` جربنا الـ ${N} طريق كلهم: الإجابة <b>${best(i)}</b>.` : '')} bar=${html`<${Count} n=${N} i=${i} ctl=${ctl} />`}>
      <div className="alv3-gr">${MX.map((row, r) => row.map((x, c) => { const k = p.findIndex(q => q[0] === r && q[1] === c); return html`<span key=${r + '-' + c} className=${k >= 0 ? 'on' : ''}>${k >= 0 && html`<i>${k + 1}</i>`}${x}</span>`; }))}</div>
      <p className="alv3-eq">${p.map(([r, c]) => MX[r][c]).join(' + ')} = ${C[i]}</p>
    </${Frame}>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'al-3-tree': Trees(['one', 'lin', 'log', 'two'], 2), 'al-3-subst': Subst, 'al-3-dec': Dec, 'al-3-cases': Trees(['c1', 'c2', 'c3'], 3), 'al-3-master': Master, 'al-3-fact': Fact, 'al-3-bin': Bin, 'al-3-colour': Colour, 'al-3-path': Path });
  window.ALV3 = { master, shrink, fn, EX, DX, DF, REC, levels, SUB, subT, RUN, PATHS, MX, tryAll };
})();

/* ── part L4 ── */
// Analysis of Algorithms visuals, Lecture 4 (searching): linear search one item at a time, the binary search stepper with its Low / High / Mid table,
// sorted against unsorted data, the BSearch code line by line, the comparison tree, halving n, the recursive calls on the stack, Sheet 3 and linear against binary.
// Every row, count and result is computed here from the array and the key; the arrays and keys are the slides', labs', sheets' and exams' own.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar } = window.FIGKIT;
  const CSS = `
.alv4-sel{ display:block; width:100%; min-height:36px; margin:0 0 10px; padding:4px 8px; font:600 .88rem/1.2 var(--body); color:var(--ink); background:var(--paper); border:1.5px solid var(--line); border-radius:8px; direction:ltr; }
.alv4-chs{ display:grid; gap:6px; margin:0 0 10px; direction:ltr; }
.alv4-chs button{ min-width:0; min-height:34px; padding:3px 2px; font:700 .84rem/1.1 var(--body); border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.alv4-chs button[aria-pressed="true"]{ background:var(--fig-s, var(--s-compiler)); border-color:transparent; color:#fff; }
.alv4-arr{ display:grid; gap:2px; direction:ltr; text-align:center; }
.alv4-arr > button{ min-width:0; height:32px; padding:0; font:700 13.5px/1 var(--mono); letter-spacing:-.03em; border-radius:5px; border:1.5px solid var(--graphite); background:var(--paper); color:var(--ink); cursor:pointer; }
.alv4-arr > button:disabled{ cursor:default; }
.alv4-arr > button.alv4-out{ opacity:.38; border-style:dashed; }
.alv4-arr > button.alv4-now{ background:var(--fig-s, var(--s-compiler)); border-color:transparent; color:#fff; opacity:1; }
.alv4-arr > button.alv4-hit{ background:var(--ok); border-color:transparent; color:var(--paper); opacity:1; }
.alv4-arr > span{ min-width:0; font:600 12px/16px var(--mono); color:var(--graphite); }
.alv4-arr > span.alv4-mk{ font:800 12px/17px var(--body); color:var(--ink); min-height:17px; letter-spacing:-.02em; }
.alv4-tb{ width:100%; margin:8px 0 0; border-collapse:collapse; direction:ltr; font:600 13px/1.25 var(--mono); color:var(--ink); table-layout:fixed; }
.alv4-tb th{ font:700 12px/1.2 var(--body); color:var(--graphite); padding:3px 2px; border-bottom:1.5px solid var(--graphite); text-align:center; }
.alv4-tb td{ padding:4px 2px; text-align:center; border-bottom:1px solid var(--line); height:24px; }
.alv4-tb th:last-child, .alv4-tb td:last-child{ text-align:left; padding-left:8px; }
.alv4-tb tr.alv4-cur td{ background:color-mix(in srgb, var(--fig-k, var(--k-compiler)) 16%, var(--paper)); }
.alv4-sum{ margin:8px 0 0; text-align:center; font:700 .92rem/1.35 var(--body); color:var(--ink); direction:ltr; }
.alv4-code{ margin:8px 0 0; direction:ltr; text-align:left; font:600 12.5px/1 var(--mono); color:var(--ink); }
.alv4-code > div{ white-space:pre; padding:4px 6px; border-left:3px solid transparent; }
.alv4-code > div.alv4-cur{ background:color-mix(in srgb, var(--fig-k, var(--k-compiler)) 18%, var(--paper)); border-left-color:var(--fig-k, var(--k-compiler)); }
.alv4-vars{ display:grid; grid-template-columns:repeat(4, minmax(0,1fr)); gap:5px; margin:6px 0 0; direction:ltr; }
.alv4-vars > div{ border:1px solid var(--line); border-radius:6px; background:var(--paper); text-align:center; font:600 12px/1.2 var(--body); color:var(--graphite); padding:3px 0; } .alv4-vars b{ font:700 14px/1.1 var(--mono); color:var(--ink); margin-left:4px; }
.alv4-tree circle{ fill:var(--paper); stroke:var(--graphite); stroke-width:1.8; } .alv4-tree line{ stroke:var(--line); stroke-width:2; }
.alv4-tree .alv4-on circle{ fill:var(--fig-s, var(--s-compiler)); stroke:none; } .fig .alv4-tree .alv4-on text{ fill:#fff; } .alv4-tree line.alv4-on{ stroke:var(--fig-k, var(--k-compiler)); stroke-width:3.5; }
.alv4-tree g{ cursor:pointer; }
.alv4-half{ display:flex; flex-wrap:wrap; gap:5px; justify-content:center; direction:ltr; margin:10px 0 0; }
.alv4-half span{ font:700 12.5px/1 var(--mono); padding:5px 6px; border-radius:6px; border:1.5px solid var(--fig-k, var(--k-compiler)); background:var(--paper); color:var(--ink); }
.alv4-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; direction:ltr; } .alv4-two > div{ text-align:center; border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:6px 4px; font:600 .82rem/1.25 var(--body); color:var(--graphite); } .alv4-two b{ display:block; font:800 1.2rem/1.25 var(--mono); color:var(--ink); }
.alv4-stk{ display:flex; flex-direction:column-reverse; gap:4px; direction:ltr; min-height:142px; justify-content:flex-start; margin-top:8px; }
.alv4-stk > div{ display:flex; justify-content:space-between; gap:6px; border:1.5px solid var(--graphite); border-radius:6px; background:var(--paper); padding:6px 8px; font:600 12.5px/1.2 var(--mono); color:var(--ink); }
.alv4-stk > div.alv4-cur{ border-color:var(--fig-k, var(--k-compiler)); box-shadow:inset 4px 0 0 var(--fig-k, var(--k-compiler)); } .alv4-stk > div.alv4-bad{ border-color:var(--pen); color:var(--pen); }
.alv4-rows{ display:grid; gap:2px; direction:ltr; text-align:center; align-items:center; font:700 13px/1.1 var(--mono); color:var(--ink); }
.alv4-rows > span{ min-width:0; padding:6px 0; border-radius:5px; } .alv4-rows > span.alv4-lab{ font:700 12px/1.1 var(--body); text-align:left; color:var(--graphite); }
.alv4-rows > span.alv4-win{ background:color-mix(in srgb, var(--ok) 22%, var(--paper)); } .alv4-rows > span.alv4-col{ outline:2px solid var(--ink); outline-offset:-2px; }
.alv4-rows > button{ min-width:0; height:32px; padding:0; font:700 13px/1 var(--mono); border-radius:5px; border:1.5px solid var(--graphite); background:var(--paper); color:var(--ink); cursor:pointer; } .alv4-rows > button[aria-pressed="true"]{ background:var(--fig-s, var(--s-compiler)); color:#fff; border-color:transparent; }
`;
  if (!document.getElementById('alv4-css')) { const s = document.createElement('style'); s.id = 'alv4-css'; s.textContent = CSS; document.head.appendChild(s); }
  const B = s => `<bdi dir="ltr">${s}</bdi>`, sg = (k, v) => k === v ? '=' : k < v ? '&lt;' : '&gt;';
  const Frame = ({ children, en, a, ar, bar }) => html`<figure className="fig"><div className="fig-stage">${children}</div><${Cap} en=${en} ar=${a} showAr=${ar} />${bar}</figure>`;
  const Chips = ({ items, on, pick, cols }) => html`<div className="alv4-chs" style=${{ gridTemplateColumns: `repeat(${cols || items.length}, minmax(0,1fr))` }}>${items.map((s, j) => html`<button key=${j} type="button" aria-pressed=${String(on === j)} onClick=${() => pick(j)}>${s}</button>`)}</div>`;
  const Pick = ({ sets, on, pick }) => html`<select className="alv4-sel" aria-label="Choose an example" value=${on} onChange=${e => pick(+e.target.value)}>${sets.map((s, j) => html`<option key=${j} value=${j}>${s.t}</option>`)}</select>`;

  // binary search, the slides' variant: mid = (low + high) / 2 with integer division. base = the number of the first position (0 in the labs and Sheet 3, 1 in BSearch)
  function bs(a, key, base = 0) {
    const rows = []; let L = base, H = a.length - 1 + base;
    while (L <= H) { const M = Math.floor((L + H) / 2), v = a[M - base], r = { L, H, M, v }; rows.push(r); if (v === key) return { rows, at: M, L, H }; if (key < v) H = M - 1; else L = M + 1; r.nL = L; r.nH = H; r.left = key < v; }
    return { rows, at: null, L, H };
  }
  const lin = (a, key) => { const i = a.indexOf(key); return { at: i, n: i < 0 ? a.length : i + 1 }; };
  // the array: a cell is a button when it can be tapped to become the key
  const Arr = ({ a, base = 0, cls, mk, tap }) => html`<div className="alv4-arr" style=${{ gridTemplateColumns: `repeat(${a.length}, minmax(0,1fr))` }}>
    ${a.map((v, i) => html`<button key=${'v' + i} type="button" className=${cls(i) || ''} disabled=${!tap} aria-label=${'Search for ' + v} onClick=${() => tap && tap(v)}>${v}</button>`)}
    ${a.map((_, i) => html`<span key=${'i' + i}>${i + base}</span>`)}
    ${mk && a.map((_, i) => html`<span key=${'m' + i} className="alv4-mk">${mk(i)}</span>`)}</div>`;

  /* ── section 0: linear search, one comparison at a time ── */
  const LAB2 = [10, 50, 30, 70, 80, 60, 20, 90, 40], S10 = [10, 14, 19, 26, 27, 31, 33, 35, 42, 44], SH = [20, 25, 19, 22, 15, 10, 30, 21];
  const LS = [{ t: 'Lab 2: find 20', a: LAB2, k: 20 }, { t: 'Lab 2: find 25', a: LAB2, k: 25 }, { t: 'Slide, sorted list: find 33', a: S10, k: 33 }, { t: 'Sheet 3: find 15', a: SH, k: 15 }, { t: 'Sheet 3: find 21', a: SH, k: 21 }, { t: 'Sheet 3: find 31', a: SH, k: 31 }];
  function LinRun({ ar, a, k, tap }) {
    const r = lin(a, k), steps = [{ en: `Key = <b>${k}</b>. Start at the first item.`, ar: `المطلوب <b>${k}</b>. نبدأ من أول عنصر.` }];
    for (let i = 0; i < r.n; i++) steps.push(a[i] === k ? { en: `${a[i]} = ${k}: <b>found at index ${i}</b> after ${i + 1} comparison${i ? 's' : ''}. Stop.`, ar: `لقيناه: ${B(`${a[i]} = ${k}`)} عند <b>index ${i}</b>، وعدد المقارنات ${i + 1}. نقف هنا.` } : { en: `Index ${i}: ${a[i]} is not ${k}. Go to the next item.`, ar: `عند index ${i} القيمة ${a[i]} مش ${k}. نروح للي بعده.` });
    if (r.at < 0) steps.push({ en: `The list ended: <b>${k} is not found</b> after n = ${a.length} comparisons.`, ar: `القايمة خلصت و ${k} <b>مش موجود</b>، بعد ${a.length} مقارنات.` });
    const [i, ctl] = useSteps(steps.length, 900), c = Math.min(i, r.n) - 1, end = i > r.n;
    return html`<${React.Fragment}><div className="fig-stage" style=${{ paddingTop: 0 }}>
      <${Arr} a=${a} tap=${tap} cls=${j => j === c && !end ? (a[j] === k ? 'alv4-hit' : 'alv4-now') : j <= c ? 'alv4-out' : ''} mk=${j => j === c && !end ? 'i' : ''} />
      <p className="alv4-sum">Comparisons: ${c + 1}</p></div>
      <${Cap} en=${steps[i].en} ar=${steps[i].ar} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></${React.Fragment}>`;
  }
  function Linear({ ar }) {
    const [p, setP] = useState(0), [k, setK] = useState(LS[0].k), s = LS[p];
    return html`<figure className="fig"><div className="fig-stage" style=${{ paddingBottom: 0 }}><${Pick} sets=${LS} on=${p} pick=${j => { setP(j); setK(LS[j].k); }} /></div>
      <${LinRun} key=${p + ':' + k} ar=${ar} a=${s.a} k=${k} tap=${setK} /></figure>`;
  }

  /* ── the binary search stepper: array, L M H marks and the table, one row for each iteration ── */
  function BinRun({ ar, a, k, base = 0, tap, names = ['Low', 'High', 'Mid', 'A[Mid]'], note }) {
    const r = bs(a, k, base), n = a.length, [nl, nh, nm, nv] = names, word = base ? 'position' : 'index', wa = base ? 'المكان' : 'index';
    const steps = [{ en: `Key = <b>${k}</b>. Start with the whole array: ${nl} = ${base}, ${nh} = ${n - 1 + base}.`, ar: `المطلوب <b>${k}</b>. نبدأ بالـ array كله: ${B(`${nl} = ${base}, ${nh} = ${n - 1 + base}`)}.` }];
    r.rows.forEach(x => { const m = `${nm} = (${x.L} + ${x.H})/2 = ${x.M}`; steps.push(x.v === k ? { en: `${m}. ${x.v} = ${k}: <b>found at ${word} ${x.M}</b>.`, ar: `نحسب النص: ${B(m)}. القيمة ${x.v} هي المطلوبة: <b>لقيناه عند ${wa} ${x.M}</b>.` } : { en: `${m}. ${k} ${sg(k, x.v)} ${x.v}: take the <b>${x.left ? 'left' : 'right'}</b> half, ${x.left ? `${nh} = ${x.nH}` : `${nl} = ${x.nL}`}.`, ar: `نحسب النص: ${B(m)}. وعشان ${B(`${k} ${sg(k, x.v)} ${x.v}`)} ناخد النص <b>${x.left ? 'الشمال' : 'اليمين'}</b>: ${B(x.left ? `${nh} = ${x.nH}` : `${nl} = ${x.nL}`)}.` }); });
    if (r.at == null) { const w = note && note(k); steps.push({ en: `${nl} = ${r.L} &gt; ${nh} = ${r.H}: <b>not found</b>.${w ? ' ' + w[0] : ''}`, ar: `دلوقتي ${B(`${nl} = ${r.L} &gt; ${nh} = ${r.H}`)}: <b>مش موجود</b>.${w ? ' ' + w[1] : ''}` }); }
    const [i, ctl] = useSteps(steps.length, 2200), R = r.rows.length, end = i > R, x = i && !end ? r.rows[i - 1] : null, lo = x ? x.L : i ? r.L : base, hi = x ? x.H : i ? r.H : n - 1 + base;
    return html`<${React.Fragment}><div className="fig-stage" style=${{ paddingTop: 0 }}>
      <${Arr} a=${a} base=${base} tap=${tap} cls=${j => { const q = j + base; return x && q === x.M ? (x.v === k ? 'alv4-hit' : 'alv4-now') : q < lo || q > hi ? 'alv4-out' : ''; }} mk=${j => { const q = j + base; return end ? '' : (q === lo ? 'L' : '') + (x && q === x.M ? 'M' : '') + (q === hi ? 'H' : ''); }} />
      <table className="alv4-tb"><colgroup><col style=${{ width: '15%' }} /><col style=${{ width: '15%' }} /><col style=${{ width: '15%' }} /><col style=${{ width: '20%' }} /><col /></colgroup><thead><tr>${[...names, 'Decision'].map(h => html`<th key=${h}>${h}</th>`)}</tr></thead>
        <tbody>${Array.from({ length: Math.max(R, 3) }, (_, j) => { const y = j < i ? r.rows[j] : null; return html`<tr key=${j} className=${j === i - 1 ? 'alv4-cur' : ''}>${(y ? [y.L, y.H, y.M, y.v, y.v === k ? 'found' : y.left ? `${nh} = ${y.nH}` : `${nl} = ${y.nL}`] : ['', '', '', '', '']).map((c, q) => html`<td key=${q}>${c}</td>`)}</tr>`; })}</tbody></table></div>
      <${Cap} en=${steps[i].en} ar=${steps[i].ar} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></${React.Fragment}>`;
  }
  const SL7 = [-5, -2, 0, 1, 2, 4, 5, 6, 7, 10], LAB3 = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91], A7 = [13, 15, 17, 20, 21, 32, 35], SB = [10, 17, 23, 26, 29, 31, 40, 41];
  const BS = [{ t: 'Slide: find 7', a: SL7, k: 7 }, { t: 'Slide: find 31', a: S10, k: 31 }, { t: 'Lab 3: find 23', a: LAB3, k: 23 }, { t: 'Lab 3: find 7 (missing)', a: LAB3, k: 7 }, { t: 'Lab 3: find 91', a: LAB3, k: 91 }, { t: 'BSearch slide, positions 1 to 7: find 21', a: A7, k: 21, base: 1 }, { t: 'Sheet 3: find 41', a: SB, k: 41 }];
  function Binary({ ar }) {
    const [p, setP] = useState(0), [k, setK] = useState(BS[0].k), s = BS[p];
    return html`<figure className="fig"><div className="fig-stage" style=${{ paddingBottom: 0 }}><${Pick} sets=${BS} on=${p} pick=${j => { setP(j); setK(BS[j].k); }} /></div>
      <${BinRun} key=${p + ':' + k} ar=${ar} a=${s.a} k=${k} base=${s.base || 0} tap=${setK} /></figure>`;
  }
  /* ── section 9: Sheet 3 question 1 B, all six keys in the sheet's own words (first, last) ── */
  const SK = [26, 41, 23, 30, 5, 50];
  function Sheet({ ar }) {
    const [p, setP] = useState(1);
    return html`<figure className="fig"><div className="fig-stage" style=${{ paddingBottom: 0 }}><${Chips} items=${SK.map(String)} on=${p} pick=${setP} /></div>
      <${BinRun} key=${p} ar=${ar} a=${SB} k=${SK[p]} names=${['First', 'Last', 'mid', 'List[mid]']} /></figure>`;
  }
  /* ── section 3: the same search on the list as given and on the sorted list ── */
  const SO = [...SH].sort((x, y) => x - y);
  function Sorted({ ar }) {
    const [m, setM] = useState(0), [k, setK] = useState(21), a = m ? SO : SH, hit = SH.filter(v => bs(a, v).at != null).length;
    const note = q => a.includes(q) ? [`But ${q} is at index ${a.indexOf(q)}! In an unsorted list a comparison can throw away the half that holds the key. Only ${hit} of the 8 numbers can be found here.`, `بس ${q} موجود عند index ${a.indexOf(q)}! في قايمة مش مترتبة المقارنة ممكن ترمي النص اللي فيه الرقم. هنا ${hit} بس من الـ 8 أرقام ممكن نلاقيهم.`] : null;
    return html`<figure className="fig"><div className="fig-stage" style=${{ paddingBottom: 0 }}><${Chips} items=${['Unsorted (Sheet 3)', 'Sorted']} on=${m} pick=${setM} /></div>
      <${BinRun} key=${m + ':' + k} ar=${ar} a=${a} k=${k} tap=${setK} note=${note} /></figure>`;
  }

  /* ── section 4: the BSearch code, line by line, with its variables ── */
  const CL = ['Low = 1, High = n;', 'while Low <= High do', '  Mid = (Low+High)/2;', '  If key = A[Mid] then', '    return Mid;', '  If key < A[Mid] then', '    High = Mid-1;', '  else Low = Mid+1;', 'return 0;   // not found'];
  function CodeRun({ ar, k, tap }) {
    const r = bs(A7, k, 1), st = [{ ln: [0], L: 1, H: 7, en: 'Low is the first position, High the last: 1 and n = 7.', ar: `الـ Low أول مكان والـ High آخر مكان: ${B('1')} و ${B('n = 7')}.` }];
    r.rows.forEach(x => { const o = { L: x.L, H: x.H, M: x.M };
      st.push({ ...o, ln: [1, 2], en: `${x.L} &lt;= ${x.H}, so the loop runs. Mid = (${x.L}+${x.H})/2 = <b>${x.M}</b>.`, ar: `الشرط ${B(`${x.L} &lt;= ${x.H}`)} صح فندخل الـ loop: ${B(`Mid = (${x.L}+${x.H})/2 = <b>${x.M}</b>`)}.` });
      if (x.v === k) st.push({ ...o, hit: 1, ln: [3, 4], en: `${k} = A[${x.M}]: true. <b>Return ${x.M}</b>.`, ar: `الشرط ${B(`${k} = A[${x.M}]`)} صح، <b>نرجع ${x.M}</b>.` });
      else st.push({ ...o, ln: [3], en: `${k} = A[${x.M}] = ${x.v}? False.`, ar: `هل ${B(`${k} = A[${x.M}] = ${x.v}`)}؟ لأ.` }, { L: x.nL, H: x.nH, M: x.M, ln: x.left ? [5, 6] : [5, 7], en: x.left ? `${k} &lt; ${x.v}: true, so High = Mid-1 = <b>${x.nH}</b>.` : `${k} &lt; ${x.v}: false, so else: Low = Mid+1 = <b>${x.nL}</b>.`, ar: x.left ? `الشرط ${B(`${k} &lt; ${x.v}`)} صح، يبقى ${B(`High = Mid-1 = <b>${x.nH}</b>`)}.` : `الشرط ${B(`${k} &lt; ${x.v}`)} غلط، فندخل الـ else: ${B(`Low = Mid+1 = <b>${x.nL}</b>`)}.` }); });
    if (r.at == null) st.push({ L: r.L, H: r.H, M: r.rows[r.rows.length - 1].M, ln: [1, 8], en: `${r.L} &lt;= ${r.H} is false: the loop ends. <b>Return 0</b>, not found. (This line is ours ‡, the slide has none.)`, ar: `الشرط ${B(`${r.L} &lt;= ${r.H}`)} غلط فالـ loop خلصت: <b>نرجع 0</b> يعني مش موجود. (السطر ده من عندنا ‡، السلايد مكتبتوش.)` });
    const [i, ctl] = useSteps(st.length, 2000), s = st[i], cut = s.L > s.H;
    return html`<${React.Fragment}><div className="fig-stage">
      <${Arr} a=${A7} base=${1} tap=${tap} cls=${j => { const q = j + 1; return q === s.M ? (s.hit ? 'alv4-hit' : 'alv4-now') : q < s.L || q > s.H || cut ? 'alv4-out' : ''; }} />
      <div className="alv4-vars">${[['key', k], ['Low', s.L], ['High', s.H], ['Mid', s.M == null ? '?' : s.M]].map(([n, v]) => html`<div key=${n}>${n}<b>${v}</b></div>`)}</div>
      <div className="alv4-code">${CL.map((l, j) => html`<div key=${j} className=${s.ln.includes(j) ? 'alv4-cur' : ''}>${l}</div>`)}</div></div>
      <${Cap} en=${s.en} ar=${s.ar} showAr=${ar} /><${Bar} steps=${st} i=${i} ctl=${ctl} /></${React.Fragment}>`;
  }
  function Code({ ar }) {
    const [k, setK] = useState(21), ks = [21, 20, 13, 18], miss = ks.map(q => A7.includes(q) ? 'key ' + q : q + ' (missing)');
    return html`<figure className="fig"><div className="fig-stage" style=${{ paddingBottom: 0 }}><${Chips} items=${miss} on=${ks.indexOf(k)} pick=${j => setK(ks[j])} cols=${4} /></div><${CodeRun} key=${k} ar=${ar} k=${k} tap=${setK} /></figure>`;
  }

  /* ── section 4: the comparison tree. The level of a position = the comparisons needed to reach it ── */
  const NS = [7, 8, 10];
  function Tree({ ar }) {
    const [m, setM] = useState(0), n = NS[m], [p, setP] = useState(5), pos = Math.min(p, n), node = {}, W = 300, dx = W / n, X = q => (q - .5) * dx, Y = d => 22 + (d - 1) * 44;
    (function grow(L, H, d, up) { if (L > H) return; const M = Math.floor((L + H) / 2); node[M] = { d, up }; grow(L, M - 1, d + 1, M); grow(M + 1, H, d + 1, M); })(1, n, 1, null);
    const path = []; for (let q = pos; q != null; q = node[q].up) path.unshift(q);
    const D = Math.max(...Object.values(node).map(x => x.d)), lev = Array.from({ length: D }, (_, i) => Object.values(node).filter(x => x.d === i + 1).length), go = e => q => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setP(q); } };
    return html`<${Frame} ar=${ar} en=${`Position ${pos}: compare with position${path.length > 1 ? 's' : ''} ${path.join(', ')}, so <b>${path.length} comparison${path.length > 1 ? 's' : ''}</b>. Best case 1 (the middle), worst case ${D}. Tap another position.`} a=${`المكان ${pos}: نقارن بالأماكن ${B(path.join(', '))} يعني <b>عدد المقارنات ${path.length}</b>. أحسن حالة 1 (النص) وأسوأ حالة ${D}. دوس على مكان تاني.`}>
      <${Chips} items=${NS.map(q => 'n = ' + q)} on=${m} pick=${setM} />
      <svg className="alv4-tree" viewBox=${`0 0 ${W} ${Y(D) + 20}`} role="img" aria-label=${'Comparison tree of binary search for ' + n + ' positions'}>
        ${Object.entries(node).filter(([, x]) => x.up != null).map(([q, x]) => html`<line key=${'l' + q} x1=${X(x.up)} y1=${Y(x.d - 1)} x2=${X(+q)} y2=${Y(x.d)} className=${path.includes(+q) ? 'alv4-on' : ''} />`)}
        ${Object.entries(node).map(([q, x]) => html`<g key=${q} className=${path.includes(+q) ? 'alv4-on' : ''} role="button" tabIndex=${0} aria-label=${'Position ' + q} onClick=${() => setP(+q)} onKeyDown=${e => go(e)(+q)}><circle cx=${X(+q)} cy=${Y(x.d)} r="14" /><text x=${X(+q)} y=${Y(x.d) + 5.5} textAnchor="middle" fontSize="16" fontWeight="700">${q}</text></g>`)}
      </svg>
      <p className="alv4-sum">${lev.map((c, i) => `${c} with ${i + 1}`).join(' · ')}</p>
    </${Frame}>`;
  }

  /* ── section 4: halving. The largest part that can be left after each comparison ── */
  const GN = [1, 2, 3, 7, 8, 10, 100, 1000, 2000, 10000, 100000, 1000000];
  function Grow({ ar }) {
    const [i, setI] = useState(7), n = GN[i], h = []; for (let q = n; q >= 1; q = Math.floor(q / 2)) h.push(q);
    return html`<${Frame} ar=${ar} en=${`The sizes left in the worst case: each comparison removes the middle and one half. n = ${n} needs at most <b>${h.length}</b> = floor(log<sub>2</sub> n) + 1 ‡.`} a=${`الأحجام اللي بتفضل في أسوأ حالة: كل مقارنة بترمي النص وعنصر المنتصف. هنا ${B('n = ' + n)} محتاج بالكتير <b>${h.length}</b>: <span class="ltr">floor(log<sub>2</sub> n) + 1 ‡</span>`}>
      <div className="alv4-two"><div>Linear, worst<b>${n}</b></div><div>Binary, worst<b>${h.length}</b></div></div>
      <input type="range" min="0" max=${GN.length - 1} step="1" value=${i} onInput=${e => setI(+e.target.value)} onChange=${() => {}} aria-label="Number of elements n" style=${{ width: '100%', minHeight: '32px', margin: '8px 0 0', accentColor: 'var(--fig-s, var(--s-compiler))' }} />
      <p className="alv4-sum" style=${{ marginTop: 0 }}>n = ${n}</p>
      <div className="alv4-half">${h.map((q, j) => html`<span key=${j}>${q}</span>`)}</div>
    </${Frame}>`;
  }

  /* ── section 6: RBSearch, the calls on the stack. The slide's code stops only at Low = High; "safe" adds the first line of the notes ── */
  function rec(a, k, safe) {
    const calls = []; let L = 1, H = a.length;
    for (;;) {
      const c = { L, H }; calls.push(c);
      if (safe && L > H) { c.t = 'Low > High'; c.ret = 0; return calls; }
      if (L === H) { c.t = `A[${L}] = ${a[L - 1]}`; c.ret = a[L - 1] === k ? L : 0; return calls; }
      const M = Math.floor((L + H) / 2), v = a[M - 1]; c.M = M; c.v = v;
      if (v === k) { c.t = `mid ${M}: ${v} = key`; c.ret = M; return calls; }
      c.t = `mid ${M}: ${k} ${k < v ? '<' : '>'} ${v}`; const nL = k < v ? L : M + 1, nH = k < v ? M - 1 : H;
      if (nL === L && nH === H) { c.loop = true; return calls; }
      L = nL; H = nH;
    }
  }
  const RS = [{ t: 'Slide: find 21 (positions 1 to 7)', a: A7, k: 21 }, { t: 'Find 15', a: A7, k: 15 }, { t: 'Find 18 (missing)', a: A7, k: 18 }, { t: 'Find 28 (missing): the gap ‡', a: S10, k: 28 }, { t: 'Find 28 with the safe line ‡', a: S10, k: 28, safe: true }];
  function RecRun({ ar, s }) {
    const c = rec(s.a, s.k, s.safe), last = c[c.length - 1], n = c.length, st = [];
    c.forEach((x, j) => st.push({ d: j + 1, en: x.loop ? `RBSearch(${x.L}, ${x.H}): Low is bigger than High, but the slide's code only checks Low = High. It makes <b>the same call again and again</b> and never ends ‡.` : x.ret != null ? (x.M ? `The middle is the key: return <b>${x.ret}</b>.` : x.L > x.H ? 'The safe line sees Low &gt; High: return <b>0</b>, not found ‡.' : `Low = High: one element is left, ${s.a[x.L - 1]}. Return <b>${x.ret}</b>${x.ret ? '' : ', not found'}.`) : `RBSearch(${x.L}, ${x.H}): ${x.t.replace('<', '&lt;').replace('>', '&gt;')}. Call the function on the ${s.k < x.v ? 'left' : 'right'} half. This frame waits.`,
      ar: x.loop ? `النداء ${B(`RBSearch(${x.L}, ${x.H})`)}: الـ Low بقت أكبر من الـ High، بس كود السلايد بيتأكد من التساوي بس. فبينادي <b>نفس النداء تاني وتاني</b> ومش بيخلص ‡.` : x.ret != null ? (x.M ? `النص هو المطلوب: نرجع <b>${x.ret}</b>.` : x.L > x.H ? `سطر الأمان شاف ${B('Low &gt; High')} فرجع <b>0</b> يعني مش موجود ‡.` : `فاضل عنصر واحد وهو ${s.a[x.L - 1]}: نرجع <b>${x.ret}</b>${x.ret ? '' : ' يعني مش موجود'}.`) : `النداء ${B(`RBSearch(${x.L}, ${x.H})`)} والنص ${x.v}، فننادي على النص ${s.k < x.v ? 'الشمال' : 'اليمين'}. والـ frame ده يفضل مستني.` }));
    if (!last.loop) st.push({ d: 0, en: `Every waiting call passes the answer up: the result is <b>${last.ret}</b>. Up to ${n} frames were open at once: space O(log n).`, ar: `كل نداء مستني بيسلّم الإجابة للي قبله: الناتج <b>${last.ret}</b>. أقصى عدد frames مفتوحة ${n}، والمساحة ${B('O(log n)')}.` });
    const [i, ctl] = useSteps(st.length, 2600), d = st[i].d;
    return html`<${React.Fragment}><div className="fig-stage" style=${{ paddingTop: 0 }}>
      <${Arr} a=${s.a} base=${1} cls=${j => { const x = c[(d || n) - 1], q = j + 1; return !d && last.ret === q ? 'alv4-hit' : q === x.M ? 'alv4-now' : q < x.L || q > x.H ? 'alv4-out' : ''; }} />
      <div className="alv4-stk" aria-label="Call stack, newest call on top">${c.slice(0, d).map((x, j) => html`<div key=${j} className=${j === d - 1 ? (x.loop ? 'alv4-bad' : 'alv4-cur') : ''}><span>RBSearch(${x.L}, ${x.H})</span><span>${j === d - 1 && x.ret != null ? 'return ' + x.ret : x.t}</span></div>`)}${!d && html`<p className="alv4-sum">Stack empty. Result: ${last.ret}</p>`}</div></div>
      <${Cap} en=${st[i].en} ar=${st[i].ar} showAr=${ar} /><${Bar} steps=${st} i=${i} ctl=${ctl} /></${React.Fragment}>`;
  }
  function Rec({ ar }) {
    const [p, setP] = useState(0);
    return html`<figure className="fig"><div className="fig-stage" style=${{ paddingBottom: 0 }}><${Pick} sets=${RS} on=${p} pick=${setP} /></div><${RecRun} key=${p} ar=${ar} s=${RS[p]} /></figure>`;
  }

  /* ── section 10: linear against binary for every key of the slide's array ── */
  function Race({ ar }) {
    const [j, setJ] = useState(0), l = S10.map(k => lin(S10, k).n), b = S10.map(k => bs(S10, k).rows.length), k = S10[j], seen = bs(S10, k).rows.map(x => x.v), w = l[j] < b[j] ? 0 : l[j] > b[j] ? 1 : 2;
    return html`<${Frame} ar=${ar} en=${`Key ${k}. Linear: ${l[j]}. Binary: ${b[j]} (${seen.join(', ')}). ` + ['<b>Linear wins</b>: the key is at the start.', '<b>Binary wins</b>.', 'A <b>draw</b>.'][w] + (w ? '' : ' So "always faster" is false.')} a=${`المطلوب ${k}. الـ linear محتاج ${l[j]} والـ binary محتاج ${b[j]} ${B('(' + seen.join(', ') + ')')}. ` + ['<b>الـ linear كسب</b> لأن الرقم في الأول.', '<b>الـ binary كسب</b>.', '<b>تعادل</b>.'][w] + (w ? '' : ' يبقى كلمة always غلط.')}>
      <p className="alv4-sum" style=${{ margin: '0 0 8px' }}>Tap a key. The numbers are comparisons.</p>
      <div className="alv4-rows" style=${{ gridTemplateColumns: `repeat(${S10.length}, minmax(0,1fr))` }}>
        ${S10.map((v, i) => html`<button key=${v} type="button" aria-pressed=${String(i === j)} aria-label=${'Key ' + v} onClick=${() => setJ(i)}>${v}</button>`)}
        <span className="alv4-lab" style=${{ gridColumn: '1 / -1' }}>Linear search</span>${l.map((c, i) => html`<span key=${'l' + i} className=${(c < b[i] ? 'alv4-win' : '') + (i === j ? ' alv4-col' : '')}>${c}</span>`)}
        <span className="alv4-lab" style=${{ gridColumn: '1 / -1' }}>Binary search</span>${b.map((c, i) => html`<span key=${'b' + i} className=${(c < l[i] ? 'alv4-win' : '') + (i === j ? ' alv4-col' : '')}>${c}</span>`)}
      </div>
      <p className="alv4-sum">All ten keys: linear ${l.reduce((x, y) => x + y)}, binary ${b.reduce((x, y) => x + y)}</p>
    </${Frame}>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'al-4-linear': Linear, 'al-4-sorted': Sorted, 'al-4-code': Code, 'al-4-tree': Tree, 'al-4-grow': Grow, 'al-4-bin': Binary, 'al-4-rec': Rec, 'al-4-sheet': Sheet, 'al-4-race': Race });
})();

/* ── part L5 ── */
// Analysis of Algorithms visuals, Lecture 5 (merge sort, quick sort): the divide and merge tree row by row, the merge step with L, R and infinity, the 20 steps in program order,
// the recursion tree and its cost, pivot right as printed and corrected, the partition stepper (first, last, Hoare), the median of three tree, the shape of the splits, and the moving pivot.
// Every row, pointer, count and level is computed here by the lecture's algorithms.
(function () {
  const { useState, useEffect } = React;
  const { html, Cap, calm } = window.FIGKIT;
  const CSS = `
.alv5-w{ max-width:440px; margin:0 auto; color:var(--ink); display:grid; gap:8px; } .alv5-w > *{ min-width:0; }
.alv5-tabs{ display:grid; gap:5px; } .alv5-tabs button{ min-width:0; font:700 .8rem/1.15 var(--body); min-height:34px; padding:3px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.alv5-tabs button[aria-pressed="true"]{ background:var(--fig-s, var(--ink)); border-color:transparent; color:#fff; }
.alv5-tabs.alv5-sm button{ min-height:30px; font-size:.78rem; border-radius:99px; } .alv5-tabs.alv5-sm button.alv5-past{ border-color:var(--ok); }
.alv5-n{ font:600 .78rem/1 var(--body); color:var(--graphite); font-variant-numeric:tabular-nums; }
.alv5-ar{ display:grid; gap:2px; text-align:center; } .alv5-ar i{ font:600 .74rem/1.2 var(--mono); font-style:normal; color:var(--graphite); }
.alv5-ar b{ display:grid; place-items:center; height:34px; min-width:0; border-radius:6px; border:1.6px solid var(--line); background:var(--paper); font:700 .95rem/1 var(--mono); transition:background .3s, border-color .3s, opacity .3s; }
.alv5-ar u{ min-height:18px; font:800 .78rem/18px var(--mono); text-decoration:none; color:var(--fig-k, var(--ink)); white-space:nowrap; }
.alv5-ar b.alv5-out{ opacity:.42; } .alv5-ar b.alv5-pv{ background:var(--fig-s, var(--ink)); border-color:transparent; color:#fff; } .alv5-ar b.alv5-ptr{ border-color:var(--fig-k, var(--ink)); border-width:2.4px; }
.alv5-ar b.alv5-sw{ background:color-mix(in srgb, var(--fig-k, var(--ink)) 24%, var(--paper)); border-color:var(--fig-k, var(--ink)); } .alv5-ar b.alv5-ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 18%, var(--paper)); opacity:1; } .alv5-ar b.alv5-bad{ border-color:var(--pen); color:var(--pen); border-style:dashed; opacity:1; }
.alv5-ar b.alv5-gone{ opacity:.35; } .alv5-ar b.alv5-new{ background:color-mix(in srgb, var(--ok) 22%, var(--paper)); border-color:var(--ok); } .alv5-ar b.alv5-em{ border-style:dashed; }
.alv5-tr{ display:grid; gap:5px; } .alv5-tr > div{ display:grid; gap:4px; min-height:27px; }
.alv5-bx{ min-width:0; display:flex; justify-content:space-evenly; align-items:center; border:1.6px solid var(--line); border-radius:7px; background:var(--paper); font:700 .86rem/1 var(--mono); min-height:24px; transition:opacity .35s, background .35s; }
.alv5-bx.alv5-hid{ opacity:0; } .alv5-bx.alv5-now{ border-color:var(--fig-k, var(--ink)); background:color-mix(in srgb, var(--fig-k, var(--ink)) 20%, var(--paper)); } .alv5-bx.alv5-mg{ border-color:var(--ok); } .alv5-bx.alv5-mg.alv5-now{ background:color-mix(in srgb, var(--ok) 22%, var(--paper)); }
.alv5-line{ border-top:2px dashed var(--line); margin:1px 0; }
.alv5-lab{ display:grid; grid-template-columns:30px minmax(0,1fr); gap:6px; align-items:center; } .alv5-lab > b{ font:800 .95rem/1 var(--mono); text-align:center; }
.alv5-lv{ display:grid; grid-template-columns:74px minmax(0,1fr) 40px; gap:7px; align-items:center; font:700 .8rem/1.1 var(--mono); min-height:26px; transition:opacity .35s; } .alv5-lv > div{ display:flex; gap:2px; } .alv5-lv > div i{ flex:1; min-width:0; height:20px; border-radius:4px; background:color-mix(in srgb, var(--fig-k, var(--ink)) 34%, var(--paper)); border:1px solid var(--fig-k, var(--ink)); }
.alv5-lv.alv5-hid{ opacity:.12; } .alv5-lv.alv5-now{ color:var(--fig-k, var(--ink)); } .alv5-lv > span:last-child{ text-align:right; }
.alv5-sum{ border-top:2px solid var(--ink); padding-top:6px; text-align:center; font:800 .9rem/1.3 var(--mono); }
.fig-stage .alv5-svg{ display:block; width:100%; max-width:360px; height:auto; margin:0 auto; } .alv5-svg rect{ fill:color-mix(in srgb, var(--fig-k, var(--ink)) 40%, var(--paper)); } .alv5-svg rect.alv5-p{ fill:var(--ink); }
.alv5-3{ display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:6px; text-align:center; font:600 .78rem/1.3 var(--body); } .alv5-3 > span{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:5px 3px; } .alv5-3 b{ display:block; font:800 1rem/1.2 var(--mono); }
`;
  if (!document.getElementById('alv5-css')) { const s = document.createElement('style'); s.id = 'alv5-css'; s.textContent = CSS; document.head.appendChild(s); }
  const cx = (...a) => a.filter(Boolean).join(' '), B = s => `<bdi dir="ltr">${s}</bdi>`, LT = s => `<span class="ltr">${s}</span>`;
  const Tabs = ({ list, i, set, cols, label, sm, past }) => html`<div className=${cx('alv5-tabs', sm && 'alv5-sm')} role="group" aria-label=${label} style=${{ gridTemplateColumns: `repeat(${cols || list.length}, minmax(0,1fr))` }}>${list.map((x, j) => html`<button key=${j} className=${past && j < i ? 'alv5-past' : ''} aria-label=${sm ? label + ' ' + x : null} aria-pressed=${String(i === j)} onClick=${() => set(j)}>${x}</button>`)}</div>`;
  const Frame = ({ en, a, ar, bar, children }) => html`<figure className="fig"><div className="fig-stage"><div className="alv5-w" dir="ltr">${children}</div></div><${Cap} en=${en} ar=${a} showAr=${ar} />${bar}</figure>`;
  function useRun(n, ms = 2600) {
    const [i, setI] = useState(calm() ? 1e6 : 0), [play, setPlay] = useState(!calm()), j = Math.min(i, n - 1);
    useEffect(() => { if (!play) return; if (j >= n - 1) { setPlay(false); return; } const t = setTimeout(() => setI(j + 1), ms); return () => clearTimeout(t); }, [j, play, n]);
    return [j, { go: k => { setPlay(false); setI(k); }, replay: () => { setI(0); setPlay(!calm()); }, reset: () => { setI(calm() ? 1e6 : 0); setPlay(!calm()); } }];
  }
  const RunBar = ({ n, i, ctl }) => html`<div className="fig-bar"><span className="alv5-n">Step ${i + 1} / ${n}</span><span className="grow"></span>
    <button className="fig-btn" onClick=${() => ctl.go(Math.max(0, i - 1))} disabled=${i === 0} aria-label="Previous step">‹ Back</button>
    <button className="fig-btn" onClick=${() => ctl.go(Math.min(n - 1, i + 1))} disabled=${i === n - 1} aria-label="Next step">Next ›</button>
    <button className="fig-btn" onClick=${ctl.replay} aria-label="Replay">↻</button></div>`;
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

  /* ── sections 7, 10 and 14: quick sort, pass by pass ── */
  // the names of the two pointers and the words of each variant
  const NAME = { first: ['L', 'H', 'pp'], last: ['L', 'H', 'pp'], printed: ['L', 'H', 'pp'], hoare: ['i', 'j', 'p'], moving: ['L', 'R', 'loc'] };
  function sayPart(v, P, k, S, i, sorted) {
    const s = S[i], prev = S[i - 1] || s, [l, h] = [P.l, P.h], p = P.p, [n1, n2] = NAME[v], head = `<b>Pass ${k + 1}</b>, places ${l} to ${h}: `, headA = `الـ <b>pass ${k + 1}</b> من ${l} لـ ${h}: `, a = prev.a;
    const at = j => j >= 0 && j < a.length ? a[j] : '', eq = (n, j) => `${n} = ${j}`;
    if (s.t === 'start') {
      if (v === 'first') return [`${head}pivot = first = <b>${p}</b>. Start with ${eq('L', s.L)}, ${eq('H', s.H)}.`, `${headA}الـ pivot أول عنصر وهو <b>${p}</b>. البداية ${B(`L = ${s.L}, H = ${s.H}`)}.`];
      if (v === 'hoare') return [`${head}p = first = <b>${p}</b>. Start with i = l = ${s.L} and j = r + 1 = ${s.H}: both move before they read.`, `${headA}الـ pivot أول عنصر وهو <b>${p}</b>. البداية ${B(`i = ${s.L}, j = ${s.H}`)}، والاتنين بيتحركوا قبل القراية.`];
      if (v === 'moving') return [`${head}the pivot is <b>${p}</b> at the left, so compare from the <b>right</b>.`, `${headA}الـ pivot هو <b>${p}</b> وواقف شمال، فنقارن من <b>اليمين</b>.`];
      return [`${head}pivot = last = <b>${p}</b>. ${v === 'last' ? `L starts at left - 1 = ${s.L} and H at right = ${s.H}: both move before they read.` : `As printed: L starts at left = ${s.L}, H at right - 1 = ${s.H}. Both move before they read, so <b>${s.L === s.H ? `place ${s.L} is` : `places ${s.L} and ${s.H} are`} never tested</b>.`}`,
        `${headA}الـ pivot آخر عنصر وهو <b>${p}</b>. ${v === 'last' ? `البداية ${B(`L = ${s.L}, H = ${s.H}`)}، والاتنين بيتحركوا قبل القراية.` : `زي المطبوع: ${B(`L = ${s.L}, H = ${s.H}`)}. والاتنين بيتحركوا قبل القراية، يعني اللي واقفين عليه من الأول <b>مش بيتقارن</b>.`}`];
    }
    if (s.t === 'stopR') return [`From the right: R stops at <b>${at(s.H)}</b>, because ${p} &gt; ${at(s.H)}. Wrong side of the pivot.`, `من اليمين: R وقفت عند <b>${at(s.H)}</b> لأنه أصغر من ${p}، يعني في الناحية الغلط.`];
    if (s.t === 'stopL') return [`Now from the left: L stops at <b>${at(s.L)}</b>, because ${at(s.L)} &gt; ${p}. Wrong side of the pivot.`, `دلوقتي من الشمال: L وقفت عند <b>${at(s.L)}</b> لأنه أكبر من ${p}، يعني في الناحية الغلط.`];
    if (s.t === 'stop') { const g = v === 'hoare' ? ['&gt;=', '&lt;='] : v === 'first' ? ['&gt;', '&lt;='] : ['&gt;=', '&lt;='];
      return [`${n1} stops at <b>${at(s.L)}</b> (place ${s.L}), ${n2} stops at <b>${at(s.H)}</b> (place ${s.H}).${s.L < s.H ? ` ${n1} is still before ${n2}: swap them.` : ` They have crossed, but this code swaps <b>before</b> it tests.`}`,
        `الـ ${n1} وقفت عند <b>${at(s.L)}</b> والـ ${n2} وقفت عند <b>${at(s.H)}</b>.${s.L < s.H ? ' لسه ما عدوش بعض: بدّلهم.' : ' عدوا بعض، بس الكود ده بيبدل <b>قبل</b> ما يسأل.'}`]; }
    if (s.t === 'swap') { const [x, y] = s.sw; if (v === 'moving') { const o = s.pp === s.sw[0] ? s.a[s.sw[1]] : s.a[s.sw[0]]; return [`Swap the pivot ${p} with <b>${o}</b>. The pivot is now at place ${s.pp}.`, `نبدل الـ pivot وهو ${p} مع <b>${o}</b>. بقى في مكان ${s.pp}.`]; }
      if (s.L >= s.H) return [s.L === s.H ? `A swap of place ${x} with itself. Now test: i &gt;= j, so the loop ends.` : `Swapped ${s.a[y]} and ${s.a[x]}: one swap <b>too many</b>. Now test: i &gt;= j, so the loop ends.`, s.L === s.H ? `تبديلة لمكان ${x} مع نفسه. دلوقتي الشرط اتحقق والـ loop خلصت.` : `اتبدل ${s.a[y]} مع ${s.a[x]}، ودي تبديلة <b>زيادة</b>. دلوقتي الشرط اتحقق والـ loop خلصت.`];
      return [`Swap <b>${s.a[y]}</b> and <b>${s.a[x]}</b>. Then go on.`, `بدّلنا <b>${s.a[y]}</b> مع <b>${s.a[x]}</b> ونكمل.`]; }
    if (s.t === 'undo') return ['The line after the loop swaps them again: it <b>undoes the last swap</b>.', 'السطر اللي بعد الـ loop بدّلهم تاني: يعني <b>لغى آخر تبديلة</b>.'];
    if (s.t === 'cross') { const L = s.L > h ? `L ran past place ${h}` : `L stops at ${at(s.L)} (place ${s.L})`, LA = s.L > h ? `الـ L عدت آخر الجزء` : `الـ L وقفت عند ${at(s.L)}`;
      return [`${L}, H is at place ${s.H}. ${s.L > s.H ? 'They crossed' : 'They met'}: stop. Swap the pivot with <b>${v === 'first' ? 'H' : 'L'}</b>.`, `${LA} والـ H في مكان ${s.H}. ${s.L > s.H ? 'عدوا بعض' : 'اتقابلوا'}: نقف ونبدل الـ pivot مع <b>${v === 'first' ? 'H' : 'L'}</b>.`]; }
    // put: is the pivot really where it belongs?
    const bad = s.a.filter((x, j) => (j >= l && j < s.pp && x > p) || (j > s.pp && j <= h && x < p));
    if (bad.length) return [`After pass ${k + 1}: ${p} is at place ${s.pp}, but <b>${bad.join(' and ')}</b> ${bad.length > 1 ? 'are' : 'is'} on the <b>wrong side</b>. The printed start is a slip ‡.`, `بعد الـ pass: ${p} في مكان ${s.pp}، بس <b>${bad.join(' و ')}</b> في <b>الناحية الغلط</b>. البداية المطبوعة غلطة ‡.`];
    if (v === 'printed') return s.a[s.pp] === sorted[s.pp] ? [`After pass ${k + 1}: ${p} is at place ${s.pp}.`, `بعد الـ pass: ${p} في مكان ${s.pp}.`] : [`After pass ${k + 1}: ${p} is at place ${s.pp}, but in a sorted array this place holds ${sorted[s.pp]}.`, `بعد الـ pass: ${p} في مكان ${s.pp}، بس المكان ده في الـ array المترتبة بتاع ${sorted[s.pp]}.`];
    const lo = s.pp - l, hi = h - s.pp; return [`<b>${p}</b> is in its final place, ${s.pp}. ${lo} on its left, ${hi} on its right${!lo || !hi ? ': <b>one part is empty</b>' : ''}.`, `الـ <b>${p}</b> في مكانه النهائي وهو ${s.pp}. على شماله ${lo} وعلى يمينه ${hi}${!lo || !hi ? '، يعني <b>جزء فاضي</b>' : ''}.`];
  }
  const Cells = ({ s, P, v, done, sorted }) => { const n = s.a.length, [n1, n2, n0] = NAME[v];
    return html`<div className="alv5-ar" style=${{ gridTemplateColumns: `repeat(${n}, minmax(0,1fr))`, gap: '2px 3px' }}>
      ${s.a.map((_, j) => html`<i key=${'i' + j}>${j}</i>`)}
      ${s.a.map((x, j) => { const inR = j >= P.l && j <= P.h, put = s.t === 'put', sw = s.sw && s.sw.includes(j) && !put, fin = done.has(j) || (put && j === s.pp), bad = put && inR && ((j < s.pp && x > P.p) || (j > s.pp && x < P.p));
        return html`<b key=${'b' + j} className=${bad ? 'alv5-bad' : fin ? (x === sorted[j] ? 'alv5-ok' : 'alv5-bad') : j === s.pp ? 'alv5-pv' : sw ? 'alv5-sw' : !inR ? 'alv5-out' : j === s.L || j === s.H ? 'alv5-ptr' : ''} style=${x > 99 ? { fontSize: '.72rem' } : null}>${x}</b>`; })}
      ${s.a.map((_, j) => { const m = [j === s.pp && !(v === 'moving' && (j === s.L || j === s.H)) && n0, j === s.L && n1, j === s.H && n2].filter(Boolean); return html`<u key=${'u' + j} style=${m.length > 2 || (m.length > 1 && m[0].length > 1) ? { fontSize: '.72rem', letterSpacing: '-.06em' } : null}>${s.t === 'put' ? (j === s.pp ? '▲' : '') : m.join(' ')}</u>`; })}</div>`; };
  function Part({ ar, vs, data, v0 = 0 }) {
    const [vi, setV] = useState(v0), [di, setD] = useState(0), v = vs[vi][1], A = data[di][1], P = quick(A, v), sorted = A.slice().sort((x, y) => x - y);
    const flat = P.flatMap((p, k) => p.S.map((s, i) => [k, i])), [i, ctl] = useRun(flat.length + 1, 3000), end = i >= flat.length, [k, si] = flat[Math.min(i, flat.length - 1)], p = P[k], s = p.S[si];
    const done = new Set(); P.slice(0, end ? P.length : k).forEach(q => done.add(q.m)); for (let j = 0; j < A.length; j++) if (end || (!(P.slice(k).some(q => j >= q.l && j <= q.h)))) done.add(j);
    const good = s.a.join() === sorted.join(), last = P[P.length - 1];
    const cap = end ? (good ? [`<b>Sorted</b> after ${P.length} passes: ${last.out.join(' ')}.${A.every((x, j) => !j || A[j - 1] <= x) ? ' Nothing moved: every pass gave parts of size 0 and n - 1, the <b>worst case</b>.' : ''}`, `الـ array <b>اترتبت</b> بعد ${P.length} passes:${LT(last.out.join(' '))}${A.every((x, j) => !j || A[j - 1] <= x) ? 'ولا حاجة اتحركت: كل pass جزء فاضي وجزء فيه الباقي، وده <b>أسوأ حالة</b>.' : ''}`] : [`The end, and the array is <b>not sorted</b>. Dashed cells hold a wrong value. Correct start: <b>left - 1</b> and <b>right</b> ‡.`, `خلصنا والـ array <b>مش مترتبة</b>. الخانات المتقطعة قيمتها غلط. البداية الصح: ${B('<b>left - 1</b>')} و ${B('<b>right</b>')} ‡.`]) : sayPart(v, p, k, p.S, si, sorted);
    const show = end ? { a: last.out, t: 'end' } : s;
    return html`<${Frame} ar=${ar} en=${cap[0]} a=${cap[1]} bar=${html`<${RunBar} n=${flat.length + 1} i=${i} ctl=${ctl} />`}>
      ${vs.length > 1 && html`<${Tabs} label="Which partition" list=${vs.map(x => x[0])} i=${vi} set=${j => { setV(j); ctl.reset(); }} />`}
      ${data.length > 1 && html`<${Tabs} label="Which array" list=${data.map(x => x[0])} i=${di} set=${j => { setD(j); ctl.reset(); }} />`}
      <${Tabs} sm=${true} past=${true} label="Pass" list=${P.map((_, j) => j + 1)} i=${end ? P.length : k} set=${j => ctl.go(flat.findIndex(f => f[0] === j))} />
      <${Cells} s=${show} P=${p} v=${v} done=${done} sorted=${sorted} />
    </${Frame}>`;
  }
  const D = { s3: [21, 50, 14, 19, 30, 17, 40, 27, 12, 13], how: [35, 33, 42, 10, 14, 19, 27, 44, 26, 31], up: [2, 5, 14, 19, 30, 37, 40, 47], f25: [38, 27, 43, 3, 9, 82, 10], mv: [24, 9, 29, 14, 19, 27], main: [90, 23, 101, 45, 65, 23, 67, 89, 34, 23] };
  const PartAll = ({ ar }) => html`<${Part} ar=${ar} vs=${[['First: pp, L, H', 'first'], ['Last', 'last'], ['Hoare', 'hoare']]} data=${[['Sheet 3', D.s3], ['Slide', D.how], ['Sorted', D.up], ['Final 25/26', D.f25]]} />`;
  const PartLast = ({ ar }) => html`<${Part} ar=${ar} vs=${[['Corrected start', 'last'], ['As printed ‡', 'printed']]} data=${[['', D.how]]} />`;
  const PartMove = ({ ar }) => html`<${Part} ar=${ar} vs=${[['', 'moving']]} data=${[['Slide example', D.mv], ['Java main', D.main]]} />`;

  /* ── sections 2 and 4: the divide and merge tree, by rows or in the program's own order ── */
  const nodesOf = t => { const N = []; (function w(x) { N.push(x); if (x.x) { w(x.x); w(x.y); } })(t); return N; };
  // the boxes: up = false in the dividing half (row d), true in the merging half (row 2D - d); a single element that is ready early goes straight down
  function layout(t) { const D = t.depth, R = Array.from({ length: 2 * D + 1 }, () => []); nodesOf(t).forEach(x => { R[x.d].push({ k: 'd' + x.d + '.' + x.l, l: x.l, n: x.n, a: x.a }); if (x.x) R[2 * D - x.d].push({ k: 'm' + x.d + '.' + x.l, l: x.l, n: x.n, a: x.out, mg: true }); else for (let r = x.d + 1; r <= 2 * D - x.d; r++) R[r].push({ k: 's' + r + '.' + x.l, l: x.l, n: 1, a: x.a, mg: r > D }); }); return R; }
  const Tree = ({ t, on, now }) => html`<div className="alv5-tr">${layout(t).map((row, r) => html`<div key=${r} style=${{ gridTemplateColumns: `repeat(${t.n}, minmax(0,1fr))` }}>${row.map(b => html`<div key=${b.k} className=${cx('alv5-bx', b.mg && 'alv5-mg', !on(b, r) && 'alv5-hid', now(b, r) && 'alv5-now')} style=${{ gridColumn: `${b.l + 1} / span ${b.n}`, gridRow: 1 }}>${b.a.map((x, j) => html`<span key=${j}>${x}</span>`)}</div>`)}</div>`)}</div>`;
  const join = a => a.join(' ');
  function MTree({ ar }) {
    const data = [['Slide', [8, 3, 2, 9, 7, 1, 5, 4]], ['Slide 2', [5, 2, 4, 7, 1, 3, 2, 6]], ['Older', [14, 33, 27, 10, 35, 19, 42, 44]], ['Lab', [7, 3, 2, 16, 24, 4, 11, 9]]];
    const [di, setD] = useState(0), t = msTree(data[di][1], 0), D = t.depth, [i, ctl] = useRun(2 * D + 1, 2400), rowTxt = layout(t)[i].slice().sort((a, b) => a.l - b.l).map(b => join(b.a)).join(' | ');
    const lv = 2 * D - i, cmp = nodesOf(t).filter(x => x.x && x.d === lv).reduce((s, x) => s + x.g.S.length, 0), all = nodesOf(t).reduce((s, x) => s + (x.g ? x.g.S.length : 0), 0);
    const cap = i === 0 ? [`${t.n} elements. The top half of the picture <b>divides</b>, the bottom half <b>merges</b>.`, `عندنا ${t.n} عناصر. النص اللي فوق <b>تقسيم</b> والنص اللي تحت <b>دمج</b>.`]
      : i < D ? [`<b>Divide ${i}</b>: every part is cut in the middle. The order does not change.`, `الـ <b>Divide ${i}</b>: كل جزء اتقسم من النص، والترتيب ما اتغيرش.`]
      : i === D ? [`<b>Divide ${i}</b>: single elements. One element is <b>already sorted</b>: the base case.`, `الـ <b>Divide ${i}</b>: عناصر مفردة. العنصر الواحد <b>مترتب لوحده</b>، وده الـ base case.`]
      : i < 2 * D ? [`<b>Merge ${i - D}</b>: ${rowTxt}. ${cmp} comparisons in this row.`, `الـ <b>Merge ${i - D}</b>:${LT(rowTxt)}عدد المقارنات في الصف ده ${cmp}.`]
      : [`<b>Merge ${i - D}</b>: sorted. ${cmp} comparisons in the last merge, <b>${all}</b> in all.`, `الـ <b>Merge ${i - D}</b>: اترتبت. آخر دمج فيه ${cmp} مقارنات، والمجموع كله <b>${all}</b>.`];
    return html`<${Frame} ar=${ar} en=${cap[0]} a=${cap[1]} bar=${html`<${RunBar} n=${2 * D + 1} i=${i} ctl=${ctl} />`}>
      <${Tabs} label="Which array" list=${data.map(x => x[0])} i=${di} set=${j => { setD(j); ctl.reset(); }} />
      <${Tree} t=${t} on=${(b, r) => r <= i} now=${(b, r) => r === i} /></${Frame}>`;
  }
  // the program's own order: split, single, merge, exactly as the calls happen (the numbers 1 to 20 of the Sheet 3 solution)
  function events(t) { const D = t.depth, E = []; (function w(x) {
    if (!x.x) { if (x.d === D) E.push({ show: ['d' + x.d + '.' + x.l], en: `<b>${x.a[0]}</b> is one element: return.`, a: `الـ <b>${x.a[0]}</b> عنصر واحد: ارجع بيه.` }); else for (let r = x.d + 1; r <= 2 * D - x.d; r++) E.push({ show: ['s' + r + '.' + x.l], en: `<b>${x.a[0]}</b> is alone: nothing to split or merge, it goes down as it is.`, a: `الـ <b>${x.a[0]}</b> لوحده: مفيش تقسيم ولا دمج، فبينزل زي ما هو.` }); return; }
    E.push({ show: ['d' + x.d + '.' + x.l], also: [x.x, x.y].map(c => 'd' + c.d + '.' + c.l), en: `Split ${join(x.a)} → <b>${join(x.x.a)} | ${join(x.y.a)}</b>.`, a: `نقسم:${LT(`${join(x.a)} → <b>${join(x.x.a)} | ${join(x.y.a)}</b>`)}` }); w(x.x); w(x.y);
    E.push({ show: ['m' + x.d + '.' + x.l], en: `Merge ${join(x.x.out)} with ${join(x.y.out)} → <b>${join(x.out)}</b>${x.d === 1 && x.l === 0 ? '. The whole left half is finished before the right half starts.' : '.'}`, a: `ندمج:${LT(`${join(x.x.out)} + ${join(x.y.out)} → <b>${join(x.out)}</b>`)}${x.d === 1 && x.l === 0 ? 'النص الشمال خلص كله قبل ما اليمين يبدأ.' : ''}` }); })(t); return E; }
  function Order({ ar }) {
    const data = [['Sheet 3: 4 + 3', D.f25, 1], ['Slide code: 3 + 4', D.f25, 0], ['Lab: b o t z a', ['b', 'o', 't', 'z', 'a'], 0]], [di, setD] = useState(0), t = msTree(data[di][1], data[di][2]), E = events(t), [i, ctl] = useRun(E.length, 2600), seen = new Set(E.slice(0, i + 1).flatMap(e => [...e.show, ...(e.also || [])]));
    return html`<${Frame} ar=${ar} en=${E[i].en} a=${E[i].a} bar=${html`<${RunBar} n=${E.length} i=${i} ctl=${ctl} />`}>
      <${Tabs} label="Which array and split" list=${data.map(x => x[0])} i=${di} set=${j => { setD(j); ctl.reset(); }} />
      <${Tree} t=${t} on=${b => seen.has(b.k)} now=${b => E[i].show.includes(b.k) || (E[i].also || []).includes(b.k)} /></${Frame}>`;
  }

  /* ── section 3: one merge, card by card, with the infinity guard or with the slide's Merge ── */
  function MergeStep({ ar }) {
    const data = [['Slide', [2, 4, 5, 7], [1, 2, 3, 6]], ['Example 1', [2, 3, 8, 9], [1, 4, 5, 7]], ['Sheet 3', [3, 27, 38, 43], [9, 10, 82]]], [di, setD] = useState(0), [g, setG] = useState(0), [, B0, C0] = data[di], n = B0.length + C0.length;
    const m = g ? mergeSteps(B0, C0) : mergeSteps(B0.concat(Infinity), C0.concat(Infinity)), S = g ? m.S : m.S.slice(0, n), N = S.length + (g ? 2 : 1), [i, ctl] = useRun(N, 2600), s = i ? S[Math.min(i, S.length) - 1] : { i: 0, j: 0, A: [] }, copy = g && i === N - 1, A = copy ? m.out : s.A, z = x => x === Infinity ? '∞' : x;
    const nm = g ? ['B', 'C'] : ['L', 'R'], I = copy && m.side === 0 ? B0.length : s.i, J = copy && m.side === 1 ? C0.length : s.j;
    const cap = !i ? [g ? 'Merge(B, C, A): two sorted parts, i = 0, j = 0, k = 0.' : 'The two sorted halves are copied to L and R, with <b>∞</b> at the end of each.', g ? `الـ Merge: جزئين مترتبين، وكل العدادات بصفر.` : 'النصين المترتبين اتنسخوا في L و R، وفي آخر كل واحدة <b>∞</b>.']
      : copy ? [`${nm[1 - m.side]} is finished: <b>copy ${join(m.rest)}</b>, no comparison. Total: <b>${S.length}</b> comparisons.`, `الـ ${nm[1 - m.side]} خلصت: <b>انسخ</b> ${B('<b>' + join(m.rest) + '</b>')} من غير مقارنة. المجموع <b>${S.length}</b> مقارنات.`]
      : [`${z(s.x)} ${s.left ? '&lt;=' : '&gt;'} ${z(s.y)}: take <b>${s.left ? s.x : s.y}</b> from ${s.left ? nm[0] : nm[1]}.${s.x === s.y ? ` Equal: the ${nm[0]} one goes first.` : (s.x === Infinity || s.y === Infinity) ? ' ∞ never wins, so no "is it finished?" test.' : ''}`, `نقارن ${B(`${z(s.x)} ${s.left ? '&lt;=' : '&gt;'} ${z(s.y)}`)}: ناخد <b>${s.left ? s.x : s.y}</b> من ${s.left ? nm[0] : nm[1]}.${s.x === s.y ? ` متساويين، فاللي في ${nm[0]} الأول.` : (s.x === Infinity || s.y === Infinity) ? ' الـ ∞ عمرها ما بتكسب، فمش محتاجين نسأل خلصت ولا لأ.' : ''}`];
    const Row = ({ t, a, p, w }) => html`<div className="alv5-lab"><b>${t}</b><div className="alv5-ar" style=${{ gridTemplateColumns: `repeat(${w}, minmax(0,1fr))`, gap: '2px 4px' }}>${a.map((x, j) => html`<b key=${j} className=${j < p ? 'alv5-gone' : j === p ? 'alv5-ptr' : ''}>${z(x)}</b>`)}</div></div>`, w = Math.max(B0.length, C0.length) + 1;
    return html`<${Frame} ar=${ar} en=${cap[0]} a=${cap[1]} bar=${html`<${RunBar} n=${N} i=${i} ctl=${ctl} />`}>
      <${Tabs} label="Which merge" list=${data.map(x => x[0])} i=${di} set=${j => { setD(j); ctl.reset(); }} />
      <${Tabs} label="Which version" list=${['Guard ∞', 'Slide code: Merge']} i=${g} set=${j => { setG(j); ctl.reset(); }} />
      <${Row} t=${nm[0]} a=${g ? B0 : B0.concat(Infinity)} p=${I} w=${w} /><${Row} t=${nm[1]} a=${g ? C0 : C0.concat(Infinity)} p=${J} w=${w} />
      <div className="alv5-line"></div>
      <div className="alv5-lab"><b>A</b><div className="alv5-ar" style=${{ gridTemplateColumns: `repeat(${n}, minmax(0,1fr))`, gap: '2px 3px' }}>${Array.from({ length: n }, (_, j) => html`<b key=${j} className=${j >= A.length ? 'alv5-em' : j >= A.length - (copy ? m.rest.length : 1) ? 'alv5-new' : 'alv5-ok'}>${j < A.length ? A[j] : ''}</b>`)}</div></div>
    </${Frame}>`;
  }

  /* ── section 5: the recursion tree: every level costs cn ── */
  function RecTree({ ar }) {
    const NS = [4, 8, 16], [k, setK] = useState(1), n = NS[k], lg = Math.log2(n), [i, ctl] = useRun(lg + 2, 1900), T = m => m === 1 ? 0 : 2 * T(m / 2) + m - 1, end = i === lg + 1, q = 1 << Math.min(i, lg);
    const cap = end ? [`${lg + 1} levels of cn: <b>cn lg n + cn</b> = ${lg}cn + cn. The big term is n lg n. Worst case comparisons for n = ${n}: <b>${T(n)}</b> ‡.`, `عندنا ${lg + 1} مستويات وكل واحد cn، والمجموع:${LT(`cn lg n + cn = ${lg}cn + cn`)}وأسوأ عدد مقارنات لـ ${n} عناصر هو <b>${T(n)}</b> ‡.`]
      : i === 0 ? ['The root merges all n elements: <b>cn</b>.', 'الجذر بيدمج الـ n كلهم: التكلفة <b>cn</b>.'] : i === lg ? [`${q} leaves of one element, <b>c</b> each: together cn again.`, `عندنا ${q} أوراق، كل واحدة عنصر واحد وتكلفتها <b>c</b>: المجموع cn برضه.`] : [`${q} nodes of size n/${q}: ${q} × cn/${q} = <b>cn</b>.`, `عندنا ${q} أجزاء، والمجموع:${LT(`${q} × cn/${q} = <b>cn</b>`)}`];
    return html`<${Frame} ar=${ar} en=${cap[0]} a=${cap[1]} bar=${html`<${RunBar} n=${lg + 2} i=${i} ctl=${ctl} />`}>
      <${Tabs} label="Size" list=${NS.map(x => 'n = ' + x)} i=${k} set=${j => { setK(j); ctl.reset(); }} />
      <div>${Array.from({ length: lg + 1 }, (_, r) => html`<div key=${r} className=${cx('alv5-lv', r > i && 'alv5-hid', r === i && 'alv5-now')}><span>${1 << r} × ${r === lg ? 'c' : r ? 'cn/' + (1 << r) : 'cn'}</span><div>${Array.from({ length: 1 << r }, (_, j) => html`<i key=${j}></i>`)}</div><span>= cn</span></div>`)}</div>
      <div className="alv5-sum" style=${{ opacity: end ? 1 : .15 }}>${lg + 1} levels × cn = cn lg n + cn</div></${Frame}>`;
  }

  /* ── section 13: the shape of the splits ── */
  function shape(n, f) { const L = []; (function w(l, m, d) { if (m < 1) return; (L[d] = L[d] || []).push([l, m, m > 1 ? l + f(m) : l]); if (m > 1) { w(l, f(m), d + 1); w(l + f(m) + 1, m - 1 - f(m), d + 1); } })(0, n, 0); return L; }
  function Shape({ ar }) {
    const n = 31, F = [m => fl((m - 1) / 2), m => m > 2 ? Math.max(1, Math.round((m - 1) / 10)) : 0, () => 0], [k, setK] = useState(2), L = shape(n, F[k]), sum = L.flat().reduce((s, x) => s + x[1], 0), h = Math.min(24, 217 / L.length);
    const C = [['<b>Best case</b>: the pivot always lands in the middle. Few levels, each at most cn: T(n) = 2T(n/2) + Θ(n) = <b>Θ(n lg n)</b>.', `<b>أحسن حالة</b>: الـ pivot دايمًا في النص. مستويات قليلة وكل واحد cn بالكتير:${LT('T(n) = 2T(n/2) + Θ(n) = <b>Θ(n lg n)</b>')}`],
      ['<b>9 to 1 every time</b>: looks bad, but the depth is still a logarithm (base 10/9), so it is still <b>O(n lg n)</b>.', `<b>تقسيم 9 لـ 1</b> كل مرة: شكله وحش، بس العمق لسه لوغاريتم (الأساس ${B('10/9')})، فالناتج لسه <bdi dir="ltr"><b>O(n lg n)</b></bdi>.`],
      ['<b>Worst case: a sorted array</b> with the first or last item as pivot. One part is empty: n + (n-1) + ... + 1 = <b>Θ(n²)</b>.', `<b>أسوأ حالة: array مترتبة</b> والـ pivot أول أو آخر عنصر. جزء فاضي كل مرة:${LT('n + (n-1) + ... + 1 = <b>Θ(n²)</b>')}`]][k];
    return html`<${Frame} ar=${ar} en=${C[0]} a=${C[1]}>
      <${Tabs} label="Split" list=${['Middle', '9 to 1', 'Sorted array']} i=${k} set=${setK} />
      <svg className="alv5-svg" viewBox="0 0 310 218" role="img" aria-label=${`Ranges of quick sort level by level: ${L.length} levels`}>${L.map((row, r) => row.map(([l, m, p]) => html`<g key=${r + '-' + l}><rect x=${l * 10 + .5} y=${r * h} width=${m * 10 - 1} height=${h - 1.5} rx="1.5" /><rect className="alv5-p" x=${p * 10 + .5} y=${r * h} width="9" height=${h - 1.5} rx="1.5" /></g>`))}</svg>
      <div className="alv5-3"><span>n<b>${n}</b></span><span>levels<b>${L.length}</b></span><span>total size<b>${sum}</b></span></div></${Frame}>`;
  }

  /* ── section 12: Figures 12-15 and 12-16, median of three ── */
  function median3(arr) { const a = arr.slice(), S = []; const sw = (i, j) => { [a[i], a[j]] = [a[j], a[i]]; }; (function go(l, h) { if (l >= h) return; const m = fl((l + h) / 2), was = a.slice(), trio = [a[l], a[m], a[h]];
      if (a[l] > a[m]) sw(l, m); if (a[l] > a[h]) sw(l, h); if (a[m] > a[h]) sw(m, h); sw(l, m); const p = a[l], front = a.slice(); const [q, st] = PART.first(a, l, h); S.push({ l, h, m, was, trio, p, front, q, out: a.slice(), swaps: st.filter(x => x.t === 'swap').map(x => [x.a[x.sw[1]], x.a[x.sw[0]]]) }); go(l, q - 1); go(q + 1, h); })(0, a.length - 1); return S; }
  function Median({ ar }) {
    const S = median3([78, 21, 14, 97, 87, 62, 74, 85, 76, 45, 84, 22]), flat = S.flatMap((s, k) => s.h - s.l > 1 ? [[k, 0], [k, 1], [k, 2]] : [[k, 2]]), [i, ctl] = useRun(flat.length, 3000), [k, w] = flat[i], s = S[k], a = [s.was, s.front, s.out][w], sorted = a.slice().sort((x, y) => x - y), done = new Set(S.slice(0, k).map(x => x.q)); for (let j = 0; j < a.length; j++) if (!S.slice(k).some(x => j >= x.l && j <= x.h)) done.add(j); if (w === 2) { done.add(s.q); if (i === flat.length - 1) for (let j = 0; j < a.length; j++) done.add(j); }
    const part = (x, y) => x > y ? '(empty)' : join(s.out.slice(x, y + 1)), pa = (x, y) => x > y ? 'فاضي' : B(join(s.out.slice(x, y + 1)));
    const cap = w === 0 ? [`Range ${k + 1}: first ${s.trio[0]}, middle ${s.trio[1]}, last ${s.trio[2]}. The middle <b>value</b> of the three is <b>${s.p}</b>.`, `الجزء ${k + 1}: الأول ${s.trio[0]} واللي في النص ${s.trio[1]} والآخر ${s.trio[2]}. <b>القيمة</b> اللي في النص بينهم هي <b>${s.p}</b>.`]
      : w === 1 ? [`Put <b>${s.p}</b> at the front. ${s.swaps.length ? 'Exchanges: ' + s.swaps.map(x => x.join(' with ')).join(', then ') + '.' : 'No exchange is needed.'} Then the pivot moves in.`, `نحط <b>${s.p}</b> في الأول. ${s.swaps.length ? 'التبديلات: ' + s.swaps.map(x => x.join(' مع ')).join('، وبعدها ') + '.' : 'مفيش تبديلات.'} وبعدها الـ pivot يدخل مكانه.`]
      : [`Pivot <b>${s.p}</b> is final. Left: ${part(s.l, s.q - 1)}. Right: ${part(s.q + 1, s.h)}.${i === flat.length - 1 ? ' <b>All sorted.</b>' : ''}`, `الـ pivot <b>${s.p}</b> في مكانه النهائي. الشمال: ${pa(s.l, s.q - 1)}. اليمين: ${pa(s.q + 1, s.h)}.${i === flat.length - 1 ? ' <b>كله اترتب.</b>' : ''}`];
    return html`<${Frame} ar=${ar} en=${cap[0]} a=${cap[1]} bar=${html`<${RunBar} n=${flat.length} i=${i} ctl=${ctl} />`}>
      <${Tabs} sm=${true} past=${true} label="Range" list=${S.map((_, j) => j + 1)} i=${k} set=${j => ctl.go(flat.findIndex(f => f[0] === j))} />
      <div className="alv5-ar" style=${{ gridTemplateColumns: `repeat(${a.length}, minmax(0,1fr))`, gap: '2px 2px' }}>
        ${a.map((x, j) => { const inR = j >= s.l && j <= s.h; return html`<b key=${j} style=${{ fontSize: '.8rem' }} className=${done.has(j) ? (x === sorted[j] ? 'alv5-ok' : 'alv5-bad') : !inR ? 'alv5-out' : w === 0 && (j === s.l || j === s.m || j === s.h) ? (x === s.p ? 'alv5-pv' : 'alv5-sw') : w === 1 && j === s.l ? 'alv5-pv' : ''}>${x}</b>`; })}
        ${a.map((_, j) => html`<u key=${'u' + j}>${w === 0 ? (j === s.l || j === s.m || j === s.h ? '▲' : '') : j === (w === 1 ? s.l : s.q) ? 'p' : ''}</u>`)}</div>
    </${Frame}>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'al-5-tree': MTree, 'al-5-merge': MergeStep, 'al-5-order': Order, 'al-5-rec': RecTree, 'al-5-last': PartLast, 'al-5-part': PartAll, 'al-5-median': Median, 'al-5-shape': Shape, 'al-5-move': PartMove });
})();

/* ── part L6 ── */
// Analysis of Algorithms visuals, Lecture 6: the three types of decrease and conquer, insertion and selection and bubble sort step by step with their code,
// the three sorts pass by pass (slides, sheet, labs, exam answers or your own numbers; both orders, both sides), which sort is this, comparisons counted, and stability.
// Every pass and every count comes out of sort( ) below, which was checked against all the tables of the notes.
(function () {
  const { useState } = React;
  const { html, Cap, useSteps } = window.FIGKIT;
  const CSS = `
.alv6-w{ max-width:440px; margin:0 auto; color:var(--ink); display:grid; gap:8px; } .alv6-w > *{ min-width:0; }
.alv6-tabs{ display:flex; gap:4px; } .alv6-tabs button{ flex:1 1 auto; min-width:0; font:700 .78rem/1.15 var(--body); min-height:32px; padding:4px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.alv6-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; } .alv6-tabs button:disabled{ opacity:.4; cursor:default; }
.alv6-two{ display:grid; grid-template-columns:1fr 1fr; gap:6px; } .alv6-two > *{ min-width:0; }
.alv6-sel{ width:100%; min-width:0; box-sizing:border-box; min-height:34px; font:600 .82rem/1.2 var(--body); color:var(--ink); background:var(--paper); border:1.5px solid var(--line); border-radius:8px; padding:4px 6px; }
.alv6-code{ font:500 .78rem/1.42 var(--mono); font-variant-ligatures:none; background:var(--paper); border:1.5px solid var(--line); border-radius:8px; padding:4px 0; white-space:pre; overflow:hidden; }
.alv6-code > div{ padding:0 7px; border-left:4px solid transparent; min-height:1.42em; } .alv6-code > div.alv6-on{ background:color-mix(in srgb, var(--fig-k) 22%, var(--paper)); border-color:var(--fig-k); font-weight:700; }
.alv6-row{ display:grid; gap:2px; } .alv6-row > span{ min-width:0; text-align:center; font:700 .8rem/1 var(--mono); padding:5px 0; border-radius:5px; border:1.5px solid var(--line); background:var(--paper); font-variant-numeric:tabular-nums; overflow:hidden; }
.alv6-row.alv6-big > span{ font-size:.92rem; padding:9px 0; } .alv6-row > span.alv6-s{ background:color-mix(in srgb, var(--fig-k) 20%, var(--paper)); border-color:color-mix(in srgb, var(--fig-k) 45%, var(--paper)); }
.alv6-row > span.alv6-v{ background:var(--fig-s); border-color:var(--fig-s); color:#fff; } .alv6-row > span.alv6-c{ border-color:var(--pen); box-shadow:0 0 0 1px var(--pen); } .alv6-row > span.alv6-h{ border-style:dashed; border-color:var(--fig-k); background:transparent; color:transparent; }
.alv6-row.alv6-ix > span{ border:0; background:none; padding:0; font:600 .75rem/1.1 var(--mono); color:var(--graphite); } .alv6-row.alv6-ix > span.alv6-p{ color:var(--fig-k); font-weight:800; }
.alv6-hist{ display:grid; gap:3px; } .alv6-hist > div{ display:grid; grid-template-columns:20px minmax(0,1fr); gap:4px; align-items:center; } .alv6-hist > div > b{ font:700 .78rem/1 var(--body); color:var(--graphite); text-align:right; } .alv6-hist > div.alv6-now > b{ color:var(--fig-k); font-weight:800; } .alv6-hist > div.alv6-old{ opacity:.72; }
.alv6-cnt{ display:grid; grid-template-columns:repeat(3,1fr); gap:5px; } .alv6-cnt > div{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:4px 3px; text-align:center; font:600 .75rem/1.2 var(--body); color:var(--graphite); } .alv6-cnt b{ display:block; font:800 1rem/1.15 var(--body); color:var(--ink); font-variant-numeric:tabular-nums; }
.alv6-vars{ display:flex; gap:6px; flex-wrap:wrap; } .alv6-vars > span{ font:600 .8rem/1.2 var(--mono); border:1.5px solid var(--line); border-radius:7px; background:var(--paper); padding:4px 8px; } .alv6-vars > span.alv6-k{ border-color:var(--fig-k); font-weight:800; }
.alv6-n{ font:600 .78rem/1 var(--body); color:var(--graphite); font-variant-numeric:tabular-nums; }
.alv6-bars{ display:grid; gap:3px; align-items:end; height:104px; } .alv6-bars > div{ display:flex; flex-direction:column; justify-content:flex-end; min-width:0; text-align:center; font:700 .86rem/1.3 var(--mono); } .alv6-bars i{ display:block; border-radius:5px 5px 0 0; background:var(--paper); border:1.5px solid var(--graphite); border-bottom-width:3px; box-sizing:border-box; }
.alv6-bars .alv6-s i{ background:color-mix(in srgb, var(--fig-k) 30%, var(--paper)); border-color:var(--fig-k); } .alv6-bars .alv6-c i{ background:color-mix(in srgb, var(--pen) 30%, var(--paper)); border-color:var(--pen); }
.alv6-ver{ border-radius:8px; border:2px solid var(--line); background:var(--paper); padding:6px 9px; font:700 .84rem/1.3 var(--body); } .alv6-ver.alv6-ok{ border-color:var(--ok); } .alv6-ver.alv6-no{ border-color:var(--pen); }
.alv6-meter{ display:grid; grid-template-columns:86px minmax(0,1fr) 28px; gap:4px 7px; align-items:center; font:700 .78rem/1.2 var(--body); } .alv6-meter > span{ height:15px; border-radius:4px; background:var(--line); overflow:hidden; } .alv6-meter > span > i{ display:block; height:100%; border-radius:4px; background:var(--fig-s); } .alv6-meter > span > i.alv6-m2{ background:var(--graphite); } .alv6-meter > b{ text-align:right; font-variant-numeric:tabular-nums; } .alv6-meter > em{ font-style:normal; font-weight:600; font-size:.75rem; color:var(--graphite); }
.alv6-szs{ display:grid; gap:5px; } .alv6-szs > div{ display:grid; grid-template-columns:minmax(0,1fr) 34px; gap:6px; align-items:center; font:800 .84rem/1 var(--body); } .alv6-szs i{ display:block; height:16px; border-radius:4px; background:var(--fig-s); min-width:3px; } .alv6-szs .alv6-off{ opacity:.15; }
`;
  if (!document.getElementById('alv6-css')) { const s = document.createElement('style'); s.id = 'alv6-css'; s.textContent = CSS; document.head.appendChild(s); }
  const cx = (...a) => a.filter(Boolean).join(' ');
  const D = s => `<bdi dir="ltr">${s}</bdi>`;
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
  const nums = s => s.trim().split(/\s+/).map(Number);
  const Tabs = ({ list, i, set, label }) => html`<div className="alv6-tabs" role="group" aria-label=${label}>${list.map((x, j) => html`<button key=${j} aria-pressed=${String(i === j)} onClick=${() => set(j)}>${x}</button>`)}</div>`;
  const Code = ({ lines, on = [] }) => html`<div className="alv6-code">${lines.map((l, j) => html`<div key=${j} className=${on.includes(j) ? 'alv6-on' : ''}>${l}</div>`)}</div>`;
  // a row of boxes: cell(j) gives [text, class]
  const Row = ({ n, cell, cls }) => html`<div className=${cx('alv6-row', cls)} style=${{ gridTemplateColumns: `repeat(${n}, minmax(0,1fr))` }}>${Array.from({ length: n }, (_, j) => { const [t, c] = cell(j); return html`<span key=${j} className=${c || ''}>${t}</span>`; })}</div>`;
  const Index = ({ n, mark = {} }) => html`<${Row} n=${n} cls="alv6-ix" cell=${j => [mark[j] ? mark[j] : j, mark[j] ? 'alv6-p' : '']} />`;
  const Frame = ({ en, ar, showAr, bar, children }) => html`<figure className="fig"><div className="fig-stage"><div className="alv6-w" dir="ltr">${children}</div></div><${Cap} en=${en} ar=${ar} showAr=${showAr} />${bar}</figure>`;
  const StepBar = ({ n, i, ctl, word = 'Step', from = 1 }) => html`<div className="fig-bar"><span className="alv6-n">${word} ${i + from} / ${n - 1 + from}</span><span className="grow"></span>
    <button className="fig-btn" onClick=${() => ctl.go(Math.max(0, i - 1))} disabled=${i === 0} aria-label="Previous step">‹ Back</button>
    <button className="fig-btn" onClick=${() => ctl.go(Math.min(n - 1, i + 1))} disabled=${i === n - 1} aria-label="Next step">Next ›</button>
    <button className="fig-btn" onClick=${ctl.replay}>↻ Replay</button></div>`;

  /* ── section 1: the three types, as the size of what is left ── */
  const gcdSizes = (m, n) => { const o = [m]; while (n) { o.push(n); [m, n] = [n, m % n]; } return o; };
  const TY = [
    { z: [8, 7, 6, 5, 4, 3, 2, 1], en: '<b>By a constant, usually 1.</b> Insertion sort: to sort n elements, sort n - 1 first. The size goes down slowly.', ar: '<b>بمقدار ثابت، وغالبًا 1.</b> زي الـ insertion sort: عشان ترتب n رتب الأول n ناقص واحد. الحجم بيقل بالراحة.' },
    { z: [8, 4, 2, 1], en: '<b>By a constant factor, usually half.</b> Binary search: after one comparison only one half is left.', ar: '<b>بنسبة ثابتة، وغالبًا النص.</b> زي الـ binary search: بعد مقارنة واحدة بيفضل نص واحد.' },
    { z: gcdSizes(60, 25), en: "<b>Variable size.</b> Euclid's gcd(60, 25) ‡: the numbers left are 60, 25, 10, 5. Each step shrinks by a different amount. The gcd is 5.", ar: `<b>حجم متغير.</b> زي حساب ${D('gcd(60, 25)')} بطريقة Euclid ‡: كل خطوة بتصغر بمقدار مختلف، والناتج 5.` }];
  function Types({ ar }) {
    const [k, setK] = useState(0), t = TY[k], [s, ctl] = useSteps(t.z.length, 900), i = Math.min(s, t.z.length - 1);
    return html`<${Frame} showAr=${ar} en=${t.en} ar=${t.ar} bar=${html`<${StepBar} n=${t.z.length} i=${i} ctl=${ctl} />`}>
      <${Tabs} label="Type" list=${['by a constant', 'by a factor', 'variable size']} i=${k} set=${j => { setK(j); ctl.replay(); }} />
      <div className="alv6-szs">${t.z.map((z, j) => html`<div key=${j} className=${j > i ? 'alv6-off' : ''}><i style=${{ width: z / t.z[0] * 100 + '%' }}></i><span>${z}</span></div>`)}</div></${Frame}>`;
  }

  /* ── section 2: one pass of insertion sort, line by line (figure 12-8) ── */
  const FIG = nums('23 78 45 8 32 56');
  const IC = ['for i = 1 to n - 1 do', '  v = A[i]', '  j = i - 1', '  while j >= 0 and A[j] > v do', '    A[j + 1] = A[j]', '    j = j - 1', '  A[j + 1] = v'];
  function insSteps(p) {
    const a = sort('ins', FIG)[p - 1].a.map(x => x.v), v = a[p], S = []; let j = p - 1, hole = p;
    const add = (on, en, ar, x) => S.push(Object.assign({ on, a: a.slice(), hole, j, en, ar }, x));
    add([0, 1, 2], `i = ${p}. Take <b>${v}</b> out into v. Its place is now a hole. j looks at the last sorted element.`, `الـ i بقت ${p}. طلّع <b>${v}</b> في v، ومكانه بقى فاضي. والـ j على آخر عنصر مترتب.`);
    for (;;) {
      if (j < 0) { add([3], `j is -1: no elements are left. The first test stops the loop.`, `الـ j بقت ${D('-1')}: مفيش عناصر تاني، والشرط الأول وقّف الـ loop.`); break; }
      if (a[j] > v) { add([3], `Is ${a[j]} > ${v}? <b>Yes</b>.`, `هل ${a[j]} أكبر من ${v}؟ <b>أيوه</b>.`, { c: 1 }); a[j + 1] = a[j]; hole = j; j--; add([4, 5], `Shift <b>${a[hole]}</b> one place right. The hole moves left.`, `زحزح <b>${a[hole]}</b> مكان لليمين، والفاضي اتحرك شمال.`); }
      else { add([3], `Is ${a[j]} > ${v}? <b>No</b>. Stop here.`, `هل ${a[j]} أكبر من ${v}؟ <b>لأ</b>. نقف هنا.`, { c: 1 }); break; }
    }
    a[hole] = v; add([6], `Put ${v} in the hole, at j + 1 = ${j + 1}. The first ${p + 1} elements are sorted.`, `حط ${v} في الفاضي، يعني عند ${D('j + 1')}. أول ${p + 1} عناصر بقوا مترتبين.`, { done: 1 });
    return S;
  }
  const IS = [1, 2, 3, 4, 5].map(insSteps);
  function InsStep({ ar }) {
    const [k, setK] = useState(2), S = IS[k], [q, ctl] = useSteps(S.length, 1900), i = Math.min(q, S.length - 1), s = S[i], v = FIG[k + 1];
    return html`<${Frame} showAr=${ar} en=${s.en} ar=${s.ar} bar=${html`<${StepBar} n=${S.length} i=${i} ctl=${ctl} />`}>
      <${Tabs} label="Pass" list=${IS.map((_, j) => 'pass ' + (j + 1))} i=${k} set=${j => { setK(j); ctl.replay(); }} />
      <${Code} lines=${IC} on=${s.on} />
      <div className="alv6-vars"><span className="alv6-k">v = ${v}</span><span>i = ${k + 1}</span><span>j = ${s.j}</span></div>
      <div><${Row} n=${6} cls="alv6-big" cell=${j => !s.done && j === s.hole ? ['·', 'alv6-h'] : [s.a[j], s.done && j === s.hole ? 'alv6-v' : cx(j <= k + 1 && 'alv6-s', s.c && j === s.j && 'alv6-c')]} /><${Index} n=${6} mark=${s.j >= 0 && !s.done ? { [s.j]: 'j' } : {}} /></div></${Frame}>`;
  }

  /* ── section 7: one pass of selection sort: min is an index (Lab 4) ── */
  const LAB4 = nums('7 4 5 9 8 2 1');
  const SC = ['for i = 0 to n - 2', '  min = i', '  for j = i + 1 to n - 1', '    if A[j] < A[min]', '      min = j', '  if min != i', '    swap A[min] and A[i]'];
  function selSteps(p) {
    const a = sort('sel', LAB4)[p - 1].a.map(x => x.v), i = p - 1, S = []; let m = i;
    const add = (on, j, en, ar, x) => S.push(Object.assign({ on, a: a.slice(), j, m, en, ar }, x));
    add([0, 1], -1, `i = ${i}. Start with min = ${i}: for now the smallest is ${a[i]}.`, `الـ i بقت ${i}. نبدأ بـ min = ${i}، يعني الأصغر لحد دلوقتي ${a[i]}.`);
    for (let j = i + 1; j < a.length; j++) { const o = a[m], y = a[j] < o; if (y) m = j;
      add(y ? [2, 3, 4] : [2, 3], j, y ? `${a[j]} < ${o}: a new smallest. Only the <b>index</b> changes: min = ${j}.` : `${a[j]} is not smaller than ${o}. min stays ${m}.`, y ? `الـ ${a[j]} أصغر من ${o}. اللي بيتغير هو <b>المكان</b> بس: ${D('min = ' + j)}.` : `الـ ${a[j]} مش أصغر من ${o}، فالـ min زي ما هي.`); }
    const x = a[m], y = a[i]; a[m] = y; a[i] = x;
    add([5, 6], -1, `After the loop, <b>one swap</b>: ${x} with ${y}. ${x} is in its final place.`, `بعد الـ loop <b>تبديلة واحدة</b>: ${x} مع ${y}. والـ ${x} كده في مكانه النهائي.`, { done: 1 });
    return S;
  }
  const SS = [1, 2, 3, 4, 5, 6].map(selSteps);
  function SelStep({ ar }) {
    const [k, setK] = useState(0), S = SS[k], [q, ctl] = useSteps(S.length, 1900), i = Math.min(q, S.length - 1), s = S[i];
    return html`<${Frame} showAr=${ar} en=${s.en} ar=${s.ar} bar=${html`<${StepBar} n=${S.length} i=${i} ctl=${ctl} />`}>
      <${Tabs} label="Pass" list=${SS.map((_, j) => (j ? '' : 'pass ') + (j + 1))} i=${k} set=${j => { setK(j); ctl.replay(); }} />
      <${Code} lines=${SC} on=${s.on} />
      <div className="alv6-vars"><span className="alv6-k">min = ${s.m}</span><span>i = ${k}</span><span>j = ${s.j < 0 ? '-' : s.j}</span></div>
      <div><${Row} n=${7} cls="alv6-big" cell=${j => [s.a[j], s.done ? (j === k ? 'alv6-v' : j === s.m ? 'alv6-c' : j < k ? 'alv6-s' : '') : cx(j < k && 'alv6-s', j === s.m && 'alv6-v', j === s.j && j !== s.m && 'alv6-c')]} /><${Index} n=${7} mark=${s.done ? {} : { [s.m]: 'min', ...(s.j >= 0 && s.j !== s.m ? { [s.j]: 'j' } : {}) }} /></div></${Frame}>`;
  }

  /* ── section 9: bubble sort pair by pair, with or without the flag ── */
  const BD = [['14 33 27 35 10', nums('14 33 27 35 10')], ['7 6 4 3', nums('7 6 4 3')], ['5 1 4 2 8', nums('5 1 4 2 8')]];
  function bubSteps(arr, flag) {
    const a = arr.slice(), n = a.length, S = [{ a: a.slice(), h: [], hi: n, p: 0, c: 0, m: 0, f: '-', en: 'Compare each pair of <b>neighbours</b>. Swap them if they are not in order.', ar: 'قارن كل اتنين <b>جنب بعض</b>، ولو ترتيبهم غلط بدّلهم.' }]; let c = 0, m = 0;
    for (let i = 0; i < (flag ? n : n - 1); i++) { let sw = false; const lim = flag ? n - 1 : n - 1 - i;
      for (let j = 0; j < lim; j++) { const x = a[j], y = a[j + 1], g = x > y; c++; if (g) { a[j] = y; a[j + 1] = x; m++; sw = true; }
        const end = j === lim - 1, last = end && ((flag && !sw) || (!flag && i === n - 2)), hi = last ? 0 : end ? n - 1 - i : n - i;
        S.push({ a: a.slice(), h: [j, j + 1], hi, p: i + 1, c, m, f: String(sw),
          en: `${x} and ${y}: ${g ? '<b>swap</b>' : 'in order'}.` + (last ? (flag ? ' No swap in the whole pass: <b>break</b>.' : ' Sorted.') : end ? ` End of pass ${i + 1}: ${a[n - 1 - i]} is in its place.` : ''),
          ar: `الـ ${x} والـ ${y}: ${g ? '<b>بدّلهم</b>' : 'ترتيبهم صح'}.` + (last ? (flag ? ' مفيش تبديل في الـ pass كلها، يبقى <b>break</b>.' : ' كده اترتبت.') : end ? ` خلصت pass رقم ${i + 1}، والـ ${a[n - 1 - i]} وصل مكانه.` : '') }); }
      if (flag && !sw) break; }
    return S;
  }
  const BS = BD.map(d => [bubSteps(d[1], false), bubSteps(d[1], true)]);
  function BubStep({ ar }) {
    const [k, setK] = useState(0), [fl, setFl] = useState(0), S = BS[k % 3][fl], [q, ctl] = useSteps(S.length, 1500), i = Math.min(q, S.length - 1), s = S[i], n = s.a.length, top = Math.max(...s.a);
    return html`<${Frame} showAr=${ar} en=${s.en} ar=${s.ar} bar=${html`<${StepBar} n=${S.length} i=${i} ctl=${ctl} from=${0} />`}>
      <${Tabs} label="Array" list=${BD.map(d => d[0])} i=${k % 3} set=${j => { setK(j); ctl.replay(); }} />
      <${Tabs} label="Version" list=${['Lab 6 code', 'with the swapped flag']} i=${fl} set=${j => { setFl(j); ctl.replay(); }} />
      <div className="alv6-bars" style=${{ gridTemplateColumns: `repeat(${n}, minmax(0,1fr))` }}>${s.a.map((x, j) => html`<div key=${j} className=${s.h.includes(j) ? 'alv6-c' : j >= s.hi ? 'alv6-s' : ''}>${x}<i style=${{ height: Math.round(10 + x / top * 70) + 'px' }}></i></div>`)}</div>
      <div className="alv6-vars"><span className="alv6-k">pass ${s.p || '-'}</span>${fl ? html`<span>swapped = ${s.f}</span>` : null}</div>
      <div className="alv6-cnt" style=${{ gridTemplateColumns: '1fr 1fr' }}><div><b>${s.c}</b>comparisons</div><div><b>${s.m}</b>swaps</div></div></${Frame}>`;
  }

  /* ── section 11: the three sorts, pass by pass ── */
  const PRE = [
    ['Sheet 3, question 8', nums('53 86 30 99 15 76 45 64 21 92')], ['Slide, figure 12-8', nums('23 78 45 8 32 56')], ['Lab 4 (exam answer: selection)', nums('7 4 5 9 8 2 1')], ['Lab 5 (exam answer: insertion)', nums('4 3 2 10 12 1 5 6')],
    ['Older slides (exam answer: bubble)', nums('14 33 27 35 10')], ['Older slides, 8 elements', nums('14 33 27 10 35 19 42 44')], ['Lab 6, reversed', nums('7 6 4 3')], ['Sheet 3, best case', nums('1 2 3 4 5')], ['Sheet 3, worst case', nums('5 4 3 2 1')]];
  const KN = ['ins', 'sel', 'bub', 'bubf'];
  // the reader's own numbers: 2 to 10 whole numbers from 0 to 999, anything else is a separator
  const parse = s => (String(s).match(/\d{1,3}/g) || []).slice(0, 10).map(Number);
  function passCap(kind, r, k, n, o) {
    const big = o.right ? !o.desc : o.desc, W = big ? 'largest' : 'smallest', WA = big ? 'الأكبر' : 'الأصغر';
    if (!k) return kind === 'ins' ? [`Start. The ${o.right ? 'last' : 'first'} element alone is already sorted.`, `البداية. ${o.right ? 'آخر' : 'أول'} عنصر لوحده محسوب مترتب.`] : ['Start. The sorted part is empty.', 'البداية. الجزء المترتب لسه فاضي.'];
    if (kind === 'ins') return r.m ? [`Pass ${k}: insert <b>${r.v.v}</b>. It passes ${r.m} element${r.m > 1 ? 's' : ''}.`, `في pass رقم ${k}: دخّل <b>${r.v.v}</b>. عدّى على ${r.m} من العناصر.`] : [`Pass ${k}: insert <b>${r.v.v}</b>. It is already in place, so nothing moves. Write the row anyway.`, `في pass رقم ${k}: الـ <b>${r.v.v}</b> مكانه صح، فمفيش حاجة اتحركت. اكتب السطر برضه.`];
    if (kind === 'sel') return r.m ? [`Pass ${k}: the ${W} left is <b>${r.v.v}</b>. Swap it with ${r.u.v}.`, `في pass رقم ${k}: ${WA} في اللي لسه هو <b>${r.v.v}</b>. بدّله مع ${r.u.v}.`] : [`Pass ${k}: the ${W} left, <b>${r.v.v}</b>, is already in place. No swap.`, `في pass رقم ${k}: ${WA} هو <b>${r.v.v}</b> ومكانه صح. مفيش تبديل.`];
    return r.stop ? [`Pass ${k}: no swap at all, so the flag <b>stops</b> the sort.`, `في pass رقم ${k}: مفيش ولا تبديلة، فالـ flag <b>وقّف</b> الـ sort.`] : [`Pass ${k}: ${r.m} swap${r.m === 1 ? '' : 's'} of neighbours. <b>${r.v.v}</b> is now in its final place.`, `في pass رقم ${k}: عدد التبديلات بين الجيران ${r.m}. والـ <b>${r.v.v}</b> وصل مكانه النهائي.`];
  }
  function Passes({ ar }) {
    const [k, setK] = useState(0), [d, setD] = useState(0), [desc, setDesc] = useState(0), [right, setRight] = useState(0), [own, setOwn] = useState('9 4 7 1 6');
    const kind = KN[k], mine = parse(own), arr = d < PRE.length ? PRE[d][1] : mine.length > 1 ? mine : [2, 1], bub = k > 1, o = { desc: !!desc, right: !!right && !bub };
    const rows = sort(kind, arr, o), n = arr.length, [q, ctl] = useSteps(rows.length, 1700), i = Math.min(q, rows.length - 1), c = passCap(kind, rows[i], i, n, o);
    const from = Math.max(0, i - 4), shown = rows.slice(from, i + 1), upto = rows.slice(0, i + 1), re = f => x => { f(x); ctl.replay(); };
    return html`<${Frame} showAr=${ar} en=${c[0]} ar=${c[1]} bar=${html`<${StepBar} n=${rows.length} i=${i} ctl=${ctl} word="Pass" from=${0} />`}>
      <${Tabs} label="Sort" list=${['Insertion', 'Selection', 'Bubble', 'Bubble, flag']} i=${k} set=${re(setK)} />
      <select className="alv6-sel" aria-label="Numbers" value=${d} onChange=${e => re(setD)(+e.target.value)}>${PRE.map((x, j) => html`<option key=${j} value=${j}>${x[0]}</option>`)}<option value=${PRE.length}>Your own numbers</option></select>
      ${d === PRE.length ? html`<input className="alv6-sel" aria-label="Your numbers, 2 to 10" inputMode="numeric" value=${own} onChange=${e => re(setOwn)(e.target.value.slice(0, 45))} />` : null}
      <div className="alv6-two"><${Tabs} label="Order" list=${['ascending', 'desc.']} i=${desc} set=${re(setDesc)} />${bub ? html`<span className="alv6-n" style=${{ alignSelf: 'center' }}>sorted part: right</span>` : html`<${Tabs} label="Sorted part" list=${['left', 'right']} i=${right} set=${re(setRight)} />`}</div>
      <div className="alv6-hist" style=${{ minHeight: Math.min(5, rows.length) * 27 - 3 + 'px', alignContent: 'start' }}>${shown.map((r, z) => { const p = from + z; return html`<div key=${p} className=${p === i ? 'alv6-now' : 'alv6-old'}><b>${p}</b><${Row} n=${n} cell=${j => [r.a[j].v, r.hot[0] === j ? 'alv6-v' : cx(j >= r.lo && j <= r.hi && 'alv6-s', r.hot.includes(j) && 'alv6-c')]} /></div>`; })}</div>
      <div className="alv6-cnt"><div><b>${sum(upto, 'c')}</b>comparisons</div><div><b>${sum(upto, 'm')}</b>${kind === 'ins' ? 'shifts' : 'swaps'}</div><div><b>${n * (n - 1) / 2}</b>n(n-1)/2</div></div></${Frame}>`;
  }

  /* ── section 11: which sort made this row? ── */
  const WQ = [['6 3 9 1 5', 1, 'sel'], ['17 4 26 9 13 2', 3, 'ins'], ['29 10 14 37 13', 1, 'bub'], ['53 86 30 99 15 76 45 64 21 92', 4, 'sel'], ['53 86 30 99 15 76 45 64 21 92', 4, 'ins'], ['14 33 27 35 10', 2, 'bub']].map(([a, p, w]) => ({ a: nums(a), p, w: KN.indexOf(w), r: sort(w, nums(a))[p] }));
  const WHY = [
    q => { const k = q.p + 1; return [`Insertion: the first ${k} elements are sorted among themselves, and the right part is <b>untouched</b>.`, `دي insertion: أول ${k} عناصر مترتبين بينهم، والجزء اليمين <b>زي ما هو</b>.`]; },
    q => [`Selection: the ${q.p > 1 ? q.p + ' smallest are' : 'smallest is'} in front, and elements jumped by <b>far swaps</b>.`, `دي selection: ${q.p > 1 ? 'أصغر ' + q.p + ' عناصر' : 'الأصغر'} في الأول، والعناصر نطت بـ <b>تبديل بعيد</b>.`],
    q => [`Bubble: the ${q.p > 1 ? q.p + ' largest are' : 'largest is'} at the <b>end</b>.`, `دي bubble: ${q.p > 1 ? 'أكبر ' + q.p + ' عناصر' : 'الأكبر'} وصل <b>الآخر</b>.`]];
  function Which({ ar }) {
    const [q, setQ] = useState(0), [a, setA] = useState({}), w = WQ[q], n = w.a.length, p = a[q], done = p != null, y = WHY[w.w](w), good = Object.keys(a).filter(j => a[j] === WQ[j].w).length;
    const cap = done ? [(p === w.w ? 'Right. ' : 'No. ') + y[0], (p === w.w ? 'صح. ' : 'لأ. ') + y[1]] : ['Ascending order. Look at the two ends: which end is sorted, and what is still untouched?', 'الترتيب تصاعدي. بص على الطرفين: أنهي ناحية مترتبة، وإيه اللي لسه زي ما هو؟'];
    return html`<${Frame} showAr=${ar} en=${cap[0]} ar=${cap[1]} bar=${html`<div className="fig-bar"><span className="alv6-n">${q + 1} / ${WQ.length}, right ${good}</span><span className="grow"></span><button className="fig-btn" aria-label="Previous step" disabled=${q === 0} onClick=${() => setQ(q - 1)}>‹ Back</button><button className="fig-btn" aria-label="Next step" disabled=${q === WQ.length - 1} onClick=${() => setQ(q + 1)}>Next ›</button><button className="fig-btn" onClick=${() => { setA({}); setQ(0); }}>↻ Reset</button></div>`}>
      <span className="alv6-n">Start</span><${Row} n=${n} cell=${j => [w.a[j], '']} />
      <span className="alv6-n">After pass ${w.p}</span><${Row} n=${n} cell=${j => [w.r.a[j].v, done && j >= w.r.lo && j <= w.r.hi ? 'alv6-s' : '']} />
      <${Tabs} label="Your answer" list=${['Insertion', 'Selection', 'Bubble']} i=${done ? p : -1} set=${j => { if (!done) setA(Object.assign({}, a, { [q]: j })); }} />
      ${done ? html`<div className=${cx('alv6-ver', p === w.w ? 'alv6-ok' : 'alv6-no')}>${p === w.w ? '✓' : '✗'} ${['Insertion', 'Selection', 'Bubble'][w.w]} sort</div>` : null}</${Frame}>`;
  }

  /* ── section 15: count the work on four kinds of arrays ── */
  const CO = ['sorted', 'nearly', 'random', 'reversed'], RND = nums('53 86 30 99 15 76 45 64 21 92');
  const makeArr = k => { const s = RND.slice().sort((x, y) => x - y); if (k === 0) return s; if (k === 1) { [s[3], s[4]] = [s[4], s[3]]; return s; } return k === 2 ? RND : s.reverse(); };
  const CT = CO.map((_, k) => KN.map(w => { const r = sort(w, makeArr(k)); return [sum(r, 'c'), sum(r, 'm'), r.length - 1]; }));
  const CTOP = Math.max(...CT.flat().map(x => x[0]));
  function Count({ ar }) {
    const [k, setK] = useState(1), t = CT[k];
    const cap = [
      [`Already sorted: insertion needs only n - 1 = <b>${t[0][0]}</b> comparisons, and the flag stops bubble after 1 pass. Selection still makes <b>${t[1][0]}</b>.`, `مترتبة أصلًا: الـ insertion عملت <b>${t[0][0]}</b> مقارنات بس، والـ flag وقّف الـ bubble بعد pass واحدة. والـ selection برضه <b>${t[1][0]}</b>.`],
      [`Two neighbours exchanged: insertion needs <b>${t[0][0]}</b> comparisons. This is why it is the answer for a <b>nearly sorted</b> array.`, `اتنين جيران بس متبدلين: الـ insertion عملت <b>${t[0][0]}</b> مقارنات. عشان كده هي إجابة الـ array <b>شبه المترتبة</b>.`],
      [`The numbers of Sheet 3. Selection makes the <b>fewest swaps</b> (${t[1][1]}) but always all the comparisons.`, `أرقام Sheet 3. الـ selection <b>أقل تبديلات</b> (${t[1][1]})، بس بتعمل كل المقارنات دايمًا.`],
      [`Reversed: insertion and the Lab 6 bubble reach n(n-1)/2 = <b>${t[0][0]}</b>. The slides' flag code compares all n - 1 pairs in every pass, so it makes more.`, `معكوسة: الـ insertion والـ bubble بتاعة Lab 6 وصلوا للحد الأقصى <b>${t[0][0]}</b>. وكود الـ flag في السلايدز بيقارن كل الأزواج في كل pass، فبيعمل أكتر.`]][k];
    return html`<${Frame} showAr=${ar} en=${cap[0]} ar=${cap[1]}><${Tabs} label="The array is" list=${CO} i=${k} set=${setK} /><${Row} n=${10} cell=${j => [makeArr(k)[j], '']} />
      <div className="alv6-meter">${['Insertion', 'Selection', 'Bubble', 'Bubble+flag'].map((x, j) => html`<${React.Fragment} key=${j}><div>${x}</div><span><i style=${{ width: t[j][0] / CTOP * 100 + '%' }}></i></span><b>${t[j][0]}</b><em>${j ? 'swaps' : 'shifts'}</em><span><i className="alv6-m2" style=${{ width: t[j][1] / CTOP * 100 + '%' }}></i></span><b>${t[j][1]}</b></${React.Fragment}>`)}</div>
      <span className="alv6-n">Upper bar: comparisons, n = 10</span></${Frame}>`;
  }

  /* ── section 8: stable or not? ── */
  const T2 = s => s.split(' ').map(x => ({ v: +x[0], t: x.slice(1) }));
  const SD = [['5a 5b 2', T2('5a 5b 2')], ['3A 2B 3C 1D', T2('3A 2B 3C 1D')]], SK = ['ins', 'sel', 'bub', 'inse'];
  // stable = in the result, equal keys keep the order they had at the start
  const isStable = (s, e) => e.every((x, j) => !j || e[j - 1].v !== x.v || s.indexOf(e[j - 1]) < s.indexOf(x));
  function Stable({ ar }) {
    const [k, setK] = useState(1), [d, setD] = useState(0), st = SD[d][1], rows = sort(SK[k], st), e = rows[rows.length - 1].a, ok = isStable(st, e), n = st.length;
    const cap = [
      ['The test is A[j] <b>&gt;</b> v, so v never passes an equal element.', 'الشرط هو <b>أكبر من</b> بس، فالعنصر عمره ما بيعدي على واحد مساوي له.'],
      ['A <b>far swap</b> can throw an element over its equal ‡.', 'التبديل <b>البعيد</b> ممكن ينقل عنصر من فوق اللي مساوي له ‡.'],
      ['Equal neighbours are not swapped ‡.', 'الجيران المتساويين مش بيتبدلوا ‡.'],
      ['One sign changed, from &gt; to &gt;=: now v passes its equals and the order is lost.', 'علامة واحدة اتغيرت وبقت <b>أكبر من أو يساوي</b>: العنصر بقى بيعدي على المساوي له، والترتيب ضاع.']][k];
    return html`<${Frame} showAr=${ar} en=${cap[0]} ar=${cap[1]}><${Tabs} label="Sort" list=${['Insertion', 'Selection', 'Bubble', 'Ins. with >=']} i=${k} set=${setK} /><${Tabs} label="Data" list=${SD.map(x => x[0])} i=${d} set=${setD} />
      <div className="alv6-hist">${rows.map((r, p) => html`<div key=${p} className=${p === rows.length - 1 ? 'alv6-now' : ''}><b>${p}</b><${Row} n=${n} cell=${j => [r.a[j].v + r.a[j].t, r.a[j].v === st[0].v ? (r.a[j] === st[0] ? 'alv6-v' : 'alv6-s') : '']} /></div>`)}</div>
      <div className=${cx('alv6-ver', ok ? 'alv6-ok' : 'alv6-no')}>${ok ? '✓ Equal keys kept their order: stable' : '✗ Equal keys changed order: not stable'}</div></${Frame}>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'al-6-types': Types, 'al-6-insert': InsStep, 'al-6-select': SelStep, 'al-6-bubble': BubStep, 'al-6-passes': Passes, 'al-6-which': Which, 'al-6-count': Count, 'al-6-stable': Stable });
})();

/* ── part L7 ── */
// Analysis of Algorithms visuals, Lecture 7 (greedy, travelling salesman, Huffman): DP against greedy on the slide's state graph, the six routes, penalties by tapping,
// the reduced matrix step by step, nearest city against the optimum, fixed against variable size, a prefix code decoder, the Huffman tree builder, and a tree for your own frequencies.
// Every number on the screen is computed here from the tables and frequencies of the lecture.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar } = window.FIGKIT;
  /* ── the computing part: Huffman, the reduced matrix, all routes, nearest city, DP on the state graph (nothing is typed in) ── */
  const INF = Infinity, txt = v => v === INF ? '∞' : String(v);
  // Huffman as on the slides: smaller on the left; on a tie the merged tree comes first
  function huff(freq) {
    const ord = (a, b) => a.f - b.f || (a.l ? 0 : 1) - (b.l ? 0 : 1) || a.t - b.t;
    let q = Object.keys(freq).map((k, i) => ({ id: k, f: freq[k], t: i })).sort(ord), t = 100;
    const letters = Object.keys(freq), queues = [q], merges = [];
    while (q.length > 1) { const [l, r, ...rest] = q, p = { id: 'm' + merges.length, f: l.f + r.f, l, r, t: t++ }; merges.push({ l, r, p }); q = [...rest, p].sort(ord); queues.push(q); }
    const codes = {}, walk = (n, c) => { if (n.l) { walk(n.l, c + '0'); walk(n.r, c + '1'); } else codes[n.id] = c || '0'; }; walk(q[0], '');
    const n = letters.reduce((s, k) => s + freq[k], 0); let bits = 1; while (2 ** bits < letters.length) bits++;
    return { letters, queues, merges, root: q[0], codes, n, bits, fixed: n * bits, size: letters.reduce((s, k) => s + freq[k] * codes[k].length, 0) };
  }
  const leaves = n => n.l ? leaves(n.l) + leaves(n.r) : n.id;
  // the reduced matrix: one entry per thing you write on paper
  function reduce(D) {
    const names = D.map((_, i) => i);
    let R = names.map((_, i) => i), C = R.slice(), M = D.map(r => r.slice()), cut = 0, round = 1; const parts = [], out = [];
    const min = a => a.length ? Math.min(...a) : INF, snap = (k, o) => out.push(Object.assign({ k, round, R: R.slice(), C: C.slice(), M: M.map(r => r.slice()), parts: parts.slice(), cut }, o));
    const next = i => { const p = parts.find(x => x[0] === i); return p ? p[1] : null; };
    snap('table', {});
    while (R.length > 2) {
      const rm = R.map(i => min(C.map(j => M[i][j]))); if (rm.some(v => v > 0)) { R.forEach((i, a) => C.forEach(j => { M[i][j] -= rm[a]; })); cut += rm.reduce((a, b) => a + b, 0); snap('row', { min: rm }); }
      const cm = C.map(j => min(R.map(i => M[i][j]))); if (cm.some(v => v > 0)) { C.forEach((j, b) => R.forEach(i => { M[i][j] -= cm[b]; })); cut += cm.reduce((a, b) => a + b, 0); snap('col', { min: cm }); }
      const pen = []; R.forEach(i => C.forEach(j => { if (M[i][j] === 0) { const r = min(C.filter(x => x !== j).map(x => M[i][x])), c = min(R.filter(x => x !== i).map(x => M[x][j])); pen.push({ i, j, r, c, p: r + c }); } }));
      const big = Math.max(...pen.map(z => z.p)), best = pen.find(z => z.p === big); snap('pen', { pen, big, best, ties: pen.filter(z => z.p === big) });
      parts.push([best.i, best.j]); R = R.filter(i => i !== best.i); C = C.filter(j => j !== best.j);
      let shut = null; if (R.length > 2 || parts.length === 1) { let e = best.j, s = best.i; while (next(e) != null) e = next(e); for (let p; (p = parts.find(x => x[1] === s));) s = p[0]; if (R.includes(e) && C.includes(s)) { M[e][s] = INF; shut = [e, s]; } }
      snap('pick', { best, shut }); round++;
    }
    // two rows left: only one way to join everything in a single circle
    const tour1 = p => { let c = 0, n = 0; do { const x = p.find(q => q[0] === c); if (!x) return false; c = x[1]; n++; } while (c && n < 99); return n === names.length; };
    const opt = [[[R[0], C[0]], [R[1], C[1]]], [[R[0], C[1]], [R[1], C[0]]]].filter(o => o.every(([i, j]) => D[i][j] < INF) && tour1(parts.concat(o)))[0];
    opt.sort((a, b) => C.filter(j => M[a[0]][j] < INF).length - C.filter(j => M[b[0]][j] < INF).length);
    opt.forEach(([i, j]) => { cut += M[i][j]; }); parts.push(...opt); snap('last', { opt });
    const tour = [0]; while (tour.length <= names.length) tour.push(next(tour[tour.length - 1]));
    snap('tour', { tour, legs: tour.slice(1).map((c, k) => D[tour[k]][c]), len: tour.slice(1).reduce((s, c, k) => s + D[tour[k]][c], 0) });
    return out;
  }
  const lenOf = (D, t) => t.slice(1).reduce((s, c, k) => s + D[t[k]][c], 0);
  const perms = a => a.length < 2 ? [a] : a.flatMap((x, i) => perms([...a.slice(0, i), ...a.slice(i + 1)]).map(p => [x, ...p]));
  const routes = D => perms(D.map((_, i) => i).slice(1)).map(p => { const t = [0, ...p, 0]; return { t, len: lenOf(D, t) }; });
  const nearest = (D, s) => { const t = [s]; while (t.length < D.length) { const c = t[t.length - 1]; let b = -1; D.forEach((_, j) => { if (!t.includes(j) && (b < 0 || D[c][j] < D[c][b])) b = j; }); t.push(b); } t.push(s); return t; };
  const KM = [[INF, 7, 6, 8, 4], [7, INF, 8, 5, 6], [6, 8, INF, 9, 7], [8, 5, 9, INF, 8], [4, 6, 7, 8, INF]];
  const FOUR = [[INF, 2, 5, 1], [9, INF, 8, 4], [5, 8, INF, 7], [1, 4, 7, INF]];
  const PRAC = [[INF, 11, 7, 5], [14, INF, 12, 5], [4, 3, INF, 13], [8, 6, 12, INF]];
  const NM = ['A', 'B', 'C', 'D', 'E'];
  const F6 = { A: 10, B: 20, C: 30, D: 40, E: 50, F: 60 }, F8 = { A: 180, B: 191, C: 5, D: 15, E: 226, F: 16, G: 10, H: 2 }, F5 = { A: 180, B: 191, C: 5, D: 15, E: 226 };
  /* ── drawings used again and again: the code tree, the city map, the matrix ── */
  const LR = s => `<bdi dir="ltr">${s}</bdi>`, go = (i, j) => NM[i] + ' → ' + NM[j], goB = p => LR('<b>' + go(p[0], p[1]) + '</b>');
  const DRAW = `
.alv7-svg{ display:block; width:100%; height:auto; margin:0 auto; font-family:var(--body); direction:ltr; }
.alv7-mx{ display:grid; gap:3px; direction:ltr; font:600 15px/1.1 var(--mono); }
.alv7-mx > *{ min-width:0; min-height:27px; margin:0; padding:0; display:flex; align-items:center; justify-content:center; gap:1px; border:1.5px solid transparent; border-radius:6px; background:var(--paper); color:var(--ink); font:inherit; }
.alv7-mx > .alv7-hd{ background:none; font-family:var(--body); font-weight:800; }
.alv7-mx > .alv7-z{ border-color:var(--fig-k, var(--k-algo)); font-weight:800; }
.alv7-mx > .alv7-best{ background:var(--fig-s, var(--s-algo)); border-color:var(--fig-s, var(--s-algo)); color:#fff; font-weight:800; }
.alv7-mx > .alv7-dim{ opacity:.45; } .alv7-mx > .alv7-shut{ border:1.5px dashed var(--graphite); }
.alv7-mx > .alv7-hot{ box-shadow:inset 0 0 0 2px var(--fig-k, var(--k-algo)); } .alv7-mx > .alv7-sub{ background:none; color:var(--pen); font-size:14px; font-weight:700; }
.alv7-mx small{ font:700 12px/1 var(--mono); } .alv7-mx > button{ cursor:pointer; }
`;
  // the code tree. Leaves keep the place they have in the finished tree, so the tree grows without jumping. upto = merges done
  function Tree({ h, upto = 99, cur = -1, bits = true, step, path }) {
    const pos = {}, order = [], deep = {}; let md = 0;
    const lay = (n, d) => { deep[n.id] = d; md = Math.max(md, d); if (n.l) { lay(n.l, d + 1); lay(n.r, d + 1); pos[n.id] = (pos[n.l.id] + pos[n.r.id]) / 2; } else { pos[n.id] = order.length; order.push(n); } }; lay(h.root, 0);
    const W = 308, slot = W / order.length, st = step || (md > 4 ? 37 : 42), X = id => slot * (pos[id] + .5), Y = id => 14 + st * deep[id], Ht = 14 + st * md + 32, done = h.merges.slice(0, upto);
    const on = (n, side) => path && path.startsWith(n.code + side);
    const tag = (n, c) => { n.code = c; if (n.l) { tag(n.l, c + '0'); tag(n.r, c + '1'); } }; tag(h.root, '');
    return html`<svg className="alv7-svg" viewBox=${`0 0 ${W} ${Ht}`} role="img" aria-label=${'Code tree of ' + h.letters.join(', ')}>
      ${done.map((m, k) => [[m.l, '0'], [m.r, '1']].map(([n, b]) => { const x1 = X(m.p.id), y1 = Y(m.p.id) + 11, x2 = X(n.id), y2 = Y(n.id) - 12, hot = on(m.p, b) || k === cur; return html`<g key=${m.p.id + b}><path d=${`M${x1} ${y1}L${x2} ${y2}`} fill="none" stroke=${hot ? 'var(--fig-k, var(--k-algo))' : 'var(--graphite)'} strokeWidth=${hot ? 3 : 1.6} />${bits && html`<text x=${(x1 + x2) / 2 + (b === '0' ? -7 : 7)} y=${(y1 + y2) / 2 + 5} textAnchor="middle" fontSize="14" fontWeight="800" style=${{ fill: 'var(--fig-k, var(--k-algo))' }}>${b}</text>`}</g>`; }))}
      ${done.map((m, k) => html`<g key=${m.p.id}><rect x=${X(m.p.id) - 18} y=${Y(m.p.id) - 12} width="36" height="23" rx="11.5" fill=${k === cur ? 'var(--fig-s, var(--s-algo))' : 'var(--paper)'} stroke="var(--fig-k, var(--k-algo))" strokeWidth="1.8" /><text x=${X(m.p.id)} y=${Y(m.p.id) + 5} textAnchor="middle" fontSize="14" fontWeight="700" style=${{ fill: k === cur ? '#fff' : 'var(--ink)' }}>${m.p.f || ''}</text></g>`)}
      ${order.map(n => html`<g key=${n.id}><rect x=${X(n.id) - 15} y=${Y(n.id) - 12} width="30" height="23" rx="5" fill="var(--paper)" stroke=${path && path === n.code ? 'var(--fig-k, var(--k-algo))' : 'var(--ink)'} strokeWidth=${path && path === n.code ? 3 : 1.6} /><text x=${X(n.id)} y=${Y(n.id) + 5} textAnchor="middle" fontSize="15" fontWeight="800" style=${{ fill: 'var(--ink)' }}>${n.id}</text>${n.f ? html`<text x=${X(n.id)} y=${Y(n.id) + 26} textAnchor="middle" fontSize="14" fontWeight="600" style=${{ fill: 'var(--graphite)' }}>${n.f}</text>` : null}</g>`)}
    </svg>`;
  }
  // a code tree given by its codes only (no frequencies)
  function codeTree(codes) {
    let k = 0; const merges = [], mk = p => { const f = Object.keys(codes).find(x => codes[x] === p); if (f) return { id: f }; const n = { id: 'n' + k++, l: mk(p + '0'), r: mk(p + '1') }; merges.push({ l: n.l, r: n.r, p: n }); return n; };
    return { root: mk(''), merges, letters: Object.keys(codes), codes };
  }
  // cities on a circle; parts = [[from, to], ...] drawn as arrows with their distance
  function CityMap({ D, parts = [], hot = -1, H = 176, start = -1 }) {
    const n = D.length, W = 300, cx = 150, cy = H / 2 + 2, P = D.map((_, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / n; return [cx + 116 * Math.cos(a), cy + (H / 2 - 18) * Math.sin(a)]; });
    return html`<svg className="alv7-svg" viewBox=${`0 0 ${W} ${H}`} role="img" aria-label=${'Map: ' + (parts.map(p => go(p[0], p[1])).join(', ') || 'no part chosen yet')}>
      ${D.map((_, i) => D.map((_, j) => i < j ? html`<path key=${i + '-' + j} d=${`M${P[i]}L${P[j]}`} stroke="var(--line)" strokeWidth="1.3" />` : null))}
      ${parts.map(([i, j], k) => { const [a, b] = [P[i], P[j]], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), u = [dx / L, dy / L], e = [b[0] - u[0] * 17, b[1] - u[1] * 17], c = k === hot ? 'var(--pen)' : 'var(--fig-k, var(--k-algo))', q = [a[0] + dx * .42, a[1] + dy * .42];
        return html`<g key=${k}><path d=${`M${a}L${e}`} stroke=${c} strokeWidth="3.2" /><path d=${`M${e}L${[e[0] - u[0] * 11 - u[1] * 6, e[1] - u[1] * 11 + u[0] * 6]}L${[e[0] - u[0] * 11 + u[1] * 6, e[1] - u[1] * 11 - u[0] * 6]}Z`} fill=${c} />
          <rect x=${q[0] - 12} y=${q[1] - 11} width="24" height="21" rx="5" fill="var(--paper)" stroke=${c} strokeWidth="1.4" /><text x=${q[0]} y=${q[1] + 5} textAnchor="middle" fontSize="15" fontWeight="700" style=${{ fill: 'var(--ink)' }}>${D[i][j]}</text></g>`; })}
      ${P.map((p, i) => html`<g key=${i}><circle cx=${p[0]} cy=${p[1]} r="14" fill=${i === start ? 'var(--fig-s, var(--s-algo))' : 'var(--paper)'} stroke="var(--ink)" strokeWidth="2" /><text x=${p[0]} y=${p[1] + 5.5} textAnchor="middle" fontSize="16" fontWeight="800" style=${{ fill: i === start ? '#fff' : 'var(--ink)' }}>${NM[i]}</text></g>`)}
    </svg>`;
  }
  // the matrix: cell(i, j) gives { t, c, on }; side(i) and foot(j) are the red numbers you subtract
  function Mx({ R, C, cell, side, foot, label = 'Distance matrix' }) {
    return html`<div className="alv7-mx" role="group" aria-label=${label} style=${{ gridTemplateColumns: `24px repeat(${C.length}, minmax(0,1fr))${side ? ' 44px' : ''}` }}>
      <span className="alv7-hd"></span>${C.map(j => html`<span key=${'c' + j} className="alv7-hd">${NM[j]}</span>`)}${side && html`<span className="alv7-hd"></span>`}
      ${R.map(i => [html`<span key=${'r' + i} className="alv7-hd">${NM[i]}</span>`, ...C.map(j => { const c = cell(i, j), cls = (c.c || '').split(' ').filter(Boolean).map(x => 'alv7-' + x).join(' ');
        return c.on ? html`<button key=${i + '-' + j} type="button" className=${cls} aria-label=${NM[i] + ' to ' + NM[j]} aria-pressed=${String(!!c.p)} onClick=${c.on}>${c.t}</button>` : html`<span key=${i + '-' + j} className=${cls}>${c.t}</span>`; }), side ? html`<span key=${'s' + i} className="alv7-sub">${side(i)}</span>` : null])}
      ${foot && [html`<span key="f" className="alv7-hd"></span>`, ...C.map(j => html`<span key=${'f' + j} className="alv7-sub">${foot(j)}</span>`), side ? html`<span key="fs" className="alv7-hd"></span>` : null]}</div>`;
  }
  // one moment of the reduced matrix as a picture (used by the stepper and by the book's pages)
  function Snap({ s }) {
    const b = s.best;
    return html`<${Mx} R=${s.R} C=${s.C} side=${s.k === 'row' ? i => '-' + s.min[s.R.indexOf(i)] : null} foot=${s.k === 'col' ? j => '-' + s.min[s.C.indexOf(j)] : null}
      cell=${(i, j) => { const v = s.M[i][j], z = s.pen && s.pen.find(q => q.i === i && q.j === j), last = s.opt && s.opt.some(p => p[0] === i && p[1] === j);
        return { t: z ? html`<span>0<small>(${txt(z.p)})</small></span>` : txt(v), c: (s.k === 'pen' && b.i === i && b.j === j) || last ? 'best' : v === INF ? 'dim' + (s.shut && s.shut[0] === i && s.shut[1] === j ? ' shut' : '') : v === 0 && s.k !== 'table' ? 'z' : '' }; }} />`;
  }
  // what to say at each moment
  function tell(s, D) {
    const nz = (ids) => ids.map((i, a) => [NM[i], s.min[a]]).filter(x => x[1] > 0), all = s.min && s.min.every(v => v > 0);
    if (s.k === 'table') return ['The distances. Row = from, column = to. ∞ means not allowed.', 'المسافات. الصف هو <b>من</b> والعمود هو <b>إلى</b>. وعلامة ∞ معناها ممنوع.'];
    if (s.k === 'row') return all ? [`<b>Row minimization.</b> The smallest number of each row is subtracted: ${s.min.join(', ')}.`, `خطوة <b>الصفوف</b>: طرحنا من كل صف أصغر رقم فيه: ${LR(s.min.join(', '))}.`] : [`<b>Round ${s.round}, rows.</b> ${nz(s.R).map(x => `Row ${x[0]} had no zero: subtract ${x[1]}`).join('. ')}.`, `الدورة ${s.round}، الصفوف: ${nz(s.R).map(x => `صف ${x[0]} مكنش فيه صفر، طرحنا ${x[1]}`).join('، و')}.`];
    if (s.k === 'col') return [`<b>${s.round > 1 ? `Round ${s.round}, columns` : 'Column minimization'}.</b> ${nz(s.C).map(x => `Column ${x[0]} had no zero: subtract ${x[1]}`).join('. ')}. The others stay.`, `${s.round > 1 ? `الدورة ${s.round}، الأعمدة` : 'خطوة <b>الأعمدة</b>'}: ${nz(s.C).map(x => `عمود ${x[0]} مكنش فيه صفر، طرحنا ${x[1]}`).join('، و')}. والباقي زي ما هو.`];
    if (s.k === 'pen') { const b = s.best, tie = s.ties.length > 1; return [`<b>Penalties.</b> The greatest is ${txt(s.big)}${tie ? ` (${s.ties.map(z => NM[z.i] + '-' + NM[z.j]).join(' and ')}: take the first)` : ''}. ${NM[b.i]}-${NM[b.j]}: row ${txt(b.r)} + column ${txt(b.c)}. <b>Go ${NM[b.i]} to ${NM[b.j]}.</b>`, `حسبنا <b>الـ penalties</b>. الأكبر ${txt(s.big)}${tie ? ` ومتكررة في ${s.ties.map(z => LR(NM[z.i] + '-' + NM[z.j])).join(' و ')}، ناخد الأولى` : ''}. الصف ${txt(b.r)} والعمود ${txt(b.c)}. نختار ${goB([b.i, b.j])}.`]; }
    if (s.k === 'pick') { const b = s.best; return [`<b>Remove row ${NM[b.i]} and column ${NM[b.j]}.</b> ${s.shut ? `Put ∞ in ${NM[s.shut[0]]} to ${NM[s.shut[1]]}: no going back yet.` : 'The way back is already gone.'}`, `شلنا <b>صف ${NM[b.i]} وعمود ${NM[b.j]}</b>. ${s.shut ? `وحطينا ∞ في ${LR(go(s.shut[0], s.shut[1]))} عشان ميرجعش دلوقتي.` : 'والطريق العكسي اتشال أصلا.'}`]; }
    if (s.k === 'last') return [`<b>Two rows left, one way to finish:</b> ${s.opt.map(p => `${NM[p[0]]} to ${NM[p[1]]}`).join(' and ')}.`, `فاضل صفين، وفيه طريقة واحدة تكمل اللفة: ${s.opt.map(goB).join(' و ')}.`];
    return [`<b>${s.tour.map(c => NM[c]).join(' → ')}</b><br>${s.legs.join(' + ')} = <b>${s.len}</b>, from the original table. Everything subtracted: ${s.cut} too ‡`, `المسافات من <b>الجدول الأصلي</b>:<br>${LR(s.tour.map(c => NM[c]).join(' → '))}<br>${LR(s.legs.join(' + ') + ' = <b>' + s.len + '</b>')}<br>ومجموع كل اللي طرحناه برضه ${s.cut} ‡`];
  }

  const CSS = DRAW + `
.alv7-ch{ display:grid; gap:6px; margin:0 0 9px; direction:ltr; }
.alv7-ch button{ min-width:0; min-height:36px; padding:3px 2px; font:700 .86rem/1.1 var(--body); border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.alv7-ch button[aria-pressed="true"]{ background:var(--fig-s, var(--s-algo)); border-color:transparent; color:#fff; } .alv7-ch button:disabled{ opacity:.45; cursor:default; }
.alv7-w{ max-width:420px; margin:0 auto; }
.alv7-line{ display:flex; flex-wrap:wrap; gap:5px; align-items:center; justify-content:center; margin:8px 0 0; min-height:30px; direction:ltr; font:700 14px/1.2 var(--mono); color:var(--ink); }
.alv7-line > span{ border:1.5px solid var(--line); border-radius:7px; padding:4px 6px; background:var(--paper); white-space:nowrap; } .alv7-line > .alv7-nu{ border-color:var(--fig-k, var(--k-algo)); } .alv7-line > .alv7-up{ background:var(--fig-s, var(--s-algo)); border-color:transparent; color:#fff; } .alv7-line > .alv7-gone{ opacity:.5; }
.alv7-q{ margin:0 0 8px; min-height:62px; align-content:flex-start; }
.alv7-rg{ display:grid; grid-template-columns:minmax(0,1fr) auto; gap:8px; align-items:center; margin:6px 0 0; font:600 .86rem/1.25 var(--body); color:var(--ink); direction:ltr; } .alv7-rg input{ width:100%; min-height:28px; margin:0; accent-color:var(--fig-s, var(--s-algo)); }
.alv7-bar{ margin:0 0 9px; direction:ltr; font:600 .86rem/1.3 var(--body); color:var(--ink); } .alv7-bar > div{ display:flex; justify-content:space-between; } .alv7-bar > i{ display:block; height:20px; margin-top:3px; border-radius:5px; background:var(--fig-s, var(--s-algo)); transition:width .25s; } .alv7-bar.alv7-old > i{ background:var(--graphite); }
.alv7-fq{ display:grid; grid-template-columns:repeat(5, minmax(0,1fr)); gap:5px; direction:ltr; margin:0 0 8px; text-align:center; font:700 14px/1.2 var(--mono); color:var(--ink); } .alv7-fq > div{ display:grid; grid-template-columns:1fr 1fr; gap:3px; } .alv7-fq > div > span{ grid-column:1 / -1; }
.alv7-fq button{ min-width:0; min-height:32px; padding:0; border:1.5px solid var(--line); border-radius:7px; background:var(--paper); color:var(--ink); font:800 16px/1 var(--body); cursor:pointer; }
`;
  if (!document.getElementById('alv7-css')) { const s = document.createElement('style'); s.id = 'alv7-css'; s.textContent = CSS; document.head.appendChild(s); }
  const Chips = ({ items, on, pick, cols }) => html`<div className="alv7-ch" style=${{ gridTemplateColumns: `repeat(${cols || items.length}, minmax(0,1fr))` }}>${items.map((s, j) => html`<button key=${s} type="button" aria-pressed=${String(on === j)} onClick=${() => pick(j)}>${s}</button>`)}</div>`;
  const Frame = ({ children, en, a, ar, bar }) => html`<figure className="fig"><div className="fig-stage"><div className="alv7-w">${children}</div></div><${Cap} en=${en} ar=${a} showAr=${ar} />${bar}</figure>`;
  const nf = n => n.toLocaleString('en-US');

  /* ── section 1: the slide's state graph. DP walks everything and reads what it has saved; greedy takes one arrow a step ── */
  const G = { 1: [2, 5, 8], 2: [3, 6], 5: [3, 6], 8: [6, 9], 3: [4, 7], 6: [4, 7, 0], 9: [0], 4: [], 7: [], 0: [] };
  const AT = { 1: [22, 84], 2: [104, 26], 5: [104, 84], 8: [104, 142], 3: [190, 26], 6: [190, 84], 9: [190, 142], 4: [276, 26], 7: [276, 84], 0: [276, 142] };
  const calls = n => 1 + G[n].reduce((s, m) => s + calls(m), 0);
  const DPS = (() => { const seen = [], out = [{ way: [1], saved: [], en: 'Start at state 1. DP will try <b>every</b> arrow and save each answer in a table.', ar: 'بنبدأ من الحالة 1. الـ DP هتجرب <b>كل</b> الأسهم وتحفظ كل إجابة في جدول.' }];
    G[1].forEach(a => G[a].forEach(b => { const old = seen.includes(b); if (!old) seen.push(b); G[b].forEach(e => { if (!seen.includes(e)) seen.push(e); }); out.push({ way: [1, a, b], old, saved: seen.slice(), ends: old ? [] : G[b],
      en: old ? `Try ${a}, then ${b}: <b>COMPUTED</b> before. Read it from the table, do not repeat it.` : `Try ${a}, then ${b}: it leads to ${G[b].join(', ')}. Solve it <b>once</b> and save it.`,
      ar: old ? `جرّب ${a} وبعدها ${b}: دي <b>COMPUTED</b> قبل كده. اقراها من الجدول ومتعيدش الحساب.` : `جرّب ${a} وبعدها ${b}: بتوصل لـ ${LR(G[b].join(', '))}. حلها <b>مرة واحدة</b> واحفظها.` }); }));
    const all = Object.keys(G).length; out.push({ way: [], saved: Object.keys(G).map(Number), en: `Done: ${all} states, each solved once. Without the table the same search needs ${calls(1)} calls ‡`, ar: `خلصنا: ${all} حالات وكل واحدة اتحلت مرة. من غير الجدول نفس البحث محتاج ${calls(1)} استدعاء ‡` }); return out; })();
  const GRD = [1, 2, 6, 0].map((n, k, p) => ({ way: p.slice(0, k + 1), saved: [], en: k === 0 ? 'Greedy starts at 1 and takes <b>one</b> choice a step.' : `"I am sure it is ${n}." No other arrow is tried` + (k === 3 ? '. The path is <b>{1, 2, 6, 0}</b>, one of the optimal solutions here.' : ', and there is no going back.'), ar: k === 0 ? 'الـ greedy بتبدأ من 1 وبتاخد اختيار <b>واحد</b> في كل خطوة.' : `متأكد إنها ${n}. مجربتش أي سهم تاني` + (k === 3 ? `. الطريق ${LR('<b>{1, 2, 6, 0}</b>')} وده واحد من الحلول الـ optimal هنا.` : '، ومفيش رجوع.') }));
  function PathsRun({ ar, steps, tabs }) {
    const [i, ctl] = useSteps(steps.length, 2400), s = steps[i], onWay = (a, b) => { const k = s.way.indexOf(a); return (k >= 0 && s.way[k + 1] === b) || (s.ends && s.way[2] === a && s.ends.includes(b)); };
    return html`<${Frame} ar=${ar} en=${s.en} a=${s.ar} bar=${html`<${Bar} steps=${steps} i=${i} ctl=${ctl} />`}>${tabs}
      <svg className="alv7-svg" viewBox="0 0 300 168" role="img" aria-label="States 1 to 9 and 0 with their arrows">
        ${Object.keys(G).map(a => G[a].map(b => { const p = AT[a], q = AT[b], L = Math.hypot(q[0] - p[0], q[1] - p[1]), u = [(q[0] - p[0]) / L, (q[1] - p[1]) / L], x = [q[0] - u[0] * 18, q[1] - u[1] * 18], on = onWay(+a, b), c = on ? s.old ? 'var(--ok)' : 'var(--fig-k, var(--k-algo))' : 'var(--graphite)'; return html`<g key=${a + b} opacity=${on ? 1 : .5}><path d=${`M${p[0] + u[0] * 16} ${p[1] + u[1] * 16}L${x}`} stroke=${c} strokeWidth=${on ? 3.4 : 1.4} /><path d=${`M${x}L${[x[0] - u[0] * 9 - u[1] * 5, x[1] - u[1] * 9 + u[0] * 5]}L${[x[0] - u[0] * 9 + u[1] * 5, x[1] - u[1] * 9 - u[0] * 5]}Z`} fill=${c} /></g>`; }))}
        ${Object.keys(G).map(n => { const on = s.way.includes(+n), sv = s.saved.includes(+n), p = AT[n]; return html`<g key=${n}><circle cx=${p[0]} cy=${p[1]} r="16" fill=${on ? 'var(--fig-s, var(--s-algo))' : 'var(--paper)'} stroke=${sv ? 'var(--ok)' : 'var(--ink)'} strokeWidth=${sv ? 3.4 : 1.8} /><text x=${p[0]} y=${p[1] + 6} textAnchor="middle" fontSize="17" fontWeight="800" style=${{ fill: on ? '#fff' : 'var(--ink)' }}>${n}</text></g>`; })}
      </svg>
      <div className="alv7-line">${s.saved.length ? html`<span className="alv7-nu">table: ${s.saved.slice().sort((a, b) => a - b).join(' ')}</span>` : html`<span className="alv7-gone">table: empty</span>`}</div>
    </${Frame}>`;
  }
  function Paths({ ar }) { const [t, setT] = useState(0), tabs = html`<${Chips} items=${['Dynamic prog.', 'Greedy']} on=${t} pick=${setT} />`; return html`<${PathsRun} key=${t} ar=${ar} steps=${t ? GRD : DPS} tabs=${tabs} />`; }

  /* ── section 3: the six routes of the slide's 4 cities ── */
  const RT = routes(FOUR), RMIN = Math.min(...RT.map(r => r.len)), fact = n => n < 2 ? 1 : n * fact(n - 1);
  function Routes({ ar }) {
    const [k, setK] = useState(0), [seen, setSeen] = useState([0]), [n, setN] = useState(4), r = RT[k], nm = r.t.map(c => NM[c]), legs = r.t.slice(1).map((c, j) => FOUR[r.t[j]][c]);
    return html`<${Frame} ar=${ar} en=${`<b>${nm.join(' ')}</b> = ${legs.join(' + ')} = <b>${r.len}</b>${r.len === RMIN ? ', the minimum.' : `. The minimum is ${RMIN}.`} With ${n} cities there are (${n} - 1)! = <b>${nf(fact(n - 1))}</b> routes.`} a=${`الطريق ده طوله ${LR(legs.join(' + ') + ' = <b>' + r.len + '</b>')}${r.len === RMIN ? '، وده أقل طول.' : `، وأقل طول ${RMIN}.`} ومع ${n} مدن عدد الطرق ${LR(`(${n} - 1)! = <b>${nf(fact(n - 1))}</b>`)}.`}>
      <${Chips} items=${RT.map((x, j) => x.t.map(c => NM[c]).join('') + (seen.includes(j) ? ' ' + x.len : ''))} on=${k} pick=${j => { setK(j); if (!seen.includes(j)) setSeen([...seen, j]); }} cols=${3} />
      <${CityMap} D=${FOUR} parts=${r.t.slice(1).map((c, j) => [r.t[j], c])} start=${0} H=${168} />
      <label className="alv7-rg"><input type="range" min="3" max="12" step="1" value=${n} onInput=${e => setN(+e.target.value)} onChange=${() => {}} aria-label="Number of cities" /><span>${n} cities</span></label>
    </${Frame}>`;
  }

  /* ── section 4: tap a zero, see its penalty ── */
  const RED5 = reduce(KM), P1 = RED5.find(s => s.k === 'pen');
  function Penalty({ ar }) {
    const [z, setZ] = useState(0), [seen, setSeen] = useState([0]), q = P1.pen[z], all = seen.length === P1.pen.length;
    const pick = k => { setZ(k); if (!seen.includes(k)) setSeen([...seen, k]); };
    const a = NM[q.i], b = NM[q.j];
    return html`<${Frame} ar=${ar} en=${`<b>${a}-${b}:</b> the smallest <b>other</b> number of row ${a} is ${q.r}, of column ${b} is ${q.c}. Penalty = ${q.r} + ${q.c} = <b>${q.p}</b>. ${all ? `The greatest is ${P1.big}: go ${NM[P1.best.i]} to ${NM[P1.best.j]}.` : `Tap the other zeros (${seen.length} of ${P1.pen.length}).`}`}
      a=${`الصفر ${LR(a + '-' + b)}: أصغر رقم <b>تاني</b> في صف ${a} هو ${q.r}، وفي عمود ${b} هو ${q.c}. الـ penalty: ${LR(`${q.r} + ${q.c} = <b>${q.p}</b>`)}. ${all ? `الأكبر ${P1.big}، يبقى ${goB([P1.best.i, P1.best.j])}.` : `دوس على باقي الأصفار (${LR(seen.length + ' / ' + P1.pen.length)}).`}`}>
      <${Mx} R=${P1.R} C=${P1.C} label="Matrix after row and column minimization" cell=${(i, j) => { const v = P1.M[i][j], k = P1.pen.findIndex(x => x.i === i && x.j === j), hot = (i === q.i) !== (j === q.j) && ((i === q.i && v === q.r) || (j === q.j && v === q.c));
        return k >= 0 ? { t: html`<span>0${seen.includes(k) && html`<small>(${P1.pen[k].p})</small>`}</span>`, c: k === z ? 'best' : hot ? 'z hot' : 'z', p: k === z, on: () => pick(k) } : { t: txt(v), c: hot ? 'hot' : i === q.i || j === q.j ? '' : 'dim' }; }} />
      <div className="alv7-line"><span>row ${a}: ${q.r}</span>+<span>column ${b}: ${q.c}</span>=<span className="alv7-up">${q.p}</span></div>
    </${Frame}>`;
  }

  /* ── section 5: the whole reduced matrix, one written step at a time ── */
  const CASES = [['Slide: A to E', KM, RED5], ['Practice: A to D', PRAC, reduce(PRAC)]];
  function TspRun({ ar, D, S, tabs }) {
    const steps = S.map(s => { const [en, a] = tell(s, D); return { en, ar: a }; }), [i, ctl] = useSteps(S.length, 3200), s = S[i];
    return html`<${Frame} ar=${ar} en=${steps[i].en} a=${steps[i].ar} bar=${html`<${Bar} steps=${steps} i=${i} ctl=${ctl} />`}>${tabs}
      <div style=${{ minHeight: 30 * (D.length + 1) + 'px' }}>${s.k === 'tour' ? html`<${CityMap} D=${D} parts=${s.tour.slice(1).map((c, j) => [s.tour[j], c])} start=${0} />` : html`<${Snap} s=${s} />`}</div>
      <div className="alv7-line">${s.parts.length ? s.parts.map(p => html`<span key=${p} className="alv7-nu">${go(p[0], p[1])}</span>`) : html`<span className="alv7-gone">no part yet</span>`}<span>cut: ${s.cut}</span></div>
    </${Frame}>`;
  }
  function Tsp({ ar }) { const [t, setT] = useState(0), tabs = html`<${Chips} items=${CASES.map(c => c[0])} on=${t} pick=${setT} />`; return html`<${TspRun} key=${t} ar=${ar} D=${CASES[t][1]} S=${CASES[t][2]} tabs=${tabs} />`; }

  /* ── section 6: always the nearest city, from every start ── */
  const BEST5 = Math.min(...routes(KM).map(r => r.len));
  function Near({ ar }) {
    const [s, setS] = useState(4), t = nearest(KM, s), legs = t.slice(1).map((c, k) => KM[t[k]][c]), len = lenOf(KM, t), over = len - BEST5, way = t.map(c => NM[c]).join(' → ');
    return html`<${Frame} ar=${ar} en=${`Nearest unvisited city from ${NM[s]}: <b>${way}</b><br>${legs.join(' + ')} = <b>${len} KM</b>. ${over ? `The optimum is ${BEST5}, so greedy lost ${over} KM.` : `This time it is the optimum, by luck ‡`}`} a=${`أقرب مدينة كل مرة والبداية من ${NM[s]}:<br>${LR('<b>' + way + '</b>')}<br>${LR(legs.join(' + ') + ' = <b>' + len + ' KM</b>')}<br>${over ? `الأحسن ${BEST5}، يعني الـ greedy خسرت ${LR(over + ' KM')}.` : 'المرة دي طلعت الأحسن بالحظ ‡'}`}>
      <${Chips} items=${NM} on=${s} pick=${setS} cols=${5} />
      <${CityMap} D=${KM} parts=${t.slice(1).map((c, k) => [t[k], c])} start=${s} hot=${over ? KM.length - 1 : -1} H=${186} />
      <div className="alv7-line">${KM.map((_, i) => { const L = lenOf(KM, nearest(KM, i)); return html`<span key=${i} className=${i === s ? 'alv7-up' : L === BEST5 ? 'alv7-nu' : ''}>${NM[i]} ${L}</span>`; })}</div>
    </${Frame}>`;
  }

  /* ── section 7: 1,000,000 characters, fixed 2 bits against A = 0, B = 10, C = 11 ── */
  function Size({ ar }) {
    const N = 1000000, [a, setA] = useState(999000), v = a + (N - a) * 2, f = N * 2, save = (1 - v / f) * 100, sv = save.toFixed(save % 1 ? 2 : 0) + '%';
    return html`<${Frame} ar=${ar} en=${`${nf(a)} x 1 + ${nf(N - a)} x 2 = <b>${nf(v)} bits</b>. Saving: <b>${sv}</b>. ${a > 900000 ? 'One very frequent letter with a short code: almost half the file is gone.' : a === 0 ? 'A never appears, so its short code saves nothing.' : 'The rarer A is, the smaller the saving.'}`} a=${`الحجم بالـ variable code:<br>${LR(`${nf(a)} x 1 + ${nf(N - a)} x 2 = <b>${nf(v)}</b>`)}<br>التوفير <b>${LR(sv)}</b>. ${a > 900000 ? 'حرف متكرر جدا بكود قصير، فنص الملف تقريبا راح.' : a === 0 ? 'الـ A مش موجود، فالكود القصير موفرش حاجة.' : 'كل ما الـ A يقل، التوفير بيقل.'}`}>
      <div className="alv7-bar alv7-old"><div><span>Fixed: 2 bits each</span><b>${nf(f)}</b></div><i style=${{ width: '100%' }}></i></div>
      <div className="alv7-bar"><div><span>A = 0, B = 10, C = 11</span><b>${nf(v)}</b></div><i style=${{ width: v / f * 100 + '%' }}></i></div>
      <label className="alv7-rg"><span style=${{ gridColumn: '1 / -1' }}>A appears ${nf(a)} times in 1,000,000. B and C share the rest.</span><input style=${{ gridColumn: '1 / -1' }} type="range" min="0" max="999000" step="1000" value=${a} onInput=${e => setA(+e.target.value)} onChange=${() => {}} aria-label="How many times A appears" /></label>
      <${Chips} items=${['Slide: 999,000', '600,000', '333,000']} on=${[999000, 600000, 333000].indexOf(a)} pick=${j => setA([999000, 600000, 333000][j])} />
    </${Frame}>`;
  }

  /* ── section 9: write a word, then decode it bit by bit on the slide's tree ── */
  const T4 = codeTree({ A: '0', B: '10', C: '110', D: '111' });
  function DecodeRun({ ar, word, tools }) {
    const bits = word.map(c => T4.codes[c]).join(''), st = [{ path: '', out: '', en: `The word became <b>${bits}</b>. Start at the root: 0 = left, 1 = right.`, ar: `الكلمة بقت ${LR('<b>' + bits + '</b>')}. ابدأ من الـ root: الـ 0 شمال والـ 1 يمين.` }]; let p = '', out = '';
    [...bits].forEach(b => { p += b; const L = T4.letters.find(x => T4.codes[x] === p); if (L) out += L; st.push({ path: p, out, en: L ? `Read ${b}. <b>${p}</b> ends at a leaf: write <b>${L}</b> and go back to the root.` : `Read ${b}, turn ${b === '0' ? 'left' : 'right'}. Not a leaf yet, keep reading.`, ar: L ? `قرينا ${b}. الكود ${LR('<b>' + p + '</b>')} وصل لورقة: اكتب <b>${L}</b> وارجع للـ root.` : `قرينا ${b} ومشينا ${b === '0' ? 'شمال' : 'يمين'}. لسه مش ورقة، كمّل.` }); if (L) p = ''; });
    const [i, ctl] = useSteps(st.length, 1500), s = st[i];
    return html`<${Frame} ar=${ar} en=${s.en} a=${s.ar} bar=${html`<${Bar} steps=${st} i=${i} ctl=${ctl} />`}>${tools}
      <div className="alv7-line" style=${{ gap: '3px', margin: '0 0 8px' }}>${[...bits].map((b, k) => html`<span key=${k} style=${{ padding: '4px 5px' }} className=${k === i - 1 ? 'alv7-up' : k < i ? 'alv7-gone' : ''}>${b}</span>`)}</div>
      <${Tree} h=${T4} path=${s.path} step=${44} />
      <div className="alv7-line"><span className="alv7-nu">decoded: ${s.out || '...'}</span></div>
    </${Frame}>`;
  }
  function Decode({ ar }) {
    const [w, setW] = useState(['B', 'A', 'D', 'C']), add = c => setW(w.length >= 4 ? [c] : [...w, c]);
    const tools = html`<div className="alv7-ch" style=${{ gridTemplateColumns: 'repeat(4, minmax(0,1fr)) minmax(0,1.7fr)' }}>${T4.letters.map(c => html`<button key=${c} type="button" aria-label=${'Add ' + c} onClick=${() => add(c)}>+${c}</button>`)}<button type="button" disabled=${w.length < 2} onClick=${() => setW(w.slice(0, 1))}>${w.join('')} ⌫</button></div>`;
    return html`<${DecodeRun} key=${w.join('')} ar=${ar} word=${w} tools=${tools} />`;
  }

  /* ── section 11: the Huffman tree from its frequencies ── */
  const HC = [['Slide', huff(F6)], ['Sheet 4', huff(F8)], ['Final 2026', huff(F5)]], nameOf = n => n.l ? '' : n.id + ' ';
  function HuffRun({ ar, h, tabs }) {
    const n = h.merges.length, st = [{ en: 'Put the letters in order of frequency. Take the two lowest each time.', ar: 'رتب الحروف حسب التكرار. وكل مرة خد أقل اتنين.' },
      ...h.merges.map((m, k) => ({ en: `Merge ${k + 1}: ${nameOf(m.l)}${m.l.f} + ${nameOf(m.r)}${m.r.f} = <b>${m.p.f}</b>. ${k < n - 1 ? 'Put it back in its place in the order.' : 'One tree is left: stop.'}`, ar: `الدمج رقم ${k + 1}: ${LR(`${nameOf(m.l)}${m.l.f} + ${nameOf(m.r)}${m.r.f} = <b>${m.p.f}</b>`)}. ${k < n - 1 ? 'رجّعه في مكانه في الترتيب.' : 'فضلت شجرة واحدة: خلصنا.'}` })),
      { en: `0 = left, 1 = right. Huffman: <b>${h.size} bits</b>. Fixed: ${h.n} x ${h.bits} = <b>${h.fixed} bits</b>. Saved ${h.fixed - h.size}.`, ar: `الشمال 0 واليمين 1. حجم Huffman ${LR('<b>' + h.size + ' bits</b>')}، والـ fixed ${LR(`${h.n} x ${h.bits} = <b>${h.fixed}</b>`)}. وفرنا ${h.fixed - h.size}.` }];
    const [i, ctl] = useSteps(st.length, 2400), end = i === st.length - 1, q = h.queues[Math.min(i, n)], fresh = i && !end ? h.merges[i - 1].p.id : null;
    return html`<${Frame} ar=${ar} en=${st[i].en} a=${st[i].ar} bar=${html`<${Bar} steps=${st} i=${i} ctl=${ctl} />`}>${tabs}
      <div className="alv7-line alv7-q">${end ? h.letters.map(c => html`<span key=${c} className="alv7-nu">${c} ${h.codes[c]}</span>`) : q.map((x, k) => html`<span key=${x.id} className=${x.id === fresh ? 'alv7-up' : k < 2 && q.length > 1 ? 'alv7-nu' : ''}>${nameOf(x)}${x.f}</span>`)}</div>
      <${Tree} h=${h} upto=${Math.min(i, n)} cur=${end ? -1 : i - 1} bits=${end} step=${h.letters.length > 6 ? 35 : 39} />
    </${Frame}>`;
  }
  function Huffman({ ar }) { const [t, setT] = useState(0), tabs = html`<${Chips} items=${HC.map(c => c[0])} on=${t} pick=${setT} />`; return html`<${HuffRun} key=${t} ar=${ar} h=${HC[t][1]} tabs=${tabs} />`; }

  /* ── section 10: your own frequencies ── */
  const LAB = [['Close', [18, 20, 22, 19, 21]], ['Very different', [3, 6, 12, 25, 54]], ['One giant', [2, 2, 3, 3, 90]]];
  function Lab({ ar }) {
    const [f, setF] = useState(LAB[1][1]), h = huff(Object.fromEntries(f.map((v, i) => [NM[i], v]))), on = LAB.findIndex(l => l[1].join() === f.join()), pc = ((1 - h.size / h.fixed) * 100).toFixed(1), set = (i, d) => setF(f.map((v, j) => j === i ? Math.max(1, Math.min(99, v + d)) : v));
    return html`<${Frame} ar=${ar} en=${`Huffman <b>${h.size} bits</b>, fixed ${h.n} x 3 = <b>${h.fixed} bits</b>: saving ${pc}%. The more different the frequencies, the more you save.`} a=${`حجم Huffman ${LR('<b>' + h.size + ' bits</b>')} والـ fixed ${LR(`${h.n} x 3 = <b>${h.fixed}</b>`)}، يعني وفرنا ${LR(pc + '%')}. كل ما التكرارات تبعد عن بعض التوفير يزيد.`}>
      <${Chips} items=${LAB.map(l => l[0])} on=${on} pick=${j => setF(LAB[j][1])} />
      <div className="alv7-fq">${f.map((v, i) => html`<div key=${i}><span>${NM[i]} = ${h.codes[NM[i]]}</span><button type="button" aria-label=${'Less ' + NM[i]} onClick=${() => set(i, -3)}>-</button><button type="button" aria-label=${'More ' + NM[i]} onClick=${() => set(i, 3)}>+</button></div>`)}</div>
      <${Tree} h=${h} step=${38} />
    </${Frame}>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'al-7-paths': Paths, 'al-7-routes': Routes, 'al-7-penalty': Penalty, 'al-7-tsp': Tsp, 'al-7-near': Near, 'al-7-size': Size, 'al-7-decode': Decode, 'al-7-huffman': Huffman, 'al-7-lab': Lab });
})();

/* ── part L8 ── */
// Analysis of Algorithms visuals, Lecture 8 (graphs): the adjacency matrix linked to its drawing, a Dijkstra stepper with its table, reading the path backwards, the shortest-edge-first MST,
// a tap-the-edges MST trainer, a Prim stepper, tree path against shortest path, a BFS stepper with its queue, and the BFS / DFS tree.
// Every table, tree and order is computed here from the edges of the graph. window.ALG8 is also used by the book hf-algo-8.js.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar } = window.FIGKIT;

  /* ── the graphs: positions follow the drawings of the slides, Sheet 4 and the finals. n: name -> [x, y, where the weight is written]; e: 'from-to length [place of the number on the edge]' ── */
  const G = (h, dir, start, n, e, end) => ({ h, dir, start, end, n, cols: null, names: Object.keys(n).sort((a, b) => a.toLowerCase() < b.toLowerCase() ? -1 : 1), e: e.split(', ').map(s => { const [p, w, t] = s.split(' '), [a, b] = p.split('-'); return { a, b, w: w === undefined ? 1 : +w, t: t ? +t : .5, k: p }; }) });
  const P7 = { A: [22, 20], B: [170, 20], F: [288, 43], E: [200, 115], C: [37, 139], D: [126, 150], G: [288, 150] };
  const GR = {
    slide: G(166, 0, 'a', { a: [22, 82, 'u'], c: [92, 36, 'u'], d: [222, 36, 'u'], b: [92, 128, 'd'], e: [206, 128, 'd'], f: [288, 82, 'd'] }, 'a-c 3, a-b 4, c-b 2, c-d 12, b-d 13, b-e 10, d-e 5, d-f 1, e-f 3', 'f'),
    sheet2: G(174, 1, 'A', { A: [76, 66, 'u'], B: [154, 36, 'u'], C: [286, 36, 'u'], E: [220, 78, 'l'], D: [220, 138, 'd'], F: [24, 138, 'd'] }, 'A-B 1, A-F 7, B-C 15, B-E 9, E-C 5, E-D 10, F-D 4, D-C 3'),
    f25: G(168, 0, 'A', { A: [22, 84, 'u'], d: [100, 36, 'u'], f: [202, 36, 'u'], k: [288, 84, 'u'], c: [206, 130, 'd'], b: [100, 130, 'd'] }, 'A-d 5, A-b 6, d-f 10, d-b 13, d-c 8, b-c 4, f-c 14, f-k 3, c-k 7', 'k'),
    f24: G(168, 0, 'X', { X: [22, 84, 'u'], Y: [84, 36, 'u'], Z: [88, 130, 'd'], V: [148, 84, 'u'], K: [216, 36, 'u'], S: [226, 130, 'd'], F: [288, 84, 'u'] }, 'X-Y 2, X-Z 6, Y-V 5, Z-V 8, V-K 15, V-S 10, K-S 6, K-F 6, S-F 2', 'F'),
    prD: G(166, 0, 'A', { A: [24, 82, 'u'], B: [104, 36, 'u'], C: [104, 128, 'd'], D: [206, 36, 'u'], E: [284, 128, 'd'] }, 'A-B 4, A-C 2, B-C 1, B-D 5, C-D 8, C-E 10, D-E 2', 'E'),
    m1: G(164, 0, 'A', { A: [70, 20], B: [280, 20], E: [133, 92], C: [238, 130], D: [30, 144] }, 'A-B 10, A-E 4, D-E 3, C-E 5, C-D 6, B-C 7'),
    m2: G(192, 0, 'A', { A: [24, 39], B: [80, 172], C: [146, 112], D: [196, 66], E: [238, 18], F: [286, 152] }, 'C-D 3, B-C 4, D-E 5, A-C 7, D-F 7, E-F 8, B-F 9, A-E 11, A-B 12'),
    m25: G(160, 0, 'P', { P: [22, 20], Q: [242, 20], M: [130, 66], N: [190, 90], O: [72, 140], R: [288, 140] }, 'P-Q 15, P-M 6, M-N 2, N-R 6, N-Q 5, P-O 7, M-O 4, O-R 8, Q-R 7'),
    m24: G(170, 0, 'x', { x: [22, 30], s: [214, 20], k: [180, 64], r: [122, 108], y: [72, 150], z: [288, 138] }, 'x-s 12, x-y 11, x-r 8, y-r 5, r-k 4, k-s 6, k-z 8, s-z 11, y-z 10'),
    m23: G(152, 0, 'X', { X: [26, 20], Y: [286, 30], S: [124, 74], Z: [30, 132], F: [224, 126] }, 'X-Y 11, X-S 5, Z-S 4, S-F 6, Z-F 7, F-Y 8'),
    s3: G(170, 0, 'A', P7, 'A-B 12, A-E 9, A-C 15, B-F 6, B-E 4, E-F 7, F-G 11, E-G 8, E-D 10, D-G 3, C-D 2'),
    f26: G(170, 0, 'A', P7, 'A-B 12, A-E 9, A-C 15, B-F 6, B-E 4, E-F 7, F-G 11, E-G 8, E-D 10, D-G 5, C-D 2'),
    prM: G(154, 0, 'A', { A: [24, 76], B: [100, 22], C: [100, 130], D: [196, 22], E: [196, 130], F: [284, 76] }, 'A-B 3, A-C 8, B-C 5, B-D 6 .5, C-D 2 .35, C-E 9, D-E 4 .6, D-F 7, E-F 1'),
    bfs: G(142, 1, 'A', { A: [22, 71], B: [88, 24], D: [164, 24], F: [240, 24], H: [290, 71], C: [88, 118], E: [164, 118], G: [240, 118] }, 'A-B, A-C, C-B, C-E, C-F, D-B, D-E, D-G, E-G, F-D, F-H, G-H'),
    bfs24: G(142, 1, 'A', { A: [22, 71], B: [88, 24], D: [164, 24], F: [240, 24], H: [290, 71], C: [88, 118], E: [164, 118], G: [240, 118] }, 'A-B, A-C, C-B, C-E, C-F, D-B, E-G, F-D, F-H, G-H'),
    prB: G(144, 1, 'A', { A: [22, 72], B: [96, 24], D: [96, 120], C: [186, 24], E: [176, 88], F: [284, 40], G: [254, 122] }, 'A-B, A-D, B-C, B-E, D-E, C-F, E-F, E-G, G-F')
  };
  GR.f24.cols = ['X', 'Y', 'Z', 'V', 'K', 'S', 'F'];
  const other = (e, u) => e.a === u ? e.b : e.a;
  // edges that leave u, in alphabetical order of the point they reach
  const out = (g, u) => g.e.filter(e => e.a === u || (!g.dir && e.b === u)).sort((x, y) => g.names.indexOf(other(x, u)) - g.names.indexOf(other(y, u)));

  /* ── the algorithms: each returns its whole trace ── */
  function dijkstra(g, s = g.start) {
    const W = {}, from = {}, left = new Set(g.names), rows = []; g.names.forEach(v => { W[v] = Infinity; from[v] = []; }); W[s] = 0;
    while (left.size) {
      const u = [...left].reduce((a, b) => W[b] < W[a] ? b : a); if (W[u] === Infinity) break; left.delete(u);
      const look = out(g, u).filter(e => left.has(other(e, u))).map(e => { const v = other(e, u), old = W[v], cost = W[u] + e.w, take = cost < old; if (take) { W[v] = cost; from[v] = [...from[v], u]; } return { v, k: e.k, w: e.w, old, cost, take }; });
      rows.push({ u, wu: W[u], look, W: { ...W }, from: { ...from }, done: g.names.filter(v => !left.has(v)) });
    }
    return { rows, W, from, path: t => { const p = [t]; while (from[p[0]].length) p.unshift(from[p[0]].slice(-1)[0]); return p; } };
  }
  const link = (g, u, v) => g.e.find(e => (e.a === u && e.b === v) || (!g.dir && e.a === v && e.b === u));
  // the path between two points inside a set of edges (null = not connected)
  function inside(edges, u, v) { const seen = { [u]: null }, q = [u]; while (q.length) { const x = q.shift(); if (x === v) { const p = []; for (let y = v; y !== null; y = seen[y]) p.unshift(y); return p; } edges.forEach(e => { if (e.a === x || e.b === x) { const y = other(e, x); if (!(y in seen)) { seen[y] = x; q.push(y); } } }); } return null; }
  const sorted = es => es.map((e, i) => [e, i]).sort((a, b) => a[0].w - b[0].w || a[1] - b[1]).map(x => x[0]);
  const total = es => es.reduce((a, e) => a + e.w, 0);
  function kruskal(g) { const T = [], rows = []; sorted(g.e).forEach(e => { const p = inside(T, e.a, e.b), full = T.length === g.names.length - 1; if (!p) T.push(e); rows.push({ e, take: !p, cycle: p, full, T: [...T] }); }); return { rows, T, len: total(T) }; }
  function prim(g, s = g.start) {
    const tree = [s], T = [], rows = [];
    while (tree.length < g.names.length) { const cand = sorted(g.e.filter(e => tree.includes(e.a) !== tree.includes(e.b))), e = cand[0]; if (!e) break; const v = tree.includes(e.a) ? e.b : e.a; rows.push({ tree: [...tree], cand, e, v, u: other(e, v), before: [...T] }); T.push(e); tree.push(v); }
    return { rows, T, tree, len: total(T) };
  }
  function bfs(g, s = g.start) {
    const q = [s], par = { [s]: null }, lev = { [s]: 0 }, rows = [], order = [];
    while (q.length) { const queue = [...q], u = q.shift(), add = [], old = []; order.push(u); out(g, u).forEach(e => { const v = other(e, u); if (v in par) old.push(v); else { par[v] = u; lev[v] = lev[u] + 1; q.push(v); add.push(v); } }); rows.push({ queue, u, add, old, order: [...order], par: { ...par }, next: [...q] }); }
    return { rows, order, par, lev };
  }
  function dfs(g, s = g.start) { const par = {}, lev = {}, order = []; const go = (u, p) => { par[u] = p; lev[u] = p === null ? 0 : lev[p] + 1; order.push(u); out(g, u).forEach(e => { const v = other(e, u); if (!(v in par)) go(v, u); }); }; go(s, null); return { order, par, lev }; }
  const cell = (g, u, v) => { const e = link(g, u, v); return e ? e.w : 0; };
  const inf = x => x === Infinity ? '∞' : String(x);

  const CSS = `
.alv8-svg{ width:100%; height:auto; display:block; max-width:480px; margin:0 auto; font-family:var(--body); direction:ltr; }
.alv8-svg text{ font-size:15px; font-weight:700; fill:var(--ink); text-anchor:middle; }
.alv8-e line{ stroke:var(--graphite); stroke-width:1.8; } .alv8-e path.alv8-h{ fill:var(--graphite); }
.alv8-e text{ paint-order:stroke; stroke:var(--alv8-bg, var(--paper-2)); stroke-width:6px; stroke-linejoin:round; }
.alv8-e.alv8-on line{ stroke:var(--fig-k, var(--k-algo)); stroke-width:5; } .alv8-e.alv8-on path.alv8-h{ fill:var(--fig-k, var(--k-algo)); }
.alv8-e.alv8-hot line{ stroke:var(--pen); stroke-width:3.4; stroke-dasharray:7 4; } .alv8-e.alv8-hot path.alv8-h, .alv8-e.alv8-hot text{ fill:var(--pen); }
.alv8-e.alv8-skip line{ stroke:var(--faint); stroke-width:1.4; stroke-dasharray:3 4; } .alv8-e.alv8-skip text{ fill:var(--graphite); font-weight:500; } .alv8-e.alv8-skip path.alv8-h{ fill:var(--faint); }
.alv8-e line.alv8-t0{ stroke:transparent; stroke-width:28; stroke-dasharray:none; }
.alv8-n circle{ fill:var(--paper); stroke:var(--ink); stroke-width:2; }
.alv8-n.alv8-in circle{ fill:var(--fig-s, var(--s-algo)); stroke:var(--fig-s, var(--s-algo)); } .alv8-n.alv8-in text, .alv8-n.alv8-cur text{ fill:#fff; }
.alv8-n.alv8-cur circle{ fill:var(--fig-s, var(--s-algo)); stroke:var(--pen); stroke-width:4; }
.alv8-n.alv8-wait circle{ stroke:var(--fig-k, var(--k-algo)); stroke-width:3; stroke-dasharray:4 3; }
.alv8-n circle.alv8-t0{ fill:transparent; stroke:none; }
.alv8-svg text.alv8-w{ font-size:15.5px; font-weight:800; fill:var(--graphite); } .alv8-svg text.alv8-w.alv8-chg{ fill:var(--pen); }
.alv8-tap{ cursor:pointer; } .alv8-tap:focus-visible{ outline:2px solid var(--pen); outline-offset:2px; }
.alv8-ch{ display:grid; gap:5px; margin:0 0 8px; direction:ltr; }
.alv8-ch button{ min-width:0; min-height:34px; padding:3px 2px; font:700 .8rem/1.1 var(--body); border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.alv8-ch button[aria-pressed="true"]{ background:var(--fig-s, var(--s-algo)); border-color:transparent; color:#fff; }
.alv8-t{ width:100%; max-width:480px; margin:6px auto 0; border-collapse:collapse; table-layout:fixed; font:600 12.5px/19px var(--mono); color:var(--ink); direction:ltr; }
.alv8-t th, .alv8-t td{ padding:0 1px; text-align:center; border-bottom:1px solid var(--line); height:20px; } .alv8-t th{ font-weight:800; background:var(--line); }
.alv8-t th:first-child, .alv8-t td:first-child{ width:62px; text-align:left; padding-left:5px; font-family:var(--body); }
.alv8-t td.alv8-chg{ color:var(--fig-k, var(--k-algo)); font-weight:800; text-decoration:underline; text-underline-offset:3px; } .alv8-t tr.alv8-now td{ background:color-mix(in srgb, var(--fig-k, var(--k-algo)) 16%, transparent); }
.alv8-t td.alv8-hit{ background:var(--fig-s, var(--s-algo)); color:#fff; } .alv8-t td button{ all:unset; display:block; width:100%; box-sizing:border-box; text-align:center; cursor:pointer; } .alv8-t td button:focus-visible{ outline:2px solid var(--pen); outline-offset:-2px; }
.alv8-t s{ color:var(--pen); font-weight:500; }
.alv8-m td:first-child, .alv8-m th:first-child{ width:auto; text-align:center; padding:0; font-weight:800; }
.alv8-l{ display:flex; flex-wrap:wrap; gap:4px; justify-content:center; margin:6px 0 0; direction:ltr; min-height:26px; }
.alv8-l span{ font:700 12.5px/22px var(--mono); padding:0 6px; border-radius:6px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); white-space:nowrap; }
.alv8-l span.alv8-on{ background:var(--fig-s, var(--s-algo)); border-color:transparent; color:#fff; } .alv8-l span.alv8-hot{ border-color:var(--pen); color:var(--pen); } .alv8-l span.alv8-skip{ text-decoration:line-through; color:var(--graphite); font-weight:500; }
.alv8-l b.alv8-l0{ font:700 12.5px/25px var(--body); color:var(--graphite); }
.alv8-q{ display:grid; gap:5px; margin:8px 0 0; direction:ltr; font:700 13px/1 var(--body); color:var(--ink); }
.alv8-q > div{ display:grid; grid-template-columns:62px minmax(0,1fr); gap:6px; align-items:center; min-height:30px; }
.alv8-q .alv8-r{ display:flex; gap:4px; } .alv8-q .alv8-r i{ font:800 14px/26px var(--mono); width:26px; text-align:center; border:1.5px solid var(--ink); border-radius:5px; background:var(--paper); }
.alv8-q .alv8-r i.alv8-f{ background:var(--fig-s, var(--s-algo)); color:#fff; border-color:var(--pen); } .alv8-q .alv8-r i.alv8-v{ border-color:transparent; background:none; width:18px; }
`;
  if (!document.getElementById('alv8-css')) { const s = document.createElement('style'); s.id = 'alv8-css'; s.textContent = CSS; document.head.appendChild(s); }

  const B = s => `<bdi dir="ltr">${s}</bdi>`;
  const act = f => ({ role: 'button', tabIndex: 0, onClick: f, onKeyDown: q => { if (q.key === 'Enter' || q.key === ' ') { q.preventDefault(); f(); } } });
  const R = 14, OFF = { u: [0, -20], d: [0, 30], l: [-26, 13], r: [26, 13] };
  /* es: edge key -> 'on' | 'hot' | 'skip'; ns: point -> 'in' | 'cur' | 'wait'; lab: point -> the weight written beside it */
  function Graph({ g, es = {}, ns = {}, lab, chg = [], tapE, tapN, label, nums = true, r = R }) {
    const weighted = g.e.some(e => e.w !== 1) && nums;
    const order = [...g.e].sort((a, b) => (es[a.k] === 'on') + 2 * (es[a.k] === 'hot') - (es[b.k] === 'on') - 2 * (es[b.k] === 'hot'));
    return html`<svg className="alv8-svg" viewBox=${`0 0 310 ${g.h}`} role=${tapE || tapN ? 'group' : 'img'} aria-label=${label || 'Graph with the edges ' + g.e.map(e => e.k + (weighted ? ' ' + e.w : '')).join(', ')}>
      ${order.map(e => { const [x1, y1] = g.n[e.a], [x2, y2] = g.n[e.b], d = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / d, uy = (y2 - y1) / d, p = q => +q.toFixed(1), ex = x2 - ux * (r + 1), ey = y2 - uy * (r + 1), s = es[e.k] || '';
        return html`<g key=${e.k} className=${'alv8-e' + (s ? ' alv8-' + s : '') + (tapE ? ' alv8-tap' : '')} ...${tapE ? { ...act(() => tapE(e)), 'aria-label': `Edge ${e.k}, weight ${e.w}`, 'aria-pressed': String(s === 'on') } : {}}>
          <line x1=${p(x1 + ux * r)} y1=${p(y1 + uy * r)} x2=${p(g.dir ? ex - ux * 7 : ex)} y2=${p(g.dir ? ey - uy * 7 : ey)} />
          ${g.dir ? html`<path className="alv8-h" d=${`M${p(ex)} ${p(ey)}L${p(ex - ux * 11 - uy * 5.5)} ${p(ey - uy * 11 + ux * 5.5)}L${p(ex - ux * 11 + uy * 5.5)} ${p(ey - uy * 11 - ux * 5.5)}Z`} />` : null}
          ${tapE ? html`<line className="alv8-t0" x1=${p(x1 + ux * r)} y1=${p(y1 + uy * r)} x2=${p(ex)} y2=${p(ey)} />` : null}
          ${weighted ? html`<text x=${p(x1 + (x2 - x1) * e.t)} y=${p(y1 + (y2 - y1) * e.t + 5)}>${e.w}</text>` : null}</g>`; })}
      ${g.names.map(v => { const [x, y, o] = g.n[v], [dx, dy] = OFF[o] || [0, 0];
        return html`<g key=${v} className=${'alv8-n' + (ns[v] ? ' alv8-' + ns[v] : '') + (tapN ? ' alv8-tap' : '')} ...${tapN ? { ...act(() => tapN(v)), 'aria-label': 'Point ' + v } : {}}><circle cx=${x} cy=${y} r=${r} /><text x=${x} y=${y + 5}>${v}</text>
          ${tapN ? html`<circle className="alv8-t0" cx=${x} cy=${y} r="21" />` : null}${lab && lab[v] !== undefined ? html`<text className=${'alv8-w' + (chg.includes(v) ? ' alv8-chg' : '')} x=${x + dx} y=${y + dy}>${lab[v]}</text>` : null}</g>`; })}
    </svg>`;
  }
  const mark = (list, s, base = {}) => { const m = { ...base }; list.forEach(k => { m[k] = s; }); return m; };
  // the edges of the tree of shortest paths so far (every point with the point it came from)
  const fromEdges = (g, from) => g.names.filter(v => from[v].length).map(v => link(g, from[v].slice(-1)[0], v).k);
  const Chips = ({ items, on, pick, cols }) => html`<div className="alv8-ch" style=${{ gridTemplateColumns: `repeat(${cols || items.length}, minmax(0,1fr))` }}>${items.map((s, j) => html`<button key=${s} aria-pressed=${String(on === j)} onClick=${() => pick(j)}>${s}</button>`)}</div>`;
  const Frame = ({ children, en, a, ar, bar }) => html`<figure className="fig"><div className="fig-stage">${children}</div><${Cap} en=${en} ar=${a} showAr=${ar} />${bar}</figure>`;
  // the table of weights, one row for each chosen point; upto = how many rows are filled
  function DTable({ g, d, upto = 99, empty = true }) {
    const V = g.cols || g.names, rows = d.rows.filter((r, i) => empty || i < upto);
    return html`<table className="alv8-t"><thead><tr><th>choose</th>${V.map(v => html`<th key=${v}>${v}</th>`)}</tr></thead><tbody>
      ${rows.map((r, i) => html`<tr key=${i} className=${i === upto - 1 ? 'alv8-now' : ''}><td>${i < upto ? `${r.u} (${r.wu})` : ' '}</td>${V.map(v => { const l = r.look.find(q => q.v === v); return html`<td key=${v} className=${i < upto && l && l.take ? 'alv8-chg' : ''}>${i < upto ? inf(r.W[v]) : ''}</td>`; })}</tr>`)}</tbody></table>`;
  }
  // the small table of the slides: under each point the point it came from, replaced letters crossed out
  function FTable({ g, from, hit = [] }) {
    const V = g.cols || g.names, n = Math.max(1, ...V.map(v => from[v].length));
    return html`<table className="alv8-t"><thead><tr><th>point</th>${V.map(v => html`<th key=${v}>${v}</th>`)}</tr></thead><tbody>
      ${Array.from({ length: n }, (_, i) => html`<tr key=${i}><td>${i ? ' ' : 'from'}</td>${V.map(v => { const p = from[v][i], last = i === from[v].length - 1; return html`<td key=${v} className=${last && hit.includes(v) ? 'alv8-hit' : ''}>${p === undefined ? '' : last ? p : html`<s>${p}</s>`}</td>`; })}</tr>`)}</tbody></table>`;
  }
  function useTrace(n, ms) { const [i, ctl] = useSteps(n, ms); return [Math.min(i, n - 1), ctl]; }
  const lt = '&lt;', gt = '&gt;';

  /* ── section 1: the drawing and its matrix, linked ── */
  const MX = [['f26', 'Final 2026'], ['slide', 'Slides'], ['sheet2', 'Sheet 4 (arrows)']];
  function Matrix({ ar }) {
    const [k, setK] = useState(0), [p, setP] = useState(['A', 'E']), g = GR[MX[k][0]], V = g.names, w = p ? cell(g, p[0], p[1]) : 0, e = p && link(g, p[0], p[1]);
    const filled = V.reduce((a, u) => a + V.filter(v => cell(g, u, v)).length, 0), sym = V.every(u => V.every(v => cell(g, u, v) === cell(g, v, u)));
    const say = e ? (g.dir ? [`The arrow ${e.a} → ${e.b} is written <b>once</b>: row ${e.a}, column ${e.b} = ${w}.`, `السهم ${B(e.a + ' → ' + e.b)} بيتكتب <b>مرة واحدة</b>: صف ${e.a} وعمود ${e.b} فيهم ${w}.`] : [`The edge ${e.k} is written <b>twice</b>: row ${e.a}, column ${e.b} and row ${e.b}, column ${e.a} = ${w}.`, `الخط ${B(e.k)} بيتكتب <b>مرتين</b>: صف ${e.a} عمود ${e.b}، وصف ${e.b} عمود ${e.a}، والقيمة ${w}.`])
      : p && p[0] === p[1] ? [`Row ${p[0]}, column ${p[0]}: the diagonal is always 0.`, `القطر دايمًا صفر: هنا صف ${p[0]} وعمود ${p[0]}.`] : [`Row ${p[0]}, column ${p[1]} = 0: ${g.dir ? 'no arrow goes from ' + p[0] + ' to ' + p[1] : 'no edge joins them'}.`, `مفيش ${g.dir ? 'سهم' : 'خط'} من ${p[0]} لـ ${p[1]}، فالخانة صفر.`];
    return html`<${Frame} ar=${ar} en=${say[0] + ` ${g.e.length} ${g.dir ? 'arrows' : 'edges'}, ${filled} filled cells${sym ? ', symmetric' : ', not symmetric'}.`} a=${say[1] + ` عندنا ${g.e.length} ${g.e.length > 10 ? (g.dir ? 'سهم' : 'خط') : g.dir ? 'أسهم' : 'خطوط'} و ${filled} خانة مليانة، والجدول ${sym ? 'متماثل' : 'مش متماثل'}.`}>
      <${Chips} items=${MX.map(x => x[1])} on=${k} pick=${j => { setK(j); const f = GR[MX[j][0]].e[0]; setP([f.a, f.b]); }} />
      <${Graph} g=${g} es=${e ? { [e.k]: 'on' } : {}} tapE=${q => setP([q.a, q.b])} />
      <table className="alv8-t alv8-m"><thead><tr><th></th>${V.map(v => html`<th key=${v}>${v}</th>`)}</tr></thead><tbody>${V.map(u => html`<tr key=${u}><td>${u}</td>${V.map(v => { const c = cell(g, u, v), hit = p && ((p[0] === u && p[1] === v) || (e && !g.dir && p[0] === v && p[1] === u)); return html`<td key=${v} className=${hit ? 'alv8-hit' : ''} style=${c || hit ? null : { color: 'var(--graphite)', fontWeight: 400 }}><button type="button" aria-label=${`Row ${u}, column ${v}: ${c}`} onClick=${() => setP([u, v])}>${c}</button></td>`; })}</tr>`)}</tbody></table>
    </${Frame}>`;
  }

  /* ── section 4: Dijkstra, one chosen point at a time ── */
  const DX = [['slide', 'Slides'], ['sheet2', 'Sheet 4'], ['f25', 'Final 24/25'], ['f24', 'Final 23/24'], ['prD', 'Practice']];
  const cmp = (r, l) => l.take ? [`${l.v}: ${r.wu} + ${l.w} = <b>${l.cost}</b> ${lt} ${inf(l.old)}, take it`, `${B(`${l.v}: ${r.wu} + ${l.w} = <b>${l.cost}</b> ${lt} ${inf(l.old)}`)} ناخده`] : [`${l.v}: ${r.wu} + ${l.w} = ${l.cost} ${l.cost === l.old ? '=' : gt} ${l.old}, keep ${l.old}`, `${B(`${l.v}: ${r.wu} + ${l.w} = ${l.cost} ${l.cost === l.old ? '=' : gt} ${l.old}`)} يفضل زي ما هو`];
  function dSteps(g, d) {
    const V = g.names, s = d.rows[0].u, st = [{ en: `Start at <b>${s}</b>: its weight is 0, every other point is ∞.`, ar: `البداية <b>${s}</b> وزنها 0، وكل النقط التانية ∞.`, n: 0 }];
    d.rows.forEach((r, i) => { const c = r.look.map(l => cmp(r, l)), first = i === 0;
      st.push({ n: i + 1, r, en: `<b>${first ? `Choose ${r.u} (0)` : `Least weight left: ${r.u} (${r.wu})`}.</b> ` + (c.length ? c.map(x => x[0]).join('. ') + '.' : r.done.length === V.length ? 'All points are chosen: end.' : 'No neighbour is left to try.'), ar: `<b>${first ? 'اختار' : 'أقل وزن باقي:'} ${B(`${r.u} (${r.wu})`)}.</b> ` + (c.length ? c.map(x => 'النقطة ' + x[1]).join('، و') + '.' : r.done.length === V.length ? 'كل النقط اتختارت: خلصنا.' : 'مفيش جيران لسه متختاروش.') }); });
    const ends = g.end ? [g.end] : V.filter(v => v !== s), P = v => d.path(v).join(' → ');
    st.push({ n: d.rows.length, fin: ends, en: g.end ? `<b>Shortest path: ${P(g.end)}, length ${d.W[g.end]}.</b>` : 'Shortest paths: ' + ends.map(v => `${P(v)} = <b>${d.W[v]}</b>`).join('; ') + '.', ar: g.end ? `أقصر طريق: ${B(P(g.end))} وطوله <b>${d.W[g.end]}</b>.` : 'أقصر الطرق: ' + ends.map(v => B(`${P(v)} = <b>${d.W[v]}</b>`)).join('، و ') + '.' });
    return st;
  }
  function Dij({ ar }) {
    const [k, setK] = useState(0), g = GR[DX[k][0]], d = dijkstra(g), steps = dSteps(g, d), [i, ctl] = useTrace(steps.length, 4200), s = steps[i], r = s.r, W = s.n ? d.rows[s.n - 1].W : Object.fromEntries(g.names.map(v => [v, v === g.start ? 0 : Infinity]));
    const es = s.fin ? mark(s.fin.flatMap(t => { const p = d.path(t); return p.slice(1).map((v, j) => link(g, p[j], v).k); }), 'on') : r ? mark(r.look.map(l => l.k), 'hot', mark(fromEdges(g, r.from), 'on')) : {};
    const ns = s.n ? mark(d.rows[s.n - 1].done, 'in') : {}; if (r) ns[r.u] = 'cur';
    return html`<${Frame} ar=${ar} en=${s.en} a=${s.ar} bar=${html`<${Bar} steps=${steps} i=${i} ctl=${ctl} />`}>
      <${Chips} items=${DX.map(x => x[1])} on=${k} pick=${j => { setK(j); ctl.replay(); }} cols=${3} />
      <${Graph} g=${g} es=${es} ns=${ns} lab=${Object.fromEntries(g.names.map(v => [v, inf(W[v])]))} chg=${r ? r.look.filter(l => l.take).map(l => l.v) : []} />
      <${DTable} g=${g} d=${d} upto=${s.n} />
    </${Frame}>`;
  }

  /* ── section 5: read the path backwards from any point ── */
  function Path({ ar }) {
    const [k, setK] = useState(0), g = GR[DX[k][0]], d = dijkstra(g), [t, setT] = useState('f'), end = g.names.includes(t) ? t : g.end || g.names[g.names.length - 1], p = d.path(end), back = [...p].reverse(), gone = d.from[end].slice(0, -1);
    const en = end === g.start ? `${end} is the start: weight 0, no previous point. Tap another point.` : `${back.slice(0, -1).map((v, j) => `${v} came from ${back[j + 1]}`).join(', ')}. Path: <b>${p.join(' → ')}</b>, length <b>${d.W[end]}</b>.${gone.length ? ` (${end} first came from ${gone.join(', then ')}: crossed out.)` : ''}`;
    const a = end === g.start ? `النقطة ${end} هي البداية: وزنها 0 ومش جاية من حد. دوس على نقطة تانية.` : `${back.slice(0, -1).map((v, j) => `${j ? 'و' : ''}النقطة ${v} جاية من ${back[j + 1]}`).join('، ')}. الطريق: ${B('<b>' + p.join(' → ') + '</b>')} وطوله <b>${d.W[end]}</b>.${gone.length ? ` والنقطة ${end} كانت الأول من ${gone.join(' وبعدها ')}، ${gone.length > 1 ? 'والاتنين اتشطبوا' : 'والحرف ده اتشطب'}.` : ''}`;
    return html`<${Frame} ar=${ar} en=${en} a=${a}>
      <${Chips} items=${DX.map(x => x[1])} on=${k} pick=${j => { const q = GR[DX[j][0]]; setK(j); setT(q.end || 'C'); }} cols=${3} />
      <${Graph} g=${g} es=${mark(p.slice(1).map((v, j) => link(g, p[j], v).k), 'on')} ns=${{ ...mark(p, 'in'), [end]: 'cur' }} lab=${Object.fromEntries(g.names.map(v => [v, d.W[v]]))} tapN=${setT} label="Tap a point to read its shortest path" />
      <${FTable} g=${g} from=${d.from} hit=${p} />
    </${Frame}>`;
  }

  /* ── section 7: shortest edge first ── */
  const KX = [['m1', 'Slide 1'], ['m2', 'Slide 2'], ['m25', 'Final 24/25'], ['m24', 'Final 23/24'], ['m23', 'CS205 23/24'], ['f26', 'Final 2026']];
  function Mst({ ar }) {
    const [k, setK] = useState(0), g = GR[KX[k][0]], r = kruskal(g), n = g.names.length, last = r.rows.findIndex(x => x.T.length === n - 1), use = r.rows.slice(0, last + 1);
    const steps = [{ en: `Sort the edges, shortest first. ${n} points need ${n - 1} edges.`, ar: `رتّب الخطوط من الأقصر للأطول. عندنا ${n} نقط يعني محتاجين ${n - 1} خطوط.` },
      ...use.map((x, j) => x.take ? { en: `<b>${x.e.k} (${x.e.w}): take it.</b> ${x.T.length} of ${n - 1} edges${j === last ? ': all points are connected, <b>stop</b>' : ''}.`, ar: `الخط ${B(`<b>${x.e.k} (${x.e.w})</b>`)}: <b>ناخده</b>. بقى معانا ${x.T.length} من ${n - 1}${j === last ? '، وكل النقط اتوصلت: <b>نقف</b>' : ''}.` } : { en: `<b>${x.e.k} (${x.e.w}): skip.</b> ${x.e.a} and ${x.e.b} are already connected (${x.cycle.join('-')}), so it closes a cycle.`, ar: `الخط ${B(`<b>${x.e.k} (${x.e.w})</b>`)}: <b>نسيبه</b>. الطرفين متوصلين أصلًا ${B('(' + x.cycle.join('-') + ')')} فهيقفل cycle.` }),
      { en: `<b>Length = ${r.T.map(e => e.w).join(' + ')} = ${r.len}.</b> ${use.length < g.e.length ? 'The longer edges are not needed.' : ''}`, ar: `الطول: ${B(`${r.T.map(e => e.w).join(' + ')} = <b>${r.len}</b>`)}.${use.length < g.e.length ? ' الخطوط الأطول مش محتاجينها.' : ''}` }];
    const [i, ctl] = useTrace(steps.length, 2800), es = {}, fin = i === steps.length - 1;
    use.slice(0, i).forEach((x, j) => { es[x.e.k] = x.take ? 'on' : 'skip'; if (j === i - 1 && !fin && !x.take) es[x.e.k] = 'hot'; }); if (fin) g.e.forEach(e => { if (es[e.k] !== 'on') es[e.k] = 'skip'; });
    const T = i ? use[Math.min(i, use.length) - 1].T : [];
    return html`<${Frame} ar=${ar} en=${steps[i].en} a=${steps[i].ar} bar=${html`<${Bar} steps=${steps} i=${i} ctl=${ctl} />`}>
      <${Chips} items=${KX.map(x => x[1])} on=${k} pick=${j => { setK(j); ctl.replay(); }} cols=${3} />
      <${Graph} g=${g} es=${es} ns=${mark(T.flatMap(e => [e.a, e.b]), 'in')} />
      <div className="alv8-l">${r.rows.map(x => html`<span key=${x.e.k} className=${es[x.e.k] ? 'alv8-' + es[x.e.k] : ''}>${x.e.k} ${x.e.w}</span>`)}</div>
    </${Frame}>`;
  }

  /* ── section 8: tap the edges yourself. rule 0 = shortest edge first, rule 1 = Prim. Any correct tie is accepted ── */
  function judge(g, rule, T, e) {
    const n = g.names.length, bad = (en, ar) => ({ ok: false, en, ar }), left = g.e.filter(x => !T.includes(x));
    if (T.length === n - 1) return bad(`The tree already has ${n - 1} edges. Stop.`, `الـ tree كملت ${n - 1} خطوط. خلاص.`);
    if (T.includes(e)) return bad(`${e.k} is already in the tree.`, `الخط ${B(e.k)} موجود أصلًا.`);
    const cyc = inside(T, e.a, e.b); if (cyc) return bad(`${e.k} closes a cycle: ${cyc.join('-')}-${cyc[0]}.`, `الخط ${B(e.k)} هيقفل cycle: ${B(cyc.join('-') + '-' + cyc[0])}`);
    const inT = new Set([g.start, ...T.flatMap(x => [x.a, x.b])]);
    if (rule && inT.has(e.a) === inT.has(e.b)) return bad(`Prim: ${e.a} and ${e.b} are both outside the tree. One end must be inside.`, `في Prim لازم طرف يبقى جوه. هنا ${e.a} و ${e.b} الاتنين بره.`);
    const ok = left.filter(x => rule ? inT.has(x.a) !== inT.has(x.b) : !inside(T, x.a, x.b)), min = sorted(ok)[0];
    if (e.w > min.w) return bad(`${e.k} is ${e.w}, but a cheaper edge is allowed. Look again.`, `الخط ${B(e.k)} وزنه ${e.w}، وفيه أرخص منه مسموح. بص تاني.`);
    return { ok: true, T: [...T, e] };
  }
  const RX = [['m2', 'Slide 2'], ['m1', 'Slide 1'], ['m24', 'Final 23/24'], ['prM', 'Practice']];
  function Pick({ ar }) {
    const [k, setK] = useState(0), [rule, setRule] = useState(0), [T, setT] = useState([]), [m, setM] = useState(null), g = GR[RX[k][0]], n = g.names.length, clear = () => { setT([]); setM(null); }, done = T.length === n - 1;
    const tap = e => { const q = judge(g, rule, T, e); if (q.ok) { setT(q.T); setM(null); } else setM(q); };
    const start = rule ? [`Prim from ${g.start}: tap the cheapest edge between an inside and an outside point.`, `ابدأ Prim من ${g.start}: دوس على أرخص خط بين نقطة جوه ونقطة بره.`] : ['Tap the shortest edge that closes no cycle.', 'دوس على أقصر خط مش بيقفل cycle.'];
    const txt = m ? ['<b>No.</b> ' + m.en, '<b>لأ.</b> ' + m.ar] : done ? [`<b>Done: ${T.map(e => e.w).join(' + ')} = ${total(T)}.</b>`, `خلصت: ${B(`${T.map(e => e.w).join(' + ')} = <b>${total(T)}</b>`)}`] : T.length ? [`Good. ${T.length} of ${n - 1} edges, sum ${total(T)}. ${start[0]}`, `تمام. معاك ${T.length} من ${n - 1} والمجموع ${total(T)}. ${start[1]}`] : start;
    return html`<${Frame} ar=${ar} en=${txt[0]} a=${txt[1]} bar=${html`<div className="fig-bar"><span className="grow"></span><button className="fig-btn" disabled=${!T.length} onClick=${() => { setT(T.slice(0, -1)); setM(null); }}>Undo</button><button className="fig-btn" onClick=${clear}>Clear</button></div>`}>
      <${Chips} items=${['Shortest edge first', 'Prim']} on=${rule} pick=${j => { setRule(j); clear(); }} />
      <${Chips} items=${RX.map(x => x[1])} on=${k} pick=${j => { setK(j); clear(); }} />
      <${Graph} g=${g} tapE=${tap} es=${mark(T.map(e => e.k), 'on')} ns=${{ ...(rule ? { [g.start]: 'in' } : {}), ...mark(T.flatMap(e => [e.a, e.b]), 'in') }} />
      <div className="alv8-l"><b className="alv8-l0">Taken:</b>${T.map(e => html`<span key=${e.k} className="alv8-on">${e.k} ${e.w}</span>`)}</div>
    </${Frame}>`;
  }

  /* ── section 9: Prim ── */
  const PX = [['m1', 'Slide 1'], ['s3', 'Sheet 4'], ['f26', 'Final 2026'], ['prM', 'Practice']];
  function Prim({ ar }) {
    const [k, setK] = useState(0), g = GR[PX[k][0]], r = prim(g), n = g.names.length;
    const steps = [{ en: `Put the start <b>${g.start}</b> in the tree. All the other points are outside.`, ar: `حط البداية <b>${g.start}</b> جوه الـ tree. كل النقط التانية بره.` }];
    r.rows.forEach((x, j) => { steps.push({ q: 0, j, en: `Candidates (one end inside, one outside). The cheapest is <b>${x.e.k} = ${x.e.w}</b>.`, ar: `المرشحين: طرف جوه وطرف بره. الأرخص هو ${B(`<b>${x.e.k} = ${x.e.w}</b>`)}.` }); steps.push({ q: 1, j, en: `Take it: <b>${x.v}</b> enters the tree. Length so far: ${total(r.T.slice(0, j + 1))}.`, ar: `ناخده، فالنقطة <b>${x.v}</b> دخلت. الطول لحد دلوقتي ${total(r.T.slice(0, j + 1))}.` }); });
    steps.push({ fin: 1, en: `<b>MST: ${r.T.map((e, j) => r.rows[j].u + '-' + r.rows[j].v).join(', ')}. Length = ${r.T.map(e => e.w).join(' + ')} = ${r.len}.</b>`, ar: `الـ MST: ${B(r.T.map((e, j) => r.rows[j].u + '-' + r.rows[j].v).join(', '))} والطول ${B(`${r.T.map(e => e.w).join(' + ')} = <b>${r.len}</b>`)}.` });
    const [i, ctl] = useTrace(steps.length, 2600), s = steps[i], x = s.fin || i === 0 ? null : r.rows[s.j], took = s.fin ? n - 1 : x ? s.j + s.q : 0, tree = r.tree.slice(0, took + 1), es = {};
    if (x && !s.q) x.cand.forEach(e => { es[e.k] = 'hot'; }); g.e.forEach(e => { if (tree.includes(e.a) && tree.includes(e.b)) es[e.k] = 'skip'; }); r.T.slice(0, took).forEach(e => { es[e.k] = 'on'; });
    const cand = x && !s.q ? x.cand : [];
    return html`<${Frame} ar=${ar} en=${s.en} a=${s.ar} bar=${html`<${Bar} steps=${steps} i=${i} ctl=${ctl} />`}>
      <${Chips} items=${PX.map(q => q[1])} on=${k} pick=${j => { setK(j); ctl.replay(); }} />
      <${Graph} g=${g} es=${es} ns=${{ ...mark(tree, 'in'), ...(x && s.q ? { [x.v]: 'cur' } : {}) }} />
      <div className="alv8-l"><b className="alv8-l0">Tree:</b><span>${tree.join(' ')}</span></div>
      <div className="alv8-l" style=${{ minHeight: '53px', alignContent: 'flex-start' }}><b className="alv8-l0">${cand.length ? 'Candidates:' : 'Taken:'}</b>${cand.length ? cand.map((e, j) => html`<span key=${e.k} className=${j ? '' : 'alv8-hot'}>${e.k} ${e.w}</span>`) : r.T.slice(0, took).map(e => html`<span key=${e.k} className="alv8-on">${e.k} ${e.w}</span>`)}</div>
    </${Frame}>`;
  }

  /* ── section 13: the tree is not a map of shortest paths ── */
  function Trap({ ar }) {
    const [k, setK] = useState(0), KS = [['m1', 'Slide 1'], ['slide', 'Dijkstra graph'], ['f26', 'Final 2026']], g = GR[KS[k][0]], [p, setP] = useState(['A', 'B']), T = kruskal(g).T, tp = inside(T, p[0], p[1]), d = dijkstra(g, p[0]), sp = d.path(p[1]);
    const keys = q => q.slice(1).map((v, j) => link(g, q[j], v).k), tl = keys(tp).reduce((a, x) => a + g.e.find(e => e.k === x).w, 0), sl = d.W[p[1]], same = tl === sl;
    const en = `From ${p[0]} to ${p[1]}. In the tree: ${tp.join('-')} = <b>${tl}</b>. Shortest path (dashed): ${sp.join('-')} = <b>${sl}</b>. ${same ? 'Here they are equal, but do not count on it.' : '<b>The tree path is longer.</b>'}`;
    const a = `من ${p[0]} لـ ${p[1]}: طريق الـ tree هو ${B(`${tp.join('-')} = <b>${tl}</b>`)}، وأقصر طريق (المتقطع) هو ${B(`${sp.join('-')} = <b>${sl}</b>`)}. ${same ? 'هنا اتساووا، بس متعتمدش على كده.' : '<b>طريق الـ tree أطول.</b>'}`;
    return html`<${Frame} ar=${ar} en=${en} a=${a}>
      <${Chips} items=${KS.map(x => x[1])} on=${k} pick=${j => { const q = GR[KS[j][0]].names; setK(j); setP(j === 1 ? ['a', 'f'] : [q[0], j ? 'C' : 'B']); }} />
      <${Graph} g=${g} es=${{ ...mark(T.map(e => e.k), 'on'), ...mark(keys(sp).filter(x => !T.some(e => e.k === x)), 'hot') }} ns=${mark(p, 'cur')} tapN=${v => { if (v !== p[1]) setP([p[1], v]); }} label="Tap a point to compare its tree path with its shortest path" />
      <div className="alv8-l"><span className="alv8-on">thick = MST (length ${total(T)})</span><span className="alv8-hot">dashed = shortest path</span></div>
    </${Frame}>`;
  }

  /* ── section 11: BFS with its queue ── */
  const BX = [['bfs', 'Slides, 24/25'], ['bfs24', 'Final 23/24'], ['prB', 'Practice']];
  const Row = ({ t, items, first }) => html`<div><span>${t}</span><span className="alv8-r">${items.map((v, j) => html`<i key=${v} className=${first === 'q' ? (j ? '' : 'alv8-f') : 'alv8-v'}>${v}</i>`)}</span></div>`;
  function bSteps(g, b) {
    const s = g.start, st = [{ n: 0, q: [s], o: [], en: `Put the start <b>${s}</b> in the queue and mark it.`, ar: `حط البداية <b>${s}</b> في الـ queue وعلّم عليها.` }];
    b.rows.forEach((r, i) => st.push({ n: i + 1, r, q: r.next, o: r.order, en: `Take the front: <b>visit ${r.u}</b>. ${r.add.length ? 'Add ' + r.add.join(', ') + ' at the back.' : r.old.length ? 'Nothing to add.' : `${r.u} has no arrow going out, so it adds nothing.`}${r.old.length ? ` ${r.old.join(', ')} ${r.old.length > 1 ? 'are' : 'is'} old (added before).` : ''}`, ar: `طلّع اللي في الأول و<b>زور ${r.u}</b>. ${r.add.length ? 'ضيف ' + B(r.add.join(', ')) + ' في الآخر.' : r.old.length ? 'مفيش حاجة تتضاف.' : `مفيش سهم خارج من ${r.u} فمش بتضيف حاجة.`}${r.old.length ? ` أما ${B(r.old.join(', '))} فقديمة، دخلت قبل كده.` : ''}` }));
    st.push({ n: b.rows.length, q: [], o: b.order, fin: 1, en: `The queue is empty. <b>Visiting order: ${b.order.join(' ')}.</b> The thick arrows are the BFS tree.`, ar: `الـ queue فضيت. ترتيب الزيارة: ${B('<b>' + b.order.join(' ') + '</b>')}. والأسهم التخينة هي شجرة الـ BFS.` });
    return st;
  }
  function Bfs({ ar }) {
    const [k, setK] = useState(0), g = GR[BX[k][0]], b = bfs(g), steps = bSteps(g, b), [i, ctl] = useTrace(steps.length, 3000), s = steps[i], par = s.r ? s.r.par : s.fin ? b.par : {};
    const es = mark(Object.keys(par).filter(v => par[v]).map(v => link(g, par[v], v).k), 'on'); if (s.r) s.r.old.forEach(v => { es[link(g, s.r.u, v).k] = 'hot'; });
    return html`<${Frame} ar=${ar} en=${s.en} a=${s.ar} bar=${html`<${Bar} steps=${steps} i=${i} ctl=${ctl} />`}>
      <${Chips} items=${BX.map(x => x[1])} on=${k} pick=${j => { setK(j); ctl.replay(); }} />
      <${Graph} g=${g} es=${es} ns=${{ ...mark(s.q, 'wait'), ...mark(s.o, 'in'), ...(s.r ? { [s.r.u]: 'cur' } : {}) }} />
      <div className="alv8-q"><${Row} t="Queue" items=${s.q} first="q" /><${Row} t="Visited" items=${s.o} /></div>
    </${Frame}>`;
  }

  /* ── section 12: the BFS tree by levels, and the DFS tree of the same graph ── */
  function layout(g, b) { const kids = v => b.order.filter(x => b.par[x] === v), X = {}; let c = 0; const go = v => { const q = kids(v); if (!q.length) X[v] = c++; else { q.forEach(go); X[v] = (X[q[0]] + X[q[q.length - 1]]) / 2; } }; go(b.order[0]); const deep = Math.max(...Object.values(b.lev)); return { X, c, deep }; }
  function Tree({ ar }) {
    const [m, setM] = useState(0), g = GR.bfs, b = m ? dfs(g) : bfs(g), L = layout(g, b), n = b.order.length, gap = m ? 40 : 52, xy = v => [84 + (L.c > 1 ? L.X[v] * 180 / (L.c - 1) : 90), 22 + b.lev[v] * gap], [i, ctl] = useTrace(n, 1500), on = b.order.slice(0, i + 1), v = b.order[i], pa = b.par[v];
    const kinds = m ? 'DFS' : 'BFS', steps = b.order.map((u, j) => j);
    const en = `<b>${kinds}: ${on.join(' ')}</b>. ` + (pa ? `${v} hangs under ${pa}, ${m ? 'the point it was reached from' : 'the point that added it to the queue'}.` : `${v} is the root, level 0.`) + (i === n - 1 ? m ? ' It goes deep first and uses a stack. ‡' : ` H is on level ${b.lev.H}: at least ${b.lev.H} edges from A.` : '');
    const a = `ترتيب الـ ${kinds}: ${B('<b>' + on.join(' ') + '</b>')}. ` + (pa ? `النقطة ${v} تحت ${pa}، ${m ? 'لأننا وصلنا لها منها' : 'لأنها اللي ضافتها في الـ queue'}.` : `النقطة ${v} هي الجذر، المستوى 0.`) + (i === n - 1 ? m ? ' بينزل لآخر الطريق الأول وبيستخدم stack. ‡' : ` النقطة H في المستوى ${b.lev.H}: يعني أقل عدد خطوط من A هو ${b.lev.H}.` : '');
    return html`<${Frame} ar=${ar} en=${en} a=${a} bar=${html`<${Bar} steps=${steps} i=${i} ctl=${ctl} />`}>
      <${Chips} items=${['BFS tree (queue)', 'DFS tree (stack) ‡']} on=${m} pick=${j => { setM(j); ctl.replay(); }} />
      <svg className="alv8-svg" viewBox=${`0 0 310 ${44 + L.deep * gap}`} role="img" aria-label=${kinds + ' tree: ' + b.order.filter(q => b.par[q]).map(q => b.par[q] + ' to ' + q).join(', ')}>
        ${Array.from({ length: L.deep + 1 }, (_, j) => html`<g key=${'l' + j}><line x1="60" x2="306" y1=${22 + j * gap} y2=${22 + j * gap} style=${{ stroke: 'var(--line)', strokeDasharray: '3 5' }} /><text x="26" y=${27 + j * gap} style=${{ fontSize: '14px', fontWeight: 500 }}>level ${j}</text></g>`)}
        ${on.filter(q => b.par[q]).map(q => { const [x1, y1] = xy(b.par[q]), [x2, y2] = xy(q); return html`<g key=${'e' + q} className="alv8-e alv8-on"><line x1=${x1} y1=${y1} x2=${x2} y2=${y2} style=${{ strokeWidth: 3 }} /></g>`; })}
        ${on.map(q => { const [x, y] = xy(q); return html`<g key=${q} className=${'alv8-n ' + (q === v ? 'alv8-cur' : 'alv8-in')}><circle cx=${x} cy=${y} r=${R} /><text x=${x} y=${y + 5}>${q}</text></g>`; })}
      </svg>
    </${Frame}>`;
  }

  window.ALG8 = { GR, dijkstra, kruskal, prim, bfs, dfs, cell, link, inside, sorted, total, inf, judge, Graph, DTable, FTable, mark, fromEdges, out };
  window.FIGS = Object.assign(window.FIGS || {}, { 'al-8-matrix': Matrix, 'al-8-dij': Dij, 'al-8-path': Path, 'al-8-mst': Mst, 'al-8-pick': Pick, 'al-8-prim': Prim, 'al-8-trap': Trap, 'al-8-bfs': Bfs, 'al-8-tree': Tree });
})();

/* ── part L9 ── */
// Analysis of Algorithms visuals, Lecture 9 (exam topics without slides): the call tree of F(5), DP against greedy on the slides' graph, the hash machine,
// Rabin-Karp window by window, the rolling hash, the map of P and NP, a 3-CNF formula with switches, building the clique graph, and finding a clique by hand.
// Every number, edge and clique is computed here from the strings and the clauses.
(function () {
  const { useState, useEffect } = React;
  const { html, Cap, calm } = window.FIGKIT;
  const CSS = `
.alv9-w{ max-width:420px; margin:0 auto; color:var(--ink); display:grid; gap:8px; } .alv9-w > *{ min-width:0; }
.alv9-tabs{ display:grid; gap:5px; } .alv9-tabs button{ min-width:0; font:700 .8rem/1.15 var(--body); min-height:34px; padding:3px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.alv9-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.alv9-tabs.alv9-mono button{ font-family:var(--mono); }
.alv9-n{ font:600 .78rem/1 var(--body); color:var(--graphite); font-variant-numeric:tabular-nums; }
.fig-stage .alv9-svg{ display:block; width:100%; max-width:360px; height:auto; margin:0 auto; }
.alv9-svg text{ font:700 15px/1 var(--mono); text-anchor:middle; fill:var(--ink); } .alv9-svg text.alv9-b{ font-family:var(--body); }
.alv9-svg .alv9-nd{ fill:var(--paper); stroke:var(--graphite); stroke-width:1.8; } .alv9-svg .alv9-e{ stroke:var(--graphite); stroke-width:1.4; fill:none; opacity:.55; } .alv9-svg .alv9-hd{ fill:var(--graphite); }
.alv9-svg .alv9-on{ fill:var(--fig-s); stroke:var(--fig-s); } .alv9-svg text.alv9-ont{ fill:#fff; } .alv9-svg .alv9-sv{ stroke:var(--ok); stroke-width:3; } .alv9-svg .alv9-gh{ opacity:.18; }
.alv9-svg .alv9-eon{ stroke:var(--fig-k); stroke-width:3.4; opacity:1; } .alv9-svg .alv9-ebad{ stroke:var(--pen); stroke-width:2.6; stroke-dasharray:5 4; opacity:1; } .alv9-svg .alv9-hon{ fill:var(--fig-k); } .alv9-svg .alv9-efar{ opacity:.16; }
.alv9-svg .alv9-tap{ cursor:pointer; } .alv9-svg .alv9-tap:focus-visible circle{ stroke-width:4; } .alv9-svg .alv9-grp{ fill:none; stroke:var(--line); stroke-width:1.6; stroke-dasharray:4 4; }
.alv9-cells{ display:grid; gap:4px; } .alv9-cells > div{ min-width:0; text-align:center; } .alv9-cells b{ display:grid; place-items:center; height:34px; border-radius:7px; border:1.6px solid var(--line); background:var(--paper); font:700 1.05rem/1 var(--mono); }
.alv9-cells small{ display:block; font:600 .75rem/1.3 var(--mono); color:var(--graphite); } .alv9-cells b.alv9-in{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 18%, var(--paper)); } .alv9-cells b.alv9-out{ border-color:var(--pen); border-style:dashed; color:var(--pen); } .alv9-cells b.alv9-new{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 18%, var(--paper)); } .alv9-cells b.alv9-no{ border-color:var(--pen); background:color-mix(in srgb, var(--pen) 14%, var(--paper)); }
.alv9-t{ display:grid; border:1.4px solid var(--line); border-radius:8px; overflow:hidden; background:var(--paper); font:600 .82rem/1.25 var(--mono); } .alv9-t > span{ padding:3px 5px; min-height:22px; box-sizing:border-box; text-align:center; font-variant-numeric:tabular-nums; } .alv9-t > span.alv9-h{ font:700 .76rem/1.25 var(--body); color:var(--graphite); background:var(--paper-2); } .alv9-t > span.alv9-cur{ background:color-mix(in srgb, var(--fig-k) 20%, var(--paper)); } .alv9-t > span.alv9-hit{ background:color-mix(in srgb, var(--ok) 22%, var(--paper)); }
.alv9-m{ display:grid; gap:4px; } .alv9-m > div{ display:grid; grid-template-columns:minmax(0,1fr) auto; gap:8px; align-items:center; border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:5px 9px; font:600 .84rem/1.3 var(--mono); } .alv9-m > div b{ font-weight:800; } .alv9-m > div.alv9-wait{ opacity:.3; border-style:dashed; } .alv9-m > div.alv9-now{ border-color:var(--fig-k); box-shadow:0 0 0 1.5px var(--fig-k); }
.alv9-cl{ display:grid; gap:5px; } .alv9-cl > div{ display:grid; grid-template-columns:30px repeat(3, minmax(0,1fr)) 34px; gap:5px; align-items:center; font:700 .92rem/1 var(--mono); text-align:center; } .alv9-cl i{ font-style:normal; border:1.6px solid var(--line); border-radius:7px; padding:7px 2px; background:var(--paper); color:var(--graphite); } .alv9-cl i.alv9-1{ border-color:var(--ok); color:var(--ink); background:color-mix(in srgb, var(--ok) 20%, var(--paper)); }
.alv9-cl b.alv9-1{ color:var(--ok); } .alv9-cl b.alv9-0{ color:var(--pen); }
.alv9-ck{ display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:5px; text-align:center; font:700 .84rem/1.25 var(--mono); } .alv9-ck > span{ border:1.5px solid var(--line); border-radius:7px; padding:5px 2px; background:var(--paper); min-height:20px; } .alv9-ck > span.alv9-1{ border-color:var(--ok); }
`;
  if (!document.getElementById('alv9-css')) { const s = document.createElement('style'); s.id = 'alv9-css'; s.textContent = CSS; document.head.appendChild(s); }
  const cx = (...a) => a.filter(Boolean).join(' '), B = s => `<bdi dir="ltr">${s}</bdi>`, LT = s => `<span class="ltr">${s}</span>`;
  const Tabs = ({ list, i, set, cols, label, mono }) => html`<div className=${cx('alv9-tabs', mono && 'alv9-mono')} role="group" aria-label=${label} style=${{ gridTemplateColumns: `repeat(${cols || list.length}, minmax(0,1fr))` }}>${list.map((x, j) => html`<button key=${j} aria-pressed=${String(i === j)} onClick=${() => set(j)}>${x}</button>`)}</div>`;
  const Frame = ({ en, a, ar, bar, children }) => html`<figure className="fig"><div className="fig-stage"><div className="alv9-w" dir="ltr">${children}</div></div><${Cap} en=${en} ar=${a} showAr=${ar} />${bar}</figure>`;
  function useRun(n, ms = 2600) {
    const [i, setI] = useState(calm() ? 1e6 : 0), [play, setPlay] = useState(!calm()), j = Math.min(i, n - 1);
    useEffect(() => { if (!play) return; if (j >= n - 1) { setPlay(false); return; } const t = setTimeout(() => setI(j + 1), ms); return () => clearTimeout(t); }, [j, play, n]);
    return [j, { go: k => { setPlay(false); setI(k); }, replay: () => { setI(0); setPlay(!calm()); }, reset: () => { setI(calm() ? 1e6 : 0); setPlay(!calm()); } }];
  }
  const RunBar = ({ n, i, ctl }) => html`<div className="fig-bar"><span className="alv9-n">Step ${i + 1} / ${n}</span><span className="grow"></span>
    <button className="fig-btn" onClick=${() => ctl.go(Math.max(0, i - 1))} disabled=${i === 0} aria-label="Previous step">‹ Back</button>
    <button className="fig-btn" onClick=${() => ctl.go(Math.min(n - 1, i + 1))} disabled=${i === n - 1} aria-label="Next step">Next ›</button>
    <button className="fig-btn" onClick=${ctl.replay} aria-label="Replay">↻</button></div>`;
  const tapOn = (f, label, on) => ({ role: 'button', tabIndex: 0, 'aria-label': label, 'aria-pressed': String(!!on), className: 'alv9-tap', onClick: f, onKeyDown: e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(); } } });

  /* ── section 2: the call tree of F(5), with and without saved answers ── */
  const TREE = (() => { let x = 0; const all = []; const mk = (n, d, p) => { const v = { n, d, p }; if (n > 1) v.l = mk(n - 1, d + 1, v); v.x = 13 + 19.8 * x++; if (n > 1) v.r = mk(n - 2, d + 1, v); all.push(v); return v; }; mk(5, 0, null); return all; })();
  const MEMO = (() => { const st = new Map(), done = new Set(); const go = v => { if (v.n > 1 && done.has(v.n)) { st.set(v, 'saved'); return; } st.set(v, 'run'); if (v.n > 1) { go(v.l); go(v.r); done.add(v.n); } }; go(TREE.find(v => !v.p)); return st; })();
  function Fib({ ar }) {
    const [m, setM] = useState(0), [k, setK] = useState(3), live = v => !m || MEMO.has(v), cnt = n => TREE.filter(v => v.n === n && live(v)).length, total = TREE.filter(live).length, c = cnt(k), y = v => 18 + v.d * 36;
    const adds = TREE.filter(v => v.n > 1 && MEMO.get(v) === 'run').length, times = c === 1 ? 'once' : c + ' times';
    return html`<${Frame} ar=${ar} en=${m ? `With saved answers: only <b>${total} calls</b> and ${adds} additions. A green ring means the answer was <b>read from the table</b>, so nothing under it runs. ‡` : `Plain recursion: <b>${total} calls</b> for F(5). F(${k}) is called <b>${times}</b>. ‡`}
      a=${m ? `لما نحفظ الإجابات: <b>${total} نداءات</b> بس و ${adds} عمليات جمع. الدايرة الخضرا يعني الإجابة <b>اتقرت من الجدول</b>، واللي تحتها مش بيشتغل. ‡` : `الـ recursion العادية: <b>${total} نداء</b> عشان ${B('F(5)')}. و ${B(`F(${k})`)} اتنادت <b>${c === 1 ? 'مرة واحدة' : c === 2 ? 'مرتين' : c + ' مرات'}</b>. ‡`}>
      <${Tabs} list=${['Plain recursion', 'Save the answers']} i=${m} set=${setM} label="Method" />
      <svg className="alv9-svg" viewBox="0 0 304 180" role="img" aria-label="Tree of the calls made by F(5)">
        ${TREE.filter(v => v.p).map((v, j) => html`<line key=${'e' + j} x1=${v.p.x} y1=${y(v.p)} x2=${v.x} y2=${y(v)} className=${cx('alv9-e', !live(v) && 'alv9-gh')} />`)}
        ${TREE.map((v, j) => html`<g key=${j} className=${live(v) ? '' : 'alv9-gh'}><circle cx=${v.x} cy=${y(v)} r="12.5" className=${cx('alv9-nd', v.n === k && live(v) && 'alv9-on', m && MEMO.get(v) === 'saved' && 'alv9-sv')} /><text x=${v.x} y=${y(v) + 5} className=${v.n === k && live(v) ? 'alv9-ont' : ''}>${v.n}</text></g>`)}
      </svg>
      <${Tabs} mono=${true} list=${[5, 4, 3, 2, 1, 0].map(n => `F${n} ×${cnt(n)}`)} i=${5 - k} set=${j => setK(5 - j)} cols=${3} label="Highlight the calls of one number" />
    </${Frame}>`;
  }

  /* ── section 3: the slides' graph. DP tries every arrow but solves each state once; greedy follows one path ── */
  const PG = { 1: [2, 5, 8], 2: [3, 6], 5: [3, 6], 8: [6, 9], 3: [4, 7], 6: [4, 7, 0], 9: [0] };
  const PP = { 1: [22, 96], 2: [104, 30], 5: [104, 96], 8: [104, 162], 3: [194, 30], 6: [194, 96], 9: [194, 162], 4: [282, 30], 7: [282, 96], 0: [282, 162] };
  const DP = (() => { const out = [], done = new Set(); const go = v => { for (const w of PG[v] || []) { const saved = done.has(w); out.push({ v, w, saved }); if (!saved) { done.add(w); go(w); } } }; go(1); return out; })();
  const GR = [[1, 2], [2, 6], [6, 0]].map(([v, w]) => ({ v, w, saved: false }));
  function Path({ ar }) {
    const [m, setM] = useState(0), S = m ? GR : DP, [i, ctl] = useRun(S.length + 1, 1800), done = S.slice(0, i), cur = done[i - 1], solved = new Set([1, ...done.map(s => s.w)]), saves = done.filter(s => s.saved).length, end = i === S.length;
    const en = !i ? (m ? '<b>Greedy:</b> one local choice only per step. Start from 1.' : '<b>DP:</b> go in every possible path, but never repeat a calculation. Start from 1.') : end ? (m ? 'Greedy found <b>{1, 2, 6, 0}</b> in 3 steps: one of the optimal solutions. It never looked at the rest.' : `Every arrow was tried, but each state was solved <b>once</b>: a saved answer was used <b>${saves} times</b>.`) : m ? `"I am sure it is <b>${cur.w}</b>". The next step is a new subproblem.` : cur.saved ? `Try ${cur.v}: try ${cur.w} is already <b>COMPUTED</b>. Use the saved answer.` : `Try ${cur.v}: try <b>${cur.w}</b>. New state: solve it and save the answer.`;
    const a = !i ? (m ? 'الـ <b>greedy</b>: اختيار واحد بس في كل خطوة. ابدأ من 1.' : 'الـ <b>DP</b>: امشي في كل الطرق بس متعيدش أي حساب. ابدأ من 1.') : end ? (m ? `الـ greedy وصل لـ ${B('<b>{1, 2, 6, 0}</b>')} في 3 خطوات: واحد من الحلول المثالية. وما بصش على الباقي خالص.` : `كل الأسهم اتجربت بس كل state اتحلت <b>مرة واحدة</b>: واستخدمنا إجابة محفوظة <b>${saves} مرات</b>.`) : m ? `اختار <b>${cur.w}</b> وهو متأكد. والخطوة الجاية subproblem جديدة.` : cur.saved ? `من ${cur.v} نجرب ${cur.w}: دي <b>COMPUTED</b> من قبل، فخد الإجابة المحفوظة.` : `من ${cur.v} نجرب <b>${cur.w}</b>: جديدة، نحلها ونحفظ إجابتها.`;
    return html`<${Frame} ar=${ar} en=${en} a=${a} bar=${html`<${RunBar} n=${S.length + 1} i=${i} ctl=${ctl} />`}>
      <${Tabs} list=${['DP', 'Greedy']} i=${m} set=${j => { setM(j); ctl.reset(); }} label="Method" />
      <svg className="alv9-svg" viewBox="0 0 304 190" role="img" aria-label="States 1 to 9 and 0 with their arrows">
        ${Object.keys(PG).flatMap(v => PG[v].map(w => { const p = PP[v], q = PP[w], L = Math.hypot(q[0] - p[0], q[1] - p[1]), ux = (q[0] - p[0]) / L, uy = (q[1] - p[1]) / L, x2 = q[0] - ux * 19, y2 = q[1] - uy * 19, now = cur && !end && cur.v === +v && cur.w === w, was = done.some(s => s.v === +v && s.w === w);
          return html`<g key=${v + '-' + w} className=${was || !i ? '' : 'alv9-efar'}><line x1=${p[0] + ux * 17} y1=${p[1] + uy * 17} x2=${x2 - ux * 5} y2=${y2 - uy * 5} className=${cx('alv9-e', (now || (m && was)) && 'alv9-eon')} /><path d=${`M${x2} ${y2}L${x2 - ux * 9 - uy * 5} ${y2 - uy * 9 + ux * 5}L${x2 - ux * 9 + uy * 5} ${y2 - uy * 9 - ux * 5}Z`} className=${cx('alv9-hd', (now || (m && was)) && 'alv9-hon')} /></g>`; }))}
        ${Object.keys(PP).map(v => { const [x, y] = PP[v], now = cur && !end && cur.w === +v; return html`<g key=${v}><circle cx=${x} cy=${y} r="16" className=${cx('alv9-nd', solved.has(+v) && 'alv9-sv', now && 'alv9-on')} /><text x=${x} y=${y + 5} className=${now ? 'alv9-ont' : ''}>${v}</text></g>`; })}
      </svg>
    </${Frame}>`;
  }

  /* ── Rabin-Karp: one place for the arithmetic ── */
  const code = (ch, base) => ch.charCodeAt(0) - 97 + base, val = (s, base) => [...s].reduce((h, c) => h * 26 + code(c, base), 0), mod = v => ((v % 100) + 100) % 100;
  const windows = (T, m) => Array.from({ length: T.length - m + 1 }, (_, s) => T.slice(s, s + m));

  /* ── section 5: the hash machine ── */
  function Hash({ ar }) {
    const [w, setW] = useState('bba'), [b, setB] = useState(0), base = b ? 1 : 97, v = val(w, base), up = i => setW([...w].map((c, j) => j === i ? 'abcde'[('abcde'.indexOf(c) + 1) % 5] : c).join('')), pw = [676, 26, 1];
    const parts = [...w].map((c, j) => code(c, base) * pw[j]);
    return html`<${Frame} ar=${ar} en=${`H(${w}) = ${parts.join(' + ')} = ${v}, and ${v} mod 100 = <b>${mod(v)}</b>. Tap a letter to change it. ‡`} a=${`المجموع: ${LT(`${parts.join(' + ')} = ${v}`)}وباقي القسمة على 100 هو <b>${mod(v)}</b>. دوس على أي حرف عشان تغيره. ‡`}>
      <${Tabs} list=${['a = 97 (ASCII)', 'a = 1, b = 2, c = 3']} i=${b} set=${setB} label="Value of the letters" />
      <${Tabs} mono=${true} list=${[...w]} i=${-1} set=${up} label="The three letters: tap to change" />
      <div className="alv9-m">${[...w].map((c, j) => html`<div key=${j}><span>${c}: ${code(c, base)} x ${pw[j]}</span><b>${parts[j]}</b></div>`)}
        <div><span>sum</span><b>${v}</b></div><div className="alv9-now"><span>${v} mod 100</span><b>${mod(v)}</b></div></div>
    </${Frame}>`;
  }

  /* ── section 6: Rabin-Karp window by window ── */
  const RK = [{ T: 'ababbac', p: 'bba', base: 97, tab: 'Exam, a = 97' }, { T: 'ababbac', p: 'bba', base: 1, tab: 'Exam, a = 1' }, { T: 'aeeab', p: 'ea', base: 1, tab: 'False alarm' }];
  const rkSteps = d => { const hp = mod(val(d.p, d.base)), out = [{ k: 'p' }]; windows(d.T, d.p.length).forEach((w, s) => { out.push({ k: 'h', s, w }); if (mod(val(w, d.base)) === hp) out.push({ k: 'c', s, w, ok: w === d.p }); }); out.push({ k: 'end' }); return out; };
  function Karp({ ar }) {
    const [g, setG] = useState(0), d = RK[g], S = rkSteps(d), hp = mod(val(d.p, d.base)), W = windows(d.T, d.p.length), [i, ctl] = useRun(S.length), q = S[i], m = d.p.length, h = q.w && mod(val(q.w, d.base)), seen = q.k === 'p' ? -1 : q.k === 'end' ? W.length : q.s;
    const hits = W.map((w, s) => mod(val(w, d.base)) === hp ? s : -1).filter(s => s >= 0), real = hits.filter(s => W[s] === d.p), sp = hits.length - real.length;
    const en = q.k === 'p' ? `First the pattern: H(${d.p}) = ${val(d.p, d.base)} mod 100 = <b>${hp}</b>. ‡` : q.k === 'h' ? (h === hp ? `Shift ${q.s}, "${q.w}": <b>${h} = ${hp}</b>. A hit! Now the letters must be compared. ‡` : `Shift ${q.s}, "${q.w}": ${h} is not ${hp}. Surely different, so move one letter. ‡`) : q.k === 'c' ? (q.ok ? `Compare letter by letter: all ${m} are equal. <b>A real match at index ${q.s}.</b> ‡` : `Compare letter by letter: "${q.w}" is not "${d.p}". <b>A spurious hit.</b> Go on. ‡`) : `Found at <b>index ${real[0]}</b> (letter number ${real[0] + 1}). Spurious hits: ${sp}. ‡`;
    const a = q.k === 'p' ? `نبدأ بالكلمة نفسها: ${LT(`H(${d.p}) = ${val(d.p, d.base)} mod 100 = <b>${hp}</b>`)}‡` : q.k === 'h' ? (h === hp ? `عند shift ${q.s}: ${B(`<b>${h} = ${hp}</b>`)}. اتساووا! لازم نقارن الحروف. ‡` : `عند shift ${q.s}: الرقم ${h} مش ${hp}. مختلفين أكيد، اتحرك حرف. ‡`) : q.k === 'c' ? (q.ok ? `قارن حرف حرف: كلهم زي بعض. <b>تطابق حقيقي عند index ${q.s}.</b> ‡` : `قارن حرف حرف: ${B(q.w)} مش ${B(d.p)}. <b>تطابق كداب (spurious hit).</b> كمّل. ‡`) : `موجودة عند <b>index ${real[0]}</b> يعني الحرف رقم ${real[0] + 1}. وعدد التطابقات الكدابة ${sp}. ‡`;
    return html`<${Frame} ar=${ar} en=${en} a=${a} bar=${html`<${RunBar} n=${S.length} i=${i} ctl=${ctl} />`}>
      <${Tabs} list=${RK.map(x => x.tab)} i=${g} set=${j => { setG(j); ctl.reset(); }} label="Example" />
      <div className="alv9-cells" style=${{ gridTemplateColumns: 'repeat(7, minmax(0,1fr))' }}>${[...d.T].map((c, j) => { const inn = q.w && j >= q.s && j < q.s + m, eq = inn && c === d.p[j - q.s]; return html`<div key=${j}><b className=${!inn ? (q.k === 'end' && j >= real[0] && j < real[0] + m ? 'alv9-new' : '') : q.k === 'c' ? (eq ? 'alv9-new' : 'alv9-no') : 'alv9-in'}>${c}</b><small>${j}</small></div>`; })}</div>
      <div className="alv9-t" style=${{ gridTemplateColumns: '46px 1fr 1.3fr 1.1fr' }}>${['Shift', 'Window', 'Value', 'mod 100'].map(x => html`<span key=${x} className="alv9-h">${x}</span>`)}
        ${W.map((w, s) => { const on = s <= seen, r = mod(val(w, d.base)), c = cx(s === seen && 'alv9-cur', on && r === hp && 'alv9-hit'); return [s, w, on ? val(w, d.base) : '', on ? r + (r === hp ? ' ✓' : '') : ''].map((x, j) => html`<span key=${s + '-' + j} className=${c}>${x}</span>`); })}</div>
    </${Frame}>`;
  }

  /* ── section 7: the rolling hash, one small operation at a time ── */
  const RT = 'ababbac', RP = 'bba';
  function Roll({ ar }) {
    const [md, setMd] = useState(0), n = RT.length - 3, [i, ctl] = useRun(1 + n * 3, 2800), hp = md ? mod(val(RP, 97)) : val(RP, 97), W = windows(RT, 3);
    const s = i ? Math.floor((i - 1) / 3) : 0, k = i ? (i - 1) % 3 : -1, H = w => md ? mod(val(w, 97)) : val(w, 97), P2 = md ? mod(676) : 676, old = H(W[s]), out = RT[s], inn = RT[s + 3], co = code(out, 97), ci = code(inn, 97);
    const raw = old - co * P2, a1 = md ? mod(raw) : raw, a2 = a1 * 26, a3 = a2 + ci, nw = md ? mod(a3) : a3, hit = nw === hp;
    const row = (j, l, r) => html`<div key=${j} className=${k < j ? 'alv9-wait' : k === j ? 'alv9-now' : ''}><span>${l}</span><b>${k < j ? '?' : r}</b></div>`;
    const en = !i ? `The first window "${W[0]}" is computed from zero: <b>${old}</b>. All the others are made from the window before. ‡` : [`Remove the first letter "${out}": ${co} x ${P2}.` + (md && raw < 0 ? ` ${raw} is negative: add 100 until it is positive, <b>${a1}</b>.` : ` Left: <b>${a1}</b>.`), `Multiply by 26: every remaining letter moves one place to the left. <b>${a2}</b>`, `Add the new letter "${inn}" = ${ci}. The hash of "${W[s + 1]}" is <b>${nw}</b>` + (hit ? `, the same as the pattern: <b>compare the letters</b>.` : `. The pattern has ${hp}: not equal.`)][k] + ' ‡';
    const a = !i ? `أول window بنحسبها من الصفر: <b>${old}</b>. وكل اللي بعدها بيتعمل من اللي قبلها. ‡` : [`شيل الحرف الأول ${B(`${out} (${co} x ${P2})`)}.` + (md && raw < 0 ? ` الناتج ${B(raw)} بالسالب، زود 100 لحد ما يبقى موجب: <b>${a1}</b>.` : ` فضل <b>${a1}</b>.`), `اضرب في 26: كل حرف باقي اتحرك خانة للشمال. الناتج <b>${a2}</b>.`, `زود الحرف الجديد ${B(`${inn} = ${ci}`)}. الناتج <b>${nw}</b>` + (hit ? ` وده نفس رقم الكلمة: <b>قارن الحروف</b>.` : ` والكلمة ${hp}: مش متساويين.`)][k] + ' ‡';
    return html`<${Frame} ar=${ar} en=${en} a=${a} bar=${html`<${RunBar} n=${1 + n * 3} i=${i} ctl=${ctl} />`}>
      <${Tabs} list=${['Full numbers', 'mod 100']} i=${md} set=${setMd} label="Size of the numbers" />
      <div className="alv9-cells" style=${{ gridTemplateColumns: 'repeat(7, minmax(0,1fr))' }}>${[...RT].map((c, j) => html`<div key=${j}><b className=${i && j === s ? 'alv9-out' : i && j === s + 3 && k === 2 ? 'alv9-new' : j >= s && j < s + 3 ? 'alv9-in' : ''}>${c}</b><small>${j}</small></div>`)}</div>
      <div className="alv9-m"><div className=${!i ? 'alv9-now' : ''}><span>old "${W[s]}"</span><b>${old}</b></div>
        ${row(0, `- ${co} x ${P2}`, md && raw < 0 ? raw + ' → ' + a1 : a1)}${row(1, 'x 26', a2)}${row(2, `+ ${ci}  ("${inn}")`, md ? a3 + ' → ' + nw : nw)}</div>
    </${Frame}>`;
  }

  /* ── section 8: the map of the classes ── */
  const NPS = [
    ['x in a sorted array?', [62, 138], 'P', 'Binary search answers it in O(log n), so it is in <b>P</b>. And so it is in NP too.', `الـ binary search بيجاوب في ${B('O(log n)')}، يبقى في <b>P</b>. وبالتالي في NP كمان.`],
    ['3-CNF SAT', [170, 140], 'NP-complete', 'A given choice of values is checked fast, and every NP problem reduces to it: <b>NP-complete</b>.', 'لو حد اداك القيم تتأكد بسرعة، وكل مشاكل NP بتتحول لها: يبقى <b>NP-complete</b>.'],
    ['Clique of size k?', [170, 140], 'NP-complete', 'Checking k given nodes is fast, and 3-CNF SAT reduces to it: <b>NP-complete</b>.', 'لو معاك k نقط تتأكد بسرعة، والـ 3-CNF SAT بتتحول لها: يبقى <b>NP-complete</b>.'],
    ['Best salesman tour', [262, 130], 'NP-hard', 'It asks for the best tour, not for yes or no. So it is <b>NP-hard</b>, but not a decision problem in NP.', 'السؤال عايز أحسن جولة، مش آه أو لأ. يبقى <b>NP-hard</b> بس مش decision problem جوه NP.'],
    ['Tour of length ≤ 50?', [170, 140], 'NP-complete', 'The yes/no form of the salesman: a given tour is checked by adding its lengths. <b>NP-complete</b>.', 'نسخة آه أو لأ من مشكلة الـ salesman: تجمع أطوال الجولة وتتأكد. يبقى <b>NP-complete</b>.']];
  function Classes({ ar }) {
    const [k, setK] = useState(0), d = NPS[k];
    return html`<${Frame} ar=${ar} en=${d[3] + ' ‡ (Drawn for P ≠ NP.)'} a=${d[4] + ` ‡ (الرسمة على فرض ${B('P ≠ NP')}.)`}>
      <svg className="alv9-svg" viewBox="0 0 310 188" role="img" aria-label="P is inside NP. NP-complete is the part shared by NP and NP-hard">
        <ellipse cx="112" cy="94" rx="108" ry="88" className="alv9-nd" /><ellipse cx="216" cy="94" rx="90" ry="88" className="alv9-nd" style=${{ fillOpacity: 0, strokeDasharray: '6 4' }} /><ellipse cx="62" cy="116" rx="42" ry="42" className="alv9-nd" />
        <text x="92" y="42" className="alv9-b">NP</text><text x="62" y="112" className="alv9-b">P</text><text x="170" y="88" className="alv9-b">NP-</text><text x="170" y="106" className="alv9-b">complete</text><text x="262" y="84" className="alv9-b">NP-hard</text>
        <circle cx=${d[1][0]} cy=${d[1][1]} r="9" className="alv9-on" /></svg>
      <${Tabs} list=${NPS.map(x => x[0])} i=${k} set=${setK} cols=${2} label="Problems" />
    </${Frame}>`;
  }

  /* ── 3-CNF: formulas as data. A literal is [variable, 1] for x and [variable, 0] for ¬x ── */
  const lit = s => s[0] === '¬' ? [s[1], 0] : [s, 1], FX = [[['¬x', '¬y', 'z'], ['x', '¬y', '¬z'], ['¬x', 'y', 'z']], [['x', 'y', '¬z'], ['¬x', 'y', 'z'], ['¬x', '¬y', '¬z']]];
  const on = (s, e) => { const [v, p] = lit(s); return e[v] === undefined ? undefined : +(e[v] === p); }, opp = (a, b) => a !== b && lit(a)[0] === lit(b)[0];
  const POS = [[90, 26], [152, 26], [214, 26], [26, 92], [26, 150], [26, 208], [278, 92], [278, 150], [278, 208]];
  const nodesOf = F => F.flatMap((c, i) => c.map((s, j) => ({ s, c: i, id: i * 3 + j }))), pairsOf = N => N.flatMap(a => N.filter(b => b.c > a.c).map(b => [a, b, opp(a.s, b.s)]));

  /* ── section 9: switches for x, y, z ── */
  function Cnf({ ar }) {
    const [r, setR] = useState(4), [seen, setSeen] = useState({ 4: 1 }), go = k => { setR(k); setSeen({ ...seen, [k]: 1 }); }, env = k => ({ x: k >> 2, y: k >> 1 & 1, z: k & 1 }), e = env(r), F = FX[0], cv = F.map(c => c.some(s => on(s, e)) ? 1 : 0), all = k => F.every(c => c.some(s => on(s, env(k)))), ok = all(r), bad = cv.indexOf(0) + 1, nS = Object.keys(seen).length, good = [0, 1, 2, 3, 4, 5, 6, 7].filter(all).length;
    const sum = nS === 8 ? [` You tried all 8: <b>${good}</b> of them work.`, ` جربت الـ 8 كلهم: <b>${good}</b> منهم شغالين.`] : ['', ''];
    return html`<${Frame} ar=${ar} en=${(ok ? '<b>Satisfied:</b> every clause has at least one 1.' : `<b>Not satisfied:</b> C${bad} is 0 ∨ 0 ∨ 0 = 0, and one 0 kills the whole AND.`) + sum[0] + ' ‡'} a=${(ok ? '<b>اتحققت:</b> كل clause فيها 1 على الأقل.' : `<b>ماتحققتش:</b> الـ clause رقم ${bad} كلها أصفار، وصفر واحد بيبوظ الـ AND كله.`) + sum[1] + ' ‡'}>
      <${Tabs} mono=${true} list=${['x', 'y', 'z'].map(v => v + ' = ' + e[v])} i=${-1} set=${j => go(r ^ [4, 2, 1][j])} label="Switch a variable" />
      <div className="alv9-cl">${F.map((c, i) => html`<div key=${i}><span>C${i + 1}</span>${c.map((s, j) => html`<i key=${j} className=${on(s, e) ? 'alv9-1' : ''}>${s} = ${on(s, e)}</i>`)}<b className=${'alv9-' + cv[i]}>= ${cv[i]}</b></div>`)}</div>
      <${Tabs} mono=${true} list=${[0, 1, 2, 3, 4, 5, 6, 7].map(k => k.toString(2).padStart(3, '0') + (seen[k] ? (all(k) ? ' ✓' : ' ✗') : ''))} i=${r} set=${go} cols=${4} label="The 8 choices of x y z" />
    </${Frame}>`;
  }

  const Graph = ({ N, edges, cls, node, tap }) => html`<svg className="alv9-svg" viewBox="0 0 304 232" role="img" aria-label="Clique graph: three nodes for each clause">
    <rect x="66" y="4" width="172" height="44" rx="20" className="alv9-grp" /><rect x="4" y="68" width="44" height="162" rx="20" className="alv9-grp" /><rect x="256" y="68" width="44" height="162" rx="20" className="alv9-grp" />
    ${edges.map(([a, b, o], j) => html`<line key=${j} x1=${POS[a.id][0]} y1=${POS[a.id][1]} x2=${POS[b.id][0]} y2=${POS[b.id][1]} className=${cx('alv9-e', cls(a, b, o))} />`)}
    <text x="52" y="31" className="alv9-b">C1</text><text x="26" y="62" className="alv9-b">C2</text><text x="278" y="62" className="alv9-b">C3</text>
    ${N.map(v => html`<g key=${v.id} ...${tap ? tapOn(() => tap(v), v.s + ' of C' + (v.c + 1), node(v)) : {}}><circle cx=${POS[v.id][0]} cy=${POS[v.id][1]} r="17" className=${cx('alv9-nd', node(v) && 'alv9-on')} /><text x=${POS[v.id][0]} y=${POS[v.id][1] + 5} className=${node(v) ? 'alv9-ont' : ''}>${v.s}</text></g>`)}</svg>`;

  /* ── section 10: building the graph from the formula ── */
  function Build({ ar }) {
    const N = nodesOf(FX[0]), E = pairsOf(N), bad = E.filter(e => e[2]).length, pick = [1, 4, 6], S = [
      [`<b>Rule 1:</b> one node for each literal of each clause. 3 clauses give ${N.length} nodes.`, `<b>القاعدة الأولى:</b> نقطة لكل literal في كل clause. عندنا 3 clauses يعني ${N.length} نقط.`],
      [`Never join two nodes of the <b>same clause</b>. Between different clauses there are <b>${E.length} pairs</b>.`, `ممنوع نوصل نقطتين من <b>نفس الـ clause</b>. وبين الـ clauses المختلفة فيه <b>${E.length} زوج</b>.`],
      [`<b>Rule 2:</b> ${bad} pairs are opposites, like x and ¬x (red). They are not joined.`, `<b>القاعدة التانية:</b> فيه ${bad} أزواج عكس بعض، زي ${B('x')} و ${B('¬x')} (الأحمر). دول مش بنوصلهم.`],
      [`What is left is the graph: ${E.length} - ${bad} = <b>${E.length - bad} edges</b>.`, `اللي فضل هو الـ graph: ${B(`${E.length} - ${bad} = <b>${E.length - bad}</b>`)} خط.`],
      ['<b>Rule 3:</b> look for a clique of size 3, one node from each clause. Here is one, so the formula is satisfiable.', '<b>القاعدة التالتة:</b> دور على clique حجمها 3، نقطة من كل clause. أهي واحدة، يبقى المعادلة ليها حل.']], [i, ctl] = useRun(S.length, 3400), P = (a, b) => pick.includes(a.id) && pick.includes(b.id);
    return html`<${Frame} ar=${ar} en=${S[i][0] + ' ‡'} a=${S[i][1] + ' ‡'} bar=${html`<${RunBar} n=${S.length} i=${i} ctl=${ctl} />`}>
      <${Graph} N=${N} edges=${i === 0 ? [] : i < 3 ? E : E.filter(e => !e[2])} cls=${(a, b, o) => i === 2 && o ? 'alv9-ebad' : i === 2 ? 'alv9-efar' : i === 4 ? (P(a, b) ? 'alv9-eon' : 'alv9-efar') : ''} node=${v => i === 4 && pick.includes(v.id)} />
    </${Frame}>`;
  }

  /* ── section 11: find a clique yourself, then read the values and check the formula ── */
  function Clique({ ar }) {
    const [g, setG] = useState(0), [pk, setPk] = useState([]), F = FX[g], N = nodesOf(F), E = pairsOf(N), has = v => pk.includes(v.id), chosen = N.filter(has);
    const tap = v => setPk(has(v) ? pk.filter(q => q !== v.id) : [...pk.filter(q => N[q].c !== v.c), v.id]), clash = E.filter(([a, b, o]) => o && has(a) && has(b)), full = chosen.length === 3 && !clash.length, e = {};
    if (full) { chosen.forEach(v => { const [n, p] = lit(v.s); e[n] = p; }); } const free = ['x', 'y', 'z'].filter(v => e[v] === undefined); if (full) free.forEach(v => { e[v] = 0; });
    const vals = ['x', 'y', 'z'].filter(v => !free.includes(v)).map(v => v + ' = ' + e[v]).join(', '), set = '{ ' + chosen.map(v => v.s).join(', ') + ' }', fr = free.length ? [` ${free.join(' and ')} is free: take 0.`, ` و ${B(free.join(', '))} حرة: خدها 0.`] : ['', ''];
    const en = !chosen.length ? '<b>Tap one node in each clause.</b> The edges of your choice light up.' : clash.length ? `<b>${clash[0][0].s} and ${clash[0][1].s} are opposites:</b> no edge, so this is not a clique. Change one of them.` : full ? `<b>Clique ${set}, size 3.</b> So ${vals}.${fr[0]} Below: every clause is 1. ` : `${set} is joined so far. Pick a node in the next clause.`;
    const a = !chosen.length ? '<b>دوس على نقطة في كل clause.</b> والخطوط بتاعتها هتنور.' : clash.length ? `النقطتين ${B(`<b>${clash[0][0].s} , ${clash[0][1].s}</b>`)} عكس بعض: مفيش خط بينهم، يبقى مش clique. غيّر واحدة.` : full ? `<b>طلعت clique حجمها 3:</b> ${LT(set)}يبقى ${B(vals)}.${fr[1]} وتحت الرسمة كل clause طلعت 1.` : `لحد دلوقتي تمام: ${B(set)}. اختار نقطة من clause تانية.`;
    return html`<${Frame} ar=${ar} en=${en + ' ‡'} a=${a + ' ‡'}>
      <${Tabs} list=${['Exam formula', 'Our example']} i=${g} set=${j => { setG(j); setPk([]); }} label="Formula" />
      <${Graph} N=${N} edges=${[...E.filter(q => !q[2]), ...clash]} cls=${(p, q, o) => o ? 'alv9-ebad' : has(p) && has(q) ? 'alv9-eon' : chosen.length && !(chosen.length < 3 && (has(p) || has(q))) ? 'alv9-efar' : ''} node=${has} tap=${tap} />
      <div className="alv9-ck">${F.map((c, i) => html`<span key=${i} className=${full ? 'alv9-1' : ''}>${full ? c.map(s => on(s, e)).join('∨') + ' = ' + (c.some(s => on(s, e)) ? 1 : 0) : 'C' + (i + 1) + ' = ?'}</span>`)}</div>
    </${Frame}>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'al-9-fib': Fib, 'al-9-path': Path, 'al-9-hash': Hash, 'al-9-karp': Karp, 'al-9-roll': Roll, 'al-9-classes': Classes, 'al-9-cnf': Cnf, 'al-9-build': Build, 'al-9-clique': Clique });
})();
