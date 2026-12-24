// Visuals for the Object Oriented Programming notes (names 'oo-…'), built on figs.js (window.FIGKIT).
// Every label and caption comes from the course material and the site's notes. build.mjs copies this file to data/; app.js loads it on demand.
(function(){ if (!document.getElementById('foo-accent')) { const s = document.createElement('style'); s.id = 'foo-accent'; s.textContent = '[data-fig^="oo-"]{ --fig-k: var(--k-os); --fig-s: var(--s-os); }'; document.head.appendChild(s); } })();
/* ── part L1 ── */
// Object Oriented Programming visuals, Lecture 1: the same two additions as a structured program and as objects, the Human program line by line in memory, building the line with new and compiling it,
// javac / byte code / JVM against C++, instance, static and local variables, ++ and -- and the bitwise operators, a tracer for the four loops, and switch with and without break.
// Every verdict and message was checked with javac, every output with java; the tracers compute their own steps.
(function () {
  const { useState, useEffect } = React;
  const { html, Cap, calm } = window.FIGKIT;
  const CSS = `
.oov1-w{ max-width:440px; margin:0 auto; color:var(--ink); display:grid; gap:8px; }
.oov1-w > *{ min-width:0; }
.oov1-tabs{ display:flex; gap:4px; }
.oov1-tabs button{ flex:1 1 auto; min-width:0; font:700 .78rem/1.15 var(--body); min-height:36px; padding:4px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.oov1-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; } .oov1-tabs button:disabled{ opacity:.4; cursor:default; }
.oov1-seg{ display:grid; grid-template-columns:104px minmax(0,1fr); gap:6px; align-items:center; font:600 .78rem/1.2 var(--body); } .oov1-seg .oov1-tabs button{ min-height:31px; }
.oov1-code{ margin:0; font:500 .8rem/1.48 var(--mono); font-variant-ligatures:none; background:var(--paper); border:1.5px solid var(--line); border-radius:8px; padding:5px 0; white-space:pre; overflow:hidden; }
.oov1-code > div{ padding:0 7px; border-left:4px solid transparent; min-height:1.48em; }
.oov1-code > div.oov1-on{ background:color-mix(in srgb, var(--fig-k) 22%, var(--paper)); border-color:var(--fig-k); font-weight:700; }
.oov1-code > div.oov1-bad{ background:color-mix(in srgb, var(--pen) 16%, var(--paper)); border-color:var(--pen); } .oov1-code > div.oov1-dim{ opacity:.45; } .oov1-code > div.oov1-ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 14%, var(--paper)); }
.oov1-scr{ border:1.5px solid var(--graphite); border-radius:8px; background:var(--paper); padding:5px 9px; font:600 .82rem/1.4 var(--mono); min-height:48px; overflow-wrap:anywhere; }
.oov1-scr small{ display:block; font:700 .75rem/1.25 var(--body); color:var(--graphite); }
.oov1-ver{ border-radius:8px; border:2px solid var(--line); background:var(--paper); padding:6px 9px; font:700 .84rem/1.3 var(--body); } .oov1-ver.oov1-ok{ border-color:var(--ok); } .oov1-ver.oov1-no{ border-color:var(--pen); }
.oov1-ver span{ display:block; font:600 .76rem/1.35 var(--mono); overflow-wrap:anywhere; }
.oov1-n{ font:600 .78rem/1 var(--body); color:var(--graphite); font-variant-numeric:tabular-nums; }
.oov1-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.oov1-obj{ border:1.8px solid var(--graphite); border-radius:9px; background:var(--paper); padding:5px 7px 7px; font:600 .78rem/1.35 var(--mono); min-width:0; } .oov1-obj > b{ display:block; font:800 .78rem/1.3 var(--body); color:var(--fig-k); }
.oov1-obj.oov1-ghost{ border-style:dashed; opacity:.5; } .oov1-obj.oov1-hot{ border-color:var(--fig-k); box-shadow:0 0 0 1.5px var(--fig-k); }
.oov1-obj i{ font-style:normal; display:block; border-radius:5px; padding:1px 4px; } .oov1-obj i.oov1-chg{ background:color-mix(in srgb, var(--fig-k) 24%, var(--paper)); }
.oov1-lines{ display:grid; gap:2px; } .oov1-lines button{ display:block; width:100%; text-align:left; font:500 .8rem/1.3 var(--mono); font-variant-ligatures:none; white-space:pre; overflow:hidden; padding:1px 7px; min-height:20px; border:1.2px solid transparent; border-left:4px solid var(--line); border-radius:5px; background:var(--paper); color:var(--ink); cursor:pointer; }
.oov1-lines button.oov1-ok{ border-color:var(--ok); font-weight:700; } .oov1-lines button.oov1-no{ border-color:var(--graphite); opacity:.75; }
.oov1-try{ display:grid; gap:4px; } .oov1-try button{ display:grid; grid-template-columns:minmax(0,1fr) 24px; gap:4px; align-items:center; text-align:left; font:600 .8rem/1.3 var(--mono); font-variant-ligatures:none; padding:5px 8px; min-height:33px; border:1.5px solid var(--line); border-radius:8px; background:var(--paper); color:var(--ink); cursor:pointer; }
.oov1-try button b{ text-align:center; font:800 1rem/1 var(--body); } .oov1-try button.oov1-ok{ border-color:var(--ok); } .oov1-try button.oov1-ok b{ color:var(--ok); } .oov1-try button.oov1-no{ border-color:var(--pen); } .oov1-try button.oov1-no b{ color:var(--pen); } .oov1-try button.oov1-sel{ box-shadow:0 0 0 1.5px var(--fig-k); }
.oov1-row{ display:grid; grid-template-columns:minmax(50px,max-content) 24px minmax(0,1fr); align-items:center; } .oov1-row.oov1-ghost{ visibility:hidden; }
.oov1-ref{ border:1.8px solid var(--graphite); border-radius:7px; background:var(--paper); text-align:center; font:700 .82rem/1.2 var(--mono); padding:5px 4px; } .oov1-ref small{ display:block; font:600 .74rem/1.15 var(--body); color:var(--graphite); }
.oov1-arr{ position:relative; height:2px; background:var(--fig-k); margin-right:7px; } .oov1-arr::after{ content:""; position:absolute; right:-7px; top:-5px; border-left:8px solid var(--fig-k); border-top:6px solid transparent; border-bottom:6px solid transparent; } .oov1-arr.oov1-off{ visibility:hidden; }
.oov1-f2{ display:grid; grid-template-columns:1fr 1fr; gap:3px 6px; } .oov1-f2 span{ display:block; border-radius:5px; padding:1px 4px; font:700 .8rem/1.25 var(--mono); background:var(--paper-2); min-width:0; overflow-wrap:anywhere; } .oov1-f2 span small{ display:block; font:600 .74rem/1.15 var(--body); color:var(--graphite); } .oov1-f2 span.oov1-chg{ background:color-mix(in srgb, var(--fig-k) 26%, var(--paper)); } .oov1-f2.oov1-three{ grid-template-columns:1fr 1fr 1fr; }
.oov1-lane{ border:1.6px dashed var(--graphite); border-radius:10px; padding:5px 7px 7px; display:grid; gap:5px; } .oov1-lane > b{ font:800 .78rem/1.2 var(--body); color:var(--graphite); } .oov1-lane.oov1-hot{ border-color:var(--fig-k); border-style:solid; }
.oov1-chips{ display:flex; flex-wrap:wrap; gap:5px; } .oov1-chips span{ border:1.5px solid var(--line); border-radius:7px; background:var(--paper); padding:3px 7px; font:700 .82rem/1.25 var(--mono); } .oov1-chips span.oov1-chg{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 22%, var(--paper)); } .oov1-chips span.oov1-gone{ opacity:.45; text-decoration:line-through; }
.oov1-down{ text-align:center; font:800 .84rem/1.1 var(--mono); color:var(--fig-k); min-height:1.1em; }
.oov1-parts{ display:flex; justify-content:center; gap:5px; font:700 .92rem/1.2 var(--mono); } .oov1-parts > span{ text-align:center; border-bottom:4px solid var(--line); padding:3px 2px; white-space:pre; } .oov1-parts > span.oov1-p1{ border-color:var(--ok); } .oov1-parts > span.oov1-p2{ border-color:var(--fig-k); } .oov1-parts > span.oov1-p3{ border-color:var(--pen); }
.oov1-box{ border:1.8px solid var(--line); border-radius:9px; background:var(--paper); padding:6px 8px; text-align:center; font:700 .82rem/1.3 var(--mono); } .oov1-box small{ display:block; font:600 .76rem/1.25 var(--body); color:var(--graphite); } .oov1-box.oov1-hot{ border-color:var(--fig-k); box-shadow:0 0 0 1.5px var(--fig-k); } .oov1-box.oov1-ghost{ opacity:.35; border-style:dashed; } .oov1-box.oov1-bad{ border-color:var(--pen); }
.oov1-act{ display:grid; grid-template-columns:1fr 1fr; gap:5px; } .oov1-act button{ font:700 .82rem/1.2 var(--mono); min-height:36px; border:1.5px solid var(--line); border-radius:8px; background:var(--paper); color:var(--ink); cursor:pointer; padding:3px; } .oov1-act button:disabled{ opacity:.4; } .oov1-act button.oov1-sel{ border-color:var(--fig-k); box-shadow:0 0 0 1.5px var(--fig-k); }
.oov1-bits{ display:grid; grid-template-columns:62px repeat(8, minmax(0,1fr)); gap:3px; align-items:center; font:700 .84rem/1.2 var(--mono); text-align:center; } .oov1-bits i{ font:700 .76rem/1.2 var(--mono); font-style:normal; text-align:left; } .oov1-bits span{ border:1.4px solid var(--line); border-radius:5px; background:var(--paper); padding:4px 0; } .oov1-bits span.oov1-chg{ background:color-mix(in srgb, var(--fig-k) 28%, var(--paper)); border-color:var(--fig-k); }
.oov1-fl{ display:grid; grid-template-columns:72px minmax(0,1fr) 62px; gap:6px; align-items:center; border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:5px 7px; font:600 .8rem/1.25 var(--body); } .oov1-fl b{ font:700 .8rem/1.2 var(--mono); } .oov1-fl em{ font:700 .76rem/1.2 var(--mono); font-style:normal; text-align:right; color:var(--pen); } .oov1-fl.oov1-hot{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 20%, var(--paper)); } .oov1-fl.oov1-past{ opacity:.5; } .oov1-fall{ display:grid; gap:3px; }
`;
  if (!document.getElementById('oov1-css')) { const s = document.createElement('style'); s.id = 'oov1-css'; s.textContent = CSS; document.head.appendChild(s); }
  const cx = (...a) => a.filter(Boolean).join(' ');
  const c = s => `<bdi dir="ltr"><code>${s}</code></bdi>`, L = s => `<span class="ltr">${s}</span>`;   // code and long English lines inside Arabic
  const Tabs = ({ list, i, set, label, off = [] }) => html`<div className="oov1-tabs" role="group" aria-label=${label}>${list.map((x, j) => html`<button key=${j} aria-pressed=${String(i === j)} disabled=${off.includes(j)} onClick=${() => set(j)}>${x}</button>`)}</div>`;
  const Seg = p => html`<div className="oov1-seg"><span>${p.label}</span><${Tabs} ...${p} /></div>`;
  const Code = ({ lines, on = [], bad = [], dim = [], ok = [] }) => html`<div className="oov1-code">${lines.map((l, j) => html`<div key=${j} className=${cx(on.includes(j) && 'oov1-on', bad.includes(j) && 'oov1-bad', dim.includes(j) && 'oov1-dim', ok.includes(j) && 'oov1-ok')}>${l}</div>`)}</div>`;
  const Screen = ({ out }) => html`<div className="oov1-scr"><small>Screen</small>${out.length ? out.map((x, j) => html`<div key=${j}>${x}</div>`) : ' '}</div>`;
  const Ver = ({ ok, t, msg }) => html`<div className=${cx('oov1-ver', ok ? 'oov1-ok' : 'oov1-no')}>${ok ? '✓ ' : '✗ '}${t}${msg && html`<span>${msg}</span>`}</div>`;
  const Frame = ({ en, ar, showAr, bar, children }) => html`<figure className="fig"><div className="fig-stage"><div className="oov1-w" dir="ltr">${children}</div></div><${Cap} en=${en} ar=${ar} showAr=${showAr} />${bar}</figure>`;
  function useRun(n, ms = 2200) {
    const [i, setI] = useState(calm() ? 1e6 : 0), [play, setPlay] = useState(!calm()), j = Math.min(i, n - 1);
    useEffect(() => { if (!play) return; if (j >= n - 1) { setPlay(false); return; } const t = setTimeout(() => setI(j + 1), ms); return () => clearTimeout(t); }, [j, play, n]);
    return [j, { go: k => { setPlay(false); setI(k); }, replay: () => { setI(0); setPlay(!calm()); }, reset: () => { setI(calm() ? 1e6 : 0); setPlay(!calm()); } }];
  }
  const RunBar = ({ n, i, ctl }) => html`<div className="fig-bar"><span className="oov1-n">Step ${i + 1} / ${n}</span><span className="grow"></span>
    <button className="fig-btn" onClick=${() => ctl.go(Math.max(0, i - 1))} disabled=${i === 0} aria-label="Previous step">‹ Back</button>
    <button className="fig-btn" onClick=${() => ctl.go(Math.min(n - 1, i + 1))} disabled=${i === n - 1} aria-label="Next step">Next ›</button>
    <button className="fig-btn" onClick=${ctl.replay}>↻ Replay</button></div>`;

  // a reference on the left, an arrow, the object on the right
  const Row = ({ name, type, on = true, arrow = true, children }) => html`<div className=${cx('oov1-row', !on && 'oov1-ghost')}><div className="oov1-ref">${name}<small>${type}</small></div><div className=${cx('oov1-arr', !arrow && 'oov1-off')}></div><div>${children}</div></div>`;
  const Fields = ({ f, chg = [], three }) => html`<div className=${cx('oov1-f2', three && 'oov1-three')}>${f.map(([k, v], j) => html`<span key=${k} className=${chg.includes(k) ? 'oov1-chg' : ''}><small>${k}</small>${v}</span>`)}</div>`;

  /* ── section 2: one job, two shapes ── */
  const S1 = [
    { d: ['num1 = 100', 'num2 = 200'], out: [], en: 'The data lives in main. The function <code>sum</code> stands alone and owns nothing.', ar: `البيانات عايشة في الـ main، والـ function واقفة لوحدها ومعندهاش أي بيانات.` },
    { d: ['num1 = 100', 'num2 = 200'], call: 'sum(100, 200)', hot: 1, out: [], en: 'main <b>calls the function first</b> and sends the data to it.', ar: 'الـ main <b>بينادي الـ function الأول</b> ويبعت لها البيانات.' },
    { d: ['num1 = 100', 'num2 = 200'], call: 'returns 300', out: ['Result: 300'], en: 'The function returns 300 and forgets everything.', ar: 'الـ function رجّعت 300 ونسيت كل حاجة.' },
    { d: ['num1 = 50', 'num2 = 60'], chg: 1, call: 'sum(50, 60)', hot: 1, out: ['Result: 300'], en: 'A second pair in the same variables: 100 and 200 are gone. main must look after every value itself.', ar: 'لو حطينا رقمين تانيين في نفس المتغيرات، الـ 100 والـ 200 راحوا. الـ main لازم يشيل هم كل قيمة بنفسه.' },
    { d: ['num1 = 50', 'num2 = 60'], call: 'returns 110', out: ['Result: 300', 'Result: 110'], en: 'Process first, data second. That is the structured shape.', ar: 'العملية الأول والبيانات بعدها. هو ده شكل الـ structured.' }];
  const Z = ['0', '0', '0'];
  const S2 = [
    { s: null, m: null, out: [], en: 'The class <code>Sum</code> holds the data <b>and</b> the method together. It is only a blueprint: no numbers yet.', ar: `الـ class فيه البيانات <b>و</b>الـ method مع بعض. ده رسمة بس، لسه مفيش أرقام.` },
    { s: Z, m: null, chg: 's', out: [], en: '<code>Sum s = new Sum( );</code> makes one object with its own x, y and result, all 0.', ar: `أول object اتعمل، وليه x و y و result بتوعه وكلهم صفر:${L('Sum s = new Sum( );')}` },
    { s: ['100', '200', '300'], m: null, chg: 's', out: [], en: 's gets 100 and 200, and its own method gives 300.', ar: 'الـ object الأول خد 100 و 200، والـ method بتاعته طلعت 300.' },
    { s: ['100', '200', '300'], m: ['50', '60', '110'], chg: 'm', out: [], en: 'A second object m keeps its own 50, 60, 110. <b>s did not change.</b>', ar: 'الـ object التاني معاه 50 و 60 و 110 بتوعه، <b>والأول متغيرش خالص.</b>' },
    { s: ['100', '200', '300'], m: ['50', '60', '110'], out: ['300', '110'], en: 'Data first: each object carries its data and its method.', ar: 'البيانات الأول: كل object شايل بياناته والـ method بتاعته.' }];
  function TwoShapes({ ar }) {
    const [t, setT] = useState(0), ss = t ? S2 : S1, [i, ctl] = useRun(ss.length, 2800), s = ss[i];
    const obj = (n, v) => html`<${Row} key=${n} name=${n} type="Sum" on=${!!v}><div className=${cx('oov1-obj', s.chg === n && 'oov1-hot')}><${Fields} three=${true} f=${['x', 'y', 'result'].map((k, j) => [k, (v || Z)[j]])} /></div></${Row}>`;
    return html`<${Frame} showAr=${ar} en=${s.en} ar=${s.ar} bar=${html`<${RunBar} n=${ss.length} i=${i} ctl=${ctl} />`}>
      <${Tabs} list=${['Structured', 'Object oriented']} i=${t} set=${k => { setT(k); ctl.reset(); }} label="Shape of the program" />
      ${t ? html`<div className=${cx('oov1-lane', !s.s && 'oov1-hot')}><b>class Sum (the blueprint)</b><div className="oov1-chips"><span>int x, y, result</span><span>sum(a, b)</span></div></div>${obj('s', s.s)}${obj('m', s.m)}`
        : html`<div className="oov1-lane"><b>main: the data</b><div className="oov1-chips">${s.d.map(x => html`<span key=${x} className=${s.chg ? 'oov1-chg' : ''}>${x}</span>`)}</div></div>
          <div className="oov1-down">${s.call ? (/^ret/.test(s.call) ? '▲ ' : '▼ ') + s.call : ' '}</div>
          <div className=${cx('oov1-lane', s.hot && 'oov1-hot')}><b>a function alone: the process</b><div className="oov1-chips"><span>int sum(int a, int b)</span></div></div>`}
      <${Screen} out=${s.out} /></${Frame}>`;
  }

  /* ── section 4: the Human program, line by line ── */
  const flt = n => n + '.0', Q = s => s === null ? 'null' : '"' + s + '"';
  const HL = slip => ['Human h1 = new Human( );', 'h1.name = "Ahmed";', 'h1.age = 30;', 'h1.gender = "male";', 'Human h2 = new Human( );', 'h2.name = "Heba";', slip ? 'h1.age = 20;' : 'h2.age = 20;', 'h2.gender = "female";', 'h1.printname( );', 'h2.printname( );', 'System.out.println(h1.age);', 'System.out.println(h2.address);'];
  const HC = [
    ['<b>new</b> stamps a Human in memory and h1 points at it. Nothing was given yet: three null and 0.0.', 'كلمة <b>new</b> عملت object في الـ memory، والاسم بيشاور عليه. لسه مفيش قيم: تلاتة null و <bdi dir="ltr">0.0</bdi>.'],
    ['Follow the dot: go to the object of h1 and write its name.', 'امشي ورا النقطة: روح للـ object الأول واكتب الـ name بتاعه.'],
    ['age is a float, so 30 is kept as 30.0.', 'الـ age نوعها float، فالـ 30 اتخزنت <bdi dir="ltr">30.0</bdi>.'],
    ['gender is written. Nobody writes address, so it stays null.', 'الـ gender اتكتبت. الـ address محدش كتب فيها، فهتفضل null.'],
    ['new again: a <b>second</b> object with its own default values. It copies nothing from h1.', 'كلمة new تاني: object <b>تاني</b> بقيمه الافتراضية، ومش بياخد حاجة من الأول.'],
    ['The dot after h2 goes to the second object only.', 'النقطة بعد h2 بتروح للـ object التاني بس.'],
    ['The age of Heba is 20.0. Ahmed is still 30.0.', 'الـ age بتاعة هبة بقت <bdi dir="ltr">20.0</bdi>، وأحمد لسه <bdi dir="ltr">30.0</bdi>.'],
    ['Two objects from one class, with different values.', 'اتنين objects من نفس الـ class، وقيمهم مختلفة.'],
    ['Called on h1, so the method prints the name inside h1.', 'النداء على h1، فالـ method بتطبع الاسم اللي جواه.'],
    ['The same method, another object, another answer.', 'نفس الـ method، بس object تاني، فالناتج اتغير.'],
    ['', ''], ['The address of h2 never got a value: it prints null.', 'الـ address عمرها ما خدت قيمة، فبيطبع null.']];
  const humanRun = slip => { const h = { h1: null, h2: null }, out = [], r = []; HL(slip).forEach((l, k) => { let chg = null, m;
    if ((m = /= new/.exec(l))) { const n = l.slice(6, 8); h[n] = { name: null, address: null, gender: null, age: 0 }; chg = [n]; }
    else if ((m = /^(h\d)\.(\w+) = (.*);/.exec(l))) { h[m[1]][m[2]] = m[2] === 'age' ? +m[3] : m[3].slice(1, -1); chg = [m[1], m[2]]; }
    else if ((m = /^(h\d)\.printname/.exec(l))) { out.push(String(h[m[1]].name)); chg = [m[1]]; }
    else { m = /\((h\d)\.(\w+)\)/.exec(l); const v = h[m[1]][m[2]]; out.push(m[2] === 'age' ? flt(v) : String(v)); chg = [m[1]]; }
    let c = HC[k]; if (k === 6 && slip) c = ['The slide wrote <b>h1</b>.age here ‡. The dot goes to Ahmed, so his age changes, and Heba stays 0.0.', 'السلايد كاتب <b>h1</b> هنا ‡. النقطة راحت لأحمد فعمره اتغير، وهبة فضلت <bdi dir="ltr">0.0</bdi>.'];
    if (k === 10) c = slip ? ['Ahmed prints 20.0: that is why the slide\'s line is a mistake.', 'أحمد بيطبع <bdi dir="ltr">20.0</bdi>، عشان كده سطر السلايد غلطة.'] : ['A float prints with its .0.', 'الـ float بيتطبع ومعاه <bdi dir="ltr">.0</bdi>.'];
    r.push({ h1: h.h1 && Object.assign({}, h.h1), h2: h.h2 && Object.assign({}, h.h2), out: out.slice(), chg, c }); }); return r; };
  function Human({ ar }) {
    const [t, setT] = useState(0), run = humanRun(t), code = HL(t), [i, ctl] = useRun(run.length, 2600), s = run[i], a = Math.max(0, Math.min(code.length - 4, i - 1));
    const obj = n => { const o = s[n] || { name: null, address: null, gender: null, age: 0 }; return html`<${Row} key=${n} name=${n} type="Human" on=${!!s[n]}><div className=${cx('oov1-obj', s.chg[0] === n && 'oov1-hot')}><${Fields} chg=${s.chg[0] === n && s.chg[1] ? [s.chg[1]] : []} f=${[['name', Q(o.name)], ['address', Q(o.address)], ['gender', Q(o.gender)], ['age', flt(o.age)]]} /></div></${Row}>`; };
    return html`<${Frame} showAr=${ar} en=${s.c[0]} ar=${s.c[1]} bar=${html`<${RunBar} n=${run.length} i=${i} ctl=${ctl} />`}>
      <${Tabs} list=${['h2.age = 20;', "the slide's h1.age ‡"]} i=${t} set=${k => { setT(k); ctl.go(Math.min(i, 6)); }} label="Line 7 of the program" />
      <${Code} lines=${code.slice(a, a + 4)} on=${[i - a]} />${obj('h1')}${obj('h2')}<div className="oov1-scr"><small>Screen (↵ = new line)</small>${s.out.join(' ↵ ') || ' '}</div></${Frame}>`;
  }

  /* ── section 5: build the line that creates an object, then compile it ── */
  const NAMES = ['Bird', 'Cars', 'Cats'];
  function NewLine({ ar }) {
    const [k, setK] = useState(0), [r, setR] = useState(0), [n, setN] = useState(1), [p, setP] = useState(0), N = NAMES[k], v = N[0].toLowerCase();
    const st = r ? 3 : n ? (p ? 4 : 1) : p ? 2 : 0;   // 0 right, 1 no new, 2 no ( ), 3 declaration only, 4 only the name
    const T = [
      [`Right. <b>${N} ${v}</b> declares, <b>new</b> creates the object (instantiation), <b>${N}( )</b> calls the constructor (initialization).`, `السطر ده صح. الأول <b>declaration</b>، وبعده new بتعمل الـ object (<b>instantiation</b>)، وبعده نداء الـ constructor (<b>initialization</b>).`],
      [`Without new, Java looks for a <b>method</b> called ${N}( ) and does not find it.`, `من غير new، الـ compiler فاكر إنك بتنادي <b>method</b> بالاسم ده، ومش لاقيها.`],
      [`The parentheses are missing, so no constructor is called.`, 'القوسين ناقصين، فمفيش constructor اتنده.'],
      [`It compiles, but it is only a <b>declaration</b>: a name with no object. Using ${v}.age now is refused.`, `بيعمل compile، بس ده <b>declaration</b> بس: اسم من غير object. ولو استخدمته دلوقتي هيترفض.`],
      [`Java looks for a <b>variable</b> called ${N}. The class name alone makes nothing.`, 'الـ compiler بيدور على <b>متغير</b> بالاسم ده. اسم الـ class لوحده مش بيعمل حاجة.']][st];
    const msg = [null, `cannot find symbol: method ${N}()`, "'(' or '[' expected", null, `cannot find symbol: variable ${N}`][st];
    const line = `${N} ${v}` + (r ? ';' : ' = ' + (n ? '' : 'new ') + N + (p ? '' : '( )') + ';');
    return html`<${Frame} showAr=${ar} en=${T[0]} ar=${T[1]}>
      <${Tabs} list=${NAMES} i=${k} set=${setK} label="Class name" />
      <${Seg} label="after the name" list=${['= ...', 'nothing']} i=${r} set=${setR} /><${Seg} label="the word new" list=${['yes', 'no']} i=${n} set=${setN} off=${r ? [0, 1] : []} /><${Seg} label="the ( )" list=${['yes', 'no']} i=${p} set=${setP} off=${r ? [0, 1] : []} />
      <div className="oov1-parts">${st === 0 ? html`<span className="oov1-p1">${N} ${v}</span><span>=</span><span className="oov1-p2">new</span><span className="oov1-p3">${N}( );</span>` : html`<span>${line}</span>`}</div>
      <${Ver} ok=${st === 0 || st === 3} t=${st === 0 || st === 3 ? 'It compiles' : 'Compile error'} msg=${msg} />
      <${Row} name=${v} type=${N} arrow=${st === 0} on=${st === 0 || st === 3}><div className=${cx('oov1-obj', st === 0 ? 'oov1-hot' : 'oov1-ghost')}><b>${st === 0 ? 'one ' + N + ' object' : 'no object yet'}</b>${st === 0 ? 'in memory' : ' '}</div></${Row}></${Frame}>`;
  }

  /* ── section 7: compile once, run anywhere ── */
  const J1 = [['You write <code>Test.java</code>: text that people read.', 'إنت بتكتب ملف نص يقراه البني آدم، اسمه <code>Test.java</code>.', 0], ['<b>javac</b> compiles it into <b>byte code</b>: Test.class. It is not the machine code of any computer.', 'الـ <b>javac</b> بيحوله لـ <b>byte code</b> في ملف Test.class. ده مش لغة أي جهاز معين.', 1], ['The JVM of Windows <b>interprets</b> the byte code.', 'الـ JVM بتاع Windows <b>بيترجم</b> الـ byte code وهو شغال.', 2], ['The <b>same file</b> goes to Linux. Its own JVM runs it: nothing is compiled again.', '<b>نفس الملف</b> راح لـ Linux، والـ JVM بتاعه شغله من غير ما نعمل compile تاني.', 3], ['Write Once, Run Anywhere (WORA): every platform that has a JVM.', 'اكتب مرة وشغّل في أي مكان، يعني WORA: أي platform عليها JVM.', 3]];
  const J2 = [['The same idea in C++: one source file.', 'نفس الفكرة في <bdi dir="ltr">C++</bdi>: ملف source واحد.', 0], ['The compiler makes the machine code of <b>one platform</b>, here Windows.', 'الـ compiler بيطلع machine code بتاع <b>platform واحدة</b>، هنا Windows.', 1], ['On Windows it runs directly.', 'على Windows بيشتغل على طول.', 2], ['The Windows file does not run on Linux: compile the source again there.', 'ملف Windows مش بيشتغل على Linux: لازم compile تاني هناك.', 3]];
  function Jvm({ ar }) {
    const [t, setT] = useState(0), ss = t ? J2 : J1, [i, ctl] = useRun(ss.length, 2800), at = ss[i][2];
    const B = (n, a, b, bad) => html`<div className=${cx('oov1-box', at < n ? 'oov1-ghost' : at === n ? (bad ? 'oov1-bad' : 'oov1-hot') : '')}>${a}<small>${b}</small></div>`;
    return html`<${Frame} showAr=${ar} en=${ss[i][0]} ar=${ss[i][1]} bar=${html`<${RunBar} n=${ss.length} i=${i} ctl=${ctl} />`}>
      <${Tabs} list=${['Java', 'C++']} i=${t} set=${k => { setT(k); ctl.reset(); }} label="Language" />
      ${B(0, t ? 'Test.cpp' : 'Test.java', 'source code')}<div className="oov1-down">${at > 0 ? (t ? '▼ C++ compiler' : '▼ javac') : ' '}</div>
      ${B(1, t ? 'Windows machine code' : 'Test.class', t ? 'for one platform' : 'byte code, platform independent')}
      <div className="oov1-two"><div className="oov1-down">${at > 1 ? (t ? '▼' : '▼ JVM') : ' '}</div><div className="oov1-down">${at > 2 ? (t ? '✗' : '▼ JVM') : ' '}</div></div>
      <div className="oov1-two">${B(2, 'Windows', at >= 2 ? 'runs ✓' : '...')}${B(3, 'Linux', at >= 3 ? (t ? 'compile again' : 'runs ✓') : '...', t)}</div></${Frame}>`;
  }

  /* ── section 9: one per object, one per class, one per entry ── */
  const LIFE = ['int x;', 'for (x = 0; x < 3; x++) {', '  int y = -1;', '  println("y is: " + y);', '  y = 100;', '  println("y is now: " + y);', '}'];
  const lifeRun = () => { const r = [], out = []; let x = 0; const add = (on, y, en, a) => r.push({ on, x, y, out: out.slice(), en, ar: a });
    for (x = 0; x < 3; x++) { add([1, 2], -1, `Round ${x + 1}: the block is entered, so a <b>new y</b> is created with -1.`, `اللفة ${x + 1}: دخلنا الـ block، فاتعمل <b>y جديد</b> بقيمة <bdi dir="ltr">-1</bdi>.`); out.push('y is: -1'); out.push('y is now: 100'); add([3, 4, 5], 100, 'It prints -1, becomes 100, prints 100.', 'بيطبع <bdi dir="ltr">-1</bdi>، وبعدها يبقى 100، ويطبع 100.'); }
    add([6], null, 'x reached 3. Each block end destroyed its y, so <b>the 100 was lost every time</b>.', 'الـ x وصل 3. مع آخر كل block الـ y بيموت، عشان كده <b>الـ 100 ضاعت كل مرة</b>.'); return r; };
  function Vars({ ar }) {
    const [t, setT] = useState(0), life = lifeRun(), [i, ctl] = useRun(life.length, 2600), L0 = { a: [0, 0], b: 0, n: 2, k: -1 }, [v, setV] = useState(L0), s = life[i];
    const acts = ['c1.a++;', 'c2.a++;', 'Counter.b++;', 'c1.b++;', 'new Counter( )'];
    const doit = k => setV(p => k === 4 ? { a: p.a.concat(0), b: p.b, n: p.n + 1, k } : k < 2 ? { a: p.a.map((x, j) => j === k ? x + 1 : x), b: p.b, n: p.n, k } : { a: p.a, b: p.b + 1, n: p.n, k });
    const cap = { '-1': ['<b>a</b> is an instance variable: one copy in each object. <b>b</b> is static: one copy in the class. Tap a line.', 'الـ <b>a</b> متغير instance: نسخة في كل object. والـ <b>b</b> static: نسخة واحدة في الـ class. اضغط على سطر.'], 0: ['Only the a of c1 changed.', 'اتغير a بتاع أول object بس.'], 1: ['Only the a of c2 changed.', 'اتغير a بتاع تاني object بس.'], 2: ['The one b of the class changed, so <b>every object sees it</b>.', 'الـ b الوحيد بتاع الـ class اتغير، <b>فكل الـ objects شايفينه</b>.'], 3: ['Written through c1, but it is still the class\'s one b. Counter.b is the clear way.', 'كتبناها عن طريق object، بس هو نفس الـ b الوحيد. الأوضح نكتبها باسم الـ class.'], 4: [`A new object gets its own a = 0, and shares b = ${v.b}.`, `الـ object الجديد خد a بتاعه بصفر، والـ b مشترك وقيمته ${v.b}.`] }[v.k];
    return html`<${Frame} showAr=${ar} en=${t ? s.en : cap[0]} ar=${t ? s.ar : cap[1]} bar=${t ? html`<${RunBar} n=${life.length} i=${i} ctl=${ctl} />` : html`<div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => setV(L0)}>↻ Reset</button></div>`}>
      <${Tabs} list=${['instance / static', 'local']} i=${t} set=${k => { setT(k); ctl.reset(); }} label="Kind of variable" />
      ${t ? html`<${Code} lines=${LIFE} on=${s.on} /><div className="oov1-chips"><span>x = ${s.x}</span><span className=${s.y === null ? 'oov1-gone' : 'oov1-chg'}>${s.y === null ? 'y' : 'y = ' + s.y}</span></div><div className="oov1-scr"><small>Screen (last 2 lines of ${s.out.length})</small>${s.out.slice(-2).map((x, j) => html`<div key=${j}>${x}</div>`)}</div>`
        : html`<div className=${cx('oov1-lane', (v.k === 2 || v.k === 3) && 'oov1-hot')}><b>class Counter</b><div className="oov1-chips"><span className=${v.k === 2 || v.k === 3 ? 'oov1-chg' : ''}>static b = ${v.b}</span></div></div>
          <div className="oov1-f2 oov1-three">${v.a.map((x, j) => html`<div key=${j} className=${cx('oov1-obj', (v.k === j || (v.k === 4 && j === v.n - 1)) && 'oov1-hot')}><b>c${j + 1}</b>a = ${x}</div>`)}</div>
          <div className="oov1-act">${acts.map((x, j) => html`<button key=${j} className=${v.k === j ? 'oov1-sel' : ''} disabled=${j === 4 && v.n > 5} onClick=${() => doit(j)}>${x}</button>`)}</div>`}</${Frame}>`;
  }

  /* ── section 10: ++ / -- step by step, and the bitwise operators in 8 bits ── */
  const INC = [['b % a', 'b'], ['c % a', 'c'], ['a++', 'a', 1, 0], ['a--', 'a', -1, 0], ['d++', 'd', 1, 0], ['++d', 'd', 1, 1]];
  const incRun = () => { const v = { a: 10, b: 20, c: 25, d: 25 }; return INC.map(([x, n, add, pre]) => { const old = v[n], o = Object.assign({}, v); let given, en, ar;
    if (!add) { given = old % v.a; en = `${old} divided by ${v.a} leaves <b>${given}</b>. No variable changes.`; ar = `باقي القسمة هو <b>${given}</b>، ومفيش متغير بيتغير:${L(`${old} % ${v.a} = ${given}`)}`; }
    else { v[n] += add; given = pre ? v[n] : old; en = pre ? `The sign is <b>before</b>: change first, then give. ${n} becomes ${v[n]} and gives <b>${given}</b>.` : `The sign is <b>after</b>: give the old value <b>${given}</b> first, then ${n} becomes ${v[n]}.`; ar = pre ? `العلامة <b>قبل</b> الاسم: غيّر الأول وبعدين ادّي. القيمة بقت ${v[n]} واتطبعت <b>${given}</b>.` : `العلامة <b>بعد</b> الاسم: ادّي القديم <b>${given}</b> الأول، وبعدها القيمة تبقى ${v[n]}.`; }
    return { x, n: add ? n : null, given, o, v: Object.assign({}, v), en, ar }; }); };
  const BIT = [['a & b', (a, b) => a & b, '1 only where <b>both</b> bits are 1.', 'بيطلع 1 لما <b>الاتنين</b> يبقوا 1.'], ['a | b', (a, b) => a | b, '1 where <b>at least one</b> bit is 1.', 'بيطلع 1 لو <b>واحد على الأقل</b> بـ 1.'], ['a ^ b', (a, b) => a ^ b, '1 where the bits are <b>different</b>.', 'بيطلع 1 لو الاتنين <b>مختلفين</b>.'], ['~a', a => ~a, 'Every bit flips: ~60 is <b>-61</b>. The book\'s table says -60 ‡.', 'كل bit بيتقلب، والناتج <bdi dir="ltr"><b>-61</b></bdi>. جدول الكتاب كاتب <bdi dir="ltr">-60</bdi> ‡.'], ['a << 2', a => a << 2, 'Two places to the left: 60 x 4 = 240.', 'خطوتين شمال، يعني ضرب في 4.'], ['a >> 2', a => a >> 2, 'Two places to the right: 60 / 4 = 15.', 'خطوتين يمين، يعني قسمة على 4.']];
  const bin = n => [...((n & 255) + 256).toString(2).slice(1)];
  function Incr({ ar }) {
    const [t, setT] = useState(0), run = incRun(), [i, ctl] = useRun(run.length, 2800), [k, setK] = useState(0), s = run[i], B = BIT[k], res = B[1](60, 13);
    return html`<${Frame} showAr=${ar} en=${t ? B[2] : s.en} ar=${t ? B[3] : s.ar} bar=${t ? null : html`<${RunBar} n=${run.length} i=${i} ctl=${ctl} />`}>
      <${Tabs} list=${['++ -- %', 'bitwise']} i=${t} set=${j => { setT(j); ctl.reset(); }} label="Operators" />
      ${t ? html`<div className="oov1-act" style=${{ gridTemplateColumns: '1fr 1fr 1fr' }}>${BIT.map((x, j) => html`<button key=${j} className=${k === j ? 'oov1-sel' : ''} aria-pressed=${String(k === j)} onClick=${() => setK(j)}>${x[0]}</button>`)}</div>
          <div className="oov1-bits"><i>a = 60</i>${bin(60).map((x, j) => html`<span key=${j}>${x}</span>`)}${k < 3 && html`<i>b = 13</i>${bin(13).map((x, j) => html`<span key=${'b' + j}>${x}</span>`)}`}<i>${B[0]}</i>${bin(res).map((x, j) => html`<span key=${'r' + j} className=${x === '1' ? 'oov1-chg' : ''}>${x}</span>`)}</div><${Screen} out=${[String(res)]} />`
        : html`<${Code} lines=${run.map(r => r.x)} on=${[i]} /><div className="oov1-f2 oov1-three" style=${{ gridTemplateColumns: 'repeat(4, 1fr)' }}>${['a', 'b', 'c', 'd'].map(n => html`<span key=${n} className=${s.n === n ? 'oov1-chg' : ''}><small>${n}</small>${s.n === n ? s.o[n] + ' → ' + s.v[n] : s.v[n]}</span>`)}</div><${Screen} out=${[s.x + ' = ' + s.given]} />`}</${Frame}>`;
  }

  /* ── section 11: one tracer for the loops ── */
  const KIND = ['for', 'for ( : )', 'while', 'do'], OPT = [['x < 13', 'x < 10'], ['no jump', 'break', 'continue'], ['x = 1', 'x = 5'], ['x = 1', 'x = 5']];
  const loopRun = (k, o) => { const r = [], out = []; let x = null; const add = (on, en, a, test) => { if (r.length < 40) r.push({ on, x, test, out: out.slice(), en, ar: a }); };
    const TR = ['true: go into the body.', 'الشرط true: ادخل الجسم.'], FL = ['false: leave the loop.', 'الشرط false: اخرج من الـ loop.'];
    let code;
    if (k === 0) { const lim = o ? 10 : 13; code = [`for (int x = 10; x < ${lim};`, '     x = x + 1)', '  print(x + " ");'];
      x = 10; add([0], '<b>Initialization</b>: first, and only once.', 'البداية <b>initialization</b>: أول حاجة ومرة واحدة بس.'); 
      for (;;) { const ok = x < lim; add([0], `<b>Boolean expression</b>: ${x} &lt; ${lim} is ${ok ? TR[0] : FL[0]}`, ok ? TR[1] : FL[1], ok); if (!ok) break; out.push(x); add([2], '<b>Body</b>.', 'دور <b>الجسم</b>: بيطبع قيمة x.'); x++; add([1], '<b>Update</b>, then back to the test.', 'التحديث <b>update</b>، وبعدها ارجع للشرط.'); } }
    else if (k === 1) { const N = [10, 20, 30, 40, 50]; code = ['int[ ] n = {10,20,30,40,50};', 'for (int x : n) {'].concat(o ? [`  if (x == 30) { ${o === 1 ? 'break' : 'continue'}; }`] : [], ['  print(x + " ");', '}']); const pl = code.length - 2;
      for (const v of N) { x = v; if (o && v === 30) { add([2], o === 1 ? '<b>break</b>: the whole loop stops here.' : '<b>continue</b>: skip the rest of this round, take the next element.', o === 1 ? 'الـ <b>break</b> بيوقف الـ loop كلها هنا.' : 'الـ <b>continue</b> بيسيب باقي اللفة دي ويروح للعنصر اللي بعده.'); if (o === 1) break; continue; }
        out.push(v); add([1, pl], `x takes the element ${v}, and it is printed.`, `الـ x خد العنصر ${v} واتطبع.`); }
      add([code.length - 1], `The loop is over. Printed: <b>${out.join(' ')}</b>`, `الـ loop خلصت، واتطبع:${L(out.join(' '))}`); }
    else { const st = o ? 5 : 1, w = k === 2; code = w ? [`int x = ${st};`, 'while (x < 3) {', '  print(x + " ");', '  x++;', '}'] : [`int x = ${st};`, 'do {', '  print(x + " ");', '  x++;', '} while (x < 3);'];
      x = st; add([0], w ? 'while asks <b>before</b> the body.' : 'do runs the body <b>before</b> any question.', w ? 'الـ while بيسأل <b>قبل</b> الجسم.' : 'الـ do بيشغّل الجسم <b>قبل</b> أي سؤال.');
      const q = () => { const ok = x < 3; add([w ? 1 : 4], `${x} &lt; 3 is ${ok ? TR[0] : FL[0]}${!ok && !out.length ? ' <b>The body never ran.</b>' : !ok && !w && o ? ' <b>But it ran once.</b>' : ''}`, (ok ? TR[1] : FL[1]) + (!ok && !out.length ? ' <b>والجسم ما اشتغلش خالص.</b>' : !ok && !w && o ? ' <b>بس اشتغل مرة.</b>' : ''), ok); return ok; };
      const body = () => { out.push(x); add([2], 'The body prints x.', 'الجسم بيطبع قيمة x.'); x++; add([3], 'x grows by one.', 'الـ x بيزيد واحد.'); };
      if (w) while (q()) body(); else do body(); while (q()); }
    return { code, r }; };
  function Loops({ ar }) {
    const [k, setK] = useState(0), [o, setO] = useState(0), { code, r } = loopRun(k, o), [i, ctl] = useRun(r.length, 1900), s = r[i];
    return html`<${Frame} showAr=${ar} en=${s.en} ar=${s.ar} bar=${html`<${RunBar} n=${r.length} i=${i} ctl=${ctl} />`}>
      <${Tabs} list=${KIND} i=${k} set=${j => { setK(j); setO(0); ctl.reset(); }} label="Loop" />
      <${Tabs} list=${OPT[k]} i=${o} set=${j => { setO(j); ctl.reset(); }} label="Try" />
      <${Code} lines=${code} on=${s.on} /><div className="oov1-chips"><span className="oov1-chg">x = ${s.x}</span>${s.test != null && html`<span>${s.test ? '✓ true' : '✗ false'}</span>`}</div>
      <div className="oov1-scr"><small>Screen</small>${s.out.join(' ') || ' '}</div></${Frame}>`;
  }

  /* ── section 11: switch, the floors you fall through ── */
  const SW = [["case 'A':", 'Excellent!', 1], ["case 'B':", '', 0], ["case 'C':", 'Well done', 1], ["case 'D':", 'You passed', 0], ["case 'F':", 'Better try again', 1], ['default:', 'Invalid grade', 0]], GR = ['A', 'B', 'C', 'D', 'F', 'a'];
  const swRun = g => { const r = [], out = []; let j = SW.findIndex(x => x[0].includes(`'${g}'`)); if (j < 0) j = 5; const d = j === 5; let first = true;
    for (; j < SW.length; j++) { if (SW[j][1]) out.push(SW[j][1]); const br = SW[j][2], last = j === 5;
      r.push({ j, out: out.slice(), en: (first ? (d ? "Small a matches no case (case sensitive), so <b>default</b> runs." : `Jump straight to <b>case '${g}'</b>.`) : 'No break above, so it <b>falls through</b> into this case.') + (br ? ' <b>break</b> leaves the switch.' : last ? '' : ' There is no break here.'), ar: (first ? (d ? 'الحرف الصغير مش زي أي case، فبيشتغل الـ <b>default</b>.' : `نط على طول للـ case بتاع <b>${g}</b>.`) : 'مفيش break فوق، فوقع على الـ case اللي بعده، وده اسمه <b>fall through</b>.') + (br ? ' والـ <b>break</b> بيخرج من الـ switch.' : last ? '' : ' ومفيش break هنا.') }); first = false; if (br) break; }
    out.push('Your grade is ' + g); r.push({ j: -1, out: out.slice(), en: 'The line after the switch always runs.', ar: 'السطر اللي بعد الـ switch بيشتغل في كل الحالات.' }); return r; };
  function Switch({ ar }) {
    const [g, setG] = useState(3), r = swRun(GR[g]), [i, ctl] = useRun(r.length, 2600), s = r[i], was = r.slice(0, i).map(x => x.j);
    return html`<${Frame} showAr=${ar} en=${s.en} ar=${s.ar} bar=${html`<${RunBar} n=${r.length} i=${i} ctl=${ctl} />`}>
      <${Tabs} list=${GR} i=${g} set=${k => { setG(k); ctl.reset(); }} label="grade" />
      <div className="oov1-fall">${SW.map((x, j) => html`<div key=${j} className=${cx('oov1-fl', s.j === j && 'oov1-hot', was.includes(j) && 'oov1-past')}><b>${x[0]}</b><span>${x[1] ? 'prints ' + x[1] : 'nothing'}</span><em>${x[2] ? 'break;' : j < 5 ? '↓' : ''}</em></div>`)}</div>
      <${Screen} out=${s.out} /></${Frame}>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'oo-twoshapes': TwoShapes, 'oo-humanmem': Human, 'oo-newline': NewLine, 'oo-jvm': Jvm, 'oo-vars': Vars, 'oo-incr': Incr, 'oo-loops': Loops, 'oo-switch': Switch });
})();

/* ── part L2 ── */
// Object Oriented Programming visuals, Lecture 2: the game "which characteristic is this?", the filter of abstraction, a public field against a private one with a setter, two methods with one name,
// a parent reference to a child object, what a child object contains, the IS-A tree with instanceof, and association / composition / aggregation as houses, rooms and people (what dies with what).
// Every verdict and message was checked with javac, every output with java.
(function () {
  const { useState, useEffect } = React;
  const { html, Cap, calm } = window.FIGKIT;
  const CSS = `
.oov2-w{ max-width:440px; margin:0 auto; color:var(--ink); display:grid; gap:8px; }
.oov2-w > *{ min-width:0; }
.oov2-tabs{ display:flex; gap:4px; }
.oov2-tabs button{ flex:1 1 auto; min-width:0; font:700 .78rem/1.15 var(--body); min-height:36px; padding:4px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.oov2-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; } .oov2-tabs button:disabled{ opacity:.4; cursor:default; }
.oov2-seg{ display:grid; grid-template-columns:104px minmax(0,1fr); gap:6px; align-items:center; font:600 .78rem/1.2 var(--body); } .oov2-seg .oov2-tabs button{ min-height:31px; }
.oov2-code{ margin:0; font:500 .8rem/1.48 var(--mono); font-variant-ligatures:none; background:var(--paper); border:1.5px solid var(--line); border-radius:8px; padding:5px 0; white-space:pre; overflow:hidden; }
.oov2-code > div{ padding:0 7px; border-left:4px solid transparent; min-height:1.48em; }
.oov2-code > div.oov2-on{ background:color-mix(in srgb, var(--fig-k) 22%, var(--paper)); border-color:var(--fig-k); font-weight:700; }
.oov2-code > div.oov2-bad{ background:color-mix(in srgb, var(--pen) 16%, var(--paper)); border-color:var(--pen); } .oov2-code > div.oov2-dim{ opacity:.45; } .oov2-code > div.oov2-ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 14%, var(--paper)); }
.oov2-scr{ border:1.5px solid var(--graphite); border-radius:8px; background:var(--paper); padding:5px 9px; font:600 .82rem/1.4 var(--mono); min-height:48px; overflow-wrap:anywhere; }
.oov2-scr small{ display:block; font:700 .75rem/1.25 var(--body); color:var(--graphite); }
.oov2-ver{ border-radius:8px; border:2px solid var(--line); background:var(--paper); padding:6px 9px; font:700 .84rem/1.3 var(--body); } .oov2-ver.oov2-ok{ border-color:var(--ok); } .oov2-ver.oov2-no{ border-color:var(--pen); }
.oov2-ver span{ display:block; font:600 .76rem/1.35 var(--mono); overflow-wrap:anywhere; }
.oov2-n{ font:600 .78rem/1 var(--body); color:var(--graphite); font-variant-numeric:tabular-nums; }
.oov2-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.oov2-obj{ border:1.8px solid var(--graphite); border-radius:9px; background:var(--paper); padding:5px 7px 7px; font:600 .78rem/1.35 var(--mono); min-width:0; } .oov2-obj > b{ display:block; font:800 .78rem/1.3 var(--body); color:var(--fig-k); }
.oov2-obj.oov2-ghost{ border-style:dashed; opacity:.5; } .oov2-obj.oov2-hot{ border-color:var(--fig-k); box-shadow:0 0 0 1.5px var(--fig-k); }
.oov2-obj i{ font-style:normal; display:block; border-radius:5px; padding:1px 4px; } .oov2-obj i.oov2-chg{ background:color-mix(in srgb, var(--fig-k) 24%, var(--paper)); }
.oov2-lines{ display:grid; gap:2px; } .oov2-lines button{ display:block; width:100%; text-align:left; font:500 .8rem/1.3 var(--mono); font-variant-ligatures:none; white-space:pre; overflow:hidden; padding:1px 7px; min-height:20px; border:1.2px solid transparent; border-left:4px solid var(--line); border-radius:5px; background:var(--paper); color:var(--ink); cursor:pointer; }
.oov2-lines button.oov2-ok{ border-color:var(--ok); font-weight:700; } .oov2-lines button.oov2-no{ border-color:var(--graphite); opacity:.75; }
.oov2-try{ display:grid; gap:4px; } .oov2-try button{ display:grid; grid-template-columns:minmax(0,1fr) 24px; gap:4px; align-items:center; text-align:left; font:600 .8rem/1.3 var(--mono); font-variant-ligatures:none; padding:5px 8px; min-height:33px; border:1.5px solid var(--line); border-radius:8px; background:var(--paper); color:var(--ink); cursor:pointer; }
.oov2-try button b{ text-align:center; font:800 1rem/1 var(--body); } .oov2-try button.oov2-ok{ border-color:var(--ok); } .oov2-try button.oov2-ok b{ color:var(--ok); } .oov2-try button.oov2-no{ border-color:var(--pen); } .oov2-try button.oov2-no b{ color:var(--pen); } .oov2-try button.oov2-sel{ box-shadow:0 0 0 1.5px var(--fig-k); }
.oov2-row{ display:grid; grid-template-columns:minmax(50px,max-content) 24px minmax(0,1fr); align-items:center; } .oov2-row.oov2-ghost{ visibility:hidden; }
.oov2-ref{ border:1.8px solid var(--graphite); border-radius:7px; background:var(--paper); text-align:center; font:700 .82rem/1.2 var(--mono); padding:5px 4px; } .oov2-ref small{ display:block; font:600 .74rem/1.15 var(--body); color:var(--graphite); }
.oov2-arr{ position:relative; height:2px; background:var(--fig-k); margin-right:7px; } .oov2-arr::after{ content:""; position:absolute; right:-7px; top:-5px; border-left:8px solid var(--fig-k); border-top:6px solid transparent; border-bottom:6px solid transparent; } .oov2-arr.oov2-off{ visibility:hidden; }
.oov2-f2{ display:grid; grid-template-columns:1fr 1fr; gap:3px 6px; } .oov2-f2 span{ display:block; border-radius:5px; padding:1px 4px; font:700 .8rem/1.25 var(--mono); background:var(--paper-2); min-width:0; overflow-wrap:anywhere; } .oov2-f2 span small{ display:block; font:600 .74rem/1.15 var(--body); color:var(--graphite); } .oov2-f2 span.oov2-chg{ background:color-mix(in srgb, var(--fig-k) 26%, var(--paper)); } .oov2-f2.oov2-three{ grid-template-columns:1fr 1fr 1fr; }
.oov2-lane{ border:1.6px dashed var(--graphite); border-radius:10px; padding:5px 7px 7px; display:grid; gap:5px; } .oov2-lane > b{ font:800 .78rem/1.2 var(--body); color:var(--graphite); } .oov2-lane.oov2-hot{ border-color:var(--fig-k); border-style:solid; }
.oov2-chips{ display:flex; flex-wrap:wrap; gap:5px; } .oov2-chips span{ border:1.5px solid var(--line); border-radius:7px; background:var(--paper); padding:3px 7px; font:700 .82rem/1.25 var(--mono); } .oov2-chips span.oov2-chg{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 22%, var(--paper)); } .oov2-chips span.oov2-gone{ opacity:.45; text-decoration:line-through; }
.oov2-down{ text-align:center; font:800 .84rem/1.1 var(--mono); color:var(--fig-k); min-height:1.1em; }
.oov2-parts{ display:flex; justify-content:center; gap:5px; font:700 .92rem/1.2 var(--mono); } .oov2-parts > span{ text-align:center; border-bottom:4px solid var(--line); padding:3px 2px; white-space:pre; } .oov2-parts > span.oov2-p1{ border-color:var(--ok); } .oov2-parts > span.oov2-p2{ border-color:var(--fig-k); } .oov2-parts > span.oov2-p3{ border-color:var(--pen); }
.oov2-box{ border:1.8px solid var(--line); border-radius:9px; background:var(--paper); padding:6px 8px; text-align:center; font:700 .82rem/1.3 var(--mono); } .oov2-box small{ display:block; font:600 .76rem/1.25 var(--body); color:var(--graphite); } .oov2-box.oov2-hot{ border-color:var(--fig-k); box-shadow:0 0 0 1.5px var(--fig-k); } .oov2-box.oov2-ghost{ opacity:.35; border-style:dashed; } .oov2-box.oov2-bad{ border-color:var(--pen); }
.oov2-act{ display:grid; grid-template-columns:1fr 1fr; gap:5px; } .oov2-act button{ font:700 .82rem/1.2 var(--mono); min-height:36px; border:1.5px solid var(--line); border-radius:8px; background:var(--paper); color:var(--ink); cursor:pointer; padding:3px; } .oov2-act button:disabled{ opacity:.4; } .oov2-act button.oov2-sel{ border-color:var(--fig-k); box-shadow:0 0 0 1.5px var(--fig-k); }
.oov2-bits{ display:grid; grid-template-columns:62px repeat(8, minmax(0,1fr)); gap:3px; align-items:center; font:700 .84rem/1.2 var(--mono); text-align:center; } .oov2-bits i{ font:700 .76rem/1.2 var(--mono); font-style:normal; text-align:left; } .oov2-bits span{ border:1.4px solid var(--line); border-radius:5px; background:var(--paper); padding:4px 0; } .oov2-bits span.oov2-chg{ background:color-mix(in srgb, var(--fig-k) 28%, var(--paper)); border-color:var(--fig-k); }
.oov2-fl{ display:grid; grid-template-columns:72px minmax(0,1fr) 62px; gap:6px; align-items:center; border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:5px 7px; font:600 .8rem/1.25 var(--body); } .oov2-fl b{ font:700 .8rem/1.2 var(--mono); } .oov2-fl em{ font:700 .76rem/1.2 var(--mono); font-style:normal; text-align:right; color:var(--pen); } .oov2-fl.oov2-hot{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 20%, var(--paper)); } .oov2-fl.oov2-past{ opacity:.5; } .oov2-fall{ display:grid; gap:3px; }
.oov2-clue{ border:2px solid var(--fig-k); border-radius:10px; background:var(--paper); padding:9px 10px; min-height:58px; display:grid; align-items:center; text-align:center; font:700 .92rem/1.35 var(--body); } .oov2-clue code{ font:700 .84rem/1.35 var(--mono); }
.oov2-act button.oov2-ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 16%, var(--paper)); } .oov2-act button.oov2-no{ border-color:var(--pen); background:color-mix(in srgb, var(--pen) 12%, var(--paper)); } .oov2-act.oov2-txt button{ font-family:var(--body); font-size:.84rem; min-height:34px; }
.oov2-house{ border:2.4px solid var(--graphite); border-radius:4px 4px 8px 8px; padding:7px 8px 9px; background:var(--paper); display:grid; gap:7px; } .oov2-house > b{ text-align:center; font:800 .84rem/1.2 var(--body); } .oov2-house.oov2-dead{ border-style:dashed; opacity:.5; }
.fig-stage .oov2-roof{ display:block; width:100%; height:26px; margin:0 0 -8px; } .oov2-roof path{ fill:color-mix(in srgb, var(--fig-k) 24%, var(--paper)); stroke:var(--graphite); stroke-width:1.6; } .oov2-roof.oov2-dead{ opacity:.35; }
.oov2-gone2{ opacity:.4; text-decoration:line-through; border-style:dashed !important; }
.oov2-tree{ display:grid; gap:4px; } .oov2-tree > div{ display:grid; grid-template-columns:1fr 1fr; gap:8px; } .oov2-tree > div.oov2-one{ grid-template-columns:minmax(0,140px); justify-content:center; } .oov2-tree button{ font:700 .84rem/1.2 var(--mono); min-height:33px; border:1.6px solid var(--line); border-radius:8px; background:var(--paper); color:var(--ink); cursor:pointer; } .oov2-tree button.oov2-ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 16%, var(--paper)); } .oov2-tree button.oov2-sel{ box-shadow:0 0 0 2px var(--fig-k); }
.oov2-up{ text-align:center; font:700 .76rem/1 var(--body); color:var(--graphite); }
.oov2-part{ border:1.6px dashed var(--graphite); border-radius:8px; padding:4px 7px 6px; } .oov2-part > b{ display:block; font:800 .76rem/1.3 var(--body); color:var(--graphite); } .oov2-part.oov2-hot{ border-color:var(--fig-k); border-style:solid; } .oov2-part + .oov2-part{ margin-top:5px; }
`;
  if (!document.getElementById('oov2-css')) { const s = document.createElement('style'); s.id = 'oov2-css'; s.textContent = CSS; document.head.appendChild(s); }
  const cx = (...a) => a.filter(Boolean).join(' ');
  const c = s => `<bdi dir="ltr"><code>${s}</code></bdi>`, L = s => `<span class="ltr">${s}</span>`;   // code and long English lines inside Arabic
  const Tabs = ({ list, i, set, label, off = [] }) => html`<div className="oov2-tabs" role="group" aria-label=${label}>${list.map((x, j) => html`<button key=${j} aria-pressed=${String(i === j)} disabled=${off.includes(j)} onClick=${() => set(j)}>${x}</button>`)}</div>`;
  const Seg = p => html`<div className="oov2-seg"><span>${p.label}</span><${Tabs} ...${p} /></div>`;
  const Code = ({ lines, on = [], bad = [], dim = [], ok = [] }) => html`<div className="oov2-code">${lines.map((l, j) => html`<div key=${j} className=${cx(on.includes(j) && 'oov2-on', bad.includes(j) && 'oov2-bad', dim.includes(j) && 'oov2-dim', ok.includes(j) && 'oov2-ok')}>${l}</div>`)}</div>`;
  const Screen = ({ out }) => html`<div className="oov2-scr"><small>Screen</small>${out.length ? out.map((x, j) => html`<div key=${j}>${x}</div>`) : ' '}</div>`;
  const Ver = ({ ok, t, msg }) => html`<div className=${cx('oov2-ver', ok ? 'oov2-ok' : 'oov2-no')}>${ok ? '✓ ' : '✗ '}${t}${msg && html`<span>${msg}</span>`}</div>`;
  const Frame = ({ en, ar, showAr, bar, children }) => html`<figure className="fig"><div className="fig-stage"><div className="oov2-w" dir="ltr">${children}</div></div><${Cap} en=${en} ar=${ar} showAr=${showAr} />${bar}</figure>`;
  function useRun(n, ms = 2200) {
    const [i, setI] = useState(calm() ? 1e6 : 0), [play, setPlay] = useState(!calm()), j = Math.min(i, n - 1);
    useEffect(() => { if (!play) return; if (j >= n - 1) { setPlay(false); return; } const t = setTimeout(() => setI(j + 1), ms); return () => clearTimeout(t); }, [j, play, n]);
    return [j, { go: k => { setPlay(false); setI(k); }, replay: () => { setI(0); setPlay(!calm()); }, reset: () => { setI(calm() ? 1e6 : 0); setPlay(!calm()); } }];
  }
  const RunBar = ({ n, i, ctl }) => html`<div className="fig-bar"><span className="oov2-n">Step ${i + 1} / ${n}</span><span className="grow"></span>
    <button className="fig-btn" onClick=${() => ctl.go(Math.max(0, i - 1))} disabled=${i === 0} aria-label="Previous step">‹ Back</button>
    <button className="fig-btn" onClick=${() => ctl.go(Math.min(n - 1, i + 1))} disabled=${i === n - 1} aria-label="Next step">Next ›</button>
    <button className="fig-btn" onClick=${ctl.replay}>↻ Replay</button></div>`;

  const Row = ({ name, type, children }) => html`<div className="oov2-row"><div className="oov2-ref">${name}<small>${type}</small></div><div className="oov2-arr"></div><div>${children}</div></div>`;
  const dbl = x => Number.isInteger(x) ? x + '.0' : String(x);
  const Reset = ({ go, left, label = '↻ Reset' }) => html`<div className="fig-bar"><span className="oov2-n">${left || ''}</span><span className="grow"></span><button className="fig-btn" onClick=${go}>${label}</button></div>`;

  /* ── section 13: which characteristic is this? ── */
  const CH = ['Abstraction', 'Encapsulation', 'Polymorphism', 'Inheritance', 'Association', 'Composition', 'Aggregation', 'Object'];
  const CL = [
    ['Method overloading', 2, 'One name, more than one version: polymorphism.', 'اسم واحد وأكتر من نسخة، يبقى polymorphism.'],
    ['Data protection', 1, 'Hidden and protected data: encapsulation.', 'بيانات متخبية ومحمية، يبقى encapsulation.'],
    ['Class Cars and class Engine', 5, 'The engine is made and owned by the car: composition.', 'المحرك العربية هي اللي بتعمله وبتملكه، يبقى composition.'],
    ['<code>String name;</code>', 0, 'Declaring a chosen property: abstraction.', 'إعلان عن صفة اخترناها، يبقى abstraction.'],
    ['Weak association', 6, 'Both can exist independently: aggregation.', 'كل واحد يعيش لوحده، يبقى aggregation.'],
    ['<code>student.grade = doctor.setGrade( );</code>', 4, 'Objects of two classes communicate: association.', 'اتنين objects من classes مختلفة بيكلموا بعض، يبقى association.'],
    ['Code reusability, the keyword extends', 3, 'The child takes what the parent has: inheritance.', 'الابن بياخد اللي عند الأب، يبقى inheritance.'],
    ['Strong dependency among different objects', 5, 'Strong and dependency: composition.', 'كلمتين strong و dependency، يبقى composition.'],
    ['Respond to the same request, each in its own way', 2, '<b>Respond</b> is polymorphism. (Communicate is association.)', 'كلمة <b>respond</b> يبقى polymorphism. (وكلمة communicate يبقى association.)'],
    ['Class Doctors and class Student', 6, 'Each exists without the other: aggregation.', 'كل واحد موجود من غير التاني، يبقى aggregation.'],
    ['An instance of a class', 7, 'That is the definition of an object.', 'ده تعريف الـ object.'],
    ['Objects of different classes communicate', 4, '<b>Communicate</b> is association.', 'كلمة <b>communicate</b> يبقى association.'],
    ['Filtering out the extraneous properties', 0, 'Keep what the program needs: abstraction.', 'سيب اللي البرنامج محتاجه بس، يبقى abstraction.'],
    ['<code>private int x;</code>', 1, 'private hides the data: encapsulation.', 'كلمة private بتخبي البيانات، يبقى encapsulation.']];
  function Which({ ar }) {
    const [i, setI] = useState(0), [p, setP] = useState(null), [sc, setSc] = useState(0), q = CL[i], end = i === CL.length - 1;
    const cap = p == null ? ['Read the clue, find its key word, choose.', 'اقرا الجملة، دوّر على الكلمة المفتاح، واختار.'] : [(p === q[1] ? '<b>Right.</b> ' : `<b>Not ${CH[p]}.</b> `) + q[2], (p === q[1] ? '<b>صح.</b> ' : '<b>لأ.</b> ') + q[3]];
    return html`<${Frame} showAr=${ar} en=${cap[0]} ar=${cap[1]} bar=${html`<div className="fig-bar"><span className="oov2-n">${i + 1} / ${CL.length} · score ${sc}</span><span className="grow"></span><button className="fig-btn" disabled=${p == null || end} onClick=${() => { setI(i + 1); setP(null); }}>Next clue ›</button><button className="fig-btn" onClick=${() => { setI(0); setP(null); setSc(0); }}>↻ Again</button></div>`}>
      <div className="oov2-clue"><span dangerouslySetInnerHTML=${{ __html: q[0] }}></span></div>
      <div className="oov2-act oov2-txt">${CH.map((x, j) => html`<button key=${j} className=${p == null ? '' : j === q[1] ? 'oov2-ok' : j === p ? 'oov2-no' : ''} onClick=${() => { if (p != null) return; setP(j); if (j === q[1]) setSc(sc + 1); }}>${x}${p != null && j === q[1] ? ' ✓' : p === j ? ' ✗' : ''}</button>`)}</div></${Frame}>`;
  }

  /* ── section 2: the filter ── */
  const PR = [['String', 'name', 1], ['int', 'height', 0], ['int', 'id', 1], ['String', 'eyeColor', 0], ['int', 'level', 1], ['String', 'favFood', 0], ['double', 'GPA', 1]];
  function Filter({ ar }) {
    const [on, setOn] = useState([]), [last, setLast] = useState(null), z = last == null ? null : PR[last], done = PR.every((x, j) => on.includes(j) === !!x[2]);
    const keep = PR.filter((_, j) => on.includes(j)), extra = keep.filter(x => !x[2]).length;
    const cap = done ? ['<b>That is abstraction:</b> the extraneous properties are filtered out, the needed ones stay.', '<b>هي دي الـ abstraction:</b> شيلنا الصفات الزيادة وسبنا اللي محتاجينه.'] : z == null ? ['A real student has many properties. Tap the ones that a <b>college program</b> needs.', 'الطالب الحقيقي عنده صفات كتير. اضغط على اللي <b>برنامج الكلية</b> محتاجه.'] : on.includes(last) ? (z[2] ? [`${z[1]}: the college needs it. Keep it.`, 'دي الكلية محتاجاها، سيبها.'] : [`${z[1]} is <b>extraneous</b> here: no part of a college program uses it. Tap it again.`, 'دي <b>extraneous</b> يعني زيادة: برنامج الكلية مش هيستخدمها. اضغط عليها تاني.']) : [`${z[1]} is out.`, 'اتشالت من الـ class.'];
    return html`<${Frame} showAr=${ar} en=${cap[0]} ar=${cap[1]} bar=${html`<${Reset} left=${extra ? extra + ' extra' : done ? 'done ✓' : ''} go=${() => { setOn([]); setLast(null); }} />`}>
      <div className="oov2-act">${PR.map((x, j) => html`<button key=${j} aria-pressed=${String(on.includes(j))} className=${on.includes(j) ? (x[2] ? 'oov2-ok' : 'oov2-no') : ''} onClick=${() => { setLast(j); setOn(on.includes(j) ? on.filter(k => k !== j) : on.concat(j)); }}>${x[1]}</button>`)}</div>
      <${Code} lines=${['class Student', '{'].concat(keep.map(x => `  ${x[0]} ${x[1]};`), ['}'])} /></${Frame}>`;
  }

  /* ── section 4: total control over what is stored ── */
  function Control({ ar }) {
    const [t, setT] = useState(0), [s, setS] = useState({ v: 0, k: -1 }), code = t ? ['private int age;', 'public void setAge(int a)', '{ if (a > 0) { age = a; } }'] : ['public int age;'];
    const B = t ? ['p.age = -5;', 'p.setAge(-5);', 'p.setAge(20);'] : ['p.age = -5;', 'p.age = 20;'];
    const act = k => setS(p => ({ k, v: t ? (k === 2 ? 20 : p.v) : k ? 20 : -5 }));
    const cap = s.k < 0 ? (t ? ['Now the field is private and a public method guards it. Try the three lines.', 'دلوقتي المتغير private وفيه method public حارساه. جرّب التلات سطور.'] : ['The field is public. Any class can write anything in it. Try.', 'المتغير public، وأي class يقدر يكتب فيه أي حاجة. جرّب.'])
      : t ? [['Compile error: <code>age has private access in Person</code>. No direct access is granted.', `الـ compiler رفض، لأن مفيش وصول مباشر:${L('age has private access in Person')}`], ['The method ran, its if said no, and age did not change. The class has <b>total control</b>.', 'الـ method اشتغلت، والـ if رفضت القيمة، والـ age متغيرتش. الـ class عنده <b>تحكم كامل</b>.'], ['A sensible value passes: age is 20.', 'القيمة معقولة فعدّت، والـ age بقت 20.']][s.k] : [['An age of -5 was stored and nobody objected.', 'اتخزن عمر <bdi dir="ltr">-5</bdi> ومحدش اعترض.'], ['It works, but nothing protects the field.', 'اشتغل، بس مفيش حاجة بتحمي المتغير.']][s.k];
    return html`<${Frame} showAr=${ar} en=${cap[0]} ar=${cap[1]} bar=${html`<${Reset} go=${() => setS({ v: 0, k: -1 })} />`}>
      <${Tabs} list=${['public field', 'private + setter']} i=${t} set=${k => { setT(k); setS({ v: 0, k: -1 }); }} label="How is age written?" />
      <${Code} lines=${code} /><${Row} name="p" type="Person"><div className=${cx('oov2-obj', 'oov2-hot')}><b>Person object</b><i className=${s.v ? 'oov2-chg' : ''}>age = ${s.v}</i></div></${Row}>
      <div className="oov2-act" style=${{ gridTemplateColumns: '1fr' }}>${B.map((x, j) => html`<button key=${t + '-' + j} className=${s.k === j ? (t && j === 0 ? 'oov2-no' : 'oov2-ok') : ''} onClick=${() => act(j)}>${x}${s.k === j && t && j === 0 ? '  ✗' : ''}</button>`)}</div></${Frame}>`;
  }

  /* ── section 5: one request, two answers ── */
  function Overload({ ar }) {
    const [k, setK] = useState(0), [d, setD] = useState(120), CALL = [`truck.calc_acceleration(${d})`, `car.calc_acceleration(${d}, 30)`, 'car.calc_acceleration( )'];
    const res = [d * 100, d * 30 * 100, null][k], cap = [[`One value, so the <b>first</b> version runs: ${d} x 100 = ${dbl(d * 100)}.`, `قيمة واحدة، فاشتغلت النسخة <b>الأولى</b>:${L(`${d} * 100 = ${dbl(d * 100)}`)}`], [`Two values, so the <b>second</b> version runs: ${d} x 30 x 100 = ${dbl(d * 3000)}.`, `قيمتين، فاشتغلت النسخة <b>التانية</b>:${L(`${d} * 30 * 100 = ${dbl(d * 3000)}`)}`], ['No version takes zero values, so it does not compile.', 'مفيش نسخة من غير قيم، فمش بيعمل compile.']][k];
    return html`<${Frame} showAr=${ar} en=${cap[0]} ar=${cap[1]}>
      <${Seg} label="send d =" list=${['5', '120']} i=${d === 5 ? 0 : 1} set=${j => setD(j ? 120 : 5)} />
      <div className="oov2-act" style=${{ gridTemplateColumns: '1fr' }}>${CALL.map((x, j) => html`<button key=${j} className=${k === j ? 'oov2-sel' : ''} aria-pressed=${String(k === j)} onClick=${() => setK(j)}>${x}</button>`)}</div>
      <div className=${cx('oov2-lane', k === 0 && 'oov2-hot')}><b>version 1: (double d)</b><div className="oov2-chips"><span className=${k === 0 ? 'oov2-chg' : ''}>return d * 100;</span></div></div>
      <div className=${cx('oov2-lane', k === 1 && 'oov2-hot')}><b>version 2: (double d, double seconds)</b><div className="oov2-chips"><span className=${k === 1 ? 'oov2-chg' : ''}>return d * seconds * 100;</span></div></div>
      <${Ver} ok=${k < 2} t=${k < 2 ? 'returns ' + dbl(res) : 'Compile error'} msg=${k < 2 ? null : 'no suitable method found'} /></${Frame}>`;
  }

  /* ── section 6: the type of the reference, the type of the object ── */
  function Virtual({ ar }) {
    const [r, setR] = useState(0), [o, setO] = useState(1), [m, setM] = useState(0), RT = ['Employee', 'Salary'], bad = r === 1 && o === 0, bad2 = !bad && m === 1 && r === 0;
    const line = `${RT[r]} e = new ${RT[o]}(`, out = o ? 'Salary John 2400.0' : 'Employee John';
    const cap = bad ? ['A child reference cannot hold a parent object: an Employee is not always a Salary.', 'متغير نوعه الابن مينفعش يشيل object من الأب، لأن مش كل Employee يبقى Salary.'] : bad2 ? ['<b>The type of the reference decides what you may call.</b> Employee has no getSalary( ), even when the object is a Salary.', '<b>نوع المتغير هو اللي بيحدد تنادي إيه.</b> الأب معندوش getSalary( )‎، حتى لو الـ object من الابن.'] : m ? ['Reference and object are both Salary, so its own method can be called.', 'المتغير والـ object الاتنين Salary، فتقدر تنادي الـ method بتاعته.'] : o ? [r ? 'A Salary reference and a Salary object: the child\'s version runs.' : 'Compile time: Employee has mailCheck( ), fine. Run time: the object is a Salary, so <b>the child\'s version runs</b>.', r ? 'المتغير والـ object من الابن، فاشتغلت نسخة الابن.' : 'وقت الـ compile: الـ method موجودة عند الأب. ووقت التشغيل: الـ object من الابن، <b>فاشتغلت نسخة الابن</b>.'] : ['The object is a plain Employee, so the parent\'s version runs.', 'الـ object من الأب نفسه، فاشتغلت نسخة الأب.'];
    return html`<${Frame} showAr=${ar} en=${cap[0]} ar=${cap[1]}>
      <${Seg} label="reference type" list=${RT} i=${r} set=${setR} /><${Seg} label="object: new" list=${RT} i=${o} set=${setO} /><${Seg} label="call on e" list=${['mailCheck( )', 'getSalary( )']} i=${m} set=${setM} />
      <${Code} lines=${[line, o ? '    "John", 2400.00);' : '    "John");', m ? 'System.out.println(' : 'e.mailCheck( );'].concat(m ? ['    e.getSalary( ));'] : [])} bad=${bad ? [0, 1] : bad2 ? [2, 3] : []} />
      <${Row} name="e" type=${RT[r]}><div className=${cx('oov2-obj', bad ? 'oov2-ghost' : 'oov2-hot')}><b>${RT[o]} object</b>${o ? 'name, salary' : 'name'}</div></${Row}>
      <${Ver} ok=${!bad && !bad2} t=${bad || bad2 ? 'Compile error' : 'Prints: ' + (m ? '2400.0' : out)} msg=${bad ? 'Employee cannot be converted to Salary' : bad2 ? 'cannot find symbol: getSalary()' : null} /></${Frame}>`;
  }

  /* ── section 7: what is inside a child object? ── */
  const MS = [
    { l: 0, v: {}, out: [], en: '<b>new Motorcycle( )</b> makes <b>one</b> object. It has everything of Vehicle, plus its own license. The constructor puts 2 in num_of_tyres.', ar: 'اتعمل object <b>واحد</b>. فيه كل اللي عند الأب، وفوقه الـ license بتاعته. والـ constructor حط 2 في num_of_tyres.', chg: 'num_of_tyres' },
    { l: 1, brand: 1, out: [], en: 'brand is not written in Motorcycle. It is <b>inherited</b>, so the line works.', ar: 'الـ brand مش مكتوبة في الابن. هي <b>موروثة</b>، عشان كده السطر شغال.', chg: 'brand' },
    { l: 2, brand: 1, lic: 1, out: [], en: 'license is what the child <b>added</b>. A plain Vehicle object does not have it.', ar: 'الـ license هي اللي الابن <b>زودها</b>. الـ object العادي من الأب معندوش واحدة.', chg: 'license' },
    { l: 3, brand: 1, lic: 1, out: ['Honda 2 A123'], en: 'Inherited and own values print side by side.', ar: 'الموروث واللي بتاعه بيتطبعوا جنب بعض.' },
    { l: 4, brand: 1, lic: 1, out: ['Honda 2 A123', '500.0'], en: 'The method is inherited too: 5 x 100 = 500.0. Nobody wrote it again: <b>code reusability</b>.', ar: 'والـ method كمان موروثة، والناتج <bdi dir="ltr">500.0</bdi>. محدش كتبها تاني، وده معنى <b>code reusability</b>.', chg: 'calc' }];
  const ML = ['m = new Motorcycle( );', 'm.brand = "Honda";', 'm.license = "A123";', 'println(brand, tyres, license)', 'println(m.calc_acceleration(5))'];
  function Child({ ar }) {
    const [i, ctl] = useRun(MS.length, 3000), s = MS[i], c1 = k => s.chg === k ? 'oov2-chg' : '';
    return html`<${Frame} showAr=${ar} en=${s.en} ar=${s.ar} bar=${html`<${RunBar} n=${MS.length} i=${i} ctl=${ctl} />`}>
      <${Code} lines=${ML} on=${[s.l]} />
      <${Row} name="m" type="Motorcycle"><div className="oov2-obj"><div className=${cx('oov2-part', ['brand', 'num_of_tyres', 'calc'].includes(s.chg) && 'oov2-hot')}><b>from Vehicle</b><i className=${c1('num_of_tyres')}>num_of_tyres = 2</i><i className=${c1('brand')}>brand = ${s.brand ? '"Honda"' : 'null'}</i><i className=${c1('calc')}>calc_acceleration( )</i></div>
        <div className=${cx('oov2-part', s.chg === 'license' && 'oov2-hot')}><b>added by Motorcycle</b><i className=${c1('license')}>license = ${s.lic ? '"A123"' : 'null'}</i></div></div></${Row}>
      <${Screen} out=${s.out} /></${Frame}>`;
  }

  /* ── section 7: the IS-A tree ── */
  const UP = { Object: null, Animal: 'Object', Mammal: 'Animal', Reptile: 'Animal', Dog: 'Mammal' }, line = k => { const r = []; while (k) { r.push(k); k = UP[k]; } return r; };
  function IsA({ ar }) {
    const [k, setK] = useState('Dog'), [w, setW] = useState('Animal'), a = line(k), yes = a.includes(w), chain = a.slice(0, a.indexOf(w) + 1);
    const B = x => html`<button className=${cx(a.includes(x) && 'oov2-ok', w === x && 'oov2-sel')} aria-pressed=${String(w === x)} aria-label=${x + (a.includes(x) ? ': yes' : ': no')} onClick=${() => setW(x)}>${x}${a.includes(x) ? ' ✓' : ''}</button>`;
    const cap = yes ? (k === w ? [`Every object passes the IS-A test for its own type.`, 'كل object بينجح في اختبار IS-A مع نوعه هو.'] : [`Climb from ${k}: <b>${chain.join(' IS-A ')}</b>.`, `اطلع من تحت لفوق:${L('<b>' + chain.join(' IS-A ') + '</b>')}`]) : [`Climbing from ${k} you never meet ${w}. IS-A goes <b>up only</b>.`, `وإنت طالع مش هتقابل الـ class ده. علاقة IS-A <b>بتطلع لفوق بس</b>.`];
    return html`<${Frame} showAr=${ar} en=${cap[0]} ar=${cap[1]}>
      <${Tabs} list=${['Animal', 'Mammal', 'Reptile', 'Dog']} i=${['Animal', 'Mammal', 'Reptile', 'Dog'].indexOf(k)} set=${j => setK(['Animal', 'Mammal', 'Reptile', 'Dog'][j])} label="The object is a new" />
      <${Code} lines=${[`Object x = new ${k}( );`, `x instanceof ${w}`]} on=${[1]} />
      <div className="oov2-tree"><div className="oov2-one">${B('Object')}</div><div className="oov2-up">▲</div><div className="oov2-one">${B('Animal')}</div><div className="oov2-up">▲ extends</div><div>${B('Mammal')}${B('Reptile')}</div><div><span className="oov2-up">▲ extends</span></div><div>${B('Dog')}</div></div>
      <${Ver} ok=${yes} t=${yes ? 'true' : 'false'} /></${Frame}>`;
  }

  /* ── sections 9 to 11: houses, rooms and people ── */
  const PAIR = [
    { n: 'House', parts: ['Room 1', 'Room 2'], mem: ['Ali', 'Mona'], own: ['the rooms', 'الأوض'], out: ['the people', 'الناس'] },
    { n: 'Car', parts: ['Engine'], mem: [], own: ['the engine', 'المحرك'] },
    { n: 'Human', parts: ['Heart'], mem: [], own: ['the heart', 'القلب'] },
    { n: 'Team', parts: [], mem: ['Player 1', 'Player 2'], out: ['the players', 'اللاعيبة'] },
    { n: 'Bank', parts: [], mem: ['Employee 1', 'Employee 2'], out: ['the employees', 'الموظفين'] }];
  function Houses({ ar }) {
    const [t, setT] = useState(0), [dead, setDead] = useState(false), [left, setLeft] = useState(false), q = PAIR[t], P = q.parts.length, M = q.mem.length;
    const cap = dead ? [`The ${q.n} is gone.${P ? ` So ${q.own[0]} went too: they <b>cannot exist without the owner</b>. Composition, strong.` : ''}${M ? ` But ${q.out[0]} still exist <b>independently</b>. Aggregation, weak.` : ''}`, `الكبير راح.${P ? ` و${q.own[1]} راح معاه، لأنه <b>مينفعش يعيش من غير صاحبه</b>: composition قوية.` : ''}${M ? ` بس ${q.out[1]} لسه موجودين <b>لوحدهم</b>: aggregation ضعيفة.` : ''}`]
      : left ? [`${q.mem[0]} left, and nothing else changed. Each side can exist without the other: aggregation.`, 'واحد مشي، ومفيش حاجة تانية اتغيرت. كل طرف يقدر يعيش من غير التاني: aggregation.']
      : [P && M ? 'The house <b>made</b> its rooms. The people only live in it. Who survives if you delete the house?' : P ? `The ${q.n} makes and owns ${q.own[0]} (<b>part-of</b>). Delete it and look.` : `The ${q.n} <b>has</b> ${q.out[0]}, but did not make them (<b>has-a</b>). Delete it and look.`, P && M ? 'البيت هو اللي <b>عمل</b> الأوض. أما الناس فساكنين فيه بس. مين هيفضل لو مسحت البيت؟' : P ? 'الكبير هو اللي عمل الجزء ده وبيملكه (<b>part-of</b>). امسحه وشوف.' : 'الكبير <b>عنده</b> دول بس مش هو اللي عملهم (<b>has-a</b>). امسحه وشوف.'];
    const go = k => { setT(k); setDead(false); setLeft(false); };
    return html`<${Frame} showAr=${ar} en=${cap[0]} ar=${cap[1]} bar=${html`<${Reset} go=${() => go(t)} />`}>
      <${Tabs} list=${PAIR.map(x => x.n)} i=${t} set=${go} label="Owner" />
      <div><svg className=${cx('oov2-roof', dead && 'oov2-dead')} viewBox="0 0 268 26" preserveAspectRatio="none" aria-hidden="true"><path d="M4 25L134 2L264 25Z" /></svg>
      <div className=${cx('oov2-house', dead && 'oov2-dead')}><b>${q.n}${dead ? ' = null' : ''}</b>${P > 0 && html`<div className="oov2-chips" style=${{ justifyContent: 'center' }}>${q.parts.map(x => html`<span key=${x} className=${dead ? 'oov2-gone2' : 'oov2-chg'}>${x}</span>`)}</div>`}</div></div>
      ${M > 0 && html`<div className=${cx('oov2-lane', (dead || left) && 'oov2-hot')}><b>${dead ? 'still alive, on their own' : 'made outside, only linked to the ' + q.n}</b><div className="oov2-chips">${q.mem.map((x, j) => html`<span key=${x} className=${left && !j ? 'oov2-gone2' : ''}>${x}</span>`)}</div></div>`}
      <div className="oov2-act" style=${{ gridTemplateColumns: M ? '1fr 1fr' : '1fr' }}><button disabled=${dead} onClick=${() => { setDead(true); setLeft(false); }}>delete ${q.n}</button>${M > 0 && html`<button disabled=${dead || left} onClick=${() => setLeft(true)}>${q.mem[0]} leaves</button>`}</div>
      ${P > 0 && html`<${Code} lines=${[`${q.n}( ) {  // constructor`, ...q.parts.slice(0, 1).map(x => `  ${x.split(' ')[0].toLowerCase()} = new ${x.split(' ')[0]}( );`), '}']} dim=${dead ? [0, 1, 2] : []} />`}</${Frame}>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'oo-which': Which, 'oo-filter': Filter, 'oo-control': Control, 'oo-overload': Overload, 'oo-virtual': Virtual, 'oo-child': Child, 'oo-isatree': IsA, 'oo-houses': Houses });
})();

/* ── part L3 ── */
// Object Oriented Programming visuals, Lecture 3: void before the constructor name, Human h1 in memory, which constructor answers a call, when Java makes the default constructor,
// overloading or not (the parameter list), the swap by value, garbage collection as arrows, and the recursion of fact(4). Every message was checked with javac, every output with java.
(function () {
  const { useState, useEffect } = React;
  const { html, Cap, calm } = window.FIGKIT;
  const CSS = `
.oov3-w{ max-width:440px; margin:0 auto; color:var(--ink); display:grid; gap:8px; } .oov3-w > *{ min-width:0; }
.oov3-tabs{ display:flex; gap:4px; } .oov3-tabs button{ flex:1 1 auto; min-width:0; font:700 .78rem/1.15 var(--body); min-height:34px; padding:4px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.oov3-tabs.oov3-mono button{ font-family:var(--mono); } .oov3-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; } .oov3-tabs button:disabled{ opacity:.4; cursor:default; }
.oov3-seg{ display:grid; grid-template-columns:96px minmax(0,1fr); gap:6px; align-items:center; font:600 .78rem/1.2 var(--body); } .oov3-seg .oov3-tabs button{ min-height:31px; }
.oov3-code{ margin:0; font:500 .78rem/1.45 var(--mono); font-variant-ligatures:none; background:var(--paper); border:1.5px solid var(--line); border-radius:8px; padding:5px 0; white-space:pre; overflow:hidden; }
.oov3-code > div{ padding:0 7px; border-left:4px solid transparent; min-height:1.45em; } .oov3-code > div.oov3-on{ background:color-mix(in srgb, var(--fig-k) 22%, var(--paper)); border-color:var(--fig-k); font-weight:700; }
.oov3-code > div.oov3-bad{ background:color-mix(in srgb, var(--pen) 16%, var(--paper)); border-color:var(--pen); } .oov3-code > div.oov3-dim{ opacity:.45; } .oov3-code > div.oov3-ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 14%, var(--paper)); }
.oov3-scr{ border:1.5px solid var(--graphite); border-radius:8px; background:var(--paper); padding:5px 9px; font:600 .8rem/1.4 var(--mono); min-height:46px; overflow-wrap:anywhere; } .oov3-scr small{ display:block; font:700 .75rem/1.25 var(--body); color:var(--graphite); }
.oov3-ver{ border-radius:8px; border:2px solid var(--line); background:var(--paper); padding:6px 9px; font:700 .84rem/1.3 var(--body); } .oov3-ver.oov3-ok{ border-color:var(--ok); } .oov3-ver.oov3-no{ border-color:var(--pen); } .oov3-ver span{ display:block; font:600 .76rem/1.35 var(--mono); overflow-wrap:anywhere; }
.oov3-n{ font:600 .78rem/1 var(--body); color:var(--graphite); font-variant-numeric:tabular-nums; }
.oov3-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; } .oov3-two > *{ min-width:0; }
.oov3-obj{ border:1.8px solid var(--graphite); border-radius:9px; background:var(--paper); padding:5px 7px 7px; font:600 .78rem/1.4 var(--mono); min-width:0; } .oov3-obj > b{ display:block; font:800 .78rem/1.3 var(--body); color:var(--fig-k); }
.oov3-obj.oov3-ghost{ border-style:dashed; opacity:.5; } .oov3-obj.oov3-hot{ border-color:var(--fig-k); box-shadow:0 0 0 1.5px var(--fig-k); } .oov3-obj i{ font-style:normal; display:block; border-radius:5px; padding:1px 4px; } .oov3-obj i.oov3-chg{ background:color-mix(in srgb, var(--fig-k) 24%, var(--paper)); }
.oov3-list{ display:grid; gap:4px; } .oov3-list button{ display:grid; grid-template-columns:minmax(0,1fr) 22px; gap:4px; align-items:center; text-align:left; font:600 .78rem/1.3 var(--mono); font-variant-ligatures:none; padding:3px 8px; min-height:27px; border:1.5px solid var(--line); border-radius:8px; background:var(--paper); color:var(--ink); cursor:pointer; }
.oov3-list button b{ text-align:center; font:800 1rem/1 var(--body); } .oov3-list button.oov3-ok{ border-color:var(--ok); } .oov3-list button.oov3-ok b{ color:var(--ok); } .oov3-list button.oov3-no{ border-color:var(--pen); } .oov3-list button.oov3-no b{ color:var(--pen); } .oov3-list button.oov3-sel{ box-shadow:0 0 0 1.5px var(--fig-k); }
.fig-stage .oov3-svg{ display:block; width:100%; max-width:360px; height:auto; margin:0 auto; } .oov3-svg text{ font:600 15px/1 var(--mono); fill:var(--ink); } .oov3-svg text.oov3-b{ font:700 15px/1 var(--body); }
.oov3-svg .oov3-bx{ fill:var(--paper); stroke:var(--graphite); stroke-width:1.8; } .oov3-svg .oov3-hotb{ fill:color-mix(in srgb, var(--fig-k) 18%, var(--paper)); stroke:var(--fig-k); } .oov3-svg .oov3-gone{ stroke-dasharray:5 4; stroke:var(--pen); } .oov3-svg .oov3-ln{ fill:none; stroke:var(--fig-k); stroke-width:2; } .oov3-svg .oov3-hd{ fill:var(--fig-k); } .oov3-svg .oov3-ln.oov3-x{ stroke:var(--pen); stroke-dasharray:5 4; } .oov3-svg .oov3-hd.oov3-x{ fill:var(--pen); }
.oov3-mem{ display:flex; align-items:center; gap:6px; justify-content:center; } .oov3-ref{ font:700 .84rem/1 var(--mono); border:1.8px solid var(--graphite); border-radius:7px; padding:9px 10px; background:var(--paper); } .oov3-ref.oov3-off{ border-style:dashed; opacity:.5; } .oov3-arr{ font:800 1.3rem/1 var(--body); color:var(--fig-k); width:22px; text-align:center; }
.oov3-ball{ border:2px solid var(--fig-k); border-radius:999px; background:var(--paper); padding:9px 26px; font:600 .8rem/1.45 var(--mono); min-width:150px; box-sizing:border-box; text-align:center; } .oov3-ball i{ display:block; font-style:normal; border-radius:5px; } .oov3-ball i.oov3-chg{ background:color-mix(in srgb, var(--fig-k) 24%, var(--paper)); }
.oov3-l2 button:disabled{ opacity:.4; cursor:default; } .oov3-stack{ display:grid; gap:4px; } .oov3-stack > div{ display:flex; justify-content:space-between; gap:6px; border:1.6px solid var(--graphite); border-radius:7px; background:var(--paper); padding:6px 9px; font:600 .78rem/1.2 var(--mono); } .oov3-stack b{ color:var(--fig-k); font-weight:800; } .oov3-stack .oov3-wait{ opacity:.25; border-style:dashed; } .oov3-stack .oov3-now{ border-color:var(--fig-k); box-shadow:0 0 0 1.5px var(--fig-k); }
`;
  if (!document.getElementById('oov3-css')) { const s = document.createElement('style'); s.id = 'oov3-css'; s.textContent = CSS; document.head.appendChild(s); }
  const cx = (...a) => a.filter(Boolean).join(' ');
  const c = s => `<bdi dir="ltr"><code>${s}</code></bdi>`, L = s => `<span class="ltr">${s}</span>`;   // code and long English lines inside Arabic
  const Tabs = ({ list, i, set, label, off = [], mono }) => html`<div className=${cx('oov3-tabs', mono && 'oov3-mono')} role="group" aria-label=${label}>${list.map((x, j) => html`<button key=${j} aria-pressed=${String(i === j)} disabled=${off.includes(j)} onClick=${() => set(j)}>${x}</button>`)}</div>`;
  const Seg = p => html`<div className="oov3-seg"><span>${p.label}</span><${Tabs} ...${p} /></div>`;
  const Code = ({ lines, on = [], bad = [], dim = [], ok = [] }) => html`<div className="oov3-code">${lines.map((l, j) => html`<div key=${j} className=${cx(on.includes(j) && 'oov3-on', bad.includes(j) && 'oov3-bad', dim.includes(j) && 'oov3-dim', ok.includes(j) && 'oov3-ok')}>${l}</div>`)}</div>`;
  const Screen = ({ out }) => html`<div className="oov3-scr"><small>Screen</small>${out.length ? out.map((x, j) => html`<div key=${j}>${x}</div>`) : ' '}</div>`;
  const Ver = ({ ok, t, msg }) => html`<div className=${cx('oov3-ver', ok ? 'oov3-ok' : 'oov3-no')}>${ok ? '✓ ' : '✗ '}${t}${msg && html`<span>${msg}</span>`}</div>`;
  const Obj = ({ name, f, chg = [], hot, ghost }) => html`<div className=${cx('oov3-obj', hot && 'oov3-hot', ghost && 'oov3-ghost')}><b>${name}</b>${f.map((x, j) => html`<i key=${j} className=${chg.includes(j) ? 'oov3-chg' : ''}>${x}</i>`)}</div>`;
  const Frame = ({ en, ar, showAr, bar, children }) => html`<figure className="fig"><div className="fig-stage"><div className="oov3-w" dir="ltr">${children}</div></div><${Cap} en=${en} ar=${ar} showAr=${showAr} />${bar}</figure>`;
  function useRun(n, ms = 2400) {
    const [i, setI] = useState(calm() ? 1e6 : 0), [play, setPlay] = useState(!calm()), j = Math.min(i, n - 1);
    useEffect(() => { if (!play) return; if (j >= n - 1) { setPlay(false); return; } const t = setTimeout(() => setI(j + 1), ms); return () => clearTimeout(t); }, [j, play, n]);
    return [j, { go: k => { setPlay(false); setI(k); }, replay: () => { setI(0); setPlay(!calm()); }, reset: () => { setI(calm() ? 1e6 : 0); setPlay(!calm()); } }];
  }
  const RunBar = ({ n, i, ctl }) => html`<div className="fig-bar"><span className="oov3-n">Step ${i + 1} / ${n}</span><span className="grow"></span>
    <button className="fig-btn" onClick=${() => ctl.go(Math.max(0, i - 1))} disabled=${i === 0} aria-label="Previous step">‹ Back</button>
    <button className="fig-btn" onClick=${() => ctl.go(Math.min(n - 1, i + 1))} disabled=${i === n - 1} aria-label="Next step">Next ›</button>
    <button className="fig-btn" onClick=${ctl.replay}>↻ Replay</button></div>`;

  /* ── section 1: one word, void, before the name ── */
  function VoidTrap({ ar }) {
    const [v, setV] = useState(1), [k, setK] = useState(0), bad = !v && k, set = !v || k;
    const code = ['class Student {', '  String name;  int level;', v ? '  void Student( )' : '  Student( )', '  { name="Emily"; level = 1; }', '}', 'Student s = new Student( );', k ? 's.Student( );' : '// no more calls', 'System.out.println(s.name);', 'System.out.println(s.level);'];
    const T = bad ? ['Here <code>Student( )</code> is a <b>constructor</b>. It runs with new only: you cannot call it on s like a method.', `هنا ${c('Student( )')} يبقى <b>constructor</b>، وده بيشتغل مع new بس. مينفعش تناديه على s زي الـ method.`]
      : !v ? ['No word before the name: a real constructor. <b>new runs it</b>, so Emily and 1 are stored.', 'مفيش أي كلمة قبل الاسم: ده constructor بجد. <b>الـ new شغّلته</b>، فـ Emily و 1 اتخزنوا.']
      : k ? ['new did not run it, but we <b>called it ourselves</b>, like any method. Now the values are stored.', 'الـ new مشغلتهاش، بس إحنا <b>ناديناها بنفسنا</b> زي أي method. دلوقتي القيم اتخزنت.']
      : ['<b>void is a return type</b>, so this is a regular method. new uses the automatic constructor: name stays null and level stays 0.', 'كلمة <b>void محسوبة return type</b>، فدي method عادية. الـ new استخدمت الـ constructor اللي بيتعمل لوحده، فالاسم فضل null والـ level صفر.'];
    return html`<${Frame} showAr=${ar} en=${T[0]} ar=${T[1]}>
      <${Seg} label="Line 3 says" list=${['Student( )', 'void Student( )']} i=${v} set=${setV} mono=${true} /><${Seg} label="Call s.Student( )" list=${['no', 'yes']} i=${k} set=${setK} />
      <${Code} lines=${code} on=${bad ? [] : !v ? [2, 3, 5] : k ? [2, 3, 6] : [5]} dim=${v && !k ? [2, 3] : []} bad=${bad ? [6] : []} />
      ${bad ? html`<${Ver} ok=${false} t="Compile error" msg="cannot find symbol: method Student()" />` : html`<div className="oov3-two"><${Obj} name="object s" f=${set ? ['name = "Emily"', 'level = 1'] : ['name = null', 'level = 0']} chg=${set ? [0, 1] : []} /><${Screen} out=${set ? ['Emily', '1'] : ['null', '0']} /></div>`}</${Frame}>`;
  }

  /* ── section 2: Human h1 in memory ── */
  const HU = ['class Human {', '  String name;  int age;', '  Human( ) { name = "X"; }', '}', '// in main:', 'Human h1 = new Human( );', 'println(h1.name+" "+h1.age);', 'h1.name = "Ahmed";', 'println(h1.name+" "+h1.age);'];
  const HUS = [
    { on: [5], f: ['name = null', 'age = 0'], ref: 0, o: [], en: '<b>new</b> makes an object. Every attribute starts with its default value ‡.', ar: 'الـ <b>new</b> عملت object، وكل attribute بدأ بالقيمة الـ default ‡.' },
    { on: [2, 5], f: ['name = "X"', 'age = 0'], chg: [0], ref: 0, o: [], en: 'The <b>constructor</b> runs and stores X. Nobody gives age a value, so it stays 0.', ar: 'الـ <b>constructor</b> اشتغل وخزّن X. ومحدش إدى الـ age قيمة، ففضلت صفر.' },
    { on: [5], f: ['name = "X"', 'age = 0'], ref: 1, o: [], en: 'The variable <b>h1</b> now refers to this object.', ar: 'المتغير <b>h1</b> بقى بيشاور على الـ object ده.' },
    { on: [6], f: ['name = "X"', 'age = 0'], ref: 1, o: ['X 0'], en: 'Print: X, a space, 0.', ar: 'الطباعة: X ومسافة وصفر.' },
    { on: [7], f: ['name = "Ahmed"', 'age = 0'], chg: [0], ref: 1, o: ['X 0'], en: 'The <b>same object</b> is changed. No new object, and the constructor does not run again.', ar: 'اتغير <b>نفس الـ object</b>. مفيش object جديد، والـ constructor مشتغلش تاني.' },
    { on: [8], f: ['name = "Ahmed"', 'age = 0'], ref: 1, o: ['X 0', 'Ahmed 0'], en: 'Print again: Ahmed 0. One new, so the constructor ran <b>once</b>.', ar: 'طبعنا تاني. كلمة new واحدة، يبقى الـ constructor اشتغل <b>مرة واحدة</b>.' }];
  function HumanMem({ ar }) {
    const [i, ctl] = useRun(HUS.length, 2600), s = HUS[i];
    return html`<${Frame} showAr=${ar} en=${s.en} ar=${s.ar} bar=${html`<${RunBar} n=${HUS.length} i=${i} ctl=${ctl} />`}><${Code} lines=${HU} on=${s.on} />
      <div className="oov3-mem"><span className=${s.ref ? 'oov3-ref' : 'oov3-ref oov3-off'}>h1</span><span className="oov3-arr">${s.ref ? '→' : ' '}</span><div className="oov3-ball">${s.f.map((x, j) => html`<i key=${j} className=${(s.chg || []).includes(j) ? 'oov3-chg' : ''}>${x}</i>`)}</div></div><${Screen} out=${s.o} /></${Frame}>`;
  }

  /* ── section 3: which constructor answers this call? ── */
  const BK = ['Book( )', '{ title = "None"; pages = 1; }', 'Book(String t)', '{ title = t; }', 'Book(String t, int p)', '{ title = t;  pages = p; }'];
  const BC = [
    ['new Book( )', 0, '"None"', 1, 'Empty parentheses match the constructor without parameters.', 'القوس فاضي، فراح للـ constructor اللي من غير parameters.'],
    ['new Book("Java")', 1, '"Java"', 0, 'One String. This constructor never touches pages, so pages keeps its default 0.', 'قيمة String واحدة. الـ constructor ده مبيلمسش الـ pages، ففضلت صفر.'],
    ['new Book("OOP", 250)', 2, '"OOP"', 250, 'A String, then an int: the third list.', 'قيمة String وبعدها int: الـ constructor التالت.'],
    ['new Book(250)', -1, '', 0, 'No constructor takes one int. Java looks at the <b>types</b>, not only at the number of values.', 'مفيش constructor بياخد int لوحده. اختيار Java بالـ <b>نوع</b> مش بالعدد بس.'],
    ['new Book(250, "OOP")', -1, '', 0, 'Two values, but in the wrong <b>order</b>. The third constructor wants String, then int.', 'قيمتين، بس <b>الترتيب</b> معكوس. التالت عايز String الأول وبعدها int.']];
  function CtorPick({ ar }) {
    const [k, setK] = useState(1), b = BC[k], ok = b[1] >= 0;
    return html`<${Frame} showAr=${ar} en=${b[4]} ar=${b[5]}><${Code} lines=${BK} on=${ok ? [b[1] * 2, b[1] * 2 + 1] : []} dim=${ok ? [0, 1, 2, 3, 4, 5].filter(j => j >> 1 !== b[1]) : []} />
      <div className="oov3-list" role="group" aria-label="Call">${BC.map((x, j) => html`<button key=${j} aria-pressed=${String(k === j)} className=${k === j ? cx('oov3-sel', x[1] >= 0 ? 'oov3-ok' : 'oov3-no') : ''} onClick=${() => setK(j)}><span>${x[0]}</span><b>${k === j ? (x[1] >= 0 ? '✓' : '✗') : ''}</b></button>`)}</div>
      ${ok ? html`<${Obj} name="the new object" f=${[`title = ${b[2]}    pages = ${b[3]}`]} hot=${true} />` : html`<${Ver} ok=${false} t="Compile error" msg="incompatible types: int cannot be converted to String" />`}</${Frame}>`;
  }

  /* ── section 4: when does Java make the default constructor? ── */
  function DefCtor({ ar }) {
    const [e, setE] = useState(1), [n, setN] = useState(0), E = !e, N = !n, auto = !E && !N, MS = "constructor Test in class Test cannot be applied to given types";
    const code = ['class Test {', auto ? '  Test( ) { }  // made by Java' : E ? '  Test( ) { }' : '  // no Test( )', N ? '  Test(int x) { }' : '  // no Test(int x)', '}'], ok0 = E || auto;
    const T = auto ? ['You wrote <b>no constructor at all</b>, so the compiler adds the default one. It takes nothing, so new Test(5) fails.', 'مكتبتش <b>أي constructor</b>، فالـ compiler ضاف الـ default. وده مبياخدش حاجة، فالنداء بـ 5 مش هينفع.']
      : !E ? ['The famous error: you wrote <b>one</b> constructor, so Java adds <b>nothing</b>. new Test( ) has nobody to call.', 'أشهر غلطة: كتبت constructor <b>واحد</b>، فـ Java <b>مش هتضيف حاجة</b>. والقوس الفاضي ملوش حد يرد عليه.']
      : N ? ['Both are written, so both calls work. That is constructor overloading.', 'الاتنين مكتوبين، فالنداءين شغالين. وده constructor overloading.'] : ['Your own empty constructor. Only the empty call works.', 'ده الـ constructor الفاضي بتاعك إنت. القوس الفاضي بس اللي ينفع.'];
    const Row = (s, ok) => html`<${Ver} ok=${ok} t=${s} msg=${ok ? null : MS} />`;
    return html`<${Frame} showAr=${ar} en=${T[0]} ar=${T[1]}><${Seg} label="Write Test( )" list=${['yes', 'no']} i=${e} set=${setE} /><${Seg} label="Write Test(int x)" list=${['yes', 'no']} i=${n} set=${setN} />
      <${Code} lines=${code} on=${auto ? [1] : []} dim=${[...(E || auto ? [] : [1]), ...(N ? [] : [2])]} />${Row('new Test( );', ok0)}${Row('new Test(5);', N)}</${Frame}>`;
  }

  /* ── section 6: overloading or not? Look at the parameter list ── */
  const OV = [
    ['int f(int a)', 'int f(double a)', 1, 'The <b>type</b> of the parameter is different.', '<b>نوع</b> الـ parameter مختلف.'],
    ['int f(int a)', 'double f(int a)', 0, 'Only the <b>return type</b> changed. The parameter list is (int) in both.', 'اللي اتغير هو الـ <b>return type</b> بس، والـ parameters هي هي.', 'method f(int) is already defined'],
    ['int f(int a)', 'int f(int a, int b)', 1, 'The <b>number</b> of parameters is different.', '<b>عدد</b> الـ parameters مختلف.'],
    ['int f(int a)', 'int f(int b)', 0, 'Only the parameter <b>name</b> changed. For Java it is the same method.', 'اللي اتغير <b>اسم</b> الـ parameter بس. بالنسبة لـ Java دي نفس الـ method.', 'method f(int) is already defined'],
    ['int f(int a, String s)', 'int f(String s, int a)', 1, 'The <b>order</b> of the types is different.', '<b>ترتيب</b> الأنواع مختلف.'],
    ['int f(int a)', 'int g(int a, int b)', 0, 'It compiles, but it is <b>another name</b>: two different methods.', 'بيعمل compile، بس <b>الاسم مختلف</b>: دول اتنين methods مالهمش علاقة ببعض.'],
    ['int mine( )', 'int mine(String s)', 1, 'Same name, another list: the answer of the sheet question.', 'نفس الاسم و parameters مختلفة، ودي إجابة سؤال الـ sheet.']];
  function OverTest({ ar }) {
    const [k, setK] = useState(0), [a, setA] = useState({}), o = OV[k], p = a[k], done = p != null, good = Object.keys(a).filter(j => a[j] === OV[j][2]).length;
    const cap = done ? [(p === o[2] ? 'Right. ' : 'No. ') + o[3], (p === o[2] ? 'صح. ' : 'لأ. ') + o[4]] : ['Both methods are in the same class. Look only at the <b>name</b> and the <b>list in parentheses</b>.', 'الاتنين في نفس الـ class. بص على <b>الاسم</b> وعلى <b>اللي جوه القوسين</b> بس.'];
    return html`<${Frame} showAr=${ar} en=${cap[0]} ar=${cap[1]} bar=${html`<div className="fig-bar"><span className="oov3-n">Pair ${k + 1} / 7, right ${good}</span><span className="grow"></span><button className="fig-btn" aria-label="Previous step" disabled=${k === 0} onClick=${() => setK(k - 1)}>‹ Back</button><button className="fig-btn" aria-label="Next step" disabled=${k === 6} onClick=${() => setK(k + 1)}>Next ›</button><button className="fig-btn" onClick=${() => { setA({}); setK(0); }}>↻ Reset</button></div>`}>
      <${Code} lines=${['class Test {', '  ' + o[0], '  { ... }', '  ' + o[1], '  { ... }', '}']} on=${[1, 3]} /><div className="oov3-tabs" role="group" aria-label="Your answer">${[['Overloading', 1], ['Not overloading', 0]].map(([x, v]) => html`<button key=${v} aria-pressed=${String(p === v)} disabled=${done && p !== v} onClick=${() => { if (!done) setA(Object.assign({}, a, { [k]: v })); }}>${x}</button>`)}</div>
      ${done && html`<${Ver} ok=${!!o[2]} t=${o[2] ? 'Overloading' : o[5] ? 'Compile error' : 'Two different methods'} msg=${o[5]} />`}</${Frame}>`;
  }

  /* ── section 9: the swap that does not swap ── */
  const SW = ['// in main:', 'int a = 30, b = 45;', 'swapFunction(a, b);', 'println("After: "+a+" "+b);', '// swapFunction(int a, int b):', 'int c = a;', 'a = b;', 'b = c;', 'println("Inside: "+a+" "+b);'];
  const SWS = [
    { on: [1], m: null, o: [], en: 'main has its own a and b.', ar: 'الـ main عنده الـ a والـ b بتوعه.' },
    { on: [2, 4], m: [30, 45, '?'], h: [0, 1], o: [], en: 'The call <b>copies the values</b> into two new variables with the same names.', ar: 'النداء <b>نسخ القيم</b> في متغيرين جداد ليهم نفس الأسماء.' },
    { on: [5], m: [30, 45, 30], h: [2], o: [], en: 'c keeps the 30.', ar: 'الـ c بتحتفظ بالـ 30.' },
    { on: [6], m: [45, 45, 30], h: [0], o: [], en: 'The copy a takes 45.', ar: 'النسخة اللي اسمها a خدت 45.' },
    { on: [7], m: [45, 30, 30], h: [1], o: [], en: 'The copy b takes the 30 from c. The <b>copies</b> are swapped.', ar: 'النسخة b خدت الـ 30 من c. <b>النسخ</b> اتبدلت.' },
    { on: [8], m: [45, 30, 30], o: ['Inside: 45 30'], en: 'Inside the method the values look swapped.', ar: 'جوه الـ method القيم شكلها اتبدلت.' },
    { on: [3], m: null, o: ['Inside: 45 30', 'After: 30 45'], en: 'Back in main: the copies are gone and the originals <b>never changed</b>. This is passing by value.', ar: 'رجعنا للـ main: النسخ راحت، والأصل <b>متغيرش خالص</b>. وده اسمه passing by value.' }];
  function Swap({ ar }) {
    const [i, ctl] = useRun(SWS.length, 2300), s = SWS[i];
    return html`<${Frame} showAr=${ar} en=${s.en} ar=${s.ar} bar=${html`<${RunBar} n=${SWS.length} i=${i} ctl=${ctl} />`}><${Code} lines=${SW} on=${s.on} />
      <div className="oov3-two"><${Obj} name="main" f=${['a = 30', 'b = 45']} hot=${!s.m} /><${Obj} name="swapFunction" f=${s.m ? [`a = ${s.m[0]}`, `b = ${s.m[1]}`, `c = ${s.m[2]}`] : ['a', 'b', 'c']} chg=${s.h || []} hot=${!!s.m} ghost=${!s.m} /></div><${Screen} out=${s.o} /></${Frame}>`;
  }

  /* ── section 11: garbage collection: count the arrows ── */
  const NM = ['Ali', 'Mona', 'Omar', 'Sara'], G0 = { r: [0, 1], n: 2, gone: [], k: '' };
  function Garbage({ ar }) {
    const [s, setS] = useState(G0), cnt = o => s.r.filter(x => x === o).length, dead = [...Array(s.n).keys()].filter(o => !cnt(o) && !s.gone.includes(o));
    const act = k => setS(p => { const r = p.r.slice(), q = Object.assign({}, p, { r, k }); if (k === 'copy') r[1] = r[0]; if (k === 'n1') r[0] = -1; if (k === 'n2') r[1] = -1; if (k === 'new') { r[0] = p.n; q.n = p.n + 1; } if (k === 'gc') q.gone = [...Array(p.n).keys()].filter(o => !p.r.includes(o)); return q; });
    const d = dead.map(o => NM[o]).join(', ');
    const cap = s.k === 'gc' ? ['The memory was reclaimed. <b>System.gc( ) only asks</b>: in real life the collector may run later, or never.', `المكان رجع للـ memory. النداء ${c('System.gc( )')} <b>مجرد طلب</b>: في الحقيقة ممكن تشتغل بعدين أو متشتغلش خالص.`]
      : d ? [`<b>No arrow</b> points to: ${d}. The object is no longer needed, so its memory <b>can</b> be reclaimed. Not necessarily now.`, `مفيش <b>ولا سهم</b> على ${c(d)}. محدش محتاجه، فمكانه <b>ممكن</b> يترد. بس مش شرط دلوقتي.`]
      : s.k === 'copy' && s.r[0] >= 0 ? ['h1 and h2 refer to the same object. No second copy was made.', 'المتغيرين h1 و h2 بيشاوروا على نفس الـ object. محصلش نسخ.'] : ['Every object has at least one arrow, so nothing can be collected. Tap a line and count the arrows.', 'كل object عليه سهم على الأقل، فمفيش حاجة تتمسح. اضغط على سطر وعد الأسهم.'];
    const rows = Math.max(3, s.n), H = rows * 44 + 4, ry = j => 34 + j * 66, oy = j => 24 + j * 44;
    return html`<${Frame} showAr=${ar} en=${cap[0]} ar=${cap[1]} bar=${html`<div className="fig-bar"><span className="oov3-n">without arrows: ${dead.length}</span><span className="grow"></span><button className="fig-btn" onClick=${() => act('gc')} disabled=${!dead.length}>System.gc( )</button><button className="fig-btn" onClick=${() => setS(G0)}>↻ Reset</button></div>`}>
      <svg className="oov3-svg" viewBox=${`0 0 300 ${H}`} role="img" aria-label="Variables h1 and h2, the objects, and an arrow for each reference">
        ${[0, 1].map(j => html`<g key=${j}><rect x="4" y=${ry(j) - 16} width="58" height="32" rx="6" className="oov3-bx" /><text x="33" y=${ry(j) + 5} textAnchor="middle">h${j + 1}</text>${s.r[j] < 0 ? html`<text x="70" y=${ry(j) + 5}>null</text>` : html`<g><path d=${`M62 ${ry(j)}L142 ${oy(s.r[j]) + (j ? 5 : -5)}`} className="oov3-ln" /><circle cx="146" cy=${oy(s.r[j]) + (j ? 5 : -5)} r="4.5" className="oov3-hd" /></g>`}</g>`)}
        ${[...Array(s.n).keys()].map(o => s.gone.includes(o) ? null : html`<g key=${'o' + o}><rect x="150" y=${oy(o) - 18} width="146" height="36" rx="18" className=${cx('oov3-bx', !cnt(o) && 'oov3-gone')} /><text x="223" y=${oy(o) + 5} textAnchor="middle">"${NM[o]}"</text></g>`)}</svg>
      <div className="oov3-list oov3-l2">${[['copy', 'h2 = h1;'], ['new', `h1 = new Human("${NM[Math.min(3, s.n)]}");`], ['n1', 'h1 = null;'], ['n2', 'h2 = null;']].map(([k, x]) => html`<button key=${k} className=${s.k === k ? 'oov3-sel' : ''} disabled=${k === 'new' && s.n > 3} onClick=${() => act(k)}><span>${x}</span><b></b></button>`)}</div></${Frame}>`;
  }

  /* ── section 12: fact(4), down and back up ── */
  const FN = 4, FS = []; { let v = 1; for (let k = 0; k < FN; k++) FS.push({ d: k + 1, r: 0 }); for (let k = 0; k < FN; k++) { if (k) v *= k + 1; FS.push({ d: FN, r: k + 1, v }); } }
  const fv = n => n <= 1 ? 1 : fv(n - 1) * n;
  function Recur({ ar }) {
    const [i, ctl] = useRun(FS.length, 1900), s = FS[i], n = FN - s.d + 1;
    const T = !s.r ? (n > 1 ? [`fact(${n}) cannot finish yet. It waits for <b>fact(${n - 1})</b>.`, `النداء ${c(`fact(${n})`)} لسه مش عارف يخلص. مستني ${c(`fact(${n - 1})`)}.`] : ['n is 1: the <b>stopping line</b>. No new call.', 'الـ n بقت 1: ده <b>سطر الوقوف</b>. مفيش نداء جديد.'])
      : s.r === 1 ? ['fact(1) returns 1. Now the way back.', `النداء ${c('fact(1)')} رجّع 1. دلوقتي إحنا راجعين.`] : [`fact(${s.r}) = ${fv(s.r - 1)} * ${s.r} = <b>${fv(s.r)}</b>.${s.r === FN ? ' Done.' : ''}`, `دور اللي مستني يضرب:${L(`fact(${s.r}) = ${fv(s.r - 1)} * ${s.r} = ${fv(s.r)}`)}`];
    return html`<${Frame} showAr=${ar} en=${T[0]} ar=${T[1]} bar=${html`<${RunBar} n=${FS.length} i=${i} ctl=${ctl} />`}><${Code} lines=${['if (n == 1) return 1;', 'result = fact(n - 1) * n;', 'return result;']} on=${!s.r ? [n > 1 ? 1 : 0] : s.r === 1 ? [0] : [1, 2]} />
      <div className="oov3-stack">${[4, 3, 2, 1].map((m, k) => { const up = k < s.d, back = up && m <= s.r; return html`<div key=${m} className=${cx(!up && 'oov3-wait', (s.r ? m === s.r : m === n) && 'oov3-now')} style=${{ marginLeft: k * 14 + 'px' }}><span>${m > 1 ? `fact(${m}) = fact(${m - 1}) * ${m}` : 'fact(1) = 1'}</span><b>${back ? fv(m) : up ? '…' : ''}</b></div>`; })}</div></${Frame}>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'oo-voidtrap': VoidTrap, 'oo-human': HumanMem, 'oo-ctorpick': CtorPick, 'oo-defctor': DefCtor, 'oo-overtest': OverTest, 'oo-swap': Swap, 'oo-garbage': Garbage, 'oo-recur': Recur });
})();

/* ── part L4 ── */
// Object Oriented Programming visuals, Lecture 4: what a child object contains, constructors from the top down with super, what is inherited, the shapes of inheritance, instanceof up the chain,
// overloading / overriding / neither, the override rules compiled, and variable type against object type. Every message was checked with javac, every output with java.
(function () {
  const { useState, useEffect } = React;
  const { html, Cap, calm } = window.FIGKIT;
  const CSS = `
.oov4-w{ max-width:440px; margin:0 auto; color:var(--ink); display:grid; gap:8px; } .oov4-w > *{ min-width:0; }
.oov4-tabs{ display:flex; gap:4px; } .oov4-tabs button{ flex:1 1 auto; min-width:0; font:700 .78rem/1.15 var(--body); min-height:34px; padding:4px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.oov4-tabs.oov4-mono button{ font-family:var(--mono); } .oov4-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; } .oov4-tabs button:disabled{ opacity:.4; cursor:default; }
.oov4-seg{ display:grid; grid-template-columns:80px minmax(0,1fr); gap:6px; align-items:center; font:600 .78rem/1.2 var(--body); } .oov4-seg .oov4-tabs button{ min-height:31px; padding:4px 1px; }
.oov4-code{ margin:0; font:500 .78rem/1.45 var(--mono); font-variant-ligatures:none; background:var(--paper); border:1.5px solid var(--line); border-radius:8px; padding:5px 0; white-space:pre; overflow:hidden; }
.oov4-code > div{ padding:0 7px; border-left:4px solid transparent; min-height:1.45em; } .oov4-code > div.oov4-on{ background:color-mix(in srgb, var(--fig-k) 22%, var(--paper)); border-color:var(--fig-k); font-weight:700; }
.oov4-code > div.oov4-bad{ background:color-mix(in srgb, var(--pen) 16%, var(--paper)); border-color:var(--pen); } .oov4-code > div.oov4-dim{ opacity:.45; } .oov4-code > div.oov4-ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 14%, var(--paper)); }
.oov4-scr{ border:1.5px solid var(--graphite); border-radius:8px; background:var(--paper); padding:5px 9px; font:600 .8rem/1.4 var(--mono); min-height:46px; overflow-wrap:anywhere; } .oov4-scr small{ display:block; font:700 .75rem/1.25 var(--body); color:var(--graphite); }
.oov4-ver{ border-radius:8px; border:2px solid var(--line); background:var(--paper); padding:6px 9px; font:700 .84rem/1.3 var(--body); } .oov4-ver.oov4-ok{ border-color:var(--ok); } .oov4-ver.oov4-no{ border-color:var(--pen); } .oov4-ver span{ display:block; font:600 .76rem/1.35 var(--mono); overflow-wrap:anywhere; }
.oov4-n{ font:600 .78rem/1 var(--body); color:var(--graphite); font-variant-numeric:tabular-nums; }
.oov4-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; } .oov4-two > *{ min-width:0; }
.oov4-obj{ border:1.8px solid var(--graphite); border-radius:9px; background:var(--paper); padding:5px 7px 7px; font:600 .78rem/1.4 var(--mono); min-width:0; } .oov4-obj > b{ display:block; font:800 .78rem/1.3 var(--body); color:var(--fig-k); }
.oov4-obj.oov4-ghost{ border-style:dashed; opacity:.5; } .oov4-obj.oov4-hot{ border-color:var(--fig-k); box-shadow:0 0 0 1.5px var(--fig-k); } .oov4-obj i{ font-style:normal; display:block; border-radius:5px; padding:1px 4px; } .oov4-obj i.oov4-chg{ background:color-mix(in srgb, var(--fig-k) 24%, var(--paper)); }
.oov4-list{ display:grid; gap:4px; } .oov4-list button{ display:grid; grid-template-columns:minmax(0,1fr) 22px; gap:4px; align-items:center; text-align:left; font:600 .78rem/1.3 var(--mono); font-variant-ligatures:none; padding:3px 8px; min-height:27px; border:1.5px solid var(--line); border-radius:8px; background:var(--paper); color:var(--ink); cursor:pointer; }
.oov4-list button b{ text-align:center; font:800 1rem/1 var(--body); } .oov4-list button.oov4-ok{ border-color:var(--ok); } .oov4-list button.oov4-ok b{ color:var(--ok); } .oov4-list button.oov4-no{ border-color:var(--pen); } .oov4-list button.oov4-no b{ color:var(--pen); } .oov4-list button.oov4-sel{ box-shadow:0 0 0 1.5px var(--fig-k); }
.fig-stage .oov4-svg{ display:block; width:100%; max-width:360px; height:auto; margin:0 auto; } .oov4-svg text{ font:600 15px/1 var(--mono); fill:var(--ink); } .oov4-svg text.oov4-b{ font:700 15px/1 var(--body); }
.oov4-svg .oov4-bx{ fill:var(--paper); stroke:var(--graphite); stroke-width:1.8; } .oov4-svg .oov4-hotb{ fill:color-mix(in srgb, var(--fig-k) 18%, var(--paper)); stroke:var(--fig-k); } .oov4-svg .oov4-gone{ stroke-dasharray:5 4; stroke:var(--pen); } .oov4-svg .oov4-ln{ fill:none; stroke:var(--fig-k); stroke-width:2; } .oov4-svg .oov4-hd{ fill:var(--fig-k); } .oov4-svg .oov4-ln.oov4-x{ stroke:var(--pen); stroke-dasharray:5 4; } .oov4-svg .oov4-hd.oov4-x{ fill:var(--pen); }
.oov4-lv{ display:grid; gap:5px; } .oov4-lv > div{ display:grid; grid-template-columns:74px minmax(0,1fr); gap:6px; align-items:center; border:1.7px solid var(--graphite); border-radius:8px; background:var(--paper); padding:5px 8px; font:600 .78rem/1.35 var(--mono); } .oov4-lv b{ font:800 .8rem/1.2 var(--mono); color:var(--fig-k); } .oov4-lv .oov4-wait{ border-style:dashed; opacity:.45; } .oov4-lv .oov4-run{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); } .oov4-lv .oov4-ask{ border-color:var(--fig-k); }
.oov4-whole{ border:2px solid var(--graphite); border-radius:10px; background:var(--paper); padding:5px 7px 7px; } .oov4-whole > b{ font:800 .78rem/1.4 var(--body); } .oov4-whole .oov4-part{ border:1.5px dashed var(--graphite); border-radius:7px; padding:3px 6px; margin-top:4px; font:600 .78rem/1.4 var(--mono); } .oov4-part small{ display:block; font:700 .74rem/1.3 var(--body); color:var(--graphite); } .oov4-part.oov4-lit{ border:1.5px solid var(--fig-k); } .oov4-part i{ font-style:normal; display:inline-block; border-radius:5px; padding:0 4px; margin-right:4px; } .oov4-part i.oov4-chg{ background:color-mix(in srgb, var(--fig-k) 24%, var(--paper)); }
.oov4-up{ display:grid; justify-items:center; gap:2px; font:700 .8rem/1 var(--mono); } .oov4-up span{ border:1.7px solid var(--line); border-radius:7px; padding:6px 0; width:150px; text-align:center; background:var(--paper); } .oov4-up span.oov4-lit{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 14%, var(--paper)); } .oov4-up span.oov4-tgt{ box-shadow:0 0 0 2px var(--fig-k); } .oov4-up i{ font:800 .8rem/1 var(--body); font-style:normal; color:var(--graphite); }
`;
  if (!document.getElementById('oov4-css')) { const s = document.createElement('style'); s.id = 'oov4-css'; s.textContent = CSS; document.head.appendChild(s); }
  const cx = (...a) => a.filter(Boolean).join(' ');
  const c = s => `<bdi dir="ltr"><code>${s}</code></bdi>`, L = s => `<span class="ltr">${s}</span>`;   // code and long English lines inside Arabic
  const Tabs = ({ list, i, set, label, off = [], mono }) => html`<div className=${cx('oov4-tabs', mono && 'oov4-mono')} role="group" aria-label=${label}>${list.map((x, j) => html`<button key=${j} aria-pressed=${String(i === j)} disabled=${off.includes(j)} onClick=${() => set(j)}>${x}</button>`)}</div>`;
  const Seg = p => html`<div className="oov4-seg"><span>${p.label}</span><${Tabs} ...${p} /></div>`;
  const Code = ({ lines, on = [], bad = [], dim = [], ok = [] }) => html`<div className="oov4-code">${lines.map((l, j) => html`<div key=${j} className=${cx(on.includes(j) && 'oov4-on', bad.includes(j) && 'oov4-bad', dim.includes(j) && 'oov4-dim', ok.includes(j) && 'oov4-ok')}>${l}</div>`)}</div>`;
  const Screen = ({ out }) => html`<div className="oov4-scr"><small>Screen</small>${out.length ? out.map((x, j) => html`<div key=${j}>${x}</div>`) : ' '}</div>`;
  const Ver = ({ ok, t, msg }) => html`<div className=${cx('oov4-ver', ok ? 'oov4-ok' : 'oov4-no')}>${ok ? '✓ ' : '✗ '}${t}${msg && html`<span>${msg}</span>`}</div>`;
  const Obj = ({ name, f, chg = [], hot, ghost }) => html`<div className=${cx('oov4-obj', hot && 'oov4-hot', ghost && 'oov4-ghost')}><b>${name}</b>${f.map((x, j) => html`<i key=${j} className=${chg.includes(j) ? 'oov4-chg' : ''}>${x}</i>`)}</div>`;
  const Frame = ({ en, ar, showAr, bar, children }) => html`<figure className="fig"><div className="fig-stage"><div className="oov4-w" dir="ltr">${children}</div></div><${Cap} en=${en} ar=${ar} showAr=${showAr} />${bar}</figure>`;
  function useRun(n, ms = 2400) {
    const [i, setI] = useState(calm() ? 1e6 : 0), [play, setPlay] = useState(!calm()), j = Math.min(i, n - 1);
    useEffect(() => { if (!play) return; if (j >= n - 1) { setPlay(false); return; } const t = setTimeout(() => setI(j + 1), ms); return () => clearTimeout(t); }, [j, play, n]);
    return [j, { go: k => { setPlay(false); setI(k); }, replay: () => { setI(0); setPlay(!calm()); }, reset: () => { setI(calm() ? 1e6 : 0); setPlay(!calm()); } }];
  }
  const RunBar = ({ n, i, ctl }) => html`<div className="fig-bar"><span className="oov4-n">Step ${i + 1} / ${n}</span><span className="grow"></span>
    <button className="fig-btn" onClick=${() => ctl.go(Math.max(0, i - 1))} disabled=${i === 0} aria-label="Previous step">‹ Back</button>
    <button className="fig-btn" onClick=${() => ctl.go(Math.min(n - 1, i + 1))} disabled=${i === n - 1} aria-label="Next step">Next ›</button>
    <button className="fig-btn" onClick=${ctl.replay}>↻ Replay</button></div>`;

  /* ── section 2: one child object, two parts ── */
  const EC = ['Electrical_Devices( ) // parent', '{ volt = 120; }', 'Mobiles( ) { }         // child', 'Mobiles(float v1)', '{ name="mobile"; brand="Sony";', '  volt = v1; }'];
  const MB = [[
    { on: [], v: ['0.0', '0.0', 'null', 'null'], o: [], en: 'new Mobiles( ) makes <b>one</b> object. It has the attributes of the parent and its own brand.', ar: 'اتعمل object <b>واحد</b>، جواه attributes الأب ومعاها الـ brand بتاعته.' },
    { on: [0, 1], p: 0, v: ['120.0', '0.0', 'null', 'null'], g: [0], o: [], en: 'First the <b>parent constructor</b> runs by itself: volt = 120.', ar: 'الأول <b>constructor الأب</b> اشتغل لوحده، والـ volt بقت 120.' },
    { on: [2], p: 1, v: ['120.0', '0.0', 'null', 'null'], o: [], en: 'Then the child constructor. Its body is empty, so nothing changes.', ar: 'بعده constructor الابن، وجسمه فاضي فمفيش حاجة اتغيرت.' },
    { on: [], v: ['120.0', '0.0', 'null', 'null'], o: ['volt = 120.0'], en: 'volt is a float, so it prints 120.0. The child never wrote this value: it came from the parent.', ar: 'النوع float فبيطبع <bdi dir="ltr">120.0</bdi>. الابن مكتبش القيمة دي، جاتله من الأب.' }], [
    { on: [], v: ['0.0', '0.0', 'null', 'null'], o: [], en: 'new Mobiles(200): a new object, all default values.', ar: 'ده object جديد، وكل القيم لسه default.' },
    { on: [0, 1], p: 0, v: ['120.0', '0.0', 'null', 'null'], g: [0], o: [], en: 'The <b>parent constructor</b> still runs first: volt = 120.', ar: 'برضه <b>constructor الأب الأول</b>، والـ volt بقت 120.' },
    { on: [3, 4, 5], p: 1, v: ['200.0', '0.0', 'mobile', 'Sony'], g: [0, 2, 3], o: [], en: 'Then the child constructor <b>changes volt to 200</b> and stores name and brand.', ar: 'بعده constructor الابن <b>غيّر الـ volt لـ 200</b> وخزّن الـ name والـ brand.' },
    { on: [], v: ['200.0', '0.0', 'mobile', 'Sony'], o: ['volt = 200.0'], en: 'The last value wins: 200.0. Nobody set watt, so it stays 0.0.', ar: 'آخر قيمة هي اللي بتفضل: <bdi dir="ltr">200.0</bdi>. والـ watt محدش لمسها ففضلت صفر.' }]];
  function Mobiles({ ar }) {
    const [m, setM] = useState(1), S = MB[m], [i, ctl] = useRun(S.length, 2600), s = S[i], F = ['volt', 'watt', 'name', 'brand'], cell = j => html`<i key=${j} className=${(s.g || []).includes(j) ? 'oov4-chg' : ''}>${F[j]} = ${s.v[j]}</i>`;
    return html`<${Frame} showAr=${ar} en=${s.en} ar=${s.ar} bar=${html`<${RunBar} n=${S.length} i=${i} ctl=${ctl} />`}><${Tabs} list=${['new Mobiles( )', 'new Mobiles(200)']} i=${m} set=${k => { setM(k); ctl.reset(); }} label="Object" mono=${true} />
      <${Code} lines=${EC} on=${s.on} /><div className="oov4-whole"><b>object m${m + 1} (class Mobiles)</b><div className=${cx('oov4-part', s.p === 0 && 'oov4-lit')}><small>from the parent</small>${[0, 1, 2].map(cell)}</div><div className=${cx('oov4-part', s.p === 1 && 'oov4-lit')}><small>its own</small>${cell(3)}</div></div><${Screen} out=${s.o} /></${Frame}>`;
  }

  /* ── section 3: constructors run from the top ── */
  const CH = [
    { call: 'new C( );', lv: [['A( )', 'print("A ");'], ['B( )', 'print("B ");'], ['C( )', 'print("C ");']], w: ['A ', 'B ', 'C '], nm: ['A', 'B', 'C'] },
    { call: 'new B(5);', lv: [['A(int x)', 'print("2 ");'], ['B(int x)', 'super(x); print("4 ");']], w: ['2 ', '4 '], nm: ['A(int x)', 'B(int x)'], sup: true },
    { call: 'new B( );', lv: [['A( )', 'print("1 ");'], ['B( )', 'print("3 ");']], w: ['1 ', '3 '], nm: ['A( )', 'B( )'] }];
  function Chain({ ar }) {
    const [t, setT] = useState(0), d = CH[t], n = d.lv.length, [i, ctl] = useRun(2 * n, 1900), up = i < n, cur = up ? n - 1 - i : i - n, top = up ? cur : 0, out = up ? '' : d.w.slice(0, cur + 1).join('');
    const last = !up && cur === n - 1, me = d.nm[cur], pa = d.nm[cur - 1];
    const T = up ? (cur ? [`${me} is called, but its body <b>waits</b>. ${d.sup ? 'The first line super(x) sends 5 to the parent.' : 'It has no super line, so Java calls the empty super( ) ‡.'}`, `النداء وصل لـ ${c(me)}، بس جسمه <b>مستني</b>. ${d.sup ? `أول سطر ${c('super(x)')} بيبعت 5 للأب.` : `مفيهوش سطر super، فـ Java نادت الفاضية لوحدها ‡.`}`]
      : [`${me} is the top of our chain. Now the bodies start.`, `وصلنا لأعلى class في السلسلة: ${c(me)}. دلوقتي الأجسام تبدأ تشتغل.`]) : [`The body of <b>${me}</b> runs${last ? ' last. Parent first, child last: always from the top down' : ''}.`, `جسم ${c(me)} بيتنفذ${last ? ' في الآخر. الأب الأول والابن في الآخر: دايمًا من فوق لتحت' : ''}.`];
    return html`<${Frame} showAr=${ar} en=${T[0]} ar=${T[1]} bar=${html`<${RunBar} n=${2 * n} i=${i} ctl=${ctl} />`}><${Tabs} list=${CH.map(x => x.call.replace(';', ''))} i=${t} set=${k => { setT(k); ctl.reset(); }} label="Object" mono=${true} />
      <div className="oov4-lv">${d.lv.map((x, j) => html`<div key=${t + '-' + j} className=${up ? (j === cur ? 'oov4-ask' : j < top ? 'oov4-wait' : '') : j === cur ? 'oov4-run' : ''}><b>${x[0]}</b><span>${x[1]}${up && j >= top ? (j === cur ? '  ↑' : '  …') : !up && j <= cur ? '  ✓' : ''}</span></div>`)}</div><${Screen} out=${out ? [out] : []} /></${Frame}>`;
  }

  /* ── section 5: what does the child get? ── */
  const IH = [['String name = "Tom";', 1, 'Not private, so Student has a name too.', 'مش private، يبقى الابن عنده name هو كمان.', 'name'], ['private double age = 20;', 0, '<b>private</b>: javac says age has private access in Human.', `معمولة <b>private</b>، والـ compiler بيقول:${L('age has private access in Human')}`], ['void print( ) { }', 1, 'A method is inherited like an attribute, if it is not private.', 'الـ method بتتورث زي الـ attribute، طول ما هي مش private.', 'print( )'], ['private void hide( ) { }', 0, 'A <b>private</b> method stays inside Human.', 'الـ method الـ <b>private</b> بتفضل جوه الأب.'], ['Human( ) { }', 0, 'A <b>constructor</b> is not inherited. The child only calls it, with super( ).', `الـ <b>constructor</b> مبيتورثش. الابن بيناديه بس عن طريق ${c('super( )')}.`]];
  function Inherit({ ar }) {
    const [a, setA] = useState({}), [k, setK] = useState(-1), n = Object.keys(a).length, x = IH[k], got = IH.filter((y, j) => a[j] && y[1]).map(y => y[4]);
    const all = n === 5 ? [' So "inherits <b>all</b>" is False.', ' يبقى جملة إنه بيورث <b>الكل</b> إجابتها False.'] : ['', ''];
    return html`<${Frame} showAr=${ar} en=${x ? x[2] + all[0] : 'Student extends Human. Guess what the child gets, then tap each member.'} ar=${x ? x[3] + all[1] : 'الـ Student وارث من Human. خمّن هياخد إيه، وبعدها اضغط على كل سطر.'} bar=${html`<div className="fig-bar"><span className="oov4-n">${n} / 5 opened</span><span className="grow"></span><button className="fig-btn" onClick=${() => { setA({}); setK(-1); }}>↻ Reset</button></div>`}>
      <${Code} lines=${['class Human {']} /><div className="oov4-list">${IH.map((y, j) => html`<button key=${j} className=${cx(a[j] && (y[1] ? 'oov4-ok' : 'oov4-no'), k === j && 'oov4-sel')} onClick=${() => { setA(Object.assign({}, a, { [j]: 1 })); setK(j); }}><span>${y[0]}</span><b>${a[j] ? (y[1] ? '✓' : '✗') : '?'}</b></button>`)}</div>
      <${Code} lines=${['class Student extends Human {', '  // inherited: ' + (got.join(', ') || '?'), '}']} ok=${got.length ? [1] : []} /></${Frame}>`;
  }

  /* ── section 6: the shapes ── */
  // boxes: [label, centre x, centre y]; arrows: child -> parent
  const SH = [
    { n: 'single', b: [['A', 150, 24], ['B', 150, 106]], a: [[1, 0]], code: ['class B extends A { }'], ok: 1, en: 'One child, one parent ‡.', ar: 'ابن واحد وأب واحد ‡.' },
    { n: 'multilevel', b: [['Animal', 150, 20], ['Mammal', 150, 74], ['Dog', 150, 128]], a: [[1, 0], [2, 1]], code: ['class Mammal extends Animal { }', 'class Dog extends Mammal { }'], ok: 1, en: 'A <b>chain</b>: the child is itself a parent ‡. Dog is a subclass of Mammal and of Animal.', ar: 'دي <b>سلسلة</b>: الابن نفسه أب لحد تاني ‡. والـ Dog يعتبر subclass من الاتنين اللي فوقه.' },
    { n: 'hierar.', b: [['Animal', 150, 24], ['Mammal', 75, 106], ['Reptile', 225, 106]], a: [[1, 0], [2, 0]], code: ['class Mammal extends Animal {}', 'class Reptile extends Animal {}'], ok: 1, en: '<b>Hierarchical</b>: several children of one parent ‡.', ar: 'الـ <b>hierarchical</b>: أب واحد ليه كذا ابن ‡.' },
    { n: 'multiple', b: [['A', 75, 24], ['B', 225, 24], ['C', 150, 106]], a: [[2, 0], [2, 1]], code: ['class C extends A, B { }'], ok: 0, en: '<b>Multiple</b>: one child, two parents. Not with classes: only one name may stand after extends. Through <b>interface only</b>.', ar: 'الـ <b>multiple</b>: ابن واحد وأبين. مينفعش بالـ classes، لأن بعد extends اسم واحد بس. بيتعمل عن طريق الـ <b>interface بس</b>.' },
    { n: 'hybrid', b: [['A', 75, 24], ['I', 225, 24], ['B', 75, 106], ['C', 225, 106]], a: [[2, 0], [3, 0], [3, 1, 1]], code: ['class B extends A { }', 'class C extends A', '  implements I { }'], ok: 1, en: '<b>Hybrid</b> is a mix of types. Java allows it through interface only: here I is an interface (dashed) ‡.', ar: 'الـ <b>hybrid</b> خليط من الأنواع. مسموح عن طريق الـ interface بس، وهنا I هو الـ interface (الخط المتقطع) ‡.' }];
  function Shapes({ ar }) {
    const [k, setK] = useState(2), s = SH[k], w = 92;
    return html`<${Frame} showAr=${ar} en=${s.en} ar=${s.ar}><div className="oov4-list oov4-tb5"><${Tabs} list=${['single', 'multilevel', 'hierarchical']} i=${k} set=${setK} label="Type" /><${Tabs} list=${['multiple', 'hybrid']} i=${k - 3} set=${j => setK(j + 3)} label="Type, more" /></div>
      <svg className="oov4-svg" viewBox="0 0 300 150" role="img" aria-label=${s.n + ' inheritance: arrows go from child to parent'}>${s.a.map(([f, t, dash], j) => { const [, x1, y1] = s.b[f], [, x2, y2] = s.b[t], ex = x2 + (x1 === x2 ? 0 : Math.sign(x1 - x2) * 22), ey = y2 + 27, g = Math.atan2(ey - (y1 - 17), ex - x1), bad = s.ok || j === 0 ? '' : ' oov4-x', q = d => (ex - 10 * Math.cos(g + d)).toFixed(1) + ',' + (ey - 10 * Math.sin(g + d)).toFixed(1); return html`<g key=${j}><path d=${`M${x1} ${y1 - 17}L${ex} ${ey}`} className=${'oov4-ln' + bad} strokeDasharray=${dash ? '5 4' : null} /><polygon points=${`${ex},${ey - 8} ${q(.5)} ${q(-.5)}`} className=${'oov4-hd' + bad} /></g>`; })}
        ${s.b.map(([l, x, y], j) => html`<g key=${'b' + j}><rect x=${x - w / 2} y=${y - 17} width=${w} height="34" rx="7" className="oov4-bx" /><text x=${x} y=${y + 5} textAnchor="middle">${l}</text></g>`)}</svg>
      <${Code} lines=${s.code} bad=${s.ok ? [] : [0]} /><${Ver} ok=${!!s.ok} t=${s.ok ? (k === 4 ? 'Allowed, with an interface' : 'Allowed with classes') : 'Compile error'} msg=${s.ok ? null : "'{' expected"} /></${Frame}>`;
  }

  /* ── section 7: instanceof climbs the chain ── */
  const IC = ['Object', 'Animal', 'Mammal', 'Dog'], IV = [['a', 1], ['m', 2], ['d', 3]];
  function IsA({ ar }) {
    const [o, setO] = useState(1), [k, setK] = useState(3), [v, lv] = IV[o], yes = k <= lv, an = x => (/^[AO]/.test(x) ? 'an ' : 'a ') + x;
    return html`<${Frame} showAr=${ar} en=${yes ? `<b>true</b>: from ${IC[lv]} we climb up and meet ${IC[k]}. ${lv === k ? 'Every object is of its own class.' : `So ${IC[lv]} IS-A ${IC[k]}.`}` : `<b>false</b>: ${IC[k]} is <b>below</b> ${IC[lv]}. We climb up only. ${an(IC[lv]).replace(/^a/, 'A')} is not always ${an(IC[k])}.`}
      ar=${yes ? `الناتج <b>true</b>: بنبدأ من ${c(IC[lv])} ونطلع لفوق لحد ما نقابل ${c(IC[k])}.` : `الناتج <b>false</b>: الـ class ${c(IC[k])} <b>تحت</b> ${c(IC[lv])}، وإحنا بنطلع لفوق بس.`}>
      <${Seg} label="The object" list=${IV.map(x => `${x[0]}: ${IC[x[1]]}`)} i=${o} set=${setO} /><${Seg} label="instanceof" list=${IC} i=${k} set=${setK} />
      <div className="oov4-up">${IC.map((x, j) => html`<${React.Fragment} key=${x}>${j > 0 && html`<i>↑</i>`}<span className=${cx(j <= lv && 'oov4-lit', j === k && 'oov4-tgt')}>${x}</span></${React.Fragment}>`)}</div>
      <${Code} lines=${[`${IC[lv]} ${v} = new ${IC[lv]}( );`, `println(${v} instanceof ${IC[k]});`]} on=${[1]} /><${Screen} out=${[String(yes)]} /></${Frame}>`;
  }

  /* ── section 9: overloading, overriding, or neither ── */
  function Versus({ ar }) {
    const [w, setW] = useState(1), [p, setP] = useState(0), [r, setR] = useState(0), two = w === 1, dif = p === 1, m1 = 'void f(int a) { ... }', m2 = `${r ? 'int' : 'void'} f(${dif ? 'String s' : 'int a'}) { ... }`;
    const R = !two && !dif ? [0, 'Compile error', 'method f(int) is already defined', 'Same class, same name, same parameters: neither of the two. The return type cannot save it.', 'نفس الـ class ونفس الـ parameters: لا دي ولا دي. وتغيير الـ return type مش هينقذها.']
      : !two ? [1, 'Overloading', null, `Same class, same name, <b>different parameters</b>.${r ? ' The return type is free here.' : ''}`, `نفس الـ class ونفس الاسم، بس <b>الـ parameters مختلفة</b>.${r ? ' والـ return type هنا براحته.' : ''}`]
      : dif ? [0, 'Neither (course definitions)', null, 'Parent and child, but the parameters differ: <b>not overriding</b>. The 2021/22 key says none of the mentioned. Real Java calls it overloading ‡.', 'أب وابن، بس الـ parameters مختلفة: <b>مش overriding</b>. إجابة فاينل <bdi dir="ltr">2021/22</bdi> هي none of the mentioned. وفي Java نفسها اسمها overloading ‡.']
      : r ? [0, 'Compile error', 'return type int is not compatible with void', 'Same parameters in parent and child, so Java expects overriding, and the <b>return type</b> must match.', 'نفس الـ parameters عند الأب والابن، فـ Java معتبراها overriding، ولازم <b>الـ return type</b> يبقى نفسه.']
      : [1, 'Overriding', null, 'Parent and child, and <b>everything is the same</b>: name, parameters, return type.', 'أب وابن، و<b>كل حاجة زي بعض</b>: الاسم والـ parameters والـ return type.'];
    return html`<${Frame} showAr=${ar} en=${R[3]} ar=${R[4]}><${Seg} label="Where" list=${['same class', 'parent + child']} i=${w} set=${setW} /><${Seg} label="Parameters" list=${['the same', 'different']} i=${p} set=${setP} /><${Seg} label="Return type" list=${['the same', 'different']} i=${r} set=${setR} />
      <${Code} lines=${two ? ['class Parent {', '  ' + m1, '}', 'class Child extends Parent {', '  ' + m2, '}'] : ['class Test {', '  ' + m1, '  ' + m2, '}']} on=${two ? [1, 4] : [1, 2]} /><${Ver} ok=${!!R[0]} t=${R[1]} msg=${R[2]} /></${Frame}>`;
  }

  /* ── section 10: the rules, compiled ── */
  const PM = ['', 'public', 'final', 'private', 'static'], CM = ['', 'public', 'private', 'static'];
  const ruling = (p, k) => p === 'private' ? 3 : p === 'static' && k === 'static' ? 2 : k === 'static' ? 'overriding method is static' : p === 'static' ? 'overridden method is static' : p === 'final' ? 'overridden method is final' : k === 'private' || (p === 'public' && !k) ? 'attempting to assign weaker access privileges; was ' + (p || 'package') : 1;
  function Rules({ ar }) {
    const [p, setP] = useState(1), [k, setK] = useState(0), P = PM[p], C = CM[k], r = ruling(P, C), bad = typeof r === 'string', ln = (m, x) => `  ${m ? m + ' ' : ''}void show( ) ${x}`;
    const T = r === 1 ? ['Overriding is right: the access is the same or <b>wider</b>.', 'الـ override سليم: الـ access نفسه أو <b>أوسع</b>.'] : r === 2 ? ['It compiles, and the book calls it <b>re-declared</b>. Lecture 6 says: static methods are overridden by static methods only.', 'بيعمل compile، والكتاب بيسميها <b>re-declared</b>. وفي المحاضرة 6: الـ static بـ static بس.']
      : r === 3 ? ['It compiles, but it is <b>not overriding</b>: a private method is not inherited, so the child just has a new method.', 'بيعمل compile، بس <b>مش overriding</b>: الـ private مبتتورثش، فالابن عنده method جديدة وخلاص.']
      : /weaker/.test(r) ? ['The child is <b>more restrictive</b> than the parent. Access may stay or become wider, never narrower.', 'الابن عمل الـ access <b>أضيق</b> من الأب. ينفع يفضل زي ما هو أو يوسع، لكن ميضيقش.'] : /final/.test(r) ? ['A method declared <b>final</b> cannot be overridden, whatever you write in the child.', 'الـ <b>final</b> مينفعش يتعملها override، مهما كتبت عند الابن.'] : ['One is <b>static</b> and the other is not. Static goes with static only.', 'واحدة <b>static</b> والتانية لأ. الـ static مع static بس.'];
    const nm = x => x || '(none)';
    return html`<${Frame} showAr=${ar} en=${T[0]} ar=${T[1]}><div className="oov4-n">The parent writes</div><${Tabs} list=${PM.map(nm)} i=${p} set=${setP} label="Modifier in the parent" /><div className="oov4-n">The child writes</div><${Tabs} list=${CM.map(nm)} i=${k} set=${setK} label="Modifier in the child" />
      <${Code} lines=${['class Parent {', ln(P, '{ }'), '}', 'class Child extends Parent {', ln(C, '{ }'), '}']} on=${bad ? [1] : [1, 4]} bad=${bad ? [4] : []} /><${Ver} ok=${!bad} t=${bad ? 'Compile error' : r === 1 ? 'Overriding' : r === 2 ? 'Re-declared' : 'A new method'} msg=${bad ? r : null} /></${Frame}>`;
  }

  /* ── section 11 and 12: two questions, asked at two times ── */
  function Dispatch({ ar }) {
    const [v, setV] = useState(0), [o, setO] = useState(1), [m, setM] = useState(0), N = ['Animal', 'Dog'], e0 = v === 1 && o === 0, e1 = !e0 && v === 0 && m === 1, ok = !e0 && !e1;
    const out = m ? 'Dogs can bark' : o ? 'Dogs can walk and run' : 'Animals can move';
    const T = e0 ? ['A Dog variable cannot take an Animal object: an Animal is not always a Dog ‡.', 'متغير من نوع الابن مينفعش يشاور على object من الأب، لأن الـ Animal مش دايمًا Dog ‡.'] : e1 ? [`The compiler looks at the <b>variable type</b>. Animal has no bark( ).${o ? ' It does not matter that the object is a Dog.' : ''}`, `الـ compiler بيبص على <b>نوع المتغير</b>، والـ Animal مفيهوش ${c('bark( )')}.${o ? ' مش فارق معاه إن الـ object نفسه Dog.' : ''}`]
      : v === 0 && o === 1 ? ['The variable is Animal, the object is Dog: it compiles because Animal has move( ), and <b>the version of Dog runs</b>. This is dynamic method dispatch.', 'المتغير Animal والـ object Dog: السطر اتقبل لأن الأب عنده move، و<b>نسخة الابن هي اللي اشتغلت</b>. وده الـ dynamic method dispatch.'] : ['Variable and object are of the same type: no surprise.', 'المتغير والـ object من نفس النوع: مفيش مفاجآت.'];
    return html`<${Frame} showAr=${ar} en=${T[0]} ar=${T[1]}><${Seg} label="Variable type" list=${N} i=${v} set=${setV} /><${Seg} label="Object type" list=${N.map(x => `new ${x}( )`)} i=${o} set=${setO} /><${Seg} label="Call" list=${['move( )', 'bark( )']} i=${m} set=${setM} />
      <${Code} lines=${[`${N[v]} b = new ${N[o]}( );`, `b.${m ? 'bark' : 'move'}( );`]} on=${ok ? [0, 1] : []} bad=${e0 ? [0] : e1 ? [1] : []} />
      <${Ver} ok=${ok} t=${'1. Compile time: variable is ' + N[v]} msg=${e0 ? 'Animal cannot be converted to Dog' : e1 ? 'cannot find symbol: method bark()' : null} />${ok ? html`<${Ver} ok=${true} t=${'2. Run time: the object is ' + N[o]} msg=${'prints: ' + out} />` : html`<div className="oov4-ver">2. Run time: never reached</div>`}</${Frame}>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'oo-mobiles': Mobiles, 'oo-chain': Chain, 'oo-inherit': Inherit, 'oo-shapes': Shapes, 'oo-isa': IsA, 'oo-versus': Versus, 'oo-overrule': Rules, 'oo-dispatch': Dispatch });
})();

/* ── part L5 ── */
// Object Oriented Programming visuals, Lecture 5: access modifiers as doors (modifier x who is asking), the getter and setter that guard a private field, protected through which object,
// what import can and cannot do, the Y / N table from memory, which word may stand before a class / attribute / method / constructor, new Student( ) step by step, and a find-the-errors game.
// Every verdict and message was checked with javac, every output with java.
(function () {
  const { useState, useEffect } = React;
  const { html, Cap, calm } = window.FIGKIT;
  const CSS = `
.oov5-w{ max-width:440px; margin:0 auto; color:var(--ink); display:grid; gap:8px; }
.oov5-w > *{ min-width:0; }
.oov5-tabs{ display:flex; gap:4px; }
.oov5-tabs button{ flex:1 1 auto; min-width:0; font:700 .78rem/1.15 var(--body); min-height:36px; padding:4px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.oov5-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; } .oov5-tabs button:disabled{ opacity:.4; cursor:default; }
.oov5-seg{ display:grid; grid-template-columns:104px minmax(0,1fr); gap:6px; align-items:center; font:600 .78rem/1.2 var(--body); } .oov5-seg .oov5-tabs button{ min-height:31px; }
.oov5-code{ margin:0; font:500 .8rem/1.48 var(--mono); font-variant-ligatures:none; background:var(--paper); border:1.5px solid var(--line); border-radius:8px; padding:5px 0; white-space:pre; overflow:hidden; }
.oov5-code > div{ padding:0 7px; border-left:4px solid transparent; min-height:1.48em; }
.oov5-code > div.oov5-on{ background:color-mix(in srgb, var(--fig-k) 22%, var(--paper)); border-color:var(--fig-k); font-weight:700; }
.oov5-code > div.oov5-bad{ background:color-mix(in srgb, var(--pen) 16%, var(--paper)); border-color:var(--pen); } .oov5-code > div.oov5-dim{ opacity:.45; } .oov5-code > div.oov5-ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 14%, var(--paper)); }
.oov5-scr{ border:1.5px solid var(--graphite); border-radius:8px; background:var(--paper); padding:5px 9px; font:600 .82rem/1.4 var(--mono); min-height:48px; overflow-wrap:anywhere; }
.oov5-scr small{ display:block; font:700 .75rem/1.25 var(--body); color:var(--graphite); }
.oov5-ver{ border-radius:8px; border:2px solid var(--line); background:var(--paper); padding:6px 9px; font:700 .84rem/1.3 var(--body); } .oov5-ver.oov5-ok{ border-color:var(--ok); } .oov5-ver.oov5-no{ border-color:var(--pen); }
.oov5-ver span{ display:block; font:600 .76rem/1.35 var(--mono); overflow-wrap:anywhere; }
.oov5-n{ font:600 .78rem/1 var(--body); color:var(--graphite); font-variant-numeric:tabular-nums; }
.oov5-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.oov5-obj{ border:1.8px solid var(--graphite); border-radius:9px; background:var(--paper); padding:5px 7px 7px; font:600 .78rem/1.35 var(--mono); min-width:0; } .oov5-obj > b{ display:block; font:800 .78rem/1.3 var(--body); color:var(--fig-k); }
.oov5-obj.oov5-ghost{ border-style:dashed; opacity:.5; } .oov5-obj.oov5-hot{ border-color:var(--fig-k); box-shadow:0 0 0 1.5px var(--fig-k); }
.oov5-obj i{ font-style:normal; display:block; border-radius:5px; padding:1px 4px; } .oov5-obj i.oov5-chg{ background:color-mix(in srgb, var(--fig-k) 24%, var(--paper)); }
.oov5-lines{ display:grid; gap:2px; } .oov5-lines button{ display:block; width:100%; text-align:left; font:500 .8rem/1.3 var(--mono); font-variant-ligatures:none; white-space:pre; overflow:hidden; padding:1px 7px; min-height:20px; border:1.2px solid transparent; border-left:4px solid var(--line); border-radius:5px; background:var(--paper); color:var(--ink); cursor:pointer; }
.oov5-lines button.oov5-ok{ border-color:var(--ok); font-weight:700; } .oov5-lines button.oov5-no{ border-color:var(--graphite); opacity:.75; }
.oov5-try{ display:grid; gap:4px; } .oov5-try button{ display:grid; grid-template-columns:minmax(0,1fr) 24px; gap:4px; align-items:center; text-align:left; font:600 .8rem/1.3 var(--mono); font-variant-ligatures:none; padding:5px 8px; min-height:33px; border:1.5px solid var(--line); border-radius:8px; background:var(--paper); color:var(--ink); cursor:pointer; }
.oov5-try button b{ text-align:center; font:800 1rem/1 var(--body); } .oov5-try button.oov5-ok{ border-color:var(--ok); } .oov5-try button.oov5-ok b{ color:var(--ok); } .oov5-try button.oov5-no{ border-color:var(--pen); } .oov5-try button.oov5-no b{ color:var(--pen); } .oov5-try button.oov5-sel{ box-shadow:0 0 0 1.5px var(--fig-k); }
.oov5-pack{ border:1.6px dashed var(--graphite); border-radius:10px; padding:4px 6px 6px; } .oov5-pack p{ margin:0 0 4px; font:700 .76rem/1.2 var(--mono); color:var(--graphite); } .oov5-pack > div{ display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:5px; } .oov5-pack.oov5-p2 > div{ grid-template-columns:repeat(2, minmax(0,1fr)); }
.oov5-tile{ display:grid; justify-items:center; gap:1px; border:1.6px solid var(--line); border-radius:8px; background:var(--paper); color:var(--ink); padding:5px 2px; cursor:pointer; } .oov5-tile b{ font:700 .8rem/1.2 var(--mono); } .oov5-tile span{ font:600 .74rem/1.2 var(--body); color:var(--graphite); }
.oov5-tile.oov5-ok{ border-color:var(--ok); } .oov5-tile.oov5-no{ border-color:var(--pen); } .oov5-tile.oov5-sel{ box-shadow:0 0 0 2px var(--fig-k); }
.fig-stage .oov5-door{ width:26px; height:30px; margin:0; flex:none; } .oov5-hole{ fill:color-mix(in srgb, var(--ok) 30%, var(--paper)); stroke:var(--graphite); stroke-width:1.5; } .oov5-leaf{ fill:var(--paper-2); stroke:var(--graphite); stroke-width:1.5; stroke-linejoin:round; } .oov5-leaf.oov5-shut{ fill:color-mix(in srgb, var(--pen) 22%, var(--paper)); } .oov5-lock{ fill:none; stroke:var(--ink); stroke-width:1.6; }
.oov5-acc{ border:2px solid var(--graphite); border-radius:10px; background:var(--paper); padding:6px 8px 8px; } .oov5-acc > b{ font:800 .8rem/1.3 var(--body); color:var(--fig-k); }
.oov5-vault{ display:flex; align-items:center; gap:7px; border:1.6px solid var(--line); border-radius:8px; padding:4px 7px; margin:4px 0 6px; font:600 .76rem/1.2 var(--mono); } .oov5-vault strong{ margin-left:auto; font:800 1rem/1 var(--mono); color:var(--fig-k); } .oov5-vault.oov5-hit{ border-color:var(--pen); box-shadow:0 0 0 1.5px var(--pen); }
.oov5-gates{ display:grid; grid-template-columns:1fr 1fr; gap:6px; } .oov5-gates span{ display:grid; justify-items:center; gap:2px; border:1.6px solid var(--line); border-radius:8px; padding:4px 2px; font:600 .76rem/1.2 var(--mono); } .oov5-gates span.oov5-lit{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); }
.oov5-try.oov5-t2 button{ min-height:29px; padding:3px 8px; } .oov5-g2{ display:grid; gap:4px; } .oov5-g2 .oov5-tabs button{ min-height:28px; }
.oov5-yn{ display:grid; grid-template-columns:74px repeat(4, minmax(0,1fr)); gap:4px; align-items:center; } .oov5-yn i{ font:700 .74rem/1.15 var(--body); font-style:normal; text-align:center; color:var(--graphite); } .oov5-yn b{ font:700 .78rem/1.1 var(--mono); }
.oov5-yn button{ height:40px; border:1.5px solid var(--line); border-radius:8px; background:var(--paper); color:var(--ink); font:800 1rem/1 var(--mono); cursor:pointer; padding:0; } .oov5-yn button.oov5-ok{ border-color:var(--ok); color:var(--ok); } .oov5-yn button.oov5-no{ border-color:var(--pen); color:var(--pen); }
`;
  if (!document.getElementById('oov5-css')) { const s = document.createElement('style'); s.id = 'oov5-css'; s.textContent = CSS; document.head.appendChild(s); }
  const cx = (...a) => a.filter(Boolean).join(' ');
  const c = s => `<bdi dir="ltr"><code>${s}</code></bdi>`, L = s => `<span class="ltr">${s}</span>`;   // code and long English lines inside Arabic
  const Tabs = ({ list, i, set, label, off = [] }) => html`<div className="oov5-tabs" role="group" aria-label=${label}>${list.map((x, j) => html`<button key=${j} aria-pressed=${String(i === j)} disabled=${off.includes(j)} onClick=${() => set(j)}>${x}</button>`)}</div>`;
  const Seg = p => html`<div className="oov5-seg"><span>${p.label}</span><${Tabs} ...${p} /></div>`;
  const Code = ({ lines, on = [], bad = [], dim = [], ok = [] }) => html`<div className="oov5-code">${lines.map((l, j) => html`<div key=${j} className=${cx(on.includes(j) && 'oov5-on', bad.includes(j) && 'oov5-bad', dim.includes(j) && 'oov5-dim', ok.includes(j) && 'oov5-ok')}>${l}</div>`)}</div>`;
  const Screen = ({ out }) => html`<div className="oov5-scr"><small>Screen</small>${out.length ? out.map((x, j) => html`<div key=${j}>${x}</div>`) : ' '}</div>`;
  const Ver = ({ ok, t, msg }) => html`<div className=${cx('oov5-ver', ok ? 'oov5-ok' : 'oov5-no')}>${ok ? '✓ ' : '✗ '}${t}${msg && html`<span>${msg}</span>`}</div>`;
  const Frame = ({ en, ar, showAr, bar, children }) => html`<figure className="fig"><div className="fig-stage"><div className="oov5-w" dir="ltr">${children}</div></div><${Cap} en=${en} ar=${ar} showAr=${showAr} />${bar}</figure>`;
  function useRun(n, ms = 2200) {
    const [i, setI] = useState(calm() ? 1e6 : 0), [play, setPlay] = useState(!calm()), j = Math.min(i, n - 1);
    useEffect(() => { if (!play) return; if (j >= n - 1) { setPlay(false); return; } const t = setTimeout(() => setI(j + 1), ms); return () => clearTimeout(t); }, [j, play, n]);
    return [j, { go: k => { setPlay(false); setI(k); }, replay: () => { setI(0); setPlay(!calm()); }, reset: () => { setI(calm() ? 1e6 : 0); setPlay(!calm()); } }];
  }
  const RunBar = ({ n, i, ctl }) => html`<div className="fig-bar"><span className="oov5-n">Step ${i + 1} / ${n}</span><span className="grow"></span>
    <button className="fig-btn" onClick=${() => ctl.go(Math.max(0, i - 1))} disabled=${i === 0} aria-label="Previous step">‹ Back</button>
    <button className="fig-btn" onClick=${() => ctl.go(Math.min(n - 1, i + 1))} disabled=${i === n - 1} aria-label="Next step">Next ›</button>
    <button className="fig-btn" onClick=${ctl.replay}>↻ Replay</button></div>`;

  /* ── section 0: four modifiers, five places ── */
  const MOD = ['public', 'protected', 'default', 'private'], OPEN = { public: [1, 1, 1, 1, 1], protected: [1, 1, 1, 1, 0], default: [1, 1, 1, 0, 0], private: [1, 0, 0, 0, 0] };
  const MSG = { protected: 'x has protected access in A', default: 'x is not public in A; cannot be accessed from outside package', private: 'x has private access in A' };
  const WHERE = [['class A', 'inside itself'], ['class N', 'neighbour'], ['class C', 'child of A'], ['class D', 'child of A'], ['class S', 'stranger']];
  const WHO = [['The class itself', 'الـ class نفسه'], ['A neighbour in the same package', 'الجار اللي في نفس الـ package'], ['A child in the same package', 'الابن اللي في نفس الـ package'], ['A child in another package', 'الابن اللي في package تانية'], ['A stranger in another package', 'الغريب اللي في package تانية']];
  const Door = ({ open }) => html`<svg className="oov5-door" viewBox="0 0 26 30" aria-hidden="true"><rect x="2" y="2" width="22" height="26" rx="2" className="oov5-hole" /><path d=${open ? 'M2 2L11 6V30L2 28Z' : 'M2 2H24V28H2Z'} className=${open ? 'oov5-leaf' : 'oov5-leaf oov5-shut'} />${!open && html`<path d="M10 15v-2a3 3 0 0 1 6 0v2M9 15h8v6H9z" className="oov5-lock" />`}</svg>`;
  function Doors({ ar }) {
    const [m, setM] = useState(1), [w, setW] = useState(3), o = OPEN[MOD[m]], word = MOD[m] === 'default' ? 'int x;' : MOD[m] + ' int x;';
    const tile = j => html`<button key=${j} className=${cx('oov5-tile', o[j] ? 'oov5-ok' : 'oov5-no', w === j && 'oov5-sel')} aria-pressed=${String(w === j)} aria-label=${WHERE[j].join(', ') + (o[j] ? ': open' : ': closed')} onClick=${() => setW(j)}><${Door} open=${o[j]} /><b>${WHERE[j][0]}</b><span>${WHERE[j][1]}</span></button>`;
    const n = o.filter(Boolean).length;
    return html`<${Frame} showAr=${ar} en=${`${WHO[w][0]}: the door is <b>${o[w] ? 'open' : 'closed'}</b>.${o[w] ? '' : ` javac says <code>${MSG[MOD[m]]}</code>.`} <b>${MOD[m]}</b> opens ${n} of the 5 places.`} ar=${`${WHO[w][1]}: الباب <b>${o[w] ? 'مفتوح' : 'مقفول'}</b>.${o[w] ? '' : ` الـ compiler بيقول:${L(MSG[MOD[m]])}`} الـ <b>${MOD[m]}</b> بيفتح ${n} من الـ 5 أماكن.`}>
      <${Tabs} list=${MOD} i=${m} set=${setM} label="Access modifier" /><${Code} lines=${[word + '  // in class A']} on=${[0]} />
      <div className="oov5-pack"><p>package p1</p><div>${[0, 1, 2].map(tile)}</div></div><div className="oov5-pack oov5-p2"><p>package p2</p><div>${[3, 4].map(tile)}</div></div></${Frame}>`;
  }

  /* ── section 3: a private field behind two methods ── */
  const dbl = x => Number.isInteger(x) ? x + '.0' : String(x);
  function Gate({ ar }) {
    const [s, setS] = useState({ v: 50, out: [], k: -1 });
    const B = ['a.balance = 500;', 'a.add(30);', 'a.add(-10);', 'println(a.getBalance( ));'];
    const act = k => setS(p => k === 0 ? Object.assign({}, p, { k }) : k === 3 ? { v: p.v, k, out: p.out.concat(dbl(p.v)).slice(-2) } : { k, out: p.out, v: p.v + (k === 1 ? 30 : -10), old: p.v });
    const T = { '-1': ['balance is private. Class T can only use the two public methods. Tap a line of T.', 'الـ balance معمولة private. الـ class اللي بره ملوش غير الاتنين methods الـ public. اضغط على سطر.'],
      0: ['Refused: <code>balance has private access in Account</code>. The line does not compile, so the value is safe.', `اترفض:${L('balance has private access in Account')}السطر مش بيعمل compile، فالقيمة في أمان.`],
      1: [`add runs <b>inside</b> Account, so it may touch balance: ${dbl(s.old)} + 30 = <b>${dbl(s.v)}</b>.`, `الـ add شغالة <b>جوه</b> الـ class، فمسموح لها تغيّر القيمة:${L(`${dbl(s.old)} + 30 = ${dbl(s.v)}`)}`],
      2: [`${dbl(s.old)} - 10 = <b>${dbl(s.v)}</b>. The class itself changes its own data.`, `الـ class هو اللي بيغيّر بياناته بنفسه:${L(`${dbl(s.old)} - 10 = ${dbl(s.v)}`)}`],
      3: ['The getter <b>returns a copy of the value</b>. T can read it and still cannot touch the field.', 'الـ getter <b>بترجّع القيمة</b>. اللي بره قراها، ولسه مش قادر يلمس المتغير نفسه.'] }[s.k];
    return html`<${Frame} showAr=${ar} en=${T[0]} ar=${T[1]} bar=${html`<div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => setS({ v: 50, out: [], k: -1 })}>↻ Reset</button></div>`}>
      <div className="oov5-acc"><b>object a (class Account)</b><div className=${cx('oov5-vault', s.k === 0 && 'oov5-hit')}><${Door} open=${false} /><span>private double balance</span><strong>${dbl(s.v)}</strong></div>
        <div className="oov5-gates"><span className=${(s.k === 1 || s.k === 2) ? 'oov5-lit' : ''}><${Door} open=${true} />add(double x)</span><span className=${s.k === 3 ? 'oov5-lit' : ''}><${Door} open=${true} />getBalance( )</span></div></div>
      <div className="oov5-try oov5-t2">${B.map((x, j) => html`<button key=${j} className=${s.k === j ? (j ? 'oov5-ok' : 'oov5-no') : ''} onClick=${() => act(j)}><span>${x}</span><b>${s.k === j ? (j ? '✓' : '✗') : ''}</b></button>`)}</div>
      <${Screen} out=${s.out} /></${Frame}>`;
  }

  /* ── section 4: protected, through which object? ── */
  function ProtObj({ ar }) {
    const [p, setP] = useState(1), [e, setE] = useState(0), [o, setO] = useState(1), child = e === 0, ob = child ? o : 1, ok = p === 0 || (child && ob === 0);
    const lines = ['// p1.A: protected int x = 5;', p ? 'package p2;' : 'package p1;', p ? 'import p1.*;' : '// A is in p1 too', child ? 'class B extends A {' : 'class B {', ob ? '  A a = new A( );' : '  B b = new B( );', ob ? '  a.x = 9;' : '  b.x = 7;', '}'];
    const why = p === 0 ? ['Same package: any class may use a protected member through <b>any</b> object.', 'نفس الـ package: أي class يستخدم الـ protected مع <b>أي</b> object.'] : !child ? ['Another package and no <code>extends</code>: B is a stranger, so protected is closed.', `الـ package مختلفة ومفيش ${c('extends')}: الـ class ده غريب، والـ protected مقفول.`] : ob === 0 ? ['Another package, but B is a child and b is an object <b>of the child</b>. Open.', 'الـ package مختلفة، بس ده ابن، والـ object <b>من نوع الابن</b>. مفتوح.'] : ['B is a child, but the object is <b>of the parent</b>. In another package that is refused.', 'هو ابن فعلًا، بس الـ object <b>من نوع الأب</b>. في package تانية ده مرفوض.'];
    return html`<${Frame} showAr=${ar} en=${why[0]} ar=${why[1]}>
      <${Seg} label="B is in" list=${['p1', 'p2']} i=${p} set=${setP} /><${Seg} label="B extends A" list=${['yes', 'no']} i=${e} set=${setE} /><${Seg} label="object of" list=${['child B', 'parent A']} i=${ob} set=${setO} off=${child ? [] : [0]} />
      <${Code} lines=${lines} bad=${ok ? [] : [5]} ok=${ok ? [5] : []} /><${Ver} ok=${ok} t=${ok ? 'It compiles' : 'Compile error'} msg=${ok ? null : 'x has protected access in A'} /></${Frame}>`;
  }

  /* ── section 5: import gives the name, not the permission ── */
  function ImportTest({ ar }) {
    const [p, setP] = useState(1), [im, setIm] = useState(0), [k, setK] = useState(1), [d, setD] = useState(1);
    const same = p === 0, res = same ? 0 : im ? 1 : k ? 2 : d ? 3 : 0;
    const TX = [same ? ['Same package: no import and no public are needed. Default is enough.', 'نفس الـ package: مش محتاج import ولا public، الـ default كفاية.'] : ['Another package, and all three are there: import, public class, public method.', 'الـ package مختلفة، والتلاتة موجودين: الـ import والـ class الـ public والـ method الـ public.'],
      ['Without import, TestNew does not know the name Test at all.', `من غير import، الـ class التاني مش عارف مين ${c('Test')} أصلًا.`],
      ['The import is there, but Test is <b>default</b>: hidden outside p1. <b>import does not give permission.</b>', 'الـ import مكتوب، بس الـ class معمول <b>default</b> ومستخبي بره الـ package. <b>الـ import مش بيدّي إذن.</b>'],
      ['The class opened, but display( ) is still default. <b>Both</b> must be public.', `الـ class اتفتح، بس ${c('display( )')} لسه default. لازم <b>الاتنين</b> public.`]][res];
    const M = [null, 'cannot find symbol: class Test', 'cannot find symbol: class Test', 'display() is not public in Test; cannot be accessed from outside package'][res];
    const code = ['package p1;', (k ? '' : 'public ') + 'class Test {', (d ? '  ' : '  public ') + 'void display( ) ... }', same ? 'package p1;' : 'package p2;', im ? '// no import' : 'import p1.*;', 'Test obj = new Test( );', 'obj.display( );'];
    return html`<${Frame} showAr=${ar} en=${TX[0]} ar=${TX[1]}><div className="oov5-g2"><${Seg} label="TestNew in" list=${['p1', 'p2']} i=${p} set=${setP} /><${Seg} label="import" list=${['yes', 'no']} i=${im} set=${setIm} /><${Seg} label="class Test" list=${['public', 'default']} i=${k} set=${setK} /><${Seg} label="display( )" list=${['public', 'default']} i=${d} set=${setD} /></div>
      <${Code} lines=${code} bad=${res === 3 ? [6] : res ? [5] : []} /><${Ver} ok=${!res} t=${res ? 'Compile error' : 'Prints: Hello World!'} msg=${M} /></${Frame}>`;
  }

  /* ── section 7: the Y / N table from memory ── */
  const ROWS = ['public', 'protected', 'default', 'private'], KEY = ['YYYY', 'YYYN', 'YYNN', 'YNNN'], COLS = [['the', 'class'], ['the', 'package'], ['child,', 'outside'], ['others,', 'outside']];
  function YesNo({ ar }) {
    const [v, setV] = useState({}), [chk, setChk] = useState(false), n = Object.keys(v).length, good = Object.keys(v).filter(k => KEY[k[0]][k[1]] === v[k]).length;
    const cap = chk ? (good === 16 ? ['<b>16 / 16.</b> Each row stops one step earlier than the row above it.', '<b>16 من 16.</b> كل صف بيقف قبل اللي فوقه بخطوة.'] : [`${good} right. Red cells show the correct letter. public Y Y Y Y, then each row loses one Y.`, `عندك ${good} صح، والأحمر مكتوب فيه الصح. الـ public كلها Y، وكل صف بعده بيخسر واحدة.`]) : ['Tap a cell: Y, then N. Fill the table from memory, then check it. "Outside" means in another package.', 'اضغط على الخانة: مرة Y ومرة N. املا الجدول من دماغك وبعدها صحّح. كلمة outside معناها في package تانية.'];
    return html`<${Frame} showAr=${ar} en=${cap[0]} ar=${cap[1]} bar=${html`<div className="fig-bar"><span className="oov5-n">${n} / 16</span><span className="grow"></span><button className="fig-btn" onClick=${() => setChk(true)} disabled=${!n}>Check</button><button className="fig-btn" onClick=${() => { const a = {}; KEY.forEach((r, i) => [...r].forEach((x, j) => { a[i + '' + j] = x; })); setV(a); setChk(true); }}>Show all</button><button className="fig-btn" onClick=${() => { setV({}); setChk(false); }}>↻ Reset</button></div>`}>
      <div className="oov5-yn"><i></i>${COLS.map((x, j) => html`<i key=${j}>${x[0]}<br />${x[1]}</i>`)}${ROWS.map((r, i) => [html`<b key=${r}>${r}</b>`, ...[0, 1, 2, 3].map(j => { const k = i + '' + j, bad = chk && v[k] !== KEY[i][j]; return html`<button key=${k} aria-label=${r + ', ' + COLS[j].join(' ') + ': ' + (v[k] || 'empty')} className=${chk ? (bad ? 'oov5-no' : 'oov5-ok') : ''} onClick=${() => { setChk(false); setV(Object.assign({}, v, { [k]: v[k] === 'Y' ? 'N' : 'Y' })); }}>${chk ? KEY[i][j] : v[k] || '?'}</button>`; })])}</div></${Frame}>`;
  }

  /* ── section 8: which word may stand here? ── */
  const TG = [['class', w => `${w}class Person{ }`], ['attribute', w => `${w}int x = 5;`], ['method', w => w === 'abstract ' ? 'abstract void show( );' : `${w}void show( ) { }`], ['constructor', w => `${w}Person( ) { }`]];
  const WD = ['public', 'protected', 'private', '', 'final', 'static', 'abstract'];
  const YES = ['1001101', '1111110', '1111111', '11D1000'];
  const REASON = {
    '0public': ['A public class is seen everywhere.', 'الـ class الـ public بيتشاف من أي مكان.'], '0protected': ['protected means visible in the <b>enclosing class</b> and its subclasses. A top level class has no enclosing class.', 'الـ protected معناها يتشاف جوه <b>الـ class اللي حواليه</b> وأبناءه، وده مفيش حواليه حاجة.'], '0private': ['private means visible only in the <b>enclosing class</b>, and there is none.', 'الـ private معناها يتشاف جوه <b>الـ class اللي حواليه</b> بس، وده مفيش حواليه حاجة.'], '0': ['No word = default: seen in its own package.', 'من غير أي كلمة يعني default: يتشاف في نفس الـ package.'], '0final': ['It compiles, but nobody can inherit from it.', 'بيعمل compile، بس محدش يقدر يورث منه.'], '0static': ['static is given to methods and attributes only.', 'الـ static للـ methods والـ attributes بس.'], '0abstract': ['It compiles, but no object can be created from it.', 'بيعمل compile، بس مينفعش تعمل منه object.'],
    '1abstract': ['abstract is for methods and classes. An attribute has no body to leave out.', 'الـ abstract للـ methods والـ classes. الـ attribute ملوش body أصلًا.'], '1final': ['A constant: it has its value on the same line.', 'ده ثابت: واخد قيمته في نفس السطر.'], '2abstract': ['Allowed only inside an abstract class, and without a body.', 'مسموح جوه abstract class بس، ومن غير body.'],
    '3private': ['<b>Exam answer: a constructor cannot be private.</b> Real Java accepts the line, but no other class can create or extend Person ‡.', '<b>إجابة الامتحان: الـ constructor مينفعش يبقى private.</b> لغة Java نفسها بتقبل السطر، بس محدش بره هيعرف يعمل object أو يورث ‡.'], '3final': ['A constructor is never overridden, so final has no meaning here.', 'الـ constructor أصلًا مش بيتعمله override، فالـ final ملهاش معنى هنا.'], '3static': ['A constructor builds an object, so it cannot be static.', 'الـ constructor بيبني object، فمينفعش يبقى static.'], '3abstract': ['abstract means "the child writes the body". A constructor is not inherited.', 'الـ abstract معناها إن الابن يكتب الـ body، والـ constructor مش بيتورث.'] };
  function WordTest({ ar }) {
    const [t, setT] = useState(0), [seen, setSeen] = useState({}), [k, setK] = useState(null), y = k == null ? null : YES[t][k], w = k == null ? '' : WD[k];
    const R = k == null ? ['Guess first, then tap a line to compile it.', 'خمّن الأول، وبعدها اضغط على السطر عشان تعمله compile.'] : REASON[t + w] || ['It compiles.', 'السطر بيعمل compile.'], bad = y === '0' ? [` javac: <code>modifier ${w} not allowed here</code>.`, L(`modifier ${w} not allowed here`)] : ['', ''];
    return html`<${Frame} showAr=${ar} en=${R[0] + bad[0]} ar=${R[1] + bad[1]}><${Tabs} list=${TG.map(x => x[0])} i=${t} set=${j => { setT(j); setK(null); }} label="Written before" />
      <div className="oov5-try">${WD.map((x, j) => { const s = seen[t + '-' + j], r = YES[t][j]; return html`<button key=${j} className=${cx(s && (r === '1' ? 'oov5-ok' : 'oov5-no'), k === j && 'oov5-sel')} onClick=${() => { setK(j); setSeen(Object.assign({}, seen, { [t + '-' + j]: 1 })); }}><span>${TG[t][1](x ? x + ' ' : '')}</span><b>${s ? (r === '1' ? '✓' : r === 'D' ? '‡' : '✗') : '?'}</b></button>`; })}</div></${Frame}>`;
  }

  /* ── section 10: new Student( ), step by step ── */
  const NS = ['public Human( )', '{ name = "Tom"; age = 20; }', 'void Student( )', '{ name="Emily"; Level="one"; }', '// in main:', 'Student s1 = new Student( );', 'System.out.println(s1.name);', 'System.out.println(s1.Level);', 'System.out.println(s1.age);'];
  const NSS = [
    { on: [5], f: ['null', 'null', '0.0'], o: [], en: 'A Student object is made. Every attribute starts with its default value.', ar: 'اتعمل object جديد، وكل attribute بدأ بالقيمة الافتراضية.' },
    { on: [5, 0], f: ['null', 'null', '0.0'], o: [], en: "No Student constructor is written, so Java's ready one runs, and <b>it calls Human( ) first</b>.", ar: 'مفيش constructor مكتوب للابن، فالجاهز بتاع Java اشتغل، و<b>نده constructor الأب الأول</b>.' },
    { on: [1], f: ['Tom', 'null', '20.0'], o: [], chg: [0, 2], en: 'Human( ) stores Tom and 20. age is double, so it holds 20.0.', ar: 'الأب خزّن Tom و 20، والـ age نوعها double فبقت <bdi dir="ltr">20.0</bdi>.' },
    { on: [], dim: [2, 3], f: ['Tom', 'null', '20.0'], o: [], en: '<code>void Student( )</code> has a return type: it is a <b>regular method</b>. Nobody calls it, so Emily and one are never stored.', ar: `السطر ${c('void Student( )')} فيه void، فده <b>method عادية</b>. محدش نداها، فـ Emily و one عمرهم ما اتخزنوا.` },
    { on: [6], dim: [2, 3], f: ['Tom', 'null', '20.0'], o: ['Tom'], en: 'name was set by the parent.', ar: 'الـ name خدت قيمتها من الأب.' },
    { on: [7], dim: [2, 3], f: ['Tom', 'null', '20.0'], o: ['Tom', 'null'], en: 'Nobody gave Level a value, and an empty String attribute prints <b>null</b>.', ar: 'محدش إدّى الـ Level قيمة، والـ String الفاضي بيطبع <b>null</b>.' },
    { on: [8], dim: [2, 3], f: ['Tom', 'null', '20.0'], o: ['Tom', 'null', '20.0'], en: 'A double prints with .0. (In the sheet each line also prints a label, "Name = " and so on.)', ar: 'الـ double بيتطبع ومعاه <bdi dir="ltr">.0</bdi>. وفي الـ sheet كل سطر قبله كلمة زي <bdi dir="ltr">"Name = "</bdi>.' }];
  function NewStudent({ ar }) {
    const [i, ctl] = useRun(NSS.length, 2600), s = NSS[i];
    return html`<${Frame} showAr=${ar} en=${s.en} ar=${s.ar} bar=${html`<${RunBar} n=${NSS.length} i=${i} ctl=${ctl} />`}><${Code} lines=${NS} on=${s.on} dim=${s.dim} />
      <div className="oov5-two"><div className="oov5-obj"><b>object s1</b>${['name', 'Level', 'age'].map((x, j) => html`<i key=${x} className=${(s.chg || []).includes(j) ? 'oov5-chg' : ''}>${x} = ${s.f[j]}</i>`)}</div><${Screen} out=${s.o} /></div></${Frame}>`;
  }

  /* ── section 9: find the three errors ── */
  const FX = [['package Pack1;'], ['public class Employee'], ['{ String name;', '{ public String name;', 'name is <b>default</b>: seen only in Pack1, and Manager is in Pack2.', 'الـ name معمولة <b>default</b>، يعني جوه Pack1 بس، والابن في Pack2.'], ['  private double salary;', '  public double salary;', 'salary is <b>private</b>, and another class prints it.', 'الـ salary معمولة <b>private</b>، و class تاني بيطبعها.'], ['  public Employee( )', 0, 'Fine: the child in Pack2 must be able to call it, and it is public.', 'سليم: الابن في Pack2 لازم يقدر ينده الـ constructor، وهو public.'], ['  { name="Mona"; salary=3000; }'], ['}'],
    ['package Pack2;  // 2nd file'], ['import Pack1.*;', 0, 'Fine: the same letters as the package, Pack1.', 'سليم: نفس الحروف بالظبط، Pack1.'], ['private class Manager', 'class Manager', 'A class cannot be <b>private</b>.', 'الـ class مينفعش يبقى <b>private</b>.'], ['  extends Employee', 0, 'Fine: Employee is public, so it can be inherited from any package.', 'سليم: الأب public، فيتورث من أي package.'], ['{ public int team;'], ['  Manager( ) { team = 5; }', 0, 'Fine: a default constructor. main is in the same class.', 'سليم: constructor معمول default، والـ main في نفس الـ class.'], ['  // main prints m.name,'], ['  // m.salary, m.team }']];
  function FindErr({ ar }) {
    const [got, setGot] = useState([]), [last, setLast] = useState(-1), all = [2, 3, 9], n = got.filter(j => all.includes(j)).length, z = FX[last];
    const end = n === 3 && all.includes(last), cap = last < 0 ? ['Employee and Manager are in <b>different packages</b>. Tap the three lines that must change.', 'الـ class الأب والابن في <b>packages مختلفة</b>. اضغط على التلات سطور اللي لازم يتغيروا.'] : z[2] ? [z[2] + (end ? ' All three are fixed: it prints Mona, 3000.0, 5.' : ''), z[3] + (end ? ` كده التلاتة اتصلحوا، والناتج:${L('Mona, 3000.0, 5')}` : '')] : ['This line is fine.', 'السطر ده سليم.'];
    return html`<${Frame} showAr=${ar} en=${cap[0]} ar=${cap[1]} bar=${html`<div className="fig-bar"><span className="oov5-n">${n} / 3 fixed</span><span className="grow"></span><button className="fig-btn" onClick=${() => { setGot(all); setLast(9); }}>Show all</button><button className="fig-btn" onClick=${() => { setGot([]); setLast(-1); }}>↻ Reset</button></div>`}>
      <div className="oov5-lines">${FX.map((x, j) => html`<button key=${j} className=${got.includes(j) ? (x[1] ? 'oov5-ok' : 'oov5-no') : ''} aria-label=${'Line ' + (j + 1) + ': ' + x[0]} onClick=${() => { if (!got.includes(j)) setGot(got.concat(j)); setLast(j); }}>${got.includes(j) && x[1] ? x[1] : x[0]}</button>`)}</div></${Frame}>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'oo-doors': Doors, 'oo-gate': Gate, 'oo-protobj': ProtObj, 'oo-import': ImportTest, 'oo-ynquiz': YesNo, 'oo-wordtest': WordTest, 'oo-finderr': FindErr, 'oo-newstudent': NewStudent });
})();

/* ── part L6 ── */
// Object Oriented Programming visuals, Lecture 6: one static salary against two, counting objects, the order of UseStatic, final on an attribute / method / class, the 16 parent x child access
// combinations, overriding or overloading or error, the abstract contract, and early against late binding (type of the variable, type of the object).
// Every verdict and message was checked with javac, every output with java.
(function () {
  const { useState, useEffect } = React;
  const { html, Cap, calm } = window.FIGKIT;
  const CSS = `
.oov6-w{ max-width:440px; margin:0 auto; color:var(--ink); display:grid; gap:8px; }
.oov6-w > *{ min-width:0; }
.oov6-tabs{ display:flex; gap:4px; }
.oov6-tabs button{ flex:1 1 auto; min-width:0; font:700 .78rem/1.15 var(--body); min-height:36px; padding:4px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.oov6-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; } .oov6-tabs button:disabled{ opacity:.4; cursor:default; }
.oov6-seg{ display:grid; grid-template-columns:104px minmax(0,1fr); gap:6px; align-items:center; font:600 .78rem/1.2 var(--body); } .oov6-seg .oov6-tabs button{ min-height:31px; }
.oov6-code{ margin:0; font:500 .8rem/1.48 var(--mono); font-variant-ligatures:none; background:var(--paper); border:1.5px solid var(--line); border-radius:8px; padding:5px 0; white-space:pre; overflow:hidden; }
.oov6-code > div{ padding:0 7px; border-left:4px solid transparent; min-height:1.48em; }
.oov6-code > div.oov6-on{ background:color-mix(in srgb, var(--fig-k) 22%, var(--paper)); border-color:var(--fig-k); font-weight:700; }
.oov6-code > div.oov6-bad{ background:color-mix(in srgb, var(--pen) 16%, var(--paper)); border-color:var(--pen); } .oov6-code > div.oov6-dim{ opacity:.45; } .oov6-code > div.oov6-ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 14%, var(--paper)); }
.oov6-scr{ border:1.5px solid var(--graphite); border-radius:8px; background:var(--paper); padding:5px 9px; font:600 .82rem/1.4 var(--mono); min-height:48px; overflow-wrap:anywhere; }
.oov6-scr small{ display:block; font:700 .75rem/1.25 var(--body); color:var(--graphite); }
.oov6-ver{ border-radius:8px; border:2px solid var(--line); background:var(--paper); padding:6px 9px; font:700 .84rem/1.3 var(--body); } .oov6-ver.oov6-ok{ border-color:var(--ok); } .oov6-ver.oov6-no{ border-color:var(--pen); }
.oov6-ver span{ display:block; font:600 .76rem/1.35 var(--mono); overflow-wrap:anywhere; }
.oov6-n{ font:600 .78rem/1 var(--body); color:var(--graphite); font-variant-numeric:tabular-nums; }
.oov6-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.oov6-obj{ border:1.8px solid var(--graphite); border-radius:9px; background:var(--paper); padding:5px 7px 7px; font:600 .78rem/1.35 var(--mono); min-width:0; } .oov6-obj > b{ display:block; font:800 .78rem/1.3 var(--body); color:var(--fig-k); }
.oov6-obj.oov6-ghost{ border-style:dashed; opacity:.5; } .oov6-obj.oov6-hot{ border-color:var(--fig-k); box-shadow:0 0 0 1.5px var(--fig-k); }
.oov6-obj i{ font-style:normal; display:block; border-radius:5px; padding:1px 4px; } .oov6-obj i.oov6-chg{ background:color-mix(in srgb, var(--fig-k) 24%, var(--paper)); }
.oov6-lines{ display:grid; gap:2px; } .oov6-lines button{ display:block; width:100%; text-align:left; font:500 .8rem/1.3 var(--mono); font-variant-ligatures:none; white-space:pre; overflow:hidden; padding:1px 7px; min-height:20px; border:1.2px solid transparent; border-left:4px solid var(--line); border-radius:5px; background:var(--paper); color:var(--ink); cursor:pointer; }
.oov6-lines button.oov6-ok{ border-color:var(--ok); font-weight:700; } .oov6-lines button.oov6-no{ border-color:var(--graphite); opacity:.75; }
.oov6-try{ display:grid; gap:4px; } .oov6-try button{ display:grid; grid-template-columns:minmax(0,1fr) 24px; gap:4px; align-items:center; text-align:left; font:600 .8rem/1.3 var(--mono); font-variant-ligatures:none; padding:5px 8px; min-height:33px; border:1.5px solid var(--line); border-radius:8px; background:var(--paper); color:var(--ink); cursor:pointer; }
.oov6-try button b{ text-align:center; font:800 1rem/1 var(--body); } .oov6-try button.oov6-ok{ border-color:var(--ok); } .oov6-try button.oov6-ok b{ color:var(--ok); } .oov6-try button.oov6-no{ border-color:var(--pen); } .oov6-try button.oov6-no b{ color:var(--pen); } .oov6-try button.oov6-sel{ box-shadow:0 0 0 1.5px var(--fig-k); }
.oov6-cls{ border:2px solid var(--fig-k); border-radius:9px; background:color-mix(in srgb, var(--fig-k) 9%, var(--paper)); padding:5px 8px; font:600 .8rem/1.35 var(--mono); } .oov6-cls > b{ display:block; font:800 .78rem/1.3 var(--body); color:var(--fig-k); } .oov6-cls strong{ float:right; font:800 1rem/1.2 var(--mono); }
.oov6-cls.oov6-hot{ box-shadow:0 0 0 2px var(--fig-k); }
.oov6-row{ display:grid; grid-template-columns:repeat(5, minmax(0,1fr)); gap:5px; min-height:52px; } .oov6-row .oov6-obj{ padding:4px 3px; text-align:center; }
.oov6-m16{ display:grid; grid-template-columns:74px repeat(4, minmax(0,1fr)); gap:4px; align-items:center; } .oov6-m16 i{ font:700 .74rem/1.15 var(--body); font-style:normal; text-align:center; color:var(--graphite); letter-spacing:-.01em; } .oov6-m16 b{ font:700 .78rem/1.1 var(--mono); }
.oov6-m16 button{ height:42px; border:1.5px solid var(--line); border-radius:8px; background:var(--paper); color:var(--ink); font:800 1rem/1 var(--body); cursor:pointer; padding:0; } .oov6-m16 button.oov6-ok{ border-color:var(--ok); color:var(--ok); } .oov6-m16 button.oov6-no{ border-color:var(--pen); color:var(--pen); } .oov6-m16 button.oov6-sel{ box-shadow:0 0 0 2px var(--fig-k); }
.oov6-lab{ margin:0; font:700 .78rem/1.2 var(--body); color:var(--graphite); text-align:center; }
.oov6-pair{ display:grid; gap:6px; } .oov6-pair > div{ border:1.6px solid var(--line); border-radius:9px; background:var(--paper); padding:6px 9px; font:600 .8rem/1.4 var(--mono); font-variant-ligatures:none; } .oov6-pair small{ display:block; font:700 .75rem/1.3 var(--body); color:var(--graphite); }
.oov6-steps{ display:grid; gap:6px; } .oov6-steps > div{ border:1.6px solid var(--line); border-left:5px solid var(--fig-k); border-radius:8px; background:var(--paper); padding:5px 9px; font:600 .8rem/1.35 var(--body); } .oov6-steps b{ color:var(--fig-k); }
`;
  if (!document.getElementById('oov6-css')) { const s = document.createElement('style'); s.id = 'oov6-css'; s.textContent = CSS; document.head.appendChild(s); }
  const cx = (...a) => a.filter(Boolean).join(' ');
  const c = s => `<bdi dir="ltr"><code>${s}</code></bdi>`, L = s => `<span class="ltr">${s}</span>`;   // code and long English lines inside Arabic
  const Tabs = ({ list, i, set, label, off = [] }) => html`<div className="oov6-tabs" role="group" aria-label=${label}>${list.map((x, j) => html`<button key=${j} aria-pressed=${String(i === j)} disabled=${off.includes(j)} onClick=${() => set(j)}>${x}</button>`)}</div>`;
  const Seg = p => html`<div className="oov6-seg"><span>${p.label}</span><${Tabs} ...${p} /></div>`;
  const Code = ({ lines, on = [], bad = [], dim = [], ok = [] }) => html`<div className="oov6-code">${lines.map((l, j) => html`<div key=${j} className=${cx(on.includes(j) && 'oov6-on', bad.includes(j) && 'oov6-bad', dim.includes(j) && 'oov6-dim', ok.includes(j) && 'oov6-ok')}>${l}</div>`)}</div>`;
  const Screen = ({ out }) => html`<div className="oov6-scr"><small>Screen</small>${out.length ? out.map((x, j) => html`<div key=${j}>${x}</div>`) : ' '}</div>`;
  const Ver = ({ ok, t, msg }) => html`<div className=${cx('oov6-ver', ok ? 'oov6-ok' : 'oov6-no')}>${ok ? '✓ ' : '✗ '}${t}${msg && html`<span>${msg}</span>`}</div>`;
  const Frame = ({ en, ar, showAr, bar, children }) => html`<figure className="fig"><div className="fig-stage"><div className="oov6-w" dir="ltr">${children}</div></div><${Cap} en=${en} ar=${ar} showAr=${showAr} />${bar}</figure>`;
  function useRun(n, ms = 2200) {
    const [i, setI] = useState(calm() ? 1e6 : 0), [play, setPlay] = useState(!calm()), j = Math.min(i, n - 1);
    useEffect(() => { if (!play) return; if (j >= n - 1) { setPlay(false); return; } const t = setTimeout(() => setI(j + 1), ms); return () => clearTimeout(t); }, [j, play, n]);
    return [j, { go: k => { setPlay(false); setI(k); }, replay: () => { setI(0); setPlay(!calm()); }, reset: () => { setI(calm() ? 1e6 : 0); setPlay(!calm()); } }];
  }
  const RunBar = ({ n, i, ctl }) => html`<div className="fig-bar"><span className="oov6-n">Step ${i + 1} / ${n}</span><span className="grow"></span>
    <button className="fig-btn" onClick=${() => ctl.go(Math.max(0, i - 1))} disabled=${i === 0} aria-label="Previous step">‹ Back</button>
    <button className="fig-btn" onClick=${() => ctl.go(Math.min(n - 1, i + 1))} disabled=${i === n - 1} aria-label="Next step">Next ›</button>
    <button className="fig-btn" onClick=${ctl.replay}>↻ Replay</button></div>`;

  /* ── section 2: the salary example, static and not static ── */
  const dbl = x => x == null ? '' : x + '.0';
  function Salary({ ar }) {
    const [k, setK] = useState(0), st = k === 0, S = [
      { on: [0], en: st ? 'salary is <b>static</b>: it lives once, with the class, even before any object.' : 'Without static, the class only says "every object has a salary".', ar: st ? 'الـ salary معمولة <b>static</b>: موجودة مرة واحدة مع الـ class، حتى قبل أي object.' : 'من غير static، الـ class بيقول بس إن كل object ليه salary.', c1: null, c2: null, s: 0 },
      { on: [1, 2], o1: 1, en: st ? 'c1.salary = 1000 writes in the <b>shared</b> place.' : 'c1 stores 1000 in <b>its own</b> salary.', ar: st ? 'الـ c1 كتب 1000 في المكان <b>المشترك</b>.' : 'الـ c1 خزّن 1000 في الـ salary <b>بتاعته هو</b>.', c1: 1000, c2: null, s: 1000 },
      { on: [3], o1: 1, o2: 1, en: st ? 'c2 is new, but <b>no copy</b> of salary is made. c2.salary is already 1000.0.' : 'c2 gets a salary of its own, and it starts at 0.0.', ar: st ? 'الـ c2 جديد، بس <b>مفيش نسخة</b> جديدة من الـ salary. هو شايف <bdi dir="ltr">1000.0</bdi> من الأول.' : 'الـ c2 خد salary خاصة بيه، وبدأت بـ <bdi dir="ltr">0.0</bdi>.', c1: 1000, c2: 0, s: 1000 },
      { on: [4], o1: 1, o2: 1, en: st ? 'c2.salary = 2000 <b>replaces</b> the 1000. There is only one place.' : 'c2 changes only its own value.', ar: st ? 'الـ 2000 <b>مسحت</b> الـ 1000، لأن المكان واحد.' : 'الـ c2 غيّر القيمة بتاعته بس.', c1: 1000, c2: 2000, s: 2000 },
      { on: [5, 6], o1: 1, o2: 1, out: st ? ['2000.0', '2000.0'] : ['1000.0', '2000.0'], en: st ? 'Both print the <b>last value stored</b>.' : 'Two places, two values.', ar: st ? 'الاتنين طبعوا <b>آخر قيمة اتخزنت</b>.' : 'مكانين يعني قيمتين.', c1: 1000, c2: 2000, s: 2000 }];
    const [i, ctl] = useRun(S.length, 2400), s = S[i], box = (n, on, v) => html`<div className=${cx('oov6-obj', !on && 'oov6-ghost')}><b>object ${n}</b>${!on ? 'not created' : st ? html`<i>salary ↑ shared</i>` : html`<i className="oov6-chg">salary = ${dbl(v)}</i>`}</div>`;
    return html`<${Frame} showAr=${ar} en=${s.en} ar=${s.ar} bar=${html`<${RunBar} n=${S.length} i=${i} ctl=${ctl} />`}><${Tabs} list=${['static', 'without static']} i=${k} set=${j => { setK(j); ctl.reset(); }} label="The word static" />
      <${Code} lines=${[`public ${st ? 'static ' : ''}double salary;`, 'Customer c1 = new Customer( );', 'c1.salary = 1000;', 'Customer c2 = new Customer( );', 'c2.salary = 2000;', 'println(c1.salary);', 'println(c2.salary);']} on=${s.on} />
      ${st && html`<div className=${cx('oov6-cls', (i === 1 || i === 3) && 'oov6-hot')}><strong>${dbl(s.s)}</strong><b>class Customer</b>static salary</div>`}
      <div className="oov6-two">${box('c1', s.o1, s.c1)}${box('c2', s.o2, s.c2)}</div><${Screen} out=${s.out || []} /></${Frame}>`;
  }

  /* ── section 2: count the objects ── */
  function Counter({ ar }) {
    const [n, setN] = useState(0), [k, setK] = useState(0), st = k === 0;
    const cap = n === 0 ? ['Press the button: every new Student( ) runs <code>count++; id++;</code>', `اضغط على الزرار: كل object جديد بينفذ ${c('count++; id++;')}`] : st ? [`${n} object${n > 1 ? 's' : ''}: the one shared count is <b>${n}</b>. Each id started at 0 and was increased once: <b>1</b>.`, `عندك ${n} objects: الـ count المشتركة بقت <b>${n}</b>. وكل id بدأت من صفر وزادت مرة واحدة: <b>1</b>.`] : [`Without static each object has its own count, so every count is <b>1</b>. It cannot count the objects.`, 'من غير static كل object ليه count خاصة، فكلهم <b>1</b>. كده مش هتعرف عدد الـ objects.'];
    return html`<${Frame} showAr=${ar} en=${cap[0]} ar=${cap[1]} bar=${html`<div className="fig-bar"><button className="fig-btn solid" disabled=${n >= 5} onClick=${() => setN(n + 1)}>new Student( )</button><span className="grow"></span><button className="fig-btn" onClick=${() => setN(0)}>↻ Reset</button></div>`}>
      <${Tabs} list=${['static int count', 'int count']} i=${k} set=${setK} label="How count is declared" />
      <${Code} lines=${[(st ? 'static ' : '') + 'int count = 0;', 'int id = 0;', 'Student( )', '{ count++; id++; }']} on=${n ? [3] : []} />
      ${st && html`<div className=${cx('oov6-cls', n && 'oov6-hot')}><strong>${n}</strong><b>class Student</b>static count</div>`}
      <div className="oov6-row">${[1, 2, 3, 4, 5].map(j => html`<div key=${j} className=${cx('oov6-obj', j > n && 'oov6-ghost')}><b>${j}</b>${j > n ? '...' : html`<i>id 1</i>${!st && html`<i className="oov6-chg">cnt 1</i>`}`}</div>`)}</div></${Frame}>`;
  }

  /* ── section 3: the order of UseStatic ── */
  const US = ['static int a = 3;', 'static int b;', 'static void meth(int x)', '{ ... prints x, a, b ... }', 'static', '{ println("Static block ...");', '  b = a * 4; }', 'public static void main( ... )', '{ meth(42); }'];
  const USS = [
    { on: [0, 1], a: 3, b: 0, o: [], en: 'The class is loaded. a is set to 3, and b holds its default 0.', ar: 'الـ class اتحمّل: الـ a بقت 3، والـ b فيها القيمة الافتراضية صفر.' },
    { on: [4, 5], a: 3, b: 0, o: ['Static block initialized.'], en: 'The <b>static block</b> runs by itself, <b>before main</b>, and prints its message.', ar: 'الـ <b>static block</b> اشتغل لوحده <b>قبل الـ main</b>، وطبع رسالته.' },
    { on: [6], a: 3, b: 12, o: ['Static block initialized.'], en: 'b = 3 * 4 = <b>12</b>. The block runs exactly once.', ar: 'الـ b بقت <b>12</b>، والـ block بيتنفذ مرة واحدة بس.' },
    { on: [7, 8], a: 3, b: 12, o: ['Static block initialized.'], en: 'Only now main starts, and calls meth(42) without any object.', ar: `دلوقتي بس الـ main بدأت، وندهت ${c('meth(42)')} من غير أي object.` },
    { on: [2, 3], a: 3, b: 12, o: ['Static block initialized.', 'x = 42', 'a = 3', 'b = 12'], en: 'meth prints x, a and b. Four lines in total.', ar: 'الـ meth طبعت التلات قيم. المجموع أربع سطور.' }];
  function StaticOrder({ ar }) {
    const [i, ctl] = useRun(USS.length, 2500), s = USS[i];
    return html`<${Frame} showAr=${ar} en=${s.en} ar=${s.ar} bar=${html`<${RunBar} n=${USS.length} i=${i} ctl=${ctl} />`}><${Code} lines=${US} on=${s.on} /><div className="oov6-cls"><b>class UseStatic, shared</b>a = ${s.a}, b = ${s.b}</div><${Screen} out=${s.o} /></${Frame}>`;
  }

  /* ── section 5: final on an attribute, a method, a class ── */
  const FN = [
    { t: 'attribute', head: null, L: [['final int x = 100;', 1, 'It has its value: a constant.', 'خدت قيمتها: بقت ثابت.'], ['final int x;', 0, 'Exam answer: a compilation error, because a final attribute must be initialized. (Real Java also accepts a value given in every constructor ‡.)', 'إجابة الامتحان: compilation error، لأن الـ final لازم تاخد قيمة. (لغة Java بتقبل كمان إن كل constructor يدّيها قيمة ‡.)', 'variable x not initialized in the default constructor'], ['x = 50;   // x is final', 0, 'A constant cannot be modified.', 'الثابت مينفعش يتغير.', 'cannot assign a value to final variable x'], ['int y = x + 1;', 1, 'Reading a constant is always fine.', 'قراية الثابت عادي جدًا.']] },
    { t: 'method', head: 'class A: final void meth( )', L: [['void meth( ) { }', 0, 'Same name, same parameters: overriding. final forbids it.', 'نفس الاسم ونفس الـ parameters، يعني override، والـ final بتمنعه.', 'overridden method is final'], ['final void meth( ) { }', 0, 'Writing final again does not help. It is still overriding.', 'كتابة final تاني مش بتفرق، ده لسه override.', 'overridden method is final'], ['void meth(int i) { }', 1, 'Different parameters: overloading. Allowed.', 'الـ parameters مختلفة، يعني overloading. مسموح.'], ['final void meth(int i) { }', 1, 'Overloading by a final method is allowed too.', 'الـ overloading بـ final method كمان مسموح.']] },
    { t: 'class', head: 'final class A { }', L: [['A a = new A( );', 1, 'A final class still makes objects.', 'الـ final class بتعمل منه objects عادي.'], ['class B extends A { }', 0, 'A final class can not be inherited.', 'الـ final class مش بيتورث.', 'cannot inherit from final A'], ['abstract final class C { }', 0, 'abstract needs children, final forbids them.', 'الـ abstract محتاج أبناء، والـ final بيمنعهم.', 'illegal combination of modifiers: abstract and final']] }];
  function Final({ ar }) {
    const [t, setT] = useState(0), [seen, setSeen] = useState({}), [k, setK] = useState(null), F = FN[t], r = k == null ? null : F.L[k];
    return html`<${Frame} showAr=${ar} en=${r ? r[2] : 'Guess first: does the line compile? Then tap it.'} ar=${r ? r[3] : 'خمّن الأول: السطر بيعمل compile؟ وبعدها اضغط عليه.'}><${Tabs} list=${FN.map(x => 'final ' + x.t)} i=${t} set=${j => { setT(j); setK(null); }} label="final on" />
      ${F.head && html`<${Code} lines=${[F.head, ...(t === 1 ? ['class B extends A adds:'] : [])]} on=${[0]} />`}
      <div className="oov6-try">${F.L.map((x, j) => { const s = seen[t + '-' + j]; return html`<button key=${j} className=${cx(s && (x[1] ? 'oov6-ok' : 'oov6-no'), k === j && 'oov6-sel')} onClick=${() => { setK(j); setSeen(Object.assign({}, seen, { [t + '-' + j]: 1 })); }}><span>${x[0]}</span><b>${s ? (x[1] ? '✓' : '✗') : '?'}</b></button>`; })}</div>
      ${r ? html`<${Ver} ok=${!!r[1]} t=${r[1] ? 'It compiles' : 'Compile error'} msg=${r[4]} />` : html`<p className="oov6-lab">...</p>`}</${Frame}>`;
  }

  /* ── section 6: 16 combinations ── */
  const LV = ['private', 'default', 'protected', 'public'];
  function Override16({ ar }) {
    const [seen, setSeen] = useState({}), [k, setK] = useState(null), n = Object.keys(seen).length, ok = (p, h) => p === 0 || h >= p;
    let cap = ['Rows: the method in the <b>parent</b>. Columns: the same method in the <b>child</b>. Guess, then tap.', 'الصفوف: الـ method في <b>الأب</b>. الأعمدة: نفس الـ method في <b>الابن</b>. خمّن واضغط.'];
    if (k) { const [p, h] = k; cap = p === 0 ? ['The slide\'s rule: private can be overridden by all four. Write it in the exam. In real Java it compiles as a <b>new</b> method, because private is not inherited ‡.', 'قاعدة السلايد: الـ private يتعملها override بالأربعة، واكتبها كده. في Java الحقيقية دي method <b>جديدة</b> لأن الـ private مش بيتورث ‡.'] : ok(p, h) ? [h === p ? 'The <b>same</b> access: allowed.' : 'The child moved to the right: <b>wider</b>. Allowed.', h === p ? 'نفس الـ access: <b>مسموح</b>.' : 'الابن اتحرك لليمين: <b>أوسع</b>. مسموح.'] : [`<b>Narrower</b> than the parent. javac: <code>attempting to assign weaker access privileges; was ${p === 1 ? 'package' : LV[p]}</code>`, `الابن <b>أضيق</b> من الأب، فاترفض:${L('attempting to assign weaker access privileges; was ' + (p === 1 ? 'package' : LV[p]))}`]; }
    const w = x => x === 'default' ? '' : x + ' ';
    return html`<${Frame} showAr=${ar} en=${cap[0]} ar=${cap[1]} bar=${html`<div className="fig-bar"><span className="oov6-n">${n} / 16 tested</span><span className="grow"></span><button className="fig-btn" onClick=${() => { const a = {}; LV.forEach((_, p) => LV.forEach((__, h) => { a[p + '' + h] = 1; })); setSeen(a); }}>Show all</button><button className="fig-btn" onClick=${() => { setSeen({}); setK(null); }}>↻ Reset</button></div>`}>
      <${Code} lines=${k ? ['Parent: ' + w(LV[k[0]]) + 'void print( )', 'Child:  ' + w(LV[k[1]]) + 'void print( )'] : ['Parent: ... void print( )', 'Child:  ... void print( )']} bad=${k && !ok(k[0], k[1]) ? [1] : []} ok=${k && ok(k[0], k[1]) ? [1] : []} />
      <div className="oov6-m16"><i>parent ↓</i>${['private', 'default', 'protected', 'public'].map(x => html`<i key=${x}>${x}</i>`)}${LV.map((r, p) => [html`<b key=${r}>${r}</b>`, ...LV.map((h0, h) => { const s = seen[p + '' + h], g = ok(p, h); return html`<button key=${p + '-' + h} aria-label=${`parent ${r}, child ${h0}` + (s ? (g ? ': allowed' : ': refused') : '')} className=${cx(s && (g ? 'oov6-ok' : 'oov6-no'), k && k[0] === p && k[1] === h && 'oov6-sel')} onClick=${() => { setK([p, h]); setSeen(Object.assign({}, seen, { [p + '' + h]: 1 })); }}>${s ? (g ? (p === 0 ? '✓‡' : '✓') : '✗') : '?'}</button>`; })])}</div></${Frame}>`;
  }

  /* ── section 8: overriding, overloading or an error? ── */
  const SP = [
    ['protected void print( )', 'public void print( )', 0, 'Same name and parameters, wider access.', 'نفس الاسم والـ parameters، والـ access أوسع.'],
    ['void add(int a)', 'void add(int a, int b)', 1, 'The parameters are different.', 'الـ parameters مختلفة.'],
    ['protected void print( )', 'void print( )', 2, 'No word means default, and that is narrower than protected.', 'من غير كلمة يعني default، وده أضيق من protected.'],
    ['final void meth( )', 'final void meth(int i)', 1, 'final methods can be overloaded by final or non-final methods.', 'الـ final method يتعملها overloading بـ final أو من غير.'],
    ['final void meth( )', 'void meth( )', 2, 'final methods can not be overridden.', 'الـ final method مينفعش يتعملها override.'],
    ['int mine( )', 'protected int mine( )', 0, 'default to protected is wider.', 'من default لـ protected يعني أوسع.'],
    ['static void show( )', 'void show( )', 2, 'static methods can be overridden by static methods only.', 'الـ static بيتعملها override بـ static بس.'],
    ['void show( )', 'static void show(int a)', 1, 'In overloading, static and non static may be mixed.', 'في الـ overloading ينفع static مع غير static.'],
    ['protected void method( )', 'protected void method(int i)', 1, 'This is the trap option of the final 2022/23: int i makes it overloading.', 'ده اختيار الخداع في فاينل 2022/23: الـ int i خلته overloading.'],
    ['static void show( )', 'static void show( )', 0, 'static by static: the slides say overridden. Java\'s own word is hiding ‡.', 'الـ static بـ static: السلايدز بتقول override، ولغة Java بتسميها hiding ‡.']];
  function Spotter({ ar }) {
    const [i, setI] = useState(0), [a, setA] = useState({}), q = SP[i], p = a[i], N = ['Overriding', 'Overloading', 'Error'], good = SP.filter((x, j) => a[j] === x[2]).length;
    const cap = p == null ? ['Compare three things: the parameters, the access, and the words static and final.', 'قارن 3 حاجات: الـ parameters، والـ access، وكلمة static أو final.'] : [`<b>${N[q[2]]}.</b> ${q[3]}`, `الإجابة <b>${N[q[2]]}</b>: ${q[4]}`];
    return html`<${Frame} showAr=${ar} en=${cap[0]} ar=${cap[1]} bar=${html`<div className="fig-bar"><span className="oov6-n">${i + 1} / 10, right: ${good}</span><span className="grow"></span><button className="fig-btn" aria-label="Previous step" disabled=${i === 0} onClick=${() => setI(i - 1)}>‹ Back</button><button className="fig-btn" aria-label="Next step" disabled=${i === 9} onClick=${() => setI(i + 1)}>Next ›</button><button className="fig-btn" onClick=${() => { setA({}); setI(0); }}>↻ Reset</button></div>`}>
      <div className="oov6-pair"><div><small>class Parent</small>${q[0]}</div><div><small>class Child extends Parent</small>${q[1]}</div></div>
      <div className="oov6-try">${N.map((x, j) => html`<button key=${x} className=${p == null ? '' : j === q[2] ? 'oov6-ok' : j === p ? 'oov6-no' : ''} onClick=${() => { if (p == null) setA(Object.assign({}, a, { [i]: j })); }}><span>${x}</span><b>${p == null ? '' : j === q[2] ? '✓' : j === p ? '✗' : ''}</b></button>`)}</div></${Frame}>`;
  }

  /* ── section 9: the abstract contract ── */
  function Contract({ ar }) {
    const [b, setB] = useState(1), [o, setO] = useState(0);
    const r = b === 1 ? ['B is not abstract and does not override abstract method callme() in A', 'B did not sign the contract: it extends A but has no body for callme.', 'الابن مانفذش العقد: عامل extends ومكتبش الـ body.'] : o === 1 ? ['A is abstract; cannot be instantiated', 'A is only the contract. No object can be made from it.', 'الأب مجرد عقد، ومينفعش تعمل منه object.'] : b === 2 ? ['B is abstract; cannot be instantiated', 'B may stay abstract without a body, but then B has no objects either.', 'الابن ينفع يفضل abstract من غير body، بس ساعتها مفيش منه objects هو كمان.'] : [null, 'B wrote the missing body, so B is a normal class: it also gets the concrete method ready-made.', 'الابن كتب الـ body الناقص، فبقى class عادي، وورث الـ method الجاهزة كمان.'];
    return html`<${Frame} showAr=${ar} en=${r[1]} ar=${r[2]}><${Code} lines=${['abstract class A', '{ abstract void callme( );', '  void callmetoo( ) { ... } }', b === 2 ? 'abstract class B extends A' : 'class B extends A', b === 0 ? '{ void callme( ) { ... } }' : '{ }']} on=${[1]} bad=${b === 1 ? [3] : []} ok=${b === 0 ? [4] : []} />
      <${Seg} label="class B" list=${['body', 'nothing', 'abstract']} i=${b} set=${setB} /><${Seg} label="make object" list=${['new B( )', 'new A( )']} i=${o} set=${setO} />
      <${Ver} ok=${!r[0]} t=${r[0] ? 'Compile error' : 'It compiles'} msg=${r[0]} /><${Screen} out=${r[0] ? [] : ["B's implementation of callme.", 'This is a concrete method.']} /></${Frame}>`;
  }

  /* ── section 5: early and late binding ── */
  function Binding({ ar }) {
    const [o, setO] = useState(1), [m, setM] = useState(0), ob = 'AB'[o];
    const D = [{ call: 'obj.meth( );', a: 'A has meth( ), so the line compiles. It is a normal method: wait.', b: `The object is a ${ob}, so ${ob}'s version runs.`, out: ob + ' meth', en: `<b>Late binding:</b> the variable's type (A) decides if you may call; the <b>object's type (${ob})</b> decides which version runs.`, ar: `الـ <b>late binding</b>: نوع المتغير بيحدد مسموح تنده ولا لأ، و<b>نوع الـ object</b> بيحدد أنهي نسخة تشتغل.` },
      { call: 'obj.fin( );', a: 'fin( ) is final in A: nobody can override it. Decided now.', b: 'Nothing left to choose.', out: 'A fin', en: '<b>Early binding:</b> a final method has only one version, so the call can be resolved at compile time.', ar: 'الـ <b>early binding</b>: الـ final method ليها نسخة واحدة، فالنداء ممكن يتحدد وقت الـ compile.' },
      { call: 'obj.extra( );', a: 'A has no extra( ): cannot find symbol. Error, even for a B object.', b: 'The program never starts.', out: null, en: 'The compiler looks only at the <b>variable\'s type</b>. extra( ) is written in B, and the variable is of type A.', ar: `الـ compiler بيبص على <b>نوع المتغير</b> بس. الـ ${c('extra( )')} مكتوبة في الابن، والمتغير نوعه الأب.` }][m];
    return html`<${Frame} showAr=${ar} en=${D.en} ar=${D.ar}><${Code} lines=${['class A: meth( ), final fin( )', 'class B extends A:', '  meth( ) again, and extra( )', `A obj = new ${ob}( );`, D.call]} on=${[3, 4]} bad=${m === 2 ? [4] : []} />
      <${Seg} label="object" list=${['new A( )', 'new B( )']} i=${o} set=${setO} /><${Seg} label="call" list=${['meth', 'fin', 'extra']} i=${m} set=${setM} />
      <div className="oov6-steps"><div><b>Compile time.</b> ${D.a}</div><div><b>Run time.</b> ${D.b}${D.out && html` It prints <b>${D.out}</b>.`}</div></div></${Frame}>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'oo-salary': Salary, 'oo-counter': Counter, 'oo-staticorder': StaticOrder, 'oo-final': Final, 'oo-binding': Binding, 'oo-override16': Override16, 'oo-spotter': Spotter, 'oo-contract': Contract });
})();

/* ── part L7 ── */
// Object Oriented Programming visuals, Lecture 7: a Figure reference that visits two objects, a class header built from extends and implements, a click travelling from the button to actionPerformed (and what
// breaks when one of the three steps is missing), the doctors' GUITest window built line by line and then alive, two panels that listen to six buttons, and the check boxes with the order of the ifs.
// Every message was checked with javac; the panels and check boxes were run with java.
(function () {
  const { useState, useEffect } = React;
  const { html, Cap, calm } = window.FIGKIT;
  const CSS = `
.oov7-w{ max-width:440px; margin:0 auto; color:var(--ink); display:grid; gap:8px; }
.oov7-w > *{ min-width:0; }
.oov7-tabs{ display:flex; gap:4px; }
.oov7-tabs button{ flex:1 1 auto; min-width:0; font:700 .78rem/1.15 var(--body); min-height:36px; padding:4px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.oov7-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; } .oov7-tabs button:disabled{ opacity:.4; cursor:default; }
.oov7-seg{ display:grid; grid-template-columns:104px minmax(0,1fr); gap:6px; align-items:center; font:600 .78rem/1.2 var(--body); } .oov7-seg .oov7-tabs button{ min-height:31px; }
.oov7-code{ margin:0; font:500 .8rem/1.48 var(--mono); font-variant-ligatures:none; background:var(--paper); border:1.5px solid var(--line); border-radius:8px; padding:5px 0; white-space:pre; overflow:hidden; }
.oov7-code > div{ padding:0 7px; border-left:4px solid transparent; min-height:1.48em; }
.oov7-code > div.oov7-on{ background:color-mix(in srgb, var(--fig-k) 22%, var(--paper)); border-color:var(--fig-k); font-weight:700; }
.oov7-code > div.oov7-bad{ background:color-mix(in srgb, var(--pen) 16%, var(--paper)); border-color:var(--pen); } .oov7-code > div.oov7-dim{ opacity:.45; } .oov7-code > div.oov7-ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 14%, var(--paper)); }
.oov7-scr{ border:1.5px solid var(--graphite); border-radius:8px; background:var(--paper); padding:5px 9px; font:600 .82rem/1.4 var(--mono); min-height:48px; overflow-wrap:anywhere; }
.oov7-scr small{ display:block; font:700 .75rem/1.25 var(--body); color:var(--graphite); }
.oov7-ver{ border-radius:8px; border:2px solid var(--line); background:var(--paper); padding:6px 9px; font:700 .84rem/1.3 var(--body); } .oov7-ver.oov7-ok{ border-color:var(--ok); } .oov7-ver.oov7-no{ border-color:var(--pen); }
.oov7-ver span{ display:block; font:600 .76rem/1.35 var(--mono); overflow-wrap:anywhere; }
.oov7-n{ font:600 .78rem/1 var(--body); color:var(--graphite); font-variant-numeric:tabular-nums; }
.oov7-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.oov7-obj{ border:1.8px solid var(--graphite); border-radius:9px; background:var(--paper); padding:5px 7px 7px; font:600 .78rem/1.35 var(--mono); min-width:0; } .oov7-obj > b{ display:block; font:800 .78rem/1.3 var(--body); color:var(--fig-k); }
.oov7-obj.oov7-ghost{ border-style:dashed; opacity:.5; } .oov7-obj.oov7-hot{ border-color:var(--fig-k); box-shadow:0 0 0 1.5px var(--fig-k); }
.oov7-obj i{ font-style:normal; display:block; border-radius:5px; padding:1px 4px; } .oov7-obj i.oov7-chg{ background:color-mix(in srgb, var(--fig-k) 24%, var(--paper)); }
.oov7-lines{ display:grid; gap:2px; } .oov7-lines button{ display:block; width:100%; text-align:left; font:500 .8rem/1.3 var(--mono); font-variant-ligatures:none; white-space:pre; overflow:hidden; padding:1px 7px; min-height:20px; border:1.2px solid transparent; border-left:4px solid var(--line); border-radius:5px; background:var(--paper); color:var(--ink); cursor:pointer; }
.oov7-lines button.oov7-ok{ border-color:var(--ok); font-weight:700; } .oov7-lines button.oov7-no{ border-color:var(--graphite); opacity:.75; }
.oov7-try{ display:grid; gap:4px; } .oov7-try button{ display:grid; grid-template-columns:minmax(0,1fr) 24px; gap:4px; align-items:center; text-align:left; font:600 .8rem/1.3 var(--mono); font-variant-ligatures:none; padding:5px 8px; min-height:33px; border:1.5px solid var(--line); border-radius:8px; background:var(--paper); color:var(--ink); cursor:pointer; }
.oov7-try button b{ text-align:center; font:800 1rem/1 var(--body); } .oov7-try button.oov7-ok{ border-color:var(--ok); } .oov7-try button.oov7-ok b{ color:var(--ok); } .oov7-try button.oov7-no{ border-color:var(--pen); } .oov7-try button.oov7-no b{ color:var(--pen); } .oov7-try button.oov7-sel{ box-shadow:0 0 0 1.5px var(--fig-k); }
.oov7-win{ position:relative; border:2px solid var(--graphite); border-radius:7px; overflow:hidden; background:#EEE; color:#111; width:268px; max-width:100%; margin:0 auto; } .oov7-win.oov7-ghost{ border-style:dashed; background:none; color:var(--ink); opacity:.75; }
.oov7-bar{ position:absolute; left:0; right:0; top:0; height:21px; background:#3B4252; color:#fff; font:600 .75rem/21px var(--body); padding:0 7px; display:flex; justify-content:space-between; } .oov7-ghost .oov7-bar{ background:none; color:var(--graphite); }
.oov7-bar button{ border:0; background:none; color:#fff; font:800 .85rem/21px var(--body); width:34px; padding:0; cursor:pointer; }
.oov7-btn{ position:absolute; border:0; background:none; padding:0; width:50px; display:grid; justify-items:center; gap:2px; color:inherit; font:700 .75rem/1.1 var(--body); } button.oov7-btn{ cursor:pointer; min-height:42px; align-content:start; }
.oov7-btn i{ display:block; width:27px; height:21px; border:1.6px solid #333; border-radius:3px; background:#D8DCE3; box-shadow:0 1.5px 0 #888; } .oov7-btn.oov7-hot i{ outline:3px solid var(--fig-k); } .oov7-btn.oov7-off i{ border-style:dashed; background:none; box-shadow:none; } .oov7-ghost .oov7-btn i{ border-color:var(--graphite); }
.oov7-dim2{ position:absolute; font:700 .75rem/1 var(--mono); color:inherit; }
.oov7-chain{ display:grid; gap:0; justify-items:stretch; } .oov7-st{ display:grid; grid-template-columns:76px minmax(0,1fr); gap:8px; align-items:center; border:1.6px solid var(--line); border-radius:9px; background:var(--paper); padding:5px 8px; opacity:.45; transition:opacity .3s; } .oov7-st.oov7-lit{ opacity:1; border-color:var(--graphite); } .oov7-st.oov7-now{ opacity:1; border-color:var(--fig-k); box-shadow:0 0 0 1.5px var(--fig-k); }
.oov7-st b{ font:800 .78rem/1.15 var(--body); color:var(--fig-k); } .oov7-st span{ font:600 .77rem/1.3 var(--mono); min-width:0; overflow-wrap:anywhere; } .oov7-dn{ text-align:center; font:800 .85rem/14px var(--body); color:var(--graphite); }
.oov7-pick{ display:grid; grid-template-columns:1fr 1fr; gap:6px; } .oov7-pick > div{ display:grid; gap:4px; align-content:start; min-width:0; } .oov7-pick p{ margin:0; font:800 .8rem/1.2 var(--mono); color:var(--fig-k); }
.oov7-pick button{ font:600 .75rem/1.2 var(--mono); min-height:36px; padding:3px 5px; border:1.5px solid var(--line); border-radius:8px; background:var(--paper); color:var(--ink); cursor:pointer; overflow-wrap:anywhere; } .oov7-pick button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.oov7-refrow{ display:grid; grid-template-columns:1fr 1fr; gap:8px; height:40px; } .oov7-refrow > div{ text-align:center; font:700 .78rem/1.15 var(--mono); } .oov7-refrow b{ display:inline-block; border:1.8px solid var(--fig-k); border-radius:7px; padding:3px 8px; background:var(--paper); } .oov7-refrow i{ display:block; font:800 .9rem/14px var(--body); color:var(--fig-k); }
.oov7-pan{ border:2px solid var(--graphite); border-radius:9px; padding:6px 7px 8px; transition:background .3s; } .oov7-pan p{ margin:0 0 5px; font:700 .77rem/1.25 var(--body); } .oov7-pan > div{ display:grid; grid-template-columns:repeat(3,1fr); gap:6px; }
.oov7-pan button{ min-height:34px; border:1.5px solid #333; border-radius:6px; background:#E8EBF0; color:#111; font:700 .8rem/1 var(--body); cursor:pointer; padding:0; } .oov7-pan button.oov7-hot{ box-shadow:0 0 0 3px var(--fig-k); }
.oov7-cb{ display:flex; gap:22px; justify-content:center; } .oov7-pan .oov7-cb button{ display:flex; align-items:center; gap:7px; background:#fff; padding:0 11px; } .oov7-cb i{ width:17px; height:17px; border:1.8px solid #111; border-radius:3px; display:grid; place-items:center; font:800 13px/1 var(--body); font-style:normal; }
.oov7-pan > .oov7-cb{ display:flex; }
`;
  if (!document.getElementById('oov7-css')) { const s = document.createElement('style'); s.id = 'oov7-css'; s.textContent = CSS; document.head.appendChild(s); }
  const cx = (...a) => a.filter(Boolean).join(' ');
  const c = s => `<bdi dir="ltr"><code>${s}</code></bdi>`, L = s => `<span class="ltr">${s}</span>`;   // code and long English lines inside Arabic
  const Tabs = ({ list, i, set, label, off = [] }) => html`<div className="oov7-tabs" role="group" aria-label=${label}>${list.map((x, j) => html`<button key=${j} aria-pressed=${String(i === j)} disabled=${off.includes(j)} onClick=${() => set(j)}>${x}</button>`)}</div>`;
  const Code = ({ lines, on = [], bad = [], dim = [], ok = [] }) => html`<div className="oov7-code">${lines.map((l, j) => html`<div key=${j} className=${cx(on.includes(j) && 'oov7-on', bad.includes(j) && 'oov7-bad', dim.includes(j) && 'oov7-dim', ok.includes(j) && 'oov7-ok')}>${l}</div>`)}</div>`;
  const Ver = ({ ok, t, msg }) => html`<div className=${cx('oov7-ver', ok ? 'oov7-ok' : 'oov7-no')}>${ok ? '✓ ' : '✗ '}${t}${msg && html`<span>${msg}</span>`}</div>`;
  const Frame = ({ en, ar, showAr, bar, children }) => html`<figure className="fig"><div className="fig-stage"><div className="oov7-w" dir="ltr">${children}</div></div><${Cap} en=${en} ar=${ar} showAr=${showAr} />${bar}</figure>`;
  function useRun(n, ms = 2200) {
    const [i, setI] = useState(calm() ? 1e6 : 0), [play, setPlay] = useState(!calm()), j = Math.min(i, n - 1);
    useEffect(() => { if (!play) return; if (j >= n - 1) { setPlay(false); return; } const t = setTimeout(() => setI(j + 1), ms); return () => clearTimeout(t); }, [j, play, n]);
    return [j, { go: k => { setPlay(false); setI(k); }, replay: () => { setI(0); setPlay(!calm()); }, reset: () => { setI(calm() ? 1e6 : 0); setPlay(!calm()); } }];
  }
  const RunBar = ({ n, i, ctl }) => html`<div className="fig-bar"><span className="oov7-n">Step ${i + 1} / ${n}</span><span className="grow"></span>
    <button className="fig-btn" onClick=${() => ctl.go(Math.max(0, i - 1))} disabled=${i === 0} aria-label="Previous step">‹ Back</button>
    <button className="fig-btn" onClick=${() => ctl.go(Math.min(n - 1, i + 1))} disabled=${i === n - 1} aria-label="Next step">Next ›</button>
    <button className="fig-btn" onClick=${ctl.replay}>↻ Replay</button></div>`;

  /* the colours as Java has them */
  const COL = { grey: ['#EEEEEE', '#111'], yellow: ['#FFFF00', '#111'], blue: ['#0000FF', '#fff'], red: ['#FF0000', '#fff'], green: ['#00FF00', '#111'] };
  const paint = k => ({ background: COL[k][0], color: COL[k][1] });

  /* ── section 1: one reference, two objects ── */
  const FC = ['Rectangle r=new Rectangle(9,5);', 'Triangle t=new Triangle(10,8);', 'Figure figref; // no object', 'figref = r;', 'println("Area is " +', '  figref.area( ));', 'figref = t;', 'println("Area is " +', '  figref.area( ));'];
  const dbl = x => Number.isInteger(x) ? x + '.0' : String(x), RA = 9 * 5, TA = 10 * 8 / 2;
  const FS = [
    { on: [0], o: 1, w: -1, n: 0, en: 'The Rectangle constructor calls <code>super(a, b)</code>, so the constructor of the abstract class fills dim1 and dim2.', ar: `الـ constructor بتاع المستطيل بينده ${c('super(a, b)')}، يعني الـ constructor بتاع الـ abstract class هو اللي بيملا القيمتين.` },
    { on: [1], o: 2, w: -1, n: 0, en: 'The same for the Triangle. Two objects now, and <b>none of them is a plain Figure</b>.', ar: 'نفس الكلام مع المثلث. بقى عندنا اتنين objects، و<b>ولا واحد فيهم Figure وبس</b>.' },
    { on: [2], o: 2, w: 0, n: 0, en: 'Only a <b>reference</b> is declared. This is allowed: no object of Figure is created.', ar: 'ده تعريف <b>reference</b> بس. مسموح، لأن مفيش object من الـ abstract class اتعمل.' },
    { on: [3], o: 2, w: 1, n: 0, en: 'figref now points at the Rectangle object.', ar: 'الـ reference بقى بيشاور على المستطيل.' },
    { on: [4, 5], o: 2, w: 1, n: 2, en: `The <b>object</b> decides which area( ) runs: 9 * 5 = ${dbl(RA)}. "Inside Area" is printed first, because area( ) finishes before println.`, ar: `الـ <b>object</b> هو اللي بيقرر أنهي area تشتغل:${L(`9 * 5 = ${dbl(RA)}`)}السطر الأول طلع قبل التاني لأن الـ method بتخلص الأول.` },
    { on: [6], o: 2, w: 2, n: 2, en: 'The same reference moves to the Triangle object.', ar: 'نفس الـ reference اتنقل للمثلث.' },
    { on: [7, 8], o: 2, w: 2, n: 4, en: `The <b>same line</b> runs another version: 10 * 8 / 2 = ${dbl(TA)}. This choice is made at run time.`, ar: `نفس السطر شغّل نسخة تانية:${L(`10 * 8 / 2 = ${dbl(TA)}`)}الاختيار ده بيحصل وقت التشغيل.` }];
  const FO = ['Inside Area for Rectangle.', 'Area is ' + dbl(RA), 'Inside Area for Triangle.', 'Area is ' + dbl(TA)];
  function FigRef({ ar }) {
    const [i, ctl] = useRun(FS.length, 3000), s = FS[i];
    const obj = (n, a, b, k) => html`<div className=${cx('oov7-obj', s.o < k && 'oov7-ghost', s.w === k && 'oov7-hot')}><b>${n}</b><i>dim1 = ${a}</i><i>dim2 = ${b}</i></div>`;
    return html`<${Frame} showAr=${ar} en=${s.en} ar=${s.ar} bar=${html`<${RunBar} n=${FS.length} i=${i} ctl=${ctl} />`}>
      <${Code} lines=${FC} on=${s.on} />
      <div className="oov7-refrow">${[1, 2].map(k => html`<div key=${k}>${s.w === k ? html`<b>figref</b><i>↓</i>` : s.w === 0 && k === 1 ? html`<b>figref</b><i>?</i>` : ' '}</div>`)}</div>
      <div className="oov7-two">${obj('Rectangle', '9.0', '5.0', 1)}${obj('Triangle', '10.0', '8.0', 2)}</div>
      <div className="oov7-scr"><small>Screen (last two lines)</small>${[0, 1].map(j => html`<div key=${j}>${s.n ? FO[s.n - 2 + j] : ' '}</div>`)}</div></${Frame}>`;
  }

  /* ── section 4: build the header ── */
  const EX = ['(nothing)', 'Parent', 'Frame, Parent', 'ActionListener'], IM = ['(nothing)', 'ActionListener', 'ActionListener, Printable', 'Parent'];
  function Header({ ar }) {
    const [e, setE] = useState(1), [m, setM] = useState(1);
    const msg = e === 2 ? "'{' expected" : e === 3 ? 'no interface expected here' : m === 3 ? 'interface expected here' : null;
    const lines = ['class Test' + (e ? ' extends ' + EX[e] : '')]; if (m) { const w = '  implements ' + IM[m]; if (w.length > 31) lines.push('  implements ActionListener,', '             Printable'); else lines.push(w); } while (lines.length < 3) lines.push('');
    const T = e === 2 ? ['Java never allows <b>two classes</b> after extends.', 'لغة Java عمرها ما بتسمح بـ <b>اتنين classes</b> بعد extends.'] : e === 3 ? ['ActionListener is an <b>interface</b>. A class must <b>implement</b> it, not extend it.', `الـ ActionListener دي <b>interface</b>. الـ class بيعمل لها ${c('implements')} مش extends.`] : m === 3 ? ['Parent is a <b>class</b>. Only interfaces may stand after implements.', `الـ Parent ده <b>class</b>، وبعد ${c('implements')} مينفعش غير interfaces.`]
      : e === 1 && m === 0 ? ['<b>Single inheritance</b>: extends only one class.', 'ده <b>single inheritance</b>: بيورث من class واحد بس.'] : e === 1 ? ['<b>Multiple inheritance</b>: extends only one class and implements one or more interfaces.', 'ده <b>multiple inheritance</b>: بيورث من class واحد بس، ومعاه interface أو أكتر.'] : m === 2 ? ['No parent class, two interfaces. The book calls this multiple inheritance too.', 'من غير أب، ومعاه اتنين interfaces. الكتاب بيسمي ده كمان multiple inheritance.'] : m === 1 ? ['It compiles: a class may implement an interface without extending a class.', 'الكود سليم: الـ class ممكن يعمل implements من غير ما يورث من class.'] : ['A normal class. No inheritance is written here.', 'ده class عادي، ومفيش وراثة مكتوبة.'];
    const col = (h, list, i, set) => html`<div><p>${h}</p>${list.map((x, j) => html`<button key=${j} aria-pressed=${String(i === j)} onClick=${() => set(j)}>${x}</button>`)}</div>`;
    return html`<${Frame} showAr=${ar} en=${T[0]} ar=${T[1]}><div className="oov7-pick">${col('extends', EX, e, setE)}${col('implements', IM, m, setM)}</div>
      <${Code} lines=${lines} ok=${msg ? [] : [0]} bad=${msg ? [e >= 2 ? 0 : 1] : []} /><${Ver} ok=${!msg} t=${msg ? 'Compile error' : 'It compiles'} msg=${msg} /></${Frame}>`;
  }

  /* ── section 8: a click travels ── */
  const NOABS = 'Test is not abstract and does not override abstract method actionPerformed(ActionEvent)';
  const CK = [
    [['The window is open and the program <b>waits</b>. Nothing runs until the user does something.', 'الشباك مفتوح والبرنامج <b>مستني</b>. مفيش حاجة هتشتغل لحد ما المستخدم يعمل حاجة.'], ['The user presses the button. The button is the <b>source</b>.', 'المستخدم ضغط على الزرار. الزرار ده هو الـ <b>source</b>.'], ['Java makes an <b>event object</b>. It knows who caused it.', 'لغة Java بتعمل <b>event object</b> عارف مين اللي عمله.'], ['Java looks for who was registered with addActionListener. Here it is <b>this</b>.', `بيدوّر على اللي اتسجّل بـ ${c('addActionListener')}. هنا هو <b>this</b>.`], ['<b>Java calls actionPerformed by itself.</b> You never write that call.', '<b>لغة Java هي اللي بتنده على الـ method لوحدها.</b> إنت عمرك ما بتكتب النداء ده.']],
    [['Without step 1, <code>this</code> is not an ActionListener, so step 3 is refused.', `من غير خطوة 1، الـ ${c('this')} مش ActionListener، فخطوة 3 بتترفض.`]],
    [['You promised with implements and did not write the method. ALL methods must be overridden.', `إنت وعدت بـ ${c('implements')} وماكتبتش الـ method. لازم تعمل override لكل الـ methods.`]],
    [['Everything compiles and the button appears. The program waits.', 'الكود سليم والزرار ظاهر، والبرنامج مستني.'], ['The user presses, but <b>nobody was registered</b>. Nothing happens, and there is no error message.', 'المستخدم ضغط، بس <b>مفيش حد متسجّل</b>. مفيش حاجة بتحصل، ومفيش رسالة error كمان.']]];
  function Click({ ar }) {
    const [m, setM] = useState(0), S = CK[m], [i, ctl] = useRun(S.length, 2600), err = m === 1 ? 'incompatible types: Test cannot be converted to ActionListener' : m === 2 ? NOABS : null, at = err ? -1 : i;
    const st = (k, n, x) => html`<div className=${cx('oov7-st', at === k && 'oov7-now', at > k && 'oov7-lit')}><b>${n}</b><span>${x}</span></div>`, dn = html`<div className="oov7-dn">↓</div>`;
    return html`<${Frame} showAr=${ar} en=${S[i][0]} ar=${S[i][1]} bar=${html`<${RunBar} n=${S.length} i=${i} ctl=${ctl} />`}>
      <${Tabs} list=${['All 3 steps', 'No step 1', 'No step 2', 'No step 3']} i=${m} set=${k => { setM(k); ctl.reset(); }} label="Which step is missing" />
      <${Code} lines=${['1 implements ActionListener', '2 void actionPerformed(..) {..}', '3 b.addActionListener(this);']} bad=${m ? [m - 1] : []} dim=${m ? [m - 1] : []} on=${m === 0 ? (at === 3 ? [2] : at === 4 ? [1] : []) : []} />
      ${err ? html`<${Ver} ok=${false} t="Compile error" msg=${err} />` : html`<div className="oov7-chain">${st(1, 'Source', 'button b, "Print"')}${dn}${st(2, 'Event', 'an ActionEvent object')}${dn}${st(3, 'Listener', 'this (the Test object)')}${dn}${st(4, 'Response', 'actionPerformed(e) → Welcome')}</div>`}</${Frame}>`;
  }

  /* ── section 9: GUITest, built line by line ── */
  const SC = 0.536, WC = ['Button b1=new Button("Print");', 'GUITest() {', '  setLayout(null);', '  setBounds(0,0,500,400);', '  b1.setBounds(100,100,50,40);', '  add(b1);', '  setVisible(true);', '  b1.addActionListener(this); }'];
  const WS = [
    [[0], 'The attributes come first: three buttons are created in memory. The labels are Print, Exit and Color. <b>No window yet.</b>', 'الـ attributes الأول: 3 زراير اتعملوا في الذاكرة، ومكتوب عليهم Print و Exit و Color. <b>لسه مفيش شباك.</b>'],
    [[2], 'No automatic arrangement: <b>we</b> will place every component.', 'مفيش ترتيب أوتوماتيك: <b>إحنا</b> اللي هنحط كل حاجة في مكانها.'],
    [[3], 'The frame starts at (0, 0), 500 wide and 400 high. It is still <b>invisible</b>, so it is drawn dashed. (Only its upper part fits here.)', `الـ frame بيبدأ من ${c('(0, 0)')}، عرضه 500 وارتفاعه 400. لسه <b>مش ظاهر</b>، عشان كده مرسوم متقطع. (الجزء اللي فوق بس هو اللي مرسوم.)`],
    [[4], 'Print: 100 from the left, 100 from the top, 50 wide, 40 high. b2 gets x = 200 and b3 gets x = 300. They have a place, but they are not in the frame.', `الـ Print: بعيد 100 من الشمال و100 من فوق، وعرضه 50 وارتفاعه 40. الـ b2 عند ${c('x = 200')} والـ b3 عند ${c('x = 300')}. ليهم مكان، بس لسه مش جوه الـ frame.`],
    [[5], 'add puts each button <b>inside</b> the frame (the same line for b2 and b3).', 'الـ add بتحط كل زرار <b>جوه</b> الـ frame (نفس السطر لـ b2 و b3).'],
    [[6], 'Now the user sees the window.', 'دلوقتي بس المستخدم شاف الشباك.'],
    [[7], 'Each button now knows its listener: the frame object itself. <b>One listener serves three buttons.</b>', 'كل زرار بقى عارف الـ listener بتاعه: الـ frame نفسه. <b>واحد بيسمع لـ 3 زراير.</b>']];
  const BT = [['Print', 100], ['Exit', 200], ['Color', 300]];
  function Win({ h, ghost, bg, title, btns, off, hot, press, x, dims }) {
    return html`<div className=${cx('oov7-win', ghost && 'oov7-ghost')} style=${Object.assign({ height: h + 'px' }, bg ? paint(bg) : {})}><div className="oov7-bar"><span>${title || ' '}</span>${x ? html`<button aria-label="The X of the window" onClick=${x}>✕</button>` : null}</div>
      ${dims && html`<span className="oov7-dim2" style=${{ right: '8px', top: '29px' }}>500 x 400</span>`}
      ${btns && BT.map(([n, bx], j) => { const st = { left: bx * SC - 12 + 'px', top: 100 * SC + 'px' }, cl = cx('oov7-btn', off && 'oov7-off', hot === j && 'oov7-hot'); return press ? html`<button key=${j} className=${cl} style=${st} onClick=${() => press(j)}><i></i>${n}</button>` : html`<div key=${j} className=${cl} style=${st}><i></i>${n}</div>`; })}</div>`;
  }
  function Build({ ar }) {
    const [i, ctl] = useRun(WS.length, 3200), s = WS[i];
    return html`<${Frame} showAr=${ar} en=${s[1]} ar=${s[2]} bar=${html`<${RunBar} n=${WS.length} i=${i} ctl=${ctl} />`}><${Code} lines=${WC} on=${s[0]} />
      ${i < 2 ? html`<div className="oov7-win oov7-ghost" style=${{ height: '116px' }}><p style=${{ margin: '46px 0 0', textAlign: 'center', font: '600 .8rem/1.3 var(--body)' }}>nothing on the screen</p></div>` : html`<${Win} h=${116} ghost=${i < 5} dims=${i < 5} btns=${i > 2} off=${i === 3} title=${i < 5 ? 'not visible yet' : ''} />`}
      <div className="oov7-n" style=${{ textAlign: 'center', minHeight: '1em' }}>${i === 6 ? 'b1, b2, b3 → listener: this' : ' '}</div></${Frame}>`;
  }

  /* ── section 9: GUITest alive ── */
  const GC = ['if(ae.getSource()==b1)', '  System.out.println("Welcom");', 'if(ae.getSource()==b2)', '  System.exit(0);', 'if(ae.getSource()==b3)', '  setBackground(Color.BLUE);'];
  function Gui({ ar }) {
    const Z = { b: -1, bg: 'grey', out: 0, dead: false, x: false }, [s, setS] = useState(Z);
    const press = j => setS(p => ({ b: j, bg: j === 2 ? 'blue' : p.bg, out: p.out + (j === 0 ? 1 : 0), dead: j === 1, x: false }));
    const T = s.x ? ['The X does nothing: no WindowListener was added ‡. Use the Exit button.', 'علامة الـ X مش بتعمل حاجة: محدش ضاف WindowListener ‡. استخدم زرار Exit.'] : s.b < 0 ? ['The window is alive. Press its buttons, and try the X too.', 'الشباك شغال. اضغط على الزراير، وجرّب الـ X كمان.'] : s.b === 0 ? ['The source is b1. The word goes to the <b>console</b>, not into the window. (Welcom is spelled this way in the picture.)', 'الـ source هو b1. الكلمة بتتطبع على الـ <b>console</b> مش جوه الشباك. (كلمة Welcom مكتوبة كده في الصورة.)'] : s.b === 1 ? ['The source is b2: <code>System.exit(0)</code> ends the whole program.', `الـ source هو b2، والأمر ${c('System.exit(0)')} بيقفل البرنامج كله.`] : ['The source is b3: the background of the <b>frame</b> becomes blue.', 'الـ source هو b3، وخلفية الـ <b>frame</b> بقت زرقا.'];
    return html`<${Frame} showAr=${ar} en=${T[0]} ar=${T[1]} bar=${html`<div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => setS(Z)}>↻ Run again</button></div>`}>
      ${s.dead ? html`<div className="oov7-win oov7-ghost" style=${{ height: '116px' }}><p style=${{ margin: '46px 0 0', textAlign: 'center', font: '600 .8rem/1.3 var(--body)' }}>the program has ended</p></div>` : html`<${Win} h=${116} bg=${s.bg} btns=${true} hot=${s.x ? -1 : s.b} press=${press} x=${() => setS(p => Object.assign({}, p, { x: true }))} />`}
      <${Code} lines=${GC} ok=${s.b < 0 || s.x ? [] : [s.b * 2, s.b * 2 + 1]} dim=${s.b < 0 || s.x ? [] : [0, 1, 2, 3, 4, 5].filter(j => j >> 1 !== s.b)} />
      <div className="oov7-scr" style=${{ minHeight: '40px' }}><small>Console</small><div>${s.out ? 'Welcom' + (s.out > 1 ? '  (' + s.out + ' lines)' : '') : ' '}</div></div></${Frame}>`;
  }

  /* ── section 12: two panels, six buttons ── */
  const NM = ['Yellow', 'Blue', 'Red'], KEY = ['yellow', 'blue', 'red'];
  function Panels({ ar }) {
    const [m, setM] = useState(0), [s, setS] = useState({ c: ['grey', 'grey'], p: -1, b: 0 });
    const press = (p, b) => setS(o => ({ p, b, c: o.c.map((k, q) => m === 1 || q === p ? KEY[b] : k) }));   // getSource knows only its own three references; the text is the same in both panels
    const other = s.p === 0 ? 'b2' : 'b1', me = s.p === 0 ? 'b1' : 'b2';
    const T = s.p < 0 ? ['Both panels listen to all six buttons. Press any button in each mode.', 'الاتنين panels بيسمعوا للـ 6 زراير. اضغط على أي زرار وجرّب الطريقتين.'] : m === 0 ? [`Panel ${me} finds its own button. Panel ${other} is called too, but this button is <b>none of its three</b>, so it keeps its colour.`, `الـ panel ${c(me)} لقى الزرار بتاعه. والـ ${c(other)} اتنده عليه كمان، بس الزرار <b>مش من التلاتة بتوعه</b>، فلونه فضل زي ما هو.`] : [`The event carries the text <b>"${NM[s.b].toUpperCase()}"</b>. Both panels can compare a text, so both change.`, `الـ event شايل الكلمة ${c(NM[s.b].toUpperCase())}. الاتنين يقدروا يقارنوا كلمة، فالاتنين اتغيروا.`];
    return html`<${Frame} showAr=${ar} en=${T[0]} ar=${T[1]}><${Tabs} list=${['getSource( )', 'getActionCommand( )']} i=${m} set=${k => { setM(k); setS({ c: ['grey', 'grey'], p: -1, b: 0 }); }} label="How the panel finds the button" />
      ${[0, 1].map(p => html`<div key=${p} className="oov7-pan" style=${paint(s.c[p])}><p>panel b${p + 1} (${p ? 'South' : 'North'})</p><div>${NM.map((n, b) => html`<button key=${n} className=${s.p === p && s.b === b ? 'oov7-hot' : ''} aria-label=${n + ' in panel b' + (p + 1)} onClick=${() => press(p, b)}>${n}</button>`)}</div></div>`)}
      <${Code} lines=${m ? ['String cmd=evt.getActionCommand();', 'if (cmd.equals("' + NM[s.b].toUpperCase() + '"))', '  color = Color.' + KEY[s.b] + ';'].map(x => x.length > 31 ? 'cmd = evt.getActionCommand( );' : x) : ['Object source=evt.getSource( );', 'if (source == ' + KEY[s.b] + 'Button)', '  color = Color.' + KEY[s.b] + ';']} on=${s.p < 0 ? [] : [1, 2]} /></${Frame}>`;
  }

  /* ── section 13: check boxes and the order of the ifs ── */
  const IFS = { b: [['if (blueBox.isSelected( ))', '  color = Color.blue;'], 'blue', (r, b) => b], r: [['if (redBox.isSelected( ))', '  color = Color.red;'], 'red', r => r], g: [['if (blueBox.isSelected( )', '    && redBox.isSelected( ))', '  color = Color.green;'], 'green', (r, b) => r && b] };
  const runIfs = (ord, r, b, old) => { let k = old; const tr = []; ord.forEach(x => { if (IFS[x][2](r, b)) { k = IFS[x][1]; tr.push(x); } }); return [k, tr]; };
  function Boxes({ ar }) {
    const [o, setO] = useState(0), ord = o ? ['g', 'b', 'r'] : ['b', 'r', 'g'], [s, setS] = useState({ r: false, b: false, c: 'grey', tr: [], n: 0 });
    const tog = w => setS(p => { const r = w === 'r' ? !p.r : p.r, b = w === 'b' ? !p.b : p.b, [k, tr] = runIfs(ord, r, b, p.c); return { r, b, c: k, tr, n: p.n + 1 }; });
    const lines = [], ok = [], dim = []; ord.forEach(x => IFS[x][0].forEach(l => { (s.tr.includes(x) ? ok : dim).push(lines.length); lines.push(l); }));
    const names = s.tr.map(x => IFS[x][1]);
    const T = !s.n ? ['Tick the boxes. Each click runs all the ifs from top to bottom.', 'علّم على المربعات. كل ضغطة بتشغّل كل الـ ifs من فوق لتحت.'] : !names.length ? [`No box is ticked, so no if is true. The panel keeps its last colour: <b>${s.c}</b> ‡.`, `مفيش مربع متعلم، فمفيش if اتحققت. اللون فضل زي ما هو: <b>${s.c}</b> ‡.`] : names.length === 1 ? [`One if is true: <b>${s.c}</b>.`, `واحدة بس اتحققت، واللون بقى <b>${s.c}</b>.`] : [`The colour becomes ${names.join(', then ')}. <b>The last true if wins</b>${o ? ', so green is lost' : ''}.`, `اللون بيتغير بالترتيب ده:${L(names.join(' → '))}<b>آخر if اتحققت هي اللي بتكسب</b>${o ? '، فالأخضر ضاع' : ''}.`];
    return html`<${Frame} showAr=${ar} en=${T[0]} ar=${T[1]}><${Tabs} list=${['Book order', 'Green if first']} i=${o} set=${k => { setO(k); setS({ r: false, b: false, c: 'grey', tr: [], n: 0 }); }} label="Order of the ifs" />
      <div className="oov7-pan" style=${paint(s.c)}><p>BoxTest</p><div className="oov7-cb">${[['r', 'Red'], ['b', 'Blue']].map(([w, n]) => html`<button key=${w} role="checkbox" aria-checked=${String(s[w])} onClick=${() => tog(w)}><i>${s[w] ? '✓' : ''}</i>${n}</button>`)}</div></div>
      <${Code} lines=${lines} ok=${ok} dim=${s.n ? dim : []} /></${Frame}>`;
  }

  Object.assign(window.FIGS = window.FIGS || {}, { 'oo-figref': FigRef, 'oo-header': Header, 'oo-click': Click, 'oo-window': Build, 'oo-gui': Gui, 'oo-twopanels': Panels, 'oo-checkbox': Boxes });
})();

/* ── part L8 ── */
// Object Oriented Programming visuals, Lecture 8: the ATM use case diagram actor by actor, a story where you mark the actors and the cases, the use case diagrams of every past story drawn step by step with the
// count of lines, include and extend in the student enrollment figure, the three areas of the scenario form, the symbols of the activity diagram, and the ATM activity diagram walked in three scenarios.
(function () {
  const { useState, useEffect } = React;
  const { html, Cap, calm } = window.FIGKIT;
  const CSS = `
.oov8-w{ max-width:440px; margin:0 auto; color:var(--ink); display:grid; gap:8px; }
.oov8-w > *{ min-width:0; }
.oov8-tabs{ display:flex; gap:4px; }
.oov8-tabs button{ flex:1 1 auto; min-width:0; font:700 .78rem/1.15 var(--body); min-height:36px; padding:4px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.oov8-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; } .oov8-tabs button:disabled{ opacity:.4; cursor:default; }
.oov8-seg{ display:grid; grid-template-columns:104px minmax(0,1fr); gap:6px; align-items:center; font:600 .78rem/1.2 var(--body); } .oov8-seg .oov8-tabs button{ min-height:31px; }
.oov8-code{ margin:0; font:500 .8rem/1.48 var(--mono); font-variant-ligatures:none; background:var(--paper); border:1.5px solid var(--line); border-radius:8px; padding:5px 0; white-space:pre; overflow:hidden; }
.oov8-code > div{ padding:0 7px; border-left:4px solid transparent; min-height:1.48em; }
.oov8-code > div.oov8-on{ background:color-mix(in srgb, var(--fig-k) 22%, var(--paper)); border-color:var(--fig-k); font-weight:700; }
.oov8-code > div.oov8-bad{ background:color-mix(in srgb, var(--pen) 16%, var(--paper)); border-color:var(--pen); } .oov8-code > div.oov8-dim{ opacity:.45; } .oov8-code > div.oov8-ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 14%, var(--paper)); }
.oov8-scr{ border:1.5px solid var(--graphite); border-radius:8px; background:var(--paper); padding:5px 9px; font:600 .82rem/1.4 var(--mono); min-height:48px; overflow-wrap:anywhere; }
.oov8-scr small{ display:block; font:700 .75rem/1.25 var(--body); color:var(--graphite); }
.oov8-ver{ border-radius:8px; border:2px solid var(--line); background:var(--paper); padding:6px 9px; font:700 .84rem/1.3 var(--body); } .oov8-ver.oov8-ok{ border-color:var(--ok); } .oov8-ver.oov8-no{ border-color:var(--pen); }
.oov8-ver span{ display:block; font:600 .76rem/1.35 var(--mono); overflow-wrap:anywhere; }
.oov8-n{ font:600 .78rem/1 var(--body); color:var(--graphite); font-variant-numeric:tabular-nums; }
.oov8-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.oov8-obj{ border:1.8px solid var(--graphite); border-radius:9px; background:var(--paper); padding:5px 7px 7px; font:600 .78rem/1.35 var(--mono); min-width:0; } .oov8-obj > b{ display:block; font:800 .78rem/1.3 var(--body); color:var(--fig-k); }
.oov8-obj.oov8-ghost{ border-style:dashed; opacity:.5; } .oov8-obj.oov8-hot{ border-color:var(--fig-k); box-shadow:0 0 0 1.5px var(--fig-k); }
.oov8-obj i{ font-style:normal; display:block; border-radius:5px; padding:1px 4px; } .oov8-obj i.oov8-chg{ background:color-mix(in srgb, var(--fig-k) 24%, var(--paper)); }
.oov8-lines{ display:grid; gap:2px; } .oov8-lines button{ display:block; width:100%; text-align:left; font:500 .8rem/1.3 var(--mono); font-variant-ligatures:none; white-space:pre; overflow:hidden; padding:1px 7px; min-height:20px; border:1.2px solid transparent; border-left:4px solid var(--line); border-radius:5px; background:var(--paper); color:var(--ink); cursor:pointer; }
.oov8-lines button.oov8-ok{ border-color:var(--ok); font-weight:700; } .oov8-lines button.oov8-no{ border-color:var(--graphite); opacity:.75; }
.oov8-try{ display:grid; gap:4px; } .oov8-try button{ display:grid; grid-template-columns:minmax(0,1fr) 24px; gap:4px; align-items:center; text-align:left; font:600 .8rem/1.3 var(--mono); font-variant-ligatures:none; padding:5px 8px; min-height:33px; border:1.5px solid var(--line); border-radius:8px; background:var(--paper); color:var(--ink); cursor:pointer; }
.oov8-try button b{ text-align:center; font:800 1rem/1 var(--body); } .oov8-try button.oov8-ok{ border-color:var(--ok); } .oov8-try button.oov8-ok b{ color:var(--ok); } .oov8-try button.oov8-no{ border-color:var(--pen); } .oov8-try button.oov8-no b{ color:var(--pen); } .oov8-try button.oov8-sel{ box-shadow:0 0 0 1.5px var(--fig-k); }
.oov8-uc{ display:block; width:100%; height:auto; direction:ltr; } .oov8-uc text{ font:600 14px/1 var(--body); fill:var(--ink); } .oov8-uc .oov8-ut{ font-weight:800; }
.oov8-ub{ fill:none; stroke:var(--graphite); stroke-width:1.6; } .oov8-uo{ fill:var(--paper); stroke:var(--ink); stroke-width:1.5; } .oov8-ul{ stroke:var(--graphite); stroke-width:1.5; } .oov8-um circle, .oov8-um path{ fill:none; stroke:var(--ink); stroke-width:1.8; stroke-linecap:round; }
.oov8-us{ fill:color-mix(in srgb, var(--fig-k) 22%, var(--paper)); stroke:var(--fig-k); stroke-width:2; } line.oov8-uh{ stroke:var(--fig-k); stroke-width:2.6; } g.oov8-uh circle, g.oov8-uh path{ stroke:var(--fig-k); stroke-width:2.6; }
.oov8-story{ font:500 .92rem/1.95 var(--body); color:var(--ink); border:1.5px solid var(--line); border-radius:9px; background:var(--paper); padding:6px 9px; } .oov8-story button{ display:inline; font:inherit; line-height:1.4; color:inherit; border:0; border-bottom:2px dotted var(--graphite); background:none; padding:2px 2px; cursor:pointer; }
.oov8-story button.oov8-a{ background:var(--fig-s); color:#fff; border-radius:6px; border-bottom:0; padding:2px 6px; } .oov8-story button.oov8-c{ background:color-mix(in srgb, var(--ok) 20%, var(--paper)); border:1.5px solid var(--ok); border-radius:14px; padding:1px 7px; } .oov8-story button.oov8-x{ border-bottom-color:var(--pen); text-decoration:line-through; }
.oov8-chips{ display:flex; flex-wrap:wrap; gap:5px; } .oov8-chips button{ font:600 .78rem/1.15 var(--body); padding:4px 9px; min-height:32px; border:1.5px solid var(--line); border-radius:16px; background:var(--paper); color:var(--ink); cursor:pointer; } .oov8-chips button[aria-pressed="true"]{ border-color:var(--fig-k); box-shadow:0 0 0 1.5px var(--fig-k); }
.oov8-form{ border:2px solid var(--graphite); border-radius:4px; background:var(--paper); display:grid; } .oov8-form button{ text-align:left; border:0; border-bottom:2px solid var(--graphite); background:none; color:var(--ink); padding:5px 8px; min-height:44px; cursor:pointer; font:600 .77rem/1.35 var(--body); } .oov8-form button:last-child{ border-bottom:0; } .oov8-form b{ display:block; font:800 .78rem/1.2 var(--body); color:var(--fig-k); } .oov8-form button:disabled{ cursor:default; }
.oov8-sym{ display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:6px; } .oov8-sym button{ height:74px; border:1.5px solid var(--line); border-radius:9px; background:var(--paper); color:var(--ink); cursor:pointer; display:grid; justify-items:center; align-content:center; gap:3px; font:700 .77rem/1.1 var(--body); padding:2px; } .oov8-sym button[aria-pressed="true"]{ border-color:var(--fig-k); box-shadow:0 0 0 1.5px var(--fig-k); }
.fig-stage .oov8-sym svg{ width:70px; height:42px; margin:0; } .oov8-k{ fill:var(--ink); stroke:var(--ink); } .oov8-o{ fill:var(--paper); stroke:var(--ink); stroke-width:1.8; stroke-linejoin:round; } .oov8-l{ fill:none; stroke:var(--ink); stroke-width:1.8; stroke-linejoin:round; stroke-linecap:round; }
.oov8-act{ display:block; width:100%; height:auto; } .oov8-act text{ font:600 14px/1 var(--body); fill:var(--ink); } .oov8-act .oov8-lt{ font-weight:800; } .oov8-act .oov8-gd{ font-weight:700; fill:var(--graphite); }
.oov8-ln{ stroke:var(--line); stroke-width:1.5; } .oov8-ar{ fill:none; stroke:var(--graphite); stroke-width:1.5; opacity:.55; } .oov8-hd{ fill:var(--graphite); opacity:.55; } .oov8-ar.oov8-p{ stroke:var(--fig-k); stroke-width:2.6; opacity:1; } .oov8-hd.oov8-p{ fill:var(--fig-k); opacity:1; }
.oov8-nd{ fill:var(--paper); stroke:var(--graphite); stroke-width:1.5; } .oov8-nd.oov8-p{ stroke:var(--fig-k); stroke-width:2; } .oov8-nd.oov8-q{ fill:color-mix(in srgb, var(--fig-k) 34%, var(--paper)); stroke:var(--fig-k); stroke-width:2.6; } .oov8-br{ fill:var(--graphite); } .oov8-br.oov8-p, .oov8-br.oov8-q{ fill:var(--fig-k); }
.oov8-ds{ fill:none; stroke:var(--graphite); stroke-width:1.5; stroke-dasharray:5 4; } .oov8-ds.oov8-p{ stroke:var(--fig-k); stroke-width:2.4; } .oov8-tap{ cursor:pointer; }
`;
  if (!document.getElementById('oov8-css')) { const s = document.createElement('style'); s.id = 'oov8-css'; s.textContent = CSS; document.head.appendChild(s); }
  const cx = (...a) => a.filter(Boolean).join(' ');
  const c = s => `<bdi dir="ltr"><code>${s}</code></bdi>`, L = s => `<span class="ltr">${s}</span>`;   // code and long English lines inside Arabic
  const Tabs = ({ list, i, set, label, off = [] }) => html`<div className="oov8-tabs" role="group" aria-label=${label}>${list.map((x, j) => html`<button key=${j} aria-pressed=${String(i === j)} disabled=${off.includes(j)} onClick=${() => set(j)}>${x}</button>`)}</div>`;
  const Frame = ({ en, ar, showAr, bar, children }) => html`<figure className="fig"><div className="fig-stage"><div className="oov8-w" dir="ltr">${children}</div></div><${Cap} en=${en} ar=${ar} showAr=${showAr} />${bar}</figure>`;
  function useRun(n, ms = 2200) {
    const [i, setI] = useState(calm() ? 1e6 : 0), [play, setPlay] = useState(!calm()), j = Math.min(i, n - 1);
    useEffect(() => { if (!play) return; if (j >= n - 1) { setPlay(false); return; } const t = setTimeout(() => setI(j + 1), ms); return () => clearTimeout(t); }, [j, play, n]);
    return [j, { go: k => { setPlay(false); setI(k); }, replay: () => { setI(0); setPlay(!calm()); }, reset: () => { setI(calm() ? 1e6 : 0); setPlay(!calm()); } }];
  }
  const RunBar = ({ n, i, ctl }) => html`<div className="fig-bar"><span className="oov8-n">Step ${i + 1} / ${n}</span><span className="grow"></span>
    <button className="fig-btn" onClick=${() => ctl.go(Math.max(0, i - 1))} disabled=${i === 0} aria-label="Previous step">‹ Back</button>
    <button className="fig-btn" onClick=${() => ctl.go(Math.min(n - 1, i + 1))} disabled=${i === n - 1} aria-label="Next step">Next ›</button>
    <button className="fig-btn" onClick=${ctl.replay}>↻ Replay</button></div>`;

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
    const ln = (a, i, side) => { const k = d[side ? 'right' : 'left'].indexOf(a), ay = (side ? g.R : g.L)[k]; return html`<line key=${a + i} x1=${side ? 268 : 52} y1=${ay - 4} x2=${side ? 241 : 79} y2=${g.cy[i]} className=${hot === a ? 'oov8-ul oov8-uh' : 'oov8-ul'} />`; };
    return html`<svg className="oov8-uc" viewBox=${`0 0 ${UCW} ${g.H}`} role="img" aria-label=${'Use case diagram: ' + d.box}><rect x="74" y="2" width="172" height=${g.H - 4} className="oov8-ub" /><text x="160" y="19" textAnchor="middle" className="oov8-ut">${d.box}</text>
      ${d.cases.map((c, i) => i < ovals && c[1].filter(on).map(a => ln(a, i, d.right.includes(a))))}
      ${d.cases.map((c, i) => i < ovals && html`<g key=${i}><ellipse cx="160" cy=${g.cy[i]} rx="81" ry=${g.hs[i] / 2} className=${c[1].length > 1 && lines && hot == null && c[1].every(on) ? 'oov8-uo oov8-us' : 'oov8-uo'} />${c[0].map((s, j) => html`<text key=${j} x="160" y=${g.cy[i] + 4.5 + (j - (c[0].length - 1) / 2) * 14} textAnchor="middle">${s}</text>`)}</g>`)}
      ${d.left.map((a, i) => html`<${Man} key=${a} x=${37} y=${g.L[i]} n=${a} cls=${hot === a ? 'oov8-um oov8-uh' : 'oov8-um'} />`)}${d.right.map((a, i) => html`<${Man} key=${a} x=${283} y=${g.R[i]} n=${a} cls=${hot === a ? 'oov8-um oov8-uh' : 'oov8-um'} />`)}</svg>`;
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
  /* ── section 3: the ATM diagram ── */
  const AT = [
    { l: [], h: null, en: 'One box with the name of the system, and <b>6 ovals</b> inside it. The three actors stand <b>outside</b>.', ar: 'مربع واحد عليه اسم الـ system، وجواه <b>6 ovals</b>. والتلات actors واقفين <b>بره</b>.' },
    { l: [C1], h: C1, k: 0 }, { l: [C1, TE], h: TE, k: 1 }, { l: [C1, TE, 'Bank'], h: 'Bank', k: 2 },
    { l: [C1, TE, 'Bank'], h: null, en: `Count the lines: 4 + 2 + 6 = <b>${ucLines(UCD.atm)}</b>. An actor does not have to be a person: the Bank is one too.`, ar: `عدّ الخطوط:${L(`4 + 2 + 6 = ${ucLines(UCD.atm)}`)}ومش لازم الـ actor يبقى بني آدم: الـ Bank كمان actor.` }];
  function Atm({ ar }) {
    const [i, ctl] = useRun(AT.length, 2800), s = AT[i], n = s.h ? ucLines(UCD.atm, s.h) : 0, nm = s.h ? s.h.replace('|', ' ') : '';
    const en = s.en || [`<b>${nm}</b>: ${n} lines, one to each case he takes part in: check, deposit, withdraw, transfer.`, `<b>${nm}</b>: ${n} lines. He provides maintenance and repairs.`, `<b>${nm}</b>: "All these use cases also involve Bank actor", so ${n} lines.`][s.k];
    const arr = s.ar || [`الـ <b>${nm}</b>: عليه ${n} خطوط، واحد لكل case بيشارك فيها.`, `الـ <b>${nm}</b>: عليه خطين بس، الصيانة والتصليح.`, `الـ <b>${nm}</b>: القصة بتقول إن كل الـ cases داخل فيها البنك، يعني ${n} خطوط.`][s.k];
    return html`<${Frame} showAr=${ar} en=${en} ar=${arr} bar=${html`<${RunBar} n=${AT.length} i=${i} ctl=${ctl} />`}><${UC} d=${UCD.atm} lines=${s.l} hot=${s.h} /></${Frame}>`;
  }

  /* ── section 4: find the actors and the cases ── */
  const ST = [['In a gym system, a '], ['member', 'a'], [' is able to '], ['book a class', 'c'], [', '], ['pay the subscription', 'c'], [' and '], ['view the schedule', 'c'], ['. A '], ['trainer', 'a'], [' is able to '], ['add a class', 'c'], [', '], ['cancel a class', 'c'], [' and '], ['view the schedule', 'c', 2], ['. The payment is made through the '], ['bank', 'a'], ['.']];
  const NA = ST.filter(x => x[1] === 'a').length, NC = ST.filter(x => x[1] === 'c' && !x[2]).length;
  function Story({ ar }) {
    const [tool, setTool] = useState(0), [got, setGot] = useState([]), [msg, setMsg] = useState(null), want = 'ac'[tool];
    const a = got.filter(i => ST[i][1] === 'a').length, sh = ST.findIndex(x => x[2]), first = ST.findIndex(x => x[0] === ST[sh][0]), k = got.filter(i => ST[i][1] === 'c').length - (got.includes(sh) && got.includes(first) ? 1 : 0), all = got.length === ST.filter(x => x[1]).length;
    const tap = i => { if (got.includes(i)) return; if (ST[i][1] !== want) { setMsg(tool ? 0 : 1); return; } setGot(got.concat(i)); setMsg(i === sh || i === first ? (got.includes(sh) || got.includes(first) ? 2 : 4) : ST[i][0] === 'bank' ? 3 : 4); };
    const M = all ? [`<b>${NA} actors and ${NC} ovals.</b> "view the schedule" is written twice but it is <b>one oval with two lines</b>.`, `<b>عندنا ${NA} actors و ${NC} ovals.</b> الـ case اللي مكتوبة مرتين بتترسم <b>oval واحدة وعليها خطين</b>.`] : msg === 0 ? ['That is a <b>who</b>, not a <b>what</b>. Change the tool to Actor.', 'ده <b>مين</b> مش <b>إيه</b>. غيّر الاختيار لـ Actor.'] : msg === 1 ? ['That is a <b>verb</b>: something the system does. Change the tool to Case.', 'ده <b>فعل</b>، حاجة الـ system بيعملها. غيّر الاختيار لـ Case.'] : msg === 2 ? ['Second time for the same words: a <b>shared case</b>. One oval, two lines.', 'نفس الكلام اتقال تاني، يعني دي <b>case مشتركة</b>: oval واحدة وخطين.'] : msg === 3 ? ['"through the bank": the noun after through, by or from is often a second actor.', `الكلام ${c('through the bank')}: الاسم اللي بعد through أو by أو from غالبًا actor تاني.`] : ['Choose a tool, then tap the underlined words.', 'اختار Actor أو Case، وبعدها اضغط على الكلام اللي تحته خط.'];
    return html`<${Frame} showAr=${ar} en=${M[0]} ar=${M[1]} bar=${html`<div className="fig-bar"><span className="oov8-n">${a} / ${NA} actors · ${k} / ${NC} ovals</span><span className="grow"></span><button className="fig-btn" onClick=${() => { setGot(ST.map((x, i) => i).filter(i => ST[i][1])); }}>Show all</button><button className="fig-btn" onClick=${() => { setGot([]); setMsg(null); }}>↻ Reset</button></div>`}>
      <${Tabs} list=${['Actor (who?)', 'Case (verb)']} i=${tool} set=${setTool} label="What are you marking" />
      <div className="oov8-story">${ST.map((x, i) => x[1] ? html`<button key=${i} className=${got.includes(i) ? 'oov8-' + x[1] : ''} onClick=${() => tap(i)}>${x[0]}</button>` : html`<span key=${i}>${x[0]}</span>`)}</div></${Frame}>`;
  }

  /* ── section 5: every past story, drawn ── */
  const TB = [['shop', 'Shop'], ['lib', 'Library'], ['att', 'Attend.'], ['hosp', 'Hospital'], ['pub', 'Story']];
  function Draw({ ar }) {
    const [m, setM] = useState(0), [i, ctl] = useRun(4, 2800), d = UCD[TB[m][0]], sh = d.cases.filter(k => k[1].length > 1), n = d.left.length + d.right.length, nl = d.left.reduce((q, a) => q + ucLines(d, a), 0), tot = ucLines(d);
    const S = [[`Box: <b>${d.box}</b>. Then the <b>${n} actors</b> outside it.`, `المربع عليه <b>${d.box}</b>، وبره المربع <b>${n} actors</b>.`], [`<b>${d.cases.length} ovals</b>, each one a short verb phrase.`, `جواه <b>${d.cases.length} ovals</b>، كل واحدة فعل قصير.`], [`The left side: ${nl} line${nl > 1 ? 's' : ''}.`, `الناحية الشمال: ${nl} خطوط.`],
      [`The right side: ${tot - nl}. Total <b>${tot} lines</b>. ${sh.length} shared oval${sh.length > 1 ? 's' : ''}, drawn <b>once</b> with two lines.`, `الناحية اليمين: ${tot - nl}. المجموع <b>${tot} خطوط</b>. وفيه ${sh.length} مشتركة، كل واحدة اترسمت <b>مرة واحدة</b> وعليها خطين.`]][i];
    return html`<${Frame} showAr=${ar} en=${S[0]} ar=${S[1]} bar=${html`<${RunBar} n=${4} i=${i} ctl=${ctl} />`}><${Tabs} list=${TB.map(x => x[1])} i=${m} set=${k => { setM(k); ctl.reset(); }} label="Story" />
      <${UC} d=${d} ovals=${i ? 99 : 0} lines=${i < 2 ? [] : i === 2 ? d.left : d.left.concat(d.right)} /></${Frame}>`;
  }

  /* ── section 6: include and extend ── */
  const OV = [['Add Student', 74, 32, 'Student, Registration', 'i'], ['Enroll in Class', 74, 92, 'Student, Registration, Financial Office', 'i'], ['Change St. Info', 74, 152, 'Student', 'i'], ['View St. Info', 74, 212, 'Student', 'i'], ['Verify Identity', 246, 122, '', ''], ['Purch. Textbook', 246, 32, 'Bookstore', 'e'], ['Transfer Credits', 246, 212, 'Student, Department', '']];
  const FULL = ['Add Student', 'Enroll in Class', 'Change Student Information', 'View Student Information', 'Verify Identity', 'Purchase Textbook', 'Transfer Credits'];
  const head = (x, y, u, v, cls) => { const g = Math.atan2(y - v, x - u), q = d => `${(x - 10 * Math.cos(g + d)).toFixed(1)} ${(y - 10 * Math.sin(g + d)).toFixed(1)}`; return html`<path d=${`M${q(.42)}L${x} ${y}L${q(-.42)}`} className=${cls} />`; };
  function IncExt({ ar }) {
    const [k, setK] = useState(0), o = OV[k], inc = k === 4 ? [0, 1, 2, 3] : o[4] === 'i' ? [k] : [], ext = k === 5 || k === 1;
    const T = k === 4 ? ['Four cases <b>always</b> need it, so each one <b>includes</b> Verify Identity. All the arrows point <b>to</b> it.', 'أربع cases محتاجينها <b>دايمًا</b>، فكل واحدة فيهم عاملة لها <b>include</b>. كل الأسهم رايحة <b>ليها</b>.'] : k === 5 ? ['It <b>extends</b> Enroll in Class: it adds to that case, only sometimes ‡. The arrow points to the case being extended. Actor: Bookstore.', 'دي بتعمل <b>extend</b> لـ Enroll in Class: بتزوّد عليها، أحيانًا بس ‡. السهم رايح للـ case اللي بيتزوّد عليها. الـ actor هو Bookstore.'] : k === 6 ? ['No dashed arrow at all. Actors: Student and Department.', 'مفيش عليها أي سهم متقطع. الـ actors: الـ Student والـ Department.']
      : [`<b>${FULL[k]}</b> includes Verify Identity: the dashed arrow points to the <b>included</b> case. Plain lines to: ${o[3]}.`, `الـ case دي عاملة <b>include</b> للـ Verify Identity: السهم المتقطع رايح للـ case <b>اللي جواها</b>. والخطوط العادية مع:${L(o[3])}`];
    return html`<${Frame} showAr=${ar} en=${T[0]} ar=${T[1]}><svg className="oov8-act" viewBox="0 0 320 240" role="img" aria-label="Student enrollment use cases with include and extend">
      ${[0, 1, 2, 3].map(j => { const p = inc.includes(j) ? ' oov8-p' : '', x1 = 143, y1 = OV[j][2], y2 = [112, 118, 126, 132][j], x2 = [192, 177, 177, 192][j]; return html`<g key=${j}><line x1=${x1} y1=${y1} x2=${x2} y2=${y2} className=${'oov8-ds' + p} />${head(x2, y2, x1, y1, 'oov8-ar' + p)}</g>`; })}
      <line x1="192" y1="42" x2="136" y2="78" className=${'oov8-ds' + (ext ? ' oov8-p' : '')} />${head(136, 78, 192, 42, 'oov8-ar' + (ext ? ' oov8-p' : ''))}
      <text x="246" y="158" textAnchor="middle" className="oov8-gd">${'<<include>>'}</text><text x="246" y="68" textAnchor="middle" className="oov8-gd">${'<<extend>>'}</text>
      ${OV.map((q, j) => html`<g key=${j} className="oov8-tap" onClick=${() => setK(j)}><ellipse cx=${q[1]} cy=${q[2]} rx="70" ry="20" className=${'oov8-nd' + (k === j ? ' oov8-q' : inc.includes(j) || (k !== 4 && inc.length && j === 4) || (k === 5 && j === 1) || (k === 1 && j === 5) ? ' oov8-p' : '')} /><text x=${q[1]} y=${q[2] + 5} textAnchor="middle">${q[0]}</text></g>`)}</svg>
      <div className="oov8-chips">${['Add', 'Enroll', 'Change', 'View', 'Verify', 'Purchase', 'Transfer'].map((x, j) => html`<button key=${j} aria-pressed=${String(k === j)} onClick=${() => setK(j)}>${x}</button>`)}</div></${Frame}>`;
  }

  /* ── section 7: the three areas ── */
  const FL = [['Use case name', 0], ['Preconditions', 2], ['Unique ID', 0], ['Information for steps', 1], ['Triggering event', 0], ['Postconditions', 2], ['Actor(s)', 0], ['Risk', 2], ['Trigger type', 0], ['Main path', 1], ['Assumptions', 2], ['Area', 0], ['Outstanding issues', 2], ['Description', 0], ['Requirements met', 2], ['Priority', 2]];
  const AR3 = ['Header', 'Steps performed', 'Footer'];
  function Areas({ ar }) {
    const [d, setD] = useState([]), [k, setK] = useState(0), [m, setM] = useState(null), left = FL.map((x, i) => i).filter(i => !d.includes(i)), cur = left.includes(k) ? k : left[0];
    const put = a => { if (cur == null) return; if (FL[cur][1] === a) { setM(['ok', cur]); setD(d.concat(cur)); } else setM(['no', cur]); };
    const WHY = [['it identifies the case or who starts it', 'لأنها بتعرّف الـ case أو مين بيبدأها'], ['it is what happens, and the data it needs', 'لأنها اللي بيحصل والبيانات اللي محتاجها'], ['it is a condition, an assumption, a question or other information', 'لأنها شرط أو افتراض أو سؤال أو معلومة زيادة']];
    const T = cur == null ? ['The form is complete: <b>header, steps, footer</b>. Preconditions are in the footer even though they come first in time.', 'الفورم كملت: <b>header</b> و <b>steps</b> و <b>footer</b>. والـ preconditions في الـ footer مع إنها بتحصل الأول.'] : !m ? [`Where does <b>${FL[cur][0]}</b> go? Tap one of the three areas.`, `الخانة ${c(FL[cur][0])} مكانها فين؟ اضغط على واحد من التلات أجزاء.`] : m[0] === 'ok' ? [`Right: <b>${FL[m[1]][0]}</b>, because ${WHY[FL[m[1]][1]][0]}. Next: <b>${FL[cur][0]}</b>.`, `صح: ${c(FL[m[1]][0])} ${WHY[FL[m[1]][1]][1]}. اللي بعدها: ${c(FL[cur][0])}`] : [`Not there. Ask: does <b>${FL[cur][0]}</b> name the case, tell a step, or add a condition or a note?`, `مش هنا. اسأل نفسك: ${c(FL[cur][0])} بتعرّف الـ case، ولا بتحكي خطوة، ولا شرط وملاحظة؟`];
    return html`<${Frame} showAr=${ar} en=${T[0]} ar=${T[1]} bar=${html`<div className="fig-bar"><span className="oov8-n">${d.length} / ${FL.length}</span><span className="grow"></span><button className="fig-btn" onClick=${() => { setD(FL.map((x, i) => i)); setM(null); }}>Show all</button><button className="fig-btn" onClick=${() => { setD([]); setM(null); setK(0); }}>↻ Reset</button></div>`}>
      <div className="oov8-form">${AR3.map((n, a) => html`<button key=${a} disabled=${cur == null} onClick=${() => put(a)}><b>${a + 1}. ${n}</b>${d.filter(i => FL[i][1] === a).map(i => FL[i][0]).join(' · ') || ' '}</button>`)}</div>
      <div className="oov8-chips">${left.slice(0, 6).map(i => html`<button key=${i} aria-pressed=${String(i === cur)} onClick=${() => { setK(i); setM(null); }}>${FL[i][0]}</button>`)}</div></${Frame}>`;
  }

  /* ── section 10: the symbols ── */
  const AW = (a, b, x, y) => html`<g key=${a + '-' + b}><path d=${`M${a} ${b}L${x} ${y}`} className="oov8-l" />${head(x, y, a, b, 'oov8-l')}</g>`;
  const SY = [
    ['Start', html`<circle cx="35" cy="21" r="10" className="oov8-k" />`, 'A <b>filled black circle</b>, alone. The initial state, one only.', 'دايرة سودا <b>مليانة</b> لوحدها. البداية، وواحدة بس.'],
    ['Process', html`<rect x="6" y="8" width="58" height="26" rx="10" className="oov8-o" />`, 'A rectangle with <b>rounded corners</b>: an activity, manual or automated.', 'مستطيل <b>أركانه مدوّرة</b>: نشاط، يدوي أو أوتوماتيك.'],
    ['Decision', html`<path d="M35 3L62 21L35 39L8 21Z" className="oov8-o" />`, 'A <b>diamond</b>: a question. <b>One</b> arrow in, one arrow <b>out for each answer</b>, with a guard such as [Valid PIN].', `معيّن: سؤال. بيدخله سهم <b>واحد</b>، وبيخرج <b>سهم لكل إجابة</b> وعليه guard زي ${c('[Valid PIN]')}.`],
    ['Database', html`<path d="M62 8H10V34H62M20 8V34" className="oov8-l" />`, 'On the slide: a rectangle <b>open on one side</b> with a line inside, or a thick bar. In the book the bar is a fork or a join ‡.', 'في السلايد: مستطيل <b>مفتوح من ناحية</b> وجواه خط، أو bar تخين. في الكتاب الـ bar ده fork أو join ‡.'],
    ['Directions', html`<g>${AW(10, 12, 44, 12)}${AW(60, 30, 26, 30)}</g>`, 'Arrows: left, right, down, up. The flow from one activity to the next.', 'أسهم: شمال ويمين وتحت وفوق. الطريق من نشاط للي بعده.'],
    ['End', html`<g><circle cx="35" cy="21" r="14" className="oov8-o" /><circle cx="35" cy="21" r="8" className="oov8-k" /></g>`, 'A black circle <b>inside a bigger empty circle</b>, like an eye. The final state.', 'دايرة سودا <b>جوه دايرة أكبر فاضية</b>، زي العين. النهاية.'],
    ['Fork', html`<g><rect x="8" y="17" width="54" height="5" className="oov8-k" />${AW(35, 1, 35, 15)}${AW(18, 23, 18, 40)}${AW(52, 23, 52, 40)}</g>`, 'Book: a synchronization bar. <b>One</b> arrow in, <b>several</b> out: the activities run at the same time.', 'الكتاب: <b>سهم واحد</b> داخل و<b>كذا سهم</b> خارجين، والأنشطة بتشتغل في نفس الوقت.'],
    ['Join', html`<g><rect x="8" y="20" width="54" height="5" className="oov8-k" />${AW(18, 1, 18, 18)}${AW(52, 1, 52, 18)}${AW(35, 26, 35, 41)}</g>`, 'Book: <b>several</b> arrows in, <b>one</b> out. It waits for all of them.', 'الكتاب: <b>كذا سهم</b> داخلين و<b>واحد</b> خارج. بيستنى الكل.'],
    ['Merge', html`<g><path d="M35 9L52 21L35 33L18 21Z" className="oov8-o" />${AW(2, 6, 23, 16)}${AW(68, 6, 47, 16)}${AW(35, 33, 35, 42)}</g>`, 'Book: the diamond again, but <b>several</b> arrows go in and <b>one</b> goes out.', 'الكتاب: نفس المعيّن، بس <b>كذا سهم</b> داخلين و<b>واحد</b> خارج.']];
  function Symbols({ ar }) {
    const [k, setK] = useState(0), [hide, setHide] = useState(false), s = SY[k];
    return html`<${Frame} showAr=${ar} en=${`<b>${s[0]}.</b> ${s[2]}`} ar=${`الـ <b>${s[0]}</b>: ${s[3]}`} bar=${html`<div className="fig-bar"><span className="oov8-n">6 from the lecture, 3 from the book</span><span className="grow"></span><button className="fig-btn" onClick=${() => setHide(!hide)}>${hide ? 'Show names' : 'Hide names'}</button></div>`}>
      <div className="oov8-sym">${SY.map((x, j) => html`<button key=${j} aria-pressed=${String(k === j)} aria-label=${x[0]} onClick=${() => setK(j)}><svg viewBox="0 0 70 42" aria-hidden="true">${x[1]}</svg>${hide && k !== j ? '?' : x[0]}</button>`)}</div></${Frame}>`;
  }

  /* ── section 11: the ATM activity diagram, three scenarios ── */
  const LX = [52, 160, 264], ND = { s: ['c', 0, 34], ins: ['a', 0, 62, 'Insert Card'], pin: ['a', 0, 98, 'Enter PIN'], vp: ['a', 2, 98, 'Verify PIN'], d1: ['d', 2, 134], amt: ['a', 0, 152, 'Enter Amount'], vf: ['a', 2, 178, 'Verify Funds'], d2: ['d', 2, 214], fk: ['b', 0, 214], tf: ['a', 0, 246, 'Take Funds'], rf: ['a', 2, 252, 'Rem. Funds'], jn: ['b', 1, 280], lg: ['a', 1, 306, 'Log Out'], ej: ['a', 1, 340, 'Eject Card'], tc: ['a', 0, 340, 'Take Card'], e: ['e', 0, 312] };
  const ED = { 's-ins': 'M52 41V49', 'ins-pin': 'M52 75V85', 'pin-vp': 'M100 98H216', 'vp-d1': 'M264 111V122', 'd1-amt': 'M248 134H120V152H100', 'amt-vf': 'M80 165V178H216', 'vf-d2': 'M264 191V202', 'd2-fk': 'M248 214H92', 'fk-tf': 'M40 217V233', 'fk-rf': 'M80 217V228H196V252H216', 'tf-jn': 'M100 246H140V277', 'rf-jn': 'M250 265V270H180V277', 'd1-jn': 'M280 134H318V290H190V283', 'd2-jn': 'M280 214H318', 'jn-lg': 'M160 283V293', 'lg-ej': 'M160 319V327', 'ej-tc': 'M112 340H100', 'tc-e': 'M52 327V321' };
  const G = { ok: [['s'], ['ins'], ['pin'], ['vp'], ['d1'], ['amt'], ['vf'], ['d2'], ['fk'], ['tf', 'rf'], ['jn'], ['lg'], ['ej'], ['tc'], ['e']], pin: [['s'], ['ins'], ['pin'], ['vp'], ['d1'], ['jn'], ['lg'], ['ej'], ['tc'], ['e']], fund: [['s'], ['ins'], ['pin'], ['vp'], ['d1'], ['amt'], ['vf'], ['d2'], ['jn'], ['lg'], ['ej'], ['tc'], ['e']] };
  const CP = { s: ['Start.', 'البداية.'], ins: ['Account Holder: <b>Insert Card</b>.', 'صاحب الحساب: <b>Insert Card</b>.'], pin: ['Account Holder: <b>Enter PIN</b>.', 'صاحب الحساب: <b>Enter PIN</b>.'], vp: ['We cross to the Bank Server: <b>Verify PIN</b>.', 'عدّينا للـ Bank Server: <b>Verify PIN</b>.'], amt: ['Back to the Account Holder: <b>Enter Withdrawal Amount</b>.', 'رجعنا لصاحب الحساب: <b>Enter Withdrawal Amount</b>.'], vf: ['Bank Server: <b>Verify Sufficient Funds</b>.', 'الـ Bank Server: <b>Verify Sufficient Funds</b>.'], fk: ['A <b>fork</b>: one arrow in, two out.', 'ده <b>fork</b>: سهم داخل واتنين خارجين.'], tf: ['At the same time: <b>Take Funds</b> and <b>Remove Funds From Account</b>.', 'في نفس الوقت: <b>Take Funds</b> و <b>Remove Funds From Account</b>.'], lg: ['ATM: <b>Log Session Out</b>.', 'الـ ATM: <b>Log Session Out</b>.'], ej: ['ATM: <b>Eject Card</b>. The card comes back in every scenario.', 'الـ ATM: <b>Eject Card</b>. الكارت بيرجع في كل الحالات.'], tc: ['Account Holder: <b>Take Card</b>.', 'صاحب الحساب: <b>Take Card</b>.'], e: ['End. Every path reaches it.', 'النهاية. كل الطرق بتوصل لها.'] };
  function Flow({ ar }) {
    const [m, setM] = useState(0), key = ['ok', 'pin', 'fund'][m], P = G[key], [i, ctl] = useRun(P.length, 1700), now = P[i], seen = new Set(P.slice(0, i + 1).flat()), ed = new Set();
    for (let j = 1; j <= i; j++) P[j - 1].forEach(a => P[j].forEach(b => { if (ED[a + '-' + b]) ed.add(a + '-' + b); }));
    const err = key !== 'ok', q = now[0], T = q === 'd1' ? (key === 'pin' ? ['<b>[Invalid PIN]</b>: a location of a possible error. We leave the normal path.', `اخترنا ${c('[Invalid PIN]')}: ده مكان خطأ محتمل، وخرجنا من الطريق العادي.`] : ['Diamond 1, guard <b>[Valid PIN]</b>.', `أول معيّن، والـ guard هو ${c('[Valid PIN]')}.`]) : q === 'd2' ? (key === 'fund' ? ['<b>[Insufficient Funds]</b>: the same exit as a wrong PIN. No money, no change in the account.', `اخترنا ${c('[Insufficient Funds]')}: نفس مخرج الـ PIN الغلط. مفيش فلوس والحساب متغيرش.`] : ['Diamond 2, guard <b>[Sufficient Funds]</b>.', `تاني معيّن، والـ guard هو ${c('[Sufficient Funds]')}.`]) : q === 'jn' ? (err ? ['The error path arrives at the same bar in the ATM lane.', 'طريق الخطأ بيوصل لنفس الـ bar في عمود الـ ATM.'] : ['A <b>join</b>: both activities are finished, one arrow goes out.', 'ده <b>join</b>: الاتنين خلصوا، وسهم واحد خارج.']) : CP[q];
    const cl = k => now.includes(k) ? ' oov8-q' : seen.has(k) ? ' oov8-p' : '';
    const nd = (k, [t, l, y, s]) => { const x = LX[l]; return html`<g key=${k}>${t === 'a' ? html`<rect x=${x - 48} y=${y - 13} width="96" height="26" rx="10" className=${'oov8-nd' + cl(k)} /><text x=${x} y=${y + 5} textAnchor="middle">${s}</text>` : t === 'd' ? html`<path d=${`M${x} ${y - 12}L${x + 16} ${y}L${x} ${y + 12}L${x - 16} ${y}Z`} className=${'oov8-nd' + cl(k)} />` : t === 'b' ? html`<rect x=${x - 40} y=${y - 3} width="80" height="6" className=${'oov8-br' + cl(k)} />` : html`${t === 'e' && html`<circle cx=${x} cy=${y} r="9" className=${'oov8-nd' + cl(k)} />`}<circle cx=${x} cy=${y} r=${t === 'e' ? 5 : 7} className=${'oov8-br' + cl(k)} />`}</g>`; };
    const ar2 = (k, d) => { const p = ed.has(k) ? ' oov8-p' : '', n = d.match(/[MHV][\d. ]+/g); let x = 0, y = 0, u = 0, v = 0; n.forEach(z => { u = x; v = y; const a = z.slice(1).trim().split(/\s+/).map(Number); if (z[0] === 'M') [x, y] = a; else if (z[0] === 'H') x = a[0]; else y = a[0]; }); return html`<g key=${k}><path d=${d} className=${'oov8-ar' + p} />${k !== 'd2-jn' && head(x, y, u, v, 'oov8-ar' + p)}</g>`; };
    return html`<${Frame} showAr=${ar} en=${T[0]} ar=${T[1]} bar=${html`<${RunBar} n=${P.length} i=${i} ctl=${ctl} />`}><${Tabs} list=${['All is well', 'Wrong PIN', 'Not enough money']} i=${m} set=${k => { setM(k); ctl.reset(); }} label="Scenario" />
      <svg className="oov8-act" viewBox="0 0 320 356" role="img" aria-label="Activity diagram of the ATM with three lanes"><line x1="106" y1="2" x2="106" y2="354" className="oov8-ln" /><line x1="214" y1="2" x2="214" y2="354" className="oov8-ln" />${['Holder', 'ATM', 'Bank Server'].map((x, j) => html`<text key=${x} x=${LX[j]} y="15" textAnchor="middle" className="oov8-lt">${x}</text>`)}
        ${Object.entries(ED).map(([k, d]) => ar2(k, d))}${key === 'fund' && ed.has('d2-jn') && html`<path d="M318 214V290H190V283" className="oov8-ar oov8-p" />`}${Object.entries(ND).map(([k, v]) => nd(k, v))}
        <text x="172" y="129" textAnchor="middle" className="oov8-gd">Valid</text><text x="172" y="209" textAnchor="middle" className="oov8-gd">Sufficient</text></svg></${Frame}>`;
  }

  Object.assign(window.FIGS = window.FIGS || {}, { 'oo-atmcase': Atm, 'oo-storypick': Story, 'oo-ucdraw': Draw, 'oo-incext': IncExt, 'oo-areas': Areas, 'oo-symbols': Symbols, 'oo-atmflow': Flow });
})();

/* ── part L9 ── */
// Object Oriented Programming visuals, Lecture 9: the parts of a sequence diagram, the 19 messages of the ATM played one by one, the sequence diagrams of every final turned into communication diagrams message by
// message (and the opposite), the four relationships with "delete the whole", the ATM class diagram class by class, and Java code that redraws its class diagram as you change it.
(function () {
  const { useState, useEffect } = React;
  const { html, Cap, calm } = window.FIGKIT;
  const CSS = `
.oov9-w{ max-width:440px; margin:0 auto; color:var(--ink); display:grid; gap:8px; }
.oov9-w > *{ min-width:0; }
.oov9-tabs{ display:flex; gap:4px; }
.oov9-tabs button{ flex:1 1 auto; min-width:0; font:700 .78rem/1.15 var(--body); min-height:36px; padding:4px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.oov9-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; } .oov9-tabs button:disabled{ opacity:.4; cursor:default; }
.oov9-seg{ display:grid; grid-template-columns:104px minmax(0,1fr); gap:6px; align-items:center; font:600 .78rem/1.2 var(--body); } .oov9-seg .oov9-tabs button{ min-height:31px; }
.oov9-code{ margin:0; font:500 .8rem/1.48 var(--mono); font-variant-ligatures:none; background:var(--paper); border:1.5px solid var(--line); border-radius:8px; padding:5px 0; white-space:pre; overflow:hidden; }
.oov9-code > div{ padding:0 7px; border-left:4px solid transparent; min-height:1.48em; }
.oov9-code > div.oov9-on{ background:color-mix(in srgb, var(--fig-k) 22%, var(--paper)); border-color:var(--fig-k); font-weight:700; }
.oov9-code > div.oov9-bad{ background:color-mix(in srgb, var(--pen) 16%, var(--paper)); border-color:var(--pen); } .oov9-code > div.oov9-dim{ opacity:.45; } .oov9-code > div.oov9-ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 14%, var(--paper)); }
.oov9-scr{ border:1.5px solid var(--graphite); border-radius:8px; background:var(--paper); padding:5px 9px; font:600 .82rem/1.4 var(--mono); min-height:48px; overflow-wrap:anywhere; }
.oov9-scr small{ display:block; font:700 .75rem/1.25 var(--body); color:var(--graphite); }
.oov9-ver{ border-radius:8px; border:2px solid var(--line); background:var(--paper); padding:6px 9px; font:700 .84rem/1.3 var(--body); } .oov9-ver.oov9-ok{ border-color:var(--ok); } .oov9-ver.oov9-no{ border-color:var(--pen); }
.oov9-ver span{ display:block; font:600 .76rem/1.35 var(--mono); overflow-wrap:anywhere; }
.oov9-n{ font:600 .78rem/1 var(--body); color:var(--graphite); font-variant-numeric:tabular-nums; }
.oov9-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.oov9-obj{ border:1.8px solid var(--graphite); border-radius:9px; background:var(--paper); padding:5px 7px 7px; font:600 .78rem/1.35 var(--mono); min-width:0; } .oov9-obj > b{ display:block; font:800 .78rem/1.3 var(--body); color:var(--fig-k); }
.oov9-obj.oov9-ghost{ border-style:dashed; opacity:.5; } .oov9-obj.oov9-hot{ border-color:var(--fig-k); box-shadow:0 0 0 1.5px var(--fig-k); }
.oov9-obj i{ font-style:normal; display:block; border-radius:5px; padding:1px 4px; } .oov9-obj i.oov9-chg{ background:color-mix(in srgb, var(--fig-k) 24%, var(--paper)); }
.oov9-lines{ display:grid; gap:2px; } .oov9-lines button{ display:block; width:100%; text-align:left; font:500 .8rem/1.3 var(--mono); font-variant-ligatures:none; white-space:pre; overflow:hidden; padding:1px 7px; min-height:20px; border:1.2px solid transparent; border-left:4px solid var(--line); border-radius:5px; background:var(--paper); color:var(--ink); cursor:pointer; }
.oov9-lines button.oov9-ok{ border-color:var(--ok); font-weight:700; } .oov9-lines button.oov9-no{ border-color:var(--graphite); opacity:.75; }
.oov9-try{ display:grid; gap:4px; } .oov9-try button{ display:grid; grid-template-columns:minmax(0,1fr) 24px; gap:4px; align-items:center; text-align:left; font:600 .8rem/1.3 var(--mono); font-variant-ligatures:none; padding:5px 8px; min-height:33px; border:1.5px solid var(--line); border-radius:8px; background:var(--paper); color:var(--ink); cursor:pointer; }
.oov9-try button b{ text-align:center; font:800 1rem/1 var(--body); } .oov9-try button.oov9-ok{ border-color:var(--ok); } .oov9-try button.oov9-ok b{ color:var(--ok); } .oov9-try button.oov9-no{ border-color:var(--pen); } .oov9-try button.oov9-no b{ color:var(--pen); } .oov9-try button.oov9-sel{ box-shadow:0 0 0 1.5px var(--fig-k); }
.oov9-sq{ display:block; width:100%; height:auto; direction:ltr; } .oov9-sq text{ font:600 14px/1 var(--body); fill:var(--ink); } .oov9-sq .oov9-st{ font-weight:600; paint-order:stroke; stroke:var(--paper); stroke-width:4px; stroke-linejoin:round; }
.oov9-sb{ fill:var(--paper); stroke:var(--ink); stroke-width:1.6; } .oov9-sl{ stroke:var(--graphite); stroke-width:1.4; stroke-dasharray:5 4; } .oov9-sa{ fill:var(--paper); stroke:var(--graphite); stroke-width:1.4; } .oov9-sx{ fill:none; stroke:var(--ink); stroke-width:2.2; stroke-linecap:round; }
.oov9-sm, .oov9-sk{ stroke:var(--ink); stroke-width:1.6; } .oov9-sd{ stroke-dasharray:5 4; } .oov9-sp{ fill:var(--ink); }
line.oov9-sh{ stroke:var(--fig-k); stroke-width:2.8; } polygon.oov9-sh{ fill:var(--fig-k); } .oov9-sq text.oov9-sh{ font-weight:800; fill:var(--fig-k); }
.oov9-chips{ display:flex; flex-wrap:wrap; gap:5px; } .oov9-chips button{ font:600 .78rem/1.15 var(--body); padding:4px 9px; min-height:32px; border:1.5px solid var(--line); border-radius:16px; background:var(--paper); color:var(--ink); cursor:pointer; } .oov9-chips button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.oov9-dg{ display:block; width:100%; height:auto; } .oov9-dg text{ font:600 14px/1 var(--body); fill:var(--ink); } .oov9-dg .oov9-m{ font-family:var(--mono); font-weight:600; font-size:14.6px; } .oov9-dg .oov9-b{ font-weight:800; }
.oov9-hi{ stroke:var(--fig-k) !important; stroke-width:3.2 !important; } .oov9-hf{ fill:color-mix(in srgb, var(--fig-k) 24%, var(--paper)) !important; stroke:var(--fig-k) !important; stroke-width:2.6 !important; }
.oov9-bx{ fill:var(--paper); stroke:var(--ink); stroke-width:1.6; } .oov9-ln{ fill:none; stroke:var(--ink); stroke-width:1.6; stroke-linejoin:round; } .oov9-fi{ fill:var(--ink); stroke:var(--ink); stroke-width:1.6; stroke-linejoin:round; } .oov9-em{ fill:var(--paper); stroke:var(--ink); stroke-width:1.6; stroke-linejoin:round; } .oov9-gone{ opacity:.16; } .oov9-tap{ cursor:pointer; } .oov9-lt{ stroke:var(--graphite); stroke-width:1.4; stroke-dasharray:5 4; }
.oov9-seg3 .oov9-seg{ grid-template-columns:62px minmax(0,1fr); } .oov9-seg3 .oov9-tabs button{ padding:4px 1px; }
`;
  if (!document.getElementById('oov9-css')) { const s = document.createElement('style'); s.id = 'oov9-css'; s.textContent = CSS; document.head.appendChild(s); }
  const cx = (...a) => a.filter(Boolean).join(' ');
  const c = s => `<bdi dir="ltr"><code>${s}</code></bdi>`, L = s => `<span class="ltr">${s}</span>`;   // code and long English lines inside Arabic
  const Tabs = ({ list, i, set, label, off = [] }) => html`<div className="oov9-tabs" role="group" aria-label=${label}>${list.map((x, j) => html`<button key=${j} aria-pressed=${String(i === j)} disabled=${off.includes(j)} onClick=${() => set(j)}>${x}</button>`)}</div>`;
  const Seg = p => html`<div className="oov9-seg"><span>${p.label}</span><${Tabs} ...${p} /></div>`;
  const Code = ({ lines, on = [], bad = [], dim = [], ok = [] }) => html`<div className="oov9-code">${lines.map((l, j) => html`<div key=${j} className=${cx(on.includes(j) && 'oov9-on', bad.includes(j) && 'oov9-bad', dim.includes(j) && 'oov9-dim', ok.includes(j) && 'oov9-ok')}>${l}</div>`)}</div>`;
  const Frame = ({ en, ar, showAr, bar, children }) => html`<figure className="fig"><div className="fig-stage"><div className="oov9-w" dir="ltr">${children}</div></div><${Cap} en=${en} ar=${ar} showAr=${showAr} />${bar}</figure>`;
  function useRun(n, ms = 2200) {
    const [i, setI] = useState(calm() ? 1e6 : 0), [play, setPlay] = useState(!calm()), j = Math.min(i, n - 1);
    useEffect(() => { if (!play) return; if (j >= n - 1) { setPlay(false); return; } const t = setTimeout(() => setI(j + 1), ms); return () => clearTimeout(t); }, [j, play, n]);
    return [j, { go: k => { setPlay(false); setI(k); }, replay: () => { setI(0); setPlay(!calm()); }, reset: () => { setI(calm() ? 1e6 : 0); setPlay(!calm()); } }];
  }
  const RunBar = ({ n, i, ctl }) => html`<div className="fig-bar"><span className="oov9-n">Step ${i + 1} / ${n}</span><span className="grow"></span>
    <button className="fig-btn" onClick=${() => ctl.go(Math.max(0, i - 1))} disabled=${i === 0} aria-label="Previous step">‹ Back</button>
    <button className="fig-btn" onClick=${() => ctl.go(Math.min(n - 1, i + 1))} disabled=${i === n - 1} aria-label="Next step">Next ›</button>
    <button className="fig-btn" onClick=${ctl.replay}>↻ Replay</button></div>`;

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
    return html`<svg className="oov9-sq" viewBox=${`0 0 320 ${H}`} role="img" aria-label=${'Sequence diagram: ' + d.o.map(s => s.replace(/\|/g, ' ')).join(', ')}>
      ${d.o.map((s, i) => { const u = use(i), L = s.split('|'); return html`<g key=${i}><rect x=${X(i) - bw / 2} y="2" width=${bw} height=${hh - 2} className="oov9-sb" />${L.map((q, j) => html`<text key=${j} x=${X(i)} y=${hh / 2 + 6 + (j - (L.length - 1) / 2) * 15} textAnchor="middle">${(j ? '' : pre) + q}</text>`)}
        <line x1=${X(i)} y1=${hh} x2=${X(i)} y2=${H - 8} className="oov9-sl" />${u && u[1] > u[0] && html`<rect x=${X(i) - 4} y=${u[0]} width="8" height=${u[1] - u[0]} className="oov9-sa" />`}${end && html`<path d=${`M${X(i) - 6} ${H - 14}l12 12m0 -12l-12 12`} className="oov9-sx" />`}</g>`; })}
      ${d.m.map((m, j) => { if (j < from || j >= from + R || j >= last) return null; const s = m[2] > m[1] ? 1 : -1, a = X(m[1]) + 4 * s, b = X(m[2]) - 4 * s, y = Y(j), t = (num ? j + 1 + ': ' : '') + m[0], w = t.length * 3.7 + 2, c = Math.max(w, Math.min(320 - w, (a + b) / 2)), h = hot === j ? ' oov9-sh' : '';
        return html`<g key=${j}><line x1=${a} y1=${y} x2=${b} y2=${y} className=${'oov9-sm' + h + (m[3] ? ' oov9-sd' : '')} /><polygon points=${sqTip(b, y, a, y)} className=${'oov9-sp' + h} /><text x=${c} y=${y - 5} textAnchor="middle" className=${'oov9-st' + h}>${t}</text></g>`; })}</svg>`;
  }
  // the same messages as a communication diagram: boxes at the corners TL, TR, BR, BL, one link for each pair that talks
  function Com({ d, k = 99, hot = -1 }) {
    const P = [[48, 24], [272, 24], [272, 196], [48, 196]], last = Math.min(k, d.m.length), pair = {}; d.m.forEach((m, j) => { if (j < last) { const p = [m[1], m[2]].sort().join(''); (pair[p] = pair[p] || []).push(j); } });
    const AR = { '01': ['→', '←'], 12: ['↓', '↑'], 23: ['←', '→'], '03': ['↓', '↑'], 13: ['↙', '↗'] };
    const at = { '01': (i, n) => [160, i < 2 ? (n > 1 ? [13, 29][i] : 29) : 52 + (i - 2) * 17, 'middle'], 12: (i, n) => [265, 110 + (i - (n - 1) / 2) * 18 + (pair['13'] ? 26 : 0), 'end'], 23: (i, n) => [160, n > 1 && i ? 214 : 188, 'middle'], '03': i => [56, 162 + i * 18, 'start'], 13: i => [150 - i * 20, 90 + i * 18, 'end'] };
    const nm = s => s.split('|');
    return html`<svg className="oov9-sq" viewBox="0 0 320 226" role="img" aria-label="Communication diagram">
      ${Object.keys(pair).map(p => { const [a, b] = [P[+p[0]], P[+p[1]]]; return html`<line key=${p} x1=${a[0]} y1=${a[1] + (p === '01' ? 12 : 0)} x2=${b[0]} y2=${b[1] + (p === '01' ? 12 : 0)} className=${'oov9-sk' + (pair[p].includes(hot) ? ' oov9-sh' : '')} />`; })}
      ${d.o.map((s, i) => html`<g key=${i}><rect x=${P[i][0] - 46} y=${P[i][1] - 22} width="92" height="50" className="oov9-sb" />${nm(s).map((q, j, L) => html`<text key=${j} x=${P[i][0]} y=${P[i][1] + 8 + (j - (L.length - 1) / 2) * 15} textAnchor="middle">${(j ? '' : '::') + q}</text>`)}</g>`)}
      ${Object.entries(pair).map(([p, v]) => v.map((j, i) => { const m = d.m[j], g = at[p](i, v.length), f = m[1] < m[2] ? 0 : 1; return html`<text key=${j} x=${g[0]} y=${g[1]} textAnchor=${g[2]} className=${'oov9-st' + (hot === j ? ' oov9-sh' : '')}>${j + 1}: ${m[0]} ${AR[p][f]}</text>`; }))}</svg>`;
  }
  const links = (d, k = 99) => { const r = []; d.m.slice(0, k).forEach((m, j) => { const a = Math.min(m[1], m[2]), b = Math.max(m[1], m[2]), f = r.find(x => x[0] === a && x[1] === b); if (f) f[2].push(j + 1); else r.push([a, b, [j + 1]]); }); return r; };
  const nm = s => s.replace('manage-|ment', 'management').replace(/\|/g, ' ');
  /* ── section 0: the parts ── */
  const PT = [['Object', 'A box at the top: <b>who takes part</b>. An actor may be a stick figure.', 'المربع اللي فوق: <b>مين مشارك</b>. والـ actor ممكن يترسم stick figure.'], ['Lifeline', 'A <b>dashed vertical line</b>: the time from creation until destruction.', 'خط <b>متقطع بالطول</b>: الوقت من ساعة ما الـ object اتعمل لحد ما انتهى.'], ['Activation bar', 'A <b>thin rectangle</b> on the lifeline (focus of control): the object is <b>busy</b> doing something.', 'مستطيل <b>رفيع</b> على الـ lifeline (اسمه كمان focus of control): الـ object <b>مشغول</b>.'], ['Message', 'A horizontal arrow with a name and ( ). It is a <b>method of the receiving class</b>.', 'سهم بالعرض عليه اسم وقوسين. وهو <b>method في الـ class اللي بيستقبل</b>.'], ['Return', 'An arrow <b>back</b>, sometimes dashed: the answer to a message.', 'سهم <b>راجع</b>، ساعات متقطع: الرد على الـ message.'], ['X', 'At the bottom of the lifeline: the object is <b>destroyed</b>.', 'في آخر الـ lifeline: الـ object <b>انتهى</b>.']];
  function Parts({ ar }) {
    const [k, setK] = useState(0), on = (j, c) => c + (k === j ? ' oov9-hi' : '');
    const tap = j => ({ className: 'oov9-tap', onClick: () => setK(j) });
    return html`<${Frame} showAr=${ar} en=${`<b>${PT[k][0]}.</b> ${PT[k][1]}`} ar=${`الـ <b>${PT[k][0]}</b>: ${PT[k][2]}`}><svg className="oov9-dg" viewBox="0 0 320 210" role="img" aria-label="Parts of a sequence diagram">
      <g ...${tap(1)}>${[76, 244].map(x => html`<g key=${x}><rect x=${x - 14} y="36" width="28" height="160" fill="transparent" /><line x1=${x} y1="36" x2=${x} y2="188" className=${on(1, 'oov9-lt')} /></g>`)}</g>
      <g ...${tap(0)}>${[[76, 'customer'], [244, 'Account']].map(([x, s]) => html`<g key=${x}><rect x=${x - 60} y="3" width="120" height="33" className=${'oov9-bx' + (k === 0 ? ' oov9-hf' : '')} /><text x=${x} y="24" textAnchor="middle">:: ${s}</text></g>`)}</g>
      <g ...${tap(2)}>${[76, 244].map(x => html`<rect key=${x} x=${x - 5} y="66" width="10" height="92" className=${'oov9-bx' + (k === 2 ? ' oov9-hf' : '')} />`)}</g>
      <g ...${tap(3)}><rect x="84" y="58" width="152" height="32" fill="transparent" /><line x1="81" y1="84" x2="237" y2="84" className=${on(3, 'oov9-ln')} /><polygon points="239,84 229,79 229,89" className="oov9-fi" /><text x="160" y="77" textAnchor="middle" className=${k === 3 ? 'oov9-b' : ''}>withdraw(200)</text></g>
      <g ...${tap(4)}><rect x="84" y="112" width="152" height="32" fill="transparent" /><line x1="239" y1="138" x2="83" y2="138" className=${on(4, 'oov9-lt')} /><path d="M92 133L82 138L92 143" className="oov9-ln" /><text x="160" y="131" textAnchor="middle" className=${k === 4 ? 'oov9-b' : ''}>return</text></g>
      <g ...${tap(5)}>${[76, 244].map(x => html`<path key=${x} d=${`M${x - 7} 188l14 14m0 -14l-14 14`} className=${on(5, 'oov9-ln')} />`)}</g></svg>
      <div className="oov9-chips">${PT.map((p, j) => html`<button key=${j} aria-pressed=${String(k === j)} onClick=${() => setK(j)}>${p[0]}</button>`)}</div></${Frame}>`;
  }

  /* ── section 2: the 19 messages ── */
  const ATM = { o: ['C :|customer', 'A : ATM', 'Accnt :|Account', 'CKA :|Checking|Account'], m: [['Insert ATM Card()', 0, 1], ['Request Pin()', 1, 0], ['Pin Entered()', 0, 1], ['verify pin()', 1, 2], ['Pin OK()', 2, 1], ['Request Option()', 1, 0], ['Option Entered()', 0, 1], ['Request Amount()', 1, 0], ['Amount Entered()', 0, 1], ['Process Transaction()', 1, 2], ['withdraw checking account()', 2, 3], ['withdraw successful()', 3, 2], ['Transaction Successful()', 2, 1], ['Dispense Cash()', 1, 0], ['Request take cash()', 1, 0], ['take cash()', 0, 1], ['Request Continuation()', 1, 0], ['Terminate()', 0, 1], ['Print Receipt()', 1, 0]] };
  const PH = [[3, 'The card and the PIN.', 'الكارت والـ PIN.'], [5, 'The ATM cannot check a PIN itself: it <b>asks the Account</b>.', 'الـ ATM مش بيعرف يراجع الـ PIN لوحده، <b>فبيسأل الـ Account</b>.'], [9, 'The option and the amount.', 'العملية والمبلغ.'], [13, 'The transaction goes to the Account, which withdraws from the <b>Checking Account</b>.', 'العملية راحت للـ Account، وهو بيسحب من الـ <b>Checking Account</b>.'], [19, 'Cash, continuation, terminate and receipt.', 'الفلوس، وتكمّل ولا لأ، والإنهاء والإيصال.']];
  function AtmSeq({ ar }) {
    const N = ATM.m.length, [i, ctl] = useRun(N, 1700), m = ATM.m[i], p = PH.find(x => i < x[0]), who = j => ['customer', 'ATM', 'Account', 'Checking Account'][j];
    return html`<${Frame} showAr=${ar} en=${`<b>${i + 1}. ${m[0]}</b> from ${who(m[1])} to ${who(m[2])}. ${p[1]}`} ar=${`الـ message رقم ${i + 1}:${L(`${m[0]}: ${who(m[1])} → ${who(m[2])}`)}${p[2]}`} bar=${html`<${RunBar} n=${N} i=${i} ctl=${ctl} />`}>
      <${Seq} d=${ATM} k=${i + 1} from=${Math.max(0, i - 5)} rows=${6} num=${true} hot=${i} pre="" /></${Frame}>`;
  }

  /* ── section 6: from one diagram to the other ── */
  const PP = [['f24', 'Final 24/25'], ['f23', '23/24'], ['f22b', '22/23 First'], ['f22a', '22/23 Second'], ['f21', '21/22'], ['e8', 'Sheet 8']];
  function Turn({ ar }) {
    const [p, setP] = useState(0), [v, setV] = useState(0), d = SQ[PP[p][0]], N = d.m.length, [i, ctl] = useRun(N, 2000), m = d.m[i], lk = links(d, i + 1), me = lk.find(x => x[2].includes(i + 1)), fresh = me[2].length === 1, all = links(d).length;
    const A = nm(d.o[m[1]]), B = nm(d.o[m[2]]);
    const en = `<b>${i + 1}: ${m[0]}</b> from ${A} to ${B}. ${fresh ? 'They talk for the first time: draw <b>a new link</b>.' : 'They already have a link: write the message <b>on the same link</b>.'}${i === N - 1 ? ` Finished: ${N} messages, <b>${all} links</b>.` : ''}`;
    const arr = `الـ message رقم ${i + 1}:${L(`${m[0]}: ${A} → ${B}`)}${fresh ? 'أول مرة يكلموا بعض: ارسم <b>link جديد</b>.' : 'بينهم link خلاص: اكتبها على <b>نفس الـ link</b>.'}${i === N - 1 ? ` خلصنا: ${N} messages و <b>${all} links</b>.` : ''}`;
    return html`<${Frame} showAr=${ar} en=${en} ar=${arr} bar=${html`<${RunBar} n=${N} i=${i} ctl=${ctl} />`}>
      <div className="fig-bar"><button className="fig-btn" onClick=${() => { setP((p + 1) % PP.length); ctl.reset(); }}>${PP[p][1]} (${p + 1}/${PP.length}) ›</button><span className="grow"></span><button className="fig-btn" aria-pressed=${String(!!v)} onClick=${() => setV(1 - v)}>⇄ ${v ? 'Sequence' : 'Communication'}</button></div>
      ${v ? html`<${Com} d=${d} k=${i + 1} hot=${i} />` : html`<${Seq} d=${d} k=${i + 1} num=${true} hot=${i} />`}</${Frame}>`;
  }

  /* ── section 9: relationships ── */
  const RL = ['Inheritance', 'Association', 'Aggregation', 'Composition'];
  function Rel({ ar }) {
    const [k, setK] = useState(0), [std, setStd] = useState(0), [del, setDel] = useState(false);
    const box = (x, y, w, s, g, sub) => html`<g className=${g ? 'oov9-gone' : ''}><rect x=${x - w / 2} y=${y} width=${w} height="36" className="oov9-bx" /><text x=${x} y=${y + 23} textAnchor="middle" className="oov9-b">${s}</text>${sub && html`<text x=${x} y=${y + 54} textAnchor="middle">${sub}</text>`}</g>`;
    const T = k === 0 ? (std ? ['Standard UML ‡: the hollow triangle is at the <b>parent</b>. The ATM class diagram on the slide does this too.', 'الـ UML القياسي ‡: المثلث الفاضي عند <b>الأب</b>. ورسمة الـ ATM في السلايد عاملة كده.'] : ['The lecture: the triangle is on top of the <b>child</b>. Write the words Parent and Child, so nobody can misread it.', 'المحاضرة: المثلث فوق <b>الابن</b>. اكتب كلمتين Parent و Child عشان محدش يفهمها غلط.'])
      : k === 1 ? ['A plain line with a <b>multiplicity</b> at each end. One course has <b>one or more</b> textbooks, and each textbook belongs to <b>one</b> course.', 'خط عادي وعلى كل طرف <b>multiplicity</b>. الـ course ليه <b>كتاب أو أكتر</b>، وكل كتاب تبع course <b>واحد</b>.']
      : k === 2 ? (del ? ['The department is gone and <b>the course still exists</b>: a weaker whole/part relationship.', 'الـ department اتمسح و<b>الـ course لسه موجود</b>: علاقة whole/part ضعيفة.'] : ['"Has a". The <b>empty</b> diamond is at the <b>whole</b>. Now delete the whole.', 'معناها "has a". المعيّن <b>الفاضي</b> عند الـ <b>whole</b>. جرّب تمسح الـ whole.'])
      : del ? ['The course is gone, and <b>all its parts are deleted</b> with it: a stronger relationship.', 'الـ course اتمسح، و<b>كل أجزائه اتمسحت معاه</b>: علاقة أقوى.'] : ['The <b>filled</b> diamond is at the <b>whole</b>, which is responsible for the parts. Now delete the whole.', 'المعيّن <b>المليان</b> عند الـ <b>whole</b>، وهو المسؤول عن أجزائه. جرّب تمسحه.'];
    const pic = k === 0 ? (std ? html`<g>${box(160, 6, 120, 'Parent')}${box(160, 128, 120, 'Child')}<path d="M160 60V128" className="oov9-ln" /><path d="M160 43L149 62H171Z" className="oov9-em" /></g>` : html`<g><path d="M80 60V22H240V44" className="oov9-ln" />${box(80, 60, 120, 'Parent')}${box(240, 60, 120, 'Child')}<path d="M240 42L229 60H251Z" className="oov9-em" /></g>`)
      : k === 1 ? html`<g><path d="M110 78H210" className="oov9-ln" />${box(58, 60, 104, 'Course')}${box(262, 60, 104, 'Textbook')}<text x="120" y="70" className="oov9-b">1</text><text x="203" y="70" textAnchor="end" className="oov9-b">1..*</text></g>`
      : k === 2 ? html`<g><path d="M140 78H210" className="oov9-ln" opacity=${del ? '.16' : null} />${box(58, 60, 104, 'Department', del, 'whole')}${box(262, 60, 104, 'Course', false, 'part')}<path d="M110 78L125 70L140 78L125 86Z" className="oov9-em" opacity=${del ? '.16' : null} /></g>`
      : html`<g><g className=${del ? 'oov9-gone' : ''}><path d="M140 78H180V32H210M180 78V126H210" className="oov9-ln" /><path d="M110 78L125 70L140 78L125 86Z" className="oov9-fi" /></g>${box(58, 60, 104, 'Course', del, 'whole')}${box(262, 14, 104, 'Assignment', del)}${box(262, 108, 104, 'Exam', del, 'parts')}</g>`;
    return html`<${Frame} showAr=${ar} en=${T[0]} ar=${T[1]} bar=${html`<div className="fig-bar"><span className="grow"></span>${k === 0 ? html`<button className="fig-btn" onClick=${() => setStd(1 - std)}>${std ? 'As the lecture draws it' : 'Standard UML'}</button>` : k > 1 ? html`<button className="fig-btn" onClick=${() => setDel(!del)}>${del ? '↻ Bring it back' : '✕ Delete the whole'}</button>` : html`<span className="oov9-n">read one end at a time</span>`}</div>`}>
      <div className="oov9-chips">${RL.map((x, j) => html`<button key=${j} aria-pressed=${String(k === j)} onClick=${() => { setK(j); setDel(false); }}>${x}</button>`)}</div>
      <svg className="oov9-dg" viewBox="0 0 320 170" role="img" aria-label=${RL[k]}>${pic}</svg></${Frame}>`;
  }

  /* ── section 10: the ATM class diagram ── */
  const CB = [['Bank', 160, 22, 74, ['+code', '+address'], ['+manages()', '+maintains()']], ['ATM', 277, 22, 74, ['+location', '+managedby'], ['+identifies()', '+transactions()']], ['Customer', 43, 100, 82, ['+name', '+address', '+dob', '+card number', '+pin'], ['+verifyPassword()']], ['Account', 160, 122, 74, ['+number', '+balance'], ['+deposit()', '+withdraw()', 'createTransaction()']], ['ATM|Transactions', 270, 122, 96, ['+transaction id', '+date', '+type', '+amount', '+post balance'], ['+modifies()']], ['Current|Account', 90, 206, 78, ['+account no.', '+balance'], ['+withdraw()']], ['Saving|Account', 236, 206, 78, ['+account no.', '+balance'], ['(none)']]];
  const CR = [['Bank ◇ ATM and Bank ◇ Account: aggregation. The bank <b>has</b> ATMs and accounts.', 'الـ Bank عليه معيّن فاضي ناحية الـ ATM والـ Account: يعني aggregation، البنك <b>عنده</b> دول.', [0, 1]], ['A part of Bank (empty diamond). The Customer line ends with an arrow head here: he <b>uses</b> it.', 'جزء من الـ Bank (معيّن فاضي). وخط الـ Customer بينتهي هنا بسهم: يعني <b>بيستخدمه</b>.', [0, 2]], ['<b>Has</b>: 1 customer with 1,2 accounts. And an arrow to ATM.', 'العلاقة <b>Has</b>: كل عميل ليه حساب أو اتنين. وكمان سهم للـ ATM.', [2, 3]], ['The <b>parent</b> of Current and Saving. createTransaction() has no sign: it is <b>default</b>.', 'هو <b>الأب</b> بتاع Current و Saving. والـ createTransaction ملهاش علامة: يعني <b>default</b>.', [1, 3, 4, 5]], ['Joined to Account. The slide prints * and 1 both at Account ‡; read it as 1 account, <b>many</b> transactions.', 'متوصلة بالـ Account. السلايد كاتب الـ * والـ 1 عند الـ Account ‡، والمعنى: حساب واحد وعمليات <b>كتير</b>.', [4]], ['A child of Account. It writes withdraw() again: <b>overriding</b>. Joined 1 to 1 with Saving (Savings-Checking).', 'ابن الـ Account. كاتب withdraw تاني: يعني <b>overriding</b>. ومتوصل بالـ Saving واحد لواحد.', [5, 6]], ['A child of Account. Its methods part is empty: it <b>inherits</b> everything.', 'ابن الـ Account. خانة الـ methods فاضية: <b>وارث</b> كل حاجة.', [5, 6]]];
  function AtmClass({ ar }) {
    const [k, setK] = useState(0), b = CB[k], r = CR[k], hi = j => 'oov9-ln' + (r[2].includes(j) ? ' oov9-hi' : '');
    return html`<${Frame} showAr=${ar} en=${`<b>${nm(b[0])}.</b> ${r[0]}`} ar=${`الـ class ${c(nm(b[0]))}: ${r[1]}`} bar=${html`<div className="fig-bar"><span className="oov9-n">Class ${k + 1} / 7</span><span className="grow"></span><button className="fig-btn" onClick=${() => setK(k - 1)} disabled=${k === 0} aria-label="Previous step">‹ Back</button><button className="fig-btn" onClick=${() => setK(k + 1)} disabled=${k === 6} aria-label="Next step">Next ›</button></div>`}><svg className="oov9-dg" viewBox="0 0 320 228" role="img" aria-label="The ATM class diagram: seven classes">
      <path d="M212 22H240" className=${hi(0)} /><path d="M160 54V104" className=${hi(1)} /><path d="M43 82V66H277V50" className=${hi(2)} /><path d="M84 110H123" className=${hi(3)} /><path d="M197 122H222" className=${hi(4)} /><path d="M160 158V172M90 187V172H236V187" className=${hi(5)} /><path d="M129 206H197" className=${hi(6)} />
      <polygon points="277,41 272,51 282,51" className="oov9-fi" /><path d="M197 22L205 17L213 22L205 27Z" className="oov9-em" /><path d="M160 41L155 49L160 57L165 49Z" className="oov9-em" /><path d="M160 141L151 157H169Z" className="oov9-em" />
      <text x="92" y="105" textAnchor="middle">1</text><text x="110" y="125" textAnchor="middle">1,2</text><text x="133" y="200">1</text><text x="193" y="200" textAnchor="end">1</text>
      ${CB.map((q, j) => { const l = q[0].split('|'), h = 38; return html`<g key=${j} className="oov9-tap" onClick=${() => setK(j)}><rect x=${q[1] - q[3] / 2} y=${q[2] - h / 2} width=${q[3]} height=${h} className=${'oov9-bx' + (k === j ? ' oov9-hf' : '')} />${l.map((s, i) => html`<text key=${i} x=${q[1]} y=${q[2] + 5 + (i - (l.length - 1) / 2) * 15} textAnchor="middle">${s}</text>`)}</g>`; })}</svg>
      <div className="oov9-two" style=${{ gridTemplateColumns: '1fr 1.3fr' }}><div className="oov9-obj"><b>Attributes</b>${b[4].map(x => html`<i key=${x}>${x}</i>`)}</div><div className="oov9-obj"><b>Methods</b>${b[5].map(x => html`<i key=${x}>${x}</i>`)}</div></div></${Frame}>`;
  }

  /* ── section 11: code and its class diagram ── */
  const MO = ['public', 'private', 'protected', 'default'], SG = ['+ ', '- ', '# ', '  '], TY = ['double', 'int', 'String'];
  function Uml({ ar }) {
    const [a, setA] = useState(1), [t, setT] = useState(0), [m, setM] = useState(0), [r, setR] = useState(0), [last, setLast] = useState(0), w = x => x === 3 ? '' : MO[x] + ' ';
    const set = (f, l) => v => { f(v); setLast(l); };
    const code = ['class Person', `{ ${w(a)}${TY[t]} data;`, `  ${w(m)}void show( ) { }`, '}', r === 0 ? 'class Student extends Person' : 'class Student', r === 0 ? '{ }' : r === 1 ? '{ Person p = new Person( ); }' : '{ }'];
    const T = [[`The sign of <b>${MO[a]}</b> is ${a === 3 ? '<b>nothing at all</b>' : `<b>${SG[a].trim()}</b>`}. Then name, colon, type.`, `علامة الـ <b>${MO[a]}</b> هي ${a === 3 ? '<b>ولا حاجة</b>' : c(SG[a].trim())}. وبعدها الاسم ونقطتين والنوع.`], ['In Java the type comes <b>first</b>. In the box it comes <b>last</b>, after the colon.', 'في Java النوع بيتكتب <b>الأول</b>. في المربع بيتكتب <b>الآخر</b> بعد النقطتين.'], [`A method in the box: sign, return type, name and parentheses. Here: ${m === 3 ? 'no sign, default' : MO[m]}.`, `الـ method في المربع: العلامة وبعدها الـ return type وبعدها الاسم والقوسين. هنا: ${m === 3 ? 'من غير علامة (default)' : MO[m]}.`],
      [['<code>extends</code> gives the triangle. The lecture draws it on the <b>child</b>.', `كلمة ${c('extends')} هي اللي بتجيب المثلث، والمحاضرة بترسمه على <b>الابن</b>.`], ['Creating an object is <b>not</b> inheritance: the sheet draws two boxes and <b>no triangle</b>.', 'إنك تعمل object <b>مش</b> وراثة: الشيت راسم مربعين <b>من غير مثلث</b>.'], ['Nothing joins them: two separate boxes.', 'مفيش حاجة بينهم: مربعين منفصلين.']][r]][last];
    return html`<${Frame} showAr=${ar} en=${T[0]} ar=${T[1]}><div className="oov9-seg3" style=${{ display: 'grid', gap: '4px' }}><${Seg} label="attribute" list=${MO} i=${a} set=${set(setA, 0)} /><${Seg} label="its type" list=${TY} i=${t} set=${set(setT, 1)} /><${Seg} label="method" list=${MO} i=${m} set=${set(setM, 2)} /><${Seg} label="Student" list=${['extends', 'creates it', 'nothing']} i=${r} set=${set(setR, 3)} /></div>
      <${Code} lines=${code} on=${[last < 2 ? 1 : last === 2 ? 2 : 4 + (r === 1 ? 1 : 0)]} />
      <svg className="oov9-dg" viewBox="0 0 320 104" role="img" aria-label="The class diagram of the code">${r === 0 && html`<g><path d="M80 24V8H262V18" className="oov9-ln" /><path d="M262 12L252 28H272Z" className="oov9-em" /></g>`}
        <rect x="4" y="24" width="190" height="76" className="oov9-bx" /><path d="M4 48H194M4 74H194" className="oov9-ln" /><text x="99" y="41" textAnchor="middle" className="oov9-b">Person</text><text x="10" y="66" className="oov9-m">${SG[a]}data : ${TY[t]}</text><text x="10" y="92" className="oov9-m">${SG[m]}void show( )</text>
        <rect x="212" y="28" width="100" height="72" className="oov9-bx" /><path d="M212 52H312M212 76H312" className="oov9-ln" /><text x="262" y="45" textAnchor="middle" className="oov9-b">Student</text>${r === 1 && html`<text x="217" y="69" className="oov9-m">p : Person</text>`}</svg></${Frame}>`;
  }

  Object.assign(window.FIGS = window.FIGS || {}, { 'oo-seqparts': Parts, 'oo-atmseq': AtmSeq, 'oo-turn': Turn, 'oo-relations': Rel, 'oo-atmclass': AtmClass, 'oo-code2uml': Uml });
})();
