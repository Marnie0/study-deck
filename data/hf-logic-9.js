// Head First chapter for Logic Design Lecture 9 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Registers and counters, CMOS and TTL: shift registers, serial and parallel data movement, Moore and Mealy machines, asynchronous and synchronous counters, the comparison of TTL and CMOS,
// logic levels, noise margin, power, delay, fan-out, and what is inside the gates. Every fact and example comes from the lecture's notes (‡ = not on the slides). Registers, counts, margins and powers are computed here.
(function () {
  const H = window.HF; H.chapters.logic = H.chapters.logic || {};
  const { html, T, useState, useEffect } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-logic9')) {
    const s = document.createElement('style'); s.id = 'hf-css-logic9';
    s.textContent = `
.hfb .hf-logic9-ex{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 10px 7px; background:var(--paper); }
.hfb .hf-logic9-ex.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 26%, transparent); }
.hfb .hf-logic9-ex > b.t{ display:block; font:800 14px/1.3 var(--body); color:var(--hf-k); margin-bottom:3px; }
.hfb .hf-logic9-ex > p{ margin:0; font-size:14.2px; line-height:1.42; color:var(--ink); } .hf-ar .hf-logic9-ex > p, .hf-ar .hf-logic9-ex > b.t{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-logic9-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; direction:ltr; }
.hfb .hf-logic9-tb > span{ padding:3px 8px; font-size:13.8px; line-height:1.35; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; display:flex; align-items:center; }
.hfb .hf-logic9-tb > span.h{ font:800 13.2px/1.25 var(--body); background:var(--hf-line); color:var(--paper); border-top:0; }
.hfb .hf-logic9-tb > span.k{ background:var(--hf-grey); font-weight:700; } .hfb .hf-logic9-tb.m > span:not(.h){ font-family:var(--mono); justify-content:center; padding:2px 4px; } .hfb .hf-logic9-tb.m > span.h{ justify-content:center; text-align:center; padding:3px 3px; }
.hf-ar .hf-logic9-tb:not(.m) > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-logic9-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; counter-reset:c9; }
.hfb .hf-logic9-ol li{ position:relative; padding-left:27px; font-size:14.4px; line-height:1.4; color:var(--ink); counter-increment:c9; }
.hfb .hf-logic9-ol li::before{ content:counter(c9); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-logic9-ol li{ padding-left:0; padding-right:27px; line-height:1.58; font-family:"IBM Plex Sans Arabic", var(--body); } .hf-ar .hf-logic9-ol li::before{ left:auto; right:0; top:2px; }
.hfb .hf-logic9-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-logic9-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); min-width:0; }
.hfb .hf-logic9-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--hf-k); } .hfb .hf-logic9-two p{ margin:0; font-size:14px; line-height:1.36; color:var(--ink); } .hf-ar .hf-logic9-two p{ font-size:13.6px; line-height:1.55; }
.hfb .hf-logic9-big{ margin:0; text-align:center; direction:ltr; font:700 17px/1.45 var(--mono); color:var(--ink); background:var(--hf-grey); border-radius:7px; padding:6px 6px; } .hfb .hf-logic9-big small{ font:500 13px var(--body); color:var(--graphite); }
.hfb .hf-logic9-dr{ border:2px solid var(--hf-line); border-radius:8px; padding:9px; display:grid; gap:9px; background:var(--paper); }
.hfb .hf-logic9-tabs{ display:flex; gap:4px; direction:ltr; } .hfb .hf-logic9-tabs button{ flex:1 1 0; font:700 13.5px/1 var(--body); min-width:0; padding:0; min-height:30px; border-radius:5px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-logic9-tabs button.ok{ border-color:var(--ok); color:var(--ok); } .hfb .hf-logic9-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-logic9-dr p{ margin:0; font:600 14.5px/1.4 var(--body); color:var(--ink); min-height:40px; } .hf-ar .hf-logic9-dr p{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; min-height:45px; } .hfb .hf-logic9-dr p.f{ font-weight:500; padding:0 9px; border-inline-start:3px solid var(--hf-k); }
.hfb .hf-logic9-bits{ display:grid; justify-content:center; gap:5px; direction:ltr; } .hfb .hf-logic9-bits button{ height:38px; padding:0; font:700 18px/1 var(--mono); border-radius:6px; border:1.6px solid var(--hf-line); background:var(--paper); color:var(--ink); cursor:pointer; } .hfb .hf-logic9-bits button.on{ background:color-mix(in srgb, var(--hf-k) 22%, var(--paper)); border-color:var(--hf-k); }
.hfb .hf-logic9-dw{ direction:ltr; } .hfb .hf-logic9-dw .lok-svg{ --lok-k:var(--hf-k); }
.hfb .hf-logic9-dw .lok-svg.half{ max-width:none; } .hfb .hf-logic9-row{ display:grid; grid-template-columns:1fr 1fr; gap:8px; align-items:start; direction:ltr; }
.hfb .hf-logic9-ch{ display:grid; gap:5px; direction:ltr; } .hfb .hf-logic9-ch button{ min-width:0; font:700 13.5px/1.15 var(--body); min-height:34px; padding:3px 4px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-logic9-ch button.on{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); } .hfb .hf-logic9-ch button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); } .hfb .hf-logic9-ch button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 11%, var(--paper)); }
.hfb .hf-logic9-rp{ display:grid; gap:8px; direction:ltr; } .hfb .hf-logic9-rp .q{ margin:0 0 3px; font:600 13.8px/1.35 var(--body); color:var(--ink); } .hfb .hf-logic9-rp .q small{ font:600 12.5px/1 var(--body); color:var(--graphite); }
.hfb .hf-logic9-rp .w{ margin:0; min-height:52px; border-left:3px solid var(--hf-k); padding-left:9px; font-size:13.5px; line-height:1.36; color:var(--ink); }
.hf-ar .hf-logic9-rp .w[dir=rtl]{ border-left:0; padding-left:0; border-right:3px solid var(--hf-k); padding-right:9px; font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-logic9-an{ margin:0; font-size:14px; line-height:1.42; color:var(--ink); } .hf-ar .hf-logic9-an{ font-family:"IBM Plex Sans Arabic", var(--body); font-size:13.8px; line-height:1.58; }
.hf-ar .hf-logic9-tb:not(.m) > span{ direction:rtl; }
.hfb .hf-logic9-tm{ display:grid; gap:3px; }`;
    document.head.appendChild(s);
  }

  // small helpers: every bit pattern in this chapter is made from its number
  const L = s => `<bdi dir="ltr" style="white-space:nowrap">${s}</bdi>`;
  const B = (v, n) => (n ? ((v % 2 ** n) + 2 ** n) % 2 ** n : v).toString(2).padStart(n || 1, '0');
  const g4 = s => s.replace(/(.)(?=(.{4})+$)/g, '$1 ');

  const TB = ({ cols, rows, head = true, m }) => html`<div className=${'hf-logic9-tb hf-in' + (m ? ' m' : '')} style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(String(c))}</span>`))}</div>`;
  const OL = ({ items }) => html`<ol className="hf-logic9-ol hf-in">${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
  const Ex = ({ t, k, children }) => html`<div className=${'hf-logic9-ex hf-in' + (k ? ' k' : '')}>${t && html`<b className="t">${T(t)}</b>`}${children}</div>`;
  const Two = ({ a, b }) => html`<div className="hf-logic9-two hf-in">${[a, b].map((x, i) => html`<div key=${i}><b className="t">${T(x[0])}</b><p>${T(x[1])}</p></div>`)}</div>`;
  const Big = ({ children }) => html`<p className="hf-logic9-big hf-in">${children}</p>`;
  const An = ({ children }) => html`<p className="hf-logic9-an">${T(children)}</p>`;
  const arr = x => Array.isArray(x) ? x : [x];
  // the drawing kit (LOKIT) comes with the visuals: wait for it, and ask for it when no visual was opened yet
  function Draw({ f }) { const kit = H.K.useKit(), [, tick] = useState(0);
    useEffect(() => { if (window.LOKIT) return; const id = setInterval(() => { if (window.LOKIT) { clearInterval(id); tick(1); } }, 120); return () => clearInterval(id); }, []);
    return html`<div className="hf-logic9-dw hf-in">${window.LOKIT ? f(window.LOKIT) : html`<div style=${{ display: 'none' }}><${kit.FigBlock} name="lo-shift" nosave=${true} /></div>`}</div>`; }
  // numbered little questions: a picture or a sentence, a row of choices, and the reason. items: { show, a, w:[en, ar] }
  function Game({ id, items, choices, cols, ask }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id + ':k', 0), [pick, setPick] = H.K.useSlot(id, {}), s = items[k], p = pick[k], right = items.filter((x, j) => pick[j] === x.a).length, C = s.c || choices, some = Object.keys(pick).length > 0;
    return html`<div className="hf-logic9-dr hf-in"><div className="hf-logic9-tabs" role="group" aria-label="Questions">${items.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${pick[j] === undefined ? '' : pick[j] === x.a ? 'ok' : 'no'} onClick=${() => setK(j)}>${j + 1}</button>`)}</div>
      ${typeof s.show === 'function' ? s.show(p !== undefined) : html`<p>${T(arr(s.show)[ar && arr(s.show).length > 1 ? 1 : 0])}</p>`}
      <div className="hf-logic9-ch" style=${{ gridTemplateColumns: `repeat(${cols || C.length}, minmax(0,1fr))` }}>${C.map((c, j) => html`<button key=${j} className=${p === undefined ? '' : j === s.a ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p === undefined && setPick(Object.assign({}, pick, { [k]: j }))}>${T(Array.isArray(c) ? c[ar ? 1 : 0] : c)}</button>`)}</div>
      <p className="f">${p === undefined ? (ask ? T(ask[ar ? 1 : 0]) : ar ? 'اختار إجابة.' : 'Pick an answer.') : html`${p === s.a ? (ar ? 'صح! ' : 'Right! ') : (ar ? 'مش دي. ' : 'Not that one. ')}${T(s.w[ar ? 1 : 0])}`}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setK((k + 1) % items.length)}>${ar ? 'اللي بعده' : 'Next'}</button>${some && html`<span className="hf-score"><bdi dir="ltr">${right} / ${items.length}</bdi></span>`}${some && html`<button className="hf-btn" onClick=${() => { setPick({}); setK(0); }}>${ar ? 'امسح' : 'Clear'}</button>`}</div></div>`;
  }

  // set the bits yourself. items: { q:[en, ar], n: bits, a: right pattern, why:[en, ar] }
  function Drill({ id, items }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id + ':k', 0), [st, setSt] = H.K.useSlot(id, {}), it = items[k], n = it.a.length, cur = st[k] || { b: '0'.repeat(n), c: 0 }, ok = cur.b === it.a;
    const put = o => setSt(Object.assign({}, st, { [k]: Object.assign({}, cur, o) })), per = n > 8 ? n / 2 : n;
    return html`<div className="hf-logic9-dr hf-in"><div className="hf-logic9-tabs" role="group" aria-label="Questions">${items.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${st[j] && st[j].c && st[j].b === x.a ? 'ok' : ''} onClick=${() => setK(j)}>${j + 1}</button>`)}</div>
      <p>${T(it.q[ar ? 1 : 0])}</p>
      <div className="hf-logic9-bits" style=${{ gridTemplateColumns: `repeat(${per}, ${per > 6 ? 31 : 38}px)` }}>${[...cur.b].map((x, j) => html`<button key=${j} className=${x === '1' ? 'on' : ''} aria-label=${'Bit ' + (j + 1) + ': ' + x} onClick=${() => put({ b: cur.b.slice(0, j) + (1 - x) + cur.b.slice(j + 1), c: 0 })}>${x}</button>`)}</div>
      <div className="hf-row"><button className="hf-btn solid" onClick=${() => put({ c: 1 })}>${ar ? 'صحّح' : 'Check'}</button><button className="hf-btn" onClick=${() => put({ b: it.a, c: 1 })}>${ar ? 'ورّيني' : 'Show me'}</button><button className="hf-btn" onClick=${() => setK((k + 1) % items.length)}>${ar ? 'اللي بعده' : 'Next'}</button></div>
      <p className="f">${cur.c ? html`${ok ? (ar ? 'صح! ' : 'Right! ') : (ar ? 'لسه. جرب تاني، أو دوس ورّيني.' : 'Not yet. Try again, or tap Show me.')}${ok && T(it.why[ar ? 1 : 0])}` : ar ? 'دوس على كل bit عشان تغيّره.' : 'Tap a bit to change it.'}</p></div>`;
  }

  // several short questions of the doctors on one page: each is answered alone, the reason of the last tap is below
  const srcOf = s => String(s).replace(/<[^>]+>/g, '').replace(/Exam /g, '').replace(/(Summer )?Summer course/g, 'Summer').replace(/First term, first level/g, 'T1 (level 1)').replace(/First term, second level/g, 'T1 (level 2)').replace(/First term, English program/g, 'T1 English').replace(/First term/g, 'T1').replace(/Second term/g, 'T2').replace(/, 20/g, ' · 20');
  function Rapid({ id, qs, cols = 2 }) {
    const ar = useAr(), [p, setP] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null), why = last == null ? null : ar && qs[last][1] ? qs[last][1][p[last]] : qs[last][0].o[p[last]][1];
    return html`<div className="hf-logic9-rp hf-in">${qs.map(([q], i) => html`<div key=${i}><p className="q">${T((i + 1) + '. ' + q.q)} ${q.src && html`<small>${srcOf(q.src)}</small>`}</p>
        <div className="hf-logic9-ch" style=${{ gridTemplateColumns: `repeat(${q.o.length === 2 ? 2 : arr(cols)[i] || arr(cols)[0]}, minmax(0,1fr))` }}>${q.o.map((o, j) => html`<button key=${j} className=${p[i] == null ? '' : j === q.a ? 'ok' : j === p[i] ? 'no' : ''} aria-pressed=${String(p[i] === j)} onClick=${() => { if (p[i] == null) setP(Object.assign({}, p, { [i]: j })); setLast(i); }}>${T(o[0])}</button>`)}</div></div>`)}
      <p className="w" dir=${ar ? 'rtl' : 'ltr'}>${why ? T((ar ? 'سؤال ' : 'Question ') + (last + 1) + ': ' + why) : ar ? 'اختار إجابة، والسبب هيظهر هنا.' : 'Pick an answer and the reason appears here.'}</p></div>`;
  }

  const bin = (n, w) => n.toString(2).padStart(w, '0'), r2 = x => Math.round(x * 100) / 100;
  // register moves on a string of bits, left bit first: right/left shift with a new bit, rotate right/left
  const mv = { R: (r, x) => x + r.slice(0, -1), L: (r, x) => r.slice(1) + x, rr: r => r.slice(-1) + r.slice(0, -1), rl: r => r.slice(1) + r[0] };
  const load = (dir, bits, r) => bits.reduce((a, x) => a.concat([mv[dir](a[a.length - 1], x)]), [r || '0'.repeat(bits.length)]);
  // logic levels of the lecture's table: [VIL max, VIH min, VOL max, VOH min]
  const LV = { '5 V CMOS': [1.5, 3.5, .33, 4.4], '3.3 V CMOS': [.8, 2, .4, 2.4], TTL: [.8, 2, .4, 2.4] }, VNH = f => r2(LV[f][3] - LV[f][1]), VNL = f => r2(LV[f][0] - LV[f][2]);
  const cntRows = n => [0, ...Array.from({ length: 1 << n }, (_, i) => i + 1)].map(p => [p === 0 ? 'start' : p === (1 << n) ? p + ' (recycles)' : p, ...bin(p % (1 << n), n)]);

  // the states of a counter on a ring; one pulse is one step
  function Ring({ id = 'ring', n = 3 }) { const ar = useAr(), N = 1 << n, [p, set] = H.K.useSlot(id, 0), s = p % N, C = i => [155 + 104 * Math.sin(i / N * 2 * Math.PI), 96 - 74 * Math.cos(i / N * 2 * Math.PI)];
    return html`<div className="hf-logic9-dr hf-in"><${Draw} f=${K => html`<${K.Svg} w=${310} h=${192} label=${`State ring, state ${bin(s, n)}`}>${Array.from({ length: N }, (_, i) => { const [x1, y1] = C(i), [x2, y2] = C(i + 1), dx = x2 - x1, dy = y2 - y1, d = Math.hypot(dx, dy), u = dx / d, v = dy / d, tr = t => 1 / Math.max(Math.abs(u) / 25, Math.abs(v) / 15) + t, a = [x1 + u * tr(2), y1 + v * tr(2)], b = [x2 - u * tr(4), y2 - v * tr(4)];
          return html`<g key=${i}><path className="lok-w lok-0" d=${`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`} /><path className="lok-du" d=${`M${b[0] + u * 3} ${b[1] + v * 3}L${b[0] - u * 6 - v * 4.5} ${b[1] - v * 6 + u * 4.5}L${b[0] - u * 6 + v * 4.5} ${b[1] - v * 6 - u * 4.5}z`} /></g>`; })}
          ${Array.from({ length: N }, (_, i) => { const [x, y] = C(i); return html`<g key=${'s' + i}><rect x=${x - 23} y=${y - 13} width="46" height="26" rx="13" className=${'lok-bx' + (i === s ? ' lok-hot' : '')} /><${K.Txt} x=${x} y=${y + 5} c=${i === s ? 'lok-hk' : ''}>${bin(i, n)}</${K.Txt}></g>`; })}<${K.Txt} x=${155} y=${92}>${p} ${p === 1 ? 'pulse' : 'pulses'}</${K.Txt}><${K.Txt} x=${155} y=${112} c="lok-hk">${bin(s, n)} = ${s}</${K.Txt}></${K.Svg}>`} />
      <div className="hf-logic9-ch" style=${{ gridTemplateColumns: '1fr 1fr 1fr' }}><button onClick=${() => set((p + 1) % 100)}>${ar ? 'pulse +1' : '+1 pulse'}</button><button onClick=${() => set((p + 5) % 100)}>+5</button><button onClick=${() => set(0)}>${ar ? 'صفّر' : 'reset'}</button></div></div>`; }
  // a gate as a black box with its delays: input, output of an inverter
  const Delay = () => html`<${Draw} f=${K => html`<div><${K.Timing} n=${10} w=${310} rh=${44} lab=${46} rows=${[{ t: 'in', tr: [[0, 0], [2, 1], [6, 0]] }, { t: 'out', tr: [[0, 1], [3, 0], [7.4, 1]], c: 'var(--ok)' }]} marks=${[2, 3, 6, 7.4]} tl=${[[2.5, 'tPHL'], [6.7, 'tPLH']]} label="Input and output of an inverter with its delays" /></div>`} />`;
  // a 4-bit register as cells
  const Cells = ({ r, cap }) => html`<${Draw} f=${K => html`<${K.Svg} w=${310} h=${96} label=${`4-bit register, ${r}`}>${[...r].map((b, i) => html`<g key=${i}><${K.Block} x=${70 + i * 44} y=${30} w=${40} h=${36} title=${b} stub=${0} />${i < 3 && html`<path className="lok-du" d=${`M${114 + i * 44} 48l-5 -4v8z`} />`}<${K.Wire} pts=${[[90 + i * 44, 30], [90 + i * 44, 19]]} /><${K.Wire} pts=${[[90 + i * 44, 66], [90 + i * 44, 77]]} /><${K.Txt} x=${90 + i * 44} y=${14} s=${14}>Q${3 - i}</${K.Txt}><${K.Txt} x=${90 + i * 44} y=${92} s=${14}>D${3 - i}</${K.Txt}></g>`)}
      <${K.Wire} pts=${[[44, 48], [70, 48]]} /><${K.Wire} pts=${[[242, 48], [266, 48]]} /><${K.Txt} x=${40} y=${43} a="end" s=${14}>serial</${K.Txt}><${K.Txt} x=${40} y=${59} a="end" s=${14}>in</${K.Txt}><${K.Txt} x=${270} y=${43} a="start" s=${14}>serial</${K.Txt}><${K.Txt} x=${270} y=${59} a="start" s=${14}>out</${K.Txt}></${K.Svg}>`} />`;
  H.chapters.logic[9] = {
    title: 'Registers, Counters, CMOS and TTL', kicker: 'Chapter 9', run: 'registers, counters, technologies',
    ar: { title: 'الـ registers والـ counters والـ CMOS والـ TTL', kicker: 'الفصل 9', run: 'تخزن وتعد، ومن جوه البوابة' },
    pages(K, kit) {
      const { H1, H2, H3, P, Hand, Def, Box, Dumb, Bullets, Talk, Interview, Fireside, Chat, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 9), arL = (window.AR && window.AR.logic && window.AR.logic.lectures && window.AR.logic.lectures[9]) || {};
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
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [9], t: Date.now() } }}>${t('Take the Lecture 9 quiz', 'حل كويز المحاضرة 9')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 9, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 9, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`);
      const fromSrc = t('Lectures and book', 'من المحاضرة والكتاب'), PRAC = t('Practice questions', 'أسئلة تدريب');
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('Four people stand in a row, each holding one card. When you clap, everybody passes the card to the person on the right. After four claps, where is the first card?', 'أربعة واقفين في صف وكل واحد ماسك كارت. كل ما تسقف، كل واحد يدي الكارت للي على يمينه. بعد أربع سقفات، أول كارت راح فين؟')}</${Box}>
          ${S('It left the row. And if new cards enter from the left, the row is now full of the <b>new</b> ones. The clap is the <b>clock</b>. (Our analogy.)', 'خرج من الصف. ولو فيه كروت جديدة بتدخل من الشمال، يبقى الصف كله بقى كروت <b>جديدة</b>. والسقفة هي الـ <b>clock</b>. (تشبيه من عندنا.)')}
          ${HOW}
          <${Grow} />
          <${Hand}>${t('From Lecture 8: a flip-flop looks at its input only at the clock edge.', 'من المحاضرة 8: الـ flip-flop بيبص على مدخله عند حافة الـ clock بس.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">9</span><span className="t">${A ? html`الفصل التاسع<br/>من الـ register للترانزستور` : html`Chapter nine<br/>From registers to transistors`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Flip-Flops in a Row', 'الـ flip-flops في صف')}</${H1}></div>
          <${Talk} who="mem">${X('One flip-flop keeps one bit. I need eight.', 'الـ flip-flop الواحد بيحفظ bit واحدة. وأنا محتاج تمانية.')}</${Talk}>
          <${Talk} who="dev" flip=${true}>${X('Then take eight flip-flops. That is a <b>register</b>.', 'يبقى خد تمانية flip-flops. وده اسمه <b>register</b>.')}</${Talk}>
          <${P}>${X('Two stories in this chapter. First: flip-flops that <b>store, shift and count</b>. Second: what the gates are made of, <b>CMOS or TTL</b>. The second one is the exam’s favourite.', 'في الفصل ده حكايتين. الأولى: flip-flops <b>بتخزن وتزحلق وتعد</b>. والتانية: البوابات معمولة من إيه، <b>CMOS ولا TTL</b>. والتانية هي حبيبة الامتحان.')}</${P}>`, t('Shift registers', 'الـ shift registers')),

        page(html`
          <${H1}>${t('Store it, move it', 'خزّن وحرّك')}</${H1}>
          <${Def}>${X('<b>Shift registers consist of arrangements of flip-flops</b> and are important in applications involving the <b>storage and transfer of data</b> in a digital system.', 'الـ <b>shift registers متكونة من flip-flops مترتبة مع بعض</b>، ومهمة في التطبيقات اللي فيها <b>تخزين ونقل بيانات</b> جوه النظام.')}</${Def}>
          <${Two} a=${A ? ['الأولى: تخزين', 'الـ <b>data storage</b>: بيحتفظ بالـ bits.'] : ['1. Data storage', 'it keeps the bits.']} b=${A ? ['التانية: تحريك', 'الـ <b>data movement</b>: بينقل الـ bits.'] : ['2. Data movement', 'it moves the bits.']} />
          ${S('These are the <b>two basic functions</b> of a register. The slide lists: shift register: parallel; serial; data storage (serial and parallel).', 'دول <b>الوظيفتين الأساسيتين</b> لأي register. والسلايد كاتبة: shift register: parallel، و serial، و data storage بالطريقتين.')}
          <${UL} items=${A ? ['<b>إزاي flip-flop بيخزن 1؟</b> حط 1 على D واديله clock pulse فيبقى SET. شيل الـ 1 من المدخل، و<b>يفضل SET</b>.', 'والصفر بنفس الطريقة: بيبقى RESET ويفضل كده.'] : ['<b>How does a flip-flop store a 1?</b> Put 1 on D and give a clock pulse: it is SET. Remove the 1, and it <b>remains SET</b>.', 'A 0 is stored in the same way, by resetting it.']} />`),
        page(html`
          <${H2}>${t('How much can it hold?', 'بيشيل قد إيه؟')}</${H2}>
          <${Def}>${X('<b>Storage capacity</b> is the total number of bits a register can retain. Each <b>stage</b> is one flip-flop and stores one bit.', 'الـ <b>storage capacity</b> هي عدد الـ bits اللي الـ register يقدر يحتفظ بيها. وكل <b>stage</b> هي flip-flop واحد بيخزن bit واحدة.')}</${Def}>
          <${Big}>${t('4-bit register = 4 flip-flops', 'الـ 4-bit register فيه 4 flip-flops')}</${Big}>
          ${S('Unlike a counter, a register has <b>no specified sequence of states</b> (except in very specialized applications). It only stores and shifts the data that come from outside.', 'على عكس الـ counter، الـ register <b>ملوش ترتيب حالات محدد</b> (إلا في تطبيقات خاصة جدًا). هو بس بيخزن ويزحلق البيانات اللي جاياله من بره.')}
          ${exam(rq('r-reg', 2, /^Shift registers consist of/))}`),
        page(html`<${Box} kind="pencil" title=${PRAC}>${own('o-reg', [2, 1], /^A register, like a counter/, /^The two basic functions of a register/)}</${Box}>`),

        page(html`
          <${H1}>${t('One by one, or all together', 'واحدة واحدة، ولا كله مع بعض')}</${H1}>
          <${Cells} r="1011" />
          <${Two} a=${['Serial', A ? 'الـ bits تدخل أو تخرج <b>واحدة واحدة على خط واحد</b>، bit مع كل pulse.' : 'bits enter or leave <b>one at a time on one line</b>, one bit for each clock pulse.']} b=${['Parallel', A ? 'كل الـ bits تدخل أو تخرج <b>مرة واحدة</b>، وكل bit ليها خط.' : 'all bits enter or leave <b>at once</b>, on one line for each bit.']} />
          ${S('In the slide figure the serial input enters on the left and the serial output leaves on the right. D3 to D0 come from below, Q3 to Q0 leave from above. Q3 is the <b>MSB</b>, Q0 the <b>LSB</b>.', 'في رسمة السلايد الـ serial input داخل من الشمال والـ serial output خارج من اليمين. ومن D3 لـ D0 جايين من تحت، ومن Q3 لـ Q0 طالعين لفوق. الـ Q3 هو الـ <b>MSB</b> والـ Q0 هو الـ <b>LSB</b>.')}
          <${Hand}>${t('A queue at one door, or four doors open at once (our picture).', 'طابور على باب واحد، أو أربع أبواب مفتوحة مع بعض (من عندنا).')}</${Hand}>`, t('Serial and parallel', 'الـ serial والـ parallel')),
        page(html`
          <${H2}>${t('Seven ways to move data', 'سبع طرق لتحريك البيانات')}</${H2}>
          <${TB} cols="1.35fr 1fr 1fr" rows=${A ? [['النوع', 'تدخل', 'تخرج'], ['serial in / shift right / serial out', 'خط، من الشمال', 'خط، من اليمين'], ['serial in / shift left / serial out', 'خط، من اليمين', 'خط، من الشمال'], ['parallel in / serial out', 'كله مع بعض', 'خط واحد'], ['serial in / parallel out', 'خط واحد', 'كله مع بعض'], ['parallel in / parallel out', 'كله مع بعض', 'كله مع بعض'], ['rotate right', 'اليمين يرجع للشمال', 'بتلف'], ['rotate left', 'الشمال يرجع لليمين', 'بتلف']] : [['Type', 'Data in', 'Data out'], ['serial in / shift right / serial out', 'one line, left', 'one line, right'], ['serial in / shift left / serial out', 'one line, right', 'one line, left'], ['parallel in / serial out', 'all together', 'one line'], ['serial in / parallel out', 'one line', 'all together'], ['parallel in / parallel out', 'all together', 'all together'], ['rotate right', 'right end goes to the left', '(circulates)'], ['rotate left', 'left end goes to the right', '(circulates)']]} />
          ${S('In a <b>rotate</b> the bit that leaves one end comes back at the other end. Nothing is lost.', 'في الـ <b>rotate</b> الـ bit اللي بتخرج من ناحية بترجع من التانية. مفيش حاجة بتضيع.')}`),
        page(html`
          <${H2}>${t('Worked example: 1, 0, 1, 1 go in', 'مثال محلول: ندخل 1 و 0 و 1 و 1')}</${H2}>
          ${S('Serial in, shift right. The register starts at 0000.', 'النوع serial in, shift right. والـ register بادئ بـ 0000.')}
          <${TB} m=${true} cols="1fr 1fr 1.6fr" rows=${[['pulse', 'bit in', 'register']].concat(load('R', ['1', '0', '1', '1']).map((r, i) => [i || 'start', i ? '1011'[i - 1] : '', [...r].join(' ')]))} />
          ${S('After 4 pulses all 4 bits are inside. The <b>first</b> bit is now at the <b>right</b> end.', 'بعد 4 pulses الأربع bits بقوا جوه. و<b>أول</b> bit بقت على <b>اليمين</b> خالص.')}
          <${Box} kind="watch">${S('The answer is <b>1101</b>, not 1011. The order looks reversed because the first bit travels the farthest.', 'الإجابة <b>1101</b> مش 1011. شكله مقلوب لأن أول bit مشيت أبعد.')}</${Box}>
          <${Big}><small>${X('4-bit serial load: 4 pulses<br/>Parallel load: 1 pulse', 'تحميل serial: 4 pulses<br/>تحميل parallel: واحدة بس')}</small></${Big}>`),
        fig('lo-shift', 'You are the clock', 'إنت الـ clock'),
        page(html`
          <${Box} kind="pencil">${S('Give the new content after <b>one</b> pulse, from left to right.', 'هات المحتوى الجديد بعد pulse <b>واحدة</b>، من الشمال لليمين.')}
          <${Gap} h=${6} /><${Drill} id="d-sh" items=${[['1011', 'rr'], ['1000', 'R', '1'], ['0110', 'L', '1'], ['1000', 'rl'], ['1101', 'R', '0']].map(([r, k, x]) => { const n = mv[k](r, x), nm = { rr: 'rotate right', rl: 'rotate left', R: 'shift right', L: 'shift left' }[k]; return { q: [`${r}, <b>${nm}</b>${x ? `, bit in = ${x}` : ''}`, `المحتوى ${L(r)}، والعملية <b>${nm}</b>${x ? `، والـ bit الداخلة ${x}` : ''}`], a: n, why: [x ? `The ${x} enters on the ${k === 'R' ? 'left' : 'right'}: ${n}.` : `The ${k === 'rr' ? 'right' : 'left'} bit comes back at the other end: ${n}.`, x ? `الـ ${x} دخلت من ${k === 'R' ? 'الشمال' : 'اليمين'}: ${L(n)}.` : `الـ bit اللي على ${k === 'rr' ? 'اليمين' : 'الشمال'} رجعت من الناحية التانية: ${L(n)}.`] }; })} /></${Box}>`),
        page(html`<${Box} kind="pencil" title=${PRAC}>${own('o-sh', [1, 2], /^How many flip-flops does an 8-bit/, /^A 4-bit register shifts right with serial/)}</${Box}>`),
        page(html`<${Box} kind="pencil" title=${PRAC}>${own('o-sh2', [2, 1], /^The register 1011 is rotated right/, /^Which data movement needs the fewest/)}</${Box}>`),
        page(html`
          <${H1}>${t('Machines with a plan', 'مكن ماشي بخطة')}</${H1}>
          <${Def}>${X('A <b>state machine</b> is a sequential circuit having a limited (finite) number of states occurring in a prescribed order.', 'الـ <b>state machine</b> هي sequential circuit ليها عدد محدود من الحالات، وبتيجي بترتيب محدد.')}</${Def}>
          ${S('A <b>counter</b> is an example. Its number of states is called the <b>modulus</b>.', 'الـ <b>counter</b> مثال عليها. وعدد حالاته اسمه الـ <b>modulus</b>.')}
          <${Two} a=${['Moore', A ? 'المخارج معتمدة على الـ <b>present state بس</b>.' : 'outputs depend <b>only on the internal present state</b>.']} b=${['Mealy', A ? 'المخارج معتمدة على الـ <b>present state والمدخلات</b> مع بعض.' : 'outputs depend on <b>both the present state and the inputs</b>.']} />
          <${UL} items=${A ? ['الاتنين فيهم combinational logic و memory، والـ present state بترجع للـ logic. والـ clock <b>مش</b> محسوب controlling input.', 'في الرسم: مخارج Moore طالعة من ناحية الـ <b>memory</b>، ومخارج Mealy طالعة من الـ <b>combinational logic</b> اللي داخلها المدخلات.'] : ['Both have combinational logic and memory (flip-flops); the present state returns to the logic. The clock is <b>not</b> considered a controlling input.', 'In the figures: Moore outputs come from the <b>memory</b> side. Mealy outputs come from the <b>combinational logic</b>, which also receives the inputs.']} />`, t('Moore and Mealy', 'الـ Moore والـ Mealy')),
        page(html`
          <${H2}>${t('Tablets in a bottle', 'أقراص في إزازة')}</${H2}>
          <${Ex} k=${true} t=${t('Moore: 25 tablets, always', 'مثال Moore: 25 قرص دايمًا')}><${An}>${t('A <b>modulus-26</b> binary counter, states 0 to 25. One tablet for each clock pulse. State 25 (11001) is decoded and stops the flow. Then the counter recycles to 0 and waits for the next bottle.', 'عداد <b>modulus-26</b>، حالاته من 0 لـ 25. قرص مع كل pulse. الحالة 25 (11001) بتتعرف وتوقف الأقراص. وبعدها العداد يرجع لصفر ويستنى الإزازة الجاية.')}</${An}></${Ex}>
          <${Ex} k=${true} t=${t('Mealy: 25, 50 or 100 tablets', 'مثال Mealy: 25 أو 50 أو 100 قرص')}><${An}>${t('The same system with three bottle sizes. The <b>modulus-select inputs</b> choose the final count. So the output depends on the state <b>and</b> on the inputs.', 'نفس النظام بتلات أحجام إزايز. مداخل الـ <b>modulus-select</b> بتختار العدد النهائي. فالخرج معتمد على الـ state <b>ومعاها</b> المدخلات.')}</${An}></${Ex}>
          <${Box} kind="brain">${S('25 tablets. Why modulus <b>26</b>?', 'الأقراص 25. ليه الـ modulus <b>26</b>؟')}<${Gap} h=${4} /><${Reveal} id="b-26">${S('Because 0 is a state too: 0, 1, ..., 25 is 26 states. Five flip-flops are enough, since 2⁵ = 32.', 'لأن الصفر كمان حالة: من 0 لـ 25 فيه 26 حالة. وخمس flip-flops كفاية، لأن ' + L('2⁵ = 32') + '.')}</${Reveal}></${Box}>`),
        fig('lo-moore', 'Fill a bottle, then change its size', 'املا الإزازة وبعدين غيّر حجمها'),
        page(html`<${Box} kind="pencil" title=${PRAC}>${own('o-mm', [2, 1], /^In a Mealy machine the outputs depend on/, /^The modulus-26 counter of the tablet machine/)}</${Box}>`),

        page(html`
          <${H1}>${t('Pass it on: the asynchronous counter', 'سلّم اللي بعدك: الـ asynchronous counter')}</${H1}>
          <${Def}>${X('<b>Asynchronous</b> events do not have a fixed time relationship with each other. In an <b>asynchronous counter</b> the flip-flops do not change states at exactly the same time, because they <b>do not have a common clock pulse</b>.', 'كلمة <b>asynchronous</b> يعني أحداث مفيش بينها علاقة زمن ثابتة. وفي الـ <b>asynchronous counter</b> الـ flip-flops مش بتغير حالتها في نفس اللحظة بالظبط، لأن <b>مفيش clock pulse مشتركة</b>.')}</${Def}>
          <${OL} items=${A ? ['اتنين D flip-flops، وكل واحد متوصل <b>toggle</b>: ' + L('D = Q′') + '.', 'الـ CLK واصل لـ <b>FF0 بس</b>، وهو الـ LSB.', 'الـ FF1 الـ clock بتاعه هو <b>' + L('Q0′') + '</b>، الخرج المعكوس بتاع FF0.'] : ['Two D flip-flops, each connected for <b>toggle</b> operation: D = Q′.', 'CLK goes <b>only to FF0</b>, the LSB.', 'FF1 is clocked by <b>Q0′</b>, the complement output of FF0.']} />
          ${S('FF0 toggles at every rising edge of CLK. FF1 toggles only when Q0′ goes HIGH, that is when <b>Q0 goes from 1 to 0</b>.', 'الـ FF0 بيقلب مع كل rising edge. والـ FF1 بيقلب بس لما ' + L('Q0′') + ' تطلع، يعني لما <b>الـ Q0 تنزل من 1 لـ 0</b>.')}
          <${Hand}>${t('Like dominoes: each one pushes the next (our picture).', 'زي الدومينو: كل واحد يزق اللي بعده (من عندنا).')}</${Hand}>`, t('Asynchronous counters', 'الـ asynchronous counters')),
        page(html`
          <${H2}>${t('Trace it from 00', 'تابعه من 00')}</${H2}>
          <${TB} m=${true} cols="1.6fr 1fr 1fr" rows=${[['pulse', 'Q1', 'Q0']].concat(cntRows(2))} />
          <${UL} items=${A ? ['في pulse 1: الـ Q0 بقت 1، والـ Q1 فضلت 0.', 'في pulse 2: الـ Q0 <b>نزلت</b>، فالـ Q1 بقت 1.', 'في pulse 3: الـ Q0 بقت 1، والـ Q1 فضلت 1.', 'في pulse 4: الـ Q0 نزلت، فالـ Q1 نزلت: رجعنا لـ 00.'] : ['Pulse 1: Q0 = 1, Q1 stays 0.', 'Pulse 2: Q0 <b>falls</b>, so Q1 = 1.', 'Pulse 3: Q0 = 1, Q1 stays 1.', 'Pulse 4: Q0 falls, so Q1 falls: back to 00.']} />
          ${S('Two flip-flops give 2² = 4 states. On the fourth pulse the counter <b>recycles</b>: the transition from the final state back to the original state.', 'اتنين flip-flops يدوا ' + L('2² = 4') + ' حالات. وعند رابع pulse العداد <b>بيعمل recycle</b>: يرجع من آخر حالة لأول حالة.')}`),
        page(html`
          <${H2}>${t('Add one more: 3 bits', 'زوّد واحد: 3 bits')}</${H2}>
          ${S('A third toggle flip-flop, FF2, clocked by <b>Q1′</b>. Now 2³ = <b>8 states</b>, from 0 to 7.', 'نزود FF2 متوصل toggle، والـ clock بتاعه <b>' + L('Q1′') + '</b>. بقى عندنا ' + L('2³ = 8') + ' حالات، من 0 لـ 7.')}
          <${TB} m=${true} cols="1.7fr 1fr 1fr 1fr" rows=${[['pulse', 'Q2', 'Q1', 'Q0']].concat(cntRows(3))} />
          <${UL} items=${A ? ['الـ Q0 بتتغير مع كل pulse، والـ Q1 عند 2 و 4 و 6 و 8، والـ Q2 عند 4 و 8.', 'عايز عدد أكبر؟ زوّد flip-flops.'] : ['Q0 changes at every pulse, Q1 at 2, 4, 6, 8, Q2 at 4 and 8.', 'For a higher count connect more toggle flip-flops.']} />
          <${Big}><small>n flip-flops: 2<sup>n</sup> states, highest count 2<sup>n</sup> − 1</small></${Big}>`),
        fig('lo-async', 'Watch the change ripple', 'شوف التغيير وهو بيتنقل'),
        page(html`
          <${H2}>${t('The state diagram', 'الـ state diagram')}</${H2}>
          <${Ring} id="ring" />
          ${S('<b>Worked example:</b> a 3-bit counter starts at 000. Where is it after <b>13</b> pulses?', '<b>مثال محلول:</b> عداد 3-bit بدأ من 000. هيبقى فين بعد <b>13</b> pulse؟')}
          <${Reveal} id="e-13">${S('13 = 8 + 5. It recycles once and stops at 5 = <b>101</b>. So: divide by the number of states and take the <b>remainder</b>.', 'الـ 13 يعني ' + L('8 + 5') + '. لف مرة ووقف عند 5، يعني <b>101</b>. القاعدة: اقسم على عدد الحالات وخد <b>الباقي</b>.')}</${Reveal}>`),
        page(html`
          <${Box} kind="pencil">${S('The counter starts at zero. Write its state.', 'العداد بادئ من صفر. اكتب حالته.')}
          <${Gap} h=${6} /><${Drill} id="d-cn" items=${[[3, 6], [2, 7], [3, 21], [4, 20], [3, 8]].map(([n, p]) => { const N = 1 << n, s = bin(p % N, n); return { q: [`<b>${n}-bit</b> counter, after <b>${p}</b> pulses`, `عداد <b>${L(n + '-bit')}</b> بعد <b>${p}</b> pulse`], a: s, why: [`${N} states. ${p} = ${Math.floor(p / N)} × ${N} + ${p % N}, so ${s}.`, `عنده ${N} حالات. ${L(`${p} = ${Math.floor(p / N)} × ${N} + ${p % N}`)}، يبقى ${L(s)}.`] }; })} /></${Box}>`),
        page(html`<${Box} kind="pencil" title=${PRAC}>${own('o-as', [1, 2], /^In the 2-bit asynchronous counter of the book/, /^A 4-bit binary counter starts at 0000/)}</${Box}>`),

        page(html`
          <${H1}>${t('One clap for everybody', 'سقفة واحدة للكل')}</${H1}>
          <${Def}>${X('<b>Synchronous</b> events have a fixed time relationship. In a <b>synchronous counter</b> <b>all the flip-flops are clocked at the same time by a common clock pulse</b>.', 'كلمة <b>synchronous</b> يعني فيه علاقة زمن ثابتة. وفي الـ <b>synchronous counter</b> <b>كل الـ flip-flops بتاخد الـ clock في نفس اللحظة من clock pulse مشتركة</b>.')}</${Def}>
          ${S('With JK flip-flops, 2 bits:', 'بالـ JK flip-flops، و 2 bits:')}
          <${Big}>J0 = K0 = 1<br/>J1 = K1 = Q0</${Big}>
          <${TB} m=${true} cols="50px 1.2fr 1fr 1fr 1.1fr" rows=${[['pulse', 'before', 'J0 K0', 'J1 K1', 'after']].concat([0, 1, 2, 3].map(p => [p + 1, bin(p, 2), '1 1', (p & 1) + ' ' + (p & 1), bin((p + 1) % 4, 2)]))} />
          ${S('FF0 toggles at every pulse. FF1 toggles only when Q0 = 1 <b>before</b> the edge.', 'الـ FF0 بيقلب مع كل pulse. والـ FF1 بيقلب بس لو ' + L('Q0 = 1') + ' <b>قبل</b> الحافة.')}
          <${Hand}>${t('Order in the table: Q1 Q0.', 'الترتيب في الجدول: Q1 Q0.')}</${Hand}>`, t('Synchronous counters', 'الـ synchronous counters')),
        page(html`
          <${H2}>${t('Three bits need one AND gate', 'التلات bits محتاجين AND واحدة')}</${H2}>
          <${Big}>J2 = K2 = Q0 · Q1</${Big}>
          ${S('J0 = K0 = HIGH and J1 = K1 = Q0 as before. All three flip-flops share one CLK.', 'الـ ' + L('J0 = K0 = HIGH') + ' والـ ' + L('J1 = K1 = Q0') + ' زي ما هم. والتلاتة ليهم CLK واحد.')}
          <${Box} kind="brain">${S('Why the AND?', 'ليه الـ AND؟')}<${Gap} h=${4} /><${Reveal} id="b-and">${S('In binary counting a bit changes only when <b>all the lower bits are 1</b>. Q2 changes at pulse 4 (011 to 100) and at pulse 8 (111 to 000). Just before both, Q0 = Q1 = 1.', 'في العد الـ binary الـ bit بتتغير بس لما <b>كل اللي أصغر منها تبقى 1</b>. الـ Q2 بتتغير عند 4 (من 011 لـ 100) وعند 8 (من 111 لـ 000). وقبلهم على طول ' + L('Q0 = Q1 = 1') + '.')}</${Reveal}></${Box}>
          ${S('The state sequence is the same as in the asynchronous counter: 000 to 111, then it recycles.', 'ترتيب الحالات هو هو زي الـ asynchronous: من 000 لـ 111 وبعدين recycle.')}
          ${S('<b>With D flip-flops</b> (2 bits): D0 = Q0′ and D1 = Q0 ⊕ Q1. The timing is the same, but D generally needs <b>more logic</b>, because it has no direct toggle or no-change state. That is why most synchronous counters use JK.', '<b>بالـ D flip-flops</b> (2 bits): ' + L('D0 = Q0′') + ' و ' + L('D1 = Q0 ⊕ Q1') + '. التوقيت هو هو، بس الـ D عادة محتاج <b>logic أكتر</b>، لأن معندوش toggle ولا no-change مباشر. عشان كده أغلبهم بالـ JK.')}`),
        fig('lo-sync', 'Read J and K, then predict', 'اقرا J و K، وبعدين توقع'),
        page(html`
          <${H2}>${t('Side by side', 'جنب بعض')}</${H2}>
          <${TB} cols="1fr 1.2fr 1.2fr" rows=${A ? [['', 'Asynchronous', 'Synchronous'], ['الـ clock', 'رايح لأول flip-flop بس', 'مشترك للكل'], ['بيتغيروا', 'واحد ورا التاني', 'في نفس اللحظة'], ['الـ clock بتاع FF1', L('Q0′'), 'CLK'], ['المثال', 'النوع D، و ' + L('D = Q′'), 'النوع JK، و ' + L('J1 = K1 = Q0')], ['الحالات', L('2<sup>n</sup>'), L('2<sup>n</sup>')]] : [['', 'Asynchronous', 'Synchronous'], ['Clock', 'to the first flip-flop only', 'common, to all'], ['They change', 'one after another', 'at the same time'], ['Clock of FF1', 'Q0′', 'CLK'], ['Example', 'D with D = Q′', 'JK with J1 = K1 = Q0'], ['States', L('2<sup>n</sup>'), L('2<sup>n</sup>')]]} />
          ${S('Timing diagrams normally show all changes together and leave out the small <b>propagation delays</b>, for simplicity. In high-speed circuits these delays are important in design and troubleshooting.', 'الـ timing diagrams عادة بترسم كل التغييرات مع بعض وتسيب الـ <b>propagation delays</b> الصغيرة للتبسيط. بس في الدواير السريعة الـ delays دي مهمة في التصميم وفي كشف الأعطال.')}`),
        page(html`<${Box} kind="pencil" title=${PRAC}>${own('o-sy', [2, 4], /^In which counter are all the flip-flops clocked/, /^In the 3-bit synchronous counter with JK/)}</${Box}>`),
        page(html`<${Box} kind="pencil" title=${PRAC}>${own('o-sy2', [1], /^In the 2-bit synchronous counter the state is 01/)}</${Box}>`),
        page(html`
          <${H1}>${t('What are gates made of?', 'البوابات معمولة من إيه؟')}</${H1}>
          ${S('The <b>circuit technology used to implement logic gates</b> comes in two kinds:', 'الـ <b>technology اللي بنعمل بيها البوابات</b> نوعين:')}
          <${Two} a=${['CMOS', A ? 'اختصار <b>complementary metal-oxide-semiconductor</b>. بيستخدم <b>أزواج من الترانزستورات</b>.' : '<b>complementary metal-oxide-semiconductor</b>. It uses <b>pairs of transistors</b>.']} b=${['TTL', A ? 'اختصار <b>transistor-transistor logic</b>، وده الـ bipolar. بيستخدم <b>كذا ترانزستور</b>. وبيتكتب كمان T²L.' : '<b>transistor-transistor logic</b>, the bipolar one. It uses <b>multiple transistors</b>. Also written T²L.']} />
          <${H3}>${t('The most asked table of this lecture', 'أكتر جدول بيتسأل فيه')}</${H3}>
          <${TB} cols="80px 1fr 1fr" rows=${A ? [['', 'TTL', 'CMOS'], ['ترانزستور', '<b>bipolar junction</b> (BJT)', '<b>field effect</b> (MOSFET)'], ['استهلاك', '<b>أكتر</b> power', '<b>أقل</b> power'], ['السرعة', '<b>low</b> speed', '<b>faster</b> speed']] : [['', 'TTL', 'CMOS'], ['Transistor', '<b>bipolar junction</b> transistor (BJT)', '<b>field effect</b> transistor (MOSFET)'], ['Power', 'consumes <b>more</b>', 'consumes <b>less</b>'], ['Speed', 'operates at <b>low</b> speed', 'operates at <b>faster</b> speed']]} />
          <${Hand}>${t('CMOS has an M for MOSFET, and it wins twice.', 'الـ CMOS فيها M زي MOSFET، وبتكسب مرتين.')}</${Hand}>`, t('CMOS and TTL', 'الـ CMOS والـ TTL')),
        page(html`
          <${Box} kind="pencil"><${Sort} id="s-ct" bins=${[['T', 'TTL'], ['C', 'CMOS']]} items=${[[t('bipolar junction transistor', 'بيستخدم BJT'), 0], [t('less power', 'استهلاك أقل'), 1], [t('low speed', 'سرعة قليلة'), 0], [t('field effect transistor', 'بيستخدم MOSFET'), 1], [t('faster', 'أسرع'), 1], [t('more power', 'استهلاك أكتر'), 0]]} /></${Box}>
          <${Dumb} qa=${A ? [['طب هل الـ inverter بيشتغل بشكل مختلف في الاتنين؟', 'لأ. الـ logic function <b>هي هي</b>. الفرق في الدايرة اللي جوه، وفي الاستهلاك والسرعة.']] : [['Does an inverter do something different in the two?', 'No. The logic function is <b>the same</b>. The difference is the circuit inside, the power and the speed.']]} />`),
        page(exam(rq('r-ct1', [2, 2, 2], /^TTL uses field effect transistor/, /^TTL consumes less power than CMOS/, /^TTL operates at faster speed/))),
        page(exam(rq('r-ct2', [2, 2, 2], /^CMOS uses bipolar junction/, /^CMOS consumes less power than TTL/, /^TTL consumes more power than CMOS/))),
        page(exam(rq('r-ct3', [1, 1], /^The TTL is a:/, /^The CMOS is a:/))),
        page(exam(rq('r-ct4', [2, 1], /^Which of the following logic families has the lowest/, /^TTL logic uses which type/))),
        page(html`<${Box} kind="pencil" title=${PRAC}>${own('o-ct', [2, 1], /^The logic function of an inverter is the same/, /^According to the lecture, CMOS creates/)}</${Box}>`),

        page(html`
          <${H1}>${t('How many volts is a 1?', 'الـ 1 يعني كام فولت؟')}</${H1}>
          ${S('<b>DC supply voltage:</b> TTL uses a nominal <b>+5 V</b>. CMOS comes in <b>+5 V, +3.3 V, 2.5 V and 1.8 V</b>. The supply goes to the VCC pin and ground to the GND pin.', '<b>الـ DC supply voltage:</b> الـ TTL بيستخدم <b>+5 V</b>. والـ CMOS أنواع: <b>' + L('+5 V, +3.3 V, 2.5 V, 1.8 V') + '</b>. المصدر على رجل VCC والأرضي على رجل GND.')}
          ${S('There are <b>four logic-level specifications</b>:', 'وفيه <b>أربع مواصفات للـ logic levels</b>:')}
          <${TB} cols="70px 1fr 1fr 1fr" rows=${[['', '5 V CMOS', '3.3 V CMOS', 'TTL'], ['VIL', '0 to 1.5 V', '0 to 0.8 V', '0 to 0.8 V'], ['VIH', '3.5 to 5 V', '2 to 3.3 V', '2 to 5 V'], ['VOL', '0 to 0.33 V', '0 to 0.4 V', '0 to 0.4 V'], ['VOH', '4.4 to 5 V', '2.4 to 3.3 V', '2.4 to 5 V']]} m=${true} />
          <${Hand}>${t('Read the name: V, then I (input) or O (output), then L (LOW) or H (HIGH).', 'اقرا الاسم: V، وبعدها I للمدخل أو O للخرج، وبعدها L أو H.')}</${Hand}>
          ${S('The I rows are the ranges the <b>input accepts</b>. The O rows are the ranges the <b>output gives</b>.', 'صفوف الـ I هي اللي <b>المدخل بيقبلها</b>. وصفوف الـ O هي اللي <b>الخرج بيطلعها</b>.')}`, t('Logic levels', 'الـ logic levels')),
        page(html`
          <${H2}>${t('The no man’s land', 'المنطقة الممنوعة')}</${H2}>
          ${S('An input between VIL(max) and VIH(min) is <b>unacceptable</b>. The gate may read it as HIGH or as LOW: the operation is <b>unpredictable</b>. For 5 V CMOS this is <b>1.5 V to 3.5 V</b>.', 'أي مدخل بين ' + L('VIL(max)') + ' و ' + L('VIH(min)') + ' <b>unacceptable</b>. البوابة ممكن تقراه HIGH أو LOW: <b>مش مضمون</b>. وفي الـ 5 V CMOS دي من <b>1.5 لـ 3.5 فولت</b>.')}
          <${Box} kind="pencil">${S('How does the input read this voltage?', 'المدخل هيقرا الفولت ده إيه؟')}
          <${Gap} h=${6} /><${Game} id="g-lv" cols=${3} choices=${['LOW', '?', 'HIGH']} items=${[['5 V CMOS', 2.5], ['TTL', 2.5], ['TTL', .6], ['5 V CMOS', 1.2], ['3.3 V CMOS', 1.5], ['5 V CMOS', 4]].map(([f, v]) => { const [il, ih] = LV[f]; return { show: [`<b>${f}</b> input at <b>${v} V</b>`, `مدخل <b>${L(f)}</b> عليه <b>${L(v + ' V')}</b>`], a: v <= il ? 0 : v >= ih ? 2 : 1, w: [`LOW is up to ${il} V, HIGH starts at ${ih} V.`, `الـ LOW لحد ${L(il + ' V')} والـ HIGH من ${L(ih + ' V')}.`] }; })} /></${Box}>`),
        page(html`<${Box} kind="pencil" title=${PRAC}>${own('o-25', [1], /^An input of a 5 V CMOS gate is at 2\.5 V/)}</${Box}>`),
        page(html`
          <${H1}>${t('Room for noise', 'مساحة للتشويش')}</${H1}>
          <${UL} items=${A ? ['الـ <b>noise</b>: فولت مش مرغوب فيه بيتولد في الدواير.', 'الـ <b>noise immunity</b>: القدرة إنها تستحمل شوية تذبذب على المدخل من غير ما الخرج يغير حالته.', 'الـ <b>noise margin</b>: مقياس الـ noise immunity، ووحدته <b>volt</b>.'] : ['<b>Noise</b> is unwanted voltage induced in electrical circuits.', '<b>Noise immunity</b> is the ability to tolerate some unwanted voltage fluctuation on the inputs without changing the output state.', '<b>Noise margin</b> is the measure of noise immunity, in <b>volts</b>.']} />
          <${Big}><small>VNH = VOH(min) − VIH(min)<br/>VNL = VIL(max) − VOL(max)</small></${Big}>
          <${Ex} k=${true} t=${t('Book example 6-1', 'مثال الكتاب ⁦6-1⁩')}><${TB} m=${true} cols="60px 1fr 1fr" rows=${[['', '5 V CMOS', 'TTL'], ['VNH', `4.4 − 3.5<br/>= <b>${VNH('5 V CMOS')} V</b>`, `2.4 − 2<br/>= <b>${VNH('TTL')} V</b>`], ['VNL', `1.5 − 0.33<br/>= <b>${VNL('5 V CMOS')} V</b>`, `0.8 − 0.4<br/>= <b>${VNL('TTL')} V</b>`]]} /></${Ex}>
          <${Hand}>${t('‡ The book prints the two equations without the minus.', '‡ الكتاب طابع المعادلتين من غير علامة الناقص.')}</${Hand}>`, t('Noise margin', 'الـ noise margin')),
        fig('lo-levels9', 'How much noise can it take?', 'يستحمل تشويش قد إيه؟'),
        page(html`
          ${S('TTL is immune to 0.4 V of noise in both states. <b>5 V CMOS has the better margins.</b>', 'الـ TTL يستحمل لحد 0.4 فولت في الحالتين. و<b>الـ 5 V CMOS هوامشه أحسن.</b>')}
          ${exam(mq('q-nm', /^For 5 V CMOS, VOH\(min\) = 4\.4 V/), fromSrc)}`),
        page(html`<${Box} kind="pencil" title=${PRAC}>${own('o-nm', [1], /^Which statement about the output VOH\(min\)/)}</${Box}>
          ${S('The output limits are always <b>stricter</b>: VOH(min) is greater than VIH(min), and VOL(max) is less than VIL(max). The difference protects against noise.', 'حدود الخرج دايمًا <b>أشد</b>: الـ ' + L('VOH(min)') + ' أكبر من ' + L('VIH(min)') + '، والـ ' + L('VOL(max)') + ' أقل من ' + L('VIL(max)') + '. والفرق ده بيحمي من التشويش.')}`),
        page(html`
          <${H1}>${t('The electricity bill', 'فاتورة الكهربا')}</${H1}>
          ${S('A gate draws <b>ICCH</b> from the supply when its output is HIGH, and <b>ICCL</b> when it is LOW.', 'البوابة بتسحب <b>ICCH</b> لما خرجها HIGH، و <b>ICCL</b> لما يبقى LOW.')}
          <${Big}>P<sub>D</sub> = V<sub>CC</sub> · I<sub>CC</sub></${Big}>
          <${UL} items=${A ? ['خرج ثابت HIGH: ' + L('P<sub>D</sub> = V<sub>CC</sub> · I<sub>CCH</sub>') + '. مثال: ' + L(`5 V × 1.5 mA = <b>${5 * 1.5} mW</b>`) + '.', 'لو البوابة شغالة pulses، المتوسط حسب الـ <b>duty cycle</b>، وغالبًا 50%:'] : [`Static HIGH output: P<sub>D</sub> = V<sub>CC</sub> · I<sub>CCH</sub>. Example: 5 V × 1.5 mA = <b>${5 * 1.5} mW</b>.`, 'When the gate is pulsed, the average depends on the <b>duty cycle</b>, usually 50%:']} />
          <${Big}><small>I<sub>CC</sub> = (I<sub>CCH</sub> + I<sub>CCL</sub>) / 2</small></${Big}>
          <${Ex} k=${true} t=${t('Book example 6-2: 2 µA, 3.6 µA, 5 V', 'مثال الكتاب ⁦6-2⁩')}><${An}>${t(`Average: (2 + 3.6) / 2 = ${(2 + 3.6) / 2} µA.<br/>Power: 5 × ${(2 + 3.6) / 2} = <b>${5 * (2 + 3.6) / 2} µW</b>.`, `المتوسط: ${L(`(2 + 3.6) / 2 = ${(2 + 3.6) / 2} µA`)}<br/>والـ power: ${L(`5 × ${(2 + 3.6) / 2} = <b>${5 * (2 + 3.6) / 2} µW</b>`)}`)}</${An}></${Ex}>
          <${Hand}>${t('volt × µA gives µW. volt × mA gives mW.', 'فولت في µA يدي µW، وفولت في mA يدي mW.')}</${Hand}>`, t('Power', 'الـ power')),
        page(html`
          <${H2}>${t('What happens when we go faster?', 'لما نسرّع إيه اللي بيحصل؟')}</${H2}>
          <${Two} a=${['TTL', A ? 'الـ power <b>ثابتة تقريبًا</b> على كل الترددات.' : 'power is <b>essentially constant</b> over its range of frequencies.']} b=${['CMOS', A ? 'الـ power <b>معتمدة على التردد</b>: قليلة جدًا وهو ثابت، وبتزيد لما التردد يزيد.' : 'power is <b>frequency dependent</b>: extremely low when static, and it increases with the frequency.']} />
          ${S('At very high frequency the two curves come close.', 'وعند ترددات عالية جدًا المنحنيين بيقربوا من بعض.')}
          <${TB} cols="1.2fr 1fr" rows=${A ? [['البوابة', 'الـ power'], ['LS TTL', 'ثابتة: ' + L('2.2 mW')], ['HCMOS وهو ثابت', L('2.75 µW')], ['HCMOS عند 100 kHz', L('170 µW')]].map((r, i) => i > 1 ? ['بوابة ' + r[0], r[1]] : i === 1 ? ['بوابة LS TTL', r[1]] : r) : [['Gate', 'Power'], ['LS TTL', '2.2 mW, constant'], ['HCMOS, static', '2.75 µW'], ['HCMOS at 100 kHz', '170 µW']]} />
          <${Box} kind="watch">${S('‡ The book prints the two HCMOS values in <b>mW</b>. That would make CMOS far worse than TTL and does not fit the book’s own 1.2 pJ. Read them as µW.', '‡ الكتاب طابع قيمتين الـ HCMOS بالـ <b>mW</b>. كده الـ CMOS هيبقى أوحش بكتير من الـ TTL، وده مش راكب مع الـ 1.2 pJ بتاعة الكتاب نفسه. اقراهم µW.')}</${Box}>`),
        page(exam(mq('q-pw', /^A certain gate draws 2 µA/), fromSrc)),
        page(html`<${Box} kind="pencil" title=${PRAC}>${own('o-pw', [2, 1], /^A gate with a 5 V supply draws 4 mA/, /^When the operating frequency increases/)}</${Box}>`),

        page(html`
          <${H1}>${t('A little late, always', 'دايمًا متأخر شوية')}</${H1}>
          ${S('<b>Propagation delay time:</b> the output changes a short time <b>after</b> the input change that caused it.', '<b>الـ propagation delay time:</b> الخرج بيتغير بعد المدخل <b>بوقت صغير</b>.')}
          <${Delay} />
          <${UL} items=${A ? ['الـ <b>' + L('t<sub>PHL</sub>') + '</b>: لما <b>الخرج</b> ينزل من HIGH لـ LOW.', 'الـ <b>' + L('t<sub>PLH</sub>') + '</b>: لما <b>الخرج</b> يطلع من LOW لـ HIGH.', 'بيتقاسوا بين نقط الـ <b>50%</b> على الحواف.', 'كل ما الـ delay يزيد، أعلى تردد يقل. بوابة 3 ns <b>أسرع</b> من بوابة 10 ns.'] : ['<b>t<sub>PHL</sub></b>: the <b>output</b> goes from HIGH to LOW.', '<b>t<sub>PLH</sub></b>: the <b>output</b> goes from LOW to HIGH.', 'Both are measured between the <b>50% points</b> of the edges.', 'The greater the delay, the lower the maximum frequency. A 3 ns gate is <b>faster</b> than a 10 ns gate.']} />
          <${Hand}>${t('Look at the output, not at the input, to pick the name.', 'عشان تختار الاسم بص على الخرج مش المدخل.')}</${Hand}>`, t('Delay and speed', 'الـ delay والسرعة')),
        page(html`
          <${H2}>${t('Two more numbers of the family', 'رقمين كمان للعيلة')}</${H2}>
          <${Def}>${X('<b>Speed-power product</b> compares logic circuits when both delay and power matter. Unit: the <b>picojoule (pJ)</b>. <b>The lower, the better.</b>', 'الـ <b>speed-power product</b> بيقارن الدواير لما الـ delay والـ power الاتنين مهمين. وحدته <b>picojoule (pJ)</b>. و<b>الأقل أحسن.</b>')}</${Def}>
          <${Big}><small>HCMOS (100 kHz): 1.2 pJ<br/>LS TTL: 22 pJ</small></${Big}>
          <${Def}>${X('<b>Fan-out</b> is the maximum number of load gate inputs that a gate can drive without adversely affecting its specified operation.', 'الـ <b>fan-out</b> هو أكبر عدد مداخل بوابات تقدر البوابة تشغّلهم من غير ما تأثر على شغلها المحدد.')}</${Def}>
          ${S('It is expressed in <b>unit loads</b>: one gate input of the same family is one unit load. LS TTL has a fan-out of <b>20 unit loads</b>.', 'بيتقاس بالـ <b>unit loads</b>: مدخل بوابة واحدة من نفس العيلة يعني unit load. والـ LS TTL الـ fan-out بتاعه <b>20 unit loads</b>.')}
          <${Hand}>${t('How many friends can you carry before your back hurts? (ours)', 'تقدر تشيل كام واحد قبل ما ضهرك يوجعك؟ (من عندنا)')}</${Hand}>`),
        page(html`
          <${H2}>${t('Why is there a limit?', 'ليه فيه حد أصلًا؟')}</${H2}>
          <${Two} a=${[t('CMOS: capacitance', 'في الـ CMOS: capacitance'), A ? 'الحمل <b>capacitive</b>. أحمال أكتر تبطّأه وتقلل أعلى تردد. والـ fan-out <b>حسب التردد</b>.' : 'mainly <b>capacitive</b>. More loads, more capacitance, longer charging, lower maximum frequency. So its fan-out <b>depends on the frequency</b>.']} b=${[t('TTL: current', 'في الـ TTL: تيار'), A ? 'الحمل <b>current</b>. في الـ HIGH <b>source</b> وفي الـ LOW <b>sink</b>. أحمال كتير تنزّل ' + L('VOH') + ' أو ترفع ' + L('VOL') + ' وتقلل الهامش.' : 'by <b>current</b>: the gate <b>sources</b> it when HIGH and <b>sinks</b> it when LOW. Too many loads lower VOH or raise VOL: less noise margin.']} />
          <${Box} kind="pencil"><${Match} id="m-fam" left=${['noise margin', 'speed-power product', 'fan-out', 'propagation delay']} right=${A ? ['نانو ثانية', 'فولت', 'أحمال', 'بيكو جول'] : ['nanoseconds', 'volts', 'unit loads', 'picojoules']} answer=${[1, 3, 2, 0]} /></${Box}>`),
        page(html`<${Box} kind="pencil" title=${PRAC}>${own('o-fo', [2, 1], /^The maximum number of load gate inputs/, /^A gate has tPHL = tPLH = 4 ns/)}</${Box}>`),

        page(html`
          <${H1}>${t('Inside CMOS: two switches', 'جوه الـ CMOS: مفتاحين')}</${H1}>
          ${S('<b>Complementary</b> means two types of transistors in the output circuit: an <b>n-channel</b> and a <b>p-channel MOSFET</b> (metal-oxide semiconductor field-effect transistor). Terminals: <b>gate, drain, source</b>. It works as a closed or open switch.', 'كلمة <b>complementary</b> يعني نوعين ترانزستور في دايرة الخرج: <b>n-channel</b> و <b>p-channel MOSFET</b> (metal-oxide semiconductor field-effect transistor). أطرافه: <b>gate و drain و source</b>. وبيشتغل كمفتاح مقفول أو مفتوح.')}
          <${TB} cols="90px 1fr 1fr" rows=${[['', 'gate HIGH', 'gate LOW'], ['n-channel', '<b>ON</b>', 'off'], ['p-channel', 'off', '<b>ON</b>']]} />
          ${S('<b>The inverter:</b> Q1 (p) between +VDD and the output, Q2 (n) between the output and ground. Their gates are joined at the input.', '<b>الـ inverter:</b> الـ Q1 (p) بين ' + L('+VDD') + ' والخرج، والـ Q2 (n) بين الخرج والأرض. والـ gates متوصلين مع بعض بالمدخل.')}
          <${TB} cols="1fr 1fr 1fr 1fr" rows=${[[t('input', 'المدخل'), 'Q1 (p)', 'Q2 (n)', t('output', 'الخرج')], ['HIGH', 'off', 'on', '<b>LOW</b>'], ['LOW', 'on', 'off', '<b>HIGH</b>']]} />
          <${Hand}>${t('p pulls up, n pulls down.', 'الـ p بيشد لفوق، والـ n بينزّل لتحت.')}</${Hand}>`, t('Inside CMOS', 'جوه الـ CMOS')),
        page(html`
          <${H2}>${t('CMOS NAND and NOR', 'الـ NAND والـ NOR بالـ CMOS')}</${H2}>
          ${S('<b>NAND:</b> Q1 and Q2 (p) in <b>parallel</b> to +VDD, Q3 and Q4 (n) in <b>series</b> to ground. S = on, C = off:', '<b>الـ NAND:</b> الـ Q1 والـ Q2 (p) على <b>التوازي</b> لفوق، والـ Q3 والـ Q4 (n) على <b>التوالي</b> للأرض. الحرف S يعني شغال و C يعني مقفول:')}
          <${TB} m=${true} cols="1fr 1fr 1fr 1fr 1fr 1fr 1.3fr" rows=${[['A', 'B', 'Q1', 'Q2', 'Q3', 'Q4', 'NAND']].concat([0, 1, 2, 3].map(k => { const a = k >> 1, b = k & 1, sc = v => v ? 'S' : 'C', lh = v => v ? 'H' : 'L'; return [lh(a), lh(b), sc(!a), sc(!b), sc(a), sc(b), `<b>${lh(!(a && b))}</b>`]; }))} />
          ${S('The output is LOW <b>only when both inputs are HIGH</b>.', 'الخرج LOW <b>بس لما المدخلين الاتنين HIGH</b>.')}
          ${S('<b>NOR is the reverse:</b> Q1, Q2 in series, Q3, Q4 in parallel. The output is HIGH only when both inputs are LOW.', '<b>الـ NOR العكس:</b> الـ Q1 والـ Q2 توالي، والـ Q3 والـ Q4 توازي. الخرج HIGH بس لما المدخلين الاتنين LOW.')}`),
        fig('lo-cmosgate', 'Find the path: up or down?', 'دوّر على الطريق: لفوق ولا لتحت؟'),
        page(html`
          <${H2}>${t('Do not shock the chip', 'أوعى تكهرب الـ chip')}</${H2}>
          ${S('CMOS is damaged by <b>electrostatic discharge (ESD)</b>. The book’s rules:', 'الـ CMOS بيتلف من الـ <b>electrostatic discharge (ESD)</b>. قواعد الكتاب:')}
          <${OL} items=${A ? ['بييجي في <b>conductive foam</b>. متلمسش الأرجل.', 'حطه والأرجل لتحت على سطح <b>متأرّض</b>. ومتحطوش في polystyrene foam ولا صواني بلاستيك.', '<b>أرّض</b> العدة والترابيزة، وساعات إيدك، عن طريق مقاومة كبيرة.', 'متركبش IC و<b>الكهربا شغالة</b>.', 'وصّل كل <b>المداخل اللي مش مستخدمة</b> بالمصدر أو بالأرض، وإلا هتبقى "float".', 'خزّن واشحن البوردات وأطرافها في conductive foam.'] : ['It is shipped in <b>conductive foam</b>. Do not touch the pins.', 'Place it pins down on a <b>grounded</b> surface, never in polystyrene foam or plastic trays.', '<b>Ground</b> the tools and benches, and in some cases the wrist, through a large resistor.', 'Do not insert ICs with the <b>power on</b>.', 'Connect all <b>unused inputs</b> to the supply or ground, or they "float".', 'Store and ship finished boards with their connectors in conductive foam.']} />
          <${Hand}>${t('Rule 5 is the one a designer meets every day.', 'القاعدة 5 هي اللي بتقابلك كل يوم.')}</${Hand}>`),
        page(html`<${Box} kind="pencil" title=${PRAC}>${own('o-cm', [1, 2], /^In a CMOS inverter with a HIGH input/, /^Unused inputs of a CMOS gate/)}</${Box}>`),

        page(html`
          <${H1}>${t('Inside TTL', 'جوه الـ TTL')}</${H1}>
          ${S('The <b>bipolar junction transistor (BJT)</b> is the active switching element in all TTL circuits. Terminals: <b>base, emitter, collector</b>. When the base is about <b>0.7 V</b> above the emitter (with enough base current) it is on: a closed switch between collector and emitter. Below that it is off.', 'الـ <b>bipolar junction transistor (BJT)</b> هو المفتاح في كل دواير الـ TTL. أطرافه: <b>base و emitter و collector</b>. لما الـ base تبقى أعلى من الـ emitter بحوالي <b>0.7 V</b> (وتيار كفاية) بيشتغل: مفتاح مقفول بين الـ collector والـ emitter. وأقل من كده بيفصل.')}
          <${TB} cols="70px 1fr" rows=${A ? [['القطعة', 'شغلتها في الـ inverter'], ['Q1', 'ترانزستور المدخل (input coupling)'], ['D1', 'الـ input clamp diode: بيحمي من الـ negative spikes'], ['Q2', 'الـ <b>phase splitter</b>'], ['Q3, Q4', 'خرج الـ <b>totem-pole</b>'], ['D2', 'بيضمن إن Q4 مقفول لما Q2 شغال']].map((r, i) => i ? ['\u200f' + r[0], r[1]] : r) : [['part', 'job in the inverter'], ['Q1', 'input coupling transistor'], ['D1', 'input clamp diode: protects from negative spikes'], ['Q2', 'the <b>phase splitter</b>'], ['Q3, Q4', 'the <b>totem-pole</b> output'], ['D2', 'makes sure that Q4 is off when Q2 is on']]} />
          <${TB} cols="1fr 1fr 1fr 1fr" rows=${[[t('input', 'المدخل'), 'Q2, Q3', 'Q4', t('output', 'الخرج')], ['HIGH', 'on', 'off', '<b>LOW</b>'], ['LOW', 'off', 'on', '<b>HIGH</b>']]} />`, t('Inside TTL', 'جوه الـ TTL')),
        page(html`
          <${H2}>${t('NAND, open collector, tri-state', 'الـ NAND والـ open collector والـ tri-state')}</${H2}>
          <${UL} items=${A ? ['<b>الـ TTL NAND:</b> نفس الدايرة، بس الـ Q1 ليه <b>اتنين emitters</b>، واحد لكل مدخل. أي LOW بيخلي Q2 مقفول والخرج HIGH. الخرج LOW بس لو كل المدخلات HIGH.', '<b>الـ open-collector (TTL)</b>، واسمه في الـ CMOS <b>open-drain</b>: طرف ترانزستور الخرج مش متوصل بحاجة، فلازم <b>pull-up resistor خارجية</b> للمصدر عشان يطلع HIGH.', '<b>الـ tri-state</b> موجود في العيلتين وليه تلات حالات: <b>HIGH و LOW و high-impedance (high-Z)</b>. في الـ high-Z الترانزستورين مقفولين، فالخرج <b>مفصول</b> عن الدايرة.'] : ['<b>TTL NAND:</b> the same circuit, but Q1 has <b>two emitters</b>, one for each input. A LOW on either input keeps Q2 off and the output HIGH. Only when all inputs are HIGH is the output LOW.', '<b>Open-collector (TTL)</b>, in CMOS <b>open-drain</b>: the output transistor has nothing connected to its collector (drain). An <b>external pull-up resistor</b> to the supply is needed to produce a HIGH.', '<b>Tri-state</b> exists in both families and has three states: <b>HIGH, LOW and high-impedance (high-Z)</b>. In high-Z both output transistors are off, so the output is <b>disconnected</b> from the circuit.']} />
          ${S('In the book’s CMOS tri-state inverter: enable <b>LOW</b> gives normal operation, enable <b>HIGH</b> gives high-Z.', 'في الـ tri-state inverter بتاع الكتاب (CMOS): الـ enable <b>LOW</b> يعني شغل عادي، والـ enable <b>HIGH</b> يعني high-Z.')}`),
        fig('lo-ttlgate', 'Switches again, with other names', 'مفاتيح برضه، بأسامي تانية'),
        page(html`
          <${H2}>${t('The two families, last look', 'العيلتين، آخر نظرة')}</${H2}>
          <${TB} cols="1.1fr 1fr 1fr" rows=${A ? [['', 'TTL', 'CMOS'], ['المفتاح', 'BJT: base, emitter, collector', 'MOSFET: gate, drain, source'], ['محتاج pull-up', 'open-collector', 'open-drain'], ['نوع الحمل', 'تيار (source و sink)', 'capacitive'], ['الـ power مع التردد', 'ثابتة', 'بتزيد']] : [['', 'TTL', 'CMOS'], ['Switching element', 'BJT: base, emitter, collector', 'MOSFET: gate, drain, source'], ['Needs a pull-up resistor', 'open-collector', 'open-drain'], ['Type of load', 'current (source and sink)', 'capacitive'], ['Power against frequency', 'constant', 'increases']]} />
          <${Box} kind="pencil" title=${PRAC}>${own('o-oc', [2], /^An open-collector output needs/)}</${Box}>`),
        page(html`
          <${Fireside} sub=${t('TTL and CMOS', 'الـ TTL والـ CMOS')} />
          <${Chat} names=${['TTL', 'CMOS']} lines=${A ? [[0, 'أنا بشتغل بترانزستور bipolar. حاجة محترمة.'], [1, 'وأنا بالـ field effect. وباكل أقل.'], [0, 'استهلاكي ثابت مهما جريت!'], [1, 'ثابت، بس عالي. أنا وأنا واقف مش باكل تقريبًا.'], [0, 'بس لما بتجري بتجوع.'], [1, 'صح، بزيد مع التردد. بس جدول المحاضرة بيقول إني <b>أسرع</b> و<b>أقل</b> power.'], [0, 'وإنت بتتكهرب من لمسة!'], [1, 'عشان كده وصّل مداخلي الفاضية.']] : [[0, 'I use bipolar transistors. Solid work.'], [1, 'I use field effect transistors. And I eat less.'], [0, 'My power is constant, however fast I run!'], [1, 'Constant, but high. Mine grows with frequency.'], [0, 'So you get hungry.'], [1, 'Still, the lecture’s table says I am <b>faster</b> and use <b>less</b> power.'], [0, 'And one touch can shock you!'], [1, 'So please connect my unused inputs.']]} />`),
        page(html`
          <${Bullets} items=${A ? ['الـ register: <b>data storage</b> و <b>data movement</b>. كل flip-flop فيه bit.', 'الـ serial لـ 4 bits محتاج 4 pulses، والـ parallel واحدة.', 'إدخال 1, 0, 1, 1 يمين يدي 1101.'.replace('1, 0, 1, 1', L('1, 0, 1, 1')), 'الـ Moore: الـ state بس. الـ Mealy: ومعاها المدخلات.', 'الـ asynchronous: مفيش clock مشترك. الـ synchronous: مشترك.', 'عدد الحالات ' + L('2<sup>n</sup>') + '، وبعد كذا pulse خد باقي القسمة.', 'في الـ sync: ' + L('J1 = K1 = Q0') + ' و ' + L('J2 = K2 = Q0·Q1') + '.', '<b>الـ TTL: بـ BJT، و power أكتر، وأبطأ. الـ CMOS: بـ FET، وأقل، وأسرع.</b>', 'الـ noise margin: ' + L('VOH − VIH') + ' و ' + L('VIL − VOL') + '.', 'الـ power: ' + L('V<sub>CC</sub>') + ' في متوسط التيار.', 'الـ CMOS: الـ p يرفع والـ n ينزّل.'] : ['Register: <b>data storage</b> and <b>data movement</b>. One bit in each flip-flop.', 'Serial load of 4 bits: 4 pulses. Parallel: 1.', '1, 0, 1, 1 shifted in to the right gives 1101.', 'Moore: state only. Mealy: state and inputs.', 'Asynchronous: no common clock. Synchronous: a common clock.', 'n flip-flops: 2<sup>n</sup> states. After many pulses take the remainder.', 'Synchronous: J1 = K1 = Q0, J2 = K2 = Q0·Q1.', '<b>TTL: BJT, more power, low speed. CMOS: FET, less power, faster.</b>', 'Noise margins: VOH − VIH and VIL − VOL.', 'Power: V<sub>CC</sub> times the average current.', 'CMOS: p pulls up, n pulls down.']} />`, t('Bullet points', 'الخلاصة')),
        END(t('From a bit to a transistor', 'من الـ bit للترانزستور'), t('You started with 0 and 1. Now you know who keeps them, who counts them, and which switches make them.', 'بدأت بـ 0 و 1. ودلوقتي عارف مين بيحفظهم، ومين بيعدهم، وأنهي مفاتيح بتعملهم.'))
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
