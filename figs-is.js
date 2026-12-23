// Visuals for the Introduction to Information Systems notes (names 'is-…'), built on figs.js (window.FIGKIT).
// Every label and caption comes from the course material and the site's notes. build.mjs copies this file to data/; app.js loads it on demand.
(function(){ if (!document.getElementById('fis-accent')) { const s = document.createElement('style'); s.id = 'fis-accent'; s.textContent = '[data-fig^="is-"]{ --fig-k: var(--k-hci); --fig-s: var(--s-hci); }'; document.head.appendChild(s); } })();
/* ── part L1 ── */
/* ── part L1 ── */
// Information Systems visuals, Lecture 1 (data, information and information systems): the four scores that become information, the railway track of Figure 1.1, one report and its 11 characteristics,
// garbage in / garbage out, Figure 1.5 box by box, the laptop shop with movable numbers, the six-piece puzzle of Figure 1.4 (and which pieces are IT), Internet / intranet / extranet, personal / group / enterprise IS.
// Everything comes from the lecture's notes; examples and numbers of our own say so.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar, pop } = window.FIGKIT;
  const CSS = `
.isv1-svg{ display:block; width:100%; height:auto; max-width:440px !important; margin:0 auto; }
.isv1-svg text{ fill:var(--ink); font-family:var(--body); }
.isv1-svg text.isv1-mu{ fill:var(--graphite); } .isv1-svg text.isv1-k{ fill:var(--fig-k); font-weight:700; } .isv1-svg text.isv1-r{ fill:var(--pen); font-weight:700; }
.isv1-bx{ fill:var(--paper); stroke:var(--graphite); stroke-width:1.6; transition:fill .4s, stroke .4s; }
.isv1-bx.isv1-on{ fill:color-mix(in srgb, var(--fig-k) 24%, var(--paper)); stroke:var(--fig-k); stroke-width:2.8; }
.isv1-ln{ fill:none; stroke:var(--graphite); stroke-width:2.2; } .isv1-ln.isv1-on{ stroke:var(--fig-k); stroke-width:3.2; }
.isv1-w{ max-width:440px; margin:0 auto; color:var(--ink); }
.isv1-tf{ display:grid; gap:5px; }
.isv1-tf section{ border:1.6px solid var(--line); border-radius:9px; background:var(--paper); padding:6px 9px; transition:border-color .4s, box-shadow .4s; min-width:0; }
.isv1-tf section.isv1-on{ border-color:var(--fig-k); box-shadow:0 0 0 1.5px var(--fig-k); }
.isv1-tf h5{ margin:0 0 4px; font:800 .86rem/1.25 var(--body); color:var(--fig-k); }
.isv1-tf > i{ text-align:center; font-style:normal; line-height:.9; color:var(--graphite); }
.isv1-ch{ display:flex; flex-wrap:wrap; gap:4px; } .isv1-pr{ display:grid; grid-template-columns:1fr 1fr; gap:5px; }
.isv1-ch span{ border:1.3px solid var(--graphite); border-radius:6px; padding:2px 7px; font:600 .84rem/1.35 var(--body); transition:opacity .4s, background .4s; }
.isv1-ch span.isv1-x{ opacity:.35; text-decoration:line-through; } .isv1-ch span.isv1-y{ background:color-mix(in srgb, var(--fig-k) 24%, var(--paper)); border-color:var(--fig-k); }
.isv1-verb{ display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:4px; }
.isv1-verb b{ border-radius:6px; border:1.3px solid var(--line); text-align:center; font:700 .78rem/1.2 var(--body); padding:5px 1px; color:var(--graphite); transition:background .4s; } .isv1-verb b.isv1-on{ background:var(--fig-s); border-color:transparent; color:#fff; }
.isv1-calc{ margin:5px 0 0; text-align:center; font:700 .88rem/1.35 var(--body); min-height:1.4em; display:grid; place-items:center; }
.isv1-out{ margin:0; font:600 .9rem/1.35 var(--body); }
.isv1-pc{ transition:transform 1s cubic-bezier(.4,.1,.3,1), opacity .5s; }
.isv1-rep{ border:1.6px solid var(--graphite); border-radius:8px; background:var(--paper); overflow:hidden; }
.isv1-rep h5{ margin:0; padding:5px 9px; font:800 .86rem/1.25 var(--body); background:var(--fig-s); color:#fff; }
.isv1-rep button{ display:grid; grid-template-columns:82px minmax(0,1fr); gap:6px; width:100%; min-height:28px; padding:3px 8px; border:0; border-top:1px solid var(--line); background:transparent; color:var(--ink); font:500 .82rem/1.25 var(--body); text-align:left; align-items:center; cursor:pointer; }
.isv1-rep button b{ color:var(--fig-k); font-weight:800; } .isv1-rep button.isv1-x{ background:color-mix(in srgb, var(--pen) 14%, var(--paper)); } .isv1-rep button.isv1-x b, .isv1-rep button.isv1-x span{ color:var(--pen); font-weight:700; }
.isv1-gg{ display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:6px; }
.isv1-gg button{ min-height:44px; border-radius:8px; border:1.6px solid var(--graphite); background:var(--paper); color:var(--ink); font:800 1rem/1.15 var(--body); cursor:pointer; padding:4px 2px; } .isv1-gg button small{ display:block; font:500 .75rem/1.2 var(--body); color:var(--graphite); }
.isv1-gg button.isv1-x{ border-color:var(--pen); color:var(--pen); background:color-mix(in srgb, var(--pen) 12%, var(--paper)); }
.isv1-dn{ text-align:center; line-height:1; margin:5px 0; color:var(--graphite); }
.isv1-mach{ border-radius:9px; background:var(--fig-s); color:#fff; text-align:center; padding:8px; font:700 .88rem/1.35 var(--body); }
.isv1-res{ border:2px solid var(--ok); border-radius:9px; background:var(--paper); text-align:center; padding:7px; font:700 .95rem/1.35 var(--body); } .isv1-res.isv1-x{ border-color:var(--pen); } .isv1-res small{ display:block; font:500 .82rem/1.35 var(--body); }
@media (prefers-reduced-motion: reduce){ .isv1-pc, .isv1-bx, .isv1-tf section, .isv1-ch span{ transition:none; } }
.isv1-act{ display:grid; gap:4px; } .isv1-act > div{ display:grid; grid-template-columns:20px 76px minmax(0,1fr); gap:5px; align-items:center; border:1px solid var(--line); border-radius:8px; background:var(--paper); padding:5px 6px; font-size:.83rem; line-height:1.35; }
.isv1-act i{ font:800 .78rem/20px var(--body); width:20px; height:20px; border-radius:50%; background:var(--fig-s); color:#fff; text-align:center; } .isv1-act > div > b{ color:var(--fig-k); } .isv1-act .isv1-lo{ color:var(--pen); }
.isv1-rg{ display:grid; grid-template-columns:64px minmax(0,1fr) 36px; gap:8px; align-items:center; margin-top:6px; font-size:.85rem; } .isv1-rg input{ width:100%; margin:0; min-height:26px; accent-color:var(--fig-s); } .isv1-rg b{ text-align:right; }
.isv1-tabs{ display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:6px; margin-top:8px; }
.isv1-tabs button{ font:700 .84rem/1.2 var(--body); min-height:38px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; padding:4px 2px; } .isv1-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
`;
  if (!document.getElementById('isv1-css2')) { const s = document.createElement('style'); s.id = 'isv1-css2'; s.textContent = CSS; document.head.appendChild(s); }
  const Head = (x, y, r, on) => html`<path d="M-5 -8 L0 0 L5 -8" transform=${`translate(${x} ${y}) rotate(${r})`} className=${'isv1-ln' + (on ? ' isv1-on' : '')} strokeLinejoin="round" />`;

  /* ── section 1: raw facts, the transformation process, information, knowledge (the notes' four scores) ── */
  function Scores({ ar }) {
    const steps = [
      { en: '<b>Data: raw facts.</b> Four scores, mixed with two facts we added.', ar: 'الـ <b>data</b> حقايق خام. أربع درجات، وزودنا عليهم حاجتين زيادة.' },
      { en: '<b>Selecting:</b> we want the average, so keep only the four scores.', ar: 'أول حاجة <b>selecting</b>: عايزين المتوسط، يبقى ناخد الدرجات الأربعة بس.' },
      { en: '<b>Organizing:</b> put them in order.', ar: 'تاني حاجة <b>organizing</b>: نرتبهم.' },
      { en: '<b>Manipulating:</b> add the four scores and divide by 4.', ar: 'تالت حاجة <b>manipulating</b>: نجمع الأربعة ونقسم على 4.' },
      { en: '<b>Information:</b> facts organized so that they have <b>value beyond the facts themselves</b>.', ar: 'دي بقت <b>information</b>: حقايق اترتبت فبقى ليها <b>قيمة أكبر من الحقايق نفسها</b>.' },
      { en: '<b>Knowledge:</b> awareness and understanding of a set of information. The teacher sees that the class is weak in one topic. ‡', ar: 'الـ <b>knowledge</b> هي وعي وفهم للمعلومات. المدرس فهم إن الفصل ضعيف في حتة معينة. ‡' }
    ];
    const [i, ctl] = useSteps(steps.length, 3600);
    const F = ['35', 'Sun', '42', 'May', '29', '18'], ok = x => /^\d+$/.test(x);
    const mid = ['', '35   42   29   18', '18 < 29 < 35 < 42', '(35 + 42 + 29 + 18) / 4 = 124 / 4 = 31'][Math.min(i, 3)];
    return html`<figure className="fig"><div className="fig-stage"><div className="isv1-w isv1-tf" dir="ltr">
      <section className=${i === 0 ? 'isv1-on' : ''}><h5>Data</h5><div className="isv1-ch">${F.map(x => html`<span key=${x} className=${i < 1 ? '' : ok(x) ? 'isv1-y' : 'isv1-x'}>${x}</span>`)}</div></section><i aria-hidden="true">↓</i>
      <section className=${i > 0 && i < 4 ? 'isv1-on' : ''}><h5>Transformation process</h5><div className="isv1-verb">${['Selecting', 'Organizing', 'Manipulating'].map((v, j) => html`<b key=${v} className=${i === j + 1 ? 'isv1-on' : ''}>${v}</b>`)}</div><p className="isv1-calc" style=${{ whiteSpace: 'pre-wrap' }}>${mid || 'applying knowledge to the data'}</p></section><i aria-hidden="true">↓</i>
      <div className="isv1-pr"><section className=${i === 4 ? 'isv1-on' : ''}><h5>Information</h5><p className=${'isv1-out ' + pop(i >= 4)}>The average test score is 31.</p></section>
      <section className=${i === 5 ? 'isv1-on' : ''}><h5>Knowledge</h5><p className=${'isv1-out ' + pop(i >= 5)}>I know what to repeat. ‡</p></section></div></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 3: Figure 1.1, the same kind of pieces arranged in two ways ── */
  const along = (f, n) => { const M = 1200, P = Array.from({ length: M + 1 }, (_, k) => f(k / M)), L = [0]; for (let k = 1; k <= M; k++) L.push(L[k - 1] + Math.hypot(P[k][0] - P[k - 1][0], P[k][1] - P[k - 1][1]));
    return Array.from({ length: n }, (_, j) => { const d = (j + .5) / n * L[M]; let k = 1; while (L[k] < d) k++; const a = Math.atan2(P[k][1] - P[k - 1][1], P[k][0] - P[k - 1][0]) * 180 / Math.PI; return [P[k][0], P[k][1], a]; }); };
  const NA = 24, NB = 36;
  const oval = t => { const s = 110, r = 46, p = 2 * s + 2 * Math.PI * r; let d = t * p; if (d < s) return [110 + d, 44]; d -= s; if (d < Math.PI * r) return [220 + r * Math.sin(d / r), 90 - r * Math.cos(d / r)]; d -= Math.PI * r; if (d < s) return [220 - d, 136]; d -= s; return [110 - r * Math.sin(d / r), 90 + r * Math.cos(d / r)]; };
  const eight = t => { const u = 2 * Math.PI * t + Math.PI / 2; return [165 + 132 * Math.sin(u), 90 + 62 * Math.sin(2 * u)]; };
  const PA = along(oval, NA), PB = along(eight, NB);
  const PL = Array.from({ length: NB }, (_, j) => [34 + (j % 8) * 37.5, 46 + Math.floor(j / 8) * 38, (j * 67) % 180]);
  function Track({ ar }) {
    const steps = [
      { en: '<b>Pieces of rail track are like data.</b> One piece alone has little value. ‡', ar: 'حتت القضبان زي الـ <b>data</b>. الحتة لوحدها قيمتها قليلة. ‡' },
      { en: '<b>(a)</b> Arrange the pieces: they make one simple oval. The relationship between the pieces gives the value.', ar: 'في <b>(a)</b> رتبنا الحتت فعملت شكل بيضاوي بسيط. العلاقة بين الحتت هي اللي إدّتها قيمة.' },
      { en: '<b>(b)</b> Add new pieces, such as the tunnel, and arrange them another way: two loops, and a new value. ‡', ar: 'في <b>(b)</b> زودنا حتت جديدة زي النفق ورتبناهم بشكل تاني: لفتين، وقيمة جديدة. ‡' },
      { en: 'The caption of Figure 1.1: <b>defining and organizing relationships among data creates information</b>.', ar: 'المكتوب تحت شكل 1.1: <b>تحديد وتنظيم العلاقات بين الداتا هو اللي بيعمل معلومات</b>.' }
    ];
    const [i, ctl] = useSteps(4, 3600);
    const piece = j => { const p = i === 0 ? PL[j] : i === 1 ? (PA[j] || PL[j]) : PB[j], hide = j >= NA && i < 2; return html`<g key=${j} className="isv1-pc" style=${{ transform: `translate(${p[0]}px, ${p[1]}px) rotate(${p[2]}deg)`, opacity: hide ? 0 : 1 }}><rect x="-3" y="-11" width="6" height="22" rx="1" fill=${j >= NA ? 'var(--fig-k)' : 'color-mix(in srgb, var(--warn) 55%, var(--graphite))'} /><path d="M-11 -5H11M-11 5H11" stroke="var(--ink)" strokeWidth="2.2" /></g>`; };
    const top = Array.from({ length: NB }, (_, j) => j).filter(j => j < NB / 2 && Math.hypot(PB[j][0] - 165, PB[j][1] - 90) < 34);
    return html`<figure className="fig"><div className="fig-stage"><svg className="isv1-svg" viewBox="0 0 330 184" role="img" aria-label="Loose pieces of rail track, then one oval, then two loops with a tunnel where they cross">
      ${PB.map((_, j) => j).filter(j => !top.includes(j)).map(piece)}
      <g className=${pop(i >= 2)}><g transform=${`translate(165 90) rotate(-43)`}><rect x="-20" y="-20" width="40" height="40" rx="9" fill="color-mix(in srgb, var(--graphite) 55%, var(--paper))" stroke="var(--graphite)" strokeWidth="2" /></g></g>
      ${top.map(piece)}
      <text x="8" y="20" fontSize="16" className="isv1-k">${['loose pieces', '(a)', '(b)', '(b)'][i]}</text>${i >= 2 && html`<text x="165" y="176" textAnchor="middle" fontSize="15" className="isv1-mu">tunnel</text>`}</svg></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 4: one report, 11 characteristics; tap a line to spoil it (the report is ours, the definitions are Table 1.2) ── */
  const REP = [
    ['Accessible', 'Managers can open it', 'Locked for managers too', 'easily accessible by <b>authorized</b> users, in the right format and at the right time.', 'المصرح لهم يوصلوا ليها بسهولة، بالشكل الصح وفي الوقت الصح.'],
    ['Accurate', 'Laptops in stock: 13', 'Laptops in stock: 31', '<b>error free</b>. Here the digits were swapped.', 'مفيهاش أي غلط. وهنا الرقم اتكتب بالعكس.'],
    ['Complete', 'All 3 products are listed', 'The printers are missing', 'contains <b>all the important facts</b>.', 'فيها كل الحقايق المهمة، ومفيش حاجة مهمة ناقصة.'],
    ['Economical', 'Costs 200, saves 2,000', 'Costs 10,000, saves 2,000', 'balance the <b>value</b> of information with the <b>cost of producing it</b>.', 'لازم نوازن بين قيمة المعلومة وتكلفة إنتاجها.'],
    ['Flexible', 'Sales, production, finance', 'Fits one use only', 'can be used for <b>a variety of purposes</b>.', 'تنفع لأكتر من غرض: المبيعات والإنتاج والمالية.'],
    ['Relevant', 'About our own stock', 'About lumber prices', '<b>important to the decision maker</b>. Lumber prices might not be, for a computer chip manufacturer.', 'مهمة لصاحب القرار. أسعار الخشب مثلًا ممكن متهمش مصنع بيعمل chips.'],
    ['Reliable', 'From the stock count', 'A rumor, unknown source', 'can be <b>trusted</b> by users. It depends on the data-collection method or on the source.', 'تقدر تثق فيها. وده بيعتمد على طريقة جمع الداتا أو على المصدر.'],
    ['Secure', 'Strangers cannot open it', 'Anyone can open it', 'secure from access by <b>unauthorized</b> users.', 'محمية من أي حد مش مصرح له.'],
    ['Simple', '1 clear page', '200 pages of details', 'not overly complex. Too much information causes <b>information overload</b>.', 'مش معقدة. والمعلومات الكتير زيادة بتعمل information overload.'],
    ['Timely', 'Ready before the order', 'Arrives a week late', 'delivered <b>when it is needed</b>.', 'بتوصل في الوقت اللي محتاجينها فيه.'],
    ['Verifiable', 'Can be checked twice', 'No way to check it', 'you can <b>check it</b> to make sure it is correct, perhaps by checking many sources.', 'تقدر تراجعها وتتأكد إنها صح، ممكن من أكتر من مصدر.']];
  function Report({ ar }) {
    const [k, setK] = useState(null), r = k == null ? null : REP[k];
    return html`<figure className="fig"><div className="fig-stage"><div className="isv1-w isv1-rep" dir="ltr"><h5>Stock report (our example)</h5>${REP.map((x, j) => html`<button key=${j} className=${k === j ? 'isv1-x' : ''} aria-pressed=${String(k === j)} onClick=${() => setK(k === j ? null : j)}><b>${x[0]}</b><span>${x[k === j ? 2 : 1]}</span></button>`)}</div></div>
      <${Cap} en=${r ? '<b>' + r[0] + ':</b> ' + r[3] : 'Tap a line to spoil it and read the definition. <b>11</b> characteristics; "complex" is not one of them.'} ar=${r ? 'المعنى: ' + r[4] : 'اضغط على أي سطر عشان تخرّبه وتشوف المعنى. الصفات <b>11</b>، وكلمة complex مش منهم.'} showAr=${ar} /></figure>`;
  }

  /* ── section 4: garbage in, garbage out (our own three sales) ── */
  function Gigo({ ar }) {
    const S = [500, 300, 200], [bad, setBad] = useState([]), v = S.map((x, j) => bad.includes(j) ? x * 10 : x), sum = v.reduce((a, b) => a + b, 0), f = n => n.toLocaleString('en-US');
    return html`<figure className="fig"><div className="fig-stage"><div className="isv1-w" dir="ltr">
      <div className="isv1-gg">${v.map((x, j) => html`<button key=${j} className=${bad.includes(j) ? 'isv1-x' : ''} aria-pressed=${String(bad.includes(j))} onClick=${() => setBad(bad.includes(j) ? bad.filter(y => y !== j) : bad.concat(j))}>${f(x)}<small>${bad.includes(j) ? 'real: ' + f(S[j]) : 'Sale ' + (j + 1)}</small></button>`)}</div>
      <p className="isv1-dn" aria-hidden="true">↓</p><div className="isv1-mach">The program adds the sales.<br/>It works correctly ✓</div><p className="isv1-dn" aria-hidden="true">↓</p>
      <div className=${'isv1-res' + (bad.length ? ' isv1-x' : '')}>Total sales: ${f(sum)} pounds<small>${bad.length ? 'Garbage out: the real total is 1,000' : 'Accurate information'}</small></div></div></div>
      <${Cap} en=${bad.length ? '<b>GIGO:</b> inaccurate data goes into the transformation process, so inaccurate information comes out. The program has no error.' : 'Three sales of one day (our example). Tap a number to type an extra zero by mistake.'} ar=${bad.length ? 'مصطلح <b>GIGO</b>: دخلت داتا غلط فطلعت معلومات غلط، مع إن البرنامج نفسه سليم.' : 'تلات مبيعات في يوم واحد (مثال من عندنا). اضغط على رقم عشان تكتب فيه صفر زيادة بالغلط.'} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => setBad([])}>↻ Reset</button></div></figure>`;
  }

  /* ── section 6: Figure 1.5 box by box, with the storage box the question needs ── */
  function Fig15({ ar }) {
    const steps = [
      { en: '<b>1. Input:</b> the activity of gathering and capturing raw data.', ar: 'أول نشاط <b>Input</b>: جمع والتقاط الداتا الخام.' },
      { en: '<b>2. Processing:</b> converting data into useful outputs.', ar: 'تاني نشاط <b>Processing</b>: تحويل الداتا لمخرجات مفيدة.' },
      { en: '<b>3. Storage:</b> keeping data in an organized manner. The slide figure has no storage box; add it when five activities are asked. ‡', ar: 'تالت نشاط <b>Storage</b>: حفظ الداتا بشكل منظم. رسمة الـ slide مفيهاش المربع ده، زوّده لو السؤال طالب خمس أنشطة. ‡' },
      { en: '<b>4. Output:</b> production of useful information, usually documents and reports.', ar: 'رابع نشاط <b>Output</b>: إنتاج معلومات مفيدة، غالبًا مستندات وتقارير.' },
      { en: '<b>5. Feedback:</b> information from the system used to make changes to <b>input or processing</b>. Draw <b>two</b> arrow heads.', ar: 'خامس نشاط <b>Feedback</b>: معلومات من السيستم بنغيّر بيها الـ <b>input أو الـ processing</b>. ارسم السهم داخل على <b>الاتنين</b>.' },
      { en: 'Caption of Figure 1.5: "Feedback is <b>critical</b> to the successful operation of a system."', ar: 'المكتوب تحت شكل 1.5: الـ feedback <b>حاسم</b> لنجاح تشغيل السيستم.' }
    ];
    const [i, ctl] = useSteps(steps.length, 3200), fb = i >= 4;
    const bx = (x, w, j, s) => html`<g className=${pop(i >= j)}><rect x=${x} y="66" width=${w} height="50" rx="6" className=${'isv1-bx' + (i === j ? ' isv1-on' : '')} /><text x=${x + w / 2} y="96" textAnchor="middle" fontSize="16" fontWeight="700">${s}</text></g>`;
    return html`<figure className="fig"><div className="fig-stage"><svg className="isv1-svg" viewBox="0 0 330 206" role="img" aria-label="Input to Processing to Output; Storage under Processing; the feedback arrow goes from Output back to Input and to Processing">
      ${bx(4, 76, 0, 'Input')}${bx(112, 106, 1, 'Processing')}${bx(250, 76, 3, 'Output')}
      <g className=${pop(i >= 1)}><path d="M80 91H108" className="isv1-ln" />${Head(110, 91, -90)}</g><g className=${pop(i >= 3)}><path d="M218 91H246" className="isv1-ln" />${Head(248, 91, -90)}</g>
      <g className=${pop(i >= 2)}><path d="M165 120V146" className="isv1-ln" />${Head(165, 117, 180)}${Head(165, 149, 0)}<path d="M112 160V190C112 202 218 202 218 190V160" className=${'isv1-bx' + (i === 2 ? ' isv1-on' : '')} /><ellipse cx="165" cy="160" rx="53" ry="9" className=${'isv1-bx' + (i === 2 ? ' isv1-on' : '')} /><text x="165" y="188" textAnchor="middle" fontSize="16" fontWeight="700">Storage</text></g>
      <g className=${pop(fb)}><path d="M288 64V32H42V60M165 32V60" className="isv1-ln isv1-on" />${Head(42, 64, 0, 1)}${Head(165, 64, 0, 1)}<text x="165" y="22" textAnchor="middle" fontSize="17" className="isv1-k">Feedback</text></g></svg></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 7: the shop, the five activities with numbers that move (price, 10% and 15 in stock are the notes' example; the minimum of 5 is ours) ── */
  function Shop({ ar }) {
    const [q, setQ] = useState(2), [d, setD] = useState(10), f = n => n.toLocaleString('en-US');
    const tot = q * 20000, off = tot * d / 100, left = 15 - q, low = left < 5;
    const R = [['Input', html`${q} laptop${q > 1 ? 's' : ''}, 20,000 pounds each`], ['Processing', html`${q} × 20,000 = ${f(tot)}<br/>Discount − ${f(off)}<br/>To pay: <b>${f(tot - off)}</b><br/>Stock: 15 − ${q} = <b>${left}</b>`], ['Storage', html`Sale, payment, stock ${left}`], ['Output', html`Receipt and stock report`], ['Feedback', low ? html`<b className="isv1-lo">${left} left, minimum 5: order new stock</b>` : html`${left} left, minimum 5: no order now`]];
    return html`<figure className="fig"><div className="fig-stage"><div className="isv1-w" dir="ltr"><div className="isv1-act">${R.map((r, j) => html`<div key=${j}><i>${j + 1}</i><b>${r[0]}</b><span>${r[1]}</span></div>`)}</div>
      <label className="isv1-rg"><span>Quantity</span><input type="range" min="1" max="15" value=${q} onInput=${e => setQ(+e.target.value)} onChange=${() => {}} aria-label="Quantity" /><b>${q}</b></label>
      <label className="isv1-rg"><span>Discount</span><input type="range" min="0" max="30" step="5" value=${d} onInput=${e => setD(+e.target.value)} onChange=${() => {}} aria-label="Discount in percent" /><b>${d}%</b></label></div></div>
      <${Cap} en=${low ? '<b>Feedback:</b> the report makes the manager order new stock, so the next input changes.' : 'Move the numbers. (The minimum of 5 is ours.)'} ar=${low ? 'هنا الـ <b>feedback</b> اشتغل: التقرير خلّى المدير يطلب بضاعة، فالـ input اللي بعده هيتغير.' : 'حرّك الأرقام وشوف. (الحد الأدنى 5 من عندنا.)'} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => { setQ(2); setD(10); }}>↻ Reset</button></div></figure>`;
  }

  /* ── section 10: Figure 1.4 as a jigsaw; the last step (section 13) shows which pieces are IT ── */
  function Puzzle({ ar }) {
    const steps = [
      { en: '<b>Hardware:</b> computer equipment used to perform input, processing, and output activities.', ar: 'الـ <b>Hardware</b>: الأجهزة اللي بتعمل الـ input والـ processing والـ output.' },
      { en: '<b>Software:</b> the computer programs that govern the operation of the computer.', ar: 'الـ <b>Software</b>: البرامج اللي بتتحكم في شغل الكمبيوتر.' },
      { en: '<b>Databases:</b> organized collection of facts and information, typically two or more related data files.', ar: 'الـ <b>Databases</b>: مجموعة منظمة من الحقايق والمعلومات، غالبًا ملفين مرتبطين أو أكتر.' },
      { en: '<b>Telecommunications:</b> the electronic transmission of signals for communications.', ar: 'الـ <b>Telecommunications</b>: نقل الإشارات إلكترونيًا عشان التواصل.' },
      { en: '<b>People:</b> the most important element in most computer-based information systems.', ar: 'الـ <b>People</b>: أهم عنصر في معظم الـ CBIS.' },
      { en: '<b>Procedures:</b> strategies, policies, methods, and rules for using the CBIS.', ar: 'الـ <b>Procedures</b>: الاستراتيجيات والسياسات والطرق والقواعد لاستخدام الـ CBIS.' },
      { en: 'Six pieces, one <b>CBIS</b>. If one piece is missing, the system is not complete.', ar: 'الست قطع مع بعض هما الـ <b>CBIS</b>. لو قطعة ناقصة، السيستم مش كامل.' },
      { en: '<b>IT</b> is only the four technology pieces. The <b>IS</b> adds people and procedures. ‡', ar: 'الـ <b>IT</b> هي قطع التكنولوجيا الأربعة بس. والـ <b>IS</b> بيزود الناس والإجراءات. ‡' }
    ];
    const [i, ctl] = useSteps(steps.length, 2800);
    // order of the steps -> place in the picture (2 columns, 3 rows)
    const N = [['Hardware', 0, 0], ['Software', 0, 1], ['Databases', 0, 2], ['Telecommunications', 1, 1], ['People', 1, 0], ['Procedures', 1, 2]];
    const W = 158, H = 66, r = 9;
    const shape = (c, w) => { const x = c * W, y = w * H, mx = x + W / 2, my = y + H / 2; // left pieces have a tab on the right edge, upper pieces a tab on the bottom edge
      let p = `M${x} ${y}`; p += w > 0 ? `H${mx - r}A${r} ${r} 0 0 0 ${mx + r} ${y}H${x + W}` : `H${x + W}`;
      p += c === 0 ? `V${my - r}A${r} ${r} 0 0 1 ${x + W} ${my + r}V${y + H}` : `V${y + H}`;
      p += w < 2 ? `H${mx + r}A${r} ${r} 0 0 1 ${mx - r} ${y + H}H${x}` : `H${x}`;
      p += c === 1 ? `V${my + r}A${r} ${r} 0 0 0 ${x} ${my - r}V${y}` : `V${y}`; return p + 'Z'; };
    return html`<figure className="fig"><div className="fig-stage"><svg className="isv1-svg" viewBox="-6 -8 328 216" role="img" aria-label="Six puzzle pieces: hardware, people, software, telecommunications, databases, procedures">
      ${N.map(([n, c, w], j) => { const here = i >= j, tech = j < 4, on = i === j || i === 6 || (i === 7 && tech); return html`<g key=${n} className="isv1-pc" style=${{ opacity: here ? 1 : .16, transform: here ? 'none' : `translate(${c ? 6 : -6}px, ${(w - 1) * 6}px)`, cursor: 'pointer' }} onClick=${() => ctl.go(j)}><path d=${shape(c, w)} className=${'isv1-bx' + (on ? ' isv1-on' : '')} strokeLinejoin="round" />
        <text x=${c * W + W / 2 + (n.length > 12 ? 5 : 0)} y=${w * H + (i === 7 ? 34 : 42)} textAnchor="middle" fontSize=${n.length > 12 ? 15 : 17} fontWeight="700">${n}</text>${i === 7 && html`<text x=${c * W + W / 2} y=${w * H + 53} textAnchor="middle" fontSize="15" className=${tech ? 'isv1-k' : 'isv1-mu'}>${tech ? 'IT' : 'IS only'}</text>`}</g>`; })}</svg></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 11: who gets where (the files and the stock level are the notes' examples) ── */
  const Man = (x, y, on) => html`<g transform=${`translate(${x} ${y})`} fill=${on ? 'var(--fig-k)' : 'var(--graphite)'}><circle cx="0" cy="-9" r="7" /><path d="M-12 14C-12 -1 12 -1 12 14Z" /></g>`;
  function Nets({ ar }) {
    const [k, setK] = useState(0);
    const W = [
      ['Employee', '<b>Intranet:</b> an <b>internal</b> network that allows people <b>within</b> an organization to exchange information and work on projects.', 'الـ <b>Intranet</b> شبكة <b>داخلية</b>: الناس <b>اللي جوه</b> المؤسسة بيتبادلوا معلومات ويشتغلوا على المشاريع.'],
      ['Supplier', '<b>Extranet:</b> allows <b>selected outsiders</b>, such as business partners and customers, to access <b>authorized resources</b> of the intranet.', 'الـ <b>Extranet</b>: <b>ناس مختارة من بره</b> زي الشركاء والعملا، بيوصلوا <b>للمصرح بيه بس</b> من الـ intranet.'],
      ['Anyone', '<b>Internet:</b> the world\'s largest computer network, thousands of interconnected networks. It does not open the intranet.', 'الـ <b>Internet</b> أكبر شبكة في العالم، آلاف الشبكات المتوصلة ببعض. بس ده مش معناه إنه يدخل الـ intranet.']];
    const box = (y, s, on) => html`<rect x="196" y=${y} width="118" height="34" rx="6" className=${'isv1-bx' + (on ? ' isv1-on' : '')} /><text x="255" y=${y + 22} textAnchor="middle" fontSize="15" fontWeight="600">${s}</text>`;
    const X = (x, y) => html`<path d=${`M${x - 7} ${y - 7}L${x + 7} ${y + 7}M${x + 7} ${y - 7}L${x - 7} ${y + 7}`} stroke="var(--pen)" strokeWidth="3.6" strokeLinecap="round" />`;
    return html`<figure className="fig"><div className="fig-stage"><svg className="isv1-svg" viewBox="0 0 330 214" role="img" aria-label="A company network inside the Internet: an employee reaches everything, a supplier only the stock level, anyone else nothing">
      <rect x="2" y="2" width="326" height="210" rx="12" fill="none" stroke="var(--graphite)" strokeWidth="1.6" strokeDasharray="6 5" /><text x="12" y="22" fontSize="16" className=${k === 2 ? 'isv1-k' : 'isv1-mu'}>Internet</text>
      <rect x="112" y="32" width="210" height="172" rx="10" className=${'isv1-bx' + (k === 0 ? ' isv1-on' : '')} /><text x="124" y="52" fontSize="16" className=${k === 0 ? 'isv1-k' : 'isv1-mu'}>Intranet of the company</text>
      ${box(62, 'Internal news', k === 0)}${box(108, 'Project files', k === 0)}${box(158, 'Stock level', k < 2)}
      ${Man(146, 104, k === 0)}<text x="115" y="140" fontSize="14.5" fontWeight="600">Employee</text>${Man(38, 164, k === 1)}<text x="8" y="196" fontSize="14.5" fontWeight="600">Supplier</text>${Man(38, 66, k === 2)}<text x="10" y="98" fontSize="14.5" fontWeight="600">Anyone</text>
      ${k === 0 && html`<g><path d="M164 98L189 83M166 108L188 121M165 114C184 122 184 140 189 162" className="isv1-ln isv1-on" />${Head(193, 79, -125, 1)}${Head(194, 124, -70, 1)}${Head(192, 170, -20, 1)}</g>`}
      ${k === 1 && html`<g><path d="M56 175H190" className="isv1-ln isv1-on" />${Head(194, 175, -90, 1)}<text x="124" y="167" fontSize="15" className="isv1-k">Extranet</text></g>`}
      ${k === 2 && html`<g><path d="M56 66H98" className="isv1-ln isv1-on" />${X(112, 66)}</g>`}</svg>
      <div className="isv1-w isv1-tabs" dir="ltr" role="group" aria-label="Who is trying to get in">${W.map((w, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${w[0]}</button>`)}</div></div>
      <${Cap} en=${W[k][1]} ar=${W[k][2]} showAr=${ar} /></figure>`;
  }

  /* ── section 12: the circle gets wider ── */
  function Types({ ar }) {
    const steps = [
      { en: '<b>Personal IS:</b> improves the <b>productivity of individual users</b>.', ar: 'الـ <b>Personal IS</b> بيحسّن <b>إنتاجية المستخدم الواحد</b>.' },
      { en: '<b>Group IS:</b> improves communications and supports <b>collaboration among members of a workgroup</b>.', ar: 'الـ <b>Group IS</b> بيحسّن التواصل وبيدعم <b>التعاون بين أفراد الفريق</b>.' },
      { en: '<b>Enterprise IS:</b> defines <b>structured interactions</b> among the organization\'s own employees and/or external customers, suppliers, government agencies, etc.', ar: 'الـ <b>Enterprise IS</b> بيحدد <b>تعاملات منظمة</b> بين موظفين المؤسسة، أو مع اللي بره: عملا وموردين وجهات حكومية.' }
    ];
    const [i, ctl] = useSteps(3, 3800), out = [[54, 40, 'Customers'], [276, 40, 'Suppliers'], [165, 226, 'Government agencies']];
    return html`<figure className="fig"><div className="fig-stage"><svg className="isv1-svg" viewBox="0 0 330 236" role="img" aria-label="One user, then a team, then the whole organization with outside parties">
      <g className=${pop(i >= 2)}><rect x="64" y="54" width="202" height="142" rx="12" className=${'isv1-bx' + (i === 2 ? ' isv1-on' : '')} /><path d="M54 46L74 60M276 46L256 60M165 210V197" className="isv1-ln isv1-on" />${out.map(o => html`<text key=${o[2]} x=${o[0]} y=${o[1]} textAnchor="middle" fontSize="15.5" fontWeight="600">${o[2]}</text>`)}</g>
      <g className=${pop(i >= 1)}><circle cx="165" cy="125" r="62" className=${'isv1-bx' + (i === 1 ? ' isv1-on' : '')} /><path d="M165 125L124 125M165 125L206 125M165 125L165 82" className="isv1-ln" />${Man(122, 124, i >= 1)}${Man(208, 124, i >= 1)}${Man(165, 84, i >= 1)}</g>
      <circle cx="165" cy="134" r="22" className=${'isv1-bx' + (i === 0 ? ' isv1-on' : '')} />${Man(165, 134, true)}
      <text x="165" y="18" textAnchor="middle" fontSize="17" className="isv1-k">${['Personal: one user', 'Group: one team', 'Enterprise'][i]}</text></svg></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'is-scores': Scores, 'is-track': Track, 'is-report': Report, 'is-gigo': Gigo, 'is-fig15': Fig15, 'is-shop': Shop, 'is-puzzle': Puzzle, 'is-nets': Nets, 'is-types': Types });
})();

/* ── part L2 ── */
// Information Systems visuals, Lecture 2: the pyramid and the timeline of business information systems, who trades with whom (e-commerce), the e-business figure, a payroll TPS with sliders,
// the MIS around its common database, the DSS diagram and a DSS run on the branch example, and the systems development figure. Everything comes from the lecture's notes; our own examples say so.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar, pop } = window.FIGKIT;
  const CSS = `
.isv2-svg{ display:block; width:100%; height:auto; max-width:460px !important; margin:0 auto; }
.isv2-svg text{ fill:var(--ink); font-family:var(--body); }
.isv2-svg text.isv2-mu{ fill:var(--graphite); } .isv2-svg text.isv2-k{ fill:var(--fig-k); font-weight:700; }
.isv2-bx{ fill:var(--paper); stroke:var(--graphite); stroke-width:1.5; transition:fill .4s, stroke .4s; }
.isv2-bx.isv2-on{ fill:color-mix(in srgb, var(--fig-k) 24%, var(--paper)); stroke:var(--fig-k); stroke-width:2.6; }
.isv2-ln{ fill:none; stroke:var(--graphite); stroke-width:2; stroke-linejoin:round; stroke-linecap:round; } .isv2-ln.isv2-on{ stroke:var(--fig-k); stroke-width:3; }
.isv2-halo text{ paint-order:stroke; stroke:var(--paper); stroke-width:7px; stroke-linejoin:round; }
.isv2-w{ max-width:460px; margin:0 auto; color:var(--ink); }
.isv2-pick{ display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:6px; margin:0 0 8px; }
.isv2-pick p{ grid-column:1 / -1; margin:0; font-weight:700; font-size:.86rem; line-height:1.3; }
.isv2-pick button{ font:700 .82rem/1.2 var(--body); min-height:38px; padding:5px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.isv2-pick button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.isv2-card{ border:1.5px solid var(--fig-k); border-radius:9px; background:var(--paper); padding:8px 10px; margin-top:8px; font-size:.88rem; line-height:1.4; }
.isv2-card b.isv2-t{ display:block; font-size:1.02rem; color:var(--fig-k); }
.isv2-rg{ display:grid; grid-template-columns:1fr auto; gap:2px 10px; align-items:center; margin:10px 0 0; font-size:.86rem; line-height:1.3; }
.isv2-rg input{ grid-column:1 / -1; width:100%; margin:0; min-height:28px; accent-color:var(--fig-s); }
.isv2-rg b{ white-space:nowrap; }
.isv2-st{ display:grid; gap:5px; }
.isv2-st > div{ display:grid; grid-template-columns:26px minmax(0,1fr); gap:8px; align-items:start; border:1px solid var(--line); border-radius:9px; background:var(--paper); padding:6px 9px; font-size:.86rem; line-height:1.35; }
.isv2-st > div > i{ font:800 .82rem/24px var(--body); width:24px; height:24px; border-radius:50%; text-align:center; background:var(--fig-s); color:#fff; }
.isv2-st b{ color:var(--fig-k); }
@media (prefers-reduced-motion: reduce){ .isv2-bx{ transition:none; } }
`;
  if (!document.getElementById('isv2-css')) { const s = document.createElement('style'); s.id = 'isv2-css'; s.textContent = CSS; document.head.appendChild(s); }
  const on = b => b ? ' isv2-on' : '';
  // an arrow from (a,b) to (c,d); two: a head at both ends
  const Arr = (a, b, c, d, o, two) => {
    const g = Math.atan2(d - b, c - a), h = (x, y, r) => `M${(x - 8 * Math.cos(r - .5)).toFixed(1)} ${(y - 8 * Math.sin(r - .5)).toFixed(1)}L${x} ${y}L${(x - 8 * Math.cos(r + .5)).toFixed(1)} ${(y - 8 * Math.sin(r + .5)).toFixed(1)}`;
    return html`<path className=${'isv2-ln' + on(o)} d=${`M${a} ${b}L${c} ${d}` + h(c, d, g) + (two ? h(a, b, g + Math.PI) : '')} />`;
  };
  const Lines = (x, y, l, k) => l.map((s, j) => html`<text key=${j} x=${x} y=${y + (j - (l.length - 1) / 2) * 16.5 + 5} textAnchor="middle" fontSize="14.5" fontWeight="600" className=${k || ''}>${s}</text>`);

  /* ── section 0: the pyramid ── */
  function Pyramid({ ar }) {
    const steps = [
      { en: '<b>Base:</b> enterprise systems, e-commerce and m-commerce. The enterprise systems of the lecture are the TPS and the ERP.', ar: 'القاعدة فيها <b>أنظمة المؤسسة</b> والتجارة الإلكترونية والموبايل. وأنظمة المؤسسة في المحاضرة هي الـ TPS والـ ERP.' },
      { en: '<b>Middle:</b> management information systems and decision support systems.', ar: 'الوسط فيه الـ <b>MIS</b> والـ <b>DSS</b>.' },
      { en: '<b>Top:</b> knowledge management and special-purpose business information systems, such as virtual reality.', ar: 'القمة فيها <b>إدارة المعرفة</b> والأنظمة الخاصة، زي الـ virtual reality.' },
      { en: 'The dashed lines cut through all the levels: these systems are <b>often integrated in one product</b> and can be <b>delivered by the same software package</b>.', ar: 'الخطوط المتقطعة ماشية في كل المستويات: الأنظمة دي غالبًا <b>متجمعة في منتج واحد</b>، وممكن تيجي في <b>نفس الـ software package</b>.' }
    ];
    const [i, ctl] = useSteps(steps.length, 3200);
    const w = y => 155 * (y - 6) / 232, tier = (y0, y1) => `M${165 - w(y0)} ${y0}H${165 + w(y0)}L${165 + w(y1)} ${y1}H${165 - w(y1)}Z`;
    return html`<figure className="fig"><div className="fig-stage"><svg className="isv2-svg" viewBox="0 0 330 246" role="img" aria-label="Pyramid: enterprise systems with e- and m-commerce at the base, MIS and DSS in the middle, knowledge management and special-purpose systems at the top">
      ${[[184, 238], [130, 180], [6, 126]].map(([a, b], j) => html`<g key=${j}>
        <path d=${tier(a, b)} className=${'isv2-bx ' + pop(i >= j) + on(i === j)} />${j === 2 && html`<path d="M165 6L62 238M165 6V238M165 6L268 238" className=${'isv2-ln isv2-on ' + pop(i >= 3)} strokeDasharray="6 6" />`}</g>`)}
      ${[[211, ['Enterprise systems', 'E-commerce and m-commerce']], [156, ['Management info', 'and decision support']], [92, ['Knowledge', 'management', 'and special-', 'purpose']]].map(([y, l], j) => html`<g key=${'t' + j} className=${(i === 3 ? 'isv2-halo ' : '') + pop(i >= j)}>${Lines(165, y, l)}</g>`)}</svg></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 0: the timeline, Figure 1.6 ── */
  function Timeline({ ar }) {
    const steps = [
      { en: '<b>1950s: TPS.</b> First, computers recorded transactions.', ar: 'الخمسينات: الـ <b>TPS</b>. البداية كانت تسجيل المعاملات.' },
      { en: '<b>1960s: MIS.</b> Then the recorded data gave routine information to managers.', ar: 'الستينات: الـ <b>MIS</b>. بعد كده الداتا المتسجلة بقت معلومات روتينية للمديرين.' },
      { en: '<b>Between the 1970s and the 1980s: DSS.</b> Then came support for a specific problem.', ar: 'بين السبعينات والتمانينات: الـ <b>DSS</b>. بعد كده جه الدعم لقرار في مشكلة معينة.' },
      { en: '<b>1990s to 2000 and beyond:</b> specialized business information systems and electronic and mobile commerce.', ar: 'من التسعينات لحد بعد سنة 2000: <b>الأنظمة المتخصصة</b> والتجارة الإلكترونية والموبايل.' }
    ];
    const [i, ctl] = useSteps(steps.length, 3000), X = [28, 80, 159, 262];
    return html`<figure className="fig"><div className="fig-stage"><svg className="isv2-svg" viewBox="0 0 330 142" role="img" aria-label="Timeline: TPS 1950s, MIS 1960s, DSS between the 1970s and 1980s, specialized systems and electronic and mobile commerce from the 1990s to 2000 and beyond">
      <path d="M8 96H308V88L326 103L308 118V110H8Z" fill="color-mix(in srgb, var(--fig-k) 30%, var(--paper))" stroke="var(--fig-k)" strokeWidth="1.5" strokeLinejoin="round" />
      ${['1950s', '1960s', '1970s', '1980s', '1990s', '2000+'].map((s, j) => html`<text key=${j} x=${28 + j * 53} y="136" textAnchor="middle" fontSize="14.5" className="isv2-mu">${s}</text>`)}
      ${['TPS', 'MIS', 'DSS'].map((s, j) => html`<g key=${j} className=${pop(i >= j)}><path d=${`M${X[j]} 74V92`} className=${'isv2-ln' + on(i === j)} /><rect x=${X[j] - 23} y="46" width="46" height="28" rx="6" className=${'isv2-bx' + on(i === j)} /><text x=${X[j]} y="65" textAnchor="middle" fontSize="15" fontWeight="700">${s}</text></g>`)}
      <g className=${pop(i >= 3)}><path d="M262 74V92" className=${'isv2-ln' + on(i === 3)} /><rect x="198" y="4" width="128" height="70" rx="6" className=${'isv2-bx' + on(i === 3)} />${Lines(262, 39, ['Specialized', 'systems, e- and', 'm-commerce'])}</g></svg></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 1: who trades with whom ── */
  const PT = [['Company', 'شركة'], ['Consumer', 'مستهلك'], ['Public sector', 'قطاع حكومي']];
  const EC = {
    '0-0': ['B2B', 'Business-to-business, between companies.', 'A car factory orders tires from a tire company online.', 'شركة مع شركة: مصنع عربيات بيطلب كاوتش من شركة كاوتش أونلاين.'],
    '0-1': ['B2C', 'Business-to-consumer, between companies and consumers.', "You buy shoes from a store's website.", 'شركة مع مستهلك: إنت بتشتري جزمة من موقع المحل.'],
    '1-1': ['C2C', 'Consumer-to-consumer, between consumers and other consumers.', 'You sell your old bicycle to a person through an online marketplace.', 'مستهلك مع مستهلك: بتبيع عجلتك القديمة لشخص على موقع. وتفضل C2C حتى لو الموقع بتاع شركة تالتة.'],
    '0-2': ['No short name on the slide', 'Between business and the public sector.', 'A company pays its taxes on a government website.', 'شركة مع القطاع الحكومي: شركة بتدفع ضرايبها على موقع حكومي. السلايد مش كاتبة اختصار للحالة دي.'],
    '1-2': ['No short name on the slide', 'Between consumers and the public sector.', 'You renew your driving licence on a government website.', 'مستهلك مع القطاع الحكومي: بتجدد رخصتك على موقع حكومي. السلايد مش كاتبة اختصار للحالة دي.'],
    '2-2': ['Not in the lecture', 'The slide lists five cases, and this pair is not one of them.', 'Change one of the two sides.', 'الحالة دي مش من الخمسة اللي في السلايد. غيّر طرف من الاتنين.']
  };
  const Party = ({ k, x }) => html`<g transform=${`translate(${x} 0)`}>${k === 0 ? html`<path d="M-26 62V30l17-11v11l17-11v11l17-11V62Z" fill="color-mix(in srgb, var(--fig-k) 24%, var(--paper))" stroke="var(--fig-k)" strokeWidth="2" strokeLinejoin="round" /><path d="M-16 42h8v8h-8zM-3 42h8v8h-8zM10 42h8v8h-8z" fill="var(--fig-k)" />`
    : k === 1 ? html`<circle cx="0" cy="26" r="11" fill="color-mix(in srgb, var(--fig-k) 24%, var(--paper))" stroke="var(--fig-k)" strokeWidth="2" /><path d="M-21 62c0-14 9-21 21-21s21 7 21 21Z" fill="color-mix(in srgb, var(--fig-k) 24%, var(--paper))" stroke="var(--fig-k)" strokeWidth="2" strokeLinejoin="round" />`
      : html`<path d="M-27 31L0 15L27 31ZM-27 62V55H27V62Z" fill="color-mix(in srgb, var(--fig-k) 24%, var(--paper))" stroke="var(--fig-k)" strokeWidth="2" strokeLinejoin="round" /><path d="M-19 33V54M-6 33V54M6 33V54M19 33V54" stroke="var(--fig-k)" strokeWidth="4" />`}
    <text x="0" y="82" textAnchor="middle" fontSize="15" fontWeight="600">${PT[k][0]}</text></g>`;
  function Ecom({ ar }) {
    const [a, setA] = useState(0), [b, setB] = useState(1), r = EC[Math.min(a, b) + '-' + Math.max(a, b)], bad = a === 2 && b === 2;
    const row = (v, set, h) => html`<div className="isv2-pick" role="group" aria-label=${h}><p>${h}</p>${PT.map((p, j) => html`<button key=${j} aria-pressed=${String(v === j)} onClick=${() => set(j)}>${p[0]}</button>`)}</div>`;
    return html`<figure className="fig"><div className="fig-stage"><div className="isv2-w" dir="ltr">${row(a, setA, 'One side of the deal')}${row(b, setB, 'The other side')}</div>
      <svg className="isv2-svg" viewBox="0 0 320 90" role="img" aria-label=${PT[a][0] + ' and ' + PT[b][0]}><${Party} k=${a} x=${54} /><${Party} k=${b} x=${266} />
        ${Arr(96, 42, 224, 42, !bad, true)}<text x="160" y="31" textAnchor="middle" fontSize="15" className="isv2-mu">executed</text><text x="160" y="62" textAnchor="middle" fontSize="15" className="isv2-mu">electronically</text></svg>
      <div className="isv2-w isv2-card" dir="ltr"><b className="isv2-t">${r[0]}</b>${r[1]}<br/>${bad ? '' : 'Our example: '}${r[2]}</div></div>
      <${Cap} en="<b>E-commerce:</b> any business transaction executed electronically between these parties. Try the <b>five</b> cases." ar=${r[3]} showAr=${ar} /></figure>`;
  }

  /* ── section 2: Figure 1.8, e-business ── */
  function Ebiz({ ar }) {
    const steps = [
      { en: 'Draw <b>Management</b> on top.', ar: 'ارسم <b>الإدارة</b> فوق.' },
      { en: 'An arrow goes down to the <b>suppliers</b>. Buying from them electronically is <b>e-procurement</b> ‡.', ar: 'سهم نازل على <b>الموردين</b>. والشراء منهم إلكترونيًا اسمه <b>e-procurement</b> ‡.' },
      { en: 'The second arrow goes to the <b>organization and its partners</b>. The suppliers are joined to it.', ar: 'السهم التاني على <b>المؤسسة وشركاءها</b>، والموردين متوصلين بيها.' },
      { en: 'The third arrow goes to the <b>customers</b>. This side is <b>e-commerce</b>.', ar: 'السهم التالت على <b>العملاء</b>، والناحية دي هي الـ <b>e-commerce</b>.' },
      { en: 'The whole figure is <b>e-business</b>. It includes all business-related tasks and functions, so e-commerce is <b>one part</b> of it.', ar: 'الرسمة كلها هي الـ <b>e-business</b>. فيها كل مهام ووظايف الشغل، والـ e-commerce <b>جزء واحد</b> منها.' }
    ];
    const [i, ctl] = useSteps(steps.length, 3200), all = i === 4;
    const B = [[2, 110, 57, ['Suppliers', 'E-procurement']], [126, 96, 174, ['Organization', 'and its', 'partners']], [236, 92, 282, ['Customers', 'E-commerce']]];
    return html`<figure className="fig"><div className="fig-stage"><svg className="isv2-svg" viewBox="0 0 330 244" role="img" aria-label="E-business: Management above; suppliers with e-procurement, organization and its partners, customers with e-commerce">
      <text x="174" y="17" textAnchor="middle" fontSize="16" className="isv2-k">E-BUSINESS</text>
      <rect x="116" y="26" width="116" height="36" rx="6" className=${'isv2-bx' + on(i === 0 || all)} /><text x="174" y="49" textAnchor="middle" fontSize="15" fontWeight="700">Management</text>
      ${B.map(([x, w, c, l], j) => html`<g key=${j} className=${pop(i >= j + 1)}>${j === 1 ? Arr(174, 64, 174, 105, i === 2) : html`<path d=${`M${j ? 234 : 114} 44H${c}V70`} className=${'isv2-ln' + on(i === j + 1)} />${Arr(c, 70, c, 105, i === j + 1)}`}
        <rect x=${x} y="108" width=${w} height="60" rx="6" className=${'isv2-bx' + on(i === j + 1 || all)} />${Lines(c, 138, l)}${j > 0 && Arr(j === 1 ? 113 : 223, 138, j === 1 ? 124 : 234, 138, true)}</g>`)}
      <g className=${pop(all)}><text x="165" y="193" textAnchor="middle" fontSize="14.5" fontWeight="600">Accounting, finance, marketing,</text><text x="165" y="211" textAnchor="middle" fontSize="14.5" fontWeight="600">manufacturing, human resources</text><text x="165" y="234" textAnchor="middle" fontSize="14.5" className="isv2-mu">through IS and the Internet</text></g></svg></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 3: Figure 1.9, a payroll TPS with our own numbers ── */
  const nf = n => String(n).replace(/\B(?=(\d{3})+$)/g, ',');
  function Payroll({ ar }) {
    const [h, setH] = useState(40), [r, setR] = useState(50);
    return html`<figure className="fig"><div className="fig-stage"><svg className="isv2-svg" viewBox="0 0 320 186" role="img" aria-label=${`Hours worked ${h} and pay rate ${r} go into payroll transaction processing; the output is a paycheck of ${h * r} pounds`}>
      <rect x="2" y="4" width="104" height="50" rx="6" className="isv2-bx" />${Lines(54, 20, ['Hours worked'])}<text x="54" y="46" textAnchor="middle" fontSize="17" className="isv2-k">${h}</text>
      <rect x="2" y="132" width="104" height="50" rx="6" className="isv2-bx" />${Lines(54, 148, ['Pay rate'])}<text x="54" y="174" textAnchor="middle" fontSize="17" className="isv2-k">${r}</text>
      <path d="M107 29H160V42" className="isv2-ln isv2-on" />${Arr(160, 38, 160, 52, true)}<path d="M107 157H160V144" className="isv2-ln isv2-on" />${Arr(160, 148, 160, 134, true)}
      <rect x="114" y="56" width="92" height="74" rx="6" className="isv2-bx isv2-on" />${Lines(160, 93, ['Payroll', 'transaction', 'processing'])}
      ${Arr(208, 93, 222, 93, true)}<rect x="225" y="64" width="93" height="58" rx="6" className="isv2-bx" />${Lines(271, 81, ['Paycheck'])}<text x="270" y="111" textAnchor="middle" fontSize="17" className="isv2-k">${nf(h * r)}</text>
      <text x="314" y="24" textAnchor="end" fontSize="15" className="isv2-mu">inputs → process</text><text x="314" y="42" textAnchor="end" fontSize="15" className="isv2-mu">→ outputs</text>
      <text x="314" y="162" textAnchor="end" fontSize="16" fontWeight="700">${h} × ${r} = ${nf(h * r)}</text></svg>
      <div className="isv2-w" dir="ltr"><label className="isv2-rg"><span>Hours worked</span><b>${h} hours</b><input type="range" min="10" max="60" step="1" value=${h} onInput=${e => setH(+e.target.value)} onChange=${() => {}} aria-label="Hours worked" /></label>
      <label className="isv2-rg"><span>Pay rate</span><b>${r} pounds an hour</b><input type="range" min="20" max="150" step="5" value=${r} onInput=${e => setR(+e.target.value)} onChange=${() => {}} aria-label="Pay rate in pounds an hour" /></label></div></div>
      <${Cap} en="Our own numbers, before any deductions. The TPS <b>records the completed payment</b>. It does not advise the manager." ar="أرقام من عندنا، وقبل أي خصومات. الـ TPS <b>بيسجل الدفعة اللي خلصت</b>، ومبينصحش المدير." showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => { setH(40); setR(50); }}>↻ Reset</button></div></figure>`;
  }

  /* ── section 5: Figure 1.10, the MIS around the common database ── */
  function Mis({ ar }) {
    const steps = [
      { en: 'The <b>TPS</b> records the completed transactions: every sale and every payment.', ar: 'الـ <b>TPS</b> بيسجل المعاملات اللي خلصت: كل بيعة وكل دفعة.' },
      { en: 'Its data goes into the <b>common database</b>. This arrow is <b>one-way</b>.', ar: 'الداتا بتاعته بتدخل <b>قاعدة البيانات المشتركة</b>، والسهم ده <b>اتجاه واحد</b>.' },
      { en: 'The <b>marketing MIS</b> works with the database through a <b>two-way</b> arrow.', ar: 'الـ MIS بتاع <b>التسويق</b> متوصل بالـ database بسهم <b>اتجاهين</b>.' },
      { en: 'So does the <b>manufacturing MIS</b>.', ar: 'ونفس الكلام الـ MIS بتاع <b>التصنيع</b>.' },
      { en: 'And the <b>financial MIS</b>.', ar: 'وكمان الـ MIS بتاع <b>المالية</b>.' },
      { en: 'And <b>other MISs</b>. That is four functional systems around one database.', ar: 'ومعاهم <b>أنظمة MIS تانية</b>. يبقى أربع أنظمة حوالين database واحدة.' },
      { en: 'Result: <b>routine information to managers and decision makers</b>. Our example: a monthly sales report for the marketing manager.', ar: 'النتيجة: <b>معلومات روتينية للمديرين ومتخذي القرار</b>. مثال من عندنا: تقرير مبيعات شهري لمدير التسويق.' }
    ];
    const [i, ctl] = useSteps(steps.length, 2800);
    const C = [['Marketing', 54, 24, 102, 48, 124, 76], ['Manufacturing', 262, 24, 218, 48, 196, 76], ['Financial', 54, 200, 102, 176, 124, 152], ['Other', 262, 200, 218, 176, 196, 152]];
    return html`<figure className="fig"><div className="fig-stage"><svg className="isv2-svg" viewBox="0 0 320 256" role="img" aria-label="The TPS feeds a common database with a one-way arrow; marketing, manufacturing, financial and other MISs are joined to it with two-way arrows">
      <g className=${pop(i >= 1)}><path d="M116 84V152A44 13 0 0 0 204 152V84" className=${'isv2-bx' + on(i === 1)} /><ellipse cx="160" cy="84" rx="44" ry="13" className=${'isv2-bx' + on(i === 1)} />${Lines(160, 124, ['Common', 'database'])}</g>
      ${C.map(([n, x, y, a, b, c, d], j) => html`<g key=${j} className=${pop(i >= j + 2)}><rect x=${x - 53} y=${y - 21} width="106" height="42" rx="6" className=${'isv2-bx' + on(i === j + 2 || i === 6)} />${Lines(x, y, [n, j === 3 ? 'MISs' : 'MIS'])}${Arr(a, b, c, d, i === j + 2, true)}</g>`)}
      <rect x="128" y="222" width="64" height="30" rx="6" className=${'isv2-bx' + on(i === 0)} /><text x="160" y="242" textAnchor="middle" fontSize="15" fontWeight="700">TPS</text>
      <g className=${pop(i >= 1)}>${Arr(160, 219, 160, 170, i === 1)}</g></svg></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 8: Figure 1.11, drawn part by part ── */
  function Dss({ ar }) {
    const steps = [
      { en: 'Start in the center with two <b>joined</b> boxes: <b>DBMS</b> (database management system) and <b>MMS</b> (model management system).', ar: 'ابدأ من النص بصندوقين <b>لازقين</b> في بعض: الـ <b>DBMS</b> بيدير الـ database، والـ <b>MMS</b> بيدير الـ models.' },
      { en: '<b>Database</b> above the DBMS: a collection of facts and information to assist in decision making.', ar: 'فوق الـ DBMS ارسم الـ <b>Database</b>: حقايق ومعلومات بتساعد في القرار.' },
      { en: '<b>Model base</b> above the MMS: a collection of models used to support a decision maker or user.', ar: 'فوق الـ MMS ارسم الـ <b>Model base</b>: مجموعة models بتساعد متخذ القرار.' },
      { en: '<b>User interface or dialogue manager</b> below, joined to the <b>decision maker</b>.', ar: 'تحت في النص الـ <b>user interface</b> أو الـ dialogue manager، وقدامه <b>متخذ القرار</b>.' },
      { en: '<b>Access to the Internet, corporate intranets, extranets, networks, and other computer systems.</b>', ar: 'على الشمال الوصول <b>للإنترنت والشبكات وأنظمة الكمبيوتر التانية</b>.' },
      { en: '<b>External database access</b>, joined to an external database. All the arrows are <b>two-way</b>.', ar: 'على اليمين <b>الوصول لقاعدة بيانات خارجية</b>. وكل الأسهم <b>اتجاهين</b>.' }
    ];
    const [i, ctl] = useSteps(steps.length, 3600);
    const Bx = (x, y, w, h, l, o) => html`<g><rect x=${x} y=${y} width=${w} height=${h} rx="6" className=${'isv2-bx' + on(o)} />${Lines(x + w / 2, y + h / 2, l)}</g>`;
    const Out = (x, y, w, h, l, o) => html`<g><rect x=${x} y=${y} width=${w} height=${h} rx="16" className=${'isv2-bx' + on(o)} strokeDasharray="5 4" />${Lines(x + w / 2, y + h / 2, l)}</g>`;
    return html`<figure className="fig"><div className="fig-stage"><svg className="isv2-svg" viewBox="0 0 320 306" role="img" aria-label="Essential DSS elements: DBMS and MMS in the center, database and model base above, access to the Internet and other systems, user interface with the decision maker, and external database access below">
      ${Bx(84, 72, 76, 40, ['DBMS'], i === 0)}${Bx(160, 72, 76, 40, ['MMS'], i === 0)}
      <g className=${pop(i >= 1)}>${Bx(14, 4, 104, 32, ['Database'], i === 1)}${Arr(92, 39, 112, 69, i === 1, true)}</g>
      <g className=${pop(i >= 2)}>${Bx(202, 4, 104, 32, ['Model base'], i === 2)}${Arr(228, 39, 208, 69, i === 2, true)}</g>
      <g className=${pop(i >= 3)}>${Bx(110, 154, 100, 60, ['User interface', '/ Dialogue', 'manager'], i === 3)}${Arr(160, 115, 160, 151, i === 3, true)}${Arr(160, 217, 160, 249, i === 3, true)}${Out(110, 252, 100, 50, ['Decision', 'maker'], i === 3)}</g>
      <g className=${pop(i >= 4)}>${Bx(2, 154, 100, 60, ['Internet,', 'networks,', 'other systems'], i === 4)}${Arr(92, 115, 64, 151, i === 4, true)}${Arr(52, 217, 52, 249, i === 4, true)}${Out(2, 252, 100, 50, ['Other', 'computers'], i === 4)}</g>
      <g className=${pop(i >= 5)}>${Bx(218, 154, 100, 60, ['External', 'database', 'access'], i === 5)}${Arr(228, 115, 256, 151, i === 5, true)}${Arr(268, 217, 268, 249, i === 5, true)}${Out(218, 252, 100, 50, ['External', 'database'], i === 5)}</g></svg></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 8: the operation on the branch example (our own example in the notes) ── */
  function DssRun({ ar }) {
    const [rent, setRent] = useState(20000), [p, setP] = useState(50), n = Math.ceil(rent / p), ex = rent % p === 0;
    return html`<figure className="fig"><div className="fig-stage"><div className="isv2-w" dir="ltr"><div className="isv2-st">
      <div><i>1</i><span><b>User interface:</b> "Open a branch in city X?"</span></div>
      <div><i>2</i><span><b>DBMS</b> brings the facts: rent ${nf(rent)}, profit per customer ${p}.</span></div>
      <div><i>3</i><span><b>MMS</b> runs the model: rent ÷ profit<br/>${nf(rent)} ÷ ${p} ${ex ? '=' : '≈'} ${ex ? nf(n) : nf(Math.floor(rent / p)) + (rent / p % 1).toFixed(1).slice(1)}</span></div>
      <div><i>4</i><span><b>Result:</b> ${nf(n)} customers a month cover the rent${ex ? '' : ' (rounded up)'}.</span></div>
      <div><i>5</i><span><b>The manager</b> tries again, then decides.</span></div></div>
      <label className="isv2-rg"><span>Rent a month</span><b>${nf(rent)} pounds</b><input type="range" min="10000" max="40000" step="1000" value=${rent} onInput=${e => setRent(+e.target.value)} onChange=${() => {}} aria-label="Rent in pounds a month" /></label>
      <label className="isv2-rg"><span>Profit per customer</span><b>${p} pounds</b><input type="range" min="20" max="100" step="10" value=${p} onInput=${e => setP(+e.target.value)} onChange=${() => {}} aria-label="Profit per customer in pounds" /></label></div></div>
      <${Cap} en="Our own example. The DSS gives a <b>number</b>. The <b>person</b> takes the decision." ar="مثال من عندنا. الـ DSS بيدّي <b>رقم</b>، والقرار بياخده <b>الإنسان</b>." showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => { setRent(20000); setP(50); }}>↻ Reset</button></div></figure>`;
  }

  /* ── section 12: Figure 1.14, on the clinic example ── */
  function Stages({ ar }) {
    const S = [['Systems investigation', 'Understand problem'], ['Systems analysis', 'Understand solutions'], ['Systems design', 'Select and plan best solution'], ['Systems implementation', 'Place solution into effect'], ['Maintenance and review', 'Evaluate results of solution']];
    const steps = [
      { en: '<b>1.</b> Gain a clear understanding of the problem or opportunity. Our clinic: patients wait too long, and online booking is an opportunity.', ar: 'الفحص: نفهم المشكلة أو الفرصة بوضوح. مثال العيادة من عندنا: المرضى بيستنوا كتير، والحجز أونلاين فرصة.' },
      { en: '<b>2.</b> Define the problems and opportunities of the <b>existing</b> system. The paper book allows double bookings.', ar: 'التحليل: مشاكل وفرص النظام <b>الموجود</b>. الدفتر بيسمح بحجزين في نفس الميعاد.' },
      { en: '<b>3.</b> Determine how the <b>new</b> system will work. Plan the screens, the database and the booking rules.', ar: 'التصميم: النظام <b>الجديد</b> هيشتغل إزاي. نخطط الشاشات والـ database وقواعد الحجز.' },
      { en: '<b>4.</b> <b>Acquire</b> the components, <b>assemble</b> them, put the system <b>into operation</b>. Buy, install, start.', ar: 'التنفيذ: <b>نجيب</b> المكونات و<b>نركبها</b> و<b>نشغل</b> النظام.' },
      { en: '<b>5.</b> <b>Check and modify</b> the system for changing business needs. Add SMS reminders after three months.', ar: 'الصيانة والمراجعة: <b>نراجع ونعدل</b> مع تغير الاحتياجات. ضفنا رسايل تذكير بعد تلات شهور.' },
      { en: 'After <b>every</b> box an arrow also goes <b>back up</b>: the team can return to earlier stages, or start again.', ar: 'بعد <b>كل</b> صندوق فيه سهم <b>راجع لفوق</b>: ممكن نرجع لمرحلة قبلها، أو نبدأ من الأول. لازم ترسمه.' }
    ];
    const [i, ctl] = useSteps(steps.length, 4200), Y = j => 18 + j * 60;
    return html`<figure className="fig"><div className="fig-stage"><svg className="isv2-svg" viewBox="0 0 320 322" role="img" aria-label="Investigation, analysis, design, implementation, maintenance and review, joined by down arrows, with return arrows on the left after every box">
      ${S.map((s, j) => html`<g key=${j} className=${pop(i >= j)}>${j > 0 && Arr(181, Y(j) - 14, 181, Y(j) - 2, i === j)}<rect x="48" y=${Y(j)} width="266" height="45" rx="6" className=${'isv2-bx' + on(i === j)} />
        <text x="181" y=${Y(j) + 19} textAnchor="middle" fontSize="15.5" fontWeight="700">${s[0]}</text><text x="181" y=${Y(j) + 37} textAnchor="middle" fontSize="14.5" className="isv2-mu">${s[1]}</text></g>`)}
      <g className=${pop(i >= 5)}>${S.map((s, j) => html`<g key=${j}>${j === 4 && html`<path d="M181 303V314" className="isv2-ln isv2-on" />`}${Arr(181, Y(j) + (j === 4 ? 56 : 53), 18, Y(j) + (j === 4 ? 56 : 53), true)}</g>`)}
        ${S.map((s, j) => html`<g key=${'u' + j}>${Arr(14, Y(j) + (j === 4 ? 56 : 53), 14, j ? Y(j) - 7 : 9, true)}</g>`)}<path d="M14 6H181" className="isv2-ln isv2-on" />${Arr(181, 6, 181, 16, true)}</g></svg></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'is-pyramid': Pyramid, 'is-timeline': Timeline, 'is-ecommerce': Ecom, 'is-ebusiness': Ebiz, 'is-payroll': Payroll, 'is-mis': Mis, 'is-dss': Dss, 'is-dss-run': DssRun, 'is-stages': Stages });
})();

/* ── part L3 ── */
/* ── part L3 ── */
// Introduction to Information Systems visuals, Lecture 3 (IS in Organizations): the organization as a system, the value chain in a bakery, the eight boxes of the supply chain figure,
// four structures, the change model, radical against gradual improvement, four words that get mixed up, the five forces, and three calculators. Facts marked ‡ keep the mark of the notes.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar, pop } = window.FIGKIT;
  const CSS = `
.isv3-svg{ display:block; width:100%; height:auto; max-width:460px !important; margin:0 auto; }
.isv3-svg text{ fill:var(--ink); font-family:var(--body); font-size:15px; }
.isv3-svg text.isv3-mu{ fill:var(--graphite); } .isv3-svg text.isv3-k{ fill:var(--fig-k, var(--k-is)); font-weight:700; } .isv3-svg text.isv3-r{ fill:var(--pen); font-weight:700; } .isv3-svg text.isv3-ok{ fill:var(--ok); font-weight:700; } .isv3-svg text.isv3-b{ font-weight:700; }
.isv3-bx{ fill:var(--paper); stroke:var(--graphite); stroke-width:1.5; transition:fill .4s, stroke .4s; }
.isv3-bx.isv3-on{ fill:color-mix(in srgb, var(--fig-k, var(--k-is)) 22%, var(--paper)); stroke:var(--fig-k, var(--k-is)); stroke-width:2.6; }
.isv3-ln{ fill:none; stroke:var(--graphite); stroke-width:2; } .isv3-ln.isv3-on{ stroke:var(--fig-k, var(--k-is)); stroke-width:3; }
.isv3-w{ max-width:460px; margin:0 auto; color:var(--ink); }
.isv3-sup{ border:1.5px dashed var(--fig-k, var(--k-is)); border-radius:9px; padding:6px 8px; font-size:.82rem; line-height:1.35; text-align:center; margin-bottom:6px; } .isv3-sup b{ display:block; color:var(--fig-k, var(--k-is)); }
.isv3-vc{ display:grid; gap:5px; }
.isv3-vc > div{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:5px 9px 7px; font-size:.84rem; line-height:1.3; transition:border-color .4s; }
.isv3-vc > div.isv3-on{ border-color:var(--fig-k, var(--k-is)); box-shadow:0 0 0 1px var(--fig-k, var(--k-is)); }
.isv3-vc i{ display:block; height:8px; margin-top:5px; border-radius:4px; background:var(--paper-2); overflow:hidden; } .isv3-vc i u{ display:block; height:100%; border-radius:4px; background:var(--ok); transition:width .7s; }
.isv3-tabs{ display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:6px; margin:0 0 9px; } .isv3-tabs.isv3-t3{ grid-template-columns:1.25fr .8fr .8fr; }
.isv3-tabs button{ font:700 .84rem/1.2 var(--body); min-height:38px; padding:5px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.isv3-tabs button[aria-pressed="true"]{ background:var(--fig-s, var(--s-is)); border-color:transparent; color:#fff; }
.isv3-force{ cursor:pointer; } .isv3-force:focus-visible{ outline:none; } .isv3-force:focus-visible rect{ stroke-width:4; }
.isv3-card{ border:1.5px solid var(--fig-k, var(--k-is)); border-radius:9px; background:var(--paper); padding:8px 10px; margin-top:8px; font-size:.88rem; line-height:1.4; } .isv3-card b{ color:var(--fig-k, var(--k-is)); }
.isv3-rg{ display:grid; grid-template-columns:1fr auto; gap:2px 10px; align-items:center; margin:10px 0 0; font-size:.86rem; line-height:1.3; }
.isv3-rg input{ grid-column:1 / -1; width:100%; margin:0; min-height:28px; accent-color:var(--fig-s, var(--s-is)); } .isv3-rg b{ white-space:nowrap; }
.isv3-calc{ border:1.5px solid var(--fig-k, var(--k-is)); border-radius:9px; background:var(--paper); padding:8px 10px; text-align:center; font-size:.88rem; line-height:1.5; } .isv3-calc strong{ display:block; font-size:1.3rem; line-height:1.3; color:var(--fig-k, var(--k-is)); }
.isv3-stk{ display:flex; height:26px; border-radius:6px; overflow:hidden; border:1px solid var(--line); margin-top:9px; } .isv3-stk span{ transition:width .3s; min-width:0; }
.isv3-lg{ display:grid; gap:2px; margin-top:6px; font-size:.84rem; line-height:1.35; } .isv3-lg span{ display:grid; grid-template-columns:14px 1fr auto; gap:7px; align-items:center; } .isv3-lg i{ width:13px; height:13px; border-radius:3px; }
.isv3-mv{ transition:transform .8s ease-in-out, opacity .5s; }
@media (prefers-reduced-motion: reduce){ .isv3-bx, .isv3-mv, .isv3-vc i u, .isv3-vc > div, .isv3-stk span{ transition:none; } }
`;
  if (!document.getElementById('isv3-css')) { const s = document.createElement('style'); s.id = 'isv3-css'; s.textContent = CSS; document.head.appendChild(s); }
  const Head = (x, y, r, on) => html`<path d="M-5 -8 L0 0 L5 -8" transform=${`translate(${x} ${y}) rotate(${r})`} className=${'isv3-ln' + (on ? ' isv3-on' : '')} strokeLinejoin="round" />`;
  const Tx = (x, y, lines, cls, dy = 18) => lines.map((l, k) => html`<text key=${k} x=${x} y=${y + (k - (lines.length - 1) / 2) * dy + 5} textAnchor="middle" className=${cls || ''}>${l}</text>`);
  const box = (x, y, w, h, on) => html`<rect x=${x} y=${y} width=${w} height=${h} rx="8" className=${'isv3-bx' + (on ? ' isv3-on' : '')} />`;
  const Fig = ({ children, steps, i, ctl, ar }) => html`<figure className="fig"><div className="fig-stage">${children}</div><${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;

  /* ── section 1: an organization is a system, and where the IS stands ── */
  function OrgSystem({ ar }) {
    const steps = [
      { en: '<b>Inputs</b> enter the organization: people, money, materials, data, equipment ‡.', ar: 'الـ <b>inputs</b> بتدخل المؤسسة: ناس وفلوس وخامات وداتا ومعدات ‡.' },
      { en: 'The <b>processes</b> of the organization work on them ‡.', ar: 'جوه المؤسسة الـ <b>processes</b> بتشتغل عليها ‡.' },
      { en: 'They become <b>outputs</b>: goods and services ‡.', ar: 'بعدها بتبقى <b>outputs</b>: سلع وخدمات ‡.' },
      { en: '<b>Feedback</b> goes back to correct the work ‡. So an organization is itself a system.', ar: 'الـ <b>feedback</b> بيرجع عشان يصلّح الشغل ‡. يعني المؤسسة نفسها system.' },
      { en: '<b>Traditional view ‡:</b> the IS stays <b>outside</b> the process and monitors or controls it.', ar: 'النظرة <b>القديمة</b> ‡: الـ IS واقف <b>بره</b> العملية، بيراقبها أو بيتحكم فيها.' },
      { en: '<b>Contemporary view ‡:</b> the IS is <b>part of the process itself</b>.', ar: 'النظرة <b>الحديثة</b> ‡: الـ IS <b>جزء من العملية نفسها</b>.' }
    ];
    const [i, ctl] = useSteps(steps.length, 3200);
    return html`<${Fig} steps=${steps} i=${i} ctl=${ctl} ar=${ar}><svg className="isv3-svg" viewBox="0 0 330 226" role="img" aria-label="Inputs, processes, outputs and feedback of an organization, with the information system outside or inside the process">
      ${box(4, 62, 90, 112, i === 0)}${Tx(49, 118, ['people', 'money', 'materials', 'data', 'equipment'], '', 20)}
      <g className=${pop(i >= 1)}><path d="M94 118H118" className="isv3-ln" />${Head(119, 118, -90)}${box(121, 62, 94, 112, i === 1)}${Tx(168, i === 5 ? 86 : 118, ['Processes'], 'isv3-b')}</g>
      <g className=${pop(i >= 2)}><path d="M215 118H239" className="isv3-ln" />${Head(240, 118, -90)}${box(242, 62, 84, 112, i === 2)}${Tx(284, 118, ['goods', 'services'], '', 24)}</g>
      <g className=${pop(i >= 3)}><path d="M284 174V194H49V178" className=${'isv3-ln' + (i === 3 ? ' isv3-on' : '')} />${Head(49, 176, 180, i === 3)}<text x="168" y="214" textAnchor="middle" className=${i === 3 ? 'isv3-k' : 'isv3-mu'}>feedback</text></g>
      <text x="49" y="52" textAnchor="middle" className="isv3-b">Inputs</text><text x="284" y="52" textAnchor="middle" className=${'isv3-b ' + pop(i >= 2)}>Outputs</text>
      <g className=${pop(i === 4)}><path d="M168 34V58" className="isv3-ln isv3-on" strokeDasharray="5 4" />${Head(168, 60, 0, true)}</g>
      <g className=${pop(i >= 4)}><g className="isv3-mv" style=${{ transform: `translate(0px, ${i === 5 ? 104 : 4}px)` }}><rect x="140" y="0" width="56" height="30" rx="8" fill="var(--fig-s, var(--s-is))" /><text x="168" y="21" textAnchor="middle" style=${{ fill: '#fff', fontWeight: 700 }}>IS</text></g></g>
    </svg></${Fig}>`;
  }

  /* ── section 2: the value chain, on the bakery of the notes ── */
  const VC = [['Inbound logistics', 'the flour is received and stored', 'استلام الدقيق وتخزينه'], ['Operations', 'the flour is baked into bread', 'الدقيق بيتخبز ويبقى عيش'], ['Outbound logistics', 'the bread is stored and delivered', 'العيش بيتخزن ويتوصّل'], ['Marketing and sales', 'customers want it and buy it', 'العميل يبقى عايزه ويشتريه'], ['Service', 'the customer is helped after the sale', 'مساعدة العميل بعد البيع']];
  function ValueChain({ ar }) {
    const steps = VC.map((v, k) => ({ en: `<b>${k + 1}. ${v[0]}:</b> ${v[1]} ‡. The green bar is the value.`, ar: `النشاط رقم ${k + 1} هو الـ <b>${v[0]}</b>: ${v[2]} ‡. الشريط الأخضر هو القيمة.` })).concat([
      { en: 'Inputs became outputs <b>in such a way that the value of the input is increased</b>. These are the five primary activities.', ar: 'الـ inputs بقت outputs <b>والقيمة زادت</b>. ودول الخمس أنشطة الأساسية (primary).' },
      { en: '<b>Support activities ‡</b> help the five primary ones. They are not in the list of five.', ar: 'الأنشطة <b>المساعدة (support)</b> ‡ بتخدم الخمسة الأساسية، ومش محسوبة منهم.' }]);
    const [i, ctl] = useSteps(steps.length, 2800);
    return html`<${Fig} steps=${steps} i=${i} ctl=${ctl} ar=${ar}><div className="isv3-w" dir="ltr">
      <div className=${'isv3-sup ' + pop(i >= 6)}><b>Support activities ‡</b>firm infrastructure, human resource management, technology development, procurement</div>
      <div className="isv3-vc">${VC.map((v, k) => html`<div key=${k} className=${i === k || i === 5 ? 'isv3-on' : ''}><b>${k + 1}. ${v[0]}</b><i><u style=${{ width: (i >= k ? 20 + k * 20 : 0) + '%' }}></u></i></div>`)}</div></div></${Fig}>`;
  }

  /* ── section 3: the eight boxes of Figure 4.15, drawn one by one ── */
  const SC = [['Raw materials'], ['Inbound', 'logistics'], ['Warehouse', 'and storage'], ['Production'], ['Finished', 'product storage'], ['Outbound', 'logistics'], ['Marketing', 'and sales'], ['Customer', 'service']];
  const SA = ['المواد الخام', 'استلام المواد', 'المخزن', 'التصنيع', 'تخزين المنتج الجاهز', 'توصيل المنتج', 'التسويق والبيع', 'خدمة العميل'];
  function SupplyChain({ ar }) {
    const EN = ['The materials the product is made of.', 'Receiving the materials: they come <b>in</b>.', 'The materials wait here <b>before</b> production.', 'The materials become products. The short list calls it <b>operations</b>.', 'The finished products wait here <b>after</b> production.', 'Delivering the products: they go <b>out</b>.', 'Making customers want the product, and selling it.', 'The last box: helping the customer.'];
    const AR = ['الخامات اللي المنتج بيتعمل منها.', 'المواد <b>داخلة</b> الشركة.', 'المواد بتستنى هنا <b>قبل</b> التصنيع.', 'المواد بتبقى منتجات. اللستة القصيرة بتسميها <b>operations</b>.', 'المنتج الجاهز بيستنى هنا <b>بعد</b> التصنيع.', 'المنتج <b>خارج</b> للعميل.', 'نخلي العميل عايز المنتج، ونبيعه.', 'آخر مربع في الرسمة.'];
    const steps = SC.map((s, k) => ({ en: `<b>${k + 1}. ${s.join(' ')}.</b> ${EN[k]}`, ar: `مربع رقم ${k + 1}، <b>${SA[k]}</b>: ${AR[k]}` })).concat([
      { en: 'The <b>eight boxes fit into the five activities</b> of the 2025/26 exam sentence. Both lists are right.', ar: 'التمن مربعات <b>داخلين في الخمس أنشطة</b> بتوع امتحان <bdi dir="ltr">2025/26</bdi>. اللستتين صح.' },
      { en: '<b>Upstream ‡:</b> the raw materials side. <b>Downstream ‡:</b> the finished product side, up to the customer.', ar: 'الـ <b>upstream</b> ‡ ناحية الخامات. والـ <b>downstream</b> ‡ ناحية المنتج الجاهز لحد العميل.' }]);
    const [i, ctl] = useSteps(steps.length, 2300);
    const X = k => k < 4 ? 6 : 184, Y = k => 24 + (k % 4) * 72, five = i === 8, ud = i === 9, LB = { 0: 'Inbound logistics', 3: 'Operations', 4: 'Outbound logistics', 6: 'Marketing + sales', 7: 'Service' };
    const tone = k => five || (ud ? k !== 3 : i === k);
    return html`<${Fig} steps=${steps} i=${i} ctl=${ctl} ar=${ar}><svg className="isv3-svg" viewBox="0 0 330 294" role="img" aria-label="Eight boxes joined by arrows: raw materials, inbound logistics, warehouse and storage, production, finished product storage, outbound logistics, marketing and sales, customer service">
      ${SC.map((s, k) => html`<g key=${k} className=${pop(i >= k)}>
        ${k > 0 && k !== 4 && !(five && LB[k]) && html`<g><path d=${`M${X(k) + 70} ${Y(k) - 26}V${Y(k) - 3}`} className="isv3-ln" />${Head(X(k) + 70, Y(k) - 1, 0)}</g>`}
        ${k === 4 && html`<g><path d="M146 263H165V47H180" className="isv3-ln" />${Head(182, 47, -90)}</g>`}
        ${box(X(k), Y(k), 140, 46, tone(k))}${Tx(X(k) + 70, Y(k) + 23, s, i === k ? 'isv3-b' : '')}</g>`)}
      ${five && Object.entries(LB).map(([k, l]) => html`<text key=${k} x=${X(+k) + 70} y=${Y(+k) - 8} textAnchor="middle" className="isv3-k">${l}</text>`)}
      ${ud && html`<g><text x="76" y="16" textAnchor="middle" className="isv3-k">Upstream ‡</text><text x="254" y="16" textAnchor="middle" className="isv3-k">Downstream ‡</text></g>`}
    </svg></${Fig}>`;
  }

  /* ── section 4: the types of organizational structure ── */
  const Per = (x, y, on, off) => html`<g opacity=${off ? 0.25 : 1}><circle cx=${x} cy=${y - 9} r="6.5" fill=${on ? 'var(--fig-k, var(--k-is))' : 'var(--graphite)'} /><path d=${`M${x - 11} ${y + 12}c0 -17 22 -17 22 0z`} fill=${on ? 'var(--fig-k, var(--k-is))' : 'var(--graphite)'} /></g>`;
  const ST = [
    ['Traditional', 'Hierarchical, organized <b>by function</b>: each department does one kind of work ‡.', 'هرمي ومتقسم <b>حسب الوظايف</b>: كل قسم بيعمل نوع شغل واحد ‡.'],
    ['Project', 'Organized around <b>products or services</b>. Each one has its own people ‡.', 'متقسم حوالين <b>المنتجات أو الخدمات</b>، وكل واحد ليه ناسه ‡.'],
    ['Team', 'Built from <b>work groups</b> ‡.', 'متكوّن من <b>مجموعات عمل</b> ‡.'],
    ['Virtual', 'People or units <b>in different places</b>, linked by <b>technology</b> ‡.', 'ناس أو وحدات <b>في أماكن مختلفة</b>، ورابطهم <b>التكنولوجيا</b> ‡.']
  ];
  function Structures({ ar }) {
    const [k, setK] = useState(0);
    const tree = (names, on) => html`<g>${box(115, 6, 100, 30, true)}${Tx(165, 21, ['Top manager'])}<path d="M165 36V56M55 72V56H275V72M165 56V72" className="isv3-ln" />
      ${names.map((n, j) => html`<g key=${j}>${box(5 + j * 110, 72, 100, 30, on)}${Tx(55 + j * 110, 87, [n])}<path d=${`M${55 + j * 110} 102V122`} className="isv3-ln" />${[-28, 0, 28].map((d, q) => html`<g key=${q}>${Per(55 + j * 110 + d, 144, k === 1 && q === j)}</g>`)}</g>`)}</g>`;
    return html`<figure className="fig"><div className="fig-stage"><div className="isv3-w" dir="ltr">
      <div className="isv3-tabs" role="group" aria-label="Type of structure">${ST.map((s, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${s[0]}</button>`)}</div>
      <svg className="isv3-svg" viewBox="0 0 330 184" role="img" aria-label=${ST[k][0] + ' structure'}>
        ${k === 0 && html`<g>${tree(['Sales', 'Finance', 'Production'])}<text x="165" y="178" textAnchor="middle" className="isv3-mu">one function under each box</text></g>`}
        ${k === 1 && html`<g>${tree(['Product A', 'Product B', 'Service C'])}<text x="165" y="178" textAnchor="middle" className="isv3-mu">different skills under each box</text></g>`}
        ${k === 2 && html`<g>${[0, 1, 2].map(j => html`<g key=${j}><circle cx=${57 + j * 108} cy="84" r="50" className="isv3-bx isv3-on" />${Per(57 + j * 108, 64, 1)}${Per(37 + j * 108, 104, 1)}${Per(77 + j * 108, 104, 1)}<text x=${57 + j * 108} y="156" textAnchor="middle" className="isv3-b">Team ${j + 1}</text></g>`)}</g>`}
        ${k === 3 && html`<g><path d="M165 84L50 38M165 84L280 38M165 84L50 136M165 84L280 136" className="isv3-ln isv3-on" strokeDasharray="6 5" />
          ${[[50, 34, 'Cairo'], [280, 34, 'Aswan'], [50, 132, 'home'], [280, 132, 'abroad']].map(([x, y, n], j) => html`<g key=${j}><circle cx=${x} cy=${y} r="26" className="isv3-bx" />${Per(x, y, 1)}<text x=${x} y=${y + 44} textAnchor="middle">${n}</text></g>`)}
          ${box(120, 68, 90, 32, true)}${Tx(165, 84, ['network'], 'isv3-b')}</g>`}
      </svg></div></div>
      <${Cap} en=${`<b>${ST[k][0]} structure.</b> ${ST[k][1]}${k === 0 ? ' A <b>flat</b> structure has fewer levels of management ‡.' : ''}`} ar=${`الـ structure ده اسمه <b>${ST[k][0]}</b>. ${ST[k][2]}${k === 0 ? ' والـ <b>flat</b> معناه مستويات إدارة أقل ‡.' : ''}`} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => setK((k + 1) % 4)}>Next type ›</button></div></figure>`;
  }

  /* ── section 4: the three stages of the change model, as ice ── */
  function Change({ ar }) {
    const steps = [
      { en: 'Before the change: the old habits are <b>frozen</b>. Everybody uses paper. (The ice picture and the example are ours.)', ar: 'قبل التغيير: العادات القديمة <b>متجمدة</b>، والكل شغال ورق. (رسمة التلج والمثال من عندنا.)' },
      { en: '<b>1. Unfreezing ‡:</b> leaving the old habits. The ice melts.', ar: 'المرحلة الأولى <b>unfreezing</b> ‡: نسيب العادات القديمة. التلج بيسيح.' },
      { en: '<b>2. Moving ‡:</b> learning the new methods. The water takes a new shape.', ar: 'المرحلة التانية <b>moving</b> ‡: نتعلم الطريقة الجديدة. المية بتاخد شكل جديد.' },
      { en: '<b>3. Refreezing ‡:</b> making the new way normal. It is solid again, in the new shape.', ar: 'المرحلة التالتة <b>refreezing</b> ‡: الطريقة الجديدة تبقى هي العادي. التلج جمد تاني بالشكل الجديد.' }
    ];
    const [i, ctl] = useSteps(steps.length, 3400), ST3 = ['Unfreezing', 'Moving', 'Refreezing'];
    const ice = { fill: 'color-mix(in srgb, var(--fig-k, var(--k-is)) 28%, var(--paper))', stroke: 'var(--fig-k, var(--k-is))', strokeWidth: 2.4, strokeLinejoin: 'round' };
    return html`<${Fig} steps=${steps} i=${i} ctl=${ctl} ar=${ar}><svg className="isv3-svg" viewBox="0 0 330 190" role="img" aria-label="A square block of ice melts, is poured into a round mould, and freezes again in the new shape">
      <path d="M40 142H290" className="isv3-ln" />
      <g className=${pop(i === 0)}><rect x="120" y="52" width="90" height="90" rx="6" ...${ice} />${Tx(165, 97, ['Paper', 'habits'], 'isv3-b', 20)}</g>
      <g className=${pop(i === 1)}><path d="M84 142C90 116 128 128 134 100C140 82 190 82 196 100C202 128 240 116 246 142Z" ...${ice} />${Tx(165, 122, ['melting'], 'isv3-b')}</g>
      <g className=${pop(i === 2)}><path d="M116 60A50 50 0 1 0 214 60" className="isv3-ln" strokeDasharray="6 5" /><path d="M117 92H213A49 49 0 0 1 117 92Z" ...${ice} /><path d="M165 28V82" className="isv3-ln isv3-on" />${Head(165, 86, 0, true)}${Tx(165, 110, ['learning'], 'isv3-b')}</g>
      <g className=${pop(i === 3)}><circle cx="165" cy="92" r="50" ...${ice} />${Tx(165, 92, ['Online', 'habits'], 'isv3-b', 20)}</g>
      ${ST3.map((n, j) => html`<g key=${n}><rect x=${4 + j * 110} y="156" width="102" height="30" rx="8" className=${'isv3-bx' + (i === j + 1 ? ' isv3-on' : '')} /><text x=${55 + j * 110} y="176" textAnchor="middle" className=${i === j + 1 ? 'isv3-b' : 'isv3-mu'}>${n}</text></g>`)}
    </svg></${Fig}>`;
  }

  /* ── section 5: one big jump, or many small steps ── */
  function Reengineer({ ar }) {
    const steps = [
      { en: 'One process, for example registration at a university. How do we make it better? (Our own sketch, no real numbers.)', ar: 'عملية واحدة، زي التسجيل في الكلية. نحسّنها إزاي؟ (رسمة من عندنا، مفيهاش أرقام حقيقية.)' },
      { en: '<b>Continuous improvement ‡:</b> small steps that never stop. One form is shortened every term.', ar: 'الـ <b>continuous improvement</b> ‡: خطوات صغيرة مش بتقف. كل ترم بنختصر استمارة.' },
      { en: '<b>Reengineering:</b> fundamental rethinking and <b>radical redesign</b>. The paper queue is cancelled and replaced by online registration with new steps ‡.', ar: 'الـ <b>reengineering</b>: إعادة تفكير من الأساس وتصميم <b>جذري</b>. طابور الورق اتلغى، ومكانه تسجيل أونلاين بخطوات جديدة ‡.' },
      { en: 'Both improve the process. The exam word tells you which: <b>radical</b> is reengineering, <b>gradual</b> is continuous improvement ‡.', ar: 'الاتنين بيحسّنوا. وكلمة الامتحان بتقولك مين فيهم: <b>radical</b> يعني reengineering، و <b>gradual</b> يعني continuous improvement ‡.' }
    ];
    const [i, ctl] = useSteps(steps.length, 3600);
    return html`<${Fig} steps=${steps} i=${i} ctl=${ctl} ar=${ar}><svg className="isv3-svg" viewBox="0 0 330 220" role="img" aria-label="Performance over time: a staircase of small steps for continuous improvement and one big jump for reengineering">
      <path d="M26 8V190H322" className="isv3-ln" />${Head(26, 6, 180)}${Head(324, 190, -90)}
      <text x="34" y="18" className="isv3-mu">performance</text><text x="318" y="210" textAnchor="end" className="isv3-mu">time</text>
      <path d="M26 168H322" className="isv3-ln" strokeDasharray="4 5" opacity=${i === 0 ? 1 : 0.4} />${i === 0 && html`<text x="172" y="156" textAnchor="middle" className="isv3-b">the process today</text>`}
      <g className=${pop(i === 1 || i === 3)}><path d="M26 168H66V156H106V144H146V132H186V120H226V108H266V96H318" fill="none" stroke="var(--graphite)" strokeWidth="3.4" strokeLinejoin="round" /><text x="318" y=${i === 3 ? 124 : 82} textAnchor="end" className="isv3-b">small steps</text></g>
      <g className=${pop(i >= 2)}><path d="M26 168H150V48H318" fill="none" stroke="var(--fig-k, var(--k-is))" strokeWidth="3.4" strokeLinejoin="round" /><text x="236" y="38" textAnchor="middle" className="isv3-k">radical redesign</text></g>
    </svg></${Fig}>`;
  }

  /* ── section 6: four words, one company ── */
  const WD = [
    ['Outsourcing', 'The <b>work</b> goes outside: an expert company runs the payroll, and the company focuses on what it does best.', 'الـ <b>شغل</b> بيطلع بره: شركة خبيرة بتعمل المرتبات، والشركة تركز في اللي بتعمله أحسن.'],
    ['On-demand', '<b>Computer power</b> is rented. It grows and shrinks with the need, and you pay for what you use, as with electricity ‡.', 'بنأجر <b>قدرة كمبيوتر</b>. بتزيد وتقل حسب الاحتياج، وبتدفع على قد استخدامك زي الكهربا ‡.'],
    ['Downsizing', '<b>Jobs</b> are cut to reduce costs. The work itself has not changed ‡.', 'بنقلل <b>الوظايف</b> عشان التكلفة تقل. الشغل نفسه متغيرش ‡.'],
    ['Reengineering', 'The <b>process</b> is designed again: the old steps are replaced by new ones.', 'الـ <b>process</b> نفسها بتتصمم من الأول: الخطوات القديمة بتتبدل بخطوات جديدة.']
  ];
  function Words({ ar }) {
    const [k, setK] = useState(0), srv = (x, y, on) => html`<g><rect x=${x} y=${y} width="42" height="15" rx="3" className=${'isv3-bx' + (on ? ' isv3-on' : '')} /><circle cx=${x + 8} cy=${y + 7.5} r="2.4" fill="var(--ok)" /></g>`;
    return html`<figure className="fig"><div className="fig-stage"><div className="isv3-w" dir="ltr">
      <div className="isv3-tabs" role="group" aria-label="Choose a word">${WD.map((s, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${s[0]}</button>`)}</div>
      <svg className="isv3-svg" viewBox="0 0 330 196" role="img" aria-label=${WD[k][0] + ' drawn on one company'}>
        <rect x="4" y="24" width="206" height="168" rx="10" fill="none" className="isv3-ln" /><text x="107" y="16" textAnchor="middle" className="isv3-b">Our company</text>
        ${[0, 1, 2, 3, 4].map(j => html`<g key=${j}>${Per(32 + j * 37, 52, false, k === 2 && j > 2)}${k === 2 && j > 2 && html`<path d=${`M${20 + j * 37} 36l24 30M${44 + j * 37} 36l-24 30`} stroke="var(--pen)" strokeWidth="3" />`}</g>`)}
        ${k === 3 ? html`<g>${box(14, 80, 78, 34, true)}${Tx(53, 97, ['new 1'], 'isv3-b')}<path d="M92 97H118" className="isv3-ln isv3-on" />${Head(120, 97, -90, true)}${box(122, 80, 78, 34, true)}${Tx(161, 97, ['new 2'], 'isv3-b')}</g>`
          : html`<g>${[0, 1, 2].map(j => html`<g key=${j}>${box(14 + j * 66, 80, 54, 34)}${Tx(41 + j * 66, 97, ['step ' + (j + 1)])}${j < 2 && html`<path d=${`M${68 + j * 66} 97H${79 + j * 66}`} className="isv3-ln" />`}</g>`)}</g>`}
        ${k === 0 ? html`<rect x="14" y="132" width="84" height="44" rx="8" fill="none" className="isv3-ln" strokeDasharray="5 5" />` : html`<g>${box(14, 132, 84, 44)}${Tx(56, 154, ['payroll'])}</g>`}
        ${srv(142, 138)}${srv(142, 157)}
        ${k === 0 && html`<g><rect x="236" y="24" width="90" height="168" rx="10" fill="none" className="isv3-ln isv3-on" /><text x="281" y="16" textAnchor="middle" className="isv3-k">Expert</text>${Per(281, 66, true)}${box(241, 132, 80, 44, true)}${Tx(281, 154, ['payroll'], 'isv3-b')}<path d="M98 126H232" className="isv3-ln isv3-on" />${Head(234, 126, -90, true)}</g>`}
        ${k === 1 && html`<g><rect x="236" y="24" width="90" height="168" rx="10" fill="none" className="isv3-ln isv3-on" /><text x="281" y="16" textAnchor="middle" className="isv3-k">Provider</text>
          ${[0, 1, 2].map(j => html`<g key=${j}>${srv(260, 36 + j * 19, true)}</g>`)}<text x="281" y="110" textAnchor="middle">busy</text>${srv(260, 146, true)}<text x="281" y="180" textAnchor="middle">quiet</text><path d="M236 155H192" className="isv3-ln isv3-on" />${Head(188, 155, 90, true)}</g>`}
      </svg></div></div>
      <${Cap} en=${`<b>${WD[k][0]}${k === 1 ? ' computing' : ''}.</b> ${WD[k][1]}`} ar=${`الكلمة دي <b>${WD[k][0]}${k === 1 ? ' computing' : ''}</b>. ${WD[k][2]}`} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => setK((k + 1) % 4)}>Next word ›</button></div></figure>`;
  }

  /* ── section 7: the five forces, tap one ── */
  const FO = [
    { x: 114, y: 106, w: 102, l: ['Competitive', 'rivalry'], n: 'Rivalry among existing competitors', q: 'How strong is the fight today?', e: 'Two food delivery apps cut prices ‡.', a: 'المنافسة بين الشركات الموجودة: الخناقة قوية قد إيه دلوقتي؟ زي تطبيقين توصيل أكل بينزّلوا الأسعار ‡.' },
    { x: 100, y: 6, w: 130, l: ['Threat of', 'new entrants'], n: 'Threat of new entrants', q: 'How easily can a new company enter?', e: 'A new online shop opens at low cost ‡.', a: 'تهديد الداخلين الجداد: سهل قد إيه شركة جديدة تدخل السوق؟ زي محل أونلاين فتح بتكلفة قليلة ‡.' },
    { x: 238, y: 106, w: 90, l: ['Power of', 'customers'], n: 'Bargaining power of customers (buyers)', q: 'Can customers force better prices or service?', e: 'They compare prices online and leave ‡.', a: 'قوة العملاء في التفاوض: يقدروا يجبروك على سعر أو خدمة أحسن؟ زي إنهم يقارنوا الأسعار أونلاين ويمشوا ‡.' },
    { x: 100, y: 206, w: 130, l: ['Threat of', 'substitutes ‡'], n: 'Threat of substitutes ‡', q: 'Can another kind of product do the same job?', e: 'Streaming replaces DVD rental ‡.', a: 'تهديد البدايل ‡: فيه نوع منتج تاني يعمل نفس الشغلانة؟ زي الـ streaming اللي خد مكان تأجير الـ DVD.' },
    { x: 2, y: 106, w: 90, l: ['Power of', 'suppliers ‡'], n: 'Bargaining power of suppliers ‡', q: 'Can suppliers raise prices or limit supply?', e: 'One maker of a needed chip ‡.', a: 'قوة الموردين ‡: يقدروا يغلّوا السعر أو يقللوا الكمية؟ زي chip محتاجينها وليها مصنع واحد بس.' }
  ];
  function Forces({ ar }) {
    const [k, setK] = useState(0), f = FO[k];
    return html`<figure className="fig"><div className="fig-stage"><div className="isv3-w" dir="ltr"><svg className="isv3-svg" viewBox="0 0 330 266" role="group" aria-label="The five forces: rivalry in the middle, with new entrants, customers, substitutes and suppliers around it">
      <path d="M165 60V100M165 206V166M92 133H108M238 133H222" className="isv3-ln" />${Head(165, 103, 0)}${Head(165, 163, 180)}${Head(111, 133, -90)}${Head(219, 133, 90)}
      ${FO.map((o, j) => html`<g key=${j} className="isv3-force" role="button" tabIndex="0" aria-pressed=${String(j === k)} aria-label=${o.n} onClick=${() => setK(j)} onKeyDown=${e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setK(j); } }}>${box(o.x, o.y, o.w, 54, j === k)}${Tx(o.x + o.w / 2, o.y + 27, o.l, j === k ? 'isv3-b' : '')}</g>`)}</svg>
      <div className="isv3-card"><b>${f.n}</b><br/>${f.q}<br/>Example: ${f.e}</div></div></div>
      <${Cap} en="Tap each force. The three without ‡ are in the students' list; the other two complete Porter's five." ar=${f.a} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => setK((k + 1) % 5)}>Next force ›</button></div></figure>`;
  }

  /* ── section 8: productivity, ROI and TCO with the numbers of the notes ── */
  const nf = v => String(Math.round(v)).replace(/\B(?=(\d{3})+$)/g, ','), pc = v => (Math.round(v * 10) / 10) + '%';
  function Measures({ ar }) {
    const [k, setK] = useState(0), [h, setH] = useState(30), [inv, setInv] = useState(100), [pr, setPr] = useState(20), [y, setY] = useState(5);
    const R = (label, val, min, max, step, v, set) => html`<label className="isv3-rg"><span>${label}</span><b>${val}</b><input type="range" min=${min} max=${max} step=${step} value=${v} onInput=${e => set(+e.target.value)} onChange=${() => {}} aria-label=${label} /></label>`;
    const parts = [['Purchase', 50000, 'var(--fig-k, var(--k-is))'], ['Training', 10000, 'var(--graphite)'], ['Support, ' + y + (y === 1 ? ' year' : ' years') + ' × 8,000', 8000 * y, 'var(--pen)']], tco = 60000 + 8000 * y;
    const C = [
      ['<b>Productivity ‡</b> = output / input × 100%. The consultant is paid for 40 hours; the billed hours are the output.', 'الـ <b>productivity</b> ‡ هي الناتج على المدخل. الاستشاري بياخد أجر 40 ساعة، والساعات المحسوبة على العملاء هي الناتج.'],
      ['<b>ROI ‡</b> = additional profit / investment × 100%. A bigger investment with the same profit gives a smaller ROI.', 'الـ <b>ROI</b> ‡ هو الربح الإضافي على الاستثمار. لو صرفت أكتر والربح زي ما هو، النسبة بتقل.'],
      ['<b>TCO ‡</b> = all the costs over the life of the system, not only the price. The support grows every year.', 'الـ <b>TCO</b> ‡ هو كل التكاليف طول عمر النظام، مش السعر بس. والدعم بيزيد كل سنة.']][k];
    return html`<figure className="fig"><div className="fig-stage"><div className="isv3-w" dir="ltr">
      <div className="isv3-tabs isv3-t3" role="group" aria-label="Choose a measure">${['Productivity', 'ROI', 'TCO'].map((s, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${s}</button>`)}</div>
      ${k === 0 && html`<div><div className="isv3-calc">${h} / 40 × 100%<strong>= ${pc(h / 40 * 100)}</strong></div>${R('Hours billed to customers', h + ' h', 0, 40, 1, h, setH)}</div>`}
      ${k === 1 && html`<div><div className="isv3-calc">${nf(pr * 1000)} / ${nf(inv * 1000)} × 100%<strong>= ${pc(pr / inv * 100)}</strong></div>${R('Additional profit', nf(pr * 1000), 0, 60, 5, pr, setPr)}${R('Investment', nf(inv * 1000), 50, 200, 10, inv, setInv)}</div>`}
      ${k === 2 && html`<div><div className="isv3-calc">50,000 + 10,000 + ${nf(8000 * y)}<strong>= ${nf(tco)}</strong></div><div className="isv3-stk">${parts.map((p, j) => html`<span key=${j} style=${{ width: p[1] / 140000 * 100 + '%', background: p[2] }}></span>`)}</div>
        <div className="isv3-lg">${parts.map((p, j) => html`<span key=${j}><i style=${{ background: p[2] }}></i>${p[0]}<b>${nf(p[1])}</b></span>`)}</div>${R('Years of use', y, 1, 10, 1, y, setY)}</div>`}
      </div></div><${Cap} en=${C[0]} ar=${C[1]} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => { setH(30); setInv(100); setPr(20); setY(5); }}>↻ Reset</button></div></figure>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'is-org-system': OrgSystem, 'is-value-chain': ValueChain, 'is-supply-chain': SupplyChain, 'is-structures': Structures, 'is-change': Change, 'is-reengineering': Reengineer, 'is-four-words': Words, 'is-five-forces': Forces, 'is-measures': Measures });
})();

/* ── part L4 ── */
/* ── part L4 ── */
// Introduction to Information Systems visuals, Lecture 4 (CPU, memory and processing): Figure 3.1 piece by piece, the machine cycle on total = price + tax, the clock-speed slider,
// the storage-unit converter, RAM and ROM with a power switch (Figure 3.4), the cache controller (Figure 3.5), coprocessor and multicore timelines, SIMD and MIMD, the four look-alike terms.
// Everything comes from the lecture's notes; the numbers of our own examples are marked as ours.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar, pop } = window.FIGKIT;
  const CSS = `
.isv4-svg{ display:block; width:100%; height:auto; max-width:460px !important; margin:0 auto; }
.isv4-svg text{ fill:var(--ink); font-family:var(--body); font-size:15px; }
.isv4-svg text.isv4-mu{ fill:var(--graphite); } .isv4-svg text.isv4-k{ fill:var(--fig-k); font-weight:700; } .isv4-svg text.isv4-b{ font-weight:700; }
.isv4-svg text.isv4-r{ fill:var(--pen); font-weight:700; } .isv4-svg text.isv4-g{ fill:var(--ok); font-weight:700; }
.isv4-bx{ fill:var(--paper); stroke:var(--graphite); stroke-width:1.5; transition:fill .4s, stroke .4s; }
.isv4-bx.isv4-on{ fill:color-mix(in srgb, var(--fig-k) 20%, var(--paper)); stroke:var(--fig-k); stroke-width:2.6; }
.isv4-bx.isv4-hit{ fill:color-mix(in srgb, var(--ok) 18%, var(--paper)); stroke:var(--ok); stroke-width:2.6; }
.isv4-bx.isv4-mis{ fill:color-mix(in srgb, var(--pen) 13%, var(--paper)); stroke:var(--pen); stroke-width:2.6; }
.isv4-bx.isv4-out{ fill:none; stroke-dasharray:5 4; }
.isv4-ln{ fill:none; stroke:var(--graphite); stroke-width:2; stroke-linejoin:round; } .isv4-ln.isv4-on{ stroke:var(--fig-k); stroke-width:3.2; }
.isv4-ln.isv4-hit{ stroke:var(--ok); stroke-width:3.2; } .isv4-ln.isv4-mis{ stroke:var(--pen); stroke-width:3.2; }
.isv4-w{ max-width:460px; margin:0 auto; color:var(--ink); font-size:.88rem; line-height:1.35; }
.isv4-tabs{ display:grid; grid-auto-flow:column; grid-auto-columns:minmax(0,1fr); gap:5px; margin:0 0 8px; }
.isv4-tabs.isv4-t2{ grid-auto-flow:row; grid-template-columns:repeat(2, minmax(0,1fr)); }
.isv4-tabs button{ font:700 .82rem/1.2 var(--body); min-height:36px; padding:4px 2px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.isv4-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.isv4-tabs button:disabled{ opacity:.5; cursor:default; }
.isv4-rg{ display:grid; grid-template-columns:1fr auto; gap:0 10px; align-items:center; margin:6px 0 0; }
.isv4-rg input{ grid-column:1 / -1; width:100%; margin:0; min-height:30px; accent-color:var(--fig-s); }
.isv4-rows{ display:grid; grid-template-columns:auto minmax(0,1fr); border:1px solid var(--line); border-radius:9px; background:var(--paper); overflow:hidden; margin-top:6px; }
.isv4-rows > span{ padding:6px 9px; border-top:1px solid var(--line); } .isv4-rows > span:nth-child(-n+2){ border-top:0; } .isv4-rows > span:nth-child(odd){ color:var(--graphite); } .isv4-rows > span:nth-child(even){ font-weight:700; text-align:right; }
.isv4-lab{ margin:6px 0 3px; color:var(--graphite); font-weight:600; font-size:.84rem; }
.isv4-in{ display:flex; gap:8px; align-items:center; } .isv4-in input{ width:110px; min-width:0; font:700 1rem/1 var(--body); min-height:38px; padding:0 8px; border:1.5px solid var(--fig-k); border-radius:8px; background:var(--paper); color:var(--ink); }
.isv4-ans{ border:1.5px solid var(--fig-k); border-radius:9px; background:var(--paper); padding:8px 10px; margin-top:8px; min-height:92px; overflow-wrap:anywhere; }
.isv4-ans b{ display:block; font-size:1.06rem; color:var(--fig-k); }
.isv4-two{ display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:8px; margin-top:6px; }
.isv4-two > div{ border:1.5px solid var(--line); border-radius:9px; background:var(--paper); padding:7px 8px; min-height:74px; transition:border-color .3s; }
.isv4-two > div b{ display:block; } .isv4-two > div.isv4-full{ border-color:var(--ok); } .isv4-two > div.isv4-lost{ border-color:var(--pen); border-style:dashed; color:var(--graphite); }
.isv4-gt{ display:grid; gap:7px; } .isv4-gt > div{ display:grid; grid-template-columns:92px minmax(0,1fr); gap:8px; align-items:center; font-weight:700; line-height:1.2; }
.isv4-gt .isv4-tr{ display:grid; grid-template-columns:repeat(5, minmax(0,1fr)); gap:2px; background:var(--paper-2); border:1px solid var(--line); border-radius:6px; padding:2px; min-height:38px; }
.isv4-gt i{ font:700 .78rem/32px var(--body); text-align:center; border-radius:4px; background:var(--fig-s); color:#fff; animation:isv4-in .35s both; } .isv4-gt i.isv4-m{ background:var(--paper); color:var(--ink); box-shadow:inset 0 0 0 2px var(--fig-k); }
@keyframes isv4-in{ from{ opacity:0; transform:scaleX(.3); } }
.isv4-px{ display:grid; grid-template-columns:repeat(4, minmax(0,1fr)); gap:6px; text-align:center; }
.isv4-px > div{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:5px 2px; font-size:.82rem; line-height:1.3; }
.isv4-px b{ display:block; } .isv4-px em{ display:block; font:800 .95rem/1.5 var(--body); color:var(--fig-k); }
.isv4-px u{ display:block; height:34px; margin:4px 6px; border-radius:5px; border:1px solid var(--graphite); text-decoration:none; transition:background .8s; }
.isv4-one{ text-align:center; border:1.5px solid var(--fig-k); border-radius:8px; padding:5px 8px; margin:0 0 8px; background:var(--paper); min-height:34px; }
.isv4-key{ margin:6px 0 0; text-align:center; font-weight:700; line-height:1.35; min-height:2.7em; }
@media (prefers-reduced-motion: reduce){ .isv4-bx, .isv4-px u{ transition:none; } .isv4-gt i{ animation:none; } }
`;
  if (!document.getElementById('isv4-css')) { const s = document.createElement('style'); s.id = 'isv4-css'; s.textContent = CSS; document.head.appendChild(s); }
  const c = (...a) => a.filter(Boolean).join(' ');
  // an arrow head at (x, y); r = 0 points down, 180 up, 90 left, -90 right
  const Head = (x, y, r, k) => html`<path d="M-5 -7 L0 0 L5 -7" transform=${`translate(${x} ${y}) rotate(${r})`} className=${c('isv4-ln', k)} />`;
  const Bx = (x, y, w, h, k) => html`<rect x=${x} y=${y} width=${w} height=${h} rx="6" className=${c('isv4-bx', k)} />`;
  const Tx = (x, y, s, k, a = 'middle') => html`<text x=${x} y=${y} textAnchor=${a} className=${k || ''}>${s}</text>`;

  /* ── section 1: Figure 3.1, one component at a time ── */
  function Fig31({ ar }) {
    const steps = [
      { en: 'Component 1, the <b>CPU</b>: the control unit and the arithmetic/logic unit side by side, with the register area under them.', ar: 'أول مكوّن هو الـ <b>CPU</b>: الـ control unit جنب الـ ALU، وتحتهم الـ register area.' },
      { en: '<b>Memory (primary storage)</b> has its own box, inside the processing device.', ar: 'الـ <b>memory (primary storage)</b> في صندوق لوحدها، بس جوه الـ processing device.' },
      { en: '<b>Input devices</b> are on the left.', ar: 'على الشمال الـ <b>input devices</b>.' },
      { en: '<b>Output devices</b> are on the right.', ar: 'على اليمين الـ <b>output devices</b>.' },
      { en: '<b>Secondary storage</b> is under the processing device.', ar: 'تحت الـ processing device هتلاقي الـ <b>secondary storage</b>.' },
      { en: '<b>Communications devices</b> are on top. That makes <b>six</b> components, and each outside box has a <b>two-way arrow</b>.', ar: 'فوق الـ <b>communications devices</b>. كده بقوا <b>ستة</b>، وكل صندوق بره متوصل بـ <b>سهم رايح جاي</b>.' }
    ];
    const [i, ctl] = useSteps(6, 3000), on = j => i === j ? 'isv4-on' : '';
    return html`<figure className="fig"><div className="fig-stage"><svg className="isv4-svg" viewBox="0 0 330 252" role="img" aria-label="Figure 3.1: the processing device in the middle, joined by two-way arrows to input, output, communications devices and secondary storage">
      ${Bx(84, 50, 162, 150, '')}${Tx(165, 67, 'Processing device', 'isv4-b')}
      ${Bx(90, 74, 62, 40, on(0))}${Tx(121, 91, 'Control')}${Tx(121, 107, 'unit')}${Bx(156, 74, 84, 40, on(0))}${Tx(198, 91, 'Arithmetic')}${Tx(198, 107, '/logic unit')}
      ${Bx(90, 118, 150, 24, on(0))}${Tx(165, 135, 'Register area')}
      <g className=${pop(i >= 1)}>${Bx(90, 150, 150, 44, on(1))}${Tx(165, 168, 'Memory')}${Tx(165, 185, '(primary storage)')}</g>
      <g className=${pop(i >= 2)}>${Bx(2, 100, 60, 46, on(2))}${Tx(32, 119, 'Input')}${Tx(32, 136, 'devices')}<path d="M65 123H81" className=${c('isv4-ln', on(2))} />${Head(64, 123, 90, on(2))}${Head(82, 123, -90, on(2))}</g>
      <g className=${pop(i >= 3)}>${Bx(268, 100, 60, 46, on(3))}${Tx(298, 119, 'Output')}${Tx(298, 136, 'devices')}<path d="M249 123H265" className=${c('isv4-ln', on(3))} />${Head(248, 123, 90, on(3))}${Head(266, 123, -90, on(3))}</g>
      <g className=${pop(i >= 4)}>${Bx(80, 222, 170, 27, on(4))}${Tx(165, 241, 'Secondary storage')}<path d="M165 203V219" className=${c('isv4-ln', on(4))} />${Head(165, 202, 180, on(4))}${Head(165, 220, 0, on(4))}</g>
      <g className=${pop(i >= 5)}>${Bx(70, 2, 190, 27, on(5))}${Tx(165, 21, 'Communications devices')}<path d="M165 32V47" className=${c('isv4-ln', on(5))} />${Head(165, 31, 180, on(5))}${Head(165, 48, 0, on(5))}</g></svg></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 3: Figure 3.2, the machine cycle on total = price + tax (the numbers are ours) ── */
  function Cycle({ ar }) {
    const steps = [
      { en: '<b>Step 1, Fetch.</b> The "add" instruction and its data are read from memory into the processor. (Our numbers.)', ar: 'الخطوة 1 <b>Fetch</b>: أمر الجمع والـ data بيتقروا من الـ memory لجوه الـ processor. (الأرقام من عندنا.)' },
      { en: '<b>Step 2, Decode.</b> The control unit understands what to do. Here the <b>instruction phase (I-time)</b> ends.', ar: 'الخطوة 2 <b>Decode</b>: الـ control unit بيفهم المطلوب. وهنا خلصت الـ <b>instruction phase (I-time)</b>.' },
      { en: '<b>Step 3, Execute.</b> The ALU makes the computation. The <b>execution phase (E-time)</b> has started.', ar: 'الخطوة 3 <b>Execute</b>: الـ ALU بيعمل الحسبة. وهنا بدأت الـ <b>execution phase (E-time)</b>.' },
      { en: '<b>Step 4, Store.</b> The result is stored in the registers or in memory (here: in memory).', ar: 'الخطوة 4 <b>Store</b>: الناتج بيتخزن في الـ registers أو في الـ memory (هنا في الـ memory).' },
      { en: 'I-time + E-time = <b>one machine cycle</b>. Then the CPU repeats it for the next instruction.', ar: 'المرحلتين مع بعض <b>machine cycle واحدة</b>. وبعدها الـ CPU يعيدها مع الـ instruction اللي بعدها.' }
    ];
    const [i, ctl] = useSteps(5, 3800), on = j => i === j || i === 4 ? 'isv4-on' : '';
    const cell = (x, s, k) => html`<g><rect x=${x} y="223" width="92" height="22" rx="4" className=${c('isv4-bx', k)} />${Tx(x + 46, 239, s)}</g>`;
    return html`<figure className="fig"><div className="fig-stage"><svg className="isv4-svg" viewBox="0 0 330 260" role="img" aria-label="Figure 3.2: fetch from memory, decode in the control unit, execute in the ALU, store back in memory">
      ${Bx(4, 3, 322, 254, '')}${Tx(165, 20, 'Processing device', 'isv4-b')}
      ${Bx(14, 28, 148, 82, on(1))}${Tx(88, 46, 'Control unit', 'isv4-b')}${Tx(88, 64, '(2) Decode', i === 1 ? 'isv4-k' : '')}${Tx(88, 82, 'I-time')}
      <g className=${pop(i === 1)}>${Tx(88, 101, '"add them"', 'isv4-k')}</g>
      ${Bx(168, 28, 148, 82, on(2))}${Tx(242, 46, 'ALU', 'isv4-b')}${Tx(242, 64, '(3) Execute', i === 2 ? 'isv4-k' : '')}${Tx(242, 82, 'E-time')}
      <g className=${pop(i === 2)}>${Tx(242, 101, '100 + 14 = 114', 'isv4-k')}</g>
      ${Bx(14, 116, 302, 46, i === 0 || i >= 3 ? 'isv4-on' : '')}${Tx(22, 134, '(1) Fetch', i === 0 ? 'isv4-k' : '', 'start')}${Tx(165, 134, 'Registers', 'isv4-b')}${Tx(308, 134, '(4) Store', i === 3 ? 'isv4-k' : '', 'end')}
      ${Tx(165, 153, i < 2 ? 'ADD, 100, 14' : '114', 'isv4-k')}
      <path d="M48 200V166" className=${c('isv4-ln', on(0))} />${Head(48, 165, 180, on(0))}<path d="M282 164V198" className=${c('isv4-ln', on(3))} />${Head(282, 199, 0, on(3))}
      ${i === 0 && Tx(60, 187, 'instruction + data', 'isv4-k', 'start')}${i === 3 && Tx(270, 187, 'result', 'isv4-k', 'end')}
      ${Bx(14, 202, 302, 48, i === 0 || i >= 3 ? 'isv4-on' : '')}${Tx(165, 218, 'Memory', 'isv4-b')}${cell(20, 'price = 100')}${cell(119, 'tax = 14')}${cell(218, i >= 3 ? 'total = 114' : 'total = ?', i >= 3 ? 'isv4-hit' : '')}</svg></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 5: clock speed and the time of one cycle ── */
  function Clock({ ar }) {
    const [v, setV] = useState(32), g = v / 10, ns = 1 / g, ps = 1000 / g, W = 300 / (2 * g);
    const ex = (x, d) => { const r = +x.toFixed(d); return (Math.abs(r - x) > 1e-9 ? '≈ ' : '') + r.toLocaleString('en-US', { maximumFractionDigits: d }); };
    let d = 'M15 52'; for (let j = 0, x = 0; x < 299.9; j++) { const a = Math.min(300, x + W / 2), b = Math.min(300, x + W); d += `V20H${(15 + a).toFixed(2)}` + (a < 300 ? `V52H${(15 + b).toFixed(2)}` : ''); x += W; }
    return html`<figure className="fig"><div className="fig-stage"><div className="isv4-w" dir="ltr">
      <svg className="isv4-svg" viewBox="0 0 330 92" role="img" aria-label="The clock pulses that happen in two nanoseconds"><path d=${d} className="isv4-ln isv4-on" /><path d="M15 66H315" className="isv4-ln" /><path d="M15 61V71M165 61V71M315 61V71" className="isv4-ln" />${Tx(15, 87, '0', 'isv4-mu')}${Tx(165, 87, '1 ns', 'isv4-mu')}${Tx(328, 87, '2 ns', 'isv4-mu', 'end')}</svg>
      <label className="isv4-rg"><span>Clock speed</span><b>${g.toFixed(1)} GHz</b><input type="range" min="5" max="50" step="1" value=${v} onInput=${e => setV(+e.target.value)} onChange=${() => {}} aria-label="Clock speed in gigahertz" /></label>
      <div className="isv4-rows"><span>Cycles per second</span><span>${g} billion</span><span>One cycle = 1 / ${g}</span><span>${ex(ns, 4)} ns</span><span>In picoseconds</span><span>${ex(ps, 1)} ps</span></div></div></div>
      <${Cap} en=${v === 32 ? 'Lecture example: <b>3.2 GHz = 3.2 billion cycles per second</b>. Move the slider.' : v > 32 ? '<b>Higher</b> clock speed: the pulses are closer, so instructions are completed <b>faster</b>.' : '<b>Lower</b> clock speed: a longer interval between pulses, so instructions take longer.'}
        ar=${v === 32 ? 'مثال المحاضرة: السرعة دي معناها <b>3.2 مليار cycle في الثانية</b>. حرّك المؤشر.' : v > 32 ? 'كل ما السرعة <b>زادت</b>، النبضات قربت من بعض، والـ instructions خلصت <b>أسرع</b>.' : 'كل ما السرعة <b>قلت</b>، الوقت بين النبضات طول، والـ instructions خدت وقت أكتر.'} showAr=${ar} />
      <div className="fig-bar"><button className="fig-btn" onClick=${() => setV(20)}>2 GHz</button><span className="grow"></span><button className="fig-btn" onClick=${() => setV(32)}>↻ 3.2 GHz</button></div></figure>`;
  }

  /* ── section 6: the storage-unit converter ── */
  const UN = ['B', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB'], UNAME = ['bytes', 'kilobytes', 'megabytes', 'gigabytes', 'terabytes', 'petabytes', 'exabytes'];
  const big = x => Number.isInteger(x) ? BigInt(x).toLocaleString('en-US') : x.toLocaleString('en-US', { maximumFractionDigits: 6 });
  function Units({ ar }) {
    const [s, setS] = useState('4'), [f, setF] = useState(3), [to, setTo] = useState(2);
    const ok = /^\d{1,6}(\.\d{1,3})?$/.test(s.trim()), v = ok ? Number(s.trim()) : 0, n = f - to, k = Math.abs(n), P = Math.pow(1024, k), r = n >= 0 ? v * P : v / P;
    const pw = k === 1 ? '1,024' : html`1,024<sup>${k}</sup>`;
    const row = (cur, set, name) => html`<div className="isv4-tabs" role="group" aria-label=${name}>${UN.map((u, j) => html`<button key=${j} aria-pressed=${String(cur === j)} onClick=${() => set(j)}>${u}</button>`)}</div>`;
    const tiny = ok && v > 0 && r < 0.001, set = (a, b, d) => { setS(a); setF(b); setTo(d); };
    return html`<figure className="fig"><div className="fig-stage"><div className="isv4-w" dir="ltr">
      <label className="isv4-in"><input type="text" inputMode="decimal" maxLength="10" value=${s} onInput=${e => setS(e.target.value)} onChange=${() => {}} aria-label="Amount to convert" /><span>${UNAME[f]}</span></label>
      <p className="isv4-lab">From</p>${row(f, setF, 'From unit')}<p className="isv4-lab">To</p>${row(to, setTo, 'To unit')}
      <div className="isv4-ans" aria-live="polite">${!ok ? 'Type a number such as 4 or 2.5' : k === 0 ? html`Same unit<b>${big(v)} ${UN[to]}</b>` : html`${k} step${k > 1 ? 's' : ''} to a ${n > 0 ? 'smaller' : 'larger'} unit: ${big(v)} ${n > 0 ? '×' : '/'} ${pw}<b>${tiny ? 'less than 0.001' : big(r)} ${UN[to]}</b>${to === 0 && Number.isInteger(r) ? `× 8 = ${big(r * 8)} bits` : ''}`}</div></div></div>
      <${Cap} en="To a <b>smaller</b> unit: <b>multiply</b> by 1,024 for each step. To a <b>larger</b> unit: <b>divide</b>." ar="رايح لوحدة <b>أصغر</b>: <b>اضرب</b> في 1,024 مع كل خطوة. رايح لوحدة <b>أكبر</b>: <b>اقسم</b>." showAr=${ar} />
      <div className="fig-bar"><button className="fig-btn" onClick=${() => set('6144', 2, 3)}>6144 MB</button><button className="fig-btn" onClick=${() => set('3', 1, 0)}>3 KB</button><span className="grow"></span><button className="fig-btn" onClick=${() => set('4', 3, 2)}>↻ 4 GB</button></div></figure>`;
  }

  /* ── section 8: Figure 3.4 with a power switch ── */
  function RamRom({ ar }) {
    const [p, setP] = useState(true), [full, setFull] = useState(true), [nw, setNw] = useState(true);
    const ra = full ? 'isv4-hit' : 'isv4-mis', leaf = (x, w, s, k) => html`<g>${Bx(x, 134, w, 25, k)}${Tx(x + w / 2, 152, s)}</g>`;
    return html`<figure className="fig"><div className="fig-stage"><div className="isv4-w" dir="ltr">
      <svg className="isv4-svg" viewBox="0 0 330 162" role="img" aria-label="Figure 3.4: memory types split into volatile RAM and nonvolatile ROM">
        <path d="M165 26V36M88 46V36H262V46M88 71V80M262 71V80M88 107V120M32 134V120H148V134M92 120V134M262 107V120M229 134V120H296V134" className="isv4-ln" style=${{ strokeWidth: 1.6 }} />
        ${Bx(105, 2, 120, 24, '')}${Tx(165, 19, 'Memory types', 'isv4-b')}${Bx(43, 46, 90, 25, '')}${Tx(88, 63, 'Volatile')}${Bx(212, 46, 100, 25, '')}${Tx(262, 63, 'Nonvolatile')}
        ${Bx(58, 80, 60, 27, ra)}${Tx(88, 99, 'RAM', 'isv4-b')}${Bx(232, 80, 60, 27, 'isv4-hit')}${Tx(262, 99, 'ROM', 'isv4-b')}
        ${leaf(2, 60, 'SDRAM', ra)}${leaf(66, 53, 'DRAM', ra)}${leaf(123, 51, nw ? 'SRAM' : 'EDO', ra)}${leaf(202, 55, 'PROM', 'isv4-hit')}${leaf(264, 64, 'EPROM', 'isv4-hit')}</svg>
      <div className="isv4-two"><div className=${full ? 'isv4-full' : 'isv4-lost'}><b>RAM</b>${full ? 'Your open program and its data' : 'Empty: contents lost'}</div><div className="isv4-full"><b>ROM</b>Fixed instructions, still here</div></div></div></div>
      <${Cap} en=${!p ? 'Power off: <b>RAM is volatile</b>, so its contents are lost. <b>ROM is nonvolatile</b>, so its contents stay.' : full ? 'Power on: both hold their contents. Now switch the power <b>off</b>.' : 'The power is back, but the RAM is still <b>empty</b>. Open the program again.'}
        ar=${!p ? 'الكهربا فصلت: الـ RAM تعتبر <b>volatile</b> فاللي فيها ضاع. والـ ROM تعتبر <b>nonvolatile</b> فاللي فيها موجود.' : full ? 'الكهربا شغالة، والاتنين محتفظين باللي فيهم. دلوقتي <b>افصل</b> الكهربا.' : 'الكهربا رجعت، بس الـ RAM لسه <b>فاضية</b>. افتح البرنامج تاني.'} showAr=${ar} />
      <div className="fig-bar"><button className="fig-btn solid" onClick=${() => { if (p) setFull(false); setP(!p); }}>${p ? 'Power off' : 'Power on'}</button><button className="fig-btn" disabled=${!p || full} onClick=${() => setFull(true)}>Open program</button><span className="grow"></span><button className="fig-btn" onClick=${() => setNw(!nw)}>${nw ? 'Older figure' : 'Newer figure'}</button></div></figure>`;
  }

  /* ── section 9: Figure 3.5, hit or miss (a tiny cache of our own: 2 places, the one used longest ago leaves) ── */
  function Cache({ ar }) {
    const S0 = { c: [], q: null, hit: false, h: 0, m: 0, out: null }, [s, setS] = useState(S0);
    const ask = x => setS(o => { const hit = o.c.includes(x), rest = o.c.filter(y => y !== x), out = !hit && rest.length === 2 ? rest[1] : null; return { c: [x, ...rest].slice(0, 2), q: x, hit, h: o.h + (hit ? 1 : 0), m: o.m + (hit ? 0 : 1), out }; });
    const k = s.q == null ? '' : s.hit ? 'isv4-hit' : 'isv4-mis', kh = s.q && s.hit ? 'isv4-hit' : '', km = s.q && !s.hit ? 'isv4-mis' : '', tk = s.hit ? 'isv4-g' : 'isv4-r', slots = [...s.c].sort();
    return html`<figure className="fig"><div className="fig-stage"><div className="isv4-w" dir="ltr">
      <svg className="isv4-svg" viewBox="0 0 330 190" role="img" aria-label="Figure 3.5: the CPU asks the cache controller, which looks in the cache memory and, on a miss, in the main memory">
        ${Bx(3, 38, 62, 48, k)}${Tx(34, 60, 'CPU', 'isv4-b')}${Tx(34, 78, s.q ? 'wants ' + s.q : '', tk)}
        ${Bx(98, 38, 92, 48, k)}${Tx(144, 59, 'Cache')}${Tx(144, 76, 'controller')}
        ${Bx(238, 20, 90, 84, kh)}${Tx(283, 38, 'Cache')}${Tx(283, 54, 'memory')}
        ${[0, 1].map(j => html`<g key=${j}><rect x=${248 + j * 37} y="64" width="33" height="30" rx="4" className=${c('isv4-bx', slots[j] && slots[j] === s.q && k)} />${Tx(264.5 + j * 37, 84, slots[j] || '', 'isv4-b')}</g>`)}
        ${Bx(62, 138, 208, 50, km)}${Tx(71, 168, 'Main', '', 'start')}${Tx(107, 168, 'memory', '', 'start')}
        ${['A', 'B', 'C'].map((x, j) => html`<g key=${x}><rect x=${174 + j * 31} y="148" width="28" height="30" rx="4" className=${c('isv4-bx', !s.hit && s.q === x && 'isv4-mis')} />${Tx(188 + j * 31, 168, x, 'isv4-b')}</g>`)}
        <path d="M68 62H95" className=${c('isv4-ln', k)} />${Head(67, 62, 90, k)}${Head(96, 62, -90, k)}
        <path d="M193 62H235" className=${c('isv4-ln', kh)} />${Head(192, 62, 90, kh)}${Head(236, 62, -90, kh)}${Tx(214, 52, 'hit', kh ? 'isv4-g' : 'isv4-mu')}
        <path d="M144 89V135" className=${c('isv4-ln', km)} />${Head(144, 88, 180, km)}${Head(144, 136, 0, km)}${Tx(152, 118, 'miss', km ? 'isv4-r' : 'isv4-mu', 'start')}</svg>
      <p className="isv4-key" style=${{ minHeight: 0 }}>${`Hits: ${s.h} · Misses: ${s.m}`}</p></div></div>
      <${Cap} en=${s.q == null ? 'Ask for data A, B or C, some of them more than once. (A tiny cache of our own with 2 places.)' : s.hit ? `<b>Hit:</b> ${s.q} is in the cache, so it is taken from there: fast.` : `<b>Miss:</b> ${s.q} was not in the cache, so it is brought from main memory. Now a copy is in the cache${s.out ? `, in the place of ${s.out}` : ''}.`}
        ar=${s.q == null ? 'اطلب A أو B أو C، وكرّر منهم. (ده cache صغير من عندنا فيه مكانين بس.)' : s.hit ? `ده <b>hit</b>: المطلوب موجود في الـ cache، فأخدناه منها بسرعة.` : `ده <b>miss</b>: المطلوب مش في الـ cache، فجبناه من الـ main memory، وبقى منه نسخة في الـ cache${s.out ? ' مكان حاجة قديمة' : ''}.`} showAr=${ar} />
      <div className="fig-bar">${['A', 'B', 'C'].map(x => html`<button key=${x} className="fig-btn solid" onClick=${() => ask(x)}>Get ${x}</button>`)}<span className="grow"></span><button className="fig-btn" onClick=${() => setS(S0)}>↻ Reset</button></div></figure>`;
  }

  /* ── section 10: one CPU, a coprocessor, two cores: the same five pieces of work (our own example) ── */
  function Coproc({ ar }) {
    const [k, setK] = useState(0);
    const V = [
      ['One CPU', [['CPU', 'W1 M1 W2 M2 W3']], 5, 'One CPU does everything alone: other work (W) and math (M), <b>one after another</b>.', 'الـ CPU لوحده بيعمل كل حاجة <b>ورا بعض</b>: شغل عادي (W) وحسابات (M).'],
      ['+ Coprocessor', [['CPU', 'W1 W2 W3'], ['Math coprocessor', 'M1 M2']], 3, 'The <b>coprocessor</b> executes <b>specific types of instructions</b> (math) while the CPU works on another activity.', 'الـ <b>coprocessor</b> بينفذ <b>نوع معين</b> من الأوامر (الحسابات) والـ CPU شغال في حاجة تانية.'],
      ['Multicore', [['Core 1', 'W1 M1 W2'], ['Core 2', 'M2 W3']], 3, '<b>Two cores</b>: each one is an independent processor that can execute <b>any</b> of the instructions.', 'هنا <b>اتنين cores</b>: كل core معالج مستقل يقدر ينفذ <b>أي</b> instruction منهم.']];
    const v = V[k];
    return html`<figure className="fig"><div className="fig-stage"><div className="isv4-w" dir="ltr"><div className="isv4-tabs" role="group" aria-label="Kind of processor">${V.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${x[0]}</button>`)}</div>
      <div className="isv4-gt" key=${k} style=${{ minHeight: '86px' }}>${v[1].map((r, j) => html`<div key=${j}><span>${r[0]}</span><span className="isv4-tr">${r[1].split(' ').map((x, n) => html`<i key=${n} className=${x[0] === 'M' ? 'isv4-m' : ''} style=${{ animationDelay: n * .22 + 's' }}>${x}</i>`)}</span></div>`)}</div>
      <p className="isv4-key" style=${{ minHeight: 0 }}>Time: ${v[2]} units</p></div></div>
      <${Cap} en=${v[3] + ' (Our own example.)'} ar=${v[4] + ' (مثال من عندنا.)'} showAr=${ar} /></figure>`;
  }

  /* ── section 11: SIMD and MIMD on four pixels (our own numbers; the brightness of a pixel is 0 to 255) ── */
  function Simd({ ar }) {
    const D = [40, 90, 70, 60], [m, setM] = useState(false), [run, setRun] = useState(false);
    const OPS = [['+ 50', x => x + 50], ['× 2', x => x * 2], ['− 30', x => x - 30], ['÷ 2', x => x / 2]], sw = v => { setM(v); setRun(false); };
    return html`<figure className="fig"><div className="fig-stage"><div className="isv4-w" dir="ltr"><div className="isv4-tabs" role="group" aria-label="Approach"><button aria-pressed=${String(!m)} onClick=${() => sw(false)}>SIMD</button><button aria-pressed=${String(m)} onClick=${() => sw(true)}>MIMD</button></div>
      <p className="isv4-one">${m ? 'Four different instructions' : html`One instruction for all: <b>+ 50</b>`}</p>
      <div className="isv4-px">${D.map((d, j) => { const o = m ? OPS[j] : OPS[0], v = run ? o[1](d) : d; return html`<div key=${j}><b>CPU ${j + 1}</b><em>${o[0]}</em><u style=${{ background: `rgb(${v},${v},${v})` }}></u>${run ? `${d} → ${v}` : d}</div>`; })}</div></div></div>
      <${Cap} en=${m ? '<b>MIMD:</b> multiple instruction/multiple data. The processors do <b>different</b> instructions on different data at the same time.' : '<b>SIMD:</b> single instruction/multiple data. All processors do the <b>same</b> instruction on different data: here, brighten 4 pixels.'}
        ar=${m ? 'الـ <b>MIMD</b>: كل processor بينفذ <b>أمر مختلف</b> على data مختلفة، وكله في نفس الوقت.' : 'الـ <b>SIMD</b>: كلهم بينفذوا <b>نفس الأمر</b> على data مختلفة. هنا بنفتّح 4 pixels مرة واحدة.'} showAr=${ar} />
      <div className="fig-bar"><button className="fig-btn solid" onClick=${() => setRun(!run)}>${run ? 'Undo' : 'Run'}</button><span className="grow"></span></div></figure>`;
  }

  /* ── section 12: four terms that look alike, four pictures ── */
  function Four({ ar }) {
    const [k, setK] = useState(0);
    const L = d => html`<path d=${d} className="isv4-ln" style=${{ strokeWidth: 1.8 }} />`, pc = (x, y, s, w = 74) => html`<g>${Bx(x, y, w, 30, 'isv4-on')}${Tx(x + w / 2, y + 20, s)}</g>`;
    const P = [
      html`<g>${Bx(30, 8, 270, 140, 'isv4-out')}${Tx(165, 28, 'One computer system', 'isv4-b')}${pc(50, 88, 'Core 1', 100)}${pc(180, 88, 'Core 2', 100)}${Tx(100, 54, 'instruction')}${Tx(230, 54, 'instruction')}${L('M100 60V84M230 60V84')}${Head(100, 85, 0)}${Head(230, 85, 0)}${Tx(165, 140, 'at the same time', 'isv4-k')}</g>`,
      html`<g>${Bx(95, 4, 140, 28, '')}${Tx(165, 23, 'One big task', 'isv4-b')}${[0, 1, 2, 3].map(j => html`<g key=${j}>${L(`M165 32V42H${43 + j * 81}V52`)}${Head(43 + j * 81, 54, 0)}${Bx(8 + j * 81, 57, 71, 42, 'isv4-on')}${Tx(43 + j * 81, 75, 'CPU ' + (j + 1), 'isv4-b')}${Tx(43 + j * 81, 92, 'part ' + (j + 1))}${L(`M${43 + j * 81} 99V110H165V122`)}</g>`)}${Head(165, 126, 0)}${Bx(85, 129, 160, 26, 'isv4-hit')}${Tx(165, 147, 'Result, faster', 'isv4-b')}</g>`,
      html`<g>${Bx(65, 3, 200, 28, 'isv4-hit')}${Tx(165, 22, 'One common problem', 'isv4-b')}${L('M165 31V46')}${Head(165, 48, 0)}${Bx(100, 51, 130, 28, '')}${Tx(165, 70, 'Control node')}${['University', 'Company', 'Home user'].map((s, j) => html`<g key=${j}>${L(`M165 79V98H${55 + j * 110}V108`)}${Head(55 + j * 110, 110, 0)}${pc(4 + j * 110, 113, s, 102)}</g>`)}${Tx(172, 93, 'shares the work', 'isv4-mu', 'start')}</g>`,
      html`<g><path d="M78 84C44 84 42 48 74 48C78 14 132 6 152 26C176 -2 238 8 238 42C276 40 280 84 246 84Z" className="isv4-bx isv4-on" />${Tx(162, 42, 'Giant cluster', 'isv4-b')}${Tx(162, 60, 'as a host, managed')}${Tx(162, 77, 'by software')}${L('M162 84V118M54 118H276M54 118V128M165 118V128M276 118V128')}${Tx(170, 108, 'the Internet', 'isv4-mu', 'start')}${['Mobile', 'Laptop', 'Desktop'].map((s, j) => html`<g key=${j}>${Bx(14 + j * 111, 129, 80, 26, '')}${Tx(54 + j * 111, 147, s)}</g>`)}</g>`];
    const V = [
      ['Multiprocessing', 'two or more instructions at the same time', '<b>Multiprocessing</b> is about <b>instructions</b>, inside one computer system.', 'الـ <b>multiprocessing</b> كلامه عن <b>instructions</b>، جوه كمبيوتر واحد.'],
      ['Parallel', 'same task, multiple processors, faster results', '<b>Parallel computing</b> is about <b>one task</b> shared by many processors.', 'الـ <b>parallel computing</b> كلامه عن <b>task واحدة</b> متقسمة على كذا processor.'],
      ['Grid', 'collection of computers, multiple owners, common problem', '<b>Grid computing</b> is about separate computers with <b>different owners</b>. (The three owners are our example.)', 'الـ <b>grid computing</b> كمبيوترات منفصلة <b>لكذا مالك</b>. (التلات ملاك مثال من عندنا.)'],
      ['Cloud', 'giant cluster, host, wider variety of applications', '<b>Cloud computing</b> is a <b>host</b> reached over the Internet, such as Google Drive.', 'الـ <b>cloud computing</b> عبارة عن <b>host</b> بنوصله من الـ Internet، زي Google Drive.']];
    const v = V[k];
    return html`<figure className="fig"><div className="fig-stage"><div className="isv4-w" dir="ltr"><div className="isv4-tabs isv4-t2" role="group" aria-label="Term">${V.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${x[0]}</button>`)}</div>
      <svg className="isv4-svg" viewBox="0 0 330 158" role="img" aria-label=${v[0] + ': ' + v[1]}>${P[k]}</svg><p className="isv4-key">Key words: ${v[1]}</p></div></div>
      <${Cap} en=${v[2]} ar=${v[3]} showAr=${ar} /></figure>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'is-fig31': Fig31, 'is-cycle': Cycle, 'is-clock': Clock, 'is-units': Units, 'is-ramrom': RamRom, 'is-cache': Cache, 'is-coproc': Coproc, 'is-simd': Simd, 'is-four': Four });
})();

/* ── part L5 ── */
/* ── part L5 ── */
// Information Systems visuals, Lecture 5: the power cut (RAM, ROM, hard disk), record 10 on tape and on a disk, the RAID sum, three CDs and the capacities to scale, enterprise storage with Figure 3.9,
// data entry / data input / source data automation, the magnetic ink on a check, bar code against RFID, the eight computer types. Everything comes from the lecture's notes; our own examples say so.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar, pop, calm } = window.FIGKIT;
  const CSS = `
.isv5-svg, .isv5-w{ --isv5-k:var(--fig-k, var(--k-is)); --isv5-s:var(--fig-s, var(--s-is)); }
.isv5-svg{ display:block; width:100%; height:auto; max-width:460px !important; margin:0 auto; }
.isv5-svg text{ fill:var(--ink); font-family:var(--body); }
.isv5-svg text.isv5-mu{ fill:var(--graphite); } .isv5-svg text.isv5-tk{ fill:var(--isv5-k); font-weight:700; } .isv5-svg text.isv5-tr{ fill:var(--pen); font-weight:700; } .isv5-svg text.isv5-tg{ fill:var(--ok); font-weight:700; } .isv5-svg text.isv5-b{ font-weight:700; }
.isv5-bx{ fill:var(--paper); stroke:var(--graphite); stroke-width:1.6; transition:fill .4s, stroke .4s; }
.isv5-bx.isv5-hot{ fill:color-mix(in srgb, var(--isv5-k) 22%, var(--paper)); stroke:var(--isv5-k); stroke-width:2.4; }
.isv5-ln{ fill:none; stroke:var(--graphite); stroke-width:2; stroke-linecap:round; stroke-linejoin:round; } .isv5-ln.isv5-hot{ stroke:var(--isv5-k); stroke-width:3; }
.isv5-mv{ transition:transform .9s ease-in-out; }
.isv5-w{ max-width:460px; margin:0 auto; color:var(--ink); }
.isv5-c3{ display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:6px; }
.isv5-dev{ border:1.6px solid var(--graphite); border-radius:9px; background:var(--paper); padding:6px 5px; text-align:center; font-size:.8rem; line-height:1.25; transition:background .4s; }
.isv5-dev b{ display:block; font-size:.92rem; } .isv5-dev small{ display:block; font-size:.76rem; color:var(--graphite); }
.isv5-dev.isv5-off{ background:var(--paper-2); }
.isv5-pl{ display:grid; gap:3px; align-content:end; height:78px; margin-top:5px; padding:3px; border-radius:6px; background:var(--paper-2); }
.isv5-pl span{ display:block; border-radius:4px; background:var(--isv5-s); color:#fff; font-weight:600; font-size:.75rem; line-height:16px; height:16px; }
.isv5-pl em{ font-style:normal; color:var(--graphite); font-size:.78rem; align-self:center; } .isv5-pl em.isv5-lost{ color:var(--pen); font-weight:700; }
.isv5-bt{ display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:6px; margin-top:8px; } .isv5-bt.isv5-two{ grid-template-columns:repeat(2, minmax(0,1fr)); }
.isv5-bt button, .isv5-ty button{ font:700 .82rem/1.2 var(--body); min-height:38px; padding:5px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.isv5-bt button:disabled{ opacity:.45; cursor:default; } .isv5-bt button.isv5-cut{ border-color:var(--pen); color:var(--pen); }
.isv5-bt button[aria-pressed="true"]{ background:var(--isv5-s); border-color:transparent; color:#fff; }
.isv5-rg{ display:grid; grid-template-columns:1fr auto; gap:2px 10px; align-items:center; margin:8px 0 0; font-size:.86rem; line-height:1.3; }
.isv5-rg input{ grid-column:1 / -1; width:100%; margin:0; min-height:28px; accent-color:var(--isv5-s); }
.isv5-sum{ margin:8px 0 0; text-align:center; font-weight:700; font-size:.95rem; line-height:1.35; min-height:2.7em; display:grid; place-content:center; }
.isv5-ty{ display:grid; grid-template-columns:repeat(4, minmax(0,1fr)); gap:6px; }
.isv5-ty button{ padding:4px; } .isv5-ty button svg{ width:100% !important; max-width:64px !important; height:auto; margin:0 auto; } .isv5-ty button[aria-pressed="true"]{ border-color:var(--isv5-k); box-shadow:0 0 0 1.5px var(--isv5-k); background:color-mix(in srgb, var(--isv5-k) 14%, var(--paper)); }
.isv5-card{ border:1.5px solid var(--isv5-k); border-radius:9px; background:var(--paper); padding:8px 10px; margin-top:8px; font-size:.88rem; line-height:1.4; min-height:92px; }
.isv5-card b{ display:block; font-size:1rem; color:var(--isv5-k); }
@media (prefers-reduced-motion: reduce){ .isv5-mv, .isv5-bx, .isv5-dev{ transition:none; } }
`;
  if (!document.getElementById('isv5-css')) { const s = document.createElement('style'); s.id = 'isv5-css'; s.textContent = CSS; document.head.appendChild(s); }
  const Head = (x, y, r, on) => html`<path d="M-5 -8 L0 0 L5 -8" transform=${`translate(${x} ${y}) rotate(${r})`} className=${'isv5-ln' + (on ? ' isv5-hot' : '')} />`;
  // a line with a head at the end, or at both ends
  const Arr = (x1, y1, x2, y2, on, both) => { const a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI; return html`<g><path d=${`M${x1} ${y1}L${x2} ${y2}`} className=${'isv5-ln' + (on ? ' isv5-hot' : '')} />${Head(x2, y2, a - 90, on)}${both && Head(x1, y1, a + 90, on)}</g>`; };
  const Cyl = (x, y, w, h, on) => html`<g><path d=${`M${x - w / 2} ${y - h / 2 + 6}v${h - 12}a${w / 2} 6 0 0 0 ${w} 0v${12 - h}`} className=${'isv5-bx' + (on ? ' isv5-hot' : '')} /><ellipse cx=${x} cy=${y - h / 2 + 6} rx=${w / 2} ry="6" className=${'isv5-bx' + (on ? ' isv5-hot' : '')} /></g>`;
  const PC = (x, y, on) => html`<g><rect x=${x - 19} y=${y - 17} width="38" height="26" rx="3" className=${'isv5-bx' + (on ? ' isv5-hot' : '')} /><path d=${`M${x} ${y + 9}v6M${x - 11} ${y + 16}h22`} className=${'isv5-ln' + (on ? ' isv5-hot' : '')} /></g>`;

  /* ── section 1: the power goes off (the notes' report example) ── */
  function Power({ ar }) {
    const [s, setS] = useState({ ram: 2, disk: 1, on: true, m: 0 });
    const M = [
      ['Your report has 2 lines in RAM, but only line 1 was saved. Press <b>Cut the power</b>. What survives?', 'التقرير فيه سطرين في الـ RAM، بس اللي اتحفظ السطر الأول بس. اضغط <b>Cut the power</b>. إيه اللي هيفضل؟'],
      ['A new line is in <b>RAM</b> only. It is not on the disk yet.', 'السطر الجديد في الـ <b>RAM</b> بس. لسه ماوصلش للـ disk.'],
      ['Saved: the hard disk now has a copy of everything in RAM.', 'اتحفظ: الـ hard disk بقى عليه نسخة من كل اللي في الـ RAM.'],
      ['RAM is <b>volatile</b>: it is empty. <b>ROM</b> and the <b>hard disk</b> are nonvolatile: they keep their contents.', 'الـ RAM نوعه <b>volatile</b> فاتمسح. لكن الـ <b>ROM</b> والـ <b>hard disk</b> نوعهم nonvolatile، فاللي عليهم فضل.'],
      ['Power is back. The saved lines are read from the disk into RAM. Lines that were never saved are gone.', 'الكهربا رجعت. السطور المحفوظة اتقرت من الـ disk للـ RAM. واللي ماتحفظش راح.']][s.m];
    const L = n => Array.from({ length: n }, (_, j) => html`<span key=${j}>line ${j + 1}</span>`);
    return html`<figure className="fig"><div className="fig-stage"><div className="isv5-w" dir="ltr">
      <div className="isv5-c3">
        <div className=${'isv5-dev' + (s.on ? '' : ' isv5-off')}><b>RAM</b><small>primary</small><div className="isv5-pl">${s.on ? L(s.ram) : html`<em className="isv5-lost">empty</em>`}</div><small>volatile</small></div>
        <div className="isv5-dev"><b>ROM</b><small>primary</small><div className="isv5-pl"><em>its fixed contents stay</em></div><small>nonvolatile</small></div>
        <div className="isv5-dev"><b>Hard disk</b><small>secondary</small><div className="isv5-pl">${s.disk ? L(s.disk) : html`<em>nothing saved</em>`}</div><small>nonvolatile</small></div></div>
      <div className="isv5-bt">
        <button disabled=${!s.on || s.ram >= 4} onClick=${() => setS({ ...s, ram: s.ram + 1, m: 1 })}>Type a line</button>
        <button disabled=${!s.on || s.disk === s.ram} onClick=${() => setS({ ...s, disk: s.ram, m: 2 })}>Save</button>
        ${s.on ? html`<button className="isv5-cut" onClick=${() => setS({ ...s, ram: 0, on: false, m: 3 })}>Cut the power</button>` : html`<button onClick=${() => setS({ ...s, ram: s.disk, on: true, m: 4 })}>Power back</button>`}</div></div></div>
      <${Cap} en=${M[0]} ar=${M[1]} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => setS({ ram: 2, disk: 1, on: true, m: 0 })}>↻ Reset</button></div></figure>`;
  }

  /* ── section 2: record 10 of 100, on tape and on a hard disk ── */
  function Access({ ar }) {
    const [r, setR] = useState(10), x = v => 20 + (v - 1) * 2.8, tr = Math.floor((r - 1) / 20), sec = (r - 1) % 20, R = 56 - tr * 8.5, n = r - 1, cx = 92, cy = 158;
    const pt = (rad, d) => { const a = d * Math.PI / 180; return (cx + rad * Math.cos(a)).toFixed(1) + ' ' + (cy + rad * Math.sin(a)).toFixed(1); };
    const arc = (rad, a, b) => `M${pt(rad, a)}A${rad} ${rad} 0 0 1 ${pt(rad, b)}`;
    return html`<figure className="fig"><div className="fig-stage"><svg className="isv5-svg" viewBox="0 0 320 224" role="img" aria-label=${`Record ${r}: the tape passes ${n} records first, the disk goes straight to it`}>
      <text x="20" y="16" fontSize="15" className="isv5-b">Magnetic tape: in order</text>
      <rect x="18" y="26" width="284" height="22" rx="3" className="isv5-bx" />
      ${n > 0 && html`<rect x="20" y="28" width=${n * 2.8} height="18" fill="var(--pen)" opacity=".32" />`}
      <path d=${Array.from({ length: 9 }, (_, j) => `M${20 + (j + 1) * 28} 26v22`).join('')} className="isv5-ln" style=${{ strokeWidth: 1, opacity: .5 }} />
      <rect x=${x(r) - 1} y="24" width="5" height="26" rx="1.5" fill="var(--isv5-k)" />
      <text x="20" y="66" fontSize="14" className="isv5-mu">1</text><text x="302" y="66" textAnchor="end" fontSize="14" className="isv5-mu">100</text>
      <text x="160" y="67" textAnchor="middle" fontSize="15" className="isv5-tr">${n === 0 ? 'first record: passes none' : `passes ${n} record${n > 1 ? 's' : ''} first`}</text>
      <text x="172" y="112" fontSize="15" className="isv5-b">Hard disk:</text><text x="172" y="131" fontSize="15" className="isv5-b">in any order</text>
      <circle cx=${cx} cy=${cy} r="62" className="isv5-bx" />
      <g className="isv5-mv" style=${{ transform: `rotate(${-(sec * 18 + 9)}deg)`, transformOrigin: `${cx}px ${cy}px` }}>
        ${[0, 1, 2, 3, 4].map(j => html`<circle key=${j} cx=${cx} cy=${cy} r=${56 - j * 8.5} className="isv5-ln" style=${{ strokeWidth: 5, opacity: .3 }} strokeDasharray=${`${((56 - j * 8.5) * Math.PI / 10 - 1.6).toFixed(2)} 1.6`} strokeLinecap="butt" />`)}
        <path d=${arc(R, sec * 18, sec * 18 + 17)} fill="none" stroke="var(--isv5-k)" strokeWidth="8" /></g>
      <circle cx=${cx} cy=${cy} r="9" className="isv5-bx" />
      <g className="isv5-mv" style=${{ transform: `translateX(${-tr * 8.5}px)` }}><path d="M150 158H196" className="isv5-ln" style=${{ strokeWidth: 5 }} /><circle cx="148" cy="158" r="5" fill="none" stroke="var(--pen)" strokeWidth="2.4" /></g>
      <text x="172" y="190" fontSize="15" className="isv5-tg">straight to</text><text x="172" y="209" fontSize="15" className="isv5-tg">record ${r}</text></svg>
      <div className="isv5-w" dir="ltr"><label className="isv5-rg"><span>Which record do you want?</span><b>record ${r}</b><input type="range" min="1" max="100" step="1" value=${r} onInput=${e => setR(+e.target.value)} onChange=${() => {}} aria-label="Record you want" /></label></div></div>
      <${Cap} en="<b>SASD</b> (tape): the records before yours pass first. <b>DASD</b> (hard disk): the arm moves, the disk turns, and your record is under the head." ar="الشريط <b>SASD</b>: كل الـ records اللي قبل بتاعك لازم تعدّي الأول. والـ hard disk من نوع <b>DASD</b>: الذراع بيتحرك والقرص بيلف، والـ record بتاعك يبقى تحت الراس على طول." showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => setR(10)}>↻ Record 10</button></div></figure>`;
  }

  /* ── section 3: the extra disk rebuilds the lost one (the notes' decimal picture) ── */
  function Raid({ ar }) {
    const [a, setA] = useState(7), [b, setB] = useState(5), [f, setF] = useState(null), [ok, setOk] = useState(false);
    const v = [a, b, a + b], nm = ['Disk A', 'Disk B', 'Extra disk'], calcs = [`${a + b} − ${b} = ${a}`, `${a + b} − ${a} = ${b}`, `${a} + ${b} = ${a + b}`];
    const cap = f == null ? ['The extra disk holds something <b>made from the existing data</b>: here, the sum of A and B. Break one disk.', 'القرص الزيادة عليه حاجة <b>متعملة من الداتا الموجودة</b>، وهنا هي مجموع A و B. اكسر قرص وشوف.']
      : !ok ? [`<b>${nm[f]}</b> failed. Can you work out its number from the other two?`, `القرص ده عطل: <bdi dir="ltr">${nm[f]}</bdi>. تعرف تطلّع رقمه من الاتنين التانيين؟`]
      : [`Rebuilt: <bdi dir="ltr">${calcs[f]}</bdi>. This is the idea of the <b>reconstruction map</b> ‡. Real RAID uses bits, not decimal sums ‡.`, `رجع تاني: <bdi dir="ltr">${calcs[f]}</bdi>. هي دي فكرة الـ <b>reconstruction map</b> ‡. والـ RAID الحقيقي بيشتغل بالـ bits مش بالجمع العادي ‡.`];
    const reset = () => { setA(7); setB(5); setF(null); setOk(false); };
    return html`<figure className="fig"><div className="fig-stage"><svg className="isv5-svg" viewBox="0 0 320 118" role="img" aria-label="Two data disks and one extra disk that holds their sum">
      ${[56, 160, 264].map((x, j) => { const dead = f === j && !ok; return html`<g key=${j}>${Cyl(x, 50, 76, 72, f === j && ok)}
        <text x=${x} y="66" textAnchor="middle" fontSize="26" className=${dead ? 'isv5-tr' : f === j ? 'isv5-tg' : 'isv5-b'}>${dead ? '?' : v[j]}</text>
        ${dead && html`<path d=${`M${x - 34} 18L${x + 34} 84M${x + 34} 18L${x - 34} 84`} stroke="var(--pen)" strokeWidth="2.6" opacity=".55" />`}
        <text x=${x} y="110" textAnchor="middle" fontSize="15" className="isv5-mu">${nm[j]}</text></g>`; })}
      <text x="108" y="58" textAnchor="middle" fontSize="20" className="isv5-tk">+</text><text x="212" y="58" textAnchor="middle" fontSize="20" className="isv5-tk">=</text></svg>
      <div className="isv5-w" dir="ltr">
        ${f == null ? html`<div className="isv5-bt">${['Break A', 'Break B', 'Break extra'].map((t, j) => html`<button key=${j} className="isv5-cut" onClick=${() => { setF(j); setOk(false); }}>${t}</button>`)}</div>`
          : html`<div className="isv5-bt isv5-two"><button disabled=${ok} onClick=${() => setOk(true)}>Rebuild the data</button><button onClick=${() => { setF(null); setOk(false); }}>Break another</button></div>`}
        <label className="isv5-rg"><span>Number on disk A</span><b>${f === 0 && !ok ? '?' : a}</b><input type="range" min="0" max="20" value=${a} disabled=${f != null} onInput=${e => setA(+e.target.value)} onChange=${() => {}} aria-label="Number on disk A" /></label>
        <label className="isv5-rg"><span>Number on disk B</span><b>${f === 1 && !ok ? '?' : b}</b><input type="range" min="0" max="20" value=${b} disabled=${f != null} onInput=${e => setB(+e.target.value)} onChange=${() => {}} aria-label="Number on disk B" /></label></div></div>
      <${Cap} en=${cap[0]} ar=${cap[1]} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${reset}>↻ Reset</button></div></figure>`;
  }

  /* ── section 4: write on three discs, and the capacities drawn to scale ── */
  function Discs({ ar }) {
    const N = ['CD-ROM', 'CD-R', 'CD-RW'], [w, setW] = useState([0, 0, 0]), [m, setM] = useState(null);
    const put = j => { const ok = j === 2 || (j === 1 && w[1] === 0); if (ok) setW(w.map((x, i) => i === j ? x + 1 : x)); setM([j, ok]); };
    const st = j => j === 0 ? 'recorded' : w[j] === 0 ? 'blank' : j === 1 ? 'written once' : `written ×${w[j]}`;
    const cap = !m ? ['Press <b>Write</b> on each disc more than once.', 'اضغط <b>Write</b> على كل قرص أكتر من مرة.']
      : m[0] === 0 ? ['<b>CD-ROM</b>: refused. Its data cannot be modified once it has been recorded.', 'الـ <b>CD-ROM</b> رفض: الداتا اللي عليه ماينفعش تتعدل بعد ما تتسجل.']
      : m[0] === 1 ? (m[1] ? ['<b>CD-R</b>: written. That was its only time.', 'الـ <b>CD-R</b> اتكتب. ودي كانت المرة الوحيدة.'] : ['<b>CD-R</b>: refused. A CD-R is written <b>once</b>.', 'الـ <b>CD-R</b> رفض: بيتكتب عليه <b>مرة واحدة</b> بس.'])
      : ['<b>CD-RW</b>: written. It accepts writing <b>repeatedly</b>.', 'الـ <b>CD-RW</b> اتكتب. وبيقبل الكتابة <b>كذا مرة</b>.'];
    return html`<figure className="fig"><div className="fig-stage"><svg className="isv5-svg" viewBox="0 0 320 270" role="img" aria-label="Three CDs to write on, and squares showing the capacity of CD, DVD and HVD to scale">
      ${[54, 160, 266].map((x, j) => { const bad = m && m[0] === j && !m[1], full = j === 0 || w[j] > 0; return html`<g key=${j}><circle cx=${x} cy="30" r="27" className=${'isv5-bx' + (full ? ' isv5-hot' : '')} style=${bad ? { stroke: 'var(--pen)' } : null} />
        <circle cx=${x} cy="30" r="18" className="isv5-ln" style=${{ strokeWidth: 1, opacity: .5 }} /><circle cx=${x} cy="30" r="6" className="isv5-bx" />
        ${bad && html`<path d=${`M${x - 12} 18L${x + 12} 42M${x + 12} 18L${x - 12} 42`} stroke="var(--pen)" strokeWidth="4" strokeLinecap="round" />`}
        <text x=${x} y="76" textAnchor="middle" fontSize="15" className="isv5-b">${N[j]}</text><text x=${x} y="94" textAnchor="middle" fontSize="15" className=${bad ? 'isv5-tr' : 'isv5-tk'}>${bad ? 'refused' : st(j)}</text></g>`; })}
      <g transform="translate(0 -6)">
      <text x="8" y="132" fontSize="15" className="isv5-b">Capacity to scale</text><text x="8" y="151" fontSize="14" className="isv5-mu">(slide numbers)</text>
      <rect x="176" y="114" width="136" height="136" className="isv5-bx isv5-hot" /><text x="244" y="180" textAnchor="middle" fontSize="16" className="isv5-tk">HVD</text><text x="244" y="200" textAnchor="middle" fontSize="15">200 GB</text>
      <rect x="112" y="229.2" width="20.8" height="20.8" className="isv5-bx isv5-hot" /><text x="122" y="270" textAnchor="middle" fontSize="15">DVD 4.7 GB</text>
      <rect x="28" y="241.7" width="8.3" height="8.3" className="isv5-bx isv5-hot" style=${{ strokeWidth: 1.4 }} /><text x="8" y="232" fontSize="15">CD</text><text x="0" y="270" fontSize="15">740 MB</text></g></svg>
      <div className="isv5-w" dir="ltr"><div className="isv5-bt">${N.map((t, j) => html`<button key=${j} onClick=${() => put(j)}>Write ${t}</button>`)}</div></div></div>
      <${Cap} en=${cap[0] + ' <b>Squares:</b> 1 DVD holds more than 6 CDs, 1 HVD more than 42 DVDs.'} ar=${cap[1] + ' والمربعات: الـ DVD أكبر من 6 CDs، والـ HVD أكبر من 42 DVDs.'} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => { setW([0, 0, 0]); setM(null); }}>↻ New discs</button></div></figure>`;
  }

  /* ── section 6: attached, NAS, SAN (Figure 3.9), storage as a service ── */
  function Enterprise({ ar }) {
    const steps = [
      { en: '<b>Attached storage</b>: the storage device is connected directly to a <b>single computer</b>.', ar: 'الـ <b>attached storage</b>: جهاز التخزين متوصل على طول <b>بكمبيوتر واحد</b>.' },
      { en: '<b>NAS</b>: the storage devices are connected to a <b>network instead of a single computer</b>. Common in Internet and e-commerce.', ar: 'الـ <b>NAS</b>: أجهزة التخزين متوصلة <b>بالـ network بدل كمبيوتر واحد</b>. وده منتشر في الإنترنت والـ <span style="white-space:nowrap">e-commerce</span>.' },
      { en: '<b>SAN</b> (Figure 3.9): a <b>high-speed, special-purpose network</b> between the computers and the storage devices.', ar: 'الـ <b>SAN</b> (رسمة 3.9): <b>شبكة سريعة مخصوصة</b> بين الكمبيوترات وأجهزة التخزين.' },
      { en: 'Two-way arrows: <b>any computer can reach any storage device</b> through the SAN. The devices act as a single storage system.', ar: 'الأسهم رايحة جاية: <b>أي كمبيوتر يوصل لأي جهاز تخزين</b> عن طريق الـ SAN. والأجهزة كلها كأنها نظام تخزين واحد.' },
      { en: '<b>Storage as a service</b>: a provider <b>rents space</b>, and users reach it <b>via the Internet</b>. Example: Google Drive.', ar: 'الـ <b>storage as a service</b>: شركة <b>بتأجر مساحة</b>، والناس بتوصلها <b>من الإنترنت</b>. زي Google Drive.' }];
    const [i, ctl] = useSteps(5, 3800), Y = [34, 98, 162], san = i === 2 || i === 3;
    return html`<figure className="fig"><div className="fig-stage"><svg className="isv5-svg" viewBox="0 0 320 214" role="img" aria-label=${['One computer with its own disk', 'Computers and storage on one network', 'Three computers, the storage area network and three storage devices', 'A path from computer 1 to device 3', 'Computers reach a provider through the Internet'][i]}>
      ${Y.map((y, j) => html`<g key=${j}>${PC(34, y, (i === 0 && j === 0) || (i === 3 && j === 0))}</g>`)}
      ${i === 0 && html`<g>${Arr(62, 34, 142, 34, true, true)}${Cyl(172, 34, 44, 44, true)}<text x="202" y="32" fontSize="15" className="isv5-b">its own</text><text x="202" y="50" fontSize="15" className="isv5-b">hard disk</text><text x="66" y="104" fontSize="15" className="isv5-mu">no storage device attached</text><text x="66" y="168" fontSize="15" className="isv5-mu">no storage device attached</text></g>`}
      ${i === 1 && html`<g><path d="M150 14V182" className="isv5-ln isv5-hot" style=${{ strokeWidth: 6 }} />${Y.map((y, j) => html`<path key=${j} d=${`M56 ${y}H147`} className="isv5-ln" />`)}<path d="M153 66H226M153 130H226" className="isv5-ln isv5-hot" />${Cyl(250, 66, 46, 44, true)}${Cyl(250, 130, 46, 44, true)}<text x="162" y="24" fontSize="15" className="isv5-tk">network</text><text x="250" y="174" textAnchor="middle" fontSize="15" className="isv5-b">storage</text></g>`}
      ${san && html`<g>${Y.map((y, j) => html`<g key=${j}>${Arr(60, y, 104, y, i === 3 && j === 0, true)}${Arr(212, y, 256, y, i === 3 && j === 2, true)}${j === 0 ? Cyl(284, y, 44, 44, false) : j === 1 ? html`<g><rect x="262" y="78" width="44" height="40" rx="4" className="isv5-bx" /><path d="M268 91h32M268 104h32" className="isv5-ln" /></g>` : html`<g><circle cx="284" cy="162" r="22" className=${'isv5-bx' + (i === 3 ? ' isv5-hot' : '')} /><circle cx="284" cy="162" r="6" className="isv5-bx" /></g>`}</g>`)}
        <rect x="108" y="10" width="100" height="176" rx="8" className="isv5-bx isv5-hot" />${i === 3 && html`<path d="M108 34H158V162H208" className="isv5-ln isv5-hot flow" />`}
        ${i === 2 && ['Storage', 'area', 'network'].map((t, j) => html`<text key=${j} x="158" y=${84 + j * 20} textAnchor="middle" fontSize="16" className="isv5-tk">${t}</text>`)}
        ${i === 3 && html`<text x="134" y="104" textAnchor="middle" fontSize="16" className="isv5-tk">SAN</text>`}</g>`}
      ${i === 4 && html`<g>${Y.map((y, j) => html`<g key=${j}>${Arr(60, y, 100, 98 + (y - 98) * .45, false, true)}</g>`)}<path d="M118 128c-20 0-22-28-4-32 0-26 34-32 44-14 18-10 36 6 28 22 16 6 10 24-4 24z" className="isv5-bx" /><text x="150" y="114" textAnchor="middle" fontSize="15" className="isv5-b">Internet</text>${Arr(196, 100, 222, 100, true, true)}<rect x="228" y="52" width="88" height="96" rx="7" className="isv5-bx isv5-hot" />${Cyl(272, 86, 42, 42, false)}<text x="272" y="132" textAnchor="middle" fontSize="15" className="isv5-tk">provider</text></g>`}
      <text x="34" y="206" textAnchor="middle" fontSize="15" className="isv5-mu">users</text><text x="194" y="206" textAnchor="middle" fontSize="16" className="isv5-tk">${['Attached storage', 'NAS', 'SAN', 'SAN: any to any', 'Storage as a service'][i]}</text></svg></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 7: paper typed later, against data captured at its source ── */
  function Entry({ ar }) {
    const steps = [
      { en: 'A salesperson writes an order on paper. People can read it: it is <b>human-readable</b>.', ar: 'مندوب مبيعات كتب order على ورق. الناس تقدر تقراه، يعني هو <b>human-readable</b>.' },
      { en: '<b>Data entry</b>: a clerk types it. Human-readable data becomes <b>machine-readable</b>.', ar: 'الـ <b>data entry</b>: موظف بيكتبه على الكمبيوتر. الداتا اتحولت من شكل يقراه الإنسان <b>لشكل يقراه الجهاز</b>.' },
      { en: '<b>Data input</b>: the machine-readable data is transferred <b>into the system</b>.', ar: 'الـ <b>data input</b>: الداتا اللي الجهاز يقراها بتتنقل <b>لجوه السيستم</b>.' },
      { en: '<b>Source data automation</b>: he enters the order at the time and place he takes it. It goes directly into the computer.', ar: 'الـ <b>source data automation</b>: المندوب بيدخل الـ order في نفس الوقت والمكان. فبيدخل الكمبيوتر على طول.' },
      { en: 'Nothing is typed again later: <b>accuracy</b> (fewer mistakes) and <b>timeliness</b> (no delay).', ar: 'مفيش حاجة بتتكتب تاني بعدين، فالداتا تبقى <b>صح</b> (غلط أقل) و <b>في وقتها</b> (من غير تأخير).' }];
    const [i, ctl] = useSteps(5, 3800);
    const box = (x, y, w, h, on, l) => html`<g><rect x=${x} y=${y} width=${w} height=${h} rx="7" className=${'isv5-bx' + (on ? ' isv5-hot' : '')} />${l.map((t, j) => html`<text key=${j} x=${x + w / 2} y=${y + h / 2 + 5 + (j - (l.length - 1) / 2) * 18} textAnchor="middle" fontSize="15" className=${on ? 'isv5-tk' : ''}>${t}</text>`)}</g>`;
    return html`<figure className="fig"><div className="fig-stage"><svg className="isv5-svg" viewBox="0 0 320 226" role="img" aria-label="Paper, then typing, then the system; or directly from the source into the system">
      ${box(2, 26, 80, 60, i === 0, ['Order', 'on paper'])}
      <g className=${pop(i >= 1)}>${Arr(86, 56, 114, 56, i === 1)}<text x="100" y="16" textAnchor="middle" fontSize="15" className="isv5-tk">data entry</text>${box(118, 26, 84, 60, i === 1, ['Machine-', 'readable'])}</g>
      <g className=${pop(i >= 2)}>${Arr(206, 56, 234, 56, i === 2)}<text x="220" y="16" textAnchor="middle" fontSize="15" className="isv5-tk">data input</text></g>
      <rect x="238" y="26" width="80" height="170" rx="8" className=${'isv5-bx' + (i >= 2 ? ' isv5-hot' : '')} /><text x="278" y="106" textAnchor="middle" fontSize="15" className="isv5-b">The</text><text x="278" y="125" textAnchor="middle" fontSize="15" className="isv5-b">system</text>
      <g className=${pop(i >= 3)}><path d="M2 106H226" className="isv5-ln" style=${{ strokeWidth: 1 }} strokeDasharray="4 5" />${box(2, 136, 92, 60, i >= 3, ['Order on', 'a device'])}${Arr(98, 166, 234, 166, true)}<text x="164" y="140" textAnchor="middle" fontSize="15" className="isv5-tk">source data</text><text x="164" y="157" textAnchor="middle" fontSize="15" className="isv5-tk">automation</text></g>
      <g className=${pop(i >= 4)}><text x="2" y="219" fontSize="15" className="isv5-tg">accuracy + timeliness</text></g></svg></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 9: what the reader takes from a check and from a magnetic stripe (numbers are ours) ── */
  function Check({ ar }) {
    const steps = [
      { en: 'A check (our own drawing). The characters at the bottom are printed in <b>magnetic ink</b>.', ar: 'ده شيك (رسمة من عندنا). الأرقام اللي تحت مطبوعة <b>بحبر مغناطيسي</b>.' },
      { en: '<b>MICR</b> reads them rapidly into the computer. First: the <b>bank ID</b>.', ar: 'الـ <b>MICR</b> بيقراهم ويدخلهم بسرعة للكمبيوتر. أول حاجة: <b>رقم البنك</b>.' },
      { en: 'Then the <b>account number</b>.', ar: 'وبعده <b>رقم الحساب</b>.' },
      { en: 'And the <b>check number</b>. Three numbers, no typing.', ar: 'وآخرهم <b>رقم الشيك</b>. تلات أرقام من غير ما حد يكتبهم.' },
      { en: 'A <b>magnetic stripe card</b> is different: it is <b>swept through a card reader</b>, which reads the holder\'s name, address, account number and balances.', ar: 'كارت الـ <b>magnetic stripe</b> حاجة تانية: <b>بتمرره في القارئ</b>، فيقرا اسم صاحبه وعنوانه ورقم حسابه وأرصدته.' }];
    const [i, ctl] = useSteps(5, 3400), P = [['0123', 'bank ID', 26, 42], ['4567890', 'account number', 98, 73], ['0042', 'check number', 204, 42]];
    return html`<figure className="fig"><div className="fig-stage"><svg className="isv5-svg" viewBox="0 0 320 190" role="img" aria-label=${i < 4 ? 'A check with three numbers in magnetic ink' : 'A card swept through a reader'}>
      ${i < 4 ? html`<g><rect x="6" y="6" width="308" height="148" rx="8" className="isv5-bx" /><text x="20" y="32" fontSize="17" className="isv5-b">Bank check</text><path d="M20 62H210M20 88H160M226 88H300" className="isv5-ln" style=${{ strokeWidth: 1.4, opacity: .6 }} /><rect x="230" y="44" width="70" height="26" rx="4" className="isv5-ln" style=${{ strokeWidth: 1.4 }} /><text x="265" y="62" textAnchor="middle" fontSize="15">EGP</text>
        <rect x="14" y="108" width="292" height="36" rx="5" fill="var(--isv5-k)" opacity=".12" />
        ${P.map((p, j) => html`<g key=${j}>${i === j + 1 && html`<rect x=${p[2] - 5} y="111" width=${p[3] + 6} height="30" rx="5" className="isv5-bx isv5-hot" />`}<text x=${p[2]} y="132" fontSize="17" style=${{ fontFamily: 'var(--mono)', fontWeight: 700 }}>${p[0]}</text></g>`)}
        ${i > 0 ? html`<g><path d=${`M${P[i - 1][2] + P[i - 1][3] / 2} 146V162`} className="isv5-ln isv5-hot" /><text x=${P[i - 1][2] + P[i - 1][3] / 2} y="180" textAnchor="middle" fontSize="16" className="isv5-tk">${P[i - 1][1]}</text></g>` : html`<text x="160" y="178" textAnchor="middle" fontSize="15" className="isv5-mu">magnetic ink characters</text>`}</g>`
      : html`<g><rect x="16" y="30" width="150" height="94" rx="9" className="isv5-bx" /><rect x="16" y="94" width="150" height="16" fill="var(--ink)" /><text x="28" y="56" fontSize="15" className="isv5-b">Card</text><text x="28" y="82" fontSize="14" className="isv5-mu">magnetic stripe</text>${Arr(172, 102, 196, 102, true)}
        <rect x="200" y="86" width="112" height="32" rx="5" className="isv5-bx isv5-hot" /><text x="256" y="107" textAnchor="middle" fontSize="15" className="isv5-tk">card reader</text><path d="M256 84V72" className="isv5-ln isv5-hot" />${Head(256, 70, 180, true)}<text x="312" y="24" textAnchor="end" fontSize="15">name, address,</text><text x="312" y="43" textAnchor="end" fontSize="15">account number,</text><text x="312" y="62" textAnchor="end" fontSize="15">balances</text><text x="160" y="160" textAnchor="middle" fontSize="16" className="isv5-tk">swept through the reader</text></g>`}</svg></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 10: bar code or RFID? ── */
  function Rfid({ ar }) {
    const [turn, setTurn] = useState(false), [closed, setClosed] = useState(false), see = !turn && !closed;
    const why = see ? ['The scanner <b>sees</b> the bar code, so it reads it. The RFID reader works too.', 'الـ scanner <b>شايف</b> الـ bar code فبيقراه. والـ RFID شغال برضه.']
      : [`The bar code is <b>hidden</b>, so the scanner fails. RFID still works: no contact and <b>no line of sight</b>${closed ? ', even inside a box ‡' : ''}.`, `الـ bar code <b>مستخبي</b> فالـ scanner مش هيقرا. لكن الـ RFID لسه شغال، لأنه مش محتاج لمس ولا <b>line of sight</b>${closed ? '، حتى جوه كرتونة ‡' : ''}.`];
    const bars = [0, 3, 8, 11, 17, 20, 26, 30, 35];
    return html`<figure className="fig"><div className="fig-stage"><svg className="isv5-svg" viewBox="0 0 320 196" role="img" aria-label=${see ? 'Both readers read the item' : 'The bar-code scanner fails and the RFID reader works'}>
      <rect x="4" y="30" width="82" height="42" rx="7" className="isv5-bx" /><text x="45" y="49" textAnchor="middle" fontSize="15">Bar-code</text><text x="45" y="66" textAnchor="middle" fontSize="15">scanner</text>
      <rect x="4" y="124" width="82" height="42" rx="7" className="isv5-bx" /><text x="45" y="143" textAnchor="middle" fontSize="15">RFID</text><text x="45" y="160" textAnchor="middle" fontSize="15">reader</text>
      <rect x="206" y="28" width="100" height="140" rx="8" className="isv5-bx" />
      ${turn ? html`<text x="256" y="48" textAnchor="middle" fontSize="14" className="isv5-mu">code on the</text>` : html`<g><rect x="212" y="34" width="50" height="36" rx="2" fill="#fff" stroke="var(--graphite)" />${bars.map((b, j) => html`<rect key=${j} x=${218 + b} y="38" width=${j % 3 ? 2 : 4} height="28" fill="#111" />`)}</g>`}${turn && html`<text x="256" y="65" textAnchor="middle" fontSize="14" className="isv5-mu">other side</text>`}
      <g><rect x="216" y="122" width="50" height="34" rx="4" className="isv5-bx isv5-hot" /><rect x="236" y="133" width="11" height="11" fill="var(--isv5-k)" /><path d="M221 127h40v24h-40v-18h34" className="isv5-ln isv5-hot" style=${{ strokeWidth: 1.4 }} /></g><text x="256" y="106" textAnchor="middle" fontSize="14" className="isv5-mu">RFID tag</text>
      ${closed && html`<rect x="190" y="14" width="126" height="164" rx="6" fill="color-mix(in srgb, var(--graphite) 34%, transparent)" stroke="var(--ink)" strokeWidth="3" />`}
      <path d=${see ? 'M90 51H208' : closed ? 'M90 51H188' : 'M90 51H204'} stroke=${see ? 'var(--ok)' : 'var(--pen)'} strokeWidth="3" fill="none" strokeDasharray=${see ? null : '5 5'} />${!see && html`<path d="M140 42l18 18M158 42l-18 18" stroke="var(--pen)" strokeWidth="3.4" strokeLinecap="round" />`}
      <text x="138" y="28" textAnchor="middle" fontSize="15" className=${see ? 'isv5-tg' : 'isv5-tr'}>${see ? 'reads it' : 'cannot see it'}</text>
      ${[0, 1, 2, 3].map(j => html`<path key=${j} d=${`M${100 + j * 24} ${132 - j * 2}q${8 + j} ${13 + j * 2} 0 ${26 + j * 4}`} className="isv5-ln" style=${{ stroke: 'var(--ok)', strokeWidth: 2.6 }} />`)}<text x="112" y="186" textAnchor="middle" fontSize="15" className="isv5-tg">reads it by radio</text></svg>
      <div className="isv5-w" dir="ltr"><div className="isv5-bt isv5-two"><button aria-pressed=${String(turn)} onClick=${() => setTurn(!turn)}>Turn the item</button><button aria-pressed=${String(closed)} onClick=${() => setClosed(!closed)}>Put it in a box</button></div></div></div>
      <${Cap} en=${why[0]} ar=${why[1]} showAr=${ar} /></figure>`;
  }

  /* ── section 12: the eight computer system types ── */
  const TY = [
    ['Handheld', 'Fits in the hand, easy to carry ‡. Smartphones and tablets.', 'one user', 'الـ <b>handheld</b> بيتمسك في الإيد ‡، زي الموبايل والتابلت.', html`<g><rect x="21" y="8" width="22" height="42" rx="4" className="isv5-bx" /><path d="M29 44h6" className="isv5-ln" /></g>`],
    ['Portable', 'Small enough to carry, such as a laptop ‡.', 'one user', 'الـ <b>portable</b> صغير وتقدر تشيله معاك، زي اللابتوب ‡.', html`<g><rect x="14" y="14" width="36" height="24" rx="3" className="isv5-bx" /><path d="M8 44h48l-4-6H12z" className="isv5-bx" /></g>`],
    ['Thin client', 'Low-cost, centrally managed, with no internal or external attached drives (Sheet 2).', 'one user', 'الـ <b>thin client</b> رخيص، وبيتدار مركزيًا، ومفيهوش أي drives لا جوه ولا بره (شيت 2).', html`<g><rect x="6" y="12" width="30" height="22" rx="3" className="isv5-bx" /><path d="M21 34v7M12 42h18M36 24h8" className="isv5-ln" /><rect x="45" y="8" width="14" height="38" rx="2" className="isv5-bx" strokeDasharray="4 3" /></g>`],
    ['Desktop', 'Stays on a desk, for general work at home or in the office ‡.', 'one user', 'الـ <b>desktop</b> ثابت على المكتب، لشغل البيت والمكتب العادي ‡.', html`<g><rect x="6" y="12" width="34" height="24" rx="3" className="isv5-bx" /><path d="M23 36v6M13 44h20" className="isv5-ln" /><rect x="45" y="10" width="13" height="36" rx="2" className="isv5-bx" /></g>`],
    ['Workstation', 'More powerful than a desktop, for engineering and design work ‡.', 'one user', 'الـ <b>workstation</b> أقوى من الـ desktop، لشغل الهندسة والتصميم ‡.', html`<g><rect x="4" y="8" width="27" height="20" rx="2" className="isv5-bx" /><rect x="33" y="8" width="27" height="20" rx="2" className="isv5-bx" /><path d="M10 24l7-9 5 5 5-8M32 28v12M18 44h28" className="isv5-ln" /></g>`],
    ['Server', 'Serves many users on a network with a task such as web pages or files ‡.', 'many users', 'الـ <b>server</b> بيخدم ناس كتير على الشبكة، زي صفحات الويب أو الملفات ‡.', html`<g><rect x="19" y="6" width="26" height="44" rx="3" className="isv5-bx" /><path d="M24 15h16M24 23h16M24 31h16M31 42h2" className="isv5-ln" /></g>`],
    ['Mainframe', 'Large, powerful, shared by hundreds of users at the same time ‡.', 'many users', 'الـ <b>mainframe</b> كبير وقوي، وبيشتغل عليه مئات المستخدمين في نفس الوقت ‡.', html`<g><rect x="7" y="6" width="24" height="44" rx="2" className="isv5-bx" /><rect x="33" y="6" width="24" height="44" rx="2" className="isv5-bx" /><path d="M12 14h14M12 22h14M38 14h14M38 22h14" className="isv5-ln" /></g>`],
    ['Supercomputer', 'The most powerful type, with the fastest processing, for huge scientific calculations ‡.', 'very big jobs', 'الـ <b>supercomputer</b> أقوى نوع وأسرع معالجة، للحسابات العلمية الضخمة ‡.', html`<g>${[4, 15, 26, 37, 48].map(x => html`<rect key=${x} x=${x} y="8" width="11" height="42" className="isv5-bx" />`)}<path d="M7 16h5M18 16h5M29 16h5M40 16h5M51 16h5M7 24h5M18 24h5M29 24h5M40 24h5M51 24h5" className="isv5-ln" /></g>`]];
  function Types({ ar }) {
    const [k, setK] = useState(0), t = TY[k];
    return html`<figure className="fig"><div className="fig-stage"><div className="isv5-w" dir="ltr"><div className="isv5-ty" role="group" aria-label="Computer types">${TY.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} aria-label=${x[0]} onClick=${() => setK(j)}><svg className="isv5-svg" viewBox="0 0 64 56" aria-hidden="true">${x[4]}</svg>${j + 1}</button>`)}</div>
      <div className="isv5-card"><b>${k + 1}. ${t[0]}</b>${t[1]}<br/>Serves: ${t[2]} ‡</div></div></div>
      <${Cap} en="Tap each picture. They are in the slides' order. Only the first five normally serve <b>one user</b> at a time ‡." ar=${t[3]} showAr=${ar} /></figure>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'is-power': Power, 'is-access': Access, 'is-raid': Raid, 'is-discs': Discs, 'is-enterprise': Enterprise, 'is-entry': Entry, 'is-check': Check, 'is-rfid': Rfid, 'is-comptypes': Types });
})();

/* ── part L6 ── */
/* ── part L6 ── */
// Introduction to Information Systems visuals, Lecture 6 (systems software and operating systems): Table 4.1 by sphere, Figure 4.4 as a journey, the OS in the centre with its eight activities,
// command-based vs GUI, a virtual memory simulator, the API (Figure 4.6), the task approaches, Table 4.2, middleware. Everything comes from the lecture's notes; our own examples say so.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar, pop, calm } = window.FIGKIT;
  const CSS = `
.isv6-w{ max-width:460px; margin:0 auto; color:var(--ink); font-size:.87rem; line-height:1.35; }
.isv6-w p{ margin:0; }
.isv6-svg{ display:block; width:100%; height:auto; max-width:460px !important; margin:0 auto; }
.isv6-svg text{ fill:var(--ink); font-family:var(--body); }
.isv6-svg text.isv6-mu{ fill:var(--graphite); } .isv6-svg text.isv6-k{ fill:var(--fig-k); font-weight:700; } .isv6-svg text.isv6-wh{ fill:#fff; font-weight:700; }
.isv6-bx{ fill:var(--paper); stroke:var(--graphite); stroke-width:1.5; transition:fill .4s, stroke .4s; }
.isv6-bx.isv6-on{ fill:color-mix(in srgb, var(--fig-k) 22%, var(--paper)); stroke:var(--fig-k); stroke-width:2.6; }
.isv6-ln{ fill:none; stroke:var(--graphite); stroke-width:2; } .isv6-ln.isv6-on{ stroke:var(--fig-k); stroke-width:3.2; }
.isv6-mv{ transition:transform .9s ease-in-out; }
.isv6-tabs{ display:grid; gap:6px; margin-bottom:9px; }
.isv6-tabs button{ font:700 .82rem/1.2 var(--body); min-height:36px; padding:5px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.isv6-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.isv6-card{ border:1.5px solid var(--line); border-radius:9px; background:var(--paper); padding:7px 10px; margin-top:7px; }
.isv6-card.isv6-on{ border-color:var(--fig-k); }
.isv6-card b{ display:block; } .isv6-card b.isv6-t{ color:var(--fig-k); }
.isv6-scr{ border:1.5px solid var(--graphite); border-radius:8px; overflow:hidden; min-height:128px; background:var(--paper); }
.isv6-scr > p{ background:var(--paper-2); border-bottom:1px solid var(--line); padding:4px 9px; font-weight:700; font-size:.8rem; }
.isv6-dos{ background:#0C0F14; color:#E7EBF2; font:500 .82rem/1.6 var(--mono); padding:8px 9px; min-height:96px; box-sizing:border-box; }
.isv6-dos b{ color:#FFD866; font-weight:600; }
.isv6-ico{ display:flex; gap:8px; padding:9px; align-items:flex-start; flex-wrap:wrap; }
.isv6-ico > div{ text-align:center; font-size:.76rem; width:62px; border-radius:7px; padding:4px 0; border:1.5px solid transparent; }
.isv6-ico > div.isv6-on{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 16%, var(--paper)); }
.isv6-ico svg{ display:block; margin:0 auto 2px !important; width:30px !important; height:34px !important; }
.isv6-ico .isv6-menu{ width:92px; text-align:left; background:var(--paper); border:1.5px solid var(--graphite); border-radius:6px; background:var(--paper); font-size:.8rem; }
.isv6-menu span{ display:block; padding:4px 12px; } .isv6-menu span.isv6-on{ background:var(--fig-s); color:#fff; font-weight:700; }
.isv6-mem{ display:grid; grid-template-columns:repeat(4, minmax(0,1fr)); gap:5px; }
.isv6-mem div{ min-height:40px; border-radius:7px; display:grid; place-items:center; font-weight:700; font-size:.82rem; text-align:center; line-height:1.15; border:1.5px dashed var(--line); color:var(--graphite); transition:background .3s; }
.isv6-mem div.isv6-p0{ border:2px solid var(--fig-k); background:color-mix(in srgb, var(--fig-k) 26%, var(--paper)); color:var(--ink); }
.isv6-mem div.isv6-p1{ border:2px solid var(--graphite); background:color-mix(in srgb, var(--graphite) 24%, var(--paper)); color:var(--ink); }
.isv6-mem div.isv6-p2{ border:2px solid var(--warn); background:color-mix(in srgb, var(--warn) 20%, var(--paper)); color:var(--ink); }
.isv6-mem div.isv6-new{ box-shadow:0 0 0 2px var(--ink); }
.isv6-lab{ display:flex; justify-content:space-between; gap:8px; font-weight:700; margin:8px 0 4px !important; } .isv6-lab span{ font-weight:500; color:var(--graphite); }
.isv6-sum{ text-align:center; font-weight:700; margin:9px 0 0 !important; }
.isv6-stack{ display:grid; gap:0; justify-items:stretch; }
.isv6-stack > div{ border:1.5px solid var(--graphite); border-radius:9px; background:var(--paper); padding:7px 10px; text-align:center; }
.isv6-stack > div b{ display:block; } .isv6-stack > div.isv6-chg{ border-color:var(--warn); box-shadow:0 0 0 1px var(--warn); }
.isv6-stack > i{ font-style:normal; text-align:center; line-height:1; padding:4px 0; color:var(--graphite); }
.isv6-stack > i.isv6-api{ justify-self:center; background:var(--fig-s); color:#fff; font-weight:800; padding:6px 22px; border-radius:0; }
.isv6-cols{ display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:6px; margin-top:8px; }
.isv6-cols > div{ border:1.5px solid var(--line); border-radius:9px; background:var(--paper); text-align:center; padding:6px 2px; min-height:52px; font-size:.82rem; }
.isv6-cols > div b{ display:block; } .isv6-cols > div.isv6-on{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 15%, var(--paper)); box-shadow:0 0 0 1px var(--ok); }
.isv6-cols > div.isv6-off{ color:var(--graphite); }
@media (prefers-reduced-motion: reduce){ .isv6-mv, .isv6-bx, .isv6-mem div{ transition:none; } }
`;
  if (!document.getElementById('isv6-css')) { const s = document.createElement('style'); s.id = 'isv6-css'; s.textContent = CSS; document.head.appendChild(s); }
  const T = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;
  const on = b => b ? ' isv6-on' : '';
  const Head = (x, y, r, k) => html`<path d="M-5 -8 L0 0 L5 -8" transform=${`translate(${x} ${y}) rotate(${r})`} className=${'isv6-ln' + on(k)} strokeLinejoin="round" />`;
  const Tabs = ({ n, items, v, set }) => html`<div className="isv6-tabs" style=${{ gridTemplateColumns: `repeat(${n}, minmax(0,1fr))` }}>${items.map((x, j) => html`<button key=${j} aria-pressed=${String(v === j)} onClick=${() => set(j)}>${x}</button>`)}</div>`;

  /* ── section 2: three spheres, one inside the other, with the row of Table 4.1 ── */
  function Spheres({ ar }) {
    const D = [
      ['Personal', 'Personal computer and workstation operating systems', 'Word processing, spreadsheet, database, graphics'],
      ['Workgroup', 'Network operating systems', 'Electronic mail, group scheduling, shared work'],
      ['Enterprise', 'Midrange computer and mainframe operating systems', 'General ledger, order entry, payroll, human resources']];
    const steps = [
      { en: '<b>Personal:</b> serves the needs of an <b>individual user</b>; helps users <b>improve their effectiveness</b>.', ar: 'النطاق الـ <b>personal</b>: بيخدم شخص واحد، وبيخليه <b>يشتغل أحسن</b>.' },
      { en: '<b>Workgroup:</b> serves the needs of a <b>workgroup</b>; helps it <b>attain its common goals</b>.', ar: 'النطاق الـ <b>workgroup</b>: بيخدم فريق، وبيساعده يوصل <b>لهدفه المشترك</b>.' },
      { en: '<b>Enterprise:</b> serves the needs of the <b>whole organization</b> ‡; helps it to <b>input data and process all transactions</b>.', ar: 'النطاق الـ <b>enterprise</b>: بيخدم المؤسسة كلها ‡، وبيدخّل الداتا و<b>يعالج كل الـ transactions</b>.' }];
    const [i, ctl] = useSteps(3, 3800), d = D[i];
    const P = (x, y, j) => html`<g key=${j} transform=${`translate(${x} ${y})`}><circle cx="0" cy="-9" r="5.5" fill="var(--fig-k)" /><path d="M-9 9C-9 -4 9 -4 9 9Z" fill="var(--fig-k)" /></g>`;
    const N = [[[160, 72]], [[115, 72], [160, 72], [205, 72]], [[32, 72], [64, 72], [115, 72], [160, 72], [205, 72], [256, 72], [288, 72]]][i];
    return html`<figure className="fig"><div className="fig-stage"><div className="isv6-w" dir="ltr">
      <svg className="isv6-svg" viewBox="0 0 320 142" role="img" aria-label="The personal sphere inside the workgroup sphere inside the enterprise sphere">
        <rect x="6" y="4" width="308" height="134" rx="16" className=${'isv6-bx' + on(i === 2)} /><rect x="92" y="26" width="136" height="86" rx="14" className=${'isv6-bx' + on(i === 1)} /><rect x="138" y="50" width="44" height="38" rx="10" className=${'isv6-bx' + on(i === 0)} />
        ${N.map(([x, y], j) => P(x, y, j))}
        <text x="160" y="44" textAnchor="middle" fontSize="15" className=${i === 0 ? 'isv6-k' : 'isv6-mu'}>Personal</text><text x="160" y="107" textAnchor="middle" fontSize="15" className=${i === 1 ? 'isv6-k' : 'isv6-mu'}>Workgroup</text><text x="160" y="131" textAnchor="middle" fontSize="15" className=${i === 2 ? 'isv6-k' : 'isv6-mu'}>Enterprise</text></svg>
      <div className="isv6-card"><b>Systems software</b>${d[1]}</div><div className="isv6-card"><b>Application software</b>${d[2]}</div></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 3: Figure 4.4 as a journey down and back up (printing is our own example) ── */
  function Layers({ ar }) {
    const steps = [
      { en: '<b>Figure 4.4:</b> four layers. The OS and other systems software is an <b>interface or buffer between application software and hardware</b>.', ar: 'رسمة 4.4 أربع طبقات. الـ OS واقف <b>interface أو buffer بين الـ application software والـ hardware</b>.' },
      { en: 'You press Print (our example). You talk to the <b>application</b>, not to the printer.', ar: 'دوست على Print (مثال من عندنا). إنت بتكلم <b>البرنامج</b>، مش الطابعة.' },
      { en: 'The application does not touch the hardware. It asks the <b>operating system</b>.', ar: 'البرنامج مبيلمسش الـ hardware بنفسه. بيطلب من الـ <b>operating system</b>.' },
      { en: 'The systems software <b>directs the hardware</b>, and the page is printed.', ar: 'الـ systems software هو اللي <b>بيوجّه الـ hardware</b>، والورقة تتطبع.' },
      { en: 'The result comes back <b>up</b> the same way: "Printing finished". So draw every arrow with <b>two heads</b>.', ar: 'النتيجة بترجع <b>لفوق</b> من نفس الطريق. عشان كده ارسم كل سهم <b>براسين</b>.' }];
    const [i, ctl] = useSteps(5, 3400), L = [['Users'], ['Application software'], ['Operating system and', 'systems software'], ['Hardware']];
    const Y = [6, 64, 122, 198], H = [38, 38, 56, 38], at = [-1, 1, 2, 3, 0][i], up = i === 4;
    return html`<figure className="fig"><div className="fig-stage"><svg className="isv6-svg" viewBox="0 0 320 242" role="img" aria-label="Users, application software, operating system and systems software, hardware, joined by two-way arrows">
      ${L.map((l, j) => html`<g key=${j}><rect x="40" y=${Y[j]} width="210" height=${H[j]} rx="8" className=${'isv6-bx' + on(i === 0 ? j === 2 : at === j)} />${l.map((s, q) => html`<text key=${q} x="145" y=${Y[j] + H[j] / 2 + 5 + (q - (l.length - 1) / 2) * 19} textAnchor="middle" fontSize="16" fontWeight="700">${s}</text>`)}
        ${j < 3 && html`<g><path d=${`M145 ${Y[j] + H[j] + 2}V${Y[j + 1] - 2}`} className=${'isv6-ln' + on(up || (i > 0 && at === j + 1))} />${Head(145, Y[j + 1] - 1, 0, up || (i > 0 && at === j + 1))}${Head(145, Y[j] + H[j] + 1, 180, up || (i > 0 && at === j + 1))}</g>`}</g>`)}
      ${i > 0 && html`<g className="isv6-mv" style=${{ transform: `translate(286px, ${[0, 83, 150, 217, 25][i]}px)` }}><rect x="-27" y="-15" width="54" height="30" rx="8" fill="var(--fig-s)" /><text x="0" y="5" textAnchor="middle" fontSize="15" className="isv6-wh">${up ? 'Done' : 'Print'}</text></g>`}
      <text x="20" y="126" textAnchor="middle" fontSize="15" className="isv6-mu" transform="rotate(-90 20 126)">${up ? 'result goes up →' : i ? '← request goes down' : 'two-way arrows'}</text></svg></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 4: the OS in the centre and the eight activities; the scene for each activity is ours ── */
  const ACT = [
    ['Control common computer hardware functions', 'You press a key and the letter shows on the monitor.', 'دوست على حرف في الكيبورد فظهر على الشاشة.', [2]],
    ['Provide a user interface and input/output management', 'You click an icon to open a folder.', 'دوست على أيقونة عشان تفتح فولدر.', [0]],
    ['Provide a degree of hardware independence', 'The same program runs on your laptop and on your friend\'s different laptop.', 'نفس البرنامج شغال على جهازك وعلى جهاز صاحبك المختلف.', [3, 2]],
    ['Manage system memory', 'Three programs are open and each one gets a place in memory.', 'فاتح تلات برامج، وكل واحد ليه مكان في الـ memory.', [3, 2]],
    ['Manage processing tasks', 'Music plays while you write.', 'الأغاني شغالة وإنت بتكتب.', [3]],
    ['Provide networking capability', 'Your computer connects to the network of the lab.', 'جهازك بيتصل بشبكة المعمل.', [2]],
    ['Control access to system resources', 'It asks for your password before you enter.', 'بيطلب منك الـ password قبل ما تدخل.', [0]],
    ['Manage files', 'You find the file you saved yesterday, and others cannot open it.', 'بتلاقي الملف اللي حفظته امبارح، وغيرك ميقدرش يفتحه.', [1]]];
  function Hub({ ar }) {
    const steps = ACT.map((a, j) => ({ en: `<b>${j + 1}. ${a[0]}.</b> Our scene: ${a[1]}`, ar: `النشاط رقم ${j + 1}، ومشهد من عندنا: ${a[2]}` }));
    const [i, ctl] = useSteps(8, 3200), lit = ACT[i][3];
    return html`<figure className="fig"><div className="fig-stage"><div className="isv6-w" dir="ltr"><svg className="isv6-svg" viewBox="0 0 320 170" role="img" aria-label="The operating system in the centre with two-way arrows to the user, the files, the hardware and the application programs">
      <rect x="112" y="60" width="96" height="50" rx="9" fill="var(--fig-s)" /><text x="160" y="81" textAnchor="middle" fontSize="15" className="isv6-wh">Operating</text><text x="160" y="99" textAnchor="middle" fontSize="15" className="isv6-wh">system</text>
      ${[[106, 4, 108, 34, ['User'], [160, 40, 160, 58, 0]], [2, 66, 82, 38, ['Files'], [86, 85, 110, 85, 1]], [106, 132, 108, 34, ['Hardware'], [160, 112, 160, 130, 0]], [236, 62, 82, 46, ['Application', 'programs'], [210, 85, 234, 85, 1]]].map(([x, y, w, h, l, [a, b, c, d, hz]], j) => html`<g key=${j}><rect x=${x} y=${y} width=${w} height=${h} rx="8" className=${'isv6-bx' + on(lit.includes(j))} />${l.map((s, q) => html`<text key=${q} x=${x + w / 2} y=${y + h / 2 + 5 + (q - (l.length - 1) / 2) * 17} textAnchor="middle" fontSize="14.5" fontWeight="600">${s}</text>`)}
        <path d=${`M${a} ${b}L${c} ${d}`} className=${'isv6-ln' + on(lit.includes(j))} />${Head(a, b, hz ? 90 : 180, lit.includes(j))}${Head(c, d, hz ? -90 : 0, lit.includes(j))}</g>`)}</svg>
      <div className="isv6-tabs" style=${{ gridTemplateColumns: 'repeat(8, minmax(0,1fr))', margin: '4px 0 0' }}>${ACT.map((a, j) => html`<button key=${j} aria-pressed=${String(i === j)} aria-label=${'Activity ' + (j + 1)} onClick=${() => ctl.go(j)}>${j + 1}</button>`)}</div>
      <div className="isv6-card isv6-on" style=${{ textAlign: 'center', marginTop: '5px' }}><b className="isv6-t">${ACT[i][0]}</b></div></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 5: the same job in the two interfaces ── */
  const FileIco = html`<svg viewBox="0 0 30 34" aria-hidden="true"><path d="M5 2h13l7 7v23H5z" fill="var(--paper)" stroke="var(--fig-k)" strokeWidth="2" strokeLinejoin="round" /><path d="M10 15h10M10 20h10M10 25h7" stroke="var(--fig-k)" strokeWidth="1.8" /></svg>`;
  function Faces({ ar }) {
    const [m, setM] = useState(0), [s, setS] = useState(0), go = j => { setM(j); setS(0); };
    const en = m === 0 ? ['<b>Command-based:</b> uses <b>text commands</b>. The computer waits for you to type.', 'You typed the command ‡ from memory. No icon, no menu.', 'Done. One line of text did the job.'][s] : ['<b>GUI:</b> uses <b>icons and menus</b> displayed on screen.', 'You picked the icon and its menu opened. You read the command, you did not memorize it.', 'Done. Icon, then menu.'][s];
    const a = m === 0 ? ['النوع الـ <b>command-based</b>: بيستخدم <b>أوامر نصية</b>. الجهاز مستنيك تكتب.', 'كتبت الأمر ‡ من دماغك. مفيش أيقونة ولا قايمة.', 'خلاص. سطر واحد عمل الشغلانة.'][s] : ['النوع الـ <b>GUI</b>: بيستخدم <b>أيقونات وقوايم</b> على الشاشة.', 'اخترت الأيقونة ففتحت القايمة. قريت الأمر، مش حفظته.', 'خلاص. أيقونة وبعدها قايمة.'][s];
    const names = ['old.txt', 'notes.txt', 'plan.txt'].filter(n => s < 2 || n !== 'old.txt');
    return html`<figure className="fig"><div className="fig-stage"><div className="isv6-w" dir="ltr">
      <${Tabs} n=${2} items=${['Command-based', 'GUI']} v=${m} set=${go} />
      <p style=${{ marginBottom: '6px' }}><b>The job:</b> delete the file old.txt</p>
      <div className="isv6-scr"><p>${m ? 'My folder' : 'Command Prompt'}</p>${m === 0 ? html`<div className="isv6-dos">C:\\> ${s > 0 ? html`<b>del old.txt</b>` : '_'}${s > 1 && html`<br/>`}${s > 1 && 'C:\\> _'}</div>`
        : html`<div className="isv6-ico">${names.map(n => html`<div key=${n} className=${n === 'old.txt' && s === 1 ? 'isv6-on' : ''}>${FileIco}${n}</div>`)}${s === 1 && html`<p className="isv6-menu"><span>Open</span><span>Rename</span><span className="isv6-on">Delete</span></p>`}</div>`}</div></div></div>
      <${Cap} en=${en} ar=${a} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" disabled=${s === 0} onClick=${() => setS(0)}>↻ Reset</button><button className=${'fig-btn' + (s === 2 ? '' : ' solid')} disabled=${s === 2} onClick=${() => setS(s + 1)}>${s === 2 ? 'Done ✓' : s === 0 ? (m ? 'Click the icon' : 'Type the command') : m ? 'Click Delete' : 'Press Enter'}</button></div></figure>`;
  }

  /* ── section 6: virtual memory: 4 GB of RAM, three programs of 2 GB each (the 4 GB and 6 GB of the notes). The part used longest ago leaves first (our simple model) ── */
  const PG = ['Browser', 'Game', 'Editor'];
  function VMem({ ar }) {
    const init = { ram: ['0a', '0b', '1a', '1b'], used: [0, 1], open: 3, last: null, swaps: 0, inn: [] }, [s, set] = useState(init);
    const all = Array.from({ length: s.open }, (_, j) => [j + 'a', j + 'b']).flat(), disk = all.filter(x => !s.ram.includes(x));
    const use = j => { const mine = [j + 'a', j + 'b'], need = mine.filter(x => !s.ram.includes(x)); let ram = s.ram.slice(); const used = s.used.filter(x => x !== j);
      need.forEach(x => { const k = ram.indexOf(null); if (k >= 0) { ram[k] = x; return; } for (const o of used) { const v = ram.findIndex(y => y && +y[0] === o); if (v >= 0) { ram[v] = x; return; } } });
      set({ ...s, ram, used: used.concat(j), last: j, inn: need, swaps: s.swaps + need.length }); };
    const cell = (x, k) => html`<div key=${k} className=${x ? 'isv6-p' + x[0] + (s.inn.includes(x) && s.ram.includes(x) ? ' isv6-new' : '') : ''}>${x ? PG[+x[0]] : 'empty'}</div>`;
    const close = () => set({ ram: ['0a', '0b', '1a', '1b'], used: [0, 1], open: s.open === 3 ? 2 : 3, last: null, swaps: 0, inn: [] });
    const tot = s.open * 2;
    const en = s.open === 2 ? 'Two programs need 4 GB and RAM is 4 GB. Everything fits, so <b>nothing waits on the disk</b>.' : s.last == null ? 'RAM is 4 GB but the programs need 6 GB, so <b>2 GB waits on the disk</b>. Tap a program to use it.' : s.inn.length ? `<b>Swap!</b> ${PG[s.last]} was on the disk. Its 2 parts came into RAM, and the 2 parts used longest ago went out.` : `${PG[s.last]} is already in RAM, so no swap was needed. Fast.`;
    const a = s.open === 2 ? 'البرنامجين محتاجين <bdi dir="ltr">4 GB</bdi> والـ RAM كفاية بالظبط، فـ <b>مفيش حاجة مستنية على الـ disk</b>.' : s.last == null ? 'الـ RAM مساحتها <bdi dir="ltr">4 GB</bdi> والبرامج محتاجة <bdi dir="ltr">6 GB</bdi>، يبقى <b><bdi dir="ltr">2 GB</bdi> مستنيين على الـ disk</b>. دوس على برنامج عشان تستخدمه.' : s.inn.length ? '<b>حصل تبديل!</b> البرنامج كان على الـ disk، فدخل بجزئيه الـ RAM، وخرج البرنامج اللي بقاله أطول وقت مش مستخدم.' : 'البرنامج ده أصلًا في الـ RAM، فمفيش تبديل. سريع.';
    return html`<figure className="fig"><div className="fig-stage"><div className="isv6-w" dir="ltr">
      <${Tabs} n=${s.open} items=${PG.slice(0, s.open).map(x => 'Use ' + x)} v=${s.last} set=${use} />
      <p className="isv6-lab">RAM <span>4 GB, fast</span></p><div className="isv6-mem">${s.ram.map(cell)}</div>
      <p className="isv6-lab">Disk used as extra RAM <span>slow</span></p><div className="isv6-mem">${[0, 1, 2, 3].map(k => cell(disk[k], k))}</div>
      <p className="isv6-sum">Needed ${tot} GB − RAM 4 GB = ${tot - 4} GB on disk · parts swapped in: ${s.swaps}</p></div></div>
      <${Cap} en=${en + ' ‡'} ar=${a + ' ‡'} showAr=${ar} />
      <div className="fig-bar"><button className="fig-btn" onClick=${close}>${s.open === 3 ? 'Close Editor' : 'Open Editor'}</button><span className="grow"></span><button className="fig-btn" onClick=${() => set(init)}>↻ Reset</button></div></figure>`;
  }

  /* ── section 7: Figure 4.6; change the device and only the OS side changes (our example) ── */
  const DEV = [['Hard disk', 'a hard disk', 'hard disk'], ['Flash drive', 'a flash drive', 'فلاشة'], ['DVD', 'a DVD', 'اسطوانة DVD']];
  function Api({ ar }) {
    const [d, setD] = useState(0), [n, setN] = useState(0);
    return html`<figure className="fig"><div className="fig-stage"><div className="isv6-w" dir="ltr">
      <${Tabs} n=${3} items=${DEV.map(x => x[0])} v=${d} set=${j => { setD(j); setN(n + 1); }} />
      <div className="isv6-stack"><div><b>Application software</b>"Save my file"</div><i className="isv6-api">API</i><div className=${n ? 'isv6-chg' : ''}><b>Operating system</b>Knows how to write on ${DEV[d][1]}</div><i>↕</i><div className=${n ? 'isv6-chg' : ''}><b>Computer system hardware</b>${DEV[d][0]}</div></div></div></div>
      <${Cap} en=${n ? 'You changed the device. The <b>application sends the same request</b>; only the OS side (outlined) is different. That is a degree of <b>hardware independence</b> ‡.' : '<b>Figure 4.6:</b> the API is the link between the <b>application software and the operating system</b>. Change the device (our example) and watch what stays the same.'}
        ar=${n ? 'غيّرت الجهاز. <b>البرنامج بعت نفس الطلب بالظبط</b>، واللي اتغير ناحية الـ OS بس (اللي حواليه إطار). هو ده الـ <b>hardware independence</b> ‡.' : 'رسمة 4.6: الـ API هو الوصلة بين <b>الـ application software والـ operating system</b>. غيّر الجهاز (مثال من عندنا) وشوف إيه اللي فضل زي ما هو.'} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => { setD(0); setN(0); }}>↻ Reset</button></div></figure>`;
  }

  /* ── section 8: four words, one picture each ── */
  function Tasks({ ar }) {
    const steps = [
      { en: '<b>Multitasking:</b> more than one <b>program</b> running at the same time. One CPU gives each a short turn, so they only <b>seem</b> simultaneous ‡.', ar: 'الـ <b>multitasking</b>: أكتر من <b>برنامج</b> في نفس الوقت. الـ CPU الواحد بيدي كل برنامج دور قصير، <b>فيبانوا</b> شغالين مع بعض ‡.' },
      { en: '<b>Time-sharing (multi-user):</b> more than one <b>person</b> using a computer system at the same time.', ar: 'الـ <b>time-sharing</b>: أكتر من <b>شخص</b> بيستخدموا نفس الكمبيوتر في نفس الوقت.' },
      { en: '<b>Multiprocessing:</b> supports running a program on <b>more than one CPU</b>. Here both CPUs really work in the same moment.', ar: 'الـ <b>multiprocessing</b>: تشغيل البرنامج على <b>أكتر من CPU</b>. هنا الاتنين شغالين فعلًا في نفس اللحظة.' },
      { en: '<b>Scalability:</b> the ability to handle an <b>increasing number of concurrent users smoothly</b>. It is an ability, not a way of running tasks.', ar: 'الـ <b>scalability</b>: القدرة على التعامل مع <b>عدد مستخدمين بيزيد من غير مشاكل</b>. دي قدرة، مش أسلوب تشغيل.' }];
    const [i, ctl] = useSteps(4, 4400), C = ['var(--fig-k)', 'var(--graphite)', 'var(--warn)'];
    const per = (x, y, c, k, z = 1) => html`<g key=${k} transform=${`translate(${x} ${y}) scale(${z})`}><circle cx="0" cy="-9" r="6" fill=${c} /><path d="M-10 10C-10 -5 10 -5 10 10Z" fill=${c} /></g>`;
    const strip = (y, seq, w, x0) => seq.map((c, j) => html`<rect key=${y + '-' + j} x=${x0 + j * w} y=${y} width=${w - 2} height="24" rx="3" fill=${C[c]} opacity=".85" />`);
    const box = (x, w, l, c, k) => html`<g key=${k}><rect x=${x} y="26" width=${w} height="30" rx="7" fill="var(--paper)" stroke=${c} strokeWidth="2.4" /><text x=${x + w / 2} y="46" textAnchor="middle" fontSize="15" fontWeight="600">${l}</text></g>`;
    return html`<figure className="fig"><div className="fig-stage"><div className="isv6-w" dir="ltr">
      <${Tabs} n=${2} items=${['Multitasking', 'Time-sharing', 'Multiprocessing', 'Scalability']} v=${i} set=${ctl.go} />
      <svg className="isv6-svg" viewBox="0 0 320 148" role="img" aria-label=${['Three programs take turns on one CPU', 'Three persons take turns on one computer', 'One program runs on two CPUs at once', 'The number of users grows and the system stays smooth'][i]}>
        ${i === 0 && html`<g><text x="6" y="17" fontSize="15" className="isv6-k">Many programs, 1 CPU</text>${box(6, 94, 'Browser', C[0], 0)}${box(113, 94, 'Music', C[1], 1)}${box(220, 94, 'Editor', C[2], 2)}<text x="6" y="98" fontSize="15" fontWeight="700">CPU</text>${strip(82, [0, 1, 2, 0, 1, 2, 0, 1, 2, 0, 1, 2], 22, 50)}</g>`}
        ${i === 1 && html`<g><text x="6" y="17" fontSize="15" className="isv6-k">Many persons, 1 computer</text>${per(54, 44, C[0], 0)}${per(160, 44, C[1], 1)}${per(266, 44, C[2], 2)}<path d="M54 58L140 78M160 58V78M266 58L180 78" className="isv6-ln" /><text x="6" y="98" fontSize="15" fontWeight="700">CPU</text>${strip(82, [0, 1, 2, 0, 1, 2, 0, 1, 2, 0, 1, 2], 22, 50)}</g>`}
        ${i === 2 && html`<g><text x="6" y="17" fontSize="15" className="isv6-k">1 program, many CPUs</text>${box(113, 94, 'Program', C[0], 0)}<path d="M160 58V68" className="isv6-ln" /><text x="6" y="88" fontSize="15" fontWeight="700">CPU 1</text><text x="6" y="116" fontSize="15" fontWeight="700">CPU 2</text>${strip(71, [0, 0, 0, 0, 0], 50, 62)}${strip(99, [0, 0, 0, 0, 0], 50, 62)}</g>`}
        ${i < 3 && html`<g><path d="M50 134H312" className="isv6-ln" />${Head(313, 134, -90)}<text x="6" y="139" fontSize="15" className="isv6-mu">time</text></g>`}
        ${i === 3 && html`<g><text x="6" y="17" fontSize="15" className="isv6-k">More and more users, same service</text>${[[4, 1], [110, 2], [216, 3]].map(([x, r], g) => html`<g key=${g}><rect x=${x} y="28" width="100" height="84" rx="9" className="isv6-bx" />${Array.from({ length: r }, (_, q) => Array.from({ length: g === 0 ? 2 : 5 }, (_, z) => per(x + (g === 0 ? 38 + z * 24 : 14 + z * 18), 71 + (q - (r - 1) / 2) * 25, C[0], q + '-' + z, .72)))}<text x=${x + 50} y="134" textAnchor="middle" fontSize="15" fontWeight="700" style=${{ fill: 'var(--ok)' }}>smooth ✓</text></g>`)}</g>`}
      </svg></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 11: Table 4.2, one name at a time ── */
  const OSS = [['Linux', 1, 1, 1], ['Microsoft Windows', 1, 0, 0], ['Windows Server', 0, 1, 1], ['Mac OS X', 1, 0, 0], ['Mac OS X Server', 0, 1, 0], ['iOS', 1, 0, 0], ['Google Android', 1, 0, 0], ['Chrome OS', 1, 0, 0], ['HP webOS', 1, 0, 0], ['UNIX', 0, 1, 1], ['IBM i and z/OS', 0, 1, 1], ['HP-UX', 0, 1, 1]];
  function Table42({ ar }) {
    const [k, setK] = useState(null), r = k == null ? null : OSS[k], n = r ? r[1] + r[2] + r[3] : 0;
    return html`<figure className="fig"><div className="fig-stage"><div className="isv6-w" dir="ltr">
      <${Tabs} n=${3} items=${OSS.map(x => x[0])} v=${k} set=${setK} />
      <div className="isv6-cols">${['Personal', 'Workgroup', 'Enterprise'].map((c, j) => html`<div key=${c} className=${r ? (r[j + 1] ? 'isv6-on' : 'isv6-off') : ''}><b>${c}</b>${r ? (r[j + 1] ? '✓ yes' : 'no') : '?'}</div>`)}</div></div></div>
      <${Cap} en=${!r ? 'Tap a name from Table 4.2 and see its columns. Find the <b>only one</b> that lights all three.' : n === 3 ? '<b>Linux</b> is the only name in <b>all three spheres</b>. This is the exam question.' : r[0].includes('Windows') ? 'Two products: <b>Microsoft Windows</b> is personal only; <b>Windows Server</b> is workgroup and enterprise. No single one covers all three.' : r[1] ? `<b>${r[0]}</b> is in the <b>personal</b> column only.` : n === 1 ? `<b>${r[0]}</b> is in the <b>workgroup</b> column only. No Apple system is in the enterprise column.` : `<b>${r[0]}</b>: workgroup and enterprise, <b>never personal</b>.`}
        ar=${!r ? 'دوس على اسم من جدول 4.2 وشوف أعمدته. دوّر على <b>الوحيد</b> اللي بينوّر التلاتة.' : n === 3 ? 'الـ <b>Linux</b> هو الوحيد في <b>التلات spheres</b>. وده سؤال الامتحان.' : r[0].includes('Windows') ? 'دول منتجين: الـ Windows العادي personal بس، والـ <b>Windows Server</b> للـ workgroup والـ enterprise. مفيش واحد فيهم بيغطي التلاتة.' : r[1] ? 'الاسم ده في عمود الـ <b>personal</b> بس.' : n === 1 ? 'الاسم ده في عمود الـ <b>workgroup</b> بس. مفيش أي نظام Apple في عمود الـ enterprise.' : 'الاسم ده workgroup و enterprise، و<b>عمره ما كان personal</b>.'} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => setK(null)}>↻ Reset</button></div></figure>`;
  }

  /* ── section 13: middleware between applications, the API between an application and the OS ── */
  function Middle({ ar }) {
    const steps = [
      { en: 'A company bought another company (our example). Its sales program and the stock program are <b>different</b> and cannot understand each other ‡.', ar: 'شركة اشترت شركة تانية (مثال من عندنا). برنامج المبيعات وبرنامج المخزن <b>مختلفين</b> ومش فاهمين بعض ‡.' },
      { en: '<b>Middleware</b> stands between them. It provides <b>messaging services</b>.', ar: 'الـ <b>middleware</b> وقف في النص بينهم. شغلته <b>خدمات رسايل</b>.' },
      { en: 'The order goes through it to the stock program: the two applications <b>communicate and exchange data</b>.', ar: 'الأوردر بيعدي من خلاله لبرنامج المخزن: البرنامجين <b>بيتواصلوا ويتبادلوا الداتا</b>.' },
      { en: 'Using middleware like this is called <b>enterprise application integration (EAI)</b>. It can also join the Internet to <b>older legacy systems</b>.', ar: 'الاستخدام ده اسمه <b>enterprise application integration</b> واختصاره EAI. وممكن كمان يوصل الإنترنت <b>بالأنظمة القديمة</b>.' },
      { en: 'Do not mix them: <b>middleware</b> joins application to application. The <b>API</b> joins an application to the operating system.', ar: 'ماتخلطش: الـ <b>middleware</b> بيوصل برنامج ببرنامج. والـ <b>API</b> بيوصل البرنامج بالـ operating system.' }];
    const [i, ctl] = useSteps(5, 3800);
    return html`<figure className="fig"><div className="fig-stage"><svg className="isv6-svg" viewBox="0 0 320 206" role="img" aria-label="Middleware carries messages between a sales program and a stock program; below, the API joins each program to the operating system">
      ${[[2, 'Sales'], [236, 'Stock']].map(([x, l], j) => html`<g key=${j}><rect x=${x} y="36" width="82" height="52" rx="9" className=${'isv6-bx' + on(i === 2 || i === 4)} /><text x=${x + 41} y="58" textAnchor="middle" fontSize="15" fontWeight="700">${l}</text><text x=${x + 41} y="76" textAnchor="middle" fontSize="15">program</text></g>`)}
      ${i === 0 ? html`<g><path d="M88 62H232" className="isv6-ln" strokeDasharray="6 6" /><path d="M150 52l20 20M170 52l-20 20" stroke="var(--pen)" strokeWidth="4" strokeLinecap="round" /></g>`
        : html`<g><rect x="108" y="40" width="104" height="44" rx="9" fill="var(--fig-s)" /><text x="160" y="67" textAnchor="middle" fontSize="15.5" className="isv6-wh">Middleware</text><path d="M87 62H106M214 62H233" className="isv6-ln isv6-on" />${Head(106, 62, -90, 1)}${Head(86, 62, 90, 1)}${Head(234, 62, -90, 1)}${Head(214, 62, 90, 1)}</g>`}
      ${i > 0 && i < 4 && html`<g className="isv6-mv" style=${{ transform: `translate(${i === 1 ? 44 : 276}px, 18px)` }}><rect x="-30" y="-14" width="60" height="28" rx="7" fill="var(--paper)" stroke="var(--fig-k)" strokeWidth="2" /><text x="0" y="5" textAnchor="middle" fontSize="15" fontWeight="600">order</text></g>`}
      ${i === 3 && html`<g><rect x="60" y="112" width="200" height="44" rx="9" className="isv6-bx isv6-on" /><text x="160" y="140" textAnchor="middle" fontSize="16" className="isv6-k">The use of it = EAI</text></g>`}
      ${i === 4 && html`<g>${[43, 277].map(x => html`<g key=${x}><path d=${`M${x} 92V156`} className="isv6-ln isv6-on" />${Head(x, 157, 0, 1)}${Head(x, 91, 180, 1)}<rect x=${x - 22} y="110" width="44" height="26" rx="6" fill="var(--paper)" stroke="var(--fig-k)" strokeWidth="2" /><text x=${x} y="128" textAnchor="middle" fontSize="15" className="isv6-k">API</text></g>`)}<rect x="2" y="160" width="316" height="40" rx="9" className="isv6-bx" /><text x="160" y="185" textAnchor="middle" fontSize="16" fontWeight="700">Operating system</text></g>`}</svg></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'is-spheres-soft': Spheres, 'is-os-layers': Layers, 'is-os-hub': Hub, 'is-two-faces': Faces, 'is-virtual-memory': VMem, 'is-api-link': Api, 'is-task-words': Tasks, 'is-os-table42': Table42, 'is-middleware': Middle });
})();

/* ── part L7 ── */
/* ── part L7 ── */
// Introduction to Information Systems visuals, Lecture 7 (application software, languages, licenses): one owner or many buyers (Figure 4.13), the shared development cost, the eight personal types,
// workgroup software and groupware, the supply chain (Figure 4.15), the five generations, the compiler (Figure 4.23), CALs and server licenses, open source / freeware / shareware day by day.
// Everything comes from the lecture's notes; our own examples and numbers say so.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar, pop } = window.FIGKIT;
  const CSS = `
.isv7-w{ max-width:460px; margin:0 auto; color:var(--ink); font-size:.87rem; line-height:1.36; }
.isv7-w p{ margin:0; }
.isv7-svg{ display:block; width:100%; height:auto; max-width:460px !important; margin:0 auto; }
.isv7-svg text{ fill:var(--ink); font-family:var(--body); }
.isv7-svg text.isv7-mu{ fill:var(--graphite); } .isv7-svg text.isv7-k{ fill:var(--fig-k); font-weight:700; }
.isv7-bx{ fill:var(--paper); stroke:var(--graphite); stroke-width:1.5; transition:fill .4s, stroke .4s; }
.isv7-bx.isv7-on{ fill:color-mix(in srgb, var(--fig-k) 22%, var(--paper)); stroke:var(--fig-k); stroke-width:2.6; }
.isv7-ln{ fill:none; stroke:var(--graphite); stroke-width:2; } .isv7-ln.isv7-on{ stroke:var(--fig-k); stroke-width:3.2; }
.isv7-mv{ transition:transform .8s ease-in-out; }
.isv7-tabs{ display:grid; gap:6px; margin-bottom:9px; }
.isv7-tabs button{ font:700 .82rem/1.2 var(--body); min-height:38px; padding:5px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.isv7-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.isv7-card{ border:1.5px solid var(--line); border-radius:9px; background:var(--paper); padding:7px 10px; margin-top:7px; }
.isv7-card.isv7-on{ border-color:var(--fig-k); }
.isv7-card b.isv7-t{ display:block; color:var(--fig-k); font-size:.96rem; }
.isv7-rg{ display:grid; grid-template-columns:1fr auto; gap:2px 10px; align-items:center; margin:10px 0 0; }
.isv7-rg input{ grid-column:1 / -1; width:100%; margin:0; min-height:28px; accent-color:var(--fig-s); }
.isv7-rg b{ white-space:nowrap; }
.isv7-pay{ display:grid; gap:9px; }
.isv7-pay > div > p{ display:flex; justify-content:space-between; gap:8px; font-weight:700; }
.isv7-tr{ height:18px; border-radius:5px; border:1px solid var(--line); background:var(--paper-2); margin-top:3px; overflow:hidden; }
.isv7-tr i{ display:block; height:100%; min-width:3px; background:var(--graphite); transition:width .3s; } .isv7-tr i.isv7-on{ background:var(--fig-s); }
.isv7-sum{ text-align:center; font-weight:700; margin:9px 0 0 !important; }
.isv7-out{ border:2px solid var(--line); border-radius:12px; background:var(--paper); padding:9px 10px; transition:border-color .4s; } .isv7-out.isv7-on{ border-color:var(--fig-k); }
.isv7-in{ border:2px dashed var(--line); border-radius:10px; padding:7px 9px; margin-top:8px; transition:border-color .4s, background .4s; } .isv7-in.isv7-on{ border:2px solid var(--fig-k); background:color-mix(in srgb, var(--fig-k) 15%, var(--paper)); }
.isv7-out b.isv7-t{ display:block; color:var(--fig-k); font-size:.95rem; }
.isv7-smp{ font:700 .95rem/1.45 var(--mono); border:1.5px solid var(--fig-k); border-radius:9px; background:var(--paper); padding:10px; min-height:88px; box-sizing:border-box; display:grid; place-items:center; text-align:center; }
.isv7-gen{ display:grid; grid-template-columns:1fr auto; gap:2px 10px; margin-bottom:8px !important; } .isv7-gen b{ font-size:1rem; color:var(--fig-k); }
.isv7-axis{ display:grid; grid-template-columns:repeat(5, minmax(0,1fr)); gap:4px; margin-top:10px; } .isv7-axis i{ height:12px; border-radius:4px; background:var(--paper-2); border:1px solid var(--line); transition:background .4s; } .isv7-axis i.isv7-on{ background:var(--fig-s); border-color:var(--fig-s); }
.isv7-ends{ display:flex; justify-content:space-between; gap:8px; margin-top:3px !important; color:var(--graphite); font-size:.82rem; }
.isv7-dev{ display:grid; grid-template-columns:repeat(10, minmax(0,1fr)); gap:4px; } .isv7-dev i{ height:15px; border-radius:4px; border:1.5px solid var(--line); background:var(--paper); box-sizing:border-box; }
.isv7-dev i.isv7-y{ background:var(--ok); border-color:var(--ok); } .isv7-dev i.isv7-x{ border-color:var(--pen); background:repeating-linear-gradient(45deg, var(--pen) 0 2px, transparent 2px 5px); }
.isv7-tb{ display:grid; grid-template-columns:1.15fr 1.25fr 1fr; border:1.5px solid var(--line); border-radius:9px; overflow:hidden; background:var(--paper); }
.isv7-tb > *{ padding:8px 7px; border-top:1px solid var(--line); font-size:.84rem; line-height:1.3; display:flex; align-items:center; } .isv7-tb > b:nth-child(-n+3){ border-top:0; background:var(--paper-2); }
.isv7-tb .isv7-y{ color:var(--ok); font-weight:700; } .isv7-tb .isv7-x{ color:var(--pen); font-weight:700; }
@media (prefers-reduced-motion: reduce){ .isv7-mv, .isv7-bx, .isv7-tr i, .isv7-out, .isv7-in, .isv7-axis i{ transition:none; } }
`;
  if (!document.getElementById('isv7-css')) { const s = document.createElement('style'); s.id = 'isv7-css'; s.textContent = CSS; document.head.appendChild(s); }
  const on = b => b ? ' isv7-on' : '';
  const Head = (x, y, r, k) => html`<path d="M-5 -8 L0 0 L5 -8" transform=${`translate(${x} ${y}) rotate(${r})`} className=${'isv7-ln' + on(k)} strokeLinejoin="round" />`;
  const Tabs = ({ n, items, v, set }) => html`<div className="isv7-tabs" style=${{ gridTemplateColumns: `repeat(${n}, minmax(0,1fr))` }}>${items.map((x, j) => html`<button key=${j} aria-pressed=${String(v === j)} onClick=${() => set(j)}>${x}</button>`)}</div>`;
  const Range = ({ label, val, v, set, min, max, step = 1 }) => html`<label className="isv7-rg"><span>${label}</span><b>${val}</b><input type="range" min=${min} max=${max} step=${step} value=${v} onInput=${e => set(+e.target.value)} onChange=${() => {}} aria-label=${label} /></label>`;
  const money = v => '$' + String(v).replace(/\B(?=(\d{3})+$)/g, ',');
  const lines = (x, y, l, o = {}) => l.map((s, j) => html`<text key=${j} x=${x} y=${y + (j - (l.length - 1) / 2) * 17 + 5} textAnchor="middle" fontSize="15" fontWeight=${j && o.thin ? 500 : 700} className=${o.k ? 'isv7-k' : ''}>${s}</text>`);

  /* ── section 1: Figure 4.13 grows down to its users ── */
  function OneMany({ ar }) {
    const steps = [
      { en: '<b>Figure 4.13:</b> application software has two types. Proprietary on the left, off-the-shelf on the right.', ar: 'الرسمة <b>4.13</b>: الـ application software نوعين. الـ proprietary على الشمال، والـ off-the-shelf على اليمين.' },
      { en: '<b>Proprietary: one line.</b> One-of-a-kind, and owned by the company that uses it. At Amazon.com: the software of its Web site.', ar: 'الـ <b>proprietary</b> طالع منه خط واحد: برنامج فريد وملك الشركة اللي بتستخدمه. عند Amazon.com ده برنامج الموقع بتاعها.' },
      { en: '<b>Off-the-shelf: many lines.</b> A vendor produces it for a common need. Here: the same payroll software in many businesses.', ar: 'الـ <b>off-the-shelf</b> طالع منه خطوط كتير: vendor عمله لاحتياج مشترك. هنا نفس برنامج المرتبات عند شركات كتير.' },
      { en: '<b>One company can use both.</b> Amazon.com is the best example to write in the exam.', ar: 'الشركة الواحدة <b>ممكن تستخدم الاتنين</b>. و Amazon.com أحسن مثال تكتبه في الامتحان.' }];
    const [i, ctl] = useSteps(4, 3800), L = i === 1 || i === 3, R = i === 2 || i === 3;
    return html`<figure className="fig"><div className="fig-stage"><svg className="isv7-svg" viewBox="0 0 330 212" role="img" aria-label="Application software splits into proprietary software, joined to one company, and off-the-shelf software, joined to many companies">
      <path d="M165 34V48H79V60M165 48H251V60" className=${'isv7-ln' + on(i === 0)} />
      <rect x="75" y="4" width="180" height="30" rx="7" className=${'isv7-bx' + on(i === 0)} />${lines(165, 19, ['Application software'])}
      <rect x="4" y="60" width="152" height="46" rx="7" className=${'isv7-bx' + on(L)} />${lines(80, 83, ['Proprietary', 'one-of-a-kind'], { thin: 1 })}
      <rect x="174" y="60" width="152" height="46" rx="7" className=${'isv7-bx' + on(R)} />${lines(250, 83, ['Off-the-shelf', 'for the mass market'], { thin: 1 })}
      <g className=${pop(i >= 1)}><path d="M79 106L52 158" className=${'isv7-ln' + on(L)} />${Head(52, 159, 27, L)}</g>
      <g className=${pop(i >= 2)}>${[96, 166, 232, 298].map(x => { const a = Math.atan2(251 - x, 53) * 180 / Math.PI; return html`<g key=${x}><path d=${`M251 106L${x} 158`} className=${'isv7-ln' + on(R)} />${Head(x, 159, a, R)}</g>`; })}</g>
      <rect x="4" y="162" width="124" height="44" rx="7" className=${'isv7-bx' + on(i >= 1)} />${lines(66, 184, ['Amazon.com'])}
      <g className=${pop(i >= 2)}>${[137, 203, 269].map((x, j) => html`<g key=${x}><rect x=${x} y="162" width="57" height="44" rx="7" className=${'isv7-bx' + on(i === 2)} />${lines(x + 28.5, 184, ['Firm ' + 'BCD'[j]])}</g>`)}</g></svg></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 2: why the initial cost of off-the-shelf software is lower (our own numbers) ── */
  const DEVC = 600000, CU = [1, 2, 3, 5, 10, 20, 50, 100, 500, 1000, 5000];
  function Spread({ ar }) {
    const [k, setK] = useState(4), n = CU[k], sh = DEVC / n;
    return html`<figure className="fig"><div className="fig-stage"><div className="isv7-w" dir="ltr"><div className="isv7-pay">
      <div><p><span>Proprietary: one owner</span><span>${money(DEVC)}</span></p><div className="isv7-tr"><i style=${{ width: '100%' }}></i></div></div>
      <div><p><span>Off-the-shelf: each customer</span><span>${money(sh)}</span></p><div className="isv7-tr"><i className="isv7-on" style=${{ width: 100 / n + '%' }}></i></div></div></div>
      <${Range} label="Customers who buy the package" val=${money(n).slice(1)} v=${k} set=${setK} min=${0} max=${10} />
      <p className="isv7-sum">${money(DEVC)} ÷ ${money(n).slice(1)} = ${money(sh)}</p></div></div>
      <${Cap} en=${'Development costs $600,000 (our own number). ' + (n === 1 ? 'With <b>one</b> customer nothing is shared: that customer pays for everything.' : 'The software firm <b>spreads the development costs across many customers</b>, so the initial cost is lower. Profit is not counted here.')}
        ar=${'التطوير بيتكلف <bdi dir="ltr">$600,000</bdi> (رقم من عندنا). ' + (n === 1 ? 'لو عميل <b>واحد</b> بس، مفيش حد يشيل معاه، وهيدفع التكلفة كلها.' : 'الشركة <b>بتوزّع تكلفة التطوير على عملاء كتير</b>، فالتكلفة في البداية أقل. ومش حاسبين المكسب هنا.')} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => setK(4)}>↻ Reset</button></div></figure>`;
  }

  /* ── section 3: Table 4.8, one type at a time ── */
  const TYPES = [
    ['Word processing', 'Create, edit, and print text documents', 'Apache OpenOffice Writer, Apple Pages, Corel Write, Google Docs, Microsoft Word, WordPerfect', 'النوع ده للمستندات: تكتب وتعدّل وتطبع.'],
    ['Spreadsheet', 'Perform statistical, financial, logical, database, graphics, and date and time calculations using a wide range of built-in functions', 'Apache OpenOffice Calc, Apple Numbers, Google Sheets, IBM Lotus 1-2-3, Microsoft Excel', 'النوع ده للحسابات بـ functions جاهزة جواه.'],
    ['Database', 'Store, manipulate, and retrieve data', 'Apache OpenOffice Base, Microsoft Access, IBM Lotus Approach', 'النوع ده بيخزن الداتا، ويتعامل معاها، ويرجّعها.'],
    ['Graphics', 'Develop graphs, illustrations, drawings, and presentations', 'Adobe FreeHand, Adobe Illustrator, Apache OpenOffice Impress, Microsoft PowerPoint', 'النوع ده للرسومات والـ presentations.'],
    ['Personal information management', 'Helps people, groups, and organizations store useful information, such as a list of tasks to complete or a set of names and addresses', 'Google Calendar, Microsoft Calendar, Microsoft Outlook, One Note', 'النوع ده للمهام والأسماء والعناوين.'],
    ['Project management', 'Plan, schedule, allocate, and control people and resources (money, time, and technology) needed to complete a project according to schedule', 'Microsoft Project, Scitor Project Scheduler', 'النوع ده بيخطط للمشروع: الناس والفلوس والوقت والتكنولوجيا.'],
    ['Financial management', 'Track income and expenses and create reports to create and monitor budgets (some also manage investment portfolios)', 'GnuCash, Intuit Mint, Intuit Quicken, Moneydance, You Need a Budget (YNAB)', 'النوع ده للدخل والمصاريف والميزانية.'],
    ['Desktop publishing', 'Used with personal computers and high-resolution printers to create high-quality printed output, including text and graphics', 'Adobe InDesign, Apple Pages, Corel Ventura Publisher, Microsoft Publisher, QuarkXpress', 'النوع ده للمطبوعات عالية الجودة، نص وصور مع بعض.']];
  function Eight({ ar }) {
    const [k, setK] = useState(4), d = TYPES[k];
    return html`<figure className="fig"><div className="fig-stage"><div className="isv7-w" dir="ltr">
      <${Tabs} n=${2} items=${TYPES.map((x, j) => j + 1 + '. ' + x[0])} v=${k} set=${setK} />
      <div className="isv7-card isv7-on" style=${{ minHeight: '150px' }}><b className="isv7-t">${d[0]}${k === 7 ? ' (DTP)' : ''}</b><p><b>Use:</b> ${d[1]}.</p><p style=${{ marginTop: '5px' }}><b>Examples:</b> ${d[2]}.</p></div></div></div>
      <${Cap} en=${k < 4 ? 'The <b>first four</b> are the ones with a picture in the slides. Tap the others too.' : 'One of the <b>last four</b>, the ones students forget.'} ar=${d[3] + (k < 4 ? ' وده من <b>الأربعة الأوائل</b> اللي ليهم صور في المحاضرة.' : ' وده من <b>الأربعة الأخيرة</b> اللي بتتنسي.')} showAr=${ar} /></figure>`;
  }

  /* ── section 5: workgroup application software, and groupware inside it ── */
  function Groupware({ ar }) {
    const steps = [
      { en: '<b>Workgroup application software</b> supports teamwork: people in the <b>same location</b>...', ar: 'الـ <b>workgroup application software</b> بيدعم شغل الفريق، سواء الناس في <b>نفس المكان</b>...' },
      { en: '... or <b>dispersed around the world</b>. They share resources to reach a common goal.', ar: 'أو <b>متوزعين في العالم</b>. وبيشاركوا الموارد عشان هدف مشترك.' },
      { en: '<b>Groupware</b> helps groups of people work together <b>more efficiently and effectively</b>. It is made for communication and collaboration.', ar: 'الـ <b>groupware</b> بيساعد المجموعات تشتغل مع بعض <b>بكفاءة وفاعلية أكتر</b>. ومعمول مخصوص للتواصل والتعاون.' },
      { en: 'So: every groupware is workgroup software, but <b>not every</b> workgroup program is groupware.', ar: 'يعني كل groupware هو workgroup software، بس <b>مش كل</b> برنامج workgroup يبقى groupware.' }];
    const [i, ctl] = useSteps(4, 3800);
    const P = (x, y) => html`<g key=${x} transform=${`translate(${x} ${y})`}><circle cx="0" cy="-9" r="6" fill="var(--fig-k)" /><path d="M-10 10C-10 -4 10 -4 10 10Z" fill="var(--fig-k)" /></g>`;
    return html`<figure className="fig"><div className="fig-stage"><div className="isv7-w" dir="ltr">
      <svg className="isv7-svg" viewBox="0 0 320 96" role="img" aria-label="Three people in one location, and two people in other places, joined by lines">
        <g className=${pop(i >= 1)}><path d="M126 40L206 26M126 48L282 60" className=${'isv7-ln' + on(i === 2)} strokeDasharray="6 5" />${P(218, 26)}${P(294, 60)}<text x="314" y="90" textAnchor="end" fontSize="15" className="isv7-mu">around the world</text></g>
        <rect x="4" y="10" width="122" height="60" rx="9" className=${'isv7-bx' + on(i === 0)} />${[30, 65, 100].map(x => P(x, 42))}<text x="65" y="90" textAnchor="middle" fontSize="15" className="isv7-mu">same location</text></svg>
      <div className=${'isv7-out' + on(i < 2 || i === 3)} style=${{ marginTop: '8px' }}><b className="isv7-t">Workgroup application software</b><p>Electronic mail, group scheduling, shared work (Table 4.1)</p>
        <div className=${'isv7-in' + on(i >= 2)}><b className="isv7-t">Groupware</b><p>Microsoft Exchange Server: groupware and email features</p></div></div></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 6: Figure 4.15, the eight stages (the chair is our own example) ── */
  function Chain({ ar }) {
    const N = [['Raw Materials'], ['Inbound', 'Logistics'], ['Warehouse', 'and Storage'], ['Production'], ['Finished', 'Product Storage'], ['Outbound', 'Logistics'], ['Marketing', 'and Sales'], ['Customer', 'Service']];
    const C = [['the wood for a chair', 'الخشب اللي هيتعمل منه الكرسي'], ['a truck brings the wood in', 'عربية بتجيب الخشب للمصنع'], ['the wood waits in the store', 'الخشب مستني في المخزن'], ['the factory makes the chair', 'المصنع بيعمل الكرسي'], ['the ready chair is stored', 'الكرسي الجاهز بيتخزن'], ['a truck takes the chair out', 'عربية بتطلّع الكرسي'], ['the chair is advertised and sold', 'بنعلن عن الكرسي ونبيعه'], ['the buyer calls: a leg is loose', 'المشتري بيكلمنا عشان فيه رجل بتتهز']];
    const steps = C.map(([e, a], j) => ({ en: `<b>${j + 1}. ${N[j].join(' ')}:</b> ${e} (our example).`, ar: `المرحلة رقم ${j + 1}: ${a} (مثال من عندنا).` })).concat([{ en: '<b>One</b> integrated enterprise software supports the <b>whole</b> chain, from raw materials to customer service.', ar: 'برنامج enterprise <b>واحد</b> متكامل بيدعم السلسلة <b>كلها</b>، من أول مرحلة لآخر مرحلة.' }]);
    const [i, ctl] = useSteps(9, 2400), pos = j => { const r = Math.floor(j / 2), c = r % 2 ? 1 - j % 2 : j % 2; return [16 + c * 156, 10 + r * 58]; };
    return html`<figure className="fig"><div className="fig-stage"><svg className="isv7-svg" viewBox="0 0 320 274" role="img" aria-label="Raw Materials, Inbound Logistics, Warehouse and Storage, Production, Finished Product Storage, Outbound Logistics, Marketing and Sales, Customer Service, joined by arrows inside one integrated enterprise software">
      <rect x="4" y="2" width="312" height="268" rx="12" className=${'isv7-bx' + on(i === 8)} fillOpacity=".5" /><text x="160" y="260" textAnchor="middle" fontSize="15" className=${i === 8 ? 'isv7-k' : 'isv7-mu'}>Integrated enterprise software</text>
      ${N.map((l, j) => { const [x, y] = pos(j), last = j === 7, side = j % 2 === 0, r = Math.floor(j / 2) % 2; return html`<g key=${j}>
        ${!last && (side ? html`<g><path d=${r ? `M${x} ${y + 22}H${x - 22}` : `M${x + 132} ${y + 22}H${x + 154}`} className=${'isv7-ln' + on(i > j)} />${r ? Head(x - 23, y + 22, 90, i > j) : Head(x + 155, y + 22, -90, i > j)}</g>` : html`<g><path d=${`M${x + 66} ${y + 44}V${y + 56}`} className=${'isv7-ln' + on(i > j)} />${Head(x + 66, y + 57, 0, i > j)}</g>`)}
        <rect x=${x} y=${y} width="132" height="44" rx="7" className=${'isv7-bx' + on(i === j)} />${lines(x + 66, y + 22, l)}</g>`; })}</svg></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 9: the five generations, from the machine to the human ── */
  function Generations({ ar }) {
    const G = [['First', 'Machine language', '1940s', '00010101'], ['Second', 'Assembly language', '1950s', 'MVC'], ['Third', 'High-level language', '1960s', 'READ SALES'], ['Fourth', 'Query and database languages', '1970s', 'PRINT EMPLOYEE NUMBER IF GROSS PAY>1000'], ['Beyond fourth', 'Natural and intelligent languages', '1980s', 'IF gross pay is greater than 40, THEN pay the employee overtime pay.']];
    const steps = [
      { en: 'Only <b>0 and 1</b>? It is machine language.', ar: 'لو شايف <b>أصفار ووحايد بس</b>، يبقى machine language.' },
      { en: 'A <b>short code</b>? It is assembly.', ar: 'لو شايف <b>اختصار قصير</b>، يبقى assembly.' },
      { en: 'Short <b>English words</b>, like a command? High-level.', ar: 'لو شايف <b>كلمات إنجليزي قليلة</b> زي الأمر، يبقى high-level.' },
      { en: 'A <b>request with a condition</b>: which data do you want? Query language.', ar: 'لو شايف <b>طلب ومعاه شرط</b>، يعني عايز داتا معينة، يبقى query language.' },
      { en: 'Almost a normal <b>English sentence</b>: natural language. (The 40 only makes sense for hours worked, not gross pay ‡.)', ar: 'لو شايف <b>جملة إنجليزي شبه عادية</b>، يبقى natural language. (الـ 40 المنطقي إنها ساعات شغل، مش مرتب ‡.)' }];
    const [i, ctl] = useSteps(5, 3400), g = G[i];
    return html`<figure className="fig"><div className="fig-stage"><div className="isv7-w" dir="ltr">
      <p className="isv7-gen"><b>${g[0]} generation</b><b>${g[2]}</b><span style=${{ gridColumn: '1 / -1', fontWeight: 700 }}>${g[1]}</span></p>
      <div className="isv7-smp">${g[3]}</div>
      <div className="isv7-axis" aria-hidden="true">${G.map((_, j) => html`<i key=${j} className=${j <= i ? 'isv7-on' : ''}></i>`)}</div>
      <p className="isv7-ends"><span>close to the machine</span><span>close to people ‡</span></p></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 10: Figure 4.23 ── */
  function Compiler({ ar }) {
    const steps = [
      { en: 'The programmer writes a <b>computer program</b>: this is the <b>source code</b>.', ar: 'المبرمج بيكتب <b>البرنامج</b>، وده اسمه <b>source code</b>.' },
      { en: '<b>Stage 1, convert:</b> the source code goes into the <b>compiler</b>.', ar: 'المرحلة الأولى <b>تحويل</b>: الـ source code بيدخل الـ <b>compiler</b>.' },
      { en: 'The compiler gives a <b>machine language program</b>: instructions of binary digits.', ar: 'الـ compiler بيطلّع <b>machine language program</b>، يعني تعليمات من أصفار ووحايد.' },
      { en: '<b>Stage 2, execute:</b> the <b>machine language program</b> runs. The compiler has no job here.', ar: 'المرحلة التانية <b>تنفيذ</b>: اللي بيشتغل هو الـ <b>machine language program</b>. والـ compiler مالوش شغل هنا.' }];
    const [i, ctl] = useSteps(4, 3600);
    const B = (x, y, w, l, k) => html`<g><rect x=${x} y=${y} width=${w} height="60" rx="7" className=${'isv7-bx' + on(k)} />${lines(x + w / 2, y + 30, l)}</g>`;
    return html`<figure className="fig"><div className="fig-stage"><svg className="isv7-svg" viewBox="0 0 320 224" role="img" aria-label="Stage 1: computer program to compiler to machine language program. Stage 2: machine language program to program execution">
      <text x="4" y="18" fontSize="15" className=${i < 3 ? 'isv7-k' : 'isv7-mu'}>Stage 1: Convert program</text>
      <path d="M97 62H112" className=${'isv7-ln' + on(i > 0 && i < 3)} /><path d="M205 62H220" className=${'isv7-ln' + on(i === 2)} />${Head(114, 62, -90, i > 0 && i < 3)}${Head(222, 62, -90, i > 1 && i < 3)}
      ${B(4, 32, 92, ['Computer', 'program'], i === 0)}${B(116, 32, 88, ['Compiler'], i === 1)}${B(224, 32, 92, ['Machine', 'language', 'program'], i === 2)}
      <path d="M270 92V120H52V146" className="isv7-ln" strokeDasharray="5 5" />${Head(52, 147, 0, 0)}
      <text x="316" y="142" textAnchor="end" fontSize="15" className=${i === 3 ? 'isv7-k' : 'isv7-mu'}>Stage 2: Execute program</text>
      ${B(4, 150, 92, ['Machine', 'language', 'program'], i === 3)}<path d="M97 180H198" className=${'isv7-ln' + on(i === 3)} />${Head(200, 180, -90, i === 3)}
      ${B(204, 150, 112, ['Program', 'execution'], i === 3)}</svg></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 11: CALs, seats and processors (50 devices and 20 CALs as in the notes) ── */
  function Cals({ ar }) {
    const [m, setM] = useState(0), [want, setWant] = useState(30), [cal, setCal] = useState(20), [cpu, setCpu] = useState(2);
    const ok = m === 0 ? Math.min(want, cal) : want, no = want - ok;
    const cap = [
      ['<b>Per server:</b> the number of devices that can access the server <b>at the same time</b> is limited to its CALs. Here: ' + cal + '.', 'الـ <b>per server</b>: عدد الأجهزة اللي تدخل على السيرفر <b>في نفس الوقت</b> على قد الـ CALs. هنا العدد ' + cal + '.'],
      ['<b>Per seat:</b> you purchase a license for <b>each</b> client computer or device that needs the software.', 'الـ <b>per seat</b>: بتشتري license <b>لكل جهاز</b> محتاج البرنامج.'],
      ['<b>Per processor:</b> a license for each processor in the server. Usually an <b>unlimited number of users</b>, and no CALs to buy.', 'الـ <b>per processor</b>: بتشتري license لكل processor في السيرفر. وغالبًا <b>عدد المستخدمين مفتوح</b>، ومن غير CALs.']][m];
    return html`<figure className="fig"><div className="fig-stage"><div className="isv7-w" dir="ltr">
      <${Tabs} n=${3} items=${['Per server', 'Per seat', 'Per processor']} v=${m} set=${setM} />
      <div className="isv7-dev" role="img" aria-label=${ok + ' of 50 devices can use the software legally'}>${Array.from({ length: 50 }, (_, j) => html`<i key=${j} className=${j < ok ? 'isv7-y' : j < want ? 'isv7-x' : ''}></i>`)}</div>
      <p className="isv7-sum">${m === 1 ? 'Licenses to buy: ' + want : ok + ' legal' + (no ? ', ' + no + ' over the limit' : '') + (m === 2 ? '. Licenses to buy: ' + cpu : '')}</p>
      <${Range} label=${m === 1 ? 'Devices that need the software' : 'Devices that connect now'} val=${want + ' of 50'} v=${want} set=${setWant} min=${1} max=${50} />
      ${m === 0 && html`<${Range} label="CALs of this server" val=${cal} v=${cal} set=${setCal} min=${1} max=${50} />`}
      ${m === 2 && html`<${Range} label="Processors in the server" val=${cpu} v=${cpu} set=${setCpu} min=${1} max=${4} />`}</div></div>
      <${Cap} en=${cap[0]} ar=${cap[1]} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => { setWant(30); setCal(20); setCpu(2); }}>↻ Reset</button></div></figure>`;
  }

  /* ── section 12: price and the right to modify are two different questions ── */
  function Days({ ar }) {
    const [d, setD] = useState(10), over = d > 30;
    return html`<figure className="fig"><div className="fig-stage"><div className="isv7-w" dir="ltr">
      <div className="isv7-tb"><b></b><b>Pay to use it today?</b><b>Modify the source code?</b>
        <b>Open source</b><span className="isv7-y">No</span><span className="isv7-y">Yes</span>
        <b>Freeware</b><span className="isv7-y">No fee</span><span className="isv7-x">No</span>
        <b>Shareware</b><span className=${over ? 'isv7-x' : 'isv7-y'}>${over ? 'Yes, the shareware fee' : 'No, still the trial'}</span><span className="isv7-x">No</span></div>
      <${Range} label="Day after you installed it" val=${'day ' + d} v=${d} set=${setD} min=${1} max=${60} /></div></div>
      <${Cap} en=${(over ? 'The trial is over: to continue you <b>must pay a shareware fee</b>.' : 'Today all three cost nothing. Move the slider past day 30.') + ' Last column: <b>free does not mean free to modify</b>. (30 days: our example.)'}
        ar=${(over ? 'فترة التجربة خلصت: عشان تكمل <b>لازم تدفع shareware fee</b>.' : 'النهارده التلاتة ببلاش. حرّك المؤشر لبعد يوم 30.') + ' وآخر عمود ثابت: <b>ببلاش مش معناها مسموح تعدّل</b>. (الـ 30 يوم من عندنا.)'} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => setD(10)}>↻ Reset</button></div></figure>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'is-one-many': OneMany, 'is-spread-cost': Spread, 'is-eight-types': Eight, 'is-groupware': Groupware, 'is-chain-eight': Chain, 'is-generations': Generations, 'is-compiler-stages': Compiler, 'is-server-cals': Cals, 'is-free-days': Days });
})();

/* ── part L8 ── */
/* ── part L8 ── */
// Information Systems visuals, Lecture 8 (database systems and the relational model): the hierarchy of data, the parts of a table, Figure 5.4, one address in two files or one,
// the ER diagram of Figure 5.7, a select/project simulator, linking three tables, the fitness center anomaly, the lost update. Data from the lecture's figures; our own examples say so.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar, pop } = window.FIGKIT;
  const CSS = `
.isv8-w{ max-width:460px; margin:0 auto; color:var(--ink); font-size:.87rem; line-height:1.35; }
.isv8-w p{ margin:0; }
.isv8-svg{ display:block; width:100%; height:auto; max-width:460px !important; margin:0 auto; }
.isv8-svg text{ fill:var(--ink); font-family:var(--body); }
.isv8-svg text.isv8-k{ fill:var(--fig-k); font-weight:700; } .isv8-svg text.isv8-mu{ fill:var(--graphite); }
.isv8-bx{ fill:var(--paper); stroke:var(--graphite); stroke-width:1.5; transition:fill .4s, stroke .4s; }
.isv8-bx.isv8-on{ fill:color-mix(in srgb, var(--fig-k) 22%, var(--paper)); stroke:var(--fig-k); stroke-width:2.6; }
.isv8-ln{ fill:none; stroke:var(--graphite); stroke-width:1.8; } .isv8-ln.isv8-on{ stroke:var(--fig-k); stroke-width:3; }
.isv8-tabs{ display:grid; gap:6px; margin-bottom:9px; }
.isv8-tabs button{ font:700 .82rem/1.2 var(--body); min-height:36px; padding:5px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.isv8-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.isv8-tb{ width:100%; border-collapse:collapse; background:var(--paper); font:500 .725rem/1.25 var(--body); letter-spacing:-.02em; margin:0; }
.isv8-tb th, .isv8-tb td{ border:1px solid var(--line); padding:5px 1px; text-align:center; color:var(--ink); transition:background .35s, opacity .35s; white-space:nowrap; }
.isv8-tb th{ background:var(--paper-2); font-weight:700; }
.isv8-tb .isv8-hi{ background:color-mix(in srgb, var(--fig-k) 26%, var(--paper)); font-weight:700; }
.isv8-tb .isv8-bad{ background:color-mix(in srgb, var(--pen) 18%, var(--paper)); font-weight:700; color:var(--pen); }
.isv8-tb .isv8-out{ opacity:.32; text-decoration:line-through; }
.isv8-tb .isv8-tap{ cursor:pointer; }
.isv8-tb.isv8-big{ font-size:.82rem; letter-spacing:0; } .isv8-tb.isv8-big td, .isv8-tb.isv8-big th{ padding-top:3px; padding-bottom:3px; }
.isv8-tt{ font-weight:700; font-size:.82rem; margin:0 0 3px !important; color:var(--graphite); } * + .isv8-tt{ margin-top:8px !important; } .isv8-w bdi, .fig-cap bdi.isv8-n{ white-space:nowrap; }
.isv8-say{ border:1.5px solid var(--fig-k); border-radius:9px; background:var(--paper); padding:7px 10px; margin-top:9px !important; min-height:2.7em; }
.isv8-say b{ color:var(--fig-k); }
.isv8-sum{ text-align:center; font-weight:700; font-size:.95rem; margin-top:9px !important; } .isv8-no{ color:var(--pen); } .isv8-yes{ color:var(--ok); }
.isv8-hier{ display:grid; grid-template-columns:86px minmax(0,1fr); gap:10px; }
.isv8-lad{ display:grid; gap:4px; align-content:start; }
.isv8-lad div{ border:1.5px solid var(--line); border-radius:7px; background:var(--paper); text-align:center; font-weight:600; font-size:.82rem; padding:6px 0; color:var(--graphite); transition:background .3s, border-color .3s; }
.isv8-lad div.isv8-did{ border-color:var(--fig-k); color:var(--ink); }
.isv8-lad div.isv8-on{ background:var(--fig-s); border-color:transparent; color:#fff; font-weight:700; }
.isv8-ex{ border:1.5px dashed var(--fig-k); border-radius:9px; background:var(--paper); padding:8px 7px; display:grid; gap:6px; align-content:center; justify-items:center; text-align:center; font-size:.82rem; min-height:206px; box-sizing:border-box; }
.isv8-ex > b{ font-size:.86rem; color:var(--graphite); }
.isv8-bits{ display:flex; gap:2px; } .isv8-bits span{ width:16px; border:1px solid var(--graphite); border-radius:3px; font:700 .86rem/1.5 var(--mono); }
.isv8-bits span.isv8-on{ background:color-mix(in srgb, var(--fig-k) 30%, var(--paper)); border-color:var(--fig-k); } .isv8-bits span.isv8-pad{ border-style:dashed; }
.isv8-pc{ border:1.5px solid var(--graphite); border-radius:6px; padding:3px 7px; width:100%; box-sizing:border-box; font-size:.78rem; line-height:1.35; } .isv8-pc.isv8-on{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 18%, var(--paper)); }
.isv8-big1{ font-size:1.7rem; font-weight:800; line-height:1.1; color:var(--fig-k); }
`;
  if (!document.getElementById('isv8-css')) { const s = document.createElement('style'); s.id = 'isv8-css'; s.textContent = CSS; document.head.appendChild(s); }
  const Tabs = ({ list, on, set, cols }) => html`<div className="isv8-tabs" style=${{ gridTemplateColumns: `repeat(${cols || list.length}, minmax(0,1fr))` }}>${list.map((x, j) => html`<button key=${j} aria-pressed=${String(on === j)} onClick=${() => set(j)}>${x}</button>`)}</div>`;
  // cls(row, col) gives a class; row -1 is the head
  const Tb = ({ head, rows, cls = () => '', big, tap }) => html`<table className=${'isv8-tb' + (big ? ' isv8-big' : '')}><thead><tr>${head.map((h, c) => html`<th key=${c} className=${cls(-1, c) + (tap ? ' isv8-tap' : '')} onClick=${tap && (() => tap(-1, c))}>${h}</th>`)}</tr></thead>
    <tbody>${rows.map((r, i) => html`<tr key=${i}>${r.map((v, c) => html`<td key=${c} className=${cls(i, c) + (tap ? ' isv8-tap' : '')} onClick=${tap && (() => tap(i, c))}>${v}</td>`)}</tr>`)}</tbody></table>`;
  const PROJ = [['155', 'Payroll', '257'], ['498', 'Widgets', '632'], ['226', 'Sales manual', '598']];
  const DEPT = [['257', 'Accounting', '005-10-6321'], ['632', 'Manufacturing', '549-77-1001'], ['598', 'Marketing', '098-40-1370']];
  const MGR = [['005-10-6321', 'Johns', 'Francine', '10-07-1997', '257'], ['549-77-1001', 'Buckley', 'Bill', '02-17-1979', '632'], ['098-40-1370', 'Fiske', 'Steven', '01-05-1985', '598']];

  /* ── section 1: from one bit to the project database (Figure 5.1) ── */
  function Hierarchy({ ar }) {
    const steps = [
      { en: '<b>Bit:</b> a binary digit, a circuit that is either on or off.', ar: 'الـ <b>bit</b>: دايرة يا on يا off، يعني 1 أو 0.' },
      { en: '<b>Byte:</b> typically made up of eight bits. ASCII is a 7-bit code, so a 0 is put in front ‡.', ar: 'الـ <b>byte</b>: غالبًا <bdi dir="ltr" class="isv8-n">8 bits</bdi>. كود ASCII سبعة بس، فبيتحط صفر في الأول ‡.' },
      { en: '<b>Character:</b> the basic building block of information. This pattern is the letter F.', ar: 'الـ <b>character</b>: وحدة البناء الأساسية للمعلومة. والشكل ده هو حرف F.' },
      { en: '<b>Field:</b> a name, number, or combination of characters that describes an aspect of a business object or activity.', ar: 'الـ <b>field</b>: اسم أو رقم أو مجموعة حروف بتوصف جانب واحد من حاجة أو نشاط في الشغل.' },
      { en: '<b>Record:</b> a collection of related data fields.', ar: 'الـ <b>record</b>: مجموعة fields مرتبطة ببعض.' },
      { en: '<b>File:</b> a collection of related records.', ar: 'الـ <b>file</b>: مجموعة records مرتبطة ببعض.' },
      { en: '<b>Database:</b> a collection of integrated and related files.', ar: 'الـ <b>database</b>: مجموعة files متكاملة ومرتبطة ببعض.' }
    ];
    const [i, ctl] = useSteps(steps.length, 3000), L = ['Database', 'File', 'Record', 'Field', 'Character', 'Byte', 'Bit'];
    const bits = (s, on, pad) => html`<div className="isv8-bits">${[...s].map((b, j) => html`<span key=${j} className=${(on(j) ? 'isv8-on' : '') + (pad && j === 0 ? ' isv8-pad' : '')}>${b}</span>`)}</div>`;
    const pc = (t, on, k) => html`<div key=${k} className=${'isv8-pc' + (on ? ' isv8-on' : '')}>${t}</div>`;
    const EX = [
      html`${bits('1000110', j => j === 0)}<span>one bit of the pattern</span>`,
      html`${bits('01000110', () => true, true)}<span>8 bits, one byte</span>`,
      html`<div className="isv8-big1">F</div>${bits('1000110', () => true)}<span>the letter F in ASCII</span>`,
      html`<div className="isv8-big1"><u>F</u>iske</div><span>the last name field</span>`,
      html`${pc('SSN: 098-40-1370')}${pc('Last name: Fiske', 1)}${pc('First name: Steven')}${pc('Hire date: 01-05-1985')}<span>one record</span>`,
      html`${[['098-40-1370', 'Fiske, Steven', '01-05-1985', 1], ['549-77-1001', 'Buckley, Bill', '02-17-1979'], ['005-10-6321', 'Johns, Francine', '10-07-1997']].map((r, j) => pc(html`${r[0]}<br/>${r[1]}<br/>${r[2]}`, r[3], j))}<span>the personnel file</span>`,
      html`${pc('Personnel file', 1)}${pc('Department file')}${pc('Payroll file')}<span>the project database</span>`
    ];
    return html`<figure className="fig"><div className="fig-stage"><div className="isv8-w isv8-hier" dir="ltr">
      <div className="isv8-lad">${L.map((x, j) => { const k = 6 - j; return html`<div key=${j} className=${k === i ? 'isv8-on' : k < i ? 'isv8-did' : ''}>${x}</div>`; })}</div>
      <div className="isv8-ex">${EX[i]}</div></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 2: tap the table of Figure 5.2 ── */
  function Anatomy({ ar }) {
    const [m, setM] = useState(0), [at, setAt] = useState([0, 1]);
    const H = ['Emp. #', 'Last', 'First', 'Hire date', 'Dept.'], N = ['Employee #', 'Last name', 'First name', 'Hire date', 'Dept. number'];
    const r = Math.max(0, at[0]), c = at[1];
    const cls = (i, j) => m === 0 ? (i === r ? 'isv8-hi' : '') : m === 1 ? (j === c ? 'isv8-hi' : '') : m === 2 ? (i === r && j === c ? 'isv8-hi' : '') : (j === 0 ? 'isv8-hi' : '');
    const say = [
      html`<b>One row = one record.</b> It holds the data of one entity: ${MGR[r][2]} ${MGR[r][1]}.`,
      html`<b>One column = one attribute (field):</b> ${N[c]}. It is the same for all the records.`,
      html`<b>One cell = one data item:</b> ${MGR[r][c]} is the value of ${N[c]} in this record.`,
      html`<b>Key field:</b> Employee #. No two employees have the same one.`][m];
    const cap = [
      ['<b>Entity:</b> a generalized class of people, places, or things (objects) for which data is collected, stored, and maintained. Tap another row.', 'الـ <b>entity</b>: فئة عامة من ناس أو أماكن أو حاجات بنجمع عنها داتا ونخزنها ونحافظ عليها. اضغط على صف تاني.'],
      ['<b>Attribute:</b> a characteristic of an entity. Tap another column.', 'الـ <b>attribute</b>: صفة من صفات الـ entity. اضغط على عمود تاني.'],
      ['<b>Data item:</b> the specific value of an attribute. Tap another cell.', 'الـ <b>data item</b>: القيمة المحددة للـ attribute. اضغط على خانة تانية.'],
      ['<b>Primary key:</b> a field or set of fields that uniquely identifies the record. Last name is not suitable: two employees can share it.', 'الـ <b>primary key</b>: عبارة عن field أو مجموعة fields بتحدد الـ record بشكل فريد. والاسم الأخير مينفعش لأنه ممكن يتكرر.']][m];
    return html`<figure className="fig"><div className="fig-stage"><div className="isv8-w" dir="ltr">
      <${Tabs} list=${['Entity', 'Attribute', 'Data item', 'Primary key']} on=${m} set=${setM} cols=${2} />
      <${Tb} head=${H} rows=${MGR} cls=${cls} tap=${(i, j) => setAt([i < 0 ? 0 : i, j])} />
      <p className="isv8-say">${say}</p></div></div>
      <${Cap} en=${cap[0]} ar=${cap[1]} showAr=${ar} /></figure>`;
  }

  /* ── section 3: Figure 5.4, starting from the traditional files ── */
  const cssB = `
.isv8-db{ border:2px solid var(--graphite); border-radius:50% / 14px; border-top-width:7px; background:var(--paper); padding:10px 16px 10px; text-align:center; transition:border-color .4s; }
.isv8-db b, .isv8-dbms b{ display:block; } .isv8-db.isv8-on{ border-color:var(--fig-k); }
.isv8-dbms{ border:2px solid var(--graphite); border-radius:8px; background:var(--paper); padding:6px; text-align:center; transition:background .4s, border-color .4s; } .isv8-dbms.isv8-on{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 20%, var(--paper)); }
.isv8-ar{ text-align:center; font-size:1.05rem; line-height:1.25; color:var(--graphite); font-weight:700; }
.isv8-pg{ display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:7px; }
.isv8-pg > div{ border:1.5px solid var(--graphite); border-radius:8px; background:var(--paper); text-align:center; padding:6px 4px; font-size:.82rem; font-weight:600; transition:border-color .4s; } .isv8-pg > div.isv8-on{ border-color:var(--fig-k); box-shadow:0 0 0 1px var(--fig-k); }
.isv8-pg small{ display:block; margin-top:4px; font-size:.77rem; font-weight:500; border-top:1px dashed var(--line); padding-top:4px; }
.isv8-pg small.isv8-fl{ background:color-mix(in srgb, var(--pen) 12%, var(--paper)); border:1px solid var(--pen); border-radius:6px; padding:3px 0; }
.isv8-card{ border:1.5px solid var(--line); border-radius:9px; background:var(--paper); padding:7px 10px; } .isv8-card b{ display:block; } .isv8-card.isv8-ok{ border-color:var(--ok); } .isv8-card.isv8-x{ border-color:var(--pen); }
.isv8-two{ display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:8px; }
.isv8-act{ display:block; width:100%; margin-top:9px; font:700 .86rem/1.2 var(--body); min-height:38px; border:0; border-radius:8px; background:var(--fig-s); color:#fff; cursor:pointer; } .isv8-act:disabled{ opacity:.5; cursor:default; }
`;
  document.getElementById('isv8-css').textContent = CSS + cssB;
  function Approach({ ar }) {
    const steps = [
      { en: '<b>Traditional approach:</b> each distinct operational system used <b>data files dedicated to that system</b>. Nothing is shared.', ar: 'الطريقة <b>التقليدية</b>: كل نظام تشغيلي ليه <b>ملفات داتا مخصصة ليه لوحده</b>، ومفيش مشاركة.' },
      { en: '<b>Database approach:</b> put the related data in one <b>pool</b>, the database.', ar: 'الـ <b>database approach</b>: نحط الداتا المرتبطة كلها في <b>مكان واحد</b> اسمه database.' },
      { en: 'The <b>DBMS</b> is the <b>interface</b>. The programs never go to the data directly.', ar: 'الـ <b>DBMS</b> هو الـ <b>interface</b>. البرامج عمرها ما بتوصل للداتا مباشرة.' },
      { en: 'The same pool is <b>shared by multiple application programs</b>. This is the key concept.', ar: 'نفس الداتا <b>بيشترك فيها أكتر من برنامج</b>. ده المفهوم الأساسي.' },
      { en: 'Each program produces <b>reports</b> for its <b>users</b>.', ar: 'كل برنامج بيطلّع <b>reports</b> للمستخدمين بتوعه.' }
    ];
    const [i, ctl] = useSteps(steps.length, 3600);
    const P = [['Payroll program', 'payroll file'], ['Invoicing program', 'invoicing file'], ['Inventory control program', 'inventory file'], ['Management inquiries', 'other files']];
    return html`<figure className="fig"><div className="fig-stage"><div className="isv8-w" dir="ltr">
      ${i === 0 ? html`<div className="isv8-pg">${P.map((p, j) => html`<div key=${j}>${p[0]}<div className="isv8-ar">↕</div><small className="isv8-fl">its own ${p[1]}</small></div>`)}</div>` : html`
      <div className=${'isv8-db' + (i === 1 ? ' isv8-on' : '')}><b>Database</b>payroll, inventory, invoicing, and other data</div>
      <div className=${pop(i >= 2)}><p className="isv8-ar">↕</p><div className=${'isv8-dbms' + (i === 2 ? ' isv8-on' : '')}><b>Database management system</b>the interface</div></div>
      <div className=${pop(i >= 3)}><p className="isv8-ar">↓</p><div className="isv8-pg">${P.map((p, j) => html`<div key=${j} className=${i >= 3 ? 'isv8-on' : ''}>${p[0]}${i >= 4 && html`<small>→ <b>Reports</b> for users</small>`}</div>`)}</div></div>`}</div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 4: redundancy and integrity on one address (our own example) ── */
  function OneAddress({ ar }) {
    const [m, setM] = useState(0), [ch, setCh] = useState(false), o = '5 Old Street', n = '9 New Street';
    const cap = m === 0
      ? (ch ? ['Payroll was updated, training was not. <b>The two copies disagree:</b> data integrity is lost.', 'ملف المرتبات اتعدّل وملف التدريب لأ. <b>النسختين مختلفين</b>، يعني الـ data integrity ضاعت.']
        : ['Our own example. The address is stored <b>twice</b>: data redundancy. Now the employee moves. Press the button.', 'مثال من عندنا. العنوان متخزن <b>مرتين</b>، وده تكرار (redundancy). الموظف نقل من بيته، فاضغط على الزرار.'])
      : (ch ? ['Data is stored and modified <b>once</b>. Every program sees the new address.', 'الداتا متخزنة وبتتعدل <b>مرة واحدة</b>. وكل البرامج شايفة العنوان الجديد.']
        : ['The address is stored in <b>only one location</b>: less space, and nothing to disagree with. Press the button.', 'العنوان متخزن في <b>مكان واحد بس</b>: مساحة أقل، ومفيش نسخة تانية تختلف معاه. اضغط على الزرار.']);
    return html`<figure className="fig"><div className="fig-stage"><div className="isv8-w" dir="ltr">
      <${Tabs} list=${['Traditional files', 'One database']} on=${m} set=${j => { setM(j); setCh(false); }} />
      ${m === 0 ? html`<div className="isv8-two"><div className=${'isv8-card' + (ch ? ' isv8-ok' : '')}><b>Payroll file</b>Employee: Johns<br/>Address:<br/><b>${ch ? n : o}</b></div><div className=${'isv8-card' + (ch ? ' isv8-x' : '')}><b>Training file</b>Employee: Johns<br/>Address:<br/><b>${o}</b></div></div>
        <p className=${'isv8-sum ' + (ch ? 'isv8-no' : '')}>${ch ? 'Which address is right?' : '2 copies stored'}</p>`
      : html`<div className=${'isv8-card' + (ch ? ' isv8-ok' : '')} style=${{ textAlign: 'center' }}><b>Database, one record</b>Johns, <b style=${{ display: 'inline' }}>${ch ? n : o}</b></div><p className="isv8-ar">↕ DBMS ↕</p>
        <div className="isv8-two"><div className="isv8-card"><b>Payroll</b>sees ${ch ? n : o}</div><div className="isv8-card"><b>Training</b>sees ${ch ? n : o}</div></div><p className=${'isv8-sum ' + (ch ? 'isv8-yes' : '')}>${ch ? 'Always the same answer' : '1 copy stored'}</p>`}
      <button className="isv8-act" disabled=${ch} onClick=${() => setCh(true)}>${m === 0 ? 'Payroll changes the address' : 'Change the address'}</button></div></div>
      <${Cap} en=${cap[0]} ar=${cap[1]} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => setCh(false)}>↻ Reset</button></div></figure>`;
  }

  /* ── section 6: Figure 5.7, line by line ── */
  function Er({ ar }) {
    const steps = [
      { en: 'Box = <b>entity</b>, word = <b>relationship</b>. Three branches = <b>many</b> ‡, plain end = <b>one</b> ‡.', ar: 'المربع <b>entity</b>، والكلمة <b>علاقة</b>. الطرف المتفرع <b>كتير</b> ‡، والعادي <b>واحد</b> ‡.' },
      { en: 'One salesperson <b>serves</b> many customers.', ar: 'البياع الواحد <b>بيخدم</b> عملاء كتير.' },
      { en: 'One customer <b>places</b> many orders.', ar: 'العميل الواحد <b>بيعمل</b> طلبات كتير.' },
      { en: 'One order <b>includes</b> many line items.', ar: 'الطلب الواحد <b>فيه</b> line items كتير.' },
      { en: 'One product can appear in many line items (<b>specifies</b>).', ar: 'المنتج الواحد ممكن يظهر في line items كتير، والعلاقة اسمها <b>specifies</b>.' },
      { en: 'One order <b>generates</b> one invoice: no branches at either end.', ar: 'الطلب الواحد <b>بيطلّع</b> فاتورة واحدة: مفيش تفريعة عند أي طرف.' }
    ];
    const [i, ctl] = useSteps(steps.length, 3000);
    const B = [['Salesperson', 6, 6, 114, [1]], ['Customer', 6, 88, 114, [1, 2]], ['Orders', 6, 170, 114, [2, 3, 5]], ['Invoice', 6, 252, 114, [5]], ['Line items', 218, 170, 100, [3, 4]], ['Product', 218, 252, 100, [4]]];
    const Ln = ({ k, d, foot, x, y, t, a }) => html`<g><path d=${d} className=${'isv8-ln' + (i === k ? ' isv8-on' : '')} />${foot && html`<path d=${foot} className=${'isv8-ln' + (i === k ? ' isv8-on' : '')} />`}<text x=${x} y=${y} fontSize="15" textAnchor=${a || 'start'} className="isv8-k">${t}</text></g>`;
    return html`<figure className="fig"><div className="fig-stage"><svg className="isv8-svg" viewBox="0 0 326 296" role="img" aria-label="ER diagram: Salesperson serves Customer, Customer places Orders, Orders includes Line items, Product specifies Line items, Orders generates Invoice">
      <${Ln} k=${1} d="M63 44V88" foot="M63 72L45 88M63 72L81 88" x=${88} y=${70} t="Serves" /><${Ln} k=${2} d="M63 126V170" foot="M63 154L45 170M63 154L81 170" x=${88} y=${152} t="Places" />
      <${Ln} k=${5} d="M63 208V252" x=${72} y=${235} t="Generates" /><${Ln} k=${3} d="M120 189H218" foot="M202 189L218 177M202 189L218 201" x=${166} y=${179} a="middle" t="Includes" /><${Ln} k=${4} d="M268 208V252" foot="M268 224L250 208M268 224L286 208" x=${258} y=${244} a="end" t="Specifies" />
      ${B.map(([t, x, y, w, on]) => html`<g key=${t}><rect x=${x} y=${y} width=${w} height="38" rx="5" className=${'isv8-bx' + (on.includes(i) ? ' isv8-on' : '')} /><text x=${x + w / 2} y=${y + 24} textAnchor="middle" fontSize="15.5" fontWeight="600">${t}</text></g>`)}</svg></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 8: select rows, project columns ── */
  function SelProj({ ar }) {
    const H = ['SSN', 'Last', 'First', 'Hire date', 'Dept.'], N = ['SSN', 'Last name', 'First name', 'Hire date', 'Dept. number'];
    const [y, setY] = useState(2000), [off, setOff] = useState([]);
    const year = r => +r[3].slice(6), keepR = i => year(MGR[i]) < y, rows = MGR.filter((r, i) => keepR(i)).length, cols = 5 - off.length, sel = rows < 3, pro = cols < 5;
    const say = !sel && !pro ? ['Move the slider to <b>select</b> rows. Tap a column name to <b>project</b> it away.', 'حرّك المؤشر عشان تعمل <b>select</b> للصفوف. واضغط على اسم عمود عشان تشيله، وده الـ <b>project</b>.']
      : sel && !pro ? ['<b>Selecting:</b> rows are eliminated according to a criterion. All 5 columns stay.', 'ده <b>selecting</b>: اتشالت صفوف حسب شرط، والخمس أعمدة فضلوا.']
      : !sel ? ['<b>Projecting:</b> columns are eliminated. All 3 rows stay.', 'ده <b>projecting</b>: اتشالت أعمدة، والتلات صفوف فضلوا.']
      : ['<b>Both together:</b> select the rows, then project the columns.', 'الاتنين مع بعض: <b>select</b> للصفوف وبعدها <b>project</b> للأعمدة.'];
    const pre = [['Select', 1990, []], ['Project', 2000, [0, 2, 4]], ['Both', 1990, [0, 2, 4]]];
    const on = pre.findIndex(p => p[1] === y && p[2].join() === off.join());
    return html`<figure className="fig"><div className="fig-stage"><div className="isv8-w" dir="ltr">
      <${Tabs} list=${pre.map(p => p[0])} on=${on} set=${j => { setY(pre[j][1]); setOff(pre[j][2]); }} />
      <${Tb} head=${H} rows=${MGR} cls=${(i, c) => (off.includes(c) || (i >= 0 && !keepR(i)) ? 'isv8-out' : i >= 0 ? 'isv8-hi' : '')} />
      <div className="isv8-cols">${N.map((h, c) => html`<button key=${c} aria-pressed=${String(!off.includes(c))} onClick=${() => { if (off.includes(c)) setOff(off.filter(x => x !== c)); else if (cols > 1) setOff(off.concat(c).sort()); }}>${h}</button>`)}</div>
      <label className="isv8-rg"><span>Keep managers hired before</span><b>${y}</b><input type="range" min="1975" max="2000" step="1" value=${y} onInput=${e => setY(+e.target.value)} onChange=${() => {}} aria-label="Keep managers hired before this year" /></label>
      <p className="isv8-sum">Result: ${rows} ${rows === 1 ? 'row' : 'rows'} × ${cols} ${cols === 1 ? 'column' : 'columns'}</p></div></div>
      <${Cap} en=${say[0]} ar=${say[1]} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => { setY(2000); setOff([]); }}>↻ Reset</button></div></figure>`;
  }

  /* ── section 9: Figure 5.10, follow the common attributes ── */
  function Link({ ar }) {
    const [p, setP] = useState(2), d = PROJ[p], e = DEPT[p], g = MGR[p];
    const steps = [
      { en: 'Who manages the <b>' + d[1] + '</b> project, and when was he or she hired? No single table knows.', ar: 'السؤال: مين مدير مشروع <b>' + d[1] + '</b> واتعين إمتى؟ مفيش جدول واحد فيه الإجابة.' },
      { en: '<b>Project table:</b> ' + d[1] + ' leads to department number <b>' + d[2] + '</b>.', ar: 'جدول المشاريع: المشروع ده بيوصّلنا لرقم القسم <b>' + d[2] + '</b>.' },
      { en: '<b>Department table:</b> ' + d[2] + ' leads to the manager’s SSN <b>' + e[2] + '</b>.', ar: 'جدول الأقسام: رقم القسم بيوصّلنا للـ SSN بتاع المدير <b><bdi dir="ltr" class="isv8-n">' + e[2] + '</bdi></b>.' },
      { en: '<b>Manager table:</b> the SSN leads to the answer: <b><bdi dir="ltr" class="isv8-n">' + g[1] + ', ' + g[3] + '</bdi></b>.', ar: 'جدول المديرين: الـ SSN بيوصّلنا للإجابة <b><bdi dir="ltr" class="isv8-n">' + g[1] + ', ' + g[3] + '</bdi></b>.' }
    ];
    const [i, ctl] = useSteps(4, 3600);
    return html`<figure className="fig"><div className="fig-stage"><div className="isv8-w" dir="ltr">
      <${Tabs} list=${PROJ.map(x => x[1])} on=${p} set=${j => { setP(j); ctl.go(0); }} />
      <p className="isv8-tt">Project table</p><${Tb} big head=${['Project', 'Description', 'Dept. number']} rows=${PROJ} cls=${(r, c) => r === p && (c === 1 || (c === 2 && i >= 1)) ? 'isv8-hi' : ''} />
      <p className="isv8-tt">Department table</p><${Tb} big head=${['Dept.', 'Dept. name', 'Manager SSN']} rows=${DEPT} cls=${(r, c) => r === p && ((c === 0 && i >= 1) || (c === 2 && i >= 2)) ? 'isv8-hi' : ''} />
      <p className="isv8-tt">Manager table</p><${Tb} head=${['SSN', 'Last', 'First', 'Hire date', 'Dept.']} rows=${MGR} cls=${(r, c) => r === p && ((c === 0 && i >= 2) || ((c === 1 || c === 3) && i >= 3)) ? 'isv8-hi' : ''} /></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 10: the fitness center tables 5.3, 5.4, 5.5 ── */
  function Anomaly({ ar }) {
    const steps = [
      { en: '<b>Table 5.3, Fitness Center Dues:</b> everything is kept in one table.', ar: 'جدول 5.3 بتاع اشتراكات الجيم: كل حاجة في جدول واحد.' },
      { en: 'Thomas, S. has <b>two different phone numbers</b>. Which is right? One member or two? This is a <b>data anomaly</b>.', ar: 'نفس الاسم <bdi dir="ltr" class="isv8-n">Thomas, S.</bdi> ليه <b>رقمين تليفون مختلفين</b>. أنهي صح؟ وده عضو واحد ولا اتنين؟ ده اسمه <b>data anomaly</b>.' },
      { en: '<b>Fix, step 1 (Table 5.4):</b> a unique Member No., and the personal data stored once.', ar: 'الحل خطوة 1 (جدول 5.4): كل عضو ياخد <b><bdi dir="ltr" class="isv8-n">Member No.</bdi></b> فريد، وبياناته تتخزن مرة واحدة.' },
      { en: '<b>Fix, step 2 (Table 5.5):</b> the payments in their own table, with the member’s number only.', ar: 'الحل خطوة 2 (جدول 5.5): المدفوعات في جدول لوحدها، ومعاها رقم العضو بس.' },
      { en: 'The two tables can still be <b>linked</b> through Member No.: SN656 is Thomas, S., and he paid $15 + $15 = $30.', ar: 'الجدولين لسه <b>بيتربطوا</b> بالـ <bdi dir="ltr" class="isv8-n">Member No.</bdi> والعضو SN656 هو <bdi dir="ltr" class="isv8-n">Thomas, S.</bdi> ودفع <bdi dir="ltr" class="isv8-n">$15 + $15 = $30</bdi>.' }
    ];
    const [i, ctl] = useSteps(steps.length, 3800);
    return html`<figure className="fig"><div className="fig-stage"><div className="isv8-w isv8-mh" dir="ltr">
      ${i < 2 ? html`<p className="isv8-tt">Table 5.3: Fitness Center Dues</p><${Tb} head=${['Name', 'Phone', 'Gender', 'Dues', 'Date paid']} rows=${[['Brown, A.', '468-3342', 'Female', '$30', 'Sept. 15'], ['Thomas, S.', '468-8788', 'Male', '$15', 'Sept. 15'], ['Thomas, S.', '468-5238', 'Male', '$15', 'Sept. 25']]} cls=${(r, c) => i === 1 && r >= 1 && c < 2 ? (c ? 'isv8-bad' : 'isv8-hi') : ''} />
        ${i === 1 && html`<p className="isv8-sum isv8-no">Same name, two phone numbers</p>`}`
      : html`<p className="isv8-tt">Table 5.4: Fitness Center Members</p><${Tb} head=${['Member No.', 'Name', 'Phone', 'Gender']} rows=${[['SN123', 'Brown, A.', '468-3342', 'Female'], ['SN656', 'Thomas, S.', '468-5238', 'Male']]} cls=${(r, c) => (i === 2 && c === 0) || (i === 4 && r === 1 && c < 2) ? 'isv8-hi' : ''} />
        <div className=${pop(i >= 3)}><p className="isv8-tt" style=${{ paddingTop: '10px' }}>Table 5.5: Dues Paid</p><${Tb} head=${['Member No.', 'Dues paid', 'Date paid']} rows=${[['SN123', '$30', 'September 15'], ['SN656', '$15', 'September 15'], ['SN656', '$15', 'September 25']]} cls=${(r, c) => (i === 3 && c === 0) || (i === 4 && r >= 1 && c < 2) ? 'isv8-hi' : ''} /></div>`}</div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 13: the lost update (the example of the notes) ── */
  function LostUpdate({ ar }) {
    const [m, setM] = useState(0);
    const R = m === 0 ? [
      [10, '', '', '', 'One record: the stock is 10. Two clerks need it at the same time.', 'فيه record واحد: المخزون 10. واتنين موظفين محتاجينه في نفس الوقت.'],
      [10, 'reads 10', 'reads 10', '', 'Both read 10.', 'الاتنين قروا 10.'],
      [7, 'sells 3, writes 7', 'still has 10', '', 'A sells 3 and writes 10 - 3 = 7.', 'الموظف A باع 3 وكتب <bdi dir="ltr" class="isv8-n">10 - 3 = 7</bdi>.'],
      [6, 'done', 'sells 4, writes 6', '', 'B sells 4 from the old value and writes 10 - 4 = 6. A’s update is overwritten.', 'الموظف B باع 4 من القيمة القديمة وكتب <bdi dir="ltr" class="isv8-n">10 - 4 = 6</bdi>. فتعديل A اتمسح.'],
      [6, 'sold 3', 'sold 4', 'x', 'The record says 6, but the true stock is 10 - 3 - 4 = 3. <b>One update was lost.</b>', 'الـ record بيقول 6، والصح <bdi dir="ltr" class="isv8-n">10 - 3 - 4 = 3</bdi>. <b>فيه تعديل ضاع.</b>']
    ] : [
      [10, '', '', '', 'The same case, with <b>concurrency control</b>, for example locking the record.', 'نفس الموقف بس فيه <b>concurrency control</b>، زي إننا نقفل الـ record.'],
      [10, 'reads 10', 'must wait', 'l', 'A reads 10, and the record is locked. B waits.', 'الموظف A قرا 10، والـ record اتقفل. والموظف B مستني.'],
      [7, 'sells 3, writes 7', 'must wait', 'l', 'A sells 3 and writes 7. Then the lock is opened.', 'الموظف A باع 3 وكتب 7. وبعدها القفل بيتفتح.'],
      [7, 'done', 'reads 7', 'l', 'Now B reads the new value, 7.', 'دلوقتي B بيقرا القيمة الجديدة، وهي 7.'],
      [3, 'sold 3', 'sells 4, writes 3', 'ok', 'B sells 4 and writes 7 - 4 = 3. <b>The record is correct.</b>', 'الموظف B باع 4 وكتب <bdi dir="ltr" class="isv8-n">7 - 4 = 3</bdi>. <b>الـ record صح.</b>']
    ];
    const [i, ctl] = useSteps(5, 3400), r = R[i];
    return html`<figure className="fig"><div className="fig-stage"><div className="isv8-w" dir="ltr">
      <${Tabs} list=${['No control', 'With control']} on=${m} set=${j => { setM(j); ctl.go(0); }} />
      <div className=${'isv8-stock' + (r[3] === 'x' ? ' isv8-x' : r[3] === 'ok' ? ' isv8-ok' : '')}><span>Stock in the record</span><b>${r[0]}</b><small>${r[3] === 'l' ? 'locked for ' + (i === 3 ? 'B' : 'A') : r[3] === 'x' ? 'wrong: it should be 3' : r[3] === 'ok' ? 'correct' : 'open to everyone'}</small></div>
      <div className="isv8-two" style=${{ marginTop: '9px' }}><div className="isv8-card isv8-ck"><b>Clerk A</b>${r[1] || 'needs the record'}</div><div className="isv8-card isv8-ck"><b>Clerk B</b>${r[2] || 'needs the record'}</div></div></div></div>
      <${Cap} en=${r[4]} ar=${r[5]} showAr=${ar} /><${Bar} steps=${R} i=${i} ctl=${ctl} /></figure>`;
  }
  document.getElementById('isv8-css').textContent = CSS + cssB + `
.isv8-cols{ display:flex; flex-wrap:wrap; gap:5px; margin-top:9px; justify-content:center; }
.isv8-cols button{ font:600 .8rem/1.2 var(--body); min-height:32px; padding:4px 9px; border-radius:16px; border:1.5px dashed var(--graphite); background:var(--paper); color:var(--graphite); text-decoration:line-through; cursor:pointer; }
.isv8-cols button[aria-pressed="true"]{ border:1.5px solid var(--fig-k); color:var(--ink); text-decoration:none; }
.isv8-rg{ display:grid; grid-template-columns:1fr auto; gap:2px 10px; align-items:center; margin:10px 0 0; } .isv8-rg input{ grid-column:1 / -1; width:100%; margin:0; min-height:28px; accent-color:var(--fig-s); }
.isv8-mh{ min-height:228px; }
.isv8-stock{ border:2px solid var(--fig-k); border-radius:10px; background:var(--paper); text-align:center; padding:8px; } .isv8-stock span, .isv8-stock small{ display:block; font-size:.82rem; } .isv8-stock b{ font-size:2rem; line-height:1.15; color:var(--fig-k); }
.isv8-stock.isv8-x{ border-color:var(--pen); } .isv8-stock.isv8-x b, .isv8-stock.isv8-x small{ color:var(--pen); } .isv8-stock.isv8-ok{ border-color:var(--ok); } .isv8-stock.isv8-ok b, .isv8-stock.isv8-ok small{ color:var(--ok); }
.isv8-ck{ text-align:center; min-height:58px; box-sizing:border-box; }
@media (prefers-reduced-motion: reduce){ .isv8-bx, .isv8-tb th, .isv8-tb td, .isv8-db, .isv8-dbms, .isv8-lad div{ transition:none; } }
`;

  window.FIGS = Object.assign(window.FIGS || {}, { 'is-hierarchy': Hierarchy, 'is-table-parts': Anatomy, 'is-db-approach': Approach, 'is-one-address': OneAddress, 'is-er-orders': Er, 'is-select-project': SelProj, 'is-link-tables': Link, 'is-anomaly': Anomaly, 'is-lost-update': LostUpdate });
})();

/* ── part L9 ── */
/* ── part L9 ── */
// Introduction to Information Systems visuals, Lecture 9 (data warehouses and business intelligence): own servers against DaaS, front-end and back-end, Figure 5.22 box by box, a small data-mining run,
// the seven applications of Table 5.8, predictive analysis, the four intelligence terms, Figure 5.23 with a replicated copy, an OLAP drill-down. Everything comes from the lecture's notes; our own examples say so.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar, pop } = window.FIGKIT;
  const CSS = `
.isv9-w{ max-width:460px; margin:0 auto; color:var(--ink); font-size:.87rem; line-height:1.35; }
.isv9-w p{ margin:0; }
.isv9-svg{ display:block; width:100%; height:auto; max-width:460px !important; margin:0 auto; }
.isv9-svg text{ fill:var(--ink); font-family:var(--body); }
.isv9-svg text.isv9-mu{ fill:var(--graphite); } .isv9-svg text.isv9-k{ fill:var(--fig-k); font-weight:700; } .isv9-svg text.isv9-r{ fill:var(--pen); font-weight:700; } .isv9-svg text.isv9-g{ fill:var(--ok); font-weight:700; }
.isv9-bx{ fill:var(--paper); stroke:var(--graphite); stroke-width:1.5; transition:fill .4s, stroke .4s; }
.isv9-bx.isv9-on{ fill:color-mix(in srgb, var(--fig-k) 22%, var(--paper)); stroke:var(--fig-k); stroke-width:2.6; }
.isv9-ln{ fill:none; stroke:var(--graphite); stroke-width:2; } .isv9-ln.isv9-on{ stroke:var(--fig-k); stroke-width:3.2; } .isv9-ln.isv9-no{ stroke:var(--pen); stroke-width:3; stroke-dasharray:5 5; }
.isv9-mv{ transition:transform .9s ease-in-out; }
.isv9-tabs{ display:grid; gap:6px; margin-bottom:8px; }
.isv9-tabs button, .isv9-wide{ font:700 .82rem/1.2 var(--body); min-height:36px; padding:5px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.isv9-tabs button[aria-pressed="true"], .isv9-wide[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.isv9-wide{ display:block; width:100%; margin-top:8px; }
.isv9-lab{ font-weight:700; margin:0 0 4px !important; }
.isv9-card{ border:1.5px solid var(--line); border-radius:9px; background:var(--paper); padding:7px 10px; margin-top:7px; }
.isv9-card.isv9-on{ border-color:var(--fig-k); } .isv9-card.isv9-bad{ border-color:var(--pen); }
.isv9-card b.isv9-t{ display:block; color:var(--fig-k); }
.isv9-rows{ display:grid; grid-template-columns:auto 1fr; gap:0; border:1.5px solid var(--line); border-radius:9px; overflow:hidden; background:var(--paper); margin-top:6px; }
.isv9-rows > *{ padding:5px 9px; border-top:1px solid var(--line); } .isv9-rows > :nth-child(-n+2){ border-top:0; }
.isv9-rows > b{ background:var(--paper-2); }
.isv9-rec{ display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:5px; }
.isv9-rec > div{ border:1.5px solid var(--line); border-radius:7px; background:var(--paper); padding:4px 8px; font-size:.82rem; transition:border-color .3s; }
.isv9-rec > div.isv9-on{ border-color:var(--fig-k); box-shadow:0 0 0 1px var(--fig-k); } .isv9-rec small{ display:block; font-size:.76rem; color:var(--graphite); }
.isv9-rec mark{ background:color-mix(in srgb, var(--fig-k) 26%, var(--paper)); color:var(--ink); border-radius:3px; }
.isv9-bars{ display:grid; gap:6px; margin-top:8px; }
.isv9-bar{ display:grid; grid-template-columns:104px minmax(0,1fr) 40px; gap:8px; align-items:center; width:100%; font:600 .84rem/1.2 var(--body); color:var(--ink); background:none; border:0; padding:3px 0; min-height:28px; text-align:left; }
button.isv9-bar{ cursor:pointer; border-radius:6px; min-height:34px; } button.isv9-bar:disabled{ cursor:default; opacity:1; }
.isv9-bar > span:nth-child(2){ height:18px; border-radius:4px; background:var(--paper-2); border:1px solid var(--line); overflow:hidden; } .isv9-bar i{ display:block; height:100%; background:var(--fig-k); transition:width .4s; }
.isv9-bar > span:last-child{ text-align:right; font-variant-numeric:tabular-nums; }
.isv9-rg{ display:grid; grid-template-columns:1fr auto; gap:2px 10px; align-items:center; margin:9px 0 0; }
.isv9-rg input{ grid-column:1 / -1; width:100%; margin:0; min-height:28px; accent-color:var(--fig-s); } .isv9-rg b{ white-space:nowrap; }
.isv9-chips{ display:flex; flex-wrap:wrap; gap:6px; min-height:32px; align-items:center; margin-top:4px; } .isv9-chips button{ font:700 .8rem/1 var(--body); min-height:32px; padding:4px 10px; border-radius:99px; border:1.5px solid var(--fig-k); background:color-mix(in srgb, var(--fig-k) 16%, var(--paper)); color:var(--ink); cursor:pointer; }
@media (prefers-reduced-motion: reduce){ .isv9-mv, .isv9-bx, .isv9-bar i{ transition:none; } }
`;
  if (!document.getElementById('isv9-css')) { const s = document.createElement('style'); s.id = 'isv9-css'; s.textContent = CSS; document.head.appendChild(s); }
  const on = b => b ? ' isv9-on' : '';
  const Head = (x, y, r, k) => html`<path d="M-5 -8 L0 0 L5 -8" transform=${`translate(${x} ${y}) rotate(${r})`} className=${'isv9-ln' + on(k)} strokeLinejoin="round" />`;
  const Tabs = ({ n, items, v, set, label }) => html`<div className="isv9-tabs" role="group" aria-label=${label} style=${{ gridTemplateColumns: `repeat(${n}, minmax(0,1fr))` }}>${items.map((x, j) => html`<button key=${j} aria-pressed=${String(v === j)} onClick=${() => set(j)}>${x}</button>`)}</div>`;
  // a database cylinder: x, y = top left corner
  const Cyl = ({ x, y, w, h, k, e = 7 }) => html`<g><path d=${`M${x} ${y + e}V${y + h - e}A${w / 2} ${e} 0 0 0 ${x + w} ${y + h - e}V${y + e}`} className=${'isv9-bx' + on(k)} /><ellipse cx=${x + w / 2} cy=${y + e} rx=${w / 2} ry=${e} className=${'isv9-bx' + on(k)} /></g>`;
  const Man = ({ x, y, k = 'var(--fig-k)' }) => html`<g transform=${`translate(${x} ${y})`}><circle cx="0" cy="-10" r="6.5" fill=${k} /><path d="M-11 11C-11 -5 11 -5 11 11Z" fill=${k} /></g>`;

  /* ── section 1: our own servers against DaaS; cut the connection ── */
  function Daas({ ar }) {
    const [d, setD] = useState(1), [cut, setCut] = useState(false);
    const R = d ? [['Stored on', "the provider's servers"], ['Administration', 'by the service provider'], ['We reach it', 'over a network (the Internet)']] : [['Stored on', 'our own servers'], ['Administration', 'by our own staff'], ['We reach it', 'inside our own company']];
    const ok = !(d && cut);
    return html`<figure className="fig"><div className="fig-stage"><div className="isv9-w" dir="ltr">
      <${Tabs} n=${2} label="Where is the database" items=${['Our own servers ‡', 'DaaS']} v=${d} set=${setD} />
      <svg className="isv9-svg" viewBox="0 0 320 152" role="img" aria-label="Our company on the left, the service provider on the right, a network between them; the database and its administrator are on one side">
        <rect x="4" y="26" width="132" height="122" rx="8" className="isv9-bx" /><rect x="206" y="26" width="110" height="122" rx="8" className="isv9-bx" />
        <text x="70" y="18" textAnchor="middle" fontSize="15" fontWeight="700">Our company</text><text x="261" y="18" textAnchor="middle" fontSize="15" fontWeight="700">Provider</text>
        <path d="M138 68H204" className=${'isv9-ln' + (cut ? ' isv9-no' : on(d))} /><text x="171" y="58" textAnchor="middle" fontSize="15" className=${cut ? 'isv9-r' : 'isv9-mu'}>${cut ? 'cut' : 'network'}</text>
        <${Man} x=${36} y=${64} /><text x="36" y="94" textAnchor="middle" fontSize="15">user</text>
        <g className="isv9-mv" style=${{ transform: `translateX(${d ? 166 : 0}px)` }}><${Cyl} x=${72} y=${46} w=${46} h=${40} k=${true} /><${Man} x=${95} y=${112} k="var(--ink)" /><text x="95" y="140" textAnchor="middle" fontSize="15">admin</text></g>
      </svg>
      <div className="isv9-rows">${R.map(([a, b], j) => [html`<b key=${'a' + j}>${a}</b>`, html`<span key=${'b' + j}>${b}</span>`])}</div>
      <div className=${'isv9-card ' + (ok ? 'isv9-on' : 'isv9-bad')}><b>${ok ? 'The user reaches the data.' : 'No connection means no access ‡'}</b></div>
      <button className="isv9-wide" aria-pressed=${String(cut)} onClick=${() => setCut(!cut)}>${cut ? 'Connect again' : 'Cut the connection'}</button></div></div>
      <${Cap} en=${d ? '<b>DaaS:</b> the database is stored on the service provider\'s servers and accessed by the client over a network. The provider also does the <b>administration</b>.' : 'With our own servers, <b>we</b> buy, install, maintain and administer everything ‡. The connection to the provider does not matter here.'}
        ar=${d ? 'في الـ <b>DaaS</b> الـ database متخزنة على سيرفرات الـ provider، والعميل بيدخل عليها من خلال network، و<b>الإدارة</b> كمان على الـ provider.' : 'لو السيرفرات عندنا، يبقى <b>إحنا</b> اللي بنشتري ونسطّب ونصلّح وندير ‡. وساعتها الاتصال بالـ provider مش فارق.'} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => { setD(1); setCut(false); }}>↻ Reset</button></div></figure>`;
  }

  /* ── section 4: front-end talks to people, back-end talks to programs ── */
  function FrontBack({ ar }) {
    const steps = [
      { en: '<b>Front-end:</b> a clerk types an order in a form on the screen ‡. The DBMS interacts <b>directly with people</b>.', ar: 'شغل <b>front-end</b>: الموظف بيكتب أوردر في form على الشاشة ‡. يعني الـ DBMS بيتعامل <b>مع الناس مباشرة</b>.' },
      { en: '<b>Back-end:</b> the customer opens the shop\'s website ‡. He never sees the database.', ar: 'شغل <b>back-end</b>: العميل فتح موقع المحل ‡، ومش شايف الـ database أصلًا.' },
      { en: 'The website asks the database for the price ‡. The DBMS interacts with <b>another program</b>.', ar: 'الموقع بيسأل الـ database على السعر ‡. يعني الـ DBMS بيتعامل <b>مع برنامج تاني</b>.' },
      { en: 'The price goes back to the website, and the website shows it. Ask yourself: <b>who does the DBMS talk to?</b>', ar: 'السعر رجع للموقع، والموقع عرضه. اسأل نفسك دايمًا: <b>الـ DBMS بيكلم مين؟</b>' }
    ];
    const [i, ctl] = useSteps(4, 3600), b = i >= 1;
    return html`<figure className="fig"><div className="fig-stage"><svg className="isv9-svg" viewBox="0 0 320 236" role="img" aria-label="Top: a clerk uses the DBMS directly, front-end. Bottom: a customer uses a website, and the website asks the DBMS, back-end">
      <text x="4" y="18" fontSize="15" className=${i === 0 ? 'isv9-k' : 'isv9-mu'}>Front-end: with people</text>
      <${Man} x=${28} y=${58} /><text x="28" y="88" textAnchor="middle" fontSize="15">clerk</text>
      <path d="M50 58H222" className=${'isv9-ln' + on(i === 0)} />${Head(222, 58, -90, i === 0)}<text x="136" y="48" textAnchor="middle" fontSize="15">order form</text>
      <${Cyl} x=${228} y=${32} w=${84} h=${54} k=${i === 0} /><text x="270" y="68" textAnchor="middle" fontSize="15" fontWeight="700">DBMS</text>
      <path d="M4 106H316" stroke="var(--line)" strokeWidth="1.5" strokeDasharray="4 5" />
      <g className=${pop(b)}><text x="4" y="132" fontSize="15" className="isv9-k">Back-end: with programs</text>
        <${Man} x=${28} y=${176} /><text x="28" y="208" textAnchor="middle" fontSize="15">buyer</text>
        <path d="M46 176H78" className=${'isv9-ln' + on(i === 1)} />${Head(78, 176, -90, i === 1)}
        <rect x="84" y="150" width="78" height="54" rx="7" className=${'isv9-bx' + on(i >= 1)} /><path d="M84 163H162" className="isv9-ln" strokeWidth="1.5" /><text x="123" y="182" textAnchor="middle" fontSize="15" fontWeight="700">website</text><text x="123" y="199" textAnchor="middle" fontSize="15" className="isv9-g">${i === 3 ? '250 EGP' : ''}</text>
        <${Cyl} x=${228} y=${150} w=${84} h=${54} k=${i >= 2} /><text x="270" y="186" textAnchor="middle" fontSize="15" fontWeight="700">DBMS</text></g>
      <g className=${pop(i >= 2)}><path d="M164 168H222" className=${'isv9-ln' + on(i === 2)} />${Head(222, 168, -90, i === 2)}<text x="194" y="160" textAnchor="middle" fontSize="15">price?</text></g>
      <g className=${pop(i >= 3)}><path d="M226 190H170" className="isv9-ln isv9-on" />${Head(168, 190, 90, 1)}<text x="197" y="209" textAnchor="middle" fontSize="15">250</text></g>
    </svg></div><${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 6: Figure 5.22 box by box ── */
  function Warehouse({ ar }) {
    const steps = [
      { en: 'Start with the three <b>sources</b> on the left: <b>relational databases, flat files, spreadsheets</b>.', ar: 'ابدأ بالتلات <b>مصادر</b> على الشمال: الـ relational databases، والـ flat files، والـ spreadsheets.' },
      { en: '<b>1. Data extraction process:</b> take the data out of the sources.', ar: 'الخطوة الأولى <b>data extraction</b>: نسحب الداتا من المصادر.' },
      { en: '<b>2. Data cleanup process:</b> correct or delete bad data. It comes <b>before</b> storing.', ar: 'الخطوة التانية <b>data cleanup</b>: نصلّح أو نمسح الداتا البايظة. وده <b>قبل</b> التخزين.' },
      { en: '<b>3.</b> Store it in the <b>data warehouse</b>: business information from many sources in the enterprise.', ar: 'الخطوة التالتة: نخزنها في الـ <b>data warehouse</b>، يعني معلومات الشغل من مصادر كتير في الشركة كلها.' },
      { en: '<b>4. Query and analysis tools</b> work on the warehouse.', ar: 'الخطوة الرابعة: الـ <b>query and analysis tools</b> تشتغل على الـ warehouse.' },
      { en: '<b>5. End-user access:</b> the user sees the result on a computer. He never goes to the sources himself.', ar: 'الخطوة الخامسة <b>end-user access</b>: المستخدم يشوف النتيجة على جهازه، ومش بيروح للمصادر بنفسه.' },
      { en: 'Extra, not in the figure: a <b>data mart</b> is a <b>subset</b> of the warehouse, for example only the sales part ‡.', ar: 'زيادة مش في الرسمة: الـ <b>data mart</b> هو <b>جزء</b> من الـ warehouse، مثلًا جزء المبيعات بس ‡.' }
    ];
    const [i, ctl] = useSteps(steps.length, 3000);
    const bx = (y, l, s) => html`<g className=${pop(i >= s)}><rect x="172" y=${y} width="154" height="46" rx="6" className=${'isv9-bx' + on(i === s)} />${l.map((t, j) => html`<text key=${j} x="249" y=${y + 20 + j * 18} textAnchor="middle" fontSize="15" fontWeight="600">${t}</text>`)}</g>`;
    const dn = (a, b, s) => html`<g className=${pop(i >= s)}><path d=${`M249 ${a}V${b - 1}`} className=${'isv9-ln' + on(i === s)} />${Head(249, b, 0, i === s)}</g>`;
    return html`<figure className="fig"><div className="fig-stage"><svg className="isv9-svg" viewBox="0 0 330 330" role="img" aria-label="Relational databases, flat files and spreadsheets go to the data extraction process, then the data cleanup process, then the data warehouse, then query and analysis tools, then end-user access">
      ${[['Relational', 'databases'], ['Flat files'], ['Spreadsheets']].map((l, j) => html`<g key=${j}>${[0, 1, 2].slice(j === 2 ? 1 : 0).map(q => html`<${Cyl} key=${q} x=${6 + q * 34} y=${[6, 88, 156][j]} w=${28} h=${28} e=${5} k=${i === 0} />`)}${l.map((t, q) => html`<text key=${q} x="54" y=${[51, 133, 201][j] + q * 17} textAnchor="middle" fontSize="15" className=${i === 0 ? 'isv9-k' : ''}>${t}</text>`)}</g>`)}
      <g className=${pop(i >= 1)}><path d="M108 8H115V210H108" className="isv9-ln" /><path d="M116 40H140V22L166 48L140 74V56H116Z" transform="translate(0 -16)" fill="color-mix(in srgb, var(--fig-k) 30%, var(--paper))" stroke="var(--fig-k)" strokeWidth="1.6" strokeLinejoin="round" /></g>
      ${bx(8, ['Data extraction', 'process'], 1)}${dn(54, 76, 2)}${bx(78, ['Data cleanup', 'process'], 2)}${dn(124, 146, 3)}
      <g className=${pop(i >= 3)}><${Cyl} x=${184} y=${148} w=${130} h=${84} e=${11} k=${i === 3} /><text x="249" y="186" textAnchor="middle" fontSize="15.5" fontWeight="800">Data warehouse</text></g>
      <g className=${pop(i >= 6)}><rect x="197" y="192" width="104" height="26" rx="6" fill="var(--fig-s)" /><text x="249" y="210" textAnchor="middle" fontSize="15" fontWeight="700" style=${{ fill: '#fff' }}>Data mart</text></g>
      ${dn(233, 252, 4)}${bx(254, ['Query and', 'analysis tools'], 4)}
      <g className=${pop(i >= 5)}><g transform="translate(0 -16)"><path d="M170 293H124" className=${'isv9-ln' + on(i === 5)} />${Head(122, 293, 90, i === 5)}<rect x="26" y="262" width="82" height="52" rx="6" className=${'isv9-bx' + on(i === 5)} /><path d="M36 302V290M50 302V280M64 302V286M78 302V274M92 302V268" stroke="var(--fig-k)" strokeWidth="7" /><path d="M67 314V322M48 323H86" className="isv9-ln" /><text x="67" y="342" textAnchor="middle" fontSize="15" className="isv9-k">End-user access</text></g></g>
    </svg></div><${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 7: the tool finds the pair nobody asked about (our own receipts, real counting) ── */
  const REC = [['tea', 'biscuits', 'milk'], ['tea', 'biscuits'], ['bread', 'milk'], ['tea', 'biscuits', 'soap'], ['bread', 'milk', 'soap'], ['tea', 'biscuits', 'bread'], ['milk', 'soap'], ['tea', 'milk']];
  const PAIRS = (() => { const m = {}; REC.forEach(r => r.forEach((a, x) => r.slice(x + 1).forEach(b => { const k = [a, b].sort().join(' + '); m[k] = (m[k] || 0) + 1; }))); return Object.entries(m).sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1)); })();
  function Mining({ ar }) {
    const [run, setRun] = useState(false), [min, setMin] = useState(3), L = PAIRS.filter(p => p[1] >= min), top = PAIRS[0][0].split(' + ');
    const hit = r => run && top.every(t => r.includes(t));
    return html`<figure className="fig"><div className="fig-stage"><div className="isv9-w" dir="ltr">
      <p className="isv9-lab">8 receipts from the warehouse</p>
      <div className="isv9-rec">${REC.map((r, j) => html`<div key=${j} className=${hit(r) ? 'isv9-on' : ''}>${run ? null : html`<small>Receipt ${j + 1}</small>`}${r.map((x, q) => html`<${React.Fragment} key=${q}>${q ? ', ' : ''}${hit(r) && top.includes(x) ? html`<mark>${x}</mark>` : x}</${React.Fragment}>`)}</div>`)}</div>
      <button className="isv9-wide" aria-pressed=${String(run)} onClick=${() => setRun(!run)}>${run ? 'Hide the result' : 'Run the data-mining tool'}</button>
      ${run && html`<div><label className="isv9-rg"><span>Show pairs found in at least</span><b>${min} ${min === 1 ? 'receipt' : 'receipts'}</b><input type="range" min="1" max="4" step="1" value=${min} onInput=${e => setMin(+e.target.value)} onChange=${() => {}} aria-label="Smallest number of receipts" /></label>
        <div className="isv9-bars">${L.map(([k, n]) => html`<div key=${k} className="isv9-bar" style=${{ gridTemplateColumns: '118px minmax(0,1fr) 34px' }}><span>${k}</span><span><i style=${{ width: n / 8 * 100 + '%' }}></i></span><span>${n}/8</span></div>`)}</div></div>`}</div></div>
      <${Cap} en=${run ? 'Nobody asked about tea or biscuits. The tool counted <b>every pair by itself</b> and found the pattern: that is the word <b>automated</b>.' : 'Our own example. Look at the receipts: do you see a pattern? Now let the tool look.'} ar=${run ? 'محدش سأل على الشاي ولا البسكويت. الأداة عدّت <b>كل الأزواج لوحدها</b> ولقت النمط، وده معنى كلمة <b>automated</b>.' : 'مثال من عندنا. بص على الفواتير: شايف نمط؟ دلوقتي سيب الأداة تدوّر.'} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => { setRun(false); setMin(3); }}>↻ Reset</button></div></figure>`;
  }

  /* ── section 8: the seven applications of Table 5.8, one small picture each ── */
  function Apps({ ar }) {
    const A = [
      ['Branding and positioning', 'Key word: map', 'The strategist sees the positions of <b>competitors</b> in a market. Data on dozens of key features becomes a <b>perceptual map of only two or three dimensions</b>.', 'الخبير يشوف مكان كل <b>منافس</b> في السوق: داتا عن عشرات الصفات بتتلخص في <b>perceptual map من بُعدين أو تلاتة بس</b>.'],
      ['Customer churn', 'Key word: switch', 'Predict <b>current customers</b> who are likely to <b>switch to a competitor</b>.', 'نتوقع مين من <b>عملائنا الحاليين</b> غالبًا <b>هيروح للمنافس</b>.'],
      ['Direct marketing', 'Key word: respond', 'Identify prospects most likely to <b>respond to a direct marketing campaign</b>, such as a direct mailing.', 'نحدد الناس اللي غالبًا <b>هترد على حملة</b> تسويق مباشر، زي رسايل بتتبعت لهم.'],
      ['Fraud detection', 'Key word: illegal', 'Highlight transactions most likely to be <b>deceptive or illegal</b>.', 'نعلّم على العمليات اللي غالبًا فيها <b>خداع أو مخالفة للقانون</b>.'],
      ['Market basket analysis', 'Key word: same time', 'Identify products and services most commonly <b>purchased at the same time</b>, such as nail polish and lipstick.', 'نعرف المنتجات اللي غالبًا <b>بتتشري في نفس الوقت</b>، زي المانيكير والروج.'],
      ['Market segmentation', 'Key word: group', '<b>Group customers</b> based on who they are or on what they prefer.', 'نقسّم العملا <b>مجموعات</b> حسب هما مين أو بيحبوا إيه.'],
      ['Trend analysis', 'Key word: over time', 'Analyze how key variables (sales, spending, promotions) <b>vary over time</b>.', 'نحلل المتغيرات المهمة زي المبيعات والصرف والعروض <b>بتتغير إزاي مع الوقت</b>.']];
    const steps = A.map(a => ({ en: a[2], ar: a[3] })), [i, ctl] = useSteps(7, 3800);
    const man = (x, y, c, j) => html`<${Man} key=${j} x=${x} y=${y} k=${c} />`, K = 'var(--fig-k)', G = 'color-mix(in srgb, var(--graphite) 55%, var(--paper))';
    const S = [
      () => html`<g><path d="M160 6V130M20 68H300" className="isv9-ln" /><text x="24" y="60" fontSize="15" className="isv9-mu">cheap</text><text x="298" y="60" textAnchor="end" fontSize="15" className="isv9-mu">expensive</text><text x="166" y="18" fontSize="15" className="isv9-mu">high quality</text><text x="166" y="130" fontSize="15" className="isv9-mu">low quality</text>${[[90, 98, 'A'], [230, 36, 'B'], [226, 96, 'C']].map(([x, y, l]) => html`<g key=${l}><circle cx=${x} cy=${y} r="13" fill="var(--fig-s)" /><text x=${x} y=${y + 5} textAnchor="middle" fontSize="15" fontWeight="700" style=${{ fill: '#fff' }}>${l}</text></g>`)}</g>`,
      () => html`<g><rect x="6" y="24" width="180" height="104" rx="9" className="isv9-bx" /><rect x="246" y="24" width="68" height="104" rx="9" className="isv9-bx" /><text x="96" y="17" textAnchor="middle" fontSize="15">our customers</text><text x="280" y="17" textAnchor="middle" fontSize="15">rival</text>${[[36, 60], [76, 60], [36, 104], [76, 104], [116, 104]].map(([x, y], j) => man(x, y, G, j))}${man(150, 60, 'var(--pen)', 9)}<path d="M168 60H238" className="isv9-ln isv9-no" />${Head(242, 60, -90, 0)}<text x="215" y="50" textAnchor="middle" fontSize="15" className="isv9-r">likely</text></g>`,
      () => html`<g><rect x="6" y="46" width="62" height="42" rx="5" className="isv9-bx isv9-on" /><path d="M6 50L37 72L68 50" className="isv9-ln isv9-on" /><text x="37" y="108" textAnchor="middle" fontSize="15">mailing</text>${[0, 1, 2, 3].map(j => html`<g key=${j}><path d=${`M74 67L150 ${20 + j * 32}`} className=${'isv9-ln' + on(j === 1 || j === 2)} />${man(172, 20 + j * 32, j === 1 || j === 2 ? K : G, 'm')}</g>`)}<text x="194" y="57" fontSize="15" className="isv9-k">likely to</text><text x="194" y="89" fontSize="15" className="isv9-k">respond</text><text x="194" y="25" fontSize="15" className="isv9-mu">not likely</text><text x="194" y="121" fontSize="15" className="isv9-mu">not likely</text></g>`,
      () => html`<g>${[['10:00  Cairo  300 EGP', 0], ['10:04  Paris  9,000 EGP', 1], ['12:30  Cairo  150 EGP', 0]].map(([s, x], j) => html`<g key=${j}><rect x="14" y=${6 + j * 43} width="292" height="36" rx="6" className="isv9-bx" style=${x ? { stroke: 'var(--pen)', strokeWidth: 3 } : null} /><text x="26" y=${29 + j * 43} fontSize="15" fontWeight="600">${s}</text>${x ? html`<text x="294" y=${29 + j * 43} textAnchor="end" fontSize="15" className="isv9-r">check!</text>` : null}</g>`)}</g>`,
      () => html`<g><path d="M70 40H250L228 108H92Z" className="isv9-bx isv9-on" /><path d="M96 40C110 2 210 2 224 40" className="isv9-ln isv9-on" /><rect x="86" y="54" width="148" height="20" rx="4" fill="var(--paper)" /><text x="160" y="69" textAnchor="middle" fontSize="15" fontWeight="700">nail polish</text><rect x="100" y="80" width="120" height="20" rx="4" fill="var(--paper)" /><text x="160" y="95" textAnchor="middle" fontSize="15" fontWeight="700">lipstick</text><text x="160" y="129" textAnchor="middle" fontSize="15" className="isv9-mu">bought at the same time</text></g>`,
      () => html`<g>${['students', 'families', 'sports fans'].map((l, j) => html`<g key=${j}><rect x=${6 + j * 105} y="10" width="98" height="92" rx="12" className="isv9-bx" style=${{ stroke: [K, 'var(--ok)', 'var(--warn)'][j], strokeWidth: 2.4 }} />${[[30, 42], [68, 42], [49, 84]].map(([x, y], q) => man(6 + j * 105 + x, y, [K, 'var(--ok)', 'var(--warn)'][j], q))}<text x=${55 + j * 105} y="122" textAnchor="middle" fontSize="15">${l}</text></g>`)}</g>`,
      () => html`<g><path d="M34 8V108H308" className="isv9-ln" /><polyline points="40,92 84,84 128,88 172,60 216,52 260,32 302,20" className="isv9-ln isv9-on" />${[[40, 92], [84, 84], [128, 88], [172, 60], [216, 52], [260, 32], [302, 20]].map(([x, y], j) => html`<circle key=${j} cx=${x} cy=${y} r="4.5" fill=${K} />`)}<text x="44" y="24" fontSize="15" className="isv9-mu">sales</text><text x="308" y="127" textAnchor="end" fontSize="15" className="isv9-mu">time →</text></g>`
    ];
    return html`<figure className="fig"><div className="fig-stage"><div className="isv9-w" dir="ltr"><p className="isv9-lab" style=${{ textAlign: 'center' }}>${i + 1} of 7: ${A[i][0]}</p>
      <svg className="isv9-svg" viewBox="0 0 320 136" role="img" aria-label=${A[i][0]}>${S[i]()}</svg>
      <p className="isv9-lab" style=${{ textAlign: 'center', color: 'var(--fig-k)' }}>${A[i][1]}</p></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 9: historical data + an assumption = a prediction (our own numbers) ── */
  const HIST = [100, 110, 120, 130];
  function Predict({ ar }) {
    const [a, setA] = useState(20), base = HIST[3] + 10, p = Math.round(base * (100 + a) / 100), V = HIST.concat(p), h = v => v * .66, sg = a > 0 ? '+' + a : a < 0 ? '−' + -a : '0';
    return html`<figure className="fig"><div className="fig-stage"><div className="isv9-w" dir="ltr">
      <svg className="isv9-svg" viewBox="0 0 320 164" role="img" aria-label=${'Sales of four years, 100, 110, 120 and 130, and a predicted fifth year of ' + p}>
        <path d="M6 138H314" className="isv9-ln" />
        ${V.map((v, j) => html`<g key=${j}><rect x=${14 + j * 61} y=${138 - h(v)} width="46" height=${h(v)} rx="4" fill=${j < 4 ? 'color-mix(in srgb, var(--graphite) 45%, var(--paper))' : 'color-mix(in srgb, var(--fig-k) 30%, var(--paper))'} stroke=${j < 4 ? 'var(--graphite)' : 'var(--fig-k)'} strokeWidth=${j < 4 ? 1.2 : 2.6} strokeDasharray=${j < 4 ? '' : '6 4'} />
          <text x=${37 + j * 61} y=${131 - h(v)} textAnchor="middle" fontSize="15" fontWeight="700" className=${j < 4 ? '' : 'isv9-k'}>${v}</text><text x=${37 + j * 61} y="157" textAnchor="middle" fontSize="15" className=${j < 4 ? 'isv9-mu' : 'isv9-k'}>${j < 4 ? 'Year ' + (j + 1) : 'Year 5?'}</text></g>`)}</svg>
      <div className="isv9-rows"><b>Historical data</b><span>130 + 10 = ${base}</span><b>Assumption</b><span>demand changes by ${sg}%</span><b>Prediction</b><span><b>${base} × ${((100 + a) / 100).toFixed(2)} = ${p}</b></span></div>
      <label className="isv9-rg"><span>Our assumption about next year</span><b>${sg}%</b><input type="range" min="-30" max="30" step="5" value=${a} onInput=${e => setA(+e.target.value)} onChange=${() => {}} aria-label="Assumed change in demand, percent" /></label></div></div>
      <${Cap} en=${'Our own numbers. The history (+10 a year) stays the same; <b>move the assumption</b> and the predicted outcome changes. Predictive analysis needs <b>both</b>.'} ar="أرقام من عندنا. الداتا القديمة ثابتة (بتزيد 10 كل سنة)، <b>حرّك الافتراض</b> والتوقع هيتغير. الـ predictive analysis محتاج <b>الاتنين</b> مع بعض." showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => setA(20)}>↻ Reset</button></div></figure>`;
  }

  /* ── section 10: which way does the information move? ── */
  function Intel({ ar }) {
    const steps = [
      { en: '<b>Business intelligence:</b> we gather <b>enough of the right information</b>, from everywhere, in a <b>timely manner and usable form</b>, and we analyze it.', ar: 'الـ <b>business intelligence</b>: بنجمع <b>قدر كافي من المعلومات الصح</b> من كل حتة، <b>في وقتها وبشكل ينفع نستخدمه</b>، وبنحللها.' },
      { en: '<b>Competitive intelligence:</b> still coming in, but <b>limited to information about competitors</b>.', ar: 'الـ <b>competitive intelligence</b>: لسه داخلة علينا، بس <b>عن المنافسين وبس</b>.' },
      { en: '<b>Counterintelligence:</b> the arrow turns. Others want <b>our</b> information, and we take steps to <b>protect</b> it from "hostile" intelligence gatherers.', ar: 'الـ <b>counterintelligence</b>: السهم اتقلب. غيرنا عايز معلوماتنا <b>إحنا</b>، وبناخد خطوات <b>نحميها</b> منهم.' },
      { en: '<b>Data loss prevention:</b> systems that <b>lock down data within the organization</b>. A powerful tool for counterintelligence.', ar: 'الـ <b>data loss prevention</b>: أنظمة <b>بتقفل على الداتا جوه الشركة</b>. وهي أداة قوية للـ counterintelligence.' }
    ];
    const [i, ctl] = useSteps(4, 4000), N = ['Business intelligence', 'Competitive intelligence', 'Counterintelligence', 'Data loss prevention (DLP)'];
    return html`<figure className="fig"><div className="fig-stage"><svg className="isv9-svg" viewBox="0 0 320 208" role="img" aria-label=${N[i]}>
      <text x="160" y="17" textAnchor="middle" fontSize="16" className="isv9-k">${N[i]}</text>
      <rect x="112" y="84" width="100" height="78" rx="9" className=${'isv9-bx isv9-on'} /><text x="162" y="180" textAnchor="middle" fontSize="15" fontWeight="700">Our company</text>
      <${Cyl} x=${142} y=${98} w=${40} h=${50} k=${i === 3} e=${6} />
      <rect x="4" y="96" width="74" height="54" rx="8" className="isv9-bx" style=${i >= 1 ? { stroke: 'var(--pen)', strokeWidth: 2.4 } : null} /><text x="41" y="128" textAnchor="middle" fontSize="15" fontWeight="600">${i >= 2 ? '"hostile"' : 'rivals'}</text>
      <g className=${pop(i === 0)}><rect x="106" y="32" width="112" height="28" rx="8" className="isv9-bx" /><text x="162" y="51" textAnchor="middle" fontSize="15" fontWeight="600">sales data</text><rect x="244" y="96" width="74" height="54" rx="8" className="isv9-bx" /><text x="281" y="118" textAnchor="middle" fontSize="15" fontWeight="600">market</text><text x="281" y="137" textAnchor="middle" fontSize="15" fontWeight="600">news</text><path d="M162 60V80M244 123H216" className="isv9-ln isv9-on" />${Head(162, 81, 0, 1)}${Head(215, 123, 90, 1)}</g>
      <g className=${pop(i <= 1)}><path d="M80 123H108" className="isv9-ln isv9-on" />${Head(109, 123, -90, 1)}</g>
      <g className=${pop(i === 2)}><path d="M80 123H94" className="isv9-ln isv9-no" /><path d="M101 82C109 88 109 88 117 86V126C117 144 109 154 101 160C93 154 85 144 85 126V86C93 88 93 88 101 82Z" fill="var(--ok)" stroke="var(--paper)" strokeWidth="2" /><path d="M93 122L99 129L110 113" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" /></g>
      <g className=${pop(i === 3)}><rect x="149" y="119" width="26" height="20" rx="4" fill="var(--ink)" /><path d="M154 119V112A8 8 0 0 1 170 112V119" fill="none" stroke="var(--ink)" strokeWidth="3" /><path d="M186 123H236" className="isv9-ln isv9-no" /><path d="M230 114L248 132M248 114L230 132" stroke="var(--pen)" strokeWidth="4" strokeLinecap="round" /><text x="316" y="106" textAnchor="end" fontSize="15" className="isv9-r">cannot leave</text></g>
      <text x="160" y="202" textAnchor="middle" fontSize="15" className="isv9-mu">${['collect and analyze', 'collect about others', 'protect ourselves', 'protect ourselves'][i]}</text>
    </svg></div><${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 11: Figure 5.23; choose the user's place and the data's place ── */
  function Distributed({ ar }) {
    const [u, setU] = useState(0), [d, setD] = useState(3), [cp, setCp] = useState(false);
    const N = ['1 HQ', '2 R&D', '3 Warehouse', '4 Store'], F = ['headquarters', 'the research and development center', 'the warehouse', 'the retail store'];
    const P = [[160, 108], [48, 108], [160, 28], [272, 108]], near = cp || u === d, act = j => !near && (u === j || d === j);
    const L = [null, 'M93 108H115', 'M160 58V78', 'M205 108H227'], H = [null, [[93, 108, 90], [115, 108, -90]], [[160, 58, 180], [160, 78, 0]], [[205, 108, 90], [227, 108, -90]]];
    return html`<figure className="fig"><div className="fig-stage"><div className="isv9-w" dir="ltr">
      <svg className="isv9-svg" viewBox="0 0 320 162" role="img" aria-label="Headquarters in the middle, linked by two-way arrows to research and development, the warehouse and the retail store">
        ${[1, 2, 3].map(j => html`<g key=${j}><path d=${L[j]} className=${'isv9-ln' + on(act(j))} />${H[j].map((q, z) => html`<g key=${z}>${Head(q[0], q[1], q[2], act(j))}</g>`)}</g>`)}
        ${P.map(([x, y], j) => html`<g key=${j}><rect x=${x - (j === 2 ? 60 : 43)} y=${y - 28} width=${j === 2 ? 120 : 86} height="56" rx="8" className=${'isv9-bx' + on(j === u || (j === d && !cp))} /><text x=${x} y=${y - 11} textAnchor="middle" fontSize="15" fontWeight="700">${N[j]}</text>
          ${j === u && html`<${Man} x=${x - 20} y=${y + 14} />`}${(j === d || cp) && html`<${Cyl} x=${x + 8} y=${y + 3} w=${22} h=${20} e=${4} k=${j === d} />`}</g>`)}
        <${Man} x=${16} y=${26} /><text x="32" y="28" fontSize="15" className="isv9-mu">user</text><${Cyl} x=${238} y=${12} w=${22} h=${20} e=${4} k=${true} /><text x="266" y="28" fontSize="15" className="isv9-mu">data</text>
        <text x="160" y="156" textAnchor="middle" fontSize="15" className="isv9-k">${near ? 'read right here' : 'reached through the link'}</text></svg>
      <p className="isv9-lab" style=${{ marginTop: '6px' }}>The user is at</p><${Tabs} n=${4} label="Place of the user" items=${['HQ', 'R&D', 'Wareh.', 'Store']} v=${u} set=${setU} />
      <p className="isv9-lab">The data is stored at</p><${Tabs} n=${4} label="Place of the data" items=${['HQ', 'R&D', 'Wareh.', 'Store']} v=${d} set=${setD} />
      <button className="isv9-wide" style=${{ marginTop: 0 }} aria-pressed=${String(cp)} onClick=${() => setCp(!cp)}>${cp ? 'Remove the copies' : 'Replicate it: a copy in every place ‡'}</button></div></div>
      <${Cap} en=${cp ? '<b>Replicated:</b> a duplicate set of frequently used data. The near copy is faster, but all copies must be kept up to date ‡.' : 'The user at ' + F[u] + ' can access data stored at ' + F[d] + ': <b>no matter where the data is actually stored</b>.'}
        ar=${cp ? 'دي <b>replicated</b>: نسخة مكررة من الداتا اللي بتتستخدم كتير. النسخة القريبة أسرع، بس لازم كل النسخ تفضل متحدثة ‡.' : 'المستخدم يقدر يوصل للداتا <b>مهما كان مكان تخزينها الفعلي</b>. غيّر مكانه ومكان الداتا وجرّب.'} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => { setU(0); setD(3); setCp(false); }}>↻ Reset</button></div></figure>`;
  }

  /* ── section 12: OLAP, the manager tests his own theory (our own numbers) ── */
  const DIM = [['City', ['Cairo', 'Giza', 'Alexandria']], ['Month', ['January', 'February', 'March']], ['Product', ['Phones', 'Laptops', 'Tablets']]];
  const BASE = [[60, 40, 20], [50, 30, 20], [50, 20, 10]];
  const cell = (c, m, p) => c === 2 && m === 2 && p === 0 ? 10 : BASE[c][p];
  function Olap({ ar }) {
    const [by, setBy] = useState(0), [f, setF] = useState([null, null, null]);
    const sum = j => { let s = 0; for (let c = 0; c < 3; c++) for (let m = 0; m < 3; m++) for (let p = 0; p < 3; p++) { const k = [c, m, p]; if (k[by] === j && f.every((v, q) => v == null || q === by || v === k[q])) s += cell(c, m, p); } return s; };
    const V = [0, 1, 2].map(sum), mx = Math.max(...V), pin = j => { const n = f.slice(); n[by] = j; const free = [1, 2].map(z => (by + z) % 3).find(z => n[z] == null); setF(n); if (free != null) setBy(free); };
    const go = z => { const n = f.slice(); n[z] = null; setF(n); setBy(z); };
    const found = by === 1 && f[0] === 2 && f[2] === 0, n = f.filter((v, q) => v != null && q !== by).length;
    return html`<figure className="fig"><div className="fig-stage"><div className="isv9-w" dir="ltr">
      <p className="isv9-lab">Look at sales by</p><${Tabs} n=${3} label="Look at sales by" items=${DIM.map(x => x[0])} v=${by} set=${go} />
      <div className="isv9-chips">${n ? f.map((v, q) => v != null && q !== by ? html`<button key=${q} onClick=${() => { const k = f.slice(); k[q] = null; setF(k); }} aria-label=${'Remove ' + DIM[q][1][v]}>${DIM[q][1][v]} ×</button>` : null) : html`<span>All sales. Tap a bar to go down into it.</span>`}</div>
      <div className="isv9-bars">${V.map((v, j) => html`<button key=${j} className="isv9-bar" onClick=${() => pin(j)} disabled=${n === 2}><span>${DIM[by][1][j]}</span><span><i style=${{ width: v / mx * 100 + '%' }}></i></span><span>${v}</span></button>`)}</div>
      <div className=${'isv9-card' + on(found)}>${found ? html`<b>Found it: phones in Alexandria, 50, 50, then 10.</b>` : 'Theory: "sales fell because of one city." Prove it or drop it.'}</div></div></div>
      <${Cap} en=${'Our own numbers. <b>You</b> start from a question and go <b>top-down</b> to the details, one query after another. ' + (found ? 'The theory is proved. That is OLAP.' : 'Try Alexandria, then phones, and look at the months.')} ar=${'أرقام من عندنا. <b>إنت</b> اللي بتبدأ بسؤال وتنزل <b>من فوق لتحت</b> للتفاصيل، سؤال ورا سؤال. ' + (found ? 'كده النظرية اتأكدت، وهو ده الـ OLAP.' : 'جرّب إسكندرية، وبعدها التليفونات، وبص على الشهور.')} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => { setBy(0); setF([null, null, null]); }}>↻ Reset</button></div></figure>`;
  }

  Object.assign(window.FIGS = window.FIGS || {}, { 'is-daas': Daas, 'is-frontback': FrontBack, 'is-warehouse': Warehouse, 'is-mining': Mining, 'is-dmapps': Apps, 'is-predict': Predict, 'is-intel': Intel, 'is-distributed': Distributed, 'is-olap': Olap });
})();

/* ── part L10 ── */
/* ── part L10 ── */
// Introduction to Information Systems visuals, Lecture 10 (Chapter 6, telecommunications and networks): channel types, the bandwidth calculator, the cellular call (Figure 6.9), the modem (Figure 6.10),
// multiplexer and front-end processor (Figures 6.11 and 6.12), the topology breaker, PAN / LAN / MAN / WAN by distance, client/server and its relatives, Figure 6.22. Everything comes from the lecture's notes; our own examples say so.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar, pop } = window.FIGKIT;
  const CSS = `
.isv10-w{ max-width:460px; margin:0 auto; color:var(--ink); font-size:.87rem; line-height:1.35; }
.isv10-w p{ margin:0; }
.isv10-svg{ display:block; width:100%; height:auto; max-width:460px !important; margin:0 auto; }
.isv10-svg text{ fill:var(--ink); font-family:var(--body); }
.isv10-svg text.isv10-mu{ fill:var(--graphite); } .isv10-svg text.isv10-k{ fill:var(--fig-k); font-weight:700; } .isv10-svg text.isv10-r{ fill:var(--pen); font-weight:700; } .isv10-svg text.isv10-g{ fill:var(--ok); font-weight:700; }
.isv10-bx{ fill:var(--paper); stroke:var(--graphite); stroke-width:1.5; transition:fill .4s, stroke .4s; }
.isv10-bx.isv10-on{ fill:color-mix(in srgb, var(--fig-k) 22%, var(--paper)); stroke:var(--fig-k); stroke-width:2.6; }
.isv10-bx.isv10-bad{ fill:color-mix(in srgb, var(--pen) 13%, var(--paper)); stroke:var(--pen); stroke-width:2.2; }
.isv10-bx.isv10-ok{ fill:color-mix(in srgb, var(--ok) 15%, var(--paper)); stroke:var(--ok); stroke-width:2.2; }
.isv10-ln{ fill:none; stroke:var(--graphite); stroke-width:2; } .isv10-ln.isv10-on{ stroke:var(--fig-k); stroke-width:3.4; } .isv10-ln.isv10-bad{ stroke:var(--pen); stroke-dasharray:3 6; } .isv10-ln.isv10-off{ opacity:.35; }
.isv10-run{ stroke-dasharray:9 7; animation:isv10-go .7s linear infinite; } .isv10-back{ animation-direction:reverse; }
@keyframes isv10-go{ from{ stroke-dashoffset:16; } to{ stroke-dashoffset:0; } }
.isv10-mv{ transition:transform .9s ease-in-out; }
.isv10-tabs{ display:grid; gap:6px; margin-bottom:8px; }
.isv10-tabs button{ font:700 .82rem/1.2 var(--body); min-height:36px; padding:5px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.isv10-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.isv10-tabs.isv10-soft button[aria-pressed="true"]{ background:color-mix(in srgb, var(--fig-k) 18%, var(--paper)); border-color:var(--fig-k); color:var(--ink); }
.isv10-say{ text-align:center; font-weight:700; font-size:.92rem; margin-top:6px !important; min-height:2.7em; display:grid; place-items:center; } .isv10-say.isv10-g{ color:var(--ok); } .isv10-say.isv10-r{ color:var(--pen); }
.isv10-card{ border:1.5px solid var(--fig-k); border-radius:9px; background:var(--paper); padding:7px 10px; margin-top:7px; } .isv10-card b.isv10-t{ display:block; color:var(--fig-k); font-size:.96rem; }
.isv10-rg{ display:grid; grid-template-columns:1fr auto; gap:2px 10px; align-items:center; margin:0 0 6px; } .isv10-rg input{ grid-column:1 / -1; width:100%; margin:0; min-height:28px; accent-color:var(--fig-s); } .isv10-rg b{ white-space:nowrap; }
.isv10-race{ display:grid; gap:7px; } .isv10-race > div{ border:1px solid var(--line); border-radius:9px; background:var(--paper); padding:6px 9px; }
.isv10-race .isv10-h{ display:flex; justify-content:space-between; gap:8px; } .isv10-race .isv10-h b:last-child{ color:var(--fig-k); white-space:nowrap; }
.isv10-race .isv10-t{ height:13px; border-radius:4px; background:var(--paper-2); border:1px solid var(--line); margin:4px 0; } .isv10-race .isv10-t i{ display:block; height:100%; min-width:3px; border-radius:3px; background:var(--fig-k); transition:width .4s; }
.isv10-race small{ font:500 .78rem/1.3 var(--mono); color:var(--graphite); display:block; }
@media (prefers-reduced-motion: reduce){ .isv10-run{ animation:none; } .isv10-mv, .isv10-bx, .isv10-race .isv10-t i{ transition:none; } }
`;
  if (!document.getElementById('isv10-css')) { const s = document.createElement('style'); s.id = 'isv10-css'; s.textContent = CSS; document.head.appendChild(s); }
  const Tabs = ({ names, v, set, cols, soft, label }) => html`<div className=${'isv10-tabs' + (soft ? ' isv10-soft' : '')} role="group" aria-label=${label} style=${{ gridTemplateColumns: 'repeat(' + (cols || names.length) + ', minmax(0,1fr))' }}>${names.map((n, j) => html`<button key=${j} aria-pressed=${String(v === j)} onClick=${() => set(j)}>${n}</button>`)}</div>`;
  const Head = (x, y, r, c) => html`<path d="M-9 -6 L0 0 L-9 6" transform=${`translate(${x} ${y}) rotate(${r})`} className=${'isv10-ln ' + (c || '')} strokeLinejoin="round" style=${{ strokeDasharray: 'none' }} />`;
  // a box with one or two centred lines
  const Box = (x, y, w, h, l, c, fs = 15) => html`<g><rect x=${x} y=${y} width=${w} height=${h} rx="7" className=${'isv10-bx ' + (c || '')} />${[].concat(l).map((s, j, a) => html`<text key=${j} x=${x + w / 2} y=${y + h / 2 + 5 + (j - (a.length - 1) / 2) * 17} textAnchor="middle" fontSize=${fs} fontWeight="700">${s}</text>`)}</g>`;
  // a small computer, centred on x,y
  const PC = (x, y, c, t) => html`<g><path d=${`M${x - 11} ${y + 19}h22M${x} ${y + 12}v7`} stroke="var(--graphite)" strokeWidth="2.4" fill="none" strokeLinecap="round" /><rect x=${x - 18} y=${y - 14} width="36" height="27" rx="4" className=${'isv10-bx ' + (c || '')} /><text x=${x} y=${y + 5} textAnchor="middle" fontSize="15" fontWeight="700">${t}</text></g>`;

  /* ── section 2: who may send, and when? ── */
  function Channels({ ar }) {
    const [ch, setCh] = useState(0), [act, setAct] = useState(0);
    const L = ch ? ['Station', 'A'] : ['Main-', 'frame'], R = ch ? ['Station', 'B'] : ['Monitor'];
    const a = act !== 1, b = act !== 0, aGo = a, bGo = ch === 2 ? b : ch === 1 ? act === 1 : false, stop = b && !bGo;
    const say = ch === 0 ? (act === 0 ? 'The data moves: one direction only.' : act === 1 ? 'Impossible: there is no way back.' : 'Only the mainframe sends.')
      : ch === 1 ? (act === 0 ? 'Time 1: A sends, B listens.' : act === 1 ? 'Time 2: B sends, A listens.' : 'Not at the same time: B waits for its turn.')
      : (act === 2 ? 'Both send at the same time.' : 'The other side may send too, at any moment.');
    const cap = [
      ['<b>Simplex:</b> data moves in <b>one direction only</b>. The slide shows a mainframe that sends to a monitor.', 'الـ <b>simplex</b>: الداتا ماشية في <b>اتجاه واحد بس</b>. السلايد فيه mainframe بيبعت لشاشة.'],
      ['<b>Half-duplex:</b> <b>both directions, but not at the same time</b>. Example: a walkie-talkie ‡.', 'الـ <b>half-duplex</b>: <b>الاتجاهين بس مش في نفس الوقت</b>، زي اللاسلكي ‡.'],
      ['<b>Full-duplex:</b> <b>both directions at the same time</b>. Example: a telephone call ‡.', 'الـ <b>full-duplex</b>: <b>الاتجاهين في نفس الوقت</b>، زي مكالمة التليفون ‡.']][ch];
    return html`<figure className="fig"><div className="fig-stage"><div className="isv10-w" dir="ltr">
      <${Tabs} label="Channel type" names=${['Simplex', 'Half-duplex', 'Full-duplex']} v=${ch} set=${setCh} />
      <svg className="isv10-svg" viewBox="0 0 320 96" role="img" aria-label=${say}>
        ${Box(3, 18, 74, 60, L, aGo ? 'isv10-on' : '')}${Box(243, 18, 74, 60, R, bGo ? 'isv10-on' : stop ? 'isv10-bad' : '')}
        <path d="M84 34H236" className=${'isv10-ln ' + (aGo ? 'isv10-on isv10-run' : 'isv10-off')} />${Head(236, 34, 0, aGo ? 'isv10-on' : 'isv10-off')}
        ${ch > 0 && html`<g><path d="M236 62H84" className=${'isv10-ln ' + (bGo ? 'isv10-on isv10-run' : 'isv10-off')} />${Head(84, 62, 180, bGo ? 'isv10-on' : 'isv10-off')}</g>`}
        ${stop && html`<g><circle cx="222" cy="62" r="12" fill="var(--paper)" stroke="var(--pen)" strokeWidth="2.4" /><path d="M216 56l12 12M228 56l-12 12" stroke="var(--pen)" strokeWidth="2.6" /></g>`}
        <text x="160" y="22" textAnchor="middle" fontSize="15" className="isv10-mu">data</text></svg>
      <p className=${'isv10-say ' + (stop ? 'isv10-r' : 'isv10-g')}>${say}</p>
      <${Tabs} soft=${true} label="Who sends" names=${[ch ? 'A sends' : 'Mainframe sends', ch ? 'B sends' : 'Monitor sends', 'Both send']} v=${act} set=${setAct} /></div></div>
      <${Cap} en=${cap[0]} ar=${cap[1]} showAr=${ar} /></figure>`;
  }

  /* ── section 3: time = size / bandwidth, on three lines of Table 6.1 ── */
  const LINES = [['Standard phone', 56000, '56 Kbps'], ['ISDN', 128000, '128 Kbps'], ['T1', 1544000, '1.544 Mbps']];
  const nf = x => x.toLocaleString('en-US');
  const secs = x => { const r = Math.round(x * 10) / 10; return (Math.abs(x - r) < 1e-9 ? '' : 'about ') + r + ' s'; };
  function Race({ ar }) {
    const [m, setM] = useState(4), size = m * 1400000, max = 14000000 / 56000;
    return html`<figure className="fig"><div className="fig-stage"><div className="isv10-w" dir="ltr">
      <label className="isv10-rg"><span>File size</span><b>${nf(size)} bits</b><input type="range" min="1" max="10" step="1" value=${m} onInput=${e => setM(+e.target.value)} onChange=${() => {}} aria-label="File size in steps of 1,400,000 bits" /></label>
      <div className="isv10-race">${LINES.map(([n, b, s]) => html`<div key=${n}><div className="isv10-h"><b>${n}, ${s}</b><b>${secs(size / b)}</b></div><div className="isv10-t"><i style=${{ width: size / b / max * 100 + '%' }}></i></div><small>${nf(size)} / ${nf(b)}</small></div>`)}</div></div></div>
      <${Cap} en="<b>time = file size / bandwidth.</b> The bars are the waiting time. More bandwidth: more bits every second, so less waiting. The file is our own example ‡." ar="المعادلة: <b>الوقت = حجم الملف على الـ bandwidth</b>. الشريط هو وقت الانتظار. كل ما الـ bandwidth زاد، الـ bits اللي بتعدي في الثانية زادت والانتظار قلّ. الملف مثال من عندنا ‡." showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => setM(4)}>↻ Reset</button></div></figure>`;
  }

  /* ── section 5: Figure 6.9, a call from a car phone ── */
  const hex = (x, y, r = 56) => Array.from({ length: 6 }, (_, k) => { const a = Math.PI / 180 * (60 * k - 30); return (x + r * Math.cos(a)).toFixed(1) + ',' + (y + r * Math.sin(a)).toFixed(1); }).join(' ');
  function Cell({ ar }) {
    const steps = [
      { en: '<b>(1)</b> The caller <b>dials the number</b> on the car phone.', ar: 'الخطوة الأولى: المتصل <b>بيطلب الرقم</b> من تليفون العربية.' },
      { en: '<b>(2)</b> The signal goes from the car\'s antenna to the <b>low-powered cellular antenna in that cell</b>.', ar: 'الخطوة التانية: الـ signal بتروح لـ <b>هوائي الخلية</b> اللي العربية فيها.' },
      { en: '<b>(3)</b> It goes to the regional cellular phone switching office, the <b>MTSO</b> (mobile telephone switching office ‡).', ar: 'الخطوة التالتة: بتروح لمكتب التحويل الـ <b>MTSO</b>.' },
      { en: '<b>(4)</b> It is switched to the <b>local telephone company switching station</b> nearest the call destination.', ar: 'الخطوة الرابعة: بتتحول لـ <b>سنترال شركة التليفونات المحلي</b> الأقرب للرقم المطلوب.' },
      { en: '<b>(5)</b> The call is automatically switched to the <b>number dialed</b>, without operator assistance.', ar: 'الخطوة الخامسة: المكالمة بتوصل <b>للرقم المطلوب</b> أوتوماتيك من غير عامل تحويل.' }
    ];
    const [i, ctl] = useSteps(5, 3200), c = j => i === j ? 'isv10-on' : '';
    const seg = (j, d) => html`<g className=${pop(i >= j)}><path d=${d} className=${'isv10-ln isv10-on' + (i === j ? ' isv10-run' : '')} /></g>`;
    return html`<figure className="fig"><div className="fig-stage"><svg className="isv10-svg" viewBox="0 0 320 236" role="img" aria-label="Car phone, cell antenna, MTSO, local switching station, the dialed phone">
      ${[[62, 62], [159, 62], [256, 62], [110, 146], [207, 146]].map(([x, y], j) => html`<polygon key=${j} points=${hex(x, y)} fill=${j === 0 ? 'color-mix(in srgb, var(--fig-k) 9%, var(--paper))' : 'var(--paper-2)'} stroke="var(--line)" strokeWidth="1.6" />`)}
      ${seg(1, 'M44 76L78 44')}${seg(2, 'M90 48L84 168')}${seg(3, 'M130 188H186')}${seg(4, 'M250 166V78')}
      <g><path d="M22 92v-8l8-3 6-9h18l7 9 8 3v8z" className=${'isv10-bx ' + c(0)} /><circle cx="34" cy="93" r="5" fill="var(--ink)" /><circle cx="58" cy="93" r="5" fill="var(--ink)" /><text x="46" y="114" textAnchor="middle" fontSize="15" fontWeight="700">1 car</text></g>
      <g><path d="M84 50V34M75 28a12 12 0 0 1 18 0M79 34a7 7 0 0 1 10 0" className=${'isv10-ln ' + (i === 1 ? 'isv10-on' : '')} /><text x="140" y="38" textAnchor="middle" fontSize="15" fontWeight="700">2 antenna</text></g>
      ${Box(40, 168, 90, 40, '3 MTSO', c(2))}${Box(186, 168, 130, 40, '4 local station', c(3))}
      <g><rect x="232" y="42" width="38" height="32" rx="5" className=${'isv10-bx ' + c(4)} /><path d="M236 40q15-12 30 0" className=${'isv10-ln ' + (i === 4 ? 'isv10-on' : '')} style=${{ strokeWidth: 5 }} /><text x="251" y="64" textAnchor="middle" fontSize="15" fontWeight="700">5</text><text x="238" y="24" textAnchor="middle" fontSize="15" fontWeight="700">dialed phone</text></g>
      <text x="160" y="230" textAnchor="middle" fontSize="15" className="isv10-mu">each hexagon is one cell</text></svg></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 6: Figure 6.10, modulate then demodulate ── */
  const BITS = [1, 0, 1, 1, 0];
  const dig = (x, y, w) => { let d = '', p = null; BITS.forEach((b, j) => { const Y = y + (b ? -9 : 9), X = x + j * w; d += p === null ? `M${X} ${Y}` : p !== Y ? `V${Y}` : ''; d += `H${X + w}`; p = Y; }); return d; };
  const ana = (x, y, w) => { let d = `M${x} ${y}`; BITS.forEach((b, j) => { const n = b ? 4 : 2; for (let k = 1; k <= 28; k++) d += `L${(x + j * w + k * w / 28).toFixed(1)} ${(y - 12 * Math.sin(2 * Math.PI * n * k / 28)).toFixed(1)}`; }); return d; };
  function Modem({ ar }) {
    const steps = [
      { en: 'The PC has <b>digital</b> data: only 1 and 0. Here: 1 0 1 1 0.', ar: 'الكمبيوتر عنده داتا <b>digital</b>، يعني واحد وصفر بس.' },
      { en: '<b>Modulate:</b> the sending modem turns the digital signal into an <b>analog</b> signal, which existing phone lines can carry.', ar: 'أول modem <b>بيعمل modulation</b>: بيحوّل من digital لـ <b>analog</b>، عشان تمشي على خط التليفون الموجود.' },
      { en: '<b>Demodulate:</b> the receiving modem turns it back into a <b>digital</b> signal.', ar: 'تاني modem <b>بيعمل demodulation</b>: بيرجّعها <b>digital</b> تاني.' },
      { en: '<b>mo</b>dulator + <b>dem</b>odulator = <b>modem</b>. In the drawing the fast wave is 1 and the slow wave is 0 (our own drawing ‡).', ar: 'الاسم جاي من <b>modulator/demodulator</b>. والرسمة من عندنا ‡: الموجة السريعة واحد، والبطيئة صفر.' }
    ];
    const [i, ctl] = useSteps(4, 3400), bt = (x, y, w) => BITS.map((b, j) => html`<text key=${j} x=${x + (j + .5) * w} y=${y} textAnchor="middle" fontSize="15" className="isv10-mu">${b}</text>`);
    return html`<figure className="fig"><div className="fig-stage"><svg className="isv10-svg" viewBox="0 0 320 236" role="img" aria-label="Digital signal, sending modem, analog signal on the phone line, receiving modem, digital signal">
      ${Box(4, 18, 52, 42, 'PC', i === 0 ? 'isv10-on' : '')}<path d=${dig(66, 38, 24)} className=${'isv10-ln ' + (i === 0 ? 'isv10-on' : '')} />${bt(66, 72, 24)}${Box(196, 18, 82, 42, 'Modem', i === 1 ? 'isv10-on' : '')}
      <text x="126" y="17" textAnchor="middle" fontSize="15" className="isv10-k">digital</text>
      <g className=${pop(i >= 1)}><path d="M237 60V84H20V118" className="isv10-ln" /><path d=${ana(20, 118, 56)} className=${'isv10-ln ' + (i === 1 ? 'isv10-on' : '')} /><path d="M300 118V146H45V164" className="isv10-ln" /><text x="160" y="101" textAnchor="middle" fontSize="15" className="isv10-k">analog, on the phone line</text></g>
      ${Box(4, 164, 82, 42, 'Modem', i === 2 ? 'isv10-on' : '')}<g className=${pop(i >= 2)}><path d=${dig(96, 184, 30)} className=${'isv10-ln ' + (i === 2 ? 'isv10-on' : '')} />${bt(96, 217, 30)}<text x="170" y="164" textAnchor="middle" fontSize="15" className="isv10-k">digital</text></g>${Box(264, 164, 52, 42, 'PC', i >= 2 ? 'isv10-on' : '')}</svg></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 6: Figures 6.11 and 6.12, multiplexer and front-end processor ── */
  function Mux({ ar }) {
    const steps = [
      { en: 'Three computers want to send data. Without help they would need three separate lines to the host.', ar: 'تلات أجهزة عايزين يبعتوا داتا. ومن غير مساعدة هيحتاجوا تلات خطوط منفصلة للـ host.' },
      { en: '<b>Multiplexer:</b> encodes data from <b>two or more data sources</b> onto a <b>single communication channel</b>.', ar: 'الـ <b>multiplexer</b> بيجمّع الداتا من <b>مصدرين أو أكتر</b> على <b>channel واحدة</b>.' },
      { en: '<b>Front-end processor:</b> a small-sized computer that interfaces networks or peripheral devices <b>to the host</b>.', ar: 'الـ <b>front-end processor</b> كمبيوتر صغير بيوصّل الشبكات أو الأجهزة الطرفية <b>بالـ host</b>.' },
      { en: 'Its benefit: it <b>takes the burden of communications management away</b> from the main system processor. The host is free for its own work.', ar: 'فايدته إنه <b>بيشيل حمل إدارة الاتصالات</b> من على الـ main system processor.' }
    ];
    const [i, ctl] = useSteps(4, 3400), C = ['var(--fig-k)', '#D98E04', 'var(--pen)'];
    return html`<figure className="fig"><div className="fig-stage"><svg className="isv10-svg" viewBox="0 0 320 188" role="img" aria-label="Three computers, a multiplexer, one link, the front-end processor, the host computer">
      ${[36, 92, 148].map((y, j) => html`<g key=${j}><path d=${`M42 ${y}C58 ${y} 58 92 74 92`} className="isv10-ln" style=${{ stroke: C[j] }} />${PC(22, y, i === 0 ? 'isv10-on' : '', 'ABC'[j])}<circle cx="50" cy=${y} r="6" fill=${C[j]} /></g>`)}
      ${Box(74, 58, 76, 68, ['Multi-', 'plexer'], i === 1 ? 'isv10-on' : '')}
      <path d="M150 92H206" className=${'isv10-ln ' + (i === 1 ? 'isv10-on' : '')} /><g className=${pop(i >= 1)}>${C.map((c, j) => html`<rect key=${j} x=${154 + j * 17} y="85" width="14" height="14" rx="3" fill=${c} />`)}</g><text x="178" y="146" textAnchor="middle" fontSize="15" className="isv10-k">one link</text><path d="M178 130V106" className="isv10-ln isv10-on" style=${{ strokeWidth: 2 }} />
      ${Box(206, 66, 46, 52, 'FEP', i === 2 ? 'isv10-on' : '')}<path d="M252 92H270" className="isv10-ln" />${Box(270, 58, 47, 68, 'Host', i === 3 ? 'isv10-ok' : '')}
      <g className=${pop(i >= 3)}><text x="229" y="44" textAnchor="middle" fontSize="15" className="isv10-k">the FEP carries the load</text><path d="M229 49V62" className="isv10-ln isv10-on" style=${{ strokeWidth: 2 }} /></g></svg></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 8: break something, and see who can still communicate ── */
  const RP = [[160, 27], [277, 80], [237, 184], [83, 184], [43, 80]], BP = [[56, 40], [160, 40], [264, 40], [108, 170], [212, 170]];
  // per topology: what can break -> [who is cut off (A..E), message, ok?]
  const TOPO = [
    { n: 'Star', br: ['Nothing', 'One link', 'The hub'], st: [
      [[], '5 of 5 can communicate', 1, 'All devices connect through <b>one central device, the hub node</b>. The message goes from A to the hub, then to C.', 'كل الأجهزة متوصلة بجهاز واحد في النص اسمه <b>hub node</b>. الرسالة بتروح من A للـ hub وبعدها لـ C.'],
      [[1], '4 of 5: only B is isolated', 1, 'A failure in any link isolates <b>only the device connected to that link</b>.', 'لو link اتقطع، <b>الجهاز اللي عليه بس</b> هو اللي بيفصل.'],
      [[0, 1, 2, 3, 4], '0 of 5: the whole network stops', 0, 'Should the <b>hub fail</b>, all devices on the entire network will be unable to communicate.', 'لو <b>الـ hub نفسه وقع</b>، محدش في الشبكة كلها هيعرف يتواصل.']] },
    { n: 'Bus', br: ['Nothing', 'The bus cable'], st: [
      [[], '5 of 5 can communicate', 1, 'A sends a <b>broadcast message</b> on the common backbone. All devices can "see" it, but <b>only C accepts and processes it</b>.', 'الجهاز A بيبعت <b>broadcast</b> على الـ backbone المشترك. الكل بيشوف الرسالة، بس <b>C هو اللي يقبلها</b>.'],
      [[0, 1, 2, 3, 4], '0 of 5: all transmission stops', 0, 'A fault or break in the <b>bus cable</b> stops all transmission.', 'أي قطع في <b>كابل الـ bus</b> بيوقف النقل كله.']] },
    { n: 'Mesh', br: ['Nothing', 'One link', 'One node'], st: [
      [[], '5 of 5, over 10 links', 1, 'Fully connected: every device has a link to every other device. 5 × 4 / 2 = <b>10 links</b> ‡, so a great amount of cabling and many I/O ports.', 'شبكة <b>fully connected</b>: كل جهاز متوصل بكل الباقي. العدد <b>10 links</b> ‡، يعني كابلات كتير و I/O ports كتير.'],
      [[], '5 of 5: the message hops', 1, 'The path from A to C is blocked, so the message <b>bypasses it by "hopping"</b> from node to node: A, B, C.', 'الطريق من A لـ C اتسد، فالرسالة <b>بتنط (hopping)</b> على B وبعدها توصل لـ C.'],
      [[1], '4 of 5: the others still communicate', 1, '<b>Very robust:</b> if one node fails, all the other nodes can still communicate, directly or through intermediate nodes.', 'الـ mesh <b>قوية جدًا</b>: لو node وقع، الباقي لسه بيكلم بعضه مباشرة أو عن طريق node وسيط.']] },
    { n: 'Ring', br: ['Nothing', 'The ring'], st: [
      [[], '5 of 5 can communicate', 1, 'A closed circle with <b>unidirectional traffic</b>: from A to C the message passes B.', 'دايرة مقفولة والداتا ماشية في <b>اتجاه واحد</b>: من A لـ C لازم تعدي على B.'],
      [[0, 1, 2, 3, 4], 'The entire network can stop', 0, 'A <b>break in the ring</b> can disable the entire network.', 'لو <b>الدايرة اتقطعت</b> ممكن الشبكة كلها تقف.']] }];
  function Topology({ ar }) {
    const [k, setK] = useState(0), [b, setB] = useState(0), T = TOPO[k], S = T.st[b], cut = S[0], P = k === 1 ? BP : RP;
    const dev = (j) => PC(P[j][0], P[j][1], cut.includes(j) ? 'isv10-bad' : j === 0 || j === 2 ? 'isv10-on' : 'isv10-ok', 'ABCDE'[j]);
    const ln = (p, q, c, key) => html`<path key=${key} d=${`M${p[0]} ${p[1]}L${q[0]} ${q[1]}`} className=${'isv10-ln ' + c} />`;
    const X = (x, y) => html`<g><circle cx=${x} cy=${y} r="12" fill="var(--paper)" stroke="var(--pen)" strokeWidth="2.4" /><path d=${`M${x - 6} ${y - 6}l12 12M${x + 6} ${y - 6}l-12 12`} stroke="var(--pen)" strokeWidth="2.6" /></g>`;
    let L;
    if (k === 0) { const H = [160, 112]; L = html`<g>${RP.map((p, j) => ln(j === 0 ? p : H, j === 0 ? H : p, b === 2 || (b === 1 && j === 1) ? 'isv10-bad' : j === 0 || j === 2 ? 'isv10-on isv10-run' : '', j))}${Box(130, 94, 60, 36, 'HUB', b === 2 ? 'isv10-bad' : 'isv10-on')}${b === 1 && X(222, 94)}</g>`; }
    else if (k === 1) L = html`<g>${BP.map((p, j) => ln(j === 0 ? p : [p[0], 105], j === 0 ? [p[0], 105] : p, b ? 'isv10-off' : j === 0 ? 'isv10-on isv10-run' : 'isv10-on isv10-run', j))}<path d="M14 105H306" className=${'isv10-ln ' + (b ? 'isv10-bad' : 'isv10-on')} style=${{ strokeWidth: 6, strokeDasharray: 'none' }} />${b === 1 && X(160, 105)}${b === 0 && html`<g><text x="296" y="45" textAnchor="end" dx="22" fontSize="17" className="isv10-g">✓</text></g>`}<text x="20" y="128" fontSize="15" className="isv10-mu">backbone</text></g>`;
    else if (k === 2) { const pr = []; for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) pr.push([i, j]);
      L = html`<g>${pr.map(([i, j]) => { const dead = (b === 1 && i === 0 && j === 2) || (b === 2 && (i === 1 || j === 1)), on = b === 1 ? (i === 0 && j === 1) || (i === 1 && j === 2) : i === 0 && j === 2; return ln(RP[i], RP[j], dead ? 'isv10-bad' : on ? 'isv10-on isv10-run' : '', i + '-' + j); })}${b === 1 && X(198, 105)}</g>`; }
    else L = html`<g>${RP.map((p, j) => { const q = RP[(j + 1) % 5], ex = q[0] - p[0], ey = q[1] - p[1], a = Math.atan2(ey, ex) * 180 / Math.PI; return html`<g key=${j}>${ln(p, q, b ? (j === 1 ? 'isv10-bad' : 'isv10-off') : j < 2 ? 'isv10-on isv10-run' : '', j)}${!(b && j === 1) && Head(p[0] + ex * .56, p[1] + ey * .56, a, b ? 'isv10-off' : j < 2 ? 'isv10-on' : '')}</g>`; })}${b === 1 && X(257, 132)}</g>`;
    return html`<figure className="fig"><div className="fig-stage"><div className="isv10-w" dir="ltr">
      <${Tabs} label="Topology" names=${TOPO.map(t => t.n)} v=${k} set=${j => { setK(j); setB(0); }} />
      <svg className="isv10-svg" viewBox="0 0 320 208" role="img" aria-label=${T.n + ' network. ' + S[1]}>${L}${P.map((p, j) => html`<g key=${j}>${dev(j)}</g>`)}</svg>
      <p className=${'isv10-say ' + (S[2] ? 'isv10-g' : 'isv10-r')} style=${{ minHeight: '1.4em' }}>${S[1]}</p>
      <p style=${{ textAlign: 'center', margin: '4px 0' }}>A sends to C. What breaks?</p>
      <${Tabs} soft=${true} label="What breaks" names=${T.br} v=${b} set=${setB} /></div></div>
      <${Cap} en=${S[3]} ar=${S[4]} showAr=${ar} /></figure>`;
  }

  /* ── section 9: the nested ovals ── */
  const NET = [
    ['PAN', 'Personal area network', 'a <b>wireless</b> network that connects information technology devices <b>close to one person</b>.', 'شبكة <b>wireless</b> بتوصّل الأجهزة <b>القريبة من شخص واحد</b>.'],
    ['LAN', 'Local area network', 'connects computer systems and devices <b>within a small area, such as an office, home, or several floors in a building</b>.', 'بتوصّل الأجهزة في <b>مساحة صغيرة زي مكتب أو بيت أو كذا دور في مبنى</b>.'],
    ['MAN', 'Metropolitan area network', 'connects users and their computers in a geographical area that <b>spans a campus or city</b>.', 'بتوصّل المستخدمين وأجهزتهم في منطقة <b>بحجم campus أو مدينة</b>.'],
    ['WAN', 'Wide area network', 'connects <b>large geographic regions</b>.', 'بتوصّل <b>مناطق جغرافية كبيرة</b>.']];
  const STOP = [['Square meter', 'around one person', 0], ['10 m', 'room', 1], ['100 m', 'building', 1], ['1 km', 'campus', 1], ['10 km', 'city', 2], ['100 km', 'country', 3], ['1,000 km', 'continent', 3]];
  const OV = [[3, 104, 156, 100, 27], [2, 125, 122, 79, 69], [1, 146, 88, 57, 111], [0, 167, 52, 34, 165]];
  function Distance({ ar }) {
    const [d, setD] = useState(2), [dist, place, t] = STOP[d], N = NET[t];
    return html`<figure className="fig"><div className="fig-stage"><div className="isv10-w" dir="ltr">
      <svg className="isv10-svg" viewBox="0 0 320 208" role="img" aria-label="PAN inside LAN inside MAN inside WAN">${OV.map(([j, cy, rx, ry, ty]) => html`<g key=${j}><ellipse cx="160" cy=${cy} rx=${rx} ry=${ry} className=${'isv10-bx ' + (j === t ? 'isv10-on' : '')} /><text x="160" y=${ty} textAnchor="middle" fontSize="16" fontWeight="700" className=${j === t ? 'isv10-k' : ''}>${NET[j][0]}</text>${j === t && html`<text x="160" y=${ty + 17} textAnchor="middle" fontSize="14.5">${place === 'around one person' ? 'one person' : place}</text>`}</g>`)}</svg>
      <label className="isv10-rg" style=${{ marginTop: '6px' }}><span>Distance between the nodes</span><b>${dist}</b><input type="range" min="0" max="6" step="1" value=${d} onInput=${e => setD(+e.target.value)} onChange=${() => {}} aria-label="Distance between the nodes" /></label>
      <div className="isv10-card" style=${{ minHeight: '3.9em' }}><b className="isv10-t">${N[1]} (${N[0]})</b>${html`<span dangerouslySetInnerHTML=${{ __html: N[2] }}></span>`}</div></div></div>
      <${Cap} en=${d === 3 ? 'The figure puts <b>campus</b> under LAN, but the written MAN definition says "campus or city". In a definition question use the <b>written definition</b>.' : 'Networks are classified by the <b>physical distance between the nodes</b> and the communications and services they provide.'} ar=${d === 3 ? 'الرسمة حاطة كلمة <b>campus</b> مع الـ LAN، بس التعريف المكتوب حاططها مع الـ MAN. في سؤال التعريف امشي على <b>المكتوب</b>.' : 'الـ <b>' + N[0] + '</b>: ' + N[3]} showAr=${ar} /></figure>`;
  }

  /* ── section 10: who does the work? ── */
  const ARCH = [
    { n: 'Client/server', en: 'Multiple platforms, called <b>servers</b>, are <b>dedicated to special functions</b>. Each server is accessible by <b>all</b> computers on the network.', ar: 'أجهزة اسمها <b>servers</b>، كل واحد <b>متخصص في وظيفة</b>، و <b>كل</b> الأجهزة تقدر توصله.', w: ['Client: requests a service, provides the user interface, presents the results.', 'Server: distributes programs and data files as clients request them.'] },
    { n: 'Peer-to-peer', en: 'No dedicated server: <b>each device serves as both a client and a server</b>.', ar: 'مفيش server مخصوص: <b>كل جهاز شغال client و server في نفس الوقت</b>.', w: ['Every node asks for services, and every node gives them.', 'The class figure has five nodes and no separate server.'] },
    { n: 'File server', en: 'The file server sends the user the <b>entire file</b> that contains the data requested.', ar: 'الـ file server بيبعت للمستخدم <b>الملف كله</b> اللي فيه الداتا المطلوبة.', w: ["The user's personal computer analyzes, manipulates, formats, and displays the data.", 'The server only sends the file.'] },
    { n: 'Terminal-to-host', en: 'A <b>"dumb" terminal</b> connected to a host computer (Figure 6.18).', ar: 'الـ terminal هنا <b>"غبي" (dumb)</b> ومتوصل بـ host computer.', w: ['The host does all the processing ‡.', 'The terminal does no processing of its own ‡.'] }];
  function Arch({ ar }) {
    const [k, setK] = useState(0), A = ARCH[k], N5 = [[160, 26], [262, 66], [224, 134], [96, 134], [58, 66]];
    let g;
    if (k === 0) g = html`<g><path d="M8 78H312" className="isv10-ln isv10-on" /><path d="M64 46V78M224 46V78M64 78V110M160 78V110M262 78V110" className="isv10-ln" />
      ${Box(24, 8, 80, 38, 'Client')}${Box(184, 8, 80, 38, 'Client')}${Box(12, 110, 98, 44, ['Database', 'server'], 'isv10-on')}${Box(118, 110, 86, 44, ['Print', 'server'], 'isv10-on')}${Box(212, 110, 100, 44, ['Storage', 'server'], 'isv10-on')}</g>`;
    else if (k === 1) g = html`<g>${N5.flatMap((p, i) => N5.slice(i + 1).map((q, j) => html`<path key=${i + '-' + j} d=${`M${p[0]} ${p[1]}L${q[0]} ${q[1]}`} className="isv10-ln" />`))}${N5.map((p, j) => html`<g key=${'n' + j}>${Box(p[0] - 36, p[1] - 17, 72, 34, 'Node ' + (j + 1), 'isv10-on')}</g>`)}</g>`;
    else if (k === 2) g = html`<g><path d="M94 80H222" className="isv10-ln isv10-on isv10-back isv10-run" />${Head(94, 80, 180, 'isv10-on')}${Box(8, 46, 84, 68, ["User's", 'PC'], 'isv10-on')}${Box(222, 46, 90, 68, ['File', 'server'])}<path d="M136 50a22 8 0 0 1 44 0v58a22 8 0 0 1-44 0z" className="isv10-bx isv10-ok" /><path d="M136 50a22 8 0 0 0 44 0" className="isv10-ln" /><text x="158" y="80" textAnchor="middle" fontSize="15" fontWeight="700">entire</text><text x="158" y="97" textAnchor="middle" fontSize="15" fontWeight="700">file</text></g>`;
    else g = html`<g><path d="M112 80H208" className="isv10-ln" />${Box(6, 46, 106, 68, ['"Dumb"', 'terminal'])}${Box(208, 46, 106, 68, ['Host', 'computer'], 'isv10-on')}</g>`;
    return html`<figure className="fig"><div className="fig-stage"><div className="isv10-w" dir="ltr">
      <${Tabs} label="Way of connecting" cols=${2} names=${ARCH.map(a => a.n)} v=${k} set=${setK} />
      <svg className="isv10-svg" viewBox="0 0 320 160" role="img" aria-label=${A.n + ' connection'}>${g}</svg>
      <div className="isv10-card" style=${{ minHeight: '5.4em' }}><b className="isv10-t">Who does what?</b><p>${A.w[0]}</p><p>${A.w[1]}</p></div></div></div>
      <${Cap} en=${A.en} ar=${A.ar} showAr=${ar} /></figure>`;
  }

  /* ── section 12: Figure 6.22 ── */
  const OSI = ['Application', 'Presentation', 'Session', 'Transport', 'Network', 'Data Link', 'Physical'];
  function Joins({ ar }) {
    const steps = [
      { en: '<b>Bridge</b>, between machines 1 and 2: the two sides are joined at layer <b>2, Data Link</b>. Same protocols on both sides ‡.', ar: 'الـ <b>bridge</b> بين جهاز 1 و 2: التوصيل عند الطبقة التانية <b>Data Link</b>. بيربط شبكتين بنفس الـ protocols ‡.' },
      { en: '<b>Router</b>, between machines 2 and 3: joined at layer <b>3, Network</b>. It chooses the path ‡. A switch can play this role.', ar: 'الـ <b>router</b> بين جهاز 2 و 3: التوصيل عند الطبقة التالتة <b>Network</b>. بيختار الطريق ‡. والـ switch ممكن يعمل دوره.' },
      { en: '<b>Gateway</b>, between machines 3 and 4: the arrow is at layer <b>4, Transport</b>. Different protocols on the two sides ‡. A switch can play this role too.', ar: 'الـ <b>gateway</b> بين جهاز 3 و 4: السهم عند الطبقة الرابعة <b>Transport</b>. بيربط protocols مختلفة ‡. والـ switch ممكن يعمل دوره برضه.' }
    ];
    const [i, ctl] = useSteps(3, 4200), J = i + 2, top = [2, 3, 7][i], y = n => 40 + (7 - n) * 24;
    const col = (x, t, c) => Array.from({ length: t }, (_, k) => k + 1).map(n => html`<g key=${x + '-' + n}><rect x=${x} y=${y(n)} width="28" height="21" rx="4" className=${'isv10-bx ' + (n === J ? c : '')} /><text x=${x + 14} y=${y(n) + 16} textAnchor="middle" fontSize="15" fontWeight="700">${n}</text></g>`);
    return html`<figure className="fig"><div className="fig-stage"><svg className="isv10-svg" viewBox="0 0 320 238" role="img" aria-label=${['Bridge joins at Data Link', 'Router joins at Network', 'Gateway joins at Transport'][i]}>
      ${OSI.map((l, j) => html`<text key=${l} x="2" y=${y(7 - j) + 16} fontSize="15" className=${7 - j === J ? 'isv10-k' : 'isv10-mu'}>${l}</text>`)}
      ${col(100, 7, 'isv10-on')}${col(284, 7, 'isv10-on')}${col(158, top, 'isv10-ok')}${col(226, top, 'isv10-ok')}
      <path d=${`M190 ${y(J) + 10}H222`} className="isv10-ln isv10-on" />${Head(222, y(J) + 10, 0, 'isv10-on')}${Head(190, y(J) + 10, 180, 'isv10-on')}
      <path d="M114 206q29 26 58 0M240 206q29 26 58 0" className="isv10-ln" /><text x="206" y="233" textAnchor="middle" fontSize="15" className="isv10-mu">media</text>
      <text x="114" y="14" textAnchor="middle" fontSize="14.5" fontWeight="700">Machine</text><text x="114" y="31" textAnchor="middle" fontSize="14.5" fontWeight="700">#${i + 1}</text><text x="290" y="14" textAnchor="middle" fontSize="14.5" fontWeight="700">Machine</text><text x="298" y="31" textAnchor="middle" fontSize="14.5" fontWeight="700">#${i + 2}</text>
      <text x="206" y=${i === 2 ? 22 : y(top) - 10} textAnchor="middle" fontSize="16" className="isv10-g">${['Bridge', 'Router', 'Gateway'][i]}</text></svg></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  Object.assign(window.FIGS = window.FIGS || {}, { 'is-channels': Channels, 'is-race': Race, 'is-cell': Cell, 'is-modem': Modem, 'is-mux': Mux, 'is-topology': Topology, 'is-distance': Distance, 'is-architecture': Arch, 'is-joins': Joins });
})();

/* ── part L11 ── */
/* ── part L11 ── */
// Introduction to Information Systems visuals, Lecture 11 (Word, PowerPoint and Excel labs): the Word window, the five views, the predefined margins, a keyboard simulator for the insertion point,
// less than against between, a one-cell formula calculator, references while a formula is filled, the tax example with and without $, the five functions, the IF route. Our own numbers say so.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar, pop } = window.FIGKIT;
  const CSS = `
.isv11-w{ max-width:460px; margin:0 auto; color:var(--ink); font-size:.87rem; line-height:1.35; }
.isv11-w p{ margin:0; } .isv11-w p.isv11-card{ margin-top:8px; } .isv11-w, .isv11-w *{ font-variant-ligatures:none; }
.isv11-svg{ display:block; width:100%; height:auto; max-width:460px !important; margin:0 auto; }
.isv11-svg text{ fill:var(--ink); font-family:var(--body); }
.isv11-svg text.isv11-mu{ fill:var(--graphite); } .isv11-svg text.isv11-k{ fill:var(--fig-k); font-weight:700; }
.isv11-pg{ fill:var(--paper); stroke:var(--graphite); stroke-width:1.4; }
.isv11-tx{ fill:var(--graphite); opacity:.45; }
.isv11-tabs{ display:grid; gap:6px; margin-bottom:8px; }
.isv11-tabs button{ font:700 .82rem/1.2 var(--body); min-height:36px; min-width:0; padding:5px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.isv11-tabs.isv11-m button{ font-family:var(--mono); font-weight:600; }
.isv11-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.isv11-win{ border:1.5px solid var(--graphite); border-radius:8px; overflow:hidden; background:var(--paper-2); display:grid; }
.isv11-win button{ font:600 .8rem/1.2 var(--body); color:var(--ink); background:var(--paper); border:1.5px solid transparent; border-radius:5px; cursor:pointer; padding:4px 5px; min-width:0; min-height:28px; }
.isv11-win button.isv11-on{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 22%, var(--paper)); box-shadow:0 0 0 1.5px var(--fig-k); position:relative; }
.isv11-win svg{ display:block; margin:0 auto; }
.isv11-r1, .isv11-r2, .isv11-r5{ display:flex; gap:5px; align-items:center; padding:4px 5px; }
.isv11-r1 > span{ flex:1; text-align:center; font-size:.8rem; color:var(--graphite); }
.isv11-rb{ margin:0 5px; display:grid !important; grid-template-columns:repeat(4, auto); gap:4px; }
.isv11-r2 > i{ font:500 .8rem/1 var(--body); font-style:normal; }
.isv11-doc{ display:grid; grid-template-columns:minmax(0,1fr) 28px; gap:5px; padding:6px 5px; }
.isv11-doc > button:first-child{ text-align:left; padding:10px 12px; min-height:92px; font:500 .86rem/1.5 var(--body); display:grid; align-content:start; }
.isv11-caret{ display:inline-block; width:2px; height:1.15em; background:var(--fig-k); vertical-align:-3px; margin:0 1px; animation:isv11-bl 1.1s steps(2, start) infinite; }
@keyframes isv11-bl{ 50%{ opacity:0; } }
.isv11-r5 button:first-child{ flex:1; }
.isv11-card{ border:1.5px solid var(--fig-k); border-radius:9px; background:var(--paper); padding:7px 10px; margin-top:8px; }
.isv11-card b.isv11-t{ display:block; color:var(--fig-k); font-size:.95rem; }
.isv11-pp{ border:1.5px solid var(--line); border-radius:7px; background:var(--paper); padding:7px 8px 6px; margin-top:7px; font:500 14px/1.75 var(--mono); white-space:pre; overflow:hidden; }
.isv11-pp small{ display:block; font:600 .76rem/1.2 var(--body); color:var(--graphite); }
.isv11-pp > div{ position:relative; } .isv11-pp > div > em{ position:absolute; top:3px; bottom:3px; width:2.5px; margin-left:-1px; background:var(--pen); border-radius:2px; transition:left .15s; }
.isv11-keys{ display:grid; grid-template-columns:repeat(4, minmax(0,1fr)); gap:6px; margin-top:8px; }
.isv11-keys button{ font:700 .84rem/1.1 var(--body); min-height:36px; padding:4px 2px; border-radius:7px; border:1.5px solid var(--graphite); border-bottom-width:3.5px; background:var(--paper); color:var(--ink); cursor:pointer; }
.isv11-keys button:disabled{ opacity:.4; cursor:default; } .isv11-keys button.isv11-ct{ grid-column:1 / -1; } .isv11-keys button[aria-pressed="true"]{ background:var(--fig-s); border-color:var(--fig-s); color:#fff; }
@media (prefers-reduced-motion: reduce){ .isv11-caret{ animation:none; } .isv11-pp > div > em{ transition:none; } }
.isv11-sh{ display:grid; border:1.5px solid var(--graphite); border-radius:6px; overflow:hidden; background:var(--line); gap:1px; }
.isv11-sh > *{ background:var(--paper); padding:4px 5px; min-width:0; min-height:28px; text-align:center; font:500 .86rem/1.4 var(--mono); color:var(--ink); border:0; margin:0; border-radius:0; }
.isv11-sh > .isv11-h{ background:var(--paper-2); font:700 .8rem/1.5 var(--body); color:var(--graphite); display:grid; place-items:center; }
.isv11-sh > button{ cursor:pointer; }
.isv11-sh > .isv11-on{ box-shadow:inset 0 0 0 2.5px var(--fig-k); } .isv11-sh > .isv11-fl{ background:color-mix(in srgb, var(--fig-k) 20%, var(--paper)); }
.isv11-sh > .isv11-bad{ background:color-mix(in srgb, var(--pen) 14%, var(--paper)); box-shadow:inset 0 0 0 2px var(--pen); }
.isv11-sh > .isv11-red{ background:color-mix(in srgb, var(--pen) 34%, var(--paper)); font-weight:700; }
.isv11-sh > .isv11-lb{ font-family:var(--body); font-weight:700; }
.isv11-sh u{ text-decoration:none; font-weight:800; color:var(--fig-k); }
.isv11-bar{ display:flex; gap:8px; align-items:center; border:1.5px solid var(--line); border-radius:7px; background:var(--paper); padding:5px 9px; margin:7px 0; font:600 .9rem/1.4 var(--mono); min-height:34px; }
.isv11-bar i{ font:italic 700 .9rem/1 var(--body); color:var(--fig-k); border-right:1.5px solid var(--line); padding-right:8px; }
.isv11-bar input{ flex:1; min-width:0; font:600 16px/1.3 var(--mono); border:0; background:none; color:var(--ink); padding:3px 0; margin:0; }
.isv11-rg{ display:grid; grid-template-columns:1fr auto; gap:1px 10px; align-items:center; margin:8px 0 0; font-size:.86rem; }
.isv11-rg input{ grid-column:1 / -1; width:100%; margin:0; min-height:28px; accent-color:var(--fig-s); }
.isv11-two{ display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:8px; }
.isv11-red2{ margin:7px 0 0; border-left:4px solid var(--fig-k); background:var(--paper); border-radius:6px; padding:5px 10px; font:600 .9rem/1.6 var(--mono); }
.isv11-big{ text-align:center; font-weight:800; font-size:1.15rem; }
.isv11-ok{ color:var(--ok); } .isv11-no{ color:var(--pen); } .isv11-mut{ color:var(--graphite); font-size:.82rem; }
`;
  if (!document.getElementById('isv11-css')) { const s = document.createElement('style'); s.id = 'isv11-css'; s.textContent = CSS; document.head.appendChild(s); }
  const Tabs = ({ list, v, set, cols, mono, label }) => html`<div className=${'isv11-tabs' + (mono ? ' isv11-m' : '')} style=${{ gridTemplateColumns: `repeat(${cols || list.length}, minmax(0,1fr))` }} role="group" aria-label=${label}>${list.map((x, j) => html`<button key=${j} aria-pressed=${String(j === v)} onClick=${() => set(j)}>${x}</button>`)}</div>`;
  const Reset = ({ go, label }) => html`<div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${go}>${label || '↻ Reset'}</button></div>`;
  const nf = v => String(Math.round(v * 1e4) / 1e4);

  /* ── section 1: the Word window, part by part ── */
  function Win({ ar }) {
    const steps = [
      { en: '<b>Ribbon:</b> contains commands for working with the document, <b>organized by tabs</b>.', ar: 'الـ <b>Ribbon</b>: فيه كل الأوامر، <b>متقسمة على tabs</b>.' },
      { en: '<b>File tab:</b> a menu of basic functions: <b>Save, New, Print</b>.', ar: 'تبويب <b>File</b>: الحاجات الأساسية، يعني الحفظ ومستند جديد والطباعة.' },
      { en: '<b>Quick Access Toolbar:</b> buttons (icons) for common commands. Here: Save, Undo, Redo.', ar: 'الـ <b>Quick Access Toolbar</b>: زراير للأوامر اللي بتستخدمها كتير. هنا الحفظ والتراجع والإعادة.' },
      { en: '<b>Insertion point:</b> shows where text will appear when you begin typing.', ar: 'الـ <b>insertion point</b>: الخط اللي بينوّر ويطفي، وبيقولك الكلام هيتكتب فين.' },
      { en: '<b>Scroll bar:</b> on the right side of the window.', ar: 'الـ <b>scroll bar</b>: على يمين الشاشة.' },
      { en: '<b>Status bar:</b> displays information about the <b>current document and process</b>.', ar: 'الـ <b>status bar</b>: معلومات عن <b>المستند اللي مفتوح</b> واللي بيحصل فيه دلوقتي.' },
      { en: '<b>View buttons:</b> allow you to change views quickly.', ar: 'زراير الـ <b>views</b>: بتغيّر طريقة العرض بسرعة.' },
      { en: '<b>Zoom slider:</b> increases or decreases the size of the document <b>on-screen</b>. The printed page stays the same ‡.', ar: 'الـ <b>zoom slider</b>: بيكبّر ويصغّر المستند <b>على الشاشة بس</b>. الورقة المطبوعة زي ما هي ‡.' }
    ];
    const [i, ctl] = useSteps(steps.length, 3000), b = (j, cls, kids, l) => html`<button className=${(cls || '') + (i === j ? ' isv11-on' : '')} onClick=${() => ctl.go(j)} aria-label=${l}>${kids}</button>`;
    const st = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' };
    return html`<figure className="fig"><div className="fig-stage"><div className="isv11-w isv11-win" dir="ltr">
      <div className="isv11-r1">${b(2, '', html`<svg width="66" height="18" viewBox="0 0 66 18" ...${st}><path d="M3 3h10l2 2v10H3zM6 3v4h6V3M6 15v-5h6v5M26 6h8a4 4 0 0 1 0 8h-3M29 3l-3 3 3 3M60 6h-8a4 4 0 0 0 0 8h3M57 3l3 3-3 3" /></svg>`, 'Quick Access Toolbar')}<span>Document1 - Word</span></div>
      <div className="isv11-r2">${b(1, '', 'File', 'File tab')}<i>Home</i><i>Insert</i><i>Design</i><i>Layout</i></div>
      ${b(0, 'isv11-rb', ['Clipboard', 'Font', 'Paragraph', 'Styles'].map(x => html`<span key=${x}>${x}</span>`), 'Ribbon')}
      <div className="isv11-doc">${b(3, '', html`<span>Dear all,<br/>The lab starts at nine<span className="isv11-caret"></span></span>`, 'Insertion point')}
        ${b(4, '', html`<svg width="12" height="80" viewBox="0 0 12 80" ...${st}><path d="M2 8l4-5 4 5M2 72l4 5 4-5" /><rect x="2" y="16" width="8" height="24" rx="3" fill="currentColor" /></svg>`, 'Scroll bar')}</div>
      <div className="isv11-r5">${b(5, '', 'Page 1 of 1', 'Status bar')}${b(6, '', html`<svg width="52" height="16" viewBox="0 0 52 16" ...${st}><path d="M2 2h11v12H2zM5 6h5M5 10h5M20 2h11v12H20zM25.5 2v12M38 2h12v12H38zM38 6h12" /></svg>`, 'View buttons')}
        ${b(7, '', html`<svg width="78" height="16" viewBox="0 0 78 16" ...${st}><path d="M2 8h7M14 8h50M69 8h7M72.5 4.5v7" /><rect x="36" y="2" width="6" height="12" rx="2" fill="currentColor" /></svg>`, 'Zoom slider')}</div></div></div>
      <${Cap} en=${steps[i].en + (i === 0 ? ' Tap any part of the window.' : '')} ar=${steps[i].ar + (i === 0 ? ' اضغط على أي جزء في الشاشة.' : '')} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 2: one document in the five views ── */
  const VW = [
    ['Print Layout', 'How the document will look when it is <b>printed</b>: the page, the margins, the picture.', 'شكل الـ <b>Print Layout</b>: المستند زي ما هيطلع <b>مطبوع</b> بالظبط، بالورقة والهوامش والصورة.'],
    ['Full Screen Reading', 'Text in a format that is <b>easy to read</b>. It <b>hides the Ribbon</b>.', 'شكل الـ <b>Full Screen Reading</b>: كلام <b>مريح في القراءة</b>، و <b>الـ Ribbon مستخبي</b>.'],
    ['Web Layout', 'Simulates the document as a <b>Web page</b>: text and graphics appear as they would in a Web browser.', 'شكل الـ <b>Web Layout</b>: بيقلّد شكل المستند <b>كصفحة ويب</b>، الكلام والصور زي ما هيظهروا في المتصفح.'],
    ['Outline', 'Headings and text in <b>outline form</b>: you see the <b>structure</b> and reorganize easily.', 'شكل الـ <b>Outline</b>: العناوين والنص كهيكل، فتشوف <b>ترتيب المستند</b> وتعيد تنظيمه بسهولة.'],
    ['Draft', '<b>Only the text</b>, without its arrangement. <b>Pictures do not appear</b>, but they are still in the file ‡.', 'شكل الـ <b>Draft</b>: <b>النص بس</b> من غير ترتيبه في الصفحة. <b>الصور مش بتظهر</b>، بس لسه موجودة في الملف ‡.']];
  function Views({ ar }) {
    const [k, setK] = useState(0);
    const ln = (x, y, w, n, g = 9) => Array.from({ length: n }, (_, j) => html`<rect key=${x + '-' + y + '-' + j} x=${x} y=${y + j * g} width=${j === n - 1 ? w * .6 : w} height="4" rx="2" className="isv11-tx" />`);
    const pic = (x, y, w, h) => html`<g><rect x=${x} y=${y} width=${w} height=${h} rx="3" fill="color-mix(in srgb, var(--fig-k) 18%, var(--paper))" stroke="var(--fig-k)" /><path d=${`M${x + 4} ${y + h - 4}l${w * .3} ${-h * .55}l${w * .2} ${h * .3}l${w * .14} ${-h * .18}l${w * .26} ${h * .43}z`} fill="var(--fig-k)" /><circle cx=${x + w * .8} cy=${y + h * .25} r=${h * .11} fill="var(--fig-k)" /></g>`;
    const tt = (x, y, s, c) => html`<text x=${x} y=${y} fontSize="15" fontWeight="700" className=${c || ''}>${s}</text>`;
    const rib = html`<g><rect x="1" y="1" width="308" height="22" rx="4" fill="var(--paper-2)" stroke="var(--graphite)" /><text x="10" y="17" fontSize="14.5" className="isv11-mu">File  Home  Insert  Design  Layout</text></g>`;
    const V = [
      html`<g>${rib}<rect x="85" y="32" width="140" height="158" className="isv11-pg" />${tt(103, 62, 'My trip')}${ln(103, 72, 104, 3)}${pic(125, 102, 60, 40)}${ln(103, 152, 104, 3)}</g>`,
      html`<g><rect x="6" y="6" width="146" height="184" className="isv11-pg" /><rect x="158" y="6" width="146" height="184" className="isv11-pg" /><text x="20" y="40" fontSize="20" fontWeight="700">My trip</text>${ln(20, 56, 118, 6, 20)}${pic(180, 24, 100, 64)}${ln(172, 106, 118, 4, 20)}</g>`,
      html`<g>${rib}<rect x="1" y="30" width="308" height="160" className="isv11-pg" /><path d="M1 50H309" stroke="var(--graphite)" /><circle cx="13" cy="40" r="4" className="isv11-tx" /><circle cx="26" cy="40" r="4" className="isv11-tx" /><rect x="40" y="35" width="200" height="10" rx="5" className="isv11-tx" />${tt(12, 74, 'My trip')}${ln(12, 86, 286, 3)}${pic(12, 118, 90, 56)}${ln(114, 122, 184, 5, 11)}</g>`,
      html`<g>${rib}<rect x="1" y="30" width="308" height="160" className="isv11-pg" />${tt(12, 56, '⊕  My trip')}${tt(38, 82, '⊕  The plan')}<circle cx="70" cy="98" r="3.5" className="isv11-tx" />${ln(82, 96, 190, 2, 10)}${tt(38, 134, '⊕  The cost')}<circle cx="70" cy="150" r="3.5" className="isv11-tx" />${ln(82, 148, 190, 2, 10)}</g>`,
      html`<g>${rib}<rect x="1" y="30" width="308" height="160" className="isv11-pg" />${tt(12, 56, 'My trip')}${ln(12, 68, 280, 4, 12)}${tt(12, 134, 'The plan')}${ln(12, 146, 280, 3, 12)}</g>`][k];
    return html`<figure className="fig"><div className="fig-stage"><div className="isv11-w" dir="ltr"><${Tabs} list=${VW.map(x => x[0])} v=${k} set=${setK} cols=${3} label="Word views" />
      <svg className="isv11-svg" viewBox="0 0 310 192" role="img" aria-label=${'The same document in ' + VW[k][0] + ' view'}>${V}</svg></div></div>
      <${Cap} en=${'<b>' + VW[k][0] + ':</b> ' + VW[k][1]} ar=${VW[k][2]} showAr=${ar} /></figure>`;
  }

  /* ── section 4: the predefined margins, drawn to scale ── */
  const MG = [['Normal', 1, 1], ['Narrow', .5, .5], ['Moderate', 1, .75], ['Wide', 1, 2], ['Mirrored', 1, 1.25], ['Office 2003', 1, 1.25]];
  function Margins({ ar }) {
    const [k, setK] = useState(0), [nm, tb, lr] = MG[k], mir = k === 4, u = mir ? 15 : 16;
    const pg = (x, l, r) => html`<g key=${x}><rect x=${x} y="24" width=${8.5 * u} height=${11 * u} className="isv11-pg" /><rect x=${x + l * u} y=${24 + tb * u} width=${(8.5 - l - r) * u} height=${(11 - 2 * tb) * u} fill="color-mix(in srgb, var(--fig-k) 16%, var(--paper))" stroke="var(--fig-k)" strokeWidth="1.6" strokeDasharray="5 3" />
      ${Array.from({ length: Math.floor((11 - 2 * tb) * u / 12) - 1 }, (_, j) => html`<rect key=${j} x=${x + l * u + 5} y=${24 + tb * u + 8 + j * 12} width=${(8.5 - l - r) * u - 10} height="4" rx="2" className="isv11-tx" />`)}</g>`;
    const t = (x, y, s, a = 'middle') => html`<text x=${x} y=${y} fontSize="15" textAnchor=${a} className="isv11-k">${s}</text>`, q = v => v + '"', yb = 24 + 11 * u + 18;
    return html`<figure className="fig"><div className="fig-stage"><div className="isv11-w" dir="ltr"><${Tabs} list=${MG.map(x => x[0])} v=${k} set=${setK} cols=${3} label="Predefined margins" />
      <svg className="isv11-svg" viewBox="0 0 310 222" role="img" aria-label=${nm + ' margins'}>${mir ? html`<g>${pg(26, 1, 1.25)}${pg(26 + 8.5 * u + 2, 1.25, 1)}${t(155, 16, 'top 1"  ·  bottom 1"')}${t(26, yb, 'outside 1"', 'start')}${t(155, yb, 'inside 1.25"')}${t(284, yb, 'outside 1"', 'end')}</g>`
        : html`<g>${pg(87, lr, lr)}${t(155, 16, 'top ' + q(tb))}${t(155, yb, 'bottom ' + q(tb))}${t(80, 116, 'left ' + q(lr), 'end')}${t(230, 116, 'right ' + q(lr), 'start')}</g>`}</svg></div></div>
      <${Cap} en=${['<b>Normal:</b> 1 inch on all four sides.', '<b>Narrow:</b> half an inch on all sides, so more text fits.', '<b>Moderate:</b> 1" top and bottom, 0.75" left and right.', '<b>Wide:</b> 1" top and bottom, 2" left and right.', '<b>Mirrored:</b> two facing pages, like a book: inside 1.25", outside 1".', '<b>Office 2003 Default:</b> 1" top and bottom, 1.25" left and right.'][k] + (k === 0 ? ' The page is drawn to scale (8.5" x 11", our choice).' : '')}
        ar=${['هامش <b>Normal</b>: واحد inch من الأربع نواحي.', 'هامش <b>Narrow</b>: نص inch من كل ناحية، فبياخد كلام أكتر.', 'هامش <b>Moderate</b>: واحد inch فوق وتحت، وعلى الجنبين 0.75.', 'هامش <b>Wide</b>: واحد inch فوق وتحت، واتنين على الجنبين.', 'هامش <b>Mirrored</b>: صفحتين قصاد بعض زي الكتاب. من جوّه 1.25 ومن برّه 1.', 'هامش <b>Office 2003 Default</b>: واحد inch فوق وتحت، وعلى الجنبين 1.25.'][k] + (k === 0 ? ' الورقة مرسومة بمقياس رسم مظبوط.' : '')} showAr=${ar} /></figure>`;
  }

  /* ── section 5: a keyboard simulator for the insertion point (our own text) ── */
  const DOC = [['Press a key and watch me', 'move in this document.', 'Ctrl makes a bigger jump.'], ['This is the second page.', 'It has three lines too.', 'The document ends here.']];
  const LN = DOC.flat();
  const MOVES = {
    '→': ['Right one character', 'حرف واحد لليمين', (l, c) => c < LN[l].length ? [l, c + 1] : l < 5 ? [l + 1, 0] : [l, c]],
    '←': ['Left one character', 'حرف واحد للشمال', (l, c) => c > 0 ? [l, c - 1] : l > 0 ? [l - 1, LN[l - 1].length] : [l, c]],
    '↑': ['To the previous line', 'للسطر اللي قبله', (l, c) => l > 0 ? [l - 1, Math.min(c, LN[l - 1].length)] : [l, c]],
    '↓': ['To the next line', 'للسطر اللي بعده', (l, c) => l < 5 ? [l + 1, Math.min(c, LN[l + 1].length)] : [l, c]],
    'Home': ['To the beginning of the line', 'لأول السطر', l => [l, 0]],
    'End': ['To the end of the line', 'لآخر السطر', l => [l, LN[l].length]],
    'Page Up': ['To the previous page', 'للصفحة اللي قبلها', (l, c) => l > 2 ? [0, 0] : [l, c]],
    'Page Down': ['To the next page', 'للصفحة اللي بعدها', (l, c) => l < 3 ? [3, 0] : [l, c]],
    'Ctrl →': ['To the beginning of the next word', 'لأول الكلمة اللي بعدها', (l, c) => { const m = LN[l].slice(c).match(/^\S*\s+/); return m ? [l, c + m[0].length] : l < 5 ? [l + 1, 0] : [l, LN[l].length]; }],
    'Ctrl ←': ['To the beginning of the previous word', 'لأول الكلمة اللي قبلها', (l, c) => { if (c === 0) return l > 0 ? [l - 1, LN[l - 1].lastIndexOf(' ') + 1] : [l, c]; const m = LN[l].slice(0, c).match(/\S+\s*$/); return [l, c - m[0].length]; }],
    'Ctrl Home': ['To the beginning of the document', 'لأول المستند كله', () => [0, 0]],
    'Ctrl End': ['To the end of the document', 'لآخر المستند كله', () => [5, LN[5].length]] };
  function Keys({ ar }) {
    const [p, setP] = useState([1, 5]), [ct, setCt] = useState(false), [last, setLast] = useState(null);
    const K = ['←', '→', '↑', '↓', 'Home', 'End', 'Page Up', 'Page Down'], nm = k => ct ? 'Ctrl ' + k : k;
    const press = k => { const m = MOVES[nm(k)]; if (!m) return; const q = m[2](p[0], p[1]); setLast([nm(k), m, q[0] === p[0] && q[1] === p[1]]); setP(q); };
    const say = s => s.replace('Ctrl ', 'Ctrl + ').replace('→', 'right arrow').replace('←', 'left arrow').replace('↑', 'Up arrow').replace('↓', 'Down arrow').replace(/^r/, 'R').replace(/^l/, 'L');
    return html`<figure className="fig"><div className="fig-stage"><div className="isv11-w" dir="ltr">
      ${DOC.map((pg, g) => html`<div key=${g} className="isv11-pp"><small>Page ${g + 1}</small>${pg.map((s, j) => html`<div key=${j}>${s}${p[0] === g * 3 + j && html`<em style=${{ left: p[1] + 'ch' }}></em>`}</div>`)}</div>`)}
      <div className="isv11-keys"><button className="isv11-ct" aria-pressed=${String(ct)} onClick=${() => setCt(!ct)}>${ct ? 'Ctrl is held down' : 'Hold Ctrl'}</button>
        ${K.map(k => html`<button key=${k} disabled=${!MOVES[nm(k)]} onClick=${() => press(k)}>${k}</button>`)}</div></div></div>
      <${Cap} en=${last ? '<b>' + say(last[0]) + ':</b> ' + last[1][0].toLowerCase() + '.' + (last[2] ? ' It is already there.' : last[0] === 'Ctrl ←' ? ' (From the middle of a word it stops first at the start of that word ‡.)' : '') : 'The red line is the insertion point. Press a key, then hold <b>Ctrl</b> and press the same key again.'}
        ar=${last ? 'النتيجة: راح <b>' + last[1][1] + '</b>.' + (last[2] ? ' هو أصلًا هناك.' : last[0] === 'Ctrl ←' ? ' ولو كان في نص كلمة بيقف عند أولها الأول ‡.' : '') : 'الخط الأحمر هو مكان الكتابة. دوس على أي زرار، وبعدين علّم على <b>Ctrl</b> ودوس نفس الزرار تاني.'} showAr=${ar} />
      <${Reset} go=${() => { setP([1, 5]); setCt(false); setLast(null); }} /></figure>`;
  }

  /* ── section 9: less than 50 against between 0 and 50 (our own values) ── */
  function Cond({ ar }) {
    const [k, setK] = useState(0), [v, setV] = useState(50), C = [72, 50, 0, -5, 35, 90], hit = x => k ? x >= 0 && x <= 50 : x < 50;
    return html`<figure className="fig"><div className="fig-stage"><div className="isv11-w" dir="ltr"><${Tabs} list=${['less than 50', 'between 0 and 50']} v=${k} set=${setK} label="Rule" />
      <div className="isv11-bar" style=${{ flexWrap: 'wrap', gap: '4px 10px', fontFamily: 'var(--body)' }}><span>Cell Value</span><span className="isv11-no">${k ? 'between' : 'less than'}</span><span>${k ? '0 and 50' : '50'}</span></div>
      <div className="isv11-sh" style=${{ gridTemplateColumns: '30px repeat(3, minmax(0,1fr))' }}><span className="isv11-h"></span>${['A', 'B', 'C'].map(c => html`<span key=${c} className="isv11-h">${c}</span>`)}
        ${[0, 1].map(r => [html`<span key=${'h' + r} className="isv11-h">${r + 1}</span>`, ...[0, 1, 2].map(c => html`<span key=${r + '-' + c} className=${hit(C[r * 3 + c]) ? 'isv11-red' : ''}>${C[r * 3 + c]}</span>`)])}
        <span className="isv11-h">3</span><span className=${'isv11-on ' + (hit(v) ? 'isv11-red' : '')}>${v}</span><span></span><span></span></div>
      <label className="isv11-rg"><span>Change the value in A3</span><b>${v}</b><input type="range" min="-10" max="60" step="1" value=${v} onInput=${e => setV(+e.target.value)} onChange=${() => {}} aria-label="Value of cell A3" /></label></div></div>
      <${Cap} en=${k ? "The rule in the slide's <b>picture</b>. Between <b>includes both ends</b>: 0 and 50 are coloured. A negative number is not." : "The rule in the slide's <b>text</b>. 50 is not less than itself, so it stays white. A negative number is coloured."}
        ar=${k ? 'دي قاعدة <b>الصورة</b> اللي في السلايد. الـ between <b>بيشمل الطرفين</b>، فالصفر والـ 50 بيتلوّنوا، والسالب لأ.' : 'دي قاعدة <b>كلام</b> السلايد. الـ 50 مش أقل من نفسها فمش بتتلوّن، والرقم السالب بيتلوّن.'} showAr=${ar} />
      <${Reset} go=${() => { setK(0); setV(50); }} /></figure>`;
  }

  /* ── section 10: type something in a cell; our own small parser, one operation at a time ── */
  function lex(s, V) {
    const out = [], re = /\s*(\d+\.?\d*|\.\d+|[A-Za-z]\d+|[-+*/()])/y; let m, at = 0;
    while (at < s.length) { re.lastIndex = at; m = re.exec(s); if (!m) return s.slice(at).trim() ? null : out; at = re.lastIndex; const t = m[1], prev = out[out.length - 1];
      if (/^[A-Za-z]/.test(t)) { const v = V[t.toUpperCase()]; if (v == null) return null; out.push(v); }
      else if (/[\d.]/.test(t)) { if (prev === '~') { out.pop(); out.push(-t); } else out.push(+t); }
      else if (t === '-' && (prev == null || (typeof prev === 'string' && prev !== ')'))) out.push('~');
      else out.push(t); }
    return out.includes('~') ? null : out;
  }
  const show = a => a.map((x, i) => typeof x === 'number' ? (x < 0 && i ? '(' + nf(x) + ')' : nf(x)) : x).join('');
  function run(s, V) {
    let a = lex(s, V); if (!a || !a.length) return { err: 1 }; const st = [show(a)];
    for (let g = 0; g < 40; g++) {
      if (a.length === 1) return typeof a[0] === 'number' ? { v: a[0], st } : { err: 1 };
      const c = a.indexOf(')'), o = c < 0 ? -1 : a.lastIndexOf('(', c); if (c >= 0 && o < 0) return { err: 1 };
      const lo = o + 1, hi = c < 0 ? a.length : c;
      if (c >= 0 && hi - lo === 1 && typeof a[lo] === 'number') { a = [...a.slice(0, o), a[lo], ...a.slice(c + 1)]; const w = show(a); if (w !== st[st.length - 1]) st.push(w); continue; }
      let k = -1; for (const ops of ['*/', '+-']) { for (let j = lo; j < hi; j++) if (typeof a[j] === 'string' && ops.includes(a[j])) { k = j; break; } if (k >= 0) break; }
      const x = a[k - 1], y = a[k + 1]; if (k < 0 || k - 1 < lo || k + 1 >= hi || typeof x !== 'number' || typeof y !== 'number') return { err: 1 };
      if (a[k] === '/' && y === 0) return { div: 1, st };
      const r = a[k] === '*' ? x * y : a[k] === '/' ? x / y : a[k] === '+' ? x + y : x - y;
      const solo = o >= 0 && lo === k - 1 && hi === k + 2;
      a = solo ? [...a.slice(0, o), r, ...a.slice(c + 1)] : [...a.slice(0, k - 1), r, ...a.slice(k + 2)]; st.push(show(a));
    }
    return { err: 1 };
  }
  const EX = ['5+3', '=5+3', '=8*5+3', '=2+3*4', '=(2+3)*4', '=A1*B1', '=A1/B1', '=a1/100', '=A1+B1/2'];
  function Formula({ ar }) {
    const [s, setS] = useState('5+3'), [a, setA] = useState(5), [b, setB] = useState(5), x = s.trim();
    let kind, res, st = [], en, a2;
    if (!x) { kind = 'Empty cell'; res = ''; en = 'Type something, or tap an example.'; a2 = 'اكتب أي حاجة، أو دوس على مثال.'; }
    else if (x[0] === '=') { kind = 'Formula'; const r = run(x.slice(1), { A1: a, B1: b }); st = r.st || [];
      if (r.err) { res = '?'; en = 'This small sheet cannot read it. Use numbers, A1, B1, brackets and * / + -.'; a2 = 'الشيت الصغير ده مش فاهمها. استخدم أرقام و A1 و B1 وأقواس وعلامات الحساب.'; }
      else if (r.div) { res = '#DIV/0!'; en = 'Excel cannot divide by 0, so it shows this error ‡.'; a2 = 'مينفعش نقسم على صفر، فالـ Excel بيطلّع الـ error ده ‡.'; }
      else { res = nf(r.v); en = 'It starts with <b>=</b>, so Excel calculates it: brackets, then * and /, then + and - ‡.'; a2 = 'أولها <b>علامة يساوي</b>، فالـ Excel بيحسبها: الأقواس، وبعدها الضرب والقسمة، وبعدها الجمع والطرح ‡.'; } }
    else if (/^-?(\d+\.?\d*|\.\d+)%?$/.test(x)) { kind = 'Constant'; res = x; en = '<b>Constant:</b> any number.'; a2 = 'ده <b>constant</b>، يعني رقم ثابت.'; }
    else if (/^[-+]/.test(x) || /^\d+[-/]\d+([-/]\d+)?$/.test(x)) { kind = 'Be careful'; res = '?'; en = 'Excel may read this as a formula or as a date ‡. For a calculation, start with <b>=</b>.'; a2 = 'ممكن الـ Excel يفهمها معادلة أو تاريخ ‡. لو عايز تحسب، ابدأ بـ <b>علامة يساوي</b>.'; }
    else { kind = 'Label'; res = x; en = /\d\s*[-+*/]\s*\d/.test(x) ? '<b>No = sign</b>, so nothing is calculated. Excel simply displays the text.' : '<b>Label:</b> anything that is just text.'; a2 = /\d\s*[-+*/]\s*\d/.test(x) ? 'مفيش <b>علامة يساوي</b>، فمفيش حساب. الـ Excel بيعرض الكلام زي ما هو.' : 'ده <b>label</b>، يعني أي نص.'; }
    const uses = /[a-b]1/i.test(x) && x[0] === '=';
    return html`<figure className="fig"><div className="fig-stage"><div className="isv11-w" dir="ltr"><${Tabs} list=${EX} v=${EX.indexOf(s)} set=${j => setS(EX[j])} cols=${3} mono=${true} label="Examples" />
      <div className="isv11-bar"><i>fx</i><input value=${s} maxLength="22" spellCheck="false" autoComplete="off" onInput=${e => setS(e.target.value)} onChange=${() => {}} aria-label="Type in cell C1" /></div>
      <div className="isv11-sh" style=${{ gridTemplateColumns: '30px 1fr 1fr 1.7fr' }}>${['', 'A', 'B', 'C'].map((c, j) => html`<span key=${j} className="isv11-h">${c}</span>`)}<span className="isv11-h">1</span><span className=${uses && /a1/i.test(x) ? 'isv11-fl' : ''}>${a}</span><span className=${uses && /b1/i.test(x) ? 'isv11-fl' : ''}>${b}</span><span className="isv11-on" style=${{ fontWeight: 700, overflow: 'hidden', textAlign: kind === 'Label' ? 'left' : 'right' }}>${res}</span></div>
      <div className="isv11-red2" style=${{ minHeight: '7.2em' }}><span style=${{ font: '700 .86rem/1.5 var(--body)', color: 'var(--fig-k)' }}>${kind}</span>${st.map((l, j) => html`<div key=${j}>${j ? '= ' : ''}${l}</div>`)}</div>
      <div className="isv11-two"><label className="isv11-rg"><span>A1</span><b>${a}</b><input type="range" min="0" max="20" value=${a} onInput=${e => setA(+e.target.value)} onChange=${() => {}} aria-label="Value of A1" /></label><label className="isv11-rg"><span>B1</span><b>${b}</b><input type="range" min="0" max="20" value=${b} onInput=${e => setB(+e.target.value)} onChange=${() => {}} aria-label="Value of B1" /></label></div></div></div>
      <${Cap} en=${en} ar=${a2} showAr=${ar} /><${Reset} go=${() => { setS('5+3'); setA(5); setB(5); }} /></figure>`;
  }

  /* ── section 11: one formula in C1, filled over nine cells ── */
  const RF = [['A1', 0, 0], ['$A$1', 1, 1], ['A$1', 0, 1], ['$A1', 1, 0]];
  function Copy({ ar }) {
    const [k, setK] = useState(0), [s, setS] = useState(null), [, fc, fr] = RF[k], L = 'ABCDEFG';
    const at = (r, c) => { const cc = fc ? 0 : c, rr = fr ? 1 : r + 1; return { col: L[cc], row: rr, cc, el: html`=${fc ? '$' : ''}${cc ? html`<u>${L[cc]}</u>` : L[cc]}${fr ? '$' : ''}${rr > 1 ? html`<u>${rr}</u>` : rr}` }; };
    const src = s ? at(s[0], s[1]) : null, tgt = (r, c) => src && src.cc === c && src.row === r + 1;
    return html`<figure className="fig"><div className="fig-stage"><div className="isv11-w" dir="ltr"><${Tabs} list=${RF.map(x => '=' + x[0])} v=${k} set=${j => { setK(j); setS(null); }} mono=${true} label="Reference typed in D1" />
      <div className="isv11-sh" style=${{ gridTemplateColumns: '22px repeat(3, minmax(0,.55fr)) repeat(3, minmax(0,1fr))' }}><span className="isv11-h"></span>${['A', 'B', 'C', 'D', 'E', 'F'].map(c => html`<span key=${c} className="isv11-h" style=${{ padding: '4px 0' }}>${c}</span>`)}
        ${[0, 1, 2].map(r => [html`<span key=${'h' + r} className="isv11-h" style=${{ padding: '4px 0' }}>${r + 1}</span>`, ...[0, 1, 2].map(c => html`<span key=${'v' + r + c} className=${tgt(r, c) ? 'isv11-fl' : ''} style=${{ padding: '4px 0', color: 'var(--graphite)' }}>${(r + 1) * 10 + c + 1}</span>`),
          ...[0, 1, 2].map(c => html`<button key=${'f' + r + c} aria-label=${'Cell ' + L[c + 3] + (r + 1)} className=${s && s[0] === r && s[1] === c ? 'isv11-on' : ''} style=${{ padding: '4px 0', fontWeight: !r && !c ? 700 : 500 }} onClick=${() => setS([r, c])}>${at(r, c).el}</button>`)])}</div>
      <p className="isv11-card">${src ? html`<span>Cell <b>${L[s[1] + 3]}${s[0] + 1}</b> reads cell <b>${src.col}${src.row}</b> and shows <b>${src.row * 10 + src.cc + 1}</b>.</span>` : html`<span>Typed in <b>D1</b>, then copied over D1:F3. Tap a cell on the right to see which cell it reads.</span>`}</p></div></div>
      <${Cap} en=${['<b>Relative:</b> the column <b>and</b> the row change with the copy (the coloured parts).', '<b>Absolute:</b> the column and the row do not change. Every copy reads A1.', '<b>$ before the row:</b> the row does not change, the column does.', '<b>$ before the column:</b> the column does not change, the row does.'][k]}
        ar=${['عنوان <b>relative</b>: العمود <b>والصف</b> بيتغيروا مع النسخ (الأجزاء الملونة).', 'عنوان <b>absolute</b>: لا العمود ولا الصف بيتغير. كل النسخ بتقرا A1.', 'الدولار <b>قبل الصف</b>: الصف ثابت، والعمود بيتغير.', 'الدولار <b>قبل العمود</b>: العمود ثابت، والصف بيتغير.'][k]} showAr=${ar} /></figure>`;
  }

  /* ── section 11: the tax example with and without $ (our own numbers, as in the notes) ── */
  function Tax({ ar }) {
    const steps = [
      { en: 'Our prices are in B2:B4 and the tax rate is in <b>E1</b>. We want the tax of every price.', ar: 'الأسعار عندنا في العمود B، ونسبة الضريبة في <b>E1</b>. وعايزين ضريبة كل سعر.' },
      { en: 'Type <code>=B2*E1</code> in C2, without $. The first answer is right: 200 x 0.14 = <b>28</b>.', ar: 'اكتب في C2 المعادلة <code>=B2*E1</code> من غير دولار. أول ناتج صح: <b>28</b>.' },
      { en: 'Copy it down. The rate moved too: C3 reads <b>E2</b> and C4 reads <b>E3</b>. They are empty, so the answers are <b>0</b>.', ar: 'انسخها لتحت. خلية الضريبة اتحركت هي كمان: C3 بتقرا <b>E2</b> و C4 بتقرا <b>E3</b>، والاتنين فاضيين، فالناتج <b>صفر</b>.' },
      { en: 'Now lock the rate: <code>=B2*$E$1</code>. C2 still shows 28.', ar: 'دلوقتي ثبّت خلية الضريبة: <code>=B2*$E$1</code>. و C2 لسه 28.' },
      { en: 'Copy it down. The price moves, the rate stays: 350 x 0.14 = <b>49</b> and 80 x 0.14 = <b>11.2</b>.', ar: 'انسخها لتحت. السعر بيتحرك والضريبة ثابتة، فالنواتج <b>49</b> و <b>11.2</b>.' }
    ];
    const [i, ctl] = useSteps(5, 3800), P = [200, 350, 80], ab = i >= 3, n = [0, 1, 3, 1, 3][i];
    const c = (x, k, cls, st) => html`<span key=${k} className=${cls || ''} style=${Object.assign({ padding: '4px 2px' }, st)}>${x}</span>`;
    return html`<figure className="fig"><div className="fig-stage"><div className="isv11-w" dir="ltr"><div className="isv11-sh" style=${{ gridTemplateColumns: '22px 1fr 1fr .5fr .8fr' }}>
      ${['', 'B', 'C', 'D', 'E'].map((x, j) => c(x, 'h' + j, 'isv11-h'))}
      ${c(1, 'r1', 'isv11-h')}${c('Price', 'b1', 'isv11-lb')}${c('Tax', 'c1', 'isv11-lb')}${c('', 'd1')}${c('14%', 'e1', i >= 1 ? 'isv11-fl' : '', { fontWeight: 700 })}
      ${P.map((p, j) => { const on = j < n, bad = on && !ab && j > 0; return [c(j + 2, 'r' + j, 'isv11-h'), c(p, 'b' + j), c(on ? (bad ? '0' : nf(p * .14)) : '', 'c' + j, bad ? 'isv11-bad' : on ? 'isv11-on' : '', { fontWeight: 700 }), c('', 'd' + j), c('', 'e' + j, i === 2 && j < 2 ? 'isv11-bad' : '')]; })}</div>
      <div className="isv11-red2" style=${{ minHeight: '5.2em' }}>${P.map((p, j) => html`<div key=${j} className=${pop(j < n)}>C${j + 2}:  =B${j + 2}*${ab ? '$E$1' : html`<span className=${j ? 'isv11-no' : ''}>E${j + 1}</span>`}</div>`)}</div></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 12: the five functions on the lab's eight numbers ── */
  const NUM = [9, 7, 6, 7, 8, 4, 3, 9], FN = ['SUM', 'AVERAGE', 'COUNT', 'MAX', 'MIN'];
  function Funcs({ ar }) {
    const [k, setK] = useState(0), [off, setOff] = useState([]);
    const v = NUM.filter((_, j) => !off.includes(j)), n = v.length, sum = v.reduce((a, b) => a + b, 0), f = FN[k], pick = k === 3 ? Math.max(...v) : k === 4 ? Math.min(...v) : null;
    const r = k === 0 ? sum : k === 1 ? (n ? nf(sum / n) : '#DIV/0!') : k === 2 ? n : n ? pick : 0;
    const how = !n ? 'no numbers' : k === 0 ? v.join(' + ') : k === 1 ? sum + ' / ' + n : k === 2 ? 'cells with numbers' : k === 3 ? 'the biggest' : 'the smallest';
    return html`<figure className="fig"><div className="fig-stage"><div className="isv11-w isv11-two" dir="ltr" style=${{ gridTemplateColumns: 'minmax(0,.85fr) minmax(0,1.15fr)' }}>
      <div className="isv11-sh" style=${{ gridTemplateColumns: '26px 1fr' }}><span className="isv11-h"></span><span className="isv11-h">A</span>${NUM.map((x, j) => [html`<span key=${'h' + j} className="isv11-h">${j + 1}</span>`, html`<button key=${j} aria-label=${'Cell A' + (j + 1)} className=${off.includes(j) ? '' : pick == null ? 'isv11-fl' : x === pick ? 'isv11-on isv11-fl' : ''} style=${off.includes(j) ? { fontFamily: 'var(--body)', color: 'var(--graphite)' } : null} onClick=${() => setOff(off.includes(j) ? off.filter(y => y !== j) : off.concat(j))}>${off.includes(j) ? 'absent' : x}</button>`])}</div>
      <div><${Tabs} list=${FN} v=${k} set=${setK} cols=${1} label="Function" /><div className="isv11-red2" style=${{ fontSize: '.84rem', padding: '5px 7px' }}>=${f}(A1:A8)<div className="isv11-mut" style=${{ fontFamily: 'var(--body)', minHeight: '2.6em', lineHeight: 1.3 }}>${how}</div><div className="isv11-big">${r}</div></div></div></div></div>
      <${Cap} en=${['<b>SUM</b> returns the total.', '<b>AVERAGE</b> returns the arithmetic mean: the total divided by how many numbers.', '<b>COUNT</b> returns how many cells contain numbers.', '<b>MAX</b> returns the maximum number.', '<b>MIN</b> returns the minimum number.'][k] + (off.length ? ' Text cells are skipped ‡.' : ' Tap a cell to turn it into text.')}
        ar=${['الـ <b>SUM</b> بترجع المجموع.', 'الـ <b>AVERAGE</b> بترجع المتوسط: المجموع على عدد الأرقام.', 'الـ <b>COUNT</b> بترجع عدد الخلايا اللي فيها أرقام.', 'الـ <b>MAX</b> بترجع أكبر رقم.', 'الـ <b>MIN</b> بترجع أصغر رقم.'][k] + (off.length ? ' والخلايا اللي فيها نص مش بتتحسب ‡.' : ' دوس على أي خلية تتحول لنص.')} showAr=${ar} />
      <${Reset} go=${() => { setK(0); setOff([]); }} /></figure>`;
  }

  /* ── section 13: the route of the IF function (our own scores, as in the notes) ── */
  function If({ ar }) {
    const [s, setS] = useState(75), [ge, setGe] = useState(0), op = ge ? '>=' : '>', ok = x => ge ? x >= 60 : x > 60, y = ok(s);
    const S0 = [75, 60, 48, 61], arw = (d, on) => html`<path d=${d} fill="none" stroke=${on ? 'var(--fig-k)' : 'var(--graphite)'} strokeWidth=${on ? 3.4 : 1.6} opacity=${on ? 1 : .45} strokeLinejoin="round" />`;
    const bx = (x, w, t, on, c) => html`<g opacity=${on ? 1 : .45}><rect x=${x} y="104" width=${w} height="34" rx="7" fill=${on ? `color-mix(in srgb, ${c} 20%, var(--paper))` : 'var(--paper)'} stroke=${on ? c : 'var(--graphite)'} strokeWidth=${on ? 2.6 : 1.4} /><text x=${x + w / 2} y="127" textAnchor="middle" fontSize="17" fontWeight="700">${t}</text></g>`;
    return html`<figure className="fig"><div className="fig-stage"><div className="isv11-w" dir="ltr"><${Tabs} list=${['B2 > 60', 'B2 >= 60 ‡']} v=${ge} set=${setGe} mono=${true} label="Logical test" />
      <div className="isv11-bar" style=${{ justifyContent: 'center', fontSize: '.86rem', padding: '5px 4px' }}>=IF(B2${op}60,"Pass","Fail")</div>
      <svg className="isv11-svg" viewBox="0 0 310 142" role="img" aria-label=${'Is ' + s + ' ' + op + ' 60? ' + (y ? 'TRUE, Pass' : 'FALSE, Fail')}><path d="M155 4L254 34L155 64L56 34Z" fill="var(--paper)" stroke="var(--fig-k)" strokeWidth="2.2" /><text x="155" y="40" textAnchor="middle" fontSize="18" fontWeight="700">${s} ${op} 60 ?</text>
        ${arw('M56 34H50V100M44 92l6 9 6-9', y)}${arw('M254 34H260V100M254 92l6 9 6-9', !y)}<text x="58" y="86" fontSize="15" className=${y ? 'isv11-k' : 'isv11-mu'}>TRUE</text><text x="252" y="86" fontSize="15" textAnchor="end" className=${y ? 'isv11-mu' : 'isv11-k'}>FALSE</text>${bx(4, 92, 'Pass', y, 'var(--ok)')}${bx(214, 92, 'Fail', !y, 'var(--pen)')}</svg>
      <label className="isv11-rg"><span>Score in B2</span><b>${s}</b><input type="range" min="40" max="80" value=${s} onInput=${e => setS(+e.target.value)} onChange=${() => {}} aria-label="Score in B2" /></label>
      <div className="isv11-sh" style=${{ gridTemplateColumns: 'auto repeat(4, minmax(0,1fr))', marginTop: '8px' }}><span className="isv11-h">Score</span>${S0.map(x => html`<span key=${x}>${x}</span>`)}<span className="isv11-h">Result</span>${S0.map(x => html`<span key=${x} className=${'isv11-lb ' + (ok(x) ? 'isv11-ok' : 'isv11-no')}>${ok(x) ? 'Pass' : 'Fail'}</span>`)}</div></div></div>
      <${Cap} en=${ge ? 'With <b>&gt;=</b> a score of exactly 60 passes too ‡.' : s === 60 ? '<b>60 is not bigger than 60</b>, so the test is FALSE and the student fails.' : 'The test is TRUE or FALSE, so <b>only two results</b> are possible. Move the score to exactly 60.'}
        ar=${ge ? 'مع علامة <b>أكبر من أو يساوي</b>، اللي جاب 60 بالظبط ينجح كمان ‡.' : s === 60 ? 'الـ <b>60 مش أكبر من 60</b>، فالشرط FALSE والطالب ساقط.' : 'الشرط يا TRUE يا FALSE، يعني <b>نتيجتين بس</b>. حرّك الدرجة لحد 60 بالظبط وشوف.'} showAr=${ar} />
      <${Reset} go=${() => { setS(75); setGe(0); }} /></figure>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'is-lab-window': Win, 'is-lab-views': Views, 'is-lab-margins': Margins, 'is-lab-keys': Keys, 'is-lab-condfmt': Cond, 'is-lab-formula': Formula, 'is-lab-copy': Copy, 'is-lab-tax': Tax, 'is-lab-functions': Funcs, 'is-lab-if': If });
})();

/* ── part L12 ── */
/* ── part L12 ── */
// Introduction to Information Systems visuals, Lecture 12 (Lab 2: ER diagrams and Microsoft Access): the ten symbols, the CAR diagram, the ONE ... how many question, the company text read phrase by phrase,
// the full company ERD, the Online Sales System with crow's feet, ERD to tables, a form with its buttons, the Lab 8 query with criteria, append / delete / update. Everything comes from the lecture's notes; our own sample rows say so.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar, pop } = window.FIGKIT;
  const CSS = `
.isv12-w{ max-width:460px; margin:0 auto; color:var(--ink); font-size:.87rem; line-height:1.35; }
.isv12-svg{ display:block; width:100%; height:auto; max-width:460px !important; margin:0 auto; }
.isv12-svg text{ fill:var(--ink); font-family:var(--body); }
.isv12-svg text.isv12-k{ fill:var(--fig-k); font-weight:800; } .isv12-svg text.isv12-b{ font-weight:700; } .isv12-svg text.isv12-mu{ fill:var(--graphite); }
.isv12-sh{ fill:var(--paper); stroke:var(--graphite); stroke-width:1.6; transition:fill .4s, stroke .4s; }
.isv12-sh.isv12-ent{ fill:color-mix(in srgb, var(--graphite) 16%, var(--paper)); }
.isv12-sh.isv12-on{ fill:color-mix(in srgb, var(--fig-k) 22%, var(--paper)); stroke:var(--fig-k); stroke-width:2.4; }
.isv12-in{ fill:none; stroke:var(--graphite); stroke-width:1.4; } .isv12-in.isv12-on{ stroke:var(--fig-k); }
.isv12-ln{ fill:none; stroke:var(--graphite); stroke-width:1.7; } .isv12-ln.isv12-on{ stroke:var(--fig-k); stroke-width:2.6; }
.isv12-g2{ display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:6px; }
.isv12-g2 button{ font:600 .82rem/1.2 var(--body); color:var(--ink); background:var(--paper); border:1.5px solid var(--line); border-radius:9px; padding:5px 3px 6px; cursor:pointer; min-height:62px; }
.isv12-g2 button[aria-pressed="true"]{ border-color:var(--fig-k); box-shadow:0 0 0 1.5px var(--fig-k); }
.isv12-g2 svg{ width:96px !important; height:34px !important; margin:0 auto 2px !important; }
.isv12-tabs{ display:flex; flex-wrap:wrap; gap:5px; margin:0 0 8px; }
.isv12-tabs button{ flex:1 1 auto; font:700 .8rem/1.15 var(--body); min-height:34px; padding:4px 7px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.isv12-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.isv12-txt{ margin:0 0 8px; padding:7px 9px; border-radius:8px; background:var(--paper); border:1px solid var(--line); font-size:.84rem; line-height:1.42; color:var(--graphite); }
.isv12-txt mark{ background:color-mix(in srgb, var(--fig-k) 26%, var(--paper)); color:var(--ink); border-radius:3px; padding:0 1px; font-weight:700; }
.isv12-txt i{ font-style:normal; color:var(--ink); }
.isv12-card{ border:1.5px solid var(--graphite); border-radius:8px; overflow:hidden; background:var(--paper); margin-top:7px; }
.isv12-card.isv12-new{ border-color:var(--fig-k); box-shadow:0 0 0 1px var(--fig-k); }
.isv12-card > b{ display:block; padding:3px 9px; background:color-mix(in srgb, var(--graphite) 16%, var(--paper)); font:800 .82rem/1.35 var(--mono, monospace); }
.isv12-card.isv12-new > b{ background:color-mix(in srgb, var(--fig-k) 24%, var(--paper)); }
.isv12-card > div{ display:flex; flex-wrap:wrap; gap:4px 6px; padding:6px 8px; }
.isv12-f{ font:600 .8rem/1.35 var(--mono, monospace); border:1px solid var(--line); border-radius:5px; padding:1px 5px; white-space:nowrap; }
.isv12-f u{ text-underline-offset:2px; } .isv12-f em{ font:800 .75rem/1 var(--body); color:var(--fig-k); margin-left:4px; }
.isv12-f.isv12-hot{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 14%, var(--paper)); }
.isv12-tb{ display:grid; border:1px solid var(--line); border-radius:7px; overflow:hidden; background:var(--paper); }
.isv12-tb > span{ padding:2px 4px; font-size:.78rem; line-height:1.4; border-top:1px solid var(--line); min-width:0; white-space:nowrap; transition:opacity .3s, background .3s; }
.isv12-tb > span.isv12-h{ font-weight:800; border-top:0; background:color-mix(in srgb, var(--graphite) 16%, var(--paper)); }
.isv12-tb > span.isv12-n{ text-align:right; }
.isv12-tb > span.isv12-off{ opacity:.32; } .isv12-tb > span.isv12-hit{ background:color-mix(in srgb, var(--fig-k) 18%, var(--paper)); }
.isv12-tb > span.isv12-del{ color:var(--pen); font-weight:700; }
.isv12-tight > span{ padding:2px 3px; }
.isv12-cap{ margin:8px 0 3px; font:700 .82rem/1.3 var(--body); }
.isv12-sql{ margin:7px 0 0; padding:6px 8px; border-radius:7px; border:1px solid var(--line); background:var(--paper); font:600 .78rem/1.5 var(--mono, monospace); white-space:pre-wrap; overflow-wrap:anywhere; }
.isv12-form{ border:2px solid var(--graphite); border-radius:9px; background:var(--paper); padding:8px 9px; }
.isv12-form label{ display:grid; grid-template-columns:52px minmax(0,1fr); gap:7px; align-items:center; font-weight:700; margin-bottom:5px; }
.isv12-form input, .isv12-form output{ font:600 .9rem/1.2 var(--body); min-width:0; width:100%; box-sizing:border-box; padding:4px 7px; border:1.5px solid var(--line); border-radius:6px; background:var(--paper-2); color:var(--ink); min-height:28px; }
.isv12-btns{ display:grid; grid-template-columns:repeat(4, minmax(0,1fr)); gap:5px; }
.isv12-btns button{ font:700 .78rem/1.1 var(--body); min-height:34px; padding:3px 1px; border-radius:7px; border:1.5px solid var(--line); background:var(--paper-2); color:var(--ink); cursor:pointer; }
.isv12-btns button:hover{ border-color:var(--fig-k); } .isv12-btns button:disabled{ opacity:.45; cursor:default; }
.isv12-dlg{ margin-top:7px; border:2px solid var(--pen); border-radius:8px; background:var(--paper); padding:7px 9px; font-weight:600; font-size:.84rem; line-height:1.35; }
.isv12-dlg div{ display:flex; gap:7px; margin-top:6px; } .isv12-dlg button, .isv12-run button{ font:700 .84rem/1 var(--body); min-height:32px; padding:4px 13px; border-radius:7px; border:1.5px solid var(--graphite); background:var(--paper); color:var(--ink); cursor:pointer; }
.isv12-run{ display:flex; gap:6px; margin-top:7px; } .isv12-run button{ flex:1; } .isv12-run button.isv12-go{ background:var(--fig-s); border-color:transparent; color:#fff; } .isv12-run button:disabled{ opacity:.45; cursor:default; }
@media (prefers-reduced-motion: reduce){ .isv12-sh, .isv12-tb > span{ transition:none; } }
`;
  if (!document.getElementById('isv12-css')) { const s = document.createElement('style'); s.id = 'isv12-css'; s.textContent = CSS; document.head.appendChild(s); }

  // Chen symbols: o = { on, dbl, dash, key, part (partial key), f (font size) }
  const ON = o => (o && o.on ? ' isv12-on' : '');
  const Lab = (x, y, s, o = {}) => { const L = String(s).split('\n'), f = o.f || 14; return L.filter(Boolean).map((t, j) => html`<text key=${j} x=${x} y=${y + (j - (L.length - 1) / 2) * f * 1.08 + f * .35} textAnchor="middle" fontSize=${f} className=${o.b ? 'isv12-b' : ''} style=${o.key ? { textDecoration: 'underline' } : o.part ? { textDecoration: 'underline dashed' } : null}>${t}</text>`); };
  const Ent = (x, y, w, h, s, o = {}) => html`<g><rect x=${x - w / 2} y=${y - h / 2} width=${w} height=${h} className=${'isv12-sh isv12-ent' + ON(o)} />${o.dbl && html`<rect x=${x - w / 2 + 4} y=${y - h / 2 + 4} width=${w - 8} height=${h - 8} className=${'isv12-in' + ON(o)} />`}${Lab(x, y, s, { b: 1, f: o.f })}</g>`;
  const Ell = (x, y, rx, ry, s, o = {}) => html`<g><ellipse cx=${x} cy=${y} rx=${rx} ry=${ry} className=${'isv12-sh' + ON(o)} strokeDasharray=${o.dash ? '5 4' : null} />${o.dbl && html`<ellipse cx=${x} cy=${y} rx=${rx - 4} ry=${ry - 4} className=${'isv12-in' + ON(o)} />`}${Lab(x, y, s, o)}</g>`;
  const Dia = (x, y, rx, ry, s, o = {}) => html`<g><path d=${`M${x - rx} ${y}L${x} ${y - ry}L${x + rx} ${y}L${x} ${y + ry}Z`} className=${'isv12-sh' + ON(o)} />${o.dbl && html`<path d=${`M${x - rx + 9} ${y}L${x} ${y - ry + 4}L${x + rx - 9} ${y}L${x} ${y + ry - 4}Z`} className=${'isv12-in' + ON(o)} />`}${Lab(x, y + (o.dy || 0), s, o)}</g>`;
  const Ln = (a, b, c, d, o = {}) => { const cl = 'isv12-ln' + ON(o); if (!o.dbl) return html`<path d=${`M${a} ${b}L${c} ${d}`} className=${cl} />`; const k = Math.hypot(c - a, d - b), p = (d - b) / k * 2.6, q = (c - a) / k * 2.6; return html`<path d=${`M${a + p} ${b - q}L${c + p} ${d - q}M${a - p} ${b + q}L${c - p} ${d + q}`} className=${cl} style=${o.on ? { strokeWidth: 1.9 } : null} />`; };
  const Num = (x, y, s, on) => html`<text x=${x} y=${y} textAnchor="middle" fontSize="16" className=${on ? 'isv12-k' : 'isv12-b'}>${s}</text>`;

  /* ── section 1: the ten symbols ── */
  const SYM = [
    ['Entity', c => Ent(48, 17, 84, 28, 'CAR', { on: c }), '<b>Entity:</b> a rectangle, named with a singular noun.', 'الـ <b>entity</b>: مستطيل، واسمه مفرد.'],
    ['Attribute', c => html`${Ln(2, 17, 14, 17)}${Ell(52, 17, 38, 14, 'Model', { on: c })}`, '<b>Attribute:</b> an ellipse joined to its entity by a line.', 'الـ <b>attribute</b>: بيضاوي متوصل بخط بالـ entity بتاعته.'],
    ['Composite attribute', c => html`${Ln(48, 26, 20, 8)}${Ln(48, 26, 76, 8)}${Ell(20, 8, 16, 7, '', { on: c })}${Ell(76, 8, 16, 7, '', { on: c })}${Ell(48, 26, 24, 7.5, '', { on: c })}`, '<b>Composite:</b> an ellipse with smaller ellipses joined to it. It can be subdivided, like Registration into State and Number.', 'الـ <b>composite</b>: بيضاوي طالع منه بيضاويات أصغر، لأنه بيتقسم لأجزاء.'],
    ['Multivalued attribute', c => html`${Ln(2, 17, 14, 17)}${Ell(52, 17, 38, 15, 'Color', { on: c, dbl: 1 })}`, '<b>Multivalued:</b> a double ellipse. It can take a number of values, like the colors of a car.', 'الـ <b>multivalued</b>: بيضاوي مزدوج، لأن ممكن يبقى ليه كذا قيمة زي ألوان العربية.'],
    ['Key attribute', c => html`${Ln(2, 17, 14, 17)}${Ell(52, 17, 38, 14, 'VIN', { on: c, key: 1 })}`, '<b>Key:</b> the name is underlined. Its value uniquely identifies each entity.', 'الـ <b>key</b>: الاسم تحته خط. قيمته مابتتكررش وبتميز كل واحد.'],
    ['Derived attribute', c => html`${Ln(2, 17, 14, 17)}${Ell(52, 17, 38, 14, 'Age', { on: c, dash: 1 })}`, '<b>Derived:</b> a dashed ellipse. Its value can be computed, like Age from Year.', 'الـ <b>derived</b>: بيضاوي متقطع، لأن قيمته بتتحسب زي العمر من سنة الصنع.'],
    ['Relationship', c => Dia(48, 17, 46, 16, 'teaches', { on: c, f: 13 }), '<b>Relationship:</b> a diamond, named with a verb phrase. It is an association between two or more entities.', 'الـ <b>relationship</b>: معين، واسمه فعل. ده الرابط بين الـ entities.'],
    ['Weak entity ‡', c => Ent(48, 17, 88, 30, '', { on: c, dbl: 1 }), '<b>Weak entity ‡:</b> a double rectangle. It needs another entity to be identified, like DEPENDENT.', 'الـ <b>weak entity</b> ‡: مستطيل مزدوج. محتاجة entity تانية عشان تتعرف، زي DEPENDENT.'],
    ['Weak relationship ‡', c => Dia(48, 17, 46, 16, '', { on: c, dbl: 1 }), '<b>Weak relationship ‡:</b> a double diamond. It joins a weak entity to its owner.', 'الـ <b>weak relationship</b> ‡: معين مزدوج، بيربط الـ weak entity بصاحبتها.'],
    ['Total participation ‡', c => Ln(6, 17, 90, 17, { dbl: 1, on: c }), '<b>Total participation ‡:</b> a double line. Every one must take part, like every project in CONTROLS.', 'الـ <b>total participation</b> ‡: خط مزدوج، يعني كل واحد لازم يشارك، زي كل مشروع في CONTROLS.']];
  function Symbols({ ar }) {
    const [k, setK] = useState(0), s = SYM[k];
    return html`<figure className="fig"><div className="fig-stage"><div className="isv12-w isv12-g2" dir="ltr">${SYM.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => setK(j)}><svg viewBox="0 0 96 34" aria-hidden="true">${x[1](j === k)}</svg>${x[0]}</button>`)}</div></div>
      <${Cap} en=${s[2]} ar=${s[3]} showAr=${ar} /></figure>`;
  }

  /* ── section 2: the CAR diagram, one attribute type at a time ── */
  function Car({ ar }) {
    const steps = [
      { en: 'The entity <b>CAR</b> is a rectangle. Make, Year and Model are simple attributes.', ar: 'الـ entity هي <b>CAR</b>، مستطيل. والـ Make والـ Year والـ Model صفات عادية.' },
      { en: 'Can it be split? <b>Composite.</b> Registration is subdivided into State and Number.', ar: 'بيتقسم؟ يبقى <b>composite</b>. الـ Registration جواها State و Number.' },
      { en: 'Can one car have several? <b>Multivalued.</b> A car has some number of colors, so Color is a double ellipse.', ar: 'العربية الواحدة ليها كذا قيمة؟ يبقى <b>multivalued</b>. عشان كده الـ Color بيضاوي مزدوج.' },
      { en: 'Is it never repeated? <b>Key.</b> This car has two keys: Registration and VIN. Both names are underlined.', ar: 'مابيتكررش؟ يبقى <b>key</b>. هنا فيه اتنين: الـ Registration والـ VIN، وتحت الاسمين خط.' },
      { en: 'Can I calculate it? <b>Derived.</b> Age is computed from Year, so its ellipse is dashed.', ar: 'بيتحسب؟ يبقى <b>derived</b>. الـ Age بيتحسب من الـ Year، فالبيضاوي متقطع.' },
      { en: 'The full CAR diagram: one rectangle, seven attributes around it, and the two small parts of Registration.', ar: 'الرسمة كاملة: مستطيل واحد وحواليه سبع attributes، والجزئين الصغيرين بتوع الـ Registration.' }];
    const [i, ctl] = useSteps(steps.length, 3600), at = k => i === k;
    const G = (k, el) => html`<g className=${pop(i >= k)}>${el}</g>`;
    return html`<figure className="fig"><div className="fig-stage"><svg className="isv12-svg" viewBox="0 0 320 250" role="img" aria-label="ER diagram of CAR with Make, Year, Model, Color, VIN, Registration (State, Number) and Age">
      ${G(0, html`${Ln(142, 106, 52, 48)}${Ln(152, 106, 122, 26)}${Ln(180, 106, 272, 48)}${Ell(46, 42, 36, 17, 'Make', { on: at(0) })}${Ell(118, 21, 34, 17, 'Year', { on: at(0) })}${Ell(276, 42, 38, 17, 'Model', { on: at(0) })}`)}
      ${G(4, html`${Ln(168, 106, 196, 34)}${Ell(200, 21, 32, 17, 'Age', { on: at(4), dash: 1 })}`)}
      ${G(1, html`${Ln(160, 138, 160, 176)}${Ln(126, 198, 88, 218)}${Ln(194, 198, 232, 218)}${Ell(160, 184, 56, 17, 'Registration', { on: at(1) || at(3), key: i >= 3 })}${Ell(78, 228, 36, 17, 'State', { on: at(1) })}${Ell(242, 228, 42, 17, 'Number', { on: at(1) })}`)}
      ${G(2, html`${Ln(118, 122, 82, 122)}${Ell(44, 122, 40, 20, 'Color', { on: at(2), dbl: 1 })}`)}
      ${G(3, html`${Ln(202, 122, 248, 122)}${Ell(280, 122, 32, 17, 'VIN', { on: at(3), key: 1 })}`)}
      ${Ent(160, 122, 84, 34, 'CAR', { on: at(0) })}</svg></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 3: ask "ONE ... how many ...?" from both sides (the dots are our own instances) ── */
  const TYPES = [
    { n: '1:1', a: 'Employee', b: 'Department', v: 'manage', A: ['Ali', 'Mona', 'Omar'], B: ['IT', 'Sales'], L: [[0, 0], [1, 1]], na: '1', nb: '1',
      q1: '<b>ONE employee</b> can manage how many departments? <b>Only one.</b> Write 1 beside Department.', r1: 'الموظف الواحد يدير كام قسم؟ <b>واحد بس</b>. اكتب 1 جنب الـ Department.',
      q2: '<b>ONE department</b> is managed by how many employees? <b>Only one.</b> Write 1 beside Employee.', r2: 'القسم الواحد ليه كام مدير؟ <b>واحد بس</b>. اكتب 1 جنب الـ Employee.',
      e: '"One" from both sides: <b>one-to-one (1:1)</b>.', r: 'الإجابة واحد من الناحيتين، يبقى <b>one-to-one</b>.' },
    { n: '1:N', a: 'Teacher', b: 'Section', v: 'teaches', A: ['Sara', 'Hany'], B: ['S1', 'S2', 'S3', 'S4'], L: [[0, 0], [0, 1], [1, 2], [1, 3]], na: '1', nb: 'N',
      q1: '<b>ONE teacher</b> can teach how many sections? <b>Many.</b> Write N beside Section.', r1: 'المدرس الواحد بيدرّس كام section؟ <b>كتير</b>. اكتب N جنب الـ Section.',
      q2: '<b>ONE section</b> is taught by how many teachers? <b>Only one.</b> Write 1 beside Teacher.', r2: 'الـ section الواحدة ليها كام مدرس؟ <b>واحد بس</b>. اكتب 1 جنب الـ Teacher.',
      e: '"Many" from one side only: <b>one-to-many (1:N)</b>.', r: 'الإجابة كتير من ناحية واحدة بس، يبقى <b>one-to-many</b>.' },
    { n: 'N:M', a: 'Student', b: 'Section', v: 'register_for', A: ['Nour', 'Adam', 'Laila'], B: ['S1', 'S2', 'S3'], L: [[0, 0], [0, 1], [1, 1], [1, 2], [2, 0], [2, 1]], na: 'N', nb: 'M',
      q1: '<b>ONE student</b> can register for how many sections? <b>Many.</b> Write M beside Section.', r1: 'الطالب الواحد بيسجل في كام section؟ <b>كتير</b>. اكتب M جنب الـ Section.',
      q2: '<b>ONE section</b> can be registered for by how many students? <b>Many.</b> Write N beside Student.', r2: 'الـ section الواحدة فيها كام طالب؟ <b>كتير</b>. اكتب N جنب الـ Student.',
      e: '"Many" from both sides: <b>many-to-many (N:M)</b>.', r: 'الإجابة كتير من الناحيتين، يبقى <b>many-to-many</b>.' }];
  function HowMany({ ar }) {
    const [k, setK] = useState(1), t = TYPES[k];
    const steps = [{ en: t.q1, ar: t.r1 }, { en: t.q2, ar: t.r2 }, { en: t.e + ' The names in the ovals are our own examples.', ar: t.r + ' الأسامي اللي جوه من عندنا.' }];
    const [i, ctl] = useSteps(3, 4200), Y = (n, j) => 134 + (j - (n - 1) / 2) * 32, hot = ([a, b]) => (i === 0 ? a === 0 : i === 1 ? b === 0 : true);
    const lit = (s, j) => i === 0 ? (s ? t.L.some(l => l[0] === 0 && l[1] === j) : j === 0) : i === 1 ? (s ? j === 0 : t.L.some(l => l[1] === 0 && l[0] === j)) : false;
    return html`<figure className="fig"><div className="fig-stage"><div className="isv12-w" dir="ltr"><div className="isv12-tabs" role="group" aria-label="Relationship types">${TYPES.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => { setK(j); ctl.replay(); }}>${x.n}</button>`)}</div></div>
      <svg className="isv12-svg" viewBox="0 0 320 206" role="img" aria-label=${t.a + ' ' + t.v + ' ' + t.b + ', type ' + t.n}>
        ${Ln(84, 26, 108, 26)}${Ln(212, 26, 230, 26)}${Ent(46, 26, 78, 32, t.a, { on: i === 0, f: 14 })}${Dia(160, 26, 58, 22, t.v, { f: 14 })}${Ent(274, 26, 88, 32, t.b, { on: i === 1, f: 14 })}
        <g className=${pop(i >= 1)}>${Num(95, 19, t.na, i === 1)}</g>${Num(221, 19, t.nb, i === 0)}
        <rect x="6" y="62" width="84" height="138" rx="40" className="isv12-in" strokeDasharray="4 4" /><rect x="230" y="62" width="84" height="138" rx="40" className="isv12-in" strokeDasharray="4 4" />
        ${t.L.map((l, j) => html`<g key=${k + '-' + j} style=${{ opacity: hot(l) ? 1 : .22 }}>${Ln(76, Y(t.A.length, l[0]), 244, Y(t.B.length, l[1]), { on: hot(l) && i < 2 })}</g>`)}
        ${t.A.map((s, j) => html`<g key=${'a' + k + j}>${Ell(48, Y(t.A.length, j), 29, 13.5, s, { on: lit(0, j) })}</g>`)}${t.B.map((s, j) => html`<g key=${'b' + k + j}>${Ell(272, Y(t.B.length, j), 29, 13.5, s, { on: lit(1, j) })}</g>`)}</svg></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 5: read the text phrase by phrase, build the four entities. text parts: string = plain, [words, group] = a phrase ── */
  const READ = [
    { n: 'DEPARTMENT', h: 176, c: [160, 88, 116],
      t: ['Each department has a ', ['unique name', 0], ', a ', ['unique number', 1], ', and a ', ['particular employee who manages', 2], ' the department. We keep track of the ', ['start date', 3], ' when that employee began managing the department. A department may have ', ['several locations', 4], '.'],
      g: [[['Name', 78, 26, 36, 17, { key: 1 }]], [['Number', 242, 26, 42, 17, { key: 1 }]], [['Manager', 276, 88, 42, 17]], [['Manager_\nStart_Date', 160, 150, 56, 23]], [['Location', 45, 88, 43, 21, { dbl: 1 }]]],
      w: [['<b>unique</b> means key: underline Name.', 'كلمة <b>unique</b> يبقى key: حط خط تحت Name.'], ['<b>unique</b> again: Number is a second key.', 'كلمة <b>unique</b> تاني: يبقى الـ Number كمان key.'], ['For now Manager is an attribute. It is really an employee, so it will become a relationship.', 'الـ Manager دلوقتي attribute. هو أصلاً موظف، فبعدين هيبقى علاقة.'], ['The date also waits here, until the relationship is drawn.', 'التاريخ كمان مستني هنا لحد ما نرسم العلاقة.'], ['<b>several</b> means multivalued: a double ellipse.', 'كلمة <b>several</b> يبقى multivalued: بيضاوي مزدوج.']] },
    { n: 'PROJECT', h: 176, c: [160, 88, 100],
      t: ['A department ', ['controls', 3], ' a number of projects, each of which has a ', ['unique name', 0], ', a ', ['unique number', 1], ', and a ', ['single location', 2], '.'],
      g: [[['Name', 78, 26, 36, 17, { key: 1 }]], [['Number', 242, 26, 42, 17, { key: 1 }]], [['Location', 45, 88, 41, 17]], [['Controlling_\nDepartment', 160, 150, 58, 23]]],
      w: [['<b>unique</b>: a key.', 'كلمة <b>unique</b> يبقى key.'], ['<b>unique</b>: a second key.', 'كلمة <b>unique</b>: يبقى key تاني.'], ['<b>single</b> location: a simple ellipse here, not a double one as in DEPARTMENT.', 'كلمة <b>single</b>: يبقى بيضاوي عادي هنا، مش مزدوج زي DEPARTMENT.'], ['The department that controls it. This too will become a relationship.', 'القسم اللي بيتحكم فيه. وده كمان هيبقى علاقة.']] },
    { n: 'EMPLOYEE', h: 272, c: [160, 118, 96],
      t: ["We store each employee's ", ['name (first, last, MI)', 0], ', ', ['Social Security number (SSN)', 1], ', ', ['street address, salary, sex (gender), and birth date', 2], '. An employee is ', ['assigned to one department', 3], ', but may ', ['work on several projects', 4], ', which are not necessarily controlled by the same department. We keep track of the current number of ', ['hours per week', 4], ' that an employee works on each project. We also keep track of the ', ['direct supervisor', 5], ' of each employee (who is another employee).'],
      g: [[['Name', 88, 186, 34, 16], ['FName', 40, 220, 36, 16], ['MI', 88, 252, 22, 15], ['LName', 136, 220, 36, 16]], [['SSN', 58, 50, 30, 16, { key: 1 }]], [['Salary', 130, 24, 36, 16], ['Sex', 206, 24, 26, 16], ['Birthdate', 272, 58, 45, 16], ['Address', 278, 98, 40, 16]], [['Department', 55, 90, 52, 16]], [['Works_On', 232, 186, 48, 19, { dbl: 1 }], ['Project', 204, 240, 38, 16], ['Hours', 284, 240, 34, 16]], [['Supervisor', 54, 134, 51, 16]]],
      p: { FName: 'Name', MI: 'Name', LName: 'Name', Project: 'Works_On', Hours: 'Works_On' },
      w: [['Parts in brackets mean <b>composite</b>: FName, MI, LName.', 'الأجزاء اللي بين قوسين يبقى <b>composite</b>: الـ FName والـ MI والـ LName.'], ['SSN is the <b>key</b>.', 'الـ SSN هو الـ <b>key</b>.'], ['Four simple attributes.', 'أربع صفات عادية.'], ['One department. It will become a relationship.', 'قسم واحد. وهيبقى علاقة بعدين.'], ['<b>several</b> pairs of project and hours: Works_On is multivalued <b>and</b> composite.', 'كذا زوج من المشروع والساعات: الـ Works_On بقت multivalued <b>و</b> composite.'], ['The supervisor is another employee. This will be the recursive relationship.', 'المشرف هو كمان موظف. دي اللي هتبقى علاقة recursive.']] },
    { n: 'DEPENDENT', h: 176, c: [160, 88, 104],
      t: ['We want to keep track of the ', ['dependents of each employee', 0], " for insurance purposes. We keep each dependent's ", ['first name', 1], ', ', ['sex, birth date', 2], ', and ', ['relationship to the employee', 3], '.'],
      g: [[['Employee', 48, 62, 45, 17]], [['DName', 160, 152, 38, 17]], [['Sex', 160, 24, 28, 17], ['DBirthdate', 270, 62, 49, 17]], [['Relationship', 260, 126, 55, 17]]],
      w: [['The owner. It will become the relationship DEPENDENT_OF.', 'صاحب التابع. وده هيبقى علاقة DEPENDENT_OF.'], ['Not a key: two employees can both have a child with the same first name.', 'مش key: ممكن موظفين اتنين عندهم ابن بنفس الاسم.'], ['Two simple attributes.', 'صفتين عاديتين.'], ['Son, daughter and so on. No key at all in this picture: that is why it becomes weak ‡.', 'يعني ابن أو بنت وهكذا. ومفيش ولا key في الرسمة دي، عشان كده هتبقى weak ‡.']] }];
  function ReadBody({ d, ar }) {
    const steps = d.w.map(x => ({ en: x[0], ar: x[1] })), [i, ctl] = useSteps(steps.length, 3800), C = d.c, pos = {};
    d.g.forEach(g => g.forEach(e => { pos[e[0]] = e; }));
    return html`<${React.Fragment}><div className="fig-stage" style=${{ paddingTop: 0 }}><div className="isv12-w" dir="ltr"><p className="isv12-txt">${d.t.map((x, j) => typeof x === 'string' ? x : x[1] === i ? html`<mark key=${j}>${x[0]}</mark>` : html`<i key=${j}>${x[0]}</i>`)}</p></div>
      <svg className="isv12-svg" viewBox=${'0 0 320 ' + d.h} role="img" aria-label=${d.n + ' with the attributes ' + Object.keys(pos).join(', ').replace(/\n/g, '')}>
        ${d.g.map((g, j) => html`<g key=${'l' + j} className=${pop(i >= j)}>${g.map((e, m) => { const f = d.p && d.p[e[0]] ? pos[d.p[e[0]]].slice(1, 3) : C; return html`<g key=${m}>${Ln(f[0], f[1], e[1], e[2], { on: i === j })}</g>`; })}</g>`)}
        ${d.g.map((g, j) => html`<g key=${'e' + j} className=${pop(i >= j)}>${g.map((e, m) => html`<g key=${m}>${Ell(e[1], e[2], e[3], e[4], e[0], Object.assign({ on: i === j }, e[5]))}</g>`)}</g>`)}
        ${Ent(C[0], C[1], C[2], 34, d.n)}</svg></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></${React.Fragment}>`;
  }
  function Read({ ar }) {
    const [k, setK] = useState(0);
    return html`<figure className="fig"><div className="fig-stage" style=${{ paddingBottom: 0 }}><div className="isv12-w isv12-tabs" dir="ltr" style=${{ margin: '0 auto' }} role="group" aria-label="The four entities">${READ.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${x.n}</button>`)}</div></div>
      <${ReadBody} key=${k} d=${READ[k]} ar=${ar} /></figure>`;
  }

  /* ── section 6: the full company ERD, one relationship at a time ── */
  function Company({ ar }) {
    const steps = [
      { en: '<b>Manages.</b> ONE employee manages one department, ONE department has one manager: 1 and 1. <b>Start_Date</b> belongs to the pair, so it hangs on the diamond.', ar: 'علاقة <b>Manages</b>: موظف واحد يدير قسم واحد، يبقى 1 و 1. والـ <b>Start_Date</b> بتخص الاتنين، فمكانها على المعين.' },
      { en: '<b>Works_For.</b> Many employees, one department. Double lines on both sides: everyone must take part ‡.', ar: 'علاقة <b>Works_For</b>: موظفين كتير وقسم واحد. الخط مزدوج من الناحيتين، يعني الكل لازم يشارك ‡.' },
      { en: '<b>CONTROLS.</b> One department, many projects. Every project must be controlled by a department ‡.', ar: 'علاقة <b>CONTROLS</b>: قسم واحد ومشاريع كتير. وكل مشروع لازم يتبع قسم ‡.' },
      { en: '<b>WORKS_ON.</b> Many-to-many: M beside EMPLOYEE, N beside PROJECT. <b>Hours</b> belongs to one employee on one project.', ar: 'علاقة <b>WORKS_ON</b>: كتير لكتير، M عند الموظف و N عند المشروع. والـ <b>Hours</b> بتخص موظف في مشروع معين.' },
      { en: '<b>Supervision</b> is recursive: both lines go to EMPLOYEE. 1 is the Supervisor, N the Supervisee.', ar: 'علاقة <b>Supervision</b> هي recursive: الخطين راجعين للموظف. الـ 1 هو المشرف، والـ N اللي تحته.' },
      { en: '<b>DEPENDENT_OF.</b> Double rectangle and double diamond: a weak entity ‡. One employee, many dependents.', ar: 'علاقة <b>DEPENDENT_OF</b>: مستطيل ومعين مزدوجين، يعني weak entity ‡. موظف واحد وتابعين كتير.' },
      { en: 'Check: six diamonds, two numbers on each. In your answer add the attributes of the four entities too.', ar: 'راجع: ست معينات، وعلى كل واحد رقمين. وفي حلك زوّد attributes الأربع entities كمان.' }];
    const [i, ctl] = useSteps(steps.length, 4600);
    const G = (k, el) => html`<g style=${{ opacity: i >= k ? 1 : .13, transition: 'opacity .5s' }}>${el({ on: i === k })}</g>`, D = o => ({ ...o, dbl: 1 });
    return html`<figure className="fig"><div className="fig-stage"><svg className="isv12-svg" viewBox="0 0 320 392" role="img" aria-label="Company ER diagram: EMPLOYEE, DEPARTMENT, PROJECT and DEPENDENT joined by Manages, Works_For, CONTROLS, WORKS_ON, Supervision and DEPENDENT_OF">
      ${G(0, o => html`${Ln(160, 154, 160, 212, o)}${Ln(206, 228, 236, 296, D(o))}${Ln(160, 240, 146, 258, o)}${Dia(160, 226, 50, 19, 'Manages', o)}${Ell(140, 274, 47, 16, 'Start_Date', o)}${Num(170, 170, '1', o.on)}${Num(216, 284, '1', o.on)}`)}
      ${G(1, o => html`${Ln(196, 150, 262, 176, D(o))}${Ln(270, 200, 270, 296, D(o))}${Dia(262, 188, 57, 20, 'Works_For', o)}${Num(238, 158, 'N', o.on)}${Num(284, 288, '1', o.on)}`)}
      ${G(2, o => html`${Ln(66, 324, 112, 356, D(o))}${Ln(238, 324, 194, 356, o)}${Dia(154, 362, 56, 20, 'CONTROLS', o)}${Num(70, 346, 'N', o.on)}${Num(234, 346, '1', o.on)}`)}
      ${G(3, o => html`${Ln(120, 150, 70, 176, o)}${Ln(66, 200, 66, 296, D(o))}${Ln(48, 198, 36, 222, o)}${Dia(62, 188, 58, 20, 'WORKS_ON', o)}${Ell(32, 238, 30, 16, 'Hours', o)}${Num(97, 154, 'M', o.on)}${Num(80, 288, 'N', o.on)}`)}
      ${G(4, o => html`<path d="M198 34L176 122M314 34V138H208" className=${'isv12-ln' + (o.on ? ' isv12-on' : '')} />${Dia(256, 34, 58, 20, 'Supervision', o)}<text x="198" y="84" fontSize="14" className=${o.on ? 'isv12-k' : 'isv12-b'}>1 Supervisor</text><text x="309" y="131" textAnchor="end" fontSize="14" className=${o.on ? 'isv12-k' : 'isv12-b'}>N Supervisee</text>`)}
      ${G(5, o => html`${Ln(56, 36, 56, 66, D(o))}${Ln(92, 100, 124, 122, o)}${Dia(58, 86, 57, 30, 'DEPENDENT\n_OF', { ...o, dbl: 1, dy: 7.5 })}${Ent(57, 20, 106, 34, 'DEPENDENT', D(o))}${Num(70, 54, 'N', o.on)}${Num(118, 109, '1', o.on)}`)}
      ${Ent(160, 138, 96, 32, 'EMPLOYEE')}${Ent(58, 310, 88, 32, 'PROJECT')}${Ent(254, 310, 114, 32, 'DEPARTMENT')}</svg></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 7: the Online Sales System, tables with PK and FK and crow's feet ── */
  // a line end drawn towards the box at (x,y); dir = angle the line leaves the box; many = crow's foot; zero = circle, else a bar
  const End = (x, y, dir, many, zero, on) => html`<g transform=${`translate(${x} ${y}) rotate(${dir})`} className=${'isv12-ln' + (on ? ' isv12-on' : '')}>${many ? html`<path d="M0 -8L13 0L0 8" />` : html`<path d="M6 -7V7" />`}${zero ? html`<circle cx=${many ? 18 : 14} cy="0" r="4.6" style=${{ fill: 'var(--paper)' }} />` : html`<path d=${many ? 'M17 -7V7' : 'M12 -7V7'} />`}</g>`;
  function TBox(x, y, w, t, rows, on) {
    return html`<g><rect x=${x} y=${y} width=${w} height=${22 + rows.length * 18 + 4} className="isv12-sh" /><rect x=${x} y=${y} width=${w} height="22" className=${'isv12-sh isv12-ent' + (on ? ' isv12-on' : '')} /><text x=${x + w / 2} y=${y + 16} textAnchor="middle" fontSize="14.5" className="isv12-b">${t}</text>
      ${rows.map(([k, f, hot], j) => html`<g key=${j}><text x=${x + 5} y=${y + 37 + j * 18} fontSize="14" className="isv12-k">${k}</text><text x=${x + 32} y=${y + 37 + j * 18} fontSize="14" className=${hot ? 'isv12-k' : ''} style=${k === 'PK' ? { textDecoration: 'underline' } : null}>${f}</text></g>`)}</g>`;
  }
  function Sales({ ar }) {
    const steps = [
      { en: 'Four boxes = four tables. <b>PK</b> is the primary key. <b>FK</b> is a column that holds the primary key of another table.', ar: 'أربع صناديق يعني أربع جداول. الـ <b>PK</b> هو الـ primary key، والـ <b>FK</b> عمود شايل الـ primary key بتاع جدول تاني.' },
      { en: '<b>Customer to Order.</b> At Order: circle and crow\'s foot, so zero or many orders. At Customer: two bars, exactly one ‡.', ar: 'من <b>Customer</b> لـ <b>Order</b>: عند الـ Order دايرة ورجل غراب، يعني صفر أو كذا order. وعند الـ Customer شرطتين، يعني واحد بالظبط ‡.' },
      { en: '<b>Store to Order.</b> The same: one store, zero or many orders.', ar: 'من <b>Store</b> لـ <b>Order</b>: نفس الكلام، محل واحد وصفر أو كذا order.' },
      { en: '<b>Order to Product.</b> At Product: bar and crow\'s foot, one or many products. At Order: circle and bar, zero or one order ‡.', ar: 'من <b>Order</b> لـ <b>Product</b>: عند الـ Product شرطة ورجل غراب، يعني واحد أو أكتر. وعند الـ Order دايرة وشرطة، يعني صفر أو واحد ‡.' },
      { en: 'Watch out: one OrderID inside Product means the same product row can never be in two orders. Lab 8 does the opposite: Orders holds ProductId ‡.', ar: 'خد بالك: الـ OrderID جوه Product معناه إن صف المنتج مايدخلش في أوردرين. لاب 8 عاملها بالعكس، الـ ProductId جوه Orders ‡.' }];
    const [i, ctl] = useSteps(steps.length, 4800), a = i === 1, b = i === 2, c = i === 3, d = i === 4;
    return html`<figure className="fig"><div className="fig-stage"><svg className="isv12-svg" viewBox="0 0 320 308" role="img" aria-label="Online Sales System: Product, Order, Customer and Store with primary keys, foreign keys and crow's foot line ends">
      ${Ln(70, 122, 70, 172, { on: c })}${End(70, 122, 90, 1, 0, c)}${End(70, 172, -90, 0, 1, c)}
      <path d="M142 196H172V140H200" strokeDasharray="6 4" className=${'isv12-ln' + (a ? ' isv12-on' : '')} />${End(142, 196, 0, 1, 1, a)}${End(200, 140, 180, 0, 0, a)}
      <path d="M142 262H200" strokeDasharray="6 4" className=${'isv12-ln' + (b ? ' isv12-on' : '')} />${End(142, 262, 0, 1, 1, b)}${End(200, 262, 180, 0, 0, b)}
      ${TBox(4, 4, 138, 'Product', [['PK', 'ProductID'], ['FK1', 'OrderID', c || d], ['', 'DepartmentID'], ['', 'Product Name'], ['', 'Price']], c || d)}
      ${TBox(4, 172, 138, 'Order', [['PK', 'OrderID', c], ['FK1', 'CustomerID', a], ['FK2', 'StoreID', b], ['', 'Sales Amount'], ['', 'Date'], ['', 'Time']], a || b || c)}
      ${TBox(200, 108, 119, 'Customer', [['PK', 'CustomerID', a], ['', 'Full Name']], a)}${TBox(200, 232, 119, 'Store', [['PK', 'StoreID', b], ['', 'Store Name']], b)}</svg></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 7: from the ERD to Access tables, rule by rule (company and CAR from the notes) ── */
  // table = [name, [[field, marks, hot]], isNew]
  const MAP = [
    { n: 'Entity', d: () => html`${Ent(56, 34, 74, 30, 'CAR')}${Ln(93, 28, 130, 20)}${Ln(93, 40, 130, 52)}${Ell(166, 18, 38, 15, 'VIN', { key: 1 })}${Ell(166, 54, 38, 15, 'Age', { dash: 1 })}${Ln(218, 30, 226, 30)}${Ell(264, 18, 52, 15, 'Registration')}${Ell(238, 56, 28, 13, 'State', { f: 14 })}${Ell(294, 56, 25, 13, 'No.', { f: 14 })}${Ln(254, 33, 244, 43)}${Ln(276, 33, 288, 43)}`,
      t: [['CAR', [['vin', 'PK'], ['make'], ['model'], ['year'], ['state', '', 1], ['number', '', 1]], 1]],
      en: 'Entity: a table, and its key is the primary key. <b>Composite:</b> one field per part (state, number). <b>Derived:</b> Age is not stored, calculate it ‡.', ar: 'كل entity تبقى جدول والـ key هو الـ primary key. الـ <b>composite</b> كل جزء field لوحده. والـ <b>derived</b> ماتخزنوش، احسبه ‡.' },
    { n: '1:N', d: () => html`${Ent(60, 36, 112, 30, 'DEPARTMENT')}${Ln(116, 36, 122, 36)}${Ln(218, 36, 230, 36)}${Dia(168, 36, 52, 19, 'CONTROLS', { f: 14 })}${Ent(272, 36, 82, 30, 'PROJECT')}${Num(121, 22, '1', 0)}${Num(222, 22, 'N', 1)}`,
      t: [['DEPARTMENT', [['d_number', 'PK'], ['d_name']]], ['PROJECT', [['p_number', 'PK'], ['p_name'], ['location'], ['d_number', 'FK', 1]], 1]],
      en: '<b>1:N:</b> put the key of the 1 side as a foreign key in the table of the <b>N side</b> ‡.', ar: 'في الـ <b><bdi dir="ltr">1:N</bdi></b> خد الـ key بتاع ناحية الـ 1 وحطه foreign key في جدول ناحية الـ <b>N</b> ‡.' },
    { n: 'N:M', d: () => html`${Ent(52, 36, 92, 30, 'EMPLOYEE')}${Ln(98, 36, 110, 36)}${Ln(214, 36, 228, 36)}${Ln(162, 54, 162, 62)}${Dia(162, 30, 54, 19, 'WORKS_ON', { f: 14, on: 1 })}${Ell(162, 64, 30, 13, 'Hours', { f: 14, on: 1 })}${Ent(270, 36, 84, 30, 'PROJECT')}${Num(106, 20, 'M', 1)}${Num(220, 20, 'N', 1)}`,
      t: [['EMPLOYEE', [['ssn', 'PK'], ['fname'], ['...']]], ['WORKS_ON', [['ssn', 'PK FK', 1], ['p_number', 'PK FK', 1], ['hours', '', 1]], 1], ['PROJECT', [['p_number', 'PK'], ['p_name'], ['...']]]],
      en: '<b>N:M:</b> make a <b>new table</b> holding both keys, plus the attributes of the diamond ‡.', ar: 'في الـ <b><bdi dir="ltr">N:M</bdi></b> اعمل <b>جدول جديد</b> فيه الـ keys الاتنين ومعاهم معلومات المعين ‡.' },
    { n: '1:1', d: () => html`${Ent(52, 26, 92, 30, 'EMPLOYEE')}${Ln(98, 26, 108, 26)}${Ln(196, 26, 206, 26)}${Ln(152, 44, 152, 52)}${Dia(152, 26, 46, 18, 'Manages', { f: 14 })}${Ell(152, 62, 45, 13, 'Start_Date', { f: 14, on: 1 })}${Ent(262, 26, 112, 30, 'DEPARTMENT')}${Num(103, 14, '1', 0)}${Num(200, 14, '1', 0)}`,
      t: [['DEPARTMENT', [['d_number', 'PK'], ['d_name'], ['manager_ssn', 'FK', 1], ['start_date', '', 1]], 1], ['EMPLOYEE', [['ssn', 'PK'], ['fname'], ['...']]]],
      en: '<b>1:1:</b> a foreign key in <b>one</b> of the two tables. Here it is in DEPARTMENT, with the start date beside it ‡.', ar: 'في الـ <b><bdi dir="ltr">1:1</bdi></b> حط foreign key في <b>جدول واحد</b> من الاتنين. هنا حطيناه في DEPARTMENT ومعاه تاريخ البداية ‡.' },
    { n: 'Multivalued', d: () => html`${Ent(90, 36, 114, 30, 'DEPARTMENT')}${Ln(147, 36, 182, 36)}${Ell(228, 36, 46, 21, 'Location', { dbl: 1, on: 1 })}`,
      t: [['DEPARTMENT', [['d_number', 'PK'], ['d_name'], ['...']]], ['DEPART_LOCATION', [['d_number', 'PK FK', 1], ['location', 'PK', 1]], 1]],
      en: '<b>Multivalued:</b> its own table with the owner\'s key. Lab 9 does exactly this with <code>depart_location</code>.', ar: 'الـ <b>multivalued</b> ياخد جدول لوحده ومعاه key صاحبه. لاب 9 عامل كده بالظبط في <code>depart_location</code>.' },
    { n: 'Weak', d: () => html`${Ent(50, 36, 90, 30, 'EMPLOYEE')}${Ln(95, 36, 104, 36)}${Ln(204, 36, 212, 36, { dbl: 1 })}${Dia(154, 36, 52, 31, 'DEPENDENT\n_OF', { dbl: 1, f: 14, dy: 7.5 })}${Ent(264, 36, 106, 32, 'DEPENDENT', { dbl: 1, on: 1 })}${Num(101, 21, '1', 0)}${Num(206, 18, 'N', 1)}`,
      t: [['DEPENDENT', [['ssn', 'PK FK', 1], ['dname', 'PK', 1], ['sex'], ['birthdate'], ['relationship']], 1]],
      en: '<b>Weak entity:</b> the owner\'s key and the partial key together make the primary key ‡.', ar: 'الـ <b>weak entity</b>: الـ key بتاع صاحبها مع الـ partial key هما الاتنين الـ primary key ‡.' }];
  function ToTables({ ar }) {
    const [k, setK] = useState(1), m = MAP[k];
    return html`<figure className="fig"><div className="fig-stage"><div className="isv12-w" dir="ltr"><div className="isv12-tabs" role="group" aria-label="Mapping rules">${MAP.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${x.n}</button>`)}</div>
      <svg className="isv12-svg" viewBox="0 0 320 80" role="img" aria-label=${'The part of the ERD for the rule ' + m.n}>${m.d()}</svg>
      <p style=${{ margin: '0', textAlign: 'center', color: 'var(--graphite)' }} aria-hidden="true">↓</p>
      ${m.t.map((t, j) => html`<div key=${k + '-' + j} className=${'isv12-card' + (t[2] ? ' isv12-new' : '')}><b>${t[0]}</b><div>${t[1].map((f, q) => html`<span key=${q} className=${'isv12-f' + (f[2] ? ' isv12-hot' : '')}>${/PK/.test(f[1] || '') ? html`<u>${f[0]}</u>` : f[0]}${f[1] && html`<em>${f[1]}</em>`}</span>`)}</div></div>`)}</div></div>
      <${Cap} en=${m.en} ar=${m.ar} showAr=${ar} /></figure>`;
  }

  /* ── section 10: a form with its buttons, working on a small table (the slides' rows 2, 3 and 4) ── */
  const START = { rows: [[2, 'modern'], [3, 'jxb'], [4, 'modern2']], cur: 1, next: 5, ask: false, txt: 'jxb', msg: ['Record 3 is open in the form. Press a button and watch the table. (These are the rows of the slides.)', 'الـ form فاتحة الصف رقم 3. اضغط أي زرار وبص على الجدول. (دي نفس صفوف السلايدات.)'] };
  function FormSim({ ar }) {
    const [s, set] = useState(START), live = s.rows.filter(r => r[1] !== null), isNew = s.cur === -1, rec = isNew ? null : s.rows[s.cur];
    const go = (o, en, a) => set(Object.assign({}, s, { ask: false }, o, { msg: [en, a] }));
    const to = (r, en, a) => go({ cur: s.rows.indexOf(r), txt: r[1] }, en, a);
    const nav = d => { const at = isNew ? live.length : live.indexOf(rec), r = d === 'f' ? live[0] : d === 'l' ? live[live.length - 1] : live[at + d];
      if (!r) return go({}, 'No record there. These four buttons only move, they change no data.', 'مفيش صف هناك. الأربع زراير دول بيحركوك بس، ومابيغيروش داتا.');
      to(r, `<b>Go to record:</b> now at ID ${r[0]}. The table did not change.`, `زرار <b>تنقل</b>: وصلنا لـ ID رقم ${r[0]}. الجدول ماتغيرش.`); };
    const save = () => { const v = s.txt.trim(); if (!v) return go({}, 'Nothing to save: type a name first.', 'مفيش حاجة تتحفظ: اكتب اسم الأول.');
      if (isNew) return go({ rows: s.rows.concat([[s.next, v]]), cur: s.rows.length, next: s.next + 1, txt: v }, `<b>Save Record:</b> the new row is in the table with ID ${s.next}.`, `زرار <b>Save Record</b>: الصف الجديد نزل في الجدول بـ ID رقم ${s.next}.`);
      go({ rows: s.rows.map((r, j) => j === s.cur ? [r[0], v] : r), txt: v }, `<b>Save Record:</b> the changes of record ${rec[0]} are written in the table.`, `زرار <b>Save Record</b>: تغييرات الصف رقم ${rec[0]} اتكتبت في الجدول.`); };
    const dup = () => go({ rows: s.rows.concat([[s.next, rec[1]]]), cur: s.rows.length, next: s.next + 1, txt: rec[1] }, `<b>Duplicate Record:</b> same data, <b>new ID ${s.next}</b>. The key must stay unique.`, `زرار <b>Duplicate Record</b>: نفس الداتا بس <b>ID جديد</b> رقم ${s.next}، لأن الـ key مابيتكررش.`);
    const yes = () => { const id = rec[0], rows = s.rows.map((r, j) => j === s.cur ? [r[0], null] : r), l = rows.filter(r => r[1] !== null), r = l.find(x => x[0] > id) || l[l.length - 1]; go({ rows, cur: r ? rows.indexOf(r) : -1, txt: r ? r[1] : '' }, '<b>Delete Record:</b> the row shows #Deleted in the open table. There is no undo.', 'زرار <b>Delete Record</b>: الصف بقى #Deleted في الجدول المفتوح. ومفيش undo.'); };
    const find = () => { const at = live.indexOf(rec), r = live.slice(at + 1).find(x => x[1] === rec[1]); if (!r) return go({}, `<b>Find Next:</b> no other "${rec[1]}" after this record.`, `زرار <b>Find Next</b>: مفيش صف تاني بنفس الاسم بعد ده.`); to(r, `<b>Find Next:</b> jumped to ID ${r[0]}, the next record with the same name.`, `زرار <b>Find Next</b>: نط لـ ID رقم ${r[0]}، اللي بعده بنفس الاسم.`); };
    const Bt = (t, f, off) => html`<button onClick=${f} disabled=${!!off}>${t}</button>`, full = s.rows.length >= 8;
    return html`<figure className="fig"><div className="fig-stage"><div className="isv12-w" dir="ltr">
      <div className="isv12-form"><label><span>ID</span><output>${isNew ? '(New)' : rec[0]}</output></label><label><span>name</span><input type="text" value=${s.txt} maxLength="14" onInput=${e => set(Object.assign({}, s, { txt: e.target.value }))} onChange=${() => {}} aria-label="Department name" /></label>
        <div className="isv12-btns">${Bt('First', () => nav('f'))}${Bt('Previous', () => nav(-1))}${Bt('Next rec.', () => nav(1))}${Bt('Last', () => nav('l'))}${Bt('New', () => go({ cur: -1, txt: '' }, '<b>New Record:</b> an empty form. Type a name, then press Save.', 'زرار <b>New Record</b>: الـ form فضيت. اكتب اسم ودوس Save.'), isNew || full)}${Bt('Save', save)}${Bt('Duplicate', dup, isNew || full)}${Bt('Delete', () => set(Object.assign({}, s, { ask: true })), isNew)}</div>
        <div className="isv12-btns" style=${{ marginTop: '5px', gridTemplateColumns: '1fr 1fr' }}>${Bt('Find Next', find, isNew)}${Bt('↻ Reset', () => set(START))}</div></div>
      ${s.ask && html`<div className="isv12-dlg">You are about to delete 1 record(s). You won't be able to undo.<div><button onClick=${yes}>Yes</button><button onClick=${() => go({}, 'You pressed No: nothing changed.', 'دوست No: مفيش حاجة اتغيرت.')}>No</button></div></div>`}
      <p className="isv12-cap">Table: department</p><div className="isv12-tb" style=${{ gridTemplateColumns: '80px 1fr' }}><span className="isv12-h isv12-n">ID</span><span className="isv12-h">name</span>${s.rows.map((r, j) => { const c = r[1] === null ? ' isv12-del' : j === s.cur ? ' isv12-hit' : ''; return html`<${React.Fragment} key=${j}><span className=${'isv12-n' + c}>${r[1] === null ? '#Deleted' : r[0]}</span><span className=${c}>${r[1] === null ? '#Deleted' : r[1]}</span></${React.Fragment}>`; })}</div></div></div>
      <${Cap} en=${s.msg[0]} ar=${s.msg[1]} showAr=${ar} /></figure>`;
  }

  /* ── section 11: the slide's query, 12 rows, with criteria you can change ── */
  const ROWS = [[1, 'Homer', 'Simpson', 'Venus Carrera ET', 190000.99], [2, 'Peter', 'Griffin', 'Mars Dreamliner 787', 82000], [10, 'Bender', 'Rodríguez', 'Mercury Riser 2020', 55000], [10, 'Bender', 'Rodríguez', 'Pluto Mini Racer', 25000], [3, 'Stewie', 'Griffin', 'Mars Daytripper', 35000], [4, 'Brian', 'Griffin', 'Venus Carrera ET', 190000.99], [5, 'Cosmo', 'Kramer', 'Mercury Riser 2020', 55000], [6, 'Philip', 'Fry', 'Saturn SUV', 65750], [7, 'Amy', 'Wong', 'Pluto Mini Racer', 25000], [8, 'Hubert J.', 'Farnsworth', 'Mars Dreamliner 787', 82000], [1, 'Homer', 'Simpson', 'Saturn SUV', 65750], [6, 'Philip', 'Fry', 'Venus Carrera ET', 190000.99]];
  const CR = [
    { b: 'empty', f: () => true, w: '', en: 'No criteria: 12 rows, one for each <b>order</b>. That is why customers 1, 6 and 10 appear twice.', ar: 'من غير شرط: 12 صف، صف لكل <b>order</b>. عشان كده العملاء 1 و6 و10 ظهروا مرتين.' },
    { b: '>80000', f: r => r[4] > 80000, w: 'WHERE Price > 80000', en: "The slide's own change: <b>&gt;80000</b> under Price. 5 rows are left, 82,000.00 or 190,000.99.", ar: 'تعديل السلايد نفسه: <b><bdi dir="ltr">&gt;80000</bdi></b> تحت Price. فضل 5 صفوف، سعرهم 82,000.00 أو 190,000.99.' },
    { b: '>82000', f: r => r[4] > 82000, w: 'WHERE Price > 82000', en: 'Our own try: the sign &gt; alone leaves out 82,000 itself, so only 3 rows are left ‡.', ar: 'تجربة من عندنا: علامة أكبر من لوحدها مابتشملش 82,000 نفسها، ففضل 3 صفوف بس ‡.' },
    { b: '>=82000', f: r => r[4] >= 82000, w: 'WHERE Price >= 82000', en: 'Our own try: with <b>&gt;=</b> the 82,000.00 rows come back ‡.', ar: 'تجربة من عندنا: مع <b><bdi dir="ltr">&gt;=</bdi></b> صفوف الـ 82,000.00 رجعت تاني ‡.' },
    { b: 'Between 25000 and 55000', f: r => r[4] >= 25000 && r[4] <= 55000, w: 'WHERE Price Between 25000 And 55000', en: 'Our own try: <b>Between</b> includes both ends, so 25,000 and 55,000 are in ‡.', ar: 'تجربة من عندنا: الـ <b>Between</b> بتشمل الطرفين، فالـ 25,000 والـ 55,000 داخلين ‡.' }];
  const money = v => v.toFixed(2).replace(/\B(?=(\d{3})+\.)/g, ',');
  function Query({ ar }) {
    const [k, setK] = useState(1), c = CR[k], n = ROWS.filter(c.f).length;
    return html`<figure className="fig"><div className="fig-stage"><div className="isv12-w" dir="ltr"><p className="isv12-cap" style=${{ marginTop: 0 }}>Criteria row under Price:</p>
      <div className="isv12-tabs">${CR.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${x.b}</button>`)}</div>
      <div className="isv12-tb isv12-tight" style=${{ gridTemplateColumns: '22px 56px minmax(0,1fr) 66px' }}><span className="isv12-h isv12-n">Id</span><span className="isv12-h">First</span><span className="isv12-h">ProductName</span><span className="isv12-h isv12-n">Price</span>
        ${ROWS.map((r, j) => { const h = c.f(r) ? (k ? ' isv12-hit' : '') : ' isv12-off'; return [r[0], r[1], r[3], money(r[4])].map((v, q) => html`<span key=${j + '-' + q} className=${(q === 0 || q === 3 ? 'isv12-n' : '') + h}>${v}</span>`); })}</div>
      <p className="isv12-cap">${n} of 12 rows in the result</p><p className="isv12-sql" style=${{ marginTop: 0 }}>${c.w || '(no WHERE line)'}</p></div></div>
      <${Cap} en=${c.en} ar=${c.ar} showAr=${ar} /></figure>`;
  }

  /* ── section 12: append, delete, update: Datasheet View only previews, Run changes ── */
  const ORD = [[4, 5, 0, 0], [5, 6, 0, 0]], DEP = [[2, 'modern2'], [3, 'modern'], [5, '']];
  const ACT = [
    { n: 'Append', t: 'order', h: ['order_id', 'customer_id', 'product_id', 'price'], c: '1fr 1.25fr 1.15fr .7fr', r: ORD, g: [['Field', 'customer_id'], ['Table', 'customer'], ['Append To', 'customer_id']], ask: 'You are about to append 6 row(s).', sql: 'INSERT INTO [order] (customer_id)\nSELECT customer_id FROM customer;',
      go: R => R.concat([1, 2, 3, 4, 5, 6].map(x => [x + 5, x, 0, 0])), hit: (r, R, d) => d && r[0] > 5,
      pre: ['<b>Datasheet View</b> only shows the 6 values that would be added. Table order still has 2 rows ‡.', 'الـ <b>Datasheet View</b> بيعرض الـ 6 قيم اللي هتتضاف بس. وجدول order لسه فيه صفين ‡.'], ok: ['Now order has 8 rows: order_id 6 to 11 are new, with customer_id 1 to 6. Price and product_id are 0, because nothing was sent to them.', 'دلوقتي order فيه 8 صفوف: من 6 لـ 11 جداد، والعملاء من 1 لـ 6. والسعر والمنتج صفر لأننا مابعتناش ليهم حاجة.'] },
    { n: 'Delete', t: 'order', h: ['order_id', 'customer_id', 'product_id', 'price'], c: '1fr 1.25fr 1.15fr .7fr', r: ORD, g: [['Field', 'price'], ['Table', 'order'], ['Delete', 'Where'], ['Criteria', '=1']], ask: 'You are about to delete 0 row(s) from the specified table.', sql: 'DELETE FROM [order]\nWHERE price = 1;',
      go: R => R, hit: () => false,
      pre: ['<b>Datasheet View</b> shows an empty list: no row has price 1. Nothing is deleted yet ‡.', 'الـ <b>Datasheet View</b> فاضي: مفيش صف سعره 1. ولسه مفيش حاجة اتمسحت ‡.'], ok: ['0 rows deleted, because no price equals 1. Now try it with <b>no criteria</b>.', 'اتمسح صفر صفوف، لأن مفيش سعر بيساوي 1. جرب دلوقتي <b>من غير شرط</b>.'] },
    { n: 'Delete, no criteria', t: 'order', h: ['order_id', 'customer_id', 'product_id', 'price'], c: '1fr 1.25fr 1.15fr .7fr', r: ORD, g: [['Field', 'price'], ['Table', 'order'], ['Delete', 'Where'], ['Criteria', '']], ask: 'You are about to delete 2 row(s) from the specified table.', sql: 'DELETE FROM [order];',
      go: () => [], hit: (r, R, d, p) => p,
      pre: ['<b>Datasheet View</b> lists <b>every</b> row: with no criterion, every row matches ‡.', 'الـ <b>Datasheet View</b> عرض <b>كل</b> الصفوف: من غير شرط كله مطابق ‡.'], ok: ['Every row is gone. The table itself stays, with its fields. Always read the number in the message ‡.', 'كل الصفوف راحت. الجدول نفسه لسه موجود بالـ fields بتاعته. اقرا الرقم اللي في الرسالة دايمًا ‡.'] },
    { n: 'Update', t: 'department', h: ['number', 'd_name'], c: '1fr 1.6fr', r: DEP, g: [['Field', 'd_name'], ['Table', 'department'], ['Update To', "'mmm'"], ['Criteria', "'modern'"]], ask: 'You are about to update 1 row(s).', sql: "UPDATE department\nSET d_name = 'mmm'\nWHERE d_name = 'modern';",
      go: R => R.map(r => r[1] === 'modern' ? [r[0], 'mmm'] : r), hit: (r, R, d, p) => (d || p) && r[0] === 3,
      pre: ['<b>Datasheet View</b> shows the 1 row that would change. It is still modern ‡.', 'الـ <b>Datasheet View</b> بيعرض الصف الوحيد اللي هيتغير. ولسه اسمه modern ‡.'], ok: ['Department 3 becomes mmm. "modern2" stays, because it is not equal to \'modern\'.', 'القسم رقم 3 بقى mmm. والـ modern2 زي ما هو، لأنه مش مساوي للشرط.'] }];
  function Action({ ar }) {
    const [k, setK] = useState(3), [st, setSt] = useState(''), a = ACT[k], done = st === 'done', R = done ? a.go(a.r) : a.r, pick = j => { setK(j); setSt(''); };
    const m = done ? a.ok : st === 'pre' ? a.pre : st === 'no' ? ['You pressed No: nothing changed.', 'دوست No: مفيش حاجة اتغيرت.'] : st === 'ask' ? ['Read the number first. Yes cannot be undone.', 'اقرا الرقم الأول. الـ Yes مالهاش undo.'] : ['Look at the table, then try <b>Datasheet View</b> and then <b>Run</b>.', 'بص على الجدول، وجرب <b>Datasheet View</b> وبعدها <b>Run</b>.'];
    return html`<figure className="fig"><div className="fig-stage"><div className="isv12-w" dir="ltr"><div className="isv12-tabs" role="group" aria-label="Query type">${ACT.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => pick(j)}>${x.n}</button>`)}</div>
      <div className="isv12-tb" style=${{ gridTemplateColumns: '84px 1fr' }}>${a.g.map((g, j) => [html`<span key=${'a' + j} className="isv12-h" style=${{ textAlign: 'right' }}>${g[0]}:</span>`, html`<span key=${'b' + j} className=${/To|Delete|Criteria/.test(g[0]) ? 'isv12-hit' : ''}>${g[1] || '(empty)'}</span>`])}</div>
      <div className="isv12-run"><button onClick=${() => setSt('pre')} disabled=${done}>Datasheet View</button><button className="isv12-go" onClick=${() => setSt('ask')} disabled=${done || st === 'ask'}>! Run</button><button onClick=${() => setSt('')}>↻ Reset</button></div>
      ${st === 'ask' && html`<div className="isv12-dlg">${a.ask}<div><button onClick=${() => setSt('done')}>Yes</button><button onClick=${() => setSt('no')}>No</button></div></div>`}
      <p className="isv12-cap">Table ${a.t}: ${R.length} row${R.length === 1 ? '' : 's'}${done ? ' after Run' : ''}</p>
      <div className="isv12-tb" style=${{ gridTemplateColumns: a.c }}>${a.h.map((h, j) => html`<span key=${j} className="isv12-h">${h}</span>`)}${R.map((r, j) => r.map((v, q) => html`<span key=${j + '-' + q} className=${a.hit(r, R, done, st === 'pre') ? 'isv12-hit' : ''}>${v === '' ? ' ' : v}</span>`))}</div>
      <p className="isv12-sql">${a.sql}</p></div></div>
      <${Cap} en=${m[0]} ar=${m[1]} showAr=${ar} /></figure>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'is-lab-symbols': Symbols, 'is-lab-car': Car, 'is-lab-howmany': HowMany, 'is-lab-read': Read, 'is-lab-company': Company, 'is-lab-sales': Sales, 'is-lab-totables': ToTables, 'is-lab-form': FormSim, 'is-lab-query': Query, 'is-lab-action': Action });
})();
