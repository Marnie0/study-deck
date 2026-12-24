// Visuals for the Logic Design notes (names 'lo-…'), built on figs.js (window.FIGKIT).
// Every label and caption comes from the course material and the site's notes. build.mjs copies this file to data/; app.js loads it on demand.
(function(){ if (!document.getElementById('flo-accent')) { const s = document.createElement('style'); s.id = 'flo-accent'; s.textContent = '[data-fig^="lo-"]{ --fig-k: var(--k-qa); --fig-s: var(--s-qa); }'; document.head.appendChild(s); } })();
/* ── part L0 ── */
// Logic Design drawing kit: window.LOKIT. Shared by every lecture's visuals (figs-<n>.js) and by the Head First books. Only the Lecture 3 builder edits this file.
// The assembler puts this part first. In a book the file is loaded only when a visual named 'lo-...' is on the page,
// so a book component must wait for it and start the loading itself. Copy this wrapper (hf-logic-3.js, component Lok) and draw with <${Lok} draw=${L => html`<${L.Gate} .../>`} />:
//   function Lok({ draw }) { const kit = H.K.useKit(), [, tick] = useState(0); useEffect(() => { if (window.LOKIT) return; const id = setInterval(() => { if (window.LOKIT) { clearInterval(id); tick(1); } }, 120); return () => clearInterval(id); }, []);
//     return window.LOKIT ? draw(window.LOKIT) : html`<div style=${{ display: 'none' }}><${kit.FigBlock} name="lo-gates" nosave=${true} /></div>`; }
//
// GENERAL. A level v is 1 (green), 0 (grey), 'X' (don't care) or undefined (plain ink). Everything is computed from expressions or gates; nobody types an output.
// All SVG parts go inside <${Svg} w=.. h=.. label="..">: keep w <= 310 so that the text stays readable at 268 px on a phone. x, y = top left corner. Coordinates are viewBox units.
//
// parse(expr, names?)  -> { vars, ev(env) }. Safe small parser: A'B + C, (A + B)', A ⊕ B or A ^ B, A.B or A·B, and the words NOT AND OR XOR NAND NOR XNOR with spaces round them.
//      A variable is one letter with optional digits (D0, S1); give longer names in names: ['Cin'].            parse("A'B + C").ev({ A: 0, B: 1, C: 0 })  // 1
//      Bad input throws an Error, so wrap user input in try/catch.
// envOf(vars, k)       -> row k of the truth table as an object.                                              envOf(['A','B'], 2)            // { A: 1, B: 0 }
// ones(expr, vars?)    -> list of minterm numbers.                                                            ones("A'B + C", ['A','B','C'])  // [1, 2, 3, 5, 7]
// GATE.<TYPE>([..])    -> output of BUF NOT AND OR NAND NOR XOR XNOR for a list of inputs.                    GATE.NAND([1, 1])               // 0
// bits(n, width)       -> [1,0,1] from a number, most significant first.                                     bits(5, 4)                      // [0,1,0,1]
//
// Gate     { type, x, y, n = 2, w = 48, h = 38, ins = [levels], stub = 14, label, neg, out }  one gate with short legs. neg: bubbles on the inputs (negative-OR ...). label sits inside.
//          <${Gate} type="NAND" x=${60} y=${20} ins=${[1, 0]} />
// Body     same props as Gate plus v (output level) and hot: only the symbol, without legs and without computing; join wires with gatePins.
// gatePins({ type, x, y, n, w, h, neg }) -> { ins: [[x,y]..], out: [x,y] }  the points where wires meet the gate (without legs).
// Wire     { pts: [[x,y],..], v, dots: [[x,y],..] }                                                           <${Wire} pts=${[[10,20],[40,20],[40,50]]} v=${1} />
// Circuit  { w, h, inputs: { A: [x,y] }, gates: [{ id, type, x, y, in: ['A','B'], w?, h?, neg?, label? }], env: { A: 1 }, outs: ['X'], onInput, upto, hot, lab }
//          A whole live circuit: it computes every gate, routes the wires with right angles, puts the junction dots, prints the level at the end of every out and at the inputs.
//          in: a name, or [name, bx] to choose the x of the vertical piece. Gates are listed in the order of the signal. onInput(name) makes the inputs switches you can tap.
//          upto = number of gates already shown, hot = id of a gate to light up, lab = { P: [dx, dy] } prints a gate's id near its output. outs: name or [name, 'text'].
//          <${Circuit} w=${300} h=${110} label="AND then OR" inputs=${{ A:[16,24], B:[16,48], C:[16,88] }} env=${{ A:1, B:1, C:0 }} onInput=${n => flip(n)}
//             gates=${[{ id:'P', type:'AND', x:80, y:17, in:['A','B'] }, { id:'X', type:'OR', x:180, y:42, in:['P','C'] }]} outs=${['X']} />
// solve(gates, env) -> env plus the level of every gate id.
// Block    { x, y, w, h, title, sub, left:[pin], right:[pin], top:[pin], bottom:[pin], stub = 16, hot }  a box with labelled pins: decoder, MUX, adder, flip-flop.
//          pin = { t: label inside, v: level, neg: bubble, clk: clock triangle, o: text outside } or null for an empty place.
//          <${Block} x=${90} y=${20} w=${90} h=${120} title="4:1 MUX" left=${[{ t:'D0', v:1 },{ t:'D1', v:0 }]} right=${[{ t:'Y', v:1 }]} bottom=${[{ t:'S', v:0 }]} />
// blockPins(same props) -> { left:[[x,y]..], right, top, bottom }  the outer ends of the legs.
// Lamp     { x, y, v, r = 10, label }  round lamp.      SvgSwitch { x, y, v, set, label }  a tappable level box in a drawing (centre x, y).
// Switches { items: [[name, level, text?]], set(name) }  HTML row of live switches, 0/1.   <${Switches} items=${[['A', a]]} set=${n => setA(a ? 0 : 1)} />
// Timing   { rows, n, w = 300, rh = 34, cur, upto, ticks, tl, marks, lab = 40, vals, onPick }  waveforms.
//          rows: { t: name, b: [0,1,1..] } one level per interval, or { t, tr: [[time, level]..] } level changes at any time 0..n, or { t, bus: ['0','1','2'] } boxes with a text.
//          extra row fields: c (css colour), out: true (hidden after interval `upto`), edge: 'rise' | 'fall' (arrow on those edges). ticks: text under each interval, tl: [[time, text]] text at a moment,
//          marks: [time..] dashed lines, cur: interval lit up, vals: prints 0/1 in each interval, onPick(k): tap an interval.
//          <${Timing} n=${5} rows=${[{ t:'A', b:[1,0,1,1,0] }, { t:'B', b:[1,1,1,0,0] }, { t:'X', b:[1,0,1,0,0], out:true }]} cur=${2} upto=${3} ticks=${['t1','t2','t3','t4','t5']} />
// TruthTable { vars, cols: [{ h, f }], cur, onRow, upto, show, rows, small }  f = function(env) or an expression. cur = lit row, upto = rows whose outputs are shown, show = number of output columns shown,
//          rows = list of row numbers when not all, onRow(k): tap a row.
//          <${TruthTable} vars=${['A','B']} cols=${[{ h:'X', f:"(AB)'" }]} cur=${3} />
// KMap     { side: 'AB', top: 'CD', f, dc: [cells], groups: [[cells]..], cur, onCell, num, upto, zeros, w }  Karnaugh map, 2 to 4 variables, Gray order, for f = expression, function(env) or list of 1-cells.
//          side/top may be any split ('' is not allowed); cell number uses the order given in vars (default: all letters sorted, A first). groups: lists of cell numbers, wrap-around is drawn open at the border.
//          num prints the cell numbers, upto = number of groups shown, zeros: false hides the 0s.   <${KMap} side="AB" top="CD" f=${[0,2,8,10]} groups=${[[0,2,8,10]]} num />
// groupTerm(cells, vars) -> "B'D'"  the product term of a group (null when the cells are not a legal group).
(function () {
  const { html } = window.FIGKIT || {}; if (!html) return;
  const CSS = `
.lok-svg{ display:block; width:100%; height:auto; margin:0 auto; font-family:var(--body); --lok-hi:var(--ok); --lok-lo:var(--graphite); --lok-k:var(--fig-k, var(--k-logic)); --lok-s:var(--fig-s, var(--s-logic)); direction:ltr; }
.lok-svg text{ fill:var(--ink); font:600 15px var(--body); }
.lok-svg text.lok-mu{ fill:var(--graphite); font-weight:500; } .lok-svg text.lok-sm{ font-size:14px; } .lok-svg text.lok-hk{ fill:var(--lok-k); }
.lok-svg text.lok-t1{ fill:var(--lok-hi); font-weight:700; } .lok-svg text.lok-t0{ fill:var(--lok-lo); font-weight:700; } .lok-svg text.lok-tx{ fill:var(--warn); font-weight:700; }
.lok-w{ fill:none; stroke:var(--ink); stroke-width:2; stroke-linejoin:round; stroke-linecap:round; transition:stroke .2s; } .lok-w.lok-1{ stroke:var(--lok-hi); stroke-width:2.8; } .lok-w.lok-0{ stroke:var(--lok-lo); }
.lok-g{ fill:var(--paper); stroke:var(--ink); stroke-width:2; stroke-linejoin:round; transition:fill .2s; } .lok-g.lok-on{ fill:color-mix(in srgb, var(--lok-hi) 20%, var(--paper)); } .lok-g.lok-hot{ stroke:var(--lok-k); stroke-width:3.4; }
.lok-ln{ fill:none; stroke:var(--ink); stroke-width:2; } .lok-ln.lok-hot{ stroke:var(--lok-k); stroke-width:3.4; }
.lok-d1{ fill:var(--lok-hi); } .lok-d0{ fill:var(--lok-lo); } .lok-du{ fill:var(--ink); }
.lok-bx{ fill:color-mix(in srgb, var(--lok-k) 9%, var(--paper)); stroke:var(--ink); stroke-width:2; } .lok-bx.lok-hot{ stroke:var(--lok-k); stroke-width:3.4; }
.lok-tap{ cursor:pointer; } .lok-tap:focus-visible{ outline:2px solid var(--lok-k); outline-offset:2px; }
.lok-sw{ fill:var(--paper); stroke:var(--lok-lo); stroke-width:2; } .lok-sw.lok-1{ fill:color-mix(in srgb, var(--lok-hi) 22%, var(--paper)); stroke:var(--lok-hi); }
.lok-lamp{ fill:var(--paper); stroke:var(--lok-lo); stroke-width:2; } .lok-lamp.lok-1{ fill:var(--lok-hi); stroke:var(--lok-hi); }
.lok-band{ fill:color-mix(in srgb, var(--lok-k) 17%, transparent); } .lok-dash{ stroke:var(--lok-lo); stroke-width:1.2; stroke-dasharray:4 4; opacity:.65; } .lok-hit{ fill:transparent; }
.lok-sws{ display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin:8px 0 0; direction:ltr; }
.lok-sws button{ display:inline-flex; align-items:center; gap:7px; min-height:38px; padding:4px 10px; border-radius:9px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); font:600 .92rem/1.15 var(--body); cursor:pointer; }
.lok-sws button b{ display:inline-grid; place-items:center; min-width:22px; height:22px; border-radius:6px; background:var(--graphite); color:var(--paper); font-size:.9rem; }
.lok-sws button[aria-pressed="true"]{ border-color:var(--ok); } .lok-sws button[aria-pressed="true"] b{ background:var(--ok); }
.lok-tt{ border-collapse:collapse; margin:0 auto; font:600 14px/1.2 var(--mono); direction:ltr; background:var(--paper); color:var(--ink); width:auto; }
.lok-tt th, .lok-tt td{ border:1px solid var(--line); padding:4px 9px; text-align:center; color:var(--ink); background:transparent; white-space:nowrap; }
.lok-tt th{ font-weight:700; background:color-mix(in srgb, var(--fig-k, var(--k-logic)) 15%, var(--paper)); }
.lok-tt .lok-o{ border-left:2px solid var(--ink); } .lok-tt td.lok-c1{ color:var(--ok); font-weight:800; } .lok-tt td.lok-c0{ color:var(--graphite); } .lok-tt td.lok-cx{ color:var(--warn); }
.lok-tt tr.lok-cur td{ background:color-mix(in srgb, var(--hl) var(--hlp), transparent); } .lok-tt tr.lok-row{ cursor:pointer; }
.lok-tt.lok-small{ font-size:13px; } .lok-tt.lok-small th, .lok-tt.lok-small td{ padding:2px 6px; }
.lok-kc{ fill:var(--paper); stroke:var(--graphite); stroke-width:1.2; } .lok-kc.lok-1{ fill:color-mix(in srgb, var(--ok) 13%, var(--paper)); } .lok-kc.lok-cur{ fill:color-mix(in srgb, var(--hl) var(--hlp), var(--paper)); }
.lok-svg text.lok-nm{ fill:var(--graphite); font:500 12.2px var(--body); }
@media (prefers-reduced-motion: reduce){ .lok-w, .lok-g{ transition:none; } }
`;
  if (!document.getElementById('lok-css')) { const s = document.createElement('style'); s.id = 'lok-css'; s.textContent = CSS; document.head.appendChild(s); }

  /* ── logic ── */
  const sum = a => a.reduce((x, y) => x + y, 0);
  const GATE = { BUF: a => a[0], NOT: a => 1 - a[0], AND: a => +a.every(Boolean), OR: a => +a.some(Boolean), NAND: a => 1 - a.every(Boolean), NOR: a => 1 - a.some(Boolean), XOR: a => sum(a) % 2, XNOR: a => 1 - sum(a) % 2 };
  function parse(src, names) {
    const nm = [...(names || [])].sort((a, b) => b.length - a.length), tk = []; let s = String(src).replace(/[’′]/g, "'").replace(/−/g, '-'), i = 0;
    while (i < s.length) {
      const r = s.slice(i), sp = r.match(/^\s+/); if (sp) { i += sp[0].length; continue; }
      const op = r.match(/^(XNOR|NAND|XOR|NOR|NOT|AND|OR)(?![A-Za-z0-9'])/); if (op && (i === 0 || /[\s()']/.test(s[i - 1]))) { tk.push(['o', op[1]]); i += op[0].length; continue; }
      const n = nm.find(x => r.startsWith(x)); if (n) { tk.push(['v', n]); i += n.length; continue; }
      const v = r.match(/^[A-Za-z]\d*/); if (v) { tk.push(['v', v[0]]); i += v[0].length; continue; }
      const c = r[0]; if (c === '0' || c === '1') tk.push(['n', +c]); else if ('()\''.includes(c)) tk.push([c, c]); else if (c === '+') tk.push(['o', 'OR']); else if ('.·*'.includes(c)) tk.push(['o', 'AND']); else if ('⊕^'.includes(c)) tk.push(['o', 'XOR']); else throw new Error('unknown sign: ' + c);
      i++;
    }
    let p = 0; const vars = new Set(), pk = () => tk[p] || ['end'], isOp = (...o) => pk()[0] === 'o' && o.includes(pk()[1]);
    const bin = (next, ops) => () => { let a = next(); while (isOp(...ops)) { const f = GATE[tk[p++][1]], l = a, r = next(); a = e => f([l(e), r(e)]); } return a; };
    const prim = () => { const [k, v] = pk(); let f;
      if (k === 'o' && v === 'NOT') { p++; const g = prim(); return e => 1 - g(e); }
      if (k === 'v') { p++; vars.add(v); f = e => { if (!(v in e)) throw new Error('no value for ' + v); return +!!e[v]; }; }
      else if (k === 'n') { p++; f = () => v; }
      else if (k === '(') { p++; f = or(); if (pk()[0] !== ')') throw new Error('missing )'); p++; }
      else throw new Error('something is missing');
      while (pk()[0] === "'") { p++; const g = f; f = e => 1 - g(e); } return f; };
    const and = () => { let a = prim(); for (;;) { if (isOp('AND')) p++; else if (!['v', 'n', '('].includes(pk()[0]) && !isOp('NOT')) break; const l = a, r = prim(); a = e => l(e) & r(e); } return a; };
    const nand = bin(and, ['NAND']), xor = bin(nand, ['XOR', 'XNOR']), or = bin(xor, ['OR', 'NOR']);
    const f = or(); if (p < tk.length) throw new Error('unexpected ' + tk[p][1]);
    return { vars: [...vars].sort(), ev: f };
  }
  const bits = (n, w) => Array.from({ length: w }, (_, i) => (n >> (w - 1 - i)) & 1);
  const envOf = (vars, k) => { const b = bits(k, vars.length), e = {}; vars.forEach((v, i) => { e[v] = b[i]; }); return e; };
  const fn = (f, vars) => typeof f === 'function' ? f : parse(f, vars).ev;
  const ones = (f, vars) => { const v = vars || parse(f).vars, g = fn(f, v); return Array.from({ length: 1 << v.length }, (_, k) => k).filter(k => +g(envOf(v, k)) === 1); };
  const solve = (gates, env) => { const e = { ...env }; gates.forEach(g => { let a = g.in.map(q => e[Array.isArray(q) ? q[0] : q]); if (g.neg) a = a.map(x => x === undefined ? x : 1 - x); e[g.id] = a.some(x => x === undefined) ? undefined : GATE[g.type](a); }); return e; };
  function groupTerm(cells, vars) { const S = [...new Set(cells)], n = vars.length; if (!S.length || (S.length & (S.length - 1))) return null;
    const keep = vars.map((v, i) => { const b = new Set(S.map(k => (k >> (n - 1 - i)) & 1)); return b.size === 1 ? [v, [...b][0]] : null; }).filter(Boolean);
    if (1 << (n - keep.length) !== S.length) return null; return keep.map(([v, b]) => v + (b ? '' : "'")).join('') || '1'; }

  /* ── small drawing parts ── */
  const lv = v => v === 1 || v === true ? ' lok-1' : v === 0 || v === false ? ' lok-0' : '';
  const tc = v => v === 1 ? 'lok-t1' : v === 0 ? 'lok-t0' : v === 'X' ? 'lok-tx' : '';
  const Svg = ({ w = 300, h, label, max, children }) => html`<svg className="lok-svg" viewBox=${`0 0 ${w} ${h}`} style=${{ maxWidth: (max || Math.round(w * 1.35)) + 'px' }} role="img" aria-label=${label || 'Logic diagram'}>${children}</svg>`;
  const Txt = ({ x, y, a = 'middle', c = '', children, s }) => html`<text x=${x} y=${y} textAnchor=${a} className=${c} style=${s ? { fontSize: s + 'px' } : null}>${children}</text>`;
  const Wire = ({ pts, v, dots = [] }) => html`<g><path className=${'lok-w' + lv(v)} d=${'M' + pts.map(p => p.join(' ')).join('L')} />${dots.map((d, i) => html`<circle key=${i} cx=${d[0]} cy=${d[1]} r="3.6" className=${v === 1 ? 'lok-d1' : v === 0 ? 'lok-d0' : 'lok-du'} />`)}</g>`;
  const tapProps = (f, label, on) => f ? { onClick: f, onKeyDown: e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(); } }, role: 'button', tabIndex: 0, 'aria-label': label, 'aria-pressed': on === undefined ? undefined : String(!!on), className: 'lok-tap' } : {};
  const SvgSwitch = ({ x, y, v, set, label }) => html`<g ...${tapProps(set, (label || 'input') + ' = ' + v, v)}><rect x=${x - 18} y=${y - 18} width="36" height="36" className="lok-hit" /><rect x=${x - 11} y=${y - 11} width="22" height="22" rx="5" className=${'lok-sw' + lv(v)} /><text x=${x} y=${y + 5.5} textAnchor="middle" className=${tc(v)}>${v}</text></g>`;
  const Lamp = ({ x, y, v, r = 10, label }) => html`<g>${v === 1 && [0, 45, 90, 135, 180, 225, 270, 315].map(a => { const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180); return html`<path key=${a} className="lok-w lok-1" d=${`M${x + c * (r + 4)} ${y + s * (r + 4)}L${x + c * (r + 8)} ${y + s * (r + 8)}`} />`; })}<circle cx=${x} cy=${y} r=${r} className=${'lok-lamp' + lv(v)} />${label && html`<${Txt} x=${x} y=${y + r + 21}>${label}</${Txt}>`}</g>`;

  /* ── gates ── */
  const BUB = 4.2, one = t => t === 'NOT' || t === 'BUF', inv = t => /^(NOT|NAND|NOR|XNOR)$/.test(t), cur = t => /OR$/.test(t);
  const dims = ({ type, w, h }) => ({ w: w || (one(type) ? 32 : 48), h: h || (one(type) ? 30 : 38) });
  function gatePins(p) { const { type, x, y, n = 2, neg } = p, { w, h } = dims(p), m = one(type) ? 1 : n;
    const ins = Array.from({ length: m }, (_, i) => { const t = (i + .5) / m, dx = cur(type) ? 2 * t * (1 - t) * .28 * w - (/^X/.test(type) ? 6 : 0) : 0; return [x + dx - (neg ? BUB * 2 : 0), y + t * h]; });
    return { ins, out: [x + w + (inv(type) ? BUB * 2 : 0), y + h / 2] }; }
  const shape = (type, x, y, w, h) => one(type) ? `M${x} ${y}L${x + w} ${y + h / 2}L${x} ${y + h}Z` : /AND$/.test(type) ? `M${x} ${y}H${x + w - h / 2}A${h / 2} ${h / 2} 0 0 1 ${x + w - h / 2} ${y + h}H${x}Z`
    : `M${x} ${y}H${x + w * .3}Q${x + w * .76} ${y} ${x + w} ${y + h / 2}Q${x + w * .76} ${y + h} ${x + w * .3} ${y + h}H${x}Q${x + w * .28} ${y + h / 2} ${x} ${y}Z`;
  const Body = p => { const { type, x, y, neg, label, hot, v } = p, { w, h } = dims(p), P = gatePins(p), H = hot ? ' lok-hot' : '';
    return html`<g><path d=${shape(type, x, y, w, h)} className=${'lok-g' + (v === 1 ? ' lok-on' : '') + H} />${/^X/.test(type) && html`<path className=${'lok-ln' + H} d=${`M${x - 6} ${y}Q${x - 6 + w * .28} ${y + h / 2} ${x - 6} ${y + h}`} />`}
      ${inv(type) && html`<circle cx=${x + w + BUB} cy=${y + h / 2} r=${BUB} className=${'lok-g' + H} />`}${neg && P.ins.map((q, i) => html`<circle key=${i} cx=${q[0] + BUB} cy=${q[1]} r=${BUB} className=${'lok-g' + H} />`)}
      ${label && html`<text x=${x + w * (one(type) ? .32 : cur(type) ? .53 : .45)} y=${y + h / 2 + 5} textAnchor="middle" style=${{ fontSize: '14px' }}>${label}</text>`}</g>`; };
  const Gate = p => { const { type, ins = [], stub = 14, n = ins.length || 2 } = p, q = { ...p, n }, P = gatePins(q), v = p.out !== undefined ? p.out : solve([{ id: 'z', type, neg: p.neg, in: Array.from({ length: one(type) ? 1 : n }, (_, i) => 'i' + i) }], Object.fromEntries(ins.map((a, i) => ['i' + i, a]))).z;
    return html`<g>${P.ins.map((a, i) => html`<${Wire} key=${i} pts=${[[p.x - stub - (/^X/.test(type) ? 6 : 0), a[1]], a]} v=${ins[i]} />`)}<${Wire} pts=${[P.out, [P.out[0] + stub, P.out[1]]]} v=${v} /><${Body} ...${q} v=${v} /></g>`; };

  /* ── a whole circuit with automatic wires ── */
  function junctions(paths) { const seg = [], pt = {}; paths.forEach(p => p.forEach((a, i) => { pt[a.join()] = a; if (i) seg.push([p[i - 1], a]); }));
    return Object.values(pt).filter(([x, y]) => { const d = new Set(); seg.forEach(([[a, b], [c, e]]) => { if (b === e && Math.abs(b - y) < .01) { if (Math.min(a, c) < x - .01 && Math.max(a, c) >= x) d.add('l'); if (Math.max(a, c) > x + .01 && Math.min(a, c) <= x) d.add('r'); } else if (a === c && Math.abs(a - x) < .01) { if (Math.min(b, e) < y - .01 && Math.max(b, e) >= y) d.add('u'); if (Math.max(b, e) > y + .01 && Math.min(b, e) <= y) d.add('d'); } }); return d.size >= 3; }); }
  function Circuit({ w = 300, h, max, label, inputs, gates, env = {}, outs = [], onInput, upto = 99, hot, lab = {}, bare, children }) {
    const e = solve(gates, env), G = gates.map(g => ({ ...g, n: g.in.length })), P = {}; G.forEach(g => { P[g.id] = gatePins(g); });
    const src = {}, shown = G.slice(0, upto); shown.forEach(g => g.in.forEach((q, i) => { const [nm, bx] = Array.isArray(q) ? q : [q], a = inputs[nm] ? [inputs[nm][0] + (bare ? 0 : 11), inputs[nm][1]] : P[nm].out, b = P[g.id].ins[Math.min(i, P[g.id].ins.length - 1)], m = bx === undefined ? (a[0] + b[0]) / 2 : bx;
      (src[nm] = src[nm] || []).push(Math.abs(a[1] - b[1]) < .5 ? [a, [b[0], a[1]]] : [a, [m, a[1]], [m, b[1]], b]); }));
    return html`<${Svg} w=${w} h=${h} label=${label} max=${max}>
      ${Object.keys(src).map(k => html`<g key=${k}>${src[k].map((p, i) => html`<${Wire} key=${i} pts=${p} v=${e[k]} />`)}<${Wire} pts=${[src[k][0][0], src[k][0][0]]} v=${e[k]} dots=${junctions(src[k])} /></g>`)}
      ${shown.map(g => { const o = outs.find(q => (Array.isArray(q) ? q[0] : q) === g.id), O = P[g.id].out; return html`<g key=${g.id}>${o && html`<g><${Wire} pts=${[O, [O[0] + 14, O[1]]]} v=${e[g.id]} /><text x=${O[0] + 19} y=${O[1] + 5} className=${tc(e[g.id])}>${Array.isArray(o) ? o[1] : o}${e[g.id] === undefined ? '' : ' = ' + e[g.id]}</text></g>`}
        <${Body} ...${g} hot=${hot === g.id} v=${e[g.id]} />${lab[g.id] && html`<text x=${O[0] + lab[g.id][0]} y=${O[1] + lab[g.id][1]} textAnchor="middle" className="lok-hk">${g.id}</text>`}</g>`; })}
      ${Object.keys(inputs).map(k => { const [x, y] = inputs[k]; return html`<g key=${k}>${bare || env[k] === undefined ? html`<text x=${x + (bare ? -4 : 6)} y=${y + 5} textAnchor="end">${k}</text>` : html`<g><${SvgSwitch} x=${x} y=${y} v=${env[k]} set=${onInput ? () => onInput(k) : null} label=${k} /><text x=${x - 15} y=${y + 5} textAnchor="end">${k}</text></g>`}</g>`; })}${children}</${Svg}>`;
  }

  /* ── a box with pins ── */
  function blockPins({ x, y, w, h, left = [], right = [], top = [], bottom = [], stub = 16 }) { const at = (n, i, L) => (i + .5) / n * L;
    return { left: left.map((_, i) => [x - stub, y + at(left.length, i, h)]), right: right.map((_, i) => [x + w + stub, y + at(right.length, i, h)]), top: top.map((_, i) => [x + at(top.length, i, w), y - stub]), bottom: bottom.map((_, i) => [x + at(bottom.length, i, w), y + h + stub]) }; }
  function Block(p) { const { x, y, w, h, title, sub, stub = 16, hot } = p, P = blockPins(p);
    const D = { left: [1, 0], right: [-1, 0], top: [0, 1], bottom: [0, -1] };
    const pin = (side, q, i) => { if (!q) return null; const [ax, ay] = P[side][i], [dx, dy] = D[side], L = stub - (q.neg ? BUB * 2 : 0), ex = ax + dx * L, ey = ay + dy * L, bx = ax + dx * stub, by = ay + dy * stub, hz = dx !== 0, off = q.clk ? 13 : 5;
      return html`<g key=${side + i}><${Wire} pts=${[[ax, ay], [ex, ey]]} v=${q.v} />${q.neg && html`<circle cx=${ex + dx * BUB} cy=${ey + dy * BUB} r=${BUB} className="lok-g" />`}
        ${q.clk && html`<path className="lok-ln" d=${hz ? `M${bx} ${by - 7}L${bx + dx * 10} ${by}L${bx} ${by + 7}` : `M${bx - 7} ${by}L${bx} ${by + dy * 10}L${bx + 7} ${by}`} />`}
        ${q.t && html`<text x=${hz ? bx + dx * off : bx} y=${hz ? by + 5 : by + (dy > 0 ? 15 : -6)} textAnchor=${hz ? (dx > 0 ? 'start' : 'end') : 'middle'} className="lok-sm">${q.t}</text>`}
        ${(q.o !== undefined || q.v !== undefined) && html`<text x=${hz ? ax - dx * 5 : ax} y=${hz ? ay + 5 : ay + (dy > 0 ? -5 : 15)} textAnchor=${hz ? (dx > 0 ? 'end' : 'start') : 'middle'} className=${tc(q.v)}>${q.o !== undefined ? q.o : q.v}</text>`}</g>`; };
    return html`<g><rect x=${x} y=${y} width=${w} height=${h} rx="5" className=${'lok-bx' + (hot ? ' lok-hot' : '')} />${title && html`<text x=${x + w / 2} y=${y + h / 2 + (sub ? -3 : 5)} textAnchor="middle" className="lok-hk">${title}</text>`}${sub && html`<text x=${x + w / 2} y=${y + h / 2 + 15} textAnchor="middle" className="lok-mu lok-sm">${sub}</text>`}
      ${['left', 'right', 'top', 'bottom'].map(s => (p[s] || []).map((q, i) => pin(s, q, i)))}</g>`; }

  const Switches = ({ items, set }) => html`<div className="lok-sws">${items.map(([n, v, t]) => html`<button key=${n} type="button" aria-pressed=${String(!!v)} aria-label=${n + ' = ' + v} onClick=${() => set(n)}><span>${t || n}</span><b>${v}</b></button>`)}</div>`;

  /* ── waveforms ── */
  function Timing({ rows, n, w = 300, rh = 34, cur, upto, ticks, tl, marks = [], lab = 40, vals, onPick, label, max, top = 6 }) {
    const N = n || Math.max(...rows.map(r => (r.b || r.bus || []).length)), W = w - lab - 6, X = t => lab + t / N * W, H = top + rows.length * rh, foot = (ticks || tl) ? 20 : 2, amp = rh - 14;
    const trs = r => r.tr || r.b.map((v, i) => [i, v]);
    const path = (r, j, end) => { const hi = top + j * rh + 7, y = v => v ? hi : hi + amp; let d = '', last = null; trs(r).forEach(([t, v]) => { if (t >= end) return; d += last === null ? `M${X(t)} ${y(v)}` : `H${X(t)}V${y(v)}`; last = v; }); return last === null ? '' : d + `H${X(end)}`; };
    const edges = r => { const T = trs(r); return T.filter((e, i) => i && T[i - 1][1] !== e[1] && (r.edge === 'rise') === !!e[1]).map(e => e[0]); };
    return html`<${Svg} w=${w} h=${H + foot} label=${label || 'Timing diagram'} max=${max}>
      ${cur !== undefined && cur >= 0 && cur < N && html`<rect x=${X(cur)} y=${top - 4} width=${W / N} height=${H - top + 4} className="lok-band" />`}
      ${marks.map((m, i) => html`<path key=${i} className="lok-dash" d=${`M${X(m)} ${top - 4}V${H}`} />`)}
      ${rows.map((r, j) => { const end = r.out && upto !== undefined ? Math.min(N, upto) : N, hi = top + j * rh + 7, mid = hi + amp / 2; return html`<g key=${j}><text x=${lab - 7} y=${mid + 5} textAnchor="end">${r.t}</text>
        ${r.bus ? r.bus.slice(0, end).map((s, i) => html`<g key=${i}><path className="lok-w" style=${{ stroke: r.c || 'var(--lok-k)' }} d=${`M${X(i)} ${mid}l4 ${-amp / 2}H${X(i + 1) - 4}l4 ${amp / 2}l-4 ${amp / 2}H${X(i) + 4}Z`} /><text x=${(X(i) + X(i + 1)) / 2} y=${mid + 5} textAnchor="middle" className="lok-sm">${s}</text></g>`)
        : html`<g><path className="lok-w" style=${{ stroke: r.c || (r.out ? 'var(--lok-hi)' : 'var(--lok-k)'), strokeWidth: 2.6 }} d=${path(r, j, end)} />
          ${r.edge && edges(r).filter(t => t < end).map((t, i) => html`<path key=${i} className="lok-ln" style=${{ stroke: 'var(--pen)' }} d=${r.edge === 'rise' ? `M${X(t) - 4} ${mid + 4}l4 -7l4 7` : `M${X(t) - 4} ${mid - 4}l4 7l4 -7`} />`)}
          ${vals && r.b && r.b.slice(0, end).map((v, i) => html`<text key=${i} x=${(X(i) + X(i + 1)) / 2} y=${v ? hi + 17 : hi + amp - 5} textAnchor="middle" className=${'lok-sm ' + tc(v)}>${v}</text>`)}</g>`}</g>`; })}
      ${ticks && ticks.map((s, i) => html`<text key=${i} x=${(X(i) + X(i + 1)) / 2} y=${H + 15} textAnchor="middle" className="lok-mu lok-sm">${s}</text>`)}
      ${tl && tl.map(([t, s], i) => html`<text key=${i} x=${X(t)} y=${H + 15} textAnchor=${t >= N ? 'end' : t <= 0 ? 'start' : 'middle'} className="lok-mu lok-sm">${s}</text>`)}
      ${onPick && Array.from({ length: N }, (_, k) => html`<g key=${k} ...${tapProps(() => onPick(k), 'interval ' + (k + 1))}><rect x=${X(k)} y=${top - 4} width=${W / N} height=${H - top + 4} className="lok-hit" /></g>`)}</${Svg}>`;
  }

  /* ── truth table ── */
  function TruthTable({ vars, cols, cur, onRow, upto = 99, show = 99, rows, small }) {
    const F = cols.map(c => fn(c.f, vars)), R = rows || Array.from({ length: 1 << vars.length }, (_, k) => k), C = cols.slice(0, show);
    const cell = v => v === 'X' ? 'lok-cx' : v ? 'lok-c1' : 'lok-c0';
    return html`<table className=${'lok-tt' + (small ? ' lok-small' : '')} dir="ltr"><thead><tr>${vars.map(v => html`<th key=${v}>${v}</th>`)}${C.map((c, i) => html`<th key=${'o' + i} className=${i ? '' : 'lok-o'}>${c.h}</th>`)}</tr></thead>
      <tbody>${R.map((k, r) => { const e = envOf(vars, k); return html`<tr key=${k} className=${(cur === k ? 'lok-cur ' : '') + (onRow ? 'lok-row' : '')} onClick=${onRow ? () => onRow(k) : null}>${vars.map(v => html`<td key=${v}>${e[v]}</td>`)}${C.map((c, i) => { const v = F[i](e), on = r < upto; return html`<td key=${'o' + i} className=${(i ? '' : 'lok-o ') + (on ? cell(v) : '')}>${on ? (typeof v === 'boolean' ? +v : v) : '\u00a0'}</td>`; })}</tr>`; })}</tbody></table>`;
  }

  /* ── Karnaugh map ── */
  const GRAY = { 1: [0, 1], 2: [0, 1, 3, 2] }, GC = ['var(--pen)', 'var(--lok-k)', 'var(--warn)', 'var(--ok)', 'var(--hf-hand, #3B6FE0)', 'var(--graphite)'];
  function KMap({ side, top, vars, f = [], dc = [], groups = [], cur, onCell, num, upto = 99, zeros = true, w, label, max }) {
    const sv = side.split(''), tv = top.split(''), V = vars || [...sv, ...tv].sort(), n = V.length, R = GRAY[sv.length], C = GRAY[tv.length], cw = C.length > 2 ? 50 : 60, ch = 38, x0 = 52, y0 = 42, W = w || x0 + C.length * cw + 14, H = y0 + R.length * ch + 12;
    const idx = (r, c) => { const e = {}; sv.forEach((v, i) => { e[v] = (r >> (sv.length - 1 - i)) & 1; }); tv.forEach((v, i) => { e[v] = (c >> (tv.length - 1 - i)) & 1; }); return V.reduce((a, v) => a * 2 + e[v], 0); };
    const L = Array.isArray(f) ? f : ones(f, V), val = k => dc.includes(k) ? 'X' : L.includes(k) ? 1 : 0, code = (v, m) => bits(v, m).join('');
    const pos = {}; R.forEach((r, i) => C.forEach((c, j) => { pos[idx(r, c)] = [i, j]; }));
    // runs of neighbours along one side; a group that wraps round the border gives two open runs
    const runs = (S, len) => { const s = [...S].sort((a, b) => a - b), o = []; s.forEach(k => { const q = o[o.length - 1]; if (q && q[1] === k - 1) q[1] = k; else o.push([k, k]); }); const wrap = o.length === 2 && len === 4; return o.map(([a, b], i) => [a, b, wrap && i === 0, wrap && i === 1]); };
    const ring = (g, gi) => { const rs = new Set(g.map(k => pos[k][0])), cs = new Set(g.map(k => pos[k][1])), p = 4 + (gi % 3) * 2.6, out = [];
      runs(rs, R.length).forEach(([a, b, oT, oB]) => runs(cs, C.length).forEach(([c, d, oL, oR]) => { const l = x0 + c * cw + (oL ? -7 : p), r = x0 + (d + 1) * cw + (oR ? 7 : -p), t = y0 + a * ch + (oT ? -7 : p), u = y0 + (b + 1) * ch + (oB ? 7 : -p), q = 9;
        const lt = !oL && !oT, rt = !oR && !oT, rb = !oR && !oB, lb = !oL && !oB, A = (x, y) => `A${q} ${q} 0 0 1 ${x} ${y}`; let s = '';
        if (!oT) s += `M${l + (lt ? q : 0)} ${t}H${r - (rt ? q : 0)}` + (rt ? A(r, t + q) : ''); if (!oR) s += (rt ? '' : `M${r} ${t}`) + `V${u - (rb ? q : 0)}` + (rb ? A(r - q, u) : '');
        if (!oB) s += (rb ? '' : `M${r} ${u}`) + `H${l + (lb ? q : 0)}` + (lb ? A(l, u - q) : ''); if (!oL) s += (lb ? '' : `M${l} ${u}`) + `V${t + (lt ? q : 0)}` + (lt ? A(l + q, t) : ''); out.push(s); })); return out.join(''); };
    return html`<${Svg} w=${W} h=${H} label=${label || 'Karnaugh map'} max=${max || Math.round(W * 1.2)}>
      <path className="lok-ln" style=${{ strokeWidth: 1.4 }} d=${`M${x0} ${y0}L${x0 - 24} ${y0 - 24}`} /><text x=${x0 - 6} y=${y0 - 21} textAnchor="middle" className="lok-hk">${top}</text><text x=${x0 - 26} y=${y0 - 3} textAnchor="middle" className="lok-hk">${side}</text>
      ${C.map((c, j) => html`<text key=${'c' + j} x=${x0 + (j + .5) * cw} y=${y0 - 11} textAnchor="middle" className="lok-sm">${code(c, tv.length)}</text>`)}${R.map((r, i) => html`<text key=${'r' + i} x=${x0 - 10} y=${y0 + (i + .5) * ch + 5} textAnchor="end" className="lok-sm">${code(r, sv.length)}</text>`)}
      ${R.map((r, i) => C.map((c, j) => { const k = idx(r, c), v = val(k); return html`<g key=${k} ...${tapProps(onCell ? () => onCell(k) : null, 'cell ' + k + ' = ' + v)}><rect x=${x0 + j * cw} y=${y0 + i * ch} width=${cw} height=${ch} className=${'lok-kc' + (v === 1 ? ' lok-1' : '') + (cur === k ? ' lok-cur' : '')} />
        ${(v !== 0 || zeros) && html`<text x=${x0 + (j + .5) * cw - (num ? 8 : 0)} y=${y0 + (i + .5) * ch + 5.5} textAnchor="middle" className=${tc(v)}>${v}</text>`}${num && html`<text x=${x0 + (j + 1) * cw - 11} y=${y0 + (i + 1) * ch - 12} textAnchor="end" className="lok-nm">${k}</text>`}</g>`; }))}
      ${groups.slice(0, upto).map((g, i) => html`<path key=${i} d=${ring(g, i)} fill="none" stroke=${GC[i % GC.length]} strokeWidth="2.6" strokeLinecap="round" pointerEvents="none" />`)}</${Svg}>`;
  }

  window.LOKIT = { parse, envOf, ones, bits, GATE, solve, groupTerm, Svg, Txt, Wire, Gate, Body, gatePins, Circuit, Block, blockPins, Lamp, SvgSwitch, Switches, Timing, TruthTable, KMap, groupColors: GC };
})();

/* ── part L1 ── */
// Logic Design visuals, Lecture 1 (signals, waveforms, data transfer): sampling, quantizing and encoding one wave with your own rate and resolution, the size of an audio file step by step,
// a voltage on the scale of logic levels, the anatomy of a pulse, period, frequency and duty cycle, the timing diagram read one bit time at a time, serial against parallel on the same clock,
// and the pin numbers of a DIP. All samples, codes, sizes, times and percentages are computed here.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar } = window.FIGKIT;
  const CSS = `
.lov1-w{ --lok:var(--fig-k, var(--k-logic)); --los:var(--fig-s, var(--s-logic)); max-width:440px; margin:0 auto; color:var(--ink); }
.lov1-ch{ display:flex; gap:5px; margin:0 0 7px; }
.lov1-ch button{ flex:1 1 0; min-width:0; font:600 .8rem/1.15 var(--body); min-height:34px; padding:3px 2px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.lov1-ch button[aria-pressed="true"]{ background:var(--los); border-color:transparent; color:#fff; }
.lov1-tb{ padding:12px 14px 0; }
.lov1-w svg{ display:block; width:100%; height:auto; margin:0 auto; } .lov1-w svg text{ fill:var(--ink); font:600 14.5px var(--body); } .lov1-w svg text.lov1-mu{ fill:var(--graphite); font-weight:500; } .lov1-w svg text.lov1-tk{ fill:var(--lok); font-weight:800; } .lov1-w svg text.lov1-tr{ fill:var(--pen); font-weight:800; }
.lov1-ax{ stroke:var(--graphite); stroke-width:1.3; fill:none; } .lov1-gr{ stroke:var(--line); stroke-width:1; fill:none; } .lov1-an{ stroke:var(--graphite); stroke-width:2; fill:none; stroke-dasharray:5 4; } .lov1-cv{ stroke:var(--lok); stroke-width:3; fill:none; stroke-linejoin:round; } .lov1-l2{ stroke:var(--pen); stroke-width:2.4; fill:none; }
.lov1-msg{ margin:7px 0 0; text-align:center; font:600 .92rem/1.4 var(--body); min-height:2.6em; } .lov1-msg.lov1-rtl{ direction:rtl; font-family:"IBM Plex Sans Arabic", var(--body); font-weight:500; min-height:3em; }
.lov1-out{ margin:6px 0 0; text-align:center; font:700 .98rem/1.45 var(--mono); overflow-wrap:anywhere; }
.lov1-rg{ display:grid; grid-template-columns:1fr auto; gap:0 10px; align-items:center; margin:5px 0 0; font:500 .86rem/1.3 var(--body); } .lov1-rg input{ grid-column:1 / -1; width:100%; margin:0; min-height:26px; accent-color:var(--los); }
.lov1-st{ display:grid; gap:2px; margin:8px 0 0; } .lov1-st > div{ display:grid; grid-template-columns:62px 1fr; gap:6px; align-items:baseline; font:500 .84rem/1.5 var(--body); border-bottom:1px solid var(--line); } .lov1-st b{ font:700 .84rem/1.5 var(--mono); text-align:right; } .lov1-st > div:last-child{ border-bottom:0; color:var(--lok); }
.lov1-c3{ display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:6px; margin-top:8px; } .lov1-c3 > div{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:5px 2px; text-align:center; font:500 .78rem/1.3 var(--body); } .lov1-c3 b{ display:block; font-size:.98rem; }
.lov1-lane{ border:1.5px solid var(--line); border-radius:9px; padding:7px 8px; background:var(--paper); } .lov1-lane + .lov1-lane{ margin-top:8px; } .lov1-lane.lov1-win{ border-color:var(--ok); } .lov1-lane > p{ margin:0 0 5px; display:flex; justify-content:space-between; font:700 .84rem/1.3 var(--body); }
.lov1-bt{ display:grid; grid-template-columns:repeat(8, minmax(0,1fr)); gap:3px; } .lov1-bt > span{ height:24px; display:grid; place-items:center; border-radius:5px; border:1.4px solid var(--line); font:700 .92rem/1 var(--mono); } .lov1-bt > span.lov1-go{ border-color:var(--lok); background:color-mix(in srgb, var(--lok) 20%, var(--paper)); } .lov1-bt > span.lov1-in{ border-color:var(--ok); color:var(--ok); } .lov1-bt > span.lov1-em{ color:transparent; border-style:dashed; }
.lov1-wire{ height:15px; display:grid; align-items:center; text-align:center; font:600 .74rem/1 var(--body); color:var(--graphite); margin:3px 0; }
`;
  if (!document.getElementById('lov1-css')) { const s = document.createElement('style'); s.id = 'lov1-css'; s.textContent = CSS; document.head.appendChild(s); }
  const T = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;
  const L = s => `<bdi dir="ltr" style="white-space:nowrap">${s}</bdi>`;
  const r2 = (v, d = 2) => Math.round(v * 10 ** d) / 10 ** d, cm = v => v.toLocaleString('en-US');
  const Chips = ({ items, on, pick, label }) => html`<div className="lov1-ch" role="group" aria-label=${label || 'Examples'}>${items.map((s, j) => html`<button key=${j} aria-pressed=${String(on === j)} onClick=${() => pick(j)}>${T(s)}</button>`)}</div>`;
  const Msg = ({ ar, en, a }) => html`<p className=${'lov1-msg' + (ar ? ' lov1-rtl' : '')} aria-live="polite">${T(ar ? a : en)}</p>`;
  const Slide = ({ label, val, min, max, step = 1, v, set }) => html`<label className="lov1-rg"><span>${label}</span><b><bdi dir="ltr">${val}</bdi></b><input type="range" min=${min} max=${max} step=${step} value=${v} onInput=${e => set(+e.target.value)} onChange=${() => {}} aria-label=${label} /></label>`;
  const Svg = ({ h, label, children }) => html`<svg viewBox=${`0 0 300 ${h}`} role="img" aria-label=${label}>${children}</svg>`;

  /* ── section 1: sampling, quantizing, encoding of one second of a wave ── */
  const WAVE = t => .5 + .31 * Math.sin(2 * Math.PI * 1.3 * t + .3) + .15 * Math.sin(2 * Math.PI * 3.1 * t + 1.1);
  function Sampler({ ar }) {
    const [n, setN] = useState(10), [b, setB] = useState(3), [st, setSt] = useState(2);
    const X = t => 12 + t * 276, Y = v => 128 - v * 116, M = 2 ** b - 1;
    const sm = Array.from({ length: n }, (_, k) => { const t = (k + .5) / n, v = WAVE(t), q = Math.round(v * M); return { t, v, q, c: q.toString(2).padStart(b, '0') }; }), h = s => st === 0 ? s.v : s.q / M;
    let d = ''; for (let k = 0; k <= 150; k++) d += (k ? 'L' : 'M') + X(k / 150).toFixed(1) + ' ' + Y(WAVE(k / 150)).toFixed(1);
    return html`<figure className="fig"><div className="fig-stage"><div className="lov1-w" dir="ltr">
      <${Chips} label="Stage" items=${['1. Sampling', '2. Quantizing', '3. Encoding']} on=${st} pick=${setSt} />
      <${Svg} h=${134} label=${`${n} samples of a wave, ${b} bits each`}>
        ${st > 0 && Array.from({ length: M + 1 }, (_, q) => html`<path key=${q} d=${`M12 ${Y(q / M)}H288`} className="lov1-gr" />`)}
        <path d="M12 6V128H292" className="lov1-ax" /><path d=${d} className="lov1-an" />
        ${sm.map((s, k) => html`<path key=${k} d=${`M${X(s.t)} 128V${Y(h(s))}`} stroke="var(--lok)" strokeWidth=${n > 16 ? 4 : 6} opacity=".45" />`)}
        <path d=${sm.map((s, k) => (k ? 'L' : 'M') + X(s.t).toFixed(1) + ' ' + Y(h(s)).toFixed(1)).join('')} className="lov1-l2" />${sm.map((s, k) => html`<circle key=${k} cx=${X(s.t)} cy=${Y(h(s))} r="3.8" fill="var(--pen)" />`)}</${Svg}>
      <p className="lov1-out" style=${{ minHeight: '1.5em' }}>${st < 2 ? (st ? `levels: ${M + 1}` : 'PAM signal') : sm.slice(0, Math.floor(20 / (b + 1))).map(s => s.c).join(' ') + ' ...'}</p>
      <${Slide} label=${ar ? 'معدل العينات في الثانية (rate)' : 'Sampling rate (samples per second)'} val=${n} min=${2} max=${24} v=${n} set=${setN} />
      <${Slide} label=${ar ? 'عدد الـ bits للعينة (resolution)' : 'Resolution (bits per sample)'} val=${`${b} bits: ${M + 1} levels`} min=${1} max=${4} v=${b} set=${setB} />
      <${Msg} ar=${ar} en=${[`Measure the amplitude at ${n} set moments. The bars can have any height.`, `Each bar moves to the nearest of ${M + 1} levels. More bits, smaller error.`, `Each level becomes a ${b}-bit code: ${n} × ${b} = ${n * b} bits for this second.`][st]}
        a=${[`بنقيس الارتفاع في ${n} لحظات ثابتة، والأعمدة ممكن تبقى أي ارتفاع.`, `كل عمود بيروح لأقرب مستوى من ${M + 1}. كل ما الـ bits تزيد الخطأ يقل.`, `كل مستوى بقى كود. الثانية دي محتاجة ${L(`${n} × ${b} = ${n * b}`)} bits.`][st]} />
    </div></div></figure>`;
  }

  /* ── section 2: the size of an audio file ── */
  const AUD = [['Lecture, form A', 2, 100, 10], ['Midterm form B', 3, 120, 10], ['Ours', 5, 200, 16]];
  function Audio({ ar }) {
    const [v, setV] = useState([2, 100, 10]), [m, r, q] = v, put = (i, x) => setV(v.map((y, j) => j === i ? x : y)), s = m * 60, sm = s * r, bits = sm * q, by = bits / 8, kb = by / 1024;
    const rows = [['seconds', `${m} × 60 = ${s}`], ['samples', `${s} × ${r} = ${cm(sm)}`], ['bits', `${cm(sm)} × ${q} = ${cm(bits)}`], ['bytes', `${cm(bits)} / 8 = ${cm(by)}`], ['KB', `${cm(by)} / 1024 = ${cm(r2(kb))}`]];
    return html`<figure className="fig"><div className="fig-stage"><div className="lov1-w" dir="ltr">
      <${Chips} items=${AUD.map(x => x[0])} on=${AUD.findIndex(x => x.slice(1).join() === v.join())} pick=${j => setV(AUD[j].slice(1))} />
      <${Slide} label=${ar ? 'الطول بالدقايق' : 'Length in minutes'} val=${m} min=${1} max=${10} v=${m} set=${x => put(0, x)} />
      <${Slide} label=${ar ? 'عينات في الثانية' : 'Samples per second'} val=${r} min=${40} max=${400} step=${20} v=${r} set=${x => put(1, x)} />
      <${Slide} label=${ar ? 'عدد الـ bits للعينة' : 'Bits per sample'} val=${q} min=${4} max=${24} step=${2} v=${q} set=${x => put(2, x)} />
      <div className="lov1-st">${rows.map(x => html`<div key=${x[0]}><span>${x[0]}</span><b>${x[1]}</b></div>`)}</div>
      <${Msg} ar=${ar} en=${`About ${cm(Math.round(kb))} KB. Double any one of the three and the file doubles.`} a=${`الحجم حوالي ${L(cm(Math.round(kb)) + ' KB')}. ضاعف أي واحد من التلاتة والملف يتضاعف.`} />
    </div></div></figure>`;
  }

  /* ── section 4: one voltage on the scale of logic levels (the lecture's CMOS example) ── */
  const LV = { VLmin: 0, VLmax: .8, VHmin: 2, VHmax: 3.3 };
  function Levels({ ar }) {
    const [mv, setMv] = useState(5), [ng, setNg] = useState(0), v = mv / 10, z = v <= LV.VLmax ? 0 : v >= LV.VHmin ? 1 : 2, Y = u => 168 - u / 3.3 * 150, bit = z === 2 ? '?' : z ^ ng;
    const zone = (a, b, c, t) => html`<g><rect x="96" y=${Y(b)} width="86" height=${Y(a) - Y(b)} fill=${c} fillOpacity=".2" stroke=${c} strokeWidth="1.5" /><text x="139" y=${(Y(a) + Y(b)) / 2 + 5} textAnchor="middle">${t}</text></g>`;
    const tk = (u, n) => html`<g><path d=${`M88 ${Y(u)}h8`} className="lov1-ax" /><text x="84" y=${Y(u) + 5} textAnchor="end" className="lov1-mu">${n} ${u}</text></g>`;
    return html`<figure className="fig"><div className="fig-stage"><div className="lov1-w" dir="ltr">
      <${Chips} label="Kind of logic" items=${['Positive logic', 'Negative logic']} on=${ng} pick=${setNg} />
      <${Svg} h=${184} label=${`${v} volts`}>${zone(0, .8, 'var(--graphite)', 'LOW')}${zone(.8, 2, 'var(--pen)', '???')}${zone(2, 3.3, 'var(--ok)', 'HIGH')}
        ${tk(3.3, 'VH(max)')}${tk(2, 'VH(min)')}${tk(.8, 'VL(max)')}${tk(0, 'VL(min)')}
        <path d=${`M182 ${Y(v)}l12 -7v14z`} fill="var(--lok)" /><text x="200" y=${Math.max(16, Y(v) + 5)} className="lov1-tk">${v.toFixed(1)} V</text>
        <rect x="246" y="66" width="44" height="50" rx="9" fill="var(--paper)" stroke=${z === 2 ? 'var(--pen)' : 'var(--lok)'} strokeWidth="2.5" /><text x="268" y="101" textAnchor="middle" style=${{ font: '800 27px var(--mono)' }}>${bit}</text></${Svg}>
      <${Slide} label=${ar ? 'الجهد الداخل' : 'Input voltage'} val=${v.toFixed(1) + ' V'} min=${0} max=${33} v=${mv} set=${setMv} />
      <${Msg} ar=${ar} en=${z === 2 ? `${v.toFixed(1)} V is between VL(max) and VH(min): unacceptable. It can appear as either a HIGH or a LOW.` : `${v.toFixed(1)} V is a ${z ? 'HIGH' : 'LOW'}. In ${ng ? 'negative' : 'positive'} logic that is a binary ${bit}.`}
        a=${z === 2 ? `الجهد ${L(v.toFixed(1) + ' V')} في المنطقة الممنوعة: ممكن يتقرا HIGH أو LOW.` : `الجهد ${L(v.toFixed(1) + ' V')} يبقى ${z ? 'HIGH' : 'LOW'}، وفي الـ ${ng ? 'negative' : 'positive'} logic ده ${bit}.`} />
    </div></div></figure>`;
  }

  /* ── section 5: the anatomy of a pulse. The pulse is the drawing of book problem 5: 10 V, 1 V at 0.2 µs, 9 V at 0.8 µs, 9 V at 2.9 µs, 1 V at 3.5 µs ── */
  const PU = { a: .2, b: .8, c: 2.9, d: 3.5, V: 10 }, slope = (PU.b - PU.a) / 8, PT = [PU.a - slope, PU.b + slope, PU.c - slope, PU.d + slope];
  const half1 = (PU.a + PU.b) / 2, half2 = (PU.c + PU.d) / 2;
  function PulseIn({ d, ar }) {
    const N = d.neg, X = t => 40 + t / 4 * 244, Y = v => 126 - (N ? 10 - v : v) * 10, rt = r2(PU.b - PU.a), w = r2(half2 - half1);
    const first = N ? 'falling' : 'rising', second = N ? 'rising' : 'falling', f1 = N ? 'Fall time' : 'Rise time', f2 = N ? 'Rise time' : 'Fall time', r = N ? '90% down to 10%' : '10% up to 90%', q = N ? '10% up to 90%' : '90% down to 10%';
    const steps = [
      { en: N ? 'Normally <b>HIGH</b>, goes to LOW, then <b>back to HIGH</b>.' : 'Normally <b>LOW</b>, goes to HIGH, then <b>back to LOW</b>.', ar: N ? 'الطبيعي <b>HIGH</b>، ينزل LOW، وبعدين <b>يرجع HIGH</b>.' : 'الطبيعي <b>LOW</b>، يطلع HIGH، وبعدين <b>يرجع LOW</b>.' },
      { en: `The first edge is the <b>${first}</b> edge, the second is the ${second} edge.`, ar: `أول حافة هي الـ <b>${first} edge</b>، والتانية الـ ${second} edge.` },
      { en: `<b>Amplitude</b> ‡: the height from the baseline, ${PU.V} V.`, ar: `الـ <b>amplitude</b> ‡ هو الارتفاع: ${L(PU.V + ' V')}` },
      { en: `<b>${f1}</b> ‡: from ${r}. ${PU.b} − ${PU.a} = <b>${rt} µs</b>.`, ar: `الـ <b>${f1.toLowerCase()}</b> ‡ من ${L(N ? '90%' : '10%')} لـ ${L(N ? '10%' : '90%')}: ${L(`${PU.b} − ${PU.a} = ${rt} µs`)}` },
      { en: `<b>${f2}</b> ‡: from ${q}. ${PU.d} − ${PU.c} = <b>${r2(PU.d - PU.c)} µs</b>.`, ar: `الـ <b>${f2.toLowerCase()}</b> ‡ من ${L(N ? '10%' : '90%')} لـ ${L(N ? '90%' : '10%')}: ${L(`${PU.d} − ${PU.c} = ${r2(PU.d - PU.c)} µs`)}` },
      { en: `<b>Pulse width</b>: between the <b>50% points</b>. ${half2} − ${half1} = <b>${w} µs</b>.`, ar: `الـ <b>pulse width</b> بين نقطتين الـ ${L('<b>50%</b>')}: ${L(`${half2} − ${half1} = ${w} µs`)}` }];
    const [i, ctl] = useSteps(steps.length, 2400), dot = (t, v) => html`<circle cx=${X(t)} cy=${Y(v)} r="5" fill="var(--pen)" />`, span = (a, b, y, t) => html`<g><path d=${`M${X(a)} ${y - 5}v10M${X(b)} ${y - 5}v10M${X(a)} ${y}H${X(b)}`} className="lov1-l2" /><text x=${(X(a) + X(b)) / 2} y=${y + 18} textAnchor="middle" className="lov1-tr">${t}</text></g>`;
    const e1 = N ? [PU.a, 1, PU.b, 9] : [PU.a, 1, PU.b, 9], e2 = [PU.c, 9, PU.d, 1];
    return html`<div className="fig-stage"><div className="lov1-w" dir="ltr"><${Svg} h=${172} label=${d.t + ' pulse'}>
        <path d="M40 16V132H292" className="lov1-ax" />${[[0, '0'], [5, '5'], [10, '10']].map(([v, s]) => html`<g key=${s}><path d=${`M40 ${126 - v * 10}H288`} className="lov1-gr" /><text x="34" y=${131 - v * 10} textAnchor="end" className="lov1-mu">${s} V</text></g>`)}
        <path d=${`M40 ${Y(0)}H${X(PT[0])}L${X(PT[1])} ${Y(10)}H${X(PT[2])}L${X(PT[3])} ${Y(0)}H288`} className="lov1-cv" />
        ${i === 1 && html`<g><text x=${X(half1) + 14} y=${N ? 60 : 84} className="lov1-tr">1st</text><text x=${X(half2) - 14} y=${N ? 60 : 84} textAnchor="end" className="lov1-tr">2nd</text>${dot(half1, 5)}${dot(half2, 5)}</g>`}
        ${i === 2 && html`<g><path d=${`M${X(1.85)} ${Y(0)}V${Y(10)}`} className="lov1-l2" /><text x=${X(1.85) + 8} y="80" className="lov1-tr">10 V</text></g>`}
        ${i === 3 && html`<g>${dot(e1[0], e1[1])}${dot(e1[2], e1[3])}${span(PU.a, PU.b, 146, rt + ' µs')}</g>`}
        ${i === 4 && html`<g>${dot(e2[0], e2[1])}${dot(e2[2], e2[3])}${span(PU.c, PU.d, 146, r2(PU.d - PU.c) + ' µs')}</g>`}
        ${i === 5 && html`<g>${dot(half1, 5)}${dot(half2, 5)}${span(half1, half2, 146, w + ' µs')}</g>`}</${Svg}>
    </div></div><${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} />`;
  }
  const PK = [{ t: 'Positive-going' }, { t: 'Negative-going (ours)', neg: true }];
  function Pulse({ ar }) { const [k, setK] = useState(0); return html`<figure className="fig"><div className="lov1-w lov1-tb" dir="ltr"><${Chips} items=${PK.map(x => x.t)} on=${k} pick=${setK} /></div><${PulseIn} key=${k} d=${PK[k]} ar=${ar} /></figure>`; }

  /* ── section 6: period, frequency, duty cycle ── */
  const DU = [['1 / 10 ms', 1, 10, 0], ['25 / 150 µs', 25, 150, 1], ['2 / 4 ms', 2, 4, 0], ['T = 5 tw', 2, 10, 0]];
  const hz = f => f >= 1e6 ? `${cm(r2(f / 1e6))} MHz` : f >= 1000 ? `${cm(r2(f / 1000))} kHz` : `${cm(r2(f))} Hz`;
  function Duty({ ar }) {
    const [v, setV] = useState([1, 10, 0]), [w, P, u] = v, un = u ? 'µs' : 'ms', f = (u ? 1e6 : 1e3) / P, dc = w / P * 100, mx = u ? 200 : 20, st = u ? 5 : 1, put = o => { const n = Object.assign([...v], o); if (n[0] >= n[1]) n[0] = n[1] - st; setV(n); };
    const X = c => 16 + c * 107, hi = 24, lo = 76; let d = ''; for (let c = 0; c < 2.5; c++) d += `${c ? 'V' : 'M' + X(c) + ' ' + lo + 'V'}${hi}H${X(Math.min(2.5, c + w / P))}` + (c + w / P < 2.5 ? `V${lo}H${X(Math.min(2.5, c + 1))}` : '');
    return html`<figure className="fig"><div className="fig-stage"><div className="lov1-w" dir="ltr">
      <${Chips} items=${DU.map(x => x[0])} on=${DU.findIndex(x => x.slice(1).join() === v.join())} pick=${j => setV(DU[j].slice(1))} />
      <${Svg} h=${122} label=${`pulse width ${w} ${un}, period ${P} ${un}`}><path d=${d} className="lov1-cv" />
        <path d=${`M${X(0)} 10h${w / P * 107}M${X(0)} 5v10M${X(w / P)} 5v10`} className="lov1-l2" /><text x=${X(w / P) + 6} y="15" className="lov1-tr">tw = ${w} ${un}</text>
        <path d=${`M${X(0)} 90H${X(1)}M${X(0)} 85v10M${X(1)} 85v10`} className="lov1-ax" style=${{ strokeWidth: 2 }} /><text x=${X(.5)} y="112" textAnchor="middle">T = ${P} ${un}</text></${Svg}>
      <${Slide} label=${ar ? 'عرض الـ pulse' : 'Pulse width tw'} val=${`${w} ${un}`} min=${st} max=${mx - st} step=${st} v=${w} set=${x => put([Math.min(x, P - st)])} />
      <${Slide} label=${ar ? 'الـ period' : 'Period T'} val=${`${P} ${un}`} min=${2 * st} max=${mx} step=${st} v=${P} set=${x => put([w, x])} />
      <div className="lov1-c3"><div>T<b>${P} ${un}</b></div><div>f = 1 / T<b>${hz(f)}</b></div><div>tw / T<b>${r2(dc)}%</b></div></div>
      <${Msg} ar=${ar} en=${`The frequency uses T only. Move tw: f stays ${hz(f)}, and only the duty cycle changes.`} a=${`التردد من الـ period بس. حرك عرض الـ pulse: التردد ثابت ${L(hz(f))}، والـ duty cycle بس هو اللي بيتغير.`} />
    </div></div></figure>`;
  }

  /* ── section 7: the timing diagram of the older slides: a clock and three waveforms ── */
  const TD = { A: [1, 0, 1, 0, 1, 0, 1], B: [0, 1, 1, 0, 0, 1, 1], C: [0, 0, 0, 1, 1, 1, 1] };
  function Timing({ ar }) {
    const K = window.LOKIT, n = 7, at = k => ['A', 'B', 'C'].map(x => TD[x][k]), steps = Array.from({ length: n }, (_, k) => { const s = at(k), all = s.every(Boolean), lv = ['A', 'B', 'C'].map((x, j) => `${x} = ${s[j]}`).join(', ');
      return { en: `Bit time ${k + 1}: ${lv}.${all ? ' <b>All three are HIGH, only here.</b> They all go back LOW at its end.' : k === 0 ? ' It starts at a leading edge of the clock.' : ''}`, ar: `الـ bit time رقم ${k + 1}: ${L(lv)}.${all ? ' <b>هنا بس التلاتة HIGH</b>، وكلهم بينزلوا LOW في آخره.' : k === 0 ? ' بيبدأ عند الـ leading edge للـ clock.' : ''}` }; });
    const [i, ctl] = useSteps(n, 1500), clk = Array.from({ length: 2 * n }, (_, k) => [k / 2, 1 - k % 2]), ends = x => TD[x].map((b, k) => [k, b]).concat([[n, 0]]);
    return html`<figure className="fig"><div className="fig-stage"><div className="lov1-w" dir="ltr">
      <${K.Timing} n=${n} cur=${i} onPick=${ctl.go} lab=${36} ticks=${steps.map((_, k) => String(k + 1))} label="Clock and waveforms A, B and C over seven bit times" rows=${[{ t: 'Clk', tr: clk, c: 'var(--graphite)' }].concat(['A', 'B', 'C'].map(x => ({ t: x, tr: ends(x) })))} />
      <p className="lov1-out">A B C = ${at(i).join(' ')}</p>
    </div></div><${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── sections 8 and 9: the same eight bits on one line and on eight lines ── */
  const RB = '11010100', RC = [['100 kHz', 1e5], ['1 MHz', 1e6], ['4 kHz', 4e3]], tm = s => s >= 1e-3 ? `${r2(s * 1e3)} ms` : `${r2(s * 1e6)} µs`;
  function RaceIn({ f, ar }) {
    const n = RB.length, bt = 1 / f, steps = [{ en: `Clock ${hz(f)}: one bit time = 1 / f = <b>${tm(bt)}</b>. Ready?`, ar: `الـ clock بـ ${L(hz(f))}: زمن الـ bit ${L('1 / f = <b>' + tm(bt) + '</b>')}. جاهز؟` }];
    for (let k = 1; k <= n; k++) steps.push({ en: k === 1 ? `Bit time 1: serial sent the leftmost bit. Parallel sent all ${n}: <b>finished in ${tm(bt)}</b>.` : k === n ? `Serial needed ${n} × ${tm(bt)} = <b>${tm(n * bt)}</b>.` : `Bit time ${k}: serial has sent ${k} bits, one after another.`, ar: k === 1 ? `أول bit time: الـ serial بعت أول bit من الشمال، والـ parallel بعت الـ ${n} كلهم <b>وخلص في ${L(tm(bt))}</b>.` : k === n ? `الـ serial احتاج ${L(`${n} × ${tm(bt)} = <b>${tm(n * bt)}</b>`)}` : `الـ bit time رقم ${k}: الـ serial بعت ${k} bits ورا بعض.` });
    const [i, ctl] = useSteps(n + 1, 1100), row = (fn) => html`<div className="lov1-bt">${[...RB].map((b, j) => html`<span key=${j} className=${fn(j)}>${b}</span>`)}</div>`;
    return html`<div className="fig-stage"><div className="lov1-w" dir="ltr">
      <div className=${'lov1-lane' + (i === n ? ' lov1-win' : '')}><p><span>Serial: 1 line</span><span>${i ? tm(i * bt) : '0'}</span></p>${row(j => j === i ? 'lov1-go' : j < i ? 'lov1-em' : '')}<div className="lov1-wire">──── one data line ────</div>${row(j => j < i ? 'lov1-in' : 'lov1-em')}</div>
      <div className=${'lov1-lane' + (i ? ' lov1-win' : '')}><p><span>Parallel: ${n} lines</span><span>${i ? tm(bt) : '0'}</span></p>${row(() => i ? 'lov1-em' : 'lov1-go')}<div className="lov1-wire" style=${{ gridTemplateColumns: 'repeat(8, 1fr)' }}>${[...RB].map((_, j) => html`<span key=${j}>│</span>`)}</div>${row(() => i ? 'lov1-in' : 'lov1-em')}</div>
    </div></div><${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} />`;
  }
  function Race({ ar }) { const [k, setK] = useState(0); return html`<figure className="fig"><div className="lov1-w lov1-tb" dir="ltr"><${Chips} label="Clock frequency" items=${RC.map(x => x[0])} on=${k} pick=${setK} /></div><${RaceIn} key=${k} f=${RC[k][1]} ar=${ar} /></figure>`; }

  /* ── section 12: the pins of a DIP, seen from above ── */
  function Dip({ ar }) {
    const [n, setN] = useState(16), [p, setP] = useState(1), h = n / 2, left = p <= h, k = left ? p : n + 1 - p, gap = 21, H = h * gap + 34, Y = j => 27 + (j - .5) * gap, pins = Array.from({ length: n }, (_, j) => j + 1), xy = q => q <= h ? [97, Y(q)] : [203, Y(n + 1 - q)];
    return html`<figure className="fig"><div className="fig-stage"><div className="lov1-w" dir="ltr">
      <${Chips} label="Number of pins" items=${['14 pins', '16 pins', '20 pins']} on=${[14, 16, 20].indexOf(n)} pick=${j => { setN([14, 16, 20][j]); setP(1); }} />
      <${Svg} h=${H} label=${`DIP with ${n} pins, pin ${p} selected`}><rect x="104" y="18" width="92" height=${h * gap + 10} rx="7" fill="var(--paper)" stroke="var(--ink)" strokeWidth="2.4" /><path d="M138 18a12 12 0 0 0 24 0" fill="var(--paper-2)" stroke="var(--ink)" strokeWidth="2.4" />
        <path d=${'M' + pins.slice(0, p).map(q => { const [x, y] = xy(q); return (q <= h ? x + 26 : x - 26) + ' ' + y; }).join('L')} fill="none" stroke="var(--lok)" strokeWidth="3" strokeLinejoin="round" opacity=".6" />
        ${pins.map(q => { const [x, y] = xy(q), on = q === p, s = q <= h ? -1 : 1; return html`<g key=${q} style=${{ cursor: 'pointer' }} onClick=${() => setP(q)}><rect x=${q <= h ? 84 : 197} y=${y - 6} width="19" height="12" rx="2" fill=${on ? 'var(--los)' : 'var(--line)'} stroke="var(--graphite)" /><rect x=${q <= h ? 40 : 197} y=${y - 10} width="64" height="20" fill="transparent" /><text x=${x + s * 20} y=${y + 5} textAnchor=${s < 0 ? 'end' : 'start'} className=${on ? 'lov1-tk' : 'lov1-mu'}>${q}</text></g>`; })}</${Svg}>
      <${Msg} ar=${ar} en=${p === 1 ? 'Notch upward: pin 1 is the top left.' : p === n ? `Pin ${n} is the top right, opposite pin 1.` : left ? `Pin ${p}: left side, number ${k} from the top. Numbers go down.` : `Pin ${p}: right side. Numbers go across, then up.`} a=${p === 1 ? 'الـ notch لفوق: رجل 1 فوق على الشمال.' : p === n ? `رجل ${n} فوق على اليمين، قصاد رجل 1.` : left ? `رجل ${p} على الشمال، والترقيم نازل لتحت.` : `رجل ${p} على اليمين، والترقيم عدّى وطالع لفوق.`} />
      <div className="lov1-ch" style=${{ margin: '6px 0 0' }}><button aria-label="Previous step" onClick=${() => setP(p > 1 ? p - 1 : n)}>− 1</button><button aria-label="Next step" onClick=${() => setP(p < n ? p + 1 : 1)}>+ 1</button></div>
    </div></div></figure>`;
  }

  Object.assign(window.FIGS, { 'lo-sampler': Sampler, 'lo-audio': Audio, 'lo-levels': Levels, 'lo-pulse': Pulse, 'lo-duty': Duty, 'lo-timing': Timing, 'lo-race': Race, 'lo-dip': Dip });
})();

/* ── part L2 ── */
// Logic Design visuals, Lecture 2 (number systems and codes): a balance that turns a decimal number into bits, division and multiplication side by side for any base, cutting bits into
// groups from the point (and what the wrong cut gives), adding and subtracting one column at a time, the 4-bit ring in four readings, 8-bit subtraction with 2's complement,
// BCD addition with the +6 correction, and a parity bit on a noisy line. Every bit, digit, carry and sum is computed here from the numbers.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar } = window.FIGKIT;
  const CSS = `
.lov2-w{ --lok:var(--fig-k, var(--k-logic)); --los:var(--fig-s, var(--s-logic)); max-width:440px; margin:0 auto; color:var(--ink); }
.lov2-ch{ display:flex; gap:5px; margin:0 0 7px; }
.lov2-ch button{ flex:1 1 0; min-width:0; font:600 .8rem/1.15 var(--body); min-height:34px; padding:3px 2px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.lov2-ch button[aria-pressed="true"]{ background:var(--los); border-color:transparent; color:#fff; }
.lov2-tb{ padding:12px 14px 0; }
.lov2-w svg{ display:block; width:100%; height:auto; margin:0 auto; } .lov2-w svg text{ fill:var(--ink); font:600 15px var(--body); }
.lov2-msg{ margin:7px 0 0; text-align:center; font:600 .92rem/1.4 var(--body); min-height:2.6em; } .lov2-msg.lov2-rtl{ direction:rtl; font-family:"IBM Plex Sans Arabic", var(--body); font-weight:500; min-height:3em; }
.lov2-out{ margin:6px 0 0; text-align:center; font:700 1.02rem/1.4 var(--mono); overflow-wrap:anywhere; } .lov2-out small{ font:500 .82rem var(--body); color:var(--graphite); }
.lov2-wt{ display:grid; gap:5px; grid-template-columns:repeat(6, minmax(0,1fr)); } .lov2-wt.lov2-w8{ grid-template-columns:repeat(8, minmax(0,1fr)); gap:3px; }
.lov2-wt button{ min-width:0; padding:3px 0; min-height:42px; border-radius:7px; border:1.5px solid var(--line); background:var(--paper); color:var(--graphite); font:600 .8rem/1.15 var(--body); cursor:pointer; }
.lov2-wt button b{ display:block; font:700 1rem/1.1 var(--mono); }
.lov2-wt button[aria-pressed="true"]{ border-color:var(--lok); background:color-mix(in srgb, var(--lok) 16%, var(--paper)); color:var(--ink); }
.lov2-go{ display:flex; gap:8px; justify-content:center; margin:8px 0 0; flex-wrap:wrap; }
.lov2-two{ display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1fr); gap:8px; }
.lov2-two > div{ border:1.5px solid var(--line); border-radius:8px; padding:5px 6px; min-width:0; } .lov2-two .lov2-hd{ font:700 .8rem/1.3 var(--body); color:var(--graphite); margin:0 0 3px; }
.lov2-ln{ display:flex; align-items:center; font:500 12px/1 var(--mono); height:23px; white-space:pre; opacity:0; transition:opacity .3s; } .lov2-ln.lov2-on{ opacity:1; }
.lov2-ln b{ display:inline-block; min-width:17px; text-align:center; padding:3px 1px; border-radius:4px; font-weight:700; background:color-mix(in srgb, var(--lok) 18%, var(--paper)); } .lov2-ln.lov2-now b{ background:var(--los); color:#fff; }
.lov2-ln i{ flex:1; }
.lov2-gr{ display:flex; flex-wrap:wrap; justify-content:center; gap:6px 5px; align-items:flex-start; }
.lov2-gr > div{ border:1.5px solid var(--lok); border-radius:7px; padding:4px 5px; text-align:center; font:600 15px/1.2 var(--mono); } .lov2-gr > div b{ display:block; font:800 1.15rem/1.3 var(--mono); color:var(--lok); border-top:1px solid var(--line); margin-top:3px; }
.lov2-gr > div.lov2-bad{ border-color:var(--pen); } .lov2-gr > div.lov2-bad b{ color:var(--pen); } .lov2-gr > div u{ text-decoration:none; color:var(--pen); opacity:.75; } .lov2-gr > span{ font:800 1.5rem/1.4 var(--mono); }
.lov2-g{ display:grid; gap:3px; justify-content:center; align-items:center; margin:0 auto; }
.lov2-c{ height:23px; display:grid; place-items:center; font:600 15px/1 var(--mono); border-radius:5px; border:1px solid transparent; min-width:0; }
.lov2-c.lov2-bx{ border-color:var(--line); } .lov2-c.lov2-now{ background:color-mix(in srgb, var(--lok) 20%, var(--paper)); border-color:var(--lok); } .lov2-c.lov2-red{ color:var(--pen); font-weight:800; } .lov2-c.lov2-off{ opacity:0; } .lov2-c.lov2-cut{ text-decoration:line-through; opacity:.5; }
.lov2-c.lov2-ok{ border-color:var(--ok); color:var(--ok); font-weight:800; } .lov2-l{ font:600 12px/1.15 var(--body); color:var(--graphite); text-align:left; white-space:nowrap; } .lov2-rule{ grid-column:1 / -1; height:2px; background:var(--ink); }
.lov2-sum{ margin:8px auto 0; text-align:center; font:700 1rem/1.4 var(--mono); min-height:1.4em; }
.lov2-bt{ display:flex; justify-content:center; gap:4px; } .lov2-bt > *{ width:29px; height:36px; display:grid; place-items:center; border-radius:6px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); font:700 1.05rem/1 var(--mono); padding:0; }
.lov2-bt > .lov2-p{ border-color:var(--lok); color:var(--lok); border-width:2px; } .lov2-bt > button{ cursor:pointer; } .lov2-bt > .lov2-fl{ background:var(--pen); color:var(--paper); border-color:var(--pen); }
.lov2-cap{ margin:8px 0 3px; text-align:center; font:600 .82rem/1.35 var(--body); color:var(--graphite); }
.lov2-vd{ margin:9px auto 0; max-width:330px; border:2px solid var(--ok); border-radius:9px; padding:6px 9px; text-align:center; font:600 .9rem/1.45 var(--body); min-height:4.1em; } .lov2-vd.lov2-er{ border-color:var(--pen); } .lov2-vd.lov2-rtl{ direction:rtl; font-family:"IBM Plex Sans Arabic", var(--body); font-weight:500; }
`;
  if (!document.getElementById('lov2-css')) { const s = document.createElement('style'); s.id = 'lov2-css'; s.textContent = CSS; document.head.appendChild(s); }
  const T = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;
  const L = s => `<bdi dir="ltr" style="white-space:nowrap">${s}</bdi>`;
  const DG = '0123456789ABCDEF';
  const bin = (v, n) => v.toString(2).padStart(n, '0');
  const Chips = ({ items, on, pick, label }) => html`<div className="lov2-ch" role="group" aria-label=${label || 'Examples'}>${items.map((s, j) => html`<button key=${j} aria-pressed=${String(on === j)} onClick=${() => pick(j)}>${T(s)}</button>`)}</div>`;
  const Msg = ({ ar, en, a }) => html`<p className=${'lov2-msg' + (ar ? ' lov2-rtl' : '')} aria-live="polite">${T(ar ? a : en)}</p>`;
  // a visual with examples on top: every example starts its own steps
  const Tabbed = (items, In) => function ({ ar }) { const [k, setK] = useState(0), half = items.length > 4 ? Math.ceil(items.length / 2) : items.length;
    return html`<figure className="fig"><div className="lov2-w lov2-tb" dir="ltr"><${Chips} items=${items.slice(0, half).map(x => x.t)} on=${k} pick=${setK} />
      ${half < items.length && html`<${Chips} items=${items.slice(half).map(x => x.t)} on=${k - half} pick=${j => setK(j + half)} />`}</div><${In} key=${k} d=${items[k]} ar=${ar} /></figure>`; };

  /* ── section 2: the balance. The number is on the left pan, you put weights 2^k on the right pan ── */
  const SCALE = [{ v: 615, n: 12, pad: 0, t: '615, 12 bits' }, { v: 150, n: 8, pad: 8, t: '150, 2 bytes' }, { v: 23, n: 8, pad: 0, t: '23, 8 bits' }];
  function Scale({ ar }) {
    const [k, setK] = useState(0), [on, setOn] = useState({}), d = SCALE[k];
    const ws = Array.from({ length: d.n }, (_, i) => 2 ** (d.n - 1 - i)), sum = ws.reduce((s, w) => s + (on[w] ? w : 0), 0), left = d.v - sum;
    const tilt = left === 0 ? 0 : Math.max(-11, Math.min(11, -left / d.v * 14 + (left > 0 ? -2 : 2)));
    const next = ws.find(w => !on[w] && w <= left), bits = '0'.repeat(d.pad) + ws.map(w => on[w] ? 1 : 0).join('');
    const rad = tilt * Math.PI / 180, end = s => [150 + s * 96 * Math.cos(rad), 26 + s * 96 * Math.sin(rad)];
    const pan = (s, txt, c) => { const [x, y] = end(s); return html`<g><path d=${`M${x} ${y}l-34 34h68z`} fill="none" stroke="var(--graphite)" strokeWidth="1.4" /><rect x=${x - 40} y=${y + 34} width="80" height="27" rx="7" fill="var(--paper)" stroke=${c} strokeWidth="2.4" /><text x=${x} y=${y + 53} textAnchor="middle" style=${{ fontWeight: 800, fontSize: '17px' }}>${txt}</text></g>`; };
    const [a, b] = [end(-1), end(1)];
    return html`<figure className="fig"><div className="fig-stage"><div className="lov2-w" dir="ltr">
      <${Chips} items=${SCALE.map(x => x.t)} on=${k} pick=${j => { setK(j); setOn({}); }} />
      <svg viewBox="0 0 300 112" role="img" aria-label=${'Balance: ' + d.v + ' against ' + sum}><path d="M150 26V104M118 106h64" stroke="var(--graphite)" strokeWidth="4" strokeLinecap="round" /><path d=${`M${a}L${b}`} stroke="var(--ink)" strokeWidth="5" strokeLinecap="round" /><circle cx="150" cy="26" r="6" fill="var(--lok)" />
        ${pan(-1, d.v, 'var(--ink)')}${pan(1, sum, left === 0 ? 'var(--ok)' : left < 0 ? 'var(--pen)' : 'var(--lok)')}</svg>
      <div className=${'lov2-wt' + (d.n === 8 ? ' lov2-w8' : '')} style=${{ marginTop: '6px' }}>${ws.map(w => html`<button key=${w} aria-pressed=${String(!!on[w])} aria-label=${'Weight ' + w} onClick=${() => setOn(Object.assign({}, on, { [w]: !on[w] }))}>${w}<b>${on[w] ? 1 : 0}</b></button>`)}</div>
      <p className="lov2-out">${bits.match(/.{4}/g).join(' ')}</p>
      <${Msg} ar=${ar} en=${left === 0 ? `Balanced: ${ws.filter(w => on[w]).join(' + ')} = ${d.v}` : left > 0 ? `${left} still missing. ${next ? `The largest weight that fits is ${next}.` : 'No unused weight fits: take one off.'}` : `Too heavy by ${-left}. Take a weight off.`}
        a=${left === 0 ? `اتوزن! الأوزان: ${L(ws.filter(w => on[w]).join(' + '))}` : left > 0 ? `لسه ناقص ${left}. ${next ? `أكبر وزن يدخل هو ${next}.` : 'شيل وزن وجرب تاني.'}` : `زيادة ${-left}. شيل وزن.`} />
      <div className="lov2-go"><button className="fig-btn solid" disabled=${!next} onClick=${() => setOn(Object.assign({}, on, { [next]: true }))}>${ar ? 'حط أكبر وزن يدخل' : 'Put the largest that fits'}</button><button className="fig-btn" onClick=${() => setOn({})}>${ar ? 'فضّي' : 'Empty'}</button></div>
    </div></div></figure>`;
  }

  /* ── section 4: division for the whole part, multiplication for the fraction. The fraction is kept as a whole number of thousandths so nothing is rounded ── */
  const conv = (whole, frac, R, nd) => { const D = 10 ** frac.length, up = [], dn = []; let w = whole, f = +frac;
    while (w > 0) { up.push([w, Math.floor(w / R), w % R]); w = Math.floor(w / R); }
    const dec = x => '.' + String(x).padStart(frac.length, '0');
    for (let i = 0; i < nd && f > 0; i++) { const p = f * R; dn.push([dec(f), Math.floor(p / D), dec(p % D)]); f = p % D; }
    return { up, dn, R, out: up.map(x => DG[x[2]]).reverse().join('') + '.' + dn.map(x => DG[x[1]]).join(''), more: f > 0 }; };
  const BELT = [{ t: '745.853 → 8', n: '745.853', c: conv(745, '853', 8, 4) }, { t: '50.75 → 2', n: '50.75', c: conv(50, '75', 2, 5) }, { t: '42.74 → 2', n: '42.74', c: conv(42, '74', 2, 5) }, { t: '745.853 → 16', n: '745.853', c: conv(745, '853', 16, 3) }];
  function BeltIn({ d, ar }) {
    const { up, dn, R, out, more } = d.c, nm = v => v > 9 ? `${v} = ${DG[v]}` : String(v);
    const steps = up.map((x, j) => ({ en: `${x[0]} ÷ ${R} = ${x[1]}, remainder <b>${nm(x[2])}</b>${j === up.length - 1 ? '. The result is 0: stop.' : '.'}`, ar: `الباقي من قسمة ${x[0]} على ${R} هو ${L('<b>' + nm(x[2]) + '</b>')}${j === up.length - 1 ? '، والناتج 0 فنقف.' : '.'}` }))
      .concat(dn.map(x => ({ en: `0${x[0]} × ${R} = ${x[1]}${x[2]}: take the whole part <b>${nm(x[1])}</b>, keep the rest.`, ar: `نضرب في ${R} وناخد الجزء الصحيح ${L('<b>' + nm(x[1]) + '</b>')}، والباقي نكمل بيه.` })))
      .concat([{ en: `Remainders upward, whole parts downward: <b>${out}</b> in base ${R}${more ? ' (the fraction goes on)' : ''}.`, ar: `البواقي من تحت لفوق والصحيح من فوق لتحت: ${L('<b>' + out + '</b>')}${more ? ' والكسر لسه مكمل.' : '.'}` }]);
    const [i, ctl] = useSteps(steps.length, 1700), end = i === steps.length - 1, h = Math.max(up.length, dn.length) * 23;
    return html`<div className="fig-stage"><div className="lov2-w" dir="ltr"><div className="lov2-two">
        <div><p className="lov2-hd">÷ ${R} : read ↑</p><div style=${{ height: h + 'px' }}>${up.map((x, j) => html`<div key=${j} className=${'lov2-ln' + (i >= j ? ' lov2-on' : '') + (i === j || end ? ' lov2-now' : '')}>${x[0]}÷${R}=${x[1]}<i></i><b>${DG[x[2]]}</b></div>`)}</div></div>
        <div><p className="lov2-hd">× ${R} : read ↓</p><div style=${{ height: h + 'px' }}>${dn.map((x, j) => { const s = up.length + j; return html`<div key=${j} className=${'lov2-ln' + (i >= s ? ' lov2-on' : '') + (i === s || end ? ' lov2-now' : '')}>${x[0]}×${R}=<b>${DG[x[1]]}</b>${x[2]}</div>`; })}</div></div></div>
      <p className="lov2-out" style=${{ visibility: end ? 'visible' : 'hidden' }}>(${d.n})<sub>10</sub> = (${out})<sub>${R}</sub></p>
    </div></div><${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} />`;
  }

  /* ── section 5: cut the bits in groups. From the point (right) or from the outer ends (wrong), and compare the values ── */
  const CUT = [['1011011.01101', '1011011.01101'], ['111101110', '(756)<sub>8</sub>'], ['0.011010101', '0.011010101'], ['101100111001010100001', 'Exam: 21 bits']];
  const cutBits = (s, n, wrong) => { const [w, f = ''] = s.split('.'), W = [], F = [], fill = (g, atLeft) => { const z = '0'.repeat(n - g.length); return { z, g, atLeft, d: DG[parseInt(atLeft ? z + g : g + z, 2)] }; };
    if (!wrong) { for (let e = w.length; e > 0; e -= n) W.unshift(fill(w.slice(Math.max(0, e - n), e), true)); for (let b = 0; b < f.length; b += n) F.push(fill(f.slice(b, b + n), false)); }
    else { for (let b = 0; b < w.length; b += n) W.push(fill(w.slice(b, b + n), false)); for (let e = f.length; e > 0; e -= n) F.unshift(fill(f.slice(Math.max(0, e - n), e), true)); }
    return { W, F }; };
  const val = (ds, fs, R) => ds.reduce((s, c) => s * R + DG.indexOf(c), 0) + fs.reduce((s, c, j) => s + DG.indexOf(c) / R ** (j + 1), 0);
  function Cut({ ar }) {
    const [k, setK] = useState(0), [n, setN] = useState(3), [wrong, setWrong] = useState(false);
    const s = CUT[k][0], { W, F } = cutBits(s, n, wrong), R = 2 ** n, digs = W.map(x => x.d), fd = F.map(x => x.d), v = val(digs, fd, R), [w, f = ''] = s.split('.'), real = val([...w], [...f], 2), ok = v === real;
    const G = (x, j) => html`<div key=${j} className=${ok ? '' : 'lov2-bad'}>${x.atLeft && x.z && html`<u>${x.z}</u>`}${x.g}${!x.atLeft && x.z && html`<u>${x.z}</u>`}<b>${x.d}</b></div>`;
    const out = digs.join('') + (fd.length ? '.' + fd.join('') : '');
    return html`<figure className="fig"><div className="fig-stage"><div className="lov2-w" dir="ltr">
      <${Chips} items=${CUT.slice(0, 2).map(x => x[1])} on=${k} pick=${setK} /><${Chips} items=${CUT.slice(2).map(x => x[1])} on=${k - 2} pick=${j => setK(j + 2)} />
      <${Chips} label="Group size" items=${ar ? ['ثلاثات: octal', 'أربعات: hex'] : ['3 bits: octal', '4 bits: hex']} on=${n - 3} pick=${j => setN(j + 3)} />
      <${Chips} label="Where the cut starts" items=${ar ? ['من عند العلامة', 'من الأطراف'] : ['Start at the point', 'Start at the ends']} on=${wrong ? 1 : 0} pick=${j => setWrong(j === 1)} />
      <div className="lov2-gr" style=${{ marginTop: '10px' }}>${W.map(G)}${F.length > 0 && html`<span key="pt">.</span>`}${F.map((x, j) => G(x, 'f' + j))}</div>
      <p className="lov2-out">(${out})<sub>${R}</sub> = ${v}</p>
      <${Msg} ar=${ar} en=${ok ? (wrong ? 'Same value here: no group needed extra zeros on the wrong side. Do not count on that luck.' : `Correct: the bits are worth ${real} too. Red zeros only fill a group.`) : `Wrong: the bits are worth ${real}. The added zeros moved the digits.`}
        a=${ok ? (wrong ? 'نفس القيمة هنا بالحظ، لأن التقسيم طلع مظبوط من غير أصفار في مكان غلط.' : `صح: الـ bits قيمتها ${L(real)} برضه. والأصفار الحمرا بتكمل المجموعة بس.`) : `غلط: الـ bits قيمتها ${L(real)}. الأصفار الزيادة زحلقت الأرقام.`} />
    </div></div></figure>`;
  }

  /* ── sections 6 and 7: one column at a time. mode 1 adds with carries, mode −1 subtracts with borrows ── */
  const work = (A, B, sub) => { const n = Math.max(A.length, B.length), a = A.padStart(n, '0'), b = B.padStart(n, '0'), c = Array(n + 1).fill(0), r = Array(n).fill(0), tot = [];
    for (let j = n - 1; j >= 0; j--) { const x = +a[j], y = +b[j], q = c[j + 1], s = sub ? x - y - q : x + y + q; r[j] = Math.abs(s) % 2; c[j] = sub ? (s < 0 ? 1 : 0) : s >> 1; tot[j] = s; }
    return { n, a, b, c, r, tot, va: parseInt(a, 2), vb: parseInt(b, 2) }; };
  const COLS = [{ t: '1011 + 0111', A: '1011', B: '0111' }, { t: '1111 + 0001', A: '1111', B: '0001' }, { t: '10101 − 00111', A: '10101', B: '00111', sub: true }, { t: '10000 − 00001', A: '10000', B: '00001', sub: true }];
  function ColIn({ d, ar }) {
    const w = work(d.A, d.B, d.sub), { n } = w, op = d.sub ? '−' : '+', steps = [];
    for (let j = n - 1; j >= 0; j--) { const x = +w.a[j], y = +w.b[j], q = w.c[j + 1], e = `${x} ${op} ${y}${q ? ` ${op} 1` : ''}`;
      steps.push(d.sub ? (w.c[j] ? { en: `${e} is too small. Borrow: the column gets 2 more, ${2 + x} − ${y + q} = <b>${w.r[j]}</b>, and the next column owes 1.`, ar: `العملية ${L(e)} مش هتنفع، فنستلف 2: الناتج <b>${w.r[j]}</b> والعمود اللي بعده عليه 1.` } : { en: `${e} = <b>${w.r[j]}</b>. No borrow.`, ar: `الناتج ${L(e + ' = <b>' + w.r[j] + '</b>')} من غير استلاف.` })
        : { en: `${e} = ${w.tot[j]}, in binary ${bin(w.tot[j], 2)}: write <b>${w.r[j]}</b>, carry <b>${w.c[j]}</b>.`, ar: `المجموع ${L(e + ' = ' + bin(w.tot[j], 2))}: اكتب <b>${w.r[j]}</b> وشيل <b>${w.c[j]}</b>.` }); }
    const vr = d.sub ? w.va - w.vb : w.va + w.vb, out = (w.c[0] && !d.sub ? '1' : '') + w.r.join('');
    steps.push({ en: `${d.sub ? 'Result' : w.c[0] ? 'The last carry comes down. Result' : 'Result'} <b>${out}</b>. Check: ${w.va} ${op} ${w.vb} = ${vr}.`, ar: `الناتج ${L('<b>' + out + '</b>')}. والتأكد بالعشري: ${L(`${w.va} ${op} ${w.vb} = ${vr}`)}` });
    const [i, ctl] = useSteps(steps.length, 2100), end = i === n, cur = n - 1 - i, C = (t, cls, key) => html`<div key=${key} className=${'lov2-c ' + (cls || '')}>${t}</div>`;
    const cs = j => (j === cur ? ' lov2-now' : '');
    return html`<div className="fig-stage"><div className="lov2-w" dir="ltr"><div className="lov2-g" style=${{ gridTemplateColumns: `56px repeat(${n + 1}, 31px)` }}>
        <span className="lov2-l">${d.sub ? 'borrow' : 'carry'}</span>${w.c.map((c, j) => C(c || '', 'lov2-red' + (j < n && n - 1 - j <= i && c ? '' : ' lov2-off'), 'c' + j)).slice(0, n + 1)}
        <span className="lov2-l">${w.va}</span>${C('', '', 'a')}${[...w.a].map((x, j) => C(x, 'lov2-bx' + cs(j), 'a' + j))}
        <span className="lov2-l">${op} ${w.vb}</span>${C('', '', 'b')}${[...w.b].map((x, j) => C(x, 'lov2-bx' + cs(j), 'b' + j))}
        <div className="lov2-rule"></div>
        <span className="lov2-l">${d.sub ? 'difference' : 'sum'}</span>${C('1', !d.sub && w.c[0] && end ? 'lov2-ok' : 'lov2-off', 'r')}${w.r.map((x, j) => C(x, (n - 1 - j <= i ? 'lov2-ok' : 'lov2-off') + cs(j), 'r' + j))}</div>
      <p className="lov2-sum" style=${{ visibility: end ? 'visible' : 'hidden' }}>${w.va} ${op} ${w.vb} = ${vr}</p>
    </div></div><${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} />`;
  }

  /* ── section 9: 16 codes of 4 bits on a ring, read in four ways ── */
  const neg = v => String(v).replace('-', '−');
  const READ = [{ t: 'Unsigned', f: v => String(v) }, { t: 'Sign-mag.', f: v => v < 8 ? '+' + v : '−' + (v - 8) }, { t: '1\'s comp.', f: v => v < 8 ? '+' + v : '−' + (15 - v) }, { t: '2\'s comp.', f: v => v < 8 ? '+' + v : '−' + (16 - v) }];
  function Ring({ ar }) {
    const [r, setR] = useState(3), [v, setV] = useState(6), rd = READ[r], one = 15 - v, two = (16 - v) % 16;
    const P = (j, q) => { const a = (j / 16 * 360 - 90) * Math.PI / 180; return [150 + q * 1.12 * Math.cos(a), 125 + q * Math.sin(a)]; };
    const nx = (v + 1) % 16, say = [`${rd.f(v)}`, rd.f(nx)];
    const jump = [v === 15, v === 7 || v === 15, v === 7, v === 7][r], back = r === 1 && v > 7 && v < 15;
    return html`<figure className="fig"><div className="fig-stage"><div className="lov2-w" dir="ltr">
      <${Chips} label="How to read the bits" items=${READ.map(x => x.t)} on=${r} pick=${setR} />
      <svg viewBox="0 0 300 250" role="img" aria-label=${`${bin(v, 4)} is ${rd.f(v)}`}>
        ${r > 0 && html`<path d=${`M150 4V246`} stroke="var(--line)" strokeWidth="1.5" strokeDasharray="5 5" />`}
        ${Array.from({ length: 16 }, (_, j) => { const [x, y] = P(j, 111), [x2, y2] = P(j, 74), on = j === v, ng = r > 0 && j > 7; return html`<g key=${j} style=${{ cursor: 'pointer' }} onClick=${() => setV(j)}><rect x=${x - 21} y=${y - 11} width="42" height="21" rx="6" fill=${on ? 'var(--los)' : 'var(--paper)'} stroke=${ng ? 'var(--pen)' : 'var(--lok)'} strokeWidth="1.5" /><text x=${x} y=${y + 5} textAnchor="middle" style=${{ font: '700 14.5px var(--mono)', fill: on ? '#fff' : 'var(--ink)' }}>${bin(j, 4)}</text><text x=${x2} y=${y2 + 5} textAnchor="middle" style=${{ fontWeight: on ? 800 : 500, fill: ng ? 'var(--pen)' : 'var(--ink)' }}>${rd.f(j)}</text></g>`; })}
        <text x="150" y="121" textAnchor="middle" style=${{ font: '700 22px var(--mono)' }}>${bin(v, 4)}</text><text x="150" y="147" textAnchor="middle" style=${{ font: '800 23px var(--body)', fill: 'var(--lok)' }}>${rd.f(v)}</text></svg>
      <${Msg} ar=${ar} en=${jump ? `One more step goes from ${say[0]} to ${say[1]}: the end of the range.` : back ? `Adding 1 to the bits goes from ${say[0]} to ${say[1]}: backwards! That is why this form is least used.` : r === 3 ? `The 2's complement of ${bin(v, 4)}: invert ${bin(one, 4)}, add 1 = ${bin(two, 4)} (${rd.f(two)}).` : r === 2 ? `The 1's complement of ${bin(v, 4)} is ${bin(one, 4)} (${rd.f(one)}).` : `One more step: ${bin(nx, 4)} = ${say[1]}.`}
        a=${jump ? `خطوة كمان وننط من ${L(say[0])} لـ ${L(say[1])}: ده آخر المدى.` : back ? `لما نزود 1 على الـ bits نروح من ${L(say[0])} لـ ${L(say[1])}، يعني بالعكس!` : r === 3 ? `الـ 2's complement لـ ${L(bin(v, 4))}: اقلب ${L(bin(one, 4))} وزود 1 يبقى ${L(bin(two, 4))}.` : r === 2 ? `الـ 1's complement لـ ${L(bin(v, 4))} هو ${L(bin(one, 4))}.` : `الخطوة الجاية ${L(bin(nx, 4) + ' = ' + say[1])}.`} />
      <div className="lov2-go"><button className="fig-btn" aria-label="Previous step" onClick=${() => setV((v + 15) % 16)}>− 1</button><button className="fig-btn" aria-label="Next step" onClick=${() => setV(nx)}>+ 1</button><button className="fig-btn solid" onClick=${() => setV(r === 2 ? one : r === 1 ? v ^ 8 : two)}>${ar ? 'اعكس الإشارة' : 'Change the sign'}</button></div>
    </div></div></figure>`;
  }

  /* ── section 10: signed addition in 8 bits, as it is written on the exam paper ── */
  const SG = [[26, -13], [29, -36], [18, -19], [-46, 25], [-92, 35], [100, 50]].map(([a, b]) => ({ a, b, t: b < 0 ? `${a} − ${-b}` : `${neg(a)} + ${b}` }));
  function SubIn({ d, ar }) {
    const { a, b } = d, B8 = v => bin(((v % 256) + 256) % 256, 8), nv = a < 0 ? a : b < 0 ? b : null, mag = nv === null ? null : B8(-nv), inv = mag && B8(255 + nv), tot = parseInt(B8(a), 2) + parseInt(B8(b), 2), cy = tot > 255, res = B8(tot), sgn = +res[0], rv = sgn ? parseInt(res, 2) - 256 : parseInt(res, 2), ovf = rv !== a + b;
    const rows = [], steps = [], sh = x => (x < 0 ? '−' : '+') + Math.abs(x);
    if (nv !== null) {
      const pos = a < 0 ? b : a;
      rows.push(['+' + -nv, mag, 0]); steps.push({ en: `Write ${-nv} in 8 bits: <b>${mag}</b>. (Leave ${pos} for later, it is positive.)`, ar: `اكتب ${-nv} في 8 bits: ${L('<b>' + mag + '</b>')}. والـ ${pos} موجبة فمش هتتغير.` });
      rows.push(['1\'s', inv, 1]); steps.push({ en: `Only ${neg(nv)} is negative, so invert it: ${inv}.`, ar: `السالب بس هو اللي نقلبه: ${L(inv)}` });
      rows.push([sh(nv), B8(nv), 2]); steps.push({ en: `Add 1: ${neg(nv)} = <b>${B8(nv)}</b>.`, ar: `زود 1، يبقى ${L(neg(nv) + ' = <b>' + B8(nv) + '</b>')}` });
      rows.push([sh(pos), B8(pos), 3]); steps.push({ en: `Write the positive number ${pos} as it is: ${B8(pos)}.`, ar: `الموجب ${pos} يتكتب زي ما هو: ${L(B8(pos))}` });
    } else { rows.push([sh(a), B8(a), 0]); steps.push({ en: `${a} = ${B8(a)}. Positive: no complement.`, ar: `الأول ${L(a + ' = ' + B8(a))} موجب، من غير complement.` }); rows.push([sh(b), B8(b), 1]); steps.push({ en: `${b} = ${B8(b)}. Positive too.`, ar: `التاني ${L(b + ' = ' + B8(b))} موجب برضه.` }); }
    const s0 = steps.length; steps.push({ en: `Add the two. ${cy ? 'A 9th bit comes out: <b>discard it</b>.' : 'No carry comes out of the 8th bit.'}`, ar: `اجمع الاتنين. ${cy ? 'طلع bit تاسع: <b>ارميه</b>.' : 'مفيش carry طالع من آخر bit.'}` });
    if (ovf) steps.push({ en: `Sign bit 1: it reads ${neg(rv)}! Two positives gave a negative: <b>overflow</b>, ${a + b} is above +127.`, ar: `الناتج بيتقرا ${L(neg(rv))}! موجبين طلعوا سالب، يعني <b>overflow</b> لأن ${a + b} أكبر من 127.` });
    else steps.push(sgn ? { en: `Sign bit 1: negative. Its 2's complement is ${B8(-rv)} = ${-rv}, so the result is <b>${neg(rv)}</b>.`, ar: `الإشارة 1 يعني سالب. الـ complement بتاعه ${L(B8(-rv) + ' = ' + -rv)}، يبقى الناتج ${L('<b>' + neg(rv) + '</b>')}` } : { en: `Sign bit 0: positive. Read it: <b>+${rv}</b>.`, ar: `الإشارة 0 يعني موجب، فاقراه عادي: ${L('<b>+' + rv + '</b>')}` });
    const [i, ctl] = useSteps(steps.length, 2300), last = i > s0;
    const row = (l, bits, on, now, cls, ninth, k) => html`<${React.Fragment} key=${k}><span className="lov2-l" style=${{ opacity: on ? 1 : 0 }}>${l}</span><div className=${'lov2-c' + (ninth ? ' lov2-red' + (last ? ' lov2-cut' : '') : ' lov2-off')}>${ninth || ''}</div>${[...bits].map((x, j) => html`<div key=${j} className=${'lov2-c lov2-bx' + (now ? ' lov2-now' : '') + (cls || '') + (on ? '' : ' lov2-off')} style=${j === 0 && on ? { borderColor: 'var(--pen)' } : {}}>${x}</div>`)}</${React.Fragment}>`;
    return html`<div className="fig-stage"><div className="lov2-w" dir="ltr"><div className="lov2-g" style=${{ gridTemplateColumns: '38px repeat(9, 21px)' }}>
        ${rows.map((r, j) => row(r[0], r[1], i >= r[2], i === r[2], '', '', j))}<div className="lov2-rule"></div>
        ${row(i > s0 ? (ovf ? '?' : neg(rv > 0 ? '+' + rv : rv)) : 'sum', res, i >= s0, i === s0, last ? (ovf ? ' lov2-red' : ' lov2-ok') : '', cy && i >= s0 ? '1' : '', 's')}
        ${sgn && !ovf ? row('size', B8(-rv), last, false, '', '', 'z') : null}</div>
      <p className="lov2-sum" style=${{ visibility: last ? 'visible' : 'hidden' }}>${d.t} = ${neg(a + b)}${ovf ? ` ≠ ${neg(rv)}` : ''}</p>
    </div></div><${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} />`;
  }

  /* ── section 12: BCD addition ── */
  const BC = [[65, 58], [113, 101], [29, 18], [47, 35], [276, 58]].map(([a, b]) => ({ a, b, t: a + ' + ' + b }));
  const bcd = (a, b) => { const n = Math.max(String(a).length, String(b).length), A = String(a).padStart(n, '0'), B = String(b).padStart(n, '0'), g = []; let c = 0; for (let j = n - 1; j >= 0; j--) { const raw = +A[j] + +B[j] + c, fix = raw > 9; g[j] = { x: +A[j], y: +B[j], c, raw, fix, d: raw % 10, out: fix ? 1 : 0 }; c = fix ? 1 : 0; } return { n, g, c }; };
  const SEG = { 0: 'abcdef', 1: 'bc', 2: 'abged', 3: 'abgcd', 4: 'fgbc', 5: 'afgcd', 6: 'afgedc', 7: 'abc', 8: 'abcdefg', 9: 'abcfgd' };
  const SGP = { a: 'M5 3h12', b: 'M19 5v11', c: 'M19 20v11', d: 'M5 33h12', e: 'M3 20v11', f: 'M3 5v11', g: 'M5 18h12' };
  const Seg = ({ d }) => html`<svg viewBox="0 0 22 36" style=${{ width: '20px', height: '33px', margin: '0 3px', display: 'inline-block' }} aria-hidden="true">${Object.keys(SGP).map(k => html`<path key=${k} d=${SGP[k]} stroke=${d !== null && SEG[d].includes(k) ? 'var(--pen)' : 'var(--line)'} strokeWidth="3.4" strokeLinecap="round" />`)}</svg>`;
  const PLACE = [['units', 'الآحاد'], ['tens', 'العشرات'], ['hundreds', 'المئات']];
  function BcdIn({ d, ar }) {
    const r = bcd(d.a, d.b), { n, g } = r, steps = [], at = [];
    for (let j = n - 1; j >= 0; j--) { const x = g[j], [pe, pa] = PLACE[n - 1 - j], five = x.raw > 15, e = `${bin(x.x, 4)} + ${bin(x.y, 4)}${x.c ? ' + 1' : ''}`, rs = five ? '1 ' + bin(x.raw - 16, 4) : bin(x.raw, 4);
      at.push([j, 0]); steps.push({ en: `${pe[0].toUpperCase() + pe.slice(1)}: ${e} = ${rs} (${x.raw}). ${x.fix ? (five ? '<b>A carry came out</b>: correct it.' : '<b>Greater than 9</b>: correct it.') : '9 or less, no carry: it is right.'}`, ar: `في ${pa}: المجموع ${L(rs + ' = ' + x.raw)}. ${x.fix ? (five ? 'طلع carry، يبقى لازم تصحيح.' : 'أكبر من 9، يبقى لازم تصحيح.') : 'مظبوط من غير تصحيح.'}` });
      if (x.fix) { at.push([j, 1]); steps.push({ en: `Add 0110: write <b>${bin(x.d, 4)}</b> and carry 1 to the next group.`, ar: `زود ${L('0110')}: اكتب ${L('<b>' + bin(x.d, 4) + '</b>')} وشيل 1 للمجموعة اللي بعدها.` }); } }
    const digs = (r.c ? [1] : []).concat(g.map(x => x.d)), out = (r.c ? '0001 ' : '') + g.map(x => bin(x.d, 4)).join(' ');
    at.push([-1, 0]); steps.push({ en: `${r.c ? 'The last carry becomes a new digit 0001. ' : ''}Result <b>${out}</b> = ${digs.join('')}.`, ar: `${r.c ? 'آخر carry بيبقى خانة جديدة. ' : ''}الناتج ${L('<b>' + out + '</b>')} يعني ${digs.join('')}.` });
    const [i, ctl] = useSteps(steps.length, 2400), end = i === steps.length - 1, seen = (j, p) => at.findIndex(x => x[0] === j && x[1] === p) <= i, hasFix = g.some(x => x.fix), done = j => { const f = g[j].fix; return seen(j, f ? 1 : 0); };
    const cell = (t, on, cls, k) => html`<div key=${k} className=${'lov2-c ' + (cls || '') + (on ? '' : ' lov2-off')}>${t}</div>`, now = j => (at[i][0] === j ? ' lov2-now' : '');
    return html`<div className="fig-stage"><div className="lov2-w" dir="ltr"><div className="lov2-g" style=${{ gridTemplateColumns: `40px 42px repeat(${n}, 54px)` }}>
        <span className="lov2-l">carry</span><span></span>${g.map((x, j) => cell('1', x.c && done(j + 1), 'lov2-red', j))}
        <span className="lov2-l">${d.a}</span><span></span>${g.map((x, j) => cell(bin(x.x, 4), true, 'lov2-bx' + now(j), j))}
        <span className="lov2-l">+ ${d.b}</span><span></span>${g.map((x, j) => cell(bin(x.y, 4), true, 'lov2-bx' + now(j), j))}
        <div className="lov2-rule"></div>
        <span className="lov2-l">sum</span><span></span>${g.map((x, j) => cell(x.raw > 15 ? '1 ' + bin(x.raw - 16, 4) : bin(x.raw, 4), seen(j, 0), x.fix ? 'lov2-red' : '', j))}
        ${hasFix && html`<span className="lov2-l">+ 6</span><span></span>`}${hasFix && g.map((x, j) => cell('0110', x.fix && seen(j, 1), '', 'f' + j))}
        <span className="lov2-l">BCD</span>${cell('0001', r.c && end, 'lov2-ok')}${g.map((x, j) => cell(bin(x.d, 4), done(j), 'lov2-ok', j))}</div>
      <div style=${{ textAlign: 'center', marginTop: '8px', height: '34px' }}>${(r.c ? [1] : []).concat(g.map(x => x.d)).map((x, j) => { const q = j - (r.c ? 1 : 0); return html`<${Seg} key=${j} d=${(q < 0 ? end : done(q)) ? x : null} />`; })}</div>
    </div></div><${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} />`;
  }

  /* ── section 13: a parity bit crosses a noisy line. Tap received bits to change them ── */
  const PAR = ['1001', '1010', '111000', '0101'];
  function Parity({ ar }) {
    const [k, setK] = useState(0), [odd, setOdd] = useState(1), [fl, setFl] = useState([]), g = PAR[k], ones = s => [...s].filter(x => x === '1').length, p = (ones(g) + odd) % 2, sent = g + p;
    const got = [...sent].map((b, j) => fl.includes(j) ? String(1 - b) : b).join(''), c = ones(got), good = c % 2 === odd, nf = fl.length, kind = odd ? 'odd' : 'even', ka = odd ? 'فردي' : 'زوجي', re = c % 2 ? 'odd' : 'even', ra = c % 2 ? 'فردي' : 'زوجي';
    const en = `${c} ones: ${re}, but the system wants ${kind}. `, v = good ? (nf ? [`${c} ones: ${re}. The check passes, but ${nf} bits are wrong. <b>Not detected.</b>`, `عدد الوحايد ${c} يعني ${ra}، والفحص عدّى، مع إن فيه ${nf} bits غلط. <b>مكتشفش حاجة.</b>`] : [`${c} ones: ${re}. The check passes and nothing changed.`, `عدد الوحايد ${c} يعني ${ra}. الفحص عدّى ومفيش حاجة اتغيرت.`]) : [en + `<b>Error detected</b>, but which bit? Parity cannot say.`, `عدد الوحايد ${c} يعني ${ra} والمفروض ${ka}. <b>فيه خطأ</b>، بس في أنهي bit؟ الـ parity ميعرفش.`];
    return html`<figure className="fig"><div className="fig-stage"><div className="lov2-w" dir="ltr">
      <${Chips} label="Kind of parity" items=${ar ? ['نظام even', 'نظام odd'] : ['Even parity system', 'Odd parity system']} on=${odd} pick=${j => { setOdd(j); setFl([]); }} />
      <${Chips} label="Code group" items=${PAR} on=${k} pick=${j => { setK(j); setFl([]); }} />
      <p className="lov2-cap">${T(ar ? `المرسل: ${ones(g)} وحايد، فالـ parity bit هو <b>${p}</b>` : `Sender: ${ones(g)} ones, so the parity bit is <b>${p}</b>`)}</p>
      <div className="lov2-bt">${[...sent].map((b, j) => html`<span key=${j} className=${j === g.length ? 'lov2-p' : ''}>${b}</span>`)}</div>
      <p className="lov2-cap">${ar ? 'المستقبل: دوس على bit عشان تخربه' : 'Receiver: tap a bit to spoil it on the way'}</p>
      <div className="lov2-bt">${[...got].map((b, j) => html`<button key=${j} className=${fl.includes(j) ? 'lov2-fl' : ''} aria-label=${`Bit ${j + 1}: ${b}`} onClick=${() => setFl(fl.includes(j) ? fl.filter(x => x !== j) : fl.concat(j))}>${b}</button>`)}</div>
      <div className=${'lov2-vd' + (good && !nf ? '' : ' lov2-er') + (ar ? ' lov2-rtl' : '')} aria-live="polite">${T(ar ? v[1] : v[0])}</div>
      <div className="lov2-go"><button className="fig-btn" onClick=${() => setFl([])}>${ar ? 'ابعت من تاني' : 'Send again'}</button></div>
    </div></div></figure>`;
  }

  Object.assign(window.FIGS, { 'lo-scale': Scale, 'lo-belts': Tabbed(BELT, BeltIn), 'lo-cut': Cut, 'lo-columns': Tabbed(COLS, ColIn), 'lo-ring': Ring, 'lo-sub8': Tabbed(SG, SubIn), 'lo-bcdadd': Tabbed(BC, BcdIn), 'lo-parity': Parity });
})();

/* ── part L3 ── */
// Logic Design visuals, Lecture 3 (gates and circuits): the gate bench, the seat belt alarm with its 30 s timer, the intrusion alarm that latches, a waveform drawn interval by interval,
// NAND as NOT, AND and OR, from a circuit to its table, the wind turbine with real readings, and the programmable AND array.
// Every output is computed by the kit (figs-0.js, window.LOKIT) from the gates; the circuits and their numbers are the lecture's.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar } = window.FIGKIT, L = window.LOKIT; if (!L) return;
  const { Circuit, Timing, TruthTable, Switches, Svg, Wire, Lamp, Body } = L;
  const CSS = `
.lov3-ch{ display:grid; gap:6px; margin:0 0 10px; direction:ltr; }
.lov3-ch button{ min-width:0; min-height:36px; padding:3px 2px; font:700 .86rem/1.1 var(--body); border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.lov3-ch button[aria-pressed="true"]{ background:var(--fig-s, var(--s-logic)); border-color:transparent; color:#fff; }
.lov3-side{ display:grid; grid-template-columns:minmax(0,1fr) auto; gap:8px; align-items:center; direction:ltr; }
.lov3-eq{ margin:8px 0 0; text-align:center; font:600 1rem/1.4 var(--mono); color:var(--ink); direction:ltr; }
.lov3-rg{ display:grid; grid-template-columns:92px minmax(0,1fr) 82px; gap:8px; align-items:center; font:600 .84rem/1.2 var(--body); color:var(--ink); direction:ltr; min-height:32px; }
.lov3-rg input{ width:100%; margin:0; min-height:28px; accent-color:var(--fig-s, var(--s-logic)); } .lov3-rg b{ text-align:right; }
.lov3-gap{ height:10px; }
.lov3-wall{ stroke:var(--ink); stroke-width:4; fill:none; } .lov3-open{ stroke:var(--ok); stroke-width:5; fill:none; stroke-linecap:round; } .lov3-shut{ stroke:var(--graphite); stroke-width:5; fill:none; }
.lov3-room{ fill:var(--paper); stroke:none; }
`;
  if (!document.getElementById('lov3-css')) { const s = document.createElement('style'); s.id = 'lov3-css'; s.textContent = CSS; document.head.appendChild(s); }
  const Chips = ({ items, on, pick, cols }) => html`<div className="lov3-ch" style=${{ gridTemplateColumns: `repeat(${cols || items.length}, minmax(0,1fr))` }}>${items.map((s, j) => html`<button key=${s} aria-pressed=${String(on === j)} onClick=${() => pick(j)}>${s}</button>`)}</div>`;
  const Frame = ({ children, en, a, ar, bar }) => html`<figure className="fig"><div className="fig-stage">${children}</div><${Cap} en=${en} ar=${a} showAr=${ar} />${bar}</figure>`;
  const B = s => `<bdi dir="ltr">${s}</bdi>`;

  /* ── section 7: one bench, seven gates ── */
  const GT = [
    ['AND', 'A.B', 'HIGH <b>only when all</b> the inputs are HIGH.', 'بيطلع HIGH <b>بس لما كل</b> المدخلات تبقى HIGH.'],
    ['OR', 'A + B', 'HIGH when <b>any</b> input is HIGH. LOW only when all are LOW.', 'بيطلع HIGH لو <b>أي</b> مدخل HIGH. و LOW بس لما كلهم LOW.'],
    ['NOT', "A'", 'One input. The output is always the <b>opposite</b> level.', 'مدخل واحد، والخرج دايمًا <b>العكس</b>.'],
    ['NAND', "(A.B)'", 'LOW <b>only when all</b> the inputs are HIGH: an AND with a bubble.', 'بيطلع LOW <b>بس لما كل</b> المدخلات HIGH: يعني AND وعليها bubble.'],
    ['NOR', "(A + B)'", 'HIGH <b>only when all</b> the inputs are LOW: an OR with a bubble.', 'بيطلع HIGH <b>بس لما كل</b> المدخلات LOW: يعني OR وعليها bubble.'],
    ['XOR', 'A ⊕ B', 'HIGH only when the two inputs are at <b>opposite</b> levels.', 'بيطلع HIGH بس لما المدخلين <b>عكس بعض</b>.'],
    ['XNOR', "(A ⊕ B)'", 'HIGH only when the two inputs are the <b>same</b>.', 'بيطلع HIGH بس لما المدخلين <b>زي بعض</b>.']
  ];
  function Gates({ ar }) {
    const [g, setG] = useState(0), [e, setE] = useState({ A: 1, B: 0 }), [type, f, en, a] = GT[g], one = type === 'NOT', v = one ? ['A'] : ['A', 'B'], flip = n => setE({ ...e, [n]: 1 - e[n] }), k = one ? e.A : e.A * 2 + e.B, z = L.parse(f).ev(e);
    return html`<${Frame} ar=${ar} en=${`<b>${type}.</b> ${en} Now: Z = ${z}.`} a=${`بوابة الـ <b>${type}</b>. ${a} دلوقتي ${B('Z = ' + z)}.`}>
      <${Chips} items=${GT.map(x => x[0])} on=${g} pick=${setG} cols=${4} />
      <div className="lov3-side"><${Circuit} w=${198} h=${112} max=${270} label=${type + ' gate with live inputs'} env=${one ? { A: e.A } : e} onInput=${flip}
        inputs=${one ? { A: [30, 45] } : { A: [30, 24], B: [30, 66] }} gates=${[{ id: 'Z', type, x: 82, y: one ? 28 : 24, h: one ? 34 : 42, w: one ? 36 : 52, in: v.map(n => [n, 62]) }]} outs=${['Z']}><text x="100" y="104" textAnchor="middle" className="lok-hk">Z = ${f}</text></${Circuit}>
        <${TruthTable} vars=${v} cols=${[{ h: 'Z', f }]} cur=${k} onRow=${r => setE(one ? { ...e, A: r } : { A: r >> 1, B: r & 1 })} /></div>
    </${Frame}>`;
  }

  /* ── section 2: the seat belt alarm. C is the 30 s timer that starts with the ignition ── */
  function Belt({ ar }) {
    const [on, setOn] = useState(1), [un, setUn] = useState(1), [t, setT] = useState(12), C = on && t <= 30 ? 1 : 0, env = { A: on, B: un, C }, x = L.GATE.AND([on, un, C]);
    const why = x ? ['All three conditions exist: <b>the alarm sounds</b>.', 'التلات شروط متحققين: <b>الإنذار شغال</b>.'] : !on ? ['Ignition off: A = 0, and the timer has not started.', `العربية مطفية: ${B('A = 0')} والـ timer لسه مبدأش.`] : !un ? ['The belt is buckled: B = 0, so the output is LOW.', `الحزام مربوط: ${B('B = 0')} فالخرج LOW.`] : ['The 30 s are over: C = 0, so the alarm stops.', `الـ ${B('30 s')} خلصت: ${B('C = 0')} فالإنذار سكت.`];
    return html`<${Frame} ar=${ar} en=${why[0]} a=${why[1]}>
      <${Circuit} w=${300} h=${112} label="Seat belt alarm: a 3-input AND gate" env=${env} inputs=${{ A: [112, 20], B: [112, 54], C: [112, 88] }} gates=${[{ id: 'X', type: 'AND', x: 160, y: 27, w: 60, h: 54, in: ['A', 'B', 'C'] }]}>
        <text x="4" y="25" className="lok-sm">Ignition</text><text x="4" y="59" className="lok-sm">Unbuckled</text><text x="4" y="93" className="lok-sm">Timer</text>
        <${Wire} pts=${[[220, 54], [252, 54]]} v=${x} /><${Lamp} x=${266} y=${54} v=${x} label="alarm" /></${Circuit}>
      <${Switches} items=${[['A', on, on ? 'Ignition on' : 'Ignition off'], ['B', un, un ? 'Belt unbuckled' : 'Belt buckled']]} set=${n => { if (n === 'A') { setOn(1 - on); setT(0); } else setUn(1 - un); }} />
      <div className="lov3-gap"></div><label className="lov3-rg"><span>After start</span><input type="range" min="0" max="45" step="1" value=${on ? t : 0} disabled=${!on} onInput=${e => setT(+e.target.value)} onChange=${() => {}} aria-label="Seconds after the ignition is turned on" /><b>${on ? t + ' s' : 'off'}</b></label>
    </${Frame}>`;
  }

  /* ── section 3: the intrusion alarm. The alarm latches: closing the window again does not stop it ── */
  function Alarm({ ar }) {
    const [e, setE] = useState({ A: 0, B: 0, C: 0 }), [latch, setLatch] = useState(false), x = L.GATE.OR([e.A, e.B, e.C]);
    const flip = n => { const q = { ...e, [n]: 1 - e[n] }; setE(q); if (q.A || q.B || q.C) setLatch(true); };
    const tap = (n, label) => ({ onClick: () => flip(n), onKeyDown: q => { if (q.key === 'Enter' || q.key === ' ') { q.preventDefault(); flip(n); } }, role: 'button', tabIndex: 0, 'aria-label': label + (e[n] ? ' open' : ' closed'), 'aria-pressed': String(!!e[n]), className: 'lok-tap' });
    const cap = x ? ['One opening is enough: a HIGH on any input makes the output HIGH and <b>activates the alarm</b>.', 'فتحة واحدة كفاية: أي HIGH على أي مدخل بيخلي الخرج HIGH <b>ويشغّل الإنذار</b>.'] : latch ? ['Everything is closed again and the gate gives 0, but the alarm circuit is <b>latched</b>: it keeps ringing until it is reset.', 'كله اتقفل تاني والـ gate طلعت 0، بس دايرة الإنذار <b>latched</b>: يعني فضلت شغالة لحد ما نعمل reset.'] : ['All secured: three LOWs, so the OR output is LOW. <b>Tap a window or the door.</b>', 'كله مقفول: 3 مدخلات LOW فالخرج LOW. <b>دوس على شباك أو على الباب.</b>'];
    return html`<${Frame} ar=${ar} en=${cap[0]} a=${cap[1]}>
      <${Svg} w=${304} h=${172} label="A room with two windows and a door, each with a magnetic switch, connected to an OR gate">
        <rect x="8" y="26" width="118" height="136" className="lov3-room" /><path className="lov3-wall" d="M22 26H8V162H58M92 162H126V112M126 72V26H112M60 26H74" />
        <g ...${tap('A', 'Window 1')}><rect x="20" y="4" width="42" height="44" className="lok-hit" /><path d=${e.A ? 'M22 26L40 4' : 'M22 26H60'} className=${e.A ? 'lov3-open' : 'lov3-shut'} /><text x="41" y="46" textAnchor="middle" className="lok-sm">Win 1</text></g>
        <g ...${tap('B', 'Window 2')}><rect x="72" y="4" width="42" height="44" className="lok-hit" /><path d=${e.B ? 'M74 26L92 4' : 'M74 26H112'} className=${e.B ? 'lov3-open' : 'lov3-shut'} /><text x="93" y="46" textAnchor="middle" className="lok-sm">Win 2</text></g>
        <g ...${tap('C', 'Door')}><rect x="52" y="124" width="46" height="44" className="lok-hit" /><path d=${e.C ? 'M58 162L74 132' : 'M58 162H92'} className=${e.C ? 'lov3-open' : 'lov3-shut'} /><text x="46" y="148" textAnchor="middle" className="lok-sm">Door</text></g>
        ${[['A', 74, 78], ['B', 92, 92], ['C', 110, 106]].map(([n, y]) => html`<g key=${n}><${Wire} pts=${[[126, y], [L.gatePins({ type: 'OR', x: 172, y: 65, w: 60, h: 54, n: 3 }).ins[n === 'A' ? 0 : n === 'B' ? 1 : 2][0], y]]} v=${e[n]} /><text x="146" y=${y - 4} textAnchor="middle" className=${e[n] ? 'lok-t1' : 'lok-t0'}>${e[n]}</text></g>`)}
        <path d="M126 72V112" className="lov3-wall" /><${Body} type="OR" x=${172} y=${65} w=${60} h=${54} n=${3} v=${x} /><${Wire} pts=${[[232, 92], [256, 92]]} v=${x} /><${Lamp} x=${272} y=${92} v=${latch ? 1 : 0} r=${12} label="alarm" /><text x="242" y="84" textAnchor="middle" className=${x ? 'lok-t1' : 'lok-t0'}>${x}</text>
      </${Svg}>
      <div className="lok-sws"><button type="button" onClick=${() => { if (!x) setLatch(false); }} disabled=${!latch || !!x} style=${{ opacity: !latch || x ? .5 : 1 }}>Reset the alarm</button></div>
    </${Frame}>`;
  }

  /* ── section 7: a waveform drawn one interval at a time (the slide's XOR/XNOR inputs) ── */
  const WA = [1, 1, 0, 0, 1, 0], WB = [0, 1, 1, 0, 0, 1], WG = ['AND', 'OR', 'NAND', 'NOR', 'XOR', 'XNOR'];
  function Wave({ ar }) {
    const [g, setG] = useState(4), X = WA.map((a, i) => L.GATE[WG[g]]([a, WB[i]]));
    const steps = [{ en: 'Draw a vertical line at every edge of every input. Here that gives six intervals.', ar: 'ارسم خط رأسي عند كل edge في أي مدخل. هنا طلع عندنا 6 فترات.' }, ...X.map((x, i) => ({ en: `Interval ${i + 1}: A = ${WA[i]}, B = ${WB[i]}. ${WG[g]} gives <b>${x}</b>.`, ar: `الفترة ${i + 1}: ${B(`A = ${WA[i]}, B = ${WB[i]}`)} والـ ${WG[g]} بتطلع <b>${x}</b>.` })), { en: `Join the levels. X = <b>${X.join(' ')}</b>`, ar: `وصّل المستويات ببعض. الخرج: ${B('<b>' + X.join(' ') + '</b>')}` }];
    const [i, ctl] = useSteps(steps.length, 1800);
    return html`<${Frame} ar=${ar} en=${steps[i].en} a=${steps[i].ar} bar=${html`<${Bar} steps=${steps} i=${i} ctl=${ctl} />`}>
      <${Chips} items=${WG} on=${g} pick=${setG} cols=${3} />
      <${Timing} n=${6} w=${300} rh=${38} lab=${30} rows=${[{ t: 'A', b: WA }, { t: 'B', b: WB }, { t: 'X', b: X, out: true }]} vals=${true} marks=${[1, 2, 3, 4, 5]} cur=${i >= 1 && i <= 6 ? i - 1 : -1} upto=${i} ticks=${['1', '2', '3', '4', '5', '6']} label="Waveforms of A, B and the output X" />
    </${Frame}>`;
  }

  /* ── section 8: NAND builds everything ── */
  const ND = [
    { n: 'NOT', vars: ['A'], h: 92, inputs: { A: [40, 46] }, gates: [{ id: 'X', type: 'NAND', x: 130, y: 24, w: 54, h: 44, in: [['A', 90], ['A', 90]] }], cols: [{ h: "X = (A.A)'", f: "(AA)'" }], en: 'One NAND with A on both inputs: (A.A)\' = <b>A\'</b>, a NOT gate.', ar: `بوابة NAND واحدة و A داخلة على المدخلين: الخرج ${B("(A.A)' = <b>A'</b>")} يعني NOT.` },
    { n: 'AND', vars: ['A', 'B'], h: 92, inputs: { A: [34, 24], B: [34, 68] }, gates: [{ id: 'P', type: 'NAND', x: 82, y: 26, w: 52, h: 40, in: [['A', 64], ['B', 64]] }, { id: 'X', type: 'NAND', x: 182, y: 26, w: 52, h: 40, in: [['P', 162], ['P', 162]] }], lab: { P: [14, -8] }, cols: [{ h: "P = (AB)'", f: "(AB)'" }, { h: "X = P'", f: 'AB' }], en: 'A NAND, then circuit 1 as an inverter: ((AB)\')\' = <b>AB</b>, an AND gate.', ar: `بوابة NAND وبعدها الدايرة الأولى كـ inverter: الخرج ${B("((AB)')' = <b>AB</b>")} يعني AND.` },
    { n: 'OR', vars: ['A', 'B'], h: 122, inputs: { A: [34, 28], B: [34, 92] }, gates: [{ id: 'P', type: 'NAND', x: 84, y: 9, w: 48, h: 38, in: [['A', 64], ['A', 64]] }, { id: 'Q', type: 'NAND', x: 84, y: 73, w: 48, h: 38, in: [['B', 64], ['B', 64]] }, { id: 'X', type: 'NAND', x: 180, y: 41, w: 52, h: 40, in: [['P', 160], ['Q', 160]] }], lab: { P: [12, -8], Q: [12, 20] }, cols: [{ h: "P = A'", f: "A'" }, { h: "Q = B'", f: "B'" }, { h: "X = (PQ)'", f: "(A'B')'" }], en: 'Invert A and B, then NAND them: (A\'.B\')\' = <b>A + B</b>, an OR gate.', ar: `اقلب A و B وبعدين دخلهم على NAND: الخرج ${B("(A'.B')' = <b>A + B</b>")} يعني OR.` }
  ];
  function Nand({ ar }) {
    const [k, setK] = useState(0), [e, setE] = useState({ A: 1, B: 0 }), d = ND[k], env = Object.fromEntries(d.vars.map(v => [v, e[v]])), r = d.vars.reduce((a, v) => a * 2 + e[v], 0);
    return html`<${Frame} ar=${ar} en=${d.en + ' The last column is its truth table.'} a=${d.ar + ' آخر عمود هو الـ truth table بتاعها.'}>
      <${Chips} items=${['1: NOT', '2: AND', '3: OR']} on=${k} pick=${setK} />
      <${Circuit} w=${304} h=${d.h} label=${'NAND gates that act as ' + d.n} env=${env} inputs=${d.inputs} gates=${d.gates} outs=${['X']} lab=${d.lab} onInput=${n => setE({ ...e, [n]: 1 - e[n] })} />
      <div className="lov3-gap"></div><${TruthTable} vars=${d.vars} cols=${d.cols} cur=${r} onRow=${q => setE(d.vars.length === 1 ? { ...e, A: q } : { A: q >> 1, B: q & 1 })} />
    </${Frame}>`;
  }

  /* ── section 9: from a circuit to its equation and table ── */
  const TG = [{ id: 'P', type: 'OR', x: 82, y: 10, in: [['A', 62], ['B', 62]] }, { id: 'Q', type: 'NAND', x: 82, y: 66, in: [['B', 54], ['C', 62]] }, { id: 'R', type: 'XOR', x: 166, y: 38, in: [['P', 148], ['Q', 148]] }, { id: 'X', type: 'OR', x: 218, y: 62, w: 40, h: 34, in: ['R', ['C', 209]] }];
  const TC = [{ h: 'P', f: 'A OR B' }, { h: 'Q', f: 'B NAND C' }, { h: 'R', f: '(A OR B) XOR (B NAND C)' }, { h: 'X', f: '((A OR B) XOR (B NAND C)) OR C' }];
  function Trace({ ar }) {
    const [row, setRow] = useState(6), e = L.envOf(['A', 'B', 'C'], row);
    const steps = [
      { en: 'Name the output of every inner gate. Three inputs, so 2<sup>3</sup> = 8 rows.', ar: `سمّي خرج كل gate في النص. عندنا 3 مدخلات، يعني ${B('2<sup>3</sup> = 8')} صفوف.` },
      { en: '<b>P = A OR B</b>', ar: `البوابة الأولى: ${B('<b>P = A OR B</b>')}` }, { en: '<b>Q = B NAND C</b>: 0 only when B = C = 1.', ar: `التانية: ${B('<b>Q = B NAND C</b>')} وبتبقى 0 بس لما ${B('B = C = 1')}.` },
      { en: '<b>R = P XOR Q</b>: 1 when P and Q differ.', ar: `التالتة: ${B('<b>R = P XOR Q</b>')} وبتبقى 1 لما P و Q يختلفوا.` },
      { en: '<b>X = R OR C = ((A OR B) XOR (B NAND C)) OR C</b>. Tap a row to run it through the circuit.', ar: `الخرج: <span class="ltr"><b>X = ((A OR B) XOR (B NAND C)) OR C</b></span>دوس على أي صف وشوفه ماشي في الدايرة.` }];
    const [i, ctl] = useSteps(steps.length, 2600), hot = [null, 'P', 'Q', 'R', 'X'][i];
    return html`<${Frame} ar=${ar} en=${steps[i].en} a=${steps[i].ar} bar=${html`<${Bar} steps=${steps} i=${i} ctl=${ctl} />`}>
      <${Circuit} w=${324} h=${122} label="Circuit with P, Q, R and X" env=${e} hot=${hot} inputs=${{ A: [30, 19], B: [30, 53], C: [30, 108] }} gates=${TG} outs=${['X']} lab=${{ P: [10, -7], Q: [6, 19], R: [6, -8] }} onInput=${n => setRow(row ^ { A: 4, B: 2, C: 1 }[n])} />
      <div className="lov3-gap"></div><${TruthTable} small=${true} vars=${['A', 'B', 'C']} cols=${TC} show=${i} cur=${row} onRow=${setRow} />
    </${Frame}>`;
  }

  /* ── section 11: the wind turbine with real readings ── */
  const WT = [{ id: 'N', type: 'NOT', x: 66, y: 5, w: 24, h: 22, in: [['S', 54]] }, { id: 'M', type: 'NOT', x: 66, y: 101, w: 24, h: 22, in: [['T', 48]] },
    { id: 'P', type: 'AND', x: 136, y: 6, w: 46, h: 36, in: [['N', 112], ['T', 48]] }, { id: 'Q', type: 'AND', x: 136, y: 58, w: 46, h: 36, in: [['S', 54], ['W', 122]] }, { id: 'R', type: 'AND', x: 136, y: 107, w: 46, h: 36, in: [['M', 112], ['W', 122]] },
    { id: 'X', type: 'OR', x: 210, y: 52, w: 44, h: 48, in: [['P', 200], ['Q', 196], ['R', 200]] }];
  function Turbine({ ar }) {
    const [v, setV] = useState([900, 92, 60]), S = +(v[0] > 1000), T = +(v[1] > 80), W = +(v[2] > 120), x = L.parse("S'T + SW + T'W").ev({ S, T, W });
    const hit = [[!S && T, 'low speed with a hot bearing (S\'T)', `سرعة قليلة والـ bearing سخن ${B("(S'T)")}`], [S && W, 'high speed with strong wind (SW)', `سرعة عالية ورياح قوية ${B('(SW)')}`], [!T && W, 'normal temperature with strong wind (T\'W)', `حرارة عادية ورياح قوية ${B("(T'W)")}`]].filter(q => q[0]);
    const R = [['Speed', ' rpm', 0, 2000, 50], ['Temp.', ' °C', 20, 120, 2], ['Wind', ' kph', 0, 200, 5]];
    return html`<${Frame} ar=${ar} en=${`STW = ${S}${T}${W}. ` + (x ? `<b>X = 1, shut down:</b> ${hit.map(q => q[1]).join(' and ')}.` : '<b>X = 0:</b> none of the three conditions, the turbine keeps running.')} a=${`القيم ${B(`STW = ${S}${T}${W}`)}. ` + (x ? `التوربينة <b>هتقف</b>: ${hit.map(q => q[2]).join('، وكمان ')}.` : 'ولا شرط من التلاتة اتحقق، فالتوربينة <b>مكملة شغل</b>.')}>
      <${Circuit} w=${318} h=${152} label="X = S'T + SW + T'W" env=${{ S, T, W }} inputs=${{ S: [32, 16], T: [32, 72], W: [32, 136] }} gates=${WT} outs=${['X']} />
      ${R.map((r, j) => html`<label key=${j} className="lov3-rg"><span>${r[0]}: ${'STW'[j]} = ${[S, T, W][j]}</span><input type="range" min=${r[2]} max=${r[3]} step=${r[4]} value=${v[j]} onInput=${e => setV(v.map((q, m) => m === j ? +e.target.value : q))} onChange=${() => {}} aria-label=${r[0]} /><b>${v[j]}${r[1]}</b></label>`)}
    </${Frame}>`;
  }

  /* ── section 13: a programmable AND array. Each gate input keeps one link; the others are blown ── */
  const FC = ['A', "A'", 'B', "B'"];
  function Fuse({ ar }) {
    const [p, setP] = useState([null, null]), [e, setE] = useState({ A: 1, B: 0 }), done = p[0] !== null && p[1] !== null, val = FC.map(c => L.parse(c).ev(e)), lit = p.map(q => q === null ? undefined : val[q]), x = done ? lit[0] & lit[1] : undefined;
    const term = !done ? '' : p[0] === p[1] ? FC[p[0]] : (p[0] >> 1) === (p[1] >> 1) ? '0' : [...p].sort().map(q => FC[q]).join(''), cx = [66, 102, 138, 174], ry = [84, 116];
    const en = !done ? 'Before programming <b>every fuse is intact</b>. In each row tap the one link to keep: programming <b>blows</b> the other three.' : term === '0' ? 'A.A\' (or B.B\') is always 0: legal, but useless. Keep one form of A and one form of B.' : `Two links left intact: <b>X1 = ${term}</b>. A fuse is one-time programmable (OTP).`;
    const a = !done ? 'قبل البرمجة <b>كل الـ fuses سليمة</b>. في كل صف دوس على الـ link اللي هيفضل، والبرمجة <b>بتحرق</b> التلاتة التانيين.' : term === '0' ? 'متغير مع عكسه دايمًا 0: ينفع بس ملوش فايدة. سيب شكل واحد من A وشكل واحد من B.' : `فضل اتنين links سليمين: ${B(`<b>X1 = ${term}</b>`)}. والـ fuse بيتبرمج مرة واحدة بس (OTP).`;
    const NOT = (c, k) => html`<g key=${k}><${Wire} pts=${[[c, 40], [c, 32], [c + 36, 32], [c + 36, 40]]} v=${e[k]} dots=${[[c, 32]]} /><${Wire} pts=${[[c, 18], [c, 32]]} v=${e[k]} /><path d=${`M${c + 27} 40H${c + 45}L${c + 36} 53Z`} className="lok-g" /><circle cx=${c + 36} cy="57" r="3.6" className="lok-g" /></g>`;
    return html`<${Frame} ar=${ar} en=${en} a=${a}>
      <${Svg} w=${304} h=${146} label="Programmable AND array with columns A, A', B, B' and two rows into one AND gate">
        ${cx.map((c, j) => html`<${Wire} key=${j} pts=${[[c, j % 2 ? 61 : 40], [c, 128]]} v=${val[j]} />`)}${NOT(66, 'A')}${NOT(138, 'B')}
        <text x="66" y="13" textAnchor="middle">A</text><text x="138" y="13" textAnchor="middle">B</text>${cx.map((c, j) => html`<text key=${j} x=${c} y="143" textAnchor="middle" className="lok-mu lok-sm">${FC[j]}</text>`)}
        ${ry.map((y, r) => html`<${Wire} key=${r} pts=${[[52, y], [214, y]]} v=${lit[r]} />`)}
        <${Body} type="AND" x=${214} y=${76} w=${46} h=${48} n=${2} v=${x} /><${Wire} pts=${[[260, 100], [272, 100]]} v=${x} /><text x="277" y="105" className=${x === undefined ? '' : x ? 'lok-t1' : 'lok-t0'}>X1</text>
        ${ry.map((y, r) => cx.map((c, j) => { const keep = p[r] === null || p[r] === j; return html`<g key=${r + '-' + j} role="button" tabIndex=${0} aria-label=${'Row ' + (r + 1) + ', keep the link to ' + FC[j]} aria-pressed=${String(p[r] === j)} className="lok-tap" onClick=${() => setP(p.map((q, m) => m === r ? j : q))} onKeyDown=${q => { if (q.key === 'Enter' || q.key === ' ') { q.preventDefault(); setP(p.map((w, m) => m === r ? j : w)); } }}>
          <rect x=${c - 17} y=${y - 15} width="34" height="30" className="lok-hit" />${keep ? html`<rect x=${c - 6} y=${y - 6} width="12" height="12" rx="2" className=${p[r] === null ? 'lok-du' : 'lok-d1'} />` : html`<path d=${`M${c - 5} ${y - 5}l10 10m0 -10l-10 10`} style=${{ stroke: 'var(--pen)', strokeWidth: 2.4 }} />`}</g>`; }))}
      </${Svg}>
      <div className="lok-sws">${['A', 'B'].map(n => html`<button key=${n} type="button" aria-pressed=${String(!!e[n])} aria-label=${n + ' = ' + e[n]} onClick=${() => setE({ ...e, [n]: 1 - e[n] })}><span>${n}</span><b>${e[n]}</b></button>`)}<button type="button" onClick=${() => setP([null, null])}>New chip</button></div>
    </${Frame}>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'lo-gates': Gates, 'lo-belt': Belt, 'lo-alarm': Alarm, 'lo-wave': Wave, 'lo-nand': Nand, 'lo-trace': Trace, 'lo-turbine': Turbine, 'lo-fuse': Fuse });
})();

/* ── part L4 ── */
// Logic Design visuals, Lecture 4 (Boolean algebra and simplification): make a term 1 or 0, two circuits for each law, guess what a rule gives, prove or reject a rule row by row,
// break the bar step by step, five gates against two, name the law of each step (lecture and exam questions), and from a circuit to its expression and its table.
// Every output, table and comparison is computed from the expressions by the kit (figs-0.js, window.LOKIT).
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar } = window.FIGKIT, L = window.LOKIT; if (!L) return;
  const { Circuit, TruthTable, Switches, Svg, Gate, Wire } = L;
  const CSS = `
.lov4-w{ max-width:430px; margin:0 auto; color:var(--ink); }
.lov4-ch{ display:grid; gap:5px; margin:0 0 9px; direction:ltr; }
.lov4-ch button{ min-width:0; min-height:36px; padding:3px 2px; font:700 .84rem/1.15 var(--body); border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.lov4-ch button[aria-pressed="true"]{ background:var(--fig-s, var(--s-logic)); border-color:transparent; color:#fff; }
.lov4-ch button.lov4-ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 15%, var(--paper)); color:var(--ink); } .lov4-ch button.lov4-no{ border-color:var(--pen); background:color-mix(in srgb, var(--pen) 12%, var(--paper)); color:var(--ink); }
.lov4-lits{ display:flex; justify-content:center; align-items:center; gap:6px; margin:4px 0 8px; direction:ltr; }
.lov4-lit{ width:46px; border:2px solid var(--graphite); border-radius:9px; background:var(--paper); text-align:center; font:700 1.05rem/1.35 var(--body); padding:3px 0; } .lov4-lit b{ display:block; font:800 1.1rem/1.2 var(--mono); color:var(--graphite); }
.lov4-lit.lov4-1{ border-color:var(--ok); } .lov4-lit.lov4-1 b{ color:var(--ok); }
.lov4-op{ font:800 1.1rem/1 var(--body); color:var(--fig-k, var(--k-logic)); }
.lov4-res{ margin:0 auto; text-align:center; font:700 1.05rem/1.4 var(--body); direction:ltr; } .lov4-res b{ font-family:var(--mono); }
.lov4-ex{ font-family:var(--body); white-space:nowrap; } .lov4-ex i{ font-style:normal; } .lov4-ex sub{ font-size:.7em; }
.lov4-ov{ display:inline-block; border-top:2px solid currentColor; padding-top:1.5px; line-height:1.12; margin:0 .5px; } .lov4-ov.lov4-hot{ border-top-color:var(--pen); border-top-width:3px; } .lov4-thin{ display:inline-block; width:2px; }
.lov4-lines{ display:grid; gap:7px; margin:2px auto 0; direction:ltr; } .lov4-line{ display:grid; grid-template-columns:16px minmax(0,1fr); font:600 16px/1.5 var(--body); color:var(--graphite); min-height:31px; align-items:end; }
.lov4-line.lov4-now{ color:var(--ink); font-size:17.5px; }
.lov4-st{ display:grid; gap:3px; direction:ltr; } .lov4-sl{ display:grid; grid-template-columns:minmax(0,1fr) auto; gap:6px; align-items:center; font:600 13px/1.3 var(--mono); min-height:21px; color:var(--ink); }
.lov4-sl small{ font:700 12px/1.2 var(--body); color:var(--ok); white-space:nowrap; } .lov4-sl.lov4-nx{ color:var(--fig-k, var(--k-logic)); }
.lov4-msg{ margin:7px 0 0; font:600 .9rem/1.4 var(--body); text-align:center; min-height:2.8em; } .lov4-msg.lov4-rtl{ direction:rtl; font-family:"IBM Plex Sans Arabic", var(--body); font-weight:500; min-height:3em; }
.lov4-th{ display:grid; justify-content:center; align-items:center; gap:3px 8px; direction:ltr; font:700 1.2rem/1.5 var(--mono); text-align:center; } .lov4-th small{ font:600 .8rem/1.2 var(--body); color:var(--graphite); }
.lov4-th em{ font-style:normal; color:var(--fig-k, var(--k-logic)); } .lov4-th em.lov4-sw{ color:var(--pen); }
.lov4-hz{ display:grid; grid-template-columns:30px repeat(8, minmax(0,28px)); justify-content:center; margin:8px auto 0; direction:ltr; font:600 13px/1.55 var(--mono); text-align:center; border:1px solid var(--line); width:max-content; background:var(--paper); }
.lov4-hz span{ border:.5px solid var(--line); } .lov4-hz .lov4-h{ font-weight:800; background:color-mix(in srgb, var(--fig-k, var(--k-logic)) 15%, var(--paper)); } .lov4-hz .lov4-1{ color:var(--ok); font-weight:800; }
.lov4-go{ text-align:center; margin-top:8px; }
`;
  if (!document.getElementById('lov4-css')) { const s = document.createElement('style'); s.id = 'lov4-css'; s.textContent = CSS; document.head.appendChild(s); }
  const T = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`, B = s => `<bdi dir="ltr" style="white-space:nowrap">${s}</bdi>`;
  const Chips = ({ items, on, pick, cols, cls }) => html`<div className="lov4-ch" style=${{ gridTemplateColumns: `repeat(${cols || items.length}, minmax(0,1fr))` }}>${items.map((s, j) => html`<button key=${j} aria-pressed=${on === undefined ? undefined : String(on === j)} className=${cls ? cls(j) : ''} onClick=${() => pick(j)}>${s}</button>`)}</div>`;
  const Frame = ({ children, en, a, ar, bar }) => html`<figure className="fig"><div className="fig-stage"><div className="lov4-w">${children}</div></div>${en && html`<${Cap} en=${en} ar=${a} showAr=${ar} />`}${bar}</figure>`;
  const Msg = ({ ar, en, a }) => html`<p className=${'lov4-msg' + (ar ? ' lov4-rtl' : '')} aria-live="polite">${T(ar ? a : en)}</p>`;
  /* ── expressions with real bars. A' and (A + B)' are typed with a prime and drawn with a line over the letter or over the whole bracket ── */
  // tree of an expression: v variable, n number, ! complement, & product (dots kept when typed), | sum, g bracket
  function tree(src) {
    const s = src.replace(/\s+/g, ''); let p = 0;
    const post = x => { while (s[p] === "'") { p++; x = { t: '!', a: x }; } return x; };
    const prim = () => { const c = s[p]; if (c === '(' || c === '[') { p++; const a = or(); if (s[p] !== ')' && s[p] !== ']') throw new Error('bracket: ' + src); p++; return post({ t: 'g', a, sq: c === '[' }); }
      if (/[A-Z]/.test(c)) { p++; let n = c; while (/\d/.test(s[p] || '')) n += s[p++]; return post({ t: 'v', n }); } if (c === '0' || c === '1') { p++; return post({ t: 'n', n: c }); } throw new Error('sign ' + c + ' in ' + src); };
    const and = () => { const k = [prim()], dot = []; while (p < s.length && !'+)]'.includes(s[p])) { const d = s[p] === '.'; if (d) p++; dot.push(d); k.push(prim()); } return k.length > 1 ? { t: '&', k, dot } : k[0]; };
    const or = () => { const k = [and()]; while (s[p] === '+') { p++; k.push(and()); } return k.length > 1 ? { t: '|', k } : k[0]; };
    const r = or(); if (p < s.length) throw new Error('rest: ' + s.slice(p)); return r;
  }
  // hot: numbers of the long bars to colour, counted from the left (outer before inner)
  const Bars = ({ e, hot = [] }) => { let n = -1;
    const draw = (x, key) => {
      if (x.t === 'v') return html`<i key=${key}>${x.n[0]}${x.n.length > 1 ? html`<sub>${x.n.slice(1)}</sub>` : ''}</i>`; if (x.t === 'n') return html`<i key=${key}>${x.n}</i>`;
      if (x.t === '!') { const long = x.a.t === 'g', me = long ? ++n : -1, a = long ? x.a.a : x.a; return html`<span key=${key} className=${'lov4-ov' + (long && hot.includes(me) ? ' lov4-hot' : '')}>${draw(a, 0)}</span>`; }
      if (x.t === 'g') return html`<span key=${key}>${x.sq ? '[' : '('}${draw(x.a, 0)}${x.sq ? ']' : ')'}</span>`;
      if (x.t === '&') return html`<span key=${key}>${x.k.map((y, i) => html`<${React.Fragment} key=${i}>${i > 0 ? (x.dot[i - 1] ? ' · ' : html`<span className="lov4-thin"></span>`) : ''}${draw(y, 0)}</${React.Fragment}>`)}</span>`;
      return html`<span key=${key}>${x.k.map((y, i) => html`<${React.Fragment} key=${i}>${i > 0 ? ' + ' : ''}${draw(y, 0)}</${React.Fragment}>`)}</span>`; };
    return html`<span className="lov4-ex" dir="ltr">${draw(tree(e), 0)}</span>`; };

  /* ── section 2: set the letters so that the term gets the wanted value ── */
  const TERMS = [{ t: "AB'CD'", want: 1 }, { t: "A + B' + C + D'", want: 0 }, { t: "A'BC'D", want: 1 }, { t: "A.B'.C.D'", want: 1, trap: 1 }];
  function Term({ ar }) {
    const [k, setK] = useState(0), [e, setE] = useState({ A: 0, B: 0, C: 0, D: 0 }), d = TERMS[k], sum = d.t.includes('+');
    const lits = d.t.match(/[A-D]'?/g), val = s => L.parse(s).ev(e), z = val(d.t), bad = lits.filter(s => val(s) !== d.want), done = z === d.want, b = bad[0];
    const en = done ? `<b>Term = ${z}.</b> Every literal is ${z}: ${lits.map(s => s[0] + ' = ' + e[s[0]]).join(', ')}.` : `Goal: ${sum ? 'sum' : 'product'} term = ${d.want}, so <b>every</b> literal must be ${d.want}. Look at ${b}: it is ${1 - d.want} because ${b[0]} = ${e[b[0]]}.`;
    const a = done ? `<b>وصلت!</b> كل literal بقى ${z}، والحل:<br>${B(lits.map(s => s[0] + ' = ' + e[s[0]]).join(', '))}` : `عايزين الناتج ${d.want}، يبقى <b>كل</b> literal لازم يبقى ${d.want}. بص على ${B(b)} لأنه لسه ${1 - d.want}، والسبب ${B(b[0] + ' = ' + e[b[0]])}.`;
    return html`<${Frame} ar=${ar} en=${en + (d.trap ? ' (The paper called it a "sum term". The dots say product.)' : '')} a=${a + (d.trap ? ' (الورقة كتبت sum term، بس النقط معناها ضرب.)' : '')}>
      <${Chips} items=${TERMS.map(x => x.t + ' = ' + x.want)} on=${k} cols=${2} pick=${j => { setK(j); setE({ A: 0, B: 0, C: 0, D: 0 }); }} />
      <div className="lov4-lits">${lits.map((s, i) => html`<${React.Fragment} key=${s}>${i > 0 && html`<span className="lov4-op">${sum ? '+' : '·'}</span>`}<div className=${'lov4-lit' + (val(s) ? ' lov4-1' : '')}><${Bars} e=${s} /><b>${val(s)}</b></div></${React.Fragment}>`)}</div>
      <p className="lov4-res">${sum ? 'OR of the four' : 'AND of the four'} = <b style=${{ color: done ? 'var(--ok)' : 'var(--pen)' }}>${z}</b></p>
      <${Switches} items=${Object.keys(e).map(n => [n, e[n]])} set=${n => setE({ ...e, [n]: 1 - e[n] })} />
    </${Frame}>`;
  }

  /* ── section 3: the two sides of a law as two circuits on the same switches ── */
  const In3 = { A: [30, 16], B: [30, 46], C: [30, 76] };
  const two = (P, X) => [ // inner gate on the last two inputs, or on the first two
    [{ id: 'P', type: P, x: 92, y: 42, in: ['B', 'C'] }, { id: 'X', type: X, x: 186, y: 14, in: [['A', 160], 'P'] }],
    [{ id: 'P', type: P, x: 92, y: 12, in: ['A', 'B'] }, { id: 'X', type: X, x: 186, y: 38, in: ['P', ['C', 160]] }]];
  const LAWS = [
    { t: 'A + B', n: 'Commutative', l: 'A + B', r: 'B + A', a: [{ A: [30, 18], B: [30, 48] }, [{ id: 'X', type: 'OR', x: 120, y: 14, in: ['A', 'B'] }]], b: [{ B: [30, 18], A: [30, 48] }, [{ id: 'X', type: 'OR', x: 120, y: 14, in: ['B', 'A'] }]], h: 66, en: 'the <b>order</b> of the inputs makes no difference (OR and AND).', ar: '<b>ترتيب</b> المداخل مش فارق، في الـ OR وفي الـ AND.' },
    { t: 'AB', n: 'Commutative', l: 'AB', r: 'BA', a: [{ A: [30, 18], B: [30, 48] }, [{ id: 'X', type: 'AND', x: 120, y: 14, in: ['A', 'B'] }]], b: [{ B: [30, 18], A: [30, 48] }, [{ id: 'X', type: 'AND', x: 120, y: 14, in: ['B', 'A'] }]], h: 66, en: 'the <b>order</b> of the inputs makes no difference (OR and AND).', ar: '<b>ترتيب</b> المداخل مش فارق، في الـ OR وفي الـ AND.' },
    { t: 'A + (B + C)', n: 'Associative', l: 'A + (B + C)', r: '(A + B) + C', a: [In3, two('OR', 'OR')[0]], b: [In3, two('OR', 'OR')[1]], h: 92, en: 'the <b>grouping</b> makes no difference: only the brackets moved.', ar: '<b>التجميع</b> مش فارق: الأقواس بس هي اللي اتنقلت.' },
    { t: 'A(BC)', n: 'Associative', l: 'A(BC)', r: '(AB)C', a: [In3, two('AND', 'AND')[0]], b: [In3, two('AND', 'AND')[1]], h: 92, en: 'the <b>grouping</b> makes no difference: only the brackets moved.', ar: '<b>التجميع</b> مش فارق: الأقواس بس هي اللي اتنقلت.' },
    { t: 'A(B + C)', n: 'Distributive', l: 'A(B + C)', r: 'AB + AC', a: [In3, two('OR', 'AND')[0]], b: [In3, [{ id: 'P', type: 'AND', x: 96, y: 6, h: 34, in: [['A', 62], ['B', 76]] }, { id: 'Q', type: 'AND', x: 96, y: 52, h: 34, in: [['A', 62], 'C'] }, { id: 'X', type: 'OR', x: 186, y: 27, in: ['P', 'Q'] }]], h: 92, en: '<b>2 gates</b> on top, <b>3 gates</b> below, the same output. Read backwards it is factoring.', ar: 'فوق <b>بوابتين</b> وتحت <b>تلاتة</b>، ونفس الخرج. وبالعكس اسمه factoring.' }
  ];
  function Laws({ ar }) {
    const [k, setK] = useState(4), [e, setE] = useState({ A: 1, B: 0, C: 1 }), [seen, setSeen] = useState([5]), d = LAWS[k], vs = Object.keys(d.a[0]).sort(), N = 1 << vs.length;
    const idx = q => vs.reduce((s, v) => s * 2 + q[v], 0), flip = n => { const q = { ...e, [n]: 1 - e[n] }; setE(q); setSeen(s => s.includes(idx(q)) ? s : s.concat(idx(q))); }, env = Object.fromEntries(vs.map(v => [v, e[v]])), n = new Set(seen.filter(x => x < N)).size;
    const cir = (c, lab) => html`<${Circuit} w=${300} h=${d.h} label=${lab} env=${env} onInput=${flip} inputs=${c[0]} gates=${c[1]} outs=${['X']} />`;
    return html`<${Frame} ar=${ar} en=${`<b>${d.n}:</b> ${d.en}`} a=${`قانون الـ <b>${d.n.toLowerCase()}</b>: ${d.ar}`}>
      <${Chips} items=${LAWS.map(x => x.t)} on=${k} cols=${3} pick=${j => { setK(j); setSeen([Object.keys(LAWS[j].a[0]).sort().reduce((s, v) => s * 2 + e[v], 0)]); }} />
      <p className="lov4-res">X = ${d.l}</p>${cir(d.a, d.l)}<p className="lov4-res">X = ${d.r}</p>${cir(d.b, d.r)}
      <p className="lov4-res" style=${{ fontSize: '.86rem' }}>${ar ? html`<span dir="rtl">جربت <bdi>${n}</bdi> من <bdi>${N}</bdi> احتمالات، ودايمًا متساويين</span>` : `${n} of ${N} combinations tried: always equal`}</p>
    </${Frame}>`;
  }

  /* ── section 4: rules 1 to 9. Guess the output, then see the gate for A = 0 and for A = 1 ── */
  const RULES = [['A + 0', 'OR', '0', 'A'], ['A + 1', 'OR', '1', '1'], ['A . 0', 'AND', '0', '0'], ['A . 1', 'AND', '1', 'A'], ['A + A', 'OR', 'A', 'A'], ["A + A'", 'OR', "A'", '1'], ['A . A', 'AND', 'A', 'A'], ["A . A'", 'AND', "A'", '0'], ["(A')'", 'NOT', '', 'A']];
  const WHY = [['The 0 changes nothing.', 'الصفر مغيرش حاجة.'], ['One HIGH input is enough for an OR.', 'مدخل واحد بـ 1 كفاية للـ OR.'], ['One LOW input kills an AND.', 'مدخل واحد بصفر بيقفل الـ AND.'], ['The 1 only lets A pass: <b>not 1</b>.', 'الواحد بيسمح للـ A تعدي بس، والناتج <b>مش 1</b>.'], ['Both inputs are the same: A, <b>not 2A</b>.', 'المدخلين زي بعض: الناتج A و <b>مش 2A</b>.'], ['One of the two is always 1.', 'دايمًا واحد من الاتنين بـ 1.'], ['Both inputs are the same: A, <b>not A²</b>.', 'المدخلين زي بعض: الناتج A و <b>مش تربيع</b>.'], ['One of the two is always 0.', 'دايمًا واحد من الاتنين بصفر.'], ['Inverted twice: back to A.', 'اتقلبت مرتين فرجعت زي ما كانت.']];
  function Rules({ ar }) {
    const [k, setK] = useState(3), [p, setP] = useState({}), [ex, type, sec, res] = RULES[k], g = p[k], OPT = ['0', '1', 'A', "A'"], ok = g === res, v = A => L.parse(ex).ev({ A }), lv = (s, A) => s === '' ? null : L.parse(s + ' + 0').ev({ A });
    const one = (A, x) => { const z = v(A); return type === 'NOT' ? html`<g><text x=${x + 2} y="50">${A}</text><${Gate} type="NOT" x=${x + 24} y=${30} ins=${[A]} stub=${8} /><${Gate} type="NOT" x=${x + 78} y=${30} ins=${[1 - A]} stub=${8} />${g !== undefined && html`<text x=${x + 130} y="50" className=${z ? 'lok-t1' : 'lok-t0'}>${z}</text>`}</g>`
      : html`<g><text x=${x + 14} y="40" textAnchor="end">${A}</text><text x=${x + 14} y="61" textAnchor="end">${lv(sec, A)}</text><${Gate} type=${type} x=${x + 36} y=${25} h=${42} w=${54} ins=${[A, lv(sec, A)]} stub=${16} out=${g === undefined ? null : z} />${g !== undefined && html`<text x=${x + 110} y="51" className=${z ? 'lok-t1' : 'lok-t0'}>${z}</text>`}</g>`; };
    const n = RULES.filter((r, j) => p[j] === r[3]).length;
    const en = g === undefined ? `Rule ${k + 1}: what comes out of <b>${ex}</b>? Choose.` : (ok ? `<b>Right.</b> ` : `<b>Not ${g}.</b> `) + `Rule ${k + 1}: <b>${ex} = ${res}</b>. ${WHY[k][0]}`;
    const a = g === undefined ? `القاعدة ${k + 1}: الناتج إيه في ${B('<b>' + ex + '</b>')}؟ اختار.` : (ok ? '<b>صح.</b> ' : `<b>لأ، مش ${B(g)}.</b> `) + `القاعدة ${k + 1} بتقول ${B('<b>' + ex + ' = ' + res + '</b>')}. ${WHY[k][1]}`;
    return html`<${Frame} ar=${ar} en=${en} a=${a}>
      <${Chips} items=${RULES.map((x, j) => j + 1)} on=${k} pick=${setK} cls=${j => p[j] === RULES[j][3] ? 'lov4-ok' : ''} />
      <p className="lov4-res" style=${{ fontSize: '1.25rem' }}>${ex} = ${g === undefined ? '?' : res}</p>
      <${Svg} w=${300} h=${88} label=${ex + ' for A = 0 and for A = 1'}><text x="72" y="16" textAnchor="middle" className="lok-hk">A = 0</text><text x="222" y="16" textAnchor="middle" className="lok-hk">A = 1</text>${one(0, 6)}${one(1, 156)}</${Svg}>
      <${Chips} items=${OPT} pick=${j => { if (g === undefined) setP({ ...p, [k]: OPT[j] }); }} cls=${j => g === undefined ? '' : OPT[j] === res ? 'lov4-ok' : OPT[j] === g ? 'lov4-no' : ''} />
      <p className="lov4-res" style=${{ fontSize: '.86rem' }}>${n} / 9</p>
    </${Frame}>`;
  }

  /* ── section 5: a truth table proves a rule, or kills a wrong one with a single row ── */
  const CLAIMS = [{ t: 'Rule 10', l: 'A + AB', r: 'A' }, { t: 'Rule 11', l: "A + A'B", r: 'A + B', h: ["A'B"] }, { t: 'Rule 12', l: '(A + B)(A + C)', r: 'A + BC' }, { t: 'DeMorgan 1', l: "(XY)'", r: "X' + Y'" }, { t: 'DeMorgan 2', l: "(X + Y)'", r: "X'Y'" }, { t: "(AB)' = A'B' ?", l: "(AB)'", r: "A'B'" }];
  function ProofIn({ d, ar }) {
    const vars = [...new Set([...L.parse(d.l).vars, ...L.parse(d.r).vars])].sort(), N = 1 << vars.length, f = L.parse(d.l).ev, g = L.parse(d.r).ev, steps = []; let bad = -1;
    for (let k = 0; k < N; k++) { const e = L.envOf(vars, k), x = +f(e), y = +g(e), at = vars.map(v => v + ' = ' + e[v]).join(', '); if (x !== y && bad < 0) bad = k;
      const last = k === N - 1, en = `${at}: left ${x}, right ${y}. ${x === y ? 'Equal.' : '<b>Different!</b>'}`, a = `عند ${B(at)} الشمال ${x} واليمين ${y}. ${x === y ? 'متساويين.' : '<b>مختلفين!</b>'}`;
      steps.push(last ? { en: en + (bad < 0 ? ` <b>All ${N} rows agree: proved.</b>` : ' <b>One different row is enough: the claim is false.</b>'), ar: a + (bad < 0 ? ' <b>كل الصفوف متفقة: القاعدة اتثبتت.</b>' : ' <b>صف واحد مختلف كفاية: الكلام ده غلط.</b>') } : { en, ar: a }); }
    const [i, ctl] = useSteps(N, 1900);
    return html`<div className="fig-stage" style=${{ paddingTop: 0 }}><p className="lov4-res"><${Bars} e=${d.l} /> = <${Bars} e=${d.r} />${bad >= 0 ? ' ?' : ''}</p>
      <${TruthTable} small=${true} vars=${vars} cols=${[...(d.h || []), d.l, d.r].map(s => ({ h: s, f: s }))} cur=${i} upto=${i + 1} onRow=${ctl.go} /></div>
      <${Cap} en=${steps[i].en} ar=${steps[i].ar} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} />`;
  }
  function Proof({ ar }) { const [k, setK] = useState(1);
    return html`<figure className="fig"><div className="fig-stage" style=${{ paddingBottom: 0 }}><div className="lov4-w"><${Chips} items=${CLAIMS.map(x => x.t)} on=${k} pick=${setK} cols=${3} /></div></div><${ProofIn} key=${k} d=${CLAIMS[k]} ar=${ar} /></figure>`; }

  /* ── section 7: break the bar, change the sign ── */
  const BREAK = [
    { t: '(a)', s: [["((A + B + C)D)'", [0], 'The outer bar covers a <b>product</b>: (A + B + C) times D.', 'الشرطة اللي بره فوق <b>ضرب</b>: القوس في D.'], ["(A + B + C)' + D'", [0], '<b>Break it, change . to +.</b> A bar is still over a sum.', '<b>اكسرها وخلي الضرب جمع.</b> لسه فيه شرطة فوق جمع.'], ["A'B'C' + D'", [], 'Break the second bar: + becomes a product. <b>Done</b>: every bar is over one letter.', 'اكسر التانية: الجمع بقى ضرب. <b>خلصنا</b>: كل شرطة فوق حرف واحد.']] },
    { t: '(b)', s: [["(ABC + DEF)'", [0], 'The outer bar covers a <b>sum</b> of two products.', 'الشرطة اللي بره فوق <b>جمع</b> حدين.'], ["(ABC)'(DEF)'", [0, 1], 'Break it: <b>+ becomes a product</b> of two bars.', 'اكسرها: <b>الجمع بقى ضرب</b> بشرطتين.'], ["(A' + B' + C')(D' + E' + F')", [], 'Break both: each product becomes a sum. <b>Keep the brackets!</b>', 'اكسر الاتنين: كل ضرب بقى جمع. <b>أوعى تنسى الأقواس!</b>']] },
    { t: '(c)', s: [["(AB' + C'D + EF)'", [0], 'One bar over a sum of <b>three</b> products.', 'شرطة واحدة فوق جمع <b>تلات</b> حدود.'], ["(AB')'(C'D)'(EF)'", [0, 1, 2], 'Cut it at both + signs: three bars, multiplied.', 'اكسرها في مكانين: بقوا تلات شرط مضروبين.'], ["(A' + B)(C + D')(E' + F')", [], "Break the three. B' under a bar becomes <b>B</b>, and C' becomes <b>C</b> (rule 9).", `اكسر التلاتة. ${B("B'")} تحت شرطة بقت <b>B</b>، و ${B("C'")} بقت <b>C</b> (قاعدة 9).`]] },
    { t: 'two levels', s: [["((AB + C)(A + BC))'", [0], 'Outer bar over a product of two brackets.', 'الشرطة اللي بره فوق ضرب قوسين.'], ["(AB + C)' + (A + BC)'", [0, 1], 'Break it: product becomes sum.', 'اكسرها: الضرب بقى جمع.'], ["(AB)'C' + A'(BC)'", [0, 1], 'Each bracket was a sum, so each becomes a product.', 'كل قوس كان جمع فبقى ضرب.'], ["(A' + B')C' + A'(B' + C')", [], 'Last two bars. DeMorgan can do no more here.', 'آخر شرطتين. كده مفيش حاجة تانية لـ DeMorgan.']] },
    { t: 'double bars', s: [["((A + BC')' + D(E + F')')'", [0], 'The first bracket already has its own bar.', 'القوس الأول عليه شرطة أصلًا.'], ["((A + BC')')'.(D(E + F')')'", [0, 1], 'Break the outer bar: + becomes a product.', 'اكسر اللي بره: الجمع بقى ضرب.'], ["(A + BC').(D' + ((E + F')')')", [0, 1], 'Two bars on one bracket cancel (rule 9). In the second, the product becomes a sum.', 'شرطتين فوق بعض يروحوا (قاعدة 9). وفي التاني الضرب بقى جمع.'], ["(A + BC')(D' + E + F')", [], 'The last double bar cancels too. <b>Done.</b>', 'آخر شرطتين راحوا كمان. <b>خلصنا.</b>']] }
  ];
  function BreakIn({ d, ar }) {
    const [i, ctl] = useSteps(d.s.length, 3000), x = d.s[i];
    return html`<div className="fig-stage" style=${{ paddingTop: 0 }}><div className="lov4-w lov4-lines" style=${{ minHeight: d.s.length * 38 + 'px', width: 'max-content' }}>${d.s.slice(0, i + 1).map((y, j) => html`<div key=${j} className=${'lov4-line' + (j === i ? ' lov4-now' : '')}><span>${j ? '=' : ''}</span><${Bars} e=${y[0]} hot=${j === i ? y[1] : []} /></div>`)}</div></div>
      <${Cap} en=${x[2]} ar=${x[3]} showAr=${ar} /><${Bar} steps=${d.s} i=${i} ctl=${ctl} />`;
  }
  function Break({ ar }) { const [k, setK] = useState(0);
    return html`<figure className="fig"><div className="fig-stage" style=${{ paddingBottom: 0 }}><div className="lov4-w"><${Chips} items=${BREAK.map(x => x.t)} on=${k} pick=${setK} cols=${5} /></div></div><${BreakIn} key=${k} d=${BREAK[k]} ar=${ar} /></figure>`; }

  /* ── section 8: five gates against two, on the same switches ── */
  function TwoCirc({ ar }) {
    const [e, setE] = useState({ A: 1, B: 0, C: 1 }), [seen, setSeen] = useState([5]), idx = q => q.A * 4 + q.B * 2 + q.C, flip = n => { const q = { ...e, [n]: 1 - e[n] }; setE(q); setSeen(s => s.includes(idx(q)) ? s : s.concat(idx(q))); }, n = seen.length;
    const x = L.parse('AB + A(B + C) + B(B + C)').ev(e), y = L.parse('B + AC').ev(e);
    return html`<${Frame} ar=${ar} en=${`Same switches, two circuits: ${x} and ${y}. ${n < 8 ? `Tried ${n} of 8 combinations, always equal.` : '<b>All 8 combinations tried: the circuits are equivalent.</b>'}`} a=${`نفس المفاتيح ودايرتين، والخرج ${x} و ${y}. ${n < 8 ? `جربت ${n} من 8 احتمالات، ودايمًا متساويين.` : '<b>جربت الـ 8 كلهم: الدايرتين equivalent.</b>'}`}>
      <p className="lov4-res">(a) AB + A(B + C) + B(B + C): <b>5</b> gates</p>
      <${Circuit} w=${310} h=${164} label="Circuit a: five gates" env=${e} onInput=${flip} outs=${['X']} inputs=${{ A: [30, 18], B: [30, 78], C: [30, 121.5] }} gates=${[{ id: 'S', type: 'OR', x: 76, y: 96, w: 42, h: 34, in: [['B', 58], 'C'] }, { id: 'P', type: 'AND', x: 148, y: 9.5, w: 42, h: 34, in: ['A', ['B', 58]] }, { id: 'Q', type: 'AND', x: 148, y: 62, w: 42, h: 34, in: [['A', 106], ['S', 132]] }, { id: 'R', type: 'AND', x: 148, y: 124, w: 42, h: 34, in: [['S', 132], ['B', 58]] }, { id: 'X', type: 'OR', x: 214, y: 56, w: 44, h: 46, in: [['P', 204], ['Q', 198], ['R', 204]] }]} />
      <p className="lov4-res">(b) B + AC: <b>2</b> gates</p>
      <${Circuit} w=${310} h=${92} label="Circuit b: two gates" env=${e} onInput=${flip} outs=${['X']} inputs=${{ A: [30, 16], C: [30, 46], B: [30, 76] }} gates=${[{ id: 'P', type: 'AND', x: 104, y: 12, in: ['A', 'C'] }, { id: 'X', type: 'OR', x: 200, y: 36, in: ['P', ['B', 170]] }]} />
    </${Frame}>`;
  }

  /* ── sections 9 and 12: which rule turns this line into the next one? ── */
  const RN = { dist: ['Distributive law', 'A(B + C) = AB + AC'], fact: ['Factoring', 'AB + AC = A(B + C)'], dm: ['DeMorgan', "(X + Y)' = X'Y'"], r1: ['Rule 1', 'A + 0 = A'], r2: ['Rule 2', 'A + 1 = 1'], r3: ['Rule 3', 'A . 0 = 0'], r4: ['Rule 4', 'A . 1 = A'], r5: ['Rule 5', 'A + A = A'], r6: ['Rule 6', "A + A' = 1"], r7: ['Rule 7', 'A . A = A'], r8: ['Rule 8', "A . A' = 0"], r10: ['Rule 10', 'A + AB = A'], r11: ['Rule 11', "A + A'B = A + B"] };
  // each line: expression, the rule that makes it, two other rules to choose from
  const EX1 = { t: 'Example 1', s: ['AB + A(B + C) + B(B + C)', ['AB + AB + AC + BB + BC', 'dist', 'r5', 'r10'], ['AB + AB + AC + B + BC', 'r7', 'r8', 'r4'], ['AB + AC + B + BC', 'r5', 'r7', 'r11'], ['AB + AC + B', 'r10', 'r5', 'r2'], ['B + AC', 'r10', 'r8', 'fact']] };
  const EX2 = { t: 'Example 2', s: ["[AB'(C + BD) + A'B']C", ["(AB'C + AB'BD + A'B')C", 'dist', 'dm', 'r11'], ["(AB'C + A.0.D + A'B')C", 'r8', 'r6', 'r7'], ["(AB'C + 0 + A'B')C", 'r3', 'r1', 'r4'], ["(AB'C + A'B')C", 'r1', 'r2', 'r3'], ["AB'CC + A'B'C", 'dist', 'fact', 'r10'], ["AB'C + A'B'C", 'r7', 'r5', 'r8'], ["B'C(A + A')", 'fact', 'dm', 'r7'], ["B'C . 1", 'r6', 'r8', 'r5'], ["B'C", 'r4', 'r2', 'r6']] };
  const PAST = [
    { t: '1', src: 'First term 2023/24', s: ["(X + Y)'(X' + Y)", ["X'Y'(X' + Y)", 'dm', 'dist', 'fact'], ["X'X'Y' + X'Y'Y", 'dist', 'fact', 'r11'], ["X'Y' + X'Y'Y", 'r7', 'r5', 'r8'], ["X'Y' + 0", 'r8', 'r6', 'r7'], ["X'Y'", 'r1', 'r2', 'r4']] },
    { t: '2', src: 'First term 2023/24', s: ["A + AB + AB'C", ["A(1 + B + B'C)", 'fact', 'dist', 'dm'], ['A . 1', 'r2', 'r6', 'r5'], ['A', 'r4', 'r1', 'r7']] },
    { t: '3', src: 'Summer 2022/23', s: ["AB + BC + B'C", ["AB + C(B + B')", 'fact', 'r10', 'dm'], ['AB + C . 1', 'r6', 'r8', 'r2'], ['AB + C', 'r4', 'r3', 'r1']] },
    { t: '4', src: 'Second term 2022/23', s: ["A'B'C + A'BC + AB'", ["A'C(B' + B) + AB'", 'fact', 'r11', 'dist'], ["A'C . 1 + AB'", 'r6', 'r5', 'r8'], ["A'C + AB'", 'r4', 'r10', 'r2']] },
    { t: '5', src: 'First term 2022/23, English program', s: ["X'Y'Z + YZ + XZ", ["Z(X'Y' + Y + X)", 'fact', 'dm', 'r10'], ["Z(X' + Y + X)", 'r11', 'r10', 'r6'], ['Z(1 + Y)', 'r6', 'r8', 'r5'], ['Z . 1', 'r2', 'r4', 'r1'], ['Z', 'r4', 'r7', 'r3']] }
  ];
  const Pick = (LIST, rows) => function ({ ar }) {
    const [k, setK] = useState(0), [st, setSt] = useState({}), d = LIST[k], { i = 0, no, last } = st[k] || {}, end = i === d.s.length - 1, nx = end ? null : d.s[i + 1], opts = end ? [] : nx.slice(1).map((_, j, a) => a[(j + i + k) % 3]), ex = j => j ? d.s[j][0] : d.s[0];
    const pick = r => setSt({ ...st, [k]: r === nx[1] ? { i: i + 1, last: r } : { i, no: r } });
    const en = no ? `<b>No.</b> ${RN[no][0]} says ${RN[no][1]}. That is not the change you see here.` : (last ? `<b>Right:</b> ${RN[last][0]}. ` : '') + (end ? `<b>Finished: ${ex(i)}</b>` : 'Which rule makes the blue line?');
    const a = no ? `<b>لأ.</b> دي بتقول ${B(RN[no][1])}، ومش ده اللي اتغير هنا.` : (last ? '<b>صح.</b> ' : '') + (end ? `الناتج النهائي ${B('<b>' + ex(i) + '</b>')}` : 'أنهي قاعدة بتطلع السطر الأزرق؟');
    return html`<${Frame}>
      <${Chips} items=${LIST.map(x => x.t)} on=${k} pick=${setK} />${d.src && html`<p className="lov4-res" style=${{ fontSize: '.84rem', color: 'var(--graphite)' }}>Exam: ${d.src}</p>`}
      <div className="lov4-st" style=${{ minHeight: rows * 24 + 'px', alignContent: 'start' }}>${d.s.slice(0, i + 1).map((y, j) => html`<div key=${j} className="lov4-sl"><span>${j ? '= ' : '  '}${ex(j)}</span>${j > 0 && html`<small>${RN[y[1]][0]}</small>`}</div>`)}${nx && html`<div className="lov4-sl lov4-nx"><span>= ${nx[0]}</span><small style=${{ color: 'var(--pen)' }}>?</small></div>`}</div>
      <${Msg} ar=${ar} en=${en} a=${a} />
      ${end ? html`<div className="lov4-go"><button className="fig-btn" onClick=${() => setSt({ ...st, [k]: {} })}>${ar ? 'من الأول' : 'Start again'}</button></div>` : html`<${Chips} items=${opts.map(r => RN[r][0])} pick=${j => pick(opts[j])} cls=${j => opts[j] === no ? 'lov4-no' : ''} />`}
    </${Frame}>`;
  };

  /* ── section 13: circuit to expression to truth table (the expressions of book problem 13) ── */
  const READ = [
    { t: 'AB + C', h: 104, i: { A: [30, 18], B: [30, 48], C: [30, 84] }, g: [{ id: 'P', type: 'AND', x: 96, y: 14, in: ['A', 'B'] }, { id: 'X', type: 'OR', x: 180, y: 40, in: ['P', ['C', 160]] }], e: { P: 'AB', X: 'AB + C' }, w: [['The AND gate: A and B multiplied. Write AB on its output.', 'بوابة الـ AND: اضرب A في B واكتب <b>AB</b> على خرجها.'], ['The OR gate adds C.', 'بوابة الـ OR بتجمع عليها C.']] },
    { t: '(A + B)C', h: 104, i: { A: [30, 18], B: [30, 48], C: [30, 84] }, g: [{ id: 'P', type: 'OR', x: 96, y: 14, in: ['A', 'B'] }, { id: 'X', type: 'AND', x: 180, y: 40, in: ['P', ['C', 160]] }], e: { P: 'A + B', X: '(A + B)C' }, w: [['The OR gate: A + B.', 'بوابة الـ OR: اكتب جمع A و B على خرجها.'], ['The AND multiplies the <b>whole sum</b> by C, so the sum needs brackets.', 'بوابة الـ AND بتضرب <b>الجمع كله</b> في C، يبقى لازم قوسين.']] },
    { t: "(A'B)'", h: 84, i: { A: [30, 20], B: [30, 60] }, g: [{ id: 'P', type: 'NOT', x: 82, y: 5, in: ['A'] }, { id: 'X', type: 'NAND', x: 166, y: 18, h: 42, in: ['P', 'B'] }], e: { P: "A'", X: "(A'B)'" }, w: [["The inverter: write A' on its output.", 'الـ inverter: اكتب A وعليها شرطة على خرجه.'], ["The NAND multiplies, then puts one bar over all of it. DeMorgan makes it A + B'.", `الـ NAND بتضرب وبعدين تحط شرطة على الكل. وبـ DeMorgan بتبقى ${B("A + B'")}.`]] }
  ];
  function ReadIn({ d, ar }) {
    const vs = Object.keys(d.i), N = 1 << vs.length, f = L.parse(d.e.X).ev, on = L.ones(d.e.X, vs), steps = [{ en: 'Start at the inputs and go from left to right. Name the output of each gate.', ar: 'ابدأ من المداخل وامشي من الشمال لليمين، وسمي خرج كل بوابة.' }, ...d.w.map(w => ({ en: w[0], ar: w[1] })), { en: `Fill the table: X = 1 in the rows ${on.join(', ')}.`, ar: `املا الجدول: الخرج بـ 1 في الصفوف ${B(on.join(', '))}.` }];
    const [i, ctl] = useSteps(steps.length, 2600);
    return html`<div className="fig-stage" style=${{ paddingTop: 0 }}><div className="lov4-w">
      <${Circuit} w=${310} h=${d.h} label=${'Circuit of ' + d.t} env=${{}} inputs=${d.i} gates=${d.g} hot=${i > 0 && i < 3 ? d.g[i - 1].id : null}>${d.g.slice(0, i).map((g, j) => { const o = L.gatePins({ ...g, n: g.in.length }).out; return html`<text key=${j} x=${o[0] + 4} y=${j ? o[1] + 25 : o[1] - 7} textAnchor="start" className="lok-hk">${d.e[g.id]}</text>`; })}<${Wire} pts=${[L.gatePins({ ...d.g[1], n: 2 }).out, [286, L.gatePins({ ...d.g[1], n: 2 }).out[1]]]} /><text x="292" y=${L.gatePins({ ...d.g[1], n: 2 }).out[1] + 5}>X</text></${Circuit}>
      <div className="lov4-hz" style=${{ gridTemplateColumns: `30px repeat(${N}, 28px)`, opacity: i === 3 ? 1 : .35 }}>${[...vs, 'X'].map(v => html`<${React.Fragment} key=${v}><span className="lov4-h">${v}</span>${Array.from({ length: N }, (_, r) => { const e = L.envOf(vs, r), z = v === 'X' ? +f(e) : e[v]; return html`<span key=${r} className=${v === 'X' && z ? 'lov4-1' : ''}>${v === 'X' && i < 3 ? ' ' : z}</span>`; })}</${React.Fragment}>`)}</div>
    </div></div><${Cap} en=${steps[i].en} ar=${steps[i].ar} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} />`;
  }
  function Read({ ar }) { const [k, setK] = useState(0);
    return html`<figure className="fig"><div className="fig-stage" style=${{ paddingBottom: 0 }}><div className="lov4-w"><${Chips} items=${READ.map((_, j) => (ar ? 'دايرة ' : 'Circuit ') + (j + 1))} on=${k} pick=${setK} /></div></div><${ReadIn} key=${k} d=${READ[k]} ar=${ar} /></figure>`; }

  window.FIGS = Object.assign(window.FIGS || {}, { 'lo-term': Term, 'lo-laws': Laws, 'lo-nine': Rules, 'lo-proof': Proof, 'lo-breakbar': Break, 'lo-fivetwo': TwoCirc, 'lo-picklaw': Pick([EX1, EX2], 10), 'lo-exlaw': Pick(PAST, 6), 'lo-readc': Read });
})();

/* ── part L5 ── */
// Logic Design visuals, Lecture 5 (standard forms and the Karnaugh map): AND/OR, OR/AND and NAND/NAND circuits, minterms and maxterms from a table you change, neighbours in a map,
// filling a map term by term, the grouping trainer (slides and book, don't cares, zeros for POS, exam maps) and the voting machine before and after.
// Every cell, group, term and minimum answer is computed here from the list of 1s; the trainer finds the shortest answers itself.
(function () {
  const { useState } = React;
  const { html, Cap } = window.FIGKIT, L = window.LOKIT; if (!L) return;
  const { Circuit, KMap, TruthTable } = L;
  const CSS = `
.lov5-w{ max-width:430px; margin:0 auto; color:var(--ink); }
.lov5-ch{ display:grid; gap:5px; margin:0 0 8px; direction:ltr; }
.lov5-ch button{ min-width:0; min-height:34px; padding:3px 2px; font:700 .82rem/1.15 var(--body); border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.lov5-ch button[aria-pressed="true"]{ background:var(--fig-s, var(--s-logic)); border-color:transparent; color:#fff; }
.lov5-ln{ margin:6px 0 0; text-align:center; direction:ltr; font:700 .98rem/1.45 var(--body); overflow-wrap:break-word; } .lov5-ln small{ font:600 .82rem/1.35 var(--body); color:var(--graphite); }
.lov5-ln.lov5-l{ text-align:left; font-size:.86rem; }
.lov5-msg{ margin:6px 0 0; font:600 .88rem/1.4 var(--body); text-align:center; min-height:2.8em; } .lov5-msg.lov5-rtl{ direction:rtl; font-family:"IBM Plex Sans Arabic", var(--body); font-weight:500; min-height:3em; }
.lov5-msg.lov5-good{ color:var(--ok); } .lov5-msg.lov5-bad{ color:var(--pen); }
.lov5-go{ display:flex; gap:7px; justify-content:center; margin:7px 0 0; flex-wrap:wrap; }
.lov5-km{ position:relative; margin:0 auto; } .lov5-km > svg.lov5-ovl{ position:absolute; inset:0; width:100%; height:100%; pointer-events:none; }
.lov5-sel{ fill:color-mix(in srgb, var(--hl) var(--hlp), transparent); stroke:var(--ink); stroke-width:2.4; } .lov5-nb{ fill:color-mix(in srgb, var(--ok) 24%, transparent); stroke:var(--ok); stroke-width:2.6; } .lov5-me{ fill:color-mix(in srgb, var(--fig-k, var(--k-logic)) 26%, transparent); stroke:var(--fig-k, var(--k-logic)); stroke-width:3; }
.lov5-nl .lok-hk{ visibility:hidden; } .lov5-ovl text{ fill:var(--fig-k, var(--k-logic)); font:600 14px var(--body); }
.lov5-tb{ display:grid; grid-template-columns:28px repeat(3, 24px) 44px minmax(62px,82px) minmax(86px,110px); justify-content:center; direction:ltr; font:600 13px/1.2 var(--mono); text-align:center; }
.lov5-tb > *{ border:.5px solid var(--line); min-height:23px; display:grid; place-items:center; background:var(--paper); color:var(--graphite); padding:0; } .lov5-tb > .lov5-h{ font:700 12px/1.1 var(--body); color:var(--ink); background:color-mix(in srgb, var(--fig-k, var(--k-logic)) 15%, var(--paper)); }
.lov5-tb > button{ font:800 14px/1 var(--mono); cursor:pointer; border:1.5px solid var(--graphite); border-radius:5px; } .lov5-tb > button[aria-pressed="true"]{ color:var(--ok); border-color:var(--ok); } .lov5-tb > .lov5-on{ color:var(--ok); font-weight:800; } .lov5-tb > .lov5-of{ color:var(--pen); font-weight:800; }
.lov5-tm{ display:flex; justify-content:center; gap:5px; flex-wrap:wrap; direction:ltr; margin:0 0 4px; font:700 1rem/1.3 var(--body); } .lov5-tm span{ padding:2px 6px; border-radius:7px; border:1.5px solid transparent; } .lov5-tm .lov5-now{ border-color:var(--fig-k, var(--k-logic)); background:color-mix(in srgb, var(--fig-k, var(--k-logic)) 12%, var(--paper)); } .lov5-tm .lov5-done{ color:var(--ok); }
`;
  if (!document.getElementById('lov5-css')) { const s = document.createElement('style'); s.id = 'lov5-css'; s.textContent = CSS; document.head.appendChild(s); }
  const T = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`, B = s => `<bdi dir="ltr" style="white-space:nowrap">${s}</bdi>`;
  const Chips = ({ items, on, pick, cols }) => html`<div className="lov5-ch" style=${{ gridTemplateColumns: `repeat(${cols || items.length}, minmax(0,1fr))` }}>${items.map((s, j) => html`<button key=${j} aria-pressed=${String(on === j)} onClick=${() => pick(j)}>${s}</button>`)}</div>`;
  const Frame = ({ children, en, a, ar }) => html`<figure className="fig"><div className="fig-stage"><div className="lov5-w">${children}</div></div>${en && html`<${Cap} en=${en} ar=${a} showAr=${ar} />`}</figure>`;
  const Msg = ({ ar, m }) => html`<p className=${'lov5-msg' + (ar ? ' lov5-rtl' : '') + (m[2] === 1 ? ' lov5-good' : m[2] === 0 ? ' lov5-bad' : '')} aria-live="polite">${T(ar ? m[1] : m[0])}</p>`;

  /* ── maps ── */
  const GR = { 1: [0, 1], 2: [0, 1, 3, 2] }, bin = (k, n) => L.bits(k, n).join('');
  const place = (side, top) => { const V = (side + top).split('').sort(), n = V.length, P = {}, at = (r, c) => { const e = {}; side.split('').forEach((v, i) => { e[v] = (r >> (side.length - 1 - i)) & 1; }); top.split('').forEach((v, i) => { e[v] = (c >> (top.length - 1 - i)) & 1; }); return V.reduce((s, v) => s * 2 + e[v], 0); };
    GR[side.length].forEach((r, i) => GR[top.length].forEach((c, j) => { P[at(r, c)] = [i, j]; })); const cw = top.length > 1 ? 50 : 60; return { V, n, P, cw, w: 52 + (1 << top.length) * cw + 14, h: 42 + (1 << side.length) * 38 + 12 }; };
  // the kit's map with marked cells on top. marks: [[cells, class]..], names: other names for the two labels
  function Map({ side, top, marks = [], names, ...p }) { const g = place(side, top);
    return html`<div className=${'lov5-km' + (names ? ' lov5-nl' : '')} style=${{ maxWidth: Math.round(g.w * 1.2) + 'px' }}><${KMap} side=${side} top=${top} ...${p} /><svg className="lov5-ovl" viewBox=${`0 0 ${g.w} ${g.h}`} aria-hidden="true">
      ${marks.map(([cs, cl]) => cs.map(k => html`<rect key=${cl + k} className=${cl} x=${52 + g.P[k][1] * g.cw + 2} y=${42 + g.P[k][0] * 38 + 2} width=${g.cw - 4} height="34" rx="5" />`))}${names && html`<g><text x="50" y="17" textAnchor="middle">${names[1]}</text><text x="23" y="39" textAnchor="middle">${names[0]}</text></g>`}</svg></div>`; }
  // every legal group of an n-variable map inside the allowed cells, then the shortest sets of groups that cover all the wanted cells
  function solveMap(n, want, dc) { const ok = new Set([...want, ...dc]), all = [], N = 1 << n;
    for (let care = 0; care < N; care++) for (let val = 0; val < N; val++) { if (val & ~care) continue; const cs = []; for (let k = 0; k < N; k++) if ((k & care) === val) cs.push(k); if (cs.every(k => ok.has(k))) all.push(cs); }
    const primes = all.filter(a => !all.some(b => b.length > a.length && a.every(k => b.includes(k)))).filter(a => a.some(k => want.includes(k))), cost = a => a.reduce((s, g) => s + n - Math.log2(g.length), 0); let best = [], bn = 99, bc = 999;
    const go = (left, used) => { if (used.length > bn) return; if (!left.length) { const c = cost(used); if (used.length < bn || c < bc) { best = []; bn = used.length; bc = c; } if (used.length === bn && c === bc) best.push(used); return; } primes.filter(p => p.includes(left[0])).forEach(p => go(left.filter(k => !p.includes(k)), used.concat([p]))); };
    go([...want].sort((a, b) => primes.filter(p => p.includes(a)).length - primes.filter(p => p.includes(b)).length), []); return { all, primes, best, bn, bc }; }
  const lit = (cells, V, pos) => { const n = V.length, k = V.map((v, i) => { const b = new Set(cells.map(c => (c >> (n - 1 - i)) & 1)); return b.size === 1 ? [v, [...b][0]] : null; }).filter(Boolean); return pos ? k.map(([v, b]) => v + (b ? "'" : '')) : k.map(([v, b]) => v + (b ? '' : "'")); };
  const termOf = (cells, V, pos) => { const k = lit(cells, V, pos); return !k.length ? (pos ? '0' : '1') : pos ? (k.length > 1 ? '(' + k.join(' + ') + ')' : k[0]) : k.join(''); };

  /* ── section 0: SOP, POS and NAND/NAND on the same switches ── */
  const FORMS = [
    { t: 'SOP: AND/OR', f: 'AB + BCD + AC', g: ['AND', 'OR'], en: '<b>AND gates first, one OR last.</b> One AND gate for each product term. X is 1 when at least one AND gives 1.', ar: '<b>الـ AND الأول والـ OR في الآخر.</b> بوابة AND لكل product term. الخرج 1 لو AND واحدة على الأقل طلعت 1.' },
    { t: 'POS: OR/AND', f: '(A + B)(B + C + D)(A + C)', g: ['OR', 'AND'], en: '<b>OR gates first, one AND last.</b> One OR gate for each sum term. X is 0 when at least one OR gives 0.', ar: '<b>الـ OR الأول والـ AND في الآخر.</b> بوابة OR لكل sum term. الخرج 0 لو OR واحدة على الأقل طلعت 0.' },
    { t: 'NAND/NAND', f: 'AB + BCD + AC', g: ['NAND', 'NAND'], en: 'The <b>same SOP</b> with NAND gates only: the last NAND acts as a negative-OR and the inversions cancel.', ar: '<b>نفس الـ SOP</b> بس كله NAND: الأخيرة بتشتغل negative-OR، والانعكاسات بتلغي بعض.' }];
  const formGates = ([a, b]) => [{ id: 'P', type: a, x: 146, y: 9, w: 44, in: ['A', ['B', 86]] }, { id: 'Q', type: a, x: 146, y: 63, w: 44, h: 46, in: [['B', 86], ['C', 102], ['D', 118]] }, { id: 'R', type: a, x: 146, y: 125, w: 44, in: [['A', 70], ['C', 102]] }, { id: 'X', type: b, x: 212, y: 63, w: 42, h: 46, in: [['P', 206], ['Q', 204], ['R', 206]] }];
  function AndOr({ ar }) {
    const [k, setK] = useState(0), [e, setE] = useState({ A: 1, B: 1, C: 0, D: 0 }), d = FORMS[k];
    return html`<${Frame} ar=${ar} en=${d.en} a=${d.ar}><${Chips} items=${FORMS.map(x => x.t)} on=${k} pick=${setK} /><p className="lov5-ln">X = ${d.f}</p>
      <${Circuit} w=${314} h=${172} label=${d.t + ' circuit of ' + d.f} env=${e} onInput=${n => setE({ ...e, [n]: 1 - e[n] })} outs=${['X']} inputs=${{ A: [30, 18.5], B: [30, 58], C: [30, 98], D: [30, 145] }} gates=${formGates(d.g)} /></${Frame}>`;
  }

  /* ── section 4: change the outputs, and both standard forms rewrite themselves ── */
  const V3 = ['A', 'B', 'C'], PRE = [['Lecture', [3, 4, 6, 7]], ['Voting', [3, 5, 6, 7]], ['Clear', []]];
  function MinMax({ ar }) {
    const [on, setOn] = useState([3, 4, 6, 7]), off = [0, 1, 2, 3, 4, 5, 6, 7].filter(k => !on.includes(k)), m = k => termOf([k], V3), M = k => termOf([k], V3, true);
    return html`<${Frame} ar=${ar} en="Tap an output. A row with <b>1</b> gives a minterm to the SOP; a row with <b>0</b> gives a maxterm to the POS." a="دوس على أي خرج. الصف اللي بـ <b>1</b> بيدي minterm للـ SOP، والصف اللي بـ <b>0</b> بيدي maxterm للـ POS.">
      <${Chips} items=${PRE.map(x => x[0])} pick=${j => setOn(PRE[j][1])} on=${PRE.findIndex(x => x[1].join() === on.join())} />
      <div className="lov5-tb">${['', 'A', 'B', 'C', 'Y', 'minterm', 'maxterm'].map((s, i) => html`<span key=${'h' + i} className="lov5-h">${s}</span>`)}${Array.from({ length: 8 }, (_, k) => { const y = on.includes(k); return html`<${React.Fragment} key=${k}><span>${k}</span>${L.bits(k, 3).map((b, i) => html`<span key=${i}>${b}</span>`)}<button aria-pressed=${String(y)} aria-label=${`Row ${k}: output ${+y}`} onClick=${() => setOn(y ? on.filter(x => x !== k) : on.concat(k).sort((a, b) => a - b))}>${+y}</button><span className=${y ? 'lov5-on' : ''}>${m(k)}</span><span className=${y ? '' : 'lov5-of'}>${M(k).slice(1, -1).replace(/ /g, '')}</span></${React.Fragment}>`; })}</div>
      <p className="lov5-ln lov5-l"><span style=${{ color: 'var(--ok)' }}>SOP = ${on.length ? `Σ(${on.join(', ')}) = ` + on.map(m).join(' + ') : '0'}</span></p>
      <p className="lov5-ln lov5-l"><span style=${{ color: 'var(--pen)' }}>POS = ${off.length ? `Π(${off.join(', ')}) = ` + off.map(M).join('') : '1'}</span></p></${Frame}>`;
  }

  /* ── section 5: who are the neighbours of a cell? ── */
  function Adj({ ar }) {
    const [n, setN] = useState(1), [k, setK] = useState([2, 0]), side = n ? 'AB' : 'A', top = n ? 'CD' : 'BC', c = k[n], w = n ? 4 : 3, nb = Array.from({ length: w }, (_, i) => c ^ (1 << (w - 1 - i))), P = place(side, top).P;
    const far = nb.filter(x => Math.abs(P[x][0] - P[c][0]) + Math.abs(P[x][1] - P[c][1]) > 1), show = x => { const d = c ^ x; return [...bin(x, w)].map((b, i) => (d >> (w - 1 - i)) & 1 ? `<b style="color:var(--pen)">${b}</b>` : b).join(''); };
    return html`<${Frame} ar=${ar} en=${`Cell ${c} = ${bin(c, w)} has <b>${w} neighbours</b>. Each one changes <b>one</b> bit. ${far.length ? `Over the edge: ${far.join(', ')}.` : 'None of them is over the edge.'} Diagonal cells never count.`} a=${`الخلية ${c} وهي ${B(bin(c, w))} ليها <b>${w} جيران</b>، وكل واحد بيغير bit <b>واحدة</b>. ${far.length ? `اللي من الناحية التانية: ${B(far.join(', '))}.` : 'ومفيش حد منهم من الناحية التانية.'} والقطر عمره ما بيتحسب.`}>
      <${Chips} items=${ar ? ['3 متغيرات', '4 متغيرات'] : ['3 variables', '4 variables']} on=${n} pick=${setN} />
      <${Map} side=${side} top=${top} zeros=${false} num=${true} onCell=${x => setK(n ? [k[0], x] : [x, k[1]])} marks=${[[[c], 'lov5-me'], [nb, 'lov5-nb']]} label="Tap a cell to see its neighbours" />
      <p className="lov5-ln" style=${{ fontFamily: 'var(--mono)' }}>${bin(c, w)}: ${T(nb.map(show).join(', '))}</p></${Frame}>`;
  }

  /* ── section 5: fill a map from an expression, term by term ── */
  const FILL = [{ t: '3 variables', side: 'A', top: 'BC', s: ["A'B'C", "AB'C'", 'ABC'] }, { t: '4 variables', side: 'AB', top: 'CD', s: ["AB'C", "A'B'", "ABC'D"] }, { t: 'short terms', side: 'AB', top: 'CD', s: ['B', "A'C", "AC'D"] }];
  function Fill({ ar }) {
    const [k, setK] = useState(1), [st, setSt] = useState({ got: [], i: 0, m: null }), d = FILL[k], { V, n } = place(d.side, d.top), cells = t => L.ones(t, V), done = st.i >= d.s.length, t = d.s[st.i], need = done ? [] : cells(t), left = need.filter(c => !st.got.includes(c));
    const start = j => { setK(j); setSt({ got: [], i: 0, m: null }); };
    const skip = (got, i) => { while (i < d.s.length && cells(d.s[i]).every(c => got.includes(c))) i++; return i; };
    const tap = c => { if (done) return; const e = L.envOf(V, c), bad = t.match(/[A-Z]'?/g).find(q => L.parse(q).ev(e) !== 1);
      if (bad) { setSt({ ...st, m: [`Cell ${c} is ${bin(c, n)}: ${bad[0]} = ${e[bad[0]]}, but ${t} needs ${bad[0]} = ${1 - e[bad[0]]}.`, `الخلية ${c} هي ${B(bin(c, n))}: فيها ${B(bad[0] + ' = ' + e[bad[0]])}، و ${B(t)} محتاج ${B(bad[0] + ' = ' + (1 - e[bad[0]]))}.`, 0] }); return; }
      if (st.got.includes(c)) { setSt({ ...st, m: ['That cell already holds a 1. One 1 is enough.', 'الخلية دي فيها 1 خلاص. واحد يكفي.'] }); return; }
      const got = st.got.concat(c), i = skip(got, st.i), more = need.filter(x => !got.includes(x)).length; setSt({ got, i, m: more ? [`Right. ${t} still has ${more} more.`, `صح. ${B(t)} لسه له ${more} كمان.`, 1] : [`${t} is finished: it fills ${need.length} cell${need.length > 1 ? 's' : ''}.`, `كده ${B(t)} خلص: ملا ${need.length} ${need.length > 1 ? 'خلايا' : 'خلية'}.`, 1] }); };
    const miss = done ? 0 : n - t.match(/[A-Z]/g).length;
    const m = done ? [`<b>Map ready:</b> 1s in ${[...st.got].sort((a, b) => a - b).join(', ')}. Put 0 everywhere else.`, `<b>الخريطة جاهزة:</b> الوحايد في ${B([...st.got].sort((a, b) => a - b).join(', '))}، وباقي الخلايا أصفار.`, 1] : st.m || [`Tap every cell where ${t} = 1. ${miss ? `${miss} variable${miss > 1 ? 's are' : ' is'} missing, so ${1 << miss} cells.` : 'No variable is missing, so 1 cell.'}`, `دوس على كل خلية فيها ${B(t + ' = 1')}. ${miss ? `ناقصه ${miss} متغير، يبقى ${1 << miss} خلايا.` : 'مفيش متغير ناقص، يبقى خلية واحدة.'}`];
    return html`<${Frame}><${Chips} items=${FILL.map(x => x.t)} on=${k} pick=${start} />
      <div className="lov5-tm">${d.s.map((x, j) => html`<span key=${j} className=${j < st.i ? 'lov5-done' : j === st.i ? 'lov5-now' : ''}>${j ? '+ ' : ''}${x}${j < st.i ? ' ✓' : ''}</span>`)}</div>
      <${Map} side=${d.side} top=${d.top} f=${st.got} zeros=${done} num=${true} onCell=${tap} label="Tap the cells of the term" /><${Msg} ar=${ar} m=${m} />
      <div className="lov5-go"><button className="fig-btn" disabled=${done} onClick=${() => { const got = st.got.concat(left); setSt({ got, i: skip(got, st.i), m: null }); }}>${ar ? 'املا الـ term ده' : 'Fill this term'}</button><button className="fig-btn" onClick=${() => start(k)}>${ar ? 'من الأول' : 'Start again'}</button></div></${Frame}>`;
  }

  /* ── sections 7, 8, 9 and 12: circle the groups yourself. Each circle is judged by the four rules ── */
  // side and top as printed in the slides and the book; one: the cells with 1, x: don't cares, zero: group the 0s
  const SLIDES = [
    { t: 'Slide, 3 inputs', side: 'C', top: 'AB', one: [2, 3, 6] }, { t: 'Slide, 4 inputs', side: 'CD', top: 'AB', one: [0, 2, 3, 5, 6, 7, 8, 9, 10] },
    { t: 'Book 3-24', side: 'AB', top: 'CD', one: [2, 3, 4, 5, 6, 7, 9, 12, 13, 14, 15] }, { t: 'Book 3-26', side: 'A', top: 'BC', one: [0, 1, 3, 4, 5] }, { t: 'Book 3-27', side: 'AB', top: 'CD', one: [0, 2, 3, 4, 6, 8, 10, 11, 12, 14] }];
  const BCDX = [10, 11, 12, 13, 14, 15];
  const DONT = [{ t: 'Slide', side: 'CD', top: 'AB', one: [0, 2, 3, 6, 7, 8, 9], x: [5, 10, 11, 12, 13, 14, 15] }, { t: 'BCD 7, 8, 9', side: 'AB', top: 'CD', one: [7, 8, 9], x: BCDX }, { t: 'Segment a', side: 'AB', top: 'CD', one: [0, 2, 3, 5, 6, 7, 8, 9], x: BCDX }, { t: 'Segment G (exam)', side: 'AB', top: 'CD', one: [2, 3, 4, 5, 6, 8, 9], x: BCDX }];
  const rest = (n, z) => Array.from({ length: 1 << n }, (_, k) => k).filter(k => !z.includes(k));
  const ZERO = [{ t: 'Book 3-30', side: 'A', top: 'BC', one: rest(3, [0, 1, 2, 3, 6]), zero: 1 }, { t: 'Book 3-31', side: 'AB', top: 'CD', one: rest(4, [0, 2, 4, 8, 9, 12]), zero: 1 }, { t: 'Book 3-32', side: 'AB', top: 'CD', one: rest(4, [1, 2, 3, 4, 9, 12]), zero: 1 }];
  const cnt = k => L.bits(k, 4).reduce((a, b) => a + b, 0), pick4 = f => Array.from({ length: 16 }, (_, k) => k).filter(f), prime = k => k > 1 && ![2, 3].some(d => k > d && k % d === 0);
  const EXAM = [{ t: 'Prime number', side: 'AB', top: 'CD', one: pick4(prime) }, { t: 'Half or more', side: 'AB', top: 'CD', one: pick4(k => cnt(k) >= 2) }, { t: 'Majority of 4', side: 'AB', top: 'CD', one: pick4(k => cnt(k) > 2) }, { t: 'Majority of 3', side: 'A', top: 'BC', one: [3, 5, 6, 7] }, { t: 'Less than 3', side: 'A', top: 'BC', one: [0, 1, 2] }, { t: 'X ≥ Y', side: 'AB', top: 'CD', one: pick4(k => (k >> 2) >= (k & 3)), names: ['X', 'Y'], ren: { A: 'X1', B: 'X0', C: 'Y1', D: 'Y0' } }];
  function judge(d, S, V, n, want, sel, groups) { const x = d.x || [], w = d.zero ? '0' : '1', bad = sel.find(k => !want.includes(k) && !x.includes(k));
    if (!sel.length) return ['Tap the cells of one group first.', 'دوس الأول على خلايا مجموعة واحدة.', 0];
    if (bad !== undefined) return [`Cell ${bad} holds a ${d.zero ? 1 : 0}. A circle contains only ${w}s${x.length ? ' and Xs' : ''}.`, `الخلية ${bad} فيها ${d.zero ? 1 : 0}. الدايرة جواها ${d.zero ? 'أصفار' : 'وحايد'}${x.length ? ' أو X' : ''} بس.`, 0];
    if (sel.length & (sel.length - 1)) return [`${sel.length} cells. A group has 1, 2, 4, 8 or 16.`, `دول ${sel.length} خلايا. المجموعة بتبقى ${B('1, 2, 4, 8')} أو 16.`, 0];
    if (!L.groupTerm(sel, V)) return ['These cells do not make one rectangle, even over the edges.', 'الخلايا دي مش مستطيل واحد، حتى لو لفينا من الأطراف.', 0];
    if (sel.every(k => x.includes(k))) return ['Only Xs. Never make a group of don\'t cares only.', 'كلها X. ماتعملش مجموعة كلها don\'t care.', 0];
    const big = S.all.filter(g => g.length > sel.length && sel.every(k => g.includes(k))).sort((a, b) => b.length - a.length)[0];
    if (big) return [`Legal, but <b>not the largest</b>: it can grow to ${big.length} cells.`, `مسموح، بس <b>مش أكبر حاجة</b>: ممكن تبقى ${big.length} خلايا.`, 0];
    if (groups.some(g => g.length === sel.length && g.every(k => sel.includes(k)))) return ['You already circled this one.', 'دي متعلّم عليها قبل كده.', 0]; return null; }
  const Trainer = (LIST, cols, cap) => function ({ ar }) {
    const [k, setK] = useState(0), [gs, setGs] = useState([]), [sel, setSel] = useState([]), [m, setM] = useState(null), d = LIST[k], { V, n } = place(d.side, d.top), want = d.zero ? rest(n, d.one) : d.one, x = d.x || [], S = solveMap(n, want, x);
    const nm = s => d.ren ? s.replace(/[A-D]/g, c => d.ren[c]) : s, term = g => nm(termOf(g, V, d.zero)), left = want.filter(c => !gs.some(g => g.includes(c))), cost = gs.reduce((s, g) => s + n - Math.log2(g.length), 0);
    const reset = j => { setK(j); setGs([]); setSel([]); setM(null); };
    const circle = () => { const bad = judge(d, S, V, n, want, sel, gs); if (bad) { setM(bad); return; } const gone = V.filter((v, i) => new Set(sel.map(c => (c >> (n - 1 - i)) & 1)).size > 1).map(nm);
      setM([`<b>${term(sel)}</b>. ${gone.length ? gone.join(', ') + (gone.length > 1 ? ' change' : ' changes') + ' inside the circle, so out.' : 'Nothing changes, so all the letters stay.'}`, `الناتج ${B('<b>' + term(sel) + '</b>')}. ${gone.length ? `جوه الدايرة ${B(gone.join(', '))} بيتغير فبيخرج.` : 'مفيش حاجة بتتغير، فكل الحروف باقية.'}`, 1]); setGs(gs.concat([sel])); setSel([]); };
    const over = left.length === 0, min = over && gs.length === S.bn && cost === S.bc, extra = over && !min ? gs.findIndex((g, i) => g.filter(c => want.includes(c)).every(c => gs.some((h, j) => j !== i && h.includes(c)))) : -1;
    const msg = over ? (min ? [`<b>Minimum ${d.zero ? 'POS' : 'SOP'} reached</b> with ${gs.length} group${gs.length > 1 ? 's' : ''}.${S.best.length > 1 ? ' Another answer of the same length exists.' : ''}`, `<b>وصلت لأقصر ${d.zero ? 'POS' : 'SOP'}</b> بعدد ${gs.length} مجموعات.${S.best.length > 1 ? ' وفيه إجابة تانية بنفس الطول.' : ''}`, 1] : [`All covered, but it can be shorter.${extra >= 0 ? ` <b>${term(gs[extra])}</b> is redundant: every cell is already covered.` : ` ${S.bn} groups are enough.`}`, `كله متغطي، بس فيه أقصر.${extra >= 0 ? ` المجموعة ${B('<b>' + term(gs[extra]) + '</b>')} زيادة، خلاياها متغطية من غيرها.` : ` كفاية ${S.bn} مجموعات.`}`, 0])
      : m || [`Tap cells, then <b>Circle it</b>. ${left.length} ${d.zero ? '0' : '1'}s are not covered yet.`, `دوس على الخلايا وبعدين <b>علّم عليها</b>. لسه ${left.length} ${d.zero ? 'أصفار' : 'وحايد'} مش متغطيين.`];
    return html`<${Frame} en=${cap && cap[0]} a=${cap && cap[1]} ar=${ar}><${Chips} items=${LIST.map(q => q.t)} on=${k} pick=${reset} cols=${cols} />
      <${Map} side=${d.side} top=${d.top} f=${d.one} dc=${x} groups=${gs} num=${true} names=${d.names} marks=${[[sel, 'lov5-sel']]} onCell=${c => { setSel(sel.includes(c) ? sel.filter(q => q !== c) : sel.concat(c)); setM(null); }} label=${'Karnaugh map: ' + d.t} />
      <p className="lov5-ln" style=${{ minHeight: '1.45em' }}>Y = ${gs.length ? gs.map((g, i) => html`<span key=${i}>${i && !d.zero ? ' + ' : ''}<span style=${{ color: L.groupColors[i % 6] }}>${term(g)}</span></span>`) : '?'}</p>
      <${Msg} ar=${ar} m=${msg} />
      <div className="lov5-go"><button className="fig-btn solid" onClick=${circle}>${ar ? 'علّم عليها' : 'Circle it'}</button><button className="fig-btn" disabled=${!gs.length && !sel.length} onClick=${() => { if (sel.length) setSel([]); else setGs(gs.slice(0, -1)); setM(null); }}>${ar ? 'رجوع' : 'Undo'}</button><button className="fig-btn" onClick=${() => { setGs(S.best[0]); setSel([]); setM(null); }}>${ar ? 'ورّيني' : 'Show me'}</button></div></${Frame}>`;
  };

  /* ── section 10: the voting machine before and after the K-map ── */
  const VB = [{ id: 'NA', type: 'NOT', x: 62, y: 38, w: 22, h: 20, in: [['A', 50]] }, { id: 'NB', type: 'NOT', x: 62, y: 98, w: 22, h: 20, in: [['B', 50]] }, { id: 'NC', type: 'NOT', x: 62, y: 158, w: 22, h: 20, in: [['C', 50]] },
    { id: 'P', type: 'AND', x: 178, y: 6, w: 42, h: 38, in: [['NA', 108], ['B', 120], ['C', 144]] }, { id: 'Q', type: 'AND', x: 178, y: 60, w: 42, h: 38, in: [['A', 98], ['NB', 132], ['C', 144]] }, { id: 'R', type: 'AND', x: 178, y: 114, w: 42, h: 38, in: [['A', 98], ['B', 120], ['NC', 158]] }, { id: 'S', type: 'AND', x: 178, y: 168, w: 42, h: 38, in: [['A', 98], ['B', 120], ['C', 144]] },
    { id: 'Y', type: 'OR', x: 236, y: 78, w: 40, h: 56, in: [['P', 231], ['Q', 226], ['R', 226], ['S', 231]] }];
  const VA = [{ id: 'P', type: 'AND', x: 140, y: 9, w: 42, h: 34, in: [['B', 90], ['C', 106]] }, { id: 'Q', type: 'AND', x: 140, y: 59, w: 42, h: 34, in: [['A', 74], ['C', 106]] }, { id: 'R', type: 'AND', x: 140, y: 109, w: 42, h: 34, in: [['A', 74], ['B', 90]] }, { id: 'Y', type: 'OR', x: 212, y: 53, w: 42, h: 46, in: [['P', 202], ['Q', 196], ['R', 202]] }];
  function Vote({ ar }) {
    const [k, setK] = useState(0), [e, setE] = useState({ A: 1, B: 0, C: 1 }), n = e.A + e.B + e.C, y = L.parse('BC + AC + AB').ev(e), flip = v => setE({ ...e, [v]: 1 - e[v] });
    return html`<${Frame} ar=${ar} en=${`${n} of 3 vote yes: Y = ${y}. ${k ? '<b>4 gates</b> and no inverter, the same result in every row.' : '<b>8 gates</b>: 3 inverters, 4 ANDs (one for each minterm) and 1 OR.'}`} a=${`صوّت ${n} من 3 بنعم، يبقى ${B('Y = ' + y)}. ${k ? '<b>4 بوابات</b> من غير أي inverter، ونفس النتيجة في كل صف.' : '<b>8 بوابات</b>: 3 inverters و 4 AND (واحدة لكل minterm) و OR واحدة.'}`}>
      <${Chips} items=${ar ? ['قبل الـ K-map', 'بعد الـ K-map'] : ['Before the K-map', 'After the K-map']} on=${k} pick=${setK} /><p className="lov5-ln" style=${{ fontSize: k ? '.98rem' : '.88rem' }}>Y = ${k ? 'BC + AC + AB' : "A'BC + AB'C + ABC' + ABC"}</p>
      ${k ? html`<${Circuit} key="a" w=${314} h=${152} label="Three AND gates and one OR gate" env=${e} onInput=${flip} outs=${['Y']} inputs=${{ A: [30, 26], B: [30, 76], C: [30, 126] }} gates=${VA} />` : html`<${Circuit} key="b" w=${330} h=${212} label="Three inverters, four AND gates and one OR gate" env=${e} onInput=${flip} outs=${['Y']} inputs=${{ A: [30, 20], B: [30, 80], C: [30, 140] }} gates=${VB} />`}</${Frame}>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'lo-andor': AndOr, 'lo-minmax': MinMax, 'lo-adjacent': Adj, 'lo-fillmap': Fill, 'lo-groupit': Trainer(SLIDES, 3), 'lo-dontcare': Trainer(DONT, 2), 'lo-zeros': Trainer(ZERO, 3), 'lo-vote': Vote, 'lo-exammaps': Trainer(EXAM, 3) });
})();

/* ── part L6 ── */
// Logic Design visuals, Lecture 6 (adders and comparators): four circuits to judge by the rules of combinational composition, a live half-adder, the full-adder in two circuits,
// the 4-bit adder with the walking carry, the adder-subtractor, the equality comparator, the magnitude comparison from the highest bit, ripple against look-ahead carry.
// Every sum, carry and output is computed here from the bits.
(function () {
  const { useState } = React, { html, useSteps, Cap, Bar } = window.FIGKIT || {}, K = window.LOKIT; if (!html || !K) return;
  const { Svg, Txt, Wire, Gate, gatePins, Circuit, Block, blockPins, Lamp, SvgSwitch, Switches, Timing, TruthTable, bits } = K;
  const CSS = `
.lov6-w{ max-width:440px; margin:0 auto; color:var(--ink); }
.lov6-ch{ display:flex; gap:5px; margin:0 0 7px; }
.lov6-ch button{ flex:1 1 0; min-width:0; font:600 .8rem/1.15 var(--body); min-height:34px; padding:3px 2px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.lov6-ch button[aria-pressed="true"]{ background:var(--fig-s, var(--s-logic)); border-color:transparent; color:#fff; }
.lov6-tb{ padding:12px 14px 0; }
.lov6-msg{ margin:7px 0 0; text-align:center; font:600 .92rem/1.4 var(--body); min-height:2.8em; } .lov6-msg.lov6-rtl{ direction:rtl; font-family:"IBM Plex Sans Arabic", var(--body); font-weight:500; min-height:3em; }
.lov6-out{ margin:6px 0 0; text-align:center; font:700 1rem/1.4 var(--mono); }
.lov6-go{ display:flex; gap:8px; justify-content:center; margin:8px 0 0; flex-wrap:wrap; }
.lov6-go .fig-btn[aria-pressed="true"]{ border-color:var(--fig-k, var(--k-logic)); box-shadow:0 0 0 1.5px var(--fig-k, var(--k-logic)); }
.lov6-w text.lov6-b{ font-weight:800; } .lov6-w text.lov6-r{ fill:var(--pen); }
.lov6-red{ fill:none; stroke:var(--pen); stroke-width:2.6; stroke-linejoin:round; }
.lov6-ripple text{ font-size:15px; }
.lov6-eq{ font:600 13px/1.6 var(--mono); margin:8px 0 0; text-align:center; min-height:3.2em; }
`;
  if (!document.getElementById('lov6-css')) { const s = document.createElement('style'); s.id = 'lov6-css'; s.textContent = CSS; document.head.appendChild(s); }
  const T = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;
  const L = s => `<bdi dir="ltr" style="white-space:nowrap">${s}</bdi>`;
  const Chips = ({ items, on, pick, label }) => html`<div className="lov6-ch" role="group" aria-label=${label || 'Examples'}>${items.map((s, j) => html`<button key=${j} aria-pressed=${String(on === j)} onClick=${() => pick(j)}>${T(s)}</button>`)}</div>`;
  const Msg = ({ ar, en, a }) => html`<p className=${'lov6-msg' + (ar ? ' lov6-rtl' : '')} aria-live="polite">${T(ar ? a : en)}</p>`;
  const Stage = ({ children }) => html`<div className="fig-stage"><div className="lov6-w" dir="ltr">${children}</div></div>`;
  // examples on top; every example starts its own steps
  const Tabbed = (items, In) => function ({ ar }) { const [k, setK] = useState(0), nm = x => ar && x.ta || x.t;
    return html`<figure className="fig"><div className="lov6-w lov6-tb" dir="ltr"><${Chips} items=${items.map(nm)} on=${k} pick=${setK} /></div><${In} key=${k} d=${items[k]} ar=${ar} /></figure>`; };

  /* ── section 1: is this circuit combinational? Say it first, then see the rule ── */
  const AOI = ({ mode }) => { const a = { type: 'AND', x: 84, y: 17, n: 2 }, b = { type: 'AND', x: 84, y: 83, n: 2 }, o = { type: 'OR', x: 176, y: 50, n: 2 }, A = gatePins(a), B = gatePins(b), O = gatePins(o), top = mode === 'loop';
    const inp = (p, n) => html`<g key=${n}><${Wire} pts=${[[46, p[1]], p]} /><${Txt} x=${38} y=${p[1] + 5} a="end">${n}</${Txt}></g>`;
    return html`<${Svg} w=${300} h=${138} label="The circuit of this example">
      ${!top && inp(A.ins[0], 'A')}${inp(A.ins[1], 'B')}${mode !== 'ff' && inp(B.ins[0], 'C')}${mode !== 'ff' && inp(B.ins[1], 'D')}
      ${mode === 'tied' ? html`<g><${Wire} pts=${[A.out, [160, A.out[1]], [160, 69], [214, 69]]} /><${Wire} pts=${[B.out, [160, B.out[1]], [160, 69]]} /><circle cx="160" cy="69" r="13" className="lov6-red" /><${Txt} x=${220} y=${74} a="start">X</${Txt}></g>`
        : mode === 'ff' ? html`<g><${Wire} pts=${[A.out, [164, A.out[1]], [164, 53.5]]} /><${Block} x=${180} y=${36} w=${58} h=${70} title="" left=${[{ t: 'D' }, { t: '', clk: 1 }]} right=${[{ t: 'Q' }, null]} /><${Txt} x=${160} y=${93} a="end" s=${14}>CLK</${Txt}></g>`
        : html`<g><${Wire} pts=${[A.out, [156, A.out[1]], [156, O.ins[0][1]], O.ins[0]]} /><${Wire} pts=${[B.out, [156, B.out[1]], [156, O.ins[1][1]], O.ins[1]]} /><${Wire} pts=${[O.out, [O.out[0] + 34, O.out[1]]]} /><${Gate} ...${o} stub=${0} /><${Txt} x=${O.out[0] + 40} y=${O.out[1] + 5} a="start">X</${Txt}></g>`}
      ${top && html`<g><path className="lov6-red" d=${`M${O.out[0] + 16} ${O.out[1]}V6H54V${A.ins[0][1]}H${A.ins[0][0]}`} /><circle cx=${O.out[0] + 16} cy=${O.out[1]} r="4" fill="var(--pen)" /></g>`}
      <${Gate} ...${a} stub=${0} />${mode !== 'ff' && html`<${Gate} ...${b} stub=${0} />`}</${Svg}>`; };
  const RULES = [
    { m: 'ok', y: 1, en: 'Combinational: gates only, one output for each wire, and nothing returns.', ar: 'الدايرة combinational: بوابات بس، وكل سلك جايله خرج واحد، ومفيش حاجة راجعة.' },
    { m: 'loop', y: 0, en: 'Not combinational: the output returns to an input. This is a <b>cyclic path</b> (feedback).', ar: 'مش combinational: الخرج راجع لمدخل، وده <b>cyclic path</b> يعني feedback.' },
    { m: 'tied', y: 0, en: 'Not allowed: this node connects to <b>two outputs</b>. One could give 1 and the other 0 ‡.', ar: 'ممنوع: النقطة دي جايلها <b>خرجين</b>. ممكن واحد يطلع 1 والتاني 0 ‡.' },
    { m: 'ff', y: 0, en: 'Not combinational: one element, the flip-flop, has <b>memory</b>. Every element must be combinational.', ar: 'مش combinational: فيها flip-flop وده عنده <b>memory</b>. ولازم كل عنصر يكون combinational.' }];
  function Combi({ ar }) { const [k, setK] = useState(0), [say, setSay] = useState({}), d = RULES[k], s = say[k];
    return html`<figure className="fig"><${Stage}><${Chips} items=${['1', '2', '3', '4']} on=${k} pick=${setK} label="Circuits" /><${AOI} mode=${d.m} />
      <div className="lov6-go">${[[1, 'Combinational', 'دي combinational'], [0, 'Breaks a rule', 'مخالفة لقاعدة']].map(([v, e, a]) => html`<button key=${v} className="fig-btn" aria-pressed=${String(s === v)} onClick=${() => setSay({ ...say, [k]: v })}>${ar ? a : e}</button>`)}</div>
      <${Msg} ar=${ar} en=${s === undefined ? 'What do you say?' : (s === d.y ? 'Right. ' : 'Look again. ') + d.en} a=${s === undefined ? 'إيه رأيك؟' : (s === d.y ? 'صح. ' : 'بص تاني. ') + d.ar} /></${Stage}></figure>`; }

  /* ── section 3: the half-adder with live inputs ── */
  const flip = (e, set) => n => set({ ...e, [n]: 1 - e[n] });
  function Half({ ar }) { const [e, set] = useState({ A: 1, B: 0 }), r = K.solve([{ id: 'S', type: 'XOR', in: ['A', 'B'] }, { id: 'C', type: 'AND', in: ['A', 'B'] }], e), two = `${r.C}${r.S}`;
    return html`<figure className="fig"><${Stage}>
      <${Circuit} w=${300} h=${118} label="Half-adder: an XOR gate gives S, an AND gate gives C" inputs=${{ A: [48, 28], B: [48, 86] }} env=${e} onInput=${flip(e, set)}
        gates=${[{ id: 'S', type: 'XOR', x: 150, y: 10, in: [['A', 84], ['B', 106]] }, { id: 'C', type: 'AND', x: 150, y: 70, in: [['A', 84], ['B', 106]] }]} outs=${['S', 'C']} />
      <div style=${{ marginTop: '6px' }}><${TruthTable} small vars=${['A', 'B']} cols=${[{ h: 'S', f: 'A ⊕ B' }, { h: 'C', f: 'AB' }]} cur=${e.A * 2 + e.B} onRow=${k => set({ A: k >> 1, B: k & 1 })} /></div>
      <${Msg} ar=${ar} en=${`${e.A} + ${e.B} = <b>${r.C ? two : r.S}</b>. ${r.C ? 'Two ones: the sum is 0 and a carry leaves.' : r.S ? 'The bits are different, so XOR gives 1. No carry.' : 'No ones: both outputs are 0.'}`}
        a=${`الجمع: ${L(`${e.A} + ${e.B} = <b>${r.C ? two : r.S}</b>`)}. ${r.C ? 'اتنين بواحد: الـ sum بصفر وفيه carry طالع.' : r.S ? 'مختلفين، فالـ XOR بواحد ومفيش carry.' : 'مفيش وحايد، فالخرجين بصفر.'}`} /></${Stage}></figure>`; }

  /* ── section 6: the full-adder two ways. The same inputs feed both circuits ── */
  const FA = (a, b, c) => ({ s: (a + b + c) & 1, c: (a + b + c) >> 1 });
  function Full({ ar }) { const [e, set] = useState({ A: 1, B: 0, Cin: 1 }), [w, setW] = useState(0), { A, B, Cin } = e, n = A + B + Cin, f = FA(A, B, Cin), s1 = A ^ B, c1 = A & B, c2 = s1 & Cin, on = flip(e, set);
    const h1 = { x: 72, y: 16, w: 66, h: 66 }, h2 = { x: 184, y: 16, w: 66, h: 66 }, p1 = blockPins({ ...h1, left: [1, 1], right: [1, 1] }), p2 = blockPins({ ...h2, left: [1, 1], right: [1, 1] }), or = { type: 'OR', x: 206, y: 112, n: 2, w: 44, h: 36 }, O = gatePins(or);
    return html`<figure className="fig"><${Stage}><${Chips} items=${ar ? ['دايرة الـ K-map', 'اتنين half-adder'] : ['From the K-maps', 'Two half-adders']} on=${w} pick=${setW} label="Circuit" />
      ${w === 0 ? html`<${Circuit} w=${310} h=${190} label="Full-adder: a 3-input XOR gives S; three ANDs and an OR give Cout" inputs=${{ A: [50, 26], B: [50, 84], Cin: [50, 150] }} env=${e} onInput=${on}
        gates=${[{ id: 'S', type: 'XOR', x: 174, y: 4, w: 46, h: 44, in: [['A', 76], ['B', 88], ['Cin', 100]] }, { id: 'P', type: 'AND', x: 116, y: 60, w: 44, h: 34, in: [['A', 76], ['B', 88]] }, { id: 'Q', type: 'AND', x: 116, y: 104, w: 44, h: 34, in: [['A', 76], ['Cin', 100]] }, { id: 'R', type: 'AND', x: 116, y: 148, w: 44, h: 34, in: [['B', 88], ['Cin', 100]] }, { id: 'Cout', type: 'OR', x: 174, y: 99, w: 46, h: 44, in: [['P', 166], ['Q', 166], ['R', 166]] }]} outs=${['S', 'Cout']} />`
      : html`<${Svg} w=${310} h=${190} label="Full-adder from two half-adders and an OR gate">
        <${Block} ...${h1} title="HA 1" left=${[{ t: '', v: A, o: '' }, { t: '', v: B, o: '' }]} right=${[{ t: 'S', v: s1, o: '' }, { t: 'C', v: c1, o: '' }]} /><${Block} ...${h2} title="HA 2" left=${[{ t: '', v: s1, o: '' }, { t: '', v: Cin, o: '' }]} right=${[{ t: 'S', v: f.s, o: '' }, { t: 'C', v: c2, o: '' }]} />
        <${Wire} pts=${[[44, p1.left[0][1]], p1.left[0]]} v=${A} /><${Wire} pts=${[[44, p1.left[1][1]], p1.left[1]]} v=${B} /><${Wire} pts=${[p1.right[0], p2.left[0]]} v=${s1} />
        <${Wire} pts=${[[52, 168], [172, 168], [172, p2.left[1][1]]]} v=${Cin} /><${Wire} pts=${[p1.right[1], [p1.right[1][0], O.ins[1][1]], O.ins[1]]} v=${c1} /><${Wire} pts=${[p2.right[1], [p2.right[1][0], 98], [192, 98], [192, O.ins[0][1]], O.ins[0]]} v=${c2} />
        <${Wire} pts=${[p2.right[0], [270, p2.right[0][1]]]} v=${f.s} /><${Gate} ...${or} stub=${0} ins=${[c2, c1]} /><${Wire} pts=${[O.out, [O.out[0] + 8, O.out[1]]]} v=${f.c} />
        <text x="272" y=${p2.right[0][1] + 5} className=${f.s ? 'lok-t1' : 'lok-t0'}>S=${f.s}</text><text x=${O.out[0] + 11} y=${O.out[1] + 5} style=${{ fontSize: '14px' }} className=${f.c ? 'lok-t1' : 'lok-t0'}>Co=${f.c}</text>
        ${[['A', p1.left[0][1] - 4], ['B', p1.left[1][1] + 4], ['Cin', 168]].map(([k, y]) => html`<g key=${k}><${SvgSwitch} x=${40} y=${y} v=${e[k]} set=${() => on(k)} label=${k} /><${Txt} x=${25} y=${y + 5} a="end" s=${k === 'Cin' ? 14 : 15}>${k}</${Txt}></g>`)}</${Svg}>`}
      <${Msg} ar=${ar} en=${w === 0 ? `${A} + ${B} + ${Cin} = <b>${f.c}${f.s}</b>. ${n === 1 ? 'One 1' : n + ' ones'}: ${n % 2 ? 'odd, so S = 1' : 'even, so S = 0'}; ${n > 1 ? 'two or more, so Cout = 1' : 'fewer than two, so Cout = 0'}.` : `HA 1: ${A} + ${B} = ${c1}${s1}. HA 2: ${s1} + ${Cin} = ${c2}${f.s}. OR of the carries: <b>Cout = ${f.c}</b>, S = ${f.s}.`}
        a=${w === 0 ? `الجمع: ${L(`${A} + ${B} + ${Cin} = <b>${f.c}${f.s}</b>`)}. عدد الوحايد ${n}: ${n % 2 ? 'فردي فالـ S بواحد' : 'زوجي فالـ S بصفر'}، و ${n > 1 ? 'اتنين أو أكتر فالـ Cout بواحد' : 'أقل من اتنين فالـ Cout بصفر'}.` : `الأول: ${L(`${A} + ${B} = ${c1}${s1}`)}، والتاني: ${L(`${s1} + ${Cin} = ${c2}${f.s}`)}. والـ OR بتجمع الـ carries: ${L(`<b>Cout = ${f.c}</b>`)}.`} /></${Stage}></figure>`; }

  /* ── section 8: four full-adders, the carry walks from right to left ── */
  const num = b => b.reduce((s, x) => s * 2 + x, 0), bs = s => [...s].map(Number);
  // adds two bit lists (MSB first) from the right; row i = bit position i
  const addAll = (a, b, c0 = 0) => { const n = a.length, r = []; let c = c0; for (let i = 0; i < n; i++) { const x = a[n - 1 - i], y = b[n - 1 - i], f = FA(x, y, c); r.push({ x, y, c, s: f.s, o: f.c }); c = f.c; } return { r, c, s: r.map(q => q.s).reverse() }; };
  const RIP = [['1011', '0011'], ['1010', '1011'], ['1100', '1100'], ['1111', '0001']].map(([a, b]) => ({ a, b, t: `${a}<br/>+ ${b}` }));
  function RippleIn({ d, ar }) { const R = addAll(bs(d.a), bs(d.b)), out = R.c + R.s.join(''), va = num(bs(d.a)), vb = num(bs(d.b));
    const steps = R.r.map((q, i) => ({ en: `Bit ${i}: ${q.x} + ${q.y} + ${q.c} = ${q.o}${q.s}. Write <b>S${i} = ${q.s}</b>, send <b>C${i + 1} = ${q.o}</b> to the left.`, ar: `الخانة ${i}: المجموع ${L(`${q.x} + ${q.y} + ${q.c} = ${q.o}${q.s}`)}. اكتب ${L(`<b>S${i} = ${q.s}</b>`)} وابعت ${L(`<b>C${i + 1} = ${q.o}</b>`)} للي على الشمال.` }))
      .concat([{ en: `The sum is C4 S3 S2 S1 S0 = <b>${out}</b>. Check: ${va} + ${vb} = ${num(bs(out))}.`, ar: `الناتج بيتكتب و C4 في الأول: ${L('<b>' + out + '</b>')}. المراجعة: ${L(`${va} + ${vb} = ${num(bs(out))}`)}.` }]);
    const [i, ctl] = useSteps(steps.length, 2200), X = k => 226 - k * 62;
    const c = (v, on) => on ? (v ? 'lok-t1' : 'lok-t0') : 'lok-mu';
    return html`<${Stage}><${Svg} w=${310} h=${158} label=${`4-bit adder: ${d.a} plus ${d.b}`}>
      ${R.r.map((q, k) => { const x = X(k), on = i >= k, now = i === k; return html`<g key=${k}><${Block} x=${x} y=${50} w=${42} h=${46} title="FA" hot=${now} stub=${14} top=${[{ v: q.x }, { v: q.y }]} bottom=${[on ? { v: q.s } : { o: '?' }]} />
        <${Txt} x=${x + 8} y=${15} s=${14} c="lok-mu">A${k}</${Txt}><${Txt} x=${x + 34} y=${15} s=${14} c="lok-mu">B${k}</${Txt}><${Txt} x=${x + 21} y=${142} s=${14} c="lok-mu">S${k}</${Txt}>
        <${Wire} pts=${[[x + 42 + (k ? 0 : 0), 73], [x + 62, 73]]} v=${on ? q.c : undefined} /><${Txt} x=${x + 52} y=${68} c=${c(q.c, on)}>${on ? q.c : '?'}</${Txt}><${Txt} x=${x + 52} y=${90} s=${14} c="lok-mu">C${k}</${Txt}></g>`; })}
      <${Wire} pts=${[[18, 73], [X(3), 73]]} v=${i >= 3 ? R.c : undefined} /><${Txt} x=${28} y=${68} c=${c(R.c, i >= 3)}>${i >= 3 ? R.c : '?'}</${Txt}><${Txt} x=${28} y=${90} s=${14} c="lok-mu">C4</${Txt}></${Svg}></${Stage}>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} />`; }

  /* ── section 9: one circuit that adds or subtracts. Every bit and the control M can be tapped ── */
  function AddSub({ ar }) { const [a, sA] = useState([0, 1, 1, 1]), [b, sB] = useState([0, 0, 1, 1]), [M, sM] = useState(1), R = addAll(a, b.map(x => x ^ M), M), va = num(a), vb = num(b), S = R.s.join(''), v = va - vb, vs = String(v).replace('-', '−');
    const tog = (v, set, j) => () => set(v.map((x, i) => i === j ? 1 - x : x)), X = k => 250 - k * 60, cl = v => v ? 'lok-t1' : 'lok-t0';
    const pre = [['7 − 3', '0111', '0011', 1], ['3 − 5', '0011', '0101', 1], ['10 − 6', '1010', '0110', 1], ['7 + 3', '0111', '0011', 0]], at = pre.findIndex(p => p[1] === a.join('') && p[2] === b.join('') && p[3] === M);
    const en = M ? `M = 1: B is inverted and C0 = 1. ${va} − ${vb} = ${vs}: ` + (v >= 0 ? `<b>S = ${S}</b>. C4 = 1 is not part of the answer ‡.` : v >= -8 ? `<b>S = ${S}</b>, the 2’s complement of ${vs}, and C4 = 0 ‡.` : `it does not fit in 4 bits ‡.`) : `M = 0: B passes and C0 = 0. ${va} + ${vb} = <b>${va + vb}</b>, that is C4 S = ${R.c} ${S}.`;
    const arx = M ? `هنا ${L('M = 1')}: الـ B اتقلبت و C0 بواحد. ${L(`${va} − ${vb} = ${vs}`)}: ` + (v >= 0 ? `والناتج ${L('<b>' + S + '</b>')}، والـ C4 مش من الإجابة ‡.` : v >= -8 ? `والناتج ${L('<b>' + S + '</b>')} وده ${L(vs)} بالـ ${L('2’s complement')} ‡.` : 'والناتج ده مش بيدخل في 4 bits ‡.') : `هنا ${L('M = 0')}: الـ B عدّت زي ماهي. الجمع ${L(`${va} + ${vb} = <b>${va + vb}</b>`)}، يعني ${L(`${R.c} ${S}`)}.`;
    return html`<figure className="fig"><${Stage}><${Chips} items=${pre.map(p => p[0])} on=${at} pick=${j => { sA(bs(pre[j][1])); sB(bs(pre[j][2])); sM(pre[j][3]); }} />
      <${Svg} w=${310} h=${196} label=${`Adder-subtractor: A = ${a.join('')}, B = ${b.join('')}, M = ${M}`}>
        <${Wire} pts=${[[22, 60], [302, 60], [302, 133], [X(0) + 21, 133]]} v=${M} /><${Txt} x=${296} y=${152} a="end" s=${14} c="lok-mu">C0</${Txt}>
        ${R.r.map((q, k) => { const x = X(k), j = 3 - k; return html`<g key=${k}><${Wire} pts=${[[x - 14, 40], [x - 14, 112]]} v=${a[j]} /><${Wire} pts=${[[x + 14, 40], [x + 14, 74]]} v=${b[j]} /><${Wire} pts=${[[x, 60], [x, 84], [x + 4, 84]]} v=${M} dots=${[[x, 60]]} /><${Wire} pts=${[[x + 14, 94], [x + 14, 112]]} v=${b[j] ^ M} />
          <circle cx=${x + 14} cy="84" r="10" className=${'lok-g' + (b[j] ^ M ? ' lok-on' : '')} /><path className="lok-ln" d=${`M${x + 4} 84h20M${x + 14} 74v20`} />
          <${Block} x=${x - 21} y=${112} w=${42} h=${42} title="FA" stub=${10} bottom=${[{ v: q.s }]} /><${Wire} pts=${[[x - 21, 133], [x - 39, 133]]} v=${q.o} /><text x=${x - 30} y="128" textAnchor="middle" className=${cl(q.o)}>${q.o}</text>
          <${SvgSwitch} x=${x - 14} y=${29} v=${a[j]} set=${tog(a, sA, j)} label=${'A' + k} /><${SvgSwitch} x=${x + 14} y=${29} v=${b[j]} set=${tog(b, sB, j)} label=${'B' + k} /><${Txt} x=${x - 14} y=${13} s=${14} c="lok-mu">A${k}</${Txt}><${Txt} x=${x + 14} y=${13} s=${14} c="lok-mu">B${k}</${Txt}></g>`; })}
        <${Txt} x=${38} y=${153} s=${14} c="lok-mu">C4</${Txt}><${SvgSwitch} x=${22} y=${60} v=${M} set=${() => sM(1 - M)} label="M" /><${Txt} x=${22} y=${92} c="lov6-b">M</${Txt}><${Txt} x=${22} y=${178} c="lov6-b">S</${Txt}></${Svg}>
      <${Msg} ar=${ar} en=${en} a=${arx} /></${Stage}></figure>`; }

  /* ── section 10: four XNOR gates and one AND gate ── */
  function Equal({ ar }) { const N = ['x3', 'y3', 'x2', 'y2', 'x1', 'y1', 'x0', 'y0'], mk = (x, y) => Object.fromEntries([3, 2, 1, 0].flatMap((i, j) => [['x' + i, +x[j]], ['y' + i, +y[j]]])), [e, set] = useState(mk('1011', '1001'));
    const X = [3, 2, 1, 0].map(i => e['x' + i]).join(''), Y = [3, 2, 1, 0].map(i => e['y' + i]).join(''), bad = [3, 2, 1, 0].filter(i => e['x' + i] !== e['y' + i]), pre = [['1011', '1001'], ['1011', '1011'], ['0110', '1001']], at = pre.findIndex(p => p[0] === X && p[1] === Y);
    const inputs = {}; N.forEach((n, j) => { const g = j >> 1; inputs[n] = [44, 14 + g * 52 + (j % 2) * 25]; });
    return html`<figure className="fig"><${Stage}><${Chips} items=${pre.map(p => p.join('<br/>'))} on=${at} pick=${j => set(mk(...pre[j]))} />
      <${Circuit} w=${310} h=${212} label=${`Equality comparator: X = ${X}, Y = ${Y}`} inputs=${inputs} env=${e} onInput=${flip(e, set)}
        gates=${[3, 2, 1, 0].map((i, g) => ({ id: 'z' + i, type: 'XNOR', x: 100, y: 7.5 + g * 52, w: 48, h: 38, in: [['x' + i, 74], ['y' + i, 74]] })).concat([{ id: 'E', type: 'AND', x: 196, y: 64, w: 50, h: 76, in: [['z3', 184], ['z2', 174], ['z1', 174], ['z0', 184]] }])} outs=${['E']} lab=${{ z3: [10, -7], z2: [10, -7], z1: [10, -7], z0: [10, -7] }} />
      <${Msg} ar=${ar} en=${bad.length ? `${X} and ${Y}: the pair${bad.length > 1 ? 's' : ''} ${bad.map(i => 'x' + i + ', y' + i).join(' and ')} differ${bad.length > 1 ? '' : 's'}. One 0 is enough: <b>E = 0, not equal</b>.` : `All four pairs are equal, all z are 1: <b>E = 1, equal</b>.`}
        a=${bad.length ? `فيه ${bad.length === 1 ? 'زوج مختلف' : bad.length === 2 ? 'زوجين مختلفين' : bad.length + ' أزواج مختلفة'}: ${L(bad.map(i => 'z' + i + ' = 0').join(', '))}. صفر واحد كفاية: ${L('<b>E = 0</b>')} يعني مش متساويين.` : `الأربع أزواج زي بعض وكل z بواحد: ${L('<b>E = 1</b>')} يعني متساويين.`} /></${Stage}></figure>`; }

  /* ── section 11: which number is larger? From the highest bit down to the first difference ── */
  const MAG = [['0110', '0011'], ['1000', '1010'], ['0111', '1000'], ['1011', '1011']].map(([a, b]) => ({ a, b, t: `${a}<br/>${b}` }));
  function MagIn({ d, ar }) { const a = bs(d.a), b = bs(d.b), k = a.findIndex((x, j) => x !== b[j]), last = k < 0 ? 3 : k, gt = k >= 0 && a[k] > b[k], eq = k < 0, va = num(a), vb = num(b);
    const steps = a.slice(0, last + 1).map((x, j) => ({ j, en: x === b[j] ? `A${3 - j} = B${3 - j} = ${x}. Equal: look at the next lower bit.` : `A${3 - j} = ${x} and B${3 - j} = ${b[j]}. Different: <b>${gt ? 'A > B' : 'A &lt; B'}</b>. Stop here.`, ar: x === b[j] ? `الخانة ${3 - j}: الاتنين ${x} زي بعض، انزل للي بعدها.` : `الخانة ${3 - j}: مختلفين، ${L(`A = ${x}, B = ${b[j]}`)}. يبقى ${L(`<b>${gt ? 'A > B' : 'A &lt; B'}</b>`)} وخلاص.` }))
      .concat([{ j: -1, en: eq ? `No difference found: <b>A = B</b> (${va}).` : k < 3 ? `The lower bits are ignored, whatever they say. Check: ${va} ${gt ? '>' : '&lt;'} ${vb}.` : `Check: ${va} ${gt ? '>' : '&lt;'} ${vb}.`, ar: eq ? `مفيش ولا فرق: ${L('<b>A = B</b>')} والاتنين ${va}.` : `الخانات اللي تحت مالهاش لازمة. المراجعة: ${L(`${va} ${gt ? '>' : '&lt;'} ${vb}`)}.` }]);
    const [i, ctl] = useSteps(steps.length, 2100), known = i >= last, end = i === steps.length - 1, X = j => 52 + j * 44;
    const row = (v, y, n) => html`<g><${Txt} x=${30} y=${y + 21}>${n}</${Txt}>${v.map((x, j) => { const off = !eq && known && j > last; return html`<g key=${j} opacity=${off ? .35 : 1}><rect x=${X(j)} y=${y} width="36" height="32" rx="5" className=${'lok-sw' + (x ? ' lok-1' : '')} /><${Txt} x=${X(j) + 18} y=${y + 21} c=${x ? 'lok-t1' : 'lok-t0'}>${x}</${Txt}></g>`; })}</g>`;
    return html`<${Stage}><${Svg} w=${310} h=${128} label=${`Compare ${d.a} with ${d.b}`}>
      ${i <= last && html`<rect x=${X(i) - 5} y="20" width="46" height="100" rx="7" className="lok-band" />`}${a.map((_, j) => html`<${Txt} key=${j} x=${X(j) + 18} y=${14} s=${14} c="lok-mu">bit ${3 - j}</${Txt}>`)}${row(a, 28, 'A')}${row(b, 78, 'B')}
      ${[['A > B', gt, 34], ['A = B', eq, 70], ['A < B', !eq && !gt, 106]].map(([n, on, y]) => html`<g key=${n}><${Lamp} x=${289} y=${y} r=${7} v=${known ? +on : undefined} /><${Txt} x=${268} y=${y + 5} a="end" s=${14}>${n}</${Txt}></g>`)}</${Svg}></${Stage}>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} />`; }

  /* ── section 12: the ripple carry waits, the look-ahead carry is worked out from the inputs ── */
  const LK = [['1111', '0001'], ['1010', '1011'], ['0110', '0011'], ['0101', '1010']].map(([a, b]) => ({ a, b, t: `${a}<br/>+ ${b}` }));
  function LookIn({ d, ar }) { const R = addAll(bs(d.a), bs(d.b)).r, g = R.map(q => q.x & q.y), p = R.map(q => q.x | q.y), NS = 8;
    // Cout(k) = Cg(k) + Cp(k)Cg(k-1) + ... + Cp(k)...Cp1 Cin1, opened into its products
    const terms = k => { const o = []; for (let j = k; j >= -1; j--) { const ps = []; for (let m = k; m > j; m--) ps.push(p[m]); ps.push(j < 0 ? 0 : g[j]); o.push(ps); } return o; };
    const la = R.map((_, k) => +terms(k).some(t => t.every(Boolean)));
    const how = k => g[k] ? ['generates: both bits are 1', 'بتعمل carry: الاتنين بواحد'] : p[k] ? ['propagates: one bit is 1, it passes the carry on', 'بتعدّي الـ carry: واحد منهم بواحد'] : ['stops the carry: both bits are 0', 'بتوقف الـ carry: الاتنين بصفر'];
    const steps = R.map((q, k) => ({ en: `${NS * (k + 1)} ns: stage ${k + 1} is ready, Cout${k + 1} = <b>${q.o}</b>. It ${how(k)[0]}.`, ar: `عند ${L(NS * (k + 1) + ' ns')}: المرحلة ${k + 1} خلصت و ${L(`Cout${k + 1} = <b>${q.o}</b>`)}. دي ${how(k)[1]}.` }));
    steps.push({ en: `Ripple: 4 × ${NS} = <b>${4 * NS} ns</b> in the worst case. Look-ahead gave the same carries without waiting.`, ar: `الـ ripple: ${L(`4 × ${NS} = <b>${4 * NS} ns</b>`)} في أسوأ حالة. والـ look-ahead طلّع نفس الـ carries من غير انتظار.` });
    const [i, ctl] = useSteps(steps.length, 2300), k = Math.min(i, 3), X = j => 232 - j * 54, tx = v => v ? 'lok-t1' : 'lok-t0';
    const line = (y, n, f, c) => html`<g><${Txt} x=${2} y=${y} a="start" s=${14} c="lok-mu">${n}</${Txt}>${R.map((_, j) => html`<${Txt} key=${j} x=${X(j) + 21} y=${y} c=${c ? c(j) : ''}>${f(j)}</${Txt}>`)}</g>`;
    return html`<${Stage}><${Svg} w=${310} h=${168} label=${`Carries of ${d.a} plus ${d.b}`}>
      <rect x=${X(k)} y="2" width="42" height="164" rx="6" className="lok-band" />
      ${line(18, 'stage', j => j + 1)}${line(42, 'A, B', j => `${R[j].x}, ${R[j].y}`)}${line(66, 'Cg', j => g[j], j => tx(g[j]))}${line(88, 'Cp', j => p[j], j => tx(p[j]))}
      <path className="lok-dash" d="M2 98H308" />${line(119, 'ripple', j => i >= j ? R[j].o : '…', j => i >= j ? tx(R[j].o) : 'lok-mu')}${line(139, 'ready at', j => i >= j ? NS * (j + 1) : '…', () => 'lok-mu')}${line(161, 'ahead', j => la[j], j => tx(la[j]))}</${Svg}>
      <p className="lov6-eq">${T(`Cout${k + 1} = ${['Cg1 + Cp1Cin1', 'Cg2 + Cp2Cg1 + Cp2Cp1Cin1', 'Cg3 + Cp3Cg2 + Cp3Cp2Cg1 + Cp3Cp2Cp1Cin1', 'Cg4 + Cp4Cg3 + Cp4Cp3Cg2 + Cp4Cp3Cp2Cg1 + Cp4Cp3Cp2Cp1Cin1'][k]}`.replace(/(C[gp])(\d)/g, '$1<sub>$2</sub>').replace(/Cin1/g, 'C<sub>in1</sub>').replace(/Cout(\d)/, 'C<sub>out$1</sub>'))}<br/>= ${terms(k).map(t => t.join('·')).join(' + ')} = <b>${la[k]}</b></p></${Stage}>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} />`; }

  Object.assign(window.FIGS, { 'lo-combi': Combi, 'lo-halfadd': Half, 'lo-fulladd': Full, 'lo-ripple': Tabbed(RIP, RippleIn), 'lo-addsub': AddSub, 'lo-equal': Equal, 'lo-mag': Tabbed(MAG, MagIn), 'lo-lookahead': Tabbed(LK, LookIn) });
})();

/* ── part L7 ── */
// Logic Design visuals, Lecture 7 (decoder, encoder, MUX, DEMUX, parity): the 2-to-4 decoder gate by gate with its enable, sixteen outputs from five small decoders, a full adder out of a 3-to-8 decoder,
// the keypad encoder with and without priority, the 4:1 MUX, a function placed on a MUX, serial data through a DEMUX, and a parity bit on a noisy line.
// Every output is computed by the kit (figs-0.js, window.LOKIT); the circuits and examples are the lecture's, the sheet's and the exams'.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar } = window.FIGKIT, L = window.LOKIT; if (!L) return;
  const { Circuit, Switches, Svg, Wire, Block, blockPins, Body, gatePins, Lamp } = L;
  const CSS = `
.lov7-ch{ display:grid; gap:6px; margin:0 0 10px; direction:ltr; }
.lov7-ch button, .lov7-key button{ min-width:0; min-height:36px; padding:3px 2px; font:700 .86rem/1.1 var(--body); border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.lov7-ch button[aria-pressed="true"], .lov7-key button[aria-pressed="true"]{ background:var(--fig-s, var(--s-logic)); border-color:transparent; color:#fff; }
.lov7-key{ display:grid; grid-template-columns:repeat(5, minmax(0,1fr)); gap:6px; direction:ltr; } .lov7-key button{ font-size:1rem; }
.lov7-row{ display:grid; grid-template-columns:42px minmax(0,1fr) 34px; gap:8px; align-items:center; direction:ltr; font:600 .95rem/1.2 var(--mono); padding:5px 8px; border-bottom:1px solid var(--line); color:var(--graphite); }
.lov7-rows{ margin-top:10px; border:1.5px solid var(--line); border-radius:8px; background:var(--paper); overflow:hidden; } .lov7-row:last-child{ border-bottom:0; }
.lov7-row b{ color:var(--ink); } .lov7-row i{ font-style:normal; color:var(--ok); font-weight:800; } .lov7-row span:last-child{ text-align:center; font-weight:800; } .lov7-one{ color:var(--ok); } .lov7-zero{ color:var(--graphite); }
.lov7-out{ margin:8px 0 0; text-align:center; font:700 1.05rem/1.4 var(--mono); color:var(--ink); direction:ltr; } .lov7-out small{ font:500 .84rem var(--body); color:var(--graphite); }
.lov7-gr{ display:grid; gap:4px; direction:ltr; align-items:center; font:600 .88rem/1.2 var(--mono); text-align:center; color:var(--ink); max-width:360px; margin:0 auto; }
.lov7-gr > span{ min-width:0; padding:3px 0; } .lov7-gr .lov7-hd{ color:var(--graphite); font-size:.82rem; }
.lov7-gr button{ min-width:0; min-height:30px; padding:0; border-radius:6px; border:1.5px solid var(--line); background:var(--paper); color:var(--graphite); font:800 .98rem/1 var(--mono); cursor:pointer; } .lov7-gr button[aria-pressed="true"]{ color:var(--ok); border-color:var(--ok); }
.lov7-gr .lov7-lit{ background:color-mix(in srgb, var(--hl) var(--hlp), var(--paper)); } .lov7-gr .lov7-ans{ font-weight:800; color:var(--fig-k, var(--k-logic)); font-size:.92rem; }
.lov7-bits{ display:grid; grid-template-columns:74px repeat(5, minmax(0,1fr)); gap:5px; align-items:center; direction:ltr; font:600 .82rem/1.15 var(--body); color:var(--ink); }
.lov7-bits button, .lov7-bits b{ display:grid; place-items:center; min-width:0; height:36px; padding:0; border-radius:7px; border:1.5px solid var(--line); background:var(--paper); font:800 1.05rem/1 var(--mono); color:var(--graphite); } .lov7-bits button{ cursor:pointer; border-color:var(--graphite); }
.lov7-bits .lov7-one{ color:var(--ok); border-color:var(--ok); } .lov7-bits .lov7-par{ border-style:dashed; } .lov7-bits .lov7-bad{ border-color:var(--pen); color:var(--pen); box-shadow:0 0 0 1px var(--pen); }
.lov7-gap{ height:8px; }
`;
  if (!document.getElementById('lov7-css')) { const s = document.createElement('style'); s.id = 'lov7-css'; s.textContent = CSS; document.head.appendChild(s); }
  const Chips = ({ items, on, pick, cols }) => html`<div className="lov7-ch" style=${{ gridTemplateColumns: `repeat(${cols || items.length}, minmax(0,1fr))` }}>${items.map((s, j) => html`<button key=${s} aria-pressed=${String(on === j)} onClick=${() => pick(j)}>${s}</button>`)}</div>`;
  const Frame = ({ children, en, a, ar, bar }) => html`<figure className="fig"><div className="fig-stage">${children}</div><${Cap} en=${en} ar=${a} showAr=${ar} />${bar}</figure>`;
  const B = s => `<bdi dir="ltr">${s}</bdi>`, bin = (n, w) => L.bits(n, w).join('');

  /* ── section 1: the 2-to-4 decoder, gate by gate, with the enable of Sheet 2 ── */
  const DG = [{ id: 'nA', type: 'NOT', x: 62, y: 34, w: 22, h: 20, in: [['A', 52]] }, { id: 'nB', type: 'NOT', x: 62, y: 98, w: 22, h: 20, in: [['B', 52]] },
    ...[['Q0', 'nA', 'nB'], ['Q1', 'nA', 'B'], ['Q2', 'A', 'nB'], ['Q3', 'A', 'B']].map(([id, a, b], i) => ({ id, type: 'AND', x: 186, y: 6 + i * 44, w: 46, h: 36, in: [[a, { A: 106, nA: 120 }[a]], [b, { B: 134, nB: 148 }[b]], ['E', 164]] }))];
  function Decoder({ ar }) {
    const [e, setE] = useState({ A: 1, B: 0, E: 1 }), n = e.A * 2 + e.B, t = ["A'B'", "A'B", "AB'", 'AB'][n];
    return html`<${Frame} ar=${ar} en=${e.E ? `The code AB = ${e.A}${e.B} is number ${n}, so <b>only Q${n} = ${t}</b> is 1.` : 'E = 0: every AND gate has a 0 on it, so <b>all outputs are 0</b>, whatever the code. ‡'} a=${e.E ? `الـ code ${B(`AB = ${e.A}${e.B}`)} يعني رقم ${n}، فـ <b>خرج واحد بس</b> بـ 1: ${B(`Q${n} = ${t}`)}` : `لما ${B('E = 0')} كل AND gate داخلها 0، فـ <b>كل المخارج 0</b> مهما كان الـ code. ‡`}>
      <${Circuit} w=${306} h=${200} label="2-to-4 line decoder: two inverters and four AND gates" env=${e} onInput=${q => setE({ ...e, [q]: 1 - e[q] })} inputs=${{ A: [30, 20], B: [30, 84], E: [30, 180] }} gates=${DG} outs=${['Q0', 'Q1', 'Q2', 'Q3']} />
    </${Frame}>`;
  }

  /* ── section 4: a 4-to-16 decoder from five 2-to-4 decoders ── */
  function Tree({ ar }) {
    const [v, setV] = useState([1, 0, 0, 1]), n = v.reduce((a, b) => a * 2 + b, 0), hi = n >> 2, lo = n & 3, H = 58, y = i => 8 + i * (H + 6);
    const sel = { x: 48, y: 68, w: 60, h: 120, stub: 14, left: [{ t: 'A', v: v[0] }, { t: 'B', v: v[1] }], right: [0, 1, 2, 3].map(i => ({ t: '' + i, v: +(i === hi), o: '' })) }, P = blockPins(sel);
    return html`<${Frame} ar=${ar} en=${`ABCD = ${v.join('')}. AB = ${bin(hi, 2)} enables decoder ${hi}; CD = ${bin(lo, 2)} chooses its output ${lo}: ${hi} x 4 + ${lo} = <b>${n}</b>, so <b>D${n} = 1</b> and all the others are 0.`} a=${`الرقم ${B('ABCD = ' + v.join(''))}. الجزء ${B('AB = ' + bin(hi, 2))} شغّل decoder رقم ${hi}، والجزء ${B('CD = ' + bin(lo, 2))} اختار الخرج رقم ${lo}: ${B(`${hi} x 4 + ${lo} = <b>${n}</b>`)} يعني ${B(`<b>D${n} = 1</b>`)} والباقي 0.`}>
      <${Svg} w=${304} h=${264} label="One selecting decoder enables one of four output decoders">
        ${[0, 1, 2, 3].map(i => { const on = i === hi, bx = 134 + (i === 0 || i === 3 ? 0 : 8), ey = y(i) + H / 2; return html`<g key=${i}><${Wire} pts=${[P.right[i], [bx, P.right[i][1]], [bx, ey], [168, ey]]} v=${+on} />
          <${Block} x=${168} y=${y(i)} w=${62} h=${H} stub=${10} hot=${on} title=${'dec. ' + i} right=${[0, 1, 2, 3].map(j => ({ v: +(on && j === lo), o: '' }))} /><text x="171" y=${ey - 9} className="lok-mu lok-sm">E</text>
          ${[0, 1, 2, 3].map(j => html`<text key=${j} x="246" y=${y(i) + (j + .5) * H / 4 + 5} style=${{ fontSize: '13.5px' }} className=${on && j === lo ? 'lok-t1' : 'lok-t0'}>D${i * 4 + j}${on && j === lo ? ' = 1' : ''}</text>`)}</g>`; })}
        <${Block} ...${sel} /><text x="78" y="60" textAnchor="middle" className="lok-hk">select</text><text x="78" y="212" textAnchor="middle" className="lok-mu lok-sm">C and D go</text><text x="78" y="229" textAnchor="middle" className="lok-mu lok-sm">to all four</text><text x="78" y="246" textAnchor="middle" className="lok-sm">CD = ${bin(lo, 2)}</text>
      </${Svg}>
      <${Switches} items=${['A', 'B', 'C', 'D'].map((q, i) => [q, v[i]])} set=${q => setV(v.map((b, i) => 'ABCD'[i] === q ? 1 - b : b))} />
    </${Frame}>`;
  }

  /* ── section 5: a full adder from a 3-to-8 decoder and two OR gates ── */
  const SUM = L.ones('A ⊕ B ⊕ C', ['A', 'B', 'C']), CARRY = L.ones('AB + AC + BC', ['A', 'B', 'C']);
  function Adder({ ar }) {
    const [v, setV] = useState([1, 1, 0]), n = v[0] * 4 + v[1] * 2 + v[2], s = +SUM.includes(n), c = +CARRY.includes(n), dy = i => 14 + (i + .5) * 21, G1 = { type: 'OR', x: 212, y: 24, w: 46, h: 56, n: 4 }, G2 = { type: 'OR', x: 212, y: 118, w: 46, h: 56, n: 4 };
    const wires = [[SUM, G1, [186, 178, 170, 162]], [CARRY, G2, [186, 194, 202, 154]]];
    return html`<${Frame} ar=${ar} en=${`A + B + Cin = ${v[0]} + ${v[1]} + ${v[2]} activates output <b>${n}</b>. ` + (n === 7 ? 'It goes to both OR gates' : n === 0 ? 'It is not connected to any OR' : s ? 'It goes to the Sum OR only' : 'It goes to the Cout OR only') + `: <b>Sum = ${s}, Cout = ${c}</b>.`} a=${`المدخلات ${B(v.join(' '))} بتشغّل الخرج رقم <b>${n}</b>، ` + (n === 7 ? 'وده داخل على الـ OR الاتنين' : n === 0 ? 'وده مش متوصل بأي OR' : s ? 'وده داخل على OR الـ Sum بس' : 'وده داخل على OR الـ Cout بس') + `: ${B(`<b>Sum = ${s}, Cout = ${c}</b>`)}`}>
      <${Svg} w=${308} h=${190} label="3-to-8 decoder with two OR gates: Sum and Cout">
        ${wires.map(([m, g, bx], q) => m.map((k, i) => { const p = gatePins(g).ins[i], x = bx[i]; return html`<${Wire} key=${q + '-' + k} pts=${[[118, dy(k)], [x, dy(k)], [x, p[1]], p]} v=${+(k === n)} dots=${k === 7 && q === 0 ? [[154, dy(7)]] : []} />`; }))}
        <${Block} x=${46} y=${14} w=${60} h=${168} stub=${12} left=${[{ v: v[0] }, { v: v[1] }, { v: v[2] }]} right=${[0, 1, 2, 3, 4, 5, 6, 7].map(i => ({ t: '' + i, v: +(i === n), o: '' }))} />
        <text x="70" y="75" textAnchor="middle" className="lok-hk lok-sm">3-to-8</text>
        ${[[G1, s, 'Sum'], [G2, c, 'Cout']].map(([g, x, t]) => html`<g key=${t}><${Body} ...${g} v=${x} /><${Wire} pts=${[[258, g.y + 28], [272, g.y + 28]]} v=${x} /><text x="276" y=${g.y + 33} className=${x ? 'lok-t1' : 'lok-t0'}>${x}</text><text x="238" y=${g.y - 7} textAnchor="middle" className="lok-hk">${t}</text></g>`)}
      </${Svg}>
      <${Switches} items=${[['A', v[0]], ['B', v[1]], ['Cin', v[2]]]} set=${q => setV(v.map((b, i) => ['A', 'B', 'Cin'][i] === q ? 1 - b : b))} />
    </${Frame}>`;
  }

  /* ── section 6: the decimal-to-BCD encoder on a keypad, basic or with priority ── */
  const EQ = [3, 2, 1, 0].map(b => [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter(d => (d >> b) & 1));
  function Keypad({ ar }) {
    const [on, setOn] = useState([9]), [pr, setPr] = useState(0), top = on.length ? Math.max(...on) : null, act = pr && on.length ? [top] : on, code = EQ.map(l => +l.some(d => act.includes(d))), val = code.reduce((a, b) => a * 2 + b, 0), mix = !pr && on.length > 1 && !(on.length === 2 && on.includes(0));
    const en = !on.length ? 'No key is pressed: 0000, the same code as key 0. Press a digit.' : mix ? `Lines ${[...on].sort().join(', ')} are active together, so the ORs <b>mix the codes</b>: ${code.join('')} is ${val}${val > 9 ? ', not even a BCD digit' : ''}.` : pr && on.length > 1 ? `Priority: only the <b>highest</b> digit, ${top}, is encoded. The other active inputs are ignored.` : `Line ${top} is HIGH: the ORs that contain ${top} give 1, so the BCD code is <b>${code.join('')}</b>.` + (top === 0 ? ' Line 0 is not connected to any OR.' : '');
    const a = !on.length ? `مفيش زرار مضغوط: ${B('0000')} وده نفس code الزرار 0. دوس على رقم.` : mix ? `كذا خط شغالين مع بعض، فالـ ORs <b>خلطت الـ codes</b>: طلع ${B(code.join(''))} يعني ${val}.` : pr && on.length > 1 ? `مع الـ priority بنشفّر <b>أكبر رقم</b> بس، وهو ${top}. والباقي متجاهل.` : `خط رقم ${top} بقى HIGH: أي OR فيها الرقم ده بتطلع 1، فالـ BCD code هو ${B('<b>' + code.join('') + '</b>')}` + (top === 0 ? '. وخط 0 مش متوصل بأي OR.' : '');
    return html`<${Frame} ar=${ar} en=${en} a=${a}>
      <${Chips} items=${['Basic encoder', 'Priority encoder']} on=${pr} pick=${setPr} />
      <div className="lov7-key">${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(d => html`<button key=${d} aria-pressed=${String(on.includes(d))} aria-label=${'Digit line ' + d} onClick=${() => setOn(on.includes(d) ? on.filter(q => q !== d) : on.concat(d))}>${d}</button>`)}</div>
      <div className="lov7-rows">${EQ.map((l, i) => html`<div key=${i} className="lov7-row"><b>A${3 - i} =</b><span>${l.map((d, j) => html`<span key=${d}>${j ? ' + ' : ''}${act.includes(d) ? html`<i>${d}</i>` : d}</span>`)}</span><span className=${code[i] ? 'lov7-one' : 'lov7-zero'}>${code[i]}</span></div>`)}</div>
    </${Frame}>`;
  }

  /* ── section 9: the 4:1 multiplexer, a switch that you turn with S1 S0 ── */
  function Mux({ ar }) {
    const [d, setD] = useState([1, 0, 1, 0]), [s, setS] = useState([1, 0]), n = s[0] * 2 + s[1], y = d[n], term = ["D0S1'S0'", "D1S1'S0", "D2S1S0'", 'D3S1S0'], py = i => 26 + i * 34;
    return html`<${Frame} ar=${ar} en=${`S1S0 = ${s.join('')} selects <b>D${n}</b>, so Y = ${term[n]} = <b>${y}</b>. The other three inputs do not matter: flip them and see.`} a=${`الـ select ${B('S1S0 = ' + s.join(''))} اختار <b>D${n}</b>، فالخرج ${B(`Y = <b>${y}</b>`)}. التلاتة التانيين ملهمش تأثير: غيّرهم وشوف.`}>
      <${Svg} w=${300} h=${196} label="4:1 multiplexer as a rotating switch">
        <rect x="88" y="6" width="130" height="146" rx="8" className="lok-bx" />
        ${d.map((q, i) => html`<g key=${i}><${L.SvgSwitch} x=${46} y=${py(i)} v=${q} set=${() => setD(d.map((w, j) => j === i ? 1 - w : w))} label=${'D' + i} /><text x="30" y=${py(i) + 5} textAnchor="end">D${i}</text><${Wire} pts=${[[57, py(i)], [116, py(i)]]} v=${q} /><circle cx="116" cy=${py(i)} r="4.5" className=${q ? 'lok-d1' : 'lok-d0'} /></g>`)}
        <${Wire} pts=${[[190, 77], [120, py(n)]]} v=${y} /><circle cx="190" cy="77" r="6" className=${y ? 'lok-d1' : 'lok-d0'} /><${Wire} pts=${[[190, 77], [244, 77]]} v=${y} /><text x="250" y="82" className=${y ? 'lok-t1' : 'lok-t0'}>Y = ${y}</text>
        ${[0, 1].map(i => html`<g key=${i}><${Wire} pts=${[[132 + i * 42, 152], [132 + i * 42, 165]]} v=${s[i]} /><${L.SvgSwitch} x=${132 + i * 42} y=${177} v=${s[i]} set=${() => setS(s.map((q, j) => j === i ? 1 - q : q))} label=${'S' + (1 - i)} /></g>`)}<text x="116" y="182" textAnchor="end">S1</text><text x="190" y="182">S0</text><text x="153" y="146" textAnchor="middle" className="lok-hk lok-sm">4:1 MUX</text>
      </${Svg}>
    </${Frame}>`;
  }

  /* ── section 10: a function on a 4:1 MUX. The name of each data input is found from its little group of the truth table ── */
  const N2 = { '01': 'C', '10': "C'", '00': '0', '11': '1' };
  const N4 = Object.fromEntries(["0", "1", "C", "C'", "D", "D'", "C'D'", "C'D", "CD'", "CD", "C + D", "C' + D'", "C + D'", "C' + D", "C ⊕ D", "(C ⊕ D)'"].map(f => { const o = L.ones(f, ['C', 'D']); return [[0, 1, 2, 3].map(k => +o.includes(k)).join(''), f]; }));
  const FN = [{ t: 'F(A,B,C)', m: [1, 2, 6, 7], w: 2, head: ['0', '1'], v: 'C', N: N2 }, { t: 'F(A,B,C,D)', m: [0, 2, 5, 8, 10, 14], w: 4, head: ['00', '01', '10', '11'], v: 'CD', N: N4 }];
  function Fmux({ ar }) {
    const [k, setK] = useState(0), F = FN[k], [own, setOwn] = useState({}), m = own[k] || F.m, grp = q => Array.from({ length: F.w }, (_, j) => +m.includes(q * F.w + j)), name = q => F.N[grp(q).join('')];
    const steps = [{ en: `F = Σ(${[...m].sort((a, b) => a - b).join(', ')}). Connect S1 = A and S0 = B, and split the table into four groups by AB.`, ar: `المطلوب ${B(`F = Σ(${[...m].sort((a, b) => a - b).join(', ')})`)}. وصّل ${B('S1 = A, S0 = B')} وقسّم الجدول 4 مجموعات حسب AB.` },
      ...[0, 1, 2, 3].map(q => ({ en: `AB = ${bin(q, 2)}: F = ${grp(q).join(', ')} while ${F.v} counts up, so <b>D${q} = ${name(q)}</b>.`, ar: `المجموعة ${B('AB = ' + bin(q, 2))}: قيم F هي ${B(grp(q).join(', '))} يبقى ${B(`<b>D${q} = ${name(q)}</b>`)}` })),
      { en: 'Done. <b>Tap any cell</b> to change F and read the new data inputs.', ar: 'خلصنا. <b>دوس على أي خانة</b> غيّر بيها F وشوف المدخلات الجديدة.' }];
    const [i, ctl] = useSteps(steps.length, 2600);
    return html`<${Frame} ar=${ar} en=${steps[i].en} a=${steps[i].ar} bar=${html`<${Bar} steps=${steps} i=${i} ctl=${ctl} />`}>
      <${Chips} items=${['3 variables', 'Exam: 4 variables']} on=${k} pick=${q => { setK(q); ctl.go(0); }} />
      <div className="lov7-gr" style=${{ gridTemplateColumns: `44px repeat(${F.w}, minmax(0,1fr)) ${k ? 88 : 76}px` }}><span className="lov7-hd">AB \\ ${F.v}</span>${F.head.map(q => html`<span key=${q} className="lov7-hd">${q}</span>`)}<span className="lov7-hd">input</span>
        ${[0, 1, 2, 3].map(q => html`<${React.Fragment} key=${q}><span className=${i === q + 1 ? 'lov7-lit' : ''}>${bin(q, 2)}</span>${grp(q).map((b, j) => html`<button key=${j} aria-pressed=${String(!!b)} aria-label=${'minterm ' + (q * F.w + j) + ' = ' + b} className=${i === q + 1 ? 'lov7-lit' : ''} onClick=${() => { const n = q * F.w + j; setOwn({ ...own, [k]: b ? m.filter(z => z !== n) : m.concat(n) }); ctl.go(5); }}>${b}</button>`)}<span className="lov7-ans">${i > q ? `D${q}=${name(q)}` : '?'}</span></${React.Fragment}>`)}</div>
      <div className="lov7-gap"></div>
      <${Svg} w=${300} h=${114} label="4:1 MUX with the data inputs found"><${Block} x=${112} y=${4} w=${104} h=${76} stub=${16} title="MUX" left=${[0, 1, 2, 3].map(q => ({ t: 'D' + q, o: i > q ? name(q) : '?' }))} right=${[{ t: 'Y', o: 'F' }]} bottom=${[{ t: '', o: 'A' }, { t: '', o: 'B' }]} /></${Svg}>
    </${Frame}>`;
  }

  /* ── section 11: serial data distributed by a 1-to-4 DEMUX (the book's stream) ── */
  const SER = [1, 1, 0, 1, 0, 0, 1, 1];
  function Demux({ ar }) {
    const steps = [{ en: 'Serial data in: <b>1 1 0 1 0 0 1 1</b>. The select lines count 00, 01, 10, 11 twice.', ar: `الـ serial data داخلة: ${B('<b>1 1 0 1 0 0 1 1</b>')}. والـ select بتعد 00 و 01 و 10 و 11 مرتين.` }, ...SER.map((b, k) => ({ en: `Interval ${k + 1}: S1S0 = ${bin(k % 4, 2)}, so the bit <b>${b}</b> goes out on <b>D${k % 4}</b>. The other outputs are 0.`, ar: `الفترة ${k + 1}: ${B('S1S0 = ' + bin(k % 4, 2))} فالـ bit اللي قيمته <b>${b}</b> خارج على <b>D${k % 4}</b>، والباقي 0.` }))];
    const [i, ctl] = useSteps(steps.length, 1900), k = i - 1, n = k < 0 ? null : k % 4, I = k < 0 ? undefined : SER[k], py = q => 24 + q * 34;
    return html`<${Frame} ar=${ar} en=${steps[i].en} a=${steps[i].ar} bar=${html`<${Bar} steps=${steps} i=${i} ctl=${ctl} />`}>
      <${Svg} w=${304} h=${218} label="1-to-4 demultiplexer distributing serial data">
        <rect x="58" y="4" width="98" height="142" rx="8" className="lok-bx" /><text x="107" y="140" textAnchor="middle" className="lok-hk lok-sm">DEMUX</text>
        <${Wire} pts=${[[34, 75], [82, 75]]} v=${I} /><text x="28" y="80" textAnchor="end" className=${I === 1 ? 'lok-t1' : I === 0 ? 'lok-t0' : ''}>I${I === undefined ? '' : '=' + I}</text><circle cx="82" cy="75" r="6" className=${I === 1 ? 'lok-d1' : I === 0 ? 'lok-d0' : 'lok-du'} />
        ${n !== null && html`<${Wire} pts=${[[82, 75], [132, py(n)]]} v=${I} />`}
        ${k >= 0 && html`<rect x=${200 + k * 12.5} y="6" width="12.5" height="136" className="lok-band" />`}
        ${[0, 1, 2, 3].map(q => html`<g key=${q}><${Wire} pts=${[[136, py(q)], [168, py(q)]]} v=${k < 0 ? undefined : n === q ? I : 0} /><circle cx="136" cy=${py(q)} r="4" className="lok-du" /><text x="174" y=${py(q) + 5}>D${q}</text>
          ${SER.map((b, j) => j <= k && html`<text key=${j} x=${206 + j * 12.5} y=${py(q) + 5} textAnchor="middle" className=${j % 4 === q && b ? 'lok-t1' : 'lok-t0'}>${j % 4 === q ? b : 0}</text>`)}</g>`)}
        ${[1, 0].map((b, q) => html`<g key=${q}><${Wire} pts=${[[82 + q * 50, 146], [82 + q * 50, 160]]} v=${n === null ? undefined : (n >> b) & 1} /><text x=${82 + q * 50} y="176" textAnchor="middle">S${b}${n === null ? '' : '=' + ((n >> b) & 1)}</text></g>`)}
        <text x="4" y="210">in:</text>${SER.map((b, j) => html`<g key=${j}>${j === k && html`<rect x=${31 + j * 24} y="193" width="22" height="23" rx="5" className="lok-band" />`}<text x=${42 + j * 24} y="210" textAnchor="middle" className=${b ? 'lok-t1' : 'lok-t0'}>${b}</text></g>`)}
      </${Svg}>
    </${Frame}>`;
  }

  /* ── section 12: parity over a noisy line ── */
  function Parity({ ar }) {
    const [d, setD] = useState([1, 0, 1, 1]), [odd, setOdd] = useState(0), [f, setF] = useState([]), x = L.GATE.XOR(d), P = odd ? 1 - x : x, sent = [...d, P], got = sent.map((b, i) => f.includes(i) ? 1 - b : b), c = L.GATE.XOR(got), err = c !== odd, ones = got.filter(Boolean).length, k = f.length;
    const cls = (b, i, par) => (b ? 'lov7-one' : 'lov7-zero') + (i === 4 ? ' lov7-par' : '') + (par && f.includes(i) ? ' lov7-bad' : '');
    const en = `The receiver counts ${ones} ones: XOR = ${c}. ` + (err ? `In ${odd ? 'an odd' : 'an even'}-parity system that is <b>an error</b>, but nobody knows which bit.` : k ? `<b>No error detected</b>, although ${k} bits changed: an even number of errors leaves the parity as it was.` : 'Correct parity. Now play the noise: <b>tap a received bit</b>.');
    const a = `المستقبل عدّ ${ones} وحايد: ${B('XOR = ' + c)}. ` + (err ? 'يعني <b>فيه غلط</b>، بس محدش عارف في أنهي bit.' : k ? `<b>مفيش غلط ظاهر</b> مع إن ${k} bits اتغيروا: العدد الزوجي من الأخطاء بيسيب الـ parity زي ما هي.` : 'الـ parity مظبوطة. اعمل إنت الـ noise: <b>دوس على أي bit وصل</b>.');
    return html`<${Frame} ar=${ar} en=${en} a=${a}>
      <${Chips} items=${['Even parity', 'Odd parity']} on=${odd} pick=${q => { setOdd(q); setF([]); }} />
      <div className="lov7-bits"><span>Data + P</span>${sent.map((b, i) => i < 4 ? html`<button key=${i} className=${cls(b, i)} aria-label=${'Data bit A' + (3 - i) + ' = ' + b} onClick=${() => { setD(d.map((q, j) => j === i ? 1 - q : q)); setF([]); }}>${b}</button>` : html`<b key=${i} className=${cls(b, i)}>${b}</b>`)}
        <span>Received</span>${got.map((b, i) => html`<button key=${i} className=${cls(b, i, true)} aria-label=${'Received bit ' + (i + 1) + ' = ' + b} onClick=${() => setF(f.includes(i) ? f.filter(q => q !== i) : f.concat(i))}>${b}</button>`)}</div>
      <div className="lov7-gap"></div>
      <${Circuit} w=${306} h=${116} label="Three XOR gates make the parity of four data bits" env=${{ A3: d[0], A2: d[1], A1: d[2], A0: d[3] }} inputs=${{ A3: [36, 16], A2: [36, 42], A1: [36, 74], A0: [36, 100] }} gates=${[{ id: 'P', type: 'XOR', x: 84, y: 12, h: 34, w: 44, in: [['A3', 66], ['A2', 66]] }, { id: 'Q', type: 'XOR', x: 84, y: 70, h: 34, w: 44, in: [['A1', 66], ['A0', 66]] }, { id: 'X', type: 'XOR', x: 166, y: 41, h: 34, w: 44, in: [['P', 146], ['Q', 146]] }]} outs=${['X']} />
      <p className="lov7-out">${odd ? "P = X' = " : 'P = X = '}<span className=${P ? 'lov7-one' : 'lov7-zero'}>${P}</span></p>
    </${Frame}>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'lo-decoder': Decoder, 'lo-tree': Tree, 'lo-adder': Adder, 'lo-keypad': Keypad, 'lo-mux': Mux, 'lo-fmux': Fmux, 'lo-demux': Demux, 'lo-paritylink': Parity });
})();

/* ── part L8 ── */
// Logic Design visuals, Lecture 8 (latches and flip-flops): the NOR and the NAND latch that remember, the inside of the D latch, level against edge on a moving clock, the S-R waveform question of the
// final in both readings, a JK made from a D flip-flop, a waveform to draw and check, and building one flip-flop from another. All waveforms are computed here from the inputs.
(function () {
  const { useState } = React, { html, useSteps, Cap, Bar } = window.FIGKIT || {}, K = window.LOKIT; if (!html || !K) return;
  const { Svg, Txt, Wire, Gate, gatePins, Circuit, Block, blockPins, Lamp, SvgSwitch, Switches, Timing, TruthTable, bits } = K;
  const CSS = `
.lov8-w{ max-width:440px; margin:0 auto; color:var(--ink); }
.lov8-ch{ display:flex; gap:5px; margin:0 0 7px; }
.lov8-ch button{ flex:1 1 0; min-width:0; font:600 .8rem/1.15 var(--body); min-height:34px; padding:3px 2px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.lov8-ch button[aria-pressed="true"]{ background:var(--fig-s, var(--s-logic)); border-color:transparent; color:#fff; }
.lov8-tb{ padding:12px 14px 0; }
.lov8-msg{ margin:7px 0 0; text-align:center; font:600 .92rem/1.4 var(--body); min-height:2.8em; } .lov8-msg.lov8-rtl{ direction:rtl; font-family:"IBM Plex Sans Arabic", var(--body); font-weight:500; min-height:3em; }
.lov8-out{ margin:6px 0 0; text-align:center; font:700 1rem/1.4 var(--mono); }
.lov8-go{ display:flex; gap:8px; justify-content:center; margin:8px 0 0; flex-wrap:wrap; }
.lov8-go .fig-btn[aria-pressed="true"]{ border-color:var(--fig-k, var(--k-logic)); box-shadow:0 0 0 1.5px var(--fig-k, var(--k-logic)); }
.lov8-w text.lov8-b{ font-weight:800; } .lov8-w text.lov8-r{ fill:var(--pen); }
.lov8-red{ fill:none; stroke:var(--pen); stroke-width:2.6; stroke-linejoin:round; }
.lov8-w text.lov8-r{ fill:var(--pen); }
.lov8-tbl{ display:grid; justify-content:center; font:700 15px/1 var(--mono); }
.lov8-tbl > span{ padding:5px 0; text-align:center; border-bottom:1px solid var(--line); min-height:15px; }
.lov8-tbl > .lov8-h{ font:700 13.5px/1.1 var(--body); color:var(--graphite); }
.lov8-tbl > .lov8-now{ background:color-mix(in srgb, var(--hl) var(--hlp), transparent); } .lov8-tbl > .lov8-k{ color:var(--fig-k, var(--k-logic)); }
.lov8-edg{ display:grid; grid-template-columns:repeat(5, 1fr); gap:5px; margin:8px 0 0; }
.lov8-edg button{ min-width:0; min-height:42px; padding:3px 0; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--graphite); font:600 .76rem/1.25 var(--body); cursor:pointer; }
.lov8-edg button b{ display:block; font:800 1.05rem/1 var(--mono); color:var(--ink); }
.lov8-edg button.lov8-ok{ border-color:var(--ok); } .lov8-edg button.lov8-no{ border-color:var(--pen); }
`;
  if (!document.getElementById('lov8-css')) { const s = document.createElement('style'); s.id = 'lov8-css'; s.textContent = CSS; document.head.appendChild(s); }
  const T = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;
  const L = s => `<bdi dir="ltr" style="white-space:nowrap">${s}</bdi>`;
  const Chips = ({ items, on, pick, label }) => html`<div className="lov8-ch" role="group" aria-label=${label || 'Examples'}>${items.map((s, j) => html`<button key=${j} aria-pressed=${String(on === j)} onClick=${() => pick(j)}>${T(s)}</button>`)}</div>`;
  const Msg = ({ ar, en, a }) => html`<p className=${'lov8-msg' + (ar ? ' lov8-rtl' : '')} aria-live="polite">${T(ar ? a : en)}</p>`;
  const Stage = ({ children }) => html`<div className="fig-stage"><div className="lov8-w" dir="ltr">${children}</div></div>`;
  // examples on top; every example starts its own steps
  const Tabbed = (items, In) => function ({ ar }) { const [k, setK] = useState(0), nm = x => ar && x.ta || x.t;
    return html`<figure className="fig"><div className="lov8-w lov8-tb" dir="ltr"><${Chips} items=${items.map(nm)} on=${k} pick=${setK} /></div><${In} key=${k} d=${items[k]} ar=${ar} /></figure>`; };

  /* ── waveforms as lists of changes [[time, level], ...]; at = level at a moment, bef = level just before it ── */
  const hi = (...p) => [[0, 0]].concat(p.flatMap(([a, b]) => b === undefined ? [[a, 1]] : [[a, 1], [b, 0]]));
  const at = (tr, t) => tr.reduce((v, [a, x]) => a <= t ? x : v, 0), bef = (tr, t) => tr.reduce((v, [a, x]) => a < t ? x : v, tr[0][1]);
  const N2 = s => s.replace(/'/g, '′');

  /* ── sections 2 and 3: the latch that remembers. kind NOR: S, R active HIGH; kind NAND: S', R' active LOW ── */
  const Latch = kind => function ({ ar }) {
    const nor = kind === 'NOR', act = nor ? 1 : 0, [h, setH] = useState([{ s: 1 - act, r: 1 - act, q: 0, n: 1, w: 'start' }]), c = h[h.length - 1];
    const put = (s, r) => { const S = s === act, Rr = r === act, wasBad = c.q === c.n; let q, n, w;
      if (S && Rr) { q = n = nor ? 0 : 1; w = 'bad'; } else if (S) { q = 1; n = 0; w = 'set'; } else if (Rr) { q = 0; n = 1; w = 'reset'; }
      else if (wasBad) { q = h.length % 2; n = 1 - q; w = 'race'; } else { q = c.q; n = c.n; w = 'mem'; }
      setH(h.concat([{ s, r, q, n, w }]).slice(-8)); };
    const top = nor ? 'R' : 'S′', bot = nor ? 'S' : 'R′', vt = nor ? c.r : c.s, vb = nor ? c.s : c.r, g1 = { type: kind, x: 124, y: 12, n: 2 }, g2 = { type: kind, x: 124, y: 92, n: 2 }, A = gatePins(g1), B = gatePins(g2);
    const W = { start: ['Start: Q = 0 and both inputs are inactive.', 'البداية: الـ Q بصفر والمدخلين مش شغالين.'], set: [`<b>SET:</b> Q = 1.`, `هنا <b>SET</b>: ${L('Q = 1')}.`], reset: [`<b>RESET:</b> Q = 0.`, `هنا <b>RESET</b>: ${L('Q = 0')}.`], mem: [`<b>Memory:</b> no change. The feedback holds Q = ${c.q}.`, `هنا <b>memory</b>: مفيش تغيير، والـ feedback ماسك ${L('Q = ' + c.q)}.`],
      bad: [`<b>Invalid:</b> both outputs are ${c.q}, so they are not complements.`, `حالة <b>invalid</b>: الخرجين الاتنين ${c.q}، يعني مش عكس بعض.`], race: [`Both released together: it fell to ${c.q} this time, but nobody can predict it ‡.`, `سيبت الاتنين مع بعض: المرة دي وقع على ${c.q}، ومحدش يقدر يتوقعها ‡.`] }[c.w];
    const btn = [['Set', act, 1 - act], ['Reset', 1 - act, act], [ar ? 'سيبهم' : 'Release', 1 - act, 1 - act], [ar ? 'الاتنين' : 'Both', act, act]];
    return html`<figure className="fig"><${Stage}>
      <${Svg} w=${300} h=${142} label=${`${kind} latch: Q = ${c.q}, Q' = ${c.n}`}>
        <${Wire} pts=${[[52, A.ins[0][1]], A.ins[0]]} v=${vt} /><${Wire} pts=${[[52, B.ins[1][1]], B.ins[1]]} v=${vb} />
        <${Wire} pts=${[A.out, [240, A.out[1]]]} v=${c.q} /><${Wire} pts=${[[206, A.out[1]], [206, 58], [96, 84], [96, B.ins[0][1]], B.ins[0]]} v=${c.q} dots=${[[206, A.out[1]]]} />
        <${Wire} pts=${[B.out, [240, B.out[1]]]} v=${c.n} /><${Wire} pts=${[[206, B.out[1]], [206, 84], [96, 58], [96, A.ins[1][1]], A.ins[1]]} v=${c.n} dots=${[[206, B.out[1]]]} />
        <${Gate} ...${g1} stub=${0} ins=${[vt, c.n]} label=${nor ? 'N1' : 'G1'} /><${Gate} ...${g2} stub=${0} ins=${[c.q, vb]} label=${nor ? 'N2' : 'G2'} />
        <${SvgSwitch} x=${50} y=${A.ins[0][1]} v=${vt} label=${top} set=${() => nor ? put(c.s, 1 - c.r) : put(1 - c.s, c.r)} /><${SvgSwitch} x=${50} y=${B.ins[1][1]} v=${vb} label=${bot} set=${() => nor ? put(1 - c.s, c.r) : put(c.s, 1 - c.r)} />
        <${Txt} x=${34} y=${A.ins[0][1] + 5} a="end">${top}</${Txt}><${Txt} x=${34} y=${B.ins[1][1] + 5} a="end">${bot}</${Txt}>
        <text x="246" y=${A.out[1] + 5} className=${c.q ? 'lok-t1' : 'lok-t0'}>Q = ${c.q}</text><text x="246" y=${B.out[1] + 5} className=${c.n ? 'lok-t1' : 'lok-t0'}>Q′ = ${c.n}</text></${Svg}>
      <${Timing} n=${8} rh=${25} rows=${[{ t: nor ? 'S' : 'S′', b: h.map(x => x.s) }, { t: nor ? 'R' : 'R′', b: h.map(x => x.r) }, { t: 'Q', b: h.map(x => x.q), c: 'var(--ok)' }]} cur=${h.length - 1} label="The last eight moments" />
      <div className="lov8-go">${btn.map(([n, s, r]) => html`<button key=${n} className="fig-btn" onClick=${() => put(s, r)}>${n}</button>`)}</div>
      <${Msg} ar=${ar} en=${W[0]} a=${W[1]} /></${Stage}></figure>`; };

  /* ── section 5: inside the D latch ── */
  function DLatch({ ar }) { const [e, set] = useState({ D: 1, CLK: 0, Q: 0 }), { D, CLK, Q } = e, S = CLK & D, R = CLK & (1 - D);
    const on = n => { const x = { ...e, [n]: 1 - e[n] }; if (x.CLK) x.Q = x.D; set(x); }, b = { x: 214, y: 20, w: 48, h: 116, stub: 12 };
    return html`<figure className="fig"><${Stage}><${Circuit} w=${310} h=${158} label="D latch: two AND gates and an inverter in front of an SR latch" inputs=${{ D: [52, 24], CLK: [52, 78] }} env=${{ D, CLK }} onInput=${on}
        gates=${[{ id: 'N', type: 'NOT', x: 86, y: 113.5, in: [['D', 74]] }, { id: 'S', type: 'AND', x: 136, y: 14.5, w: 42, in: [['D', 74], ['CLK', 112]] }, { id: 'R', type: 'AND', x: 136, y: 100, w: 42, in: [['CLK', 112], ['N', 126]] }]}>
        <${Wire} pts=${[[178, 33.5], [190, 33.5], [190, 49], [202, 49]]} v=${S} /><${Wire} pts=${[[178, 119], [190, 119], [190, 107], [202, 107]]} v=${R} /><${Block} ...${b} title="SR" left=${[{ t: 'S', v: S, o: '' }, { t: 'R', v: R, o: '' }]} right=${[{ t: 'Q', v: Q }, { t: 'Q′', v: 1 - Q }]} />
        <text x="186" y="26" textAnchor="middle" className=${S ? 'lok-t1' : 'lok-t0'}>${S}</text><text x="186" y="138" textAnchor="middle" className=${R ? 'lok-t1' : 'lok-t0'}>${R}</text></${Circuit}>
      <${Switches} items=${[['CLK', CLK], ['D', D]]} set=${on} />
      <${Msg} ar=${ar} en=${CLK ? `CLK = 1, <b>transparent</b>: S = ${S}, R = ${R}, so Q = D = <b>${Q}</b>.` : `CLK = 0, <b>opaque</b>: S = R = 0, the memory state. D may change; Q stays <b>${Q}</b>.`} a=${CLK ? `هنا ${L('CLK = 1')} يعني <b>transparent</b>: ${L(`S = ${S}, R = ${R}`)}، فالـ Q زي D: <b>${Q}</b>.` : `هنا ${L('CLK = 0')} يعني <b>opaque</b>: ${L('S = R = 0')}، والـ Q ثابتة على <b>${Q}</b> مهما D اتغيرت.`} /></${Stage}></figure>`; }

  /* ── section 8: level against edge. The clock moves one phase at a time ── */
  const latchOf = (ck, d, q0, end) => { const o = [[0, q0]]; let q = q0; const ev = [...new Set(ck.concat(d).map(e => e[0]))].filter(t => t > 0 || at(ck, 0)).sort((a, b) => a - b); ev.forEach(t => { if (t < end && at(ck, t)) { const v = at(d, t); if (v !== q) { q = v; o.push([t, v]); } } }); return o; };
  const edgesOf = (ck, up) => ck.filter((e, i) => i && !!e[1] === up).map(e => e[0]);
  const flopOf = (ck, d, q0) => { const o = [[0, q0]]; edgesOf(ck, true).forEach(t => { const v = bef(d, t); if (v !== o[o.length - 1][1]) o.push([t, v]); }); return o; };
  const LE = [{ t: 'Fresh example', ta: 'مثال جديد', n: 6.5, ck: hi([1, 2], [3, 4], [5, 6]), d: hi([1.5, 3.5], [4.5]), q0: 0, tl: [[1, '10'], [2, '20'], [3, '30'], [4, '40'], [5, '50'], [6, '60']] },
    { t: 'The slide', ta: 'السلايد', n: 6.4, ck: hi([1, 2], [3, 4], [5, 6]), d: hi([1.5, 3.3], [3.65, 4.35], [4.7]), q0: 1, tl: [] },
    { t: 'Final 2022/23', ta: 'فاينل 2022/23', n: 11.6, ck: hi([1, 2], [3, 4], [5, 6], [7, 8], [9, 10], [11]), d: hi([2.25, 2.5], [2.75, 3.25], [3.5, 6.5], [6.75, 7.25], [7.5, 7.75], [8, 8.25], [10]), q0: 0, tl: [1, 3, 5, 7, 9, 11].map(x => [x, String(x)]) }];
  function LevIn({ d, ar }) { const la = latchOf(d.ck, d.d, d.q0, 99), fl = flopOf(d.ck, d.d, d.q0), ph = d.ck.slice(1).filter(e => e[0] < d.n), steps = ph.map(([t, up], i) => { const e = i + 1 < ph.length ? ph[i + 1][0] : d.n, seq = [at(la, t)].concat(la.filter(x => x[0] > t && x[0] < e).map(x => x[1])), f = at(fl, t), lt = at(la, t);
        const was = i ? at(d.d, ph[i - 1][0]) : 0, quiet = d.d.filter(x => x[0] > t && x[0] < e).length;
        return up ? { e, en: `CLK rises: the flip-flop takes D = ${f}. While CLK = 1 the latch copies D: <b>${seq.join(', ')}</b>.`, ar: `الـ CLK طلع: الـ flip-flop أخد ${L('D = ' + f)}. وطول ما ${L('CLK = 1')} الـ latch بينسخ D: ${L('<b>' + seq.join(', ') + '</b>')}.` }
          : { e, en: `CLK = 0: the latch holds ${lt}, the flip-flop holds ${f}. ${quiet ? 'D changes here and <b>nobody sees it</b>.' : ''}`, ar: `هنا ${L('CLK = 0')}: الـ latch ثابت على ${lt} والـ flip-flop على ${f}. ${quiet ? 'الـ D بتتغير و<b>محدش شايفها</b>.' : ''}` }; });
    const [i, ctl] = useSteps(steps.length, 2400);
    return html`<${Stage}><${Timing} n=${d.n} rh=${36} w=${310} lab=${46} marks=${edgesOf(d.ck, true)} tl=${d.tl.length ? d.tl : undefined} upto=${steps[i].e} label="Clock, D, and the outputs of the D latch and the D flip-flop"
        rows=${[{ t: 'CLK', tr: d.ck, edge: 'rise', c: 'var(--ink)' }, { t: 'D', tr: d.d }, { t: 'latch', tr: la, out: true }, { t: 'flop', tr: fl, out: true, c: 'var(--pen)' }]} /></${Stage}>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} />`; }

  /* ── section 9: the S-R waveform of the final. Three readings: rising edge with the new value, rising edge with the value just before it, falling edge ── */
  const SRQ = { ck: hi(...[1, 2, 3, 4, 5, 6, 7, 8].map(k => [2 * k - 1, 2 * k])), s: hi([1.5, 4.3], [7, 10.3], [13]), r: hi([2.7, 3.5], [5, 7.5], [10.45, 12.6]), n: 17 };
  const srNext = (s, r, q) => s && r ? 'X' : s ? 1 : r ? 0 : q;
  const READ = [{ t: 'Rising ↑', ta: 'صاعدة ↑', f: at, up: true }, { t: '↑ just before ‡', ta: '↑ قبلها بلحظة ‡', f: bef, up: true }, { t: 'Falling ↓', ta: 'نازلة ↓', f: at, up: false }];
  function SrIn({ d, ar }) { const E = edgesOf(SRQ.ck, d.up); let q = 0; const ed = E.map((t, k) => { const s = d.f(SRQ.s, t), r = d.f(SRQ.r, t), old = q; q = srNext(s, r, q); return { t, s, r, q, old, k }; });
    const W = x => x.s && x.r ? ['<b>invalid</b>, Q is indeterminate', '<b>invalid</b>، والـ Q مش معروفة'] : x.s ? ['set, <b>Q = 1</b>', 'set و ' + L('<b>Q = 1</b>')] : x.r ? ['reset, <b>Q = 0</b>', 'reset و ' + L('<b>Q = 0</b>')] : ['no change' + (x.q === 'X' ? ', still indeterminate' : `, Q stays <b>${x.q}</b>`), 'مفيش تغيير' + (x.q === 'X' ? '، ولسه مش معروفة' : `، والـ Q فاضلة <b>${x.q}</b>`)];
    const steps = ed.map(x => ({ en: `Edge ${x.k + 1}: S R = ${x.s} ${x.r}: ${W(x)[0]}.`, ar: `الحافة ${x.k + 1}: ${L(`S R = ${x.s} ${x.r}`)}: ${W(x)[1]}.` }));
    const [i, ctl] = useSteps(steps.length, 1900), lab = 34, w = 310, X = t => lab + t / SRQ.n * (w - lab - 6), end = i + 1 < E.length ? E[i + 1] : SRQ.n;
    const seg = [{ a: 0, q: 0 }].concat(ed.slice(0, i + 1).map(x => ({ a: x.t, q: x.q }))), y = v => v ? 8 : 30;
    return html`<${Stage}><${Timing} n=${SRQ.n} w=${w} lab=${lab} rh=${34} marks=${E.slice(0, i + 1)} label="Clock C and the inputs S and R of the exam question" rows=${[{ t: 'C', tr: SRQ.ck, edge: d.up ? 'rise' : 'fall', c: 'var(--ink)' }, { t: 'S', tr: SRQ.s }, { t: 'R', tr: SRQ.r }]} />
      <${Svg} w=${w} h=${56} label="Output Q up to this edge">${seg.map((g, j) => { const e = j + 1 < seg.length ? seg[j + 1].a : end, p = j ? seg[j - 1].q : g.q; return g.q === 'X' ? html`<g key=${j}><rect x=${X(g.a)} y="8" width=${X(e) - X(g.a)} height="22" fill="none" stroke="var(--pen)" strokeWidth="1.6" strokeDasharray="4 3" /><${Txt} x=${(X(g.a) + X(e)) / 2} y=${24} c="lov8-r">?</${Txt}></g>` : html`<path key=${j} className="lok-w" style=${{ stroke: 'var(--ok)', strokeWidth: 2.6 }} d=${(p === 'X' || p === g.q ? `M${X(g.a)} ${y(g.q)}` : `M${X(g.a)} ${y(p)}V${y(g.q)}`) + `H${X(e)}`} />`; })}
        <${Txt} x=${lab - 7} y=${24} a="end">Q</${Txt}>${E.map((t, k) => html`<${Txt} key=${k} x=${X(t)} y=${50} s=${14} c=${k === i ? 'lok-hk' : 'lok-mu'}>${k + 1}</${Txt}>`)}</${Svg}></${Stage}>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} />`; }

  /* ── section 10: a JK flip-flop made from a D flip-flop, D = JQ' + K'Q ── */
  function JkFromD({ ar }) { const [e, set] = useState({ J: 1, K: 0 }), [h, setH] = useState([0]), Q = h[h.length - 1], { J, K: k } = e, P = J & (1 - Q), R = (1 - k) & Q, D = P | R, md = J ? (k ? 'toggle' : 'SET') : k ? 'RESET' : 'no change', f = { x: 236, y: 67, w: 42, h: 64, stub: 10 };
    return html`<figure className="fig"><${Stage}><${Circuit} w=${310} h=${180} label=${`JK flip-flop from a D flip-flop: J = ${J}, K = ${k}, Q = ${Q}, D = ${D}`} inputs=${{ J: [44, 48], K: [44, 125.5] }} env=${{ J, K: k, Q, Qn: 1 - Q }} onInput=${n => set({ ...e, [n]: 1 - e[n] })}
        gates=${[{ id: 'Kn', type: 'NOT', x: 70, y: 110.5, w: 28, in: ['K'] }]}>
        <${Wire} pts=${[[55, 48], [122, 48]]} v=${J} /><${Wire} pts=${[[106, 125.5], [122, 125.5]]} v=${1 - k} />
        <${Wire} pts=${[[288, 115], [294, 115], [294, 10], [108, 10], [108, 29], [122, 29]]} v=${1 - Q} /><${Wire} pts=${[[288, 83], [303, 83], [303, 170], [108, 170], [108, 144.5], [122, 144.5]]} v=${Q} />
        <${Wire} pts=${[[166, 38.5], [172, 38.5], [172, 74], [184, 74]]} v=${P} /><${Wire} pts=${[[166, 135], [172, 135], [172, 92], [184, 92]]} v=${R} /><${Wire} pts=${[[219, 83], [226, 83]]} v=${D} />
        <${Gate} type="AND" x=${122} y=${19.5} w=${44} h=${38} stub=${0} ins=${[1 - Q, J]} /><${Gate} type="AND" x=${122} y=${116} w=${44} h=${38} stub=${0} ins=${[1 - k, Q]} /><${Gate} type="OR" x=${179} y=${65} w=${40} h=${36} stub=${0} ins=${[P, R]} />
        <${Block} ...${f} title="" left=${[{ t: 'D', v: D, o: '' }, { clk: 1 }]} right=${[{ t: 'Q', v: Q, o: '' }, { t: 'Q′', v: 1 - Q, o: '' }]} /><${Txt} x=${221} y=${134} s=${14} c="lok-mu">CLK</${Txt}></${Circuit}>
      <div className="lov8-go"><button className="fig-btn solid" onClick=${() => setH(h.concat(D).slice(-9))}>${ar ? 'حافة clock ↑' : 'Clock edge ↑'}</button><button className="fig-btn" onClick=${() => setH([0])}>${ar ? 'من الأول' : 'Reset'}</button></div>
      <p className="lov8-out">Q: ${h.join(' → ')}</p>
      <${Msg} ar=${ar} en=${`J = ${J}, K = ${k}: <b>${md}</b>. D = JQ′ + K′Q = ${P} + ${R} = <b>${D}</b>, so the next edge gives Q = ${D}.`} a=${`الوضع ${L(`J = ${J}, K = ${k}`)}: <b>${md}</b>. ${L(`D = ${P} + ${R} = <b>${D}</b>`)}، فالحافة الجاية هتخلي ${L('Q = ' + D)}.`} /></${Stage}></figure>`; }

  /* ── sections 11 and 13: draw Q yourself. Sheet 2 Q3 and Final 2024/2025: A goes to D, T and J; B goes to K ── */
  const S3 = { ck: hi([1, 2], [3, 4], [5, 6], [7, 8], [9, 10]), a: hi([1.4, 4.5]), b: hi([2.6, 3.5], [6.5, 8.6]), n: 11 };
  const FF = [{ t: 'D', nx: (a, b, q) => a, w: (a, b, q) => [`D = ${a}, so Q = ${a}`, `لأن ${L('D = ' + a)}`] }, { t: 'T ‡', nx: (a, b, q) => a ^ q, w: (a, b, q) => a ? [`T = 1 toggles ${q} into ${1 - q}`, `لأن ${L('T = 1')} بتقلب ${q}`] : [`T = 0 keeps ${q}`, `لأن ${L('T = 0')} بتسيبها ${q}`] },
    { t: 'JK', nx: (a, b, q) => (a & (1 - q)) | ((1 - b) & q), w: (a, b, q) => [`JK = ${a}${b} is ${a ? (b ? 'toggle' : 'set') : b ? 'reset' : 'no change'}`, `لأن ${L('JK = ' + a + b)} معناها ${a ? (b ? 'toggle' : 'set') : b ? 'reset' : 'مفيش تغيير'}`] }];
  function DrawQ({ ar }) { const [f, setF] = useState(0), [mine, setM] = useState({}), [ck, setC] = useState({}), E = edgesOf(S3.ck, true), my = mine[f] || [0, 0, 0, 0, 0], F = FF[f]; let q = 0;
    const right = E.map(t => { const a = at(S3.a, t), b = at(S3.b, t), o = q; q = F.nx(a, b, q); return { a, b, o, q }; }), done = ck[f], bad = right.findIndex((x, k) => x.q !== my[k]);
    const tr = [[0, 0]]; my.forEach((v, k) => { if (v !== tr[tr.length - 1][1]) tr.push([E[k], v]); });
    const put = v => { setM({ ...mine, [f]: v }); setC({ ...ck, [f]: false }); }, x = right[bad];
    return html`<figure className="fig"><${Stage}><${Chips} items=${FF.map(x => x.t + (ar ? '' : ' flip-flop'))} on=${f} pick=${setF} label="Flip-flop" />
      <${Timing} n=${S3.n} rh=${31} w=${310} lab=${46} marks=${E} label="Clock, A, B and your Q" rows=${[{ t: 'CLK', tr: S3.ck, edge: 'rise', c: 'var(--ink)' }, { t: 'A', tr: S3.a }].concat(f === 2 ? [{ t: 'B', tr: S3.b }] : []).concat([{ t: 'Q', tr, c: done ? (bad < 0 ? 'var(--ok)' : 'var(--pen)') : 'var(--ink)' }])} />
      <div className="lov8-edg">${my.map((v, k) => html`<button key=${k} className=${done ? (v === right[k].q ? 'lov8-ok' : 'lov8-no') : ''} aria-label=${`Q after edge ${k + 1} = ${v}`} onClick=${() => put(my.map((z, j) => j === k ? 1 - z : z))}>${ar ? 'حافة ' : 'edge '}${k + 1}<b>${v}</b></button>`)}</div>
      <div className="lov8-go"><button className="fig-btn solid" onClick=${() => setC({ ...ck, [f]: true })}>${ar ? 'صحّح' : 'Check'}</button><button className="fig-btn" onClick=${() => { setM({ ...mine, [f]: right.map(z => z.q) }); setC({ ...ck, [f]: true }); }}>${ar ? 'ورّيني' : 'Show me'}</button></div>
      <${Msg} ar=${ar} en=${!done ? `Q starts at 0. Set Q after every rising edge (A goes to ${['D', 'T', 'J, B to K'][f]}).` : bad < 0 ? `Right: <b>${right.map(z => z.q).join(' ')}</b>. Q moves only on the edges.` : `Look at edge ${bad + 1}: ${F.w(x.a, x.b, x.o)[0]}.`} a=${!done ? `الـ Q بدأت بصفر. حدد الـ Q بعد كل حافة صاعدة (الـ A داخلة على ${['D', 'T', 'J والـ B على K'][f]}).` : bad < 0 ? `صح: ${L('<b>' + right.map(z => z.q).join(' ') + '</b>')}. الـ Q بتتحرك على الحواف بس.` : `بص على الحافة ${bad + 1}: ${F.w(x.a, x.b, x.o)[1]}.`} /></${Stage}></figure>`; }

  /* ── section 12: build one flip-flop from another. Excitation rows are read from the table of the flip-flop we have; the wires are the simplest expression that fits ── */
  const HAVE = { SR: (a, b, q) => a && b ? null : a ? 1 : b ? 0 : q, JK: (a, b, q) => a && b ? 1 - q : a ? 1 : b ? 0 : q };
  const excite = (h, q, n) => { const ok = [[0, 0], [0, 1], [1, 0], [1, 1]].filter(([a, b]) => HAVE[h](a, b, q) === n); return [0, 1].map(i => { const s = new Set(ok.map(p => p[i])); return s.size > 1 ? 'X' : [...s][0]; }); };
  const CV = [{ t: 'D from SR', ta: 'D من SR', x: 'D', h: 'SR', nx: (x, q) => x }, { t: 'D from JK', ta: 'D من JK', x: 'D', h: 'JK', nx: (x, q) => x }, { t: 'T from JK ‡', ta: 'T من JK ‡', x: 'T', h: 'JK', nx: (x, q) => x ^ q }];
  CV.forEach(c => { c.rows = [0, 1, 2, 3].map(k => { const x = k >> 1, q = k & 1, n = c.nx(x, q); return { x, q, n, e: excite(c.h, q, n) }; }); c.w = [0, 1].map(i => c.rows.every(r => r.e[i] === 'X' || r.e[i] === r.x) ? c.x : c.rows.every(r => r.e[i] === 'X' || r.e[i] === 1 - r.x) ? c.x + '′' : '?'); });
  function ConvIn({ d, ar }) { const [a, b] = d.h, inv = d.w[1].endsWith('′');
    const steps = d.rows.map(r => ({ en: `${d.x} = ${r.x}, Q = ${r.q}: Q must become <b>${r.n}</b>. The ${d.h} table needs ${a}${b} = <b>${r.e.join('')}</b>.`, ar: `لو ${L(`${d.x} = ${r.x}, Q = ${r.q}`)} عايزين الـ Q تبقى <b>${r.n}</b>، فنحتاج ${L(`${a}${b} = <b>${r.e.join('')}</b>`)}.` })).concat([{ en: `Choose the X freely: <b>${a} = ${d.w[0]}</b> and <b>${b} = ${d.w[1]}</b>. ${inv ? 'One inverter.' : 'One common wire, no gates.'}`, ar: `الـ X براحتك: ${L(`<b>${a} = ${d.w[0]}</b>`)} و ${L(`<b>${b} = ${d.w[1]}</b>`)}. ${inv ? 'محتاجين inverter واحد.' : 'سلك واحد مشترك من غير بوابات.'}` }]);
    const [i, ctl] = useSteps(steps.length, 2500), end = i === 4, cell = (v, k, on, cls) => html`<span key=${k} className=${cls || ''}>${on ? v : '\u00a0'}</span>`;
    return html`<${Stage}><div className="lov8-tbl" style=${{ gridTemplateColumns: '40px 40px 66px 40px 40px' }}>${[d.x, 'Q', 'Q next', a, b].map((s, k) => html`<span key=${'h' + k} className="lov8-h">${s}</span>`)}
        ${d.rows.map((r, k) => { const c = i === k ? 'lov8-now' : ''; return [cell(r.x, k + 'x', true, c), cell(r.q, k + 'q', true, c), cell(r.n, k + 'n', i >= k, c), cell(r.e[0], k + 'a', i >= k, 'lov8-k ' + c), cell(r.e[1], k + 'b', i >= k, 'lov8-k ' + c)]; })}</div>
      <${Svg} w=${300} h=${112} label=${`${d.x} flip-flop from a ${d.h} flip-flop`}><g opacity=${end ? 1 : .22}>
        <${Block} x=${168} y=${10} w=${64} h=${92} title="" stub=${16} left=${[{ t: a }, { clk: 1 }, { t: b }]} right=${[{ t: 'Q' }, null, { t: 'Q′' }]} />
        <${Wire} pts=${[[56, 25.3], [152, 25.3]]} /><${Wire} pts=${inv ? [[84, 25.3], [84, 86.7], [98, 86.7]] : [[84, 25.3], [84, 86.7], [152, 86.7]]} dots=${[[84, 25.3]]} />${inv && html`<g><${Gate} type="NOT" x=${98} y=${71.7} stub=${0} /><${Wire} pts=${[[138.4, 86.7], [152, 86.7]]} /></g>`}
        <${Txt} x=${48} y=${30} a="end">${d.x}</${Txt}><${Txt} x=${146} y=${61} a="end" s=${14}>CLK</${Txt}></g></${Svg}></${Stage}>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} />`; }

  Object.assign(window.FIGS, { 'lo-norlatch': Latch('NOR'), 'lo-nandlatch': Latch('NAND'), 'lo-dlatch': DLatch, 'lo-levedge': Tabbed(LE, LevIn), 'lo-srwave': Tabbed(READ, SrIn), 'lo-jkfromd': JkFromD, 'lo-drawq': DrawQ, 'lo-convert': Tabbed(CV, ConvIn) });
})();

/* ── part L9 ── */
// Logic Design visuals, Lecture 9 (registers, counters, CMOS and TTL): a register that shifts and rotates, Moore and Mealy tablet counters, the ripple and the synchronous counter stepped by a clock,
// voltage levels with noise, CMOS gates as switches, TTL gates as switches with open-collector and tri-state outputs. All states and outputs are computed here.
(function () {
  const { useState } = React, { html, useSteps, Cap, Bar } = window.FIGKIT || {}, K = window.LOKIT; if (!html || !K) return;
  const { Svg, Txt, Wire, Gate, gatePins, Circuit, Block, blockPins, Lamp, SvgSwitch, Switches, Timing, TruthTable, bits } = K;
  const CSS = `
.lov9-w{ max-width:440px; margin:0 auto; color:var(--ink); }
.lov9-ch{ display:flex; gap:5px; margin:0 0 7px; }
.lov9-ch button{ flex:1 1 0; min-width:0; font:600 .8rem/1.15 var(--body); min-height:34px; padding:3px 2px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.lov9-ch button[aria-pressed="true"]{ background:var(--fig-s, var(--s-logic)); border-color:transparent; color:#fff; }
.lov9-tb{ padding:12px 14px 0; }
.lov9-msg{ margin:7px 0 0; text-align:center; font:600 .92rem/1.4 var(--body); min-height:2.8em; } .lov9-msg.lov9-rtl{ direction:rtl; font-family:"IBM Plex Sans Arabic", var(--body); font-weight:500; min-height:3em; }
.lov9-out{ margin:6px 0 0; text-align:center; font:700 1rem/1.4 var(--mono); }
.lov9-go{ display:flex; gap:8px; justify-content:center; margin:8px 0 0; flex-wrap:wrap; }
.lov9-go .fig-btn[aria-pressed="true"]{ border-color:var(--fig-k, var(--k-logic)); box-shadow:0 0 0 1.5px var(--fig-k, var(--k-logic)); }
.lov9-w text.lov9-b{ font-weight:800; } .lov9-w text.lov9-r{ fill:var(--pen); }
.lov9-red{ fill:none; stroke:var(--pen); stroke-width:2.6; stroke-linejoin:round; }
.lov9-w input[type=range]{ width:100%; accent-color:var(--fig-k, var(--k-logic)); min-height:34px; margin:0; }
.lov9-w text.lov9-big{ font:800 21px var(--mono); } .lov9-w text.lov9-mono{ font:700 15px var(--mono); }
.lov9-cell{ fill:var(--paper); stroke:var(--ink); stroke-width:2; } .lov9-cell.lov9-on{ fill:color-mix(in srgb, var(--ok) 20%, var(--paper)); }
.lov9-lo{ fill:color-mix(in srgb, var(--graphite) 30%, var(--paper)); } .lov9-hi{ fill:color-mix(in srgb, var(--ok) 34%, var(--paper)); } .lov9-un{ fill:color-mix(in srgb, var(--pen) 15%, var(--paper)); }
.lov9-lab{ margin:6px 0 0; font:600 .88rem/1.3 var(--body); text-align:center; }
`;
  if (!document.getElementById('lov9-css')) { const s = document.createElement('style'); s.id = 'lov9-css'; s.textContent = CSS; document.head.appendChild(s); }
  const T = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;
  const L = s => `<bdi dir="ltr" style="white-space:nowrap">${s}</bdi>`;
  const Chips = ({ items, on, pick, label }) => html`<div className="lov9-ch" role="group" aria-label=${label || 'Examples'}>${items.map((s, j) => html`<button key=${j} aria-pressed=${String(on === j)} onClick=${() => pick(j)}>${T(s)}</button>`)}</div>`;
  const Msg = ({ ar, en, a }) => html`<p className=${'lov9-msg' + (ar ? ' lov9-rtl' : '')} aria-live="polite">${T(ar ? a : en)}</p>`;
  const Stage = ({ children }) => html`<div className="fig-stage"><div className="lov9-w" dir="ltr">${children}</div></div>`;
  // examples on top; every example starts its own steps
  const Tabbed = (items, In) => function ({ ar }) { const [k, setK] = useState(0), nm = x => ar && x.ta || x.t;
    return html`<figure className="fig"><div className="lov9-w lov9-tb" dir="ltr"><${Chips} items=${items.map(nm)} on=${k} pick=${setK} /></div><${In} key=${k} d=${items[k]} ar=${ar} /></figure>`; };

  const num = b => b.reduce((s, x) => s * 2 + x, 0), pad = (n, w) => bits(n, w).join(''), bin = n => n.toString(2);

  /* ── section 1: one register, five ways to move the data ── */
  const MV = [['Shift →', 'Shift →'], ['← Shift', '← Shift'], ['Load', 'Load'], ['Rotate →', 'Rotate →'], ['← Rotate', '← Rotate']];
  const move = (m, r, x, d) => m === 0 ? { r: [x, r[0], r[1], r[2]], out: r[3] } : m === 1 ? { r: [r[1], r[2], r[3], x], out: r[0] } : m === 2 ? { r: d.slice() } : m === 3 ? { r: [r[3], r[0], r[1], r[2]], out: r[3] } : { r: [r[1], r[2], r[3], r[0]], out: r[0] };
  function Shift({ ar }) { const [m, setM] = useState(0), [e, set] = useState({ r: [0, 0, 0, 0], p: 0, out: [], l: null }), [d, setD] = useState([1, 0, 1, 1]);
    const go = x => { const n = move(m, e.r, x, d); set({ r: n.r, p: e.p + 1, out: n.out === undefined ? e.out : e.out.concat(n.out).slice(-6), l: { x, o: n.out } }); };
    const pick = k => { setM(k); set({ r: k > 2 ? [1, 0, 1, 1] : [0, 0, 0, 0], p: 0, out: [], l: null }); }, ser = m < 2, rot = m > 2, right = m === 0 || m === 3, l = e.l, st = e.r.join('');
    const X = i => 75 + i * 40, arr = (x, y, s) => html`<path className="lok-du" d=${`M${x} ${y}l${-9 * s} -5v10z`} />`;
    const en = !l ? (ser ? 'Send 1, 0, 1, 1 in this order, one bit for each clock pulse.' : m === 2 ? 'Set the four parallel inputs, then give <b>one</b> clock pulse.' : 'The register holds 1011. The bit that leaves comes back at the other end.')
      : ser ? `Pulse ${e.p}: ${l.x} enters on the ${right ? 'left' : 'right'}, ${l.o} leaves on the ${right ? 'right' : 'left'}. The register holds <b>${st}</b>.` : m === 2 ? `One pulse loaded all four bits together: <b>${st}</b>.` : `Pulse ${e.p}: the ${l.o} left on the ${right ? 'right' : 'left'} and came back. <b>${st}</b>${e.p % 4 ? '' : ': four rotations give the same word again'}.`;
    const a = !l ? (ser ? `ابعت ${L('1, 0, 1, 1')} بالترتيب ده، bit مع كل pulse.` : m === 2 ? 'ظبط الأربع مدخلات، وبعدين اديله pulse <b>واحدة</b>.' : `الـ register فيه ${L('1011')}. الـ bit اللي بتخرج بترجع من الناحية التانية.`)
      : ser ? `بعد pulse ${e.p}: دخل ${l.x} من ${right ? 'الشمال' : 'اليمين'}، وخرج ${l.o} من ${right ? 'اليمين' : 'الشمال'}. جواه ${L('<b>' + st + '</b>')}.` : m === 2 ? `الـ pulse الواحدة دخلت الأربع bits مع بعض: ${L('<b>' + st + '</b>')}.` : `بعد pulse ${e.p}: الـ ${l.o} خرج من ${right ? 'اليمين' : 'الشمال'} ورجع من الناحية التانية. ${L('<b>' + st + '</b>')}${e.p % 4 ? '' : '، وده نفس الرقم بعد أربع لفات'}.`;
    return html`<figure className="fig"><${Stage}><${Chips} items=${MV.map(x => x[0])} on=${m} pick=${pick} label="Type of data movement" />
      <${Svg} w=${310} h=${126} label=${`4-bit register holding ${st}`}>
        ${e.r.map((b, i) => html`<g key=${i}><rect x=${X(i)} y="44" width="40" height="42" className=${'lov9-cell' + (b ? ' lov9-on' : '')} /><text x=${X(i) + 20} y="72" textAnchor="middle" className=${'lov9-big ' + (b ? 'lok-t1' : 'lok-t0')}>${b}</text><${Txt} x=${X(i) + 20} y=${36} s=${14} c="lok-mu">Q${3 - i}</${Txt}></g>`)}
        ${ser && html`<g><${Wire} pts=${[[right ? 44 : 236, 65], [right ? 70 : 266, 65]]} /><${Wire} pts=${[[right ? 236 : 44, 65], [right ? 262 : 74, 65]]} />${right ? html`<g>${arr(74, 65, 1)}${arr(270, 65, 1)}</g>` : html`<g>${arr(236, 65, -1)}${arr(40, 65, -1)}</g>`}
          <${Txt} x=${right ? 24 : 290} y=${59} s=${14}>in</${Txt}><${Txt} x=${right ? 24 : 290} y=${78} c="lov9-mono">${l ? l.x : '·'}</${Txt}><${Txt} x=${right ? 290 : 22} y=${59} s=${14}>out</${Txt}><${Txt} x=${right ? 290 : 22} y=${78} c="lov9-mono">${l ? l.o : '·'}</${Txt}></g>`}
        ${rot && html`<g><${Wire} pts=${right ? [[236, 65], [258, 65], [258, 106], [52, 106], [52, 65], [68, 65]] : [[74, 65], [52, 65], [52, 106], [258, 106], [258, 65], [242, 65]]} v=${l ? l.o : undefined} />${right ? arr(74, 65, 1) : arr(236, 65, -1)}</g>`}
        ${m === 2 && d.map((b, i) => html`<g key=${'d' + i}><${Wire} pts=${[[X(i) + 20, 87], [X(i) + 20, 102]]} v=${b} /><${SvgSwitch} x=${X(i) + 20} y=${113} v=${b} label=${'D' + (3 - i)} set=${() => setD(d.map((z, j) => j === i ? 1 - z : z))} /></g>`)}
        ${ser && html`<${Txt} x=${155} y=${112} s=${14} c="lok-mu">sent out so far: ${e.out.join(', ') || 'none'}</${Txt}>`}</${Svg}>
      <div className="lov9-go">${ser ? [1, 0].map(x => html`<button key=${x} className="fig-btn solid" onClick=${() => go(x)}>${(ar ? 'ادخل ' : 'Clock in ') + x}</button>`) : html`<button className="fig-btn solid" onClick=${() => go(0)}>${ar ? 'اديله pulse' : 'Clock pulse'}</button>`}<button className="fig-btn" onClick=${() => pick(m)}>${ar ? 'من الأول' : 'Reset'}</button></div>
      <${Msg} ar=${ar} en=${en} a=${a} /></${Stage}></figure>`; }

  /* ── section 2: Moore and Mealy, the two tablet counters ── */
  function Moore({ ar }) { const [m, setM] = useState(0), [e, set] = useState({ s: 0, n: 25 }), n = m ? e.n : 25, s = e.s, F = s >= n ? 1 : 0, w = m ? 7 : 5;
    const step = k => { let x = s; for (let i = 0; i < k; i++) x = x >= n ? 0 : x + 1; set({ ...e, s: x }); };
    return html`<figure className="fig"><${Stage}><${Chips} items=${['Moore', 'Mealy']} on=${m} pick=${k => { setM(k); set({ s: 0, n: 25 }); }} label="Machine" />
      <${Svg} w=${310} h=${m ? 140 : 112} label=${`${m ? 'Mealy' : 'Moore'} machine in state ${s}, output ${F}`}>
        <${Block} x=${44} y=${30} w=${98} h=${66} title=${String(s)} sub=${pad(s, w)} stub=${14} left=${[{ clk: 1 }]} right=${[{ o: '' }]} /><${Txt} x=${93} y=${20} s=${14}>Memory: state</${Txt}><${Txt} x=${26} y=${68} a="end" s=${14}>CLK</${Txt}>
        <${Wire} pts=${[[156, 63], [172, 63]]} /><path className="lok-du" d="M180 63l-10 -5v10z" /><${Block} x=${180} y=${38} w=${66} h=${50} title=${'= ' + n + '?'} stub=${20} hot=${!!m} right=${[{ v: F, o: '' }]} /><${Txt} x=${213} y=${28} s=${14}>Logic</${Txt}>
        <${Lamp} x=${280} y=${63} v=${F} /><${Txt} x=${280} y=${94} s=${14}>stop</${Txt}>
        ${m ? html`<g><${Wire} pts=${[[213, 118], [213, 98]]} /><path className="lok-du" d="M213 89l-5 10h10z" /><${Txt} x=${213} y=${134} c="lok-hk">input: size ${n}</${Txt}></g>` : null}</${Svg}>
      ${m ? html`<div className="lov9-go">${[25, 50, 100].map(x => html`<button key=${x} className="fig-btn" aria-pressed=${String(n === x)} onClick=${() => set({ ...e, n: x })}>${x}</button>`)}</div>` : null}
      <div className="lov9-go"><button className="fig-btn solid" onClick=${() => step(1)}>${ar ? 'قرص +1' : 'Tablet +1'}</button><button className="fig-btn" onClick=${() => step(5)}>+5</button><button className="fig-btn" onClick=${() => set({ ...e, s: n })}>${ar ? 'لحد ' : 'Go to '}${n}</button></div>
      <${Msg} ar=${ar} en=${F ? `State ${s}${s === n ? '' : ' is past ' + n}: the output stops the flow. ${m ? 'Now change the <b>size</b> without a tablet: the output changes at once.' : 'The next pulse recycles to 0 for the next bottle.'}` : `State ${s}: the tablets flow. The output depends on ${m ? 'the state <b>and</b> the size input' : 'the state <b>only</b>'}.`}
        a=${F ? `الـ state بقت ${s}${s === n ? '' : ' وعدّت ' + n}: الخرج بيوقف الأقراص. ${m ? 'غيّر <b>الحجم</b> من غير ولا قرص: الخرج هيتغير في ساعتها.' : 'الـ pulse الجاية ترجّعه لصفر للإزازة الجديدة.'}` : `الـ state بقت ${s} والأقراص نازلة. الخرج معتمد على ${m ? 'الـ state <b>ومعاها</b> مدخل الحجم' : 'الـ state <b>بس</b>'}.`} /></${Stage}></figure>`; }

  /* ── sections 3 and 4: the ripple counter. Every flip-flop toggles when the one before it falls, a little later ── */
  const DL = .16, ripple = n => { const N = 1 << n, tr = Array.from({ length: n }, () => [[0, 0]]), log = []; let q = Array(n).fill(0); for (let p = 1; p <= N; p++) { const ch = []; for (let i = 0; i < n; i++) { q[i] = 1 - q[i]; ch.push([i, q[i]]); tr[i].push([p + i * DL, q[i]]); if (q[i]) break; } log.push({ p, q: q.slice(), ch }); } return { N, tr, log }; };
  const clk = N => [[0, 0]].concat(Array.from({ length: N }, (_, i) => [[i + 1, 1], [i + 1.5, 0]]).flat());
  const CN = [{ t: '2 bits', ta: '2 bits', n: 2 }, { t: '3 bits', ta: '3 bits', n: 3 }];
  function AsyncIn({ d, ar }) { const n = d.n, { N, tr, log } = ripple(n), word = q => q.slice().reverse().join('');
    const steps = [{ q: Array(n).fill(0), ch: [], en: `D = Q′ makes every flip-flop toggle. CLK reaches only FF0. Start: <b>${'0'.repeat(n)}</b>.`, ar: `التوصيلة ${L('D = Q′')} بتخلي كل flip-flop يقلب. الـ CLK واصل لـ FF0 بس. البداية ${L('<b>' + '0'.repeat(n) + '</b>')}.` }].concat(log.map(g => { const c = g.ch.map(([i, v]) => `Q${i} ${v ? '↑' : '↓'}`), last = g.p === N; return { q: g.q, ch: g.ch.map(x => x[0]),
      en: `Pulse ${g.p}: ${c.join(', then ')}. Count <b>${word(g.q)}</b>${last ? ': it recycles' : ' = ' + g.p}.`, ar: `في pulse ${g.p}: ${L(c.join(' → '))}. العدد ${L('<b>' + word(g.q) + '</b>' + (last ? '' : ' = ' + g.p))}${last ? '، ورجع من الأول' : ''}.` }; }));
    const [i, ctl] = useSteps(steps.length, 2300), S = steps[i], w = 50, xs = n === 3 ? [46, 142, 238] : [66, 190], y = 24, h = 64, y1 = y + h / 4, y2 = y + h * .75;
    return html`<${Stage}><${Svg} w=${310} h=${128} label=${`Asynchronous counter, count ${word(S.q)}`}>${xs.map((x, k) => { const q = S.q[k], nq = 1 - q, nx = xs[k + 1]; return html`<g key=${k}>
          <${Block} x=${x} y=${y} w=${w} h=${h} title="" stub=${10} hot=${S.ch.includes(k)} left=${[{ t: 'D', v: nq, o: '' }, { clk: 1 }]} right=${[{ t: 'Q', v: q, o: '' }, { t: 'Q′', v: nq, o: '' }]} />
          <${Wire} pts=${[[x + w + 10, y2], [x + w + 10, 100], [x - 14, 100], [x - 14, y1], [x - 10, y1]]} v=${nq} dots=${nx ? [[x + w + 10, y2]] : []} />${nx && html`<${Wire} pts=${[[x + w + 10, y2], [nx - 10, y2]]} v=${nq} />`}
          <${Wire} pts=${[[x + w + 10, y1], [x + w + 10, 14]]} v=${q} /><${Txt} x=${x + w + 5} y=${13} a="end" c=${q ? 'lok-t1' : 'lok-t0'}>Q${k} = ${q}</${Txt}><${Txt} x=${x + w / 2} y=${120} s=${14} c="lok-mu">FF${k}</${Txt}></g>`; })}
        ${n === 3 ? html`<g><${Wire} pts=${[[6, y2], [36, y2]]} /><${Txt} x=${1} y=${y2 - 9} a="start" s=${14}>CLK</${Txt}></g>` : html`<g><${Wire} pts=${[[38, y2], [56, y2]]} /><${Txt} x=${34} y=${y2 + 5} a="end" s=${14}>CLK</${Txt}></g>`}</${Svg}>
      <${Timing} n=${N + .9} w=${310} rh=${27} lab=${40} upto=${i ? i + .9 : .5} marks=${i ? [i] : []} label="Clock and outputs" rows=${[{ t: 'CLK', tr: clk(N), c: 'var(--ink)' }].concat(tr.map((r, k) => ({ t: 'Q' + k, tr: r, out: true })))} /></${Stage}>
      <${Cap} ...${S} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} />`; }

  /* ── sections 5 and 6: the synchronous counter. J and K are read just before the common edge ── */
  function SyncIn({ d, ar }) { const n = d.n, N = 1 << n, W = p => pad(p % N, n), T1 = [0]; const steps = Array.from({ length: N }, (_, p) => { const q0 = p & 1, q1 = p >> 1 & 1, j = [1, q0, q0 & q1].slice(0, n), t = j.map((x, k) => x ? k : -1).filter(k => k >= 0), nx = W(p + 1);
        return { p, j, q: [0, 1, 2].slice(0, n).map(k => p >> k & 1), en: `Before pulse ${p + 1} the count is ${W(p)}. J = K = 1 at ${t.map(k => 'FF' + k).join(', ')}: ${t.length > 1 ? 'they toggle <b>together</b>' : 'only it toggles'}. Next <b>${nx}</b>.`, ar: `قبل pulse ${p + 1} العدد ${L(W(p))}. عند ${L(t.map(k => 'FF' + k).join(', '))} فيه ${L('J = K = 1')}، ف${t.length > 1 ? 'بيقلبوا <b>مع بعض</b>' : 'ده بس اللي هيقلب'}. بعدها ${L('<b>' + nx + '</b>')}.` }; });
    const [i, ctl] = useSteps(steps.length, 2500), S = steps[i], y = 30, h = 72, w = 40, yj = y + h / 6, yc = y + h / 2, yk = y + h * 5 / 6, xs = n === 3 ? [46, 126, 258] : [70, 186], bus = 122;
    const out = Array.from({ length: n }, (_, k) => [[0, 0]].concat(Array.from({ length: N }, (_, p) => [p + 1, (p + 1) >> k & 1])).filter((e, j, a) => !j || e[1] !== a[j - 1][1])), [q0, q1, q2] = S.q;
    const lab = (x, k) => html`<${Txt} key=${'l' + k} x=${x + w / 2} y=${y - 6} c=${S.q[k] ? 'lok-t1' : 'lok-t0'}>Q${k} = ${S.q[k]}</${Txt}>`;
    return html`<${Stage}><${Svg} w=${310} h=${134} label=${`Synchronous counter, count ${W(S.p)}`}>
        <${Wire} pts=${[[32, bus], [xs[n - 1] - 14, bus]]} dots=${xs.slice(0, -1).map(x => [x - 14, bus])} /><${Txt} x=${28} y=${127} a="end" s=${14}>CLK</${Txt}>${xs.map((x, k) => html`<${Wire} key=${k} pts=${[[x - 14, bus], [x - 14, yc], [x - 8, yc]]} />`)}
        ${xs.map((x, k) => { const v = S.j[k], e = k === 0 ? x - 22 : k === 1 ? x - 24 : x - 24; return html`<g key=${'b' + k}><${Wire} pts=${[[x - 8, yj], [e, yj], [e, yk], [x - 8, yk]]} v=${v} /><${Block} x=${x} y=${y} w=${w} h=${h} title="" stub=${8} hot=${!!v} left=${[{ t: 'J', v, o: '' }, { clk: 1 }, { t: 'K', v, o: '' }]} right=${k < n - 1 ? [{ v: S.q[k], o: '' }, null, null] : []} />${lab(x, k)}</g>`; })}
        <${Txt} x=${xs[0] - 27} y=${yj + 5} a="end" c="lok-t1">1</${Txt}><${Wire} pts=${[[xs[0] - 25, yj], [xs[0] - 20, yj]]} v=${1} />
        ${n === 3 ? html`<g><${Wire} pts=${[[94, yj], [102, yj]]} v=${q0} dots=${[[98, yj]]} /><${Wire} pts=${[[98, yj], [98, 8], [184, 8], [184, 58], [190, 58]]} v=${q0} /><${Wire} pts=${[[174, yj], [177, yj], [177, 77], [190, 77]]} v=${q1} /><${Gate} type="AND" x=${190} y=${48.5} w=${34} h=${38} stub=${0} ins=${[q0, q1]} /><${Wire} pts=${[[224, 67.5], [234, 67.5]]} v=${q0 & q1} dots=${[[234, 67.5]]} /></g>` : html`<${Wire} pts=${[[118, yj], [162, yj]]} v=${q0} />`}</${Svg}>
      <${Timing} n=${N + .9} w=${310} rh=${27} lab=${40} upto=${i + .95} marks=${[i + 1]} label="Clock and outputs" rows=${[{ t: 'CLK', tr: clk(N), c: 'var(--ink)', edge: 'rise' }].concat(out.map((r, k) => ({ t: 'Q' + k, tr: r, out: true })))} /></${Stage}>
      <${Cap} ...${S} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} />`; }

  /* ── sections 8 and 9: logic levels and noise. All limits from the lecture's table ── */
  const FAM = [{ t: '5 V CMOS', V: 5, il: 1.5, ih: 3.5, ol: .33, oh: 4.4 }, { t: '3.3 V CMOS', V: 3.3, il: .8, ih: 2, ol: .4, oh: 2.4 }, { t: 'TTL', V: 5, il: .8, ih: 2, ol: .4, oh: 2.4 }], r2 = x => Math.round(x * 100) / 100;
  function Levels({ ar }) { const [f, setF] = useState(0), [hi, setHi] = useState(1), [z, setZ] = useState(0), F = FAM[f], from = hi ? F.oh : F.ol, v = r2(hi ? from - z : from + z), read = v <= F.il ? 0 : v >= F.ih ? 1 : 2, mar = r2(hi ? F.oh - F.ih : F.il - F.ol), ok = read === hi;
    const X = t => 20 + t / 5 * 270, bar = (y, a, b, c) => html`<rect x=${X(a)} y=${y} width=${X(b) - X(a)} height="26" className=${c} />`, vs = s => String(s);
    return html`<figure className="fig"><${Stage}><${Chips} items=${FAM.map(x => x.t)} on=${f} pick=${k => { setF(k); setZ(0); }} label="Family" />
      <${Svg} w=${310} h=${172} label=${`${F.t}: the input sees ${v} V`}>
        <${Txt} x=${20} y=${15} a="start" s=${14}>Output may give</${Txt}>${bar(22, 0, F.ol, 'lov9-lo')}${bar(22, F.oh, F.V, 'lov9-hi')}<rect x=${X(0)} y="22" width=${X(F.V) - X(0)} height="26" className="lok-ln" /><${Txt} x=${F.V - F.oh < .8 ? X(F.oh) - 5 : (X(F.oh) + X(F.V)) / 2} y=${40} a=${F.V - F.oh < .8 ? 'end' : 'middle'} s=${14}>HIGH</${Txt}><${Txt} x=${X(F.ol) + 5} y=${40} a="start" s=${14}>LOW</${Txt}>
        <${Txt} x=${20} y=${146} a="start" s=${14}>Input accepts</${Txt}>${bar(104, 0, F.il, 'lov9-lo')}${bar(104, F.il, F.ih, 'lov9-un')}${bar(104, F.ih, F.V, 'lov9-hi')}<rect x=${X(0)} y="104" width=${X(F.V) - X(0)} height="26" className="lok-ln" /><${Txt} x=${(X(0) + X(F.il)) / 2} y=${122} s=${14}>LOW</${Txt}><${Txt} x=${(X(F.il) + X(F.ih)) / 2} y=${122} s=${14} c="lov9-r">?</${Txt}><${Txt} x=${(X(F.ih) + X(F.V)) / 2} y=${122} s=${14}>HIGH</${Txt}>
        <path className="lok-dash" d=${`M${X(from)} 48V72`} /><path className="lov9-red" d=${`M${X(from)} 72H${X(v)}V100`} /><circle cx=${X(v)} cy="104" r="5" style=${{ fill: 'var(--pen)' }} />
        <${Txt} x=${v > 2.5 ? X(v) - 8 : X(v) + 8} y=${92} a=${v > 2.5 ? 'end' : 'start'} c="lov9-mono">${v} V</${Txt}>${[0, 1, 2, 3, 4, 5].map(t => html`<${Txt} key=${t} x=${X(t)} y=${167} s=${14} c="lok-mu">${t}</${Txt}>`)}</${Svg}>
      <div className="lov9-go"><button className="fig-btn" aria-pressed=${String(!hi)} onClick=${() => { setHi(0); setZ(0); }}>${ar ? 'خرج LOW' : 'Output LOW'}</button><button className="fig-btn" aria-pressed=${String(!!hi)} onClick=${() => { setHi(1); setZ(0); }}>${ar ? 'خرج HIGH' : 'Output HIGH'}</button></div>
      <p className="lov9-lab">${ar ? 'التشويش' : 'Noise'}: <bdi dir="ltr">${z} V</bdi></p><input type="range" min="0" max="1.6" step="0.05" value=${z} aria-label="Noise in volts" onInput=${e => setZ(+e.target.value)} />
      <${Msg} ar=${ar} en=${`Margin: ${vs(hi ? F.oh : F.il)} − ${vs(hi ? F.ih : F.ol)} = <b>${mar} V</b>. ${ok ? `The input still reads ${hi ? 'HIGH' : 'LOW'}.` : read === 2 ? 'Too much noise: the reading is <b>unpredictable</b>.' : 'The bit was read <b>wrong</b>!'}`} a=${`الهامش ${L(`${vs(hi ? F.oh : F.il)} − ${vs(hi ? F.ih : F.ol)} = <b>${mar} V</b>`)}. ${ok ? `المدخل لسه قاري ${hi ? 'HIGH' : 'LOW'}.` : read === 2 ? 'التشويش زاد: القراية <b>مش مضمونة</b>.' : 'الـ bit اتقرت <b>غلط</b>!'}`} /></${Stage}></figure>`; }

  /* ── section 12: CMOS gates as switches. A p-channel closes on 0, an n-channel on 1 ── */
  const Sw = ({ x, y, on, p, g, name, side = 1 }) => html`<g><${Wire} pts=${[[x, y], [x, y + 10]]} v=${on ? (p ? 1 : 0) : undefined} /><${Wire} pts=${on ? [[x, y + 10], [x, y + 32]] : [[x + 13, y + 13], [x, y + 32]]} v=${on ? (p ? 1 : 0) : undefined} /><${Wire} pts=${[[x, y + 32], [x, y + 42]]} v=${on ? (p ? 1 : 0) : undefined} />
      <circle cx=${x} cy=${y + 10} r="3" className="lok-du" /><circle cx=${x} cy=${y + 32} r="3" className="lok-du" /><${Txt} x=${x + side * 18} y=${y + 17} a=${side > 0 ? 'start' : 'end'} s=${14}>${name}</${Txt}><${Txt} x=${x + side * 18} y=${y + 34} a=${side > 0 ? 'start' : 'end'} s=${14} c=${on ? (p ? 'lok-t1' : 'lok-hk') : 'lok-mu'}>${g}</${Txt}></g>`;
  const CG = [{ t: 'Inverter', v: ['A'], par: null }, { t: 'NAND', v: ['A', 'B'], par: 'p' }, { t: 'NOR', v: ['A', 'B'], par: 'n' }];
  function CmosIn({ d, ar }) { const [e, set] = useState({ A: 0, B: 0 }), two = d.v.length > 1, P = d.v.map(k => 1 - e[k]), N = d.v.map(k => e[k]), pp = d.par === 'p', up = two ? (pp ? P[0] | P[1] : P[0] & P[1]) : P[0], out = up, x = 130;
    const rail = (y, t, v) => html`<g><${Wire} pts=${[[70, y], [190, y]]} v=${v} /><${Txt} x=${64} y=${y + 5} a="end" s=${14}>${t}</${Txt}></g>`, lab = (n, k) => `${k} = ${e[k]}`;
    const sw = (n, k, p, X, Y, s) => html`<${Sw} key=${n} x=${X} y=${Y} p=${p} on=${p ? 1 - e[k] : e[k]} name=${n + (p ? ' p' : ' n')} g=${lab(n, k)} side=${s} />`;
    let body, H; if (!two) { H = 128; body = html`<g>${sw('Q1', 'A', true, x, 14, 1)}${sw('Q2', 'A', false, x, 72, 1)}<${Wire} pts=${[[x, 56], [x, 72]]} v=${out} /><${Wire} pts=${[[x, 64], [222, 64]]} v=${out} dots=${[[x, 64]]} /></g>`; }
    else if (pp) { H = 172; body = html`<g>${sw('Q1', 'A', true, 90, 14, 1)}${sw('Q2', 'B', true, 165, 14, 1)}<${Wire} pts=${[[90, 56], [90, 64], [165, 64], [165, 56]]} v=${out} /><${Wire} pts=${[[x, 64], [x, 72]]} v=${out} dots=${[[x, 64]]} /><${Wire} pts=${[[165, 64], [222, 64]]} v=${out} />${sw('Q3', 'A', false, x, 72, 1)}${sw('Q4', 'B', false, x, 114, 1)}</g>`; }
    else { H = 172; body = html`<g>${sw('Q1', 'A', true, x, 14, 1)}${sw('Q2', 'B', true, x, 56, 1)}<${Wire} pts=${[[90, 114], [90, 106], [165, 106], [165, 114]]} v=${out} /><${Wire} pts=${[[x, 98], [x, 106]]} v=${out} dots=${[[x, 106]]} /><${Wire} pts=${[[165, 106], [222, 106]]} v=${out} />${sw('Q3', 'A', false, 90, 114, 1)}${sw('Q4', 'B', false, 165, 114, 1)}</g>`; }
    const oy = !two || pp ? 64 : 106, on = (two ? [['Q1', P[0]], ['Q2', P[1]], ['Q3', N[0]], ['Q4', N[1]]] : [['Q1', P[0]], ['Q2', N[0]]]).filter(q => q[1]).map(q => q[0]).join(', ');
    return html`<${Stage}><${Svg} w=${300} h=${H} label=${`CMOS ${d.t}: output ${out}`}>${rail(14, '+VDD', 1)}${rail(H - 14, 'GND', 0)}${body}<${Lamp} x=${236} y=${oy} v=${out} /><${Txt} x=${260} y=${oy + 5} a="start" c=${out ? 'lok-t1' : 'lok-t0'}>${out ? 'HIGH' : 'LOW'}</${Txt}></${Svg}>
      <${Switches} items=${d.v.map(k => [k, e[k]])} set=${k => set({ ...e, [k]: 1 - e[k] })} />
      <${Msg} ar=${ar} en=${`On: <b>${on}</b>. ${out ? 'There is a path up to +VDD and none to ground: <b>HIGH</b>.' : 'There is a path down to ground and none to +VDD: <b>LOW</b>.'}`} a=${`الشغالين ${L('<b>' + on + '</b>')}. ${out ? 'فيه طريق لفوق للـ VDD ومفيش طريق للأرض: <b>HIGH</b>.' : 'فيه طريق لتحت للأرض ومفيش طريق للـ VDD: <b>LOW</b>.'}`} /></${Stage}>`; }

  /* ── section 13: TTL as switches, open-collector, tri-state ── */
  const TG = [{ t: 'TTL inverter', ta: 'TTL inverter', k: 'inv', v: ['A'] }, { t: 'TTL NAND', ta: 'TTL NAND', k: 'nand', v: ['A', 'B'] }, { t: 'Open collector', ta: 'Open collector', k: 'oc', v: ['A'] }, { t: 'Tri-state', ta: 'Tri-state', k: 'tri', v: ['A'] }];
  function TtlIn({ d, ar }) { const [e, set] = useState({ A: 0, B: 1, E: 0, R: 0 }), all = d.v.every(k => e[k]), tri = d.k === 'tri', oc = d.k === 'oc', dn = tri ? !e.E && !!e.A : all, upq = tri ? !e.E && !e.A : oc ? false : !all, out = dn ? 0 : upq || (oc && e.R) ? 1 : 'Z', q2 = all ? 1 : 0, x = 180;
    const on = k => set({ ...e, [k]: 1 - e[k] }), items = d.v.map(k => [k, e[k]]).concat(tri ? [['E', e.E, 'enable']] : oc ? [['R', e.R, ar ? 'المقاومة' : 'pull-up']] : []), names = tri ? ['Q1 p', 'Q2 n'] : ['Q4', 'Q3'], V = out === 'Z' ? undefined : out;
    const res = html`<g><path className=${'lok-w ' + (out === 1 ? 'lok-1' : '')} d=${`M${x} 14V20l6 3l-12 5l12 5l-12 5l12 5l-6 3V56`} /><${Txt} x=${x + 14} y=${40} a="start" s=${14}>pull-up</${Txt}></g>`;
    const M = tri ? (e.E ? ['Enable HIGH: both transistors are off. The output is disconnected: <b>high-Z</b>.', 'الـ enable بـ HIGH: الاتنين مقفولين والخرج مفصول: <b>high-Z</b>.'] : [`Enable LOW: a normal inverter. A = ${e.A} gives <b>${out ? 'HIGH' : 'LOW'}</b>.`, `الـ enable بـ LOW: inverter عادي. ${L('A = ' + e.A)} يطلع <b>${out ? 'HIGH' : 'LOW'}</b>.`])
      : oc ? (dn ? ['Q3 is on and pulls the output to ground: <b>LOW</b>.', 'الـ Q3 شغال وساحب الخرج للأرض: <b>LOW</b>.'] : e.R ? ['Q3 is off. The external resistor pulls the output up: <b>HIGH</b>.', 'الـ Q3 مقفول، والمقاومة الخارجية رفعت الخرج: <b>HIGH</b>.'] : ['Q3 is off and nothing pulls the output up. Add the <b>pull-up resistor</b>.', 'الـ Q3 مقفول ومفيش حاجة ترفع الخرج. حط <b>المقاومة</b>.'])
      : all ? [`${d.v.length > 1 ? 'All inputs HIGH' : 'Input HIGH'}: Q2 and Q3 on, Q4 off. Output <b>LOW</b>.`, `${d.v.length > 1 ? 'كل المدخلات HIGH' : 'المدخل HIGH'}: الـ Q2 والـ Q3 شغالين والـ Q4 مقفول. الخرج <b>LOW</b>.`] : [`${d.v.length > 1 ? 'A LOW input' : 'Input LOW'}: Q2 and Q3 off, Q4 on. Output <b>HIGH</b>.`, `${d.v.length > 1 ? 'فيه مدخل LOW' : 'المدخل LOW'}: الـ Q2 والـ Q3 مقفولين والـ Q4 شغال. الخرج <b>HIGH</b>.`];
    const ys = d.v.length > 1 ? [52, 76] : [64];
    return html`<${Stage}><${Svg} w=${310} h=${128} label=${`${d.t}: output ${out === 'Z' ? 'high impedance' : out}`}><${Wire} pts=${[[126, 14], [234, 14]]} v=${1} /><${Txt} x=${120} y=${19} a="end" s=${14}>${tri ? '+VDD' : 'VCC'}</${Txt}><${Wire} pts=${[[126, 114], [234, 114]]} v=${0} /><${Txt} x=${120} y=${119} a="end" s=${14}>GND</${Txt}>
        ${d.v.map((k, i) => html`<g key=${k}><${Txt} x=${2} y=${ys[i] + 5} a="start" c=${e[k] ? 'lok-t1' : 'lok-t0'}>${k}=${e[k]}</${Txt}><${Wire} pts=${[[34, ys[i]], [44, ys[i]]]} v=${e[k]} /></g>`)}
        ${tri ? html`<g><${Block} x=${44} y=${42} w=${70} h=${44} title="control" stub=${0} /><${Txt} x=${79} y=${104} s=${14} c=${e.E ? 'lok-t1' : 'lok-t0'}>enable ${e.E}</${Txt}></g>` : html`<g><${Block} x=${44} y=${42} w=${30} h=${44} title="Q1" stub=${0} /><${Wire} pts=${[[74, 64], [84, 64]]} v=${q2} /><${Block} x=${84} y=${42} w=${32} h=${44} title="Q2" stub=${0} hot=${!!q2} /><${Txt} x=${100} y=${102} s=${14} c=${q2 ? 'lok-t1' : 'lok-mu'}>${q2 ? 'on' : 'off'}</${Txt}></g>`}
        <path className="lok-dash" fill="none" d=${oc ? `M116 64H140V93H${x - 6}` : `M116 64H140M140 35V93M140 35H${x - 6}M140 93H${x - 6}`} />
        ${oc ? (e.R ? res : html`<${Txt} x=${x + 8} y=${40} a="start" s=${14} c="lok-mu">nothing here</${Txt}>`) : html`<${Sw} x=${x} y=${14} p=${true} on=${upq} name=${names[0]} g=${upq ? 'on' : 'off'} />`}<${Sw} x=${x} y=${72} on=${dn} name=${names[1]} g=${dn ? 'on' : 'off'} />
        <${Wire} pts=${[[x, 56], [x, 72]]} v=${V} /><${Wire} pts=${[[x, 64], [252, 64]]} v=${V} dots=${[[x, 64]]} /><${Txt} x=${256} y=${69} a="start" c=${out === 'Z' ? 'lov9-r' : out ? 'lok-t1' : 'lok-t0'}>${out === 'Z' ? (tri ? 'high-Z' : 'open') : out ? 'HIGH' : 'LOW'}</${Txt}></${Svg}>
      <${Switches} items=${items} set=${on} /><${Msg} ar=${ar} en=${M[0]} a=${M[1]} /></${Stage}>`; }

  Object.assign(window.FIGS, { 'lo-shift': Shift, 'lo-moore': Moore, 'lo-async': Tabbed(CN, AsyncIn), 'lo-sync': Tabbed(CN, SyncIn), 'lo-levels9': Levels, 'lo-cmosgate': Tabbed(CG, CmosIn), 'lo-ttlgate': Tabbed(TG, TtlIn) });
})();
