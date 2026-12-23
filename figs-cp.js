// Visuals for the Computer Programming notes (names 'cp-…'), built on figs.js (window.FIGKIT).
// Every label and caption comes from the course material and the site's notes. build.mjs copies this file to data/; app.js loads it on demand.
(function(){ if (!document.getElementById('fcp-accent')) { const s = document.createElement('style'); s.id = 'fcp-accent'; s.textContent = '[data-fig^="cp-"]{ --fig-k: var(--k-os); --fig-s: var(--s-os); }'; document.head.appendChild(s); } })();
/* ── part L1 ── */
/* ── part L1 ── */
// Computer Programming visuals, Lecture 1: the seven steps, where each error is caught, the flowchart symbols, and flowcharts that RUN shape by shape with the variables' values
// (sequence, selection, the three loops, the passenger survey), one plan in three languages, and the Tall / Short pseudocode. Everything comes from the lecture's notes; our own examples say so.
// The flowchart runner (standard shapes, arrows, run hook, variables strip) is shared with the other lectures of this course as window.CPFLOW.
//
// HOW TO USE window.CPFLOW (for figs-2.js ... figs-9.js; this file is always loaded first)
//   const { Flow, column, useRun, RunBar, recorder, Vars, Screen, Num, Tabs, Code, seenOf } = window.CPFLOW;   const { html, Cap } = window.FIGKIT;
//   1. Draw. node = { id, t, x, y, w, h, s: ['line', ...] }: x, y = centre; t = term (oval) | io (parallelogram) | proc (rectangle) | dec (diamond) | conn (circle) | doc | file.
//      edge = { a: fromId, b: toId, p: [[x, y], ...], l: 'Yes', at: [x, y] } (l, at optional; the arrow head is on the last point). Keep W = 310: text is 14, about 7 px a letter.
//      Straight sequence: const C = column([{ id, t, w, s }, ...])  gives C.nodes, C.edges, C.H (no x, y needed).
//   2. Run. const R = recorder({ n: null }); then for each shape the program passes, in order:
//      R.step(nodeId, 'English caption', 'Arabic caption', { n: 5 } /* variables that change */, 'text printed' /* string or list */, { any: 'extra field' });
//      R.S is the list of steps { at, vars, chg, out, en, ar }. Compute it with plain JS from the inputs (never eval); guard endless loops.
//   3. Show. const [i, ctl] = useRun(R.S.length, 1500), st = R.S[i];   call ctl.reset() whenever an input or a tab changes.
//      <${Vars} st=${st} />  <${Flow} H=${C.H} nodes=${C.nodes} edges=${C.edges} cur=${st.at} prev=${i ? R.S[i - 1].at : null} seen=${seenOf(R.S, i)} label="..." />
//      <${Screen} out=${st.out} />  <${Cap} en=${st.en} ar=${st.ar} showAr=${ar} />  <${RunBar} n=${R.S.length} i=${i} ctl=${ctl} />
//   Code traced line by line: <${Code} lines=${[...]} on=${[line numbers from 0]} bad=${[...]} />, at most about 31 characters a line on a phone (longer lines are CUT). Plain text, no entities.
//   Inputs: <${Num} l="n" v=${n} set=${f} min max by />   <${Tabs} list=${['A', 'B']} i=${k} set=${setK} label="..." />
//   Complete examples below: Seq (column), Max (branches), Loops (arrows going back), Survey (typed input), Height (code only).
//   The classes are cpv1-...: use them through these components, and give your own CSS your own prefix (cpv2- ...).
(function () {
  const { useState, useEffect, useRef } = React;
  const { html, useSteps, Cap, Bar, calm } = window.FIGKIT;
  const CSS = `
.cpv1-svg{ display:block; width:100%; height:auto; max-width:400px !important; margin:0 auto; }
.cpv1-svg text{ fill:var(--ink); font:500 14px/1 var(--body); }
.cpv1-svg text.cpv1-yn{ fill:var(--graphite); font-weight:700; } .cpv1-svg text.cpv1-yn.cpv1-on{ fill:var(--fig-k); }
.cpv1-svg text.cpv1-b{ font-weight:700; } .cpv1-svg text.cpv1-mu{ fill:var(--graphite); } .cpv1-svg text.cpv1-inv{ fill:#fff; font-weight:700; }
.cpv1-sh{ fill:var(--paper); stroke:var(--graphite); stroke-width:1.6; transition:fill .3s, stroke .3s; }
.cpv1-sh.cpv1-seen{ stroke:var(--fig-k); }
.cpv1-sh.cpv1-on{ fill:color-mix(in srgb, var(--fig-k) 24%, var(--paper)); stroke:var(--fig-k); stroke-width:3; }
.cpv1-ln{ fill:none; stroke:var(--graphite); stroke-width:1.6; stroke-linejoin:round; } .cpv1-ln.cpv1-on{ stroke:var(--fig-k); stroke-width:3.2; }
.cpv1-hd{ fill:var(--graphite); } .cpv1-hd.cpv1-on{ fill:var(--fig-k); }
.cpv1-w{ max-width:460px; margin:0 auto; color:var(--ink); }
.cpv1-tabs{ display:flex; gap:5px; margin:0 0 8px; }
.cpv1-tabs button{ flex:1 1 0; min-width:0; font:700 .82rem/1.15 var(--body); min-height:38px; padding:4px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.cpv1-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.cpv1-nums{ display:flex; flex-wrap:wrap; gap:6px 14px; justify-content:center; margin:0 0 8px; }
.cpv1-num{ display:inline-flex; align-items:center; gap:4px; font:700 .84rem/1 var(--mono); }
.cpv1-num > span{ margin-right:2px; } .cpv1-num b{ min-width:26px; text-align:center; font-size:.92rem; }
.cpv1-num button{ width:32px; height:32px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); font:700 1.05rem/1 var(--body); cursor:pointer; padding:0; } .cpv1-num button:disabled{ opacity:.35; }
.cpv1-vars{ display:flex; flex-wrap:wrap; gap:5px; justify-content:center; margin:0 0 6px; min-height:31px; }
.cpv1-vars span{ font:600 .82rem/1 var(--mono); border:1.5px solid var(--line); border-radius:7px; padding:7px 8px; background:var(--paper); white-space:nowrap; transition:border-color .3s, background .3s; }
.cpv1-vars span b{ color:var(--fig-k); } .cpv1-vars span.cpv1-chg{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 18%, var(--paper)); }
.cpv1-scr{ border:1.5px solid var(--graphite); border-radius:8px; background:var(--paper-2); padding:6px 9px; margin:8px 0 0; font:600 .82rem/1.45 var(--mono); min-height:50px; overflow-wrap:anywhere; }
.cpv1-scr small{ display:block; font:700 .75rem/1.2 var(--body); color:var(--graphite); }
.cpv1-tape{ display:flex; gap:4px; justify-content:center; flex-wrap:wrap; margin:0 0 7px; }
.cpv1-tape i{ font:700 .9rem/26px var(--mono); width:27px; height:28px; text-align:center; border:1.5px solid var(--line); border-radius:6px; background:var(--paper); } .cpv1-tape i.cpv1-past{ opacity:.45; } .cpv1-tape i.cpv1-on{ background:var(--fig-s); color:#fff; border-color:transparent; }
.cpv1-in{ display:flex; gap:6px; align-items:center; justify-content:center; margin:0 0 8px; font:600 .84rem/1.2 var(--body); }
.cpv1-in input{ width:124px; min-height:36px; font:700 1rem/1 var(--mono); padding:4px 8px; border:1.5px solid var(--graphite); border-radius:8px; background:var(--paper); color:var(--ink); letter-spacing:.1em; }
.cpv1-code{ margin:0; font:500 .81rem/1.5 var(--mono); background:var(--paper-2); border-radius:8px; padding:6px 0; white-space:pre; overflow:hidden; }
.cpv1-code > div{ padding:0 8px; border-left:4px solid transparent; min-height:1.5em; } .cpv1-code > div.cpv1-on{ background:color-mix(in srgb, var(--fig-k) 24%, var(--paper)); border-color:var(--fig-k); font-weight:700; } .cpv1-code > div.cpv1-bad{ background:color-mix(in srgb, var(--pen) 16%, var(--paper)); border-color:var(--pen); }
.cpv1-n{ font:600 .78rem/1 var(--body); color:var(--graphite); font-variant-numeric:tabular-nums; }
.cpv1-gal{ display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:6px; }
.cpv1-gal button{ border:1.5px solid var(--line); border-radius:9px; background:var(--paper); color:var(--ink); padding:5px 2px 6px; font:700 .76rem/1.15 var(--body); cursor:pointer; display:grid; gap:2px; justify-items:center; align-content:start; }
.cpv1-gal button[aria-pressed="true"]{ border-color:var(--fig-k); box-shadow:0 0 0 1.5px var(--fig-k); }
.cpv1-gal svg{ width:78px !important; height:48px !important; margin:0 !important; }
.cpv1-gal + p{ margin:9px 0 5px; font:700 .8rem/1.2 var(--body); color:var(--graphite); }
.cpv1-gal.cpv1-g2{ grid-template-columns:repeat(2, minmax(0,1fr)); }
.cpv1-pipe{ display:grid; gap:5px; }
.cpv1-pipe > div{ display:grid; grid-template-columns:26px minmax(0,1fr); gap:8px; border:1.5px solid var(--line); border-radius:9px; background:var(--paper); padding:7px 9px; font-size:.86rem; line-height:1.38; }
.cpv1-pipe i{ font:800 .82rem/24px var(--body); width:24px; height:24px; border-radius:50%; text-align:center; background:var(--fig-s); color:#fff; } .cpv1-pipe b{ display:block; }
.cpv1-pipe > div.cpv1-ok{ border-color:var(--ok); } .cpv1-pipe > div.cpv1-no{ border-color:var(--pen); box-shadow:0 0 0 1px var(--pen); } .cpv1-pipe > div.cpv1-no i{ background:var(--pen); } .cpv1-pipe > div.cpv1-skip{ opacity:.6; border-style:dashed; }
.cpv1-pipe .cpv1-code{ margin-top:4px; }
/* the mono font draws <= >= != << as one sign: students must see the characters they type */
.cpv1-code, .cpv1-vars, .cpv1-scr{ font-variant-ligatures:none; }
.cpv1-nums.cpv1-three{ flex-wrap:nowrap; gap:6px; justify-content:space-around; } .cpv1-three .cpv1-num{ flex-wrap:wrap; justify-content:center; width:92px; gap:3px; } .cpv1-three .cpv1-num > span{ width:100%; text-align:center; margin:0; } .cpv1-three .cpv1-num b{ min-width:20px; } .cpv1-three .cpv1-num button{ width:28px; }
/* a chart taller than a book page: the variables, caption and buttons stay on top while the frame follows the active shape */
.cpv1-pin{ background:var(--paper); border-bottom:1.5px solid var(--line); padding:6px 0 4px; margin-bottom:8px; } .hf-figbox .cpv1-pin{ position:sticky; top:0; z-index:2; }
@media (prefers-reduced-motion: reduce){ .cpv1-sh, .cpv1-vars span{ transition:none; } }
`;
  if (!document.getElementById('cpv1-css')) { const s = document.createElement('style'); s.id = 'cpv1-css'; s.textContent = CSS; document.head.appendChild(s); }
  const cx = (...a) => a.filter(Boolean).join(' ');

  /* ── the flowchart kit ── */
  // node: { id, t: term | io | proc | dec | conn, x, y (centre), w, h, s: [lines] }
  const pts = a => a.map(p => p.join(',')).join(' ');
  function Outline({ t, x, y, w, h, c }) {
    const l = x - w / 2, r = x + w / 2, a = y - h / 2, b = y + h / 2, k = 11;
    if (t === 'term') return html`<rect x=${l} y=${a} width=${w} height=${h} rx=${h / 2} className=${c} />`;
    if (t === 'io') return html`<polygon points=${pts([[l + k, a], [r, a], [r - k, b], [l, b]])} className=${c} />`;
    if (t === 'dec') return html`<polygon points=${pts([[x, a], [r, y], [x, b], [l, y]])} className=${c} />`;
    if (t === 'conn') return html`<circle cx=${x} cy=${y} r=${h / 2} className=${c} />`;
    if (t === 'doc') return html`<path d=${`M${l} ${a}H${r}V${b - 5}Q${x + w / 4} ${b - 15} ${x} ${b - 5}T${l} ${b - 5}Z`} className=${c} />`;
    if (t === 'file') return html`<path d=${`M${l + 9} ${a}H${r}Q${r - 13} ${y} ${r} ${b}H${l + 9}Q${l - 6} ${y} ${l + 9} ${a}Z`} className=${c} />`;
    return html`<rect x=${l} y=${a} width=${w} height=${h} className=${c} />`;
  }
  const head = p => { const [x, y] = p[p.length - 1], [u, v] = p[p.length - 2], a = Math.atan2(y - v, x - u), q = d => [x - 9 * Math.cos(a + d), y - 9 * Math.sin(a + d)].map(z => z.toFixed(1)); return pts([[x, y], q(.46), q(-.46)]); };
  // edge: { a, b, p: [[x, y], ...], l: label, at: [x, y] }; cur = the active node, prev = the node before it, seen = ids already visited
  function Flow({ W = 310, H, nodes, edges, cur, prev, seen = [], label, tap }) {
    const ed = edges.map(e => ({ e, on: e.a === prev && e.b === cur })).sort((x, y) => x.on - y.on);
    return html`<svg className="cpv1-svg" viewBox=${`0 0 ${W} ${H}`} role="img" aria-label=${label}>
      ${ed.map(({ e, on }, j) => html`<g key=${'e' + e.a + e.b + j}><polyline points=${pts(e.p)} className=${cx('cpv1-ln', on && 'cpv1-on')} />${!e.join && html`<polygon points=${head(e.p)} className=${cx('cpv1-hd', on && 'cpv1-on')} />`}${e.l && html`<text x=${e.at[0]} y=${e.at[1]} textAnchor=${e.an || 'start'} className=${cx('cpv1-yn', on && 'cpv1-on')}>${e.l}</text>`}</g>`)}
      ${nodes.map(n => html`<g key=${n.id} onClick=${tap && (() => tap(n.id))} style=${tap ? { cursor: 'pointer' } : null}><${Outline} ...${n} c=${cx('cpv1-sh', n.id === cur ? 'cpv1-on' : seen.includes(n.id) && 'cpv1-seen')} />
        ${n.s.map((q, j) => html`<text key=${j} x=${n.x} y=${n.y + 5 + (j - (n.s.length - 1) / 2) * 17} textAnchor="middle" className=${n.t === 'term' ? 'cpv1-b' : ''}>${q}</text>`)}</g>`)}</svg>`;
  }
  const hOf = n => n.h || (n.t === 'dec' ? 46 : n.t === 'term' ? 27 : 11 + 17 * n.s.length);
  // a column of shapes joined by straight arrows; returns { nodes, edges, H, at(id) }
  function column(defs, x = 155, y0 = 2, gap = 17) {
    let y = y0; const nodes = defs.map(d => { const h = hOf(d), n = Object.assign({ x }, d, { h, y: y + h / 2 }); y += h + gap; return n; });
    const edges = nodes.slice(1).map((n, j) => ({ a: nodes[j].id, b: n.id, p: [[x, nodes[j].y + nodes[j].h / 2], [x, n.y - n.h / 2 - 1]] }));
    return { nodes, edges, H: y - gap + 2, at: id => nodes.find(n => n.id === id) };
  }
  // like useSteps, but the number of steps may change with the inputs
  function useRun(n, ms = 1500) {
    const [i, setI] = useState(calm() ? 1e6 : 0), [play, setPlay] = useState(!calm()), j = Math.min(i, n - 1);
    useEffect(() => { if (!play) return; if (j >= n - 1) { setPlay(false); return; } const t = setTimeout(() => setI(j + 1), ms); return () => clearTimeout(t); }, [j, play, n]);
    return [j, { go: k => { setPlay(false); setI(k); }, replay: () => { setI(0); setPlay(!calm()); }, reset: () => { setI(calm() ? 1e6 : 0); setPlay(!calm()); } }];
  }
  const RunBar = ({ n, i, ctl }) => html`<div className="fig-bar"><span className="cpv1-n">Step ${i + 1} / ${n}</span><span className="grow"></span>
    <button className="fig-btn" onClick=${() => ctl.go(Math.max(0, i - 1))} disabled=${i === 0} aria-label="Previous step">‹ Back</button>
    <button className="fig-btn" onClick=${() => ctl.go(Math.min(n - 1, i + 1))} disabled=${i === n - 1} aria-label="Next step">Next ›</button>
    <button className="fig-btn" onClick=${ctl.replay}>↻ Replay</button></div>`;
  // a run is a list of { at, vars, out, en, ar }; R.push merges the variables and the screen lines so every step knows the whole state
  function recorder(vars) { const S = []; let v = Object.assign({}, vars), o = []; return { S, step(at, en, ar, set, print, more) { v = Object.assign({}, v, set || {}); if (print != null) o = o.concat(print); S.push(Object.assign({ at, vars: v, chg: Object.keys(set || {}), out: o, en, ar }, more)); } }; }
  const Vars = ({ st, names }) => html`<div className="cpv1-vars" dir="ltr">${(names || Object.keys(st.vars)).map(k => html`<span key=${k} className=${st.chg.includes(k) ? 'cpv1-chg' : ''}>${k} = <b>${st.vars[k] == null ? '?' : st.vars[k]}</b></span>`)}</div>`;
  const Screen = ({ out }) => html`<div className="cpv1-scr" dir="ltr"><small>Screen</small>${out.length ? out.map((x, j) => html`<div key=${j}>${x}</div>`) : ' '}</div>`;
  const Num = ({ l, v, set, min = 0, max = 99, by = 1 }) => html`<span className="cpv1-num" dir="ltr"><span>${l}</span><button aria-label=${l + ' minus ' + by} disabled=${v <= min} onClick=${() => set(Math.max(min, v - by))}>−</button><b>${v}</b><button aria-label=${l + ' plus ' + by} disabled=${v >= max} onClick=${() => set(Math.min(max, v + by))}>+</button></span>`;
  const Tabs = ({ list, i, set, label }) => html`<div className="cpv1-tabs" dir="ltr" role="group" aria-label=${label}>${list.map((x, j) => html`<button key=${j} aria-pressed=${String(i === j)} onClick=${() => set(j)}>${x}</button>`)}</div>`;
  const Code = ({ lines, on = [], bad = [] }) => html`<div className="cpv1-code" dir="ltr">${lines.map((l, j) => html`<div key=${j} className=${cx(on.includes(j) && 'cpv1-on', bad.includes(j) && 'cpv1-bad')}>${l}</div>`)}</div>`;
  const seenOf = (S, i) => S.slice(0, i).map(s => s.at);
  window.CPFLOW = { Flow, Outline, column, useRun, RunBar, recorder, Vars, Screen, Num, Tabs, Code, seenOf };

  /* ── section 3: the seven steps, drawn as the slide's circle ── */
  function Steps({ ar }) {
    const N = ['Understand', 'Plan', 'Write', 'Translate', 'Test', 'Production', 'Maintain'];
    const MID = [['What do the', 'users want?'], ['flowcharts and', 'pseudocode'], ['C++, Java,', 'Python ...'], ['compiler or', 'interpreter'], ['sample data'], ['ready for', 'real use'], ['make required', 'changes']];
    const steps = [
      { en: '<b>1. Understand the problem.</b> Programs satisfy other people\'s needs, so first find out what the users want.', ar: 'الخطوة <b>1</b>: افهم المشكلة. البرنامج معمول لناس تانية، فاعرف الأول المستخدم عايز إيه.' },
      { en: '<b>2. Plan the logic</b>, from the available input to the desired output. Language syntax is <b>not</b> a concern here.', ar: 'الخطوة <b>2</b>: خطط الـ logic من الـ input الموجود للـ output المطلوب. الـ syntax <b>مش</b> بيشغلنا هنا.' },
      { en: '<b>3. Write the code</b> in the language you chose. Now <b>syntax</b> (correct spelling and punctuation) matters.', ar: 'الخطوة <b>3</b>: اكتب الكود باللغة اللي اخترتها. دلوقتي الـ <b>syntax</b> (الإملاء والعلامات) بقى مهم.' },
      { en: '<b>4. Translate</b> it into machine language. A <b>syntax error</b> shows up here and must be corrected first.', ar: 'الخطوة <b>4</b>: ترجمه لـ machine language. الـ <b>syntax error</b> بيظهر هنا، ولازم يتصلّح الأول.' },
      { en: '<b>5. Test the program</b> with carefully selected sample data. An error may require changes to the program logic.', ar: 'الخطوة <b>5</b>: اختبر البرنامج بـ sample data مختارة بعناية. لو فيه غلط ممكن تغيّر في الـ program logic.' },
      { en: '<b>6. Put it into production.</b> Here you see whether it meets the user needs or not.', ar: 'الخطوة <b>6</b>: شغّله فعليًا في المؤسسة. هنا بيبان لبّى احتياج المستخدم ولا لأ.' },
      { en: '<b>7. Maintain it:</b> the end user has additional requirements. The arrow goes <b>back to step 1</b>.', ar: 'الخطوة <b>7</b>: الصيانة، لأن المستخدم طلب حاجات زيادة. والسهم بيرجع <b>للخطوة 1</b>.' }
    ];
    const [i, ctl] = useSteps(steps.length, 3200), P = j => { const a = (-90 + j * 360 / 7) * Math.PI / 180; return [155 + 108 * Math.cos(a), 128 + 108 * Math.sin(a)]; };
    return html`<figure className="fig"><div className="fig-stage"><svg className="cpv1-svg" viewBox="0 0 310 250" role="img" aria-label="The seven programming steps drawn as a circle">
      <ellipse cx="155" cy="128" rx="108" ry="108" className="cpv1-ln" strokeDasharray="5 5" />
      ${N.map((n, j) => { const [a, b] = [P(j + .5), P(j + .56)]; return html`<polygon key=${'a' + j} points=${head([a, b])} className=${cx('cpv1-hd', (j === i - 1 || (i === 6 && j === 6)) && 'cpv1-on')} />`; })}
      ${N.map((n, j) => { const [x, y] = P(j), on = j === i; return html`<g key=${j} onClick=${() => ctl.go(j)} style=${{ cursor: 'pointer' }}><rect x=${x - 47} y=${y - 15} width="94" height="30" rx="8" className="cpv1-sh" style=${on ? { fill: 'var(--fig-s)', stroke: 'var(--fig-s)' } : null} /><text x=${x} y=${y + 5} textAnchor="middle" className=${on ? 'cpv1-inv' : j < i ? 'cpv1-b' : ''}>${j + 1} ${n}</text></g>`; })}
      ${MID[i].map((q, j) => html`<text key=${q} x="155" y=${133 + (j - (MID[i].length - 1) / 2) * 19} textAnchor="middle" className="cpv1-b">${q}</text>`)}</svg></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 4: the same line with no mistake, a syntax error, a logic error (our own example; all three were compiled and run with g++) ── */
  function Errors({ ar }) {
    const [k, setK] = useState(0);
    const V = [
      { code: ['cout << (num1 + num2', '         + num3) / 3;'], bad: [], t: ['ok', 'Translated, no message'], r: ['ok', 'Prints 7. By hand: 21 / 3 = 7. Same.'],
        en: 'No mistake: it is translated, it runs, and the output equals the answer you worked out by hand.', ar: 'مفيش غلط: اتترجم واشتغل، والناتج هو نفس اللي حسبته بإيدك.' },
      { code: ['cout << (num1 + num2', '         + num3) / 3'], bad: [1], t: ['no', "error: expected ';'"], r: ['skip', 'Nothing to test yet'],
        en: '<b>Syntax error:</b> the <code>;</code> is missing. The translator <b>reports it</b> in step 4 and the program does not run until you fix it.', ar: 'ده <b>syntax error</b>: ناقص <code>;</code> في الآخر. المترجم <b>بيقولك عليه</b> في الخطوة 4، والبرنامج مش هيشتغل غير لما تصلّحه.' },
      { code: ['cout << num1 + num2', '        + num3 / 3;'], bad: [0, 1], t: ['ok', 'Translated, no message'], r: ['no', 'Prints 15. By hand: 21 / 3 = 7. Different!'],
        en: '<b>Logic error:</b> the parentheses are missing, so only num3 is divided: 4 + 8 + 3 = 15. <b>Nobody tells you</b>; you find it by testing ‡.', ar: 'ده <b>logic error</b>: الأقواس ناقصة، فـ num3 بس اللي اتقسم:<span class="ltr">4 + 8 + 3 = 15</span><b>محدش هيقولك</b>، إنت اللي بتكتشفه بالتجربة ‡.' }
    ], v = V[k];
    return html`<figure className="fig"><div className="fig-stage"><div className="cpv1-w" dir="ltr">
      <${Tabs} list=${['No mistake', 'Missing ;', 'Missing ( )']} i=${k} set=${setK} label="Version of the program" />
      <div className="cpv1-pipe"><div><i>3</i><span><b>Write: average of 4, 8 and 9</b><${Code} lines=${v.code} bad=${v.bad} /></span></div>
        <div className=${'cpv1-' + v.t[0]}><i>4</i><span><b>Translate (compiler)</b>${v.t[1]}</span></div>
        <div className=${'cpv1-' + v.r[0]}><i>5</i><span><b>Test with sample data</b>${v.r[1]}</span></div></div></div></div>
      <${Cap} en=${v.en} ar=${v.ar} showAr=${ar} /></figure>`;
  }

  /* ── section 5: the symbols, drawn with their real shapes ── */
  function Symbols({ ar }) {
    const [k, setK] = useState(4);
    const G = [
      { n: 'Flow line', t: 'arrow', en: '<b>Arrow = flow line.</b> Used to indicate the flow of logic by connecting symbols.', ar: 'السهم هو الـ <b>flow line</b>: بيوصل الرموز ويبيّن الـ logic ماشي إزاي.' },
      { n: 'Terminal', t: 'term', s: ['Start'], en: '<b>Oval = terminal (Stop / Start).</b> Indicates the beginning and the end of processing.', ar: 'الـ oval هو الـ <b>terminal</b>: بداية الشغل ونهايته.' },
      { n: 'Input / Output', t: 'io', s: ['Read x'], en: '<b>Parallelogram = input / output.</b> Input obtains new data, output records the result.', ar: 'الـ parallelogram للـ <b>input والـ output</b>: ياخد بيانات جديدة أو يطلّع النتيجة.' },
      { n: 'Processing', t: 'proc', s: ['a = b + c'], en: '<b>Rectangle = processing.</b> Used for arithmetic operations and data manipulations.', ar: 'الـ rectangle للـ <b>processing</b>: العمليات الحسابية والتعامل مع البيانات.' },
      { n: 'Decision', t: 'dec', s: ['x > y?'], en: '<b>Diamond = decision.</b> Two alternatives, true and false, so <b>two exits</b>: write Yes and No on them.', ar: 'الـ diamond هو الـ <b>decision</b>: فيه احتمالين true و false، يعني <b>مخرجين</b>، واكتب عليهم Yes و No.' },
      { n: 'Connector', t: 'conn', s: ['A'], en: '<b>Circle = on-page connector.</b> Used to join different flow lines.', ar: 'الدايرة هي الـ <b>on-page connector</b>: بتوصل خطوط مختلفة ببعض.' },
      { n: 'Document', t: 'doc', s: [], en: '<b>Document</b> (lab chart only): a rectangle with a wavy bottom edge.', ar: 'رمز الـ <b>Document</b> موجود في رسمة الـ Lab بس: مستطيل قاعدته متموّجة.' },
      { n: 'Database or file', t: 'file', s: [], en: '<b>Permanent Database or file</b> (lab chart only): a box with curved sides.', ar: 'رمز الـ <b>Permanent Database or file</b> موجود في رسمة الـ Lab بس: شكل جوانبه منحنية.' }
    ];
    const B = (g, j) => html`<button key=${j} aria-pressed=${String(k === j)} onClick=${() => setK(j)}><svg className="cpv1-svg" viewBox="0 0 100 60" aria-hidden="true">${g.t === 'arrow' ? html`<g><path d="M12 30H80" className="cpv1-ln" style=${{ strokeWidth: 3 }} /><polygon points="92,30 77,22 77,38" className="cpv1-hd" /></g>`
      : html`<${Outline} t=${g.t} x=${50} y=${30} w=${g.t === 'conn' ? 34 : 92} h=${g.t === 'dec' ? 56 : g.t === 'conn' ? 34 : 38} c=${cx('cpv1-sh', k === j && 'cpv1-on')} />`}${(g.s || []).map(q => html`<text key=${q} x="50" y="35" textAnchor="middle" style=${{ fontSize: '15px' }}>${q}</text>`)}</svg>${g.n}</button>`;
    return html`<figure className="fig"><div className="fig-stage"><div className="cpv1-w" dir="ltr"><div className="cpv1-gal">${G.slice(0, 6).map(B)}</div><p>Two more in the lab chart</p><div className="cpv1-gal cpv1-g2">${G.slice(6).map((g, j) => B(g, j + 6))}</div></div></div>
      <${Cap} en=${G[k].en} ar=${G[k].ar} showAr=${ar} /></figure>`;
  }

  /* ── section 6: the four sequence flowcharts, run shape by shape with your own numbers ── */
  const fmt = x => String(+x.toPrecision(6));
  const SQ = [
    { tab: 'Sum', ins: [['n1', 2], ['n2', 3]], d: [{ id: 's', t: 'term', w: 84, s: ['Start'] }, { id: 'in', t: 'io', w: 150, s: ['Read n1, n2'] }, { id: 'p', t: 'proc', w: 150, s: ['Sum = n1 + n2'] }, { id: 'o', t: 'io', w: 130, s: ['Print sum'] }, { id: 'e', t: 'term', w: 84, s: ['End'] }],
      res: 'sum', f: v => [v.n1 + v.n2, `${v.n1} + ${v.n2}`] },
    { tab: 'Square', ins: [['side', 5]], msg: 'Enter the side length of a square', d: [{ id: 's', t: 'term', w: 84, s: ['Start'] }, { id: 'm', t: 'io', w: 210, s: ['Output "Enter the side', 'length of a square"'] }, { id: 'in', t: 'io', w: 130, s: ['Input Side'] }, { id: 'p', t: 'proc', w: 150, s: ['Area = side * side'] }, { id: 'o', t: 'io', w: 130, s: ['Print area'] }, { id: 'e', t: 'term', w: 84, s: ['End'] }],
      res: 'area', f: v => [v.side * v.side, `${v.side} * ${v.side}`] },
    { tab: 'Average', ins: [['num1', 4], ['num2', 8], ['num3', 9]], msg: 'Enter three numbers', d: [{ id: 's', t: 'term', w: 84, s: ['Start'] }, { id: 'm', t: 'io', w: 240, s: ['Output "Enter three numbers"'] }, { id: 'in', t: 'io', w: 220, s: ['Input num1, num2, num3'] }, { id: 'p', t: 'proc', w: 200, s: ['average =', '(num1+num2+num3)/3'] }, { id: 'o', t: 'io', w: 140, s: ['Print average'] }, { id: 'e', t: 'term', w: 84, s: ['End'] }],
      res: 'average', f: v => [(v.num1 + v.num2 + v.num3) / 3, `(${v.num1} + ${v.num2} + ${v.num3}) / 3 = ${v.num1 + v.num2 + v.num3} / 3`] },
    { tab: 'Seconds', ins: [['hours', 1], ['minutes', 2], ['seconds', 3]], msg: 'Enter hours, minutes, and seconds', d: [{ id: 's', t: 'term', w: 84, s: ['Start'] }, { id: 'm', t: 'io', w: 220, s: ['Output "Enter hours,', 'minutes, and seconds"'] }, { id: 'in', t: 'io', w: 256, s: ['Input hours, minutes, seconds'] }, { id: 'p', t: 'proc', w: 260, s: ['Total seconds = (hours*3600)', '+ (minutes*60) + seconds'] }, { id: 'o', t: 'io', w: 180, s: ['Print Total seconds'] }, { id: 'e', t: 'term', w: 84, s: ['End'] }],
      res: 'total', f: v => [v.hours * 3600 + v.minutes * 60 + v.seconds, `${v.hours * 3600} + ${v.minutes * 60} + ${v.seconds}`] }
  ];
  function Seq({ ar }) {
    const [k, setK] = useState(0), [val, setVal] = useState(() => SQ.map(e => Object.fromEntries(e.ins))), E = SQ[k], v = val[k], names = E.ins.map(x => x[0]);
    const R = recorder(Object.fromEntries(names.concat(E.res).map(n => [n, null]))), [r, how] = E.f(v);
    R.step('s', '<b>Oval:</b> the program starts. The variables have no values yet.', 'الـ <b>oval</b>: البرنامج بدأ، والمتغيرات لسه مالهاش قيم.');
    if (E.msg) R.step('m', '<b>Parallelogram (output):</b> the message appears on the screen.', 'الـ <b>parallelogram</b> (output): الرسالة ظهرت على الشاشة.', null, E.msg);
    R.step('in', '<b>Parallelogram (input):</b> the values you typed go into the variables.', 'الـ <b>parallelogram</b> (input): القيم اللي كتبتها دخلت في المتغيرات.', v);
    R.step('p', `<b>Rectangle (processing):</b> the calculation.<br>${how} = ${fmt(r)}`, `الـ <b>rectangle</b> (processing): الحساب بيحصل هنا، والناتج اتحط في <code>${E.res}</code>.`, { [E.res]: fmt(r) });
    R.step('o', '<b>Parallelogram (output):</b> print the result.', 'الـ <b>parallelogram</b> (output): اطبع الناتج.', null, fmt(r));
    R.step('e', '<b>Oval:</b> the end. Every shape ran once, in order: that is a <b>sequence</b>.', 'الـ <b>oval</b>: خلصنا. كل شكل اتنفذ مرة واحدة بالترتيب، وده معنى الـ <b>sequence</b>.');
    const [i, ctl] = useRun(R.S.length), st = R.S[i], C = column(E.d);
    return html`<figure className="fig"><div className="fig-stage"><div className="cpv1-w" dir="ltr">
      <${Tabs} list=${SQ.map(e => e.tab)} i=${k} set=${j => { setK(j); ctl.reset(); }} label="Example" />
      <div className=${cx('cpv1-nums', names.length > 2 && 'cpv1-three')}>${names.map(n => html`<${Num} key=${k + n} l=${n} v=${v[n]} max=${n === 'minutes' || n === 'seconds' ? 59 : 99} set=${x => { setVal(val.map((o, j) => j === k ? Object.assign({}, o, { [n]: x }) : o)); ctl.reset(); }} />`)}</div>
      <${Vars} st=${st} /><${Flow} H=${C.H} nodes=${C.nodes} edges=${C.edges} cur=${st.at} prev=${i ? R.S[i - 1].at : null} seen=${seenOf(R.S, i)} label=${'Flowchart: ' + E.tab} /><${Screen} out=${st.out} /></div></div>
      <${Cap} en=${st.en} ar=${st.ar} showAr=${ar} /><${RunBar} n=${R.S.length} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 7: the bigger of two numbers (our drawing of the slides' pseudocode) ── */
  const MX = { nodes: [
    { id: 's', t: 'term', x: 155, y: 16, w: 84, h: 27, s: ['Start'] }, { id: 'in', t: 'io', x: 155, y: 61, w: 130, h: 28, s: ['Read x, y'] }, { id: 'd', t: 'dec', x: 155, y: 119, w: 116, h: 52, s: ['x > y ?'] },
    { id: 'a', t: 'proc', x: 60, y: 184, w: 104, h: 30, s: ['max = x'] }, { id: 'b', t: 'proc', x: 250, y: 184, w: 104, h: 30, s: ['max = y'] }, { id: 'o', t: 'io', x: 155, y: 248, w: 126, h: 28, s: ['Print max'] }, { id: 'e', t: 'term', x: 155, y: 294, w: 84, h: 27, s: ['End'] }],
    edges: [{ a: 's', b: 'in', p: [[155, 30], [155, 46]] }, { a: 'in', b: 'd', p: [[155, 75], [155, 92]] }, { a: 'd', b: 'a', p: [[97, 119], [60, 119], [60, 168]], l: 'Yes', at: [62, 112] }, { a: 'd', b: 'b', p: [[213, 119], [250, 119], [250, 168]], l: 'No', at: [228, 112] },
      { a: 'a', b: 'o', p: [[60, 199], [60, 216], [155, 216], [155, 233]] }, { a: 'b', b: 'o', p: [[250, 199], [250, 216], [155, 216], [155, 233]] }, { a: 'o', b: 'e', p: [[155, 262], [155, 279]] }] };
  function Max({ ar }) {
    const [x, setX] = useState(9), [y, setY] = useState(4), R = recorder({ x: null, y: null, max: null }), yes = x > y, m = yes ? x : y;
    R.step('s', 'The program starts.', 'البرنامج بدأ.');
    R.step('in', 'Read the two numbers.', 'اقرا الرقمين.', { x, y });
    R.step('d', `The diamond asks: is ${x} &gt; ${y}? <b>${yes ? 'Yes' : 'No'}</b>.${x === y ? ' Equal numbers are not "greater than".' : ''}`, `الـ diamond بيسأل: هل x أكبر من y؟ الإجابة <b>${yes ? 'Yes' : 'No'}</b>.${x === y ? ' الرقمين متساويين، والمتساوي مش أكبر.' : ''}`);
    R.step(yes ? 'a' : 'b', `Only the <b>${yes ? 'Yes' : 'No'}</b> branch runs. The other rectangle is skipped.`, `طريق الـ <b>${yes ? 'Yes' : 'No'}</b> بس هو اللي اتنفذ، والـ rectangle التاني اتساب.`, { max: m });
    R.step('o', 'The two paths <b>join again</b>, then print once.', 'الطريقين <b>اتجمعوا تاني</b>، وبعدها اطبع مرة واحدة.', null, String(m));
    R.step('e', x === y ? 'For equal numbers the No path still gives the right answer.' : 'Now change x and y, and try equal numbers too.', x === y ? 'لو الرقمين متساويين، طريق الـ No برضه بيطلّع الإجابة الصح.' : 'غيّر x و y وجرّب، وجرّب كمان رقمين متساويين.');
    const [i, ctl] = useRun(R.S.length), st = R.S[i], ch = f => z => { f(z); ctl.reset(); };
    return html`<figure className="fig"><div className="fig-stage"><div className="cpv1-w" dir="ltr"><div className="cpv1-nums"><${Num} l="x" v=${x} set=${ch(setX)} /><${Num} l="y" v=${y} set=${ch(setY)} /></div>
      <${Vars} st=${st} /><${Flow} H=${310} ...${MX} cur=${st.at} prev=${i ? R.S[i - 1].at : null} seen=${seenOf(R.S, i)} label="Flowchart: the bigger of two numbers" /><${Screen} out=${st.out} /></div></div>
      <${Cap} en=${st.en} ar=${st.ar} showAr=${ar} /><${RunBar} n=${R.S.length} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 8: the three loops with the same task, and how many times the body runs ── */
  const LP = [
    { H: 254, nodes: [{ id: 's', t: 'term', x: 165, y: 16, w: 84, h: 27, s: ['Start'] }, { id: 'd', t: 'dec', x: 165, y: 94, w: 128, h: 52, s: ['n <= 3 ?'] }, { id: 'b', t: 'proc', x: 165, y: 168, w: 156, h: 45, s: ['Do Task:', 'show n, then n + 1'] }, { id: 'e', t: 'term', x: 165, y: 236, w: 84, h: 27, s: ['End'] }],
      edges: [{ a: 's', b: 'd', p: [[165, 30], [165, 67]] }, { a: 'd', b: 'b', p: [[165, 120], [165, 144]], l: 'True', at: [172, 137] }, { a: 'b', b: 'd', p: [[165, 191], [165, 205], [40, 205], [40, 48], [163, 48]] }, { a: 'd', b: 'e', p: [[229, 94], [284, 94], [284, 236], [208, 236]], l: 'False', at: [236, 87] }] },
    { H: 236, nodes: [{ id: 's', t: 'term', x: 165, y: 16, w: 84, h: 27, s: ['Start'] }, { id: 'b', t: 'proc', x: 165, y: 86, w: 156, h: 45, s: ['Do Task:', 'show n, then n + 1'] }, { id: 'd', t: 'dec', x: 165, y: 153, w: 128, h: 52, s: ['n <= 3 ?'] }, { id: 'e', t: 'term', x: 165, y: 220, w: 84, h: 27, s: ['End'] }],
      edges: [{ a: 's', b: 'b', p: [[165, 30], [165, 62]] }, { a: 'b', b: 'd', p: [[165, 109], [165, 126]] }, { a: 'd', b: 'b', p: [[101, 153], [40, 153], [40, 46], [163, 46]], l: 'True', at: [62, 146] }, { a: 'd', b: 'e', p: [[165, 179], [165, 205]], l: 'False', at: [172, 197] }] },
    { H: 300, nodes: [{ id: 's', t: 'proc', x: 155, y: 17, w: 180, h: 30, s: ['Initialization: n = '] }, { id: 'd', t: 'dec', x: 155, y: 91, w: 148, h: 52, s: ['Test: n <= 3 ?'] }, { id: 'b', t: 'proc', x: 155, y: 158, w: 164, h: 30, s: ['for Loop Body: show n'] }, { id: 'u', t: 'proc', x: 155, y: 209, w: 164, h: 30, s: ['Update: n = n + 1'] }, { id: 'e', t: 'term', x: 155, y: 280, w: 150, h: 29, s: ['Loop Terminates'] }],
      edges: [{ a: 's', b: 'd', p: [[155, 32], [155, 64]] }, { a: 'd', b: 'b', p: [[155, 117], [155, 142]], l: 'true', at: [162, 134] }, { a: 'b', b: 'u', p: [[155, 173], [155, 193]] }, { a: 'u', b: 'd', p: [[155, 224], [155, 240], [36, 240], [36, 47], [153, 47]] }, { a: 'd', b: 'e', p: [[229, 91], [288, 91], [288, 280], [231, 280]], l: 'false', at: [236, 84] }] }
  ];
  const times = c => c === 1 ? '1 time' : c + ' times';
  function Loops({ ar }) {
    const [k, setK] = useState(0), [n0, setN] = useState(1), R = recorder({ n: null, 'body ran': 0 }), L = LP[k]; let n = n0, c = 0;
    const T = () => { const t = n <= 3, go = k === 1 ? (t ? 'go back up and repeat' : 'leave the loop') : t ? 'enter the body' : 'leave the loop'; R.step('d', `The test: is ${n} &lt;= 3? <b>${t}</b>, so ${go}.`, `الـ test: قيمة n دلوقتي ${n}، والإجابة <b>${t}</b>، يبقى ${t ? (k === 1 ? 'ارجع لفوق وكرر' : 'ادخل جوّه الـ loop') : 'اخرج من الـ loop'}.`); return t; };
    const B = () => { const o = n; c++; if (k < 2) n++; R.step('b', `The task runs: it shows ${o}${k < 2 ? ', then n becomes ' + n : ''}.`, `الـ task اتنفذت: طبعت ${o}${k < 2 ? '، وبعدها n بقت ' + n : ''}.`, { n, 'body ran': c }, String(o)); };
    R.step('s', k === 2 ? `<b>Initialization</b> happens once: n = ${n0}.` : `Start. n is ${n0} before the loop.`, k === 2 ? `الـ <b>initialization</b> بتحصل مرة واحدة: n بتبدأ بـ ${n0}.` : `البداية: قيمة n قبل الـ loop هي ${n0}.`, { n: n0 });
    if (k === 1) do B(); while (T()); else while (T()) { B(); if (k === 2) { n++; R.step('u', `<b>Update:</b> n becomes ${n}, then back to the <b>test</b>, not to the initialization.`, `الـ <b>update</b>: قيمة n بقت ${n}، وبعدها ارجع للـ <b>test</b> مش للـ initialization.`, { n }); } }
    R.step('e', `The body ran <b>${times(c)}</b>.` + (n0 > 3 ? (k === 1 ? ' The question comes last, so the task runs <b>at least once</b>.' : ' The question comes first and was false at once.') : ' Now start with n = 5 and compare the three loops.'), `الـ body اتنفذت <b><bdi dir="ltr">${c}</bdi></b> مرة.` + (n0 > 3 ? (k === 1 ? ' السؤال في الآخر، فلازم تتنفذ <b>مرة على الأقل</b>.' : ' السؤال في الأول وطلع false من البداية.') : ' جرّب تبدأ بـ 5 وقارن التلات loops.'));
    const [i, ctl] = useRun(R.S.length), st = R.S[i], nodes = k === 2 ? L.nodes.map(q => q.id === 's' ? Object.assign({}, q, { s: ['Initialization: n = ' + n0] }) : q) : L.nodes;
    return html`<figure className="fig"><div className="fig-stage"><div className="cpv1-w" dir="ltr"><${Tabs} list=${['While', 'Do While', 'For']} i=${k} set=${j => { setK(j); ctl.reset(); }} label="Loop" />
      <div className="cpv1-nums"><${Num} l="n starts at" v=${n0} min=${1} max=${9} set=${x => { setN(x); ctl.reset(); }} /></div>
      <${Vars} st=${st} /><${Flow} H=${L.H} nodes=${nodes} edges=${L.edges} cur=${st.at} prev=${i ? R.S[i - 1].at : null} seen=${seenOf(R.S, i)} label=${'Flowchart of the loop'} /><div className="cpv1-scr" dir="ltr"><small>Screen</small>${st.out.join(' ') || ' '}</div></div></div>
      <${Cap} en=${st.en} ar=${st.ar} showAr=${ar} /><${RunBar} n=${R.S.length} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 9: the passenger survey, the slide's flowchart, run on a list of letters ── */
  const SV = (() => {
    const q = (id, y, c) => ({ id, t: 'dec', x: 90, y, w: 146, h: 50, s: [`Is Type = "${c}" ?`] }), b = (id, y, n) => ({ id, t: 'proc', x: 240, y, w: 94, h: 44, s: [n + ' ←', n + ' + 1'] }), Y = [212, 278, 344, 410];
    return { H: 556, nodes: [{ id: 's', t: 'term', x: 90, y: 15, w: 90, h: 27, s: ['START'] }, { id: 'i', t: 'proc', x: 90, y: 76, w: 116, h: 62, s: ['Senior ← 0', 'Adult ← 0', 'Child ← 0'] }, { id: 'in', t: 'io', x: 90, y: 150, w: 126, h: 30, s: ['INPUT Type'] },
      q('S', Y[0], 'S'), q('A', Y[1], 'A'), q('C', Y[2], 'C'), q('Z', Y[3], 'Z'), b('s1', Y[0], 'Senior'), b('a1', Y[1], 'Adult'), b('c1', Y[2], 'Child'),
      { id: 'o', t: 'io', x: 114, y: 485, w: 222, h: 64, s: ['OUTPUT "Seniors ", Senior', 'OUTPUT "Adults ", Adult', 'OUTPUT "Children ", Child'] }, { id: 'e', t: 'term', x: 114, y: 541, w: 90, h: 27, s: ['END'] }],
      edges: [{ a: 's', b: 'i', p: [[90, 29], [90, 44]] }, { a: 'i', b: 'in', p: [[90, 107], [90, 134]] }, { a: 'in', b: 'S', p: [[90, 165], [90, 186]] }, ...['S', 'A', 'C'].map((c, j) => ({ a: c, b: ['A', 'C', 'Z'][j], p: [[90, Y[j] + 25], [90, Y[j + 1] - 26]], l: 'No', at: [96, Y[j] + 37] })),
        ...['S', 'A', 'C'].map((c, j) => ({ a: c, b: ['s1', 'a1', 'c1'][j], p: [[163, Y[j]], [192, Y[j]]], l: 'Yes', at: [163, Y[j] - 7] })), ...['c1', 'a1', 's1'].map((c, j) => ({ a: c, b: 'in', p: [[287, Y[2 - j]], [301, Y[2 - j]], [301, 150], [149, 150]] })),
        { a: 'Z', b: 'in', p: [[17, 410], [7, 410], [7, 150], [31, 150]], l: 'No', at: [10, 400] }, { a: 'Z', b: 'o', p: [[90, 435], [90, 452]], l: 'Yes', at: [96, 448] }, { a: 'o', b: 'e', p: [[114, 517], [114, 526]] }] };
  })();
  function Survey({ ar }) {
    const [txt, setTxt] = useState('SAxSZ'), L = [...txt].filter(c => !/[\s,]/.test(c)).slice(0, 8), R = recorder({ Type: null, Senior: null, Adult: null, Child: null }), v = { S: 0, A: 0, C: 0 }, NM = { S: 'Senior', A: 'Adult', C: 'Child' }; let z = false;
    R.step('s', 'START.', 'البداية.', null, null, { k: -1 }); R.step('i', 'The counters start at 0, <b>once, before the loop</b>.', 'العدّادات بتبدأ من 0 <b>مرة واحدة قبل الـ loop</b>.', { Senior: 0, Adult: 0, Child: 0 }, null, { k: -1 });
    L.some((c, k) => { const m = { k }, C = String(c); R.step('in', `Read the next value: Type = "${C}".`, `اقرا القيمة اللي بعدها: <code>${C}</code>.`, { Type: C }, null, m);
      for (const q of ['S', 'A', 'C']) { if (c === q) { R.step(q, `Is Type = "${q}"? <b>Yes</b>.`, `السؤال: هل القيمة ${q}؟ <b>Yes</b>.`, null, null, m); v[q]++; R.step(q.toLowerCase() + '1', `${NM[q]} becomes ${v[q]}, then <b>back to INPUT</b>.`, `العدّاد ${NM[q]} بقى ${v[q]}، و<b>ارجع للـ INPUT</b>.`, { [NM[q]]: v[q] }, null, m); return false; } R.step(q, `Is Type = "${q}"? <b>No</b>, go down.`, `السؤال: هل القيمة ${q}؟ <b>No</b>، انزل للي بعده.`, null, null, m); }
      z = c === 'Z'; R.step('Z', z ? 'Is Type = "Z"? <b>Yes</b>: this is the only way out of the loop.' : `Is Type = "Z"? <b>No</b>. "${C}" is <b>ignored</b>: no counter changed. Back to INPUT.`, z ? 'السؤال: هل القيمة Z؟ <b>Yes</b>، وده المخرج الوحيد من الـ loop.' : `السؤال: هل القيمة Z؟ <b>No</b>. يبقى القيمة <b>اتجاهلت</b> ومفيش عدّاد اتغيّر، وارجع للـ INPUT.`, null, null, m); return z; });
    if (z) { R.step('o', 'The output is <b>after</b> the loop, so it prints once.', 'الطباعة <b>بعد</b> الـ loop، فبتحصل مرة واحدة.', null, ['Seniors ' + v.S, 'Adults ' + v.A, 'Children ' + v.C], { k: 99 }); R.step('e', 'END. Type your own letters and run it again.', 'النهاية. اكتب حروف من عندك وشغّلها تاني.', null, null, { k: 99 }); }
    else R.step('in', 'No Z in your list: the program is <b>still waiting</b> for the next value, and prints nothing.', 'مفيش Z في اللي كتبته: البرنامج <b>لسه مستني</b> القيمة اللي بعدها، ومش هيطبع حاجة.', null, null, { k: 99 });
    const [i, ctl] = useRun(R.S.length, 1200), st = R.S[i], set = x => { setTxt(x); ctl.reset(); }, box = useRef(null);
    useEffect(() => { const b = box.current, f = b && b.closest('.hf-figbox.scroll'), n = SV.nodes.find(q => q.id === st.at); if (!f || !n) return; const g = b.querySelector('.cpv1-svg').getBoundingClientRect(), F = f.getBoundingClientRect(), p = b.querySelector('.cpv1-pin').getBoundingClientRect(), z = F.height / f.clientHeight, y = g.top + g.height * n.y / SV.H; f.scrollBy({ top: i ? (y - (F.top + p.height + F.bottom) / 2) / z : 0, behavior: calm() ? 'auto' : 'smooth' }); }, [i, txt]);
    return html`<figure className="fig"><div className="fig-stage" ref=${box}><div className="cpv1-w" dir="ltr"><${Tabs} list=${['S A x S Z', 'A S K A C A Z']} i=${['SAxSZ', 'ASKACAZ'].indexOf(L.join(''))} set=${j => set(['SAxSZ', 'ASKACAZ'][j])} label="Inputs" />
      <label className="cpv1-in">Or type letters: <input value=${txt} maxLength="8" autoCapitalize="off" autoComplete="off" spellCheck="false" aria-label="Letters to read" onInput=${e => set(e.target.value)} onChange=${() => {}} /></label>
      <div className="cpv1-pin"><div className="cpv1-tape" aria-hidden="true">${L.map((c, j) => html`<i key=${j} className=${j === st.k ? 'cpv1-on' : j < st.k ? 'cpv1-past' : ''}>${c}</i>`)}</div>
      <${Vars} st=${st} /><${Cap} en=${st.en} ar=${st.ar} showAr=${ar} /><${RunBar} n=${R.S.length} i=${i} ctl=${ctl} /></div><${Flow} ...${SV} cur=${st.at} prev=${i ? R.S[i - 1].at : null} seen=${seenOf(R.S, i)} label="The passenger survey flowchart" /><${Screen} out=${st.out} /></div></div></figure>`;
  }

  /* ── section 10: one plan, three languages: the practice question as a flowchart, pseudocode and C++ (ours; the program was compiled and run) ── */
  const VW = { H: 334, nodes: [{ id: 's', t: 'term', x: 114, y: 15, w: 84, h: 27, s: ['Start'] }, { id: 'i', t: 'proc', x: 114, y: 60, w: 110, h: 28, s: ['count = 0'] }, { id: 'in', t: 'io', x: 114, y: 110, w: 122, h: 28, s: ['Input mark'] }, { id: 'd', t: 'dec', x: 114, y: 168, w: 134, h: 50, s: ['mark = -1 ?'] }, { id: 'q', t: 'dec', x: 114, y: 237, w: 146, h: 50, s: ['mark >= 50 ?'] }, { id: 'c', t: 'proc', x: 114, y: 300, w: 146, h: 28, s: ['count = count + 1'] }, { id: 'o', t: 'io', x: 257, y: 168, w: 100, h: 28, s: ['Print count'] }, { id: 'e', t: 'term', x: 257, y: 224, w: 84, h: 27, s: ['End'] }],
    edges: [{ a: 's', b: 'i', p: [[114, 29], [114, 45]] }, { a: 'i', b: 'in', p: [[114, 74], [114, 95]] }, { a: 'in', b: 'd', p: [[114, 124], [114, 142]] }, { a: 'd', b: 'q', p: [[114, 193], [114, 211]], l: 'No', at: [120, 207] }, { a: 'q', b: 'c', p: [[114, 262], [114, 285]], l: 'Yes', at: [120, 278] }, { a: 'q', b: 'in', p: [[41, 237], [12, 237], [12, 110], [57, 110]], l: 'No', at: [18, 230] }, { a: 'c', b: 'in', p: [[114, 314], [114, 327], [12, 327], [12, 110], [57, 110]] }, { a: 'd', b: 'o', p: [[181, 168], [211, 168]], l: 'Yes', at: [181, 160] }, { a: 'o', b: 'e', p: [[257, 182], [257, 209]] }] };
  const PS = ['Step 1: Begin', 'Step 2: SET count = 0', 'Step 3: READ mark', 'Step 4: WHILE mark is not -1 DO', '    IF mark >= 50 THEN', '      INCREMENT count', '    ENDIF', '    READ mark', '  ENDWHILE', 'Step 5: PRINT count', 'Step 6: Stop'];
  const CC = ['#include <iostream>', 'using namespace std;', 'int main() {', '  int mark, count = 0;', '  cin >> mark;', '  while (mark != -1) {', '    if (mark >= 50)', '      count = count + 1;', '    cin >> mark;', '  }', '  cout << count;', '  return 0;', '}'];
  function Views({ ar }) {
    const [k, setK] = useState(0);
    const S = [
      { at: 's', p: [0], c: [2], en: '<b>Oval Start</b> is Begin, and <code style="white-space:nowrap">int main() {</code> in C++.', ar: 'الـ <b>oval</b> بتاع البداية هو Begin، وفي الكود <code dir="ltr" style="white-space:nowrap">int main() {</code>.' },
      { at: 'i', p: [1], c: [3], en: '<b>Rectangle:</b> the counter starts at 0, before the loop.', ar: 'الـ <b>rectangle</b>: العدّاد بيبدأ من 0 قبل الـ loop.' },
      { at: 'in', p: [2, 7], c: [4, 8], en: '<b>One input shape, two lines.</b> The arrow back up to Input becomes a second READ at the end of the loop.', ar: 'شكل <b>input واحد وسطرين</b>. السهم الراجع لفوق بقى READ تانية في آخر الـ loop.' },
      { at: 'd', p: [3, 8], c: [5, 9], en: '<b>Diamond with an arrow back up = loop.</b> The chart asks when to <b>stop</b> (mark = -1); WHILE asks when to <b>continue</b> (mark is not -1).', ar: 'الـ <b>diamond</b> اللي وراه سهم راجع لفوق يبقى loop. الرسمة بتسأل <b>أقف إمتى</b>، والـ WHILE بتسأل <b>أكمّل إمتى</b>، فالشرط معكوس.' },
      { at: 'q', p: [4, 6], c: [6], en: '<b>Diamond whose paths join below = IF.</b> 50 itself is counted, because of &gt;=.', ar: 'الـ <b>diamond</b> اللي طريقينه بيتجمعوا تاني يبقى IF. ودرجة 50 نفسها بتتحسب عشان علامة يساوي.' },
      { at: 'c', p: [5], c: [7], en: '<b>Rectangle:</b> INCREMENT means add one.', ar: 'الـ <b>rectangle</b>: كلمة INCREMENT معناها زوّد واحد.' },
      { at: 'o', p: [9], c: [10], en: '<b>Parallelogram:</b> print once, after the loop. For 70, 50, 20, -1 it prints <b>2</b>.', ar: 'الـ <b>parallelogram</b>: اطبع مرة واحدة بعد الـ loop. القيم دي بتطبع <b>2</b>:<span class="ltr">70, 50, 20, -1</span>' },
      { at: 'e', p: [10], c: [11, 12], en: '<b>Oval End</b> is Stop, and <code>return 0; }</code> in C++.', ar: 'الـ <b>oval</b> بتاع النهاية هو Stop، وفي الكود <code>return 0; }</code>.' }];
    const [i, ctl] = useSteps(S.length, 3400), s = S[i];
    return html`<figure className="fig"><div className="fig-stage"><div className="cpv1-w" dir="ltr"><${Flow} ...${VW} cur=${s.at} label="Flowchart: count the marks that are 50 or more, until -1" tap=${id => ctl.go(S.findIndex(x => x.at === id))} />
      <div style=${{ height: '8px' }}></div><${Tabs} list=${['Pseudocode', 'C++']} i=${k} set=${setK} label="Language" /><${Code} lines=${k ? CC : PS} on=${k ? s.c : s.p} /></div></div>
      <${Cap} en=${s.en} ar=${s.ar} showAr=${ar} /><${Bar} steps=${S} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 13: the Tall / Short pseudocode, line by line ── */
  const HP = ['OUTPUT "Enter the height"', 'INPUT Height', 'WHILE Height <= 0 DO', '  OUTPUT "Invalid Height.', '          Try again."', '  INPUT Height', 'ENDWHILE', 'IF Height >= 175 THEN', '  OUTPUT "Tall"', 'ELSE', '  OUTPUT "Short"', 'ENDIF'];
  const HI = [[0, -5, 175], [160], [-1, 174]];
  function Height({ ar }) {
    const [k, setK] = useState(0), L = HI[k], R = recorder({ Height: null }), b = x => `<bdi dir="ltr">${x}</bdi>`; let j = 0, h;
    R.step([0], 'Show the message.', 'اطبع الرسالة.', null, 'Enter the height'); h = L[j++]; R.step([1], `Read the height: ${h}.`, `اقرا الطول: ${b(h)}.`, { Height: h });
    while (h <= 0) { R.step([2], `Is ${h} &lt;= 0? <b>True</b>: the value is wrong, enter the loop.`, `الشرط على ${b(h)} طلع <b>true</b>: القيمة غلط، ادخل الـ loop.`); R.step([3, 4], 'Show the error message.', 'اطبع رسالة الغلط.', null, 'Invalid Height. Try again.'); h = L[j++]; R.step([5], `Read <b>again</b>: ${h}. Without this line the loop would never end.`, `اقرا <b>تاني</b>: ${b(h)}. من غير السطر ده الـ loop مش هتقف أبدًا.`, { Height: h }); }
    R.step([2, 6], `Is ${h} &lt;= 0? <b>False</b>: leave the loop.`, `الشرط على ${b(h)} طلع <b>false</b>: اخرج من الـ loop.`); const t = h >= 175;
    R.step([7], `Is ${h} &gt;= 175? <b>${t ? 'True' : 'False'}</b>.${h === 175 ? ' 175 is on the boundary, and = is included.' : ''}`, `الـ IF على ${b(h)} طلع <b>${t}</b>.${h === 175 ? ' القيمة 175 على الحد، والمساواة محسوبة.' : ''}`);
    R.step(t ? [8] : [9, 10], `So the program shows <b>${t ? 'Tall' : 'Short'}</b>. Only one branch runs.`, `يبقى هيطبع <b>${t ? 'Tall' : 'Short'}</b>. طريق واحد بس اللي بيتنفذ.`, null, t ? 'Tall' : 'Short');
    const [i, ctl] = useRun(R.S.length, 1900), st = R.S[i];
    return html`<figure className="fig"><div className="fig-stage"><div className="cpv1-w" dir="ltr"><${Tabs} list=${HI.map(x => x.join(', '))} i=${k} set=${x => { setK(x); ctl.reset(); }} label="Heights typed by the user" />
      <${Vars} st=${st} /><${Code} lines=${HP} on=${st.at} /><${Screen} out=${st.out} /></div></div>
      <${Cap} en=${st.en} ar=${st.ar} showAr=${ar} /><${RunBar} n=${R.S.length} i=${i} ctl=${ctl} /></figure>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'cp-steps': Steps, 'cp-errors': Errors, 'cp-symbols': Symbols, 'cp-seq': Seq, 'cp-max': Max, 'cp-loops': Loops, 'cp-survey': Survey, 'cp-views': Views, 'cp-height': Height });
})();

/* ── part L2 ── */
/* ── part L2 ── */
// Computer Programming visuals, Lecture 2: the first program line by line, a name checker (naming rules and reserved words), the RAM figure, the six data types, global / local scope,
// the cursor and the escape sequences, input and output streams, the percentage program (float against int), the lab programs, and two find-the-five-errors programs.
// Built on window.CPFLOW (figs-1.js). Every program and message was checked with g++. What is not in the lecture says "ours" or carries the ‡ mark.
(function () {
  const { useState } = React;
  const { html, Cap } = window.FIGKIT;
  const { useRun, RunBar, recorder, Vars, Screen, Num, Tabs, Code } = window.CPFLOW;
  const CSS = `
.cpv2-w{ max-width:460px; margin:0 auto; color:var(--ink); }
.cpv2-top{ display:flex; justify-content:center; margin:0 0 7px; } .cpv2-top span{ font:700 .8rem/1.2 var(--body); color:#fff; background:var(--fig-s); border-radius:8px; padding:6px 10px; text-align:center; }
.cpv2-chips{ display:flex; flex-wrap:wrap; gap:5px; justify-content:center; margin:0 0 8px; }
.cpv2-chips button{ font:600 .76rem/1 var(--mono); font-variant-ligatures:none; min-height:31px; padding:4px 7px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.cpv2-chips button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.cpv2-in{ display:flex; gap:6px; align-items:center; justify-content:center; margin:0 0 8px; font:600 .84rem/1.2 var(--body); }
.cpv2-in input{ width:150px; min-height:36px; font:700 .95rem/1 var(--mono); padding:4px 8px; border:1.5px solid var(--graphite); border-radius:8px; background:var(--paper); color:var(--ink); }
.cpv2-rows{ display:grid; gap:5px; }
.cpv2-rows > div{ display:grid; grid-template-columns:22px minmax(0,1fr); gap:7px; align-items:center; border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:6px 8px; font:500 .83rem/1.3 var(--body); }
.cpv2-rows i{ font:800 .85rem/20px var(--body); width:20px; height:20px; border-radius:50%; text-align:center; background:var(--ok); color:var(--paper); } .cpv2-rows > div.cpv2-no{ border-color:var(--pen); } .cpv2-rows > div.cpv2-no i{ background:var(--pen); }
.cpv2-ram{ display:grid; gap:0; max-width:266px; margin:8px auto 0; font:600 .82rem/1.2 var(--mono); }
.cpv2-ram > div{ display:grid; grid-template-columns:28px 66px minmax(0,1fr); gap:7px; align-items:center; min-height:34px; }
.cpv2-ram b{ color:var(--fig-k); text-align:right; font-size:.95rem; } .cpv2-ram em{ font-style:normal; font-size:.76rem; color:var(--graphite); }
.cpv2-ram span{ border:1.5px solid var(--graphite); align-self:stretch; margin-top:-1.5px; display:grid; place-items:center; background:var(--paper); }
.cpv2-ram span.cpv2-res{ background:var(--paper-2); font:600 .78rem/1.2 var(--body); } .cpv2-ram span.cpv2-new{ background:color-mix(in srgb, var(--fig-k) 24%, var(--paper)); font-weight:800; }
.cpv2-typ{ display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:5px; margin:0 0 8px; }
.cpv2-typ button{ font:700 .84rem/1 var(--mono); min-height:36px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; padding:3px; } .cpv2-typ button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.cpv2-by{ display:flex; gap:3px; align-items:center; min-height:26px; margin:8px 0; font:600 .8rem/1.2 var(--body); } .cpv2-by i{ width:18px; height:22px; border:1.5px solid var(--fig-k); border-radius:4px; background:color-mix(in srgb, var(--fig-k) 18%, var(--paper)); } .cpv2-by span{ margin-left:6px; }
.cpv2-kv{ display:grid; grid-template-columns:62px minmax(0,1fr); gap:5px 8px; font:500 .83rem/1.35 var(--body); } .cpv2-kv b{ color:var(--graphite); }
.cpv2-liv{ display:flex; gap:6px; margin:0 0 8px; } .cpv2-liv span{ flex:1 1 0; min-width:0; text-align:center; border:1.5px dashed var(--line); border-radius:8px; padding:6px 3px; font:700 .84rem/1.25 var(--mono); color:var(--graphite); background:var(--paper); } .cpv2-liv small{ display:block; font:600 .74rem/1.25 var(--body); }
.cpv2-liv span.cpv2-yes{ border:1.5px solid var(--fig-k); color:var(--ink); background:color-mix(in srgb, var(--fig-k) 16%, var(--paper)); }
.cpv2-tape{ display:flex; flex-wrap:wrap; gap:4px; justify-content:center; margin:0 0 9px; font-variant-ligatures:none; } .cpv2-tape i{ font:700 .84rem/1 var(--mono); padding:7px 7px; border:1.5px solid var(--line); border-radius:6px; background:var(--paper); white-space:pre; }
.cpv2-tape i.cpv2-esc{ border-color:var(--fig-k); color:var(--fig-k); } .cpv2-tape i.cpv2-past{ opacity:.45; } .cpv2-tape i.cpv2-cur{ background:var(--fig-s); color:#fff; border-color:transparent; }
.cpv2-svg{ display:block; width:100%; height:auto; max-width:420px !important; margin:0 auto; } .cpv2-svg text{ font:700 15px/1 var(--mono); fill:var(--ink); font-variant-ligatures:none; }
.cpv2-svg .cpv2-cell{ fill:var(--paper); stroke:var(--line); stroke-width:1; } .cpv2-svg .cpv2-skip{ fill:color-mix(in srgb, var(--fig-k) 16%, var(--paper)); } .cpv2-svg .cpv2-cu{ fill:none; stroke:var(--fig-k); stroke-width:2.6; }
.cpv2-io{ display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:5px; margin:8px 0 0; } .cpv2-io > div{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:6px 4px; text-align:center; min-height:92px; min-width:0; } .cpv2-io > div.cpv2-act{ border-color:var(--fig-k); box-shadow:0 0 0 1px var(--fig-k); }
.cpv2-io b{ display:block; font:700 .76rem/1.2 var(--body); color:var(--graphite); margin-bottom:6px; } .cpv2-io p{ margin:0 0 3px; font:700 .77rem/1.35 var(--mono); white-space:pre-wrap; overflow-wrap:anywhere; } .cpv2-io s{ opacity:.45; }
.cpv2-flow{ margin:6px 0 0; text-align:center; font:700 .8rem/1.3 var(--body); color:var(--fig-k); min-height:1.3em; }
.cpv2-bug{ border-radius:8px; background:var(--paper-2); overflow:hidden; font-variant-ligatures:none; } .cpv2-bug button{ display:block; width:100%; text-align:left; border:0; border-left:4px solid transparent; background:none; color:var(--ink); font:500 .79rem/1.35 var(--mono); font-variant-ligatures:none; white-space:pre; min-height:25px; padding:2px 6px; cursor:pointer; }
.cpv2-bug button.cpv2-hit{ background:color-mix(in srgb, var(--pen) 15%, var(--paper)); border-color:var(--pen); } .cpv2-bug button.cpv2-sel{ font-weight:800; } .cpv2-bug button.cpv2-fine{ border-color:var(--ok); }
`;
  if (!document.getElementById('cpv2-css')) { const s = document.createElement('style'); s.id = 'cpv2-css'; s.textContent = CSS; document.head.appendChild(s); }
  const cx = (...a) => a.filter(Boolean).join(' ');
  // what cout prints for a float or a double: 6 significant digits
  const six = x => String(Number(x.toPrecision(6)));
  const L = x => `<bdi dir="ltr">${x}</bdi>`;

  /* ── section 1: the first program, part by part ── */
  const HELLO = ['// printing a line of text.', '#include <iostream>', 'using namespace std;', 'int main ( )', '{', 'cout << "Hello World!";', 'return 0;', '}'];
  function First({ ar }) {
    const R = recorder({});
    R.step([0], 'A message to whoever reads the program. The compiler neglects it.', 'رسالة لأي حد هيقرا البرنامج، والـ compiler بيتجاهلها.', null, null, { t: '1. Comments' });
    R.step([1], 'Inserts the contents of the file iostream, which has the input / output operations.', 'بيحط محتوى الملف iostream هنا، وده اللي فيه أوامر الـ input والـ output.', null, null, { t: '2. Load <iostream>' });
    R.step([2], 'The elements of the standard C++ library are declared in a namespace named std.', `كل عناصر مكتبة ${L('C++')} الأساسية متعرّفة جوه namespace اسمه std.`, null, null, { t: '3. Declare namespace' });
    R.step([3, 4, 7], 'Execution begins at main. The braces hold its body; int says main returns an integer.', 'التنفيذ بيبدأ من main. والقوسين فيهم الـ body بتاعها، وكلمة int معناها إنها بترجّع رقم صحيح.', null, null, { t: '4. main' });
    R.step([5], 'Prints the characters between the quotation marks. The quotes themselves do not appear.', 'بيطبع الحروف اللي بين علامات التنصيص، والعلامات نفسها مش بتظهر.', null, 'Hello World!', { t: '5. Print "Hello World!"' });
    R.step([6], 'Exits main. The 0 means the program terminated successfully.', 'بيخرج من main، والصفر معناه إن البرنامج خلص بنجاح.', null, null, { t: '6. Exit' });
    const [i, ctl] = useRun(R.S.length, 2800), st = R.S[i];
    return html`<figure className="fig"><div className="fig-stage"><div className="cpv2-w" dir="ltr"><div className="cpv2-top"><span>${st.t}</span></div><${Code} lines=${HELLO} on=${st.at} /><${Screen} out=${st.out} /></div></div>
      <${Cap} en=${st.en} ar=${st.ar} showAr=${ar} /><${RunBar} n=${R.S.length} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 4: type a name, see which rule it breaks ── */
  const EX = ['area', 'Modern_Acadmy', 'w234', 'Ahmed', 'A3', 'A_3', 'Temp?', '10rate', 'ModernAcadmy', 'W#d', '1233', 'cin', 'Modern-Acadmy', 'int'];
  const RES = 'int float double string short long for while if break default do case return cout continue goto char const void false class cin new'.split(' ');
  // the other keywords of the language, not on the slide
  const MORE = 'auto bool catch else enum extern friend inline namespace operator private protected public register signed sizeof static struct switch template this throw true try typedef union unsigned using virtual volatile delete and or not xor asm explicit export mutable typename nullptr'.split(' ');
  function Names({ ar }) {
    const [v, setV] = useState('10rate'), empty = !v.length, beg = /^[A-Za-z_]/.test(v), odd = [...v].find(c => !/[A-Za-z0-9_]/.test(c)), listed = RES.includes(v), more = MORE.includes(v), ok = !empty && beg && !odd && !listed && !more;
    const show = c => c === ' ' ? 'a space' : c;
    const rows = [[beg, 'Rule 4: begins with a letter or _'], [!odd, 'Rules 2, 3: letters, digits and _ only'], [!listed && !more, 'Rule 5: not a reserved word']];
    const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
    const why = empty ? ['Type a name, or tap one from the exercise.', 'اكتب اسم، أو اضغط على واحد من التمرين.']
      : ok ? ['<b>Valid.</b> It breaks no rule. (Rule 6: give it a meaning too.)', 'الاسم ده <b>صح</b>، مش كاسر ولا قاعدة. (والقاعدة 6: خليه له معنى.)']
      : odd && !/[0-9]/.test(v[0]) ? [`<b>Not valid:</b> it contains ${odd === ' ' ? 'a space' : 'the character <code>' + esc(odd) + '</code>'}.`, `الاسم ده <b>غلط</b>: جواه ${odd === ' ' ? 'مسافة' : 'الرمز <code>' + esc(odd) + '</code>'}.`]
      : !beg ? ['<b>Not valid:</b> it begins with a digit.', 'الاسم ده <b>غلط</b>: بيبدأ برقم.']
      : listed ? [`<b>Not valid:</b> <code>${v}</code> is in the course list of reserved words.${/^(cin|cout|string)$/.test(v) ? ' Strictly it is a name from the standard library ‡.' : ''}`, `الاسم ده <b>غلط</b>: <code>${v}</code> من الكلمات المحجوزة في المحاضرة.${/^(cin|cout|string)$/.test(v) ? ' هو في الأصل اسم من الـ standard library ‡.' : ''}`]
      : ['<b>Not valid:</b> a reserved word of C++, although it is not among the 24 slide examples ‡.', `الاسم ده <b>غلط</b>: كلمة محجوزة في ${L('C++')}، مع إنها مش من الـ 24 مثال اللي في السلايد ‡.`];
    return html`<figure className="fig"><div className="fig-stage"><div className="cpv2-w" dir="ltr">
      <label className="cpv2-in">Your name: <input value=${v} maxLength="16" autoCapitalize="off" autoComplete="off" spellCheck="false" aria-label="A variable name to check" onInput=${e => setV(e.target.value)} onChange=${() => {}} /></label>
      <div className="cpv2-chips">${EX.map(x => html`<button key=${x} aria-pressed=${String(x === v)} onClick=${() => setV(x)}>${x}</button>`)}</div>
      <div className="cpv2-rows">${rows.map(([g, s], j) => html`<div key=${j} className=${empty || g ? '' : 'cpv2-no'}><i>${empty ? '?' : g ? '✓' : '✗'}</i><span>${s}</span></div>`)}</div></div></div>
      <${Cap} en=${why[0]} ar=${why[1]} showAr=${ar} /></figure>`;
  }

  /* ── section 5: the RAM figure ── */
  const RM = ['int a;', 'int b;', 'a = 2;', 'b = 3;', 'a = 7;', 'cout << a;'];
  function Ram({ ar }) {
    const R = recorder({ a: 'free', b: 'free' });
    R.step([0], '<b>Declare a:</b> memory is reserved. Its value is unknown: <b>garbage</b>.', 'أعلنّا a: اتحجزلها مكان في الـ memory، وقيمتها مجهولة، يعني <b>garbage</b>.', { a: 'res' });
    R.step([1], '<b>Declare b:</b> another place is reserved.', 'أعلنّا b: اتحجز مكان تاني.', { b: 'res' });
    R.step([2], '<b>Assign:</b> 2 is written in the place of a.', 'حطينا 2 في المكان بتاع a.', { a: '2' });
    R.step([3], '3 is written in the place of b.', 'حطينا 3 في المكان بتاع b.', { b: '3' });
    R.step([4], 'One value at a time: 7 <b>replaces</b> 2. (This line is ours.)', 'المتغير بيشيل قيمة واحدة: الـ 7 <b>مسحت</b> الـ 2. (السطر ده من عندنا.)', { a: '7' });
    R.step([5], 'Printing only reads the value. a still holds 7.', 'الطباعة بتقرا القيمة بس، و a لسه فيها 7.', null, '7');
    const [i, ctl] = useRun(R.S.length, 2300), st = R.S[i];
    return html`<figure className="fig"><div className="fig-stage"><div className="cpv2-w" dir="ltr"><${Code} lines=${RM} on=${st.at} />
      <div className="cpv2-ram"><div><b>name</b><em>address</em><em style=${{ textAlign: 'center' }}>value in RAM</em></div>${[['a', '0x127e'], ['b', '0x130e']].map(([n, ad]) => { const x = st.vars[n]; return html`<div key=${n}><b>${x === 'free' ? '' : n}</b><em>${ad}</em><span className=${x === 'free' ? '' : x === 'res' ? 'cpv2-res' : st.chg.includes(n) ? 'cpv2-new' : ''}>${x === 'free' ? '' : x === 'res' ? 'Memory reserved' : x}</span></div>`; })}</div>
      <${Screen} out=${st.out} /></div></div>
      <${Cap} en=${st.en} ar=${st.ar} showAr=${ar} /><${RunBar} n=${R.S.length} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 6: the six types ── */
  const TY = [
    { t: 'int', c: 'int n = 7;', b: 4, o: '7', d: 'Integer number', r: ['signed: -2147483648 to 2147483647', 'unsigned: 0 to 4294967295'], en: 'Whole numbers only. <code>int a = 3.99;</code> stores 3 ‡.', ar: 'أرقام صحيحة بس. السطر <code>int a = 3.99;</code> بيخزن 3 ‡.' },
    { t: 'char', c: "char ch = 'a';", b: 1, o: 'a', d: "Single character: 'a', 'A', '$'", r: ['(no range on the slide)'], en: 'One character, in <b>single</b> quotes.', ar: 'حرف واحد بس، بين <b>single quotes</b>.' },
    { t: 'bool', c: 'bool status = true;', b: 1, o: '1', d: 'Boolean value: 1 (true) or 0 (false)', r: ['true or false'], en: 'Only two values. <code>cout</code> prints true as 1 and false as 0.', ar: 'قيمتين بس. و <code>cout</code> بيطبع الـ true كـ 1 والـ false كـ 0.' },
    { t: 'float', c: 'float PI = 3.14;', b: 4, o: '3.14', d: 'Real number with a fractional part', r: ['+/- 3.4e +/- 38 (~7 digits)'], en: 'A number with a fraction, about <b>7</b> digits.', ar: 'رقم فيه كسر، وبيحافظ على حوالي <b>7</b> أرقام.' },
    { t: 'double', c: 'double d = 19.54;', b: 8, o: '19.54', d: 'Double precision floating point number', r: ['+/- 1.7e +/- 308 (~15 digits)'], en: 'A fraction with about <b>15</b> digits. float and double are both <b>floating</b> types.', ar: 'كسر بدقة حوالي <b>15</b> رقم. والـ float والـ double الاتنين <b>floating</b>.' },
    { t: 'string', c: 'string s = "white";', b: 0, o: 'white', d: 'Sequence of characters: words or sentences', r: ['(no range on the slide)'], en: 'Text, in <b>double</b> quotes.', ar: 'نص كامل، بين <b>double quotes</b>.' }];
  function Types({ ar }) {
    const [k, setK] = useState(0), x = TY[k];
    return html`<figure className="fig"><div className="fig-stage"><div className="cpv2-w" dir="ltr"><div className="cpv2-typ" role="group" aria-label="Data type">${TY.map((y, j) => html`<button key=${y.t} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${y.t}</button>`)}</div>
      <${Code} lines=${[x.c]} /><div className="cpv2-by">${Array.from({ length: x.b }, (_, j) => html`<i key=${j}></i>`)}<span style=${x.b ? null : { marginLeft: 0 }}>${x.b ? x.b + (x.b > 1 ? ' bytes' : ' byte') + ' on our computers ‡' : 'its size depends on the text ‡'}</span></div>
      <div className="cpv2-kv"><b>What</b><span>${x.d}</span><b>Range</b><span>${x.r.map((q, j) => html`<div key=${j}>${q}</div>`)}</span><b>Printed</b><span>${x.o}</span></div></div></div>
      <${Cap} en=${x.en} ar=${x.ar} showAr=${ar} /></figure>`;
  }

  /* ── section 7: which variables are known on each line ── */
  const SC = ['int g = 5;     // global', 'int main()', '{', '  int x = 2;   // local to main', '  {', '    int k = 3; // block only', '    cout << g + x + k << endl;', '  }', '  cout << g + x;', '  return 0;', '}'];
  function Scope({ ar }) {
    const R = recorder({ g: 0, x: 0, k: 0 });
    R.step([0], '<b>g is global:</b> declared outside all functions.', 'المتغير g يبقى <b>global</b>: متعلن بره كل الـ functions.', { g: 1 });
    R.step([3], '<b>x is local</b> to main: declared inside its body.', 'المتغير x يبقى <b>local</b> جوه main.', { x: 1 });
    R.step([5], '<b>k is local</b> to the inner block { }.', 'المتغير k يبقى <b>local</b> جوه الـ block الداخلي.', { k: 1 });
    R.step([6], 'Inside the block all three are known: 5 + 2 + 3 = 10.', `جوه الـ block التلاتة معروفين: ${L('5 + 2 + 3 = 10')}`, null, '10');
    R.step([7], 'The block ends, and k ends with it.', 'الـ block خلص، و k خلصت معاه.', { k: 0 });
    R.step([8], 'g and x are still known: 5 + 2 = 7. <code>cout &lt;&lt; k;</code> here would not compile: k was not declared in this scope.', `لسه g و x معروفين: ${L('5 + 2 = 7')}. لو كتبت هنا <code>cout &lt;&lt; k;</code> مش هيعمل compile.`, null, '7');
    const [i, ctl] = useRun(R.S.length, 2600), st = R.S[i], V = [['g', 'global'], ['x', 'local, main'], ['k', 'local, block']];
    return html`<figure className="fig"><div className="fig-stage"><div className="cpv2-w" dir="ltr"><div className="cpv2-liv">${V.map(([n, w]) => html`<span key=${n} className=${st.vars[n] ? 'cpv2-yes' : ''}>${n}<small>${w}</small><small>${st.vars[n] ? 'known here' : 'not known'}</small></span>`)}</div>
      <${Code} lines=${SC} on=${st.at} /><${Screen} out=${st.out} /></div></div>
      <${Cap} en=${st.en} ar=${st.ar} showAr=${ar} /><${RunBar} n=${R.S.length} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 9: the cursor walks over the screen ── */
  const CU = [
    ['"Red\\nGreen\\tBlue"', ['Red', '\\n', 'Green', '\\t', 'Blue']], ['" one\\two\\three"', [' one', '\\t', 'wo', '\\t', 'hree']],
    ['"C:\\new"', ['C:', '\\n', 'ew']], ['"C:\\\\new"', ['C:', '\\\\', 'new']], ['"Okay\\by"', ['Okay', '\\b', 'y']]];
  const COLS = 21;
  // S = one entry per piece: the cells, the cells the cursor jumped over, the cursor
  function walk(p) {
    let r = 0, c = 0, g = [[], []], S = [];
    p.forEach((x, j) => {
      let sk = [], en, ar; g = g.map(q => q.slice());
      if (x === '\\n') { r++; c = 0; en = '<code>\\n</code> new line: the cursor goes to the start of the next line.'; ar = 'الـ <code>\\n</code> سطر جديد: الـ cursor بينزل لأول السطر اللي تحته.'; }
      else if (x === '\\t') { const to = (Math.floor(c / 8) + 1) * 8; for (let q = c; q < to; q++) sk.push(q); en = `<code>\\t</code> tab: the cursor jumps ${to - c} spaces, to the next stop. Stops are usually every 8 columns ‡.`; ar = `الـ <code>\\t</code> tab: الـ cursor بينط ${to - c} خانات لحد المحطة الجاية، والمحطات غالبًا كل 8 أعمدة ‡.`; c = to; }
      else if (x === '\\b') { c--; en = '<code>\\b</code> backspace: the cursor moves back one place, onto the y. Nothing is erased yet.'; ar = 'الـ <code>\\b</code> backspace: الـ cursor رجع خانة وبقى فوق الـ y، ولسه مفيش حاجة اتمسحت.'; }
      else { const s = x === '\\\\' ? '\\' : x, over = g[r][c] != null; [...s].forEach(k => { g[r][c++] = k; });
        en = x === '\\\\' ? '<code>\\\\</code> displays <b>one</b> backslash character.' : over ? 'The new y is written <b>over</b> the old one. The screen shows Okay.' : j && p[j - 1] === '\\t' && p[0] === ' one' ? `Only <b>${x}</b> is left: the letter t was part of <code>\\t</code>.` : j && p[j - 1] === '\\n' && p[0] === 'C:' ? 'Only <b>ew</b> is left: the letter n was part of <code>\\n</code>.' : `Ordinary characters: <b>${x.trim()}</b> is printed as it is.`;
        ar = x === '\\\\' ? 'الـ <code>\\\\</code> بتطبع <b>backslash واحدة</b>.' : over ? 'الـ y الجديدة اتكتبت <b>فوق</b> القديمة، والشاشة فيها Okay.' : j && p[j - 1] === '\\t' && p[0] === ' one' ? `فاضل <b>${x}</b> بس: حرف الـ t راح مع <code>\\t</code>.` : j && p[j - 1] === '\\n' && p[0] === 'C:' ? 'فاضل <b>ew</b> بس: حرف الـ n راح مع <code>\\n</code>.' : `حروف عادية: <b>${x.trim()}</b> بتتطبع زي ما هي.`; }
      S.push({ g, sk, r, c, en, ar });
    });
    return S;
  }
  function Cursor({ ar }) {
    const [k, setK] = useState(0), p = CU[k][1], S = walk(p), [i, ctl] = useRun(S.length, 1900), st = S[i], w = 310 / COLS, h = 27;
    return html`<figure className="fig"><div className="fig-stage"><div className="cpv2-w" dir="ltr"><div className="cpv2-chips" role="group" aria-label="Text to print">${CU.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => { setK(j); ctl.reset(); }}>${x[0]}</button>`)}</div>
      <div className="cpv2-tape" aria-hidden="true">${p.map((x, j) => html`<i key=${j} className=${cx(x[0] === '\\' && 'cpv2-esc', j < i && 'cpv2-past', j === i && 'cpv2-cur')}>${x}</i>`)}</div>
      <svg className="cpv2-svg" viewBox=${`-2 -2 314 ${h * 2 + 4}`} role="img" aria-label="Two lines of the screen, with the cursor">${[0, 1].map(r => Array.from({ length: COLS }, (_, c) => html`<g key=${r + '-' + c}><rect x=${c * w} y=${r * h} width=${w} height=${h} className=${cx('cpv2-cell', st.sk.length && r === st.r && st.sk.includes(c) && 'cpv2-skip')} />${st.g[r][c] && html`<text x=${c * w + w / 2} y=${r * h + 19} textAnchor="middle">${st.g[r][c]}</text>`}</g>`))}
        <rect x=${st.c * w} y=${st.r * h} width=${w} height=${h} className="cpv2-cu" /></svg></div></div>
      <${Cap} en=${st.en} ar=${st.ar} showAr=${ar} /><${RunBar} n=${S.length} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 10: bytes flow from the keyboard to memory, and from memory to the screen ── */
  const ST = [['cin >> a >> b', ['int a, b;', 'cin >> a >> b;', 'cout << a - b;']], ['cin >> b >> a', ['int a, b;', 'cin >> b >> a;', 'cout << a - b;']], ['cin >> name', ['string name;', 'cin >> name;', 'cout << name;']], ['getline', ['string name;', 'getline(cin, name);', 'cout << name;']]];
  function Streams({ ar }) {
    const [k, setK] = useState(1), num = k < 2, R = recorder(num ? { a: null, b: null } : { name: null });
    if (num) {
      const o = k ? ['b', 'a'] : ['a', 'b'], v = k ? { b: 7, a: 4 } : { a: 7, b: 4 };
      R.step([0], 'Two places are reserved. The values are still garbage.', 'اتحجز مكانين، والقيم لسه garbage.', null, null, { used: 0, act: 1 });
      R.step([1], 'The user types <code>7 4</code> and presses Enter.', 'المستخدم كتب <code>7 4</code> وداس Enter.', null, null, { used: 0, act: 0 });
      R.step([1], `<b>Input stream.</b> The first value goes to the first variable written: ${o[0]} = 7.`, `ده الـ <b>input stream</b>: أول قيمة راحت لأول متغير مكتوب: <code>${o[0]} = 7</code>`, { [o[0]]: 7 }, null, { used: 1, act: 1, f: 'input stream: keyboard → memory' });
      R.step([1], `The second value goes to the second variable: ${o[1]} = 4.`, `وتاني قيمة راحت لتاني متغير: <code>${o[1]} = 4</code>`, { [o[1]]: 4 }, null, { used: 3, act: 1, f: 'input stream: keyboard → memory' });
      R.step([2], `<b>Output stream.</b> a - b = ${v.a} - ${v.b} = <b>${v.a - v.b}</b>.`, `ده الـ <b>output stream</b>، والحسبة: ${L(`${v.a} - ${v.b} = ${v.a - v.b}`)}`, null, String(v.a - v.b), { used: 3, act: 2, f: 'output stream: memory → screen' });
    } else {
      const g = k === 3, s = g ? 'Ali Hassan' : 'Ali';
      R.step([0], 'A place for a text is reserved.', 'اتحجز مكان لنص.', null, null, { used: 0, act: 1 });
      R.step([1], 'The user types <code>Ali Hassan</code> and presses Enter.', 'المستخدم كتب <code>Ali Hassan</code> وداس Enter.', null, null, { used: 0, act: 0 });
      R.step([1], g ? '<b>getline</b> reads the full line, spaces included ‡.' : '<b>cin &gt;&gt;</b> stops at the first space. Hassan is not read ‡.', g ? 'الـ <b>getline</b> بتقرا السطر كله بالمسافات ‡.' : 'الـ <b>cin</b> وقفت عند أول مسافة، و Hassan ما اتقرتش ‡.', { name: s }, null, { used: s.length, act: 1, f: 'input stream: keyboard → memory' });
      R.step([2], `The value of name is printed: <b>${s}</b>.`, `اتطبعت قيمة name:${L('<b>' + s + '</b>')}`, null, s, { used: s.length, act: 2, f: 'output stream: memory → screen' });
    }
    const [i, ctl] = useRun(R.S.length, 2200), st = R.S[i], ty = num ? '7 4' : 'Ali Hassan', B = j => st.act === j ? 'cpv2-act' : '';
    return html`<figure className="fig"><div className="fig-stage"><div className="cpv2-w" dir="ltr"><div className="cpv2-chips" role="group" aria-label="Input statement">${ST.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => { setK(j); ctl.reset(); }}>${x[0]}</button>`)}</div>
      <${Code} lines=${ST[k][1]} on=${st.at} /><div className="cpv2-io"><div className=${B(0)}><b>Keyboard</b><p>${i ? html`<s>${ty.slice(0, st.used)}</s>${ty.slice(st.used)}` : ' '}</p></div><div className=${B(1)}><b>Main memory</b>${Object.keys(st.vars).map(n => html`<p key=${n}>${n} = ${st.vars[n] == null ? '?' : st.vars[n]}</p>`)}</div><div className=${B(2)}><b>Screen</b><p>${st.out.join('') || ' '}</p></div></div>
      <p className="cpv2-flow">${st.f || ' '}</p></div></div>
      <${Cap} en=${st.en} ar=${st.ar} showAr=${ar} /><${RunBar} n=${R.S.length} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 11: the percentage, with float and with int ── */
  const PC = t => [t + ' mark, fullexam;', t + ' percentage;', 'cin >> mark;', 'cin >> fullexam;', 'percentage = mark/fullexam', '             * 100;', 'cout << "The percentage is: ";', 'cout << percentage;'];
  function Percent({ ar }) {
    const [k, setK] = useState(0), [m, setM] = useState(45), [f, setF] = useState(60), R = recorder({ mark: null, fullexam: null, percentage: null });
    const q = k ? Math.trunc(m / f) : Math.fround(m / f), p = k ? q * 100 : Math.fround(q * 100), Q = k ? String(q) : six(q), P = k ? String(p) : six(p);
    R.step([0, 1], 'Three variables. The question marks are garbage.', 'تلات متغيرات، وعلامات الاستفهام معناها garbage.');
    R.step([2], `The user types ${m}.`, `المستخدم كتب ${L(m)}.`, { mark: m }); R.step([3], `The user types ${f}.`, `المستخدم كتب ${L(f)}.`, { fullexam: f });
    R.step([4], k ? `<b>int / int</b> drops the fraction: ${m} / ${f} = <b>${Q}</b>.` : `Division first: ${m} / ${f} = <b>${Q}</b>.`, k ? `قسمة <b>int على int</b> بترمي الكسر:${L(`${m} / ${f} = <b>${Q}</b>`)}` : `القسمة الأول:${L(`${m} / ${f} = <b>${Q}</b>`)}`);
    R.step([5], `Then ${Q} * 100 = <b>${P}</b>, stored in percentage.`, `وبعدها الضرب، والناتج يتخزن:${L(`${Q} * 100 = <b>${P}</b>`)}`, { percentage: P });
    R.step([6], 'The text in quotes is printed as it is.', 'النص اللي بين الـ quotes بيتطبع زي ما هو.', null, 'The percentage is: ');
    R.step([7], k && m % f ? 'It compiles and runs, but the answer is wrong: a <b>logic error</b>.' : 'The value is printed on the same line, because nothing asked for a new one.', k && m % f ? 'البرنامج اشتغل بس الإجابة غلط، يعني <b>logic error</b>.' : 'القيمة اتطبعت على نفس السطر، لأن مفيش أمر بسطر جديد.', null, P);
    const [i, ctl] = useRun(R.S.length, 1900), st = R.S[i], up = g => x => { g(x); ctl.reset(); };
    return html`<figure className="fig"><div className="fig-stage"><div className="cpv2-w" dir="ltr"><${Tabs} list=${['float (right)', 'int (wrong)']} i=${k} set=${up(setK)} label="Type of the variables" />
      <div className="cpv1-nums"><${Num} l="mark" v=${m} set=${up(setM)} min=${0} max=${100} by=${5} /><${Num} l="full" v=${f} set=${up(setF)} min=${20} max=${100} by=${10} /></div>
      <${Vars} st=${st} /><${Code} lines=${PC(k ? 'int' : 'float')} on=${st.at} /><${Screen} out=${st.out.length ? [st.out.join('')] : []} /></div></div>
      <${Cap} en=${st.en} ar=${st.ar} showAr=${ar} /><${RunBar} n=${R.S.length} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── sections 12 and 13: the programs of Lab 1 and Lab 2 (the messages to the user are left out) ── */
  const LB = [
    ['int n1, n2, sum;', 'cin >> n1;', 'cin >> n2;', 'sum = n1 + n2;', 'cout << sum;'],
    ['float length, width;', 'float sqrArea, rectArea;', 'cin >> length;', 'cin >> width;', 'sqrArea = length*length;', 'rectArea = length*width;', 'cout << sqrArea << "\\n";', 'cout << rectArea << "\\n";'],
    ['float number, root;', 'cin >> number;', 'root = sqrt(number);', 'cout << root;'],
    ['int hours, mins, seconds;', 'int totalSeconds;', 'cin >> hours;', 'cin >> mins;', 'cin >> seconds;', 'totalSeconds = (hours*3600)', '     + (mins*60) + seconds;', 'cout << totalSeconds;']];
  const RT = [1296, 144, 50, 2];
  function Labs({ ar }) {
    const [k, setK] = useState(3), [v, setV] = useState([[12, 30], [5, 3], [0], [2, 15, 30]]), a = v[k];
    const names = [['n1', 'n2', 'sum'], ['length', 'width', 'sqrArea', 'rectArea'], ['number', 'root'], ['hours', 'mins', 'seconds', 'totalSeconds']][k], R = recorder(Object.fromEntries(names.map(n => [n, null])));
    const rd = (ln, n, x) => R.step([ln], `Read ${n}: ${x}.`, `اقرا <code>${n}</code> وقيمته ${L(x)}.`, { [n]: x }), dec = l => R.step(l, 'The variables are declared. No values yet.', 'أعلنّا المتغيرات، ولسه من غير قيم.');
    const eq = (l, n, s, r) => R.step(l, `${s} = <b>${r}</b>`, `الحساب:${L(`${s} = <b>${r}</b>`)}`, { [n]: r }), pr = (l, r) => R.step([l], `The result is printed: <b>${r}</b>.`, `اتطبع الناتج: <b>${L(r)}</b>`, null, String(r));
    if (k === 0) { const s = a[0] + a[1]; dec([0]); rd(1, 'n1', a[0]); rd(2, 'n2', a[1]); eq([3], 'sum', `${a[0]} + ${a[1]}`, s); pr(4, s); }
    if (k === 1) { const s = a[0] * a[0], r = a[0] * a[1]; dec([0, 1]); rd(2, 'length', a[0]); rd(3, 'width', a[1]); eq([4], 'sqrArea', `${a[0]} * ${a[0]}`, s); eq([5], 'rectArea', `${a[0]} * ${a[1]}`, r); pr(6, s); pr(7, r); }
    if (k === 2) { const n = RT[a[0]], r = six(Math.fround(Math.sqrt(n))); dec([0]); rd(1, 'number', n); eq([2], 'root', `sqrt(${n})`, r); pr(3, r); }
    if (k === 3) { const [h, m, s] = a, t = h * 3600 + m * 60 + s; dec([0, 1]); rd(2, 'hours', h); rd(3, 'mins', m); rd(4, 'seconds', s); eq([5, 6], 'totalSeconds', `${h * 3600} + ${m * 60} + ${s}`, t); pr(7, t); }
    const [i, ctl] = useRun(R.S.length, 1700), st = R.S[i], up = j => x => { setV(v.map((z, q) => q === k ? z.map((y, w) => w === j ? x : y) : z)); ctl.reset(); };
    return html`<figure className="fig"><div className="fig-stage"><div className="cpv2-w" dir="ltr"><${Tabs} list=${['Sum', 'Areas', 'Root', 'Seconds']} i=${k} set=${x => { setK(x); ctl.reset(); }} label="Lab program" />
      ${k === 2 ? html`<div className="cpv2-chips" role="group" aria-label="Number">${RT.map((x, j) => html`<button key=${x} aria-pressed=${String(j === a[0])} onClick=${() => up(0)(j)}>${x}</button>`)}</div>`
        : html`<div className=${'cpv1-nums' + (k === 3 ? ' cpv1-three' : '')}>${a.map((x, j) => html`<${Num} key=${names[j]} l=${names[j]} v=${x} set=${up(j)} min=${0} max=${k === 3 ? (j ? 59 : 9) : 99} by=${k === 3 && j ? 5 : 1} />`)}</div>`}
      <${Vars} st=${st} /><${Code} lines=${LB[k]} on=${st.at} /><${Screen} out=${st.out} /></div></div>
      <${Cap} en=${st.en} ar=${st.ar} showAr=${ar} /><${RunBar} n=${R.S.length} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 14: practice A and B: tap the five errors ── */
  const BG = [
    { goal: 'It should print the sum of two numbers.', ls: ['#include <iostream>', 'using namespace std', 'int main() {', 'int n1, n2; sum;', 'cout >> "Enter two numbers";', 'cin >> n1 >> n2;', 'sum = n1 + n2;', 'cout << "Sum = << sum;', 'Return 0;', '}'],
      b: [[[1], 'Syntax: the semicolon is missing. <code>using namespace std;</code>', 'ده syntax error: ناقص semicolon. الصح <code>using namespace std;</code>'], [[3], 'Syntax: commas between the names. <code>int n1, n2, sum;</code>', 'ده syntax error: بين الأسماء comma. الصح <code>int n1, n2, sum;</code>'], [[4], 'Syntax: wrong arrows. Output is <code>cout &lt;&lt;</code>', 'ده syntax error: السهم معكوس. الطباعة <code>cout &lt;&lt;</code>'], [[7], 'Syntax: the text is not closed. <code>"Sum = "</code>', 'ده syntax error: النص مش مقفول. الصح <code>"Sum = "</code>'], [[8], 'Syntax: capital R. <code>return 0;</code>', 'ده syntax error: حرف R كبير. الصح <code>return 0;</code>']] },
    { goal: 'Exam out of 60. It should print the exact percentage.', ls: ['#include <iostream>', 'using namespace std;', 'int main() {', 'const float full;', 'full = 60;', 'int mark, percentage;', 'cin << mark;', 'percentage = mark/full * 100%;', 'cout << Percentage;', 'return 0;', '}'],
      b: [[[3, 4], 'Syntax: a constant takes its value in the declaration. <code>const float full = 60;</code> One correction fixes both lines.', 'ده syntax error: الثابت بياخد قيمته في الإعلان. الصح <code>const float full = 60;</code> وتصليحة واحدة بتحل السطرين.'], [[5], '<b>Logic:</b> int loses the fraction. <code>float mark, percentage;</code>', 'ده <b>logic error</b>: الـ int بيضيّع الكسر. الصح <code>float mark, percentage;</code>'], [[6], 'Syntax: input is <code>cin &gt;&gt; mark;</code>', 'ده syntax error: الإدخال <code>cin &gt;&gt; mark;</code>'], [[7], 'Syntax: write <code>100</code>, not <code>100%</code>', 'ده syntax error: اكتب <code>100</code> من غير علامة <code>%</code>'], [[8], 'Syntax: not declared. The variable is <code>percentage</code>, small p.', 'ده syntax error: مش متعلن. المتغير اسمه <code>percentage</code> بحرف صغير.']] }];
  function Bugs({ ar }) {
    const [k, setK] = useState(0), [got, setGot] = useState([]), [sel, setSel] = useState(null), B = BG[k], of = j => B.b.findIndex(x => x[0].includes(j)), cur = sel == null ? null : of(sel);
    const tap = j => { setSel(j); const e = of(j); if (e >= 0 && !got.includes(e)) setGot(got.concat(e)); }, all = got.length === 5;
    const say = sel == null ? (all ? ['All five errors are marked. Tap a red line to read its correction.', 'الخمس غلطات متعلّمة. اضغط على أي سطر أحمر وشوف تصليحه.'] : [B.goal + ' Tap the lines that have an error.', 'دوّر على خمس غلطات: اضغط على السطر اللي فيه غلطة.']) : cur >= 0 ? B.b[cur].slice(1) : ['This line is right. Keep looking.', 'السطر ده سليم. كمّل تدوير.'];
    return html`<figure className="fig"><div className="fig-stage"><div className="cpv2-w" dir="ltr"><${Tabs} list=${['Practice A', 'Practice B']} i=${k} set=${x => { setK(x); setGot([]); setSel(null); }} label="Program" />
      <div className="cpv2-bug">${B.ls.map((l, j) => { const e = of(j); return html`<button key=${j} className=${cx(e >= 0 && got.includes(e) && 'cpv2-hit', j === sel && 'cpv2-sel', j === sel && e < 0 && 'cpv2-fine')} onClick=${() => tap(j)}>${l}</button>`; })}</div></div></div>
      <${Cap} en=${say[0]} ar=${say[1]} showAr=${ar} />
      <div className="fig-bar"><span className="cpv1-n">Found ${got.length} / 5</span><span className="grow"></span><button className="fig-btn" onClick=${() => { setGot([0, 1, 2, 3, 4]); setSel(null); }}>Show all</button><button className="fig-btn" onClick=${() => { setGot([]); setSel(null); }}>↻ Reset</button></div></figure>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'cp-firstprog': First, 'cp-namecheck': Names, 'cp-ram': Ram, 'cp-sixtypes': Types, 'cp-globloc': Scope, 'cp-cursor': Cursor, 'cp-streams': Streams, 'cp-percent': Percent, 'cp-labruns': Labs, 'cp-fivebugs': Bugs });
})();

/* ── part L3 ── */
/* ── part L3 ── */
// Computer Programming visuals, Lecture 3 (Operators): assignment traced, division as groups, the sum program (int / float), an expression reduced one operation at a time
// (typed by the student too), prefix / postfix, the six comparisons, = against ==, the logic gates, the eight logical exercises and the conditional operator.
// Uses window.CPFLOW of figs-1.js. Typed input goes through the small parser below, never eval.
(function () {
  const { useState } = React;
  const { html, Cap } = window.FIGKIT;
  const { Flow, useRun, RunBar, recorder, Vars, Screen, Num, Tabs, Code, seenOf } = window.CPFLOW;
  const CSS = `
.cpv3-hist{ font:600 .8rem/1.6 var(--mono); font-variant-ligatures:none; background:var(--paper-2); border-radius:8px; padding:6px 8px; white-space:pre-wrap; overflow-wrap:anywhere; min-height:135px; color:var(--ink); }
.cpv3-hist > div{ color:var(--graphite); } .cpv3-hist > div.cpv3-last{ color:var(--ink); font-weight:700; }
.cpv3-hist mark{ background:color-mix(in srgb, var(--fig-k) 26%, var(--paper)); color:inherit; border-radius:4px; padding:2px 0; box-shadow:0 0 0 1px var(--fig-k); }
.cpv3-in{ display:flex; gap:6px; align-items:center; justify-content:center; margin:0 0 8px; font:600 .82rem/1.2 var(--body); }
.cpv3-in input{ flex:1 1 0; min-width:0; max-width:230px; min-height:36px; font:700 .95rem/1 var(--mono); font-variant-ligatures:none; padding:4px 8px; border:1.5px solid var(--graphite); border-radius:8px; background:var(--paper); color:var(--ink); }
.cpv3-grp{ display:flex; flex-wrap:wrap; gap:5px; justify-content:center; align-items:center; min-height:62px; margin:0 0 8px; }
.cpv3-grp > span{ display:inline-flex; flex-wrap:wrap; gap:3px; max-width:112px; border:1.5px solid var(--fig-k); border-radius:7px; padding:4px; background:var(--paper); }
.cpv3-grp > span.cpv3-rest{ border:1.5px dashed var(--pen); }
.cpv3-grp i{ width:8px; height:8px; border-radius:50%; background:var(--fig-k); } .cpv3-grp .cpv3-rest i{ background:var(--pen); }
.cpv3-res{ display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:6px; }
.cpv3-res > div{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper); text-align:center; padding:6px 2px; font:600 .8rem/1.3 var(--mono); color:var(--ink); } .cpv3-res b{ display:block; font-size:1.05rem; color:var(--fig-k); }
.cpv3-six{ display:grid; grid-template-columns:1fr 1fr; gap:5px; }
.cpv3-six > div{ display:flex; justify-content:space-between; align-items:center; border:1.5px solid var(--line); border-radius:7px; background:var(--paper); padding:5px 7px; font:600 .8rem/1.3 var(--mono); font-variant-ligatures:none; color:var(--ink); }
.cpv3-six b{ font:700 .75rem/1.2 var(--body); color:var(--graphite); } .cpv3-six > div.cpv3-t{ border-color:var(--ok); } .cpv3-six > div.cpv3-t b{ color:var(--ok); } .cpv3-six > div.cpv3-now{ box-shadow:0 0 0 2px var(--fig-k); }
.cpv3-gate{ display:block; width:100%; height:auto; max-width:300px !important; margin:0 auto 6px; } .cpv3-gate text{ font:700 15px/1 var(--mono); fill:var(--ink); }
.cpv3-gate .cpv3-body{ fill:var(--paper); stroke:var(--ink); stroke-width:2; } .cpv3-gate .cpv3-wire{ stroke:var(--graphite); stroke-width:2.5; fill:none; } .cpv3-gate .cpv3-wire.cpv3-hot{ stroke:var(--fig-k); stroke-width:4; }
.cpv3-sw{ display:flex; gap:8px; justify-content:center; margin:0 0 6px; } .cpv3-sw button{ min-height:36px; min-width:104px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); font:700 .84rem/1 var(--mono); cursor:pointer; } .cpv3-sw button[aria-pressed="true"]{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 20%, var(--paper)); }
.cpv3-tt{ display:grid; border:1.5px solid var(--line); border-radius:8px; overflow:hidden; } .cpv3-tt > div{ display:grid; grid-template-columns:repeat(3, 1fr); text-align:center; font:600 .8rem/1.75 var(--mono); font-variant-ligatures:none; color:var(--ink); } .cpv3-tt > div:first-child{ font-weight:800; background:var(--paper-2); }
.cpv3-tt > div.cpv3-now{ background:color-mix(in srgb, var(--fig-k) 24%, var(--paper)); font-weight:800; }
.cpv3-ord{ display:grid; grid-template-columns:1fr 1fr; gap:6px; margin:0 0 8px; } .cpv3-ord > div{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:6px; text-align:center; font:700 .82rem/1.3 var(--body); color:var(--graphite); } .cpv3-ord > div.cpv3-now{ border-color:var(--fig-k); color:var(--ink); background:color-mix(in srgb, var(--fig-k) 20%, var(--paper)); }
`;
  if (!document.getElementById('cpv3-css')) { const s = document.createElement('style'); s.id = 'cpv3-css'; s.textContent = CSS; document.head.appendChild(s); }
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const L = s => `<span class="ltr">${esc(s)}</span>`, B = s => `<bdi dir="ltr">${esc(s)}</bdi>`;

  /* ── numbers as cout prints them, and the expression engine ── */
  const fmt = (v, f) => {
    if (typeof v === 'boolean' || !f) return String(v);
    if (v !== 0 && (Math.abs(v) >= 1e6 || Math.abs(v) < 1e-4)) { const [m, e] = v.toExponential(5).split('e'); return +m + 'e' + e[0] + e.slice(1).padStart(2, '0'); }
    return String(+v.toPrecision(6));
  };
  // levels of the lecture: 2 = ++ -- !, 3 = * / %, 4 = + -, 6 = < <= > >=, 7 = == !=, 8 = &&, 9 = ||
  const LV = { '*': 3, '/': 3, '%': 3, '+': 4, '-': 4, '<': 6, '<=': 6, '>': 6, '>=': 6, '==': 7, '!=': 7, '&&': 8, '||': 9 };
  function parse(src) {
    const tk = []; const re = /\s*(\d+\.\d+|\d+|[A-Za-z]\w*|\+\+|--|&&|\|\||[<>=!]=|[-+*/%<>!()])/y; let m; re.lastIndex = 0; const end = src.replace(/\s+$/, '').length;
    while (re.lastIndex < end) { m = re.exec(src); if (!m) throw 'read'; tk.push(m[1]); }
    let p = 0; const peek = () => tk[p], isId = x => /^[A-Za-z]/.test(x || '');
    function atom() {
      const x = tk[p++];
      if (x === '(') { const e = bin(9); if (tk[p++] !== ')') throw 'read'; return { t: 'p', e }; }
      if (x === '!') return { t: 'not', e: atom() };
      if ((x === '++' || x === '--') && isId(peek())) return { t: 'pre', op: x, name: tk[p++] };
      if (/^\d/.test(x || '')) return { t: 'n', v: +x, f: x.includes('.'), s: x };
      if (isId(x)) { if (peek() === '++' || peek() === '--') return { t: 'post', op: tk[p++], name: x }; return { t: 'v', name: x }; }
      throw 'read';
    }
    function bin(lv) { if (lv < 3) return atom(); let l = bin(lv - 1); while (LV[peek()] === lv) { const op = tk[p++]; l = { t: 'b', op, l, r: bin(lv - 1) }; } return l; }
    const e = bin(9); if (p < tk.length) throw 'read'; return norm(e);
  }
  // (5) and ((x)) lose their extra parentheses
  function norm(n) { if (n.t === 'p') { const e = norm(n.e); return e.t === 'n' || e.t === 'p' ? e : { t: 'p', e }; } if (n.t === 'not') return { t: 'not', e: norm(n.e) }; if (n.t === 'b') return Object.assign({}, n, { l: norm(n.l), r: norm(n.r) }); return n; }
  const val = n => n.t === 'n';
  // the operation done next: deepest parentheses, then the highest level, then the leftmost
  function next(root) {
    let best = null, pos = 0;
    (function go(n, d) {
      const see = lv => { const k = [-d, lv, pos++]; if (!best || k[0] < best.k[0] || (k[0] === best.k[0] && (k[1] < best.k[1] || (k[1] === best.k[1] && k[2] < best.k[2])))) best = { k, n }; };
      if (n.t === 'p') go(n.e, d + 1); else if (n.t === 'not') { if (val(n.e) || (n.e.t === 'p' && val(n.e.e))) see(2); else go(n.e, d); }
      else if (n.t === 'pre' || n.t === 'post') see(2); else if (n.t === 'b') { go(n.l, d); if (val(n.l) && val(n.r)) see(LV[n.op]); go(n.r, d); }
    })(root, 0);
    return best && best.n;
  }
  // spaces around every sign but * / %, and parentheses around a negative number on the right of a sign
  const sg = op => LV[op] === 3 ? op : ' ' + op + ' ';
  const show = n => n.t === 'n' ? (n.s || fmt(n.v, n.f)) : n.t === 'v' ? n.name : n.t === 'p' ? '(' + show(n.e) + ')' : n.t === 'not' ? '!' + show(n.e) : n.t === 'pre' ? n.op + n.name : n.t === 'post' ? n.name + n.op : show(n.l) + sg(n.op) + right(n.r);
  const neg = n => n.t === 'n' && typeof n.v === 'number' && n.v < 0, right = n => neg(n) ? '(' + show(n) + ')' : show(n);
  // the text cut in three around the active operation
  function cut(root, a) {
    const out = ['', '', '']; let hit = 0; const add = s => { out[hit ? 2 : 0] += s; };
    (function go(n) { if (n === a) { out[1] = show(n); hit = 1; } else if (n.t === 'p') { add('('); go(n.e); add(')'); } else if (n.t === 'not') { add('!'); go(n.e); } else if (n.t === 'b') { go(n.l); add(sg(n.op)); if (neg(n.r)) add(right(n.r)); else go(n.r); } else add(show(n)); })(root); return out;
  }
  const swap = (n, a, b) => { if (n === a) return b; if (n.t === 'p') { const e = swap(n.e, a, b); return val(e) ? e : { t: 'p', e }; } if (n.t === 'not') return { t: 'not', e: swap(n.e, a, b) }; if (n.t === 'b') return Object.assign({}, n, { l: swap(n.l, a, b), r: swap(n.r, a, b) }); return n; };
  const fill = (n, vars) => n.t === 'v' ? (n.name in vars ? { t: 'n', v: vars[n.name] } : (() => { throw 'name'; })()) : n.t === 'p' ? { t: 'p', e: fill(n.e, vars) } : n.t === 'not' ? { t: 'not', e: fill(n.e, vars) } : n.t === 'b' ? Object.assign({}, n, { l: fill(n.l, vars), r: fill(n.r, vars) }) : n;
  function apply(op, l, r) {
    const f = !!(l.f || r.f), a = l.v, b = r.v;
    if (op === '&&') return { v: !!a && !!b }; if (op === '||') return { v: !!a || !!b };
    if (LV[op] > 5) return { v: op === '<' ? a < b : op === '<=' ? a <= b : op === '>' ? a > b : op === '>=' ? a >= b : op === '==' ? +a === +b : +a !== +b };
    if ((op === '/' || op === '%') && +b === 0) throw 'zero'; if (op === '%' && f) throw 'mod';
    const v = op === '+' ? +a + +b : op === '-' ? a - b : op === '*' ? a * b : op === '%' ? a % b : f ? a / b : Math.trunc(a / b);
    if (!f && Math.abs(v) > 2147483647) throw 'big';
    return { v: v === 0 ? 0 : v, f };
  }
  // the whole run: [{ line: [before, active, after], en, ar }]
  function solve(src, vars) {
    let n = parse(src), steps = [], v = Object.assign({}, vars), guard = 0; const hasVars = /[A-Za-z]/.test(src);
    if (hasVars) { steps.push({ line: ['', '', show(n)], en: 'The expression. First put the values in place of the names.', ar: 'ده التعبير. الأول حط القيم مكان الأسماء.', vars: v }); n = fill(n, v); }
    while (!val(n) && guard++ < 40) {
      if (n.t === 'p') { n = n.e; continue; }
      const a = next(n); let r, en, ar, w = show(a);
      if (a.t === 'pre' || a.t === 'post') {
        const o = v[a.name], z = a.op === '++' ? o + 1 : o - 1; r = { t: 'n', v: a.t === 'pre' ? z : o };
        en = a.t === 'pre' ? `<b>Prefix:</b> ${a.name} changes to ${z} first, and ${z} is used.` : `<b>Postfix:</b> the old value ${o} is used, then ${a.name} becomes ${z}.`;
        ar = a.t === 'pre' ? `الـ <b>prefix</b>: القيمة بقت ${B(z)} الأول، وبعدين استخدمناها.` : `الـ <b>postfix</b>: استخدمنا القديمة ${B(o)}، وبعدها المتغير بقى ${B(z)}.`;
        steps.push({ line: cut(n, a), en, ar, vars: v }); v = Object.assign({}, v, { [a.name]: z }); n = swap(n, a, r); continue;
      }
      if (a.t === 'not') { const q = a.e.t === 'p' ? a.e.e : a.e; r = { t: 'n', v: !q.v }; en = `<b>!</b> reverses it: ${r.v}.`; ar = `علامة <b>NOT</b> بتعكس، فالناتج ${B(r.v)}.`; }
      else {
        const o = apply(a.op, a.l, a.r); r = { t: 'n', v: o.v, f: o.f }; const lv = LV[a.op], cutInt = a.op === '/' && !o.f && a.l.v % a.r.v !== 0, rs = fmt(o.v, o.f);
        const inP = (function dp(x, d) { return x === a ? d : x.t === 'p' ? dp(x.e, d + 1) : x.t === 'not' ? dp(x.e, d) : x.t === 'b' ? dp(x.l, d) || dp(x.r, d) : 0; })(n, 0) > 0;
        en = `<b>${esc(w)}</b> gives <b>${rs}</b>. ` + (cutInt ? 'Both are integers: the fraction is cut off.' : inP ? 'Parentheses come first.' : lv === 3 ? '* / % come before + and -, from left to right.' : lv === 4 ? 'Now + and -, from left to right.' : lv < 8 ? 'The arithmetic is finished, so compare.' : lv === 8 ? 'AND needs both to be true.' : 'OR needs at least one true.');
        ar = `الخطوة دي:${L(w + '  gives  ' + rs)}` + (cutInt ? 'الاتنين integers، فالكسر بيتشال.' : inP ? 'الأقواس الأول.' : lv === 3 ? 'الضرب والقسمة والباقي قبل الجمع والطرح، من الشمال لليمين.' : lv === 4 ? 'دلوقتي الجمع والطرح، من الشمال لليمين.' : lv < 8 ? 'الحساب خلص، فنقارن.' : lv === 8 ? 'الـ AND محتاجة الاتنين true.' : 'الـ OR يكفيها واحد true.');
      }
      steps.push({ line: cut(n, a), en, ar, vars: v }); n = swap(n, a, r);
    }
    return { steps, res: n, vars: v };
  }
  // the first line and the newest ones, at most six in all
  const Hist = ({ steps, i }) => html`<div className="cpv3-hist" dir="ltr">${steps.slice(0, i + 1).map((s, j) => i > 5 && j > 0 && j < i - 3 ? (j === 1 ? html`<div key="gap">...</div>` : null) : html`<div key=${j} className=${j === i ? 'cpv3-last' : ''}>${s.line[0]}${s.line[1] && (j === i ? html`<mark>${s.line[1]}</mark>` : s.line[1])}${s.line[2]}</div>`)}</div>`;

  /* ── section 0: assignment, line by line ── */
  const AS = [
    { tab: 'Program', v: ['a', 'b'], code: ['int a, b;', 'a = 10;', 'b = 4;', 'a = b;', 'b = 7;', 'cout << "a:";  cout << a;', 'cout << " b:"; cout << b;'], run: R => {
      R.step([0], 'Two variables, no values yet: <b>?</b> means a garbage value.', 'متغيرين لسه مالهمش قيم: علامة <b>?</b> يعني قيمة مش معروفة.');
      R.step([1], 'The rvalue 10 is stored in the lvalue a.', 'القيمة 10 (rvalue) اتخزنت في a (lvalue).', { a: 10 }); R.step([2], 'b takes 4.', 'المتغير b خد 4.', { b: 4 });
      R.step([3], 'a takes a <b>copy</b> of b. The old 10 is lost.', 'المتغير a خد <b>نسخة</b> من b، والـ 10 القديمة ضاعت.', { a: 4 });
      R.step([4], 'Only b changes. <b>a stays 4</b>: there is no link between them.', 'اللي اتغير b بس. <b>قيمة a فضلت 4</b>، مفيش ربط بينهم.', { b: 7 });
      R.step([5], 'Print the text, then the value of a.', 'اطبع الكلام، وبعده قيمة a.', null, 'a:4'); R.step([6], 'The screen shows <b>a:4 b:7</b>.', `الشاشة عليها:${L('a:4 b:7')}`, null, null, { all: 'a:4 b:7' }); } },
    { tab: 'a = 2+(b=5)', v: ['a', 'b'], code: ['int a, b;', 'a = 2+(b=5);'], run: R => {
      R.step([0], 'No values yet.', 'لسه مفيش قيم.'); R.step([1], 'The parentheses first: <b>b = 5</b>. The value of this assignment is 5.', 'الأقواس الأول: b خدت <b>5</b>، وقيمة التعبير ده 5.', { b: 5 });
      R.step([1], 'Then a = 2 + 5 = <b>7</b>. Same as b = 5; a = 2 + b;', 'بعدها a خدت 2 زائد 5 يعني <b>7</b>.', { a: 7 }); } },
    { tab: 'a = b = c = 5', v: ['a', 'b', 'c'], code: ['int a, b, c;', 'a = b = c = 5;'], run: R => {
      R.step([0], 'No values yet.', 'لسه مفيش قيم.'); R.step([1], 'From <b>right to left</b> ‡: c takes 5.', 'من <b>اليمين للشمال</b> ‡: الأول c خدت 5.', { c: 5 }); R.step([1], 'Then b takes the same 5.', 'بعدها b خدت نفس الـ 5.', { b: 5 }); R.step([1], 'Last, a. All three are 5.', 'آخر واحدة a. التلاتة بقوا 5.', { a: 5 }); } }];
  function Assign({ ar }) {
    const [k, setK] = useState(0), E = AS[k], R = recorder(Object.fromEntries(E.v.map(n => [n, null]))); E.run(R);
    const [i, ctl] = useRun(R.S.length, 1900), st = R.S[i];
    return html`<figure className="fig"><div className="fig-stage"><div className="cpv1-w" dir="ltr"><${Tabs} list=${AS.map(e => e.tab)} i=${k} set=${j => { setK(j); ctl.reset(); }} label="Example" />
      <${Vars} st=${st} /><${Code} lines=${E.code} on=${st.at} />${k === 0 && html`<${Screen} out=${st.all ? [st.all] : st.out} />`}</div></div>
      <${Cap} en=${st.en} ar=${st.ar} showAr=${ar} /><${RunBar} n=${R.S.length} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 1: / counts the full groups, % is what is left ── */
  function DivMod({ ar }) {
    const [x, setX] = useState(17), [y, setY] = useState(5), q = Math.trunc(x / y), r = x % y, dots = n => Array.from({ length: n }, (_, j) => html`<i key=${j}></i>`);
    const en = `${x} = ${y} * ${q} + ${r}. ` + (r === 0 ? 'Nothing is left, so % gives 0.' : q === 0 ? `Not even one full group: / gives 0 and % gives ${x} itself.` : `The ${r} left over ${r === 1 ? 'is' : 'are'} cut from the division and given by %.`);
    const ax = r === 0 ? 'مفيش باقي، فعلامة % بتدّي 0.' : q === 0 ? `مفيش ولا مجموعة كاملة: القسمة بتدّي 0، والباقي هو ${x} نفسه.` : `الباقي ${r} القسمة بتشيله، وعلامة % بترجّعه.`;
    return html`<figure className="fig"><div className="fig-stage"><div className="cpv1-w" dir="ltr"><div className="cpv1-nums"><${Num} l="x" v=${x} max=${31} set=${setX} /><${Num} l="y" v=${y} min=${2} max=${9} set=${setY} /></div>
      <div className="cpv3-grp" role="img" aria-label=${`${q} groups of ${y} and ${r} left`}>${Array.from({ length: q }, (_, j) => html`<span key=${j}>${dots(y)}</span>`)}${r > 0 && html`<span className="cpv3-rest">${dots(r)}</span>`}</div>
      <div className="cpv3-res"><div>${x} / ${y}<b>${q}</b></div><div>${x} % ${y}<b>${r}</b></div><div>${x}.0 / ${y}<b>${fmt(x / y, true)}</b></div></div></div></div>
      <${Cap} en=${en} ar=${L(`${x} = ${y} * ${q} + ${r}`) + ax} showAr=${ar} /></figure>`;
  }

  /* ── section 2: the sum program, int against float ── */
  function SumRun({ ar }) {
    const [k, setK] = useState(0), R = recorder({ sum: null }), T = k ? 'float' : 'int';
    R.step([0], k ? 'With float, the last line stops the compiler. Suppose we <b>remove it</b> and run the rest.' : 'sum starts at 0.', k ? 'مع الـ float آخر سطر مش بيعمل compile. نفترض إننا <b>شلناه</b> وشغّلنا الباقي.' : 'المتغير sum بدأ بـ 0.', { sum: 0 });
    R.step([1], 'Right side with the <b>old</b> value: 0 + 98 = 98.', `اليمين بالقيمة <b>القديمة</b>:${L('0 + 98 = 98')}`, { sum: 98 }); R.step([2], '98 - 70 = 28.', `الطرح:${L('98 - 70 = 28')}`, { sum: 28 }); R.step([3], '28 * 20 = 560.', `الضرب:${L('28 * 20 = 560')}`, { sum: 560 });
    R.step([4], k ? '560 / 6 = <b>93.3333</b>: sum is a float, so the fraction stays.' : '560 / 6 = <b>93</b>: int / int, the fraction is cut.', (k ? 'المتغير float فالكسر فضل:' : 'القسمة بين int و int، فالكسر اتشال:') + L(k ? '560 / 6 = 93.3333' : '560 / 6 = 93'), { sum: k ? '93.3333' : 93 });
    if (k) R.step([5], '<b>% works with integers only</b>, so this line does not compile ‡.', 'علامة <b>%</b> للـ integers بس، فالسطر ده مش بيعمل compile ‡.', null, null, { bad: [5] }); else R.step([5], '93 = 3 * 31, nothing left: 93 % 3 = <b>0</b>.', `مفيش باقي:${L('93 % 3 = 0')}`, { sum: 0 });
    const [i, ctl] = useRun(R.S.length, 1900), st = R.S[i];
    return html`<figure className="fig"><div className="fig-stage"><div className="cpv1-w" dir="ltr"><${Tabs} list=${['int sum', 'float sum']} i=${k} set=${j => { setK(j); ctl.reset(); }} label="Type of sum" />
      <${Vars} st=${st} /><${Code} lines=${[T + ' sum = 0;', 'sum = sum + 98;', 'sum = sum - 70;', 'sum = sum * 20;', 'sum = sum / 6;', 'sum = sum % 3;']} on=${st.bad ? [] : st.at} bad=${st.bad || []} /></div></div>
      <${Cap} en=${st.en} ar=${st.ar} showAr=${ar} /><${RunBar} n=${R.S.length} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── sections 3 and 4: one operation at a time ── */
  const PX = [['z', '7 * 3 % 4 + 20 / 5 - 2'], ['a', '8 + 2 * 3'], ['b', '(5 * 2 - 3) / 6'], ['c', '5 * 2 - 3 / 6'], ['d', '4 + 2 / 4 * 8'], ['nest', '2 * (3 + (8 - 2) / 2)']];
  const ERR = { read: ['Not finished, or not C++ arithmetic. Use numbers, + - * / % and ( ).', 'التعبير ناقص أو فيه حاجة غريبة. استخدم أرقام وعلامات الحساب والأقواس.'], name: ['Numbers only here, no names.', 'هنا أرقام بس، من غير أسماء.'], zero: ['Division by zero: the result is not defined.', 'قسمة على صفر: النتيجة مش محددة.'], mod: ['% with a decimal number does not compile ‡.', 'علامة % مع رقم عشري مش بتعمل compile ‡.'], big: ['Too big for an int.', 'الرقم أكبر من اللي الـ int بيشيله.'] };
  function Precedence({ ar }) {
    const [txt, setTxt] = useState(PX[0][1]); let S = [], res = null, err = null;
    try { const o = solve(txt, {}); S = o.steps; res = o.res; } catch (e) { err = ERR[e] || ERR.read; S = []; }
    if (!err) S = S.concat({ line: ['', fmt(res.v, res.f), ''], en: `The result is <b>${esc(fmt(res.v, res.f))}</b>. The assignment = would come last.`, ar: `الناتج <b>${B(fmt(res.v, res.f))}</b>. ولو فيه تخزين بعلامة = بيبقى آخر حاجة.` });
    const n = Math.max(1, S.length), [i, ctl] = useRun(n, 1900), set = s => { setTxt(s); ctl.reset(); }, st = S[Math.min(i, S.length - 1)];
    return html`<figure className="fig"><div className="fig-stage"><div className="cpv1-w" dir="ltr"><${Tabs} list=${PX.map(p => p[0])} i=${PX.findIndex(p => p[1] === txt)} set=${j => set(PX[j][1])} label="Expression" />
      <label className="cpv3-in">Yours: <input value=${txt} maxLength="26" autoCapitalize="off" autoComplete="off" spellCheck="false" aria-label="Expression to evaluate" onInput=${e => set(e.target.value)} onChange=${() => {}} /></label>
      <${Hist} steps=${S} i=${i} /></div></div>
      <${Cap} en=${err ? err[0] : st.en} ar=${err ? err[1] : st.ar} showAr=${ar} /><${RunBar} n=${n} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── sections 6 and 7: change first or use first ── */
  const TL = ['', ' + 2', ' * 2', ' / 2', ' / 3'];
  function PrePost({ ar }) {
    const [k, setK] = useState(0), [t, setT] = useState(0), [a, setA] = useState(8), F = ['++a', 'a++', '--a', 'a--'], out = k === 4, up = k < 2, pre = k === 0 || k === 2, z = up ? a + 1 : a - 1;
    const R = recorder(out ? { a } : { a, c: null }), calc = x => t === 1 ? x + 2 : t === 2 ? x * 2 : t === 3 ? Math.trunc(x / 2) : t === 4 ? Math.trunc(x / 3) : x, u = pre ? z : a, c = calc(u), how = t ? `${u}${TL[t]} = ${c}` : String(c);
    if (out) {
      R.step([0], `a is ${a} before the line.`, `قيمة a قبل السطر ${B(a)}.`, null, null, { o: -1 });
      R.step([0], `<b>a++</b> prints the old value <b>${a}</b>, then a becomes ${a + 1}.`, `الـ <b>postfix</b> طبع القديمة ${B(a)}، وبعدها a بقت ${B(a + 1)}.`, { a: a + 1 }, null, { o: 0, s: `${a}` });
      R.step([0], `<b>--a</b> brings it back to ${a} and prints it. No space: <b>${a}${a}</b>. The order is guaranteed only since C++17 ‡.`, `الـ <b>prefix</b> رجّعها ${B(a)} وطبعها. من غير مسافة: <b>${B('' + a + a)}</b>. الترتيب ده مضمون من ${B('C++17')} بس ‡.`, { a }, null, { o: 1, s: `${a}${a}` });
    } else {
      R.step([0], `a is ${a}. The sign is <b>${pre ? 'before' : 'after'}</b> the name: ${pre ? 'change first' : 'use first'}.`, `قيمة a هي ${B(a)}. العلامة <b>${pre ? 'قبل' : 'بعد'}</b> الاسم: ${pre ? 'غيّر الأول' : 'استخدم الأول'}.`, null, null, { o: -1 });
      const ch = o => R.step([0], `Change: a becomes <b>${z}</b>.`, `غيّر: قيمة a بقت <b>${B(z)}</b>.`, { a: z }, null, { o }), us = o => R.step([0], `Use ${pre ? 'the new' : 'the <b>old</b>'} value ${u}: c = <b>${how}</b>.`, `استخدم القيمة ${pre ? 'الجديدة' : '<b>القديمة</b>'}:${L('c = ' + how)}`, { c }, null, { o });
      if (pre) { ch(0); us(1); } else { us(0); ch(1); }
    }
    const [i, ctl] = useRun(R.S.length, 2100), st = R.S[i], g = f => x => { f(x); ctl.reset(); }, ord = out ? ['1. print a++', '2. print --a'] : pre ? ['1. change a', '2. use a'] : ['1. use a', '2. change a'];
    return html`<figure className="fig"><div className="fig-stage"><div className="cpv1-w" dir="ltr"><${Tabs} list=${F.concat('cout')} i=${k} set=${g(setK)} label="Form" />${!out && html`<${Tabs} list=${['c = a', '+ 2', '* 2', '/ 2', '/ 3']} i=${t} set=${g(setT)} label="Rest of the line" />`}
      <div className="cpv1-nums"><${Num} l="a before" v=${a} min=${1} max=${30} set=${g(setA)} /></div><${Code} lines=${[out ? 'cout << a++ << --a;' : `c = ${F[k]}${TL[t]};`]} on=${[0]} /><div style=${{ height: '8px' }}></div>
      <div className="cpv3-ord">${ord.map((o, j) => html`<div key=${j} className=${j === st.o ? 'cpv3-now' : ''}>${o}</div>`)}</div><${Vars} st=${st} />${out && html`<${Screen} out=${st.s ? [st.s] : []} />`}</div></div>
      <${Cap} en=${st.en} ar=${st.ar} showAr=${ar} /><${RunBar} n=${R.S.length} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 9: the six ifs of the lecture program ── */
  const SIX = [['==', 'is equal to', (a, b) => a === b], ['!=', 'is not equal to', (a, b) => a !== b], ['<', 'is less than', (a, b) => a < b], ['>', 'is greater than', (a, b) => a > b], ['<=', 'is less than or equal to', (a, b) => a <= b], ['>=', 'is greater than or equal to', (a, b) => a >= b]];
  function SixTests({ ar }) {
    const [a, setA] = useState(3), [b, setB] = useState(7), R = recorder({});
    SIX.forEach(([op, s, f], j) => { const y = f(a, b); R.step(j, `if ( num1 ${esc(op)} num2 ): <b>${y}</b>, so the body is ${y ? 'executed' : 'skipped'}.` + (j === 5 ? ' Always <b>three</b> lines.' : ''), `الشرط ده طلع <b>${y}</b>، فالـ body ${y ? 'اتنفذ' : 'اتساب'}.` + (j === 5 ? ' دايمًا <b>تلات</b> سطور.' : '') + L(`${a} ${op} ${b}`), null, y ? `${a} ${s} ${b}` : null); });
    const [i, ctl] = useRun(6, 1700), st = R.S[i], g = f => x => { f(x); ctl.reset(); };
    return html`<figure className="fig"><div className="fig-stage"><div className="cpv1-w" dir="ltr"><div className="cpv1-nums"><${Num} l="num1" v=${a} set=${g(setA)} /><${Num} l="num2" v=${b} set=${g(setB)} /></div>
      <div className="cpv3-six">${SIX.map(([op, , f], j) => { const y = f(a, b); return html`<div key=${op} className=${(j <= i && y ? 'cpv3-t ' : '') + (j === i ? 'cpv3-now' : '')}><span>${a} ${op} ${b}</span><b>${j <= i ? String(y) : '?'}</b></div>`; })}</div><${Screen} out=${st.out} /></div></div>
      <${Cap} en=${st.en} ar=${st.ar} showAr=${ar} /><${RunBar} n=${6} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 10: = against == in a condition ── */
  function Bonus({ ar }) {
    const [k, setK] = useState(0), [p, setP] = useState(1), R = recorder({ payCode: p }), c = ['payCode == 4', 'payCode = 4', 'payCode = 0'][k], ok = k === 0 ? p === 4 : k === 1;
    R.step([0], `payCode is ${p} before the if.`, `قيمة payCode قبل الـ if هي ${B(p)}.`);
    if (k === 0) R.step([1], `<b>==</b> only asks: is ${p} equal to 4? <b>${ok}</b>. payCode does not change.`, `العلامتين بيسألوا بس: هل ${B(p)} تساوي 4؟ الإجابة <b>${ok}</b>، والقيمة مش بتتغير.`);
    else { const n = k === 1 ? 4 : 0; R.step([1], `<b>=</b> stores ${n} in payCode. The old value ${p} is lost.`, `العلامة الواحدة <b>خزّنت</b> ${n} في payCode، والقيمة القديمة ${B(p)} ضاعت.`, { payCode: n }); R.step([1], n ? '4 is nonzero, so the condition is <b>true</b>. Always.' : '0 as a condition is <b>false</b>. Always ‡.', n ? 'الـ 4 مش صفر، فالشرط <b>true</b> دايمًا.' : 'الصفر كشرط يعني <b>false</b> دايمًا ‡.'); }
    R.step(ok ? [2, 3] : [4], ok ? 'The body is executed.' + (k ? ' Even if payCode was 1!' : '') : 'The body is skipped.', ok ? 'الـ body اتنفذ.' + (k ? ' حتى لو القيمة كانت 1!' : '') : 'الـ body اتساب.', null, ok ? 'You get a bonus!' : null);
    const [i, ctl] = useRun(R.S.length, 2100), st = R.S[i];
    return html`<figure className="fig"><div className="fig-stage"><div className="cpv1-w" dir="ltr"><${Tabs} list=${['== 4', '= 4', '= 0']} i=${k} set=${j => { setK(j); ctl.reset(); }} label="Condition" /><div className="cpv1-nums"><${Num} l="payCode" v=${p} max=${9} set=${x => { setP(x); ctl.reset(); }} /></div>
      <${Vars} st=${st} /><${Code} lines=${['// payCode has a value', `if ( ${c} )`, '  cout << "You get a bonus!"', '       << endl;', '// the program goes on']} on=${st.at} /><${Screen} out=${st.out} /></div></div>
      <${Cap} en=${st.en} ar=${st.ar} showAr=${ar} /><${RunBar} n=${R.S.length} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 11: the three gates and their truth table ── */
  function LogicGate({ ar }) {
    const [k, setK] = useState(0), [a, setA] = useState(true), [b, setB] = useState(false), f = [(x, y) => x && y, (x, y) => x || y, x => !x][k], r = f(a, b), N = k === 2, h = x => 'cpv3-wire' + (x ? ' cpv3-hot' : ''), W = x => x ? 'true' : 'false';
    const rows = N ? [[true], [false]] : [[true, true], [true, false], [false, true], [false, false]], op = ['a && b', 'a || b', '!a'][k];
    const en = [`AND is true only if <b>both</b> are true. Here: <b>${r}</b>.`, `OR is false <b>only when both</b> are false. Here: <b>${r}</b>.`, `NOT <b>reverses</b> the condition: ${a} becomes <b>${r}</b>.`][k];
    const ax = [`الـ AND بتبقى true لو <b>الاتنين</b> true بس. هنا الناتج <b>${r}</b>.`, `الـ OR بتبقى false لو <b>الاتنين</b> false بس. هنا الناتج <b>${r}</b>.`, `الـ NOT <b>بتعكس</b> الشرط. هنا الناتج <b>${r}</b>.`][k];
    return html`<figure className="fig"><div className="fig-stage"><div className="cpv1-w" dir="ltr"><${Tabs} list=${['AND &&', 'OR ||', 'NOT !']} i=${k} set=${setK} label="Operator" />
      <div className="cpv3-sw"><button aria-pressed=${String(a)} onClick=${() => setA(!a)}>a: ${W(a)}</button>${!N && html`<button aria-pressed=${String(b)} onClick=${() => setB(!b)}>b: ${W(b)}</button>`}</div>
      <svg className="cpv3-gate" viewBox="0 0 300 84" role="img" aria-label=${'Logic gate: ' + ['AND', 'OR', 'NOT'][k]}>
        ${N ? html`<g><path d="M30 42H112" className=${h(a)} /><path d="M112 14L168 42L112 70Z" className="cpv3-body" /><circle cx="175" cy="42" r="7" className="cpv3-body" /><path d="M182 42H226" className=${h(r)} /><text x="12" y="47">A</text></g>`
        : html`<g><path d="M30 26H124" className=${h(a)} /><path d="M30 58H124" className=${h(b)} /><path d="M188 42H226" className=${h(r)} />${k ? html`<path d="M108 10H134Q172 12 190 42Q172 72 134 74H108Q126 42 108 10Z" className="cpv3-body" />` : html`<path d="M112 10H156A32 32 0 0 1 156 74H112Z" className="cpv3-body" />`}<text x="12" y="31">A</text><text x="12" y="63">B</text></g>`}
        <text x="234" y="47">${k === 2 ? 'Ā' : k ? 'A+B' : 'AB'}</text></svg>
      <div className="cpv3-tt"><div>${N ? html`<span>a</span><span></span><span>!a</span>` : html`<span>a</span><span>b</span><span>${op}</span>`}</div>${rows.map((w, j) => html`<div key=${j} className=${w[0] === a && (N || w[1] === b) ? 'cpv3-now' : ''}><span>${W(w[0])}</span><span>${N ? '' : W(w[1])}</span><span>${W(f(w[0], w[1]))}</span></div>`)}</div></div></div>
      <${Cap} en=${en} ar=${ax} showAr=${ar} /></figure>`;
  }

  /* ── section 12: the eight exercises and the two outputs ── */
  const V8 = { i: 3, k: 5, j: 0, m: -2 };
  const LX = [['(0 < i) && (i < 5)', V8], ['(i > k) || (j < i)', V8], ['!(k > 0)', V8], ['i + j < k', V8], ['(i < 0) && (j < 7)', V8], ['(i < k) || (j < 7)', V8], ['(m > k) || (j > 0)', V8], ['3*i - 4/k < 2', V8], ['14+4*4 < 5*(4+3) - ++i', { i: 4 }], ['14+4*4 > 5*(4+3) - i++ - 1', { i: 4 }]];
  function LogExp({ ar }) {
    const [k, setK] = useState(0), o = solve(LX[k][0], LX[k][1]), r = o.res.v, S = o.steps.concat({ line: ['', String(r), ''], vars: o.vars, en: `The answer is <b>${r}</b>. cout would show ${r ? 1 : 0} ‡.`, ar: `الإجابة <b>${r}</b>، والـ cout بيطبعها ${r ? 1 : 0} ‡.` });
    const [i, ctl] = useRun(S.length, 2000), s = S[i], prev = i ? S[i - 1].vars : s.vars, go = j => { setK((j + LX.length) % LX.length); ctl.reset(); };
    return html`<figure className="fig"><div className="fig-stage"><div className="cpv1-w" dir="ltr"><${Tabs} list=${['1', '2', '3', '4', '5']} i=${k < 5 ? k : -1} set=${go} label="Exercises 1 to 5" /><${Tabs} list=${['6', '7', '8', '++i', 'i++']} i=${k - 5} set=${j => go(j + 5)} label="Exercises 6 to 8 and the two outputs" />
      <${Vars} st=${{ vars: s.vars, chg: Object.keys(s.vars).filter(n => s.vars[n] !== prev[n]) }} /><${Hist} steps=${S} i=${i} /></div></div>
      <${Cap} en=${s.en} ar=${s.ar} showAr=${ar} /><${RunBar} n=${S.length} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 13: the conditional operator as a choice of two paths ── */
  const TX = [['m<=3', 'm <= 3 ?', m => m <= 3, 'm-8', m => m - 8, 'm+8', m => m + 8, 3], ['m<4', 'm < 4 ?', m => m < 4, 'm+10', m => m + 10, 'm-10', m => m - 10, 5], ['m>10', 'm > 10 ?', m => m > 10, 'm+12', m => m + 12, 'm-12', m => m - 12, 10]];
  const TG = (q, a, b) => ({ nodes: [{ id: 'd', t: 'dec', x: 155, y: 29, w: 126, h: 54, s: [q] }, { id: 'a', t: 'proc', x: 62, y: 98, w: 108, h: 30, s: [a] }, { id: 'b', t: 'proc', x: 248, y: 98, w: 108, h: 30, s: [b] }, { id: 'o', t: 'io', x: 155, y: 152, w: 126, h: 28, s: ['cout'] }],
    edges: [{ a: 'd', b: 'a', p: [[92, 29], [62, 29], [62, 82]], l: 'true', at: [28, 22] }, { a: 'd', b: 'b', p: [[218, 29], [248, 29], [248, 82]], l: 'false', at: [246, 22] }, { a: 'a', b: 'o', p: [[62, 113], [62, 125], [155, 125], [155, 137]] }, { a: 'b', b: 'o', p: [[248, 113], [248, 125], [155, 125], [155, 137]] }] });
  function Ternary({ ar }) {
    const [k, setK] = useState(0), [m, setM] = useState(3), E = TX[k], y = E[2](m), v = y ? E[4](m) : E[6](m), R = recorder({ m }), lim = [3, 4, 10][k];
    R.step('d', `Is ${m} ${esc(E[0].slice(1).replace(/\d+/, ' $&'))}? <b>${y}</b>.${m === lim ? (k ? ' Equal numbers: &lt; and &gt; are false.' : ' Equal numbers: &lt;= is true.') : ''}`, `الشرط طلع <b>${y}</b>.${m === lim ? ' الرقمين متساويين، فخلّي بالك من العلامة.' : ''}`);
    R.step(y ? 'a' : 'b', `${y ? 'True: take the result <b>after ?</b>' : 'False: take the result <b>after :</b>'}. ${y ? E[3] : E[5]} = ${v}.`, (y ? 'القيمة اللي بعد علامة الاستفهام:' : 'القيمة اللي بعد النقطتين:') + L(`${y ? E[3] : E[5]} = ${v}`));
    R.step('o', `The line prints <b>${v}</b>. The other result is not used.`, `السطر بيطبع <b>${B(v)}</b>، والقيمة التانية مش بتتستخدم.`, null, String(v));
    const [i, ctl] = useRun(3, 1900), st = R.S[i], C = TG(E[1], E[3], E[5]);
    return html`<figure className="fig"><div className="fig-stage"><div className="cpv1-w" dir="ltr"><${Tabs} list=${TX.map(x => x[0])} i=${k} set=${j => { setK(j); setM(TX[j][7]); ctl.reset(); }} label="Condition" /><div className="cpv1-nums"><${Num} l="m" v=${m} max=${30} set=${x => { setM(x); ctl.reset(); }} /></div>
      <${Code} lines=${[`cout << (${E[0]} ? ${E[3]} : ${E[5]});`]} /><div style=${{ height: '8px' }}></div><${Flow} H=${170} ...${C} cur=${st.at} prev=${i ? R.S[i - 1].at : null} seen=${seenOf(R.S, i)} label="The condition chooses one of two results" /><${Screen} out=${st.out} /></div></div>
      <${Cap} en=${st.en} ar=${st.ar} showAr=${ar} /><${RunBar} n=${3} i=${i} ctl=${ctl} /></figure>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'cp-assign': Assign, 'cp-divmod': DivMod, 'cp-sumrun': SumRun, 'cp-precedence': Precedence, 'cp-prepost': PrePost, 'cp-sixtests': SixTests, 'cp-bonus': Bonus, 'cp-logicgate': LogicGate, 'cp-logexp': LogExp, 'cp-ternary': Ternary });
})();

/* ── part L4 ── */
/* ── part L4 ── */
// Computer Programming visuals, Lecture 4 (if, if…else, switch): the braces, sorting two numbers, if / if…else / ? :, positive-negative-zero in three versions,
// the grade chain and its order, break and fall through, CASE beside switch, the lab's calculator flowchart, degree / 10, days in a month.
// Everything comes from the lecture's notes; shortened programs of ours say so. Built on window.CPFLOW (figs-1.js). Every program was compiled and run with g++.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar } = window.FIGKIT;
  const { Flow, useRun, RunBar, recorder, Screen, Num, Tabs, Code, seenOf } = window.CPFLOW;
  const CSS = `
.cpv4-chips{ display:flex; flex-wrap:wrap; gap:6px; justify-content:center; margin:8px 0 0; font:600 .8rem/1.25 var(--body); }
.cpv4-chips span{ border:1.5px solid var(--line); border-radius:8px; padding:5px 8px; background:var(--paper); } .cpv4-chips span b{ font-family:var(--mono); color:var(--fig-k); }
.cpv4-boxes{ display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:6px; margin:0 0 8px; }
.cpv4-boxes > div{ border:1.5px solid var(--line); border-radius:9px; background:var(--paper); padding:6px 2px; text-align:center; min-width:0; }
.cpv4-boxes small{ display:block; font:600 .74rem/1.2 var(--mono); color:var(--graphite); overflow-wrap:anywhere; } .cpv4-boxes b{ display:block; font:800 1.15rem/1.35 var(--mono); color:var(--ink); }
.cpv4-boxes > div.cpv4-chg{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 18%, var(--paper)); }
.cpv4-list{ display:grid; gap:4px; }
.cpv4-list > div{ display:grid; grid-template-columns:minmax(0,1fr) auto; gap:8px; align-items:center; border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:5px 9px; font:600 .8rem/1.3 var(--mono); font-variant-ligatures:none; }
.cpv4-list > div b{ font:700 .8rem/1.3 var(--body); text-align:right; }
.cpv4-list > div.cpv4-on{ border-color:var(--fig-k); box-shadow:0 0 0 1px var(--fig-k); background:color-mix(in srgb, var(--fig-k) 18%, var(--paper)); }
.cpv4-list > div.cpv4-no{ opacity:.55; }
.cpv4-list + .cpv4-list{ margin-top:8px; }
.cpv4-pair{ display:grid; gap:5px; }
.cpv4-pair button{ display:block; width:100%; text-align:left; border:1.5px solid var(--line); border-radius:8px; background:var(--paper); color:var(--ink); padding:5px 9px; font:600 .8rem/1.45 var(--mono); font-variant-ligatures:none; cursor:pointer; }
.cpv4-pair button span{ display:block; } .cpv4-pair button span + span{ color:var(--fig-k); }
.cpv4-pair button[aria-pressed="true"]{ border-color:var(--fig-k); box-shadow:0 0 0 1px var(--fig-k); background:color-mix(in srgb, var(--fig-k) 14%, var(--paper)); }
.cpv4-w small.cpv4-key{ display:block; margin:0 0 6px; font:600 .78rem/1.3 var(--body); color:var(--graphite); } .cpv4-key b{ color:var(--fig-k); }
.cpv4-br{ display:flex; gap:5px; margin:0 0 8px; }
.cpv4-br button{ flex:1 1 0; min-width:0; min-height:36px; padding:4px 3px; font:700 .77rem/1.15 var(--body); border:1.5px dashed var(--line); border-radius:8px; background:var(--paper); color:var(--ink); cursor:pointer; }
.cpv4-br button[aria-pressed="true"]{ border-style:solid; border-color:var(--ok); }
`;
  if (!document.getElementById('cpv4-css')) { const s = document.createElement('style'); s.id = 'cpv4-css'; s.textContent = CSS; document.head.appendChild(s); }
  const B = x => `<bdi dir="ltr">${x}</bdi>`, yn = (t, ar) => `<b>${t ? 'true' : 'false'}</b>`;
  // the common frame: controls on top, the drawing or the code, the screen, then the caption and the buttons
  const Frame = ({ ar, S, i, ctl, children }) => html`<figure className="fig"><div className="fig-stage"><div className="cpv1-w cpv4-w" dir="ltr">${children}</div></div>
    <${Cap} en=${S[i].en} ar=${S[i].ar} showAr=${ar} /><${RunBar} n=${S.length} i=${i} ctl=${ctl} /></figure>`;

  /* ── section 1: which statements belong to the if (our short program; all three were run for x = 3 and x = 7) ── */
  function Braces({ ar }) {
    const [k, setK] = useState(0), [x, setX] = useState(3), yes = x > 5, R = recorder({});
    const L = [['if (x > 5) {', '  cout << "A";', '  cout << "B";', '}', 'cout << "C";'], ['if (x > 5)', '  cout << "A";', '  cout << "B";', 'cout << "C";'], ['if (x > 5);', '  cout << "A";', '  cout << "B";', 'cout << "C";']][k];
    const inside = [['A', 'B'], ['A'], []][k], at = { A: 1, B: 2, C: k ? 3 : 4 }; let out = '';
    R.step([0], `Is ${x} &gt; 5? <b>${yes ? 'True' : 'False'}</b>.`, `السؤال: هل x أكبر من 5؟ الإجابة ${yn(yes)}.`, null, null, { o: '' });
    if (k === 2) R.step([0], 'The <b>;</b> ends the if right here. Its body is empty, so it controls nothing.', 'الـ <b>semicolon</b> قفلت الـ if هنا. جسمها فاضي، فمش بتتحكم في أي حاجة.', null, null, { o: '' });
    for (const c of ['A', 'B', 'C']) { const i = inside.includes(c);
      if (i && !yes) { R.step([at[c]], `${c} belongs to the if and the condition is false: <b>skipped</b>.`, `سطر ${c} تبع الـ if والشرط false: <b>اتساب</b>.`, null, null, { o: out }); continue; }
      out += c; R.step([at[c]], i ? `${c} belongs to the if and the condition is true: it runs.` : c === 'C' ? 'C is after the if: it always runs.' : `${c} is <b>not</b> controlled by the if. It always runs; the spaces before it mean nothing to C++.`,
        i ? `سطر ${c} تبع الـ if والشرط true: اتنفذ.` : c === 'C' ? 'سطر C بعد الـ if: بيتنفذ دايمًا.' : `سطر ${c} <b>مش</b> تبع الـ if، فبيتنفذ دايمًا. المسافات اللي قبله شكل بس.`, null, null, { o: out }); }
    const [i, ctl] = useRun(R.S.length, 1900), st = R.S[i];
    return html`<${Frame} ar=${ar} S=${R.S} i=${i} ctl=${ctl}><${Tabs} list=${['With { }', 'No { }', 'if ( … );']} i=${k} set=${j => { setK(j); ctl.reset(); }} label="Version" />
      <div className="cpv1-nums"><${Num} l="x" v=${x} max=${9} set=${v => { setX(v); ctl.reset(); }} /></div>
      <${Code} lines=${L} on=${st.at} bad=${k === 2 && i === 1 ? [0] : []} />
      <div className="cpv4-chips"><span>Inside the if: <b>${inside.join(' ') || 'nothing'}</b></span><span>Always runs: <b>${['A', 'B', 'C'].filter(c => !inside.includes(c)).join(' ')}</b></span></div><${Screen} out=${st.o ? [st.o] : []} /></${Frame}>`;
  }

  /* ── section 2: sorting two numbers, with and without the third variable ── */
  function Swap({ ar }) {
    const [k, setK] = useState(0), [a, setA] = useState(9), [b, setB] = useState(4), R = recorder({ v1: a, v2: b, r: null }), big = a > b;
    const L = k ? ['if (Value1 > Value2) {', '  Value1 = Value2;', '  Value2 = Value1;', '}', 'cout << Value1 << " "', '     << Value2;'] : ['if (Value1 > Value2) {', '  RememberValue1 = Value1;', '  Value1 = Value2;', '  Value2 = RememberValue1;', '}', 'cout << Value1 << " "', '     << Value2;'];
    R.step([0], `Are the numbers out of order? ${a} &gt; ${b} is <b>${big}</b>.${big ? '' : ' Nothing moves.'}`, `الرقمين مش مترتبين؟ الشرط طلع <b>${big}</b>${big ? '' : '، فمفيش حاجة هتتحرك'}.`);
    if (big && !k) { R.step([1], `Keep a copy: RememberValue1 = ${a}.`, `خد نسخة من الأول: ${a} اتحفظت في المتغير التالت.`, { r: a }); R.step([2], `Value1 becomes ${b}. The old ${a} is safe in the copy.`, `الأول بقى ${b}، والـ ${a} القديمة محفوظة في النسخة.`, { v1: b }); R.step([3], `Value2 takes the copy: ${a}. Swapped.`, `التاني أخد النسخة: ${a}. كده اتبدّلوا.`, { v2: a }); }
    if (big && k) { R.step([1], `Value1 becomes ${b}. The ${a} is <b>lost</b>: nobody kept it.`, `الأول بقى ${b}، والـ ${a} <b>ضاعت</b> لأن محدش حفظها.`, { v1: b }); R.step([2], `Value2 = Value1 copies ${b} back. Both are ${b} now.`, `التاني أخد من الأول ${b}. الاتنين بقوا ${b}.`, { v2: b }); }
    const l = R.S[R.S.length - 1].vars; R.step(k ? [4, 5] : [5, 6], big && k ? '<b>Wrong</b>: one number disappeared. That is why we need the third variable.' : 'Both paths meet here: the numbers are in order.', big && k ? 'النتيجة <b>غلط</b>: رقم اختفى. عشان كده محتاجين متغير تالت.' : 'الطريقين اتقابلوا هنا، والرقمين مترتبين.', null, l.v1 + ' ' + l.v2);
    const [i, ctl] = useRun(R.S.length, 1900), st = R.S[i], ch = f => v => { f(v); ctl.reset(); }, N = [['Value1', 'v1'], ['Value2', 'v2']].concat(k ? [] : [['Remember', 'r']]);
    return html`<${Frame} ar=${ar} S=${R.S} i=${i} ctl=${ctl}><${Tabs} list=${['Third variable', 'Without it (ours)']} i=${k} set=${ch(setK)} label="Version" />
      <div className="cpv1-nums"><${Num} l="1st" v=${a} set=${ch(setA)} /><${Num} l="2nd" v=${b} set=${ch(setB)} /></div>
      <div className="cpv4-boxes" style=${k ? { gridTemplateColumns: '1fr 1fr' } : null}>${N.map(([n, q]) => html`<div key=${q} className=${st.chg.includes(q) ? 'cpv4-chg' : ''}><small>${n}</small><b>${st.vars[q] == null ? '?' : st.vars[q]}</b></div>`)}</div>
      <${Code} lines=${L} on=${st.at} /><${Screen} out=${st.out} /></${Frame}>`;
  }

  /* ── section 3: if, if…else and the conditional operator on the slide's grade example ── */
  const IFE = [
    { H: 206, nodes: [{ id: 'in', t: 'io', x: 130, y: 17, w: 130, h: 28, s: ['Input grade'] }, { id: 'd', t: 'dec', x: 130, y: 76, w: 156, h: 52, s: ['grade >= 60 ?'] }, { id: 'a', t: 'io', x: 130, y: 139, w: 150, h: 28, s: ['Print "passed"'] }, { id: 'e', t: 'proc', x: 130, y: 188, w: 190, h: 28, s: ['Statement just below if'] }],
      edges: [{ a: 'in', b: 'd', p: [[130, 31], [130, 49]] }, { a: 'd', b: 'a', p: [[130, 102], [130, 124]], l: 'True', at: [137, 117] }, { a: 'a', b: 'e', p: [[130, 153], [130, 173]] }, { a: 'd', b: 'e', p: [[208, 76], [272, 76], [272, 188], [226, 188]], l: 'False', at: [216, 69] }] },
    { H: 206, nodes: [{ id: 'in', t: 'io', x: 155, y: 17, w: 130, h: 28, s: ['Input grade'] }, { id: 'd', t: 'dec', x: 155, y: 76, w: 150, h: 52, s: ['grade >= 60 ?'] }, { id: 'a', t: 'io', x: 76, y: 132, w: 142, h: 28, s: ['Print "passed"'] }, { id: 'b', t: 'io', x: 234, y: 132, w: 142, h: 28, s: ['Print "failed"'] }, { id: 'e', t: 'proc', x: 155, y: 188, w: 220, h: 28, s: ['Statement just below if..else'] }],
      edges: [{ a: 'in', b: 'd', p: [[155, 31], [155, 49]] }, { a: 'd', b: 'a', p: [[80, 76], [56, 76], [56, 117]], l: 'True', at: [44, 69] }, { a: 'd', b: 'b', p: [[230, 76], [254, 76], [254, 117]], l: 'False', at: [234, 69] }, { a: 'a', b: 'e', p: [[76, 146], [76, 159], [155, 159], [155, 173]] }, { a: 'b', b: 'e', p: [[234, 146], [234, 159], [155, 159], [155, 173]] }] }];
  function IfElse({ ar }) {
    const [k, setK] = useState(1), [g, setG] = useState(60), yes = g >= 60, F = IFE[k ? 1 : 0], R = recorder({}), P = k === 2 ? ['Passed', 'Failed'] : ['passed', 'failed'];
    const L = [['if (grade >= 60)', '  cout << "passed";'], ['if (grade >= 60)', '  cout << "passed";', 'else', '  cout << "failed";'], ['cout << (grade >= 60', '    ? "Passed" : "Failed");']][k];
    R.step('in', `The grade is ${g}.`, `الدرجة ${g}.`, null, null, { c: [] });
    R.step('d', `Is ${g} &gt;= 60? <b>${yes ? 'True' : 'False'}</b>.${g === 60 ? ' 60 itself is included.' : ''}`, `الشرط طلع ${yn(yes)}.${g === 60 ? ' والـ 60 نفسها داخلة.' : ''}`, null, null, { c: [0] });
    if (yes) R.step('a', k === 2 ? 'True: the value <b>before the colon</b> is printed.' : 'True: the body of if runs.' + (k ? ' The else is skipped.' : ''), k === 2 ? 'الشرط true: القيمة اللي <b>قبل النقطتين</b> بتتطبع.' : 'الشرط true: جسم الـ if اتنفذ' + (k ? '، والـ else اتساب.' : '.'), null, P[0], { c: [1] });
    else if (k) R.step('b', k === 2 ? 'False: the value <b>after the colon</b> is printed.' : 'False: the body of if is skipped and the body of else runs.', k === 2 ? 'الشرط false: القيمة اللي <b>بعد النقطتين</b> بتتطبع.' : 'الشرط false: جسم الـ if اتساب، وجسم الـ else اتنفذ.', null, P[1], { c: k === 2 ? [1] : [2, 3] });
    R.step('e', !k && !yes ? 'False goes around the body: <b>nothing is printed</b>, because there is no else.' : k ? 'Both paths join here. Always exactly one of the two actions ran.' : 'The program goes on below the if.', !k && !yes ? 'سهم الـ False لف حوالين الجسم: <b>مفيش حاجة اتطبعت</b>، لأن مفيش else.' : k ? 'الطريقين اتقابلوا هنا. دايمًا واحد بالظبط بيتنفذ.' : 'البرنامج بيكمّل بعد الـ if.', null, null, { c: [] });
    const [i, ctl] = useRun(R.S.length, 1800), st = R.S[i], ch = f => v => { f(v); ctl.reset(); };
    return html`<${Frame} ar=${ar} S=${R.S} i=${i} ctl=${ctl}><${Tabs} list=${['if', 'if…else', '? :']} i=${k} set=${ch(setK)} label="Statement" />
      <div className="cpv1-nums"><${Num} l="grade" v=${g} max=${100} set=${ch(setG)} /></div>
      <${Flow} H=${F.H} nodes=${F.nodes} edges=${F.edges} cur=${st.at} prev=${i ? R.S[i - 1].at : null} seen=${seenOf(R.S, i)} label="Flowchart of the selection" />
      <div style=${{ height: '6px' }}></div><${Code} lines=${L} on=${st.c} /><${Screen} out=${st.out} /></${Frame}>`;
  }

  /* ── section 5: positive, negative or zero, three versions (messages shortened by us) ── */
  function Sign({ ar }) {
    const [k, setK] = useState(1), [n, setN] = useState(0), R = recorder({}), T = [['if (number > 0)', '  cout << "positive";', 'else', '  cout << "negative";', 'cout << " end";'],
      ['if (number > 0)', '  cout << "positive";', 'else if (number < 0)', '  cout << "negative";', 'else', '  cout << "zero";', 'cout << " end";'],
      ['if (number != 0) {', '  if (number > 0)', '    cout << "positive";', '  else', '    cout << "negative";', '}', 'else', '  cout << "zero";', 'cout << " end";']][k];
    let w; const ask = (l, q, t, en, a) => R.step([l], `Is ${n} ${q}? <b>${t ? 'True' : 'False'}</b>${en}.`, `السؤال على ${B(n)} طلع ${yn(t)}${a}.`, null, null, { o: '' });
    const say = (l, x, en, a) => { w = x; R.step(l, en, a, null, null, { o: x }); };
    if (k === 0) { ask(0, '&gt; 0', n > 0, '', ''); if (n > 0) say([1], 'positive', 'The body of if runs.', 'جسم الـ if اتنفذ.'); else say([2, 3], 'negative', n ? 'The body of else runs.' : '<b>Wrong!</b> 0 is not negative, but this program knows only two cases.', n ? 'جسم الـ else اتنفذ.' : 'ده <b>غلط!</b> الصفر مش سالب، بس البرنامج ده يعرف حالتين بس.'); }
    if (k === 1) { ask(0, '&gt; 0', n > 0, n > 0 ? '' : ', go down', n > 0 ? '' : '، انزل للي بعده'); if (n > 0) say([1], 'positive', 'The first true condition wins. The rest is skipped.', 'أول شرط true هو اللي كسب، والباقي اتساب.'); else { ask(2, '&lt; 0', n < 0, '', ''); if (n < 0) say([3], 'negative', 'The second body runs.', 'الجسم التاني اتنفذ.'); else say([4, 5], 'zero', 'All conditions are false, so the else runs.', 'كل الشروط false، فالـ else هي اللي اتنفذت.'); } }
    if (k === 2) { ask(0, '!= 0', n !== 0, ' (outer if)', ' (الـ outer if)'); if (n) { ask(1, '&gt; 0', n > 0, ' (inner if)', ' (الـ inner if)'); if (n > 0) say([2], 'positive', 'The inner if body runs.', 'جسم الـ inner if اتنفذ.'); else say([3, 4], 'negative', 'The inner else runs.', 'الـ inner else اتنفذت.'); } else say([6, 7], 'zero', 'We never enter the braces. The outer else runs.', 'مدخلناش جوّه الأقواس خالص. الـ outer else اتنفذت.'); }
    R.step([T.length - 1], 'After the whole statement: this line always runs.', 'بعد السلسلة كلها: السطر ده بيتنفذ دايمًا.', null, null, { o: w + ' end' });
    const [i, ctl] = useRun(R.S.length, 1800), st = R.S[i], ch = f => v => { f(v); ctl.reset(); };
    return html`<${Frame} ar=${ar} S=${R.S} i=${i} ctl=${ctl}><${Tabs} list=${['Two cases', 'else if', 'if inside if']} i=${k} set=${ch(setK)} label="Version" />
      <div className="cpv1-nums"><${Num} l="number" v=${n} min=${-9} max=${9} set=${ch(setN)} /></div><${Code} lines=${T} on=${st.at} bad=${k === 0 && n === 0 && i === 1 ? [3] : []} /><${Screen} out=${st.o ? [st.o] : []} /></${Frame}>`;
  }

  /* ── section 6: the grade chain as diamonds, in the right order and with 70 first ── */
  const GR = { 90: ['A', 'Excellent....Your grade is A'], 80: ['B', 'Very Good....Your grade is B'], 70: ['C', 'Good....Your grade is C'] }, DEG = [95, 90, 89, 70, 69, 101];
  const gchart = o => { const Y = [90, 146, 202]; return { H: 270, nodes: [{ id: 'r', t: 'dec', x: 98, y: 27, w: 192, h: 50, s: ['d >= 0 && d <= 100'] }, { id: 'w', t: 'io', x: 247, y: 27, w: 92, h: 28, s: ['wrong'] }, ...o.flatMap((g, j) => [{ id: 'q' + g, t: 'dec', x: 98, y: Y[j], w: 130, h: 44, s: [`d >= ${g} ?`] }, { id: 'p' + g, t: 'io', x: 247, y: Y[j], w: 92, h: 28, s: ['grade ' + GR[g][0]] }]), { id: 'f', t: 'io', x: 98, y: 253, w: 116, h: 28, s: ['You Fail'] }, { id: 'e', t: 'term', x: 238, y: 253, w: 74, h: 27, s: ['End'] }],
    edges: [{ a: 'r', b: 'w', p: [[194, 27], [206, 27]] , l: 'No', at: [186, 15] }, { a: 'r', b: 'q' + o[0], p: [[98, 52], [98, 67]], l: 'Yes', at: [105, 65] }, ...o.map((g, j) => ({ a: 'q' + g, b: 'p' + g, p: [[163, Y[j]], [206, Y[j]]], l: 'Yes', at: [168, Y[j] - 7] })), ...o.map((g, j) => ({ a: 'q' + g, b: j < 2 ? 'q' + o[j + 1] : 'f', p: [[98, Y[j] + 22], [98, j < 2 ? Y[j + 1] - 23 : 238]], l: 'No', at: [105, Y[j] + 33] })),
      { a: 'w', b: 'e', p: [[288, 27], [303, 27], [303, 253], [276, 253]] }, ...o.map((g, j) => ({ a: 'p' + g, b: 'e', p: [[288, Y[j]], [303, Y[j]], [303, 253], [276, 253]] })), { a: 'f', b: 'e', p: [[151, 253], [200, 253]] }] }; };
  const GC = [gchart([90, 80, 70]), gchart([70, 80, 90])];
  function Grade({ ar }) {
    const [k, setK] = useState(0), [m, setM] = useState(2), d = DEG[m], o = k ? [70, 80, 90] : [90, 80, 70], R = recorder({}), ok = d >= 0 && d <= 100;
    R.step('r', `First check the range: is ${d} from 0 to 100? <b>${ok ? 'Yes' : 'No'}</b>.`, `الأول المدى: هل ${d} من 0 لـ 100؟ الإجابة <b>${ok ? 'Yes' : 'No'}</b>.`);
    if (!ok) R.step('w', 'The outer else prints the error message.', 'الـ else الخارجية بتطبع رسالة الغلط.', null, ['You enter a wrong degree, you should enter a number between 0 and 100']);
    else { const g = o.find((x, j) => { const y = d >= x; R.step('q' + x, `Is ${d} &gt;= ${x}? <b>${y ? 'Yes' : 'No'}</b>.${!y && j < 2 ? ' Go down.' : ''}`, `هل ${d} أكبر من أو يساوي ${x}؟ الإجابة <b>${y ? 'Yes' : 'No'}</b>.`); return y; }), bad = k && d >= 80;
      if (g) R.step('p' + g, bad ? `<b>Wrong grade.</b> ${d} &gt;= 70 is true too, and the first true condition wins.` : 'The first true condition wins. The other tests are skipped.', bad ? `التقدير <b>غلط</b>: ${d} برضه أكبر من 70، وأول شرط true هو اللي بيكسب.` : 'أول شرط true هو اللي بيكسب، والباقي بيتساب.', null, GR[g][1]);
      else R.step('f', 'No condition was true: the last else runs.', 'مفيش ولا شرط true: آخر else هي اللي اتنفذت.', null, 'You Fail'); }
    R.step('e', k ? 'Test the highest limit first.' : 'Only one message was printed.', k ? 'ابدأ دايمًا بأكبر حد.' : 'رسالة واحدة بس اتطبعت.');
    const [i, ctl] = useRun(R.S.length, 1700), st = R.S[i], ch = f => v => { f(v); ctl.reset(); }, C = GC[k];
    return html`<${Frame} ar=${ar} S=${R.S} i=${i} ctl=${ctl}><${Tabs} list=${['90 first', '70 first (wrong)']} i=${k} set=${ch(setK)} label="Order of the tests" /><${Tabs} list=${DEG.map(String)} i=${m} set=${ch(setM)} label="Degree d" />
      <${Flow} H=${C.H} nodes=${C.nodes} edges=${C.edges} cur=${st.at} prev=${i ? R.S[i - 1].at : null} seen=${seenOf(R.S, i)} label="Flowchart of the grade chain" /><${Screen} out=${st.out} /></${Frame}>`;
  }

  /* ── section 7: put the breaks in and take them out ── */
  const WD = ['One ', 'Two ', 'Three '];
  function Breaks({ ar }) {
    const [n, setN] = useState(2), [br, setBr] = useState([false, false, false]), R = recorder({}); let out = '';
    const L = ['switch (n) {']; const cl = [], bl = []; WD.forEach((w, j) => { cl.push(L.length); L.push(`  case ${j + 1}: cout << "${w}";`); bl.push(L.length); L.push(br[j] ? '    break;' : '    // no break'); }); const dl = L.length; L.push('  default: cout << "Other";', '}');
    R.step([0], `The controlling expression n is ${n}. It is compared with each case label.`, `قيمة n هي ${n}، وبتتقارن بكل case label.`, null, null, { o: '' });
    let j = n <= 3 ? n - 1 : 3, first = true, stop = false;
    if (j === 3) R.step([dl], 'No label matches: control goes to <b>default</b>.', 'مفيش case مطابقة: روح للـ <b>default</b>.', null, null, { o: '' });
    for (; j < 3 && !stop; j++) { out += WD[j]; R.step([cl[j]], first ? `case ${n} matches: <b>jump</b> here and run.` : `Nothing stopped us: case ${j + 1} runs too, <b>without comparing</b>.`, first ? `الـ case رقم ${n} طابقت: <b>نط</b> هنا ونفّذ.` : `مفيش حاجة وقّفتنا: الـ case رقم ${j + 1} اتنفذت كمان <b>من غير مقارنة</b>.`, null, null, { o: out }); first = false;
      if (br[j]) { stop = true; R.step([bl[j]], '<b>break</b>: leave the whole switch.', 'الـ <b>break</b>: اخرج من الـ switch كلها.', null, null, { o: out }); } }
    if (!stop) { out += 'Other'; R.step([dl], n > 3 ? 'default runs.' : 'default runs too: it is just the next code down.', n > 3 ? 'الـ default اتنفذت.' : 'الـ default اتنفذت هي كمان، لأنها الكود اللي تحت.', null, null, { o: out }); }
    R.step([L.length - 1], 'End of the switch. Now add or remove a break.', 'نهاية الـ switch. زوّد break أو شيلها وشوف الفرق.', null, null, { o: out });
    const [i, ctl] = useRun(R.S.length, 1800), st = R.S[i];
    return html`<${Frame} ar=${ar} S=${R.S} i=${i} ctl=${ctl}><div className="cpv1-nums"><${Num} l="n" v=${n} min=${1} max=${5} set=${v => { setN(v); ctl.reset(); }} /></div>
      <div className="cpv4-br" role="group" aria-label="Breaks">${br.map((b, q) => html`<button key=${q} aria-pressed=${String(b)} onClick=${() => { setBr(br.map((x, z) => z === q ? !x : x)); ctl.reset(); }}>${b ? '✓' : '+'} break in ${q + 1}</button>`)}</div>
      <${Code} lines=${L} on=${st.at} /><${Screen} out=${st.o ? [st.o] : []} /></${Frame}>`;
  }

  /* ── section 8: the lab's CASE beside the C++ switch, part by part ── */
  const PAIR = [['CASE Day OF', 'switch (Day) {'], ['1 : OUTPUT "Monday"', 'case 1: cout << "Monday";'], ['(nothing to write)', 'break;'], ['OTHERWISE', 'default:'], ['OUTPUT "Day invalid"', 'cout << "Day invalid";'], ['ENDCASE', '}']];
  function CaseMap({ ar }) {
    const S = [
      { en: '<b>CASE ... OF</b> holds the expression. In C++ it goes in the parentheses after switch.', ar: 'الـ <b>expression</b> بتتكتب بين CASE و OF، وفي الكود بين القوسين بعد switch.' },
      { en: 'Each number becomes a <b>case label</b> with a colon.', ar: 'كل رقم بيبقى <b>case label</b> وبعده نقطتين.' },
      { en: 'Pseudocode has <b>no break</b>: each condition runs only its own sequence. In C++ you must write it.', ar: 'الـ pseudocode <b>مفيهوش break</b>: كل condition ليها الـ sequence بتاعتها وخلاص. في الكود لازم تكتبها.' },
      { en: '<b>OTHERWISE</b> (the general rule says OTHERS) is the default. It is optional.', ar: 'الـ <b>OTHERWISE</b> (أو OTHERS في القاعدة) هي الـ default، وهي اختيارية.' },
      { en: 'Any value that is not 1 to 7 gets this message, for example 8.', ar: 'أي قيمة غير 1 لـ 7 بتطلع الرسالة دي، زي 8.' },
      { en: '<b>ENDCASE</b> closes the statement, like the last brace.', ar: 'الـ <b>ENDCASE</b> بتقفل الجملة، زي آخر قوس.' }];
    const [i, ctl] = useSteps(S.length, 3200);
    return html`<figure className="fig"><div className="fig-stage"><div className="cpv1-w cpv4-w" dir="ltr"><small className="cpv4-key">Top line: pseudocode. <b>Bottom line: C++.</b></small>
      <div className="cpv4-pair">${PAIR.map((p, j) => html`<button key=${j} aria-pressed=${String(i === j)} onClick=${() => ctl.go(j)}><span>${p[0]}</span><span>${p[1]}</span></button>`)}</div></div></div>
      <${Cap} ...${S[i]} showAr=${ar} /><${Bar} steps=${S} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 9: the lab's calculator flowchart ── */
  const OPS = ['*', '/', '+', '-'], CY = [62, 112, 162, 212], fmt = x => String(+x.toPrecision(6));
  const CALC = { H: 318, nodes: [{ id: 'in', t: 'io', x: 155, y: 16, w: 190, h: 28, s: ['Read num1, num2, op'] }, ...OPS.flatMap((o, j) => [{ id: 'd' + j, t: 'dec', x: 70, y: CY[j], w: 122, h: 36, s: [`op = '${o}' ?`] }, { id: 'p' + j, t: 'proc', x: 219, y: CY[j], w: 154, h: 27, s: [`result = num1 ${o} num2`] }]),
    { id: 'bad', t: 'io', x: 70, y: 260, w: 126, h: 27, s: ['Print "Bad op"'] }, { id: 'o', t: 'io', x: 219, y: 260, w: 126, h: 27, s: ['Print result'] }, { id: 'e', t: 'term', x: 145, y: 302, w: 76, h: 26, s: ['End'] }],
    edges: [{ a: 'in', b: 'd0', p: [[70, 30], [70, 43]] }, ...OPS.map((o, j) => ({ a: 'd' + j, b: 'p' + j, p: [[131, CY[j]], [141, CY[j]]] })), ...OPS.map((o, j) => ({ a: 'd' + j, b: j < 3 ? 'd' + (j + 1) : 'bad', p: [[70, CY[j] + 18], [70, j < 3 ? CY[j + 1] - 19 : 246]], l: 'No', at: [78, CY[j] + 30] })),
      ...OPS.map((o, j) => ({ a: 'p' + j, b: 'o', p: [[296, CY[j]], [305, CY[j]], [305, 260], [278, 260]] })), { a: 'bad', b: 'e', p: [[70, 274], [70, 302], [106, 302]] }, { a: 'o', b: 'e', p: [[219, 274], [219, 302], [184, 302]] }] };
  function Calc({ ar }) {
    const OP = OPS.concat('%'), [k, setK] = useState(3), [a, setA] = useState(9), [b, setB] = useState(2), op = OP[k], R = recorder({}), zero = op === '/' && b === 0;
    R.step('in', `num1 = ${a}, num2 = ${b}, and op holds one character: '${op}'.`, `الرقمين ${a} و ${b}، والـ op فيه حرف واحد: <code>'${op}'</code>`);
    let hit = -1; OPS.some((o, j) => { const y = o === op; R.step('d' + j, `Is op equal to '${o}'? <b>${y ? 'Yes' : 'No'}</b>.`, `هل الـ op هو <code>'${o}'</code>؟ الإجابة <b>${y ? 'Yes' : 'No'}</b>.`); if (y) hit = j; return y; });
    if (hit < 0) R.step('bad', `'${op}' is not in the list: the last No prints Bad op.`, 'العلامة مش موجودة في الأربعة: آخر No بيطبع Bad op.', null, 'Bad op');
    else if (zero) R.step('p1', '<b>Stop:</b> the chart divides by 0 without asking. Test num2 != 0 before dividing ‡.', 'هنا <b>مشكلة</b>: الرسمة بتقسم على صفر من غير ما تسأل. اختبر num2 الأول قبل القسمة ‡.');
    else { const r = [a * b, a / b, a + b, a - b][hit]; R.step('p' + hit, `Yes: result = ${a} ${op} ${b} = ${fmt(r)}.`, `اتحسبت: ${B(`${a} ${op} ${b} = ${fmt(r)}`)}.${op === '/' ? ' القسمة بكسور لأنهم float.' : ''}`); R.step('o', 'The four Yes paths join and print once.', 'طرق الـ Yes الأربعة اتجمعوا على طباعة واحدة.', null, fmt(r)); }
    if (!zero) R.step('e', 'End. Try another operator.', 'النهاية. جرّب علامة تانية.');
    const [i, ctl] = useRun(R.S.length, 1500), st = R.S[i], ch = f => v => { f(v); ctl.reset(); };
    return html`<${Frame} ar=${ar} S=${R.S} i=${i} ctl=${ctl}><${Tabs} list=${OP} i=${k} set=${ch(setK)} label="Operator" />
      <div className="cpv1-nums"><${Num} l="num1" v=${a} set=${ch(setA)} /><${Num} l="num2" v=${b} set=${ch(setB)} /></div>
      <small className="cpv4-key">Diamond to rectangle = <b>Yes</b></small>
      <${Flow} H=${CALC.H} nodes=${CALC.nodes} edges=${CALC.edges} cur=${st.at} prev=${i ? R.S[i - 1].at : null} seen=${seenOf(R.S, i)} label="The lab's calculator flowchart" /><${Screen} out=${st.out} /></${Frame}>`;
  }

  /* ── section 10: degree / 10 chooses the case; the slide's version does not check the range ── */
  const TEN = [['case 10: case 9:', 'grade A', 'Excellent....Your grade is A'], ['case 8:', 'grade B', 'Very Good....Your grade is B'], ['case 7:', 'grade C', 'Good....Your grade is C'], ['case 6: ... case 0:', 'You Fail', 'You Fail'], ['default:', 'wrong degree', 'You enter a wrong degree, you should enter a number between 0 and 100']], TD = [85, 69, 100, 105, -5, 110];
  function Ten({ ar }) {
    const [k, setK] = useState(0), [m, setM] = useState(0), d = TD[m], t = Math.trunc(d / 10) + 0, out = d < 0 || d > 100, R = recorder({ d, t: null }), row = t > 10 || t < 0 ? 4 : t >= 9 ? 0 : t === 8 ? 1 : t === 7 ? 2 : 3;
    R.step(-1, `The user enters ${d}.`, `المستخدم دخّل ${B(d)}.`);
    if (k && out) R.step(-1, `The if checks first: ${d} is not from 0 to 100, so the switch is <b>never reached</b>.`, `الـ if بتتأكد الأول: ${B(d)} بره المدى، فمش هنوصل للـ switch <b>أصلًا</b>.`, null, TEN[4][2]);
    else { if (k) R.step(-1, `The if checks first: ${d} is from 0 to 100. Go on.`, `الـ if بتتأكد الأول: ${d} جوّه المدى. كمّل.`);
      R.step(-1, `int / int cuts the fraction: ${d} / 10 = <b>${t}</b>.`, `القسمة الصحيحة بترمي الكسر:<span class="ltr">${d} / 10 = ${t}</span>`, { t });
      R.step(row, row === 4 ? `No case for ${t}: default.` : `Jump to the case for ${t}.${t === 10 ? ' There is no break, so it falls into case 9.' : ''}`, row === 4 ? `مفيش case للـ ${t}: روح للـ default.` : `نط على الـ case بتاعة ${t}.${t === 10 ? ' مفيش break، فبينزل على case 9.' : ''}`);
      R.step(row, out && row < 4 ? `<b>Wrong!</b> ${d} is not a valid degree, but ${d} / 10 gives ${t}. Try "Check first" ‡.` : 'Print, then break leaves the switch.', out && row < 4 ? `النتيجة <b>غلط!</b> الدرجة ${B(d)} مش مقبولة أصلًا، بس القسمة طلّعت ${t}. جرّب Check first ‡.` : 'اطبع، وبعدها الـ break بتخرج من الـ switch.', null, TEN[row][2]); }
    const [i, ctl] = useRun(R.S.length, 2000), st = R.S[i], ch = f => v => { f(v); ctl.reset(); };
    return html`<${Frame} ar=${ar} S=${R.S} i=${i} ctl=${ctl}><${Tabs} list=${["Slide's program", 'Check first ‡']} i=${k} set=${ch(setK)} label="Version" /><${Tabs} list=${TD.map(String)} i=${m} set=${ch(setM)} label="Degree" />
      <div className="cpv4-boxes" style=${{ gridTemplateColumns: '1fr 1fr' }}><div><small>degree</small><b>${d}</b></div><div className=${st.chg.includes('t') ? 'cpv4-chg' : ''}><small>temp = degree / 10</small><b>${st.vars.t == null ? '?' : st.vars.t}</b></div></div>
      <div className="cpv4-list">${TEN.map((r, j) => html`<div key=${j} className=${st.at === j ? 'cpv4-on' : ''}><span>${r[0]}</span><b>${r[1]}</b></div>`)}</div><${Screen} out=${st.out} /></${Frame}>`;
  }

  /* ── section 11: days in a month, the slide's leap test and the full rule ── */
  const YR = [2023, 2024, 1900, 2000], MG = [['case 1 3 5 7 8 10 12:', '31 days'], ['case 4 6 9 11:', '30 days'], ['case 2:', 'ask the year'], ['default:', 'error message']];
  function Month({ ar }) {
    const [k, setK] = useState(1), [m, setM] = useState(2), [y, setY] = useState(1), Y = YR[y], g = [1, 3, 5, 7, 8, 10, 12].includes(m) ? 0 : [4, 6, 9, 11].includes(m) ? 1 : m === 2 ? 2 : 3, R = recorder({});
    const q4 = Y % 4 === 0, q1 = Y % 100 !== 0, q0 = Y % 400 === 0, full = (q4 && q1) || q0, leap = k ? full : q0, say = d => `The number of days in this month is ${d} days`;
    R.step(g, g === 3 ? `No case for ${m}: default.` : `month = ${m}: jump to its case.`, g === 3 ? `مفيش case للـ ${m}: روح للـ default.` : `الشهر ${m}: نط على الـ case بتاعته.`);
    if (g === 2) { R.step(2, `Only this case asks for the year: ${Y}.`, `الـ case دي بس اللي بتسأل عن السنة: ${Y}.`, null, null, { q: 1 });
      R.step(2, k ? `(${q4} &amp;&amp; ${q1}) || ${q0} = <b>${full}</b>.` : `The slide asks only % 400: <b>${q0}</b>.`, k ? `الشرط كله طلع <b>${full}</b>:<span class="ltr">(${q4} &amp;&amp; ${q1}) || ${q0}</span>` : `السلايد بيسأل على القسمة على 400 بس: <b>${q0}</b>.`, null, null, { q: 2 });
      R.step(2, leap === full ? `So February ${Y} has ${leap ? 29 : 28} days.` : `<b>Wrong:</b> ${Y} is a leap year (29 days). Use the full rule ‡.`, leap === full ? `يبقى فبراير ${Y} فيه ${leap ? 29 : 28} يوم.` : `النتيجة <b>غلط:</b> سنة ${Y} كبيسة، يعني 29 يوم. استخدم القاعدة الكاملة ‡.`, null, say(leap ? 29 : 28), { q: 2 }); }
    else R.step(g, g === 3 ? 'The month must be from 1 to 12.' : 'These months share one action, then break. The year is never asked.', g === 3 ? 'الشهر لازم يكون من 1 لـ 12.' : 'الشهور دي ليها نفس الـ action، وبعدها break. ومفيش سؤال عن السنة.', null, g === 3 ? 'The month number should be in the range from 1 to 12' : say(g ? 30 : 31));
    const [i, ctl] = useRun(R.S.length, 2100), st = R.S[i], ch = f => v => { f(v); ctl.reset(); }, QS = [['year % 4 == 0', q4], ['year % 100 != 0', q1], ['year % 400 == 0', q0]].filter((x, j) => k || j === 2);
    return html`<${Frame} ar=${ar} S=${R.S} i=${i} ctl=${ctl}><${Tabs} list=${['Slide: % 400 only', 'Full rule ‡']} i=${k} set=${ch(setK)} label="Leap year test" />
      <div className="cpv1-nums"><${Num} l="month" v=${m} min=${1} max=${13} set=${ch(setM)} /></div>${m === 2 && html`<${Tabs} list=${YR.map(String)} i=${y} set=${ch(setY)} label="Year" />`}
      <div className="cpv4-list">${MG.map((r, j) => html`<div key=${j} className=${st.at === j ? 'cpv4-on' : ''}><span>${r[0]}</span><b>${r[1]}</b></div>`)}</div>
      ${m === 2 && html`<div className="cpv4-list">${QS.map(([s, v]) => html`<div key=${s} className=${st.q > 1 ? (v ? 'cpv4-on' : 'cpv4-no') : ''}><span>${s}</span><b>${st.q > 1 ? String(v) : '?'}</b></div>`)}</div>`}<${Screen} out=${st.out} /></${Frame}>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'cp-if-braces': Braces, 'cp-if-swap': Swap, 'cp-if-else': IfElse, 'cp-if-sign': Sign, 'cp-if-grade': Grade, 'cp-sw-break': Breaks, 'cp-sw-case': CaseMap, 'cp-sw-calc': Calc, 'cp-sw-ten': Ten, 'cp-sw-month': Month });
})();

/* ── part L5 ── */
/* ── part L5 ── */
// Computer Programming visuals, Lecture 5: loops that run one step at a time with the variables' values. The four steps of for, the three sums, the time tables grid,
// the shape builder, the two factorial flowcharts, decimal to binary, loops that stop on the input, while against do…while, break against continue, and a find-the-error game.
// Everything comes from the lecture's notes. The runner (Flow, Vars, Code, RunBar ...) is window.CPFLOW from figs-1.js.
(function () {
  const { useState } = React;
  const { html, Cap } = window.FIGKIT;
  const { Flow, useRun, RunBar, recorder, Vars, Screen, Num, Tabs, Code, seenOf } = window.CPFLOW;
  const CSS = `
.cpv5-w{ max-width:460px; margin:0 auto; color:var(--ink); font-variant-ligatures:none; }
.cpv5-head{ font:500 .81rem/1.7 var(--mono); background:var(--paper-2); border-radius:8px; padding:6px 8px; margin:0 0 8px; white-space:pre; overflow:hidden; }
.cpv5-head span{ border-radius:4px; } .cpv5-head span.cpv5-on{ background:color-mix(in srgb, var(--fig-k) 28%, var(--paper)); box-shadow:0 0 0 1.5px var(--fig-k); font-weight:700; }
.cpv5-four{ display:grid; gap:4px; margin:0 0 7px; }
.cpv5-four > div{ display:grid; grid-template-columns:24px minmax(0,1fr) auto; gap:8px; align-items:center; border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:5px 8px; font:600 .84rem/1.25 var(--body); }
.cpv5-four i{ font:800 .8rem/22px var(--body); width:22px; height:22px; border-radius:50%; text-align:center; background:var(--graphite); color:var(--paper); }
.cpv5-four em{ font:700 .8rem/1.2 var(--mono); color:var(--graphite); }
.cpv5-four > div.cpv5-on{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 18%, var(--paper)); } .cpv5-four > div.cpv5-on i{ background:var(--fig-s); color:#fff; }
.cpv5-tb{ display:grid; border:1.5px solid var(--line); border-radius:8px; overflow:hidden; margin:8px 0 0; }
.cpv5-tb > span{ font:600 .82rem/1.2 var(--mono); padding:5px 3px; text-align:center; border-top:1px solid var(--line); background:var(--paper); min-width:0; }
.cpv5-tb > span.cpv5-h{ border-top:0; font-weight:800; background:var(--paper-2); } .cpv5-tb > span.cpv5-on{ background:color-mix(in srgb, var(--fig-k) 20%, var(--paper)); font-weight:800; } .cpv5-tb > span.cpv5-no{ color:var(--pen); }
.cpv5-grid{ display:grid; gap:4px; margin:8px 0 0; }
.cpv5-grid > b, .cpv5-grid > span{ font:600 .82rem/1.2 var(--mono); text-align:center; padding:6px 1px; border-radius:6px; border:1.5px solid transparent; min-width:0; }
.cpv5-grid > b{ color:var(--graphite); } .cpv5-grid > b.cpv5-on{ color:var(--fig-k); }
.cpv5-grid > span{ border-color:var(--line); color:transparent; background:var(--paper); } .cpv5-grid > span.cpv5-did{ color:var(--ink); border-color:var(--fig-k); } .cpv5-grid > span.cpv5-on{ background:var(--fig-s); color:#fff; border-color:transparent; }
.cpv5-out{ border:1.5px solid var(--graphite); border-radius:8px; background:var(--paper-2); padding:6px 9px; margin:8px 0 0; }
.cpv5-out small{ display:block; font:700 .75rem/1.2 var(--body); color:var(--graphite); }
.cpv5-out div{ font:600 .86rem/1.3 var(--mono); min-height:1.3em; white-space:pre; padding:0 4px; border-radius:4px; } .cpv5-out div.cpv5-on{ background:color-mix(in srgb, var(--fig-k) 26%, var(--paper)); }
.cpv5-tape{ display:flex; gap:4px; justify-content:center; margin:0 0 7px; min-height:29px; }
.cpv5-tape i{ font:700 .84rem/26px var(--mono); min-width:23px; padding:0 3px; height:29px; text-align:center; border:1.5px solid var(--line); border-radius:6px; background:var(--paper); }
.cpv5-tape i.cpv5-did{ border-color:var(--ok); color:var(--ok); } .cpv5-tape i.cpv5-on{ background:var(--fig-s); color:#fff; border-color:transparent; } .cpv5-tape i.cpv5-no{ border-color:var(--pen); color:var(--pen); text-decoration:line-through; } .cpv5-tape i.cpv5-off{ opacity:.45; border-style:dashed; }
.cpv5-fix{ display:grid; gap:3px; } .cpv5-fix button{ font:500 .81rem/1.35 var(--mono); font-variant-ligatures:none; text-align:left; white-space:pre; overflow:hidden; min-height:27px; padding:3px 7px; border-radius:6px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.cpv5-fix button.cpv5-ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 14%, var(--paper)); font-weight:700; } .cpv5-fix button.cpv5-fine{ opacity:.6; }
.cpv5-gap{ height:7px; }
`;
  if (!document.getElementById('cpv5-css')) { const s = document.createElement('style'); s.id = 'cpv5-css'; s.textContent = CSS; document.head.appendChild(s); }
  const cx = (...a) => a.filter(Boolean).join(' ');
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const c = s => `<code dir="ltr" style="white-space:nowrap">${esc(s)}</code>`, b = s => `<bdi dir="ltr">${esc(s)}</bdi>`;
  // the frame of every visual here: stage, caption, step buttons
  const Frame = ({ S, i, ctl, ar, children }) => html`<figure className="fig"><div className="fig-stage"><div className="cpv5-w" dir="ltr">${children}</div></div>
      <${Cap} en=${S[i].en} ar=${S[i].ar} showAr=${ar} /><${RunBar} n=${S.length} i=${i} ctl=${ctl} /></figure>`;
  const Line = ({ out }) => html`<div className="cpv1-scr" dir="ltr"><small>Screen</small>${out.join('') || ' '}</div>`;
  const Table = ({ cols, head, rows, on }) => html`<div className="cpv5-tb" dir="ltr" style=${{ gridTemplateColumns: cols }}>${head.map((h, j) => html`<span key=${'h' + j} className="cpv5-h">${h}</span>`)}${rows.map((r, k) => r.map((x, j) => html`<span key=${k + '-' + j} className=${cx(k === on && 'cpv5-on', x === 'false' && 'cpv5-no')}>${x}</span>`))}</div>`;

  /* ── section 1: the four steps of for, and how many times each one runs ── */
  function ForSteps({ ar }) {
    const [a, setA] = useState(1), [z, setZ] = useState(3), R = recorder({ i: null }), n = [0, 0, 0, 0]; let i = a;
    const go = (k, en, arr, set, out) => { n[k]++; R.step(k, en, arr, set, out, { n: n.slice() }); };
    go(0, `<b>Step 1, initialization:</b> i takes ${a}. This happens <b>only once</b>.`, `الخطوة <b>1</b>: الـ initialization. قيمة i بقت ${a}، وده بيحصل <b>مرة واحدة بس</b>.`, { i });
    for (;;) { const t = i <= z; go(1, `<b>Step 2, condition:</b> is ${i} &lt;= ${z}? <b>${t}</b>${t ? ', so the body runs' : ', so the loop ends'}.`, `الخطوة <b>2</b>: الشرط ${b(i + ' <= ' + z)} طلع <b>${t}</b>، ${t ? 'يبقى ننفذ الجسم' : 'يبقى الـ loop خلصت'}.`);
      if (!t) break;
      go(2, `<b>Step 3, statement:</b> it prints ${i}.`, `الخطوة <b>3</b>: الجسم طبع ${i}.`, null, i + ' '); i++;
      go(3, `<b>Step 4, increase:</b> i becomes ${i}. Now back to <b>step 2</b>, not to step 1.`, `الخطوة <b>4</b>: الزيادة، قيمة i بقت ${i}. ونرجع للخطوة <b>2</b> مش للخطوة 1.`, { i }); }
    const m = n[2]; R.step(4, `The body ran <b>${m}</b> time${m === 1 ? '' : 's'}, the condition was checked <b>${n[1]}</b> time${n[1] === 1 ? '' : 's'}. i stopped at ${i}, the first value that makes the condition false.`, `الجسم اتنفذ <b>${m}</b> مرة، والشرط اتشاف <b>${n[1]}</b> مرة. و i وقفت عند ${i}، أول قيمة خلت الشرط false.`, null, null, { n: n.slice() });
    const [k, ctl] = useRun(R.S.length, 1700), st = R.S[k], ch = f => v => { f(v); ctl.reset(); }, H = (j, s) => html`<span className=${st.at === j ? 'cpv5-on' : ''}>${s}</span>`;
    const N = ['Initialization', 'Condition', 'Statement (the body)', 'Increase, back to 2'];
    return html`<${Frame} S=${R.S} i=${k} ctl=${ctl} ar=${ar}><div className="cpv1-nums"><${Num} l="start" v=${a} max=${6} set=${ch(setA)} /><${Num} l="limit" v=${z} max=${6} set=${ch(setZ)} /></div>
      <div className="cpv5-head">for (${H(0, 'int i = ' + a)}; ${H(1, 'i <= ' + z)}; ${H(3, 'i++')})${'\n  '}${H(2, 'cout << i << " ";')}</div>
      <div className="cpv5-four">${N.map((x, j) => html`<div key=${j} className=${st.at === j ? 'cpv5-on' : ''}><i>${j + 1}</i><span>${x}</span><em>${st.n[j]} x</em></div>`)}</div>
      <${Vars} st=${st} /><${Line} out=${st.out} /></${Frame}>`;
  }

  /* ── section 2: the lecture's three sums ── */
  const SUMS = [[0, 10, 1], [0, 100, 2], [1, 100, 2]];
  function Sums({ ar }) {
    const [k, setK] = useState(0), [a, z, d] = SUMS[k], rows = []; let s = 0, i = a;
    for (; i <= z; i += d) { const o = s; s += i; rows.push([i, 'true', `${o} + ${i} = ${s}`, s]); } rows.push([i, 'false', 'the loop ends', s]);
    const R = recorder({ i: null, sum: null }), many = rows.length > 15, pick = many ? [0, 1, 2, 3, rows.length - 3, rows.length - 2, rows.length - 1] : rows.map((x, j) => j);
    R.step([0], '<b>sum starts at 0.</b> Without it, sum holds a garbage value.', 'الـ sum بتبدأ من <b>0</b>. من غيرها هيبقى فيها garbage value.', { sum: 0 }, null, { r: -1 });
    pick.forEach((q, j) => { const [x, t, w, v] = rows[q], hop = many && j === 4;
      if (t === 'true') R.step([1, 2, 3], `${hop ? 'We jump to the <b>last passes</b>. ' : ''}i = ${x} is inside the limit, so sum = ${w}.`, `${hop ? 'نطينا <b>لآخر اللفات</b>. ' : ''}قيمة i دلوقتي ${x} والشرط true، والجمع: ${b(w)}.`, { i: x, sum: v }, null, { r: j });
      else R.step([1, 2], `i = ${x}: is ${x} &lt;= ${z}? <b>false</b>. The value ${x} is not added.`, `قيمة i بقت ${x} والشرط <b>false</b>، فالقيمة دي مش بتتجمع.`, { i: x }, null, { r: j }); });
    R.step([4], `After the loop it prints once. The loop ran ${rows.length - 1} times.`, `الطباعة بعد الـ loop مرة واحدة. الـ loop لفت ${rows.length - 1} مرة.`, null, 'Summation = ' + s, { r: pick.length - 1 });
    const [j, ctl] = useRun(R.S.length, 1300), st = R.S[j], hi = Math.max(3, st.r), win = [hi - 3, hi - 2, hi - 1, hi];
    return html`<${Frame} S=${R.S} i=${j} ctl=${ctl} ar=${ar}><${Tabs} list=${['0 to 10', 'even to 100', 'odd to 100']} i=${k} set=${x => { setK(x); ctl.reset(); }} label="Which sum" />
      <${Code} lines=${['int sum = 0;', `for (int i = ${a}; i <= ${z};`, d === 1 ? '     i++)' : '     i += 2)', '  sum = sum + i;', 'cout << "Summation = " << sum;']} on=${st.at} />
      <${Table} cols="46px 78px 1fr" head=${['i', 'i <= ' + z, 'sum = sum + i']} on=${win.indexOf(st.r)} rows=${win.map(q => q <= st.r ? rows[pick[q]].slice(0, 3) : [' ', ' ', ' '])} />
      <${Line} out=${st.out} /></${Frame}>`;
  }

  /* ── section 3: the time tables, one cell for each cout ── */
  function TimeTables({ ar }) {
    const [x, setX] = useState(3), R = recorder({ i: null, j: null }); let done = 0;
    for (let i = 1; i <= x; i++) {
      R.step([0], `Outer loop: i = ${i}. The inner loop will now run <b>completely</b>.`, `الـ loop اللي بره: قيمة i بقت ${i}. واللي جوه هتلف <b>كلها</b> دلوقتي.`, { i }, null, { done, now: 0 });
      for (let j = 1; j <= x; j++) { done++; R.step([2, 3, 4], `i = ${i}, j = ${j}: it prints ${i}*${j}=${i * j}.${j === 1 && i > 1 ? ' j <b>started again</b> from 1.' : ''}`, `المطبوع: ${b(`${i}*${j}=${i * j}`)}.${j === 1 && i > 1 ? ' لاحظ إن j <b>رجعت</b> 1 من تاني.' : ''}`, { j }, null, { done, now: done }); }
      R.step([2, 5, 6], `j = ${x + 1}: the inner condition is false. The = line is printed <b>once for each i</b>.`, `قيمة j بقت ${x + 1} والشرط اللي جوه false. خط الـ = بيتطبع <b>مرة مع كل i</b>.`, { j: x + 1 }, null, { done, now: 0 });
    }
    R.step([0], `i = ${x + 1}: the outer condition is false. The inner cout ran ${x} × ${x} = <b>${x * x}</b> times, the = line <b>${x}</b> times.`, `قيمة i بقت ${x + 1} والشرط اللي بره false. سطر الضرب اتنفذ <b>${x * x}</b> مرة، والخط <b>${x}</b> مرات.`, { i: x + 1 }, null, { done, now: 0 });
    const [k, ctl] = useRun(R.S.length, 1200), st = R.S[k], cells = [];
    for (let i = 1; i <= x; i++) { cells.push(html`<b key=${'r' + i} className=${st.vars.i === i ? 'cpv5-on' : ''}>i = ${i}</b>`); for (let j = 1; j <= x; j++) { const q = (i - 1) * x + j; cells.push(html`<span key=${q} className=${q === st.now ? 'cpv5-on' : q <= st.done ? 'cpv5-did' : ''}>${i}*${j}=${i * j}</span>`); } }
    return html`<${Frame} S=${R.S} i=${k} ctl=${ctl} ar=${ar}><div className="cpv1-nums"><${Num} l="x" v=${x} min=${2} max=${4} set=${v => { setX(v); ctl.reset(); }} /></div>
      <${Code} lines=${['for (i = 1; i <= x; i++)', '{', '  for (j = 1; j <= x; j++)', '    cout << i << "*" << j', '      << "=" << i * j << endl;', '  cout << "============="', '       << endl;', '}']} on=${st.at} />
      <div className="cpv5-gap"></div><${Vars} st=${st} /><div className="cpv5-grid" style=${{ gridTemplateColumns: `44px repeat(${x}, minmax(0,1fr))` }}>${cells}</div></${Frame}>`;
  }

  /* ── section 4: the shape builder ── */
  // [button, inner header, text printed, times(row, n), what(row, j)]
  const SH = [
    ['row, row', r => r, 'j = 1; j <= row; j++', 'row', (r) => r], ['stars up', r => r, 'j = 1; j <= row; j++', '"*"', () => '*'], ['1 2 3 up', r => r, 'j = 1; j <= row; j++', 'j', (r, j) => j],
    ['stars down', (r, n) => n + 1 - r, 'j = 1; j <= n+1-row; j++', '"*"', () => '*'], ['1 2 3 down', (r, n) => n + 1 - r, 'j = 1; j <= n+1-row; j++', 'j', (r, j) => j], ['square', (r, n) => n, 'j = 1; j <= n; j++', '"*"', () => '*'], ['slide: 5', r => Math.max(0, 6 - r), 'j = 5; j >= row; j--', '"*"', () => '*']];
  function Shapes({ ar }) {
    const [k, setK] = useState(1), [n, setN] = useState(5), s = SH[k], R = recorder({ row: null }); let all = 0;
    for (let r = 1; r <= n; r++) { const m = s[1](r, n); all += m; R.step(r, `<b>row = ${r}:</b> the inner loop runs <b>${m}</b> time${m === 1 ? '' : 's'}, then endl ends the row.${m === 0 ? ' This row is <b>empty</b>.' : ''}`, `الصف رقم <b>${r}</b>: الـ loop اللي جوه لفت <b>${m}</b> مرة، وبعدها endl بتنهي الصف.${m === 0 ? ' الصف ده <b>فاضي</b>.' : ''}`, { row: r }, Array.from({ length: m }, (_, j) => s[4](r, j + 1) + ' ').join('')); }
    const bad = k === 6 && n !== 5; R.step(0, bad ? `The slide's version starts from 5, so with n = ${n} the shape is <b>wrong</b>. Write <code>j = n</code> ‡.` : `Finished: ${n} rows, ${all} items printed.${k === 6 ? ' Right, but only because n is 5. Try n = 3.' : ' Change n and the shape still works.'}`, bad ? `نسخة السلايد بتبدأ من 5، فمع n بـ ${n} الشكل طلع <b>غلط</b>. اكتب ${c('j = n')} ‡.` : `خلصنا: ${n} صفوف واتطبع ${all} مرة.${k === 6 ? ' صح، بس عشان n بـ 5. جرّب 3.' : ' غيّر n والشكل هيفضل مظبوط.'}`);
    const [i, ctl] = useRun(R.S.length, 1300), st = R.S[i], set = x => { setK(x); ctl.reset(); };
    return html`<${Frame} S=${R.S} i=${i} ctl=${ctl} ar=${ar}><${Tabs} list=${SH.slice(0, 3).map(x => x[0])} i=${k < 3 ? k : -1} set=${set} label="Shapes that grow" /><${Tabs} list=${SH.slice(3).map(x => x[0])} i=${k > 2 ? k - 3 : -1} set=${x => set(x + 3)} label="Other shapes" />
      <div className="cpv1-nums"><${Num} l="n" v=${n} min=${2} max=${7} set=${v => { setN(v); ctl.reset(); }} /></div>
      <${Code} lines=${['for (row = 1; row <= n; row++){', ` for (${s[2]})`, `  cout << ${s[3]} << " ";`, ' cout << endl;', '}']} on=${st.at ? [1, 2] : []} />
      <div className="cpv5-out"><small>Screen</small>${Array.from({ length: n }, (_, j) => html`<div key=${j} className=${st.at === j + 1 ? 'cpv5-on' : ''}>${st.out[j] || ' '}</div>`)}</div></${Frame}>`;
  }

  /* ── section 6: the two factorial flowcharts, and the slide's wrong question ── */
  const FC = (init, read, q, one, two, out) => ({ H: 296, nodes: [{ id: 's', t: 'term', x: 112, y: 15, w: 84, h: 27, s: ['Start'] }, { id: init[2], t: init[1], x: 112, y: 60, w: 172, h: 28, s: [init[0]] }, { id: read[2], t: read[1], x: 112, y: 104, w: 130, h: 28, s: [read[0]] }, { id: 'd', t: 'dec', x: 112, y: 163, w: 136, h: 50, s: [q] }, { id: 'm', t: 'proc', x: 112, y: 219, w: 146, h: 28, s: [one] }, { id: 'u', t: 'proc', x: 112, y: 261, w: 126, h: 28, s: [two] }, { id: 'o', t: 'io', x: 251, y: 219, w: 112, h: 28, s: [out] }, { id: 'e', t: 'term', x: 251, y: 268, w: 84, h: 27, s: ['Stop'] }],
    edges: [{ a: 's', b: init[2], p: [[112, 29], [112, 45]] }, { a: init[2], b: read[2], p: [[112, 74], [112, 89]] }, { a: read[2], b: 'd', p: [[112, 118], [112, 137]] }, { a: 'd', b: 'm', p: [[112, 188], [112, 204]], l: 'T', at: [119, 201] }, { a: 'm', b: 'u', p: [[112, 233], [112, 246]] }, { a: 'u', b: 'd', p: [[112, 275], [112, 288], [14, 288], [14, 127], [110, 127]] }, { a: 'd', b: 'o', p: [[180, 163], [251, 163], [251, 204]], l: 'F', at: [190, 156] }, { a: 'o', b: 'e', p: [[251, 233], [251, 254]] }] });
  const F1 = FC(['num, c = 1, res = 1', 'proc', 'i'], ['Read: num', 'io', 'r'], 'c <= num ?', 'res = res * c', 'c = c + 1', 'Write: res'), F2 = q => FC(['Read N', 'io', 'r'], ['Fact = 1', 'proc', 'i'], q, 'Fact = Fact * N', 'N = N - 1', 'Print Fact');
  const FL = [F1, F2('N >= 1 ?'), F2('Fact >= 1 ?')];
  function Factorial({ ar }) {
    const [k, setK] = useState(0), [n0, setN] = useState(3), up = k === 0, R = recorder(up ? { num: null, c: null, res: null } : { N: null, Fact: null }); let f = 1, x = up ? 1 : n0, want = 1; for (let j = 2; j <= n0; j++) want *= j;
    const read = () => R.step('r', `Read the number: ${n0}.`, `اقرا الرقم: ${n0}.`, up ? { num: n0 } : { N: n0 });
    R.step('s', 'Start.', 'البداية.'); if (!up) read();
    R.step('i', 'The product starts at <b>1</b>, not 0: anything times 0 is 0.', 'حاصل الضرب بيبدأ من <b>1</b> مش 0، لأن أي حاجة في صفر بصفر.', up ? { c: 1, res: 1 } : { Fact: 1 }); if (up) read();
    for (let g = 0; g < 12; g++) { const q = up ? `${x} <= ${n0}` : k === 1 ? `${x} >= 1` : `${f} >= 1`, t = up ? x <= n0 : k === 1 ? x >= 1 : f >= 1; R.step('d', `Is ${esc(q)}? <b>${t}</b>.${k === 2 && t && x === 0 ? ' The slide asks about Fact, so it goes on with N = 0!' : ''}`, `السؤال ${b(q)} طلع <b>${t}</b>.${k === 2 && t && x === 0 ? ' السلايد بتسأل عن Fact، فهتكمل و N بصفر!' : ''}`); if (!t) break;
      const o = f; f *= x; R.step('m', `Multiply: ${o} * ${x} = <b>${f}</b>.`, `اضرب: ${b(`${o} * ${x} = ${f}`)}.`, up ? { res: f } : { Fact: f }); x += up ? 1 : -1; R.step('u', `${up ? 'c' : 'N'} becomes ${x}, then back to the question.`, `قيمة ${up ? 'c' : 'N'} بقت ${b(x)}، ونرجع للسؤال.`, up ? { c: x } : { N: x }); }
    R.step('o', k === 2 ? `It prints <b>${f}</b>, but ${n0}! is <b>${want}</b>. The question must be N &gt;= 1 ‡.` : `The loop ended, print ${f}.`, k === 2 ? `طبع <b>${f}</b> والصح <b>${want}</b>. لازم السؤال يبقى ${b('N >= 1')} ‡.` : `الـ loop خلصت، اطبع ${f}.`, null, (up ? 'Factorial = ' : '') + f);
    R.step('e', k === 2 ? 'Compare with the tab "N down to 1".' : `${n0}! = ${want}. Try 0 too: the body never runs and the answer is still 1.`, k === 2 ? 'قارن بالـ tab التانية.' : `الناتج <b>${want}</b>. جرّب 0 كمان: الجسم مش هيتنفذ خالص والناتج برضه 1.`);
    const [i, ctl] = useRun(R.S.length, 1300), st = R.S[i];
    return html`<${Frame} S=${R.S} i=${i} ctl=${ctl} ar=${ar}><${Tabs} list=${['1 up to num', 'N down to 1', 'slide\'s question']} i=${k} set=${j => { setK(j); ctl.reset(); }} label="Flowchart" />
      <div className="cpv1-nums"><${Num} l="number" v=${n0} max=${5} set=${v => { setN(v); ctl.reset(); }} /></div><${Vars} st=${st} />
      <${Flow} ...${FL[k]} cur=${st.at} prev=${i ? R.S[i - 1].at : null} seen=${seenOf(R.S, i)} label="Flowchart of the factorial program" /><${Line} out=${st.out} /></${Frame}>`;
  }

  /* ── section 6: decimal to binary ── */
  function Binary({ ar }) {
    const [k, setK] = useState(0), [n0, setN] = useState(52), R = recorder({ num: n0 }), rows = []; let n = n0;
    R.step(-1, `num = ${n0}. ${n0 ? 'While num is not 0, take the remainder of dividing by 2.' : 'The condition num != 0 is false at once, so <b>nothing</b> is printed.'}`, `القيمة ${n0}. ${n0 ? 'طول ما الرقم مش صفر، هات باقي القسمة على 2.' : 'الشرط false من الأول، فمش هيتطبع <b>حاجة</b>.'}`);
    if (k === 0) { while (n) { const r = n % 2, m = Math.floor(n / 2); rows.push([n, r, m]); R.step(rows.length - 1, `${n} % 2 = <b>${r}</b> is printed, then num = ${n} / 2 = ${m}.`, `الباقي <b>${r}</b> اتطبع، وبعدها الرقم اتقسم على 2 وبقى ${m}.`, { num: m }, String(r)); n = m; }
      const o = rows.map(r => r[1]).join(''); if (n0) R.step(-1, `The screen shows ${o}. The bits came out from the last to the first, so read them <b>from right to left</b>: <b>${[...o].reverse().join('')}</b> ‡.`, `المطبوع ${b(o)}. الـ bits طلعت بالعكس، فاقراها <b>من اليمين للشمال</b>: <b>${b([...o].reverse().join(''))}</b> ‡.`, null, null, { fin: [...o].reverse().join('') }); }
    else if (n0) { for (let j = 0; j < 4; j++) { rows.push([n, n % 2, n]); R.step(j, `${n} % 2 = ${n % 2} is printed. <code>num / 2;</code> calculates ${Math.floor(n / 2)} and <b>throws it away</b>: num is still ${n}.`, `اتطبع ${n % 2}. السطر ${c('num / 2;')} حسب ${Math.floor(n / 2)} و<b>رماها</b>، فالرقم لسه ${n}.`, { num: n }, String(n % 2)); } R.step(-1, 'num never changes, so the loop is <b>infinite</b>. The cure: <code>num = num / 2;</code> ‡', `الرقم مش بيتغير، فالـ loop <b>مش هتقف</b>. الحل: ${c('num = num / 2;')} ‡`, null, '...'); }
    const [i, ctl] = useRun(R.S.length, 1600), st = R.S[i], sh = R.S.slice(0, i + 1).filter(s => s.at >= 0).length;
    return html`<${Frame} S=${R.S} i=${i} ctl=${ctl} ar=${ar}><${Tabs} list=${['num = num / 2;', 'num / 2; (slide)']} i=${k} set=${j => { setK(j); ctl.reset(); }} label="Last line of the body" />
      <div className="cpv1-nums"><${Num} l="num" v=${n0} max=${63} set=${v => { setN(v); ctl.reset(); }} /><${Num} l="by 10" v=${n0} max=${63} by=${10} set=${v => { setN(v); ctl.reset(); }} /></div>
      <${Table} cols="1fr 1fr 1fr" head=${['num', 'num % 2', 'num after']} on=${st.at} rows=${rows.slice(0, sh)} />
      <${Line} out=${st.out} />${st.fin && html`<div className="cpv5-out"><small>Read from right to left</small><div className="cpv5-on">${st.fin}</div></div>`}</${Frame}>`;
  }

  /* ── section 7: loops that stop on the input ── */
  const IN = [
    { t: 'Lab sum', L: [6, 12, 7, 0, -2], code: ['cin >> number;', 'while (number >= 0) {', '  sum += number;', '  cin >> number;', '}', 'cout << sum;'] },
    { t: 'Wrong order', L: [10, 20, 999], code: ['cin >> n;', 'while (n != 999) {', '  cin >> n;', '  sum += n;', '}', 'cout << sum;'] },
    { t: 'Validation', L: [130, -4, 88], code: ['cin >> mark;', 'while (mark<0 || mark>100) {', '  invalid++;', '  cin >> mark;', '}', 'cout << mark << " " << invalid;'] },
    { t: 'Digits', L: [], code: ['int n = 472, sum = 0;', 'while (n > 0) {', '  sum = sum + n % 10;', '  n = n / 10;', '}', 'cout << sum;'] }];
  function InputRuns(k) {
    const P = IN[k], L = P.L; let j = 0, x, s = 0;
    const nm = ['number', 'n', 'mark', 'n'][k], ac = k === 2 ? 'invalid' : 'sum', R = recorder({ [nm]: null, [ac]: k === 3 ? null : 0 });
    const rd = (ln, more, moreAr) => { x = L[j++]; R.step([ln], `Read ${x}.${more || ''}`, `اقرا ${b(x)}.${moreAr || ''}`, { [nm]: x }, null, { j: j - 1 }); };
    const ts = (q, t, en, arr) => R.step([1], `Is ${esc(q)}? <b>${t}</b>.${en || ''}`, `الشرط ${b(q)} طلع <b>${t}</b>.${arr || ''}`, null, null, { j: j - 1 });
    if (k === 0) { rd(0, ' The first reading is <b>before</b> the loop.', ' أول قراية <b>قبل</b> الـ loop.'); for (;;) { const t = x >= 0; ts(`${x} >= 0`, t, t ? '' : ' The loop ends before this value is used.', t ? '' : ' الـ loop وقفت قبل ما القيمة تتجمع.'); if (!t) break; const o = s; s += x; R.step([2], `sum = ${o} + ${x} = <b>${s}</b>.`, `المجموع: ${b(`${o} + ${x} = ${s}`)}.`, { sum: s }, null, { j: j - 1 }); rd(3, ' The next reading is at the <b>end</b> of the body.', ' القراية اللي بعدها في <b>آخر</b> الجسم.'); } R.step([5], 'It prints 25. The stop value was never added.', 'اتطبع 25، ورقم الإيقاف عمره ما اتجمع.', null, '25', { j: 9 }); }
    if (k === 1) { rd(0); for (;;) { const t = x !== 999; ts(`${x} != 999`, t); if (!t) break; const lost = x === 10; rd(2, lost ? ' The 10 is <b>lost</b>: it was replaced before it was added.' : '', lost ? ' الـ 10 <b>ضاعت</b>: اتبدلت قبل ما تتجمع.' : ''); const o = s; s += x; R.step([3], `sum = ${o} + ${x} = <b>${s}</b>.${x === 999 ? ' The stop value was added!' : ''}`, `المجموع: ${b(`${o} + ${x} = ${s}`)}.${x === 999 ? ' رقم الإيقاف اتجمع!' : ''}`, { sum: s }, null, { j: j - 1 }); } R.step([5], 'It prints <b>1019</b>; the right sum is 30. Add first, then read.', 'اتطبع <b>1019</b> والصح 30. اجمع الأول وبعدين اقرا.', null, '1019', { j: 9 }); }
    if (k === 2) { let v = 0; rd(0); for (;;) { const t = x < 0 || x > 100; ts(`${x} < 0 || ${x} > 100`, t, t ? ' The mark is <b>wrong</b>, so enter the loop.' : ' The mark is accepted.', t ? ' الدرجة <b>غلط</b>، ادخل الـ loop.' : ' الدرجة مقبولة.'); if (!t) break; v++; R.step([2], `Count the wrong entry: invalid = ${v}.`, `عد الغلطة: العداد بقى ${v}.`, { invalid: v }, null, { j: j - 1 }); rd(3, ' Ask <b>again</b>.', ' اسأل <b>تاني</b>.'); } R.step([5], 'The accepted mark, and 2 wrong entries.', 'الدرجة المقبولة، ومعاها غلطتين.', null, '88 2', { j: 9 }); }
    if (k === 3) { x = 472; R.step([0], 'n = 472, sum = 0.', 'البداية: الرقم 472 والمجموع صفر.', { n: x, sum: 0 }); for (;;) { const t = x > 0; ts(`${x} > 0`, t); if (!t) break; const d = x % 10, o = s; s += d; R.step([2], `${x} % 10 = <b>${d}</b>, the last digit. sum = ${o} + ${d} = ${s}.`, `آخر رقم في ${x} هو <b>${d}</b>، والمجموع بقى ${s}.`, { sum: s }); const y = Math.floor(x / 10); R.step([3], `${x} / 10 = ${y}: the last digit is gone.`, `القسمة على 10 شالت آخر رقم، وفضل ${y}.`, { n: y }); x = y; } R.step([5], '4 + 7 + 2 = 13.', `المجموع: ${b('4 + 7 + 2 = 13')}.`, null, '13'); }
    return R.S;
  }
  function InputLoops({ ar }) {
    const [k, setK] = useState(0), S = InputRuns(k), [i, ctl] = useRun(S.length, 1700), st = S[i], P = IN[k];
    return html`<${Frame} S=${S} i=${i} ctl=${ctl} ar=${ar}><${Tabs} list=${IN.map(x => x.t)} i=${k} set=${j => { setK(j); ctl.reset(); }} label="Program" />
      ${P.L.length > 0 && html`<div className="cpv5-tape" aria-label="Values typed by the user">${P.L.map((x, j) => html`<i key=${j} className=${j === st.j ? 'cpv5-on' : j < st.j ? 'cpv5-off' : ''}>${x}</i>`)}</div>`}
      <${Vars} st=${st} /><${Code} lines=${P.code} on=${st.at} /><${Line} out=${st.out} /></${Frame}>`;
  }

  /* ── section 8: while against do…while with a condition that is false from the start, and the lab's sum ── */
  const GM = '  cout << "Good morning\\n";';
  const WD = [['int i = 2;', 'while (i < 1)', '{', GM, '  i++;', '}'], ['int i = 2;', 'do', '{', GM, '  i++;', '} while (i < 1);'], ['int number = 0, sum = 0;', 'do {', '  sum += number;', '  cin >> number;', '} while (number >= 0);', 'cout << sum;']];
  function WhileDo({ ar }) {
    const [k, setK] = useState(0), R = recorder(k < 2 ? { i: null } : { number: null, sum: null }), L = [6, 12, 7, 0, -2];
    if (k < 2) R.step([0], 'i starts at 2.', 'قيمة i بتبدأ من 2.', { i: 2 });
    if (k === 0) { R.step([1], 'The question comes <b>first</b>: is 2 &lt; 1? <b>false</b>.', `السؤال <b>الأول</b>: الشرط ${b('2 < 1')} طلع <b>false</b>.`); R.step([5], 'The body never ran. <b>Nothing</b> is printed: zero passes.', 'الجسم ماتنفذش خالص، و<b>مفيش حاجة</b> اتطبعت: صفر لفات.'); }
    if (k === 1) { R.step([3], 'The body runs <b>before any question</b>.', 'الجسم اتنفذ <b>قبل أي سؤال</b>.', null, 'Good morning'); R.step([4], 'i becomes 3.', 'قيمة i بقت 3.', { i: 3 }); R.step([5], 'Now the question: is 3 &lt; 1? <b>false</b>. The loop ends after <b>one</b> pass.', `دلوقتي السؤال: ${b('3 < 1')} طلع <b>false</b>. الـ loop خلصت بعد <b>لفة واحدة</b>.`); }
    if (k === 2) { let x = 0, s = 0; R.step([0], 'number starts at <b>0</b>: that is the trick.', 'الرقم بيبدأ من <b>0</b>، وهي دي الحيلة.', { number: 0, sum: 0 }, null, { j: -1 });
      L.forEach((y, j) => { const o = s; s += x; R.step([2], `Add first: ${o} + ${x} = ${s}.${j ? '' : ' The first pass adds 0, so nothing changes.'}`, `اجمع الأول: ${b(`${o} + ${x} = ${s}`)}.${j ? '' : ' أول لفة بتجمع صفر، فمفيش حاجة اتغيرت.'}`, { sum: s }, null, { j: j - 1 }); x = y; R.step([3], `Then read ${x}.`, `وبعدها اقرا ${b(x)}.`, { number: x }, null, { j }); R.step([4], `Is ${x} &gt;= 0? <b>${x >= 0}</b>.${x < 0 ? ' The negative number is never added.' : ''}`, `الشرط ${b(x + ' >= 0')} طلع <b>${x >= 0}</b>.${x < 0 ? ' والرقم السالب عمره ما اتجمع.' : ''}`, null, null, { j }); });
      R.step([5], 'The same answer as the while version: 25.', 'نفس ناتج نسخة الـ while: المجموع 25.', null, '25', { j: 9 }); }
    const [i, ctl] = useRun(R.S.length, 1600), st = R.S[i];
    return html`<${Frame} S=${R.S} i=${i} ctl=${ctl} ar=${ar}><${Tabs} list=${['while', 'do…while', 'do…while sum']} i=${k} set=${j => { setK(j); ctl.reset(); }} label="Loop" />
      ${k === 2 && html`<div className="cpv5-tape" aria-label="Values typed by the user">${L.map((x, j) => html`<i key=${j} className=${j === st.j ? 'cpv5-on' : j < st.j ? 'cpv5-off' : ''}>${x}</i>`)}</div>`}
      <${Vars} st=${st} /><${Code} lines=${WD[k]} on=${st.at} /><${Screen} out=${st.out} /></${Frame}>`;
  }

  /* ── section 11: break, continue, and continue in a while loop ── */
  function BreakContinue({ ar }) {
    const [k, setK] = useState(0), [m, setM] = useState(5), R = recorder({ count: null }), mk = {}, snap = () => Object.assign({}, mk);
    const w = k === 2, word = k ? 'continue' : 'break', put = (x, last) => { mk[x] = 'did'; R.step(w ? [1, 2, 4, 5] : [0, 1, 2, 4], `count = ${x}: the if is false, so ${x} is printed.`, `العداد ${x}: الـ if طلعت false، فالرقم اتطبع.`, { count: x }, x + ' ', { mk: snap(), x }); };
    let x = 1; for (; x < m; x++) put(x);
    mk[m] = 'no';
    if (k === 0) { R.step([2, 3], `count = ${m}: <b>break</b> leaves the whole loop, before the cout.`, `العداد ${m}: الـ <b>break</b> خرجت من الـ loop كلها قبل الطباعة.`, { count: m }, null, { mk: snap(), x: m }); for (let y = m + 1; y <= 10; y++) mk[y] = 'off'; R.step([5], `The program goes on after the loop. count is still <b>${m}</b>: ++count did not run.`, `البرنامج كمل بعد الـ loop. العداد لسه <b>${m}</b> لأن الزيادة ماتنفذتش.`, null, null, { mk: snap() }); }
    if (k === 1) { R.step([1, 2, 3], `count = ${m}: <b>continue</b> skips the cout, then goes to <b>++count</b>.`, `العداد ${m}: الـ <b>continue</b> نطت الطباعة، وراحت على الزيادة ${c('++count')}.`, { count: m }, null, { mk: snap(), x: m }); for (x = m + 1; x <= 10; x++) put(x); R.step([5], `Only ${m} is missing. The loop still made all its 10 passes.`, `الناقص ${m} بس. والـ loop عملت الـ 10 لفات كلهم.`, { count: 11 }, null, { mk: snap() }); }
    if (w) { for (let j = 0; j < 3; j++) R.step([1, 2, 3], j ? `Test again: count is <b>still ${m}</b>, and continue runs again.` : `count = ${m}: continue jumps <b>straight to the test</b>. The line count++ is skipped too.`, j ? `الشرط تاني: العداد <b>لسه ${m}</b>، والـ continue اتنفذت تاني.` : `العداد ${m}: الـ continue راحت <b>للشرط على طول</b>، والزيادة اتنطت هي كمان.`, { count: m }, null, { mk: snap(), x: m }); for (let y = m + 1; y <= 10; y++) mk[y] = 'off'; R.step([5], 'The loop <b>never ends</b> ‡. The cure: update <b>before</b> the continue.', 'الـ loop <b>مش هتقف</b> ‡. الحل: الزيادة تتكتب <b>قبل</b> الـ continue.', null, null, { mk: snap() }); }
    const [i, ctl] = useRun(R.S.length, 1200), st = R.S[i], q = `  if (count == ${m})`;
    return html`<${Frame} S=${R.S} i=${i} ctl=${ctl} ar=${ar}><${Tabs} list=${['break', 'continue', 'continue in while']} i=${k} set=${j => { setK(j); ctl.reset(); }} label="Statement" />
      <div className="cpv1-nums"><${Num} l="if count ==" v=${m} min=${1} max=${10} set=${v => { setM(v); ctl.reset(); }} /></div>
      <${Code} lines=${w ? ['int count = 1;', 'while (count <= 10) {', q, '    continue;', '  cout << count << " ";', '  count++;', '}'] : ['for (count = 1; count <= 10;', '     ++count) {', q, `    ${word};`, '  cout << count << " ";', '}']} on=${st.at} bad=${w && i === R.S.length - 1 ? [5] : []} />
      <div className="cpv5-gap"></div><${Vars} st=${st} /><div className="cpv5-tape" style=${{ gap: '2px' }} aria-label="The numbers 1 to 10">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(v => html`<i key=${v} className=${cx(st.mk[v] && 'cpv5-' + st.mk[v], st.x === v && 'cpv5-on')}>${v}</i>`)}</div><${Line} out=${st.out} /></${Frame}>`;
  }

  /* ── section 12: find and fix the five errors ── */
  const FX = [['float total, price;', 'float total = 0, price;', 'total has no starting value, so it holds <b>garbage</b>.', 'الـ total ملهاش قيمة ابتدائية، فجواها <b>garbage</b>.'], ['int count = 0;'], ['do {'], ['  cout << "Enter a price: ";'], ['  cin << price;', '  cin >> price;', 'The input operator is <b>&gt;&gt;</b>.', `علامة الإدخال هي ${b('>>')}.`], ['  total = total + price;'],
    ['  count = count - 1;', '  count = count + 1;', 'The counter moved <b>away</b> from 20.', 'العداد كان <b>بيبعد</b> عن 20.'], ['} while (count < 20)', '} while (count < 20);', 'do…while needs a <b>semicolon</b> at the end.', 'الـ do…while لازم آخرها <b>semicolon</b>.'], ['cout << "Average = "'], ['     << total * count;', '     << total / count;', 'An average is a <b>division</b>.', 'المتوسط <b>قسمة</b> مش ضرب.']];
  function FixLoop({ ar }) {
    const [got, setGot] = useState([]), [last, setLast] = useState(-1), all = FX.map((x, j) => j).filter(j => FX[j][1]), n = got.filter(j => FX[j][1]).length, L = FX[last];
    const cap = last < 0 ? ['This program should read 20 prices and print their average. It has <b>five</b> errors: tap them.', 'البرنامج المفروض يقرا 20 سعر ويطبع المتوسط. فيه <b>5</b> غلطات: اضغط عليهم.'] : L && L[1] ? [L[2] + (n === 5 ? ' All five are fixed. With the prices 1 to 20 it prints 10.5.' : ''), L[3] + (n === 5 ? ' كده الخمسة اتصلحوا. مع الأسعار من 1 لـ 20 بيطبع 10.5.' : '')] : ['This line is fine.', 'السطر ده سليم.'];
    return html`<figure className="fig"><div className="fig-stage"><div className="cpv5-w" dir="ltr"><div className="cpv5-fix">${FX.map((x, j) => html`<button key=${j} className=${got.includes(j) ? (x[1] ? 'cpv5-ok' : 'cpv5-fine') : ''} aria-label=${'Line ' + (j + 1) + ': ' + x[0]} onClick=${() => { if (!got.includes(j)) setGot(got.concat(j)); setLast(j); }}>${got.includes(j) && x[1] ? x[1] : x[0]}</button>`)}</div></div></div>
      <${Cap} en=${cap[0]} ar=${cap[1]} showAr=${ar} /><div className="fig-bar"><span className="cpv1-n">${n} / 5 fixed</span><span className="grow"></span><button className="fig-btn" onClick=${() => { setGot(all); setLast(9); }}>Show all</button><button className="fig-btn" onClick=${() => { setGot([]); setLast(-1); }}>↻ Reset</button></div></figure>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'cp-forsteps': ForSteps, 'cp-sums': Sums, 'cp-timetables': TimeTables, 'cp-shapes': Shapes, 'cp-factorial': Factorial, 'cp-tobinary': Binary, 'cp-inputloops': InputLoops, 'cp-whiledo': WhileDo, 'cp-breakcontinue': BreakContinue, 'cp-fixloop': FixLoop });
})();

/* ── part L6 ── */
/* ── part L6 ── */
// Computer Programming visuals, Lecture 6 (one-dimensional arrays): index / value / order, "fourth element" against "array element 4", initializer lists, the loop limits,
// loops that fill an array, index inside index, the reversed copy, addresses and sizeof, expressions in the list, sum and maximum with its index.
// Uses the shared kit window.CPFLOW of figs-1.js. Own classes: cpv6-... Every program was compiled and run with g++.
(function () {
  const { useState } = React;
  const { html, Cap } = window.FIGKIT;
  const { useRun, RunBar, recorder, Vars, Num, Tabs, Code } = window.CPFLOW;
  const CSS = `
.cpv6-ar{ display:grid; gap:5px 2px; direction:ltr; margin:0 auto 7px; max-width:430px; }
.cpv6-ar > *{ display:grid; justify-items:stretch; min-width:0; padding:0; border:0; background:none; color:var(--ink); text-align:center; font:inherit; }
.cpv6-ar b{ display:block; font:700 .78rem/30px var(--mono); height:32px; border:1.5px solid var(--line); border-radius:5px; background:var(--paper); overflow:hidden; white-space:nowrap; transition:background .3s, border-color .3s; }
.cpv6-ar i{ font:600 .75rem/1.35 var(--mono); color:var(--graphite); }
.cpv6-ar em{ font:700 .75rem/1.35 var(--body); color:var(--graphite); }
.cpv6-ar button{ cursor:pointer; }
.cpv6-ar .cpv6-on b{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 24%, var(--paper)); } .cpv6-ar .cpv6-on i, .cpv6-ar .cpv6-on em{ color:var(--fig-k); font-weight:800; }
.cpv6-ar .cpv6-dim b{ border-style:dashed; color:var(--graphite); }
.cpv6-ar .cpv6-bad b{ border:2px dashed var(--pen); background:color-mix(in srgb, var(--pen) 12%, var(--paper)); line-height:28px; } .cpv6-ar .cpv6-bad i{ color:var(--pen); font-weight:800; }
.cpv6-lab{ margin:0 0 3px; font:700 .82rem/1.3 var(--mono); color:var(--ink); direction:ltr; text-align:left; } .cpv6-lab span{ font:600 .78rem/1.3 var(--body); color:var(--graphite); }
.cpv6-kv{ display:grid; grid-template-columns:auto minmax(0,1fr); gap:3px 10px; border:1.5px solid var(--line); border-radius:9px; padding:8px 10px; margin:4px 0 0; font:500 .84rem/1.4 var(--body); direction:ltr; text-align:left; } .cpv6-kv b{ color:var(--fig-k); }
.cpv6-ch{ display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:5px; margin:0 0 8px; direction:ltr; } .cpv6-ch.cpv6-c3{ grid-template-columns:repeat(3, minmax(0,1fr)); }
.cpv6-ch button{ font:700 .75rem/1.2 var(--mono); font-variant-ligatures:none; min-height:33px; padding:3px 2px; border-radius:7px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; min-width:0; }
.cpv6-ch button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.cpv6-out{ border:1.5px solid var(--graphite); border-radius:7px; background:var(--paper-2); padding:5px 9px; margin:7px 0 0; font:600 .82rem/1.45 var(--mono); min-height:30px; direction:ltr; text-align:left; overflow-wrap:anywhere; } .cpv6-out small{ font:700 .75rem/1.2 var(--body); color:var(--graphite); margin-right:6px; }
.cpv6-ex{ display:grid; gap:4px; direction:ltr; margin:2px 0 0; min-height:146px; align-content:start; } .cpv6-ex div{ font:700 .84rem/1.2 var(--mono); padding:6px 9px; border:1.5px solid var(--line); border-radius:7px; background:var(--paper); } .cpv6-ex div.cpv6-now{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 18%, var(--paper)); } .cpv6-ex u{ text-decoration-thickness:2px; text-underline-offset:3px; text-decoration-color:var(--fig-k); }
.cpv6-mem{ display:grid; grid-template-columns:52px minmax(0,1fr) minmax(0,1.5fr); direction:ltr; border:1.5px solid var(--line); border-radius:8px; overflow:hidden; margin:0 0 7px; } .cpv6-mem span{ font:600 .8rem/1.2 var(--mono); padding:4px 6px; border-top:1px solid var(--line); text-align:center; } .cpv6-mem span.cpv6-h{ font:700 .76rem/1.2 var(--body); color:var(--graphite); border-top:0; } .cpv6-mem span.cpv6-on{ background:color-mix(in srgb, var(--fig-k) 26%, var(--paper)); font-weight:800; }
@media (prefers-reduced-motion: reduce){ .cpv6-ar b{ transition:none; } }
`;
  if (!document.getElementById('cpv6-css')) { const s = document.createElement('style'); s.id = 'cpv6-css'; s.textContent = CSS; document.head.appendChild(s); }
  const cx = (...a) => a.filter(Boolean).join(' '), L = x => `<bdi dir="ltr">${x}</bdi>`;
  // a row of memory boxes: v = values (null shows ?), on = highlighted, bad = outside the array, dim = filled with 0 by the compiler, top = label above, tap = click
  const Cells = ({ v, cols, on = [], bad = [], dim = [], top, tap, from = 0 }) => html`<div className="cpv6-ar" style=${{ gridTemplateColumns: `repeat(${cols || v.length}, minmax(0,1fr))` }}>${v.map((x, j) => { const c = cx(on.includes(j) && 'cpv6-on', bad.includes(j) && 'cpv6-bad', dim.includes(j) && 'cpv6-dim'), k = html`<${React.Fragment}>${top && html`<em>${top[j]}</em>`}<b>${x == null ? '?' : x}</b><i>[${j + from}]</i></${React.Fragment}>`; return tap ? html`<button key=${j} className=${c} aria-pressed=${String(on.includes(j))} aria-label=${'element ' + j} onClick=${() => tap(j)}>${k}</button>` : html`<div key=${j} className=${c}>${k}</div>`; })}</div>`;
  const Out = ({ s }) => html`<div className="cpv6-out"><small>Screen</small>${s || ' '}</div>`;
  const Fr = ({ children, cap, bar }) => html`<figure className="fig"><div className="fig-stage"><div className="cpv1-w" dir="ltr">${children}</div></div>${cap}${bar}</figure>`;
  const ORD = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth', 'eleventh', 'twelfth'];

  /* ── section 1: the lecture figure, array c of 12 ── */
  const AC = [-45, 6, 0, 72, 1543, -89, 0, 62, -3, 1, 6453, 78];
  function Index({ ar }) {
    const [k, setK] = useState(4), edge = k === 0 ? ['This is the <b>zeroth element</b>: no elements before it.', 'ده الـ <b>zeroth element</b>: مفيش عناصر قبله.'] : k === 11 ? ['The highest subscript is 12 - 1 = <b>11</b>. There is no c[12].', `أعلى subscript هو ${L('12 - 1')} يعني <b>11</b>. مفيش ${L('c[12]')}.`] : [`There ${k === 1 ? 'is' : 'are'} <b>${k}</b> element${k === 1 ? '' : 's'} before it, so its index is <b>${k}</b>. Do not mix the index with the value.`, `قبله <b>${k}</b> من العناصر، فالـ index بتاعه <b>${k}</b>. متخلطش بين المكان والقيمة.`];
    return html`<${Fr} cap=${html`<${Cap} en=${edge[0]} ar=${edge[1]} showAr=${ar} />`}>
      <p className="cpv6-lab">int c[12] <span>tap a box</span></p>
      <${Cells} v=${AC} cols=${6} on=${[k]} tap=${setK} />
      <div className="cpv6-kv"><span>Name</span><b>c[${k}]</b><span>Index (where)</span><b>${k}</b><span>Value (what)</span><b>${AC[k]}</b><span>In order</span><b>the ${ORD[k]} element</b></div></${Fr}>`;
  }

  /* ── section 2: "the n-th element" and "array element n" on the slide's arr ── */
  const AR5 = [78, 91, 202, 7, 19];
  function Nth({ ar }) {
    const [n, setN] = useState(4), over = n === 5;
    return html`<${Fr} cap=${html`<${Cap} en=${over ? 'The fifth element is the last one, arr[4]. But array element 5 would be arr[5], which is <b>outside</b> an array of size 5.' : `An order word (${ORD[n - 1]}): <b>subtract 1</b>. A number after "array element": <b>use it as it is</b>.`}
      ar=${over ? `العنصر الخامس هو الأخير، ومكانه 4. لكن array element 5 يبقى مكانه 5، وده <b>بره</b> array حجمها 5.` : 'كلمة الترتيب <b>اطرح منها واحد</b>. لكن الرقم اللي بعد كلمة array element <b>خده زي ما هو</b>.'} showAr=${ar} />`}>
      <div className="cpv1-nums"><${Num} l="n" v=${n} set=${setN} min=${1} max=${5} /></div>
      <p className="cpv6-lab">"the ${ORD[n - 1]} element" = arr[${n - 1}]</p>
      <${Cells} v=${AR5} top=${['1st', '2nd', '3rd', '4th', '5th']} on=${[n - 1]} />
      <p className="cpv6-lab">"array element ${n}" = arr[${n}]</p>
      <${Cells} v=${over ? AR5.concat(null) : AR5} on=${over ? [] : [n]} bad=${over ? [5] : []} /></${Fr}>`;
  }

  /* ── section 4: what each declaration leaves in memory ── */
  const DC = [
    { c: '[4] = {3, 5, 7, 9}', v: [3, 5, 7, 9], en: 'Four values for four elements: every element gets its own.', ar: 'أربع قيم لأربع عناصر: كل عنصر خد قيمته.' },
    { c: '[4] = {3, 5}', v: [3, 5, 0, 0], d: [2, 3], en: 'Fewer values than elements: the remaining ones become <b>0</b>.', ar: 'القيم أقل من العناصر: الباقي بيبقى <b>أصفار</b>.' },
    { c: '[4] = {1}', v: [1, 0, 0, 0], d: [1, 2, 3], en: 'Only the first element is 1. The rest are <b>0</b>, not 1.', ar: 'أول عنصر بس هو اللي بـ 1. الباقي <b>أصفار</b> مش وحايد.' },
    { c: '[4] = {}', v: [0, 0, 0, 0], d: [0, 1, 2, 3], en: 'Empty braces: all zeros. <code>{0}</code> gives the same result.', ar: 'أقواس فاضية: كله أصفار. وكتابة <code>{0}</code> بتدّي نفس النتيجة.' },
    { c: '[] = {3, 5, 7}', v: [3, 5, 7], en: 'No size: the compiler counts the values and makes <b>3</b> elements.', ar: 'من غير حجم: الـ compiler بيعد القيم ويعمل <b>3</b> عناصر.' },
    { c: '[2] = {3, 5, 7}', bad: 1, en: '<b>Compilation error:</b> three initializers for two elements.', ar: 'ده <b>compilation error</b>: تلات قيم ومكانين بس.' },
    { c: '[4]', v: [null, null, null, null], d: [0, 1, 2, 3], en: 'Inside main and with no list: <b>garbage values</b> ‡. Fill it before you read it.', ar: 'جوّه الـ main ومن غير قيم: <b>garbage values</b> ‡. املاها قبل ما تقرا منها.' },
    { c: '[]', bad: 1, en: '<b>Compilation error</b> ‡: no size and no list, so nothing to count.', ar: 'ده <b>compilation error</b> ‡: مفيش حجم ومفيش قيم تتعد.' }];
  function Init({ ar }) {
    const [k, setK] = useState(1), d = DC[k];
    return html`<${Fr} cap=${html`<${Cap} en=${d.en} ar=${d.ar} showAr=${ar} />`}>
      <div className="cpv6-ch">${DC.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${x.c}</button>`)}</div>
      <${Code} lines=${['int a' + d.c + ';']} on=${d.bad ? [] : [0]} bad=${d.bad ? [0] : []} /><div style=${{ height: '9px' }}></div>
      <div style=${{ minHeight: '58px' }}>${d.bad ? html`<${Out} s="does not compile" />` : html`<${Cells} v=${d.v} dim=${d.d || []} on=${d.v.map((x, j) => j).filter(j => !(d.d || []).includes(j))} />`}</div></${Fr}>`;
  }

  /* ── section 5: the limits of the loop ── */
  const TR = [10, 0, 20, 0, 30];
  const LT = [['i = 0; i < 5', 0, 0], ['i = 0; i <= 5', 0, 1], ['i = 1; i < 5', 1, 0]];
  function Loop({ ar }) {
    const [k, setK] = useState(0), [, from, eq] = LT[k], op = eq ? '<=' : '<', E = eq ? '&lt;=' : '&lt;', R = recorder({ i: null });
    R.step([0, 1], 'Five elements: the valid indexes are 0 to 4.', 'خمس عناصر: الأماكن الصح من 0 لـ 4.', null, null, { c: -1 });
    let i = from; for (; eq ? i <= 5 : i < 5; i++) {
      if (i < 5) R.step([2, 3], `i = ${i}: is ${i} ${E} 5? <b>True</b>. Print arr[${i}], which is ${TR[i]}.`, `المكان ${i}: الشرط <b>true</b>، فاطبع القيمة ${TR[i]}.`, { i }, String(TR[i]), { c: i });
      else R.step([2, 3], 'i = 5: is 5 &lt;= 5? <b>True</b>! It reads arr[5], <b>outside</b> the array: an unknown value ‡.', 'المكان 5: الشرط <b>true</b>! بيقرا من <b>بره</b> الـ array، والقيمة مش معروفة ‡.', { i }, '?', { c: 5 });
    }
    const end = k === 0 ? ['Exactly five prints.', 'خمس طبعات بالظبط.'] : k === 1 ? ['Six rounds for five elements: use &lt;.', 'ست لفات لخمس عناصر: استخدم علامة أصغر من بس.'] : ['Only four prints: arr[0] was <b>skipped</b>. Start at 0.', 'أربع طبعات بس: أول عنصر <b>اتساب</b>. ابدأ من 0.'];
    R.step([2], `i = ${i}: the condition is <b>false</b>, so the loop stops. ${end[0]}`, `المكان ${i}: الشرط <b>false</b>، فالـ loop وقفت. ${end[1]}`, { i }, null, { c: -1 });
    const [s, ctl] = useRun(R.S.length, 1500), st = R.S[s];
    return html`<${Fr} cap=${html`<${Cap} en=${st.en} ar=${st.ar} showAr=${ar} />`} bar=${html`<${RunBar} n=${R.S.length} i=${s} ctl=${ctl} />`}>
      <${Tabs} list=${LT.map(x => x[0])} i=${k} set=${j => { setK(j); ctl.reset(); }} label="Loop limits" />
      <${Vars} st=${st} /><${Cells} v=${eq ? TR.concat(null) : TR} on=${[st.c]} bad=${eq ? [5] : []} />
      <${Code} lines=${['int arr[5] =', '  {10, 0, 20, 0, 30};', `for (int i = ${from}; i ${op} 5; i++)`, '  cout << arr[i] << "\\n";']} on=${st.at} />
      <${Out} s=${st.out.join('  ')} /></${Fr}>`;
  }

  /* ── sections 6 and 7: three loops that fill an array ── */
  const FL = [
    { t: 'i + 100', v: 'i', n: 10, at: i => i, val: i => i + 100, code: ['int n[10];', 'for (int i = 0; i < 10; i++)', '  n[i] = i + 100;'], z: null, a: 'n' },
    { t: '2 + 2 * i', v: 'i', n: 10, at: i => i, val: i => 2 + 2 * i, code: ['const int arraySize = 10;', 'int s[arraySize];', 'for (int i = 0;', '     i < arraySize; ++i)', '  s[i] = 2 + 2 * i;'], z: null, a: 's' },
    { t: '[2 * h + 1]', v: 'h', n: 5, at: i => 2 * i + 1, val: i => i + 2, code: ['int list[10] = {0};', 'for (h = 0; h < 5; h++)', '  list[2 * h + 1] = h + 2;'], z: 0, a: 'list' }];
  function Fill({ ar }) {
    const [k, setK] = useState(0), F = FL[k], last = F.code.length - 1, R = recorder({ [F.v]: null }); let v = Array(10).fill(F.z);
    R.step(k === 1 ? [0, 1] : [0], k === 2 ? '<code>{0}</code> makes all ten elements 0.' : 'Ten elements, no values yet: garbage ‡.', k === 2 ? 'كتابة <code>{0}</code> بتخلي العشر عناصر أصفار.' : 'عشر عناصر لسه من غير قيم: garbage ‡.', null, null, { a: v, c: -1 });
    for (let i = 0; i < F.n; i++) { const p = F.at(i), x = F.val(i); v = v.slice(); v[p] = x; R.step([last], k === 2 ? `h = ${i}: index 2 * ${i} + 1 = <b>${p}</b>, value ${i} + 2 = <b>${x}</b>.` : `i = ${i}: ${F.a}[${p}] = ${k ? `2 + 2 * ${i}` : `${i} + 100`} = <b>${x}</b>.`, k === 2 ? `اللفة دي قيمة h فيها ${i}: المكان <b>${p}</b> والقيمة <b>${x}</b>.` : `اللفة دي قيمة i فيها ${i}: المكان ${p} خد القيمة <b>${x}</b>.`, { [F.v]: i }, null, { a: v, c: p }); }
    R.step([], k === 2 ? 'Only the <b>odd</b> places were filled. Printing with no spaces gives <b>0203040506</b>.' : `All ten are filled, ${v[0]} to ${v[9]}. A second loop prints them.`, k === 2 ? `اتملت الأماكن <b>الفردية</b> بس. والطباعة من غير مسافات بتطلع <b>${L('0203040506')}</b>.` : `العشرة اتملوا من ${v[0]} لـ ${v[9]}. وفيه loop تانية بتطبعهم.`, null, null, { a: v, c: -1 });
    const [s, ctl] = useRun(R.S.length, 1400), st = R.S[s];
    return html`<${Fr} cap=${html`<${Cap} en=${st.en} ar=${st.ar} showAr=${ar} />`} bar=${html`<${RunBar} n=${R.S.length} i=${s} ctl=${ctl} />`}>
      <${Tabs} list=${FL.map(x => x.t)} i=${k} set=${j => { setK(j); ctl.reset(); }} label="Program" />
      <${Vars} st=${st} /><${Cells} v=${st.a} on=${[st.c]} /><${Code} lines=${F.code} on=${st.at} /></${Fr}>`;
  }

  /* ── section 7, exercise 2: index inside index ── */
  const NL = [2, 1, 2, 1, 1, 2, 3, 2, 1, 2], U = x => `<u>${x}</u>`;
  const NE = [
    { t: '(1)', s: [['list[2]', 2, 'Go to place 2. The value there is 2.', 'روح للمكان 2. القيمة اللي فيه 2.'], ['2', -1, 'Prints <b>2</b>.', 'هيطبع <b>2</b>.']] },
    { t: '(2)', s: [['list[' + U('list[2]') + ']', 2, 'Inside first: list[2] is 2.', 'اللي جوّه الأول: القيمة 2.'], ['list[2]', 2, 'Now that 2 is the index: list[2] again.', 'دلوقتي الـ 2 دي بقت index: نفس المكان تاني.'], ['2', -1, 'Prints <b>2</b>.', 'هيطبع <b>2</b>.']] },
    { t: '(3)', s: [['list[' + U('list[2]') + ' + list[3]]', 2, 'Inside first: list[2] is 2.', 'اللي جوّه الأول: القيمة 2.'], ['list[2 + ' + U('list[3]') + ']', 3, 'Then list[3] is 1.', 'وبعدها المكان 3 فيه 1.'], ['list[' + U('2 + 1') + ']', -1, 'Add the two <b>values</b>: 3.', 'اجمع <b>القيمتين</b>: 3.'], ['list[3]', 3, 'Go to place 3. The value there is 1.', 'روح للمكان 3. القيمة اللي فيه 1.'], ['1', -1, 'Prints <b>1</b>, not 3: 3 was only the index.', 'هيطبع <b>1</b> مش 3، لأن الـ 3 كانت index بس.']] },
    { t: '(4)', s: [['list[list[' + U('list[2]') + ']]', 2, 'The deepest one first: list[2] is 2.', 'أعمق واحدة الأول: القيمة 2.'], ['list[' + U('list[2]') + ']', 2, 'Again list[2] is 2.', 'تاني نفس المكان: القيمة 2.'], ['list[2]', 2, 'And once more.', 'ومرة كمان.'], ['2', -1, 'Prints <b>2</b>. All four together: <b>2212</b>.', `هيطبع <b>2</b>. والأربعة ورا بعض: <b>${L('2212')}</b>.`]] }];
  function Nested({ ar }) {
    const [k, setK] = useState(2), S = NE[k].s, [i, ctl] = useRun(S.length, 2200), s = S[i];
    return html`<${Fr} cap=${html`<${Cap} en=${s[2]} ar=${s[3]} showAr=${ar} />`} bar=${html`<${RunBar} n=${S.length} i=${i} ctl=${ctl} />`}>
      <${Tabs} list=${NE.map(x => x.t)} i=${k} set=${j => { setK(j); ctl.reset(); }} label="Expression" />
      <p className="cpv6-lab">int list[10]</p><${Cells} v=${NL} on=${[s[1]]} />
      <div className="cpv6-ex">${S.slice(0, i + 1).map((x, j) => html`<div key=${j} className=${j === i ? 'cpv6-now' : ''} dangerouslySetInnerHTML=${{ __html: (j ? '= ' : '') + x[0] }}></div>`)}</div></${Fr}>`;
  }

  /* ── section 7, exercise 3: the reversed copy ── */
  const RL = [2, 1, 2, 4, 1, 2, 0, 2, 1, 2];
  function Mirror({ ar }) {
    const R = recorder({ h: null, '9 - h': null }); let v = Array(10).fill(null);
    for (let h = 0; h < 10; h++) { v = v.slice(); v[h] = RL[9 - h]; R.step([3], `line[${h}] = list[9 - ${h}] = list[${9 - h}] = <b>${v[h]}</b>.`, `المكان ${h} في الجديدة خد من المكان ${9 - h} في القديمة: القيمة <b>${v[h]}</b>.`, { h, '9 - h': 9 - h }, null, { a: v }); }
    R.step([], 'The copy is reversed: <b>2120214212</b>. The opposite index is always <b>size - 1 - h</b>.', `النسخة طلعت معكوسة: <b>${L('2120214212')}</b>. والمكان المقابل دايمًا <b>${L('size - 1 - h')}</b>.`, null, null, { a: v, end: 1 });
    const [i, ctl] = useRun(R.S.length, 1400), st = R.S[i], h = st.end ? -1 : st.vars.h;
    return html`<${Fr} cap=${html`<${Cap} en=${st.en} ar=${st.ar} showAr=${ar} />`} bar=${html`<${RunBar} n=${R.S.length} i=${i} ctl=${ctl} />`}>
      <${Vars} st=${st} /><p className="cpv6-lab">list</p><${Cells} v=${RL} on=${st.end ? [] : [9 - h]} /><p className="cpv6-lab">line</p><${Cells} v=${st.a} on=${[h]} />
      <${Code} lines=${['int list[10] = {2, 1, 2, ...};', 'int line[10];', 'for (int h = 0; h < 10; h++)', '  line[h] = list[9 - h];']} on=${st.at} /></${Fr}>`;
  }

  /* ── section 8: value, address, sizeof (the slide's run) ── */
  const MV = [1, 44, 63, -66, 8, 79], MA = ['0x9ffde0', '0x9ffde4', '0x9ffde8', '0x9ffdec', '0x9ffdf0', '0x9ffdf4'], ALL = [0, 1, 2, 3, 4, 5];
  const MQ = [
    ['a[2]', '63', [2], [], 'Name and index: the <b>value</b> of the element.', 'الاسم ومعاه index: دي <b>قيمة</b> العنصر.'],
    ['&a[2]', '0x9ffde8', [], [2], '&amp; is the address operator: <b>where</b> a[2] is stored.', 'علامة <code>&amp;</code> هي الـ address operator: <b>مكان</b> العنصر في الـ memory.'],
    ['a', '0x9ffde0', [], [0], 'The name alone is the <b>address of the first element</b>.', 'الاسم لوحده هو <b>عنوان أول عنصر</b>.'],
    ['&a[0]', '0x9ffde0', [], [0], 'The same address as the name <b>a</b>.', 'نفس العنوان بتاع اسم الـ array لوحده.'],
    ['a[0]', '1', [0], [], 'A value, not an address: the first element holds 1.', 'دي قيمة مش عنوان: أول عنصر جواه 1.'],
    ['sizeof a', '24', ALL, [], 'The whole array in bytes: 6 elements × 4.', 'الـ array كلها بالـ bytes: ستة عناصر في 4.'],
    ['sizeof a[0]', '4', [0], [], 'One int: 4 bytes. So the addresses grow by <b>4</b>.', 'عنصر واحد int بياخد 4 bytes، عشان كده العناوين بتزيد <b>4</b>.'],
    ['a[0] + a[1]', '45', [0, 1], [], 'Elements work like ordinary variables: 1 + 44.', 'العناصر زي أي متغيرات: اجمع 1 و 44.'],
    ['size / one', '6', ALL, [], '<code>sizeof(a) / sizeof(a[0])</code> = 24 / 4 = <b>6</b> elements.', `اقسم حجم الكل على حجم عنصر واحد: ${L('24 / 4')} يعني <b>6</b> عناصر.`]];
  function Addr({ ar }) {
    const [k, setK] = useState(2), q = MQ[k];
    return html`<${Fr} cap=${html`<${Cap} en=${q[4]} ar=${q[5]} showAr=${ar} />`}>
      <div className="cpv6-mem"><span className="cpv6-h">Name</span><span className="cpv6-h">Value</span><span className="cpv6-h">Address</span>${MV.map((v, j) => html`<${React.Fragment} key=${j}><span>a[${j}]</span><span className=${q[2].includes(j) ? 'cpv6-on' : ''}>${v}</span><span className=${q[3].includes(j) ? 'cpv6-on' : ''}>${MA[j]}</span></${React.Fragment}>`)}</div>
      <div className="cpv6-ch cpv6-c3">${MQ.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${x[0]}</button>`)}</div>
      <div className="cpv6-out"><small>Result</small>${q[1]}</div></${Fr}>`;
  }

  /* ── section 9: expressions in the list, n changes on the way ── */
  function Exprs({ ar }) {
    const R = recorder({ n: 6.5 }), E = [['2*3', 6, 6.5], ['1+4', 5, 6.5], ['5%4', 1, 6.5], ['3*n', 19.5, 6.5], ['n++', 6.5, 7.5], ['n--', 7.5, 6.5], ['n+=2', 8.5, 8.5]];
    const why = [['2 * 3 = 6.', 'حاصل الضرب 6.'], ['1 + 4 = 5.', 'حاصل الجمع 5.'], ['The remainder of 5 / 4 is 1.', 'باقي قسمة 5 على 4 هو 1.'], ['3 * 6.5 = 19.5. n did not change.', 'الناتج 19.5، و n زي ما هي.'], ['n++ gives the <b>old</b> value 6.5, then n becomes 7.5.', 'العلامة بعد n: خد القيمة <b>القديمة</b> 6.5، وبعدها n بقت 7.5.'], ['n-- gives the <b>old</b> value 7.5, then n becomes 6.5.', 'خد القيمة <b>القديمة</b> 7.5، وبعدها n رجعت 6.5.'], ['n += 2 gives the <b>new</b> value: 8.5.', 'الجمع مع يساوي بيدّي القيمة <b>الجديدة</b>: 8.5.']];
    let v = Array(10).fill(null); R.step(-1, 'Seven expressions for ten elements. n starts at 6.5.', 'سبع expressions لعشر عناصر. قيمة n بتبدأ بـ 6.5.', null, null, { a: v, c: [] });
    E.forEach((e, j) => { v = v.slice(); v[j] = e[1]; R.step(j, why[j][0], why[j][1], e[2] !== R.S[R.S.length - 1].vars.n ? { n: e[2] } : null, null, { a: v, c: [j] }); });
    v = v.slice(); v[7] = v[8] = v[9] = 0; R.step(7, 'No initializer for c[7], c[8], c[9]: they are <b>0</b>.', 'آخر تلات عناصر مالهمش قيم: بقوا <b>أصفار</b>.', null, null, { a: v, c: [7, 8, 9] });
    const [i, ctl] = useRun(R.S.length, 2000), st = R.S[i];
    return html`<${Fr} cap=${html`<${Cap} en=${st.en} ar=${st.ar} showAr=${ar} />`} bar=${html`<${RunBar} n=${R.S.length} i=${i} ctl=${ctl} />`}>
      <${Code} lines=${['float n = 6.5;', 'float c[10] = {2*3, 1+4, 5%4,', '      3*n, n++, n--, n+=2};']} on=${[st.at < 0 ? 0 : st.at < 3 ? 1 : 2]} /><div style=${{ height: '7px' }}></div>
      <${Vars} st=${st} /><${Cells} v=${st.a} cols=${5} top=${E.map(e => e[0]).concat('none', 'none', 'none')} on=${st.c} dim=${[7, 8, 9]} /></${Fr}>`;
  }

  /* ── section 10: sum and average; the maximum and its index, with and without the braces ── */
  const SN = [7, 5, 6, 12, 35, 27], MX = [5, 20, 9, 12, 7];
  const MC = [['double sum = 0;', 'for (int i = 0; i < 6; i++)', '  sum += numbers[i];', 'double average = sum / 6;'],
    ['int max = a[0], pos = 0;', 'for (int i = 1; i < 5; i++) {', '  if (a[i] > max) {', '    max = a[i];', '    pos = i;', '  }', '}', 'cout << max << " " << pos;'],
    ['int max = a[0], pos = 0;', 'for (int i = 1; i < 5; i++) {', '  if (a[i] > max)', '    max = a[i];', '    pos = i;', '}', 'cout << max << " " << pos;']];
  function ArrMax({ ar }) {
    const [k, setK] = useState(1), A = k ? MX : SN, R = recorder(k ? { i: null, max: null, pos: null } : { i: null, sum: null, average: null });
    if (!k) { let s = 0; R.step([0], 'sum starts at 0, <b>before</b> the loop.', 'المجموع بيبدأ بـ 0 <b>قبل</b> الـ loop.', { sum: 0 }, null, { c: -1 });
      A.forEach((x, i) => { const o = s; s += x; R.step([1, 2], `${o} + ${x} = <b>${s}</b>.`, `ضيف ${x} على ${o}: المجموع بقى <b>${s}</b>.`, { i, sum: s }, null, { c: i }); });
      R.step([3], 'One division, <b>after</b> the loop: 92 / 6 = <b>15.3333</b>. double keeps the fraction.', `قسمة واحدة <b>بعد</b> الـ loop:<span class="ltr">92 / 6 = 15.3333</span>`, { average: '15.3333' }, null, { c: -1 });
    } else { let m = A[0], p = 0; const nb = k === 2;
      R.step([0], 'Start from the <b>first element</b>, not from 0.', 'ابدأ من <b>أول عنصر</b> مش من صفر.', { max: m, pos: 0 }, null, { c: 0 });
      for (let i = 1; i < 5; i++) { const x = A[i], t = x > m; R.step([2], `Is ${x} &gt; ${m}? <b>${t ? 'True' : 'False'}</b>.`, `هل ${x} أكبر من ${m}؟ الإجابة <b>${t}</b>.`, { i }, null, { c: i });
        if (t) m = x; if (t || nb) { p = i; R.step(t ? [3, 4] : [4], t ? `max becomes ${m} and pos becomes ${p}.` : `pos = ${i} runs <b>anyway</b>: with no braces it is not part of the if.`, t ? `القيمة بقت ${m} والمكان بقى ${p}.` : `سطر المكان اتنفذ <b>برضه</b> وبقى ${i}: من غير أقواس هو مش تبع الـ if.`, t ? { max: m, pos: p } : { pos: p }, null, { c: i }); } }
      R.step([nb ? 6 : 7], nb ? 'Prints 20 4. The maximum is right, but its index is <b>wrong</b>: 20 is in a[1].' : 'Prints 20 1. The maximum is 20 and it is in a[1].', nb ? 'هيطبع 20 و 4. القيمة صح بس المكان <b>غلط</b>: الـ 20 في المكان 1.' : 'هيطبع 20 و 1. الأكبر 20 ومكانه 1.', null, m + ' ' + p, { c: p }); }
    const [i, ctl] = useRun(R.S.length, 1700), st = R.S[i];
    return html`<${Fr} cap=${html`<${Cap} en=${st.en} ar=${st.ar} showAr=${ar} />`} bar=${html`<${RunBar} n=${R.S.length} i=${i} ctl=${ctl} />`}>
      <${Tabs} list=${['Sum', 'Max + index', 'No { }']} i=${k} set=${j => { setK(j); ctl.reset(); }} label="Program" />
      <${Vars} st=${st} /><${Cells} v=${A} on=${[st.c]} /><${Code} lines=${MC[k]} on=${st.at} />${k > 0 && html`<${Out} s=${st.out.join('')} />`}</${Fr}>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'cp-arrbox': Index, 'cp-arrnth': Nth, 'cp-arrinit': Init, 'cp-arrloop': Loop, 'cp-arrfill': Fill, 'cp-arrnest': Nested, 'cp-arrmirror': Mirror, 'cp-arraddr': Addr, 'cp-arrexpr': Exprs, 'cp-arrmax': ArrMax });
})();

/* ── part L7 ── */
/* ── part L7 ── */
// Computer Programming visuals, Lecture 7 (two-dimensional arrays): the 3D figure, rows / columns / subscripts, the initializer list value by value, the nested loops line by line,
// where endl goes, adding and multiplying matrices, the sums, the diagonal, and loops that leave the array. Every value comes from the lecture's notes; runs were checked with g++.
// Uses the shared kit window.CPFLOW (figs-1.js).
(function () {
  const { useState } = React;
  const { html, Cap } = window.FIGKIT;
  const { useRun, RunBar, recorder, Vars, Screen, Num, Tabs, Code } = window.CPFLOW;
  const CSS = `
.cpv7-w{ max-width:440px; margin:0 auto; color:var(--ink); }
.cpv7-g{ display:grid; gap:3px; margin:0 auto 8px; direction:ltr; }
.cpv7-g > *{ min-width:0; box-sizing:border-box; height:29px; font:600 .86rem/26px var(--mono); text-align:center; padding:0; border-radius:5px; font-variant-ligatures:none; }
.cpv7-g > i{ font:700 .76rem/29px var(--body); color:var(--graphite); }
.cpv7-c{ border:1.5px solid var(--line); background:var(--paper); color:var(--ink); transition:background .25s, border-color .25s; }
button.cpv7-c{ cursor:pointer; } .cpv7-sub .cpv7-c{ font-size:.75rem; letter-spacing:-.03em; }
.cpv7-c.cpv7-band{ background:color-mix(in srgb, var(--fig-k) 13%, var(--paper)); }
.cpv7-c.cpv7-done{ border-color:var(--fig-k); }
.cpv7-c.cpv7-on{ background:var(--fig-s); border-color:var(--fig-s); color:#fff; font-weight:800; }
.cpv7-c.cpv7-out{ border-style:dashed; color:var(--graphite); background:transparent; } .cpv7-c.cpv7-bad{ border:2px solid var(--pen); color:var(--pen); background:color-mix(in srgb, var(--pen) 14%, var(--paper)); font-weight:800; }
.cpv7-g.cpv7-low > *{ height:23px; line-height:20px; }
.cpv7-t{ margin:0 0 3px; font:700 .8rem/1.25 var(--body); color:var(--graphite); text-align:center; }
.cpv7-row{ display:flex; align-items:center; justify-content:center; gap:5px; margin:0 0 6px; direction:ltr; } .cpv7-row > b{ font:800 1rem/1 var(--body); margin-top:14px; } .cpv7-row .cpv7-g{ margin:0; }
.cpv7-three{ display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:8px; margin:0 0 8px; }
.cpv7-big{ margin:4px 0 6px; text-align:center; font:700 1.02rem/1.35 var(--mono); font-variant-ligatures:none; } .cpv7-big b{ color:var(--fig-k); } .cpv7-big small{ display:block; font:600 .8rem/1.35 var(--body); color:var(--graphite); }
.cpv7-tape{ display:flex; gap:4px; justify-content:center; margin:7px 0 9px; } .cpv7-tape i{ font:700 .88rem/26px var(--mono); width:28px; height:28px; border:1.5px solid var(--line); border-radius:6px; text-align:center; background:var(--paper); } .cpv7-tape i.cpv7-past{ opacity:.45; } .cpv7-tape i.cpv7-cur{ background:var(--fig-s); border-color:var(--fig-s); color:#fff; }
.cpv7-gap{ height:8px; }
@media (prefers-reduced-motion: reduce){ .cpv7-c{ transition:none; } }
`;
  if (!document.getElementById('cpv7-css')) { const s = document.createElement('style'); s.id = 'cpv7-css'; s.textContent = CSS; document.head.appendChild(s); }
  // a grid of boxes with the subscripts on its edges. v = rows of values, c(i, j) = state: on | done | band | out | bad
  const Grid = ({ v, c = () => '', heads = true, tap, low, sub, w = 50 }) => { const n = v[0].length; return html`<div className=${'cpv7-g' + (low ? ' cpv7-low' : '') + (sub ? ' cpv7-sub' : '')} style=${{ gridTemplateColumns: (heads ? '20px ' : '') + `repeat(${n}, minmax(0, 1fr))`, maxWidth: n * w + (heads ? 23 : 0) + 'px', width: '100%' }}>
    ${heads && html`<i></i>`}${heads && v[0].map((_, j) => html`<i key=${'h' + j}>${j}</i>`)}
    ${v.map((r, i) => [heads && html`<i key=${'r' + i}>${i}</i>`].concat(r.map((x, j) => { const k = c(i, j), cl = 'cpv7-c' + (k ? ' cpv7-' + k : ''), t = x == null ? '?' : x; return tap ? html`<button key=${i + '-' + j} className=${cl} aria-label=${'row ' + i + ' column ' + j} onClick=${() => tap(i, j)}>${t}</button>` : html`<span key=${i + '-' + j} className=${cl}>${t}</span>`; })))}</div>`; };
  const nth = k => k + 1 + (['st', 'nd', 'rd'][k] || 'th');
  const Fig = ({ st, ar, R, i, ctl, children }) => html`<figure className="fig"><div className="fig-stage"><div className="cpv7-w" dir="ltr">${children}</div></div>
      <${Cap} en=${st.en} ar=${st.ar} showAr=${ar} /><${RunBar} n=${R.S.length} i=${i} ctl=${ctl} /></figure>`;
  const L = s => `<bdi dir="ltr">${s}</bdi>`, C = s => `<code dir="ltr">${s}</code>`;

  /* ── section 0: the 3D figure: three tables, box "231" ── */
  function Box3({ ar }) {
    const [p, setP] = useState([1, 2, 0]), [a, r, c] = p, one = [0, 1, 2];
    return html`<figure className="fig"><div className="fig-stage"><div className="cpv7-w" dir="ltr">
      <div className="cpv7-three">${one.map(k => html`<div key=${k}><p className="cpv7-t">Array ${k + 1}</p><${Grid} heads=${false} v=${one.map(i => one.map(j => `${k + 1}${i + 1}${j + 1}`))} c=${(i, j) => k === a && i === r && j === c ? 'on' : k === a && (i === r || j === c) ? 'band' : ''} tap=${(i, j) => setP([k, i, j])} /></div>`)}</div>
      <p className="cpv7-big">threedim[<b>${a}</b>][<b>${r}</b>][<b>${c}</b>]<small>box ${a + 1}${r + 1}${c + 1} = Array ${a + 1}, Row ${r + 1}, Column ${c + 1}</small></p></div></div>
      <${Cap} en=${'Tap a box. The figure counts from <b>1</b>, C++ counts from <b>0</b>, so take 1 from each number. 3 × 3 × 3 = <b>27</b> elements.'} ar=${'اضغط على أي خانة. الرسمة بتعد من <b>1</b> والكود من <b>0</b>، فنقّص واحد من كل رقم. عدد العناصر <b>27</b>:<span class="ltr">3 × 3 × 3 = 27</span>'} showAr=${ar} /></figure>`;
  }

  /* ── sections 1 and 2: choose the size, tap an element ── */
  function Index({ ar }) {
    const [m, setM] = useState(3), [n, setN] = useState(4), [p, setP] = useState([2, 1]), r = Math.min(p[0], m - 1), c = Math.min(p[1], n - 1);
    return html`<figure className="fig"><div className="fig-stage"><div className="cpv7-w" dir="ltr">
      <div className="cpv1-nums"><${Num} l="rows" v=${m} set=${setM} min=${1} max=${4} /><${Num} l="columns" v=${n} set=${setN} min=${1} max=${4} /></div>
      <p className="cpv7-big">int a[<b>${m}</b>][<b>${n}</b>];<small>${m} × ${n} = ${m * n} elements, ${m * n} × 4 = ${m * n * 4} bytes ‡</small></p>
      <${Grid} sub=${true} w=${62} v=${Array.from({ length: m }, (_, i) => Array.from({ length: n }, (_, j) => `[${i}][${j}]`))} c=${(i, j) => i === r && j === c ? 'on' : i === r || j === c ? 'band' : ''} tap=${(i, j) => setP([i, j])} />
      <p className="cpv7-big">a[<b>${r}</b>][<b>${c}</b>]<small>row subscript ${r}, column subscript ${c}</small></p></div></div>
      <${Cap} en=${`The <b>${nth(c)}</b> element of the <b>${nth(r)}</b> row. The first element is always a[0][0]; the last one here is <b>a[${m - 1}][${n - 1}]</b>.`} ar=${`الصف رقم ${L(r)} والعمود رقم ${L(c)}. أول عنصر دايمًا ${C('a[0][0]')}، وآخر عنصر هنا ${C(`a[${m - 1}][${n - 1}]`)}.`} showAr=${ar} /></figure>`;
  }

  /* ── section 3: where does each value of the list go? ── */
  const IN = [
    { tab: 'Full', d: 'int b[2][2] =', l: '  { {1, 2}, {3, 4} };', m: 2, n: 2, g: [[1, 2], [3, 4]] },
    { tab: 'Short row', d: 'int b[2][2] =', l: '  { {1}, {3, 4} };', m: 2, n: 2, g: [[1], [3, 4]] },
    { tab: 'Braces', d: 'int t[2][3] =', l: '  { {1}, {2, 3} };', m: 2, n: 3, g: [[1], [2, 3]] },
    { tab: 'No braces', d: 'int t[2][3] =', l: '  { 1, 2, 3 };', m: 2, n: 3, flat: [1, 2, 3] },
    { tab: 'Too many', d: 'int b[2][2] =', l: '  { {1, 2, 3}, {4} };', m: 2, n: 2, bad: true, g: [[1, 2, 3], [4]] }
  ];
  function Init({ ar }) {
    const [k, setK] = useState(1), E = IN[k], R = recorder({}), v = Array.from({ length: E.m }, () => Array(E.n).fill(null)), snap = () => v.map(r => r.slice()), all = E.flat || [].concat(...E.g);
    const put = (en, a, at, q, z) => R.step(0, en, a, null, null, { v: snap(), at, q, z });
    put('The list is read from left to right. The boxes are still empty.', 'القايمة بتتقري من الشمال لليمين، والخانات لسه فاضية.', null, -1);
    let q = 0;
    if (E.bad) { v[0][0] = 1; put('1 goes to b[0][0].', `الرقم 1 راح ${C('b[0][0]')}.`, [0, 0], 0); v[0][1] = 2; put('2 goes to b[0][1]. Row 0 is full now.', `الرقم 2 راح ${C('b[0][1]')}، والصف 0 اتملى.`, [0, 1], 1);
      put('<b>3 has no place:</b> row 0 has only 2 columns. The compiler stops with "too many initializers".', 'الرقم <b>3 مالوش مكان</b>: الصف 0 فيه عمودين بس. الـ compiler بيقف وبيقول:<span class="ltr">too many initializers</span>', null, 2, true); }
    else if (E.flat) { E.flat.forEach((x, y) => { const i = Math.floor(y / E.n), j = y % E.n; v[i][j] = x; put(`No inner braces, so fill <b>row by row</b>: ${x} goes to t[${i}][${j}].`, `مفيش أقواس داخلية، فبنملا <b>صف صف</b>: الرقم ${x} راح ${C(`t[${i}][${j}]`)}.`, [i, j], y); });
      v.forEach(r => r.forEach((x, j) => { if (x == null) r[j] = 0; })); put('The list is finished. Every element without a value becomes <b>0</b>: rows 1 2 3 and 0 0 0.', 'القايمة خلصت، وأي عنصر من غير قيمة بيبقى <b>0</b>. الصف التاني كله أصفار.', null, 9); }
    else E.g.forEach((r, i) => { const nm = E.d[4]; r.forEach((x, j) => { v[i][j] = x; put(`List ${i + 1} is row ${i}: ${x} goes to ${nm}[${i}][${j}].`, `القوس رقم ${i + 1} هو الصف ${i}: الرقم ${x} راح ${C(`${nm}[${i}][${j}]`)}.`, [i, j], q++); });
      if (r.length < E.n) { for (let j = r.length; j < E.n; j++) v[i][j] = 0; put(`The braces of row ${i} close early, so the rest of row ${i} is <b>0</b>.`, `أقواس الصف ${i} اتقفلت بدري، فباقي الصف بيبقى <b>0</b>.`, null, q - 1); } });
    if (!E.bad && !E.flat) put('Done: ' + v.map((r, i) => `row ${i} is ${r.join(' ')}`).join(', ') + '.', 'خلصنا. راجع الصفوف في الرسمة.', null, 9);
    const [i, ctl] = useRun(R.S.length, 1800), st = R.S[i];
    return html`<${Fig} ...${{ st, ar, R, i, ctl }}><${Tabs} list=${IN.map(x => x.tab)} i=${k} set=${x => { setK(x); ctl.reset(); }} label="Initializer list" />
      <${Code} lines=${[E.d, E.l]} bad=${st.z ? [1] : []} /><div className="cpv7-tape" aria-hidden="true">${all.map((x, j) => html`<i key=${j} className=${j === st.q ? 'cpv7-cur' : j < st.q ? 'cpv7-past' : ''}>${x}</i>`)}</div>
      <${Grid} v=${st.v} c=${(a, b) => st.at && st.at[0] === a && st.at[1] === b ? 'on' : st.v[a][b] != null ? 'done' : ''} /></${Fig}>`;
  }

  /* ── section 4: the nested loops line by line ── */
  const A23 = [[4, 7, 1], [5, 2, 9]], D23 = ['int a[2][3] = { {4, 7, 1},', '                {5, 2, 9} };'];
  function Loop({ ar }) {
    const R = recorder({ i: null, j: null }); let o = '';
    for (let i = 0; i < 3; i++) {
      if (i === 2) { R.step([2], 'i = 2: is 2 &lt; 2? <b>False</b>. Both loops are finished. The body ran 2 × 3 = <b>6</b> times.', `الـ i بقت 2 والشرط <b>false</b>. خلصنا، والـ body اتنفذت <b>6</b> مرات.`, { i: 2, j: '-' }, null, { o }); break; }
      R.step([2], `Outer loop: i = ${i}. We are in <b>row ${i}</b>.`, `الـ loop الخارجية: الـ i بـ ${i}، يعني إحنا في <b>الصف ${i}</b>.`, { i, j: '-' }, null, { o, row: i });
      for (let j = 0; j < 3; j++) {
        R.step([3], `Inner loop: j = ${j}, and ${j} &lt; 3 is true.${j === 0 ? ' j starts from <b>0</b> in every row.' : ''}`, `الـ loop الداخلية: الـ j بـ ${j} والشرط true.${j === 0 ? ' الـ j بتبدأ من <b>0</b> مع كل صف.' : ''}`, { j }, null, { o, row: i });
        o += A23[i][j] + ' '; R.step([4], `Print a[${i}][${j}], which is <b>${A23[i][j]}</b>.`, `اطبع ${C(`a[${i}][${j}]`)} وقيمته <b>${A23[i][j]}</b>.`, null, null, { o, row: i, cell: [i, j] });
      }
      R.step([3], `j = 3: is 3 &lt; 3? <b>False</b>. Row ${i} is finished, so go back to the outer loop.`, `الـ j بقت 3 والشرط <b>false</b>. الصف ${i} خلص، فارجع للـ loop الخارجية.`, { j: 3 }, null, { o, row: i });
    }
    const [i, ctl] = useRun(R.S.length, 1300), st = R.S[i], n = R.S.slice(0, i + 1).filter(s => s.cell).length;
    return html`<${Fig} ...${{ st, ar, R, i, ctl }}><${Code} lines=${D23.concat('for (int i = 0; i < 2; i++)', '  for (int j = 0; j < 3; j++)', '    cout << a[i][j] << " ";')} on=${st.at} /><div className="cpv7-gap"></div>
      <${Vars} st=${st} /><${Grid} v=${A23} c=${(a, b) => st.cell && st.cell[0] === a && st.cell[1] === b ? 'on' : a * 3 + b < n ? 'done' : a === st.row ? 'band' : ''} /><${Screen} out=${st.o ? [st.o] : []} /></${Fig}>`;
  }

  /* ── section 5: three places for endl, three outputs ── */
  const EL = [
    { tab: 'After inner', code: ['for (int i = 0; i < 2; i++) {', '  for (int j = 0; j < 2; j++)', '    cout << a[i][j] << " ";', '  cout << endl;', '}'], p: 2, e: 3, en: 'endl is <b>after</b> the inner loop: one line for each row. This is the table form.', ar: 'الـ endl <b>بعد</b> الـ loop الداخلية: كل صف في سطر. ده شكل الجدول.' },
    { tab: 'Inside inner', code: ['for (int i = 0; i < 2; i++)', '  for (int j = 0; j < 2; j++) {', '    cout << a[i][j] << " ";', '    cout << endl;', '  }'], p: 2, e: 3, en: 'endl is <b>inside</b> the inner loop: every element is on its own line.', ar: 'الـ endl <b>جوّه</b> الـ loop الداخلية: كل عنصر في سطر لوحده.' },
    { tab: 'No endl', code: ['for (int i = 0; i < 2; i++)', '  for (int j = 0; j < 2; j++)', '    cout << a[i][j] << " ";'], p: 2, en: 'No endl at all: everything is on one line.', ar: 'مفيش endl خالص: كله في سطر واحد.' }
  ];
  function Endl({ ar }) {
    const [k, setK] = useState(0), E = EL[k], R = recorder({ i: null, j: null }), v = [[1, 2], [3, 4]]; let s = [''];
    const nl = (i, why, whyAr) => { s = s.concat(''); R.step([E.e], why, whyAr, null, null, { s }); };
    v.forEach((r, i) => { r.forEach((x, j) => { s = s.slice(0, -1).concat(s[s.length - 1] + x + ' '); R.step([E.p], `Print a[${i}][${j}] = ${x} on the current line.`, `اطبع ${C(`a[${i}][${j}]`)} على السطر الحالي.`, { i, j }, null, { s }); if (k === 1) nl(i, '<b>endl</b> runs after every element.', 'الـ <b>endl</b> بتتنفذ بعد كل عنصر.'); }); if (k === 0) nl(i, `Row ${i} is finished: <b>endl</b> starts a new line.`, `الصف ${i} خلص: الـ <b>endl</b> نزّلتنا سطر جديد.`); });
    R.step([], E.en, E.ar, { i: '-', j: '-' }, null, { s });
    const [i, ctl] = useRun(R.S.length, 1500), st = R.S[i], out = st.s[st.s.length - 1] === '' ? st.s.slice(0, -1) : st.s;
    return html`<${Fig} ...${{ st, ar, R, i, ctl }}><${Tabs} list=${EL.map(x => x.tab)} i=${k} set=${x => { setK(x); ctl.reset(); }} label="Place of endl" />
      <p className="cpv7-t">int a[2][2] = { {1, 2}, {3, 4} };</p><${Code} lines=${E.code} on=${st.at} /><div className="cpv7-gap"></div><${Vars} st=${st} />
      <div style=${{ minHeight: '112px' }}><${Screen} out=${out} /></div></${Fig}>`;
  }

  /* ── section 7: adding, the lecture's 3 by 5 run ── */
  const mk = (m, n, f) => Array.from({ length: m }, (_, i) => Array.from({ length: n }, (_, j) => f(i, j)));
  function Add({ ar }) {
    const A = mk(3, 5, (i, j) => i * 5 + j + 1), B = mk(3, 5, (i, j) => (i * 5 + j + 1) * 10), S = mk(3, 5, (i, j) => A[i][j] + B[i][j]), R = recorder({ i: null, j: null });
    for (let i = 0; i < 3; i++) for (let j = 0; j < 5; j++) R.step(0, `C[${i}][${j}] = A[${i}][${j}] + B[${i}][${j}] = ${A[i][j]} + ${B[i][j]} = <b>${S[i][j]}</b>`, `نفس المكان في الاتنين:<span class="ltr">C[${i}][${j}] = ${A[i][j]} + ${B[i][j]} = <b>${S[i][j]}</b></span>`, { i, j });
    const [k, ctl] = useRun(R.S.length, 1300), st = R.S[k], c = (i, j) => i === st.vars.i && j === st.vars.j ? 'on' : '';
    return html`<${Fig} st=${st} ar=${ar} R=${R} i=${k} ctl=${ctl}><${Vars} st=${st} />
      <p className="cpv7-t">A</p><${Grid} low=${true} heads=${false} v=${A} c=${c} /><p className="cpv7-t">+ B</p><${Grid} low=${true} heads=${false} v=${B} c=${c} />
      <p className="cpv7-t">= C</p><${Grid} low=${true} heads=${false} v=${S.map((r, i) => r.map((x, j) => i * 5 + j <= k ? x : ' '))} c=${(i, j) => c(i, j) || (i * 5 + j < k ? 'done' : '')} /></${Fig}>`;
  }

  /* ── section 8: multiplying, the worked example, k by k ── */
  function Mul({ ar }) {
    const A = [[1, 2, 3], [4, 5, 6]], B = [[7, 8], [9, 10], [11, 12]], cur = mk(2, 2, () => ' '), R = recorder({ i: null, j: null, k: null, sum: null }), snap = () => cur.map(r => r.slice());
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
      let s = 0; const parts = []; cur[i][j] = 0; R.step([2], `Start C[${i}][${j}]: <b>row ${i} of A</b> times <b>column ${j} of B</b>. First set it to 0.`, `نبدأ ${C(`C[${i}][${j}]`)}: <b>الصف ${i} من A</b> في <b>العمود ${j} من B</b>. الأول صفّره.`, { i, j, k: '-', sum: 0 }, null, { c: snap() });
      for (let k = 0; k < 3; k++) { const o = s; s += A[i][k] * B[k][j]; parts.push(`${A[i][k]}*${B[k][j]}`); cur[i][j] = s; const e = `${o} + ${A[i][k]}*${B[k][j]} = ${s}`; R.step([3, 4, 5], `k = ${k}: ${e}${k === 2 ? `<br>C[${i}][${j}] = ${parts.join(' + ')} = <b>${s}</b>` : ''}`, `الـ k بـ ${k}:<span class="ltr">${e}</span>${k === 2 ? `العنصر خلص، وقيمته <b>${s}</b>.` : ''}`, { k, sum: s }, null, { c: snap(), k }); }
    }
    const [n, ctl] = useRun(R.S.length, 1700), st = R.S[n], { i, j } = st.vars, W = (l, w, g) => html`<div style=${{ width: w + 'px' }}><p className="cpv7-t">${l}</p>${g}</div>`;
    return html`<${Fig} st=${st} ar=${ar} R=${R} i=${n} ctl=${ctl}><div className="cpv7-row">${W('A', 82, html`<${Grid} heads=${false} v=${A} c=${(a, b) => a === i ? (b === st.k ? 'on' : 'band') : ''} />`)}<b>×</b>${W('B', 62, html`<${Grid} heads=${false} v=${B} c=${(a, b) => b === j ? (a === st.k ? 'on' : 'band') : ''} />`)}<b>=</b>${W('C', 78, html`<${Grid} heads=${false} v=${st.c} c=${(a, b) => a === i && b === j ? 'on' : st.c[a][b] !== ' ' ? 'done' : ''} />`)}</div>
      <${Vars} st=${st} /><${Code} lines=${['for (int i = 0; i < 2; i++)', '  for (int j = 0; j < 2; j++) {', '    C[i][j] = 0;', '    for (int k = 0; k < 3; k++)', '      C[i][j] = C[i][j] +', '           A[i][k] * B[k][j];', '  }']} on=${st.at} /></${Fig}>`;
  }

  /* ── section 9: the sum of all, and the sum of each row ── */
  const SM = [{ tab: 'Sum of all', nm: 'total', code: ['int total = 0;', 'for (int i = 0; i < 2; i++)', '  for (int j = 0; j < 3; j++)', '    total = total + a[i][j];', 'cout << total << endl;'] },
    { tab: 'Sum of each row ‡', nm: 'rowSum', code: ['for (int i = 0; i < 2; i++) {', '  int rowSum = 0;', '  for (int j = 0; j < 3; j++)', '    rowSum += a[i][j];', '  cout << rowSum << endl;', '}'] }];
  function Sum({ ar }) {
    const [k, setK] = useState(0), E = SM[k], R = recorder({ i: null, j: null, [E.nm]: null }); let s = 0;
    if (!k) R.step([0], 'The sum starts from <b>0</b>, once, before the loops.', 'المجموع بيبدأ من <b>0</b> مرة واحدة قبل الـ loops.', { total: 0 });
    A23.forEach((r, i) => {
      if (k) { s = 0; R.step([1], `Row ${i} starts: rowSum goes back to <b>0</b>.`, `الصف ${i} بدأ: المجموع رجع <b>0</b>.`, { i, j: '-', rowSum: 0 }); }
      r.forEach((x, j) => { const o = s; s += x; R.step([3], `Add a[${i}][${j}]: ${o} + ${x} = <b>${s}</b>`, `زوّد ${C(`a[${i}][${j}]`)}:<span class="ltr">${o} + ${x} = <b>${s}</b></span>`, { i, j, [E.nm]: s }, null, { c: [i, j] }); });
      if (k) R.step([4], `Row ${i} is finished: print <b>${s}</b>.`, `الصف ${i} خلص: اطبع <b>${s}</b>.`, { j: '-' }, String(s));
    });
    if (!k) R.step([4], 'Both loops are finished: print <b>once</b>. The answer is <b>28</b>.', 'الـ loops خلصوا: اطبع <b>مرة واحدة</b>. الناتج <b>28</b>.', { i: '-', j: '-' }, '28');
    const [n, ctl] = useRun(R.S.length, 1500), st = R.S[n];
    return html`<${Fig} st=${st} ar=${ar} R=${R} i=${n} ctl=${ctl}><${Tabs} list=${SM.map(x => x.tab)} i=${k} set=${x => { setK(x); ctl.reset(); }} label="Which sum" />
      <${Grid} v=${A23} c=${(a, b) => st.c && st.c[0] === a && st.c[1] === b ? 'on' : R.S.slice(0, n).some(q => q.c && q.c[0] === a && q.c[1] === b) && (!k || a === st.vars.i) ? 'done' : ''} /><${Vars} st=${st} /><${Code} lines=${E.code} on=${st.at} /><${Screen} out=${st.out} /></${Fig}>`;
  }

  /* ── section 10: the diagonal of the 5 by 5 array 1 to 25 ── */
  const DG = [{ tab: 'i == j', f: i => i, code: ['for (int i = 0; i < 5; i++)', '  for (int j = 0; j < 5; j++)', '    if (i == j)', '      sum = sum + X[i][j];'], on: [2, 3], en: (i, j) => `Row ${i}: j goes from 0 to 4, and the test is true only at j = ${j}.`, ar: (i, j) => `الصف ${i}: الـ j بتلف من 0 لـ 4، والشرط true بس لما j تبقى ${j}.` },
    { tab: 'One loop', f: i => i, code: ['for (int i = 0; i < 5; i++)', '  sum += X[i][i];'], on: [1], en: i => `i = ${i}: go straight to X[${i}][${i}]. No test is needed.`, ar: i => `الـ i بـ ${i}: روح على طول لـ ${C(`X[${i}][${i}]`)} من غير شرط.` },
    { tab: 'Other one ‡', f: i => 4 - i, code: ['for (int i = 0; i < 5; i++)', '  for (int j = 0; j < 5; j++)', '    if (i + j == 4)', '      sum = sum + X[i][j];'], on: [2, 3], en: (i, j) => `Row ${i}: i + j is 4 only at j = ${j}.`, ar: (i, j) => `الصف ${i}: مجموع الرقمين بيبقى 4 بس لما j تبقى ${j}.` }];
  function Diag({ ar }) {
    const [k, setK] = useState(0), E = DG[k], X = mk(5, 5, (i, j) => i * 5 + j + 1), R = recorder({ i: null, j: null, sum: 0 }); let s = 0;
    for (let i = 0; i < 5; i++) { const j = E.f(i), o = s; s += X[i][j]; R.step(E.on, `${E.en(i, j)}<br>${o} + ${X[i][j]} = <b>${s}</b>`, `${E.ar(i, j)}<span class="ltr">${o} + ${X[i][j]} = <b>${s}</b></span>`, { i, j, sum: s }); }
    R.step([], k === 2 ? 'Top right to bottom left: 5 + 9 + 13 + 17 + 21 = <b>65</b>. With 1 to 25 both diagonals happen to give 65.' : '1 + 7 + 13 + 19 + 25 = <b>65</b>.' + (k ? ' Same answer, 5 steps instead of 25 tests.' : ''), k === 2 ? 'من فوق يمين لتحت شمال:<span class="ltr">5 + 9 + 13 + 17 + 21 = <b>65</b></span>صدفة إن القطرين طلعوا زي بعض هنا.' : 'المجموع:<span class="ltr">1 + 7 + 13 + 19 + 25 = <b>65</b></span>' + (k ? 'نفس الناتج في 5 لفات بدل 25 سؤال.' : ''));
    const [n, ctl] = useRun(R.S.length, 1900), st = R.S[n];
    return html`<${Fig} st=${st} ar=${ar} R=${R} i=${n} ctl=${ctl}><${Tabs} list=${DG.map(x => x.tab)} i=${k} set=${x => { setK(x); ctl.reset(); }} label="Which diagonal" />
      <${Grid} low=${true} v=${X} c=${(a, b) => E.f(a) === b && a <= Math.min(n, 4) ? (a === n ? 'on' : 'done') : a === n ? 'band' : ''} /><${Vars} st=${st} /><${Code} lines=${E.code} on=${st.at} /></${Fig}>`;
  }

  /* ── section 13: loops that leave the array ── */
  const LM = [{ tab: 'Right', m: 2, n: 5, a: 'i < 2', b: 'j < 5' }, { tab: 'Swapped', m: 5, n: 2, a: 'i < 5', b: 'j < 2' }, { tab: '<= limit', m: 3, n: 5, a: 'i <= 2', b: 'j < 5' }];
  function Limits({ ar }) {
    const [k, setK] = useState(1), E = LM[k], V = mk(2, 5, (i, j) => i * 5 + j + 1), R = recorder({ i: null, j: null });
    for (let i = 0; i < E.m; i++) for (let j = 0; j < E.n; j++) i < 2 ? R.step(0, `m[${i}][${j}] is inside the array: ${V[i][j]}.`, `العنصر ${C(`m[${i}][${j}]`)} جوّه الـ array وقيمته ${V[i][j]}.`, { i, j }) : R.step(0, `<b>m[${i}][${j}] does not exist.</b> There are only rows 0 and 1, so nobody can say what happens here.`, `<b>مفيش حاجة اسمها</b> ${C(`m[${i}][${j}]`)}. الصفوف 0 و 1 بس، ومحدش يقدر يتوقع إيه اللي هيحصل.`, { i, j });
    const F = [['All 10 elements were visited, and nothing outside.', 'عدّينا على الـ 10 عناصر كلهم ومخرجناش برّه.'], ['Only 4 real elements were printed; columns 2, 3 and 4 never. Six visits were <b>outside</b>. The compiler usually says nothing ‡.', 'اتطبع 4 عناصر بس، والأعمدة 2 و 3 و 4 متلمستش. و 6 لفات كانوا <b>برّه</b>، والـ compiler غالبًا مش بيقول ‡.'], ['i &lt;= 2 gives <b>three</b> rows. The last 5 visits were outside. Use &lt;, not &lt;= ‡.', 'العلامة دي لفّت على <b>3</b> صفوف، وآخر 5 لفات كانوا برّه. استخدم أصغر من بس ‡.']][k];
    R.step(1, F[0], F[1], { i: '-', j: '-' });
    const [n, ctl] = useRun(R.S.length, 900), st = R.S[n], seen = (a, b) => R.S.slice(0, n + 1).some(q => q.vars.i === a && q.vars.j === b), at = (a, b) => st.vars.i === a && st.vars.j === b;
    return html`<${Fig} st=${st} ar=${ar} R=${R} i=${n} ctl=${ctl}><${Tabs} list=${LM.map(x => x.tab)} i=${k} set=${x => { setK(x); ctl.reset(); }} label="Loop limits" />
      <${Code} lines=${['int m[2][5] = { {1,2,3,4,5},', '                {6,7,8,9,10} };', `for (int i = 0; ${E.a}; i++)`, `  for (int j = 0; ${E.b}; j++)`, '    cout << m[i][j] << " ";']} bad=${k === 1 ? [2, 3] : k === 2 ? [2] : []} /><div className="cpv7-gap"></div>
      <${Vars} st=${st} /><${Grid} low=${true} v=${mk(5, 5, (a, b) => a < 2 ? V[a][b] : seen(a, b) ? '!' : ' ')} c=${(a, b) => a > 1 ? (seen(a, b) ? 'bad' : 'out') : at(a, b) ? 'on' : seen(a, b) ? 'done' : ''} /></${Fig}>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'cp-2d-box3': Box3, 'cp-2d-index': Index, 'cp-2d-init': Init, 'cp-2d-loop': Loop, 'cp-2d-endl': Endl, 'cp-mat-add': Add, 'cp-mat-mul': Mul, 'cp-2d-sum': Sum, 'cp-2d-diag': Diag, 'cp-2d-limits': Limits });
})();

/* ── part L8 ── */
/* ── part L8 ── */
// Computer Programming visuals, Lecture 8 (functions): a function as a machine, ceil / floor on the number line, control jumping to a function and back, prototype / call / definition that
// must agree, the maximum of three numbers, 5 / 9 against 5.0 / 9, draw_line called five times, the Sheet 11 calls worked from the inside out, fact(n) going down and up, and the prime check.
// Code lines, errors and outputs were checked with g++. Built on window.CPFLOW (figs-1.js).
(function () {
  const { useState } = React;
  const { html, Cap } = window.FIGKIT;
  const { useRun, RunBar, recorder, Vars, Screen, Num, Tabs, Code } = window.CPFLOW;
  const CSS = `
.cpv8-svg text{ font:500 14px/1 var(--body); fill:var(--ink); } .cpv8-svg text.cpv8-m{ font:700 14px/1 var(--mono); font-variant-ligatures:none; } .cpv8-svg text.cpv8-k{ font-weight:700; fill:var(--fig-k); } .cpv8-svg text.cpv8-g{ fill:var(--graphite); font-weight:600; }
.cpv8-bx{ fill:var(--paper); stroke:var(--graphite); stroke-width:1.6; transition:fill .3s, stroke .3s; } .cpv8-bx.cpv8-on{ fill:color-mix(in srgb, var(--fig-k) 24%, var(--paper)); stroke:var(--fig-k); stroke-width:3; }
.cpv8-ln{ fill:none; stroke:var(--graphite); stroke-width:1.8; } .cpv8-ln.cpv8-on{ stroke:var(--fig-k); stroke-width:3.2; } .cpv8-hd{ fill:var(--graphite); } .cpv8-hd.cpv8-on{ fill:var(--fig-k); }
.cpv8-dot{ fill:var(--fig-k); }
.cpv8-who{ display:grid; grid-template-columns:1fr 46px 1fr; align-items:center; text-align:center; margin:0 0 7px; font:700 .84rem/1.2 var(--mono); }
.cpv8-who > b{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:7px 4px; color:var(--graphite); } .cpv8-who > b.cpv8-on{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 24%, var(--paper)); color:var(--ink); }
.cpv8-who > i{ font:800 1.2rem/1 var(--body); color:var(--fig-k); }
.cpv8-rows{ display:grid; gap:4px; margin:0; font:600 .8rem/1.35 var(--mono); font-variant-ligatures:none; }
.cpv8-rows > div{ border:1.5px solid var(--line); border-radius:7px; background:var(--paper); padding:5px 8px; min-height:1.35em; white-space:nowrap; overflow:hidden; } .cpv8-rows > div.cpv8-off{ opacity:.35; border-style:dashed; } .cpv8-rows > div.cpv8-on{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 18%, var(--paper)); }
.cpv8-rows b{ color:var(--fig-k); } .cpv8-rows > div.cpv8-bad b{ color:var(--pen); }
.cpv8-msg{ margin:8px 0 0; border:1.5px solid var(--ok); border-radius:8px; background:var(--paper); padding:7px 9px; font:600 .84rem/1.4 var(--body); overflow-wrap:anywhere; } .cpv8-msg.cpv8-no{ border-color:var(--pen); } .cpv8-msg small{ display:block; font:700 .75rem/1.2 var(--body); color:var(--graphite); }
@media (prefers-reduced-motion: reduce){ .cpv8-bx{ transition:none; } }
`;
  if (!document.getElementById('cpv8-css')) { const s = document.createElement('style'); s.id = 'cpv8-css'; s.textContent = CSS; document.head.appendChild(s); }
  const cx = (...a) => a.filter(Boolean).join(' '), b = x => `<bdi dir="ltr">${x}</bdi>`, L = x => `<span class="ltr">${x}</span>`;
  const six = x => String(Number(x.toPrecision(6)));   // cout shows up to 6 significant digits

  /* ── section 0: the function as a machine ── */
  const MC = [{ n: 'y = 2x + 3', body: x => `2 * ${x} + 3`, f: x => 2 * x + 3 }, { n: 'square', body: x => `${x} * ${x}`, f: x => x * x }, { n: 'draw_line' }];
  function Machine({ ar }) {
    const [k, setK] = useState(0), [x, setX] = useState(4), M = MC[k], R = recorder({}), y = M.f && M.f(x);
    if (M.f) {
      R.step(0, `The input is <b>${x}</b>. It waits outside the function.`, `الـ input هو ${b(x)}، ولسه واقف برّه الدالة.`);
      R.step(1, `<b>Parameters:</b> the value ${x} goes in.`, `الـ <b>parameters</b>: القيمة ${b(x)} دخلت الدالة.`);
      R.step(2, `<b>Function body:</b> it performs its single task: ${M.body(x)} = ${y}.`, `الـ <b>function body</b> بينفّذ مهمته الوحيدة:${L(`${M.body(x)} = ${y}`)}`);
      R.step(3, `<b>Return value:</b> ${y} comes out, back to the caller.`, `الـ <b>return value</b>: طلع ${b(y)} ورجع للي نادى الدالة.`);
    } else {
      R.step(1, 'Nothing goes in: <b>void</b> between the parentheses means no parameters ‡.', 'مفيش حاجة داخلة: كلمة <b>void</b> جوه القوسين معناها مفيش parameters ‡.');
      R.step(2, 'The body still does its task: it prints one line of stars.', 'الـ body برضه بيعمل مهمته: بيطبع سطر نجوم.');
      R.step(3, 'Nothing comes back: the return type is <b>void</b>. Only control returns.', 'مفيش قيمة راجعة: الـ return type هو <b>void</b>. اللي بيرجع هو الـ control بس.');
    }
    const [i, ctl] = useRun(R.S.length, 1900), at = R.S[i].at, none = !M.f;
    const arrow = (a, c, on) => html`<path d=${`M${a} 74H${c - 6}`} className=${cx('cpv8-ln', on && 'cpv8-on')} /><polygon points=${`${c},74 ${c - 9},69 ${c - 9},79`} className=${cx('cpv8-hd', on && 'cpv8-on')} />`;
    return html`<figure className="fig"><div className="fig-stage"><div className="cpv1-w" dir="ltr">
      <${Tabs} list=${MC.map(m => m.n)} i=${k} set=${v => { setK(v); ctl.reset(); }} label="Which function" />
      ${!none && html`<div className="cpv1-nums"><${Num} l=${k ? 'y' : 'x'} v=${x} min=${0} max=${9} set=${v => { setX(v); ctl.reset(); }} /></div>`}
      <svg className="cpv1-svg cpv8-svg" viewBox="0 0 310 132" role="img" aria-label="A function drawn as a machine: parameters in, body, return value out">
        <text x="40" y="38" textAnchor="middle" className=${at === 1 ? 'cpv8-k' : 'cpv8-g'}>parameter</text><text x="155" y="14" textAnchor="middle" className=${at === 2 ? 'cpv8-k' : 'cpv8-g'}>function body</text><text x="266" y="38" textAnchor="middle" className=${at === 3 ? 'cpv8-k' : 'cpv8-g'}>return value</text>
        <rect x="8" y="50" width="64" height="48" rx="8" className=${cx('cpv8-bx', at <= 1 && 'cpv8-on')} /><text x="40" y="79" textAnchor="middle" className="cpv8-m">${none ? 'void' : x}</text>
        ${arrow(72, 96, at === 1)}
        <rect x="97" y="24" width="116" height="100" rx="8" className=${cx('cpv8-bx', at === 2 && 'cpv8-on')} /><text x="155" y="60" textAnchor="middle" className="cpv8-m">${M.n}</text><text x="155" y="92" textAnchor="middle" className="cpv8-m">${at < 2 ? '...' : none ? '* * * * *' : M.body(x)}</text>
        ${arrow(213, 237, at === 3)}
        <rect x="238" y="50" width="64" height="48" rx="8" className=${cx('cpv8-bx', at === 3 && 'cpv8-on')} /><text x="270" y="79" textAnchor="middle" className="cpv8-m">${at < 3 ? '?' : none ? 'void' : y}</text>
      </svg></div></div>
      <${Cap} en=${R.S[i].en} ar=${R.S[i].ar} showAr=${ar} /><${RunBar} n=${R.S.length} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 2: ceil and floor on the number line ── */
  const CF = [9.2, -9.8, 4.3, -4.3];
  function CeilFloor({ ar }) {
    const [x, set] = useState(-9.8), fl = Math.floor(x) + 0, ce = Math.ceil(x) + 0, whole = fl === ce, X = v => 35 + 80 * (v - fl + 1);
    const st = { vars: { 'ceil(x)': ce, 'floor(x)': fl, 'fabs(x)': Math.abs(x) }, chg: [] };
    const en = whole ? `x = ${x} is already an integer, so ceil and floor both give ${x}.` : `<b>ceil</b> goes <b>up</b> to ${ce}, <b>floor</b> goes <b>down</b> to ${fl}.${x < 0 ? ` For a negative number up means closer to 0: ${ce} is bigger than ${fl}.` : ''} fabs only removes the sign.`;
    const arT = whole ? `الرقم ${b(x)} صحيح أصلًا، فالـ ceil والـ floor بيطلعوا نفس الرقم.` : `الـ <b>ceil</b> بيطلع <b>لفوق</b> لـ ${b(ce)}، والـ <b>floor</b> بينزل <b>لتحت</b> لـ ${b(fl)}.${x < 0 ? ` ومع السالب لفوق يعني أقرب للصفر، لأن ${b(ce)} أكبر من ${b(fl)}.` : ''} والـ fabs بيشيل الإشارة بس.`;
    return html`<figure className="fig"><div className="fig-stage"><div className="cpv1-w" dir="ltr">
      <${Tabs} list=${CF.map(String)} i=${CF.indexOf(x)} set=${j => set(CF[j])} label="Example value of x" />
      <div className="cpv1-nums"><${Num} l="x" v=${x} min=${-10} max=${10} by=${0.1} set=${v => set(Math.round(v * 10) / 10 + 0)} /></div>
      <svg className="cpv1-svg cpv8-svg" viewBox="0 0 310 122" role="img" aria-label=${`Number line: floor of ${x} is ${fl}, ceil of ${x} is ${ce}`}>
        <path d="M6 78H304" className="cpv8-ln" />${[0, 1, 2, 3].map(j => { const v = fl - 1 + j; return html`<g key=${j}><path d=${`M${35 + 80 * j} 71V85`} className="cpv8-ln" /><text x=${35 + 80 * j} y="106" textAnchor="middle" className=${'cpv8-m' + (v === fl || v === ce ? ' cpv8-k' : '')}>${v}</text></g>`; })}
        ${!whole && html`<path d=${`M${X(x)} 72Q${(X(x) + X(fl)) / 2} 34 ${X(fl)} 62`} className="cpv8-ln cpv8-on" /><polygon points=${`${X(fl)},68 ${X(fl) - 5},57 ${X(fl) + 6},58`} className="cpv8-hd cpv8-on" /><path d=${`M${X(x)} 72Q${(X(x) + X(ce)) / 2} 34 ${X(ce)} 62`} className="cpv8-ln cpv8-on" /><polygon points=${`${X(ce)},68 ${X(ce) + 5},57 ${X(ce) - 6},58`} className="cpv8-hd cpv8-on" />`}
        ${whole ? html`<text x=${X(fl)} y="40" textAnchor="middle" className="cpv8-k">floor = ceil</text>` : html`<text x=${X(fl) - 8} y="40" textAnchor="middle" className="cpv8-k">floor</text><text x=${X(ce) + 8} y="40" textAnchor="middle" className="cpv8-k">ceil</text>`}
        <circle cx=${X(x)} cy="78" r="6" className="cpv8-dot" /><text x=${X(x)} y="20" textAnchor="middle" className="cpv8-m">x = ${x}</text>
      </svg><${Vars} st=${st} /></div></div><${Cap} en=${en} ar=${arT} showAr=${ar} /></figure>`;
  }

  /* ── section 3: control goes to the function and comes back ── */
  const J1 = ['void show() {', '  cout << "2 ";', '}', 'int main() {', '  cout << "1 ";', '  show();', '  cout << "3 ";', '  show();', '  return 0;', '}'];
  const J2 = ['int square(int);', 'int main() {', '  cout << square(6);', '  return 0;', '}', 'int square(int y) {', '  return y * y;', '}'];
  function Jump({ ar }) {
    const [k, setK] = useState(0), R = recorder({}), m = { w: 0 }, f = { w: 1 };
    if (k === 0) {
      R.step([3], 'The system calls <b>main()</b>. show is written first, but nobody called it yet.', 'الـ system بينادي <b>main</b>. الدالة show مكتوبة فوق، بس لسه محدش ناداها.', null, null, m);
      R.step([4], 'Print 1.', 'اطبع 1.', null, '1', m);
      R.step([5], '<b>The call.</b> Control leaves main and moves to show.', 'ده <b>الاستدعاء</b>. الـ control ساب main وراح لـ show.', null, null, m);
      R.step([0, 1], 'All the code inside show runs: print 2.', 'كل الكود اللي جوه show بيتنفذ: اطبع 2.', null, '2', f);
      R.step([2], 'The closing brace: control goes back to main, <b>after the call</b>.', 'القوس اللي بيقفل: الـ control بيرجع لـ main <b>بعد الاستدعاء</b>.', null, null, f);
      R.step([6], 'Print 3.', 'اطبع 3.', null, '3', m);
      R.step([7], 'A second call: go to show again.', 'استدعاء تاني: روح لـ show من جديد.', null, null, m);
      R.step([0, 1, 2], 'Print 2 again, then go back.', 'اطبع 2 تاني، وارجع.', null, '2', f);
      R.step([8], '<b>1 2 3 2</b>: the order of the calls, not the order in the file.', 'الناتج ماشي بترتيب الاستدعاء، مش بترتيب الكتابة:<span class="ltr">1 2 3 2</span>', null, null, m);
    } else {
      R.step([0], '<b>1. Prototype:</b> the compiler now knows square: one int in, an int out.', 'الجزء الأول الـ <b>prototype</b>: الـ compiler عرف إن square بتاخد int وبترجع int.', null, null, m);
      R.step([1], 'Execution starts at <b>main()</b>.', 'التنفيذ بيبدأ من <b>main</b>.', null, null, m);
      R.step([2], '<b>2. Call:</b> the argument 6 is sent.', 'الجزء التاني الـ <b>call</b>: بنبعت الـ argument اللي قيمته 6.', null, null, m);
      R.step([5], '<b>3. Definition:</b> the parameter y receives 6.', 'الجزء التالت الـ <b>definition</b>: الـ parameter اللي اسمه y أخد 6.', null, null, f);
      R.step([6], 'return sends 6 * 6 = <b>36</b> back to the call.', 'الـ return بترجّع الناتج لمكان الاستدعاء:<span class="ltr">6 * 6 = 36</span>', null, null, f);
      R.step([2], '36 takes the place of <code>square(6)</code>, and cout prints it.', 'الـ 36 حلّت محل <code>square(6)</code>، و cout طبعتها.', null, '36', m);
      R.step([3], 'main continues with the next line and ends.', 'الـ main بتكمّل السطر اللي بعده وتخلص.', null, null, m);
    }
    const [i, ctl] = useRun(R.S.length, 2000), st = R.S[i], from = i ? R.S[i - 1].w : 0, nm = k ? 'square' : 'show';
    return html`<figure className="fig"><div className="fig-stage"><div className="cpv1-w" dir="ltr"><${Tabs} list=${['show()', 'square(6)']} i=${k} set=${v => { setK(v); ctl.reset(); }} label="Program" />
      <div className="cpv8-who"><b className=${st.w === 0 ? 'cpv8-on' : ''}>main</b><i>${from === st.w ? '' : st.w ? '→' : '←'}</i><b className=${st.w === 1 ? 'cpv8-on' : ''}>${nm}</b></div>
      <${Code} lines=${k ? J2 : J1} on=${st.at} /><${Screen} out=${st.out.length ? [st.out.join(' ')] : []} /></div></div>
      <${Cap} en=${st.en} ar=${st.ar} showAr=${ar} /><${RunBar} n=${R.S.length} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 3: the three places must agree ── */
  const AG = [
    { t: 'Correct', p: 'int square(int);', c: 'square(6)', bad: [], ok: 'Prints 36', en: 'Name, return type, number, type and order all agree.', ar: 'الاسم ونوع الـ return والعدد والنوع والترتيب، كله متطابق.' },
    { t: 'No ;', p: 'int square(int)', c: 'square(6)', bad: [0], er: "error: expected initializer before 'int'", en: 'The prototype must <b>end with a semicolon</b>. The compiler notices it at the next line.', ar: 'الـ prototype لازم <b>آخره semicolon</b>. والـ compiler بياخد باله في السطر اللي بعده.' },
    { t: 'Name', p: 'int square(int);', c: 'Square(6)', bad: [2], er: "error: 'Square' was not declared in this scope", en: 'C++ is <b>case sensitive</b>: Square and square are two different names.', ar: 'لغة ' + '<bdi dir="ltr">C++</bdi>' + ' <b>case sensitive</b>: حرف S كبير يبقى اسم تاني خالص.' },
    { t: 'Number', p: 'int square(int);', c: 'square(6, 2)', bad: [2], er: "error: too many arguments to function 'int square(int)'", en: 'One parameter, but <b>two arguments</b>: the number does not agree.', ar: 'الدالة ليها parameter واحد، وإحنا بعتنا <b>اتنين</b>: العدد مش متطابق.' },
    { t: 'Type', p: 'void square(int);', c: 'square(6)', bad: [0, 5], er: "error: ambiguating new declaration of 'int square(int)'", en: 'The <b>return type</b> is void in the prototype and int in the header.', ar: 'نوع الـ <b>return</b> في الـ prototype هو void، وفي الـ header هو int.' },
    { t: 'None', p: '', c: 'square(6)', bad: [2], er: "error: 'square' was not declared in this scope", en: 'No prototype, and the function is <b>called before it is defined</b>.', ar: 'مفيش prototype، والدالة <b>اتنادت قبل ما تتعرّف</b>.' }];
  function Agree({ ar }) {
    const [k, setK] = useState(0), v = AG[k], pick = j => setK(j);
    return html`<figure className="fig"><div className="fig-stage"><div className="cpv1-w" dir="ltr">
      <${Tabs} list=${AG.slice(0, 3).map(x => x.t)} i=${k} set=${pick} label="Version of the program" /><${Tabs} list=${AG.slice(3).map(x => x.t)} i=${k - 3} set=${j => pick(j + 3)} label="More versions" />
      <${Code} lines=${[v.p || ' ', 'int main() {', `  cout << ${v.c};`, '  return 0;', '}', 'int square(int y) {', '  return y * y;', '}']} bad=${v.bad} on=${k ? [] : [0, 2, 5]} />
      <div className=${cx('cpv8-msg', v.er && 'cpv8-no')}><small>Compiler (g++)</small>${v.er || v.ok}</div></div></div><${Cap} en=${v.en} ar=${v.ar} showAr=${ar} /></figure>`;
  }

  /* ── section 6: the maximum of three numbers ── */
  const MX = ['int maximum(int x, int y,', '            int z) {', '  int maximumValue = x;', '  if (y > maximumValue)', '    maximumValue = y;', '  if (z > maximumValue)', '    maximumValue = z;', '  return maximumValue;', '}'];
  function Maximum({ ar }) {
    const [g, setG] = useState([70, 95, 88]), [x, y, z] = g, R = recorder({ maximumValue: null }); let m = x;
    R.step([0, 1], `The call sends ${x}, ${y}, ${z}: x = ${x}, y = ${y}, z = ${z}.`, `الاستدعاء بعت التلات قيم بالترتيب:${L(`x = ${x}, y = ${y}, z = ${z}`)}`);
    R.step([2], `Assume x is the largest: ${x}.`, `افترض إن x هو الأكبر: ${b(x)}.`, { maximumValue: m });
    [['y', y, 3], ['z', z, 5]].forEach(([n, v, l]) => { const yes = v > m; R.step([l], `Is ${n} bigger? ${v} &gt; ${m} is <b>${yes ? 'true' : 'false'}</b>${yes ? '.' : ': skip the next line.'}`, `هل ${n} أكبر؟ المقارنة طلعت <b>${yes}</b>${yes ? '' : '، فالسطر اللي بعده مش بيتنفذ'}:${L(`${v} &gt; ${m}`)}`); if (yes) { m = v; R.step([l + 1], `${v} is the new maximumValue.`, `القيمة ${b(v)} بقت هي الـ maximumValue الجديدة.`, { maximumValue: m }); } });
    R.step([7], `Return ${m} to main.`, `رجّع ${b(m)} لـ main.`, null, 'Maximum = ' + m);
    const [i, ctl] = useRun(R.S.length, 1800), st = R.S[i];
    return html`<figure className="fig"><div className="fig-stage"><div className="cpv1-w" dir="ltr">
      <div className="cpv1-nums cpv1-three">${['x', 'y', 'z'].map((n, j) => html`<${Num} key=${n} l=${n} v=${g[j]} max=${100} by=${5} set=${v => { setG(g.map((q, a) => a === j ? v : q)); ctl.reset(); }} />`)}</div>
      <${Vars} st=${st} /><${Code} lines=${MX} on=${st.at} /><${Screen} out=${st.out} /></div></div>
      <${Cap} en=${st.en} ar=${st.ar} showAr=${ar} /><${RunBar} n=${R.S.length} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 8: 5 / 9 is 0 ── */
  function Ninths({ ar }) {
    const [k, setK] = useState(0), [F, setF] = useState(212), q = k ? '5.0 / 9' : '5 / 9', fr = k ? 5 / 9 : 0, d = F - 32, c = six(Math.fround(d * fr) + 0);
    const S = [
      { en: 'First parentheses: subtract 32.', ar: 'القوس الأول: اطرح 32.' },
      k ? { en: '5.0 is a double, so the division keeps the fraction.', ar: 'الرقم ' + b('5.0') + ' نوعه double، فالقسمة بتحتفظ بالكسر.' } : { en: 'int / int is <b>integer division</b>: the fraction is cut, so it is <b>0</b>.', ar: 'قسمة int على int اسمها <b>integer division</b>: الكسر بيتشال، فالناتج <b>صفر</b>.' },
      k ? { en: `The right answer: ${F} Fahrenheit = <b>${c}</b> centigrade.`, ar: `الإجابة الصح: ${b(F)} فهرنهايت بتساوي <b>${b(c)}</b>.` } : { en: 'Anything times 0 is 0. The slide\'s formula prints <b>0 for every temperature</b>.', ar: 'أي رقم في صفر بصفر. معادلة السلايد بتطبع <b>0 لأي درجة حرارة</b>.' }];
    const rows = [`(${F} - 32)`, `(${q})`, `${d} * ${k ? six(fr) : 0}`], val = [d, k ? six(fr) : 0, c], [i, ctl] = useRun(3, 2200);
    return html`<figure className="fig"><div className="fig-stage"><div className="cpv1-w" dir="ltr">
      <${Tabs} list=${['5 / 9 (slide)', '5.0 / 9']} i=${k} set=${v => { setK(v); ctl.reset(); }} label="Version of the formula" />
      <div className="cpv1-nums"><${Num} l="Fah" v=${F} min=${32} max=${212} by=${4} set=${v => { setF(v); ctl.reset(); }} /></div>
      <${Code} lines=${[`Cen = (Fah - 32) * (${q});`]} bad=${k ? [] : [0]} /><div style=${{ height: '7px' }}></div>
      <div className="cpv8-rows">${rows.map((r, j) => html`<div key=${j} className=${cx(j > i && 'cpv8-off', j === i && 'cpv8-on', !k && j && 'cpv8-bad')}>${r} = <b>${j > i ? '?' : val[j]}</b></div>`)}</div></div></div>
      <${Cap} en=${S[i].en} ar=${S[i].ar} showAr=${ar} /><${RunBar} n=${3} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 9: one function, five calls ── */
  const DL = ['  draw_line();', '  draw_line();', '  cout << "Welcome" << endl;', '  draw_line();', '  cout << "First Year" << endl;', '  draw_line();', '  draw_line();'];
  function DrawLine({ ar }) {
    const R = recorder({}); let n = 0;
    DL.forEach((l, j) => { if (/draw/.test(l)) { n++; R.step([j], `Call number <b>${n}</b>: the loop inside draw_line prints five stars, then endl.`, `الاستدعاء رقم <b>${n}</b>: الـ loop اللي جوه draw_line بتطبع خمس نجوم، وبعدها endl.`, null, '* * * * *'); } else { const w = l.match(/"(.+)"/)[1]; R.step([j], `main prints ${w} itself.`, `الـ main هي اللي بتطبع الكلمة دي:${L(w)}`, null, w); } });
    const [i, ctl] = useRun(R.S.length, 1500), st = R.S[i];
    return html`<figure className="fig"><div className="fig-stage"><div className="cpv1-w" dir="ltr"><${Code} lines=${DL} on=${st.at} /><${Screen} out=${st.out} /></div></div>
      <${Cap} en=${st.en} ar=${st.ar} showAr=${ar} /><${RunBar} n=${R.S.length} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 12: Sheet 11, from the inside out ── */
  const kk = x => 2 * (x + 1), hh = x => x * x + kk(x) - 1, gg = x => 4 * hh(x);
  const rk = x => [`k(${x}) = 2 * (${x} + 1)`, kk(x)], rh = x => [`h(${x}) = ${x} * ${x} + ${kk(x)} - 1`, hh(x)], rg = x => [`g(${x}) = 4 * ${hh(x)}`, gg(x)];
  const SH = [
    x => [rk(x), rh(x), rg(x), [`f(${x}) = ${gg(x)} + sqrt(${hh(x)})`, gg(x) + Math.sqrt(hh(x))]],
    x => { const v = hh(x); return [rk(x), rh(x), rk(v), rh(v), rg(v)]; },
    x => { const s = gg(x) + hh(x); return [rk(x), rh(x), rg(x), [`g(${x}) + h(${x}) = ${gg(x)} + ${hh(x)}`, s], rk(s)]; }];
  const SC = [
    [['Innermost first: h needs k.', 'ابدأ من جوه: h محتاجة k.'], ['Now h: x * x + k(x) - 1.', 'دلوقتي h، وفيها قيمة k اللي لسه حاسبينها.'], ['g multiplies h by 4.', 'الـ g بتضرب h في 4.'], ['f adds g and the <b>square root</b> of h.', 'الـ f بتجمع g على <b>جذر</b> h.']],
    [['Start with the inner call, h. It needs k.', 'ابدأ بالاستدعاء اللي جوه، وهو h، ومحتاجة k.'], ['The inner call is finished. Its value is the <b>argument of g</b>.', 'الاستدعاء اللي جوه خلص. قيمته هي الـ <b>argument بتاع g</b>.'], ['g needs h of this new value, and h needs k of it.', 'الـ g محتاجة h بالقيمة الجديدة، و h محتاجة k بيها.'], ['h of the new value.', 'احسب h بالقيمة الجديدة.'], ['Multiply by 4. It is a call inside a call, <b>not</b> g times h.', 'اضرب في 4. ده استدعاء جوه استدعاء، <b>مش</b> ضرب g في h.']],
    [['The argument first. It needs g and h.', 'احسب الـ argument الأول، ومحتاج g و h.'], ['h is ready.', 'الـ h جاهزة.'], ['g is ready.', 'الـ g جاهزة.'], ['Add them: this is the argument of k.', 'اجمعهم: ده الـ argument بتاع k.'], ['k adds 1 <b>first</b>, then doubles.', 'الـ k بتزود 1 <b>الأول</b>، وبعدها تضرب في 2.']]];
  function Sheet11({ ar }) {
    const [k, setK] = useState(0), [x, setX] = useState(2), rows = SH[k](x), [i, ctl] = useRun(rows.length, 2100), j = Math.min(i, rows.length - 1);
    return html`<figure className="fig"><div className="fig-stage"><div className="cpv1-w" dir="ltr">
      <${Tabs} list=${[`f(${x})`, `g(h(${x}))`, `k(g(${x})+h(${x}))`]} i=${k} set=${v => { setK(v); ctl.reset(); }} label="Which call" />
      <div className="cpv1-nums"><${Num} l="x" v=${x} min=${0} max=${5} set=${v => { setX(v); ctl.reset(); }} /></div>
      <div className="cpv8-rows">${rows.map(([r, v], n) => html`<div key=${n} className=${cx(n > j && 'cpv8-off', n === j && 'cpv8-on')}>${n > j ? r.split(' = ')[0] + ' = ?' : html`${r} = <b>${v}</b>`}</div>`)}</div></div></div>
      <${Cap} en=${SC[k][j][0]} ar=${SC[k][j][1]} showAr=${ar} /><${RunBar} n=${rows.length} i=${j} ctl=${ctl} /></figure>`;
  }

  /* ── section 12: fact(n) goes down to the base case and comes back ── */
  const FC = ['int fact(int n) {', '  if (n <= 1)', '    return 1;', '  return n * fact(n - 1);', '}'];
  function Factorial({ ar }) {
    const [n, setN] = useState(4), R = recorder({}), val = {}; let f = 1;
    for (let v = n; v > 1; v--) R.step([3], `fact(${v}) cannot finish yet: it needs <b>fact(${v - 1})</b>. It calls itself.`, `الدالة لسه مخلصتش: عشان تحسب ${b(`fact(${v})`)} محتاجة ${b(`<b>fact(${v - 1})</b>`)}، فبتنادي نفسها.`, null, null, { cur: v, val: {} });
    val[1] = 1; R.step([1, 2], '<b>Base case:</b> n &lt;= 1, so return 1. The calls stop here.', 'دي الـ <b>base case</b>: قيمة n وصلت 1، فبترجع 1 والاستدعاءات بتقف.', null, null, { cur: 1, val: { 1: 1 } });
    for (let v = 2; v <= n; v++) { const o = f; f *= v; val[v] = f; R.step([3], `Going back up: ${v} * ${o} = <b>${f}</b>.`, `وإحنا راجعين لفوق:${L(`${v} * ${o} = ${f}`)}`, null, null, { cur: v, val: Object.assign({}, val) }); }
    const [i, ctl] = useRun(R.S.length, 1700), st = R.S[i], back = !!st.val[1];
    return html`<figure className="fig"><div className="fig-stage"><div className="cpv1-w" dir="ltr">
      <div className="cpv1-nums"><${Num} l="n" v=${n} min=${1} max=${5} set=${v => { setN(v); ctl.reset(); }} /></div><${Code} lines=${FC} on=${st.at} /><div style=${{ height: '7px' }}></div>
      <div className="cpv8-rows">${Array.from({ length: n }, (_, j) => n - j).map(v => { const open = v >= st.cur || back, w = st.val[v]; return html`<div key=${v} style=${{ marginLeft: (n - v) * 9 + 'px' }} className=${cx(!open && 'cpv8-off', v === st.cur && 'cpv8-on')}>fact(${v}) = ${!open ? '...' : v === 1 ? (w ? html`<b>1</b>` : '?') : w ? html`${v} * ${st.val[v - 1]} = <b>${w}</b>` : `${v} * fact(${v - 1})`}</div>`; })}</div></div></div>
      <${Cap} en=${st.en} ar=${st.ar} showAr=${ar} /><${RunBar} n=${R.S.length} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 13: the prime check, right and wrong ── */
  const P1 = ['int isPrime(int n) {', '  if (n < 2)', '    return 0;', '  for (int i = 2; i < n; i++)', '    if (n % i == 0)', '      return 0;', '  return 1;', '}'];
  const P2 = ['int isPrime(int n) {', '  if (n < 2)', '    return 0;', '  for (int i = 2; i < n; i++)', '    if (n % i == 0)', '      return 0;', '    else', '      return 1;', '  return 1;', '}'];
  const isP = n => { if (n < 2) return false; for (let i = 2; i < n; i++) if (n % i === 0) return false; return true; };
  function Prime({ ar }) {
    const [k, setK] = useState(0), [n, setN] = useState(9), R = recorder({ n, i: null, 'n % i': null });
    const end = (at, v, why, whyAr) => { const good = (v === 1) === isP(n); R.step(at, `${why} <b>return ${v}</b>${good ? '.' : ': <b>wrong</b>, ' + n + ' is not prime.'}`, `${whyAr} رجّع <b>${v}</b>${good ? '.' : '، وده <b>غلط</b> لأن ' + b(n) + ' مش prime.'}`, null, 'returns ' + v); };
    if (n < 2) end([1, 2], 0, `${n} &lt; 2 is true:`, 'الرقم أقل من 2:');
    else {
      R.step([1], `${n} &lt; 2 is false. Go on to the loop.`, 'الرقم مش أقل من 2. كمّل على الـ loop.');
      let i = 2, done = false;
      for (; i < n && !done; i++) { const r = n % i, v = { i, 'n % i': r };
        if (r === 0) { R.step([3, 4], `${n} % ${i} = 0: ${i} divides ${n}.`, `الباقي صفر، يعني ${b(i)} بيقسم ${b(n)}:${L(`${n} % ${i} = 0`)}`, v); end([5], 0, 'A divisor was found:', 'لقينا قاسم:'); done = true; }
        else if (k) { R.step([3, 4], `${n} % ${i} = ${r}, not 0, so the else runs.`, `الباقي مش صفر، فالـ else هي اللي بتتنفذ:${L(`${n} % ${i} = ${r}`)}`, v); end([6, 7], 1, `Only i = ${i} was tested:`, 'جرّبنا أول رقم بس:'); done = true; }
        else R.step([3, 4], `${n} % ${i} = ${r}, not 0. Try the next i.`, `الباقي مش صفر. جرّب الـ i اللي بعده:${L(`${n} % ${i} = ${r}`)}`, v); }
      if (!done) end([k ? 8 : 6], 1, 'The loop is over and no divisor was found:', 'الـ loop خلصت ومفيش قاسم:');
    }
    const [i, ctl] = useRun(R.S.length, 1500), st = R.S[i], reset = f => v => { f(v); ctl.reset(); };
    return html`<figure className="fig"><div className="fig-stage"><div className="cpv1-w" dir="ltr"><${Tabs} list=${['Right version', 'else in the loop']} i=${k} set=${reset(setK)} label="Version of isPrime" />
      <div className="cpv1-nums"><${Num} l="n" v=${n} min=${0} max=${29} set=${reset(setN)} /></div><${Vars} st=${st} />
      <${Code} lines=${k ? P2 : P1} on=${st.at} bad=${k ? [6, 7].filter(q => !st.at.includes(q)) : []} /><${Screen} out=${st.out} /></div></div>
      <${Cap} en=${st.en} ar=${st.ar} showAr=${ar} /><${RunBar} n=${R.S.length} i=${i} ctl=${ctl} /></figure>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'cp-fn-machine': Machine, 'cp-fn-ceilfloor': CeilFloor, 'cp-fn-jump': Jump, 'cp-fn-agree': Agree, 'cp-fn-maximum': Maximum, 'cp-fn-ninths': Ninths, 'cp-fn-drawline': DrawLine, 'cp-fn-sheet11': Sheet11, 'cp-fn-factorial': Factorial, 'cp-fn-prime': Prime });
})();

/* ── part L9 ── */
/* ── part L9 ── */
// Computer Programming visuals, Lecture 9: passing by value and by reference as boxes in memory (addition, change, duplicate, swap / mix, prevnext), default values filling the parameters from the left,
// how the compiler picks an overloaded function, which pairs of headers are legal, the lab's cal_area program, and the function template minimum.
// Every program and every number shown was compiled and run with g++. Uses the shared kit window.CPFLOW (figs-1.js, always loaded first).
(function () {
  const { useState } = React;
  const { html, Cap } = window.FIGKIT;
  const { useRun, RunBar, Num, Tabs, Code } = window.CPFLOW;
  const CSS = `
.cpv9-w{ max-width:460px; margin:0 auto; color:var(--ink); }
.cpv9-mem{ display:grid; gap:6px; margin:7px 0 0; }
.cpv9-mem.cpv9-side{ grid-template-columns:minmax(0,1fr) minmax(0,1fr); }
.cpv9-fr{ border:1.5px solid var(--line); border-radius:9px; background:var(--paper); padding:4px 7px 6px; min-height:67px; }
.cpv9-fr.cpv9-fn{ border-color:var(--fig-k); } .cpv9-fr.cpv9-idle{ border-style:dashed; border-color:var(--line); }
.cpv9-fr > small{ display:block; font:700 .76rem/1.25 var(--body); color:var(--graphite); margin-bottom:3px; } .cpv9-fr.cpv9-fn > small{ color:var(--fig-k); }
.cpv9-row{ display:flex; gap:6px; }
.cpv9-bx{ flex:1 1 0; min-width:0; max-width:110px; border:1.5px solid var(--graphite); border-radius:7px; text-align:center; font:600 .8rem/1.2 var(--mono); padding:3px 2px; background:var(--paper); transition:background .3s, border-color .3s; }
.cpv9-bx b{ display:block; font:700 1rem/1.2 var(--mono); }
.cpv9-bx.cpv9-chg{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 20%, var(--paper)); }
.cpv9-bx u{ text-decoration:none; color:var(--fig-k); font-weight:800; }
.cpv9-bx.cpv9-nm{ border-style:dashed; border-color:var(--fig-k); color:var(--fig-k); } .cpv9-bx.cpv9-nm b{ font-size:.82rem; line-height:1.45; }
.cpv9-gone{ font:500 .82rem/1.3 var(--body); color:var(--graphite); }
.cpv9-out{ display:grid; grid-template-columns:auto minmax(0,1fr); gap:8px; border:1.5px solid var(--graphite); border-radius:8px; background:var(--paper-2); padding:4px 9px; margin:6px 0 0; font:600 .8rem/1.45 var(--mono); min-height:28px; font-variant-ligatures:none; }
.cpv9-out small{ font:700 .76rem/1.6 var(--body); color:var(--graphite); } .cpv9-out div div{ min-height:1.45em; overflow-wrap:anywhere; }
.cpv9-calls{ display:flex; flex-wrap:wrap; gap:5px; margin:0 0 7px; }
.cpv9-calls button{ flex:1 1 auto; min-height:34px; padding:4px 7px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); font:600 .8rem/1.1 var(--mono); cursor:pointer; }
.cpv9-calls button[aria-pressed="true"]{ border-color:var(--fig-k); box-shadow:0 0 0 1.5px var(--fig-k); background:color-mix(in srgb, var(--fig-k) 12%, var(--paper)); }
.cpv9-vs{ display:grid; gap:5px; }
.cpv9-v{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:5px 8px; }
.cpv9-v code{ display:block; font:700 .8rem/1.35 var(--mono); background:none; border:0; padding:0; color:var(--ink); white-space:pre; } .cpv9-v span{ display:block; font:500 .8rem/1.35 var(--body); color:var(--graphite); }
.cpv9-v.cpv9-ok{ border-color:var(--ok); box-shadow:0 0 0 1px var(--ok); background:color-mix(in srgb, var(--ok) 10%, var(--paper)); } .cpv9-v.cpv9-ok span{ color:var(--ink); }
.cpv9-v.cpv9-no{ border-style:dashed; } .cpv9-v.cpv9-amb{ border-color:var(--pen); }
.cpv9-res{ margin:7px 0 0; font:700 .86rem/1.35 var(--body); text-align:center; min-height:1.35em; } .cpv9-res.cpv9-bad{ color:var(--pen); }
.cpv9-slots{ display:grid; gap:5px; }
.cpv9-slots > div{ display:grid; grid-template-columns:86px minmax(0,1fr) 40px; gap:7px; align-items:center; border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:5px 8px; min-height:34px; font:600 .82rem/1.25 var(--mono); }
.cpv9-slots > div > span{ font:500 .82rem/1.25 var(--body); color:var(--graphite); } .cpv9-slots > div > b{ font:700 1rem/1 var(--mono); text-align:center; }
.cpv9-slots > div.cpv9-chg{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 16%, var(--paper)); }
.cpv9-slots > div.cpv9-def{ border-style:dashed; border-color:var(--fig-k); }
.cpv9-pair{ display:grid; gap:5px; } .cpv9-pair > div{ border:1.5px solid var(--line); border-radius:8px; padding:6px 9px; background:var(--paper); font:600 .84rem/1.4 var(--mono); } .cpv9-pair small{ display:block; font:600 .78rem/1.35 var(--body); color:var(--graphite); }
.cpv9-pair s{ opacity:.45; } .cpv9-pair mark{ background:color-mix(in srgb, var(--fig-k) 24%, var(--paper)); color:var(--ink); border-radius:3px; padding:0 2px; }
.cpv9-judge{ display:flex; gap:6px; margin:7px 0 0; } .cpv9-judge button{ flex:1 1 0; min-height:36px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); font:700 .82rem/1.15 var(--body); cursor:pointer; padding:3px; }
.cpv9-judge button.cpv9-r{ border-color:var(--ok); box-shadow:0 0 0 1px var(--ok); } .cpv9-judge button.cpv9-x{ border-color:var(--pen); box-shadow:0 0 0 1px var(--pen); }
.cpv9-tc{ margin:0; font:500 .81rem/1.5 var(--mono); background:var(--paper-2); border-radius:8px; padding:6px 9px; white-space:pre; overflow:hidden; font-variant-ligatures:none; }
.cpv9-tc mark{ background:var(--fig-s); color:#fff; border-radius:4px; padding:0 3px; font-weight:700; } .cpv9-tc .cpv9-on{ background:color-mix(in srgb, var(--fig-k) 24%, var(--paper)); font-weight:700; }
@media (prefers-reduced-motion: reduce){ .cpv9-bx{ transition:none; } }
`;
  if (!document.getElementById('cpv9-css')) { const s = document.createElement('style'); s.id = 'cpv9-css'; s.textContent = CSS; document.head.appendChild(s); }
  const cx = (...a) => a.filter(Boolean).join(' '), L = x => `<bdi dir="ltr">${x}</bdi>`, fmt = x => String(+Number(x).toPrecision(6));

  /* ── the memory picture: main's boxes on top, the function's boxes below ── */
  // step(lines, en, ar, { m: main's variables that change, f: the function's own boxes (null = it ended), r: { a: 'x' } references, out: 'printed line' })
  function tracer(m0, name) {
    const S = []; let m = Object.assign({}, m0), f = null, r = null, o = [], ended = false;
    return { S, step(on, en, ar, d = {}) {
      m = Object.assign({}, m, d.m || {}); if (d.f === null) { f = r = null; ended = true; } else if (d.f || d.r) { f = Object.assign({}, f, d.f || {}); r = Object.assign({}, r, d.r || {}); }
      if (d.nm) name = d.nm; if (d.out != null) o = o.concat(d.out);
      S.push({ on, en, ar, m, f, r, name, ended, out: o, chg: Object.keys(d.m || {}).map(k => 'm' + k).concat(Object.keys(d.f || {}).map(k => 'f' + k), Object.keys(d.r || {}).map(k => 'r' + k)) });
    } };
  }
  const val = v => v == null ? '?' : v;
  const Mem = ({ st, side }) => { const names = k => Object.keys(st.r || {}).filter(q => st.r[q] === k); return html`<div className=${cx('cpv9-mem', side && 'cpv9-side')} dir="ltr">
    <div className="cpv9-fr"><small>main</small><div className="cpv9-row">${Object.keys(st.m).map(k => html`<div key=${k} className=${cx('cpv9-bx', st.chg.includes('m' + k) && 'cpv9-chg')}>${k}${names(k).map(q => html`<u key=${q}> = ${q}</u>`)}<b>${val(st.m[k])}</b></div>`)}</div></div>
    ${st.f ? html`<div className="cpv9-fr cpv9-fn"><small>${st.name}</small><div className="cpv9-row">${Object.keys(st.r).map(k => html`<div key=${k} className="cpv9-bx cpv9-nm">${k}<b>is ${st.r[k]}</b></div>`)}${Object.keys(st.f).map(k => html`<div key=${k} className=${cx('cpv9-bx', st.chg.includes('f' + k) && 'cpv9-chg')}>${k}<b>${val(st.f[k])}</b></div>`)}</div></div>`
      : html`<div className="cpv9-fr cpv9-idle"><small>${st.name}</small><div className="cpv9-gone">${st.ended ? 'finished: its own boxes are gone' : 'not called yet: no boxes'}</div></div>`}</div>`; };
  const Out = ({ st, n = 1 }) => html`<div className="cpv9-out" dir="ltr"><small>Screen</small><div>${Array.from({ length: n }, (_, j) => html`<div key=${j}>${st.out[j] || ' '}</div>`)}</div></div>`;
  function Trace({ ar, code, S, lines = 1, top, ctl, i, side }) {
    const st = S[i];
    return html`<figure className="fig"><div className="fig-stage"><div className="cpv9-w" dir="ltr">${top}<${Code} lines=${code} on=${st.on} /><${Mem} st=${st} side=${side} />${lines > 0 && html`<${Out} st=${st} n=${lines} />`}</div></div>
      <${Cap} en=${st.en} ar=${st.ar} showAr=${ar} /><${RunBar} n=${S.length} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 1: addition, by value ── */
  const ADD = ['int addition (int a, int b)', '{ int r;', '  r = a + b;', '  return (r); }', '// in main', 'int x=5, y=3, z;', 'z = addition (x,y);', 'cout << "The result is " << z;'];
  const addS = (() => { const R = tracer({ x: null, y: null, z: null }, 'addition'), s = R.step;
    s([5], 'main starts: x = 5, y = 3. z has no value yet.', 'الـ main بدأت: x بـ 5 و y بـ 3، و z لسه من غير قيمة.', { m: { x: 5, y: 3 } });
    s([6, 0], '<b>Going in:</b> 5 is copied into a, 3 is copied into b.', 'وإحنا <b>داخلين</b>: الـ 5 اتنسخت في a والـ 3 في b.', { f: { a: 5, b: 3 } });
    s([1], 'r is a box of addition too. It has no value yet.', 'المتغير r كمان خانة جوه addition، ولسه من غير قيمة.', { f: { r: null } });
    s([2], 'r = 5 + 3 = 8. x and y were not touched.', 'الجمع طلّع 8 في r. وخانات x و y محدش لمسها.', { f: { r: 8 } });
    s([3, 6], '<b>Coming back:</b> return ends addition and gives control back to main. 8 takes the place of the call: z = 8.', 'وإحنا <b>راجعين</b>: الـ return أنهت addition ورجّعت التحكم للـ main، والـ 8 جت مكان النداء: z بقت 8.', { f: null, m: { z: 8 } });
    s([7], 'The program prints z.', 'البرنامج بيطبع z.', { out: 'The result is 8' }); return R.S; })();
  function ArgCopy({ ar }) { const [i, ctl] = useRun(addS.length, 2200); return html`<${Trace} ar=${ar} code=${ADD} S=${addS} i=${i} ctl=${ctl} />`; }

  /* ── section 2: change the copies on purpose (ours) ── */
  const CHG = ['void change(int a, int b)', '{ a = a + 10;', '  b = b * a;', '  cout << "inside: " << a', '       << " " << b << endl; }', '// in main', 'change(x, y);', 'cout << "main: " << x', '     << " " << y << endl;'];
  function MemVal({ ar }) {
    const [x, setX] = useState(2), [y, setY] = useState(3), R = tracer({ x, y }, 'change'), s = R.step, a = x + 10, b = y * a;
    s([], `Before the call there are two boxes: x = ${x} and y = ${y}.`, `قبل النداء فيه خانتين بس: x بـ ${x} و y بـ ${y}.`);
    s([6, 0], 'The call makes <b>two new boxes</b>, a and b, and copies the values into them.', 'النداء عمل <b>خانتين جداد</b> a و b ونسخ فيهم القيم.', { f: { a: x, b: y } });
    s([1], `a = ${x} + 10 = ${a}. Look at x: still ${x}.`, `خانة a بقت ${a}. وبص على x: لسه ${x}.`, { f: { a } });
    s([2], `b = ${y} * ${a} = ${b}. It uses the <b>new</b> a. y is still ${y}.`, `خانة b بقت ${b} بالـ a <b>الجديدة</b>. و y لسه ${y}.`, { f: { b } });
    s([3, 4], 'Inside the function, the copies are printed.', 'جوه الـ function بتتطبع النسخ.', { out: `inside: ${a} ${b}` });
    s([7, 8], 'Back in main: a and b are gone, and x and y <b>never changed</b>.', 'رجعنا للـ main: خانات a و b اختفت، و x و y <b>ماتغيروش خالص</b>.', { f: null, out: `main: ${x} ${y}` });
    const [i, ctl] = useRun(R.S.length, 2200), set = f => v => { f(v); ctl.reset(); };
    return html`<${Trace} ar=${ar} code=${CHG} S=${R.S} lines=${2} side=${true} i=${i} ctl=${ctl} top=${html`<div className="cpv1-nums"><${Num} l="x" v=${x} set=${set(setX)} max=${20} /><${Num} l="y" v=${y} set=${set(setY)} max=${20} /></div>`} />`;
  }

  /* ── section 4: duplicate, with and without the ampersand ── */
  const DUP = [['void duplicate (int& a,', '  int& b, int& c)', '{ a*=2;', '  b*=2;', '  c*=2; }', '// in main', 'int x=1, y=3, z=7;', 'duplicate (x, y, z);'], ['void duplicate (int a,', '  int b, int c)', '{ a*=2;', '  b*=2;', '  c*=2; }', '// in main', 'int x=1, y=3, z=7;', 'duplicate (x, y, z);']];
  const dupS = [0, 1].map(k => { const R = tracer({ x: null, y: null, z: null }, 'duplicate'), s = R.step, N = [['a', 'x', 1], ['b', 'y', 3], ['c', 'z', 7]];
    s([6], 'main has three boxes.', 'الـ main عندها تلات خانات.', { m: { x: 1, y: 3, z: 7 } });
    if (!k) s([7, 0, 1], '<b>No new boxes.</b> a, b and c become second names of x, y and z.', 'هنا <b>مفيش خانات جديدة</b>: a و b و c بقوا اسم تاني لـ x و y و z.', { r: { a: 'x', b: 'y', c: 'z' } });
    else s([7, 0, 1], 'No &amp;: <b>three new boxes</b> receive copies.', 'من غير الـ &amp; اتعملت <b>تلات خانات جديدة</b> فيها نسخ.', { f: { a: 1, b: 3, c: 7 } });
    N.forEach(([p, q, v], j) => k ? s([2 + j], `${p} = ${v} * 2 = ${v * 2}, only the copy. ${q} is still ${v}.`, `النسخة ${p} بقت ${v * 2}، بس ${q} لسه ${v}.`, { f: { [p]: v * 2 } })
      : s([2 + j], `${p} is ${q}, so <b>${q}</b> becomes ${v} * 2 = ${v * 2}.`, `الاسم ${p} هو نفسه ${q}، فـ <b>${q}</b> بقت ${v * 2}.`, { m: { [q]: v * 2 } }));
    s([], k ? 'main prints the values <b>without having been modified</b>. It compiles, and there is no message.' : 'main prints the <b>modified</b> values.', k ? 'الـ main بتطبع القيم <b>زي ما كانت</b>. البرنامج اشتغل من غير أي رسالة.' : 'الـ main بتطبع القيم <b>بعد التعديل</b>.', { f: null, out: k ? 'x=1, y=3, z=7' : 'x=2, y=6, z=14' }); return R.S; });
  function DupRef({ ar }) {
    const [k, setK] = useState(0), S = dupS[k], [i, ctl] = useRun(S.length, 2200);
    return html`<${Trace} ar=${ar} code=${DUP[k]} S=${S} i=${i} ctl=${ctl} top=${html`<${Tabs} list=${['With &', 'Without &']} i=${k} set=${j => { setK(j); ctl.reset(); }} label="Version of the header" />`} />`;
  }

  /* ── section 4: swap by value, swap by reference, and one of each (ours) ── */
  const SWP = [['void swapV(int a, int b)', '{ int t = a;', '  a = b;', '  b = t; }'], ['void swapR(int& a, int& b)', '{ int t = a;', '  a = b;', '  b = t; }'], ['void mix(int a, int& b)', '{ a = a + b;', '  b = a * 2; }']];
  const swpS = [
    (() => { const R = tracer({ x: 8, y: 3 }, 'swapV'), s = R.step; s([0], 'swapV(x, y): a and b are <b>copies</b>.', 'هنا a و b <b>نسخ</b>.', { f: { a: 8, b: 3 } }); s([1], 'Keep the old a in t.', 'احفظ a القديمة في t.', { f: { t: 8 } }); s([2], 'a takes 3.', 'خانة a خدت 3.', { f: { a: 3 } }); s([3], 'b takes 8. The copies are swapped.', 'خانة b خدت 8. النسخ اتبدلت.', { f: { b: 8 } }); s([], 'Back in main <b>nothing was swapped</b>.', 'رجعنا للـ main و<b>مفيش حاجة اتبدلت</b>.', { f: null, out: '8 3' }); return R.S; })(),
    (() => { const R = tracer({ x: 8, y: 3 }, 'swapR'), s = R.step; s([0], 'swapR(x, y): a <b>is</b> x, b <b>is</b> y.', 'هنا a <b>هي</b> x، و b <b>هي</b> y.', { r: { a: 'x', b: 'y' } }); s([1], 't = 8. Only t is a new box.', 'المتغير t خد 8، وهو الخانة الجديدة الوحيدة.', { f: { t: 8 } }); s([2], 'a = b writes 3 into <b>x</b>.', 'السطر ده كتب 3 في <b>x</b> نفسها.', { m: { x: 3 } }); s([3], 'b = t writes 8 into <b>y</b>.', 'السطر ده كتب 8 في <b>y</b> نفسها.', { m: { y: 8 } }); s([], 'Back in main <b>x and y are swapped</b>.', 'رجعنا للـ main و <b>x و y اتبدلوا</b>.', { f: null, out: '3 8' }); return R.S; })(),
    (() => { const R = tracer({ x: 4, y: 5 }, 'mix'), s = R.step; s([0], 'mix(x, y): a is a <b>copy</b> of x, b <b>is</b> y.', 'هنا a <b>نسخة</b> من x، لكن b <b>هي</b> y نفسها.', { r: { b: 'y' }, f: { a: 4 } }); s([1], 'a = 4 + 5 = 9. Only the copy changes.', 'خانة a بقت 9. دي النسخة بس.', { f: { a: 9 } }); s([2], 'b = 9 * 2 = 18, and that is <b>y</b>.', 'هنا b بقت 18، يعني <b>y</b> هي اللي بقت 18.', { m: { y: 18 } }); s([], 'Only the parameter with &amp; changed main.', 'اللي عليه &amp; بس هو اللي أثّر في الـ main.', { f: null, out: '4 18' }); return R.S; })()];
  function SwapRef({ ar }) {
    const [k, setK] = useState(0), S = swpS[k], [i, ctl] = useRun(S.length, 2200);
    return html`<${Trace} ar=${ar} code=${SWP[k]} S=${S} i=${i} ctl=${ctl} top=${html`<${Tabs} list=${['swapV', 'swapR', 'mix']} i=${k} set=${j => { setK(j); ctl.reset(); }} label="Function" />`} />`;
  }

  /* ── section 5: prevnext ── */
  const PN = ['void prevnext (int x,', '  int& prev, int& next)', '{ prev = x-1;', '  next = x+1; }', '// in main', 'int x=100, y, z;', 'prevnext (x, y, z);'];
  function PrevNext({ ar }) {
    const [x, setX] = useState(100), R = tracer({ x: null, y: null, z: null }, 'prevnext'), s = R.step, code = PN.map((l, j) => j === 5 ? `int x=${x}, y, z;` : l);
    s([5], 'y and z have no value yet, and that is fine.', 'المتغيرين y و z لسه من غير قيمة، ودي مش مشكلة.', { m: { x } });
    s([6, 0, 1], 'The function gets <b>its own x</b> (a copy). prev is y, next is z.', 'الـ function خدت <b>x خاصة بيها</b> (نسخة). أما prev فهي y، و next هي z.', { r: { prev: 'y', next: 'z' }, f: { x } });
    s([2], `prev = ${x}-1 stores ${x - 1} in <b>y</b>.`, `أول نتيجة ${x - 1} اتخزنت في <b>y</b>.`, { m: { y: x - 1 } });
    s([3], `next = ${x}+1 stores ${x + 1} in <b>z</b>.`, `تاني نتيجة ${x + 1} اتخزنت في <b>z</b>.`, { m: { z: x + 1 } });
    s([], 'A void function, no return, and <b>two results</b> came out.', 'الـ function نوعها void ومفيهاش return، وطلع منها <b>نتيجتين</b>.', { f: null, out: `Previous=${x - 1}, Next=${x + 1}` });
    const [i, ctl] = useRun(R.S.length, 2300);
    return html`<${Trace} ar=${ar} code=${code} S=${R.S} i=${i} ctl=${ctl} top=${html`<div className="cpv1-nums"><${Num} l="x" v=${x} min=${1} max=${200} by=${1} set=${v => { setX(v); ctl.reset(); }} /></div>`} />`;
  }

  /* ── section 6: default values fill what the call did not send ── */
  const DF = [{ h: 'int divide (int a, int b=2)', p: [['int a'], ['int b=2', 2]], calls: [[12], [20, 4]], n: 'divide', f: v => [`${v[0]}/${v[1]}`, Math.trunc(v[0] / v[1])] }, { h: 'int vol(int l,int w=2,int h=3)', p: [['int l'], ['int w=2', 2], ['int h=3', 3]], calls: [[4], [4, 5], [4, 5, 6]], n: 'vol', f: v => [v.join('*'), v[0] * v[1] * v[2]] }];
  function Defaults({ ar }) {
    const [k, setK] = useState(0), [c, setC] = useState(0), F = DF[k], A = F.calls[c], S = [], v = [], call = `${F.n}(${A.join(',')})`;
    S.push({ v: [], cur: -1, en: `The call sends <b>${A.length}</b> value${A.length > 1 ? 's' : ''}. The function has ${F.p.length} parameters.`, ar: `النداء باعت <b>${A.length === 1 ? 'قيمة واحدة' : A.length === 2 ? 'قيمتين' : 'تلات قيم'}</b>، والـ function عندها ${F.p.length === 2 ? 'اتنين' : 'تلاتة'} parameters.` });
    F.p.forEach((p, j) => { const sent = j < A.length; v.push(sent ? A[j] : p[1]); S.push({ v: v.slice(), cur: j,
      en: sent ? `Fill from the left: <code>${p[0]}</code> takes ${A[j]}.${p[1] != null ? ' The default is <b>ignored</b>.' : ''}` : `Nothing was sent for <code>${p[0]}</code>, so <b>the default ${p[1]} is used</b>.`,
      ar: sent ? `املا من الشمال: القيمة ${A[j]} راحت لـ <code>${p[0]}</code>.${p[1] != null ? ' والـ default <b>اتلغى</b>.' : ''}` : `مفيش حاجة اتبعتت هنا، فـ <b>الـ default اللي هو ${p[1]} اشتغل</b>.` }); });
    const [e, res] = F.f(v); S.push({ v, cur: 9, res: `${call} = ${e} = ${res}`, en: `Now the function runs and returns <b>${res}</b>.`, ar: `دلوقتي الـ function بتشتغل وبترجّع <b>${res}</b>.` });
    const [i, ctl] = useRun(S.length, 2000), st = S[i];
    return html`<figure className="fig"><div className="fig-stage"><div className="cpv9-w" dir="ltr"><${Tabs} list=${['divide', 'vol (ours)']} i=${k} set=${j => { setK(j); setC(0); ctl.reset(); }} label="Function" />
      <div className="cpv9-calls">${F.calls.map((a, j) => html`<button key=${j} aria-pressed=${String(j === c)} onClick=${() => { setC(j); ctl.reset(); }}>${F.n}(${a.join(',')})</button>`)}</div>
      <${Code} lines=${[F.h]} /><div style=${{ height: '7px' }}></div>
      <div className="cpv9-slots">${F.p.map((p, j) => { const on = j < st.v.length, d = on && j >= A.length; return html`<div key=${j} className=${cx(st.cur === j && 'cpv9-chg', d && 'cpv9-def')}>${p[0]}<span>${!on ? 'waiting' : d ? 'default value' : 'from the call'}</span><b>${on ? st.v[j] : '?'}</b></div>`; })}</div>
      <p className="cpv9-res">${st.res || ' '}</p></div></div>
      <${Cap} en=${st.en} ar=${st.ar} showAr=${ar} /><${RunBar} n=${S.length} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 7: how the compiler chooses. m: 'ok' the chosen version, 'no' cannot be it, 'amb' as good as the other ── */
  const OV = [
    { tab: 'square', v: ['int square (int x)', 'double square (double y)'], c: [
      { q: 'square(7)', w: [['ok', 'one int: exact match'], ['no', 'would need int to double']], res: 'square of integer 7 is 49', en: '7 is an <b>int</b>, so the int version runs.', ar: 'الـ 7 نوعها <b>int</b>، فنسخة الـ int هي اللي بتشتغل.' },
      { q: 'square(7.5)', w: [['no', 'would need double to int'], ['ok', 'one double: exact match']], res: 'square of double 7.5 is 56.25', en: '7.5 is a <b>double</b>, so the double version runs.', ar: 'الـ 7.5 نوعها <b>double</b>، فنسخة الـ double هي اللي بتشتغل.' }] },
    { tab: 'operate', v: ['int operate (int a, int b)', 'float operate (float a,', 'float b)'], join: true, c: [
      { q: '(x,y)', w: [['ok', 'two ints: exact match, a*b'], ['no', 'would need two conversions']], res: '5*2 = 10', en: 'x=5 and y=2 are <b>ints</b>: this version <b>multiplies</b>.', ar: 'المتغيرين x و y نوعهم <b>int</b>: النسخة دي <b>بتضرب</b>.' },
      { q: '(n,m)', w: [['no', 'would need two conversions'], ['ok', 'two floats: exact match, a/b']], res: '5.0/2.0 = 2.5', en: 'n=5.0 and m=2.0 are <b>floats</b>: this version <b>divides</b>.', ar: 'المتغيرين n و m نوعهم <b>float</b>: النسخة دي <b>بتقسم</b>.' },
      { q: '(5,2.5f)', w: [['amb', 'fits 5, must convert 2.5f'], ['amb', 'fits 2.5f, must convert 5']], bad: 'Compile error: ambiguous call', en: 'One int and one float: <b>neither version fits better</b> ‡.', ar: 'واحد int وواحد float: <b>مفيش نسخة أحسن من التانية</b> ‡.' },
      { q: '(5.0,2.0)', w: [['amb', 'must convert both'], ['amb', 'must convert both']], bad: 'Compile error: ambiguous call', en: '5.0 written directly is a <b>double</b>, not a float ‡.', ar: 'الرقم 5.0 لما يتكتب كده بيبقى <b>double</b> مش float ‡.' }] },
    { tab: 'sum', v: ['int sum (int x, int y)', 'string sum (string x,', 'string y)'], join: true, c: [
      { q: 'sum(3,4)', w: [['ok', 'two ints: exact match'], ['no', 'an int is not a string']], res: '3 + 4 = 7', en: 'Two ints: the int version adds.', ar: 'اتنين int: نسخة الـ int بتجمع.' },
      { q: "sum('a','b')", w: [['ok', 'char becomes int: 97 and 98'], ['no', 'a char is not a string']], res: '97 + 98 = 195', en: 'Single quotes = <b>char</b>. It goes to the int version as its ASCII code ‡.', ar: 'الـ single quotes يعني <b>char</b>، فبيروح لنسخة الـ int بالـ ASCII بتاعه ‡.' },
      { q: 'sum("a","b")', w: [['no', 'text is not an int'], ['ok', 'text goes to string']], res: '"a" + "b" = ab', en: 'Double quotes = <b>text</b>. In the string version + joins ‡.', ar: 'الـ double quotes يعني <b>نص</b>، وعلامة الـ + في نسخة الـ string بتلزق ‡.' }] }];
  function OverPick({ ar }) {
    const [k, setK] = useState(0), [c, setC] = useState(0), O = OV[k], C = O.c[c], vs = O.join ? [O.v[0], O.v[1] + '\n    ' + O.v[2]] : O.v;
    return html`<figure className="fig"><div className="fig-stage"><div className="cpv9-w" dir="ltr"><${Tabs} list=${OV.map(x => x.tab)} i=${k} set=${j => { setK(j); setC(0); }} label="Overloaded function" />
      <div className="cpv9-calls">${O.c.map((x, j) => html`<button key=${j} aria-pressed=${String(j === c)} aria-label=${'Call ' + O.tab + ' ' + x.q} onClick=${() => setC(j)}>${x.q}</button>`)}</div>
      <div className="cpv9-vs">${vs.map((v, j) => html`<div key=${j} className=${'cpv9-v cpv9-' + C.w[j][0]}><code>${v}</code><span>${C.w[j][0] === 'ok' ? '✓ ' : C.w[j][0] === 'amb' ? '? ' : '✗ '}${C.w[j][1]}</span></div>`)}</div>
      <p className=${cx('cpv9-res', C.bad && 'cpv9-bad')}>${C.bad || C.res}</p></div></div>
      <${Cap} en=${C.en} ar=${C.ar} showAr=${ar} /></figure>`;
  }

  /* ── section 7: legal overloading or not? cross out what does not count and compare the signatures ── */
  const SG = [
    { h: [['int', 'f(int)', ''], ['int', 'f(int, int)', '']], ok: 1, en: 'Different <b>number</b> of parameters.', ar: '<b>عدد</b> الـ parameters مختلف.' },
    { h: [['int', 'f(int)', ''], ['double', 'f(int)', '']], ok: 0, en: '<b>Only the return type</b> differs, and it is not in the signature: compile error.', ar: '<b>نوع الـ return بس</b> هو المختلف، وده مش من الـ signature: يبقى compile error.' },
    { h: [['int', 'f(int)', ''], ['double', 'f(double)', '']], ok: 1, en: 'Different <b>types</b> of parameters.', ar: '<b>أنواع</b> الـ parameters مختلفة.' },
    { h: [['int', 'f(int)', 'a'], ['int', 'f(int)', 'b']], ok: 0, en: '<b>Only the parameter name</b> differs. The compiler does not look at names ‡.', ar: '<b>اسم الـ parameter بس</b> هو المختلف، والـ compiler مش بيبص على الأسماء ‡.' },
    { h: [['void', 'f(int, double)', ''], ['void', 'f(double, int)', '']], ok: 1, en: 'Different <b>order</b> of types.', ar: '<b>ترتيب</b> الأنواع مختلف.' }];
  function SigCheck({ ar }) {
    const [k, setK] = useState(0), [g, setG] = useState({}), P = SG[k], p = g[k], full = h => h[0] + ' ' + (h[2] ? h[1].replace(')', ' ' + h[2] + ')') : h[1]);
    return html`<figure className="fig"><div className="fig-stage"><div className="cpv9-w" dir="ltr">
      <div className="cpv9-calls">${SG.map((_, j) => html`<button key=${j} aria-pressed=${String(j === k)} aria-label=${'Pair ' + (j + 1)} onClick=${() => setK(j)}>${j + 1}</button>`)}</div>
      <div className="cpv9-pair">${P.h.map((h, j) => html`<div key=${j}>${p == null ? full(h) : html`<span><s>${h[0]}</s> <mark>${h[1]}</mark>${h[2] && html`<s> ${h[2]}</s>`}</span>`}<small>${p == null ? 'function ' + (j + 1) : 'signature: ' + h[1]}</small></div>`)}</div>
      <div className="cpv9-judge">${[['Legal overloading', 1], ['Compile error', 0]].map(([n, v]) => html`<button key=${n} className=${p == null ? '' : v === P.ok ? 'cpv9-r' : v === p ? 'cpv9-x' : ''} aria-pressed=${String(p === v)} onClick=${() => setG(Object.assign({}, g, { [k]: v }))}>${n}</button>`)}</div></div></div>
      <${Cap} en=${p == null ? 'Can both functions be in the same program? Choose.' : (p === P.ok ? 'Right. ' : 'No. ') + P.en} ar=${p == null ? 'ينفع الاتنين يبقوا في نفس البرنامج؟ اختار.' : (p === P.ok ? 'صح. ' : 'لأ. ') + P.ar} showAr=${ar} /></figure>`;
  }

  /* ── section 9: the lab program ── */
  const CV = ['int cal_area(int)', 'int cal_area(int, int)', 'double cal_area(double)'];
  function CalArea({ ar }) {
    const [r, setR] = useState(5), circ = fmt(3.14 * r * r), S = [
      { j: 2, c: 'cal_area(rad)', w: `one float, rad = ${r}`, res: `3.14*${r}*${r} = ${circ}`, out: 'Circle Area = ' + circ, en: 'rad is a <b>float</b>. It widens to <b>double</b>, so the circle version runs ‡.', ar: 'المتغير rad نوعه <b>float</b>، فبيروح لنسخة الـ <b>double</b> يعني الدايرة ‡.' },
      { j: 1, c: 'cal_area(8, 4)', w: 'two ints', res: '8*4 = 32', out: 'Area of Rectangle = 32', en: '<b>Two ints</b>: only the rectangle version has two parameters.', ar: '<b>اتنين int</b>: نسخة المستطيل بس هي اللي بتاخد اتنين.' },
      { j: 0, c: 'cal_area(12)', w: 'one int', res: '12*12 = 144', out: 'Area of Square = 144', en: '<b>One int</b>: the square version. (The wide gaps made by \\t and setw(20) are not drawn.)', ar: '<b>واحد int</b>: نسخة المربع. (المسافات الواسعة بتاعة الـ tab والـ setw مش مرسومة.)' }];
    const [i, ctl] = useRun(S.length, 2600), st = S[i];
    return html`<figure className="fig"><div className="fig-stage"><div className="cpv9-w" dir="ltr"><div className="cpv1-nums"><${Num} l="radius" v=${r} min=${1} max=${20} set=${v => { setR(v); ctl.reset(); }} /></div>
      <${Code} lines=${[st.c + ';  // ' + (i ? st.w : 'one float')]} on=${[0]} /><div style=${{ height: '6px' }}></div>
      <div className="cpv9-vs">${CV.map((v, j) => html`<div key=${j} className=${'cpv9-v cpv9-' + (j === st.j ? 'ok' : 'no')}><code>${v}</code><span>${['square: l*l', 'rectangle: L*W', 'circle: pi*radius*radius'][j]}${j === st.j ? ', here ' + st.res : ''}</span></div>`)}</div>
      <${Out} st=${{ out: S.slice(0, i + 1).map(x => x.out) }} n=${3} /></div></div>
      <${Cap} en=${st.en} ar=${st.ar} showAr=${ar} /><${RunBar} n=${S.length} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 11: the template minimum: the compiler puts a real type in place of T ── */
  const TM = [{ q: 'minimum(7, 3)', t: 'int', a: '7', b: '3', less: false, r: '3' }, { q: 'minimum(2.5, 4.1)', t: 'double', a: '2.5', b: '4.1', less: true, r: '2.5' }, { q: "minimum('d', 'b')", t: 'char', a: "'d'", b: "'b'", less: false, r: 'b', x: 1 }, { q: 'minimum(3, 4.5)', bad: 1 }];
  function Tmpl({ ar }) {
    const [k, setK] = useState(0), C = TM[k], S = C.bad ? [
      { en: '3 says T is <b>int</b>, 4.5 says T is <b>double</b>.', ar: 'الـ 3 بتقول إن T هي <b>int</b>، والـ 4.5 بتقول <b>double</b>.' }, { bad: 1, en: 'T cannot be both: <b>compile error</b>. Write <code>minimum(3.0, 4.5)</code> ‡.', ar: 'مينفعش T تبقى الاتنين: <b>compile error</b>. اكتب <code>minimum(3.0, 4.5)</code> ‡.' }] : [
      { en: 'You wrote <b>one</b> function, for a general type T.', ar: 'إنت كتبت function <b>واحدة</b> لنوع عام اسمه T.' }, { t: 1, en: `The two arguments are <b>${C.t}</b>, so the compiler puts ${C.t} in place of T ‡.`, ar: `الاتنين نوعهم <b>${C.t}</b>، فالـ compiler حط النوع ده مكان T ‡.` },
      { t: 1, on: C.less ? [2, 3] : [2, 4, 5], res: `returns ${C.r}`, en: `Is ${C.a} &lt; ${C.b}? <b>${C.less ? 'Yes: return a' : 'No: return b'}</b>.${C.x ? ' b comes before d in ASCII ‡.' : ''}`, ar: `الشرط طلع <b>${C.less ? 'true، فرجّع a' : 'false، فرجّع b'}</b>.${C.x ? ' حرف b قبل d في الـ ASCII ‡.' : ''}` }];
    const [i, ctl] = useRun(S.length, 2400), st = S[i], T = html`<mark>${st.t ? C.t : 'T'}</mark>`, on = st.on || [];
    const row = (j, x) => html`<div key=${j} className=${on.includes(j) ? 'cpv9-on' : ''}>${x}</div>`;
    return html`<figure className="fig"><div className="fig-stage"><div className="cpv9-w" dir="ltr"><div className="cpv9-calls">${TM.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => { setK(j); ctl.reset(); }}>${x.q}</button>`)}</div>
      <div className="cpv9-tc">${row(0, st.t ? '// made by the compiler' : 'template <class T>')}${row(1, html`<span>${T} minimum(${'\n  '}${T} a, ${T} b)</span>`)}${row(2, '{ if (a < b)')}${row(3, '    return a;')}${row(4, '  else')}${row(5, '    return b; }')}</div>
      <p className=${cx('cpv9-res', st.bad && 'cpv9-bad')}>${st.bad ? 'T = int or T = double?' : st.res ? C.q + ' ' + st.res : ' '}</p></div></div>
      <${Cap} en=${st.en} ar=${st.ar} showAr=${ar} /><${RunBar} n=${S.length} i=${i} ctl=${ctl} /></figure>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'cp-argcopy': ArgCopy, 'cp-memval': MemVal, 'cp-dupref': DupRef, 'cp-swapref': SwapRef, 'cp-prevnext': PrevNext, 'cp-defaults': Defaults, 'cp-overpick': OverPick, 'cp-sigcheck': SigCheck, 'cp-calarea': CalArea, 'cp-minimum': Tmpl });
})();
