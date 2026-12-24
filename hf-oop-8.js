// Head First chapter for Object Oriented Programming Lecture 8 (built on hf.js), English + Egyptian Arabic, same pages in both.
// UML and the order of its six diagrams, the use case diagram (the bank ATM and every story of the past exams, drawn), include and extend, the use case scenario and its three areas, the activity diagram with its
// benefits, symbols and lanes, the ATM and Change Student Information activity diagrams, and how to choose between the three. Every fact comes from the lecture's notes.
(function () {
  const H = window.HF; H.chapters.oop = H.chapters.oop || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';
  const TT = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;

  if (!document.getElementById('hf-css-oop8')) {
    const s = document.createElement('style'); s.id = 'hf-css-oop8';
    s.textContent = `
.hfb .hf-oop8-c .hf-code{ font-size:13px; line-height:1.36; padding:5px 7px; } .hfb .hf-oop8-c .hf-code > div{ min-height:1.36em; }
.hfb .hf-oop8-c small{ display:block; font:700 12.5px/1.3 var(--body); color:var(--graphite); margin-bottom:2px; } .hf-ar .hf-oop8-c small{ font-family:"IBM Plex Sans Arabic", var(--body); }
.hfb .hf-oop8-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-oop8-tb > span{ padding:4px 6px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; overflow-wrap:anywhere; }
.hfb .hf-oop8-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-oop8-tb > span.k{ font-weight:700; background:var(--hf-grey); }
.hf-ar .hf-oop8-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; } .hf-ar .hf-oop8-tb.en > span{ line-height:1.32; }
.hfb .hf-oop8-tb.yn > span:not(.h):not(.k){ text-align:center; font:800 15px/1.3 var(--mono); }
.hfb .hf-oop8-tb code, .hfb .hf-oop8-ol code{ font-family:var(--mono); font-size:12.5px; background:var(--hf-grey); padding:0 2px; border-radius:3px; }
.hfb .hf-oop8-code, .hfb .hf-oop8-tb, .hfb .hf-oop8-ol, .hfb .hf-mcq code, .hfb .hf-mcq pre{ font-variant-ligatures:none; }
.hfb .hf-oop8-snug .hf-mcq pre{ font-size:11.5px; line-height:1.28; padding:6px 10px; margin:4px 0; }
.hfb .hf-oop8-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-oop8-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); min-width:0; }
.hfb .hf-oop8-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--hf-k); }
.hfb .hf-oop8-two p{ margin:0; font-size:13.5px; line-height:1.34; color:var(--ink); } .hf-ar .hf-oop8-two p{ line-height:1.52; } .hfb .hf-oop8-two code{ font-family:var(--mono); font-size:12.5px; }
.hfb .hf-oop8-ol{ display:grid; gap:6px; margin:0; padding:0; list-style:none; }
.hfb .hf-oop8-ol li{ position:relative; padding-left:27px; font-size:14px; line-height:1.34; color:var(--ink); }
.hfb .hf-oop8-ol li > i{ position:absolute; left:0; top:0; width:20px; height:20px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/20px var(--body); text-align:center; font-style:normal; }
.hf-ar .hf-oop8-ol li{ padding-left:0; padding-right:27px; line-height:1.55; } .hf-ar .hf-oop8-ol li > i{ left:auto; right:0; top:1px; }
.hfb .hf-oop8-scr{ border:1.5px solid var(--hf-line); border-radius:6px; padding:5px 9px 6px; direction:ltr; text-align:left; background:var(--paper); }
.hfb .hf-oop8-scr small{ display:block; font:700 12px/1.3 var(--body); color:var(--graphite); } .hfb .hf-oop8-scr div{ font:600 13.5px/1.38 var(--mono); white-space:pre-wrap; color:var(--ink); overflow-wrap:anywhere; }
.hfb .hf-oop8-scr.err{ border-color:var(--hf-red); } .hfb .hf-oop8-scr.err small{ color:var(--hf-red); }
.hfb .hf-oop8-tf{ display:grid; gap:9px; direction:ltr; text-align:left; }
.hfb .hf-oop8-tf .r{ display:grid; grid-template-columns:minmax(0,1fr) auto; gap:4px 8px; align-items:center; border-bottom:1px dotted var(--faint); padding-bottom:7px; }
.hfb .hf-oop8-tf .r p{ margin:0; font:600 14px/1.32 var(--body); color:var(--ink); } .hfb .hf-oop8-tf .r small{ display:block; font:600 12px/1.3 var(--body); color:var(--graphite); }
.hfb .hf-oop8-tf .b{ display:flex; gap:5px; } .hfb .hf-oop8-tf button{ width:38px; height:34px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); font:800 14px/1 var(--body); cursor:pointer; }
.hfb .hf-oop8-tf button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); } .hfb .hf-oop8-tf button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-oop8-why{ margin:9px 0 0; min-height:76px; font-size:13.5px; line-height:1.38; color:var(--ink); background:var(--hf-grey); border-radius:6px; padding:7px 9px; } .hf-ar .hf-oop8-why{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-oop8-qk{ display:grid; gap:9px; direction:ltr; text-align:left; } .hfb .hf-oop8-qk small{ display:block; font:600 12px/1.3 var(--body); color:var(--graphite); } .hfb .hf-oop8-qk p{ margin:0 0 4px; font:600 14px/1.3 var(--body); color:var(--ink); }
.hfb .hf-oop8-qk .r > div{ display:grid; grid-template-columns:1fr 1fr; gap:4px; } .hfb .hf-oop8-qk button{ text-align:left; font:500 13px/1.22 var(--body); padding:4px 7px; min-height:31px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; min-width:0; overflow-wrap:anywhere; }
.hfb .hf-oop8-qk button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 12%, var(--paper)); } .hfb .hf-oop8-qk button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 10%, var(--paper)); }
.hfb .hf-oop8-q{ margin:0; direction:ltr; text-align:left; font:600 14px/1.36 var(--body); color:var(--ink); }
.hfb .hf-oop8-uml{ display:grid; justify-items:center; direction:ltr; } .hfb .hf-oop8-uml > div{ width:236px; border:1.8px solid var(--hf-line); background:var(--paper); }
.hfb .hf-oop8-uml p{ margin:0; padding:3px 8px; font:600 13px/1.36 var(--mono); color:var(--ink); text-align:left; white-space:pre; } .hfb .hf-oop8-uml p.n{ text-align:center; font:800 14px/1.4 var(--body); background:color-mix(in srgb, var(--hf-k) 14%, var(--paper)); } .hfb .hf-oop8-uml p + p{ border-top:1.4px solid var(--hf-line); }
.hfb .hf-oop8-uml svg{ display:block; width:24px; height:34px; color:var(--hf-line); }
.hfb .hf-oop8-spot{ display:grid; gap:0; direction:ltr; background:var(--hf-grey); border-left:3px solid var(--hf-k); padding:3px 0; } .hfb .hf-oop8-spot button{ display:block; width:100%; text-align:left; border:0; border-left:4px solid transparent; background:none; color:var(--ink); font:500 13px/1.2 var(--mono); font-variant-ligatures:none; white-space:pre; padding:1px 5px; min-height:18px; cursor:pointer; overflow:hidden; }
.hfb .hf-oop8-spot button.sel{ border-left-color:var(--hf-hand); background:color-mix(in srgb, var(--hf-hand) 16%, var(--paper)); } .hfb .hf-oop8-spot button.ok{ border-left-color:var(--ok); background:color-mix(in srgb, var(--ok) 18%, var(--paper)); font-weight:700; } .hfb .hf-oop8-spot button.no{ border-left-color:var(--faint); text-decoration:line-through; } .hfb .hf-oop8-spot button.miss{ border-left-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 14%, var(--paper)); font-weight:700; }
.hfb .hf-oop8-uc{ display:block; width:100%; height:auto; direction:ltr; } .hfb .hf-oop8-uc text{ font:600 14px/1 var(--body); fill:var(--ink); } .hfb .hf-oop8-uc .hf-oop8-ut{ font-weight:800; }
.hfb .hf-oop8-ub{ fill:none; stroke:var(--hf-line); stroke-width:1.6; } .hfb .hf-oop8-uo{ fill:var(--paper); stroke:var(--ink); stroke-width:1.5; } .hfb .hf-oop8-ul{ stroke:var(--hf-line); stroke-width:1.5; } .hfb .hf-oop8-um circle, .hfb .hf-oop8-um path{ fill:none; stroke:var(--ink); stroke-width:1.8; stroke-linecap:round; }
.hfb .hf-oop8-us{ fill:color-mix(in srgb, var(--hf-k) 18%, var(--paper)); stroke:var(--hf-k); stroke-width:2; }
.hfb .hf-oop8-lanes{ display:grid; grid-template-columns:repeat(var(--n), minmax(0,1fr)); direction:ltr; border:1.6px solid var(--hf-line); border-radius:6px; overflow:hidden; } .hfb .hf-oop8-lanes > b{ font:800 13px/1.2 var(--body); text-align:center; padding:4px 2px; background:var(--hf-line); color:var(--paper); }
.hfb .hf-oop8-lanes > span{ border-left:1.4px dashed var(--faint); padding:2px 3px; display:grid; place-items:center; min-height:26px; } .hfb .hf-oop8-lanes > em{ grid-column:1 / -1; font:700 12.5px/1.3 var(--mono); font-style:normal; text-align:center; background:var(--hf-grey); color:var(--hf-hand); padding:3px 4px; }
.hfb .hf-oop8-lanes i{ font:600 13px/1.18 var(--body); font-style:normal; color:var(--ink); text-align:center; } .hfb .hf-oop8-lanes i.a{ border:1.5px solid var(--hf-line); border-radius:10px; padding:4px 5px; width:100%; box-sizing:border-box; background:var(--paper); }
.hfb .hf-oop8-lanes i.s, .hfb .hf-oop8-lanes i.e{ width:15px; height:15px; border-radius:50%; background:var(--hf-line); } .hfb .hf-oop8-lanes i.e{ box-shadow:0 0 0 3px var(--paper), 0 0 0 4.5px var(--hf-line); } .hfb .hf-oop8-lanes i.b{ width:100%; height:5px; background:var(--hf-line); }
.hfb .hf-oop8-lanes i.d{ display:flex; align-items:center; gap:7px; } .hfb .hf-oop8-lanes i.d u{ width:14px; height:14px; border:1.6px solid var(--hf-line); transform:rotate(45deg); flex:none; } .hfb .hf-oop8-lanes i.d s{ text-decoration:none; }
`;
    document.head.appendChild(s);
  }

  // what the program prints (run with java) or what javac answers (err)
  const Scr = ({ out, note, err }) => html`<div className=${'hf-oop8-scr hf-in' + (err ? ' err' : '')}><small>${note}</small>${out.map((x, i) => html`<div key=${i}>${x}</div>`)}</div>`;
  // several of the doctors' True / False questions together: tap T or F, one place for the reason
  function TrueFalse({ id, qs }) {
    const ar = useAr(), [pick, setPick] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null), L = last == null ? null : qs[last], p = pick[last];
    return html`<div><div className="hf-oop8-tf hf-in">${qs.map(([q], j) => html`<div key=${j} className="r"><p><small>${q.src}</small>${TT(q.q)}</p><span className="b">${['T', 'F'].map((x, k) => html`<button key=${x} aria-label=${k ? 'False' : 'True'} aria-pressed=${String(pick[j] === k)} className=${pick[j] == null ? '' : k === q.a ? 'ok' : k === pick[j] ? 'no' : ''} onClick=${() => { if (pick[j] == null) setPick(Object.assign({}, pick, { [j]: k })); setLast(j); }}>${x}</button>`)}</span></div>`)}</div>
      <p className="hf-oop8-why" dir=${ar ? 'rtl' : 'ltr'}>${!L ? (ar ? 'اختار T أو F، والسبب هيظهر هنا.' : 'Tap T or F. The reason appears here.') : TT(ar && L[1] && L[1][p] ? L[1][p] : L[0].o[p][1])}</p></div>`;
  }
  // several short multiple choice questions of the doctors on one page: options in two columns, one place for the reason
  function Quick({ id, qs }) {
    const ar = useAr(), [pick, setPick] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null), L = last == null ? null : qs[last], p = pick[last];
    return html`<div><div className="hf-oop8-qk hf-in">${qs.map(([q], j) => html`<div key=${j} className="r"><small>${q.src}</small><p>${TT(q.q)}</p><div>${q.o.map((o, k) => html`<button key=${k} aria-pressed=${String(pick[j] === k)} className=${pick[j] == null ? '' : k === q.a ? 'ok' : k === pick[j] ? 'no' : ''} onClick=${() => { if (pick[j] == null) setPick(Object.assign({}, pick, { [j]: k })); setLast(j); }}>${TT(String.fromCharCode(65 + k) + '. ' + o[0])}</button>`)}</div></div>`)}</div>
      <p className="hf-oop8-why" dir=${ar ? 'rtl' : 'ltr'}>${!L ? (ar ? 'اختار إجابة، والسبب هيظهر هنا.' : 'Tap an answer. The reason appears here.') : TT(ar && L[1] && L[1][p] ? L[1][p] : L[0].o[p][1])}</p></div>`;
  }
  // tap the wrong lines of an exam code, then check
  function Spot({ id, lines, bad }) {
    const ar = useAr(), [sel, setSel] = H.K.useSlot(id, []), [chk, setChk] = H.K.useSlot(id + ':c', false), hit = bad.filter(j => sel.includes(j)).length;
    return html`<div className="hf-in"><div className="hf-oop8-spot">${lines.map((l, j) => html`<button key=${j} aria-pressed=${String(sel.includes(j))} className=${chk ? (bad.includes(j) ? (sel.includes(j) ? 'ok' : 'miss') : sel.includes(j) ? 'no' : '') : sel.includes(j) ? 'sel' : ''} onClick=${() => { if (chk) { setChk(false); } setSel(sel.includes(j) ? sel.filter(x => x !== j) : sel.concat(j)); }}>${l || ' '}</button>`)}</div>
      <div className="hf-row" style=${{ marginTop: '7px' }}><button className="hf-btn solid" disabled=${!sel.length} onClick=${() => setChk(true)}>${ar ? 'صحّح' : 'Check'}</button><button className="hf-btn" onClick=${() => { setSel(bad.slice()); setChk(true); }}>${ar ? 'ورّيني' : 'Show me'}</button>${chk && html`<span className="hf-score">${hit} / ${bad.length}</span>`}</div></div>`;
  }
  // class diagram: each class = [name, [attributes], [methods]]; the triangle is at the child, as the lecture draws it
  const Uml = ({ cls, inh }) => html`<div className="hf-oop8-uml hf-in">${cls.map(([n, a, m], i) => html`<${React.Fragment} key=${i}>${i > 0 && (inh ? html`<svg viewBox="0 0 24 34" aria-hidden="true"><path d="M12 0V16" stroke="currentColor" strokeWidth="1.8" /><path d="M12 16L3 33H21Z" fill="var(--paper)" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /></svg>` : html`<i style=${{ height: '12px' }}></i>`)}<div><p className="n">${n}</p><p>${a.join('\n') || ' '}</p><p>${m.join('\n')}</p></div></${React.Fragment}>`)}</div>`;

  // a use case diagram drawn from data: box title, actors on the left and on the right, cases = [lines of the oval, actors joined to it]; show = how much is visible
  const UCW = 320;
  function ucLayout(d) {
    const hs = d.cases.map(k => k[0].length > 1 ? 37 : 26), y0 = 30; let y = y0; const ys = hs.map(h => { const m = y + h / 2; y += h + 5; return m; });
    const need = Math.max(d.left.length, d.right.length) * 64 + 16, H = Math.max(y + 4, need), sh = Math.max(0, (H - y) / 2 - 2), cy = ys.map(v => v + sh);
    const place = list => { let p = list.map(a => { const v = cy.filter((_, i) => d.cases[i][1].includes(a)); return v.reduce((x, z) => x + z, 0) / v.length; }); for (let r = 0; r < 60; r++) { for (let i = 1; i < p.length; i++) if (p[i] - p[i - 1] < 64) { const m = (64 - p[i] + p[i - 1]) / 2; p[i] += m; p[i - 1] -= m; } p = p.map(v => Math.min(H - (list.some(a => a.includes('|')) ? 50 : 36), Math.max(26, v))); } return p; };
    return { H, hs, cy, L: place(d.left), R: place(d.right) };
  }
  const Man = ({ x, y, n, cls }) => html`<g className=${cls}><circle cx=${x} cy=${y - 17} r="6" /><path d=${`M${x} ${y - 11}V${y + 5}M${x - 10} ${y - 5}H${x + 10}M${x - 8} ${y + 16}L${x} ${y + 5}L${x + 8} ${y + 16}`} />${n.split('|').map((s, i) => html`<text key=${i} x=${x} y=${y + 30 + i * 14} textAnchor="middle">${s}</text>`)}</g>`;
  function UC({ d, ovals = 99, lines = null, hot = null }) {
    const g = ucLayout(d), on = a => !lines || lines.includes(a), nm = a => a.replace('|', ' ');
    const ln = (a, i, side) => { const k = d[side ? 'right' : 'left'].indexOf(a), ay = (side ? g.R : g.L)[k]; return html`<line key=${a + i} x1=${side ? 268 : 52} y1=${ay - 4} x2=${side ? 241 : 79} y2=${g.cy[i]} className=${hot === a ? 'hf-oop8-ul hf-oop8-uh' : 'hf-oop8-ul'} />`; };
    return html`<svg className="hf-oop8-uc" viewBox=${`0 0 ${UCW} ${g.H}`} role="img" aria-label=${'Use case diagram: ' + d.box}><rect x="74" y="2" width="172" height=${g.H - 4} className="hf-oop8-ub" /><text x="160" y="19" textAnchor="middle" className="hf-oop8-ut">${d.box}</text>
      ${d.cases.map((c, i) => i < ovals && c[1].filter(on).map(a => ln(a, i, d.right.includes(a))))}
      ${d.cases.map((c, i) => i < ovals && html`<g key=${i}><ellipse cx="160" cy=${g.cy[i]} rx="81" ry=${g.hs[i] / 2} className=${c[1].length > 1 && lines && hot == null && c[1].every(on) ? 'hf-oop8-uo hf-oop8-us' : 'hf-oop8-uo'} />${c[0].map((s, j) => html`<text key=${j} x="160" y=${g.cy[i] + 4.5 + (j - (c[0].length - 1) / 2) * 14} textAnchor="middle">${s}</text>`)}</g>`)}
      ${d.left.map((a, i) => html`<${Man} key=${a} x=${37} y=${g.L[i]} n=${a} cls=${hot === a ? 'hf-oop8-um hf-oop8-uh' : 'hf-oop8-um'} />`)}${d.right.map((a, i) => html`<${Man} key=${a} x=${283} y=${g.R[i]} n=${a} cls=${hot === a ? 'hf-oop8-um hf-oop8-uh' : 'hf-oop8-um'} />`)}</svg>`;
  }
  const C1 = 'Customer', TE = 'ATM|Technician', SP = 'Sales|person', LB = 'Librarian';
  const UCD = {
    atm: { box: 'Bank ATM', left: [C1, TE], right: ['Bank'], cases: [[['Check Balances'], [C1, 'Bank']], [['Deposit Funds'], [C1, 'Bank']], [['Withdraw Cash'], [C1, 'Bank']], [['Transfer Funds'], [C1, 'Bank']], [['Maintenance'], [TE, 'Bank']], [['Repair'], [TE, 'Bank']]] },
    shop: { box: 'Online Shopping', left: [C1], right: [SP], cases: [[['Create account'], [C1]], [['View items'], [C1]], [['Add / remove items'], [C1]], [['Choose payment'], [C1]], [['View cart'], [C1, SP]], [['View order status'], [C1, SP]], [['Receive orders'], [SP]], [['Verify payment'], [SP]], [['Send order to', 'warehouse'], [SP]]] },
    lib: { box: 'Library System', left: ['Client'], right: [LB], cases: [[['Fill data form'], ['Client']], [['Borrow books'], ['Client']], [['Use the internet', 'service'], ['Client']], [['Photocopy books'], ['Client', LB]], [['Arrange books', 'by field'], [LB]], [['Follow up', 'borrowed books'], [LB]], [['Prepare a report of', 'damaged books'], [LB]]] },
    att: { box: 'Attendance System', left: ['Student'], right: ['Staff|member'], cases: [[['Login'], ['Student']], [['Apply sick leave'], ['Student']], [['Apply a complaint'], ['Student']], [['View attendance'], ['Student', 'Staff|member']], [['Add student'], ['Staff|member']], [['Add attendance'], ['Staff|member']], [['Modify attendance'], ['Staff|member']]] },
    hosp: { box: 'Hospital System', left: ['Patient'], right: ['Scheduler', 'Doctor'], cases: [[['Cancel', 'Appointment'], ['Patient', 'Scheduler']], [['Make', 'Appointment'], ['Patient', 'Scheduler']], [['Request', 'Medication'], ['Patient', 'Doctor']]] },
    pub: { box: 'Publish a Story', left: ['Writer', 'Editor', 'Distributor'], right: ['Proofreader', 'Agent', 'Bookseller'], cases: [[['Draft a story'], ['Writer']], [['Revise story'], ['Writer']], [['Edit story'], ['Editor', 'Proofreader']], [['Suggest edits'], ['Editor', 'Proofreader']], [['Package story'], ['Distributor']], [['Sell story'], ['Agent']], [['Deliver story', 'to consumers'], ['Bookseller']]] },
    gym: { box: 'Gym System', left: ['Member'], right: ['Bank', 'Trainer'], cases: [[['Book class'], ['Member']], [['Pay subscription'], ['Member', 'Bank']], [['View schedule'], ['Member', 'Trainer']], [['Add class'], ['Trainer']], [['Cancel class'], ['Trainer']]] }
  };
  const ucLines = (d, a) => d.cases.reduce((n, c) => n + (a ? +c[1].includes(a) : c[1].length), 0);
  // a small activity diagram in lanes: rows = [cells, kind]; kind: 'a' activity, 's' start, 'e' end, 'd' diamond, 'b' bar, 'g' guard text over the whole width
  const Lanes = ({ heads, rows }) => html`<div className="hf-oop8-lanes hf-in" style=${{ '--n': heads.length }}>${heads.map((h, i) => html`<b key=${'h' + i}>${h}</b>`)}${rows.map(([c, k], r) => k === 'g' ? html`<em key=${r}>${c}</em>` : heads.map((_, i) => html`<span key=${r + '-' + i}>${c[i] ? html`<i className=${k}>${k === 'a' ? c[i] : k === 'd' ? html`<u></u><s>${c[i]}</s>` : ''}</i>` : ''}</span>`))}</div>`;

  // the programs of this book (each one compiled with javac and run; the outputs and messages on the pages are the real ones)
  const C = {
    ring: ['Draw Use Case Diagrams', 'Write Use Case Scenarios', 'Derive Activity Diagrams', 'Develop Sequence Diagrams', 'Create Class Diagrams', 'Draw Statechart Diagrams', 'Modify Diagrams and Complete Specifications', 'Develop and Document the System']
  };

  H.chapters.oop[8] = {
    title: 'UML 1: draw it before you write it', kicker: 'Chapter 8', run: 'use case, scenario, activity',
    ar: { title: 'الـ UML 1: ارسمها قبل ما تكتبها', kicker: 'الفصل 8', run: 'الـ use case والـ scenario والـ activity' },
    pages(K, kit) {
      const { H1, H2, H3, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 8), arQ = ((window.AR && window.AR.oop && window.AR.oop.lectures && window.AR.oop.lectures[8]) || {}).quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' questions (with src) and our practice questions (without); text = a shorter wording when the code is already on the page before
      const find = (re, src, nth = 0) => lec.quiz.map((x, i) => i).filter(i => re.test(strip(lec.quiz[i].q)) && !!lec.quiz[i].src === src)[nth];
      const ask = (id, re, src, text, nth) => { const i = find(re, src, nth), q = lec.quiz[i]; return html`<div className="hf-oop8-snug"><${MCQ} id=${id} q=${text ? Object.assign({}, q, { q: text }) : q} why=${arQ[i]} /></div>`; };
      const mq = (id, re, text, nth) => ask(id, re, true, text, nth), pq = (id, re) => ask(id, re, false), PQ = t('Practice questions', 'أسئلة تدريب');
      const tf = (id, res) => html`<${TrueFalse} id=${id} qs=${res.map(re => { const i = find(re, true); return [lec.quiz[i], arQ[i]]; })} />`;
      const qk = (id, res) => html`<${Quick} id=${id} qs=${res.map(r => { const [re, nth] = [].concat(r), i = find(re, true, nth); return [lec.quiz[i], arQ[i]]; })} />`;
      // part menu: names of the notes sections
      const SEC = A ? ["يعني إيه UML؟ الـ 6 diagrams وترتيبهم", "خطوات الشغل بالـ UML (من الكتاب)", "الـ use case diagram: التعريف والرموز", "مثال 1: الـ use case diagram بتاع الـ ATM", "إزاي ترسم use case diagram من قصة، خطوة خطوة", "أمثلة الشيت: المستشفى ونشر القصص", "الـ include والـ extend: مثال تسجيل الطلبة (الكتاب)", "الـ use case scenario: التلات أجزاء", "مثال 2: سيناريو تغيير بيانات الطالب", "الـ activity diagram: بيوضح إيه وفوايده التلاتة", "رموز الـ activity diagram", "مثال 3: الـ activity diagram بتاع الـ ATM", "مثال 4: الـ activity diagram لتغيير بيانات الطالب (الكتاب)", "ترسم activity diagram من قصة، ومقارنة التلاتة"]
        : ["What is UML? The six diagrams and their order", "The steps of the UML approach (book)", "Use case diagram: definition and symbols", "Example 1: the bank ATM use case diagram", "How to draw a use case diagram from a story, step by step", "Sheet examples: hospital and story publishing", "include and extend: the student enrollment example (book)", "Use case scenario: the three areas", "Example 2: the scenario \"Change Student Information\"", "Activity diagram: what it shows and its 3 benefits", "Symbols of the activity diagram", "Example 3: activity diagram of the ATM system for ABC Bank", "Example 4: activity diagram of Change Student Information (book)", "Draw an activity diagram from a story; the three diagrams compared"];
      let secWas = -1;
      const page = (el, sec) => { const go = typeof sec === 'number' && sec !== secWas && (sec > 0 || secWas < 0); if (go) secWas = sec; return { el, sec: typeof sec === 'number' ? (go ? SEC[sec] : undefined) : sec }; };
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const S2 = ({ en, ar }) => S(en, ar), Q2 = ({ s }) => Q(s);
      const Q = s => html`<p className="hf-oop8-q">${T(s)}</p>`;
      const OL = ({ items, from = 1 }) => html`<ol className="hf-oop8-ol hf-in">${items.map((x, i) => html`<li key=${i}><i>${i + from}</i>${T(x)}</li>`)}</ol>`;
      const TB = ({ cols, rows, yn, en }) => html`<div className=${'hf-oop8-tb hf-in' + (yn ? ' yn' : '') + (en ? ' en' : '')} style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Code = ({ lines, f }) => html`<div className="hf-oop8-c">${f && html`<small>${f}</small>`}<${K.Code} lines=${lines} /></div>`;
      const Two = ({ a, b }) => html`<div className="hf-oop8-two hf-in">${[a, b].map((x, i) => html`<div key=${i}><b className="t">${T(x[0])}</b><p>${T(x[1])}</p></div>`)}</div>`;
      const out = t('Output', 'الناتج'), jc = t('javac answers', 'رد الـ compiler'), F1 = t('First file', 'الملف الأول'), F2 = t('Second file', 'الملف التاني');
      const ERC = [t('Error', 'الغلط'), t('Reason', 'السبب'), t('Correction', 'التصحيح')];
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('You want to build a house. Do you start with the bricks, or with a drawing? And who must understand that drawing: only the builder, or the owner too?', 'عايز تبني بيت. هتبدأ بالطوب ولا بالرسمة؟ ومين لازم يفهم الرسمة دي: المقاول بس، ولا صاحب البيت كمان؟')}</${Box}>
          <${P} small=${true}>${X('Until now you wrote classes. In this chapter and the next one you <b>draw</b> the program first, in a language that everybody reads the same way. (Our analogy, not the slides\'.)', 'لحد دلوقتي كنت بتكتب classes. في الفصل ده واللي بعده هنـ<b>رسم</b> البرنامج الأول، بلغة كل الناس بتقراها بنفس المعنى. (تشبيه من عندنا)')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('Keep <b>paper</b> next to you. Draw every diagram before you turn the page.', 'خلي <b>ورقة</b> جنبك. ارسم كل diagram قبل ما تقلب الصفحة.')}</span></div>
            <div className="row"><span className="mk">‡</span><span>${X('True, but not in the lecture, or the slide has a mistake.', 'معلومة صح بس مش في المحاضرة، أو السلايد فيه غلطة.')}</span></div>
          </div>`, 0),

        page(html`
          <div className="hf-open"><div className="hf-chap"><span className="n">8</span><span className="t">${t('use case, scenario, activity', 'أول تلات رسومات في الـ UML')}</span></div></div>
          <${H1}>${t('Draw it before you write it', 'ارسمها قبل ما تكتبها')}</${H1}>
          <${Talk} who="cust">${t('I want a system. I don\'t read Java.', 'أنا عايز system. ومش بعرف أقرا Java.')}</${Talk}>
          <${Talk} who="dev" flip=${true}>${t('Then tell me the story. I draw stick figures and ovals, and you tell me what is missing.', 'خلاص احكيلي القصة. أنا هرسم ناس وovals، وإنت قولي إيه الناقص.'.replace('وovals', 'و ovals'))}</${Talk}>
          <${Box} kind="exam" title=${t('Why this chapter pays', 'الفصل ده بيجيب درجات')}>${S('"Draw the use case diagram of this system" comes in <b>every</b> final, for 5 to 7 marks, always from a short story.', 'سؤال "ارسم الـ use case diagram للـ system ده" بييجي في <b>كل</b> فاينال، من 5 لـ 7 درجات، ودايمًا من قصة قصيرة.')}</${Box}>`, 0),

        page(html`
          <${H2}>${t('UML: six drawings, one program', 'الـ UML: ست رسومات لبرنامج واحد')}</${H2}>
          <${Def}>${X('<b>UML = Unified Modelling Language.</b> A representation of an object oriented programming software, starting by the preliminary design of the system till the coding of the system.', 'الـ <b>UML</b> هي <b>Unified Modelling Language</b>: طريقة لتمثيل الـ object oriented software، من أول التصميم المبدئي لحد كتابة الكود.')}</${Def}>
          <${TB} cols="128px 1fr" rows=${A ? [['بالترتيب', 'السؤال اللي بيجاوبه'], ['1. Use case diagram', 'الـ system بيعمل إيه، ومين بيستخدمه؟'], ['2. Use case scenario', 'إيه الخطوات المكتوبة لـ case واحدة؟'], ['3. Activity diagram', 'مين بيعمل إيه، بالترتيب، وفين القرارات؟'], ['4. Sequence diagram', 'أنهي object بيبعت أنهي message، بترتيب الوقت؟'], ['5. Communication diagram', 'مين مربوط بمين، وبأنهي messages مرقمة؟'], ['6. Class diagram', 'إيه الـ classes، وجواها إيه، وعلاقتهم إيه؟']]
            : [['In this order', 'The question it answers'], ['1. Use case diagram', 'What does the system do, and who uses it?'], ['2. Use case scenario', 'What are the written steps of one case?'], ['3. Activity diagram', 'In what flow, who does each activity, where are the decisions?'], ['4. Sequence diagram', 'Which object sends which message, in order of time?'], ['5. Communication diagram', 'Which objects are linked, with what numbered messages?'], ['6. Class diagram', 'Which classes exist, what is inside, how are they related?']]} />`, 0),

        page(html`
          <${H3}>${t('Is the order important? Yes', 'الترتيب مهم؟ أيوه')}</${H3}>
          ${S('Each diagram is <b>built from the ones before it</b>: the scenario writes the steps of one oval, the activity and sequence diagrams draw those steps, and the class diagram collects the classes and methods found on the way.', 'كل رسمة <b>مبنية على اللي قبلها</b>: الـ scenario بيكتب خطوات oval واحدة، والـ activity والـ sequence بيرسموا الخطوات دي، والـ class diagram بيجمع الـ classes والـ methods اللي ظهرت في السكة.')}
          <${Box} kind="exam">${tf('tf-ord', [/the order of diagrams is not important/, /^The order of UML diagrams is not important/])}</${Box}>
          ${S('The book adds: UML is an <b>industry standard for modeling object-oriented systems</b>, in order to break down a system into a use case model.', 'الكتاب بيزوّد: الـ UML هي <b>industry standard</b> لنمذجة الـ object-oriented systems، عشان نقسّم الـ system لـ use case model.')}`, 0),

        page(html`
          <${H3}>${t('The steps of the UML approach (book)', 'خطوات الشغل بالـ UML (الكتاب)')}</${H3}>
          <${OL} items=${A ? ['<b>Use case model:</b> نحدد الـ actors والأحداث الكبيرة، نرسم الـ diagram ونكتب الـ scenario.'.replace('<b>Use case model:</b>', 'أول حاجة الـ <b>use case model</b>:'), 'في الـ analysis نبدأ <b>activity diagrams</b>، ونعمل <b>sequence diagram</b> أو أكتر لكل use case. دي فرصة نراجع الـ use cases.', 'نعمل <b>class diagrams</b>. الـ <b>nouns</b> اللي في الـ use cases هي objects ممكن تتجمع في classes.', 'نرسم <b>statechart diagrams</b> عشان نفهم العمليات المعقدة. (المحاضرة مش حاطاها ضمن الستة)', 'نبدأ الـ design: <b>نعدّل الرسومات ونكمّل الـ specifications</b> بتاعة كل class: الـ attributes والـ methods ووصفهم.', '<b>ننفّذ الـ system ونوثّقه</b>. كل ما المعلومات تكون كاملة، التنفيذ أسرع والـ system أمتن.'] : ['<b>Define the use case model:</b> actors, major events, the diagram, then the scenario in words.', 'In analysis, begin <b>activity diagrams</b> and one or more <b>sequence diagrams</b> for each use case. A chance to review the use cases.', 'Develop <b>class diagrams</b>. The <b>nouns</b> in the use cases are objects that can be grouped into classes.', 'Draw <b>statechart diagrams</b> for complex processes. (Not among the lecture\'s six.)', 'Begin design by <b>modifying the diagrams and completing the specifications</b> of each class: attributes, methods, descriptions.', '<b>Develop and document the system.</b> The more complete the information, the faster the development and the more solid the system.']} />`, 1),

        page(html`
          <${H3}>${t('Figure 1 of the book: a ring, not a line', 'الشكل 1 في الكتاب: حلقة مش خط')}</${H3}>
          <${TB} cols="26px 1fr" rows=${[['', t('The 8 boxes around the spiral', 'الـ 8 مربعات اللي حوالين الـ spiral')]].concat(C.ring.map((x, i) => [String(i + 1), x]))} />
          <${UL} items=${A ? ['أول 2: الـ <b>problem identification phase</b>.', 'الأربعة اللي بعدهم: الـ <b>systems analysis phase</b>.', 'آخر 2: الـ <b>systems design phase</b>.'] : ['Boxes 1 and 2: the <b>problem identification phase</b>.', 'Boxes 3 to 6: the <b>systems analysis phase</b>.', 'Boxes 7 and 8: the <b>systems design phase</b>.']} />
          <${Hand}>${t('a ring, because the work repeats', 'حلقة عشان الشغل بيتكرر')}</${Hand}>`, 1),

        page(html`
          <${H2}>${t('Use case diagram: what, never how', 'الـ use case diagram: إيه، مش إزاي')}</${H2}>
          <${Def}>${X('It is used to define: (1) <b>what to do without how</b>, (2) <b>external actors</b>.', 'بيحدد حاجتين: <b>إيه اللي بيتعمل من غير إزاي</b>، و<b>الـ external actors</b>.<span class="ltr">(1) what to do without how<br>(2) external actors</span>')}</${Def}>
          <${TB} cols="88px 1fr 74px" rows=${A ? [['الجزء', 'بيترسم إزاي', 'فين'], ['Actor', 'stick figure واسمه تحته'.replace('stick figure', 'راجل بخطوط (stick figure)'), 'بره'], ['Use case', 'شكل بيضاوي (oval) والاسم جواه', 'جوه'], ['System', 'مستطيل واسمه فوق', 'حوالين الـ ovals'], ['Line', 'خط عادي من غير سهم', 'من actor لـ oval']] : [['Part', 'How to draw it', 'Where'], ['Actor', 'stick figure, name under it', 'outside'], ['Use case', 'oval, name inside it', 'inside'], ['System (subject)', 'rectangle, name at the top', 'around the ovals'], ['Line', 'plain, no arrow head', 'actor to oval']]} />
          <${Box} kind="exam" title=${t('Free marks', 'درجات سهلة')}>${S('"What does a use case diagram generally describe?" is part of the 7 marks. The answer is the two lines in the frame.', 'سؤال "بيوصف إيه بشكل عام؟" جزء من الـ 7 درجات، وإجابته السطرين اللي فوق.')}</${Box}>`, 2),

        page(html`
          ${S('<b>Use case</b> = one thing the system does for an actor. Use a short verb phrase: Withdraw Cash, Borrow Books. The book: a use case always describes three things:', 'الـ <b>use case</b> = حاجة واحدة الـ system بيعملها لـ actor. اكتبها فعل قصير زي Withdraw Cash. الكتاب بيقول إنها دايمًا بتوصف 3 حاجات:')}
          <${OL} items=${A ? ['الـ <b>actor</b> اللي بيبدأ الـ event.', 'الـ <b>event</b> اللي بيشغّل الـ use case.', 'الـ <b>use case</b> اللي بتعمل الشغل.'] : ['an <b>actor</b> that initiates an event;', 'the <b>event</b> that triggers a use case;', 'the <b>use case</b> that performs the actions triggered by the event.']} />
          <${Dumb} qa=${A ? [['الـ actor لازم يبقى بني آدم؟', 'لأ. الكتاب بيقول <b>humans or other systems</b>. البنك actor عادي.'], ['أوصّل الـ actors ببعض؟', 'لأ، مش في رسومات المادة دي.'], ['أكتب إزاي الحاجة بتتعمل؟', 'لأ. الرسمة <b>من غير تفاصيل تنفيذ</b>، وبتوضح حدود الـ system: إيه جواه وإيه بره.']] : [['Must an actor be a person?', 'No. The book says <b>either humans or other systems</b>. A bank is a fine actor.'], ['Do I join actors to each other?', 'Not in the diagrams of this course.'], ['Do I write how a thing is done?', 'No. The diagram is <b>free of technical details</b>. It helps to define the scope and boundaries of the system.']]} />`, 2),

        page(html`<${Box} kind="exam">${qk('q-uc', [/^Use case diagram defines the following/, /^The following UML diagram defines external actors/])}</${Box}>`, 2),

        page(html`
          <${H2}>${t('The lecture\'s story: the bank ATM', 'قصة المحاضرة: الـ ATM')}</${H2}>
          <${Q2} s="An automated teller machine (ATM) or automatic banking machine (ABM) is a banking subsystem (subject) that provides bank customers with access to financial transactions in a public space without the need for a cashier, clerk, or bank teller. Customer (actor) uses bank ATM to Check Balances of his/her bank accounts, Deposit Funds, Withdraw Cash and/or Transfer Funds (use cases). ATM Technician provides Maintenance and Repairs. All these use cases also involve Bank actor whether it is related to customer transactions or to the ATM servicing." />
          <${Box} kind="pencil">${S('Before the next page: how many <b>actors</b>? How many <b>ovals</b>? How many <b>lines</b>?', 'قبل ما تقلب: كام <b>actor</b>؟ كام <b>oval</b>؟ كام <b>خط</b>؟')}
            <${Reveal} id="r-atm">${S('3 actors, 6 ovals, 12 lines.', '3 actors و 6 ovals و 12 خط.'.replace('3 actors', 'عندنا 3 actors'))}</${Reveal}></${Box}>
          <${Hand}>${t('the title of the box: «subsystem» Bank ATM', 'اسم المربع: Bank ATM وفوقه كلمة subsystem')}</${Hand}>`, 3),

        page(html`<${Fig} name="oo-atmcase" head=${t('Actor by actor. Count with it', 'واحد واحد، وعدّ معاه')} />`, 3),

        page(html`
          <${H3}>${t('Counting is the fastest check', 'العد أسرع مراجعة')}</${H3}>
          <${TB} cols="1fr 70px 1fr" rows=${A ? [['Actor', 'الخطوط', 'المكان'], ['Customer', '4', 'شمال فوق'], ['ATM Technician', '2', 'شمال تحت'], ['Bank', '6', 'يمين'], ['المجموع', '12', '']] : [['Actor', 'Lines', 'Place'], ['Customer', '4', 'top left'], ['ATM Technician', '2', 'bottom left'], ['Bank', '6', 'right'], ['Total', '12', '']]} />
          ${S('Draw each actor <b>once</b>; all his lines start from the same figure.', 'ارسم كل actor <b>مرة واحدة</b>، وكل خطوطه تطلع من نفس الرسمة.')}
          <${Box} kind="watch">${S('On the slide the Bank is a small <b>bank building</b>. In the answer of the revision sheet it is a <b>stick figure</b>. Draw the stick figure: it is the symbol of the lecture.', 'في السلايد الـ Bank مرسوم <b>مبنى بنك</b> صغير، وفي حل الـ revision sheet مرسوم <b>stick figure</b>. ارسم الـ stick figure لأنه رمز المحاضرة.')}</${Box}>
          <${Hand}>${t('an actor joined to everything? the Bank', 'مين اللي متوصّل بكل الـ cases؟ الـ Bank')}</${Hand}>`, 3),

        page(html`
          <${H2}>${t('From any story to the drawing', 'من أي قصة للرسمة')}</${H2}>
          <${OL} items=${A ? ['حط خط تحت <b>مين</b> (الـ actors). بص قبل <code>is able to</code> و <code>can</code> و <code>is required to</code>، وبعد <code>through</code> و <code>by</code> و <code>from</code>.', 'حط خط تحت <b>الأفعال</b> (الـ cases).', 'دوّر على <b>الـ cases المشتركة</b>: <b>oval واحدة وخطين</b>، مش اتنين بنفس الاسم.'.replace('oval', 'شكل بيضاوي واحد (oval)').replace('واحدة وخطين', 'وخطين'), 'ارسم <b>المربع</b> واكتب اسم الـ system فوق، والـ ovals تحت بعض، والمشتركة في النص.', 'حط الـ actors <b>بره</b>: الأساسي على الشمال والباقي على اليمين أو تحته.', '<b>وصّل وعدّ</b> الخطوط.'] : ['Underline <b>who</b> does things (the actors). Look before "is able to", "can", "is required to", and after "through", "by", "from".', 'Underline the <b>verbs</b> (the cases).', 'Find the <b>shared cases</b>: <b>one oval with two lines</b>, never two ovals with the same name.', 'Draw the <b>box</b> with the system name at its top, the ovals in one column, the shared ones in the middle.', 'Put the actors <b>outside</b>: the main one on the left, the others on the right or below him.', '<b>Join and count</b> the lines.']} />
          <${Hand}>${t('who, verbs, shared, box, outside, count', 'مين، أفعال، مشترك، مربع، بره، عدّ')}</${Hand}>`, 4),

        page(html`<${Fig} name="oo-storypick" head=${t('Our story: a gym. Mark it', 'قصة من عندنا: gym. علّم عليها'.replace('gym', 'الجيم'))} />`, 4),

        page(html`
          <${H3}>${t('The gym, drawn', 'الجيم مرسوم')}</${H3}>
          <${UC} d=${UCD.gym} />
          ${S('Member 3 lines, Trainer 3, Bank 1: <b>7 lines, 5 ovals, 3 actors</b>.', 'الـ Member عليه 3 خطوط والـ Trainer 3 والـ Bank خط واحد: <b>7 خطوط و 5 ovals و 3 actors</b>.')}
          <${Box} kind="watch" title=${t('Mistakes that lose marks', 'أخطاء بتضيّع درجات')}>${S('Actors inside the box. The same oval twice. Steps such as "enter the card number" as cases (that is <b>how</b>). No system name. Arrow heads on the lines.', 'الـ actors جوه المربع. نفس الـ oval مرتين. خطوات زي "يدخل رقم الكارت" كأنها cases (دي <b>إزاي</b>). مفيش اسم للـ system. أسهم على الخطوط.')}</${Box}>`, 4),

        page(html`<${Box} kind="exam" title=${PQ}>${pq('p-guest', /^"A guest is able to book a room/)}</${Box}>
          <${Hand}>${t('shared words, one oval', 'نفس الكلام = شكل واحد')}</${Hand}>`, 4),

        page(html`<${Fig} name="oo-ucdraw" head=${t('Five stories the doctors used', 'خمس قصص من أسئلة الدكاترة')} />`, 5),

        page(html`
          <${Box} kind="exam" title=${t('Finals 2023/24 and 2021/22 · 7 marks', 'فاينال 2023/24 و 2021/22 · 7 درجات')}>
          <${Q2} s="In a library system, a client is able to fill data form, borrow books, use the internet service and photocopy books. A librarian is required to arrange books by field, follow up borrowed books, prepare a report of damaged books and photocopy books for clients. Draw the use case diagram describing this system." /></${Box}>
          <${Box} kind="pencil">${S('Draw it now. Then ask yourself one question: which case is written for <b>both</b> actors?', 'ارسمها دلوقتي. وبعدها اسأل نفسك: أنهي case مكتوبة <b>للاتنين</b>؟')}</${Box}>
          <${Talk} who="lens">${t('I count: a box with a name, actors outside, 7 ovals, 8 lines.', 'أنا بعدّ: مربع عليه اسم، والـ actors بره، و 7 ovals، و 8 خطوط.')}</${Talk}>`, 5),

        page(html`
          <${UC} d=${UCD.lib} lines=${['Client', 'Librarian']} />
          <${Hand}>${t('"Photocopy books": one oval, two lines', 'الـ Photocopy books: شكل واحد وعليه خطين')}</${Hand}>`, 5),

        page(html`
          <${Box} kind="exam" title=${t('Finals 2024/25 (7 marks) and 2022/23 (6)', 'فاينال 2024/25 (7 درجات) و 2022/23 (6)')}>
          <${Q2} s="In an online shopping system, a customer is able to create account, view items, add/remove items to cart, choose payment method, view items in cart and view order status. A salesperson is able to receive orders, verify payment, send order to warehouse, view shopping cart of a customer and view order status of a customer. Draw a use case diagram of this system. What does a use case diagram generally describe?" /></${Box}>
          <${Box} kind="brain">${S('"view items in cart" and "view shopping cart of a customer": two cases or one?', 'الجملتين دول case واحدة ولا اتنين؟<span class="ltr">"view items in cart"<br>"view shopping cart of a customer"</span>')}
            <${Reveal} id="r-cart">${S('<b>One.</b> Both actors view the cart, so "View cart" is one shared oval. The same for the order status.', '<b>واحدة.</b> الاتنين بيشوفوا الـ cart، فهي oval مشتركة. ونفس الكلام على الـ order status.')}</${Reveal}></${Box}>`, 5),

        page(html`
          <${UC} d=${UCD.shop} lines=${['Customer', 'Sales|person']} />
          ${S('9 ovals, 11 lines. Then write: it describes <b>what the system does without how</b>, and <b>the external actors</b>.', 'عندنا 9 ovals و 11 خط. وبعدها اكتب إنه بيوصف <b>إيه اللي الـ system بيعمله من غير إزاي</b> و<b>الـ external actors</b>.')}`, 5),

        page(html`
          <${Box} kind="exam" title=${t('Final 2022/23 · 5 marks', 'فاينال 2022/23 · 5 درجات')}>
          <${Q2} s="In a student attendance system, a student is able to login, view attendance, apply sick leave and apply a complaint. A staff member is able to add student, add attendance, modify attendance and view attendance of a student. Draw the use case diagram." /></${Box}>
          <${Box} kind="pencil">${S('Draw it, then count: 2 actors, <b>7 ovals, 8 lines</b>. Which case has two lines?', 'ارسمها وعدّ: عندك اتنين actors و <b>7 ovals و 8 خطوط</b>. أنهي case عليها خطين؟')}
            <${Reveal} id="r-att">${S('<b>View attendance</b>: the student views his own, and the staff member views that of a student.', 'الـ <b>View attendance</b>: الطالب بيشوف بتاعته، والـ staff member بيشوف بتاعة أي طالب.')}</${Reveal}></${Box}>`, 5),

        page(html`
          <${H3}>${t('The attendance system, drawn', 'الـ attendance system مرسوم')}</${H3}>
          <${UC} d=${UCD.att} lines=${['Student', 'Staff|member']} />`, 5),

        page(html`
          <${H3}>${t('Sheet: the hospital', 'من الشيت: المستشفى')}</${H3}>
          <${Q2} s="A hospital system requires a patient to make appointments and cancel appointments through a scheduler, request medicine from a doctor. Draw a use case diagram of patient's activities." />
          <${UC} d=${UCD.hosp} lines=${['Patient', 'Scheduler', 'Doctor']} />
          ${S('"<b>through</b> a scheduler" and "<b>from</b> a doctor" do not make new cases. They add a <b>second actor</b> to the same oval. The sheet draws it without the box; adding the box is better.', 'كلمة <b>through</b> وكلمة <b>from</b> مش بيعملوا cases جديدة، دول بيزوّدوا <b>actor تاني</b> على نفس الـ oval. الشيت راسمها من غير المربع، والأحسن تحطه.')}`, 5),

        page(html`
          <${H3}>${t('Sheet: publishing a story', 'من الشيت: نشر قصة')}</${H3}>
          <${Q2} s="In a story publishing system, a writer is able to draft a story and revise a story, a distributer can package the story, an agent can sell the story, and an editor can edit the story and suggest edits through a proofreader, a book seller can deliver story to consumers." />
          <${UC} d=${UCD.pub} lines=${['Writer', 'Editor', 'Distributor', 'Proofreader', 'Agent', 'Bookseller']} />`, 5),

        page(html`
          ${S('<b>6 actors, 7 ovals, 9 lines.</b> Two notes on the solution of the sheet:', '<b>عندنا 6 actors و 7 ovals و 9 خطوط.</b> وملحوظتين على حل الشيت:')}
          <${UL} items=${A ? ['القصة بتقول <b>edit the story</b> والرسمة كاتبة "Review story". اكتب Edit story زي السؤال ‡.', 'الـ <b>consumers</b> مش مرسومين actor: هما بيستلموا بس، و"to consumers" جزء من اسم الـ case.'] : ['The text says "<b>edit</b> the story" while the drawing writes "Review story". Write Edit story, as in the question ‡.', 'The <b>consumers</b> are not an actor: they only receive, and "to consumers" is part of the case name.']} />
          <${Box} kind="exam" title=${PQ}>${pq('p-hosp', /^In the hospital story/)}</${Box}>`, 5),

        page(html`
          <${H2}>${t('Dashed arrows: include and extend', 'الأسهم المتقطعة: include و extend')}</${H2}>
          <${Two} a=${A ? ['include', 'الـ case <b>دايمًا</b> بتستخدم case تانية. السهم المتقطع رايح للـ case <b>اللي جواها</b>.'] : ['include', 'One use case <b>always uses</b> another one. The dashed arrow points to the <b>included</b> case.']} b=${A ? ['extend', 'الـ case <b>بتزوّد</b> على case تانية، أحيانًا بس ‡. السهم رايح للـ case <b>اللي بيتزوّد عليها</b>.'] : ['extend', 'One use case <b>adds to</b> another one, only sometimes ‡. The arrow points to the case <b>being extended</b>.']} />
          <${H3}>${t('The book\'s sentences', 'جمل الكتاب')}</${H3}>
          <${Q2} s="The Add Student use case <b>includes</b> the Verify Identity use case to verify the identity of the student." />
          <${Q2} s="The Purchase Textbook use case <b>extends</b> the Enroll in Class use case." />
          <${Box} kind="watch">${S('In the exam use them <b>only when the story clearly says so</b>. Plain lines were enough for all the past stories.', 'في الامتحان استخدمهم <b>لو القصة قالت كده بوضوح بس</b>. كل القصص اللي فاتت كان يكفيها خطوط عادية.')}</${Box}>`, 6),

        page(html`<${Fig} name="oo-incext" head=${t('The student enrollment figure', 'رسمة تسجيل الطلبة')} />`, 6),

        page(html`
          <${H3}>${t('Figure 2: who is joined to what', 'الشكل 2: مين متوصّل بإيه')}</${H3}>
          <${TB} cols="1.1fr 1fr" rows=${[['Use case', t('Actors (plain lines)', 'الـ actors (خطوط عادية)')], ['Add Student', 'Student, Registration'], ['Enroll in Class', 'Student, Registration, Financial Office'], ['Change Student Information', 'Student'], ['View Student Information', 'Student'], ['Transfer Credits', 'Student, Department'], ['Purchase Textbook', 'Bookstore'], ['Verify Identity', t('none: it is only included', 'مفيش: معمول لها include بس')]]} />
          ${S('The figure draws the Student twice <b>only to avoid crossing lines</b>.', 'الرسمة حاطة الـ Student مرتين <b>عشان الخطوط متتقاطعش بس</b>.')}
          ${S('Add Student does not say how to add: in person, on the Web or by telephone. That is "<b>what without how</b>".', 'الـ Add Student مش بتقول بيتضاف إزاي: بنفسه ولا من الـ Web ولا بالتليفون. هو ده معنى "<b>إيه من غير إزاي</b>".')}`, 6),

        page(html`
          <${H2}>${t('One oval, in words: the scenario', 'شكل واحد بالكلام: الـ scenario')}</${H2}>
          <${Def}>${X('A <b>use case scenario</b> is the written description of <b>one</b> case: the detailed steps that are normally performed. A rectangle with <b>three main areas</b>.', 'الـ <b>use case scenario</b> هو الوصف المكتوب لـ <b>case واحدة</b>: الخطوات بالتفصيل. مستطيل فيه <b>3 أجزاء</b>.')}</${Def}>
          <${OL} items=${A ? ['الـ <b>header</b>: بيانات الـ case ومين بيبدأها.', 'الـ <b>steps performed</b>: الخطوات.', 'الـ <b>footer</b>: preconditions و assumptions و questions ومعلومات تانية.'] : ['A <b>header</b> area containing case identifiers and initiators.', '<b>Steps performed</b>.', 'A <b>footer</b> area containing preconditions, assumptions, questions, and other information.']} />
          <${Talk} who="cust">${t('The oval says "Change my information". What exactly will I do?', 'الشكل مكتوب فيه "غيّر بياناتي". أنا هعمل إيه بالظبط؟')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${t('Turn to the scenario. The steps are numbered there.', 'افتح الـ scenario، الخطوات مترقمة هناك.')}</${Talk}>`, 7),

        page(html`
          <${H3}>${t('The fields of the header', 'خانات الـ header')}</${H3}>
          <${Q2} s="Use case name · Unique ID · Area · Actor(s) · Description · Triggering Event · Trigger type (External or Temporal)" />
          <${Two} a=${A ? ['Area', 'الـ system أو الجزء اللي الـ case تبعه. في المثال: <b>Student System</b>.'] : ['Area', 'the system, or part of it, the case belongs to. In the example: <b>Student System</b>.']} b=${A ? ['Actor', 'اللي بيبدأ الـ case. في المثال: <b>Student</b>.'] : ['Actor', 'the one who starts the case. In the example: <b>Student</b>.']} />
          <${Two} a=${A ? ['External', 'حاجة من <b>بره</b> بتبدأ الـ case، زي طالب ضغط Submit.'] : ['External trigger', '<b>something outside</b> starts the case, such as the student clicking Submit.']} b=${A ? ['Temporal', '<b>الوقت</b> بيبدأها، زي تقرير بيتطبع كل شهر ‡.'] : ['Temporal trigger', '<b>time</b> starts it, such as a report printed every month ‡.']} />
          <${Box} kind="watch">${S('Area and actor <b>can</b> be the same, but they do not have to. "<b>must</b> be the same" is False. Read that one word.', 'الـ area والـ actor <b>ممكن</b> يبقوا نفس الاسم، بس مش لازم. لو الجملة فيها <b>must</b> تبقى False. ركز في الكلمة دي.')}</${Box}>`, 7),

        page(html`
          <${H3}>${t('Steps and footer', 'الـ steps والـ footer')}</${H3}>
          ${S('<b>Steps</b> have two columns: "Steps Performed (Main Path)", numbered, and "Information for Steps", the data each step needs. The main path is what happens <b>as long as no errors are encountered</b>.', 'الـ <b>steps</b> عمودين: الخطوات مترقمة (Main Path)، وجنبها البيانات اللي كل خطوة محتاجاها. الـ main path هو اللي بيحصل <b>طول ما مفيش أخطاء</b>.')}
          <${Q2} s="Footer: Preconditions · Postconditions · Assumptions · Requirements Met · Outstanding Issues · Priority · Risk" />
          <${Two} a=${A ? ['Precondition', 'لازم يبقى صح <b>قبل</b> ما الـ case تبدأ.'] : ['Precondition', 'true <b>before</b> the case starts.']} b=${A ? ['Postcondition', 'بيبقى صح <b>بعد</b> ما تنجح.'] : ['Postcondition', 'true <b>after</b> it succeeds.']} />
          <${Box} kind="watch">${S('Both are in the <b>footer</b>, even though a precondition comes first in time.', 'الاتنين في الـ <b>footer</b>، مع إن الـ precondition بتحصل الأول.')}</${Box}>`, 7),

        page(html`<${Fig} name="oo-areas" head=${t('16 fields, 3 areas', 'عندك 16 خانة و 3 أجزاء')} />`, 7),

        page(html`<${Box} kind="exam">${tf('tf-area', [/actor and area can be the same/, /actor and area must be the same/, /^Actor and area defined in the header/])}</${Box}>`, 7),
        page(html`<${Box} kind="exam">${mq('x-foot', /^In use case scenario, the ……. area contains/)}</${Box}>
          <${Hand}>${t('pre and post: both at the bottom', 'الـ pre والـ post: الاتنين تحت')}</${Hand}>`, 7),

        page(html`<${Box} kind="exam">${tf('tf-rect', [/^Use case scenario is represented by a rectangle with only/])}</${Box}>
          <${Hand}>${t('three areas. "only" two is the trap', 'الأجزاء 3. كلمة only هي الفخ')}</${Hand}>`, 7),

        page(html`<${Box} kind="exam">${mq('x-rect', /^Use case scenario is a diagram is represented/)}</${Box}>`, 7),

        page(html`
          <${H3}>${t('A real one: Change Student Information', 'مثال كامل: Change Student Information')}</${H3}>
          <${TB} cols="98px 1fr" rows=${[['Header', ''], ['Use case name', 'Change Student Information'], ['Unique ID', 'Student UC 005'], ['Area', 'Student System'], ['Actor(s)', 'Student'], ['Description', 'Allow student to change his or her own information, such as name, home address, home telephone, campus address, campus telephone, cell phone, and other information using a secure Web site.'], ['Triggering Event', 'Student uses Change Student Information Web site, enters student ID and password, and clicks the Submit button.'], ['Trigger type', 'External ✓   Temporal']]} />
          <${Hand}>${t('part 1 of 3: who and what starts it', 'الجزء الأول من 3: مين وإيه اللي بيبدأها')}</${Hand}>`, 8),

        page(html`
          <${TB} en=${1} cols="1.65fr 1fr" rows=${[['Steps performed (main path)', 'Information'], ['1. Student logs on to the secure Web server.', 'Student ID, Password'], ['2. Student record is read and password is verified.', 'Student Record, Student ID, Password'], ['3. Current student personal information is displayed on the Change Student Web page.', 'Student Record'], ['4. Student enters changes on the Change Student Web form and clicks Submit button.', 'Change Student Web Form'], ['5. Changes are validated on the Web server.', 'Change Student Web Form'], ['6. Change Student Journal record is written.', 'Change Student Web Form'], ['7. Student record is updated on the Student Master.', 'Change Student Web Form, Student Record'], ['8. Confirmation Web page is sent to the student.', 'Confirmation Page']]} />`, 8),

        page(html`
          <${TB} en=${1} cols="118px 1fr" rows=${[['Footer', ''], ['Preconditions', 'Student is on the Change Student Information Web page.'], ['Postconditions', 'Student has successfully changed personal information.'], ['Assumptions', 'Student has a browser and a valid user ID and password.'], ['Requirements Met', 'Allow students to be able to change personal information using a secure Web site.'], ['Outstanding Issues', 'Should the number of times a student is allowed to logon be controlled?'], ['Priority', 'Medium'], ['Risk', 'Medium']]} />
          <${Box} kind="pencil" title=${t('Write your own', 'اكتب واحد بنفسك')}>${S('Take one oval. Write its header, number the steps from the trigger to the good ending, write next to each step the data it uses, then close with what is true before, what is true after, and any open question.', 'خد case واحدة: الـ header، وبعده الخطوات مترقمة وجنبها بياناتها، وبعدها إيه الصح قبل وإيه الصح بعد وأي سؤال مفتوح.')}</${Box}>`, 8),

        page(html`<${Box} kind="exam" title=${PQ}>${pq('p-post', /what is the postcondition/)}</${Box}>`, 8),

        page(html`
          <${H2}>${t('The activity diagram: who does what, when', 'الـ activity diagram: مين بيعمل إيه وإمتى')}</${H2}>
          ${S('It shows: (1) the <b>sequence of activities</b> in a process, including <b>sequential and parallel</b> activities; (2) <b>decisions</b> that are made.', 'بيوضح حاجتين: <b>تسلسل الأنشطة</b> في العملية، سواء <b>ورا بعض أو في نفس الوقت</b>، و<b>القرارات</b> اللي بتتاخد.')}
          <${Def}><${H3}>${t('3 benefits, word for word', 'الـ 3 فوايد بالحرف')}</${H3}><${OL} items=${['Define <b>locations of possible errors</b> and how to handle them.', 'Define <b>participants</b> of the system and responsibilities of each.', 'Define the <b>functions for each of the participants</b> to be implemented in code.'].map((x, i) => A ? ['أماكن الأخطاء المحتملة ونتعامل معاها إزاي.', 'المشاركين في الـ system ومسؤولية كل واحد.', 'الـ functions بتاعة كل مشارك عشان تتكتب كود.'][i] + '<span class="ltr">' + x + '</span>' : x)} /></${Def}>
          <${Hand}>${t('errors, participants, functions', 'بالترتيب: errors و participants و functions')}</${Hand}>`, 9),

        page(html`
          <${H3}>${t('Swimlanes', 'الـ swimlanes: حارات السباحة')}</${H3}>
          ${S('Vertical columns, <b>one for each participant</b>, with his name at the top. An activity is drawn in the column of <b>the one who does it</b>. In the book lanes can also be platforms (browser, server, mainframe) or user groups.', 'أعمدة بالطول، <b>واحد لكل مشارك</b> واسمه فوق. والنشاط بيترسم في عمود <b>اللي بيعمله</b>. في الكتاب ممكن الـ lanes تبقى platforms (browser و server و mainframe) أو مجموعات مستخدمين.')}
          <${TB} cols="1fr 1fr" rows=${A ? [['استخدمه لما', 'ملوش لازمة لما'], ['محتاج تفهم أنشطة الـ use case', 'الـ use case بسيطة'], ['الـ flow of control معقد', 'محتاج توضح تغيّر الـ state'], ['محتاج تعمل model للـ workflow', ''], ['محتاج تبيّن كل الـ scenarios', '']] : [['Use it when', 'Not needed when'], ['it helps to understand the activities of a use case', 'the use case is simple'], ['the flow of control is complex', 'you need to model the change of state'], ['there is a need to model workflow', ''], ['all scenarios need to be shown', '']]} />
          ${S('It is usually made for <b>one use case</b> and helps to build <b>test plans</b>: each event goes to the next state, each decision takes the correct path. Extra text is kept in a <b>repository</b>.', 'غالبًا بيتعمل لـ <b>use case واحدة</b>، وبيساعد في الـ <b>test plans</b>: نختبر إن كل event بيودّي للـ state اللي بعدها، وكل قرار بياخد الطريق الصح. والشرح الزيادة بيتحط في <b>repository</b>.')}`, 9),

        page(html`<${Box} kind="exam">${tf('tf-lane', [/^In activity diagrams, for a given case/, /^Vertical lanes in activity diagrams/])}</${Box}>`, 9),
        page(html`<${Box} kind="exam">${qk('q-act', [/^The following UML diagram defines the functions of the participants/, /^Activity diagram defines$/])}</${Box}>`, 9),

        page(html`<${Fig} name="oo-symbols" head=${t('Six symbols and three from the book', 'ست رموز وتلاتة من الكتاب')} />`, 10),

        page(html`
          <${H3}>${t('The bars and the diamonds', 'الـ bars والمعيّنات')}</${H3}>
          <${TB} cols="84px 74px 74px 1fr" rows=${A ? [['الاسم', 'داخل', 'خارج', 'معناه'], ['Decision', 'واحد', 'كذا', 'سؤال'], ['Merge', 'كذا', 'واحد', 'كذا طريق بقوا واحد'], ['Fork', 'واحد', 'كذا', 'نبدأ مع بعض'], ['Join', 'كذا', 'واحد', 'نستنى بعض']] : [['Name', 'In', 'Out', 'Meaning'], ['Decision', 'one', 'several', 'a question'], ['Merge', 'several', 'one', 'paths become one'], ['Fork', 'one', 'several', 'start together'], ['Join', 'several', 'one', 'wait for all']]} />
          ${S('A <b>guard condition</b> is the text in square brackets on an arrow that leaves a diamond: <code>[Valid PIN]</code>. The arrow is followed only when it is true.', 'الـ <b>guard condition</b> هو الكلام اللي بين الأقواس المربعة على سهم خارج من المعيّن، زي <code>[Valid PIN]</code>. بنمشي في السهم لو الشرط صح بس.')}
          <${Box} kind="watch" title=${t('Slide against book', 'السلايد ضد الكتاب')}>${S('The slide puts the thick bar next to the word <b>Database</b>, but its own ATM example uses the bar to split and join, as the book says ‡. Asked for the <b>symbols</b>: draw them as the slide. Inside a <b>diagram</b>: the bar is a fork or a join.', 'السلايد حاطط الـ bar جنب كلمة <b>Database</b>، بس مثال الـ ATM نفسه بيستخدمه للتفريع والتجميع زي الكتاب ‡. لو السؤال عن <b>الرموز</b> ارسمها زي السلايد، وجوه أي <b>diagram</b> الـ bar هو fork أو join.')}</${Box}>`, 10),

        page(html`<${Box} kind="exam" title=${PQ}>${pq('p-fork', /^Two activities must run at the same time/)}</${Box}>
          <${Hand}>${t('Start is one black circle. End is an eye', 'الـ Start دايرة سودا، والـ End زي العين')}</${Hand}>`, 10),

        page(html`
          <${H2}>${t('ABC Bank: the ATM in lanes', 'الـ ATM بتاع ABC Bank في lanes')}</${H2}>
          <${TB} cols="100px 30px 1fr" rows=${[[t('Lane', 'العمود'), '', t('Its functions', 'الـ functions بتاعته')], ['Account Holder', '5', 'Insert Card, Enter PIN, Enter Withdrawal Amount, Take Funds, Take Card'], ['ATM', '2', 'Log Session Out, Eject Card'], ['Bank Server', '3', 'Verify PIN, Verify Sufficient Funds, Remove Funds From Account']]} />
          ${S('The slide prints the third title as "Book" Server. It means <b>Bank</b> ‡.', 'السلايد كاتب العمود التالت "Book"، والمقصود <b>Bank</b> ‡.')}
          <${Box} kind="brain">${S('Two things can go wrong in this story. Which two? And what should the machine do in both?', 'فيه حاجتين ممكن يبوظوا في القصة دي. إيه هما؟ والمكنة تعمل إيه في الحالتين؟')}
            <${Reveal} id="r-err">${S('A <b>wrong PIN</b> and <b>not enough money</b>. Both: log the session out and give the card back.', '<b>الـ PIN غلط</b>، أو <b>الفلوس مش كفاية</b>. في الحالتين: يقفل الـ session ويرجّع الكارت.')}</${Reveal}></${Box}>`, 11),

        page(html`<${Fig} name="oo-atmflow" head=${t('Three scenarios, one drawing', 'تلات حالات ورسمة واحدة')} />`, 11),

        page(html`
          <${H3}>${t('What the picture teaches', 'الرسمة بتعلّمنا إيه')}</${H3}>
          <${UL} items=${A ? ['المعيّنين هما <b>locations of possible errors</b> (الفايدة 1): الـ <code>[Invalid PIN]</code> والـ <code>[Insufficient Funds]</code> بيروحوا لنفس الـ bar على يمين الـ server.', 'الـ lanes هي الـ <b>participants</b> والـ <b>functions</b> (الفايدة 2 و 3).', 'مع <code>[Sufficient Funds]</code> فيه <b>fork</b>: الـ Take Funds والـ Remove Funds From Account في نفس الوقت.', 'بعدها bar في عمود الـ ATM، وبعده:<span class="ltr">Log Session Out → Eject Card → Take Card → End</span>'] : ['The two diamonds are the <b>locations of possible errors</b> (benefit 1). [Invalid PIN] and [Insufficient Funds] go to the same bar at the right of the server lane.', 'The lanes are the <b>participants</b> and their <b>functions</b> (benefits 2 and 3).', '[Sufficient Funds] leads to a <b>fork</b>: Take Funds and Remove Funds From Account run in parallel.', 'Then a bar in the ATM lane, and Log Session Out → Eject Card → Take Card → End.']} />
          <${Box} kind="watch" title=${t('A fine point ‡', 'ملحوظة دقيقة ‡')}>${S('By the book\'s definition a join waits for <b>all</b> its arrows, but the error path never passes Take Funds. In strict UML it would enter through a merge. If the ATM is asked, <b>copy the slide\'s drawing</b>.', 'حسب تعريف الكتاب الـ join بيستنى <b>كل</b> أسهمه، بس طريق الخطأ مش بيعدّي على Take Funds. في الـ UML الدقيق كان المفروض يدخل من merge. لو السؤال على الـ ATM <b>ارسم زي السلايد</b>.')}</${Box}>`, 11),

        page(html`<${Box} kind="exam" title=${PQ}>${pq('p-nofunds', /^In the ATM activity diagram the PIN is valid/)}</${Box}>
          ${S('This is how the diagram helps with a <b>test plan</b>: test every decision and see that the correct path is taken.', 'كده الرسمة بتساعد في الـ <b>test plan</b>: اختبر كل قرار وشوف إنه بياخد الطريق الصح.')}`, 11),

        page(html`
          <${H3}>${t('Remember the scenario? Now drawn', 'فاكر الـ scenario؟ دلوقتي مرسوم')}</${H3}>
          <${Lanes} heads=${['Client Web Page', 'Web Server', 'Mainframe']} rows=${[[[1], 's'], [['Logon System'], 'a'], [['', 'Receive Web Form'], 'a'], [['', '', 'Get Student Record'], 'a'], [['', '', 'found?'], 'd'], ['[Not Found] → Display Error Message → Logon System', 'g'], ['[Found] ↓', 'g'], [['', 'Display Current Student Data'], 'a'], [['Enter Changes'], 'a']]} />
          ${S('Labels on the arrows: Form Transmitted, User ID and Password, Record Status, Send Error Message, Exchange Data Placed In Message Queue, Web Form Sent.', 'الكلام اللي على الأسهم:<span class="ltr">Form Transmitted, User ID and Password, Record Status, Send Error Message, Exchange Data Placed In Message Queue, Web Form Sent</span>')}`, 12),

        page(html`
          <${Lanes} heads=${['Client Web Page', 'Web Server', 'Mainframe']} rows=${[[['Enter Changes'], 'a'], [['', 'Validate Changes'], 'a'], [['', 'valid?'], 'd'], ['[Invalid Data Received] → Display Error Message → Enter Changes', 'g'], ['[Valid Data Received] ↓ fork', 'g'], [['', '', 1], 'b'], [['', '', 'Update Student Record'], 'a'], [['', '', 'Create Change Student Journal Record'], 'a'], [['', '', 1], 'b'], [['', 'Display Confirmation'], 'a'], [[1], 'e']]} />
          ${S('The two records are written <b>at the same time</b>. Two arrows labelled <b>Cancel</b> go to End: from Logon System and Enter Changes.', 'الـ records الاتنين بيتكتبوا <b>في نفس الوقت</b>. وفيه سهمين <b>Cancel</b> رايحين للـ End: من Logon System ومن Enter Changes.')}`, 12),

        page(html`
          <${Def}>${X('<b>Each path through the decisions is a different scenario.</b>', '<b>كل طريق بين القرارات هو scenario مختلف.</b>')}</${Def}>
          <${TB} cols="1fr 1fr" rows=${[[t('Main path', 'الطريق الأساسي'), t('Another one', 'طريق تاني')], ['Logon System', 'Logon System'], ['Receive Web Form', 'Receive Web Form'], ['Get Student Record', 'Get Student Record'], ['Display Current Student Data', '<b>Display Error Message</b>'], ['Enter Changes', ''], ['Validate Changes', ''], ['Update Student Record', ''], ['Create Change Student Journal Record', ''], ['Display Confirmation', '']]} />
          <${Talk} who="proc">${t('The scenario form tells only my happy day. The activity diagram also knows my bad days.', 'الفورم فيها يومي الحلو بس. أنا كمان عارف الوحش.')}</${Talk}>`, 12),

        page(html`
          <${H2}>${t('From a story to an activity diagram', 'من قصة لـ activity diagram')}</${H2}>
          <${Q2} s="A student requests a book. The system checks if it is available. If not, it displays a message. If yes, the system records the loan while the librarian hands over the book. Then the student takes the book." />
          <${OL} items=${A ? ['المشاركين = الـ <b>lanes</b>: الـ Student والـ System والـ Librarian.', 'اسأل: <b>إيه الأول؟ وإيه بعده؟</b> كل فعل مستطيل مدوّر في عمود اللي بيعمله.', 'كل <b>"لو"</b> معيّن، وسهم لكل إجابة وعليه guard.', 'كلمة <b>while</b> أو <b>at the same time</b> = parallel: الـ fork قبلهم والـ join بعدهم.', 'حط Start واحدة والـ End، واتأكد إن <b>كل طريق بيوصل للـ End</b>.'] : ['Participants = <b>lanes</b>: Student, System, Librarian.', 'Ask: <b>what happens first, what second?</b> Each verb is a rounded rectangle in the lane of the one who does it.', 'Each <b>"if"</b> is a diamond, one arrow for each answer with a guard.', '<b>"While", "at the same time"</b> = parallel: a fork before, a join after.', 'One Start and the End. Check that <b>every path reaches the End</b>.']} />
          <${Hand}>${t('our story. Draw it, then turn the page', 'القصة من عندنا. ارسمها وبعدها اقلب')}</${Hand}>`, 13),

        page(html`
          <${Lanes} heads=${['Student', 'System', 'Librarian']} rows=${[[[1], 's'], [['Request book'], 'a'], [['', 'Check availability'], 'a'], [['', 'available?'], 'd'], ['[Not available] → Display message → End', 'g'], ['[Available] ↓ fork', 'g'], [['', 1, 1], 'b'], [['', 'Record loan', 'Hand over book'], 'a'], [['', 1, 1], 'b'], [['Take book'], 'a'], [[1], 'e']]} />
          <${Box} kind="brain">${S('Which words of the story gave you the fork?', 'أنهي كلمة في القصة هي اللي جابت الـ fork؟')}
            <${Reveal} id="r-while">${S('"<b>while</b> the librarian hands over the book".', 'كلمة <b>while</b>:<span class="ltr">"while the librarian hands over the book"</span>')}</${Reveal}></${Box}>`, 13),

        page(html`
          <${H3}>${t('The same case, three views', 'نفس الـ case بتلات طرق')}</${H3}>
          <${TB} cols="70px 1fr 1fr 1fr" rows=${A ? [['', 'Use case diagram', 'Scenario', 'Activity diagram'], ['الشكل', 'رسمة', 'فورم من 3 أجزاء', 'رسمة في lanes'], ['بيغطي', 'الـ system كله', 'case واحدة'.replace('case واحدة', 'حالة واحدة (case)'), 'غالبًا case واحدة'], ['الناس', 'الـ actors بره المربع', 'الـ actor في الـ header', 'لكل واحد lane'], ['خطوات؟', 'لأ (إيه مش إزاي)', 'أيوه، مترقمة', 'أيوه، بأسهم'], ['قرارات؟', 'لأ', 'الـ main path بس', 'أيوه، معيّنات']] : [['', 'Use case diagram', 'Scenario', 'Activity diagram'], ['Form', 'drawing', 'form in 3 areas', 'drawing in lanes'], ['Covers', 'the whole system', 'one case', 'usually one case'], ['People', 'actors outside the box', 'actor in the header', 'one lane each'], ['Steps?', 'no (what, not how)', 'yes, numbered', 'yes, with arrows'], ['Decisions?', 'no', 'main path only', 'yes, diamonds']]} />
          ${S('Withdraw Cash is <b>one oval</b> in the first, <b>steps in words</b> in the second, <b>steps in lanes with two decisions</b> in the third.', 'الـ Withdraw Cash في الأولى <b>شكل واحد</b>، وفي التانية <b>خطوات بالكلام</b>، وفي التالتة <b>خطوات في lanes وفيها قرارين</b>.')}`, 13),

        page(html`
          <${H3}>${t('Read the key word, name the diagram', 'اقرا الكلمة وقول أنهي رسمة')}</${H3}>
          <${Sort} id="s-which" bins=${[['U', 'use case diagram'], ['S', 'scenario'], ['A', 'activity diagram']]} items=${A ? [['من غير تفاصيل: <code>without how</code>', 0], ['الـ <code>external actors</code>', 0], ['الـ <code>detailed steps of each case</code>', 1], ['الـ <code>header</code> والـ <code>footer</code>', 1], ['الـ <code>functions of the participants</code>', 2], ['الـ <code>lanes</code>', 2], ['الـ <code>decisions</code>', 2], ['الـ <code>parallel activities</code>', 2]] : [['"without how", "without details"', 0], ['"external actors"', 0], ['"detailed steps of each case"', 1], ['"header", "footer"', 1], ['"functions of the participants"', 2], ['"lanes"', 2], ['"decisions"', 2], ['"parallel"', 2]]} />`, 13),

        page(html`<${Box} kind="exam">${mq('x-steps8', /^The following UML diagram describes the detailed steps/)}</${Box}>`, 13),

        page(html`
          <${Fireside} sub=${t('Tonight: two drawings about one ATM', 'الليلة: رسمتين عن نفس الـ ATM')} />
          <${Chat} names=${['Use case', 'Activity']} lines=${A ? [[0, 'أنا بشوف الـ system كله في مربع واحد.'], [1, 'وأنا بدخل جوه case واحدة منهم.'], [0, 'عندي ناس بره، وكلمتين على كل شكل.'], [1, 'عندي عمود لكل واحد وكل اللي بيعمله.'], [0, 'لو الـ PIN غلط؟ دي مش شغلتي.'], [1, 'دي شغلتي أنا: معيّن وسهم للخطأ.'], [0, 'العميل بيفهمني في دقيقة.'], [1, 'والمبرمج بيكتب الكود مني.']] : [[0, 'I see the whole system in one box.'], [1, 'I go inside just one of your cases.'], [0, 'People outside, two words on each oval.'], [1, 'A lane for each one, with all he does.'], [0, 'A wrong PIN? Not my business.'], [1, 'Mine: a diamond and an error arrow.'], [0, 'A customer understands me in a minute.'], [1, 'And a programmer writes code from me.']]} />
          <${Hand}>${t('you need both, in this order', 'محتاج الاتنين، وبالترتيب ده')}</${Hand}>`, 13),

        page(html`
          <${Bullets} items=${A ? ['الـ UML من التصميم المبدئي لحد الكود، والترتيب مهم.', 'الترتيب:<span class="ltr">use case diagram, use case scenario, activity, sequence, communication, class</span>', 'الـ use case diagram: إيه من غير إزاي، والـ external actors.'.replace('diagram: إيه', 'diagram بيقول إيه'), 'الـ case المشتركة بتترسم مرة واحدة وعليها خطين.', 'الـ include السهم رايح للي جواها، والـ extend السهم رايح للي بيتزوّد عليها.', 'الـ scenario فيه header و steps و footer. والـ pre والـ post في الـ footer.', 'الـ activity diagram: أماكن الأخطاء، والمشاركين، والـ functions بتاعتهم.'.replace('diagram: أماكن', 'diagram بيحدد أماكن'), 'كل "لو" معيّن، وكل "في نفس الوقت" fork و join.'] : ['UML goes from the preliminary design till the coding, and the order is important.', 'Order: use case diagram, use case scenario, activity, sequence, communication, class.', 'Use case diagram: what to do without how, and external actors.', 'A shared case is drawn once with two lines.', 'include points to the included case, extend to the case being extended.', 'Scenario: header, steps, footer. Pre and postconditions are in the footer.', 'Activity diagram: locations of errors, participants, their functions.', 'Each "if" is a diamond; each "at the same time" is a fork and a join.']} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('You can draw a whole system now', 'دلوقتي تقدر ترسم system كامل')}</${H1}>
            <${P}>${t('Take one past story and draw it in 7 minutes.', 'خد قصة من الامتحانات وارسمها في 7 دقايق.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [8], t: Date.now() } }}>${t('Quiz on Lecture 8', 'كويز على المحاضرة 8')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 8, cardFocus: null }}>${t('Flashcards', 'كروت المراجعة')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 8, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
            <${Hand}>${t('next: objects that talk to each other', 'اللي جاي: objects بتكلم بعضها')}</${Hand}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
