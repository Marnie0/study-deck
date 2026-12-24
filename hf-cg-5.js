// Head First chapter for Computer Graphics Lecture 5 (built on hf.js), English + Egyptian Arabic, same pages in both.
// 2D transformations: matrix multiplication, translation, scaling, rotation, homogeneous coordinates, reflection, shearing, the order of a sequence, rotation about a pivot, scaling about a fixed point,
// the unit square of the final and of Sheet 4, reading a matrix from a drawing, decomposition. Every numeric matrix, product and corner is computed on the page by this file's own small helpers.
(function () {
  const H = window.HF; H.chapters.cg = H.chapters.cg || {};
  const { html, T } = H.K, useAr = () => H.K.useKit().lang === 'ar';
  if (!document.getElementById('hf-css-cg5')) {
    const s = document.createElement('style'); s.id = 'hf-css-cg5';
    s.textContent = `
.hfb .hf-cg5-ex{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 9px 7px; background:var(--paper); }
.hfb .hf-cg5-ex.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 26%, transparent); }
.hfb .hf-cg5-ex > b.t{ display:block; font:800 13.5px/1.25 var(--body); color:var(--hf-k); margin-bottom:3px; }
.hfb .hf-cg5-ex p{ margin:0; font-size:14px; line-height:1.4; color:var(--ink); } .hf-ar .hf-cg5-ex p, .hf-ar .hf-cg5-ex > b.t{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.58; }
.hfb .hf-cg5-eq{ display:flex; flex-wrap:wrap; align-items:center; justify-content:center; gap:4px 5px; margin:4px 0; direction:ltr; font:700 14px/1.2 var(--mono); color:var(--ink); }
.hfb .hf-cg5-mx{ display:inline-grid; gap:0 8px; padding:1px 6px; border:solid var(--ink); border-width:0 1.8px; border-radius:5px; font:600 13.5px/1.36 var(--mono); text-align:center; white-space:nowrap; }
.hfb .hf-cg5-mx.r{ background:color-mix(in srgb, var(--hf-k) 15%, var(--paper)); } .hfb .hf-cg5-mx sub{ font-size:.78em; line-height:0; }
.hfb .hf-cg5-f{ direction:ltr; text-align:center; font:600 14.5px/1.5 var(--mono); color:var(--ink); margin:2px 0; } .hfb .hf-cg5-f sub{ font-size:.78em; line-height:0; }
.hfb .hf-cg5-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-cg5-tb > span{ padding:3px 7px; font-size:13.6px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); display:flex; align-items:center; }
.hfb .hf-cg5-tb > span.h{ font:800 13.4px/1.25 var(--body); background:var(--hf-line); color:var(--paper); } .hfb .hf-cg5-tb > span.k{ background:var(--hf-grey); font-weight:600; } .hf-ar .hf-cg5-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-cg5-ol{ display:grid; gap:4px; margin:0; padding:0; list-style:none; counter-reset:cg5; }
.hfb .hf-cg5-ol li{ position:relative; padding-left:26px; font-size:14px; line-height:1.38; color:var(--ink); counter-increment:cg5; }
.hfb .hf-cg5-ol li::before{ content:counter(cg5); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-cg5-ol li{ padding-left:0; padding-right:26px; line-height:1.58; font-family:"IBM Plex Sans Arabic", var(--body); } .hf-ar .hf-cg5-ol li::before{ left:auto; right:0; top:2px; }
.hfb .hf-cg5-svg{ display:block; width:100%; height:auto; direction:ltr; } .hfb .hf-cg5-svg text{ fill:var(--ink); font:600 14.5px var(--body); direction:ltr; }
.hfb .hf-cg5-svg .g{ stroke:var(--hf-grey2); stroke-width:1; } .hfb .hf-cg5-svg .a{ stroke:var(--graphite); stroke-width:1.8; } .hfb .hf-cg5-svg .o{ fill:none; stroke:var(--graphite); stroke-width:1.7; stroke-dasharray:5 4; } .hfb .hf-cg5-svg .n{ fill:color-mix(in srgb, var(--hf-k) 30%, transparent); stroke:var(--hf-k); stroke-width:2.5; } .hfb .hf-cg5-svg .v{ stroke:var(--hf-k); stroke-width:3.4; } .hfb .hf-cg5-svg .w{ stroke:var(--graphite); stroke-width:3.4; } .hfb .hf-cg5-svg .p{ fill:var(--hf-red); }
.hfb .hf-cg5-bt{ display:grid; gap:5px; direction:ltr; } .hfb .hf-cg5-bt button{ min-width:0; min-height:34px; padding:3px 4px; font:700 13.5px/1.2 var(--mono); border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-cg5-bt button[aria-pressed="true"]{ border-color:var(--hf-hand); box-shadow:0 0 0 1.5px var(--hf-hand); } .hfb .hf-cg5-bt button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 14%, var(--paper)); } .hfb .hf-cg5-bt button.no{ border-color:var(--hf-red); } .hfb .hf-cg5-bt button:disabled{ opacity:.45; cursor:default; }
.hfb .hf-cg5-fb{ margin:0; min-height:58px; font-size:13.8px; line-height:1.4; color:var(--ink); } .hf-ar .hf-cg5-fb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.58; }
.hfb .hf-cg5-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-cg5-2c .hf-opts{ grid-template-columns:1fr 1fr; } .hfb .hf-cg5-2c .hf-opts button{ min-width:0; }
.hfb .hf-cg5-wq{ margin:0; font:600 14px/1.38 var(--body); color:var(--ink); direction:ltr; text-align:left; } .hfb .hf-cg5-wq small{ display:block; font:600 12.5px/1.3 var(--body); text-transform:uppercase; letter-spacing:.05em; color:var(--graphite); }
.hfb .hfp math.tml-display{ margin:.25em 0; }
`;
    document.head.appendChild(s);
  }

  /* ── this chapter's own arithmetic (column vectors, the first step at the far right) ── */
  const rd = v => Math.round(v * 1e9) / 1e9 || 0, n3 = v => String(Math.round(v * 1000) / 1000 || 0).replace('-', '−'), n2 = v => String(Math.round(v * 100) / 100 || 0).replace('-', '−');
  const mul = (A, B) => A.map(r => B[0].map((_, j) => rd(r.reduce((s, a, k) => s + a * B[k][j], 0)))), prod = (...a) => a.reduce(mul);
  const Tr = (a, b) => [[1, 0, a], [0, 1, b], [0, 0, 1]], Sc = (a, b) => [[a, 0, 0], [0, b, 0], [0, 0, 1]], Ro = d => { const c = rd(Math.cos(d * Math.PI / 180)), s = rd(Math.sin(d * Math.PI / 180)); return [[c, rd(-s), 0], [s, c, 0], [0, 0, 1]]; }, Sh = (x, y) => [[1, x, 0], [y, 1, 0], [0, 0, 1]];
  const FX = Sc(1, -1), FY = Sc(-1, 1), FO = Sc(-1, -1), FD = [[0, 1, 0], [1, 0, 0], [0, 0, 1]], up2 = M => M.slice(0, 2).map(r => r.slice(0, 2)), V = (...p) => p.concat(1).map(v => [v]), at = (M, p) => { const r = mul(M, V(...p)); return [r[0][0], r[1][0]]; }, pt = p => `(${p.map(n2).join(', ')})`;
  const cos = 'cos θ', sin = 'sin θ', nsin = '−sin θ', RT = [[cos, nsin, 0], [sin, cos, 0], [0, 0, 1]];

  const Mx = ({ m, r, d }) => html`<span className=${'hf-cg5-mx' + (r ? ' r' : '')} style=${{ gridTemplateColumns: `repeat(${m[0].length}, auto)` }}>${m.map((row, i) => row.map((v, j) => html`<span key=${i + '-' + j}>${typeof v === 'number' ? (d === 2 ? n2 : n3)(v) : html`<span dangerouslySetInnerHTML=${{ __html: v }}></span>`}</span>`))}</span>`;
  // a line of matrices and signs: an array is a matrix, { r: M } is a coloured result, a string is a sign or a name
  const Eq = ({ x, d }) => html`<div className="hf-cg5-eq">${x.map((v, i) => typeof v === 'string' ? html`<span key=${i} dangerouslySetInnerHTML=${{ __html: v }}></span>` : html`<${Mx} key=${i} m=${v.r || v} r=${!!v.r} d=${d} />`)}</div>`;
  const F = ({ children }) => html`<div className="hf-cg5-f">${[].concat(children).map((s, i) => html`<div key=${i} dangerouslySetInnerHTML=${{ __html: s }}></div>`)}</div>`;
  const Ex = ({ t, k, children }) => html`<div className=${'hf-cg5-ex hf-in' + (k ? ' k' : '')}>${t && html`<b className="t">${T(t)}</b>`}${[].concat(children).filter(Boolean).map((x, i) => typeof x === 'string' ? html`<p key=${i}>${T(x)}</p>` : html`<div key=${i}>${x}</div>`)}</div>`;
  const TB = ({ cols, rows, head = true }) => html`<div className="hf-cg5-tb hf-in" style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
  const OL = ({ items }) => html`<ol className="hf-cg5-ol hf-in">${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;

  // a small graph: shapes are [corners, class, label]; the window [x0, x1, y0, y1] is in units
  const Pic = ({ win: [x0, x1, y0, y1], h, w = 320, shapes = [], lines = [], dots = [], label }) => {
    const u = Math.min(w / (x1 - x0), h / (y1 - y0)), ox = w / 2 - u * (x0 + x1) / 2, oy = h / 2 + u * (y0 + y1) / 2, X = x => +(ox + u * x).toFixed(1), Y = y => +(oy - u * y).toFixed(1), rng = (a, b) => { const r = []; for (let v = Math.ceil(a); v <= b; v++) r.push(v); return r; };
    return html`<svg className="hf-cg5-svg hf-in" viewBox=${`0 0 ${w} ${h}`} role="img" aria-label=${label}>${rng(-ox / u, (w - ox) / u).map(v => html`<path key=${'x' + v} className="g" d=${`M${X(v)} 0V${h}`} />`)}${rng((oy - h) / u, oy / u).map(v => html`<path key=${'y' + v} className="g" d=${`M0 ${Y(v)}H${w}`} />`)}<path className="a" d=${`M0 ${Y(0)}H${w}M${X(0)} 0V${h}`} />
      ${shapes.map(([ps, c, l], i) => html`<g key=${'s' + i}><polygon className=${c} points=${ps.map(p => X(p[0]) + ',' + Y(p[1])).join(' ')} />${l != null && html`<text x=${X(ps.reduce((s, p) => s + p[0], 0) / ps.length)} y=${Y(ps.reduce((s, p) => s + p[1], 0) / ps.length) + 5} textAnchor="middle">${l}</text>`}</g>`)}
      ${lines.map(([a, b, c, l], i) => { const [p, q, r, s] = [X(a[0]), Y(a[1]), X(b[0]), Y(b[1])], g = Math.atan2(s - q, r - p), k = d => `${(r - 11 * Math.cos(g + d)).toFixed(1)} ${(s - 11 * Math.sin(g + d)).toFixed(1)}`; return html`<g key=${'l' + i}><path className=${c} fill="none" d=${`M${p} ${q}L${r} ${s}M${k(.45)}L${r} ${s}L${k(-.45)}`} />${l && html`<text x=${r + 7} y=${s + (s > q ? 14 : -3)}>${l}</text>`}</g>`; })}
      ${dots.map(([p, l], i) => html`<g key=${'d' + i}><circle className="p" cx=${X(p[0])} cy=${Y(p[1])} r="4.5" />${l && html`<text x=${X(p[0]) + 7} y=${Y(p[1]) + 15}>${l}</text>`}</g>`)}</svg>`; };
  const ABOUT = prod(Tr(2, 2), Ro(90), Tr(-2, -2)), FIXED = prod(Tr(3, 3), Sc(-1, 2), Tr(-3, -3)), M1 = Tr(2, 0), M2 = mul(Ro(90), M1), M3 = mul(Tr(0, 1), M2), M4 = mul(Ro(90), M3), cor = ps => ps.map(p => `(${p.map(n2).join(',')})`).join(' ');
  const SH4 = [[-2, 4], [2, 3], [-1, 1]], HOUSE = [[0, 0], [2, 0], [2, 1.4], [1, 2.3], [0, 1.4]], E1A = [[1, -1, 1], [-3, 2, -1], [-2, 1, 0]], E1B = [[1, 2, 3], [2, 4, 6], [1, 2, 3]];
  const SQ = [[0, 0], [1, 0], [1, 1], [0, 1]], TRI = [[2, 2], [4, 2], [3, 4]];

  /* ── exercise 2 of the lecture: choose the first and the second matrix; the product, or the reason why not, is computed ── */
  const SIX = { A: [[1, 3], [4, 5]], B: [[5], [6], [2]], C: [[2, 5, -3], [-8, 1, 0], [6, 5, -1]], D: [[1], [-2]], E: [[1, 3, 8]], F: [[1, -3]] }, KS = Object.keys(SIX), size = m => m.length + '×' + m[0].length, can = (a, b) => SIX[a][0].length === SIX[b].length;
  const ALL = KS.flatMap(a => KS.filter(b => can(a, b)).map(b => a + b));
  function Pairs({ id }) {
    const ar = useAr(), [p, setP] = H.K.useSlot(id, 'EB'), [seen, setSeen] = H.K.useSlot(id + ':s', []), [a, b] = p, ok = can(a, b);
    const go = q => { setP(q); if (can(q[0], q[1]) && !seen.includes(q)) setSeen(seen.concat(q)); };
    const row = (name, k, cur) => html`<p className="hf-p small">${name}</p><div className="hf-cg5-bt" style=${{ gridTemplateColumns: 'repeat(6, minmax(0,1fr))' }}>${KS.map(x => html`<button key=${x} type="button" aria-pressed=${String(cur === x)} onClick=${() => go(k ? a + x : x + b)}>${x}<br/>${size(SIX[x])}</button>`)}</div>`;
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '6px' }}>${row(ar ? 'المصفوفة الأولى' : 'First matrix', 0, a)}${row(ar ? 'المصفوفة التانية' : 'Second matrix', 1, b)}
      <div style=${{ minHeight: '92px' }}>${ok ? html`<${Eq} x=${[SIX[a], SIX[b], '=', { r: mul(SIX[a], SIX[b]) }]} />` : html`<p className="hf-cg5-fb">${T(ar ? `مينفعش: أعمدة ${a} عددها ${SIX[a][0].length}، وصفوف ${b} عددها ${SIX[b].length}. لازم يبقوا زي بعض.` : `Not possible: ${a} has ${SIX[a][0].length} column${SIX[a][0].length > 1 ? 's' : ''}, but ${b} has ${SIX[b].length} row${SIX[b].length > 1 ? 's' : ''}. They must be equal.`)}</p>`}</div>
      <p className="hf-score" style=${{ margin: 0 }}>${ar ? html`لقيت <bdi dir="ltr">${seen.length} / ${ALL.length}</bdi>` : `found ${seen.length} / ${ALL.length}`}</p></div>`;
  }

  /* ── put the matrices in the order of the product: tap them from left to right; the code multiplies and checks ── */
  function Order({ id, cards, goal, hint }) {
    const ar = useAr(), [got, setGot] = H.K.useSlot(id, []), full = got.length === cards.length, M = got.length ? prod(...got.map(i => cards[i][1])) : null, ok = full && JSON.stringify(M) === JSON.stringify(goal);
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}><div className="hf-cg5-bt" style=${{ gridTemplateColumns: `repeat(${cards.length}, minmax(0,1fr))` }}>${cards.map(([n], i) => html`<button key=${i} type="button" disabled=${got.includes(i)} onClick=${() => setGot(got.concat(i))}>${n}</button>`)}</div>
      <${F}>${'M = ' + (got.map(i => cards[i][0]).join(' · ') || '…')}</${F}>${M && html`<${Eq} x=${['=', { r: M }]} />`}
      <p className="hf-cg5-fb">${T(!full ? (ar ? 'دوس على المصفوفات بترتيب كتابتها، من <b>الشمال لليمين</b>.' : 'Tap the matrices in the order you <b>write</b> them, from left to right.') : ok ? (ar ? 'صح! الخطوة الأولى أقصى اليمين.' : 'Right! The first step stands at the far right.') : hint)}</p>
      <div className="hf-row"><button className="hf-btn" disabled=${!got.length} onClick=${() => setGot([])}>${ar ? 'امسح' : 'Clear'}</button></div></div>`;
  }

  /* ── the four drawings of the final 2022/2023: which matrix made the image? ── */
  const DR = [['rotate(60°)', Ro(60), [2, 0]], ['translate(2,2)', Tr(2, 2), [1.5, .6]], ['shear-x(2)', Sh(2, 0), [0, 1.2]], ['scale(2,2)', Sc(2, 2), [1.2, .8]]];
  const WHY = [['Same length, another direction: a <b>rotation</b>.', 'نفس الطول واتجاه تاني: يبقى <b>rotation</b>.'], ['A parallel copy in another place: a <b>translation</b>.', 'نسخة موازية في مكان تاني: يبقى <b>translation</b>.'], ['The tail stays and the top slides sideways at the same height: a <b>shear</b>.', 'البداية ثابتة والراس اتزحلقت على نفس الارتفاع: يبقى <b>shear</b>.'], ['Same direction, twice as long: a <b>scale</b>.', 'نفس الاتجاه والطول الضعف: يبقى <b>scale</b>.']];
  const SHOW = [2, 0, 3, 1];
  function Drawings({ id }) {
    const ar = useAr(), [q, setQ] = H.K.useSlot(id, 0), [ans, setAns] = H.K.useSlot(id + ':a', {}), d = SHOW[q], [, M, a] = DR[d], p = ans[q], tail = at(M, [0, 0]);
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '6px' }}><div className="hf-cg5-bt" style=${{ gridTemplateColumns: 'repeat(4, minmax(0,1fr))' }}>${SHOW.map((_, i) => html`<button key=${i} type="button" aria-pressed=${String(q === i)} className=${ans[i] == null ? '' : ans[i] === SHOW[i] ? 'ok' : 'no'} onClick=${() => setQ(i)}>${i + 1}</button>`)}</div>
      <${Pic} win=${[-.6, 4.4, -.5, 3.1]} h=${150} lines=${[[[0, 0], a, 'w', 'a'], [tail, at(M, a), 'v', 'a′']]} label="A vector a and its image" />
      <div className="hf-cg5-bt" style=${{ gridTemplateColumns: '1fr 1fr' }}>${DR.map(([n], i) => html`<button key=${i} type="button" className=${p == null ? '' : i === d ? 'ok' : i === p ? 'no' : ''} onClick=${() => p == null && setAns(Object.assign({}, ans, { [q]: i }))}>${n}</button>`)}</div>
      <div style=${{ minHeight: '100px' }}>${p == null ? html`<p className="hf-cg5-fb">${T(ar ? 'الرمادي هو a، والملون هو صورته. أنهي مصفوفة عملت كده؟' : 'Grey is a, the coloured one is its image. Which matrix did it?')}</p>` : html`<p className="hf-cg5-fb" style=${{ minHeight: 0 }}>${T(WHY[d][ar ? 1 : 0])}</p><${Eq} x=${[{ r: M }]} />`}</div></div>`;
  }

  H.chapters.cg[5] = {
    title: '2D Transformations', kicker: 'Chapter 5', run: 'move, size, turn, mirror, slide',
    ar: { title: 'التحويلات الهندسية 2D', kicker: 'الفصل 5', run: 'انقل وكبّر ولف واعكس وزحلق' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, Go, UL } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en), b = s => '<bdi dir="ltr">' + s + '</bdi>';
      const lec = kit.course.lectures.find(l => l.n === 5), arQ = ((window.AR && window.AR.cg && window.AR.cg.lectures && window.AR.cg.lectures[5]) || {}).quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, ''), noref = s => String(s).replace(/\s*\(L5[^()]*\)/g, ''), shortSrc = s => strip(s).replace(/, Exam /g, ', ');
      // the doctors' questions have a source, ours have none
      const mq = (id, re, own) => { const i = lec.quiz.findIndex(x => !!x.src === !own && re.test(strip(x.q))), q = lec.quiz[i]; return q && html`<${MCQ} id=${id} q=${Object.assign({}, q, { src: q.src && shortSrc(q.src), o: q.o.map(o => [o[0], noref(o[1])]) })} why=${arQ[i] && arQ[i].map(noref)} />`; };
      const m2 = (...a) => html`<div className="hf-cg5-2c">${mq(...a)}</div>`;   // short options, two in a row
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<p className="hf-p small">${X(en, ar)}</p>`;
      const exam = (...els) => html`<${Box} kind="exam">${els.map((e, i) => html`<div key=${i}>${i ? html`<${Gap} h=${9} />` : null}${e}</div>`)}</${Box}>`;
      const ours = (...els) => html`<${Box} kind="exam" title=${t('Practice questions', 'أسئلة تدريب')}>${els.map((e, i) => html`<div key=${i}>${i ? html`<${Gap} h=${9} />` : null}${e}</div>`)}</${Box}>`;
      const wq = (src, q) => html`<p className="hf-cg5-wq"><small>${src}</small>${q}</p>`;
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('Stand up. Take <b>two steps forward, then turn left</b>. Go back. Now <b>turn left, then take two steps forward</b>. Same two moves. Are you in the same place?', 'قوم اقف. امشي <b>خطوتين لقدام وبعدين لف شمال</b>. ارجع مكانك. دلوقتي <b>لف شمال وبعدين امشي خطوتين</b>. نفس الحركتين، بس هل وقفت في نفس المكان؟')}</${Box}>
          <${P} small=${true}>${X('No. And that is where most marks of this chapter are lost: <b>the order</b>. (Our analogy.)', 'لأ. وهنا بالظبط بتضيع أغلب درجات الفصل: <b>الترتيب</b>. (تشبيه من عندنا.)')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises.</b> Your answers are saved.', '<b>حل التمارين.</b> إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('A misprint of the slides, corrected, or a small addition.', 'غلطة مطبوعة واتصلّحت، أو إضافة صغيرة.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('Points are columns, in the whole chapter.', 'النقطة دايمًا عمود، في الفصل كله.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">5</span><span className="t">${A ? html`الفصل الخامس<br/>التحويلات الهندسية` : html`Chapter five<br/>2D transformations`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Move It, Turn It, Stretch It', 'انقله، لفّه، مطّه')}</${H1}></div>
          <${Talk} who="dev">${X('I drew one house. Now I want a whole street of them.', 'رسمت بيت واحد. ودلوقتي عايز شارع كامل.')}</${Talk}>
          <${Talk} who="table" flip=${true}>${X('Do not draw again. Give me the corners, and I multiply them. I am a <b>matrix</b>.', 'ماترسمش تاني. هات الأركان وأنا أضربها. أنا <b>مصفوفة</b>.')}</${Talk}>
          <${P}>${X('Every final has one question from here: a <b>pivot rotation</b> or a <b>sequence</b>. And many small MCQs.', 'في كل فاينال سؤال من هنا: <b>لف حوالين نقطة</b> أو <b>سلسلة تحويلات</b>. ومعاه اختياري كتير.')}</${P}>`),

        page(html`
          <${H1}>${t('Row times column', 'صف في عمود')}</${H1}>
          <${P} small=${true}>${X('Two things to know: <b>the method</b>, and whether the matrices are <b>compatible</b>. The method: multiply each entry of a <b>row</b> of the first by the matching entry of a <b>column</b> of the second, and add.', 'محتاج حاجتين: <b>الطريقة</b>، وهل المصفوفتين <b>compatible</b>. الطريقة: اضرب كل رقم في <b>صف</b> من الأولى في اللي قصاده في <b>عمود</b> من التانية، واجمع.')}</${P}>
          <${Eq} x=${[[[1, 2, 3], [4, 5, 6]], '·', [[3, 5], [7, 5], [3, 2]], '=', { r: mul([[1, 2, 3], [4, 5, 6]], [[3, 5], [7, 5], [3, 2]]) }]} />
          <${F}>${['1·3 + 2·7 + 3·3 = 26', '1·5 + 2·5 + 3·2 = 21', '4·3 + 5·7 + 6·3 = 65', '4·5 + 5·5 + 6·2 = 57']}</${F}>
          <${P} small=${true}>${X('Same row with all the columns, then the next row.', 'نفس الصف مع كل الأعمدة، وبعدين الصف اللي بعده.')}</${P}>
          <${Box} kind="watch">${S('The slide prints <b>56</b> and "6*5". It must be 6·3, so <b>65</b> ‡.', 'السلايد كاتبة <b>56</b> وكاتبة 6 في 5. الصح 6 في 3، يعني <b>65</b> ‡.')}</${Box}>`, t('Matrix multiplication', 'ضرب المصفوفات')),

        page(html`<${Fig} name="cg-5-mult" head=${t('One entry at a time', 'خانة خانة')} />`),

        page(html`
          <${H2}>${t('May they multiply?', 'ينفع يتضربوا؟')}</${H2}>
          <${Def}>${X('<b>Compatible</b> ONLY IF the number of <b>columns of the first</b> equals the number of <b>rows of the second</b>.', 'المصفوفتين <b>compatible</b> بس لو عدد <b>أعمدة الأولى</b> يساوي عدد <b>صفوف التانية</b>.')}</${Def}>
          <${F}>${'(m×<b>n</b>) · (<b>n</b>×p) = m×p'}</${F}>
          <${P} small=${true}>${X('2×3 with 2×3 is not compatible: the second needs one more row. 2×3 with 3×3 is, and gives <b>2×3</b>:', 'مصفوفة ' + b('2×3') + ' مع ' + b('2×3') + ' ماينفعش: التانية ناقصها صف. لكن ' + b('2×3') + ' مع ' + b('3×3') + ' ينفع، والناتج <b>' + b('2×3') + '</b>:')}</${P}>
          <${Eq} x=${[[[1, 2, 3], [4, 5, 6]], '·', [[3, 5, 1], [7, 5, 2], [3, 2, 4]], '=', { r: mul([[1, 2, 3], [4, 5, 6]], [[3, 5, 1], [7, 5, 2], [3, 2, 4]]) }]} />
          <${P} small=${true}>${X('(The slide says "a 3x3 matrix" ‡.) Now our first example in <b>reverse</b>: a 3×3 result.', '(السلايد كاتبة إن الناتج ' + b('3×3') + ' ‡.) ودلوقتي المثال الأول <b>بالعكس</b>، والناتج ' + b('3×3') + ':')}</${P}>
          <${Eq} x=${[[[3, 5], [7, 5], [3, 2]], '·', [[1, 2, 3], [4, 5, 6]], '=', { r: mul([[3, 5], [7, 5], [3, 2]], [[1, 2, 3], [4, 5, 6]]) }]} />
          <${Hand} red=${true}>${t('AB is not BA!', 'اضرب بالعكس يطلع حاجة تانية!')}</${Hand}>`),

        page(html`
          <${Box} kind="pencil">${S('<b>Exercise 1.</b> Find AB and BA.', '<b>التمرين الأول.</b> هات ' + b('AB') + ' و ' + b('BA') + '.')}
            <${Eq} x=${['A =', E1A, 'B =', E1B]} />
            <${Reveal} id="r-ex1"><${Eq} x=${['AB =', { r: mul(E1A, E1B) }]} /><${Eq} x=${['BA =', { r: mul(E1B, E1A) }]} /></${Reveal}></${Box}>
          <${Talk} who="lens">${X('One order gives <b>zeros everywhere</b>, the other does not. The clearest proof that order matters.', 'ترتيب منهم طلع <b>كله أصفار</b> والتاني لأ. أوضح دليل إن الترتيب بيفرق.')}</${Talk}>`),

        page(html`
          <${H2}>${t('Exercise 2: find all the pairs', 'التمرين التاني: لاقي كل الأزواج')}</${H2}>
          <${P} small=${true}>${X('Six matrices. A matrix may also be multiplied by itself. How many products are possible?', 'عندك ست مصفوفات، وينفع المصفوفة تتضرب في نفسها. كام حاصل ضرب ممكن؟')}</${P}>
          <${Pairs} id="x-pairs" />
          <${P} small=${true}>${X('A row times a column gives <b>one number</b> (EB), a column times a row a <b>full matrix</b> (BE). Only the <b>square</b> A and C can be squared.', 'صف في عمود بيدي <b>رقم واحد</b> ' + b('(EB)') + '، وعمود في صف بيدي <b>مصفوفة كاملة</b> ' + b('(BE)') + '. والتربيع بس للمربعة: A و C.')}</${P}>
          <${Reveal} id="r-pairs" label=${t('Show the full list', 'ورّيني القايمة كلها')}><${F}>${[ALL.slice(0, 6).join(' '), ALL.slice(6).join(' ')]}</${F}></${Reveal}>`),

        page(html`
          <${H1}>${t('What is a transformation?', 'يعني إيه transformation؟')}</${H1}>
          <${Def}>${X('<b>Geometric transformations</b> are functions that map points from one place to another.', 'الـ <b>geometric transformations</b> هي functions بتنقل النقط من مكان لمكان.')}</${Def}>
          <${P} small=${true}>${X('They are applied to <b>drawing primitives</b> (lines, triangles) and to the <b>pixel coordinates</b> of an image. Six uses:', 'بتتطبق على الـ <b>drawing primitives</b> (خطوط ومثلثات) وعلى <b>إحداثيات الـ pixels</b> في صورة. ليها ست استخدامات:')}</${P}>
          <${OL} items=${A ? ['نقل النقط من coordinate system لتاني.', 'تغيير شكل الـ objects.', 'تحديد مكان الـ objects في المشهد.', 'عمل كذا نسخة من الـ object.', 'الـ projection للكاميرات الافتراضية.', 'الـ animations.'] : ['Map points from one coordinate system to another.', 'Change the shape of objects.', 'Position objects in a scene.', 'Create multiple copies of objects in the scene.', 'Projection for virtual cameras.', 'Animations.']} />
          <${Hand}>${t('The street of houses is number 4.', 'شارع البيوت بتاعنا هو رقم 4.')}</${Hand}>`, t('Transformations and types', 'التحويلات وأنواعها')),

        page(html`
          <${H2}>${t('Five types, each looser than the last', 'خمس أنواع، كل نوع أوسع من اللي قبله')}</${H2}>
          <${TB} cols="1fr 1.15fr 1.3fr" rows=${A ? [['النوع', 'بيحافظ على', 'أمثلة'], ['Rigid body', 'المسافات', 'الـ translation والـ rotation'], ['Similarity', 'الزوايا', 'الـ reflection والـ uniform scale'], ['Affine', 'الخطوط المتوازية', 'الـ non-uniform scale والـ shear'], ['Projective', 'الخط يفضل خط', 'مفيش مثال في السلايد'], ['Non-linear', 'ولا حاجة، الخط بيتني', 'twists, bends, warps']] : [['Type', 'Preserves', 'Examples'], ['Rigid body', 'distances', 'translation, rotations'], ['Similarity', 'angles', 'reflections, uniform scale'], ['Affine', 'parallel lines', 'non-uniform scales, shears'], ['Projective', 'lines remain lines', 'none on the slide'], ['Non-linear', 'none of these', 'twists, bends, warps']]} />
          <${P} small=${true}>${X('Each type also allows all types before it: a rotation keeps distances, so it also keeps angles and parallel lines.', 'الـ rotation بيحافظ على المسافات، يبقى الزوايا والتوازي كمان.')}</${P}>
          <${Box} kind="watch">${S('Strictly, a reflection keeps distances too ‡. The slide lists it under <b>similarity</b>: answer with the slide.', 'الـ reflection كمان بيحافظ على المسافات ‡. بس السلايد حاطاه في الـ <b>similarity</b>، فجاوب زيها.')}</${Box}>`),

        page(html`
          <${Box} kind="pencil">${S('What does it preserve, at best? <b>D</b> distances, <b>A</b> angles, <b>P</b> only parallel lines, <b>N</b> none.', 'كل واحد بيحافظ على إيه؟ حرف <b>D</b> المسافات، <b>A</b> الزوايا، <b>P</b> التوازي بس، <b>N</b> ولا حاجة.')}
          <${Sort} id="s-types" bins=${[['D', t('distances', 'المسافات')], ['A', t('angles', 'الزوايا')], ['P', t('parallel lines', 'التوازي')], ['N', t('none', 'ولا حاجة')]]} items=${[['translation', 0], ['twist', 3], ['uniform scale', 1], ['shear', 2], ['rotation', 0], ['non-uniform scale', 2]]} /></${Box}>
          <${P} small=${true}>${X('<b>Basic</b> 2D transformations: <b>translation, rotation, scaling</b> (the slide writes "Scalar"). Reflection and shearing are the others.', 'التحويلات <b>الأساسية</b> تلاتة: <b>translation و rotation و scaling</b> (السلايد كاتباها Scalar). والباقي reflection و shearing.')}</${P}>`),

        page(html`
          <${P} small=${true}>${X('Any point can be written as a column. The <b>identity matrix</b> changes nothing:', 'أي نقطة بتتكتب كعمود. والـ <b>identity matrix</b> مابتغيرش فيها حاجة:')}</${P}>
          <${Eq} x=${[[['x'], ['y']], '=', [[1, 0], [0, 1]], '·', [['x'], ['y']]]} />
          ${exam(m2('q-basic', /^The basic geometric/), m2('q-abce', /^A is 2×2/))}`),

        page(html`
          <${H1}>${t('Translation: just add', 'الـ Translation: جمع بس')}</${H1}>
          <${Def}>${X('Changing the position of an object in a <b>straight-line path</b> from one coordinate location to another.', 'تغيير مكان الـ object في <b>خط مستقيم</b> (straight-line path) من مكان لمكان.')}</${Def}>
          <${F}>${['x′ = x + t<sub>x</sub>', 'y′ = y + t<sub>y</sub>']}</${F}>
          <${Eq} x=${[[['x′'], ['y′']], '=', [['t<sub>x</sub>'], ['t<sub>y</sub>']], '+', [['x'], ['y']]]} />
          <${P} small=${true}>${X('An <b>addition</b>, not a multiplication. Remember that, it will hurt soon. To move an object, translate <b>each vertex</b>. Size, shape and direction stay.', 'ده <b>جمع</b> مش ضرب. افتكرها، هتعمل لنا مشكلة قريب. وعشان تنقل شكل، انقل <b>كل vertex</b> فيه. الحجم والشكل والاتجاه زي ما هم.')}</${P}>
          <${Pic} win=${[-.6, 7.4, -.5, 3.6]} h=${128} shapes=${[[HOUSE, 'o'], [HOUSE.map(p => at(Tr(4, 1), p)), 'n']]} lines=${[[[1, .7], [5, 1.7], 'v']]} label="A house moved by tx = 4 and ty = 1" />`, t('Translation', 'الـ Translation')),

        page(html`
          <${H1}>${t('Scaling: multiply', 'الـ Scaling: اضرب')}</${H1}>
          <${Def}>${X('A scaling transformation changes the <b>size</b> of an object: multiply x and y of each vertex by the <b>scaling factors</b>.', 'الـ scaling بيغير <b>حجم</b> الـ object: اضرب x و y لكل vertex في الـ <b>scaling factors</b>.')}</${Def}>
          <${F}>${'x′ = x·s<sub>x</sub> &nbsp; y′ = y·s<sub>y</sub>'}</${F}>
          <${Eq} x=${[[['x′'], ['y′']], '=', [['s<sub>x</sub>', 0], [0, 's<sub>y</sub>']], '·', [['x'], ['y']]]} />
          <${UL} items=${A ? ['الـ <b>uniform</b>: العاملين زي بعض، والنسب زي ما هي.', 'الـ <b>non-uniform</b>: العاملين مختلفين، فالشكل بيتمط أو يتفلطح (حروف CG في السلايد بقت عريضة وقصيرة).', 'أكبر من 1 بيكبر، وبين 0 و 1 بيصغر، و 1 مابيغيرش ‡.'] : ['<b>Uniform</b>: s<sub>x</sub> = s<sub>y</sub>, the proportions stay.', '<b>Non-uniform</b>: different factors, the shape is stretched or squashed (the letters CG on the slide become wide and short).', 'Greater than 1 enlarges, between 0 and 1 shrinks, 1 changes nothing ‡.']} />`, t('Scaling', 'الـ Scaling')),

        page(html`
          <${H2}>${t('The surprise: it also moves', 'المفاجأة: ده كمان بيتحرك')}</${H2}>
          <${P} small=${true}>${X('Solved problem: scale P = (1, 1) by s<sub>x</sub> = s<sub>y</sub> = 2.', 'مسألة محلولة: كبّر النقطة ' + b('P = (1, 1)') + ' بعاملين 2.')}</${P}>
          <${Eq} x=${[up2(Sc(2, 2)), '·', [[1], [1]], '=', { r: mul(up2(Sc(2, 2)), [[1], [1]]) }]} />
          <${Pic} win=${[-.6, 5.6, -.6, 4.5]} h=${170} shapes=${[[SQ.map(p => at(Tr(1, 1), p)), 'o'], [SQ.map(p => at(mul(Sc(2, 2), Tr(1, 1)), p)), 'n']]} dots=${[[[0, 0]], [[1, 1], '(1,1)'], [[2, 2], '(2,2)']]} label="A square scaled by 2 about the origin" />
          <${P} small=${true}>${X('Scaling is about the <b>origin</b>. Only a point at the origin stays in place.', 'الـ scaling بيتم حوالين الـ <b>origin</b>. النقطة اللي على الـ origin بس هي اللي بتفضل مكانها.')}</${P}>
          <${Hand}>${t('Keep this in mind for "fixed point".', 'خليها في بالك لحد الـ fixed point.')}</${Hand}>`),

        page(html`${exam(mq('q-trans', /^A translation is applied/), m2('q-size', /^The transformation that is used to alter/))}`),

        page(html`
          <${H2}>${t('Two points given, find the matrix', 'نقطتين معاك، هات المصفوفة')}</${H2}>
          <${P} small=${true}>${X('Translation: <b>new minus old</b>. Scaling: <b>new divided by old</b>. Write it 3×3.', 'في الـ translation <b>اطرح</b>: الجديد ناقص القديم. وفي الـ scaling <b>اقسم</b>: الجديد على القديم. واكتبها ' + b('3×3') + ' آخر صف فيها ' + b('0 0 1') + ' (السبب جاي).')}</${P}>
          <${Box} kind="exam">${wq('Midterm Summer 2023/2024 (5)', 'Give the 2D homogeneous matrix for a point P(3,2) translated to point Q(5,5).')}
            <${Reveal} id="r-mt1"><${F}>${`tx = 5 − 3 = ${5 - 3} &nbsp; ty = 5 − 2 = ${5 - 2}`}</${F}><${Eq} x=${[{ r: Tr(5 - 3, 5 - 2) }, '·', V(3, 2), '=', mul(Tr(5 - 3, 5 - 2), V(3, 2))]} /></${Reveal}>
            <${Gap} h=${8} />${wq('Midterm Summer 2023/2024 (5)', 'Give the 2D homogeneous matrix for a point P(6,2) scaled to point Q(3,4).')}
            <${Reveal} id="r-mt2"><${F}>${`sx = 3/6 = ${n3(3 / 6)} &nbsp; sy = 4/2 = ${4 / 2}`}</${F}><${Eq} x=${[{ r: Sc(3 / 6, 4 / 2) }, '·', V(6, 2), '=', mul(Sc(3 / 6, 4 / 2), V(6, 2))]} /></${Reveal}></${Box}>`),

        page(html`
          <${H1}>${t('Rotation: along a circle', 'الـ Rotation: على دايرة')}</${H1}>
          <${Def}>${X('<b>Rotation</b> is the transformation along <b>circular paths</b>. The <b>rotation angle</b> determines the amount of rotation for each vertex.', 'الـ <b>rotation</b> حركة على <b>مسار دايري</b> (circular paths). والـ <b>rotation angle</b> بتحدد كل vertex هيلف قد إيه.')}</${Def}>
          <${P} small=${true}>${X('To generate a rotation about the origin we specify the angle θ. <b>Positive is counterclockwise</b>, negative is clockwise.', 'عشان تلف حوالين الـ origin لازم تحدد الزاوية θ. <b>الموجب عكس عقارب الساعة</b>، والسالب معاها.')}</${P}>
          <${P} small=${true}>${X('In <b>polar form</b> the point is at distance r and angle φ:', 'بالـ <b>polar form</b> النقطة على بعد r وزاويتها φ:')}</${P}>
          <${F}>${['x = r cos φ &nbsp;&nbsp; y = r sin φ']}</${F}>
          <${P} small=${true}>${X('After the turn r is the same, the angle has grown by θ:', 'وبعد اللف الـ r زي ما هي، والزاوية زادت θ:')}</${P}>
          <${F}>${['x′ = r cos(φ + θ)', 'y′ = r sin(φ + θ)']}</${F}>`, t('Rotation', 'الـ Rotation')),

        page(html`
          <${H2}>${t('Where the matrix comes from', 'المصفوفة جاية منين')}</${H2}>
          <${P} small=${true}>${X('Angle sum formulas (the slide says "double angle" ‡):', 'قوانين مجموع زاويتين (السلايد مسمياها double angle ‡):')}</${P}>
          <${F}>${['cos(A+B) = cos A cos B − sin A sin B', 'sin(A+B) = sin A cos B + cos A sin B']}</${F}>
          <${P} small=${true}>${X('Open the brackets:', 'فك الأقواس:')}</${P}>
          <${F}>${['x′ = r cos θ cos φ − r sin θ sin φ', 'y′ = r sin θ cos φ + r cos θ sin φ']}</${F}>
          <${P} small=${true}>${X('Now r cos φ is x, and r sin φ is y:', 'دلوقتي شيل ' + b('r cos φ') + ' وحط x، وشيل ' + b('r sin φ') + ' وحط y:')}</${P}>
          <${F}>${['x′ = x cos θ − y sin θ', 'y′ = x sin θ + y cos θ']}</${F}>
          <${Eq} x=${[[['x′'], ['y′']], '=', { r: up2(RT) }, '·', [['x'], ['y']]]} />
          <${Hand} red=${true}>${t('The minus is in the FIRST row.', 'السالب في الصف الأول، فوق!')}</${Hand}>`),

        page(html`<${Fig} name="cg-5-rotate" head=${t('Turn the point', 'لف النقطة')} />`),

        page(html`
          ${html`<${Ex} t=${t('Solved problem: rotate p = (1, 0) by 45°', 'مسألة محلولة: لف النقطة ' + b('(1, 0)') + ' بزاوية 45 درجة')} k=${true}>${[html`<${Eq} x=${[up2(Ro(45)), '·', [[1], [0]], '=', { r: mul(up2(Ro(45)), [[1], [0]]) }]} />`, t('0.707 is 1/√2. (The sheet writes "45° or π/2": 45° is π/4 ‡.)', 'الـ 0.707 هي ' + b('1/√2') + '. (الشيت كاتب إن 45 درجة هي ' + b('π/2') + ' والصح ' + b('π/4') + ' ‡.)')]}</${Ex}>`}
          <${H2}>${t('Angles to know by heart', 'زوايا احفظها')}</${H2}>
          <${TB} cols="72px 1fr 1fr" rows=${[['θ', t('Rows', 'الصفوف'), b('(x, y) →')]].concat([[90, '(−y, x)'], [-90, '(y, −x)'], [180, '(−x, −y)']].map(([d, s]) => [n3(d) + '°', up2(Ro(d)).map(r => r.map(n3).join(' ')).join(' ; '), s]))} />
          <${Eq} x=${['R(90°) =', { r: up2(Ro(90)) }]} /><${Eq} x=${['R(−90°) =', { r: up2(Ro(-90)) }]} />`),

        page(html`${exam(mq('q-polar', /^The original coordinates/))}
          <${Box} kind="watch">${S('Strictly, these are the coordinates <b>after</b> the turn. No option gives r cos Φ, r sin Φ, so take the only pair with cos for x and sin for y.', 'الحقيقة إن دي الإحداثيات <b>بعد</b> اللف. مفيش اختيار فيه ' + b('r cos Φ') + ' و ' + b('r sin Φ') + '، فخد الزوج الوحيد اللي فيه cos للـ x و sin للـ y.')}</${Box}>`),

        page(html`${exam(mq('q-45', /^The point p = \(1, 0\)/))}
          <${Hand}>${t('The distance from the origin stays 1.', 'البعد عن الـ origin فضل 1.')}</${Hand}>`),

        page(html`
          <${H1}>${t('The odd one out', 'اللي مش ماشي مع الباقي')}</${H1}>
          <${Fireside} sub=${t('Tonight: Scaling meets Translation', 'الليلة: الـ Scaling قدام الـ Translation')} />
          <${Chat} names=${['Scaling', 'Translation']} lines=${A ? [[0, 'أنا و rotation ضرب. وإنت <b>جمع</b>، بتوقّف الشغل كله.'], [1, 'مش ذنبي! بـ ' + b('2×2') + ' محدش يقدر يحرّك الـ origin.'], [0, 'فمحدش يعرف يضربنا كلنا في مصفوفة واحدة.'], [1, 'طب زوّدوا رقم تالت، 1، تحت كل نقطة.'], [0, 'وده هينفع في إيه؟'], [1, 'أحط مسافاتي في <b>العمود الأخير</b>، والـ 1 بتجمعها. بقيت <b>ضرب</b> زيكم!']] : [[0, 'Rotation and I multiply. You <b>add</b>. You stop the whole machine.'], [1, 'Not my fault! No 2×2 matrix can move the origin.'], [0, 'So nobody can put all of us in one matrix.'], [1, 'Then give every point a third value, a 1.'], [0, 'And what is that good for?'], [1, 'My distances go in the <b>last column</b>, and the 1 adds them. Now I <b>multiply</b> too!']]} />`, t('Homogeneous coordinates', 'الـ Homogeneous coordinates')),

        page(html`
          <${Def}>${X('<b>Homogeneous coordinates</b>: the coordinate system that uses <b>three values</b> to represent a 2D point.', 'الـ <b>homogeneous coordinates</b>: نظام إحداثيات بيستخدم <b>تلات قيم</b> عشان يمثل نقطة 2D.')}</${Def}>
          <${Eq} x=${['T =', { r: Tr('t<sub>x</sub>', 't<sub>y</sub>') }, '·', [['x'], ['y'], [1]], '=', [['x + t<sub>x</sub>'], ['y + t<sub>y</sub>'], [1]]]} />
          <${Eq} x=${['S =', { r: Sc('s<sub>x</sub>', 's<sub>y</sub>') }]} />
          <${Eq} x=${['R =', { r: RT }]} />
          <${UL} items=${A ? ['مسافات الـ translation في <b>العمود الأخير</b>.', 'عوامل الـ scaling على <b>القطر</b>.', 'الـ rotation هي نفس الـ ' + b('2×2') + ' وحواليها ' + b('0 0 1') + '.', 'آخر صف <b>دايمًا</b> ' + b('0 0 1') + '. لو آخر رقم في النقطة مش 1، فيه غلطة.'] : ['Translation: distances in the <b>last column</b>.', 'Scaling: factors on the <b>diagonal</b>.', 'Rotation: the 2×2 matrix with a border of 0, 0, 1.', 'The last row is <b>always</b> 0 0 1. If your last number is not 1, there is a mistake.']} />`),

        page(html`
          <${H2}>${t('A triangle, corner by corner', 'مثلث، ركن ركن')}</${H2}>
          <${P} small=${true}>${X('Solved problem: translate A(2,3), B(3,3), C(5,5) by t<sub>x</sub> = 3, t<sub>y</sub> = 1.', 'مسألة محلولة: انقل المثلث ' + b('A(2,3) B(3,3) C(5,5)') + ' بمقدار ' + b('tx = 3, ty = 1') + '.')}</${P}>
          ${[[2, 3], [3, 3], [5, 5]].map((p, i) => html`<${Eq} key=${i} x=${[Tr(3, 1), '·', V(...p), '=', { r: mul(Tr(3, 1), V(...p)) }]} />`)}
          <${Pic} win=${[-.4, 9, -.4, 6.4]} h=${166} shapes=${[[[[2, 3], [3, 3], [5, 5]], 'o'], [[[2, 3], [3, 3], [5, 5]].map(p => at(Tr(3, 1), p)), 'n']]} label="The triangle before and after the translation" />
          <${Hand}>${t('Same matrix, three corners.', 'نفس المصفوفة لكل الأركان.')}</${Hand}>`),

        page(html`${exam(m2('q-tri', /^The triangle A\(2,3\)/), mq('q-spec', /^To generate a rotation/))}`),

        page(html`
          <${H1}>${t('Reflection: the mirror', 'الـ Reflection: المراية')}</${H1}>
          <${Def}>${X('A transformation that produces a <b>mirror image</b> of an object. It is obtained by rotating the object by <b>180 degrees</b> about the reflection axis.', 'بيطلع <b>صورة مراية</b> (mirror image) للـ object. وبنوصلها بلف الشكل <b>180 درجة</b> حوالين محور الانعكاس.')}</${Def}>
          <${Eq} x=${[t('x axis (y = 0):', 'y = 0:'), { r: FX }]} /><${Eq} x=${[t('y axis (x = 0):', 'x = 0:'), { r: FY }]} />
          <${P} small=${true}>${X('About the <b>x axis</b>, <b>y</b> changes its sign. About the <b>y axis</b>, <b>x</b> changes its sign.', 'حوالين <b>محور x</b> (الخط ' + b('y = 0') + ') إشارة <b>y</b> بتتقلب. وحوالين <b>محور y</b> إشارة <b>x</b> بتتقلب.')}</${P}>
          <${Box} kind="watch">${S('The axis you mirror about keeps its own coordinate. It is the <b>other</b> one that flips.', 'المحور اللي بتعكس حواليه إحداثيه ثابت. <b>التاني</b> هو اللي بيتقلب.')}</${Box}>`, t('Reflection', 'الـ Reflection')),

        page(html`
          <${H2}>${t('Two more mirrors', 'مرايتين كمان')}</${H2}>
          <${Eq} x=${[t('origin:', 'origin:'), { r: FO }]} />
          <${P} small=${true}>${X('Both signs change. The book adds: this is in fact just a <b>rotation by π</b> (180°).', 'الإشارتين بيتقلبوا. والكتاب بيقول إن ده في الحقيقة مجرد <b>rotation بـ 180 درجة</b>.')}</${P}>
          <${Eq} x=${['y = x:', { r: FD }, '·', V(2, 1), '=', { r: mul(FD, V(2, 1)) }]} />
          <${P} small=${true}>${X('About the line y = x: x and y are <b>exchanged</b>. Slide example: A(2,1) goes to A′(1,2).', 'حوالين الخط ' + b('y = x') + ': الـ x والـ y <b>بيبدلوا</b>. مثال السلايد: ' + b('A(2,1)') + ' راحت ' + b('A′(1,2)') + '.')}</${P}>
          <${TB} cols="1.5fr .7fr .7fr" rows=${[[t('About', 'حوالين'), 'x′', 'y′'], [t('x axis (y = 0)', 'محور x'), 'x', '−y'], [t('y axis (x = 0)', 'محور y'), '−x', 'y'], [t('the origin', 'الـ origin'), '−x', '−y'], [t('line y = x', 'الخط ' + b('y = x')), 'y', 'x']]} />`),

        page(html`<${Fig} name="cg-5-mirror" head=${t('Four mirrors', 'أربع مرايات')} />`),

        page(html`${exam(m2('q-180', /by how much angle/), m2('q-mirror', /parallel mirror image/))}`),

        page(html`
          <${P} small=${true}>${X(`Count the matrix for y = 0: nine entries, <b>${FX.flat().filter(v => v === 0).length}</b> are 0, ${FX.flat().filter(v => v === 1).length} are 1 and one is −1.`, `عد مصفوفة ${b('y = 0')}: فيها 9 خانات، منهم <b>${FX.flat().filter(v => v === 0).length} أصفار</b> و ${FX.flat().filter(v => v === 1).length} قيمتهم 1، وواحدة بسالب 1.`)}</${P}>
          <${Pic} win=${[-3.2, 3.2, -4.5, 4.5]} h=${150} shapes=${[[SH4, 'o'], [SH4.map(p => at(FX, p)), 'n']]} label="Sheet 4, question 3: a triangle and its image below the x axis" />
          ${exam(mq('q-sh4q3', /^In a figure A\(-2,4\)/))}`),

        page(html`
          <${H1}>${t('Shearing: slide the layers', 'الـ Shearing: زحلق الطبقات')}</${H1}>
          <${Def}>${X('A transformation that <b>distorts the shape</b> of an object, as if it were composed of <b>internal layers</b> that had been caused to <b>slide over each other</b>. Also termed <b>skewing</b> ‡.', 'بيشوّه <b>شكل</b> الـ object كأنه معمول من <b>طبقات</b> (internal layers) <b>بتتزحلق فوق بعض</b>. واسمه كمان <b>skewing</b> ‡.')}</${Def}>
          <${F}>${['in x: x′ = x + sh<sub>x</sub>·y, y′ = y', 'in y: y′ = y + sh<sub>y</sub>·x, x′ = x']}</${F}>
          <${Eq} x=${['SHx', { r: Sh('sh<sub>x</sub>', 0) }, 'SHy', { r: Sh(0, 'sh<sub>y</sub>') }]} />
          <${UL} items=${A ? ['نوعين مشهورين: واحد بيزحلق x وواحد بيزحلق y.', 'العامل في صف الإحداثي اللي <b>بيتغير</b>.', 'الـ <b>determinant بـ 1</b>: المساحة مابتتغيرش.', 'عدد الـ 1 في المصفوفة <b>3</b> (القطر)، ومعاهم العامل وخمس أصفار.'] : ['Two common ones: shift the x values, or shift the y values.', 'The factor is in the row of the coordinate that <b>changes</b>.', '<b>Determinant 1</b>: the area stays the same.', '<b>Three</b> entries are 1 (the diagonal), one is the factor, five are 0.']} />`, t('Shearing', 'الـ Shearing')),

        page(html`<${Fig} name="cg-5-shear" head=${t('Push the pile of layers', 'زق كومة الطبقات')} />`),

        page(html`
          <${H2}>${t('Shear the unit square by 2', 'اعمل shear للمربع بمقدار 2')}</${H2}>
          <${Eq} x=${[Sh(2, 0), '·', [['x'], ['y'], [1]], '=', { r: [['x + 2y'], ['y'], [1]] }]} />
          <${TB} cols="1fr 1fr" rows=${[['(x, y)', '(x + 2y, y)']].concat([[0, 0], [1, 0], [0, 1], [1, 1]].map(p => [pt(p), pt(at(Sh(2, 0), p))]))} />
          <${Pic} win=${[-.5, 3.6, -.4, 1.5]} h=${100} shapes=${[[SQ, 'o'], [SQ.map(p => at(Sh(2, 0), p)), 'n']]} label="The unit square sheared by 2 in the x direction" />
          <${P} small=${true}>${X('The bottom side stays; the top slides 2 units to the right.', 'الضلع اللي تحت ثابت، واللي فوق اتزحلق 2 يمين.')}</${P}>
          <${Box} kind="relax">${S('<b>The reverse question:</b> two pictures, find the matrix. Look where (0,1) went: (2,1), so sh<sub>x</sub> = 2.', '<b>السؤال بالعكس:</b> معاك الرسمتين وعايز المصفوفة. شوف ' + b('(0,1)') + ' راحت فين: ' + b('(2,1)') + '، يبقى العامل 2.')}</${Box}>`),

        page(html`${exam(m2('q-ones', /matrix shears in X direction/), m2('q-zeros', /^Reflection about the line y=0/))}`),

        page(html`${exam(m2('q-shsq', /^The unit square \(0,0\)/), m2('q-skew', /^Shearing is also termed/))}`),

        page(html`
          <${H1}>${t('One matrix for everything', 'مصفوفة واحدة لكله')}</${H1}>
          <${P} small=${true}>${X('Slide example: <b>first translate, then scale, then rotate</b>.', 'مثال السلايد: <b>انقل الأول، بعدين كبّر، بعدين لف</b>.')}</${P}>
          <${F}>${['P<sub>2</sub> = T<sub>3,1</sub> P<sub>1</sub>', 'P<sub>3</sub> = S<sub>2,2</sub> P<sub>2</sub>', 'P<sub>4</sub> = R<sub>30</sub> P<sub>3</sub>', '<b>M = R<sub>30</sub> · S<sub>2,2</sub> · T<sub>3,1</sub></b>', 'P<sub>4</sub> = M P<sub>1</sub>']}</${F}>
          <${Box} kind="watch"><${UL} items=${A ? ['الضرب <b>associative</b> بس <b>مش commutative</b>.', 'المصفوفات بتتضرب من الشمال <b>(pre-multiplied)</b>.', 'أول عملية بتتكتب <b>أقصى اليمين</b>، جنب النقطة على طول.'] : ['Matrix multiplication is <b>associative, not commutative</b>.', 'Transform matrices must be <b>pre-multiplied</b>.', 'The first transformation you want to perform is at the <b>far right, just before the point</b>.']} /></${Box}>
          <${Talk} who="table">${X('I stand next to the point, so I touch it first.', 'اللي واقف جنب النقطة هو اللي بيلمسها الأول.')}</${Talk}>`, t('The order', 'الترتيب')),

        page(html`
          <${H2}>${t('The same example with numbers', 'نفس المثال بالأرقام')}</${H2}>
          <${P} small=${true}>${X('First the two on the right:', 'الأول الاتنين اللي على اليمين:')}</${P}>
          <${Eq} x=${[Sc(2, 2), '·', Tr(3, 1), '=', { r: mul(Sc(2, 2), Tr(3, 1)) }]} />
          <${P} small=${true}>${X('Then rotate by 30°:', 'وبعدين لف 30 درجة:')}</${P}>
          <${Eq} x=${[[['√3/2', '−1/2', 0], ['1/2', '√3/2', 0], [0, 0, 1]], '·', mul(Sc(2, 2), Tr(3, 1))]} />
          <${Eq} x=${['M =', { r: [['√3', '−1', '3√3 − 1'], ['1', '√3', '3 + √3'], [0, 0, 1]] }]} />
          <${P} small=${true}>${X('In decimals:', 'وبالأرقام العشرية:')}</${P}>
          <${Eq} x=${['M ≈', { r: prod(Ro(30), Sc(2, 2), Tr(3, 1)) }]} />`),

        page(html`
          <${H2}>${t('Two of the same kind', 'اتنين من نفس النوع')}</${H2}>
          <${P} small=${true}>${X('Two <b>translations add</b>:', 'اتنين translation <b>بيتجمعوا</b>:')}</${P}>
          <${Eq} x=${['T<sub>2</sub>T<sub>1</sub> =', { r: Tr('t<sub>x1</sub>+t<sub>x2</sub>', 't<sub>y1</sub>+t<sub>y2</sub>') }]} />
          <${P} small=${true}>${X('Two <b>scales multiply</b>:', 'اتنين scaling <b>بيتضربوا</b>:')}</${P}>
          <${Eq} x=${['S<sub>2</sub>S<sub>1</sub> =', { r: Sc('s<sub>x1</sub>·s<sub>x2</sub>', 's<sub>y1</sub>·s<sub>y2</sub>') }]} />
          <${P} small=${true}>${X('Two <b>rotations add</b> their angles:', 'اتنين rotation <b>زواياهم بتتجمع</b>:')}</${P}>
          <${F}>${'R(θ<sub>2</sub>) · R(θ<sub>1</sub>) = R(θ<sub>1</sub> + θ<sub>2</sub>)'}</${F}>
          <${Box} kind="relax">${S('These slides draw 4×4 matrices (the 3D form) and print "sx1 * dx2" once: it is s<sub>x1</sub>·s<sub>x2</sub> ‡. The rules are the same.', 'السلايدات دي راسمة مصفوفات ' + b('4×4') + ' (شكل الـ 3D)، ومكتوب مرة ' + b('dx2') + ' والصح ' + b('sx2') + ' ‡. القواعد زي ما هي.')}</${Box}>`),

        page(html`<${Fig} name="cg-5-play" head=${t('Playground: change the order', 'الملعب: غيّر الترتيب')} />`),

        page(html`${exam(mq('q-tsr', /^We first translate a point/))}
          <${P} small=${true}>${X('Read each option from <b>right to left</b>.', 'اقرا كل اختيار من <b>اليمين للشمال</b>.')}</${P}>`),

        page(html`
          <${H1}>${t('Turn about any point', 'لف حوالين أي نقطة')}</${H1}>
          <${P} small=${true}>${X('R(θ) only turns about the <b>origin</b>. Used alone, the object also swings away: "that is not what we want to do". So change it into a case we know.', 'الـ ' + b('R(θ)') + ' بتلف حوالين الـ <b>origin</b> بس. لو لوحدها الشكل هيطير بعيد. فنحوّل المسألة لحاجة نعرفها.')}</${P}>
          <${OL} items=${A ? ['<b>انقل</b> الـ object لحد ما الـ pivot ييجي على الـ origin.', '<b>لف</b> حوالين الـ origin.', '<b>رجّع</b> الـ object لحد ما الـ pivot يرجع مكانه.'] : ['<b>Translate</b> the object so that the pivot position is moved to the coordinate origin.', '<b>Rotate</b> the object about the coordinate origin.', '<b>Translate</b> the object so that the pivot point is returned to its original position.']} />
          <${Box} kind="watch">${S('<b>IMPORTANT: order.</b> The first step stands at the right, so the <b>minus</b> is on the right.', '<b>الترتيب مهم.</b> أول خطوة على اليمين، يعني <b>السالب</b> على اليمين.')}
            <${F}>${['<b>M = T(x<sub>r</sub>,y<sub>r</sub>)·R(θ)·T(−x<sub>r</sub>,−y<sub>r</sub>)</b>']}</${F}></${Box}>
          <${Hand}>${t('Go, turn, come back.', 'روح، لف، ارجع.')}</${Hand}>`, t('Pivot rotation', 'اللف حوالين نقطة')),

        page(html`<${Fig} name="cg-5-pivot" head=${X('Around (2,2)', 'حوالين ' + b('(2,2)'))} />`),

        page(html`
          <${Box} kind="exam">${wq('Final Summer 2023/2024 (10)', 'A line object in the figure is to be rotated around point P = (2,2) by angle 90°. Write down the steps and matrix representing the entire sequence of the transformations.')}</${Box}>
          <${P} small=${true}>${X('Steps: T(−2,−2), then R(90°), then T(2,2). cos 90° = 0, sin 90° = 1. Right side first:', 'الخطوات: ' + b('T(−2,−2)') + ' وبعدها ' + b('R(90°)') + ' وبعدها ' + b('T(2,2)') + '. الـ cos بصفر والـ sin بواحد. ابدأ من اليمين:')}</${P}>
          <${Eq} x=${[Ro(90), '·', Tr(-2, -2), '=', { r: mul(Ro(90), Tr(-2, -2)) }]} />
          <${P} small=${true}>${X('Then translate back:', 'وبعدين رجّع مكانه:')}</${P}>
          <${Eq} x=${[Tr(2, 2), '·', mul(Ro(90), Tr(-2, -2)), '=', { r: ABOUT }]} />
          <${P} small=${true}>${X('<b>The check that always works:</b> the pivot must not move.', '<b>المراجعة اللي دايمًا تنفع:</b> الـ pivot لازم ميتحركش.')}</${P}>
          <${Eq} x=${[ABOUT, '·', V(2, 2), '=', { r: mul(ABOUT, V(2, 2)) }]} />`),

        page(html`
          <${Box} kind="exam">${wq('Final 2025/2026 (10)', 'A triangular object is to be rotated around point P = (xr, yr) by an angle Ɵ. Write the steps and give the matrix representing the entire sequence of transformations.')}</${Box}>
          <${P} small=${true}>${X('Write the three steps, then M = T · R · T. After R · T(−x<sub>r</sub>, −y<sub>r</sub>) the last column is:', 'اكتب الخطوات التلاتة، وبعدها ' + b('M = T · R · T') + '. بعد أول ضربة العمود الأخير بيبقى:')}</${P}>
          <${F}>${['−x<sub>r</sub> cos θ + y<sub>r</sub> sin θ', '−x<sub>r</sub> sin θ − y<sub>r</sub> cos θ']}</${F}>
          <${P} small=${true}>${X('Translate back: add x<sub>r</sub> and y<sub>r</sub>. The full matrix:', 'رجّع مكانه: زوّد ' + b('x<sub>r</sub>') + ' و ' + b('y<sub>r</sub>') + '. المصفوفة الكاملة:')}</${P}>
          <${F}>${'M ='}</${F}>
          <${Eq} x=${[{ r: [['cos θ', '−sin θ', 'x<sub>r</sub>(1−cos θ)+y<sub>r</sub> sin θ'], ['sin θ', 'cos θ', 'y<sub>r</sub>(1−cos θ)−x<sub>r</sub> sin θ'], [0, 0, 1]] }]} />
          <${Hand}>${t('Only the last column is new.', 'العمود الأخير بس هو الجديد.')}</${Hand}>`),

        page(html`
          <${Ex} t=${t('Sheet 4, Q4 (i): A(2,2), B(4,2), C(3,4), 90°, pivot (2,2)', 'شيت 4 سؤال 4 (i): المثلث حوالين ' + b('(2,2)') + ' بزاوية 90')} k=${true}>${[t('Our matrix again: x′ = 4 − y and y′ = x.', 'نفس المصفوفة: ' + b('x′ = 4 − y') + ' و ' + b('y′ = x') + '.'), html`<${Pic} win=${[-.6, 5.2, -.4, 4.5]} h=${168} shapes=${[[TRI, 'o'], [TRI.map(p => at(ABOUT, p)), 'n']]} dots=${[[[2, 2], 'A']]} label="The triangle and its rotated image" />`, html`<${F}>${`A′${pt(at(ABOUT, TRI[0]))} B′${pt(at(ABOUT, TRI[1]))} C′${pt(at(ABOUT, TRI[2]))}`}</${F}>`, t('<b>Comment:</b> same size and shape, turned counterclockwise around A, which stays.', '<b>التعليق:</b> نفس الحجم والشكل، ولفّ عكس عقارب الساعة حوالين A الثابتة.')]}</${Ex}>
          <${Ex} t=${t('Slide example: rotate AP around A by −90°', 'مثال السلايد: لف الخط AP حوالين A بسالب 90')}>${[html`<${F}>${'M = T(A<sub>x</sub>,A<sub>y</sub>) · R(−90°) · T(−A<sub>x</sub>,−A<sub>y</sub>)'}</${F}>`, t('A goes to the origin, P turns <b>clockwise</b>, everything is put back.', 'الـ A تروح للـ origin، والـ P تلف <b>مع عقارب الساعة</b>، وكله يرجع.')]}</${Ex}>`),

        page(html`${exam(mq('q-piv', /^A line object is rotated around/))}`),

        page(html`
          <${H1}>${t('Scale about a fixed point', 'كبّر حوالين نقطة ثابتة')}</${H1}>
          <${OL} items=${A ? ['<b>انقل</b> لحد ما الـ fixed point تيجي على الـ origin.', '<b>كبّر أو صغّر</b> حوالين الـ origin.', 'استخدم <b>عكس</b> نقلة الخطوة 1 عشان الـ object يرجع مكانه.'] : ['<b>Translate</b> the object so that the fixed point coincides with the coordinate origin.', '<b>Scale</b> the object with respect to the coordinate origin.', 'Use the <b>inverse</b> translation of step 1 to return the object to its original position.']} />
          <${F}>${'M = T(x<sub>f</sub>,y<sub>f</sub>)·S(s<sub>x</sub>,s<sub>y</sub>)·T(−x<sub>f</sub>,−y<sub>f</sub>)'}</${F}>
          <${Eq} x=${['M =', { r: [['s<sub>x</sub>', 0, 'x<sub>f</sub>(1 − s<sub>x</sub>)'], [0, 's<sub>y</sub>', 'y<sub>f</sub>(1 − s<sub>y</sub>)'], [0, 0, 1]] }]} />
          <${P} small=${true}>${X('The fixed point does not move; everything else moves away from it or towards it.', 'الـ fixed point ثابتة، والباقي بيبعد عنها أو بيقرب منها.')}</${P}>
          <${Talk} who="dev">${X('So it is the pivot recipe, with S in the middle.', 'يعني هي نفس وصفة الـ pivot، بس في النص S.')}</${Talk}>`, t('Fixed point scaling', 'الـ Fixed point')),

        page(html`
          <${H2}>${t('Sheet 4, Q4 (ii) and (iii)', 'شيت 4 سؤال 4 (ii) و (iii)')}</${H2}>
          <${P} small=${true}>${X('The same triangle, s<sub>x</sub> = −1, s<sub>y</sub> = 2, fixed point (3,3).', 'نفس المثلث، والعوامل ' + b('sx = −1, sy = 2') + '، والنقطة الثابتة ' + b('(3,3)') + '.')}</${P}>
          <${Eq} x=${[Sc(-1, 2), '·', Tr(-3, -3), '=', { r: mul(Sc(-1, 2), Tr(-3, -3)) }]} />
          <${Eq} x=${[Tr(3, 3), '·', mul(Sc(-1, 2), Tr(-3, -3)), '=', { r: FIXED }]} />
          <${P} small=${true}>${X('So x′ = 6 − x and y′ = 2y − 3.', 'يعني ' + b('x′ = 6 − x') + ' و ' + b('y′ = 2y − 3') + '.')}</${P}>
          <${F}>${[`A′${pt(at(FIXED, TRI[0]))} B′${pt(at(FIXED, TRI[1]))} C′${pt(at(FIXED, TRI[2]))}`, `check: (3, 3) → ${pt(at(FIXED, [3, 3]))}`]}</${F}>
          <${Box} kind="pencil" title=${X('(iii) Comment', 'التعليق ' + b('(iii)'))}>${S('−1 <b>mirrors</b> the triangle about the line x = 3 (A and B change sides). 2 makes it <b>twice as tall</b>: height 2 becomes 4. A scaling and a reflection together.', 'السالب <b>عكس</b> المثلث حوالين الخط ' + b('x = 3') + ' (A و B بدلوا). والـ 2 خلّت <b>الطول الضعف</b>: من 2 لـ 4. يعني scaling و reflection مع بعض.')}</${Box}>`),

        page(html`<${Fig} name="cg-5-fixed" head=${t('The red point never moves', 'النقطة الحمرا ثابتة')} />`),

        page(html`${exam(m2('q-pivc', /is rotated by 90° with pivot/), m2('q-fix', /is scaled by sx = -1/))}`),

        page(html`
          <${H1}>${t('Which step is first?', 'مين الأول؟')}</${H1}>
          <${P} small=${true}>${X('Two papers, both say "the following sequence", but they print it in <b>opposite directions</b>:', 'ورقتين، والاتنين كاتبين "the following sequence"، بس كل واحدة كاتباها في <b>اتجاه عكس التانية</b>:')}</${P}>
          <${Ex} t=${t('Final 2023/2024: the time order', 'فاينال ' + b('2023/2024') + ': ترتيب التنفيذ')} k=${true}>${[html`<${F}>${'T(2,0) R(90) T(0,1)'}</${F}>`, t('The <b>first</b> name printed is done first.', '<b>أول</b> اسم مكتوب بيتنفذ الأول.')]}</${Ex}>
          <${Ex} t=${t('Sheet 4, Q2: the matrix product', 'شيت 4 سؤال 2: ترتيب الضرب')} k=${true}>${[html`<${F}>${'R(90) T(0,1) R(90) T(2,0)'}</${F}>`, t('The <b>last</b> name printed is done first.', '<b>آخر</b> اسم مكتوب بيتنفذ الأول.')]}</${Ex}>
          <${Box} kind="watch">${S('<b>The arrows of the figure decide.</b> In both, the first arrow after START is <b>T(2,0)</b>.', '<b>الأسهم اللي في الرسمة هي اللي بتحكم.</b> في الاتنين أول سهم بعد START هو ' + b('<b>T(2,0)</b>') + '.')}</${Box}>
          <${P} small=${true}>${X('No figure and no word like "then"? Write your assumption first, for example "T(2,0) is applied first" ‡.', 'مفيش رسمة ولا كلمة زي then؟ اكتب افتراضك الأول: مين اللي هيتنفذ الأول ‡.')}</${P}>`, t('The unit square', 'الـ Unit square')),

        page(html`
          <${H2}>${t('The method', 'الطريقة')}</${H2}>
          <${OL} items=${A ? ['امشي مع <b>الأسهم</b> من START ورقّم الخطوات.', 'اكتب المصفوفات من <b>اليمين للشمال</b>، والخطوة 1 أقصى اليمين.', 'قارن الناتج <b>بالرسمة</b>.'] : ['Follow the <b>arrows</b> from START and number the steps.', 'Write the matrices from <b>right to left</b>, step 1 at the far right.', 'Compare with the <b>drawing</b>.']} />
          <${F}>${['Final: M = T(0,1)·R(90)·T(2,0)', 'Sheet: M = R(90)·T(0,1)·R(90)·T(2,0)']}</${F}>
          <${Box} kind="pencil">${S('Build M for the <b>final</b>: T(2,0) is done first.', 'كوّن M بتاعة <b>الفاينال</b>: أول خطوة ' + b('T(2,0)') + '.')}
            <${Order} id="x-ord2" cards=${[['T(2,0)', Tr(2, 0)], ['R(90)', Ro(90)], ['T(0,1)', Tr(0, 1)]]} goal=${M3} hint=${t('Compare: the figure ends with the square up on the left, and this matrix does not. Clear and try again.', 'قارن: الرسمة بتخلص والمربع فوق على الشمال، والمصفوفة دي لأ. امسح وجرب تاني.')} /></${Box}>`),

        page(html`<${Fig} name="cg-5-square" head=${t('Final against Sheet 4', 'الفاينال قدام شيت 4')} />`),

        page(html`
          <${Box} kind="exam">${wq('Final 2023/2024 (9)', 'Suppose we have the following sequence of 2D transformations: T(2,0) R(90) T(0,1). Assume you have a unit square (0 to 1 in x and y) at the origin. Draw out the intermediate three positions. Write the transformation matrix for each position. Give the matrix representing the entire sequence.')}</${Box}>
          <${Pic} win=${[-1.5, 3.6, -.4, 4.3]} h=${134} shapes=${[[SQ, 'o', 'S'], [SQ.map(p => at(M1, p)), 'n', '1'], [SQ.map(p => at(M2, p)), 'n', '2'], [SQ.map(p => at(M3, p)), 'n', '3']]} label="The start square and the three positions" />
          <${TB} cols="98px 1fr" rows=${[[t('After', 'بعد'), t('Corners', 'الأركان')], ['1: T(2,0)', cor(SQ.map(p => at(M1, p)))], ['2: R(90)', cor(SQ.map(p => at(M2, p)))], ['3: T(0,1)', cor(SQ.map(p => at(M3, p)))]]} />`),

        page(html`
          <${H2}>${t('The matrices of the final', 'مصفوفات الفاينال')}</${H2}>
          <${Eq} x=${['T(2,0): M<sub>1</sub> =', { r: M1 }]} />
          <${P} small=${true}>${X('Position 2, then R(90):', 'الموضع 2 بعد ' + b('R(90)') + ':')}</${P}><${Eq} x=${[Ro(90), '·', M1, '=', { r: M2 }]} />
          <${P} small=${true}>${X('Position 3, then T(0,1). <b>The entire sequence:</b>', 'الموضع 3 بعد ' + b('T(0,1)') + '. <b>وده الناتج الكامل:</b>')}</${P}><${Eq} x=${[Tr(0, 1), '·', M2, '=', { r: M3 }]} />
          <${Box} kind="watch">${S('Copied as a product, the list gives the matrix below: the square is back at its <b>start</b>. <b>Wrong reading.</b>', 'لو نقلتها كأنها ضرب تطلع المصفوفة اللي تحت، والمربع يرجع <b>لمكانه الأول</b>. <b>قراءة غلط.</b>')}
            <${Eq} x=${['T(2,0)·R(90)·T(0,1) =', prod(Tr(2, 0), Ro(90), Tr(0, 1))]} /></${Box}>`),

        page(html`
          <${H2}>${t('Sheet 4 has one more step', 'شيت 4 فيه خطوة زيادة')}</${H2}>
          <${P} small=${true}>${X('Positions 1 to 3 are the same. <b>Position 4</b>, then R(90) again:', 'المواضع من 1 لـ 3 هي هي. <b>الموضع 4</b> بعد ' + b('R(90)') + ' تاني:')}</${P}>
          <${Eq} x=${[Ro(90), '·', M3, '=', { r: M4 }]} />
          <${F}>${SQ.map(p => pt(at(M4, p))).join(' ')}</${F}>
          <${P} small=${true}>${X('Two turns of 90° make 180°, so the 2×2 part is −1, 0, 0, −1. <b>Quick check</b> with one corner:', 'لفتين 90 يعني 180، عشان كده القطر سالب. <b>مراجعة سريعة</b> بركن واحد:')}</${P}>
          <${Eq} x=${[M4, '·', V(1, 1), '=', { r: mul(M4, V(1, 1)) }]} />
          <${P} small=${true}>${X('It is the third corner of position 4.', 'وده فعلًا الركن التالت في الموضع 4.')}</${P}>
          <${Pic} win=${[-4.5, 3.4, -1.4, 4.3]} h=${150} shapes=${[[SQ, 'o', 'S'], [SQ.map(p => at(M1, p)), 'n', '1'], [SQ.map(p => at(M2, p)), 'n', '2'], [SQ.map(p => at(M3, p)), 'n', '3'], [SQ.map(p => at(M4, p)), 'n', '4']]} label="The four positions of Sheet 4" />`),

        page(html`${exam(mq('q-seq', /^For the sequence R\(90\)/))}`),

        page(html`
          <${H2}>${t('Which matrix made it?', 'أنهي مصفوفة عملتها؟')}</${H2}>
          ${wq('Final 2022/2023 (6), solved problems', 'Write the transformation matrix in 2D homogeneous coordinates for each of the following drawings.')}
          <${Drawings} id="x-draw" />`, t('From a drawing', 'من الرسمة')),

        page(html`
          <${H2}>${t('Recognise the drawing', 'اعرف الرسمة من شكلها')}</${H2}>
          <${TB} cols="1.5fr 1fr" rows=${A ? [['اللي شايفه', 'يبقى'], ['نفس الطول واتجاه تاني', 'rotation'], ['نسخة موازية في مكان تاني', 'translation'], ['ضلع ثابت والباقي بيتزحلق', 'shear'], ['نفس الاتجاه، أطول أو أقصر', 'scale'], ['مقلوب فوق وتحت أو يمين وشمال', 'reflection']] : [['You see', 'It is a'], ['same length, another direction', 'rotation'], ['parallel copy in another place', 'translation'], ['one side fixed, the rest slides', 'shear'], ['same direction, longer or shorter', 'scale'], ['upside down or left to right', 'reflection']]} />
          <${Eq} x=${['shear-x(2) =', { r: Sh(2, 0) }]} />
          <${Box} kind="watch">${S('The sheet prints a 1 at the end of the first row of shear-x(2). It must be <b>0</b> ‡, or the drawing would also move one unit right.', 'الشيت كاتب 1 في آخر أول صف في الـ shear. الصح <b>0</b> ‡، وإلا الرسمة هتتنقل كمان وحدة يمين.')}</${Box}>`),

        page(html`
          <${H1}>${t('From the course book', 'من كتاب المادة')}</${H1}>
          <${Def}>${X('<b>Linear transformation</b>: takes in a 2-vector and produces another 2-vector by a simple matrix multiplication.', 'الـ <b>linear transformation</b>: بياخد متجه من رقمين ويطلّع متجه من رقمين بضرب مصفوفة واحدة.')}</${Def}>
          <${Eq} x=${[[['a', 'b'], ['d', 'e']], '·', [['x'], ['y']], '=', [['ax + by'], ['dx + ey']]]} />
          <${TB} cols="1.05fr 1fr 1fr" rows=${A ? [['ساعة الكتاب', 'الإطار المربع', 'الوش الدايرة'], ['scale(0.5, 0.5)', 'مربع بنص المقاس', 'دايرة بنص المقاس'], ['scale(0.5, 1.5)', 'مستطيل', 'ellipse'], ['shear', 'متوازي أضلاع', 'ellipse']] : [['The book\'s clock', 'Square outline', 'Round face'], ['scale(0.5, 0.5)', 'half the size', 'half the size'], ['scale(0.5, 1.5)', 'a rectangle', 'an ellipse'], ['shear', 'a parallelogram', 'an ellipse']]} />
          <${P} small=${true}>${X('<b>Shear as a tilt:</b> shear-x(1) turns vertical lines into 45° lines leaning right. The vertical axis tilts clockwise by φ (left matrix), or the horizontal one counterclockwise (right):', '<b>الـ shear كأنه ميل:</b> العامل 1 بيميّل الخطوط الرأسية 45 درجة لليمين. المصفوفة الشمال بتميّل المحور الرأسي مع عقارب الساعة، واليمين بتميّل الأفقي عكسها:')}</${P}>
          <${Eq} x=${[[[1, 'tan φ'], [0, 1]], '&nbsp;', [[1, 0], ['tan φ', 1]]]} />`, t('Decomposition', 'الـ Decomposition')),

        page(html`
          <${H2}>${t('Rotation matrices are orthogonal', 'مصفوفة الـ rotation دي orthogonal')}</${H2}>
          <${P} small=${true}>${X('Each row has norm 1 and the rows are orthogonal. The columns are where (1,0) and (0,1) go. Clockwise 30° is R(−30°):', 'كل صف طوله 1 والصفين متعامدين. والأعمدة هي الأماكن اللي ' + b('(1,0)') + ' و ' + b('(0,1)') + ' راحوها. ومع عقارب الساعة 30 يعني ' + b('R(−30°)') + ':')}</${P}>
          <${Eq} x=${[{ r: up2(Ro(-30)) }]} />
          <${H2}>${t('Order matters, with numbers', 'الترتيب بيفرق، بالأرقام')}</${H2}>
          <${P} small=${true}>${X('Scale y by one half, <b>then</b> rotate 45° (M = RS):', 'صغّر y للنص <b>وبعدين</b> لف 45 درجة ' + b('(M = RS)') + ':')}</${P}>
          <${Eq} x=${[up2(Ro(45)), '·', up2(Sc(1, .5)), '≈', { r: mul(up2(Ro(45)), up2(Sc(1, .5))) }]} />
          <${P} small=${true}>${X('Rotate first, <b>then</b> scale (M = SR):', 'لف الأول <b>وبعدين</b> صغّر ' + b('(M = SR)') + ':')}</${P}>
          <${Eq} x=${[up2(Sc(1, .5)), '·', up2(Ro(45)), '≈', { r: mul(up2(Sc(1, .5)), up2(Ro(45))) }]} />
          <${P} small=${true}>${X('(The book cuts 0.3536 to 0.353.)', '(الكتاب بيكتب 0.353 لأنه بيقطع الرقم 0.3536 من غير تقريب.)')}</${P}>`),

        page(html`
          <${H2}>${t('Taking a matrix apart', 'نفك المصفوفة')}</${H2}>
          <${P} small=${true}>${X('<b>Scaling along a tilted axis</b> = rotate, scale, rotate back, written RSR<sup>T</sup>. rotate(−45°) scale(1.5, 1) rotate(45°) gives:', '<b>التكبير في اتجاه مايل</b>: لف، كبّر، ارجع لف بالعكس، وشكله ' + b('RSR<sup>T</sup>') + '. مثال الكتاب:' + '<span class="ltr">rotate(−45°) scale(1.5, 1) rotate(45°)</span>')}</${P}>
          <${Eq} x=${['=', { r: up2(prod(Ro(-45), Sc(1.5, 1), Ro(45))) }]} />
          <${Def}>${X('<b>Decomposition</b>: taking a transformation apart into simpler pieces.', 'الـ <b>decomposition</b>: نفك التحويل لأجزاء أبسط.')}</${Def}>
          <${UL} items=${A ? ['مصفوفة <b>symmetric</b>: دايمًا ' + b('A = RSR<sup>T</sup>') + ' (eigenvalue decomposition). أعمدة R هي الـ <b>eigenvectors</b>، وقطر S هو الـ <b>eigenvalues</b>. يعني scale على محاور متعامدة مايلة.', '<b>أي</b> مصفوفة 2D: لفة، scale، لفة. ده الـ <b>SVD</b> (singular value decomposition).'] : ['A <b>symmetric</b> matrix is always A = RSR<sup>T</sup> (eigenvalue decomposition): the columns of R are the <b>eigenvectors</b>, the diagonal of S the <b>eigenvalues</b>. A scale along perpendicular axes that are not the coordinate axes.', '<b>Any</b> 2D matrix is rotation, scale, rotation: the <b>SVD</b> (singular value decomposition).']} />
          <${TB} cols="78px 1fr" rows=${[[t('Rows', 'الصفوف'), t('Book examples', 'أمثلة الكتاب')], ['2 1 ; 1 1', 'rotate(31.7°) scale(2.618, 0.382) rotate(−31.7°)'], ['1 1 ; 0 1', 'rotate(31.7°) scale(1.618, 0.618) rotate(−58.3°)']]} />`),

        page(html`<${Fig} name="cg-5-svd" head=${t('Rotate, scale, rotate', 'لفة، scale، لفة')} />`),

        page(html`${ours(mq('o-comm', /^True or False: R\(30\)/, true))}
          <${Dumb} qa=${A ? [['ليه أول خطوة بالسالب؟', 'عشان عايز الـ pivot يوصل للصفر: بتطرح منه نفسه.'], ['ولو الـ pivot هو الـ origin؟', 'النقلتين بيبقوا بصفر، وتفضل ' + b('R(θ)') + ' لوحدها.']] : [['Why does the first step have the minus?', 'You want the pivot to reach (0, 0): subtract it from itself.'], ['And if the pivot is the origin?', 'Both translations are zero, and only R(θ) is left.']]} />`, t('Practice', 'تدريب')),

        page(html`
          <${Bullets} items=${A ? ['الـ translation <b>جمع</b> في خط مستقيم، والـ scaling <b>ضرب</b> بيغير الحجم، والـ rotation على مسار <b>دايري</b>.', 'الموجب <b>عكس</b> عقارب الساعة.', 'الـ homogeneous: تلات قيم، عشان كله يبقى <b>ضرب</b>.', 'الـ reflection لف <b>180 درجة</b>. مصفوفة ' + b('y = 0') + ' فيها <b>6 أصفار</b>.', 'الـ shear هو skewing، وفيه <b>3</b> خانات بـ 1، والمساحة ثابتة.', 'أول خطوة <b>أقصى اليمين</b>.', 'حوالين نقطة: روح للـ origin، اعمل العملية، ارجع. والمراجعة: النقطة <b>متتحركش</b>.', 'في السلاسل <b>الأسهم</b> هي اللي بتحكم مين الأول.', 'نقطتين معاك: <b>اطرح</b> أو <b>اقسم</b>.']
            : ['Translation <b>adds</b>, straight line. Scaling <b>multiplies</b>, changes the size. Rotation: <b>circular path</b>.', 'Positive is <b>counterclockwise</b>; the minus is in the first row.', 'Homogeneous coordinates: three values, so everything <b>multiplies</b>.', 'Reflection = <b>180 degrees</b>. The matrix for y = 0 has <b>six</b> zeros.', 'Shear = skewing, <b>three</b> ones, same area.', 'The first step stands at the <b>far right</b>.', 'About a point: go to the origin, do it, come back. Check: that point <b>does not move</b>.', 'In a sequence the <b>arrows</b> decide which step is first.', 'Two points given: <b>subtract</b> for a translation, <b>divide</b> for a scaling.']} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('Two steps, then turn', 'خطوتين وبعدين لف')}</${H1}>
            <${P}>${t('Now you know which one to write on the right.', 'دلوقتي عارف مين فيهم يتكتب على اليمين.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [5], t: Date.now() } }}>${t('Take the Lecture 5 quiz', 'حل كويز المحاضرة 5')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 5, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 5, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
