// Head First chapter for Computer Architecture Lecture 9 (built on hf.js), English + Egyptian Arabic, same pages in both.
// The ALU, sign-magnitude, subtraction by adding, overflow, the add/subtract hardware, and the unsigned binary multiplication of every final:
// block diagram, flowchart and the C A Q M table, with tables the reader fills in. All rows are computed here by trace().
(function () {
  const H = window.HF; H.chapters.arch = H.chapters.arch || {};
  const { html, T, useState } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-arch9')) {
    const s = document.createElement('style'); s.id = 'hf-css-arch9';
    s.textContent = `
.hfb .hf-arch9-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:7px; overflow:hidden; }
.hfb .hf-arch9-tb > span{ padding:4px 7px; font:500 13.5px/1.3 var(--body); border-top:1px solid var(--hf-grey2); color:var(--ink); overflow-wrap:break-word; }
.hfb .hf-arch9-tb > span.h{ font-weight:800; background:var(--hf-line); color:var(--paper); border-top:0; } .hfb .hf-arch9-tb > span.k{ font-weight:700; background:var(--hf-grey); }
.hf-ar .hf-arch9-tb:not([dir="ltr"]) > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-arch9-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-arch9-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); min-width:0; } .hfb .hf-arch9-two > div:first-child{ border-color:var(--hf-k); }
.hfb .hf-arch9-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:3px; color:var(--ink); } .hfb .hf-arch9-two p{ margin:0; font-size:13.5px; line-height:1.32; color:var(--ink); } .hf-ar .hf-arch9-two p{ line-height:1.52; }
.hfb .hf-arch9-u{ margin:0; direction:ltr; text-align:left; font:700 14px/1.5 var(--mono); color:var(--ink); padding:6px 10px; background:var(--hf-grey); border-left:3px solid var(--hf-k); } .hfb .hf-arch9-u b{ color:var(--hf-k); }
.hfb .hf-arch9-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:7px; background:var(--paper); }
.hfb .hf-arch9-ch{ display:grid; gap:5px; direction:ltr; } .hfb .hf-arch9-ch button{ min-width:0; font:700 13.5px/1.15 var(--mono); min-height:34px; padding:3px 4px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-arch9-ch button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); } .hfb .hf-arch9-ch button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); } .hfb .hf-arch9-ch button.on{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-arch9-cap{ margin:0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:36px; } .hf-ar .hf-arch9-cap{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; direction:rtl; text-align:right; }
.hfb .hf-arch9-show{ margin:0; direction:ltr; text-align:center; font:700 17px/1.45 var(--mono); color:var(--ink); }
.hfb .hf-arch9-tr{ direction:ltr; border:1.5px solid var(--hf-line); border-radius:7px; overflow:hidden; font:600 14px/1 var(--mono); color:var(--ink); }
.hfb .hf-arch9-tr > div{ display:grid; grid-template-columns:30px 1fr 1fr 1fr 1.3fr; align-items:center; text-align:center; min-height:25px; border-top:1px solid var(--hf-grey2); } .hfb .hf-arch9-tr > div.h{ background:var(--hf-line); color:var(--paper); border-top:0; }
.hfb .hf-arch9-tr > div.a{ background:var(--hf-grey); } .hfb .hf-arch9-tr span:last-child{ font:600 13px/1.1 var(--body); } .hfb .hf-arch9-tr .c1{ color:var(--hf-red); font-weight:800; }
.hfb .hf-arch9-tr.f > div{ grid-template-columns:34px 1fr 1fr 82px; gap:4px; padding:1px 4px; min-height:32px; } .hfb .hf-arch9-tr.f > div.h{ min-height:23px; }
.hfb .hf-arch9-tr input{ width:100%; min-width:0; box-sizing:border-box; height:29px; font:700 16px/1 var(--mono); text-align:center; border:1.5px solid var(--faint); border-radius:5px; background:var(--paper); color:var(--ink); padding:0; }
.hfb .hf-arch9-tr button{ height:29px; padding:0 2px; font:700 13px/1 var(--body); border:1.5px solid var(--faint); border-radius:5px; background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-arch9-tr .ok{ border-color:var(--ok); box-shadow:0 0 0 1px var(--ok); } .hfb .hf-arch9-tr .no{ border-color:var(--hf-red); box-shadow:0 0 0 1px var(--hf-red); }
.hfb .hf-arch9-ord{ display:grid; gap:5px; } .hfb .hf-arch9-ord button{ direction:ltr; display:grid; grid-template-columns:24px 1fr; gap:8px; align-items:center; text-align:left; min-height:34px; padding:3px 8px; font:600 13.5px/1.2 var(--mono); border:1.5px solid var(--faint); border-radius:7px; background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-arch9-ord button i{ font:800 13px/22px var(--body); width:22px; height:22px; border-radius:50%; text-align:center; background:var(--hf-grey2); } .hfb .hf-arch9-ord button.in{ border-color:var(--ok); } .hfb .hf-arch9-ord button.in i{ background:var(--ok); color:var(--paper); } .hfb .hf-arch9-ord button.bad{ border-color:var(--hf-red); }
.hfb .hf-arch9-bits{ display:flex; justify-content:center; gap:3px; direction:ltr; } .hfb .hf-arch9-bits i{ font:800 17px/32px var(--mono); font-style:normal; width:24px; height:32px; text-align:center; border:1.5px solid var(--hf-line); border-radius:5px; color:var(--ink); background:var(--paper); }
.hfb .hf-arch9-bits i.s{ margin-left:9px; } .hfb .hf-arch9-bits i.hot{ border-color:var(--hf-k); color:var(--hf-k); box-shadow:0 0 0 1px var(--hf-k); } .hfb .hf-arch9-bits i.t{ border-color:transparent; background:none; font:800 14px/1 var(--body); height:15px; color:var(--graphite); }
.hfb .hf-arch9-svg{ width:100%; height:auto; display:block; direction:ltr; } .hfb .hf-arch9-svg rect{ fill:var(--paper); stroke:var(--hf-line); stroke-width:1.8; } .hfb .hf-arch9-svg g.p{ cursor:pointer; } .hfb .hf-arch9-svg g.ok rect{ stroke:var(--ok); stroke-width:3.4; } .hfb .hf-arch9-svg g.no rect{ stroke:var(--hf-red); stroke-width:3.4; }
.hfb .hf-arch9-svg path{ fill:none; stroke:var(--graphite); stroke-width:1.8; } .hfb .hf-arch9-svg text{ font:700 15px var(--body); fill:var(--ink); text-anchor:middle; }
`;
    document.head.appendChild(s);
  }

  // the multiplication of the lecture: every row of the C A Q M table
  const bin = (x, n) => (x >>> 0).toString(2).padStart(n, '0').slice(-n), wid = (...v) => Math.max(4, ...v.map(x => x.toString(2).length));
  const trace = (m, q, n) => { const R = [{ C: 0, A: 0, Q: q, s: 'Initial', c: 0 }], k = 1 << n; let C = 0, A = 0, Q = q;
    for (let c = 1; c <= n; c++) { if (Q & 1) { const t = A + m; C = t >= k ? 1 : 0; A = t % k; R.push({ C, A, Q, s: 'Add', c }); } Q = (Q >> 1) | ((A & 1) << (n - 1)); A = (A >> 1) | (C << (n - 1)); C = 0; R.push({ C, A, Q, s: 'Shift', c }); }
    return R; };
  const Tr = ({ m, q }) => { const n = wid(m, q); return html`<div className="hf-arch9-tr hf-in"><div className="h"><span>C</span><span>A</span><span>Q</span><span>M</span><span>Cycle</span></div>${trace(m, q, n).map((r, i) => html`<div key=${i} className=${r.s === 'Add' ? 'a' : ''}><span className=${r.C ? 'c1' : ''}>${r.C}</span><span>${bin(r.A, n)}</span><span>${bin(r.Q, n)}</span><span>${bin(m, n)}</span><span>${r.c ? r.c + ': ' + r.s : 'Initial'}</span></div>`)}</div>`; };

  // the exam table with empty cells: C, A and Q are typed; with hard, the step (Add or Shift) is the reader's job too
  function Fill({ m, q, hard }) {
    const ar = useAr(), n = wid(m, q), R = trace(m, q, n), id = 'fill:' + m + 'x' + q, [v, setV] = H.K.useSlot(id, {}), [chk, setChk] = H.K.useSlot(id + ':c', false);
    const good = (r, f) => f === 'C' ? String(r.C) : f === 's' ? r.s : bin(r[f], n), put = (k, x) => { setV(Object.assign({}, v, { [k]: x })); setChk(false); };
    const fs = hard ? ['s', 'C', 'A', 'Q'] : ['C', 'A', 'Q'], all = R.slice(1).flatMap((r, i) => fs.map(f => [(i + 1) + f, good(r, f)])), right = all.filter(([k, g]) => v[k] === g).length;
    const mark = (k, g) => !chk || !v[k] ? '' : v[k] === g ? 'ok' : 'no';
    const cell = (r, i, f, w) => { const k = i + f; return html`<input type="text" inputMode="numeric" autoComplete="off" maxLength=${w} className=${mark(k, good(r, f))} aria-label=${'Row ' + (i + 1) + ', ' + f} value=${v[k] || ''} onInput=${e => put(k, e.target.value.replace(/[^01]/g, '').slice(0, w))} onChange=${() => {}} />`; };
    return html`<div className="hf-in"><div className="hf-arch9-tr f"><div className="h"><span>C</span><span>A</span><span>Q</span><span>M = ${bin(m, n)}</span></div>
      ${R.map((r, i) => html`<div key=${i} className=${!hard && r.s === 'Add' ? 'a' : ''}>${i ? [cell(r, i, 'C', 1), cell(r, i, 'A', n), cell(r, i, 'Q', n)].map((x, j) => html`<span key=${j}>${x}</span>`) : ['0', bin(0, n), bin(q, n)].map((x, j) => html`<span key=${j}>${x}</span>`)}
        ${i && hard ? html`<button type="button" className=${mark(i + 's', r.s)} aria-label=${'Row ' + (i + 1) + ', the step: ' + (v[i + 's'] || 'not chosen')} onClick=${() => put(i + 's', v[i + 's'] === 'Add' ? 'Shift' : 'Add')}>${v[i + 's'] || 'Add / Shift'}</button>` : html`<span>${r.c ? r.c + ': ' + r.s : 'Initial'}</span>`}</div>`)}</div>
      <div className="hf-row" style=${{ marginTop: '6px' }}><button className="hf-btn solid" disabled=${!Object.keys(v).length} onClick=${() => setChk(true)}>${ar ? 'صحّح' : 'Check'}</button><button className="hf-btn" onClick=${() => { setV(Object.fromEntries(all)); setChk(true); }}>${ar ? 'ورّيني' : 'Show me'}</button>${chk && html`<span className="hf-score"><bdi dir="ltr">${right} / ${all.length}</bdi></span>`}${Object.keys(v).length > 0 && html`<button className="hf-btn" onClick=${() => { setV({}); setChk(false); }}>${ar ? 'امسح' : 'Clear'}</button>`}</div></div>`;
  }

  // a small quiz with numbered items: something to look at, choices, and the reason
  function Game({ id, items, cols }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id + ':k', 0), [pick, setPick] = H.K.useSlot(id, {}), s = items[k], p = pick[k], right = items.filter((x, j) => pick[j] === x.a).length;
    return html`<div className="hf-arch9-game hf-in"><div className="hf-arch9-ch" style=${{ gridTemplateColumns: `repeat(${items.length}, minmax(0,1fr))` }}>${items.map((x, j) => html`<button key=${j} className=${k === j ? 'on' : ''} aria-pressed=${String(k === j)} onClick=${() => setK(j)}>${(j + 1) + (pick[j] == null ? '' : pick[j] === x.a ? ' ✓' : ' ✗')}</button>`)}</div>
      <p className="hf-arch9-show">${T(s.q)}</p>
      <div className="hf-arch9-ch" style=${{ gridTemplateColumns: `repeat(${cols}, minmax(0,1fr))` }}>${s.o.map((f, j) => html`<button key=${j} className=${p == null ? '' : j === s.a ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p == null && setPick(Object.assign({}, pick, { [k]: j }))}>${f}</button>`)}</div>
      <p className="hf-arch9-cap">${p == null ? (ar ? 'اختار إجابة.' : 'Pick an answer.') : T((p === s.a ? (ar ? 'صح! ' : 'Right. ') : (ar ? 'مش دي. ' : 'Not that one. ')) + (ar ? s.wa : s.w))}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setK((k + 1) % items.length)}>${ar ? 'اللي بعده' : 'Next one'}</button>${Object.keys(pick).length > 0 && html`<span className="hf-score"><bdi dir="ltr">${right} / ${items.length}</bdi></span>`}${Object.keys(pick).length > 0 && html`<button className="hf-btn" onClick=${() => { setPick({}); setK(0); }}>${ar ? 'امسح' : 'Clear'}</button>`}</div></div>`;
  }

  // tap the flowchart's steps in order; the list is shown mixed
  const FS = ['C, A ← 0; load M, Q; Count ← n', 'Q0 = 1 ?', 'Yes: C, A ← A + M', 'Shift right C, A, Q', 'Count ← Count - 1', 'Count = 0 ? No: loop', 'Yes: END, product in A, Q'], FO = [3, 6, 0, 5, 2, 4, 1];
  function Order() {
    const ar = useAr(), [n, setN] = H.K.useSlot('order', 0), [bad, setBad] = useState(-1), done = n === FS.length;
    return html`<div className="hf-in"><div className="hf-arch9-ord">${FO.map(j => html`<button key=${j} type="button" className=${j < n ? 'in' : bad === j ? 'bad' : ''} onClick=${() => { if (j < n) return; if (j === n) { setN(n + 1); setBad(-1); } else setBad(j); }}><i>${j < n ? j + 1 : ''}</i><span>${FS[j]}</span></button>`)}</div>
      <p className="hf-arch9-cap" style=${{ marginTop: '7px' }}>${done ? (ar ? 'تمام! ده الـ flowchart كله.' : 'That is the whole flowchart.') : bad >= 0 ? (ar ? 'لسه بدري على دي. إيه اللي ييجي قبلها؟' : 'Too early for that one. What must come before it?') : (ar ? `دوس على الخطوة رقم ${n + 1}.` : `Tap step number ${n + 1}.`)}</p>${n > 0 && html`<button className="hf-btn" onClick=${() => { setN(0); setBad(-1); }}>${ar ? 'من الأول' : 'Start again'}</button>`}</div>`;
  }

  // one shift, seen bit by bit: C = 1, A = 0000, Q = 0111 from cycle 3 of 13 × 13
  function OneShift() {
    const ar = useAr(), [on, setOn] = H.K.useSlot('shift', false), a = '100000111'.split(''), b = '010000011'.split('');
    const row = on ? b : a;
    return html`<div className="hf-arch9-game hf-in"><div className="hf-arch9-bits">${'CA...Q...'.split('').map((x, j) => html`<i key=${j} className=${'t' + (j === 1 || j === 5 ? ' s' : '')}>${x === '.' ? '' : x}</i>`)}</div>
      <div className="hf-arch9-bits">${row.map((x, j) => html`<i key=${j} className=${(j === 1 || j === 5 ? 's' : '') + ((on ? [0, 1, 5] : [0, 4, 8]).includes(j) ? ' hot' : '')}>${x}</i>`)}</div>
      <p className="hf-arch9-cap" style=${{ minHeight: '58px' }}>${T(on ? (ar ? 'صفر دخل C، والـ 1 بتاع C دخل أول A، وآخر bit في A (صفر) دخل أول Q، والـ Q<sub>0</sub> القديم ضاع.' : 'A 0 entered C, the 1 of C entered the left of A, A<sub>0</sub> (a 0) entered the left of Q, and the old Q<sub>0</sub> is gone.') : (ar ? 'ده سطر بعد Add في مسألة <bdi dir="ltr">13 × 13</bdi>. بص على الـ bits الملونة: دي اللي هتعدّي الحدود.' : 'A row after an Add, from 13 × 13. Watch the coloured bits: they are about to cross a border.'))}</p>
      <div className="hf-row"><button className="hf-btn solid" onClick=${() => setOn(!on)}>${on ? (ar ? 'رجّعها' : 'Put it back') : (ar ? 'اعمل shift' : 'Shift right')}</button></div></div>`;
  }

  // the block diagram without names of jobs: tap the part the question describes
  const BX = { M: [44, 4, 130, 32, 'M'], add: [44, 66, 130, 36, 'n-Bit Adder'], C: [6, 150, 34, 34, 'C'], A: [58, 150, 108, 34, 'A'], Q: [184, 150, 112, 34, 'Q'], ctl: [204, 56, 94, 52, 'Control'] };
  const BQ = [['Q', 'Which register holds the multiplier at the start?', 'أنهي register فيه الـ multiplier في الأول؟'], ['M', 'Which one never changes?', 'أنهي واحد مش بيتغير أبدًا؟'], ['ctl', 'Who reads Q<sub>0</sub>?', 'مين بيقرا Q<sub>0</sub>؟'], ['C', 'Where does the carry go?', 'الـ carry بيروح فين؟'], ['A', 'Which register starts at 0 and collects the sums?', 'أنهي register بيبدأ بصفر وبيتجمع فيه؟'], ['add', 'Who receives the order "Add"?', 'مين بيستلم أمر الـ Add؟']];
  function TapBlock() {
    const ar = useAr(), [k, setK] = H.K.useSlot('tapb', 0), [pick, setPick] = useState(null), q = BQ[k], done = k >= BQ.length, ok = !done && pick === q[0];
    const go = b => { if (!done && !ok) setPick(b); };
    return html`<div className="hf-arch9-game hf-in"><p className="hf-arch9-cap" style=${{ fontWeight: 700 }}>${done ? (ar ? 'خلصت الستة. ارسمها دلوقتي من غير ما تبص.' : 'All six. Now draw it without looking.') : T(`${ar ? q[2] : q[1]} <bdi dir="ltr">(${k + 1}/6)</bdi>`)}</p>
      <svg className="hf-arch9-svg" viewBox="0 0 312 200" role="group" aria-label="Block diagram of the multiplier: tap a part"><path d="M109 36V66M104 102V150M62 102V122H23V150M152 150V132H187V92H174M204 76H174M280 150V108M40 167H58M166 167H184M298 82H307V194H23V184M112 194V184M240 194V184" />
        ${Object.keys(BX).map(b => { const [x, y, w, h, n] = BX[b]; return html`<g key=${b} className=${'p' + (pick === b ? (ok ? ' ok' : ' no') : '')} role="button" tabIndex=${0} aria-label=${n} onClick=${() => go(b)} onKeyDown=${e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(b); } }}><rect x=${x} y=${y} width=${w} height=${h} rx="5" /><text x=${x + w / 2} y=${y + h / 2 + 5}>${n}</text></g>`; })}</svg>
      <div className="hf-row"><button className="hf-btn solid" disabled=${!done && !ok} onClick=${() => { setPick(null); setK(done ? 0 : k + 1); }}>${done ? (ar ? 'من الأول' : 'Start again') : (ar ? 'اللي بعده' : 'Next')}</button>${pick && !done && html`<span className="hf-score">${ok ? (ar ? 'صح!' : 'Right!') : (ar ? 'جرّب تاني' : 'Try again')}</span>`}</div></div>`;
  }

  const G2C = [
    { q: '-2 in 4 bits', o: ['1010', '1101', '1110', '0010'], a: 2, w: '2 = 0010, inverted 1101, plus 1 = 1110.', wa: 'نقلب 0010 تبقى 1101 ونزود 1 تبقى 1110.' },
    { q: '-7 in 4 bits', o: ['1001', '1000', '1111', '0111'], a: 0, w: '7 = 0111, inverted 1000, plus 1 = 1001.', wa: 'نقلب 0111 تبقى 1000 ونزود 1 تبقى 1001.' },
    { q: '-4 in 4 bits', o: ['1011', '1100', '0100', '1010'], a: 1, w: '4 = 0100, inverted 1011, plus 1 = 1100.', wa: 'نقلب 0100 تبقى 1011 ونزود 1 تبقى 1100.' },
    { q: '3 - 6 =', o: ['1001', '1100', '0011', '1101'], a: 3, w: '-6 = 1010, and 0011 + 1010 = 1101 = -3.', wa: 'الـ 6 بالسالب 1010، ولما نجمعها على 0011 تطلع 1101 يعني سالب 3.' }];
  const GPT = [
    { q: '110.011', o: ['6.75', '6.375', '6.3', '3.375'], a: 1, w: '4 + 2 = 6, and 0.25 + 0.125 = 0.375.', wa: 'الشمال 6، واليمين ربع زائد تمن يعني 0.375.' },
    { q: '101.1', o: ['5.5', '5.1', '5.25', '2.5'], a: 0, w: '4 + 1 = 5, and the first place after the point is 0.5.', wa: 'الشمال 5، وأول خانة بعد النقطة بنص.' },
    { q: '11.01', o: ['3.01', '3.5', '3.25', '2.25'], a: 2, w: '2 + 1 = 3, and the second place after the point is 0.25.', wa: 'الشمال 3، وتاني خانة بعد النقطة بربع.' }];

  H.chapters.arch[9] = {
    title: 'Computer Arithmetic', kicker: 'Chapter 9', run: 'computer arithmetic',
    ar: { title: 'حسابات الكمبيوتر', kicker: 'الفصل 9', run: 'حسابات الكمبيوتر' },
    pages(K, kit) {
      const { H1, H2, H3, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar';
      const lr = s => s.replace(/<[^>]*>|(?<![\w.\u200e&#:-])\d+(?=-[A-Za-z])/g, m => m[0] === '<' ? m : '\u200e' + m);
      const t = (en, ar) => A ? lr(ar) : en, X = (en, ar) => T(t(en, ar));
      const lec = kit.course.lectures.find(l => l.n === 9), arQ = ((window.AR && window.AR.arch && window.AR.arch.lectures && window.AR.arch.lectures[9]) || {}).quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' questions (with src) and our practice questions (without), found by a piece of their text
      const ask = (id, re, src) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const mq = (id, re) => ask(id, re, true), pq = (id, re) => ask(id, re, false);
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<p className="hf-p small hf-in">${X(en, ar)}</p>`;
      const PT = t('Practice questions', 'أسئلة تدريب');
      const TB = ({ cols, rows, head, ltr }) => html`<div className="hf-arch9-tb hf-in" dir=${ltr ? 'ltr' : null} style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-arch9-two hf-in">${[a, b].map((x, i) => html`<div key=${i}><b className="t">${T(x[0])}</b><p>${T(x[1])}</p></div>`)}</div>`;
      const U = (...s) => html`<p className="hf-arch9-u hf-in">${T(s.join('<br>'))}</p>`;
      const fig = (name, en, ar) => html`<${Fig} name=${name} head=${t(en, ar)} />`;
      const Q = m => html`<${Box} kind="exam">${m}</${Box}>`, PQ = m => html`<${Box} kind="exam" title=${PT}>${m}</${Box}>`;
      const Exam = (en, ar) => html`<p className="hf-p small"><b>${X(en, ar)}</b></p>`;
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('You may only add two numbers, or move a number one place to the right. Nothing else. Can you still multiply 13 by 13?', 'مسموحلك تجمع رقمين، أو تزحلق رقم خانة يمين، وبس. هتعرف تضرب <bdi dir="ltr">13 × 13</bdi>؟')}</${Box}>
          ${S('The computer can. This chapter shows how, and it is worth learning by heart: <b>unsigned binary multiplication is in all four finals we have</b>.', 'الكمبيوتر بيعرف. والفصل ده بيوريك إزاي، ويستاهل يتحفظ: الـ <b>unsigned binary multiplication جه في الأربع امتحانات فاينال اللي معانا</b>.')}
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Fill the tables.</b> Type 0s and 1s in the empty cells, then check.', '<b>املا الجداول.</b> اكتب 0 و 1 في الخانات الفاضية وبعدين صحّح.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="mk">‡</span><span>${X('is not on the slides, or corrects them.', 'معناها إن الكلام مش في الـ slides، أو تصحيح ليها.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('get a pencil: this one is learned by hand', 'هات قلم: الفصل ده بيتعلم بالإيد')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">9</span><span className="t">${A ? html`الفصل التاسع<br/>حسابات الكمبيوتر` : html`Chapter nine<br/>Computer arithmetic`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Add, Flip, Shift', 'اجمع، اقلب، زحلق')}</${H1}></div>
          <${Talk} who="dev">${X('So you subtract, multiply, everything?', 'يعني إنت بتطرح وبتضرب وبتعمل كل حاجة؟')}</${Talk}>
          <${Talk} who="cpu" flip=${true}>${X('Between us: I <b>add</b>. The rest is flipping bits and shifting them.', 'بيني وبينك: أنا <b>بجمع</b>. والباقي قلب bits وزحلقة.')}</${Talk}>
          <${P}>${X('You will write negative numbers, subtract without a subtractor, catch an overflow, and run a multiplication through the registers C, A, Q and M.', 'هتكتب أرقام سالبة، وتطرح من غير دايرة طرح، وتمسك الـ overflow، وتمشّي عملية ضرب في الـ registers اللي اسمها C و A و Q و M.')}</${P}>`),

        page(html`
          <${H1}>${t('Meet the ALU', 'اتعرف على الـ ALU')}</${H1}>
          <${Def}>${X('The <b>Arithmetic and Logic Unit does the calculations</b>. <b>Everything else in the computer is there to service this unit.</b>', 'الـ <b>Arithmetic and Logic Unit</b> هو اللي <b>بيعمل الحسابات</b>، و<b>كل حاجة تانية في الكمبيوتر موجودة عشان تخدمه</b>.')}</${Def}>
          <${UL} items=${A ? ['بيتعامل مع <b>الأعداد الصحيحة</b> (integers).', 'ممكن كمان يتعامل مع الـ <b>floating point (real) numbers</b>، يعني اللي فيها كسور.'] : ['It <b>handles integers</b>, the whole numbers.', 'It <b>may handle floating point (real) numbers</b>, the ones with fractions.']} />
          <${Two} a=${[t('In', 'داخل'), t('The <b>control unit</b> says which operation. The <b>registers</b> give the numbers.', 'الـ <b>control unit</b> بيقول أنهي عملية. والـ <b>registers</b> بتدي الأرقام.')]} b=${[t('Out', 'خارج'), t('The <b>registers</b> take the result. The <b>flags</b> are bits that describe it, such as overflow. ‡', 'الـ <b>registers</b> بتستلم الناتج. والـ <b>flags</b> هي bits بتوصفه، زي الـ overflow. ‡')]} />
          <${Grow} />
          <${Hand} arrow="up">${t('registers are on both sides', 'الـ registers على الناحيتين')}</${Hand}>`, t('The ALU', 'الـ ALU')),

        page(html`
          <${H1}>${t('Only 0 and 1', 'معانا 0 و 1 بس')}</${H1}>
          ${S('We <b>only have 0 and 1</b> to represent everything. Positive numbers are easy: store them in binary.', 'معانا <b>0 و 1 بس</b> نمثل بيهم كل حاجة. الأرقام الموجبة سهلة: بتتخزن binary.')}
          ${U('41 = 00101001', '32 + 8 + 1 = 41')}
          ${S('But look at what is missing from the hardware:', 'بس بص على اللي مش موجود في الهاردوير:')}
          <${Two} a=${[t('No minus sign', 'مفيش علامة سالب'), t('A negative number needs a special representation.', 'الرقم السالب محتاج طريقة خاصة نكتبه بيها.')]} b=${[t('No period', 'مفيش نقطة'), t('No binary point, so a fraction needs an agreement about its place.', 'مفيش binary point، فالكسور محتاجة اتفاق على مكان النقطة.')]} />
          <${Grow} />
          <${Box} kind="brain">${S('With 8 boxes that hold only 0 or 1, how would you write -18?', 'لو معاك 8 خانات مش بيشيلوا غير 0 أو 1، هتكتب <bdi dir="ltr">-18</bdi> إزاي؟')}</${Box}>`, t('Integer representation', 'تمثيل الأعداد الصحيحة')),

        page(Q(mq('e-type', /^Which type of numbers does computer arithmetic/)), t('Exam question: which numbers?', 'سؤال امتحان: أنهي أرقام؟')),

        page(html`
          <${H1}>${t('Idea one: a bit for the sign', 'أول فكرة: bit للإشارة')}</${H1}>
          <${Def}>${X('<b>Sign-magnitude:</b> the <b>left most bit is the sign bit</b>. <b>0 means positive, 1 means negative.</b> The other bits hold the magnitude, the size of the number.', 'الـ <b>sign-magnitude</b>: <b>أول bit من الشمال هو الـ sign bit</b>. <b>0 يعني موجب و 1 يعني سالب.</b> وباقي الـ bits فيها قيمة الرقم (magnitude).')}</${Def}>
          <${TB} head=${true} ltr=${true} cols="auto auto 1fr 1fr" rows=${[['', 'Sign', 'Magnitude', '8-bit code'], ['+18', '0', '0010010', '00010010'], ['-18', '1', '0010010', '10010010'], ['+0', '0', '0000000', '00000000'], ['-0', '1', '0000000', '10000000']]} />
          ${S('+18 and -18 differ in one bit only: the left most one.', 'الفرق بين الموجب والسالب bit واحد بس: اللي على أقصى الشمال.')}
          <${Grow} />
          <${Hand} red=${true}>${t('look at the last two rows again', 'بص تاني على آخر سطرين')}</${Hand}>`, t('Sign-magnitude', 'الـ sign-magnitude')),

        page(fig('ac-9-signmag', 'Flip the bits', 'اقلب الـ bits')),

        page(html`
          <${H2}>${t('Two problems', 'مشكلتين')}</${H2}>
          <${UL} items=${A ? ['لازم <b>ناخد بالنا من الإشارة والقيمة مع بعض في الحساب</b>: الهاردوير يقارن الإشارات والأحجام قبل ما يجمع.', 'فيه <b>شكلين للصفر</b>: <bdi dir="ltr">+0</bdi> و <bdi dir="ltr">-0</bdi>.'] : ['We need to <b>consider both sign and magnitude in arithmetic</b>: the hardware must compare signs and sizes before it adds.', 'There are <b>two representations of zero</b>, +0 and -0.']} />
          ${S('What happens if we just add the two codes of 18 and -18?', 'طب لو جمعنا كود 18 وكود <bdi dir="ltr">-18</bdi> على طول؟')}
          ${U('&nbsp; 00010010', '+ 10010010', '= 10100100 &nbsp; reads -36')}
          ${S('It should be 0. So this idea is easy to read and hard to calculate with.', 'المفروض يطلع صفر. يعني الفكرة سهلة في القراية وصعبة في الحساب.')}
          <${Grow} />
          <${Talk} who="cpu">${X('Two zeros? How am I supposed to test "is it zero?"', 'صفرين؟ طب أسأل "هل ده صفر؟" إزاي؟')}</${Talk}>`, t('Two problems', 'مشكلتين')),

        page(Q(mq('e-18', /^How is -18 stored/))),

        page(html`
          <${H1}>${t('Subtract by adding', 'اطرح بالجمع')}</${H1}>
          ${S('<b>Addition</b> is <b>normal binary addition</b>, and we <b>monitor the sign bit for overflow</b>.', '<b>الجمع</b> هو <b>جمع binary عادي</b>، و<b>بنراقب الـ sign bit عشان الـ overflow</b>.')}
          <${Def}>${X('<b>Subtraction:</b> take the <b>twos complement of the subtrahend and add it to the minuend</b>.', '<b>الطرح:</b> خد الـ <b>twos complement للـ subtrahend واجمعه على الـ minuend</b>.')}</${Def}>
          ${U('a - b = a + (-b)')}
          <${TB} cols="auto 1fr" rows=${A ? [['a', 'الـ <b>minuend</b>: المطروح منه'], ['b', 'الـ <b>subtrahend</b>: المطروح، وده اللي بنعمله complement']] : [['a', 'the <b>minuend</b>: we take away from it'], ['b', 'the <b>subtrahend</b>: the one we take away, and the one we complement']]} />
          <${Grow} />
          <${Hand}>${t('so we only need addition and complement circuits', 'يعني محتاجين دايرتين بس: addition و complement')}</${Hand}>`, t('Addition and subtraction', 'الجمع والطرح')),

        page(html`
          <${H2}>${t('Making a twos complement ‡', 'إزاي نعمل twos complement ‡')}</${H2}>
          ${S('Invert every bit, then add 1. From 2 to -2:', 'اقلب كل الـ bits وبعدين زوّد 1. من 2 لـ <bdi dir="ltr">-2</bdi>:')}
          ${U('0010 &rarr; 1101 &rarr; 1110')}
          <${Game} id="comp" items=${G2C} cols=${2} />
          <${Grow} />
          <${Hand}>${t('flip, then +1', 'اقلب وزوّد واحد')}</${Hand}>`),

        page(html`
          <${H1}>${t('Four sums, two surprises', 'أربع مسائل ومفاجأتين')}</${H1}>
          <${TB} head=${true} ltr=${true} cols="auto 1fr auto" rows=${[['Problem', '4-bit working', 'Reads'], ['7 - 2', '0111 + 1110 = (1)0101', '+5 ✓'], ['2 - 7', '0010 + 1001 = 1011', '-5 ✓'], ['5 + 4', '0101 + 0100 = 1001', '<b>-7 overflow</b>'], ['-5 - 4', '1011 + 1100 = (1)0111', '<b>+7 overflow</b>']]} />
          <${Def}>${X('<b>Overflow rule ‡:</b> two numbers of the same sign give a result with the opposite sign. In 4 bits the range is -8 to +7.', '<b>قاعدة الـ overflow ‡:</b> رقمين بنفس الإشارة وطلع الناتج بإشارة عكسهم. في 4 bits المدى من <bdi dir="ltr">-8</bdi> لـ <bdi dir="ltr">+7</bdi>.')}</${Def}>
          <${Box} kind="watch">${S('‡ A carry out of the left most bit is dropped. It is <b>not</b> an overflow by itself: see 7 - 2.', '‡ الـ carry اللي بيطلع برا الشمال بيترمي، و<b>مش</b> معناه overflow لوحده: بص على <bdi dir="ltr">7 - 2</bdi>.')}</${Box}>`, t('Overflow', 'الـ overflow')),

        page(fig('ac-9-wheel', 'Walk around the circle', 'امشي على الدايرة')),

        page(html`
          <${Box} kind="pencil">${S('All in 4-bit twos complement. Does the answer fit?', 'كله 4 bits بالـ twos complement. الناتج هيسع؟')}
          <${Sort} id="ofl" bins=${[[t('OK', 'تمام'), t('it fits', 'بيسع')], ['OF', 'overflow']]} items=${[['6 + 3', 1], ['7 - 7', 0], ['-6 - 5', 1], ['-4 - 4', 0], ['5 - 8', 0], ['5 + 4', 1]]} /></${Box}>
          <${Reveal} id="ofl-w" label=${t('Why?', 'ليه؟')}>${S('6 + 3 = 9 and 5 + 4 = 9 pass +7, and -6 - 5 = -11 is below -8. But -4 - 4 = -8 is the smallest value and still fits. A plus and a minus together never overflow.', 'الناتج 9 أكبر من <bdi dir="ltr">+7</bdi>، و <bdi dir="ltr">-11</bdi> أقل من <bdi dir="ltr">-8</bdi>. لكن <bdi dir="ltr">-4 - 4 = -8</bdi> أصغر قيمة ولسه بتسع. والموجب مع السالب عمرهم ما يعملوا overflow.')}</${Reveal}>`),

        page(html`
          <${H1}>${t('One adder, two jobs', 'دايرة adder واحدة وشغلانتين')}</${H1}>
          <${TB} cols="auto 1fr" rows=${A ? [['B Register', 'هو والـ <b>A Register</b> فيهم الرقمين'], ['Complementer', 'بيجيب الـ twos complement: الـ B تبقى <bdi dir="ltr">-B</bdi>'], ['SW', 'الـ <b>switch</b>: بيختار <b>جمع ولا طرح</b>. الـ B بيوصله مباشر أو من الـ complementer'], ['Adder', 'بيجمع A مع اللي الـ switch عدّاه'], ['OF', 'الـ <b>overflow bit</b>: بيبقى 1 لما الناتج مايسعش']] : [['B Register', 'it and the <b>A Register</b> hold the two numbers'], ['Complementer', 'makes the twos complement: B becomes -B'], ['SW', '<b>switch: selects addition or subtraction</b>. B reaches it directly or through the complementer'], ['Adder', 'adds A to what the switch passes'], ['OF', '<b>overflow bit</b>: set when the result does not fit']]} />
          <${Two} a=${[t('To add', 'في الجمع'), t('SW passes <b>B</b>.', 'الـ SW بيعدّي <b>B</b>.')]} b=${[t('To subtract', 'في الطرح'), t('SW passes the <b>complement of B</b>.', 'الـ SW بيعدّي الـ <b>complement بتاع B</b>.')]} />
          <${Grow} />
          <${Hand}>${t('the result goes back to the A Register', 'الناتج بيرجع للـ A Register')}</${Hand}>`, t('Hardware to add and subtract', 'هاردوير الجمع والطرح')),
        page(fig('ac-9-addsub', 'Choose the numbers', 'اختار الأرقام')),

        page(html`
          <${H1}>${t('Multiply like in school', 'اضرب زي المدرسة')}</${H1}>
          ${S('Multiplication is <b>complex</b> compared with addition. By hand:', 'الضرب <b>أعقد</b> من الجمع. بالإيد:')}
          <${UL} items=${A ? ['<b>اعمل partial product لكل رقم</b> في الـ multiplier.', '<b>خد بالك من الخانة</b> (place value): كل واحد بيبدأ خانة أبعد ناحية الشمال.', '<b>اجمع الـ partial products</b>.'] : ['<b>Work out a partial product for each digit</b> of the multiplier.', '<b>Take care with place value (column)</b>: each one starts one column further left.', '<b>Add the partial products.</b>']} />
          <${Def}>${X('In binary it is even easier: <b>multiplier bit 1: copy the multiplicand</b> at its place. <b>Otherwise write zero.</b>', 'في الـ binary أسهل كمان: <b>لو الـ bit بـ 1 انسخ الـ multiplicand</b> في خانته، <b>ولو صفر اكتب أصفار</b>.')}</${Def}>
          <${Two} a=${['Multiplicand', t('The number being multiplied, on top: 11.', 'الرقم اللي فوق وبيتضرب: 11.')]} b=${['Multiplier', t('The number whose bits we read, under it: 13.', 'الرقم اللي تحت وبنقرا الـ bits بتاعته: 13.')]} />`, t('Multiplication by hand', 'الضرب بالإيد')),
        page(fig('ac-9-hand', 'One bit at a time', 'كل مرة bit واحد')),

        page(html`
          <${H2}>${t('The answer is twice as long', 'الناتج ضعف الطول')}</${H2}>
          ${U('1011 × 1101 = 10001111', '128 + 8 + 4 + 2 + 1 = 143')}
          <${Def}>${X('<b>Note: we need a double length result.</b> Two n-bit numbers can give 2n bits: 4 bits × 4 bits gives 8 bits.', '<b>ملحوظة: محتاجين ناتج ضعف الطول (double length).</b> رقمين كل واحد n bits ممكن يدوا <bdi dir="ltr">2n</bdi> bits: يعني 4 في 4 يدي 8 bits.')}</${Def}>
          <${Dumb} qa=${A ? [['ليه الكمبيوتر مش بيعملها كده وخلاص؟', 'الطريقة دي محتاجة تكتب كل الـ partial products الأول. الهاردوير بيجمع واحد واحد أول بأول.'], ['والـ 8 bits هيتحطوا فين؟', 'في اتنين registers جنب بعض: الـ A والـ Q.']] : [['Why does the computer not do exactly this?', 'You must write all the partial products first. The hardware adds each one as it goes.'], ['Where will the 8 bits live?', 'In two registers side by side: A and Q.']]} />
          <${Grow} />
          <${Hand}>${t('4 bits × 4 bits = 8 bits', 'رقمين 4 bits يدوا 8')}</${Hand}>`),

        page(html`
          <${Fireside} sub=${t("Tonight's talk: Paper and Hardware multiply 11 by 13.", 'كلام الليلة: الورقة والهاردوير بيضربوا 11 في 13.')} />
          <${Chat} names=${A ? ['الورقة', 'الهاردوير'] : ['Paper', 'Hardware']} lines=${A ? [
            [0, 'أنا بكتب الأربع سطور وأجمعهم مرة واحدة.'], [1, 'أنا عندي adder واحد بيجمع رقمين. فبجمع أول بأول.'], [0, 'وبزحلق كل سطر خانة شمال.'], [1, 'أنا بسيب الـ multiplicand مكانه و<b>أزحلق المجموع يمين</b>.'], [0, 'نفس الفكرة؟'], [1, 'نفسها. كل اللي جاي بيبقى أعلى بخانة من اللي فات.']
          ] : [
            [0, 'I write all four lines, then add them at once.'], [1, 'My adder takes two numbers. So I add <b>one partial product at a time</b>.'], [0, 'I move every line one column left.'], [1, 'I leave the multiplicand still and <b>shift the running total right</b>.'], [0, 'Is that the same?'], [1, 'Exactly the same. The next line is worth one place more than the last.']
          ]} />
          <${Grow} />
          <${Hand}>${t('move the total right = move the line left', 'المجموع يمين = السطر شمال')}</${Hand}>`),

        page(html`
          <${H1}>${t('The cast: C, A, Q and M', 'الأبطال: C و A و Q و M')}</${H1}>
          <${TB} cols="auto 1fr" rows=${A ? [['M', 'الـ <b>multiplicand</b>. مش بيتغير أبدًا.'], ['Q', 'الـ <b>multiplier</b> في الأول. وفي الآخر النص اليمين من الناتج.'], ['A', 'بيبدأ بـ 0 وبيتجمع فيه. وفي الآخر النص الشمال من الناتج.'], ['C', 'فيه bit واحد بس، بيشيل الـ <b>carry</b> بتاع الـ adder.'], ['n-Bit Adder', 'بيجمع M و A. المجموع لـ A والـ carry لـ C.']] : [['M', 'the <b>multiplicand</b>. It never changes.'], ['Q', 'the <b>multiplier</b> at the start. At the end, the low half of the product.'], ['A', 'starts at 0 and collects the sums. At the end, the high half of the product.'], ['C', 'a 1-bit register that keeps the <b>carry</b> out of the adder.'], ['n-Bit Adder', 'adds M and A. The sum goes to A, the carry to C.']]} />
          <${Def}>${X('<b>Shift and Add Control Logic</b>: reads <b>Q<sub>0</sub></b> and sends two orders, <b>Add</b> (to the adder) and <b>Shift Right</b> (to C, A and Q).', 'الـ <b>Shift and Add Control Logic</b>: بيقرا <b>Q<sub>0</sub></b> وبيبعت أمرين: <b>Add</b> للـ adder و <b>Shift Right</b> للـ C و A و Q.')}</${Def}>
          <${Grow} />
          <${Hand}>${t('Q0 = the right most bit of Q', 'الـ Q0 هو آخر bit على اليمين في Q')}</${Hand}>`, t('The registers', 'الـ registers')),
        page(fig('ac-9-block', 'Draw it with me', 'ارسمها معايا')),
        page(html`<${H2}>${t('Who does what?', 'مين بيعمل إيه؟')}</${H2}>
          <${TapBlock} />
          <${Box} kind="watch">${S('Three things students forget to draw: the arrow <b>Q<sub>0</sub> to the control logic</b>, the arrow <b>C to A to Q</b>, and the <b>loop from A back to the adder</b>.', 'تلات حاجات بتتنسي في الرسمة: سهم <b>Q<sub>0</sub> للـ control logic</b>، وأسهم الـ shift <b>من C لـ A لـ Q</b>، و<b>السهم الراجع من A للـ adder</b>.')}</${Box}>`),

        page(html`
          <${H1}>${t('The recipe: a flowchart', 'الطريقة: flowchart')}</${H1}>
          ${U('C, A &larr; 0', 'M &larr; Multiplicand', 'Q &larr; Multiplier', 'Count &larr; n')}
          <${UL} items=${A ? ['أول سؤال: <b>هل Q<sub>0</sub> بـ 1؟</b> أيوه: اجمع M على A والـ carry يروح C. لأ: انزل على الـ shift.', '<b>في كل الأحوال:</b> shift right للـ C و A و Q، وبعدين الـ Count ينقص واحد.', 'تاني سؤال: <b>هل الـ Count بصفر؟</b> لأ: ارجع للسؤال الأول. أيوه: END و<b>الناتج في A و Q</b>.'] : ['First question: <b>Q<sub>0</sub> = 1?</b> Yes: C, A &larr; A + M. No: go straight to the shift.', '<b>Always:</b> shift right C, A, Q, then Count &larr; Count - 1.', 'Second question: <b>Count = 0?</b> No: back to the first question. Yes: END, the <b>product is in A, Q</b>.']} />
          <${Grow} />
          ${S('‡ The slide picture prints "C, A 0" without the arrow. Draw it.', '‡ صورة السلايد كاتبة <bdi dir="ltr">C, A 0</bdi> من غير السهم. ارسمه إنت.')}`, t('The flowchart', 'الـ flowchart')),
        page(fig('ac-9-flow', 'Watch it run', 'شوفه وهو شغال')),
        page(html`<${Box} kind="pencil">${S('The steps fell on the floor. Tap them in the right order.', 'الخطوات وقعت واتلخبطت. دوس عليهم بالترتيب الصح.')}<${Order} /></${Box}>`),
        page(PQ(pq('p-q0', /^In the flowchart, what is done when Q0 = 0/))),

        page(html`
          <${H2}>${t('One shift under the microscope', 'الـ shift تحت الميكروسكوب')}</${H2}>
          ${S('Read C A Q as <b>one long number</b> and move it one place right.', 'اعتبر C و A و Q <b>رقم واحد طويل</b> وزحلقه خانة يمين.')}
          <${OneShift} />
          <${UL} items=${A ? ['صفر يدخل C.', 'الـ C تدخل أول A من الشمال.', 'الـ A<sub>0</sub> يدخل أول Q من الشمال.', 'الـ Q<sub>0</sub> القديم بيضيع.'] : ['A 0 enters C.', 'C enters the left of A.', 'A<sub>0</sub> enters the left of Q.', 'The old Q<sub>0</sub> is lost.']} />`),
        page(PQ(pq('p-row', /^A row reads C = 1/))),

        page(html`
          <${H1}>${t('The whole show: 11 × 13', 'العرض كله: 11 في 13')}</${H1}>
          ${S('M = 1011, Q = 1101, n = 4, so <b>4 cycles</b>. The grey rows are the adds.', 'عندنا <bdi dir="ltr">M = 1011</bdi> و <bdi dir="ltr">Q = 1101</bdi> و <bdi dir="ltr">n = 4</bdi> يعني <b>4 cycles</b>. السطور الرمادي هي الـ Add.')}
          <${Tr} m=${11} q=${13} />
          ${U('Product = A, Q = 1000 1111 = 143')}
          <${Grow} />
          <${Hand} arrow="up">${t('the lecture example, and its review question', 'مثال السلايد وسؤال المراجعة')}</${Hand}>`, t('Execution of 11 × 13', 'تنفيذ 11 في 13')),
        page(html`
          <${H2}>${t('The same table, in words', 'نفس الجدول بالكلام')}</${H2}>
          <${TB} cols="auto 1fr" rows=${A ? [['1', 'الـ Q<sub>0</sub> بـ 1: اجمع <bdi dir="ltr">0000 + 1011 = 1011</bdi>. الـ shift: الـ 1 اللي طلع من A دخل Q.'], ['2', 'الـ Q<sub>0</sub> بصفر: <b>shift بس</b>.'], ['3', 'الـ Q<sub>0</sub> بـ 1: اجمع <bdi dir="ltr">0010 + 1011 = 1101</bdi> وبعدين shift.'], ['4', 'الـ Q<sub>0</sub> بـ 1: اجمع <bdi dir="ltr">0110 + 1011 = 1 0001</bdi> فالـ <b>C بقى 1</b>. وفي الـ shift <b>دخل A من الشمال</b>: الـ A بقت 1000.']] : [['1', 'Q<sub>0</sub> = 1: add, 0000 + 1011 = 1011. Shift: the 1 that left A entered Q.'], ['2', 'Q<sub>0</sub> = 0: <b>shift only</b>.'], ['3', 'Q<sub>0</sub> = 1: add, 0010 + 1011 = 1101. Shift.'], ['4', 'Q<sub>0</sub> = 1: add, 0110 + 1011 = 1 0001, so <b>C = 1</b>. In the shift it <b>enters A from the left</b>: A = 1000.']]} />
          <${Grow} />
          <${Talk} who="lens">${X('Cycle 4 is where marks are lost. The carry is a bit of the answer.', 'الدرجات بتضيع في الـ cycle الرابع. الـ carry ده جزء من الإجابة.')}</${Talk}>`),
        page(Q(mq('e-prod', /^What is the product of the slide example 1011/))),
        page(fig('ac-9-mult', 'Your numbers, step by step', 'أرقامك خطوة خطوة')),

        page(html`
          <${H1}>${t('Five habits of a clean table', 'خمس عادات لجدول من غير غلط')}</${H1}>
          <${UL} items=${A ? ['اكتب الرقمين <b>بنفس عدد الـ bits</b>، وزوّد أصفار على الشمال. الـ 4 bits لحد 15 والـ 5 bits لحد 31.', 'بص على Q<sub>0</sub> في <b>آخر سطر كتبته</b>، مش في الـ multiplier الأصلي.', 'سطر الـ <b>Add</b>: <b>C و A بس</b> بيتغيروا.', 'سطر الـ <b>Shift</b>: زحلق C و A و Q كأنهم رقم واحد.', 'في الآخر حوّل A و Q لـ decimal وقارن بالضرب العادي.'] : ['Write both numbers with the <b>same number of bits n</b>, zeros on the left. 4 bits reach 15, 5 bits reach 31.', 'Look at Q<sub>0</sub> of the <b>last row you wrote</b>, not at the original multiplier.', '<b>Add</b> row: <b>only C and A change</b>.', '<b>Shift</b> row: move C A Q as one long number.', 'At the end, turn A, Q into decimal and compare with the normal product.']} />
          <${Def}>${X('<b>How many rows?</b> 1 initial + n shifts + one Add for each 1 in the multiplier. For 1101: 1 + 4 + 3 = 8.', '<b>كام سطر؟</b> سطر البداية، و n سطور shift، وسطر Add لكل 1 في الـ multiplier. في 1101: <bdi dir="ltr">1 + 4 + 3 = 8</bdi>.')}</${Def}>
          <${Grow} />
          <${Hand}>${t('count the rows before you draw the table', 'احسب السطور قبل ما ترسم الجدول')}</${Hand}>`, t('Fill it without mistakes', 'املاه من غير غلط')),

        page(html`
          <${H1}>${t('What the finals asked', 'الفاينال سأل في إيه')}</${H1}>
          <${TB} head=${true} cols="1.1fr auto 1fr" rows=${A ? [['الامتحان', 'المسألة', 'المطلوب'], ['صيفي 2024/25', '<bdi dir="ltr">9 × 9</bdi>', 'الـ block diagram والـ flowchart والتنفيذ (10 درجات)'], ['ترم أول 2024/25', '<bdi dir="ltr">13 × 13</bdi>', 'الـ flowchart والـ block diagram والتنفيذ'], ['ترم تاني 2023/24', '<bdi dir="ltr">9 × 9</bdi>', 'الـ flowchart والتنفيذ'], ['ترم أول 2023/24', '<bdi dir="ltr">9 × 11</bdi>', 'بالـ hardware implementation (10 درجات)']] : [['Final', 'Numbers', 'Asked for'], ['Summer 2024/25', '9 × 9', 'block diagram, flowchart, execution (10 marks)'], ['First term 2024/25', '13 × 13', 'flowchart, block diagram, execution'], ['Second term 2023/24', '9 × 9', 'flowchart, execution'], ['First term 2023/24', '9 × 11', 'hardware implementation (10 marks)']]} />
          ${S('Only the numbers change. On the next pages you solve all of them.', 'الأرقام بس اللي بتتغير. في الصفحات الجاية هتحلهم كلهم.')}
          <${Grow} />
          <${Hand} red=${true}>${t('four finals, four times', 'أربع امتحانات، أربع مرات')}</${Hand}>`, t('Exam corner', 'ركن الامتحان')),

        page(html`
          <${H2}>${t('Final 1: 9 × 9', 'امتحان 1: مسألة 9 في 9')}</${H2}>
          ${S('Two 1s in the multiplier, so two adds. Fill the empty cells.', 'الـ multiplier فيه اتنين 1 يبقى مرتين Add. املا الفاضي.')}
          <${Fill} m=${9} q=${9} />`, t('Fill in: 9 × 9', 'املا: 9 في 9')),
        page(html`
          <${H2}>${t('Did you get 81?', 'طلع معاك 81؟')}</${H2}>
          ${U('0101 0001 = 64 + 16 + 1 = 81')}
          <${UL} items=${A ? ['الـ Add في الـ cycle <b>الأول والرابع</b> بس.', 'التاني والتالت <b>shift بس</b>.', 'في الرابع: <bdi dir="ltr">0001 + 1001 = 1010</bdi> من غير carry.'] : ['Adds only in cycles <b>1 and 4</b>.', 'Cycles 2 and 3 are <b>shift only</b>.', 'Cycle 4: 0001 + 1001 = 1010, no carry.']} />
          <${Box} kind="pencil">${S('Which multiplier gives a table with one Add row and four Shift rows: 0000, 1111, 0100 or 1010?', 'أنهي multiplier بيدي جدول فيه سطر Add واحد وأربع سطور Shift؟ <span class="ltr">0000 &nbsp; 1111 &nbsp; 0100 &nbsp; 1010</span>')}
            <${Reveal} id="oneadd">${S('<b>0100</b>: it has exactly one 1, so one add, in cycle 3.', 'الـ <b>0100</b>: فيه 1 واحد بس، يبقى Add واحدة في الـ cycle التالت.')}</${Reveal}></${Box}>`),

        page(html`
          <${H2}>${t('Final 2: 13 × 13', 'امتحان 2: مسألة 13 في 13')}</${H2}>
          ${S('Careful: C becomes 1 <b>twice</b> here.', 'ركّز: الـ C بيبقى 1 <b>مرتين</b> هنا.')}
          <${Fill} m=${13} q=${13} />`, t('Fill in: 13 × 13', 'املا: 13 في 13')),
        page(html`
          <${H2}>${t('The carry that came back', 'الـ carry اللي رجع')}</${H2}>
          ${S('<b>Cycle 3.</b> C = 1, A = 0000. After the shift A = 1000: the carry came back into A.', 'الـ <b>cycle التالت</b>: الـ C بـ 1 والـ A أصفار. بعد الـ shift الـ A بقت 1000 لأن الـ carry رجع دخلها.')}
          ${U('0011 + 1101 = 1 0000')}
          ${S('<b>Cycle 4.</b> C = 1, A = 0101. After the shift A = 1010, Q = 1001.', 'الـ <b>cycle الرابع</b>: الـ C بـ 1 والـ A بقت 0101. وبعد الـ shift الـ A بقت 1010 والـ Q بقت 1001.')}
          ${U('1000 + 1101 = 1 0101')}
          ${U('1010 1001 = 128 + 32 + 8 + 1 = 169')}
          <${Box} kind="watch">${S('Forget C and A comes out wrong. Write the C column even when it is 0.', 'لو نسيت الـ C هتطلع A غلط. اكتب عمود الـ C حتى لو بصفر.')}</${Box}>`),
        page(html`
          <${Interview} title=${t('An interview with C', 'حوار مع الـ C')} sub=${t('One bit wide, and proud of it', 'عرضه bit واحد وفخور بنفسه')} lines=${A ? [
            ['المذيع', 'إنت أصغر register في الرسمة. لازمتك إيه؟'], ['الـ C', 'جمع رقمين 4 bits ممكن يطلع 5. أنا اللي بشيل الخامس.'], ['المذيع', 'وبتشيله قد إيه؟'], ['الـ C', 'خطوة واحدة. في أول shift بديه لـ A وأرجع صفر.'], ['المذيع', 'ومين بيسأل عليك قبل الـ Add؟'], ['الـ C', 'ولا حد! الـ control logic بيقرا Q<sub>0</sub> بس.'], ['المذيع', 'آخر كلمة للطلبة؟'], ['الـ C', 'مسألة <bdi dir="ltr">13 × 13</bdi>. هتحتاجوني مرتين.']
          ] : [
            ['Host', 'You are the smallest register in the drawing. Why are you there?'], ['C', 'Two 4-bit numbers can add up to 5 bits. I hold the fifth.'], ['Host', 'For how long?'], ['C', 'One step. At the next shift I give it to A and go back to 0.'], ['Host', 'Does anybody ask you before an Add?'], ['C', 'Nobody! The control logic only reads Q<sub>0</sub>.'], ['Host', 'A last word to the students?'], ['C', '13 × 13. You will need me twice.']
          ]} />`),

        page(html`
          <${H2}>${t('Final 4: 9 × 11, harder', 'امتحان 4: 9 في 11 بس أصعب')}</${H2}>
          ${S('No help with the steps this time. Tap the last column: Add or Shift?', 'المرة دي من غير مساعدة. دوس على آخر عمود: Add ولا Shift؟')}
          <${Fill} m=${9} q=${11} hard=${true} />`, t('Fill in: 9 × 11', 'املا: 9 في 11')),
        page(html`
          <${H2}>${t('Which number goes where?', 'أنهي رقم يروح فين؟')}</${H2}>
          ${S('Adds in cycles 1, 2 and 4. The product:', 'الـ Add في الـ cycles رقم 1 و 2 و 4. والناتج:')}
          ${U('0110 0011 = 64 + 32 + 2 + 1 = 99')}
          <${Def}>${X('"Multiply 9 by 11": the <b>first number in M, the second in Q</b>, as slide 13 does with 11 by 13. Swapping gives the same product but <b>different rows</b>.', 'لما يقول 9 by 11: <b>الأول في M والتاني في Q</b>، زي ما سلايد 13 عمل في 11 و 13. لو عكستهم الناتج واحد بس <b>السطور بتختلف</b>.')}</${Def}>
          <${Box} kind="watch">${S('<b>Small numbers need zeros on the left.</b> For 14 × 5 write Q = 0101, not 101: n is 4 for both.', '<b>الرقم الصغير محتاج أصفار على الشمال.</b> في <bdi dir="ltr">14 × 5</bdi> اكتب الـ Q كده 0101 مش 101: الـ n واحد للاتنين.')}</${Box}>`),
        page(html`
          <${H2}>${t('Your turn: 14 × 5', 'دورك: 14 في 5')}</${H2}>
          ${S('One carry is hiding in this table.', 'فيه carry واحد مستخبي في الجدول ده.')}
          <${Fill} m=${14} q=${5} />
          <${Reveal} id="r145" label=${t('The carry?', 'فين الـ carry؟')}>${S('In cycle 3: 0011 + 1110 = 1 0001. The product is 0100 0110 = 70.', 'في الـ cycle التالت: <bdi dir="ltr">0011 + 1110 = 1 0001</bdi>. والناتج <bdi dir="ltr">0100 0110 = 70</bdi>.')}</${Reveal}>`),
        page(html`
          <${H2}>${t('Starts with zeros: 7 × 12', 'بتبدأ بأصفار: 7 في 12')}</${H2}>
          ${S('Q = 1100 ends in two 0s. What happens to A in the first two cycles?', 'الـ Q بـ 1100 وآخرها صفرين. إيه اللي هيحصل لـ A في أول اتنين cycles؟')}
          <${Fill} m=${7} q=${12} hard=${true} />
          <${Reveal} id="r712">${S('Nothing: they only shift and A stays 0000. The product is 0101 0100 = 84.', 'ولا حاجة: shift بس والـ A فضلت 0000. والناتج <bdi dir="ltr">0101 0100 = 84</bdi>.')}</${Reveal}>`),

        page(html`
          <${H1}>${t('Bigger than 15: 19 × 21', 'أكبر من 15: 19 في 21')}</${H1}>
          ${S('Now <b>n = 5</b>: 5-bit registers and <b>5 cycles</b>. M = 10011, Q = 10101.', 'دلوقتي <bdi dir="ltr"><b>n = 5</b></bdi>: كل register فيه 5 bits، و<b>5 cycles</b>.')}
          <${Tr} m=${19} q=${21} />
          ${U('01100 01111 = 399 &nbsp; (10 bits)', '256 + 128 + 8 + 4 + 2 + 1')}`, t('Five bits: 19 × 21', 'خمسة bits: 19 في 21')),

        page(html`
          <${H1}>${t('Writing the full answer', 'إزاي تكتب الإجابة كاملة')}</${H1}>
          <${Box} kind="exam">${Exam('Draw the block diagram, flowchart, and the execution for unsigned binary multiplication of 9 by 9. (10 marks)', '<span class="ltr">"Draw the block diagram, flowchart, and the execution for unsigned binary multiplication of 9 by 9. (10 Marks)"</span>')}</${Box}>
          <${Reveal} id="full" label=${t('Written it on paper? Check it', 'كتبتها على ورقة؟ راجعها')}><${UL} items=${A ? ['<b>الـ block diagram:</b> الـ M فوق الـ adder، وتحته C و A و Q في صف، والـ control logic. ومتنساش الأسهم: المجموع، الـ carry، رجوع A، الـ Q<sub>0</sub>، الـ Add، الـ Shift Right، ومن C لـ A لـ Q.', '<b>الـ flowchart:</b> قيم البداية الأربعة، سؤال Q<sub>0</sub>، الجمع، الـ shift والـ Count، سؤال الـ Count، الرجوع، النهاية.', '<b>التنفيذ:</b> الرقمين binary، والـ n، والجدول، والـ cycle جنب كل سطر.', '<b>الناتج:</b> الـ A والـ Q مع بعض، binary و decimal.'] : ['<b>Block diagram:</b> M over the adder; C, A, Q in a row; control logic. Arrows: sum, carry, A back, Q<sub>0</sub>, Add, Shift Right, C to A to Q.', '<b>Flowchart:</b> four start values, the Q<sub>0</sub> question, the add, the shift with Count, the Count question, the loop, END.', '<b>Execution:</b> both numbers in binary, n, the table, the cycle beside each row.', '<b>Product:</b> A and Q together, in binary and in decimal.']} /></${Reveal}>`, t('The full exam answer', 'إجابة الامتحان الكاملة')),

        page(html`
          <${H1}>${t('Real numbers', 'الأرقام اللي فيها كسور')}</${H1}>
          <${Def}>${X('<b>Real numbers</b> are <b>numbers with fractions</b>. They <b>could be done in pure binary</b>.', 'الـ <b>real numbers</b> هي <b>الأرقام اللي فيها كسور</b>. و<b>ممكن نكتبها binary عادي</b>.')}</${Def}>
          <${TB} ltr=${true} cols="repeat(7, 1fr)" rows=${[['8', '4', '2', '1', '0.5', '0.25', '0.125'], ['2<sup>3</sup>', '2<sup>2</sup>', '2<sup>1</sup>', '2<sup>0</sup>', '2<sup>-1</sup>', '2<sup>-2</sup>', '2<sup>-3</sup>']]} />
          ${U('1001.1010', '= 2<sup>3</sup> + 2<sup>0</sup> + 2<sup>-1</sup> + 2<sup>-3</sup>', '= 8 + 1 + 0.5 + 0.125 = <b>9.625</b>')}
          <${Box} kind="watch">${S('‡ Slide 12 prints 2<sup>4</sup> for the first term, a misprint: 16 would give 17.625. The result 9.625 is right.', '‡ سلايد 12 كاتبة <bdi dir="ltr">2<sup>4</sup></bdi> في أول حد ودي غلطة طباعة: الـ 16 كانت هتدي 17.625. والناتج 9.625 صح.')}</${Box}>`, t('Real numbers', 'الأرقام اللي فيها كسور')),
        page(html`<${H2}>${t('Read the point', 'اقرا النقطة')}</${H2}><${Game} id="pt" items=${GPT} cols=${2} />
          <${Grow} /><${Hand}>${t('after the point: half, quarter, eighth', 'بعد النقطة: نص، ربع، تمن')}</${Hand}>`),
        page(Q(mq('e-9625', /^1001\.1010 in pure binary equals/))),
        page(html`
          <${H1}>${t('Where is the binary point?', 'فين النقطة؟')}</${H1}>
          ${S('The hardware stores no point. So there are two ideas:', 'الهاردوير مش بيخزن نقطة. فعندنا فكرتين:')}
          <${Two} a=${[t('Fixed?', 'ثابتة؟'), t('<b>Very limited.</b> The point is always in the same place, so very large and very small numbers do not fit.', '<b>محدودة جدًا (very limited).</b> مكانها واحد دايمًا، فالأرقام الكبيرة قوي والصغيرة قوي مش بتسع.')]} b=${[t('Moving?', 'متحركة؟'), t('<b>How do you show where it is?</b> The number must also store the place of the point.', '<b>طب هنبين مكانها إزاي؟</b> لازم نخزن مكان النقطة مع الرقم.')]} />
          <${Grow} />
          <${Talk} who="dev">${X('And how do we store it?', 'وبنخزنه إزاي؟')}</${Talk}>
          <${Talk} who="cpu" flip=${true}>${X('The lecture stops at that question. Floating point formats are not in the slides.', 'المحاضرة بتقف عند السؤال ده. وصيغ الـ floating point مش في السلايدات.')}</${Talk}>`, t('Fixed or moving point', 'نقطة ثابتة ولا متحركة')),
        page(fig('ac-9-point', 'Move the point', 'حرّك النقطة')),

        page(html`
          <${Bullets} items=${A ? [
            'الـ ALU بيحسب، وكل حاجة تانية بتخدمه.', 'الـ sign-magnitude: الـ bit الشمال للإشارة. مشكلتين: الإشارة والقيمة في الحساب، وصفرين.', 'الطرح: الـ twos complement للـ subtrahend وبعدين جمع.', 'الـ overflow: نفس الإشارة داخلة وعكسها طالعة. نراقب الـ sign bit.', 'الـ SW بيختار جمع ولا طرح، والـ OF هو الـ overflow bit.', 'الـ M ثابت، والـ A بصفر، والـ Q فيه الـ multiplier، والـ C للـ carry.', 'لو Q<sub>0</sub> بـ 1 اجمع. وفي كل الأحوال shift والـ Count ينقص.', 'الناتج في A و Q وطوله <bdi dir="ltr">2n</bdi> bits.', 'النقطة الثابتة محدودة جدًا، والمتحركة لازم نبين مكانها.'
          ] : [
            'The ALU calculates. Everything else services it.', 'Sign-magnitude: left most bit is the sign. Two problems: sign and magnitude in arithmetic, two zeros.', 'Subtract: twos complement of the subtrahend, then add.', 'Overflow: same signs in, opposite sign out. Monitor the sign bit.', 'SW selects addition or subtraction. OF is the overflow bit.', 'M stays, A starts at 0, Q holds the multiplier, C the carry.', 'Q<sub>0</sub> = 1: add. Always: shift right, Count - 1.', 'The product is in A, Q and is 2n bits long.', 'A fixed point is very limited. A moving one must be shown.'
          ]} />`, t('Bullet points', 'الخلاصة')),
        page(html`
          <div className="hf-end">
            <${H1}>${t('Count = 0. END.', 'الـ Count وصل صفر. خلصنا.')}</${H1}>
            <${P}>${t('The product is in your head. Now test it.', 'الناتج بقى في دماغك. جرّب نفسك بقى.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [9], t: Date.now() } }}>${t('Take the Lecture 9 quiz', 'حل كويز المحاضرة 9')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 9, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 9, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
