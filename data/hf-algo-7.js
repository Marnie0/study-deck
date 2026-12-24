// Head First chapter for Analysis of Algorithms Lecture 7 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Greedy against dynamic programming, the travelling salesman by the reduced matrix (the reader fills it), fixed and variable codes, prefix codes, Huffman trees (the reader builds them).
(function () {
  const H = window.HF; H.chapters.algo = H.chapters.algo || {};
  const { html, T } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';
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
.hfb .hf-algo7-svg{ display:block; width:100%; height:auto; margin:0 auto; font-family:var(--body); direction:ltr; }
.hfb .hf-algo7-mx{ display:grid; gap:3px; direction:ltr; font:600 15px/1.1 var(--mono); }
.hfb .hf-algo7-mx > *{ min-width:0; min-height:27px; margin:0; padding:0; display:flex; align-items:center; justify-content:center; gap:1px; border:1.5px solid transparent; border-radius:6px; background:var(--paper); color:var(--ink); font:inherit; }
.hfb .hf-algo7-mx > .hf-algo7-hd{ background:none; font-family:var(--body); font-weight:800; }
.hfb .hf-algo7-mx > .hf-algo7-z{ border-color:var(--hf-k); font-weight:800; }
.hfb .hf-algo7-mx > .hf-algo7-best{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); font-weight:800; }
.hfb .hf-algo7-mx > .hf-algo7-dim{ opacity:.45; } .hfb .hf-algo7-mx > .hf-algo7-shut{ border:1.5px dashed var(--graphite); }
.hfb .hf-algo7-mx > .hf-algo7-hot{ box-shadow:inset 0 0 0 2px var(--hf-k); } .hfb .hf-algo7-mx > .hf-algo7-sub{ background:none; color:var(--hf-red); font-size:14px; font-weight:700; }
.hfb .hf-algo7-mx small{ font:700 12px/1 var(--mono); } .hfb .hf-algo7-mx > button{ cursor:pointer; }
`;
  // the code tree. Leaves keep the place they have in the finished tree, so the tree grows without jumping. upto = merges done
  function Tree({ h, upto = 99, cur = -1, bits = true, step, path }) {
    const pos = {}, order = [], deep = {}; let md = 0;
    const lay = (n, d) => { deep[n.id] = d; md = Math.max(md, d); if (n.l) { lay(n.l, d + 1); lay(n.r, d + 1); pos[n.id] = (pos[n.l.id] + pos[n.r.id]) / 2; } else { pos[n.id] = order.length; order.push(n); } }; lay(h.root, 0);
    const W = 308, slot = W / order.length, st = step || (md > 4 ? 37 : 42), X = id => slot * (pos[id] + .5), Y = id => 14 + st * deep[id], Ht = 14 + st * md + 32, done = h.merges.slice(0, upto);
    const on = (n, side) => path && path.startsWith(n.code + side);
    const tag = (n, c) => { n.code = c; if (n.l) { tag(n.l, c + '0'); tag(n.r, c + '1'); } }; tag(h.root, '');
    return html`<svg className="hf-algo7-svg" viewBox=${`0 0 ${W} ${Ht}`} role="img" aria-label=${'Code tree of ' + h.letters.join(', ')}>
      ${done.map((m, k) => [[m.l, '0'], [m.r, '1']].map(([n, b]) => { const x1 = X(m.p.id), y1 = Y(m.p.id) + 11, x2 = X(n.id), y2 = Y(n.id) - 12, hot = on(m.p, b) || k === cur; return html`<g key=${m.p.id + b}><path d=${`M${x1} ${y1}L${x2} ${y2}`} fill="none" stroke=${hot ? 'var(--hf-k)' : 'var(--graphite)'} strokeWidth=${hot ? 3 : 1.6} />${bits && html`<text x=${(x1 + x2) / 2 + (b === '0' ? -7 : 7)} y=${(y1 + y2) / 2 + 5} textAnchor="middle" fontSize="14" fontWeight="800" style=${{ fill: 'var(--hf-k)' }}>${b}</text>`}</g>`; }))}
      ${done.map((m, k) => html`<g key=${m.p.id}><rect x=${X(m.p.id) - 18} y=${Y(m.p.id) - 12} width="36" height="23" rx="11.5" fill=${k === cur ? 'var(--hf-line)' : 'var(--paper)'} stroke="var(--hf-k)" strokeWidth="1.8" /><text x=${X(m.p.id)} y=${Y(m.p.id) + 5} textAnchor="middle" fontSize="14" fontWeight="700" style=${{ fill: k === cur ? 'var(--paper)' : 'var(--ink)' }}>${m.p.f || ''}</text></g>`)}
      ${order.map(n => html`<g key=${n.id}><rect x=${X(n.id) - 15} y=${Y(n.id) - 12} width="30" height="23" rx="5" fill="var(--paper)" stroke=${path && path === n.code ? 'var(--hf-k)' : 'var(--ink)'} strokeWidth=${path && path === n.code ? 3 : 1.6} /><text x=${X(n.id)} y=${Y(n.id) + 5} textAnchor="middle" fontSize="15" fontWeight="800" style=${{ fill: 'var(--ink)' }}>${n.id}</text>${n.f ? html`<text x=${X(n.id)} y=${Y(n.id) + 26} textAnchor="middle" fontSize="14" fontWeight="600" style=${{ fill: 'var(--graphite)' }}>${n.f}</text>` : null}</g>`)}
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
    return html`<svg className="hf-algo7-svg" viewBox=${`0 0 ${W} ${H}`} role="img" aria-label=${'Map: ' + (parts.map(p => go(p[0], p[1])).join(', ') || 'no part chosen yet')}>
      ${D.map((_, i) => D.map((_, j) => i < j ? html`<path key=${i + '-' + j} d=${`M${P[i]}L${P[j]}`} stroke="var(--line)" strokeWidth="1.3" />` : null))}
      ${parts.map(([i, j], k) => { const [a, b] = [P[i], P[j]], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), u = [dx / L, dy / L], e = [b[0] - u[0] * 17, b[1] - u[1] * 17], c = k === hot ? 'var(--hf-red)' : 'var(--hf-k)', q = [a[0] + dx * .42, a[1] + dy * .42];
        return html`<g key=${k}><path d=${`M${a}L${e}`} stroke=${c} strokeWidth="3.2" /><path d=${`M${e}L${[e[0] - u[0] * 11 - u[1] * 6, e[1] - u[1] * 11 + u[0] * 6]}L${[e[0] - u[0] * 11 + u[1] * 6, e[1] - u[1] * 11 - u[0] * 6]}Z`} fill=${c} />
          <rect x=${q[0] - 12} y=${q[1] - 11} width="24" height="21" rx="5" fill="var(--paper)" stroke=${c} strokeWidth="1.4" /><text x=${q[0]} y=${q[1] + 5} textAnchor="middle" fontSize="15" fontWeight="700" style=${{ fill: 'var(--ink)' }}>${D[i][j]}</text></g>`; })}
      ${P.map((p, i) => html`<g key=${i}><circle cx=${p[0]} cy=${p[1]} r="14" fill=${i === start ? 'var(--hf-line)' : 'var(--paper)'} stroke="var(--ink)" strokeWidth="2" /><text x=${p[0]} y=${p[1] + 5.5} textAnchor="middle" fontSize="16" fontWeight="800" style=${{ fill: i === start ? 'var(--paper)' : 'var(--ink)' }}>${NM[i]}</text></g>`)}
    </svg>`;
  }
  // the matrix: cell(i, j) gives { t, c, on }; side(i) and foot(j) are the red numbers you subtract
  function Mx({ R, C, cell, side, foot, label = 'Distance matrix' }) {
    return html`<div className="hf-algo7-mx" role="group" aria-label=${label} style=${{ gridTemplateColumns: `24px repeat(${C.length}, minmax(0,1fr))${side ? ' 44px' : ''}` }}>
      <span className="hf-algo7-hd"></span>${C.map(j => html`<span key=${'c' + j} className="hf-algo7-hd">${NM[j]}</span>`)}${side && html`<span className="hf-algo7-hd"></span>`}
      ${R.map(i => [html`<span key=${'r' + i} className="hf-algo7-hd">${NM[i]}</span>`, ...C.map(j => { const c = cell(i, j), cls = (c.c || '').split(' ').filter(Boolean).map(x => 'hf-algo7-' + x).join(' ');
        return c.on ? html`<button key=${i + '-' + j} type="button" className=${cls} aria-label=${NM[i] + ' to ' + NM[j]} aria-pressed=${String(!!c.p)} onClick=${c.on}>${c.t}</button>` : html`<span key=${i + '-' + j} className=${cls}>${c.t}</span>`; }), side ? html`<span key=${'s' + i} className="hf-algo7-sub">${side(i)}</span>` : null])}
      ${foot && [html`<span key="f" className="hf-algo7-hd"></span>`, ...C.map(j => html`<span key=${'f' + j} className="hf-algo7-sub">${foot(j)}</span>`), side ? html`<span key="fs" className="hf-algo7-hd"></span>` : null]}</div>`;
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

  if (!document.getElementById('hf-css-algo7')) {
    const s = document.createElement('style'); s.id = 'hf-css-algo7';
    s.textContent = DRAW + `
.hfb .hf-algo7-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:7px; overflow:hidden; }
.hfb .hf-algo7-tb > span{ padding:4px 6px; font:500 13.5px/1.3 var(--body); border-top:1px solid var(--hf-grey2); color:var(--ink); overflow-wrap:break-word; }
.hfb .hf-algo7-tb > span.h{ font-weight:800; background:var(--hf-line); color:var(--paper); border-top:0; } .hfb .hf-algo7-tb > span.k{ font-weight:700; background:var(--hf-grey); }
.hf-ar .hf-algo7-tb:not([dir="ltr"]) > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-algo7-u{ margin:0; padding:7px 9px; background:var(--hf-grey); border-left:3px solid var(--hf-k); border-radius:4px; font:600 14px/1.5 var(--mono); color:var(--ink); direction:ltr; text-align:left; }
.hfb .hf-algo7-steps{ display:grid; gap:6px; } .hfb .hf-algo7-steps > div{ display:grid; grid-template-columns:28px minmax(0,1fr); gap:8px; align-items:start; font:500 14.5px/1.34 var(--body); color:var(--ink); } .hf-ar .hf-algo7-steps > div{ font-family:"IBM Plex Sans Arabic", var(--body); font-size:14px; line-height:1.5; }
.hfb .hf-algo7-steps > div > i{ display:grid; place-items:center; width:26px; height:26px; border-radius:50%; background:var(--hf-line); color:var(--paper); font:800 14px/1 var(--body); }
.hfb .hf-algo7-ex{ display:grid; gap:8px; }
.hfb .hf-algo7-ask{ margin:0; font:600 14.5px/1.35 var(--body); color:var(--ink); } .hf-ar .hf-algo7-ask{ font-family:"IBM Plex Sans Arabic", var(--body); font-size:14px; line-height:1.5; }
.hfb .hf-algo7-ex input{ box-sizing:border-box; width:100%; min-width:0; height:30px; margin:0; padding:0 2px; border:1.5px solid var(--hf-line); border-radius:6px; background:var(--paper); color:var(--ink); font:700 16px/1 var(--mono); text-align:center; direction:ltr; }
.hfb .hf-algo7-ex input.ok{ border-color:var(--ok); } .hfb .hf-algo7-ex input.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 10%, var(--paper)); }
.hfb .hf-algo7-mx > span input{ width:30px; }  .hfb .hf-algo7-mx > .hf-algo7-sub input{ width:40px; }
.hfb .hf-algo7-q{ display:flex; flex-wrap:wrap; gap:6px; direction:ltr; } .hfb .hf-algo7-q button{ min-height:34px; padding:4px 8px; border:1.6px solid var(--hf-line); border-radius:8px; background:var(--paper); color:var(--ink); font:700 14.5px/1 var(--mono); cursor:pointer; } .hfb .hf-algo7-q button.sel{ background:var(--hf-line); color:var(--paper); } .hfb .hf-algo7-q button.mg{ border-color:var(--hf-k); border-radius:99px; }
.hfb .hf-algo7-in{ display:grid; grid-template-columns:repeat(4, minmax(0,1fr)); gap:5px 8px; direction:ltr; } .hfb .hf-algo7-in label{ display:grid; grid-template-columns:auto minmax(0,1fr); gap:4px; align-items:center; font:800 15px/1 var(--mono); color:var(--ink); } .hfb .hf-algo7-in label.w{ grid-column:span 2; font:600 13.5px/1.2 var(--body); }
.hfb .hf-algo7-pt{ display:flex; flex-wrap:wrap; gap:5px; min-height:26px; direction:ltr; font:700 13.5px/1.2 var(--mono); color:var(--ink); } .hfb .hf-algo7-pt span{ border:1.5px solid var(--hf-k); border-radius:6px; padding:3px 6px; }
`;
    document.head.appendChild(s);
  }

  // the reader merges the two lowest frequencies until one tree is left. The letters stay unsorted on purpose
  function HuffFill({ id, h, step }) {
    const ar = useAr(), [v, setV] = H.K.useSlot(id, { k: 0, sel: [], miss: 0 }), n = h.merges.length, k = Math.min(v.k, n), q = h.queues[k].slice().sort((a, b) => a.t - b.t), done = k === n, nm = x => (x.l ? '' : x.id + ' ') + x.f;
    const tap = x => { if (done) return; if (v.sel.includes(x.id)) return setV({ ...v, sel: [] }); const sel = [...v.sel, x.id]; if (sel.length < 2) return setV({ ...v, sel, bad: null });
      const m = h.merges[k], ok = sel.includes(m.l.id) && sel.includes(m.r.id); setV(ok ? { k: k + 1, sel: [], miss: v.miss, bad: null } : { ...v, sel: [], miss: v.miss + 1, bad: sel.map(s => nm(q.find(y => y.id === s))).join(' + ') }); };
    const m = k ? h.merges[k - 1] : null, sum = m && `${nm(m.l)} + ${nm(m.r)} = <b>${m.p.f}</b>`;
    const say = v.bad ? (ar ? `لأ، ${LR(v.bad)} مش أقل اتنين. فيه رقم أصغر.` : `No: ${v.bad} are not the two lowest. Something smaller is there.`) : done ? (ar ? `شجرة واحدة وفيها ${h.n} حرف. ${v.miss ? `الغلطات: ${v.miss}.` : 'من غير ولا غلطة!'}` : `One tree with all ${h.n} characters. ${v.miss ? `Wrong tries: ${v.miss}.` : 'Not one mistake!'}`) : m ? (ar ? `تمام: ${LR(sum)} وفاضل ${n - k}.` : `Yes: ${sum}. ${n - k} to go.`) : (ar ? 'دوس على <b>أقل رقمين</b>.' : 'Tap the <b>two lowest</b> numbers.');
    return html`<div className="hf-algo7-ex hf-in"><div className="hf-algo7-q">${q.map(x => html`<button key=${x.id} type="button" className=${(v.sel.includes(x.id) ? 'sel' : '') + (x.l ? ' mg' : '')} aria-pressed=${String(v.sel.includes(x.id))} onClick=${() => tap(x)}>${nm(x)}</button>`)}</div>
      <p className="hf-algo7-ask" aria-live="polite">${T(say)}</p><${Tree} h=${h} upto=${k} cur=${k - 1} bits=${false} step=${step} />
      <div className="hf-row"><button className="hf-btn" disabled=${done} onClick=${() => setV({ ...v, k: k + 1, sel: [], bad: null })}>${ar ? 'اعمل الخطوة دي' : 'Do this step'}</button><button className="hf-btn" onClick=${() => setV({ k: 0, sel: [], miss: 0 })}>${ar ? 'من الأول' : 'Start again'}</button></div></div>`;
  }
  // the reader reads the codes from the finished tree and works out both sizes
  function CodeFill({ id, h, step }) {
    const ar = useAr(), [v, setV] = H.K.useSlot(id, {}), [ck, setCk] = H.K.useSlot(id + ':c', false), key = { ...h.codes, huff: String(h.size), fix: String(h.fixed) }, ks = Object.keys(key), good = x => String(v[x] || '').replace(/[\s,]/g, '') === key[x], right = ks.filter(good).length, all = right === ks.length;
    const inp = (x, label) => html`<input type="text" inputMode="numeric" autoComplete="off" aria-label=${label} value=${v[x] || ''} className=${ck ? good(x) ? 'ok' : 'no' : ''} onInput=${e => { setV({ ...v, [x]: e.target.value }); if (ck) setCk(false); }} onChange=${() => {}} />`;
    return html`<div className="hf-algo7-ex hf-in"><${Tree} h=${h} step=${step} />
      <div className="hf-algo7-in">${h.letters.map(c => html`<label key=${c}><span>${c}</span>${inp(c, 'Code of ' + c)}</label>`)}</div>
      <div className="hf-algo7-in"><label className="w"><span>Huffman</span>${inp('huff', 'Huffman size in bits')}</label><label className="w"><span>${h.n} x ${h.bits}</span>${inp('fix', 'Fixed code size in bits')}</label></div>
      <div className="hf-row"><button className="hf-btn solid" onClick=${() => setCk(true)}>${ar ? 'صحّح' : 'Check'}</button><button className="hf-btn" onClick=${() => { setV(key); setCk(true); }}>${ar ? 'ورّيني' : 'Show me'}</button>${ck && html`<span className="hf-score"><bdi dir="ltr">${right} / ${ks.length}</bdi></span>`}</div>
      <p className="hf-algo7-ask">${T(ck && all ? LR(h.letters.map(c => h.freq(c) + 'x' + h.codes[c].length).join(' + ') + ` = <b>${h.size}</b>`) : ar ? 'الشمال 0 واليمين 1. الحجم = مجموع التكرار × طول الكود.' : '0 = left, 1 = right. Size = sum of frequency x code length.')}</p></div>`;
  }
  // the reader fills the reduced matrix: minimums, penalties, the choice, the total
  function TspFill({ id, D }) {
    const ar = useAr(), S = reduce(D), idx = S.map((s, i) => i).filter(i => /row|col|pen|last|tour/.test(S[i].k)), Z = { n: 0, v: {}, miss: 0 }, [st, setSt] = H.K.useSlot(id, Z), fin = st.n >= idx.length, s = S[fin ? S.length - 1 : idx[st.n]], before = s.k === 'row' || s.k === 'col' ? S[idx[st.n] - 1] : s;
    const key = s.k === 'row' ? Object.fromEntries(s.R.map((i, a) => ['r' + i, s.min[a]])) : s.k === 'col' ? Object.fromEntries(s.C.map((j, b) => ['c' + j, s.min[b]])) : s.k === 'pen' ? Object.fromEntries(s.pen.map(z => ['p' + z.i + z.j, z.p])) : s.k === 'tour' ? { len: s.len } : {};
    const good = x => txt(key[x]) === String(st.v[x] || '').trim(), next = () => setSt({ n: st.n + 1, v: {}, miss: st.miss }), tapping = s.k === 'last' || (s.k === 'pen' && st.pick);
    const pass = () => { if (s.k === 'pen') setSt({ ...st, v: Object.fromEntries(Object.keys(key).map(x => [x, txt(key[x])])), pick: true, ck: false, off: false }); else next(); };
    const check = () => { if (Object.keys(key).every(good)) pass(); else setSt({ ...st, ck: true, miss: st.miss + 1 }); };
    const tap = (i, j) => { const ok = s.k === 'last' ? s.opt.some(p => p[0] === i && p[1] === j) : s.ties.some(z => z.i === i && z.j === j); if (ok) next(); else setSt({ ...st, off: true, miss: st.miss + 1 }); };
    const inp = (x, label) => html`<input type="text" inputMode="numeric" autoComplete="off" aria-label=${label} value=${st.v[x] || ''} className=${st.ck ? good(x) ? 'ok' : 'no' : ''} onInput=${e => setSt({ ...st, ck: false, v: { ...st.v, [x]: e.target.value } })} onChange=${() => {}} />`;
    const ask = fin ? tell(s, D)[ar ? 1 : 0] : st.off ? (ar ? 'مش دي. ' : 'Not that one. ') + (s.k === 'last' ? (ar ? 'دي مبتكملش لفة واحدة على كل المدن.' : 'It does not finish one circle through all cities.') : (ar ? 'فيه penalty أكبر.' : 'There is a greater penalty.')) : {
      row: ar ? `الدورة ${s.round}: اكتب <b>أصغر رقم في كل صف</b>. لو فيه صفر اكتب 0.` : `Round ${s.round}: type the <b>smallest number of each row</b>. If it has a zero, type 0.`, col: ar ? `الدورة ${s.round}: اكتب <b>أصغر رقم في كل عمود</b>. لو فيه صفر اكتب 0.` : `Round ${s.round}: type the <b>smallest number of each column</b>. If it has a zero, type 0.`,
      pen: st.pick ? (ar ? 'صح! دلوقتي دوس على <b>أكبر penalty</b>.' : 'Right! Now tap the <b>greatest penalty</b>.') : ar ? `الدورة ${s.round}: اكتب <b>الـ penalty</b> جنب كل صفر.` : `Round ${s.round}: type the <b>penalty</b> beside each zero.`, last: ar ? 'فاضل صفين. دوس على جزء <b>يكمّل اللفة</b>.' : 'Two rows left. Tap a part that <b>finishes the circle</b>.', tour: ar ? 'رتب الأجزاء من A واجمع من <b>الجدول الأصلي</b>. المسافة كام؟' : 'Order the parts from A and add the <b>original</b> distances. The total?' }[s.k];
    return html`<div className="hf-algo7-ex hf-in"><p className="hf-algo7-ask" aria-live="polite" style=${{ minHeight: '40px' }}>${T(ask)}</p>
      ${fin ? html`<${CityMap} D=${D} parts=${s.tour.slice(1).map((c, j) => [s.tour[j], c])} start=${0} />` : s.k === 'tour' ? html`<div><${Snap} s=${S[0]} /><div style=${{ width: '90px', margin: '8px auto 0' }}>${inp('len', 'Total distance')}</div></div>` : html`<${Mx} R=${s.R} C=${s.C} side=${s.k === 'row' ? i => inp('r' + i, 'Minimum of row ' + NM[i]) : null} foot=${s.k === 'col' ? j => inp('c' + j, 'Minimum of column ' + NM[j]) : null}
        cell=${(i, j) => { const x = before.M[i][j], z = s.k === 'pen' && s.pen.find(q => q.i === i && q.j === j); return { t: z ? tapping ? html`<span>0<small>(${txt(z.p)})</small></span>` : html`<span>0 ${inp('p' + i + j, 'Penalty of ' + NM[i] + ' to ' + NM[j])}</span>` : txt(x), c: x === INF ? 'dim' : x === 0 ? 'z' : '', on: tapping && x !== INF && (z || s.k === 'last') ? () => tap(i, j) : null }; }} />`}
      <div className="hf-algo7-pt">${(s.k === 'last' ? s.parts.slice(0, -2) : s.parts).map(p => html`<span key=${p}>${go(p[0], p[1])}</span>`)}</div>
      <div className="hf-row">${!fin && !tapping && html`<button className="hf-btn solid" onClick=${check}>${ar ? 'صحّح' : 'Check'}</button>`}${!fin && html`<button className="hf-btn" onClick=${() => tapping ? next() : pass()}>${ar ? 'حلها وكمّل' : 'Do it for me'}</button>`}${st.n > 0 && html`<button className="hf-btn" onClick=${() => setSt(Z)}>${ar ? 'من الأول' : 'Start again'}</button>`}<span className="hf-score"><bdi dir="ltr">${Math.min(st.n, idx.length)} / ${idx.length}</bdi></span></div></div>`;
  }
  const mk = F => Object.assign(huff(F), { freq: c => F[c] }), H6 = mk(F6), H8 = mk(F8), H5 = mk(F5), T4 = codeTree({ A: '0', B: '10', C: '110', D: '111' }), R5 = reduce(KM), at = (k, r) => R5.find(s => s.k === k && s.round === r);

  H.chapters.algo[7] = {
    title: 'Greedy: Salesman and Huffman', kicker: 'Chapter 7', run: 'greedy, salesman, huffman',
    ar: { title: 'الـ Greedy: الـ Salesman و Huffman', kicker: 'الفصل 7', run: 'الـ greedy والـ salesman و Huffman' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(t(en, ar));
      const lec = kit.course.lectures.find(l => l.n === 7), arQ = ((window.AR && window.AR.algo && window.AR.algo.lectures && window.AR.algo.lectures[7]) || {}).quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      const ask = (id, re, src) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const mq = (id, re) => ask(id, re, true), pq = (id, re) => ask(id, re, false);
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<p className="hf-p small hf-in">${X(en, ar)}</p>`;
      const PT = t('Practice questions', 'أسئلة تدريب');
      const TB = ({ cols, rows, head, ltr }) => html`<div className="hf-algo7-tb hf-in" dir=${ltr ? 'ltr' : null} style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const U = (...s) => html`<p className="hf-algo7-u hf-in">${T(s.join('<br>'))}</p>`;
      const Steps = ({ items, from = 1 }) => html`<div className="hf-algo7-steps hf-in">${items.map((x, i) => html`<div key=${i}><i>${i + from}</i><span>${T(x)}</span></div>`)}</div>`;
      const fig = (name, en, ar) => html`<${Fig} name=${name} head=${t(en, ar)} />`;
      const Say = ({ s }) => html`<p className="hf-p small hf-in">${T(tell(s, KM)[A ? 1 : 0])}</p>`;
      const M = s => html`<div className="hf-in"><${Snap} s=${s} /></div>`;
      const Q = (...m) => m.map((x, i) => html`<${Box} key=${i} kind="exam">${x}</${Box}>`);
      const codeRows = h => [...h.letters.map(c => [c, h.freq(c), h.codes[c], h.codes[c].length, h.freq(c) * h.codes[c].length].map(String)), ['Sum', String(h.n), '', '', `<b>${h.size}</b>`]];
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('You have five errands in five places. Do you list every possible order and compare, or just go to the nearest place each time? Which one is faster to plan? Which one gives the shorter trip?', 'عندك خمس مشاوير في خمس أماكن. هتكتب كل الترتيبات الممكنة وتقارن، ولا هتروح لأقرب مكان كل مرة؟ أنهي أسرع في التخطيط؟ وأنهي بيدي مشوار أقصر؟')}</${Box}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Fill it yourself.</b> You will fill a whole salesman matrix and build three Huffman trees here.', '<b>املا بإيدك.</b> هتملا مصفوفة salesman كاملة وتبني 3 شجرات Huffman هنا.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="mk">‡</span><span>${X('is not on the slides, or corrects them.', 'معناها إن الكلام مش في السلايدات، أو تصحيح ليها.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('both big problems came for 10 marks', 'المسألتين الكبار جم بـ 10 درجات')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">7</span><span className="t">${A ? html`الفصل السابع<br/>الـ Greedy` : html`Chapter seven<br/>Greedy algorithms`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Take the Best One Now', 'خد الأحسن دلوقتي')}</${H1}></div>
          <${Talk} who="table">${X('I try everything and write it all down. I am <b>dynamic programming</b>.', 'أنا بجرب كل حاجة وبكتبها كلها. أنا الـ <b>dynamic programming</b>.')}</${Talk}>
          <${Talk} who="cust" flip=${true}>${X('I take what looks best right now and never look back. I am <b>greedy</b>. I am already home.', 'أنا باخد اللي شكله أحسن دلوقتي ومببصش ورايا. أنا الـ <b>greedy</b>، وروّحت من بدري.')}</${Talk}>
          <${P}>${X('One of them is always right. The other is fast, and sometimes right too. Two problems will show you when: a travelling salesman and a file to compress.', 'واحد فيهم دايما صح. والتاني سريع، وأحيانا صح برضه. ومشكلتين هيورّوك إمتى: بائع بيلف على المدن، وملف عايزين نصغره.')}</${P}>`),

        page(html`
          <${H1}>${t('Cut the problem', 'قسّم المشكلة')}</${H1}>
          ${S('<b>Dynamic programming (DP)</b> is similar to divide and conquer in one thing: it divides the problem into smaller problems. The difference is what those parts look like.', 'الـ <b>dynamic programming (DP)</b> شبه divide and conquer في حاجة واحدة: بتقسم المشكلة لمشاكل أصغر. الفرق في شكل الأجزاء دي.')}
          <${TB} cols="auto 1fr" rows=${A ? [['Divide and conquer', 'الأجزاء <b>مستقلة (independent)</b>'], ['DP', 'الأجزاء <b>متداخلة (overlapping)</b> مع بعضها ومع المشكلة الكبيرة']] : [['Divide and conquer', '<b>independent</b> subproblems'], ['DP', 'subproblems <b>overlapping</b> with each other and with the bigger problem']]} />
          <${Def}>${X('DP solves problems by combining the solutions of subproblems. It solves each one <b>just once</b> and <b>saves its answer in a table</b>, avoiding the work of re-computing it. (Older slides)', 'الـ DP بتجمع حلول المشاكل الصغيرة. بتحل كل واحدة <b>مرة واحدة بس</b> و<b>تحفظ الإجابة في جدول</b> عشان متحسبهاش تاني. (السلايدات القديمة)')}</${Def}>
          ${S('It suits <b>optimization problems</b> (the smallest, the shortest, the cheapest) and it achieves <b>optimal</b> solutions.', 'مناسبة لـ <b>optimization problems</b> (الأقل، الأقصر، الأرخص) وبتوصل لحل <b>optimal</b>.')}`, t('DP and divide and conquer', 'الـ DP والـ divide and conquer')),

        page(html`
          <${H2}>${t('A path that starts at 1', 'طريق بيبدأ من 1')}</${H2}>
          ${S('The slide draws states and arrows. Assume that the optimal solutions are these four:', 'السلايد راسمة حالات وأسهم. نفترض إن أحسن الحلول هي الأربعة دول:')}
          ${U('{1, 2, 3, 7}  {1, 5, 6, 7}', '{1, 5, 3, 7}  {1, 2, 6, 0}')}
          ${S('<b>DP</b> goes in every possible path and checks all. It tries 2, then 3 (which gives 4 and 7), then 6. It tries 5 and reaches 3 again: already COMPUTED, just read it. If you repeat the calculation it is <b>backtracking</b>.', 'الـ <b>DP</b> بتمشي في كل طريق ممكن وتشوف الكل. بتجرب 2 وبعدها 3 (اللي بتدي 4 و 7) وبعدها 6. ولما تجرب 5 وتوصل لـ 3 تاني تلاقيها COMPUTED فتقراها. لو أعدت الحساب يبقى ده <b>backtracking</b>.')}
          ${S('<b>Greedy</b> takes one choice only: "I am sure it is 2", "I am sure it is 6", "I am sure it is 0". The path {1, 2, 6, 0} is <b>one of</b> the optimal solutions.', 'الـ <b>greedy</b> بتاخد اختيار واحد بس: متأكد إنها 2، متأكد إنها 6، متأكد إنها 0. الطريق <bdi dir="ltr">{1, 2, 6, 0}</bdi> وده <b>واحد من</b> الحلول الـ optimal.')}
          <${Grow} />
          <${Hand}>${t('see both walk on the next page', 'شوف الاتنين ماشيين في الصفحة الجاية')}</${Hand}>`),
        page(fig('al-7-paths', 'DP and greedy on the same graph', 'الـ DP والـ greedy على نفس الرسمة')),

        page(html`
          <${H1}>${t('The greedy idea', 'فكرة الـ greedy')}</${H1}>
          <${Def}>${X('When we have a choice to make, make the one that <b>looks best right now</b>. Make a <b>locally optimal choice</b> in hope of getting a <b>globally optimal solution</b>.', 'لما يبقى قدامنا اختيار، ناخد <b>اللي شكله أحسن دلوقتي</b>. يعني <b>locally optimal choice</b> على أمل نوصل لـ <b>globally optimal solution</b>.')}</${Def}>
          <${UL} items=${A ? ['بتستخدم هي كمان في الـ <b>optimization problems</b>.', 'اختيار محلي <b>واحد</b> في كل خطوة، وده جزء من الاختيار الـ optimal. وكل خطوة بتسيب مشكلة جديدة أصغر.', 'في شوية مشاكل بتدي optimal مع <b>أي أرقام (every instance)</b>. في معظمها لأ، بس بتنفع كـ <b>fast approximation</b>.', 'سريعة جدا (very efficient)، بس المشاكل اللي بتتحل بيها قليلة.'] : ['It is also used for <b>optimization problems</b>.', '<b>One</b> local choice per step, and it is part of the optimal choice. Each step leaves a new subproblem.', 'For some problems it is optimal for <b>every instance</b>. For most it is not, but it is useful for <b>fast approximations</b>.', 'Very efficient, but few problems can be solved by it.']} />
          <${Box} kind="watch">${S('Greedy algorithms <b>do not always</b> yield an optimal solution. But sometimes they do.', 'الـ greedy <b>مش دايما</b> بتدي أحسن حل، بس أحيانا بتدي.')}</${Box}>`, t('The greedy idea', 'فكرة الـ greedy')),

        page(html`
          <${Fireside} sub=${t("Tonight's talk: Dynamic Programming and Greedy", 'كلام الليلة: الـ Dynamic Programming والـ Greedy')} />
          <${Chat} names=${['DP', 'Greedy']} lines=${A ? [[0, 'أنا بجرب كل الطرق قبل ما أقول كلمة.'], [1, 'وأنا بقول الكلمة وأمشي.'], [0, 'ولو طلعت غلط؟'], [1, 'أحيانا بغلط. مبرجعش في اختيار.'], [0, 'أنا عندي جدول. كل حاجة بحسبها مرة واحدة.'], [1, 'وأنا مش محتاج جدول أصلا.'], [0, 'طب إنت بتطلع الأحسن في إيه؟'], [1, 'في الـ MST والـ shortest paths والـ scheduling و Huffman.'], [0, 'والـ salesman؟'], [1, 'بقرّب بس. بس بسرعة!']] : [[0, 'I try every path before I say a word.'], [1, 'I say the word and go.'], [0, 'And if it was wrong?'], [1, 'Sometimes it is. I never take a choice back.'], [0, 'I keep a table. Everything is computed once.'], [1, 'I do not need a table at all.'], [0, 'So where are you optimal?'], [1, 'MST, shortest paths, simple scheduling, Huffman.'], [0, 'And the salesman?'], [1, 'Only an approximation. But a fast one!']]} />`),
        page(html`
          <${H2}>${t('Three methods side by side', 'التلات طرق جنب بعض')}</${H2}>
          <${TB} head=${true} cols="1.02fr 1fr 1.1fr 1fr" rows=${A ? [['', 'Divide and conquer', 'DP', 'Greedy'], ['الأجزاء', 'مستقلة', 'متداخلة', 'واحدة جديدة كل مرة'], ['الشغل', 'حل واجمع', 'كل الطرق وجدول', 'اختيار محلي واحد'], ['النتيجة', 'حل مظبوط', 'حل optimal', 'سريع، مش دايما optimal']] : [['', 'Divide and conquer', 'DP', 'Greedy'], ['Parts', 'Independent', 'Overlapping', 'A new one each time'], ['Work', 'Solve, then combine', 'All paths, a table', 'One local choice per step'], ['Result', 'Exact', 'Optimal', 'Fast, not always optimal']]} />
          ${Q(mq('greedy-tf', /^A greedy algorithm can be used to solve all/))}`),
        page(html`${Q(mq('greedy-def', /^What defines a greedy algorithm/))}`),

        page(html`
          <${H2}>${t('Where greedy is used', 'الـ greedy بتستخدم فين')}</${H2}>
          ${S('In four problems greedy is <b>optimal</b> (O). In three it only gives an <b>approximation</b> (A). Which is which?', 'في 4 مشاكل الـ greedy بتدي <b>optimal</b> (حرف O). وفي 3 بتدي <b>approximation</b> بس (حرف A). مين فين؟')}
          <${Sort} id="apps" bins=${[['O', 'Optimal'], ['A', 'Approximation']]} items=${[['Minimum spanning tree (MST)', 0], ['Traveling Salesman Problem', 1], ['Huffman codes', 0], ['Knapsack problem', 1], ['Single-source shortest paths', 0], ['Simple scheduling problems', 0], ['Other combinatorial optimization problems', 1]]} />
          <${Grow} />
          <${Hand}>${t('Dijkstra and Prim: next chapter', 'الـ Dijkstra والـ Prim في الفصل الجاي')}</${Hand}>`, t('Applications', 'التطبيقات')),

        page(html`
          <${H1}>${t('A salesman packs his bag', 'البائع بيجهز شنطته')}</${H1}>
          <${Def}>${X('<b>Travelling salesman problem (TSP).</b> Given n cities and the costs c(i, j) to travel from city i to city j, find a cheapest <b>round-trip</b> route that visits each city <b>exactly once</b> and then <b>returns to the starting city</b>.', 'الـ <b>travelling salesman problem (TSP)</b>: عندك n مدن وتكلفة <bdi dir="ltr">c(i, j)</bdi> من المدينة i للمدينة j. عايزين أرخص <b>لفة</b> تزور كل مدينة <b>مرة واحدة بالظبط</b> و<b>ترجع لمدينة البداية</b>.')}</${Def}>
          ${S('<b>Formally:</b> find a permutation p of {1, 2, ..., n} that minimizes this sum:', '<b>رياضيا:</b> عايزين ترتيب p للمدن يخلي المجموع ده أقل ما يمكن:')}
          ${U('c(p(1), p(2)) + ...', '+ c(p(n-1), p(n))', '+ c(p(n), p(1))')}
          ${S('He starts from his home city and tries to find his best way. <b>Greedy choice:</b> always go next to the <b>nearest unvisited city</b>.', 'بيبدأ من مدينته وبيدور على أحسن طريق. <b>الاختيار الـ greedy:</b> روح دايما لـ <b>أقرب مدينة لسه مزرتهاش</b>.')}
          <${Grow} />
          <${Hand} red=${true} arrow="up">${t('the last term is the way back home', 'آخر حد هو طريق الرجوع للبيت')}</${Hand}>`, t('The travelling salesman', 'الـ travelling salesman')),
        page(html`
          <${H2}>${t('How many routes are there?', 'فيه كام طريق؟')}</${H2}>
          ${S('The slide has 4 cities. Row = from, column = to. A to B costs 2 but B to A costs 9: direction matters.', 'السلايد فيها 4 مدن. الصف هو <b>من</b> والعمود هو <b>إلى</b>. من A لـ B بـ 2 لكن من B لـ A بـ 9، يعني الاتجاه بيفرق.')}
          <div className="hf-in"><${Snap} s=${reduce(FOUR)[0]} /></div>
          ${S('Fix home at A. Then B, C or D, then one of the two cities that remain, then the last one, then back to A: 3 x 2 x 1 = 6 routes. In general:', 'البيت هو A. بعده B أو C أو D، وبعدها واحدة من الاتنين الباقيين، وبعدها الأخيرة، وبعدها ترجع لـ A: يعني <bdi dir="ltr">3 x 2 x 1 = 6</bdi> طرق. وبشكل عام:')}
          ${U('<b>(n - 1)! routes</b>', 'n = ' + [4, 5, 6].map(n => `${n}: ${[...Array(n - 1)].reduce((a, _, i) => a * (i + 1), 1)}`).join('  '))}
          <${Box} kind="watch">${S('‡ The slide writes the number as Σ with n-1, the older slides n-1. The tree of the slide itself has 6 routes, which is 3!, not 3.', '‡ السلايد كاتبة العدد Σ مع <bdi dir="ltr">n-1</bdi>، والقديمة <bdi dir="ltr">n-1</bdi> بس. لكن شجرة السلايد نفسها فيها 6 طرق، يعني <bdi dir="ltr">3!</bdi> مش 3.')}</${Box}>`),
        page(fig('al-7-routes', 'Six routes: tap to measure each one', 'ست طرق: دوس وقيس كل واحد')),
        page(html`
          <${Talk} who="dev">${X('Six routes for 4 cities? I will just try them all.', 'ست طرق لأربع مدن؟ هجربهم كلهم وخلاص.')}</${Talk}>
          <${Talk} who="clock" flip=${true}>${X('With 11 cities it is 3,628,800. Good luck.', 'مع 11 مدينة بقوا 3,628,800. ربنا معاك.')}</${Talk}>
          ${S('That is why the lecture uses the <b>reduced matrix</b>. And in the exam:', 'عشان كده المحاضرة بتستخدم الـ <b>reduced matrix</b>. وفي الامتحان:')}
          ${Q(mq('tsp-mst', /^The travelling salesman problem can be solved using/))}`),

        page(html`
          <${H1}>${t('The salesman algorithm', 'خطوات الـ salesman')}</${H1}>
          <${Steps} items=${A ? ['خطوة <b>row minimization</b>: هات أصغر رقم في كل صف واطرحه من الصف كله.', 'خطوة <b>column minimization</b> لو فيه عمود من غير صفر: اطرح أصغر رقم فيه من العمود كله.', 'حساب <b>الـ penalties</b> لكل الأصفار: أصغر رقم في الصف + أصغر رقم في العمود، <b>من غير الصفر نفسه</b>.', 'عمل <b>الـ reduced matrix</b>: خد أكبر penalty. الصف هو من والعمود هو إلى. شيل الصف والعمود وحط ∞ في الطريق العكسي. وكرر من 1 لـ 4 لحد ما كل المدن تتوصل.', 'حساب <b>الـ total minimum distance</b>: رتب الأجزاء من البيت واجمع مسافات <b>الجدول الأصلي</b>.'] : ['<b>Row minimization:</b> subtract the smallest element of each row from that row.', '<b>Column minimization</b>, if there is any column without zeros: subtract its minimum from it.', '<b>Penalties</b> of all zeros = minimum of its row + minimum of its column, <b>not counting the zero itself</b>.', '<b>Reduced matrix:</b> take the greatest penalty: row = from, column = to. Remove that row and column, put ∞ for the opposite way. Repeat 1 to 4 until all cities are connected.', '<b>Total minimum distance:</b> order the parts from home and add the distances of the <b>original</b> table.']} />
          <${Box} kind="watch">${S('After removing, a <b>row</b> may lose its zero too. So check rows again, not only columns.', 'بعد الحذف ممكن <b>صف</b> كمان يبقى من غير صفر. راجع الصفوف تاني مش الأعمدة بس.')}</${Box}>`, t('The reduced matrix', 'الـ reduced matrix')),
        page(html`
          <${Interview} title=${t('The Penalty', 'الـ Penalty')} sub=${t("This week's interview", 'لقاء الأسبوع')} lines=${A ? [['احنا', 'اسمك يخوّف. إنت عقاب على إيه؟'], ['الـ Penalty', 'أنا أقل مسافة زيادة هتدفعها لو <b>مخدتش</b> الصفر ده ‡'], ['احنا', 'عشان كده بناخد الأكبر؟'], ['الـ Penalty', 'بالظبط. الأكبر هو الأخطر لو سبته.'], ['احنا', 'ولو في صفك صفر تاني؟'], ['الـ Penalty', 'يبقى جزء الصف بـ 0، لأن فيه بديل ببلاش.'], ['احنا', 'وعلامة ∞؟'], ['الـ Penalty', 'معناها ممنوع. ولو طرحت منها أي رقم بتفضل ∞.']] : [['Us', 'Scary name. What are you a penalty for?'], ['Penalty', 'I am the least extra distance you pay if you do <b>not</b> use this zero ‡'], ['Us', 'So that is why we take the greatest?'], ['Penalty', 'Exactly. It is the most urgent choice.'], ['Us', 'And if your row has another zero?'], ['Penalty', 'Then the row part is 0. There is a free replacement.'], ['Us', 'What about ∞ (or -) on the diagonal?'], ['Penalty', 'Not allowed. ∞ minus any number stays ∞.']]} />
          <${Box} kind="watch">${S('Never close a small circle ‡. If B to D and D to C are chosen, C to B is not allowed while other cities are left.', 'ممنوع تقفل دايرة صغيرة ‡. لو اخترت B إلى D وبعدها D إلى C، يبقى C إلى B ممنوع طول ما فيه مدن فاضلة.')}</${Box}>`),

        page(html`
          <${H1}>${t('Five cities, on paper', 'خمس مدن على الورق')}</${H1}>
          ${S('Visit cities A, B, C, D, E. The distance is in KM. Find the minimum distance.', 'زور المدن A و B و C و D و E. المسافات بالـ KM. هات أقل مسافة.')}
          ${M(R5[0])}
          ${M(at('row', 1))}
          <${Say} s=${at('row', 1)} />`, t('The example A to E', 'مثال A إلى E')),
        page(html`
          <${H2}>${t('Column minimization', 'الـ column minimization')}</${H2}>
          ${M(at('col', 1))}
          ${S('Only column C has no zero: 2 3 4 3 becomes 0 1 2 1. The other columns stay as they are.', 'العمود C بس مفيهوش صفر: <bdi dir="ltr">2 3 4 3</bdi> بقى <bdi dir="ltr">0 1 2 1</bdi>. وباقي الأعمدة زي ما هي.')}
          <${Box} kind="brain">${S('There are six zeros now. Before you turn the page: which one hurts most if you refuse it?', 'دلوقتي عندنا 6 أصفار. قبل ما تقلب الصفحة: أنهي واحد هيوجعك أكتر لو رفضته؟')}</${Box}>`),
        page(fig('al-7-penalty', 'Tap all six zeros', 'دوس على الستة أصفار')),
        page(html`
          <${H2}>${t('Round 1: choose', 'الدورة 1: اختار')}</${H2}>
          ${M(at('pen', 1))}
          ${U('A-C: 0 + 1 = 1', 'B-D: 1 + 3 = 4   D-B: 2 + 2 = 4')}
          ${S('B-D and D-B both have 4. The slides take <b>B to D</b>, the first one from the top. Remove row B and column D, and put ∞ in D to B.', 'الـ <bdi dir="ltr">B-D</bdi> والـ <bdi dir="ltr">D-B</bdi> الاتنين 4. السلايد خدت <b>B إلى D</b>، أول واحدة من فوق. نشيل صف B وعمود D ونحط ∞ في D إلى B.')}
          ${M(at('pick', 1))}`),
        page(html`${Q(mq('pen-bd', /What is the penalty of the zero in row B, column D/))}`),
        page(html`
          <${H2}>${t('Round 2', 'الدورة 2')}</${H2}>
          ${M(at('col', 2))}
          ${S('Row D was 3 ∞ 2 3, no zero: subtract 2. Column B was 3 2 ∞ 2, no zero: subtract 2.', 'صف D كان <bdi dir="ltr">3 ∞ 2 3</bdi> من غير صفر: نطرح 2. وعمود B كان <bdi dir="ltr">3 2 ∞ 2</bdi> من غير صفر: نطرح 2.')}
          ${M(at('pen', 2))}
          <${Say} s=${at('pen', 2)} />`),
        page(html`
          <${H2}>${t('Rounds 3 and 4', 'الدورة 3 والدورة 4')}</${H2}>
          ${S('Every row and column has a zero, so go to the penalties directly.', 'كل صف وعمود فيه صفر، فنحسب الـ penalties على طول.')}
          ${M(at('pen', 3))}
          ${S('Choose <b>D to C</b> (penalty 2). What is left:', 'نختار <b>D إلى C</b> (الـ penalty بـ 2). واللي فاضل:')}
          ${M(at('last', 4))}
          ${S('E to A is not possible, so <b>E to B</b> (penalty ∞). Then <b>C to A</b>.', 'من E لـ A ممنوع، يبقى <b>E إلى B</b> (الـ penalty بـ ∞). وبعدها <b>C إلى A</b>.')}
          ${S('‡ The slide writes C-A with penalty (0). Column A has only ∞ besides it, so by the rule it is ∞ too. The answer does not change.', '‡ السلايد كاتبة penalty الـ <bdi dir="ltr">C-A</bdi> بـ 0. العمود A مفيهوش غيرها إلا ∞، فبالقاعدة هي ∞ برضه. الحل مبيتغيرش.')}`),
        page(html`
          <${H2}>${t('Put the parts in order', 'رتب الأجزاء')}</${H2}>
          ${U('B→D  A→E  D→C  E→B  C→A', '<b>A → E → B → D → C → A</b>', '4 + 6 + 5 + 9 + 6 = <b>30 KM</b>')}
          <div className="hf-in"><${CityMap} D=${KM} parts=${R5[R5.length - 1].tour.slice(1).map((c, j, a) => [j ? a[j - 1] : 0, c])} start=${0} H=${170} /></div>
          <${Box} kind="relax" title=${t('A free check ‡', 'مراجعة ببلاش ‡')}>${S('Add everything you subtracted: rows 24, column 2, then 2 and 2. 24 + 2 + 2 + 2 = 30, the length of the route.', 'اجمع كل اللي طرحته: الصفوف 24 والعمود 2 وبعدين 2 و 2. يعني <bdi dir="ltr">24 + 2 + 2 + 2 = 30</bdi>، نفس طول الطريق.')}</${Box}>
          ${S('A program over all 24 routes gives 30 too. Only this route and its reverse reach it ‡', 'برنامج جرّب الـ 24 طريق وطلع 30 برضه. ومفيش غير الطريق ده وعكسه ‡')}`),
        page(html`
          <${H2}>${t('Your turn: fill the matrix', 'دورك: املا المصفوفة')}</${H2}>
          <${TspFill} id="tsp5" D=${KM} />`, t('Fill the salesman matrix', 'املا مصفوفة الـ salesman')),
        page(html`
          <${Box} kind="exam" title=${t('Exam 2023/24, both papers', 'امتحانين 2023/24')}>${S('"Find Minimum Distance of a salesman problem to visit Cities A, B, C, D, E": <b>the same table</b>, for 10 marks and for 5 marks.', 'السؤال: هات أقل مسافة للـ salesman على المدن من A لـ E. جه <b>نفس الجدول</b> بـ 10 درجات وبـ 5 درجات.')}</${Box}>
          <${H2}>${t('What to write on the paper', 'تكتب إيه في الورقة')}</${H2}>
          <${Steps} items=${A ? ['المصفوفة بعد الصفوف: <bdi dir="ltr">4, 5, 6, 5, 4</bdi>', 'بعد الأعمدة: C ناقص 2، والـ penalties بين قوسين.', 'مصفوفة أصغر لكل اختيار: <span class="ltr">B-D (4), A-E (1), D-C (2)</span>', 'آخر جزئين: E-B و C-A.', 'الطريق بالترتيب، والجمع، و <bdi dir="ltr">30 KM</bdi>'] : ['The matrix after the rows: 4, 5, 6, 5, 4.', 'After the columns: C minus 2, with the penalties in brackets.', 'A smaller matrix after each choice: B-D (4), A-E (1), D-C (2).', 'The last two parts: E-B and C-A.', 'The route in order, the sum, and 30 KM.']} />
          <${Box} kind="watch">${S('Add the numbers of the <b>original</b> table. In the reduced ones the route costs almost nothing.', 'اجمع من <b>الجدول الأصلي</b>. في الجداول بعد الطرح الطريق شكله ببلاش تقريبا.')}</${Box}>`),
        page(html`
          <${H2}>${t('And the nearest city?', 'طب وأقرب مدينة؟')}</${H2}>
          ${S('The slides have two different ideas: the greedy choice (nearest unvisited city) and this matrix. <b>The solved example and the exams use the matrix.</b> Try the greedy choice on the same table ‡', 'السلايدات فيها فكرتين مختلفتين: الاختيار الـ greedy (أقرب مدينة) والمصفوفة دي. <b>المثال المحلول والامتحانات بالـ matrix.</b> جرّب أقرب مدينة على نفس الجدول ‡')}
          ${U('From A: A E B D C A = 30', 'From E: E A C B D E', '4 + 6 + 8 + 5 + 8 = <b>31</b>')}
          ${S('From A it reaches the optimum by luck. From E it does not: each step was the best at that moment, but the way back costs 8.', 'من A وصل للأحسن بالحظ. ومن E لأ: كل خطوة كانت الأحسن في وقتها، بس الرجوع بـ 8.')}
          <${Grow} />
          <${Talk} who="cust">${X('Locally I was perfect. Globally... 1 KM too much.', 'محليا أنا ممتاز. كليا... زيادة 1 كيلو.')}</${Talk}>`, t('Nearest city', 'أقرب مدينة')),
        page(fig('al-7-near', 'Nearest city, from every start', 'أقرب مدينة من كل بداية')),
        page(html`
          <${H2}>${t('New numbers, 4 cities', 'أرقام جديدة، 4 مدن')}</${H2}>
          <${TspFill} id="tsp4" D=${PRAC} />
          <${Grow} />
          <${Hand}>${t('practice of ours: here A to B is not B to A', 'تدريب من عندنا: هنا الرايح غير الراجع')}</${Hand}>`),
        page(fig('al-7-tsp', 'The whole solution, step by step', 'الحل كله خطوة خطوة')),

        page(html`
          <${H1}>${t('Now shrink a file', 'دلوقتي صغّر ملف')}</${H1}>
          ${S('How do we represent data in binary? The historical solution is <b>fixed length codes</b>: every symbol gets a <b>unique binary string of a fixed length</b>. Example: ASCII, a 7 bit code.', 'إزاي نمثل البيانات binary؟ الحل القديم هو الـ <b>fixed length codes</b>: كل رمز ليه <b>كود مختلف بس كله نفس الطول</b>. زي ASCII بـ 7 bits.')}
          ${U('A 1000001  B 1000010  C 1000011', 'AABCAA:', '1000001 1000001 1000010', '1000011 1000001 1000001', '6 x 7 = <b>42 bits</b>')}
          <${Def}>${X('A file of n characters with an ℓ bit code needs <b>n x ℓ bits</b>. ℓ is the smallest number with 2<sup>ℓ</sup> ≥ the number of different symbols.', 'ملف فيه n حرف بكود طوله ℓ محتاج <b><bdi dir="ltr">n x ℓ bits</bdi></b>. والـ ℓ هي أصغر رقم يخلي <bdi dir="ltr">2<sup>ℓ</sup></bdi> أكبر من أو يساوي عدد الرموز المختلفة.')}</${Def}>
          <${Grow} />
          <${Hand}>${t('3 or 4 symbols: 2 bits. 5 to 8 symbols: 3 bits.', 'من 3 لـ 4 رموز: 2 bits. ومن 5 لـ 8: 3 bits.')}</${Hand}>`, t('Fixed length codes', 'الـ fixed length codes')),
        page(html`
          <${H2}>${t('A million letters, mostly A', 'مليون حرف، وأغلبهم A')}</${H2}>
          <${Def}>${X('<b>Variable length codes:</b> to save space, use <b>less bits for frequent characters and more bits for rare characters</b>.', 'الـ <b>variable length codes</b>: عشان نوفر مساحة، <b>الحرف المتكرر ياخد bits أقل والنادر ياخد أكتر</b>.')}</${Def}>
          <${TB} head=${true} ltr=${true} cols="1.1fr 1fr .8fr .9fr" rows=${[['Letter', 'Times', 'Fixed', 'Variable'], ['A', '999,000', '2 bits', '0'], ['B', '500', '2 bits', '10'], ['C', '500', '2 bits', '11']]} />
          ${U('Fixed: 1,000,000 x 2', '= <b>2,000,000 bits</b>', 'Variable: 999,000 x 1', '+ 500 x 2 + 500 x 2', '= <b>1,001,000 bits</b>')}
          <${Grow} />
          <${Hand}>${t('almost 50% saved!', 'وفرنا حوالي 50%!')}</${Hand}>`, t('Variable length codes', 'الـ variable length codes')),
        page(fig('al-7-size', 'What if A were not so frequent?', 'طب لو الـ A مش متكرر أوي؟')),
        page(html`${Q(mq('size-1m', /^A file has 1,000,000 characters/))}`),

        page(html`
          <${H1}>${t('Can you read it back?', 'هتعرف تقراه تاني؟')}</${H1}>
          ${S('<b>Fixed length:</b> easy, we know where every character starts. With A = 00, B = 01, C = 10 cut the string into pairs:', '<b>الـ fixed length:</b> سهل، عارفين كل حرف بيبدأ منين. لو <bdi dir="ltr">A = 00, B = 01, C = 10</bdi> قطّع كل 2 مع بعض:')}
          ${U('00 00 00 01 01 10 10 10', 'A  A  A  B  B  C  C  C', '01 10 01 00 00 10 10', 'B  C  B  A  A  C  C')}
          ${S('<b>Variable length:</b> the pieces have different lengths. The idea that saves us is the prefix code:', '<b>الـ variable length:</b> القطع أطوالها مختلفة. والفكرة اللي بتنقذنا هي الـ prefix code:')}
          <${Def}>${X('<b>Prefix code:</b> no code is a prefix of another.', 'الـ <b>prefix code</b>: مفيش كود بيبدأ بكود حرف تاني.')}</${Def}>
          ${U('A = 0, B = 10, C = 11   yes', 'A = 0, B = 01   no: 0 starts 01')}`, t('Decoding and prefix codes', 'فك الكود والـ prefix code')),
        page(html`
          <${H2}>${t('The same text in fewer bits', 'نفس النص بـ bits أقل')}</${H2}>
          ${S('AAABBCCCBCBAACC with A = 0, B = 10, C = 11:', 'النص <bdi dir="ltr">AAABBCCCBCBAACC</bdi> بالأكواد <bdi dir="ltr">A = 0, B = 10, C = 11</bdi>:')}
          ${U('0 0 0 10 10 11 11 11', '10 11 10 0 0 11 11', '= <b>25 bits</b>, fixed 15 x 2 = 30')}
          ${S('<b>To decode:</b> read from the left. As soon as the bits are a complete code, write its letter and start again. There is only one possible reading.', '<b>عشان تفك:</b> اقرأ من الشمال. أول ما الـ bits تكمّل كود، اكتب الحرف وابدأ من جديد. فيه قراءة واحدة بس ممكنة.')}
          <${H2}>${t('What we want', 'احنا عايزين إيه')}</${H2}>
          <${Steps} items=${A ? ['يبقى <b>prefix code</b>', '<b>أقصر أكواد</b> ممكنة (shortest possible codes)', 'يتعمل بكفاءة (<b>efficient</b>)'] : ['a <b>prefix code</b>', 'using the <b>shortest possible</b> codes', '<b>efficient</b>']} />
          ${S('A variable length code for a given file with these three properties.', 'يعني variable length code لملف معين وفيه الصفات التلاتة دول.')}`),
        page(html`
          <${H1}>${t('A tree full of codes', 'شجرة مليانة أكواد')}</${H1}>
          ${S('Take a <b>binary tree</b>: <b>0 = left turn, 1 = right turn</b>. The letters are the <b>leaves</b>. A code is the path from the root to its leaf.', 'خد <b>binary tree</b>: الـ <b>0 شمال والـ 1 يمين</b>. الحروف هي <b>الأوراق (leaves)</b>. والكود هو الطريق من الـ root للورقة.')}
          <div className="hf-in" style=${{ width: '230px', margin: '0 auto' }}><${Tree} h=${T4} /></div>
          ${U('A = 0  B = 10  C = 110  D = 111')}
          <${UL} items=${A ? ['ده <b>prefix code</b>: كل طريق بينتهي عند ورقة <b>من غير تكملة</b>.', 'لو الشجرة <b>full</b> يبقى مفيش bits ضايعة. (يعني كل node جوه ليها ولدين ‡)', 'الحروف <b>الأكتر تكرارا أقرب للـ root</b> يبقى كودها أقصر.'] : ['It is a <b>prefix code</b>: each path ends in a leaf, <b>without continuation</b>.', 'If the tree is <b>full</b> we are not "wasting" bits. (Every inside node has two children ‡)', '<b>More frequent symbols closer to the root</b> get a smaller code.']} />`, t('The code tree', 'شجرة الأكواد')),
        page(fig('al-7-decode', 'Write a word, then decode it', 'اكتب كلمة وفكها')),

        page(html`
          <${H1}>${t("Huffman's greedy trick", 'حركة Huffman الـ greedy')}</${H1}>
          <${Steps} items=${A ? ['اكتب كل الأزواج: <span class="ltr">&lt;frequency, symbol&gt;</span>', 'خد <b>أقل رقمين</b> وخليهم <b>إخوات</b>، والـ root فوقهم فيه <b>مجموعهم</b>.', 'كرر (iterate).'] : ['Consider all pairs &lt;frequency, symbol&gt;.', 'Choose the <b>two lowest frequencies</b> and make them <b>brothers</b>, with the root having the <b>combined frequency</b>.', 'Iterate.']} />
          <${H2}>${t('With a priority queue', 'بالـ priority queue')}</${H2}>
          <${Steps} items=${A ? ['كل حرف شجرة من node واحدة.', 'حط الـ roots بتاعة كل الشجرات في <b>priority queue</b>.', 'لحد ما تفضل شجرة واحدة: <b>ادمج أصغر اتنين</b> في شجرة واحدة ورجّعها للـ queue.'] : ['Initialize trees of a single node each.', 'Keep the roots of all sub trees in a <b>priority queue</b>.', 'Until only one tree is left: <b>merge the two smallest</b> sub trees into one with two children, and insert it into the queue.']} />
          ${S('It is greedy because it takes the two smallest now and never changes the choice. Here greedy <b>is optimal</b>.', 'هي greedy لأنها بتاخد أصغر اتنين دلوقتي ومبترجعش في الاختيار. وهنا الـ greedy <b>بتطلع optimal</b>.')}`, t('The Huffman algorithm', 'خوارزمية Huffman')),
        page(html`
          <${Dumb} qa=${A ? [['أحط الأصغر شمال ولا يمين؟', 'السلايدات بتحط <b>الأصغر على الشمال</b> والأكبر على اليمين.'], ['ولو اتنين متساويين؟', 'السلايدات بتحط الشجرة المدموجة على الشمال: الـ X 30 قبل C 30، والـ Y 60 قبل F 60.'], ['زميلي طلع أكواد غير أكوادي. مين الغلطان؟', 'ممكن ولا واحد. لو عكست الشمال واليمين أو كسرت التعادل بشكل تاني الأكواد بتتغير، بس <b>مجموع الـ bits ثابت</b> ‡'], ['وبعد الشجرة؟', 'اكتب 0 على كل فرع شمال و 1 على كل يمين، اقرأ الأكواد، والحجم = مجموع <b>التكرار × طول الكود</b>.']] : [['Smaller one left or right?', 'The slides put the <b>smaller one on the left</b>, the larger on the right.'], ['And when two are equal?', 'The slides put the merged tree on the left: X 30 before C 30, Y 60 before F 60.'], ['My friend has other codes. Who is wrong?', 'Maybe nobody. Swap left and right, or break a tie another way, and some codes change. The <b>total number of bits stays the same</b> ‡'], ['And after the tree?', 'Write 0 on each left branch, 1 on each right one, read the codes. File size = sum of <b>frequency x code length</b>.']]} />
          <${Grow} />
          <${Hand}>${t('pencil ready? your first tree is next', 'القلم جاهز؟ أول شجرة ليك جاية')}</${Hand}>`),
        page(html`
          <${H2}>${t('Build it: A 10 to F 60', 'ابنيها: من A 10 لـ F 60')}</${H2}>
          <${HuffFill} id="huf6" h=${H6} />`, t('Slide example: 510 bits', 'مثال السلايد: 510 bits')),
        page(html`
          <${H2}>${t('Read the codes and count', 'اقرا الأكواد واحسب')}</${H2}>
          <${CodeFill} id="cod6" h=${H6} />`),
        page(html`
          <${H2}>${t('Slide example, the answer', 'مثال السلايد، الإجابة')}</${H2}>
          <${TB} head=${true} ltr=${true} cols="repeat(5, 1fr)" rows=${[['Letter', 'Freq.', 'Code', 'Bits', 'F x B'], ...codeRows(H6)]} />
          ${U(`Fixed: ${H6.n} x ${H6.bits} = <b>${H6.fixed} bits</b>`, `Saved: ${H6.fixed - H6.size} bits, about ${Math.round((1 - H6.size / H6.fixed) * 100)}%`)}
          <${Box} kind="relax" title=${t('A fast check ‡', 'مراجعة سريعة ‡')}>${S(`Add all the merged numbers: ${H6.merges.map(m => m.p.f).join(' + ')} = ${H6.size}. It equals the file size.`, `اجمع كل نواتج الدمج: ${LR(H6.merges.map(m => m.p.f).join(' + ') + ' = ' + H6.size)}. بيطلع نفس حجم الملف.`)}</${Box}>
          <${Grow} />
          <${Hand}>${t('rare A and B: 4 bits. Frequent D, E, F: 2.', 'النادرين A و B بـ 4 bits. والمتكررين بـ 2.')}</${Hand}>`),
        page(html`${Q(mq('next-merge', /What is the next merge/))}
          <${Grow} />
          ${S('After each merge put the new number in its place in the order.', 'بعد كل دمج حط الرقم الجديد في مكانه في الترتيب.')}`),
        page(html`
          <${H2}>${t('Sheet 4: eight letters', 'شيت 4: ثمن حروف')}</${H2}>
          <${HuffFill} id="huf8" h=${H8} />`, t('Sheet 4 question 1', 'شيت 4 سؤال 1')),
        page(html`
          <${H2}>${t('Sheet 4: the codes', 'شيت 4: الأكواد')}</${H2}>
          <${CodeFill} id="cod8" h=${H8} />`),
        page(html`
          <${H2}>${t('Sheet 4, the answer', 'شيت 4، الإجابة')}</${H2}>
          <${TB} head=${true} ltr=${true} cols="repeat(5, 1fr)" rows=${[['Letter', 'Freq.', 'Code', 'Bits', 'F x B'], ...codeRows(H8)]} />
          ${U(`Merges: ${H8.merges.map(m => m.p.f).join(', ')}`, `Fixed: ${H8.n} x ${H8.bits} = <b>${H8.fixed} bits</b>`, `Saved: ${H8.fixed - H8.size}, about ${Math.round((1 - H8.size / H8.fixed) * 100)}%`)}
          <${Box} kind="watch">${S('Third merge: 15 and 16, not the 17. Sixth merge: 191 and 226, not the 228.', 'الدمج التالت: 15 و 16 مش الـ 17. والدمج السادس: 191 و 226 مش الـ 228.')}</${Box}>`),
        page(html`${Q(mq('s4-size', /What is the Huffman file size/))}`),
        page(html`${Q(mq('s4-save', /^Compare storage requirements with fixed code/))}`),
        page(html`
          <${Box} kind="exam" title=${t('Exam 2025/26, 10 marks', 'امتحان 2025/26، 10 درجات')}>${S('Assign a Huffman code for each letter and compare storage requirements with fixed code. The same numbers as Sheet 4, first five letters.', 'اعمل كود Huffman لكل حرف وقارن الحجم مع الـ fixed code. نفس أرقام شيت 4، أول 5 حروف.')}</${Box}>
          <${HuffFill} id="huf5" h=${H5} step=${36} />`, t('The final question', 'سؤال الفاينل')),
        page(html`
          <${H2}>${t('The final: codes and sizes', 'الفاينل: الأكواد والأحجام')}</${H2}>
          <${CodeFill} id="cod5" h=${H5} step=${36} />
          <${Reveal} id="ans5" label=${t('Show the comparison', 'ورّيني المقارنة')}>${U(`${H5.fixed} - ${H5.size} = <b>${H5.fixed - H5.size} bits</b>, ${((1 - H5.size / H5.fixed) * 100).toFixed(1)}%`)}</${Reveal}>`),
        page(fig('al-7-huffman', 'All three trees, step by step', 'الشجرات التلاتة خطوة خطوة')),
        page(fig('al-7-lab', 'Your own frequencies', 'تكرارات من عندك')),

        page(html`
          <${H1}>${t('How fast is Huffman?', 'سرعة Huffman قد إيه؟')}</${H1}>
          <${UL} items=${A ? ['كل عملية على الـ <b>priority queue</b> (تطلع الأصغر أو تضيف) بـ <b>O(log n)‎</b>.', 'في الأول فيه <b>n شجرة</b>. وكل لفة <b>بتقلل شجرة واحدة</b>، يبقى عدد اللفات <bdi dir="ltr">n - 1</bdi>.'] : ['Each <b>priority queue operation</b> (take the smallest, insert) costs <b>O(log n)</b>.', 'Initially there are <b>n sub trees</b>. In each iteration there is <b>one less sub tree</b>, so n - 1 iterations.']} />
          <${Box} kind="watch">${S('<b>Total: O(n log n) time.</b> Here n is the number of <b>different letters</b>, not the length of the file.', '<b>الإجمالي O(n log n)‎.</b> والـ n هنا عدد <b>الحروف المختلفة</b>، مش طول الملف.')}</${Box}>
          <${Match} id="who" left=${['O(log n)', 'n - 1', '(n - 1)!', 'n x ℓ']} right=${A ? ['عدد طرق الـ salesman', 'حجم الـ fixed code', 'عملية واحدة على الـ queue', 'عدد مرات الدمج في Huffman'] : ['Routes of the salesman', 'Size with a fixed code', 'One priority queue operation', 'Merges in Huffman']} answer=${[2, 3, 0, 1]} />`, t('Time of Huffman', 'وقت Huffman')),
        page(html`<${Box} kind="exam" title=${PT}>${pq('p-dec', /^With the codes D = 00/)}</${Box}>`, t('Practice questions', 'أسئلة تدريب')),

        page(html`
          <${Bullets} items=${A ? ['الـ DP: أجزاء متداخلة، كل واحدة مرة، والإجابة في جدول، و optimal.', 'الـ greedy: أحسن اختيار محلي على أمل الأحسن الكلي. مش دايما optimal.', 'بتطلع optimal في: MST و shortest paths و scheduling و Huffman.', 'بتطلع تقريب في: TSP و knapsack وباقي الـ combinatorial.', 'الـ TSP: صفوف، أعمدة، penalties، خد الأكبر، شيل، ∞، كرر.', 'اجمع من الجدول الأصلي: <bdi dir="ltr">30 KM</bdi>.', 'الـ prefix code: مفيش كود بداية كود تاني. والحروف في الأوراق.', 'خطوة Huffman: ادمج أقل اتنين ورجّع المجموع في ترتيبه. <bdi dir="ltr">O(n log n)</bdi>.', 'الأحجام: 510 مقابل 630، و 1393 مقابل 1935، و 1228 مقابل 1851.'] : ['DP: overlapping parts, each solved once, saved in a table, optimal.', 'Greedy: a locally optimal choice in hope of a global one. Not always optimal.', 'Optimal for MST, shortest paths, simple scheduling, Huffman.', 'Approximation for TSP, knapsack, other combinatorial problems.', 'TSP: rows, columns, penalties, take the greatest, remove, ∞, repeat.', 'Add from the original table: 30 KM.', 'Prefix code: no code starts another. Letters are leaves.', 'Huffman: merge the two lowest, put the sum back in order. O(n log n).', 'Sizes: 510 against 630, 1393 against 1935, 1228 against 1851.']} />`, t('Bullet points', 'الخلاصة')),
        page(html`
          <div className="hf-end">
            <${H1}>${t('Home again, exactly once', 'رجعنا البيت، مرة واحدة بالظبط')}</${H1}>
            <${P}>${t('Take the locally optimal choice: the quiz.', 'خد أحسن اختيار دلوقتي: الكويز.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [7], t: Date.now() } }}>${t('Take the Lecture 7 quiz', 'حل كويز المحاضرة 7')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 7, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 7, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
