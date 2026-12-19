// Head First chapter for Software Quality Assurance Lecture 9 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Software maintenance: definition and life-cycle stage, cost (40-70%, chart 67%), reasons / aims / needs, the four types
// (tags, nature, goal, timing, when to choose), shares of the effort, evolution, problems and solutions, the process
// flowchart (four phases, their attributes, the "No" arrow), Sheet 1 as written answers, and the midterm 2026/27 questions.
// Every fact comes from the lecture's notes; analogies, tricks and practice sums are marked as ours. Numbers checked with node:
// 2+5+6+5+7+8 = 33, 33+67 = 100; 50+25+21+4 = 100; 600,000 × 0.67 = 402,000; 66,000 ÷ 0.33 = 200,000;
// 400 × 0.21 = 84, 400 × 0.04 = 16; 10 fixes × 20-50% = 2 to 5 new faults.
// The quiz's key for "maximum cost and effort" was preventive; the lecture's own figure says perfective 50%, preventive 4%.
(function () {
  const H = window.HF; H.chapters.qa = H.chapters.qa || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';
  const T9 = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;

  if (!document.getElementById('hf-css-qa9')) {
    const s = document.createElement('style'); s.id = 'hf-css-qa9';
    s.textContent = `
.hfb .hf-qa9-tbl{ border-collapse:collapse; width:100%; font:500 13.5px/1.22 var(--body); color:var(--ink); }
.hfb .hf-qa9-tbl th, .hfb .hf-qa9-tbl td{ border:1px solid var(--hf-line); padding:5px 5px; text-align:start; vertical-align:middle; }
.hfb .hf-qa9-tbl th{ background:var(--hf-grey); font-weight:800; }
.hfb .hf-qa9-tbl.tight{ font-size:13px; } .hfb .hf-qa9-tbl.tight th, .hfb .hf-qa9-tbl.tight td{ padding:5px 4px; }
.hfb .hf-qa9-num{ display:grid; gap:7px; }
.hfb .hf-qa9-num > div{ display:grid; grid-template-columns:32px 1fr; gap:9px; align-items:center; border:1.5px solid var(--hf-line); border-radius:8px; padding:7px 9px; background:var(--paper); font-size:14.5px; line-height:1.34; color:var(--ink); }
.hfb .hf-qa9-num > div > i{ display:grid; place-items:center; width:30px; height:30px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 15px/1 var(--body); font-style:normal; }
.hfb .hf-qa9-num b{ font-weight:600; }
.hfb .hf-qa9-stair{ display:grid; gap:4px; }
.hfb .hf-qa9-stair span{ border:1.5px solid var(--hf-line); border-radius:6px; background:var(--paper); font:600 13px/1.2 var(--body); padding:6px 8px; color:var(--ink); width:max-content; }
.hfb .hf-qa9-stair span.on{ background:var(--hf-k); border-color:var(--hf-k); color:var(--paper); font-weight:800; }
.hfb .hf-qa9-split{ display:flex; height:44px; border:2px solid var(--hf-line); border-radius:8px; overflow:hidden; font:800 14px/1.1 var(--body); }
.hfb .hf-qa9-split span{ display:grid; place-items:center; text-align:center; color:var(--ink); background:var(--hf-grey); }
.hfb .hf-qa9-split span.m{ background:var(--hf-k); color:var(--paper); }
.hfb .hf-qa9-types{ display:grid; gap:7px; }
.hfb .hf-qa9-types > div{ display:grid; grid-template-columns:30px 1fr; gap:9px; align-items:center; border:2px solid var(--hf-line); border-radius:9px; padding:7px 10px; background:var(--paper); }
.hfb .hf-qa9-types i{ font:800 26px/1 var(--body); font-style:normal; color:var(--hf-k); text-align:center; }
.hfb .hf-qa9-types b{ display:block; font:800 16px/1.15 var(--body); color:var(--ink); }
.hfb .hf-qa9-types small{ display:block; font:500 13.5px/1.25 var(--body); color:var(--graphite); margin-top:2px; }
.hfb .hf-qa9-tag{ display:flex; align-items:center; gap:10px; border-bottom:4px solid var(--hf-line); padding-bottom:7px; }
.hfb .hf-qa9-tag > i{ font:800 46px/.85 var(--body); font-style:normal; color:transparent; -webkit-text-stroke:2px var(--hf-k); }
.hfb .hf-qa9-tag small{ display:block; font:700 13.5px/1.2 var(--body); color:var(--hf-k); margin-top:3px; }
.hfb .hf-qa9-chips{ display:flex; flex-wrap:wrap; gap:6px; }
.hfb .hf-qa9-chips span{ font:700 13.5px/1.2 var(--body); border:1.5px solid var(--hf-line); border-radius:999px; padding:5px 10px; background:var(--paper); color:var(--ink); }
.hfb .hf-qa9-chips span:nth-child(odd){ background:color-mix(in srgb, var(--hf-k) 12%, var(--paper)); }
.hfb .hf-qa9-bars{ display:grid; gap:7px; }
.hfb .hf-qa9-bars > div{ display:grid; grid-template-columns:82px 1fr 42px; gap:7px; align-items:center; font:700 13.5px/1 var(--body); color:var(--ink); }
.hfb .hf-qa9-bars u{ display:block; height:24px; border-radius:5px; background:var(--hf-grey2); text-decoration:none; overflow:hidden; }
.hfb .hf-qa9-bars u i{ display:block; height:100%; background:color-mix(in srgb, var(--hf-k) 50%, var(--paper)); }
.hfb .hf-qa9-bars .top u i{ background:var(--hf-k); }
.hfb .hf-qa9-bars b{ font:800 14px/1 var(--mono); text-align:end; }
.hfb .hf-qa9-calc{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:7px; background:var(--paper); }
.hfb .hf-qa9-tabs{ display:flex; gap:4px; }
.hfb .hf-qa9-tabs button{ flex:1 1 0; min-width:0; font:800 13.5px/1 var(--body); min-height:30px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-qa9-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-qa9-pr{ font:500 14.5px/1.36 var(--body); margin:0; color:var(--ink); min-height:4em; }
.hfb .hf-qa9-pr b{ font-weight:700; }
.hfb .hf-qa9-in{ width:110px; box-sizing:border-box; height:34px; font:700 16px/1 var(--mono); text-align:center; border:1.5px solid var(--faint); border-radius:6px; background:var(--paper); color:var(--ink); }
.hfb .hf-qa9-in.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); } .hfb .hf-qa9-in.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-qa9-sol{ font:600 13px/1.45 var(--mono); color:var(--ink); background:var(--hf-grey); border-left:3px solid var(--hf-k); padding:5px 8px; margin:0; direction:ltr; text-align:left; }
.hfb .hf-qa9-sol b{ color:var(--hf-k); }
.hfb .hf-qa9-ord{ display:grid; gap:5px; }
.hfb .hf-qa9-ord button{ display:flex; align-items:center; gap:8px; text-align:start; font:600 14px/1.25 var(--body); padding:6px 8px; min-height:40px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-qa9-ord button i{ flex:none; display:inline-grid; place-items:center; width:24px; height:24px; border-radius:50%; font:800 13px/1 var(--body); font-style:normal; background:var(--hf-grey2); color:var(--ink); }
.hfb .hf-qa9-ord button.on i{ background:var(--hf-hand); color:var(--paper); }
.hfb .hf-qa9-ord button.ok{ border-color:var(--ok); } .hfb .hf-qa9-ord button.no{ border-color:var(--hf-red); }
.hfb .hf-qa9-rip{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:7px; background:var(--paper); }
.hfb .hf-qa9-rip .g{ display:grid; grid-template-columns:repeat(3, 1fr); gap:6px; direction:ltr; }
.hfb .hf-qa9-rip button{ min-height:36px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); font:700 13.5px/1 var(--body); cursor:pointer; }
.hfb .hf-qa9-rip button.src{ background:var(--hf-hand); border-color:var(--hf-hand); color:var(--paper); }
.hfb .hf-qa9-rip button.hit{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 14%, var(--paper)); }
.hfb .hf-qa9-rip p{ margin:0; font:500 13.5px/1.35 var(--body); color:var(--ink); min-height:2.7em; }
.hfb .hf-qa9-draw{ border:2px solid var(--hf-line); border-radius:8px; background:var(--paper); padding:4px; }
.hfb .hf-qa9-draw svg{ display:block; width:100%; height:auto; }
.hfb .hf-qa9-paper{ border:1.5px solid var(--hf-line); border-radius:4px; background:var(--paper); padding:9px 11px; box-shadow:4px 4px 0 var(--hf-grey2); font-size:14.5px; line-height:1.38; color:var(--ink); display:grid; gap:5px; }
.hfb .hf-qa9-paper p{ margin:0; } .hfb .hf-qa9-paper b{ font-weight:600; }
.hfb .hf-qa9-ask{ font:700 15px/1.3 var(--body); margin:0; color:var(--ink); border-left:4px solid var(--hf-k); padding-left:9px; }
.hfb .hf-qa9-ask small{ display:block; font:700 12.5px/1 var(--body); font-size:13px; color:var(--graphite); margin-bottom:4px; }
.hfb .hf-qa9-rec{ display:grid; gap:0; }
.hfb .hf-qa9-rec > div{ display:grid; grid-template-columns:18px 1fr 130px; gap:6px; padding-right:2px; align-items:center; border-bottom:1px dotted var(--faint); padding:4px 0; font:500 13.5px/1.25 var(--body); color:var(--ink); }
.hfb .hf-qa9-rec > div > i{ font:800 14px/1 var(--body); font-style:normal; color:var(--hf-k); }
.hfb .hf-qa9-rec input{ width:128px; box-sizing:border-box; height:32px; font:700 13px/1 var(--mono); text-align:center; border:1.5px solid var(--faint); border-radius:6px; background:var(--paper); color:var(--ink); direction:ltr; padding:0 3px; }
.hfb .hf-qa9-rec input.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); } .hfb .hf-qa9-rec input.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hf-ar .hf-qa9-tbl, .hf-ar .hf-qa9-num > div, .hf-ar .hf-qa9-types small, .hf-ar .hf-qa9-tag small, .hf-ar .hf-qa9-chips span, .hf-ar .hf-qa9-split, .hf-ar .hf-qa9-pr, .hf-ar .hf-qa9-ord button, .hf-ar .hf-qa9-rip p, .hf-ar .hf-qa9-paper, .hf-ar .hf-qa9-ask, .hf-ar .hf-qa9-ask small, .hf-ar .hf-qa9-rec > div{ font-family:"IBM Plex Sans Arabic", var(--body); }
.hf-ar .hf-qa9-num > div, .hf-ar .hf-qa9-paper{ font-size:14px; line-height:1.55; } .hf-ar .hf-qa9-pr{ line-height:1.55; font-size:14px; }
.hf-ar .hf-qa9-ask{ border-left:0; padding-left:0; border-right:4px solid var(--hf-k); padding-right:9px; font-weight:600; line-height:1.5; }
`;
    document.head.appendChild(s);
  }

  // big letter + name + the slide's tag, at the top of each type's page
  const Tag = ({ l, name, tag }) => html`<div className="hf-qa9-tag hf-in"><i>${l}</i><div><h2 className="hf-h1">${name}</h2><small dir="ltr" style=${{ textAlign: 'start' }}>${tag}</small></div></div>`;

  const Num = ({ items }) => html`<div className="hf-qa9-num hf-in">${items.map((x, j) => html`<div key=${j}><i>${j + 1}</i><span>${T9(x)}</span></div>`)}</div>`;

  // an exam question, then the model answer on "paper" once the reader has tried
  const Ask = ({ src, children }) => html`<p className="hf-qa9-ask hf-in"><small>${src}</small>${children}</p>`;
  const Paper = ({ lines }) => html`<div className="hf-qa9-paper hf-in">${lines.map((x, j) => html`<p key=${j}>${T9(x)}</p>`)}</div>`;

  // Be the calculator: type a number, check it, or see the working
  function Calc({ id, probs }) {
    const ar = useAr();
    const [k, setK] = H.K.useSlot(id, 0);
    const p = probs[k];
    const [val, setVal] = H.K.useSlot(id + ':v' + k, '');
    const [c, setC] = H.K.useSlot(id + ':c' + k, false);
    const clean = String(val).replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[٫]/g, '.').replace(/[,\s٬]/g, '');
    const ok = clean !== '' && Math.abs(Number(clean) - p.ans) < 1e-6;
    return html`<div className="hf-qa9-calc hf-in">
      <div className="hf-qa9-tabs" dir="ltr" role="group" aria-label="Problems">${probs.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => setK(j)} aria-label=${'Problem ' + (j + 1)}>${j + 1}</button>`)}</div>
      <p className="hf-qa9-pr">${T9(ar ? p.ar : p.en)}</p>
      <div className="hf-row">
        <input className=${'hf-qa9-in' + (c ? (ok ? ' ok' : ' no') : '')} type="text" inputMode="decimal" autoComplete="off" spellCheck="false" aria-label=${ar ? 'إجابتك' : 'Your answer'} value=${val} onChange=${e => { setVal(e.target.value); if (c) setC(false); }} />
        <button className="hf-btn solid" onClick=${() => setC(true)} disabled=${clean === ''}>${ar ? 'صحّح' : 'Check'}</button>
        <button className="hf-btn" onClick=${() => { setVal(p.show); setC(true); }}>${ar ? 'ورّيني الحل' : 'Show me'}</button>
      </div>
      ${c && html`<p className="hf-score" style=${{ margin: 0 }}>${ok ? (ar ? 'صح!' : 'Right!') : (ar ? 'لأ، بص على الحل:' : 'Not quite. The working:')}</p>`}
      ${c && html`<div className="hf-qa9-sol hf-in">${p.sol.map((l, j) => html`<div key=${j}>${T9(l)}</div>`)}</div>`}
    </div>`;
  }

  // Put the flowchart's boxes in order
  const ORD = ['Determine maintenance objective', 'Program understanding', 'Generate particular maintenance proposal', 'Account for ripple effect', 'Testing', 'Pass testing?'];
  const SH = [3, 1, 5, 0, 4, 2];
  function Order() {
    const ar = useAr();
    const [seq, setSeq] = H.K.useSlot('ord', []);
    const [c, setC] = H.K.useSlot('ord:c', false);
    const tap = j => { setC(false); const at = seq.indexOf(j); setSeq(at >= 0 ? seq.slice(0, at) : seq.concat(j)); };
    const right = seq.filter((j, pos) => SH[j] === pos).length;
    return html`<div className="hf-in">
      <div className="hf-qa9-ord" dir="ltr">${SH.map((st, j) => { const pos = seq.indexOf(j); const cls = (pos >= 0 ? 'on' : '') + (c && pos >= 0 ? (st === pos ? ' ok' : ' no') : '');
        return html`<button key=${j} className=${cls} onClick=${() => tap(j)} aria-pressed=${String(pos >= 0)}><i>${pos >= 0 ? pos + 1 : '?'}</i><span>${ORD[st]}</span></button>`; })}</div>
      <div className="hf-row" style=${{ marginTop: '7px' }}>
        <button className="hf-btn solid" disabled=${seq.length < 6} onClick=${() => setC(true)}>${ar ? 'صحّح الترتيب' : 'Check my order'}</button>
        <button className="hf-btn" onClick=${() => { setSeq([0, 1, 2, 3, 4, 5].map(n => SH.indexOf(n))); setC(true); }}>${ar ? 'ورّيني الترتيب' : 'Show the order'}</button>
        ${c && html`<span className="hf-score">${ar ? html`<bdi>${right} / 6</bdi> صح` : right + ' / 6 right'}</span>`}
      </div></div>`;
  }

  // Ripple effect (our own little shop): change one part and see every part that has to be checked again
  const MODS = ['Login', 'Profile', 'Prices', 'Cart', 'Invoice', 'Reports'];
  const USED = { Login: ['Profile', 'Cart'], Prices: ['Cart'], Cart: ['Invoice'], Invoice: ['Reports'], Profile: [], Reports: [] };
  const reach = m => { const s = new Set(), go = x => USED[x].forEach(y => { if (!s.has(y)) { s.add(y); go(y); } }); go(m); return MODS.filter(x => s.has(x)); };
  function Ripple() {
    const ar = useAr();
    const [m, setM] = H.K.useSlot('rip', null);
    const hit = m ? reach(m) : [];
    return html`<div className="hf-qa9-rip hf-in">
      <div className="g">${MODS.map(x => html`<button key=${x} className=${x === m ? 'src' : hit.includes(x) ? 'hit' : ''} aria-pressed=${String(x === m)} onClick=${() => setM(x)}>${x}</button>`)}</div>
      <p>${!m ? (ar ? 'دوس على جزء تغيّره وشوف مين هيتأثر.' : 'Tap a part to change it and see what it touches.')
        : hit.length ? (ar ? html`غيّرت <bdi dir="ltr"><b>${m}</b></bdi>، يبقى لازم تراجع كمان: <bdi dir="ltr"><b>${hit.join(', ')}</b></bdi>.` : html`You changed <b>${m}</b>. Check these too: <b>${hit.join(', ')}</b>.`)
        : (ar ? html`غيّرت <bdi dir="ltr"><b>${m}</b></bdi>، ومفيش جزء تاني معتمد عليه. التغيير ده stable.` : html`You changed <b>${m}</b>. No other part depends on it: a stable change.`)}</p>
    </div>`;
  }

  // the flowchart exactly as you draw it in the exam: boxes, phase labels, attributes on the right, the "No" arrow
  function Draw() {
    const F = { fill: 'var(--ink)' }, L = { stroke: 'var(--ink)', fill: 'none' }, R = { stroke: 'var(--hf-red)', fill: 'none' };
    const B = [[8, 52, ['Determine', 'maintenance', 'objective'], ['Correct program error', 'Add new capabilities', 'Delete obsolete features', 'Optimization']],
      [92, 38, ['Program', 'understanding'], ['Complexity', 'Documentation', 'Self-descriptiveness']],
      [162, 52, ['Generate particular', 'maintenance', 'proposal'], ['Extensibility']],
      [246, 38, ['Account for', 'ripple effect'], ['Stability']],
      [316, 28, ['Testing'], ['Testability']]];
    const cx = 92, x0 = 26, w = 132;
    const head = (x, y, st) => html`<path d=${`M${x - 5},${y - 8} L${x},${y} L${x + 5},${y - 8}`} style=${st} strokeWidth="2" strokeLinejoin="round" />`;
    return html`<div className="hf-qa9-draw hf-in" dir="ltr"><svg viewBox="0 0 322 432" role="img" aria-label="Maintenance process flowchart: objective, understanding, proposal, ripple effect, testing, pass testing; No returns to the objective, Yes exits" fontFamily="var(--body)">
      ${B.map(([y, h, t, a], j) => { const mid = y + h / 2; return html`<g key=${j}>
        <rect x=${x0} y=${y} width=${w} height=${h} rx="4" style=${{ fill: 'color-mix(in srgb, var(--hf-k) 14%, var(--paper))', stroke: 'var(--ink)' }} strokeWidth="1.8" />
        ${t.map((s, i) => html`<text key=${i} x=${cx} y=${mid + 4.5 + (i - (t.length - 1) / 2) * 15} textAnchor="middle" fontSize="13.5" fontWeight="700" style=${F}>${s}</text>`)}
        ${a.map((s, i) => { const ay = mid + (i - (a.length - 1) / 2) * 16; return html`<g key=${i}><path d=${`M${x0 + w},${mid} L174,${ay}`} style=${L} strokeWidth="1" /><text x="177" y=${ay + 4.5} fontSize="13" fontWeight="500" style=${F}>${s}</text></g>`; })}
        <path d=${`M${cx},${y + h} V${j < 4 ? B[j + 1][0] : 360}`} style=${L} strokeWidth="1.8" />${head(cx, j < 4 ? B[j + 1][0] : 360, L)}
        ${j < 4 && html`<text x=${cx + 9} y=${(y + h + B[j + 1][0]) / 2 + 4.5} fontSize="13" fontWeight="700" style=${{ fill: 'var(--hf-hand)' }}>Phase ${j + 1}</text>`}
      </g>`; })}
      <path d=${`M${cx},360 L${cx + 62},383 L${cx},406 L${cx - 62},383 Z`} style=${{ fill: 'var(--paper)', stroke: 'var(--ink)' }} strokeWidth="1.8" />
      <text x=${cx} y="387.5" textAnchor="middle" fontSize="13" fontWeight="700" style=${F}>Pass testing?</text>
      <path d=${`M${cx - 62},383 H10 V34 H${x0}`} style=${R} strokeWidth="2.4" /><path d=${`M${x0 - 8},29 L${x0},34 L${x0 - 8},39`} style=${R} strokeWidth="2.4" strokeLinejoin="round" />
      <text x="14" y="401" fontSize="14" fontWeight="800" style=${{ fill: 'var(--hf-red)' }}>No</text>
      <path d=${`M${cx},406 V428`} style=${L} strokeWidth="1.8" />${head(cx, 428, L)}
      <text x=${cx + 9} y="424" fontSize="14" fontWeight="800" style=${{ fill: 'var(--ok)' }}>Yes: exit</text>
    </svg></div>`;
  }

  // Recall: write the missing word (always the English term, as in the exam)
  function Recall({ rows }) {
    const ar = useAr();
    const [v, setV] = H.K.useSlot('rec', {});
    const [c, setC] = H.K.useSlot('rec:c', false);
    const n = s => String(s || '').toLowerCase().replace(/[^a-z0-9]/g, '');
    const ok = j => [].concat(rows[j][2]).some(a => n(a) === n(v[j]));
    return html`<div className="hf-in"><div className="hf-qa9-rec">${rows.map((r, j) => html`<div key=${j}><i>${j + 1}</i><span>${T9(ar ? r[1] : r[0])}</span>
        <input type="text" autoComplete="off" autoCapitalize="none" spellCheck="false" aria-label=${(ar ? 'إجابة ' : 'Answer ') + (j + 1)} className=${c && v[j] ? (ok(j) ? 'ok' : 'no') : ''} value=${v[j] || ''} onChange=${e => { setV(Object.assign({}, v, { [j]: e.target.value })); setC(false); }} /></div>`)}</div>
      <div className="hf-row" style=${{ marginTop: '8px' }}>
        <button className="hf-btn solid" disabled=${!Object.keys(v).length} onClick=${() => setC(true)}>${ar ? 'صحّح' : 'Check'}</button>
        <button className="hf-btn" onClick=${() => { const a = {}; rows.forEach((r, j) => { a[j] = [].concat(r[2])[0]; }); setV(a); setC(true); }}>${ar ? 'ورّيني الإجابات' : 'Show the answers'}</button>
        ${c && html`<span className="hf-score" dir="ltr">${rows.filter((_, j) => ok(j)).length} / ${rows.length}</span>`}
      </div></div>`;
  }

  H.chapters.qa[9] = {
    title: 'Software Maintenance', kicker: 'Chapter 9', run: 'software maintenance',
    ar: { title: 'الـ Software Maintenance', kicker: 'الفصل 9', run: 'الـ software maintenance' },
    pages(K, kit) {
      const { H1, H2, P, UL, Hand, Def, Code, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, T } = K;
      const A = kit.lang === 'ar';
      const t = (en, ar) => A ? ar : en;
      const X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 9);
      const arL = (window.AR && window.AR.qa && window.AR.qa.lectures && window.AR.qa.lectures[9]) || {};
      const arQuiz = arL.quiz || [], arExtra = arL.extra || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' own questions (quiz items with src), with the site's Arabic why for each choice
      const q = re => { const i = lec.quiz.findIndex(x => x.src && re.test(strip(x.q))); return i < 0 ? {} : { q: lec.quiz[i], why: arQuiz[i] }; };
      const mq = (id, re) => { const r = q(re); return html`<${MCQ} id=${id} q=${r.q} why=${r.why} />`; };
      // the site's practice questions (no src)
      const pq = (id, re) => { const i = (lec.extra || []).findIndex(x => !x.src && re.test(strip(x.q))); return i < 0 ? null : html`<${MCQ} id=${id} q=${lec.extra[i]} why=${arExtra[i]} />`; };
      const page = (el, o) => Object.assign({ el }, o || {});
      const exam = t('Exam corner', 'ركن الامتحان');
      const sheet = t('Sheet 1 · written question', 'من Sheet 1 · سؤال مقالي');
      const tryIt = t('Write yours first, then show mine', 'اكتب إجابتك الأول، وبعدين ورّيني');

      return [
        // 0 · how this chapter works (faces the opener)
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${P} small=${true}>${X('Last chapter <b>Six Sigma</b> chased defects down to 3.4 per million. But even a very good product gets delivered to real users, on machines that change, with wishes that change. This chapter is about everything that happens <b>after delivery</b>.',
            'في الفصل اللي فات الـ <b>Six Sigma</b> فضل ورا الـ defects لحد 3.4 في المليون. بس حتى الـ product الممتاز بيتسلّم لمستخدمين حقيقيين، على أجهزة بتتغير، وطلباتهم بتتغير. الفصل ده عن كل اللي بيحصل <b>بعد التسليم</b>.')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises.</b> You will sort, match, order, calculate and fill in words right on the page.', '<b>حل التمارين.</b> هتصنّف وتوصّل وترتّب وتحسب وتكتب كلمات على الصفحة نفسها.')}</span></div>
            <div className="row"><span>${K.ICON.exam}</span><span>${X('<b>Written answers.</b> Sheet 1 is solved near the end the way you would write it in an essay exam, with a <b>drawing</b>.', '<b>إجابات مقالية.</b> الـ Sheet 1 محلول قرب الآخر زي ما هتكتبه في الامتحان المقالي، ومعاه <b>رسمة</b>.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps. This lecture had <b>six questions</b> in the midterm 2026/27.', '<b>خلّي بالك!</b> دي فخاخ الامتحان. والمحاضرة دي جه منها <b>6 أسئلة</b> في ميدترم 2026/27.')}</span></div>
            <div className="row"><span className="mk">‡</span><span>${t('marks a point that is not on the slides.', 'معناها نقطة مش موجودة في السلايدز.')}</span></div>
            <div className="row"><span className="hf-hand" style=${{ fontSize: '20px' }}>${t('ours', 'من عندنا')}</span><span>${t('marks our own analogies, tricks and practice numbers.', 'معناها تشبيهات وحيل وأرقام تدريب مننا، مش من السلايدز.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('Tap the page edges, swipe, or use the arrow keys to turn pages.', 'اضغط على طرف الصفحة، أو اسحب، أو استخدم الأسهم عشان تقلّب.')}</${Hand}>
        `, { sec: t('Before we start', 'قبل ما نبدأ') }),

        // 1 · opener
        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">9</span><span className="t">${A ? html`الفصل التاسع<br/>Software Quality` : html`Chapter nine<br/>Software Quality`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('You Shipped It. Now What?', 'سلّمته؟ لسه الشغل مخلصش')}</${H1}>
            <p className="hf-hand" style=${{ marginTop: '4px' }}>${t('software maintenance', 'الـ software maintenance')}</p></div>
          <${Talk} who="dev">${t('Delivered! We are done. I am going on holiday.', 'سلّمنا! خلصنا خلاص. أنا رايح أجازة.')}</${Talk}>
          <${Talk} who="cust" flip=${true}>${t('Hi! The login fails, my new phone does not open it, and could it be dark?', 'أهلًا! الـ login مش شغال، والموبايل الجديد مش بيفتحه، وممكن يبقى dark mode؟')}</${Talk}>
          <${P} small=${true}>${X('One message, <b>three different kinds</b> of maintenance. By the end of this chapter you will name each one at a glance.', 'رسالة واحدة فيها <b>3 أنواع مختلفة</b> من الـ maintenance. وعلى آخر الفصل هتعرف كل نوع من أول نظرة.')}</${P}>
          <${P} small=${true}>${X('Coming up: where <b>two thirds</b> of the money goes, the <b>four types</b>, and the <b>process flowchart</b> you may be asked to draw.', 'اللي جاي: <b>تلتين</b> الفلوس بيروحوا فين، و<b>الأنواع الأربعة</b>، والـ <b>process flowchart</b> اللي ممكن تتطلب منك ترسمها.')}</${P}>
        `, { sec: t('Meet maintenance', 'اتعرّف على الـ maintenance') }),

        // 2 · definition and the misperception
        page(html`
          <${H1}>${t('So what is it?', 'يعني إيه maintenance؟')}</${H1}>
          <${Def}>${X('<b>Software maintenance</b> is the <b>modification of a software product after delivery</b> to <b>correct faults</b>, to <b>improve performance</b> or other attributes.',
            'الـ <b>software maintenance</b> هي <b>تعديل الـ software product بعد التسليم (after delivery)</b> عشان <b>نصلّح الـ faults</b>، أو <b>نحسّن الـ performance</b> أو أي صفات تانية.')}</${Def}>
          <${Hand} arrow="up" red=${true}>${t('the two words you must write: AFTER DELIVERY', 'أهم كلمتين تكتبهم: after delivery')}</${Hand}>
          <${P} small=${true}>${X('Or shorter: the general process of <b>changing a system after it has been delivered</b>.', 'أو باختصار: العملية العامة لـ <b>تغيير الـ system بعد ما اتسلّم</b>.')}</${P}>
          <${Grow} />
          <${Box} kind="watch"><p className="hf-p small">${X('<b>Common misperception</b>: maintenance merely means <b>fixing defects</b>. No. It also covers <b>new requirements</b>, <b>new environments</b> and <b>improvements</b>.',
            '<b>فكرة غلط منتشرة</b>: إن الـ maintenance مجرد <b>تصليح defects</b>. لأ. دي بتشمل كمان <b>requirements جديدة</b>، و<b>بيئات جديدة</b>، و<b>تحسينات</b>.')}</p></${Box}>
          <${Talk} who="bug">${t('Sure, I get all the fame. But I am only part of the story.', 'أنا اللي واخد الشهرة كلها. بس أنا جزء من الحكاية.')}</${Talk}>
        `),

        // 3 · the last stage of the life cycle
        page(html`
          <${H2}>${t('The last step of the stairs', 'آخر درجة في السلم')}</${H2}>
          <${P} small=${true}>${X('Maintenance is the <b>last stage of the software life cycle</b>. The slide draws the stages as steps going down:', 'الـ maintenance هي <b>آخر مرحلة في الـ software life cycle</b>. والسلايد راسمة المراحل زي سلم نازل:')}</${P}>
          <div className="hf-qa9-stair hf-in" dir="ltr">${['Requirements analysis and specification', 'System design', 'Implementation and unit test', 'Integration and system test', 'Operation and maintenance'].map((x, j) => html`<span key=${j} className=${j === 4 ? 'on' : ''} style=${{ marginLeft: j * 16 + 'px' }}>${x}</span>`)}</div>
          <${P} small=${true}>${X('After the <b>release</b>, this phase keeps the software <b>up to date</b> with <b>environment changes</b> and <b>changing user requirements</b>.', 'بعد الـ <b>release</b>، المرحلة دي بتخلّي الـ software <b>up to date</b> مع <b>تغيّرات البيئة</b> و<b>الـ user requirements اللي بتتغير</b>.')}</${P}>
          <${Grow} />
          <${Box} kind="watch"><p className="hf-p small">${X('Maintenance can only happen <b>efficiently</b> if the <b>earlier phases are done properly</b>. Last does not mean separate.', 'الـ maintenance مش هتتم <b>بكفاءة</b> غير لو <b>المراحل اللي قبلها اتعملت صح</b>. يعني كونها الأخيرة مش معناه إنها منفصلة.')}</p></${Box}>
          <${Hand} tilt=${true}>${t('Ours: a house with bad plumbing plans is expensive to repair for ever.', 'من عندنا: البيت اللي سباكته متخططة غلط، تصليحه هيفضل غالي على طول.')}</${Hand}>
        `),

        // 4 · interview
        page(html`
          <${Interview} title=${t('Maintenance speaks out', 'الـ Maintenance بتتكلم')} sub=${t("This week's interview: the phase nobody brags about.", 'حوار الأسبوع: المرحلة اللي محدش بيتفاخر بيها.')} lines=${A ? [
            ['المذيع', 'بيقولوا إنك مجرد تصليح bugs.'],
            ['Maintenance', 'الفكرة الغلط دي تاني! أنا <b>أي تغيير</b> في الـ system بعد ما اتسلّم.'],
            ['المذيع', 'وبتشتغلي إمتى؟'],
            ['Maintenance', '<b>بعد التسليم</b>. أنا آخر مرحلة في الـ life cycle.'],
            ['المذيع', 'يعني شغلك قليل؟'],
            ['Maintenance', 'بالعكس. أنا باخد حوالي <b><bdi dir="ltr">40–70%</bdi></b> من تكلفة الـ life cycle كله.'],
            ['المذيع', 'وإيه اللي بيصعّب شغلك؟'],
            ['Maintenance', 'لما المراحل اللي قبلي تتعمل وحش، ولما أفتح كود كاتبه حد تاني ومحدش وثّقه.'],
            ['المذيع', 'وهدفك في الآخر؟'],
            ['Maintenance', 'إن الـ system <b>يفضل محقق الـ user requirements</b>.']
          ] : [
            ['Head First', 'They say you are just bug fixing.'],
            ['Maintenance', 'That misperception again! I am <b>any change</b> to a system after it has been delivered.'],
            ['Head First', 'When do you work?'],
            ['Maintenance', '<b>After delivery</b>. I am the last stage of the life cycle.'],
            ['Head First', 'So there is not much left for you?'],
            ['Maintenance', 'The opposite. I consume about <b>40–70%</b> of the cost of the entire life cycle.'],
            ['Head First', 'What makes your job hard?'],
            ['Maintenance', 'Earlier phases done badly, and opening code that somebody else wrote and nobody documented.'],
            ['Head First', 'And your goal in the end?'],
            ['Maintenance', 'That the system <b>continues to satisfy user requirements</b>.']
          ]} />
        `),

        // 5 · the cost
        page(html`
          <${Box} kind="brain"><p className="hf-p small">${t('Out of every 100 pounds a system costs in its whole life, how many are spent on coding? And how many after delivery? Guess two numbers.', 'من كل 100 جنيه بيتصرفوا على system طول عمره، كام بيروح للـ coding؟ وكام بيتصرف بعد التسليم؟ خمّن رقمين.')}</p></${Box}>
          <${H1}>${t('Follow the money', 'امشي ورا الفلوس')}</${H1}>
          <div className="hf-qa9-split hf-in" dir="ltr"><span style=${{ width: '33%' }}>33%</span><span className="m" style=${{ width: '67%' }}>Maintenance 67%</span></div>
          <${UL} items=${A ? [
            'الـ maintenance بتاخد حوالي <b><bdi dir="ltr">40–70%</bdi></b> من تكلفة الـ life cycle كله.',
            'والـ pie chart في السلايد <bdi dir="ltr">(Schach 2002)</bdi> بيدّيها <b>67%</b>، حوالي <b>التلتين</b>.',
            'وكل مراحل الـ development مع بعض <b>33%</b>، والـ <b>coding 5%</b> بس.'
          ] : [
            'Maintenance consumes about <b>40–70%</b> of the cost of the entire life cycle.',
            'The slide\'s pie chart (Schach 2002) gives it <b>67%</b>, about <b>two thirds</b>.',
            'All the development phases together: <b>33%</b>. <b>Coding is only 5%</b>.'
          ]} />
          <${Talk} who="dev">${t('Five? I thought I WAS the cost!', 'خمسة بس؟ ده أنا كنت فاكر التكلفة كلها أنا!')}</${Talk}>
          <${Grow} />
          <${Hand} red=${true}>${X('text says 40–70%, chart says 67%: write both', 'الكلام بيقول <bdi dir="ltr">40–70%</bdi> والـ chart بيقول <bdi dir="ltr">67%</bdi>: اكتب الاتنين')}</${Hand}>
        `, { sec: t('The cost', 'التكلفة') }),

        // 6 · the cost figure
        page(html`
          <${H2}>${t('Where the money goes', 'الفلوس بتروح فين')}</${H2}>
          <${Fig} name="qa-mt-cost" />
        `),

        // 7 · match the shares
        page(html`
          <${Box} kind="pencil" title=${t('Rebuild the pie', 'ركّب الـ pie من تاني')}><p className="hf-p small">${t('Tap a phase, then its share of the life-cycle cost.', 'وصّل كل مرحلة بنسبتها من التكلفة.')}</p></${Box}>
          <${Match} id="pie" left=${['Requirements', 'Specifications, Coding', 'Design', 'Unit testing', 'Integration', 'Maintenance']}
            right=${['6%', '67%', '2%', '8%', t('5% each', 'كل واحدة 5%'), '7%']} answer=${[2, 4, 0, 5, 3, 1]} />
          <${Code} lines=${['2+5+6+5+7+8 = 33%   33+67 = 100%']} />
          <${Grow} />
          <${Hand} tilt=${true}>${X('Trick (ours): 2, 5, 6, 5, 7, 8, then the giant 67.', 'حيلة من عندنا: <bdi dir="ltr">2, 5, 6, 5, 7, 8</bdi> وبعدهم 67.')}</${Hand}>
        `),

        // 8 · reasons
        page(html`
          <${H1}>${t('Three reasons to maintain', 'تلات أسباب للـ maintenance')}</${H1}>
          <${P} small=${true}>${t('Nobody touched the code, yet it stopped being good enough. Why?', 'محدش لمس الكود، ومع ذلك مبقاش كفاية. ليه؟')}</${P}>
          <${Num} items=${A ? [
            'مع الوقت الـ <b>requirements الأصلية ممكن تتغير</b> عشان تعبّر عن احتياجات العميل.',
            'فيه <b>errors ما اتكشفتش وقت الـ development</b> بتظهر وقت الاستخدام ولازم تتصلّح.',
            'بتظهر <b>تكنولوجيا جديدة</b>، زي hardware جديد أو operating system جديد.'
          ] : [
            'Over time the <b>original requirements may change</b> to reflect the customer\'s needs.',
            '<b>Errors undetected during development</b> may be found during use and require correction.',
            '<b>New technologies</b> are introduced, such as new hardware or a new operating system.'
          ]} />
          <${Grow} />
          <${Talk} who="bug">${t('I hid through the whole development. Real users found me in a day.', 'استخبيت طول الـ development. المستخدمين لقوني في يوم.')}</${Talk}>
          <${Talk} who="os" flip=${true}>${t('And I just released a new version. Sorry!', 'وأنا لسه منزّل version جديدة. معلش!')}</${Talk}>
        `, { sec: t('Why maintain?', 'ليه الـ maintenance؟') }),

        // 9 · aims
        page(html`
          <${H1}>${t('Four aims', 'أربع أهداف')}</${H1}>
          <${Num} items=${A ? [
            '<b>نصلّح (correct)</b> الـ errors.',
            '<b>نحسّن (enhance)</b> الـ software بتغيير الـ functions بتاعته.',
            '<b>نحدّث (update)</b> الـ software.',
            '<b>نكيّف (adapt)</b> الـ software عشان يتعامل مع تغيّرات البيئة.'
          ] : [
            'To <b>correct</b> errors.',
            'To <b>enhance</b> the software by changing its functions.',
            'To <b>update</b> the software.',
            'To <b>adapt</b> the software to cope with changes in the environment.'
          ]} />
          <${Hand} tilt=${true}>${X('Trick (ours): CUE-A. Correct, Update, Enhance, Adapt.', 'حيلة من عندنا: <bdi dir="ltr">CUE-A</bdi>، يعني <bdi dir="ltr">Correct, Update, Enhance, Adapt</bdi>.')}</${Hand}>
          <${Grow} />
          <${Box} kind="watch"><p className="hf-p small">${X('Don\'t mix the lists. <b>Reasons</b> (3) are what <i>happened</i>: requirements changed, errors appeared, technology moved. <b>Aims</b> (4) are what you <i>want</i>: correct, enhance, update, adapt.',
            'متلخبطش بين القايمتين. الـ <b>reasons</b> (3) هي اللي <i>حصل</i>، والـ <b>aims</b> (4) هي اللي <i>عايزينه</i>.')}</p></${Box}>
        `),

        // 10 · needed for
        page(html`
          <${H2}>${t('Maintenance is needed to...', 'محتاجين الـ maintenance عشان...')}</${H2}>
          <${UL} items=${A ? [
            '<b>نصلّح الـ errors</b>',
            'نمشي مع تغيّر الـ <b>user requirements</b> بمرور الوقت',
            'نمشي مع تغيّر الـ <b>hardware/software environment</b>',
            'نحسّن الـ <b>system efficiency</b>',
            'نعمل <b>optimize للكود</b> عشان يشتغل أسرع',
            'نعدّل الـ <b>components</b>',
            'نشيل أي <b>side effects</b> مش مرغوب فيها'
          ] : [
            '<b>correct errors</b>',
            'follow changes in <b>user requirements</b> with time',
            'follow changes in the <b>hardware/software environment</b>',
            'improve <b>system efficiency</b>',
            '<b>optimize the code</b> to run faster',
            '<b>modify the components</b>',
            'eliminate any unwanted <b>side effects</b>'
          ]} />
          <${Def}>${X('So maintenance is needed to ensure that <b>the system continues to satisfy user requirements</b>.', 'يعني الـ maintenance مطلوبة عشان نضمن إن <b>الـ system يفضل محقق الـ user requirements</b>.')}</${Def}>
          <${Hand} arrow="up" red=${true}>${t('if you forget the seven, write this sentence', 'لو نسيت السبعة، اكتب الجملة دي')}</${Hand}>
          <${Grow} />
          <${Talk} who="lens" flip=${true}>${t('Only the first of the seven is bug fixing. So much for "just fixing defects".', 'من السبعة، أول واحدة بس هي تصليح bugs. فين بقى "مجرد تصليح defects"؟')}</${Talk}>
        `),

        // 11 · sort the reasons
        page(html`
          <${Box} kind="pencil"><p className="hf-p small">${X('Which reason is behind each request? <b>R</b> = requirements changed, <b>E</b> = undetected error, <b>T</b> = new technology.', 'إيه السبب ورا كل طلب؟ <b>R</b> يعني requirements اتغيرت، و<b>E</b> يعني error ما اتكشفش، و<b>T</b> يعني تكنولوجيا جديدة.')}</p></${Box}>
          <${Sort} id="why" bins=${[['R', t('Requirements changed', 'الـ requirements اتغيرت')], ['E', t('Undetected error', 'فيه error ما اتكشفش')], ['T', t('New technology', 'تكنولوجيا جديدة')]]} items=${A ? [
            ['الفاتورة بتجمع المبلغ غلط', 1],
            ['نزل operating system جديد', 2],
            ['العميل عايز دلوقتي يدفع بالتقسيط', 0],
            ['الشركة اشترت servers جديدة', 2],
            ['زرار بيوقّع البرنامج، ومحدش جرّبه قبل كده', 1],
            ['الشركة فتحت فرع برّه وعايزة لغة تانية', 0]
          ] : [
            ['The invoice adds up the total wrongly', 1],
            ['A new operating system is released', 2],
            ['The customer now wants payment by instalments', 0],
            ['The company buys new servers', 2],
            ['A button nobody had tested crashes the program', 1],
            ['The company opens abroad and wants a second language', 0]
          ]} />
          <${Grow} />
          <${Hand} tilt=${true}>${t('The little cases are ours; the three reasons are the slide\'s.', 'المواقف دي من عندنا، والتلات أسباب من السلايد.')}</${Hand}>
        `),

        // 12 · four types, one line each
        page(html`
          <${H1}>${t('Four types', 'أربع أنواع')}</${H1}>
          <${P} small=${true}>${X('The slide gives every type a <b>nickname</b>. Learn the pair:', 'السلايد مدّية كل نوع <b>لقب</b>. احفظهم مع بعض:')}</${P}>
          <div className="hf-qa9-types hf-in">${[
            ['Corrective', 'Bug fixing', 'حاجة بايظة ونصلّحها'], ['Adaptive', 'Porting and migration', 'البيئة اتغيرت ونتكيّف معاها'],
            ['Perfective', 'Enhancements and scalability', 'المستخدم عايز أحسن وأكتر'], ['Preventive', 'Documentation enhancements', 'نسبق المشاكل الجاية']
          ].map((x, j) => html`<div key=${j}><i>${j + 1}</i><div><b dir="ltr" style=${{ textAlign: 'start' }}>${x[0]}</b><small>${A ? html`<bdi dir="ltr">${x[1]}</bdi><br/>${x[2]}` : html`${x[1]}<br/>${['something is broken, fix it', 'the environment changed, follow it', 'users want more and better', 'act before the problem comes'][j]}`}</small></div></div>`)}</div>
          <${Grow} />
          <${Box} kind="brain"><p className="hf-p small">${t('Go back to the customer\'s message on the first page: login fails, new phone, dark mode. Which type is each?', 'ارجع لرسالة العميل في أول الفصل: الـ login مش شغال، وموبايل جديد، وdark mode. كل واحدة أنهي نوع؟')}</p></${Box}>
        `, { sec: t('The four types', 'الأنواع الأربعة') }),

        // 13 · corrective
        page(html`
          <${Tag} l="1" name="Corrective" tag="Bug fixing" />
          <${Def}>${X('Taking existing code and <b>correcting a fault</b> that makes the code deviate from its <b>documented requirements</b>.', 'ناخد كود موجود و<b>نصلّح fault</b> مخلّيه يحيد عن الـ <b>documented requirements</b>.')}</${Def}>
          <${UL} items=${A ? [
            'بيركز على الـ bug fixing والـ errors اللي اتبلّغ عنها.',
            'الـ defects غالبًا لازم تتصلّح <b>فورًا أو في القريب</b>.',
            'أمثلة: <b>login failure</b>، ولينك بايظ <b>(broken link)</b>، وأخطاء حسابات <b>(calculation errors)</b>.'
          ] : [
            'It focuses on bug fixing and on fixing reported errors.',
            'Defects generally need correcting <b>immediately or in the near future</b>.',
            'Examples: <b>login failure, broken link, calculation errors</b>.'
          ]} />
          <${Box} kind="watch"><p className="hf-p small">${X('Fixing a fault has a <b>20–50% chance of introducing another fault</b>. Fix 10 faults and you may add 2 to 5 new ones.', 'تصليح fault فيه <b>احتمال <bdi dir="ltr">20–50%</bdi> إنه يدخّل fault تاني</b>. يعني لو صلّحت 10، ممكن تزوّد من 2 لـ 5 جداد.')}</p></${Box}>
          <${Grow} />
          <${Talk} who="bug">${t('Please fix me. My cousins are waiting for a way in.', 'صلّحني والنبي. ولاد عمي مستنيين مدخل.')}</${Talk}>
        `),

        // 14 · adaptive
        page(html`
          <${Tag} l="2" name="Adaptive" tag="Porting and migration" />
          <${Def}>${X('Making changes to existing software to <b>accommodate a changing environment</b>.', 'نغيّر في software موجود عشان <b>يتماشى مع بيئة بتتغير</b>.')}</${Def}>
          <${UL} items=${A ? [
            'أمثلة: <b>OS updates</b> و<b>hardware upgrades</b>.',
            'السلايد كمان بتقول إنه بيكيّف الكود الموجود عشان يقدّم <b>features وfunctionality جديدة</b>، وغالبًا كجزء من <b>release جديد</b> ومجهود development أكبر.'
          ] : [
            'Examples: <b>OS updates</b> and <b>hardware upgrades</b>.',
            'The slide also says it adapts existing code to provide <b>new features and functionality</b>, typically as part of a <b>new release</b> and a larger development effort.'
          ]} />
          <${Talk} who="os">${t('New version of me, new rules. Can your app still run?', 'نزلت version جديدة مني بقواعد جديدة. برنامجك لسه هيشتغل؟')}</${Talk}>
          <${Grow} />
          <${Box} kind="watch"><p className="hf-p small">${X('"New features" on this slide can pull you to the wrong type. Ask <b>who started it</b>: ‡ the <b>environment</b> → adaptive. The <b>user\'s requirements</b> → perfective.', 'جملة "new features" في السلايد دي ممكن توقّعك في النوع الغلط. اسأل <b>مين اللي بدأ</b>: ‡ لو <b>البيئة</b> يبقى adaptive، ولو <b>الـ user requirements</b> يبقى perfective.')}</p></${Box}>
        `),

        // 15 · perfective
        page(html`
          <${Tag} l="3" name="Perfective" tag="Enhancements and scalability" />
          <${Def}>${X('Implementing <b>new or changed user requirements</b> that concern <b>functional enhancements</b>.', 'ننفذ <b>user requirements جديدة أو اتغيرت</b> ليها علاقة بـ <b>functional enhancements</b>.')}</${Def}>
          <${UL} items=${A ? [
            'بيشمل كل مجهود لتحسين <b>جودة</b> الـ software: الـ <b>reliability</b> والـ <b>efficiency</b>، وإعادة ترتيب الكود عشان يبقى مفهوم أكتر.',
            'أمثلة: <b>إضافة features جديدة أو dark mode</b>، ودعم <b>كذا لغة</b>.'
          ] : [
            'Includes all efforts to improve the <b>quality</b> of the software: <b>reliability</b>, <b>efficiency</b>, and restructuring the code to make it easier to understand.',
            'Examples: <b>adding new features or dark mode</b>, supporting <b>multiple languages</b>.'
          ]} />
          <${Talk} who="cust">${t('Nothing is broken. I just want it better.', 'مفيش حاجة بايظة. أنا بس عايزه أحسن.')}</${Talk}>
          <${Grow} />
          <${Box} kind="watch"><p className="hf-p small">${X('Midterm 2026/27: "restructuring code to make it easier to read <b>without changing its functionality</b>" was a <b>wrong</b> choice. Right: enhancing <b>performance, speed, or adding new features</b>.', 'في ميدترم 2026/27، اختيار "إعادة ترتيب الكود عشان يتقري أسهل <b>من غير ما الـ functionality تتغير</b>" كان <b>غلط</b> للـ perfective. والصح: تحسين الـ <b>performance والسرعة أو إضافة features جديدة</b>.')}</p></${Box}>
        `),

        // 16 · preventive
        page(html`
          <${Tag} l="4" name="Preventive" tag="Documentation enhancements" />
          <${Def}>${X('<b>Anticipating future problems</b> and improving <b>maintainability</b>, with techniques like documenting, commenting or even re-implementing some part.', 'إننا <b>نتوقع المشاكل الجاية</b> ونحسّن الـ <b>maintainability</b>، بحاجات زي الـ documenting والـ commenting أو حتى نعيد تنفيذ جزء.')}</${Def}>
          <${UL} items=${A ? [
            'مشهور أكتر باسم <b>software re-engineering</b>: الـ system القديم بيبقى هو الـ <b>specification للجديد</b>.',
            'أمثلة: <b>performance monitoring</b> و<b>security audits</b>.'
          ] : [
            'More commonly known as <b>software re-engineering</b>: the old system starts as the <b>specification for the new system</b>.',
            'Examples: <b>performance monitoring</b>, <b>security audits</b>.'
          ]} />
          <${Hand} tilt=${true}>${t('Ours: changing the car\'s oil before the engine smokes.', 'من عندنا: بتغيّر زيت العربية قبل ما الموتور يدخّن.')}</${Hand}>
          <${Grow} />
          <${Box} kind="watch"><p className="hf-p small">${X('Midterm 2026/27: the main focus of preventive is modifying software to detect and correct <b>latent faults before they become actual errors</b>. Latent (hidden) → preventive. Already failing → corrective.', 'في ميدترم 2026/27: الـ main focus بتاع الـ preventive إننا نعدّل الـ software عشان نلاقي ونصلّح الـ <b>latent faults قبل ما تبقى errors فعلية</b>. لو latent (مستخبي) يبقى preventive، ولو بيفشل خلاص يبقى corrective.')}</p></${Box}>
        `),

        // 17 · exam words
        page(html`
          <${H2}>${t('One word gives it away', 'كلمة واحدة بتفضح النوع')}</${H2}>
          <table className="hf-qa9-tbl hf-in"><thead><tr><th>${t('You read...', 'لو قريت...')}</th><th>${t('You answer', 'جاوب')}</th></tr></thead><tbody>
            ${[['bug, fault, failure', 'كلمات bug أو fault أو failure', 'Corrective'], ['new OS, new hardware, new platform', 'حاجة جديدة: OS أو hardware أو platform', 'Adaptive'], ['new feature, speed, quality', 'إضافة feature أو سرعة أو جودة', 'Perfective'], ['future problems, latent faults, re-engineering', 'مشاكل جاية أو latent faults أو re-engineering', 'Preventive']].map(r => html`<tr key=${r[2]}><td>${A ? r[1] : r[0]}</td><td style=${{ fontWeight: 800 }}><bdi dir="ltr">${r[2]}</bdi></td></tr>`)}
          </tbody></table>
          ${mq('m-os', /compatible with a new version of an operating system/i)}
        `),

        // 18 · the types game
        page(html`
          <${H2}>${t('Try it: which type is it?', 'جرّب: دي أنهي نوع؟')}</${H2}>
          <${Fig} name="qa-mt-types" />
        `),

        // 19 · fireside chat
        page(html`
          <${Fireside} sub=${t('Tonight: Corrective and Preventive, the fireman and the inspector.', 'قعدة الليلة: الـ Corrective والـ Preventive، المطافي والمفتش.')} />
          <${Chat} names=${['Corrective', 'Preventive']} lines=${A ? [
            [0, 'أنا باجي <b>بعد ما المشكلة تحصل</b>. الناس بتنده عليا وهي بتصوّت.'],
            [1, 'وأنا باجي <b>قبل ما تظهر</b>. لو شغلي مظبوط، محدش بينده أصلًا.'],
            [0, 'أنا <b>reactive</b>: بصلّح defects وerrors.'],
            [1, 'وأنا <b>proactive</b>: بقلل الـ risks الجاية.'],
            [0, 'أنا باخد <b>21%</b> من المجهود. وإنت <b>4%</b> بس!'],
            [1, 'أصغر نصيب فعلًا. بس إنت كل تصليحة عندك فيها <bdi dir="ltr">20–50%</bdi> إنها تدخّل fault جديد.'],
            [0, 'وإيه عدّة الشغل بتاعتك؟'],
            [1, 'الـ documenting والـ commenting والـ performance monitoring والـ security audits.']
          ] : [
            [0, 'I come <b>after issues occur</b>. People call me screaming.'],
            [1, 'I come <b>before issues emerge</b>. If I do it well, nobody calls.'],
            [0, 'I am <b>reactive</b>: I fix defects and errors.'],
            [1, 'I am <b>proactive</b>: I reduce future risks.'],
            [0, 'I get <b>21%</b> of the effort. You get <b>4%</b>!'],
            [1, 'The smallest share, true. But each of your fixes has a 20–50% chance of adding a new fault.'],
            [0, 'So what are your tools?'],
            [1, 'Documenting, commenting, performance monitoring, security audits.']
          ]} />
        `),

        // 20 · compare and choose
        page(html`
          <${H2}>${t('The four, side by side', 'الأربعة جنب بعض')}</${H2}>
          <table className="hf-qa9-tbl tight hf-in" dir="ltr"><thead><tr><th>Type</th><th>Primary goal</th><th>Timing</th><th>Choose it for</th></tr></thead><tbody>
            ${[['Corrective', 'Fix defects and errors', 'After issues occur', 'Critical failure'], ['Adaptive', 'Maintain compatibility', 'When the environment changes', 'Environment change'], ['Perfective', 'Improve features and performance', 'Strategic planning cycles', 'Growth opportunity'], ['Preventive', 'Reduce future risks', 'Before issues emerge', 'Future risk']].map(r => html`<tr key=${r[0]}>${r.map((c, j) => html`<td key=${j} style=${j ? null : { fontWeight: 800 }}>${c}</td>`)}</tr>`)}
          </tbody></table>
          <${UL} items=${A ? [
            'الـ <b>Reactive</b>: الـ <b>corrective</b> والـ <b>adaptive</b>. حاجة حصلت خلاص.',
            'الـ <b>Proactive</b>: الـ <b>perfective</b> والـ <b>preventive</b>. إنت اللي بتبدأ.'
          ] : [
            '<b>Reactive</b>: <b>corrective</b> and <b>adaptive</b>. Something already happened.',
            '<b>Proactive</b>: <b>perfective</b> and <b>preventive</b>. You act first.'
          ]} />
          <${Grow} />
          <${Hand} tilt=${true}>${X('Trick (ours): the two P\'s are PROactive.', 'حيلة من عندنا: اللي أولهم P هما الـ <bdi dir="ltr">PROactive</bdi>.')}</${Hand}>
        `, { sec: t('Compare and choose', 'نقارن ونختار') }),

        // 21 · Sheet 1 Q1 as MCQ
        page(html`
          <${Box} kind="brain"><p className="hf-p small">${X('The <b>functional specification</b> says what the system must do. Which type of maintenance cannot leave it alone?', 'الـ <b>functional specification</b> بتقول الـ system لازم يعمل إيه. أنهي نوع maintenance مستحيل يسيبها زي ما هي؟')}</p></${Box}>
          ${mq('m-spec', /leaves the functional specification of a system unchanged/i)}
          <${Grow} />
          <${Hand}>${t('You will write this one as an essay answer later.', 'السؤال ده هتكتبه مقالي كمان شوية.')}</${Hand}>
        `),

        // 22 · be the type
        page(html`
          <${Box} kind="pencil" title=${t('Be the manager', 'خليك إنت المدير')}><p className="hf-p small">${X('<b>C</b>orrective, <b>A</b>daptive, <b>Pf</b> perfective or <b>Pv</b> preventive?', 'يا ترى <b>C</b> للـ corrective، ولا <b>A</b> للـ adaptive، ولا <b>Pf</b> للـ perfective، ولا <b>Pv</b> للـ preventive؟')}</p></${Box}>
          <${Sort} id="types" bins=${[['C', 'Corrective'], ['A', 'Adaptive'], ['Pf', 'Perfective'], ['Pv', 'Preventive']]} items=${A ? [
            ['المرتبات بتتحسب غلط', 0],
            ['ننقل البرنامج على hardware جديد', 1],
            ['ندعم لغات أكتر', 2],
            ['نعمل security audit', 3],
            ['فرصة للنمو (growth opportunity)', 2],
            ['فشل حرج (critical failure)', 0],
            ['نكتب comments ونوثّق كود قديم', 3],
            ['الـ OS بتاع العميل اتحدّث', 1]
          ] : [
            ['Salaries are calculated wrongly', 0],
            ['Move the program to new hardware', 1],
            ['Support more languages', 2],
            ['Run a security audit', 3],
            ['There is a growth opportunity', 2],
            ['There is a critical failure', 0],
            ['Comment and document old code', 3],
            ["The customer's OS was updated", 1]
          ]} />
        `),

        // 23 · effort
        page(html`
          <${H1}>${t('Who eats the effort?', 'مين واكل المجهود؟')}</${H1}>
          <${P} small=${true}>${X('Now look <b>inside</b> maintenance. The slide\'s second pie chart, "Distribution of maintenance effort":', 'دلوقتي نبص <b>جوّه</b> الـ maintenance. الـ pie chart التاني في السلايدز اسمه:<span class="ltr">"Distribution of maintenance effort"</span>')}</${P}>
          <div className="hf-qa9-bars hf-in" dir="ltr">${[['Perfective', 50], ['Adaptive', 25], ['Corrective', 21], ['Preventive', 4]].map(([n, v], j) => html`<div key=${n} className=${j ? '' : 'top'}><span>${n}</span><u><i style=${{ width: v * 2 + '%' }}></i></u><b>${v}%</b></div>`)}</div>
          <${UL} items=${A ? [
            '<b>نص</b> المجهود رايح للـ <b>perfective</b>.',
            'تصليح الـ bugs (corrective) حوالي <b>الخُمس</b> بس.',
            'والـ <b>preventive</b> أصغر نصيب.'
          ] : [
            '<b>Half</b> of the effort is <b>perfective</b>.',
            'Fixing bugs (corrective) is only about a <b>fifth</b>.',
            '<b>Preventive</b> is the smallest share.'
          ]} />
          <${Grow} />
          <${Talk} who="dev">${t('So most of my maintenance time goes to making working software better, not to bugs.', 'يعني أغلب وقتي في الـ maintenance بيروح في تحسين software شغال، مش في الـ bugs.')}</${Talk}>
        `, { sec: t('The effort', 'المجهود') }),

        // 24 · the disputed midterm question
        page(html`
          <${Box} kind="watch"><p className="hf-p small">${X('Midterm 2026/27: "Which stage of SDLC typically consumes the <b>maximum cost and effort</b>?" The quiz\'s key said <b>preventive</b>; the lecture\'s own figure says <b>perfective 50%</b>, preventive <b>4%</b>.',
            'في سؤال ميدترم 2026/27 ده، الـ key بتاع الكويز قال <b>preventive</b>، لكن رسمة المحاضرة نفسها بتقول <b>perfective 50%</b> والـ preventive <b>4%</b>.')}</p></${Box}>
          ${mq('m-max', /consumes the maximum cost and effort/i)}
          <${Grow} />
          <${Hand} red=${true}>${t('phases: maintenance 67%. types: perfective 50%.', 'وسط الـ phases: maintenance 67%. ووسط الأنواع: perfective 50%.')}</${Hand}>
        `),

        // 25 · calculator
        page(html`
          <${Box} kind="pencil" title=${t('Be the accountant', 'خليك إنت المحاسب')}><p className="hf-p small">${t('Practice numbers are ours; the percentages are from the two charts. Type the answer, then check.', 'الأرقام دي تدريب من عندنا، والنسب من الرسمتين. اكتب الإجابة وبعدين صحّح.')}</p></${Box}>
          <${Calc} id="acc" probs=${[
            { en: 'A system costs <b>600,000</b> pounds over its whole life. By the chart, how much goes to <b>maintenance</b>?', ar: 'فيه system بيتكلف <b>600,000</b> جنيه طول عمره. حسب الـ chart، كام منهم للـ <b>maintenance</b>؟', ans: 402000, show: '402,000', sol: ['600,000 × 67% = <b>402,000</b>'] },
            { en: '<b>Building</b> a system (all the phases before maintenance) cost <b>66,000</b>. What is the cost of its <b>whole life</b>?', ar: 'تكلفة <b>بناء</b> الـ system (كل المراحل قبل الـ maintenance) كانت <b>66,000</b>. تكلفة <b>عمره كله</b> كام؟', ans: 200000, show: '200,000', sol: ['development = 33%', '66,000 ÷ 0.33 = <b>200,000</b>'] },
            { en: 'A team spends <b>400 hours</b> on maintenance. How many hours go to <b>corrective</b> work?', ar: 'فيه team صرف <b>400 ساعة</b> في الـ maintenance. كام ساعة منهم <b>corrective</b>؟', ans: 84, show: '84', sol: ['400 × 21% = <b>84 hours</b>'] },
            { en: 'The same <b>400 hours</b>. How many are <b>preventive</b>?', ar: 'نفس الـ <b>400 ساعة</b>. كام ساعة منهم <b>preventive</b>؟', ans: 16, show: '16', sol: ['400 × 4% = <b>16 hours</b>', 'perfective: 400 × 50% = 200'] }
          ]} />
          <${Grow} />
          <${Hand}>${t('two charts, two questions: first cost of the life cycle, then effort inside maintenance', 'رسمتين لسؤالين: تكلفة الـ life cycle، وبعدين المجهود جوّه الـ maintenance')}</${Hand}>
        `),

        // 26 · evolution
        page(html`
          <${H1}>${t('Software evolves', 'الـ software بيتطور')}</${H1}>
          <${P} small=${true}>${X('The slide calls software an <b>evolutionary entity</b>. Maintenance includes:', 'السلايد بتسمّي الـ software <b>evolutionary entity</b>، يعني كيان بيتطور. والـ maintenance بتشمل:')}</${P}>
          <div className="hf-qa9-chips hf-in" dir="ltr"><span>error correction</span><span>enhancement of capabilities</span><span>deletion of obsolete capabilities</span><span>optimization</span></div>
          <${UL} items=${A ? [
            'التغييرات <b>مفيش منها مفر</b>، فلازم نعمل mechanism عشان <b>نقيّم التعديلات ونتحكم فيها وننفذها</b>.',
            'وبالتالي <b>أي شغل بيغيّر الـ software بعد ما اشتغل</b> بيتحسب maintenance.',
            'مصطلح الـ <b>"evolution"</b> بيتستخدم مع الـ software من <b>الستينات (1960s)</b> عشان يعبّر عن الـ <b>growth dynamics</b> بتاعته.'
          ] : [
            'Changes <b>cannot be avoided</b>, so we should develop a mechanism for <b>evaluating, controlling and making modifications</b>.',
            'Hence <b>any work done to change the software after its operation</b> is considered maintenance work.',
            'The term <b>"evolution"</b> has been used for software since the <b>1960s</b> to signify its <b>growth dynamics</b>.'
          ]} />
          <${Grow} />
          <${Box} kind="relax"><p className="hf-p small">${t('Deleting an old feature nobody uses is maintenance too. Software may also grow by getting smaller.', 'حذف feature قديمة محدش بيستخدمها برضه maintenance. يعني الـ software ممكن يتطور وهو بيصغر.')}</p></${Box}>
        `, { sec: t('Evolution and problems', 'التطور والمشاكل') }),

        // 27 · problems of changes
        page(html`
          <${H2}>${t('Why it hurts: the changes', 'ليه بتوجع: التغييرات نفسها')}</${H2}>
          <${P} small=${true}>${X('<b>Software maintenance problems</b> on the slide:', 'من <b>مشاكل الـ software maintenance</b> في السلايد:')}</${P}>
          <${Num} items=${A ? [
            'أغلب البرامج <b>صعبة وغالية</b> في الـ maintenance.',
            'تغييرات الـ software بتبقى <b>متصممة ومتنفذة وحش</b>.',
            'التصليح والتحسين كتير <b>بيدخّلوا bugs جديدة</b> لازم تتصلّح بعدين.',
            'التغييرات كتير <b>مش متوثقة</b>.',
            'التغييرات كتير بتعمل <b>faults جديدة</b> في الـ system.'
          ] : [
            'Most programs are <b>difficult and expensive</b> to maintain.',
            'Software changes are <b>poorly designed and implemented</b>.',
            'Repair and enhancement often <b>inject new bugs</b> that must later be repaired.',
            'Changes are often <b>not documented</b>.',
            'Changes often cause <b>new faults</b> in the system.'
          ]} />
          <${Grow} />
          <${Talk} who="bug">${t('Undocumented changes are my favourite hiding place.', 'التغييرات اللي مش متوثقة أحسن مكان أستخبى فيه.')}</${Talk}>
        `),

        // 28 · problems during maintenance
        page(html`
          <${H2}>${t('Why it hurts: people and code', 'ليه بتوجع: الناس والكود')}</${H2}>
          <${P} small=${true}>${X('<b>Problems during maintenance</b>, when you sit down to do it:', 'من <b>المشاكل وإحنا بنعمل الـ maintenance</b>:')}</${P}>
          <${UL} items=${A ? [
            'كتير البرنامج <b>كاتبه شخص أو جروب تاني</b>',
            'كتير <b>اللي بيغيّره مش فاهمه كويس</b>',
            'الـ program listings <b>مش structured</b>',
            'الموظفين <b>بيتغيروا كتير (high staff turnover)</b>',
            'فيه <b>information gap</b>',
            'الـ systems <b>مش متصممة للتغيير</b>'
          ] : [
            'often the program was <b>written by another person</b> or group',
            'often it is <b>changed by someone who did not understand it</b> clearly',
            'program listings are <b>not structured</b>',
            '<b>high staff turnover</b>',
            '<b>information gap</b>',
            'systems are <b>not designed for change</b>'
          ]} />
          <${Talk} who="dev">${t('Who wrote this? Why is x = 7 here?', 'مين اللي كتب ده؟ وليه x = 7 هنا؟')}</${Talk}>
          <${Talk} who="cpu" flip=${true}>${t('He left the company. So did the one after him.', 'ساب الشركة. واللي بعده كمان.')}</${Talk}>
          <${Grow} />
          <${Hand} tilt=${true}>${t('Five problems of the changes, six of the people and the code.', 'خمسة عن التغييرات، وستة عن الناس والكود.')}</${Hand}>
        `),

        // 29 · three solutions
        page(html`
          <${H2}>${t('Three potential solutions', 'تلات حلول محتملة')}</${H2}>
          <${Num} items=${A ? [
            '<b>إعادة توزيع الـ budget والـ effort</b> (reallocation)',
            '<b>استبدال الـ system بالكامل</b> (complete replacement)',
            '<b>maintenance للـ system الموجود</b>'
          ] : [
            '<b>Budget and effort reallocation</b>',
            '<b>Complete replacement</b> of the system',
            '<b>Maintenance of the existing system</b>'
          ]} />
          ${pq('p-sol', /NOT one of the lecture's potential solutions/i)}
          <${Grow} />
          <${Hand} tilt=${true}>${t('Ours, for an old car: move money to repairs, buy a new one, or keep fixing this one.', 'من عندنا، زي العربية القديمة: حوّل فلوس للتصليح، أو اشتري جديدة، أو كمّل تصليح في دي.')}</${Hand}>
        `),

        // 30 · the process: objective, phases 1 and 2
        page(html`
          <${H1}>${t('The maintenance process', 'الـ maintenance process')}</${H1}>
          <${P} small=${true}>${X('<b>Start</b>: determine the maintenance <b>objective</b>. One of four:', '<b>البداية</b>: نحدد الـ maintenance <b>objective</b>. واحد من أربعة:')}</${P}>
          <div className="hf-qa9-chips hf-in" dir="ltr"><span>correct program error</span><span>add new capabilities</span><span>delete obsolete features</span><span>optimization</span></div>
          <${P} small=${true}>${t('Then come four phases. The first two:', 'وبعدها أربع phases. أول اتنين:')}</${P}>
          <${Num} items=${A ? [
            '<b>Program understanding</b>: نحلل البرنامج عشان نفهمه. والصفات: <b>complexity وdocumentation وself-descriptiveness</b>.',
            '<b>Generating a particular maintenance proposal</b>: نطلّع proposal محدد عشان ننفذ الـ objective. والصفة: <b>extensibility</b>.'
          ].map(x => 'الـ ' + x) : [
            '<b>Program understanding</b>: analyze the program in order to understand it. Attributes: <b>complexity, documentation, self-descriptiveness</b>.',
            '<b>Generating a particular maintenance proposal</b> to accomplish the implementation of the objective. Attribute: <b>extensibility</b>.'
          ]} />
          <${Grow} />
          <${Talk} who="lens" flip=${true}>${t('Understand first, propose second. Never the other way round.', 'افهم الأول، وبعدين اقترح. مش العكس أبدًا.')}</${Talk}>
        `, { sec: t('The process', 'الـ process') }),

        // 31 · phases 3 and 4, with the ripple toy
        page(html`
          <${H2}>${t('Ripple effect, then testing', 'الـ ripple effect وبعدها الـ testing')}</${H2}>
          <${P} small=${true}>${X('<b>3. Ripple effect</b>: account for all of it as a consequence of the program modifications. Attribute: <b>stability</b>.', 'رقم <b>3: الـ Ripple effect</b>: نحسب حساب كل الأثر اللي بيحصل نتيجة التعديلات. والصفة: <b>stability</b>.')}</${P}>
          <${P} small=${true}>${X('Our little shop: <b>Cart</b> uses Login and Prices, <b>Profile</b> uses Login, <b>Invoice</b> uses Cart, <b>Reports</b> uses Invoice.', 'مثال من عندنا، محل صغير: الـ <b>Cart</b> معتمد على Login وPrices، والـ <b>Profile</b> على Login، والـ <b>Invoice</b> على Cart، والـ <b>Reports</b> على Invoice.')}</${P}>
          <${Ripple} />
          <${P} small=${true}>${X('<b>4. Modified program testing</b>: make sure the modified program has <b>at least the same reliability level as before</b>. Attribute: <b>testability</b>.', 'رقم <b>4: الـ Modified program testing</b>: نتأكد إن البرنامج بعد التعديل ليه <b>على الأقل نفس مستوى الـ reliability اللي كان قبل كده</b>. والصفة: <b>testability</b>.')}</${P}>
          <${Grow} />
          <${Hand} red=${true}>${t('"at least the same reliability", not "no bugs at all"', 'المطلوب "على الأقل نفس الـ reliability"، مش "من غير أي bugs"')}</${Hand}>
        `),

        // 32 · the process figure
        page(html`
          <${Fig} name="qa-mt-process" />
        `),

        // 33 · order
        page(html`
          <${Box} kind="pencil" title=${t('Rebuild the flowchart', 'ركّب الـ flowchart')}><p className="hf-p small">${t('Tap the boxes from top to bottom. Tap one again to undo from there.', 'دوس على الـ boxes من فوق لتحت. ولو دوست على واحد تاني بتلغي من عنده.')}</p></${Box}>
          <${Order} />
          <${Grow} />
          <${Hand}>${t('And if the last box says "No"? Turn two pages.', 'ولو آخر box قال "No"؟ اقلب صفحتين.')}</${Hand}>
        `),

        // 34 · attributes and maintainability
        page(html`
          <${H2}>${t('Phase meets attribute', 'كل phase ليها صفة')}</${H2}>
          <${Match} id="attr" left=${['Program understanding', 'Maintenance proposal', 'Ripple effect', 'Modified program testing']}
            right=${['Stability', 'Complexity, documentation, self-descriptiveness', 'Testability', 'Extensibility']} answer=${[1, 3, 0, 2]} />
          <${Def}>${X('The four phases and their quality attributes are all critical, and combine to form <b>maintainability</b>. <b>How easy it is to maintain a program depends on how easy it is to understand it.</b>', 'الأربع phases والـ quality attributes بتاعتهم كلهم مهمين، ومع بعض بيكوّنوا الـ <b>maintainability</b>. و<b>سهولة الـ maintenance بتاعة البرنامج بتعتمد على سهولة فهمه</b>.')}</${Def}>
          <${Grow} />
          <${Hand} tilt=${true}>${t('Trick (ours): propose to EXTEND, ripples need STABILITY, testing needs TESTability.', 'حيلة من عندنا: الاقتراح بيزوّد (extensibility)، والموج عايز ثبات (stability)، والـ testing عايز testability.')}</${Hand}>
        `),

        // 35 · the drawing
        page(html`
          <${H2}>${t('Draw it like this', 'ارسمها كده')}</${H2}>
          <${Draw} />
          <${Hand} red=${true}>${t('No → all the way back to the first box', 'لو No نرجع لأول box خالص')}</${Hand}>
        `),

        // 36 · dumb questions
        page(html`
          <${Dumb} qa=${A ? [
            ['لو الـ testing فشل، أرجع للـ ripple effect؟', 'لأ. سهم الـ <b>No</b> بيرجع لفوق خالص، لـ <b>تحديد الـ maintenance objective</b>.'],
            ['تحديد الـ objective ده Phase 1؟', 'لأ، ده <b>البداية</b>. والـ Phase 1 هي <b>program understanding</b>.'],
            ['ليه الـ proposal قبل الـ ripple effect؟', 'لأن الـ ripple effect <b>نتيجة</b> للتعديل المقترح. لازم تعرف هتغيّر إيه عشان تحسب أثره.'],
            ['طب الـ maintainability دي phase خامسة؟', 'لأ. دي اللي بيطلع لما <b>الأربع phases وصفاتهم</b> يتجمعوا. وأساسها سهولة الفهم.']
          ] : [
            ['If testing fails, do I go back to the ripple effect?', 'No. The <b>No</b> arrow goes to the top, to <b>determining the maintenance objective</b>.'],
            ['Is determining the objective Phase 1?', 'No, it is the <b>start</b>. Phase 1 is <b>program understanding</b>.'],
            ['Why does the proposal come before the ripple effect?', 'The ripple effect is a <b>consequence</b> of the modification. You must know what you will change before you can follow its effects.'],
            ['Is maintainability a fifth phase?', 'No. It is what <b>the four phases and their attributes</b> form together. Its root: how easy the program is to understand.']
          ]} />
        `),

        // 37 · essay writing
        page(html`
          <${H1}>${t('Write it for full marks', 'اكتبها واقفل السؤال')}</${H1}>
          <${P} small=${true}>${t('Five habits for an essay question (ours):', 'خمس عادات لأي سؤال مقالي (من عندنا):')}</${P}>
          <${Num} items=${A ? [
            'حط خط تحت <b>فعل السؤال</b>: define أو list أو draw أو compare أو justify.',
            'ابدأ بـ <b>التعريف بكلام السلايد</b>، وفيه after delivery.',
            'اكتب <b>نقط مرقّمة</b>، وافتكر العدد: 3 reasons و4 aims و4 types و3 solutions.',
            'حط <b>مثال من السلايد</b> لكل نوع.',
            'مع الرسم حط <b>الصفات على اليمين وسهم الـ No</b>.'
          ] : [
            'Underline the <b>verb</b>: define, list, draw, compare or justify.',
            'Open with the <b>definition in the slide\'s words</b>, including "after delivery".',
            'Use <b>numbered points</b> and know the count: 3 reasons, 4 aims, 4 types, 3 solutions.',
            'Give one <b>example from the slide</b> per type.',
            'In a drawing, add the <b>attributes on the right and the No arrow</b>.'
          ]} />
          <${Grow} />
          <${Talk} who="lens" flip=${true}>${t('Next pages: the Sheet 1 questions. Write yours on paper before you tap.', 'الصفحات الجاية: أسئلة الـ Sheet 1. اكتب إجابتك على ورقة قبل ما تدوس.')}</${Talk}>
        `, { sec: t('Essay answers (Sheet 1)', 'إجابات مقالية (Sheet 1)') }),

        // 38 · Sheet 1 Q1 written
        page(html`
          <${Ask} src=${sheet}>${t('A change leaves the functional specification unchanged but affects the design and source code. It can be any type except one. Identify it and justify.', 'تغيير بيسيب الـ functional specification زي ما هي بس بيأثر على الـ design والـ source code. ممكن يبقى أي نوع ماعدا واحد. حدده وعلّل.')}</${Ask}>
          <${Reveal} id="e1" label=${tryIt}><${Paper} lines=${A ? [
            'الاستثناء هو <b>(c) Perfective maintenance</b>.',
            'لأنه بينفذ <b>user requirements جديدة أو اتغيرت</b> (functional enhancements)، فالـ <b>functional specification نفسها بتتغير</b>.',
            'أما التانيين فممكن يسيبوها زي ما هي:',
            '• الـ <b>Corrective</b>: بيصلّح fault عشان الكود يطابق الـ documented requirements الموجودة.',
            '• الـ <b>Adaptive</b>: نفس الـ functions بس تشتغل في بيئة اتغيرت (OS أو hardware).',
            '• الـ <b>Preventive</b>: بيحسّن الـ maintainability (documenting أو commenting أو إعادة تنفيذ جزء) من غير ما يغيّر اللي الـ system بيعمله.'
          ] : [
            'The exception is <b>(c) perfective maintenance</b>.',
            'It implements <b>new or changed user requirements</b> (functional enhancements), so the <b>functional specification itself changes</b>.',
            'The other three can leave it unchanged:',
            '• <b>Corrective</b>: fixes a fault so the code matches the existing documented requirements.',
            '• <b>Adaptive</b>: the same functions, made to work in a changed environment (OS, hardware).',
            '• <b>Preventive</b>: improves maintainability (documenting, commenting, re-implementing a part) without changing what the system does.'
          ]} /></${Reveal}>
          <${Grow} />
          <${Hand} red=${true}>${t('"justify" = the marks are in the because', 'كلمة justify معناها إن الدرجة في "لأن"')}</${Hand}>
        `),

        // 39 · Sheet 1 Q2 written
        page(html`
          <${Ask} src=${sheet}>${t('Define software maintenance and list the reasons for maintaining software.', 'عرّف الـ software maintenance واذكر أسباب الـ maintenance.')}</${Ask}>
          <${Reveal} id="e2" label=${tryIt}><${Paper} lines=${A ? [
            'الـ <b>software maintenance</b> هي تعديل الـ software product <b>بعد التسليم</b> عشان نصلّح faults، أو نحسّن الـ performance أو صفات تانية.',
            '<b>الأسباب:</b>',
            'أولًا: مع الوقت الـ <b>requirements الأصلية ممكن تتغير</b> حسب احتياجات العميل.',
            'ثانيًا: فيه <b>errors ما اتكشفتش</b> وقت الـ development بتظهر وقت الاستخدام ولازم تتصلّح.',
            'ثالثًا: بتظهر <b>تكنولوجيا جديدة</b>، زي hardware جديد أو operating system جديد.'
          ] : [
            '<b>Software maintenance</b> is the modification of a software product <b>after delivery</b> to correct faults, to improve performance or other attributes.',
            '<b>Reasons:</b>',
            '1. Over time the original <b>requirements may change</b> to reflect the customer\'s needs.',
            '2. <b>Errors undetected</b> during development may be found during use and require correction.',
            '3. <b>New technologies</b> are introduced, such as new hardware or a new operating system.'
          ]} /></${Reveal}>
          <${Grow} />
          <${Hand}>${t('two verbs in the question, two parts in the answer', 'السؤال فيه طلبين، يبقى الإجابة جزئين')}</${Hand}>
        `),

        // 40 · Sheet 1 Q3 written
        page(html`
          <${Ask} src=${sheet}>${t('Draw the maintenance process (and explain its phases).', 'ارسم الـ maintenance process (واشرح الـ phases).')}</${Ask}>
          <${P} small=${true}>${t('Draw the flowchart from a few pages back, then write under it:', 'ارسم الـ flowchart اللي فات من كام صفحة، واكتب تحته:')}</${P}>
          <${Reveal} id="e3" label=${tryIt}><${Paper} lines=${A ? [
            '<b>البداية</b>: نحدد الـ objective: نصلّح error، أو نضيف capabilities، أو نحذف features قديمة، أو optimization.',
            'رقم 1، الـ <b>Program understanding</b>: نحلل البرنامج عشان نفهمه.',
            'رقم 2، الـ <b>Maintenance proposal</b>: نطلّع proposal محدد عشان ننفذ الـ objective.',
            'رقم 3، الـ <b>Ripple effect</b>: نحسب حساب نتايج التعديلات.',
            'رقم 4، الـ <b>Modified program testing</b>: على الأقل نفس مستوى الـ reliability اللي كان.',
            'لو <b>عدّى</b>: خلصنا. ولو <b>لأ</b>: نرجع للـ objective.',
            'والـ phases مع صفاتهم بيكوّنوا الـ <b>maintainability</b>.'
          ] : [
            '<b>Start</b>: determine the objective: correct an error, add capabilities, delete obsolete features, or optimization.',
            '1. <b>Program understanding</b>: analyze the program to understand it.',
            '2. <b>Maintenance proposal</b>: generate a particular proposal to implement the objective.',
            '3. <b>Ripple effect</b>: account for the consequences of the modifications.',
            '4. <b>Modified program testing</b>: at least the same reliability level as before.',
            '<b>Pass?</b> Yes: finished. No: back to the objective.',
            'Together the phases and their attributes form <b>maintainability</b>.'
          ]} /></${Reveal}>
        `),

        // 41 · Sheet 1 Q4 and Q5 written
        page(html`
          <${Ask} src=${sheet}>${t('What are the aims of software maintenance?', 'إيه أهداف (aims) الـ software maintenance؟')}</${Ask}>
          <${Reveal} id="e4" label=${tryIt}><${Paper} lines=${A ? [
            'الأهداف أربعة: <b>نصلّح</b> الـ errors، و<b>نحسّن (enhance)</b> الـ software بتغيير الـ functions، و<b>نحدّثه (update)</b>، و<b>نكيّفه (adapt)</b> مع تغيّرات البيئة.'
          ] : [
            'To <b>correct</b> errors; to <b>enhance</b> the software by changing its functions; to <b>update</b> it; to <b>adapt</b> it to cope with changes in the environment.'
          ]} /></${Reveal}>
          <${Ask} src=${sheet}>${t('In simple words, describe the cost distribution of the SDLC.', 'بكلام بسيط، اوصف توزيع تكلفة الـ SDLC.')}</${Ask}>
          <${Reveal} id="e5" label=${tryIt}><${Paper} lines=${A ? [
            'أغلب الفلوس بتتصرف <b>بعد التسليم</b>: الـ maintenance بتاخد حوالي <b><bdi dir="ltr">40–70%</bdi></b>، و<b>67%</b> في الـ chart.',
            'والباقي، <b>33%</b>، على الـ development:<span class="ltr">requirements 2%, specifications 5%, design 6%, coding 5%, unit testing 7%, integration 8%</span>',
            'يعني البناء حوالي التلت، وإنه يفضل شغال ومفيد حوالي <b>التلتين</b>.'
          ] : [
            'Most of the money is spent <b>after delivery</b>: maintenance takes about <b>40–70%</b>, and <b>67%</b> in the chart.',
            'The other <b>33%</b> is development: requirements 2%, specifications 5%, design 6%, coding 5%, unit testing 7%, integration 8%.',
            'So building costs about one third, and keeping it working and useful about <b>two thirds</b>.'
          ]} /></${Reveal}>
        `),

        // 42 · two more likely essays
        page(html`
          <${Ask} src=${t('Practice essay (ours)', 'مقالي للتدريب (من عندنا)')}>${t('Compare the four types of maintenance, with an example of each.', 'قارن بين أنواع الـ maintenance الأربعة، مع مثال لكل نوع.')}</${Ask}>
          <${Reveal} id="e6" label=${tryIt}><${Paper} lines=${A ? [
            'الـ <b>Corrective</b> (reactive، <b>21%</b>): نصلّح defects بعد ما تحصل، زي login failure.',
            'الـ <b>Adaptive</b> (reactive، <b>25%</b>): نحافظ على الـ compatibility لما البيئة تتغير، زي OS update.',
            'الـ <b>Perfective</b> (proactive، <b>50%</b>): نحسّن features وperformance، زي dark mode.',
            'الـ <b>Preventive</b> (proactive، <b>4%</b>): نقلل الـ risks الجاية، زي security audit.'
          ] : [
            '<b>Corrective</b> (reactive, <b>21%</b>): fix defects after they occur, e.g. login failure.',
            '<b>Adaptive</b> (reactive, <b>25%</b>): keep compatibility when the environment changes, e.g. OS update.',
            '<b>Perfective</b> (proactive, <b>50%</b>): improve features and performance, e.g. dark mode.',
            '<b>Preventive</b> (proactive, <b>4%</b>): reduce future risks, e.g. security audit.'
          ]} /></${Reveal}>
          <${Ask} src=${t('Practice essay (ours)', 'مقالي للتدريب (من عندنا)')}>${t('What problems do we meet during maintenance, and what are the potential solutions?', 'إيه المشاكل اللي بتقابلنا في الـ maintenance، وإيه الحلول المحتملة؟')}</${Ask}>
          <${Reveal} id="e7" label=${tryIt}><${Paper} lines=${A ? [
            '<b>المشاكل</b>: كاتبه حد تاني؛ واللي بيغيّره مش فاهمه؛ والـ listings مش structured؛ وstaff turnover عالي؛ وinformation gap؛ ومش متصمم للتغيير.',
            '<b>الحلول</b>: إعادة توزيع الـ budget والـ effort؛ أو استبدال كامل؛ أو maintenance للموجود.'
          ] : [
            '<b>Problems</b>: written by others; changed by someone who did not understand it; unstructured listings; high staff turnover; information gap; not designed for change.',
            '<b>Solutions</b>: budget and effort reallocation; complete replacement; maintenance of the existing system.'
          ]} /></${Reveal}>
        `),

        // 43–46 · the midterm questions
        page(html`
          <${Box} kind="exam" title=${exam}><p className="hf-p small">${t('From the midterm 2026/27. Tap an answer to see why. (The OS-upgrade and maximum-cost questions came earlier in the chapter.)', 'من ميدترم 2026/27. دوس على إجابة عشان تعرف ليه. (وسؤالين الـ OS والـ maximum cost فاتوا جوّه الفصل.)')}</p></${Box}>
          ${mq('m-purpose', /primary purpose of Software Maintenance/i)}
          <${Grow} />
          <${Hand}>${t('faults, performance, environment: after delivery', 'كلمات السر: faults وperformance وenvironment')}</${Hand}>
        `, { sec: exam }),
        page(html`
          ${mq('m-bugs', /fix bugs and errors discovered after the product is released/i)}
          <${Grow} />
          ${pq('p-tf', /software maintenance only means fixing defects/i)}
        `),
        page(html`
          ${mq('m-prev', /main focus of Preventive Maintenance/i)}
          <${Grow} />
          <${Hand} red=${true}>${t('latent = hidden, not failing yet = before', 'كلمة latent يعني مستخبي ولسه مفشلش، يعني "قبل"')}</${Hand}>
        `),
        page(html`
          ${mq('m-perf', /Perfective maintenance is mainly concerned with/i)}
          <${Grow} />
          <${Talk} who="cust">${t('Faster, more features, better. That is me asking.', 'أسرع، وfeatures أكتر، وأحسن. ده أنا اللي بطلب.')}</${Talk}>
        `),

        // 47 · recall
        page(html`
          <${Box} kind="pencil" title=${t('Fill in the word', 'اكتب الكلمة')}><p className="hf-p small">${t('No peeking. One English word each (or a number).', 'من غير ما تبص. كلمة واحدة بالإنجليزي لكل سطر (أو رقم).')}</p></${Box}>
          <${Recall} rows=${[
            ['Maintenance happens after...', 'الـ maintenance بتحصل بعد الـ...', ['delivery', 'release']],
            ['The type for a new OS or hardware', 'النوع بتاع OS أو hardware جديد', ['adaptive', 'adaptive maintenance']],
            ['The type that takes 50% of the effort', 'النوع اللي بياخد 50% من المجهود', ['perfective', 'perfective maintenance']],
            ['Preventive is also called software...', 'الـ preventive اسمه كمان software...', ['re-engineering']],
            ['Maintenance\'s share in the chart, %', 'نسبة الـ maintenance في الـ chart، بالـ %', ['67']],
            ['Phase 3: the ... effect', 'الـ Phase 3 اسمها الـ ... effect', ['ripple']],
            ['Attribute of the proposal phase', 'الصفة بتاعة الـ proposal', ['extensibility']],
            ['Attribute of the ripple effect phase', 'الصفة بتاعة الـ ripple effect', ['stability']],
            ['Term used since the 1960s for growth', 'مصطلح من الستينات عن نمو الـ software', ['evolution']]
          ]} />
        `, { sec: t('Recall', 'راجع نفسك') }),

        // 48 · bullet points
        page(html`
          <${Bullets} items=${A ? [
            'الـ <b>Maintenance</b>: تعديل الـ software product <b>بعد التسليم</b>، وهي آخر مرحلة، ومش bugs بس.',
            'التكلفة: <b><bdi dir="ltr">40–70%</bdi></b> من الـ life cycle، و<b>67%</b> في الـ chart. والـ development كله 33%.',
            'فيه 3 أسباب (requirements وerrors وتكنولوجيا) و4 أهداف (correct وenhance وupdate وadapt).',
            'الـ <b>Reactive</b>: corrective وadaptive. والـ <b>Proactive</b>: perfective وpreventive.',
            'المجهود: perfective <b>50</b>، وadaptive <b>25</b>، وcorrective <b>21</b>، وpreventive <b>4</b> في المية.',
            'تصليح fault فيه <bdi dir="ltr">20–50%</bdi> إنه يدخّل fault تاني.',
            'الـ process: الـ objective، وبعده understanding، وproposal، وripple effect، وtesting. ولو No نرجع للـ objective.',
            'الـ maintainability أساسها <b>سهولة الفهم</b>. والحلول 3: reallocation أو replacement أو maintenance للموجود.'
          ] : [
            '<b>Maintenance</b>: modifying a software product <b>after delivery</b>; the last stage; not only bugs.',
            'Cost: <b>40–70%</b> of the life cycle, <b>67%</b> in the chart. All of development: 33%.',
            '3 reasons (requirements, errors, technology); 4 aims (correct, enhance, update, adapt).',
            '<b>Reactive</b>: corrective, adaptive. <b>Proactive</b>: perfective, preventive.',
            'Effort: perfective <b>50%</b>, adaptive <b>25%</b>, corrective <b>21%</b>, preventive <b>4%</b>.',
            'Fixing a fault has a 20–50% chance of introducing another.',
            'Process: objective → understanding → proposal → ripple effect → testing → pass? No: back to the objective.',
            'Maintainability rests on <b>how easy the program is to understand</b>. 3 solutions: reallocation, replacement, maintain the existing system.'
          ]} />
        `, { sec: t('Bullet points', 'الخلاصة') }),

        // 49 · the end
        page(html`
          <div className="hf-end">
            <${H1}>${t('You made it through Chapter 9!', 'خلّصت الفصل التاسع!')}</${H1}>
            <${Talk} who="lens">${t('Next time: Lean Six Sigma. Last chapter\'s defect hunter teams up with a hunter of waste.', 'المرة الجاية: الـ Lean Six Sigma. صياد الـ defects بيتفق مع صياد الـ waste.')}</${Talk}>
            <${P}>${t("Lock it in while it's fresh:", 'ثبّت المعلومة وهي لسه طازة:')}</${P}>
            <div className="hf-row" style=${{ justifyContent: 'center' }}>
              <${K.Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [9], t: Date.now() } }}>${t('Quiz me on Lecture 9', 'امتحنّي في محاضرة 9')}</${K.Go}>
              <${K.Go} to=${{ mode: 'cards', cardLec: 9, cardFocus: null }}>${t('Flip the cards', 'قلّب الكروت')}</${K.Go}>
            </div>
            <${K.Go} to=${{ mode: 'read', lec: 9, anchor: null }}>${t('Back to the notes', 'ارجع للنوتس')}</${K.Go}>
          </div>
        `, { center: true })
      ];
    }
  };
})();
