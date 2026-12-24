// Head First chapter for Object Oriented Programming Lecture 9 (built on hf.js), English + Egyptian Arabic, same pages in both.
// The sequence diagram (parts, names, arrows, the ATM's 19 messages, from a story), the communication diagram, every final's "transform" question drawn and solved both ways, the class diagram with its signs and
// relationships, the ATM class diagram, code to diagram and back, and the book's extras. Every fact comes from the lecture's notes; the Java programs were compiled and run.
(function () {
  const H = window.HF; H.chapters.oop = H.chapters.oop || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';
  const TT = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;

  if (!document.getElementById('hf-css-oop9')) {
    const s = document.createElement('style'); s.id = 'hf-css-oop9';
    s.textContent = `
.hfb .hf-oop9-c .hf-code{ font-size:13px; line-height:1.36; padding:5px 7px; } .hfb .hf-oop9-c .hf-code > div{ min-height:1.36em; }
.hfb .hf-oop9-c small{ display:block; font:700 12.5px/1.3 var(--body); color:var(--graphite); margin-bottom:2px; } .hf-ar .hf-oop9-c small{ font-family:"IBM Plex Sans Arabic", var(--body); }
.hfb .hf-oop9-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-oop9-tb > span{ padding:4px 6px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; overflow-wrap:anywhere; }
.hfb .hf-oop9-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-oop9-tb > span.k{ font-weight:700; background:var(--hf-grey); }
.hf-ar .hf-oop9-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; } .hf-ar .hf-oop9-tb.en > span{ line-height:1.32; }
.hfb .hf-oop9-tb.yn > span:not(.h):not(.k){ text-align:center; font:800 15px/1.3 var(--mono); }
.hfb .hf-oop9-tb code, .hfb .hf-oop9-ol code{ font-family:var(--mono); font-size:12.5px; background:var(--hf-grey); padding:0 2px; border-radius:3px; }
.hfb .hf-oop9-code, .hfb .hf-oop9-tb, .hfb .hf-oop9-ol, .hfb .hf-mcq code, .hfb .hf-mcq pre{ font-variant-ligatures:none; }
.hfb .hf-oop9-snug .hf-mcq pre{ font-size:11.5px; line-height:1.28; padding:6px 10px; margin:4px 0; }
.hfb .hf-oop9-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-oop9-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); min-width:0; }
.hfb .hf-oop9-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--hf-k); }
.hfb .hf-oop9-two p{ margin:0; font-size:13.5px; line-height:1.34; color:var(--ink); } .hf-ar .hf-oop9-two p{ line-height:1.52; } .hfb .hf-oop9-two code{ font-family:var(--mono); font-size:12.5px; }
.hfb .hf-oop9-ol{ display:grid; gap:6px; margin:0; padding:0; list-style:none; }
.hfb .hf-oop9-ol li{ position:relative; padding-left:27px; font-size:14px; line-height:1.34; color:var(--ink); }
.hfb .hf-oop9-ol li > i{ position:absolute; left:0; top:0; width:20px; height:20px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/20px var(--body); text-align:center; font-style:normal; }
.hf-ar .hf-oop9-ol li{ padding-left:0; padding-right:27px; line-height:1.55; } .hf-ar .hf-oop9-ol li > i{ left:auto; right:0; top:1px; }
.hfb .hf-oop9-scr{ border:1.5px solid var(--hf-line); border-radius:6px; padding:5px 9px 6px; direction:ltr; text-align:left; background:var(--paper); }
.hfb .hf-oop9-scr small{ display:block; font:700 12px/1.3 var(--body); color:var(--graphite); } .hfb .hf-oop9-scr div{ font:600 13.5px/1.38 var(--mono); white-space:pre-wrap; color:var(--ink); overflow-wrap:anywhere; }
.hfb .hf-oop9-scr.err{ border-color:var(--hf-red); } .hfb .hf-oop9-scr.err small{ color:var(--hf-red); }
.hfb .hf-oop9-tf{ display:grid; gap:9px; direction:ltr; text-align:left; }
.hfb .hf-oop9-tf .r{ display:grid; grid-template-columns:minmax(0,1fr) auto; gap:4px 8px; align-items:center; border-bottom:1px dotted var(--faint); padding-bottom:7px; }
.hfb .hf-oop9-tf .r p{ margin:0; font:600 14px/1.32 var(--body); color:var(--ink); } .hfb .hf-oop9-tf .r small{ display:block; font:600 12px/1.3 var(--body); color:var(--graphite); }
.hfb .hf-oop9-tf .b{ display:flex; gap:5px; } .hfb .hf-oop9-tf button{ width:38px; height:34px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); font:800 14px/1 var(--body); cursor:pointer; }
.hfb .hf-oop9-tf button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); } .hfb .hf-oop9-tf button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-oop9-why{ margin:9px 0 0; min-height:76px; font-size:13.5px; line-height:1.38; color:var(--ink); background:var(--hf-grey); border-radius:6px; padding:7px 9px; } .hf-ar .hf-oop9-why{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-oop9-qk{ display:grid; gap:9px; direction:ltr; text-align:left; } .hfb .hf-oop9-qk small{ display:block; font:600 12px/1.3 var(--body); color:var(--graphite); } .hfb .hf-oop9-qk p{ margin:0 0 4px; font:600 14px/1.3 var(--body); color:var(--ink); }
.hfb .hf-oop9-qk .r > div{ display:grid; grid-template-columns:1fr 1fr; gap:4px; } .hfb .hf-oop9-qk button{ text-align:left; font:500 13px/1.22 var(--body); padding:4px 7px; min-height:31px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; min-width:0; overflow-wrap:anywhere; }
.hfb .hf-oop9-qk button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 12%, var(--paper)); } .hfb .hf-oop9-qk button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 10%, var(--paper)); }
.hfb .hf-oop9-q{ margin:0; direction:ltr; text-align:left; font:600 14px/1.36 var(--body); color:var(--ink); }
.hfb .hf-oop9-uml{ display:grid; justify-items:center; direction:ltr; } .hfb .hf-oop9-uml > div{ width:236px; border:1.8px solid var(--hf-line); background:var(--paper); }
.hfb .hf-oop9-uml p{ margin:0; padding:3px 8px; font:600 13px/1.36 var(--mono); color:var(--ink); text-align:left; white-space:pre; } .hfb .hf-oop9-uml p.n{ text-align:center; font:800 14px/1.4 var(--body); background:color-mix(in srgb, var(--hf-k) 14%, var(--paper)); } .hfb .hf-oop9-uml p + p{ border-top:1.4px solid var(--hf-line); }
.hfb .hf-oop9-uml svg{ display:block; width:24px; height:34px; color:var(--hf-line); }
.hfb .hf-oop9-spot{ display:grid; gap:0; direction:ltr; background:var(--hf-grey); border-left:3px solid var(--hf-k); padding:3px 0; } .hfb .hf-oop9-spot button{ display:block; width:100%; text-align:left; border:0; border-left:4px solid transparent; background:none; color:var(--ink); font:500 13px/1.2 var(--mono); font-variant-ligatures:none; white-space:pre; padding:1px 5px; min-height:18px; cursor:pointer; overflow:hidden; }
.hfb .hf-oop9-spot button.sel{ border-left-color:var(--hf-hand); background:color-mix(in srgb, var(--hf-hand) 16%, var(--paper)); } .hfb .hf-oop9-spot button.ok{ border-left-color:var(--ok); background:color-mix(in srgb, var(--ok) 18%, var(--paper)); font-weight:700; } .hfb .hf-oop9-spot button.no{ border-left-color:var(--faint); text-decoration:line-through; } .hfb .hf-oop9-spot button.miss{ border-left-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 14%, var(--paper)); font-weight:700; }
.hfb .hf-oop9-sq{ display:block; width:100%; height:auto; direction:ltr; } .hfb .hf-oop9-sq text{ font:600 14px/1 var(--body); fill:var(--ink); } .hfb .hf-oop9-sq .hf-oop9-st{ font-weight:600; paint-order:stroke; stroke:var(--paper); stroke-width:4px; stroke-linejoin:round; }
.hfb .hf-oop9-sb{ fill:var(--paper); stroke:var(--ink); stroke-width:1.6; } .hfb .hf-oop9-sl{ stroke:var(--hf-line); stroke-width:1.4; stroke-dasharray:5 4; } .hfb .hf-oop9-sa{ fill:var(--paper); stroke:var(--hf-line); stroke-width:1.4; } .hfb .hf-oop9-sx{ fill:none; stroke:var(--ink); stroke-width:2.2; stroke-linecap:round; }
.hfb .hf-oop9-sm, .hfb .hf-oop9-sk{ stroke:var(--ink); stroke-width:1.6; } .hfb .hf-oop9-sd{ stroke-dasharray:5 4; } .hfb .hf-oop9-sp{ fill:var(--ink); }
.hfb .hf-oop9-rows{ direction:ltr; text-align:left; border:1.4px solid var(--hf-line); border-radius:6px; background:var(--paper); overflow:hidden; } .hfb .hf-oop9-rows > div{ display:grid; grid-template-columns:20px minmax(0,1.15fr) minmax(0,1fr); gap:6px; padding:3px 7px; font:600 13px/1.25 var(--body); color:var(--ink); border-top:1px solid var(--faint); } .hfb .hf-oop9-rows > div:first-child{ border-top:0; }
.hfb .hf-oop9-rows.two > div{ grid-template-columns:minmax(0,1fr) auto; } .hfb .hf-oop9-rows b{ color:var(--hf-hand); } .hfb .hf-oop9-rows i{ font:700 12.4px/1.25 var(--mono); font-style:normal; overflow-wrap:anywhere; }
.hfb .hf-oop9-rel{ display:block; width:100%; height:auto; direction:ltr; } .hfb .hf-oop9-rel text{ font:700 15px/1 var(--body); fill:var(--ink); }
`;
    document.head.appendChild(s);
  }

  // what the program prints (run with java) or what javac answers (err)
  const Scr = ({ out, note, err }) => html`<div className=${'hf-oop9-scr hf-in' + (err ? ' err' : '')}><small>${note}</small>${out.map((x, i) => html`<div key=${i}>${x}</div>`)}</div>`;
  // several of the doctors' True / False questions together: tap T or F, one place for the reason
  function TrueFalse({ id, qs }) {
    const ar = useAr(), [pick, setPick] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null), L = last == null ? null : qs[last], p = pick[last];
    return html`<div><div className="hf-oop9-tf hf-in">${qs.map(([q], j) => html`<div key=${j} className="r"><p><small>${q.src}</small>${TT(q.q)}</p><span className="b">${['T', 'F'].map((x, k) => html`<button key=${x} aria-label=${k ? 'False' : 'True'} aria-pressed=${String(pick[j] === k)} className=${pick[j] == null ? '' : k === q.a ? 'ok' : k === pick[j] ? 'no' : ''} onClick=${() => { if (pick[j] == null) setPick(Object.assign({}, pick, { [j]: k })); setLast(j); }}>${x}</button>`)}</span></div>`)}</div>
      <p className="hf-oop9-why" dir=${ar ? 'rtl' : 'ltr'}>${!L ? (ar ? 'اختار T أو F، والسبب هيظهر هنا.' : 'Tap T or F. The reason appears here.') : TT(ar && L[1] && L[1][p] ? L[1][p] : L[0].o[p][1])}</p></div>`;
  }
  // several short multiple choice questions of the doctors on one page: options in two columns, one place for the reason
  function Quick({ id, qs }) {
    const ar = useAr(), [pick, setPick] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null), L = last == null ? null : qs[last], p = pick[last];
    return html`<div><div className="hf-oop9-qk hf-in">${qs.map(([q], j) => html`<div key=${j} className="r"><small>${q.src}</small><p>${TT(q.q)}</p><div>${q.o.map((o, k) => html`<button key=${k} aria-pressed=${String(pick[j] === k)} className=${pick[j] == null ? '' : k === q.a ? 'ok' : k === pick[j] ? 'no' : ''} onClick=${() => { if (pick[j] == null) setPick(Object.assign({}, pick, { [j]: k })); setLast(j); }}>${TT(String.fromCharCode(65 + k) + '. ' + o[0])}</button>`)}</div></div>`)}</div>
      <p className="hf-oop9-why" dir=${ar ? 'rtl' : 'ltr'}>${!L ? (ar ? 'اختار إجابة، والسبب هيظهر هنا.' : 'Tap an answer. The reason appears here.') : TT(ar && L[1] && L[1][p] ? L[1][p] : L[0].o[p][1])}</p></div>`;
  }
  // tap the wrong lines of an exam code, then check
  function Spot({ id, lines, bad }) {
    const ar = useAr(), [sel, setSel] = H.K.useSlot(id, []), [chk, setChk] = H.K.useSlot(id + ':c', false), hit = bad.filter(j => sel.includes(j)).length;
    return html`<div className="hf-in"><div className="hf-oop9-spot">${lines.map((l, j) => html`<button key=${j} aria-pressed=${String(sel.includes(j))} className=${chk ? (bad.includes(j) ? (sel.includes(j) ? 'ok' : 'miss') : sel.includes(j) ? 'no' : '') : sel.includes(j) ? 'sel' : ''} onClick=${() => { if (chk) { setChk(false); } setSel(sel.includes(j) ? sel.filter(x => x !== j) : sel.concat(j)); }}>${l || ' '}</button>`)}</div>
      <div className="hf-row" style=${{ marginTop: '7px' }}><button className="hf-btn solid" disabled=${!sel.length} onClick=${() => setChk(true)}>${ar ? 'صحّح' : 'Check'}</button><button className="hf-btn" onClick=${() => { setSel(bad.slice()); setChk(true); }}>${ar ? 'ورّيني' : 'Show me'}</button>${chk && html`<span className="hf-score">${hit} / ${bad.length}</span>`}</div></div>`;
  }
  // class diagram: each class = [name, [attributes], [methods]]; the triangle is at the child, as the lecture draws it
  const Uml = ({ cls, inh }) => html`<div className="hf-oop9-uml hf-in">${cls.map(([n, a, m], i) => html`<${React.Fragment} key=${i}>${i > 0 && (inh ? html`<svg viewBox="0 0 24 34" aria-hidden="true"><path d="M12 0V16" stroke="currentColor" strokeWidth="1.8" /><path d="M12 16L3 33H21Z" fill="var(--paper)" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /></svg>` : html`<i style=${{ height: '12px' }}></i>`)}<div><p className="n">${n}</p><p>${a.join('\n') || ' '}</p><p>${m.join('\n')}</p></div></${React.Fragment}>`)}</div>`;

  // sequence and communication diagrams drawn from one list of messages: d = { o: [box names, | = new line], m: [[name, from, to, dashed]] }
  const SQ = {
    f24: { o: ['Library|Counter', 'Controller', 'Book|Register', 'Book DB'], m: [['member( )', 0, 1], ['register( )', 1, 2], ['findBook( )', 2, 3], ['reserve( )', 3, 2], ['produce( )', 3, 1], ['update( )', 1, 3], ['display( )', 1, 0]] },
    f23: { o: ['Manager', 'Employee', 'Order'], m: [['getStatus( )', 0, 1], ['status( )', 1, 0], ['create( )', 1, 2], ['orderId( )', 2, 1], ['closeShop( )', 0, 1], ['close( )', 1, 2]] },
    f22b: { o: ['customer', 'login|screen', 'security|manage-|ment', 'users'], m: [['Login( )', 0, 1], ['Verify( )', 1, 2], ['validate( )', 2, 3], ['validated( )', 3, 2], ['validated( )', 2, 1], ['Results( )', 1, 0]] },
    f22a: { o: ['Event|Request|Window', 'Event|Request', 'Calendar', 'Email|Alert'], m: [['renderForm( )', 0, 1], ['checkDate( )', 1, 2], ['available( )', 2, 1], ['addEvent( )', 1, 2], ['sendMail( )', 2, 3]] },
    f21: { o: ['Customer', 'Waiter', 'Chef'], m: [['order( )', 0, 1], ['order( )', 1, 2], ['serveDrinks( )', 1, 0], ['pickUp( )', 2, 1], ['serveFood( )', 1, 0], ['pay( )', 0, 1]] },
    e8: { o: ['Library|Customer', 'Client', 'DataBase', 'Printer'], m: [['search( )', 0, 1], ['search( )', 1, 2], ['book_list( )', 2, 1], ['check_availability( )', 1, 2], ['available_books( )', 2, 1], ['result_list( )', 1, 0], ['print_result_list( )', 0, 3]] },
    gate: { o: ['Driver', 'Gate', 'Parking|System'], m: [['pressButton( )', 0, 1], ['findPlace( )', 1, 2], ['placeNumber( )', 2, 1], ['printTicket( )', 1, 0]] }
  };
  const sqTip = (x, y, u, v) => { const g = Math.atan2(y - v, x - u), q = z => `${(x - 9 * Math.cos(g + z)).toFixed(1)},${(y - 9 * Math.sin(g + z)).toFixed(1)}`; return `${x},${y} ${q(.42)} ${q(-.42)}`; };
  // k = messages drawn so far, from = first message shown (a long diagram shows a window of rows), num = numbers before the names
  function Seq({ d, k = 99, from = 0, rows, num, hot = -1, pre = '::' }) {
    const n = d.o.length, bw = n > 3 ? 76 : 96, X = i => 2 + bw / 2 + i * (316 - bw) / (n - 1), hh = Math.max(...d.o.map(s => s.split('|').length)) * 15 + 9, R = rows || d.m.length, Y = i => hh + 24 + (i - from) * 25, H = hh + 12 + R * 25 + 16, last = Math.min(k, d.m.length), end = last === d.m.length && from + R >= d.m.length;
    const use = i => { const v = d.m.map((m, j) => m[1] === i || m[2] === i ? j : -1).filter(j => j >= 0 && j < last); return v.length ? [Math.max(hh + 4, Y(v[0]) - 7), Math.min(H - 14, Y(v[v.length - 1]) + 7)] : null; };
    return html`<svg className="hf-oop9-sq" viewBox=${`0 0 320 ${H}`} role="img" aria-label=${'Sequence diagram: ' + d.o.map(s => s.replace(/\|/g, ' ')).join(', ')}>
      ${d.o.map((s, i) => { const u = use(i), L = s.split('|'); return html`<g key=${i}><rect x=${X(i) - bw / 2} y="2" width=${bw} height=${hh - 2} className="hf-oop9-sb" />${L.map((q, j) => html`<text key=${j} x=${X(i)} y=${hh / 2 + 6 + (j - (L.length - 1) / 2) * 15} textAnchor="middle">${(j ? '' : pre) + q}</text>`)}
        <line x1=${X(i)} y1=${hh} x2=${X(i)} y2=${H - 8} className="hf-oop9-sl" />${u && u[1] > u[0] && html`<rect x=${X(i) - 4} y=${u[0]} width="8" height=${u[1] - u[0]} className="hf-oop9-sa" />`}${end && html`<path d=${`M${X(i) - 6} ${H - 14}l12 12m0 -12l-12 12`} className="hf-oop9-sx" />`}</g>`; })}
      ${d.m.map((m, j) => { if (j < from || j >= from + R || j >= last) return null; const s = m[2] > m[1] ? 1 : -1, a = X(m[1]) + 4 * s, b = X(m[2]) - 4 * s, y = Y(j), t = (num ? j + 1 + ': ' : '') + m[0], w = t.length * 3.7 + 2, c = Math.max(w, Math.min(320 - w, (a + b) / 2)), h = hot === j ? ' hf-oop9-sh' : '';
        return html`<g key=${j}><line x1=${a} y1=${y} x2=${b} y2=${y} className=${'hf-oop9-sm' + h + (m[3] ? ' hf-oop9-sd' : '')} /><polygon points=${sqTip(b, y, a, y)} className=${'hf-oop9-sp' + h} /><text x=${c} y=${y - 5} textAnchor="middle" className=${'hf-oop9-st' + h}>${t}</text></g>`; })}</svg>`;
  }
  // the same messages as a communication diagram: boxes at the corners TL, TR, BR, BL, one link for each pair that talks
  function Com({ d, k = 99, hot = -1 }) {
    const P = [[48, 24], [272, 24], [272, 196], [48, 196]], last = Math.min(k, d.m.length), pair = {}; d.m.forEach((m, j) => { if (j < last) { const p = [m[1], m[2]].sort().join(''); (pair[p] = pair[p] || []).push(j); } });
    const AR = { '01': ['→', '←'], 12: ['↓', '↑'], 23: ['←', '→'], '03': ['↓', '↑'], 13: ['↙', '↗'] };
    const at = { '01': (i, n) => [160, i < 2 ? (n > 1 ? [13, 29][i] : 29) : 52 + (i - 2) * 17, 'middle'], 12: (i, n) => [265, 110 + (i - (n - 1) / 2) * 18 + (pair['13'] ? 26 : 0), 'end'], 23: (i, n) => [160, n > 1 && i ? 214 : 188, 'middle'], '03': i => [56, 162 + i * 18, 'start'], 13: i => [150 - i * 20, 90 + i * 18, 'end'] };
    const nm = s => s.split('|');
    return html`<svg className="hf-oop9-sq" viewBox="0 0 320 226" role="img" aria-label="Communication diagram">
      ${Object.keys(pair).map(p => { const [a, b] = [P[+p[0]], P[+p[1]]]; return html`<line key=${p} x1=${a[0]} y1=${a[1] + (p === '01' ? 12 : 0)} x2=${b[0]} y2=${b[1] + (p === '01' ? 12 : 0)} className=${'hf-oop9-sk' + (pair[p].includes(hot) ? ' hf-oop9-sh' : '')} />`; })}
      ${d.o.map((s, i) => html`<g key=${i}><rect x=${P[i][0] - 46} y=${P[i][1] - 22} width="92" height="50" className="hf-oop9-sb" />${nm(s).map((q, j, L) => html`<text key=${j} x=${P[i][0]} y=${P[i][1] + 8 + (j - (L.length - 1) / 2) * 15} textAnchor="middle">${(j ? '' : '::') + q}</text>`)}</g>`)}
      ${Object.entries(pair).map(([p, v]) => v.map((j, i) => { const m = d.m[j], g = at[p](i, v.length), f = m[1] < m[2] ? 0 : 1; return html`<text key=${j} x=${g[0]} y=${g[1]} textAnchor=${g[2]} className=${'hf-oop9-st' + (hot === j ? ' hf-oop9-sh' : '')}>${j + 1}: ${m[0]} ${AR[p][f]}</text>`; }))}</svg>`;
  }
  const links = (d, k = 99) => { const r = []; d.m.slice(0, k).forEach((m, j) => { const a = Math.min(m[1], m[2]), b = Math.max(m[1], m[2]), f = r.find(x => x[0] === a && x[1] === b); if (f) f[2].push(j + 1); else r.push([a, b, [j + 1]]); }); return r; };
  SQ.adm = { o: ['newStudent|User|Interface', 'Student', 'dorm', 'program'], m: [['initialize( )', 0, 1], ['return studentNumber', 1, 0, 1], ['selectDorm( )', 0, 2], ['return dormRoom', 2, 0, 1], ['selectProgram( )', 0, 3], ['return programAdvisor', 3, 0, 1], ['studentComplete( )', 0, 1]] };
  SQ.ct = { o: [': Client', ': Transaction', 'p : ODBC|Proxy'], m: [['1: «create»', 0, 1, 1], ['2: operation(a, d, o)', 0, 1], ['2.1: setValues(p1 = d, p2 = 3.4)', 1, 2], ['2.2: setValues(p1 = a, p2 = CO)', 1, 2], ['2.3: committed', 1, 0, 1], ['3: «destroy»', 0, 1]] };
  SQ.wait = { o: ['Customer', 'Waiter', 'Chef'], m: [['order( )', 0, 1], ['cook( )', 1, 2]] };
  const lk = (d, i) => d.o[i].replace('manage-|ment', 'management').replace(/\|/g, ' ');
  // step 2 of the method: each arrow as number, sender, receiver, name
  const Rows = ({ d }) => html`<div className="hf-oop9-rows hf-in">${d.m.map((m, i) => html`<div key=${i} style=${d.m.some(x => x[0].length > 17) ? { gridTemplateColumns: '18px minmax(0,1fr) 152px' } : null}><b>${i + 1}</b><span>${lk(d, m[1])} → ${lk(d, m[2])}</span><i>${m[0]}</i></div>`)}</div>`;
  const Links = ({ d }) => html`<div className="hf-oop9-rows two hf-in">${links(d).map(x => html`<div key=${x[0] + '' + x[1]}><span>${lk(d, x[0])} ─ ${lk(d, x[1])}</span><i>${x[2].join(', ')}</i></div>`)}</div>`;

  // the programs of this book (each one compiled with javac and run; the outputs and messages on the pages are the real ones)
  const C = {
    wait: ['class Waiter', '{ void order( )', '  { Chef chef = new Chef( );', '    chef.cook( ); }', '}', 'class Chef', '{ void cook( ) { } }', 'class Customer', '{ public static void main(String[] a)', '  { Waiter w = new Waiter( );', '    w.order( ); }', '}'],
    shapes: ['class Shapes', '{ float width, height, radius;', '  double area;', '  String name;', '  double getRectArea(float w, float h)', '  { return w * h; }', '}'],
    shape3: ['class Shapes', '{ float width, height, radius;', '  double area;', '  String name;', '  protected double getRectArea(', '      float width, float height)', '  { return width * height; }', '}', 'class Shape3D extends Shapes', '{ private double volume; }'],
    human: ['class Human', '{ String name;', '  public double age;', '  public Human( )', '  { name = "Tom"; age = 20; }', '}', 'public class Student extends Human', '{ public String Level;', '  void Student( )', '  { name = "Emily"; Level = "one"; }', '  public static void main(String a[])', '  { Student s1 = new Student( );', '    // prints s1.name, s1.Level, s1.age', '  }', '}'],
    acc: ['class Account', '{ public int number;', '  public double balance;', '  public void deposit(double amount)', '  { balance = balance + amount; }', '  public void withdraw(double amount)', '  { balance = balance - amount; }', '  void createTransaction( ) { }', '}'],
    cur: ['class CurrentAccount extends Account', '{ public int accountNo;', '  @Override', '  public void withdraw(double amount)', '  { super.withdraw(amount); }', '}', 'class SavingAccount extends Account', '{ public int accountNo; }'],
    com: ['class Engine { }', 'class Car', '{ private Engine e = new Engine( ); }', '', 'class ATM { }', 'class Bank', '{ ATM[] atms; }']
  };

  H.chapters.oop[9] = {
    title: 'UML 2: objects that talk', kicker: 'Chapter 9', run: 'sequence, communication, class',
    ar: { title: 'الـ UML 2: لما الـ objects تتكلم', kicker: 'الفصل 9', run: 'الـ sequence والـ communication والـ class' },
    pages(K, kit) {
      const { H1, H2, H3, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 9), arQ = ((window.AR && window.AR.oop && window.AR.oop.lectures && window.AR.oop.lectures[9]) || {}).quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' questions (with src) and our practice questions (without); text = a shorter wording when the code is already on the page before
      const find = (re, src, nth = 0) => lec.quiz.map((x, i) => i).filter(i => re.test(strip(lec.quiz[i].q)) && !!lec.quiz[i].src === src)[nth];
      const ask = (id, re, src, text, nth) => { const i = find(re, src, nth), q = lec.quiz[i]; return html`<div className="hf-oop9-snug"><${MCQ} id=${id} q=${text ? Object.assign({}, q, { q: text }) : q} why=${arQ[i]} /></div>`; };
      const mq = (id, re, text, nth) => ask(id, re, true, text, nth), pq = (id, re) => ask(id, re, false), PQ = t('Practice questions', 'أسئلة تدريب');
      const tf = (id, res) => html`<${TrueFalse} id=${id} qs=${res.map(re => { const i = find(re, true); return [lec.quiz[i], arQ[i]]; })} />`;
      const qk = (id, res) => html`<${Quick} id=${id} qs=${res.map(r => { const [re, nth] = [].concat(r), i = find(re, true, nth); return [lec.quiz[i], arQ[i]]; })} />`;
      // part menu: names of the notes sections
      const SEC = A ? ["الـ sequence diagram: التعريف والرموز", "الأسماء وأنواع الأسهم وشكل الرسالة (الكتاب)", "مثال 1: الـ sequence diagram بتاع الـ ATM", "إزاي ترسم sequence diagram من قصة", "الـ communication diagram: التعريف والأجزاء", "مثال 2: رسمة السلايد ومثال قبول الطالب من الكتاب", "تحويل sequence لـ communication خطوة خطوة (Essay 8)", "تحويل communication لـ sequence خطوة خطوة (Essay 17)", "الـ class diagram: التعريف والمربع والعلامات", "العلاقات: الوراثة والـ association والـ aggregation والـ composition", "مثال 3: الـ class diagram بتاع الـ ATM", "من كود Java لـ class diagram", "من الـ class diagram لكود Java", "إضافات الكتاب: أنواع الـ classes ورسمة الـ courses"]
        : ["Sequence diagram: definition and symbols", "Names, arrows and message formats (book)", "Example 1: the ATM sequence diagram", "How to build a sequence diagram from a story", "Communication diagram: definition and parts", "Example 2: Client and Transaction (slide), student admission (book)", "Sequence to communication, step by step (Essay 8)", "Communication to sequence, step by step (Essay 17)", "Class diagram: definition, the box and the signs", "Relationships: inheritance, association, aggregation, composition", "Example 3: the ATM class diagram", "From Java code to a class diagram", "From a class diagram (or a sequence diagram) to Java code", "Book extras: types of classes, courses diagram, enhanced diagrams"];
      let secWas = -1;
      const page = (el, sec) => { const go = typeof sec === 'number' && sec !== secWas && (sec > 0 || secWas < 0); if (go) secWas = sec; return { el, sec: typeof sec === 'number' ? (go ? SEC[sec] : undefined) : sec }; };
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const S2 = ({ en, ar }) => S(en, ar), Q2 = ({ s }) => Q(s);
      const Q = s => html`<p className="hf-oop9-q">${T(s)}</p>`;
      const OL = ({ items, from = 1 }) => html`<ol className="hf-oop9-ol hf-in">${items.map((x, i) => html`<li key=${i}><i>${i + from}</i>${T(x)}</li>`)}</ol>`;
      const TB = ({ cols, rows, yn, en }) => html`<div className=${'hf-oop9-tb hf-in' + (yn ? ' yn' : '') + (en ? ' en' : '')} style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Code = ({ lines, f }) => html`<div className="hf-oop9-c">${f && html`<small>${f}</small>`}<${K.Code} lines=${lines} /></div>`;
      const Two = ({ a, b }) => html`<div className="hf-oop9-two hf-in">${[a, b].map((x, i) => html`<div key=${i}><b className="t">${T(x[0])}</b><p>${T(x[1])}</p></div>`)}</div>`;
      const out = t('Output', 'الناتج'), jc = t('javac answers', 'رد الـ compiler'), F1 = t('First file', 'الملف الأول'), F2 = t('Second file', 'الملف التاني');
      const ERC = [t('Error', 'الغلط'), t('Reason', 'السبب'), t('Correction', 'التصحيح')];
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('You order food in a restaurant. Who speaks first? To whom? Do you ever speak to the chef?', 'إنت في مطعم وبتطلب أكل. مين بيتكلم الأول؟ ومع مين؟ وهل إنت بتكلم الشيف أصلًا؟')}</${Box}>
          <${P} small=${true}>${X('Keep your answer: it is a real question of the 2021/22 final. In Lecture 8 you drew <b>what</b> a system does. Now you draw its <b>objects talking</b>.', 'افتكر إجابتك، دي سؤال حقيقي في فاينال 2021/22. في المحاضرة 8 رسمت الـ system <b>بيعمل إيه</b>. دلوقتي هترسم الـ <b>objects وهي بتتكلم</b>.')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('Paper and pencil again. The 7-mark question here is won only by <b>drawing</b>.', 'الورقة والقلم تاني. سؤال الـ 7 درجات هنا مش بييجي غير <b>بالرسم</b>.')}</span></div>
            <div className="row"><span className="mk">‡</span><span>${X('True, but not in the lecture, or the slide has a mistake.', 'معلومة صح بس مش في المحاضرة، أو السلايد فيه غلطة.')}</span></div>
          </div>`, 0),

        page(html`
          <div className="hf-open"><div className="hf-chap"><span className="n">9</span><span className="t">${t('sequence, communication, class', 'باقي رسومات الـ UML')}</span></div></div>
          <${H1}>${t('Objects that talk', 'لما الـ objects تتكلم')}</${H1}>
          <${Talk} who="cust">${t('I press one button on the ATM and money comes out.', 'أنا بدوس زرار على الـ ATM والفلوس بتطلع.')}</${Talk}>
          <${Talk} who="proc" flip=${true}>${t('One button? Behind it four objects sent 19 messages.', 'زرار واحد؟ وراه أربع objects بعتوا لبعض 19 message.')}</${Talk}>
          <${Box} kind="exam" title=${t('The question that always comes', 'السؤال اللي دايمًا بييجي')}>${S('"Transform this sequence diagram into a communication diagram" came in <b>4 of the 5 finals</b>, and the fifth asked the opposite.', 'سؤال "حوّل الـ sequence diagram لـ communication diagram" جه في <b>4 من 5 فاينالات</b>، والخامس طلب العكس.')}</${Box}>`, 0),

        page(html`
          <${H2}>${t('Sequence diagram: two lines to memorize', 'الـ sequence diagram: سطرين للحفظ')}</${H2}>
          <${Def}>${X('(1) It can illustrate a <b>succession of interactions between classes or object instances over time</b>.<br>(2) It is often used to <b>illustrate the processing described in use case scenarios</b>.', 'بيوضح <b>التفاعلات ورا بعض بين الـ classes أو الـ objects مع الوقت</b>.<br>وبيتستخدم كتير عشان <b>يوضح الشغل المكتوب في الـ use case scenarios</b>.<span class="ltr">(1) illustrate a succession of interactions between classes or object instances over time<br>(2) illustrate the processing described in use case scenarios</span>')}</${Def}>
          <${UL} items=${A ? ['الوقت ماشي <b>لتحت</b>: أول message فوق وآخر واحدة تحت.', 'الـ objects <b>جنب بعض</b>، واللي بيبدأ على <b>الشمال</b>.'] : ['<b>Time goes down</b>: the first message is at the top, the last one at the bottom.', 'Objects are <b>side by side</b>; the one that starts is on the <b>left</b>.']} />
          <${Hand}>${t('read it like a chat, top to bottom', 'اقراها زي الشات، من فوق لتحت')}</${Hand}>`, 0),

        page(html`<${Fig} name="oo-seqparts" head=${t('The parts: tap one', 'الأجزاء: اضغط على جزء')} />`, 0),

        page(html`
          <${H3}>${t('Six things you draw', 'ست حاجات بترسمهم')}</${H3}>
          <${TB} cols="98px 1fr 1fr" rows=${A ? [['الجزء', 'بيترسم إزاي', 'معناه'], ['Object', 'مربع فوق', 'مين مشارك'], ['Lifeline', 'خط متقطع بالطول', 'من ساعة ما اتعمل لحد ما انتهى'], ['Activation bar', 'مستطيل رفيع على الخط', 'مشغول بيعمل حاجة'], ['Message', 'سهم بالعرض واسم وقوسين', 'من الـ sender للـ receiver'], ['Return', 'سهم راجع، ساعات متقطع', 'الرد'], ['X', 'في آخر الـ lifeline', 'الـ object انتهى']] : [['Part', 'How to draw it', 'Meaning'], ['Object', 'box at the top', 'who takes part'], ['Lifeline', 'dashed vertical line', 'from creation until destruction'], ['Activation bar', 'thin rectangle on it', 'busy (focus of control)'], ['Message', 'arrow, name and ( )', 'sender to receiver'], ['Return', 'arrow back, may be dashed', 'the answer'], ['X', 'bottom of the lifeline', 'the object is destroyed']]} />
          <${Hand}>${t('box, line, bar, arrow, answer, X', 'مربع، خط، bar، سهم، رد، X')}</${Hand}>`, 0),

        page(html`
          <${H3}>${t('An arrow is a method. Whose?', 'السهم هو method. بتاعة مين؟')}</${H3}>
          <${Seq} d=${SQ.wait} />
          ${S('<b>Messages belong to the receiving class.</b> The arrow order( ) points to Waiter, so order( ) is a <b>method of class Waiter</b>. cook( ) is a method of class Chef.', '<b>الـ message ملك الـ class اللي بيستقبلها.</b> السهم order رايح للـ Waiter، يبقى <code>order( )</code> هي <b>method في class Waiter</b>. والـ <code>cook( )</code> في class Chef.')}
          <${Box} kind="exam">${mq('x-sq', /^Sequence diagrams define/)}</${Box}>`, 0),

        page(html`
          <${H2}>${t('Read the names in the boxes', 'اقرا الأسامي اللي في المربعات')}</${H2}>
          <${TB} cols="150px 1fr" rows=${A ? [['المكتوب', 'معناه'], ['<code>objectName:</code>', 'object (الاسم قبل النقطتين)'], ['<code>:class</code>', 'class (الاسم بعد النقطتين)'], ['<code>objectName:class</code>', 'object جوه class، والمثال هو الـ <code>A : ATM</code>']].map((r, i) => i ? [r[0], 'يعني ' + r[1]] : r) : [['Written', 'Meaning'], ['<code>objectName:</code>', 'an object'], ['<code>:class</code>', 'a class'], ['<code>objectName:class</code>', 'an object in a class, such as A : ATM']]} />
          <${Box} kind="watch">${S('The exam papers and the book\'s figures print <b>two colons</b>: ::Customer. Copy the name <b>exactly as it is printed</b>.', 'ورق الامتحان ورسومات الكتاب بتكتب <b>نقطتين مرتين</b>: <code>::Customer</code>. انقل الاسم <b>زي ما هو مطبوع</b>.')}</${Box}>
          <${H3}>${t('Forms of a message', 'أشكال كتابة الـ message')}</${H3}>
          <${Code} lines=${['messageName()', 'messageName(parameter1, parameter2 ...)', 'messageName(parameterType:', '   parameterName(defaultValue))'].map(x => x.replace('parameter1, parameter2 ...', 'param1, param2 ...'))} />
          ${S('Or a stereotype such as <b>«Create»</b>: a new object is created as a result of the message.', 'أو stereotype زي <b>«Create»</b>: يعني فيه object جديد اتعمل نتيجة الـ message.')}`, 1),

        page(html`
          <${H3}>${t('Three kinds of arrows', 'تلات أنواع أسهم')}</${H3}>
          <${TB} cols="108px 1fr 1fr" rows=${A ? [['النوع', 'الشكل', 'المعنى'], ['Synchronous', 'راس سهم <b>مليانة</b>', 'الـ sender <b>بيستنى</b> الرد. الأكتر استخدامًا'], ['Asynchronous', '<b>نص</b> راس أو راس مفتوحة', '<b>مش مستني</b> رد، زي menu بتشغّل برنامج'], ['Return', 'سهم راجع، ساعات متقطع', 'الرد نفسه']] : [['Kind', 'Arrow', 'Meaning'], ['Synchronous', '<b>solid</b> head', 'the sender <b>waits</b> for a response; the most common'], ['Asynchronous', '<b>half</b> (or open) head', 'sent <b>without expecting a return</b>: a menu runs a program'], ['Return', 'back, sometimes dashed', 'the answer']]} />
          <${Talk} who="cust">${t('A phone call: I wait for your answer.', 'مكالمة تليفون: بستنى ردك.')}</${Talk}>
          <${Talk} who="dev" flip=${true}>${t('A text message: I send it and go on.', 'رسالة: ببعتها وبكمّل شغلي.')}</${Talk}>
          <${Hand}>${t('(Our analogy, not the slides\'.)', '(تشبيه من عندنا)')}</${Hand}>`, 1),

        page(html`
          <${H3}>${t('Where do the messages come from?', 'الـ messages دي جاية منين؟')}</${H3}>
          <${UL} items=${A ? ['الـ sequence diagram <b>بيطلع من تحليل الـ use cases</b>.', 'كل scenario ممكن يطلع منه sequence diagram، بس مش دايمًا للـ scenarios الصغيرة.', 'في الـ design بنظبطه عشان نطلّع منه <b>الـ methods والعلاقات بين الـ classes</b>.'] : ['Sequence diagrams are <b>derived from use case analysis</b>.', 'Each use case scenario may create one sequence diagram, but not always for minor scenarios.', 'In design they are refined to derive <b>the methods and the relationships between the classes</b>.']} />
          <${Box} kind="brain">${S('Lecture 8 wrote the steps of one case in words. Which column of that form becomes the arrows here?', 'في المحاضرة 8 كتبنا خطوات case واحدة بالكلام. أنهي عمود في الفورم دي بقى الأسهم هنا؟')}
            <${Reveal} id="r-col">${S('<b>Steps Performed</b>: each step is someone asking someone else to do something.', 'عمود <b>Steps Performed</b>: كل خطوة فيها حد بيطلب حاجة من حد.')}</${Reveal}></${Box}>`, 1),

        page(html`<${Fig} name="oo-atmseq" head=${t('The ATM: play the 19 messages', 'الـ ATM: شغّل الـ 19 message')} />`, 2),

        page(html`
          <${H3}>${t('The 19 messages, 1 to 10', 'الـ 19 message، من 1 لـ 10')}</${H3}>
          <${TB} en=${1} cols="34px 1fr 1fr" rows=${[['', 'Message', 'From → To'], ['1', 'Insert ATM Card()', 'customer → ATM'], ['2', 'Request Pin()', 'ATM → customer'], ['3', 'Pin Entered()', 'customer → ATM'], ['4', 'verify pin()', 'ATM → Account'], ['5', 'Pin OK()', 'Account → ATM'], ['6', 'Request Option()', 'ATM → customer'], ['7', 'Option Entered()', 'customer → ATM'], ['8', 'Request Amount()', 'ATM → customer'], ['9', 'Amount Entered()', 'customer → ATM'], ['10', 'Process Transaction()', 'ATM → Account']]} />
          ${S('The boxes: <b>C : customer, A : ATM, Accnt : Account, CKA : Checking Account</b>. The last one is drawn <b>lower</b>, beside message 8: it takes part only later.', 'المربعات:<span class="ltr">C : customer, A : ATM, Accnt : Account, CKA : Checking Account</span>آخر واحد مرسوم <b>أوطى</b>، جنب message 8، لأنه بيشارك متأخر.')}`, 2),

        page(html`
          <${H3}>${t('And 11 to 19', 'ومن 11 لـ 19')}</${H3}>
          <${TB} en=${1} cols="34px 1fr 1fr" rows=${[['', 'Message', 'From → To'], ['11', 'withdraw checking account()', 'Account → Checking Account'], ['12', 'withdraw successful()', 'Checking Account → Account'], ['13', 'Transaction Successful()', 'Account → ATM'], ['14', 'Dispense Cash()', 'ATM → customer'], ['15', 'Request take cash()', 'ATM → customer'], ['16', 'take cash()', 'customer → ATM'], ['17', 'Request Continuation()', 'ATM → customer'], ['18', 'Terminate()', 'customer → ATM'], ['19', 'Print Receipt()', 'ATM → customer']]} />
          ${S('The slide has typing slips (Reqauest, Amoutn, Accont); the names here are corrected ‡.', 'السلايد فيه غلطات كتابة (Reqauest و Amoutn و Accont)، والأسامي هنا متصلحة ‡.')}`, 2),

        page(html`
          <${H2}>${t('From a story to the arrows', 'من القصة للأسهم')}</${H2}>
          <${Q2} s="A driver presses the button of a parking gate. The gate asks the parking system to find a place. The system answers with the place number. The gate prints a ticket for the driver." />
          <${Box} kind="pencil" title=${t('Our story. Fill it before you look', 'قصة من عندنا. املاها قبل ما تبص')}>${S('How many objects? Then write each sentence as <b>sender, message, receiver</b>.', 'كام object؟ وبعدها اكتب كل جملة كده: <b>sender و message و receiver</b>.')}
            <${Reveal} id="r-gate"><${Rows} d=${SQ.gate} /></${Reveal}></${Box}>`, 3),

        page(html`
          <${Seq} d=${SQ.gate} />
          <${OL} items=${A ? ['الـ <b>objects</b>: اللي بيبدأ على الشمال، واللي بيكلموا بعض جنب بعض.', 'كل جملة = <b>sender و message و receiver</b>.', '<b>ارسم</b> المربعات والـ lifelines والأسهم من فوق لتحت، وbar مكان الشغل، و X في الآخر.'.replace('وbar', 'و bar')] : ['<b>Objects</b>: the starter at the left, neighbours who talk side by side.', 'Each sentence = <b>sender, message, receiver</b>.', '<b>Draw</b> boxes, dashed lifelines, arrows from top to bottom, a bar where an object works, an X at each end.']} />
          <${Box} kind="watch" title=${t('Check', 'راجع')}>${S('Every arrow touches exactly two lifelines, has a name with ( ), and is <b>lower</b> than the one before it.', 'كل سهم بين اتنين lifelines بس، وعليه اسم وقوسين، و<b>أوطى</b> من اللي قبله.')}</${Box}>`, 3),

        page(html`
          <${H2}>${t('Communication diagram: same talk, new view', 'الـ communication diagram: نفس الكلام بشكل تاني')}</${H2}>
          <${Def}>${X('A <b>simplified version of sequence diagram</b>. It is an <b>extension of sequence diagram</b> that shows the <b>objects along with the messages that travel from one to another</b>, in addition to the <b>associations among objects</b>.', 'نسخة <b>مبسطة من الـ sequence diagram</b> وامتداد ليه: بيوضح <b>الـ objects والـ messages اللي بتتنقل بينهم</b>، ومعاهم <b>الـ associations</b> بين الـ objects.<span class="ltr">simplified version of sequence diagram</span>')}</${Def}>
          <${OL} items=${A ? ['الـ <b>objects</b> (participants).', 'الـ <b>links</b>: خط بين أي اتنين بيتكلموا.', 'الـ <b>messages</b> اللي بتعدّي على الـ links.'] : ['<b>Objects</b>, also called participants.', 'The communication <b>links</b>.', 'The <b>messages</b> that can be passed along those links.']} />
          <${Hand}>${t('objects, links, messages', 'بالترتيب: objects و links و messages')}</${Hand}>`, 4),

        page(html`<${Box} kind="exam">${mq('x-simp', /simplified version of sequence diagram/)}</${Box}>
          ${S('It is also called a <b>collaboration diagram</b>. Some UML software converts one to the other with the click of a button.', 'اسمه كمان <b>collaboration diagram</b>. وفيه برامج UML بتحوّل ده لده بضغطة زرار.')}`, 4),

        page(html`
          <${TB} cols="84px 1fr 1fr" rows=${A ? [['', 'Sequence', 'Communication'], ['الـ objects', 'صف واحد فوق', 'في أي مكان، كل واحد مرة'], ['الترتيب', 'المكان: من فوق لتحت', '<b>أرقام</b> على الـ messages'], ['الـ lifelines والـ bars والـ X', 'موجودين', 'مفيش'], ['الربط', 'أسهم بس', 'خط واحد لكل اتنين بيتكلموا'], ['التركيز', '<b>time ordering</b>', '<b>organization of objects</b>']] : [['', 'Sequence', 'Communication'], ['Objects', 'in a row at the top', 'anywhere, each once'], ['Order', 'position: top to bottom', '<b>numbers</b> on the messages'], ['Lifelines, bars, X', 'yes', 'no'], ['Link', 'no line, only arrows', 'one line for each pair that talks'], ['Emphasis', '<b>time ordering</b> of messages', '<b>organization</b> of objects']]} />
          <${Box} kind="watch">${S('A communication diagram <b>without numbers is incomplete</b>: there is no top and bottom, so the number is the only sign of time.', 'الـ communication diagram <b>من غير أرقام ناقص</b>: مفيش فوق وتحت، فالرقم هو الحاجة الوحيدة اللي بتوضح الوقت.')}</${Box}>`, 4),

        page(html`
          <${H2}>${t('The slide\'s example: Client and Transaction', 'مثال السلايد: Client و Transaction')}</${H2}>
          <${Seq} d=${SQ.ct} pre="" />
          ${S('The Transaction box is <b>lower</b> on the slide, because message 1 creates it. Its lifeline ends with X after «destroy».', 'في السلايد مربع الـ Transaction <b>أوطى</b>، لأن message 1 هي اللي بتعمله. والـ lifeline بتاعه بينتهي بـ X بعد «destroy».')}
          ${S('A number such as <b>2.1</b> means "inside message 2" ‡.', 'رقم زي <b>2.1</b> معناه إنها جوه message 2 ‡.')}`, 5),

        page(html`
          <${H3}>${t('The same, as communication', 'نفس الكلام كـ communication')}</${H3}>
          <${Code} lines=${['[ : Client ]', '   | down: 1 «create»', '   |       2 operation(a, d, o)', '   |       3 «destroy»', '   | up:   2.3 committed', '[ : Transaction ]', '   | right: 2.1 setValues(...)', '   |        2.2 setValues(...)', '[ p : ODBCProxy ]']} />
          ${S('Only <b>two links</b>. Client and ODBCProxy have no line: they never talk directly. On the slide the ODBCProxy box is at the right.', 'عندنا <b>2 links</b> بس. الـ Client والـ ODBCProxy مفيش بينهم خط لأنهم مش بيكلموا بعض مباشرة. وفي السلايد الـ ODBCProxy على اليمين.')}
          <${Box} kind="watch" title=${t('The red labels of the slide', 'الكلام الأحمر في السلايد')}>${S('Object = the boxes. Time = an arrow going down. Focus of Control (Activation) = the bars. Link = the line. Messages.', 'الـ Object هو المربعات، والـ Time سهم نازل لتحت، والـ Focus of Control (Activation) هو الـ bars، والـ Link هو الخط، ومعاهم الـ Messages.')}</${Box}>`, 5),

        page(html`
          <${H3}>${t('The book: admitting a student', 'مثال الكتاب: قبول طالب')}</${H3}>
          <${Seq} d=${SQ.adm} />
          ${S('The returns are <b>dashed</b>. In the book the lifelines of dorm and program end <b>earlier</b> than the other two.', 'الـ returns <b>متقطعة</b>. وفي الكتاب الـ lifelines بتاعة dorm و program بتخلص <b>بدري</b> عن الاتنين التانيين.')}`, 5),

        page(html`
          <${H3}>${t('Its communication diagram', 'الـ communication بتاعه')}</${H3}>
          <${TB} cols="1fr 1.5fr" rows=${[[t('Link from the interface to', 'من الـ interface لـ'), 'Messages'], ['student', '1:initialize( )<br>4:studentComplete( )'], ['dorm', '2:selectDorm( )'], ['program', '3:selectProgram( )']]} />
          ${S('The user interface is <b>in the middle</b>, with links to the other three. This figure leaves out the returns, so it has 4 numbers and not 7.', 'الـ user interface <b>في النص</b>، ومنه links للتلاتة التانيين. الرسمة دي سايبة الـ returns، عشان كده فيها 4 أرقام مش 7.')}
          <${Box} kind="watch">${S('The book says return values <b>may</b> be included and numbered. In the exam number <b>every</b> arrow that is drawn.', 'الكتاب بيقول إن الـ returns <b>ممكن</b> تتكتب وتترقم. في الامتحان رقّم <b>كل</b> سهم مرسوم.')}</${Box}>`, 5),

        page(html`
          <${H2}>${t('The 7-mark method', 'طريقة الـ 7 درجات')}</${H2}>
          <${OL} items=${A ? ['<b>رقّم الأسهم</b> من فوق لتحت على ورقة الأسئلة، والـ returns معاهم. لو سهمين باينين جنب بعض، بص <b>بدايتهم</b> فين.', 'اكتب كل سهم: <b>الرقم والـ sender والـ receiver والاسم</b>.', 'طلّع <b>كل اتنين بيتكلموا</b>. كل زوج = <b>link واحد</b>.', '<b>ارسم كل object مرة واحدة</b>، وصّل الأزواج، واكتب الـ messages بأرقامها وأسهمها.'] : ['<b>Number the arrows</b> from top to bottom on the question paper, returns too. If two look level, compare where they <b>start</b>.', 'Write each arrow as <b>number, sender, receiver, name</b>.', 'List the <b>pairs that talk</b>. Each pair = <b>one link</b>.', '<b>Draw each object once</b>, join the pairs, and write the numbered messages with their arrows.']} />
          <${Box} kind="watch" title=${t('Check', 'راجع')}>${S('The number of messages before = after. Every number appears once. <b>No</b> lifelines, bars or X.', 'عدد الـ messages قبل = بعد. كل رقم موجود مرة واحدة. و<b>مفيش</b> lifelines ولا bars ولا X.')}</${Box}>
          <${Hand}>${t('number, write, pair, draw', 'رقّم، اكتب، زوّج، ارسم')}</${Hand}>`, 6),

        page(html`
          <${H3}>${t('Sheet, Essay 8: the library search', 'الشيت، Essay 8: البحث في المكتبة')}</${H3}>
          <${Seq} d=${SQ.e8} />
          <${Box} kind="pencil">${S('Number the arrows. How many links will you draw?', 'رقّم الأسهم. هترسم كام link؟')}
            <${Reveal} id="r-e8">${S('7 messages, <b>3 links</b>. DataBase and Printer do not talk, and Client and Printer do not talk.', '7 messages و <b>3 links</b>. الـ DataBase مش بيكلم الـ Printer، ولا الـ Client بيكلمه.'.replace('7 messages', 'عندك 7 messages'))}</${Reveal}></${Box}>`, 6),

        page(html`
          <${Rows} d=${SQ.e8} />
          <${Links} d=${SQ.e8} />
          <${Hand}>${t('steps 2 and 3, on paper', 'خطوة 2 و 3 على الورق')}</${Hand}>`, 6),

        page(html`
          <${Com} d=${SQ.e8} />
          ${S('The four boxes are at the corners, as in the sheet.', 'الأربع مربعات في الأركان زي الشيت.')}
          <${Box} kind="watch" title=${t('Link or arrows?', 'خط ولا أسهم؟')}>${S('The slide draws one line for each pair with small arrows beside it. The sheet draws a separate long arrow for each message. <b>Both are right</b>: the numbers and the directions are what matter.', 'السلايد بيرسم خط واحد لكل زوج وجنبه أسهم صغيرة. والشيت بيرسم سهم طويل لكل message. <b>الاتنين صح</b>: المهم الأرقام والاتجاهات.')}</${Box}>`, 6),

        page(html`<${Fig} name="oo-turn" head=${t('All the finals, message by message', 'كل الفاينالات، message ورا message'.replace('، message', '، سهم').replace('ورا message', 'ورا سهم'))} />`, 6),

        page(html`
          <${Box} kind="exam" title=${t('Final 2024/25 · 7 marks', 'فاينال 2024/25 · 7 درجات')}>
          <${Q2} s="Transform the following sequence diagram into the equivalent communication diagram." /></${Box}>
          <${Seq} d=${SQ.f24} />
          <${Box} kind="pencil">${S('Draw it now. One of its links is <b>diagonal</b>. Which one?', 'ارسمه دلوقتي. فيه link فيهم <b>بالورب</b>. أنهي واحد؟')}</${Box}>`, 6),

        page(html`
          <${Com} d=${SQ.f24} />
          <${Links} d=${SQ.f24} />
          ${S('update( ) and display( ) are almost level on the paper. The update( ) arrow <b>leaves the Controller a little higher</b>, so it is 6 and display( ) is 7.', 'الـ update والـ display شبه جنب بعض في الورقة. بس سهم الـ <code>update( )</code> <b>طالع من الـ Controller أعلى شوية</b>، يبقى هو 6 والـ <code>display( )</code> هي 7.')}`, 6),

        page(html`
          <${Box} kind="exam" title=${t('Final 2023/24 · 7 marks', 'فاينال 2023/24 · 7 درجات')}>
          <${Q2} s="Transform the following sequence diagram into the equivalent communication diagram. Also, state the benefits of the activity diagram in UML?" /></${Box}>
          <${Seq} d=${SQ.f23} />
          <${Hand}>${t('two questions in one. Do not forget the second', 'سؤالين في واحد. متنساش التاني')}</${Hand}>`, 6),

        page(html`
          <${Com} d=${SQ.f23} />
          ${S('Manager and Order are not linked: they send nothing to each other.', 'الـ Manager والـ Order مفيش بينهم link: مش بيبعتوا حاجة لبعض.')}
          <${UL} items=${['Define <b>locations of possible errors</b> and how to handle them.', 'Define <b>participants</b> of the system and responsibilities of each.', 'Define the <b>functions for each of the participants</b> to be implemented in code.'].map(x => A ? 'الفايدة:<span class="ltr">' + x + '</span>' : x)} />`, 6),

        page(html`
          <${Box} kind="exam" title=${t('Final 2022/23, first term · 4 marks', 'فاينال 2022/23 ترم أول · 4 درجات')}>
          <${Q2} s="Transform the following sequence diagram into the equivalent communication diagram." /></${Box}>
          <${Seq} d=${SQ.f22b} />
          <${Box} kind="brain">${S('validated( ) appears twice. Is it one message or two?', 'الـ validated مكتوبة مرتين. دي message واحدة ولا اتنين؟')}</${Box}>`, 6),

        page(html`
          <${Com} d=${SQ.f22b} />
          ${S('<b>Two</b>: 4 goes from users to security management, and 5 from security management to login screen. The numbers tell them apart. Each pair of neighbours has one link with two messages, one in each direction.', '<b>اتنين</b>: رقم 4 من users لـ security management، ورقم 5 من security management لـ login screen. الأرقام هي اللي بتفرّق. وكل اتنين جيران بينهم link واحد وعليه 2 messages، واحدة في كل اتجاه.')}
          <${Hand}>${t('same name, different number', 'نفس الاسم ورقم مختلف')}</${Hand}>`, 6),

        page(html`
          <${Box} kind="exam" title=${t('Final 2021/22: the restaurant', 'فاينال 2021/22: المطعم')}>
          <${Q2} s="Transform the following sequence diagram into its corresponding communication diagram." /></${Box}>
          <${Seq} d=${SQ.f21} />
          <${Talk} who="cust">${t('So I never talk to the chef. How do I show that?', 'يعني أنا مش بكلم الشيف خالص. أوضحها إزاي؟')}</${Talk}>`, 6),

        page(html`
          <${Com} d=${SQ.f21} />
          ${S('<b>No line</b> between Customer and Chef: that is how you show it. The order( ) to the Chef is drawn higher than serveDrinks( ), so it is message 2.', '<b>مفيش خط</b> بين الـ Customer والـ Chef: هو ده التوضيح. والـ <code>order( )</code> اللي رايحة للـ Chef مرسومة أعلى من serveDrinks، يبقى رقمها 2.')}`, 6),

        page(html`
          <${H2}>${t('The opposite: communication to sequence', 'العكس: من communication لـ sequence')}</${H2}>
          <${Box} kind="exam" title=${t('Final 2022/23, second term · 3 marks', 'فاينال 2022/23 ترم تاني · 3 درجات')}>
          <${Q2} s="Transform the following communication diagram into its corresponding sequence diagram." /></${Box}>
          <${Com} d=${SQ.f22a} />
          <${Hand}>${t('sheet, Essay 17: the same diagram', 'الشيت، Essay 17: نفس الرسمة')}</${Hand}>`, 7),

        page(html`
          <${OL} items=${A ? ['مين بيبعت <b>message 1</b>؟ ده أول مربع على الشمال. والباقي بترتيب <b>أول ظهور</b>.', 'ارسم lifeline متقطع تحت كل مربع.', 'ارسم الـ messages <b>بالأرقام</b>، كل واحدة <b>تحت</b> اللي قبلها.', 'حط الـ bars والـ X. الأرقام ممكن تتشال، لأن المكان بقى بيوضح الوقت.'] : ['Who sends <b>message 1</b>? He is the leftmost box. The others follow by <b>first appearance</b>.', 'Draw a dashed lifeline under each box.', 'Draw the messages <b>by number</b>, each one <b>below</b> the one before.', 'Add the bars and the X. The numbers may go: the position shows the time.']} />
          <${Seq} d=${SQ.f22a} />`, 7),

        page(html`
          <${Box} kind="watch" title=${t('Common mistakes', 'أخطاء مشهورة')}>${S('Reversing an arrow: available( ) goes <b>back</b> to Event Request. Following the order of the picture instead of the <b>numbers</b>. Forgetting the X or the lifelines.', 'تعكس سهم: الـ <code>available( )</code> <b>راجعة</b> للـ Event Request. تمشي بترتيب الرسمة مش <b>بالأرقام</b>. تنسى الـ X أو الـ lifelines.')}</${Box}>
          <${H3}>${t('The bars in the sheet\'s solution', 'الـ bars في حل الشيت')}</${H3}>
          <${UL} items=${A ? ['الـ Window والـ Event Request: من فوق خالص.', 'الـ Calendar: قبل checkDate بشوية.', 'الـ Email Alert: قبل sendMail على طول.'] : ['Window and Event Request: from the top.', 'Calendar: a little before checkDate( ).', 'Email Alert: only just before sendMail( ).']} />
          <${Hand}>${t('a bar starts when the work starts', 'الـ bar بيبدأ لما الشغل يبدأ')}</${Hand}>`, 7),

        page(html`
          <${H2}>${t('Class diagram: the photo, not the film', 'الـ class diagram: صورة مش فيلم')}</${H2}>
          <${Def}>${X('Class diagrams show the <b>static features</b> of the system and <b>do not represent any particular processing</b>. They also show the <b>nature of the relationships between classes</b>.', 'بيوضح الـ <b>static features</b> بتاعة الـ system، و<b>مش بيمثل أي processing معين</b>. وبيوضح كمان <b>نوع العلاقات بين الـ classes</b>.')}</${Def}>
          <${Uml} cls=${[['Class Name', ['Attributes'], ['Methods']]]} />
          ${S('Three parts: the name (centered), the attributes, the methods.', 'المربع 3 أجزاء: الاسم في النص، وبعده الـ attributes، وبعدها الـ methods.')}
          <${Hand}>${t('"step by step"? then it is not a class diagram', 'لو قال step by step يبقى مش class diagram')}</${Hand}>`, 8),

        page(html`
          <${H3}>${t('The signs: who may touch it', 'العلامات: مين يقدر يوصل')}</${H3}>
          <${TB} cols="1fr 56px 1.4fr" rows=${[['Modifier', t('Sign', 'العلامة'), t('Example', 'مثال')], ['public', '<b>+</b>', '<code>+ salary : double</code>'], ['private', '<b>-</b>', '<code>- volume : double</code>'], ['protected', '<b>#</b>', '<code># void printData( )</code>'], ['default', t('none', 'مفيش'), '<code>name : String</code>']]} />
          <${Box} kind="exam">${mq('x-sign', /^In class diagrams, access modifiers can be symbolized/)}</${Box}>`, 8),

        page(html`<${Box} kind="exam">${tf('tf-sign', [/^Access modifiers can be represented in class diagrams/])}</${Box}>
          <${Hand}>${t('there is no ^ sign', 'مفيش علامة اسمها ^')}</${Hand}>`, 8),

        page(html`
          <${H3}>${t('Writing one line of the box', 'إزاي تكتب سطر في المربع')}</${H3}>
          <${TB} cols="84px 1fr" rows=${[['', ''], [t('Attribute', 'الـ attribute'), t('sign, name, colon, type', 'العلامة والاسم ونقطتين والنوع') + '<br><code>+ age : double</code>'], [t('Method', 'الـ method'), t('sign, return type, name, parameter types', 'العلامة والـ return type والاسم وأنواع الـ parameters') + '<br><code># void printData( )</code><br><code>double getRectArea(float, float)</code><br><code>+ static void main(String [ ])</code>'], [t('Book adds', 'الكتاب بيزوّد'), t('initial value, allowed values', 'قيمة ابتدائية وقيم مسموحة') + '<br><code>creditsCompleted: Decimal=0.0</code><br><code>studentType:char{F,P,N}</code>']].slice(1)} />
          <${UL} items=${A ? ['الـ UML القياسي بيكتب الـ return type في الآخر:<span class="ltr"># printData( ) : void ‡</span>امشي على الشيت.', 'لو الـ class نفسه public، الشيت كتب <code>+ Person</code> في Essay 16 ومكتبهاش في Essay 9. الاتنين موجودين في حلول الدكاترة.'] : ['Standard UML writes the return type at the end, <code># printData( ) : void</code> ‡. Follow the sheet.', 'A public class: the sheet writes <code>+ Person</code> in Essay 16 and no sign in Essay 9. Both are in the doctors\' own solutions.']} />`, 8),

        page(html`
          <${Box} kind="watch" title=${t('Good design (book)', 'التصميم الكويس (الكتاب)')}>${S('Attributes are usually <b>private</b> and methods often <b>public</b>. Reaching the data only through methods is <b>encapsulation</b> (information hiding). If the diagram is very complex you may show the class name only.', 'الـ attributes غالبًا <b>private</b> والـ methods غالبًا <b>public</b>. والوصول للبيانات عن طريق الـ methods بس هو الـ <b>encapsulation</b> (information hiding). ولو الرسمة معقدة قوي ممكن تكتب اسم الـ class بس.')}</${Box}>
          <${Box} kind="exam" title=${PQ}>${pq('p-bal', /^Which Java line matches/)}</${Box}>`, 8),

        page(html`
          <${H2}>${t('Inheritance: where does the triangle go?', 'الـ inheritance: المثلث فين؟')}</${H2}>
          <svg className="hf-in hf-oop9-rel" viewBox="0 0 320 112" role="img" aria-label="The lecture draws the triangle on top of the child"><path d="M80 60V20H240V42" fill="none" stroke="var(--ink)" strokeWidth="1.7" /><path d="M240 40L228 60H252Z" fill="var(--paper)" stroke="var(--ink)" strokeWidth="1.7" />${[[80, 'Parent Class'], [240, 'Child Class']].map(([x, s]) => html`<g key=${x}><rect x=${x - 62} y="60" width="124" height="46" fill="var(--paper)" stroke="var(--ink)" strokeWidth="1.7" /><text x=${x} y="88" textAnchor="middle">${s}</text></g>`)}</svg>
          ${S('<b>As the lecture draws it</b>: a line leaves the top of the Parent and ends in a triangle <b>on top of the Child</b>. The sheet\'s solution is the same.', '<b>زي ما المحاضرة راسماها</b>: خط طالع من فوق الـ Parent وبينتهي بمثلث <b>فوق الـ Child</b>. وحل الشيت كده برضه.')}
          <${Box} kind="watch">${S('Standard UML ‡ puts the hollow triangle at the <b>parent</b>, and the ATM class diagram on the next slide does too. In the exam use the lecture\'s symbol and <b>write Parent and Child</b> beside the boxes.', 'الـ UML القياسي ‡ بيحط المثلث عند <b>الأب</b>، ورسمة الـ ATM في السلايد اللي بعده كده. في الامتحان استخدم رمز المحاضرة و<b>اكتب Parent و Child</b> جنب المربعات.')}</${Box}>`, 9),

        page(html`<${Fig} name="oo-relations" head=${t('Four relationships: delete the whole', 'أربع علاقات: امسح الـ whole')} />`, 9),

        page(html`
          <${Two} a=${A ? ['Aggregation ◇', 'معيّن <b>فاضي</b> عند الـ whole. الجزء <b>بيعيش</b> من غيره: الـ department يتشال والـ course يفضل.'] : ['Aggregation ◇', '<b>Empty</b> diamond at the whole. "Has a", weaker: the department may be removed and the course may still exist.']} b=${A ? ['Composition ◆', 'معيّن <b>مليان</b> عند الـ whole. لو اتمسح <b>كل أجزائه تتمسح</b>: الـ course والـ assignments والـ exams.'] : ['Composition ◆', '<b>Filled</b> diamond at the whole. Stronger: delete the whole and <b>all parts are deleted</b>: a course with its assignments and exams.']} />
          <${H3}>${t('Multiplicity: how many?', 'الـ multiplicity: كام؟')}</${H3}>
          <${TB} cols="70px 1fr" rows=${A ? [['العلامة', 'معناها'], ['0', 'مفيش'], ['1', 'واحد بالظبط'], ['*', 'كتير'], ['0..1', 'من صفر لواحد'], ['1..*', 'من واحد لكتير'], ['5..*', 'على الأقل خمسة'], ['1..10', 'من واحد لعشرة'], ['2, 3, 4', 'واحدة من القيم دي']] : [['Notation', 'Meaning'], ['0', 'none'], ['1', 'one and only one'], ['*', 'many'], ['0..1', 'from zero to one'], ['1..*', 'from one to many'], ['5..*', 'at least five'], ['1..10', 'from 1 to 10'], ['2, 3, 4', 'one of these values']]} />`, 9),

        page(html`
          <${H3}>${t('Read one end at a time', 'اقرا طرف طرف')}</${H3}>
          <${Q2} s="Course 1 -------- 1..* Textbook" />
          ${S('One course has <b>one or more</b> textbooks, and each textbook belongs to <b>one</b> course. The plain line is an <b>association</b>, the simplest relationship; it usually has a descriptive name.', 'الـ course الواحد ليه <b>كتاب أو أكتر</b>، وكل كتاب تبع course <b>واحد</b>. الخط العادي ده <b>association</b>، أبسط علاقة، وغالبًا عليه اسم بيوصفه.')}
          <${H3}>${t('Three more in the book', 'تلاتة كمان في الكتاب')}</${H3}>
          <${UL} items=${A ? ['الـ <b>collection</b>: كيان وأعضاؤه، زي مكتبة وكتبها. association ضعيفة.', 'الـ <b>association class</b>: بتفك علاقة many-to-many. الـ Section بين Student و Course بخط منقط.', 'الـ <b>reflexive association</b>: class متوصل بنفسه، زي موظف بيشرف على موظف.'] : ['<b>Collection</b>: a whole and its members, a library with books; a weak association.', '<b>Association class</b>: breaks up a many-to-many relationship: Section between Student and Course, joined by a dotted line.', '<b>Reflexive association</b>: a class joined to itself: an employee supervises another employee.']} />`, 9),

        page(html`<${Fig} name="oo-atmclass" head=${t('The ATM class diagram: tap a class', 'الـ class diagram بتاع الـ ATM: اضغط على class')} />`, 10),

        page(html`
          <${H3}>${t('All seven classes', 'السبع classes كلهم')}</${H3}>
          <${TB} en=${1} cols="94px 1fr 1.05fr" rows=${[['Class', 'Attributes', 'Methods'], ['Bank', '+code, +address', '+manages(), +maintains()'], ['ATM', '+location, +managedby', '+identifies(), +transactions()'], ['Customer', '+name, +address, +dob, +card number, +pin', '+verifyPassword()'], ['Account', '+number, +balance', '+deposit(), +withdraw(), create&shy;Transaction()'], ['ATM Trans&shy;actions', '+transaction id, +date, +type, +amount, +post balance', '+modifies()'], ['Current Account', '+account no., +balance', '+withdraw()'], ['Saving Account', '+account no., +balance', t('none', 'مفيش')]]} />`, 10),

        page(html`
          <${H3}>${t('Its lines, one by one', 'خطوطه واحد واحد')}</${H3}>
          <${TB} cols="1.35fr 1fr" rows=${[[t('Line', 'الخط'), t('Kind', 'النوع')], ['Account △ Current, Saving', t('inheritance, triangle at the parent', 'الـ inheritance، والمثلث عند الأب')], ['Bank ◇ ATM, Bank ◇ Account', 'aggregation'], ['Customer 1 ── 1,2 Account', t('association "Has"', 'الـ association اسمها Has')], ['Customer ──▶ ATM', t('no name; he uses it', 'من غير اسم، بيستخدمه')], ['Account ── ATM Transactions', '"Account Transaction"'], ['Current 1 ── 1 Saving', '"Savings-Checking"']]} />
          <${Box} kind="watch" title=${t('A slip in the slide ‡', 'غلطة في السلايد ‡')}>${S('On the Account Transaction line both labels, * and 1, are printed at the Account end. The sensible reading: <b>1 at Account, * at ATM Transactions</b>.', 'على خط Account Transaction العلامتين * و 1 مكتوبين عند الـ Account. القراءة المنطقية: <b>الـ 1 عند الـ Account والـ * عند الـ ATM Transactions</b>.')}</${Box}>`, 10),

        page(html`<${Box} kind="exam" title=${PQ}>${pq('p-dia', /the empty diamonds at Bank mean/)}</${Box}>
          ${S('All attributes are public here to keep it simple. In a good design balance and pin are private ‡.', 'كل الـ attributes هنا public للتبسيط. في التصميم الكويس الـ balance والـ pin يبقوا private ‡.')}
          <${Hand}>${t('the diamond sits at the whole', 'المعيّن قاعد عند الـ whole')}</${Hand}>`, 10),

        page(html`
          <${H2}>${t('From Java code to the diagram', 'من كود Java للرسمة')}</${H2}>
          <${OL} items=${A ? ['<b>صلّح الكود الأول.</b>', 'مربع لكل class.', 'كل attribute: العلامة والاسم والنوع.', 'كل method: العلامة والـ return type والاسم وأنواع الـ parameters.', 'لو فيه <code>extends</code> حط رمز الوراثة. مفيش؟ يبقى مفيش خط.'] : ['<b>Correct the code first.</b>', 'One box for each class.', 'Each attribute: sign, name : type.', 'Each method: sign, return type, name(parameter types).', '<code>extends</code> gives the inheritance symbol. No extends, no line of inheritance.']} />
          <${Box} kind="exam" title=${t('Worth up to 12 marks', 'بتوصل لـ 12 درجة')}>${S('"Find, justify and correct errors, state the output and <b>draw the class diagram of the code after correction</b>." Draw what you corrected, not what was printed.', 'سؤال "طلّع الأخطاء وصلّحها واكتب الناتج و<b>ارسم الـ class diagram بعد التصحيح</b>". ارسم الكود بعد ما صلّحته، مش زي ما هو مطبوع.')}</${Box}>`, 11),

        page(html`<${Fig} name="oo-code2uml" head=${t('Change the code, watch the box', 'غيّر الكود وشوف المربع')} />`, 11),

        page(html`
          <${H3}>${t('Sheet, Essay 2: Shapes', 'الشيت، Essay 2: الـ Shapes')}</${H3}>
          <${Code} lines=${C.shapes} />
          <${Uml} cls=${[['Shapes', ['  width : float', '  height : float', '  radius : float', '  area : double', '  name : String'], ['  double getRectArea(float, float)']]]} />
          ${S('No signs: nothing has a modifier, so all is default. With 4 and 5 it returns 20.0. The sheet prints <code>string name</code> and <code>float area</code>; the question asks for double ‡.', 'مفيش علامات لأن مفيش modifiers، كله default. مع 4 و 5 بترجّع 20.0. الشيت كاتب <code>string name</code> و <code>float area</code>، والسؤال طالب double ‡.')}`, 11),

        page(html`
          <${Box} kind="exam" title=${t('Final 2021/22', 'فاينال 2021/22')}>
          <${Q2} s="Create a class named Shapes: width, height, radius (float), area (double), name (String), and a protected method getRectArea that returns width times height as a double. Create a child class named 3DShape that has volume as a private attribute of type double. Draw the class diagram of your code." /></${Box}>
          <${Code} lines=${C.shape3} />
          ${S('A Java name cannot start with a digit: <code>class 3DShape</code> does not compile. Write Shape3D and say why.', 'أسامي Java مينفعش تبدأ برقم: <code>class 3DShape</code> مش بيعمل compile. اكتب Shape3D وقول السبب.')}`, 11),

        page(html`
          <${Uml} inh=${true} cls=${[['Shapes', ['  width : float', '  height : float', '  radius : float', '  area : double', '  name : String'], ['# double getRectArea(float, float)']], ['3DShape (Shape3D)', ['- volume : double'], [' ']]]} />
          ${S('<b>#</b> protected, <b>-</b> private, <b>no sign</b> for default. The empty part of the child is still drawn.', 'الـ <b>#</b> protected والـ <b>-</b> private، و<b>من غير علامة</b> يعني default. والخانة الفاضية في الابن بتترسم برضه.')}
          <${Hand}>${t('triangle at the child: the lecture\'s way', 'المثلث عند الابن: طريقة المحاضرة')}</${Hand}>`, 11),

        page(html`
          <${H3}>${t('Sheet, Essay 9: Human and Student', 'الشيت، Essay 9: الـ Human والـ Student')}</${H3}>
          <${Code} lines=${C.human} f=${t('After correction', 'بعد التصحيح')} />
          <${Box} kind="brain">${S('Student( ) has <b>void</b>. What does that change, in the output and in the drawing?', 'الـ <code>Student( )</code> قبلها <b>void</b>. ده بيغيّر إيه في الناتج وفي الرسمة؟')}</${Box}>`, 11),

        page(html`
          <${Uml} inh=${true} cls=${[['Human', ['  name : String', '+ age : double'], ['+ Human( )']], ['Student', ['+ Level : String'], ['  void Student( )', '+ static void main(String [ ])']]]} />
          <${Scr} out=${['Name = Tom', 'Level = null', 'age = 20.0']} note=${out} />
          ${S('With void it is a <b>regular method</b>: nobody calls it, and it is drawn with void. The sheet leaves out the constructor Human( ); writing it is safer ‡.', 'مع void بقت <b>method عادية</b>: محدش بينادي عليها، وبتترسم ومعاها void. الشيت مرسمش الـ constructor <code>Human( )</code>، وكتابته أضمن ‡.')}`, 11),

        page(html`
          <${H3}>${t('Sheet, Essay 16: Person and Customer', 'الشيت، Essay 16: الـ Person والـ Customer')}</${H3}>
          <${Uml} cls=${[['+ Person', ['+ name : String', '+ age : double'], ['# void printData( )']], ['Customer', ['+ salary : double'], ['+ static void main(String [ ])']]]} />
          ${S('Customer only <b>creates</b> a Person inside main. It does not extend it, so the sheet draws two separate boxes with <b>no inheritance symbol</b>.', 'الـ Customer بس <b>بيعمل</b> object من Person جوه main. مش عامل extends، فالشيت راسم مربعين منفصلين <b>من غير رمز وراثة</b>.')}`, 11),

        page(html`
          <${H2}>${t('And back: from the diagram to Java', 'والعكس: من الرسمة لـ Java')}</${H2}>
          <${TB} cols="1fr 1.15fr" rows=${[[t('In the diagram', 'في الرسمة'), t('In Java', 'في Java')], [t('name in the top part', 'الاسم في الجزء اللي فوق'), '<code>class Name { }</code>'], ['+ x : int', '<code>public int x;</code>'], ['- x : int', '<code>private int x;</code>'], ['# x : int', '<code>protected int x;</code>'], ['x : int', '<code>int x;</code>'], ['+ double getArea(float)', '<code>public double getArea(float r) { }</code>'].reduce((a, x) => ['+ double getArea(float)', x], []), [t('triangle', 'المثلث'), '<code>class Child extends Parent</code>'], [t('◇ at Bank, line to ATM', 'علامة ◇ عند Bank وخط لـ ATM'), t('Bank has an attribute of type ATM, or an array', 'الـ Bank فيه attribute نوعه ATM أو array')], [t('◆ at Car, line to Engine', 'علامة ◆ عند Car وخط لـ Engine'), '<code>private Engine e = new Engine();</code>']]} />
          <${Hand}>${t('extends goes in the child; getArea needs a return', 'كلمة extends في الابن، والـ method جواها return')}</${Hand}>`, 12),

        page(html`
          <${H3}>${t('The Account family', 'عيلة الـ Account')}</${H3}>
          <${Code} lines=${C.acc} />
          <${Code} lines=${C.cur} />
          <${Hand}>${t('deposit 500, withdraw 200: 300.0', 'حط 500 واسحب 200: يفضل 300.0')}</${Hand}>`, 12),

        page(html`
          <${UL} items=${A ? ['الـ <code>withdraw( )</code> مكتوبة تاني تحت Current Account، يبقى دي <b>overriding</b>.', 'الـ balance مكتوبة في الابنين على السلايد، بس هي <b>موروثة</b> أصلًا، فالكود مش بيكررها.', 'الرسمة بتدي أسامي بس. الأنواع والـ parameters والـ bodies <b>من اختيارنا</b> ‡.'] : ['withdraw( ) is written again under Current Account, so it is <b>overriding</b>.', 'balance is repeated in the two children on the slide, but it is already <b>inherited</b>, so the code does not repeat it.', 'The diagram gives only names. The types, parameters and bodies are <b>our choice</b> ‡.']} />
          <${H3}>${t('The diamonds, written', 'المعيّنات لما تتكتب')}</${H3}>
          <${Code} lines=${C.com} />
          ${S('<b>Car creates its own Engine</b> (composition). <b>Bank only keeps</b> the ATMs (aggregation).', '<b>الـ Car بيعمل الـ Engine بنفسه</b> (composition). <b>والـ Bank بيحتفظ</b> بالـ ATMs بس (aggregation).')}`, 12),

        page(html`
          <${H3}>${t('From a sequence diagram to code', 'من sequence diagram لكود')}</${H3}>
          <${Seq} d=${SQ.wait} />
          <${Code} lines=${C.wait} />`, 12),

        page(html`
          <${H2}>${t('Four types of classes (book)', 'أربع أنواع classes (الكتاب)')}</${H2}>
          <${TB} cols="84px 1fr 84px" rows=${A ? [['النوع', 'بيعمل إيه', 'الرمز'], ['Entity', 'حاجات من الواقع: ناس وأشياء، زي Student و Course', 'دايرة واقفة على خط'], ['Boundary (interface)', 'بيخلي المستخدم أو system تاني يتعامل: window و Web form و menu', 'دايرة جنبها خط زي T على الشمال'], ['Control (active)', 'بينظم سير الأنشطة، coordinator', 'دايرة فوقها راس سهم'], ['Abstract', 'مينفعش تعمل منه object، واسمه غالبًا مايل', '']] : [['Type', 'What it does', 'Symbol'], ['Entity', 'real-world items: people and things', 'circle standing on a line'], ['Boundary (interface)', 'lets users work with the system: window, Web form, menu', 'circle, T-shaped line at left'], ['Control (active)', 'controls the flow of activities, a coordinator', 'circle with a small arrow head on top'], ['Abstract', 'cannot be directly instantiated; name usually in italics', '']]} />
          ${S('"Interface class" here = a <b>screen or form</b>, not the Java keyword ‡.', 'كلمة interface class هنا معناها <b>شاشة أو فورم</b>، مش الـ keyword بتاعة Java ‡.')}
          <${Box} kind="watch" title=${t('The rule', 'القاعدة')}>${S('Every interface and entity class is connected to a <b>control</b> class. An interface class is <b>never connected directly to an entity class</b>.', 'كل interface class وكل entity class متوصل بـ <b>control</b> class. والـ interface class <b>عمره ما يتوصل بالـ entity على طول</b>.')}</${Box}>`, 13),

        page(html`
          <${H3}>${t('Sort them', 'رتّبهم')}</${H3}>
          <${Sort} id="s-type" bins=${[['E', 'entity'], ['B', 'boundary'], ['C', 'control']]} items=${A ? [['الـ <code>Student</code>', 0], ['شاشة <code>Web form</code>', 1], ['الـ <code>Course</code>', 0], ['الـ <code>menu</code>', 1], ['الـ <code>:View Student Interface Controller</code>', 2], ['الـ <code>:Section</code>', 0], ['الـ <code>:Calculate Grade Point Average</code>', 2]] : [['Student', 0], ['a Web form', 1], ['Course', 0], ['a menu', 1], [':View Student Interface Controller', 2], [':Section', 0], [':Calculate Grade Point Average', 2]]} />`, 13),

        page(html`
          <${H3}>${t('Figure 8: the courses diagram', 'الشكل 8: رسمة الـ courses')}</${H3}>
          <${TB} cols="1.3fr 1fr" rows=${[[t('Line', 'الخط'), t('Read it', 'اقراها')], ['Department ◇── Course', 'has a / is for a'], ['Course 1 ── 1..* Textbook', 'association'], ['Course ◆── Assignment<br>Course ◆── Exam', 'consists of / is a part of']]} />
          <${Uml} cls=${[['Course', ['- courseNumber', '- courseDescription', '- numberOfCredits', '- departmentNumber'], ['+ addCourse( )', '+ changeCourse( )', '+ findCourse( )']]]} />
          <${Hand}>${t('all data private, all methods public', 'كل البيانات private وكل الـ methods public')}</${Hand}>`, 13),

        page(html`
          <${H3}>${t('Figure 9: types and initial values', 'الشكل 9: أنواع وقيم ابتدائية')}</${H3}>
          <${Uml} cls=${[['Student', ['studentNumber: Integer', 'lastName: String', 'firstName: String', 'creditsCompleted: Decimal=0.0', 'gradePointAverage: Decimal=0.0', 'currentStudent: Boolean=Y', 'dateEnrolled: Date='], ['new( )', 'changeStudent( )', 'viewStudent( )']]]} />
          <${Two} a=${A ? ['Standard', 'حاجات كل الـ classes بتعرف تعملها: <code>new( )</code>.'] : ['Standard methods', 'things all classes know how to do: <b>new( )</b>.']} b=${A ? ['Custom', 'معمولة لـ class معين: <code>changeStudent( )</code> ‡.'] : ['Custom methods', 'designed for a specific class: <b>changeStudent( )</b> ‡.']} />`, 13),

        page(html`
          <${H3}>${t('Enhancing a sequence diagram: 7 steps', 'تطوير الـ sequence diagram: 7 خطوات')}</${H3}>
          <${OL} items=${A ? ['حط الـ <b>actor</b> من الـ use case diagram.', 'حط <b>interface class</b> أو أكتر لكل actor.', 'اعمل prototype لصفحات الـ Web لكل human interface.', 'كل use case ليها <b>control class واحد</b>.', 'حط الـ <b>entity classes</b>.', 'توقع إنك هتعدّل تاني في الـ detailed design.', 'عشان reuse أكتر، فكر تنقل methods من control class لـ entity class.'] : ['Include the <b>actor</b> from the use case diagram.', 'One or more <b>interface classes</b> for each actor.', 'Prototype Web pages for all human interfaces.', 'Each use case has <b>one control class</b>.', 'Include the <b>entity classes</b>.', 'Expect to modify it again in detailed design.', 'For more reuse, consider moving methods from a control class to an entity class.']} />
          <${Hand}>${t('actor, screen, control, entity', 'بالترتيب: actor و screen و control و entity')}</${Hand}>`, 13),

        page(html`
          <${H3}>${t('Figure 10: two Web pages of a student', 'الشكل 10: صفحتين Web لطالب')}</${H3}>
          ${S('<b>First half:</b> userLogon, logon( ), getStudent( ), and the data return <b>the same way back</b> to the screen.', '<b>النص الأول:</b><span class="ltr">userLogon, logon( ), getStudent( )</span>والبيانات بترجع <b>من نفس الطريق</b> للشاشة.')}
          ${S('<b>Second half:</b> the next button, studentNumber( ), getSection( ), calculateGPA( ), then the course page returns.', '<b>النص التاني:</b> زرار next، وبعده:<span class="ltr">studentNumber( ), getSection( ), calculateGPA( )</span>وبعدها صفحة الـ courses بترجع.')}
          <${TB} cols="78px 1fr" rows=${[[t('Role', 'الدور'), t('In the figure', 'في الرسمة')], ['Actor', 'Student'], ['Boundary', ':View Student User Interface'], ['Control', ':View Student Interface Controller, :Calculate Grade Point Average'], ['Entity', ':Student, :Section, :Course']]} />
          <${Hand}>${t('Figure 11: the same classes, links only', 'الشكل 11: نفس الـ classes بالـ links بس')}</${Hand}>`, 13),

        page(html`
          <${H3}>${t('Three ways to keep data of a Web page', 'تلات طرق لحفظ بيانات صفحة Web')}</${H3}>
          <${TB} cols="96px 1fr" rows=${A ? [['فين', 'المميز والعيب'], ['URL', 'سهلة، بس <b>أي حد يقراها</b>'], ['Cookie', 'ملف صغير عند الـ client، <b>بيفضل</b> بعد ما الـ session تخلص'], ['Hidden form fields', '<b>مش بتتحفظ</b> من session للتانية']] : [['Where', 'Good and bad'], ['URL', 'easy, but <b>anyone can read it</b>'], ['Cookie', 'a small file on the client; it <b>persists</b> after the browser session'], ['Hidden form fields', '<b>not saved</b> from one session to another']]} />
          <${Box} kind="brain">${S('Where would you never put a password?', 'أنهي مكان عمرك ما تحط فيه password؟')}
            <${Reveal} id="r-url">${S('In the <b>URL</b>: everybody who sees the address can read it.', 'في الـ <b>URL</b>: أي حد شايف العنوان يقدر يقراه.')}</${Reveal}></${Box}>`, 13),

        page(html`
          <${Fireside} sub=${t('Tonight: the same messages, two drawings', 'الليلة: نفس الـ messages ورسمتين')} />
          <${Chat} names=${['Sequence', 'Communic.']} lines=${A ? [[0, 'أنا بوضح الوقت: فوق يعني الأول.'], [1, 'وأنا بوضح مين متوصل بمين.'], [0, 'طب إنت بتعرف الترتيب إزاي؟'], [1, 'بالأرقام. من غيرها أنا ناقص.'], [0, 'عندي lifelines و bars و X.'], [1, 'عندي مربعات وخطوط بس.'], [0, 'لو معايا 7 messages؟'], [1, 'يبقى معايا 7 برضه، ولا واحدة تضيع.']] : [[0, 'I show time: higher means earlier.'], [1, 'I show who is linked to whom.'], [0, 'Then how do you know the order?'], [1, 'Numbers. Without them I am incomplete.'], [0, 'I have lifelines, bars and an X.'], [1, 'I have boxes and lines, that is all.'], [0, 'If I have 7 messages?'], [1, 'Then I have 7 too. None may be lost.']]} />
          <${Hand}>${t('one conversation, two views', 'كلام واحد بشكلين')}</${Hand}>`, t('Fireside chat', 'حوار الليلة')),

        page(html`
          <${Bullets} items=${A ? ['الـ sequence diagram: تفاعلات ورا بعض مع الوقت، والوقت لتحت.'.replace('diagram: ', 'diagram بيوضح '), 'السهم method في الـ class اللي بيستقبل.', 'الـ communication نسخة مبسطة منه، والأرقام هي الترتيب.', 'للتحويل: رقّم، اكتب، زوّج، ارسم.'.replace('للتحويل: رقّم', 'للتحويل رقّم'), 'مفيش كلام بين اتنين؟ يبقى مفيش link.', 'الـ class diagram بيوضح static features ومش بيمثل processing.', 'العلامات: + للـ public و - للـ private و # للـ protected، والـ default من غير علامة.'.replace('العلامات: +', 'علامة +'), 'المثلث عند الابن في المحاضرة، وعند الأب في الـ UML القياسي ‡.', 'المعيّن عند الـ whole: الفاضي aggregation والمليان composition.'.replace('whole: الفاضي', 'whole، الفاضي'), 'إنك تعمل object مش وراثة.'] : ['A sequence diagram shows interactions over time, and time goes down.', 'An arrow is a method of the receiving class.', 'A communication diagram is its simplified version; the numbers give the order.', 'To transform: number, write, pair, draw.', 'Two objects that never talk have no link.', 'Class diagrams show static features, not processing.', '+ public, - private, # protected, no sign for default.', 'The triangle is at the child in the lecture, at the parent in standard UML ‡.', 'The diamond is at the whole: empty = aggregation, filled = composition.', 'Creating an object is not inheritance.']} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('You finished the UML', 'خلصت الـ UML')}</${H1}>
            <${P}>${t('Cover the answers and transform one past diagram on paper.', 'غطّي الحلول وحوّل رسمة من امتحان سابق على ورقة.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [9], t: Date.now() } }}>${t('Quiz on Lecture 9', 'كويز على المحاضرة 9')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 9, cardFocus: null }}>${t('Flashcards', 'كروت المراجعة')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 9, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
            <${Hand}>${t('that was the last lecture. Well done', 'دي كانت آخر محاضرة. برافو عليك')}</${Hand}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
