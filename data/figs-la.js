// Visuals for the Linear Algebra notes (names 'la-…'), built on figs.js (window.FIGKIT).
// Every label and caption comes from the course material and the site's notes. build.mjs copies this file to data/; app.js loads it on demand.
(function(){ if (!document.getElementById('fla-accent')) { const s = document.createElement('style'); s.id = 'fla-accent'; s.textContent = '[data-fig^="la-"]{ --fig-k: var(--k-mm); --fig-s: var(--s-mm); }'; document.head.appendChild(s); } })();
/* ── part L0 ── */
// Linear Algebra drawing kit: window.LAKIT. Shared by every lecture's visuals (figs-<n>.js). Only the Lecture 5, 6, 8 builder edits it; add what you need in your own file.
// The assembler puts this part first. In a book, read window.LAKIT inside a component's render and draw nothing while it is missing: const L = window.LAKIT; if (!L) return null;
//
// EXACT NUMBERS (fractions {n, d}, always reduced, d > 0). Every function takes a fraction, a whole number or a text such as '-7/2' or '0.5'.
//   Q(x)  add(a,b) sub(a,b) mul(a,b) div(a,b) neg(a) inv1(a)  eq(a,b) isZ(a) sgn(a) val(a)      val gives the ordinary JS number for drawing
//   str(a)  -> '−7/2' (plain text, real minus sign)      nh(a) -> HTML with a stacked fraction (for Txt or dangerouslySetInnerHTML)      par(a) -> '(−3)' for a negative, '3' otherwise
//
// MATRICES are arrays of rows; results hold fractions.                         Mx([[1,'1/2'],[0,3]])
//   det(M)  minor(M,i,j) (the smaller matrix, 0-based)  cof(M,i,j)  adj(M)  transpose(M)  times(A,B)  plus(A,B)  minus(A,B)  scale(r,M)  inverse(M) (null when singular)  ident(n)
//   swapCol(M,j,col) = M with column j replaced by the list col (Cramer)       join(A,B) = [A | B] side by side           part(M,c0,c1) = columns c0..c1-1       same(A,B)
//   rowOp(M, op) with op = { t:'swap', i, j } | { t:'mul', i, r } | { t:'add', i, j, r }  (add: R_i + r R_j)   opText(op) -> 'R₂ − 2R₁'
//   diag3(M) -> { plus:[3 products], minus:[3 products] } of the diagonal rule
//
// Matrix  { m, kind = 'b' | 'v' | 'n', bar, rows, cols, cells, outR, outC, dim, size = 16, w, side, onCell, label }
//         kind: square brackets, determinant bars, or none. m may hold numbers, fractions or ready texts ('a', '+', 'x'). bar = k draws the line of an augmented matrix after k columns.
//         rows / cols / cells = what to colour: { 0:'k', 2:'r' } or [0, 2] (accent); cells use 'i,j' keys: { '0,1':'g' }. Tones: k accent, r red, g green, y grey. A cell beats a row, a row beats a column.
//         outR / outC = rows / columns crossed out with a red line (lists). dim = (i, j) => true fades a cell. side = a short text beside every row. onCell(i, j) makes the cells buttons. w = smallest width of a cell in px.
//         <${Matrix} m=${[[1,2],[3,4]]} kind="v" outR=${[0]} outC=${[1]} cells=${{ '0,1':'k' }} />
// Line    { children, wrap } a centred row for matrices and signs:                <${Line}><${Matrix} m=${A} /><${Op}>·</${Op}><${Matrix} m=${B} /></${Line}>
// Op      { children } a sign (=, ·, +) between two matrices. Txt { s } a line of HTML. M(s) a formula whose numbers change: M('x = {9/3} = 3'), {a/b} fraction, x^2, a_1.
// Cells   { items: [[label, value, tone]], n = 3 } a row of small boxes for live numbers (HTML).
// Chips   { items, on, pick, label } a row of choice buttons.   Slide { label, val, min, max, step, v, set } a slider.
// Steps   { ar, steps: [{ en, ar, ... }], draw(step, i), ms = 3600, top } a whole figure with captions and the Back / Next / Replay bar. top = things above the drawing (Chips).
// Frame   { ar, en, art, children } a whole figure without steps: drawing and one caption.
//
// Plot    { x:[x0,x1], y:[y0,y1], w = 300, h = 200, xt, yt, grid, xl, yl, label, draw(g) } an SVG with axes. xt / yt = tick numbers. Inside draw:
//         g.X(x) g.Y(y) pixels;  g.curve(f, { c, a, b, dash }) samples f;  g.par(fx, fy, t0, t1, { c }) a parametric curve;  g.line(a, b, c, { c }) the line ax + by = c;
//         g.seg(x1,y1,x2,y2,{ c, dash, w });  g.vec(x1,y1,x2,y2,{ c }) an arrow;  g.poly([[x,y],..],{ c });  g.dot(x,y,{ c, r });  g.text(x,y,'s',{ c, dx, dy, a }) a = text-anchor.
//         c = tone k r g y i(ink). Curves are clipped to the window. Text is 15 px in a 300-wide drawing: keep w <= 310.
(function () {
  const { html, useSteps, Cap, Bar } = window.FIGKIT;
  const CSS = `
.lak{ --lak:var(--fig-k, var(--hf-k, var(--k-la))); --las:var(--fig-s, var(--s-la)); max-width:440px; margin:0 auto; color:var(--ink); }
.lak-line{ display:flex; align-items:center; justify-content:center; gap:7px; margin:4px 0; min-width:0; } .lak-line.lak-wr{ flex-wrap:wrap; }
.lak-op{ font:600 17px/1 var(--body); color:var(--ink); white-space:nowrap; }
.lak-mx{ --lak:var(--fig-k, var(--hf-k, var(--k-la))); position:relative; display:inline-grid; align-items:stretch; font-weight:500; font-family:var(--body); color:var(--ink); padding:2px 6px; border:0 solid currentColor; border-width:0 2px; direction:ltr; font-variant-numeric:tabular-nums; }
.lak-mx.lak-n{ border-color:transparent; }
.lak-mx.lak-b::before, .lak-mx.lak-b::after{ content:""; position:absolute; top:0; bottom:0; width:6px; border:0 solid currentColor; border-width:2px 0; pointer-events:none; } .lak-mx.lak-b::before{ left:0; } .lak-mx.lak-b::after{ right:0; }
.lak-c{ display:grid; place-items:center; padding:2px 3px; margin:1px; border-radius:5px; border:0; background:none; color:inherit; font:inherit; line-height:1.25; white-space:nowrap; transition:background .35s, opacity .35s; box-sizing:border-box; }
button.lak-c{ cursor:pointer; min-height:32px; border:1.5px dashed var(--line); }
.lak-c.lak-k{ background:color-mix(in srgb, var(--lak) 26%, transparent); font-weight:700; } .lak-c.lak-r{ background:color-mix(in srgb, var(--pen) 22%, transparent); font-weight:700; } .lak-c.lak-g{ background:color-mix(in srgb, var(--ok) 26%, transparent); font-weight:700; } .lak-c.lak-y{ background:color-mix(in srgb, var(--graphite) 18%, transparent); }
.lak-c.lak-dim{ opacity:.28; }
.lak-cut{ background:var(--pen); border-radius:2px; opacity:.8; pointer-events:none; z-index:1; } .lak-cut.lak-h{ height:3px; align-self:center; } .lak-cut.lak-v{ width:3px; justify-self:center; }
.lak-bar{ width:0; border-left:1.8px solid var(--graphite); justify-self:center; margin:0 3px; }
.lak-side{ align-self:center; padding-left:12px; font:600 13px/1.2 var(--body); color:var(--lak); white-space:nowrap; }
.lak-fr{ display:inline-grid; text-align:center; vertical-align:middle; font-size:.82em; line-height:1.12; margin:0 1px; } .lak-fr > span{ padding:0 2px; } .lak-fr > span + span{ border-top:1.4px solid currentColor; } .lak-fm{ display:inline-flex; align-items:center; }
.lak-t{ margin:4px 0; text-align:center; font-size:1rem; line-height:1.5; }
.lak-cells{ display:grid; gap:6px; margin-top:8px; } .lak-cells > div{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:5px 2px; text-align:center; font-size:.8rem; line-height:1.3; min-width:0; } .lak-cells b{ display:block; font-size:1rem; }
.lak-cells > div.lak-k{ border-color:var(--lak); box-shadow:0 0 0 1px var(--lak); } .lak-cells > div.lak-r{ border-color:var(--pen); box-shadow:0 0 0 1px var(--pen); } .lak-cells > div.lak-g{ border-color:var(--ok); box-shadow:0 0 0 1px var(--ok); }
.lak-ch{ display:flex; gap:6px; margin:0 0 8px; } .lak-ch button{ flex:1 1 0; min-width:0; font:600 .82rem/1.15 var(--body); min-height:36px; padding:4px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; } .lak-ch button[aria-pressed="true"]{ background:var(--las); border-color:transparent; color:#fff; }
.lak-rg{ display:grid; grid-template-columns:1fr auto; gap:0 10px; align-items:center; margin:6px 0 0; font-size:.88rem; line-height:1.3; } .lak-rg input{ grid-column:1 / -1; width:100%; margin:0; min-height:28px; accent-color:var(--las); }
.lak-svg{ display:block; width:100%; height:auto; max-width:440px !important; margin:0 auto; } .lak-svg text{ fill:var(--ink); font:500 15px var(--body); paint-order:stroke; stroke:var(--paper-2); stroke-width:4px; stroke-linejoin:round; } .lak-svg text.lak-tk{ fill:var(--graphite); font-size:14.5px; } .lak-svg text.lak-it{ font-style:italic; font-family:"STIX Two Math", Georgia, serif; font-size:17px; }
`;
  if (!document.getElementById('lak-css')) { const s = document.createElement('style'); s.id = 'lak-css'; s.textContent = CSS; document.head.appendChild(s); }

  /* ── exact numbers ── */
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
  const fr = (n, d = 1) => { if (d === 0) throw new Error('division by 0'); if (d < 0) { n = -n; d = -d; } const g = gcd(n, d); return { n: n / g || 0, d: d / g }; };
  const Q = x => { if (x && typeof x === 'object' && 'd' in x) return x; if (typeof x === 'number' && Number.isInteger(x)) return fr(x);
    const m = /^\s*([-−+]?)(\d+)(?:\.(\d+))?(?:\/(\d+))?\s*$/.exec(String(x)); if (!m) throw new Error('not a number: ' + x);
    const k = m[3] ? 10 ** m[3].length : 1, v = fr(+(m[2] + (m[3] || '')), k * (m[4] ? +m[4] : 1)); return m[1] && m[1] !== '+' ? fr(-v.n, v.d) : v; };
  const add = (a, b) => (a = Q(a), b = Q(b), fr(a.n * b.d + b.n * a.d, a.d * b.d)), neg = a => (a = Q(a), fr(-a.n, a.d)), sub = (a, b) => add(a, neg(b)), mul = (a, b) => (a = Q(a), b = Q(b), fr(a.n * b.n, a.d * b.d)), inv1 = a => (a = Q(a), fr(a.d, a.n)), div = (a, b) => mul(a, inv1(b));
  const eq = (a, b) => (a = Q(a), b = Q(b), a.n === b.n && a.d === b.d), isZ = a => Q(a).n === 0, sgn = a => Math.sign(Q(a).n), val = a => (a = Q(a), a.n / a.d);
  const str = a => (a = Q(a), (a.n < 0 ? '−' : '') + Math.abs(a.n) + (a.d === 1 ? '' : '/' + a.d));
  const nh = a => (a = Q(a), a.d === 1 ? str(a) : `<span class="lak-fm">${a.n < 0 ? '−' : ''}<span class="lak-fr"><span>${Math.abs(a.n)}</span><span>${a.d}</span></span></span>`);
  const par = a => sgn(a) < 0 ? '(' + str(a) + ')' : str(a);

  /* ── matrices ── */
  const Mx = M => M.map(r => r.map(Q)), ident = n => Mx(Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => +(i === j))));
  const minor = (M, i, j) => Mx(M).filter((_, r) => r !== i).map(r => r.filter((_, c) => c !== j));
  const det = M => { M = Mx(M); if (M.some(r => r.length !== M.length)) throw new Error('only a square matrix has a determinant'); return M.length === 1 ? M[0][0] : M[0].reduce((s, a, j) => add(s, mul(mul(j % 2 ? -1 : 1, a), det(minor(M, 0, j)))), Q(0)); };
  const cof = (M, i, j) => mul((i + j) % 2 ? -1 : 1, M.length === 1 ? 1 : det(minor(M, i, j)));
  const transpose = M => Mx(M)[0].map((_, j) => M.map(r => Q(r[j]))), adj = M => transpose(M.map((r, i) => r.map((_, j) => cof(M, i, j))));
  const times = (A, B) => { if (A[0].length !== B.length) throw new Error('columns of A must equal rows of B'); return A.map(r => B[0].map((_, j) => r.reduce((s, a, k) => add(s, mul(a, B[k][j])), Q(0)))); };
  const zip = f => (A, B) => { if (A.length !== B.length || A[0].length !== B[0].length) throw new Error('different sizes'); return A.map((r, i) => r.map((a, j) => f(a, B[i][j]))); };
  const plus = zip(add), minus = zip(sub), scale = (r, M) => M.map(x => x.map(a => mul(r, a)));
  const inverse = M => { const d = det(M); return isZ(d) ? null : scale(inv1(d), adj(M)); };
  const swapCol = (M, j, col) => Mx(M).map((r, i) => r.map((a, c) => c === j ? Q(col[i]) : a)), join = (A, B) => Mx(A).map((r, i) => r.concat(Mx(B)[i])), part = (M, a, b) => Mx(M).map(r => r.slice(a, b));
  const same = (A, B) => A.length === B.length && A.every((r, i) => r.length === B[i].length && r.every((a, j) => eq(a, B[i][j])));
  const rowOp = (M, o) => { M = Mx(M); if (o.t === 'swap') { const c = M.slice(); [c[o.i], c[o.j]] = [c[o.j], c[o.i]]; return c; }
    return M.map((r, i) => i !== o.i ? r : o.t === 'mul' ? r.map(a => mul(a, o.r)) : r.map((a, j) => add(a, mul(o.r, M[o.j][j])))); };
  const subn = k => String(k + 1).replace(/\d/g, c => '₀₁₂₃₄₅₆₇₈₉'[c]), co = r => { r = Q(r); const a = str(fr(Math.abs(r.n), r.d)); return a === '1' ? '' : r.d === 1 ? a : '(' + a + ')'; };
  const opText = o => o.t === 'swap' ? `R${subn(o.i)} ↔ R${subn(o.j)}` : o.t === 'mul' ? (sgn(o.r) < 0 ? '−' : '') + co(o.r) + 'R' + subn(o.i) : `R${subn(o.i)} ${sgn(o.r) < 0 ? '−' : '+'} ${co(o.r)}R${subn(o.j)}`;
  const diag3 = M => { const p = (...c) => c.reduce((s, [i, j]) => mul(s, M[i][j]), Q(1)); return { plus: [0, 1, 2].map(k => p([0, k], [1, (k + 1) % 3], [2, (k + 2) % 3])), minus: [2, 3, 4].map(k => p([0, k % 3], [1, (k - 1) % 3], [2, (k - 2) % 3])) }; };

  /* ── a matrix on the page ── */
  const Txt = ({ s }) => html`<div className="lak-t" dangerouslySetInnerHTML=${{ __html: s }}></div>`;
  const T = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;
  const tone = (h, k) => !h ? '' : Array.isArray(h) ? (h.some(x => String(x) === String(k)) ? 'k' : '') : h[k] || '';
  const show = v => v && typeof v === 'object' && 'd' in v || typeof v === 'number' || /^[-−]?\d+\/\d+$/.test(v) ? nh(v) : String(v).replace(/^-(?=\d)/, '−');
  const plain = v => v && typeof v === 'object' && 'd' in v || typeof v === 'number' ? str(v) : String(v).replace(/<[^>]+>/g, '');
  const Matrix = ({ m, kind = 'b', bar, rows, cols, cells, outR = [], outC = [], dim, size = 16, w = 26, side, onCell, label }) => {
    const R = m.length, C = m[0].length, gc = j => j + 1 + (bar != null && j >= bar ? 1 : 0), all = C + (bar != null ? 1 : 0);
    return html`<div className=${'lak-mx lak-' + kind} role=${onCell ? 'group' : 'img'} aria-label=${(label ? label + ': ' : '') + m.map(r => r.map(plain).join(', ')).join('; ')} style=${{ fontSize: size + 'px', gridTemplateColumns: `repeat(${all}, auto)` + (side ? ' auto' : '') }}>
      ${m.map((r, i) => r.map((v, j) => { const t = tone(cells, i + ',' + j) || tone(rows, i) || tone(cols, j), p = { key: i + '-' + j, className: 'lak-c' + (t ? ' lak-' + t : '') + (dim && dim(i, j) ? ' lak-dim' : ''), style: { gridRow: i + 1, gridColumn: gc(j), minWidth: w + 'px' }, dangerouslySetInnerHTML: { __html: show(v) } };
        return onCell ? html`<button ...${p} onClick=${() => onCell(i, j)} aria-label=${`row ${i + 1}, column ${j + 1}: ${plain(v)}`}></button>` : html`<span ...${p}></span>`; }))}
      ${bar != null && html`<span className="lak-bar" style=${{ gridColumn: bar + 1, gridRow: '1 / ' + (R + 1) }}></span>`}
      ${outR.map(i => html`<span key=${'r' + i} className="lak-cut lak-h" style=${{ gridRow: i + 1, gridColumn: '1 / ' + (all + 1) }}></span>`)}
      ${outC.map(j => html`<span key=${'c' + j} className="lak-cut lak-v" style=${{ gridColumn: gc(j), gridRow: '1 / ' + (R + 1) }}></span>`)}
      ${side && side.map((s, i) => html`<span key=${'s' + i} className="lak-side" style=${{ gridRow: i + 1, gridColumn: all + 1 }}>${T(s || '')}</span>`)}</div>`;
  };
  const Line = ({ children, wrap }) => html`<div className=${'lak-line' + (wrap ? ' lak-wr' : '')} dir="ltr">${children}</div>`, Op = ({ children }) => html`<span className="lak-op">${children}</span>`;
  /* tiny maths writer: {a/b} fraction, x^2 power, a_1 index, letters italic; the text is ours, never the user's */
  const mm = src => { let i = 0; const seq = end => { let o = ''; while (i < src.length && src[i] !== end) { const c = src[i]; let a;
        if (c === ' ') { i++; continue; }
        if (c === '{') { i++; const n = seq('/'); i++; const d = seq('}'); i++; a = `<mfrac><mrow>${n}</mrow><mrow>${d}</mrow></mfrac>`; }
        else if (/[\d.]/.test(c)) { let s = ''; while (i < src.length && /[\d.]/.test(src[i])) s += src[i++]; a = `<mn>${s}</mn>`; }
        else if (/[a-zA-ZΔλπ]/.test(c)) { i++; a = `<mi>${c}</mi>`; }
        else { i++; a = /[()|]/.test(c) ? `<mo stretchy="false">${c}</mo>` : c === '−' && /(^|[=(+·{/,]\s*)$/.test(src.slice(0, i - 1)) ? '<mo form="prefix">−</mo>' : `<mo>${c === '<' ? '&lt;' : c === '>' ? '&gt;' : c}</mo>`; }
        while (src[i] === '^' || src[i] === '_') { const up = src[i] === '^'; i++; let e = src[i++]; if (e === '−') e += src[i++]; a = up ? `<msup><mrow>${a}</mrow><mrow><mn>${e}</mn></mrow></msup>` : `<msub>${a}<mi>${e}</mi></msub>`; }
        o += a; } return o; }; return `<math>${seq()}</math>`; };
  const M = s => T(mm(s));
  const Cells = ({ items, n = 3 }) => html`<div className="lak-cells" dir="ltr" style=${{ gridTemplateColumns: `repeat(${n}, minmax(0,1fr))` }}>${items.map((c, j) => html`<div key=${j} className=${c[2] ? 'lak-' + c[2] : ''}>${T(c[0])}<b>${T(c[1])}</b></div>`)}</div>`;
  const Chips = ({ items, on, pick, label }) => html`<div className="lak-ch" role="group" aria-label=${label || 'Choose'} dir="ltr">${items.map((s, j) => html`<button key=${j} aria-pressed=${String(on === j)} onClick=${() => pick(j)}>${T(s)}</button>`)}</div>`;
  const Slide = ({ label, val: v0, min, max, step = 1, v, set }) => html`<label className="lak-rg" dir="ltr"><span>${T(label)}</span><b>${T(String(v0))}</b><input type="range" min=${min} max=${max} step=${step} value=${v} onInput=${e => set(+e.target.value)} onChange=${() => {}} aria-label=${label.replace(/<[^>]+>/g, '')} /></label>`;
  const Steps = ({ ar, steps, draw, ms = 3600, top }) => { const [i0, ctl] = useSteps(steps.length, ms), i = Math.min(i0, steps.length - 1);
    return html`<figure className="fig"><div className="fig-stage"><div className="lak" dir="ltr">${top}${draw(steps[i], i)}</div></div><${Cap} en=${steps[i].en} ar=${steps[i].ar} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`; };
  const Frame = ({ ar, en, art, children }) => html`<figure className="fig"><div className="fig-stage"><div className="lak" dir="ltr">${children}</div></div><${Cap} en=${en} ar=${art} showAr=${ar} /></figure>`;

  /* ── a graph window ── */
  const COL = { k: 'var(--lak)', r: 'var(--pen)', g: 'var(--ok)', y: 'var(--graphite)', i: 'var(--ink)' }, col = c => COL[c] || c || COL.k;
  let uid = 0;
  const Plot = ({ x: [x0, x1], y: [y0, y1], w = 300, h = 200, xt = [], yt = [], grid = true, xl = 'x', yl = 'y', label = 'Graph', draw }) => {
    const l = 6, t = 8, W = w - 24, H = h - 16, X = x => l + (x - x0) / (x1 - x0) * W, Y = y => t + H - (y - y0) / (y1 - y0) * H, ox = X(Math.max(x0, Math.min(x1, 0))), oy = Y(Math.max(y0, Math.min(y1, 0)));
    const id = React.useRef(null); if (!id.current) id.current = 'lakp' + (++uid); const clip = `url(#${id.current})`;
    const path = pts => { let d = '', up = true; for (const [a, b] of pts) { if (!isFinite(a) || !isFinite(b)) { up = true; continue; } d += (up ? 'M' : 'L') + X(a).toFixed(2) + ' ' + Math.max(-2000, Math.min(2000, Y(b))).toFixed(2); up = false; } return d; };
    const st = (o = {}, w0 = 2.8) => ({ fill: 'none', stroke: col(o.c), strokeWidth: o.w || w0, strokeLinejoin: 'round', strokeLinecap: 'round', strokeDasharray: o.dash ? '6 5' : null });
    const g = { X, Y, path,
      curve: (f, o = {}) => html`<path clipPath=${clip} d=${path(Array.from({ length: 201 }, (_, k) => { const a = o.a == null ? x0 : o.a, b = o.b == null ? x1 : o.b, x = a + (b - a) * k / 200; return [x, f(x)]; }))} ...${st(o)} />`,
      par: (fx, fy, a, b, o = {}) => html`<path clipPath=${clip} d=${path(Array.from({ length: 201 }, (_, k) => { const s = a + (b - a) * k / 200; return [fx(s), fy(s)]; }))} ...${st(o)} />`,
      line: (a, b, c, o = {}) => { const p = Math.abs(b) > 1e-9 ? [[x0, (c - a * x0) / b], [x1, (c - a * x1) / b]] : [[c / a, y0], [c / a, y1]]; return html`<line clipPath=${clip} x1=${X(p[0][0])} y1=${Y(p[0][1])} x2=${X(p[1][0])} y2=${Y(p[1][1])} ...${st(o)} />`; },
      seg: (a, b, c, d, o = {}) => html`<line x1=${X(a)} y1=${Y(b)} x2=${X(c)} y2=${Y(d)} ...${st(o, 2)} />`,
      vec: (a, b, c, d, o = {}) => { const p = X(a), q = Y(b), u = X(c), v = Y(d), n = Math.hypot(u - p, v - q); if (n < 1) return null; const e = (u - p) / n, f = (v - q) / n, k = Math.min(10, n); return html`<g><line x1=${p} y1=${q} x2=${u - e * k * .7} y2=${v - f * k * .7} ...${st(o)} /><path d=${`M${u} ${v}L${u - e * k - f * k * .5} ${v - f * k + e * k * .5}L${u - e * k + f * k * .5} ${v - f * k - e * k * .5}Z`} fill=${col(o.c)} /></g>`; },
      poly: (pts, o = {}) => html`<path clipPath=${clip} d=${path(pts) + 'Z'} fill=${col(o.c)} fillOpacity=${o.op || .2} stroke=${col(o.c)} strokeWidth="1.5" />`,
      dot: (a, b, o = {}) => html`<circle cx=${X(a)} cy=${Y(b)} r=${o.r || 5.5} fill=${col(o.c)} stroke="var(--paper)" strokeWidth="2" />`,
      text: (a, b, s, o = {}) => html`<text x=${X(a) + (o.dx || 0)} y=${Y(b) + (o.dy || 0)} textAnchor=${o.a || 'start'} style=${{ fill: col(o.c || 'i'), fontWeight: 700 }}>${s}</text>` };
    return html`<svg className="lak-svg" viewBox=${`0 0 ${w} ${h}`} role="img" aria-label=${label}><defs><clipPath id=${id.current}><rect x=${l} y=${t} width=${W} height=${H} /></clipPath></defs>
      ${grid && html`<g stroke="var(--line)" strokeWidth="1">${xt.map(v => html`<path key=${'x' + v} d=${`M${X(v)} ${t}v${H}`} />`)}${yt.map(v => html`<path key=${'y' + v} d=${`M${l} ${Y(v)}h${W}`} />`)}</g>`}
      <path d=${`M${l} ${oy}h${W + 5}m-7 -4l7 4l-7 4M${ox} ${t + H}V${t - 5}m-4 7l4 -7l4 7`} fill="none" stroke="var(--graphite)" strokeWidth="1.4" />
      ${xt.filter(v => v).map(v => html`<text key=${'a' + v} x=${X(v)} y=${Math.min(h - 3, oy + 16)} textAnchor="middle" className="lak-tk">${String(v).replace('-', '−')}</text>`)}
      ${yt.filter(v => v).map(v => html`<text key=${'b' + v} x=${ox < 24 ? ox + 6 : ox - 6} y=${Y(v) + 5} textAnchor=${ox < 24 ? 'start' : 'end'} className="lak-tk">${String(v).replace('-', '−')}</text>`)}
      <text x=${w - 11} y=${oy + 5} className="lak-it">${xl}</text><text x=${ox + 9} y=${14} className="lak-it">${yl}</text>${draw && draw(g)}</svg>`; };

  window.LAKIT = { Q, add, sub, mul, div, neg, inv1, eq, isZ, sgn, val, str, nh, par, Mx, ident, det, minor, cof, adj, transpose, times, plus, minus, scale, inverse, swapCol, join, part, same, rowOp, opText, diag3, Matrix, Line, Op, Txt, T, M, mm, Cells, Chips, Slide, Steps, Frame, Plot, COL };
})();

/* ── part L1 ── */
// Linear Algebra visuals, Lecture 1 (basic concepts of differential equations): ODE or PDE, the highest derivative and its exponent, linear or not term by term,
// move every y to the left, test a function line by line, a family of solutions with a condition that picks one, and the five questions of Sheet 1.
// Every equation is the lecture's, the section's, the sheet's or an exam's; orders, degrees and verdicts are computed from the marked terms.
(function () {
  const { useState } = React;
  const { html, Cap } = window.FIGKIT;
  const { T, Cells, Chips, Steps, Plot, Slide } = window.LAKIT;
  const CSS = `
.lav1-eq{ display:flex; flex-wrap:wrap; justify-content:center; align-items:center; gap:4px 3px; min-height:62px; font-size:1.06rem; }
.lav1-t{ display:inline-grid; place-items:center; padding:3px 4px; border:1.5px solid transparent; border-radius:8px; background:none; color:inherit; font:inherit; min-height:38px; box-sizing:border-box; transition:background .3s, border-color .3s, opacity .3s; }
button.lav1-t{ cursor:pointer; border:1.5px dashed var(--line); background:var(--paper); min-width:34px; min-height:44px; }
.lav1-t.lav1-k{ background:color-mix(in srgb, var(--lak) 22%, transparent); border:1.5px solid var(--lak); } .lav1-t.lav1-g{ background:color-mix(in srgb, var(--ok) 20%, transparent); border:1.5px solid var(--ok); } .lav1-t.lav1-r{ background:color-mix(in srgb, var(--pen) 16%, transparent); border:1.5px solid var(--pen); } .lav1-t.lav1-y{ opacity:.45; }
.lav1-bt{ display:flex; gap:7px; margin-top:8px; } .lav1-bt button{ flex:1 1 0; min-width:0; font:700 .92rem/1.15 var(--body); min-height:42px; padding:4px 4px; border-radius:9px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.lav1-bt button.lav1-g{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 16%, var(--paper)); } .lav1-bt button.lav1-r{ border-color:var(--pen); background:color-mix(in srgb, var(--pen) 12%, var(--paper)); }
.lav1-tb{ display:grid; grid-template-columns:minmax(0,1.3fr) 1fr 1fr; margin-top:6px; border:1.5px solid var(--line); border-radius:9px; overflow:hidden; background:var(--paper); } .lav1-tb > span{ display:grid; place-items:center; text-align:center; padding:3px 4px; min-height:31px; border-top:1px solid var(--line); font-size:.98rem; box-sizing:border-box; } .lav1-tb > span.lav1-h{ font:700 .78rem/1.2 var(--body); border-top:0; background:var(--paper-2); }
.lav1-tb > span.lav1-ok{ color:var(--ok); font-weight:800; } .lav1-tb > span.lav1-no{ color:var(--pen); font-weight:800; }
.lav1-tb > span.lav1-vd{ grid-column:1 / -1; min-height:29px; }
.lav1-ls{ display:grid; gap:5px; } .lav1-ls > div{ border:1.5px solid var(--line); border-radius:9px; background:var(--paper); padding:4px 6px; min-height:36px; display:grid; place-items:center; text-align:center; box-sizing:border-box; transition:opacity .35s; } .lav1-ls > div.lav1-off{ opacity:0; } .lav1-ls > div.lav1-g{ border-color:var(--ok); box-shadow:0 0 0 1px var(--ok); } .lav1-ls > div.lav1-r{ border-color:var(--pen); box-shadow:0 0 0 1px var(--pen); }
.lav1-ls small{ display:block; font-size:.78rem; color:var(--graphite); }
.lav1-nv{ display:grid; grid-template-columns:repeat(9, 1fr); gap:3px; margin-bottom:6px; } .lav1-nv button{ min-width:0; padding:0; min-height:34px; border-radius:7px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); font:600 .82rem/1 var(--body); cursor:pointer; } .lav1-nv button[aria-pressed="true"]{ background:var(--las); color:#fff; border-color:transparent; } .lav1-nv button.lav1-dn{ border-color:var(--ok); }
.lav1-q{ margin:8px 0 0; text-align:center; font:700 .92rem/1.3 var(--body); }
`;
  if (!document.getElementById('lav1-css')) { const s = document.createElement('style'); s.id = 'lav1-css'; s.textContent = CSS; document.head.appendChild(s); }
  const bd = s => `<bdi dir="ltr">${s}</bdi>`;
  const Tok = ({ h, c, on, label }) => on ? html`<button className=${'lav1-t' + (c ? ' lav1-' + c : '')} onClick=${on} aria-label=${label}>${T(h)}</button>` : html`<span className=${'lav1-t' + (c ? ' lav1-' + c : '')}>${T(h)}</span>`;
  const Fig = ({ children, en, art, ar, bar }) => html`<figure className="fig"><div className="fig-stage"><div className="lak" dir="ltr">${children}</div></div><${Cap} en=${en} ar=${art} showAr=${ar} />${bar && html`<div className="fig-bar"><span className="grow"></span>${bar}</div>`}</figure>`;

  /* ── section 4: ODE or PDE. d = 'o' marks an ordinary derivative, 'p' a partial one; iv = the independent variables ── */
  const TY = [
    { t: [["<math><mi>x</mi></math>"], ["<math><mfrac><mrow><mi>d</mi><mi>y</mi></mrow><mrow><mi>d</mi><mi>x</mi></mrow></mfrac></math>", 'o'], ["<math><mrow><mo form=\"prefix\" stretchy=\"false\">+</mo><mspace width=\"0.1667em\"></mspace><mn>2</mn><mi>y</mi><mrow><mspace width=\"0.1667em\"></mspace><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>x</mi></mrow></math>"], ["<math><mrow><mo>=</mo><mi>y</mi><mrow><mspace width=\"0.1667em\"></mspace><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>x</mi></mrow></math>"]], iv: ['x'] },
    { t: [["<math><mfrac><mrow><mi>∂</mi><mi>u</mi></mrow><mrow><mi>∂</mi><mi>x</mi></mrow></mfrac></math>", 'p'], ['+'], ["<math><mfrac><mrow><mi>∂</mi><mi>u</mi></mrow><mrow><mi>∂</mi><mi>y</mi></mrow></mfrac></math>", 'p'], ["<math><mrow><mo>=</mo><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup></mrow></math>"]], iv: ['x', 'y'] },
    { t: [["<math><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>x</mi><mrow><mspace width=\"0.1667em\"></mspace><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>y</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></math>"], ["<math><mrow><mi>d</mi><mi>x</mi></mrow></math>", 'o'], ["<math><mrow><mo form=\"prefix\" stretchy=\"false\">+</mo><mspace width=\"0.1667em\"></mspace><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>x</mi><mo>+</mo><mi>y</mi><mrow><mspace width=\"0.1667em\"></mspace><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>x</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>"], ["<math><mrow><mi>d</mi><mi>y</mi></mrow></math>", 'o'], ["<math><mrow><mo>=</mo><mn>0</mn></mrow></math>"]], iv: ['x'], src: 1 },
    { t: [["<math><mn>7</mn></math>"], ["<math><mfrac><mrow><msup><mi>d</mi><mn class=\"tml-lrg-pad\">3</mn></msup><mi>y</mi></mrow><mrow><mi>d</mi><msup><mi>x</mi><mn class=\"tml-sml-pad\">3</mn></msup></mrow></mfrac></math>", 'o'], ["<math><mrow><mo form=\"prefix\" stretchy=\"false\">+</mo><mspace width=\"0.1667em\"></mspace><mn>2</mn><mi>y</mi></mrow></math>"], ["<math><mfrac><mrow><mi>d</mi><mi>y</mi></mrow><mrow><mi>d</mi><mi>x</mi></mrow></mfrac></math>", 'o'], ["<math><mrow><mo>=</mo><mn>4</mn><mi>y</mi><mrow><mspace width=\"0.1667em\"></mspace><mi>ln</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>x</mi></mrow></math>"]], iv: ['x'] },
    { t: [["<math><mfrac><mrow><msup><mi>∂</mi><mn>3</mn></msup><mi>u</mi></mrow><mrow><mi>∂</mi><msup><mi>x</mi><mn class=\"tml-sml-pad\">3</mn></msup></mrow></mfrac></math>", 'p'], ['+'], ["<math><mfrac><mrow><mi>∂</mi><mi>u</mi></mrow><mrow><mi>∂</mi><mi>y</mi></mrow></mfrac></math>", 'p'], ["<math><mrow><mo>=</mo><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup></mrow></math>"]], iv: ['x', 'y'] },
    { t: [["<math><mfrac><mrow><mi>∂</mi><mi>u</mi></mrow><mrow><mi>∂</mi><mi>t</mi></mrow></mfrac></math>", 'p'], ['='], ["<math><mfrac><mrow><msup><mi>∂</mi><mn>2</mn></msup><mi>u</mi></mrow><mrow><mi>∂</mi><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup></mrow></mfrac></math>", 'p']], iv: ['t', 'x'] }
  ];
  function Type({ ar }) {
    const [k, setK] = useState(0), [p, setP] = useState({}), q = TY[k], pde = q.t.some(x => x[1] === 'p'), a = p[k], right = a === (pde ? 1 : 0), n = TY.filter((x, i) => p[i] === (x.t.some(z => z[1] === 'p') ? 1 : 0)).length;
    if ((q.iv.length > 1) !== pde) throw new Error('type and variables disagree');
    const v = q.iv.join(', ');
    const en = a == null ? 'Look at the <b>letter of the derivative</b>, then choose.' : `${right ? 'Right.' : 'Not this one.'} The coloured parts are ${pde ? '<b>partial</b> derivatives (∂)' : q.src ? 'dx and dy with the ordinary <b>d</b>' : '<b>ordinary</b> derivatives (d)'}, and the independent variable${q.iv.length > 1 ? 's are' : ' is'} <b>${v}</b>: ${pde ? 'PDE' : 'ODE'}.${q.src ? ' The exam repeats this one.' : ''}`;
    const art = a == null ? 'بص على <b>حرف المشتقة</b> وبعدين اختار.' : `${right ? 'صح.' : 'مش دي.'} الأجزاء الملونة ${pde ? 'مشتقات <b>جزئية</b> بحرف ∂' : q.src ? 'هي dx و dy بحرف <b>d</b> العادي' : 'مشتقات <b>عادية</b> بحرف d'}، والمتغير المستقل: <b>${bd(v)}</b>، يبقى <b>${pde ? 'PDE' : 'ODE'}</b>.${q.src ? ' والامتحان بيكرر دي.' : ''}`;
    return html`<${Fig} ar=${ar} en=${en} art=${art} bar=${html`<button className="fig-btn" onClick=${() => setK((k + 1) % TY.length)}>Next equation ›</button>`}>
      <${Cells} n=${2} items=${[['equation', (k + 1) + ' / ' + TY.length], ['right so far', String(n)]]} />
      <div className="lav1-eq" style=${{ minHeight: '96px' }}>${q.t.map((x, i) => html`<${Tok} key=${k + '-' + i} h=${x[0]} c=${a != null && x[1] ? (x[1] === 'p' ? 'r' : 'k') : ''} />`)}</div>
      <div className="lav1-bt">${['ODE', 'PDE'].map((s, j) => html`<button key=${s} className=${a == null ? '' : j === (pde ? 1 : 0) ? 'lav1-g' : a === j ? 'lav1-r' : ''} aria-pressed=${String(a === j)} onClick=${() => a == null && setP(Object.assign({}, p, { [k]: j }))}>${s}</button>`)}</div></${Fig}>`;
  }

  /* ── section 6: order and degree. Every term is [html, order of the derivative in it (0 = none), exponent on that derivative] ── */
  const DG = [
    { n: 'A', t: [["<math><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">(</mo><mfrac><mrow><msup><mi>d</mi><mn class=\"tml-lrg-pad\">3</mn></msup><mi>y</mi></mrow><mrow><mi>d</mi><msup><mi>x</mi><mn class=\"tml-sml-pad\">3</mn></msup></mrow></mfrac><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">)</mo></mrow><mrow><mrow style=\"margin-left:-0.1667em;\"></mrow><mn>2</mn></mrow></msup></math>", 3, 2], ['+'], ["<math><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">(</mo><mfrac><mrow><msup><mi>d</mi><mn class=\"tml-lrg-pad\">2</mn></msup><mi>y</mi></mrow><mrow><mi>d</mi><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup></mrow></mfrac><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">)</mo></mrow><mrow><mrow style=\"margin-left:-0.1667em;\"></mrow><mn>5</mn></mrow></msup></math>", 2, 5], ['+'], ["<math><msup><mi>y</mi><mn class=\"tml-sml-pad\">7</mn></msup></math>", 0], ['='], ["<math><mi>y</mi></math>", 0]] },
    { n: 'B', t: [["<math><mrow><mn>3</mn><mi>y</mi><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">(</mo><mfrac><mrow><mi>d</mi><mi>y</mi></mrow><mrow><mi>d</mi><mi>x</mi></mrow></mfrac><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">)</mo></mrow><mrow><mrow style=\"margin-left:-0.1667em;\"></mrow><mn>9</mn></mrow></msup></mrow></math>", 1, 9], ['+'], ["<math><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">(</mo><mfrac><mrow><msup><mi>d</mi><mn class=\"tml-lrg-pad\">3</mn></msup><mi>y</mi></mrow><mrow><mi>d</mi><msup><mi>x</mi><mn class=\"tml-sml-pad\">3</mn></msup></mrow></mfrac><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">)</mo></mrow><mrow><mrow style=\"margin-left:-0.1667em;\"></mrow><mn>5</mn></mrow></msup></math>", 3, 5], ['+'], ["<math><mrow><mn>2</mn><mi>y</mi></mrow></math>", 0], ['='], ["<math><mrow><mn>3</mn><mi>x</mi></mrow></math>", 0]] },
    { n: 'C', t: [["<math><mfrac><mrow><msup><mi>d</mi><mn class=\"tml-lrg-pad\">4</mn></msup><mi>y</mi></mrow><mrow><mi>d</mi><msup><mi>x</mi><mn class=\"tml-sml-pad\">4</mn></msup></mrow></mfrac></math>", 4, 1], ['−'], ["<math><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">(</mo><mfrac><mrow><mi>d</mi><mi>y</mi></mrow><mrow><mi>d</mi><mi>x</mi></mrow></mfrac><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">)</mo></mrow><mrow><mrow style=\"margin-left:-0.1667em;\"></mrow><mn>2</mn></mrow></msup></math>", 1, 2], ['='], ["<math><mrow><mrow><mi>tan</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>x</mi></mrow></math>", 0]] },
    { n: 'D', t: [["<math><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">(</mo><mfrac><mrow><msup><mi>d</mi><mn class=\"tml-lrg-pad\">2</mn></msup><mi>y</mi></mrow><mrow><mi>d</mi><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup></mrow></mfrac><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">)</mo></mrow><mrow><mrow style=\"margin-left:-0.1667em;\"></mrow><mn>5</mn></mrow></msup></math>", 2, 5], ['+'], ["<math><mi>y</mi></math>", 0], ['='], ["<math><mn>0</mn></math>", 0]] },
    { n: 'E', t: [["<math><mfrac><mrow><msup><mi>∂</mi><mn>3</mn></msup><mi>u</mi></mrow><mrow><mi>∂</mi><msup><mi>x</mi><mn class=\"tml-sml-pad\">3</mn></msup></mrow></mfrac></math>", 3, 1], ['+'], ["<math><mfrac><mrow><mi>∂</mi><mi>u</mi></mrow><mrow><mi>∂</mi><mi>y</mi></mrow></mfrac></math>", 1, 1], ['='], ["<math><mrow><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup></mrow></math>", 0]] },
    { n: 'F', t: [["<math><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">(</mo><mfrac><mrow><msup><mi>d</mi><mn class=\"tml-lrg-pad\">4</mn></msup><mi>y</mi></mrow><mrow><mi>d</mi><msup><mi>x</mi><mn class=\"tml-sml-pad\">4</mn></msup></mrow></mfrac><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">)</mo></mrow><mrow><mrow style=\"margin-left:-0.1667em;\"></mrow><mn>2</mn></mrow></msup></math>", 4, 2], ['+'], ["<math><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">(</mo><mfrac><mrow><msup><mi>d</mi><mn class=\"tml-lrg-pad\">2</mn></msup><mi>y</mi></mrow><mrow><mi>d</mi><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup></mrow></mfrac><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">)</mo></mrow><mrow><mrow style=\"margin-left:-0.1667em;\"></mrow><mn>7</mn></mrow></msup></math>", 2, 7], ['+'], ["<math><msup><mi>y</mi><mn class=\"tml-sml-pad\">9</mn></msup></math>", 0], ['='], ["<math><mi>y</mi></math>", 0]] }
  ];
  const arOrd = ['', 'الأولى', 'التانية', 'التالتة', 'الرابعة'], enOrd = ['', 'first', 'second', 'third', 'fourth'];
  function Degree({ ar }) {
    const [k, setK] = useState(0), [p, setP] = useState({}), q = DG[k], top = Math.max(...q.t.map(x => x[1] || 0)), w = p[k], x = w == null ? null : q.t[w], ok = x && x[1] === top;
    const en = !x ? 'Tap the term with the <b>highest derivative</b>.' : ok ? `The <b>${enOrd[top]}</b> derivative is the highest: order <b>${top}</b>. Now read the exponent on it${x[2] === 1 ? ' (nothing written means 1)' : ''}: degree <b>${x[2]}</b>. The other exponents do not count.` : x[1] ? `This is the ${enOrd[x[1]]} derivative, and there is a higher one. Its exponent${x[2] > 1 ? ' ' + x[2] : ''} does not count.` : 'There is <b>no derivative</b> in this term, so it gives no order and no degree.';
    const art = !x ? 'دوس على الحد اللي فيه <b>أعلى مشتقة</b>.' : ok ? `المشتقة <b>${arOrd[top]}</b> هي الأعلى، يبقى الـ order بـ <b>${top}</b>. اقرا الأس اللي عليها${x[2] === 1 ? ' (مش مكتوب يعني 1)' : ''}: الـ degree بـ <b>${x[2]}</b>. وباقي الأسس مالهاش لازمة.` : x[1] ? `دي المشتقة ${arOrd[x[1]]}، وفيه أعلى منها. والأس بتاعها مش محسوب.` : 'الحد ده <b>مفيهوش مشتقة</b> خالص، يبقى مالوش order ولا degree.';
    return html`<${Fig} ar=${ar} en=${en} art=${art}>
      <${Chips} items=${DG.map(d => d.n)} on=${k} pick=${setK} label="Equation" />
      <div className="lav1-eq" style=${{ minHeight: '118px' }}>${q.t.map((t, i) => t.length === 1 ? html`<${Tok} key=${k + '-' + i} h=${t[0]} />` : html`<${Tok} key=${k + '-' + i} h=${t[0]} c=${w === i ? (ok ? 'g' : 'r') : ''} label=${'Term ' + (i / 2 + 1)} on=${() => setP(Object.assign({}, p, { [k]: i }))} />`)}</div>
      <${Cells} n=${2} items=${[['order', ok ? String(top) : '?', ok ? 'g' : ''], ['degree', ok ? String(x[2]) : '?', ok ? 'g' : '']]} /></${Fig}>`;
  }

  /* ── section 9: linear or not, one term after the other. A term is [html, first degree?, coefficient in x only?, English, Arabic] ── */
  const LN = [
    { n: '1', eq: "<math><mrow><msup><mi>y</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-sml-pad\">‴</mo></msup><mo>+</mo><mi>x</mi><msup><mi>y</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-sml-pad\">″</mo></msup><mo>+</mo><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><msup><mi>y</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-sml-pad\">′</mo></msup><mo>=</mo><mi>y</mi></mrow></math>", t: [["<math><msup><mi>y</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-sml-pad\">‴</mo></msup></math>", 1, 1, 'The coefficient is 1 and there is no power.', 'المعامل 1 ومفيش أس.'], ["<math><mrow><mi>x</mi><mspace width=\"0.1667em\"></mspace><msup><mi>y</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-sml-pad\">″</mo></msup></mrow></math>", 1, 1, 'The coefficient x is allowed.', 'المعامل x مسموح.'], ["<math><mrow><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mspace width=\"0.1667em\"></mspace><msup><mi>y</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-sml-pad\">′</mo></msup></mrow></math>", 1, 1, 'The square is on x, not on y. It is allowed.', 'التربيع على x مش على y، يبقى مسموح.'], ["<math><mi>y</mi></math>", 1, 1, 'A plain y: first degree.', 'دي y عادية من الدرجة الأولى.']] },
    { n: '2', eq: "<math><mrow><mi>y</mi><msup><mi>y</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-sml-pad\">‴</mo></msup><mo>+</mo><mi>x</mi><msup><mi>y</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-sml-pad\">″</mo></msup><mo>+</mo><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><msup><mi>y</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-sml-pad\">′</mo></msup><mo>=</mo><mi>y</mi></mrow></math>", t: [["<math><mrow><mi>y</mi><mspace width=\"0.1667em\"></mspace><msup><mi>y</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-sml-pad\">‴</mo></msup></mrow></math>", 1, 0, 'The coefficient of ' + "<math><msup><mi>y</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-sml-pad\">‴</mo></msup></math>" + ' is <b>y</b>. Property 2 is broken.', 'المعامل بتاع ' + "<math><msup><mi>y</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-sml-pad\">‴</mo></msup></math>" + ' هو <b>y</b>، فالخاصية التانية اتكسرت.'], ["<math><mrow><mi>x</mi><mspace width=\"0.1667em\"></mspace><msup><mi>y</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-sml-pad\">″</mo></msup></mrow></math>", 1, 1, 'This one is fine, but one broken term is enough.', 'الحد ده سليم، بس حد واحد مكسور كفاية.'], ["<math><mrow><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mspace width=\"0.1667em\"></mspace><msup><mi>y</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-sml-pad\">′</mo></msup></mrow></math>", 1, 1, 'Fine too.', 'ده كمان سليم.'], ["<math><mi>y</mi></math>", 1, 1, 'Fine too.', 'ده كمان سليم.']] },
    { n: '3', eq: "<math><mrow><msup><mi>y</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-sml-pad\">‴</mo></msup><mo>+</mo><mi>x</mi><msup><mi>y</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-sml-pad\">″</mo></msup><mo>+</mo><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><msup><mi>y</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-sml-pad\">′</mo></msup><mo>=</mo><msup><mi>e</mi><mi class=\"tml-sml-pad\">y</mi></msup></mrow></math>", t: [["<math><msup><mi>y</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-sml-pad\">‴</mo></msup></math>", 1, 1, 'Fine.', 'الحد ده سليم.'], ["<math><mrow><mi>x</mi><mspace width=\"0.1667em\"></mspace><msup><mi>y</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-sml-pad\">″</mo></msup></mrow></math>", 1, 1, 'Fine.', 'الحد ده سليم.'], ["<math><mrow><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mspace width=\"0.1667em\"></mspace><msup><mi>y</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-sml-pad\">′</mo></msup></mrow></math>", 1, 1, 'Fine.', 'الحد ده سليم.'], ["<math><msup><mi>e</mi><mi class=\"tml-sml-pad\">y</mi></msup></math>", 0, 1, 'y is <b>inside a function</b>, so it is not of the first degree.', 'الـ y <b>جوه دالة</b>، يبقى مش من الدرجة الأولى.']] },
    { n: '4', eq: "<math><mrow><mi>x</mi><mfrac><mrow><mi>d</mi><mi>y</mi></mrow><mrow><mi>d</mi><mi>x</mi></mrow></mfrac><mo>+</mo><mn>2</mn><mi>y</mi><mrow><mspace width=\"0.1667em\"></mspace><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>x</mi><mo>=</mo><mi>y</mi><mrow><mspace width=\"0.1667em\"></mspace><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>x</mi></mrow></math>", t: [["<math><mrow><mi>x</mi><mfrac><mrow><mi>d</mi><mi>y</mi></mrow><mrow><mi>d</mi><mi>x</mi></mrow></mfrac></mrow></math>", 1, 1, 'The coefficient is x.', 'المعامل x.'], ["<math><mrow><mn>2</mn><mi>y</mi><mrow><mspace width=\"0.1667em\"></mspace><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>x</mi></mrow></math>", 1, 1, 'The sine has <b>x</b> inside, not y. The coefficient is ' + "<math><mrow><mn>2</mn><mrow><mspace width=\"0.1667em\"></mspace><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>x</mi></mrow></math>" + '.', 'الـ sin جواها <b>x</b> مش y. والمعامل ' + "<math><mrow><mn>2</mn><mrow><mspace width=\"0.1667em\"></mspace><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>x</mi></mrow></math>" + '.'], ["<math><mrow><mi>y</mi><mrow><mspace width=\"0.1667em\"></mspace><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>x</mi></mrow></math>", 1, 1, 'The same: the coefficient is ' + "<math><mrow><mrow><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>x</mi></mrow></math>" + '.', 'نفس الكلام: المعامل ' + "<math><mrow><mrow><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>x</mi></mrow></math>" + '.']] },
    { n: '5', eq: "<math><mrow><mn>7</mn><mfrac><mrow><msup><mi>d</mi><mn class=\"tml-lrg-pad\">3</mn></msup><mi>y</mi></mrow><mrow><mi>d</mi><msup><mi>x</mi><mn class=\"tml-sml-pad\">3</mn></msup></mrow></mfrac><mo>+</mo><mn>2</mn><mi>y</mi><mfrac><mrow><mi>d</mi><mi>y</mi></mrow><mrow><mi>d</mi><mi>x</mi></mrow></mfrac><mo>=</mo><mn>4</mn><mi>y</mi><mrow><mspace width=\"0.1667em\"></mspace><mi>ln</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>x</mi></mrow></math>", t: [["<math><mrow><mn>7</mn><mfrac><mrow><msup><mi>d</mi><mn class=\"tml-lrg-pad\">3</mn></msup><mi>y</mi></mrow><mrow><mi>d</mi><msup><mi>x</mi><mn class=\"tml-sml-pad\">3</mn></msup></mrow></mfrac></mrow></math>", 1, 1, 'The coefficient 7 is a constant.', 'المعامل 7 رقم ثابت.'], ["<math><mrow><mn>2</mn><mi>y</mi><mfrac><mrow><mi>d</mi><mi>y</mi></mrow><mrow><mi>d</mi><mi>x</mi></mrow></mfrac></mrow></math>", 1, 0, 'The coefficient of ' + "<math><mfrac><mrow><mi>d</mi><mi>y</mi></mrow><mrow><mi>d</mi><mi>x</mi></mrow></mfrac></math>" + ' is <b>2y</b>: it has y in it.', 'المعامل بتاع ' + "<math><mfrac><mrow><mi>d</mi><mi>y</mi></mrow><mrow><mi>d</mi><mi>x</mi></mrow></mfrac></math>" + ' هو <b>2y</b>، يعني فيه y.'], ["<math><mrow><mn>4</mn><mi>y</mi><mrow><mspace width=\"0.1667em\"></mspace><mi>ln</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>x</mi></mrow></math>", 1, 1, 'ln has x inside, so this one is fine.', 'الـ ln جواها x، يبقى ده سليم.']] },
    { n: '6', eq: "<math><mrow><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">(</mo><mfrac><mrow><msup><mi>d</mi><mn class=\"tml-lrg-pad\">2</mn></msup><mi>y</mi></mrow><mrow><mi>d</mi><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup></mrow></mfrac><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">)</mo></mrow><mrow><mrow style=\"margin-left:-0.1667em;\"></mrow><mn>5</mn></mrow></msup><mo>+</mo><mi>y</mi><mo>=</mo><mn>0</mn></mrow></math>", t: [["<math><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">(</mo><mfrac><mrow><msup><mi>d</mi><mn class=\"tml-lrg-pad\">2</mn></msup><mi>y</mi></mrow><mrow><mi>d</mi><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup></mrow></mfrac><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">)</mo></mrow><mrow><mrow style=\"margin-left:-0.1667em;\"></mrow><mn>5</mn></mrow></msup></math>", 0, 1, 'The derivative has the <b>power 5</b>. Property 1 is broken.', 'المشتقة عليها <b>أس 5</b>، فالخاصية الأولى اتكسرت.'], ["<math><mi>y</mi></math>", 1, 1, 'Fine.', 'الحد ده سليم.']] }
  ];
  function Linear({ ar }) {
    const [k, setK] = useState(0), q = LN[k], lin = q.t.every(t => t[1] && t[2]), bad = q.t.findIndex(t => !(t[1] && t[2]));
    const steps = [{ en: 'Test every term on the <b>two properties</b>.', ar: 'اختبر كل حد على <b>الخاصيتين</b>.' }].concat(q.t.map(t => ({ en: t[3], ar: t[4] })), [lin ? { en: 'Every term passed: the DE is <b>linear</b>.', ar: 'كل الحدود نجحت، يبقى المعادلة <b>linear</b>.' } : { en: `Term ${bad + 1} failed, so the DE is <b>nonlinear</b>. One broken term is enough.`, ar: `الحد رقم ${bad + 1} وقع، يبقى المعادلة <b>nonlinear</b>. وحد واحد كفاية.` }]);
    return html`<${Steps} key=${k} ar=${ar} steps=${steps} ms=${3000} top=${html`<${Chips} items=${LN.map(x => x.n)} on=${k} pick=${setK} label="Equation" />`} draw=${(s, i) => html`
      <div className="lav1-eq" style=${{ minHeight: '50px' }}>${T(q.eq)}</div>
      <div className="lav1-tb"><span className="lav1-h">term</span><span className="lav1-h">y: first degree?</span><span className="lav1-h">coefficient: x only?</span>
        ${q.t.map((t, j) => [html`<span key=${j + 'a'}>${T(t[0])}</span>`, ...[1, 2].map(c => html`<span key=${j + 'b' + c} className=${i > j ? (t[c] ? 'lav1-ok' : 'lav1-no') : ''}>${i > j ? (t[c] ? '✓' : '✗') : ''}</span>`)])}
        <span className=${'lav1-vd ' + (i > q.t.length ? (lin ? 'lav1-ok' : 'lav1-no') : '')}>${i > q.t.length ? (lin ? 'linear' : 'nonlinear') : '?'}</span></div>`} />`;
  }

  /* ── section 10: homogeneous? Terms with y go left. l / r = [html, has y?]; m = the terms after moving, f = what is left ── */
  const HM = [
    { n: 'A', l: [["<math><msup><mi>y</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-sml-pad\">‴</mo></msup></math>", 1], ["<math><mrow><mo form=\"prefix\" stretchy=\"false\">+</mo><mspace width=\"0.1667em\"></mspace><mi>x</mi><msup><mi>y</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-sml-pad\">″</mo></msup></mrow></math>", 1], ["<math><mrow><mo form=\"prefix\" stretchy=\"false\">+</mo><mspace width=\"0.1667em\"></mspace><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><msup><mi>y</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-sml-pad\">′</mo></msup></mrow></math>", 1]], r: [["<math><mi>y</mi></math>", 1]], m: ["<math><mrow><mo form=\"prefix\" stretchy=\"false\">−</mo><mspace width=\"0.1667em\"></mspace><mi>y</mi></mrow></math>"], f: '0', zero: 1 },
    { n: 'B', l: [["<math><msup><mi>y</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-sml-pad\">′</mo></msup></math>", 1], ["<math><mrow><mo form=\"prefix\" stretchy=\"false\">−</mo><mspace width=\"0.1667em\"></mspace><mi>x</mi><mi>y</mi></mrow></math>", 1]], r: [["<math><mn>4</mn></math>", 0]], m: [], f: "<math><mn>4</mn></math>", zero: 0 },
    { n: 'C', l: [["<math><mrow><mi>x</mi><mfrac><mrow><mi>d</mi><mi>y</mi></mrow><mrow><mi>d</mi><mi>x</mi></mrow></mfrac></mrow></math>", 1], ["<math><mrow><mo form=\"prefix\" stretchy=\"false\">+</mo><mspace width=\"0.1667em\"></mspace><mn>2</mn><mi>y</mi><mrow><mspace width=\"0.1667em\"></mspace><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>x</mi></mrow></math>", 1]], r: [["<math><mrow><mi>y</mi><mrow><mspace width=\"0.1667em\"></mspace><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>x</mi></mrow></math>", 1]], m: ["<math><mrow><mo form=\"prefix\" stretchy=\"false\">−</mo><mspace width=\"0.1667em\"></mspace><mi>y</mi><mrow><mspace width=\"0.1667em\"></mspace><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>x</mi></mrow></math>"], f: '0', zero: 1 },
    { n: 'D', l: [["<math><mfrac><mrow><msup><mi>d</mi><mn class=\"tml-lrg-pad\">2</mn></msup><mi>y</mi></mrow><mrow><mi>d</mi><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup></mrow></mfrac></math>", 1], ["<math><mrow><mo form=\"prefix\" stretchy=\"false\">+</mo><mspace width=\"0.1667em\"></mspace><mi>x</mi><mi>y</mi></mrow></math>", 1]], r: [["<math><mrow><mrow><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>x</mi></mrow></math>", 0]], m: [], f: "<math><mrow><mrow><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>x</mi></mrow></math>", zero: 0 }
  ];
  function Homo({ ar }) {
    const [k, setK] = useState(0), q = HM[k], mv = q.m.length > 0;
    const steps = [
      { en: 'Is the right side really f(x)? Do not decide yet.', ar: 'هل الطرف اليمين هو فعلًا f(x)‎؟ ماتحكمش لسه.' },
      { en: 'Colour every term that has <b>y</b> or a derivative of y.', ar: 'لوّن كل حد فيه <b>y</b> أو مشتقة y.' },
      mv ? { en: 'A term with y is on the right. <b>Move it left</b> and change its sign.', ar: 'فيه حد فيه y على اليمين. <b>انقله شمال</b> واقلب إشارته.' } : { en: 'All the y terms are on the left already. Nothing to move.', ar: 'كل الـ y على الشمال أصلًا، مفيش حاجة تتنقل.' },
      q.zero ? { en: 'Nothing is left: f(x) = 0, so the DE is <b>homogeneous</b>.', ar: 'مفيش حاجة فضلت: f(x)‎ بصفر، يبقى <b>homogeneous</b>.' } : { en: 'The right side has no y and it is not 0: <b>non-homogeneous</b>.', ar: 'الطرف اليمين مفيهوش y ومش صفر، يبقى <b>non-homogeneous</b>.' }
    ];
    return html`<${Steps} key=${k} ar=${ar} steps=${steps} ms=${3200} top=${html`<${Chips} items=${HM.map(x => x.n)} on=${k} pick=${setK} label="Equation" />`} draw=${(s, i) => { const c = t => i >= 1 && t[1] ? 'k' : i >= 3 ? 'g' : ''; return html`
      <div className="lav1-eq" style=${{ minHeight: '104px' }}>${q.l.map((t, j) => html`<${Tok} key=${'l' + j} h=${t[0]} c=${c(t)} />`)}${i >= 2 && q.m.map((h, j) => html`<${Tok} key=${'m' + j} h=${h} c="k" />`)}<${Tok} h="=" />${i >= 2 && mv ? html`<${Tok} key="z" h="0" c=${i >= 3 ? 'g' : ''} />` : q.r.map((t, j) => html`<${Tok} key=${'r' + j} h=${t[0]} c=${c(t)} />`)}</div>
      <${Cells} n=${2} items=${[['f(x)', i >= 3 ? q.f : '?', i >= 3 ? 'g' : ''], ['this linear DE is', i >= 3 ? (q.zero ? 'homogeneous' : 'non-homog.') : '?', i >= 3 ? 'k' : '']]} />`; }} />`;
  }

  /* ── section 3: put the function in the DE. L and R are the two sides as functions of x: the numbers of the last row are computed ── */
  const CK = [
    { n: "<math><mrow><mi>y</mi><mo>=</mo><mn>2</mn><mrow><mspace width=\"0.1667em\"></mspace><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>x</mi></mrow></math>", de: "<math><mrow><msup><mi>y</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-sml-pad\">″</mo></msup><mo>+</mo><mi>y</mi><mo>=</mo><mn>0</mn></mrow></math>", d: "<math><mrow><msup><mi>y</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-sml-pad\">′</mo></msup><mo>=</mo><mn>2</mn><mrow><mspace width=\"0.1667em\"></mspace><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>x</mi><mo separator=\"true\">,</mo><mtext> </mtext><mtext> </mtext><msup><mi>y</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-sml-pad\">″</mo></msup><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>2</mn><mrow><mspace width=\"0.1667em\"></mspace><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>x</mi></mrow></math>", s: "<math><mrow><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>2</mn><mrow><mspace width=\"0.1667em\"></mspace><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>x</mi><mo>+</mo><mn>2</mn><mrow><mspace width=\"0.1667em\"></mspace><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>x</mi><mo>=</mo><mn>0</mn></mrow></math>", y2: x => -2 * Math.sin(x), L: x => -2 * Math.sin(x) + 2 * Math.sin(x), R: () => 0 },
    { n: "<math><mrow><mi>y</mi><mo>=</mo><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mn>3</mn><mi>x</mi></mrow></msup></mrow></math>", de: "<math><mrow><msup><mi>y</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-sml-pad\">″</mo></msup><mo>−</mo><mn>9</mn><mi>y</mi><mo>=</mo><mn>0</mn></mrow></math>", d: "<math><mrow><msup><mi>y</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-sml-pad\">′</mo></msup><mo>=</mo><mn>3</mn><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mn>3</mn><mi>x</mi></mrow></msup><mo separator=\"true\">,</mo><mtext> </mtext><mtext> </mtext><msup><mi>y</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-sml-pad\">″</mo></msup><mo>=</mo><mn>9</mn><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mn>3</mn><mi>x</mi></mrow></msup></mrow></math>", s: "<math><mrow><mn>9</mn><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mn>3</mn><mi>x</mi></mrow></msup><mo>−</mo><mn>9</mn><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mn>3</mn><mi>x</mi></mrow></msup><mo>=</mo><mn>0</mn></mrow></math>", L: x => 9 * Math.exp(3 * x) - 9 * Math.exp(3 * x), R: () => 0 },
    { n: "<math><mrow><mi>y</mi><mo>=</mo><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><mn>1</mn></mrow></math>", de: "<math><mrow><mfrac><mrow><mi>d</mi><mi>y</mi></mrow><mrow><mi>d</mi><mi>x</mi></mrow></mfrac><mo>=</mo><mn>2</mn><mi>x</mi><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup></mrow></math>", d: "<math><mrow><mfrac><mrow><mi>d</mi><mi>y</mi></mrow><mrow><mi>d</mi><mi>x</mi></mrow></mfrac><mo>=</mo><mn>2</mn><mi>x</mi></mrow></math>", s: "<math><mrow><mn>2</mn><mi>x</mi><mtext> </mtext><mrow><mover><mo>=</mo><mo form=\"postfix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">?</mo></mover></mrow><mtext> </mtext><mn>2</mn><mi>x</mi><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><mn>1</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mn>2</mn></msup></mrow></math>", L: x => 2 * x, R: x => 2 * x * (x * x + 1) ** 2 }
  ];
  const XS = [0, 1, 2];
  function Check({ ar }) {
    const [k, setK] = useState(0), q = CK[k], ok = [0, .3, .7, 1, 1.6, 2].every(x => Math.abs(q.L(x) - q.R(x)) < 1e-9), num = v => String(Math.round(v * 1000) / 1000 || 0).replace('-', '−');
    const steps = [
      { en: 'Is this function a solution of this DE?', ar: 'هل الدالة دي حل للمعادلة دي؟' },
      { en: 'Step 1: find the <b>derivatives</b> that the DE needs.', ar: 'الخطوة الأولى: هات <b>المشتقات</b> اللي المعادلة محتاجاها.' },
      { en: 'Step 2: <b>put</b> y and its derivatives in the DE.', ar: 'الخطوة التانية: <b>عوّض</b> بالـ y ومشتقاتها في المعادلة.' },
      ok ? { en: 'Step 3: both sides are equal for <b>every</b> x. It is a solution.', ar: 'الخطوة التالتة: الطرفين متساويين لـ <b>كل</b> x، يبقى حل.' } : { en: 'Step 3: equal at x = 0 only. It must hold for <b>every</b> x, so it is <b>not</b> a solution.', ar: 'الخطوة التالتة: متساويين عند الصفر بس. لازم لـ <b>كل</b> x، يبقى <b>مش حل</b>.' }
    ];
    const box = (on, lab, h, c) => html`<div className=${(on ? '' : 'lav1-off') + (c ? ' lav1-' + c : '')}><small>${lab}</small>${T(h)}</div>`;
    return html`<${Steps} key=${k} ar=${ar} steps=${steps} ms=${3200} top=${html`<${Chips} items=${CK.map(x => x.n)} on=${k} pick=${setK} label="Function" />`} draw=${(s, i) => html`
      <div className="lav1-ls">${box(true, 'the DE', q.de)}${box(i >= 1, 'derivatives', q.d)}${box(i >= 2, 'put them in', q.s, i >= 3 ? (ok ? 'g' : 'r') : '')}</div>
      <${Cells} n=${3} items=${XS.map(x => ['x = ' + x, i >= 3 ? num(q.L(x)) + (Math.abs(q.L(x) - q.R(x)) < 1e-9 ? ' = ' : ' ≠ ') + num(q.R(x)) : '?', i >= 3 ? (Math.abs(q.L(x) - q.R(x)) < 1e-9 ? 'g' : 'r') : ''])} />`} />`;
  }

  /* ── section 1: a family of solutions; a point (the condition) picks one member. c for a point is computed from the formula ── */
  const FM = [
    { n: "<math><mrow><mfrac><mrow><mi>d</mi><mi>y</mi></mrow><mrow><mi>d</mi><mi>x</mi></mrow></mfrac><mo>=</mo><mn>5</mn><mi>x</mi></mrow></math>", f: (x, c) => 2.5 * x * x + c, c0: p => p[1] - 2.5 * p[0] * p[0], x: [-2.4, 2.4], y: [-7, 9], xt: [-2, -1, 1, 2], yt: [-5, 5], pts: [[0, 2, 'y(0) = 2'], [1, -1, 'y(1) = −1'], [-1, 3, 'y(−1) = 3']], all: [-6, -4, -2, 0, 2, 4, 6], sol: c => 'y = {5/2}x^2' + sg(c), L: 'c' },
    { n: "<math><mrow><msup><mi>y</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-sml-pad\">″</mo></msup><mo>+</mo><mi>y</mi><mo>=</mo><mn>0</mn></mrow></math>", f: (x, c) => c * Math.sin(x), c0: p => p[1] / Math.sin(p[0]), x: [-3.6, 3.6], y: [-3.6, 3.6], xt: [-3, -2, -1, 1, 2, 3], yt: [-2, 2], pts: [[Math.PI / 2, 2, 'y(π/2) = 2'], [Math.PI / 2, -1, 'y(π/2) = −1'], [-Math.PI / 2, 3, 'y(−π/2) = 3']], all: [-3, -2, -1, 0, 1, 2, 3], sol: c => 'y = ' + (c === 1 ? '' : c === -1 ? '−' : nm(c)) + 'sin x', L: 'C' }
  ];
  const nm = v => String(Math.round(v * 100) / 100).replace('-', '−'), sg = c => c === 0 ? '' : c < 0 ? ' − ' + nm(-c) : ' + ' + nm(c);
  function Family({ ar }) {
    const [k, setK] = useState(0), [c, setC] = useState(-4), [j, setJ] = useState(0), q = FM[k], p = q.pts[j], want = Math.round(q.c0(p) * 1e6) / 1e6, hit = Math.abs(c - want) < 1e-6, lo = q.all[0], hi = q.all[q.all.length - 1];
    const sol = k === 0 ? html`${window.LAKIT.M(q.sol(c))}` : T(q.sol(c));
    const en = hit ? `<b>Hit.</b> Only ${q.L} = ${nm(c)} passes through the point. The condition <b>picked one solution</b> of the family.` : `Every curve is a solution. Slide ${q.L} until the thick curve passes through the <b>red point</b>.`;
    const art = hit ? `<b>جبتها.</b> المنحنى الوحيد اللي بيعدي على النقطة لما ${bd(q.L + ' = ' + nm(c))}. الشرط <b>اختار حل واحد</b> من العيلة.` : `كل منحنى هنا حل. حرّك ${q.L} لحد ما المنحنى التخين يعدي على <b>النقطة الحمرا</b>.`;
    return html`<${Fig} ar=${ar} en=${en} art=${art} bar=${html`<button className="fig-btn" onClick=${() => setJ((j + 1) % 3)}>Another condition</button>`}>
      <${Chips} items=${FM.map(x => x.n)} on=${k} pick=${n => { setK(n); setC(FM[n].all[1]); setJ(0); }} label="Equation" />
      <${Plot} key=${k} x=${q.x} y=${q.y} h=${176} xt=${q.xt} yt=${q.yt} label=${'Family of solutions, ' + q.L + ' = ' + nm(c)} draw=${g => html`${q.all.map(a => html`<g key=${a} opacity=".38">${g.curve(x => q.f(x, a), { c: 'y', w: 1.6 })}</g>`)}${g.curve(x => q.f(x, c), { c: hit ? 'g' : 'k', w: 3.4 })}${g.dot(p[0], p[1], { c: 'r', r: 6.5 })}`} />
      <${Slide} label=${q.L} val=${(q.L + ' = ' + nm(c))} min=${lo} max=${hi} step=${0.5} v=${c} set=${setC} />
      <${Cells} n=${2} items=${[['condition', p[2], 'r'], ['solution', k === 0 ? window.LAKIT.mm(q.sol(c)) : q.sol(c), hit ? 'g' : '']]} /></${Fig}>`;
  }

  /* ── section 11: Sheet 1 with five questions. o order, d degree, l linear, h homogeneous (only when linear) ── */
  const SH = [
    { n: 'i', e: "<math><mrow><mi>d</mi><mi>y</mi><mo>+</mo><mi>x</mi><mi>y</mi><mspace width=\"0.1667em\"></mspace><mi>d</mi><mi>x</mi><mo>=</mo><mn>0</mn></mrow></math>", o: 1, d: 1, l: 1, h: 1 }, { n: 'ii', e: "<math><mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1</mn><mo>+</mo><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mi>d</mi><mi>x</mi><mo>+</mo><mn>2</mn><mi>x</mi><mrow><mspace width=\"0.1667em\"></mspace><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>x</mi><mspace width=\"0.1667em\"></mspace><mi>d</mi><mi>y</mi><mo>=</mo><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mi>d</mi><mi>x</mi></mrow></math>", o: 1, d: 1, l: 1, h: 0 }, { n: 'iii', e: "<math><mrow><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msup><mi>y</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-sml-pad\">‴</mo></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mn>2</mn></msup><mo>+</mo><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msup><mi>y</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-sml-pad\">″</mo></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mn>5</mn></msup><mo>+</mo><msup><mi>y</mi><mn class=\"tml-sml-pad\">7</mn></msup><mo>=</mo><mi>y</mi></mrow></math>", o: 3, d: 2, l: 0 },
    { n: 'iv', e: "<math><mrow><mi>y</mi><msup><mi>y</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-sml-pad\">‴</mo></msup><mo>+</mo><mi>x</mi><msup><mi>y</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-sml-pad\">″</mo></msup><mo>+</mo><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><msup><mi>y</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-sml-pad\">′</mo></msup><mo>=</mo><mi>y</mi></mrow></math>", o: 3, d: 1, l: 0 }, { n: 'v', e: "<math><mrow><msup><mi>y</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-sml-pad\">‴</mo></msup><mo>+</mo><mi>x</mi><msup><mi>y</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-sml-pad\">″</mo></msup><mo>+</mo><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><msup><mi>y</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-sml-pad\">′</mo></msup><mo>=</mo><msup><mi>e</mi><mi class=\"tml-sml-pad\">y</mi></msup></mrow></math>", o: 3, d: 1, l: 0 }, { n: 'vi', e: "<math><mrow><msup><mi>y</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-sml-pad\">‴</mo></msup><mo>+</mo><mi>x</mi><msup><mi>y</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-sml-pad\">″</mo></msup><mo>+</mo><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><msup><mi>y</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-sml-pad\">′</mo></msup><mo>=</mo><mi>y</mi></mrow></math>", o: 3, d: 1, l: 1, h: 1 },
    { n: 'vii', e: "<math><mrow><mfrac><mrow><msup><mi>d</mi><mn class=\"tml-lrg-pad\">2</mn></msup><mi>y</mi></mrow><mrow><mi>d</mi><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup></mrow></mfrac><mo>+</mo><mi>y</mi><mo>=</mo><mn>0</mn></mrow></math>", o: 2, d: 1, l: 1, h: 1 }, { n: 'viii', e: "<math><mrow><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">(</mo><mfrac><mrow><msup><mi>d</mi><mn class=\"tml-lrg-pad\">2</mn></msup><mi>y</mi></mrow><mrow><mi>d</mi><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup></mrow></mfrac><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">)</mo></mrow><mrow><mrow style=\"margin-left:-0.1667em;\"></mrow><mn>5</mn></mrow></msup><mo>+</mo><mi>y</mi><mo>=</mo><mn>0</mn></mrow></math>", o: 2, d: 5, l: 0 }, { n: 'x', e: "<math><mrow><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msup><mi>y</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-sml-pad\">‴</mo></msup><mo>+</mo><msup><mi>y</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-sml-pad\">″</mo></msup><mo>+</mo><mi>x</mi><msup><mi>y</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-sml-pad\">′</mo></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><msup><mi>sin</mi><mn>2</mn></msup><mo>⁡</mo><mspace width=\"0.1667em\"></mspace><mi>x</mi></mrow></math>", o: 3, d: 1, l: 0 }
  ];
  const QS = [
    { q: 'Type?', o: ['ODE', 'PDE'], v: () => 'ODE', en: 'Look at the letter: d, primes, dx and dy are ordinary.', ar: 'بص على الحرف: d والشرطات و dx و dy كلها عادية.' },
    { q: 'Order?', o: ['1', '2', '3'], v: s => String(s.o), en: 'Find the highest derivative: how many times is y differentiated?', ar: 'دوّر على أعلى مشتقة: الـ y متفاضلة كام مرة؟' },
    { q: 'Degree?', o: ['1', '2', '5'], v: s => String(s.d), en: 'Read the exponent on the highest derivative only.', ar: 'اقرا الأس اللي على أعلى مشتقة بس.' },
    { q: 'Linear?', o: ['linear', 'nonlinear'], v: s => s.l ? 'linear' : 'nonlinear', en: 'Is there a power on y, a y inside a function, or a y as a coefficient?', ar: 'فيه أس على y، أو y جوه دالة، أو y معامل؟' },
    { q: 'Homogeneous?', o: ['yes', 'no'], v: s => s.h ? 'yes' : 'no', en: 'Move all the y terms left. Is anything left on the right?', ar: 'انقل كل الـ y شمال. فضل حاجة على اليمين؟' }
  ];
  function Classify({ ar }) {
    const [k, setK] = useState(0), [p, setP] = useState({}), [no, setNo] = useState(null), s = SH[k], n = s.l ? 5 : 4, at = p[k] || 0, done = at >= n, q = QS[Math.min(at, n - 1)];
    const ans = QS.slice(0, n).map(x => x.v(s)), full = `ODE, order ${s.o}, degree ${s.d}, ${s.l ? 'linear, ' + (s.h ? 'homogeneous' : 'non-homogeneous') : 'nonlinear'}`;
    const en = done ? `<b>${full}.</b>${s.l ? '' : ' It is nonlinear, so stop here: the fifth question is for linear DEs only.'}` : (no ? 'Not that. ' : '') + q.en;
    const art = done ? `الإجابة الكاملة: <span class="ltr"><b>${full}</b></span>${s.l ? '' : 'دي nonlinear، يبقى تقف هنا. السؤال الخامس للـ linear بس.'}` : (no ? 'لأ، مش دي. ' : '') + q.ar;
    return html`<${Fig} ar=${ar} en=${en} art=${art} bar=${html`<button className="fig-btn" onClick=${() => { setK((k + 1) % SH.length); setNo(null); }}>Next equation ›</button>`}>
      <div className="lav1-nv" role="group" aria-label="Sheet 1">${SH.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${(p[j] || 0) >= (x.l ? 5 : 4) ? 'lav1-dn' : ''} onClick=${() => { setK(j); setNo(null); }}>${x.n}</button>`)}</div>
      <div className="lav1-eq" style=${{ minHeight: '58px' }}>${T(s.e)}</div>
      <${Cells} n=${3} items=${[['type', at > 0 ? ans[0] : '?', at > 0 ? 'g' : at === 0 ? 'k' : ''], ['order', at > 1 ? ans[1] : '?', at > 1 ? 'g' : at === 1 ? 'k' : ''], ['degree', at > 2 ? ans[2] : '?', at > 2 ? 'g' : at === 2 ? 'k' : '']]} />
      <${Cells} n=${2} items=${[['linear?', at > 3 ? ans[3] : '?', at > 3 ? 'g' : at === 3 ? 'k' : ''], ['homogeneous?', !s.l && at > 3 ? 'not asked' : at > 4 ? ans[4] : '?', at > 4 ? 'g' : at === 4 && s.l ? 'k' : '']]} />
      ${done ? html`<div className="lav1-bt"><button onClick=${() => { setP(Object.assign({}, p, { [k]: 0 })); setNo(null); }}>Try it again</button></div>` : html`<div className="lav1-bt" aria-label=${q.q}>${q.o.map(o => html`<button key=${at + o} className=${no === at + o ? 'lav1-r' : ''} onClick=${() => { if (o === q.v(s)) { setP(Object.assign({}, p, { [k]: at + 1 })); setNo(null); } else setNo(at + o); }}>${o}</button>`)}</div>`}</${Fig}>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'la-type': Type, 'la-degree': Degree, 'la-linear': Linear, 'la-moveleft': Homo, 'la-trysol': Check, 'la-family': Family, 'la-classify': Classify });
})();

/* ── part L2 ── */
// Linear Algebra visuals, Lecture 2 (first order differential equations): which method, the two sides of a separable equation, where the constant goes, a condition that picks one curve,
// factoring by grouping as an area, the substitution u = ax + by + c, and why y/x makes a homogeneous equation the same along every ray.
// The equations are the lecture's, the sheet's or an exam's; every number is computed from the solution or from the equation itself.
(function () {
  const { useState } = React;
  const { html, Cap } = window.FIGKIT;
  const { T, Cells, Chips, Steps, Plot, Slide } = window.LAKIT;
  const CSS = `
.lav2-eq{ display:grid; place-items:center; min-height:58px; font-size:1.06rem; text-align:center; }
.lav2-eq .mw{ line-height:2.1; }
.lav2-bt{ display:grid; gap:6px; margin-top:6px; } .lav2-bt button{ display:flex; align-items:center; justify-content:space-between; gap:8px; font:700 .9rem/1.2 var(--body); min-height:42px; padding:4px 11px; border-radius:9px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; text-align:left; } .lav2-bt button math{ font-size:1em; font-weight:400; }
.lav2-bt button.lav2-g{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 16%, var(--paper)); } .lav2-bt button.lav2-r{ border-color:var(--pen); background:color-mix(in srgb, var(--pen) 12%, var(--paper)); }
.lav2-2s{ display:grid; grid-template-columns:1fr 18px 1fr; align-items:stretch; margin-top:4px; } .lav2-2s > div{ border:1.8px solid var(--line); border-radius:10px; background:var(--paper); min-height:84px; padding:5px 3px; display:grid; align-content:space-between; justify-items:center; text-align:center; min-width:0; } .lav2-2s > div > small{ font:700 .78rem/1.2 var(--body); color:var(--graphite); } .lav2-2s > div > span{ align-self:center; } .lav2-2s > b{ display:grid; place-items:center; font-size:1.15rem; }
.lav2-2s > div.lav2-y{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 11%, var(--paper)); } .lav2-2s > div.lav2-x{ border-color:var(--lak); background:color-mix(in srgb, var(--lak) 12%, var(--paper)); }
.lav2-tk{ display:flex; justify-content:center; align-items:center; gap:3px; } .lav2-tk > span{ padding:3px 5px; border-radius:7px; border:1.5px solid transparent; } .lav2-tk > span.lav2-y{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 16%, transparent); } .lav2-tk > span.lav2-x{ border-color:var(--lak); background:color-mix(in srgb, var(--lak) 18%, transparent); }
.lav2-fi{ margin-top:7px; border:1.5px dashed var(--line); border-radius:9px; min-height:52px; display:grid; place-items:center; text-align:center; padding:3px 6px; box-sizing:border-box; } .lav2-fi.lav2-g{ border:1.8px solid var(--ok); background:color-mix(in srgb, var(--ok) 10%, var(--paper)); }
.lav2-cp{ display:grid; grid-template-columns:1fr 1fr; gap:7px; margin-top:6px; } .lav2-cp > div{ border:1.6px solid var(--line); border-radius:9px; background:var(--paper); padding:5px 4px; text-align:center; font-size:.84rem; line-height:1.45; min-width:0; } .lav2-cp > div.lav2-g{ border-color:var(--ok); box-shadow:0 0 0 1px var(--ok); } .lav2-cp > div.lav2-r{ border-color:var(--pen); box-shadow:0 0 0 1px var(--pen); } .lav2-cp .lav2-f{ display:grid; place-items:center; min-height:44px; font-size:.92rem; } .lav2-cp b{ font-size:.95rem; }
.lav2-sv{ display:block; width:100%; height:auto; max-width:440px !important; margin:0 auto; } .lav2-sv text{ fill:var(--ink); font:600 16px var(--body); } .lav2-sv text.lav2-it{ font:italic 500 19px "STIX Two Math", Georgia, serif; } .lav2-sv text.lav2-kt{ fill:var(--lak); } .lav2-sv text.lav2-gt{ fill:var(--ok); }
`;
  if (!document.getElementById('lav2-css')) { const s = document.createElement('style'); s.id = 'lav2-css'; s.textContent = CSS; document.head.appendChild(s); }
  const bd = s => `<bdi dir="ltr">${s}</bdi>`;
  const num = (v, k = 3) => String(Math.round(v * 10 ** k) / 10 ** k || 0).replace('-', '−');
  const Fig = ({ children, en, art, ar, bar }) => html`<figure className="fig"><div className="fig-stage"><div className="lak" dir="ltr">${children}</div></div><${Cap} en=${en} ar=${art} showAr=${ar} />${bar && html`<div className="fig-bar"><span className="grow"></span>${bar}</div>`}</figure>`;

  /* ── section 0: which method? m = 0 separable, 1 u = ax + by + c, 2 y/x ── */
  const MT = [
    { e: "<math><mrow><mfrac><mrow><mi>d</mi><mi>y</mi></mrow><mrow><mi>d</mi><mi>x</mi></mrow></mfrac><mo>=</mo><mn>2</mn><mi>x</mi><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup></mrow></math>", m: 0, en: 'The right side is already (x part)(y part).', ar: 'اليمين جاهز: جزء x في جزء y.', f: "<math><mrow><mfrac><mrow><mi>d</mi><mi>y</mi></mrow><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup></mfrac><mo>=</mo><mn>2</mn><mi>x</mi><mspace width=\"0.1667em\"></mspace><mi>d</mi><mi>x</mi></mrow></math>" },
    { e: "<math><mrow><mfrac><mrow><mi>d</mi><mi>y</mi></mrow><mrow><mi>d</mi><mi>x</mi></mrow></mfrac><mo>=</mo><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>2</mn><mi>x</mi><mo>+</mo><mi>y</mi><mo>+</mo><mn>7</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mn>2</mn></msup></mrow></math>", m: 1, en: 'It does not factor, but the group ' + "<math><mrow><mn>2</mn><mi>x</mi><mo>+</mo><mi>y</mi><mo>+</mo><mn>7</mn></mrow></math>" + ' stays together.', ar: 'مش بتتحلل، بس المجموعة ' + "<math><mrow><mn>2</mn><mi>x</mi><mo>+</mo><mi>y</mi><mo>+</mo><mn>7</mn></mrow></math>" + ' ماشية مع بعضها.', f: "<math><mrow><mi>u</mi><mo>=</mo><mn>2</mn><mi>x</mi><mo>+</mo><mi>y</mi><mo>+</mo><mn>7</mn></mrow></math>" },
    { e: "<math><mrow><mfrac><mrow><mi>d</mi><mi>y</mi></mrow><mrow><mi>d</mi><mi>x</mi></mrow></mfrac><mo>=</mo><mfrac><mrow><mi>x</mi><mo>+</mo><mi>y</mi></mrow><mrow><mi>x</mi><mo>−</mo><mi>y</mi></mrow></mfrac></mrow></math>", m: 2, en: 'Every term has degree 1. Divide top and bottom by x.', ar: 'كل الحدود من الدرجة الأولى. اقسم فوق وتحت على x.', f: "<math><mrow><mfrac><mrow><mi>d</mi><mi>y</mi></mrow><mrow><mi>d</mi><mi>x</mi></mrow></mfrac><mo>=</mo><mfrac><mrow><mn>1</mn><mo>+</mo><mi>y</mi><mi>/</mi><mi>x</mi></mrow><mrow><mn>1</mn><mo>−</mo><mi>y</mi><mi>/</mi><mi>x</mi></mrow></mfrac></mrow></math>" },
    { e: "<math><mrow><mfrac><mrow><mi>d</mi><mi>y</mi></mrow><mrow><mi>d</mi><mi>x</mi></mrow></mfrac><mo>=</mo><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mi>x</mi><mo>+</mo><mi>y</mi><mo>−</mo><mn>1</mn></mrow></msup></mrow></math>", m: 0, en: 'A sum in the <b>power</b> is a product, so it separates.', ar: 'الجمع في <b>الأس</b> معناه ضرب، يبقى بتتفصل.', f: "<math><mrow><mfrac><mrow><mi>d</mi><mi>y</mi></mrow><mrow><mi>d</mi><mi>x</mi></mrow></mfrac><mo>=</mo><msup><mi>e</mi><mi class=\"tml-sml-pad\">x</mi></msup><mspace width=\"0.1667em\"></mspace><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mi>y</mi><mo>−</mo><mn>1</mn></mrow></msup></mrow></math>" },
    { e: "<math><mrow><mfrac><mrow><mi>d</mi><mi>y</mi></mrow><mrow><mi>d</mi><mi>x</mi></mrow></mfrac><mo>=</mo><mrow><mi>sin</mi><mo>⁡</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>x</mi><mo>+</mo><mi>y</mi><mo>+</mo><mn>1</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>", m: 1, en: 'The sine of a sum does not split. The group is ' + "<math><mrow><mi>x</mi><mo>+</mo><mi>y</mi><mo>+</mo><mn>1</mn></mrow></math>" + '.', ar: 'الـ sin لمجموع مش بتتفك. المجموعة هي ' + "<math><mrow><mi>x</mi><mo>+</mo><mi>y</mi><mo>+</mo><mn>1</mn></mrow></math>" + '.', f: "<math><mrow><mi>u</mi><mo>=</mo><mi>x</mi><mo>+</mo><mi>y</mi><mo>+</mo><mn>1</mn></mrow></math>" },
    { e: "<math><mrow><mi>x</mi><mfrac><mrow><mi>d</mi><mi>y</mi></mrow><mrow><mi>d</mi><mi>x</mi></mrow></mfrac><mo>=</mo><mi>y</mi><mo>+</mo><mi>x</mi><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mi>y</mi><mi>/</mi><mi>x</mi></mrow></msup></mrow></math>", m: 2, en: 'Divide by x: only ' + "<math><mfrac><mi>y</mi><mi>x</mi></mfrac></math>" + ' is left.', ar: 'اقسم على x: مش هيفضل غير ' + "<math><mfrac><mi>y</mi><mi>x</mi></mfrac></math>" + '.', f: "<math><mrow><mfrac><mrow><mi>d</mi><mi>y</mi></mrow><mrow><mi>d</mi><mi>x</mi></mrow></mfrac><mo>=</mo><mfrac><mi>y</mi><mi>x</mi></mfrac><mo>+</mo><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mi>y</mi><mi>/</mi><mi>x</mi></mrow></msup></mrow></math>" },
    { e: "<math><mrow><mfrac><mrow><mi>d</mi><mi>y</mi></mrow><mrow><mi>d</mi><mi>x</mi></mrow></mfrac><mo>+</mo><mi>x</mi><mi>y</mi><mo>=</mo><mi>y</mi></mrow></math>", m: 0, en: 'Collect the y terms first, then it factors.', ar: 'هات حدود الـ y مع بعض الأول، وبعدها بتتحلل.', f: "<math><mrow><mfrac><mrow><mi>d</mi><mi>y</mi></mrow><mrow><mi>d</mi><mi>x</mi></mrow></mfrac><mo>=</mo><mi>y</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1</mn><mo>−</mo><mi>x</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>" },
    { e: "<math><mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>2</mn><mi>x</mi><mi>y</mi><mo>+</mo><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mi>d</mi><mi>y</mi><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>3</mn><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><mn>2</mn><mi>x</mi><mi>y</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mi>d</mi><mi>x</mi></mrow></math>", m: 2, en: 'All the terms have degree 2: the quick test.', ar: 'كل الحدود من الدرجة التانية: ده الاختبار السريع.', f: "<math><mrow><mfrac><mrow><mi>d</mi><mi>y</mi></mrow><mrow><mi>d</mi><mi>x</mi></mrow></mfrac><mo>=</mo><mfrac><mrow><mn>3</mn><msup><mi>u</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><mn>2</mn><mi>u</mi></mrow><mrow><mn>2</mn><mi>u</mi><mo>+</mo><mn>1</mn></mrow></mfrac></mrow></math>" },
    { e: "<math><mrow><mfrac><mrow><mi>d</mi><mi>y</mi></mrow><mrow><mi>d</mi><mi>x</mi></mrow></mfrac><mo>=</mo><msup><mi>tan</mi><mn>2</mn></msup><mo>⁡</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>x</mi><mo>+</mo><mi>y</mi><mo>+</mo><mn>5</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>", m: 1, en: 'One repeated group inside a function.', ar: 'مجموعة واحدة متكررة جوه دالة.', f: "<math><mrow><mi>u</mi><mo>=</mo><mi>x</mi><mo>+</mo><mi>y</mi><mo>+</mo><mn>5</mn></mrow></math>" }
  ];
  const MN = [['Separable', "<math><mrow><mi>g</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>x</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mspace width=\"0.1667em\"></mspace><mi>h</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>y</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>"], ['Reducible', "<math><mrow><mi>u</mi><mo>=</mo><mi>a</mi><mi>x</mi><mo>+</mo><mi>b</mi><mi>y</mi><mo>+</mo><mi>c</mi></mrow></math>"], ['Homogeneous', "<math><mrow><mi>u</mi><mo>=</mo><mfrac><mi>y</mi><mi>x</mi></mfrac></mrow></math>"]];
  function Method({ ar }) {
    const [k, setK] = useState(0), [p, setP] = useState({}), q = MT[k], a = p[k], n = MT.filter((x, i) => p[i] === x.m).length;
    const en = a == null ? 'Ask in this order: does it <b>factor</b>? Is there one <b>group</b>? Is it all <b>y/x</b>?' : `${a === q.m ? 'Right.' : 'Not that one.'} ${q.en}`;
    const art = a == null ? 'اسأل بالترتيب: بتتحلل؟ فيه مجموعة واحدة متكررة؟ كله <b>y على x</b>؟' : `${a === q.m ? 'صح.' : 'مش دي.'} ${q.ar}`;
    return html`<${Fig} ar=${ar} en=${en} art=${art} bar=${html`<span style=${{ fontSize: '.86rem' }}>${n} / ${MT.length}</span><button className="fig-btn" onClick=${() => setK((k + 1) % MT.length)}>Next equation ›</button>`}>
      <div className="lav2-eq">${T(q.e)}</div>
      <div className="lav2-bt">${MN.map((m, j) => html`<button key=${j} className=${a == null ? '' : j === q.m ? 'lav2-g' : a === j ? 'lav2-r' : ''} aria-pressed=${String(a === j)} onClick=${() => a == null && setP(Object.assign({}, p, { [k]: j }))}><span>${m[0]}</span>${T(m[1])}</button>`)}</div>
      <div className=${'lav2-fi' + (a != null ? ' lav2-g' : '')}>${a != null ? T(q.f) : 'first step'}</div></${Fig}>`;
  }

  /* ── section 2: the two sides. tk = the coloured equation; y, x = what stands in the two boxes at each step ── */
  const SP = [
    { n: "<math><mrow><mn>2</mn><mi>x</mi><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup></mrow></math>", tk: [["<math><mfrac><mrow><mi>d</mi><mi>y</mi></mrow><mrow><mi>d</mi><mi>x</mi></mrow></mfrac></math>"], ['='], ["<math><mrow><mn>2</mn><mi>x</mi></mrow></math>", 'x'], ["<math><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup></math>", 'y']], y: ["<math><mfrac><mrow><mi>d</mi><mi>y</mi></mrow><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup></mfrac></math>", "<math><mrow><mo movablelimits=\"false\">∫</mo><msup><mi>y</mi><mrow class=\"tml-sml-pad\"><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>2</mn></mrow></msup><mi>d</mi><mi>y</mi></mrow></math>", "<math><mrow><mo form=\"prefix\" stretchy=\"false\">−</mo><mfrac><mn>1</mn><mi>y</mi></mfrac></mrow></math>"], x: ["<math><mrow><mn>2</mn><mi>x</mi><mspace width=\"0.1667em\"></mspace><mi>d</mi><mi>x</mi></mrow></math>", "<math><mrow><mo movablelimits=\"false\">∫</mo><mn>2</mn><mi>x</mi><mspace width=\"0.1667em\"></mspace><mi>d</mi><mi>x</mi></mrow></math>", "<math><mrow><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><mi>C</mi></mrow></math>"], s: "<math><mrow><mi>y</mi><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mfrac><mn>1</mn><mrow><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><mi>C</mi></mrow></mfrac></mrow></math>", a: ['Divide by ' + "<math><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup></math>" + ' and multiply by dx.', 'اقسم على ' + "<math><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup></math>" + ' واضرب في dx.'], z: ['Turn the whole side over: C stays <b>below</b>, with ' + "<math><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup></math>" + '.', 'اقلب الطرف كله على بعضه: الـ C بتفضل <b>تحت</b> مع ' + "<math><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup></math>" + '.'] },
    { n: "<math><mfrac><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup><mi>x</mi></mfrac></math>", tk: [["<math><mfrac><mrow><mi>d</mi><mi>y</mi></mrow><mrow><mi>d</mi><mi>x</mi></mrow></mfrac></math>"], ['='], ["<math><mfrac><mn>1</mn><mi>x</mi></mfrac></math>", 'x'], ["<math><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup></math>", 'y']], y: ["<math><mfrac><mrow><mi>d</mi><mi>y</mi></mrow><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup></mfrac></math>", "<math><mrow><mo movablelimits=\"false\">∫</mo><msup><mi>y</mi><mrow class=\"tml-sml-pad\"><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>2</mn></mrow></msup><mi>d</mi><mi>y</mi></mrow></math>", "<math><mrow><mo form=\"prefix\" stretchy=\"false\">−</mo><mfrac><mn>1</mn><mi>y</mi></mfrac></mrow></math>"], x: ["<math><mfrac><mrow><mi>d</mi><mi>x</mi></mrow><mi>x</mi></mfrac></math>", "<math><mrow><mo movablelimits=\"false\">∫</mo><mfrac><mrow><mi>d</mi><mi>x</mi></mrow><mi>x</mi></mfrac></mrow></math>", "<math><mrow><mrow><mi>ln</mi><mo>⁡</mo></mrow><mi>|</mi><mi>x</mi><mi>|</mi><mo>+</mo><mi>c</mi></mrow></math>"], s: "<math><mrow><mi>y</mi><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mfrac><mn>1</mn><mrow><mrow><mi>ln</mi><mo>⁡</mo></mrow><mi>|</mi><mi>x</mi><mi>|</mi><mo>+</mo><mi>c</mi></mrow></mfrac></mrow></math>", a: ['Exam 2025/26. Divide by ' + "<math><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup></math>" + ' and multiply by dx.', 'امتحان 2025/26. اقسم على ' + "<math><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup></math>" + ' واضرب في dx.'], z: ['Turn both sides over.', 'اقلب الطرفين.'] },
    { n: "<math><mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><mn>4</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><msup><mi>y</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-sml-pad\">′</mo></msup><mo>=</mo><mn>2</mn><mi>x</mi><mi>y</mi></mrow></math>", tk: [["<math><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><mn>4</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></math>", 'x'], ["<math><mfrac><mrow><mi>d</mi><mi>y</mi></mrow><mrow><mi>d</mi><mi>x</mi></mrow></mfrac></math>"], ['='], ["<math><mrow><mn>2</mn><mi>x</mi></mrow></math>", 'x'], ["<math><mi>y</mi></math>", 'y']], y: ["<math><mfrac><mrow><mi>d</mi><mi>y</mi></mrow><mi>y</mi></mfrac></math>", "<math><mrow><mo movablelimits=\"false\">∫</mo><mfrac><mrow><mi>d</mi><mi>y</mi></mrow><mi>y</mi></mfrac></mrow></math>", "<math><mrow><mrow><mi>ln</mi><mo>⁡</mo></mrow><mi>|</mi><mi>y</mi><mi>|</mi></mrow></math>"], x: ["<math><mrow><mfrac><mrow><mn>2</mn><mi>x</mi></mrow><mrow><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><mn>4</mn></mrow></mfrac><mi>d</mi><mi>x</mi></mrow></math>", "<math><mrow><mo movablelimits=\"false\">∫</mo><mfrac><mrow><mn>2</mn><mi>x</mi><mspace width=\"0.1667em\"></mspace><mi>d</mi><mi>x</mi></mrow><mrow><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><mn>4</mn></mrow></mfrac></mrow></math>", "<math><mrow><mrow><mi>ln</mi><mo>⁡</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><mn>4</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>+</mo><mi>c</mi></mrow></math>"], s: "<math><mrow><mi>y</mi><mo>=</mo><mi>C</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><mn>4</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>", a: ['Midterm 2023/24. Divide by y and by ' + "<math><mrow><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><mn>4</mn></mrow></math>" + '.', 'ميدتيرم 2023/24. اقسم على y وعلى ' + "<math><mrow><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><mn>4</mn></mrow></math>" + '.'], z: ['Remove the ln: the constant now <b>multiplies</b>.', 'شيل الـ ln: الثابت بقى <b>مضروب</b>.'] }
  ];
  function Split({ ar }) {
    const [k, setK] = useState(0), q = SP[k];
    const steps = [
      { en: 'Colour the <b>x</b> parts and the <b>y</b> parts. They must be multiplied, not added.', ar: 'لوّن أجزاء الـ <b>x</b> وأجزاء الـ <b>y</b>. لازم يكونوا مضروبين مش مجموعين.' },
      { en: '<b>Separate.</b> ' + q.a[0], ar: '<b>افصل.</b> ' + q.a[1] },
      { en: '<b>Integrate</b> both sides.', ar: '<b>كامل</b> الطرفين.' },
      { en: 'One constant is enough, on the <b>x</b> side.', ar: 'ثابت واحد كفاية، في ناحية الـ <b>x</b>.' },
      { en: '<b>Solve for y.</b> ' + q.z[0], ar: '<b>اعزل y.</b> ' + q.z[1] }
    ];
    return html`<${Steps} key=${k} ar=${ar} steps=${steps} ms=${3200} top=${html`<${Chips} items=${SP.map(x => x.n)} on=${k} pick=${setK} label="Equation" />`} draw=${(s, i) => html`
      <div className="lav2-tk" style=${{ minHeight: '56px' }}>${q.tk.map((x, j) => html`<span key=${j} className=${x[1] ? 'lav2-' + x[1] : ''}>${T(x[0])}</span>`)}</div>
      <div className="lav2-2s"><div className=${i ? 'lav2-y' : ''}><small>y side</small><span>${i ? T(q.y[Math.min(i, 3) - 1]) : ''}</span></div><b>=</b><div className=${i ? 'lav2-x' : ''}><small>x side</small><span>${i ? T(q.x[Math.min(i, 3) - 1]) : ''}</span></div></div>
      <div className=${'lav2-fi' + (i >= 4 ? ' lav2-g' : '')}>${i >= 4 ? T(q.s) : 'y = ?'}</div>`} />`;
  }

  /* ── section 2: where does C go? y = the function, d = its derivative, f = the right side of the DE; everything is computed at x = 1/2 ── */
  const X0 = 0.5, sec2 = z => 1 + Math.tan(z) ** 2;
  const CP = [
    { n: "<math><mrow><mn>2</mn><mi>x</mi><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup></mrow></math>", f: (x, y) => 2 * x * y * y, one: 0, ok: { h: "<math><mrow><mi>y</mi><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mfrac><mn>1</mn><mrow><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><mi>C</mi></mrow></mfrac></mrow></math>", y: (x, c) => -1 / (x * x + c), d: (x, c) => 2 * x / (x * x + c) ** 2 }, no: { h: "<math><mrow><mi>y</mi><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mfrac><mn>1</mn><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup></mfrac><mo>+</mo><mi>C</mi></mrow></math>", y: (x, c) => -1 / (x * x) + c, d: x => 2 / x ** 3 } },
    { n: "<math><mfrac><mrow><mn>2</mn><mi>x</mi><mi>y</mi></mrow><mrow><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><mn>4</mn></mrow></mfrac></math>", f: (x, y) => 2 * x * y / (x * x + 4), one: 1, ok: { h: "<math><mrow><mi>y</mi><mo>=</mo><mi>C</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><mn>4</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>", y: (x, c) => c * (x * x + 4), d: (x, c) => 2 * c * x }, no: { h: "<math><mrow><mi>y</mi><mo>=</mo><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><mn>4</mn><mo>+</mo><mi>C</mi></mrow></math>", y: (x, c) => x * x + 4 + c, d: x => 2 * x } },
    { n: "<math><mrow><mn>2</mn><mi>x</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1</mn><mo>+</mo><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><msup><mi>e</mi><msup class=\"tml-sml-pad\"><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup></msup></mrow></math>", f: (x, y) => 2 * x * (1 + y * y) * Math.exp(x * x), one: 0, ok: { h: "<math><mrow><mi>y</mi><mo>=</mo><mrow><mi>tan</mi><mo>⁡</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msup><mi>e</mi><msup class=\"tml-sml-pad\"><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup></msup><mo>+</mo><mi>C</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>", y: (x, c) => Math.tan(Math.exp(x * x) + c), d: (x, c) => sec2(Math.exp(x * x) + c) * 2 * x * Math.exp(x * x) }, no: { h: "<math><mrow><mi>y</mi><mo>=</mo><mrow><mi>tan</mi><mo>⁡</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msup><mi>e</mi><msup class=\"tml-sml-pad\"><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>+</mo><mi>C</mi></mrow></math>", y: (x, c) => Math.tan(Math.exp(x * x)) + c, d: x => sec2(Math.exp(x * x)) * 2 * x * Math.exp(x * x) } }
  ];
  function CPlace({ ar }) {
    const [k, setK] = useState(0), [c, setC] = useState(1), q = CP[k];
    const row = s => { const l = s.d(X0, c), r = q.f(X0, s.y(X0, c)); return [l, r, Math.abs(l - r) < 1e-9 * (1 + Math.abs(l))]; };
    const A = row(q.ok), B = row(q.no); if (!A[2]) throw new Error('solution fails');
    const en = B[2] ? `At C = ${num(c)} both work, because the left one adds nothing wrong yet. Move C.` : k === 1 ? 'ln|y| = ln(x² + 4) + c. Removing ln turns "+ c" into "<b>times</b> C". Adding it at the end fails.' : 'Put C at the <b>integration</b> step, then solve for y. A C added at the end fails.';
    const art = B[2] ? `لما ${bd('C = ' + num(c))} الاتنين شغالين بالصدفة. حرّك الـ C.` : k === 1 ? 'لما بنشيل الـ ln، الـ «زائد c» بتبقى «<b>في</b> C». ولو جمعتها في الآخر مش هتحقق المعادلة.' : 'حط الـ C ساعة <b>التكامل</b> وبعدين اعزل y. لو زودتها في الآخر مش هتحقق المعادلة.';
    const box = (s, R, lab) => html`<div className=${R[2] ? 'lav2-g' : 'lav2-r'}>${lab}<div className="lav2-f">${T(s.h)}</div>y ′ = <b>${num(R[0])}</b><br />DE gives <b>${num(R[1])}</b><br /><b>${R[2] ? 'equal ✓' : 'not equal ✗'}</b></div>`;
    return html`<${Fig} ar=${ar} en=${en} art=${art}>
      <${Chips} items=${CP.map(x => x.n)} on=${k} pick=${j => { setK(j); setC(1.5); }} label="Right side of the DE" />
      <${Slide} label="C" val=${'C = ' + num(c)} min=${0} max=${3} step=${0.5} v=${c} set=${setC} />
      <div className="lav2-cp">${box(q.ok, A, 'C in its place')}${box(q.no, B, 'C added at the end')}</div>
      <div style=${{ textAlign: 'center', fontSize: '.84rem', marginTop: '6px' }}>Numbers at x = ${X0}: the derivative against the DE.</div></${Fig}>`;
  }

  /* ── section 3: initial-value problems. y(x, c) the family, c0 = the constant computed from the condition ── */
  const IV = [
    { n: "<math><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mi>x</mi><mo>+</mo><mi>y</mi><mo>−</mo><mn>1</mn></mrow></msup></math>", y: (x, c) => { const z = c - Math.exp(x); return z > 0 ? 1 - Math.log(z) : NaN; }, c0: (x, y) => Math.exp(x) + Math.exp(1 - y), p: [0, 1], x: [-2.6, 2.2], y0: [-1, 4], xt: [-2, -1, 1, 2], yt: [1, 2, 3], r: [1.25, 4, .25], all: [1.5, 2.5, 3, 3.5, 4], g: "<math><mrow><msup><mi>e</mi><mi class=\"tml-sml-pad\">x</mi></msup><mo>+</mo><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mn>1</mn><mo>−</mo><mi>y</mi></mrow></msup><mo>=</mo><mi>c</mi></mrow></math>", u: 'e⁰ + e⁰ = 2 = c' },
    { n: "<math><mrow><mo form=\"prefix\" stretchy=\"false\">−</mo><mfrac><mrow><mrow><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>x</mi></mrow><mi>y</mi></mfrac></mrow></math>", y: (x, c) => { const z = 2 * Math.cos(x) + c; return z >= 0 ? Math.sqrt(z) : NaN; }, c0: (x, y) => y * y - 2 * Math.cos(x), p: [0, 1], x: [-2.4, 2.4], y0: [-.4, 2.4], xt: [-2, -1, 1, 2], yt: [1, 2], r: [-1.5, 2, .5], all: [-1.5, -.5, .5, 1.5, 2], g: "<math><mrow><mi>y</mi><mo>=</mo><msqrt><mrow><mn>2</mn><mrow><mspace width=\"0.1667em\"></mspace><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>x</mi><mo>+</mo><mi>c</mi></mrow></msqrt></mrow></math>", u: '1 = 2 + c, c = −1' },
    { n: "<math><mrow><mn>2</mn><mi>x</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>y</mi><mo>+</mo><mn>1</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>", y: (x, c) => c * Math.exp(x * x) - 1, c0: (x, y) => (y + 1) / Math.exp(x * x), p: [0, 0], x: [-1.8, 1.8], y0: [-3.4, 4], xt: [-1, 1], yt: [-2, 2], r: [-2, 3, .5], all: [-1, 0, .5, 2, 3], g: "<math><mrow><mi>y</mi><mo>=</mo><mi>c</mi><msup><mi>e</mi><msup class=\"tml-sml-pad\"><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup></msup><mo>−</mo><mn>1</mn></mrow></math>", u: '0 = c − 1, c = 1' }
  ];
  function Ivp({ ar }) {
    const [k, setK] = useState(0), [c, setC] = useState(3), q = IV[k], [px, py] = q.p, want = Math.round(q.c0(px, py) * 1e9) / 1e9, hit = Math.abs(c - want) < 1e-9, now = q.y(px, c);
    const cond = `y(${px}) = ${py}`;
    const en = hit ? `<b>c = ${num(want)}</b>: this is the <b>particular solution</b>, the only curve that satisfies ${cond}.` : `The <b>general solution</b> is all the curves. Slide c until the thick one passes through the red point, ${cond}.`;
    const art = hit ? `الثابت طلع ${bd('<b>c = ' + num(want) + '</b>')}: ده الـ <b>particular solution</b>، المنحنى الوحيد اللي بيحقق ${bd(cond)}.` : `الـ <b>general solution</b> هو كل المنحنيات. حرّك c لحد ما التخين يعدي على النقطة الحمرا ${bd(cond)}.`;
    return html`<${Fig} ar=${ar} en=${en} art=${art}>
      <${Chips} items=${IV.map(x => x.n)} on=${k} pick=${j => { setK(j); setC(IV[j].r[1]); }} label="Right side of dy/dx" />
      <${Plot} key=${k} x=${q.x} y=${q.y0} h=${166} xt=${q.xt} yt=${q.yt} label=${'Solutions, c = ' + num(c)} draw=${g => html`${q.all.map(a => html`<g key=${a} opacity=".4">${g.curve(x => q.y(x, a), { c: 'y', w: 1.6 })}</g>`)}${g.curve(x => q.y(x, c), { c: hit ? 'g' : 'k', w: 3.4 })}${g.dot(px, py, { c: 'r', r: 6.5 })}`} />
      <${Slide} label=${q.g} val=${'c = ' + num(c)} min=${q.r[0]} max=${q.r[1]} step=${q.r[2]} v=${c} set=${setC} />
      <${Cells} n=${2} items=${[['this curve at x = ' + px, isFinite(now) ? 'y = ' + num(now, 2) : 'no value', hit ? 'g' : 'r'], ['put the condition in', hit ? q.u : '?', hit ? 'g' : '']]} /></${Fig}>`;
  }

  /* ── section 5: xy + 2y + x + 2 as the area of a rectangle ── */
  const PC = [['xy', 0, 0], ['2y', 1, 0], ['x', 0, 1], ['2', 1, 1]];
  function Factor({ ar }) {
    const steps = [
      { en: 'Four terms: ' + "<math><mrow><mi>x</mi><mi>y</mi><mo>+</mo><mn>2</mn><mi>y</mi><mo>+</mo><mi>x</mi><mo>+</mo><mn>2</mn></mrow></math>" + '. A sum does not separate.', ar: 'عندك أربع حدود ' + "<math><mrow><mi>x</mi><mi>y</mi><mo>+</mo><mn>2</mn><mi>y</mi><mo>+</mo><mi>x</mi><mo>+</mo><mn>2</mn></mrow></math>" + '. والجمع مش بيتفصل.' },
      { en: 'Put the four pieces together: they make <b>one rectangle</b>.', ar: 'ركّب الأربع قطع جنب بعض: هيعملوا <b>مستطيل واحد</b>.' },
      { en: 'Read its sides: the sum is the <b>product</b> ' + "<math><mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>x</mi><mo>+</mo><mn>2</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>y</mi><mo>+</mo><mn>1</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>" + '.', ar: 'اقرا أضلاعه: المجموع بقى <b>حاصل ضرب</b> ' + "<math><mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>x</mi><mo>+</mo><mn>2</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>y</mi><mo>+</mo><mn>1</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>" + '.' },
      { en: 'The left side of the lecture example factors too.', ar: 'الطرف الشمال في مثال المحاضرة كمان بيتحلل.' },
      { en: 'Now it is separable.', ar: 'كده بقت separable.' }
    ];
    const W = [92, 58], Hh = [56, 38], x0 = 92, y0 = 30, loose = [[8, 44], [122, 44], [196, 48], [236, 92]];
    const line = ["<math><mrow><mi>x</mi><mi>y</mi><mo>+</mo><mn>2</mn><mi>y</mi><mo>+</mo><mi>x</mi><mo>+</mo><mn>2</mn></mrow></math>", "<math><mrow><mi>x</mi><mi>y</mi><mo>+</mo><mn>2</mn><mi>y</mi><mo>+</mo><mi>x</mi><mo>+</mo><mn>2</mn></mrow></math>", "<math><mrow><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>x</mi><mo>+</mo><mn>2</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>y</mi><mo>+</mo><mn>1</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>", "<math><mrow><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>y</mi><mo>+</mo><mn>2</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mfrac><mrow><mi>d</mi><mi>y</mi></mrow><mrow><mi>d</mi><mi>x</mi></mrow></mfrac><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>x</mi><mo>+</mo><mn>2</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>y</mi><mo>+</mo><mn>1</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>", "<math><mrow><mfrac><mrow><mi>y</mi><mo>+</mo><mn>2</mn></mrow><mrow><mi>y</mi><mo>+</mo><mn>1</mn></mrow></mfrac><mi>d</mi><mi>y</mi><mo>=</mo><mfrac><mrow><mi>x</mi><mo>+</mo><mn>2</mn></mrow><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup></mfrac><mi>d</mi><mi>x</mi></mrow></math>"];
    return html`<${Steps} ar=${ar} steps=${steps} ms=${3400} draw=${(s, i) => html`
      <svg className="lav2-sv" viewBox="0 0 300 142" role="img" aria-label="The terms xy, 2y, x and 2 as four pieces of a rectangle with sides x + 2 and y + 1">
        ${PC.map(([t, a, b], j) => { const X = i ? x0 + (a ? W[0] : 0) : loose[j][0], Y = i ? y0 + (b ? Hh[0] : 0) : loose[j][1]; return html`<g key=${j} style=${{ transition: 'transform .7s', transform: `translate(${X}px, ${Y}px)` }}><rect width=${W[a]} height=${Hh[b]} rx="3" fill=${`color-mix(in srgb, var(${b ? '--ok' : '--lak'}) ${a ? 16 : 30}%, var(--paper))`} stroke="var(--ink)" strokeWidth="1.4" /><text className="lav2-it" x=${W[a] / 2} y=${Hh[b] / 2 + 6} textAnchor="middle">${t}</text></g>`; })}
        ${i >= 2 && html`<g><text className="lav2-it lav2-kt" x=${x0 + W[0] / 2} y="22" textAnchor="middle">x</text><text className="lav2-it lav2-kt" x=${x0 + W[0]} y="22" textAnchor="middle">+</text><text className="lav2-it lav2-kt" x=${x0 + W[0] + W[1] / 2} y="22" textAnchor="middle">2</text><text className="lav2-it lav2-gt" x="74" y=${y0 + Hh[0] / 2 + 6} textAnchor="middle">y</text><text className="lav2-it lav2-gt" x="74" y=${y0 + Hh[0] + 6} textAnchor="middle">+</text><text className="lav2-it lav2-gt" x="74" y=${y0 + Hh[0] + Hh[1] / 2 + 8} textAnchor="middle">1</text></g>`}</svg>
      <div className=${'lav2-fi' + (i >= 4 ? ' lav2-g' : '')}>${T(line[i])}</div>`} />`;
  }

  /* ── section 8: u = ax + by + c. The slope of u is a + b f(u), whatever c is ── */
  const US = [
    { n: 'Lecture 1', a: 2, b: 1, k: 7, f: "<math><msup><mi>u</mi><mn class=\"tml-sml-pad\">2</mn></msup></math>", w: g => `(${g})<sup>2</sup>` },
    { n: 'Lecture 2', a: 1, b: 1, k: 1, f: "<math><mrow><mrow><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>u</mi></mrow></math>", w: g => `sin(${g})` },
    { n: 'Sheet vi', a: 2, b: 3, k: 5, f: "<math><msup><mi>u</mi><mn class=\"tml-sml-pad\">2</mn></msup></math>", w: g => `(${g})<sup>2</sup>` },
    { n: 'Sheet v', a: 1, b: -2, k: 5, f: "<math><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>9</mn><mo>−</mo><msqrt><mi>u</mi></msqrt><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></math>", w: g => `9 − √(${g})` }
  ];
  const term = (n, s, first) => n === 0 ? '' : (n < 0 ? (first ? '−' : ' − ') : first ? '' : ' + ') + (Math.abs(n) === 1 && s ? '' : Math.abs(n)) + (s ? `<i>${s}</i>` : '');
  function USub({ ar }) {
    const [k, setK] = useState(0), [a, setA] = useState(2), [b, setB] = useState(1), q = US[k];
    const group = (term(a, 'x', true) + term(b, 'y', a === 0) + term(q.k, '', false)) || '0';
    const en = b === 0 ? 'b = 0: the group has no y, so this is just an integral. No u is needed.' : `Differentiate u: ${"<math><mrow><mfrac><mrow><mi>d</mi><mi>u</mi></mrow><mrow><mi>d</mi><mi>x</mi></mrow></mfrac><mo>=</mo><mi>a</mi><mo>+</mo><mi>b</mi><mfrac><mrow><mi>d</mi><mi>y</mi></mrow><mrow><mi>d</mi><mi>x</mi></mrow></mfrac></mrow></math>"}. The number in front of y <b>multiplies</b> f(u), and the + ${q.k} disappears.`;
    const art = b === 0 ? `لما ${bd('b = 0')} المجموعة مفيهاش y، يبقى ده تكامل عادي ومش محتاج u.` : `اشتق u: ${"<math><mrow><mfrac><mrow><mi>d</mi><mi>u</mi></mrow><mrow><mi>d</mi><mi>x</mi></mrow></mfrac><mo>=</mo><mi>a</mi><mo>+</mo><mi>b</mi><mfrac><mrow><mi>d</mi><mi>y</mi></mrow><mrow><mi>d</mi><mi>x</mi></mrow></mfrac></mrow></math>"}. الرقم اللي قدام y <b>بيضرب</b> في f(u)، والـ ${q.k} بتختفي.`;
    return html`<${Fig} ar=${ar} en=${en} art=${art}>
      <${Chips} items=${US.map(x => x.n)} on=${k} pick=${j => { setK(j); setA(US[j].a); setB(US[j].b); }} label="Equation" />
      <div className="lav2-eq" style=${{ minHeight: '50px' }}>${T("<math><mrow><mfrac><mrow><mi>d</mi><mi>y</mi></mrow><mrow><mi>d</mi><mi>x</mi></mrow></mfrac><mo>=</mo></mrow></math>" + ' ' + q.w(group))}</div>
      <${Slide} label="a (in front of x)" val=${'a = ' + num(a)} min=${-2} max=${3} v=${a} set=${setA} />
      <${Slide} label="b (in front of y)" val=${'b = ' + num(b)} min=${-2} max=${3} v=${b} set=${setB} />
      <div className="lav2-fi lav2-g" style=${{ minHeight: '56px' }}>${T("<math><mrow><mfrac><mrow><mi>d</mi><mi>u</mi></mrow><mrow><mi>d</mi><mi>x</mi></mrow></mfrac><mo>=</mo></mrow></math>" + ' ' + (a ? num(a) : b ? '' : '0') + (b ? (b < 0 ? ' − ' : a ? ' + ' : ' ') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + q.f : ''))}</div></${Fig}>`;
  }

  /* ── section 9: along a ray y = ux a homogeneous DE gives one slope. F is the DE itself, with x and y ── */
  const RY = [
    { n: "<math><mfrac><mrow><mi>x</mi><mo>+</mo><mi>y</mi></mrow><mrow><mi>x</mi><mo>−</mo><mi>y</mi></mrow></mfrac></math>", F: (x, y) => (x + y) / (x - y), h: 1 }, { n: "<math><mrow><mfrac><mi>y</mi><mi>x</mi></mfrac><mo>+</mo><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mi>y</mi><mi>/</mi><mi>x</mi></mrow></msup></mrow></math>", F: (x, y) => y / x + Math.exp(y / x), h: 1 }, { n: "<math><mrow><mi>x</mi><mo>+</mo><mi>y</mi></mrow></math>", F: (x, y) => x + y, h: 0 }
  ];
  function Rays({ ar }) {
    const [k, setK] = useState(0), [u, setU] = useState(0.5), q = RY[k], xs = [1, 2, 3], S = xs.map(x => q.F(x, u * x)), inf = v => !isFinite(v), same = S.every(v => inf(v) ? inf(S[0]) : Math.abs(v - S[0]) < 1e-9);
    if (q.h && !same) throw new Error('not homogeneous');
    const en = q.h ? 'On the ray y = ux the three slopes are <b>equal</b>: the DE depends on <b>y/x</b> only. So use u = y/x.' : same ? 'On this one ray the slopes agree by chance. Move u.' : 'The slopes <b>differ</b> on the same ray, so x + y is not a function of y/x. This DE is not homogeneous.';
    const art = q.h ? `على الشعاع ${bd('y = ux')} التلات ميول <b>متساويين</b>: المعادلة معتمدة على <b>y على x</b> بس. عشان كده بناخد ${bd('u = y/x')}.` : same ? 'على الشعاع ده بالذات طلعوا متساويين بالصدفة. حرّك u.' : `الميول <b>مختلفة</b> على نفس الشعاع، يبقى ${bd('x + y')} مش دالة في y على x، والمعادلة مش homogeneous.`;
    return html`<${Fig} ar=${ar} en=${en} art=${art}>
      <${Chips} items=${RY.map(x => x.n)} on=${k} pick=${setK} label="Right side of dy/dx" />
      <${Plot} x=${[0, 3.7]} y=${[-4.2, 5]} h=${180} xt=${[1, 2, 3]} yt=${[-4, -2, 2, 4]} label=${'Slopes along the ray y = ' + num(u) + 'x'} draw=${g => html`${g.curve(x => u * x, { c: 'y', w: 2, dash: true })}${xs.map((x, j) => { const y = u * x, sx = g.X(1) - g.X(0), sy = g.Y(0) - g.Y(1), m = S[j], a = inf(m) ? Math.PI / 2 : Math.atan2(m * sy, sx), L = 21, X = g.X(x), Y = g.Y(y); return html`<g key=${j}><line x1=${X - L * Math.cos(a)} y1=${Y + L * Math.sin(a)} x2=${X + L * Math.cos(a)} y2=${Y - L * Math.sin(a)} stroke=${q.h ? 'var(--lak)' : 'var(--pen)'} strokeWidth="4" strokeLinecap="round" /><circle cx=${X} cy=${Y} r="4.5" fill="var(--ink)" /></g>`; })}`} />
      <${Slide} label="u = y/x" val=${'u = ' + num(u)} min=${-1.25} max=${1.5} step=${0.25} v=${u} set=${setU} />
      <${Cells} n=${3} items=${xs.map((x, j) => ['x = ' + x + ', slope', inf(S[j]) ? 'vertical' : num(S[j], 2), q.h ? 'g' : same ? '' : 'r'])} /></${Fig}>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'la-method': Method, 'la-split': Split, 'la-cplace': CPlace, 'la-ivp': Ivp, 'la-factor': Factor, 'la-usub': USub, 'la-rays': Rays });
})();

/* ── part L3 ── */
// Linear Algebra visuals, Lecture 3 (exact, integrating factor, linear, Bernoulli): the "which method?" ladder on real equations, the exactness test with the letters crossing over,
// f built term by term, one family of curves and one condition, the integrating factor that turns a not-exact equation into an exact one, the linear equation in five steps, Bernoulli.
// Every equation is the lecture's, a sheet's, the book's or an exam's; every step was checked by computer.
(function () {
  const { useState } = React;
  const { html, Cap } = window.FIGKIT;
  const { T, Chips, Slide, Steps, Plot, Line, Op } = window.LAKIT;
  const CSS = `
.lav3-q{ text-align:center; font-size:.96rem; line-height:1.6; margin:0 0 6px; min-height:30px; }
.lav3-lad{ display:grid; gap:5px; }
.lav3-lad button{ display:grid; grid-template-columns:24px 1fr; gap:6px; align-items:center; text-align:left; font:600 .84rem/1.25 var(--body); min-height:36px; padding:4px 8px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.lav3-lad button i{ font:800 15px/1 var(--body); text-align:center; color:var(--graphite); }
.lav3-lad button.lav3-yes{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 14%, var(--paper)); } .lav3-lad button.lav3-yes i{ color:var(--ok); }
.lav3-lad button.lav3-nop i{ color:var(--pen); } .lav3-lad button.lav3-off{ opacity:.45; }
.lav3-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.lav3-cd{ border:1.6px solid var(--line); border-radius:9px; background:var(--paper); padding:5px 4px; text-align:center; font-size:.94rem; line-height:1.5; min-width:0; transition:border-color .3s, opacity .3s; }
.lav3-cd small{ display:block; font:700 12px/1.3 var(--body); color:var(--graphite); }
.lav3-cd.lav3-k{ border-color:var(--lak); box-shadow:0 0 0 1px var(--lak); } .lav3-cd.lav3-r{ border-color:var(--pen); box-shadow:0 0 0 1px var(--pen); } .lav3-cd.lav3-g{ border-color:var(--ok); box-shadow:0 0 0 1px var(--ok); }
.lav3-hid{ visibility:hidden; }
.lav3-x{ display:block; width:100%; height:44px; } .lav3-x path{ fill:none; stroke-width:2.6; }
.lav3-vd{ text-align:center; font:700 .95rem/1.4 var(--body); margin:7px 0 0; min-height:24px; } .lav3-vd.lav3-g{ color:var(--ok); } .lav3-vd.lav3-r{ color:var(--pen); }
.lav3-tl{ display:flex; flex-wrap:wrap; justify-content:center; align-items:center; gap:6px; min-height:42px; margin:6px 0; }
.lav3-ti{ border:1.6px solid var(--lak); border-radius:8px; background:var(--paper); padding:4px 8px; font-size:1rem; line-height:1.4; } .lav3-ti.lav3-o{ border-style:dashed; border-color:var(--pen); } .lav3-ti.lav3-g{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); } .lav3-ti.lav3-y{ border-color:var(--line); opacity:.5; text-decoration:line-through; }
.lav3-rw{ display:grid; grid-template-columns:62px 1fr; gap:6px; align-items:center; border-top:1px solid var(--line); padding:5px 0; min-height:30px; font-size:.96rem; line-height:1.5; } .lav3-rw:first-child{ border-top:0; }
.lav3-rw > b{ font:700 12px/1.25 var(--body); color:var(--graphite); } .lav3-rw.lav3-k{ background:color-mix(in srgb, var(--lak) 12%, transparent); border-radius:7px; } .lav3-rw > span{ text-align:center; min-width:0; }
.lav3-pn{ min-height:176px; }
`;
  if (!document.getElementById('lav3-css')) { const s = document.createElement('style'); s.id = 'lav3-css'; s.textContent = CSS; document.head.appendChild(s); }
  const Q = ({ s }) => html`<div className="lav3-q">${T(s)}</div>`;
  const Card = ({ h, s, c, hid }) => html`<div className=${'lav3-cd' + (c ? ' lav3-' + c : '') + (hid ? ' lav3-hid' : '')}><small>${T(h)}</small>${T(s)}</div>`;
  // rows of a solution; the last one shown is coloured, and only the last `keep` stay so that the drawing keeps one height
  const Rows = ({ rows, n, keep = 4 }) => html`<div className="lav3-pn">${rows.slice(Math.max(0, n - keep), n).map((r, i, a) => html`<div key=${r[0] + i + n} className=${'lav3-rw' + (i === a.length - 1 ? ' lav3-k' : '')}><b>${T(r[0])}</b><span>${T(r[1])}</span></div>`)}</div>`;

  /* 1. which method? the student taps a rung; the rungs above show why they fail */
  const RUNG = ['Separate x from y?', 'y ′ + p(x) y = q(x)?', 'The same, times yⁿ on the right?', 'M dx + N dy = 0 and M_y = N_x?', 'Not exact: look for a factor μ'].map(s => s.replace('M_y', 'M<sub>y</sub>').replace('N_x', 'N<sub>x</sub>'));
  const TYPE = [['separable', 'الـ separable'], ['linear', 'الـ linear'], ['Bernoulli', 'الـ Bernoulli'], ['exact', 'الـ exact'], ['reducible to exact', 'الـ reducible to exact']];
  const WHICH = [
    { q: "<math><mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>2</mn><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup><mi>x</mi><mo>−</mo><mn>3</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mi>d</mi><mi>x</mi><mo>+</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>2</mn><mi>y</mi><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><mn>7</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mi>d</mi><mi>y</mi><mo>=</mo><mn>0</mn></mrow></math>", a: 3, en: 'Both derivatives are 4yx, so it is exact. This one came in three papers.', ar: 'المشتقتين طالعين 4yx، يبقى exact. المعادلة دي جت في تلات امتحانات.' },
    { q: "<math><mrow><mfrac><mrow><mi>d</mi><mi>y</mi></mrow><mrow><mi>d</mi><mi>x</mi></mrow></mfrac><mo>−</mo><mfrac><mrow><mn>3</mn><mi>y</mi></mrow><mi>x</mi></mfrac><mo>=</mo><mi>x</mi></mrow></math>", a: 1, en: 'y and y ′ are of the first degree and the rest has x only: linear, with p = −3/x (Sheet 2).', ar: 'الـ y ومشتقتها درجة أولى والباقي x بس: linear، والـ p بالسالب (شيت 2).' },
    { q: "<math><mrow><mn>2</mn><mi>x</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>y</mi><mo>+</mo><mn>1</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mi>d</mi><mi>x</mi><mo>−</mo><mi>y</mi><mspace width=\"0.1667em\"></mspace><mi>d</mi><mi>y</mi><mo>=</mo><mn>0</mn></mrow></math>", a: 0, en: 'Divide by y + 1: x on one side, y on the other. Lecture 2 is enough.', ar: 'اقسم على <bdi dir="ltr">y + 1</bdi>: الـ x في ناحية والـ y في ناحية. محاضرة 2 كفاية.' },
    { q: "<math><mrow><mi>x</mi><mfrac><mrow><mi>d</mi><mi>y</mi></mrow><mrow><mi>d</mi><mi>x</mi></mrow></mfrac><mo>=</mo><mn>4</mn><mi>y</mi><mo>+</mo><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><msqrt><mi>y</mi></msqrt></mrow></math>", a: 2, en: 'Divide by x: it is linear except for √y on the right. Bernoulli with n = 1/2.', ar: 'اقسم على x: كانت هتبقى linear لولا الجذر على اليمين. يعني Bernoulli والـ n نص.' },
    { q: "<span class=\"mw\"><math><mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><mi>x</mi><mi>y</mi><mo>+</mo><mi>y</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mi>d</mi><mi>x</mi><mo>+</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><mn>3</mn><mi>x</mi><mi>y</mi><mo>+</mo><mn>2</mn><mi>x</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mi>d</mi><mi>y</mi></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>0</mn></mrow></math></span>", a: 4, en: 'The two derivatives differ, so it needs an integrating factor. Here it is μ = y.', ar: 'المشتقتين مختلفين، يبقى محتاجة integrating factor. وهنا هو <bdi dir="ltr">μ = y</bdi>.' }
  ];
  const Which = ({ ar }) => { const [k, setK] = useState(0), [p, setP] = useState({}), e = WHICH[k], my = p[k], done = my != null;
    const cap = !done ? ['Go down the ladder and tap the first question whose answer is yes.', 'انزل على السلم من فوق ودوس على أول سؤال إجابته أيوه.'] : [(my === e.a ? 'Right. ' : `Not this one: it is ${TYPE[e.a][0]}. `) + e.en, (my === e.a ? 'صح. ' : 'مش دي، دي ' + TYPE[e.a][1] + '. ') + e.ar];
    return html`<figure className="fig"><div className="fig-stage"><div className="lak" dir="ltr">
      <${Chips} items=${WHICH.map((_, i) => p[i] == null ? String(i + 1) : i + 1 + (p[i] === WHICH[i].a ? ' ✓' : ' ✗'))} on=${k} pick=${setK} label="Choose an equation" />
      <${Q} s=${e.q} /><div className="lav3-lad">${RUNG.map((r, i) => html`<button key=${i} aria-pressed=${String(my === i)} className=${!done ? '' : i === e.a ? 'lav3-yes' : i < e.a ? 'lav3-nop' : 'lav3-off'} onClick=${() => !done && setP(Object.assign({}, p, { [k]: i }))}><i>${!done ? i + 1 : i === e.a ? '✓' : i < e.a ? '✗' : ''}</i>${T(r + (done && i === e.a ? ` <b>${TYPE[i][0]}</b>` : ''))}</button>`)}</div>
    </div></div><${Cap} en=${cap[0]} ar=${cap[1]} showAr=${ar} /></figure>`; };

  /* 2. the test: every letter crosses to the other side */
  const TEST = [
    { n: 'exam', q: "<math><mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>2</mn><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup><mi>x</mi><mo>−</mo><mn>3</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mi>d</mi><mi>x</mi><mo>+</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>2</mn><mi>y</mi><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><mn>7</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mi>d</mi><mi>y</mi><mo>=</mo><mn>0</mn></mrow></math>", M: "<math><mrow><mn>2</mn><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup><mi>x</mi><mo>−</mo><mn>3</mn></mrow></math>", N: "<math><mrow><mn>2</mn><mi>y</mi><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><mn>7</mn></mrow></math>", My: "<math><mrow><mn>4</mn><mi>y</mi><mi>x</mi></mrow></math>", Nx: "<math><mrow><mn>4</mn><mi>y</mi><mi>x</mi></mrow></math>", ok: true },
    { n: 'midterm (a)', q: "<span class=\"mw\"><math><mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><mi>x</mi><mi>y</mi><mo>+</mo><mi>y</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mi>d</mi><mi>x</mi><mo>+</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><mn>3</mn><mi>x</mi><mi>y</mi><mo>+</mo><mn>2</mn><mi>x</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mi>d</mi><mi>y</mi></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>0</mn></mrow></math></span>", M: "<math><mrow><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><mi>x</mi><mi>y</mi><mo>+</mo><mi>y</mi></mrow></math>", N: "<math><mrow><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><mn>3</mn><mi>x</mi><mi>y</mi><mo>+</mo><mn>2</mn><mi>x</mi></mrow></math>", My: "<math><mrow><mn>2</mn><mi>y</mi><mo>+</mo><mi>x</mi><mo>+</mo><mn>1</mn></mrow></math>", Nx: "<math><mrow><mn>2</mn><mi>x</mi><mo>+</mo><mn>3</mn><mi>y</mi><mo>+</mo><mn>2</mn></mrow></math>", ok: false },
    { n: 'midterm (b)', q: "<span class=\"mw\"><math><mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msup><mi>cos</mi><mn>2</mn></msup><mo>⁡</mo><mspace width=\"0.1667em\"></mspace><mi>x</mi><mrow><mspace width=\"0.1667em\"></mspace><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>x</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mi>d</mi><mi>y</mi></mrow></math> <math><mrow><mrow></mrow><mo>+</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>y</mi><mspace width=\"0.1667em\"></mspace><msup><mi>cos</mi><mn>3</mn></msup><mo>⁡</mo><mspace width=\"0.1667em\"></mspace><mi>x</mi><mo>−</mo><mn>1</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mi>d</mi><mi>x</mi></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>0</mn></mrow></math></span>", M: "<math><mrow><mi>y</mi><mspace width=\"0.1667em\"></mspace><msup><mi>cos</mi><mn>3</mn></msup><mo>⁡</mo><mspace width=\"0.1667em\"></mspace><mi>x</mi><mo>−</mo><mn>1</mn></mrow></math>", N: "<math><mrow><msup><mi>cos</mi><mn>2</mn></msup><mo>⁡</mo><mspace width=\"0.1667em\"></mspace><mi>x</mi><mrow><mspace width=\"0.1667em\"></mspace><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>x</mi></mrow></math>", My: "<math><mrow><msup><mi>cos</mi><mn>3</mn></msup><mo>⁡</mo><mspace width=\"0.1667em\"></mspace><mi>x</mi></mrow></math>", Nx: "<math><mrow><msup><mi>cos</mi><mn>3</mn></msup><mo>⁡</mo><mspace width=\"0.1667em\"></mspace><mi>x</mi></mrow></math>" + ' ' + "<math><mrow><mrow></mrow><mo>−</mo><mn>2</mn><mrow><mspace width=\"0.1667em\"></mspace><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>x</mi><mspace width=\"0.1667em\"></mspace><msup><mi>sin</mi><mn>2</mn></msup><mo>⁡</mo><mspace width=\"0.1667em\"></mspace><mi>x</mi></mrow></math>", ok: false, sw: true }
  ];
  const Exact = ({ ar }) => { const [k, setK] = useState(0), e = TEST[k];
    const steps = [
      { en: e.sw ? 'Careful: here dy is written <b>first</b>.' : 'An equation written as M dx + N dy = 0.', ar: e.sw ? 'خد بالك: هنا الـ dy مكتوبة <b>الأول</b>.' : 'معادلة مكتوبة على شكل <bdi dir="ltr">M dx + N dy = 0</bdi>.' },
      { en: '<b>M</b> is what multiplies dx, <b>N</b> is what multiplies dy' + (e.sw ? ', whichever comes first.' : '.'), ar: 'الـ <b>M</b> هي المضروبة في dx، والـ <b>N</b> هي المضروبة في dy' + (e.sw ? '، مهما كان الترتيب.' : '.') },
      { en: 'The letters <b>cross over</b>: M goes with dx but is differentiated by <b>y</b>.', ar: 'الحروف <b>بتبدّل</b>: الـ M مع dx بس بنشتقها بالنسبة لـ <b>y</b>.' },
      { en: 'For the derivative of M by y, x is a constant.', ar: 'وإحنا بنشتق M بالنسبة لـ y، الـ x ثابت.' },
      { en: 'For the derivative of N by x, y is a constant.', ar: 'وإحنا بنشتق N بالنسبة لـ x، الـ y ثابت.' },
      e.ok ? { en: 'Equal, so the DE is <b>exact</b>: some f has f<sub>x</sub> = M and f<sub>y</sub> = N.', ar: 'متساويين، يبقى الـ DE <b>exact</b>: فيه f مشتقتيها هما M و N.' } : { en: 'Different, so it is <b>not exact</b>. The midterm asked only for this check.', ar: 'مختلفين، يبقى <b>مش exact</b>. والميدتيرم طلب التأكد ده بس.' }];
    return html`<${Steps} key=${k} ar=${ar} steps=${steps} top=${html`<${Chips} items=${TEST.map(x => x.n)} on=${k} pick=${setK} label="Choose an equation" />`} draw=${(s, i) => html`<div>
      <${Q} s=${e.q} /><div className="lav3-two"><${Card} h="M, with dx" s=${e.M} c=${i === 1 || i === 3 ? 'k' : ''} hid=${i < 1} /><${Card} h="N, with dy" s=${e.N} c=${i === 1 || i === 4 ? 'k' : ''} hid=${i < 1} /></div>
      <svg className="lav3-x" viewBox="0 0 300 44" preserveAspectRatio="none" aria-hidden="true">${i >= 2 && html`<path d="M225 2C215 26 95 14 78 40" stroke="var(--pen)" /><path d="M75 2C85 26 205 14 222 40" stroke="var(--lak)" />`}</svg>
      <div className="lav3-two"><${Card} h="M differentiated by y" s=${i >= 3 ? e.My : "<math><mfrac><mrow><mi>∂</mi><mi>M</mi></mrow><mrow><mi>∂</mi><mi>y</mi></mrow></mfrac></math>"} c=${i === 3 ? 'k' : i > 4 ? e.ok ? 'g' : 'r' : ''} hid=${i < 2} /><${Card} h="N differentiated by x" s=${i >= 4 ? e.Nx : "<math><mfrac><mrow><mi>∂</mi><mi>N</mi></mrow><mrow><mi>∂</mi><mi>x</mi></mrow></mfrac></math>"} c=${i === 4 ? 'k' : i > 4 ? e.ok ? 'g' : 'r' : ''} hid=${i < 2} /></div>
      <p className=${'lav3-vd lav3-' + (e.ok ? 'g' : 'r')}>${i >= 5 ? e.ok ? 'equal: exact ✓' : 'not equal: not exact ✗' : ''}</p></div>`} />`; };

  /* 3. f built from pieces: start with M, start with N, or the section's union */
  const WAYS = ['start with M', 'start with N', 'union ∪'];
  const Tile = ({ s, c }) => html`<span className=${'lav3-ti' + (c ? ' lav3-' + c : '')}>${T(s)}</span>`;
  const plus = html`<${Op}>+</${Op}>`;
  const BUILD = [
    [{ en: 'Exact, so f exists. Integrate <b>M</b> with respect to x, term by term.', ar: 'المعادلة exact يبقى f موجودة. كامل <b>M</b> بالنسبة لـ x حد حد.', l: "<math><mrow><mi>f</mi><mo>=</mo><mo movablelimits=\"false\">∫</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>2</mn><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup><mi>x</mi><mo>−</mo><mn>3</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mi>d</mi><mi>x</mi></mrow></math>", t: [] },
     { en: '∫2y²x dx = y²x²: y is a constant.', ar: 'الحد الأول: الـ y ثابت، فالناتج <bdi dir="ltr">y²x²</bdi>.', l: "<math><mrow><mo movablelimits=\"false\">∫</mo><mn>2</mn><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup><mi>x</mi><mspace width=\"0.1667em\"></mspace><mi>d</mi><mi>x</mi></mrow></math>", t: [["<math><mrow><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup></mrow></math>"]] },
     { en: '∫−3 dx = −3x.', ar: 'الحد التاني بيدي <bdi dir="ltr">−3x</bdi>.', l: "<math><mrow><mo movablelimits=\"false\">∫</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>3</mn><mspace width=\"0.1667em\"></mspace><mi>d</mi><mi>x</mi></mrow></math>", t: [["<math><mrow><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup></mrow></math>"], ["<math><mrow><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>3</mn><mi>x</mi></mrow></math>"]] },
     { en: 'The "constant" may hide a function of <b>y</b>: leave a hole, h(y).', ar: 'ثابت التكامل ممكن يكون جواه <b>y</b>: سيب خانة فاضية اسمها <bdi dir="ltr">h(y)</bdi>.', l: "<math><mrow><mi>f</mi><mo>=</mo><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>−</mo><mn>3</mn><mi>x</mi><mo>+</mo><mi>h</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>y</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>", t: [["<math><mrow><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup></mrow></math>"], ["<math><mrow><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>3</mn><mi>x</mi></mrow></math>"], ["<math><mrow><mi>h</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>y</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>", 'o']] },
     { en: 'Differentiate f by y and compare with N. Only the 7 is new.', ar: 'اشتق f بالنسبة لـ y وقارن بـ N. الجديد هو الـ 7 بس.', l: "<math><mrow><mn>2</mn><mi>y</mi><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><msup><mi>h</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime\">′</mo></msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>y</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mn>2</mn><mi>y</mi><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><mn>7</mn></mrow></math>", t: [["<math><mrow><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup></mrow></math>"], ["<math><mrow><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>3</mn><mi>x</mi></mrow></math>"], ["<math><mrow><msup><mi>h</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime\">′</mo></msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>y</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mn>7</mn></mrow></math>", 'o']] },
     { en: 'So h(y) = 7y. The hole is filled: write <b>f = c</b>.', ar: 'يبقى <bdi dir="ltr">h(y) = 7y</bdi>. الخانة اتملت: اكتب <b><bdi dir="ltr">f = c</bdi></b>.', l: "<math><mrow><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>−</mo><mn>3</mn><mi>x</mi><mo>+</mo><mn>7</mn><mi>y</mi><mo>=</mo><mi>c</mi></mrow></math>", t: [["<math><mrow><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup></mrow></math>"], ["<math><mrow><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>3</mn><mi>x</mi></mrow></math>"], ["<math><mrow><mn>7</mn><mi>y</mi></mrow></math>", 'g']] }],
    [{ en: 'The other way: integrate <b>N</b> with respect to y.', ar: 'الطريقة التانية: كامل <b>N</b> بالنسبة لـ y.', l: "<math><mrow><mi>f</mi><mo>=</mo><mo movablelimits=\"false\">∫</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>2</mn><mi>y</mi><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><mn>7</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mi>d</mi><mi>y</mi></mrow></math>", t: [] },
     { en: '∫2yx² dy = y²x² and ∫7 dy = 7y.', ar: 'الحدين بيدوا <bdi dir="ltr">y²x²</bdi> و <bdi dir="ltr">7y</bdi>.', l: "<math><mrow><mi>f</mi><mo>=</mo><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><mn>7</mn><mi>y</mi><mo>+</mo><mi>…</mi></mrow></math>", t: [["<math><mrow><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup></mrow></math>"], ["<math><mrow><mn>7</mn><mi>y</mi></mrow></math>"]] },
     { en: 'Now the hole is a function of <b>x</b>: g(x).', ar: 'الخانة الفاضية هنا دالة في <b>x</b> واسمها <bdi dir="ltr">g(x)</bdi>.', l: "<math><mrow><mi>f</mi><mo>=</mo><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><mn>7</mn><mi>y</mi><mo>+</mo><mi>g</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>x</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>", t: [["<math><mrow><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup></mrow></math>"], ["<math><mrow><mn>7</mn><mi>y</mi></mrow></math>"], ["<math><mrow><mi>g</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>x</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>", 'o']] },
     { en: 'Differentiate by x and compare with M: g ′(x) = −3.', ar: 'اشتق بالنسبة لـ x وقارن بـ M: المشتقة <bdi dir="ltr">g ′(x) = −3</bdi>.', l: "<math><mrow><mn>2</mn><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup><mi>x</mi><mo>+</mo><msup><mi>g</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-sml-pad\">′</mo></msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>x</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mn>2</mn><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup><mi>x</mi><mo>−</mo><mn>3</mn></mrow></math>", t: [["<math><mrow><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup></mrow></math>"], ["<math><mrow><mn>7</mn><mi>y</mi></mrow></math>"], ["<math><mrow><msup><mi>g</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-sml-pad\">′</mo></msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>x</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>3</mn></mrow></math>", 'o']] },
     { en: 'g(x) = −3x: the same solution as before.', ar: 'الـ <bdi dir="ltr">g(x) = −3x</bdi>: نفس الحل بالظبط.', l: "<math><mrow><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>−</mo><mn>3</mn><mi>x</mi><mo>+</mo><mn>7</mn><mi>y</mi><mo>=</mo><mi>c</mi></mrow></math>", t: [["<math><mrow><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup></mrow></math>"], ["<math><mrow><mn>7</mn><mi>y</mi></mrow></math>"], ["<math><mrow><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>3</mn><mi>x</mi></mrow></math>", 'g']] }],
    [{ en: 'The section\'s short way: do both integrals.', ar: 'اختصار السكشن: اعمل التكاملين.', l: "<math><mrow><msub><mi>u</mi><mn>1</mn></msub><mo>∪</mo><msub><mi>u</mi><mn>2</mn></msub><mo>=</mo><mi>c</mi></mrow></math>", t: [] },
     { en: 'u₁ = ∫M dx gives two terms.', ar: 'تكامل M بيدي حدين.', l: "<math><mrow><msub><mi>u</mi><mn>1</mn></msub><mo>=</mo><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>−</mo><mn>3</mn><mi>x</mi></mrow></math>", t: [["<math><mrow><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup></mrow></math>"], ["<math><mrow><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>3</mn><mi>x</mi></mrow></math>"]] },
     { en: 'u₂ = ∫N dy gives two terms. x²y² is there <b>again</b>.', ar: 'تكامل N بيدي حدين، والـ <bdi dir="ltr">x²y²</bdi> طلع <b>تاني</b>.', l: "<math><mrow><msub><mi>u</mi><mn>2</mn></msub><mo>=</mo><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><mn>7</mn><mi>y</mi></mrow></math>", t: [["<math><mrow><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup></mrow></math>"], ["<math><mrow><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>3</mn><mi>x</mi></mrow></math>"], ["<math><mrow><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup></mrow></math>", 'o'], ["<math><mrow><mn>7</mn><mi>y</mi></mrow></math>"]] },
     { en: 'A repeated term is written <b>once</b>.', ar: 'الحد المتكرر بيتكتب <b>مرة واحدة</b>.', l: "<math><mrow><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>−</mo><mn>3</mn><mi>x</mi><mo>+</mo><mn>7</mn><mi>y</mi><mo>=</mo><mi>c</mi></mrow></math>", t: [["<math><mrow><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup></mrow></math>"], ["<math><mrow><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>3</mn><mi>x</mi></mrow></math>"], ["<math><mrow><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup></mrow></math>", 'y'], ["<math><mrow><mn>7</mn><mi>y</mi></mrow></math>", 'g']] }]
  ];
  const Build = ({ ar }) => { const [k, setK] = useState(0);
    return html`<${Steps} key=${k} ar=${ar} steps=${BUILD[k]} top=${html`<${Chips} items=${WAYS} on=${k} pick=${setK} label="Choose a way" />`} draw=${s => html`<div>
      <${Q} s=${"<math><mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>2</mn><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup><mi>x</mi><mo>−</mo><mn>3</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mi>d</mi><mi>x</mi><mo>+</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>2</mn><mi>y</mi><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><mn>7</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mi>d</mi><mi>y</mi><mo>=</mo><mn>0</mn></mrow></math>"} />
      <div className="lav3-cd lav3-k"><small>now</small>${T(s.l)}</div>
      <div className="lav3-tl"><${Op}>f =</${Op}>${s.t.length ? s.t.map((x, j) => html`<${React.Fragment} key=${j}>${j > 0 && plus}<${Tile} s=${x[0]} c=${x[1]} /></${React.Fragment}>`) : html`<${Op}>?</${Op}>`}</div></div>`} />`; };

  /* 4. f = c is a family of curves; one condition picks one of them (book example, x > 0) */
  const Family = ({ ar }) => { const [c, setC] = useState(20), hit = c === 44;
    const f = s => x => { const v = (c - x ** 3) / (x * x); return v < 0 ? NaN : s * Math.sqrt(v); }, end = Math.cbrt(c), y2 = c >= 8 ? -Math.sqrt((c - 8) / 4) : NaN;
    return html`<figure className="fig"><div className="fig-stage"><div className="lak" dir="ltr">
      <${Q} s=${"<math><mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>3</mn><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><mn>2</mn><mi>x</mi><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mi>d</mi><mi>x</mi><mo>+</mo><mn>2</mn><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mi>y</mi><mspace width=\"0.1667em\"></mspace><mi>d</mi><mi>y</mi><mo>=</mo><mn>0</mn></mrow></math>"} />
      <${Plot} x=${[0, 5]} y=${[-8, 8]} h=${190} xt=${[1, 2, 3, 4]} yt=${[-6, -3, 3, 6]} label="The curves x cubed plus x squared y squared equals C, and the point (2, -3)" draw=${g => html`<g>${g.curve(f(1), { a: .3, b: end - 1e-6, c: 'y' })}${g.curve(f(-1), { a: .3, b: end - 1e-6, c: hit ? 'g' : 'k' })}${g.dot(2, -3, { c: 'r' })}${g.text(2, -3, '(2, −3)', { c: 'r', dx: 9, dy: 16 })}</g>`} />
      <${Slide} label="C, in x³ + x²y² = C" val=${c} min=${12} max=${80} step=${2} v=${c} set=${setC} />
      <p className=${'lav3-vd lav3-' + (hit ? 'g' : 'r')}>${hit ? '8 + 4 · 9 = 44: through the point ✓' : `at x = 2 the lower curve has y = ${y2.toFixed(2).replace('-', '−')}`}</p></div></div>
      <${Cap} en=${hit ? 'C = 44 is the only curve through (2, −3). There y is negative, so we keep the lower half: y = −√(44 − x³) / x.' : 'Every C gives another solution curve. Slide until the curve passes through y(2) = −3.'} ar=${hit ? 'القيمة 44 بس هي اللي بتعدي على النقطة. والـ y هناك سالبة فبناخد النص التحتاني: <bdi dir="ltr">y = −√(44 − x³) / x</bdi>.' : 'كل قيمة لـ C بتدي منحنى حل تاني. حرّك لحد ما المنحنى يعدي على <bdi dir="ltr">y(2) = −3</bdi>.'} showAr=${ar} /></figure>`; };

  /* 5. the integrating factor: two cases, three equations */
  const FACT = [
    { n: 'μ = y', q: "<span class=\"mw\"><math><mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><mi>x</mi><mi>y</mi><mo>+</mo><mi>y</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mi>d</mi><mi>x</mi><mo>+</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><mn>3</mn><mi>x</mi><mi>y</mi><mo>+</mo><mn>2</mn><mi>x</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mi>d</mi><mi>y</mi></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>0</mn></mrow></math></span>", r: [
      ['test', "<math><mrow><mn>2</mn><mi>y</mi><mo>+</mo><mi>x</mi><mo>+</mo><mn>1</mn><mo>≠</mo><mn>2</mn><mi>x</mi><mo>+</mo><mn>3</mn><mi>y</mi><mo>+</mo><mn>2</mn></mrow></math>", 'Not exact: the derivatives of M and N differ.', 'مش exact: مشتقة M ومشتقة N مختلفين.'],
      ['difference', "<math><mrow><msub><mi>M</mi><mi>y</mi></msub><mo>−</mo><msub><mi>N</mi><mi>x</mi></msub><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>x</mi><mo>+</mo><mi>y</mi><mo>+</mo><mn>1</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>", 'Always M<sub>y</sub> − N<sub>x</sub>, in this order.', 'الفرق دايمًا <bdi dir="ltr">M<sub>y</sub> − N<sub>x</sub></bdi> بالترتيب ده.'],
      ['÷ M', "<math><mrow><mfrac><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>x</mi><mo>+</mo><mi>y</mi><mo>+</mo><mn>1</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow><mrow><mi>y</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>y</mi><mo>+</mo><mi>x</mi><mo>+</mo><mn>1</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></mfrac><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mfrac><mn>1</mn><mi>y</mi></mfrac></mrow></math>", 'Dividing by N does not leave one letter. Dividing by <b>M</b> leaves y only: case (II).', 'القسمة على N مش بتسيب حرف واحد. القسمة على <b>M</b> سابت y بس: الحالة (II).'],
      ['μ', "<math><mrow><mi>μ</mi><mo>=</mo><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mo movablelimits=\"false\">∫</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mfrac><mn scriptlevel=\"2\" style=\"math-depth:2;\">1</mn><mi scriptlevel=\"2\" style=\"math-depth:2;\">y</mi></mfrac><mi>d</mi><mi>y</mi></mrow></msup><mo>=</mo><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mrow><mi>ln</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>y</mi></mrow></msup><mo>=</mo><mi>y</mi></mrow></math>", 'Case (II) has a <b>minus</b> in the exponent. Here it meets another minus.', 'الحالة (II) فيها <b>سالب</b> في الأس، وهنا قابل سالب تاني.'],
      ['times y', "<math><mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msup><mi>y</mi><mn class=\"tml-sml-pad\">3</mn></msup><mo>+</mo><mi>x</mi><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mi>d</mi><mi>x</mi><mo>+</mo><mrow></mrow></mrow></math>" + "<math><mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mi>y</mi><mo>+</mo><mn>3</mn><mi>x</mi><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><mn>2</mn><mi>x</mi><mi>y</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mi>d</mi><mi>y</mi><mo>=</mo><mn>0</mn></mrow></math>", 'Multiply the <b>whole</b> equation by y.', 'اضرب المعادلة <b>كلها</b> في y.'],
      ['test again', "<math><mrow><mn>3</mn><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><mn>2</mn><mi>x</mi><mi>y</mi><mo>+</mo><mn>2</mn><mi>y</mi><mo>=</mo><msub><mi>N</mi><mi>x</mi></msub></mrow></math>", 'Now the two derivatives are equal: <b>exact</b>.', 'دلوقتي المشتقتين متساويين: <b>exact</b>.'],
      ['solution', "<math><mrow><mi>x</mi><msup><mi>y</mi><mn class=\"tml-sml-pad\">3</mn></msup><mo>+</mo><mstyle displaystyle=\"false\" scriptlevel=\"0\"><mfrac><mn>1</mn><mn>2</mn></mfrac></mstyle><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><mi>x</mi><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>=</mo><mi>c</mi></mrow></math>", 'Solve it as any exact DE.', 'حلها زي أي معادلة exact.']] },
    { n: 'μ = x', q: "<math><mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>3</mn><mi>x</mi><mo>+</mo><mn>2</mn><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mi>d</mi><mi>x</mi><mo>+</mo><mn>2</mn><mi>y</mi><mi>x</mi><mspace width=\"0.1667em\"></mspace><mi>d</mi><mi>y</mi><mo>=</mo><mn>0</mn></mrow></math>", r: [
      ['test', "<math><mrow><mn>4</mn><mi>y</mi><mo>≠</mo><mn>2</mn><mi>y</mi></mrow></math>", 'Sheet 3. Not exact.', 'من شيت 3. مش exact.'],
      ['difference', "<math><mrow><msub><mi>M</mi><mi>y</mi></msub><mo>−</mo><msub><mi>N</mi><mi>x</mi></msub><mo>=</mo><mn>4</mn><mi>y</mi><mo>−</mo><mn>2</mn><mi>y</mi><mo>=</mo><mn>2</mn><mi>y</mi></mrow></math>", 'M<sub>y</sub> minus N<sub>x</sub>.', 'اطرح N<sub>x</sub> من M<sub>y</sub>.'],
      ['÷ N', "<math><mrow><mfrac><mrow><mn>2</mn><mi>y</mi></mrow><mrow><mn>2</mn><mi>x</mi><mi>y</mi></mrow></mfrac><mo>=</mo><mfrac><mn>1</mn><mi>x</mi></mfrac></mrow></math>", 'Divide by <b>N</b>: x only is left. Case (I).', 'اقسم على <b>N</b>: فضلت x بس. الحالة (I).'],
      ['μ', "<math><mrow><mi>μ</mi><mo>=</mo><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mo movablelimits=\"false\" lspace=\"0em\" rspace=\"0em\">∫</mo><mfrac><mn scriptlevel=\"2\" style=\"math-depth:2;\">1</mn><mi scriptlevel=\"2\" style=\"math-depth:2;\">x</mi></mfrac><mi>d</mi><mi>x</mi></mrow></msup><mo>=</mo><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mrow><mi>ln</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>x</mi></mrow></msup><mo>=</mo><mi>x</mi></mrow></math>", 'Case (I): no minus.', 'الحالة (I): من غير سالب.'],
      ['times x', "<math><mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>3</mn><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><mn>2</mn><mi>x</mi><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mi>d</mi><mi>x</mi><mo>+</mo><mn>2</mn><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mi>y</mi><mspace width=\"0.1667em\"></mspace><mi>d</mi><mi>y</mi><mo>=</mo><mn>0</mn></mrow></math>", 'Every term is multiplied by x.', 'كل حد اتضرب في x.'],
      ['test again', "<math><mrow><mn>4</mn><mi>x</mi><mi>y</mi><mo>=</mo><mn>4</mn><mi>x</mi><mi>y</mi></mrow></math>", 'Exact now.', 'بقت exact.'],
      ['solution', "<math><mrow><msup><mi>x</mi><mn class=\"tml-sml-pad\">3</mn></msup><mo>+</mo><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>=</mo><mi>C</mi></mrow></math>", 'The same family as in the book\'s example.', 'نفس عيلة المنحنيات بتاعة مثال الكتاب.']] },
    { n: 'μ = sec²x', q: "<span class=\"mw\"><math><mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msup><mi>cos</mi><mn>2</mn></msup><mo>⁡</mo><mspace width=\"0.1667em\"></mspace><mi>x</mi><mrow><mspace width=\"0.1667em\"></mspace><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>x</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mi>d</mi><mi>y</mi></mrow></math> <math><mrow><mrow></mrow><mo>+</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>y</mi><mspace width=\"0.1667em\"></mspace><msup><mi>cos</mi><mn>3</mn></msup><mo>⁡</mo><mspace width=\"0.1667em\"></mspace><mi>x</mi><mo>−</mo><mn>1</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mi>d</mi><mi>x</mi></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>0</mn></mrow></math></span>", r: [
      ['test', "<math><mrow><msup><mi>cos</mi><mn>3</mn></msup><mo>⁡</mo><mspace width=\"0.1667em\"></mspace><mi>x</mi><mo>≠</mo></mrow></math>" + ' ' + "<math><mrow><msup><mi>cos</mi><mn>3</mn></msup><mo>⁡</mo><mspace width=\"0.1667em\"></mspace><mi>x</mi><mo>−</mo><mn>2</mn><mrow><mspace width=\"0.1667em\"></mspace><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>x</mi><mspace width=\"0.1667em\"></mspace><msup><mi>sin</mi><mn>2</mn></msup><mo>⁡</mo><mspace width=\"0.1667em\"></mspace><mi>x</mi></mrow></math>", 'M is the part with dx, although it is written second.', 'الـ M هي اللي مع dx مع إنها مكتوبة تاني.'],
      ['difference', "<math><mrow><msub><mi>M</mi><mi>y</mi></msub><mo>−</mo><msub><mi>N</mi><mi>x</mi></msub><mo>=</mo><mn>2</mn><mrow><mspace width=\"0.1667em\"></mspace><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>x</mi><mspace width=\"0.1667em\"></mspace><msup><mi>sin</mi><mn>2</mn></msup><mo>⁡</mo><mspace width=\"0.1667em\"></mspace><mi>x</mi></mrow></math>", 'cos³x cancels.', 'الـ <bdi dir="ltr">cos³x</bdi> بتروح مع بعضها.'],
      ['÷ N', "<span class=\"mw\"><math><mfrac><mrow><mn>2</mn><mrow><mspace width=\"0.1667em\"></mspace><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>x</mi><mspace width=\"0.1667em\"></mspace><msup><mi>sin</mi><mn>2</mn></msup><mo>⁡</mo><mspace width=\"0.1667em\"></mspace><mi>x</mi></mrow><mrow><msup><mi>cos</mi><mn>2</mn></msup><mo>⁡</mo><mspace width=\"0.1667em\"></mspace><mi>x</mi><mrow><mspace width=\"0.1667em\"></mspace><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>x</mi></mrow></mfrac></math> <math><mrow><mrow></mrow><mo>=</mo><mfrac><mrow><mn>2</mn><mrow><mspace width=\"0.1667em\"></mspace><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>x</mi></mrow><mrow><mrow><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>x</mi></mrow></mfrac></mrow></math></span>", 'Divide by <b>N</b>: x only. Case (I).', 'اقسم على <b>N</b>: فضلت x بس. الحالة (I).'],
      ['μ', "<math><mrow><mi>μ</mi><mo>=</mo><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>2</mn><mrow><mspace width=\"0.1667em\"></mspace><mi>ln</mi><mo>⁡</mo></mrow><mi>|</mi><mrow><mspace width=\"0.1667em\"></mspace><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>x</mi><mi>|</mi></mrow></msup><mo>=</mo><msup><mi>sec</mi><mn>2</mn></msup><mo>⁡</mo><mspace width=\"0.1667em\"></mspace><mi>x</mi></mrow></math>", 'A number in front of ln becomes a <b>power</b>.', 'الرقم اللي قدام ln بيبقى <b>أس</b>.'],
      ['times sec²x', "<math><mrow><mrow><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>x</mi><mspace width=\"0.1667em\"></mspace><mi>d</mi><mi>y</mi><mo>+</mo><mrow></mrow></mrow></math>" + ' ' + "<math><mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>y</mi><mrow><mspace width=\"0.1667em\"></mspace><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>x</mi><mo>−</mo><msup><mi>sec</mi><mn>2</mn></msup><mo>⁡</mo><mspace width=\"0.1667em\"></mspace><mi>x</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mi>d</mi><mi>x</mi><mo>=</mo><mn>0</mn></mrow></math>", 'cos²x · sec²x = 1.', 'لأن <bdi dir="ltr">cos²x · sec²x = 1</bdi>.'],
      ['test again', "<math><mrow><mrow><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>x</mi><mo>=</mo><mrow><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>x</mi></mrow></math>", 'Exact now.', 'بقت exact.'],
      ['solution', "<math><mrow><mi>y</mi><mrow><mspace width=\"0.1667em\"></mspace><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>x</mi><mo>−</mo><mrow><mi>tan</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>x</mi><mo>=</mo><mi>c</mi></mrow></math>", 'Easier if you integrate N by y first.', 'أسهل لو كاملت N بالنسبة لـ y الأول.']] }
  ];
  const Factor = ({ ar }) => { const [k, setK] = useState(0), e = FACT[k];
    return html`<${Steps} key=${k} ar=${ar} steps=${e.r.map(r => ({ en: r[2], ar: r[3] }))} top=${html`<${Chips} items=${FACT.map(x => x.n)} on=${k} pick=${setK} label="Choose an equation" />`} draw=${(s, i) => html`<div><${Q} s=${e.q} /><${Rows} rows=${e.r} n=${i + 1} keep=${3} /></div>`} />`; };

  /* 6. a linear equation in five steps */
  const LIN = [
    { n: 'lecture', q: "<math><mrow><mrow><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>x</mi><mfrac><mrow><mi>d</mi><mi>y</mi></mrow><mrow><mi>d</mi><mi>x</mi></mrow></mfrac><mo>+</mo><mi>y</mi><mrow><mspace width=\"0.1667em\"></mspace><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>x</mi><mo>=</mo><mn>1</mn></mrow></math>", r: [
      ['1. divide', "<math><mrow><mfrac><mrow><mi>d</mi><mi>y</mi></mrow><mrow><mi>d</mi><mi>x</mi></mrow></mfrac><mo>+</mo><mfrac><mrow><mrow><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>x</mi></mrow><mrow><mrow><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>x</mi></mrow></mfrac><mi>y</mi><mo>=</mo><mfrac><mn>1</mn><mrow><mrow><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>x</mi></mrow></mfrac></mrow></math>", 'The coefficient of y ′ must be <b>1</b>: divide by cos x.', 'معامل المشتقة لازم يبقى <b>1</b>: اقسم على <bdi dir="ltr">cos x</bdi>.'],
      ['2. p and q', "<math><mrow><mi>p</mi><mo>=</mo><mfrac><mrow><mrow><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>x</mi></mrow><mrow><mrow><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>x</mi></mrow></mfrac></mrow></math>" + ',&nbsp; ' + "<math><mrow><mi>q</mi><mo>=</mo><mfrac><mn>1</mn><mrow><mrow><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>x</mi></mrow></mfrac></mrow></math>", 'Now read p and q, with their signs.', 'دلوقتي اقرا p و q بإشاراتهم.'],
      ['3. μ', "<math><mrow><mi>μ</mi><mo>=</mo><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mrow><mi>ln</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mrow><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>x</mi></mrow></msup><mo>=</mo><mrow><mi>sec</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>x</mi></mrow></math>", 'μ is e to the integral of p. No constant is needed here.', 'الـ μ هي e أس تكامل p. ومش محتاج ثابت هنا.'],
      ['4. multiply', "<math><mrow><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>y</mi><mrow><mspace width=\"0.1667em\"></mspace><mi>sec</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>x</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime\">′</mo></msup><mo>=</mo><msup><mi>sec</mi><mn>2</mn></msup><mo>⁡</mo><mspace width=\"0.1667em\"></mspace><mi>x</mi></mrow></math>", 'After multiplying by μ, the left side is the derivative of <b>μy</b>.', 'بعد الضرب في μ، الشمال بقى مشتقة <b>μy</b>.'],
      ['5. integrate', "<math><mrow><mi>y</mi><mrow><mspace width=\"0.1667em\"></mspace><mi>sec</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>x</mi><mo>=</mo><mrow><mi>tan</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>x</mi><mo>+</mo><mi>c</mi></mrow></math>", 'Integrate the right side and add c <b>now</b>.', 'كامل اليمين وحط c <b>دلوقتي</b>.']] },
    { n: 'Sheet 2', q: "<math><mrow><mfrac><mrow><mi>d</mi><mi>y</mi></mrow><mrow><mi>d</mi><mi>x</mi></mrow></mfrac><mo>−</mo><mfrac><mrow><mn>3</mn><mi>y</mi></mrow><mi>x</mi></mfrac><mo>=</mo><mi>x</mi></mrow></math>", r: [
      ['1. divide', "<math><mrow><mfrac><mrow><mi>d</mi><mi>y</mi></mrow><mrow><mi>d</mi><mi>x</mi></mrow></mfrac><mo>−</mo><mfrac><mn>3</mn><mi>x</mi></mfrac><mi>y</mi><mo>=</mo><mi>x</mi></mrow></math>", 'The coefficient of y ′ is already 1.', 'معامل المشتقة 1 جاهز.'],
      ['2. p and q', "<math><mrow><mi>p</mi><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mfrac><mn>3</mn><mi>x</mi></mfrac></mrow></math>" + ',&nbsp; ' + "<math><mrow><mi>q</mi><mo>=</mo><mi>x</mi></mrow></math>", 'The <b>minus</b> belongs to p.', 'الـ <b>سالب</b> تبع p.'],
      ['3. μ', "<math><mrow><mi>μ</mi><mo>=</mo><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>3</mn><mrow><mspace width=\"0.1667em\"></mspace><mi>ln</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>x</mi></mrow></msup><mo>=</mo><msup><mi>x</mi><mrow class=\"tml-sml-pad\"><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>3</mn></mrow></msup></mrow></math>", 'Never −3x: the −3 becomes a power.', 'مش <bdi dir="ltr">−3x</bdi>: الـ <bdi dir="ltr">−3</bdi> بتبقى أس.'],
      ['4. multiply', "<math><mrow><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msup><mi>x</mi><mrow class=\"tml-sml-pad\"><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>3</mn></mrow></msup><mi>y</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime\">′</mo></msup><mo>=</mo><msup><mi>x</mi><mrow class=\"tml-sml-pad\"><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>3</mn></mrow></msup><mo>⋅</mo><mi>x</mi><mo>=</mo><msup><mi>x</mi><mrow class=\"tml-sml-pad\"><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>2</mn></mrow></msup></mrow></math>", 'Multiply q by μ too.', 'اضرب q في μ كمان.'],
      ['5. integrate', "<math><mrow><msup><mi>x</mi><mrow class=\"tml-sml-pad\"><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>3</mn></mrow></msup><mi>y</mi><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mfrac><mn>1</mn><mi>x</mi></mfrac><mo>+</mo><mi>C</mi></mrow></math>" + '<br/>' + "<math><mrow><mi>y</mi><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><mi>C</mi><msup><mi>x</mi><mn class=\"tml-sml-pad\">3</mn></msup></mrow></math>", 'Divide by μ: the constant becomes Cx³, not C.', 'اقسم على μ: الثابت بقى <bdi dir="ltr">Cx³</bdi> مش C لوحده.']] },
    { n: 'Sheet 3', q: "<math><mrow><mi>x</mi><mfrac><mrow><mi>d</mi><mi>y</mi></mrow><mrow><mi>d</mi><mi>x</mi></mrow></mfrac><mo>=</mo><mn>2</mn><mi>x</mi><msup><mi>e</mi><mi class=\"tml-sml-pad\">x</mi></msup><mo>−</mo><mi>y</mi><mo>+</mo><mn>6</mn><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup></mrow></math>", r: [
      ['1. divide', "<math><mrow><mfrac><mrow><mi>d</mi><mi>y</mi></mrow><mrow><mi>d</mi><mi>x</mi></mrow></mfrac><mo>+</mo><mfrac><mn>1</mn><mi>x</mi></mfrac><mi>y</mi><mo>=</mo><mn>2</mn><msup><mi>e</mi><mi class=\"tml-sml-pad\">x</mi></msup><mo>+</mo><mn>6</mn><mi>x</mi></mrow></math>", 'Take y to the left, then divide by x.', 'ودّي الـ y الشمال وبعدين اقسم على x.'],
      ['2. p and q', "<math><mrow><mi>p</mi><mo>=</mo><mfrac><mn>1</mn><mi>x</mi></mfrac></mrow></math>" + ',&nbsp; ' + "<math><mrow><mi>q</mi><mo>=</mo><mn>2</mn><msup><mi>e</mi><mi class=\"tml-sml-pad\">x</mi></msup><mo>+</mo><mn>6</mn><mi>x</mi></mrow></math>", 'Everything without y is q.', 'أي حاجة مفيهاش y تبقى q.'],
      ['3. μ', "<math><mrow><mi>μ</mi><mo>=</mo><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mrow><mi>ln</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>x</mi></mrow></msup><mo>=</mo><mi>x</mi></mrow></math>", 'e and ln cancel.', 'الـ e والـ ln بيلغوا بعض.'],
      ['4. multiply', "<math><mrow><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>x</mi><mi>y</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime\">′</mo></msup><mo>=</mo><mn>2</mn><mi>x</mi><msup><mi>e</mi><mi class=\"tml-sml-pad\">x</mi></msup><mo>+</mo><mn>6</mn><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup></mrow></math>", 'The left side is (μy) ′.', 'الشمال هو مشتقة μy.'],
      ['5. integrate', "<math><mrow><mi>x</mi><mi>y</mi><mo>=</mo><mn>2</mn><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>x</mi><mo>−</mo><mn>1</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><msup><mi>e</mi><mi class=\"tml-sml-pad\">x</mi></msup><mo>+</mo><mn>2</mn><msup><mi>x</mi><mn class=\"tml-sml-pad\">3</mn></msup><mo>+</mo><mi>C</mi></mrow></math>", '∫2xeˣdx is done by parts: 2xeˣ − 2eˣ.', 'التكامل الأول by parts: <bdi dir="ltr">2xeˣ − 2eˣ</bdi>.']] }
  ];
  const Linear = ({ ar }) => { const [k, setK] = useState(0), e = LIN[k];
    return html`<${Steps} key=${k} ar=${ar} steps=${e.r.map(r => ({ en: r[2], ar: r[3] }))} top=${html`<${Chips} items=${LIN.map(x => x.n)} on=${k} pick=${setK} label="Choose an equation" />`} draw=${(s, i) => html`<div><${Q} s=${e.q} /><${Rows} rows=${e.r} n=${i + 1} keep=${3} /></div>`} />`; };

  /* 7. Bernoulli: the power of y disappears */
  const BER = [
    { n: 'lecture, n = 1/2', q: "<math><mrow><mi>x</mi><mfrac><mrow><mi>d</mi><mi>y</mi></mrow><mrow><mi>d</mi><mi>x</mi></mrow></mfrac><mo>=</mo><mn>4</mn><mi>y</mi><mo>+</mo><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><msqrt><mi>y</mi></msqrt></mrow></math>", r: [
      ['arrange', "<math><mrow><mfrac><mrow><mi>d</mi><mi>y</mi></mrow><mrow><mi>d</mi><mi>x</mi></mrow></mfrac><mo>−</mo><mfrac><mn>4</mn><mi>x</mi></mfrac><mi>y</mi><mo>=</mo><mi>x</mi><mspace width=\"0.1667em\"></mspace><msup><mi>y</mi><mrow class=\"tml-sml-pad\"><mn>1</mn><mi>/</mi><mn>2</mn></mrow></msup></mrow></math>", 'Divide by x. Linear, except for the power of y on the right.', 'اقسم على x. كانت linear لولا أس الـ y على اليمين.'],
      ['read', "<math><mrow><mi>p</mi><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mfrac><mn>4</mn><mi>x</mi></mfrac></mrow></math>" + ',&nbsp; ' + "<math><mrow><mi>q</mi><mo>=</mo><mi>x</mi></mrow></math>" + ',&nbsp; ' + "<math><mrow><mi>n</mi><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac></mrow></math>", 'Read p, q and n.', 'اقرا p و q و n.'],
      ['u', "<math><mrow><mi>u</mi><mo>=</mo><msup><mi>y</mi><mrow class=\"tml-sml-pad\"><mn>1</mn><mo>−</mo><mi>n</mi></mrow></msup><mo>=</mo><msup><mi>y</mi><mrow class=\"tml-sml-pad\"><mn>1</mn><mi>/</mi><mn>2</mn></mrow></msup></mrow></math>", 'The substitution is y to the power 1 − n.', 'التعويض هو y أس <bdi dir="ltr">1 − n</bdi>.'],
      ['× (1 − n)', "<math><mrow><mfrac><mrow><mi>d</mi><mi>u</mi></mrow><mrow><mi>d</mi><mi>x</mi></mrow></mfrac><mo>−</mo><mfrac><mn>2</mn><mi>x</mi></mfrac><mi>u</mi><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mi>x</mi></mrow></math>", '<b>Both</b> p and q are multiplied by 1/2, and the power has gone: linear.', 'الـ p والـ q <b>الاتنين</b> اتضربوا في نص، والأس اختفى: linear.'],
      ['μ', "<math><mrow><mi>μ</mi><mo>=</mo><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>2</mn><mrow><mspace width=\"0.1667em\"></mspace><mi>ln</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>x</mi></mrow></msup><mo>=</mo><mfrac><mn>1</mn><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup></mfrac></mrow></math>", 'The five steps of a linear DE.', 'نفس خطوات الـ linear.'],
      ['solve u', "<math><mrow><mi>u</mi><mo>=</mo><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">(</mo><mstyle displaystyle=\"false\" scriptlevel=\"0\"><mfrac><mn>1</mn><mn>2</mn></mfrac></mstyle><mrow><mspace width=\"0.1667em\"></mspace><mi>ln</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>x</mi><mo>+</mo><mi>c</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">)</mo></mrow></mrow></math>", 'The slide stops here.', 'السلايد وقفت هنا.'],
      ['back to y', "<math><mrow><mi>y</mi><mo>=</mo><msup><mi>x</mi><mn class=\"tml-sml-pad\">4</mn></msup><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">(</mo><mstyle displaystyle=\"false\" scriptlevel=\"0\"><mfrac><mn>1</mn><mn>2</mn></mfrac></mstyle><mrow><mspace width=\"0.1667em\"></mspace><mi>ln</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>x</mi><mo>+</mo><mi>c</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">)</mo></mrow><mn>2</mn></msup></mrow></math>", 'u = √y, so square both sides.', 'الـ u هي جذر y، يبقى ربّع الطرفين.']] },
    { n: 'book, n = 3', q: "<math><mrow><msup><mi>y</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-sml-pad\">′</mo></msup><mo>+</mo><mi>x</mi><mi>y</mi><mo>=</mo><mi>x</mi><msup><mi>y</mi><mn class=\"tml-sml-pad\">3</mn></msup></mrow></math>", r: [
      ['arrange', "<math><mrow><msup><mi>y</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-sml-pad\">′</mo></msup><mo>+</mo><mi>x</mi><mi>y</mi><mo>=</mo><mi>x</mi><msup><mi>y</mi><mn class=\"tml-sml-pad\">3</mn></msup></mrow></math>", 'It already has the form.', 'الشكل جاهز.'],
      ['read', "<math><mrow><mi>p</mi><mo>=</mo><mi>x</mi></mrow></math>" + ',&nbsp; ' + "<math><mrow><mi>q</mi><mo>=</mo><mi>x</mi></mrow></math>" + ',&nbsp; ' + "<math><mrow><mi>n</mi><mo>=</mo><mn>3</mn></mrow></math>", 'Here 1 − n = −2.', 'هنا <bdi dir="ltr">1 − n = −2</bdi>.'],
      ['z', "<math><mrow><mi>z</mi><mo>=</mo><msup><mi>y</mi><mrow class=\"tml-sml-pad\"><mn>1</mn><mo>−</mo><mn>3</mn></mrow></msup><mo>=</mo><msup><mi>y</mi><mrow class=\"tml-sml-pad\"><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>2</mn></mrow></msup></mrow></math>", 'The book calls the new letter z.', 'الكتاب مسمي الحرف الجديد z.'],
      ['× (−2)', "<math><mrow><msup><mi>z</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-sml-pad\">′</mo></msup><mo>−</mo><mn>2</mn><mi>x</mi><mi>z</mi><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>2</mn><mi>x</mi></mrow></math>", 'Both p and q are multiplied by −2.', 'الـ p والـ q الاتنين اتضربوا في <bdi dir="ltr">−2</bdi>.'],
      ['μ', "<math><mrow><mi>μ</mi><mo>=</mo><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mo movablelimits=\"false\">∫</mo><mn>2</mn><mi>x</mi><mspace width=\"0.1667em\"></mspace><mi>d</mi><mi>x</mi></mrow></msup><mo>=</mo><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup></mrow></msup></mrow></math>", 'Linear again.', 'رجعنا للـ linear.'],
      ['solve z', "<math><mrow><mi>z</mi><mo>=</mo><mn>1</mn><mo>+</mo><mi>C</mi><msup><mi>e</mi><msup class=\"tml-sml-pad\"><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup></msup></mrow></math>", 'From e^(−x²) z = e^(−x²) + C.'.replace(/\^\(−x²\)/g, '<sup>−x²</sup>'), 'اقسم على μ والثابت بيتضرب في الأس الموجب.'],
      ['back to y', "<math><mrow><mi>y</mi><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">±</mo><mfrac><mn>1</mn><msqrt><mrow><mn>1</mn><mo>+</mo><mi>C</mi><msup><mi>e</mi><msup class=\"tml-sml-pad\"><mi>x</mi><mn scriptlevel=\"2\" class=\"tml-sml-pad\">2</mn></msup></msup></mrow></msqrt></mfrac></mrow></math>", 'z = 1/y². And y = 0 is one more solution.', 'لأن <bdi dir="ltr">z = 1/y²</bdi>. وكمان <bdi dir="ltr">y = 0</bdi> حل زيادة.']] }
  ];
  const Bern = ({ ar }) => { const [k, setK] = useState(0), e = BER[k];
    return html`<${Steps} key=${k} ar=${ar} steps=${e.r.map(r => ({ en: r[2], ar: r[3] }))} top=${html`<${Chips} items=${BER.map(x => x.n)} on=${k} pick=${setK} label="Choose an equation" />`} draw=${(s, i) => html`<div><${Q} s=${e.q} /><${Rows} rows=${e.r} n=${i + 1} keep=${3} /></div>`} />`; };

  Object.assign(window.FIGS, { 'la-which': Which, 'la-exact': Exact, 'la-buildf': Build, 'la-excurves': Family, 'la-intfactor': Factor, 'la-linode': Linear, 'la-bernoulli': Bern });
})();

/* ── part L4 ── */
// Linear Algebra visuals, Lecture 4 (mathematical induction): the counterexample hunt, the dominoes, the step from k to k + 1 line by line with a number test,
// the two staircases and the growing square, the sum whose first term moves, the polygon that gets one more vertex, and the find-the-broken-line game.
// Every value (sums, factors, diagonals) is computed here; the broken proofs of the game are ours.
(function () {
  const L = window.LAKIT; if (!L) return;
  const { useState } = React;
  const { html, Cap } = window.FIGKIT, { Chips, Slide, Cells, Steps } = L;
  const CSS = `
.lav4-ls{ display:grid; gap:5px; } .lav4-ls > div{ box-sizing:border-box; min-height:42px; display:flex; align-items:center; justify-content:center; flex-wrap:wrap; gap:2px 6px; padding:4px 6px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); font-size:1rem; line-height:1.35; transition:opacity .3s; } .lav4-ls > div.off{ opacity:0; } .lav4-ls > div.now{ border-color:var(--lak); box-shadow:0 0 0 1px var(--lak); }
.lav4-ls{ gap:4px; } .lav4-ls > div{ min-height:36px; padding:2px 6px; }
.lav4-svg{ display:block; width:100%; height:auto; max-width:440px !important; margin:0 auto; } .lav4-svg text{ fill:var(--ink); font:600 15px var(--body); } .lav4-svg text.g{ fill:var(--graphite); }
.lav4-dm{ transition:transform .5s ease-in; } @media (prefers-reduced-motion: reduce){ .lav4-dm{ transition:none; } }
.lav4-big{ text-align:center; font-size:1.15rem; line-height:1.5; margin:4px 0; }
.lav4-row{ display:grid; gap:4px; margin:6px 0; } .lav4-row > span{ min-width:0; box-sizing:border-box; min-height:36px; display:grid; place-items:center; border-radius:7px; border:1.5px solid var(--line); background:var(--paper); font-size:.92rem; } .lav4-row > span.e{ border-color:transparent; background:none; } .lav4-row > span.r{ border-color:var(--pen); background:color-mix(in srgb, var(--pen) 18%, var(--paper)); } .lav4-row > span.g{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 20%, var(--paper)); }
.lav4-lab{ font:700 .82rem/1.3 var(--body); color:var(--graphite); }
.lav4-gm{ display:grid; gap:6px; } .lav4-gm button{ min-height:44px; padding:4px 8px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); font:500 .98rem/1.35 var(--body); cursor:pointer; text-align:center; } .lav4-gm button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 14%, var(--paper)); } .lav4-gm button.no{ border-color:var(--pen); background:color-mix(in srgb, var(--pen) 14%, var(--paper)); }
`;
  if (!document.getElementById('lav4-css')) { const s = document.createElement('style'); s.id = 'lav4-css'; s.textContent = CSS; document.head.appendChild(s); }
  /* tiny maths writer for lines whose numbers are computed: {a/b} fraction, x^2 or x^[..] power, sin cos cosh sinh upright, other letters italic; the text is ours, never the user's */
  const mm = src => { let i = 0; const seq = end => { let o = ''; while (i < src.length && src[i] !== end) { const c = src[i]; let a, m;
        if (c === ' ') { i++; continue; }
        if (c === '{') { i++; const n = seq('/'); i++; const d = seq('}'); i++; a = `<mfrac><mrow>${n}</mrow><mrow>${d}</mrow></mfrac>`; }
        else if ((m = /^(sinh|cosh|sin|cos|or|and|even|odd)/.exec(src.slice(i)))) { i += m[0].length; a = `<mrow><mspace width=".12em"/><mi>${m[0]}</mi><mspace width=".12em"/></mrow>`; }
        else if (/[\d.]/.test(c)) { let s = ''; while (i < src.length && /[\d.]/.test(src[i])) s += src[i++]; a = `<mn>${s}</mn>`; }
        else if (/[a-zA-Zωπτ]/.test(c)) { i++; a = src[i] === '′' ? (i++, src[i] === '′' ? (i++, `<msup><mi>${c}</mi><mo>″</mo></msup>`) : `<msup><mi>${c}</mi><mo>′</mo></msup>`) : `<mi>${c}</mi>`; }
        else { i++; a = /[()[\]]/.test(c) ? `<mo stretchy="false">${c}</mo>` : c === '−' && /(^|[=(+·{/,[]\s*)$/.test(src.slice(0, i - 1)) ? '<mo form="prefix">−</mo>' : `<mo>${c === '<' ? '&lt;' : c === '>' ? '&gt;' : c}</mo>`; }
        while (src[i] === '^' || src[i] === '_') { const up = src[i] === '^'; i++; let e; if (src[i] === '[') { i++; e = seq(']'); i++; } else { const q = src[i++]; e = /\d/.test(q) ? `<mn>${q}</mn>` : `<mi>${q}</mi>`; } a = up ? `<msup><mrow>${a}</mrow><mrow>${e}</mrow></msup>` : `<msub><mrow>${a}</mrow><mrow>${e}</mrow></msub>`; }
        o += a; } return o; }; return `<math>${seq()}</math>`; };
  const T = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`, M = s => T(mm(s));
  /* a fraction for mm: −1/6 -> −{1/6}; co = as a coefficient (1 is not written); term = with its sign, for the second and later terms of a sum */
  const qf = q => { q = L.Q(q); const a = Math.abs(q.n), s = q.n < 0 ? '−' : ''; return s + (q.d === 1 ? a : `{${a}/${q.d}}`); };
  const co = q => { q = L.Q(q); return q.d === 1 && Math.abs(q.n) === 1 ? (q.n < 0 ? '−' : '') : qf(q); };
  const plus = s => s[0] === '−' ? ' − ' + s.slice(1) : ' + ' + s;
  /* lines of a worked solution: the lines up to step i are shown, the last one is marked */
  const Lines = ({ rows, i }) => html`<div className="lav4-ls">${rows.map((r, j) => html`<div key=${j} className=${j > i ? 'off' : j === i ? 'now' : ''}>${typeof r === 'string' ? M(r) : r}</div>`)}</div>`;
  const W = s => s.replace(/\$([^$]+)\$/g, (_, m) => mm(m)), bd = s => `<bdi dir="ltr">${s}</bdi>`, sum = (a, b, f) => { let S = 0; for (let i = a; i <= b; i++) S += f(i); return S; };
  const Fg = ({ ar, en, art, children }) => html`<figure className="fig"><div className="fig-stage"><div className="lak" dir="ltr">${children}</div></div><${Cap} en=${en} ar=${art} showAr=${ar} /></figure>`;

  /* ── section 2: four true cases, then a counterexample. The factor is found here ── */
  const PR = [2, 3, 5, 7, 11], factor = m => { for (let d = 2; d * d <= m; d++) if (m % d === 0) return d; return 0; };
  function Prime({ ar }) {
    const [i, setI] = useState(0), p = PR[i], m = 2 ** p - 1, d = factor(m);
    return html`<${Fg} ar=${ar} en=${d ? `<b>${m} = ${d} × ${m / d}</b>: not a prime. One counterexample, and the statement is false, no matter how many cases worked before.` : `${m} is a prime: case number ${i + 1} is true. ${i === 3 ? 'Four out of four. Convinced? Tap 11.' : 'That is still not a proof.'}`}
      art=${d ? `الرقم ${bd(`${m} = ${d} × ${m / d}`)} مش أولي. حالة واحدة فشلت (counterexample) يبقى الجملة غلط، مهما كان عدد الحالات اللي نجحت.` : `الرقم ${m} أولي: الحالة رقم ${i + 1} صح. ${i === 3 ? 'أربعة من أربعة. اقتنعت؟ دوس على 11.' : 'بس ده لسه مش إثبات.'}`}>
      <div className="lav4-lab" style=${{ marginBottom: '6px' }}>The claim: if p is prime, then ${M('2^p − 1')} is prime</div>
      <${Chips} items=${PR.map(x => 'p = ' + x)} on=${i} pick=${setI} label="Choose p" />
      <div className="lav4-big">${M(`2^[${p}] − 1 = ${m}`)}</div>
      <${Cells} n=${5} items=${PR.map((x, j) => [String(2 ** x - 1), j > i ? '?' : factor(2 ** x - 1) ? '✗' : '✓', j > i ? '' : factor(2 ** x - 1) ? 'r' : 'g'])} /></${Fg}>`;
  }

  /* ── section 3: the dominoes. Which ones fall is decided by the two parts of the proof ── */
  const DM = [['base + step', 1, 1], ['no base', 0, 1], ['no step', 1, 0]];
  function Domino({ ar }) {
    const [k, setK] = useState(0), [, base, step] = DM[k], N = 7;
    const steps = k === 0 ? [{ en: 'Every statement P<sub>1</sub>, P<sub>2</sub>, P<sub>3</sub>, ... is a domino. A true statement is one that falls. (Our picture.)', ar: `كل جملة ${bd('P<sub>1</sub>')} و ${bd('P<sub>2</sub>')} وهكذا قطعة دومينو. الجملة الصح هي اللي بتقع. (تشبيه من عندنا.)` },
      { en: '<b>Base case:</b> we push the first one. P<sub>1</sub> is true.', ar: `الـ <b>base case</b>: زقينا أول واحدة. ${bd('P<sub>1</sub>')} صح.` },
      ...[2, 3, 4].map(j => ({ en: `<b>Step</b> with k = ${j - 1}: P<sub>${j - 1}</sub> fell, so P<sub>${j}</sub> falls.`, ar: `<b>الخطوة</b> عند ${bd('k = ' + (j - 1))}: القطعة ${j - 1} وقعت، يبقى القطعة ${j} تقع.` })),
      { en: 'And so on without end. <b>Base and step together</b> prove P<sub>n</sub> for every natural number n.', ar: `وهكذا من غير نهاية. <b>الاتنين مع بعض</b> بيثبتوا ${bd('P<sub>n</sub>')} لكل عدد طبيعي.` }]
      : k === 1 ? [{ en: 'The step is proved: <b>if</b> one falls, the next one falls.', ar: 'الخطوة متثبتة: <b>لو</b> واحدة وقعت، اللي بعدها تقع.' }, { en: 'But nobody pushed the first one. Nothing falls, and <b>nothing is proved</b>.', ar: 'بس محدش زق أول واحدة. مفيش حاجة وقعت، و <b>مفيش حاجة اتثبتت</b>.' }]
      : [{ en: 'We checked P<sub>1</sub>, but we never proved that one pushes the next (red = nothing pushes it).', ar: `إحنا جربنا ${bd('P<sub>1</sub>')} بس، ومأثبتناش إن كل واحدة بتزق اللي بعدها (الأحمر = محدش بيزقها).` }, { en: 'The first one falls, and that is all. One case is true, the others are <b>unknown</b>.', ar: 'الأولى وقعت وبس. حالة واحدة صح، والباقي <b>منعرفش</b> عنه حاجة.' }];
    return html`<${Steps} key=${k} ar=${ar} steps=${steps} ms=${2600} top=${html`<${Chips} items=${DM.map(d => d[0])} on=${k} pick=${setK} label="Choose what is proved" />`} draw=${(s, i) => { const fall = !base ? 0 : !step ? Math.min(i, 1) : i >= steps.length - 1 ? N : i;
      return html`<svg className="lav4-svg" viewBox="0 0 300 138" role="img" aria-label=${fall + ' dominoes have fallen'}><path d="M4 106H296" stroke="var(--graphite)" strokeWidth="1.6" />
        ${Array.from({ length: N }, (_, j) => { const x = 14 + j * 38, f = j < fall; return html`<g key=${j}><rect className="lav4-dm" x=${x} y="36" width="12" height="70" rx="3" fill=${f ? 'var(--ok)' : 'color-mix(in srgb, var(--lak) 45%, var(--paper))'} stroke="var(--ink)" strokeWidth="1.4" style=${{ transformOrigin: `${x + 12}px 106px`, transform: `rotate(${f ? 27 : 0}deg)` }} />${!step && j > 0 && html`<path d=${`M${x - 4} 107h20`} stroke="var(--pen)" strokeWidth="4" />`}<text x=${x + 6} y="126" textAnchor="middle">${j === N - 1 ? '...' : 'P' + '₁₂₃₄₅₆'[j]}</text></g>`; })}
        ${base && fall > 0 ? html`<path d="M0 44h10m-5 -5l5 5l-5 5" stroke="var(--pen)" strokeWidth="2.4" fill="none" />` : ''}</svg>`; }} />`;
  }

  /* ── section 5: the step, line by line; under it the same line is tested with a number ── */
  const LN = [
    { n: '2+4+…', t: n => 2 * n, F: n => n * (n + 1), base: '2(1) = 1(1 + 1)', h: '2 + 4 + … + 2k = k(k + 1)', r: [['k(k + 1) + 2(k + 1)', k => k * (k + 1) + 2 * (k + 1)], ['= k^2 + 3k + 2', k => k * k + 3 * k + 2], ['= (k + 1)(k + 2)', k => (k + 1) * (k + 2)]], c: ['expand and combine', 'فك واجمع'] },
    { n: '1+2+…', t: n => n, F: n => n * (n + 1) / 2, base: '1 = {1(1 + 1)/2}', h: '1 + 2 + … + k = {k(k + 1)/2}', r: [['{k(k + 1)/2} + (k + 1)', k => k * (k + 1) / 2 + k + 1], ['= {k(k + 1) + 2(k + 1)/2}', k => (k * (k + 1) + 2 * (k + 1)) / 2], ['= {(k + 1)(k + 2)/2}', k => (k + 1) * (k + 2) / 2]], c: ['put it over 2', 'وحد المقامات'] },
    { n: 'powers of 2', t: n => 2 ** (n - 1), F: n => 2 ** n - 1, base: '1 = 2^1 − 1', h: '1 + 2 + … + 2^[k−1] = 2^k − 1', r: [['(2^k − 1) + 2^k', k => 2 ** k - 1 + 2 ** k], ['= 2 · 2^k − 1', k => 2 * 2 ** k - 1], ['= 2^[k+1] − 1', k => 2 ** (k + 1) - 1]], c: ['2<sup>k</sup> twice is 2 · 2<sup>k</sup>', 'فيه <bdi dir="ltr">2<sup>k</sup></bdi> مرتين'] },
    { n: 'cubes', t: n => n ** 3, F: n => (n * (n + 1) / 2) ** 2, base: '1 = {1^2 · 2^2/4}', h: '1^3 + … + k^3 = {k^2(k + 1)^2/4}', r: [['{k^2(k + 1)^2/4} + (k + 1)^3', k => (k * (k + 1) / 2) ** 2 + (k + 1) ** 3], ['= {(k + 1)^2[k^2 + 4(k + 1)]/4}', k => (k + 1) ** 2 * (k * k + 4 * (k + 1)) / 4], ['= {(k + 1)^2(k + 2)^2/4}', k => (k + 1) ** 2 * (k + 2) ** 2 / 4]], c: ['take (k + 1)² out', 'خد مربع القوس عامل مشترك'] }];
  function Lines4({ ar }) {
    const [q, setQ] = useState(0), X = LN[q], K = 4;
    const steps = [{ en: '<b>Base case:</b> n = 1. Calculate the two sides separately.', ar: `الـ <b>base case</b>: عند ${bd('n = 1')}. احسب كل طرف لوحده.` }, { en: '<b>Hypothesis:</b> write P<sub>k</sub> and assume it is true.', ar: `الـ <b>hypothesis</b>: اكتب ${bd('P<sub>k</sub>')} وافرض إنها صح.` },
      { en: 'Left side of P<sub>k+1</sub>: the old sum is replaced by the hypothesis, and the <b>new last term</b> is added.', ar: `الطرف الشمال بتاع ${bd('P<sub>k+1</sub>')}: المجموع القديم اتشال واتحط مكانه الـ hypothesis، وزودنا <b>الحد الجديد</b>.` }, { en: `Work on it: <b>${X.c[0]}</b>.`, ar: `اشتغل عليه: <b>${X.c[1]}</b>.` },
      { en: 'This is the right side of P<sub>k+1</sub>. So by induction P<sub>n</sub> is true for all natural numbers n.', ar: `ده الطرف اليمين بتاع ${bd('P<sub>k+1</sub>')}. يبقى بالاستقراء الجملة صح لكل الأعداد الطبيعية.` }];
    return html`<${Steps} key=${q} ar=${ar} steps=${steps} ms=${4200} top=${html`<${Chips} items=${LN.map(x => x.n)} on=${q} pick=${setQ} label="Choose a sum" />`} draw=${(s, i) => { const n = i === 0 ? 1 : i === 1 ? K : K + 1; return html`<${Lines} rows=${[X.base, X.h, ...X.r.map(r => r[0])]} i=${i} />
      <${Cells} n=${2} items=${[[`add ${n === 1 ? 'one term' : n + ' terms'} by hand`, String(sum(1, n, X.t)), 'g'], [i < 2 ? `formula, n = ${n}` : `this line, k = ${K}`, String(i < 2 ? X.F(n) : X.r[i - 2][1](K)), 'g']]} />`; }} />`;
  }

  /* ── section 6: 1 + 2 + ... + n as two staircases, and the odd numbers as a growing square ── */
  function Dots({ ar }) {
    const [k, setK] = useState(0), [n, setN] = useState(4), w = Math.min(24, 150 / n), W2 = k ? n * w : (n + 1) * w, x0 = 150 - W2 / 2, cells = [];
    for (let r = 0; r < n; r++) for (let c = 0; c < (k ? n : n + 1); c++) { const nw = k ? Math.max(r, c) === n - 1 : 0, a = k ? nw : c > r; cells.push(html`<rect key=${r + '-' + c} x=${x0 + c * w + 1} y=${6 + r * w + 1} width=${w - 2} height=${w - 2} rx="3" fill=${a ? 'var(--ok)' : 'color-mix(in srgb, var(--lak) 70%, var(--paper))'} />`); }
    const S = sum(1, n, i => k ? 2 * i - 1 : i);
    return html`<${Fg} ar=${ar} en=${k ? `The nth odd number ${2 * n - 1} wraps the old square of side ${n - 1} and makes a square of side ${n}: that is <b>k² + (2k + 1) = (k + 1)²</b>. (Our picture.)` : `Two equal staircases of 1 + 2 + ... + ${n} make a rectangle ${n} by ${n + 1}. So one staircase is half of ${n * (n + 1)}: <b>${n * (n + 1) / 2}</b>. (Our picture.)`}
      art=${k ? `العدد الفردي رقم ${n} هو ${2 * n - 1}، بيلف حوالين المربع القديم (ضلعه ${n - 1}) ويعمل مربع ضلعه ${n}. ودي هي الخطوة ${bd('k² + (2k + 1) = (k + 1)²')}. (رسمة من عندنا.)` : `سلمين متساويين بيعملوا مستطيل ${n} في ${n + 1}. يبقى السلم الواحد نص ${n * (n + 1)}، يعني <b>${n * (n + 1) / 2}</b>. (رسمة من عندنا.)`}>
      <${Chips} items=${['1 + 2 + … + n', 'odd numbers']} on=${k} pick=${setK} label="Choose a sum" />
      <svg className="lav4-svg" viewBox="0 0 300 162" role="img" aria-label=${`${k ? 'square' : 'rectangle'} for n = ${n}`}>${cells}</svg>
      <div className="lav4-big">${M((k ? Array.from({ length: n > 5 ? 3 : n }, (_, i) => 2 * i + 1) : Array.from({ length: n > 5 ? 3 : n }, (_, i) => i + 1)).join(' + ') + (n > 5 ? ' + …' : '') + (n > 5 ? ' + ' + (k ? 2 * n - 1 : n) : '') + ' = ' + S)}</div>
      <${Slide} label="change n" val=${n} min=${1} max=${9} v=${n} set=${setN} /></${Fg}>`;
  }

  /* ── section 10: (n+1)² + ... + (2n)²: what leaves and what enters ── */
  function Swap({ ar }) {
    const [k, setK] = useState(3), a = k + 1, b = 2 * k + 2, xs = Array.from({ length: b - a + 1 }, (_, i) => a + i), F = n => n * (2 * n + 1) * (7 * n + 1) / 6, s0 = sum(k + 1, 2 * k, i => i * i), s1 = sum(k + 2, 2 * k + 2, i => i * i);
    const row = (lo, hi) => html`<div className="lav4-row" style=${{ gridTemplateColumns: `repeat(${xs.length}, minmax(0,1fr))` }}>${xs.map(x => html`<span key=${x} className=${x < lo || x > hi ? 'e' : x === k + 1 ? 'r' : x > 2 * k ? 'g' : ''}>${x < lo || x > hi ? '' : M(x + '^2')}</span>`)}</div>`;
    return html`<${Fg} ar=${ar} en=${`From k = ${k} to k + 1 = ${k + 1}: <b>${k + 1}²</b> leaves, <b>${2 * k + 1}²</b> and <b>${2 * k + 2}²</b> enter. ${s0} − ${(k + 1) ** 2} + ${(2 * k + 1) ** 2} + ${(2 * k + 2) ** 2} = ${s1}, and the formula gives ${F(k + 1)}.`}
      art=${`من ${bd('k = ' + k)} لـ ${bd('k + 1 = ' + (k + 1))}: الأحمر ${bd(`${k + 1}²`)} <b>خرج</b>، والأخضر ${bd(`${2 * k + 1}²`)} و ${bd(`${2 * k + 2}²`)} <b>دخلوا</b>. الحساب ${bd(`${s0} − ${(k + 1) ** 2} + ${(2 * k + 1) ** 2} + ${(2 * k + 2) ** 2} = ${s1}`)}، والقانون بيدّي ${F(k + 1)}.`}>
      <div className="lav4-lab">${M('P_k')}: from ${M('(k + 1)^2')} to ${M('(2k)^2')}</div>${row(k + 1, 2 * k)}
      <div className="lav4-lab">${M('P_[k+1]')}: from ${M('(k + 2)^2')} to ${M('(2k + 2)^2')}</div>${row(k + 2, 2 * k + 2)}
      <${Cells} n=${2} items=${[['old sum = formula(k)', `${s0} = ${F(k)}`], ['new sum = formula(k + 1)', `${s1} = ${F(k + 1)}`, 'g']]} />
      <${Slide} label="change k" val=${k} min=${1} max=${5} v=${k} set=${setK} /></${Fg}>`;
  }

  /* ── section 12: the polygon gets one more vertex; the diagonals are counted from the drawing ── */
  function Poly({ ar }) {
    const [k, setK] = useState(5), n = k + 1, pt = j => { const a = -Math.PI / 2 + (j + 1) * 2 * Math.PI / n; return [150 + 74 * Math.cos(a), 92 + 74 * Math.sin(a)]; };   // vertices 1..k are j = 0..k-1, the new one is j = k (at the top)
    const seg = (i, j, c, w, d) => { const [a, b] = pt(i), [e, f] = pt(j); return html`<path key=${i + '-' + j} d=${`M${a} ${b}L${e} ${f}`} stroke=${c} strokeWidth=${w} strokeDasharray=${d || null} />`; };
    const old = [], nw = []; for (let i = 0; i < k; i++) for (let j = i + 2; j < k; j++) if (!(i === 0 && j === k - 1)) old.push([i, j]); for (let j = 1; j < k - 1; j++) nw.push([j, k]);
    return html`<${Fg} ar=${ar} en=${`A polygon with k = ${k} vertices has ${old.length} diagonals (grey). The new vertex brings <b>k − 2 = ${nw.length}</b> (green), and the old side P₁P${'₀₁₂₃₄₅₆₇₈'[k]} becomes <b>one more</b> (red). Together ${old.length + nw.length + 1}.`}
      art=${`مضلع فيه ${k} رؤوس عنده ${old.length} أقطار (الرمادي). الرأس الجديد بيجيب ${bd('k − 2 = ' + nw.length)} (الأخضر)، والضلع القديم بين الأول والأخير بقى <b>قطر</b> (الأحمر). المجموع ${old.length + nw.length + 1}.`}>
      <svg className="lav4-svg" viewBox="0 0 300 190" role="img" aria-label=${`A polygon with ${k} vertices and one new vertex`}><g fill="none" strokeLinecap="round">${old.map(([i, j]) => seg(i, j, 'var(--graphite)', 1.4))}${nw.map(([i, j]) => seg(i, j, 'var(--ok)', 2.6))}${seg(0, k - 1, 'var(--pen)', 3, '7 5')}${Array.from({ length: n }, (_, j) => seg(j, (j + 1) % n, 'var(--ink)', 2.4))}</g>
        ${Array.from({ length: n }, (_, j) => { const [x, y] = pt(j); return html`<g key=${j}><circle cx=${x} cy=${y} r="5" fill=${j === k ? 'var(--ok)' : 'var(--ink)'} />${j === 0 || j === k - 1 || j === k ? html`<text x=${x + (x > 151 ? 10 : x < 149 ? -10 : 0)} y=${j === k ? y - 6 : y + 2} textAnchor=${j === k ? 'middle' : x > 150 ? 'start' : 'end'} style=${j === k ? { fill: 'var(--ok)' } : {}}>${j === k ? 'new' : 'P' + '₀₁₂₃₄₅₆₇₈'[j + 1]}</text>` : ''}</g>`; })}</svg>
      <${Cells} n=${2} items=${[['counted in the drawing', String(old.length + nw.length + 1)], [mm('{1/2}n(n − 3)') + `, n = ${n}`, String(n * (n - 3) / 2), 'g']]} />
      <${Slide} label="vertices before, k" val=${k} min=${4} max=${7} v=${k} set=${setK} /></${Fg}>`;
  }

  /* ── section 14: find the broken line (our proofs, the mistakes of the notes) ── */
  const GM = [
    { q: 'Claim: $1 + 4 + … + (3n − 2) = {n(3n − 1)/2}$', l: ['$n = 1$: $1 = {1 · 2/2}$', 'Assume $P_k$: the sum is ${k(3k − 1)/2}$', 'Add the new term $3k − 1$', 'Goal: ${(k + 1)(3k + 2)/2}$'], a: 2, e: 'The new term is $3(k + 1) − 2 = 3k + 1$. With $3k − 1$ the goal cannot come out.', r: 'الحد الجديد هو $3(k + 1) − 2 = 3k + 1$. ومع $3k − 1$ عمرك ما هتوصل للمطلوب.' },
    { q: 'Claim: $1 + 2 + … + 2^[n−1] = 2^n − 1$', l: ['$n = 1$: $1 = 2^1 − 1$', 'Assume $P_k$: the sum is $2^k − 1$', '$(2^k − 1) + 2^k = 4^k − 1$', 'Goal: $2^[k+1] − 1$'], a: 2, e: '$2^k + 2^k = 2 · 2^k = 2^[k+1]$, not $4^k$. Adding is not multiplying.', r: 'الجمع $2^k + 2^k = 2 · 2^k = 2^[k+1]$ مش $4^k$. الجمع غير الضرب.' },
    { q: 'Claim: $2 + 4 + … + 2n = n(n + 1) + 5$', l: ['$n = 1$: clearly true', 'Assume $P_k$: the sum is $k(k + 1) + 5$', 'Add $2(k + 1)$', '$= (k + 1)(k + 2) + 5$'], a: 0, e: 'Nobody calculated the base: at $n = 1$ it says $2 = 7$. The step works, and still the claim is false.', r: 'محدش حسب الـ base case: عند $n = 1$ بتقول $2 = 7$. الخطوة ماشية، ومع ذلك الجملة غلط.' },
    { q: 'Claim: $1 + 2 + … + n = {n(n + 1)/2}$', l: ['$n = 1$: $1 = {1 · 2/2}$', 'Assume $P_[k+1]$ is true', 'So the sum is ${(k + 1)(k + 2)/2}$', 'So $P_n$ is true for all n'], a: 1, e: 'You may assume only $P_k$. $P_[k+1]$ is the goal: assuming it proves nothing.', r: 'مسموح تفرض $P_k$ بس. أما $P_[k+1]$ فهي المطلوب، ولو فرضتها ماثبتش حاجة.' },
    { q: 'Claim: $1^2 + 2^2 + … + n^2 = {n(n + 1)(2n + 1)/6}$', l: ['$n = 1$: $1 = {1 · 2 · 3/6}$', 'Assume $P_k$', 'Add $(k + 1)^2$', 'Goal: ${(k + 1)(k + 2)(2k + 2)/6}$'], a: 3, e: 'Put $(k + 1)$ in brackets: $2(k + 1) + 1 = 2k + 3$, not $2k + 2$.', r: 'حط $(k + 1)$ بين قوسين: $2(k + 1) + 1 = 2k + 3$ مش $2k + 2$.' }];
  function Broken({ ar }) {
    const [g, setG] = useState(0), [p, setP] = useState(null), G = GM[g], ok = p === G.a;
    const say = p == null ? ['One line of this proof is broken. Tap it.', 'فيه سطر واحد بايظ في الإثبات ده. دوس عليه.'] : ok ? ['<b>Found it.</b> ' + W(G.e), '<b>لقيته.</b> ' + W(G.r)] : ['That line is fine. Calculate the others.', 'السطر ده سليم. احسب الباقي.'];
    return html`<${Fg} ar=${ar} en=${say[0]} art=${say[1]}><${Chips} items=${GM.map((_, i) => 'Proof ' + (i + 1))} on=${g} pick=${i => { setG(i); setP(null); }} label="Choose a proof" />
      <div className="lav4-big" style=${{ fontSize: '1rem', minHeight: '40px' }}>${T(W(G.q))}</div>
      <div className="lav4-gm">${G.l.map((x, i) => html`<button key=${g + '-' + i} className=${p == null ? '' : i === G.a && ok ? 'no' : i === p ? 'ok' : ''} onClick=${() => setP(i)}>${T(W(x))}${ok && i === G.a ? ' ✗' : p === i ? ' ✓' : ''}</button>`)}</div></${Fg}>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'la-ind-prime': Prime, 'la-ind-domino': Domino, 'la-ind-lines': Lines4, 'la-ind-dots': Dots, 'la-ind-swap': Swap, 'la-ind-poly': Poly, 'la-ind-broken': Broken });
})();

/* ── part L5 ── */
// Linear Algebra visuals, Lecture 5 (determinants): ad − bc with your own numbers, the first row expansion with the crossed-out lines, the diagonal rule drawn, any cofactor of a 3×3 or 4×4,
// what every operation does to the determinant, the parallelogram behind a 2×2 determinant (ours ‡), reduction to triangular form with the factor in front, and the determinant as a function of x.
// Built on window.LAKIT (figs-0.js). Every value is computed with exact fractions from the matrix on the screen; the matrices are the lecture's, the book's, the sheet's or the finals'.
(function () {
  const { useState } = React;
  const { html } = window.FIGKIT, K = window.LAKIT;
  const { Q, add, mul, neg, sgn, str, nh, par, det, minor, cof, transpose, times, scale, inverse, rowOp, opText, diag3, Mx, Matrix, Line, Op, Txt, M, Cells, Chips, Slide, Steps, Frame, Plot } = K;
  const CSS = `
.lav5-svg{ display:block; width:100%; height:auto; max-width:380px !important; margin:0 auto; } .lav5-svg text{ fill:var(--ink); font:600 20px var(--body); text-anchor:middle; }
.lav5-svg text.lav5-rp{ fill:var(--graphite); font-weight:500; } .lav5-svg .lav5-d{ stroke-linecap:round; stroke-width:24; opacity:.3; fill:none; } .lav5-tapc{ cursor:pointer; }
.lav5-two > .lak-ch + .lak-ch{ margin-top:-2px; }
`;
  if (!document.getElementById('lav5-css')) { const s = document.createElement('style'); s.id = 'lav5-css'; s.textContent = CSS; document.head.appendChild(s); }
  const b = s => `<bdi dir="ltr">${s}</bdi>`, sum = l => l.reduce((a, x) => add(a, x), Q(0));
  // a sum written with real signs: 6 + 4, 18 − 0 − 21
  const signed = l => l.map((x, i) => i === 0 ? str(x) : (sgn(x) < 0 ? ' − ' : ' + ') + str(sgn(x) < 0 ? neg(x) : x)).join('');

  /* ── section 1: ad − bc ── */
  const P2 = [['Lecture', [3, 4, -1, 2]], ['Sheet 6 b', [15, 10, 3, 2]], ['Final', [0, 1, -1, 0]]];
  function Cross({ ar }) {
    const [m, setM] = useState(P2[0][1]), [s, setS] = useState(0), [a, bb, c, d] = m, ad = a * d, bc = bb * c, r = ad - bc, on = P2.findIndex(p => p[1].every((v, i) => v === m[i]));
    const at = [[95, 32], [205, 32], [95, 92], [205, 92]];
    return html`<${Frame} ar=${ar} en=${`Main diagonal minus the other diagonal: <b>(${str(a)})(${str(d)}) − (${str(bb)})(${str(c)}) = ${signed([ad, -bc])} = ${str(r)}</b>. ${r === 0 ? 'The determinant is 0, so the matrix is singular.' : 'Not 0, so the matrix is nonsingular.'}`}
      art=${`القطر الرئيسي ناقص القطر التاني: ${b(`(${str(a)})(${str(d)}) − (${str(bb)})(${str(c)}) = ${str(r)}`)}. ${r === 0 ? 'المحدد بصفر، يعني المصفوفة singular.' : 'المحدد مش صفر، يعني المصفوفة nonsingular.'}`}>
      <${Chips} items=${P2.map(p => p[0])} on=${on} pick=${j => setM(P2[j][1])} label="Example" />
      <svg className="lav5-svg" viewBox="0 0 300 116" role="img" aria-label=${`Determinant with the rows ${a}, ${bb} and ${c}, ${d}`}>
        <path d="M95 26L205 86" className="lav5-d" stroke="var(--ok)" /><path d="M205 26L95 86" className="lav5-d" stroke="var(--pen)" /><path d="M58 4V110M242 4V110" stroke="var(--ink)" strokeWidth="2.4" />
        ${at.map(([x, y], i) => html`<g key=${i} className="lav5-tapc" onClick=${() => setS(i)}><rect x=${x - 24} y=${y - 23} width="48" height="32" rx="8" fill=${i === s ? 'var(--paper)' : 'transparent'} stroke=${i === s ? 'var(--lak)' : 'none'} strokeWidth="2" /><text x=${x} y=${y}>${str(m[i])}</text></g>`)}</svg>
      <${Chips} items=${['a', 'b', 'c', 'd']} on=${s} pick=${setS} label="Which number to change" />
      <${Slide} label=${'change ' + 'abcd'[s]} val=${str(m[s])} min=${-15} max=${15} v=${m[s]} set=${v => setM(m.map((x, i) => i === s ? v : x))} />
      <${Cells} items=${[['a · d', str(ad), 'g'], ['b · c', str(bc), 'r'], ['ad − bc', str(r), 'k']]} /></${Frame}>`;
  }

  /* ── section 2: the first row, one crossing-out at a time ── */
  const E3 = [['Lecture', [[9, 8, 7], [6, 5, 4], [3, 2, 2]]], ['Sheet 6 i', [[1, 1, 2], [2, 3, 1], [3, 4, -5]]], ['Sheet 6 d', [[1, -6, 5], [2, 2, 5], [-1, -4, 1]]]];
  const ORD = [['first', 'الأول'], ['second', 'التاني'], ['third', 'التالت']];
  function Expand({ ar }) {
    const [k, setK] = useState(0), A = E3[k][1], S = ['+', '−', '+'], mn = [0, 1, 2].map(j => det(minor(A, 0, j))), tm = [0, 1, 2].map(j => mul(A[0][j], cof(A, 0, j)));
    const steps = [{ en: 'Three elements in row 1, three small determinants. The signs of the places are <b>+, −, +</b>.', ar: 'في الصف الأول 3 عناصر، يعني 3 محددات صغيرة. وإشارات الأماكن: موجب، سالب، موجب.' }]
      .concat([0, 1, 2].map(j => ({ j, en: `The ${ORD[j][0]} element is <b>${str(A[0][j])}</b>. Cross out its row and its column. What is left: ${str(mn[j])}. ${j === 1 ? 'The place has a <b>minus</b>.' : 'The place has a plus.'}`, ar: `العنصر ${ORD[j][1]} هو ${b(str(A[0][j]))}. اشطب صفه وعموده، واللي فاضل محدده ${b(str(mn[j]))}. ${j === 1 ? 'والمكان ده إشارته <b>سالب</b>.' : 'والمكان ده إشارته موجب.'}` })))
      .concat([{ en: `Add the three: <b>${signed(tm)} = ${str(sum(tm))}</b>.`, ar: `اجمع التلاتة: ${b(signed(tm) + ' = ' + str(sum(tm)))}.` }]);
    return html`<${Steps} ar=${ar} steps=${steps} top=${html`<${Chips} items=${E3.map(e => e[0])} on=${k} pick=${setK} label="Example" />`} draw=${(st, i) => { const j = st.j, has = j != null;
      return html`<div><${Line}><${Matrix} m=${A} kind="v" size=${19} w=${36} outR=${has ? [0] : []} outC=${has ? [j] : []} rows=${has ? {} : { 0: 'k' }} cells=${has ? { ['0,' + j]: 'k' } : {}} />
        ${has && html`<${Op}>→</${Op}><${Matrix} m=${minor(A, 0, j)} kind="v" size=${18} w=${30} rows=${{ 0: 'g', 1: 'g' }} />`}</${Line}>
        <${Txt} s=${has ? `${S[j]} (${str(A[0][j])}) (${str(mn[j])}) = <b>${str(tm[j])}</b>` : i ? `<b>|A| = ${str(sum(tm))}</b>` : 'cover, multiply, add'} />
        <${Cells} items=${[0, 1, 2].map(q => [`${S[q]} term ${q + 1}`, i > q ? str(tm[q]) : '?', has && q === j ? 'k' : i === 4 ? 'g' : ''])} /></div>`; }} />`;
  }

  /* ── section 3: the diagonal rule ── */
  const D3 = [['Book example', [[-1, -2, 3], [2, 3, 4], [-3, 2, -1]]], ['Lecture example', [[9, 8, 7], [6, 5, 4], [3, 2, 2]]]];
  function Diag({ ar }) {
    const [k, setK] = useState(0), A = D3[k][1], d = diag3(A), p = sum(d.plus), q = sum(d.minus), X = j => 34 + 58 * j, Y = i => 26 + 44 * i;
    const el = (dir, n) => [0, 1, 2].map(i => str(A[i][dir > 0 ? (n + i) % 3 : (n + 2 - i) % 3])).map(s => s[0] === '−' ? `(${s})` : s).join(' · ');
    const steps = [{ n: 0, en: 'The rule works on a <b>3×3</b> determinant only.', ar: 'الطريقة دي للمحدد 3 في 3 <b>بس</b>.' }, { n: 0, rep: 1, en: 'Repeat the <b>first and second columns</b> at the right.', ar: 'كرر <b>العمود الأول والتاني</b> على اليمين.' }]
      .concat([0, 1, 2].map(j => ({ rep: 1, n: j + 1, now: j, en: `Down to the <b>right</b>, with plus: ${el(1, j)} = <b>${str(d.plus[j])}</b>.`, ar: `نازل <b>يمين</b> بالموجب: ${b(el(1, j) + ' = ' + str(d.plus[j]))}.` })))
      .concat([0, 1, 2].map(j => ({ rep: 1, n: j + 4, now: j + 3, en: `Down to the <b>left</b>, this group is subtracted: ${el(-1, j)} = <b>${str(d.minus[j])}</b>.`, ar: `نازل <b>شمال</b>، والمجموعة دي بتتطرح: ${b(el(-1, j) + ' = ' + str(d.minus[j]))}.` })))
      .concat([{ rep: 1, n: 6, en: `First group minus second group: <b>${str(p)} − ${par(q)} = ${str(add(p, neg(q)))}</b>.`, ar: `المجموعة الأولى ناقص التانية: ${b(`${str(p)} − ${par(q)} = ${str(add(p, neg(q)))}`)}.` }]);
    return html`<${Steps} ar=${ar} ms=${3000} steps=${steps} top=${html`<${Chips} items=${D3.map(e => e[0])} on=${k} pick=${setK} label="Example" />`} draw=${st => html`<div>
      <svg className="lav5-svg" viewBox="0 0 300 140" role="img" aria-label="The array with its first two columns repeated and the diagonals of the rule">
        ${[0, 1, 2, 3, 4, 5].map(j => { if (j >= st.n || (st.now != null && j !== st.now)) return null; const g = j < 3, a = g ? j : j - 3 + 2, z = g ? a + 2 : a - 2; return html`<path key=${j} d=${`M${X(a)} ${Y(0) - 7}L${X(z)} ${Y(2) - 7}`} className="lav5-d" stroke=${g ? 'var(--ok)' : 'var(--pen)'} />`; })}
        <path d="M6 4V134M178 4V134" stroke="var(--ink)" strokeWidth="2.2" />
        ${A.map((r, i) => [0, 1, 2, 3, 4].map(j => (j < 3 || st.rep) && html`<text key=${i + '-' + j} x=${X(j)} y=${Y(i)} className=${j > 2 ? 'lav5-rp' : ''}>${str(r[j % 3])}</text>`))}</svg>
      <${Cells} items=${[['down right', st.n ? signed(d.plus.slice(0, Math.min(3, st.n))) : '?', 'g'], ['down left', st.n > 3 ? signed(d.minus.slice(0, st.n - 3)) : '?', 'r'], ['|A|', st.n === 6 && st.now == null ? str(add(p, neg(q))) : '?', 'k']]} /></div>`} />`;
  }

  /* ── section 4: tap an element, get its minor and its cofactor ── */
  const CF = [['3×3 (Sheet 6 j)', [[15, 4, 8], [-12, -7, 5], [0, -5, 15]]], ['4×4 (Example 4)', [[1, -3, -4, -2], [-1, 4, 3, 4], [2, -5, 1, 8], [0, 1, 0, -1]]]];
  function Cofactor({ ar }) {
    const [k, setK] = useState(0), [p, setP] = useState([1, 2]), A = CF[k][1], n = A.length, [i, j] = p, mi = det(minor(A, i, j)), c = cof(A, i, j), odd = (i + j) % 2;
    const row = A[i].map((a, q) => mul(a, cof(A, i, q)));
    return html`<${Frame} ar=${ar} en=${`Row ${i + 1} + column ${j + 1} = ${i + j + 2}, ${odd ? 'odd: the sign is <b>minus</b>' : 'even: the sign is <b>plus</b>'}. Along row ${i + 1}: ${signed(row)} = <b>${str(sum(row))}</b>. Every row gives the same number.`}
      art=${`رقم الصف زائد رقم العمود: ${b(`${i + 1} + ${j + 1} = ${i + j + 2}`)}، ${odd ? 'فردي يعني <b>سالب</b>' : 'زوجي يعني <b>موجب</b>'}. والفك بالصف ده: ${b(signed(row) + ' = ' + str(sum(row)))}. أي صف هيدّي نفس الرقم.`}>
      <${Chips} items=${CF.map(e => e[0])} on=${k} pick=${v => { setK(v); setP([1, 2]); }} label="Matrix" />
      <${Line} wrap=${true}><${Matrix} m=${A} kind="v" size=${n === 4 ? 15 : 18} w=${n === 4 ? 30 : 38} outR=${[i]} outC=${[j]} cells=${{ [i + ',' + j]: 'k' }} onCell=${(a, q) => setP([a, q])} label="Tap an element" /><${Matrix} m=${minor(A, i, j)} kind="v" size=${n === 4 ? 15 : 18} w=${26} rows=${[0, 1, 2]} /></${Line}>
      <${Cells} items=${[['sign', odd ? '−' : '+', odd ? 'r' : 'g'], [`minor M<sub>${i + 1}${j + 1}</sub>`, str(mi)], [`cofactor A<sub>${i + 1}${j + 1}</sub>`, str(c), 'k']]} /></${Frame}>`;
  }

  /* ── section 5: area and orientation of a parallelogram (ours ‡) ── */
  const B2 = [[2, 1], [1, 2]];
  const AR = [['A', 'The two rows are two arrows. The area between them is <b>|det|</b> ‡.', 'الصفين هما سهمين، والمساحة اللي بينهم هي <b>قيمة المحدد</b> من غير إشارة ‡.'],
    ['R₁ ↔ R₂', 'Same area, but the turn from R₁ to R₂ is the other way: the <b>sign</b> changes.', 'نفس المساحة، بس اللفة من السهم الأول للتاني اتعكست: <b>الإشارة</b> اتغيرت.'],
    ['2R₁', 'One side is twice as long: the area is <b>twice</b> as big.', 'ضلع واحد طوله اتضاعف: المساحة <b>اتضاعفت</b>.'],
    ['R₁ + rR₂', 'The top slides along the other arrow. Same base, same height: the determinant <b>does not change</b>. Move r.', 'الشكل بيتزحلق في اتجاه السهم التاني. نفس القاعدة ونفس الارتفاع: المحدد <b>مابيتغيرش</b>. حرّك r.'],
    ['R₁ = 2R₂', 'Proportional rows lie on one line: no area, the determinant is <b>0</b>.', 'الصفين المتناسبين على خط واحد: مفيش مساحة، والمحدد <b>صفر</b>.']];
  function Area({ ar }) {
    const [k, setK] = useState(0), [r, setR] = useState(1), A = k === 1 ? rowOp(B2, { t: 'swap', i: 0, j: 1 }) : k === 2 ? rowOp(B2, { t: 'mul', i: 0, r: 2 }) : k === 3 ? rowOp(B2, { t: 'add', i: 0, j: 1, r: str(Q(r / 2 === Math.trunc(r / 2) ? r / 2 : r + '/2')) }) : k === 4 ? Mx([[2, 4], [1, 2]]) : Mx(B2);
    const [[a, c], [d, e]] = A.map(x => x.map(K.val)), D = det(A);
    return html`<${Frame} ar=${ar} en=${AR[k][1]} art=${AR[k][2]}><${Chips} items=${AR.map(x => x[0])} on=${k} pick=${setK} label="Operation" />
      <${Plot} x=${[-1.5, 6.5]} y=${[-1.5, 6.3]} h=${176} xt=${[1, 2, 3, 4, 5, 6]} yt=${[2, 4]} label=${`Parallelogram of the rows (${a}, ${c}) and (${d}, ${e}), area ${Math.abs(K.val(D))}`} draw=${g => html`<g>${g.poly([[0, 0], [a, c], [a + d, c + e], [d, e]], { c: sgn(D) < 0 ? 'r' : 'g' })}${g.vec(0, 0, a, c, { c: 'k' })}${g.vec(0, 0, d, e, { c: 'i' })}${g.text(a, c, 'R₁', { c: 'k', dx: 6, dy: 14 })}${g.text(d, e, 'R₂', { dx: -8, dy: -6, a: 'end' })}</g>`} />
      <${Line}><${Matrix} m=${A} kind="v" size=${16} rows=${{ 0: 'k' }} /><${Op}>= ${str(D)}</${Op}><span style=${{ fontSize: '.88rem' }}>area ${str(Q(Math.abs(K.val(D))))}</span></${Line}>
      ${k === 3 && html`<${Slide} label="r" val=${str(r % 2 ? r + '/2' : r / 2)} min=${-2} max=${2} v=${r} set=${setR} />`}</${Frame}>`;
  }

  /* ── section 6: what every operation does ── */
  const A0 = [[1, 2], [3, 4]];
  const OPS = [['Aᵀ', () => transpose(A0), '× 1', 'Transpose: the value <b>stays</b>.', 'الـ transpose: القيمة <b>زي ما هي</b>.'],
    ['R₁ ↔ R₂', () => rowOp(A0, { t: 'swap', i: 0, j: 1 }), '× (−1)', 'Interchange two rows: only the <b>sign</b> changes.', 'بدّلت صفين: <b>الإشارة</b> بس بتتعكس.'],
    ['10R₁', () => rowOp(A0, { t: 'mul', i: 0, r: 10 }), '× 10', '<b>One</b> row times 10: the determinant times 10.', 'صف <b>واحد</b> في 10: المحدد في 10.'],
    ['R₁ + 10R₂', () => rowOp(A0, { t: 'add', i: 0, j: 1, r: 10 }), '× 1', 'Add a multiple of another row: <b>no change</b>.', 'جمعت مضاعف صف تاني: <b>مفيش تغيير</b>.'],
    ['10A', () => scale(10, A0), '× 10²', 'The <b>whole</b> 2×2 matrix times 10: both rows give a 10, so ' + '10² = 100.', 'المصفوفة <b>كلها</b> في 10: كل صف بيطلّع 10، يعني 100.'],
    ['A²', () => times(A0, A0), 'square', 'A power of the matrix: the same power of the determinant, <b>(−2)² = 4</b>.', 'المصفوفة تربيع: المحدد كمان تربيع، يعني 4.'],
    ['A⁻¹', () => inverse(A0), '1 / |A|', 'The inverse: <b>one over</b> the determinant.', 'المعكوس: <b>مقلوب</b> المحدد.']];
  function Ops({ ar }) {
    const [k, setK] = useState(0), B = OPS[k][1](), d0 = det(A0), d1 = det(B);
    return html`<${Frame} ar=${ar} en=${OPS[k][3]} art=${OPS[k][4]}><div className="lav5-two"><${Chips} items=${OPS.slice(0, 4).map(o => o[0])} on=${k} pick=${setK} label="Operation on the rows" /><${Chips} items=${OPS.slice(4).map(o => o[0])} on=${k - 4} pick=${j => setK(j + 4)} label="Operation on the matrix" /></div>
      <${Line}><${Matrix} m=${A0} kind="v" size=${19} w=${30} /><${Op}>→</${Op}><${Matrix} m=${B} kind="v" size=${19} w=${34} cells=${Object.fromEntries([0, 1].flatMap(i => [0, 1].filter(j => !K.eq(B[i][j], A0[i][j])).map(j => [i + ',' + j, 'k'])))} /></${Line}>
      <${Cells} items=${[['before', str(d0)], ['effect', OPS[k][2], 'k'], ['after', nh(d1), 'g']]} /></${Frame}>`;
  }

  /* ── section 7: reduction to triangular form ── */
  const TR = [['Example 4', [[1, -3, -4, -2], [-1, 4, 3, 4], [2, -5, 1, 8], [0, 1, 0, -1]], [
      ['Goal: zeros <b>below</b> the main diagonal.', 'الهدف: أصفار <b>تحت</b> القطر الرئيسي.'],
      ['Column 1: use the 1 on top. Adding multiples changes nothing.', 'العمود الأول: اشتغل بالـ 1 اللي فوق. جمع المضاعفات مابيغيرش المحدد.', [{ t: 'add', i: 1, j: 0, r: 1 }, { t: 'add', i: 2, j: 0, r: -2 }]],
      ['Column 2: use the new 1 in row 2.', 'العمود التاني: اشتغل بالـ 1 الجديد في الصف التاني.', [{ t: 'add', i: 2, j: 1, r: -1 }, { t: 'add', i: 3, j: 1, r: -1 }]],
      ['Take the common factor <b>10</b> out of row 3. It stays in front.', 'طلّع <b>10</b> عامل مشترك من الصف التالت، وبيفضل بره.', [{ t: 'mul', i: 2, r: '1/10' }], 10],
      ['Column 3: one more. Now it is upper triangular.', 'العمود التالت: خطوة كمان. بقت upper triangular.', [{ t: 'add', i: 3, j: 2, r: -1 }]]]],
    ['Example 1', [[2, 3, 5, 7], [0, 0, 3, 4], [0, 4, 1, 0], [0, 0, 0, -1]], [
      ['The 4 in row 3 spoils the triangle.', 'الـ 4 اللي في الصف التالت هي اللي بوّظت المثلث.'],
      ['Interchange rows 2 and 3: a factor <b>−1</b> goes in front.', 'بدّل الصف التاني مع التالت: بيطلع بره معامل <b>سالب واحد</b>.', [{ t: 'swap', i: 1, j: 2 }], -1]]]];
  const TRS = TR.map(([, A0, list]) => { let A = Mx(A0), f = Q(1); const out = list.map(([en, ar, ops = [], fac]) => { ops.forEach(o => { A = rowOp(A, o); }); if (fac) f = mul(f, fac); return { en, ar, A, f, op: fac && ops[0].t === 'mul' ? 'take ' + fac + ' out of R₃' : ops.map(opText).join(',&nbsp; '), ch: ops.flatMap(o => o.t === 'swap' ? [o.i, o.j] : [o.i]) }; });
    const dg = A.map((r, i) => r[i]), v = mul(f, dg.reduce((a, x) => mul(a, x), Q(1)));
    return out.concat([{ en: `Multiply the diagonal, and the factor in front: <b>${str(f)} · ${dg.map(par).join(' · ')} = ${str(v)}</b>.`, ar: `اضرب القطر والمعامل اللي بره: ${b(`${str(f)} · ${dg.map(par).join(' · ')} = ${str(v)}`)}.`, A, f, op: '', ch: [], end: 1 }]); });
  function Triangle({ ar }) {
    const [k, setK] = useState(0);
    return html`<${Steps} ar=${ar} ms=${4200} steps=${TRS[k]} top=${html`<${Chips} items=${TR.map(e => e[0])} on=${k} pick=${setK} label="Example" />`} draw=${st => html`<div>
      <${Line}>${!K.eq(st.f, 1) && html`<${Op}>${str(st.f)} ·</${Op}>`}<${Matrix} m=${st.A} kind="v" size=${17} w=${36} rows=${st.ch} cells=${Object.fromEntries(st.A.flatMap((r, i) => r.map((a, j) => [i, j, a])).filter(([i, j, a]) => st.end ? i === j : i > j && K.isZ(a)).map(([i, j]) => [i + ',' + j, 'g']))} /></${Line}>
      <${Txt} s=${st.op ? `<b>${st.op}</b>` : st.end ? '<b>triangular: multiply the diagonal</b>' : 'the given determinant'} />
      <${Cells} items=${[['in front', str(st.f), K.eq(st.f, 1) ? '' : 'k'], ['this determinant', str(det(st.A))], ['front × it', str(mul(st.f, det(st.A))), 'g']]} /></div>`} />`;
  }

  /* ── section 10: the determinant as a function of x; an entry is a list of coefficients [c0, c1, c2] ── */
  const EQ = [['a', [[[6], [2]], [[3], [0, 1]]], [1]], ['f', [[[-1, 1], [4]], [[1], [2, 1]]], [2, -3]], ['k', [[[1, 0, 1], [0, 1]], [[0, -3, 1], [-2, 1]]], [1, -2]], ['c', [[[8], [6], [4]], [[0, 1], [5], [5]], [[7], [0, 1], [-2, 1]]], [1, 5]]];
  const ev = (p, x) => p.reduceRight((a, c) => add(mul(a, x), c), Q(0)), dx = (m, x) => det(m.map(r => r.map(p => ev(p, x))));
  const ptxt = p => { let s = ''; for (let i = p.length - 1; i >= 0; i--) { const c = p[i]; if (!c) continue; s += (s ? (c < 0 ? ' − ' : ' + ') : c < 0 ? '−' : '') + (Math.abs(c) === 1 && i ? '' : Math.abs(c)) + (i ? '<i>x</i>' : '') + (i > 1 ? `<sup>${i}</sup>` : ''); } return s || '0'; };
  function DetX({ ar }) {
    const [k, setK] = useState(1), [h, setH] = useState(-1), [, m, roots] = EQ[k], x = Q(h % 2 ? h + '/2' : h / 2), v = dx(m, x), z = K.isZ(v), f = t => { const n = m.map(r => r.map(p => p.reduceRight((a, c) => a * t + c, 0))), d2 = (a, c, d, e) => a * e - c * d; return n.length === 2 ? d2(n[0][0], n[0][1], n[1][0], n[1][1]) : n[0][0] * d2(n[1][1], n[1][2], n[2][1], n[2][2]) - n[0][1] * d2(n[1][0], n[1][2], n[2][0], n[2][2]) + n[0][2] * d2(n[1][0], n[1][1], n[2][0], n[2][1]); };
    return html`<${Frame} ar=${ar} en=${z ? `At x = <b>${str(x)}</b> the determinant is 0: this is a <b>root</b> of the equation. ${roots.length > 1 ? 'There are two roots; find the other one.' : 'It is the only root.'}` : `At x = ${str(x)} the determinant is ${str(v)}, not 0. Move x until the point lies on the x-axis ‡.`}
      art=${z ? `عند ${b('x = ' + str(x))} المحدد بصفر، يعني ده <b>حل</b> للمعادلة. ${roots.length > 1 ? 'فيه حلين، دوّر على التاني.' : 'وهو الحل الوحيد.'}` : `عند ${b('x = ' + str(x))} المحدد بيساوي ${b(str(v))} مش صفر. حرّك x لحد ما النقطة تقف على محور x ‡.`}>
      <${Chips} items=${EQ.map(e => 'Sheet 6 ' + e[0])} on=${k} pick=${setK} label="Equation" />
      <${Line}><${Matrix} m=${m.map(r => r.map(ptxt))} kind="v" size=${15} w=${30} /><${Op}>= 0</${Op}></${Line}>
      <${Plot} x=${[-5, 7]} y=${[-13, 13]} h=${140} xt=${[-4, -2, 2, 4, 6]} yt=${[-10, 10]} yl="" label="The value of the determinant for every x" draw=${g => html`<g>${g.curve(f)}${roots.map(r => html`<g key=${r}>${g.dot(r, 0, { c: 'y', r: 3.5 })}</g>`)}${g.dot(K.val(x), Math.max(-12.5, Math.min(12.5, K.val(v))), { c: z ? 'g' : 'r', r: 7 })}</g>`} />
      <${Slide} label="<i>x</i>" val=${str(x)} min=${-10} max=${14} v=${h} set=${setH} /></${Frame}>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'la-cross': Cross, 'la-expand': Expand, 'la-diagrule': Diag, 'la-cofactor': Cofactor, 'la-area': Area, 'la-ops': Ops, 'la-triangle': Triangle, 'la-detx': DetX });
})();

/* ── part L6 ── */
// Linear Algebra visuals, Lecture 6 (Cramer's rule): a mixed system arranged step by step, the constants moving from column to column, two lines whose crossing point is (Dx/D, Dy/D),
// what happens when D becomes 0 (drawing ours ‡), the book's Gauss-Jordan example, and the operations count. Built on window.LAKIT (figs-0.js).
// Everything is computed with exact fractions from the coefficients; the systems are the lecture's, the sheet's, the finals' and the book's.
(function () {
  const { useState } = React;
  const { html } = window.FIGKIT, K = window.LAKIT;
  const { Q, add, sub, mul, div, neg, sgn, str, nh, det, swapCol, rowOp, opText, Mx, Matrix, Line, Op, Txt, Cells, Chips, Slide, Steps, Frame, Plot } = K;
  const CSS = `
.lav6-eq{ display:grid; gap:4px; margin:0 auto 6px; width:max-content; max-width:100%; } .lav6-eq > div{ font:500 17px/1.5 var(--body); white-space:nowrap; padding:1px 10px; border-radius:6px; background:var(--paper); border:1.5px solid var(--line); text-align:center; }
.lav6-eq i{ font-family:"STIX Two Math", Georgia, serif; font-size:1.08em; } .lav6-eq b.lav6-mv{ color:var(--pen); } .lav6-eq b.lav6-z{ color:var(--ok); }
.lav6-bars{ display:grid; gap:8px; margin:8px 0; } .lav6-bars > div{ font-size:.86rem; line-height:1.3; } .lav6-bars span{ display:block; height:16px; border-radius:4px; margin-top:3px; transition:width .4s; min-width:3px; }
`;
  if (!document.getElementById('lav6-css')) { const s = document.createElement('style'); s.id = 'lav6-css'; s.textContent = CSS; document.head.appendChild(s); }
  const b = s => `<bdi dir="ltr">${s}</bdi>`;

  /* ── section 5: arrange first. An equation = [terms left, terms right], a term = [name or '', coefficient] in the order of the paper ── */
  const SY = [
    { n: 'Sheet 7, no. 3', u: ['a', 'b', 'c'], e: [[[['a', 3], ['b', -1], ['c', -5]], [['', 22]]], [[['c', 4]], [['', -12], ['a', -1], ['b', -2]]], [[['a', 2], ['', -19]], [['b', 6], ['c', 3]]]] },
    { n: 'Lecture', u: ['x', 'y', 'z'], e: [[[['x', 1], ['y', 1], ['z', 1]], [['', 6]]], [[['y', 1], ['z', 3]], [['', 11]]], [[['x', 1], ['z', 1]], [['y', 2]]]] },
    { n: 'Sheet 7, no. 9', u: ['b', 'c', 'd'], e: [[[['', -19]], [['b', 4], ['c', -5], ['d', 9]]], [[['d', 1], ['b', 6]], [['', 9], ['c', 2]]], [[['c', 3], ['b', -2], ['d', 8]], [['', -28]]]] }];
  const term = ([n, c], first, cls) => { const a = Math.abs(c), s = `${c < 0 ? '−' : first ? '' : '+'}${first || c < 0 && first ? '' : ' '}${n ? (a === 1 ? '' : a) + `<i>${n}</i>` : a}`; return (first ? '' : ' ') + (cls ? `<b class="${cls}">${s}</b>` : s); };
  const side = l => l.length ? l.map((t, i) => term(t, i === 0, t[2])).join('') : '0';
  const flipped = ([l, r]) => l.every(t => !t[0]) && r.every(t => t[0]) ? [r, l] : [l, r];   // −19 = 4b − ... is read as 4b − ... = −19
  const coefs = (u, e, [l, r] = flipped(e)) => ({ a: u.map(n => l.concat(r.map(([m, c]) => [m, -c])).filter(t => t[0] === n).reduce((s, t) => s + t[1], 0)), c: r.concat(l.map(([m, c]) => [m, -c])).filter(t => !t[0]).reduce((s, t) => s + t[1], 0) });
  const moved = (e, [l, r] = flipped(e)) => [l.filter(t => t[0]).concat(r.filter(t => t[0]).map(([n, c]) => [n, -c, 'lav6-mv'])), r.filter(t => !t[0]).concat(l.filter(t => !t[0]).map(([n, c]) => ['', -c, 'lav6-mv']))];
  function Arrange({ ar }) {
    const [k, setK] = useState(0), S = SY[k], C = S.e.map(e => coefs(S.u, e));
    const steps = [{ en: 'As the paper writes it: unknowns and numbers on both sides, in any order.', ar: 'زي ما الورقة كاتباها: مجاهيل وأرقام على الناحيتين وبأي ترتيب.' },
      { en: 'All unknowns to the <b>left</b>, the number alone on the <b>right</b>. A term that crosses the = sign <b>changes its sign</b> (red).', ar: 'كل المجاهيل <b>شمال</b> والرقم لوحده <b>يمين</b>. أي حد يعدّي علامة اليساوي <b>إشارته تتعكس</b> (بالأحمر).' },
      { en: `The <b>same order</b> in every equation: ${S.u.join(', ')}. A missing unknown gets the coefficient <b>0</b>.`, ar: `<b>نفس الترتيب</b> في كل المعادلات: ${b(S.u.join(', '))}. والمجهول الناقص معامله <b>صفر</b>.` },
      { en: 'Now read off the coefficients and the constants, with their signs.', ar: 'دلوقتي انقل المعاملات والثوابت بإشاراتها.' }];
    return html`<${Steps} ar=${ar} ms=${4600} steps=${steps} top=${html`<${Chips} items=${SY.map(s => s.n)} on=${k} pick=${setK} label="System" />`} draw=${(st, i) => html`<div style=${{ minHeight: '118px' }}>
      ${i < 3 ? html`<div className="lav6-eq">${S.e.map((e, j) => { const [l, r] = i === 0 ? e : i === 1 ? moved(e) : [S.u.map((n, q) => [n, C[j].a[q]]), [['', C[j].c]]]; return html`<div key=${j} dangerouslySetInnerHTML=${{ __html: (i === 2 ? l.map((t, q) => t[1] === 0 ? `${q ? ' + ' : ''}<b class="lav6-z">0<i>${t[0]}</i></b>` : term(t, q === 0)).join('') : side(l)) + ' = ' + side(r) }}></div>`; })}</div>`
        : html`<${Line}><${Matrix} m=${C.map(c => c.a)} size=${18} w=${32} rows=${[0, 1, 2]} /><${Matrix} m=${S.u.map(n => ['<i>' + n + '</i>'])} size=${18} /><${Op}>=</${Op}><${Matrix} m=${C.map(c => [c.c])} size=${18} cols=${{ 0: 'g' }} /></${Line}>`}</div>`} />`;
  }

  /* ── section 4: the constants walk through the columns ── */
  const SW = [['Lecture 2×2', ['x', 'y'], [[2, -1], [1, 1]], [5, 4]], ['Lecture 3×3', ['x', 'y', 'z'], [[1, 1, 1], [0, 1, 3], [1, -2, 1]], [6, 11, 0]], ['Final 23/24', ['x', 'y', 'z'], [[5, 3, 4], [4, -6, -6], [6, 0, 1]], [-3, 6, -3]], ['Final 25/26', ['x', 'y', 'z'], [[1, 2, 3], [2, 3, 1], [3, 1, 2]], [9, 8, 10]], ['Book circuit', ['i₁', 'i₂', 'i₃'], [[5, -2, -3], [-2, 4, -1], [-3, -1, 6]], [10, 4, -2]]];
  const ORD = [['first', 'الأول'], ['second', 'التاني'], ['third', 'التالت']];
  function Swap({ ar }) {
    const [k, setK] = useState(1), [c0, setC] = useState(0), [, u, A, B] = SW[k], c = Math.min(c0, u.length), j = c - 1, m = c ? swapCol(A, j, B) : A, D = det(A), d = det(m);
    return html`<${Frame} ar=${ar} en=${c ? `The constants stand in the <b>${ORD[j][0]}</b> column, the other columns stay. ${u[j]} = ${str(d)} ÷ ${K.par(D)} = <b>${str(div(d, D))}</b>.` : `D holds only the coefficients: D = <b>${str(D)}</b>, not 0, so there is one solution. Now press Δ${u[0]}.`}
      art=${c ? `الثوابت واقفة في العمود <b>${ORD[j][1]}</b> وباقي الأعمدة زي ما هي. الناتج: ${b(`${u[j]} = ${str(d)} ÷ ${K.par(D)} = ${str(div(d, D))}`)}.` : `الـ D فيها المعاملات بس، وقيمتها ${b(str(D))} مش صفر، يبقى فيه حل واحد. دوس على ${b('Δ' + u[0])}.`}>
      <${Chips} items=${SW.map(s => s[0])} on=${k} pick=${v => { setK(v); setC(0); }} label="System" />
      <${Line}><${Matrix} m=${m} kind="v" size=${18} w=${34} cols=${c ? { [j]: 'g' } : []} /><${Op}>= ${str(d)}</${Op}><span style=${{ width: '8px' }}></span><${Matrix} m=${B.map(v => [v])} size=${18} cols=${{ 0: 'g' }} label="Constants" /></${Line}>
      <${Chips} items=${['D'].concat(u.map(n => 'Δ' + n))} on=${c} pick=${setC} label="Determinant" />
      <${Cells} n=${u.length} items=${u.map((n, q) => { const v = det(swapCol(A, q, B)); return [`${n} = ${str(v)} / ${str(D)}`, nh(div(v, D)), q === j ? 'g' : '']; })} /></${Frame}>`;
  }

  /* ── section 3: two lines; the crossing point is the solution ── */
  function Lines({ ar }) {
    const [c, setC] = useState([5, 4]), A = [[2, -1], [1, 1]], D = det(A), dx = det(swapCol(A, 0, c)), dy = det(swapCol(A, 1, c)), x = div(dx, D), y = div(dy, D);
    return html`<${Frame} ar=${ar} en=${`Every equation is a line, and the solution is the point on <b>both</b> lines: (${str(x)}, ${str(y)}). Move the constants: D stays ${str(D)}, only Dx and Dy change ‡.`} art=${`كل معادلة خط، والحل هو النقطة اللي على <b>الخطين</b>: ${b(`(${str(x)}, ${str(y)})`)}. حرّك الثوابت: D ثابتة، واللي بيتغير Dx و Dy بس ‡.`}>
      <${Plot} x=${[-4, 7]} y=${[-5, 7]} h=${168} xt=${[-2, 2, 4, 6]} yt=${[-4, -2, 2, 4, 6]} label=${`Lines 2x − y = ${c[0]} and x + y = ${c[1]} meeting at (${str(x)}, ${str(y)})`} draw=${g => html`<g>${g.line(2, -1, c[0], { c: 'k' })}${g.line(1, 1, c[1], { c: 'g' })}${g.dot(K.val(x), K.val(y), { c: 'r', r: 6.5 })}</g>`} />
      <${Slide} label="<i>2x − y</i> =" val=${str(c[0])} min=${-3} max=${8} v=${c[0]} set=${v => setC([v, c[1]])} /><${Slide} label="<i>x + y</i> =" val=${str(c[1])} min=${-2} max=${6} v=${c[1]} set=${v => setC([c[0], v])} />
      <${Cells} items=${[['D', str(D)], [`x = ${str(dx)} / ${str(D)}`, nh(x), 'k'], [`y = ${str(dy)} / ${str(D)}`, nh(y), 'k']]} /></${Frame}>`;
  }

  /* ── section 9: D goes to 0 ── */
  function DZero({ ar }) {
    const [s, setS] = useState(0), [h, setH] = useState(1), r = s ? 6 : 8, k = Q(h % 2 ? h + '/2' : h / 2), A = [[1, 1], [k, 2]], B = [3, r], D = det(A), z = K.isZ(D), x = z ? null : div(det(swapCol(A, 0, B)), D), y = z ? null : div(det(swapCol(A, 1, B)), D);
    return html`<${Frame} ar=${ar} en=${!z ? `D = 2 − k = <b>${str(D)}</b>, not 0: the lines cross once, at (${str(x)}, ${str(y)}). Now move k to 2.` : s ? 'D = 0 and the second equation is <b>the same line twice</b>: infinitely many solutions ‡.' : 'D = 0 and the lines are <b>parallel</b>: no common point, so no solution ‡.'}
      art=${!z ? `هنا ${b('D = 2 − k = ' + str(D))} مش صفر: الخطين بيتقاطعوا مرة واحدة عند ${b(`(${str(x)}, ${str(y)})`)}. حرّك k لحد 2.` : s ? 'المحدد بصفر، والمعادلة التانية هي <b>نفس الخط</b>: حلول لا نهائية ‡.' : 'المحدد بصفر، والخطين <b>متوازيين</b>: مفيش نقطة مشتركة، يعني مفيش حل ‡.'}>
      <${Chips} items=${['kx + 2y = 8', 'kx + 2y = 6']} on=${s} pick=${setS} label="Second equation" />
      <${Plot} x=${[-5, 7]} y=${[-3, 7]} h=${168} xt=${[-4, -2, 2, 4, 6]} yt=${[-2, 2, 4, 6]} label="The line x + y = 3 and the second line" draw=${g => html`<g>${g.line(1, 1, 3, { c: 'k', w: z && s ? 7 : 2.8 })}${g.line(K.val(k), 2, r, { c: 'g' })}${!z && html`<g>${Math.abs(K.val(x)) < 5 && g.dot(K.val(x), K.val(y), { c: 'r', r: 6.5 })}</g>`}</g>`} />
      <${Slide} label="<i>k</i>  (first line: x + y = 3)" val=${str(k)} min=${-2} max=${8} v=${h} set=${setH} />
      <${Cells} items=${[['D = 2 − k', str(D), z ? 'r' : 'g'], ['solutions', z ? (s ? 'infinitely many' : 'none') : 'one'], ['Cramer', z ? 'cannot divide' : 'works', z ? 'r' : 'g']]} /></${Frame}>`;
  }

  /* ── section 11: the book's Gauss-Jordan example ── */
  const GJ0 = [[2, -4, 1, -9], [4, 2, -3, 17], [1, -1, 5, -11]];
  const GJ = [
    { en: 'Coefficients and constants in one matrix. The line stands for the = signs.', ar: 'المعاملات والثوابت في مصفوفة واحدة، والخط مكان علامات اليساوي.', o: [] },
    { en: 'Zeros under the 2 of column 1.', ar: 'أصفار تحت الـ 2 في العمود الأول.', o: [{ t: 'add', i: 1, j: 0, r: -2 }, { t: 'add', i: 2, j: 0, r: '-1/2' }] },
    { en: 'A zero under the 10. It is a triangle: <b>Gaussian elimination</b> is finished, and row 3 says 5x₃ = −10.', ar: 'صفر تحت الـ 10. بقت مثلث: كده <b>Gaussian elimination</b> خلصت، والصف التالت بيقول ' + b('5x₃ = −10') + '.', o: [{ t: 'add', i: 2, j: 1, r: '-1/10' }] },
    { en: '<b>Gauss-Jordan</b> goes on: zeros above the 5 of column 3.', ar: 'أما <b>Gauss-Jordan</b> فبتكمل: أصفار فوق الـ 5 في العمود التالت.', o: [{ t: 'add', i: 0, j: 2, r: '-1/5' }, { t: 'add', i: 1, j: 2, r: 1 }] },
    { en: 'A zero above the 10 of column 2 (2/5 is the book’s 4/10). Only the diagonal is left.', ar: 'صفر فوق الـ 10 في العمود التاني (الـ ' + b('2/5') + ' هي ' + b('4/10') + ' بتاعة الكتاب). فضل القطر بس.', o: [{ t: 'add', i: 0, j: 1, r: '2/5' }] },
    { en: 'Divide each row by its diagonal element and read off: x₁ = 3/2, x₂ = 5/2, x₃ = −2.', ar: 'اقسم كل صف على عنصر القطر بتاعه واقرا الحل: ' + b('3/2, 5/2, −2') + '.', o: [{ t: 'mul', i: 0, r: '1/2' }, { t: 'mul', i: 1, r: '1/10' }, { t: 'mul', i: 2, r: '1/5' }] }];
  { let A = Mx(GJ0); GJ.forEach(s => { s.o.forEach(o => { A = rowOp(A, o); }); s.A = A; }); }
  const Gauss = ({ ar }) => html`<${Steps} ar=${ar} ms=${4600} steps=${GJ} draw=${(st, i) => html`<div style=${{ minHeight: '168px' }}>
      <${Line}><${Matrix} m=${st.A} bar=${3} size=${18} w=${36} rows=${st.o.map(o => o.i)} cells=${Object.fromEntries(st.A.flatMap((r, p) => r.map((a, q) => [p, q, a])).filter(([p, q, a]) => q < 3 && p !== q && K.isZ(a)).map(([p, q]) => [p + ',' + q, 'g']))} /></${Line}>
      <${Txt} s=${st.o.length ? `<b>${st.o.map(opText).join(',&nbsp; ')}</b>` : 'the augmented matrix'} />
      <${Cells} items=${['x₁', 'x₂', 'x₃'].map((n, p) => [n, i === 5 ? nh(st.A[p][3]) : i >= 2 && p === 2 ? '−10 / 5' : '?', i === 5 ? 'g' : ''])} /></div>`} />`;

  /* ── section 12: how many multiplications and divisions ── */
  function Count({ ar }) {
    const [n, setN] = useState(3), f = Array.from({ length: n }, (_, i) => i + 1).reduce((a, x) => a * x, 1), cr = n * n * f, ga = (n ** 3 - n) / 3 + n * n, w = v => 100 * Math.log10(v) / Math.log10(100 * 3628800), sp = v => String(v).replace(/\B(?=(\d{3})+$)/g, ' ');
    return html`<${Frame} ar=${ar} en=${`For ${n} equations Cramer’s rule needs about <b>${sp(cr)}</b> operations, Gauss elimination <b>${sp(ga)}</b>. ${n < 4 ? 'For an exam system both are fine.' : 'Every new equation makes the gap much bigger.'} (Each step of a bar is a power of 10.)`} art=${`لعدد ${n} معادلات، قانون Cramer محتاج حوالي ${b(sp(cr))} عملية، و Gauss محتاجة ${b(sp(ga))}. ${n < 4 ? 'في الامتحان الاتنين كويسين.' : 'كل معادلة زيادة بتوسّع الفرق أوي.'} (طول العمود بأسس العشرة.)`}>
      <div className="lav6-bars"><div>Cramer: about n² × n! = <b>${sp(cr)}</b><span style=${{ width: w(cr) + '%', background: 'var(--pen)' }}></span></div><div>Gauss: n³/3 + n² − n/3 = <b>${sp(ga)}</b><span style=${{ width: w(ga) + '%', background: 'var(--ok)' }}></span></div></div>
      <${Slide} label="equations <i>n</i>" val=${n} min=${2} max=${10} v=${n} set=${setN} /></${Frame}>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'la-arrange': Arrange, 'la-swap': Swap, 'la-lines': Lines, 'la-dzero': DZero, 'la-gauss': Gauss, 'la-count': Count });
})();

/* ── part L7 ── */
// Linear Algebra visuals, Lecture 7 (higher order linear DEs with constant coefficients): the characteristic equation machine, name the case, what each case looks like,
// the constants of an initial-value problem step by step, a boundary-value problem, roots on the complex plane for higher orders, and why y_c disappears in the non-homogeneous DE.
// Roots, cases, solutions and curves are computed from the coefficients; the examples are the lecture's, the sheets', the book's or an exam's.
(function () {
  const { useState } = React;
  const { html, Cap } = window.FIGKIT;
  const { T, Chips, Slide, Steps, Plot, Op, Q, div, str, val } = window.LAKIT;
  const CSS = `
.lav7-q{ text-align:center; font-size:1.02rem; line-height:1.6; margin:2px 0 6px; min-height:28px; }
.lav7-st{ display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:7px; margin-bottom:6px; } .lav7-st > div{ border:1.5px solid var(--line); border-radius:9px; background:var(--paper); display:grid; grid-template-columns:30px 1fr 30px; align-items:center; text-align:center; padding:2px; }
.lav7-st b{ font:700 .86rem/1.15 var(--body); white-space:nowrap; } .lav7-st b i{ display:block; font-size:12px; color:var(--graphite); font-weight:600; }
.lav7-st button{ min-height:38px; border:0; border-radius:7px; background:color-mix(in srgb, var(--lak) 14%, transparent); color:var(--ink); font:800 17px/1 var(--body); padding:0; cursor:pointer; } .lav7-st button:disabled{ opacity:.35; }
.lav7-rw{ display:grid; grid-template-columns:66px 1fr; gap:6px; align-items:center; border-top:1px solid var(--line); padding:4px 0; min-height:29px; font-size:.96rem; line-height:1.45; } .lav7-rw > b{ font:700 12px/1.25 var(--body); color:var(--graphite); } .lav7-rw > span{ text-align:center; min-width:0; } .lav7-rw.lav7-k{ background:color-mix(in srgb, var(--lak) 12%, transparent); border-radius:7px; }
.lav7-bt{ display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:6px; margin:6px 0; } .lav7-bt button{ font:600 .82rem/1.2 var(--body); min-height:44px; padding:4px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; } .lav7-bt button.lav7-ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 14%, var(--paper)); } .lav7-bt button.lav7-no{ border-color:var(--pen); background:color-mix(in srgb, var(--pen) 12%, var(--paper)); }
.lav7-pn{ min-height:112px; } .lav7-p2{ min-height:84px; }
.lav7-g4{ display:grid; grid-template-columns:62px repeat(3, minmax(0,1fr)); border:1.5px solid var(--line); border-radius:9px; overflow:hidden; background:var(--paper); margin-top:6px; } .lav7-g4 > span{ text-align:center; padding:5px 2px; font:600 .92rem/1.35 var(--body); border-top:1px solid var(--line); font-variant-numeric:tabular-nums; } .lav7-g4 > span:nth-child(-n+4){ border-top:0; color:var(--graphite); font-size:.84rem; } .lav7-g4 > span.lav7-s{ border-top:2px solid var(--ink); font-weight:800; } .lav7-g4 > span.lav7-z{ color:var(--ok); }
.lav7-vd{ text-align:center; font:700 .95rem/1.4 var(--body); margin:6px 0 0; min-height:24px; } .lav7-vd.lav7-g{ color:var(--ok); } .lav7-vd.lav7-r{ color:var(--pen); }
`;
  if (!document.getElementById('lav7-css')) { const s = document.createElement('style'); s.id = 'lav7-css'; s.textContent = CSS; document.head.appendChild(s); }
  const Eq = ({ s }) => html`<div className="lav7-q">${T(s)}</div>`;
  const Row = ({ h, s, k }) => html`<div className=${'lav7-rw' + (k ? ' lav7-k' : '')}><b>${T(h)}</b><span>${T(s)}</span></div>`;
  // three numbers with − and + buttons
  const Dial = ({ items }) => html`<div className="lav7-st" style=${{ gridTemplateColumns: `repeat(${items.length}, minmax(0,1fr))` }}>${items.map(([n, v, set, lo, hi, step = 1]) => html`<div key=${n}><button disabled=${v <= lo} onClick=${() => set(v - step)} aria-label=${'less ' + n}>−</button><b><i>${n}</i>${String(v).replace('-', '−')}</b><button disabled=${v >= hi} onClick=${() => set(v + step)} aria-label=${'more ' + n}>+</button></div>`)}</div>`;

  /* ── the solver: a λ² + b λ + c = 0, exact answers written as MathML ── */
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
  const mn = n => `<mn>${n}</mn>`, mi = s => `<mi>${s}</mi>`, mo = s => `<mo>${s}</mo>`, neg = '<mo form="prefix">−</mo>', row = s => `<mrow>${s}</mrow>`, fr = (a, b) => `<mfrac>${row(a)}${row(b)}</mfrac>`, MM = s => `<math>${s}</math>`;
  const PR = s => `<mo class="tml-prime" lspace="0em" rspace="0em">${s}</mo>`;
  const sup = s => `<msup>${mi('e')}${row(s)}</msup>`, ck = k => `<msub>${mi('c')}${mn(k)}</msub>`, X = mi('x'), pa = s => `<mo stretchy="false" lspace="0" rspace="0">(</mo>${s}<mo stretchy="false" lspace="0" rspace="0">)</mo>`;
  const surd = (S, m, bare) => m === 1 ? (S === 1 && bare ? '' : mn(S)) : (S === 1 ? '' : mn(S)) + `<msqrt>${mn(m)}</msqrt>`;
  function solve(a, b, c) {
    const D = b * b - 4 * a * c; let m = Math.abs(D), S = 1; for (let k = Math.floor(Math.sqrt(m)); k > 1; k--) if (m % (k * k) === 0) { S = k; m /= k * k; break; }
    if (D === 0) { S = 0; m = 1; } const g = gcd(gcd(-b, S), 2 * a) || 1, P = -b / g, R = 2 * a / g; S /= g; if (Object.is(P, -0)) return solve2(a, b, c, D, 0, S, R, m); return solve2(a, b, c, D, P, S, R, m); }
  const rat = q => { q = Q(q); const n = Math.abs(q.n); return (q.n < 0 ? neg : '') + (q.d === 1 ? mn(n) : fr(mn(n), mn(q.d))); };
  const ex = q => { q = Q(q); if (q.n === 0) return ''; const n = Math.abs(q.n); return sup((q.n < 0 ? neg : '') + (n === 1 ? '' : mn(n)) + X + (q.d === 1 ? '' : mo('/') + mn(q.d))); };
  function solve2(a, b, c, D, P, S, R, m) {
    const kind = D > 0 ? 0 : D === 0 ? 1 : 2, over = s => R === 1 ? s : fr(s, mn(R)), num = P ? (P < 0 ? neg : '') + mn(Math.abs(P)) : '';
    if (kind === 0 && m === 1) { const l1 = Q((P + S)), l2 = Q((P - S)), r1 = div(l1, R), r2 = div(l2, R); return { D, kind, r: [val(r1), val(r2)], roots: rat(r1) + mo(',') + '<mspace width=".4em"/>' + rat(r2), sol: ck(1) + ex(r1) + mo('+') + ck(2) + ex(r2) }; }
    if (kind === 0) { const e = s => sup((P ? pa(num + mo(s) + surd(S, m)) : (s === '−' ? neg : '') + surd(S, m)) + X + (R === 1 ? '' : mo('/') + mn(R))); return { D, kind, r: [(P + S * Math.sqrt(m)) / R, (P - S * Math.sqrt(m)) / R], roots: over((P ? num : '') + mo('±') + surd(S, m)), sol: ck(1) + e('+') + mo('+') + ck(2) + e('−') }; }
    if (kind === 1) { const r = div(P, R); return { D, kind, r: [val(r), val(r)], roots: rat(r) + mo(',') + '<mspace width=".4em"/>' + rat(r), sol: ck(1) + ex(r) + mo('+') + ck(2) + X + ex(r) }; }
    const al = div(P, R), g = gcd(S, R), s = S / g, d = R / g, ang = '<mspace width=".15em"/>' + surd(s, m, true) + X + (d === 1 ? '' : mo('/') + mn(d)), in_ = ck(1) + mi('cos') + ang + mo('+') + ck(2) + mi('sin') + ang, be = (d === 1 ? surd(s, m, true) : fr(surd(s, m), mn(d))) + mi('i');
    return { D, kind, al: val(al), be: s * Math.sqrt(m) / d, roots: (al.n ? rat(al) : '') + mo('±') + be, sol: al.n ? ex(al) + pa(in_) : in_ }; }
  const term = (k, u, first) => k === 0 ? '' : (first ? k < 0 ? neg : '' : mo(k < 0 ? '−' : '+')) + (Math.abs(k) === 1 && u ? '' : mn(Math.abs(k))) + u;
  const poly = (a, b, c, u) => { const f = [[a, u[0]], [b, u[1]], [c, u[2]]].filter(x => x[0]); return f.map((x, i) => term(x[0], x[1], i === 0)).join('') + mo('=') + mn(0); };
  const DE = (a, b, c) => MM(poly(a, b, c, [`<msup>${mi('y')}${PR('″')}</msup>`, `<msup>${mi('y')}${PR('′')}</msup>`, mi('y')])), CE = (a, b, c) => MM(poly(a, b, c, [`<msup>${mi('λ')}${mn(2)}</msup>`, mi('λ'), '']));
  const CASE = [['real and distinct', 'حقيقيين مختلفين'], ['repeated', 'متكررين'], ['complex conjugate', 'complex']];
  const YS = s => MM(mi('y') + mo('=') + s);
  const sgnD = D => String(D).replace('-', '−') + (D > 0 ? ' &gt; 0' : D < 0 ? ' &lt; 0' : '');

  /* 1. the machine */
  const Machine = ({ ar }) => { const [v, set] = useState([1, 5, 6]), [a, b, c] = v, s = solve(a, b, c), put = i => n => set(v.map((x, j) => j === i ? n : x));
    const vx = -b / (2 * a), f = x => a * x * x + b * x + c, vy = f(vx), half = Math.max(2.5, s.kind === 0 ? Math.abs(s.r[0] - s.r[1]) : 0), top = Math.max(4, f(vx + half * .9), vy + 3), lo = Math.min(-2, vy * 1.15 - 1);
    const x0 = Math.min(vx - half, -.6), x1 = Math.max(vx + half, .6);
    const cap = [['The parabola cuts the λ-axis <b>twice</b>: two real roots, two exponentials.', 'المنحنى بيقطع محور λ <b>مرتين</b>: جذرين حقيقيين، يعني اتنين exponentials.'], ['It only <b>touches</b> the axis: one root twice, so the second solution gets an <b>x</b>.', 'المنحنى <b>لمس</b> المحور بس: جذر واحد مرتين، فالحل التاني بياخد <b>x</b>.'], ['It never meets the axis: no real root. Complex pair, so <b>cos and sin</b>.', 'المنحنى مش بيقابل المحور: مفيش جذر حقيقي. زوج complex، يعني <b>cos و sin</b>.']][s.kind];
    return html`<figure className="fig"><div className="fig-stage"><div className="lak" dir="ltr">
      <${Dial} items=${[['a', a, put(0), 1, 9], ['b', b, put(1), -12, 12], ['c', c, put(2), -12, 30]]} />
      <${Eq} s=${DE(a, b, c)} />
      <${Plot} x=${[x0, x1]} y=${[lo, top]} h=${118} grid=${false} xl="λ" yl="" label="The graph of the characteristic polynomial" draw=${g => html`<g>${g.curve(f, { c: 'k' })}${s.kind < 2 && s.r.map((r, i) => html`<g key=${i}>${g.dot(r, 0, { c: 'r' })}</g>`)}</g>`} />
      <${Row} h="b² − 4ac" s=${sgnD(s.D)} /><${Row} h="roots λ" s=${MM(s.roots) + ' <small>' + CASE[s.kind][0] + '</small>'} /><${Row} h="solution" s=${YS(s.sol)} k=${true} /></div></div>
      <${Cap} en=${cap[0]} ar=${cap[1]} showAr=${ar} /></figure>`; };

  /* 2. name the case: ten equations of the lecture, the sheets, the book and the exams */
  const GAME = [[1, 5, 6], [1, 0, 9], [1, 2, 1], [1, 4, 13], [1, -9, 20], [1, -10, 25], [1, -2, -2], [9, 12, 29], [2, 0, -8], [4, 12, 9]];
  const Game = ({ ar }) => { const [i, setI] = useState(0), [p, setP] = useState({}), e = GAME[i], s = solve(...e), my = p[i], done = my != null, right = GAME.filter((g, j) => p[j] === solve(...g).kind).length, n = Object.keys(p).length;
    const cap = !done ? ['Only the sign of b² − 4ac matters. Tap the case.', 'إشارة <bdi dir="ltr">b² − 4ac</bdi> بس هي المهمة. دوس على الحالة.'] : my === s.kind ? [['Two roots, two exponentials.', 'جذرين، اتنين exponentials.'], ['The second solution has the extra <b>x</b>.', 'الحل التاني فيه الـ <b>x</b> الزيادة.'], ['The real part goes to e, the number next to i goes to cos and sin.', 'الجزء الحقيقي مع e، والرقم اللي جنب i مع cos و sin.']][s.kind] : [`No: b² − 4ac = ${sgnD(s.D)}, so the roots are ${CASE[s.kind][0]}.`, `لأ: الـ <bdi dir="ltr">b² − 4ac = ${sgnD(s.D)}</bdi>، يبقى الجذور ${CASE[s.kind][1]}.`];
    return html`<figure className="fig"><div className="fig-stage"><div className="lak" dir="ltr">
      <${Eq} s=${`<small>${i + 1} / ${GAME.length}</small> &nbsp; ` + DE(...e)} />
      <div className="lav7-bt">${CASE.map((x, j) => html`<button key=${j} aria-pressed=${String(my === j)} className=${!done ? '' : j === s.kind ? 'lav7-ok' : j === my ? 'lav7-no' : ''} onClick=${() => !done && setP(Object.assign({}, p, { [i]: j }))}>${x[0]}</button>`)}</div>
      <div className="lav7-pn">${done && html`<${Row} h="b² − 4ac" s=${sgnD(s.D)} /><${Row} h="roots λ" s=${MM(s.roots)} /><${Row} h="solution" s=${YS(s.sol)} k=${true} />`}</div>
      <div className="lav7-bt"><button disabled=${i === 0} onClick=${() => setI(i - 1)}>‹ previous</button><button onClick=${() => { setP({}); setI(0); }}>${right} / ${n} right, restart</button><button disabled=${i === GAME.length - 1} onClick=${() => setI(i + 1)}>next ›</button></div></div></div>
      <${Cap} en=${cap[0]} ar=${cap[1]} showAr=${ar} /></figure>`; };

  /* 3. what the solutions look like: choose the equation, change c1 and c2 */
  const LOOK = [{ n: '−2, −3', c: [1, 5, 6], en: 'Two negative roots: every solution dies out to 0, whatever the constants are.', ar: 'جذرين سالبين: كل الحلول بتنزل للصفر مهما كانت الثوابت.' }, { n: '−1, −1', c: [1, 2, 1], en: 'A repeated root: the x can push the curve up first, then the exponential wins.', ar: 'جذر متكرر: الـ x ممكن ترفع المنحنى الأول، وبعدين الـ exponential بتكسب.' }, { n: '±3i', c: [1, 0, 9], en: 'No real part, so e⁰ = 1: a wave that never dies.', ar: 'مفيش جزء حقيقي، يعني <bdi dir="ltr">e⁰ = 1</bdi>: موجة مش بتخلص.' }, { n: '−2 ± 3i', c: [1, 4, 13], en: 'The number 3 makes the wave, the real part −2 kills it.', ar: 'الرقم 3 بيعمل الموجة، والجزء الحقيقي <bdi dir="ltr">−2</bdi> بيطفيها.' }];
  const val2 = (s, c1, c2) => x => s.kind === 0 ? c1 * Math.exp(s.r[0] * x) + c2 * Math.exp(s.r[1] * x) : s.kind === 1 ? (c1 + c2 * x) * Math.exp(s.r[0] * x) : Math.exp(s.al * x) * (c1 * Math.cos(s.be * x) + c2 * Math.sin(s.be * x));
  const Look = ({ ar }) => { const [k, setK] = useState(0), [c, setC] = useState([1, 2]), e = LOOK[k], s = solve(...e.c), [a1, a2] = c;
    return html`<figure className="fig"><div className="fig-stage"><div className="lak" dir="ltr">
      <${Chips} items=${LOOK.map(x => x.n)} on=${k} pick=${setK} label="Choose the roots" />
      <${Eq} s=${DE(...e.c)} /><${Row} h="solution" s=${YS(s.sol)} k=${true} />
      <${Plot} x=${[0, 4]} y=${[-3.2, 3.2]} h=${136} xt=${[1, 2, 3]} yt=${[-2, 2]} label="The solution for the chosen constants" draw=${g => g.curve(val2(s, a1, a2), { c: 'k' })} />
      <${Dial} items=${[['c₁', a1, n => setC([n, a2]), -3, 3, .5], ['c₂', a2, n => setC([a1, n]), -3, 3, .5]]} /></div></div>
      <${Cap} en=${e.en} ar=${e.ar} showAr=${ar} /></figure>`; };

  /* 4. an initial-value problem: one point and one slope find the two constants */
  const IVP = [
    { n: 'lecture', q: "<math><mrow><msup><mi>y</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-sml-pad\">″</mo></msup><mo>−</mo><mn>4</mn><msup><mi>y</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-sml-pad\">′</mo></msup><mo>−</mo><mn>5</mn><mi>y</mi><mo>=</mo><mn>0</mn></mrow></math>", r: [5, -1], c: ['1/6', '5/6'], w: [.55, 5], rows: [
      ['roots', "<math><mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>λ</mi><mo>−</mo><mn>5</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>λ</mi><mo>+</mo><mn>1</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mn>0</mn></mrow></math>"], ['general', "<math><mrow><mi>y</mi><mo>=</mo><msub><mi>c</mi><mn>1</mn></msub><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mn>5</mn><mi>x</mi></mrow></msup><mo>+</mo><msub><mi>c</mi><mn>2</mn></msub><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mi>x</mi></mrow></msup></mrow></math>"], ['y(0) = 1', "<math><mrow><msub><mi>c</mi><mn>1</mn></msub><mo>+</mo><msub><mi>c</mi><mn>2</mn></msub><mo>=</mo><mn>1</mn></mrow></math>"], ['y ′(0) = 0', "<math><mrow><mn>5</mn><msub><mi>c</mi><mn>1</mn></msub><mo>−</mo><msub><mi>c</mi><mn>2</mn></msub><mo>=</mo><mn>0</mn></mrow></math>"], ['add', "<math><mrow><mn>6</mn><msub><mi>c</mi><mn>1</mn></msub><mo>=</mo><mn>1</mn></mrow></math>" + ',&nbsp; ' + "<math><mrow><msub><mi>c</mi><mn>1</mn></msub><mo>=</mo><mstyle displaystyle=\"false\" scriptlevel=\"0\"><mfrac><mn>1</mn><mn>6</mn></mfrac></mstyle></mrow></math>" + ',&nbsp; ' + "<math><mrow><msub><mi>c</mi><mn>2</mn></msub><mo>=</mo><mstyle displaystyle=\"false\" scriptlevel=\"0\"><mfrac><mn>5</mn><mn>6</mn></mfrac></mstyle></mrow></math>"], ['answer', "<math><mrow><mi>y</mi><mo>=</mo><mstyle displaystyle=\"false\" scriptlevel=\"0\"><mfrac><mn>1</mn><mn>6</mn></mfrac></mstyle><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mn>5</mn><mi>x</mi></mrow></msup><mo>+</mo><mstyle displaystyle=\"false\" scriptlevel=\"0\"><mfrac><mn>5</mn><mn>6</mn></mfrac></mstyle><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mi>x</mi></mrow></msup></mrow></math>"]] },
    { n: 'book example 5', q: "<math><mrow><msup><mi>y</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-sml-pad\">″</mo></msup><mo>+</mo><msup><mi>y</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-sml-pad\">′</mo></msup><mo>−</mo><mn>6</mn><mi>y</mi><mo>=</mo><mn>0</mn></mrow></math>", r: [2, -3], c: ['3/5', '2/5'], w: [1.1, 5], rows: [
      ['roots', "<math><mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>λ</mi><mo>−</mo><mn>2</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>λ</mi><mo>+</mo><mn>3</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mn>0</mn></mrow></math>"], ['general', "<math><mrow><mi>y</mi><mo>=</mo><msub><mi>c</mi><mn>1</mn></msub><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mn>2</mn><mi>x</mi></mrow></msup><mo>+</mo><msub><mi>c</mi><mn>2</mn></msub><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>3</mn><mi>x</mi></mrow></msup></mrow></math>"], ['y(0) = 1', "<math><mrow><msub><mi>c</mi><mn>1</mn></msub><mo>+</mo><msub><mi>c</mi><mn>2</mn></msub><mo>=</mo><mn>1</mn></mrow></math>"], ['y ′(0) = 0', "<math><mrow><mn>2</mn><msub><mi>c</mi><mn>1</mn></msub><mo>−</mo><mn>3</mn><msub><mi>c</mi><mn>2</mn></msub><mo>=</mo><mn>0</mn></mrow></math>"], ['solve', "<math><mrow><msub><mi>c</mi><mn>2</mn></msub><mo>=</mo><mstyle displaystyle=\"false\" scriptlevel=\"0\"><mfrac><mn>2</mn><mn>3</mn></mfrac></mstyle><msub><mi>c</mi><mn>1</mn></msub></mrow></math>" + ',&nbsp; ' + "<math><mrow><msub><mi>c</mi><mn>1</mn></msub><mo>=</mo><mstyle displaystyle=\"false\" scriptlevel=\"0\"><mfrac><mn>3</mn><mn>5</mn></mfrac></mstyle></mrow></math>" + ',&nbsp; ' + "<math><mrow><msub><mi>c</mi><mn>2</mn></msub><mo>=</mo><mstyle displaystyle=\"false\" scriptlevel=\"0\"><mfrac><mn>2</mn><mn>5</mn></mfrac></mstyle></mrow></math>"], ['answer', "<math><mrow><mi>y</mi><mo>=</mo><mstyle displaystyle=\"false\" scriptlevel=\"0\"><mfrac><mn>3</mn><mn>5</mn></mfrac></mstyle><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mn>2</mn><mi>x</mi></mrow></msup><mo>+</mo><mstyle displaystyle=\"false\" scriptlevel=\"0\"><mfrac><mn>2</mn><mn>5</mn></mfrac></mstyle><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>3</mn><mi>x</mi></mrow></msup></mrow></math>"]] }];
  const IC = [['The two conditions are a <b>point</b>, (0, 1), and a <b>slope</b>, 0. Both at the same x.', 'الشرطين هما <b>نقطة</b> <bdi dir="ltr">(0, 1)</bdi> و <b>ميل</b> صفر. والاتنين عند نفس الـ x.'], ['The general solution first: two constants still free.', 'الحل العام الأول: لسه فيه ثابتين مش معروفين.'], ['y(0) = 1: at x = 0 every exponential is 1. Many curves still pass through the point.', 'الشرط <bdi dir="ltr">y(0) = 1</bdi>: عند الصفر كل exponential بواحد. ولسه فيه منحنيات كتير بتعدي على النقطة.'], ['Differentiate, then put 0: the slope there must be 0.', 'اشتق وبعدين حط صفر: الميل هناك لازم يبقى صفر.'], ['Two equations, two unknowns.', 'معادلتين في مجهولين.'], ['Exactly <b>one</b> curve has this point and this slope.', 'منحنى <b>واحد</b> بس عنده النقطة دي والميل ده.']];
  const Ivp = ({ ar }) => { const [k, setK] = useState(0), e = IVP[k], [w, H] = e.w, y = c1 => x => c1 * Math.exp(e.r[0] * x) + (1 - c1) * Math.exp(e.r[1] * x), c1 = val(e.c[0]);
    return html`<${Steps} key=${k} ar=${ar} steps=${IC.map(c => ({ en: c[0], ar: c[1] }))} top=${html`<${Chips} items=${IVP.map(x => x.n)} on=${k} pick=${setK} label="Choose a problem" />`} draw=${(s, i) => html`<div>
      <${Eq} s=${e.q} /><${Plot} x=${[-w * .6, w]} y=${[-1, H]} h=${140} grid=${false} yt=${[1]} label="Solutions through the point (0, 1)" draw=${g => html`<g>${i >= 2 && i < 5 && [-.15, .05, .35, .8].map(q => html`<g key=${q}>${g.curve(y(q), { c: 'y', w: 1.8 })}</g>`)}${i === 5 && g.curve(y(c1), { c: 'k' })}${g.seg(-w * .28, 1, w * .28, 1, { c: 'r', dash: true })}${g.dot(0, 1, { c: 'r' })}</g>`} />
      <div className="lav7-p2">${e.rows.slice(Math.max(0, i - 1), i + 1).map((r, j, a) => html`<${Row} key=${r[0]} h=${r[0]} s=${r[1]} k=${j === a.length - 1} />`)}</div></div>`} />`; };

  /* 5. a boundary-value problem: aim with c2 */
  const Bvp = ({ ar }) => { const [c2, setC] = useState(2), end = (1 + c2) * Math.exp(-1), hit = Math.abs(end - 3) < .012;
    return html`<figure className="fig"><div className="fig-stage"><div className="lak" dir="ltr">
      <${Eq} s=${"<math><mrow><msup><mi>y</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-sml-pad\">″</mo></msup><mo>+</mo><mn>2</mn><msup><mi>y</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-sml-pad\">′</mo></msup><mo>+</mo><mi>y</mi><mo>=</mo><mn>0</mn></mrow></math>" + '<br/>' + "<math><mrow><mi>y</mi><mo>=</mo><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mi>x</mi></mrow></msup><mo>+</mo><msub><mi>c</mi><mn>2</mn></msub><mi>x</mi><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mi>x</mi></mrow></msup></mrow></math>"} />
      <${Plot} x=${[0, 3]} y=${[-1, 4.6]} h=${180} xt=${[1, 2]} yt=${[1, 3]} label="The solution through (0, 1) for the chosen constant, and the target (1, 3)" draw=${g => html`<g>${g.curve(x => (1 + c2 * x) * Math.exp(-x), { c: hit ? 'g' : 'k' })}${g.dot(0, 1, { c: 'r' })}${g.dot(1, 3, { c: 'r' })}${g.text(1, 3, '(1, 3)', { c: 'r', dx: 9, dy: -6 })}</g>`} />
      <${Slide} label="c₂" val=${c2.toFixed(2).replace('-', '−')} min=${-2} max=${10} step=${.05} v=${c2} set=${setC} />
      <p className=${'lav7-vd lav7-' + (hit ? 'g' : 'r')}>${'y(1) = ' + end.toFixed(2).replace('-', '−') + (hit ? ' ✓' : ', we want 3')}</p></div></div>
      <${Cap} en=${hit ? 'Exactly: 1 + c₂ = 3e, so c₂ = 3e − 1 ≈ 7.15.' : 'c₁ = 1 is fixed by y(0) = 1. The second condition is at <b>another point</b>, x = 1. Aim with c₂.'} ar=${hit ? 'بالظبط: <bdi dir="ltr">1 + c₂ = 3e</bdi> يبقى <bdi dir="ltr">c₂ = 3e − 1 ≈ 7.15</bdi>.' : 'الشرط <bdi dir="ltr">y(0) = 1</bdi> ثبّت <bdi dir="ltr">c₁ = 1</bdi>. والشرط التاني عند <b>نقطة تانية</b> وهي 1. صوّب بالـ c₂.'} showAr=${ar} /></figure>`; };

  /* 6. higher orders: every root on the complex plane adds its part */
  const HIGH = [
    { n: 'Ex. 1', q: "<math><mrow><msup><mi>y</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-sml-pad\">‴</mo></msup><mo>−</mo><mn>2</mn><msup><mi>y</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-sml-pad\">″</mo></msup><mo>−</mo><mn>3</mn><msup><mi>y</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-sml-pad\">′</mo></msup><mo>=</mo><mn>0</mn></mrow></math>", ce: "<math><mrow><mi>λ</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>λ</mi><mo>−</mo><mn>3</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>λ</mi><mo>+</mo><mn>1</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mn>0</mn></mrow></math>", o: 3, r: [[0, 0, 1, "<math><msub><mi>c</mi><mn>1</mn></msub></math>", 'Root 0 gives a <b>constant alone</b>, because e⁰ = 1.', 'الجذر صفر بيدي <b>ثابت لوحده</b> لأن <bdi dir="ltr">e⁰ = 1</bdi>.'], [-1, 0, 1, "<math><mrow><msub><mi>c</mi><mn>2</mn></msub><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mi>x</mi></mrow></msup></mrow></math>", 'Root −1.', 'الجذر <bdi dir="ltr">−1</bdi>.'], [3, 0, 1, "<math><mrow><msub><mi>c</mi><mn>3</mn></msub><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mn>3</mn><mi>x</mi></mrow></msup></mrow></math>", 'Root 3. Three roots, three constants.', 'الجذر 3. تلات جذور يبقى تلات ثوابت.']] },
    { n: 'Ex. 2', q: "<math><mrow><msup><mi>y</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-sml-pad\">‴</mo></msup><mo>−</mo><msup><mi>y</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-sml-pad\">″</mo></msup><mo>+</mo><mn>4</mn><msup><mi>y</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-sml-pad\">′</mo></msup><mo>−</mo><mn>4</mn><mi>y</mi><mo>=</mo><mn>0</mn></mrow></math>", ce: "<math><mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>λ</mi><mo>−</mo><mn>1</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msup><mi>λ</mi><mn>2</mn></msup><mo>+</mo><mn>4</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mn>0</mn></mrow></math>", o: 3, r: [[1, 0, 1, "<math><mrow><msub><mi>c</mi><mn>1</mn></msub><msup><mi>e</mi><mi class=\"tml-sml-pad\">x</mi></msup></mrow></math>", 'Root 1, on the real axis.', 'الجذر 1، على المحور الحقيقي.'], [0, 2, 1, "<math><mrow><msub><mi>c</mi><mn>2</mn></msub><mrow><mspace width=\"0.1667em\"></mspace><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mn>2</mn><mi>x</mi><mo>+</mo><msub><mi>c</mi><mn>3</mn></msub><mrow><mspace width=\"0.1667em\"></mspace><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mn>2</mn><mi>x</mi></mrow></math>", 'The pair ±2i is one part with <b>two</b> constants.', 'الزوج <bdi dir="ltr">±2i</bdi> جزء واحد فيه <b>ثابتين</b>.']] },
    { n: 'Ex. 3', q: "<math><mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msup><mi>D</mi><mn class=\"tml-sml-pad\">4</mn></msup><mo>+</mo><mn>2</mn><msup><mi>D</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><mn>1</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mi>y</mi><mo>=</mo><mn>0</mn></mrow></math>", ce: "<math><mrow><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msup><mi>λ</mi><mn>2</mn></msup><mo>+</mo><mn>1</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mn>2</mn></msup><mo>=</mo><mn>0</mn></mrow></math>", o: 4, r: [[0, 1, 1, "<math><mrow><msub><mi>c</mi><mn>1</mn></msub><mrow><mspace width=\"0.1667em\"></mspace><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>x</mi><mo>+</mo><msub><mi>c</mi><mn>2</mn></msub><mrow><mspace width=\"0.1667em\"></mspace><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>x</mi></mrow></math>", 'The pair ±i, first time.', 'الزوج <bdi dir="ltr">±i</bdi>، أول مرة.'], [0, 1, 2, "<math><mrow><mi>x</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msub><mi>c</mi><mn>3</mn></msub><mrow><mspace width=\"0.1667em\"></mspace><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>x</mi><mo>+</mo><msub><mi>c</mi><mn>4</mn></msub><mrow><mspace width=\"0.1667em\"></mspace><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>x</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>", 'The same pair again: a second copy, times <b>x</b>.', 'نفس الزوج تاني: نسخة تانية مضروبة في <b>x</b>.']] },
    { n: 'Ex. 4', q: "<math><mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msup><mi>D</mi><mn class=\"tml-sml-pad\">4</mn></msup><mo>−</mo><mn>8</mn><msup><mi>D</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><mn>16</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mi>y</mi><mo>=</mo><mn>0</mn></mrow></math>", ce: "<math><mrow><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>λ</mi><mo>−</mo><mn>2</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mn>2</mn></msup><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>λ</mi><mo>+</mo><mn>2</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mn>2</mn></msup><mo>=</mo><mn>0</mn></mrow></math>", o: 4, r: [[2, 0, 1, "<math><mrow><msub><mi>c</mi><mn>1</mn></msub><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mn>2</mn><mi>x</mi></mrow></msup></mrow></math>", 'Root 2.', 'الجذر 2.'], [2, 0, 2, "<math><mrow><msub><mi>c</mi><mn>2</mn></msub><mi>x</mi><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mn>2</mn><mi>x</mi></mrow></msup></mrow></math>", 'Root 2 again: times x.', 'الجذر 2 تاني: اضرب في x.'], [-2, 0, 1, "<math><mrow><msub><mi>c</mi><mn>3</mn></msub><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>2</mn><mi>x</mi></mrow></msup></mrow></math>", 'Root −2.', 'الجذر <bdi dir="ltr">−2</bdi>.'], [-2, 0, 2, "<math><mrow><msub><mi>c</mi><mn>4</mn></msub><mi>x</mi><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>2</mn><mi>x</mi></mrow></msup></mrow></math>", 'Root −2 again: times x. Four constants for order 4.', 'الجذر <bdi dir="ltr">−2</bdi> تاني: اضرب في x. أربع ثوابت للرتبة 4.']] }];
  const High = ({ ar }) => { const [k, setK] = useState(0), e = HIGH[k], cnt = r => r[1] ? 2 : 1;
    const steps = [{ en: 'Write the characteristic equation and factor it.', ar: 'اكتب الـ characteristic equation وحللها.' }, ...e.r.map(r => ({ en: r[4], ar: r[5] }))];
    return html`<${Steps} key=${k} ar=${ar} steps=${steps} top=${html`<${Chips} items=${HIGH.map(x => x.n)} on=${k} pick=${setK} label="Choose an example" />`} draw=${(s, i) => { const on = e.r.slice(0, i), n = on.reduce((a, r) => a + cnt(r), 0); return html`<div>
      <${Eq} s=${e.q + '<br/>' + e.ce} />
      <${Plot} x=${[-3.6, 3.9]} y=${[-2.6, 2.6]} h=${136} xt=${[-3, -2, -1, 1, 2, 3]} yt=${[-2, -1, 1, 2]} xl="Re" yl="Im" label="The roots on the complex plane" draw=${g => html`<g>${on.map((r, j) => html`<g key=${j}>${(r[1] ? [r[1], -r[1]] : [0]).map(q => html`<g key=${q}>${r[2] === 2 ? html`<circle cx=${g.X(r[0])} cy=${g.Y(q)} r="10.5" fill="none" stroke="var(--pen)" strokeWidth="2.4" />` : g.dot(r[0], q, { c: j === i - 1 ? 'r' : 'k' })}</g>`)}</g>`)}</g>`} />
      <${Row} h=${'constants'} s=${n + ' / ' + e.o + (n === e.o ? ' ✓' : '')} />
      <div className="lav7-q" style=${{ minHeight: '54px' }}>${T("<math><mrow><mi>y</mi><mo>=</mo></mrow></math>" + ' ' + (on.length ? on.map(r => r[3]).join(' + ') : '...'))}</div></div>`; }} />`; };

  /* 7. the exam's non-homogeneous DE: y = (c1 + c2 x + A x²) e^(−5x) put into y″ + 10y′ + 25y */
  const Sum = ({ ar }) => { const [v, set] = useState([3, 2, 1]), [c1, c2, A] = v, put = i => n => set(v.map((x, j) => j === i ? n : x));
    // a polynomial times e^(−5x) is a list [x², x, 1]; its derivative is (p′ − 5p) e^(−5x)
    const d = ([a, b, c]) => [-5 * a, 2 * a - 5 * b, b - 5 * c], y = [A, c2, c1], y1 = d(y), y2 = d(y1), rows = [['y ″', y2], ['10 y ′', y1.map(x => 10 * x)], ['25 y', y.map(x => 25 * x)]], sum = [0, 1, 2].map(i => rows.reduce((a, r) => a + r[1][i], 0)), hit = sum[2] === 4, m = x => String(x === 0 ? 0 : x).replace('-', '−');
    return html`<figure className="fig"><div className="fig-stage"><div className="lak" dir="ltr">
      <${Eq} s=${"<math><mrow><msup><mi>y</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-sml-pad\">″</mo></msup><mo>+</mo><mn>10</mn><msup><mi>y</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-sml-pad\">′</mo></msup><mo>+</mo><mn>25</mn><mi>y</mi><mo>=</mo><mn>4</mn><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>5</mn><mi>x</mi></mrow></msup></mrow></math>" + '<br/>' + "<math><mrow><mi>y</mi><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msub><mi>c</mi><mn>1</mn></msub><mo>+</mo><msub><mi>c</mi><mn>2</mn></msub><mi>x</mi><mo>+</mo><mi>A</mi><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>5</mn><mi>x</mi></mrow></msup></mrow></math>"} />
      <${Dial} items=${[['c₁', c1, put(0), -9, 9], ['c₂', c2, put(1), -9, 9], ['A', A, put(2), -4, 6]]} />
      <div className="lav7-g4" role="table" aria-label="What each term leaves"><span></span>${['x²e⁻⁵ˣ', 'xe⁻⁵ˣ', 'e⁻⁵ˣ'].map(s => html`<span key=${s}>${s}</span>`)}${rows.map(r => [html`<span key=${r[0]}>${r[0]}</span>`, ...r[1].map((x, j) => html`<span key=${r[0] + j}>${m(x)}</span>`)])}<span className="lav7-s">sum</span>${sum.map((x, j) => html`<span key=${'s' + j} className=${'lav7-s' + (x === [0, 0, 4][j] ? ' lav7-z' : '')}>${m(x)}</span>`)}</div>
      <p className=${'lav7-vd lav7-' + (hit ? 'g' : 'r')}>${hit ? 'the left side is 4e⁻⁵ˣ ✓' : `the left side is ${m(sum[2])}${sum[2] ? 'e⁻⁵ˣ' : ''}, we want 4e⁻⁵ˣ`}</p></div></div>
      <${Cap} en=${hit ? 'A = 2, so y<sub>p</sub> = 2x²e⁻⁵ˣ. Change c₁ and c₂: nothing moves in the sum. That part is y<sub>c</sub>.' : 'Change c₁ and c₂: the sum stays the same, they belong to y<sub>c</sub>. Only A changes it. Find A.'} ar=${hit ? 'الـ <bdi dir="ltr">A = 2</bdi> يبقى <bdi dir="ltr">y<sub>p</sub> = 2x²e⁻⁵ˣ</bdi>. غيّر c₁ و c₂: المجموع مش بيتحرك، ده جزء الـ y<sub>c</sub>.' : 'غيّر c₁ و c₂: المجموع ثابت لأنهم تبع y<sub>c</sub>. الـ A بس هي اللي بتغيره. هات A.'} showAr=${ar} /></figure>`; };

  window.LA7 = { solve, DE, CE, MM, YS };   // for the book of this lecture
  Object.assign(window.FIGS, { 'la-char': Machine, 'la-cases': Game, 'la-shapes': Look, 'la-ivp7': Ivp, 'la-bvp': Bvp, 'la-roots': High, 'la-ledger': Sum });
})();

/* ── part L8 ── */
// Linear Algebra visuals, Lecture 8 (matrices): which elements must be 0 in every type, row times column, AB against BA, transpose, A + Aᵀ and A − Aᵀ, the 2×2 inverse, [A | I] to [I | A⁻¹], the adjugate.
// Built on window.LAKIT (figs-0.js): every product, inverse and row operation is computed with exact fractions. The matrices are the lecture's, the book's and the finals'; one marked ‡ is ours.
(function () {
  const { useState } = React;
  const { html } = window.FIGKIT, K = window.LAKIT;
  const { Q, str, nh, par, det, minor, cof, adj, transpose, times, plus, minus, scale, inverse, ident, join, same, rowOp, opText, Mx, Matrix, Line, Op, Txt, Cells, Chips, Slide, Steps, Frame } = K;
  const b = s => `<bdi dir="ltr">${s}</bdi>`, T = '<sup>T</sup>', I1 = '<sup>−1</sup>', dimOf = M => `${M.length}×${M[0].length}`;
  const Tag = ({ s, children }) => html`<div style=${{ display: 'grid', justifyItems: 'center', gap: '2px' }}><span dir="ltr" style=${{ font: '600 .82rem/1.3 var(--body)', color: 'var(--graphite)' }} dangerouslySetInnerHTML=${{ __html: s }}></span>${children}</div>`;

  /* ── section 1: types; green = must be 0, accent = the main diagonal ── */
  const TY = [['Square', [[3, -1, -3], [2, 4, 0], [-1, 5, 6]], () => false, 'The number of rows equals the number of columns. Nothing has to be 0.', 'عدد الصفوف زي عدد الأعمدة. ومفيش عنصر لازم يبقى صفر.'],
    ['Upper', [[3, -1, -3], [0, 4, 7], [0, 0, 6]], (i, j) => i > j, '<b>Upper triangular</b>: everything <b>below</b> the main diagonal is 0.', 'الـ <b>upper triangular</b>: كل اللي <b>تحت</b> القطر الرئيسي أصفار.'],
    ['Lower', [[3, 0, 0], [-2, 4, 0], [2, 7, -6]], (i, j) => i < j, '<b>Lower triangular</b>: everything <b>above</b> the main diagonal is 0.', 'الـ <b>lower triangular</b>: كل اللي <b>فوق</b> القطر الرئيسي أصفار.'],
    ['Diagonal', [[3, 0, 0], [0, -4, 0], [0, 0, -6]], (i, j) => i !== j, '<b>Diagonal</b>: everything outside the main diagonal is 0.', 'الـ <b>diagonal</b>: كل اللي برّه القطر الرئيسي أصفار.'],
    ['Identity', ident(3), (i, j) => i !== j, '<b>Identity</b>: a diagonal matrix with <b>1</b> all along the diagonal.', 'الـ <b>identity</b>: مصفوفة قطرية والقطر كله <b>1</b>.']];
  function Types({ ar }) {
    const [k, setK] = useState(1), [, m, z, en, art] = TY[k], cells = {};
    m.forEach((r, i) => r.forEach((_, j) => { cells[i + ',' + j] = i === j ? 'k' : z(i, j) ? 'g' : ''; }));
    return html`<${Frame} ar=${ar} en=${en + (k ? ' Green = must be 0.' : ' The coloured line is the main diagonal.')} art=${art + (k ? ' الأخضر لازم يبقى صفر.' : ' الملوّن هو القطر الرئيسي.')}>
      <${Chips} items=${TY.slice(0, 3).map(t => t[0])} on=${k} pick=${setK} label="Type" /><${Chips} items=${TY.slice(3).map(t => t[0])} on=${k - 3} pick=${v => setK(v + 3)} label="Type" />
      <${Line}><${Matrix} m=${m} size=${21} w=${44} cells=${cells} label=${TY[k][0] + ' matrix'} /></${Line}></${Frame}>`;
  }

  /* ── section 3: row times column ── */
  const PR = [['Example 1', [[2, 1], [3, 0]], [[4, 6], [2, -1]]], ['Example 2', [[-1, 3, 2], [1, 4, 2], [0, -2, 3]], [[-2, 4, 1], [3, 2, -1], [3, 0, 2]]], ['Example 3', [[3, -1, -2], [-8, 1, 6]], [[-1, 2], [4, 0], [6, -2]]], ['Section', [[2, 4, 3], [1, 0, -2]], [[5, 3, 4], [7, 1, -1], [-2, 0, 5]]]];
  const STP = PR.map(([, A, B]) => A.flatMap((r, i) => B[0].map((_, j) => ({ i, j, en: `Row <b>${i + 1}</b> of A times column <b>${j + 1}</b> of B gives the element in row ${i + 1}, column ${j + 1}.`, ar: `الصف <b>${i + 1}</b> من A في العمود <b>${j + 1}</b> من B بيدي العنصر اللي في صف ${i + 1} وعمود ${j + 1}.` }))));
  function RowCol({ ar }) {
    const [k, setK] = useState(0), [, A, B] = PR[k], C = times(A, B);
    return html`<${Steps} key=${k} ar=${ar} ms=${3400} steps=${STP[k]} top=${html`<${Chips} items=${PR.map(p => p[0])} on=${k} pick=${setK} label="Example" />`} draw=${(st, n) => html`<div style=${{ minHeight: '222px' }}>
      <${Line}><${Tag} s=${'A &nbsp;' + dimOf(A)}><${Matrix} m=${A} size=${18} w=${28} rows=${[st.i]} /></${Tag}><${Tag} s=${'B &nbsp;' + dimOf(B)}><${Matrix} m=${B} size=${18} w=${28} cols=${{ [st.j]: 'g' }} /></${Tag}></${Line}>
      <${Txt} s=${A[st.i].map((a, q) => `(${str(a)})(${str(B[q][st.j])})`).join(' + ') + ` = <b>${str(C[st.i][st.j])}</b>`} />
      <${Line}><${Tag} s=${'AB &nbsp;' + dimOf(C)}><${Matrix} m=${C.map((r, i) => r.map((c, j) => i * B[0].length + j <= n ? c : '·'))} size=${18} w=${36} cells=${{ [st.i + ',' + st.j]: 'r' }} /></${Tag}></${Line}></div>`} />`;
  }

  /* ── section 4: AB against BA ── */
  const CD = [['Problem 2'], ['Book c)', [[2, 8], [0, 11]], [[3, 2], [-1, 2]]], ['Book d)', [[4, 8], [-2, 0]], [[1, -3], [5, -2]]]];
  function ABBA({ ar }) {
    const [k, setK] = useState(0), [x, setX] = useState(3), [z, setZ] = useState(1), A = k ? CD[k][1] : [[1, 1], [0, 1]], B = k ? CD[k][2] : [[x, 2], [z, 1]], P = times(A, B), R = times(B, A), eq = same(P, R), cells = {};
    P.forEach((r, i) => r.forEach((c, j) => { cells[i + ',' + j] = K.eq(c, R[i][j]) ? 'g' : 'r'; }));
    return html`<${Frame} ar=${ar} en=${eq ? 'All four places agree: <b>AB = BA</b>. B has equal diagonal elements and 0 under them, as Problem 2 says.' : k ? 'The same two matrices, the other order, <b>another answer</b>: AB ≠ BA.' : 'Red places differ, so AB ≠ BA. Make <b>z = 0</b> and <b>x = 1</b> (equal to w).'} art=${eq ? 'الأربع أماكن زي بعض: ' + b('AB = BA') + '. عناصر القطر في B متساوية وتحتهم صفر، زي حل Problem 2.' : k ? 'نفس المصفوفتين بس بترتيب تاني، <b>والناتج اختلف</b>: ' + b('AB ≠ BA') + '.' : 'الأحمر مختلف، يبقى ' + b('AB ≠ BA') + '. خلّي ' + b('z = 0') + ' و ' + b('x = 1') + ' زي w.'}>
      <${Chips} items=${CD.map(c => c[0])} on=${k} pick=${setK} label="Matrices" />
      <${Line}><${Tag} s="A"><${Matrix} m=${A} size=${18} w=${30} /></${Tag}><${Tag} s=${k ? 'B' : 'B = [x, 2; z, 1]'}><${Matrix} m=${B} size=${18} w=${30} /></${Tag}></${Line}>
      <${Line}><${Tag} s="AB"><${Matrix} m=${P} size=${18} w=${38} cells=${cells} /></${Tag}><${Op}>${eq ? '=' : '≠'}</${Op}><${Tag} s="BA"><${Matrix} m=${R} size=${18} w=${38} cells=${cells} /></${Tag}></${Line}>
      ${!k && html`<div><${Slide} label="<i>x</i>" val=${str(x)} min=${-1} max=${4} v=${x} set=${setX} /><${Slide} label="<i>z</i>" val=${str(z)} min=${-2} max=${2} v=${z} set=${setZ} /></div>`}</${Frame}>`;
  }

  /* ── section 5: transpose ── */
  const TR = [['2×2', [[3, 4], [-2, 5]]], ['1×3', [[3, -2, 5]]], ['4×4', [[1, -1, 1, -1], [3, 4, 5, 6], [2, -2, 2, -2], [7, 8, 9, 0]]], ['3×2', [[2, 3], [1, 0], [0, 2]]]], ORD = [['first', 'الأول'], ['second', 'التاني'], ['third', 'التالت'], ['fourth', 'الرابع']];
  const TS = TR.map(([, A]) => A.map((_, i) => ({ en: `The ${ORD[i][0]} <b>row</b> of A becomes the ${ORD[i][0]} <b>column</b> of A${T}.${i === A.length - 1 ? ` Size ${dimOf(A)} became ${dimOf(transpose(A))}.` : ''}`, ar: `الصف <b>${ORD[i][1]}</b> في A بقى العمود <b>${ORD[i][1]}</b> في الـ transpose.${i === A.length - 1 ? ` والمقاس ${b(dimOf(A))} بقى ${b(dimOf(transpose(A)))}.` : ''}` })));
  function Transpose({ ar }) {
    const [k, setK] = useState(2), A = TR[k][1], B = transpose(A);
    return html`<${Steps} key=${k} ar=${ar} ms=${3000} steps=${TS[k]} top=${html`<${Chips} items=${TR.map(p => p[0])} on=${k} pick=${setK} label="Size of A" />`} draw=${(st, n) => html`<div style=${{ minHeight: '136px', display: 'grid', alignItems: 'center' }}>
      <${Line}><${Tag} s="A"><${Matrix} m=${A} size=${18} w=${26} rows=${[n]} /></${Tag}><${Op}>→</${Op}><${Tag} s=${'A' + T}><${Matrix} m=${B.map(r => r.map((c, j) => j <= n ? c : '·'))} size=${18} w=${26} cols=${[n]} /></${Tag}></${Line}></div>`} />`;
  }

  /* ── section 6: A + Aᵀ, A − Aᵀ, AAᵀ ── */
  const SA = [[1, 4, -2], [0, 3, 5], [6, 1, 2]], PA = [[0, 1], [0, 2], [1, 2]];
  function Symm({ ar }) {
    const [k, setK] = useState(0), [p, setP] = useState(0), AT = transpose(SA), R = [plus, minus, times][k](SA, AT), [i, j] = PA[p], nm = ['A + A', 'A − A', 'AA'][k] + T, at = i + ',' + j, ta = j + ',' + i;
    return html`<${Frame} ar=${ar} en=${k === 1 ? `${nm} is <b>skew symmetric</b>: ${str(R[i][j])} faces ${str(R[j][i])}, and the diagonal is all 0.` : `${nm} is <b>symmetric</b>: the two coloured elements are equal, ${str(R[i][j])} and ${str(R[j][i])}.`} art=${k === 1 ? `هنا الناتج <b>skew symmetric</b>: ${b(str(R[i][j]))} قصاد ${b(str(R[j][i]))}، والقطر كله أصفار.` : `هنا الناتج <b>symmetric</b>: العنصرين الملوّنين متساويين: ${b(str(R[i][j]))} و ${b(str(R[j][i]))}.`}>
      <${Chips} items=${['A + Aᵀ', 'A − Aᵀ', 'AAᵀ']} on=${k} pick=${setK} label="Combination" />
      <${Line}><${Tag} s="A ‡"><${Matrix} m=${SA} size=${17} w=${26} cells=${k === 2 ? {} : { [at]: 'k', [ta]: 'g' }} /></${Tag}><${Tag} s=${'A' + T}><${Matrix} m=${AT} size=${17} w=${26} cells=${k === 2 ? {} : { [at]: 'g', [ta]: 'k' }} /></${Tag}></${Line}>
      <${Line}><${Tag} s=${nm}><${Matrix} m=${R} size=${18} w=${38} cells=${{ [at]: k === 1 ? 'r' : 'k', [ta]: 'k', '0,0': 'y', '1,1': 'y', '2,2': 'y' }} /></${Tag}></${Line}>
      <${Chips} items=${PA.map(([a, c]) => `${a + 1}${c + 1} and ${c + 1}${a + 1}`)} on=${p} pick=${setP} label="Pair of places" /></${Frame}>`;
  }

  /* ── section 9: the 2×2 inverse ── */
  const I2 = [['Slide', [[2, 1], [6, 4]]], ['Section', [[7, 2], [-3, 1]]], ['Final 25/26', [[5, 3], [6, 4]]], ['Final 23/24', [[3, 4], [-2, 5]]]];
  const S2 = I2.map(([, A]) => { const [[a, q], [c, d]] = A, D = det(A), f = b(`ad − bc = (${str(a)})(${str(d)}) − (${str(q)})(${str(c)}) = ${str(D)}`);
    return [{ m: A, c: { '0,0': 'k', '1,1': 'k', '0,1': 'r', '1,0': 'r' }, t: f, en: 'First the determinant: main diagonal minus the other one. It is not 0, so the inverse exists.', ar: 'المحدد الأول: القطر الرئيسي ناقص التاني. مش صفر، يبقى المعكوس موجود.' },
      { m: [[d, q], [c, a]], c: { '0,0': 'k', '1,1': 'k' }, t: 'exchange a and d', en: '<b>Exchange</b> the two elements of the main diagonal.', ar: '<b>بدّل</b> عنصرين القطر الرئيسي مكان بعض.' },
      { m: adj(A), c: { '0,1': 'r', '1,0': 'r' }, t: 'change the signs of b and c', en: '<b>Change the signs</b> of the other two. They stay in their places.', ar: '<b>غيّر إشارة</b> الاتنين التانيين، وهم في مكانهم.' },
      { m: inverse(A), c: {}, t: `every element ÷ ${str(D)}`, inv: 1, en: `Divide every element by ${str(D)}. Now check: A · A${I1} = I.`, ar: `اقسم كل عنصر على ${b(str(D))}. واتأكد إن ضرب A في المعكوس بيطلع I.` }]; });
  function Inv2({ ar }) {
    const [k, setK] = useState(0), A = I2[k][1];
    return html`<${Steps} key=${k} ar=${ar} ms=${3800} steps=${S2[k]} top=${html`<${Chips} items=${I2.map(p => p[0])} on=${k} pick=${setK} label="Matrix" />`} draw=${st => html`<div style=${{ minHeight: '158px' }}>
      <${Line}><${Tag} s="A"><${Matrix} m=${A} size=${19} w=${34} /></${Tag}><${Op}>→</${Op}><${Tag} s=${st.inv ? 'A' + I1 : 'work here'}><${Matrix} m=${st.m} size=${19} w=${40} cells=${st.c} /></${Tag}></${Line}><${Txt} s=${st.t} />
      ${st.inv ? html`<${Line}><${Op}><span dangerouslySetInnerHTML=${{ __html: 'A·A' + I1 + ' =' }}></span></${Op}><${Matrix} m=${times(A, st.m)} size=${16} cells=${{ '0,0': 'g', '1,1': 'g' }} /></${Line}>` : null}</div>`} />`;
  }

  /* ── section 8: [A | I] to [I | A⁻¹] ── */
  const ad = (i, j, r) => ({ t: 'add', i, j, r }), mu = (i, r) => ({ t: 'mul', i, r }), sw = (i, j) => ({ t: 'swap', i, j });
  const GI = [['Lecture', [[1, 0, -2], [2, 1, 3], [4, 2, 5]], [[ad(1, 0, -2), ad(2, 0, -4)], [ad(2, 1, -2)], [mu(2, -1)], [ad(0, 2, 2), ad(1, 2, -7)]]],
    ['Final b)', [[1, 2, 3], [0, 1, 4], [5, 6, 0]], [[ad(2, 0, -5)], [ad(0, 1, -2), ad(2, 1, 4)], [ad(0, 2, 5), ad(1, 2, -4)]]],
    ['Final a)', [[2, 1, 3], [4, 2, 1], [3, 1, 2]], [[mu(0, '1/2')], [ad(1, 0, -4), ad(2, 0, -3)], [sw(1, 2)], [mu(1, -2), mu(2, '-1/5')], [ad(1, 2, -5), ad(0, 2, '-3/2')], [ad(0, 1, '-1/2')]]],
    ['Singular', [[1, 2, 1], [1, 3, 0], [1, 1, 2]], [[ad(1, 0, -1), ad(2, 0, -1)], [ad(0, 1, -2), ad(2, 1, 1)]]]];
  const GS = GI.map(([, A, ops], k) => { let M = join(A, ident(3)); const out = [{ M, o: [], en: 'Write A, a line, then the identity matrix: [A | I].', ar: 'اكتب A وبعدها خط وبعده الـ identity: ' + b('[A | I]') + '.' }];
    ops.forEach((o, n) => { o.forEach(x => { M = rowOp(M, x); }); const last = n === ops.length - 1, L = M.map(r => r.slice(0, 3)), ok = same(L, ident(3));
      out.push({ M, o, ok, bad: last && !ok, en: last ? (ok ? `The left side is <b>I</b>, so the right side is <b>A${I1}</b>. The job is done.` : 'The left side has a <b>zero row</b>: it can never become I. A is <b>singular</b>.') : o[0].t === 'swap' ? 'The place of the next 1 holds a 0, so exchange two rows.' : o[0].t === 'mul' ? 'Make the 1 on the diagonal. The operation is done on <b>all six</b> numbers.' : 'Make zeros in the column. The operation is done on <b>all six</b> numbers of the row.',
        ar: last ? (ok ? 'الشمال بقى <b>I</b>، يبقى اليمين هو <b>المعكوس</b>. خلصنا.' : 'الشمال فيه <b>صف كله أصفار</b>، ومش هيبقى I أبدًا. يبقى A دي <b>singular</b>.') : o[0].t === 'swap' ? 'مكان الواحد اللي جاي فيه صفر، فبدّل صفين.' : o[0].t === 'mul' ? 'اعمل الـ 1 اللي على القطر. العملية على <b>الست أرقام</b> كلهم.' : 'اعمل أصفار في العمود. العملية على <b>الست أرقام</b> بتوع الصف.' }); });
    return out; });
  function Inverse({ ar }) {
    const [k, setK] = useState(0), I = ident(3);
    return html`<${Steps} key=${k} ar=${ar} ms=${4400} steps=${GS[k]} top=${html`<${Chips} items=${GI.map(p => p[0])} on=${k} pick=${setK} label="Matrix" />`} draw=${st => { const cells = {}; st.M.forEach((r, i) => r.forEach((c, j) => { if (j < 3 && K.eq(c, I[i][j])) cells[i + ',' + j] = 'g'; else if (st.ok && j > 2) cells[i + ',' + j] = 'k'; if (st.bad && i === 2 && j < 3) cells[i + ',' + j] = 'r'; }));
      return html`<div style=${{ minHeight: '146px' }}><${Line}><${Matrix} m=${st.M} bar=${3} size=${17} w=${26} cells=${cells} /></${Line}><${Txt} s=${st.o.length ? `<b>${st.o.map(opText).join(', &nbsp;')}</b>` : '[ A | I ]'} /></div>`; }} />`;
  }

  /* ── section 10: the adjugate ── */
  const AJ = [['Book', [[3, 1, 2], [5, -4, 1], [-1, 2, 1]]], ['Final 23/24', [[7, 2, 1], [0, 3, -1], [-3, 4, -2]]]];
  function Adj({ ar }) {
    const [k, setK] = useState(0), [e, setE] = useState([0, 1]), A = AJ[k][1], [i, j] = e, m = minor(A, i, j), c = cof(A, i, j), D = det(A), s = (i + j) % 2 ? '−' : '+';
    return html`<${Frame} ar=${ar} en=${`Tap an element of A. Its cofactor from row ${i + 1}, column ${j + 1} goes to row <b>${j + 1}</b>, column <b>${i + 1}</b> of adj A. Then divide by |A| = ${str(D)}.`} art=${`دوس على أي عنصر في A. الـ cofactor بتاع صف ${i + 1} وعمود ${j + 1} بيروح صف <b>${j + 1}</b> وعمود <b>${i + 1}</b> في adj A. وبعدها اقسم على ${b('|A| = ' + str(D))}.`}>
      <${Chips} items=${AJ.map(a => a[0])} on=${k} pick=${setK} label="Matrix" />
      <${Line}><${Tag} s="A"><${Matrix} m=${A} size=${18} w=${34} outR=${[i]} outC=${[j]} onCell=${(p, q) => setE([p, q])} cells=${{ [i + ',' + j]: 'k' }} /></${Tag}><${Tag} s="adj A"><${Matrix} m=${adj(A)} size=${18} w=${34} cells=${{ [j + ',' + i]: 'r' }} /></${Tag}></${Line}>
      <${Line}><${Op}>${s}</${Op}><${Matrix} m=${m} kind="v" size=${17} w=${26} /><${Op}>${`= ${str(c)}`}</${Op}></${Line}></${Frame}>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'la-types': Types, 'la-rowcol': RowCol, 'la-abba': ABBA, 'la-transpose': Transpose, 'la-symm': Symm, 'la-inv2': Inv2, 'la-inverse': Inverse, 'la-adj': Adj });
})();

/* ── part L9 ── */
// Linear Algebra visuals, Lecture 9 (Laplace transform): the transform as an area, the table as a matching game, the shift, completing the square line by line,
// partial fractions by covering a factor, the round trip of an initial value problem, and the four second order solutions with their starting values.
// Areas, constants, shifts and starting values are computed here from the lecture's problems; nothing is typed that can be computed.
(function () {
  const L = window.LAKIT; if (!L) return;
  const { useState } = React;
  const { html, Cap } = window.FIGKIT, { Chips, Slide, Cells, Steps, Plot } = L;
  const CSS = `
.lav9-ls{ display:grid; gap:5px; } .lav9-ls > div{ box-sizing:border-box; min-height:42px; display:flex; align-items:center; justify-content:center; flex-wrap:wrap; gap:2px 6px; padding:4px 6px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); font-size:1rem; line-height:1.35; transition:opacity .3s; } .lav9-ls > div.off{ opacity:0; } .lav9-ls > div.now{ border-color:var(--lak); box-shadow:0 0 0 1px var(--lak); }
.lav9-g{ display:grid; grid-template-columns:1fr 1fr; gap:6px 10px; } .lav9-g button{ min-height:46px; min-width:0; padding:3px 4px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); font:500 1.02rem/1.2 var(--body); cursor:pointer; } .lav9-g button.sel{ border-color:var(--lak); box-shadow:0 0 0 2px var(--lak); } .lav9-g button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 15%, var(--paper)); cursor:default; } .lav9-g button.no{ border-color:var(--pen); background:color-mix(in srgb, var(--pen) 12%, var(--paper)); }
.lav9-g b{ font:700 .8rem/1.2 var(--body); color:var(--graphite); text-align:center; }
.lav9-f{ text-align:center; font-size:1.12rem; line-height:1.3; min-height:46px; display:flex; align-items:center; justify-content:center; gap:8px; }
.lav9-cv{ display:inline-block; padding:2px 5px; border-radius:6px; background:color-mix(in srgb, var(--pen) 24%, var(--paper)); outline:1.5px dashed var(--pen); color:transparent; } .lav9-cv math{ opacity:0; }
.lav9-tr{ display:grid; grid-template-columns:minmax(0,1fr) 30px minmax(0,1.12fr); align-items:stretch; row-gap:4px; } .lav9-tr > div{ border:1.6px solid var(--line); border-radius:9px; background:var(--paper); padding:5px 4px; min-height:74px; box-sizing:border-box; text-align:center; font-size:.98rem; line-height:1.45; display:flex; flex-direction:column; justify-content:center; min-width:0; } .lav9-tr > div small{ display:block; font:700 .75rem/1.2 var(--body); color:var(--graphite); }
.lav9-tr > div.now{ border-color:var(--lak); box-shadow:0 0 0 1px var(--lak); } .lav9-tr > .off{ opacity:.13; } .lav9-tr > span{ display:grid; place-items:center; font:800 20px/1 var(--body); color:var(--lak); } .lav9-tr > span.w{ grid-column:1 / -1; min-height:20px; font-size:13px; }
`;
  if (!document.getElementById('lav9-css')) { const s = document.createElement('style'); s.id = 'lav9-css'; s.textContent = CSS; document.head.appendChild(s); }
  /* tiny maths writer for lines whose numbers are computed: {a/b} fraction, x^2 or x^[..] power, sin cos cosh sinh upright, other letters italic; the text is ours, never the user's */
  const mm = src => { let i = 0; const seq = end => { let o = ''; while (i < src.length && src[i] !== end) { const c = src[i]; let a, m;
        if (c === ' ') { i++; continue; }
        if (c === '{') { i++; const n = seq('/'); i++; const d = seq('}'); i++; a = `<mfrac><mrow>${n}</mrow><mrow>${d}</mrow></mfrac>`; }
        else if ((m = /^(sinh|cosh|sin|cos|or|and|even|odd)/.exec(src.slice(i)))) { i += m[0].length; a = `<mrow><mspace width=".12em"/><mi>${m[0]}</mi><mspace width=".12em"/></mrow>`; }
        else if (/[\d.]/.test(c)) { let s = ''; while (i < src.length && /[\d.]/.test(src[i])) s += src[i++]; a = `<mn>${s}</mn>`; }
        else if (/[a-zA-Zωπτ]/.test(c)) { i++; a = src[i] === '′' ? (i++, src[i] === '′' ? (i++, `<msup><mi>${c}</mi><mo>″</mo></msup>`) : `<msup><mi>${c}</mi><mo>′</mo></msup>`) : `<mi>${c}</mi>`; }
        else { i++; a = /[()[\]]/.test(c) ? `<mo stretchy="false">${c}</mo>` : c === '−' && /(^|[=(+·{/,[]\s*)$/.test(src.slice(0, i - 1)) ? '<mo form="prefix">−</mo>' : `<mo>${c === '<' ? '&lt;' : c === '>' ? '&gt;' : c}</mo>`; }
        while (src[i] === '^' || src[i] === '_') { const up = src[i] === '^'; i++; let e; if (src[i] === '[') { i++; e = seq(']'); i++; } else { const q = src[i++]; e = /\d/.test(q) ? `<mn>${q}</mn>` : `<mi>${q}</mi>`; } a = up ? `<msup><mrow>${a}</mrow><mrow>${e}</mrow></msup>` : `<msub><mrow>${a}</mrow><mrow>${e}</mrow></msub>`; }
        o += a; } return o; }; return `<math>${seq()}</math>`; };
  const T = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`, M = s => T(mm(s));
  /* a fraction for mm: −1/6 -> −{1/6}; co = as a coefficient (1 is not written); term = with its sign, for the second and later terms of a sum */
  const qf = q => { q = L.Q(q); const a = Math.abs(q.n), s = q.n < 0 ? '−' : ''; return s + (q.d === 1 ? a : `{${a}/${q.d}}`); };
  const co = q => { q = L.Q(q); return q.d === 1 && Math.abs(q.n) === 1 ? (q.n < 0 ? '−' : '') : qf(q); };
  const plus = s => s[0] === '−' ? ' − ' + s.slice(1) : ' + ' + s;
  /* lines of a worked solution: the lines up to step i are shown, the last one is marked */
  const Lines = ({ rows, i }) => html`<div className="lav9-ls">${rows.map((r, j) => html`<div key=${j} className=${j > i ? 'off' : j === i ? 'now' : ''}>${typeof r === 'string' ? M(r) : r}</div>`)}</div>`;
  const r2 = v => String(Math.round(v * 100) / 100).replace('-', '−');
  const Fg = ({ ar, en, art, children }) => html`<figure className="fig"><div className="fig-stage"><div className="lak" dir="ltr">${children}</div></div><${Cap} en=${en} ar=${art} showAr=${ar} /></figure>`;

  /* ── section 1: F(s) is an area. The area up to t = 8 is summed (Simpson), the whole area comes from the lecture's result ── */
  const AR = [['f = 1', () => 1, s => 1 / s, 0, '{1/s}'], ['f = t', t => t, s => 1 / (s * s), 0, '{1/s^2}'], ['f = e<sup>t/2</sup>', t => Math.exp(t / 2), s => 1 / (s - .5), .5, '{1/s − 0.5}']];
  const simpson = (f, a, b, n = 400) => { const h = (b - a) / n; let S = f(a) + f(b); for (let k = 1; k < n; k++) S += (k % 2 ? 4 : 2) * f(a + k * h); return S * h / 3; };
  function Area({ ar }) {
    const [k, setK] = useState(0), [s, setS] = useState(1), [, f, F, low, tx] = AR[k], g0 = t => Math.exp(-s * t) * f(t), ok = s > low, pts = Array.from({ length: 81 }, (_, i) => [i / 10, g0(i / 10)]);
    return html`<${Fg} ar=${ar} en=${ok ? 'The curve is e<sup>−st</sup> f(t). Its <b>whole area</b> from 0 to infinity is the number F(s). A bigger s pushes the curve down faster, so the area is smaller.' : 'Here s is not bigger than 0.5: the curve <b>does not go down to 0</b>, the area has no end, and F(s) does not exist. This is why we need s &gt; a.'}
      art=${ok ? 'المنحنى هو <bdi dir="ltr">e<sup>−st</sup> f(t)</bdi>، و <b>المساحة كلها</b> تحته من صفر لمالانهاية هي الرقم <bdi dir="ltr">F(s)</bdi>. كل ما s تكبر المنحنى ينزل أسرع والمساحة تصغر.' : 'هنا s مش أكبر من 0.5: المنحنى <b>مابينزلش لصفر</b> والمساحة مالهاش آخر، يعني <bdi dir="ltr">F(s)</bdi> مش موجودة. عشان كده الشرط <bdi dir="ltr">s &gt; a</bdi>.'}>
      <${Chips} items=${AR.map(a => a[0])} on=${k} pick=${setK} label="Choose f(t)" />
      <${Plot} x=${[0, 8]} y=${[0, 1.25]} h=${150} xt=${[2, 4, 6]} yt=${[1]} xl="t" yl="" label=${`e to the minus s t times f, with s = ${s}`} draw=${g => html`${g.poly([[0, 0], ...pts, [8, 0]], { c: ok ? 'k' : 'r', op: .25 })}${g.curve(g0, { c: ok ? 'k' : 'r' })}`} />
      <${Cells} items=${[['area up to t = 8', r2(simpson(g0, 0, 8))], ['whole area ' + mm('F(s) = ' + tx), ok ? r2(F(s)) : 'no value', ok ? 'k' : 'r']]} n=${2} />
      <${Slide} label="change s" val=${s} min=${.25} max=${3} step=${.25} v=${s} set=${setS} /></${Fg}>`;
  }

  /* ── section 3: the table as a matching game; a wrong tap says whose transform it is ── */
  const SETS = [['powers, e', [['1', '{1/s}'], ['t', '{1/s^2}'], ['t^n', '{n!/s^[n+1]}'], ['e^[at]', '{1/s − a}']], [2, 0, 3, 1]],
    ['cos, sin', [['cosωt', '{s/s^2 + ω^2}'], ['sinωt', '{ω/s^2 + ω^2}'], ['coshωt', '{s/s^2 − ω^2}'], ['sinhωt', '{ω/s^2 − ω^2}']], [3, 1, 0, 2]],
    ['numbers', [['t^3', '{6/s^4}'], ['e^[−2t]', '{1/s + 2}'], ['sin5t', '{5/s^2 + 25}'], ['cosh3t', '{s/s^2 − 9}']], [1, 3, 0, 2]]];
  function Table({ ar }) {
    const [k, setK] = useState(0), [done, setDone] = useState([]), [sel, setSel] = useState(null), [bad, setBad] = useState(null), [, P, ord] = SETS[k], all = done.length === 4;
    const go = j => { setK(j); setDone([]); setSel(null); setBad(null); };
    const tap = j => { if (sel == null || done.includes(j)) return; if (j === sel) { setDone(done.concat(j)); setSel(null); setBad(null); } else setBad(j); };
    const say = bad != null ? ['Not this one: it is the transform of ' + mm(P[bad][0]) + '. Look at what stands on top and at the sign below.', 'مش دي: دي تحويل ' + mm(P[bad][0]) + '. بص على اللي في البسط وعلى الإشارة اللي في المقام.']
      : all ? ['All four are right. Try the next set, then read them from right to left: that is the inverse transform.', 'الأربعة صح. جرّب المجموعة اللي بعدها، وبعدين اقراهم من اليمين للشمال: ده التحويل العكسي.']
      : sel != null ? ['Now tap the transform of ' + mm(P[sel][0]) + '.', 'دلوقتي دوس على تحويل ' + mm(P[sel][0]) + '.'] : ['Tap a function on the left, then its transform on the right.', 'دوس على دالة من الشمال، وبعدين على التحويل بتاعها من اليمين.'];
    return html`<${Fg} ar=${ar} en=${say[0]} art=${say[1]}><${Chips} items=${SETS.map(s => s[0])} on=${k} pick=${go} label="Choose a set" />
      <div className="lav9-g"><b>f(t)</b><b>F(s)</b>${P.map((p, i) => { const j = ord[i]; return [
        html`<button key=${'l' + i} className=${done.includes(i) ? 'ok' : sel === i ? 'sel' : ''} aria-pressed=${String(sel === i)} onClick=${() => { if (!done.includes(i)) { setSel(i); setBad(null); } }}>${M(p[0])}</button>`,
        html`<button key=${'r' + i} className=${done.includes(j) ? 'ok' : bad === j ? 'no' : ''} onClick=${() => tap(j)}>${done.includes(j) ? html`${M(P[j][0])} → ` : ''}${M(P[j][1])}</button>`]; })}</div></${Fg}>`;
  }

  /* ── section 7: multiplying by e^(at) moves the whole graph of F(s) by a ── */
  const SH = [['f = 1', 1, 1], ['f = t', 1, 2], ['f = t²', 2, 3]];
  function Shift({ ar }) {
    const [k, setK] = useState(1), [a, setA] = useState(2), [, c, n] = SH[k], F = s => c / s ** n, sa = a === 0 ? 's' : a > 0 ? `s − ${a}` : `s + ${-a}`, p = n > 1 ? '^' + n : '', fx = ['', 't', 't^2'][n - 1];
    const lhs = a === 0 ? (fx || '1') : fx + `e^[${a < 0 ? '−' : ''}${Math.abs(a) === 1 ? '' : Math.abs(a)}t]`;
    return html`<${Fg} ar=${ar} en=${a === 0 ? 'With a = 0 there is no exponential and nothing moves. Move the slider.' : `Multiplying f by e<sup>at</sup> slides the graph of F by ${Math.abs(a)} to the <b>${a > 0 ? 'right' : 'left'}</b>. In the formula <b>every</b> s becomes ${sa}: the sign turns around.`}
      art=${a === 0 ? 'لما <bdi dir="ltr">a = 0</bdi> مفيش exponential ومفيش حاجة بتتحرك. حرّك المؤشر.' : `ضرب الدالة في <bdi dir="ltr">e<sup>at</sup></bdi> بيزق رسمة F بمقدار ${Math.abs(a)} <b>${a > 0 ? 'يمين' : 'شمال'}</b>. وفي القانون <b>كل</b> s بتبقى <bdi dir="ltr">${sa}</bdi>، يعني الإشارة بتتعكس.`}>
      <${Chips} items=${SH.map(q => q[0])} on=${k} pick=${setK} label="Choose f(t)" />
      <${Plot} x=${[-4, 7]} y=${[0, 4]} h=${158} xt=${[-3, -1, 1, 3, 5]} yt=${[2]} xl="s" yl="F" label=${`F(s) and F(s minus a) with a = ${a}`} draw=${g => html`${g.curve(F, { c: 'y', a: .05, dash: true })}${g.seg(a, 0, a, 4, { c: 'r', dash: true })}${g.curve(s => F(s - a), { c: 'k', a: a + .05 })}`} />
      <div className="lav9-f">${M(`L[${lhs}] = {${c}/${n > 1 ? '(' + sa + ')' + p : sa}}`)}</div>
      <${Slide} label="change a" val=${r2(a)} min=${-3} max=${3} v=${a} set=${setA} /></${Fg}>`;
  }

  /* ── section 9: completing the square. From (p s + q) / (s² + b s + c) every line is computed ── */
  const lin = (a, v = 's') => a === 0 ? v : a > 0 ? `${v} − ${a}` : `${v} + ${-a}`;   // s − a
  const poly1 = (p, q) => (p === 1 ? 's' : p + 's') + (q ? plus(qf(q)) : '');
  const ex = (k, v = 't') => k === 0 ? '' : `e^[${k < 0 ? '−' : ''}${Math.abs(k) === 1 ? '' : Math.abs(k)}${v}]`;
  const square = ([p, q, b, c]) => { const a = -b / 2, w = Math.sqrt(c - a * a), rest = p * a + q, k = L.Q(L.div(rest, w)), D = `(${lin(a)})^2 + ${w * w}`;
    return { a, w, rest, k, rows: [`{${poly1(p, q)}/s^2${plus(qf(b))}s${plus(qf(c))}}`, `s^2${plus(qf(b))}s${plus(qf(c))} = ${D}`, `${poly1(p, q)} = (${lin(a)})${plus(qf(rest))}`,
      `{${lin(a)}/${D}}${k.n < 0 ? ' − ' : ' + '}${k.n === k.d ? '' : co(L.Q(L.str(k).replace('−', ''))) + ' · '}{${w}/${D}}`, `${ex(a)}(cos${w}t${plus(co(k))}sin${w}t)`] }; };
  const SQ = [[1, 0, -4, 20], [1, 8, 6, 34], [1, 6, 8, 65], [1, 0, -6, 73]], SQN = ['Example 2', 'Section 1', 'Section 2', 'Section 3'];
  function Square({ ar }) {
    const [k, setK] = useState(0), q = square(SQ[k]), A = `<bdi dir="ltr">${q.a > 0 ? 's − ' + q.a : 's + ' + -q.a}</bdi>`;
    const steps = [{ en: 'The bottom has no real factors, so partial fractions cannot help. We want the shape of the table: cos and sin with a shift.', ar: 'المقام مابيتحللش، فالكسور الجزئية مش هتنفع. عايزين شكل الجدول: cos و sin ومعاهم shift.' },
      { en: `<b>Step 1, complete the square.</b> Half of the number beside s goes inside the bracket. What is left is ω² = ${q.w * q.w}, so ω = ${q.w}.`, ar: `<b>الخطوة الأولى: كمل المربع.</b> نص الرقم اللي جنب s يدخل القوس، والباقي هو ω² = ${q.w * q.w} يعني ω بـ ${q.w}.` },
      { en: '<b>Step 2, write the top with the same bracket</b> and a rest.', ar: `<b>الخطوة التانية:</b> اكتب البسط بنفس القوس ${A} زائد باقي.` },
      { en: `<b>Step 3, give the sine its ω.</b> It needs ${q.w} on top, so the rest ${q.rest} is written as ${L.str(q.k)} · ${q.w}.`, ar: `<b>الخطوة التالتة: ادّي الـ sin الـ ω بتاعتها.</b> محتاجة ${q.w} في البسط، فالباقي ${q.rest} بنكتبه <bdi dir="ltr">${L.str(q.k)} · ${q.w}</bdi>.` },
      { en: '<b>Step 4, read the table</b> and multiply by the exponential of the shift. The sign turns around again.', ar: '<b>الخطوة الرابعة: اقرا الجدول</b> واضرب في الـ exponential بتاع الـ shift. الإشارة بتتعكس تاني.' }];
    return html`<${Steps} key=${k} ar=${ar} steps=${steps} ms=${4200} top=${html`<${Chips} items=${SQN} on=${k} pick=${setK} label="Choose an example" />`} draw=${(s, i) => html`<${Lines} rows=${q.rows} i=${i} />`} />`;
  }

  /* ── section 10: partial fractions, different linear factors. Cover a factor, put in its root: the constant is computed ── */
  const num = v => (v < 0 ? '−' : '') + Math.abs(v), sg = v => v < 0 ? `(${num(v)})` : String(v);
  const cover = ([[p, q], R]) => R.map((r, i) => { const N = p * r + q, ds = R.filter((_, j) => j !== i).map(x => r - x); return { r, N, ds, c: L.Q(L.div(N, ds.reduce((a, b) => a * b, 1))) }; });
  const PF = [['Method 2 (1)', [[1, 1], [0, -3, 2]]], ['Example 4', [[2, -1], [1, -1, -3]]], ['Example 5', [[3, 13], [-1, -3]]]];
  const fac = r => r === 0 ? 's' : `(${lin(r)})`;
  function Partial({ ar }) {
    const [k, setK] = useState(0), [[p, q], R] = PF[k][1], C = cover(PF[k][1]), n = R.length, top = poly1(p, q);
    const sum = C.map((x, i) => { const t = qf(x.c).replace('−', ''), s = `{${x.c.d === 1 ? t : L.str(x.c).replace('−', '')}/${x.r === 0 ? 's' : lin(x.r)}}`, z = x.c.d === 1 ? s : `${t} · {1/${x.r === 0 ? 's' : lin(x.r)}}`; return (x.c.n < 0 ? (i ? ' − ' : '−') : i ? ' + ' : '') + z; }).join('');
    const inv = C.map((x, i) => { const z = x.r === 0 ? qf(x.c) : co(x.c) + ex(x.r); return i ? plus(z) : z; }).join('');
    const steps = [{ en: 'The bottom is already factored. Every different factor gets <b>one constant</b> on top.', ar: 'المقام متحلل جاهز. كل عامل مختلف بياخد <b>ثابت واحد</b> في البسط.' },
      ...C.map(x => ({ en: `<b>Cover ${x.r === 0 ? 's' : lin(x.r)}</b> with your finger and put its root s = ${num(x.r)} in everything else. That is its constant ‡.`, ar: `<b>غطي العامل</b> <bdi dir="ltr">${x.r === 0 ? 's' : lin(x.r)}</bdi> بصباعك، وعوض بالجذر <bdi dir="ltr">s = ${num(x.r)}</bdi> في الباقي. ده الثابت بتاعه ‡.` })),
      { en: 'Write the sum of simple fractions, then read each one from the table.', ar: 'اكتب مجموع الكسور البسيطة، واقرا كل واحد من الجدول.' }];
    return html`<${Steps} key=${k} ar=${ar} steps=${steps} ms=${4200} top=${html`<${Chips} items=${PF.map(x => x[0])} on=${k} pick=${setK} label="Choose an example" />`} draw=${(s, i) => { const h = i >= 1 && i <= n ? i - 1 : -1; return html`
      <div className="lav9-f" style=${{ flexDirection: 'column', gap: '3px' }}><span>${M(top)}</span><span style=${{ borderTop: '1.8px solid var(--ink)', paddingTop: '4px', display: 'flex', gap: '4px' }}>${R.map((r, j) => html`<span key=${j} className=${j === h ? 'lav9-cv' : ''} style=${{ padding: '2px 4px' }}>${M(fac(r))}</span>`)}</span></div>
      <div style=${{ height: '6px' }}></div><${Lines} rows=${C.map(x => `s = ${num(x.r)}:  {${num(x.N)}/${x.ds.map(sg).join('·')}} = ${qf(x.c)}`)} i=${i === 0 ? -1 : i - 1} />
      <div className="lav9-f" style=${{ opacity: i > n ? 1 : 0, flexDirection: 'column', gap: '4px', marginTop: '6px', fontSize: '1rem' }}><span>${M(sum)}</span><span>${M('L^[−1] = ' + inv)}</span></div>`; }} />`;
  }

  /* ── section 11: the round trip t-space -> s-space -> t-space ── */
  const TR = [['Example 1', ['y′ + 2y = 0', 'y(0) = 1'], ['sY − 1 + 2Y = 0'], ['Y = {1/s + 2}'], ['y = e^[−2t]']],
    ['Example 2', ['y′ − 4y = 1', 'y(0) = 1'], ['sY − 1 − 4Y = {1/s}'], ['Y = {1/s − 4}', '+ {1/s(s − 4)}'], ['y = {5/4}e^[4t]', '− {1/4}']],
    ['Example 5', ['y′′ + 4y′', '+ 3y = 0', 'y(0) = 3', 'y′(0) = 1'], ['(s^2 + 4s + 3)Y', '= 3s + 13'], ['Y = {5/s + 1}', '− {2/s + 3}'], ['y = 5e^[−t]', '− 2e^[−3t]']]];
  const TRS = [{ en: 'We start in the <b>t world</b>: a differential equation with its initial values. Solving it here is hard.', ar: 'بنبدأ في <b>عالم t</b>: معادلة تفاضلية ومعاها القيم الابتدائية. الحل هنا صعب.' },
    { en: '<b>Go: apply L to both sides.</b> y′ becomes sY − y(0), so the initial values enter now. No derivative is left.', ar: '<b>روح: طبّق L على الطرفين.</b> الـ y′ بتبقى <bdi dir="ltr">sY − y(0)</bdi>، يعني القيم الابتدائية بتدخل هنا. ومفيش مشتقات تاني.' },
    { en: '<b>Solve in the s world.</b> It is only algebra: get Y alone, then split it into simple fractions.', ar: '<b>حل في عالم s.</b> ده جبر عادي: هات Y لوحدها، وبعدين قسمها لكسور بسيطة.' },
    { en: '<b>Come back: apply L<sup>−1</sup>.</b> Read the table backwards. Then check y(0).', ar: '<b>ارجع: طبّق المعكوس.</b> اقرا الجدول بالعكس، وبعدين راجع <bdi dir="ltr">y(0)</bdi>.' }];
  function Trip({ ar }) {
    const [k, setK] = useState(0), X = TR[k], box = (i, j, name) => html`<div className=${j > i ? 'off' : j === i ? 'now' : ''}><small>${name}</small>${X[j + 1].map((r, q) => html`<span key=${q}>${M(r)}</span>`)}</div>`;
    return html`<${Steps} key=${k} ar=${ar} steps=${TRS} ms=${4600} top=${html`<${Chips} items=${TR.map(x => x[0])} on=${k} pick=${setK} label="Choose an example" />`} draw=${(s, i) => html`<div className="lav9-tr">
      ${box(i, 0, 't world: the problem')}<span className=${i < 1 ? 'off' : ''}>→</span>${box(i, 1, 's world: algebra')}<span className=${'w' + (i < 2 ? ' off' : '')} style=${{ justifyItems: 'end', paddingRight: '24%' }}>solve ↓</span>
      ${box(i, 3, 't world: the solution')}<span className=${i < 3 ? 'off' : ''}>←</span>${box(i, 2, 's world: Y alone')}</div>`} />`;
  }

  /* ── section 12: the four second order answers; y(0) and y'(0) are computed from the answer itself ── */
  const SOL = [
    { n: 'Ex. 3', de: 'y′′ + 4y = e^[−t]', y: [['1/5', 'e', -1], ['9/5', 'c', 2], ['3/5', 's', 2]], w: [6, -3, 3], xt: [2, 4], yt: [-2, 2] },
    { n: 'Ex. 4', de: 'y′′ + 4y′ + 3y = e^[t]', y: [['1/8', 'e', 1], ['3/4', 'e', -1], ['-7/8', 'e', -3]], w: [3, 0, 3], xt: [1, 2], yt: [1, 2] },
    { n: 'Ex. 5', de: 'y′′ + 4y′ + 3y = 0', y: [[5, 'e', -1], [-2, 'e', -3]], w: [4, 0, 4], xt: [1, 2, 3], yt: [1, 2, 3] },
    { n: 'Ex. 6', de: 'y′′ − 5y′ + 6y = e^[−t]', y: [['9/4', 'e', 3], ['-7/3', 'e', 2], ['1/12', 'e', -1]], w: [1, 0, 30], xt: [.5], yt: [10, 20] }];
  const at = (Y, t) => Y.reduce((a, [c, f, k]) => a + L.val(c) * (f === 'e' ? Math.exp(k * t) : f === 'c' ? Math.cos(k * t) : Math.sin(k * t)), 0);
  const y0 = Y => Y.reduce((a, [c, f]) => f === 's' ? a : L.add(a, c), L.Q(0)), d0 = Y => Y.reduce((a, [c, f, k]) => f === 'c' ? a : L.add(a, L.mul(c, k)), L.Q(0));
  const wr = Y => Y.map(([c, f, k], i) => { const z = co(c) + (f === 'e' ? ex(k) : (f === 'c' ? 'cos' : 'sin') + k + 't'); return i ? plus(z) : z; }).join('');
  function Start({ ar }) {
    const [k, setK] = useState(0), S = SOL[k], a = y0(S.y), b = d0(S.y), [T1, lo, hi] = S.w, q = T1 / 5;
    return html`<${Fg} ar=${ar} en=${`Put t = 0 in the answer: the height is <b>y(0) = ${L.str(a)}</b> and the red slope is <b>y′(0) = ${L.str(b)}</b>. Both must be the numbers given in the question.`}
      art=${`حط <bdi dir="ltr">t = 0</bdi> في الإجابة: الارتفاع <bdi dir="ltr">y(0) = ${L.str(a)}</bdi> والميل الأحمر <bdi dir="ltr">y′(0) = ${L.str(b)}</bdi>. الاتنين لازم يبقوا نفس أرقام السؤال.`}>
      <${Chips} items=${SOL.map(x => x.n)} on=${k} pick=${setK} label="Choose an example" /><div className="lav9-f" style=${{ flexDirection: 'column', fontSize: '.98rem', gap: '2px' }}><span>${M(S.de)}</span><span>${M('y = ' + wr(S.y))}</span></div>
      <${Plot} x=${[0, T1]} y=${[lo, hi]} h=${150} xt=${S.xt} yt=${S.yt} xl="t" yl="y" label=${'The solution of ' + S.n} draw=${g => html`${g.curve(t => at(S.y, t))}${g.seg(0, L.val(a), q, L.val(a) + L.val(b) * q, { c: 'r', w: 2.6 })}${g.dot(0, L.val(a), { c: 'r' })}`} />
      <${Cells} n=${2} items=${[['y(0)', L.str(a), 'r'], ['y′(0)', L.str(b), 'r']]} /></${Fg}>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'la-lap-area': Area, 'la-lap-table': Table, 'la-lap-shift': Shift, 'la-lap-square': Square, 'la-lap-partial': Partial, 'la-lap-trip': Trip, 'la-lap-start': Start });
})();

/* ── part L10 ── */
// Linear Algebra visuals, Lecture 10 (Fourier series): the period of sin nx, the coefficients as signed areas, partial sums that build the four waves of the lecture and the book,
// the number series that ends at pi squared over 8, the even / odd test, and the sawtooth built one sine at a time.
// All curves, areas, coefficients and sums are computed here from the definitions.
(function () {
  const L = window.LAKIT; if (!L) return;
  const { useState } = React;
  const { html, Cap } = window.FIGKIT, { Chips, Slide, Cells, Steps, Plot } = L;
  const CSS = `
.lav10-f{ text-align:center; font-size:1.02rem; line-height:1.4; min-height:40px; display:flex; align-items:center; justify-content:center; }
.lav10-c2 + .lav10-c2{ margin-top:-2px; }
`;
  if (!document.getElementById('lav10-css')) { const s = document.createElement('style'); s.id = 'lav10-css'; s.textContent = CSS; document.head.appendChild(s); }
  /* tiny maths writer for lines whose numbers are computed: {a/b} fraction, x^2 or x^[..] power, sin cos cosh sinh upright, other letters italic; the text is ours, never the user's */
  const mm = src => { let i = 0; const seq = end => { let o = ''; while (i < src.length && src[i] !== end) { const c = src[i]; let a, m;
        if (c === ' ') { i++; continue; }
        if (c === '{') { i++; const n = seq('/'); i++; const d = seq('}'); i++; a = `<mfrac><mrow>${n}</mrow><mrow>${d}</mrow></mfrac>`; }
        else if ((m = /^(sinh|cosh|sin|cos|or|and|even|odd)/.exec(src.slice(i)))) { i += m[0].length; a = `<mrow><mspace width=".12em"/><mi>${m[0]}</mi><mspace width=".12em"/></mrow>`; }
        else if (/[\d.]/.test(c)) { let s = ''; while (i < src.length && /[\d.]/.test(src[i])) s += src[i++]; a = `<mn>${s}</mn>`; }
        else if (/[a-zA-Zωπτ]/.test(c)) { i++; a = src[i] === '′' ? (i++, src[i] === '′' ? (i++, `<msup><mi>${c}</mi><mo>″</mo></msup>`) : `<msup><mi>${c}</mi><mo>′</mo></msup>`) : `<mi>${c}</mi>`; }
        else { i++; a = /[()[\]]/.test(c) ? `<mo stretchy="false">${c}</mo>` : c === '−' && /(^|[=(+·{/,[]\s*)$/.test(src.slice(0, i - 1)) ? '<mo form="prefix">−</mo>' : `<mo>${c === '<' ? '&lt;' : c === '>' ? '&gt;' : c}</mo>`; }
        while (src[i] === '^' || src[i] === '_') { const up = src[i] === '^'; i++; let e; if (src[i] === '[') { i++; e = seq(']'); i++; } else { const q = src[i++]; e = /\d/.test(q) ? `<mn>${q}</mn>` : `<mi>${q}</mi>`; } a = up ? `<msup><mrow>${a}</mrow><mrow>${e}</mrow></msup>` : `<msub><mrow>${a}</mrow><mrow>${e}</mrow></msub>`; }
        o += a; } return o; }; return `<math>${seq()}</math>`; };
  const T = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`, M = s => T(mm(s));
  /* a fraction for mm: −1/6 -> −{1/6}; co = as a coefficient (1 is not written); term = with its sign, for the second and later terms of a sum */
  const qf = q => { q = L.Q(q); const a = Math.abs(q.n), s = q.n < 0 ? '−' : ''; return s + (q.d === 1 ? a : `{${a}/${q.d}}`); };
  const co = q => { q = L.Q(q); return q.d === 1 && Math.abs(q.n) === 1 ? (q.n < 0 ? '−' : '') : qf(q); };
  const plus = s => s[0] === '−' ? ' − ' + s.slice(1) : ' + ' + s;
  /* lines of a worked solution: the lines up to step i are shown, the last one is marked */
  const Lines = ({ rows, i }) => html`<div className="lav10-ls">${rows.map((r, j) => html`<div key=${j} className=${j > i ? 'off' : j === i ? 'now' : ''}>${typeof r === 'string' ? M(r) : r}</div>`)}</div>`;
  const PI = Math.PI, r3 = v => { const x = Math.round(v * 1000) / 1000 || 0; return String(x).replace('-', '−'); }, bd = s => `<bdi dir="ltr">${s}</bdi>`;
  const Fg = ({ ar, en, art, children }) => html`<figure className="fig"><div className="fig-stage"><div className="lak" dir="ltr">${children}</div></div><${Cap} en=${en} ar=${art} showAr=${ar} /></figure>`;
  /* a finer curve than the kit's: the high terms need many points */
  const fine = (g, f, a, b, c, o = {}) => html`<path d=${g.path(Array.from({ length: 721 }, (_, k) => { const x = a + (b - a) * k / 720; return [x, f(x)]; }))} fill="none" stroke=${L.COL[c]} strokeWidth=${o.w || 2.6} strokeDasharray=${o.dash ? '6 5' : null} strokeLinejoin="round" />`;
  const pim = q => q === 0 ? '0' : (q < 0 ? '−' : '') + (Math.abs(q) === 1 ? '' : Math.abs(q)) + 'π', piTicks = (g, qs, y) => qs.map(q => html`<g key=${q}>${g.seg(q * PI, y - .001, q * PI, y + .001, { c: 'y', w: 5 })}${g.text(q * PI, y, pim(q), { a: 'middle', dy: 18, c: 'y' })}</g>`);

  /* ── section 1: sin nx fits n times in 2 pi ── */
  function Period({ ar }) {
    const [k, setK] = useState(0), [n, setN] = useState(2), f = x => k ? Math.cos(n * x) : Math.sin(n * x), nm = k ? 'cos' : 'sin', p = 2 * PI / n;
    return html`<${Fg} ar=${ar} en=${`The coloured piece is one period: <b>2π/${n} ≈ ${r3(p)}</b>. It fits <b>${n}</b> time${n > 1 ? 's' : ''} between 0 and 2π, so ${nm} ${n > 1 ? n : ''}x also repeats after 2π. That is why the whole sum has period 2π.`}
      art=${`الجزء الملون دورة واحدة: ${bd(`2π/${n} ≈ ${r3(p)}`)}. عدد مرات دخولها بين صفر و ${bd('2π')} هو <b>${n}</b>، يعني الدالة بترجع لنفسها كمان بعد ${bd('2π')}. عشان كده المجموع كله دورته ${bd('2π')}.`}>
      <${Chips} items=${['sin nx', 'cos nx']} on=${k} pick=${setK} label="Choose a function" />
      <${Plot} x=${[0, 2 * PI + .25]} y=${[-1.75, 1.35]} h=${160} yt=${[]} xl="" yl="" label=${`${nm} ${n}x from 0 to 2 pi`} draw=${g => html`${g.poly([[0, -1.1], [0, 1.1], [p, 1.1], [p, -1.1]], { c: 'k', op: .16 })}${fine(g, f, 0, 2 * PI, 'y')}${fine(g, f, 0, p, 'k', { w: 3.6 })}${g.seg(0, -1.2, p, -1.2, { c: 'k', w: 3 })}${g.text(p, -1.2, n === 1 ? '2π' : n === 2 ? 'π' : `2π/${n}`, { a: n === 1 ? 'end' : 'middle', dy: 20, c: 'k' })}${n > 2 ? g.text(2 * PI, -1.2, '2π', { a: 'end', dy: 20, c: 'y' }) : ''}`} />
      <${Slide} label="change n" val=${n} min=${1} max=${6} v=${n} set=${setN} /></${Fg}>`;
  }

  /* ── section 3: a coefficient is a signed area. The areas are summed numerically (Simpson) on each side of 0 ── */
  const FX = { sq: x => x >= 0 ? 1 : 0, id: x => x }, AS = [['0/1 with sin', 'sq', 's'], ['0/1 with cos', 'sq', 'c'], ['x with sin', 'id', 's'], ['x with cos', 'id', 'c']];
  const simp = (f, a, b, m = 600) => { const h = (b - a) / m; let S = f(a) + f(b); for (let k = 1; k < m; k++) S += (k % 2 ? 4 : 2) * f(a + k * h); return S * h / 3; };
  const integ = (f, a, b) => simp(f, a, -1e-12) + simp(f, 0, b);
  function Area({ ar }) {
    const [k, setK] = useState(0), [n, setN] = useState(1), [, fk, tr] = AS[k], h = x => FX[fk](x) * (tr === 's' ? Math.sin(n * x) : Math.cos(n * x)), pos = integ(x => Math.max(h(x), 0), -PI, PI), neg = integ(x => Math.max(-h(x), 0), -PI, PI), c = (pos - neg) / PI, z = Math.abs(c) < 1e-6, xs = Array.from({ length: 241 }, (_, i) => -PI + i * PI / 120), Y = fk === 'sq' ? 1.25 : 3.4, nm = (tr === 's' ? 'b' : 'a');
    return html`<${Fg} ar=${ar} en=${`Multiply f by ${tr === 's' ? 'sin' : 'cos'} nx, then green area minus red area, divided by π. That number is <b>${nm}<sub>${n}</sub> = ${z ? 0 : r3(c)}</b>.${z ? ' Here green and red are equal, so this wave is not in f.' : ''}`}
      art=${`اضرب f في ${tr === 's' ? 'sin' : 'cos'}، وبعدين المساحة الخضرا ناقص الحمرا، على ${bd('π')}. الرقم ده هو ${bd(`${nm}<sub>${n}</sub> = ${z ? 0 : r3(c)}`)}.${z ? ' هنا الأخضر قد الأحمر، يعني الموجة دي مش موجودة في الدالة.' : ''}`}>
      <${Chips} items=${AS.slice(0, 2).map(a => a[0])} on=${k} pick=${setK} label="Choose f and the wave" /><${Chips} items=${AS.slice(2).map(a => a[0])} on=${k - 2} pick=${j => setK(j + 2)} label="Choose f and the wave, second row" />
      <${Plot} x=${[-PI - .1, PI + .3]} y=${[-Y, Y]} h=${142} xl="" yl="" label=${`f times the wave for n = ${n}`} draw=${g => html`${g.poly([[-PI, 0], ...xs.map(x => [x, Math.max(h(x), 0)]), [PI, 0]], { c: 'g', op: .4 })}${g.poly([[-PI, 0], ...xs.map(x => [x, Math.min(h(x), 0)]), [PI, 0]], { c: 'r', op: .35 })}${g.text(-PI, 0, '−π', { dy: 17, c: 'y' })}${g.text(PI, 0, 'π', { dy: 17, a: 'end', c: 'y' })}`} />
      <${Cells} items=${[['green', r3(pos), 'g'], ['red', r3(neg), 'r'], [`(green − red)/π`, z ? '0' : r3(c), 'k']]} />
      <${Slide} label="change n" val=${n} min=${1} max=${6} v=${n} set=${setN} /></${Fg}>`;
  }

  /* ── section 5: partial sums. a(n), b(n) are the results of the lecture; the tests compare them with the integrals ── */
  const odd = n => n % 2 === 1, sgn = n => odd(n) ? 1 : -1;
  const WV = [
    { n: 'square', L: PI, f: x => x >= 0 ? 1 : 0, a0: 1, a: () => 0, b: n => odd(n) ? 2 / (n * PI) : 0, y: [-.55, 1.45], j: 0, jn: 'x = 0', q: [PI / 2, 'x = π/2'], cut: [0], en: 'Only odd n add something: n = 1, 3, 5, ... At the jump every sum is exactly ½.', ar: 'الـ n الفردية بس اللي بتضيف: 1 و 3 و 5. وعند القفزة كل المجاميع نص بالظبط.' },
    { n: 'triangle', L: 1, f: x => Math.abs(x), a0: 1, a: n => odd(n) ? -4 / (n * n * PI * PI) : 0, b: () => 0, y: [-.45, 1.3], j: 0, jn: 'x = 0', q: [1, 'x = 1'], cut: [], en: 'No jumps, so it fits very fast: the terms shrink like 1/n². Only cosines, only odd n.', ar: 'مفيش قفزات، فبتلزق بسرعة: الحدود بتصغر زي <bdi dir="ltr">1/n²</bdi>. وكلها cos، و n فردية بس.' },
    { n: 'sawtooth', L: PI, f: x => x, a0: 0, a: () => 0, b: n => 2 * sgn(n) / n, y: [-5, 4.2], j: PI, jn: 'x = π', q: [PI / 2, 'x = π/2'], cut: [], en: 'Every n adds a sine, with signs + − + −. At the jump the sum is 0, the average of π and −π.', ar: 'كل n بتضيف sin، والإشارات بتتبدل. وعند القفزة المجموع صفر، متوسط الطرفين.' },
    { n: '0 then x', L: 3, f: x => x > 0 ? x : 0, a0: 1.5, a: n => 3 * ((-1) ** n - 1) / (n * n * PI * PI), b: n => 3 * sgn(n) / (n * PI), y: [-1.3, 3.9], j: 3, jn: 'x = 3', q: [1.5, 'x = 1.5'], cut: [], en: 'Neither even nor odd: cosines and sines together. At the jump the sum goes to 1.5, the average of 3 and 0.', ar: 'لا زوجية ولا فردية: cos و sin مع بعض. وعند القفزة المجموع بيروح لـ 1.5، متوسط 3 وصفر.' }];
  const S = (w, N) => x => { let s = w.a0 / 2; for (let n = 1; n <= N; n++) s += w.a(n) * Math.cos(n * PI * x / w.L) + w.b(n) * Math.sin(n * PI * x / w.L); return s; };
  window.LAFOUR = { WV, S, integ };
  function Build({ ar }) {
    const [k, setK] = useState(0), [N, setN] = useState(3), w = WV[k], s = S(w, N), l = w.L, pi = l === PI, per = [-1, 0, 1];
    return html`<${Fg} ar=${ar} en=${N === 0 ? 'N = 0: only the constant a₀/2, the <b>average height</b> of the graph. Now add waves.' : `The sum of the terms up to <b>n = ${N}</b>. ${w.en}`} art=${N === 0 ? `عند ${bd('N = 0')} فيه الثابت ${bd('a₀/2')} بس، وهو <b>متوسط ارتفاع</b> الرسمة. زوّد موجات.` : `مجموع الحدود لحد ${bd('n = ' + N)}. ${w.ar}`}>
      <${Chips} items=${WV.map(x => x.n)} on=${k} pick=${setK} label="Choose a wave" />
      <${Plot} x=${[-1.6 * l, 1.6 * l]} y=${w.y} h=${160} xt=${pi ? [] : l === 1 ? [-1, 1] : [-3, 3]} xl="" yl="" label=${`${w.n}: partial sum up to n = ${N}`} draw=${g => html`${per.map(m => { const a = Math.max(-1.6 * l, (2 * m - 1) * l), b = Math.min(1.6 * l, (2 * m + 1) * l), F = x => w.f(x - 2 * m * l), e = 1e-6; return html`<g key=${m}>${w.cut.length ? html`${fine(g, F, a, Math.max(a, 2 * m * l - e), 'y', { w: 2.2 })}${b > 2 * m * l ? fine(g, F, 2 * m * l, b - e, 'y', { w: 2.2 }) : ''}` : fine(g, F, a + e, b - e, 'y', { w: 2.2 })}</g>`; })}
        ${fine(g, s, -1.6 * l, 1.6 * l, 'k', { w: 2.4 })}${pi ? piTicks(g, [-1, 1], 0) : ''}${g.dot(w.j, s(w.j), { c: 'r', r: 5 })}`} />
      <${Cells} n=${2} items=${[[`sum at ${w.jn}`, r3(s(w.j)), 'r'], [`sum at ${w.q[1]}, f = ${r3(w.f(w.q[0]))}`, r3(s(w.q[0])), 'k']]} />
      <${Slide} label="terms up to N" val=${N} min=${0} max=${15} v=${N} set=${setN} /></${Fg}>`;
  }

  /* ── section 7: 1 + 1/9 + 1/25 + ... climbs to pi squared over 8 ── */
  function PiSum({ ar }) {
    const [K, setK] = useState(3), T0 = PI * PI / 8, s = k => { let S0 = 0; for (let i = 1; i <= k; i++) S0 += 1 / (2 * i - 1) ** 2; return S0; };
    return html`<${Fg} ar=${ar} en=${`After ${K} term${K > 1 ? 's' : ''} the sum is ${s(K).toFixed(4)}. The red line is <b>π²/8 = ${T0.toFixed(4)}</b>. The dots climb to it and never pass it, because every term is positive.`}
      art=${`عدد الحدود ${K}، والمجموع ${s(K).toFixed(4)}. والخط الأحمر هو ${bd('π²/8 = ' + T0.toFixed(4))}. النقط بتطلع ناحيته ومابتعديهوش، لأن كل الحدود موجبة.`}>
      <div className="lav10-f">${M(['1', '{1/9}', '{1/25}', '{1/49}'].slice(0, Math.min(K, 4)).join(' + ') + (K > 5 ? ' + …' : '') + (K > 4 ? ` + {1/${(2 * K - 1) ** 2}}` : ''))}</div>
      <${Plot} x=${[0, 12.6]} y=${[.9, 1.3]} h=${150} xt=${[2, 4, 6, 8, 10, 12]} yt=${[1, 1.1, 1.2]} xl="" yl="" label="The partial sums and the line pi squared over 8" draw=${g => html`${g.seg(0, T0, 12.6, T0, { c: 'r', dash: true, w: 2.4 })}${Array.from({ length: K }, (_, i) => html`<g key=${i}>${g.dot(i + 1, s(i + 1), { c: i === K - 1 ? 'k' : 'y', r: i === K - 1 ? 6 : 4.5 })}</g>`)}`} />
      <${Cells} n=${2} items=${[['the sum now', s(K).toFixed(4), 'k'], ['still missing', (T0 - s(K)).toFixed(4), 'r']]} />
      <${Slide} label="number of terms" val=${K} min=${1} max=${12} v=${K} set=${setK} /></${Fg}>`;
  }

  /* ── section 8: the even / odd test. The verdict is found by comparing f(-x) with f(x) at many points ── */
  const EV = [['x²', x => x * x, 5], ['cos x', Math.cos, 1.5], ['2 sin² x', x => 2 * Math.sin(x) ** 2, 2.4], ['x³', x => x ** 3, 5], ['sin x', Math.sin, 1.5], ['0/1 wave', x => x >= 0 ? 1 : 0, 1.5]];
  const kind = f => { let e = 1, o = 1; for (let i = 1; i <= 60; i++) { const x = i * .05; if (Math.abs(f(-x) - f(x)) > 1e-9) e = 0; if (Math.abs(f(-x) + f(x)) > 1e-9) o = 0; } return e ? 'even' : o ? 'odd' : 'neither'; };
  function Even({ ar }) {
    const [k, setK] = useState(0), [x, setX] = useState(1.5), [nm, f, Y] = EV[k], v = kind(f), step = k === 5;
    const say = { even: ['The two dots have the <b>same height</b>: f(−x) = f(x). Even: mirror in the <b>y-axis</b>. So all b<sub>n</sub> = 0.', `النقطتين على <b>نفس الارتفاع</b>: ${bd('f(−x) = f(x)')}. زوجية، ومراية حوالين <b>محور y</b>. يبقى كل ${bd('b<sub>n</sub> = 0')}.`], odd: ['The two heights are <b>opposite</b>: f(−x) = −f(x). Odd: symmetric about the <b>origin</b>. So a<sub>0</sub> and all a<sub>n</sub> are 0.', `الارتفاعين <b>عكس بعض</b>: ${bd('f(−x) = −f(x)')}. فردية، ومتماثلة حوالين <b>نقطة الأصل</b>. يبقى ${bd('a<sub>0</sub>')} وكل ${bd('a<sub>n</sub>')} أصفار.`], neither: ['Not equal and not opposite: <b>neither</b>. No shortcut, calculate all three coefficients.', 'لا متساويين ولا عكس بعض: <b>لا زوجية ولا فردية</b>. مفيش اختصار، احسب التلات معاملات.'] }[v];
    return html`<${Fg} ar=${ar} en=${say[0]} art=${say[1]}>
      <${Chips} items=${EV.slice(0, 3).map(e => e[0])} on=${k} pick=${setK} label="Choose a function" /><${Chips} items=${EV.slice(3).map(e => e[0])} on=${k - 3} pick=${j => setK(j + 3)} label="Choose a function, second row" />
      <${Plot} x=${[-3.1, 3.3]} y=${[v === 'even' ? -.25 * Y : -Y, Y]} h=${142} xl="" yl="" label=${`${nm}: ${v}`} draw=${g => html`${step ? html`${g.seg(-3.1, 0, 0, 0, { c: 'k', w: 3 })}${g.seg(0, 1, 3.1, 1, { c: 'k', w: 3 })}` : g.curve(f)}${Math.abs(f(x)) <= Y ? html`${g.seg(x, 0, x, f(x), { c: 'g', dash: true })}${g.dot(x, f(x), { c: 'g' })}${g.seg(-x, 0, -x, f(-x), { c: 'r', dash: true })}${g.dot(-x, f(-x), { c: 'r' })}` : ''}`} />
      <${Cells} items=${[[`f(−${x})`, r3(f(-x)), 'r'], [`f(${x})`, r3(f(x)), 'g'], ['verdict', v, 'k']]} />
      <${Slide} label="move x" val=${x} min=${.25} max=${k === 3 ? 1.5 : k === 0 ? 2 : 3} step=${.25} v=${x} set=${setX} /></${Fg}>`;
  }

  /* ── section 11: f(x) = x on (-pi, pi), one sine at a time ── */
  const SW = WV[2], TM = ['2 sin x', '− sin 2x', '+ {2/3} sin 3x', '− {1/2} sin 4x', '+ {2/5} sin 5x'];
  const TS = [{ en: 'f is odd: a₀ and all aₙ are 0. We only need sines. The first one: b₁ = 2.', ar: 'الدالة فردية: كل معاملات الـ cos أصفار. محتاجين sin بس. أول واحدة معاملها 2.' }, { en: 'n = 2: b₂ = −1. To the right of 0 the green wave first pulls the sum down, then pushes it up near π.', ar: 'التانية: معاملها <bdi dir="ltr">−1</bdi>. على يمين الصفر الموجة الخضرا بتنزّل المجموع في الأول، وبعدين ترفعه ناحية <bdi dir="ltr">π</bdi>.' },
    { en: 'n = 3: b₃ = 2/3. The sum hugs the straight line better.', ar: 'التالتة: معاملها <bdi dir="ltr">2/3</bdi>. المجموع بيقرب أكتر من الخط.' }, { en: 'n = 4: b₄ = −1/2. The signs change every time: that is (−1)ⁿ⁺¹.', ar: 'الرابعة: معاملها <bdi dir="ltr">−1/2</bdi>. الإشارة بتتبدل كل مرة.' }, { en: 'n = 5: b₅ = 2/5. At x = ±π the sum is still 0: the average at the jump.', ar: 'الخامسة: معاملها <bdi dir="ltr">2/5</bdi>. وعند <bdi dir="ltr">±π</bdi> المجموع لسه صفر: متوسط القفزة.' }];
  function Terms({ ar }) {
    return html`<${Steps} ar=${ar} steps=${TS} ms=${4000} draw=${(q, i) => html`<div className="lav10-f" style=${{ flexWrap: 'wrap' }}>${M(TM.slice(0, i + 1).join(' '))}</div>
      <${Plot} x=${[-PI - .15, PI + .15]} y=${[-3.7, 3.7]} h=${186} xl="" yl="" label=${`The first ${i + 1} terms of the sawtooth`} draw=${g => html`${g.seg(-PI, -PI, PI, PI, { c: 'y', w: 2 })}${i ? fine(g, S(SW, i), -PI, PI, 'y', { dash: true, w: 1.6 }) : ''}${fine(g, x => SW.b(i + 1) * Math.sin((i + 1) * x), -PI, PI, 'g', { w: 2 })}${fine(g, S(SW, i + 1), -PI, PI, 'k', { w: 3 })}${g.text(-PI, 0, '−π', { dy: 18, c: 'y' })}${g.text(PI, 0, 'π', { dy: 18, a: 'end', c: 'y' })}`} />
      <${Cells} items=${[['old sum', 'dashed'], ['new term', `n = ${i + 1}`, 'g'], ['new sum', 'thick', 'k']]} />`} />`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'la-four-period': Period, 'la-four-area': Area, 'la-four-build': Build, 'la-four-pi': PiSum, 'la-four-even': Even, 'la-four-terms': Terms });
})();
