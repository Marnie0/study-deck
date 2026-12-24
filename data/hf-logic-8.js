// Head First chapter for Logic Design Lecture 8 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Latches and flip-flops: sequential circuits, SR latch (NOR and NAND), D latch, D flip-flop, edges and symbols, latch against flip-flop on a clock, SR, JK and T flip-flops, building one from another,
// and the doctors' waveform questions. Every fact and example comes from the lecture's notes (‡ = not on the slides). Outputs, tables and waveforms are computed here from the inputs.
(function () {
  const H = window.HF; H.chapters.logic = H.chapters.logic || {};
  const { html, T, useState, useEffect } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-logic8')) {
    const s = document.createElement('style'); s.id = 'hf-css-logic8';
    s.textContent = `
.hfb .hf-logic8-ex{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 10px 7px; background:var(--paper); }
.hfb .hf-logic8-ex.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 26%, transparent); }
.hfb .hf-logic8-ex > b.t{ display:block; font:800 14px/1.3 var(--body); color:var(--hf-k); margin-bottom:3px; }
.hfb .hf-logic8-ex > p{ margin:0; font-size:14.2px; line-height:1.42; color:var(--ink); } .hf-ar .hf-logic8-ex > p, .hf-ar .hf-logic8-ex > b.t{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-logic8-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; direction:ltr; }
.hfb .hf-logic8-tb > span{ padding:3px 8px; font-size:13.8px; line-height:1.35; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; display:flex; align-items:center; }
.hfb .hf-logic8-tb > span.h{ font:800 13.2px/1.25 var(--body); background:var(--hf-line); color:var(--paper); border-top:0; }
.hfb .hf-logic8-tb > span.k{ background:var(--hf-grey); font-weight:700; } .hfb .hf-logic8-tb.m > span:not(.h){ font-family:var(--mono); justify-content:center; padding:2px 4px; } .hfb .hf-logic8-tb.m > span.h{ justify-content:center; text-align:center; padding:3px 3px; }
.hf-ar .hf-logic8-tb:not(.m) > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-logic8-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; counter-reset:c8; }
.hfb .hf-logic8-ol li{ position:relative; padding-left:27px; font-size:14.4px; line-height:1.4; color:var(--ink); counter-increment:c8; }
.hfb .hf-logic8-ol li::before{ content:counter(c8); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-logic8-ol li{ padding-left:0; padding-right:27px; line-height:1.58; font-family:"IBM Plex Sans Arabic", var(--body); } .hf-ar .hf-logic8-ol li::before{ left:auto; right:0; top:2px; }
.hfb .hf-logic8-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-logic8-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); min-width:0; }
.hfb .hf-logic8-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--hf-k); } .hfb .hf-logic8-two p{ margin:0; font-size:14px; line-height:1.36; color:var(--ink); } .hf-ar .hf-logic8-two p{ font-size:13.6px; line-height:1.55; }
.hfb .hf-logic8-big{ margin:0; text-align:center; direction:ltr; font:700 17px/1.45 var(--mono); color:var(--ink); background:var(--hf-grey); border-radius:7px; padding:6px 6px; } .hfb .hf-logic8-big small{ font:500 13px var(--body); color:var(--graphite); }
.hfb .hf-logic8-dr{ border:2px solid var(--hf-line); border-radius:8px; padding:9px; display:grid; gap:9px; background:var(--paper); }
.hfb .hf-logic8-tabs{ display:flex; gap:4px; direction:ltr; } .hfb .hf-logic8-tabs button{ flex:1 1 0; font:700 13.5px/1 var(--body); min-width:0; padding:0; min-height:30px; border-radius:5px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-logic8-tabs button.ok{ border-color:var(--ok); color:var(--ok); } .hfb .hf-logic8-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-logic8-dr p{ margin:0; font:600 14.5px/1.4 var(--body); color:var(--ink); min-height:40px; } .hf-ar .hf-logic8-dr p{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; min-height:45px; } .hfb .hf-logic8-dr p.f{ font-weight:500; padding:0 9px; border-inline-start:3px solid var(--hf-k); }
.hfb .hf-logic8-bits{ display:grid; justify-content:center; gap:5px; direction:ltr; } .hfb .hf-logic8-bits button{ height:38px; padding:0; font:700 18px/1 var(--mono); border-radius:6px; border:1.6px solid var(--hf-line); background:var(--paper); color:var(--ink); cursor:pointer; } .hfb .hf-logic8-bits button.on{ background:color-mix(in srgb, var(--hf-k) 22%, var(--paper)); border-color:var(--hf-k); }
.hfb .hf-logic8-dw{ direction:ltr; } .hfb .hf-logic8-dw .lok-svg{ --lok-k:var(--hf-k); }
.hfb .hf-logic8-dw .lok-svg.half{ max-width:none; } .hfb .hf-logic8-row{ display:grid; grid-template-columns:1fr 1fr; gap:8px; align-items:start; direction:ltr; }
.hfb .hf-logic8-ch{ display:grid; gap:5px; direction:ltr; } .hfb .hf-logic8-ch button{ min-width:0; font:700 13.5px/1.15 var(--body); min-height:34px; padding:3px 4px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-logic8-ch button.on{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); } .hfb .hf-logic8-ch button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); } .hfb .hf-logic8-ch button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 11%, var(--paper)); }
.hfb .hf-logic8-rp{ display:grid; gap:8px; direction:ltr; } .hfb .hf-logic8-rp .q{ margin:0 0 3px; font:600 13.8px/1.35 var(--body); color:var(--ink); } .hfb .hf-logic8-rp .q small{ font:600 12.5px/1 var(--body); color:var(--graphite); }
.hfb .hf-logic8-rp .w{ margin:0; min-height:52px; border-left:3px solid var(--hf-k); padding-left:9px; font-size:13.5px; line-height:1.36; color:var(--ink); }
.hf-ar .hf-logic8-rp .w[dir=rtl]{ border-left:0; padding-left:0; border-right:3px solid var(--hf-k); padding-right:9px; font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-logic8-an{ margin:0; font-size:14px; line-height:1.42; color:var(--ink); } .hf-ar .hf-logic8-an{ font-family:"IBM Plex Sans Arabic", var(--body); font-size:13.8px; line-height:1.58; }
.hf-ar .hf-logic8-tb:not(.m) > span{ direction:rtl; }
.hfb .hf-logic8-tm{ display:grid; gap:3px; }`;
    document.head.appendChild(s);
  }

  // small helpers: every bit pattern in this chapter is made from its number
  const L = s => `<bdi dir="ltr" style="white-space:nowrap">${s}</bdi>`;
  const B = (v, n) => (n ? ((v % 2 ** n) + 2 ** n) % 2 ** n : v).toString(2).padStart(n || 1, '0');
  const g4 = s => s.replace(/(.)(?=(.{4})+$)/g, '$1 ');

  const TB = ({ cols, rows, head = true, m }) => html`<div className=${'hf-logic8-tb hf-in' + (m ? ' m' : '')} style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(String(c))}</span>`))}</div>`;
  const OL = ({ items }) => html`<ol className="hf-logic8-ol hf-in">${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
  const Ex = ({ t, k, children }) => html`<div className=${'hf-logic8-ex hf-in' + (k ? ' k' : '')}>${t && html`<b className="t">${T(t)}</b>`}${children}</div>`;
  const Two = ({ a, b }) => html`<div className="hf-logic8-two hf-in">${[a, b].map((x, i) => html`<div key=${i}><b className="t">${T(x[0])}</b><p>${T(x[1])}</p></div>`)}</div>`;
  const Big = ({ children }) => html`<p className="hf-logic8-big hf-in">${children}</p>`;
  const An = ({ children }) => html`<p className="hf-logic8-an">${T(children)}</p>`;
  const arr = x => Array.isArray(x) ? x : [x];
  // the drawing kit (LOKIT) comes with the visuals: wait for it, and ask for it when no visual was opened yet
  function Draw({ f }) { const kit = H.K.useKit(), [, tick] = useState(0);
    useEffect(() => { if (window.LOKIT) return; const id = setInterval(() => { if (window.LOKIT) { clearInterval(id); tick(1); } }, 120); return () => clearInterval(id); }, []);
    return html`<div className="hf-logic8-dw hf-in">${window.LOKIT ? f(window.LOKIT) : html`<div style=${{ display: 'none' }}><${kit.FigBlock} name="lo-norlatch" nosave=${true} /></div>`}</div>`; }
  // numbered little questions: a picture or a sentence, a row of choices, and the reason. items: { show, a, w:[en, ar] }
  function Game({ id, items, choices, cols, ask }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id + ':k', 0), [pick, setPick] = H.K.useSlot(id, {}), s = items[k], p = pick[k], right = items.filter((x, j) => pick[j] === x.a).length, C = s.c || choices, some = Object.keys(pick).length > 0;
    return html`<div className="hf-logic8-dr hf-in"><div className="hf-logic8-tabs" role="group" aria-label="Questions">${items.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${pick[j] === undefined ? '' : pick[j] === x.a ? 'ok' : 'no'} onClick=${() => setK(j)}>${j + 1}</button>`)}</div>
      ${typeof s.show === 'function' ? s.show(p !== undefined) : html`<p>${T(arr(s.show)[ar && arr(s.show).length > 1 ? 1 : 0])}</p>`}
      <div className="hf-logic8-ch" style=${{ gridTemplateColumns: `repeat(${cols || C.length}, minmax(0,1fr))` }}>${C.map((c, j) => html`<button key=${j} className=${p === undefined ? '' : j === s.a ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p === undefined && setPick(Object.assign({}, pick, { [k]: j }))}>${T(Array.isArray(c) ? c[ar ? 1 : 0] : c)}</button>`)}</div>
      <p className="f">${p === undefined ? (ask ? T(ask[ar ? 1 : 0]) : ar ? 'اختار إجابة.' : 'Pick an answer.') : html`${p === s.a ? (ar ? 'صح! ' : 'Right! ') : (ar ? 'مش دي. ' : 'Not that one. ')}${T(s.w[ar ? 1 : 0])}`}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setK((k + 1) % items.length)}>${ar ? 'اللي بعده' : 'Next'}</button>${some && html`<span className="hf-score"><bdi dir="ltr">${right} / ${items.length}</bdi></span>`}${some && html`<button className="hf-btn" onClick=${() => { setPick({}); setK(0); }}>${ar ? 'امسح' : 'Clear'}</button>`}</div></div>`;
  }

  // set the bits yourself. items: { q:[en, ar], n: bits, a: right pattern, why:[en, ar] }
  function Drill({ id, items }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id + ':k', 0), [st, setSt] = H.K.useSlot(id, {}), it = items[k], n = it.a.length, cur = st[k] || { b: '0'.repeat(n), c: 0 }, ok = cur.b === it.a;
    const put = o => setSt(Object.assign({}, st, { [k]: Object.assign({}, cur, o) })), per = n > 8 ? n / 2 : n;
    return html`<div className="hf-logic8-dr hf-in"><div className="hf-logic8-tabs" role="group" aria-label="Questions">${items.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${st[j] && st[j].c && st[j].b === x.a ? 'ok' : ''} onClick=${() => setK(j)}>${j + 1}</button>`)}</div>
      <p>${T(it.q[ar ? 1 : 0])}</p>
      <div className="hf-logic8-bits" style=${{ gridTemplateColumns: `repeat(${per}, ${per > 6 ? 31 : 38}px)` }}>${[...cur.b].map((x, j) => html`<button key=${j} className=${x === '1' ? 'on' : ''} aria-label=${'Bit ' + (j + 1) + ': ' + x} onClick=${() => put({ b: cur.b.slice(0, j) + (1 - x) + cur.b.slice(j + 1), c: 0 })}>${x}</button>`)}</div>
      <div className="hf-row"><button className="hf-btn solid" onClick=${() => put({ c: 1 })}>${ar ? 'صحّح' : 'Check'}</button><button className="hf-btn" onClick=${() => put({ b: it.a, c: 1 })}>${ar ? 'ورّيني' : 'Show me'}</button><button className="hf-btn" onClick=${() => setK((k + 1) % items.length)}>${ar ? 'اللي بعده' : 'Next'}</button></div>
      <p className="f">${cur.c ? html`${ok ? (ar ? 'صح! ' : 'Right! ') : (ar ? 'لسه. جرب تاني، أو دوس ورّيني.' : 'Not yet. Try again, or tap Show me.')}${ok && T(it.why[ar ? 1 : 0])}` : ar ? 'دوس على كل bit عشان تغيّره.' : 'Tap a bit to change it.'}</p></div>`;
  }

  // several short questions of the doctors on one page: each is answered alone, the reason of the last tap is below
  const srcOf = s => String(s).replace(/<[^>]+>/g, '').replace(/Exam /g, '').replace(/(Summer )?Summer course/g, 'Summer').replace(/First term, first level/g, 'T1 (level 1)').replace(/First term, second level/g, 'T1 (level 2)').replace(/First term, English program/g, 'T1 English').replace(/First term/g, 'T1').replace(/Second term/g, 'T2').replace(/, 20/g, ' · 20');
  function Rapid({ id, qs, cols = 2 }) {
    const ar = useAr(), [p, setP] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null), why = last == null ? null : ar && qs[last][1] ? qs[last][1][p[last]] : qs[last][0].o[p[last]][1];
    return html`<div className="hf-logic8-rp hf-in">${qs.map(([q], i) => html`<div key=${i}><p className="q">${T((i + 1) + '. ' + q.q)} ${q.src && html`<small>${srcOf(q.src)}</small>`}</p>
        <div className="hf-logic8-ch" style=${{ gridTemplateColumns: `repeat(${q.o.length === 2 ? 2 : arr(cols)[i] || arr(cols)[0]}, minmax(0,1fr))` }}>${q.o.map((o, j) => html`<button key=${j} className=${p[i] == null ? '' : j === q.a ? 'ok' : j === p[i] ? 'no' : ''} aria-pressed=${String(p[i] === j)} onClick=${() => { if (p[i] == null) setP(Object.assign({}, p, { [i]: j })); setLast(i); }}>${T(o[0])}</button>`)}</div></div>`)}
      <p className="w" dir=${ar ? 'rtl' : 'ltr'}>${why ? T((ar ? 'سؤال ' : 'Question ') + (last + 1) + ': ' + why) : ar ? 'اختار إجابة، والسبب هيظهر هنا.' : 'Pick an answer and the reason appears here.'}</p></div>`;
  }

  // waveforms are lists of changes [[time, level], ...]; at = level at a moment, bef = just before it; every output is computed from the inputs
  const hi = (...p) => [[0, 0]].concat(p.flatMap(([a, b]) => b === undefined ? [[a, 1]] : [[a, 1], [b, 0]]));
  const at = (tr, t) => tr.reduce((v, [a, x]) => a <= t ? x : v, 0), bef = (tr, t) => tr.reduce((v, [a, x]) => a < t ? x : v, tr[0][1]);
  const edges = (ck, up) => ck.filter((e, i) => i && !!e[1] === up).map(e => e[0]);
  const seq = (ck, f, q0 = 0, up = true) => { const o = [[0, q0]]; edges(ck, up).forEach(t => { const q = o[o.length - 1][1], v = f(t, q); if (v !== q) o.push([t, v]); }); return o; };
  const latch = (ck, d, q0 = 0) => { const o = [[0, q0]]; [...new Set(ck.concat(d).map(e => e[0]))].filter(t => t > 0).sort((a, b) => a - b).forEach(t => { if (at(ck, t) && at(d, t) !== o[o.length - 1][1]) o.push([t, at(d, t)]); }); return o; };
  const NX = { SR: (a, b, q) => a && b ? 'X' : a ? 1 : b ? 0 : q, JK: (a, b, q) => a && b ? 1 - q : a ? 1 : b ? 0 : q, T: (a, b, q) => a ^ q, D: (a, b, q) => a };
  // Q after each edge for a list of input pairs '10', '00' ...
  const run = (ff, list, q = 0) => list.map(p => (q = NX[ff](+p[0], +(p[1] || 0), q)));
  const Wave = ({ rows, n, marks, tl, rh = 30, lab = 46 }) => html`<${Draw} f=${K => html`<${K.Timing} n=${n} w=${310} rh=${rh} lab=${lab} rows=${rows} marks=${marks} tl=${tl} label=${'Waveforms: ' + rows.map(r => r.t).join(', ')} />`} />`;
  // a flip-flop or latch symbol. ck: 'edge', 'fall', 'level' or nothing
  const sym = (K, x, y, l, ck, title) => { const c = ck ? { t: ck === 'level' ? 'C' : '', clk: ck !== 'level', neg: ck === 'fall' } : null; return html`<${K.Block} x=${x} y=${y} w=${58} h=${66} title=${title || ''} stub=${18} left=${l.length > 1 ? [{ t: l[0] }, c, { t: l[1] }] : [{ t: l[0] }, c]} right=${l.length > 1 ? [{ t: 'Q' }, null, { t: 'Q′' }] : [{ t: 'Q' }, { t: 'Q′' }]} />`; };
  const Symbols = ({ list, h = 100 }) => html`<${Draw} f=${K => html`<${K.Svg} w=${310} h=${h} label="Symbols">${list.map(([l, ck, cap], i) => { const w = 310 / list.length, x = w * i + w / 2 - 29; return html`<g key=${i}>${sym(K, x, 6, l, ck)}<${K.Txt} x=${x + 29} y=${94} s=${14}>${cap}</${K.Txt}></g>`; })}</${K.Svg}>`} />`;

  // two D latches in a row: the first is open while CLK = 0, the second while CLK = 1
  function TwoLatch() { const ar = useAr(), [e, set] = H.K.useSlot('two', { D: 1, CLK: 0, m: 1, q: 0 });
    const on = n => { const x = Object.assign({}, e, { [n]: 1 - e[n] }); if (!x.CLK) x.m = x.D; else x.q = x.m; set(x); };
    return html`<div className="hf-logic8-dr hf-in"><${Draw} f=${K => html`<${K.Svg} w=${310} h=${116} label=${`Two D latches: D = ${e.D}, CLK = ${e.CLK}, middle = ${e.m}, Q = ${e.q}`}>
        <${K.Block} x=${66} y=${22} w=${62} h=${64} title=${'1'} stub=${20} hot=${!e.CLK} left=${[{ t: 'D', v: e.D }]} right=${[{ t: 'Q', v: e.m, o: '' }]} /><${K.Block} x=${182} y=${22} w=${62} h=${64} title=${'2'} stub=${20} hot=${!!e.CLK} left=${[{ t: 'D', v: e.m, o: '' }]} right=${[{ t: 'Q', v: e.q }]} />
        <${K.Wire} pts=${[[148, 54], [162, 54]]} v=${e.m} /><${K.Txt} x=${155} y=${46} c=${e.m ? 'lok-t1' : 'lok-t0'}>${e.m}</${K.Txt}>
        <${K.Txt} x=${97} y=${106} s=${14} c=${e.CLK ? 'lok-mu' : 'lok-hk'}>${e.CLK ? 'closed' : 'OPEN'}</${K.Txt}><${K.Txt} x=${213} y=${106} s=${14} c=${e.CLK ? 'lok-hk' : 'lok-mu'}>${e.CLK ? 'OPEN' : 'closed'}</${K.Txt}><${K.Txt} x=${155} y=${14} s=${14}>CLK = ${e.CLK}</${K.Txt}></${K.Svg}>`} />
      <div className="hf-logic8-ch" style=${{ gridTemplateColumns: '1fr 1fr' }}><button className=${e.D ? 'on' : ''} aria-pressed=${String(!!e.D)} onClick=${() => on('D')}>D = ${e.D}</button><button className=${e.CLK ? 'on' : ''} aria-pressed=${String(!!e.CLK)} onClick=${() => on('CLK')}>CLK = ${e.CLK}</button></div>
      <p className="f">${T(e.CLK ? (ar ? 'الأول مقفول وماسك آخر D، والتاني مفتوح وبيعرضها. غيّر D: مفيش حاجة هتعدي.' : 'Latch 1 is closed and keeps the last D. Latch 2 is open and shows it. Change D now: nothing passes.') : (ar ? 'الأول مفتوح وماشي ورا D، بس التاني مقفول فالـ Q ثابتة. ارفع الـ CLK.' : 'Latch 1 is open and follows D, but latch 2 is closed, so Q holds. Now raise CLK.'))}</p></div>`; }

  // the waveforms of the lecture and of the exams (time in half clock periods)
  const FR = { n: 6.5, ck: hi([1, 2], [3, 4], [5, 6]), d: hi([1.5, 3.5], [4.5]), tl: [[1, '10'], [2, '20'], [3, '30'], [4, '40'], [5, '50'], [6, '60']] };
  const SL = { n: 6.4, ck: hi([1, 2], [3, 4], [5, 6]), d: hi([1.5, 3.3], [3.65, 4.35], [4.7]) };
  const E22 = { n: 11.6, ck: hi([1, 2], [3, 4], [5, 6], [7, 8], [9, 10], [11]), d: hi([2.25, 2.5], [2.75, 3.25], [3.5, 6.5], [6.75, 7.25], [7.5, 7.75], [8, 8.25], [10]), tl: [1, 3, 5, 7, 9, 11].map(x => [x, String(x)]) };
  const flop = (w, q0 = 0) => seq(w.ck, t => bef(w.d, t), q0);
  const SSR = { n: 7, ck: hi([1, 1.35], [4, 4.35], [6, 6.35]), s: hi([1.6, 4.4]), r: hi([5.8, 6.4]), tl: [[1, '50'], [4, '200'], [6, '300']] };
  const S23 = { n: 17, ck: hi(...[1, 2, 3, 4, 5, 6, 7, 8].map(k => [2 * k - 1, 2 * k])), s: hi([1.5, 4.3], [7, 10.3], [13]), r: hi([2.7, 3.5], [5, 7.5], [10.45, 12.6]) };
  const read23 = (f, up) => { let q = 0; return edges(S23.ck, up).map((t, k) => { const s = f(S23.s, t), r = f(S23.r, t); q = NX.SR(s, r, q); return [k + 1, s + ' ' + r, q === 'X' ? '?' : q]; }); };
  const S3 = { n: 11, ck: hi([1, 2], [3, 4], [5, 6], [7, 8], [9, 10]), a: hi([1.4, 4.5]), b: hi([2.6, 3.5], [6.5, 8.6]) };
  const three = ff => seq(S3.ck, (t, q) => NX[ff](at(S3.a, t), at(S3.b, t), q));
  const CK = (w, up = true) => ({ t: 'CLK', tr: w.ck, edge: up ? 'rise' : 'fall', c: 'var(--ink)' });
  H.chapters.logic[8] = {
    title: 'Latches and Flip-Flops', kicker: 'Chapter 8', run: 'latches and flip-flops',
    ar: { title: 'الـ latches والـ flip-flops', kicker: 'الفصل 8', run: 'الدواير اللي بتفتكر' },
    pages(K, kit) {
      const { H1, H2, H3, P, Hand, Def, Box, Dumb, Bullets, Talk, Interview, Fireside, Chat, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 8), arL = (window.AR && window.AR.logic && window.AR.logic.lectures && window.AR.logic.lectures[8]) || {};
      const strip = s => String(s).replace(/<[^>]+>/g, ''), noref = s => s && String(s).replace(/\s*\(L\d[^()]*(?:\([^()]*\)[^()]*)*\)/g, '');
      // the doctors' questions have a source; own = our practice questions
      const get = (re, own) => { for (const k of own ? ['quiz', 'extra'] : ['quiz']) { const i = (lec[k] || []).findIndex(x => !!x.src === !own && re.test(strip(x.q))), q = i >= 0 && lec[k][i], w = q && (arL[k] || [])[i]; if (q) return [Object.assign({}, q, { o: q.o.map(o => [o[0], noref(o[1])]) }), w && w.map(noref)]; } return null; };
      const mq = (id, re) => { const g = get(re); return g && html`<${MCQ} id=${id} q=${g[0]} why=${g[1]} />`; };
      const rq = (id, cols, ...res) => html`<${Rapid} id=${id} cols=${cols} qs=${res.map(r => get(r)).filter(Boolean)} />`;
      const own = (id, cols, ...res) => html`<${Rapid} id=${id} cols=${cols} qs=${res.map(r => get(r, true)).filter(Boolean)} />`;
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const exam = (el, title) => html`<${Box} kind="exam" title=${title}>${el}</${Box}>`;
      const fig = (name, en, ar, sec) => page(html`<${Fig} name=${name} head=${t(en, ar)} />`, sec);
      const HOW = html`<div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('True, but not on the slides, or a slide or book misprint that we corrected.', 'معلومة صح بس مش في السلايدات، أو غلطة مطبوعة واتصلّحت.')}</span></div>
          </div>`;
      const END = (h, p) => page(html`
          <div className="hf-end">
            <${H1}>${h}</${H1}>
            <${P}>${p}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [8], t: Date.now() } }}>${t('Take the Lecture 8 quiz', 'حل كويز المحاضرة 8')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 8, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 8, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`);
      const fromSrc = t('Lectures and book', 'من المحاضرة والكتاب'), PRAC = t('Practice questions', 'أسئلة تدريب');
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('You press the light switch and take your hand away. The light stays on. You press a doorbell and take your hand away. It stops. What is the difference?', 'بتدوس على مفتاح النور وتشيل إيدك، والنور يفضل منوّر. بتدوس على جرس الباب وتشيل إيدك، والجرس يسكت. إيه الفرق؟')}</${Box}>
          ${S('The light switch <b>remembers</b>. The doorbell only knows what is happening <b>now</b>. So far all our circuits were doorbells. (Our analogy.)', 'مفتاح النور <b>فاكر</b>. والجرس عارف بس اللي بيحصل <b>دلوقتي</b>. وكل الدواير اللي عملناها لحد هنا كانت أجراس. (تشبيه من عندنا.)')}
          ${HOW}
          <${Grow} />
          <${Hand}>${t('From before: a NOR gate with any input at 1 gives 0.', 'فاكر؟ الـ NOR لو أي مدخل ليها بواحد تطلع 0.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">8</span><span className="t">${A ? html`الفصل التامن<br/>الـ latches والـ flip-flops` : html`Chapter eight<br/>Latches, flip-flops`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Circuits That Remember', 'دواير بتفتكر')}</${H1}></div>
          <${Talk} who="dev">${X('If the inputs are the same, the output must be the same. Right?', 'لو المدخلات هي هي، يبقى الخرج هو هو. صح؟')}</${Talk}>
          <${Talk} who="mem" flip=${true}>${X('Not with me. It also depends on what happened <b>before</b>.', 'مش معايا أنا. كمان بيعتمد على اللي حصل <b>قبل كده</b>.')}</${Talk}>
          <${P}>${X('In this chapter one bit learns to stay. Then a <b>clock</b> tells it <b>when</b> it may change. That "when" is the favourite exam question of this lecture.', 'في الفصل ده الـ bit هتتعلم تثبت مكانها. وبعدين <b>clock</b> هيقولها <b>إمتى</b> تتغير. وكلمة «إمتى» دي هي سؤال الامتحان المفضل في المحاضرة.')}</${P}>`, t('Sequential circuits', 'الـ sequential circuits')),

        page(html`
          <${H1}>${t('Input plus memory', 'مدخلات ومعاهم memory')}</${H1}>
          <${Two} a=${['Combinational', A ? 'الخرج دالة في <b>المدخلات بس</b>.' : 'The output is a function <b>only of the input</b>.']} b=${['Sequential', A ? 'الخرج دالة في <b>المدخلات والخرج السابق</b>، فمحتاج <b>memory</b>.' : 'The output is a function of the <b>input and the previous output</b>. It needs <b>memory</b>.']} />
          ${S('Sequential examples: <b>flip-flop, register, counter</b>. The value stored now is called the <b>state</b>:', 'أمثلة الـ sequential: الـ <b>flip-flop</b> والـ <b>register</b> والـ <b>counter</b>. والقيمة المتخزنة دلوقتي اسمها الـ <b>state</b>:')}
          <${Big}>Next state = f(inputs, state)</${Big}>
          <${Def}>${X('A sequential circuit is composed of an interconnected <b>combinational circuit + storage element</b>. Storage elements are similar to computer memory that stores bits.', 'الـ sequential circuit متكونة من <b>combinational circuit ومعاها storage element</b> متوصلين ببعض. والـ storage elements زي ذاكرة الكمبيوتر اللي بتخزن bits.')}</${Def}>`),
        page(html`
          <${H2}>${t('The slide figure', 'رسمة السلايد')}</${H2}>
          <${Draw} f=${K => html`<${K.Svg} w=${310} h=${168} label="Combinational circuit and memory element in a loop: next state goes in, current state comes back"><${K.Block} x=${92} y=${10} w=${126} h=${66} title="Combinational" sub="circuit" stub=${24} left=${[{ o: '' }, { o: '' }]} right=${[{ o: '' }, { o: '' }]} /><${K.Block} x=${104} y=${112} w=${102} h=${44} title="Memory" sub="element" stub=${16} left=${[{ o: '' }]} right=${[{ o: '' }]} />
            <${K.Wire} pts=${[[242, 59.5], [250, 59.5], [250, 134], [222, 134]]} /><${K.Wire} pts=${[[88, 134], [60, 134], [60, 59.5], [68, 59.5]]} /><path className="lok-du" d="M206 134l10 -5v10zM92 59.5l-10 -5v10z" />
            <${K.Txt} x=${66} y=${18} a="end" s=${14}>external</${K.Txt}><${K.Txt} x=${64} y=${33} a="end" s=${14}>inputs</${K.Txt}><${K.Txt} x=${245} y=${18} a="start" s=${14}>external</${K.Txt}><${K.Txt} x=${246} y=${33} a="start" s=${14}>outputs</${K.Txt}><${K.Txt} x=${256} y=${94} a="start" s=${14} c="lok-hk">next</${K.Txt}><${K.Txt} x=${256} y=${110} a="start" s=${14} c="lok-hk">state</${K.Txt}><${K.Txt} x=${54} y=${94} a="end" s=${14} c="lok-hk">current</${K.Txt}><${K.Txt} x=${54} y=${110} a="end" s=${14} c="lok-hk">state</${K.Txt}></${K.Svg}>`} />
          <${OL} items=${A ? ['المدخلات الخارجية تدخل على الـ combinational circuit.', 'تطلع منها المخارج، ومعاهم الـ <b>next state</b>.', 'الـ next state تدخل الـ <b>memory element</b>.', 'وترجع باسم <b>current state</b>، كمدخل زيادة.'] : ['External inputs enter the combinational circuit.', 'It gives the external outputs and the <b>next state</b>.', 'The next state goes into the <b>memory element</b>.', 'It comes back as the <b>current state</b>, one more input.']} />
          <${Hand}>${t('The book: the flip-flop is a basic building block for counters, registers and other sequential control logic.', 'الكتاب: الـ flip-flop هو وحدة البناء الأساسية للـ counters والـ registers وباقي الدواير الـ sequential.')}</${Hand}>`),
        page(exam(rq('r-seq', 2, /^In Sequential logic circuit, Outputs determined/, /^In Sequential logic circuit, Output is function/, /^Flip-flops are the basic building blocks/))),

        page(html`
          <${H1}>${t('Two places to rest', 'مكانين يقف فيهم')}</${H1}>
          <${Def}>${X('A <b>latch</b> is a type of <b>temporary storage device that has two stable states (bistable)</b>.', 'الـ <b>latch</b> نوع من أجهزة <b>التخزين المؤقت ليه حالتين ثابتتين (bistable)</b>.')}</${Def}>
          <${Big}>SET: Q = 1<br/>RESET: Q = 0</${Big}>
          ${S('It stays in either state because of a <b>feedback arrangement</b>: the outputs are connected back to the <b>opposite</b> inputs.', 'بيفضل واقف في أي حالة فيهم بسبب الـ <b>feedback</b>: المخارج راجعة ومتوصلة بالمدخلات <b>العكسية</b>.')}
          <${H3}>${t('Book: three kinds of multivibrators', 'من الكتاب: تلات أنواع multivibrators')}</${H3}>
          <${TB} cols="98px 1fr" rows=${A ? [['النوع', 'حالاته وشغلته'], ['bistable', 'حالتين ثابتتين، ويقدر <b>يخزن</b>: الـ latch والـ flip-flop'], ['monostable', 'حالة واحدة ثابتة (one-shot). بيطلع <b>pulse واحدة</b> بعرض محدد لما نشغله'], ['astable', 'مفيش ولا حالة ثابتة. شغال <b>oscillator</b>']] : [['kind', 'states and job'], ['bistable', 'two stable states; can <b>store</b>: latch, flip-flop'], ['monostable', 'one stable state (one-shot); gives <b>one pulse</b> of controlled width when triggered'], ['astable', 'no stable state; works as an <b>oscillator</b>']]} />`, t('Latches', 'الـ latches')),
        page(html`
          <${H2}>${t('Latch or flip-flop?', 'الـ latch ولا الـ flip-flop؟')}</${H2}>
          ${S('Both are bistable. <b>The main difference is in the method used for changing their state.</b>', 'الاتنين bistable. <b>الفرق الأساسي هو الطريقة اللي بتتغير بيها حالتهم.</b>')}
          <${TB} cols="88px 1fr 1fr" rows=${A ? [['', 'Latch (gated)', 'Flip-flop'], ['حساس لـ', '<b>مستوى</b> الـ clock (level)', '<b>حافة</b> الـ clock (edge)'], ['الـ Q تتغير', 'طول ما ' + L('CLK = 1'), 'عند الحافة بس'], ['الرمز', 'من غير مثلث', 'مثلث صغير عند الـ clock']] : [['', 'Latch (gated)', 'Flip-flop'], ['Sensitive to', 'clock <b>level</b>', 'clock <b>edge</b>'], ['Q can change', 'all the time CLK = 1', 'only at the triggering edge'], ['Symbol', 'no triangle', 'small triangle at the clock']]} />
          <${Box} kind="pencil"><${Sort} id="s-lf" bins=${[['L', 'latch'], ['F', 'flip-flop']]} items=${[[t('level-sensitive', 'حساس للـ level'), 0], [t('edge-triggered', 'شغال بالـ edge'), 1], [t('open during the whole pulse', 'مفتوح طول الـ pulse'), 0]]} /></${Box}>`),
        page(html`
          <${H1}>${t('Two NOR gates hug each other', 'اتنين NOR ماسكين في بعض')}</${H1}>
          ${S('<b>SR stands for Set/Reset.</b> The latch stores <b>one bit of state, Q</b>. The inputs S and R control what value is stored.', 'حرفين <b>SR يعني Set/Reset</b>. الـ latch بيخزن <b>bit واحدة، Q</b>، والمدخلين S و R بيحددوا القيمة اللي تتخزن.')}
          <${TB} cols="58px 1fr 58px" rows=${[A ? ['البوابة', 'المدخلات', 'الخرج'] : ['gate', 'inputs', 'output'], ['N1', 'R, Q′', 'Q'], ['N2', 'S, Q', 'Q′']]} />
          <${OL} items=${A ? ['<b>نعمل Set</b>، ' + L('S = 1, R = 0') + ': الـ N2 شافت 1 فـ ' + L('Q′ = 0') + '. الـ N1 بقى داخلها 0 و 0، فـ ' + L('<b>Q = 1</b>') + '.', '<b>نعمل Reset</b>، ' + L('S = 0, R = 1') + ': الـ N1 شافت 1 فـ ' + L('<b>Q = 0</b>') + '. الـ N2 بقى داخلها 0 و 0، فـ ' + L('Q′ = 1') + '.', '<b>الـ memory</b>، ' + L('S = 0, R = 0') + ': الـ feedback ماسك الـ bit، ' + L('<b>Q = Q<sub>prev</sub></b>') + '.', '<b>حالة invalid</b>، ' + L('S = 1, R = 1') + ': البوابتين بيطلعوا 0.'] : ['<b>Set,</b> S = 1, R = 0: N2 sees a 1, so Q′ = 0. Then N1 has 0 and 0, so <b>Q = 1</b>.', '<b>Reset,</b> S = 0, R = 1: N1 sees a 1, so <b>Q = 0</b>. Then N2 has 0 and 0, so Q′ = 1.', '<b>Memory,</b> S = 0, R = 0: the feedback holds the bit. <b>Q = Q<sub>prev</sub></b>.', '<b>Invalid,</b> S = 1, R = 1: both gates give 0.']} />`, t('SR latch', 'الـ SR latch')),
        fig('lo-norlatch', 'Press Set, let go. It remembers', 'دوس Set وسيبها. لسه فاكر'),
        page(html`
          <${H2}>${t('Four rows, three valid states', 'أربع صفوف، وتلات حالات صح')}</${H2}>
          <${TB} m=${true} cols="36px 36px 1fr 1fr 1.6fr" rows=${[['S', 'R', 'Q', 'Q′', ''], [0, 0, 'last Q', 'last Q′', 'memory'], [0, 1, 0, 1, 'reset'], [1, 0, 1, 0, 'set'], [1, 1, 0, 0, 'invalid']]} />
          ${S('Why is the last row invalid? Q and Q′ must be <b>complements</b>. Here both are 0. The slide writes: Q ≠ NOT Q.', 'ليه آخر صف invalid؟ الـ Q والـ Q′ لازم يكونوا <b>عكس بعض</b>، وهنا الاتنين بصفر. السلايد كاتبها: ' + L('Q ≠ NOT Q') + '.')}
          <${Box} kind="watch">${S('"How many <b>valid</b> states?" The table has 4 rows, but the answer is <b>3</b>: set, reset, memory.', 'سؤال كام حالة <b>valid</b>؟ الجدول 4 صفوف، بس الإجابة <b>3</b>: set و reset و memory.')}</${Box}>
          <${Dumb} qa=${A ? [['ولما أرجّع S لصفر؟', 'الـ Q تفضل 1. وده معنى إنه فاكر.']] : [['And when S goes back to 0?', 'Q stays 1. That is what remembering means.']]} />`),
        page(html`${exam(rq('r-sr', [4, 2], /^The truth table for an S-R Latch/, /^S-R Latch is memory when/))}
          <${Hand}>${t('This year’s slides skip it. The exams ask it!', 'سلايدات السنة دي مش جايباه، بس الامتحانات بتسأل فيه!')}</${Hand}>`),
        page(html`
          <${Box} kind="pencil">${S('Follow the latch. Q starts at 0. The pairs S R arrive one after another. What is Q now?', 'تابع الـ latch. الـ Q بدأت بصفر، والأزواج S R بتوصل ورا بعض. الـ Q بقت كام؟')}
          <${Gap} h=${6} /><${Game} id="g-sr" choices=${['Q = 0', 'Q = 1']} items=${['10', '00', '01', '00', '10', '00'].map((p, i, all) => { const q = run('SR', all)[i], w = p === '00' ? ['No inputs: memory. It keeps the last value.', 'مفيش مدخلات: memory. بيفضل على آخر قيمة.'] : p === '10' ? ['S = 1 sets it.', `لأن ${L('S = 1')} بتعمل set.`] : ['R = 1 resets it.', `لأن ${L('R = 1')} بتعمل reset.`]; return { show: [`Step ${i + 1}: ${all.slice(0, i + 1).map((x, j) => j === i ? `<b>${x}</b>` : x).join(' → ')}`, `الخطوة ${i + 1}: ${L(all.slice(0, i + 1).map((x, j) => j === i ? `<b>${x}</b>` : x).join(' → '))}`], a: q, w }; })} /></${Box}>
          <${Hand}>${t('00 came three times, with different answers. Same input, different output: memory!', 'الـ 00 جت تلات مرات وإجاباتها مختلفة. نفس المدخل وخرج مختلف: دي الـ memory!')}</${Hand}>`),

        page(html`
          <${H1}>${t('The upside-down latch', 'الـ latch المقلوب')}</${H1}>
          ${S('(From the book.) Two cross-coupled <b>NOR</b> gates make an <b>active-HIGH</b> input S-R latch. Two cross-coupled <b>NAND</b> gates make an <b>active-LOW</b> input S′-R′ latch. Each output goes to the opposite gate: <b>regenerative feedback</b>.', '(من الكتاب.) اتنين <b>NOR</b> متوصلين بالعكس يعملوا S-R latch مدخلاته <b>active-HIGH</b>. واتنين <b>NAND</b> يعملوا S′-R′ latch مدخلاته <b>active-LOW</b>. خرج كل بوابة راجع للتانية: <b>regenerative feedback</b>.')}
          <${TB} m=${true} cols="36px 36px 36px 36px 1fr" rows=${[['S′', 'R′', 'Q', 'Q′', ''], [1, 1, 'NC', 'NC', 'no change'], [0, 1, 1, 0, 'SET'], [1, 0, 0, 1, 'RESET'], [0, 0, 1, 1, 'invalid']]} />
          <${UL} items=${A ? ['المدخلين HIGH: ثابت على حالته.', 'لمسة <b>LOW</b> على S′ تعمل set، وعلى R′ تعمل reset. وبيفضل كده بعد ما الـ LOW يروح.', 'الاتنين LOW مع بعض: الخرجين HIGH، ودي <b>invalid</b>. ولو سابوا مع بعض محدش يعرف هيقف فين: حسب أنهي بوابة أسرع.'] : ['Both inputs HIGH: it keeps its state.', 'A momentary <b>LOW</b> on S′ sets it, on R′ resets it. It stays after the LOW is gone.', 'Both LOW: both outputs HIGH, <b>invalid</b>. Released together, the next state cannot be predicted: it depends on which gate is faster.']} />`, t('NAND latch', 'الـ NAND latch')),
        fig('lo-nandlatch', 'Now a 0 does the work', 'الصفر هو اللي بيشتغل هنا'),
        page(html`
          <${H2}>${t('Everything is the opposite', 'كل حاجة بالعكس')}</${H2}>
          <${TB} cols="1fr 1fr 1fr" rows=${[['', 'NOR', 'NAND'], [t('active level', 'المستوى الشغال'), 'HIGH', 'LOW'], ['no change', '00', '11'], ['set', 'S R = 10', 'S′ R′ = 01'], ['reset', 'S R = 01', 'S′ R′ = 10'], ['invalid', '11', '00']]} />
          ${S('In both, the invalid condition is a <b>major drawback</b> of any SET-RESET latch.', 'وفي الاتنين، حالة الـ invalid <b>عيب كبير</b> في أي SET-RESET latch.')}
          <${Box} kind="pencil" title=${PRAC}>${own('o-nand', [4, 2], /^In an active-LOW latch made of NAND/)}</${Box}>`),
        page(html`<${Box} kind="pencil" title=${PRAC}>${own('o-sr', [2, 2], /^An SR latch with NOR gates has S = 1/, /^An SR latch \(active-HIGH\) receives/)}</${Box}>`),
        page(html`
          <${H1}>${t('One wire for "what", one for "when"', 'سلك يقول إيه، وسلك يقول إمتى')}</${H1}>
          ${S('The <b>D latch</b> has two inputs:', 'الـ <b>D latch</b> ليه مدخلين:')}
          <${Two} a=${A ? ['الـ CLK', 'بيتحكم في <b>إمتى</b> الخرج يتغير (synchronous).'] : ['CLK', 'controls <b>when</b> the output changes (synchronous).']} b=${A ? ['الـ D', 'الـ data input: بيتحكم في الخرج يتغير <b>لإيه</b>.'] : ['D', 'the data input, controls <b>what</b> the output changes to.']} />
          <${TB} m=${true} cols="50px 40px 70px 1fr" rows=${[['CLK', 'D', 'Q next', ''], [0, 'X', 'Q', 'hold: opaque'], [1, 0, 0, 'Q follows D'], [1, 1, 1, 'Q follows D']]} />
          <${UL} items=${A ? ['لو ' + L('CLK = 1') + ' الـ D بتعدي للـ Q: الـ latch <b>transparent</b>.', 'لو ' + L('CLK = 0') + ' الـ Q ثابتة: الـ latch <b>opaque</b>.', 'و<b>مفيش حالة invalid</b> خالص.'] : ['CLK = 1: D passes through to Q. The latch is <b>transparent</b>, and every change of D appears.', 'CLK = 0: Q holds its previous value. The latch is <b>opaque</b>.', 'It <b>avoids the invalid case</b> of the SR latch.']} />
          <${Hand}>${t('A window with a curtain. CLK = 1: open (our picture).', 'شباك بستارة، والـ CLK بيفتحها (من عندنا).')}</${Hand}>`, t('D latch', 'الـ D latch')),
        page(html`
          <${H2}>${t('Inside the D latch', 'الـ D latch من جوه')}</${H2}>
          ${S('An SR latch with <b>two AND gates and one inverter</b> in front of it (last year’s slide):', 'هو SR latch وقدامه <b>اتنين AND و inverter واحد</b> (سلايد السنة اللي فاتت):')}
          <${Big}>S = CLK · D<br/>R = CLK · D′</${Big}>
          <${TB} m=${true} cols="1fr 1fr 1fr 1fr 1fr 1.3fr" rows=${[['CLK', 'D', 'D′', 'S', 'R', 'Q'], [0, 'X', 'X', 0, 0, 'Qprev']].concat([0, 1].map(d => [1, d, 1 - d, d, 1 - d, d]))} />
          <${UL} items=${A ? ['لو ' + L('CLK = 0') + ' يبقى ' + L('S = R = 0') + '، يعني memory.', 'لو ' + L('CLK = 1, D = 0') + ' يبقى reset. ولو ' + L('CLK = 1, D = 1') + ' يبقى set.'] : ['CLK = 0: both AND gates give 0. S = R = 0 is the memory state.', 'CLK = 1, D = 0: reset. CLK = 1, D = 1: set. Both times Q = D.']} />
          <${Box} kind="brain">${S('Can S and R ever be 1 together?', 'ممكن S و R يبقوا بواحد مع بعض؟')}<${Gap} h=${4} /><${Reveal} id="b-inv">${S('Never. S needs D = 1 and R needs D = 0. That is why the invalid state is impossible.', 'مستحيل. الـ S محتاجة ' + L('D = 1') + ' والـ R محتاجة ' + L('D = 0') + '.')}</${Reveal}></${Box}>`),
        fig('lo-dlatch', 'Open it, close it, move D', 'افتحه واقفله وحرّك D'),
        page(exam(rq('r-dl1', 2, /^A gated D-Latch changes its output only when/, /^A level-triggered D-Latch, output changes/, /^D-Latch called edge triggered/))),
        page(exam(mq('q-dl', /^A D-Latch changes its state during/))),

        page(html`
          <${H1}>${t('A camera, not a window', 'كاميرا، مش شباك')}</${H1}>
          <${Def}>${X('<b>D flip-flop</b> is composed of <b>two D latches</b>. It samples D on the <b>rising edge</b> of CLK. Otherwise Q holds its previous value.', 'الـ <b>D flip-flop</b> متكون من <b>اتنين D latch</b>. بياخد قيمة D عند الـ <b>rising edge</b> بتاعة الـ CLK. وفي أي وقت تاني الـ Q ثابتة على قيمتها.')}</${Def}>
          <${TB} m=${true} cols="1fr 1fr 1fr 1fr 1.6fr" rows=${[['D', 'CLK', 'Q', 'Q′', ''], [0, '↑', 0, 1, 'RESET'], [1, '↑', 1, 0, 'SET']]} />
          <${UL} items=${A ? ['<b>الـ Q بتتغير عند الـ rising edge بس.</b> عشان كده اسمه (positive أو negative) <b>edge-triggered</b>.', 'لو هو أصلًا في الحالة المطلوبة بيفضل فيها.', 'الـ D اسمها <b>synchronous input</b>، لأن قيمتها بتتنقل للخرج عند الـ triggering edge بس.'] : ['<b>Q changes only on the rising edge of CLK.</b> So it is called (positive or negative) <b>edge-triggered</b>.', 'If it is already in that state, it remains there.', 'D is a <b>synchronous input</b>: its data are transferred to the output only on the triggering edge.']} />
          <${Hand}>${t('Click! It keeps the picture of D at that moment (our picture).', 'تك! بيحتفظ بصورة D في اللحظة دي (تشبيه من عندنا).')}</${Hand}>`, t('D flip-flop', 'الـ D flip-flop')),
        page(html`
          <${H2}>${t('Why do two latches make an edge? ‡', 'إزاي اتنين latch يعملوا edge؟ ‡')}</${H2}>
          <${TwoLatch} />
          ${S('Two doors, and never both open. So D cannot run through. Q can only change at the moment when CLK rises.', 'بابين، وعمرهم ما بيتفتحوا مع بعض. فالـ D متقدرش تعدي مرة واحدة. والـ Q بتتغير بس في لحظة طلوع الـ CLK.')}
          <${Hand}>${t('Try: D = 0, then CLK = 1, then play with D.', 'جرب: خلي D بصفر، ارفع الـ CLK، وبعدين العب في D.')}</${Hand}>`),
        page(html`
          <${Box} kind="watch">${S('"An edge-triggered D flip-flop changes state whenever the D input changes." This is <b>False</b> by the lecture and by the book: Q waits for the edge.', 'جملة إن الـ edge-triggered D flip-flop بيغير حالته كل ما D تتغير <b>غلط</b> في المحاضرة وفي الكتاب: الـ Q بتستنى الـ edge.')}<${Gap} h=${5} />${S('Two printed solutions (Finals 2022/2023 first term and 2023/2024 first term, second level) mark it True, <b>against the lecture</b>. Write False.', 'فيه حلين مطبوعين (فاينل 2022/2023 الترم الأول، و 2023/2024 الترم الأول المستوى التاني) كاتبين True، <b>عكس المحاضرة</b>. اكتب False.')}</${Box}>
          ${exam(rq('r-edge', 2, /^An edge-triggered D-flip-flop changes state/))}`),
        page(exam(rq('r-dff', [2, 2, 2], /^A D flip-flop changes its state during/, /^D flip-flop called edge-triggered/, /^An edge-triggered D-Latch changes state/))),

        page(html`
          <${H2}>${t('Read the symbol', 'اقرا الرمز')}</${H2}>
          <${Symbols} list=${[[['D'], 'edge', 'positive ↑'], [['D'], 'fall', 'negative ↓'], [['D'], 'level', 'latch']]} />
          <${UL} items=${A ? ['المثلث الصغير عند الـ clock اسمه <b>dynamic input indicator</b>: معناه edge-triggered.', 'من غير bubble: positive (rising) edge. <b>معاه bubble: negative (falling) edge.</b>', 'الـ negative edge-triggered ليه نفس الجدول، بس الحافة <b>النازلة</b> هي اللي بتشغّله.'] : ['The small triangle at the clock input is the <b>dynamic input indicator</b>: edge-triggered.', 'No bubble: positive (rising) edge. <b>Bubble: negative (falling) edge.</b>', 'A negative edge-triggered D flip-flop has the same truth table. Only the <b>falling</b> edge is the triggering edge.']} />
          <${Def}>${X('<b>Synchronous:</b> the output changes state only at a specified point (leading or trailing edge) on the triggering input called the <b>clock (CLK)</b>, a control input, C.', 'كلمة <b>synchronous</b>: الخرج بيغير حالته بس عند نقطة محددة (الحافة الأولى أو الأخيرة) من مدخل التشغيل اللي اسمه <b>clock (CLK)</b>، وده control input اسمه C.')}</${Def}>`, t('Edges and symbols', 'الحواف والرموز')),
        page(html`
          <${Box} kind="pencil">${S('When does this one change its Q?', 'ده بيغير الـ Q بتاعته إمتى؟')}
          <${Gap} h=${6} /><${Game} id="g-sym" cols=${3} choices=${[['at ↑', 'عند ↑'], ['at ↓', 'عند ↓'], ['while CLK = 1', 'طول ما CLK = 1']]} items=${[[['D'], 'fall', 1], [['J', 'K'], 'edge', 0], [['D'], 'level', 2], [['S', 'R'], 'fall', 1]].map(([l, c, a]) => ({ show: () => html`<${Symbols} h=${82} list=${[[l, c, '']]} />`, a, w: a === 0 ? ['A triangle without a bubble: positive edge.', 'مثلث من غير bubble: positive edge.'] : a === 1 ? ['A triangle with a bubble: negative edge.', 'مثلث ومعاه bubble: negative edge.'] : ['No triangle: it is a gated latch, level-sensitive.', 'مفيش مثلث: ده gated latch حساس للـ level.'] }))} /></${Box}>
          ${S('Other book names: flip-flops are <b>synchronous bistable devices</b>, also called <b>bistable multivibrators</b>.', 'أسماء تانية من الكتاب: الـ flip-flops هي <b>synchronous bistable devices</b>، واسمها كمان <b>bistable multivibrators</b>.')}`),
        page(html`
          <${Fireside} sub=${t('D Latch and D Flip-Flop', 'الـ D Latch والـ D Flip-Flop')} />
          <${Chat} names=${['Latch', 'Flip-flop']} lines=${A ? [[0, 'أنا بشوف كل حاجة طول ما الـ clock بواحد.'], [1, 'وأنا لمحة واحدة عند الـ edge، وخلاص.'], [0, 'طب إنت متكون من إيه؟'], [1, 'من اتنين منك، ورا بعض.'], [0, 'يبقى إحنا قرايب!'], [1, 'قرايب، بس الامتحان بيفرق: إنت <b>level</b> وأنا <b>edge</b>.']] : [[0, 'I see everything while the clock is 1.'], [1, 'I take one look, at the edge. Done.'], [0, 'And what are you made of?'], [1, 'Two of you, one after the other.'], [0, 'So we are family!'], [1, 'Yes, but the exam cares: you are <b>level</b>, I am <b>edge</b>.']]} />
          ${S('D, J and K may change at any time while the clock is LOW or HIGH without affecting a flip-flop, except for a very short interval around the triggering transition.', 'الـ D والـ J والـ K يقدروا يتغيروا في أي وقت والـ clock ثابت من غير ما يأثروا على الـ flip-flop، ما عدا وقت قصير جدًا حوالين الـ edge.')}`),
        page(html`
          <${H1}>${t('How to draw the two outputs', 'ترسم الخرجين إزاي')}</${H1}>
          <${Ex} k=${true} t=${t('D latch', 'الـ D latch')}><${An}>${t('<b>Shade</b> the times when CLK = 1. Inside them copy D exactly. Outside them draw a flat line at the last value.', '<b>ظلل</b> الأوقات اللي الـ CLK فيها بواحد. جواها انسخ D بالظبط. وبراها ارسم خط ثابت على آخر قيمة.')}</${An}></${Ex}>
          <${Ex} k=${true} t=${t('D flip-flop', 'الـ D flip-flop')}><${An}>${t('Mark only the <b>rising edges</b>. At each one read D and give Q that value. Between two edges Q is flat.', 'علّم على الـ <b>rising edges</b> بس. عند كل واحدة اقرا D وادّي الـ Q نفس القيمة. وبين أي حافتين الـ Q خط ثابت.')}</${An}></${Ex}>
          <${Wave} n=${FR.n} rows=${[CK(FR), { t: 'D', tr: FR.d }]} marks=${edges(FR.ck, true)} tl=${FR.tl} />
          <${Box} kind="pencil">${S('Q starts at 0. Draw both outputs on paper before you turn the page. (Time in ns.)', 'الـ Q بدأت بصفر. ارسم الخرجين على ورقة قبل ما تقلب الصفحة. (الوقت بالـ ns.)')}</${Box}>`, t('Timing diagrams', 'الـ timing diagrams')),
        page(html`
          <${H2}>${t('The answer', 'الإجابة')}</${H2}>
          <${Wave} n=${FR.n} rows=${[CK(FR), { t: 'D', tr: FR.d }, { t: 'latch', tr: latch(FR.ck, FR.d), c: 'var(--ok)' }, { t: 'flop', tr: flop(FR), c: 'var(--pen)' }]} marks=${edges(FR.ck, true)} tl=${FR.tl} />
          <${UL} items=${A ? ['الـ <b>latch</b>: HIGH من 15 لـ 35، وبعدين HIGH من 50.', 'الـ <b>flip-flop</b>: عند 10 الـ D بصفر، وعند 30 بواحد، وعند 50 بواحد. يبقى HIGH من 30 وطالع.'] : ['<b>Latch:</b> HIGH from 15 to 35, then HIGH from 50.', '<b>Flip-flop:</b> at 10 D = 0; at 30 D = 1; at 50 D = 1. So Q is HIGH from 30 on.']} />
          <${Box} kind="watch">${S('D rises at 45, but CLK = 0 there. The latch waits for 50. Starting it at 45 is the usual mistake.', 'الـ D طلعت عند 45، بس الـ CLK ساعتها بصفر. الـ latch بيستنى 50. الغلطة المشهورة إنك تبدأه من 45.')}</${Box}>`),
        page(html`
          <${H2}>${t('The slide’s diagram, step by step', 'رسمة السلايد خطوة خطوة')}</${H2}>
          <${Wave} n=${SL.n} rh=${28} rows=${[CK(SL), { t: 'D', tr: SL.d }, { t: 'latch', tr: latch(SL.ck, SL.d, 1), c: 'var(--ok)' }, { t: 'flop', tr: flop(SL, 1), c: 'var(--pen)' }]} marks=${edges(SL.ck, true)} />
          <${TB} m=${true} cols="1fr 54px 48px" rows=${[['event', 'latch', 'flop']].concat([['CLK rises, D = 0', 1], ['D rises, CLK = 1', 1.5], ['CLK falls', 2], ['CLK rises, D = 1', 3], ['D falls, CLK = 1', 3.3], ['D rises, CLK = 1', 3.65], ['D dips, CLK = 0', 4.5], ['CLK rises, D = 1', 5]].map(([e, T1]) => [e, at(latch(SL.ck, SL.d, 1), T1), at(flop(SL, 1), T1)]))} />
          ${S('Both outputs start HIGH.', 'الخرجين بدأوا HIGH.')}
          <${Hand}>${t('Between two edges: only the latch moves.', 'بين الحافتين: الـ latch بس اللي بيتحرك.')}</${Hand}>`),
        page(html`<${Fig} name="lo-levedge" head=${t('Move the clock and compare', 'حرّك الـ clock وقارن')} />`),
        page(exam(mq('q-lec', /^In the lecture's timing diagram D goes LOW/), fromSrc)),
        page(html`
          <${Box} kind="exam"><div className="hf-mcq"><p className="src">${t('Final 2022/2023, second term', 'فاينل 2022/2023، الترم التاني')}</p><p className="q" dir="ltr">The waveforms shown in the figure are observed on the inputs of D-Latch and D flip flop. Draw the timing diagram showing the outputs waveform you would expect to see at the output of D-Latch and D flip flop.</p></div>
          <${Wave} n=${E22.n} rows=${[CK(E22), { t: 'D', tr: E22.d }]} tl=${E22.tl} /></${Box}>
          ${S('Assume Q = 0 at the start, and write it. The flip-flop is the easy half: read D at 1, 3, 5, 7, 9, 11.', 'افرض إن ' + L('Q = 0') + ' في الأول واكتبها. الـ flip-flop هو النص السهل: اقرا D عند 1 و 3 و 5 و 7 و 9 و 11.')}
          <${Reveal} id="e22-f" label=${t('Show the flip-flop', 'ورّيني الـ flip-flop')}><${TB} m=${true} cols="1.4fr repeat(6, 1fr)" rows=${[['edge at'].concat(edges(E22.ck, true)), ['D'].concat(edges(E22.ck, true).map(x => bef(E22.d, x))), ['Q flop'].concat(edges(E22.ck, true).map(x => at(flop(E22), x)))].map(r => r)} /></${Reveal}>`),
        page(html`
          <${H2}>${t('The solution of the exam question', 'حل سؤال الامتحان')}</${H2}>
          <${Wave} n=${E22.n} rows=${[CK(E22), { t: 'D', tr: E22.d }, { t: 'latch', tr: latch(E22.ck, E22.d), c: 'var(--ok)' }, { t: 'flop', tr: flop(E22), c: 'var(--pen)' }]} marks=${edges(E22.ck, true)} tl=${E22.tl} />
          <${UL} items=${A ? ['الـ <b>flip-flop</b>: HIGH طويلة من 3 لـ 9، وبعدين LOW لحد 11، وبعدين HIGH.', 'الـ <b>latch</b>: بينسخ D في ⁦3-4⁩ و ⁦5-6⁩ و ⁦7-8⁩ و ⁦9-10⁩ وبعد 11، وثابت في الباقي.', 'الـ pulses الرفيعة اللي جت والـ clock بصفر مش باينة في <b>ولا واحد</b>. واللي جت وهو بواحد باينة في الـ latch بس.', 'عند 8 الـ D طلعت في نفس لحظة نزول الـ clock: الـ latch بيقفل، فبيفضل 0.'] : ['<b>Flip-flop:</b> one long HIGH from 3 to 9, LOW to 11, then HIGH.', '<b>Latch:</b> it copies D in 3-4, 5-6, 7-8, 9-10 and after 11, and holds between them.', 'Narrow pulses while the clock is LOW appear in <b>neither</b> output. Those while it is HIGH appear only in the latch.', 'At 8, D rises exactly when the clock falls. The latch is closing, so it keeps 0.']} />
          <${Hand}>${t('The printed solution of this paper left it blank!', 'الحل المطبوع للورقة دي سايب السؤال فاضي!')}</${Hand}>`),
        page(html`<${Box} kind="pencil" title=${PRAC}>${own('o-wave', [1, 1], /^CLK is HIGH in 10-20, 30-40 and 50-60 ns. D is HIGH in 5-12/)}</${Box}>`),

        page(html`
          <${H1}>${t('SR, now with a clock', 'الـ SR ومعاه clock')}</${H1}>
          <${Symbols} h=${82} list=${[[['S', 'R'], 'edge', '']]} />
          ${S('The same set/reset idea, but S and R are read <b>only at the triggering edge</b> of CLK.', 'نفس فكرة الـ set/reset، بس الـ S والـ R بيتقروا <b>عند الـ triggering edge بس</b>.')}
          <${TB} cols="40px 40px 1.2fr 1fr" rows=${[['S', 'R', 'Q(n+1)', ''], [0, 0, 'Q(n)', 'no change'], [0, 1, 0, 'reset'], [1, 0, 1, 'set'], [1, 1, 'indeterminate', 'invalid']]} />
          ${S('S = R = 1 at the edge is written on the slide as <b>indeterminate</b>, so again <b>3 valid states</b>.', 'لو ' + L('S = R = 1') + ' عند الـ edge السلايد كاتبها <b>indeterminate</b>، يعني برضه <b>3 حالات valid</b>.')}`, t('SR flip-flop', 'الـ SR flip-flop')),
        page(html`
          <${H2}>${t('The slide’s waveform', 'رسمة السلايد')}</${H2}>
          <${Wave} n=${SSR.n} rows=${[CK(SSR), { t: 'S', tr: SSR.s }, { t: 'R', tr: SSR.r }, { t: 'Q', tr: seq(SSR.ck, (x, q) => NX.SR(at(SSR.s, x), at(SSR.r, x), q)), c: 'var(--ok)' }]} marks=${edges(SSR.ck, true)} tl=${SSR.tl} />
          <${TB} m=${true} cols="1fr 1fr 2fr" rows=${[['edge', 'S R', 'Q'], [50, '0 0', '0 (no change)'], [200, '1 0', '1 (set)'], [300, '0 1', '0 (reset)']]} />
          ${S('S goes HIGH at 80, but nothing happens until the edge at <b>200</b>. Q is HIGH from 200 to 300.', 'الـ S طلعت عند 80، ومفيش حاجة حصلت لحد الـ edge عند <b>200</b>. الـ Q بواحد من 200 لـ 300.')}
          <${Box} kind="watch">${S('‡ The slide also has a thin vertical line on the clock at 150. It is not a pulse. If it were, Q would go HIGH at 150, because S = 1 there.', '‡ في السلايد كمان خط رفيع على الـ clock عند 150. ده مش pulse. لو كان pulse كانت الـ Q هتطلع عند 150، لأن الـ S هناك بواحد.')}</${Box}>`),
        page(html`${exam(rq('r-srff', 4, /^The truth table for an S-R flip-flop/))}<${Box} kind="pencil" title=${PRAC}>${own('o-md', [2], /^The main difference between latches/)}</${Box}>`),
        page(html`${exam(mq('q-srw', /^The SR flip-flop of the lecture is positive edge-triggered/), fromSrc)}`),
        page(html`
          <${Box} kind="exam"><div className="hf-mcq"><p className="src">${t('Final 2023/2024, second term', 'فاينل 2023/2024، الترم التاني')}</p><p className="q" dir="ltr">Determine the output states for this S-R flip-flop, given the pulse inputs shown: (C is CLK)</p></div>
          <${Wave} n=${S23.n} lab=${34} rows=${[{ t: 'C', tr: S23.ck, c: 'var(--ink)' }, { t: 'S', tr: S23.s }, { t: 'R', tr: S23.r }]} tl=${edges(S23.ck, true).map((x, k) => [x, String(k + 1)])} /></${Box}>
          ${S('The paper does <b>not</b> say which edge, and it draws no symbol. So your first line is an assumption:', 'الورقة <b>مش</b> كاتبة أنهي حافة، ومش راسمة رمز. يبقى أول سطر في إجابتك فرض:')}
          <${Big}><small>Assume positive edge-triggered, Q starts at 0.</small></${Big}>
          <${UL} items=${A ? ['اقرا S و R عند كل حافة، واملا جدول.', 'علّم على كل حافة فيها ' + L('S = R = 1') + ' إنها <b>invalid</b>.', 'خلي بالك من الحواف <b>3 و 4 و 7</b>: فيها مدخل بيتغير في نفس اللحظة.'] : ['Read S and R at every edge and fill a table.', 'Mark every edge where S = R = 1 as <b>invalid</b>.', 'Careful at edges <b>3, 4 and 7</b>: an input changes at exactly that moment.']} />`, t('The S-R exam question', 'سؤال الـ S-R في الامتحان')),
        fig('lo-srwave', 'Edge by edge, in all three readings', 'حافة حافة، بالتلات قرايات'),
        page(html`
          <${H2}>${t('Reading 1: rising edge, new value', 'القراية 1: rising edge والقيمة الجديدة')}</${H2}>
          <${TB} m=${true} cols="1fr 1fr 1fr" rows=${[['edge', 'S R', 'Q']].concat(read23(at, true))} />
          ${S('At edge 3 R rises, and at edges 4 and 7 S rises. This table reads the <b>new</b> value, 1. Edges 2 and 4 are <b>invalid</b> (?): the state is indeterminate until the reset at edge 3 and the set at edge 5.', 'عند 3 الـ R بتطلع، وعند 4 و 7 الـ S بتطلع. الجدول ده قرا القيمة <b>الجديدة</b> 1. الحافتين 2 و 4 <b>invalid</b> (؟): الحالة مش معروفة لحد الـ reset عند 3، والـ set عند 5.')}
          <${Hand}>${t('This is the reading of the lecture’s flip-flop. Write it as your answer.', 'دي قراية الـ flip-flop بتاع المحاضرة. اكتبها هي إجابتك.')}</${Hand}>`),
        page(html`
          <${H2}>${t('Readings 2 and 3', 'القراية 2 والقراية 3')}</${H2}>
          <${TB} m=${true} cols="50px 1fr 40px 1fr 40px" rows=${[['', '↑ before ‡', 'Q', '↓ falling', 'Q']].concat(read23(bef, true).map((r, i) => [...r, ...read23(at, false)[i].slice(1)]))} />
          <${UL} items=${A ? ['<b>القيمة قبل الحافة بلحظة ‡:</b> ده اللي بيعمله flip-flop حقيقي. الفرق في 3 و 4 و 7 بس.', '<b>الحافة النازلة</b> (لو فيه bubble): مفيش حاجة مشكوك فيها. الاتنين مش بيبقوا بواحد مع بعض ولا مرة، ومفيش مدخل بيتغير عند حافة.'] : ['<b>The value just before the edge ‡:</b> a real flip-flop does this. Only edges 3, 4 and 7 read differently.', '<b>Falling edge</b> (if there is a bubble): nothing is doubtful. S = R = 1 never happens and no input changes at an edge.']} />
          <${Box} kind="watch">${S('Write the assumption, the table, and which value you read at 3, 4 and 7. In every reading Q changes <b>only at clock edges</b>.', 'اكتب الفرض، والجدول، وقريت أنهي قيمة عند 3 و 4 و 7. وفي كل القرايات الـ Q بتتغير <b>عند حواف الـ clock بس</b>.')}</${Box}>`),

        page(html`
          <${H1}>${t('JK: no more invalid', 'الـ JK: مفيش invalid تاني')}</${H1}>
          ${S('<b>J works like S, K works like R.</b> But the case 11 is now useful: the flip-flop <b>changes state (toggle)</b>.', '<b>الـ J زي S، والـ K زي R.</b> بس الحالة 11 بقت مفيدة: الـ flip-flop <b>بيقلب حالته (toggle)</b>.')}
          <${TB} m=${true} cols="1fr 1fr 1fr 1fr 1fr 1.9fr" rows=${[['J', 'K', 'CLK', 'Q', 'Q′', ''], [0, 0, '↑', 'Q0', 'Q0′', 'no change'], [0, 1, '↑', 0, 1, 'RESET'], [1, 0, '↑', 1, 0, 'SET'], [1, 1, '↑', 'Q0′', 'Q0', 'toggle']]} />
          ${S('J and K are <b>synchronous inputs</b> too: their data reach the output only on the triggering edge.', 'الـ J والـ K برضه <b>synchronous inputs</b>: قيمتهم بتوصل للخرج عند الـ triggering edge بس.')}
          <${Talk} who="bug">${X('11 broke the SR latch. Let me try it here ...', 'الـ 11 بوّظت الـ SR latch. خليني أجربها هنا ...')}</${Talk}>
          <${Talk} who="cpu" flip=${true}>${X('Go on. I just turn over: 0 to 1, 1 to 0.', 'اتفضل. أنا بتقلب بس: 0 يبقى 1، و 1 يبقى 0.')}</${Talk}>`, t('JK flip-flop', 'الـ JK flip-flop')),
        page(exam(rq('r-jk', 2, /^J-K flip-flop is RESET when/, /^J-K flip-flop is SET when/))),
        page(html`
          <${H2}>${t('Build a JK from a D flip-flop', 'اعمل JK من D flip-flop')}</${H2}>
          ${S('The figure has an AND gate for J and Q′, an AND gate for K′ and Q, and an OR gate that feeds D:', 'الرسمة فيها AND للـ J مع ' + L('Q′') + '، و AND للـ ' + L('K′') + ' مع Q، و OR داخلة على D:')}
          ${X("<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>D</mi><mo>=</mo><mi>J</mi><mrow><mover accent=\"true\" class=\"tml-overline\"><mi>Q</mi><mo stretchy=\"true\">‾</mo></mover></mrow><mo>+</mo><mrow><mover accent=\"true\" class=\"tml-overline\"><mi>K</mi><mo stretchy=\"true\">‾</mo></mover></mrow><mi>Q</mi></mrow></math>", "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>D</mi><mo>=</mo><mi>J</mi><mrow><mover accent=\"true\" class=\"tml-overline\"><mi>Q</mi><mo stretchy=\"true\">‾</mo></mover></mrow><mo>+</mo><mrow><mover accent=\"true\" class=\"tml-overline\"><mi>K</mi><mo stretchy=\"true\">‾</mo></mover></mrow><mi>Q</mi></mrow></math>")}
          <${TB} m=${true} cols="1fr 1fr 2.2fr 1.6fr" rows=${[['J', 'K', 'D', ''], [0, 0, 'Q', 'no change'], [0, 1, '0', 'reset'], [1, 0, 'Q′ + Q = 1', 'set'], [1, 1, 'Q′', 'toggle']]} />
          <${Hand}>${t('D must be the NEXT state. That is the whole idea.', 'الـ D لازم تبقى الحالة الجاية. هي دي الفكرة كلها.')}</${Hand}>
          ${S('In words: Q becomes 1 if J wakes it up while it is 0, <b>or</b> if it is already 1 and K does not reset it.', 'بالكلام: الـ Q تبقى 1 لو كانت 0 والـ J صحّتها، <b>أو</b> لو كانت 1 والـ K مرجّعتهاش.')}`),
        fig('lo-jkfromd', 'Set J and K, then give it an edge', 'ظبط J و K، واديله حافة'),
        page(html`
          <${Box} kind="pencil">${S('Q starts at 0. Five edges arrive. Set the five values of Q, from left to right.', 'الـ Q بدأت بصفر، وجالها خمس حواف. ظبط الخمس قيم بتاعة Q من الشمال لليمين.')}
          <${Gap} h=${6} /><${Drill} id="d-jk" items=${[['JK', ['10', '00', '11', '01', '11']], ['T', ['1', '1', '0', '1', '0']], ['D', ['1', '1', '0', '1', '0']], ['JK', ['11', '11', '10', '00', '01']], ['T', ['1', '1', '1', '1', '1']]].map(([f, l]) => { const r = run(f, l); return { q: [`<b>${f}${f === 'T' ? ' ‡' : ''}</b> flip-flop, ${f} = ${l.join(', ')}`, `النوع <b>${f}</b>${f === 'T' ? ' ‡' : ''} والمدخلات ${L(f + ' = ' + l.join(', '))}`], a: r.join(''), why: [`Q = ${r.join(', ')}.`, `القيم: ${L('Q = ' + r.join(', '))}.`] }; })} /></${Box}>
          ${S('The first one is the lecture’s trace: set, no change, toggle, reset, toggle. The T flip-flop is on the next page.', 'الأول هو مثال المحاضرة: set، وبعدها مفيش تغيير، وبعدها toggle، وبعدها reset، وبعدها toggle. والـ T في الصفحة الجاية.')}`),

        page(html`
          <${H1}>${t('T for toggle ‡', 'حرف T يعني toggle ‡')}</${H1}>
          ${S('Sheet 2 and Final 2024/2025 ask for the T flip-flop, but no lecture or book page defines it. So learn this definition ‡:', 'شيت 2 وفاينل 2024/2025 بيسألوا في الـ T flip-flop، بس مفيش محاضرة ولا صفحة في الكتاب بتعرّفه. فاحفظ التعريف ده ‡:')}
          <${TB} cols="44px 60px 1fr 1.4fr" rows=${[['T', 'CLK', 'Q(n+1)', ''], [0, '↑', 'Q(n)', t('no change', 'مفيش تغيير')], [1, '↑', 'Q(n)′', t('toggle', 'بيتقلب')]]} />
          ${X("<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><msub><mi>Q</mi><mrow><mi>n</mi><mo>+</mo><mn>1</mn></mrow></msub><mo>=</mo><mi>T</mi><mo>⊕︎</mo><msub><mi>Q</mi><mi>n</mi></msub></mrow></math>", "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><msub><mi>Q</mi><mrow><mi>n</mi><mo>+</mo><mn>1</mn></mrow></msub><mo>=</mo><mi>T</mi><mo>⊕︎</mo><msub><mi>Q</mi><mi>n</mi></msub></mrow></math>")}
          ${S('It is a JK flip-flop with <b>J = K = T</b>: 00 is no change and 11 is toggle.', 'ده JK flip-flop فيه ' + L('<b>J = K = T</b>') + ': الـ 00 مفيش تغيير، والـ 11 يعني toggle.')}
          <${Box} kind="watch">${S('<b>Do not mix T with D.</b> With D = 1 at every edge Q stays 1. With T = 1 at every edge Q changes at <b>every</b> edge. And T = 0 does not reset; it holds.', '<b>أوعى تلخبط T مع D.</b> لو ' + L('D = 1') + ' كل مرة الـ Q بتفضل 1. ولو ' + L('T = 1') + ' كل مرة الـ Q بتتقلب <b>كل</b> مرة. و ' + L('T = 0') + ' مش reset، دي بتثبّت.')}</${Box}>
          <${Hand}>${t('T = 1, 1, 0, 1, 0 from Q = 0 gives 1, 0, 0, 1, 1.', 'لو T = 1, 1, 0, 1, 0 والبداية 0 يبقى Q = 1, 0, 0, 1, 1')}</${Hand}>`, t('T flip-flop', 'الـ T flip-flop')),
        page(html`
          <${H1}>${t('Make one from another', 'اعمل واحد من التاني')}</${H1}>
          <${OL} items=${A ? ['اكتب جدول الـ flip-flop اللي <b>عايزه</b>: المدخل، والـ Q دلوقتي، والـ Q اللي بعدها.', 'لكل صف اكتب مدخلات الـ flip-flop اللي <b>عندك</b> عشان يعمل التغيير ده (الجدول اللي تحت).', 'هات أبسط معادلات، وارسم الدايرة.'] : ['Write the table of the flip-flop you <b>want</b>: input, present Q, next Q.', 'For each row write the inputs of the flip-flop you <b>have</b> that make this change (table below).', 'Find the simplest equations and draw the circuit.']} />
          <${TB} m=${true} cols="1fr 1fr 1fr 1fr" rows=${[['Q now', 'Q next', 'S R', 'J K'], [0, 0, '0 X', '0 X'], [0, 1, '1 0', '1 X'], [1, 0, '0 1', 'X 1'], [1, 1, 'X 0', 'X 0']]} />
          ${S('X means <b>don’t care</b>. Example, from 0 to 1: a JK can use set (10) or toggle (11). So J = 1 and K = X.', 'حرف X يعني <b>don’t care</b>. مثلًا من 0 لـ 1: الـ JK ينفع معاه set (10) أو toggle (11). يبقى ' + L('J = 1, K = X') + '.')}
          <${Hand}>${t('This is called the excitation table.', 'الجدول ده اسمه excitation table.')}</${Hand}>`, t('Building one from another', 'واحد من التاني')),
        page(html`
          <${Box} kind="pencil">${S('You have a <b>JK</b>. Which J K makes this change?', 'عندك <b>JK</b>. أنهي J K يعمل التغيير ده؟')}
          <${Gap} h=${6} /><${Game} id="g-exc" choices=${['0 X', '1 X', 'X 1', 'X 0']} items=${[[1, 0], [0, 0], [1, 1], [0, 1]].map(([q, n]) => { const ok = ['00', '01', '10', '11'].filter(p => NX.JK(+p[0], +p[1], q) === n); return { show: [`Q goes from <b>${q}</b> to <b>${n}</b>`, `الـ Q من <b>${q}</b> لـ <b>${n}</b>`], a: q ? (n ? 3 : 2) : (n ? 1 : 0), w: [`${ok.join(' and ')} both do it.`, `الاتنين ${L(ok.join(', '))} ينفعوا.`] }; })} /></${Box}>
          <${Box} kind="brain">${S('Why is the SR row for 0 to 1 "1 0" with no X at all?', 'ليه صف الـ SR من 0 لـ 1 هو 1 0 من غير ولا X؟')}<${Gap} h=${4} /><${Reveal} id="b-exc">${S('Because 11 is invalid for SR. Only set, 10, can make a 1.', 'لأن 11 حالة invalid في الـ SR. مفيش غير الـ set، يعني 10، اللي يعمل 1.')}</${Reveal}></${Box}>`),
        fig('lo-convert', 'Row by row, then the wires', 'صف صف، وبعدين الأسلاك'),
        page(html`
          <${H2}>${t('The doctors’ four constructions', 'الأربع أسئلة بتوع الدكاترة')}</${H2}>
          <${TB} cols="1.25fr 1.35fr 1.6fr" rows=${A ? [['المطلوب ', 'المعادلات', 'الدايرة'], ['نعمل D من SR', L('S = D, R = D′'), 'الـ D على S، وعن طريق inverter على R'], ['نعمل D من JK', L('J = D, K = D′'), 'الـ D على J، وعن طريق inverter على K'], ['نعمل T من JK', L('J = T, K = T'), 'الـ J والـ K سلك واحد اسمه T'], ['نعمل JK من D', L('D = JQ′ + K′Q'), 'اتنين AND و OR و inverter للـ K']] : [['Construct', 'Equations', 'Circuit'], ['D from SR', 'S = D, R = D′', 'D to S, and through an inverter to R'], ['D from JK', 'J = D, K = D′', 'D to J, and through an inverter to K'], ['T from JK', 'J = T, K = T', 'J and K joined in one wire called T'], ['JK from D', 'D = JQ′ + K′Q', 'two ANDs, an OR, an inverter for K']]} />
          ${S('The first three are from Sheet 2. The clock always goes to the clock input of the flip-flop you <b>have</b>.', 'أول تلاتة من شيت 2. والـ clock دايمًا داخل على الـ clock بتاع الـ flip-flop اللي <b>عندك</b>.')}
          ${S('In D from SR, S and R are always opposite, so the <b>invalid case never comes</b>.', 'في D من SR الـ S والـ R دايمًا عكس بعض، فحالة الـ <b>invalid عمرها ما تيجي</b>.')}`),
        page(html`
          <${Box} kind="exam"><div className="hf-mcq"><p className="src">${t('Final 2024/2025 (and Sheet 2)', 'فاينل 2024/2025 (وشيت 2)')}</p><p className="q" dir="ltr">Construct D flip flop using JK flip flop.</p></div>
          <${Reveal} id="e-dj" label=${t('I solved it. Show the answer', 'حلّيته. ورّيني الإجابة')}>
            <${TB} m=${true} cols="1fr 1fr 1.4fr 1.2fr" rows=${[['D', 'Q', 'Q next', 'J K'], [0, 0, 0, '0 X'], [0, 1, 0, 'X 1'], [1, 0, 1, '1 X'], [1, 1, 1, 'X 0']]} /><${Gap} h=${5} />
            <${Big}>J = D, K = D′</${Big}>
            <${Draw} f=${K => html`<${K.Svg} w=${300} h=${84} label="D goes to J, and through an inverter to K"><${K.Wire} pts=${[[66, 17], [160, 17]]} /><${K.Wire} pts=${[[90, 17], [90, 61], [102, 61]]} dots=${[[90, 17]]} /><${K.Gate} type="NOT" x=${102} y=${46} stub=${0} /><${K.Wire} pts=${[[142.4, 61], [160, 61]]} />${sym(K, 178, 6, ['J', 'K'], 'edge')}<${K.Txt} x=${58} y=${22} a="end">D</${K.Txt}><${K.Txt} x=${156} y=${44} a="end" s=${14}>CLK</${K.Txt}></${K.Svg}>`} />
            ${S('Check: D = 1 gives JK = 10, set. D = 0 gives JK = 01, reset. So Q = D after every active edge, and 00 and 11 never happen.', 'المراجعة: ' + L('D = 1') + ' يدي ' + L('JK = 10') + ' يعني set، و ' + L('D = 0') + ' يدي ' + L('JK = 01') + ' يعني reset. يبقى ' + L('Q = D') + ' بعد كل حافة، والـ 00 والـ 11 مش بييجوا خالص.')}
          </${Reveal}></${Box}>`),

        page(html`
          <${Box} kind="exam"><div className="hf-mcq"><p className="src">${t('Sheet 2 Q3 = Final 2024/2025, 15 marks', 'شيت 2 سؤال 3 = فاينل 2024/2025، 15 درجة')}</p><p className="q" dir="ltr">The shown "CLOCK" signal is connected in common to three different flip-flops. D: "A" is connected to D. T: "A" is connected to T. JK: "A" is connected to J, and "B" to K. Draw the output of each one of the flip flops.</p></div>
          <${Wave} n=${S3.n} rows=${[CK(S3), { t: 'A', tr: S3.a }, { t: 'B', tr: S3.b }]} marks=${edges(S3.ck, true)} tl=${edges(S3.ck, true).map((x, k) => [x, String(k + 1)])} /></${Box}>
          ${S('<b>Step 1:</b> assume positive edge-triggered, all outputs 0 at the start, and draw a vertical line at every rising edge. <b>Step 2:</b> read A and B <b>on each line</b>.', '<b>الخطوة 1:</b> افرض positive edge-triggered وكل المخارج بصفر في الأول، وارسم خط رأسي عند كل rising edge. <b>الخطوة 2:</b> اقرا A و B <b>على كل خط</b>.')}
          <${Hand} red=${true}>${t('A rises just AFTER edge 1. At edge 1, A is 0!', 'الـ A بتطلع بعد الحافة 1 على طول. عند الحافة 1 هي صفر!')}</${Hand}>`, t('The three flip-flops', 'سؤال التلات flip-flops')),
        fig('lo-drawq', 'Draw it before you read the answer', 'ارسمها قبل ما تقرا الإجابة'),
        page(html`
          <${H2}>${t('The full answer', 'الإجابة كاملة')}</${H2}>
          <${TB} m=${true} cols="1fr 1fr 1fr 1fr 1fr" rows=${[['edge', 'A B', 'D', 'T', 'JK']].concat(edges(S3.ck, true).map((x, k) => [k + 1, at(S3.a, x) + ' ' + at(S3.b, x), ...['D', 'T', 'JK'].map(f => at(three(f), x))]))} />
          <${Wave} n=${S3.n} rh=${25} rows=${[CK(S3)].concat(['D', 'T', 'JK'].map(f => ({ t: 'Q ' + f, tr: three(f), c: 'var(--ok)' })))} marks=${edges(S3.ck, true)} />
          <${UL} items=${A ? ['<b>النوع D:</b> بواحد من الحافة 2 لـ 3 بس.', '<b>النوع T:</b> بواحد من 2 للآخر، toggle واحدة.', '<b>النوع JK:</b> اتقلب لـ 1 عند 2، واترجّع عند 4.'] : ['<b>D:</b> HIGH only from edge 2 to edge 3.', '<b>T:</b> HIGH from edge 2 to the end, one toggle only.', '<b>JK:</b> toggles to HIGH at edge 2, reset at edge 4.']} />`),

        page(html`<${Box} kind="pencil" title=${PRAC}>${own('o-1', [2, 2], /^In the D latch circuit with CLK = 1/, /^When both J and K are HIGH/)}</${Box}>
          <${Box} kind="watch">${S('Common mistakes: moving Q when <b>A</b> moves (that is a latch); reading A = 1 at edge 1; resetting T when T = 0.', 'أشهر الغلطات: تحرّك Q مع <b>A</b> (ده latch)، وتقرا ' + L('A = 1') + ' عند الحافة 1، وتعمل reset للـ T لما ' + L('T = 0') + '.')}</${Box}>`),
        page(html`<${Box} kind="pencil" title=${PRAC}>${own('o-2', [1, 2], /^A D latch has CLK = 0, Q = 1/, /^To construct a D flip-flop using a JK/)}</${Box}>`),

        page(html`
          <${Bullets} items=${A ? ['الـ sequential: مدخلات وخرج سابق.', 'الـ latch حساس للـ <b>level</b>، والـ flip-flop للـ <b>edge</b>.', 'الـ SR بالـ NOR: 10 set و 01 reset و 00 memory و 11 invalid. <b>3 valid</b>.', 'الـ NAND latch بالعكس: active-LOW.', 'الـ D latch: واحد transparent وصفر opaque.', 'الـ D flip-flop بيتغير عند الـ rising edge <b>بس</b>.', 'المثلث edge، والـ bubble النازلة.', 'الـ JK عند 11 بيعمل <b>toggle</b>: ' + L('D = JQ′ + K′Q') + '.', 'الـ T: صفر يثبّت وواحد يقلب ‡.', 'من الـ JK: ' + L('J = D, K = D′') + ' أو ' + L('J = K = T') + '.', 'في الرسم: اكتب الفرض، واقرا على الحواف.'] : ['Sequential: inputs and previous output. Next state = f(inputs, state).', 'Latch and flip-flop are both <b>bistable</b>. Difference: <b>level</b> or <b>edge</b>.', 'NOR SR latch: 10 set, 01 reset, 00 memory, 11 invalid. <b>3 valid</b>.', 'The NAND latch is the opposite: active-LOW.', 'D latch: CLK = 1 transparent, CLK = 0 opaque.', 'A D flip-flop is two D latches; it changes <b>only</b> at the rising edge.', 'Triangle: edge. Bubble: the falling one.', 'JK at 11 <b>toggles</b>: D = JQ′ + K′Q.', 'T: 0 holds, 1 toggles ‡.', 'D from JK: J = D, K = D′. T from JK: J = K = T.', 'Waveforms: write your assumption, read only at the edges.']} />`, t('Bullet points', 'الخلاصة')),
        END(t('Now your circuits have a past', 'دواير ليها ماضي'), t('One flip-flop keeps one bit. In Lecture 9 we put them in a row, and they start to shift and to count.', 'الـ flip-flop الواحد بيحفظ bit واحدة. في المحاضرة 9 هنحطهم في صف، وهيبدأوا يزحلقوا ويعدوا.'))
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
