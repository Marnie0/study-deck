// Head First chapter for Computer Architecture Lecture 3 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Program concept, registers, fetch and execute, the execution trace with every exam problem to fill in, interrupts and their timing, interconnection and buses.
// Every trace, sum and carry on these pages is computed by run() and addSteps() below.
(function () {
  const H = window.HF; H.chapters.arch = H.chapters.arch || {};
  const { html, T } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-arch3')) {
    const s = document.createElement('style'); s.id = 'hf-css-arch3';
    s.textContent = `
.hfb .hf-arch3-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:7px; overflow:hidden; }
.hfb .hf-arch3-tb > span{ padding:4px 7px; font:500 13.5px/1.3 var(--body); border-top:1px solid var(--hf-grey2); color:var(--ink); overflow-wrap:break-word; }
.hfb .hf-arch3-tb > span.h{ font-weight:800; background:var(--hf-line); color:var(--paper); border-top:0; } .hfb .hf-arch3-tb > span.k{ font-weight:700; background:var(--hf-grey); }
.hf-ar .hf-arch3-tb:not([dir="ltr"]) > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-arch3-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-arch3-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); min-width:0; } .hfb .hf-arch3-two > div:first-child{ border-color:var(--hf-k); }
.hfb .hf-arch3-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:3px; color:var(--ink); } .hfb .hf-arch3-two p{ margin:0; font-size:13.5px; line-height:1.32; color:var(--ink); } .hf-ar .hf-arch3-two p{ line-height:1.52; }
.hfb .hf-arch3-u{ margin:0; padding:5px 9px; direction:ltr; text-align:left; font:600 14px/1.5 var(--mono); background:var(--hf-grey); border-radius:6px; color:var(--ink); overflow-wrap:anywhere; }
.hfb .hf-arch3-bxs{ display:grid; grid-template-columns:1fr 1fr; gap:8px; direction:ltr; }
.hfb .hf-arch3-bx{ border:1.8px solid var(--hf-line); border-radius:7px; background:var(--paper); overflow:hidden; } .hfb .hf-arch3-bx > p{ margin:0; padding:3px 7px; font:800 13.5px/1.3 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-arch3-bx > div{ display:grid; grid-template-columns:1fr 1fr; gap:4px; padding:5px 5px 6px; font:600 13px/19px var(--mono); color:var(--ink); }
.hfb .hf-arch3-bx span{ display:block; white-space:pre; } .hfb .hf-arch3-bx span b{ font-weight:800; color:var(--hf-red); box-shadow:0 2px 0 var(--hf-red); }
.hfb .hf-arch3-mem{ display:grid; grid-template-columns:1fr 1fr; gap:0 14px; direction:ltr; padding:5px 10px; font:600 14px/20px var(--mono); background:var(--hf-grey); border-radius:6px; color:var(--ink); }
.hfb .hf-arch3-mem > span{ white-space:pre; }
.hfb .hf-arch3-fl{ display:grid; gap:3px; direction:ltr; align-items:center; text-align:center; }
.hfb .hf-arch3-fl > *{ min-width:0; box-sizing:border-box; font:600 14px/1 var(--mono); color:var(--ink); } .hfb .hf-arch3-fl > i{ font:800 13px/1.2 var(--body); font-style:normal; color:var(--hf-line); }
.hfb .hf-arch3-fl > b{ height:28px; display:grid; place-items:center; background:var(--hf-grey); border-radius:5px; } .hfb .hf-arch3-fl > b.f{ box-shadow:inset 0 0 0 1.5px var(--hf-k); }
.hfb .hf-arch3-fl > input{ width:100%; height:28px; margin:0; padding:0 2px; text-align:center; font:700 16px/1 var(--mono); text-transform:uppercase; border:1.5px solid var(--faint); border-radius:5px; background:var(--paper); color:var(--ink); }
.hfb .hf-arch3-fl > input.ok{ border-color:var(--ok); box-shadow:0 0 0 1px var(--ok); } .hfb .hf-arch3-fl > input.no{ border-color:var(--hf-red); box-shadow:0 0 0 1px var(--hf-red); }
.hfb .hf-arch3-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:7px; background:var(--paper); }
.hfb .hf-arch3-ch{ display:grid; gap:5px; direction:ltr; } .hfb .hf-arch3-ch button{ min-width:0; font:700 13.5px/1.15 var(--body); min-height:34px; padding:3px 4px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-arch3-ch button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); } .hfb .hf-arch3-ch button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); } .hfb .hf-arch3-ch button.on{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-arch3-cap{ margin:0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:36px; } .hf-ar .hf-arch3-cap{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-arch3-ord{ display:grid; gap:5px; } .hfb .hf-arch3-ord button{ display:grid; grid-template-columns:26px 1fr; gap:7px; align-items:center; text-align:start; font:500 13.5px/1.3 var(--body); padding:5px 7px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hf-ar .hf-arch3-ord button{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.45; }
.hfb .hf-arch3-ord button > b{ height:24px; border-radius:50%; display:grid; place-items:center; border:1.5px solid var(--faint); font:800 13.5px/1 var(--body); } .hfb .hf-arch3-ord button.ok{ border-color:var(--ok); } .hfb .hf-arch3-ord button.ok > b{ background:var(--ok); border-color:var(--ok); color:var(--paper); } .hfb .hf-arch3-ord button.no{ border-color:var(--hf-red); }
.hfb .hf-arch3-sum{ direction:ltr; margin:0 auto; font:700 21px/1.35 var(--mono); color:var(--ink); display:grid; grid-template-columns:repeat(5, 26px); text-align:center; } .hfb .hf-arch3-sum .c{ font-size:14px; color:var(--hf-red); } .hfb .hf-arch3-sum .r{ border-top:2px solid var(--hf-line); color:var(--hf-k); }
.hfb .hf-arch3-svg{ direction:ltr; } .hfb .hf-arch3-svg svg{ width:100%; height:auto; display:block; font-family:var(--body); } .hfb .hf-arch3-svg text{ fill:var(--ink); } .hfb .hf-arch3-svg .bx{ fill:var(--paper); stroke:var(--hf-line); stroke-width:2; } .hfb .hf-arch3-svg .kb{ fill:var(--hf-grey); stroke:var(--hf-k); stroke-width:2; } .hfb .hf-arch3-svg .ln{ fill:none; stroke:var(--hf-line); stroke-width:2; } .hfb .hf-arch3-svg .pa{ fill:none; stroke:var(--hf-k); stroke-width:3.5; stroke-linejoin:round; } .hfb .hf-arch3-svg .hd{ fill:var(--hf-line); }
.hfb .hf-arch3-top{ direction:ltr; display:grid; grid-template-columns:1.35fr 1fr .9fr; gap:7px; font:600 13px/1.3 var(--body); color:var(--ink); text-align:center; }
.hfb .hf-arch3-top > div{ border:1.8px solid var(--hf-line); border-radius:8px; padding:6px 5px; background:var(--paper); min-width:0; } .hfb .hf-arch3-top > div > b{ display:block; font-weight:800; font-size:14px; margin-bottom:4px; }
.hfb .hf-arch3-top > div > p{ display:grid; grid-template-columns:1fr 1fr; gap:4px; margin:0; } .hfb .hf-arch3-top span{ display:block; background:var(--hf-grey); border-radius:4px; padding:3px 1px; } .hfb .hf-arch3-top .w{ grid-column:1 / -1; margin-top:0; } .hfb .hf-arch3-top > div > span{ margin-top:4px; }
.hfb .hf-arch3-top > div.bus{ grid-column:1 / -1; background:var(--hf-k); color:var(--paper); border-color:transparent; font-weight:800; font-size:14px; padding:5px; }
.hfb .hf-arch3-ans{ margin:0 0 3px; font-size:13.5px; line-height:1.36; color:var(--ink); } .hf-ar .hf-arch3-ans{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
`;
    document.head.appendChild(s);
  }

  /* the machine of the lecture: first hex digit = opcode, last three = address */
  const num = s => parseInt(s, 16), hx = (n, w) => n.toString(16).toUpperCase().padStart(w, '0');
  function run(p) {
    const mem = Object.assign({}, p.data), out = [], s0 = num(p.start); let ac = null;
    const snap = (kind, k, ch) => out.push({ kind, pc: hx(s0 + k + (kind === 'execute' ? 1 : 0), 3), ac: ac == null ? '----' : hx(ac, 4), ir: p.code[k], mem: Object.assign({}, mem), ch });
    p.code.forEach((c, k) => { const op = c[0], ad = c.slice(1); snap('fetch', k, ['ir']); if (op === '1') ac = num(mem[ad]); else if (op === '5') ac = (ac + num(mem[ad])) % 65536; else mem[ad] = hx(ac, 4); snap('execute', k, ['pc', op === '2' ? ad : 'ac']); });
    return out;
  }
  const P = {
    slide: { start: '300', code: ['1940', '5941', '2941'], data: { 940: '0003', 941: '0002' } },
    sum: { start: '300', code: ['1940', '5941', '2940'], data: { 940: '0512', 941: '0317' } },
    seven: { start: '705', code: ['1740', '5741', '2740'], data: { 740: '000C', 741: '0005' } },
    midA: { start: '300', code: ['1940', '5941', '2940'], data: { 940: '0002', 941: '0006' } },
    midB: { start: '300', code: ['1941', '5940', '2941'], data: { 940: '0004', 941: '0005' } },
    ours: { start: '500', code: ['1A20', '5A21', '2A22'], data: { A20: '00F7', A21: '0019', A22: '0000' } },
    three: { start: '400', code: ['1850', '5851', '5852', '2853'], data: { 850: '001A', 851: '0026', 852: '000F', 853: '0000' } },
    five: { start: '2FE', code: ['1C10', '5C11', '2C10', '5C10', '2C11'], data: { C10: '0009', C11: '0008' } }
  };
  const addrs = p => Object.keys(p.data).sort();

  // the memory of a problem, as the exam prints it
  const Mem = ({ p }) => { const l = p.code.map((c, k) => hx(num(p.start) + k, 3) + ': ' + c), r = addrs(p).map(a => a + ': ' + p.data[a]), n = Math.max(l.length, r.length); return html`<div className="hf-arch3-mem hf-in">${[...Array(n)].map((_, i) => [html`<span key=${'l' + i}>${l[i] || ' '}</span>`, html`<span key=${'r' + i}>${r[i] || ' '}</span>`])}</div>`; };
  // boxes of the lecture's figure for the chosen steps (1-based); red = what this step changed
  function Boxes({ p, steps }) {
    const R = run(p); return html`<div className="hf-arch3-bxs hf-in">${steps.map(n => { const s = R[n - 1], v = (k, x) => s.ch.includes(k) ? html`<b>${x}</b>` : x; return html`<div key=${n} className="hf-arch3-bx"><p>Step ${n}: ${s.kind}</p><div><div>${p.code.map((c, k) => html`<span key=${k}>${hx(num(p.start) + k, 3)} ${c}</span>`)}<span> ...</span>${addrs(p).map(a => html`<span key=${a}>${a} ${v(a, s.mem[a])}</span>`)}</div>
      <div><span>PC ${v('pc', s.pc)}</span><span>AC ${v('ac', s.ac)}</span><span>IR ${v('ir', s.ir)}</span></div></div></div>`; })}</div>`;
  }
  // a trace to fill in: cols = columns, ask = the columns with blanks; step 1 is given, as in the exam
  function Fill({ id, p, cols, ask }) {
    const ar = useAr(), R = run(p), [v, setV] = H.K.useSlot(id, {}), [chk, setChk] = H.K.useSlot(id + ':c', false), get = (s, c) => s[c] || s.mem[c], A = ask || cols, keys = [];
    R.forEach((s, i) => { if (i) A.forEach(c => keys.push([i + c, get(s, c)])); });
    const good = (k, x) => /^[0-9a-f]{1,4}$/i.test(v[k] || '') && num(v[k]) === num(x), right = keys.filter(([k, x]) => good(k, x)).length, name = c => /^(pc|ac|ir)$/.test(c) ? c.toUpperCase() : c;
    return html`<div className="hf-in"><div className="hf-arch3-fl" style=${{ gridTemplateColumns: '34px repeat(' + cols.length + ', minmax(0,1fr))' }}>
      <i>Step</i>${cols.map(c => html`<i key=${c}>${name(c)}</i>`)}
      ${R.map((s, i) => [html`<i key=${'s' + i}>${i + 1} ${s.kind === 'fetch' ? 'F' : 'E'}</i>`, ...cols.map(c => i && A.includes(c) ? html`<input key=${i + c} value=${v[i + c] || ''} maxLength="4" className=${chk ? (good(i + c, get(s, c)) ? 'ok' : 'no') : ''} aria-label=${name(c) + ' in step ' + (i + 1)} autoComplete="off" autoCapitalize="characters" spellCheck="false" onInput=${e => { setV(Object.assign({}, v, { [i + c]: e.target.value.trim() })); if (chk) setChk(false); }} onChange=${() => {}} />` : html`<b key=${i + c}>${get(s, c)}</b>`)])}</div>
      <div className="hf-row" style=${{ marginTop: '8px' }}><button className="hf-btn solid" onClick=${() => setChk(true)}>${ar ? 'صحّح' : 'Check'}</button><button className="hf-btn" onClick=${() => { setV(Object.fromEntries(keys)); setChk(true); }}>${ar ? 'ورّيني' : 'Show me'}</button>${Object.keys(v).length > 0 && html`<button className="hf-btn" onClick=${() => { setV({}); setChk(false); }}>${ar ? 'امسح' : 'Clear'}</button>`}${chk && html`<span className="hf-score"><bdi dir="ltr">${right} / ${keys.length}</bdi></span>`}</div></div>`;
  }
  // the whole trace as a table; bold = changed in this step
  const TraceT = ({ p }) => { const c = ['pc', 'ac', 'ir', ...addrs(p)], R = run(p); return html`<div className="hf-arch3-tb hf-in" dir="ltr" style=${{ gridTemplateColumns: 'auto repeat(' + c.length + ', 1fr)' }}>${['Step', ...c.map(x => x.length === 2 ? x.toUpperCase() : x)].map(x => html`<span key=${x} className="h">${x}</span>`)}${R.map((s, i) => [html`<span key=${'k' + i} className="k">${i + 1}</span>`, ...c.map(x => html`<span key=${i + x}>${s.ch.includes(x) ? html`<b>${s[x] || s.mem[x]}</b>` : s[x] || s.mem[x]}</span>`)])}</div>`; };

  // hexadecimal addition, one digit at a time
  function addSteps(a, b) { let c = 0; const out = []; for (let i = 3; i >= 0; i--) { const x = num(a[i]), y = num(b[i]), s = x + y + c; out.push({ i, a: a[i], b: b[i], cin: c, s, w: hx(s % 16, 1), c: s > 15 ? 1 : 0 }); c = s > 15 ? 1 : 0; } return out; }
  const HA = [['000C', '0005'], ['00F7', '0019'], ['001A', '0026'], ['0040', '000F'], ['0512', '0317'], ['00AB', '0055']];
  function HexAdd() {
    const ar = useAr(), [k, setK] = H.K.useSlot('hexadd', 1), [n, setN] = H.K.useSlot('hexadd:n', 0), [a, b] = HA[k], S = addSteps(a, b), carry = i => { const s = S.find(x => x.i === i + 1); return s && 4 - s.i <= n && s.c ? '1' : ''; }, out = i => { const s = S[3 - i]; return 3 - i < n ? s.w : '?'; };
    return html`<div className="hf-arch3-game hf-in"><div className="hf-arch3-ch" style=${{ gridTemplateColumns: 'repeat(3, minmax(0,1fr))' }}>${HA.map((x, j) => html`<button key=${j} className=${k === j ? 'on' : ''} aria-pressed=${String(k === j)} onClick=${() => { setK(j); setN(0); }}>${x[0]} + ${x[1]}</button>`)}</div>
      <div className="hf-arch3-sum">${['', 0, 1, 2, 3].map((i, j) => html`<span key=${'c' + j} className="c">${i === '' ? '' : carry(i)}</span>`)}<span></span>${[...a].map((x, j) => html`<span key=${'a' + j}>${x}</span>`)}<span>+</span>${[...b].map((x, j) => html`<span key=${'b' + j}>${x}</span>`)}<span className="r"></span>${[0, 1, 2, 3].map(j => html`<span key=${'r' + j} className="r">${out(j)}</span>`)}</div>
      <p className="hf-arch3-u" style=${{ minHeight: '84px' }}>${T(S.slice(0, n).map(s => `${s.a} + ${s.b}${s.cin ? ' + 1' : ''} = ${s.s}: write ${s.w}${s.c ? ', carry 1' : ''}`).join('<br>') || ' ')}</p>
      <div className="hf-row"><button className="hf-btn solid" disabled=${n > 3} onClick=${() => setN(n + 1)}>${ar ? 'الرقم اللي بعده' : 'Next digit'}</button><button className="hf-btn" onClick=${() => setN(0)}>${ar ? 'من الأول' : 'Again'}</button>${n > 3 && html`<span className="hf-score"><bdi dir="ltr">${num(a)} + ${num(b)} = ${num(a) + num(b)}</bdi></span>`}</div></div>`;
  }

  // tap the lines in the right order; lines are given in the right order and shown mixed
  function Order({ id, lines, mix }) {
    const ar = useAr(), [n, setN] = H.K.useSlot(id, 0), [bad, setBad] = H.K.useSlot(id + ':b', -1), done = n >= lines.length;
    return html`<div className="hf-in"><div className="hf-arch3-ord">${mix.map(k => html`<button key=${k} className=${k < n ? 'ok' : bad === k ? 'no' : ''} onClick=${() => { if (k < n) return; if (k === n) { setN(n + 1); setBad(-1); } else setBad(k); }}><b>${k < n ? k + 1 : ''}</b><span>${T(lines[k])}</span></button>`)}</div>
      <div className="hf-row" style=${{ marginTop: '7px' }}><span className="hf-score">${done ? (ar ? 'كله صح!' : 'All in order!') : bad >= 0 ? (ar ? 'مش دي اللي عليها الدور.' : 'Not that one yet.') : (ar ? 'دوس على رقم ' : 'Tap number ') + (n + 1)}</span>${n > 0 && html`<button className="hf-btn" onClick=${() => { setN(0); setBad(-1); }}>${ar ? 'من الأول' : 'Again'}</button>`}</div></div>`;
  }

  // read the word: which action does it ask for?
  const DG = ['1C4F', '5300', '26B2', '1205', '2C4F', '56B2'], DN = ['load AC', 'store AC', 'add to AC'], DA = { 1: 0, 2: 1, 5: 2 }, DB = { 1: '0001', 2: '0010', 5: '0101' };
  function Decode() {
    const ar = useAr(), [k, setK] = H.K.useSlot('dec:k', 0), [pick, setPick] = H.K.useSlot('dec', {}), w = DG[k], a = DA[w[0]], p = pick[k], right = DG.filter((x, j) => pick[j] === DA[x[0]]).length;
    return html`<div className="hf-arch3-game hf-in"><div className="hf-arch3-ch" style=${{ gridTemplateColumns: 'repeat(6, minmax(0,1fr))' }}>${DG.map((x, j) => html`<button key=${j} className=${k === j ? 'on' : ''} aria-pressed=${String(k === j)} onClick=${() => setK(j)}>${j + 1}${pick[j] == null ? '' : pick[j] === DA[x[0]] ? ' ✓' : ' ✗'}</button>`)}</div>
      <p className="hf-arch3-u" style=${{ textAlign: 'center', fontSize: '24px' }}>${w}</p>
      <div className="hf-arch3-ch" style=${{ gridTemplateColumns: 'repeat(3, minmax(0,1fr))' }}>${DN.map((x, j) => html`<button key=${j} className=${p == null ? '' : j === a ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p == null && setPick(Object.assign({}, pick, { [k]: j }))}>${x}</button>`)}</div>
      <p className="hf-arch3-cap">${p == null ? (ar ? 'الكلمة دي بتطلب إيه؟' : 'What does this word ask for?') : T(ar ? `أول رقم ${w[0]} يعني <bdi dir="ltr">${DB[w[0]]}</bdi>: <bdi dir="ltr">${DN[a]}</bdi>، والعنوان <bdi dir="ltr"><b>${w.slice(1)}</b></bdi>.` : `First digit ${w[0]} = ${DB[w[0]]}: ${DN[a]}. The address is <b>${w.slice(1)}</b>.`)}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setK((k + 1) % DG.length)}>${ar ? 'اللي بعدها' : 'Next word'}</button>${Object.keys(pick).length > 0 && html`<span className="hf-score"><bdi dir="ltr">${right} / ${DG.length}</bdi></span>`}</div></div>`;
  }

  // hardwired box against general-purpose hardware
  function Wiring() {
    const ar = useAr(), [f, setF] = H.K.useSlot('wire', 0), F = [['ADD', (a, b) => a + b], ['SUB', (a, b) => a - b], ['MUL', (a, b) => a * b]], a = 6, b = 2;
    return html`<div className="hf-arch3-game hf-in"><div className="hf-arch3-svg"><svg viewBox="0 0 312 158" role="img" aria-label="A hardwired adder and general-purpose hardware driven by codes">
        <text x="2" y="42" fontSize="15">6, 2</text><path d="M34 37H64" className="ln" /><rect x="66" y="14" width="170" height="46" rx="7" className="bx" /><text x="151" y="42" textAnchor="middle" fontSize="15" fontWeight="700">wired to add</text><path d="M236 37H268" className="ln" /><text x="274" y="42" fontSize="17" fontWeight="800">${a + b}</text>
        <rect x="66" y="76" width="170" height="28" rx="7" className="kb" /><text x="151" y="95" textAnchor="middle" fontSize="14">interpreter: ${F[f][0]}</text><path d="M151 104V114" className="ln" /><path d="M146 112h10l-5 7z" className="hd" />
        <text x="2" y="142" fontSize="15">6, 2</text><path d="M34 137H64" className="ln" /><rect x="66" y="120" width="170" height="34" rx="7" className="kb" /><text x="151" y="142" textAnchor="middle" fontSize="14" fontWeight="700">general purpose ALU</text><path d="M236 137H268" className="ln" /><text x="274" y="142" fontSize="17" fontWeight="800">${F[f][1](a, b)}</text></svg></div>
      <div className="hf-arch3-ch" style=${{ gridTemplateColumns: 'repeat(3, 1fr)' }}>${F.map((x, j) => html`<button key=${j} className=${f === j ? 'on' : ''} aria-pressed=${String(f === j)} onClick=${() => setF(j)}>${x[0]}</button>`)}</div>
      <p className="hf-arch3-cap">${T(ar ? `الكود <b>${F[f][0]}</b> غيّر الـ control signals، فالصندوق اللي تحت غيّر شغلته. اللي فوق مش بيعرف غير الجمع.` : `The code <b>${F[f][0]}</b> changes the control signals, so the lower box changes its job. The upper one can only add.`)}</p></div>`;
  }

  // the instruction cycle, without and with the interrupt cycle
  const Cycle = ({ intr }) => html`<div className="hf-arch3-svg hf-in"><svg viewBox=${intr ? '0 0 312 222' : '0 0 312 158'} role="img" aria-label=${intr ? 'Instruction cycle with interrupts' : 'Basic instruction cycle'}>
      <text x="110" y="14" textAnchor="middle" fontSize="15" fontWeight="800">START</text><path d="M110 19V29" className="ln" /><path d="M105 28h10l-5 7z" className="hd" />
      <rect x="28" y="36" width="164" height="34" rx="7" className="kb" /><text x="110" y="58" textAnchor="middle" fontSize="14.5" fontWeight="600">Fetch next instruction</text><path d="M110 70V83" className="ln" /><path d="M105 82h10l-5 7z" className="hd" />
      <rect x="28" y="90" width="164" height="34" rx="7" className="kb" /><text x="110" y="112" textAnchor="middle" fontSize="14.5" fontWeight="600">Execute instruction</text><path d="M192 107H214V58H200" className="ln" /><path d="M201 53v10l-8 -5z" className="hd" />
      ${intr ? html`<path d="M28 107H14V150" className="ln" /><path d="M9 148h10l-5 7z" className="hd" /><text x="0" y="170" fontSize="14" fontWeight="800">HALT</text><text x="221" y="88" fontSize="14">disabled</text>
        <path d="M110 124V154" className="ln" /><path d="M105 153h10l-5 7z" className="hd" /><text x="119" y="144" fontSize="14">enabled</text><rect x="46" y="161" width="180" height="54" rx="7" className="bx" /><text x="136" y="183" textAnchor="middle" fontSize="14.5" fontWeight="600">Check for interrupt;</text><text x="136" y="203" textAnchor="middle" fontSize="14.5" fontWeight="600">process interrupt</text><path d="M226 188H296V46H200" className="ln" /><path d="M201 41v10l-8 -5z" className="hd" />`
      : html`<path d="M110 124V135" className="ln" /><path d="M105 134h10l-5 7z" className="hd" /><text x="110" y="155" textAnchor="middle" fontSize="15" fontWeight="800">HALT</text>`}</svg></div>`;

  // two ways through two handlers: the path visits the lanes User, X, Y
  const Nest = () => { const D = [['Sequential', [0, 1, 0, 2, 0]], ['Nested', [0, 1, 2, 1, 0]]], lane = [22, 70, 118]; return html`<div className="hf-arch3-svg hf-in"><svg viewBox="0 0 312 156" role="img" aria-label="Sequential and nested interrupt processing">${D.map(([n, path], q) => html`<g key=${n} transform=${`translate(${q * 164} 0)`}><text x="70" y="15" textAnchor="middle" fontSize="15" fontWeight="800">${n}</text>${['User', 'X', 'Y'].map((x, j) => html`<g key=${x}><text x=${lane[j]} y="36" textAnchor="middle" fontSize="14">${x}</text><path d=${`M${lane[j]} 42V152`} className="ln" style=${{ opacity: .25 }} /></g>`)}<path className="pa" d=${path.map((l, j) => (j ? 'L' : 'M') + lane[l] + ' ' + (44 + j * 21) + 'V' + (59 + j * 21)).join('')} /></g>`)}</svg></div>`; };

  H.chapters.arch[3] = {
    title: 'Computer Function and Buses', kicker: 'Chapter 3', run: 'computer function and buses',
    ar: { title: 'الكمبيوتر بينفذ إزاي', kicker: 'الفصل 3', run: 'التنفيذ والـ interrupts والـ buses' },
    pages(K, kit) {
      const { H1, H2, H3, P: Pa, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar';
      const t = (en, ar) => A ? ar : en, X = (en, ar) => T(t(en, ar));
      const lec = kit.course.lectures.find(l => l.n === 3), arQ = ((window.AR && window.AR.arch && window.AR.arch.lectures && window.AR.arch.lectures[3]) || {}).quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      const ask = (id, re, src) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const mq = (id, re) => ask(id, re, true), pq = (id, re) => ask(id, re, false);
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<p className="hf-p small hf-in">${X(en, ar)}</p>`;
      const L2 = s => `<bdi dir="ltr">${s}</bdi>`;
      const TB = ({ cols, rows, head, ltr }) => html`<div className="hf-arch3-tb hf-in" dir=${ltr ? 'ltr' : null} style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-arch3-two hf-in">${[a, b].map((x, i) => html`<div key=${i}><b className="t">${T(x[0])}</b><p>${T(x[1])}</p></div>`)}</div>`;
      const U = (...s) => html`<p className="hf-arch3-u hf-in">${T(s.join('<br>'))}</p>`;
      const Ans = ({ lines }) => html`<div>${lines.map((l, i) => html`<p key=${i} className="hf-arch3-ans">${T(l)}</p>`)}</div>`;
      const fig = (name, en, ar) => html`<${Fig} name=${name} head=${t(en, ar)} />`;
      const Q = (...m) => m.map((x, i) => html`<${Box} key=${i} kind="exam">${x}</${Box}>`);
      const PQ = m => html`<${Box} kind="exam" title=${t('Practice question', 'سؤال تدريب')}>${m}</${Box}>`;
      const OPS = html`<p className="hf-p small hf-in">${X('0001 = load AC, 0010 = store AC, 0101 = add to AC.', 'الـ opcodes: <span class="ltr">0001 = load, 0010 = store, 0101 = add</span>')}</p>`;
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('You put a pizza in the oven. Do you stand in front of the glass for 20 minutes, or do you study and let the bell call you?', 'حطيت بيتزا في الفرن. هتقف قدام الإزاز 20 دقيقة، ولا هتذاكر وتسيب الجرس يناديك؟')}</${Box}>
          ${S('The processor has the same choice every time it talks to a slow device. The bell is called an <b>interrupt</b>. (Our story, not the slides\'.)', 'الـ processor عنده نفس الاختيار كل ما يكلم جهاز بطيء. والجرس اسمه <b>interrupt</b>. (الحكاية من عندنا مش من الـ slides.)')}
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Type in the boxes.</b> The traces here are the real exam problems.', '<b>اكتب في المربعات.</b> المسائل اللي هنا هي مسائل الامتحانات الحقيقية.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="mk">‡</span><span>${X('is not on the slides, or corrects them.', 'معناها إن الكلام مش في الـ slides، أو تصحيح ليها.')}</span></div>
          </div>
          <${Grow} />
          <${Hand} red=${true}>${t('one problem of this chapter came in 5 of 6 papers', 'فيه مسألة هنا جت في 5 من 6 امتحانات')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">3</span><span className="t">${A ? html`الفصل التالت<br/>التنفيذ والـ buses` : html`Chapter three<br/>Function and buses`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Fetch. Execute. Repeat.', 'هات. نفّذ. كرّر.')}</${H1}></div>
          <${Talk} who="cpu">${X('People think I am clever. I do two things: I <b>fetch</b> an instruction and I <b>execute</b> it.', 'الناس فاكراني عبقري. أنا بعمل حاجتين بس: <b>أجيب</b> تعليمة، و<b>أنفذها</b>.')}</${Talk}>
          <${Talk} who="dev" flip=${true}>${X('And then?', 'وبعدين؟')}</${Talk}>
          <${Talk} who="cpu">${X('Then the next one. Unless somebody <b>interrupts</b> me.', 'وبعدين اللي بعدها. إلا لو حد <b>قاطعني</b>.')}</${Talk}>
          <${Pa}>${X('You will run a program by hand, box by box, let three devices interrupt it, and see the wires that connect it all.', 'هتشغّل برنامج بإيدك مربع مربع، وتخلي 3 أجهزة يقاطعوه، وتشوف الأسلاك اللي موصلة كل ده.')}</${Pa}>`),

        page(html`
          <${H1}>${t('A machine with one trick', 'ماكينة بتعرف حاجة واحدة')}</${H1}>
          ${S('<b>Hardwired systems are inflexible</b>: a new task needs new wiring. <b>General purpose hardware can do different tasks, given correct control signals.</b>', 'الـ <b>hardwired systems مش مرنة</b>: شغلانة جديدة يعني توصيل جديد. أما الـ <b>general purpose hardware</b> فبيعمل شغلانات مختلفة لو خد الـ control signals الصح.')}
          <${Wiring} />
          <${Grow} />
          ${S('Instead of re-wiring, <b>supply a new set of control signals</b>. The instruction codes enter an <b>instruction interpreter</b>, which makes the signals.', 'بدل ما نعيد التوصيل، <b>بندي مجموعة control signals جديدة</b>. الـ instruction codes بتدخل على <b>instruction interpreter</b> وهو اللي بيطلع الإشارات.')}`, t('Hardwired or programmed', 'توصيل ثابت ولا برنامج')),

        page(html`
          <${H2}>${t('So what is a program?', 'يعني إيه برنامج؟')}</${H2}>
          <${Def}>${X('A <b>sequence of steps</b>. For each step, an arithmetic or logical operation is done. For each operation, a different set of control signals is needed.', 'هو <b>سلسلة خطوات</b>. كل خطوة عملية حسابية أو منطقية، وكل عملية محتاجة مجموعة control signals مختلفة.')}</${Def}>
          <${H3}>${t('Function of the control unit', 'وظيفة الـ control unit')}</${H3}>
          ${S('For each operation a <b>unique code</b> is provided, e.g. ADD, MOVE. A hardware segment <b>accepts the code and issues the control signals</b>.', 'كل عملية ليها <b>كود مميز</b> زي ADD و MOVE. وجزء من الـ hardware <b>بياخد الكود ويطلع الـ control signals</b>.')}
          <${H3}>${t('The components', 'المكونات')}</${H3}>
          <${UL} items=${A ? ['الـ <b>control unit والـ ALU</b> مع بعض هما الـ <b>CPU</b>.', 'البيانات والتعليمات لازم تدخل والنتايج تخرج: ده الـ <b>input/output</b>.', 'مكان مؤقت للكود والنتايج: ده الـ <b>main memory</b>.'] : ['The <b>control unit</b> and the <b>arithmetic and logic unit</b> constitute the <b>CPU</b>.', 'Data and instructions get in and results out: <b>input/output</b>.', 'Temporary storage of code and results: <b>main memory</b>.']} />
          <${Grow} />
          <${Hand}>${t('one code in, many signals out', 'كود واحد يدخل، إشارات كتير تطلع')}</${Hand}>`, t('Program and control unit', 'البرنامج والـ control unit')),

        page(html`
          <${H1}>${t('The computer from above', 'الكمبيوتر من فوق')}</${H1}>
          <div className="hf-arch3-top hf-in"><div><b>CPU</b><p>${['PC', 'IR', 'MAR', 'MBR', 'I/O AR', 'I/O BR'].map(x => html`<span key=${x}>${x}</span>`)}<span className="w">execution unit</span></p></div>
            <div><b>Main memory</b><span>0: instruction</span><span>1: instruction</span><span>...</span><span>data</span><span>n - 1</span></div>
            <div><b>I/O module</b><span>I/O</span><span>buffers</span></div><div className="bus">system bus</div></div>
          <${UL} items=${A ? ['تلات بلوكات موصلين بالـ <b>system bus</b>.', '<b>التعليمات والبيانات في نفس الـ memory</b>، بس في أماكن مختلفة. الأماكن مترقمة من 0 لحد ' + L2('n - 1') + '.', 'جوه الـ I/O module فيه <b>buffers</b> بتشيل البيانات مؤقتًا لحد ما تتبعت ‡.'] : ['Three blocks joined by the <b>system bus</b>.', '<b>Instructions and data are in the same memory</b>, only in different locations, numbered 0 to n - 1.', 'The I/O module contains <b>buffers</b>, which hold data temporarily until it can be sent on ‡.']} />
          <${Grow} />
          <${Talk} who="mem">${X('Instruction or number? To me they are all just words with an address.', 'تعليمة ولا رقم؟ بالنسبة لي كلهم كلمات وليها عنوان.')}</${Talk}>`, t('Top level view', 'الـ top level view')),

        page(html`
          <${H2}>${t('Six registers, two jobs', 'ست registers وشغلانتين')}</${H2}>
          <${TB} cols="auto 1fr" rows=${A ? [['PC', 'الـ <b>program counter</b>: عنوان التعليمة الجاية'], ['IR', 'الـ <b>instruction register</b>: التعليمة اللي بتتنفذ'], ['MAR', 'الـ <b>memory address register</b>: عنوان الـ word اللي هنقراها أو نكتبها'], ['MBR', 'الـ <b>memory buffer register</b>: الـ word اللي اتقرت أو هتتكتب'], ['I/O AR', 'الـ <b>input/output address register</b>: أنهي جهاز ‡'], ['I/O BR', 'الـ <b>input/output buffer register</b>: البيانات مع الـ I/O module ‡']] : [['PC', '<b>Program counter</b>: address of the next instruction to fetch'], ['IR', '<b>Instruction register</b>: the instruction being executed'], ['MAR', '<b>Memory address register</b>: address of the word to read or write'], ['MBR', '<b>Memory buffer register</b>: the word read, or to be written'], ['I/O AR', '<b>Input/output address register</b>: which I/O device ‡'], ['I/O BR', '<b>Input/output buffer register</b>: data exchanged with the I/O module ‡']]} />
          <${Grow} />
          <${Hand}>${t('AR = an address, BR = the data', 'حرفين AR يعني عنوان، و BR يعني بيانات')}</${Hand}>`, t('The registers', 'الـ registers')),

        page(html`${Q(mq('e-pc', /^Program counter \(PC\): Contains the address/))}
          <${Match} id="regs" left=${['IR', 'MAR', 'MBR']} right=${A ? ['الكلمة اللي اتقرت', 'التعليمة اللي بتتنفذ', 'عنوان الكلمة في الـ memory'] : ['The word that was read', 'Instruction being executed', 'Address of the word']} answer=${[1, 2, 0]} />`),

        page(html`
          <${H1}>${t('The instruction cycle', 'الـ instruction cycle')}</${H1}>
          ${S('Two steps: the <b>fetch cycle</b> and the <b>execute cycle</b>. Then back to fetch, or HALT.', 'خطوتين: الـ <b>fetch cycle</b> والـ <b>execute cycle</b>. وبعدها نرجع للـ fetch، أو HALT.')}
          <${Cycle} />
          <${Grow} />
          <${Box} kind="watch">${S('"Explain the fetch cycle" wants the five points of the next page <b>and</b> this small figure.', 'لو السؤال <b>Explain the fetch cycle</b> اكتب الخمس نقط اللي في الصفحة الجاية <b>وارسم</b> الرسمة الصغيرة دي.')}</${Box}>`, t('The instruction cycle', 'الـ instruction cycle')),

        page(html`
          <${H2}>${t('Fetch, in five points', 'الـ fetch في خمس نقط')}</${H2}>
          <${TB} cols="auto 1fr" rows=${A ? [['1', 'الـ <b>PC</b> شايل عنوان التعليمة الجاية.'], ['2', 'الـ processor بيجيب التعليمة من المكان اللي الـ PC بيشاور عليه.'], ['3', 'يزود الـ PC، <b>إلا لو اتقاله غير كده</b>.'], ['4', 'التعليمة بتتحط في الـ <b>IR</b>.'], ['5', 'الـ processor بيفسر التعليمة وينفذ المطلوب.']] : [['1', '<b>PC</b> holds the address of the next instruction to fetch.'], ['2', 'Processor fetches the instruction from the memory location pointed to by PC.'], ['3', 'Increment PC, <b>unless told otherwise</b>.'], ['4', 'Instruction is loaded into the Instruction Register (<b>IR</b>).'], ['5', 'Processor interprets the instruction and performs the required actions.']]} />
          <${Dumb} qa=${A ? [['مين اللي بيقوله "غير كده"؟', 'تعليمة زي الـ jump. بتحط في الـ PC عنوان جديد، وهنشوفها كمان شوية.']] : [['Who "tells it otherwise"?', 'An instruction such as a jump. It puts a new address in the PC. We meet it in a few pages.']]} />
          <${Grow} />
          <${Hand}>${t('point, bring, count, load, do', 'شاور، هات، عدّ، حُط، نفّذ')}</${Hand}>`, t('The fetch cycle', 'الـ fetch cycle')),

        page(html`
          <${H2}>${t('Put the fetch cycle in order', 'رتّب الـ fetch cycle')}</${H2}>
          <${Order} id="ofetch" mix=${[3, 0, 4, 2, 1]} lines=${A ? ['الـ PC فيه عنوان التعليمة الجاية', 'هات التعليمة من المكان اللي الـ PC بيشاور عليه', 'زوّد الـ PC (إلا لو اتقاله غير كده)', 'حُط التعليمة في الـ IR', 'فسّر التعليمة ونفّذ المطلوب'] : ['PC holds the address of the next instruction', 'Fetch the instruction from the location pointed to by PC', 'Increment PC, unless told otherwise', 'Load the instruction into IR', 'Interpret it and perform the required actions']} />
          <${Grow} />
          <${Talk} who="lens">${X('In a midterm this was a question on its own: <b>Fetch cycle:</b> and an empty space.', 'في ميدتيرم كان ده سؤال لوحده: مكتوب <b>Fetch cycle</b> وبعدها فراغ.')}</${Talk}>`),

        page(html`
          <${H1}>${t('Execute: five kinds of action', 'الـ execute: خمس أنواع شغل')}</${H1}>
          <${TB} cols="auto 1fr" rows=${A ? [['Processor-memory', 'نقل بيانات بين الـ CPU والـ main memory'], ['Processor I/O', 'نقل بيانات بين الـ CPU والـ I/O module'], ['Data processing', 'عملية حسابية أو منطقية على البيانات'], ['Control', '<b>تغيير ترتيب التنفيذ</b>، زي الـ jump أو GOTO'], ['Combination', 'خليط من اللي فوق']] : [['Processor-memory', 'data transfer between CPU and main memory'], ['Processor I/O', 'data transfer between CPU and I/O module'], ['Data processing', 'some arithmetic or logical operation on data'], ['Control', 'an instruction may specify that the <b>sequence of execution be altered</b>, e.g. jump (GOTO)'], ['Combination', 'of the above']]} />
          ${S('One instruction may need more than one: 5941, which you meet soon, <b>reads memory and also adds</b>.', 'ممكن تعليمة واحدة تحتاج أكتر من نوع: ' + L2('5941') + ' اللي هنقابلها قريب <b>بتقرا من الـ memory وكمان بتجمع</b>.')}
          <${Grow} />
          <${Hand}>${t('memory, I/O, data, control, mix', 'الـ memory، الـ I/O، البيانات، الـ control، خليط')}</${Hand}>`, t('The execute cycle', 'الـ execute cycle')),

        page(html`
          <${H2}>${t('Told otherwise: a jump', 'اتقاله غير كده: jump')}</${H2}>
          ${S('The processor fetches an instruction from location <b>149</b>, which specifies that the next instruction be from location <b>182</b>. It remembers this by <b>setting the program counter to 182</b>. The next fetch is from <b>182 rather than 150</b>.', 'الـ processor جاب تعليمة من المكان <b>149</b>، والتعليمة بتقول إن اللي بعدها في <b>182</b>. بيفتكر ده إنه <b>يحط 182 في الـ PC</b>. فالـ fetch الجاي من <b>182 مش من 150</b>.')}
          ${Q(mq('l-149', /instruction fetched from location 149/))}`, t('Control: the jump', 'الـ control: الـ jump')),
        page(fig('ac-3-jump', 'Watch the PC change its mind', 'شوف الـ PC وهو بيغير رأيه')),

        page(html`
          <${H2}>${t('Which kind of action?', 'أنهي نوع شغل؟')}</${H2}>
          <${Sort} id="sx" bins=${[['M', 'Processor-memory'], ['IO', 'Processor I/O'], ['D', 'Data processing'], ['C', 'Control']]} items=${A ? [['حمّل الـ AC من المكان 940', 0], ['كمّل من العنوان 182', 3], ['ابعت حرف للـ I/O module بتاع الـ printer', 1], ['اعمل AND بين رقمين', 2], ['خزّن الـ AC في 941', 0], ['اقرا اللي في الـ I/O module بتاع الـ keyboard', 1]] : [['Load AC from location 940', 0], ['Continue at address 182', 3], ['Send a character to the printer\'s I/O module', 1], ['AND two numbers', 2], ['Store AC in 941', 0], ['Read what the keyboard\'s I/O module holds', 1]]} />
          <${Grow} />
          ${S('M = processor-memory, IO = processor I/O, D = data processing, C = control. (Our examples.)', 'الحروف: M للـ memory، و IO للـ I/O، و D للبيانات، و C للـ control. (الأمثلة من عندنا.)')}`),

        page(html`
          <${Box} kind="exam"><p className="hf-p small"><b>${T('Explain the Fetch cycle and the Execute cycle. (5 marks)')}</b></p>
            ${S('Final 2023/24 first term. Midterm 2023/24: fetch in model A, execute in model B. Write it on paper first.', 'فاينل ترم أول 2023/24. وميدتيرم 2023/24: الـ fetch في نموذج A والـ execute في B. اكتبها على ورقة الأول.')}
            <${Reveal} id="r-fe"><${Ans} lines=${A ? ['الـ <b>fetch</b>: الـ PC فيه عنوان التعليمة الجاية. نجيبها من المكان ده. نزود الـ PC إلا لو اتقاله غير كده. نحطها في الـ IR. نفسرها وننفذ المطلوب.', 'الـ <b>execute</b>: نوع من دول: processor-memory، أو processor I/O، أو data processing، أو control (مثال: 149 بتقول 182، فالـ PC يبقى 182 مش 150)، أو خليط.', 'وارسم: START ثم fetch ثم execute، وسهم راجع للـ fetch، و HALT.'] : ['<b>Fetch:</b> PC holds the address of the next instruction. Fetch it from that location. Increment PC, unless told otherwise. Load it into IR. Interpret it and perform the required actions.', '<b>Execute</b>, one of: processor-memory; processor I/O; data processing; control (e.g. 149 says 182, so PC = 182, not 150); a combination.', '<b>Draw:</b> START, fetch next instruction, execute instruction, the arrow back to fetch, HALT.']} /></${Reveal}></${Box}>
          <${Grow} />
          <${Talk} who="lens">${X('Name each action <b>and</b> say what moves between what.', 'اكتب اسم كل نوع <b>وكمان</b> إيه اللي بيتنقل بين مين ومين.')}</${Talk}>`, t('Exam: explain both cycles', 'امتحان: اشرح المرحلتين')),

        page(html`
          <${H1}>${t('Meet the example machine', 'الماكينة بتاعة المثال')}</${H1}>
          <div className="hf-arch3-svg hf-in"><svg viewBox="0 0 312 132" role="img" aria-label="Instruction format and integer format, 16 bits each"><text x="4" y="14" fontSize="14">0</text><text x="62" y="14" fontSize="14">3</text><text x="82" y="14" fontSize="14">4</text><text x="290" y="14" fontSize="14">15</text><rect x="2" y="19" width="77" height="34" className="kb" /><rect x="79" y="19" width="231" height="34" className="bx" /><text x="40" y="41" textAnchor="middle" fontSize="15" fontWeight="700">opcode</text><text x="194" y="41" textAnchor="middle" fontSize="15" fontWeight="700">address</text>
            <text x="4" y="80" fontSize="14">0</text><text x="24" y="80" fontSize="14">1</text><text x="290" y="80" fontSize="14">15</text><rect x="2" y="85" width="19" height="34" className="kb" /><rect x="21" y="85" width="289" height="34" className="bx" /><text x="165" y="107" textAnchor="middle" fontSize="15" fontWeight="700">magnitude</text></svg></div>
          <${UL} items=${A ? ['الـ <b>instruction</b>: 4 bits للـ opcode و 12 للـ address.', 'الـ <b>integer</b>: الـ bit رقم 0 للإشارة (مرسوم من غير اسم)، والباقي magnitude.', 'الـ registers: <b>PC</b> عنوان التعليمة، <b>IR</b> التعليمة اللي بتتنفذ، <b>AC</b> (accumulator) تخزين مؤقت.'] : ['<b>Instruction:</b> 4 bits of opcode, 12 bits of address.', '<b>Integer:</b> bit 0 is the sign (drawn without a name), the other 15 are the magnitude.', '<b>Registers:</b> PC = address of instruction, IR = instruction being executed, AC (accumulator) = temporary storage.']} />
          <${Grow} />
          ${S('4 bits give 2<sup>4</sup> = 16 opcodes, 12 bits reach 2<sup>12</sup> = 4096 words ‡.', 'بـ 4 bits نعمل 16 opcode، وبـ 12 bits نوصل لـ 4096 word ‡.')}`, t('The example machine', 'ماكينة المثال')),

        page(html`
          <${H2}>${t('Three opcodes are enough', 'تلات opcodes كفاية')}</${H2}>
          <${TB} ltr=${true} head=${true} cols="auto auto 1fr" rows=${[['Opcode', 'Hex', 'Meaning'], ['0001', '1', 'Load AC from memory'], ['0010', '2', 'Store AC to memory'], ['0101', '5', 'Add to AC from memory']]} />
          ${S('One hex digit is 4 bits. So the <b>first digit is the opcode</b> and the <b>last three are the address</b>.', 'كل رقم hex بـ 4 bits. يبقى <b>أول رقم هو الـ opcode</b> و<b>آخر تلاتة هم العنوان</b>.')}
          ${U('1940 = 1 | 940', '0001 | 1001 0100 0000', 'load AC from 940')}
          <${Box} kind="watch">${S('Add is <b>5</b>, not 3. 0101 is five. And 2 <b>writes</b> to memory: it is the only one of the three that changes a memory word.', 'الـ add هو <b>5</b> مش 3، لأن 0101 يعني خمسة. و 2 <b>بيكتب</b> في الـ memory: هو الوحيد فيهم اللي بيغير مكان في الـ memory.')}</${Box}>
          <${Grow} />
          <${Hand}>${t('1 in, 2 out, 5 add', 'واحد يدخّل، اتنين يخرّج، خمسة يجمع')}</${Hand}>`, t('The opcodes', 'الـ opcodes')),
        page(fig('ac-3-format', 'Flip a bit, change the meaning', 'اقلب bit والمعنى يتغير')),
        page(html`
          <${H2}>${t('Read these six words', 'اقرا الست كلمات دول')}</${H2}>
          <${Decode} />
          <${Grow} />
          <${Talk} who="bug">${X('1205 loads from 205. If you read the 2 as "store", I win.', 'الكلمة ' + L2('1205') + ' بتعمل load من 205. لو قريت الـ 2 على إنها store يبقى أنا كسبت.')}</${Talk}>`),

        page(html`
          <${H1}>${t('Run it by hand', 'شغّلها بإيدك')}</${H1}>
          ${S('The lecture\'s program: add the word at <b>940</b> to the word at <b>941</b> and store the result in 941.', 'برنامج المحاضرة: اجمع اللي في <b>940</b> على اللي في <b>941</b> وخزّن الناتج في 941.')}
          <${Mem} p=${P.slide} />
          ${S('Translate it first:', 'ترجمها الأول:')}
          ${U('300: load AC from 940', '301: add 941 to AC', '302: store AC in 941')}
          ${S('Three instructions = three fetches + three executes = <b>six steps</b>. One box for each.', 'تلات تعليمات يعني 3 مرات fetch و 3 مرات execute: <b>ست خطوات</b>. وكل خطوة ليها مربع.')}
          <${Grow} />
          <${Hand} red=${true}>${t('10 marks in most papers', 'عليها 10 درجات في الامتحان')}</${Hand}>`, t('The worked example', 'مثال المحاضرة')),
        page(html`
          <${H2}>${t('Instruction 1: load', 'التعليمة الأولى: load')}</${H2}>
          <${Boxes} p=${P.slide} steps=${[1, 2]} />
          <${UL} items=${A ? ['<b>خطوة 1 (fetch):</b> الـ PC فيه 300، عنوان أول تعليمة. الكلمة ' + L2('1940') + ' دخلت الـ IR، والـ PC بيزيد.', '<b>خطوة 2 (execute):</b> أول 4 bits في الـ IR بيقولوا حمّل الـ AC، والـ 12 bits الباقيين بيقولوا العنوان 940. فالـ AC بقى ' + L2('0003') + '.'] : ['<b>Step 1 (fetch):</b> the PC contains 300, the address of the first instruction. The value 1940 is loaded into IR and the PC is incremented.', '<b>Step 2 (execute):</b> the first 4 bits in IR say that the AC is to be loaded; the remaining 12 bits specify the address 940. AC = 0003.']} />
          <${Grow} />
          <${Hand}>${t('red = what this step changed', 'الأحمر هو اللي اتغير في الخطوة')}</${Hand}>`),
        page(html`
          <${H2}>${t('Instruction 2: add', 'التعليمة التانية: add')}</${H2}>
          <${Boxes} p=${P.slide} steps=${[3, 4]} />
          <${UL} items=${A ? ['<b>خطوة 3 (fetch):</b> التعليمة الجاية ' + L2('5941') + ' جت من المكان 301، والـ PC بيزيد.', '<b>خطوة 4 (execute):</b> القديم اللي في الـ AC بيتجمع على اللي في 941، والناتج في الـ AC: <span class="ltr">3 + 2 = 5</span>'] : ['<b>Step 3 (fetch):</b> the next instruction (5941) is fetched from location 301 and PC is incremented.', '<b>Step 4 (execute):</b> the old contents of the AC and the contents of location 941 are added, and the result is stored in the AC: 3 + 2 = 5.']} />
          <${Grow} />
          <${Talk} who="mem">${X('You only read my 941. It still holds 0002.', 'إنت قريت الـ 941 بس. لسه فيها ' + L2('0002') + '.')}</${Talk}>`),
        page(html`
          <${H2}>${t('Instruction 3: store', 'التعليمة التالتة: store')}</${H2}>
          <${Boxes} p=${P.slide} steps=${[5, 6]} />
          <${UL} items=${A ? ['<b>خطوة 5 (fetch):</b> التعليمة ' + L2('2941') + ' جت من 302، والـ PC بيزيد.', '<b>خطوة 6 (execute):</b> اللي في الـ AC اتخزن في 941 فبقى ' + L2('0005') + '. القيمة ' + L2('0002') + ' اللي كانت هناك راحت.'] : ['<b>Step 5 (fetch):</b> the next instruction (2941) is fetched from location 302 and PC is incremented.', '<b>Step 6 (execute):</b> the contents of the AC are stored in location 941, so 941 = 0005. The value 0002 that was there is lost.']} />
          <${Box} kind="watch">${S('A store <b>copies</b> AC. It does not empty it: AC is still 0005 in the last box.', 'الـ store <b>بينسخ</b> الـ AC ومش بيفضيه: في آخر مربع لسه الـ AC فيه ' + L2('0005') + '.')}</${Box}>`),
        page(html`
          <${H2}>${t('The whole trace on one table', 'الـ trace كله في جدول')}</${H2}>
          <${TraceT} p=${P.slide} />
          ${S('Bold = changed in this step. Odd steps change only IR; even steps do the work.', 'اللي بخط تقيل اتغير في الخطوة دي. الخطوات الفردية بتغير الـ IR بس، والزوجية بتعمل الشغل.')}
          <${Grow} />
          <${Talk} who="proc">${X('Three instructions, six boxes. In every fetch box I only read. In every execute box something moves.', 'تلات تعليمات وست مربعات. في الـ fetch أنا بقرا بس، وفي الـ execute فيه حاجة بتتحرك.')}</${Talk}>`, t('The whole trace', 'الـ trace كله')),
        page(Q(mq('l-941', /^Execute the three instructions in addresses 300/))),
        page(fig('ac-3-trace', 'Step through it, then pick an exam problem', 'امشي فيها، وبعدين اختار مسألة امتحان')),

        page(html`
          <${H2}>${t('Which PC do I write?', 'أكتب أنهي PC؟')}</${H2}>
          <${Talk} who="dev">${X('The text says the PC is incremented <b>during the fetch</b>. But box 1 still shows 300!', 'الكلام بيقول إن الـ PC بيزيد <b>وقت الـ fetch</b>. بس مربع 1 لسه فيه 300!')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('The figure, and the official midterm answers, show the new PC only in the <b>next box</b>. Follow the figure.', 'الرسمة، وحل الـ midterm الرسمي، بيبينوا الـ PC الجديد في <b>المربع اللي بعده</b>. امشي على الرسمة.')}</${Talk}>
          ${U('300, 301, 301, 302, 302, 303')}
          <${UL} items=${A ? ['مربع الـ fetch: عنوان التعليمة اللي <b>بنجيبها</b>.', 'مربع الـ execute: عنوان التعليمة <b>الجاية</b>.', 'الـ AC فاضي في خطوة 1، عشان لسه محملناش حاجة.'] : ['Fetch box: the address of the instruction <b>being fetched</b>.', 'Execute box: the <b>next</b> address.', 'AC is empty in step 1: nothing has been loaded yet.']} />`, t('Which PC to write', 'أنهي PC تكتبه')),
        page(html`
          <${H2}>${t('The method, four moves', 'الطريقة في أربع حركات')}</${H2}>
          <${TB} cols="auto 1fr" rows=${A ? [['1', 'اكتب معنى كل تعليمة: أول رقم opcode، وآخر تلاتة عنوان.'], ['2', 'ارسم مربع لكل خطوة: الـ memory شمال، والـ PC والـ AC والـ IR يمين.'], ['3', 'في الـ <b>fetch</b>: انقل المربع اللي قبله وغيّر الـ <b>IR</b>.'], ['4', 'في الـ <b>execute</b>: الـ PC الجديد، والـ load والـ add بيغيروا الـ <b>AC</b>، والـ store بيغير <b>مكان في الـ memory</b>.']] : [['1', 'Write what each instruction means: first digit = opcode, last three = address.'], ['2', 'Draw one box per step: memory on the left, PC, AC, IR on the right.'], ['3', '<b>Fetch</b> box: copy the box before and change <b>IR</b>.'], ['4', '<b>Execute</b> box: the new PC; load or add changes <b>AC</b>, store changes <b>a memory word</b>.']]} />
          <${Box} kind="watch">${S('The exam gives you <b>Step 1 already drawn</b>. You draw steps 2 to 6. Read the last instruction carefully: some papers store in 940, some in 941.', 'الامتحان <b>بيديك Step 1 مرسومة</b> وإنت ترسم من 2 لـ 6. واقرا آخر تعليمة كويس: مرة بتخزن في 940 ومرة في 941.')}</${Box}>
          <${Grow} />
          <${Hand}>${t('last PC = first address + number of instructions', 'آخر PC هو أول عنوان + عدد التعليمات')}</${Hand}>`, t('How to solve it', 'طريقة الحل')),
        page(html`
          <${H2}>${t('Everything is hexadecimal', 'كله hexadecimal')}</${H2}>
          ${S('Add digit by digit. When a sum reaches 16, write (sum - 16) and <b>carry 1</b>. A = 10, B = 11, C = 12, D = 13, E = 14, F = 15.', 'اجمع رقم رقم. لو المجموع وصل 16، اكتب المجموع ناقص 16 و<b>شيل 1</b>. <span class="ltr">A = 10, B = 11, C = 12, D = 13, E = 14, F = 15</span>')}
          <${HexAdd} />`, t('Adding in hexadecimal', 'الجمع بالـ hexadecimal')),

        page(html`
          <${H2}>${t('Exam: Summer 2024/25', 'امتحان: صيف 2024/25')}</${H2}>
          <${Mem} p=${P.sum} />${OPS}
          <${Fill} id="f-sum" p=${P.sum} cols=${['pc', 'ac', 'ir', '940']} />
          <${Grow} />
          ${S('F = fetch box, E = execute box. Location 941 never changes: 0317.', 'حرف F يعني fetch و E يعني execute. والمكان 941 مش بيتغير: ' + L2('0317') + '.')}`, t('Exam trace: Summer 2024/25', 'مسألة صيف 2024/25')),
        page(html`
          <${H2}>${t('Exam: first term 2024/25', 'امتحان: ترم أول 2024/25')}</${H2}>
          <${Mem} p=${P.seven} />${OPS}
          <${Fill} id="f-705" p=${P.seven} cols=${['pc', 'ac', 'ir', '740']} />
          <${Grow} />
          <${Hand} red=${true}>${t('trap: C + 5', 'الفخ: C + 5')}</${Hand}>`, t('Exam trace: the 705 problem', 'مسألة الـ 705')),
        page(html`
          <${H2}>${t('Exam: 2023/24, twice', 'امتحان: 2023/24 مرتين')}</${H2}>
          ${S('Final of the second term and midterm model A: the same numbers.', 'فاينل الترم التاني وميدتيرم نموذج A: نفس الأرقام.')}
          <${Mem} p=${P.midA} />
          <${Fill} id="f-a" p=${P.midA} cols=${['pc', 'ac', 'ir', '940']} />
          <${Grow} />
          ${S('The official midterm answer draws only the five boxes you fill and numbers them from Step 1 again.', 'الحل الرسمي للميدتيرم راسم الخمس مربعات اللي بتملاهم بس، وبيعدّهم من Step 1 تاني.')}`, t('Exam trace: 2023/24 second term', 'مسألة ترم تاني 2023/24')),
        page(html`
          <${H2}>${t('Exam: midterm model B', 'امتحان: ميدتيرم نموذج B')}</${H2}>
          <${Mem} p=${P.midB} />${OPS}
          <${Fill} id="f-b" p=${P.midB} cols=${['pc', 'ac', 'ir', '941']} />
          <${Grow} />
          <${Hand}>${t('this one loads from 941 first', 'دي بتحمّل من 941 الأول')}</${Hand}>`, t('Exam trace: midterm model B', 'مسألة ميدتيرم B')),
        page(html`
          <${H2}>${t('Ours: the result goes to a third place', 'من عندنا: الناتج في مكان تالت')}</${H2}>
          <${Mem} p=${P.ours} />
          <${Fill} id="f-500" p=${P.ours} cols=${['pc', 'ac', 'ir', 'A22']} />
          <${Grow} />
          ${S('A20 and A21 keep their numbers. Check in decimal: 247 + 25 = 272 = 110 in hexadecimal.', 'المكانين ' + L2('A20') + ' و ' + L2('A21') + ' زي ما هم. وللتأكد بالعشري: <span class="ltr">247 + 25 = 272 = 110 hex</span>')}`, t('Practice trace: third location', 'تدريب: مكان تالت')),
        page(html`
          <${H2}>${t('Ours: four instructions', 'من عندنا: أربع تعليمات')}</${H2}>
          <${Mem} p=${P.three} />
          ${S('Add three numbers. Four instructions, so <b>8 steps</b>. Fill PC and AC.', 'اجمع 3 أرقام. أربع تعليمات يعني <b>8 خطوات</b>. املا الـ PC والـ AC.')}
          <${Fill} id="f-400" p=${P.three} cols=${['pc', 'ac', 'ir', '853']} ask=${['pc', 'ac']} />`, t('Practice trace: four instructions', 'تدريب: أربع تعليمات')),
        page(html`
          <${H2}>${t('Ours: five instructions', 'من عندنا: خمس تعليمات')}</${H2}>
          ${S('It starts at 2FE and the data are in C10 and C11. The IR column gives you the program.', 'بيبدأ من ' + L2('2FE') + ' والبيانات في ' + L2('C10') + ' و ' + L2('C11') + '. وعمود الـ IR فيه البرنامج.')}
          <${Fill} id="f-2fe" p=${P.five} cols=${['pc', 'ac', 'ir', 'C10', 'C11']} ask=${['pc', 'ac']} />`, t('Practice trace: five instructions', 'تدريب: خمس تعليمات')),
        page(html`
          <${H2}>${t('Three traps in that trace', 'تلات فخاخ في الـ trace ده')}</${H2}>
          <${Box} kind="watch"><${UL} items=${A ? ['بعد ' + L2('2FF') + ' بييجي <b>300</b>: الـ PC كمان بيعد بالـ hexadecimal.', 'الـ store مش بيفضي الـ AC. وخطوة 8 بتجمع القيمة <b>الجديدة</b> في ' + L2('C10') + ': <span class="ltr">0011 + 0011 = 0022</span>', 'المجموع <span class="ltr">9 + 8 = 17</span> عشري، وبيتكتب ' + L2('0011') + ' مش ' + L2('0017') + '.'] : ['After 2FF comes <b>300</b>: the PC counts in hexadecimal too.', 'A store does not empty the AC, and step 8 adds the <b>new</b> content of C10: 0011 + 0011 = 0022.', '9 + 8 = 17 in decimal, which is written <b>0011</b>, not 0017.']} /></${Box}>
          ${U('9 + 8 = 17 = 16 + 1', 'write 1, carry 1: 0011')}
          <${Grow} />
          <${Talk} who="bug">${X('Decimal habits are my favourite food.', 'أكتر حاجة بحبها إنك تنسى وتجمع بالعشري.')}</${Talk}>`, t('Three traps', 'تلات فخاخ')),
        page(fig('ac-3-practice', 'New numbers every time', 'كل مرة أرقام جديدة')),

        page(html`
          <${H1}>${t('Excuse me!', 'لو سمحت!')}</${H1}>
          <${Def}>${X('<b>Interrupt:</b> a mechanism by which other modules may <b>interrupt the normal sequence of processing</b>.', 'الـ <b>interrupt</b>: طريقة بتخلي الـ modules التانية <b>تقطع التسلسل الطبيعي للتنفيذ</b>.')}</${Def}>
          <${TB} cols="auto 1fr" rows=${A ? [['Program', 'نتيجة تنفيذ البرنامج نفسه، زي <b>overflow</b> أو <b>القسمة على صفر</b>'], ['Timer', 'بيطلع من الـ <b>timer</b> اللي جوه الـ processor. مستخدم في الـ <b>pre-emptive multi-tasking</b>'], ['I/O', 'بيبلغ إن <b>الـ I/O خلص أو حصل error</b>'], ['Hardware failure', 'عطل في الـ hardware. الـ slide كاتبة الاسم بس. مثال: انقطاع الكهربا أو خطأ parity في الـ memory ‡']] : [['Program', 'generated as a result of program execution, e.g. <b>overflow, division by zero</b>'], ['Timer', 'generated by the <b>internal processor timer</b>; used in <b>pre-emptive multi-tasking</b>'], ['I/O', 'to signal <b>completion of I/O or an error</b>'], ['Hardware failure', 'the slide gives only the name. Examples: power failure, memory parity error ‡']]} />
          <${Grow} />
          <${Hand}>${t('Program, Timer, I/O, Hardware', 'أربعة: Program و Timer و I/O و Hardware')}</${Hand}>`, t('Interrupts: four classes', 'الـ interrupts: أربع أنواع')),
        page(html`
          <${H2}>${t('Who is ringing?', 'مين اللي بيرن؟')}</${H2}>
          <${Sort} id="sint" bins=${[['P', 'Program'], ['T', 'Timer'], ['IO', 'I/O'], ['H', 'Hardware failure']]} items=${A ? [['القسمة على صفر', 0], ['الـ disk خلص القراية', 2], ['وقت الـ task ده خلص', 1], ['الكهربا قطعت ‡', 3], ['ناتج الجمع أكبر من المكان (overflow)', 0], ['الـ printer عنده error', 2]] : [['Division by zero', 0], ['The disk finished reading', 2], ['The time of this task is over', 1], ['Power failure ‡', 3], ['Overflow in an addition', 0], ['The printer reports an error', 2]]} />
          <${Grow} />
          <${Talk} who="clock">${X('I ring regularly, so no program keeps the processor for itself.', 'أنا برن كل شوية، عشان مفيش برنامج ياخد الـ processor لوحده.')}</${Talk}>`),
        page(Q(mq('l-class', /^Which class of interrupt is generated by overflow/))),

        page(html`
          <${H1}>${t('The program that writes', 'البرنامج اللي بيكتب')}</${H1}>
          ${S('A user program performs a series of <b>WRITE</b> calls interleaved with processing. Code segments <b>1, 2 and 3</b> do not involve I/O. The WRITE calls go to an <b>I/O program</b>, a system utility that performs the actual I/O operation.', 'البرنامج بينادي على <b>WRITE</b> كذا مرة ووسطهم معالجة. الأجزاء <b>1 و 2 و 3</b> كود عادي مفيهوش I/O. والـ WRITE بينادي على <b>I/O program</b>، وده system utility بيعمل الـ I/O الفعلي.')}
          <${TB} cols="auto 1fr" rows=${A ? [['4', 'تعليمات <b>بتجهّز</b> لعملية الـ I/O'], ['command', 'الـ <b>I/O command</b> نفسه'], ['5', 'تعليمات <b>بتنهي</b> العملية']] : [['4', 'a sequence of instructions to <b>prepare</b> for the actual I/O operation'], ['command', 'the actual <b>I/O command</b>'], ['5', 'a sequence of instructions to <b>complete</b> the operation']]} />
          ${S('<b>Older slides only:</b> section 5 may include setting a flag indicating the success or failure of the operation.', '<b>من الـ slides القديمة:</b> الجزء 5 ممكن يظبط flag بيقول العملية نجحت ولا فشلت.')}
          <${Grow} />
          <${Hand}>${t('main program: 1, WRITE, 2, WRITE, 3', 'البرنامج: جزء 1، WRITE، جزء 2، WRITE، جزء 3')}</${Hand}>`, t('Program flow control', 'الـ program flow control')),
        page(html`
          <${H2}>${t('Three ways it can go', 'تلات سيناريوهات')}</${H2}>
          ${S('<b>(a) No interrupts.</b> The I/O program is <b>hung up</b> waiting for the device; the user program is stopped at the WRITE call for a considerable time.', '<b>الحالة (a) من غير interrupts.</b> البرنامج واقف عند الـ WRITE وقت طويل مستني الجهاز.')}
          ${U('1, 4, wait, 5, 2, 4, wait, 5, 3')}
          ${S('<b>(b) Interrupts, short I/O wait.</b> Control returns to the user program and the I/O runs <b>concurrently</b>. The interrupt cuts 2 into 2a and 2b; the <b>interrupt handler</b> runs 5. No waiting.', '<b>الحالة (b) انتظار قصير.</b> البرنامج والـ I/O شغالين <b>في نفس الوقت</b>. الـ interrupt بيقسم 2 نصين، والـ <b>interrupt handler</b> بينفذ 5.')}
          ${U('1, 4, 2a, 5, 2b, 4, 3a, 5, 3b')}
          ${S('<b>(c) Interrupts, long I/O wait.</b> The second WRITE is reached <b>before</b> the first I/O is complete, so the program hangs up there.', '<b>الحالة (c) انتظار طويل.</b> البرنامج وصل للـ WRITE التانية <b>قبل</b> ما الأولى تخلص، فبيقف هناك.')}
          ${U('1, 4, 2, wait, 5, 4, 3, wait, 5')}`, t('No interrupts, short wait, long wait', 'التلات حالات')),
        page(fig('ac-3-flow', 'The same work, two clocks', 'نفس الشغل، ووقتين')),
        page(html`
          <${Fireside} sub=${t("Tonight's talk: Waiting and Interrupt. Who respects the processor's time?", 'كلام الليلة: الانتظار والـ interrupt. مين بيحترم وقت الـ processor؟')} />
          <${Chat} names=${A ? ['الانتظار', 'الـ interrupt'] : ['Waiting', 'Interrupt']} lines=${A ? [
            [0, 'أنا بسيط. ابعت الأمر واستنى.'], [1, 'وفي الوقت ده الـ processor بيعمل إيه؟'], [0, 'ولا حاجة. بس محدش بيقاطعه.'], [1, 'أنا بخليه يشتغل، وأرن لما الجهاز يخلص.'], [0, 'ولو الـ I/O طويل؟ هو كده كده هيقف عند الـ WRITE التانية.'], [1, 'صح، بس أقل منك: جزء من الوقت عدى وهو شغال ‡.']
          ] : [
            [0, 'I am simple. Send the command and stand still until the device is done.'], [1, 'And what does the processor do meanwhile?'], [0, 'Nothing. But nobody disturbs it.'], [1, 'I let it work and ring when the device is done.'], [0, 'And a long I/O? It still stops at the second WRITE.'], [1, 'True, but for less time: part of the I/O overlapped with work ‡.']
          ]} />`),

        page(html`
          <${H1}>${t('A third stop: the interrupt cycle', 'محطة تالتة: الـ interrupt cycle')}</${H1}>
          ${S('It is <b>added to the instruction cycle</b>. The processor checks for an interrupt, indicated by an <b>interrupt signal</b>.', 'دي مرحلة <b>بتتضاف على الـ instruction cycle</b>. الـ processor بيشوف فيه <b>interrupt signal</b> ولا لأ.')}
          <${Cycle} intr=${true} />
          ${S('<b>Disabled:</b> from execute straight back to fetch. <b>Enabled:</b> check first, then fetch.', 'لو <b>disabled</b>: من الـ execute على الـ fetch على طول. لو <b>enabled</b>: نفحص الأول وبعدين fetch.')}`, t('The interrupt cycle', 'الـ interrupt cycle')),
        page(html`
          <${H2}>${t('An interrupt is pending. What now?', 'فيه interrupt مستني. نعمل إيه؟')}</${H2}>
          ${S('No interrupt: fetch the next instruction. If one is pending, put these in order:', 'لو مفيش: هات التعليمة الجاية. لو فيه واحد مستني، رتّب دول:')}
          <${Order} id="oint" mix=${[2, 4, 0, 3, 1]} lines=${A ? ['وقّف تنفيذ البرنامج الحالي', 'احفظ الـ context', 'حُط في الـ PC عنوان أول الـ interrupt handler', 'نفّذ الـ interrupt', 'رجّع الـ context وكمّل البرنامج'] : ['Suspend execution of the current program', 'Save context', 'Set PC to the start address of the interrupt handler routine', 'Process the interrupt', 'Restore context and continue the interrupted program']} />
          <${Grow} />
          <${Def}>${X('<b>Context</b> = what the program needs to continue later, such as the PC and the other registers ‡.', 'الـ <b>context</b>: اللي البرنامج محتاجه عشان يكمل بعدين، زي الـ PC وباقي الـ registers ‡.')}</${Def}>`, t('Five actions', 'الخمس خطوات')),
        page(html`
          <${H2}>${t('After i comes i + 1. Always.', 'بعد i ييجي اللي بعدها. دايمًا.')}</${H2}>
          ${S('The user program runs instructions 1, 2, ..., i. The interrupt occurs after instruction <b>i</b>, control goes to the <b>interrupt handler</b>, and after its last instruction control returns to <b>i + 1</b>.', 'البرنامج بينفذ لحد التعليمة <b>i</b>. بعدها حصل interrupt، فروحنا للـ <b>interrupt handler</b>، وبعد آخر تعليمة فيه رجعنا للتعليمة <b>' + L2('i + 1') + '</b>.')}
          ${PQ(pq('p-dis', /what happens after the execute step when interrupts are disabled/))}`, t('Transfer of control', 'انتقال التحكم')),
        page(fig('ac-3-intcycle', 'Save it, leave, come back', 'احفظ، روح، ارجع')),

        page(html`
          <${H1}>${t('Two bells at once', 'جرسين مع بعض')}</${H1}>
          <${Nest} />
          <${Two} a=${[t('Disable interrupts', 'الـ disable interrupts'), t('The processor <b>ignores further interrupts</b> whilst processing one. They <b>remain pending</b> and are checked after the first is processed: handled <b>in sequence as they occur</b>.', 'الـ processor <b>بيتجاهل الباقي</b> وهو بيعالج واحد. الباقي <b>بيفضل pending</b> ويتفحص بعد الأول: <b>بالترتيب اللي جم بيه</b>.')]} b=${[t('Define priorities', 'الـ define priorities'), t('Low priority interrupts <b>can be interrupted by higher priority</b> ones. After the higher one, the processor <b>returns to the previous interrupt</b>.', 'الأقل priority <b>ممكن الأعلى يقطعه</b>. ولما الأعلى يخلص، <b>نرجع للـ interrupt اللي قبله</b>.')]} />
          ${S('Sequential: X to its end, back to the user program, then Y. Nested: Y starts in the middle of X, then back to X, then the user program.', 'الـ sequential: نخلّص X ونرجع للبرنامج وبعدين Y. والـ nested: من نص X نروح لـ Y، نرجع لـ X، وبعدين البرنامج.')}`, t('Multiple interrupts', 'كذا interrupt')),
        page(Q(mq('l-dis', /^While processing one interrupt the processor ignores/)), t('Question: two approaches', 'سؤال على الطريقتين')),
        page(html`
          <${H2}>${t('Printer, communications, disk', 'الـ printer والـ communications والـ disk')}</${H2}>
          <${TB} cols="auto 1fr" rows=${A ? [['t = 10', 'الـ <b>printer</b> قاطع. بيانات البرنامج راحت على الـ <b>system stack</b> وبدأ الـ printer ISR (interrupt service routine).'], ['t = 15', 'الـ <b>communications</b> قاطع، والـ priority بتاعته أعلى: الـ printer ISR وقف وحالته على الـ stack.'], ['t = 20', 'الـ <b>disk</b> قاطع، بس أقل من الـ communications: <b>بيستنى</b>.'], ['t = 25', 'الـ communications خلص. الـ disk أعلى من الـ printer، فبيشتغل الأول.'], ['t = 35', 'الـ disk خلص، والـ printer بيكمل.'], ['t = 40', 'الـ printer خلص، والبرنامج رجع.']] : [['t = 10', '<b>Printer</b> interrupt. User information goes on the <b>system stack</b>, the printer ISR (interrupt service routine) starts.'], ['t = 15', '<b>Communications</b>: higher priority, so the printer ISR is interrupted and its state is pushed onto the stack.'], ['t = 20', '<b>Disk</b>: lower priority than communications, so it is <b>simply held</b>.'], ['t = 25', 'Communications ends. The disk is above the printer: disk ISR first.'], ['t = 35', 'Disk ends, the printer ISR resumes.'], ['t = 40', 'Printer ends, the user program continues.']]} />
          <${Grow} />
          <${Hand}>${t('each ISR gets 10 units: 30 in total, 10 to 40', 'كل ISR خد 10 وحدات: 30 من 10 لحد 40')}</${Hand}>`, t('A time sequence', 'مثال الوقت')),
        page(fig('ac-3-isr', 'Same three bells, two rules', 'نفس التلات أجراس، وقاعدتين')),
        page(Q(mq('l-t20', /a disk interrupt occurs at t = 20/))),

        page(html`
          <${H1}>${t('All the units must be connected', 'كله لازم يتوصل')}</${H1}>
          <${Def}>${X('<b>Interconnection structure:</b> the collection of paths connecting the various modules of a computer (CPU, memory, I/O).', 'الـ <b>interconnection structure</b>: مجموعة المسارات اللي بتوصل الـ modules بتاعة الكمبيوتر ببعض (CPU و memory و I/O).')}</${Def}>
          ${S('Each type of unit has a different type of connection.', 'ولكل نوع وحدة شكل توصيل مختلف.')}
          <${Two} a=${[t('Memory', 'الـ memory'), t('N words, numbered 0 to N - 1. Receives and sends <b>data</b>; receives <b>addresses</b>; receives <b>control signals</b> Read and Write (older slides add Timing).', 'فيها N words من 0 لـ ' + L2('N - 1') + '. بتستقبل وتبعت <b>data</b>، وبتستقبل <b>addresses</b>، وبتستقبل <b>control signals</b> هم Read و Write (والـ slides القديمة مزودة Timing).')]} b=${[t('CPU', 'الـ CPU'), t('Reads <b>instructions and data</b>; writes out data after processing; sends <b>control signals</b> to other units; receives and acts on <b>interrupts</b>.', 'بيقرا <b>تعليمات وبيانات</b>، ويكتب البيانات بعد المعالجة، ويبعت <b>control signals</b> لباقي الوحدات، ويستقبل الـ <b>interrupts</b> ويتصرف.')]} />
          <${Grow} />
          ${S('CPU figure: in = instructions, data, interrupt signals. Out = address, control signals, data.', 'رسمة الـ CPU: الداخل instructions و data و interrupt signals. والخارج address و control signals و data.')}`, t('Interconnection structures', 'الـ interconnection structures')),
        page(html`
          <${H2}>${t('I/O: similar to memory, plus a phone', 'الـ I/O: زي الـ memory ومعاها تليفون')}</${H2}>
          <${UL} items=${A ? ['من وجهة نظر الكمبيوتر الـ I/O <b>شبه الـ memory</b>.', '<b>الـ output:</b> ياخد data من الكمبيوتر ويبعتها للـ peripheral. <b>والـ input:</b> العكس.', 'بيستقبل control signals من الكمبيوتر، ويبعت control signals للـ peripherals.', 'بيستقبل addresses، زي <b>port number</b> بيحدد الـ peripheral.', 'بيبعت <b>interrupt signals</b>.'] : ['<b>Similar to memory</b> from the computer\'s viewpoint.', '<b>Output:</b> receive data from computer, send data to peripheral. <b>Input:</b> receive data from peripheral, send data to computer.', 'Receive control signals from computer; send control signals to peripherals.', 'Receive addresses from computer, e.g. <b>port number to identify peripheral</b>.', 'Send <b>interrupt signals</b> (control).']} />
          <${Def}>${X('<b>Inside an I/O module</b> (figure). Bus side: data, address and control lines. Inside: data registers, status/control registers, I/O logic. Device side: one <b>external device interface logic</b> per device, with data, status and control lines.', '<b>جوه الـ I/O module</b> (الرسمة). ناحية الـ bus: data و address و control lines. جواه: data registers و status/control registers و I/O logic. وناحية الأجهزة: لكل جهاز <b>external device interface logic</b> بخطوط data و status و control.')}</${Def}>`, t('The I/O connection', 'توصيلة الـ I/O')),
        page(html`
          <${H2}>${t('Five types of transfer', 'خمس أنواع نقل')}</${H2}>
          <${TB} cols="auto 1fr" rows=${A ? [['1', '<b>من الـ memory للـ processor:</b> بيقرا تعليمة أو وحدة بيانات'], ['2', '<b>من الـ processor للـ memory:</b> بيكتب وحدة بيانات'], ['3', '<b>من الـ I/O للـ processor:</b> بيقرا من جهاز عن طريق I/O module'], ['4', '<b>من الـ processor للـ I/O:</b> بيبعت بيانات للجهاز'], ['5', '<b>بين الـ I/O والـ memory</b> مباشرة']] : [['1', '<b>Memory to processor:</b> reads an instruction or a unit of data'], ['2', '<b>Processor to memory:</b> writes a unit of data'], ['3', '<b>I/O to processor:</b> reads data from a device via an I/O module'], ['4', '<b>Processor to I/O:</b> sends data to the I/O device'], ['5', '<b>I/O to or from memory</b>']]} />
          <${Def}>${X('In case 5 the I/O module exchanges data directly with memory, <b>without going through the processor</b>, using <b>Direct Memory Access (DMA)</b>.', 'في الحالة 5 الـ I/O module بيتبادل البيانات مع الـ memory على طول، <b>من غير ما يعدي على الـ processor</b>، بالـ <b>Direct Memory Access (DMA)</b>.')}</${Def}>
          <${Grow} />
          <${Hand}>${t('each pair in both directions; only DMA skips the CPU', 'كل اتنين رايح جاي، والـ DMA بس بيفوّت الـ CPU')}</${Hand}>`, t('Five types of transfer', 'أنواع النقل')),
        page(fig('ac-3-bus', 'Send something on the bus', 'ابعت حاجة على الـ bus')),

        page(html`
          <${H1}>${t('The bus', 'الـ bus')}</${H1}>
          <${Def}>${X('<b>A bus is a communication pathway connecting two or more devices.</b> Usually <b>broadcast</b>. Often <b>grouped</b>: a 32 bit data bus is 32 separate single bit channels.', 'الـ <b>bus</b> مسار اتصال بيوصل <b>جهازين أو أكتر</b>. غالبًا <b>broadcast</b> (الكل بيسمع). وغالبًا <b>grouped</b>: الـ 32 bit data bus هو 32 channel كل واحد بـ bit.')}</${Def}>
          <${TB} cols="auto 1fr" rows=${A ? [['Data bus', 'بينقل الـ data، ومفيش فرق هنا بين data و instruction. <b>العرض أساس الأداء</b>: 8 أو 16 أو 32 أو 64 bit'], ['Address bus', 'بيحدد <b>مصدر البيانات أو وجهتها</b>. <b>العرض بيحدد أقصى سعة memory</b>'], ['Control bus', 'معلومات التحكم والتوقيت: إشارة <b>memory read/write</b> و <b>interrupt request</b> و <b>clock signals</b>']] : [['Data bus', 'carries data; no difference here between "data" and "instruction". <b>Width is a key of performance</b>: 8, 16, 32, 64 bit'], ['Address bus', 'identifies the <b>source or destination of data</b>. <b>Width determines the maximum memory capacity</b>'], ['Control bus', 'control and timing information: <b>memory read/write signal, interrupt request, clock signals</b>']]} />
          <${Grow} />
          <${Hand}>${t('what, where, when', 'إيه، وفين، وإمتى')}</${Hand}>`, t('Bus structure', 'الـ bus structure')),
        page(html`
          <${H2}>${t('16 lines, 64K places', 'بـ 16 سلك نوصل لـ 64K مكان')}</${H2}>
          ${S('The 8080 has a 16 bit address bus, which gives a 64K address space:', 'الـ 8080 عنده address bus بـ 16 bit، وده بيدي 64K:')}
          ${U('2<sup>16</sup> = 65,536 = 64 x 1024')}
          ${Q(mq('l-8080', /^The 8080 has a 16 bit address bus/))}`, t('Address bus width', 'عرض الـ address bus')),
        page(fig('ac-3-width', 'Stretch the address bus', 'وسّع الـ address bus')),
        page(html`
          <${H2}>${t('One at a time, please', 'واحد واحد لو سمحتم')}</${H2}>
          ${S('A bus is a <b>shared transmission medium</b>: it must only be used by <b>one device at a time</b>. When it connects the major components (CPU, memory, I/O) it is called a <b>system bus</b>. In the figure the CPU, several memories and several I/O modules hang on the same control, address and data lines.', 'الـ bus <b>وسط مشترك</b>: مينفعش يستخدمه غير <b>جهاز واحد في المرة</b>. ولو بيوصل الـ CPU والـ memory والـ I/O يبقى اسمه <b>system bus</b>. وفي الرسمة الـ CPU وكذا memory وكذا I/O متعلقين على نفس الـ control والـ address والـ data lines.')}
          <${Dumb} qa=${A ? [['لو وسّعت الـ data bus، الـ memory هتكبر؟', 'لأ. هتنقل bits أكتر في المرة. عدد الأماكن من الـ address bus.'], ['ولو جهازين بعتوا مع بعض؟', 'الإشارات بتتلخبط ‡. عشان كده واحد بس في المرة.']] : [['If I widen the data bus, can I have more memory?', 'No. You move more bits in each transfer. The number of locations comes from the address bus.'], ['What if two devices send together?', 'Their signals mix and are garbled ‡. That is why only one may send at a time.']]} />
          <${Grow} />
          <${Hand}>${t('system bus = CPU + memory + I/O', 'الـ system bus بيوصل التلاتة')}</${Hand}>`, t('A shared medium', 'وسط مشترك')),

        page(html`
          <${H2}>${t('Exam corner: say it on paper', 'ركن الامتحان: قولها على ورق')}</${H2}>
          <${Box} kind="exam" title=${t('Lecture review questions', 'أسئلة المراجعة في المحاضرة')}>
            ${S('<b>1.</b> State and describe the classes of interrupts.', '<b>السؤال 1:</b> <span class="ltr">State and describe the classes of interrupts.</span>')}
            <${Reveal} id="r-1"><${Ans} lines=${[t('Program (overflow, division by zero); timer (internal timer, pre-emptive multi-tasking); I/O (completion or error); hardware failure (e.g. power failure ‡).', 'أربعة: program (زي overflow والقسمة على صفر)، و timer (للـ pre-emptive multi-tasking)، و I/O (خلص أو error)، و hardware failure (زي انقطاع الكهربا ‡).')]} /></${Reveal}>
            ${S('<b>2.</b> Two approaches to dealing with multiple interrupts?', '<b>السؤال 2:</b> <span class="ltr">Two approaches to multiple interrupts?</span>')}
            <${Reveal} id="r-2"><${Ans} lines=${[t('Disable interrupts: the others stay pending, handled in sequence. Define priorities: higher interrupts lower, then return to the previous one.', 'يا disable: الباقي pending وبالدور. يا priorities: الأعلى يقطع الأقل وبعدين نرجع للي قبله.')]} /></${Reveal}>
            ${S('<b>5.</b> Explain the Bus Structure.', '<b>السؤال 5:</b> <span class="ltr">Explain the Bus Structure.</span>')}
            <${Reveal} id="r-5"><${Ans} lines=${[t('Data bus: carries data, width = performance. Address bus: source or destination, width = maximum memory (8080: 16 bit, 64K). Control bus: read/write, interrupt request, clock.', 'الـ data bus: البيانات، وعرضه للأداء. الـ address bus: المصدر أو الوجهة، وعرضه لأقصى memory (الـ 8080 بـ 16 bit يعني 64K). الـ control bus: read/write و interrupt request و clock.')]} /></${Reveal}></${Box}>`, t('Exam corner', 'ركن الامتحان')),
        page(html`
          <${Bullets} items=${A ? [
            'الـ fetch: الـ PC، هات، زوّد، حُط في الـ IR، نفّذ.', 'الـ execute: memory أو I/O أو data processing أو control أو خليط.', 'الـ opcodes: رقم 1 load، و 2 store، و 5 add. مربعين لكل تعليمة، والأرقام hex.', 'الـ PC في المربعات: <bdi dir="ltr">300, 301, 301, 302, 302, 303</bdi>', 'الـ interrupts: program و timer و I/O و hardware failure.', 'لو فيه interrupt: وقّف، احفظ، غيّر الـ PC، نفّذ، رجّع.', 'كذا interrupt: يا disable بالدور، يا priorities.', 'النقل خمس أنواع، والـ DMA بيفوّت الـ processor.', 'عرض الـ data bus للأداء، والـ address bus لأقصى memory.'
          ] : [
            'A program is a sequence of steps; each code gives its control signals.', 'Fetch: PC, bring, increment, load IR, perform.', 'Execute: memory, I/O, data processing, control, or a mix.', '1 load, 2 store, 5 add. Two boxes per instruction, all in hex.', 'PC in the boxes: 300, 301, 301, 302, 302, 303.', 'Interrupts: program, timer, I/O, hardware failure.', 'Pending: suspend, save, set PC, process, restore.', 'Many: disable (in sequence) or priorities (nested).', 'Five transfers; DMA skips the processor.', 'Data bus width: performance. Address bus width: maximum memory.'
          ]} />`, t('Bullet points', 'الخلاصة')),
        page(html`
          <div className="hf-end">
            <${H1}>${t('HALT.', 'وقفنا: HALT')}</${H1}>
            <${Pa}>${t('Your PC now points to the quiz.', 'الـ PC بتاعك بيشاور دلوقتي على الكويز.')}</${Pa}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [3], t: Date.now() } }}>${t('Take the Lecture 3 quiz', 'حل كويز المحاضرة 3')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 3, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 3, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
