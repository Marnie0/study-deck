// Head First chapter for Logic Design Lecture 7 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Decoder, 4-to-16 from five 2-to-4, full adder from a decoder, encoder, priority encoder, 7-segment, MUX, a function on a MUX, DEMUX, parity generator and checker.
(function () {
  const H = window.HF; H.chapters.logic = H.chapters.logic || {};
  const { html, T, useState, useEffect } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-logic7')) {
    const s = document.createElement('style'); s.id = 'hf-css-logic7';
    s.textContent = `
.hfb .hf-logic7-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:7px; overflow:hidden; }
.hfb .hf-logic7-tb > span{ padding:4px 7px; font:500 13.5px/1.3 var(--body); border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; overflow-wrap:anywhere; }
.hfb .hf-logic7-tb > span.h{ font-weight:800; background:var(--hf-line); color:var(--paper); border-top:0; } .hfb .hf-logic7-tb > span.k{ font-weight:700; background:var(--hf-grey); }
.hf-ar .hf-logic7-tb:not([dir="ltr"]) > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-logic7-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-logic7-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); min-width:0; } .hfb .hf-logic7-two > div:first-child{ border-color:var(--hf-k); }
.hfb .hf-logic7-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:3px; color:var(--ink); } .hfb .hf-logic7-two p{ margin:0; font-size:13.5px; line-height:1.32; color:var(--ink); } .hf-ar .hf-logic7-two p{ line-height:1.52; }
.hfb .hf-logic7-u{ margin:0; direction:ltr; text-align:left; font:700 14px/1.5 var(--mono); color:var(--ink); padding:6px 10px; background:var(--hf-grey); border-left:3px solid var(--hf-k); } .hfb .hf-logic7-u b{ color:var(--hf-k); }
.hfb .hf-logic7-ans{ margin:0 0 4px; font-size:13.5px; line-height:1.34; color:var(--ink); direction:ltr; text-align:left; }
.hfb .hf-logic7-side{ display:grid; grid-template-columns:minmax(0,1fr) auto; gap:10px; align-items:center; direction:ltr; }
.hfb .hf-logic7-dr{ direction:ltr; } .hfb .hf-logic7-dr .lok-svg{ --lok-k:var(--hf-k); }
.hfb .hf-logic7-cap{ margin:4px 0 0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:36px; } .hf-ar .hf-logic7-cap{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; direction:rtl; text-align:right; }
.hfb .hf-logic7-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:7px; background:var(--paper); }
.hfb .hf-logic7-ch{ display:grid; gap:5px; direction:ltr; } .hfb .hf-logic7-ch button{ min-width:0; font:700 13.5px/1.1 var(--body); min-height:34px; padding:3px 4px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-logic7-ch button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); } .hfb .hf-logic7-ch button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); } .hfb .hf-logic7-ch button.on{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-logic7-seg{ cursor:pointer; fill:var(--hf-grey2); stroke:var(--hf-line); stroke-width:1; } .hfb .hf-logic7-seg.on{ fill:var(--ok); } .hfb .hf-logic7-seg.bad{ fill:var(--hf-red); }
`;
    document.head.appendChild(s);
  }

  // the drawing kit (figs-0.js) comes with the visuals: wait for it, and ask for it when no visual has been opened yet
  function Lok({ draw }) { const kit = H.K.useKit(), [, tick] = useState(0);
    useEffect(() => { if (window.LOKIT) return; const id = setInterval(() => { if (window.LOKIT) { clearInterval(id); tick(1); } }, 120); return () => clearInterval(id); }, []);
    return html`<div className="hf-logic7-dr hf-in">${window.LOKIT ? draw(window.LOKIT) : html`<div style=${{ display: 'none' }}><${kit.FigBlock} name="lo-decoder" nosave=${true} /></div>`}</div>`; }
  const Chips = ({ items, on, pick, cols }) => html`<div className="hf-logic7-ch" style=${{ gridTemplateColumns: `repeat(${cols || items.length}, minmax(0,1fr))` }}>${items.map((x, j) => html`<button key=${j} className=${on === j ? 'on' : ''} aria-pressed=${String(on === j)} onClick=${() => pick(j)}>${x}</button>`)}</div>`;
  // a small quiz with numbered items: a picture or text, choices, and the reason
  function Game({ id, items, choices, cols, show }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id + ':k', 0), [pick, setPick] = H.K.useSlot(id, {}), s = items[k], p = pick[k], right = items.filter((x, j) => pick[j] === x.a).length;
    return html`<div className="hf-logic7-game hf-in"><${Chips} items=${items.map((x, j) => (j + 1) + (pick[j] == null ? '' : pick[j] === x.a ? ' ✓' : ' ✗'))} on=${k} pick=${setK} />
      ${show(s, p != null)}
      <div className="hf-logic7-ch" style=${{ gridTemplateColumns: `repeat(${cols}, minmax(0,1fr))` }}>${choices.map((f, j) => html`<button key=${j} className=${p == null ? '' : j === s.a ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p == null && setPick(Object.assign({}, pick, { [k]: j }))}>${f}</button>`)}</div>
      <p className="hf-logic7-cap">${p == null ? (ar ? 'اختار إجابة.' : 'Pick an answer.') : T((p === s.a ? (ar ? 'صح! ' : 'Right. ') : (ar ? 'مش دي. ' : 'Not that one. ')) + (ar ? s.wa : s.w))}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setK((k + 1) % items.length)}>${ar ? 'اللي بعده' : 'Next one'}</button>${Object.keys(pick).length > 0 && html`<span className="hf-score"><bdi dir="ltr">${right} / ${items.length}</bdi></span>`}${Object.keys(pick).length > 0 && html`<button className="hf-btn" onClick=${() => { setPick({}); setK(0); }}>${ar ? 'امسح' : 'Clear'}</button>`}</div></div>`;
  }

  const bin = (n, w) => Array.from({ length: w }, (_, i) => (n >> (w - 1 - i)) & 1).join('');
  // an AND gate that waits for one 4-bit code: tap the target code, the inverters move to its 0s
  function Detect() {
    const ar = useAr(), [c, setC] = H.K.useSlot('det', [1, 0, 0, 1]), [v, setV] = H.K.useSlot('det:v', [1, 0, 1, 1]), hit = c.every((b, i) => b === v[i]), nm = c.map((b, i) => 'A' + (3 - i) + (b ? '' : "'")).join('');
    return html`<div className="hf-logic7-game hf-in"><${Lok} draw=${L => { const y = i => 16 + i * 32, g = { type: 'AND', x: 196, y: 14, w: 56, h: 104, n: 4 }, p = L.gatePins(g).ins; return html`<${L.Svg} w=${310} h=${132} label=${'AND gate that detects ' + c.join('')}>
        ${v.map((q, i) => { const w = c[i] ? q : 1 - q; return html`<g key=${i}><${L.SvgSwitch} x=${46} y=${y(i)} v=${q} label=${'A' + (3 - i)} set=${() => setV(v.map((z, j) => j === i ? 1 - z : z))} /><text x="31" y=${y(i) + 5} textAnchor="end">A${3 - i}</text>
          <${L.Wire} pts=${c[i] ? [[57, y(i)], [170, y(i)], [170, p[i][1]], p[i]] : [[57, y(i)], [96, y(i)]]} v=${q} />${!c[i] && html`<g><${L.Wire} pts=${[[132, y(i)], [170, y(i)], [170, p[i][1]], p[i]]} v=${w} /><${L.Body} type="NOT" x=${96} y=${y(i) - 11} w=${27} h=${22} v=${w} /></g>`}</g>`; })}
        <${L.Body} ...${g} v=${+hit} /><${L.Wire} pts=${[[252, 66], [264, 66]]} v=${+hit} /><text x="268" y="71" className=${hit ? 'lok-t1' : 'lok-t0'}>X=${+hit}</text></${L.Svg}>`; }} />
      <${Chips} items=${['1001', '1011', '0110', '1100']} on=${['1001', '1011', '0110', '1100'].indexOf(c.join(''))} pick=${j => setC([[1, 0, 0, 1], [1, 0, 1, 1], [0, 1, 1, 0], [1, 1, 0, 0]][j])} />
      <p className="hf-logic7-cap">${T(ar ? `بيدوّر على <bdi dir="ltr">${c.join('')}</bdi>، فالمعادلة <bdi dir="ltr"><b>X = ${nm}</b></bdi>. ${hit ? 'لقاه!' : 'دلوقتي داخل <bdi dir="ltr">' + v.join('') + '</bdi>.'}` : `Looking for ${c.join('')}: <b>X = ${nm}</b>. ${hit ? 'Found it!' : 'Now the inputs are ' + v.join('') + '.'}`)}</p></div>`;
  }

  // light the segments of the digit 4
  const SEG = { a: 'M20 6h44l-7 9H27z', b: 'M67 9v45l-8-5V18z', c: 'M67 60v45l-8-9V65z', d: 'M20 108h44l-7-9H27z', e: 'M17 60v45l8-9V65z', f: 'M17 9v45l8-5V18z', g: 'M22 57l6-5h28l6 5-6 5H28z' }, FOUR = ['b', 'c', 'f', 'g'];
  function Seven() {
    const ar = useAr(), [on, setOn] = H.K.useSlot('seg', []), [ch, setCh] = H.K.useSlot('seg:c', false), ok = FOUR.every(x => on.includes(x)) && on.length === 4;
    return html`<div className="hf-logic7-game hf-in"><svg viewBox="0 0 310 122" style=${{ display: 'block', width: '100%', direction: 'ltr' }} role="group" aria-label="Seven segment display"><g transform="translate(20 2)">${Object.keys(SEG).map(s => html`<path key=${s} d=${SEG[s]} role="button" tabIndex=${0} aria-label=${'Segment ' + s} aria-pressed=${String(on.includes(s))} className=${'hf-logic7-seg' + (on.includes(s) ? (ch && !FOUR.includes(s) ? ' bad' : ' on') : '')} onClick=${() => { setCh(false); setOn(on.includes(s) ? on.filter(q => q !== s) : on.concat(s)); }} />`)}</g>
        ${['a  top', 'b  upper right', 'c  lower right', 'd  bottom'].map((x, i) => html`<text key=${x} x="116" y=${22 + i * 27} fill="var(--ink)" style=${{ font: '600 14px var(--body)' }}>${x}</text>`)}${['e  lower left', 'f  upper left', 'g  middle'].map((x, i) => html`<text key=${x} x="218" y=${22 + i * 27} fill="var(--ink)" style=${{ font: '600 14px var(--body)' }}>${x}</text>`)}</svg>
      <div className="hf-row"><button className="hf-btn solid" onClick=${() => setCh(true)}>${ar ? 'صحّح' : 'Check'}</button><button className="hf-btn" onClick=${() => { setOn(FOUR); setCh(true); }}>${ar ? 'ورّيني' : 'Show me'}</button>${ch && html`<span className="hf-score">${ok ? 'b, c, f, g' : ar ? 'لسه' : 'not yet'}</span>`}</div></div>`;
  }

  // the slide's 4:1 MUX waveforms, with the answer hidden until asked for
  const D4 = [[0, 1, 1, 0, 1, 0, 1, 0], [0, 1, 1, 1, 0, 0, 1, 0], [1, 1, 0, 0, 1, 1, 0, 0], [0, 0, 0, 0, 1, 1, 0, 1]];
  function MuxWave() {
    const ar = useAr(), [k, setK] = H.K.useSlot('mw', 0), y = Array.from({ length: 8 }, (_, i) => D4[i % 4][i]);
    return html`<div className="hf-logic7-game hf-in"><${Lok} draw=${L => html`<${L.Timing} w=${310} rh=${29} lab=${30} n=${8} vals=${true} cur=${k - 1} upto=${k} marks=${[1, 2, 3, 4, 5, 6, 7]} rows=${[{ t: 'S1', b: y.map((_, i) => (i >> 1) & 1), c: 'var(--hf-hand)' }, { t: 'S0', b: y.map((_, i) => i & 1), c: 'var(--hf-hand)' }, ...D4.map((b, i) => ({ t: 'D' + i, b })), { t: 'Y', b: y, out: true }]} label="Select lines, four data inputs and the output Y" />`} />
      <p className="hf-logic7-cap">${T(k === 0 ? (ar ? 'دوس "الفترة الجاية" وامشي واحدة واحدة.' : 'Tap "Next interval" and walk through.') : ar ? `الفترة ${k}: الـ select بـ <bdi dir="ltr">${bin((k - 1) % 4, 2)}</bdi> فبنقرا <b>D${(k - 1) % 4}</b> بس، وقيمته <b>${y[k - 1]}</b>.` : `Interval ${k}: S1S0 = ${bin((k - 1) % 4, 2)}, so read only <b>D${(k - 1) % 4}</b> = <b>${y[k - 1]}</b>.`)}</p>
      <div className="hf-row"><button className="hf-btn solid" disabled=${k === 8} onClick=${() => setK(k + 1)}>${ar ? 'الفترة الجاية' : 'Next interval'}</button><button className="hf-btn" onClick=${() => setK(k === 8 ? 0 : 8)}>${k === 8 ? (ar ? 'من الأول' : 'Start again') : (ar ? 'الكل' : 'Show all')}</button></div></div>`;
  }

  // block names: a small drawing per block, guess which one it is
  const BN = ['Decoder', 'Encoder', 'MUX', 'DEMUX'];
  const BI = [
    { a: 2, l: ['D0', 'D1', 'D2', 'D3'], r: ['Y'], b: ['S1', 'S0'], w: 'Several data inputs, one output, and select lines: a multiplexer.', wa: 'مدخلات data كتير وخرج واحد ومعاهم select: يبقى multiplexer.' }, { a: 0, l: ['A', 'B'], r: ['Q0', 'Q1', 'Q2', 'Q3'], b: [], w: 'n lines in, up to 2<sup>n</sup> out, one active: a decoder.', wa: 'عدد n داخلين ولحد <bdi dir="ltr">2<sup>n</sup></bdi> خارجين وواحد بس شغال: يبقى decoder.' },
    { a: 3, l: ['I'], r: ['D0', 'D1', 'D2', 'D3'], b: ['S1', 'S0'], w: 'One data line in, many out, and select lines: a demultiplexer.', wa: 'خط data واحد داخل وكتير خارجين ومعاهم select: يبقى demultiplexer.' }, { a: 1, l: ['0', '1', '2', '3'], r: ['A1', 'A0'], b: [], w: 'More lines in than out, no select lines: an encoder.', wa: 'الداخل أكتر من الخارج ومفيش select: يبقى encoder.' }];
  const Which = () => html`<${Game} id="which" items=${BI} choices=${BN} cols=${2} show=${s => html`<${Lok} draw=${L => html`<${L.Svg} w=${300} h=${136} label="An unnamed block"><${L.Block} x=${95} y=${6} w=${110} h=${96} title="?" left=${s.l.map(x => ({ o: x }))} right=${s.r.map(x => ({ o: x }))} bottom=${s.b.map(x => ({ o: x }))} /></${L.Svg}>`} />`} />`;

  H.chapters.logic[7] = {
    title: 'Decoders, Encoders, MUX, DEMUX and Parity', kicker: 'Chapter 7', run: 'decoders, multiplexers and parity',
    ar: { title: 'الـ Decoder والـ Encoder والـ MUX والـ Parity', kicker: 'الفصل 7', run: 'الـ decoders والـ multiplexers' },
    pages(K, kit) {
      const { H1, H2, H3, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, Code, T } = K;
      const A = kit.lang === 'ar';
      // "2-to-4", "1's", "4:1 MUX" inside an Arabic line: a left-to-right mark keeps the number in front of its word
      const lr = s => s.replace(/<[^>]*>|(?<![\w.\u200e&#:-])\d+(?=(?:[-'’]|:1 )[A-Za-z])/g, m => m[0] === '<' ? m : '\u200e' + m);
      const t = (en, ar) => A ? lr(ar) : en, X = (en, ar) => T(t(en, ar));
      const lec = kit.course.lectures.find(l => l.n === 7), arQ = ((window.AR && window.AR.logic && window.AR.logic.lectures && window.AR.logic.lectures[7]) || {}).quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' questions (with src) and our practice questions (without), found by a piece of their text; k = which one when a paper repeats a sentence
      const ask = (id, re, src) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const mq = (id, re) => ask(id, re, true), pq = (id, re) => ask(id, re, false);
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<p className="hf-p small hf-in">${X(en, ar)}</p>`;
      const PT = t('Practice questions', 'أسئلة تدريب');
      const L2 = s => `<bdi dir="ltr">${s}</bdi>`;
      // rows of cells; the first row is the head when head is set, the first column is the key; ltr = symbols and codes in both languages
      const TB = ({ cols, rows, head, ltr }) => html`<div className="hf-logic7-tb hf-in" dir=${ltr ? 'ltr' : null} style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-logic7-two hf-in">${[a, b].map((x, i) => html`<div key=${i}><b className="t">${T(x[0])}</b><p>${T(x[1])}</p></div>`)}</div>`;
      const U = (...s) => html`<p className="hf-logic7-u hf-in">${T(s.join('<br>'))}</p>`;
      const Ans = ({ lines }) => html`<div>${lines.map((l, i) => html`<p key=${i} className="hf-logic7-ans">${T(l)}</p>`)}</div>`;
      const fig = (name, en, ar) => html`<${Fig} name=${name} head=${t(en, ar)} />`;
      const TT = (vars, cols, o = {}) => html`<${Lok} draw=${L => html`<${L.TruthTable} vars=${vars} cols=${cols} ...${o} />`} />`;
      const Q = (...m) => m.map((x, i) => html`<${Box} key=${i} kind="exam">${x}</${Box}>`);
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('A hotel has 16 rooms and one row of room lights at the desk. The wire from the rooms carries only <b>4 bits</b>. How can 4 wires light one lamp out of 16?', 'فندق فيه 16 أوضة، وعند الاستقبال لمبة لكل أوضة. السلك اللي جاي شايل <b>4 bits</b> بس. إزاي 4 سلوك ينوّروا لمبة واحدة من 16؟')}</${Box}>
          ${S('With 4 bits you can count from 0 to 15. You only need a circuit that <b>recognizes a number</b>. That circuit opens this chapter.', 'بـ 4 bits تعد من 0 لحد 15. كل اللي ناقصك دايرة <b>تعرف الرقم</b>. والدايرة دي هي أول الفصل.')}
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Tap the inputs.</b> Every 0 and 1 in a box here is a real switch.', '<b>دوس على المدخلات.</b> أي 0 أو 1 جوه مربع هنا مفتاح شغال.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="mk">‡</span><span>${X('is not on the slides, or corrects them.', 'معناها إن الكلام مش في الـ slides، أو تصحيح ليها.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('five blocks, one method, many exam marks', 'خمس دواير وطريقة، ودرجات كتير')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">7</span><span className="t">${A ? html`الفصل السابع<br/>الـ Decoders والـ MUX` : html`Chapter seven<br/>Decoders, MUX, parity`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Traffic Police for Bits', 'عساكر مرور للـ bits')}</${H1}></div>
          <${Talk} who="dev">${X('I have 16 lamps, 10 keys and one wire. Who goes where?', 'عندي 16 لمبة و 10 زراير وسلك واحد. مين يروح فين؟')}</${Talk}>
          <${Talk} who="cpu" flip=${true}>${X('Five blocks do it: <b>decoder, encoder, multiplexer, demultiplexer, parity circuit</b>.', 'خمس دواير يعملوها: <b>decoder و encoder و multiplexer و demultiplexer ودايرة الـ parity</b>.')}</${Talk}>
          <${P}>${X('This lecture finishes combinational logic. All of these blocks are <b>combinational</b>: gates only, no memory.', 'المحاضرة دي بتقفل الـ combinational logic. وكل الدواير دي <b>combinational</b>: يعني gates بس، ومفيش memory.')}</${P}>`),

        page(html`
          <${H1}>${t('The decoder: it knows your number', 'الـ decoder: عارف رقمك')}</${H1}>
          <${Def}>${X('<b>A decoder is a digital circuit that detects the presence of a specified combination of bits (code) on its inputs and indicates the presence of that code by a specified output level.</b>', 'الـ <b>decoder</b> دايرة digital <b>بتكتشف وجود تركيبة معينة من الـ bits (code)</b> على مدخلاتها، وبتقول إنها موجودة <b>بمستوى معين على الخرج</b>.')}</${Def}>
          <${UL} items=${A ? ['ليه <b>n خطوط دخل</b>، ومن <b>خرج واحد لحد <bdi dir="ltr">2<sup>n</sup></bdi></b>.', 'لأي code صحيح على المدخل، <b>خرج واحد بس</b> هو اللي شغال في المرة.', 'الاسم بيتقري داخل وخارج: 2-to-4 و 3-to-8 و 4-to-16.', 'الـ 4-to-16 اسمه كمان <b>1-of-16 decoder</b>، عشان واحد من الـ 16 هو اللي بيشتغل.'] : ['It has <b>n input lines</b> and <b>from one to 2<sup>n</sup> output lines</b>.', 'For any valid input code <b>only one output is active at a time</b>.', 'Read the names as inputs to outputs: 2-to-4, 3-to-8, 4-to-16.', 'The 4-line-to-16-line decoder is also called a <b>1-of-16 decoder</b>: one of the sixteen outputs is activated.']} />
          <${Grow} />
          <${Hand} red=${true}>${t('the definition was asked word for word', 'التعريف ده جه بالنص')}</${Hand}>`, t('The decoder', 'الـ decoder')),

        page(Q(mq('e-dec1', /^A decoder is a digital circuit that detects/), mq('e-dec2', /^In a decoder, only one output is active/))),
        page(html`${Q(mq('e-dec3', /^A digital circuit that that detects/), mq('b-dec4', /^The 4-line-to-10-line decoder and the 1-of-10/))}`),

        page(html`
          <${H1}>${t('Build a 2-to-4 decoder', 'ابني 2-to-4 decoder')}</${H1}>
          ${TT(['A', 'B'], ["A'B'", "A'B", "AB'", 'AB'].map((f, i) => ({ h: 'Q' + i, f })))}
          ${S('Each row has exactly one 1: the output whose number equals the binary number AB. Read the equations straight from the table:', 'كل صف فيه 1 واحد بس: الخرج اللي رقمه هو الرقم الـ binary بتاع AB. اقرا المعادلات من الجدول على طول:')}
          ${U("Q0 = A'B'", "Q1 = A'B", "Q2 = AB'", 'Q3 = AB')}
          ${S('Circuit: <b>two inverters</b> give A\' and B\'. Four data lines A, B, A\', B\' run down the figure, and <b>four 2-input AND gates</b> take the right pair each.', 'الدايرة: <b>اتنين inverters</b> بيطلعوا عكس A وعكس B. أربع خطوط نازلين في الرسمة، و <b>4 بوابات AND بمدخلين</b> كل واحدة بتاخد الزوج بتاعها.')}
          <${Grow} />
          <${Hand} red=${true}>${t('written, 10 marks, Summer 2022/23: table, equations, circuit', 'مقالي بـ 10 درجات، صيف 2022/23: جدول ومعادلات ورسم')}</${Hand}>`, t('The 2-to-4 decoder', 'الـ 2-to-4 decoder')),
        page(fig('lo-decoder', 'Every gate, live. E is the enable ‡', 'كل الـ gates شغالة. والـ E هو الـ enable ‡')),

        page(html`
          <${H1}>${t('One gate, one code', 'بوابة واحدة لـ code واحد')}</${H1}>
          ${S('You need to know when <b>1001</b> occurs on the inputs. An AND gate is the basic decoding element: HIGH only when all its inputs are HIGH. So <b>invert the two middle bits</b>, the 0s.', 'عايز تعرف إمتى <bdi dir="ltr"><b>1001</b></bdi> ظهرت على المدخلات. الـ AND هي وحدة الـ decoding: HIGH بس لما كل مدخلاتها HIGH. يبقى <b>اقلب الاتنين اللي في النص</b>، يعني الأصفار.')}
          <${Detect} />
          <${Grow} />
          <${Box} kind="watch">${S('Complement only the variables that are <b>0</b> in the number. A3 is the MSB, A0 the LSB. With a <b>NAND</b> in place of the AND, a <b>LOW</b> output indicates the code.', 'اعمل complement للمتغيرات اللي قيمتها <b>0</b> بس. الـ A3 هو الـ MSB والـ A0 هو الـ LSB. ولو حطيت <b>NAND</b> مكان الـ AND، يبقى خرج <b>LOW</b> هو علامة الـ code.')}</${Box}>`, t('Detecting one code', 'اكتشاف code واحد')),

        page(html`
          <${H2}>${t('Sixteen of them: the 4-bit decoder', 'ستاشر واحدة منهم: 4-bit decoder')}</${H2}>
          ${S('To decode all combinations of four bits you need <b>sixteen decoding gates</b>, because 2<sup>4</sup> = 16. Output number k has the <b>minterm of k</b>:', 'عشان نفك كل احتمالات 4 bits محتاجين <b>16 decoding gate</b>، عشان <bdi dir="ltr">2<sup>4</sup> = 16</bdi>. والخرج رقم k هو <b>الـ minterm رقم k</b>:')}
          ${U("0:  A3'A2'A1'A0'", "9:  A3A2'A1'A0", "12: A3A2A1'A0'")}
          <${Two} a=${[t('Active-HIGH', 'الـ active-HIGH'), t('AND gates. The selected output is <b>1</b>, the others 0.', 'بـ AND gates. الخرج المختار بـ <b>1</b> والباقي 0.')]} b=${[t('Active-LOW', 'الـ active-LOW'), t("NAND gates (the book's table). The selected output is <b>0</b>, the other fifteen are 1.", 'بـ NAND gates (جدول الكتاب). الخرج المختار بـ <b>0</b> والـ 15 الباقيين 1.')]} />
          <${Dumb} qa=${A ? [
            ['والـ enable بيعمل إيه؟', '‡ لما يبقى 1 الـ decoder شغال عادي، ولما يبقى 0 كل المخارج 0.']
          ] : [
            ['What does the enable do?', '‡ With E = 1 the decoder works as usual. With E = 0 all outputs are 0. E enters every AND gate: Q2 = E.A.B\'.']
          ]} />`, t('The 4-bit decoder', 'الـ 4-bit decoder')),

        page(html`${Q(mq('b-12', /^If a 1-of-16 decoder with active-LOW/))}
          <${Grow} />
          <${Hand}>${t('active-LOW: look for the odd one out, the 0', 'في الـ active-LOW دوّر على المختلف: الصفر')}</${Hand}>`),
        page(html`<${Box} kind="exam" title=${PT}>${pq('p-0110', /^To decode the number 0110/)}</${Box}>`),

        page(html`
          <${H1}>${t('Big decoder, small bricks', 'بناء كبير من طوب صغير')}</${H1}>
          ${S('Construct a <b>4-to-16-line decoder</b> with five 2-to-4-line decoders with enable. Inputs A (MSB), B, C, D; outputs D0 to D15.', 'اعمل <b>4-to-16-line decoder</b> من خمسة 2-to-4 ليهم enable. المدخلات A (الـ MSB) و B و C و D، والمخارج من D0 لحد D15.')}
          <${UL} items=${A ? ['<b>واحد للاختيار</b>: داخله A و B، والـ enable بتاعه 1. مخارجه الأربعة رايحين على الـ enable بتاع الباقي.', '<b>أربعة للخرج</b>: كلهم داخلهم C و D. واللي عليه الـ enable بس هو اللي يطلع 1.'] : ['<b>One selecting decoder</b> takes the two high bits A and B, with its own enable = 1. Its four outputs go to the enables of the others.', '<b>Four output decoders</b> all take the two low bits C and D. Only the enabled one can give a 1.']} />
          <${TB} ltr=${true} head=${true} cols="auto 1fr 1.3fr" rows=${[['AB', 'Enabled', 'Outputs'], ['00', 'decoder 0', 'D0 to D3'], ['01', 'decoder 1', 'D4 to D7'], ['10', 'decoder 2', 'D8 to D11'], ['11', 'decoder 3', 'D12 to D15']]} />
          <${Grow} />
          <${Hand} red=${true}>${t('Sheet 2 and Final 2024/25', 'الشيت التاني وفاينل 2024/25')}</${Hand}>`, t('4-to-16 from 2-to-4', 'الـ 4-to-16 من 2-to-4')),
        page(fig('lo-tree', 'Five decoders at work', 'خمس decoders شغالين')),
        page(html`${Q(mq('s-16', /^A 4-to-16-line decoder is constructed/))}
          <${Grow} />
          <${Hand}>${t('check: decoder number x 4 + output number', 'للتأكيد: رقم الـ decoder في 4 زائد رقم الخرج')}</${Hand}>`),
        page(html`
          <${Box} kind="exam" title=${t('Written, Final 2024/25', 'مقالي، فاينل 2024/25')}>
            <p className="hf-logic7-ans"><b>Construct a 4-to-16-line decoder using 2-to-4-line decoders with enable and other gates.</b></p>
            <${Reveal} id="x-16"><${Ans} lines=${['<b>Selecting decoder:</b> inputs A and B, enable E = 1. Its four outputs choose which group of four outputs works.', '<b>Four output decoders:</b> all take C and D. The enable of each one is an output of the selecting decoder: AB = 00 D0 to D3, 01 D4 to D7, 10 D8 to D11, 11 D12 to D15.', '<b>Example:</b> ABCD = 1001. AB = 10 enables decoder 2, CD = 01 chooses its second output: D9 = 1, all the others 0.', "<b>With \"other gates\":</b> two inverters and four AND gates that make A'B', A'B, AB', AB can replace the selecting decoder. It is the same circuit."]} /></${Reveal}></${Box}>
          <${Grow} />
          <${Hand}>${t('count: 4 give the outputs + 1 selects = 5', 'العدد: 4 للمخارج و 1 للاختيار يبقوا 5')}</${Hand}>`),
        page(html`
          <${H1}>${t('Any function = decoder + OR', 'أي function تتعمل من decoder ومعاه OR')}</${H1}>
          <${Def}>${X('Every output of a decoder with active-HIGH outputs is <b>one minterm</b> of its inputs. So one OR gate that collects the minterms where the function is 1 gives <b>any function</b>.', 'كل خرج في decoder نوعه active-HIGH هو <b>minterm واحد</b>. OR واحدة تجمع الـ minterms بتاعة الـ function تعمل <b>أي function</b>.')}</${Def}>
          ${S('<b>Full adder</b> (Sheet 2, Final 2023/24): three inputs, so a <b>3-to-8 decoder</b>. A to the MSB, Cin to the LSB.', 'الـ <b>full adder</b> (الشيت التاني وفاينل 2023/24): 3 مدخلات، يعني <b>3-to-8 decoder</b>. الـ A هو الـ MSB.')}
          <${Lok} draw=${L => html`<${L.TruthTable} small=${true} vars=${['A', 'B', 'Cin']} cols=${[{ h: 'output', f: e => e.A * 4 + e.B * 2 + e.Cin }, { h: 'Sum', f: e => (e.A + e.B + e.Cin) % 2 }, { h: 'Cout', f: e => +(e.A + e.B + e.Cin > 1) }]} />`} />
          ${U('Sum = Σ(1, 2, 4, 7)', 'Cout = Σ(3, 5, 6, 7)')}`, t('A full adder from a decoder', 'الـ full adder من decoder')),
        page(fig('lo-adder', 'Add three bits with a decoder', 'اجمع 3 bits بـ decoder')),
        page(html`${Q(mq('s-fa', /^Implement a full adder using 3-8 decoder/))}
          <${Grow} />
          <${Hand}>${t('output 7 goes to both ORs, output 0 to none', 'خرج 7 رايح للاتنين، وخرج 0 مش رايح لحد')}</${Hand}>`),
        page(html`
          <${Box} kind="exam" title=${t('Written, Final 2023/24', 'مقالي، فاينل 2023/24')}>
            <p className="hf-logic7-ans"><b>Implement a full adder using decoder and other gates.</b></p>
            <${Reveal} id="x-fa"><${Ans} lines=${['<b>1.</b> Inputs A, B, Cin: three inputs need a 3-to-8 decoder.', '<b>2.</b> Write the full adder table. Sum = Σ(1, 2, 4, 7), Cout = Σ(3, 5, 6, 7).', '<b>3.</b> Connect A (MSB), B, Cin (LSB) to the decoder inputs. Each output is one minterm.', '<b>4.</b> First 4-input OR gate: outputs 1, 2, 4, 7, gives Sum. Second 4-input OR gate: outputs 3, 5, 6, 7, gives Cout.', '<b>5.</b> Output 0 is not used. If there is an enable, connect it to 1.']} /></${Reveal}></${Box}>
          <${Grow} />
          <${Box} kind="watch">${S('‡ A decoder with <b>active-LOW</b> outputs? Use <b>NAND</b> gates in place of the OR gates.', '‡ لو مخارج الـ decoder من نوع <b>active-LOW</b>، حط <b>NAND</b> مكان الـ OR.')}</${Box}>`),

        page(html`
          <${H1}>${t('Decoder in reverse', 'الـ encoder: الـ decoder بالعكس')}</${H1}>
          <${Def}>${X('<b>An encoder is a combinational logic circuit that essentially performs a "reverse" decoder function.</b> It has 2<sup>N</sup> input lines and N output lines.', 'الـ <b>encoder</b> دايرة combinational <b>بتعمل عكس شغل الـ decoder</b>. ليه <bdi dir="ltr">2<sup>N</sup></bdi> خط دخل و N خطوط خرج.')}</${Def}>
          ${S('It accepts an active level on one of its inputs representing a digit, such as a decimal or octal digit, and converts it to a <b>coded output</b>, such as BCD or binary. Encoders can also encode various symbols and alphabetic characters.', 'بياخد مستوى active على واحد من مدخلاته بيمثل رقم (decimal أو octal)، ويحوله لـ <b>خرج مكوّد</b> زي BCD أو binary. وممكن كمان يشفّر رموز وحروف.')}
          <${Def}>${X('<b>Encoding:</b> the process of converting from familiar symbols or numbers to a coded format.', 'الـ <b>encoding</b>: تحويل الرموز أو الأرقام المألوفة لصيغة مكوّدة.')}</${Def}>
          <${Grow} />
          <${Talk} who="cust">${X('I press 9 on the keypad.', 'أنا بدوس 9 على الـ keypad.')}</${Talk}>
          <${Talk} who="cpu" flip=${true}>${X('I receive 1001. Thanks, encoder.', 'وأنا بيوصلني <bdi dir="ltr">1001</bdi>. اشكر الـ encoder.')}</${Talk}>`, t('The encoder', 'الـ encoder')),
        page(Q(mq('b-enc', /^An encoder essentially performs/), mq('e-enc', /^If an encoder has n number of output lines/))),

        page(html`
          <${H2}>${t('Decimal-to-BCD: only four ORs', 'الـ decimal-to-BCD: أربع ORs وبس')}</${H2}>
          ${S('Ten inputs, one for each decimal digit, and four outputs of the BCD code: a <b>10-line-to-4-line encoder</b>. For each output, OR the digits that have a 1 in its column.', 'عشر مدخلات وأربع مخارج BCD: يعني <b>10-line-to-4-line encoder</b>. لكل خرج اعمل OR للأرقام اللي ليها 1 في عموده.')}
          <${TB} ltr=${true} head=${true} cols="1.2fr 1fr 1fr 1fr 1fr" rows=${[['Digit', 'A3', 'A2', 'A1', 'A0'], ...[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(d => ['' + d, ...[3, 2, 1, 0].map(b => (d >> b) & 1 ? '<b>1</b>' : '0')])]} />
          ${U(...[3, 2, 1, 0].map(b => 'A' + b + ' = ' + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter(d => (d >> b) & 1).join(' + ')))}`, t('Decimal-to-BCD encoder', 'الـ decimal-to-BCD encoder')),
        page(fig('lo-keypad', 'Press keys. Then press two at once', 'دوس زراير. وبعدين دوس اتنين مع بعض')),
        page(html`
          <${H2}>${t('Two keys at once', 'زرارين مع بعض')}</${H2}>
          ${S('In the equations 8, 9 and the rest are the <b>names of the input lines</b> and + is OR. Line 0 is not connected to any OR gate, because its code is 0000.', 'الأرقام في المعادلات <b>أسماء خطوط الدخل</b>، وعلامة + معناها OR. وخط 0 مش متوصل بأي OR، عشان الـ code بتاعه <bdi dir="ltr">0000</bdi>.')}
          <${Box} kind="watch">${S('The basic encoder <b>mixes</b>: lines 3 and 4 together give 0011 OR 0100 = 0111, which is 7.', 'الـ encoder العادي <b>بيخلط</b>: خط 3 وخط 4 مع بعض يطلعوا <bdi dir="ltr">0011 OR 0100 = 0111</bdi> يعني 7.')}</${Box}>
          <${Def}>${X('<b>Priority encoder:</b> only the <b>highest value input digit</b> is encoded and any other active input is ignored.', 'الـ <b>priority encoder</b>: بيشفّر <b>أكبر رقم</b> شغال بس، وأي مدخل تاني شغال بيتجاهله.')}</${Def}>`, t('Priority encoder', 'الـ priority encoder')),
        page(html`${Q(mq('b-pri', /^If an octal-to-binary priority encoder/))}`),
        page(html`<${Box} kind="exam" title=${PT}>${pq('p-a1', /^In the decimal-to-BCD encoder, which digit lines/)}</${Box}>
          <${Grow} />
          <${Hand}>${t('write the ten codes, then read one column', 'اكتب الـ codes العشرة واقرا عمود واحد')}</${Hand}>`),
        page(html`
          <${H2}>${t('Light up a 4', 'نوّر رقم 4')}</${H2}>
          ${S('A <b>BCD-to-7-segment decoder</b> takes a BCD digit and has <b>seven outputs</b> that light the segments of a digit display (in the book\'s exercises only). Which segments make a 4 (input 0100)? The names a to g are ‡.', 'الـ <b>BCD-to-7-segment decoder</b> بياخد رقم BCD وليه <b>7 مخارج</b> بتنوّر أجزاء شاشة الرقم (موجود في تمارين الكتاب بس). أنهي أجزاء بتعمل 4 (المدخل <bdi dir="ltr">0100</bdi>)؟ والأسماء من a لحد g ‡.')}
          <${Seven} />
          <${Grow} />
          <${Talk} who="lens">${X('In the exam, draw the little 8 first and write the letters clockwise from the top. Then the middle.', 'في الامتحان ارسم 8 صغيرة الأول، واكتب الحروف مع عقارب الساعة من فوق. وآخر حاجة اللي في النص.')}</${Talk}>`, t('BCD to 7 segments', 'الـ 7-segment')),
        page(html`${Q(mq('b-seg', /^A BCD-to-7 segment decoder has 0100/))}`),
        page(html`
          <${H1}>${t('The multiplexer: many in, one out', 'الـ multiplexer: كتير داخل وواحد خارج')}</${H1}>
          <${Def}>${X('<b>A multiplexer (MUX) is a combinational circuit which selects one of the many inputs to a single output.</b> Also called a <b>data selector</b>.', 'الـ <b>multiplexer (MUX)</b> دايرة combinational <b>بتختار واحد من مدخلات كتير وتوصله لخرج واحد</b>. واسمه كمان <b>data selector</b>.')}</${Def}>
          ${S('A number of <b>control (select) lines</b> determine which input data is to be routed to the output. The figure is a rotating switch that joins one of D0 to D3 to Out.', 'خطوط <b>التحكم (select)</b> هي اللي بتحدد أنهي data تروح للخرج. ورسمة المحاضرة مفتاح دوّار بيوصل واحد من D0 لحد D3 بالخرج.')}
          ${U('n select lines: at most 2<sup>n</sup> inputs', '1 of 4:  2 select lines', '1 of 8:  3 select lines', '1 of 16: 4 select lines')}
          <${Grow} />
          <${Hand} red=${true}>${t('several data inputs + select lines, ONE data output', 'كذا data input ومعاهم select، وخرج واحد بس')}</${Hand}>`, t('The multiplexer', 'الـ multiplexer')),
        page(Q(mq('e-mux1', /^A multiplexer selects one input from many/), mq('b-mux3', /^A multiplexer is a logic circuit that allows/))),
        page(Q(mq('e-mux2', /^A 1-to-8 MUX requires 2 selection/), mq('e-mux4', /^In general, a multiplexer has/))),

        page(html`
          <${H1}>${t('Design a MUX 2:1', 'صمّم MUX 2:1')}</${H1}>
          ${S('S = 0 passes D0, S = 1 passes D1. The slide lists the columns S, D1, D0:', 'لما <bdi dir="ltr">S = 0</bdi> يعدّي D0، ولما <bdi dir="ltr">S = 1</bdi> يعدّي D1. والـ slide كاتبة الأعمدة بالترتيب ده:')}
          <${Lok} draw=${L => html`<${L.TruthTable} small=${true} vars=${['S', 'D1', 'D0']} cols=${[{ h: 'Y', f: "D0S' + D1S" }]} />`} />
          <${Lok} draw=${L => html`<${L.Circuit} w=${328} h=${128} label="2:1 MUX: an inverter, two AND gates and an OR gate" env=${{ D0: 1, D1: 0, S: 0 }} inputs=${{ D0: [38, 18], D1: [38, 76], S: [38, 112] }} gates=${[{ id: 'N', type: 'NOT', x: 96, y: 34, w: 24, h: 22, in: [['S', 82]] }, { id: 'P', type: 'AND', x: 156, y: 9, w: 44, h: 36, in: ['D0', ['N', 138]] }, { id: 'Q', type: 'AND', x: 156, y: 67, w: 44, h: 36, in: ['D1', ['S', 138]] }, { id: 'Y', type: 'OR', x: 224, y: 38, w: 40, h: 36, in: [['P', 212], ['Q', 212]] }]} outs=${['Y']} />`} />
          ${U("Y = D0S' + D1S")}`, t('The 2:1 MUX', 'الـ 2:1 MUX')),
        page(html`
          <${H2}>${t('The K-map of the 2:1 MUX', 'الـ K-map بتاعة الـ 2:1 MUX')}</${H2}>
          <${Lok} draw=${L => html`<div style=${{ maxWidth: '270px', margin: '0 auto' }}><${L.Svg} w=${266} h=${126} label="K-map: rows S, columns D0D1">
            ${['00', '01', '11', '10'].map((c, j) => html`<text key=${c} x=${77 + j * 50} y="32" textAnchor="middle" className="lok-sm">${c}</text>`)}<text x="30" y="16" className="lok-hk">D0D1</text><text x="14" y="44" className="lok-hk">S</text>
            ${[0, 1].map(r => [[0, 0], [0, 1], [1, 1], [1, 0]].map(([d0, d1], j) => { const v = r ? d1 : d0; return html`<g key=${r + '-' + j}><rect x=${52 + j * 50} y=${42 + r * 38} width="50" height="38" className=${'lok-kc' + (v ? ' lok-1' : '')} /><text x=${77 + j * 50} y=${66.5 + r * 38} textAnchor="middle" className=${v ? 'lok-t1' : 'lok-t0'}>${v}</text></g>`; }))}
            <text x="38" y="66" textAnchor="middle" className="lok-sm">0</text><text x="38" y="104" textAnchor="middle" className="lok-sm">1</text>
            <rect x="156" y="46" width="92" height="30" rx="9" fill="none" stroke="var(--pen)" strokeWidth="2.6" /><rect x="106" y="84" width="92" height="30" rx="9" fill="none" stroke="var(--lok-k)" strokeWidth="2.6" /></${L.Svg}></div>`} />
          <${TB} cols="auto 1fr auto" rows=${A ? [[L2('S = 0'), 'الخانتين 11 و 10', L2("D0S'")], [L2('S = 1'), 'الخانتين 01 و 11', L2('D1S')]] : [['S = 0', 'the pair 11, 10', "D0S'"], ['S = 1', 'the pair 01, 11', 'D1S']]} />
          ${U("Y = D0S' + D1S")}
          <${Box} kind="watch">${S('The <b>table</b> on the slide lists S, D1, D0 but the <b>K-map</b> uses D0D1. Copy a 1 to the wrong cell and the design is lost.', 'الـ <b>جدول</b> في الـ slide ترتيبه <bdi dir="ltr">S, D1, D0</bdi>، لكن الـ <b>K-map</b> بتستخدم <bdi dir="ltr">D0D1</bdi>. لو نقلت 1 لخانة غلط ضاع التصميم.')}</${Box}>
          <${Grow} />
          <${Hand}>${t('one inverter, two ANDs, one OR', 'واحد inverter، واتنين AND، و OR واحدة')}</${Hand}>`),

        page(html`
          <${H1}>${t('The 4:1 MUX', 'الـ 4:1 MUX')}</${H1}>
          ${S('Two select lines, <b>S1 (MSB) and S0</b>, choose one of four data inputs. The selected number is the binary number S1S0.', 'خطين select، <b>الـ S1 (الـ MSB) والـ S0</b>، بيختاروا واحد من 4 مدخلات. ورقم المختار هو الرقم الـ binary بتاع <bdi dir="ltr">S1S0</bdi>.')}
          <${TB} ltr=${true} head=${true} cols="1fr 1fr 1.6fr" rows=${[['S1', 'S0', 'Input selected'], ['0', '0', 'D0'], ['0', '1', 'D1'], ['1', '0', 'D2'], ['1', '1', 'D3']]} />
          ${U("Y = D0S1'S0' + D1S1'S0", '&nbsp; + D2S1S0&#39; + D3S1S0')}
          ${S('Circuit: <b>four 3-input AND gates, one 4-input OR gate and two inverters</b> (for S1\' and S0\').', 'الدايرة: <b>4 بوابات AND بـ 3 مدخلات، و OR واحدة بـ 4 مدخلات، واتنين inverters</b> للـ select.')}
          <${Grow} />
          <${Talk} who="table">${X('Each AND is a tiny guard. Three say no, one lets its data through.', 'كل AND حارس صغير. تلاتة بيقولوا لأ، وواحد بيعدّي الـ data بتاعته.')}</${Talk}>`, t('The 4:1 MUX', 'الـ 4:1 MUX')),
        page(fig('lo-mux', 'Turn the switch', 'لف المفتاح')),
        page(html`
          <${H2}>${t('The slide\'s waveforms', 'الـ waveforms بتاعة الـ slide')}</${H2}>
          <${MuxWave} />
          <${Grow} />
          <${Hand}>${t('select bits first, then ONE data input', 'الـ select الأول، وبعدين مدخل واحد بس')}</${Hand}>`, t('MUX waveforms', 'الـ waveforms بتاعة الـ MUX')),
        page(html`<${Box} kind="exam" title=${PT}>${pq('p-mx1', /^The data-select inputs S1S0/)}</${Box}><${Box} kind="exam" title=${PT}>${pq('p-mx2', /^How many select lines does a multiplexer with 32/)}</${Box}>`),

        page(html`
          <${H1}>${t('A function on a MUX', 'حط function على MUX')}</${H1}>
          ${S('A 10-mark question (Final 2023/24, second term). It is not worked on the slides, but it uses only the 4:1 MUX equation ‡.', 'سؤال بـ 10 درجات (فاينل 2023/24 الترم التاني). مش محلول في الـ slides، بس مش محتاج غير معادلة الـ 4:1 MUX ‡.')}
          <${UL} items=${A ? ['<b>وصّل</b> أول متغيرين على الـ select: <bdi dir="ltr">S1 = A, S0 = B</bdi>.', '<b>قسّم</b> الـ truth table لأربع مجموعات حسب AB.', '<b>قارن</b> F في كل مجموعة بالمتغيرات الباقية: الـ data input هيبقى 0 أو 1 أو متغير أو عكسه أو term صغير.', '<b>ارسم</b> الـ MUX بالمدخلات دي.'] : ['<b>Connect</b> the first two variables to the select lines: S1 = A, S0 = B.', '<b>Split</b> the truth table into four groups by AB.', '<b>Compare</b> F with the remaining variables in each group: the data input is 0, 1, a variable, its complement, or a small term.', '<b>Draw</b> the MUX with these inputs.']} />
          <${TB} ltr=${true} head=${true} cols="auto 1fr 1fr 1.2fr" rows=${[['AB', 'C = 0', 'C = 1', 'Input'], ['00', '0', '1', 'D0 = C'], ['01', '1', '0', "D1 = C'"], ['10', '0', '0', 'D2 = 0'], ['11', '1', '1', 'D3 = 1']]} />
          <${Grow} />
          <${Hand} arrow="up">${t('F(A, B, C) = Σ(1, 2, 6, 7)', 'المثال بـ 3 متغيرات: 1 و 2 و 6 و 7')}</${Hand}>`, t('A function on a MUX', 'الـ function على MUX')),
        page(fig('lo-fmux', 'Four small questions', 'أربع أسئلة صغيرة')),
        page(html`
          <${Box} kind="exam" title=${t('Written, Final 2023/24 second term', 'مقالي، فاينل 2023/24 ترم تاني')}>
            <p className="hf-logic7-ans"><b>Implement with a multiplexer 4:1: F(A, B, C, D) = Σ(0, 2, 5, 8, 10, 14)</b></p>
            <${Reveal} id="x-fm"><${Ans} lines=${['S1 = A, S0 = B. Each group has four rows, CD = 00, 01, 10, 11.', "AB = 00: minterms 0, 2. <b>D0 = D'</b>", "AB = 01: minterm 5. <b>D1 = C'D</b>", "AB = 10: minterms 8, 10. <b>D2 = D'</b>", "AB = 11: minterm 14. <b>D3 = CD'</b>", "<b>Circuit:</b> two inverters give C' and D'. D' goes to D0 and D2. One AND makes C'D for D1, another makes CD' for D3.", "<b>Check:</b> F = A'B'D' + A'BC'D + AB'D' + ABCD'."]} /></${Reveal}></${Box}>
          <${Grow} />
          <${Box} kind="watch">${S('Two different D\'s! Write the data inputs as <b>D0 to D3</b> and the variable as <b>D alone</b>.', 'عندك حرفين D مختلفين! اكتب مدخلات الـ MUX من <b>D0 لحد D3</b>، والمتغير <b>D لوحده</b>.')}</${Box}>`),
        page(html`<${Box} kind="exam" title=${PT}>${pq('p-fm', /^F\(A, B, C\) = Σ\(0, 3, 5, 6\)/)}</${Box}><${Grow} />
          <${Talk} who="dev">${X('0 then 1 is C. 1 then 0 is C\'. Equal values are a constant.', 'لو 0 وبعدها 1 يبقى C. ولو 1 وبعدها 0 يبقى عكس C. ولو زي بعض يبقى رقم ثابت.')}</${Talk}>`),
        page(html`
          <${H1}>${t('The DEMUX: one in, many out', 'الـ DEMUX: واحد داخل وكتير خارج')}</${H1}>
          <${Def}>${X('<b>A demultiplexer (DEMUX) basically reverses the multiplexing function.</b> It takes digital information from <b>one line</b> and distributes it to a <b>given number of output lines</b>: a <b>data distributor</b>.', 'الـ <b>demultiplexer (DEMUX)</b> <b>بيعكس شغل الـ MUX</b>. بياخد المعلومات من <b>خط واحد</b> ويوزعها على <b>عدد من خطوط الخرج</b>: يعني <b>data distributor</b>.')}</${Def}>
          <${TB} ltr=${true} head=${true} cols="1fr 1fr 1fr 1fr 1fr 1fr" rows=${[['S1', 'S0', 'D0', 'D1', 'D2', 'D3'], ...[0, 1, 2, 3].map(r => ['' + (r >> 1), '' + (r & 1), ...[0, 1, 2, 3].map(j => j === r ? '<b>I</b>' : '0')])]} />
          ${U("D0 = I.S1'S0'", "D1 = I.S1'S0", "D2 = I.S1S0'", 'D3 = I.S1S0')}
          ${S('1-to-4: the input I goes to <b>all four AND gates</b>, and the select lines enable only one gate at a time.', 'الـ 1-to-4: المدخل I داخل على <b>الأربع AND gates</b>، والـ select بيفتح واحدة بس كل مرة.')}`, t('The demultiplexer', 'الـ demultiplexer')),
        page(fig('lo-demux', "The book's serial data", 'الـ serial data بتاعة الكتاب')),
        page(html`
          ${Q(mq('e-dist', /^Data distributors are basically the same/))}
          <${Box} kind="brain" title=${t('A decoder in disguise', 'واحد decoder متنكّر')}>${S('‡ <b>Decoders can also be used as demultiplexers</b> (book): the <b>data to the enable</b>, the <b>select lines to the decoder inputs</b>.', '‡ الـ <b>decoder ينفع يشتغل demultiplexer</b> (الكتاب): <b>الـ data على الـ enable</b>، والـ <b>select على مدخلات الـ decoder</b>.')}</${Box}>`),
        page(html`<${Box} kind="exam" title=${PT}>${pq('p-dm', /^A 1-to-4 demultiplexer has data input/)}</${Box}>
          <${Grow} />
          <${Hand}>${t('select says WHO, the input says WHAT', 'الـ select بيقول لمين، والمدخل بيقول إيه')}</${Hand}>`),
        page(html`
          <${Fireside} sub=${t("Tonight's talk: MUX and DEMUX, two ends of one wire.", 'كلام الليلة: الـ MUX والـ DEMUX، طرفين لسلك واحد.')} />
          <${Chat} names=${['MUX', 'DEMUX']} lines=${A ? [
            [0, 'أربعة عايزين يتكلموا، وأنا عندي سلك واحد. فبدّي كل واحد دوره.'], [1, 'وأنا في الناحية التانية، برجّع كل كلمة لصاحبها.'], [0, 'وبتعرف إزاي الكلام ده بتاع مين؟'], [1, 'من الـ select. بيعد عندي وعندك <bdi dir="ltr">00, 01, 10, 11</bdi> في نفس الوقت.']
          ] : [
            [0, 'Four people want to talk and I have one wire. I give each one a turn.'], [1, 'And at the other end I return every word to its owner.'], [0, 'How do you know whose word it was?'], [1, 'The select lines. They count 00, 01, 10, 11 on both sides at the same time.']
          ]} />`),

        page(html`
          <${H1}>${t('A bit flipped on the way', 'فيه bit اتقلب في السكة')}</${H1}>
          ${S('Errors can occur as digital codes are transferred within a digital system, or from one system to another: a 1 changes to a 0, or a 0 to a 1, because of <b>electrical noise</b> (the book adds component malfunctions).', 'ممكن يحصل أخطاء والـ codes بتتنقل جوه النظام أو من نظام للتاني: الـ 1 يبقى 0 أو العكس، بسبب <b>electrical noise</b> (والكتاب زوّد أعطال المكونات).')}
          <${Def}>${X('<b>Parity method of error detection:</b> a <b>parity bit</b> is attached to a group of information bits in order to make the total number of 1s either <b>even or odd</b> (depending on the system).', 'الـ <b>parity method</b>: بنضيف <b>parity bit</b> على مجموعة bits عشان عدد الوحايد الكلي يبقى <b>زوجي أو فردي</b> (حسب النظام).')}</${Def}>
          <${P}>${X('<b>Basic principle</b> (sum, disregarding carries):', '<b>المبدأ الأساسي</b> (الجمع من غير carry):')}</${P}>
          <${TB} cols="1fr auto auto" head=${true} rows=${A ? [['عدد الوحايد', 'الـ XOR للكل', 'الـ parity'], ['زوجي: 0 و 2 و 4 ...', L2('X = 0 (LOW)'), 'زوجي (even)'], ['فردي: 1 و 3 و 5 ...', L2('X = 1 (HIGH)'), 'فردي (odd)']] : [['Number of 1s', 'XOR of all', 'Parity'], ['0, 2, 4, ...', '0 (LOW)', 'even'], ['1, 3, 5, ...', '1 (HIGH)', 'odd']]} />
          <${Grow} />
          <${Hand} red=${true}>${t('modulo-2 sum = EX-OR. That is the exam answer', 'الـ modulo-2 sum هو EX-OR، ودي إجابة الامتحان')}</${Hand}>`, t('Parity', 'الـ parity')),
        page(html`${Q(mq('e-par', /^Which one of the following set of gates/))}
          <${Box} kind="watch">${S('Parity detects a <b>single</b> bit error. <b>Two</b> changed bits leave the parity as it was, so they are <b>not</b> detected. And it never tells <b>which</b> bit is wrong (Lecture 2).', 'الـ parity بتكتشف غلطة في <b>bit واحد</b>. لو <b>اتنين</b> اتغيروا الـ parity بتفضل زي ما هي، فـ <b>مش</b> بتكتشفهم. وعمرها ما بتقول <b>أنهي</b> bit غلط (المحاضرة 2).')}</${Box}>`),
        page(html`
          <${H2}>${t('Generator and checker', 'الـ generator والـ checker')}</${H2}>
          <${Lok} draw=${L => html`<${L.Circuit} w=${306} h=${108} label="Three XOR gates for four bits" env=${{ A0: 1, A1: 1, A2: 0, A3: 1 }} inputs=${{ A0: [36, 14], A1: [36, 38], A2: [36, 70], A3: [36, 94] }} gates=${[{ id: 'P', type: 'XOR', x: 84, y: 9, h: 34, w: 44, in: [['A0', 66], ['A1', 66]] }, { id: 'Q', type: 'XOR', x: 84, y: 65, h: 34, w: 44, in: [['A2', 66], ['A3', 66]] }, { id: 'X', type: 'XOR', x: 166, y: 37, h: 34, w: 44, in: [['P', 146], ['Q', 146]] }]} outs=${['X']} />`} />
          ${S('Two bits: one XOR. Four bits: <b>three</b>. For n bits: <b>n - 1</b> two-input XOR gates ‡.', 'لاتنين bits محتاج XOR واحدة. لأربعة محتاج <b>تلاتة</b>. ولعدد n محتاج <bdi dir="ltr"><b>n - 1</b></bdi> ‡.')}
          <${Two} a=${[t('Generator ‡', 'الـ generator ‡'), t('Data 1011: three 1s, XOR = 1.<br>Even: attach <b>P = 1</b>.<br>Odd: the complement, <b>P = 0</b>.', 'الـ data هي <bdi dir="ltr">1011</bdi>: فيها 3 وحايد، والـ XOR بـ 1.<br>لو even: ضيف <b>1</b>.<br>لو odd: العكس، ضيف <b>0</b>.')]} b=${[t('Checker ‡', 'الـ checker ‡'), t('Even system. Receives 10110: XOR = 1, <b>error</b>.<br>Receives 11011: XOR = 0, no error detected.', 'نظام even. وصله <bdi dir="ltr">10110</bdi>: الـ XOR بـ 1 يبقى <b>فيه غلط</b>.<br>وصله <bdi dir="ltr">11011</bdi>: الـ XOR بـ 0، مفيش غلط ظاهر.')]} />
          <${Grow} />
          ${S('In an odd-parity system the meaning is reversed: XOR = 1 is correct, 0 is an error.', 'في نظام odd المعنى معكوس: لو الـ XOR طلع 1 يبقى صح، ولو 0 يبقى غلط.')}`, t('Generator and checker', 'الـ generator والـ checker')),
        page(fig('lo-paritylink', 'You are the noise', 'إنت الـ noise')),
        page(html`${Q(mq('b-par', /^Which of the following codes exhibits even parity/))}
          <${Grow} />
          <${Hand}>${t('count the 1s, nothing else', 'عدّ الوحايد وبس')}</${Hand}>`),
        page(html`<${Box} kind="exam" title=${PT}>${pq('p-odd', /^Data 1101001 is to be sent/)}</${Box}>`),

        page(html`
          <${H1}>${t('The blocks side by side', 'الدواير جنب بعض')}</${H1}>
          <${TB} ltr=${true} head=${true} cols="auto 1.2fr 1.1fr 1fr" rows=${[['Block', 'Data in', 'Out', 'Gates'], ['Decoder', 'n', 'up to 2<sup>n</sup>, one active', 'AND, inverters'], ['Encoder', '2<sup>n</sup> (10 for decimal)', 'n (4 for BCD)', 'OR'], ['MUX', '2<sup>n</sup>, plus n select', '1', 'AND, OR, inverters'], ['DEMUX', '1, plus n select', '2<sup>n</sup>', 'AND, inverters'], ['Parity', 'the bits of the code', '1', 'XOR']]} />
          <${UL} items=${A ? ['<b>عكس بعض</b>: الـ encoder والـ decoder، والـ MUX والـ DEMUX.', '<b>أسماء تانية</b>: الـ MUX هو data selector، والـ DEMUX هو data distributor، والـ 4-to-16 هو 1-of-16.'] : ['<b>Pairs that reverse each other:</b> encoder and decoder, MUX and DEMUX.', '<b>Other names:</b> MUX = data selector, DEMUX = data distributor, 4-to-16 decoder = 1-of-16 decoder.']} />
          <${Grow} />
          <${Hand}>${t('read each name as "in to out" and count the lines', 'اقرا الاسم داخل وخارج، وعدّ الخطوط')}</${Hand}>`, t('Side by side', 'جنب بعض')),
        page(html`<${Box} kind="pencil" title=${t('Which block is it?', 'أنهي دايرة دي؟')}>${S('The name fell off the box. Count the lines.', 'الاسم وقع من على الصندوق. عدّ الخطوط.')}</${Box}><${Which} />`),
        page(html`
          <${H2}>${t('Match the names', 'وصّل الأسماء')}</${H2}>
          <${Match} id="names" left=${['MUX', 'DEMUX', 'Encoder', '4-to-16 decoder', 'Priority encoder']} right=${A ? ['اسمه كمان 1-of-16 decoder', 'اسمه كمان data selector', 'عكس الـ decoder', 'بيشفّر أكبر رقم بس', 'اسمه كمان data distributor'] : ['1-of-16 decoder', 'data selector', 'reverse decoder', 'encodes only the highest digit', 'data distributor']} answer=${[1, 4, 2, 0, 3]} />
          <${Grow} />
          <${Talk} who="lens">${X('Written favourites: 2-to-4 decoder, 4-to-16 from 2-to-4, full adder from a decoder, MUX 2:1, a function on a 4:1 MUX.', 'المقالي المتكرر: 2-to-4 decoder، و 4-to-16 من 2-to-4، و full adder من decoder، و MUX 2:1، و function على 4:1 MUX.')}</${Talk}>`),
        page(html`
          <${Box} kind="exam" title=${t('Written, Summer 2022/23', 'مقالي، صيف 2022/23')}>
            <p className="hf-logic7-ans"><b>Construct 2-to-4 line decoder using logic gates.</b></p>
            <${Reveal} id="x-24"><${Ans} lines=${['<b>Table:</b> AB = 00 gives Q0 = 1, 01 gives Q1, 10 gives Q2, 11 gives Q3; the other outputs are 0.', "<b>Equations:</b> Q0 = A'B', Q1 = A'B, Q2 = AB', Q3 = AB.", "<b>Circuit:</b> two inverters give A' and B'. Four 2-input AND gates: (A', B'), (A', B), (A, B'), (A, B)."]} /></${Reveal}></${Box}>
          <${Box} kind="exam" title=${t('Written, Final 2023/24', 'مقالي، فاينل 2023/24')}>
            <p className="hf-logic7-ans"><b>Design a MUX 2:1.</b></p>
            <${Reveal} id="x-21"><${Ans} lines=${['<b>Table:</b> S, D1, D0, Y (8 rows). S = 0: Y = D0. S = 1: Y = D1.', "<b>K-map</b> (rows S, columns D0D1): 0 0 1 1 and 0 1 1 0. Groups S'D0 and SD1.", "<b>Y = D0S' + D1S</b>", "<b>Circuit:</b> one inverter, two AND gates, one OR gate."]} /></${Reveal}></${Box}>`, t('Exam corner', 'ركن الامتحان')),

        page(html`
          <${Bullets} items=${A ? [
            'الـ decoder: عدد n داخل ولحد <bdi dir="ltr">2<sup>n</sup></bdi> خارج، وواحد بس شغال.', 'كل خرج في الـ decoder هو minterm. ومع OR يعمل أي function.', 'الـ 4-to-16 من 5: واحد للـ AB وأربعة للـ CD.', 'الـ encoder عكسه: OR gates بس.', 'الـ MUX: كتير لواحد، ومحتاج n select لعدد <bdi dir="ltr">2<sup>n</sup></bdi> مدخل.', 'المعادلة: <span class="ltr">Y = D0S\' + D1S</span>', 'الـ function على MUX: أول متغيرين select والباقي data.', 'الـ DEMUX: واحد لكتير، وهو الـ data distributor.', 'الـ parity: بـ XOR. والـ XOR بـ 0 للزوجي و 1 للفردي. وبتكتشف غلطة واحدة.'
          ] : [
            'Decoder: n in, up to 2<sup>n</sup> out, only one active.', 'Each decoder output is a minterm; with an OR it makes any function.', '4-to-16 from five: one for AB, four for CD.', 'Encoder: the reverse, OR gates only. Priority takes the highest digit.', 'MUX: many to one, n select lines for 2<sup>n</sup> inputs.', "2:1 MUX: Y = D0S' + D1S.", 'Function on a MUX: the first two variables select, the rest go to the data inputs.', 'DEMUX: one to many, the data distributor.', 'Parity: XOR gives 0 for an even number of 1s, 1 for odd. It detects a single error.'
          ]} />`, t('Bullet points', 'الخلاصة')),
        page(html`
          <div className="hf-end">
            <${H1}>${t('Route: chapter finished', 'الاتجاه: خلصنا الفصل')}</${H1}>
            <${P}>${t('Your select lines now point to the quiz.', 'خطوط الـ select بتاعتك دلوقتي على الكويز.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [7], t: Date.now() } }}>${t('Take the Lecture 7 quiz', 'حل كويز المحاضرة 7')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 7, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 7, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
