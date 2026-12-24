// Head First chapter for Analysis of Algorithms Lecture 8 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Graph words, adjacency matrix, Dijkstra (the reader fills the tables of the slides, Sheet 4 and two finals), MST by shortest edge and by Prim, BFS with its queue and tree.
// Every graph, table and answer comes from the kit in figs-8.js (window.ALG8), which computes it from the edges.
(function () {
  const H = window.HF; H.chapters.algo = H.chapters.algo || {};
  const { html, T, useState, useEffect } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-algo8')) {
    const s = document.createElement('style'); s.id = 'hf-css-algo8';
    s.textContent = `
.hfb .hf-algo8-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:7px; overflow:hidden; }
.hfb .hf-algo8-tb > span{ padding:4px 7px; font:500 13.5px/1.3 var(--body); border-top:1px solid var(--hf-grey2); color:var(--ink); overflow-wrap:break-word; }
.hfb .hf-algo8-tb.hf-algo8-sm > span{ padding:2px 6px; font-size:13px; }
.hfb .hf-algo8-tb > span.hf-algo8-h{ font-weight:800; background:var(--hf-line); color:var(--paper); border-top:0; } .hfb .hf-algo8-tb > span.hf-algo8-k{ font-weight:700; background:var(--hf-grey); }
.hf-ar .hf-algo8-tb:not([dir="ltr"]) > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-algo8-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-algo8-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); min-width:0; } .hfb .hf-algo8-two > div:first-child{ border-color:var(--hf-k); }
.hfb .hf-algo8-two b.hf-algo8-tt{ display:block; font:800 15px/1.2 var(--body); margin-bottom:3px; color:var(--ink); } .hfb .hf-algo8-two p{ margin:0; font-size:13.5px; line-height:1.32; color:var(--ink); } .hf-ar .hf-algo8-two p{ line-height:1.52; }
.hfb .hf-algo8-u{ margin:0; direction:ltr; text-align:left; font:700 14px/1.5 var(--mono); color:var(--ink); padding:6px 10px; background:var(--hf-grey); border-left:3px solid var(--hf-k); } .hfb .hf-algo8-u b{ color:var(--hf-k); }
.hfb .hf-algo8-en{ margin:0 0 5px; font-size:14px; line-height:1.36; color:var(--ink); direction:ltr; text-align:left; }
.hfb .hf-algo8-dr{ direction:ltr; --alv8-bg:var(--paper); --fig-k:var(--hf-k); --fig-s:var(--s-algo); } .hfb .hf-algo8-dr .alv8-svg{ width:300px; max-width:100%; }
.hfb .hf-algo8-dr .alv8-t{ margin:0; font-size:13px; } .hfb .hf-algo8-dr .alv8-t th, .hfb .hf-algo8-dr .alv8-t td{ height:21px; }
.hfb .hf-algo8-game{ border:2px solid var(--hf-line); border-radius:8px; padding:6px; display:grid; gap:6px; background:var(--paper); }
.hfb .hf-algo8-say{ margin:0; font-size:13.5px; line-height:1.34; color:var(--ink); min-height:37px; } .hf-ar .hf-algo8-say{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; min-height:41px; direction:rtl; text-align:right; }
.hfb .hf-algo8-ch{ display:grid; gap:5px; direction:ltr; } .hfb .hf-algo8-ch button{ min-width:0; font:700 13.5px/1.1 var(--body); min-height:34px; padding:3px 4px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-algo8-ch button.hf-algo8-ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); } .hfb .hf-algo8-ch button.hf-algo8-no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); } .hfb .hf-algo8-ch button.hf-algo8-on{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-algo8-dr td input{ box-sizing:border-box; width:100%; height:20px; margin:0; padding:0; border:1.5px solid var(--hf-hand); border-radius:3px; background:var(--paper); color:var(--ink); font:700 14px/1 var(--mono); text-align:center; }
.hfb .hf-algo8-dr td input.hf-algo8-no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 14%, var(--paper)); } .hfb .hf-algo8-dr td input.hf-algo8-ok{ border-color:var(--ok); }
.hfb .hf-algo8-qr{ display:flex; gap:4px; align-items:center; direction:ltr; min-height:28px; font:700 13px/1 var(--body); color:var(--ink); } .hfb .hf-algo8-qr > b{ width:58px; }
.hfb .hf-algo8-qr i{ font:800 14px/25px var(--mono); width:26px; text-align:center; border:1.5px solid var(--hf-line); border-radius:5px; } .hfb .hf-algo8-qr i.hf-algo8-v{ border-color:transparent; width:18px; }
`;
    document.head.appendChild(s);
  }

  // the graph kit comes with the lecture's visuals (figs-8.js): wait for it, and ask for it when no visual has been opened yet
  function Kit({ draw }) { const kit = H.K.useKit(), [, tick] = useState(0);
    useEffect(() => { if (window.ALG8) return; const id = setInterval(() => { if (window.ALG8) { clearInterval(id); tick(1); } }, 120); return () => clearInterval(id); }, []);
    return html`<div className="hf-algo8-dr hf-in">${window.ALG8 ? draw(window.ALG8) : html`<div style=${{ display: 'none' }}><${kit.FigBlock} name="al-8-matrix" nosave=${true} /></div>`}</div>`; }
  const bd = s => `<bdi dir="ltr">${s}</bdi>`;
  const Say = ({ children }) => html`<p className="hf-algo8-say">${T(children)}</p>`;
  const Chips = ({ items, on, pick }) => html`<div className="hf-algo8-ch" style=${{ gridTemplateColumns: `repeat(${items.length}, minmax(0,1fr))` }}>${items.map((x, j) => html`<button key=${j} className=${on === j ? 'hf-algo8-on' : ''} aria-pressed=${String(on === j)} onClick=${() => pick(j)}>${x}</button>`)}</div>`;
  // rows of cells; the first row is the head when head is set, the first column is the key; ltr = symbols in both languages
  const TB = ({ cols, rows, head, ltr, small }) => html`<div className=${'hf-algo8-tb hf-in' + (small ? ' hf-algo8-sm' : '')} dir=${ltr ? 'ltr' : null} style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'hf-algo8-h' : j === 0 ? 'hf-algo8-k' : ''}>${T(c)}</span>`))}</div>`;

  // fill the Dijkstra table: tap the next point on the graph, then type the new weights of its neighbours
  function Fill({ id, gk }) {
    const ar = useAr(), [st, setSt] = H.K.useSlot(id, { i: 0, on: false, v: {}, bad: [], m: null }), t = (en, a) => ar ? a : en;
    return html`<div className="hf-algo8-game"><${Kit} draw=${L => {
      const g = L.GR[gk], V = g.cols || g.names, d = L.dijkstra(g), n = d.rows.length, r = d.rows[st.i], fin = st.i >= n, W = st.i ? d.rows[st.i - 1].W : Object.fromEntries(V.map(v => [v, v === g.start ? 0 : Infinity])), done = st.i ? d.rows[st.i - 1].done : [];
      const next = i => setSt({ i, on: false, v: {}, bad: [], m: null });
      const tap = v => { if (fin || st.on) return; if (done.includes(v)) return setSt({ ...st, m: [`${v} is already chosen. Its weight is final.`, `النقطة ${v} اتختارت خلاص، ووزنها نهائي.`] });
        if (W[v] !== r.wu) return setSt({ ...st, m: [`${v} has weight ${L.inf(W[v])}. Another point outside has less.`, `النقطة ${v} وزنها ${L.inf(W[v])}. فيه نقطة تانية أقل منها.`] });
        if (!r.look.length) next(st.i + 1); else setSt({ i: st.i, on: true, v: {}, bad: [], m: null }); };
      const num = x => { const q = String(x == null ? '' : x).trim().replace(/[٠-٩]/g, c => '٠١٢٣٤٥٦٧٨٩'.indexOf(c)); return q === '' ? NaN : /^(∞|inf)$/i.test(q) ? Infinity : +q; };
      const check = () => { const bad = r.look.filter(l => num(st.v[l.v]) !== r.W[l.v]); if (!bad.length) return next(st.i + 1); const l = bad[0]; setSt({ ...st, bad: bad.map(x => x.v), m: [`${l.v}: compute ${r.wu} + ${l.w}, compare it with ${L.inf(l.old)}, and write the smaller one.`, `النقطة ${l.v}: احسب ${bd(`${r.wu} + ${l.w}`)} وقارنه بـ ${L.inf(l.old)} واكتب الأصغر.`] }); };
      const ends = g.end ? [g.end] : V.filter(v => v !== g.start), line = ends.map(v => `${d.path(v).join('→')} = <b>${d.W[v]}</b>`).join(g.end ? '' : ', ');
      const msg = fin ? t(`<b>Table complete.</b> ${line}`, `<b>الجدول كمل.</b> <span class="ltr">${line}</span>`) : st.m ? t(...st.m) : st.on ? t(`<b>${r.u} (${r.wu}).</b> Type the weight of each neighbour after trying ${r.wu} + edge.`, `<b>النقطة ${bd(`${r.u} (${r.wu})`)}.</b> جرّب ${bd(r.wu + ' + edge')} واكتب وزن كل جار بعد المقارنة.`) : t(st.i ? 'Tap the next point to choose.' : `Your table starts here. Tap the first point to choose.`, st.i ? 'دوس على النقطة اللي عليها الدور.' : 'ابدأ جدولك هنا. دوس على أول نقطة هنختارها.');
      return html`<div style=${{ display: 'grid', gap: '6px' }}><${L.Graph} g=${g} tapN=${fin ? null : tap} lab=${Object.fromEntries(g.names.map(v => [v, L.inf(W[v])]))} ns=${{ ...L.mark(done, 'in'), ...(st.on ? { [r.u]: 'cur' } : {}) }} es=${fin ? L.mark(ends.flatMap(q => { const p = d.path(q); return p.slice(1).map((v, j) => L.link(g, p[j], v).k); }), 'on') : st.on ? L.mark(r.look.map(l => l.k), 'hot') : {}} label="Tap the next point" />
        <table className="alv8-t"><thead><tr><th>choose</th>${V.map(v => html`<th key=${v}>${v}</th>`)}</tr></thead><tbody>${d.rows.map((q, i) => { const cur = st.on && i === st.i; return html`<tr key=${i} className=${cur ? 'alv8-now' : ''}><td>${i < st.i || cur ? `${q.u} (${q.wu})` : ' '}</td>${V.map(v => { const l = q.look.find(x => x.v === v);
          return html`<td key=${v} className=${i < st.i && l && l.take ? 'alv8-chg' : ''}>${i < st.i ? L.inf(q.W[v]) : !cur ? '' : l ? html`<input inputMode="numeric" autoComplete="off" aria-label=${'New weight of ' + v} value=${st.v[v] == null ? '' : st.v[v]} className=${st.bad.includes(v) ? 'hf-algo8-no' : ''} onChange=${e => setSt({ ...st, v: { ...st.v, [v]: e.target.value }, bad: st.bad.filter(x => x !== v) })} />` : L.inf(W[v])}</td>`; })}</tr>`; })}</tbody></table>
        <${Say}>${msg}</${Say}>
        <div className="hf-row" dir=${ar ? 'rtl' : 'ltr'}>${fin ? html`<button className="hf-btn" onClick=${() => next(0)}>${t('Again', 'من الأول')}</button>` : html`<button className="hf-btn solid" disabled=${!st.on || r.look.some(l => !String(st.v[l.v] == null ? '' : st.v[l.v]).trim())} onClick=${check}>${t('Check the row', 'صحّح الصف')}</button><button className="hf-btn" onClick=${() => next(st.i + 1)}>${t('Show this row', 'ورّيني الصف ده')}</button>`}</div></div>`; }} /></div>`;
  }

  // tap the edges of the tree: rule 0 = shortest edge first, rule 1 = Prim
  function Edges({ id, set, rule }) {
    const ar = useAr(), [st, setSt] = H.K.useSlot(id, { k: 0, T: [], m: null }), t = (en, a) => ar ? a : en;
    return html`<div className="hf-algo8-game">${set.length > 1 && html`<${Chips} items=${set.map(x => x[1])} on=${st.k} pick=${k => setSt({ k, T: [], m: null })} />`}<${Kit} draw=${L => {
      const g = L.GR[set[st.k][0]], T0 = st.T.map(k => g.e.find(e => e.k === k)), n = g.names.length, fin = T0.length === n - 1;
      const tap = e => { const q = L.judge(g, rule, T0, e); setSt({ ...st, T: q.ok ? q.T.map(x => x.k) : st.T, m: q.ok ? null : [q.en, q.ar] }); };
      const sum = T0.map(e => e.w).join(' + ');
      const msg = st.m ? t('<b>No.</b> ' + st.m[0], '<b>لأ.</b> ' + st.m[1]) : fin ? t(`<b>Length = ${sum} = ${L.total(T0)}.</b> ${n - 1} edges for ${n} points: stop.`, `الطول: ${bd(`${sum} = <b>${L.total(T0)}</b>`)}. عندنا ${n - 1} خطوط لـ ${n} نقط: نقف.`) : T0.length ? t(`Good. ${T0.length} of ${n - 1} edges. Sum so far: ${L.total(T0)}.`, `تمام. معاك ${T0.length} من ${n - 1}، والمجموع لحد دلوقتي ${L.total(T0)}.`) : rule ? t(`Prim from ${g.start}: tap the cheapest edge that leaves the tree.`, `ابدأ Prim من ${g.start}: دوس على أرخص خط خارج من الـ tree.`) : t('Tap the shortest edge first.', 'دوس على أقصر خط الأول.');
      return html`<div style=${{ display: 'grid', gap: '6px' }}><${L.Graph} g=${g} tapE=${tap} es=${L.mark(st.T, 'on')} ns=${{ ...(rule ? { [g.start]: 'in' } : {}), ...L.mark(T0.flatMap(e => [e.a, e.b]), 'in') }} /><${Say}>${msg}</${Say}></div>`; }} />
      <div className="hf-row"><button className="hf-btn" disabled=${!st.T.length} onClick=${() => setSt({ ...st, T: [], m: null })}>${t('Clear', 'امسح')}</button></div></div>`;
  }

  // be the queue: tap the points in the order BFS visits them
  function Queue({ id, set }) {
    const ar = useAr(), [st, setSt] = H.K.useSlot(id, { k: 0, i: 0, m: null }), t = (en, a) => ar ? a : en;
    return html`<div className="hf-algo8-game">${set.length > 1 && html`<${Chips} items=${set.map(x => x[1])} on=${st.k} pick=${k => setSt({ k, i: 0, m: null })} />`}<${Kit} draw=${L => {
      const g = L.GR[set[st.k][0]], b = L.bfs(g), r = b.rows[st.i - 1], fin = st.i === b.rows.length, seen = b.order.slice(0, st.i), q = r ? r.next : [g.start], par = r ? r.par : {};
      const tap = v => { if (fin) return; if (v === b.order[st.i]) return setSt({ ...st, i: st.i + 1, m: null });
        setSt({ ...st, m: seen.includes(v) ? [`${v} is already visited.`, `النقطة ${v} اتزارت خلاص.`] : q.includes(v) ? [`${v} is waiting, but it is not at the front of the queue.`, `النقطة ${v} مستنية، بس مش أول واحدة في الـ queue.`] : [`${v} is not in the queue yet: no visited point has an arrow to it.`, `النقطة ${v} لسه مدخلتش الـ queue: مفيش نقطة اتزارت وليها سهم عليها.`] }); };
      const msg = st.m ? t('<b>No.</b> ' + st.m[0], '<b>لأ.</b> ' + st.m[1]) : fin ? t(`<b>Visiting order: ${b.order.join(' ')}</b>. The thick arrows are the BFS tree.`, `ترتيب الزيارة: ${bd('<b>' + b.order.join(' ') + '</b>')}. والأسهم التخينة هي شجرة الـ BFS.`) : r ? t(r.add.length ? `${r.u} adds ${r.add.join(', ')} at the back. Who is next?` : `${r.u} adds nothing. Who is next?`, r.add.length ? `النقطة ${r.u} ضافت ${bd(r.add.join(', '))} في الآخر. مين بعدها؟` : `النقطة ${r.u} مضافتش حد. مين بعدها؟`) : t('The queue holds A. Tap the point you visit first.', 'الـ queue فيها A. دوس على أول نقطة هتزورها.');
      return html`<div style=${{ display: 'grid', gap: '6px' }}><${L.Graph} g=${g} tapN=${fin ? null : tap} ns=${{ ...L.mark(q, 'wait'), ...L.mark(seen, 'in') }} es=${L.mark(Object.keys(par).filter(v => par[v]).map(v => L.link(g, par[v], v).k), 'on')} label="Tap the points in BFS order" />
        <div className="hf-algo8-qr"><b>Queue</b>${q.map(v => html`<i key=${v}>${v}</i>`)}</div><div className="hf-algo8-qr"><b>Visited</b>${seen.map(v => html`<i key=${v} className="hf-algo8-v">${v}</i>`)}</div><${Say}>${msg}</${Say}></div>`; }} />
      <div className="hf-row"><button className="hf-btn" disabled=${!st.i} onClick=${() => setSt({ ...st, i: 0, m: null })}>${t('Clear', 'امسح')}</button></div></div>`;
  }

  // fill some rows of the adjacency matrix (the rest is given)
  function Mat({ id, gk, ask }) {
    const ar = useAr(), [v, setV] = H.K.useSlot(id, {}), [ck, setCk] = H.K.useSlot(id + ':c', false), t = (en, a) => ar ? a : en;
    return html`<div className="hf-algo8-game"><${Kit} draw=${L => { const g = L.GR[gk], V = g.names, all = ask.flatMap(u => V.map(w => [u + w, L.cell(g, u, w)])), good = k => { const q = all.find(x => x[0] === k); return v[k] != null && String(v[k]).trim() !== '' && +v[k] === q[1]; }, right = all.filter(x => good(x[0])).length;
      return html`<div style=${{ display: 'grid', gap: '7px' }}><${L.Graph} g=${g} />
        <table className="alv8-t alv8-m"><thead><tr><th></th>${V.map(w => html`<th key=${w}>${w}</th>`)}</tr></thead><tbody>${V.map(u => html`<tr key=${u}><td>${u}</td>${V.map(w => html`<td key=${w}>${!ask.includes(u) ? L.cell(g, u, w) : html`<input inputMode="numeric" autoComplete="off" aria-label=${`Row ${u}, column ${w}`} value=${v[u + w] == null ? '' : v[u + w]} className=${ck && String(v[u + w] || '').trim() ? (good(u + w) ? 'hf-algo8-ok' : 'hf-algo8-no') : ''} onChange=${e => { setV({ ...v, [u + w]: e.target.value }); setCk(false); }} />`}</td>`)}</tr>`)}</tbody></table>
        <div className="hf-row" dir=${ar ? 'rtl' : 'ltr'}><button className="hf-btn solid" onClick=${() => setCk(true)}>${t('Check', 'صحّح')}</button><button className="hf-btn" onClick=${() => { setV(Object.fromEntries(all.map(x => [x[0], String(x[1])]))); setCk(true); }}>${t('Show me', 'ورّيني')}</button>${ck && html`<span className="hf-score"><bdi dir="ltr">${right} / ${all.length}</bdi></span>`}</div></div>`; }} /></div>`;
  }

  // keep or take? [point, weight now, weight of the chosen point, length of the edge]
  function Keep({ id, items }) {
    const ar = useAr(), [p, setP] = H.K.useSlot(id, {}), t = (en, a) => ar ? a : en, ok = items.filter(([, w, u, e], i) => p[i] != null && !!p[i] === (u + e < w)).length;
    return html`<div className="hf-algo8-game">${items.map(([v, w, u, e], i) => { const c = u + e, take = c < w, q = p[i], W = w === Infinity ? '∞' : w; return html`<div key=${i} style=${{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) 66px 66px', gap: '6px', alignItems: 'center' }} className="hf-algo8-ch">
        <span style=${{ font: '600 13.5px/1.3 var(--mono)', color: 'var(--ink)' }}>${v} = ${W}, ${q == null ? `try ${u} + ${e}` : `${u} + ${e} = ${c}`}</span>
        ${[0, 1].map(j => html`<button key=${j} className=${q == null ? '' : +take === j ? 'hf-algo8-ok' : q === j ? 'hf-algo8-no' : ''} aria-pressed=${String(q === j)} onClick=${() => q == null && setP({ ...p, [i]: j })}>${j ? (q == null ? 'take' : 'take ' + c) : 'keep ' + W}</button>`)}</div>`; })}
      <${Say}>${Object.keys(p).length === items.length ? t(`${ok} of ${items.length}. Only a <b>smaller</b> cost changes the weight. Equal is not smaller.`, `جبت ${ok} من ${items.length}. الوزن بيتغير بس لو التكلفة <b>أصغر</b>. والمتساوي مش أصغر.`) : t('Cost = weight of the chosen point + edge. Keep the old weight or take the cost?', 'التكلفة هي وزن النقطة المختارة زائد الخط. تسيب القديم ولا تاخد الجديد؟')}</${Say}></div>`;
  }

  H.chapters.algo[8] = {
    title: 'Graphs: Dijkstra, MST and BFS', kicker: 'Chapter 8', run: 'dijkstra, mst and bfs',
    ar: { title: 'الـ Graphs: من Dijkstra لـ MST و BFS', kicker: 'الفصل 8', run: 'الـ graphs والطرق' },
    pages(K, kit) {
      const { H1, H2, H3, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, Code, T } = K;
      const A = kit.lang === 'ar';
      const t = (en, ar) => A ? ar : en, X = (en, ar) => T(t(en, ar));
      const lec = kit.course.lectures.find(l => l.n === 8), arQ = ((window.AR && window.AR.algo && window.AR.algo.lectures && window.AR.algo.lectures[8]) || {}).quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' questions (with src), found by a piece of their text
      const ask = (id, re, src) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const mq = (id, re) => ask(id, re, true);
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<p className="hf-p small hf-in">${X(en, ar)}</p>`;
      const Two = ({ a, b }) => html`<div className="hf-algo8-two hf-in">${[a, b].map((x, i) => html`<div key=${i}><b className="hf-algo8-tt">${T(x[0])}</b><p>${T(x[1])}</p></div>`)}</div>`;
      const U = (...s) => html`<p className="hf-algo8-u hf-in">${T(s.join('<br>'))}</p>`;
      const En = s => html`<p className="hf-algo8-en">${T(s)}</p>`;
      const fig = (name, en, ar) => html`<${Fig} name=${name} head=${t(en, ar)} />`;
      const Q = (...m) => m.map((x, i) => html`<${Box} key=${i} kind="exam">${x}</${Box}>`);
      const Gr = (gk, f) => html`<${Kit} draw=${L => { const g = L.GR[gk]; return html`<${L.Graph} g=${g} ...${f ? f(L, g) : {}} />`; }} />`;
      const DT = gk => html`<${Kit} draw=${L => html`<${L.DTable} g=${L.GR[gk]} d=${L.dijkstra(L.GR[gk])} />`} />`;
      const FT = (gk, end) => html`<${Kit} draw=${L => { const d = L.dijkstra(L.GR[gk]); return html`<${L.FTable} g=${L.GR[gk]} from=${d.from} hit=${end ? d.path(end) : []} />`; }} />`;
      // shortest edge first, as the table to write in the exam
      const KT = gk => html`<${Kit} draw=${L => { const r = L.kruskal(L.GR[gk]), full = L.GR[gk].names.length - 1; return html`<div><${TB} ltr=${true} small=${true} head=${true} cols="58px 62px 1fr" rows=${[['Edge', 'Weight', 'Decision'], ...r.rows.map(x => [x.e.k, String(x.e.w), x.take ? (x.T.length === full ? `<b>take</b> (${full} edges, stop)` : '<b>take</b>') : 'skip, cycle ' + x.cycle.join('-')])]} /><p className="hf-algo8-u" style=${{ marginTop: '7px' }}>${T(`Length = ${r.T.map(e => e.w).join(' + ')} = <b>${r.len}</b>`)}</p></div>`; }} />`;
      const PTb = gk => html`<${Kit} draw=${L => { const r = L.prim(L.GR[gk]), nm = (x, e) => x.tree.includes(e.a) ? e.a + '-' + e.b : e.b + '-' + e.a; return html`<div><${TB} ltr=${true} small=${true} head=${true} cols="82px 1fr 58px" rows=${[['Tree', 'Candidate edges', 'Take'], ...r.rows.map(x => [x.tree.join(' '), x.cand.map(e => nm(x, e) + ' ' + e.w).join(', '), `<b>${nm(x, x.e)} ${x.e.w}</b>`])]} /><p className="hf-algo8-u" style=${{ marginTop: '7px' }}>${T(`Length = ${r.T.map(e => e.w).join(' + ')} = <b>${r.len}</b>`)}</p></div>`; }} />`;
      const BT = gk => html`<${Kit} draw=${L => { const g = L.GR[gk], b = L.bfs(g); return html`<div><${TB} ltr=${true} small=${true} head=${true} cols="76px 50px 1fr" rows=${[['Queue', 'Visit', 'Add'], ...b.rows.map(r => [r.queue.join(' '), `<b>${r.u}</b>`, r.add.length ? r.add.join(', ') + (r.old.length ? ` (${r.old.join(', ')} old)` : '') : 'nothing' + (r.old.length ? ` (${r.old.join(', ')} old)` : '')])]} /><p className="hf-algo8-u" style=${{ marginTop: '7px' }}>${T(`Order: <b>${b.order.join(' ')}</b>`)}</p></div>`; }} />`;
      const lead = (L, gk) => { const g = L.GR[gk], d = L.dijkstra(g); return `Shortest path: <b>${d.path(g.end).join(' → ')}</b><br>length = ${d.path(g.end).slice(1).map((v, j) => L.link(g, d.path(g.end)[j], v).w).join(' + ')} = <b>${d.W[g.end]}</b>`; };
      const Path = gk => html`<${Kit} draw=${L => html`<p className="hf-algo8-u">${T(lead(L, gk))}</p>`} />`;
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('You are in Maadi and want to reach a friend. There are nine streets on the map, each with its length. Do you try <b>every</b> possible road, or is there a smarter way?', 'إنت في المعادي ورايح لصاحبك. على الخريطة 9 شوارع وكل شارع مكتوب طوله. هتجرّب <b>كل</b> الطرق الممكنة، ولا فيه طريقة أذكى؟')}</${Box}>
          ${S('Three questions live on the same map: the shortest road, the cheapest cable that joins everybody, and who gets the news first.', 'على نفس الخريطة عندنا 3 أسئلة: أقصر طريق، وأرخص كابل يوصّل الكل، ومين هيوصله الخبر الأول.')}
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>You do the work.</b> Tap the graphs and type in the tables. They check you.', '<b>إنت اللي هتحل.</b> دوس على الرسومات واكتب في الجداول، وهي هتصحّح لك.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="mk">‡</span><span>${X('is a standard fact that is not on the slides.', 'معناها معلومة ثابتة بس مش مكتوبة في السلايدات.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('5 to 10 marks each, every year', 'كل سؤال فيهم بـ 5 لـ 10 درجات')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">8</span><span className="t">${A ? html`الفصل التامن<br/>الـ Graphs` : html`Chapter eight<br/>Graph algorithms`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('One Map, Three Questions', 'خريطة واحدة و 3 أسئلة')}</${H1}></div>
          ${Gr('slide')}
          <${Talk} who="cust">${X('I am at <b>a</b>. My friend is at <b>f</b>. How far is it?', 'أنا عند <b>a</b> وصاحبي عند <b>f</b>. المسافة قد إيه؟')}</${Talk}>
          <${Talk} who="cpu" flip=${true}>${X('Give me a few pages. The answer is 16, but the marks are in the steps.', 'استنى عليا كام صفحة. الإجابة 16، بس الدرجات على الخطوات.')}</${Talk}>`),

        page(html`
          <${H1}>${t('The words first', 'الكلمات الأول')}</${H1}>
          <${TB} cols="auto 1fr" rows=${A ? [['Graph', 'نقط (<b>nodes</b>، واسمها كمان points أو vertices) متوصلة بخطوط (<b>edges</b>) ‡'], ['Undirected', 'الخط من غير سهم: تمشي رايح جاي ‡'], ['Directed', 'الخط عليه سهم: تمشي مع السهم بس ‡'], ['Weighted', 'كل خط عليه رقم: طول أو تكلفة'], ['Path', 'طريق من نقطة لنقطة، وطوله مجموع خطوطه'], ['Cycle', 'طريق بيرجع لنفس النقطة'], ['Tree', 'متوصلة كلها ومفيهاش cycle. لو n نقطة يبقى ' + bd('n - 1') + ' خطوط ‡']] : [['Graph', '<b>nodes</b> (also points, vertices) joined by <b>edges</b> ‡'], ['Undirected', 'no arrow: walk both ways ‡'], ['Directed', 'an arrow: walk only in its direction ‡'], ['Weighted', 'every edge has a number: a length or a cost'], ['Path', 'a walk from one node to another. Its length is the sum of its edges'], ['Cycle', 'a path that comes back to its start'], ['Tree', 'connected, with no cycle. n nodes have exactly n - 1 edges ‡']]} />
          ${S('The Dijkstra slides say <b>point</b>, the MST slides say <b>node</b>: the same thing.', 'سلايدات Dijkstra بتقول <b>point</b> وسلايدات الـ MST بتقول <b>node</b>: نفس الحاجة.')}
          <${Grow} />
          <${Hand} red=${true}>${t('arrows or no arrows? look first!', 'فيه أسهم ولا لأ؟ بص الأول!')}</${Hand}>`, t('Graph words', 'كلمات الـ graph')),

        page(html`
          <${H2}>${t('Three questions, three algorithms', '3 أسئلة و 3 algorithms')}</${H2}>
          <${TB} cols="1fr auto" head=${true} rows=${A ? [['السؤال', 'الحل'], ['أقصر طريق من نقطة بداية', 'Dijkstra'], ['أرخص توصيل لكل النقط', 'MST'], ['زيارة النقط مستوى مستوى', 'BFS']] : [['The question', 'The answer'], ['the shortest path from a start point', 'Dijkstra'], ['the cheapest way to connect all nodes', 'MST'], ['visiting all nodes level by level', 'BFS']]} />
          <${Box} kind="relax">${S('The newest slides announce Dijkstra and Prim for "the next chapter", but that file is not in our material. So: the <b>older slides</b>, the doctors\' <b>Sheet 4</b> and the finals.', 'السلايدات الجديدة بتقول إن Dijkstra و Prim في الـ chapter اللي بعده، بس الملف ده مش عندنا. فالفصل ده معمول من <b>السلايدات الأقدم</b> و <b>Sheet 4</b> والفاينالات.')}</${Box}>
          ${S('In the slides, Dijkstra and MST use graphs with no arrows. BFS has arrows, and so does Dijkstra in Sheet 4.', 'في السلايدات رسومات Dijkstra والـ MST من غير أسهم. أما الـ BFS فبأسهم، وكمان Dijkstra في Sheet 4.')}
`),

        page(html`
          <${H1}>${t('A graph in a table', 'الـ graph جوه جدول')}</${H1}>
          <${Def}>${X('An <b>adjacency matrix</b> stores a graph in a V x V table. Row = the node you leave, column = the node you reach. The cell holds the <b>weight</b>, or <b>0</b> (some books write ∞) if there is no edge. ‡', 'الـ <b>adjacency matrix</b> جدول فيه صف وعمود لكل نقطة. الصف خارج منه والعمود رايح له. الخانة فيها <b>وزن</b> الخط، أو <b>0</b> (وفيه كتب بتكتب ∞) لو مفيش خط. ‡')}</${Def}>
          <${UL} items=${A ? ['لو الخطوط من غير أوزان: اكتب 1 للموجود و 0 للمش موجود.', 'في الـ <b>undirected</b> كل خط بيتكتب <b>مرتين</b>، فالجدول <b>متماثل</b> (symmetric).', 'في الـ <b>directed</b> كل سهم بيتكتب <b>مرة واحدة</b> في صف بدايته.'] : ['No weights on the edges? Write 1 for an edge and 0 for no edge.', '<b>Undirected:</b> every edge is written <b>twice</b>, so the matrix is <b>symmetric</b>.', '<b>Directed:</b> every arrow is written <b>once</b>, in the row of its start.']} />
          <${Box} kind="pencil" title=${t('Check before you leave', 'راجع قبل ما تسيبه')}>${S('Diagonal all 0. Symmetric. Filled cells = 2 x edges: 11 edges fill 22 cells.', 'القطر كله أصفار. الجدول متماثل. والخانات المليانة ضعف الخطوط: يعني 11 خط بيملوا 22 خانة.')}</${Box}>
          <${Grow} />
          <${Hand}>${t('4 marks in May 2026', 'عليه 4 درجات في مايو 2026')}</${Hand}>`, t('Adjacency matrix', 'الـ adjacency matrix')),
        page(fig('al-8-matrix', 'Tap an edge, find its cells', 'دوس على خط وشوف خاناته')),
        page(html`
          <${H3}>${t('Final 2025/26: finish rows D and E', 'فاينال 2025/26: كمّل صف D وصف E')}</${H3}>
          <${Mat} id="mat" gk="f26" ask=${['D', 'E']} />
          <${Hand}>${t('stuck? read columns D and E', 'مش عارف؟ بص على عمود D وعمود E')}</${Hand}>`),

        page(html`
          <${H1}>${t('Dijkstra: everybody wants to lose weight', 'الـ Dijkstra: كل نقطة عايزة تخس')}</${H1}>
          <${Def}>${X('<b>Aim:</b> find the <b>shortest path between the start point and the end point</b>. The same work reaches every other point too: <b>single-source shortest path</b>.', 'الهدف: <b>أقصر طريق من نقطة البداية لنقطة النهاية</b>. ونفس الحل بيطلع أقصر طريق لكل النقط: <b>single-source shortest path</b>.')}</${Def}>
          <${UL} items=${A ? ['كل <b>نقطة</b> ليها Weight، وكل <b>خط</b> ليه Length.', 'البداية: الـ Weight بـ 0 والـ Distance بـ 0. <b>وأي نقطة تانية بتبدأ بـ ∞</b>.', 'كل نقطة بتحاول <b>تقلل وزنها</b>.'] : ['Every <b>point</b> has a Weight, every <b>edge</b> has a Length.', 'Start: Weight = 0 and Distance = 0. <b>Every other point starts with ∞.</b>', 'Every point tries to <b>reduce its weight</b>.']} />
          ${U('Cost = Weight + Distance', 'if Cost &lt; Weight(next):', '&nbsp; Weight(next) = Cost', '&nbsp; from(next) = this point')}
          ${S('Distance here is the length of the edge you walk. A bigger or equal cost changes nothing.', 'الـ Distance هنا هي طول الخط اللي هتمشيه. ولو التكلفة أكبر أو بتساوي، مفيش حاجة بتتغير.')}`, t('Dijkstra: the rules', 'قواعد Dijkstra')),

        page(html`
          <${H2}>${t('Keep it or take it?', 'تسيب ولا تاخد؟')}</${H2}>
          <${Talk} who="proc">${X('I am point d. I weigh 15. Somebody offers me 4 + 13. Should I care?', 'أنا النقطة d ووزني 15. حد عرض عليا <bdi dir="ltr">4 + 13</bdi>. أهتم؟')}</${Talk}>
          <${Keep} id="keep" items=${[['d', 15, 4, 13], ['f', 17, 15, 1], ['e', Infinity, 4, 10], ['y', 9, 6, 4], ['z', 12, 7, 5]]} />
          <${Grow} />
          <${Hand}>${t('smaller wins, equal stays', 'الأصغر يكسب، والمتساوي ميغيرش')}</${Hand}>`),

        page(html`
          <${H1}>${t('The steps', 'الخطوات')}</${H1}>
          <${UL} items=${A ? ['<b>1.</b> البداية 0 والباقي ∞.', '<b>2.</b> اختار <b>أقل وزن</b> من كل النقط اللي لسه متختارتش.', '<b>3.</b> لكل جار لسه متختارش: احسب التكلفة وقلل وزنه لو ينفع.', '<b>4.</b> كرر 2 و 3 لحد ما تختار نقطة النهاية (أو كل النقط).', '<b>5.</b> ارجع من النهاية لورا بصف "جاية من" عشان تقرا الطريق.'] : ['<b>1.</b> Start = 0, all others = ∞.', '<b>2.</b> Choose the <b>least weight</b> among all points not chosen yet.', '<b>3.</b> For each neighbour not chosen: compute the cost, reduce its weight if you can.', '<b>4.</b> Repeat 2 and 3 until the end point is chosen (or all points).', '<b>5.</b> Go back from the end through the "from" row to read the path.']} />
          <${Code} lines=${['weight[all] = ∞', 'weight[start] = 0', 'repeat V times', '  choose u: least weight left', '  for each neighbour v of u', '    if v is not chosen', '      cost = weight[u] + len(u,v)', '      if cost < weight[v]', '        weight[v] = cost', '        from[v] = u']} />`, t('Dijkstra: the steps', 'خطوات Dijkstra')),

        page(html`
          <${Box} kind="watch">${S('Choose the least weight among <b>all</b> the points not chosen, <b>not only the neighbours of the last point</b>. This is the most common mistake.', 'اختار أقل وزن من <b>كل</b> النقط اللي لسه متختارتش، <b>مش بس جيران آخر نقطة</b>. دي أشهر غلطة.')}</${Box}>
          <${H2}>${t('Why is it called greedy?', 'ليه اسمه greedy؟')}</${H2}>
          ${S('In every step it takes the least weight <b>now</b>, and a chosen point is <b>final</b>. This works only when no edge has a negative length ‡.', 'في كل خطوة بياخد أقل وزن <b>دلوقتي</b>، والنقطة اللي اختارها <b>نهائية</b>. وده بيشتغل بس لو مفيش خط طوله سالب ‡.')}
          <${Grow} />
          <${Talk} who="dev">${X('I just finished c, so I look at the neighbours of c only, right?', 'أنا لسه مخلّص c، يبقى أبص على جيران c بس، صح؟')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('Wrong. b (4) is waiting since step one, and 4 is the least of all.', 'غلط. النقطة b (4) مستنية من أول خطوة، و 4 أقل من الكل.')}</${Talk}>`),

        page(html`
          <${H1}>${t('The slide example: a to f', 'مثال السلايد: من a لـ f')}</${H1}>
          ${Gr('slide', (L, g) => ({ lab: Object.fromEntries(g.names.map(v => [v, v === 'a' ? '0' : '∞'])), ns: { a: 'in' } }))}
          <${UL} items=${A ? ['<b>a (0):</b> النقطة c تاخد <bdi dir="ltr">0 + 3 = 3</bdi> والنقطة b تاخد <bdi dir="ltr">0 + 4 = 4</bdi>.', '<b>c (3)</b> هي الأقل: مع b نجرب <bdi dir="ltr">3 + 2 = 5 &gt; 4</bdi> فتفضل 4. ومع d نجرب <bdi dir="ltr">3 + 12 = 15</bdi> فتاخدها.', '<b>b (4)</b> بعدها: مع d نجرب <bdi dir="ltr">4 + 13 = 17 &gt; 15</bdi> فتفضل 15. ومع e نجرب <bdi dir="ltr">4 + 10 = 14</bdi> فتاخدها.'].map(x => x.replace(/<b>([a-z] \(\d+\))(:?)<\/b>/, 'النقطة <b><bdi dir="ltr">$1</bdi></b>$2')) : ['<b>a (0):</b> c takes 0 + 3 = 3, b takes 0 + 4 = 4.', '<b>c (3)</b> is the least: b: 3 + 2 = 5 &gt; 4, keeps 4. d takes 3 + 12 = 15.', '<b>b (4)</b> is next: d: 4 + 13 = 17 &gt; 15, keeps 15. e takes 4 + 10 = 14.']} />
          <${Grow} />
          <${Hand}>${t('who is next: d (15) or e (14)?', 'مين الدور عليه: d ولا e؟')}</${Hand}>`, t('Slide example: a to f', 'مثال السلايد من a لـ f')),

        page(html`
          <${UL} items=${A ? ['النقطة <b><bdi dir="ltr">e (14)</bdi></b> لأن 14 أقل من 15: مع d نجرب <bdi dir="ltr">14 + 5 = 19 &gt; 15</bdi> فتفضل. والنقطة f تاخد <bdi dir="ltr">14 + 3 = 17</bdi>.', 'النقطة <b><bdi dir="ltr">d (15)</bdi></b> لأن 15 أقل من 17: مع f نجرب <bdi dir="ltr">15 + 1 = 16 &lt; 17</bdi> فتتغير لـ <b>16</b>.', 'النقطة <b><bdi dir="ltr">f (16)</bdi></b> اتختارت: نقف.'] : ['<b>e (14)</b>, because 14 &lt; 15: d: 14 + 5 = 19 &gt; 15, keeps 15. f takes 14 + 3 = 17.', '<b>d (15)</b>, because 15 &lt; 17: f: 15 + 1 = 16 &lt; 17, so f changes to <b>16</b>.', '<b>f (16)</b> is chosen: stop.']} />
          ${DT('slide')}
          ${S('Underlined = the weight that has just changed.', 'الرقم اللي تحته خط هو اللي لسه متغير.')}
          ${Path('slide')}
          <${Grow} />
          <${Hand}>${t('this exact graph came in the CS205 final', 'نفس الرسمة بأرقامها جت في فاينال CS205')}</${Hand}>`),
        page(fig('al-8-dij', 'Watch it run', 'اتفرج عليه وهو شغال')),

        page(html`
          <${H1}>${t('Who sent you?', 'إنت جاية من مين؟')}</${H1}>
          ${S('The slides keep one small table: under each point, the <b>previous point</b> (the one that gave it its weight). When a weight is reduced again, <b>cross out</b> the old letter and write the new one below.', 'السلايد بترسم جدول صغير: تحت كل نقطة <b>النقطة اللي قبلها</b> (اللي جابت لها وزنها). ولو الوزن قل تاني، <b>اشطب</b> الحرف القديم واكتب الجديد تحته.')}
          ${FT('slide', 'f')}
          ${S('f first came from e (17), then d replaced it (16).', 'النقطة f كانت من e الأول (17)، وبعدين بقت من d (16).')}
          <${P}>${X('<b>Read it backwards:</b>', '<b>اقرا الطريق بالعكس:</b>')}</${P}>
          ${U('f ← d ← c ← a', 'path: a → c → d → f')}
          ${S('The same table gives all the others:', 'ومن نفس الجدول تطلع كل الطرق التانية:')}
          <${Kit} draw=${L => { const d = L.dijkstra(L.GR.slide); return html`<p className="hf-algo8-u">${T(['e', 'd', 'b', 'c'].map(v => `${d.path(v).join(' → ')} = <b>${d.W[v]}</b>`).join('<br>'))}</p>`; }} />`, t('The table of previous points', 'جدول النقط السابقة')),
        page(fig('al-8-path', 'Tap a point, read its path', 'دوس على نقطة واقرا طريقها')),

        page(html`<${H3}>${t('Your turn: the slide graph', 'دورك: رسمة السلايد')}</${H3}><${Fill} id="f-slide" gk="slide" />`),
        page(html`
          <${Box} kind="pencil" title=${t('What to write for 5 marks', 'تكتب إيه عشان الـ 5 درجات')}>${S('(1) The weights beside the points, or the table of weights. (2) The table of previous points. (3) The path <b>and</b> its length.', 'أول حاجة الأوزان جنب النقط أو جدول الأوزان. تاني حاجة جدول النقط السابقة. وآخر حاجة الطريق <b>وطوله</b>.')}</${Box}>
          ${Q(mq('m-slide', /shortest path from a to f/))}`),

        page(html`
          <${H1}>${t('Sheet 4: now with arrows', 'شيت 4: المرة دي بأسهم')}</${H1}>
          ${En('"Apply Dijkstra\'s algorithm to find shortest paths from node 0 to all nodes."')}
          ${Gr('sheet2')}
          <${Box} kind="watch">${S('The figure has <b>no node 0</b>: its nodes are A to F. The start is <b>A</b>, because no arrow enters it ‡.', 'الرسمة <b>مفيهاش node 0</b>: فيها من A لـ F. البداية هي <b>A</b> لأن مفيش سهم داخل لها ‡.')}</${Box}>
          ${S('Walk with the arrows only: from C you can go nowhere.', 'امشي مع الأسهم بس: من C مش هتعرف تروح في حتة.')}
          <${Grow} />
          <${Hand}>${t('watch C: it changes three times', 'عينك على C: هتتغير 3 مرات')}</${Hand}>`, t('Sheet 4: a directed graph', 'شيت 4: رسمة بأسهم')),
        page(html`<${H3}>${t('Fill it: Sheet 4', 'املا الجدول: شيت 4')}</${H3}><${Fill} id="f-sheet" gk="sheet2" />`),
        page(html`
          <${H2}>${t('The answer of Sheet 4', 'إجابة شيت 4')}</${H2}>
          ${FT('sheet2')}
          ${S('C came from B, then E, then D: two letters crossed out. F (7) is chosen before E (10), although we had just finished B.', 'النقطة C كانت من B وبعدها E وبعدها D: يعني حرفين اتشطبوا. والنقطة F (7) اتختارت قبل E (10) مع إننا كنا لسه مخلصين B.')}
          <${Kit} draw=${L => { const d = L.dijkstra(L.GR.sheet2); return html`<p className="hf-algo8-u">${T(['B', 'F', 'E', 'D', 'C'].map(v => `${d.path(v).join('→')} = <b>${d.W[v]}</b>`).join('<br>'))}</p>`; }} />
          <${Grow} />
          <${Talk} who="lens">${X('"To all nodes" means one line for each node, not only the last one.', 'كلمة "to all nodes" معناها سطر لكل نقطة، مش آخر نقطة بس.')}</${Talk}>`),
        page(Q(mq('m-sheet', /Apply Dijkstra from A\. What is the length/))),

        page(html`<${H3}>${t('Final 2024/25, 5 marks: A to k', 'فاينال 2024/25 بـ 5 درجات: من A لـ k')}</${H3}><${Fill} id="f-25" gk="f25" />`, t('Dijkstra in the finals', 'الـ Dijkstra في الفاينالات')),
        page(html`<${H3}>${t('Final 2023/24, 5 marks: X to F', 'فاينال 2023/24 بـ 5 درجات: من X لـ F')}</${H3}><${Fill} id="f-24" gk="f24" />`),
        page(html`
          <${Box} kind="exam" title=${t('Both finals: what goes under the table', 'الفاينالين: اللي يتكتب تحت الجدول')}>
            ${En('<b>Construct Shortest path using Dijkstra\'s Algorithm.</b>')}
            <${Reveal} id="x-dij"><div style=${{ display: 'grid', gap: '8px' }}>${En('<b>2024/25</b>')}${FT('f25', 'k')}${Path('f25')}${En('<b>2023/24</b>')}${FT('f24', 'F')}${Path('f24')}</div></${Reveal}></${Box}>
          ${S('No start is written on the papers: we take the left point, as in the slides. In 2024/25 c came first from d (13), then b gave it 10.', 'البداية مش مكتوبة في الورق: بناخد النقطة اللي على الشمال زي السلايد. وفي 2024/25 النقطة c كانت من d (13) وبعدين b جابت لها 10.')}`),

        page(html`
          <${H1}>${t('How long does it take?', 'بياخد وقت قد إيه؟')}</${H1}>
          ${S('With an <b>adjacency matrix and a simple array</b> ‡:', 'مع <b>adjacency matrix و array عادية</b> ‡:')}
          <${UL} items=${A ? ['عندنا V خطوة، خطوة لكل نقطة.', 'في كل خطوة: لف على الـ array عشان أقل وزن (V).', 'وبعدها: لف على صف واحد في الـ matrix عشان الجيران (V).'] : ['V steps, one for each chosen point.', 'Each step scans the array for the least weight: V.', 'Then it scans one row of the matrix for the neighbours: V.']} />
          ${U('V x (V + V) = 2V<sup>2</sup>', '<b>O(V<sup>2</sup>)</b>')}
          ${S('With an adjacency list and a priority queue (heap): O((V + E) log V) ‡.', 'ومع adjacency list و priority queue (heap): <bdi dir="ltr">O((V + E) log V)</bdi> ‡.')}
          <${Grow} />
          <${Hand}>${t('2V squared? drop the 2.', 'قدامها 2؟ ارميها.')}</${Hand}>`, t('Running time', 'وقت التشغيل')),
        page(Q(mq('m-time', /worst-case time complexity of Dijkstra/))),
        page(Q(mq('m-single', /^Which algorithm finds the solution/))),
        page(html`${Q(mq('m-tf', /^Dijkstra's Algorithm is used to solve/))}
          ${Q(mq('m-greedy', /prime example/))}`),

        page(html`
          <${H1}>${t('A cable for everybody', 'كابل واحد يوصّل الكل')}</${H1}>
          <${Def}>${t(T('"A Minimum Spanning Tree (MST) is a subgraph of an undirected graph such that the subgraph <b>spans (includes) all nodes</b>, is <b>connected</b>, is <b>acyclic</b>, and has <b>minimum total edge weight</b>."'), html`<span className="ltr">"A Minimum Spanning Tree (MST) is a subgraph of an undirected graph such that the subgraph <b>spans (includes) all nodes</b>, is <b>connected</b>, is <b>acyclic</b>, and has <b>minimum total edge weight</b>."</span>`)}</${Def}>
          ${A ? S('', 'يعني جزء من الـ graph: فيه كل النقط، ومتوصل ببعضه، ومفيهوش cycle، ومجموع أوزانه أقل حاجة ممكنة.') : S('Four conditions. Learn them as a list: all nodes, connected, no cycle, minimum total.', '')}
          <${UL} items=${A ? ['لو n نقطة يبقى بالظبط <b><bdi dir="ltr">n - 1</bdi> خطوط</b> ‡: 5 نقط بـ 4 خطوط، و 7 نقط بـ 6 خطوط.', 'السلايد بتسمي المجموع <b>length</b>. الإجابة محتاجة الاتنين: <b>الرسمة والمجموع</b>.', 'من المشاكل اللي الـ greedy بيجيب فيها الحل <b>الأمثل</b> (المحاضرة 7).'] : ['n nodes: exactly <b>n - 1 edges</b> ‡. 5 nodes stop at 4, 7 nodes stop at 6.', 'The slides call the total weight the <b>length</b>. The answer needs both: <b>the drawing and the sum</b>.', 'Here the greedy strategy gives an <b>optimal</b> solution (Lecture 7).']} />
          <${Grow} />
          <${Hand} red=${true}>${t('in every final we have', 'جه في كل الفاينالات اللي عندنا')}</${Hand}>`, t('Minimum spanning tree', 'الـ minimum spanning tree')),
        page(html`
          <${H2}>${t('Shortest edge first', 'أقصر خط الأول')}</${H2}>
          ${S('Look at the whole graph and take the <b>shortest edge</b>. Then the next shortest, and so on. <b>Skip an edge that closes a cycle</b>: its two ends are already connected. Stop at n - 1 edges. Books call it Kruskal\'s algorithm ‡.', 'بص على الرسمة كلها وخد <b>أقصر خط</b>. وبعده اللي أطول منه، وهكذا. <b>أي خط هيقفل cycle سيبه</b>: طرفيه متوصلين أصلًا. واقف عند <bdi dir="ltr">n - 1</bdi> خطوط. الكتب بتسميها Kruskal ‡.')}
          <${Code} lines=${['sort the edges, shortest first', 'T = empty', 'for each edge (u, v) in order', '  if u, v not connected in T', '    add (u, v) to T', '  if T has n - 1 edges', '    stop', 'return T']} />
          <${Grow} />
          <${Talk} who="bug">${X('One small cycle, with tiny weights? Nobody will notice.', 'طب cycle صغيرة بأوزان صغيرة؟ محدش هياخد باله.')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('Acyclic is in the definition. Remove one edge of it: still connected, and cheaper.', 'كلمة acyclic في التعريف. شيل خط منها: لسه متوصلة، وأرخص.')}</${Talk}>`),
        page(html`
          <${H2}>${t('Slide example 1', 'مثال السلايد الأول')}</${H2}>
          ${Gr('m1', (L, g) => ({ es: L.mark(L.kruskal(g).T.map(e => e.k), 'on') }))}
          ${KT('m1')}
          ${S('C-D is skipped: C and D already meet at E. A-B is not needed either.', 'الخط C-D سبناه: C و D متوصلين أصلًا عن طريق E. و A-B كمان مش محتاجينه.')}`, t('MST: slide example 1', 'مثال الـ MST الأول')),
        page(fig('al-8-mst', 'Six graphs, one method', '6 رسومات وطريقة واحدة')),
        page(html`
          <${H2}>${t('Slide example 2: two sevens', 'المثال التاني: رقمين 7')}</${H2}>
          ${KT('m2')}
          ${S('A-C and D-F are both 7. The slide takes A-C first. The order does not matter here: neither closes a cycle, so both are taken.', 'الخطين A-C و D-F الاتنين 7. السلايد خدت A-C الأول. والترتيب مش فارق هنا: ولا واحد فيهم بيقفل cycle، فالاتنين دخلوا.')}
          <${Box} kind="brain">${S('Can equal weights give two different trees? Yes, but always with <b>the same length</b> ‡.', 'ممكن الأوزان المتساوية تطلع شجرتين مختلفتين؟ أيوه، بس دايمًا <b>بنفس الطول</b> ‡.')}</${Box}>`, t('MST: equal weights', 'الـ MST بأوزان متساوية')),
        page(Q(mq('m-19', /^Edges: A-B 10, A-E 4/))),

        page(html`
          <${H3}>${t('Three finals: "Find MST using greedy algorithm"', '3 فاينالات: طلّع الـ MST بالـ greedy')}</${H3}>
          <${Edges} id="e-ex" rule=${0} set=${[['m2', t('Slide 2', 'سلايد 2')], ['m25', '24/25'], ['m24', '23/24'], ['m23', 'CS205']]} />
          ${S('10 marks in 2024/25, 5 marks in the other two. The 2024/25 figure has no names: we added the letters.', 'السؤال بـ 10 درجات في 2024/25 وبـ 5 في الاتنين التانيين. ورسمة 2024/25 من غير أسامي: الحروف من عندنا.')}
          <${Grow} />
          <${Hand}>${t('then compare with the next pages', 'وبعدين قارن بالصفحات الجاية')}</${Hand}>`, t('MST in the finals', 'الـ MST في الفاينالات')),
        page(html`
          <${Box} kind="exam" title=${t('Final 2024/25, 10 marks', 'فاينال 2024/25، 10 درجات')}>
            ${En('<b>Find A minimum spanning tree (MST) using greedy algorithm.</b>')}
            <${Reveal} id="x-m25">${KT('m25')}</${Reveal}></${Box}>
          ${S('Draw the 5 taken edges, then write the length.', 'ارسم الـ 5 خطوط اللي خدتهم، وبعدها اكتب الطول.')}`),
        page(html`
          <${Box} kind="exam" title=${t('Final 2023/24, 5 marks', 'فاينال 2023/24، 5 درجات')}>
            ${En('<b>Find minimum spanning tree using greedy algorithm.</b>')}
            <${Reveal} id="x-m24">${KT('m24')}</${Reveal}></${Box}>
          ${S('x-r and k-z are both 8: take both, in any order.', 'الخطين x-r و k-z الاتنين 8: خدهم الاتنين بأي ترتيب.')}`),
        page(html`
          <${Box} kind="exam" title=${t('Final 2023/24 CS205, 5 marks', 'فاينال 2023/24 بتاع CS205، 5 درجات')}>
            ${En('<b>Find minimum spanning tree using greedy algorithm.</b>')}
            <${Reveal} id="x-m23">${KT('m23')}</${Reveal}></${Box}>
          <${Grow} />
          <${Talk} who="bug">${X('Take Z-F because it is only 7. Who checks cycles anyway?', 'خد Z-F ده 7 بس. هو حد بيراجع الـ cycles؟')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('I do. Z and F already meet at S.', 'أنا. Z و F متوصلين أصلًا عند S.')}</${Talk}>`),

        page(html`
          <${H1}>${t('Prim: one tree that grows', 'الـ Prim: شجرة واحدة بتكبر')}</${H1}>
          ${S('Also an MST, also greedy. Asked <b>by name</b> in Sheet 4 and in the May 2026 final (6 marks).', 'برضه بيطلع MST وبرضه greedy. ومطلوب <b>بالاسم</b> في Sheet 4 وفي فاينال مايو 2026 (6 درجات).')}
          <${UL} items=${A ? ['<b>1.</b> حط نقطة البداية جوه الـ tree. ‡', '<b>2.</b> بص على كل الخطوط اللي طرف منها <b>جوه</b> والتاني <b>بره</b>.', '<b>3.</b> خد <b>الأرخص</b> ودخّل النقطة اللي بره.', '<b>4.</b> كرر لحد ما كل النقط تبقى جوه.'] : ['<b>1.</b> Put the start node in the tree. ‡', '<b>2.</b> Look at all edges from a node <b>inside</b> to a node <b>outside</b>.', '<b>3.</b> Take the <b>cheapest</b> and add its outside node.', '<b>4.</b> Repeat until all nodes are inside.']} />
          <${Code} lines=${['Tree = { start }', 'while a node is outside Tree', '  find the cheapest edge (u, v)', '    with u inside, v outside', '  take the edge (u, v)', '  add v to Tree']} />
          ${S('A cycle cannot appear: the new node is always outside.', 'مستحيل يطلع cycle: النقطة الجديدة دايمًا جاية من بره.')}`, t('Prim\'s algorithm', 'خوارزمية Prim')),
        page(html`
          <${H2}>${t('Prim on slide example 1, from A', 'نطبق Prim على المثال الأول من A')}</${H2}>
          ${Gr('m1', (L, g) => ({ es: L.mark(L.prim(g).T.map(e => e.k), 'on'), ns: { A: 'in' } }))}
          ${PTb('m1')}
          ${S('19 again. Only the order of the edges changed.', 'طلعت 19 تاني. اللي اتغير ترتيب الخطوط بس.')}
          <${Hand}>${t('write the candidates: they carry marks', 'اكتب المرشحين: عليهم درجات')}</${Hand}>`),
        page(fig('al-8-prim', 'Watch the tree grow', 'اتفرج على الشجرة وهي بتكبر')),
        page(html`
          <${H3}>${t('Sheet 4, question 3: Prim from A', 'شيت 4 سؤال 3: الـ Prim من A')}</${H3}>
          <${Edges} id="e-prim" rule=${1} set=${[['s3', 'Sheet 4'], ['f26', 'Final 2025/26']]} />
          ${S('The sheet draws the nodes with no names. We use the names of the May 2026 final: it is the same graph, only D-G is 5 there and 3 here.', 'رسمة الشيت من غير أسامي، فاستخدمنا أسامي فاينال مايو 2026. هي نفس الرسمة، بس الخط D-G هناك 5 وهنا 3.')}`, t('Prim: Sheet 4 and the final', 'الـ Prim في الشيت والفاينال')),
        page(html`
          <${H2}>${t('Sheet 4, the table', 'جدول شيت 4')}</${H2}>
          ${PTb('s3')}
          ${S('When B enters, A-B 12 leaves the list: both its ends are inside now.', 'أول ما B دخلت، الخط A-B خرج من القايمة: طرفيه الاتنين بقوا جوه.')}
          <${Kit} draw=${L => { const r = L.kruskal(L.GR.s3); return html`<p className="hf-algo8-en"><b>Check, shortest edge first:</b> ${r.T.map(e => e.k + ' ' + e.w).join(', ')} = <b>${r.len}</b>. E-F 7 is skipped.</p>`; }} />`),
        page(html`${Q(mq('m-32', /^Sheet 4 graph \(undirected\)/))}
          <${TB} cols="1fr 1fr" head=${true} rows=${A ? [['أقصر خط الأول', 'Prim'], ['بيختار من الرسمة كلها، وممكن تبقى قطع متفرقة', 'دايمًا شجرة واحدة متوصلة']] : [['Shortest edge first', 'Prim'], ['picks from the whole graph: separate pieces for a while', 'always one connected tree']]} />`),
        page(html`
          <${Box} kind="exam" title=${t('Final 2025/26, 6 marks', 'فاينال 2025/26، 6 درجات')}>
            ${En('<b>(ii) Apply Prim\'s MST algorithm, start from A.</b>')}
            <${Reveal} id="x-26">${PTb('f26')}</${Reveal}></${Box}>
          ${S('The same edges in the same order as the sheet, but 34, not 32.', 'نفس خطوط الشيت بنفس الترتيب، بس المجموع 34 مش 32.')}
          <${Hand} red=${true}>${t('read the numbers from YOUR paper', 'اقرا الأرقام من ورقتك إنت')}</${Hand}>`),

        page(html`
          <${Fireside} sub=${t('Tonight: Dijkstra and Prim ask who copied whom.', 'الليلة: مين فيهم اللي نقل من التاني؟')} />
          <${Chat} names=${['Dijkstra', 'Prim']} lines=${A ? [
            [0, 'إنت بتبدأ من نقطة وبتكبر زيي بالظبط.'], [1, 'شكلنا واحد، بس إحنا بنقارن حاجتين مختلفتين.'], [0, 'أنا بقارن <b>وزن النقطة + الخط</b>. يهمني المشوار من البداية.'], [1, 'وأنا بقارن <b>الخط لوحده</b>. مش فارق معايا المشوار.'], [0, 'يعني إجابتك مش أقصر طريق؟'], [1, 'لأ. إجابتي أرخص شجرة توصّل الكل.'], [0, 'والوقت مع الـ matrix؟'], [1, 'زيك: <bdi dir="ltr">O(V<sup>2</sup>)</bdi> ‡.']
          ] : [
            [0, 'You start at one point and grow. That is my idea.'], [1, 'We look alike, but we compare different things.'], [0, 'I compare <b>weight of the point + edge</b>. The whole trip matters.'], [1, 'I compare <b>the edge only</b>. I do not care about the trip.'], [0, 'So your answer is not a shortest path?'], [1, 'No. It is the cheapest tree that joins everybody.'], [0, 'And your time with a matrix?'], [1, 'Same as yours: O(V<sup>2</sup>) ‡.']
          ]} />
          <${Grow} />`, t('Prim against Dijkstra', 'الفرق بين Prim و Dijkstra')),
        page(html`
          <${Box} kind="watch">${S('<b>The MST is not a set of shortest paths.</b> In slide example 1 the tree path from A to B is A-E-C-B = 4 + 5 + 7 = 16, but the edge A-B alone is 10.', 'الـ <b>MST مش مجموعة أقصر طرق</b>. في المثال الأول الطريق من A لـ B جوه الـ tree هو <bdi dir="ltr">A-E-C-B = 4 + 5 + 7 = 16</bdi>، مع إن الخط A-B لوحده 10.')}</${Box}>
          <${Fig} name="al-8-trap" />`),

        page(html`
          <${H1}>${t('BFS: wait in the line', 'الـ BFS: اقف في الطابور')}</${H1}>
          <${Def}>${X('<b>Breadth first search</b> visits the nodes <b>level by level</b> ‡: the start, then its neighbours, then their neighbours. It uses a <b>QUEUE "FIFO"</b>: first in, first out.', 'الـ <b>Breadth first search</b> بيزور النقط <b>مستوى مستوى</b> ‡: البداية، بعدها جيرانها، بعدها جيران الجيران. وبيستخدم <b>queue (FIFO)</b>: اللي يدخل الأول يطلع الأول.')}</${Def}>
          <${UL} items=${A ? ['<b>1.</b> البداية تدخل الـ queue.', '<b>2.</b> طلّع اللي في الأول وزوره.', '<b>3.</b> ضيف جيرانه اللي <b>مدخلوش قبل كده</b>، بترتيب الحروف.', '<b>4.</b> كرر لحد ما الـ queue تفضى.'] : ['<b>1.</b> Put the start in the queue.', '<b>2.</b> Take the front node out and visit it.', '<b>3.</b> Add its neighbours that were <b>never added before</b>, in alphabetical order.', '<b>4.</b> Repeat until the queue is empty.']} />
          <${Grow} />
          <${Talk} who="cust">${X('First come, first served. Like the kushari line.', 'اللي ييجي الأول يتخدم الأول. زي طابور الكشري.')}</${Talk}>`, t('Breadth first search', 'الـ breadth first search')),
        page(html`
          <${H2}>${t('The code, and two traps', 'الكود وفخّين')}</${H2}>
          <${Code} lines=${['put start in the queue, mark it', 'while the queue is not empty', '  u = take the front node', '  visit u', '  for each neighbour v of u', '    if v is not marked', '      mark v', '      put v at the back']} />
          <${Box} kind="watch">${html`<${UL} items=${A ? ['امشي <b>مع الأسهم بس</b>. النقطة B مفيش سهم خارج منها، فمش بتضيف حاجة.', 'لما تزور C، النقطة B قديمة. ولما تزور G، النقطة H مستنية في الـ queue. <b>محدش بيدخل مرتين</b>.'] : ['Follow the <b>arrows only</b>. B has no outgoing arrow, so it adds nothing.', 'When C is visited, B is old. When G is visited, H is already waiting. <b>Nobody enters twice.</b>']} />`}</${Box}>
          ${S('With an adjacency list BFS takes O(V + E): every node and every edge is handled once ‡.', 'الوقت مع adjacency list هو <bdi dir="ltr">O(V + E)</bdi>: كل نقطة وكل خط بنعدي عليه مرة واحدة ‡.')}`),
        page(html`
          <${H2}>${t('The slide example', 'مثال السلايد')}</${H2}>
          ${Gr('bfs')}
          ${BT('bfs')}
          <${Hand}>${t('the first column is the queue list of the slide', 'أول عمود هو الـ queue المكتوبة في السلايد')}</${Hand}>`, t('BFS: the slide example', 'مثال السلايد في الـ BFS')),
        page(Q(mq('m-bfs', /^BFS from A on/))),
        page(fig('al-8-bfs', 'Watch the queue', 'عينك على الـ queue')),
        page(html`
          <${H3}>${t('Be the queue: finals, 10 marks', 'إنت الـ queue: فاينالات بـ 10 درجات')}</${H3}>
          <${Queue} id="q-ex" set=${[['bfs', '2024/25'], ['bfs24', '2023/24'], ['prB', t('Practice', 'تدريب')]]} />
          ${S('Tap the points in the order you visit them.', 'دوس على النقط بترتيب زيارتها.')}`, t('BFS in the finals', 'الـ BFS في الفاينالات')),
        page(html`
          <${Box} kind="exam" title=${t('Finals 2023/24 and 2024/25, 10 marks', 'فاينال 2023/24 و 2024/25، 10 درجات')}>
            ${En('<b>Apply the Breadth first search.</b> (the 2023/24 graph)')}
            <${Reveal} id="x-bfs">${BT('bfs24')}</${Reveal}></${Box}>
          ${S('The 2024/25 graph is the one of the slides. The 2023/24 graph has no D→E and no D→G. The order is the same, because E and G are visited before D.', 'رسمة 2024/25 هي رسمة السلايد. ورسمة 2023/24 ناقصها السهمين <bdi dir="ltr">D→E</bdi> و <bdi dir="ltr">D→G</bdi>. والترتيب واحد، لأن E و G بيتزاروا قبل D.')}
          <${Hand}>${t('write: neighbours, queue, order, tree', 'اكتب: الجيران، الـ queue، الترتيب، الشجرة')}</${Hand}>`),

        page(html`
          <${H1}>${t('The result is a tree', 'الناتج شجرة')}</${H1}>
          ${S('Each node hangs under the node that <b>added it to the queue</b>.', 'كل نقطة بتتعلق تحت النقطة اللي <b>ضافتها في الـ queue</b>.')}
          <${Kit} draw=${L => { const b = L.bfs(L.GR.bfs), kids = b.order.map(u => [u, b.order.filter(v => b.par[v] === u)]).filter(x => x[1].length); return html`<${TB} ltr=${true} small=${true} head=${true} cols="70px 1fr" rows=${[['Parent', 'Children'], ...kids.map(([u, k]) => [u, k.join(', ')])]} />`; }} />
          <${UL} items=${A ? ['النقطة G تحت E مش D: لأن E اتزارت الأول. ونفس السبب خلى H تحت F مش G.', 'كل نقطة ليها أب واحد، عشان كده <b>مفيش cycle</b>.', 'من غير أوزان، رقم المستوى هو أقل عدد خطوط من البداية ‡. النقطة H في المستوى 3:'] : ['G is under E, not D: E was visited first. For the same reason H is under F, not G.', 'One parent each, so the BFS tree has <b>no cycle</b>.', 'Without weights, the level is the smallest number of edges from the start ‡. H is on level 3:']} />
          ${U('A → C → F → H')}`, t('The BFS tree', 'شجرة الـ BFS')),
        page(fig('al-8-tree', 'Hang the points, level by level', 'علّق النقط مستوى مستوى')),
        page(html`${Q(mq('m-tree', /^The Breadth First Search traversal/))}`),
        page(html`
          <${H2}>${t('A word on DFS', 'كلمة عن الـ DFS')}</${H2}>
          <${Two} a=${['BFS', t('level by level, with a <b>queue</b>', 'مستوى مستوى، بـ <b>queue</b>')]} b=${['DFS', t('as deep as it can, then back, with a <b>stack</b> or recursion ‡', 'ينزل لآخره وبعدين يرجع، بـ <b>stack</b> أو recursion ‡')]} />
          <${Kit} draw=${L => html`<p className="hf-algo8-u">${T(`BFS: ${L.bfs(L.GR.bfs).order.join(' ')}<br>DFS: ${L.dfs(L.GR.bfs).order.join(' ')} ‡`)}</p>`} />
          ${S('One slide has the empty headings "DFS, Visiting Order, Queue" and never fills them. No final in our folder asks for it.', 'فيه سلايد عليها عناوين فاضية "DFS و Visiting Order و Queue" ومحدش ملاها. ومفيش فاينال عندنا سأل فيه.')}
          <${Grow} />
          <${Hand}>${t('BFS = queue. DFS = stack.', 'الـ BFS بـ queue والـ DFS بـ stack')}</${Hand}>`),

        page(html`
          <${H1}>${t('Which one do I use?', 'أستخدم أنهي واحد؟')}</${H1}>
          <${TB} small=${true} head=${true} cols="auto 1fr 1fr 1fr" rows=${A ? [['', 'Dijkstra', 'MST', 'BFS'], ['بيطلع', 'أقصر طريق من البداية', 'أرخص شجرة لكل النقط', 'ترتيب الزيارة'], ['كل خطوة', 'أقل وزن', 'أقصر خط من غير cycle', 'أول الـ queue'], ['بيقارن', 'وزن + طول', 'الخط بس', 'ولا حاجة'], ['الإجابة', 'الطريق وطوله', 'الشجرة وطولها', 'ترتيب و queue وشجرة'], ['الدرجات', '5', 'من 5 لـ 10', '10']] : [['', 'Dijkstra', 'MST', 'BFS'], ['Finds', 'shortest path from a start', 'cheapest tree joining all', 'visiting order by levels'], ['Each step', 'least weight point', 'shortest edge, no cycle', 'front of the queue'], ['Compares', 'weight + length', 'edge weight only', 'nothing'], ['Answer', 'path and length', 'tree and length', 'order, queue, tree'], ['Marks', '5', '5 to 10', '10']]} />
          <${Grow} />
          ${S('Dijkstra and both MST methods are <b>greedy</b>. The MST methods may take the edges in a different order, but the length is the same.', 'الـ Dijkstra وطريقتين الـ MST كلهم <b>greedy</b>. وطريقتين الـ MST ممكن يختلفوا في الترتيب، بس الطول واحد.')}`, t('Which algorithm?', 'أنهي algorithm؟')),
        page(html`
          <${Box} kind="pencil" title=${t('Dijkstra, MST or BFS?', 'أنهي واحد فيهم؟')}>
            <${Sort} id="which" bins=${[['Dij', 'Dijkstra'], ['MST', 'MST'], ['BFS', 'BFS']]} items=${A ? [['أقصر طريق من a لـ f', 0], ['وصّل كل النقط بأقل مجموع', 1], ['اكتب ترتيب الزيارة', 2], ['الإجابة فيها 6 خطوط لـ 7 نقط ومجموعهم', 1], ['بيستخدم queue', 2], ['بيقارن وزن النقطة زائد الخط', 0], ['بيسيب الخط اللي يقفل cycle', 1]] : [['The shortest path from a to f', 0], ['Connect all nodes with minimum total', 1], ['Write the visiting order', 2], ['The answer is 6 edges for 7 nodes and a sum', 1], ['Uses a queue', 2], ['Compares weight of the point + edge', 0], ['Skips an edge that closes a cycle', 1]]} />
          </${Box}>`),
        page(html`
          <${Dumb} qa=${A ? [
            ['أقف أول ما نقطة النهاية تاخد وزن؟', 'لأ. في مثال السلايد f خدت 17 الأول وبعدها بقت 16. اقف لما <b>تتختار</b>.'],
            ['لو التكلفة ساوت الوزن؟', 'سيب القديم. بنغير بس لما تبقى أصغر.'],
            ['أكتب الـ MST من غير رسمة؟', 'لأ. السؤال عايز الشجرة وطولها.'],
            ['نقطتين دخلوا الـ BFS من نفس الأب، مين الأول؟', 'بترتيب الحروف، زي السلايد.']
          ] : [
            ['Can I stop when the end point gets a weight?', 'No. In the slide example f got 17 first, then 16. Stop when it is <b>chosen</b>.'],
            ['What if the cost equals the weight?', 'Keep the old one. Change only for a smaller cost.'],
            ['Can I give the MST without a drawing?', 'No. The question wants the tree and its length.'],
            ['In BFS, two children of the same node: who goes first?', 'Alphabetical order, as in the slides.']
          ]} />
          <${Grow} />
          <${Talk} who="cust">${X('So it was 16 all along.', 'يعني طلعت 16 من الأول.')}</${Talk}>`),

        page(html`
          <${Bullets} items=${A ? [
            'الـ matrix: القطر أصفار، ومتماثل من غير أسهم، وكل خط بيتكتب مرتين.', 'في Dijkstra: التكلفة وزن النقطة زائد الخط. غيّر لو أصغر بس.', 'اختار أقل وزن من <b>كل</b> اللي لسه متختارش.', 'جدول "جاية من": اشطب القديم، واقرا الطريق من الآخر.', 'الوقت مع matrix و array عادية: <bdi dir="ltr">O(V<sup>2</sup>)</bdi> ‡.', 'الـ MST: كل النقط، متوصل، من غير cycle، أقل مجموع. و <bdi dir="ltr">n - 1</bdi> خطوط.', 'أقصر خط الأول، وسيب اللي يقفل cycle.', 'الـ Prim: أرخص خط من جوه لبره.', 'الـ BFS: طابور FIFO، ومحدش يدخل مرتين، والناتج شجرة.'
          ] : [
            'Matrix: diagonal 0, symmetric without arrows, each edge twice.', 'Dijkstra: cost = weight of the point + edge. Change only if smaller.', 'Choose the least weight among <b>all</b> points not chosen.', 'The "from" table: cross out the old letter, read the path from the end.', 'Time with a matrix and a simple array: O(V<sup>2</sup>) ‡.', 'MST: all nodes, connected, acyclic, minimum total. n - 1 edges.', 'Shortest edge first, skip what closes a cycle.', 'Prim: the cheapest edge from inside to outside.', 'BFS: a FIFO queue, nobody enters twice, the result is a tree.'
          ]} />`, t('Bullet points', 'الخلاصة')),
        page(html`
          <div className="hf-end">
            <${H1}>${t('You reached f', 'وصلت لـ f')}</${H1}>
            <${P}>${t('By the shortest path, too. Now test it.', 'ومن أقصر طريق كمان. جرّب نفسك بقى.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [8], t: Date.now() } }}>${t('Take the Lecture 8 quiz', 'حل كويز المحاضرة 8')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 8, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 8, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
