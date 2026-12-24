// Head First chapter for Logic Design Lecture 3 (built on hf.js), English + Egyptian Arabic, same pages in both.
// The seven gates with live inputs, waveforms, seat belt and intrusion alarms, NAND as universal gate, circuit to table, sentence to circuit, the wind turbine, 74LS chips, programmable links, first VHDL.
(function () {
  const H = window.HF; H.chapters.logic = H.chapters.logic || {};
  const { html, T, useState, useEffect } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-logic3')) {
    const s = document.createElement('style'); s.id = 'hf-css-logic3';
    s.textContent = `
.hfb .hf-logic3-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:7px; overflow:hidden; }
.hfb .hf-logic3-tb > span{ padding:4px 7px; font:500 13.5px/1.3 var(--body); border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; overflow-wrap:anywhere; }
.hfb .hf-logic3-tb > span.h{ font-weight:800; background:var(--hf-line); color:var(--paper); border-top:0; } .hfb .hf-logic3-tb > span.k{ font-weight:700; background:var(--hf-grey); }
.hf-ar .hf-logic3-tb:not([dir="ltr"]) > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-logic3-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-logic3-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); min-width:0; } .hfb .hf-logic3-two > div:first-child{ border-color:var(--hf-k); }
.hfb .hf-logic3-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:3px; color:var(--ink); } .hfb .hf-logic3-two p{ margin:0; font-size:13.5px; line-height:1.32; color:var(--ink); } .hf-ar .hf-logic3-two p{ line-height:1.52; }
.hfb .hf-logic3-u{ margin:0; direction:ltr; text-align:left; font:700 14px/1.5 var(--mono); color:var(--ink); padding:6px 10px; background:var(--hf-grey); border-left:3px solid var(--hf-k); } .hfb .hf-logic3-u b{ color:var(--hf-k); }
.hfb .hf-logic3-ans{ margin:0 0 4px; font-size:13.5px; line-height:1.34; color:var(--ink); direction:ltr; text-align:left; }
.hfb .hf-logic3-side{ display:grid; grid-template-columns:minmax(0,1fr) auto; gap:10px; align-items:center; direction:ltr; }
.hfb .hf-logic3-dr{ direction:ltr; } .hfb .hf-logic3-dr .lok-svg{ --lok-k:var(--hf-k); }
.hfb .hf-logic3-cap{ margin:4px 0 0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:36px; } .hf-ar .hf-logic3-cap{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; direction:rtl; text-align:right; }
.hfb .hf-logic3-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:7px; background:var(--paper); }
.hfb .hf-logic3-ch{ display:grid; gap:5px; direction:ltr; } .hfb .hf-logic3-ch button{ min-width:0; font:700 13.5px/1.1 var(--body); min-height:34px; padding:3px 4px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-logic3-ch button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); } .hfb .hf-logic3-ch button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); } .hfb .hf-logic3-ch button.on{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-logic3-bits{ display:grid; grid-template-columns:repeat(8, 1fr); gap:4px; direction:ltr; text-align:center; }
.hfb .hf-logic3-bits button, .hfb .hf-logic3-bits span{ font:800 17px/1 var(--mono); min-width:0; height:36px; display:grid; place-items:center; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); padding:0; }
.hfb .hf-logic3-bits button{ cursor:pointer; border-color:var(--hf-line); } .hfb .hf-logic3-bits .one{ color:var(--ok); border-color:var(--ok); }
.hfb .hf-logic3-bits svg{ width:100%; height:44px; display:block; }
`;
    document.head.appendChild(s);
  }

  // the drawing kit (figs-0.js) comes with the visuals: wait for it, and ask for it when no visual has been opened yet
  function Lok({ draw }) { const kit = H.K.useKit(), [, tick] = useState(0);
    useEffect(() => { if (window.LOKIT) return; const id = setInterval(() => { if (window.LOKIT) { clearInterval(id); tick(1); } }, 120); return () => clearInterval(id); }, []);
    return html`<div className="hf-logic3-dr hf-in">${window.LOKIT ? draw(window.LOKIT) : html`<div style=${{ display: 'none' }}><${kit.FigBlock} name="lo-gates" nosave=${true} /></div>`}</div>`; }
  const Chips = ({ items, on, pick, cols }) => html`<div className="hf-logic3-ch" style=${{ gridTemplateColumns: `repeat(${cols || items.length}, minmax(0,1fr))` }}>${items.map((x, j) => html`<button key=${j} className=${on === j ? 'on' : ''} aria-pressed=${String(on === j)} onClick=${() => pick(j)}>${x}</button>`)}</div>`;
  // a small quiz with numbered items: a picture or text, choices, and the reason
  function Game({ id, items, choices, cols, show }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id + ':k', 0), [pick, setPick] = H.K.useSlot(id, {}), s = items[k], p = pick[k], right = items.filter((x, j) => pick[j] === x.a).length;
    return html`<div className="hf-logic3-game hf-in"><${Chips} items=${items.map((x, j) => (j + 1) + (pick[j] == null ? '' : pick[j] === x.a ? ' ✓' : ' ✗'))} on=${k} pick=${setK} />
      ${show(s, p != null)}
      <div className="hf-logic3-ch" style=${{ gridTemplateColumns: `repeat(${cols}, minmax(0,1fr))` }}>${choices.map((f, j) => html`<button key=${j} className=${p == null ? '' : j === s.a ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p == null && setPick(Object.assign({}, pick, { [k]: j }))}>${f}</button>`)}</div>
      <p className="hf-logic3-cap">${p == null ? (ar ? 'اختار إجابة.' : 'Pick an answer.') : T((p === s.a ? (ar ? 'صح! ' : 'Right. ') : (ar ? 'مش دي. ' : 'Not that one. ')) + (ar ? s.wa : s.w))}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setK((k + 1) % items.length)}>${ar ? 'اللي بعده' : 'Next one'}</button>${Object.keys(pick).length > 0 && html`<span className="hf-score"><bdi dir="ltr">${right} / ${items.length}</bdi></span>`}${Object.keys(pick).length > 0 && html`<button className="hf-btn" onClick=${() => { setPick({}); setK(0); }}>${ar ? 'امسح' : 'Clear'}</button>`}</div></div>`;
  }

  // a gate's picture beside its truth table: tap a row to send it through the gate
  function GateT({ type, f, z, k0 = 0 }) {
    const [k, setK] = H.K.useSlot('gt:' + type, k0), vars = type === 'NOT' ? ['A'] : ['A', 'B'];
    return html`<${Lok} draw=${L => { const e = L.envOf(vars, k); return html`<div className="hf-logic3-side"><${L.Circuit} w=${204} h=${104} max=${260} label=${type + ' gate'} env=${e} onInput=${n => setK(vars.length === 1 ? 1 - k : k ^ (n === 'A' ? 2 : 1))}
      inputs=${vars.length === 1 ? { A: [32, 38] } : { A: [32, 18], B: [32, 58] }} gates=${[{ id: 'Z', type, x: 80, y: vars.length === 1 ? 20 : 17, w: vars.length === 1 ? 38 : 54, h: vars.length === 1 ? 36 : 42, in: vars.map(v => [v, 64]) }]} outs=${['Z']}><text x="104" y="98" textAnchor="middle" className="lok-hk">Z = ${z || f}</text></${L.Circuit}>
      <${L.TruthTable} vars=${vars} cols=${[{ h: 'Z', f }]} cur=${k} onRow=${setK} /></div>`; }} />`;
  }
  // waveforms: the output is computed from the inputs, never typed
  const Waves = ({ type, ins, ticks, name = 'X', rh = 32 }) => html`<${Lok} draw=${L => { const n = Object.keys(ins), N = ins[n[0]].length, X = Array.from({ length: N }, (_, i) => L.GATE[type](n.map(k => ins[k][i]))); return html`<${L.Timing} w=${310} rh=${rh} n=${N} vals=${N < 9} ticks=${ticks} marks=${N < 9 ? Array.from({ length: N - 1 }, (_, i) => i + 1) : []} rows=${[...n.map(k => ({ t: k, b: ins[k] })), { t: name, b: X, out: true }]} label=${type + ' waveforms'} />`; }} />`;

  // the 1's complement circuit: eight inverters, tap a bit
  function Ones() {
    const ar = useAr(), [b, setB] = H.K.useSlot('ones', [1, 1, 0, 1, 0, 0, 0, 1]), o = b.map(x => 1 - x);
    return html`<div className="hf-logic3-game hf-in"><div className="hf-logic3-bits">${b.map((x, i) => html`<button key=${i} className=${x ? 'one' : ''} aria-label=${'Bit ' + (8 - i) + ' = ' + x} onClick=${() => setB(b.map((q, j) => j === i ? 1 - q : q))}>${x}</button>`)}
      ${b.map((x, i) => html`<svg key=${'n' + i} viewBox="0 0 30 44" aria-hidden="true"><path d="M15 0V8M15 37V44" stroke="currentColor" strokeWidth="2" /><path d="M4 8H26L15 29Z" fill="var(--paper)" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /><circle cx="15" cy="33" r="3.6" fill="var(--paper)" stroke="currentColor" strokeWidth="2" /></svg>`)}
      ${o.map((x, i) => html`<span key=${'o' + i} className=${x ? 'one' : ''}>${x}</span>`)}</div>
      <p className="hf-logic3-cap">${T(ar ? `الـ 1's complement بتاع ${`<bdi dir="ltr">${b.join('')}</bdi>`} هو ${`<bdi dir="ltr"><b>${o.join('')}</b></bdi>`}.` : `The 1's complement of ${b.join('')} is <b>${o.join('')}</b>.`)}</p></div>`;
  }

  // two identical circuits in parallel and an XOR that watches them
  function Twins() {
    const ar = useAr(), [f, setF] = H.K.useSlot('twins', [0, 0]), good = 1, a = f[0] ? 1 - good : good, b = f[1] ? 1 - good : good;
    const cap = f[0] && f[1] ? ['Both failed at the same time and give <b>equal wrong outputs</b>. The XOR sees equal inputs, so it does <b>not</b> detect it.', 'الدايرتين عطلوا مع بعض وطلعوا <b>نفس الغلط</b>. الـ XOR شايف مدخلين زي بعض، فـ <b>مش هيكتشفه</b>.'] : f[0] || f[1] ? ['Opposite levels: the XOR output is <b>HIGH, which indicates a failure</b> in one of the circuits.', 'المستويين عكس بعض: خرج الـ XOR بقى <b>HIGH، يعني فيه عطل</b> في واحدة من الدايرتين.'] : ['Both operate properly, so their outputs are <b>always the same</b> and the XOR gives LOW.', 'الدايرتين شغالين صح، فالخرجين <b>دايمًا زي بعض</b> والـ XOR بيطلع LOW.'];
    return html`<div className="hf-logic3-game hf-in"><${Lok} draw=${L => { const x = L.GATE.XOR([a, b]); return html`<${L.Svg} w=${310} h=${128} label="Two identical circuits and an XOR gate">
        ${[[8, a, f[0]], [74, b, f[1]]].map(([y, v, bad], i) => html`<g key=${i}><rect x="6" y=${y} width="96" height="44" rx="6" className="lok-bx" style=${bad ? { stroke: 'var(--hf-red)', strokeWidth: 3 } : null} /><text x="54" y=${y + 27} textAnchor="middle">Circuit ${i + 1}</text><${L.Wire} pts=${[[102, y + 22], [140, y + 22], [140, i ? 73.5 : 52.5], [166, i ? 73.5 : 52.5]]} v=${v} /><text x="152" y=${i ? 92 : 45} textAnchor="middle" className=${v ? 'lok-t1' : 'lok-t0'}>${v}</text></g>`)}
        <${L.Body} type="XOR" x=${164} y=${42} w=${56} h=${42} v=${x} /><${L.Wire} pts=${[[220, 63], [252, 63]]} v=${x} /><${L.Lamp} x=${268} y=${63} v=${x} label="failure" /></${L.Svg}>`; }} />
      <div className="hf-logic3-ch" style=${{ gridTemplateColumns: '1fr 1fr' }}>${[0, 1].map(i => html`<button key=${i} className=${f[i] ? 'no' : ''} aria-pressed=${String(!!f[i])} onClick=${() => setF(f.map((q, j) => j === i ? 1 - q : q))}>${ar ? (f[i] ? 'صلّح ' : 'عطّل ') + (i ? 'التانية' : 'الأولى') : (f[i] ? 'Repair' : 'Break') + ' circuit ' + (i + 1)}</button>`)}</div>
      <p className="hf-logic3-cap" style=${{ minHeight: '58px' }}>${T(ar ? cap[1] : cap[0])}</p></div>`;
  }

  // the book's two pulses, 0 to 1 ms and 0.8 to 3 ms, at any 2-input gate. The time axis is drawn from -0.4 to 3.4 ms
  const PG = ['NAND', 'NOR', 'XOR', 'AND', 'OR', 'XNOR'], PT0 = -0.4, PT1 = 3.4;
  const pulseEdges = (G, g) => { const at = t => [+(t >= 0 && t < 1), +(t >= .8 && t < 3)], ts = [0, .8, 1, 3], out = [[PT0, G[g](at(-1))]]; ts.forEach(t => { const v = G[g](at(t)); if (v !== out[out.length - 1][1]) out.push([t, v]); }); return out; };
  function Pulses() {
    const ar = useAr(), [g, setG] = H.K.useSlot('pulses', 0), sh = a => a.map(([t, v]) => [+(t - PT0).toFixed(3), v]);
    return html`<div className="hf-logic3-game hf-in"><${Chips} items=${PG} on=${g} pick=${setG} cols=${3} />
      <${Lok} draw=${L => { const X = pulseEdges(L.GATE, PG[g]), say = X.slice(1).map(([t, v]) => (v ? 'HIGH' : 'LOW') + ' at ' + t + (t ? ' ms' : '')).join(', '), sayA = X.slice(1).map(([t, v]) => (v ? 'HIGH' : 'LOW') + ' عند <bdi dir="ltr">' + t + (t ? ' ms' : '') + '</bdi>').join('، وبعدها ');
        return html`<div><${L.Timing} w=${310} n=${+(PT1 - PT0).toFixed(3)} rh=${36} lab=${28} marks=${[0, .8, 1, 3].map(t => +(t - PT0).toFixed(3))} rows=${[{ t: 'A', tr: sh([[PT0, 0], [0, 1], [1, 0]]) }, { t: 'B', tr: sh([[PT0, 0], [.8, 1], [3, 0]]) }, { t: 'X', tr: sh(X), out: true }]} tl=${[[.4, '0'], [1.08, '0.8'], [1.52, '1'], [3.4, '3 ms']]} label=${'Two pulses at a ' + PG[g] + ' gate'} />
        <p className="hf-logic3-cap">${T(ar ? `الخرج بيروح ${sayA}.` : `The output goes ${say}.`)}</p></div>`; }} /></div>`;
  }

  // guess the gate from its output column (rows 00, 01, 10, 11)
  const GN = ['AND', 'OR', 'NAND', 'NOR', 'XOR', 'XNOR'];
  const GI = [
    { a: 2, w: 'LOW only when both are HIGH: a NAND.', wa: 'بتطلع LOW بس لما الاتنين HIGH، يبقى NAND.' }, { a: 4, w: 'HIGH only for opposite levels: an XOR.', wa: 'بتطلع HIGH للمختلفين بس، يبقى XOR.' }, { a: 3, w: 'HIGH only when both are LOW: a NOR.', wa: 'بتطلع HIGH بس لما الاتنين LOW، يبقى NOR.' },
    { a: 0, w: 'HIGH only when both are HIGH: an AND.', wa: 'بتطلع HIGH بس لما الاتنين HIGH، يبقى AND.' }, { a: 5, w: 'HIGH only when both are the same: an XNOR.', wa: 'بتطلع HIGH بس لما الاتنين زي بعض، يبقى XNOR.' }, { a: 1, w: 'LOW only when both are LOW: an OR.', wa: 'بتطلع LOW بس لما الاتنين LOW، يبقى OR.' }];
  const Guess = () => html`<${Game} id="guess" items=${GI} choices=${GN} cols=${3} show=${s => html`<${Lok} draw=${L => html`<${L.TruthTable} vars=${['A', 'B']} cols=${[{ h: '?', f: e => L.GATE[GN[s.a]]([e.A, e.B]) }]} />`} />`} />`;

  // the slide's statement as a live circuit: X = ((A OR B) AND (A AND B)) OR (NOT C)
  const SG = [{ id: 'P', type: 'OR', x: 86, y: 6, w: 44, h: 34, in: [['A', 66], ['B', 56]] }, { id: 'Q', type: 'AND', x: 86, y: 52, w: 44, h: 34, in: [['A', 66], ['B', 56]] }, { id: 'S', type: 'NOT', x: 92, y: 101, w: 28, h: 26, in: ['C'] },
    { id: 'R', type: 'AND', x: 154, y: 29, w: 44, h: 34, in: [['P', 142], ['Q', 142]] }, { id: 'X', type: 'OR', x: 212, y: 60, w: 42, h: 36, in: [['R', 204], ['S', 204]] }];
  function State() { const [k, setK] = H.K.useSlot('state', 6);
    return html`<${Lok} draw=${L => { const V = ['A', 'B', 'C']; return html`<div><${L.Circuit} w=${316} h=${134} label="Circuit of the logic statement" env=${L.envOf(V, k)} inputs=${{ A: [30, 14.5], B: [30, 60.5], C: [30, 114] }} gates=${SG} outs=${['X']} lab=${{ P: [8, -7], Q: [8, 18], R: [6, -8], S: [14, -7] }} onInput=${n => setK(k ^ { A: 4, B: 2, C: 1 }[n])} />
      <div style=${{ height: '8px' }}></div><${L.TruthTable} small=${true} vars=${V} cur=${k} onRow=${setK} cols=${[['P', 'A OR B'], ['Q', 'A AND B'], ['R', '(A OR B) AND (A AND B)'], ['S', 'NOT C'], ['X', '((A OR B) AND (A AND B)) OR (NOT C)']].map(([h, f]) => ({ h, f }))} /></div>`; }} />`; }

  // a frequency counter: how many pulses pass while the 1 ms enable window is open
  function Counter() { const ar = useAr(), [n, setN] = H.K.useSlot('count', 6);
    return html`<div className="hf-logic3-game hf-in"><${Lok} draw=${L => { const N = 48, w = 32, A = [], E = []; for (let i = 0; i < N; i++) { A.push(((i - 8) * n / w % 1 + 1) % 1 < .5 ? 1 : 0); E.push(i >= 8 && i < 8 + w ? 1 : 0); } return html`<${L.Timing} w=${310} rh=${32} lab=${30} n=${N} vals=${false} rows=${[{ t: 'A', b: A }, { t: 'E', b: E }, { t: 'X', b: A.map((a, i) => a & E[i]), out: true }]} tl=${[[24, 'enable = 1 ms']]} label="A signal gated by a 1 ms enable pulse" />`; }} />
      <${Chips} items=${['2', '4', '6', '8'].map(x => x + (ar ? '' : ' pulses'))} on=${[2, 4, 6, 8].indexOf(n)} pick=${j => setN([2, 4, 6, 8][j])} />
      <p className="hf-logic3-cap">${T(ar ? `عدّى ${n} نبضات في <bdi dir="ltr">1 ms</bdi>: <span class="ltr">f = ${n} / 1 ms = <b>${n} kHz</b></span>` : `${n} pulses passed in 1 ms: f = ${n} / 1 ms = <b>${n} kHz</b>`)}</p></div>`; }

  H.chapters.logic[3] = {
    title: 'Logic Gates and Circuits', kicker: 'Chapter 3', run: 'logic gates and circuits',
    ar: { title: 'الـ Logic Gates والدواير', kicker: 'الفصل 3', run: 'الـ gates والدواير' },
    pages(K, kit) {
      const { H1, H2, H3, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, Code, T } = K;
      const A = kit.lang === 'ar';
      // "2-to-4", "1's", "4:1 MUX" inside an Arabic line: a left-to-right mark keeps the number in front of its word
      const lr = s => s.replace(/<[^>]*>|(?<![\w.\u200e&#:-])\d+(?=(?:[-'’]|:1 )[A-Za-z])/g, m => m[0] === '<' ? m : '\u200e' + m);
      const t = (en, ar) => A ? lr(ar) : en, X = (en, ar) => T(t(en, ar));
      const lec = kit.course.lectures.find(l => l.n === 3), arQ = ((window.AR && window.AR.logic && window.AR.logic.lectures && window.AR.logic.lectures[3]) || {}).quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' questions (with src) and our practice questions (without), found by a piece of their text; k = which one when a paper repeats a sentence
      const ask = (id, re, src) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const mq = (id, re) => ask(id, re, true), pq = (id, re) => ask(id, re, false);
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<p className="hf-p small hf-in">${X(en, ar)}</p>`;
      const PT = t('Practice questions', 'أسئلة تدريب');
      const L2 = s => `<bdi dir="ltr">${s}</bdi>`;
      // rows of cells; the first row is the head when head is set, the first column is the key; ltr = symbols and codes in both languages
      const TB = ({ cols, rows, head, ltr }) => html`<div className="hf-logic3-tb hf-in" dir=${ltr ? 'ltr' : null} style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-logic3-two hf-in">${[a, b].map((x, i) => html`<div key=${i}><b className="t">${T(x[0])}</b><p>${T(x[1])}</p></div>`)}</div>`;
      const U = (...s) => html`<p className="hf-logic3-u hf-in">${T(s.join('<br>'))}</p>`;
      const Ans = ({ lines }) => html`<div>${lines.map((l, i) => html`<p key=${i} className="hf-logic3-ans">${T(l)}</p>`)}</div>`;
      const fig = (name, en, ar) => html`<${Fig} name=${name} head=${t(en, ar)} />`;
      const TT = (vars, cols, o = {}) => html`<${Lok} draw=${L => html`<${L.TruthTable} vars=${vars} cols=${cols} ...${o} />`} />`;
      const Q = (...m) => m.map((x, i) => html`<${Box} key=${i} kind="exam">${x}</${Box}>`);
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('Your microwave refuses to start while its door is open. It starts only when the door is closed <b>and</b> you press the button. Who makes that decision?', 'الميكروويف مش بيشتغل وبابه مفتوح. بيشتغل بس لما الباب يتقفل <b>و</b> تدوس على الزرار. مين اللي بياخد القرار ده؟')}</${Box}>
          ${S('A tiny circuit that understands one word: AND. This chapter is about seven such words, and how to build decisions from them.', 'دايرة صغيرة فاهمة كلمة واحدة: AND. الفصل ده عن سبع كلمات زيها، وإزاي نبني منها قرارات.')}
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Tap the inputs.</b> Every 0 and 1 in a box here is a real switch.', '<b>دوس على المدخلات.</b> أي 0 أو 1 جوه مربع هنا مفتاح شغال.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="mk">‡</span><span>${X('is not on the slides, or corrects them.', 'معناها إن الكلام مش في الـ slides، أو تصحيح ليها.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t("A' means NOT A: the bar, typed", 'العلامة \' بعد الحرف يعني NOT')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">3</span><span className="t">${A ? html`الفصل التالت<br/>الـ Logic Gates` : html`Chapter three<br/>Logic gates`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Seven Little Deciders', 'سبعة صغيرين بياخدوا القرار')}</${H1}></div>
          <${Talk} who="bulb">${X('Should I turn on? Somebody decide!', 'أنوّر ولا لأ؟ حد يقرر!')}</${Talk}>
          <${Talk} who="cpu" flip=${true}>${X('Easy. I am made of nothing but <b>gates</b>. Tell me your conditions.', 'بسيطة. أنا كلي معمول من <b>gates</b>. قولي شروطك إيه.')}</${Talk}>
          <${P}>${X('You will meet every gate, draw its waveform, turn a circuit into a truth table, turn a sentence into a circuit, and stop a wind turbine before it burns.', 'هتقابل كل الـ gates، وترسم الـ waveform بتاعتها، وتحوّل دايرة لـ truth table، وجملة لدايرة، وتوقّف توربينة رياح قبل ما تتحرق.')}</${P}>`),

        page(html`
          <${H1}>${t('What is a gate?', 'يعني إيه gate؟')}</${H1}>
          <${Def}>${X('<b>Logic gates are the basic building blocks of any digital system</b> such as the computer. A logic gate is an <b>electronic circuit having one or more than one input and only one output</b>.', 'الـ <b>logic gates</b> هي <b>وحدات البناء الأساسية لأي digital system</b> زي الكمبيوتر. والـ logic gate <b>دايرة إلكترونية ليها مدخل واحد أو أكتر، ومخرج واحد بس</b>.')}</${Def}>
          ${S('Its variables are allowed only two values, <b>1 or 0</b>. In positive logic HIGH = 1 (true) and LOW = 0 (false).', 'المتغيرات ليها قيمتين بس: <b>1 أو 0</b>. وفي الـ positive logic الـ HIGH يعني 1 (true) والـ LOW يعني 0 (false).')}
          <${Two} a=${[t('Three basic', 'التلاتة الأساسيين'), t('<b>AND, OR and NOT</b>: the three basic logical operations.', 'هم <b>AND و OR و NOT</b>: العمليات المنطقية الأساسية.')]} b=${[t('Four built', 'الأربعة المتركبين'), t('<b>NAND, NOR, XOR, XNOR</b>: formed from the basic three.', 'هم <b>NAND و NOR و XOR و XNOR</b>: معمولين من التلاتة دول.')]} />
          <${Grow} />
          <${Hand} arrow="up">${t('many inputs, ONE output', 'مدخلات كتير، مخرج واحد')}</${Hand}>`, t('What a logic gate is', 'يعني إيه logic gate')),

        page(html`
          <${H2}>${t('Two ways to describe a gate', 'طريقتين نوصف بيهم أي gate')}</${H2}>
          <${TB} cols="auto 1fr" rows=${A ? [['Truth table', 'جدول بيبين المدخلات والخرج المقابل، وفيه <b>كل</b> الاحتمالات'], ['Timing diagram', 'رسمة بتعرض بدقة علاقة اتنين waveforms أو أكتر ببعض مع الوقت: المدخلات فوق والخرج تحتهم']] : [['Truth table', 'a table showing the inputs and the corresponding output(s) of a logic circuit. It lists <b>all</b> input combinations'], ['Timing diagram', 'a graph that accurately displays the relationship of two or more waveforms with respect to each other on a time basis']]} />
          ${S('With n input variables the table has this many rows:', 'لو عندك n متغيرات في المدخل، عدد الصفوف:')}
          ${U('N = 2<sup>n</sup>', '2 inputs: 4 rows', '3 inputs: 8 rows', '4 inputs: 16 rows')}
          <${Grow} />
          <${Hand}>${t('1850s: George Boole, an Irish mathematician, writes logic statements with symbols. We still call it Boolean algebra.', 'في خمسينات القرن الـ 19، العالم الأيرلندي George Boole كتب المنطق بالرموز. ولسه اسمه Boolean algebra.')}</${Hand}>`, t('Truth table and timing', 'الـ truth table والـ timing')),

        page(html`
          <${H1}>${t('NOT: the contrarian', 'الـ NOT: اللي بيعاند')}</${H1}>
          <${Def}>${X('The <b>inverter</b> (NOT circuit) performs <b>inversion</b> or <b>complementation</b>: it changes one logic level to the opposite logic level.', 'الـ <b>inverter</b> (الـ NOT) بيعمل <b>inversion</b> أو <b>complementation</b>: بيغير المستوى المنطقي للمستوى العكسي.')}</${Def}>
          <${GateT} type="NOT" f="A'" z="A'" k0=${1} />
          <${UL} items=${A ? ['ليه <b>مدخل واحد</b> ومخرج واحد. مينفعش يبقى ليه أكتر من مدخل.', 'شكله مثلث وفي آخره دايرة صغيرة (<b>bubble</b>). الـ bubble معناها قلب، وبتقول إن الـ active output state هو LOW (0).'] : ['<b>One input A and one output.</b> It cannot have more than one input.', 'Symbol: a triangle with a small circle (<b>bubble</b>) at the output. The bubble means inversion, and it shows that the active output state is LOW (0).']} />
          <${Grow} />
          <${Hand}>${t('tap the A box', 'دوس على مربع A')}</${Hand}>`, t('The NOT gate', 'بوابة NOT')),

        page(html`
          <${H2}>${t('A pulse walks into an inverter', 'نبضة داخلة على inverter')}</${H2}>
          ${S('LOW in, HIGH out. HIGH in, LOW out: an <b>inverted output pulse</b>. The slide\'s input is 0 1 0 1 0:', 'يدخل LOW يطلع HIGH، والعكس: يعني <b>نبضة مقلوبة</b>. مدخل الـ slide هو <bdi dir="ltr">0 1 0 1 0</bdi>:')}
          <${Waves} type="NOT" ins=${{ A: [0, 1, 0, 1, 0] }} name="Z" />
          <${UL} items=${A ? ['الـ rising edge بتاعة المدخل والـ falling edge بتاعة الخرج بيحصلوا <b>في نفس اللحظة</b> (نظريًا).', 'وكمان الـ falling edge في المدخل مع الـ rising edge في الخرج.', 'في الواقع فيه <b>تأخير صغير جدًا</b>.'] : ['The rising edge of the input and the falling edge of the output occur at the <b>same time</b> (ideally).', 'So do the falling edge of the input and the rising edge of the output.', 'In practice there is a <b>very small delay</b>.']} />
          <${Grow} />
          <${Talk} who="clock">${X('That small delay has a name. We meet it later: <b>propagation delay</b>.', 'التأخير الصغير ده ليه اسم، وهنقابله بعدين: <b>propagation delay</b>.')}</${Talk}>`),

        page(html`
          <${H2}>${t("Eight inverters = 1's complement", "تمن inverters يعملوا الـ 1's complement")}</${H2}>
          ${S('One inverter for each bit of an 8-bit number. The bits enter at the top, the 1\'s complement appears below. The figure of the slide has 11010001. Tap any bit.', 'حط inverter لكل bit في رقم 8 bits. الأرقام داخلة من فوق والـ 1\'s complement طالع من تحت. رسمة الـ slide فيها <bdi dir="ltr">11010001</bdi>. دوس على أي bit.')}
          <${Ones} />
          <${Grow} />
          <${Talk} who="dev" flip=${true}>${X('In Chapter 2 I flipped the bits by hand. Here eight little triangles do it at once.', 'في الفصل التاني كنت بقلب الـ bits بإيدي. هنا 8 مثلثات صغيرين بيعملوها مرة واحدة.')}</${Talk}>`),

        page(Q(mq('b-inv0', /^When the input to an inverter is LOW/), mq('b-inv1', /^An inverter performs an operation known as/)), t('Questions on NOT', 'أسئلة على الـ NOT')),
        page(html`${Q(mq('b-not0', /^A NOT gate cannot have more/), mq('e-inv1', /^An inverter:/))}`),

        page(html`
          <${H1}>${t('AND: all or nothing', 'الـ AND: يا كله يا بلاش')}</${H1}>
          ${S('Two <b>or more</b> inputs (n &gt;= 2), one output. It performs <b>logical multiplication</b>: 0.0 = 0, 0.1 = 0, 1.0 = 0, 1.1 = 1.', 'ليها مدخلين <b>أو أكتر</b> ومخرج واحد. بتعمل <b>logical multiplication</b>: <span class="ltr">0.0 = 0 &nbsp; 0.1 = 0 &nbsp; 1.0 = 0 &nbsp; 1.1 = 1</span>')}
          <${GateT} type="AND" f="AB" z="A.B" k0=${3} />
          <${Def}>${X('It produces a <b>HIGH output only when all of the inputs are HIGH</b>. When any of the inputs is LOW, the output is LOW.', 'بتطلع <b>HIGH بس لما كل المدخلات تبقى HIGH</b>. ولو أي مدخل LOW، الخرج LOW.')}</${Def}>
          <${Grow} />
          ${S('Symbol: a flat back and a round, D-shaped front, no bubble. Equation: Z = A.B.C ... N, and the dot may be left out: ABC.', 'الشكل: ضهرها مستوي ووشها مدوّر زي حرف D ومفيش bubble. والمعادلة <bdi dir="ltr">Z = A.B.C ... N</bdi>، وممكن نشيل النقطة: <bdi dir="ltr">ABC</bdi>.')}`, t('The AND gate', 'بوابة AND')),

        page(html`
          <${H2}>${t('AND in time', 'الـ AND مع الوقت')}</${H2}>
          <${Waves} type="AND" ins=${{ A: [1, 0, 1, 1, 0], B: [1, 1, 1, 0, 0] }} ticks=${['t1', 't2', 't3', 't4', 't5']} />
          ${S('Look down each column: X is 1 only where A and B are both 1.', 'بص على كل عمود: الـ X بـ 1 بس لما A و B الاتنين 1.')}
          <${H3}>${t('Three inputs: C is LOW too early', 'تلات مدخلات: الـ C نزلت بدري')}</${H3}>
          <${Waves} type="AND" rh=${26} ins=${{ A: [0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0], B: [0, 1, 1, 0, 0, 1, 1, 0, 0, 1, 1], C: [1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0] }} />
          ${S('A and B are HIGH together three times, but C is already LOW at the third, so X has only <b>two pulses</b>.', 'الـ A والـ B بقوا HIGH مع بعض 3 مرات، بس C كانت نزلت LOW في التالتة، فالـ X فيه <b>نبضتين بس</b>.')}`),

        page(html`
          <${H1}>${t('The seat belt alarm', 'إنذار حزام الأمان')}</${H1}>
          <${Def}>${X('Basic purpose of an AND gate: to determine when certain conditions are <b>simultaneously true</b>, as indicated by HIGH levels on all of its inputs.', 'الهدف الأساسي من الـ AND gate: تعرف إمتى شروط معينة <b>متحققة كلها في نفس الوقت</b>، يعني كل المدخلات HIGH.')}</${Def}>
          <${TB} cols="auto 1fr" rows=${A ? [['A', 'بتبقى HIGH لو <b>العربية دايرة</b> (ignition on)'], ['B', 'بتبقى HIGH لو <b>الحزام مش مربوط</b>'], ['C', 'الـ <b>timer</b>: بيبدأ مع تشغيل العربية، وبيفضل HIGH لمدة <b><bdi dir="ltr">30 s</bdi></b>']] : [['A', 'HIGH if the <b>ignition switch is on</b>'], ['B', 'HIGH if the <b>seat belt is unbuckled</b>'], ['C', 'a <b>timer</b> started by the ignition: HIGH for <b>30 s</b>']]} />
          ${S('If <b>all three conditions exist</b>, the output is HIGH and an audible alarm reminds the driver. It stops when the belt is buckled, or after 30 s.', 'لو <b>التلات شروط اتحققوا</b>، الخرج HIGH والإنذار يفكّر السواق. وبيقف لما الحزام يتربط، أو بعد <bdi dir="ltr">30 s</bdi>.')}
          <${Grow} />
          <${Hand} red=${true}>${t('asked in two finals: it is AND', 'جت في امتحانين: الإجابة AND')}</${Hand}>`, t('The seat belt alarm', 'إنذار الحزام')),

        page(fig('lo-belt', 'Drive it yourself', 'سوق بنفسك')),
        page(Q(mq('e-belt1', /Seat Belt Alarm System is an application to use OR/), mq('e-belt2', /Seat Belt Alarm System, is an application to use XOR/))),

        page(html`
          <${H2}>${t('AND as a door for a signal', 'الـ AND باب بيعدّي الإشارة')}</${H2}>
          ${S('Book: one input is an <b>enable</b> pulse. While it is HIGH the signal passes, while it is LOW the signal is <b>inhibited</b>. A <b>frequency counter</b> uses an enable pulse of precisely 1 ms:', 'من الكتاب: مدخل منهم نبضة <b>enable</b>. طول ما هي HIGH الإشارة بتعدّي، ولما تبقى LOW الإشارة <b>inhibited</b>. الـ <b>frequency counter</b> بيستخدم enable عرضها <bdi dir="ltr">1 ms</bdi> بالظبط:')}
          <${Counter} />
          ${S('1000 pulses in 1 ms would be <b>1 MHz</b>. Between enable pulses the counter is reset, so it starts at zero each time.', 'لو عدّى 1000 نبضة في <bdi dir="ltr">1 ms</bdi> يبقى <b><bdi dir="ltr">1 MHz</bdi></b>. وبين كل enable والتانية العداد بيتصفّر عشان يبدأ من الأول.')}`, t('Enable and inhibit', 'الـ enable والـ inhibit')),

        page(Q(mq('b-and1', /^If all inputs to an AND gate are 1/), mq('e-and2', /^The output of an AND gate is LOW when/)), t('Questions on AND', 'أسئلة على الـ AND')),
        page(html`
          <${H1}>${t('OR: any one will do', 'الـ OR: واحد كفاية')}</${H1}>
          ${S('Two <b>or more</b> inputs, one output. It performs <b>logical addition</b>: 0 + 0 = 0, 0 + 1 = 1, 1 + 0 = 1, <b>1 + 1 = 1</b>.', 'ليها مدخلين <b>أو أكتر</b> ومخرج واحد. بتعمل <b>logical addition</b>: <span class="ltr">0 + 0 = 0 &nbsp; 0 + 1 = 1 &nbsp; 1 + 0 = 1 &nbsp; <b>1 + 1 = 1</b></span>')}
          <${GateT} type="OR" f="A + B" k0=${2} />
          <${Def}>${X('It produces a <b>HIGH when any of the inputs is HIGH</b>. The output is <b>LOW only when all of the inputs are LOW</b>.', 'بتطلع <b>HIGH لو أي مدخل HIGH</b>. والخرج <b>LOW بس لما كل المدخلات LOW</b>.')}</${Def}>
          ${S('Symbol: a curved back and a pointed front, no bubble. Equation: Z = A + B + C ... + N.', 'الشكل: ضهرها مقوّس ووشها مدبب ومفيش bubble. والمعادلة <bdi dir="ltr">Z = A + B + C ... + N</bdi>.')}
          <${Grow} />
          <${Hand} red=${true}>${t('1 + 1 is 1, not 10: no carry in Boolean addition', 'هنا ⁦1 + 1⁩ بـ 1 مش 10: مفيش carry')}</${Hand}>`, t('The OR gate', 'بوابة OR')),

        page(html`
          <${H2}>${t('OR in time', 'الـ OR مع الوقت')}</${H2}>
          <${Waves} type="OR" ins=${{ A: [1, 0, 0, 1], B: [1, 1, 0, 0] }} ticks=${['t1', 't2', 't3', 't4']} />
          ${S('X is LOW only in t3, where both inputs are LOW.', 'الـ X بـ LOW في t3 بس، عشان المدخلين LOW.')}
          <${H3}>${t('Three inputs: C holds X up', 'تلات مدخلات: الـ C رافعة الـ X')}</${H3}>
          <${Waves} type="OR" rh=${26} ins=${{ A: [0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0], B: [0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0], C: [0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0] }} />
          ${S('X has a pulse for every pulse of A or B, and stays HIGH during the <b>whole</b> pulse of C.', 'الـ X فيها نبضة مع كل نبضة في A أو B، وبتفضل HIGH <b>طول</b> نبضة C.')}`),

        page(html`
          <${H1}>${t('The intrusion alarm', 'إنذار السرقة')}</${H1}>
          ${S('An <b>intrusion detection and alarm system</b> guards a room with <b>two windows and a door</b>. The sensors are magnetic switches: <b>HIGH when open, LOW when closed</b>.', 'الـ <b>intrusion detection and alarm system</b> بيحمي أوضة فيها <b>شباكين وباب</b>. الـ sensors مفاتيح مغناطيسية: <b>HIGH لو مفتوح و LOW لو مقفول</b>.')}
          ${S('All secured: three LOWs. When one of them is opened, that input goes HIGH and the output goes HIGH. It then <b>activates and latches</b> an alarm circuit to warn of the intrusion.', 'كله مقفول: 3 مرات LOW. لو واحد اتفتح، المدخل بتاعه HIGH والخرج HIGH، وده <b>بيشغّل الإنذار ويثبّته</b> (activates and latches).')}
          <${Two} a=${[t('All needed: AND', 'كله لازم: AND'), t('Every condition must be true at once. Seat belt alarm.', 'كل الشروط لازم تتحقق مع بعض. زي إنذار الحزام.')]} b=${[t('Any one: OR', 'واحد كفاية: OR'), t('Any one condition is enough. Intrusion alarm.', 'أي شرط لوحده كفاية. زي إنذار السرقة.')]} />
          <${Box} kind="watch">${S('Three inputs ABC. An AND gives 0 for <b>both</b> 000 and 011. An OR gives 0 for 000 <b>only</b>.', 'عندك 3 مدخلات. الـ AND بتطلع 0 مع <bdi dir="ltr">000</bdi> ومع <bdi dir="ltr">011</bdi> <b>الاتنين</b>. أما الـ OR فمع <bdi dir="ltr">000</bdi> <b>بس</b>.')}</${Box}>
          <${Grow} />
          <${Hand} red=${true}>${t('in five of the finals: the answer is OR', 'جت في 5 امتحانات: الإجابة OR')}</${Hand}>`, t('The intrusion alarm', 'إنذار السرقة')),

        page(fig('lo-alarm', 'Try to break in', 'جرّب تقتحم الأوضة')),
        page(Q(mq('e-int1', /intrusion detection and alarm system, is an application to use OR/), mq('e-int2', /alarm system are an application to use AND/))),
        page(Q(mq('b-or0', /^If any input to an OR gate is zero/), mq('e-or1', /^The output of an OR gate is LOW when/)), t('Questions on OR', 'أسئلة على الـ OR')),
        page(Q(mq('e-and0', /^The output of an AND gate with inputs A, B and C is 0/), mq('b-or2', /^The output of an OR gate with inputs A, B and C is 0/))),

        page(html`
          <${Fireside} sub=${t("Tonight's talk: AND and OR. Who should guard the house?", 'كلام الليلة: الـ AND والـ OR. مين يحرس البيت؟')} />
          <${Chat} names=${['AND', 'OR']} lines=${A ? [
            [0, 'أنا بتاع الدقة. مش بنطق غير لما الكل يوافق.'], [1, 'طب والحرامي دخل من شباك واحد. هتستنى يفتح الباب كمان؟'], [0, 'ماشي، البيت ليك. بس العربية ليا.'], [1, 'ليه؟ أنا هفكّر السواق أول ما يدوّر.'], [0, 'هتزنّ عليه وهو رابط الحزام! أنا بستنى التلات شروط.'], [1, 'اتفقنا: كله لازم يبقى إنت، وأي واحد يبقى أنا.']
          ] : [
            [0, 'I am careful. I say nothing until everybody agrees.'], [1, 'The burglar came through one window. Will you wait until he opens the door too?'], [0, 'Fine, take the house. The car is mine.'], [1, 'Why? I would warn the driver as soon as he starts.'], [0, 'And beep at him with his belt on! I wait for all three conditions.'], [1, 'Deal. All of them: you. Any of them: me.']
          ]} />
          <${Grow} />
          <${Hand}>${t('read the sentence: "all" or "any"?', 'اقرا الجملة: "كل" ولا "أي"؟')}</${Hand}>`),
        page(html`
          <${H1}>${t('NAND: AND that says no', 'الـ NAND هي AND بس بالعكس')}</${H1}>
          ${S('A <b>NOT-AND</b> operation: an AND gate followed by a NOT gate. Two or more inputs, one output.', 'عملية <b>NOT-AND</b>: يعني AND gate وبعدها NOT. مدخلين أو أكتر ومخرج واحد.')}
          <${GateT} type="NAND" f="(AB)'" z="(A.B)'" k0=${3} />
          <${Def}>${X('The output is <b>LOW only when all the inputs are HIGH</b>. When any of the inputs is LOW, the output is HIGH.', 'الخرج <b>LOW بس لما كل المدخلات HIGH</b>. ولو أي مدخل LOW، الخرج HIGH.')}</${Def}>
          ${S('Symbol: the AND symbol with a <b>bubble</b> on the output. The bubble tells that LOW (0) is the active output level.', 'الشكل: رمز الـ AND وعلى الخرج <b>bubble</b>. ومعناها إن الـ LOW (0) هو الـ active output level.')}
          <${Grow} />
          <${Hand}>${t('AND table, upside down', 'جدول الـ AND مقلوب')}</${Hand}>`, t('The NAND gate', 'بوابة NAND')),

        page(html`
          <${H2}>${t('Three inputs into a NAND', 'تلات مدخلات داخلين NAND')}</${H2}>
          ${S('Slide example: find the intervals where A, B and C are HIGH <b>together</b>. There are two of them.', 'مثال الـ slide: دوّر على الفترات اللي فيها A و B و C كلهم HIGH <b>مع بعض</b>. هتلاقي اتنين.')}
          <${Waves} type="NAND" ins=${{ A: [0, 1, 1, 0, 1, 1, 0, 0], B: [1, 1, 0, 0, 1, 1, 1, 0], C: [0, 1, 1, 1, 0, 1, 1, 0] }} />
          ${S('X goes LOW <b>twice</b> and is HIGH the rest of the time. (Our levels, the same idea as the slide\'s waves.)', 'الـ X بتنزل LOW <b>مرتين</b>، وباقي الوقت HIGH. (الأرقام من عندنا، ونفس فكرة رسمة الـ slide.)')}
          <${Box} kind="watch">${S('‡ A 3-input NAND is (ABC)\', <b>not</b> two NANDs in a row. For A = 0, B = 1, C = 1: (ABC)\' = 1, but (A NAND B) NAND C = 0.', '‡ الـ NAND بـ 3 مدخلات معناها <bdi dir="ltr">(ABC)\'</bdi>، <b>مش</b> اتنين NAND ورا بعض. جرّب <bdi dir="ltr">A = 0, B = 1, C = 1</bdi>: الأولى بـ 1، بس <bdi dir="ltr">(A NAND B) NAND C</bdi> بـ 0.')}</${Box}>`),

        page(html`
          <${H2}>${t('Same gate, second job: negative-OR', 'نفس الـ gate وشغلانة تانية: negative-OR')}</${H2}>
          ${S('Use a NAND to <b>detect one or more LOWs</b> on its inputs, rather than all HIGHs, and it performs the <b>negative-OR</b> operation: X is HIGH when either A or B is LOW, or both.', 'لو استخدمنا الـ NAND عشان <b>تكتشف LOW واحد أو أكتر</b> على المدخلات، بدل ما تستنى كله HIGH، يبقى بتعمل <b>negative-OR</b>: الخرج HIGH لو A أو B أو الاتنين LOW.')}
          <${Lok} draw=${L => html`<${L.Svg} w=${310} h=${82} label="NAND symbol equals the negative-OR symbol"><${L.Gate} type="NAND" x=${30} y=${12} /><text x="155" y="37" textAnchor="middle">=</text><${L.Gate} type="OR" neg=${true} x=${205} y=${12} /><text x="58" y="76" textAnchor="middle" className="lok-mu">NAND</text><text x="230" y="76" textAnchor="middle" className="lok-mu">negative-OR</text></${L.Svg}>`} />
          ${S('An OR symbol with a bubble on each input: "negative" means the inputs are <b>active when LOW</b>. It is the same physical gate: ' + "<math><mrow><mrow><mover accent=\"true\" class=\"tml-overline\"><mrow><mi>A</mi><mi>B</mi></mrow><mo stretchy=\"true\">‾</mo></mover></mrow><mo>=</mo><mrow><mover accent=\"true\" class=\"tml-overline\"><mi>A</mi><mo stretchy=\"true\">‾</mo></mover></mrow><mo>+</mo><mrow><mover accent=\"true\" class=\"tml-overline\"><mi>B</mi><mo stretchy=\"true\">‾</mo></mover></mrow></mrow></math>", 'رمز OR وعلى كل مدخل bubble. كلمة negative معناها إن المدخلات <b>شغالة لما تبقى LOW</b>. وهي نفس القطعة بالظبط: ' + "<math><mrow><mrow><mover accent=\"true\" class=\"tml-overline\"><mrow><mi>A</mi><mi>B</mi></mrow><mo stretchy=\"true\">‾</mo></mover></mrow><mo>=</mo><mrow><mover accent=\"true\" class=\"tml-overline\"><mi>A</mi><mo stretchy=\"true\">‾</mo></mover></mrow><mo>+</mo><mrow><mover accent=\"true\" class=\"tml-overline\"><mi>B</mi><mo stretchy=\"true\">‾</mo></mover></mrow></mrow></math>")}
          <${Def}>${X('<b>Two chemical tanks</b> (book): each sensor is HIGH while its tank is more than one-quarter full. A NAND gives LOW when both are HIGH: the <b>green LED</b>, which turns on with a LOW, says both are fine. Used as negative-OR, a HIGH turns on the <b>red LED</b> when at least one tank falls to a quarter.', '<b>خزانين كيماويات</b> (من الكتاب): كل sensor بيبقى HIGH طول ما خزانه أكتر من الربع. الـ NAND بتطلع LOW لما الاتنين HIGH: فالـ <b>green LED</b> اللي بتنوّر بالـ LOW تقول كله تمام. وكـ negative-OR، الـ HIGH بينوّر الـ <b>red LED</b> لو خزان واحد على الأقل نزل للربع.')}</${Def}>`),

        page(html`
          <${H1}>${t('NOR: only silence is HIGH', 'الـ NOR: محدش يتكلم')}</${H1}>
          ${S('A <b>NOT-OR</b> operation: an OR gate followed by an inverter. Two or more inputs, one output.', 'عملية <b>NOT-OR</b>: يعني OR gate وبعدها inverter. مدخلين أو أكتر ومخرج واحد.')}
          <${GateT} type="NOR" f="(A + B)'" k0=${0} />
          <${Def}>${X('The output is <b>HIGH only when all of its inputs are LOW</b>. It is LOW when any input is HIGH.', 'الخرج <b>HIGH بس لما كل المدخلات LOW</b>. ولو أي مدخل HIGH، الخرج LOW.')}</${Def}>
          <${Waves} type="NOR" rh=${26} ins=${{ A: [0, 1, 1, 1, 0, 0, 0, 0, 0], B: [0, 0, 1, 1, 1, 1, 0, 0, 0], C: [0, 0, 0, 0, 1, 1, 1, 0, 0] }} />
          ${S('Slide example, 3 inputs: A, B and C overlap. X is LOW from the moment <b>A rises</b> until <b>C falls</b>.', 'مثال الـ slide بـ 3 مدخلات متداخلين: الـ X بـ LOW من أول ما <b>A تطلع</b> لحد ما <b>C تنزل</b>.')}`, t('The NOR gate', 'بوابة NOR')),

        page(html`
          <${H2}>${t('NOR as negative-AND: is every wheel down?', 'الـ NOR كـ negative-AND: العجل نزل كله؟')}</${H2}>
          ${S('Use a NOR to <b>detect all LOWs</b> and it performs the <b>negative-AND</b> operation: X is HIGH only when both A and B are LOW. Symbol: an AND with a bubble on each input: ' + "<math><mrow><mrow><mover accent=\"true\" class=\"tml-overline\"><mrow><mi>A</mi><mo>+</mo><mi>B</mi></mrow><mo stretchy=\"true\">‾</mo></mover></mrow><mo>=</mo><mrow><mover accent=\"true\" class=\"tml-overline\"><mi>A</mi><mo stretchy=\"true\">‾</mo></mover></mrow><mspace width=\"0.1667em\"></mspace><mrow><mover accent=\"true\" class=\"tml-overline\"><mi>B</mi><mo stretchy=\"true\">‾</mo></mover></mrow></mrow></math>", 'لو استخدمنا الـ NOR عشان <b>تكتشف إن الكل LOW</b> يبقى بتعمل <b>negative-AND</b>: الخرج HIGH بس لما A و B الاتنين LOW. الرمز AND وعلى كل مدخل bubble: ' + "<math><mrow><mrow><mover accent=\"true\" class=\"tml-overline\"><mrow><mi>A</mi><mo>+</mo><mi>B</mi></mrow><mo stretchy=\"true\">‾</mo></mover></mrow><mo>=</mo><mrow><mover accent=\"true\" class=\"tml-overline\"><mi>A</mi><mo stretchy=\"true\">‾</mo></mover></mrow><mspace width=\"0.1667em\"></mspace><mrow><mover accent=\"true\" class=\"tml-overline\"><mi>B</mi><mo stretchy=\"true\">‾</mo></mover></mrow></mrow></math>")}
          <${Lok} draw=${L => html`<${L.Svg} w=${310} h=${82} label="NOR symbol equals the negative-AND symbol"><${L.Gate} type="NOR" x=${30} y=${12} /><text x="155" y="37" textAnchor="middle">=</text><${L.Gate} type="AND" neg=${true} x=${205} y=${12} /><text x="58" y="76" textAnchor="middle" className="lok-mu">NOR</text><text x="230" y="76" textAnchor="middle" className="lok-mu">negative-AND</text></${L.Svg}>`} />
          <${Def}>${X('<b>Aircraft landing gear</b> (book): each of three sensors gives <b>LOW when its gear is extended</b>, HIGH when it is retracted.', '<b>عجل الطيارة</b> (من الكتاب): عندنا 3 sensors، كل واحد بيطلع <b>LOW لما العجلة تنزل</b> و HIGH لما تبقى مرفوعة.')}</${Def}>
          <${TB} cols="auto 1fr" rows=${A ? [['Green LED', 'الـ NOR كـ negative-AND: التلاتة LOW فالخرج HIGH. كل العجل نازل.'], ['Red LED', 'بوابة NOR تانية: بتطلع LOW لو عجلة أو أكتر لسه مرفوعة، فالأحمر ينوّر.']] : [['Green LED', 'the NOR as negative-AND: all three LOW give a HIGH. All gear extended.'], ['Red LED', 'a second NOR gives a LOW if one or more gears stay retracted, and the red LED turns on.']]} />`),

        page(Q(mq('e-nand', /^A NAND gate can be considered/), mq('e-nor', /^Which gate gives a HIGH output only when all inputs are LOW/)), t('Questions on NAND and NOR', 'أسئلة NAND و NOR')),
        page(Q(mq('b-nor', /^A NOR gate can be considered/), mq('e-inv2', /^What does an inverter do/))),

        page(html`
          <${H1}>${t('XOR: vive la différence', 'الـ XOR: يعشق الاختلاف')}</${H1}>
          ${S('<b>Exclusive-OR</b>, abbreviated EX-OR or X-OR: a special type of gate, used in the <b>half adder, full adder and subtractor</b>.', 'اسمها <b>exclusive-OR</b> واختصارها EX-OR أو X-OR: نوع خاص، بنستخدمه في الـ <b>half adder والـ full adder والـ subtractor</b>.')}
          <${GateT} type="XOR" f="A ⊕ B" k0=${1} />
          ${U("Z = A ⊕ B = A'B + AB'")}
          <${Def}>${X('The output is <b>HIGH only when the two inputs are at opposite levels</b>. It is LOW when both are HIGH or both are LOW.', 'الخرج <b>HIGH بس لما المدخلين يبقوا عكس بعض</b>. و LOW لما الاتنين HIGH أو الاتنين LOW.')}</${Def}>
          <${Grow} />
          <${Hand} arrow="up">${t('the OR symbol with an extra curved line at the back', 'رمز الـ OR ومعاه خط مقوّس زيادة في الضهر')}</${Hand}>`, t('The XOR gate', 'بوابة XOR')),

        page(html`
          <${H2}>${t('Which twin is lying?', 'مين في التوأم بيكدب؟')}</${H2}>
          ${S('Slide example: <b>two identical circuits operating in parallel</b>. While both work properly their outputs are always the same. Devise a way to detect a failure. <b>Solution:</b> an XOR.', 'مثال الـ slide: <b>دايرتين متطابقتين شغالين على التوازي</b>. طول ما الاتنين سليمين، الخرجين زي بعض. عايزين نكتشف العطل. <b>الحل:</b> XOR.')}
          <${Twins} />
          <${Grow} />
          <${Hand}>${t('break one, then break both', 'عطّل واحدة، وبعدين الاتنين')}</${Hand}>`, t('Detecting a failure', 'اكتشاف العطل')),

        page(html`
          <${H2}>${t('XOR adds bits', 'الـ XOR بتجمع bits')}</${H2}>
          ${S('It is a <b>modulo-2 adder</b>: 0 + 0 = 0, 0 + 1 = 1, 1 + 0 = 1, and for 1 + 1 the sum is 0 but <b>the carry of 1 is lost</b>.', 'هي <b>modulo-2 adder</b>: بتجمع اتنين bits. ولما نجمع 1 و 1 المجموع 0 بس <b>الـ carry بيضيع</b>.')}
          ${S('‡ The slides say an XOR has n inputs, the book says only two. For more bits, XOR gates are connected in a <b>chain</b>, and the result is 1 when the number of 1s is <b>odd</b>.', '‡ الـ slides بتقول إن الـ XOR ليها n مدخلات، والكتاب بيقول مدخلين بس. لأكتر من كده بنوصل XORs <b>ورا بعض</b>، والنتيجة 1 لو عدد الوحايد <b>فردي</b>.')}
          <${Box} kind="exam" title=${PT}>${pq('p-int', /^One interval of a timing diagram/)}</${Box}>`),

        page(html`
          <${H1}>${t('XNOR: only matching pairs', 'الـ XNOR: المتشابهين بس')}</${H1}>
          ${S('<b>Exclusive-NOR</b>, abbreviated EX-NOR or X-NOR. Its output is the <b>opposite of the XOR</b> output. Symbol: the XOR with a bubble.', 'اسمها <b>exclusive-NOR</b> واختصارها EX-NOR أو X-NOR. خرجها <b>عكس الـ XOR</b>. والرمز XOR وعليها bubble.')}
          <${GateT} type="XNOR" f="(A ⊕ B)'" z="A ⊙ B" k0=${3} />
          ${U("Z = A ⊙ B = A'B' + AB")}
          <${Def}>${X('The output is <b>HIGH only when both inputs are the same</b>, and LOW when they are at opposite levels.', 'الخرج <b>HIGH بس لما المدخلين زي بعض</b>، و LOW لما يبقوا عكس بعض.')}</${Def}>
          <${Grow} />
          ${S('The slides say it can also be used in the half adder, full adder and subtractor. In Lecture 6 it is the 1-bit <b>equality comparator</b>.', 'الـ slides بتقول إنها كمان بتستخدم في الـ half adder والـ full adder والـ subtractor. وفي المحاضرة 6 هي الـ <b>equality comparator</b> لـ bit واحد.')}`, t('The XNOR gate', 'بوابة XNOR')),

        page(html`
          <${H2}>${t('XOR and XNOR on one screen', 'الـ XOR والـ XNOR على شاشة واحدة')}</${H2}>
          <${Lok} draw=${L => { const a = [1, 1, 0, 0, 1, 0], b = [0, 1, 1, 0, 0, 1]; return html`<${L.Timing} w=${310} rh=${38} lab=${52} n=${6} vals=${true} marks=${[1, 2, 3, 4, 5]} rows=${[{ t: 'A', b: a }, { t: 'B', b }, { t: 'XOR', b: a.map((x, i) => L.GATE.XOR([x, b[i]])), out: true }, { t: 'XNOR', b: a.map((x, i) => L.GATE.XNOR([x, b[i]])), c: 'var(--pen)' }]} label="A, B, XOR and XNOR waveforms" />`; }} />
          <${UL} items=${A ? ['قارن المدخلين في كل فترة.', 'لو <b>عكس بعض</b>: الـ XOR بـ 1.', 'لو <b>زي بعض</b>: الـ XNOR بـ 1.', 'الخرجين دايمًا عكس بعض.'] : ['Compare the two inputs in each interval.', '<b>Opposite</b>: XOR = 1.', '<b>Same</b>: XNOR = 1.', 'The two outputs are always opposite to each other.']} />
          <${Grow} />
          <${Talk} who="lens">${X('In the exam, write the 0s and 1s under the waves first. Then draw.', 'في الامتحان، اكتب الـ 0 والـ 1 تحت الـ waves الأول. وبعدين ارسم.')}</${Talk}>`),

        page(Q(mq('e-xnor', /^A certain system contains two identical circuits/)), t('Questions on XOR', 'أسئلة على الـ XOR')),
        page(Q(mq('e-xor0', /^The output of an exclusive-OR is 0 if/))),

        page(fig('lo-gates', 'All seven on one bench', 'السبعة على ترابيزة واحدة')),
        page(html`
          <${H2}>${t('Learn each gate by its special row', 'احفظ كل gate بالصف المميز بتاعها')}</${H2}>
          <${TB} ltr=${true} head=${true} cols="1.1fr 1fr 1fr 1fr 1fr" rows=${[['AB', '00', '01', '10', '11'], ...['AND', 'OR', 'NAND', 'NOR', 'XOR', 'XNOR'].map(g => [g, ...[[0, 0], [0, 1], [1, 0], [1, 1]].map(p => { const s = p[0] + p[1], v = { AND: s === 2, OR: s > 0, NAND: s < 2, NOR: s === 0, XOR: s === 1, XNOR: s !== 1 }[g]; return v ? '<b>1</b>' : '0'; })])]} />
          <${UL} items=${A ? ['الـ AND: بـ 1 للوحايد كلهم. والـ NAND: بـ 0 للوحايد كلهم.', 'الـ OR: بـ 0 للأصفار كلهم. والـ NOR: بـ 1 للأصفار كلهم.', 'الـ XOR: بـ 1 للمختلف. والـ XNOR: بـ 1 للمتشابه.'] : ['AND: 1 only for all 1s. NAND: 0 only for all 1s.', 'OR: 0 only for all 0s. NOR: 1 only for all 0s.', 'XOR: 1 for different. XNOR: 1 for same.']} />
          <${Grow} />
          <${Hand}>${t('cover the table and rebuild it from three lines', 'غطّي الجدول واعمله من التلات سطور')}</${Hand}>`, t('All gates side by side', 'كل الـ gates جنب بعض')),
        page(html`<${Box} kind="pencil" title=${t('Who am I?', 'أنا مين؟')}>${S('One output column each time. Name the gate.', 'كل مرة عمود خرج واحد. قول اسم الـ gate.')}</${Box}><${Guess} />`),
        page(fig('lo-wave', 'The waveform method', 'طريقة رسم الـ waveform')),
        page(html`
          <${H2}>${t('Two pulses that overlap a little', 'نبضتين متداخلين حتة صغيرة')}</${H2}>
          ${S('Book exercise. One pulse goes HIGH at t = 0 and back LOW at 1 ms. The other goes HIGH at 0.8 ms and back LOW at 3 ms. Both are HIGH only from <b>0.8 to 1 ms</b>. At least one is HIGH from <b>0 to 3 ms</b>.', 'تمرين الكتاب. نبضة HIGH من 0 لحد <bdi dir="ltr">1 ms</bdi>، والتانية من <bdi dir="ltr">0.8 ms</bdi> لحد <bdi dir="ltr">3 ms</bdi>. الاتنين HIGH مع بعض من <b><bdi dir="ltr">0.8 to 1 ms</bdi></b> بس، وواحدة على الأقل من <b><bdi dir="ltr">0 to 3 ms</bdi></b>.')}
          <${Pulses} />
          <${Grow} />
          <${Hand}>${t('the next three questions are this picture', 'التلات أسئلة الجايين هم الرسمة دي')}</${Hand}>`, t('Pulses at a gate', 'نبضات على gate')),
        page(Q(mq('b-pn', /2-input NAND gate\. One pulse/))),
        page(Q(mq('b-pr', /2-input NOR gate\. One pulse/))),
        page(Q(mq('b-px', /exclusive-OR gate\. One pulse/))),

        page(html`
          <${H2}>${t('Nobody is instant', 'مفيش حاجة في نفس اللحظة')}</${H2}>
          <${Def}>${X('<b>Propagation delay time:</b> the time interval between an input transition and the corresponding output transition.', 'الـ <b>propagation delay time</b>: الوقت بين تغيّر المدخل وتغيّر الخرج المقابل ليه.')}</${Def}>
          <${TB} cols="auto 1fr" rows=${[[L2('t<sub>PHL</sub>'), t('the output goes from <b>HIGH to LOW</b>', 'الخرج بينزل من <b>HIGH لـ LOW</b>')], [L2('t<sub>PLH</sub>'), t('the output goes from <b>LOW to HIGH</b>', 'الخرج بيطلع من <b>LOW لـ HIGH</b>')]]} />
          ${Q(mq('b-tphl', /^A positive-going pulse is applied to an inverter/))}`, t('Propagation delay', 'الـ propagation delay')),

        page(html`
          <${H1}>${t('NAND builds everything', 'الـ NAND بتبني كل حاجة')}</${H1}>
          <${Def}>${X('The NAND gate is a <b>universal gate</b>: NAND gates can be used in combination to perform the AND, OR and inverter operations. The NOR gate is universal too.', 'الـ NAND اسمها <b>universal gate</b>: ممكن نركّب منها الـ AND والـ OR والـ inverter. والـ NOR كمان universal.')}</${Def}>
          <${TB} cols="auto 1fr auto" head=${true} rows=${A ? [['بتعمل', 'التوصيل', 'العدد'], ['NOT', 'وصّل A على المدخلين', '1'], ['AND', 'بوابة NAND وبعدها الدايرة الأولى', '2'], ['OR', 'اقلب A واقلب B، وبعدين NAND', '3']] : [['Acts as', 'Connection', 'NANDs'], ['NOT', 'A joined to both inputs', '1'], ['AND', 'a NAND, then circuit 1', '2'], ['OR', 'invert A, invert B, then NAND', '3']]} />
          ${U("NOT: (A.A)' = <b>A'</b>", "AND: ((AB)')' = <b>AB</b>", "OR: (A'.B')' = <b>A + B</b>")}
          <${Grow} />
          <${Talk} who="cust">${X('One kind of part in my box, and I can build any circuit? Sold.', 'يعني نوع واحد من القطع في الدرج وأبني بيه أي دايرة؟ اشتريت.')}</${Talk}>`, t('The universal NAND', 'الـ NAND بتعمل كله')),
        page(fig('lo-nand', 'Three circuits, only NANDs', 'تلات دواير كلها NAND')),
        page(html`
          <${Box} kind="exam" title=${t('Written, Summer 2022/23, 10 marks', 'مقالي، صيف 2022/23، 10 درجات')}>
            <p className="hf-logic3-ans"><b>Show that circuit (a) acts as NOT gate while the circuit (b) acts as OR gate.</b> (a): one NAND, both inputs joined to A. (b): A into both inputs of one NAND, B into both inputs of another, and the two outputs into a third NAND.</p>
            <${Reveal} id="x-nand"><${Ans} lines=${["<b>(a)</b> Output = (A.A)' = A'. A = 0 gives 1, A = 1 gives 0: a NOT gate.", "<b>(b)</b> The first two NANDs are circuit (a): A' and B'. The third gives X = (A'.B')' = A + B."]} />
              ${TT(['A', 'B'], [{ h: "A'", f: "A'" }, { h: "B'", f: "B'" }, { h: "X = (A'.B')'", f: "(A'B')'" }], { small: true })}</${Reveal}></${Box}>
          <${Dumb} qa=${A ? [
            ['والـ NOR تنفع كده برضه؟', 'أيوه، الـ NOR كمان universal gate.']
          ] : [
            ['Can the NOR do this too?', 'Yes, the NOR gate is universal too.']
          ]} />
          <${Grow} />
          <${Hand}>${t('the last column is the OR table: say so', 'آخر عمود هو جدول الـ OR')}</${Hand}>`),

        page(html`
          <${H1}>${t('From circuit to equation', 'من الدايرة للمعادلة')}</${H1}>
          <${Lok} draw=${L => html`<${L.Circuit} w=${310} h=${122} bare=${true} label="A and B enter an OR, B and C enter a NAND, both enter an XOR, and the XOR output and C enter an OR" inputs=${{ A: [30, 19], B: [30, 53], C: [30, 108] }} outs=${['X']} lab=${{ P: [10, -7], Q: [6, 19], R: [6, -8] }}
            gates=${[{ id: 'P', type: 'OR', x: 82, y: 10, in: [['A', 62], ['B', 62]] }, { id: 'Q', type: 'NAND', x: 82, y: 66, in: [['B', 54], ['C', 62]] }, { id: 'R', type: 'XOR', x: 166, y: 38, in: [['P', 148], ['Q', 148]] }, { id: 'X', type: 'OR', x: 226, y: 62, w: 40, h: 34, in: ['R', ['C', 214]] }]} />`} />
          <${UL} items=${A ? ['<b>سمّي</b> خرج كل gate في النص: P و Q و R.', '<b>اكتب</b> معادلة كل واحدة:'] : ['<b>Name</b> all intermediate logic gates: P, Q, R.', '<b>Write</b> the statement of each one:']} />
          ${U('P = A OR B', 'Q = B NAND C', 'R = P XOR Q', 'X = R OR C')}
          <${UL} items=${A ? ['<b>ارسم</b> الـ truth table: 3 مدخلات يعني 8 صفوف، وعمود لكل واحدة.', '<b>فُك</b> المعادلة من الخرج لورا:'] : ['<b>Draw</b> the truth table: 3 inputs, so 2<sup>3</sup> = 8 rows, one working column each.', '<b>Expand</b> from the output back:']} />
          ${U('X = ((A OR B) XOR (B NAND C)) OR C')}`, t('From a circuit to its table', 'من الدايرة للجدول')),
        page(fig('lo-trace', 'Fill the table, gate by gate', 'املا الجدول بوابة بوابة')),
        page(html`${Q(mq('l-pq', /^For the lecture circuit X/))}
          <${Box} kind="brain">${S('When C = 1 the last OR gives X = 1 at once. X is 0 only for ABC = 010, 100 and 110. So this whole circuit has the same table as <b>X = C + A\'B\'</b>. Four gates, one short expression: Chapter 4 shows how to find it.', 'لما C تبقى 1، آخر OR بتطلع 1 على طول. والـ X بـ 0 بس في <bdi dir="ltr">010, 100, 110</bdi>. يعني الدايرة كلها ليها نفس جدول <b><bdi dir="ltr">X = C + A\'B\'</bdi></b>. إزاي نوصل للمختصر ده؟ في الفصل الرابع.')}</${Box}>`),

        page(html`
          <${H1}>${t('From a sentence to a circuit', 'من جملة لدايرة')}</${H1}>
          ${U('X = 1 if ((A is 1 OR B is 1) AND (A is 1 AND B is 1)) OR (C is NOT 1)')}
          <${UL} items=${A ? ['<b>أعد كتابتها</b>: عبارة "A is 1" تبقى A، وعبارة "C is NOT 1" تبقى NOT C.'] : ['<b>Rewrite</b> it: "A is 1" becomes A, "C is NOT 1" becomes NOT C.']} />
          ${U('X = ((A OR B) AND (A AND B)) OR (NOT C)')}
          <${UL} items=${A ? ['<b>معادلات</b> كل الـ gates اللي في النص:'] : ['<b>Equations</b> of all the intermediate gates:']} />
          ${U('P = A OR B', 'Q = A AND B', 'R = P AND Q', 'S = NOT C', 'X = R OR S')}
          <${UL} items=${A ? ['<b>ارسم الدايرة</b> من المدخل للخرج: خمس gates. الصفحة الجاية.'] : ['<b>Draw the circuit</b> from the inputs to the output: five gates. Turn the page.']} />
          <${Grow} />
          <${Hand}>${t('one bracket = one gate', 'كل قوس بـ gate')}</${Hand}>`, t('From a statement to the circuit', 'من الجملة للدايرة')),
        page(html`
          <${H2}>${t('The five gates, live', 'الخمس gates شغالين')}</${H2}>
          <${State} />
          <${Grow} />
          ${S('R is 1 only when A = B = 1, so (A + B)AB is just AB. X has the same table as <b>AB + C\'</b>, and X = 0 only for 001, 011 and 101.', 'الـ R بـ 1 بس لما A و B الاتنين 1. يعني الـ X ليها نفس جدول <b><bdi dir="ltr">AB + C\'</bdi></b>، وبتبقى 0 بس في <bdi dir="ltr">001, 011, 101</bdi>.')}`),
        page(html`
          <${H1}>${t('Save the wind turbine', 'أنقذ توربينة الرياح')}</${H1}>
          ${S('A safety system has three inputs to a logic circuit. When <b>X = 1</b> the turbine is <b>shut down</b>.', 'نظام أمان ليه 3 مدخلات لدايرة منطقية. لما الـ X تبقى 1، التوربينة <b>تقف</b>.')}
          <${TB} ltr=${true} head=${true} cols="auto 1.3fr 1fr 1fr" rows=${[['', 'Input', '0', '1'], ['S', 'turbine speed', '&lt;= 1000 rpm', '&gt; 1000 rpm'], ['T', 'bearing temperature', '&lt;= 80 °C', '&gt; 80 °C'], ['W', 'wind velocity', '&lt;= 120 kph', '&gt; 120 kph']]} />
          <${P}>${X('<b>X = 1 if any of these occurs:</b>', '<b>الـ X تبقى 1 لو حصل أي واحد من دول:</b>')}</${P}>
          <${UL} items=${A ? ['السرعة <bdi dir="ltr">&lt;= 1000 rpm</bdi> والحرارة <bdi dir="ltr">&gt; 80 °C</bdi>', 'السرعة <bdi dir="ltr">&gt; 1000 rpm</bdi> والرياح <bdi dir="ltr">&gt; 120 kph</bdi>', 'الحرارة <bdi dir="ltr">&lt;= 80 °C</bdi> والرياح <bdi dir="ltr">&gt; 120 kph</bdi>'] : ['speed &lt;= 1000 rpm and temperature &gt; 80 °C', 'speed &gt; 1000 rpm and wind velocity &gt; 120 kph', 'temperature &lt;= 80 °C and wind velocity &gt; 120 kph']} />
          <${Grow} />
          <${Hand}>${t('try it before you turn the page', 'جرّب قبل ما تقلب')}</${Hand}>`, t('The wind turbine', 'توربينة الرياح')),
        page(html`
          <${H2}>${t('Each sentence is one AND', 'كل جملة بـ AND')}</${H2}>
          ${S('"and" = AND. A value of 0 = complement. "any of these" = OR.', 'كلمة "و" تبقى AND. القيمة 0 تبقى complement. وعبارة "أي واحد" تبقى OR.')}
          ${U("(1) S'T", '(2) SW', "(3) T'W", "<b>X = S'T + SW + T'W</b>")}
          ${TT(['S', 'T', 'W'], [{ h: "S'T", f: "S'T" }, { h: 'SW', f: 'SW' }, { h: "T'W", f: "T'W" }, { h: 'X', f: "S'T + SW + T'W" }], { small: true })}
          ${S('Circuit: <b>two inverters, three 2-input ANDs and one 3-input OR</b>. X = 0 only for STW = 000, 100, 110. The slide gives the problem only; this solution was checked on all 8 rows. Same table as W + S\'T.', 'الدايرة: <b>اتنين inverters و 3 بوابات AND بمدخلين و OR واحدة بـ 3 مدخلات</b>. الـ X بـ 0 بس في <bdi dir="ltr">000, 100, 110</bdi>. الـ slide فيها المسألة بس، والحل ده اتراجع على الـ 8 صفوف. ونفس الجدول <bdi dir="ltr">W + S\'T</bdi>.')}`),
        page(fig('lo-turbine', 'Your hand on the controls', 'إيدك على التحكم')),
        page(html`<${Box} kind="exam" title=${PT}>${pq('p-wt', /^In the wind turbine system/)}</${Box}>
          <${Grow} /><${Talk} who="lens">${X('Turn every reading into a 0 or 1 first. Then look at the equation.', 'حوّل كل قراءة لـ 0 أو 1 الأول. وبعدين بص على المعادلة.')}</${Talk}>`),

        page(html`
          <${H1}>${t('Real gates have 14 legs', 'الـ gates الحقيقية ليها 14 رجل')}</${H1}>
          <${TB} ltr=${true} head=${true} cols="auto 1.7fr auto auto" rows=${[['Chip', 'Contains', 'In', 'Out'], ['74LS00', 'Quadruple 2-input NAND', '1, 2', '3'], ['74LS02', 'Quadruple 2-input NOR', '<b>2, 3</b>', '<b>1</b>'], ['74LS04', 'Hex inverters', '1', '2'], ['74LS08', 'Quadruple 2-input AND', '1, 2', '3'], ['74LS32', 'Quadruple 2-input OR', '1, 2', '3'], ['74LS86', 'Quadruple 2-input exclusive-OR', '1, 2', '3']]} />
          <${UL} items=${A ? ['في كل الـ chips دي: <b>pin 7 هو GND و pin 14 هو VCC</b>.', 'كلمة <b>quadruple</b> يعني 4 gates، و <b>hex</b> يعني 6. والـ 1A والـ 1B مدخلات أول gate، والـ 1Y خرجها.', 'أرجل الـ 74LS04 (دخل وخرج): <span class="ltr">1-2, 3-4, 5-6, 9-8, 11-10, 13-12</span>'] : ['On all of them <b>pin 7 is GND and pin 14 is VCC</b>.', '<b>Quadruple</b> means four gates in one chip, <b>hex</b> means six. 1A and 1B are the inputs of gate 1, 1Y is its output.', '74LS04 pairs (in, out): 1-2, 3-4, 5-6, 9-8, 11-10, 13-12.']} />
          <${Grow} />
          <${Hand} red=${true}>${t('the 02 is different: output first!', 'الـ 02 مختلفة: الخرج الأول!')}</${Hand}>`, t('The 74LS chips', 'الـ chips بتاعة المعمل')),
        page(html`
          <${H2}>${t('Ratings from the data sheet', 'الأرقام اللي في الـ data sheet')}</${H2}>
          <${TB} cols="1.2fr 1fr" rows=${A ? [['جهد الـ VCC', 'من ' + L2('4.75 V') + ' لحد ' + L2('5.25 V') + '، والعادي ' + L2('5 V')], ['أقصى جهد مطلق', L2('7 V')], ['حرارة التشغيل', L2('-20 to 75 °C')], ['أقصى تيار خرج', 'لما يبقى LOW: ' + L2('8 mA') + '، ولما يبقى HIGH: ' + L2('-400 µA')]] : [['Supply VCC', '4.75 V to 5.25 V, typically 5 V'], ['Absolute maximum supply and input', '7 V'], ['Operating temperature', '-20 to 75 °C'], ['Maximum output current', '8 mA when LOW, -400 µA when HIGH']]} />
          ${S('The 74LS05 is also a hex inverter, but with <b>open collector outputs</b> (Lecture 9).', 'الـ 74LS05 برضه hex inverter، بس خرجه <b>open collector</b> (المحاضرة 9).')}
          <${Grow} />
          <${Talk} who="bug">${X('Swap pins 1 and 3 on a 74LS02 and I move in.', 'لخبط بين pin 1 و pin 3 في الـ 74LS02 وأنا هاجي أسكن عندك.')}</${Talk}>
          <${Talk} who="dev" flip=${true}>${X('Data sheet first. Wires second.', 'الـ data sheet الأول، وبعدين السلوك.')}</${Talk}>`),
        page(html`<${Box} kind="exam" title=${PT}>${pq('p-02', /^On the 74LS02 chip/)}</${Box}>
          <${Grow} />
          <${Talk} who="lens">${X('Only the 02 puts its output on pin 1. The 00, 08, 32 and 86 all read 1, 2, then 3.', 'الـ 02 بس هي اللي خرجها على pin 1. أما الـ 00 والـ 08 والـ 32 والـ 86 فمدخلاتهم 1 و 2، والخرج 3.')}</${Talk}>`),

        page(html`
          <${H1}>${t('A chip that waits for your idea', 'شريحة مستنية فكرتك')}</${H1}>
          <${Def}>${X('A <b>PLD (programmable logic device)</b> does not initially have a fixed logic function, but can be programmed to implement just about any logic design.', 'الـ <b>PLD (programmable logic device)</b> مالوش وظيفة ثابتة في الأول، وممكن نبرمجه ينفّذ أي logic design تقريبًا.')}</${Def}>
          ${S('Types: <b>SPLD and CPLD</b>. The other major category is the <b>FPGA</b>.', 'أنواعه: <b>SPLD و CPLD</b>. والفئة الكبيرة التانية هي الـ <b>FPGA</b>.')}
          <${H2}>${t('The AND array', 'الـ AND array')}</${H2}>
          ${S('Most PLDs use AND gates and a matrix of interconnections with a <b>programmable link at each cross point</b>. The columns are the variables and their complements. For each gate input <b>only one link is left intact</b>.', 'أغلب الـ PLDs فيها AND gates وشبكة توصيلات، وعند كل تقاطع <b>programmable link</b>. الأعمدة هي المتغيرات وعكسها. ولكل مدخل في الـ gate <b>بيفضل link واحد بس سليم</b>.')}
          ${U("links A and B' intact: X1 = AB'")}
          <${Grow} />
          <${Hand}>${t('next page: burn some fuses', 'الصفحة الجاية: احرق شوية fuses')}</${Hand}>`, t('Programmable logic', 'الـ programmable logic')),
        page(fig('lo-fuse', 'Program it: which links stay?', 'برمجها: أنهي links تفضل؟')),
        page(html`
          <${H2}>${t('What is the link made of?', 'الـ link معمول من إيه؟')}</${H2}>
          <${TB} cols="auto 1fr" rows=${A ? [['Fuse', 'التكنولوجيا الأصلية. وصلة معدن، كله متوصل في الأول، والبرمجة <b>بتحرق</b> اللي مش عايزينه. مرة واحدة (OTP).'], ['Antifuse', 'العكس: بيبدأ مفتوح والبرمجة <b>بتعمل</b> التوصيلة. موصلين بينهم عازل، والجهد الكافي بيكسره. برضه OTP.'], ['EPROM', 'الـ link عبارة عن <b>floating-gate MOS transistor</b>، بيتبرمج بـ <b>device programmer</b>. أغلبه OTP، واللي ليه شباك بيتمسح بالـ UV.'], ['EEPROM', 'بيفضل محتفظ (nonvolatile) وبيتمسح بالكهربا، تشغيل وإطفاء كذا مرة.'], ['Flash', 'بيفضل محتفظ (nonvolatile) وبيتبرمج تاني، والخلية transistor واحد.'], ['SRAM', 'بيمسح لما الكهربا تفصل (<b>volatile</b>)، وبيتبرمج تاني.']] : [['Fuse', 'The original one. A metal link; every intersection starts connected, programming <b>blows</b> the selected fuses. One-time programmable (OTP).'], ['Antifuse', 'The opposite: starts open, programming <b>makes</b> the connection by breaking down an insulator between two conductors. Also OTP.'], ['EPROM', 'The link is a <b>floating-gate MOS transistor</b>, programmed with a <b>device programmer</b>. Most are OTP; with a window, UV light erases it.'], ['EEPROM', 'nonvolatile, electrically erasable, turned on or off repeatedly.'], ['Flash', 'nonvolatile, reprogrammable, a single transistor cell.'], ['SRAM', '<b>volatile</b> and reprogrammable.']]} />`, t('Link technologies', 'تكنولوجيا الـ links')),
        page(Q(mq('b-pld', /^Most PLDs utilize/), mq('b-anti', /^An antifuse is formed/))),
        page(html`
          ${Q(mq('b-eprom', /^An EPROM can be programmed/))}
          <${Match} id="links" left=${['Fuse', 'Antifuse', 'EPROM', 'SRAM']} right=${A ? ['بيفقد البرمجة لما الكهربا تفصل', 'البرمجة بتعمل التوصيلة', 'فيه floating gate', 'البرمجة بتحرق التوصيلة'] : ['Volatile', 'Programming makes the connection', 'A floating-gate transistor', 'Programming blows the connection']} answer=${[3, 1, 2, 0]} />`),

        page(html`
          <${H1}>${t('A gate you can type', 'بوابة بتكتبها كتابة')}</${H1}>
          ${S('<b>VHDL</b> is a standard hardware description language (the other is Verilog). The <b>entity</b> defines the element and its ports; the <b>architecture</b> describes the logic operation.', 'الـ <b>VHDL</b> لغة قياسية لوصف الـ hardware (والتانية Verilog). الـ <b>entity</b> بتعرّف العنصر والـ ports، والـ <b>architecture</b> بتوصف العملية المنطقية.')}
          <${Code} lines=${['entity ANDgate is', '  port (A, B: in bit;', '        X: out bit);', 'end entity ANDgate;', '', 'architecture ANDfunction', '  of ANDgate is', 'begin', '  X <= A and B;', 'end architecture ANDfunction;']} />
          ${S('For the other gates change one line: not A, A or B, A nand B nand C, A xnor B.', 'للـ gates التانية غيّر سطر واحد: <span class="ltr">not A &nbsp; A or B &nbsp; A nand B nand C &nbsp; A xnor B</span>')}
          <${Box} kind="watch">${S('‡ Real VHDL does not accept nand in a chain. Write not (A and B and C).', '‡ الـ VHDL الحقيقي مش بيقبل nand ورا بعض. اكتب <code>not (A and B and C)</code>.')}</${Box}>`, t('First VHDL', 'أول VHDL')),

        page(html`
          <${Bullets} items=${A ? [
            'الـ gate: مدخل أو أكتر ومخرج واحد. وعدد الصفوف <bdi dir="ltr">2<sup>n</sup></bdi>.', 'كله لازم: AND (إنذار الحزام). واحد كفاية: OR (إنذار السرقة).', 'الـ NAND بـ LOW للوحايد كلهم. الـ NOR بـ HIGH للأصفار كلهم.', 'الـ XOR للمختلف وبيكشف العطل. الـ XNOR للمتشابه.', 'الـ negative-OR هي NAND، والـ negative-AND هي NOR.', 'الـ NAND والـ NOR universal.', 'الدايرة: سمّي الخروج، اكتب المعادلات، املا الجدول، فُك المعادلة.', 'المسألة: كل شرط AND، والقيمة 0 يبقى complement، وبين الشروط OR.', 'الـ chips: الـ pin 7 هو GND و 14 هو VCC، والـ 02 خرجها الأول.'
          ] : [
            'A gate: one or more inputs, one output. A truth table has 2<sup>n</sup> rows.', 'All needed: AND (seat belt). Any one: OR (intrusion).', 'NAND is LOW only for all 1s. NOR is HIGH only for all 0s.', 'XOR: different, detects a failure. XNOR: same.', 'Negative-OR is a NAND, negative-AND is a NOR.', 'NAND and NOR are universal.', 'Circuit: name the outputs, write the statements, fill the table, expand.', 'Word problem: each condition is an AND, a 0 is a complement, OR joins them.', 'Chips: pin 7 GND, pin 14 VCC. The 02 has its output first.'
          ]} />`, t('Bullet points', 'الخلاصة')),
        page(html`
          <div className="hf-end">
            <${H1}>${t('Output: HIGH', 'الخرج: HIGH')}</${H1}>
            <${P}>${t('You read it AND did the exercises. Now test it.', 'قريت وكمان حليت التمارين. جرّب نفسك بقى.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [3], t: Date.now() } }}>${t('Take the Lecture 3 quiz', 'حل كويز المحاضرة 3')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 3, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 3, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
