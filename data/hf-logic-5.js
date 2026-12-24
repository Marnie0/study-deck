// Head First chapter for Logic Design Lecture 5 (built on hf.js), English + Egyptian Arabic, same pages in both.
// SOP and POS, standard forms, minterms and maxterms, the Karnaugh map (cells, neighbours, groups, don't cares, zeros), the voting machine, the prime detector and every written map question
// of the past exams step by step, VHDL and the chapter's exercises. Facts and examples come from the lecture's notes (‡ = not on the slides, or put right); analogies and drills marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.logic = H.chapters.logic || {};
  const { html, T } = H.K; const { useState, useEffect } = React;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-logic5')) {
    const s = document.createElement('style'); s.id = 'hf-css-logic5';
    s.textContent = `
.hfb .hf-logic5-ex{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 10px 7px; background:var(--paper); }
.hfb .hf-logic5-ex.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 26%, transparent); }
.hfb .hf-logic5-ex > b.t{ display:block; font:800 14px/1.3 var(--body); color:var(--hf-k); margin-bottom:3px; }
.hfb .hf-logic5-ex > p{ margin:0; font-size:14.2px; line-height:1.42; color:var(--ink); } .hf-ar .hf-logic5-ex > p, .hf-ar .hf-logic5-ex > b.t{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-logic5-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; direction:ltr; }
.hfb .hf-logic5-tb > span{ padding:3px 7px; font-size:13.8px; line-height:1.35; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; display:flex; align-items:center; }
.hfb .hf-logic5-tb > span.h{ font:800 13.2px/1.25 var(--body); background:var(--hf-line); color:var(--paper); border-top:0; }
.hfb .hf-logic5-tb > span.k{ background:var(--hf-grey); font-weight:700; } .hfb .hf-logic5-tb.m > span:not(.h){ font-family:var(--mono); font-size:13px; justify-content:center; padding:2px 3px; } .hfb .hf-logic5-tb.m > span.h{ justify-content:center; text-align:center; padding:3px 3px; }
.hf-ar .hf-logic5-tb:not(.m) > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-logic5-ol{ display:grid; gap:4px; margin:0; padding:0; list-style:none; counter-reset:c4; }
.hfb .hf-logic5-ol li{ position:relative; padding-left:27px; font-size:14.2px; line-height:1.38; color:var(--ink); counter-increment:c4; }
.hfb .hf-logic5-ol li::before{ content:counter(c4); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-logic5-ol li{ padding-left:0; padding-right:27px; line-height:1.55; font-family:"IBM Plex Sans Arabic", var(--body); font-size:14px; } .hf-ar .hf-logic5-ol li::before{ left:auto; right:0; top:2px; }
.hfb .hf-logic5-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-logic5-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); min-width:0; }
.hfb .hf-logic5-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--hf-k); } .hfb .hf-logic5-two p{ margin:0; font-size:14px; line-height:1.36; color:var(--ink); } .hf-ar .hf-logic5-two p{ font-size:13.6px; line-height:1.55; }
.hfb .hf-logic5-big{ margin:0; text-align:center; direction:ltr; font:700 16.5px/1.5 var(--mono); color:var(--ink); background:var(--hf-grey); border-radius:7px; padding:6px 6px; }
.hfb .hf-logic5-der{ display:grid; grid-template-columns:minmax(0,max-content) minmax(0,1fr); gap:3px 10px; align-items:baseline; direction:ltr; margin:2px 0 0; } .hfb .hf-logic5-der code{ background:none; padding:0; font:600 13.4px/1.4 var(--mono); color:var(--ink); white-space:pre; } .hfb .hf-logic5-der span{ font:500 13px/1.3 var(--body); color:var(--hf-hand); text-align:right; }
.hf-ar .hf-logic5-der span{ font-family:"IBM Plex Sans Arabic", var(--body); } .hfb .hf-logic5-der code.z{ font-weight:800; color:var(--hf-k); }
.hfb .hf-logic5-dr{ border:2px solid var(--hf-line); border-radius:8px; padding:9px; display:grid; gap:8px; background:var(--paper); }
.hfb .hf-logic5-tabs{ display:flex; gap:4px; direction:ltr; } .hfb .hf-logic5-tabs button{ flex:1 1 0; font:700 13.5px/1 var(--body); min-width:0; padding:0; min-height:30px; border-radius:5px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-logic5-tabs button.ok{ border-color:var(--ok); color:var(--ok); } .hfb .hf-logic5-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-logic5-dr p{ margin:0; font:600 14.5px/1.4 var(--body); color:var(--ink); } .hf-ar .hf-logic5-dr p{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; } .hfb .hf-logic5-dr p.f{ font-weight:500; padding:0 9px; border-inline-start:3px solid var(--hf-k); min-height:62px; } .hfb .hf-logic5-dr p.e{ direction:ltr; text-align:center; font:700 16px/1.4 var(--mono); }
.hfb .hf-logic5-dr input{ width:100%; box-sizing:border-box; font:700 17px/1.2 var(--mono); padding:8px 9px; border:1.6px solid var(--hf-line); border-radius:6px; background:var(--paper); color:var(--ink); direction:ltr; text-align:left; }
.hfb .hf-logic5-os{ display:grid; gap:5px; direction:ltr; } .hfb .hf-logic5-os button{ font:600 13.8px/1.25 var(--body); min-height:34px; padding:4px 6px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; } .hfb .hf-logic5-os button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); } .hfb .hf-logic5-os button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 11%, var(--paper)); }
.hfb .hf-logic5-lk{ min-height:60px; direction:ltr; }
.hfb .hf-logic5-km{ position:relative; margin:0 auto; } .hfb .hf-logic5-km > svg.o{ position:absolute; inset:0; width:100%; height:100%; pointer-events:none; } .hfb .hf-logic5-km.n .lok-hk{ visibility:hidden; } .hfb .hf-logic5-km > svg.o text{ font:600 15px var(--body); fill:var(--hf-k); }
.hfb .hf-logic5-eq{ margin:0; direction:ltr; text-align:center; font:700 15px/1.4 var(--mono); color:var(--ink); min-height:22px; }
.hfb .hf-logic5-ns{ display:grid; gap:5px; direction:ltr; } .hfb .hf-logic5-ns button{ min-width:0; min-height:34px; padding:0; font:700 14px/1 var(--mono); border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; } .hfb .hf-logic5-ns button[aria-pressed="true"]{ background:var(--hf-k); border-color:var(--hf-k); color:var(--paper); }
.hfb .hf-logic5-ns button.miss{ border-color:var(--hf-red); border-style:dashed; }
`;
    document.head.appendChild(s);
  }

  const L = s => `<bdi dir="ltr" style="white-space:nowrap">${s}</bdi>`;
  const TB = ({ cols, rows, head = true, m }) => html`<div className=${'hf-logic5-tb hf-in' + (m ? ' m' : '')} style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(String(c))}</span>`))}</div>`;
  const OL = ({ items }) => html`<ol className="hf-logic5-ol hf-in">${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
  const Ex = ({ t, k, children }) => html`<div className=${'hf-logic5-ex hf-in' + (k ? ' k' : '')}>${t && html`<b className="t">${T(t)}</b>`}${children}</div>`;
  const Two = ({ a, b }) => html`<div className="hf-logic5-two hf-in">${[a, b].map((x, i) => html`<div key=${i}><b className="t">${T(x[0])}</b><p>${T(x[1])}</p></div>`)}</div>`;
  const Big = ({ children }) => html`<p className="hf-logic5-big hf-in">${children}</p>`;
  // a worked simplification: [line, reason]; the last line is the answer
  const Der = ({ s }) => html`<div className="hf-logic5-der">${s.map(([e, n], i) => html`<${React.Fragment} key=${i}><code className=${i && i === s.length - 1 ? 'z' : ''}>${i ? '= ' : ''}${e}</code><span dir="auto">${n || ''}</span></${React.Fragment}>`)}</div>`;

  // the drawing kit (window.LOKIT) comes with the notes' visuals: if no visual has been opened yet, a hidden one fetches it
  function Lok({ draw }) {
    const kit = H.K.useKit(), [n, setN] = useState(0);
    useEffect(() => { if (window.LOKIT) return; const id = setInterval(() => { if (window.LOKIT) { clearInterval(id); setN(1); } }, 150); return () => clearInterval(id); }, []);
    return html`<div className="hf-logic5-lk hf-in">${window.LOKIT ? draw(window.LOKIT) : html`<div style=${{ display: 'none' }}><${kit.FigBlock} name="lo-gates" nosave=${true} /></div>`}</div>`;
  }

  // short questions on one page, one at a time. items: { q:[en, ar], e: expression line, o: options, a: right, w:[en, ar] }
  function Quick({ id, items, cols = 2 }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id + ':k', 0), [p, setP] = H.K.useSlot(id, {}), it = items[k], g = p[k], n = items.filter((x, j) => p[j] === x.a).length;
    return html`<div className="hf-logic5-dr hf-in"><div className="hf-logic5-tabs" role="group" aria-label="Questions">${items.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${p[j] === x.a ? 'ok' : ''} onClick=${() => setK(j)}>${j + 1}</button>`)}</div>
      <p>${T(it.q[ar ? 1 : 0])}</p>${it.e && html`<p className="e">${it.e}</p>`}
      <div className="hf-logic5-os" style=${{ gridTemplateColumns: `repeat(${it.c || cols}, minmax(0,1fr))` }}>${it.o.map((o, j) => html`<button key=${j} className=${g === undefined ? '' : j === it.a ? 'ok' : j === g ? 'no' : ''} aria-pressed=${String(g === j)} onClick=${() => { if (g === undefined) setP(Object.assign({}, p, { [k]: j })); }}>${T(Array.isArray(o) ? o[ar ? 1 : 0] : o)}</button>`)}</div>
      <p className="f">${g === undefined ? (ar ? 'اختار إجابة، والسبب هيظهر هنا.' : 'Choose, and the reason appears here.') : it.ws ? T(ar && it.wa ? it.wa[g] : it.ws[g]) : html`${g === it.a ? (ar ? 'صح! ' : 'Right! ') : (ar ? 'لأ. ' : 'No. ')}${T(it.w[ar ? 1 : 0])}`}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setK((k + 1) % items.length)}>${ar ? 'اللي بعده' : 'Next'}</button><span className="hf-score">${n} / ${items.length}</span></div></div>`;
  }

  // write the answer yourself: it is compared with the question for every combination of the inputs. items: { q: expression, a: answer }
  const lits = s => (s.match(/[A-Z]/g) || []).length;
  function check(q, a, me, ar) {
    const K = window.LOKIT; if (!K) return [0, ''];
    let f, g; const my = me.toUpperCase().replace(/[‘’′`]/g, "'").replace(/\[/g, '(').replace(/\]/g, ')');
    try { f = K.parse(q.replace(/\[/g, '(').replace(/\]/g, ')')); g = K.parse(my); } catch (e) { return [0, ar ? 'مش عارف أقراها. اكتب الشرطة بعلامة ' + L("'") + ' والجمع بـ ' + L('+') + '.' : "I cannot read that. Type the bar as ' and OR as +."]; }
    const v = [...new Set([...f.vars, ...g.vars])].sort();
    for (let k = 0; k < 1 << v.length; k++) { const e = K.envOf(v, k), x = +f.ev(e), y = +g.ev(e); if (x !== y) { const at = v.map(n => n + '=' + e[n]).join(' '); return [0, ar ? `لأ. عند ${L(at)} الأصلية ${x} وإجابتك ${y}.` : `Not equal. At ${at} the question gives ${x} and yours gives ${y}.`]; } }
    if (/\)'/.test(my)) return [0, ar ? 'القيمة صح، بس لسه فيه شرطة فوق قوس كامل.' : 'The value is right, but a bar still covers a whole bracket.'];
    if (lits(my) > lits(a)) return [0, ar ? `صح، بس ممكن أقصر: ${L(lits(a))} حروف بس.` : `Correct value, but it can be shorter: ${lits(a)} letters are enough.`];
    return [1, ar ? 'صح! متساويين في كل الاحتمالات.' : 'Right! Equal for every combination of the inputs.'];
  }
  function Write({ id, items, ask }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id + ':k', 0), [st, setSt] = H.K.useSlot(id, {}), it = items[k], cur = st[k] || { v: '', c: 0 }, r = cur.c ? check(it.q, it.a, cur.v, ar) : null, kit = H.K.useKit();
    const put = o => setSt(Object.assign({}, st, { [k]: Object.assign({}, cur, o) }));
    return html`<div className="hf-logic5-dr hf-in">${!window.LOKIT && html`<div style=${{ display: 'none' }}><${kit.FigBlock} name="lo-gates" nosave=${true} /></div>`}<div className="hf-logic5-tabs" role="group" aria-label="Questions">${items.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${st[j] && st[j].ok ? 'ok' : ''} onClick=${() => setK(j)}>${j + 1}</button>`)}</div>
      <p>${T(ask[ar ? 1 : 0])}</p><p className="e">${it.q}</p>
      <input value=${cur.v} aria-label="Your answer" placeholder="A'B + C" spellCheck="false" autoComplete="off" autoCapitalize="characters" onInput=${e => put({ v: e.target.value, c: 0, ok: 0 })} onChange=${() => {}} />
      <div className="hf-row"><button className="hf-btn solid" disabled=${!cur.v.trim()} onClick=${() => put({ c: 1, ok: check(it.q, it.a, cur.v, ar)[0] })}>${ar ? 'صحّح' : 'Check'}</button><button className="hf-btn" onClick=${() => put({ v: it.a, c: 1, ok: 1 })}>${ar ? 'ورّيني' : 'Show me'}</button><button className="hf-btn" onClick=${() => setK((k + 1) % items.length)}>${ar ? 'اللي بعده' : 'Next'}</button></div>
      <p className="f">${r ? T(r[1]) : ar ? html`الشرطة بتتكتب <bdi>'</bdi> بعد الحرف أو القوس.` : "Type the bar as ' after the letter or the bracket."}${r && r[0] && it.w ? html` ${T(it.w[ar ? 1 : 0])}` : ''}</p></div>`;
  }

  // reading a group: the letters that keep one value stay. SOP: 1 plain, 0 with a bar. POS (zeros): 0 plain, 1 with a bar
  const read = (cs, V, pos) => { const n = V.length, k = V.map((v, i) => { const b = new Set(cs.map(c => (c >> (n - 1 - i)) & 1)); return b.size > 1 ? null : v + ([...b][0] === (pos ? 1 : 0) ? "'" : ''); }).filter(Boolean); return pos ? (k.length > 1 ? '(' + k.join(' + ') + ')' : k[0]) : k.join('') || '1'; };
  // the map as a drawing. names: other names for the two sides (X and Y of the comparison question)
  function Km({ names, max = 262, ...p }) { return html`<${Lok} draw=${K => { const c = 1 << p.top.length, W = 52 + c * (c > 2 ? 50 : 60) + 14, h = 42 + (1 << p.side.length) * 38 + 12; return html`<div className=${'hf-logic5-km' + (names ? ' n' : '')} style=${{ maxWidth: max + 'px' }}><${K.KMap} max=${max} ...${p} />${names && html`<svg className="o" viewBox=${`0 0 ${W} ${h}`} aria-hidden="true"><text x="50" y="17" textAnchor="middle">${names[1]}</text><text x="23" y="39" textAnchor="middle">${names[0]}</text></svg>`}</div>`; }} />`; }
  // a map solved group by group. gs: [cells, [en, ar] extra reason]; the terms are read from the cells by the page. eq: letters used in the answer line; end: [en, ar]
  function Walk({ id, side, top, one, dc = [], gs, zero, names, ren, y = 'Y', end, max }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id, 0), V = (side + top).split('').sort(), n = gs.length, nm = s => ren ? s.replace(/[A-D]/g, c => ren[c]) : s, term = g => nm(read(g[0], V, zero)), g = k > 0 && k <= n ? gs[k - 1] : null, col = i => window.LOKIT ? window.LOKIT.groupColors[i % 6] : 'inherit';
    const gone = g ? V.filter((v, i) => new Set(g[0].map(c => (c >> (V.length - 1 - i)) & 1)).size > 1).map(nm) : [];
    const say = !k ? (ar ? 'الخريطة مليانة. عليك إنت تلاقي المجموعات الأول، وبعدين دوس.' : 'The map is filled. Look for the groups yourself first, then tap.') : g ? (ar ? `الخلايا ${L(g[0].join(', '))}: ${gone.length ? L(gone.join(', ')) + ' بيتغير فيخرج، والناتج ' : 'مفيش حاجة بتتغير، والناتج '}<b>${L(term(g))}</b>. ` : `Cells ${g[0].join(', ')}: ${gone.length ? gone.join(' and ') + (gone.length > 1 ? ' change' : ' changes') + ', so out. ' : 'nothing changes. '}Read <b>${term(g)}</b>. `) + (g[1] ? g[1][ar ? 1 : 0] : '') : end ? end[ar ? 1 : 0] : (ar ? 'كل الخلايا المطلوبة متغطية. خلصنا.' : 'Every wanted cell is covered. Done.');
    return html`<div className="hf-logic5-dr hf-in"><${Km} side=${side} top=${top} f=${one} dc=${dc} num=${true} names=${names} max=${max || 262} groups=${gs.slice(0, k).map(x => x[0])} label=${'Karnaugh map, ' + k + ' groups drawn'} />
      <p className="hf-logic5-eq">${y} = ${k ? gs.slice(0, k).map((x, i) => html`<span key=${i}>${i && !zero ? ' + ' : ''}<span style=${{ color: col(i) }}>${term(x)}</span></span>`) : '?'}</p>
      <p className="f">${T(say)}</p>
      <div className="hf-row"><button className="hf-btn" aria-label="Previous step" disabled=${!k} onClick=${() => setK(k - 1)}>${ar ? 'رجوع' : 'Back'}</button><button className="hf-btn solid" aria-label="Next step" disabled=${k > n} onClick=${() => setK(k + 1)}>${k < n ? (ar ? 'المجموعة اللي بعدها' : 'Next group') : (ar ? 'الناتج' : 'Answer')}</button><span className="hf-score">${Math.min(k, n)} / ${n}</span></div></div>`;
  }
  // the truth table of a design in two halves: number, inputs, output
  const Tab = ({ n = 4, one, dc = [], h = 'ABCD', y = 'Y' }) => { const N = 1 << n, c = k => [String(k), k.toString(2).padStart(n, '0'), dc.includes(k) ? 'X' : one.includes(k) ? '<b>1</b>' : '0']; return html`<${TB} m=${true} cols="30px 1fr 34px 30px 1fr 34px" rows=${[['', h, y, '', h, y]].concat(Array.from({ length: N / 2 }, (_, k) => c(k).concat(c(k + N / 2))))} />`; };
  // two-level circuit: one gate for each term, then the last gate. terms: lists of literals
  function Two2({ terms, y = 'Y', a = 'AND', b = 'OR', gap = 6 }) { const hs = terms.map(t => Math.max(28, t.length * 15)), tot = hs.reduce((s, x) => s + x + gap, 0) + 4, ys = hs.map((x, i) => 5 + hs.slice(0, i).reduce((s, q) => s + q + gap, 0)), m = terms.length, oh = Math.max(40, m * 11), oy = tot / 2 - oh / 2, X = 206;
    return html`<${Lok} draw=${K => { const o = { type: b, x: X, y: oy, n: m, w: 48, h: oh }, O = K.gatePins(o); return html`<${K.Svg} w=${300} h=${tot} max=${310} label=${m + ' ' + a + ' gates and one ' + b + ' gate'}>${terms.map((t, i) => { const q = { type: a, x: 84, y: ys[i], n: t.length, w: 44, h: hs[i] }, P = K.gatePins(q), e = O.ins[i], bx = 152 + 9 * Math.abs(i - (m - 1) / 2); return html`<g key=${i}>${P.ins.map((s, j) => html`<g key=${j}><${K.Wire} pts=${[[62, s[1]], s]} /><text x="57" y=${s[1] + 5} textAnchor="end" className="lok-sm">${t[j]}</text></g>`)}<${K.Wire} pts=${Math.abs(P.out[1] - e[1]) < 1 ? [P.out, [e[0], P.out[1]]] : [P.out, [bx, P.out[1]], [bx, e[1]], e]} /><${K.Body} ...${q} /></g>`; })}<${K.Wire} pts=${[O.out, [O.out[0] + 16, O.out[1]]]} /><${K.Body} ...${o} /><text x=${O.out[0] + 21} y=${O.out[1] + 5}>${y}</text></${K.Svg}>`; }} />`; }
  // tap the rows where an expression is 1. items: { e, v: letters of the domain, z: true to ask for the zeros }
  function Rows({ id, items }) {
    const ar = useAr(), kit = H.K.useKit(), [k, setK] = H.K.useSlot(id + ':k', 0), [st, setSt] = H.K.useSlot(id, {}), it = items[k], c = st[k] || { s: [], c: 0 }, n = it.v.length, K = window.LOKIT, V = it.v.split(''), all = K ? K.ones(it.e, V) : [], want = it.z ? Array.from({ length: 1 << n }, (_, j) => j).filter(j => !all.includes(j)) : all;
    const put = o => setSt(Object.assign({}, st, { [k]: Object.assign({}, c, o) })), wrong = c.s.filter(x => !want.includes(x)), miss = want.filter(x => !c.s.includes(x)), ok = c.c && !wrong.length && !miss.length, w = it.z ? 0 : 1;
    const say = !c.c ? (ar ? `دوس على كل صف خرجه ${w}. الترتيب ${L(it.v)} وأول حرف هو الأكبر.` : `Tap every row whose output is ${w}. The order is ${it.v}, first letter biggest.`) : ok ? (ar ? `صح! الأرقام ${L((it.z ? 'Π' : 'Σ') + '(' + want.join(', ') + ')')}.` : `Right! ${it.z ? 'Π' : 'Σ'}(${want.join(', ')}).`) : wrong.length ? (ar ? `الصف ${wrong[0]} يعني ${L(wrong[0].toString(2).padStart(n, '0'))} خرجه ${1 - w} مش ${w}.` : `Row ${wrong[0]} = ${wrong[0].toString(2).padStart(n, '0')} gives ${1 - w}, not ${w}.`) : (ar ? `لسه ناقص ${miss.length}.` : `${miss.length} still missing.`);
    return html`<div className="hf-logic5-dr hf-in">${!K && html`<div style=${{ display: 'none' }}><${kit.FigBlock} name="lo-gates" nosave=${true} /></div>`}<div className="hf-logic5-tabs" role="group" aria-label="Questions">${items.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${st[j] && st[j].ok ? 'ok' : ''} onClick=${() => setK(j)}>${j + 1}</button>`)}</div>
      <p className="e" style=${{ fontSize: it.e.length > 30 ? '13.4px' : '15px', minHeight: '40px' }}>${it.e}</p>
      <div className="hf-logic5-ns" style=${{ gridTemplateColumns: `repeat(${n > 3 ? 8 : 4}, minmax(0,1fr))` }}>${Array.from({ length: 1 << n }, (_, j) => html`<button key=${j} aria-pressed=${String(c.s.includes(j))} onClick=${() => put({ s: c.s.includes(j) ? c.s.filter(q => q !== j) : c.s.concat(j), c: 0 })}>${j}</button>`)}</div>
      <p className="f">${T(say)}</p>
      <div className="hf-row"><button className="hf-btn solid" disabled=${!c.s.length} onClick=${() => put({ c: 1, ok: !wrong.length && !miss.length ? 1 : 0 })}>${ar ? 'صحّح' : 'Check'}</button><button className="hf-btn" onClick=${() => put({ s: want, c: 1, ok: 1 })}>${ar ? 'ورّيني' : 'Show me'}</button><button className="hf-btn" onClick=${() => setK((k + 1) % items.length)}>${ar ? 'اللي بعده' : 'Next'}</button></div></div>`;
  }

  H.chapters.logic[5] = {
    title: 'Standard Forms and the K-map', kicker: 'Chapter 5', run: 'circle the ones',
    ar: { title: 'الـ SOP والـ POS والـ K-map', kicker: 'الفصل 5', run: 'علّم على الوحايد' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Interview, Fireside, Chat, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 5), arL = (window.AR && window.AR.logic && window.AR.logic.lectures && window.AR.logic.lectures[5]) || {}, arQ = arL.quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      const mq = (id, re) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      // our own practice questions of the lecture, one at a time, with the reason of the chosen option
      const pq = re => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !x.src), q = lec.quiz[i]; return { q: [q.q, q.q], o: q.o.map(o => o[0]), a: q.a, ws: q.o.map(o => o[1]), wa: arQ[i], c: q.o.some(o => strip(o[0]).length > 18) ? 1 : 2 }; };
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const box = (q, title) => html`<${Box} kind="exam" title=${title}>${q.map((x, i) => html`<${React.Fragment} key=${i}>${i > 0 && html`<${Gap} h=${10} />`}${x}</${React.Fragment}>`)}</${Box}>`;
      const exam = (...q) => page(box(q.map(x => mq(...x))));
      const practice = (id, ...q) => page(html`<${H2}>${t('Practice questions (ours)', 'أسئلة تدريب من عندنا')}</${H2}><${Quick} id=${id} items=${q.map(pq)} />`);
      const fig = (name, en, ar, sec) => page(html`<${Fig} name=${name} head=${t(en, ar)} />`, sec);
      const ex = (tt, el, k) => html`<${Ex} t=${tt} k=${k}>${el}</${Ex}>`;
      const r = n => t('rule ' + n, 'قاعدة ' + n), dm = 'DeMorgan', dist = t('distributive', 'توزيع'), fact = t('factoring', 'عامل مشترك');
      const src = s => html`<p className="hf-p small"><b>${t('Exam: ', 'امتحان: ')}</b><bdi dir="ltr">${s}</bdi></p>`;
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('Three friends vote on where to eat, yes or no. The lamp must light when <b>most of them</b> say yes. How many of the 8 possible votes light the lamp? And how few gates can do it?', 'تلات صحاب بيصوّتوا على مطعم، آه أو لأ. اللمبة لازم تنور لما <b>أغلبهم</b> يقول آه. كام احتمال من الـ 8 بينورها؟ وأقل عدد بوابات يعملها كام؟')}</${Box}>
          <${Box} kind="key">${S('<b>This chapter is the big written question of the final.</b> Every past final we have asks for it: truth table, K-map, equation, circuit.', '<b>الفصل ده هو السؤال المقالي الكبير في الفاينال.</b> كل فاينال سابق معانا جايبه: truth table وبعدين K-map وبعدين المعادلة وبعدين الدايرة.')}</${Box}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Draw every map on paper</b> before you tap.', '<b>ارسم كل خريطة على ورق</b> قبل ما تدوس.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('True, but not on the slides (or put right by us).', 'معلومة صح بس مش في السلايدات، أو متصلحة.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('Answers: 4 votes, and 4 gates. You will prove it.', 'الإجابة: 4 احتمالات، و 4 بوابات. وهتثبتها بنفسك.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">5</span><span className="t">${A ? html`الفصل الخامس<br/>خريطة Karnaugh` : html`Chapter five<br/>The Karnaugh map`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Draw It, Circle It, Read It', 'ارسمها، علّم عليها، اقراها')}</${H1}></div>
          <${Talk} who="dev">${X('I simplified for 20 minutes. Is this the shortest?', 'قعدت أبسّط تلت ساعة. هو ده أقصر شكل؟')}</${Talk}>
          <${Talk} who="cpu" flip=${true}>${X('With algebra you never know. Put it on <b>a map</b> and you will see it.', 'بالجبر عمرك ما هتعرف. حطها على <b>خريطة</b> وهتشوفها بعينك.')}</${Talk}>
          <${P}>${X('First you need expressions in a tidy shape. All Boolean expressions can be converted into either of <b>two standard forms</b>: <b>sum-of-products (SOP)</b> or <b>product-of-sums (POS)</b>. That makes evaluation, simplification and implementation more systematic and easier.', 'الأول محتاجين المعادلة بشكل مترتب. أي Boolean expression يتحول لواحد من <b>شكلين</b>: <b>sum-of-products (SOP)</b> أو <b>product-of-sums (POS)</b>. وده بيخلي الحساب والتبسيط والتنفيذ أسهل وبخطوات ثابتة.')}</${P}>`, t('SOP and POS', 'الـ SOP والـ POS')),

        page(html`
          <${H2}>${t('SOP: products, then a sum', 'الـ SOP: ضرب وبعدين جمع')}</${H2}>
          <${Def}>${X('When two or more <b>product terms</b> are summed by Boolean addition, the result is a <b>sum-of-products (SOP)</b>.', 'لما تجمع اتنين <b>product terms</b> أو أكتر، الناتج اسمه <b>sum-of-products (SOP)</b>.')}</${Def}>
          <${Big}>AB + ABC<br/>ABC + CDE + B'CD'<br/>A'B + A'BC' + AC</${Big}>
          ${S("A term may be a single letter: A + A'B'C + BCD'.", `ممكن الحد يبقى حرف واحد: ${L("A + A'B'C + BCD'")}.`)}
          <${Box} kind="watch">${S(`One bar never covers more than one letter. <b>A'B'C'</b> is allowed. <b>(ABC)'</b> is not SOP; break it with DeMorgan first.`, `الشرطة الواحدة متغطيش أكتر من حرف. الحد ${L("A'B'C'")} مسموح. لكن ${L("(ABC)'")} مش SOP، اكسرها بـ DeMorgan الأول.`)}</${Box}>`),

        exam(['q0', /^SOP means/], ['q2', /example of a sum-of-products/]),

        page(html`
          <${H2}>${t('From SOP to gates', 'من الـ SOP للبوابات')}</${H2}>
          <${P} small=${true}>${X('<b>AND/OR implementation:</b> one AND gate for each product term, and all their outputs enter <b>one OR gate</b>.', '<b>تنفيذ AND/OR:</b> بوابة AND لكل product term، وكل المخارج تدخل على <b>OR واحدة</b>.')}</${P}>
          ${ex('X = AB + BCD + AC', html`<${Two2} terms=${[['A', 'B'], ['B', 'C', 'D'], ['A', 'C']]} y="X" />`, true)}
          <${UL} items=${[t('Number of ANDs = number of terms. Here 3.', 'عدد الـ AND بيساوي عدد الحدود. هنا 3.'), t('A letter with a bar needs <b>one inverter</b>, even if it appears barred in many terms.', 'كل حرف عليه شرطة محتاج <b>inverter واحد</b>، حتى لو اتكرر بشرطة في كذا حد.')]} />
          ${S('<b>NAND/NAND (book):</b> change all four gates to NAND and X stays the same. The last NAND acts as a <b>negative-OR</b> and the inversions cancel.', '<b>الـ NAND/NAND (من الكتاب):</b> خلي البوابات الأربعة NAND و X مش هتتغير. الـ NAND الأخيرة بتشتغل <b>negative-OR</b> والانعكاسات بتلغي بعض.')}`),

        page(html`
          <${H2}>${t('POS: sums, then a product', 'الـ POS: جمع وبعدين ضرب')}</${H2}>
          <${Def}>${X('When two or more <b>sum terms</b> are multiplied, the result is a <b>product-of-sums (POS)</b>.', 'لما تضرب اتنين <b>sum terms</b> أو أكتر، الناتج اسمه <b>product-of-sums (POS)</b>.')}</${Def}>
          <p className="hf-logic5-big hf-in" style=${{ fontSize: '14px' }}>(A' + B)(A + B' + C)<br/>(A' + B' + C')(C + D' + E)(B' + C + D)<br/>(A + B)(A + B' + C)(A' + C)</p>
          ${S(`A single letter is allowed: A'(A + B' + C)(B' + C' + D). A long bar is not: (A + B + C)'.`, `ممكن قوس يبقى حرف واحد: ${L("A'(A + B' + C)(B' + C' + D)")}. وممنوع الشرطة الطويلة: ${L("(A + B + C)'")}.`)}
          <${TB} cols="1fr 1fr 1fr" rows=${[['', 'SOP', 'POS'], [t('First level', 'أول مستوى'), t('one AND per term', 'الـ AND لكل حد'), t('one OR per bracket', 'الـ OR لكل قوس')], [t('Last gate', 'آخر بوابة'), t('one OR', 'واحدة OR'), t('one AND', 'واحدة AND')], [t('Decided by', 'مين بيحسمها'), t('<b>1</b> if one term is 1', 'تبقى <b>1</b> لو حد واحد بـ 1'), t('<b>0</b> if one bracket is 0', 'تبقى <b>0</b> لو قوس واحد بصفر')]]} />
          <${Hand}>${t('SOP hunts for a 1. POS hunts for a 0.', 'الـ SOP بيدور على 1، والـ POS بيدور على 0.')}</${Hand}>`),

        fig('lo-andor', 'The three circuits, live', 'التلات دواير شغالين'),

        page(html`
          <${H2}>${t('Turn anything into SOP', 'حوّل أي حاجة لـ SOP')}</${H2}>
          <${P} small=${true}>${X('Tools: <b>DeMorgan</b> and the <b>distributive law</b>. The lecture: A(B + CD) = AB + ACD. The book, Example 3-12:', `العدة: <b>DeMorgan</b> و <b>التوزيع</b>. المحاضرة: ${L('A(B + CD) = AB + ACD')}. ومثال الكتاب 3-12:`)}</${P}>
          ${ex('(a)', html`<${Der} s=${[['AB + B(CD + EF)', ''], ['AB + BCD + BEF', dist]]} />`)}
          ${ex('(b)', html`<${Der} s=${[['(A + B)(B + C + D)', ''], ['AB+AC+AD+BB+BC+BD', dist]]} />`)}
          ${ex('(c)', html`<${Der} s=${[["((A + B)' + C)'", ''], ["(A + B)''C'", dm], ["(A + B)C'", r(9)], ["AC' + BC'", dist]]} />`)}
          <${Hand}>${t('(b) shrinks to B + AC + AD. Why? Rule 10.', html`الـ (b) تصغر لـ <bdi dir="ltr">B + AC + AD</bdi>. ليه؟ قاعدة 10.`)}</${Hand}>`),

        page(html`
          <${H2}>${t('Your turn: problems 23 and 24', 'دورك: مسائل 23 و 24')}</${H2}>
          <${Write} id="sop1" ask=${['Write it as SOP, in the shortest form:', 'اكتبها SOP وبأقصر شكل:']} items=${[{ q: "(C + D)(A + D')", a: "AD + CD'", w: ["AC is there too, but it is redundant (consensus).", 'الـ AC بتطلع كمان بس زيادة (consensus).'] }, { q: "A(AD' + C)", a: "AD' + AC" }, { q: '(A + C)(CD + AC)', a: 'AC + CD' }, { q: "BC + DE(BC' + DE)", a: 'BC + DE' }, { q: "BC(C'D' + CE)", a: 'BCE' }, { q: "B + C[BD + (C + D')E]", a: 'B + CE' }]} />`),
        page(html`
          <${H1}>${t('Standard = every letter present', 'الـ standard يعني كل الحروف موجودة')}</${H1}>
          <${Def}>${X(`<b>Standard SOP:</b> all the variables in the domain appear in <b>each</b> product term, like AB'CD + A'B'CD' + ABC'D'. <b>Standard POS:</b> all of them appear in each sum term.`, `الـ <b>standard SOP</b>: كل متغيرات الـ domain موجودة في <b>كل</b> product term، زي ${L("AB'CD + A'B'CD' + ABC'D'")}. والـ <b>standard POS</b>: كلها موجودة في كل sum term.`)}</${Def}>
          <${Box} kind="key">${S(`<b>To standard SOP</b>, use rule 6:<br/>1. Multiply the short term by (missing letter + its complement).<br/>2. Repeat until no letter is missing.`, `<b>للـ standard SOP</b> استخدم قاعدة 6:<br/>1. اضرب الحد الناقص في (الحرف الناقص + مقلوبه).<br/>2. كرر لحد ما مفيش حرف ناقص.`)}</${Box}>
          <${Hand}>${t('Each missing letter doubles the number of terms.', 'كل حرف ناقص بيضاعف عدد الحدود.')}</${Hand}>
          <${Box} kind="brain">${S('A term with 2 of 5 letters: how many standard terms?', 'حد فيه حرفين من 5: يبقى كام standard term؟')}<${Reveal} id="st0">${S('Three letters are missing: 2 x 2 x 2 = 8.', 'ناقص 3 حروف: 2 في 2 في 2 يبقى 8.')}</${Reveal}></${Box}>`, t('Standard forms', 'الأشكال القياسية')),

        page(html`
          <${H2}>${t('Book Example 3-13', 'مثال الكتاب ⁦3-13⁩')}</${H2}>
          <${Big}>AB'C + A'B' + ABC'D</${Big}>
          ${S('Domain A, B, C, D. The first term misses D:', 'الـ domain هو A و B و C و D. الحد الأول ناقصه D:')}
          <${Der} s=${[["AB'C", ''], ["AB'C(D + D')", r(6)], ["AB'CD + AB'CD'", t('2 terms', 'حدين')]]} />
          ${S('The second misses C and D:', 'والتاني ناقصه C و D:')}
          <${Der} s=${[["A'B'", ''], ["A'B'C + A'B'C'", t('add C', 'زود C')], ["A'B'CD + A'B'CD' + A'B'C'D + A'B'C'D'", '']]} />
          ${S("ABC'D is already standard. Total 2 + 4 + 1 = <b>7 terms</b>.", `الحد ${L("ABC'D")} كامل أصلًا. المجموع ${L('2 + 4 + 1')} يعني <b>7 حدود</b>.`)}
          <${Hand}>${t('Nothing changed in value, only in shape.', 'القيمة هي هي، الشكل بس اللي اتغير.')}</${Hand}>`),

        exam(['q3', /example of a product-of-sums/], ['q4', /example of a standard SOP/]),

        page(html`
          <${H2}>${t('To standard POS', 'للـ standard POS')}</${H2}>
          <${Box} kind="key">${S(`Use rule 8 (A . A' = 0), then rule 12:<br/>1. Add (missing letter . its complement) to the short bracket.<br/>2. Split it: A + BC = (A + B)(A + C).<br/>3. Repeat until every letter is present.`, `استخدم قاعدة 8 ${L("(A . A' = 0)")} وبعدها 12:<br/>1. زود على القوس الناقص (الحرف الناقص في مقلوبه).<br/>2. قسمه: ${L('A + BC = (A + B)(A + C)')}.<br/>3. كرر لحد ما كل الحروف تظهر.`)}</${Box}>
          ${ex(t('Book Example 3-15', 'مثال الكتاب ⁦3-15⁩'), html`<p><bdi dir="ltr">(A + B' + C)(B' + C + D')(A + B' + C' + D)</bdi></p>
            <${Der} s=${[["A + B' + C", ''], ["A + B' + C + DD'", r(8)], ["(A+B'+C+D)(A+B'+C+D')", r(12)]]} />
            <${Der} s=${[["B' + C + D'", ''], ["AA' + B' + C + D'", r(8)], ["(A+B'+C+D')(A'+B'+C+D')", r(12)]]} />
            ${S(`The third is ready. A + B' + C + D' came twice: write it once (rule 7).`, `التالت جاهز. القوس ${L("A + B' + C + D'")} طلع مرتين، فاكتبه مرة واحدة (قاعدة 7).`)}`, true)}`),

        page(html`
          <${H2}>${t('Every standard term has a number', 'كل حد قياسي ليه رقم')}</${H2}>
          <${Two} a=${[t('Product = 1', 'ضرب = 1'), t("AB'CD' is 1 for <b>one</b> combination only: 1010, ten.", `الحد ${L("AB'CD'")} بـ 1 عند احتمال <b>واحد</b> بس: 1010 يعني 10.`)]} b=${[t('Sum = 0', 'جمع = 0'), t("A + B' + C + D' is 0 for <b>one</b> combination only: 0101, five.", `القوس ${L("A + B' + C + D'")} بـ 0 عند احتمال <b>واحد</b> بس: 0101 يعني 5.`)]} />
          <${H2}>${t('From expression to truth table', 'من المعادلة للـ truth table')}</${H2}>
          <${OL} items=${A ? ['اكتب كل الصفوف: 4 أو 8 أو 16.', 'من SOP: الرقم اللي بيخلي الحد 1 حط قدامه <b>1</b>، والباقي أصفار.', 'من POS: الرقم اللي بيخلي القوس 0 حط قدامه <b>0</b>، والباقي وحايد.'] : ['List all the rows: 4, 8 or 16.', 'From SOP: put a <b>1</b> where a term is 1, and 0 in all the others.', 'From POS: put a <b>0</b> where a bracket is 0, and 1 in all the others.']} />
          <${Box} kind="watch">${S(`Not standard? Fill every row where the short term is 1. A'B (of A, B, C) gives 1 in 010 <b>and</b> 011.`, `مش قياسي؟ املا كل صف الحد القصير فيه بـ 1. الحد ${L("A'B")} (من A و B و C) بيدي 1 عند 010 <b>و</b> 011.`)}</${Box}>`, t('Truth tables', 'الـ truth table')),

        page(html`
          <${H2}>${t('The lecture\'s two examples', 'مثالين المحاضرة')}</${H2}>
          <${TB} m=${true} cols="58px 34px 1fr 1fr" rows=${[['ABC', 'X', t('product = 1', 'ضرب = 1'), t('sum = 0', 'جمع = 0')], ['000', '0', '', 'A+B+C'], ['001', '<b>1</b>', "A'B'C", ''], ['010', '0', '', "A+B'+C"], ['011', '0', '', "A+B'+C'"], ['100', '<b>1</b>', "AB'C'", ''], ['101', '0', '', "A'+B+C'"], ['110', '0', '', "A'+B'+C"], ['111', '<b>1</b>', 'ABC', '']]} />
          ${S(`<b>SOP:</b> A'B'C + AB'C' + ABC puts 1 in rows 1, 4, 7.`, `الـ <b>SOP</b>: المعادلة ${L("A'B'C + AB'C' + ABC")} بتحط 1 في الصفوف 1 و 4 و 7.`)}
          ${S(`<b>POS:</b> (A+B+C)(A+B'+C)(A+B'+C')(A'+B+C')(A'+B'+C) puts 0 in the other five.`, `الـ <b>POS</b>: الأقواس الخمسة ${L("(A+B+C)(A+B'+C)(A+B'+C')")} ${L("(A'+B+C')(A'+B'+C)")} بتحط 0 في الخمسة الباقيين.`)}
          <${Hand}>${t('Same table, so the two are equivalent.', 'نفس الجدول، يبقى الاتنين متكافئين.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Tap the rows (problems 31 to 35)', 'دوس على الصفوف (مسائل 31 لـ 35)')}</${H2}>
          <${Rows} id="rw" items=${[{ e: "A'BC' + AB'C + ABC", v: 'ABC' }, { e: "A'B", v: 'ABC' }, { e: "(A + B + C)(A' + B + C')", v: 'ABC', z: true }, { e: "AB'CD' + ABD", v: 'ABCD' }, { e: "(A + B')(C + D)", v: 'ABCD', z: true }]} />
          ${S('<b>These five are ours</b>, in the style of the book\'s problems. The rule of the book\'s answers: an SOP tells you where the <b>1s</b> are; a POS tells you where the <b>0s</b> are.', '<b>الخمسة دول من عندنا</b> على طريقة مسائل الكتاب. وقاعدة الحل: الـ SOP بيقولك <b>الوحايد</b> فين، والـ POS بيقولك <b>الأصفار</b> فين.')}`),

        page(html`
          <${H1}>${t('Minterm and maxterm', 'الـ minterm والـ maxterm')}</${H1}>
          <${Def}>${X('<b>Minterm:</b> a product (AND) of literals that is TRUE for that row, <b>and only that row</b>. OR the minterms of the rows with 1.', 'الـ <b>minterm</b>: ضرب literals بيبقى TRUE في الصف ده <b>بس</b>. اعمل OR للـ minterms بتاعة الصفوف اللي بـ 1.')}</${Def}>
          <${Def}>${X('<b>Maxterm:</b> a sum (OR) of literals that is FALSE for that row, <b>and only that row</b>. AND the maxterms of the rows with 0.', 'الـ <b>maxterm</b>: جمع literals بيبقى FALSE في الصف ده <b>بس</b>. اعمل AND للـ maxterms بتاعة الصفوف اللي بـ 0.')}</${Def}>
          <${TB} m=${true} cols="30px 38px 26px 1fr 1fr" rows=${[['', 'AB', 'Y', 'minterm', 'maxterm'], ['0', '00', '0', "A'B' = m0", 'A+B = M0'], ['1', '01', '<b>1</b>', "A'B = m1", "A+B' = M1"], ['2', '10', '0', "AB' = m2", "A'+B = M2"], ['3', '11', '<b>1</b>', 'AB = m3', "A'+B' = M3"]]} />
          <${Hand} red=${true}>${t('Maxterm: write the row upside down!', 'الـ maxterm: اكتب الصف بالمقلوب!')}</${Hand}>`, t('Minterms and maxterms', 'الـ minterm والـ maxterm')),

        page(html`
          <${H2}>${t('Σ lists the 1s, Π lists the 0s', 'السيجما للوحايد، والباي للأصفار')}</${H2}>
          ${ex(t('Slide example (the table before)', 'مثال السلايد (الجدول اللي فات)'), html`<p><bdi dir="ltr">Y = A'B + AB = Σ(1, 3)<br/>Y = (A + B)(A' + B) = Π(0, 2)</bdi></p>${S('Both equal B.', 'والاتنين بيساووا B.')}`)}
          ${ex(t('Lecture example, 3 inputs', 'مثال المحاضرة، 3 مداخل'), html`${S('Output 1 for 011, 100, 110, 111:', `الخرج 1 عند ${L('011, 100, 110, 111')}:`)}<p style=${{ fontSize: '13.6px' }}><bdi dir="ltr">X = Σ(3, 4, 6, 7)<br/>= A'BC + AB'C' + ABC' + ABC<br/>X = Π(0, 1, 2, 5)<br/>= (A+B+C)(A+B+C')(A+B'+C)(A'+B+C')</bdi></p>`, true)}
          <${Box} kind="watch">${S(`Row 101 in the POS is <b>A' + B + C'</b>, not A + B' + C. A 1 in the row takes the bar.`, `الصف 101 في الـ POS هو ${L("A' + B + C'")} مش ${L("A + B' + C")}. الـ 1 هو اللي بياخد الشرطة.`)}</${Box}>`),

        fig('lo-minmax', 'Change the outputs yourself', 'غيّر الخرج بنفسك'),

        page(html`
          <${H2}>${t('From standard SOP to standard POS', 'من standard SOP لـ standard POS')}</${H2}>
          <${OL} items=${A ? ['اكتب أرقام الحدود.', 'هات الأرقام <b>الناقصة</b>.', 'اكتب قوس لكل رقم ناقص.'] : ['Write the binary numbers of the terms.', 'Find the numbers that are <b>missing</b>.', 'Write one sum term for each of them.']} />
          ${ex(t('Book Example 3-17', 'مثال الكتاب ⁦3-17⁩'), html`<p style=${{ fontSize: '13.8px' }}><bdi dir="ltr">A'B'C' + A'BC' + A'BC + AB'C + ABC<br/>000, 010, 011, 101, 111</bdi></p>${S('Missing: 001, 100, 110.', `الناقص: ${L('001, 100, 110')}.`)}<p style=${{ fontSize: '13.8px' }}><bdi dir="ltr"><b>(A + B + C')(A' + B + C)(A' + B' + C)</b></bdi></p>`, true)}
          ${ex(t('Problem 36', 'مسألة 36'), html`<p style=${{ fontSize: '13.6px' }}><bdi dir="ltr">(a) Σ(1, 4, 5, 7) = Π(0, 2, 3, 6)<br/>(b) Σ(5, 6, 7) = Π(0, 1, 2, 3, 4)<br/>(c) Σ(0, 1, 3, 5, 6, 9, 12)<br/>(d) Σ(2, 4, 5, 7, 11, 12, 15)</bdi></p>${S('(c) and (d): the 9 rows left are the maxterms of each.', 'في (c) و (d): الـ 9 صفوف الباقية هما الـ maxterms.')}`)}`),

        page(html`
          ${ex(t('Answers of 31 to 35: the rows with 1', 'إجابات 31 لـ 35: صفوف الـ 1'), html`<p style=${{ fontSize: '13px' }}><bdi dir="ltr">31: (a) Σ(1, 6, 7)  (b) Σ(0, 2, 3, 5, 6)<br/>32: (a) Σ(0, 3, 10, 12)  (b) Σ(3, 5, 10, 12, 15)<br/>33: (a) Σ(0, 2, 3, 5, 6)  (b) 0 only in 4, 7, 12<br/>34: (a) 0 only in 0, 1, 7<br/>35: (a) Σ(3, 4, 5, 6, 7)</bdi></p>`)}`),

        page(html`
          <${Fireside} sub=${t('Tonight: a minterm and a maxterm share one row.', 'الليلة: minterm و maxterm ساكنين في نفس الصف.')} />
          <${Chat} names=${['Minterm', 'Maxterm']} lines=${A ? [[0, 'أنا بصحى في صف واحد بس وأقول 1.'], [1, 'وأنا بنام في صف واحد بس وأقول 0.'], [0, 'في الصف 101 أنا بكتب ' + L("AB'C") + '.'], [1, 'وأنا بكتب ' + L("A' + B + C'") + '. مقلوبك بالظبط.'], [0, 'استنى، يعني لو حطينا شرطة طويلة عليك؟'], [1, 'اكسرها بـ DeMorgan وهتلاقي نفسك.'], [0, 'طب مين فينا أشطر؟'], [1, 'لو الوحايد قليلة خدوك إنت، ولو الأصفار قليلة خدوني أنا.']] : [[0, 'I wake up in one row only, and I say 1.'], [1, 'I sleep in one row only, and I say 0.'], [0, "In row 101 I am written AB'C."], [1, "And I am A' + B + C'. Exactly your opposite."], [0, 'Wait. So if somebody puts a long bar over you?'], [1, 'Break it with DeMorgan and you find yourself.'], [0, 'Then which of us is better?'], [1, 'Few 1s: they take you. Few 0s: they take me.']]} />`),
        page(html`
          <${H1}>${t('The Karnaugh map', 'الـ Karnaugh map')}</${H1}>
          <${P}>${X('It is a <b>systematic method</b> for simplifying Boolean expressions graphically. If properly used, it produces the simplest SOP or POS possible: the <b>minimum expression</b>.', 'هي <b>طريقة منظمة</b> للتبسيط بالرسم. ولو اتعملت صح بتطلع أبسط SOP أو POS ممكن، واسمه الـ <b>minimum expression</b>.')}</${P}>
          <${P}>${X('It holds the same thing as a truth table, but as an array of <b>cells</b>. Each cell is one binary value of the inputs.', 'فيها نفس اللي في الـ truth table، بس على شكل <b>خلايا</b>. كل خلية بتمثل قيمة binary واحدة للمداخل.')}</${P}>
          <${TB} cols="1.4fr 1fr" rows=${[[t('Variables', 'المتغيرات'), t('Cells', 'الخلايا')], ['2', '4'], ['3', '<b>8</b>'], ['4', '<b>16</b>'], ['5', '32']]} />
          ${S('Cells = 2<sup>n</sup>. K-maps can be used for two, three, four and five variables.', `عدد الخلايا هو 2 أس عدد المتغيرات. وتنفع لـ 2 أو 3 أو 4 أو 5 متغيرات.`)}`, t('The Karnaugh map', 'الـ Karnaugh map')),

        exam(['q1', /Karnaugh maps can be used to simplify/], ['q17', /3-variable Karnaugh map has six cells/]),

        page(html`
          <${H2}>${t('Number it 00, 01, 11, 10', 'الترقيم 00 و 01 و 11 و 10')}</${H2}>
          <${Km} side="AB" top="CD" f=${[]} zeros=${false} num=${true} max=${215} label="Cell numbers of the 4-variable map" />
          <${Km} side="A" top="BC" f=${[]} zeros=${false} num=${true} max=${215} label="Cell numbers of the 3-variable map" />
          ${S('This is <b>Gray code</b> order: only one variable changes between neighbours. Look: 3 comes <b>before</b> 2. AB may also go on top (some slides do): the answer is the same.', 'ده ترتيب <b>Gray code</b>: متغير واحد بس بيتغير بين كل جارين. بص: الـ 3 <b>قبل</b> الـ 2. وممكن AB تبقى فوق (زي بعض السلايدات) والناتج واحد.')}
          <${Hand} red=${true}>${t('00, 01, 10, 11 = the whole map is wrong!', 'لو كتبت 10 قبل 11 الخريطة كلها غلط!')}</${Hand}>`),

        page(html`
          <${H2}>${t('Who is a neighbour?', 'مين الجيران؟')}</${H2}>
          <${UL} items=${[t('Adjacent cells differ by <b>only one variable</b>.', 'الجيران الفرق بينهم <b>متغير واحد</b> بس.'), t('A cell is adjacent to the cells next to it on its <b>four sides</b>.', 'جيران الخلية هما اللي لازقين في <b>أضلاعها الأربعة</b>.'), t('Cells that touch <b>diagonally</b> are <b>not</b> adjacent.', 'اللي بالورب (diagonal) <b>مش</b> جيران.'), t('<b>Wrap-around:</b> the top row is adjacent to the bottom row, and the left column to the right column.', 'الـ <b>wrap-around</b>: أول صف جار آخر صف، وأول عمود جار آخر عمود.')]} />
          <${Km} side="AB" top="CD" f=${[0, 2, 8, 10]} num=${true} groups=${[[0, 2, 8, 10]]} max=${222} label="The four corners form one group" />
          ${S("So the <b>four corners</b> are one group: B'D'.", `عشان كده <b>الأربع أركان</b> مجموعة واحدة: ${L("B'D'")}.`)}
          ${S('Book check: 010 is adjacent to 000, 011 and 110 only.', `مثال الكتاب: الخلية 010 جيرانها ${L('000, 011, 110')} بس.`)}`),

        fig('lo-adjacent', 'Tap a cell, see its neighbours', 'دوس على خلية وشوف جيرانها'),

        fig('lo-fillmap', 'Fill a map from an expression', 'املا الخريطة من المعادلة'),

        page(html`
          <${H1}>${t('The four rules', 'القواعد الأربعة')}</${H1}>
          <${OL} items=${A ? ['كل 1 لازم يبقى جوه دايرة <b>مرة على الأقل</b>.', 'الدايرة طولها وعرضها <b>1 أو 2 أو 4</b> (قوة من قوى 2).', 'الدايرة تبقى <b>أكبر ما يمكن</b>.', 'الدايرة ممكن <b>تلف</b> من حافة لحافة.'] : ['Every 1 must be circled <b>at least once</b>.', 'Each circle must span a <b>power of 2</b> (1, 2, 4) squares in each direction.', 'Each circle must be <b>as large as possible</b>.', 'A circle may <b>wrap around</b> the edges.']} />
          ${ex(t('The book adds', 'والكتاب بيزود'), html`${S('A group has <b>1, 2, 4, 8 or 16</b> cells. A 1 may be used in more than one group, if each group also has a 1 of its own.', `المجموعة فيها ${L('1, 2, 4, 8')} أو 16 خلية. والـ 1 ممكن يدخل في أكتر من مجموعة، بشرط كل مجموعة يبقى فيها 1 خاص بيها.`)}`)}
          <${Box} kind="watch">${S('There is no group of 3, 5 or 6. And the goal is <b>big groups, few groups</b>.', 'مفيش مجموعة 3 ولا 5 ولا 6. والهدف <b>مجموعات كبيرة وعددها قليل</b>.')}</${Box}>`, t('Grouping rules', 'قواعد المجموعات')),

        page(html`
          <${H2}>${t('Read a group', 'اقرا المجموعة')}</${H2}>
          <${Box} kind="key">${S("<b>Keep</b> the letters that have one form only: always 1 gives A, always 0 gives A'. <b>Drop</b> the letters that change.", `<b>خلي</b> الحروف الثابتة: دايمًا 1 تتكتب A، ودايمًا 0 تتكتب ${L("A'")}. و <b>شيل</b> اللي بيتغير.`)}</${Box}>
          ${S("The book calls the changing ones contradictory variables. It is BC + BC' = B, done by eye.", `الكتاب بيسمي اللي بيتغير contradictory variables. دي هي ${L("BC + BC' = B")} بس بالعين.`)}
          <${TB} cols="1fr 1.2fr 1.2fr" rows=${[[t('Cells', 'خلايا'), t('3 variables', '3 متغيرات'), t('4 variables', '4 متغيرات')], ['1', t('3 letters', '3 حروف'), t('4 letters', '4 حروف')], ['2', t('2 letters', 'حرفين'), t('3 letters', '3 حروف')], ['4', t('1 letter', 'حرف'), t('<b>2 letters</b>', '<b>حرفين</b>')], ['8', t('Y = 1', 'الناتج 1'), t('1 letter', 'حرف')], ['16', '-', t('Y = 1', 'الناتج 1')]]} />
          <${Hand}>${t('Double the group, lose one letter.', 'المجموعة تتضاعف، حرف يختفي.')}</${Hand}>`),

        exam(['q5', /4-variable Karnaugh map has/], ['q6', /2-variable product term is produced/]),

        page(html`
          <${H2}>${t('Which circle do I draw first?', 'أبدأ بأنهي دايرة؟')}</${H2}>
          <${OL} items=${A ? ['دور على 1 ليه <b>مجموعة واحدة ممكنة</b> بس. دي إجباري.', 'كمّل كل الإجباري.', 'اللي فاضل من الوحايد غطيه <b>بأقل عدد</b> مجموعات.', 'اجمع الحدود بـ OR.'] : ['Find a 1 that has <b>only one possible</b> largest group. It is forced.', 'Do all the forced ones.', 'Cover the 1s that are left with the <b>fewest</b> groups.', 'OR the terms.']} />
          <${Walk} id="w0" side="C" top="AB" one=${[2, 3, 6]} max=${230} gs=${[[[2, 3], ['Forced: 3 has no other 1 beside it.', 'إجباري: الـ 3 مفيش جنبه 1 غيره.']], [[2, 6], ['Forced: 6 has no other 1 beside it.', 'إجباري: الـ 6 مفيش جنبه 1 غيره.']]]} end=${['The slide\'s 3-input example. The 1 in cell 2 is used twice.', 'ده مثال السلايد بتلات مداخل. والـ 1 اللي في خلية 2 اتستخدم مرتين.']} />
          ${S("<b>Slide error ‡:</b> the table beside this map has its third 1 at 111, not 110. For that table the answer is A'B + BC.", `<b>غلطة سلايد ‡:</b> الجدول اللي جنب الخريطة حاطط الواحد التالت عند 111 مش 110. للجدول ده الناتج ${L("A'B + BC")}.`)}`, t('K-map examples', 'أمثلة K-map')),

        page(html`
          <${H2}>${t('The slide\'s 4-input example', 'مثال السلايد بأربع مداخل')}</${H2}>
          <${Big}>Y = Σ(0,2,3,5,6,7,8,9,10)</${Big}>
          <${Walk} id="w1" side="CD" top="AB" one=${[0, 2, 3, 5, 6, 7, 8, 9, 10]} gs=${[[[2, 3, 6, 7], ['A block of four.', 'مربع من أربعة.']], [[0, 2, 8, 10], ['The four corners.', 'الأربع أركان.']], [[5, 7], ['The only way to cover 5.', 'الطريقة الوحيدة لتغطية 5.']], [[8, 9], ['The only way to cover 9.', 'الطريقة الوحيدة لتغطية 9.']]]} end=${["Nine 1s, four groups. The slide writes the same terms in the order A'C + A'BD + AB'C' + B'D'.", `تسع وحايد في أربع مجموعات. والسلايد كاتب نفس الحدود بالترتيب ${L("A'C + A'BD + AB'C' + B'D'")}.`]} />`),

        page(html`
          <${H2}>${t('The maps of the book, on paper', 'خرائط الكتاب على ورق')}</${H2}>
          ${S('Draw each map, circle, write Y. Then open the answer.', 'ارسم كل خريطة وعلّم واكتب Y، وبعدين افتح الإجابة.')}
          ${ex('3-24', html`<p><bdi dir="ltr">Σ(2, 3, 4, 5, 6, 7, 9, 12, 13, 14, 15)</bdi></p><${Reveal} id="m0">${S("The two middle rows, 8 cells: <b>B</b>. Cells 2, 3, 6, 7: <b>A'C</b>. Cells 9, 13: <b>AC'D</b>.", `الصفين اللي في النص، 8 خلايا: ${L('B')}. والخلايا ${L('2, 3, 6, 7')}: ${L("A'C")}. والخلايا ${L('9, 13')}: ${L("AC'D")}.`)}</${Reveal}>`)}
          ${ex('3-25', html`<p><bdi dir="ltr">Σ(0, 1, 4, 5, 6, 7, 9, 11)</bdi></p><${Reveal} id="m1"><p><bdi dir="ltr">A'B + A'C' + AB'D</bdi></p></${Reveal}><p style=${{ marginTop: '6px' }}><bdi dir="ltr">Σ(0, 3, 6, 7), 3 variables</bdi></p><${Reveal} id="m2"><p><bdi dir="ltr">AB + BC + A'B'C'</bdi></p></${Reveal}><p style=${{ marginTop: '6px' }}><bdi dir="ltr">Σ(0, 1, 2, 4, 5, 7), 3 variables</bdi></p><${Reveal} id="m4"><p><bdi dir="ltr">B' + A'C' + AC</bdi></p></${Reveal}>`)}
`),

        page(html`
          ${ex(t('3-27: a term with a missing letter', 'مثال ⁦3-27⁩: حد ناقصه حرف'), S("It starts with B'C'D'. A is missing, so that term fills <b>two</b> cells, 0 and 8. The answer: D' (both outer columns) + B'C (top and bottom rows).", `أوله ${L("B'C'D'")} وناقصه A، فبيملا <b>خليتين</b>: 0 و 8. والناتج: ${L("D'")} (العمودين اللي على الطرف) و ${L("B'C")} (أول صف مع آخر صف).`))}
          <${Hand}>${t('3-24, 3-26 and 3-27 are waiting on the next page.', 'الأمثلة ⁦3-24⁩ و ⁦3-26⁩ و ⁦3-27⁩ مستنياك في الصفحة الجاية.')}</${Hand}>`),

        fig('lo-groupit', 'Now you circle them', 'دلوقتي علّم إنت'),
        page(html`
          <${H1}>${t("X = don't care", "الـ X معناه إيه؟")}</${H1}>
          <${P} small=${true}>${X('Some input combinations are not allowed or never occur. Example: the <b>six invalid BCD codes</b>, 1010 to 1111. Their output does not matter, so put an <b>X</b> in the cell.', 'فيه مداخل ممنوعة أو مستحيل تيجي. زي <b>أكواد BCD الستة الغلط</b> من 1010 لـ 1111. خرجها مش فارق، فحط <b>X</b> في خليتها.')}</${P}>
          <${Box} kind="key">${S("An X is a joker (our analogy): it is a <b>1</b> when it makes a group larger, and a <b>0</b> when it does not help.", 'الـ X زي الجوكر (تشبيه من عندنا): بيبقى <b>1</b> لما يكبّر مجموعة، وبيبقى <b>0</b> لما مش هيفيد.')}</${Box}>
          <${UL} items=${[t('Every <b>1</b> must be covered.', 'كل <b>1</b> لازم يتغطى.'), t('An X need not be covered.', 'الـ X مش لازم يتغطى.'), t("Never make a group of Xs only.", 'ماتعملش مجموعة كلها X.')]} />
          ${ex(t('Book: BCD digit is 7, 8 or 9', 'الكتاب: رقم BCD هو 7 أو 8 أو 9'), html`<p><bdi dir="ltr">${t('without X', 'without X')}: AB'C' + A'BCD<br/>${t('with X', 'with X')}: <b>A + BCD</b></bdi></p>`)}`, t("Don't cares", "الـ don't care")),

        page(html`
          <${H2}>${t("The slide's don't care map", "خريطة السلايد بالـ X")}</${H2}>
          <${Walk} id="w5" side="CD" top="AB" one=${[0, 2, 3, 6, 7, 8, 9]} dc=${[5, 10, 11, 12, 13, 14, 15]} gs=${[[[8, 9, 10, 11, 12, 13, 14, 15], ['Two 1s and six Xs.', 'فيها 1 مرتين و X ست مرات.']], [[2, 3, 6, 7, 10, 11, 14, 15], ['Two full rows.', 'صفين كاملين.']], [[0, 2, 8, 10], ['The corners; one of them is an X.', 'الأركان، وواحد منهم X.']]]} end=${['The X in cell 5 is not used, so it counts as 0. The slide writes it as A + B\'D\' + C.', `الـ X اللي في خلية 5 متستخدمش، فاتحسب 0. والسلايد كاتبه ${L("A + B'D' + C")}.`]} />
          ${ex(t('Book Example 3-28, segment a', 'مثال الكتاب ⁦3-28⁩: الشرطة a'), S("The top bar of a 7-segment digit is on for every digit but 1 and 4: <b>a = A + C + BD + B'D'</b>. Solve it on the next page.", `الشرطة اللي فوق في شاشة الـ 7-segment بتنور مع كل الأرقام ما عدا 1 و 4: ${L("a = A + C + BD + B'D'")}. حلها في الصفحة الجاية.`))}`),

        fig('lo-dontcare', 'Play the joker', 'العب بالجوكر'),

        page(html`
          <${H2}>${t('Exam: segment G', 'امتحان: الـ segment G')}</${H2}>
          ${src('First term 2022/23')}
          <p className="hf-p small" dir="ltr">In a 7-segment display, each of the seven segments is activated for various digits. Each digit can be represented by a BCD code, for segment 'G' derive the following: <b>i.</b> a truth table using the variables abcd, <b>ii.</b> SOP expression using a Karnaugh map, <b>iii.</b> implement the obtained expression using logic gates.</p>
          ${S('<b>i.</b> G is the middle bar. Which digits light it? All but <b>0, 1 and 7</b>.', `<b>أولًا:</b> الـ G هي الشرطة اللي في النص. بتنور مع كل الأرقام ما عدا <b>0 و 1 و 7</b>.`)}
          <${Tab} one=${[2, 3, 4, 5, 6, 8, 9]} dc=${[10, 11, 12, 13, 14, 15]} h="abcd" y="G" />`),

        page(html`
          <${H2}>${t('Segment G: the map', 'خريطة الـ segment G')}</${H2}>
          <${Walk} id="w7" side="AB" top="CD" y="G" names=${['ab', 'cd']} ren=${{ A: 'a', B: 'b', C: 'c', D: 'd' }} max=${236} one=${[2, 3, 4, 5, 6, 8, 9]} dc=${[10, 11, 12, 13, 14, 15]} gs=${[[[8, 9, 10, 11, 12, 13, 14, 15]], [[4, 5, 12, 13], ['The only way to cover 5.', 'الطريقة الوحيدة لتغطية 5.']], [[2, 3, 10, 11], ['The only way to cover 3.', 'الطريقة الوحيدة لتغطية 3.']], [[2, 6, 10, 14], ['For the last 1, cell 6.', 'عشان آخر واحد، خلية 6.']]]} end=${["Cell 6 can also join 4, 12, 14: bd' in place of cd'. Both are right.", `الـ 6 ممكن تتجمع مع ${L('4, 12, 14')} فتبقى ${L("bd'")} بدل ${L("cd'")}. والاتنين صح.`]} />
          ${S("<b>iii.</b> Inverters for b, c, d; three 2-input ANDs (bc', b'c, cd'); one 4-input OR that also takes <b>a</b> directly.", `<b>ثالثًا:</b> 3 inverters لـ b و c و d، و 3 بوابات AND بدخلين: ${L("bc', b'c, cd'")}، و OR بأربع دخول بيدخلها <b>a</b> على طول.`)}`),

        page(html`
          <${H1}>${t('Minimum POS: circle the 0s', 'الـ minimum POS: علّم على الأصفار')}</${H1}>
          <${P} small=${true}>${X('Everything is the same, but you <b>group the 0s</b>, and each group gives a <b>sum term</b>.', 'كل حاجة زي ما هي، بس بنجمّع <b>الأصفار</b>، وكل مجموعة بتدي <b>sum term</b>.')}</${P}>
          <${Two} a=${[t('Group of 1s', 'مجموعة وحايد'), t("always 1: A<br/>always 0: A'<br/>join with AND", `دايمًا 1: ${L('A')}<br/>دايمًا 0: ${L("A'")}<br/>والربط AND`)]} b=${[t('Group of 0s', 'مجموعة أصفار'), t("always 0: A<br/>always 1: A'<br/>join with OR", `دايمًا 0: ${L('A')}<br/>دايمًا 1: ${L("A'")}<br/>والربط OR`)]} />
          ${S("So the sum term A + B' + C puts its 0 in cell 010.", `يعني القوس ${L("A + B' + C")} بيحط الـ 0 بتاعه في خلية 010.`)}
          ${ex(t('Book Example 3-30: 0s in 0, 1, 2, 3, 6', 'مثال ⁦3-30⁩: الأصفار في 0 و 1 و 2 و 3 و 6'), S("The row A = 0 gives A. Cells 2, 6 give B' + C. <b>POS = A(B' + C)</b>. The 1s give AC + AB', the same function.", `صف ${L('A = 0')} بيدي A. والخلايا ${L('2, 6')} بيدوا ${L("B' + C")}. الناتج ${L("A(B' + C)")}. ومن الوحايد ${L("AC + AB'")}، نفس الـ function.`))}
          ${ex(t('Book Example 3-31: 0s in 0, 2, 4, 8, 9, 12', 'مثال ⁦3-31⁩: الأصفار في 0 و 2 و 4 و 8 و 9 و 12'), html`${S("Column 00 gives C + D. Cells 0, 2 give A + B + D. Cells 8, 9 give A' + B + C.", `عمود 00 بيدي ${L('C + D')}. والخلايا ${L('0, 2')} بيدوا ${L('A + B + D')}. والخلايا ${L('8, 9')} بيدوا ${L("A' + B + C")}.`)}<p><bdi dir="ltr"><b>(C + D)(A + B + D)(A' + B + C)</b></bdi></p>`)}`, t('Minimum POS', 'الـ minimum POS')),

        page(html`
          <${H2}>${t('One map, two answers', 'خريطة واحدة وناتجين')}</${H2}>
          ${S('A cell that is not 0 is 1. So one map gives <b>both</b> minimum forms, and you build the one with fewer gates. Book Example 3-32:', 'أي خلية مش 0 تبقى 1. فالخريطة الواحدة بتدي <b>الشكلين</b>، وتنفذ اللي بوابته أقل. مثال الكتاب ⁦3-32⁩:')}
          <${Walk} id="w10" side="AB" top="CD" zero=${true} y="POS" max=${236} one=${[0, 5, 6, 7, 8, 10, 11, 13, 14, 15]} gs=${[[[2, 3]], [[4, 12]], [[1, 9]]]} end=${["The 1s of the same map: SOP = AC + BC + BD + B'C'D'.", `ومن وحايد نفس الخريطة: ${L("SOP = AC + BC + BD + B'C'D'")}.`]} />
          ${S('Here POS needs 3 ORs and 1 AND; SOP needs 4 ANDs and 1 OR. (The bars under figure (a) of the book are misplaced; its map labels are right ‡.)', 'هنا الـ POS محتاج 3 OR و AND واحدة، والـ SOP محتاج 4 AND و OR واحدة. (الشرط اللي تحت الرسمة (a) في الكتاب مكانها غلط، بس الأرقام على الخريطة صح ‡.)')}`),

        fig('lo-zeros', 'Group the zeros', 'جمّع الأصفار'),

        page(html`
          <${H1}>${t('Draw the circuit', 'ارسم الدايرة')}</${H1}>
          ${S('A logic function can be represented by <b>(1)</b> a Boolean expression, <b>(2)</b> a truth table, <b>(3)</b> a logic diagram.', 'الـ logic function بتتمثل بـ <b>(1)</b> معادلة Boolean، أو <b>(2)</b> truth table، أو <b>(3)</b> logic diagram.')}
          <${UL} items=${A ? ['المداخل على الشمال (أو فوق)، والمخارج على اليمين (أو تحت).', 'البوابات ماشية من الشمال لليمين.', 'الأسلاك المستقيمة أحسن.', 'السلك اللي شكله T <b>دايمًا متوصل</b>.', 'تقاطع <b>بنقطة</b> = متوصل.', 'تقاطع <b>من غير نقطة</b> = مش متوصل.'] : ['Inputs on the left (or top), outputs on the right (or bottom).', 'Gates flow from left to right.', 'Straight wires are best.', 'Wires <b>always connect</b> at a T junction.', 'Crossing <b>with a dot</b> = connected.', 'Crossing <b>without a dot</b> = no connection.']} />
          <${Lok} draw=${K => html`<${K.Svg} w=${300} h=${74} max=${300} label="T junction, crossing with a dot, crossing without a dot"><${K.Wire} pts=${[[20, 14], [80, 14]]} /><${K.Wire} pts=${[[50, 14], [50, 44]]} /><${K.Wire} pts=${[[120, 28], [180, 28]]} /><${K.Wire} pts=${[[150, 8], [150, 48]]} dots=${[[150, 28]]} /><${K.Wire} pts=${[[220, 28], [280, 28]]} /><${K.Wire} pts=${[[250, 8], [250, 48]]} /><text x="50" y="67" textAnchor="middle" className="lok-sm">joined</text><text x="150" y="67" textAnchor="middle" className="lok-sm">joined</text><text x="250" y="67" textAnchor="middle" className="lok-sm">not joined</text></${K.Svg}>`} />`, t('From function to circuit', 'من المعادلة للدايرة')),

        page(html`
          <${H2}>${t('Two-level logic', 'الـ two-level logic')}</${H2}>
          <${P} small=${true}>${X('<b>ANDs followed by ORs.</b> The slide: Y = A\'B\'C\' + AB\'C\' + AB\'C.', `<b>مستوى AND وبعده OR.</b> السلايد: ${L("Y = A'B'C' + AB'C' + AB'C")}.`)}</${P}>
          <${Two2} terms=${[["A'", "B'", "C'"], ['A', "B'", "C'"], ['A', "B'", 'C']]} />
          ${S("Three inverters make A', B', C'. Three 3-input ANDs make the minterms. One 3-input OR gives Y.", `3 inverters، وبعدهم 3 AND و OR (كل واحدة 3 دخول).`)}
          <${Box} kind="watch">${S("To save space our drawings write A' beside the pin. <b>In the exam draw the inverter</b> from A, once.", `في الامتحان <b>ارسم الـ inverter</b> بنفسك.`)}</${Box}>
          <${Box} kind="brain">${S('Can a K-map shorten it?', 'الـ K-map تقدر تصغرها؟')}<${Reveal} id="tl">${S("Yes: Σ(0, 4, 5) = B'C' + AB'.", `أيوه: ${L("Σ(0, 4, 5) = B'C' + AB'")}.`)}</${Reveal}></${Box}>`),

        page(html`
          <${H1}>${t('The voting machine', 'ماكينة التصويت')}</${H1}>
          ${src('Second term 2024/25')}
          <p className="hf-p small" dir="ltr">A majority circuit is a combinational circuit whose output is equal to 1 if the input variables have more 1's than 0's. The output is 0 otherwise. Design a 3-input majority circuit by finding the circuit's <b>truth table, Boolean equation, K-map optimization, and a logic diagram</b>.</p>
          ${S('It is also in the slides and in Examples sheet 1. <b>Step 1</b>, truth table:', 'وهي كمان في السلايدات وفي شيت الأمثلة 1. <b>الخطوة 1</b>، الجدول:')}
          <${Tab} n=${3} one=${[3, 5, 6, 7]} h="ABC" />
          ${S("<b>Step 2</b>, equation from the rows with 1:", '<b>الخطوة 2</b>، المعادلة من صفوف الـ 1:')}
          <p className="hf-logic5-big hf-in" style=${{ fontSize: '14px' }}>Y = A'BC + AB'C + ABC' + ABC</p>
          ${S('Built directly: 3 inverters + 4 ANDs + 1 OR = <b>8 gates</b>.', 'لو اتنفذت كده: 3 inverters و 4 AND و OR واحدة، يعني <b>8 بوابات</b>.')}`, t('The voting machine', 'ماكينة التصويت')),

        page(html`
          <${H2}>${t('Step 3: minimize', 'الخطوة 3: التبسيط')}</${H2}>
          <${Walk} id="v1" side="A" top="BC" one=${[3, 5, 6, 7]} max=${230} gs=${[[[3, 7]], [[5, 7]], [[6, 7]]]} end=${['The 1 in cell 7 was used three times. Allowed.', 'الـ 1 اللي في خلية 7 اتستخدم 3 مرات. ومسموح.']} />`),

        page(html`
          <${H2}>${t('The algebra, then step 4: the circuit', 'بالجبر، وبعدين الخطوة 4: الدايرة')}</${H2}>
          ${ex(t('The same with algebra', 'نفس الكلام بالجبر'), html`<${Der} s=${[["A'BC + AB'C + ABC' + ABC", ''], ["BC(A+A') + AC(B+B') + AB(C+C')", t('ABC x3', 'ABC 3 مرات')], ['BC + AC + AB', r(6)]]} />${S('Rule 5 lets you write ABC as many times as you need.', 'قاعدة 5 بتسمح تكتب ABC زي ما تحب.')}`)}
          <${Two2} terms=${[['B', 'C'], ['A', 'C'], ['A', 'B']]} />
          ${S('Three 2-input ANDs and one 3-input OR: <b>4 gates in place of 8</b>, and no inverter.', 'تلات بوابات AND بدخلين و OR بتلات دخول: <b>4 بوابات بدل 8</b>، ومن غير inverter.')}
          <${Box} kind="watch">${S('The slide calls BC, AC and AB "minterm". They are <b>product terms</b>: a minterm holds all the variables ‡.', 'السلايد كاتب على BC و AC و AB كلمة "minterm". الأدق <b>product terms</b>، لأن الـ minterm فيه كل المتغيرات ‡.')}</${Box}>`),

        fig('lo-vote', 'Vote, before and after the map', 'صوّت، قبل وبعد الخريطة'),

        page(html`
          <${H1}>${t('The prime detector', 'كاشف الأعداد الأولية')}</${H1}>
          ${src('First term 2023/24, slides, Examples sheet 3')}
          <p className="hf-p small" dir="ltr">Design a combinational circuit with a 4 input variables (A,B,C,D) outputs 1 whenever A B C D is a prime number. (Using K-map).</p>
          <${Box} kind="brain">${S('Write the primes from 0 to 15 before you look.', 'اكتب الأعداد الأولية من 0 لـ 15 قبل ما تبص.')}<${Reveal} id="pr">${S('2, 3, 5, 7, 11, 13. Not 1. Not 9 (3 x 3). Not 15 (3 x 5).', `هما ${L('2, 3, 5, 7, 11, 13')}. الـ 1 لأ، والـ 9 لأ (3 في 3)، والـ 15 لأ (3 في 5).`)}</${Reveal}></${Box}>
`, t('Exam designs', 'تصميمات الامتحانات')),

        page(html`
          ${S('<b>Step 1</b>, truth table:', '<b>الخطوة 1</b>، الجدول:')}
          <${Tab} one=${[2, 3, 5, 7, 11, 13]} />`),

        page(html`
          <${H2}>${t('Primes: the map', 'خريطة الأعداد الأولية')}</${H2}>
          <${Walk} id="p1" side="AB" top="CD" one=${[2, 3, 5, 7, 11, 13]} gs=${[[[2, 3], ['The only way to cover 2.', 'الطريقة الوحيدة لتغطية 2.']], [[3, 11], ['The only way to cover 11 (wrap-around).', 'الطريقة الوحيدة لتغطية 11 (بالـ wrap-around).']], [[5, 13], ['The only way to cover 13.', 'الطريقة الوحيدة لتغطية 13.']], [[5, 7], ['7 is left; join it with 5.', 'فاضل 7، حطها مع 5.']]]} end=${["7 can also join 3: A'CD in place of A'BD. Both are minimum and both are right.", `الـ 7 ممكن تروح مع 3 فتبقى ${L("A'CD")} بدل ${L("A'BD")}. الاتنين minimum والاتنين صح.`]} />
          <${Box} kind="watch">${S('There is no group of four here. Do not force one: 3, 7 and 2, 6? Cell 6 is 0.', 'مفيش هنا مجموعة أربعة. متخترعش واحدة: الـ 3 و 7 مع 2 و 6؟ خلية 6 بصفر.')}</${Box}>`),

        page(html`
          <${H2}>${t('Primes: the circuit', 'دايرة الأعداد الأولية')}</${H2}>
          <${Two2} terms=${[["A'", "B'", 'C'], ["A'", 'B', 'D'], ["B'", 'C', 'D'], ['B', "C'", 'D']]} />
          ${S("Three inverters (A', B', C'), four 3-input ANDs and one 4-input OR. D is never barred, so it needs no inverter.", `تلاتة inverters ${L("(A', B', C')")} و 4 بوابات AND بتلات دخول و OR بأربع دخول. الـ D مفيش عليها شرطة، فمش محتاجة inverter.`)}
          <${Hand}>${t("Test one row: 11 = 1011. B'CD = 1. ✓", 'جرب صف: 11 هي 1011، والحد التالت بـ 1 ✓')}</${Hand}>`),

        page(html`
          <${H2}>${t('Half or more of four', 'النص أو أكتر من أربعة')}</${H2}>
          ${src('First term 2023/24 and 2022/23 (Examples sheet 2)')}
          <p className="hf-p small" dir="ltr">Design a combinational circuit that accepts four inputs A, B, C and D. The circuit is to obtain 1 when half or more of the inputs are 1's otherwise it gives an output "zero".</p>
          ${S('Half of four is two. So <b>two, three or four</b> 1s: eleven rows.', 'نص الأربعة اتنين. يعني <b>اتنين أو تلاتة أو أربعة</b> وحايد: 11 صف.')}
          <${Tab} one=${[3, 5, 6, 7, 9, 10, 11, 12, 13, 14, 15]} />`),

        page(html`
          <${H2}>${t('Half or more: six groups', 'النص أو أكتر: ست مجموعات')}</${H2}>
          <${Walk} id="h1" side="AB" top="CD" one=${[3, 5, 6, 7, 9, 10, 11, 12, 13, 14, 15]} max=${240} gs=${[[[12, 13, 14, 15], ['The row 11.', 'صف 11.']], [[10, 11, 14, 15]], [[9, 11, 13, 15]], [[6, 7, 14, 15]], [[5, 7, 13, 15]], [[3, 7, 11, 15], ['The column 11.', 'عمود 11.']]]} end=${['One term for each pair of inputs. Pairs of four letters: six.', 'حد لكل زوج من المداخل. أزواج أربع حروف: ستة.']} />
          ${S('<b>Circuit:</b> six 2-input ANDs and one 6-input OR. No inverters.', '<b>الدايرة:</b> 6 بوابات AND بدخلين و OR بست دخول. ومفيش inverters.')}
          <${Hand}>${t('Two inputs on is already enough!', 'كفاية اتنين شغالين!')}</${Hand}>`),

        page(html`
          <${H2}>${t('Majority of four', 'أغلبية أربعة (2 و 2 تعادل)')}</${H2}>
          ${src('Summer 2022/23')}
          <p className="hf-p small" dir="ltr">A majority circuit is a combinational circuit that accepts four inputs A, B, C and D. The circuit is to obtain 1 when a majority of the inputs are 1's otherwise it gives an output "zero".</p>
          ${S('Two and two is a <b>tie, not a majority</b>. Only three or four 1s: rows 7, 11, 13, 14, 15.', `المطلوب 3 أو 4 وحايد: ${L('7, 11, 13, 14, 15')}.`)}
          <${Walk} id="j1" side="AB" top="CD" max=${198} one=${[7, 11, 13, 14, 15]} gs=${[[[14, 15]], [[13, 15]], [[11, 15]], [[7, 15]]]} end=${['Four triples. Circuit: four 3-input ANDs and one 4-input OR.', 'أربع ثلاثيات. الدايرة: 4 بوابات AND بتلات دخول و OR بأربع دخول.']} />`),

        page(html`
          <${H2}>${t('Value less than 3', 'القيمة أقل من 3')}</${H2}>
          ${src('Second term 2022/23')}
          <p className="hf-p small" dir="ltr">Design a combinational circuit with three inputs A, B and C and one output. The output is 1 when the binary value of the inputs is less than 3. The output is 0 otherwise. (Using K-map).</p>
          ${S('Less than 3: <b>0, 1, 2</b>. The table has 1 in the first three rows only.', 'أقل من 3 يعني <b>0 و 1 و 2</b>. الجدول فيه 1 في أول تلات صفوف بس.')}
          <${Walk} id="l3" side="A" top="BC" y="F" max=${230} one=${[0, 1, 2]} gs=${[[[0, 1]], [[0, 2], ['Columns 00 and 10 touch by wrap-around.', 'عمود 00 جار عمود 10 بالـ wrap-around.']]]} end=${["The same as A'(BC)'.", `وهي نفسها ${L("A'(BC)'")}.`]} />
`),

        page(html`
          <${H2}>${t('Less than 3: the circuit', 'أقل من 3: الدايرة')}</${H2}>
          ${S("F = A'B' + A'C': two ANDs and one OR.", `بوابتين AND وواحدة OR: ${L("F = A'B' + A'C'")}.`)}
          <${Two2} terms=${[["A'", "B'"], ["A'", "C'"]]} y="F" />`),

        page(html`
          <${H2}>${t('Compare two numbers: X ≥ Y', 'مقارنة رقمين: X أكبر أو يساوي Y')}</${H2}>
          ${src('Second term 2023/24')}
          <p className="hf-p small" dir="ltr">A combinational circuit that is able to compare two numbers. Every number is 2 bits. Thus, the inputs are X1 X0 representing the first number and Y1 Y0 representing the second number. A circuit produces 1 when number X is greater than or equal to number Y.</p>
          ${S('Read each row as two numbers: 10 01 means X = 2, Y = 1, so F = 1. Number the inputs X1 X0 Y1 Y0:', `اقرا كل صف على إنه رقمين: ${L('10 01')} يعني X بـ 2 و Y بـ 1، فالخرج 1. والترتيب ${L('X1 X0 Y1 Y0')}:`)}
          <${Tab} one=${[0, 4, 5, 8, 9, 10, 12, 13, 14, 15]} h="X Y" y="F" />`),

        page(html`
          <${H2}>${t('X ≥ Y: the map', 'خريطة المقارنة')}</${H2}>
          <${Walk} id="xy" side="AB" top="CD" names=${['X', 'Y']} ren=${{ A: 'X1', B: 'X0', C: 'Y1', D: 'Y0' }} y="F" max=${240} one=${[0, 4, 5, 8, 9, 10, 12, 13, 14, 15]} gs=${[[[0, 4, 8, 12], ['Y = 0: every X is enough.', 'لما Y بصفر أي X ينفع.']], [[12, 13, 14, 15], ['X = 3: it beats everybody.', 'لما X بـ 3 بيغلب الكل.']], [[8, 9, 12, 13], ['The big bit of X wins.', 'الـ bit الكبيرة بتاعة X بتكسب.']], [[4, 5, 12, 13]], [[8, 10, 12, 14], ['Wrap-around, for cell 10.', 'بالـ wrap-around، عشان خلية 10.']]]} end=${['Check: X = 10, Y = 11 gives 0. X = 10, Y = 10 gives 1.', `راجع: ${L('X = 10, Y = 11')} بيدي 0. و ${L('X = 10, Y = 10')} بيدي 1.`]} />
          ${S('Rows are X1X0 and columns are Y1Y0. Notice the 1s on the diagonal: X = Y.', `الصفوف ${L('X1X0')} والأعمدة ${L('Y1Y0')}. ولاحظ الوحايد اللي على القطر: دي لما X يساوي Y.`)}`),

        page(html`
          <${H2}>${t('X ≥ Y: the circuit', 'دايرة المقارنة')}</${H2}>
          <${Two2} terms=${[["Y1'", "Y0'"], ['X1', 'X0'], ['X1', "Y1'"], ['X0', "Y1'"], ['X1', "Y0'"]]} y="F" />
          ${S("Two inverters (Y1', Y0'), five 2-input ANDs, one 5-input OR.", `اتنين inverters ${L("(Y1', Y0')")} و 5 بوابات AND بدخلين و OR بخمس دخول.`)}
          <${Box} kind="key">${S('<b>The marks are in the steps:</b><br/>1. Underline the condition. 2. Full truth table. 3. K-map with Gray labels. 4. One term for each circle. 5. The equation. 6. The circuit, with names on every wire.', '<b>الدرجات على الخطوات:</b><br/>1. حط خط تحت الشرط. 2. الجدول كامل. 3. الخريطة بترقيم Gray. 4. حد لكل دايرة. 5. المعادلة. 6. الدايرة والأسماء مكتوبة على الأسلاك.')}</${Box}>`),

        fig('lo-exammaps', 'Solve the exam maps alone', 'حل خرائط الامتحانات لوحدك'),

        page(html`
          <${H1}>${t('VHDL in one page', 'الـ VHDL في صفحة')}</${H1}>
          <${Def}>${X('<b>VHDL</b> is a hardware description language. A program has an <b>entity</b> (the inputs and outputs; each one is a <b>port</b>) and an <b>architecture</b> (the logic).', 'الـ <b>VHDL</b> لغة لوصف الـ hardware. البرنامج فيه <b>entity</b> (المداخل والمخارج، وكل واحد اسمه <b>port</b>) و <b>architecture</b> (الـ logic نفسه).')}</${Def}>
          <${K.Code} lines=${['entity ReducedLogic is', '\u00a0\u00a0port (B, C, D: in bit;', '\u00a0\u00a0\u00a0\u00a0\u00a0\u00a0\u00a0\u00a0X: out bit);', 'end entity ReducedLogic;', 'architecture Expression2', '\u00a0\u00a0\u00a0\u00a0\u00a0\u00a0\u00a0of ReducedLogic is', 'begin', '\u00a0\u00a0X <= (B and not C and not D)', '\u00a0\u00a0\u00a0\u00a0\u00a0\u00a0\u00a0or (B and C);', 'end architecture Expression2;']} />
          ${S('Simplify <b>first</b>: the code gets shorter and easier to follow. (An exercise of the book says "hardware <i>definition</i> language".)', 'بسّط <b>الأول</b>: الكود بيبقى أقصر وأوضح. (وفيه تمرين في الكتاب كاتبها hardware <i>definition</i> language.)')}`, t('VHDL and the book', 'الـ VHDL وتمارين الكتاب')),

        exam(['q7', /^In VHDL, a port is/], ['q18', /circuit with an output X = A'B \+ ABC/]),

        page(html`
          <${H2}>${t('Where that code came from', 'الكود ده جه منين')}</${H2}>
          ${ex(t('Book Example 3-33', 'مثال الكتاب ⁦3-33⁩'), html`<${Der} s=${[["(AC + (BC')' + D)' + (BC)''", ''], ["(AC)'(BC')D' + BC", dm], ["(A' + C')BC'D' + BC", dm], ["A'BC'D' + BC'D' + BC", dist], ["BC'D' + BC", r(10)]]} />
            ${S("The book stops here. One more step ‡: B(C'D' + C) = <b>BD' + BC</b> (rule 11).", `الكتاب وقف هنا. وفيه خطوة كمان ‡: ${L("B(C'D' + C) = BD' + BC")} (قاعدة 11).`)}`, true)}
          ${ex(t('Book Example 3-34', 'مثال الكتاب ⁦3-34⁩'), S("Twelve 4-letter terms fill every cell except the column CD = 11. So X = C' + D'.", `اتناشر حد مالين كل الخلايا ما عدا عمود ${L('CD = 11')}. يبقى ${L("X = C' + D'")}.`))}
          <${TB} head=${false} cols="1fr 1.7fr" rows=${[[t('Highest level', 'أعلى مستوى'), t('truth table or state diagram', 'الـ truth table أو state diagram')], [t('Middle', 'الوسط'), 'Boolean expression'], [t('Lowest', 'الأقل'), t('logic diagram (schematic)', 'الـ logic diagram (رسم الدايرة)')]]} />
          ${S('These are the three <b>levels of abstraction</b> of a logic function.', 'دول <b>مستويات الـ abstraction</b> التلاتة للـ function.')}`),

        page(html`
          <${H2}>${t('K-map drill (problems 40 to 54)', 'تمرين K-map (مسائل 40 لـ 54)')}</${H2}>
          <${Write} id="km1" ask=${['Draw the map on paper, then type the minimum SOP:', 'ارسم الخريطة على ورق، واكتب أقصر SOP:']} items=${[{ q: "A'B'C' + A'B'C + AB'C", a: "A'B' + B'C" }, { q: "A'B'C' + AB'C' + A'BC' + ABC'", a: "C'" }, { q: "DEF' + D'EF' + D'E'F'", a: "EF' + D'F'" }, { q: "AB + AB'C + ABC", a: 'AB + AC' }, { q: "AB' + AB'C'D + CD + BC'D + ABCD", a: "AB' + BD + CD" }, { q: "A'B'C'D' + A'B'C'D + ABCD + ABCD'", a: "A'B'C' + ABC" }, { q: "A'B' + AB' + C'D' + CD'", a: "B' + D'" }, { q: "A'B(C'D' + C'D) + AB(C'D' + C'D) + AB'C'D", a: "BC' + AC'D" }, { q: "AB'C'D + ACD' + BC'D + A'BCD'", a: "AC'D + ACD' + BC'D + BCD'" }, { q: "AB'C + A'B'C + AB'C' + A'BC", a: "AB' + A'C", w: ['Problem 54, before its VHDL.', 'دي مسألة 54 قبل الـ VHDL.'] }]} />
          ${S("Quick ones: AC(B' + C) = AC; A'(BC + BC') + A(BC + BC') = B; (A'B' + AB')(CD + CD') = B'C.", `السريعين: ${L("AC(B' + C) = AC")}، و ${L("A'(BC + BC') + A(BC + BC') = B")}، و ${L("(A'B' + AB')(CD + CD') = B'C")}.`)}
          ${S("Already minimum: A + BC, A + BC' + CD, and A'B'C' + AB'C + A'BC + ABC' (all its 1s are diagonal).", `أصلًا أقصر شكل: ${L('A + BC')} و ${L("A + BC' + CD")} و ${L("A'B'C' + AB'C + A'BC + ABC'")} (وحايدها كلها بالورب).`)}`),

        page(html`
          <${H2}>${t('Two tables of the book (45 to 47)', 'جدولين من الكتاب (45 لـ 47)')}</${H2}>
          <${P} small=${true}>${X("<b>First:</b> Σ(0, 1, 3, 4, 5, 7) = <b>B' + C</b>. It is one bracket, so it is also the minimum POS.", `<b>الأول:</b> ${L("Σ(0, 1, 3, 4, 5, 7) = B' + C")}. وده قوس واحد، يبقى هو كمان الـ minimum POS.`)}</${P}>
          <${P} small=${true}>${X('<b>Second:</b> Σ(1, 2, 6, 7, 8, 10, 12, 13, 15). It needs five terms:', `<b>التاني:</b> ${L('Σ(1, 2, 6, 7, 8, 10, 12, 13, 15)')} محتاج خمس حدود:`)}</${P}>
          <p className="hf-logic5-big hf-in" style=${{ fontSize: '13.6px' }}>A'B'C'D + A'BC + B'CD' + AC'D' + ABD</p>
          ${S('Now the last six codes never occur:', 'ودلوقتي لو آخر ست أكواد مبتجيش:')}
          <p className="hf-logic5-big hf-in" style=${{ fontSize: '14px' }}>A'B'C'D + AD' + BC + CD'</p>
          ${ex(t('Read it', 'اقراها'), S("Cell 1 is alone: no 1 and no X beside it. Cells 8, 10, 12, 14 give AD'. Cells 6, 7, 14, 15 give BC. Cells 2, 6, 10, 14 give CD'.", `خلية 1 لوحدها: مفيش جنبها لا 1 ولا X. والخلايا ${L('8, 10, 12, 14')} بيدوا ${L("AD'")}. والخلايا ${L('6, 7, 14, 15')} بيدوا BC. والخلايا ${L('2, 6, 10, 14')} بيدوا ${L("CD'")}.`))}
          <${Hand}>${t('Five long terms became four shorter ones.', 'الخمس حدود بقوا أربعة وأقصر.')}</${Hand}>`),

        page(html`
          <${H2}>${t('POS and conversions (48 to 52)', 'الـ POS والتحويل (48 لـ 52)')}</${H2}>
          <${TB} cols="1.5fr 1fr" rows=${[[t('Problem 48', 'مسألة 48'), t('Minimum POS', 'أقصر POS')], ["(A+B+C)(A'+B'+C')(A+B'+C)", "(A+C)(A'+B'+C')"], ["(X+Y')(X'+Z)(X+Y'+Z')(X'+Y'+Z)", "(X+Y')(X'+Z)"], ["A(B+C')(A'+C)(A+B'+C)(A'+B+C')", 'ABC']]} />
          ${ex(t('Problem 49', 'مسألة 49'), html`${S('(a) Its three 0s are 5, 10, 15: no two are adjacent, so it is already minimum. (b)', `(a): الأصفار ${L('5, 10, 15')} مش جيران، فهو أقصر شكل. (b):`)}<p style=${{ fontSize: '13px' }}><bdi dir="ltr">(X+Y')(W+Z')(X'+Y'+Z')(W+X+Y+Z)<br/>= <b>(W+X)(W+Z')(X+Y')(Y'+Z')</b></bdi></p>`)}
          ${ex(t('Problem 51: the second table as POS', 'مسألة 51: الجدول التاني POS'), html`<p style=${{ fontSize: '13px' }}><bdi dir="ltr">(A+B'+C)(A+C+D)(A'+B+D')<br/>(B+C'+D')(A'+B'+C'+D)</bdi></p>`)}
          ${ex(t('Problem 52: POS to SOP', 'مسألة 52: من POS لـ SOP'), html`<p style=${{ fontSize: '13px' }}><bdi dir="ltr">(A+B')(A+C')(A'+B'+C) = <b>B'C' + AC</b><br/>(A'+B)(A'+B'+C')(B+C'+D)(A+B'+C+D')<br/>= <b>A'B'D + A'BC + A'C'D' + ABC'</b></bdi></p>`)}`),


        practice('own', /F\(A, B, C\) = Σ\(0, 2, 5\)/, /maxterm of the row A = 1/, /minimum SOP for this map/, /Σ\(1, 3, 4, 5, 7\)/, /pair of cells is adjacent/, /statement about grouping 1s/, /How many gates does the direct/, /A BCD digit ABCD enters/, /Two wires cross/),

        page(html`
          <${Dumb} qa=${A ? [['ينفع أعمل دايرة على 3 خلايا؟', 'لأ. اعمل اتنين متداخلين، كل واحدة خليتين.'], ['إجابتي غير إجابة زميلي ونفس الطول. مين الصح؟', 'ممكن الاتنين. في الأعداد الأولية وفي الـ segment G فيه إجابتين minimum.'], ['لازم أرسم الـ inverters؟', 'أيوه، واحد لكل حرف عليه شرطة، وتاخد منه لكل البوابات.'], ['أجمع الأصفار ولا الوحايد؟', 'لو طلب SOP: الوحايد. لو طلب POS: الأصفار. لو مطلبش: SOP هو المعتاد، أو خد الأقل بوابات.'], ['خلية 1 لوحدها خالص؟', 'دايرة عليها لوحدها، والحد بكل الحروف.'], ['مين Quine-McCluskey اللي في سؤال 17 في الـ Choose؟', 'طريقة بتعمل شغل الـ K-map <b>بالجداول</b>، وبتنفع لـ 5 متغيرات أو أكتر ‡. مفيش محاضرة شرحتها ولا الكتاب.']] : [['Can I circle 3 cells?', 'No. Draw two overlapping circles of 2 cells.'], ['My answer differs from my friend\'s, same length. Who is right?', 'Maybe both. The primes and segment G each have two minimum answers.'], ['Must I draw the inverters?', 'Yes. One for each barred letter, and share its output between the gates.'], ['Do I group the 0s or the 1s?', 'SOP asked: the 1s. POS asked: the 0s. Nothing said: SOP is the usual, or take the one with fewer gates.'], ['And a 1 that is all alone?', 'Circle it alone. Its term keeps all the letters.'], ['Who is Quine-McCluskey, in question 17 of the book\'s "Choose"?', 'A method that does the job of the K-map with <b>tables</b>, also for 5 or more variables ‡. No lecture and no section of the book explains it.']]} />`, t('Dumb questions and bullet points', 'أسئلة والخلاصة')),

        page(html`
          <${Bullets} items=${A ? ['الـ SOP: بوابات AND وبعدهم OR. والـ POS: بوابات OR وبعدهم AND.', 'الـ standard يعني كل حد فيه كل الحروف.', 'الـ minterm بـ 1 في صف واحد. والـ maxterm بـ 0 في صف واحد، ومكتوب بالمقلوب.', 'السيجما: صفوف الـ 1. والباي: صفوف الـ 0.', `عدد الخلايا: 8 لتلات متغيرات و 16 لأربعة.`, `الترقيم Gray: ${L('00, 01, 11, 10')}`, `حجم المجموعة ${L('1, 2, 4, 8, 16')} وأكبر ما يمكن، وبتلف من الحواف.`, 'الثابت يفضل، واللي بيتغير يخرج.', 'الـ X بتساعد بس، مش لازم تتغطى.', 'للـ POS جمّع الأصفار، والثابت على 0 من غير شرطة.', 'الأغلبية من 3: بوابات AB و AC و BC وبعدهم OR.', 'خطوات الامتحان: جدول، خريطة، معادلة، دايرة.'] : ['SOP: ANDs then one OR. POS: ORs then one AND.', 'Standard: every term holds every letter.', 'A minterm is 1 in one row. A maxterm is 0 in one row, written upside down.', 'Σ lists the rows with 1, Π the rows with 0.', '3 variables: 8 cells. 4 variables: 16.', 'Gray order: 00, 01, 11, 10.', 'Groups of 1, 2, 4, 8, 16, as large as possible, wrapping round the edges.', 'What stays is kept, what changes is dropped.', 'X helps, but need not be covered.', 'POS: group the 0s; always 0 means no bar.', 'Majority of 3: AB + AC + BC.', 'Exam steps: table, map, equation, circuit.']} />`),

        page(html`
          <div className="hf-end">
            <${H1}>${t('You can now design a circuit from a sentence', 'بقيت تصمم دايرة من جملة')}</${H1}>
            <${P}>${t('Next: ready-made circuits built exactly this way.', 'اللي جاي: دواير جاهزة معمولة بنفس الطريقة.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [5], t: Date.now() } }}>${t('Take the Lecture 5 quiz', 'حل كويز المحاضرة 5')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 5, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 5, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
