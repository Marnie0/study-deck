// Visuals for the Introduction to Computer Science notes (names 'ic-…'), built on figs.js (window.FIGKIT).
// Every label and caption comes from the course material and the site's notes. build.mjs copies this file to data/; app.js loads it on demand.
(function(){ if (!document.getElementById('fic-accent')) { const s = document.createElement('style'); s.id = 'fic-accent'; s.textContent = '[data-fig^="ic-"]{ --fig-k: var(--k-compiler); --fig-s: var(--s-compiler); }'; document.head.appendChild(s); } })();
/* ── part L1 ── */
/* ── part L1 ── */
// Introduction to Computer Science visuals, Lecture 1: digitization, the four phases, the 2 + 5 example, the microprocessor that sorts a list, data / information / knowledge,
// the type of computer from its clues, the six types of LAB 1, portable and embedded computers, the five characteristics. Everything comes from the notes; our own examples say so.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar, pop } = window.FIGKIT;
  const CSS = `
.icv1-svg{ display:block; width:100%; height:auto; max-width:460px !important; margin:0 auto; }
.icv1-svg text{ fill:var(--ink); font-family:var(--body); }
.icv1-svg text.icv1-mu{ fill:var(--graphite); } .icv1-svg text.icv1-k{ fill:var(--fig-k); font-weight:700; } .icv1-svg text.icv1-inv{ fill:var(--paper); font-weight:700; }
.icv1-bx{ fill:var(--paper); stroke:var(--graphite); stroke-width:1.6; transition:fill .4s, stroke .4s; }
.icv1-bx.icv1-on{ fill:color-mix(in srgb, var(--fig-k) 20%, var(--paper)); stroke:var(--fig-k); stroke-width:2.6; }
.icv1-ln{ fill:none; stroke:var(--graphite); stroke-width:2; } .icv1-ln.icv1-on{ stroke:var(--fig-k); stroke-width:3; }
.icv1-w{ max-width:460px; margin:0 auto; color:var(--ink); }
.icv1-tabs{ display:flex; flex-wrap:wrap; gap:5px; margin-bottom:8px; }
.icv1-tabs button{ flex:1 1 auto; font:700 .82rem/1.2 var(--body); min-height:36px; padding:5px 7px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.icv1-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.icv1-card{ border:1.5px solid var(--line); border-radius:9px; background:var(--paper); padding:8px 10px; font-size:.88rem; line-height:1.4; }
.icv1-card.icv1-on{ border-color:var(--fig-k); }
.icv1-card > b.icv1-t{ display:block; font-size:.96rem; color:var(--fig-k); }
.icv1-obj{ height:92px; display:grid; place-items:center; }
.icv1-obj svg{ width:auto !important; height:88px !important; margin:0 auto !important; }
.icv1-obj svg.icv1-fr{ width:220px !important; height:62px !important; }
.icv1-arr{ margin:4px 0; text-align:center; font:700 .84rem/1.3 var(--body); color:var(--fig-k); }
.icv1-bits{ margin:0; padding:8px; border:1.5px solid var(--fig-k); border-radius:8px; background:var(--paper); font:600 .84rem/1.5 var(--mono); text-align:center; word-break:break-all; min-height:66px; display:grid; place-items:center; }
.icv1-big{ font:700 2.2rem/1 var(--body); letter-spacing:.04em; }
.icv1-px{ display:grid; grid-template-columns:repeat(8, 22px); gap:2px; justify-content:center; }
.icv1-px button{ width:22px; height:22px; padding:0; border:1px solid var(--line); border-radius:3px; background:var(--paper); cursor:pointer; }
.icv1-px button[aria-pressed="true"]{ background:var(--fig-k); border-color:var(--fig-k); }
.icv1-rg{ display:grid; grid-template-columns:1fr auto; gap:0 10px; align-items:center; margin:6px 0 0; font-size:.86rem; line-height:1.3; }
.icv1-rg input{ grid-column:1 / -1; width:100%; margin:0; min-height:28px; accent-color:var(--fig-s); }
.icv1-rg b{ white-space:nowrap; }
.icv1-st{ display:grid; gap:4px; }
.icv1-st p{ margin:0; text-align:center; line-height:1.2; color:var(--graphite); font-size:.82rem; }
.icv1-ty{ display:grid; grid-template-columns:repeat(6, minmax(0,1fr)); gap:5px; margin-top:8px; }
.icv1-ty span{ grid-column:span 2; border:1.5px solid var(--line); border-radius:8px; background:var(--paper); color:var(--graphite); font:600 .76rem/1.2 var(--body); letter-spacing:-.01em; text-align:center; padding:8px 1px; transition:background .3s, border-color .3s; }
.icv1-ty span:nth-child(n+4){ grid-column:span 3; }
.icv1-ty span.icv1-on{ background:color-mix(in srgb, var(--fig-k) 20%, var(--paper)); border-color:var(--fig-k); color:var(--ink); font-weight:800; box-shadow:0 0 0 1px var(--fig-k); }
.icv1-ck{ display:flex; gap:8px; align-items:center; font-size:.86rem; line-height:1.3; min-height:32px; margin-top:4px; }
.icv1-ck input{ width:18px; height:18px; flex:none; accent-color:var(--fig-s); }
.icv1-tb{ display:grid; grid-template-columns:auto minmax(0,1fr); gap:0; border:1.5px solid var(--fig-k); border-radius:9px; background:var(--paper); overflow:hidden; font-size:.85rem; line-height:1.35; }
.icv1-tb > *{ padding:5px 8px; border-top:1px solid var(--line); } .icv1-tb > *:nth-child(-n+2){ border-top:0; }
.icv1-tb > b{ color:var(--fig-k); }
.icv1-dev{ display:grid; grid-template-columns:96px minmax(0,1fr); gap:10px; align-items:center; margin-bottom:8px; font-size:.88rem; line-height:1.4; }
.icv1-dev svg{ width:94px !important; height:80px !important; margin:0 !important; }
.icv1-dev b{ display:block; font-size:1rem; color:var(--fig-k); }
.icv1-cmp{ display:grid; gap:6px; } .icv1-cmp > div{ font-size:.86rem; line-height:1.35; }
.icv1-cmp i{ display:block; height:16px; border-radius:4px; background:var(--fig-k); margin-top:3px; } .icv1-cmp i.icv1-g{ background:var(--graphite); }
.icv1-two{ display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:8px; }
.icv1-num{ display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:2px 12px; }
.icv1-ans{ margin:8px 0 0; font:700 1.02rem/1.4 var(--mono); text-align:center; }
.icv1-ty2{ min-height:178px; }
@media (prefers-reduced-motion: reduce){ .icv1-bx, .icv1-ty span{ transition:none; } }
`;
  if (!document.getElementById('icv1-css')) { const s = document.createElement('style'); s.id = 'icv1-css'; s.textContent = CSS; document.head.appendChild(s); }
  const Head = (x, y, r, on) => html`<path d="M-5 -8 L0 0 L5 -8" transform=${`translate(${x} ${y}) rotate(${r})`} className=${'icv1-ln' + (on ? ' icv1-on' : '')} strokeLinejoin="round" />`;
  const Tabs = ({ L, i, set, label }) => html`<div className="icv1-tabs" role="group" aria-label=${label}>${L.map((x, j) => html`<button key=${j} aria-pressed=${String(i === j)} onClick=${() => set(j)}>${x}</button>`)}</div>`;
  const pc = (x, y, s = 1) => html`<g transform=${`translate(${x} ${y}) scale(${s})`}><rect x="-24" y="-22" width="48" height="32" rx="4" fill="color-mix(in srgb, var(--fig-k) 22%, var(--paper))" stroke="var(--fig-k)" strokeWidth="2.2" /><path d="M0 10v7M-13 18h26" stroke="var(--fig-k)" strokeWidth="2.6" strokeLinecap="round" /></g>`;

  /* ── section 0: different things become the same kind of signals (our own examples) ── */
  const b2 = (n, w) => n.toString(2).padStart(w, '0');
  const SMILE = '0000000001100110011001100000000001000010001111000000000000000000'.split('').map(Number).slice(0, 48);
  const WAVE = [2, 5, 7, 6, 3, 0, 1, 4], FR = [[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 1, 0], [0, 0, 0, 1]];
  function Digitize({ ar }) {
    const [i, setI] = useState(0), [px, setPx] = useState(SMILE);
    const O = [
      { n: 'Text', o: html`<span className="icv1-big">CAT</span>`, b: 'CAT'.split('').map(c => b2(c.charCodeAt(0), 8)).join(' '), en: 'Each <b>letter</b> gets a code of 0s and 1s.', ar: 'كل <b>حرف</b> بقى كود من 0 و 1.' },
      { n: 'Number', o: html`<span className="icv1-big">62</span>`, b: b2(62, 8), en: 'The <b>number</b> 62 written with 0s and 1s.', ar: 'الـ <b>number</b> اللي هو 62 مكتوب بـ 0 و 1.' },
      { n: 'Sound', o: html`<svg viewBox="0 0 176 88" aria-label="A sound wave measured eight times">${WAVE.map((v, j) => html`<rect key=${j} x=${4 + j * 21} y=${80 - v * 10} width="15" height=${v * 10 + 3} rx="2" fill="var(--fig-k)" />`)}</svg>`, b: WAVE.map(v => b2(v, 3)).join(' '), en: 'The <b>sound</b> is measured again and again. Each height becomes a number.', ar: 'بنقيس الـ <b>sound</b> كذا مرة ورا بعض، وكل ارتفاع بيبقى رقم.' },
      { n: 'Photo', o: html`<div className="icv1-px" style=${{ gridTemplateColumns: 'repeat(8, 20px)' }}>${px.map((v, j) => html`<button key=${j} style=${{ width: 20, height: 13 }} aria-pressed=${String(!!v)} aria-label=${'Point ' + (j + 1)} onClick=${() => setPx(px.map((q, k) => k === j ? 1 - q : q))}></button>`)}</div>`, b: Array.from({ length: 6 }, (_, r) => px.slice(r * 8, r * 8 + 8).join('')).join(' '), en: 'A <b>photo</b> is many small points. <b>Tap a point</b> and watch its bit change.', ar: 'الـ <b>photo</b> نقط صغيرة كتير. <b>دوس على نقطة</b> وشوف الرقم بتاعها بيتغير.' },
      { n: 'Video', o: html`<svg viewBox="0 0 220 62" className="icv1-fr" aria-label="Four pictures, one after the other">${FR.map((f, j) => html`<g key=${j} transform=${`translate(${4 + j * 54} 6)`}><rect width="48" height="48" rx="3" className="icv1-bx" />${f.map((v, k) => html`<rect key=${k} x=${3 + k * 10.6} y="19" width="10" height="10" fill=${v ? 'var(--fig-k)' : 'var(--line)'} />`)}</g>`)}</svg>`, b: FR.map(f => f.join('')).join(' '), en: 'A <b>video</b> is pictures, one after the other.', ar: 'الـ <b>video</b> صور ورا بعض.' }
    ], s = O[i];
    return html`<figure className="fig"><div className="fig-stage"><div className="icv1-w" dir="ltr">
      <${Tabs} L=${O.map(x => x.n)} i=${i} set=${setI} label="What do we convert?" />
      <div className="icv1-obj">${s.o}</div>
      <p className="icv1-arr">↓ digitization</p>
      <p className="icv1-bits">${s.b}</p>
      <p className="icv1-arr">↓ one device can handle them all</p>
      <svg className="icv1-svg" viewBox="0 0 320 46" role="img" aria-label="One device"><rect x="116" y="3" width="88" height="40" rx="7" className="icv1-bx icv1-on" /><text x="160" y="29" textAnchor="middle" fontSize="15.5" fontWeight="700">${s.n}</text></svg></div></div>
      <${Cap} en=${s.en + ' All five end as a <b>common set of signals</b>, so they do not require separate devices. (Our own small examples ‡)'} ar=${s.ar + ' والخمسة في الآخر بقوا <b>نفس نوع الإشارات</b>، فمش محتاجين جهاز لكل واحد. (أمثلة صغيرة من عندنا ‡)'} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => { setPx(SMILE); setI(0); }}>↻ Reset</button></div></figure>`;
  }

  /* ── section 1: the four phases ── */
  function Phases({ ar }) {
    const steps = [
      { en: '<b>1. Data Processing:</b> huge, complex, and expensive devices. They existed in big corporations and government agencies.', ar: 'المرحلة الأولى <b>Data Processing</b>: أجهزة ضخمة ومعقدة وغالية، عند الشركات الكبيرة والحكومة.' },
      { en: '<b>2. Personal Computing:</b> the computers were <b>not connected to networks</b>: essentially <b>self-contained units</b>.', ar: 'المرحلة التانية <b>Personal Computing</b>: كمبيوتر شخصي، بس كل جهاز <b>لوحده</b> ومش متوصل بشبكة.' },
      { en: '<b>3. Network Computing:</b> computers became <b>networked</b>. They connect to each other and <b>share the Internet connection</b>.', ar: 'المرحلة التالتة <b>Network Computing</b>: الأجهزة <b>اتوصلت ببعض</b> وبقت تشارك وصلة الإنترنت.' },
      { en: '<b>4. Cloud Computing:</b> access to <b>information, applications, communication, and storage</b> over the Internet.', ar: 'المرحلة الرابعة <b>Cloud Computing</b>: المعلومات والتطبيقات والتواصل والتخزين، كله <b>عن طريق الإنترنت</b>.' }
    ];
    const [i, ctl] = useSteps(4, 3600), X = [62, 160, 258];
    const N = ['Data Processing', 'Personal Computing', 'Network Computing', 'Cloud Computing'];
    return html`<figure className="fig"><div className="fig-stage"><svg className="icv1-svg" viewBox="0 0 320 214" role="img" aria-label=${N[i]}>
      <path d="M40 18H280" className="icv1-ln" />${N.map((w, j) => html`<g key=${j}><circle cx=${40 + j * 80} cy="18" r="14" className=${'icv1-bx' + (j <= i ? ' icv1-on' : '')} /><text x=${40 + j * 80} y="23.5" textAnchor="middle" fontSize="15.5" fontWeight="700">${j + 1}</text></g>`)}
      <text x="160" y="55" textAnchor="middle" fontSize="18" className="icv1-k">${N[i]}</text>
      ${i === 0 && html`<g><rect x="34" y="76" width="170" height="112" rx="5" className="icv1-bx icv1-on" />${[0, 1, 2, 3].map(j => html`<g key=${j}><path d=${`M${76.5 + j * 42.5} 76V188`} className="icv1-ln" strokeWidth="1.4" style=${{ display: j === 3 ? 'none' : '' }} /><circle cx=${55 + j * 42.5} cy="98" r="10" fill="none" stroke="var(--fig-k)" strokeWidth="2.4" /><path d=${`M${43 + j * 42.5} 126h24M${43 + j * 42.5} 140h24M${43 + j * 42.5} 154h24`} stroke="var(--graphite)" strokeWidth="2.4" /></g>`)}
        <circle cx="238" cy="150" r="7" fill="var(--ink)" /><path d="M238 158v16M238 174l-7 14M238 174l7 14M228 165h20" stroke="var(--ink)" strokeWidth="3" strokeLinecap="round" fill="none" /><text x="258" y="172" fontSize="15" className="icv1-mu">you</text></g>`}
      ${(i === 1 || i === 2) && X.map((x, j) => html`<g key=${j}>${pc(x, 162, 1.15)}</g>`)}
      ${i === 1 && html`<text x="160" y="108" textAnchor="middle" fontSize="15.5" className="icv1-mu">no network between them</text>`}
      ${i === 2 && html`<g><path d="M62 136V116H258V136M160 136V100" className="icv1-ln icv1-on" /><rect x="112" y="72" width="96" height="28" rx="8" className="icv1-bx icv1-on" /><text x="160" y="91.5" textAnchor="middle" fontSize="15.5" fontWeight="700">Internet</text></g>`}
      ${i === 3 && html`<g><path d="M62 154V140M160 154V146M258 154V140" className="icv1-ln icv1-on" strokeDasharray="5 4" /><path transform="translate(0 6)" d="M58 142a26 26 0 0 1 2-51 34 34 0 0 1 58-11 40 40 0 0 1 72-1 34 34 0 0 1 62 13 25 25 0 0 1 8 50z" className="icv1-bx icv1-on" /><text x="160" y="112" textAnchor="middle" fontSize="15">information, applications</text><text x="160" y="132" textAnchor="middle" fontSize="15">communication, storage</text>
        ${pc(62, 178, .92)}<rect x="142" y="156" width="36" height="46" rx="5" className="icv1-bx icv1-on" /><rect x="246" y="156" width="24" height="44" rx="5" className="icv1-bx icv1-on" /></g>`}
      </svg></div><${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 3: the laptop figure, 2 and 5 (then control, the fifth functionality) ── */
  function Ops({ ar }) {
    const steps = [
      { en: '<b>Input:</b> the user types the numbers 2 and 5.', ar: 'الـ <b>input</b>: المستخدم كتب 2 و 5.' },
      { en: '<b>Processing:</b> the computer adds 2 and 5 (2 + 5 = 7).', ar: 'الـ <b>processing</b>: الكمبيوتر جمع الرقمين وطلع 7.' },
      { en: '<b>Output:</b> the computer displays the result, 7.', ar: 'الـ <b>output</b>: النتيجة 7 ظهرت على الشاشة.' },
      { en: '<b>Storage:</b> the computer saves the output (7) for future use. These are the <b>four primary operations</b>.', ar: 'الـ <b>storage</b>: اتحفظ الـ 7 لبعدين. ودول <b>العمليات الأساسية الأربعة</b>.' },
      { en: '<b>Control:</b> it controls all the above four steps. If the question says "<b>functionalities</b>", there are <b>five</b>.', ar: 'الـ <b>control</b>: بيتحكم في الأربعة دول. لو قال <b>functionalities</b> يبقوا <b>خمسة</b>.' }
    ];
    const [i, ctl] = useSteps(5, 2800), c = i === 4;
    const B = [[8, 114, 'Input', '2, 5'], [112, 114, 'Processing', '2 + 5'], [216, 114, 'Output', '7'], [112, 192, 'Storage', '7']];
    return html`<figure className="fig"><div className="fig-stage"><svg className="icv1-svg" viewBox="0 0 320 258" role="img" aria-label="Input 2 and 5, processing 2 + 5, output 7, storage 7, and control over all of them">
      <rect x="86" y="4" width="148" height="68" rx="7" className=${'icv1-bx' + (i === 2 ? ' icv1-on' : '')} /><text x="160" y="50" textAnchor="middle" fontSize=${i >= 2 ? 34 : 22} fontWeight="700" fontFamily="var(--mono)">${i >= 2 ? '7' : i === 1 ? '2 + 5' : '2  5'}</text><path d="M66 82h188l-10-10H76z" fill="var(--graphite)" />
      <text x="160" y="98" textAnchor="middle" fontSize="15.5" className=${c ? 'icv1-k' : 'icv1-mu'}>${c ? '5 functionalities: 4 + control' : '4 primary operations'}</text>
      ${c && html`<rect x="2" y="105" width="316" height="150" rx="10" fill="none" stroke="var(--fig-k)" strokeWidth="2.6" strokeDasharray="7 5" />`}
      <path d="M104 142H112M208 142H216M160 170V192" className=${'icv1-ln' + (i > 0 ? ' icv1-on' : '')} />
      ${B.map(([x, y, h, v], j) => html`<g key=${j} opacity=${i >= j ? 1 : .4}><rect x=${x} y=${y} width="96" height="56" rx="7" className=${'icv1-bx' + (i === j || c ? ' icv1-on' : '')} /><text x=${x + 48} y=${y + 21} textAnchor="middle" fontSize="15" className="icv1-k">${h}</text><text x=${x + 48} y=${y + 44} textAnchor="middle" fontSize="17" fontWeight="700">${i >= j ? v : '?'}</text></g>`)}
      ${c && html`<text x="266" y="225" textAnchor="middle" fontSize="15.5" className="icv1-k">Control</text>`}
      </svg></div><${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 5: storage, memory and the CPU while a list is sorted ── */
  function Micro({ ar }) {
    const steps = [
      { en: 'The list is a <b>file</b>: a named collection of data on a storage medium. It stays in <b>storage</b>.', ar: 'القايمة دي <b>file</b>: بيانات ليها اسم وموجودة في الـ <b>storage</b>.' },
      { en: '<b>Memory</b> temporarily holds the data that is <b>waiting to be processed</b>.', ar: 'الـ <b>memory</b> شايلة البيانات <b>مؤقتًا</b> وهي مستنية تتعالج.' },
      { en: 'The <b>CPU</b> does the processing. The program tells it: put the list in order.', ar: 'الـ <b>CPU</b> بيعمل المعالجة. الـ program بيقوله: رتّب القايمة.' },
      { en: 'The sorted list is in memory again, <b>waiting to be stored or output</b>.', ar: 'القايمة المترتبة رجعت الـ memory، <b>مستنية تتخزن أو تطلع</b>.' },
      { en: 'We save it: now it is in <b>storage</b> on a <b>permanent basis</b>.', ar: 'حفظناها: بقت في الـ <b>storage</b> بشكل <b>دايم</b>.' },
      { en: 'The power goes off: <b>memory is empty</b> (RAM, Lecture 2), and the <b>file is still there</b>.', ar: 'الكهربا قطعت: الـ <b>memory فضيت</b> (الـ RAM، المحاضرة 2)، والـ <b>file لسه موجود</b>.' }
    ];
    const [i, ctl] = useSteps(6, 3000), U = ['Bowtie', 'Dog', 'Apple', 'Cat'], O = ['Apple', 'Bowtie', 'Cat', 'Dog'];
    const C = [['Storage', 'permanent', i >= 4 ? O : U, i === 0 || i >= 4], ['Memory', 'temporary', i === 0 || i === 5 ? null : i >= 3 ? O : U, i === 1 || i === 3], ['CPU', 'processing', i === 2 ? O : null, i === 2]];
    return html`<figure className="fig"><div className="fig-stage"><svg className="icv1-svg" viewBox="0 0 320 212" role="img" aria-label="The list moves from storage to memory, is sorted by the CPU, and is saved again">
      ${C.map(([h, s, L, on], j) => html`<g key=${j} transform=${`translate(${4 + j * 108} 0)`}><text x="48" y="17" textAnchor="middle" fontSize="16.5" className="icv1-k">${h}</text><text x="48" y="36" textAnchor="middle" fontSize="15" className="icv1-mu">${s}</text><rect y="46" width="96" height="118" rx=${j === 2 ? 4 : 9} className=${'icv1-bx' + (on ? ' icv1-on' : '')} strokeDasharray=${j === 1 && i === 5 ? '5 4' : null} />
        ${L ? L.map((w, k) => html`<text key=${k} x="48" y=${71 + k * 26} textAnchor="middle" fontSize="16" fontWeight="600">${w}</text>`) : html`<text x="48" y="110" textAnchor="middle" fontSize="15" className="icv1-mu">${j === 1 && i === 5 ? 'empty' : '...'}</text>`}</g>`)}
      ${i === 1 && html`<g><path d="M52 170V190H160V172" className="icv1-ln icv1-on" />${Head(160, 170, 180, 1)}</g>`}
      ${i === 2 && html`<g><path d="M160 170V190H268V172" className="icv1-ln icv1-on" />${Head(268, 170, 180, 1)}</g>`}
      ${i === 3 && html`<g><path d="M268 170V190H160V172" className="icv1-ln icv1-on" />${Head(160, 170, 180, 1)}</g>`}
      ${i === 4 && html`<g><path d="M160 170V190H52V172" className="icv1-ln icv1-on" />${Head(52, 170, 180, 1)}</g>`}
      ${i === 5 && html`<text x="160" y="196" textAnchor="middle" fontSize="16" fontWeight="700">power off</text>`}
      </svg></div><${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 8: data, information, knowledge, on the notes' own example ── */
  function Dik({ ar }) {
    const D = [45, 80, 62], [m, setM] = useState(D), low = Math.min(...m), n = m.filter(x => x === low).length, avg = (Math.round((m[0] + m[1] + m[2]) / 3 * 10) / 10).toFixed(1), ok = low >= 85;
    return html`<figure className="fig"><div className="fig-stage"><div className="icv1-w" dir="ltr"><div className="icv1-st">
      <div className="icv1-card"><b className="icv1-t">Data</b>${m.join(', ')}</div><p>↓ processed into a meaningful form</p>
      <div className="icv1-card"><b className="icv1-t">Information</b>Three students scored ${m[0]}, ${m[1]} and ${m[2]} in the CS midterm, and the average is <b>${avg}</b>.</div><p>↓ applied: know-how</p>
      <div className="icv1-card icv1-on"><b className="icv1-t">Knowledge</b>${ok ? 'All three did well, so start the next lecture with them.' : (n > 1 ? n + ' students with ' + low + ' need' : 'The student with ' + low + ' needs') + ' to practise number conversions, so give ' + (n > 1 ? 'them' : 'him') + ' Sheet 2 first.'}</div></div>
      ${m.map((v, j) => html`<label key=${j} className="icv1-rg"><span>Student ${j + 1}</span><b>${v}</b><input type="range" min="0" max="100" step="1" value=${v} onInput=${e => setM(m.map((x, k) => k === j ? +e.target.value : x))} onChange=${() => {}} aria-label=${'Mark of student ' + (j + 1)} /></label>`)}</div></div>
      <${Cap} en="Our example: <b>move the marks</b>. Information answers <b>who, what, where, when</b>. Knowledge answers <b>how</b>." ar="مثال من عندنا: <b>حرّك الدرجات</b>. الـ information بتجاوب على <b>مين وإيه وفين وإمتى</b>، والـ knowledge على <b>إزاي</b>." showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => setM(D)}>↻ Reset</button></div></figure>`;
  }

  /* ── section 9: the clues of the question choose the type ── */
  function Users({ ar }) {
    const U = [1, 10, 60, 200, 900, 3000], T = ['PC', 'Workstation', 'Minicomputer', 'Mainframe', 'Supercomputer'];
    const [u, setU] = useState(2), [sp, setSp] = useState(false), [pw, setPw] = useState(false), n = U[u];
    const k = sp ? 4 : n === 1 ? (pw ? 1 : 0) : n <= 200 ? 2 : 3;
    const E = ['a small, <b>single-user</b> computer based on a microprocessor.', '<b>single-user</b>, but with a <b>more powerful microprocessor</b> and a <b>higher-quality monitor</b>.', '<b>multi-user</b>, from <b>10 to hundreds</b> of users simultaneously.', 'powerful <b>multi-user</b>, <b>many hundreds or thousands</b> of users simultaneously.', '<b>extremely fast</b>: hundreds of millions of instructions per second. Here the speed decides, not the users.'][k];
    const R = ['صغير و <b>لمستخدم واحد</b> ومبني على microprocessor.', '<b>لمستخدم واحد</b> برضه، بس معالج أقوى وشاشة جودتها أعلى.', '<b>لأكتر من مستخدم</b>، من <b>10 لحد مئات</b> في نفس الوقت.', 'قوي و <b>لأكتر من مستخدم</b>: <b>مئات كتير أو آلاف</b> في نفس الوقت.', '<b>سريع جدًا</b>: مئات الملايين من التعليمات في الثانية. هنا السرعة هي اللي بتحدد، مش العدد.'][k];
    return html`<figure className="fig"><div className="fig-stage"><div className="icv1-w" dir="ltr">
      <label className="icv1-rg" style=${{ marginTop: 0 }}><span>Users at the same time</span><b>${n}</b><input type="range" min="0" max="5" step="1" value=${u} onInput=${e => setU(+e.target.value)} onChange=${() => {}} aria-label="Users at the same time" /></label>
      <label className="icv1-ck"><input type="checkbox" checked=${pw} onChange=${e => setPw(e.target.checked)} /><span>One user, but a stronger microprocessor and a better monitor</span></label>
      <label className="icv1-ck"><input type="checkbox" checked=${sp} onChange=${e => setSp(e.target.checked)} /><span>Extraordinary speed: missile guidance, satellites</span></label>
      <div className="icv1-ty">${T.map((t, j) => html`<span key=${j} className=${j === k ? 'icv1-on' : ''}>${t}</span>`)}</div></div></div>
      <${Cap} en=${'<b>' + T[k] + ':</b> ' + E} ar=${'الإجابة هنا <b>' + T[k] + '</b>. وصفه: ' + R} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => { setU(2); setSp(false); setPw(false); }}>↻ Reset</button></div></figure>`;
  }

  /* ── sections 10 and 11: the six categories of LAB 1 ── */
  const LAB = [
    ['Supercomputers', 'The most powerful type', 'Extraordinary speed: missile guidance systems, satellites', 'Specialists', 'Most expensive: several million dollars', 'About 5200 square feet', 'الـ <b>supercomputer</b> أقوى وأغلى نوع، والكلمة المفتاح فيه <b>السرعة</b>.'],
    ['Mainframes', 'Large machines', 'Very large volumes of data, different tasks for several people at the same time', 'Specialists (ordinary users: limited access)', 'Very expensive, £100,000 upwards', 'Specific rooms designed for it', 'الـ <b>mainframe</b> جهاز كبير، والكلمة المفتاح فيه <b>ناس كتير وبيانات كتير</b>.'],
    ['Minicomputers', 'Desk-sized', 'Powerful jobs once only done by mainframes', 'Personnel specifically trained in an application', 'Less than a mainframe', 'An office environment', 'الـ <b>minicomputer</b> <b>بحجم المكتب</b> وأرخص من الـ mainframe، للشركات المتوسطة أو أقسام الشركات الكبيرة.'],
    ['Microcomputers', 'Small, CPU based on a microprocessor', 'Least powerful but most widely used', 'Anyone requiring modest computing facilities', 'Cheap', 'Usually found in a home', 'الـ <b>microcomputer</b> هو الـ PC: <b>أقل قوة بس أكتر انتشارًا</b>.'],
    ['Mobile devices', 'Carried easily, in a briefcase or pocket', 'Students, home users, many businesses', 'Individuals', 'LAB 1: the cheapest type', 'With individuals', 'الـ <b>mobile device</b> <b>بيتشال بسهولة</b> في شنطة أو جيب.'],
    ['Embedded', 'Tiny, inside a product', 'Specific tasks for that product', null, null, 'Microwaves, dishwashers, TVs, cars', 'الـ <b>embedded computer</b> صغير جدًا و <b>جوه منتج</b> بيعمل له شغل محدد.']];
  const LEN = ['Key word: <b>speed</b> for one demanding job.', 'Key words: <b>many users</b> and <b>large volumes of data</b>.', 'Also called <b>midrange servers</b>. Users: medium-sized organizations or departments of large companies.', 'The <b>microcomputer</b> of LAB 1 is the personal computer of the lecture.', 'Portable computers: laptops, tablets, smartphones.', 'Key words: a <b>tiny computer embedded into a product</b>.'];
  function Lab6({ ar }) {
    const [i, setI] = useState(0), r = LAB[i], K = ['Size', i === 4 ? 'Used by' : 'Used for', 'Operated by', 'Cost', i === 5 ? 'Found in' : 'Accommodation'];
    return html`<figure className="fig"><div className="fig-stage"><div className="icv1-w" dir="ltr">
      <${Tabs} L=${LAB.map((x, j) => (j + 1) + '. ' + x[0])} i=${i} set=${setI} label="Six types of computers" />
      <div className="icv1-ty2"><div className="icv1-tb">${K.flatMap((k, j) => r[j + 1] ? [html`<b key=${'k' + j}>${k}</b>`, html`<span key=${'v' + j}>${r[j + 1]}</span>`] : [])}</div></div></div></div>
      <${Cap} en=${LEN[i]} ar=${r[6]} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => setI((i + 1) % 6)}>Next type ›</button></div></figure>`;
  }

  /* ── section 12: portable computers and the embedded computer ── */
  const st = { fill: 'var(--paper)', stroke: 'var(--fig-k)', strokeWidth: 3, strokeLinejoin: 'round' };
  const DEV = [
    ['Laptop', html`<svg viewBox="0 0 94 80"><rect x="17" y="10" width="60" height="42" rx="4" ...${st} /><path d="M6 68l11-13h60l11 13z" ...${st} /><path d="M24 61h46" stroke="var(--graphite)" strokeWidth="3" strokeDasharray="4 3" /></svg>`, 'A portable personal computer, used in a variety of locations.', [['Keyboard', 'Yes'], ['Power', 'Runs the same software and applications as PCs']], 'A <b>laptop</b> is a personal computer that you can carry.', 'الـ <b>laptop</b> كمبيوتر شخصي بيتشال، وبيشغل <b>نفس برامج الـ PC</b>.'],
    ['Netbook', html`<svg viewBox="0 0 94 80"><rect x="27" y="22" width="40" height="28" rx="4" ...${st} /><path d="M19 64l8-11h40l8 11z" ...${st} /><path d="M32 58h30" stroke="var(--graphite)" strokeWidth="3" strokeDasharray="4 3" /></svg>`, 'A type of laptop, designed to be even more portable.', [['Cost', 'Cheaper than laptops or desktops'], ['Power', 'Less powerful, but enough for email and internet access']], 'The name <b>netbook</b> comes from email and <b>internet</b> access.', 'الـ <b>netbook</b> أخف و <b>أرخص وأضعف</b>، ومكفّي الإيميل والإنترنت.'],
    ['Tablet', html`<svg viewBox="0 0 94 80"><rect x="22" y="4" width="50" height="72" rx="6" ...${st} /><path d="M29 54h36M29 61h36M29 68h36" stroke="var(--graphite)" strokeWidth="3" strokeDasharray="4 3" /></svg>`, 'The entire screen is touch-sensitive.', [['Keyboard', 'No keyboard or touchpad: a virtual keyboard, and your finger is the mouse pointer'], ['Best for', 'Consuming media: web, videos, e-books, games']], 'A <b>mobile device</b>, like the e-book reader and the smartphone.', 'الـ <b>tablet</b> من غير keyboard ولا touchpad، ومعمول أكتر <b>للفرجة والقراية</b>.'],
    ['Smartphone', html`<svg viewBox="0 0 94 80"><rect x="31" y="6" width="32" height="68" rx="6" ...${st} /><path d="M43 12h8" stroke="var(--graphite)" strokeWidth="3" strokeLinecap="round" />${[0, 1, 2, 3, 4, 5].map(j => html`<rect key=${j} x=${37 + (j % 2) * 12} y=${22 + (j >> 1) * 14} width="8" height="8" rx="2" fill="var(--fig-k)" />`)}</svg>`, 'A powerful mobile phone.', [['Runs', 'A variety of applications in addition to phone service'], ['Internet', 'An important feature: 3G or 4G, Wi-Fi']], 'A <b>mobile device</b>: any handheld computer, extremely portable.', 'الـ <b>smartphone</b> موبايل قوي بيشغل تطبيقات <b>زيادة على المكالمات</b>.'],
    ['Embedded', html`<svg viewBox="0 0 94 80"><rect x="5" y="16" width="84" height="50" rx="5" ...${st} /><rect x="12" y="24" width="48" height="34" rx="3" fill="none" stroke="var(--graphite)" strokeWidth="2.4" /><rect x="67" y="24" width="15" height="15" rx="2" fill="var(--fig-k)" /><path d="M67 46h15M67 53h15" stroke="var(--graphite)" strokeWidth="3" /></svg>`, 'A tiny computer embedded into a product.', [['Job', 'Specific tasks or functions for that product'], ['Found in', 'Dishwashers, microwaves, ovens, coffee makers, DVD players, TVs, cars']], 'Not a portable computer: it lives <b>inside</b> another product, here a microwave.', 'الـ <b>embedded computer</b> مش جهاز بتشيله: ده <b>جوه منتج تاني</b>، وهنا جوه الميكروويف.']];
  function Portable({ ar }) {
    const [i, setI] = useState(0), d = DEV[i];
    return html`<figure className="fig"><div className="fig-stage"><div className="icv1-w" dir="ltr">
      <${Tabs} L=${DEV.map(x => x[0])} i=${i} set=${setI} label="Which device?" />
      <div className="icv1-dev">${d[1]}<div><b>${d[0]}</b>${d[2]}</div></div>
      <div className="icv1-tb" style=${{ minHeight: '112px', alignContent: 'start' }}>${d[3].flatMap(([k, v], j) => [html`<b key=${'k' + j}>${k}</b>`, html`<span key=${'v' + j}>${v}</span>`])}</div></div></div>
      <${Cap} en=${d[4]} ar=${d[5]} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => setI((i + 1) % 5)}>Next device ›</button></div></figure>`;
  }

  /* ── section 13: the five characteristics, one small experiment each ── */
  const div10 = (a, b) => { const E = 10n ** 10n, q = (BigInt(a) * E * 2n + BigInt(b)) / (2n * BigInt(b)); return (q / E) + '.' + String(q % E).padStart(10, '0'); };
  function Traits({ ar }) {
    const [i, setI] = useState(0), [a, setA] = useState(22), [b, setB] = useState(7), [h, setH] = useState(1), [j, setJ] = useState(0);
    const N = ['Speed', 'Accuracy', 'Diligence', 'Storage', 'Versatility'];
    const rg = (l, v, set, lo, hi) => html`<label className="icv1-rg"><span>${l}</span><b>${v}</b><input type="range" min=${lo} max=${hi} step="1" value=${v} onInput=${e => set(+e.target.value)} onChange=${() => {}} aria-label=${l} /></label>`;
    const V = [
      html`<div className="icv1-cmp"><div><b>1 million instructions</b></div><div>Computer: one second<i style=${{ width: '4px' }}></i></div><div>You, one instruction every second: about 11.6 days without sleep<i className="icv1-g" style=${{ width: '100%' }}></i></div></div>`,
      html`<div><div className="icv1-num">${rg('Divide', a, setA, 1, 99)}${rg('by', b, setB, 1, 99)}</div><p className="icv1-ans">${a} ÷ ${b} =<br/>${div10(a, b)}</p></div>`,
      html`<div><svg className="icv1-svg" viewBox="0 0 300 116" role="img" aria-label="The computer stays the same; the person gets tired"><path d="M16 8V96H292" className="icv1-ln" /><path d="M16 26H292" className="icv1-ln icv1-on" /><path d="M16 30C90 34 130 60 292 88" fill="none" stroke="var(--graphite)" strokeWidth="3" strokeDasharray="7 5" /><path d=${`M${16 + h * 30.6} 12V96`} stroke="var(--ink)" strokeWidth="2" /><text x="288" y="19" textAnchor="end" fontSize="15" className="icv1-k">computer</text><text x="26" y="86" fontSize="15" className="icv1-mu">person</text><text x="288" y="113" textAnchor="end" fontSize="15" className="icv1-mu">hours</text></svg>${rg('Hours of work', h, setH, 0, 9)}</div>`,
      html`<div className="icv1-two"><div className="icv1-card"><b className="icv1-t">Primary memory</b>Limited amount, temporarily</div><div className="icv1-card icv1-on"><b className="icv1-t">Secondary storage</b>Large amount, permanently: floppy disk, compact disk</div></div>`,
      html`<div><${Tabs} L=${['Letter', 'Music', 'Print']} i=${j} set=${setJ} label="Task" /><div className="icv1-card icv1-on" style=${{ textAlign: 'center' }}><b className="icv1-t">The same computer</b>${['is preparing a letter document', 'is playing music', 'is printing a document'][j]}</div></div>`][i];
    const E = ['It processes data at the rate of <b>millions of instructions per second</b>. (The comparison with you is ours.)', 'The result of <b>dividing any two numbers up to 10 decimal places</b>. (Last digit rounded.)', 'It <b>does not get tired</b>: same speed and accuracy from the start till the end. (The person\'s line is our drawing, not a measurement.)', 'Large volumes of data are stored and <b>retrieved whenever required</b>.', 'It performs <b>different types of tasks with the same ease</b>.'][i];
    const R = ['الـ <b>speed</b>: بيعالج البيانات بسرعة <b>ملايين التعليمات في الثانية</b>. (المقارنة بيك من عندنا.)', 'الـ <b>accuracy</b>: قسمة أي رقمين لحد <b>10 أرقام بعد العلامة</b>. (آخر رقم متقرّب.)', 'الـ <b>diligence</b>: <b>مش بيتعب</b>، نفس السرعة والدقة للآخر. (خط الإنسان رسمة من عندنا، مش قياس.)', 'الـ <b>storage capability</b>: بيخزن كميات كبيرة و <b>يرجعها وقت ما تحب</b>.', 'الـ <b>versatility</b>: بيعمل <b>أنواع شغل مختلفة بنفس السهولة</b>.'][i];
    return html`<figure className="fig"><div className="fig-stage"><div className="icv1-w" dir="ltr">
      <${Tabs} L=${N.map((x, k) => (k + 1) + '. ' + x)} i=${i} set=${setI} label="Five characteristics" />
      <div style=${{ minHeight: '150px', display: 'grid', alignContent: 'center' }}>${V}</div></div></div>
      <${Cap} en=${E} ar=${R} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => setI((i + 1) % 5)}>Next one ›</button></div></figure>`;
  }

  Object.assign(window.FIGS = window.FIGS || {}, { 'ic-digitize': Digitize, 'ic-phases': Phases, 'ic-ops': Ops, 'ic-micro': Micro, 'ic-dik': Dik, 'ic-users': Users, 'ic-lab6': Lab6, 'ic-portable': Portable, 'ic-traits': Traits });
})();

/* ── part L2 ── */
/* ── part L2 ── */
// Introduction to Computer Science visuals, Lecture 2 (Hardware, CPU, Memory and Storage Units): the seven numbered parts, the block diagram of the units, the buses, the machine cycle on "add 5 and 7",
// pipelining, the power cut (RAM, ROM, hard disk), which optical disc fits, the unit converter, a bitmap. Everything comes from the lecture's notes; our own examples say so.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar, pop, calm } = window.FIGKIT;
  const CSS = `
.icv2-svg{ display:block; width:100%; height:auto; max-width:460px !important; margin:0 auto; }
.icv2-svg text{ fill:var(--ink); font-family:var(--body); }
.icv2-svg text.icv2-mu{ fill:var(--graphite); } .icv2-svg text.icv2-k{ fill:var(--fig-k); font-weight:700; } .icv2-svg text.icv2-r{ fill:var(--pen); font-weight:700; } .icv2-svg text.icv2-g{ fill:var(--ok); font-weight:700; } .icv2-svg text.icv2-w{ fill:#fff; font-weight:700; }
.icv2-bx{ fill:var(--paper); stroke:var(--graphite); stroke-width:1.5; transition:fill .4s, stroke .4s; }
.icv2-bx.icv2-on{ fill:color-mix(in srgb, var(--fig-k) 22%, var(--paper)); stroke:var(--fig-k); stroke-width:2.6; }
.icv2-sh{ fill:color-mix(in srgb, var(--graphite) 18%, var(--paper)); stroke:var(--graphite); stroke-width:1.5; }
.icv2-ln{ fill:none; stroke:var(--graphite); stroke-width:2; } .icv2-ln.icv2-on{ stroke:var(--fig-k); stroke-width:3.4; }
.icv2-ln.icv2-mv{ stroke-dasharray:7 6; animation:icv2mv .9s linear infinite; } @keyframes icv2mv{ to{ stroke-dashoffset:-26; } }
.icv2-hit{ cursor:pointer; }
.icv2-w1{ max-width:460px; margin:0 auto; color:var(--ink); }
.icv2-card{ border:1.5px solid var(--fig-k); border-radius:9px; background:var(--paper); padding:8px 10px; margin-top:8px; font-size:.88rem; line-height:1.4; }
.icv2-card b.icv2-t{ display:block; font-size:1rem; color:var(--fig-k); }
.icv2-tabs{ display:flex; gap:5px; margin-top:8px; }
.icv2-tabs button{ flex:1 1 0; min-width:0; font:700 .82rem/1.2 var(--body); min-height:36px; padding:4px 2px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.icv2-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.icv2-tabs button:disabled{ opacity:.45; cursor:default; }
.icv2-tabs button.icv2-danger{ border-color:var(--pen); color:var(--pen); }
.icv2-pc{ display:grid; gap:6px; }
.icv2-pc > div{ border:1.5px solid var(--line); border-radius:9px; background:var(--paper); padding:7px 9px; font-size:.86rem; line-height:1.35; transition:border-color .3s, background .3s; }
.icv2-pc > div.icv2-x{ border-color:var(--pen); background:color-mix(in srgb, var(--pen) 10%, var(--paper)); }
.icv2-pc > div.icv2-y{ border-color:var(--ok); }
.icv2-pc b.icv2-t{ display:flex; justify-content:space-between; gap:6px; font-size:.86rem; } .icv2-pc b.icv2-t em{ font-style:normal; font-weight:600; color:var(--graphite); }
.icv2-chips{ display:flex; flex-wrap:wrap; gap:5px; margin-top:5px; min-height:26px; }
.icv2-chips span{ font:600 .82rem/1.2 var(--body); padding:4px 7px; border-radius:6px; background:color-mix(in srgb, var(--fig-k) 18%, var(--paper)); border:1px solid var(--fig-k); }
.icv2-chips span.icv2-empty{ background:none; border:1px dashed var(--graphite); color:var(--graphite); }
.icv2-rg{ display:block; font-size:.88rem; line-height:1.35; margin:0 0 8px; } .icv2-rg input{ display:block; width:100%; margin:2px 0 0; min-height:28px; accent-color:var(--fig-s); }
.icv2-dsc{ display:grid; gap:7px; }
.icv2-dsc > div{ font-size:.88rem; line-height:1.3; }
.icv2-dsc p{ display:flex; justify-content:space-between; margin:0 0 3px; font-weight:700; } .icv2-dsc p em{ font-style:normal; } .icv2-dsc p em.icv2-y{ color:var(--ok); } .icv2-dsc p em.icv2-x{ color:var(--pen); }
.icv2-dsc i{ display:block; height:16px; border-radius:5px; border:1px solid var(--graphite); background:var(--paper); overflow:hidden; } .icv2-dsc i u{ display:block; height:100%; background:var(--ok); transition:width .25s; } .icv2-dsc i u.icv2-x{ background:var(--pen); }
.icv2-sel{ display:grid; grid-template-columns:1fr 1fr 1fr; gap:6px; align-items:end; font-size:.82rem; } .icv2-sel label{ display:grid; gap:3px; min-width:0; }
.icv2-sel input, .icv2-sel select{ font:600 .95rem/1.2 var(--body); width:100%; min-width:0; min-height:38px; padding:4px 6px; box-sizing:border-box; border:1.5px solid var(--line); border-radius:8px; background:var(--paper); color:var(--ink); }
.icv2-lad{ display:flex; gap:3px; margin:10px 0 8px; } .icv2-lad span{ flex:1 1 0; min-width:0; text-align:center; font:700 .82rem/1 var(--body); padding:9px 0; border:1.5px solid var(--line); border-radius:7px; background:var(--paper); }
.icv2-lad span.icv2-on{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 20%, var(--paper)); } .icv2-lad span.icv2-end{ background:var(--fig-s); border-color:transparent; color:#fff; }
.icv2-wk{ font:600 .82rem/1.65 var(--mono); border:1px solid var(--line); border-radius:8px; background:var(--paper); padding:6px 9px; overflow-wrap:anywhere; min-height:92px; } .icv2-wk div:last-child{ color:var(--fig-k); font-weight:800; }
.icv2-wk div{ letter-spacing:-.02em; }
.icv2-bmp{ display:grid; grid-template-columns:auto 1fr; gap:10px; align-items:center; justify-content:center; max-width:330px; margin:0 auto; }
.icv2-px{ display:grid; grid-template-columns:repeat(8, 19px); gap:1px; background:var(--graphite); border:1px solid var(--graphite); }
.icv2-px button{ width:19px; height:21px; padding:0; border:0; border-radius:0; background:#fff; cursor:pointer; } .icv2-px button[aria-pressed="true"]{ background:#111; }
.icv2-bits{ font:600 .8rem/22px var(--mono); }
.icv2-bits div{ white-space:nowrap; }
.icv2-sum{ margin:9px 0 0; text-align:center; font-weight:700; font-size:.9rem; line-height:1.4; }
@media (prefers-reduced-motion: reduce){ .icv2-ln.icv2-mv{ animation:none; } .icv2-bx, .icv2-pc > div, .icv2-dsc i u{ transition:none; } }
`;
  if (!document.getElementById('icv2-css')) { const s = document.createElement('style'); s.id = 'icv2-css'; s.textContent = CSS; document.head.appendChild(s); }
  const Head = (x, y, r, on) => html`<path d="M-6 -7 L0 0 L6 -7" transform=${`translate(${x} ${y}) rotate(${r})`} className=${'icv2-ln' + (on ? ' icv2-on' : '')} strokeLinejoin="round" />`;
  const bx = on => 'icv2-bx' + (on ? ' icv2-on' : '');
  const ln = (on, mv) => 'icv2-ln' + (on ? ' icv2-on' : '') + (on && mv ? ' icv2-mv' : '');

  /* ── section 0: the seven numbered parts of the hardware figure ── */
  const PARTS = [
    ['Monitor', 'Output: it shows the results.', 'جهاز إخراج، بيعرض النتايج.'],
    ['Modem', 'A communication device (LAB 1, older version).', 'جهاز اتصال، من نوع communication devices في الـ lab الأقدم.'],
    ['System unit', 'The box. The motherboard is inside it; outside devices plug into its ports.', 'الصندوق نفسه. جواه الـ motherboard، والأجهزة اللي بره بتركب في الـ ports بتاعته.'],
    ['Mouse', 'Input: a pointing device, one of the two most common input devices.', 'جهاز إدخال من نوع pointing device، وواحد من أشهر اتنين.'],
    ['Speaker', 'Output: sound comes out of the computer.', 'جهاز إخراج، الصوت بيطلع منه.'],
    ['Printer', 'Output: it transfers data from the computer onto paper.', 'جهاز إخراج، بينقل البيانات من الكمبيوتر للورق.'],
    ['Keyboard', 'Input: the most used type is QWERTY, generally with 104 keys.', 'جهاز إدخال، وأشهر نوع هو الـ QWERTY وفيه عادة 104 زرار.']
  ];
  function Desk({ ar }) {
    const [s, setS] = useState(0), hit = j => ({ onClick: () => setS(j), className: 'icv2-hit' }), c = j => 'icv2-sh' + (s === j ? ' icv2-bx icv2-on' : '');
    return html`<figure className="fig"><div className="fig-stage"><div className="icv2-w1"><svg className="icv2-svg" viewBox="0 0 330 192" role="img" aria-label="A computer on a desk: monitor, modem, system unit, mouse, speaker, printer and keyboard, numbered 1 to 7">
      <rect x="6" y="130" width="318" height="56" rx="6" fill="color-mix(in srgb, var(--fig-k) 9%, var(--paper))" />
      <g ...${hit(1)}><rect x="12" y="112" width="42" height="18" rx="3" className=${c(1)} /><path d="M20 121h4M28 121h4M36 121h4" stroke="var(--ok)" strokeWidth="3" /></g>
      <g ...${hit(2)}><rect x="60" y="26" width="42" height="104" rx="4" className=${c(2)} /><path d="M68 62h26M68 72h26" stroke="var(--graphite)" strokeWidth="2" /><circle cx="81" cy="114" r="4" fill="var(--ok)" /></g>
      <g ...${hit(0)}><path d="M160 108h16v14h14v8h-44v-8h14z" className="icv2-sh" /><rect x="112" y="10" width="112" height="100" rx="6" className=${c(0)} /><rect x="120" y="18" width="96" height="78" rx="2" fill="color-mix(in srgb, var(--fig-k) 30%, var(--paper))" /></g>
      <g ...${hit(4)}><rect x="230" y="50" width="22" height="80" rx="4" className=${c(4)} /><circle cx="241" cy="82" r="5" className="icv2-ln" /><circle cx="241" cy="108" r="8" className="icv2-ln" /></g>
      <g ...${hit(5)}><path d="M270 92v-26h42v26" fill="#fff" stroke="var(--graphite)" strokeWidth="1.5" /><rect x="260" y="90" width="62" height="40" rx="5" className=${c(5)} /><path d="M268 112h46" stroke="var(--graphite)" strokeWidth="2.4" /></g>
      <g ...${hit(6)}><rect x="84" y="142" width="132" height="36" rx="5" className=${c(6)} /><path d="M92 151h116M92 160h116M112 169h74" stroke="var(--graphite)" strokeWidth="4" strokeDasharray="6 3" /></g>
      <g ...${hit(3)}><rect x="240" y="142" width="24" height="36" rx="11" className=${c(3)} /><path d="M252 144v12" stroke="var(--graphite)" strokeWidth="2" /></g>
      ${[[168, 58], [22, 100], [81, 42], [280, 160], [241, 62], [291, 80], [150, 160]].map(([x, y], j) => html`<g key=${j} ...${hit(j)}><circle cx=${x} cy=${y} r="11.5" fill=${s === j ? 'var(--fig-s)' : 'var(--ink)'} /><text x=${x} y=${y + 5.2} textAnchor="middle" fontSize="15" fontWeight="700" style=${{ fill: s === j ? '#fff' : 'var(--paper)' }}>${j + 1}</text></g>`)}
      </svg>
      <div className="icv2-tabs" role="group" aria-label="Parts">${PARTS.map((p, j) => html`<button key=${j} aria-pressed=${String(s === j)} aria-label=${p[0]} onClick=${() => setS(j)}>${j + 1}</button>`)}</div>
      <div className="icv2-card" style=${{ minHeight: '66px' }}><b className="icv2-t">${s + 1}. ${PARTS[s][0]}</b>${PARTS[s][1]}</div></div></div>
      <${Cap} en="Tap a number. These are the seven parts in the lecture's hardware figure, in its order." ar=${'اضغط على رقم. دي السبع أجزاء اللي في صورة المحاضرة وبنفس الترتيب.<br>رقم ' + (s + 1) + ': ' + PARTS[s][2]} showAr=${ar} /></figure>`;
  }

  /* ── section 1: the block diagram of the lecture ── */
  function Units({ ar }) {
    const steps = [
      { en: 'Five units. The <b>CPU</b> box holds the <b>ALU</b> and the <b>control</b> unit.', ar: 'خمس وحدات. وصندوق الـ <b>CPU</b> جواه الـ <b>ALU</b> والـ <b>control</b>.' },
      { en: '<b>Input</b> goes into the control unit.', ar: 'الـ <b>Input</b> داخل على الـ control unit.' },
      { en: 'Control and <b>primary memory</b> exchange data in <b>both directions</b>.', ar: 'الـ control والـ <b>primary memory</b> بيتبادلوا البيانات <b>رايح جاي</b>.' },
      { en: 'Control and the <b>ALU</b> also work in both directions: data goes, the result comes back.', ar: 'الـ control والـ <b>ALU</b> كمان رايح جاي: البيانات بتروح والناتج بيرجع.' },
      { en: '<b>Secondary storage</b> is connected to the control unit in both directions too.', ar: 'الـ <b>Secondary storage</b> كمان متوصل بالـ control في الاتجاهين.' },
      { en: '<b>Output</b> comes out of the control unit.', ar: 'الـ <b>Output</b> خارج من الـ control unit.' }
    ];
    const [i, ctl] = useSteps(steps.length, 2800);
    return html`<figure className="fig"><div className="fig-stage"><svg className="icv2-svg" viewBox="0 0 330 262" role="img" aria-label="Input goes into the control unit, output comes out; control exchanges data with ALU, memory and secondary storage">
      <rect x="92" y="78" width="146" height="116" rx="10" className=${bx(i === 0)} /><text x="100" y="96" fontSize="15" className="icv2-k">CPU</text>
      <rect x="136" y="88" width="64" height="32" rx="7" className=${bx(i === 0 || i === 3)} /><text x="168" y="110" textAnchor="middle" fontSize="16" fontWeight="700">ALU</text>
      <rect x="112" y="150" width="106" height="34" rx="7" className=${bx(i >= 0)} /><text x="165" y="172" textAnchor="middle" fontSize="16" fontWeight="700">Control</text>
      <rect x="70" y="8" width="190" height="34" rx="7" className=${bx(i === 2)} /><text x="165" y="30" textAnchor="middle" fontSize="16" fontWeight="700">Primary memory</text>
      <rect x="70" y="222" width="190" height="34" rx="7" className=${bx(i === 4)} /><text x="165" y="244" textAnchor="middle" fontSize="16" fontWeight="700">Secondary storage</text>
      <rect x="4" y="150" width="60" height="34" rx="7" className=${bx(i === 1)} /><text x="34" y="172" textAnchor="middle" fontSize="16" fontWeight="700">Input</text>
      <rect x="264" y="150" width="62" height="34" rx="7" className=${bx(i === 5)} /><text x="295" y="172" textAnchor="middle" fontSize="16" fontWeight="700">Output</text>
      <path d="M64 167H110" className=${ln(i === 1, true)} />${Head(110, 167, -90, i === 1)}
      <path d="M218 167H262" className=${ln(i === 5, true)} />${Head(262, 167, -90, i === 5)}
      <path d="M165 122V148" className=${ln(i === 3, true)} />${Head(165, 122, 180, i === 3)}${Head(165, 148, 0, i === 3)}
      <path d="M165 186V220" className=${ln(i === 4, true)} />${Head(165, 186, 180, i === 4)}${Head(165, 220, 0, i === 4)}
      <path d="M222 44V148" className=${ln(i === 2, true)} transform="translate(-9 0)" />${Head(213, 44, 180, i === 2)}${Head(213, 148, 0, i === 2)}
      </svg></div><${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 4: two buses, one trap ── */
  function Buses({ ar }) {
    const steps = [
      { en: 'Inside the system unit, the <b>motherboard</b> is the main circuit board.', ar: 'جوه الـ system unit الـ <b>motherboard</b> هي لوحة الدواير الرئيسية.' },
      { en: '<b>System bus</b>: moves data back and forth between the <b>CPU and memory</b>.', ar: 'الـ <b>System bus</b> بينقل البيانات رايح جاي بين <b>الـ CPU والـ memory</b>.' },
      { en: '<b>Expansion buses</b>: connect the <b>CPU to peripheral devices</b>, typically input and output devices.', ar: 'الـ <b>Expansion buses</b> بتوصل <b>الـ CPU بالأجهزة الخارجية</b>، غالبًا أجهزة الإدخال والإخراج.' },
      { en: '<b>Expansion slot</b>: a location on the motherboard where cards go in. <b>Port</b>: a connector on the <b>exterior</b> of the system unit.', ar: 'الـ <b>Expansion slot</b> مكان على الـ motherboard بنركب فيه الكروت. والـ <b>Port</b> وصلة على جسم الجهاز <b>من بره</b>.' },
      { en: '<b>Cache</b>: a special group of very fast memory chips <b>on or close to the CPU</b>.', ar: 'الـ <b>Cache</b> مجموعة chips سريعة جدًا <b>على الـ CPU أو قريبة منه</b>.' }
    ];
    const [i, ctl] = useSteps(steps.length, 3600);
    return html`<figure className="fig"><div className="fig-stage"><svg className="icv2-svg" viewBox="0 0 330 262" role="img" aria-label="System unit with motherboard, CPU, cache, memory, expansion slot, port and the buses between them">
      <rect x="6" y="6" width="234" height="250" rx="10" fill="none" stroke="var(--graphite)" strokeWidth="1.6" strokeDasharray="6 5" /><text x="16" y="25" fontSize="15" className="icv2-mu">System unit</text>
      <rect x="16" y="34" width="212" height="212" rx="8" className=${bx(i === 0)} /><text x="26" y="236" fontSize="15" className="icv2-k">Motherboard</text>
      <rect x="28" y="48" width="80" height="78" rx="7" className=${bx(i === 1 || i === 2)} /><text x="68" y="74" textAnchor="middle" fontSize="16" fontWeight="700">CPU</text>
      <rect x="35" y="90" width="66" height="28" rx="5" className=${bx(i === 4)} /><text x="68" y="109" textAnchor="middle" fontSize="15">Cache</text>
      <rect x="148" y="48" width="72" height="78" rx="7" className=${bx(i === 1)} /><text x="184" y="84" textAnchor="middle" fontSize="16" fontWeight="700">RAM</text><text x="184" y="103" textAnchor="middle" fontSize="15" className="icv2-mu">memory</text>
      <path d="M112 76H144" className=${ln(i === 1, true)} style=${{ strokeWidth: 7 }} />${i === 1 && html`<text x="128" y="146" textAnchor="middle" fontSize="16" className="icv2-k">System bus</text>`}
      <path d="M52 128V176H196" className=${ln(i === 2, true)} style=${{ strokeWidth: i === 2 ? 7 : 4 }} /><path d="M118 176V188" className=${ln(i === 2)} />
      ${i === 2 && html`<text x="60" y="167" fontSize="16" className="icv2-k">Expansion buses</text>`}
      <rect x="84" y="188" width="70" height="28" rx="4" className=${bx(i === 3 || i === 2)} /><text x="119" y="207" textAnchor="middle" fontSize="15">Slot</text>
      <rect x="196" y="160" width="50" height="32" rx="4" className=${bx(i === 3 || i === 2)} /><text x="221" y="181" textAnchor="middle" fontSize="15">Port</text>
      <path d="M246 176H262" className=${ln(i === 2, true)} />
      <rect x="262" y="146" width="64" height="60" rx="7" className=${bx(i === 2)} /><text x="294" y="172" textAnchor="middle" fontSize="15" fontWeight="700">Mouse,</text><text x="294" y="191" textAnchor="middle" fontSize="15" fontWeight="700">printer</text>
      <text x="284" y="228" textAnchor="middle" fontSize="15" className="icv2-mu">external</text><text x="284" y="246" textAnchor="middle" fontSize="15" className="icv2-mu">hardware</text>
      </svg></div><${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 5: the machine cycle on the notes' example "add 5 and 7" ── */
  function Cycle({ ar }) {
    const steps = [
      { en: 'The program waits in memory. One instruction: <b>add 5 and 7</b>. ‡', ar: 'البرنامج مستني في الـ memory. تعليمة واحدة: <b>اجمع 5 و 7</b>. ‡' },
      { en: '<b>1. Fetch</b>: the program instruction is fetched from memory.', ar: 'الخطوة الأولى <b>Fetch</b>: التعليمة بتيجي من الـ memory.' },
      { en: '<b>2. Decode</b>: the instruction is decoded so the control unit, ALU and FPU can understand it. It is an addition.', ar: 'الخطوة التانية <b>Decode</b>: بنفك شفرة التعليمة عشان الـ CU والـ ALU والـ FPU يفهموها. طلعت عملية جمع.' },
      { en: '<b>3. Execute</b>: the instruction is carried out. The ALU calculates 5 + 7 = 12.', ar: 'الخطوة التالتة <b>Execute</b>: التعليمة بتتنفذ. الـ ALU بيحسب <bdi dir="ltr">5 + 7 = 12</bdi>.' },
      { en: '<b>4. Store</b>: the result goes to a <b>register</b> or to <b>memory</b>, depending on the instruction.', ar: 'الخطوة الرابعة <b>Store</b>: الناتج بيروح لـ <b>register</b> أو للـ <b>memory</b> على حسب التعليمة.' }
    ];
    const [i, ctl] = useSteps(steps.length, 3400);
    return html`<figure className="fig"><div className="fig-stage"><svg className="icv2-svg" viewBox="0 0 330 250" role="img" aria-label="The instruction add 5, 7 is fetched from memory, decoded by the control unit, executed by the ALU and its result 12 is stored">
      ${['Fetch', 'Decode', 'Execute', 'Store'].map((n, j) => html`<g key=${n}><rect x=${4 + j * 82} y="4" width="76" height="30" rx="15" className=${bx(false)} style=${i === j + 1 ? { fill: 'var(--fig-s)', stroke: 'var(--fig-s)' } : null} /><text x=${42 + j * 82} y="24" textAnchor="middle" fontSize="15" style=${i === j + 1 ? { fill: '#fff', fontWeight: 700 } : null}>${n}</text></g>`)}
      <rect x="4" y="48" width="112" height="196" rx="9" className=${bx(i <= 1 || i === 4)} /><text x="60" y="68" textAnchor="middle" fontSize="16" fontWeight="700">Memory</text>
      <rect x="12" y="80" width="96" height="30" rx="5" className=${bx(i <= 1)} /><text x="60" y="100" textAnchor="middle" fontSize="15">add 5, 7</text>
      <rect x="12" y="196" width="96" height="34" rx="5" className=${bx(i === 4)} strokeDasharray="5 4" /><text x="60" y="218" textAnchor="middle" fontSize="16" className=${i === 4 ? 'icv2-k' : 'icv2-mu'}>${i === 4 ? 'or 12' : 'free'}</text>
      <rect x="156" y="48" width="170" height="196" rx="9" className=${bx(false)} /><text x="166" y="68" fontSize="16" className="icv2-k">CPU</text>
      <rect x="166" y="76" width="150" height="48" rx="7" className=${bx(i === 1 || i === 2)} /><text x="241" y="${i >= 1 ? 95 : 105}" textAnchor="middle" fontSize="15" fontWeight="700">Control unit</text>${i >= 1 && html`<text x="241" y="115" textAnchor="middle" fontSize="15">${i === 1 ? 'add 5, 7' : 'addition: 5, 7'}</text>`}
      <rect x="166" y="136" width="150" height="46" rx="7" className=${bx(i === 3)} /><text x="241" y=${i >= 3 ? 154 : 164} textAnchor="middle" fontSize="15" fontWeight="700">ALU</text>${i >= 3 && html`<text x="241" y="174" textAnchor="middle" fontSize="16">5 + 7 = 12</text>`}
      <rect x="166" y="194" width="150" height="42" rx="7" className=${bx(i === 4)} /><text x="241" y="220" textAnchor="middle" fontSize="15" fontWeight="700">${i === 4 ? 'Register: 12' : 'Registers'}</text>
      <path d="M108 95H164" className=${ln(i === 1, true)} opacity=${i === 1 ? 1 : .25} />${i === 1 && Head(164, 95, -90, true)}
      ${i === 4 && html`<g><path d="M166 160H142V213H112" className=${ln(true, true)} />${Head(112, 213, 90, true)}<path d="M142 213H164" className=${ln(true, true)} />${Head(164, 213, -90, true)}</g>`}
      </svg></div><${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 5: pipelining, three instructions (the drawing is ours) ── */
  function Pipe({ ar }) {
    const [on, setOn] = useState(false), N = ['F', 'D', 'E', 'S'], total = on ? 6 : 12, cw = 24, x0 = 32;
    return html`<figure className="fig"><div className="fig-stage"><div className="icv2-w1"><svg className="icv2-svg" viewBox="0 0 330 150" role="img" aria-label="Three instructions with and without pipelining">
      ${Array.from({ length: 12 }, (_, t) => html`<g key=${t}><path d=${`M${x0 + t * cw} 24V136`} stroke="var(--line)" strokeWidth="1" /><text x=${x0 + t * cw + 12} y="18" textAnchor="middle" fontSize="15" className="icv2-mu">${t + 1}</text></g>`)}
      ${[0, 1, 2].map(r => html`<g key=${r}><text x="4" y=${49 + r * 38} fontSize="15" fontWeight="700">I${r + 1}</text>${N.map((n, j) => { const t = on ? r + j : r * 4 + j; return html`<g key=${j} style=${{ transform: `translate(${x0 + t * cw}px, ${29 + r * 38}px)`, transition: calm() ? 'none' : 'transform .6s ease' }}><rect x="1" y="0" width=${cw - 2} height="29" rx="4" className=${bx(true)} /><text x="12" y="20" textAnchor="middle" fontSize="15" fontWeight="700">${n}</text></g>`; })}</g>`)}
      </svg>
      <div className="icv2-tabs"><button aria-pressed=${String(!on)} onClick=${() => setOn(false)}>One by one</button><button aria-pressed=${String(on)} onClick=${() => setOn(true)}>Pipelining</button></div>
      <p className="icv2-sum">3 instructions: ${total} time steps</p></div></div>
      <${Cap} en=${(on ? 'A new instruction starts its first step <b>before the previous one has finished</b>. In time step 3, three instructions are in progress, each in a <b>different step</b>. ‡' : 'Each instruction waits until the previous one has finished its four steps. ‡') + ' F = Fetch, D = Decode, E = Execute, S = Store. The drawing is ours.'} ar=${(on ? 'كل تعليمة جديدة بتبدأ <b>قبل ما اللي قبلها تخلص</b>. في الوقت رقم 3 فيه تلات تعليمات شغالين، كل واحدة في <b>خطوة مختلفة</b>. ‡' : 'كل تعليمة مستنية اللي قبلها تخلص الأربع خطوات. ‡') + ' الحروف هي أول حرف من كل خطوة، والرسمة من عندنا.'} showAr=${ar} /></figure>`;
  }

  /* ── section 8: open, type, save, cut the power ── */
  function Power({ ar }) {
    const S0 = { on: true, prog: false, text: false, saved: false, cut: false };
    const [s, setS] = useState(S0), set = o => setS(Object.assign({}, s, o));
    const msg = !s.on ? (s.lost ? ['The report was only in RAM, so it is <b>lost</b>. RAM is volatile: its contents disappear without power. The BIOS in ROM and the original program on the hard disk remain.', 'التقرير كان في الـ RAM بس، فـ <b>ضاع</b>. الـ RAM بتفضى لما الكهربا تقطع. لكن الـ BIOS في الـ ROM والبرنامج الأصلي على الـ hard disk فاضلين.']
      : s.saved ? ['RAM is empty, but the report was <b>saved</b>: the copy on the hard disk remains. ROM remains too.', 'الـ RAM فضيت، بس التقرير <b>اتعمله save</b>، والنسخة اللي على الـ hard disk موجودة. والـ ROM كمان زي ما هي.']
      : ['RAM is <b>empty</b>. ROM and the hard disk keep everything: they are non-volatile.', 'الـ RAM <b>فضيت</b>. لكن الـ ROM والـ hard disk محتفظين بكل حاجة لأنهم non-volatile.'])
      : s.saved ? ['Saved: now there is a <b>permanent</b> copy on the hard disk. Cut the power and see.', 'عملنا save: بقى فيه نسخة <b>دايمة</b> على الـ hard disk. اقطع الكهربا وشوف.']
      : s.text ? ['Your report is in <b>RAM only</b>. Save it, or cut the power and see what happens.', 'تقريرك في <b>الـ RAM بس</b>. اعمله save، أو اقطع الكهربا وشوف اللي هيحصل.']
      : s.prog ? ['The <b>original</b> of Word stays on the hard disk; a <b>temporary copy</b> is in RAM, and that is the copy you use.', 'النسخة <b>الأصلية</b> من Word لسه على الـ hard disk، و <b>نسخة مؤقتة</b> بقت في الـ RAM وهي اللي بتشتغل عليها.']
      : ['The computer is on. Open a program and watch what is copied where.', 'الجهاز شغال. افتح برنامج وشوف إيه بيتنسخ فين.'];
    const Row = (name, kind, chips, cls) => html`<div className=${cls}><b className="icv2-t"><span>${name}</span><em>${kind}</em></b><div className="icv2-chips">${chips.length ? chips.map(c => html`<span key=${c}>${c}</span>`) : html`<span className="icv2-empty">empty</span>`}</div></div>`;
    return html`<figure className="fig"><div className="fig-stage"><div className="icv2-w1"><div className="icv2-pc">
      ${Row('RAM', 'temporary, volatile', s.on ? [].concat(s.prog ? 'Word (copy)' : [], s.text ? 'Report' : []) : [], s.on ? '' : 'icv2-x')}
      ${Row('ROM', 'permanent', ['BIOS'], s.on ? '' : 'icv2-y')}
      ${Row('Hard disk', 'permanent storage', ['Word (original)'].concat(s.saved ? 'Report' : []), s.on ? '' : 'icv2-y')}</div>
      <div className="icv2-tabs"><button disabled=${!s.on || s.prog} onClick=${() => set({ prog: true })}>Open Word</button><button disabled=${!s.on || !s.prog || s.text} onClick=${() => set({ text: true })}>Type</button><button disabled=${!s.on || !s.text || s.saved} onClick=${() => set({ saved: true })}>Save</button></div>
      <div className="icv2-tabs"><button className="icv2-danger" disabled=${!s.on} onClick=${() => set({ on: false, lost: s.text && !s.saved })}>Cut the power</button><button onClick=${() => setS(S0)}>Start again</button></div></div></div>
      <${Cap} en=${msg[0]} ar=${msg[1]} showAr=${ar} /></figure>`;
  }

  /* ── section 7: which optical disc can hold the file ── */
  const SIZES = [0.1, 0.3, 0.6, 0.68, 1, 2, 4, 6, 8, 8.4, 10, 20, 35, 50, 60];
  const mb = g => g < 1 ? Math.round(g * 1000) + ' MB' : g + ' GB';
  function Discs({ ar }) {
    const [k, setK] = useState(7), f = SIZES[k], D = [['CD', 0.7, '700 MB'], ['DVD', 8.4, '8.4 GB'], ['Blu-ray disc', 50, '50 GB']], fit = D.filter(d => f <= d[1]), best = fit[0];
    return html`<figure className="fig"><div className="fig-stage"><div className="icv2-w1">
      <label className="icv2-rg">File size: <b>${mb(f)}</b><input type="range" min="0" max=${SIZES.length - 1} step="1" value=${k} onInput=${e => setK(+e.target.value)} onChange=${e => setK(+e.target.value)} aria-label="File size" /></label>
      <div className="icv2-dsc">${D.map(d => { const ok = f <= d[1]; return html`<div key=${d[0]}><p><span>${d[0]}: up to ${d[2]}</span><em className=${ok ? 'icv2-y' : 'icv2-x'}>${ok ? 'fits' : 'too small'}</em></p><i><u className=${ok ? '' : 'icv2-x'} style=${{ width: Math.max(1, Math.min(100, f / d[1] * 100)) + '%' }}></u></i></div>`; })}</div></div></div>
      <${Cap} en=${(best ? 'The smallest disc that can hold it: <b>' + best[0] + '</b>.' : '<b>No</b> optical disc of the lecture can hold it.') + ' The bar shows how much of each disc the file fills. All three are read by <b>laser light</b>.'} ar=${(best ? 'أصغر قرص يشيله هو الـ <b>' + best[0] + '</b>.' : '<b>مفيش</b> قرص من التلاتة يشيله.') + ' الشريط بيبيّن الملف هياخد قد إيه من كل قرص. والتلاتة بيشتغلوا <b>بضوء الليزر</b>.'} showAr=${ar} /></figure>`;
  }

  /* ── section 11: the converter ── */
  const UN = ['bits', 'B', 'KB', 'MB', 'GB', 'TB'], step = j => j === 0 ? 8 : 1024;   // from unit j to j + 1
  const show = x => { if (x === 0) return '0'; if (Number.isInteger(x) && x < 1e16) return String(x); if (x >= 1e16) return x.toExponential(4).replace('e+', ' × 10^'); const t = x >= 0.001 ? String(+x.toPrecision(8)) : x.toExponential(4).replace('e-', ' × 10^-'); return t; };
  function Convert({ ar }) {
    const [v, setV] = useState('3'), [a, setA] = useState(3), [b, setB] = useState(0);
    const good = /^\d{1,6}(\.\d{1,4})?$/.test(v.trim()), lines = []; let x = good ? Number(v.trim()) : 0;
    if (good && a !== b) { if (a > b) for (let j = a; j > b; j--) { const y = x * step(j - 1); lines.push(`${show(x)} × ${step(j - 1)} = ${show(y)} ${UN[j - 1]}`); x = y; } else for (let j = a; j < b; j++) { const y = x / step(j); lines.push(`${show(x)} ÷ ${step(j)} = ${show(y)} ${UN[j + 1]}`); x = y; } }
    const lo = Math.min(a, b), hi = Math.max(a, b), opt = UN.map((u, j) => html`<option key=${u} value=${j}>${u}</option>`);
    const m = !good ? ['Write a positive number, up to 6 digits before the point.', 'اكتب رقم موجب، لحد 6 خانات قبل العلامة.'] : a === b ? ['The same unit: nothing to do.', 'نفس الوحدة، مفيش تحويل.'] : a > b ? ['Going to a <b>smaller</b> unit: <b>multiply</b> by 1024 in each step, and by 8 in the last step from bytes to bits.', 'رايحين لوحدة <b>أصغر</b>: <b>نضرب</b> في 1024 في كل خطوة، وفي 8 في خطوة الـ bytes للـ bits.'] : ['Going to a <b>bigger</b> unit: <b>divide</b> by 1024 in each step, and by 8 from bits to bytes.', 'رايحين لوحدة <b>أكبر</b>: <b>نقسم</b> على 1024 في كل خطوة، وعلى 8 من bits لـ bytes.'];
    return html`<figure className="fig"><div className="fig-stage"><div className="icv2-w1">
      <div className="icv2-sel"><label>Number<input inputMode="decimal" value=${v} onInput=${e => setV(e.target.value)} onChange=${e => setV(e.target.value)} /></label><label>From<select value=${a} onChange=${e => setA(+e.target.value)}>${opt}</select></label><label>To<select value=${b} onChange=${e => setB(+e.target.value)}>${opt}</select></label></div>
      <div className="icv2-lad">${[5, 4, 3, 2, 1, 0].map(j => html`<span key=${j} className=${j === a || j === b ? 'icv2-end' : j > lo && j < hi ? 'icv2-on' : ''}>${UN[j]}</span>`)}</div>
      <div className="icv2-wk">${lines.length ? lines.map((l, j) => html`<div key=${j}>${l}</div>`) : html`<div>${good ? show(Number(v)) + ' ' + UN[a] : 'not a number'}</div>`}</div>
      <div className="icv2-tabs"><button onClick=${() => { setV('10'); setA(1); setB(0); }}>10 B</button><button onClick=${() => { setV('3'); setA(3); setB(0); }}>3 MB</button><button onClick=${() => { setV('2'); setA(4); setB(2); }}>2 GB</button><button onClick=${() => { setV('4096'); setA(1); setB(2); }}>4096 B</button></div></div></div>
      <${Cap} en=${m[0]} ar=${m[1]} showAr=${ar} /></figure>`;
  }

  /* ── section 13: a bitmap, one bit a pixel (our own picture) ── */
  const PIC = ['00111100', '01000010', '10100101', '10000001', '10100101', '10011001', '01000010', '00111100'];
  function Bitmap({ ar }) {
    const [p, setP] = useState(PIC), tog = (r, c) => setP(p.map((x, j) => j === r ? x.slice(0, c) + (x[c] === '1' ? '0' : '1') + x.slice(c + 1) : x));
    const black = p.join('').split('1').length - 1;
    return html`<figure className="fig"><div className="fig-stage"><div className="icv2-bmp">
      <div className="icv2-px" role="group" aria-label="8 by 8 pixels">${p.flatMap((row, r) => [...row].map((b, c) => html`<button key=${r + '-' + c} aria-pressed=${String(b === '1')} aria-label=${'Row ' + (r + 1) + ' column ' + (c + 1)} onClick=${() => tog(r, c)}></button>`))}</div>
      <div className="icv2-bits" aria-hidden="true">${p.map((row, r) => html`<div key=${r}>${row}</div>`)}</div></div>
      <p className="icv2-sum">8 × 8 = 64 pixels = 64 bits = 8 bytes</p>
      <div className="icv2-w1"><div className="icv2-tabs"><button onClick=${() => setP(PIC)}>Face</button><button onClick=${() => setP(PIC.map(() => '00000000'))}>Clear</button></div></div></div>
      <${Cap} en=${'Tap the dots. The computer keeps only 0s and 1s: here 1 = black, 0 = white (' + black + ' black). A real <b>bitmap</b> is the same idea: a grid of hundreds of thousands of dots, called <b>pixels</b>. Our own small example, with one bit a pixel.'} ar=${'اضغط على النقط. الكمبيوتر مخزن أصفار ووحايد بس: هنا الـ 1 أسود والـ 0 أبيض. والـ <b>bitmap</b> الحقيقي نفس الفكرة: شبكة من مئات الآلاف من النقط اسمها <b>pixels</b>. مثال صغير من عندنا، كل pixel بـ bit واحد.'} showAr=${ar} /></figure>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'ic-desk': Desk, 'ic-units': Units, 'ic-buses': Buses, 'ic-cycle': Cycle, 'ic-pipeline': Pipe, 'ic-power': Power, 'ic-discs': Discs, 'ic-convert': Convert, 'ic-bitmap': Bitmap });
})();

/* ── part L3 ── */
/* ── part L3 ── */
// Introduction to Computer Science visuals, Lecture 3 (number systems and conversions): a counter in four systems, bits you can switch, a map that picks the method,
// and one worked calculator per method (place values, division, multiplication, groups of bits, octal and hexadecimal through binary). All arithmetic is on whole numbers (BigInt), so nothing is rounded.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar, calm } = window.FIGKIT;
  const CSS = `
.icv3-w{ max-width:440px; margin:0 auto; color:var(--ink); }
.icv3-top{ padding-top:10px !important; padding-bottom:0 !important; } .icv3-tight{ padding-top:0 !important; padding-bottom:6px !important; } .icv3-tight ~ .fig-cap{ padding:7px 14px 9px; }
.icv3-in{ display:grid; grid-template-columns:minmax(0,1fr) auto; gap:6px; margin:0; }
.icv3-in input{ font:600 16px/1.2 var(--mono); width:100%; min-width:0; box-sizing:border-box; padding:7px 8px; border:1.5px solid var(--line); border-radius:8px; background:var(--paper); color:var(--ink); }
.icv3-in input:focus{ outline:2px solid var(--fig-k); outline-offset:0; }
.icv3-in button{ font:700 14px/1 var(--body); min-height:36px; min-width:44px; padding:0 11px; border-radius:8px; border:0; background:var(--fig-s); color:#fff; cursor:pointer; }
.icv3-ex{ display:flex; flex-wrap:wrap; gap:5px; margin:7px 0 0; }
.icv3-ex button{ font:600 12px/1 var(--mono); min-height:30px; padding:0 8px; border-radius:99px; border:1px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.icv3-ex button.icv3-md{ font:700 12px/1 var(--body); border-radius:8px; }
.icv3-ex button[aria-pressed="true"]{ border-color:var(--fig-k); box-shadow:0 0 0 1px var(--fig-k); }
.icv3-card{ margin:7px auto 0; padding:5px 4px; background:var(--paper); border:1px solid var(--line); border-radius:10px; display:grid; justify-content:center; }
.icv3-card span{ font:600 13.5px/19px var(--mono); white-space:nowrap; min-width:0; }
.icv3-plc span{ font-size:13px; }
.icv3-card span.icv3-hd{ font:700 12px/18px var(--body); color:var(--graphite); }
.icv3-card span.icv3-r{ color:var(--fig-k); font-weight:800; }
.icv3-card span.icv3-z{ color:var(--graphite); }
.icv3-card span.icv3-now{ background:color-mix(in srgb, var(--fig-k) 18%, transparent); }
.icv3-new{ animation:icv3-in .4s ease-out both; }
@keyframes icv3-in{ from{ opacity:0; transform:translateY(-6px); } }
.icv3-card i.icv3-pt{ grid-column:1 / -1; border-top:1.5px dashed var(--pen); margin:2px 0; }
.icv3-arrw{ position:relative; width:20px; } .icv3-arr{ position:absolute; right:0; top:0; width:16px; height:100%; } .icv3-arr path{ stroke:var(--pen); stroke-width:2.4; fill:none; stroke-linecap:round; stroke-linejoin:round; }
.icv3-res{ margin:5px 0 0; text-align:center; font:700 15px/1.35 var(--mono); min-height:1.35em; overflow-wrap:anywhere; } .icv3-res b{ color:var(--fig-k); } .icv3-res sub{ font-size:11.5px; } .icv3-two sup{ font-size:12.5px; }
.icv3-g{ display:grid; margin:7px auto 0; padding:6px 3px; background:var(--paper); border:1px solid var(--line); border-radius:10px; justify-content:center; }
.icv3-g > span{ font:700 14px/22px var(--mono); text-align:center; min-width:0; white-space:nowrap; }
.icv3-g > span.icv3-wt{ font:600 11.5px/16px var(--body); color:var(--graphite); }
.icv3-g > span.icv3-dg{ font:800 17px/24px var(--mono); margin:0 1.5px; border-radius:6px; background:var(--paper-2); }
.icv3-g > span.icv3-to{ color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 16%, transparent); }
.icv3-g > span.icv3-br{ height:6px; margin:1px 2px 3px; border:1.6px solid var(--graphite); border-top:0; } .icv3-g > span.icv3-br.icv3-up{ border-top:1.6px solid var(--graphite); border-bottom:0; margin:3px 2px 1px; } .icv3-g > span.icv3-br.icv3-k{ border-color:var(--fig-k); }
.icv3-g > span.icv3-pad{ color:var(--pen); }
.icv3-g > span.icv3-off{ color:var(--graphite); text-decoration:line-through; }
.icv3-odo{ display:grid; grid-template-columns:auto minmax(0,1fr); gap:5px 10px; align-items:center; } .icv3-odo > b{ font:700 13px/1.2 var(--body); }
.icv3-odo > div{ display:flex; justify-content:flex-end; gap:3px; }
.icv3-odo i{ font:700 18px/30px var(--mono); font-style:normal; width:24px; text-align:center; border:1.5px solid var(--line); border-radius:5px; background:var(--paper); color:var(--ink); } .icv3-odo i.icv3-ch{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 18%, var(--paper)); animation:icv3-in .3s ease-out both; }
.icv3-sw{ display:grid; gap:4px; margin-top:4px; } .icv3-sw button{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper); color:var(--ink); cursor:pointer; padding:4px 0; min-height:48px; font:600 11.5px/1.2 var(--body); min-width:0; } .icv3-sw button b{ display:block; font:800 18px/1.2 var(--mono); }
.icv3-sw button[aria-pressed="true"]{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 18%, var(--paper)); }
.icv3-lab{ font:700 12.5px/1.3 var(--body); color:var(--graphite); margin:6px 0 0; display:flex; justify-content:space-between; } .icv3-lab:first-child{ margin-top:0; }
.icv3-pick{ display:grid; grid-template-columns:auto repeat(4, minmax(0,1fr)); gap:5px; align-items:center; margin-bottom:5px; font:700 13px/1 var(--body); } .icv3-pick button{ font:700 12px/1 var(--body); min-height:32px; padding:0 2px; border:1.5px solid var(--line); border-radius:8px; background:var(--paper); color:var(--ink); cursor:pointer; } .icv3-pick button[aria-pressed="true"]{ background:var(--fig-s); color:#fff; border-color:transparent; } .icv3-pick button:disabled{ opacity:.4; }
.icv3-dots{ display:flex; justify-content:center; gap:4px; } .icv3-dots i{ font:700 16px/28px var(--mono); font-style:normal; width:22px; text-align:center; border:1.5px solid var(--fig-k); border-radius:5px; background:color-mix(in srgb, var(--fig-k) 14%, var(--paper)); }
.icv3-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-top:8px; text-align:center; } .icv3-two > div{ border:1.5px solid var(--line); border-radius:10px; background:var(--paper); padding:7px 4px; font:600 12.5px/1.3 var(--body); } .icv3-two b{ display:block; font:800 22px/1.25 var(--mono); color:var(--fig-k); }
@media (prefers-reduced-motion: reduce){ .icv3-new, .icv3-odo i.icv3-ch{ animation:none; } }
`;
  if (!document.getElementById('icv3-css')) { const s = document.createElement('style'); s.id = 'icv3-css'; s.textContent = CSS; document.head.appendChild(s); }

  /* ── numbers: digits are characters, values are BigInt ── */
  const V = c => parseInt(c, 36), L = s => `<span class="ltr">${s}</span>`, N = s => `<bdi dir="ltr">${s}</bdi>`, BITS = { 2: 1, 8: 3, 16: 4 };
  const up = (v, b) => v.toString(b).toUpperCase(), nm = { 2: 'binary', 8: 'octal', 10: 'decimal', 16: 'hexadecimal' }, B = (s, b) => `(${s})<sub>${b}</sub>`;
  // the point is typed as "."; returns { i, f } as strings of digits, or null
  function parse(s, base, mi, mf) {
    s = String(s).toUpperCase().replace(/\s+/g, ''); const p = s.split('.'); if (p.length > 2 || !(p[0] + (p[1] || ''))) return null;
    const i = p[0].replace(/^0+(?=.)/, '') || '0', f = p[1] || ''; if (i.length > mi || f.length > mf) return null;
    for (const c of i + f) if (!/[0-9A-Z]/.test(c) || V(c) >= base) return null; return { i, f };
  }
  const int = (s, b) => [...s].reduce((t, c) => t * BigInt(b) + BigInt(V(c)), 0n);
  // n / 10^k as an exact decimal string;  n / 2^m the same way
  const d10 = (n, k) => { let s = String(n).padStart(k + 1, '0'); if (!k) return s; const f = s.slice(-k).replace(/0+$/, ''); return s.slice(0, -k) + (f ? '.' + f : ''); };
  const d2 = (n, m) => d10(n * 5n ** BigInt(m), m), join = x => x.i + (x.f ? '.' + x.f : '');
  const toDec = (x, b) => b === 10 ? join(x) : d2(int(x.i + x.f, b), BITS[b] * x.f.length);
  const letters = s => [...new Set([...s].filter(c => /[A-F]/.test(c)))].map(c => c + ' = ' + V(c)).join(', ');

  /* ── method 1: place values (any base to decimal) ── */
  function places(x, b) {
    const ds = [...x.i, ...x.f], n = x.i.length, rows = ds.map((c, k) => { const p = n - 1 - k, m = p < 0 ? BITS[b] * -p : 0, w = p < 0 ? d2(1n, m) : String(BigInt(b) ** BigInt(p)); return { c, v: V(c), p, w, pr: p < 0 ? d2(BigInt(V(c)), m) : String(BigInt(V(c)) * BigInt(b) ** BigInt(p)) }; });
    const val = toDec(x, b), nz = rows.filter(r => r.v), sum = nz.length > 1 ? nz.map(r => r.pr).join(' + ') + ' = ' : '', lt = letters(x.i + x.f), S = [];
    S.push({ en: `Number the places from the point: 0, 1, 2 ... going <b>left</b>${x.f ? ', and −1, −2 ... going <b>right</b>' : ''}.`, ar: `رقّم الأماكن من عند العلامة: ناحية <b>الشمال</b> 0 و 1 و 2${x.f ? '، وناحية <b>اليمين</b> سالب 1 وسالب 2' : ''}.` });
    S.push({ en: `The value of each place is ${b}<sup>position</sup>. You come <b>from</b> base ${b}, so use the powers of ${b}.`, ar: `قيمة كل مكان هي ${b} أس رقم المكان. إنت جاي <b>من</b> أساس ${b}، فاستخدم قوى الـ ${b}.` });
    S.push({ en: `Multiply each digit by the value of its place.${lt ? ` Change letters to numbers first: ${lt}.` : ''}`, ar: `اضرب كل رقم في قيمة مكانه.${lt ? ` وحوّل الحروف لأرقام الأول:${L(lt)}` : ''}` });
    S.push({ en: `Add the results: ${sum}<b>${val}</b>.`, ar: `اجمع النواتج:${L(sum + `<b>${val}</b>`)}` });
    return { kind: 'places', rows, b, n, steps: S, from: B(join(x), b), res: B(val, 10), val };
  }

  /* ── method 2: repeated division (whole decimal number to base b) ── */
  function divide(x, b) {
    const N0 = Number(x.i), rows = []; let q = N0; do { const n = q, r = n % b; q = (n - r) / b; rows.push({ n, q, r, d: up(r, b) }); } while (q > 0);
    const out = rows.map(r => r.d).reverse().join(''), S = [], last = rows.length - 1;
    S.push({ en: `Divide ${N0} by <b>${b}</b>, the base you go <b>to</b>. Write the whole quotient and the remainder.`, ar: `اقسم ${N0} على <b>${b}</b>، الأساس اللي رايح <b>له</b>. اكتب الناتج الصحيح والباقي.` });
    rows.forEach((r, k) => { const e = `${r.n} − ${r.q} × ${b} = ${r.r}`, let1 = r.r > 9 ? ` = <b>${r.d}</b>` : '';
      S.push({ en: (b === 2 ? `${r.n} is ${r.r ? 'odd, so the remainder is <b>1</b>' : 'even, so the remainder is <b>0</b>'}.` : `Remainder: ${e}${let1}.`) + (k === last ? ' The quotient is <b>0</b>: stop.' : ` Go on with ${r.q}.`),
        ar: (b === 2 ? `العدد ${r.n} ${r.r ? 'فردي، فالباقي <b>1</b>' : 'زوجي، فالباقي <b>0</b>'}.` : `الباقي هو:${L(e + let1)}`) + (k === last ? ' الناتج بقى <b>0</b>، فنقف.' : ` نكمل بـ ${r.q}.`) }); });
    const chk = rows.map((r, k) => [r.r, b ** k]).reverse().filter(z => z[0]).map(([d, w]) => b === 2 ? String(w) : `${d}×${w}`), c = chk.length > 1 || b > 2 && chk.length ? `${chk.join(' + ')} = ${N0}` : '';
    S.push({ en: `Read the remainders <b>from bottom to top</b>: <b>${out}</b>.${c ? ` Check: ${c}.` : ''}`, ar: `اقرا البواقي <b>من تحت لفوق</b>.${c ? ` نتأكد:${L(c)}` : ''}` });
    return { kind: 'div', rows, b, steps: S, from: B(N0, 10), res: B(out, b), val: out };
  }

  /* ── method 3: repeated multiplication (decimal fraction to base b); the whole part is divided as in method 2 ── */
  function multiply(x, b, max) {
    const k = x.f.length, M = 10n ** BigInt(k), rows = [], seen = {}; let F = BigInt(x.f), back = null; if (!F) return null;
    while (F && rows.length < max) { if (back == null && seen[F] != null) back = { at: rows.length, from: seen[F], f: d10(F, k) }; seen[F] = seen[F] == null ? rows.length : seen[F]; const p = F * BigInt(b), w = p / M; rows.push({ f: d10(F, k), p: d10(p, k), w: Number(w), d: up(w, b) }); F = p % M; }
    const ends = !F, whole = up(BigInt(x.i), b), dig = rows.map(r => r.d).join(''), out = whole + '.' + dig + (ends ? '' : '...'), S = [], block = back ? dig.slice(back.from, back.at) : '';
    S.push({ en: `Split at the point. The whole part ${x.i} is <b>divided</b> by ${b} and gives ${whole}. The fraction 0.${x.f} is <b>multiplied</b> by ${b}.`, ar: `افصل عند العلامة. الجزء الصحيح ${x.i} <b>بنقسمه</b> على ${b} فيطلع ${N(whole)}. والكسر ${N('0.' + x.f)} <b>بنضربه</b> في ${b}.` });
    rows.forEach((r, j) => { const nx = rows[j + 1] ? rows[j + 1].f : ends ? '0' : d10(F, k), b1 = back && back.at === j, lt = r.w > 9 ? ` = ${r.d}` : '';
      S.push({ en: (b1 ? `<b>${r.f} has come back</b>, so the digits <b>${block}</b> repeat for ever. ` : '') + `The whole digit is ${r.w}${lt}: write <b>${r.d}</b>. ` + (nx === '0' ? 'The new fraction is 0: stop.' : `Keep only the fraction, ${nx}.`),
        ar: (b1 ? `الكسر ${N(r.f)} <b>رجع تاني</b>، فالأرقام ${N('<b>' + block + '</b>')} هتتكرر على طول. ` : '') + `الرقم الصحيح ${N(r.w + lt)}، فنكتب <b>${N(r.d)}</b>. ` + (nx === '0' ? 'الكسر الجديد 0، فنقف.' : `ناخد الكسر بس وهو ${N(nx)}.`) }); });
    S.push({ en: `Read the digits <b>from top to bottom</b> and put them after the point: ${out}.${ends ? '' : ' It never ends, so write three dots.'}`, ar: `اقرا الأرقام <b>من فوق لتحت</b> وحطها بعد العلامة:${L(out)}${ends ? '' : 'الكسر مش بيخلص، فنحط تلات نقط.'}` });
    return { kind: 'mul', rows, b, steps: S, back, from: B(join(x), 10), res: B(out, b), val: out };
  }

  /* ── methods 4 and 5: groups of bits. The bits are cut from the point to both sides; a group that is all zeros at the outer end is dropped ── */
  const bitsOf = (s, g) => [...s].map(c => V(c).toString(2).padStart(g, '0')).join('');
  function regroup(w, f, g) { // w, f = strings of bits; gives padded bits with a flag: '' real, 'pad' added zero, 'off' dropped zero
    const wl = w.length % g, fl = f.length % g; let W = [...w].map(c => [c, '']), F = [...f].map(c => [c, '']);
    let cut = 0; const head = wl || g; if (w.length > g && !w.slice(0, head).includes('1')) { cut = head; while (w.length - cut > g && !w.slice(cut, cut + g).includes('1')) cut += g; }
    for (let k = 0; k < cut; k++) W[k][1] = 'off'; if (!cut && wl) W = Array.from({ length: g - wl }, () => ['0', 'pad']).concat(W);
    let cf = 0; if (fl && !f.slice(-fl).includes('1')) cf = fl; while (f.length - cf >= g && !f.slice(f.length - cf - g, f.length - cf).includes('1')) cf += g;
    for (let k = 0; k < cf; k++) F[F.length - 1 - k][1] = 'off'; if (!cf && fl) F = F.concat(Array.from({ length: g - fl }, () => ['0', 'pad']));
    const grp = (A, off) => { const live = A.map((z, k) => [z, k]).filter(([z]) => z[1] !== 'off'), G = []; for (let k = 0; k < live.length; k += g) { const t = live.slice(k, k + g), bits = t.map(([z]) => z[0]).join(''), v = parseInt(bits, 2); G.push({ from: off + t[0][1], to: off + t[g - 1][1], bits, v, d: up(v, 16) }); } return G; };
    const gw = grp(W, 0), gf = grp(F, W.length + 1); return { W, F, gw, gf, i: gw.map(z => z.d).join(''), f: gf.map(z => z.d).join('') };
  }
  const why = G => { const seen = new Set(); return G.filter(z => !seen.has(z.bits) && seen.add(z.bits)).map(z => { const t = [...z.bits].map((c, k) => c === '1' ? 1 << (z.bits.length - 1 - k) : 0).filter(Boolean); return `${z.bits}: ${t.length > 1 ? t.join(' + ') + ' = ' : ''}${z.v}${z.v > 9 ? ' = ' + z.d : ''}`; }); };
  const outer = r => { const p = r.W.concat(r.F); return [p.some(z => z[1] === 'pad'), p.some(z => z[1] === 'off')]; };

  function fromBits(x, b) { // binary to octal or hexadecimal
    const g = BITS[b], r = regroup(x.i, x.f, g), out = r.i + (r.f ? '.' + r.f : ''), [pad, off] = outer(r), all = r.gw.concat(r.gf), pw = r.W.some(z => z[1] === 'pad'), pf = r.F.some(z => z[1] === 'pad'), S = [], sub = x.f ? 'the point' : 'the right end';
    S.push({ show: 0, en: `${b} = 2<sup>${g}</sup>, so one ${nm[b]} digit is exactly <b>${g} bits</b>.`, ar: `كل رقم ${nm[b]} بيساوي <b>${g} bits</b> بالظبط، عشان ${b} هي 2 أس ${g}.` });
    S.push({ show: 1, en: `Start at ${sub} and cut groups of ${g}${x.f ? ': to the left for the whole part, to the right for the fraction' : ', going left'}.`, ar: x.f ? `ابدأ من عند العلامة وقسم كل ${g} خانات: الجزء الصحيح ناحية الشمال، والكسر ناحية اليمين.` : `ابدأ من أقصى اليمين وقسم كل ${g} خانات وإنت ماشي شمال.` });
    S.push({ show: 2, en: pad ? `Fill the short group with <b>zeros</b>: ${[pw && 'on the <b>left</b> of the whole part', pf && 'on the <b>right</b> of the fraction'].filter(Boolean).join(' and ')}.${off ? ' An outer group of only zeros is dropped.' : ''}` : off ? 'The outer zeros change nothing, so they are dropped.' : 'Every group is full, so no zeros are needed.', ar: pad ? `كمّل المجموعة الناقصة <b>بأصفار</b>: ${[pw && 'على <b>شمال</b> الجزء الصحيح', pf && 'على <b>يمين</b> الكسر'].filter(Boolean).join(' و')}.${off ? ' والمجموعة اللي كلها أصفار على الطرف بتتشال.' : ''}` : off ? 'الأصفار اللي على الطرف مش بتفرق، فبنشيلها.' : 'كل المجموعات كاملة، فمش محتاجين أصفار.' });
    S.push({ show: 3, en: `Add the weights ${g === 3 ? '4 2 1' : '8 4 2 1'} in each group. ${why(all).join('; ')}.`, ar: `اجمع القيم ${N(g === 3 ? '4 2 1' : '8 4 2 1')} جوه كل مجموعة:${why(all).map(L).join('')}` });
    const v = toDec(x, 2); S.push({ show: 4, en: `Write the digits side by side: <b>${out}</b>. Check: both are ${v} in decimal.`, ar: `اكتب الأرقام جنب بعض:${L('<b>' + out + '</b>')}للتأكد: الاتنين بالعشري ${N(v)}.` });
    return { kind: 'bits', r, g2: g, steps: S, from: B(join(x), 2), res: B(out, b), val: out };
  }
  function toBits(x, b) { // octal or hexadecimal to binary
    const g = BITS[b], wi = bitsOf(x.i, g), fi = bitsOf(x.f, g), sh = (wi.replace(/^0+(?=.)/, '') + (fi.replace(/0+$/, '') ? '.' + fi.replace(/0+$/, '') : '')), full = wi + (fi ? '.' + fi : ''), S = [], each = [...new Set([...x.i, ...x.f])].map(c => `${c} = ${V(c).toString(2).padStart(g, '0')}`);
    S.push({ show: 0, en: `One ${nm[b]} digit = <b>${g} bits</b> with the weights ${g === 3 ? '4 2 1' : '8 4 2 1'}.`, ar: `كل رقم ${nm[b]} بيتكتب <b>${g} bits</b>، والقيم من الشمال ${N(g === 3 ? '4 2 1' : '8 4 2 1')}.` });
    S.push({ show: 1, en: `Write every digit as ${g} bits, <b>zeros included</b>: ${each.join(', ')}.`, ar: `اكتب كل رقم ${g} bits كاملين <b>بالأصفار</b>:${L(each.join(', '))}` });
    const v = toDec(x, b); S.push({ show: 2, en: (sh === full ? 'Join the bits.' : `Join the bits. Zeros at the outer ends may be dropped: <b>${sh}</b>. Zeros inside stay.`) + ` Check: both are ${v} in decimal.`, ar: (sh === full ? 'الزق الـ bits في بعض.' : `الزق الـ bits في بعض. أصفار الأطراف ممكن تتشال، واللي في النص لأ:${L('<b>' + sh + '</b>')}`) + ` للتأكد: الاتنين بالعشري ${N(v)}.` });
    return { kind: 'bits', r: { W: [...wi].map(c => [c, '']), F: [...fi].map(c => [c, '']), gw: [], gf: [] }, g1: g, top: x, steps: S, from: B(join(x), b), res: B(full, 2), val: full, short: sh };
  }
  function through(x, a, b) { // octal <-> hexadecimal through binary
    const g1 = BITS[a], g2 = BITS[b], r = regroup(bitsOf(x.i, g1), bitsOf(x.f, g1), g2), out = r.i + (r.f ? '.' + r.f : ''), [pad, off] = outer(r), S = [], v = toDec(x, a);
    S.push({ show: 0, en: `From ${nm[a]} to ${nm[b]} there is no direct road. Go through <b>binary</b>.`, ar: `من الـ ${nm[a]} للـ ${nm[b]} مفيش طريق مباشر. بنعدّي على الـ <b>binary</b>.` });
    S.push({ show: 1, en: `<b>Step 1:</b> write every digit as <b>${g1} bits</b>.`, ar: `<b>الخطوة الأولى:</b> كل رقم يتكتب <b>${g1} bits</b>.` });
    S.push({ show: 2, en: `<b>Step 2:</b> forget the old groups. Cut the same bits in groups of <b>${g2}</b>, from ${x.f ? 'the point to both sides' : 'the right'}.`, ar: `<b>الخطوة التانية:</b> انسى التقسيم القديم. قسم نفس الـ bits كل <b>${g2}</b> من ${x.f ? 'عند العلامة للناحيتين' : 'اليمين'}.` });
    S.push({ show: 3, en: [pad && 'Fill the short group at the end with zeros.', off && 'Outer zeros that make no group are dropped.', !pad && !off && 'Every group is full.'].filter(Boolean).join(' '), ar: [pad && 'كمّل المجموعة الناقصة اللي على الطرف بأصفار.', off && 'أصفار الطرف اللي مالهاش لازمة بتتشال.', !pad && !off && 'كل المجموعات كاملة.'].filter(Boolean).join(' ') });
    S.push({ show: 4, en: `Read each group: ${r.gw.concat(r.gf).map(z => z.bits + ' = ' + z.d).join(', ')}.`, ar: `اقرا كل مجموعة:${L(r.gw.concat(r.gf).map(z => z.bits + ' = ' + z.d).join(', '))}` });
    S.push({ show: 5, en: `Check in decimal: ${B(join(x), a)} = ${v} and ${B(out, b)} = ${toDec({ i: r.i, f: r.f }, b)}.`, ar: `نتأكد بالعشري:${L(`${B(join(x), a)} = ${v}`)}${L(`${B(out, b)} = ${toDec({ i: r.i, f: r.f }, b)}`)}` });
    return { kind: 'bits', r, g1, g2, thru: 1, top: x, steps: S, from: B(join(x), a), res: B(out, b), val: out };
  }

  /* ── drawings of the four kinds of working ── */
  const Up = ({ dn }) => html`<svg className="icv3-arr" viewBox="0 0 16 100" preserveAspectRatio="none" aria-hidden="true"><path vectorEffect="non-scaling-stroke" d=${dn ? 'M8 4V94M3 86L8 95L13 86' : 'M8 96V6M3 14L8 5L13 14'} /></svg>`;
  function Places({ sol, i }) {
    const out = []; [['digit', 1], ['place', 1], ['value', 1], ['digit × value', 1]].forEach(([h], c) => out.push(html`<span key=${'h' + c} className="icv3-hd" style=${{ textAlign: c ? 'right' : 'left', visibility: c > i + 1 ? 'hidden' : 'visible' }}>${h}</span>`));
    sol.rows.forEach((r, k) => { if (k === sol.n) out.push(html`<i key="pt" className="icv3-pt"></i>`); const z = r.v ? '' : ' icv3-z', s = { textAlign: 'right' };
      out.push(html`<span key=${'a' + k} className=${z}><b>${r.c}</b>${i >= 2 && r.v > 9 ? '=' + r.v : ''}</span>`, html`<span key=${'b' + k} className=${z} style=${s}>${i >= 1 ? html`${sol.b}<sup style=${{ fontSize: '11.5px', lineHeight: 0 }}>${String(r.p).replace('-', '−')}</sup>` : String(r.p).replace('-', '−')}</span>`,
        html`<span key=${'c' + k + (i >= 1)} className=${z + (i === 1 ? ' icv3-new' : '')} style=${s}>${i >= 1 ? r.w : ''}</span>`, html`<span key=${'d' + k + (i >= 2)} className=${'icv3-r' + z + (i === 2 ? ' icv3-new' : '')} style=${s}>${i >= 2 ? r.pr : ''}</span>`); });
    return html`<div className="icv3-card icv3-plc" style=${{ gridTemplateColumns: 'repeat(4, auto)', columnGap: '8px' }}>${out}</div>`;
  }
  function Lines({ sol, i }) { // division and multiplication: one line per step
    const mul = sol.kind === 'mul', n = sol.rows.length, end = i > n, lt = sol.rows.some(r => (mul ? r.w : r.r) > 9), rep = mul && sol.back, out = [];
    sol.rows.forEach((r, k) => { const on = k < i, now = k === i - 1, c = 'icv3-ln' + (now ? ' icv3-now icv3-new' : ''), st = { visibility: on ? 'visible' : 'hidden', gridRow: k + 1 }, rt = Object.assign({ textAlign: 'right', gridColumn: 1 }, st);
      out.push(html`<span key=${'a' + k + on} className=${c} style=${rt}>${mul ? r.f : r.n}</span>`, html`<span key=${'b' + k + on} className=${c} style=${Object.assign({ gridColumn: 2 }, st)}>${mul ? ` × ${sol.b} = ` : ` ÷ ${sol.b} = `}</span>`, html`<span key=${'c' + k + on} className=${c} style=${Object.assign({ gridColumn: 3, textAlign: mul ? 'left' : 'right' }, st)}>${mul ? r.p : r.q}</span>`,
        html`<span key=${'d' + k + on} className=${c} style=${Object.assign({ gridColumn: 4, paddingLeft: '10px' }, st)}><span style=${{ color: 'var(--graphite)', fontWeight: 500 }}>${mul ? '→ ' : 'r '}</span><span className="icv3-r">${lt && (mul ? r.w : r.r) > 9 ? (mul ? r.w : r.r) + ' = ' + r.d : r.d}</span></span>`); });
    out.push(html`<div key="arr" className="icv3-arrw" style=${{ gridColumn: 5, gridRow: `1 / span ${n}`, visibility: end ? 'visible' : 'hidden' }}><${Up} dn=${mul} /></div>`);
    return html`<div className="icv3-card" style=${{ gridTemplateColumns: 'repeat(5, auto)', whiteSpace: 'pre' }}>${out}</div>`;
  }
  function Bits({ sol, i }) {
    const s = sol.steps[i].show, { W, F, gw, gf } = sol.r, w = W.length, f = F.length, cols = w + (f ? 1 + f : 0), out = [], t = sol.top, thru = sol.thru, padAt = thru ? 3 : 2, cutAt = thru ? 2 : 1, numAt = thru ? 4 : 3;
    const dig = (key, row, a, b, txt, c) => out.push(html`<span key=${key} className=${'icv3-dg ' + (c || '')} style=${{ gridRow: row, gridColumn: `${a + 1} / ${b + 2}` }}>${txt}</span>`), br = (key, row, a, b, c) => out.push(html`<span key=${key} className=${'icv3-br ' + c} style=${{ gridRow: row, gridColumn: `${a + 1} / ${b + 2}` }}></span>`);
    const bitsOn = t ? s >= 1 : true, pw = W.filter(z => z[1] === 'pad').length; let r = 1;
    if (t) { const g = sol.g1; [...t.i].forEach((c, k) => { dig('t' + k, 1, pw + k * g, pw + k * g + g - 1, c); br('tb' + k, 2, pw + k * g, pw + k * g + g - 1, 'icv3-up'); }); [...t.f].forEach((c, k) => { dig('u' + k, 1, w + 1 + k * g, w + k * g + g, c); br('ub' + k, 2, w + 1 + k * g, w + k * g + g, 'icv3-up'); }); if (f) out.push(html`<span key="p1" style=${{ gridRow: 1, gridColumn: w + 1 }}>.</span>`); r = 3; }
    W.concat(f ? [['.', 'pt']] : [], F).forEach(([c, k], j) => { const vis = bitsOn && (k !== 'pad' || s >= padAt); out.push(html`<span key=${'x' + j + vis} className=${(k === 'pad' ? 'icv3-pad' : k === 'off' && s >= padAt ? 'icv3-off' : '') + (vis && !calm() && (k === 'pad' || (t && s === 1)) ? ' icv3-new' : '')} style=${{ gridRow: r, gridColumn: j + 1, visibility: vis ? 'visible' : 'hidden' }}>${c}</span>`); });
    if (sol.g2) { const G = gw.concat(gf), g = sol.g2; G.forEach((z, k) => { const live = s >= cutAt; if (!live) return; let a = z.from, b = z.to; if (s < padAt) { const all = W.concat([['.', 'pt']], F); while (all[a][1] === 'pad') a++; while (all[b][1] === 'pad') b--; } br('g' + k, r + 1, a, b, 'icv3-k'); });
      if (s >= numAt) G.forEach((z, k) => { for (let q = 0; q < g; q++) out.push(html`<span key=${'w' + k + '-' + q} className="icv3-wt" style=${{ gridRow: r + 2, gridColumn: z.from + q + 1, opacity: z.bits[q] === '1' ? 1 : .45 }}>${1 << (g - 1 - q)}</span>`); dig('o' + k, r + 3, z.from, z.to, z.d, 'icv3-to' + (calm() ? '' : ' icv3-new')); });
      out.push(html`<span key="sp1" className="icv3-br" style=${{ gridRow: r + 1, gridColumn: 1, visibility: 'hidden' }}></span>`, html`<span key="sp2" className="icv3-wt" style=${{ gridRow: r + 2, gridColumn: 1, visibility: 'hidden' }}>8</span>`, html`<span key="sp3" className="icv3-dg" style=${{ gridRow: r + 3, gridColumn: 1, visibility: 'hidden' }}>8</span>`); if (gf.length && s >= numAt) out.push(html`<span key="p2" style=${{ gridRow: r + 3, gridColumn: w + 1 }}>.</span>`); }
    return html`<div className="icv3-g" style=${{ gridTemplateColumns: `repeat(${cols}, minmax(0, 21px))` }}>${out}</div>`;
  }
  const VIEW = { places: Places, div: Lines, mul: Lines, bits: Bits };

  /* ── one form for all the calculators: m = [{ n: button, base, mi, mf, solve }], ex = [[typed number, mode], ...] ── */
  function Work({ sol, ar }) {
    const st = sol.steps, [i0, ctl] = useSteps(st.length, 3200), i = Math.min(i0, st.length - 1), last = i === st.length - 1, D = VIEW[sol.kind], H = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;
    return html`<div><div className="fig-stage icv3-tight"><div className="icv3-w" dir="ltr"><${D} sol=${sol} i=${i} /><p className="icv3-res">${H(sol.from + ' = ')}${last ? html`<b>${H(sol.res)}</b>` : '?'}</p></div></div>
      <${Cap} en=${st[i].en} ar=${st[i].ar} showAr=${ar} />
      <div className="fig-bar"><button className="fig-btn" onClick=${() => ctl.go(Math.max(0, i - 1))} disabled=${i === 0} aria-label="Previous step">‹ Back</button><button className="fig-btn solid" onClick=${() => ctl.go(Math.min(st.length - 1, i + 1))} disabled=${last} aria-label="Next step">Next ›</button><span className="grow"></span><button className="fig-btn" onClick=${() => ctl.go(st.length - 1)} disabled=${last}>All</button><button className="fig-btn" onClick=${ctl.replay} aria-label="Replay">↻</button></div></div>`;
  }
  const RANGE = { 2: ['0 and 1', '0 و 1 بس'], 8: ['0 to 7', 'من 0 لـ 7 بس'], 10: ['0 to 9', 'من 0 لـ 9 بس'], 16: ['0 to 9 and A to F', 'من 0 لـ 9 ومن A لـ F'] };
  function make(modes, ex) {
    const run = (s, k) => { const m = modes[k], x = parse(s, m.base, m.mi, m.mf || 0); return x && !(m.max && Number(x.i) > m.max) ? m.solve(x) : null; };
    function Fig({ ar }) {
      const [d, setD] = useState(ex[0][0]), [p, setP] = useState(ex[0]), m = modes[p[1]], sol = run(p[0], p[1]), same = d.trim() === p[0], R = RANGE[m.base];
      const go = e => { if (e) e.preventDefault(); setP([d.trim(), p[1]]); }, pick = x => { setD(x[0]); setP(x); };
      const lim = m.max ? [`up to ${m.max}`, `لحد ${m.max}`] : [`at most ${m.mi} digits`, `بالكتير ${m.mi} خانات`], fr = m.mf ? [`, then a point and at most ${m.mf} digits${m.frac ? ' (the fraction cannot be 0)' : ''}`, `، وبعدها علامة وبالكتير ${m.mf} خانات${m.frac ? ' (والكسر مينفعش يبقى 0)' : ''}`] : [', without a point', '، من غير علامة'];
      return html`<figure className="fig"><div className="fig-stage icv3-top"><div className="icv3-w" dir="ltr"><form className="icv3-in" onSubmit=${go}><input value=${d} onInput=${e => setD(e.target.value)} onChange=${() => {}} inputMode=${m.base === 16 ? 'text' : 'decimal'} maxLength="14" autoComplete="off" autoCapitalize="characters" spellCheck="false" aria-label=${'The ' + nm[m.base] + ' number'} /><button type="submit" disabled=${same} style=${same ? { opacity: .55 } : null}>Convert</button></form>
        <div className="icv3-ex">${modes.length > 1 && modes.map((q, k) => html`<button key=${'m' + k} className="icv3-md" aria-pressed=${String(p[1] === k)} onClick=${() => pick(ex.find(x => x[1] === k))}>${q.n}</button>`)}${ex.filter(x => x[1] === p[1]).map((x, k) => html`<button key=${x[0]} aria-pressed=${String(p[0] === x[0])} onClick=${() => pick(x)}>${x[0]}</button>`)}</div></div></div>
        ${sol ? html`<${Work} key=${p.join()} sol=${sol} ar=${ar} />` : html`<${Cap} en=${`Type a ${nm[m.base]} number: only the digits ${R[0]}, ${lim[0]}${fr[0]}.`} ar=${`اكتب رقم ${nm[m.base]}: الأرقام ${R[1]}، ${lim[1]}${fr[1]}.`} showAr=${ar} />`}</figure>`;
    }
    Fig.run = run; return Fig;
  }
  const F = {
    'ic-bin-dec': make([{ n: '2 → 10', base: 2, mi: 8, mf: 4, solve: x => places(x, 2) }], [['1010111', 0], ['1011100', 0], ['10100.101', 0]]),
    'ic-base-dec': make([{ n: '8 → 10', base: 8, mi: 5, mf: 2, solve: x => places(x, 8) }, { n: '16 → 10', base: 16, mi: 4, mf: 2, solve: x => places(x, 16) }], [['723', 0], ['24.5', 0], ['4056', 0], ['3A', 1], ['1BD', 1], ['D5.21', 1]]),
    'ic-dec-bin': make([{ n: '10 → 2', base: 10, mi: 4, max: 2047, solve: x => divide(x, 2) }], [['87', 0], ['20', 0], ['156', 0], ['179', 0]]),
    'ic-frac-bin': make([{ n: '10 → 2', base: 10, mi: 4, mf: 4, frac: 1, solve: x => multiply(x, 2, 10) }], [['20.625', 0], ['133.25', 0], ['42.55', 0], ['67.24', 0]]),
    'ic-dec-base': make([{ n: '10 → 8', base: 10, mi: 5, max: 99999, solve: x => divide(x, 8) }, { n: '10 → 16', base: 10, mi: 5, max: 99999, solve: x => divide(x, 16) }], [['156', 0], ['95', 0], ['159', 0], ['1000', 1], ['1516', 1], ['43', 1]]),
    'ic-frac-base': make([{ n: '10 → 8', base: 10, mi: 4, mf: 3, frac: 1, solve: x => multiply(x, 8, 7) }, { n: '10 → 16', base: 10, mi: 4, mf: 3, frac: 1, solve: x => multiply(x, 16, 7) }], [['39.125', 0], ['35.45', 0], ['42.55', 0], ['43.125', 1], ['188.342', 1]]),
    'ic-oct-groups': make([{ n: '2 → 8', base: 2, mi: 12, mf: 6, solve: x => fromBits(x, 8) }, { n: '8 → 2', base: 8, mi: 4, mf: 3, solve: x => toBits(x, 8) }], [['010110110', 0], ['10100', 0], ['10111.1011', 0], ['375', 1], ['732.41', 1], ['703', 1]]),
    'ic-hex-groups': make([{ n: '2 → 16', base: 2, mi: 12, mf: 8, solve: x => fromBits(x, 16) }, { n: '16 → 2', base: 16, mi: 3, mf: 2, solve: x => toBits(x, 16) }], [['1010110110', 0], ['1101010', 0], ['110101.101', 0], ['5B', 1], ['4A7.8D', 1]]),
    'ic-regroup': make([{ n: '8 → 16', base: 8, mi: 4, mf: 2, solve: x => through(x, 8, 16) }, { n: '16 → 8', base: 16, mi: 3, mf: 2, solve: x => through(x, 16, 8) }], [['753', 0], ['354', 0], ['57', 0], ['56A', 1], ['45', 1], ['3C.A', 1]])
  };

  /* ── section 1: one counter, four systems ── */
  function Count({ ar }) {
    const [[n, was], setN] = useState([8, 7]), go = v => setN([Math.max(0, Math.min(63, v)), n]), roll = n === was + 1 ? [2, 8, 10, 16].filter(b => n % b === 0) : [], is = [2, 8, 10, 16].filter(b => n === b);
    const row = b => { const s = up(n, b), o = up(was, b).padStart(s.length, ' '); return html`<b key=${'l' + b}>${nm[b][0].toUpperCase() + nm[b].slice(1)}</b><div key=${'d' + b}>${[...s].map((c, k) => html`<i key=${k + c + n} className=${o.slice(-s.length)[k] !== c ? 'icv3-ch' : ''}>${c}</i>`)}</div>`; };
    const names = roll.map(b => nm[b]), en = is.length ? `"10" in ${nm[n]} is ${n}: <b>10 always means the base itself</b>.` : '', a = is.length ? `الرقم 10 في الـ ${nm[n]} قيمته ${n}: <b>الـ 10 معناها الـ base نفسه</b>.` : '';
    return html`<figure className="fig"><div className="fig-stage"><div className="icv3-w icv3-odo" dir="ltr">${[10, 2, 8, 16].map(row)}</div></div>
      <${Cap} en=${(names.length ? `The last digit was the biggest one in <b>${names.join(', ')}</b>, so it went back to 0 and the next place on the left grew by 1. ` : n === was + 1 ? 'Only the last digit grew by 1. ' : '') + (en || (names.length ? '' : 'Tap +1 and watch 7, 9 and 15.'))} ar=${(names.length ? `آخر خانة كانت أكبر رقم في الـ <b>${names.join('</b> والـ <b>')}</b>، فرجعت 0 واللي على شمالها زادت 1. ` : n === was + 1 ? 'آخر خانة بس زادت 1. ' : '') + (a || (names.length ? '' : `اضغط ${N('+1')} وتابع عند 7 و 9 و 15.`))} showAr=${ar} />
      <div className="fig-bar"><button className="fig-btn" onClick=${() => go(n - 1)} disabled=${n === 0}>−1</button><button className="fig-btn solid" onClick=${() => go(n + 1)} disabled=${n === 63}>+1</button><span className="grow"></span>${[7, 15, 23].map(v => html`<button key=${v} className="fig-btn" onClick=${() => go(v)}>go to ${v}</button>`)}</div></figure>`;
  }

  /* ── section 2: bits are switches with a place value ── */
  function Weights({ ar }) {
    const [b, setB] = useState([0, 0, 0, 1, 0, 1, 0, 0, 1, 0, 1, 0]), W = [128, 64, 32, 16, 8, 4, 2, 1, .5, .25, .125, .0625], on = W.filter((_, k) => b[k]), v = on.reduce((x, y) => x + y, 0), w = b.slice(0, 8).join('').replace(/^0+(?=.)/, ''), f = b.slice(8).join('').replace(/0+$/, '');
    const sw = (k, h) => html`<button key=${k} aria-pressed=${String(!!b[k])} aria-label=${`bit worth ${W[k]}: ${b[k]}`} onClick=${() => setB(b.map((x, j) => j === k ? 1 - x : x))}><b>${b[k]}</b>${h}</button>`;
    return html`<figure className="fig"><div className="fig-stage"><div className="icv3-w" dir="ltr"><p className="icv3-lab"><span>MSB (leftmost)</span><span>LSB (rightmost)</span></p><div className="icv3-sw" style=${{ gridTemplateColumns: 'repeat(8, minmax(0,1fr))' }}>${W.slice(0, 8).map((x, k) => sw(k, x))}</div>
      <p className="icv3-lab"><span>After the point</span></p><div className="icv3-sw" style=${{ gridTemplateColumns: 'repeat(4, minmax(0,1fr))' }}>${W.slice(8).map((x, k) => sw(k + 8, x))}</div>
      <p className="icv3-res" dangerouslySetInnerHTML=${{ __html: `${B(w + (f ? '.' + f : ''), 2)} = <b>${v}</b>` }}></p></div></div>
      <${Cap} en=${(on.length ? `Add the places that hold a 1: ${on.join(' + ')}${on.length > 1 ? ' = ' + v : ''}. ` : 'All the bits are 0, so the value is 0. ') + (f ? 'Tap a bit to switch it.' : `The LSB is ${b[7]}, so the number is <b>${b[7] ? 'odd' : 'even'}</b>.`)} ar=${(on.length ? `اجمع الأماكن اللي فيها 1:${L(on.join(' + ') + (on.length > 1 ? ' = ' + v : ''))}` : 'كل الـ bits بصفر، فالقيمة 0. ') + (f ? 'اضغط على أي bit عشان تغيّرها.' : `الـ LSB بـ ${b[7]}، يعني الرقم <b>${b[7] ? 'فردي' : 'زوجي'}</b>.`)} showAr=${ar} />
      <div className="fig-bar"><button className="fig-btn" onClick=${() => setB(b.map(() => 0))}>All 0</button><button className="fig-btn" onClick=${() => setB(b.map((_, k) => k < 8 ? 1 : 0))}>One byte of 1s</button><span className="grow"></span><button className="fig-btn" onClick=${() => setB([0, 0, 0, 1, 0, 1, 0, 0, 1, 0, 1, 0])}>↻ Reset</button></div></figure>`;
  }

  /* ── section 3: pick a road, get the method (the examples are the lecture's) ── */
  const P2 = { 8: 3, 16: 4 }, EX = { '2-10': ['1010111', '87'], '8-10': ['723', '467'], '16-10': ['3A', '58'], '10-2': ['87', '1010111'], '10-8': ['156', '234'], '10-16': ['1000', '3E8'], '2-8': ['10100', '24'], '2-16': ['1010110110', '2B6'], '8-2': ['375', '011111101'], '16-2': ['5B', '01011011'], '8-16': ['753', '1EB'], '16-8': ['56A', '2552'] };
  function road(a, b) {
    if (b === 10) return ['Method 1', `<b>Multiply</b> each digit by the powers of <b>${a}</b> (the base you come from) and add.`, `<b>اضرب</b> كل رقم في قوى الـ <b>${a}</b> (الأساس اللي جاي منه) واجمع.`];
    if (a === 10) return ['Method 2', `<b>Divide</b> the whole part by <b>${b}</b>, read the remainders bottom to top. <b>Multiply</b> a fraction by ${b}, read top to bottom.`, `<b>اقسم</b> الجزء الصحيح على <b>${b}</b> واقرا البواقي من تحت لفوق. والكسر <b>اضربه</b> في ${b} واقرا من فوق لتحت.`];
    if (a === 2) return ['Method 3', `Cut <b>groups of ${P2[b]} bits</b> from the point. Each group becomes one digit.`, `قسم <b>كل ${P2[b]} bits</b> من عند العلامة. كل مجموعة بتبقى رقم واحد.`];
    if (b === 2) return ['Method 3', `Write each digit as <b>${P2[a]} bits</b>, zeros included.`, `اكتب كل رقم <b>${P2[a]} bits</b> كاملين بالأصفار.`];
    return ['Method 4', `Go <b>through binary</b>: each digit becomes ${P2[a]} bits, then cut groups of ${P2[b]}.`, `عدّي على الـ <b>binary</b>: كل رقم يبقى ${P2[a]} bits، وبعدها قسم كل ${P2[b]}.`];
  }
  function Map4({ ar }) {
    const [[a, b], set] = useState([8, 16]), pos = { 10: [160, 28], 2: [160, 112], 8: [56, 176], 16: [264, 176] }, path = (a === 8 && b === 16) || (a === 16 && b === 8) ? [a, 2, b] : [a, b], m = road(a, b), e = EX[a + '-' + b];
    const on = (x, y) => path.some((p, k) => k && ((path[k - 1] === x && p === y) || (path[k - 1] === y && p === x)));
    const line = ([x, y]) => { const p = pos[x], q = pos[y]; return html`<path key=${x + '-' + y} d=${`M${p[0]} ${p[1]}L${q[0]} ${q[1]}`} stroke=${on(x, y) ? 'var(--fig-k)' : 'var(--graphite)'} strokeWidth=${on(x, y) ? 5 : 1.4} opacity=${on(x, y) ? 1 : .55} />`; };
    const head = path.slice(1).map((y, k) => { const p = pos[path[k]], q = pos[y], mx = p[0] + (q[0] - p[0]) * .5, my = p[1] + (q[1] - p[1]) * .5, an = Math.atan2(q[1] - p[1], q[0] - p[0]) * 180 / Math.PI; return html`<path key=${'h' + k} d="M-9 -9L9 0L-9 9Z" fill="var(--fig-k)" stroke="var(--paper-2)" strokeWidth="1.5" transform=${`translate(${mx} ${my}) rotate(${an})`} />`; });
    const node = v => { const [x, y] = pos[v], k = v === a ? 1 : v === b ? 2 : path.includes(v) ? 3 : 0; return html`<g key=${v}><rect x=${x - (v === 2 ? 40 : 52)} y=${y - 20} width=${v === 2 ? 80 : 104} height="40" rx="9" fill="var(--paper)" stroke=${k ? 'var(--fig-k)' : 'var(--graphite)'} strokeWidth=${k ? 3 : 1.4} /><text x=${x} y=${y - 2} textAnchor="middle" fontSize="15" fontWeight="700">${v === 16 ? 'Hexadecimal' : nm[v][0].toUpperCase() + nm[v].slice(1)}</text><text x=${x} y=${y + 14} textAnchor="middle" fontSize="15">base ${v}</text></g>`; };
    const pick = (lab, cur, other, f) => html`<div className="icv3-pick"><span style=${{ minWidth: '38px' }}>${lab}</span>${[2, 8, 10, 16].map(v => html`<button key=${v} aria-pressed=${String(cur === v)} aria-label=${lab + ' ' + nm[v]} disabled=${other === v && lab === 'To'} onClick=${() => f(v)}>${v}</button>`)}</div>`;
    return html`<figure className="fig"><div className="fig-stage"><div className="icv3-w" dir="ltr">${pick('From', a, b, v => set(v === b ? [v, a] : [v, b]))}${pick('To', b, a, v => set([a, v]))}
      <svg viewBox="0 0 320 200" style=${{ maxWidth: '420px' }} role="img" aria-label=${`The road from base ${path.join(' to base ')}`}>${[[10, 2], [10, 8], [10, 16], [2, 8], [2, 16]].map(line)}${head}${[10, 2, 8, 16].map(node)}</svg>
      <p className="icv3-res" dangerouslySetInnerHTML=${{ __html: `${B(e[0], a)} = <b>${B(e[1], b)}</b>` }}></p></div></div>
      <${Cap} en=${`<b>${m[0]}.</b> ${m[1]}`} ar=${`<b>الطريقة رقم ${m[0].slice(-1)}.</b> ${m[2]}`} showAr=${ar} /></figure>`;
  }

  /* ── section 13: how many values n bits can hold ── */
  function NBits({ ar }) {
    const [n, setN] = useState(6), c = 2 ** n;
    return html`<figure className="fig"><div className="fig-stage"><div className="icv3-w" dir="ltr"><div className="icv3-dots">${Array.from({ length: n }, (_, k) => html`<i key=${k}>1</i>`)}</div>
      <div className="icv3-two"><div>different values<b>${c}</b>2<sup>${n}</sup></div><div>largest number<b>${c - 1}</b>2<sup>${n}</sup> − 1</div></div></div></div>
      <${Cap} en=${`${n} ${n > 1 ? 'bits hold' : 'bit holds'} <b>${c}</b> values, from 0 to <b>${c - 1}</b>. ` + (n === 6 ? 'This is the Sheet 2 question: 64 numbers, but the largest is 63, because counting starts at 0.' : n === 8 ? 'Eight bits are one byte.' : 'One more bit doubles the number of values.')} ar=${`عدد الـ bits هنا ${n}، يعني <b>${c}</b> قيمة، من 0 لحد <b>${c - 1}</b>. ` + (n === 6 ? 'ده سؤال Sheet 2: عندنا 64 رقم، بس أكبرهم 63 عشان بنبدأ من 0.' : n === 8 ? 'والـ 8 bits دول byte.' : 'كل bit زيادة بتضاعف عدد القيم.')} showAr=${ar} />
      <div className="fig-bar"><button className="fig-btn" onClick=${() => setN(n - 1)} disabled=${n === 1}>− 1 bit</button><button className="fig-btn solid" onClick=${() => setN(n + 1)} disabled=${n === 10}>+ 1 bit</button><span className="grow"></span><button className="fig-btn" onClick=${() => setN(8)}>1 byte</button></div></figure>`;
  }
  window.FIGS = Object.assign(window.FIGS || {}, F, { 'ic-count': Count, 'ic-weights': Weights, 'ic-map': Map4, 'ic-nbits': NBits });
})();

/* ── part L4 ── */
/* ── part L4 ── */
// Introduction to Computer Science visuals, Lecture 4 (binary arithmetic): one worked calculator per operation. Each one writes the solution the way the exam paper wants it
// (carry row, borrow row, complement rows, shifted rows, long division), one column per step, then checks it in decimal. The first examples are the lecture's and Sheet 2's.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar, calm } = window.FIGKIT;
  const CSS = `
.icv4-w{ max-width:440px; margin:0 auto; color:var(--ink); }
.icv4-in{ display:grid; grid-template-columns:minmax(0,1fr) 14px minmax(0,1fr) auto; gap:5px; align-items:center; margin:0; }
.icv4-in.icv4-one{ grid-template-columns:minmax(0,1fr) auto; }
.icv4-in input{ font:600 16px/1.2 var(--mono); width:100%; min-width:0; box-sizing:border-box; padding:7px 4px; border:1.5px solid var(--line); border-radius:8px; background:var(--paper); color:var(--ink); text-align:right; }
.icv4-in input:focus{ outline:2px solid var(--fig-k); outline-offset:0; }
.icv4-in b{ text-align:center; font:700 17px/1 var(--mono); }
.icv4-in button{ font:800 18px/1 var(--mono); min-height:36px; min-width:40px; padding:0 8px; border-radius:8px; border:0; background:var(--fig-s); color:#fff; cursor:pointer; }
.icv4-ex{ display:flex; flex-wrap:wrap; gap:5px; margin:7px 0 0; }
.icv4-ex button{ font:600 12px/1 var(--mono); min-height:30px; padding:0 7px; border-radius:99px; border:1px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.icv4-ex button[aria-pressed="true"]{ border-color:var(--fig-k); box-shadow:0 0 0 1px var(--fig-k); }
.icv4-g{ display:grid; justify-content:center; margin:5px auto 0; padding:5px 4px 6px; background:var(--paper); border:1px solid var(--line); border-radius:10px; }
.icv4-g > span{ font:600 15px/20px var(--mono); height:20px; text-align:center; min-width:0; white-space:nowrap; }
.icv4-g > span.icv4-l{ font:600 12px/20px var(--body); color:var(--graphite); text-align:right; padding-right:5px; }
.icv4-g > span.icv4-o{ font:700 15px/20px var(--mono); color:var(--ink); text-align:right; padding-right:5px; }
.icv4-g > i{ grid-column:1 / -1; height:0; border-top:1.8px solid var(--ink); margin:3px 0 3px; }
.icv4-g > i.icv4-half{ grid-column:2 / -1; border-top-width:1.4px; }
.icv4-g > span.icv4-c{ color:var(--pen); font-size:13px; }
.icv4-g > span.icv4-r{ color:var(--fig-k); font-weight:800; }
.icv4-g > span.icv4-m{ color:var(--graphite); }
.icv4-g > span.icv4-x{ text-decoration:line-through; text-decoration-color:var(--pen); text-decoration-thickness:1.5px; }
.icv4-g > span.icv4-h{ background:color-mix(in srgb, var(--fig-k) 20%, transparent); }
.icv4-g > span.icv4-new{ animation:icv4-in .45s ease-out both; }
@keyframes icv4-in{ from{ opacity:0; transform:translateY(-7px); } }
.icv4-g > span.icv4-p{ position:relative; } .icv4-g > span.icv4-p::after{ content:"."; position:absolute; right:-.3em; top:0; font-weight:800; color:var(--ink); }
.icv4-top{ padding-top:9px !important; padding-bottom:0 !important; } .icv4-tight ~ .fig-cap{ padding:6px 14px 8px; } .icv4-tight{ padding-top:0 !important; padding-bottom:4px !important; }
.icv4-res{ margin:4px 0 0; text-align:center; font:700 15px/1.35 var(--mono); min-height:1.35em; }
.icv4-coin{ display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-top:8px; }
.icv4-coin > div{ border:1.5px solid var(--line); border-radius:10px; background:var(--paper); padding:6px; text-align:center; font-size:.84rem; line-height:1.3; }
.icv4-coin > div > b{ display:block; }
.icv4-coins{ display:flex; justify-content:center; align-items:center; gap:5px; min-height:44px; }
.icv4-coins u{ text-decoration:none; width:34px; height:34px; border-radius:50%; font:800 15px/31px var(--mono); border:2px solid var(--fig-k); background:color-mix(in srgb, var(--fig-k) 18%, var(--paper)); color:var(--ink); animation:icv4-in .4s ease-out both; }
.icv4-coins u.icv4-two{ width:40px; height:40px; line-height:36px; border-color:var(--pen); background:color-mix(in srgb, var(--pen) 14%, var(--paper)); }
.icv4-sw{ display:grid; grid-template-columns:repeat(4, minmax(0,1fr)); gap:6px; }
.icv4-sw button{ border:1.5px solid var(--line); border-radius:9px; background:var(--paper); color:var(--ink); cursor:pointer; padding:5px 2px; min-height:52px; font:600 12px/1.2 var(--body); }
.icv4-sw button b{ display:block; font:800 19px/1.2 var(--mono); }
.icv4-sw button[aria-pressed="true"]{ border-color:var(--fig-k); box-shadow:0 0 0 1px var(--fig-k); }
@media (prefers-reduced-motion: reduce){ .icv4-g > span.icv4-new, .icv4-coins u{ animation:none; } }
`;
  if (!document.getElementById('icv4-css')) { const s = document.createElement('style'); s.id = 'icv4-css'; s.textContent = CSS; document.head.appendChild(s); }

  /* ── numbers: digits are characters, never eval, never a float until the decimal check ── */
  const V = ch => parseInt(ch, 36), D = (v, b) => v.toString(b).toUpperCase(), L = s => `<span class="ltr">${s}</span>`, N = s => `<bdi dir="ltr">${s}</bdi>`;
  const fill = (n, x) => Array(n).fill(x);
  // '1010.11' -> { i:['1','0','1','0'], f:['1','1'] }, or null when a character is not a digit of this base
  function parse(s, base, max, frac) {
    s = String(s).toUpperCase().replace(/\s+/g, ''); const p = s.split('.'); if (p.length > 2 || (p.length === 2 && !frac)) return null;
    const i = p[0] || '0', f = p[1] || ''; if (!(p[0] + f) || i.length + f.length > max) return null;
    for (const c of i + f) { const v = /[0-9A-Z]/.test(c) ? V(c) : 99; if (v >= base) return null; } return { i: [...i], f: [...f] };
  }
  const align = (x, y) => { const il = Math.max(x.i.length, y.i.length), fl = Math.max(x.f.length, y.f.length), z = n => [...fill(il - n.i.length, '0'), ...n.i, ...n.f, ...fill(fl - n.f.length, '0')]; return { A: z(x), B: z(y), il, fl }; };
  const val = (d, fl, b) => d.reduce((t, c) => t * b + V(c), 0) / Math.pow(b, fl);
  const show = (d, fl) => { const s = d.join(''); return fl ? s.slice(0, s.length - fl) + '.' + s.slice(s.length - fl) : s; };
  const trim = (d, fl) => { const s = show(d, fl).replace(/^0+(?=\d|[A-F])/, ''); return s; };
  const num = v => (v < 0 ? '−' : '') + String(Math.abs(v));
  // add columns from the right: car[j] is the carry that ARRIVES in column j (0 = rightmost), w[j] the digit written, out the last carry
  function addCols(rows, base) { const n = rows[0].length, car = [0], w = [], sum = []; for (let j = 0; j < n; j++) { const s = rows.reduce((t, r) => t + (r[n - 1 - j] ? V(r[n - 1 - j]) : 0), 0) + car[j]; sum[j] = s; w[j] = D(s % base, base); car[j + 1] = Math.floor(s / base); } return { car, w, sum, out: car[n] }; }
  const inv = d => d.map(c => c === '0' ? '1' : '0');

  /* ── one row of the written working: cells run left to right, x = extra classes, op = an operator, not a label ── */
  const row = (lab, cells, o) => Object.assign({ lab, cells }, o || {});
  const LINE = { line: 1 }, HALF = { line: 2 };
  const ok = (cells, from) => cells.map((c, i) => i >= from ? c : '');           // show only the columns already done
  const W2 = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven'];

  /* ── addition in any base ── */
  function solveAdd(x, y, base) {
    const { A, B, il, fl } = align(x, y), n = A.length, r = addCols([A, B], base), e = r.out ? 1 : 0, S = [], pre = a => e ? [''].concat(a) : a;
    const car = j => j > 0 && r.car[j] ? D(r.car[j], base) : '';
    const rowsAt = k => { // k columns done
      const c = fill(n + e, ''), w = fill(n + e, ''); for (let j = 0; j <= k && j < n + e; j++) c[n + e - 1 - j] = car(j); for (let j = 0; j < Math.min(k, n); j++) w[n + e - 1 - j] = r.w[j]; if (e && k > n) w[0] = '1';
      return [row('carry', c, { cls: 'c' }), row('', pre(A), { pt: 1 }), row('+', pre(B), { pt: 1, op: 1 }), LINE, row('', w, { cls: 'r', pt: k > fl || !fl })]; };
    const digs = c => /[A-F]/.test(c) ? c + ' = ' + V(c) : null;
    S.push({ en: 'Line the numbers up from the right' + (fl ? ', <b>the point under the point</b>,' : '') + ' and fill empty places with zeros. Start from the rightmost column.', ar: 'رص الرقمين من اليمين' + (fl ? ' و<b>العلامة تحت العلامة</b>' : '') + '، واملا الأماكن الفاضية أصفار. ابدأ من أول عمود على اليمين.', col: null, rows: rowsAt(0) });
    for (let j = 0; j < n; j++) {
      const a = A[n - 1 - j], b = B[n - 1 - j], c = r.car[j], s = r.sum[j], o = r.car[j + 1], w = r.w[j], lets = [a, b].map(digs).filter(Boolean);
      const left = [a, b].concat(c ? ['1'] : []).join(' + '), eq = base === 2 ? D(s, 2) : s + (s >= base ? `, ${s} − ${base} = ${s - base}` : ''), letter = s < base && s > 9 ? ` = ${w}` : '';
      S.push({ col: j, rows: rowsAt(j + 1),
        en: `Column ${j + 1}: ${left} = ${eq}${letter}${base === 2 && s > 1 ? ` (${W2[s]})` : ''}. Write <b>${w}</b>${o ? ', carry <b>1</b>' : ''}.${c ? ' The last 1 is the carry.' : ''}${lets.length ? ` Here ${[...new Set(lets)].join(', ')}.` : ''}`,
        ar: `العمود رقم ${j + 1} من اليمين:${L(`${left} = ${eq}${letter}`)}نكتب <b>${w}</b>${o ? ' ونشيل <b>1</b>' : ' ومفيش carry'}.${lets.length ? ` الحروف هنا:${L([...new Set(lets)].join(', '))}` : ''}` });
    }
    const res = (e ? ['1'] : []).concat([...r.w].reverse()), va = val(A, fl, base), vb = val(B, fl, base), vr = val(res, fl, base);
    S.push({ col: null, rows: rowsAt(n + 1), en: (e ? 'The last carry is <b>written</b> as a new digit on the left. ' : '') + `Check in decimal: ${num(va)} + ${num(vb)} = <b>${num(vr)}</b>.`, ar: (e ? 'آخر carry <b>بنكتبه</b> خانة جديدة على الشمال. ' : '') + `نتأكد بالعشري:${L(`${num(va)} + ${num(vb)} = <b>${num(vr)}</b>`)}` });
    return { n: n + e, pt: fl ? il + e : 0, steps: S, res: show(res, fl), va, vb, vr };
  }

  /* ── subtraction by borrowing in any base: the borrow row holds the NEW value of every digit that changed (in decimal) ── */
  function solveSub(x, y, base) {
    let { A, B, il, fl } = align(x, y); const n = A.length, neg = val(A, fl, base) < val(B, fl, base), a0 = val(A, fl, base), b0 = val(B, fl, base); if (neg) [A, B] = [B, A];
    const t = A.map(V), ch = fill(n, false), w = fill(n, ''), S = [], at = i => n - i;
    const rows = (k, sign) => [row('borrow', ch.map((c, i) => c ? String(t[i]) : ''), { cls: 'c' }), row('', A, { pt: 1, x: ch.slice() }), row('−', B, { pt: 1, op: 1 }), LINE, row(sign || '', w.slice(), { cls: 'r', op: 1, pt: k > fl || !fl })];
    S.push(neg ? { col: null, rows: rows(0), en: `The first number is <b>smaller</b>, so there is nothing to borrow from. Subtract the other way round: ${show(A, fl)} − ${show(B, fl)}, and put a <b>minus</b> at the end.`, ar: `الرقم الأول <b>أصغر</b>، فمفيش حاجة نستلف منها. اطرح بالعكس، وحط <b>سالب</b> في الآخر:${L(`${show(A, fl)} − ${show(B, fl)}`)}` }
      : { col: null, rows: rows(0), en: 'Line the numbers up from the right' + (fl ? ', <b>the point under the point</b>,' : '') + ' and fill empty places with zeros.', ar: 'رص الرقمين من اليمين' + (fl ? ' و<b>العلامة تحت العلامة</b>' : '') + '، واملا الأماكن الفاضية أصفار.' });
    for (let i = n - 1; i >= 0; i--) {
      const b = V(B[i]), j = n - 1 - i, was = t[i], bs = b > 9 ? `${b} (${B[i]})` : String(b); let en, ar;
      if (t[i] < b) {
        let k = i - 1; while (t[k] === 0) k--; const kw = t[k]; t[k]--; ch[k] = true; for (let q = k + 1; q < i; q++) { t[q] = base - 1; ch[q] = true; } t[i] += base; ch[i] = true;
        const far = k < i - 1, d = t[i] - b; w[i] = D(d, base);
        en = `Column ${j + 1}: ${was} − ${bs} does not work, so borrow. ` + (far ? `Go left to the first digit that is not 0 (column ${at(k)}): it goes from ${kw} to ${t[k]}, every 0 on the way becomes ${base - 1}` : `The next digit goes from ${kw} to ${t[k]}`) + `, and here ${was} + ${base} = ${t[i]}. Then ${t[i]} − ${bs} = ${d}${d > 9 ? ' = ' + w[i] : ''}. Write <b>${w[i]}</b>.`;
        ar = `العمود رقم ${j + 1} من اليمين:${L(`${was} − ${bs}`)}مش نافعة، فنستلف. ` + (far ? `نمشي شمال لحد أول رقم مش صفر (العمود ${at(k)}): ${kw === 1 ? '' : 'كان ' + kw + ' و'}بقى ${t[k]}، وكل صفر في السكة بقى ${base - 1}.` : `الرقم اللي جنبه كان ${kw} وبقى ${t[k]}.`) + L(`${was} + ${base} = ${t[i]}`) + L(`${t[i]} − ${bs} = ${d}${d > 9 ? ' = ' + w[i] : ''}`) + `نكتب <b>${w[i]}</b>.`;
      } else {
        const d = t[i] - b; w[i] = D(d, base); const ts = t[i] > 9 ? `${t[i]}${ch[i] ? '' : ` (${A[i]})`}` : String(t[i]);
        en = `Column ${j + 1}: ${ch[i] ? 'use the <b>new</b> value. ' : ''}${ts} − ${bs} = ${d}${d > 9 ? ' = ' + w[i] : ''}. Write <b>${w[i]}</b>.`;
        ar = `العمود رقم ${j + 1} من اليمين${ch[i] ? '، ونستخدم القيمة <b>الجديدة</b>' : ''}:${L(`${ts} − ${bs} = ${d}${d > 9 ? ' = ' + w[i] : ''}`)}نكتب <b>${w[i]}</b>.`;
      }
      S.push({ col: j, rows: rows(j + 1), en, ar });
    }
    const vr = a0 - b0, short = trim(w, fl), same = short === show(w, fl), res = (neg ? '−' : '') + show(w, fl);
    S.push({ col: null, rows: rows(n + 1, neg ? '−' : ''), en: (neg ? 'Now put the <b>minus</b>. ' : '') + (same ? '' : `Zeros on the left change nothing: ${neg ? '−' : ''}${short}. `) + `Check in decimal: ${num(a0)} − ${num(b0)} = <b>${num(vr)}</b>.`, ar: (neg ? 'دلوقتي حط <b>السالب</b>. ' : '') + (same ? '' : `الأصفار اللي على الشمال مش بتفرق:${L((neg ? '−' : '') + short)}`) + `نتأكد بالعشري:${L(`${num(a0)} − ${num(b0)} = <b>${num(vr)}</b>`)}` });
    return { n, pt: fl ? il : 0, steps: S, res, va: a0, vb: b0, vr };
  }

  /* ── add 1 at the last place: { car row, result } ── */
  const plus1 = d => { const r = addCols([d, [...fill(d.length - 1, '0'), '1']], 2); return { res: [...r.w].reverse(), car: d.map((_, i) => r.car[d.length - 1 - i] ? '1' : ''), out: r.out }; };
  const has = c => c.some(Boolean);

  /* ── subtraction with the 1's (m = 1) or the 2's (m = 2) complement ── */
  function solveComp(x, y, m) {
    const { A, B, il, fl } = align(x, y), n = A.length, b1 = inv(B), p1 = plus1(b1), C = m === 1 ? b1 : p1.res, r = addCols([A, C], 2), sum = [...r.w].reverse(), z2 = m === 2 && p1.out === 1, out = z2 ? 1 : r.out, pos = out === 1, S = [], pre = a => [''].concat(a), P = o => Object.assign({ pt: 1 }, o || {});
    const fix = m === 1 ? (pos ? plus1(sum) : { res: inv(sum), car: [] }) : (pos ? { res: sum, car: [] } : { res: plus1(inv(sum)).res, car: [] }), res = fix.res, zero = res.every(c => c === '0'), name = m + "'s", unit = show([...fill(n - 1, '0'), '1'], fl);
    const top = lv => [row('B', pre(B), P({ cls: 'm' }))].concat(lv >= 1 ? [row("1's", pre(b1), P(m === 1 ? { hl: 1 } : { cls: 'm' }))] : [], m === 2 && lv >= 2 ? [row("2's", pre(C), P({ hl: 1 }))] : []);
    const add = k => { const c = fill(n + 1, ''), w = fill(n + 1, ''); for (let j = 1; j <= k && j < n; j++) c[n - j] = r.car[j] ? '1' : ''; for (let j = 0; j < Math.min(k, n); j++) w[n - j] = r.w[j]; if (k >= n) w[0] = `(${out})`;
      return [HALF, row('carry', c, { cls: 'c' }), row('', pre(A), P()), row('+', pre(C), P({ op: 1 })), HALF, row('', w, { pt: k > fl || !fl })]; };
    const base = m === 1 ? 1 : 2, a0 = val(A, fl, 2), b0 = val(B, fl, 2), vr = a0 - b0;
    S.push({ rows: top(0), en: `<b>Step 0.</b> Same length: ${n} digits each. A = ${show(A, fl)} and B = ${show(B, fl)}.`, ar: `<b>خطوة 0.</b> نفس الطول، كل رقم ${n} خانات:${L('A = ' + show(A, fl))}${L('B = ' + show(B, fl))}` });
    S.push({ rows: top(1), en: `<b>Step 1.</b> Find the ${name} complement of the <b>second number only</b>.` + (m === 1 ? ' Invert every bit.' : ' First invert every bit.'), ar: `<b>خطوة 1.</b> هات الـ ${name} complement للرقم <b>التاني بس</b>. ` + (m === 1 ? 'اعكس كل خانة.' : 'الأول اعكس كل خانة.') });
    if (m === 2) S.push({ rows: top(2), en: `Then add 1 ${fl ? `at the <b>last place</b> (${unit})` : 'to it'}: ${show(b1, fl)} + ${fl ? unit : 1} = <b>${show(C, fl)}</b>.` + (p1.out ? ' (B is 0, so a 1 leaves on the left. Keep it: it is the final carry.)' : ''), ar: `وبعدين اجمع 1 ${fl ? 'على <b>آخر خانة</b> على اليمين' : 'عليه'}:${L(`${show(b1, fl)} + ${fl ? unit : 1} = <b>${show(C, fl)}</b>`)}` + (p1.out ? 'الرقم التاني صفر، فخرج 1 على الشمال. ده هو الـ final carry.' : '') });
    for (let j = 0; j < n; j++) { const c = r.car[j], e = [A[n - 1 - j], C[n - 1 - j]].concat(c ? ['1'] : []).join(' + ') + ' = ' + D(r.sum[j], 2), last = j === n - 1, o = last ? out : r.car[j + 1];
      S.push({ col: j, rows: top(base).concat(add(j + 1)), en: `${j ? '' : '<b>Step 2.</b> The subtraction is now an addition. '}Column ${j + 1}: ${e}. Write <b>${r.w[j]}</b>${last ? `, and the <b>final carry</b> is <b>${o}</b>` : o ? ', carry <b>1</b>' : ''}.`, ar: `${j ? '' : '<b>خطوة 2.</b> الطرح بقى جمع. '}العمود رقم ${j + 1} من اليمين:${L(e)}نكتب <b>${r.w[j]}</b>${last ? `، والـ <b>final carry</b> بـ <b>${o}</b>` : o ? ' ونشيل <b>1</b>' : ''}.` }); }
    const all = top(base).concat(add(n)), rr = P({ cls: 'r', op: 1 });
    if (pos && m === 1) all.push(...(has(fix.car) ? [row('carry', pre(fix.car), { cls: 'c' })] : []), row('+', pre([...fill(n - 1, ''), '1']), { op: 1 }), HALF, row('', pre(res), rr));
    else if (pos) all.push(row('=', pre(res), rr));
    else all.push(row(name, pre(res), P()), row(zero ? '=' : '−', pre(res), rr));
    const fin = (zero ? '' : pos ? '' : '−') + show(res, fl), chk = `${num(a0)} − ${num(b0)} = <b>${num(vr)}</b>`;
    const how = pos ? (m === 1 ? [`Final carry <b>1</b>: the result is <b>positive</b>, and we <b>add</b> that 1${fl ? ' at the last place' : ''}`, `الـ final carry بـ <b>1</b>: الناتج <b>موجب</b>، و<b>نجمع</b> الـ 1 ده${fl ? ' على آخر خانة' : ''}`] : ['Final carry <b>1</b>: the result is <b>positive</b>, and we <b>drop</b> the carry', 'الـ final carry بـ <b>1</b>: الناتج <b>موجب</b>، و<b>نحذف</b> الـ carry'])
      : zero ? [`Final carry 0, so take the ${name} complement of the result. It is 0, and zero has no sign`, `الـ final carry بـ 0، فنجيب الـ ${name} complement للناتج. طلع صفر، والصفر مالوش إشارة`] : [`Final carry <b>0</b>: the result is <b>negative</b>. Take the <b>${name}</b> complement of the result and put a <b>minus</b>`, `الـ final carry بـ <b>0</b>: الناتج <b>سالب</b>. هات الـ <b>${name}</b> complement للناتج وحط <b>سالب</b>`];
    S.push({ rows: all, en: `<b>Step 3.</b> ${how[0]}. Check: ${chk}.`, ar: `<b>خطوة 3.</b> ${how[1]}.${L(chk)}` });
    return { n: n + 1, pt: fl ? il + 1 : 0, steps: S, res: fin, va: a0, vb: b0, vr, wide: 1 };
  }

  /* ── the two complements of one number ── */
  function solveOne(x) {
    const B = [...x.i, ...x.f], il = x.i.length, fl = x.f.length, n = B.length, b1 = inv(B), p = plus1(b1), k = B.lastIndexOf('1'), z = k < 0, unit = show([...fill(n - 1, '0'), '1'], fl), P = o => Object.assign({ pt: 1 }, o || {}), two = show(p.res, fl), S = [];
    const r0 = [row('B', B, P())], r1 = r0.concat([row("1's", b1, P({ cls: 'r' }))]), r2 = r1.concat([HALF, row('carry', p.car, { cls: 'c' }), row('+', [...fill(n - 1, ''), '1'], { op: 1 }), HALF, row("2's", p.res, P({ cls: 'r' }))]);
    S.push({ rows: r0, en: `<b>Count the bits first:</b> ${n}. If the numbers must have the same length, write the zeros on the left now, before you invert.`, ar: `<b>عد الخانات الأول:</b> عندنا ${n}. لو لازم الرقمين يبقوا نفس الطول، اكتب الأصفار اللي على الشمال دلوقتي قبل ما تعكس.` });
    S.push({ rows: r1, en: `<b>1's complement:</b> invert every bit, 0 becomes 1 and 1 becomes 0. It is <b>${show(b1, fl)}</b>.`, ar: `الـ <b>1's complement</b>: اعكس كل خانة، الـ 0 يبقى 1 والـ 1 يبقى 0.${L('<b>' + show(b1, fl) + '</b>')}` });
    S.push({ rows: r2, en: `<b>2's complement, way 1:</b> add 1 ${fl ? `at the <b>last place on the right</b> (${unit}), not at the units` : "to the 1's complement"}. It is <b>${two}</b>.` + (p.out ? ' The carry that leaves on the left is dropped.' : ''), ar: `الـ <b>2's complement بالطريقة الأولى</b>: اجمع 1 ${fl ? 'على <b>آخر خانة على اليمين</b> مش على الآحاد' : "على الـ 1's complement"}.${L('<b>' + two + '</b>')}` });
    const cp = B.map((c, i) => i >= k && !z ? c : ''), iv = B.map((c, i) => i < k ? (c === '0' ? '1' : '0') : '');
    if (z) S.push({ rows: r2.concat([LINE, row('by eye', B, P({ cls: 'r' }))]), en: '<b>Way 2, by eye:</b> there is no 1 to stop at, so every digit is copied: the answer is 0 again.', ar: 'بالنظر <b>(الطريقة التانية)</b>: مفيش 1 نقف عنده، فبننزل كل الخانات زي ما هي، والناتج صفر برضه.' });
    else { S.push({ rows: r2.concat([LINE, row('B', B, P({ hl: 2, from: k })), row('copy', cp, { cls: 'r', pt: fl && k < il })]), en: `<b>Way 2, by eye:</b> start from the right and copy the digits as they are, <b>up to and including the first 1</b>: ${N(B.slice(k).join(''))}.`, ar: `بالنظر <b>(الطريقة التانية)</b>: ابدأ من اليمين ونزّل الأرقام زي ما هي <b>لحد أول 1 وهو معاهم</b>:${L(B.slice(k).join(''))}` });
      S.push({ rows: r2.concat([LINE, row('B', B, P({ hl: 2, from: k })), row('flip', iv.map((c, i) => c || cp[i]), P({ cls: 'r' }))]), en: `Then invert everything to its left${k ? '' : ' (here nothing is left)'}: <b>${two}</b>. Both ways give the <b>same answer</b>.`, ar: `وبعدين اعكس كل اللي على شماله${k ? '' : ' (هنا مفيش حاجة باقية)'}:${L('<b>' + two + '</b>')}الطريقتين بيطلعوا <b>نفس الناتج</b>.` }); }
    return { n, pt: fl ? il : 0, steps: S, res: two, ones: show(b1, fl), eye: z ? show(B, fl) : show(iv.map((c, i) => c || cp[i]), fl) };
  }

  /* ── multiplication: one shifted row for each digit of the second number, then add the rows ── */
  function solveMul(x, y) {
    const A = [...x.i, ...x.f], B = [...y.i, ...y.f], la = A.length, lb = B.length, fl = x.f.length + y.f.length, S = [], w0 = la + lb - 1;
    const parts = B.map((_, j) => { const d = B[lb - 1 - j]; return [...fill(w0 - la - j, ''), ...(d === '1' ? A : fill(la, '0')), ...fill(j, '0')]; });
    const car = [0], w = []; let j = 0; for (; j < w0 || car[j]; j++) { const s = parts.reduce((t, p) => t + (j < w0 && p[w0 - 1 - j] ? +p[w0 - 1 - j] : 0), 0) + car[j]; w[j] = String(s % 2); car[j + 1] = Math.floor(s / 2); }
    const n = Math.max(w.length, la, lb), padL = a => [...fill(n - a.length, ''), ...a], sums = w.map((d, q) => +d + 2 * car[q + 1]);
    const head = [row('', padL(A), { ptAt: x.f.length }), row('×', padL(B), { ptAt: y.f.length, op: 1 }), LINE];
    const body = (rowsN, k) => { const c = fill(n, ''), r = fill(n, ''); for (let q = 1; q <= k && q < w.length; q++) c[n - 1 - q] = car[q] ? D(car[q], 2) : ''; for (let q = 0; q < Math.min(k, w.length); q++) r[n - 1 - q] = w[q];
      return head.concat(rowsN === lb && k >= 0 ? [row('carry', c, { cls: 'c' })] : [], parts.slice(0, rowsN).map((p, q) => row(q === lb - 1 && lb > 1 && k >= 0 ? '+' : '', padL(p), { op: 1 })), k >= 0 ? [LINE, row('', r, { cls: 'r', ptAt: k > w.length ? fl : 0 })] : []); };
    S.push({ rows: head, en: (fl ? '<b>Ignore the points</b> for now. ' : '') + 'Write one row for each digit of the second number, starting from its right end.', ar: (fl ? '<b>انسى العلامة</b> دلوقتي. ' : '') + 'هنكتب صف لكل رقم في العدد التاني، ونبدأ من يمينه.' });
    B.forEach((_, q) => { const d = B[lb - 1 - q]; S.push({ rows: body(q + 1, -1), mark: q, en: `Digit ${q + 1} is <b>${d}</b>: ${d === '1' ? 'copy the first number' : 'write a row of zeros'}${q ? `, shifted <b>${q}</b> place${q > 1 ? 's' : ''} to the left` : ''}.${d === '0' ? ' You may skip this row, but do not skip its shift.' : ''}`, ar: `الرقم ${q + 1} من اليمين هو <b>${d}</b>: ${d === '1' ? 'انسخ العدد الأول زي ما هو' : 'اكتب صف أصفار'}${q ? `، وزحلقه <b>${q}</b> خانة شمال` : ''}.${d === '0' ? ' ممكن تسيب الصف ده، بس أوعى تنسى الزحلقة.' : ''}` }); });
    for (let q = 0; q < w.length; q++) { const vs = parts.map(p => q < w0 ? p[w0 - 1 - q] : '').filter(Boolean), t = vs.concat(car[q] ? [D(car[q], 2)] : []), e = `${t.join(' + ')} = ${D(sums[q], 2)}`, o = car[q + 1];
      S.push({ col: q, rows: body(lb, q + 1), en: `${q ? '' : 'Now <b>add the rows</b>. '}Column ${q + 1}: ${t.length > 1 ? e : t[0]}${sums[q] > 1 ? ` (${W2[sums[q]]})` : ''}. Write <b>${w[q]}</b>${o ? `, carry <b>${D(o, 2)}</b>` : ''}.`, ar: `${q ? '' : 'دلوقتي <b>اجمع الصفوف</b>. '}العمود رقم ${q + 1} من اليمين:${L(t.length > 1 ? e : t[0])}نكتب <b>${w[q]}</b>${o ? ` ونشيل ${N('<b>' + D(o, 2) + '</b>')}` : ''}.` }); }
    const R = [...w].reverse(), va = val(A, x.f.length, 2), vb = val(B, y.f.length, 2), vr = val(R, fl, 2), res = show(R, fl);
    S.push({ rows: body(lb, w.length + 1), en: (fl ? `${x.f.length} + ${y.f.length} = <b>${fl}</b> digit${fl > 1 ? 's' : ''} after the points, so put the point <b>${fl}</b> place${fl > 1 ? 's' : ''} from the right. ` : '') + `Check in decimal: ${num(va)} × ${num(vb)} = <b>${num(vr)}</b>.`, ar: (fl ? `عد الخانات بعد العلامة في الرقمين:${L(`${x.f.length} + ${y.f.length} = <b>${fl}</b>`)}وحط العلامة بعد نفس العدد من اليمين. ` : '') + `نتأكد بالعشري:${L(`${num(va)} × ${num(vb)} = <b>${num(vr)}</b>`)}` });
    return { n, pt: 0, steps: S, res, va, vb, vr };
  }

  /* ── long division of whole numbers: stop at the units with a remainder, or go on up to 3 places when it ends there ── */
  function solveDiv(x, y) {
    const st = d => { const s = d.join('').replace(/^0+(?=.)/, ''); return [...s]; }, A = st(x.i), B = st(y.i), a = val(A, 0, 2), b = val(B, 0, 2), n0 = A.length; if (!b) return null;
    let ext = 0; for (let e = 1, r = a % b; r && e <= 3; e++) { r = r * 2 % b; if (!r) ext = e; } const n = n0 + ext, dv = B.join(''), S = [], Q = fill(n, ''), work = [], sx = v => [...v.toString(2)];
    const put = (d, i) => { const c = fill(n, ''); d.forEach((v, q) => { c[i - d.length + 1 + q] = v; }); return c; };
    const dig = i => i < n0 ? A[i] : '0', rows = (seen, live) => [row('', Q.slice(), { cls: 'r', pt: ext && seen > n0 }), HALF, row(dv + ' )', A.concat(Array.from({ length: ext }, (_, q) => seen > n0 + q ? '0' : '')), { op: 1, pt: ext && seen > n0 })].concat(work.slice(), live || []);
    let rem = 0, first = true, begun = false; S.push({ rows: rows(0), en: `Does <b>${dv}</b> fit? Take digits of the first number from the left, one more at a time. Fits: write 1 above and subtract. Does not fit: write 0.`, ar: `هل ${N('<b>' + dv + '</b>')} يدخل؟ خد أرقام من شمال العدد الأول، رقم زيادة كل مرة. لو يدخل اكتب 1 فوق واطرح، ولو لأ اكتب 0.` });
    for (let i = 0; i < n; i++) {
      const cur = rem * 2 + +dig(i), fit = cur >= b, cs = sx(cur).join(''), pt = i === n0 ? ['Something is left after the units, so put <b>the point</b> and bring down a zero. ', 'لسه فيه باقي بعد الآحاد، فحط <b>العلامة</b> ونزّل صفر. '] : ['', ''], bring = i && i !== n0 ? [`Bring down ${dig(i)}. `, `نزّل ${dig(i)}. `] : ['', ''];
      if (fit) begun = true; const q = fit ? '1' : begun || i >= n0 - 1 ? '0' : ''; Q[i] = q; let live = [];
      if (fit) { if (!first) work.push(row('', put(sx(cur), i))); work.push(row('−', put(B, i), { op: 1 }), { line: 3, from: i - B.length + 1, to: i }); rem = cur - b; first = false; live = [row('', put(sx(rem), i), { cls: 'm' })]; } else { rem = cur; if (!first) live = [row('', put(sx(cur), i), { cls: 'm' })]; }
      S.push({ rows: rows(i + 1, live), en: pt[0] + bring[0] + (fit ? `${dv} fits in ${cs}: write <b>1</b>. ${cs} − ${dv} = ${rem.toString(2)}.` : q ? `${dv} does not fit in ${cs}: write <b>0</b>.` : `${dv} does not fit in ${cs}: take the next digit.`), ar: pt[1] + bring[1] + (fit ? `الـ ${N(dv)} يدخل في ${N(cs)}، نكتب <b>1</b>.${L(`${cs} − ${dv} = ${rem.toString(2)}`)}` : q ? `الـ ${N(dv)} ما يدخلش في ${N(cs)}، نكتب <b>0</b>.` : `الـ ${N(dv)} ما يدخلش في ${N(cs)}، خد الرقم اللي بعده.`) });
    }
    const qi = Math.floor(a / b), r0 = a % b, q2 = trim(Q.map(c => c || '0'), ext), left = [row('', put(sx(rem), n - 1), { cls: 'r' })];
    if (first) left[0].cls = 'r';
    S.push({ rows: rows(n, left), en: ext ? `Quotient <b>${q2}</b>. (If you stop at the units: ${qi.toString(2)}, remainder ${r0.toString(2)}.) Check in decimal: ${a} ÷ ${b} = <b>${a / b}</b>.` : r0 ? `Quotient <b>${q2}</b>, remainder <b>${r0.toString(2)}</b>. Check in decimal: ${b} × ${qi} + ${r0} = <b>${a}</b>.` : `Quotient <b>${q2}</b>, nothing left. Check in decimal: ${a} ÷ ${b} = <b>${qi}</b>.`,
      ar: ext ? `خارج القسمة:${L('<b>' + q2 + '</b>')}ولو وقفت عند الآحاد يبقى الباقي ${N(r0.toString(2))}. نتأكد بالعشري:${L(`${a} ÷ ${b} = <b>${a / b}</b>`)}` : r0 ? `خارج القسمة ${N('<b>' + q2 + '</b>')} والباقي ${N('<b>' + r0.toString(2) + '</b>')}. نتأكد بالعشري:${L(`${b} × ${qi} + ${r0} = <b>${a}</b>`)}` : `خارج القسمة ${N('<b>' + q2 + '</b>')} ومفيش باقي. نتأكد بالعشري:${L(`${a} ÷ ${b} = <b>${qi}</b>`)}` });
    return { n, pt: ext ? n0 : 0, steps: S, res: q2 + (!ext && r0 ? ' r ' + r0.toString(2) : ''), q: q2, rem: ext ? 0 : r0, va: a, vb: b };
  }

  /* ── drawing the working: one grid, a label column and n digit columns; a point hangs on the digit before it ── */
  function Grid({ sol, i }) {
    const s = sol.steps[i], n = sol.n, big = n > 9, cw = big ? 'minmax(15px, 21px)' : 'minmax(17px, 24px)', out = []; let y = 0;
    s.rows.forEach((r, ri) => {
      y++; if (r.line) { out.push(html`<i key=${'l' + ri} className=${r.line === 2 ? 'icv4-half' : ''} style=${r.line === 3 ? { gridRow: y, gridColumn: `${r.from + 2} / ${r.to + 3}`, borderTopWidth: '1.4px' } : { gridRow: y }}></i>`); return; }
      const pc = r.ptAt ? n - r.ptAt - 1 : r.pt && sol.pt ? sol.pt - 1 : -1;
      out.push(html`<span key=${'o' + ri} style=${{ gridRow: y, gridColumn: 1 }} className=${r.op ? 'icv4-o' : 'icv4-l'}>${r.lab}</span>`);
      for (let c = 0; c < n; c++) { const v = r.cells[c], j = n - 1 - c, on = s.col != null && j === s.col && !(r.cls === 'm'), k = 'icv4-d' + (r.cls ? ' icv4-' + r.cls : '') + (r.x && r.x[c] ? ' icv4-x' : '') + (on || (r.hl === 1 && v !== '') || (r.hl === 2 && c >= r.from) ? ' icv4-h' : '') + (c === pc ? ' icv4-p' : '');
        out.push(html`<span key=${ri + '-' + c + '-' + v} style=${{ gridRow: y, gridColumn: c + 2 }} className=${k + (v && !calm() && (r.cls === 'c' || r.cls === 'r' || r.cls === 'm') ? ' icv4-new' : '')}>${v}</span>`); }
    });
    return html`<div className="icv4-g" dir="ltr" style=${{ gridTemplateColumns: `auto repeat(${n}, ${cw})` }}>${out}</div>`;
  }
  const errText = (base, max, frac) => [`Use only the digits ${base === 2 ? '0 and 1' : base === 8 ? '0 to 7' : '0 to 9 and A to F'}${frac ? ' and one point' : ', without a point'}, at most ${max} digits in a number.`, `اكتب ${base === 2 ? '0 و 1 بس' : base === 8 ? 'أرقام من 0 لـ 7 بس' : 'أرقام من 0 لـ 9 وحروف من A لـ F'}${frac ? ' وعلامة واحدة' : ' ومن غير علامة'}، وبالكتير ${max} خانات في الرقم.`];

  // "1's" in an Arabic line: a left-to-right mark keeps it from turning into "s'1"
  const fx = a => a.replace(/([12]'s)/g, '\u200e$1');
  function Work({ sol, ar, line }) {
    const st = sol.steps, [i0, ctl] = useSteps(st.length, 3200), i = Math.min(i0, st.length - 1);
    return html`<div><div className="fig-stage icv4-tight"><div className="icv4-w" dir="ltr"><${Grid} sol=${sol} i=${i} /><p className="icv4-res">${line}${i === st.length - 1 && sol.res != null ? html` = <span style=${{ color: 'var(--fig-k)' }}>${sol.res}</span>` : line ? ' = ?' : ''}</p></div></div>
      <${Cap} en=${st[i].en} ar=${fx(st[i].ar)} showAr=${ar} />
      <div className="fig-bar"><button className="fig-btn" onClick=${() => ctl.go(Math.max(0, i - 1))} disabled=${i === 0} aria-label="Previous step">‹ Back</button><button className="fig-btn solid" onClick=${() => ctl.go(Math.min(st.length - 1, i + 1))} disabled=${i === st.length - 1} aria-label="Next step">Next ›</button><span className="grow"></span><button className="fig-btn" onClick=${() => ctl.go(st.length - 1)} disabled=${i === st.length - 1}>All</button><button className="fig-btn" onClick=${ctl.replay} aria-label="Replay">↻</button></div></div>`;
  }

  /* c = { op, max:[a, b], frac, ex:[[a, b, base?], ...], solve(x, y, base) } */
  function make(c) {
    const one = c.max.length === 1, bases = c.bases || [2];
    const run = (a, b, base) => { const x = parse(a, base, c.max[0], c.frac), y = one ? x : parse(b, base, c.max[1], c.frac); return x && y ? c.solve(x, y, base) : null; };
    function Fig({ ar }) {
      const [d, setD] = useState(c.ex[0]), [p, setP] = useState(c.ex[0]), base = d[2] || bases[0], sol = run(p[0], p[1], p[2] || bases[0]), same = d.join() === p.join();
      const go = e => { if (e) e.preventDefault(); setP(d); }, pick = x => { setD(x); setP(x); }, set = (j, v) => setD(d.map((q, k) => k === j ? v : q)), er = errText(p[2] || bases[0], Math.min(...c.max), c.frac), div0 = c.op === '÷' && !sol && parse(p[0], 2, c.max[0]) && parse(p[1], 2, c.max[1]);
      const inp = j => html`<input value=${d[j]} onInput=${e => set(j, e.target.value)} onChange=${() => {}} inputMode=${base === 16 ? 'text' : 'decimal'} maxLength=${c.max[j] + (c.frac ? 1 : 0)} autoComplete="off" autoCapitalize="characters" spellCheck="false" aria-label=${one ? 'The number' : j ? 'Second number' : 'First number'} />`;
      const nm = q => q === 8 ? 'octal' : 'hex';
      return html`<figure className="fig"><div className="fig-stage icv4-top"><div className="icv4-w" dir="ltr"><form className=${'icv4-in' + (one ? ' icv4-one' : '')} onSubmit=${go}>${inp(0)}${!one && html`<b>${c.op}</b>`}${!one && inp(1)}<button type="submit" disabled=${same} aria-label="Solve" style=${same ? { opacity: .55 } : null}>=</button></form>
        <div className="icv4-ex">${bases.length > 1 && bases.map(q => html`<button key=${'b' + q} aria-pressed=${String(base === q)} onClick=${() => { const x = [d[0], d[1], q]; setD(x); setP(x); }}>${nm(q)}</button>`)}${c.ex.map((x, k) => html`<button key=${k} aria-pressed=${String(p.join() === x.join())} onClick=${() => pick(x)}>${one ? x[0] : `${x[0]} ${c.op} ${x[1]}`}</button>`)}</div></div></div>
        ${sol ? html`<${Work} key=${p.join()} sol=${sol} ar=${ar} line=${c.line ? c.line(p, sol) : `${p[0]} ${c.op} ${p[1]}`} />` : html`<${Cap} en=${div0 ? 'Nothing can be divided by 0.' : er[0]} ar=${div0 ? 'مفيش قسمة على صفر.' : er[1]} showAr=${ar} />`}</figure>`;
    }
    Fig.run = run; return Fig;
  }
  const F = {
    'ic-add': make({ op: '+', max: [9, 9], frac: 1, ex: [['1011', '111'], ['1010.11', '111.01'], ['10101011', '11001']], solve: solveAdd }),
    'ic-borrow': make({ op: '−', max: [9, 9], frac: 1, ex: [['10010110', '101100'], ['1000', '1100'], ['101100.011', '11010.101']], solve: solveSub }),
    'ic-complement': make({ max: [8], frac: 1, ex: [['01011010'], ['11011.10'], ['000101']], solve: x => solveOne(x), line: p => "2's of " + p[0] }),
    'ic-ones': make({ op: '−', max: [9, 9], frac: 1, ex: [['1100', '0101'], ['0101', '1100'], ['110101', '100101']], solve: (x, y) => solveComp(x, y, 1) }),
    'ic-twos': make({ op: '−', max: [9, 9], frac: 1, ex: [['10110', '11010'], ['1010.11', '1001.01'], ['101101011', '11010101']], solve: (x, y) => solveComp(x, y, 2) }),
    'ic-multiply': make({ op: '×', max: [6, 4], frac: 1, ex: [['1011', '101'], ['1011.01', '110.1'], ['1101.01', '101.1']], solve: solveMul }),
    'ic-divide': make({ op: '÷', max: [7, 4], ex: [['11011', '11'], ['1101', '100'], ['11010', '101']], solve: solveDiv }),
    'ic-base-add': make({ op: '+', max: [5, 5], bases: [8, 16], ex: [['5471', '3754', 8], ['5BA9', 'D058', 16]], solve: solveAdd }),
    'ic-base-sub': make({ op: '−', max: [5, 5], bases: [8, 16], ex: [['6225', '3276', 8], ['A5B9', '580D', 16]], solve: solveSub })
  };

  /* ── section 1: why 1 + 1 is "0 carry 1" (coins: our own picture of the lecture's rule) ── */
  function Column({ ar }) {
    const [b, setB] = useState([1, 1, 1, 0]), n = b.reduce((x, y) => x + y, 0), w = n % 2, c = (n - w) / 2, names = ['carry in', '1st row', '2nd row', '3rd row'], bin = n.toString(2), ex = Array(n).fill('1').join(' + ') || '0';
    return html`<figure className="fig"><div className="fig-stage"><div className="icv4-w" dir="ltr"><div className="icv4-sw">${b.map((v, j) => html`<button key=${j} aria-pressed=${String(!!v)} onClick=${() => setB(b.map((q, k) => k === j ? 1 - q : q))}><b>${v}</b>${names[j]}</button>`)}</div>
      <div className="icv4-coin"><div><b>Next column</b>coins worth two<div className="icv4-coins">${Array.from({ length: c }, (_, j) => html`<u key=${j + '-' + n} className="icv4-two">2</u>`)}</div><b>carry ${c.toString(2)}</b></div><div><b>This column</b>coins worth one<div className="icv4-coins">${w ? html`<u key=${n}>1</u>` : ''}</div><b>write ${w}</b></div></div>
      <p className="icv4-res">${ex}${n > 1 ? html` = <span style=${{ color: 'var(--fig-k)' }}>${bin}</span>` : ''}</p></div></div>
      <${Cap} en=${`Our own picture: every two coins of 1 are changed for <b>one coin of 2</b>, and it moves to the next column. That is the carry. ${n === 4 ? 'Four ones give two coins of 2, so the carry is <b>10</b>. This happens only when you add more than two rows.' : n === 3 ? 'Three ones: one pair moves, one coin stays.' : n === 2 ? 'Two ones: the pair moves and nothing stays.' : 'No pair here, so no carry.'} Tap the digits.`}
        ar=${`الصورة دي من عندنا: كل 2 عملة بـ 1 بنبدلهم بـ <b>عملة واحدة بـ 2</b>، وبتروح للعمود اللي بعده. هو ده الـ carry. ${n === 4 ? `أربع وحايد بيدّوا عملتين بـ 2، فالـ carry يبقى ${N('<b>10</b>')}. ودي بتحصل بس لما نجمع أكتر من صفين.` : n === 3 ? 'تلات وحايد: اتنين مشيوا وواحد فضل.' : n === 2 ? 'اتنين وحايد: الاتنين مشيوا ومفيش حاجة فضلت.' : 'مفيش اتنين مع بعض، فمفيش carry.'} اضغط على الأرقام.`} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => setB([1, 1, 1, 0])}>↻ Reset</button></div></figure>`;
  }

  /* ── section 9: the final carry decides ── */
  function FinalCarry({ ar }) {
    const steps = [
      { en: '<b>1\'s method, carry 1:</b> positive, so <b>add</b> the 1. 1100 + 1010 = (1) 0110, and 0110 + 1 = <b>0111</b> (12 − 5 = 7).', ar: `طريقة الـ <b>1's</b> والـ carry بـ 1: الناتج موجب، و<b>نجمع</b> الـ 1.${L('1100 + 1010 = (1) 0110')}${L('0110 + 1 = <b>0111</b>')}${L('12 − 5 = 7')}` },
      { en: '<b>2\'s method, carry 1:</b> positive, so <b>drop</b> the 1. 110110 + 101010 = (1) 100000, answer <b>100000</b> (54 − 22 = 32).', ar: `طريقة الـ <b>2's</b> والـ carry بـ 1: الناتج موجب، و<b>نحذف</b> الـ 1.${L('110110 + 101010 = (1) 100000')}${L('54 − 22 = 32')}` },
      { en: '<b>1\'s method, carry 0:</b> negative. 0101 + 0011 = (0) 1000. Invert it and put a minus: <b>−0111</b> (5 − 12 = −7).', ar: `طريقة الـ <b>1's</b> والـ carry بـ 0: الناتج سالب. نعكسه ونحط سالب.${L('0101 + 0011 = (0) 1000 → <b>−0111</b>')}${L('5 − 12 = −7')}` },
      { en: '<b>2\'s method, carry 0:</b> negative. 10110 + 00110 = (0) 11100. Its 2\'s complement with a minus: <b>−00100</b> (22 − 26 = −4).', ar: `طريقة الـ <b>2's</b> والـ carry بـ 0: الناتج سالب. نجيب الـ 2's complement ونحط سالب.${L('10110 + 00110 = (0) 11100 → <b>−00100</b>')}${L('22 − 26 = −4')}` }
    ];
    const [i, ctl] = useSteps(4, 4600), neg = i > 1;
    const bx = (x, y, w, h, l, on) => html`<g><rect x=${x} y=${y} width=${w} height=${h} rx="8" fill=${on ? 'color-mix(in srgb, var(--fig-k) 22%, var(--paper))' : 'var(--paper)'} stroke=${on ? 'var(--fig-k)' : 'var(--graphite)'} strokeWidth=${on ? 2.6 : 1.4} />${l.map((t, j) => html`<text key=${j} x=${x + w / 2} y=${y + h / 2 + 5 + (j - (l.length - 1) / 2) * 18} textAnchor="middle" fontSize="15" fontWeight=${j ? 600 : 700}>${t}</text>`)}</g>`;
    const ln = (d, on) => html`<path d=${d} fill="none" stroke=${on ? 'var(--fig-k)' : 'var(--graphite)'} strokeWidth=${on ? 3 : 1.5} />`;
    return html`<figure className="fig"><div className="fig-stage"><svg viewBox="0 0 320 262" style=${{ maxWidth: '440px' }} role="img" aria-label="Final carry 1 means positive: add the 1 in the 1's method, drop it in the 2's method. Final carry 0 means negative: take the same complement of the result and put a minus.">
      ${ln('M160 40V56M100 77H78V104', !neg)}${ln('M160 40V56M220 77H242V104', neg)}${ln('M78 136V206', i === 1)}${ln('M78 136V150', i === 0)}${ln('M242 136V206', i === 3)}${ln('M242 136V150', i === 2)}
      ${bx(48, 6, 224, 34, ['A + complement of B'], true)}${bx(100, 56, 120, 42, ['Final carry?'], true)}
      <text x="70" y="70" textAnchor="middle" fontSize="19" fontWeight="800" fill="var(--pen)">1</text><text x="250" y="70" textAnchor="middle" fontSize="19" fontWeight="800" fill="var(--pen)">0</text>
      ${bx(4, 104, 148, 32, ['positive (+)'], !neg)}${bx(168, 104, 148, 32, ['negative (−)'], neg)}
      ${bx(4, 150, 148, 48, ["1's method:", 'add the 1'], i === 0)}${bx(4, 206, 148, 48, ["2's method:", 'drop the 1'], i === 1)}
      ${bx(168, 150, 148, 48, ["1's method:", "− (1's compl.)"], i === 2)}${bx(168, 206, 148, 48, ["2's method:", "− (2's compl.)"], i === 3)}</svg></div>
      <${Cap} en=${steps[i].en} ar=${fx(steps[i].ar)} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }
  window.FIGS = Object.assign(window.FIGS || {}, F, { 'ic-column': Column, 'ic-final-carry': FinalCarry });
})();

/* ── part L5 ── */
/* ── part L5 ── */
// Introduction to Computer Science visuals, Lecture 5 (databases and business intelligence): the data hierarchy, the parts of a table, the two approaches, the ER diagram,
// following a link through three tables, selecting and projecting, the access paths, concurrency, the data warehouse, OLAP. The tables are the slides'; numbers of our own say so.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar, pop, calm } = window.FIGKIT;
  const CSS = `
.icv5-w{ max-width:440px; margin:0 auto; color:var(--ink); }
.icv5-svg{ display:block; width:100%; height:auto; max-width:460px !important; margin:0 auto; }
.icv5-svg text{ fill:var(--ink); font-family:var(--body); } .icv5-svg text.icv5-mu{ fill:var(--graphite); } .icv5-svg text.icv5-k{ fill:var(--fig-k); font-weight:700; } .icv5-svg text.icv5-r{ fill:var(--pen); font-weight:700; }
.icv5-bx{ fill:var(--paper); stroke:var(--graphite); stroke-width:1.5; transition:fill .4s, stroke .4s; }
.icv5-bx.icv5-on{ fill:color-mix(in srgb, var(--fig-k) 20%, var(--paper)); stroke:var(--fig-k); stroke-width:2.6; }
.icv5-bx.icv5-bad{ fill:color-mix(in srgb, var(--pen) 14%, var(--paper)); stroke:var(--pen); stroke-width:2.2; }
.icv5-ln{ fill:none; stroke:var(--graphite); stroke-width:1.8; } .icv5-ln.icv5-on{ stroke:var(--fig-k); stroke-width:3; } .icv5-ln.icv5-bad{ stroke:var(--pen); stroke-dasharray:4 4; }
.icv5-chips{ display:flex; flex-wrap:wrap; gap:6px; justify-content:center; margin:0 0 8px; }
.icv5-chips button{ font:700 13px/1.15 var(--body); min-height:36px; padding:4px 10px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.icv5-chips button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.icv5-lv{ display:grid; gap:5px; }
.icv5-lv > div{ display:grid; grid-template-columns:74px minmax(0,1fr); gap:6px; align-items:center; border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:5px 7px; font-size:12.5px; line-height:1.4; opacity:.22; transition:opacity .4s, border-color .4s; }
.icv5-lv > div.icv5-seen{ opacity:1; } .icv5-lv > div.icv5-now{ border-color:var(--fig-k); box-shadow:0 0 0 1.5px var(--fig-k); }
.icv5-lv > div > b{ font-size:13px; } .icv5-lv > div.icv5-now > b{ color:var(--fig-k); }
.icv5-lv mark{ background:color-mix(in srgb, var(--fig-k) 26%, transparent); color:inherit; border-radius:3px; padding:0 2px; }
.icv5-lv span{ min-width:0; } .icv5-lv u{ text-decoration:none; display:inline-block; border:1px solid var(--line); border-radius:4px; padding:0 4px; margin:1px 2px 1px 0; }
.icv5-t{ display:grid; border:1.5px solid var(--line); border-radius:8px; overflow:hidden; background:var(--paper); }
.icv5-t > *{ font:500 13px/1.25 var(--body); padding:5px 4px; border:0; border-top:1px solid var(--line); min-width:0; color:var(--ink); background:none; text-align:left; transition:background .3s, opacity .3s; }
.icv5-t > .icv5-h{ font-weight:700; border-top:0; background:var(--paper-2); } .icv5-t > button.icv5-h{ cursor:pointer; min-height:44px; }
.icv5-t > .icv5-hi{ background:color-mix(in srgb, var(--fig-k) 24%, var(--paper)); font-weight:700; }
.icv5-t > .icv5-out{ opacity:.55; text-decoration:line-through; text-decoration-color:var(--pen); text-decoration-thickness:1.5px; }
.icv5-t > .icv5-mk{ background:var(--fig-s); color:#fff; font-weight:700; }
.icv5-fo .icv5-t > *{ padding:3px 4px; }
.icv5-tt{ margin:8px 0 3px; font:700 13px/1.2 var(--body); } .icv5-tt:first-child{ margin-top:0; }
.icv5-sum{ margin:9px 0 0; text-align:center; font-weight:700; font-size:15px; color:var(--fig-k); }
.icv5-sm{ margin:4px 0 0; text-align:center; font-size:13px; line-height:1.35; }
.icv5-us{ display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1fr); gap:8px; }
.icv5-us > div{ border:1.5px solid var(--line); border-radius:9px; background:var(--paper); padding:7px 8px; font-size:13px; line-height:1.35; min-height:72px; transition:border-color .4s; } .icv5-us > div b{ display:block; }
.icv5-us > div.icv5-now{ border-color:var(--fig-k); box-shadow:0 0 0 1.5px var(--fig-k); } .icv5-us > div.icv5-wait{ border-style:dashed; border-color:var(--pen); }
.icv5-rec{ margin:10px auto 0; max-width:200px; border:2px solid var(--fig-k); border-radius:9px; background:var(--paper); padding:7px; text-align:center; font-size:13px; } .icv5-rec b{ display:block; font:800 26px/1.15 var(--mono); }
.icv5-rec.icv5-bad{ border-color:var(--pen); } .icv5-rec.icv5-bad b{ color:var(--pen); }
.icv5-pipe{ display:grid; gap:4px; } .icv5-pipe > div{ display:grid; grid-template-columns:22px minmax(0,1fr); gap:8px; border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:5px 8px; font-size:13px; line-height:1.35; opacity:.4; transition:opacity .4s, border-color .4s; }
.icv5-pipe > div.icv5-seen{ opacity:1; } .icv5-pipe > div.icv5-now{ border-color:var(--fig-k); box-shadow:0 0 0 1.5px var(--fig-k); }
.icv5-pipe i.icv5-n{ font:800 13px/22px var(--body); width:22px; height:22px; border-radius:50%; text-align:center; background:var(--fig-s); color:#fff; } .icv5-pipe b{ display:block; }
.icv5-pipe s{ text-decoration-color:var(--pen); text-decoration-thickness:2px; }
.icv5-ol{ display:grid; gap:7px; } .icv5-ol > div{ display:grid; grid-template-columns:62px minmax(0,1fr) 34px; gap:7px; align-items:center; font:700 13px/1 var(--body); }
.icv5-ol > div > span{ height:24px; border-radius:4px; background:var(--paper-2); overflow:hidden; } .icv5-ol > div > span > i{ display:block; height:100%; background:var(--fig-k); transition:width .5s; }
@media (prefers-reduced-motion: reduce){ .icv5-bx, .icv5-lv > div, .icv5-t > *, .icv5-pipe > div, .icv5-ol i{ transition:none !important; } }
`;
  if (!document.getElementById('icv5-css')) { const s = document.createElement('style'); s.id = 'icv5-css'; s.textContent = CSS; document.head.appendChild(s); }
  const T = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;
  const Head = (x, y, r, on) => html`<path d="M-5 -8 L0 0 L5 -8" transform=${`translate(${x} ${y}) rotate(${r})`} className=${'icv5-ln' + (on ? ' icv5-on' : '')} strokeLinejoin="round" />`;
  const MGR = [['005-10-6321', 'Johns', 'Francine', '10-07-1997', '257'], ['549-77-1001', 'Buckley', 'Bill', '02-17-1979', '632'], ['098-40-1370', 'Fiske', 'Steven', '01-05-1985', '598']];

  /* ── section 1: the hierarchy, each level holds the one before it ── */
  function Levels({ ar }) {
    const steps = [
      { en: '<b>Bit</b>: a binary digit, a circuit that is either on or off.', ar: 'الـ <b>bit</b>: رقم binary، يعني دايرة يا on يا off.' },
      { en: '<b>Character</b>: the basic building block of information. These 7 bits are the letter F in ASCII. One <b>byte</b> (typically eight bits) holds one character.', ar: 'الـ <b>character</b>: أصغر وحدة بنبني منها المعلومة. السبع bits دول حرف F في الـ ASCII. والـ <b>byte</b> (غالبًا 8 bits) بيشيل character واحد.' },
      { en: '<b>Field</b>: a name, number, or combination of characters that describes an aspect of a business object or activity.', ar: 'الـ <b>field</b>: اسم أو رقم أو مجموعة حروف بتوصف حاجة واحدة. هنا اسم العيلة.' },
      { en: '<b>Record</b>: a collection of related data <b>fields</b>. This is one employee.', ar: 'الـ <b>record</b>: مجموعة <b>fields</b> مرتبطة ببعض. هنا بيانات موظف واحد.' },
      { en: '<b>File</b>: a collection of related <b>records</b>. Three employees make the personnel file.', ar: 'الـ <b>file</b>: مجموعة <b>records</b> مرتبطة. التلات موظفين عملوا الـ personnel file.' },
      { en: '<b>Database</b>: a collection of integrated and related <b>files</b>.', ar: 'الـ <b>database</b>: مجموعة <b>files</b> متكاملة ومرتبطة ببعض.' }
    ];
    const [i, ctl] = useSteps(steps.length, 3600), m = (j, s) => i === j ? `<mark>${s}</mark>` : s;
    const R = [['Bit', [...'1000110'].map(c => `<u>${c}</u>`).join('')], ['Character', `${m(1, '<b>F</b>')} = 1000110`], ['Field', `${m(2, 'F')}iske`], ['Record', `098-40-1370 ${m(3, 'Fiske')}, Steven 01-05-1985`],
      ['File', `<b>Personnel file</b><br>005-10-6321 Johns, Francine…<br>549-77-1001 Buckley, Bill…<br>${m(4, '098-40-1370 Fiske, Steven…')}`], ['Database', `<b>Project database</b><br><u>${m(5, 'Personnel file')}</u><u>Department file</u><u>Payroll file</u>`]];
    return html`<figure className="fig"><div className="fig-stage"><div className="icv5-w" dir="ltr"><div className="icv5-lv">${R.map((r, j) => html`<div key=${j} className=${(j <= i ? 'icv5-seen' : '') + (j === i ? ' icv5-now' : '')}><b>${r[0]}</b>${T(r[1])}</div>`)}</div></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 2: the parts of a table ── */
  const PARTS = [
    { n: 'Entity', hit: () => true, en: '<b>Entity</b>: the generalized class the whole table is about, here <b>Employee</b>. (The slide figure writes "entities (records)" on the rows.)', ar: 'الـ <b>entity</b>: الفئة اللي الجدول كله عنها، وهنا هي <b>الموظف</b>. (رسمة السلايد كاتبة على الصفوف entities أو records.)' },
    { n: 'Attribute', hit: (r, c) => c === 3, en: '<b>Attribute</b>: a characteristic of an entity. <b>Hire date</b> is one attribute, so it is a whole column (field).', ar: 'الـ <b>attribute</b>: صفة من صفات الـ entity. تاريخ التعيين attribute، يعني <b>عمود كامل</b> (field).' },
    { n: 'Data item', hit: (r, c) => r === 1 && c === 1, en: '<b>Data item</b>: the specific value of an attribute. <b>Buckley</b> is a data item of the attribute last name.', ar: 'الـ <b>data item</b>: قيمة محددة للـ attribute. كلمة <b>Buckley</b> هي data item للـ attribute اللي اسمه last name.' },
    { n: 'Record', hit: r => r === 2, en: '<b>Record</b>: one row, all the related fields of one employee.', ar: 'الـ <b>record</b>: صف واحد، فيه كل الـ fields بتاعة موظف واحد.' },
    { n: 'Primary key', hit: (r, c) => c === 0, en: '<b>Primary key</b>: it <b>uniquely identifies</b> the record. No two employees share an employee number.', ar: 'الـ <b>primary key</b>: بيحدد الـ record <b>بشكل فريد</b>. مفيش موظفين ليهم نفس الرقم.' }
  ];
  function Table({ ar }) {
    const [k, setK] = useState(0), p = PARTS[k];
    return html`<figure className="fig"><div className="fig-stage"><div className="icv5-w" dir="ltr"><div className="icv5-chips">${PARTS.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${x.n}</button>`)}</div>
      <div className="icv5-t" style=${{ gridTemplateColumns: '1.15fr 1fr 1.12fr 1.05fr .85fr' }}>${['Employee #', 'Last name', 'First name', 'Hire date', 'Dept. no.'].map((h, c) => html`<div key=${h} className=${'icv5-h' + ((k === 1 && c === 3) || (k === 4 && c === 0) ? ' icv5-mk' : '')}>${h}</div>`)}
        ${MGR.map((r, i) => r.map((v, c) => html`<div key=${i + '-' + c} className=${p.hit(i, c) ? 'icv5-hi' : ''}>${v}</div>`))}</div></div></div>
      <${Cap} en=${p.en} ar=${p.ar} showAr=${ar} /></figure>`;
  }

  /* ── section 3: separate files, or one shared pool; then something fails ── */
  function Approach({ ar }) {
    const [db, setDb] = useState(false), [bad, setBad] = useState(false), P = [['Payroll', 'program'], ['Invoicing', 'program'], ['Inventory', 'control'], ['Management', 'inquiries']], F = ['Payroll', 'Invoicing', 'Inventory'], n = db ? 4 : 3;
    const y = j => 10 + j * 50, dead = j => bad && (db || j === 0), cls = b => 'icv5-ln' + (b ? ' icv5-bad' : '');
    const cap = !db && !bad ? ['<b>Traditional approach</b>: separate data files are created and stored for each application program.', 'الطريقة <b>التقليدية</b>: كل برنامج له data files منفصلة لوحده.']
      : !db ? ['One file failed. It affects <b>only a single program</b>; the others keep working.', 'فيه file واحد عطل. اتأثر <b>برنامج واحد بس</b>، والباقي شغال.']
      : !bad ? ['<b>Database approach</b>: a pool of related data is shared by multiple application programs, through the DBMS (the interface).', 'طريقة الـ <b>database</b>: مجموعة data واحدة مرتبطة، وكذا برنامج بيشاركوا فيها عن طريق الـ DBMS (الـ interface).']
      : ['With a DBMS, a failure can <b>shut down the entire database</b>. That is why recovery is more difficult.', 'مع الـ DBMS العطل ممكن <b>يوقف الـ database كلها</b>. عشان كده الرجوع بعد العطل أصعب.'];
    return html`<figure className="fig"><div className="fig-stage"><div className="icv5-w" dir="ltr"><div className="icv5-chips"><button aria-pressed=${String(!db)} onClick=${() => setDb(false)}>Traditional</button><button aria-pressed=${String(db)} onClick=${() => setDb(true)}>Database</button></div>
      <svg className="icv5-svg" viewBox="0 0 330 210" role="img" aria-label=${db ? 'One database, the DBMS, four programs and the users' : 'Three programs, each with its own data file'}>
        ${!db && F.map((f, j) => html`<g key=${f}><path d=${`M104 ${y(j) + 21}H150`} className=${cls(dead(j))} /><rect x="8" y=${y(j)} width="96" height="42" rx="6" className=${'icv5-bx ' + (dead(j) ? 'icv5-bad' : 'icv5-on')} /><text x="56" y=${y(j) + 18} textAnchor="middle" fontSize="15" fontWeight="700">${f}</text><text x="56" y=${y(j) + 35} textAnchor="middle" fontSize="15" className="icv5-mu">data files</text></g>`)}
        ${db && html`<g><path d="M8 40V170C8 188 74 188 74 170V40" className=${'icv5-bx ' + (bad ? 'icv5-bad' : 'icv5-on')} /><ellipse cx="41" cy="40" rx="33" ry="11" className=${'icv5-bx ' + (bad ? 'icv5-bad' : 'icv5-on')} /><text x="41" y="74" textAnchor="middle" fontSize="15" fontWeight="700">Data</text>${['payroll', 'inventory', 'invoicing', 'other'].map((s, j) => html`<text key=${s} x="41" y=${98 + j * 21} textAnchor="middle" fontSize="15">${s}</text>`)}
          <path d="M74 105H92" className=${cls(bad)} /><rect x="92" y="10" width="46" height="192" rx="6" className="icv5-bx" /><text x="0" y="0" transform="translate(121 105) rotate(-90)" textAnchor="middle" fontSize="16" fontWeight="700">DBMS (interface)</text></g>`}
        ${P.slice(0, n).map((p, j) => html`<g key=${j}>${db && html`<path d=${`M138 ${y(j) + 21}H150`} className=${cls(bad)} />`}<path d=${`M250 ${y(j) + 21}H270`} className=${cls(dead(j))} /><rect x="150" y=${y(j)} width="100" height="42" rx="6" className=${'icv5-bx' + (dead(j) ? ' icv5-bad' : '')} /><text x="200" y=${y(j) + 18} textAnchor="middle" fontSize="15" fontWeight="700">${p[0]}</text><text x="200" y=${y(j) + 35} textAnchor="middle" fontSize="15" className=${dead(j) ? 'icv5-r' : 'icv5-mu'}>${dead(j) ? 'stopped' : p[1]}</text></g>`)}
        <rect x="270" y="10" width="54" height=${n * 50 - 8} rx="6" className="icv5-bx" /><text x="297" y=${n * 25 + 10} textAnchor="middle" fontSize="15" fontWeight="700">Users</text>
      </svg></div></div><${Cap} en=${cap[0]} ar=${cap[1]} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => setBad(!bad)}>${bad ? '↻ Repair it' : db ? 'Break the database' : 'Break one file'}</button></div></figure>`;
  }

  /* ── section 4: the slide's ER diagram, one relationship per step ── */
  function Er({ ar }) {
    const steps = [
      { en: 'A salesperson <b>serves</b> customers. The three-line fork (crow\'s foot) at Customer means <b>many</b> ‡.', ar: 'البياع <b>بيخدم</b> (serves) customers. الشوكة اللي عند الـ Customer اسمها crow\'s foot ومعناها <b>كتير</b> ‡.' },
      { en: 'A customer <b>places</b> orders. The fork is at Orders: one customer can place many orders.', ar: 'الـ customer <b>بيعمل</b> (places) orders. الشوكة عند الـ Orders: واحد ممكن يعمل orders كتير.' },
      { en: 'An order <b>includes</b> line items. The fork is at Line items: many lines on one order.', ar: 'الـ order <b>جواه</b> (includes) line items. الشوكة عند الـ Line items: سطور كتير في order واحد.' },
      { en: 'A product is <b>specified</b> by line items. The fork is at Line items again: one product can be on many lines.', ar: 'كل line item <b>بيحدد</b> (specifies) product. الشوكة برضه عند الـ Line items: الـ product الواحد ممكن يبقى في سطور كتير.' },
      { en: 'An order <b>generates</b> an invoice. <b>No fork</b> here: one order, one invoice.', ar: 'الـ order <b>بيطلع</b> (generates) invoice. هنا <b>مفيش شوكة</b>: كل order له invoice واحدة.' },
      { en: 'The whole diagram: six entities, five relationships, and only Invoice has no fork on its line.', ar: 'الرسمة كاملة: ست entities وخمس علاقات، والخط الوحيد اللي من غير شوكة هو بتاع الـ Invoice.' }
    ];
    const [i, ctl] = useSteps(steps.length, 3800), all = i === 5, on = a => all || a.includes(i);
    const B = (x, y, s, a) => html`<g><rect x=${x} y=${y} width="104" height="40" rx="6" className=${'icv5-bx' + (!all && on(a) ? ' icv5-on' : '')} /><text x=${x + 52} y=${y + 25} textAnchor="middle" fontSize="15" fontWeight="700">${s}</text></g>`;
    const E = (j, d, fork, s, x, y, an) => html`<g className=${pop(i >= j)}><path d=${d} className=${'icv5-ln' + (i === j ? ' icv5-on' : '')} />${fork && html`<path d=${fork} className=${'icv5-ln' + (i === j || all ? ' icv5-on' : '')} />`}<text x=${x} y=${y} textAnchor=${an} fontSize="15" className=${i === j ? 'icv5-k' : 'icv5-mu'}>${s}</text></g>`;
    return html`<figure className="fig"><div className="fig-stage"><svg className="icv5-svg" viewBox="0 0 330 252" role="img" aria-label="ER diagram: Salesperson serves Customer, Customer places Orders, Orders includes Line items, Line items specifies Product, Orders generates Invoice">
      ${E(0, 'M108 26H222', 'M206 26L222 12M206 26L222 40', 'serves', 157, 18, 'middle')}
      ${E(1, 'M274 46V106', 'M274 90L260 106M274 90L288 106', 'places', 264, 78, 'end')}
      ${E(2, 'M222 126H108', 'M124 126L108 112M124 126L108 140', 'includes', 172, 118, 'middle')}
      ${E(3, 'M56 206V146', 'M56 162L42 146M56 162L70 146', 'specifies', 68, 184, 'start')}
      ${E(4, 'M274 146V206', null, 'generates', 264, 184, 'end')}
      ${B(4, 6, 'Salesperson', [0])}${B(222, 6, 'Customer', [0, 1])}${B(222, 106, 'Orders', [1, 2, 4])}${B(4, 106, 'Line items', [2, 3])}${B(4, 206, 'Product', [3])}${B(222, 206, 'Invoice', [4])}
      </svg></div><${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 6: linking, from a project to its manager ── */
  const PRJ = [['155', 'Payroll', '257'], ['498', 'Widgets', '632'], ['226', 'Sales manual', '598']], DEP = [['257', 'Accounting', '005-10-6321'], ['632', 'Manufacturing', '549-77-1001'], ['598', 'Marketing', '098-40-1370']];
  function Follow({ ar }) {
    const [p, setP] = useState(2), pr = PRJ[p], d = DEP.findIndex(x => x[0] === pr[2]), dp = DEP[d], m = MGR.findIndex(x => x[0] === dp[2]), mg = MGR[m], N = s => `<bdi dir="ltr">${s}</bdi>`;
    const steps = [
      { en: `<b>Project table</b>: find ${pr[1]}. Its department number is <b>${pr[2]}</b>.`, ar: `نبدأ من جدول الـ <b>Project</b>: نلاقي ${N(pr[1])}، ورقم القسم بتاعه <b>${pr[2]}</b>.` },
      { en: `<b>Department table</b>: ${pr[2]} is ${dp[1]}. The manager's SSN is <b>${dp[2]}</b>.`, ar: `نروح لجدول الـ <b>Department</b>: القسم ${pr[2]} هو ${dp[1]}، والـ SSN بتاع مديره <b>${N(dp[2])}</b>.` },
      { en: `<b>Manager table</b>: this SSN is <b>${mg[2]} ${mg[1]}</b>, hired <b>${mg[3]}</b>. The common elements linked three tables.`, ar: `في جدول الـ <b>Manager</b>: الرقم ده بتاع <b>${N(mg[2] + ' ' + mg[1])}</b>، واتعين يوم <b>${N(mg[3])}</b>. العناصر المشتركة هي اللي ربطت التلات جداول.` }
    ];
    const [i, ctl] = useSteps(steps.length, 4200);
    const Tb = (name, cols, head, rows, row, marks, at) => html`<p className="icv5-tt">${name}</p><div className="icv5-t" style=${{ gridTemplateColumns: cols }}>${head.map(h => html`<div key=${h} className="icv5-h">${h}</div>`)}${rows.map((r, a) => r.map((v, c) => html`<div key=${a + '-' + c} className=${i >= at && a === row ? (marks.includes(c) ? 'icv5-mk' : 'icv5-hi') : ''}>${v}</div>`))}</div>`;
    return html`<figure className="fig"><div className="fig-stage"><div className="icv5-w icv5-fo" dir="ltr"><div className="icv5-chips">${PRJ.map((x, j) => html`<button key=${j} aria-pressed=${String(j === p)} onClick=${() => { setP(j); ctl.go(0); }}>${x[1]}</button>`)}</div>
      ${Tb('Project', '.7fr 1.3fr 1fr', ['Project', 'Description', 'Dept. no.'], PRJ, p, [2], 0)}${Tb('Department', '52px 1fr 92px', ['Dept.', 'Dept. name', 'Manager SSN'], DEP, d, i >= 1 ? [0, 2] : [0], 1)}${Tb('Manager', '86px 1fr 76px', ['SSN', 'Name', 'Hire date'], MGR.map(r => [r[0], r[2] + ' ' + r[1], r[3]]), m, [0], 2)}</div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 6: selecting drops rows, projecting drops columns ── */
  const YEAR = r => +r[3].slice(6), RULES = [['All rows', () => true], ['Hired after 1980', r => YEAR(r) > 1980], ['Hired before 1990', r => YEAR(r) < 1990], ['Dept. 598', r => r[4] === '598']];
  function Sift({ ar }) {
    const [f, setF] = useState(1), [off, setOff] = useState([0, 2, 4]), keep = MGR.map(RULES[f][1]), rows = keep.filter(Boolean).length, cols = 5 - off.length, pl = (n, w) => n + ' ' + w + (n === 1 ? '' : 's');
    const tap = c => setOff(off.includes(c) ? off.filter(x => x !== c) : cols > 1 ? off.concat(c) : off);
    return html`<figure className="fig"><div className="fig-stage"><div className="icv5-w" dir="ltr"><div className="icv5-chips">${RULES.map((x, j) => html`<button key=${j} aria-pressed=${String(j === f)} onClick=${() => setF(j)}>${x[0]}</button>`)}</div>
      <div className="icv5-t" style=${{ gridTemplateColumns: '1.15fr 1fr 1.12fr 1.05fr .85fr' }}>${['SSN', 'Last name', 'First name', 'Hire date', 'Dept. no.'].map((h, c) => html`<button key=${h} className=${'icv5-h' + (off.includes(c) ? ' icv5-out' : ' icv5-mk')} aria-pressed=${String(!off.includes(c))} onClick=${() => tap(c)}>${h}</button>`)}
        ${MGR.map((r, i) => r.map((v, c) => html`<div key=${i + '-' + c} className=${keep[i] && !off.includes(c) ? 'icv5-hi' : 'icv5-out'}>${v}</div>`))}</div>
      <p className="icv5-sum">Result: ${pl(rows, 'row')}, ${pl(cols, 'column')}</p>
      <p className="icv5-sm">Selecting took out ${pl(3 - rows, 'row')}. Projecting took out ${pl(5 - cols, 'column')}.</p></div></div>
      <${Cap} en="The Manager table. The buttons above <b>select</b> (eliminate rows). Tap a column name to <b>project</b> (eliminate or bring back a column)." ar="ده جدول الـ Manager. الزراير اللي فوق بتعمل <b>selecting</b> (بتشيل صفوف). واضغط على اسم عمود عشان تعمل <b>projecting</b> (تشيله أو ترجّعه)." showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => { setF(0); setOff([]); }}>↻ Whole table</button></div></figure>`;
  }

  /* ── section 9: the logical and the physical access path ── */
  function Access({ ar }) {
    const steps = [
      { en: 'An application program needs data. It does <b>not</b> go to the storage device directly.', ar: 'فيه برنامج محتاج data. هو <b>مش</b> بيروح للـ storage device بنفسه.' },
      { en: '<b>Logical access path (LAP)</b>: the program requests the data through the DBMS. Management inquiries and other software use this path too.', ar: 'الـ <b>LAP</b> أو Logical access path: البرنامج بيطلب الـ data من الـ DBMS. واستفسارات الإدارة والـ software التاني بيستخدموا نفس الطريق.' },
      { en: '<b>Physical access path (PAP)</b>: the DBMS goes to the data on the storage device.', ar: 'الـ <b>PAP</b> أو Physical access path: الـ DBMS هو اللي بيوصل للـ data على الـ storage device.' },
      { en: 'The data comes back the same way, and the program can use it.', ar: 'وبعدها الـ data بترجع من نفس الطريق، والبرنامج يستخدمها.' }
    ];
    const [i, ctl] = useSteps(steps.length, 3800), A = [['Management', 'inquiries'], ['Other', 'software'], ['Application', 'programs']];
    const l1 = i === 1 || i === 3, l2 = i === 2 || i === 3;
    return html`<figure className="fig"><div className="fig-stage"><svg className="icv5-svg" viewBox="0 0 330 206" role="img" aria-label="Programs ask the DBMS through the logical access path; the DBMS reaches the storage device through the physical access path">
      ${A.map((a, j) => { const y = 6 + j * 56, on = j === 2; return html`<g key=${j}><path d=${`M104 ${y + 23}L146 87`} className=${'icv5-ln' + (l1 && on ? ' icv5-on' : '')} /><rect x="4" y=${y} width="100" height="46" rx="6" className=${'icv5-bx' + (on && (i === 0 || i === 3) ? ' icv5-on' : '')} /><text x="54" y=${y + 20} textAnchor="middle" fontSize="15" fontWeight="700">${a[0]}</text><text x="54" y=${y + 37} textAnchor="middle" fontSize="15">${a[1]}</text></g>`; })}
      <path d="M206 87H254" className=${'icv5-ln' + (l2 ? ' icv5-on' : '')} />${i === 1 && Head(146, 87, -141, true)}${i === 2 && Head(254, 87, -90, true)}${i === 3 && html`<g>${Head(206, 87, 90, true)}${Head(104, 141, 38, true)}</g>`}
      <rect x="146" y="56" width="60" height="62" rx="7" className=${'icv5-bx' + (l1 || l2 ? ' icv5-on' : '')} /><text x="176" y="92" textAnchor="middle" fontSize="16" fontWeight="700">DBMS</text>
      <path d="M256 60V116C256 130 326 130 326 116V60" className=${'icv5-bx' + (l2 ? ' icv5-on' : '')} /><ellipse cx="291" cy="60" rx="35" ry="10" className=${'icv5-bx' + (l2 ? ' icv5-on' : '')} /><text x="291" y="91" textAnchor="middle" fontSize="15" fontWeight="700">Data on</text><text x="291" y="110" textAnchor="middle" fontSize="15">storage</text>
      <text x="125" y="196" textAnchor="middle" fontSize="16" className=${l1 ? 'icv5-k' : 'icv5-mu'}>LAP (logical)</text><text x="258" y="196" textAnchor="middle" fontSize="16" className=${l2 ? 'icv5-k' : 'icv5-mu'}>PAP (physical)</text>
      <path d="M125 180V126" className="icv5-ln" strokeDasharray="3 4" /><path d="M231 180V94" className="icv5-ln" strokeDasharray="3 4" /></svg></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 9: the problem that concurrency control avoids (the example is ours) ‡ ── */
  function Clash({ ar }) {
    const steps = [
      { v: 10, a: 'reads 10', b: 'reads 10', na: 1, nb: 1, en: '<b>Without control.</b> 10 pieces are in stock. Two sellers read the same record at the same time.', ar: '<b>من غير control.</b> عندنا 10 قطع في المخزن، واتنين بياعين قروا نفس الـ record في نفس اللحظة.' },
      { v: 7, a: 'sells 3, writes 7', b: 'still thinks it is 10', na: 1, en: 'Seller 1 sells 3 and writes 10 − 3 = <b>7</b>.', ar: 'الأول باع 3 وكتب الباقي:<span class="ltr">10 − 3 = <b>7</b></span>' },
      { v: 8, bad: 1, a: 'finished', b: 'sells 2, writes 8', nb: 1, en: 'Seller 2 sells 2 and writes 10 − 2 = <b>8</b>. The first sale is lost: the right number is <b>5</b>.', ar: 'التانية باعت 2 وكتبت الباقي:<span class="ltr">10 − 2 = <b>8</b></span>فضاعت البيعة الأولى. الرقم الصح <b>5</b>.' },
      { v: 10, a: 'opens the record', b: 'must wait', na: 1, wb: 1, en: '<b>With concurrency control.</b> One user changes the record, the other one waits.', ar: '<b>مع الـ concurrency control.</b> واحد بس بيعدل الـ record، والتاني بيستنى.' },
      { v: 7, a: 'sells 3, writes 7', b: 'now reads 7', na: 1, nb: 1, en: 'Seller 1 writes <b>7</b>. Only now seller 2 reads the record and sees 7.', ar: 'الأول كتب <b>7</b>. ودلوقتي بس التانية قرت الـ record، فشافت 7.' },
      { v: 5, a: 'finished', b: 'sells 2, writes 5', nb: 1, en: 'Seller 2 writes 7 − 2 = <b>5</b>. Both sales are counted.', ar: 'التانية كتبت الباقي:<span class="ltr">7 − 2 = <b>5</b></span>والبيعتين اتحسبوا.' }
    ];
    const [i, ctl] = useSteps(steps.length, 3800), s = steps[i];
    return html`<figure className="fig"><div className="fig-stage"><div className="icv5-w" dir="ltr"><p className="icv5-tt" style=${{ textAlign: 'center' }}>${i < 3 ? 'Without concurrency control' : 'With concurrency control'} ‡</p>
      <div className="icv5-us"><div className=${s.na ? 'icv5-now' : ''}><b>Seller 1</b>${s.a}</div><div className=${s.nb ? 'icv5-now' : s.wb ? 'icv5-wait' : ''}><b>Seller 2</b>${s.b}</div></div>
      <div className=${'icv5-rec' + (s.bad ? ' icv5-bad' : '')}>Record: pieces in stock<b>${s.v}</b>${s.bad ? 'wrong, it should be 5' : i === 5 ? 'correct' : 'the same record'}</div></div></div>
      <${Cap} ...${s} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 11: the six elements of a data warehouse, with three small rows of our own ── */
  function Warehouse({ ar }) {
    const steps = [
      { en: '<b>Sources</b>: relational databases, flat files, spreadsheets. The three small rows are our own example.', ar: 'أول حاجة <b>المصادر</b>: relational databases و flat files و spreadsheets. والتلات صفوف الصغيرين مثال من عندنا.' },
      { en: '<b>Data extraction process</b>: the data is taken out of the sources.', ar: 'بعدها الـ <b>data extraction</b>: بنسحب الـ data من المصادر.' },
      { en: '<b>Data cleanup process</b>: inconsistencies are found and fixed. The repeated sale is removed.', ar: 'بعدها الـ <b>data cleanup</b>: بندوّر على التناقضات ونصلحها. البيعة المتكررة اتشالت.' },
      { en: '<b>Data warehouse</b>: only now is the data stored. Cleanup comes <b>before</b> it.', ar: 'دلوقتي بس الـ data بتتخزن في الـ <b>data warehouse</b>. يعني التنضيف <b>قبل</b> التخزين.' },
      { en: '<b>Query and analysis tools</b> work on the stored data.', ar: 'أدوات الاستعلام والتحليل (<b>query and analysis tools</b>) بتشتغل على اللي اتخزن.' },
      { en: '<b>End-user access</b>: the manager gets the answer and decides.', ar: 'آخر حاجة الـ <b>end-user access</b>: المدير بيوصله الجواب ويقرر.' }
    ];
    const [i, ctl] = useSteps(steps.length, 3400), three = d => `Sale 71 Cairo 500 · Sale 72 Giza 300 · ${d ? '<s>Sale 71 cairo 500</s>' : 'Sale 71 cairo 500'}`;
    const R = [['Sources', 'Relational database: Sale 71 Cairo 500<br>Flat file: Sale 72 Giza 300<br>Spreadsheet: Sale 71 cairo 500'], ['Data extraction process', three(false)], ['Data cleanup process', three(true)], ['Data warehouse', 'Sale 71 Cairo 500 · Sale 72 Giza 300'], ['Query and analysis tools', 'Total sales = 500 + 300 = 800'], ['End-user access', 'Report for the manager: 800']];
    return html`<figure className="fig"><div className="fig-stage"><div className="icv5-w" dir="ltr"><div className="icv5-pipe">${R.map((r, j) => html`<div key=${j} className=${(j <= i ? 'icv5-seen' : '') + (j === i ? ' icv5-now' : '')}><i className="icv5-n">${j + 1}</i><span><b>${r[0]}</b>${j === i ? T(r[1]) : j === 0 ? 'databases, flat files, spreadsheets' : null}</span></div>`)}</div></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 12: the same sales from three perspectives (our own numbers) ‡ ── */
  const SALE = [['Cairo', 'January', 'Pens', 20], ['Cairo', 'January', 'Books', 30], ['Cairo', 'February', 'Pens', 10], ['Cairo', 'February', 'Books', 20], ['Giza', 'January', 'Pens', 15], ['Giza', 'January', 'Books', 5], ['Giza', 'February', 'Pens', 10], ['Giza', 'February', 'Books', 15]];
  const WAY = [['By region', 'Which region sells more?', 'أنهي منطقة بتبيع أكتر؟'], ['By month', 'Which month was better?', 'أنهي شهر كان أحسن؟'], ['By product', 'Which product sells more?', 'أنهي منتج بيتباع أكتر؟']];
  function Olap({ ar }) {
    const [w, setW] = useState(0), sums = {}; SALE.forEach(r => { sums[r[w]] = (sums[r[w]] || 0) + r[3]; }); const tot = SALE.reduce((s, r) => s + r[3], 0), best = Object.keys(sums).sort((a, b) => sums[b] - sums[a])[0];
    return html`<figure className="fig"><div className="fig-stage"><div className="icv5-w" dir="ltr"><div className="icv5-chips">${WAY.map((x, j) => html`<button key=${j} aria-pressed=${String(j === w)} onClick=${() => setW(j)}>${x[0]}</button>`)}</div>
      <div className="icv5-ol">${Object.entries(sums).map(([n, v], j) => html`<div key=${j}>${n}<span><i style=${{ width: v / tot * 100 + '%' }}></i></span>${v}</div>`)}</div><p className="icv5-sum">Total is always ${tot}</p></div></div>
      <${Cap} en=${`You ask: <b>${WAY[w][1]}</b> The answer: ${best} (${sums[best]} of ${tot}). The same sales, seen from a different perspective. (Our own numbers ‡)`} ar=${`انت بتسأل: <b>${WAY[w][2]}</b> والجواب: <bdi dir="ltr">${best} (${sums[best]} of ${tot})</bdi>. المبيعات هي هي، بس بنبص عليها من زاوية تانية. (أرقام من عندنا ‡)`} showAr=${ar} /></figure>`;
  }

  Object.assign(window.FIGS = window.FIGS || {}, { 'ic-levels': Levels, 'ic-table': Table, 'ic-approach': Approach, 'ic-er': Er, 'ic-follow': Follow, 'ic-sift': Sift, 'ic-access': Access, 'ic-clash': Clash, 'ic-warehouse': Warehouse, 'ic-olap': Olap });
})();

/* ── part L6 ── */
/* ── part L6 ── */
// Introduction to Computer Science visuals, Lecture 6 (Networks and the Internet): the five components, the three data flows, connections and transmissions, counting the links of a mesh,
// cutting the cables of the four topologies, Figure 1.12 piece by piece, PAN to WAN with their speeds, hub against switch, the levels of ISPs, and a URL taken apart. All of it comes from the lecture's notes.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar, calm } = window.FIGKIT;
  const CSS = `
.icv6-svg{ display:block; width:100%; height:auto; max-width:460px !important; margin:0 auto; }
.icv6-svg text{ fill:var(--ink); font-family:var(--body); font-size:15px; }
.icv6-svg text.icv6-mu{ fill:var(--graphite); } .icv6-svg text.icv6-k{ fill:var(--fig-k); font-weight:700; } .icv6-svg text.icv6-r{ fill:var(--pen); font-weight:700; } .icv6-svg text.icv6-ok{ fill:var(--ok); font-weight:700; }
.icv6-bx{ fill:var(--paper); stroke:var(--graphite); stroke-width:1.5; transition:fill .35s, stroke .35s; }
.icv6-bx.icv6-on{ fill:color-mix(in srgb, var(--fig-k) 22%, var(--paper)); stroke:var(--fig-k); stroke-width:2.6; }
.icv6-bx.icv6-go{ fill:color-mix(in srgb, var(--ok) 20%, var(--paper)); stroke:var(--ok); stroke-width:2.4; }
.icv6-bx.icv6-no{ fill:color-mix(in srgb, var(--pen) 16%, var(--paper)); stroke:var(--pen); stroke-width:2.4; }
.icv6-ln{ fill:none; stroke:var(--graphite); stroke-width:2; transition:stroke .35s; } .icv6-ln.icv6-on{ stroke:var(--fig-k); stroke-width:3.2; } .icv6-ln.icv6-go{ stroke:var(--ok); stroke-width:3.2; } .icv6-ln.icv6-no{ stroke:var(--pen); stroke-width:2.6; stroke-dasharray:4 6; }
.icv6-dash{ stroke-dasharray:3 5; }
.icv6-dot{ fill:var(--pen); }
.icv6-hit{ stroke:transparent; stroke-width:16; fill:none; cursor:pointer; pointer-events:stroke; } .icv6-press{ cursor:pointer; }
.icv6-hit:focus-visible{ outline:none; stroke:color-mix(in srgb, var(--fig-k) 35%, transparent); }
.icv6-dim{ opacity:.32; transition:opacity .35s; } .icv6-full{ opacity:1; transition:opacity .35s; }
.icv6-w{ max-width:460px; margin:0 auto; color:var(--ink); }
.icv6-tabs{ display:grid; gap:6px; margin:0 0 8px; } .icv6-tabs button{ font:700 .84rem/1.2 var(--body); min-height:38px; min-width:0; padding:4px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.icv6-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.icv6-sum{ margin:6px 0 0; text-align:center; font-weight:700; font-size:.95rem; line-height:1.35; } .icv6-sum.icv6-bad{ color:var(--pen); } .icv6-sum.icv6-good{ color:var(--ok); }
.icv6-rg{ display:grid; grid-template-columns:1fr auto; gap:2px 10px; align-items:center; margin:8px 0 0; font-size:.9rem; line-height:1.3; }
.icv6-rg input{ grid-column:1 / -1; width:100%; margin:0; min-height:28px; accent-color:var(--fig-s); }
.icv6-tb{ display:grid; border:1px solid var(--line); border-radius:9px; overflow:hidden; background:var(--paper); margin-top:8px; }
.icv6-tb > span{ padding:4px 8px; font-size:.86rem; line-height:1.35; border-top:1px solid var(--line); min-width:0; overflow-wrap:anywhere; }
.icv6-tb > span.icv6-h{ border-top:0; font-weight:700; background:var(--paper-2); } .icv6-tb > span.icv6-b{ font-weight:700; color:var(--fig-k); }
.icv6-sp{ display:grid; gap:5px; margin-top:8px; } .icv6-sp > div{ display:grid; grid-template-columns:40px minmax(0,1fr); gap:8px; align-items:center; font-weight:700; font-size:.84rem; }
.icv6-sp i{ position:relative; display:block; height:14px; border-radius:4px; background:var(--paper-2); border:1px solid var(--line); } .icv6-sp i::before{ content:""; position:absolute; top:0; bottom:0; left:var(--a); width:var(--b); border-radius:3px; background:var(--graphite); opacity:.5; }
.icv6-sp > div.icv6-on{ color:var(--fig-k); } .icv6-sp > div.icv6-on i::before{ background:var(--fig-k); opacity:1; }
.icv6-sp p{ margin:0 0 0 48px; display:flex; justify-content:space-between; font-size:.76rem; line-height:1.2; color:var(--graphite); }
.icv6-in{ display:block; width:100%; box-sizing:border-box; font:600 16px/1.3 var(--mono); padding:8px 9px; border:1.5px solid var(--fig-k); border-radius:8px; background:var(--paper); color:var(--ink); }
.icv6-url{ margin:8px 0 0; font:600 .95rem/2 var(--mono); overflow-wrap:anywhere; word-break:break-all; } .icv6-url b{ font-weight:700; padding:2px 1px; border-bottom:3px solid var(--fig-k); } .icv6-url b:nth-of-type(even){ border-color:var(--pen); } .icv6-url span{ color:var(--graphite); }
@media (prefers-reduced-motion: reduce){ .icv6-bx, .icv6-ln, .icv6-dim, .icv6-full{ transition:none; } }
`;
  if (!document.getElementById('icv6-css')) { const s = document.createElement('style'); s.id = 'icv6-css'; s.textContent = CSS; document.head.appendChild(s); }
  const F = {}, L = s => `<span class="ltr">${s}</span>`;
  // one computer: a screen on a foot, with a short label on the screen; st = '' | 'on' | 'go' | 'no'
  const PC = ({ x, y, l, st }) => html`<g transform=${`translate(${x} ${y})`}><path d="M0 11V17M-9 17H9" className="icv6-ln" /><rect x="-16" y="-12" width="32" height="23" rx="4" className=${'icv6-bx' + (st ? ' icv6-' + st : '')} />${l != null && html`<text y="5" textAnchor="middle" fontWeight="700">${l}</text>`}</g>`;
  const Bx = ({ x, y, w, h, l, st }) => html`<g><rect x=${x - w / 2} y=${y - h / 2} width=${w} height=${h} rx="6" className=${'icv6-bx' + (st ? ' icv6-' + st : '')} /><text x=${x} y=${y + 5} textAnchor="middle" fontWeight="600">${l}</text></g>`;
  // a dot of data that keeps moving along a path (left out when the reader asked for less motion)
  const Dot = ({ d, dur = 1.8, begin = 0 }) => calm() ? null : html`<circle r="5" className="icv6-dot"><animateMotion path=${d} dur=${dur + 's'} begin=${begin + 's'} repeatCount="indefinite" /></circle>`;
  const Tip = ({ x, y, r, st }) => html`<path d="M-7 -6L0 0L-7 6" transform=${`translate(${x} ${y}) rotate(${r})`} className=${'icv6-ln icv6-' + (st || 'on')} strokeLinejoin="round" strokeLinecap="round" />`;
  const Tabs = ({ list, v, set, cols }) => html`<div className="icv6-tabs" dir="ltr" style=${{ gridTemplateColumns: `repeat(${cols || list.length}, minmax(0, 1fr))` }}>${list.map((t, j) => html`<button key=${t} aria-pressed=${String(v === j)} onClick=${() => set(j)}>${t}</button>`)}</div>`;
  const Reset = ({ go }) => html`<div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${go}>↻ Reset</button></div>`;

  /* ── section 0: Figure 1.1, the five components ── */
  F['ic-five'] = function Five({ ar }) {
    const steps = [
      { en: '<b>(1) Message</b>: the data to be sent ‡.', ar: 'المكون الأول هو الـ <b>message</b>: الـ data اللي هنبعتها ‡.' },
      { en: '<b>(2) Sender</b>: the device that sends the message ‡.', ar: 'المكون التاني هو الـ <b>sender</b>: الجهاز اللي بيبعت ‡.' },
      { en: '<b>(3) Receiver</b>: the device that gets the message ‡.', ar: 'المكون التالت هو الـ <b>receiver</b>: الجهاز اللي بيستقبل ‡.' },
      { en: '<b>(4) Medium</b>: the physical path between them ‡, such as a wire cable.', ar: 'المكون الرابع هو الـ <b>medium</b>: الطريق المادي بين الاتنين ‡، زي السلك.' },
      { en: '<b>(5) Protocol</b>: the set of rules. The <b>same</b> list, Rule 1 to Rule n, stands at both sides.', ar: 'المكون الخامس هو الـ <b>protocol</b>: مجموعة القواعد. <b>نفس</b> القايمة موجودة عند الطرفين.' },
      { en: 'All five together: message, sender, receiver, medium, protocol.', ar: 'الخمسة مع بعض: رسالة، ومرسل، ومستقبل، ووسط، و protocol.' }
    ];
    const [i, ctl] = useSteps(steps.length, 2800), on = k => i === k || i === 5, st = k => on(k) ? 'on' : '', tx = k => on(k) ? 'icv6-k' : '';
    const rules = x => html`<g><rect x=${x} y="6" width="82" height="88" rx="7" className=${'icv6-bx' + (on(4) ? ' icv6-on' : '')} />${['Rule 1', 'Rule 2', '...', 'Rule n'].map((r, j) => html`<text key=${r} x=${x + 41} y=${26 + j * 20 - (j === 2 ? 4 : 0)} textAnchor="middle">${r}</text>`)}</g>`;
    return html`<figure className="fig"><div className="fig-stage"><svg className="icv6-svg" viewBox="0 0 330 186" role="img" aria-label="Figure 1.1: a sender and a receiver joined by a medium; a message travels on it and both sides follow the same rules, the protocol">
      ${rules(6)}${rules(242)}<path d="M92 50H238" className=${'icv6-ln icv6-dash' + (on(4) ? ' icv6-on' : '')} /><text x="165" y="40" textAnchor="middle" className=${tx(4)}>Protocol</text>
      <path d="M63 128H267" className=${'icv6-ln' + (on(3) ? ' icv6-on' : '')} /><text x="165" y="172" textAnchor="middle" className=${tx(3)}>Medium</text>
      <${PC} x=${47} y=${128} st=${st(1)} /><text x="47" y="172" textAnchor="middle" className=${tx(1)}>Sender</text>
      <${PC} x=${283} y=${128} st=${st(2)} /><text x="283" y="172" textAnchor="middle" className=${tx(2)}>Receiver</text>
      <${Bx} x=${165} y=${128} w=${82} h=${28} l="Message" st=${st(0)} /><${Tip} x=${232} y=${128} r=${0} st=${on(0) || on(3) ? 'on' : ''} />
      ${i === 5 && html`<${Dot} d="M66 128H264" dur=${2.2} />`}</svg></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  };

  /* ── section 1: Figure 1.2, the direction of the data ── */
  F['ic-duplex'] = function Duplex({ ar }) {
    const steps = [
      { t: 'Simplex', l: ['Mainframe', 'Monitor'], a: 1, b: 0, n: 'one direction only', en: '<b>Simplex</b>: one direction only. The mainframe sends, the monitor never sends back.', ar: 'الـ <b>simplex</b>: اتجاه واحد بس. الـ mainframe بيبعت، والـ monitor عمره ما بيرد.' },
      { t: 'Half-duplex', l: ['Station', 'Station'], a: 1, b: 0, n: 'at time 1', en: '<b>Half-duplex, time 1</b>: the left station sends and the right one waits.', ar: 'الـ <b>half-duplex</b> في الوقت الأول: الشمال بيبعت واليمين مستني.' },
      { t: 'Half-duplex', l: ['Station', 'Station'], a: 0, b: 1, n: 'at time 2', en: '<b>Half-duplex, time 2</b>: now the right station sends. Both can send, but <b>not at the same time</b>, as with a walkie-talkie ‡.', ar: 'وفي الوقت التاني اليمين هو اللي بيبعت. الاتنين يقدروا يبعتوا، بس <b>مش في نفس الوقت</b>، زي اللاسلكي ‡.' },
      { t: 'Full-duplex', l: ['Station', 'Station'], a: 1, b: 1, n: 'all the time', en: '<b>Full-duplex</b>: both send and receive <b>at the same time</b>, as in a telephone call ‡.', ar: 'الـ <b>full-duplex</b>: الاتنين بيبعتوا ويستقبلوا <b>في نفس الوقت</b>، زي مكالمة التليفون ‡.' }
    ];
    const [i, ctl] = useSteps(steps.length, 3600), s = steps[i];
    return html`<figure className="fig"><div className="fig-stage"><svg className="icv6-svg" viewBox="0 0 330 138" role="img" aria-label=${s.t + ', ' + s.n}>
      <text x="165" y="20" textAnchor="middle" className="icv6-k" style=${{ fontSize: '18px' }}>${s.t}</text>
      <${Bx} x=${46} y=${76} w=${86} h=${56} l=${s.l[0]} st=${s.a ? 'on' : ''} /><${Bx} x=${284} y=${76} w=${86} h=${56} l=${s.l[1]} st=${s.b ? 'on' : ''} />
      ${!!s.a && html`<g key=${'a' + i}><path d="M96 64H234" className="icv6-ln icv6-on" /><${Tip} x=${235} y=${64} r=${0} /><${Dot} d="M96 64H228" /></g>`}
      ${!!s.b && html`<g key=${'b' + i}><path d="M96 88H234" className="icv6-ln icv6-on" /><${Tip} x=${95} y=${88} r=${180} /><${Dot} d="M234 88H102" begin=${s.a ? .5 : 0} /></g>`}
      <text x="165" y="126" textAnchor="middle" className="icv6-mu">${'data: ' + s.n}</text></svg></div>
      <${Cap} en=${s.en} ar=${s.ar} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  };

  /* ── section 3: Figure 1.3 and the three types of transmission ── */
  F['ic-cast'] = function Cast({ ar }) {
    const steps = [
      { t: 'Point-to-point', to: [0], n: 1, en: '<b>Point-to-point</b>: a single transmitter and receiver. One link joins exactly two stations.', ar: 'الـ <b>point-to-point</b>: مرسل واحد ومستقبل واحد. الـ link بين محطتين بس.' },
      { t: 'Multipoint', to: [0, 1, 2], n: 3, en: '<b>Multipoint</b>: multiple recipients of a single transmission. The mainframe and three stations share one link.', ar: 'الـ <b>multipoint</b>: إرسال واحد وكذا مستقبل. الـ mainframe وتلات محطات على نفس الـ link.' },
      { t: 'Unicast ‡', to: [1], n: 4, en: '<b>Unicast</b> ‡: one sender to <b>one</b> receiver.', ar: 'الـ <b>unicast</b> ‡: من مرسل واحد لجهاز <b>واحد</b>.' },
      { t: 'Multicast ‡', to: [0, 3], n: 4, en: '<b>Multicast</b> ‡: one sender to a <b>chosen group</b>.', ar: 'الـ <b>multicast</b> ‡: من مرسل واحد <b>لمجموعة مختارة</b>.' },
      { t: 'Broadcast ‡', to: [0, 1, 2, 3], n: 4, en: '<b>Broadcast</b> ‡: one sender to <b>all</b> the devices.', ar: 'الـ <b>broadcast</b> ‡: من مرسل واحد <b>لكل</b> الأجهزة.' }
    ];
    const [i, ctl] = useSteps(steps.length, 3400), s = steps[i], ys = s.n === 1 ? [106] : s.n === 3 ? [58, 106, 154] : [46, 86, 126, 166];
    return html`<figure className="fig"><div className="fig-stage"><svg className="icv6-svg" viewBox="0 0 330 190" role="img" aria-label=${s.t}>
      <text x="10" y="20" className="icv6-k" style=${{ fontSize: '18px' }}>${s.t}</text>
      <path d=${'M96 106H170' + (s.n > 1 ? 'V' + ys[0] + 'V' + ys[s.n - 1] : '')} className="icv6-ln" />
      ${ys.map((y, j) => { const on = s.to.includes(j); return html`<g key=${i + '-' + j}><path d=${`M170 ${y}H268`} className=${'icv6-ln' + (on ? ' icv6-go' : '')} />${on && html`<g><${Tip} x=${264} y=${y} r=${0} st="go" /><${Dot} d=${`M96 106H170V${y}H256`} /></g>`}<${PC} x=${290} y=${y} st=${on ? 'go' : ''} /></g>`; })}
      <${Bx} x=${50} y=${106} w=${92} h=${44} l=${i === 1 ? 'Mainframe' : i === 0 ? 'Station' : 'Sender'} st="on" />
      <text x="10" y="178" className="icv6-mu">${s.to.length + (s.to.length === 1 ? ' receiver' : ' receivers')}</text></svg></div>
      <${Cap} en=${s.en} ar=${s.ar} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  };

  /* ── section 4: how many links and ports? mesh against star ── */
  const ringPt = (n, cx, cy, r) => Array.from({ length: n }, (_, j) => { const a = -Math.PI / 2 + j * 2 * Math.PI / n; return [+(cx + r * Math.cos(a)).toFixed(1), +(cy + r * Math.sin(a)).toFixed(1)]; });
  F['ic-mesh-count'] = function MeshCount({ ar }) {
    const [n, setN] = useState(5), M = ringPt(n, 82, 106, 64), S = ringPt(n, 248, 106, 64), links = n * (n - 1) / 2, E = [];
    M.forEach((p, a) => M.forEach((q, b) => { if (a < b) E.push([p, q, a, b]); }));
    const dot = (p, k, on) => html`<circle key=${k} cx=${p[0]} cy=${p[1]} r="11" className=${'icv6-bx' + (on ? ' icv6-on' : '')} />`;
    return html`<figure className="fig"><div className="fig-stage"><div className="icv6-w" dir="ltr"><svg className="icv6-svg" viewBox="0 0 330 186" role="img" aria-label=${`${n} devices: the mesh has ${links} links, the star has ${n}`}>
        <text x="82" y="18" textAnchor="middle" className="icv6-k">Mesh</text><text x="248" y="18" textAnchor="middle" className="icv6-k">Star</text>
        ${E.map(([p, q, a, b]) => html`<path key=${a + '-' + b} d=${`M${p[0]} ${p[1]}L${q[0]} ${q[1]}`} className=${'icv6-ln' + (a === 0 ? ' icv6-on' : '')} />`)}${M.map((p, j) => dot(p, j, j === 0))}
        ${S.map((p, j) => html`<path key=${j} d=${`M248 106L${p[0]} ${p[1]}`} className=${'icv6-ln' + (j === 0 ? ' icv6-on' : '')} />`)}<${Bx} x=${248} y=${106} w=${44} h=${26} l="Hub" />${S.map((p, j) => dot(p, j, j === 0))}</svg>
      <div className="icv6-tb" style=${{ gridTemplateColumns: '1.25fr 1.4fr 1fr' }}><span className="icv6-h">${n} devices</span><span className="icv6-h">Mesh</span><span className="icv6-h">Star</span>
        <span>Links ‡</span><span className="icv6-b">${n} × ${n - 1} / 2 = ${links}</span><span className="icv6-b">${n}</span><span>Ports in each device ‡</span><span className="icv6-b">${n} − 1 = ${n - 1}</span><span className="icv6-b">1</span></div>
      <label className="icv6-rg"><span>Number of devices n</span><b>${n}</b><input type="range" min="2" max="8" step="1" value=${n} onInput=${e => setN(+e.target.value)} onChange=${() => {}} aria-label="Number of devices" /></label></div></div>
      <${Cap} en=${(n === 5 ? 'Five devices, as in Figure 1.5. ' : '') + 'In a mesh the coloured device has a link to every other device. Every link joins <b>two</b> devices, so n(n − 1) counts each one twice: divide by 2 ‡. This is the "great amount of cabling".'}
        ar=${(n === 5 ? 'خمس أجهزة زي رسمة المحاضرة. ' : '') + 'في الـ mesh الجهاز الملوّن ليه link مع كل جهاز تاني. وكل link بين <b>جهازين</b>، فبيتعدّ مرتين، وعشان كده بنقسم على 2 ‡. هي دي الكابلات الكتير.'} showAr=${ar} />
      <${Reset} go=${() => setN(5)} /></figure>`;
  };

  /* ── section 5: cut something and see who is still connected ── */
  const MP = ringPt(5, 165, 112, 84), ME = []; MP.forEach((p, a) => MP.forEach((q, b) => { if (a < b) ME.push([a, b]); }));
  const SP = [[56, 44], [274, 44], [56, 172], [274, 172]];
  const RS = [[125, 22, 125, 62], [205, 22, 205, 62], [300, 108, 260, 108], [205, 192, 205, 156], [125, 192, 125, 156], [30, 108, 70, 108]];
  const RE = ['M125 62H205', 'M205 62H248Q260 62 260 74V108', 'M260 108V144Q260 156 248 156H205', 'M205 156H125', 'M125 156H82Q70 156 70 144V108', 'M70 108V74Q70 62 82 62H125'];
  const BE = ['M80 146H165', 'M165 146H250', 'M30 146H80', 'M250 146H300'];
  const TP = [
    { t: 'Mesh', n: 5, e: ME.map(([a, b]) => `M${MP[a]}L${MP[b]}`), first: [2, 1, 3, 0], b: 'Cut a link' },
    { t: 'Star', n: 4, e: SP.map(([x, y]) => `M165 108L${x} ${y}`), first: [1, 2, 3, 0], b: 'Cut a link' },
    { t: 'Bus', n: 3, e: BE, first: [0], b: 'Cut the cable' },
    { t: 'Ring', n: 6, e: RE, first: [1], b: 'Break the ring' }
  ];
  const alive = (k, cut, hub) => {
    if (k === 1) { const l = [0, 1, 2, 3].filter(j => !hub && !cut.includes(j)); return l.length > 1 ? l : []; }
    if (k > 1) return cut.length ? [] : Array.from({ length: TP[k].n }, (_, j) => j);
    let best = []; for (let s = 0; s < 5; s++) { const seen = [s]; for (let q = 0; q < seen.length; q++) ME.forEach(([a, b], j) => { if (cut.includes(j)) return; const o = a === seen[q] ? b : b === seen[q] ? a : -1; if (o >= 0 && !seen.includes(o)) seen.push(o); }); if (seen.length > best.length) best = seen; }
    return best.length > 1 ? best : [];
  };
  F['ic-cut'] = function Cut({ ar }) {
    const [k, setK] = useState(0), [cut, setCut] = useState([]), [hub, setHub] = useState(false), tp = TP[k], ok = alive(k, cut, hub), any = cut.length > 0 || hub;
    const go = j => { setK(j); setCut([]); setHub(false); }, chop = j => setCut(c => c.includes(j) ? c.filter(x => x !== j) : c.concat(j)), next = tp.first.concat(tp.e.map((_, j) => j)).find(j => !cut.includes(j));
    const st = j => !any ? '' : ok.includes(j) ? 'go' : 'no', num = j => j + 1;
    const cap = [
      any ? (ok.length === 5 ? ['<b>Mesh is robust:</b> a link is cut, and the data goes another way ‡. Cut more links.', 'الـ <b>mesh قوية (robust)</b>: فيه link اتقطع، والـ data راحت من طريق تاني ‡. اقطع كمان.'] : ['You had to cut <b>at least 4 links</b> before any station was cut off ‡. One cut never does it.', 'عشان محطة تتعزل لازم تقطع <b>4 links على الأقل</b> ‡. قطع واحد عمره ما يعملها.']) : ['<b>Mesh</b>: every device has a link to every other device. Tap a link to cut it.', 'الـ <b>mesh</b>: كل جهاز ليه link مع كل جهاز تاني. اضغط على link عشان تقطعه.'],
      hub ? ['<b>The hub is down, so the whole system is dead.</b> This is the weak point of the star.', 'الـ <b>hub وقع، فالنظام كله مات</b>. هي دي نقطة ضعف الـ star.'] : cut.length ? ['<b>If one link fails, only that link is affected.</b> The others still work through the hub.', 'لو link واحد وقع، <b>هو بس اللي بيتأثر</b>. والباقي شغال عن طريق الـ hub.'] : ['<b>Star</b>: every station has its own link to the central hub. Tap a link, then the hub.', 'الـ <b>star</b>: كل محطة ليها link لوحدها للـ hub. اضغط على link، وبعدين على الـ hub.'],
      any ? ['<b>A fault or break in the bus cable stops all transmission.</b> Not only the nearest station.', 'أي <b>عطل أو قطع في الكابل الرئيسي بيوقف الإرسال كله</b>. مش أقرب محطة بس.'] : ['<b>Bus</b>: all stations share one main cable, each through a drop line and a tap. Tap the cable to cut it.', 'الـ <b>bus</b>: كل المحطات على كابل رئيسي واحد، وكل محطة ليها drop line و tap. اضغط على الكابل.'],
      any ? ['<b>A break in the ring can disable the entire network</b>: traffic moves in one direction only.', 'أي <b>قطع في الـ ring ممكن يوقف الشبكة كلها</b>، لأن الحركة في اتجاه واحد بس.'] : ['<b>Ring</b>: a closed loop. Each station joins through a repeater, and the traffic is unidirectional. Tap the loop to break it.', 'الـ <b>ring</b>: دايرة مقفولة. كل محطة داخلة عن طريق repeater، والحركة في اتجاه واحد. اضغط على الدايرة.']
    ][k];
    const key = f => e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(); } };
    return html`<figure className="fig"><div className="fig-stage"><div className="icv6-w" dir="ltr"><${Tabs} list=${TP.map(x => x.t)} v=${k} set=${go} />
      <svg className="icv6-svg" viewBox="0 0 330 214" role="group" aria-label=${tp.t + ' topology. Tap a link to cut it.'}>
        ${k === 2 && html`<g>${[80, 165, 250].map((x, j) => html`<path key=${j} d=${`M${x} 60V146`} className="icv6-ln" />`)}<path d="M30 134V158M300 134V158" className="icv6-ln" style=${{ strokeWidth: 5 }} /><text x="88" y="110" className="icv6-mu">Drop line</text><text x="165" y="176" textAnchor="middle" className="icv6-mu">Tap</text><text x="8" y="176" className="icv6-mu">Cable end</text><text x="322" y="176" textAnchor="end" className="icv6-mu">Cable end</text></g>`}
        ${k === 3 && html`<g>${RS.map(([a, b, c, d], j) => html`<path key=${j} d=${`M${a} ${b}L${c} ${d}`} className="icv6-ln" />`)}<text x="165" y="${105}" textAnchor="middle" className="icv6-mu">6 repeaters,</text><text x="165" y="124" textAnchor="middle" className="icv6-mu">one direction</text></g>`}
        ${tp.e.map((d, j) => html`<path key=${k + '-' + j} d=${d} className=${'icv6-ln' + (cut.includes(j) || hub ? ' icv6-no' : k > 1 ? ' icv6-on' : '')} />`)}
        ${k === 3 && !any && html`<g><${Tip} x=${170} y=${62} r=${0} /><${Tip} x=${160} y=${156} r=${180} /><${Dot} d="M125 62H248Q260 62 260 74V144Q260 156 248 156H82Q70 156 70 144V74Q70 62 82 62H125" dur=${4} /></g>`}
        ${tp.e.map((d, j) => html`<path key=${'h' + k + '-' + j} d=${d} className="icv6-hit" role="button" tabIndex="0" aria-pressed=${String(cut.includes(j))} aria-label=${(cut.includes(j) ? 'Repair' : 'Cut') + ' line ' + (j + 1)} onClick=${() => chop(j)} onKeyDown=${key(() => chop(j))} />`)}
        ${k === 0 && MP.map(([x, y], j) => html`<${PC} key=${j} x=${x} y=${y} l=${num(j)} st=${st(j)} />`)}
        ${k === 1 && html`<g>${SP.map(([x, y], j) => html`<${PC} key=${j} x=${x} y=${y} l=${num(j)} st=${st(j)} />`)}<g className="icv6-press" role="button" tabIndex="0" aria-pressed=${String(hub)} aria-label="Break the hub" onClick=${() => setHub(h => !h)} onKeyDown=${key(() => setHub(h => !h))}><${Bx} x=${165} y=${108} w=${62} h=${36} l="Hub" st=${hub ? 'no' : 'on'} /></g></g>`}
        ${k === 2 && [80, 165, 250].map((x, j) => html`<g key=${j}><rect x=${x - 7} y="140" width="14" height="12" rx="2" className="icv6-bx icv6-on" /><${PC} x=${x} y=${44} l=${num(j)} st=${st(j)} /></g>`)}
        ${k === 3 && RS.map(([a, b, c, d], j) => html`<g key=${j}><rect x=${c - 7} y=${d - 7} width="14" height="14" rx="2" className="icv6-bx icv6-on" /><${PC} x=${a} y=${b} l=${num(j)} st=${st(j)} /></g>`)}</svg>
      <p className=${'icv6-sum' + (!any ? '' : ok.length ? ' icv6-good' : ' icv6-bad')}>${ok.length ? `${ok.length} of ${tp.n} stations can communicate` : k === 3 ? 'The entire network can stop' : k === 0 ? 'No links left' : 'No station can communicate'}</p></div></div>
      <${Cap} en=${cap[0]} ar=${cap[1]} showAr=${ar} />
      <div className="fig-bar">${k === 1 && html`<button className="fig-btn" disabled=${hub} onClick=${() => setHub(true)}>Break the hub</button>`}<button className="fig-btn" disabled=${next == null || hub || (k > 1 && any)} onClick=${() => chop(next)}>${tp.b}</button><span className="grow"></span><button className="fig-btn" disabled=${!any} onClick=${() => go(k)}>↻ Reset</button></div></figure>`;
  };

  /* ── section 6: Figure 1.12, built piece by piece ── */
  F['ic-hetero'] = function Hetero({ ar }) {
    const steps = [
      { n: '1 WAN', en: 'Start in the middle: one <b>switched WAN</b>, a group of connected switches.', ar: 'نبدأ من النص: <b>switched WAN</b> واحدة، وهي مجموعة switches متوصلة ببعض.' },
      { n: '2 WANs', en: 'A <b>point-to-point WAN</b> with a <b>modem</b> at each end leads to the president\'s computer.', ar: 'خط <b>point-to-point WAN</b> عند كل طرف فيه <b>modem</b>، ورايح لكمبيوتر الرئيس.' },
      { n: '3 WANs, 1 LAN', en: 'A second point-to-point WAN with a <b>router</b> at each end leads to a LAN: this one is a <b>bus</b>.', ar: 'خط point-to-point تاني، وعند كل طرف <b>router</b>، رايح لـ LAN شكلها <b>bus</b>.' },
      { n: '4 WANs, 2 LANs', en: 'A third one, again with two routers, leads to the other LAN: a <b>star</b> with a hub.', ar: 'خط تالت، وبرضه بـ 2 router، رايح للـ LAN التانية: <b>star</b> وفيها hub.' },
      { n: '4 WANs + 2 LANs', en: '1 switched WAN + 3 point-to-point WANs = <b>4 WANs</b>, and <b>2 LANs</b>. Different networks joined together: <b>heterogeneous</b>.', ar: 'واحدة switched وتلاتة point-to-point يبقوا <b>أربع WANs</b>، ومعاهم <b>اتنين LAN</b>. شبكات مختلفة متوصلة ببعض، يعني <b>heterogeneous</b>.' }
    ];
    const [i, ctl] = useSteps(steps.length, 3600), g = k => i === k || i === 4 ? 'icv6-full' : i > k ? 'icv6-full' : 'icv6-dim', on = k => i === k ? 'on' : '', ln = k => 'icv6-ln' + (i === k ? ' icv6-on' : '');
    const R = (x, y, k) => html`<g><ellipse cx=${x} cy=${y} rx="15" ry="9" className=${'icv6-bx' + (i === k ? ' icv6-on' : '')} /><path d=${`M${x - 6} ${y - 4}L${x + 6} ${y + 4}M${x + 6} ${y - 4}L${x - 6} ${y + 4}`} className="icv6-ln" style=${{ strokeWidth: 1.6 }} /></g>`;
    const sw = (x, y) => html`<rect x=${x - 9} y=${y - 8} width="18" height="16" rx="3" className=${'icv6-bx' + (i === 0 ? ' icv6-on' : '')} />`;
    return html`<figure className="fig"><div className="fig-stage"><svg className="icv6-svg" viewBox="0 0 330 336" role="img" aria-label="Figure 1.12: a switched WAN in the middle, three point-to-point WANs around it, leading to the president's computer, a bus LAN and a star LAN">
      <g className=${g(1)}><path d="M42 26H72" className=${ln(1)} /><path d="M132 26H198" className=${ln(1) + ' icv6-dash'} /><path d="M228 40L172 86" className=${ln(1)} /><${PC} x=${26} y=${26} st=${on(1)} /><${Bx} x=${102} y=${26} w=${60} h=${28} l="Modem" st=${on(1)} /><${Bx} x=${228} y=${26} w=${60} h=${28} l="Modem" st=${on(1)} /><text x="4" y="62">President</text><text x="165" y="17" textAnchor="middle" className="icv6-k">WAN</text></g>
      <g className=${g(0)}><ellipse cx="165" cy="122" rx="118" ry="50" className="icv6-bx" /><path d="M62 122L165 90L268 122L165 154Z" className=${ln(0)} /><text x="165" y="127" textAnchor="middle" className="icv6-k">Switched WAN</text>${sw(62, 122)}${sw(165, 90)}${sw(268, 122)}${sw(165, 154)}</g>
      <g className=${g(2)}><path d="M58 131V182M58 242V262" className=${ln(2)} /><path d="M58 192V232" className=${ln(2) + ' icv6-dash'} />${R(58, 190, 2)}${R(58, 236, 2)}<text x="78" y="195">Router</text><text x="78" y="241">Router</text><text x="68" y="218" className="icv6-k">WAN</text><path d="M8 262H150M8 255V269M150 255V269M26 262V276M64 262V276M130 262V276" className=${ln(2)} /><${PC} x=${26} y=${286} st=${on(2)} /><${PC} x=${64} y=${286} st=${on(2)} /><text x="97" y="290" textAnchor="middle">...</text><${PC} x=${130} y=${286} st=${on(2)} /><text x="78" y="326" textAnchor="middle">LAN (bus)</text></g>
      <g className=${g(3)}><path d="M272 131V182" className=${ln(3)} /><path d="M272 199V227" className=${ln(3) + ' icv6-dash'} />${R(272, 190, 3)}${R(272, 234, 3)}<text x="252" y="195" textAnchor="end">Router</text><text x="252" y="239" textAnchor="end">Router</text><text x="262" y="217" textAnchor="end" className="icv6-k">WAN</text><path d="M252 264L196 280M264 264L234 280M280 264L272 280M292 264L310 280" className=${ln(3)} /><${Bx} x=${272} y=${254} w=${52} h=${22} l="Hub" st=${on(3)} />${[196, 234, 272, 310].map(x => html`<${PC} key=${x} x=${x} y=${292} st=${on(3)} />`)}<text x="253" y="330" textAnchor="middle">LAN (star)</text></g></svg>
      <p className="icv6-sum" dir="ltr">${steps[i].n}</p></div>
      <${Cap} en=${steps[i].en} ar=${steps[i].ar} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  };

  /* ── section 7: the class table, one ring at a time, with the speeds on one scale ── */
  F['ic-areas'] = function Areas({ ar }) {
    // speeds in Mbps; the scale is 1, 10, 100, 1 000, 10 000, 100 000 (five equal steps)
    const D = [
      { t: 'PAN', f: 'Personal Area Network', c: 'Very small (a few meters)', x: 'Bluetooth devices, smartwatches, personal hotspots', m: 'Wireless (Bluetooth, Infrared, Zigbee)', s: 'Limited: 1 Mbps - 10 Mbps', r: [1, 10], ar: 'الـ <b>PAN</b> كام متر حواليك: الساعة والسماعة. أبطأ واحدة، وسرعتها <b>محدودة</b>.', en: '<b>PAN</b>: personal devices within a very small area. The speed is <b>limited</b>.' },
      { t: 'LAN', f: 'Local Area Network', c: 'Small (building or campus)', x: 'Office network, school network', m: 'Wired (Ethernet) or wireless (Wi-Fi)', s: 'High: 100 Mbps - 10 Gbps', r: [100, 1e4], ar: 'الـ <b>LAN</b> مبنى أو campus. مساحتها صغيرة وسرعتها <b>عالية</b>.', en: '<b>LAN</b>: devices in a limited area, such as a home, office, or campus. The speed is <b>high</b>.' },
      { t: 'MAN', f: 'Metropolitan Area Network', c: 'Medium (city or town)', x: 'Citywide Wi-Fi, ISP backbone for a city', m: 'Fiber optics, coaxial cable, or wireless', s: 'Moderate: 100 Mbps - 1 Gbps', r: [100, 1e3], ar: 'الـ <b>MAN</b> مدينة كاملة. وسرعتها <b>متوسطة</b>.', en: '<b>MAN</b>: spans a city or metropolitan area. The speed is <b>moderate</b>.' },
      { t: 'WAN', f: 'Wide Area Network', c: 'Very large (country, continent, or global)', x: 'Internet, multinational corporate networks', m: 'Fiber optics, satellite links, leased lines', s: 'Variable: 1 Mbps to 100 Gbps', r: [1, 1e5], ar: 'الـ <b>WAN</b> دولة أو قارة أو العالم كله. مثالها الـ <b>Internet</b>، وسرعتها <b>متغيرة</b> حسب التكنولوجيا.', en: '<b>WAN</b>: large geographical areas, often interconnecting multiple LANs and MANs. The speed is <b>variable</b>; it depends on the technologies used.' }
    ];
    const [i, setI] = useState(0), d = D[i], pc = v => Math.log10(v) / 5 * 100, B = [[108, 77, 114, 28], [74, 53, 182, 58], [40, 29, 250, 88], [6, 5, 318, 118]];
    return html`<figure className="fig"><div className="fig-stage"><div className="icv6-w" dir="ltr"><${Tabs} list=${D.map(x => x.t)} v=${i} set=${setI} />
      <svg className="icv6-svg" viewBox="0 0 330 128" role="img" aria-label="PAN inside LAN inside MAN inside WAN">${[3, 2, 1, 0].map(j => html`<g key=${j}><rect x=${B[j][0]} y=${B[j][1]} width=${B[j][2]} height=${B[j][3]} rx="12" className=${'icv6-bx' + (j === i ? ' icv6-on' : '')} /><text x="165" y=${B[j][1] + (j ? 18 : 19)} textAnchor="middle" fontWeight="700" className=${j === i ? 'icv6-k' : ''}>${D[j].t}</text></g>`)}</svg>
      <div className="icv6-tb" style=${{ gridTemplateColumns: 'auto minmax(0,1fr)' }}><span className="icv6-h">${d.t}</span><span className="icv6-h">${d.f}</span>${[['Area', d.c], ['Examples', d.x], ['Media', d.m], ['Speed', d.s]].map(([a, b]) => html`<${React.Fragment} key=${a}><span className="icv6-b">${a}</span><span>${b}</span></${React.Fragment}>`)}</div>
      <div className="icv6-sp">${D.map((x, j) => html`<div key=${x.t} className=${j === i ? 'icv6-on' : ''}><span>${x.t}</span><i style=${{ '--a': pc(x.r[0]) + '%', '--b': pc(x.r[1]) - pc(x.r[0]) + '%' }}></i></div>`)}<p><span>1 Mbps</span><span>100 Gbps</span></p></div></div></div>
      <${Cap} en=${d.en + ' The bars: each step to the right is 10 times faster.'} ar=${d.ar + ' في الشرايط، كل خطوة لليمين يعني أسرع 10 مرات.'} showAr=${ar} /></figure>`;
  };

  /* ── section 8: the same star with a hub or with a switch in the middle ── */
  F['ic-hub-switch'] = function HubSwitch({ ar }) {
    const [k, setK] = useState(0), [to, setTo] = useState(4), P = [...Array(8)].map((_, j) => { const a = -Math.PI / 2 + j * Math.PI / 4; return [+(165 + 128 * Math.cos(a)).toFixed(1), +(112 + 84 * Math.sin(a)).toFixed(1)]; }), got = j => j > 0 && (k === 0 || j === to);
    const key = f => e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(); } };
    return html`<figure className="fig"><div className="fig-stage"><div className="icv6-w" dir="ltr"><${Tabs} list=${['Hub', 'Switch']} v=${k} set=${setK} />
      <svg className="icv6-svg" viewBox="0 0 330 226" role="group" aria-label=${`Computer 1 sends to computer ${to + 1} through a ${k ? 'switch' : 'hub'}`}>
        ${P.map(([x, y], j) => html`<path key=${j} d=${`M165 112L${x} ${y}`} className=${'icv6-ln' + (j === 0 ? ' icv6-on' : got(j) ? ' icv6-go' : '')} />`)}
        ${P.map(([x, y], j) => j > 0 && got(j) && html`<${Dot} key=${'d' + k + to + j} d=${`M165 30L165 112L${x} ${y}`} dur=${2} />`)}
        <${Bx} x=${165} y=${112} w=${72} h=${34} l=${k ? 'Switch' : 'Hub'} st="on" />
        ${P.map(([x, y], j) => j === 0 ? html`<${PC} key=${j} x=${x} y=${y} l="1" st="on" />` : html`<g key=${j} className="icv6-press" role="button" tabIndex="0" aria-pressed=${String(j === to)} aria-label=${'Send to computer ' + (j + 1)} onClick=${() => setTo(j)} onKeyDown=${key(() => setTo(j))}><rect x=${x - 22} y=${y - 20} width="44" height="42" fill="transparent" /><${PC} x=${x} y=${y} l=${j + 1} st=${got(j) ? 'go' : ''} />${j === to && html`<circle cx=${x} cy=${y} r="22" fill="none" stroke="var(--pen)" strokeWidth="2" strokeDasharray="4 3" />`}</g>`)}</svg>
      <p className="icv6-sum">${`1 → ${to + 1}: received by ${k ? '1 computer' : '7 computers'}`}</p></div></div>
      <${Cap} en=${(k ? 'The <b>switch</b> sends the data only to the appropriate device ‡.' : 'The <b>hub</b> repeats what it receives to <b>all</b> the other computers ‡, although the message is only for one.') + ' Computer 1 sends. Tap another computer to choose the red circle.'}
        ar=${(k ? 'الـ <b>switch</b> بيبعت الـ data للجهاز المقصود بس ‡.' : 'الـ <b>hub</b> بيكرر اللي وصله <b>لكل</b> الأجهزة التانية ‡، مع إن الرسالة لواحد بس.') + ' جهاز 1 هو اللي بيبعت. اضغط على جهاز تاني عشان تنقل الدايرة الحمرا.'} showAr=${ar} />
      <${Reset} go=${() => { setK(0); setTo(4); }} /></figure>`;
  };

  /* ── section 9: Figure 1.13, both halves in one drawing ── */
  F['ic-isp'] = function Isp({ ar }) {
    const steps = [
      { en: 'The big one: a <b>national ISP</b>. ISP = Internet Service Provider ‡.', ar: 'الكبير هو الـ <b>national ISP</b>. والـ ISP هي الشركة اللي بتوصلك بالإنترنت ‡.' },
      { en: 'It is connected to several <b>regional ISPs</b>. The small dots are the routers.', ar: 'متوصل بكذا <b>regional ISP</b>. والنقط الصغيرة هي الـ routers.' },
      { en: 'Each regional ISP is connected to several (local) <b>ISPs</b>. That is Figure 1.13a.', ar: 'كل regional متوصل بكذا <b>ISP</b> أصغر (محلي). ودي الرسمة الأولى.' },
      { en: 'Figure 1.13b: national ISPs meet at a <b>NAP</b>, a Network Access Point ‡.', ar: 'في الرسمة التانية: الـ national ISPs بيتقابلوا عند <b>NAP</b>، يعني Network Access Point ‡.' },
      { en: 'Some national ISPs are also connected <b>directly</b> to each other.', ar: 'وفيه national ISPs متوصلين ببعض <b>مباشرة</b> كمان.' }
    ];
    const [i, ctl] = useSteps(steps.length, 3400), g = k => i >= k ? 'icv6-full' : 'icv6-dim', on = k => i === k ? ' icv6-on' : '';
    const O = (x, y, rx, l, k) => html`<g className=${g(k)}><ellipse cx=${x} cy=${y} rx=${rx} ry="16" className=${'icv6-bx' + on(k)} /><text x=${x} y=${y + 5} textAnchor="middle" fontWeight="600">${l}</text></g>`;
    const W = (x1, y1, x2, y2, k, dot) => html`<g className=${g(k)}><path d=${`M${x1} ${y1}L${x2} ${y2}`} className=${'icv6-ln' + on(k)} />${dot && html`<ellipse cx=${(x1 + x2) / 2} cy=${(y1 + y2) / 2} rx="7" ry="4.5" className="icv6-dot" />`}</g>`;
    return html`<figure className="fig"><div className="fig-stage"><svg className="icv6-svg" viewBox="0 0 330 302" role="img" aria-label="Figure 1.13: local ISPs under regional ISPs under a national ISP; national ISPs meet at a NAP and some are joined directly">
      ${W(38, 34, 74, 66, 2, 1)}${W(118, 34, 90, 66, 2, 1)}${W(212, 34, 240, 66, 2, 1)}${W(292, 34, 256, 66, 2, 1)}${W(90, 98, 146, 128, 1, 1)}${W(240, 98, 184, 128, 1, 1)}
      ${W(128, 150, 74, 184, 4)}${W(165, 160, 165, 198, 3)}${W(148, 228, 92, 264, 3)}${W(182, 228, 236, 264, 3)}${W(280, 212, 256, 262, 4)}
      ${O(38, 20, 28, 'ISP', 2)}${O(118, 20, 28, 'ISP', 2)}${O(212, 20, 28, 'ISP', 2)}${O(292, 20, 28, 'ISP', 2)}${O(82, 82, 48, 'Regional', 1)}${O(248, 82, 48, 'Regional', 1)}
      ${O(165, 144, 50, 'National', 0)}${O(54, 198, 46, 'National', 3)}${O(280, 198, 46, 'National', 3)}${O(82, 278, 50, 'National', 3)}${O(248, 278, 50, 'National', 3)}
      <g className=${g(3)}><rect x="137" y="198" width="56" height="30" rx="5" className=${'icv6-bx' + on(3)} /><text x="165" y="218" textAnchor="middle" fontWeight="700">NAP</text></g></svg></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  };

  /* ── section 13: take any URL apart (a small parser of our own, one character class at a time) ── */
  const PORT = { http: ['80', ''], https: ['443', ''], ftp: ['21', ' ‡'] };
  function split(src) {
    const s = src.trim(), m = /^([A-Za-z][A-Za-z0-9+.-]*):/.exec(s); if (!m || !s.slice(m[0].length)) return null;
    const P = [['Scheme', m[1]]], bits = [['b', m[1]]]; let r = s.slice(m[0].length), noHost = !r.startsWith('//');
    const cutAt = c => { const j = r.indexOf(c); if (j < 0) return null; const v = r.slice(j + 1); r = r.slice(0, j); return v; };
    const frag = cutAt('#'), query = cutAt('?');
    if (noHost) { bits.push(['s', ':']); if (r) { P.push(['Path', r]); bits.push(['b', r]); } }
    else {
      bits.push(['s', '://']); r = r.slice(2); const j = r.indexOf('/'); let au = j < 0 ? r : r.slice(0, j); const path = j < 0 ? '' : r.slice(j), at = au.lastIndexOf('@');
      if (at >= 0) { P.push(['Userinfo', au.slice(0, at)]); bits.push(['b', au.slice(0, at)], ['s', '@']); au = au.slice(at + 1); }
      const pm = /:(\d*)$/.exec(au), host = pm ? au.slice(0, pm.index) : au; if (!host) return null;
      P.push(['Domain (host name)', host]); bits.push(['b', host]); const def = PORT[m[1].toLowerCase()];
      if (pm && pm[1]) { P.push(['Port', pm[1]]); bits.push(['s', ':'], ['b', pm[1]]); } else P.push(['Port', def ? `not written: default ${def[0]}${def[1]}` : 'not written: the default of the scheme', 1]);
      if (path) { P.push(['Path (filepathname)', path]); bits.push(['b', path]); }
    }
    if (query != null) { P.push(['Query string', query.split('&').join('  and  ')]); bits.push(['s', '?'], ['b', query]); }
    if (frag != null) { P.push(['Anchor (fragment)', frag]); bits.push(['s', '#'], ['b', frag]); }
    return { P, bits, noHost, urn: m[1].toLowerCase() === 'urn' };
  }
  const EX = [['port', 'http://xxx.myplace.com:80/cgi-bin/t.exe'], ['ftp', 'ftp://ftp.opensuse.com/dist/11.1/'], ['query', 'http://cs.ubbcluj.ro/index.php?view=2&size=default'], ['anchor', 'http://www.java.sun.com/index.html#j2me'], ['full URI', 'foo://username:password@example.com:8042/over/there/index.dtb;type=animal?name=ferret#nose'], ['URN', 'urn:example:animal:ferret:nose']];
  F['ic-url'] = function Url({ ar }) {
    const [u, setU] = useState(EX[2][1]), r = split(u), k = EX.findIndex(x => x[1] === u);
    const cap = !r ? ['Start with a scheme and a colon, for example <b>http://</b>, then the domain.', 'لازم تبدأ باسم الـ <b>protocol</b> وبعده نقطتين، وبعدها الـ domain.<span class="ltr">http://...</span>']
      : r.urn ? ['A <b>URN</b> has only a scheme and a path. No host and no port, because it does not give a location.', 'الـ <b>URN</b> فيه scheme و path بس. مفيش host ولا port لأنه مبيقولش المكان.']
      : r.noHost ? ['There is no // here, so there is no host: only a scheme and a path.', 'هنا مفيش host، فيه scheme و path بس.']
      : r.P.some(p => p[0] === 'Userinfo') ? ['The full URI of the last figure. <b>Authority</b> = userinfo + hostname + port.', 'ده الـ URI الكامل من آخر رسمة. الـ <b>authority</b> هو الـ userinfo والـ hostname والـ port مع بعض.']
      : ['After <b>?</b> comes the query string, and <b>&amp;</b> joins its values. After <b>#</b> comes the anchor. A part that is missing is optional. Type your own URL.', 'بعد علامة الاستفهام بييجي الـ <b>query string</b>، وبعد علامة <code>#</code> بييجي الـ <b>anchor</b>. والجزء اللي مش مكتوب اختياري. اكتب URL من عندك.'];
    return html`<figure className="fig"><div className="fig-stage"><div className="icv6-w" dir="ltr"><${Tabs} list=${EX.map(x => x[0])} v=${k} set=${j => setU(EX[j][1])} cols=${3} />
      <input className="icv6-in" value=${u} maxLength="120" spellCheck="false" autoCapitalize="off" autoCorrect="off" onInput=${e => setU(e.target.value)} onChange=${() => {}} aria-label="Type a URL" />
      ${r && html`<p className="icv6-url">${r.bits.map(([t, v], j) => t === 'b' ? html`<b key=${j}>${v}</b>` : html`<span key=${j}>${v}</span>`)}</p>
      <div className="icv6-tb" style=${{ gridTemplateColumns: 'minmax(0,.8fr) minmax(0,1.2fr)' }}>${r.P.map(([a, b, soft]) => html`<${React.Fragment} key=${a}><span className="icv6-b">${a}</span><span style=${soft ? { color: 'var(--graphite)' } : { fontFamily: 'var(--mono)', fontWeight: 600 }}>${b}</span></${React.Fragment}>`)}</div>`}</div></div>
      <${Cap} en=${cap[0]} ar=${cap[1]} showAr=${ar} /><${Reset} go=${() => setU(EX[2][1])} /></figure>`;
  };
  window.FIGS = Object.assign(window.FIGS || {}, F);
})();

/* ── part L7 ── */
/* ── part L7 ── */
// Introduction to Computer Science visuals, Lecture 7 (Software): the TIBA35 request through the layers, one processor many tasks, which operating system in which column,
// the six booting steps, the sources of software, the supply chain, the discount program, the three translators, the object-oriented words, the four kinds of malicious software.
// Everything comes from the lecture's notes; our own small examples say so.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar } = window.FIGKIT;
  const CSS = `
.icv7-w{ max-width:460px; margin:0 auto; color:var(--ink); font:500 .86rem/1.35 var(--body); }
.icv7-w b{ font-weight:700; }
.icv7-ch{ display:grid; gap:0; }
.icv7-ly{ display:grid; grid-template-columns:104px minmax(0,1fr); gap:8px; align-items:center; border:1.5px solid var(--line); border-radius:9px; background:var(--paper); padding:6px 9px; min-height:46px; transition:border-color .3s, box-shadow .3s; }
.icv7-ly b{ line-height:1.2; }
.icv7-ly.icv7-on{ border-color:var(--fig-k); box-shadow:0 0 0 1.5px var(--fig-k); }
.icv7-ly span{ line-height:1.3; }
.icv7-api{ text-align:center; font-weight:700; font-size:.8rem; line-height:1.3; border:1.5px dashed var(--fig-k); border-radius:7px; margin:0 22px; padding:2px 4px; color:var(--fig-k); }
.icv7-ar{ display:flex; justify-content:center; gap:26px; font:700 1rem/20px var(--body); height:20px; color:var(--line); }
.icv7-ar i{ font-style:normal; transition:color .3s; } .icv7-ar i.icv7-on{ color:var(--fig-k); }
.icv7-tl{ display:grid; gap:5px; }
.icv7-tl > div{ display:grid; grid-template-columns:76px minmax(0,1fr); gap:7px; align-items:center; font-weight:600; font-size:.82rem; }
.icv7-tl > div > span{ display:grid; grid-template-columns:repeat(12, 1fr); gap:2px; }
.icv7-tl i{ height:19px; border-radius:3px; background:var(--paper-2); border:1px solid var(--line); }
.icv7-tl i.icv7-on{ background:var(--fig-k); border-color:var(--fig-k); }
.icv7-cpu{ border:2px solid var(--fig-k); border-radius:9px; text-align:center; font-weight:700; padding:6px; margin-bottom:9px; background:color-mix(in srgb, var(--fig-k) 12%, var(--paper)); }
.icv7-mu{ margin:6px 0 0; text-align:center; font-size:.8rem; color:var(--graphite); }
.icv7-chips{ display:flex; flex-wrap:wrap; gap:5px; }
.icv7-chips button, .icv7-tabs button, .icv7-pick button{ font:600 .8rem/1.2 var(--body); min-height:30px; padding:3px 8px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.icv7-chips button.icv7-in{ border-color:var(--fig-k); }
.icv7-chips button[aria-pressed="true"], .icv7-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.icv7-col{ display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:6px; margin-top:9px; }
.icv7-col div{ border:1.5px solid var(--line); border-radius:8px; padding:5px 7px; min-height:62px; background:var(--paper); line-height:1.25; font-size:.82rem; color:var(--graphite); }
.icv7-col div b{ display:block; font-size:.86rem; color:var(--ink); }
.icv7-col div.icv7-on{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 13%, var(--paper)); color:var(--ink); }
.icv7-tabs{ display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:5px; margin-bottom:8px; } .icv7-tabs.icv7-t4{ grid-template-columns:repeat(4, minmax(0,1fr)); }
.icv7-tabs button{ padding:4px 2px; }
.icv7-num{ display:flex; gap:5px; justify-content:center; margin-bottom:8px; }
.icv7-num i, .icv7-sc i{ font:800 .8rem/22px var(--body); width:24px; height:24px; border-radius:50%; border:1.5px solid var(--line); text-align:center; color:var(--graphite); }
.icv7-num i.icv7-past, .icv7-sc .icv7-past i{ border-color:var(--fig-k); color:var(--ink); } .icv7-num i.icv7-on, .icv7-sc .icv7-on i{ background:var(--fig-s); border-color:var(--fig-s); color:#fff; }
.icv7-bt{ display:grid; grid-template-columns:minmax(0,1.1fr) 20px minmax(0,1fr); gap:5px; align-items:stretch; }
.icv7-from{ display:grid; gap:5px; }
.icv7-bx{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:5px 7px; font-size:.8rem; line-height:1.25; transition:border-color .3s, box-shadow .3s; } .icv7-bx b{ display:block; font-size:.85rem; }
.icv7-bx.icv7-on{ border-color:var(--fig-k); box-shadow:0 0 0 1.5px var(--fig-k); }
.icv7-go{ align-self:center; text-align:center; font-weight:800; font-size:1.2rem; color:var(--line); } .icv7-go.icv7-on{ color:var(--fig-k); }
.icv7-ram{ border:2px solid var(--fig-k); border-radius:9px; padding:6px; display:grid; gap:4px; align-content:start; text-align:center; font-size:.85rem; }
.icv7-ram span{ height:27px; border:1.5px dashed var(--line); border-radius:6px; font-weight:600; font-size:.82rem; line-height:24px; }
.icv7-ram span.icv7-full{ border-style:solid; border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 14%, var(--paper)); } .icv7-ram span.icv7-on{ box-shadow:0 0 0 1.5px var(--fig-k); }
.icv7-scr{ margin-top:8px; border:3px solid var(--graphite); border-radius:9px; background:var(--paper-2); padding:6px 9px; min-height:56px; display:grid; align-items:center; font:600 .78rem/1.45 var(--mono); }
.icv7-tree{ display:grid; gap:4px; }
.icv7-tree div{ position:relative; border:1.5px solid var(--line); border-radius:7px; background:var(--paper); padding:4px 8px; font-size:.83rem; line-height:1.25; color:var(--graphite); }
.icv7-tree div.icv7-on{ border-color:var(--fig-k); color:var(--ink); font-weight:700; background:color-mix(in srgb, var(--fig-k) 12%, var(--paper)); } .icv7-tree div.icv7-leaf{ background:var(--fig-s); color:#fff; }
.icv7-pick{ margin-top:9px; border-top:1.5px solid var(--line); padding-top:8px; } .icv7-pick > div{ display:flex; flex-wrap:wrap; gap:6px; margin-top:6px; } .icv7-pick button{ min-height:36px; border-color:var(--fig-k); }
.icv7-sc{ display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:6px; }
.icv7-sc > div{ display:grid; grid-template-columns:24px minmax(0,1fr); gap:6px; align-items:center; border:1.5px solid var(--line); border-radius:9px; background:var(--paper); padding:6px; min-height:48px; font-size:.82rem; line-height:1.2; transition:border-color .3s, box-shadow .3s; }
.icv7-sc > div.icv7-past{ background:color-mix(in srgb, var(--fig-k) 9%, var(--paper)); } .icv7-sc > div.icv7-on{ border-color:var(--fig-k); box-shadow:0 0 0 1.5px var(--fig-k); }
.icv7-code{ margin:0; border:1.5px solid var(--line); border-radius:9px; padding:7px 0; background:var(--paper); font:600 .84rem/1.5 var(--mono); white-space:pre; color:var(--graphite); }
.icv7-code div{ padding:0 10px; border-left:4px solid transparent; } .icv7-code div.icv7-on{ color:var(--ink); border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 14%, var(--paper)); }
.icv7-res{ display:flex; flex-wrap:wrap; justify-content:space-between; gap:4px 12px; margin:9px 0 4px; font:600 .86rem/1.4 var(--mono); } .icv7-res b{ color:var(--fig-k); }
.icv7-rg{ display:grid; grid-template-columns:1fr auto; gap:0 10px; } .icv7-rg input{ grid-column:1 / -1; width:100%; margin:0; min-height:30px; accent-color:var(--fig-s); }
.icv7-tr{ display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:8px; }
.icv7-tr p{ margin:0 0 4px; font-weight:700; font-size:.8rem; line-height:1.25; }
.icv7-tr div > span{ display:grid; align-items:center; height:42px; margin-bottom:4px; padding:0 7px; border:1.5px solid var(--line); border-radius:7px; background:var(--paper); font:600 .8rem/1.3 var(--mono); transition:border-color .3s, background .3s; }
.icv7-tr div > span.icv7-on{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 16%, var(--paper)); } .icv7-tr div > span.icv7-e{ border-style:dashed; }
.icv7-run{ display:grid; grid-template-columns:minmax(0,1fr) auto; gap:8px; align-items:center; margin-top:5px; border:2px solid var(--graphite); border-radius:9px; padding:6px 9px; min-height:42px; font-weight:600; font-size:.82rem; line-height:1.25; } .icv7-run b{ font-family:var(--mono); white-space:nowrap; }
.icv7-ob{ display:grid; gap:8px; min-height:172px; align-content:center; }
.icv7-row{ display:flex; flex-wrap:wrap; gap:6px; justify-content:center; align-items:center; }
.icv7-o{ border:2px solid var(--fig-k); border-radius:10px; padding:6px 9px; background:var(--paper); text-align:center; font-size:.83rem; line-height:1.3; } .icv7-o b{ display:block; }
.icv7-o.icv7-new{ border-style:dashed; } .icv7-o.icv7-big{ background:color-mix(in srgb, var(--fig-k) 13%, var(--paper)); }
.icv7-pl{ font-weight:800; font-size:1.1rem; color:var(--fig-k); }
.icv7-ms{ display:grid; gap:7px; min-height:176px; align-content:center; }
.icv7-m{ border:1.5px solid var(--graphite); border-radius:8px; background:var(--paper); padding:6px 8px; text-align:center; font-size:.82rem; line-height:1.3; font-weight:600; min-width:72px; }
.icv7-m small{ display:block; font-size:.78rem; font-weight:500; color:var(--graphite); } .icv7-m.icv7-x{ border-color:var(--pen); box-shadow:0 0 0 1px var(--pen); background:color-mix(in srgb, var(--pen) 12%, var(--paper)); } .icv7-m.icv7-x small{ color:var(--ink); }
.icv7-net{ display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:6px; } .icv7-net .icv7-m{ min-width:0; }
@media (prefers-reduced-motion: reduce){ .icv7-ly, .icv7-bx, .icv7-sc > div{ transition:none; } }
`;
  if (!document.getElementById('icv7-css')) { const s = document.createElement('style'); s.id = 'icv7-css'; s.textContent = CSS; document.head.appendChild(s); }
  const on = c => c ? ' icv7-on' : '';

  /* ── section 2: the request for TIBA35 goes down the layers and comes back (Figures 4.2, 4.3 and 4.4) ── */
  function Request({ ar }) {
    const steps = [
      { en: 'The chain has arrows both ways. The <b>API</b> links application software to the operating system.', ar: 'السلسلة أسهمها رايح جاي. والـ <b>API</b> هو اللي بيربط الـ application بالـ operating system.' },
      { en: '<b>1.</b> The user prompts the application software for specific data.', ar: 'الخطوة الأولى: المستخدم بيطلب من الـ application بيان معين.' },
      { en: '<b>2.</b> The operating system <b>translates</b> this prompt into instructions for the hardware.', ar: 'الخطوة التانية: الـ OS <b>بيترجم</b> الطلب لتعليمات يفهمها الـ hardware.' },
      { en: '<b>3.</b> The hardware finds the data.', ar: 'الخطوة التالتة: الـ hardware بيلاقي البيانات.' },
      { en: '<b>4.</b> The operating system relays the data back to the user <b>via the application software</b>.', ar: 'الخطوة الرابعة: الـ OS بيرجّع البيانات للمستخدم <b>عن طريق الـ application</b>.' }
    ];
    const [i, ctl] = useSteps(5, 3600);
    const A = (d, u) => html`<div className="icv7-ar" aria-hidden="true"><i className=${i === 0 || d ? 'icv7-on' : ''}>↓</i><i className=${i === 0 || u ? 'icv7-on' : ''}>↑</i></div>`;
    const L = (n, k, m) => html`<div className=${'icv7-ly' + on(k)}><b>${n}</b><span>${m}</span></div>`;
    return html`<figure className="fig"><div className="fig-stage"><div className="icv7-w icv7-ch" dir="ltr">
      ${L('User', i === 1 || i === 4, i >= 4 ? 'gets the price' : i >= 1 ? '"What is the price of TIBA35?"' : 'asks')}
      ${A(i === 1, i === 4)}
      ${L('Application software', i === 1 || i === 4, i >= 4 ? 'shows the data' : i >= 1 ? 'receives the prompt' : 'never reaches the hardware alone')}
      ${A(i === 2, i === 4)}<div className="icv7-api">API links</div>${A(i === 2, i === 4)}
      ${L('Operating system', i === 2 || i === 4, i >= 4 ? 'relays the data back' : i >= 2 ? '"Fetch TIBA35$ from hard disk, track 1, sector 7"' : 'interface or buffer')}
      ${A(i === 2, i >= 3)}
      ${L('Hardware', i === 3, i >= 3 ? 'finds the data' : 'hard disk, memory, CPU')}</div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 2: one processor; more programs, more users, more of everything ── */
  function Tasking({ ar }) {
    const steps = [
      { en: 'One processor and one program: the others wait until it finishes.', ar: 'عندنا processor واحد وبرنامج واحد شغال، والباقي مستني لحد ما يخلص.' },
      { en: '<b>Multitasking:</b> more than one <b>program</b> can run at a time using a single processor. It moves between them very fast. ‡', ar: 'الـ <b>Multitasking</b>: أكتر من <b>برنامج</b> شغالين في نفس الوقت على processor واحد. وهو بينقل بينهم بسرعة جدًا. ‡' },
      { en: '<b>Time-sharing:</b> multiple <b>users</b> can simultaneously use the resources of a single processor.', ar: 'الـ <b>Time-sharing</b>: أكتر من <b>مستخدم</b> بيستخدموا موارد processor واحد في نفس الوقت.' },
      { en: '<b>Scalability:</b> easy adaptation to <b>more</b> users or tasks. Three became six, and the system still works.', ar: 'الـ <b>Scalability</b>: النظام بيتكيف بسهولة لما المستخدمين أو المهام <b>تزيد</b>. التلاتة بقوا ستة والنظام لسه شغال.' }
    ];
    const [i, ctl] = useSteps(4, 4200);
    const rows = i < 2 ? ['Word', 'Excel', 'Browser'] : [1, 2, 3, 4, 5, 6].slice(0, i === 2 ? 3 : 6).map(n => 'User ' + n);
    const hit = (r, c) => i === 0 ? (r === 0 ? c < 6 : r === 1 && c >= 6) : c % rows.length === r;
    return html`<figure className="fig"><div className="fig-stage"><div className="icv7-w" dir="ltr">
      <div className="icv7-cpu">${i === 0 ? 'One program' : ['', 'Multitasking', 'Time-sharing', 'Scalability'][i]}: 1 processor</div>
      <div className="icv7-tl">${rows.map((n, r) => html`<div key=${n}>${n}<span>${Array.from({ length: 12 }, (_, c) => html`<i key=${c} className=${hit(r, c) ? 'icv7-on' : ''}></i>`)}</span></div>`)}</div>
      <p className="icv7-mu">time → (each square is a moment of the processor, our drawing)</p></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 3: which operating system stands in which column (the exact cells of the notes' table) ── */
  const OSX = [['Windows 98', 'Windows 98'], ['Windows NT', 'Windows NT', 'Windows NT Server', 'Windows NT Server'], ['Windows 2000', 'Windows 2000', 'Windows 2000 Server'], ['Win Advanced Server', '', '', 'Windows Advanced Server, Limited Edition'], ['Windows ME', 'Windows ME'], ['Windows XP', 'Windows XP', 'Windows XP', 'Windows XP', 'Windows XP Embedded'],
    ['MAC OS', 'MAC OS'], ['MAC OS X', 'MAC OS X', 'MAC OS Server'], ['Unix', 'Unix', 'Unix', 'Unix'], ['Solaris', 'Solaris', 'Solaris', 'Solaris'], ['Linux', 'Linux', 'Linux', 'Linux', 'Linux'], ['Red Hat Linux', 'Red Hat Linux', 'Red Hat Linux', 'Red Hat Linux'], ['Netware', '', 'Netware'],
    ['IBM OS/390', '', 'IBM OS/390', 'IBM OS/390'], ['IBM z/OS', '', 'IBM z/OS', 'IBM z/OS'], ['HP MPE/iX', '', 'HP MPE/iX', 'HP MPE/iX'], ['Windows CE.Net', '', '', '', 'Windows CE.Net'], ['Pocket PC', '', '', '', 'Pocket PC'], ['Handheld PC', '', '', '', 'Handheld PC'], ['Palm OS', '', '', '', 'Palm OS']];
  function Columns({ ar }) {
    const [k, setK] = useState(10), r = OSX[k], C = ['Personal', 'Workgroup', 'Enterprise', 'Consumer'], n = [1, 2, 3, 4].filter(j => r[j]).length;
    return html`<figure className="fig"><div className="fig-stage"><div className="icv7-w" dir="ltr">
      <div className="icv7-chips" role="group" aria-label="Operating systems">${OSX.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${x[0]}</button>`)}</div>
      <div className="icv7-col">${C.map((c, j) => html`<div key=${c} className=${r[j + 1] ? 'icv7-on' : ''}><b>${c}</b>${r[j + 1] || 'empty cell'}</div>`)}</div></div></div>
      <${Cap} en=${`Tap a name: <b>${r[0] === 'Win Advanced Server' ? 'Windows Advanced Server' : r[0]}</b> is in ${n} of the 4 columns.` + (k === 10 ? ' It is the only name found in all four.' : k === 5 ? ' The consumer cell has a different name: Windows XP <b>Embedded</b>.' : '')}
        ar=${'اضغط على أي اسم وشوف مكانه في الجدول. ' + (k === 10 ? 'نظام <b>Linux</b> هو الاسم الوحيد اللي موجود في الأربع أعمدة.' : k === 5 ? 'في عمود الـ consumer اسمه مختلف: <bdi dir="ltr">Windows XP <b>Embedded</b></bdi>.' : `الاسم ده موجود في <b>${n}</b> من 4 أعمدة.`)} showAr=${ar} /></figure>`;
  }

  /* ── section 4: the six booting steps, and what enters the memory in each ── */
  function Boot({ ar }) {
    const steps = [
      { en: '<b>1. BIOS and setup program.</b> The ROM loads the BIOS into memory. The setup program can be accessed while the BIOS information is visible.', ar: 'الخطوة الأولى: الـ ROM بيحمّل الـ <b>BIOS</b> في الـ memory. وتقدر تدخل الـ <b>setup program</b> وبيانات الـ BIOS ظاهرة.' },
      { en: '<b>2. POST.</b> The BIOS tests the RAM, input/output devices, disk drives and the hard disk. A problem gives a beep and an error message.', ar: 'الخطوة التانية: الـ BIOS بيعمل اختبار الـ <b>POST</b>. لو فيه مشكلة الجهاز بيصفّر وتظهر رسالة خطأ.' },
      { en: '<b>3. The operating system loads.</b> CMOS settings determine where to look. The <b>kernel</b> is loaded into memory and the OS takes control.', ar: 'الخطوة التالتة: إعدادات الـ <b>CMOS</b> بتحدد ندور فين. الـ <b>kernel</b> بيتحمّل في الـ memory والـ OS بيستلم.' },
      { en: '<b>4. System configuration.</b> The system is configured from the <b>registry</b>, and <b>drivers</b> are loaded into memory.', ar: 'الخطوة الرابعة: النظام بيتظبط من الـ <b>registry</b>، والـ <b>drivers</b> بتتحمّل في الـ memory.' },
      { en: '<b>5. System utilities load</b> into memory: volume control, antivirus software, PC card unplugging utility.', ar: 'الخطوة الخامسة: الـ <b>utilities</b> بتتحمّل في الـ memory: الصوت والـ antivirus وأداة فصل الـ PC card.' },
      { en: '<b>6. Users authenticated.</b> User name and password, then the user interface starts.', ar: 'الخطوة السادسة: اسم المستخدم والـ password، وبعدها الـ <b>user interface</b> بيبدأ.' }
    ];
    const [i, ctl] = useSteps(6, 4200), M = [['BIOS', 0], ['OS kernel', 2], ['Drivers', 3], ['Utilities', 4]];
    const scr = ['BIOS information... press a key for setup', '', 'Looking for the OS: see CMOS', 'Reading the registry...', 'Loading: volume control, antivirus, PC card utility', ''][i];
    return html`<figure className="fig"><div className="fig-stage"><div className="icv7-w" dir="ltr">
      <div className="icv7-num" aria-hidden="true">${[1, 2, 3, 4, 5, 6].map((n, j) => html`<i key=${n} className=${j === i ? 'icv7-on' : j < i ? 'icv7-past' : ''}>${n}</i>`)}</div>
      <div className="icv7-bt"><div className="icv7-from">
          <div className=${'icv7-bx' + on(i === 0)}><b>ROM</b>BIOS</div>
          <div className=${'icv7-bx' + on(i === 2)}><b>CMOS</b>where the OS is</div>
          <div className=${'icv7-bx' + on(i >= 2 && i < 5)}><b>Hard disk</b>OS, registry, drivers, utilities</div></div>
        <span className=${'icv7-go' + on([0, 2, 3, 4].includes(i))} aria-hidden="true">→</span>
        <div className="icv7-ram"><b>Memory (RAM)</b>${M.map(m => html`<span key=${m[0]} className=${(i >= m[1] ? 'icv7-full' : '') + on(i === m[1])}>${i >= m[1] ? m[0] : ''}</span>`)}</div></div>
      <div className="icv7-scr">${i === 1 ? html`<span>RAM ✓   I/O devices ✓<br/>Disk drives ✓   Hard disk ✓</span>` : i === 5 ? html`<span>User name: ______<br/>Password: ••••••</span>` : html`<span>${scr}</span>`}</div></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 6: answer the questions, reach the leaf (Figure 4.6) ── */
  const TREE = [[0, 'Application software', ''], [1, 'Proprietary software', 'n'], [2, 'In-house developed', 'ni'], [2, 'Contract', 'no'], [1, 'Off-the-shelf software', 'y'], [2, 'Customized package', 'yc'], [3, 'In-house customized', 'yci'], [3, 'Contract customization', 'yco'], [2, 'Standard package', 'ys']];
  const ASK = {
    '': ['Does the program already exist?', 'هل البرنامج موجود وجاهز أصلًا؟', [['Yes, buy it', 'y'], ['No, it must be made', 'n']]],
    n: ['Proprietary. Who develops it?', 'كده يبقى <b>proprietary</b>. مين اللي هيعمله؟', [['Our enterprise', 'ni'], ['Another firm, for us', 'no']]],
    y: ['Off-the-shelf. Will it be modified?', 'كده يبقى <b>off-the-shelf</b>. هنعدّل فيه؟', [['Yes', 'yc'], ['No, use it as it is', 'ys']]],
    yc: ['Customized. Who modifies it?', 'كده يبقى <b>customized</b>. مين اللي هيعدّله؟', [['Our own people', 'yci'], ['An outside firm', 'yco']]] };
  const LEAF = { ni: ['In-house development:</b> software developed by an enterprise for its own use.', 'النتيجة <b>in-house development</b>: الشركة عملت البرنامج بنفسها لنفسها.'], no: ['Contract software:</b> proprietary software developed for a particular company.', 'النتيجة <b>contract software</b>: برنامج proprietary اتعمل مخصوص لشركة معينة.'], ys: ['Standard package:</b> an existing program, used without modification.', 'النتيجة <b>standard package</b>: برنامج موجود وهتستخدمه زي ما هو.'],
    yci: ['In-house customized:</b> an off-the-shelf program modified by the enterprise itself.', 'النتيجة <b>in-house customized</b>: برنامج جاهز والشركة عدّلته بنفسها.'], yco: ['Contract customization:</b> an off-the-shelf program modified externally.', 'النتيجة <b>contract customization</b>: برنامج جاهز وحد من بره هو اللي عدّله.'] };
  function Sources({ ar }) {
    const [p, setP] = useState(''), a = ASK[p], l = LEAF[p];
    return html`<figure className="fig"><div className="fig-stage"><div className="icv7-w" dir="ltr">
      <div className="icv7-tree">${TREE.map(t => html`<div key=${t[2]} className=${(p.startsWith(t[2]) ? 'icv7-on' : '') + (p === t[2] && l ? ' icv7-leaf' : '')} style=${{ marginLeft: t[0] * 22 + 'px' }}>${t[1]}</div>`)}</div>
      <div className="icv7-pick">${a ? html`<b>${a[0]}</b><div>${a[2].map(o => html`<button key=${o[1]} onClick=${() => setP(o[1])}>${o[0]}</button>`)}</div>` : html`<b>You reached a leaf of the tree.</b><div><button onClick=${() => setP('')}>↻ Start again</button></div>`}</div></div></div>
      <${Cap} en=${l ? '<b>' + l[0] : 'You need a program for your company. Answer, and follow the path in the tree.'} ar=${l ? l[1] : p ? a[1] : 'شركتك محتاجة برنامج. جاوب وامشي مع الطريق في الشجرة. ' + a[1]} showAr=${ar} /></figure>`;
  }

  /* ── section 9: the eight stages of Figure 4.15, with our own chocolate bar ── */
  function Supply({ ar }) {
    const S = [['Raw materials', 'The cocoa beans.', 'حبوب الكاكاو.'], ['Inbound logistics', 'A truck brings the beans <b>in</b> to the factory.', 'عربية بتنقل الحبوب <b>لجوه</b> المصنع.'], ['Warehouse and storage', 'The beans wait in the warehouse.', 'الحبوب مستنية في المخزن.'], ['Production', 'The beans become chocolate bars.', 'الحبوب بتتحول لشوكولاتة.'], ['Finished product storage', 'The boxes of <b>finished</b> bars are stored.', 'كراتين الشوكولاتة <b>الجاهزة</b> بتتخزن.'], ['Outbound logistics', 'A truck takes the boxes <b>out</b> to the shops.', 'عربية بتنقل الكراتين <b>لبره</b> للمحلات.'], ['Marketing and sales', 'The bars are advertised and sold.', 'الإعلان والبيع.'], ['Customer service', 'A customer has a question, and somebody answers.', 'عميل عنده سؤال وفيه حد بيرد عليه.']];
    const [i, ctl] = useSteps(8, 2800), steps = S;
    return html`<figure className="fig"><div className="fig-stage"><div className="icv7-w icv7-sc" dir="ltr">${S.map((s, j) => html`<div key=${j} className=${j === i ? 'icv7-on' : j < i ? 'icv7-past' : ''}><i>${j + 1}</i><b>${s[0]}</b></div>`)}</div></div>
      <${Cap} en=${`<b>${i + 1}. ${S[i][0]}.</b> ${S[i][1]}` + (i === 0 ? ' (Chocolate factory: our own example.)' : '')} ar=${'المرحلة ' + (i + 1) + ': ' + S[i][2] + (i === 0 ? ' (مصنع الشوكولاتة مثال من عندنا.)' : '')} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 10: the high level program of the LAB 1 figure ── */
  function Trace({ ar }) {
    const [p, setP] = useState(1.66), hi = p > 2, L = [['sale_price = ' + p.toFixed(2), 1], ['if (sale_price > 2) {', 2], ['  discount = 0.1', hi], ['}', 0], ['else {', !hi], ['  discount = 0.05', !hi], ['}', 0]];
    return html`<figure className="fig"><div className="fig-stage"><div className="icv7-w" dir="ltr">
      <pre className="icv7-code">${L.map((l, j) => html`<div key=${j} className=${l[1] ? 'icv7-on' : ''}>${l[0]}</div>`)}</pre>
      <div className="icv7-res"><span>${p.toFixed(2)} > 2 is <b>${String(hi)}</b></span><span>discount = <b>${hi ? '0.1' : '0.05'}</b></span></div>
      <label className="icv7-rg"><span>sale_price</span><b>${p.toFixed(2)}</b><input type="range" min="0.5" max="4" step="0.02" value=${p} onInput=${e => setP(+e.target.value)} onChange=${() => {}} aria-label="sale_price" /></label></div></div>
      <${Cap} en=${(p === 1.66 ? 'The value of the lab figure. ' : '') + (hi ? 'The condition is true, so the <b>if</b> part runs.' : p === 2 ? '2 is <b>not</b> greater than 2, so the <b>else</b> part runs.' : 'The condition is false, so the <b>else</b> part runs.') + ' Move the slider.'}
        ar=${(p === 1.66 ? 'ده رقم رسمة الـ lab. ' : '') + (hi ? 'الشرط true، يبقى جزء الـ <b>if</b> هو اللي بيتنفذ.' : p === 2 ? 'رقم 2 <b>مش</b> أكبر من 2، يبقى جزء الـ <b>else</b> هو اللي بيتنفذ.' : 'الشرط false، يبقى جزء الـ <b>else</b> هو اللي بيتنفذ.') + ' حرّك المؤشر.'} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => setP(1.66)}>↻ Reset</button></div></figure>`;
  }

  /* ── section 11: the three translators at work (Figure 4.16); the program and the 0s and 1s are our own drawing ── */
  const HL = ['a = 5', 'b = a + 2', 'print b'], AS = ['LOAD 5', 'ADD 2', 'PRINT'], B2 = ['10010110 01101001', '11010010 00101101', '01110100 10001011'], B1 = ['10010110', '11010010', '01110100'];
  function Translators({ ar }) {
    // [mode, source lit, object lines shown, what the CPU does, output, en, ar]
    const S = [
      [0, 'all', 0, 'waiting', '', '<b>Compiler.</b> The source program is in a high level language. (Our own tiny program; the 0s and 1s are only a drawing.)', 'الـ <b>compiler</b>: الـ source program مكتوب high level. (برنامج صغير من عندنا، والأصفار والوحايد مجرد رسم.)'],
      [0, 'all', 3, 'waiting', '', '<b>Stage 1, convert program:</b> the complete program becomes a complete set of binary instructions, <b>at once</b>.', 'المرحلة الأولى: البرنامج <b>كله</b> بيتحول لتعليمات binary <b>مرة واحدة</b>. ولسه مفيش حاجة اتنفذت.'],
      [0, '', 3, 'executes the whole program', '7', '<b>Stage 2, execute program:</b> the CPU executes the converted program in its entirety.', 'المرحلة التانية: الـ CPU بينفذ البرنامج المترجم <b>كله</b>.'],
      [1, 0, 1, 'executes line 1', '', '<b>Interpreter.</b> It translates line 1, and this line runs directly.', 'الـ <b>interpreter</b>: بيترجم السطر الأول، والسطر ده بيتنفذ على طول.'],
      [1, 1, 2, 'executes line 2', '', 'Then line 2: translate, run. <b>Line by line, while the program is running.</b>', 'وبعده السطر التاني: ترجمة وتنفيذ. يعني <b>سطر سطر والبرنامج شغال</b>.'],
      [1, 2, 3, 'executes line 3', '7', 'Then line 3. Same result, another way. It does not normally save a separate object file. ‡', 'وبعده السطر التالت. نفس النتيجة بطريقة تانية. وعادة مش بيحفظ ملف object منفصل. ‡'],
      [2, 'all', 3, 'waiting', '', '<b>Assembler.</b> The source is <b>assembly</b>. One assembly instruction usually becomes one machine instruction. ‡', 'الـ <b>assembler</b>: الـ source هنا <b>assembly</b>. وتعليمة واحدة بتبقى غالبًا تعليمة machine واحدة. ‡']
    ];
    const [i, ctl] = useSteps(7, 4200), s = S[i], N = ['Compiler', 'Interpreter', 'Assembler'], src = s[0] === 2 ? AS : HL, bin = s[0] === 2 ? B1 : B2;
    return html`<figure className="fig"><div className="fig-stage"><div className="icv7-w" dir="ltr">
      <div className="icv7-tabs" role="group" aria-label="Translators">${N.map((n, j) => html`<button key=${n} aria-pressed=${String(j === s[0])} onClick=${() => ctl.go([0, 3, 6][j])}>${n}</button>`)}</div>
      <div className="icv7-tr"><div><p>Source program (${s[0] === 2 ? 'assembly' : 'high level'})</p>${src.map((l, j) => html`<span key=${j} className=${s[1] === 'all' || s[1] === j ? 'icv7-on' : ''}>${l}</span>`)}</div>
        <div><p>${s[0] === 1 ? 'Machine code, line by line' : 'Object program (machine language)'}</p>${bin.map((l, j) => html`<span key=${j} className=${j < s[2] ? (s[0] !== 1 || s[1] === j ? 'icv7-on' : '') : 'icv7-e'}>${j < s[2] ? l : ''}</span>`)}</div></div>
      <div className="icv7-run"><span>CPU: ${s[3]}</span><b>output: ${s[4] || '...'}</b></div></div></div>
      <${Cap} en=${s[5]} ar=${s[6]} showAr=${ar} /><${Bar} steps=${S} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 12: objects, encapsulation, polymorphism, inheritance, reusable code (Figure 4.17); the car and the shapes are ours ── */
  function Oop({ ar }) {
    const steps = [
      { en: 'Loose items: some <b>data</b>, and some <b>actions</b> that can be performed on the data. (The car is our own example.)', ar: 'حاجات متفرقة: <b>بيانات</b>، و <b>أفعال</b> بتتعمل على البيانات. (العربية مثال من عندنا.)' },
      { en: '<b>Encapsulation:</b> group items into an <b>object</b>.', ar: 'الـ <b>Encapsulation</b>: تجمّع الحاجات دي جوه <b>object</b> واحد.' },
      { en: '<b>Polymorphism:</b> one procedure can work with multiple objects.', ar: 'الـ <b>Polymorphism</b>: نفس الـ procedure بيشتغل مع كذا object.' },
      { en: '<b>Inheritance:</b> an object in a particular class gets attributes of that class.', ar: 'الـ <b>Inheritance</b>: الـ object اللي في class معين بياخد صفات الـ class ده.' },
      { en: '<b>Reusable code:</b> existing objects + new objects give a new object-oriented program.', ar: 'الـ <b>Reusable code</b>: تاخد objects موجودة وتزود objects جديدة، فيطلع برنامج جديد.' }
    ];
    const [i, ctl] = useSteps(5, 3800), O = (t, s, c) => html`<div className=${'icv7-o' + (c || '')}><b>${t}</b>${s}</div>`, P = x => html`<div className="icv7-row icv7-pl" aria-hidden="true">${x}</div>`;
    const scene = [
      html`<div className="icv7-row">${O('data', 'color')}${O('action', 'start')}</div><div className="icv7-row">${O('action', 'stop')}${O('data', 'speed')}</div>`,
      html`<div className="icv7-row">${O('object: car', html`data: color, speed<br/>actions: start, stop`, ' icv7-big')}</div>`,
      html`<div className="icv7-row">${O('procedure: draw', 'written once', ' icv7-big')}</div>${P('↙  ↓  ↘')}<div className="icv7-row">${O('circle', 'object')}${O('square', 'object')}${O('line', 'object')}</div>`,
      html`<div className="icv7-row">${O('class: car', 'attributes: color, speed', ' icv7-big')}</div>${P('↓')}<div className="icv7-row">${O('object: my car', 'gets color, speed')}</div>`,
      html`<div className="icv7-row">${O('existing objects', 'bought, or designed internally')}<span className="icv7-pl">+</span>${O('new objects', 'written now', ' icv7-new')}</div>${P('↓')}<div className="icv7-row">${O('new object-oriented program', 'built easily and efficiently', ' icv7-big')}</div>`
    ][i];
    return html`<figure className="fig"><div className="fig-stage"><div className="icv7-w icv7-ob" dir="ltr">${scene}</div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 13: how each kind travels and replicates ── */
  function Malware({ ar }) {
    const S = [
      [0, 'A <b>virus</b> piggybacks on a real program, such as a spreadsheet program.', 'الـ <b>virus</b> بيركب على برنامج حقيقي، زي برنامج spreadsheet.'],
      [0, 'It reproduces by <b>attaching to other programs</b>.', 'وبيتكاثر لما <b>يلزق في برامج تانية</b>.'],
      [1, 'An <b>e-mail virus</b> travels as an <b>attachment</b> to e-mail messages.', 'الـ <b>e-mail virus</b> بيسافر كـ <b>attachment</b> في رسالة إيميل.'],
      [1, 'It automatically mails itself to dozens of people in the victim\'s <b>address book</b>.', 'وبيبعت نفسه أوتوماتيك لعشرات الناس في الـ <b>address book</b> بتاع الضحية.'],
      [2, 'A <b>Trojan horse</b> claims to do one thing. It may claim to be a game.', 'الـ <b>Trojan horse</b> بيدّعي إنه حاجة، وممكن يدّعي إنه لعبة.'],
      [2, 'It does damage <b>when you run it</b>. It does not replicate itself. ‡', 'وبيعمل ضرر <b>لما تشغله</b>. ومش بيكرر نفسه. ‡'],
      [3, 'A <b>worm</b> scans the network for another machine that has a specific <b>security hole</b>.', 'الـ <b>worm</b> بيمسح الشبكة ويدور على جهاز تاني فيه <b>ثغرة</b> معينة.'],
      [3, 'It uses that hole to <b>replicate itself</b>. The machines without the hole are not reached.', 'وبيستخدم الثغرة دي عشان <b>يكرر نفسه</b>. والأجهزة اللي مفيهاش الثغرة مش بيوصلها.']
    ];
    const [i, ctl] = useSteps(8, 3400), k = S[i][0], b = i % 2, M = (t, s, x) => html`<div className=${'icv7-m' + (x ? ' icv7-x' : '')}>${t}<small>${s}</small></div>`, D = html`<div className="icv7-row icv7-pl" aria-hidden="true">↓</div>`;
    const scene = [
      () => html`<div className="icv7-row">${M('Spreadsheet', '+ virus', 1)}</div>${D}<div className="icv7-row">${['Word processor', 'Database'].map(n => html`<span key=${n}>${M(n, b ? '+ virus' : 'clean', b)}</span>`)}</div>`,
      () => html`<div className="icv7-row">${M('E-mail message', 'attachment: virus', 1)}</div>${D}<div className="icv7-row">${M("Victim's address book", 'dozens of people')}</div><div className="icv7-row">${['A friend', 'A boss', 'A cousin'].map(n => html`<span key=${n}>${M(n, b ? 'gets the e-mail' : 'no mail', b)}</span>`)}</div>`,
      () => html`<div className="icv7-row">${M(b ? 'Damage!' : 'FREE GAME', b ? 'files deleted (our example)' : 'click to run', b)}</div>${D}<div className="icv7-row">${M(b ? 'It was a Trojan horse' : 'It says: I am a game', b ? 'you ran it yourself' : 'is it true?')}</div>`,
      () => html`<div className="icv7-net">${[['PC 1', 1, 1], ['PC 2', 0], ['PC 3', 1], ['PC 4', 0], ['PC 5', 1], ['PC 6', 0]].map(m => { const x = m[2] || (b && m[1]); return html`<span key=${m[0]}>${M(m[0], x ? 'worm' : m[1] ? 'has the hole' : 'no hole', x)}</span>`; })}</div>`
    ][k]();
    return html`<figure className="fig"><div className="fig-stage"><div className="icv7-w" dir="ltr">
      <div className="icv7-tabs icv7-t4" role="group" aria-label="Kinds">${['Virus', 'E-mail virus', 'Trojan', 'Worm'].map((n, j) => html`<button key=${n} aria-pressed=${String(j === k)} onClick=${() => ctl.go(j * 2)}>${n}</button>`)}</div>
      <div className="icv7-ms">${scene}</div></div></div>
      <${Cap} en=${S[i][1]} ar=${S[i][2]} showAr=${ar} /><${Bar} steps=${S} i=${i} ctl=${ctl} /></figure>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'ic-os-request': Request, 'ic-tasking': Tasking, 'ic-os-columns': Columns, 'ic-boot': Boot, 'ic-software-sources': Sources, 'ic-supply-chain': Supply, 'ic-discount': Trace, 'ic-translators': Translators, 'ic-oop': Oop, 'ic-malware': Malware });
})();

/* ── part L8 ── */
/* ── part L8 ── */
// ── the flowchart engine: one pseudocode text gives the numbered lines, the drawing and the run, so the three can never disagree ──
window.ICFLOW = window.ICFLOW || (function () {
  const CW = '20,26,43,64,58,66,67,24,30,30,49,55,28,46,29,40,65,35,54,54,60,54,56,52,55,56,27,27,55,55,55,51,74,70,62,68,74,59,57,77,71,27,49,67,55,84,72,79,60,82,63,56,62,69,70,98,70,67,59,34,40,34,45,48,29,58,58,49,58,53,40,57,55,23,24,51,23,86,55,56,58,58,42,43,38,52,51,75,51,52,45,33,28,33,55'.split(',').map(Number);
  const FS = 13, tw = s => [...s].reduce((a, c) => a + (CW[c.charCodeAt(0) - 32] || 60), 0) * FS / 100 * 1.02;

  /* expressions: numbers, "text", names, + - * / mod ^, sqrt( ), comparisons */
  const lex = s => { const o = [], re = /\s*(?:(\d+(?:\.\d+)?)|"([^"]*)"|([A-Za-z_]\w*)|(<=|>=|<>|[-+*\/^()=<>,]))/y; let m; re.lastIndex = 0; s = s.trim();
    while (re.lastIndex < s.length) { m = re.exec(s); if (!m) throw new Error('cannot read: ' + s); o.push(m[1] != null ? { n: +m[1] } : m[2] != null ? { s: m[2] } : m[3] ? (m[3] === 'mod' ? { op: 'mod' } : { v: m[3] }) : { op: m[4] }); } return o; };
  function expr(src) {
    const t = lex(src); let p = 0; const is = o => t[p] && t[p].op === o, eat = o => { if (!is(o)) throw new Error('expected ' + o + ' in ' + src); p++; };
    const atom = () => { const x = t[p++]; if (!x) throw new Error('unfinished: ' + src); if (x.n != null) return { n: x.n }; if (x.s != null) return { s: x.s };
      if (x.v) { if (x.v === 'sqrt') { eat('('); const a = sum(); eat(')'); return { f: 'sqrt', a }; } return { v: x.v }; }
      if (x.op === '(') { const a = sum(); eat(')'); return { par: a }; } if (x.op === '-') return { neg: pow() }; throw new Error('cannot read: ' + src); };
    const pow = () => { let a = atom(); while (is('^')) { p++; a = { op: '^', a, b: atom() }; } return a; };
    const mul = () => { let a = pow(); while (is('*') || is('/') || is('mod')) { const op = t[p++].op; a = { op, a, b: pow() }; } return a; };
    const sum = () => { let a = mul(); while (is('+') || is('-')) { const op = t[p++].op; a = { op, a, b: mul() }; } return a; };
    const cmp = () => { const a = sum(); if (t[p] && ['<', '>', '=', '<=', '>=', '<>'].includes(t[p].op)) { const op = t[p++].op; return { op, a, b: sum(), cmp: 1 }; } return a; };
    const list = [cmp()]; while (is(',')) { p++; list.push(cmp()); } if (p < t.length) throw new Error('cannot read: ' + src); return list;
  }
  const fmt = v => typeof v === 'number' ? String(+v.toFixed(3)) : String(v);
  const ev = (e, V) => { if (e.n != null) return e.n; if (e.s != null) return e.s; if (e.v) { if (V[e.v] === undefined) throw new Error(e.v + ' has no value yet'); return V[e.v]; } if (e.par) return ev(e.par, V); if (e.neg) return -ev(e.neg, V);
    if (e.f) { const a = ev(e.a, V); if (a < 0) throw new Error('the square root of ' + fmt(a) + ' is not a real number'); return Math.sqrt(a); }
    const a = ev(e.a, V), b = ev(e.b, V); switch (e.op) { case '+': return a + b; case '-': return a - b; case '*': return a * b; case '/': if (b === 0) throw new Error('division by zero'); return a / b; case 'mod': return ((a % b) + b) % b; case '^': return a ** b;
      case '<': return a < b; case '>': return a > b; case '=': return Math.abs(a - b) < 1e-9; case '<=': return a <= b; case '>=': return a >= b; case '<>': return a !== b; } };
  // the expression with the values put in place of the names
  const put = (e, V) => e.n != null ? fmt(e.n) : e.s != null ? '"' + e.s + '"' : e.v ? (typeof V[e.v] === 'number' && V[e.v] < 0 ? '(' + fmt(V[e.v]) + ')' : fmt(V[e.v])) : e.par ? '(' + put(e.par, V) + ')' : e.neg ? '-' + put(e.neg, V) : e.f ? 'sqrt(' + put(e.a, V) + ')' : put(e.a, V) + (e.op === '^' ? '^' : ' ' + e.op + ' ') + put(e.b, V);

  /* the pseudocode, exactly as in the notes ("Step 4: If N mod 2 = 0 then") */
  function parse(text) {
    const raw = text.replace(/\n+$/, '').split('\n').map(l => { const m = /^\s*(?:Step (\d+):)?\s*(.*?)\s*$/.exec(l); return { step: m[1] ? +m[1] : null, t: m[2] }; });
    const lines = raw.map((l, i) => ({ step: l.step, t: l.t, d: 0, i })); let p = 0, id = 0; const node = o => Object.assign({ id: id++ }, o);
    const block = (stop, d) => { const out = []; while (p < lines.length && !stop.test(lines[p].t)) { const L = lines[p], t = L.t; L.d = d; let m;
      if (/^(Start|End)$/.test(t)) { out.push(node({ k: 'end', t, line: p++ })); }
      else if (m = /^If (.*) go to Step (\d+)$/i.exec(t)) { const j = out.findIndex(n => lines[n.line].step === +m[2]); if (j < 0) throw new Error('no step ' + m[2]); const body = out.splice(j); const n = node({ k: 'until', t: m[1] + ' ?', c: expr(m[1])[0], body, line: p++ }); out.push(n); }
      else if (m = /^If \(?(.*?)\)? then$/i.exec(t)) { const n = node({ k: 'if', t: m[1] + ' ?', c: expr(m[1])[0], line: p++ }); n.a = block(/^(else|endif)$/i, d + 1); n.b = []; if (/^else$/i.test(lines[p].t)) { lines[p].d = d; p++; n.b = block(/^endif$/i, d + 1); } if (!lines[p]) throw new Error('no Endif'); lines[p].d = d; p++; out.push(n); }
      else if (m = /^While (.*) do$/i.exec(t)) { const n = node({ k: 'while', t: m[1] + ' ?', c: expr(m[1])[0], line: p++ }); n.body = block(/^end while$/i, d + 1); if (!lines[p]) throw new Error('no End while'); lines[p].d = d; n.last = p++; out.push(n); }
      else if (m = /^Input (.*)$/.exec(t)) { out.push(node({ k: 'in', t, v: m[1].split(/\s*,\s*/), line: p++ })); }
      else if (m = /^Print (.*)$/.exec(t)) { out.push(node({ k: 'out', t, e: expr(m[1]), line: p++ })); }
      else if (m = /^([A-Za-z]\w*) = (.*)$/.exec(t)) { out.push(node({ k: 'set', t, v: m[1], e: expr(m[2])[0], line: p++ })); }
      else throw new Error('cannot read the line: ' + t); } return out; };
    const body = block(/^$a/, 0); return { lines, body };
  }

  /* run it: every step = { id, line, V (values after the step), out (screen so far), why, yes } */
  function run(prog, inputs, cap = 600) {
    const V = {}, out = [], steps = [], q = inputs.slice(); let err = null; const STOP = {};
    const add = (n, o) => { steps.push(Object.assign({ id: n.id, k: n.k, t: n.t, line: n.line, V: Object.assign({}, V), out: out.slice(), left: q.length }, o)); if (steps.length >= cap) { err = 'cap'; throw STOP; } };
    const go = list => { for (const n of list) { try {
      if (n.k === 'end') add(n, {});
      else if (n.k === 'in') { const got = []; for (const v of n.v) { if (!q.length) { err = 'input'; add(n, { got, miss: v }); throw STOP; } V[v] = q.shift(); got.push([v, fmt(V[v])]); } add(n, { got, ch: n.v }); }
      else if (n.k === 'set') { const w = put(n.e, V), r = ev(n.e, V); V[n.v] = r; add(n, { ch: [n.v], w, r: fmt(r) }); }
      else if (n.k === 'out') { const s = n.e.map(e => fmt(ev(e, V)).trim()).join(' '); out.push(s); add(n, { say: s }); }
      else if (n.k === 'if') { const y = ev(n.c, V); add(n, { yes: y, w: put(n.c, V) }); go(y ? n.a : n.b); }
      else if (n.k === 'while') { for (;;) { const y = ev(n.c, V); add(n, { yes: y, w: put(n.c, V) }); if (!y) break; go(n.body); } }
      else if (n.k === 'until') { for (;;) { go(n.body); const y = ev(n.c, V); add(n, { yes: y, w: put(n.c, V) }); if (!y) break; } }
    } catch (e) { if (e === STOP) throw e; err = e.message; add(n, { bad: e.message }); throw STOP; } } };
    try { go(prog.body); } catch (e) { if (e !== STOP) throw e; } return { steps, err, V, out };
  }
  // what the user sees on the screen without the questions ("Enter ...")
  const shown = r => r.out.filter(s => !/^Enter /.test(s));

  /* the drawing: standard symbols on a vertical axis x = 0, joined by lines with arrows */
  const GAP = 24, J = 13, DH = 46, BH = 30;
  let WR = 999;   // the widest text line of the moment: a drawing that is too wide for a phone is drawn again with its long texts on two lines
  const lines = n => { if (tw(n.t) <= WR || isD(n)) return [n.t]; const o = ['']; n.t.split(' ').forEach((w, i) => { const l = o[o.length - 1]; if (l && tw(l + ' ' + w) > WR && w.length > 1) o.push(w); else o[o.length - 1] = l ? l + ' ' + w : w; }); return o; };
  const size = n => { const l = lines(n), w = Math.max(...l.map(tw)), h = BH + (l.length - 1) * 16; return n.k === 'end' ? { w: Math.max(70, w + 34), h } : n.k === 'in' || n.k === 'out' ? { w: w + 30, h } : n.k === 'set' ? { w: w + 20, h } : { w: Math.max(70, w / 0.75 + 6), h: DH }; };
  const isD = n => n.k === 'if' || n.k === 'while' || n.k === 'until';
  function draw(prog, max = 270) { let d; for (const w of [999, 200, 190, 180, 170, 160, 150, 142, 134, 126, 118, 110, 102, 94, 86, 78]) { WR = w; d = draw1(prog); if (d.W <= max) break; } return d; }
  function draw1(prog) {
    let N, Ed;
    const join = (opens, x, y, id) => { const yj = y - J; for (const o of opens) { const [px] = o.pts[o.pts.length - 1]; if (Math.abs(px - x) > 0.1) o.pts.push([px, yj], [x, yj]); if (id != null) { o.pts.push([x, y]); Ed.push({ from: o.from, to: id, label: o.label, pts: o.pts }); } } };
    const put1 = (n, x, y) => { const s = size(n); N.push({ id: n.id, k: n.k, t: n.t, ls: lines(n), x, y: y + s.h / 2, w: s.w, h: s.h }); return s; };
    // returns { y: bottom, L, R: extents, opens }
    function seq(list, x, y, opens) { let L = x, R = x; const grow = (a, b) => { L = Math.min(L, a); R = Math.max(R, b); };
      list.forEach((n, i) => { if (i || opens.length) y += opens.length && (i || opens[0].gap !== 0) ? GAP : 0; const r = one(n, x, y, opens); y = r.y; opens = r.opens; grow(r.L, r.R); }); return { y, L, R, opens }; }
    const dry = (list, x = 0) => { const a = N, b = Ed; N = []; Ed = []; const r = seq(list, x, 0, []); N = a; Ed = b; return r; };
    function one(n, x, y, opens) {
      if (n.k === 'until') { const y0 = y, r = seq(n.body, x, y, opens.map(o => Object.assign(o, { gap: 0 }))), s = size(n), yd = r.y + GAP; join(r.opens, x, yd, n.id); put1(n, x, yd); const xl = Math.min(r.L - 12, x - s.w / 2 - 25), ym = yd + s.h / 2, first = firstId(n.body[0]);
        Ed.push({ from: n.id, to: first, label: 'Yes', pts: [[x - s.w / 2, ym], [xl, ym], [xl, y0 - J], [x, y0 - J], [x, y0]], back: 1 }); return { y: yd + s.h, L: xl, R: Math.max(r.R, x + s.w / 2), opens: [{ from: n.id, label: 'No', pts: [[x, yd + s.h]] }] }; }
      join(opens, x, y, n.id); const s = put1(n, x, y), yb = y + s.h, ym = y + s.h / 2, hw = s.w / 2;
      if (!isD(n)) return { y: yb, L: x - hw, R: x + hw, opens: n.t === 'End' ? [] : [{ from: n.id, label: null, pts: [[x, yb]] }] };
      if (n.k === 'while') { const r = seq(n.body, x, yb, [{ from: n.id, label: 'Yes', pts: [[x, yb]] }]), xl = Math.min(r.L, x - hw) - 12, xr = Math.max(r.R + 12, x + hw + 21), yk = r.y + 11;
        for (const o of r.opens) { const [px, py] = o.pts[o.pts.length - 1]; const pts = o.pts.concat([[px, yk], [xl, yk], [xl, y - J], [x, y - J], [x, y]]); Ed.push({ from: o.from, to: n.id, label: o.label, pts, back: 1 }); }
        return { y: yk, L: xl, R: xr, opens: [{ from: n.id, label: 'No', pts: [[x + hw, ym], [xr, ym], [xr, yk]] }] }; }
      // IF without Else: Yes goes down, No goes round the steps
      if (!n.b.length) { const r = seq(n.a, x, yb, [{ from: n.id, label: 'Yes', pts: [[x, yb]] }]), xr = Math.max(r.R + 12, x + hw + 21); return { y: r.y, L: Math.min(r.L, x - hw), R: xr, opens: r.opens.concat({ from: n.id, label: 'No', pts: [[x + hw, ym], [xr, ym], [xr, r.y]] }) }; }
      const A = dry(n.a), B = dry(n.b), W = 264;
      // two short branches side by side
      const da = Math.max(A.R + 7, hw + 18), db = Math.max(-B.L + 7, hw + 18);
      if (da - A.L + db + B.R <= W && !n.a.some(isD) && !n.b.some(isD)) { const xa = x - da, xb = x + db, y1 = yb + 12;
        const ra = seq(n.a, xa, y1, [{ from: n.id, label: 'Yes', pts: [[x - hw, ym], [xa, ym]], gap: 0 }]), rb = seq(n.b, xb, y1, [{ from: n.id, label: 'No', pts: [[x + hw, ym], [xb, ym]], gap: 0 }]);
        return { y: Math.max(ra.y, rb.y), L: Math.min(ra.L, x - hw), R: Math.max(rb.R, x + hw), opens: ra.opens.concat(rb.opens) }; }
      // a ladder: every Yes answer in a box on the right, No goes down
      const chain = [n]; while (chain[chain.length - 1].b.length === 1 && chain[chain.length - 1].b[0].k === 'if' && chain[chain.length - 1].b[0].b.length) chain.push(chain[chain.length - 1].b[0]);
      if (chain.every(c => c.a.length === 1 && !isD(c.a[0]))) { const ch = Math.max(...chain.map(c => size(c).w / 2)), bw = Math.max(...chain.map(c => size(c.a[0]).w)), xB = x + ch + 26, last = chain[chain.length - 1], E = dry(last.b), l = Math.min(-ch, E.L), r = Math.max(xB - x + bw, E.R) + 11;
        if (r - l <= 274) { const xr = x + r, ex = []; let yy = y; chain.forEach((c, i) => { const cs = size(c), cy = yy + cs.h / 2, bs = size(c.a[0]); if (i) { Ed.push({ from: chain[i - 1].id, to: c.id, label: 'No', pts: [[x, yy - GAP], [x, yy]] }); put1(c, x, yy); }
            N.push({ id: c.a[0].id, k: c.a[0].k, t: c.a[0].t, ls: lines(c.a[0]), x: xB + bs.w / 2, y: cy, w: bs.w, h: bs.h }); const sl = c.a[0].k === 'out' || c.a[0].k === 'in' ? 5 : 0; Ed.push({ from: c.id, to: c.a[0].id, label: 'Yes', pts: [[x + cs.w / 2, cy], [xB + sl, cy]] }); ex.push({ from: c.a[0].id, label: null, pts: [[xB + bs.w - sl, cy], [xr, cy]] }); yy += cs.h + GAP; });
          const rr = seq(last.b, x, yy - GAP, [{ from: last.id, label: 'No', pts: [[x, yy - GAP]] }]); return { y: rr.y, L: x + l, R: xr, opens: rr.opens.concat(ex.map(o => (o.pts.push([xr, rr.y]), o))) }; } }
      // the general way (as in the notes): Yes block first, then the No block under it
      const ra = seq(n.a, x, yb, [{ from: n.id, label: 'Yes', pts: [[x, yb]] }]), xr = Math.max(ra.R + 12, x + hw + 21), yk = ra.y + 10, ye = yk + 10 + J;
      const rb = seq(n.b, x, ye, [{ from: n.id, label: 'No', pts: [[x + hw, ym], [xr, ym], [xr, ye - J]], gap: 0 }]), xl = Math.min(ra.L, rb.L, x - hw) - 12;
      const oa = ra.opens.map(o => { const [px] = o.pts[o.pts.length - 1]; o.pts.push([px, yk], [xl, yk], [xl, rb.y]); return o; });
      return { y: rb.y, L: xl, R: Math.max(xr, rb.R), opens: oa.concat(rb.opens) };
    }
    const firstId = n => n.k === 'until' ? firstId(n.body[0]) : n.id;
    N = []; Ed = []; const r = seq(prog.body, 0, 2, []); const L = Math.min(r.L, ...N.map(q => q.x - q.w / 2)) - 3, R = Math.max(r.R, ...N.map(q => q.x + q.w / 2)) + 3;
    N.forEach(q => { q.x -= L; }); Ed.forEach(e => { e.pts = e.pts.map(([a, b]) => [a - L, b]).filter((q, i, z) => !i || Math.abs(q[0] - z[i - 1][0]) > 0.1 || Math.abs(q[1] - z[i - 1][1]) > 0.1); }); return { N, Ed, W: Math.ceil(R - L), H: Math.ceil(r.y + 3) };
  }
  // outline of one symbol
  const shape = (k, x, y, w, h) => { const a = x - w / 2, b = x + w / 2, t = y - h / 2, u = y + h / 2; return k === 'in' || k === 'out' ? `M${a + 10} ${t}H${b}L${b - 10} ${u}H${a}Z` : k === 'set' ? `M${a} ${t}H${b}V${u}H${a}Z` : k === 'end' ? `M${a} ${y}A${w / 2} ${h / 2} 0 1 1 ${b} ${y}A${w / 2} ${h / 2} 0 1 1 ${a} ${y}Z` : `M${x} ${t}L${b} ${y}L${x} ${u}L${a} ${y}Z`; };
  return { parse, run, shown, draw, shape, expr, fmt, tw, size, FS };
})();
// Introduction to Computer Science visuals, Lecture 8 (algorithms, pseudocode, flowcharts). Every flowchart is drawn, numbered and run from the same pseudocode text as in the notes.
(function () {
  const { useState, useEffect, useRef, useMemo, useLayoutEffect } = React;
  const { html, useSteps, Cap, Bar, pop, calm } = window.FIGKIT, F = window.ICFLOW;
  const CSS = `
.icv8-w{ max-width:560px; margin:0 auto; color:var(--ink); font-family:var(--body); }
.icv8-svg{ display:block; margin:0 auto; max-width:100% !important; height:auto; }
.icv8-svg text{ fill:var(--ink); font:500 13px var(--body); } .icv8-big text{ font-size:15px; } .icv8-svg text.icv8-yn{ fill:var(--fig-k, var(--k-ics)); font-weight:700; } .icv8-svg text.icv8-bad{ fill:var(--pen); font-weight:700; }
.icv8-sh{ fill:var(--paper); stroke:var(--graphite); stroke-width:1.5; transition:fill .25s, stroke .25s; }
.icv8-sh.icv8-seen{ stroke:var(--fig-k, var(--k-ics)); } .icv8-sh.icv8-on{ fill:color-mix(in srgb, var(--fig-k, var(--k-ics)) 24%, var(--paper)); stroke:var(--fig-k, var(--k-ics)); stroke-width:2.6; } .icv8-sh.icv8-x{ stroke:var(--pen); stroke-width:2.4; }
.icv8-ln{ fill:none; stroke:var(--graphite); stroke-width:1.5; stroke-linejoin:round; } .icv8-ln.icv8-on{ stroke:var(--fig-k, var(--k-ics)); stroke-width:3; } .icv8-hd{ fill:var(--graphite); } .icv8-hd.icv8-on{ fill:var(--fig-k, var(--k-ics)); }
.icv8-top{ display:grid; gap:6px; margin:0 0 8px; }
.icv8-top select, .icv8-top input{ font:600 .86rem/1.2 var(--body); min-height:36px; width:100%; min-width:0; padding:5px 8px; border:1.5px solid var(--line); border-radius:8px; background:var(--paper); color:var(--ink); }
.icv8-vals{ display:flex; flex-wrap:wrap; gap:5px; align-items:center; font-size:.82rem; } .icv8-vals label{ flex:1 1 130px; display:flex; gap:6px; align-items:center; } .icv8-vals label span{ white-space:nowrap; color:var(--graphite); }
.icv8-vals button{ font:600 .8rem/1 var(--body); min-height:34px; padding:0 9px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; } .icv8-vals button[aria-pressed="true"]{ background:var(--fig-s, var(--s-ics)); border-color:transparent; color:#fff; }
.icv8-main{ display:grid; gap:8px; align-items:start; } .icv8-main.icv8-side{ grid-template-columns:auto minmax(0,1fr); }
.icv8-view{ position:relative; max-height:372px; overflow-y:auto; overflow-x:hidden; scrollbar-width:thin; overscroll-behavior:auto; } .icv8-view.icv8-all{ max-height:none; }
@media (min-width:900px){ .icv8-view{ max-height:470px; } } .hfb .icv8-view{ max-height:216px; } .hfb .icv8-code{ max-height:80px; } .hfb .icv8-side .icv8-view, .hfb .icv8-side .icv8-code{ max-height:300px; overflow-y:auto; } .hfb .icv8-hasc .icv8-view, .hfb .icv8-hasc .icv8-code{ max-height:176px; } .hfb .icv8-hasc .icv8-c{ line-height:1.3; }
.icv8-code{ position:relative; max-height:96px; overflow-y:auto; overflow-x:hidden; scrollbar-width:thin; border:1px solid var(--line); border-radius:8px; background:var(--paper-2); padding:4px 0; font-size:.8rem; line-height:1.34; }
.icv8-side .icv8-code{ max-height:none; overflow:visible; } .icv8-code.icv8-all{ max-height:none; }
.icv8-code > div{ display:grid; grid-template-columns:19px minmax(0,1fr); gap:3px; padding:2px 5px 2px 2px; border-left:3px solid transparent; } .icv8-code > div > i{ font-style:normal; text-align:right; color:var(--graphite); font-size:.95em; }
.icv8-code > div.icv8-on{ background:color-mix(in srgb, var(--fig-k, var(--k-ics)) 20%, var(--paper)); border-left-color:var(--fig-k, var(--k-ics)); font-weight:600; }
.icv8-c{ margin:8px 0 0; border:1px solid var(--line); border-radius:8px; background:var(--paper-2); padding:5px 0; font:500 11.6px/1.5 var(--mono); overflow:hidden; } .icv8-c > div{ padding:0 6px; white-space:pre-wrap; border-left:3px solid transparent; } .icv8-c > div.icv8-on{ background:color-mix(in srgb, var(--fig-k, var(--k-ics)) 20%, var(--paper)); border-left-color:var(--fig-k, var(--k-ics)); }
.icv8-st{ display:grid; grid-template-columns:minmax(0,1.15fr) minmax(0,1fr); gap:8px; margin-top:8px; } .icv8-st > div{ border:1px solid var(--line); border-radius:8px; background:var(--paper); padding:5px 7px; min-height:56px; } .icv8-st p{ margin:0 0 3px; font:700 .75rem/1.2 var(--body); color:var(--graphite); }
.icv8-vars{ display:flex; flex-wrap:wrap; gap:4px; } .icv8-vars span{ font:600 .82rem/1.2 var(--body); border:1.5px solid var(--line); border-radius:6px; padding:2px 6px; overflow-wrap:anywhere; } .icv8-vars span.icv8-on{ border-color:var(--fig-k, var(--k-ics)); background:color-mix(in srgb, var(--fig-k, var(--k-ics)) 20%, var(--paper)); }
.icv8-scr{ font:600 .82rem/1.35 var(--body); overflow-wrap:anywhere; } .icv8-scr div:last-child{ color:var(--fig-k, var(--k-ics)); }
.icv8-tr{ margin:4px auto 0; border-collapse:collapse; font:600 .84rem/1.2 var(--body); } .icv8-trw{ padding:0 0 12px; } .icv8-trw p{ margin:0; text-align:center; font:700 .78rem/1.3 var(--body); color:var(--graphite); } .icv8-tr td, .icv8-tr th{ border:1px solid var(--line); padding:3px 9px; text-align:center; } .icv8-tr th{ background:var(--paper-2); } .icv8-tr tr:last-child td{ color:var(--fig-k, var(--k-ics)); }
.icv8-b{ gap:5px !important; } .icv8-b .fig-btn{ padding:5px 9px; font-size:.82rem; } .hfb .icv8-b .icv8-tall{ display:none; }
.icv8-ct{ align-self:center; font-size:.8rem; color:var(--graphite); white-space:nowrap; }
.icv8-g{ display:grid; grid-template-columns:repeat(4, minmax(0,1fr)); gap:6px; } .icv8-g button{ border:1.5px solid var(--line); border-radius:9px; background:var(--paper); color:var(--ink); padding:6px 2px; min-height:70px; cursor:pointer; font:600 .75rem/1.2 var(--body); } .icv8-g button[aria-pressed="true"]{ border-color:var(--fig-k, var(--k-ics)); box-shadow:0 0 0 1.5px var(--fig-k, var(--k-ics)); } .icv8-g svg{ display:block; width:56px !important; height:34px !important; margin:0 auto 4px !important; }
.icv8-g.icv8-g2{ grid-template-columns:repeat(2, minmax(0,1fr)); } .icv8-g2 button{ min-height:44px; display:flex; align-items:center; gap:6px; padding:4px 5px; font-size:.77rem; text-align:left; } .icv8-g2 svg{ flex:none; width:36px !important; height:28px !important; margin:0 !important; }
.icv8-card{ border:1.5px solid var(--fig-k, var(--k-ics)); border-radius:9px; background:var(--paper); padding:8px 11px; margin-top:8px; font-size:.88rem; line-height:1.4; min-height:112px; } .icv8-card b.icv8-t{ display:block; font-size:1rem; color:var(--fig-k, var(--k-ics)); }
.icv8-hit{ cursor:pointer; } .icv8-hit:focus-visible .icv8-sh{ stroke-width:3; } .icv8-num{ fill:var(--pen); } .icv8-svg text.icv8-nt{ fill:#fff; font-weight:800; } :root[data-theme="dark"] .icv8-svg text.icv8-nt{ fill:#111; }
.icv8-dot{ fill:var(--pen); }
@media (prefers-reduced-motion: reduce){ .icv8-sh{ transition:none; } }
`;
  if (!document.getElementById('icv8-css')) { const s = document.createElement('style'); s.id = 'icv8-css'; s.textContent = CSS; document.head.appendChild(s); }

  // one drawing; cur = step being done, seen = ids already done, path = the edge just followed
  function Chart({ d, cur, seen, path, label }) {
    const head = (e, on) => { const p = e.pts, [x, y] = p[p.length - 1], [a, b] = p[p.length - 2], r = Math.atan2(y - b, x - a) * 180 / Math.PI; return html`<path d="M0 0L-8 -4.2L-8 4.2Z" transform=${`translate(${x} ${y}) rotate(${r})`} className=${'icv8-hd' + (on ? ' icv8-on' : '')} />`; };
    const line = (e, i, on) => { const [[x, y], [a]] = e.pts, side = Math.abs(a - x) > 1; return html`<g key=${(on ? 'o' : 'e') + i}><path d=${'M' + e.pts.map(q => q.join(' ')).join('L')} className=${'icv8-ln' + (on ? ' icv8-on' : '')} />${head(e, on)}${e.label && html`<text x=${side ? (a > x ? x + 1 : x - 1) : x + 5} y=${side ? y - 5 : y + 14} textAnchor=${side && a < x ? 'end' : 'start'} className="icv8-yn">${e.label}</text>`}</g>`; };
    return html`<svg className="icv8-svg" style=${{ width: d.W + 'px' }} viewBox=${`0 0 ${d.W} ${d.H}`} role="img" aria-label=${label || 'Flowchart'}>
      ${d.Ed.map((e, i) => line(e, i, false))}${path && line(path, 'p', true)}
      ${d.N.map(n => html`<g key=${n.id}><path d=${F.shape(n.k, n.x, n.y, n.w, n.h)} className=${'icv8-sh' + (n.id === cur ? ' icv8-on' : seen && seen.has(n.id) ? ' icv8-seen' : '')} />${n.ls.map((l, i) => html`<text key=${i} x=${n.x} y=${n.y + 4.5 + (i - (n.ls.length - 1) / 2) * 16} textAnchor="middle">${l}</text>`)}</g>`)}</svg>`;
  }

  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'), L = s => `<bdi dir="ltr"><b>${esc(s)}</b></bdi>`;
  const bare = w => w.replace(/^\((-[\d.]+)\)/, '$1');
  function say(s, r, i) {
    if (s.miss) return ['<b>Parallelogram: input.</b> The program waits for ' + L(s.miss) + ', but there are no more values. Type more values above.', 'الـ <b>parallelogram</b> للإدخال: البرنامج مستني قيمة ' + L(s.miss) + ' ومفيش قيم تاني. اكتب قيم أكتر فوق.'];
    if (s.bad) return ['The run stops here: ' + esc(s.bad) + '.', 'البرنامج وقف هنا، المشكلة: ' + L(s.bad)];
    if (s.k === 'end' && s.t === 'Start') return ['<b>Oval:</b> the program starts. Press Next and follow the arrows.', 'الـ <b>oval</b>: البرنامج بيبدأ. اضغط Next وامشي مع الأسهم.'];
    if (s.k === 'end') return ['<b>Oval:</b> the program ends.' + (F.shown(r).length ? ' Result on the screen: ' + L(F.shown(r).slice(-3).join(' / ')) : ''), 'الـ <b>oval</b>: البرنامج خلص.' + (F.shown(r).length ? ' والنتيجة على الشاشة ' + L(F.shown(r).slice(-3).join(' / ')) : '')];
    if (s.k === 'in') { const g = s.got.map(([a, b]) => a + ' = ' + b).join(', '); return ['<b>Parallelogram: input.</b> The user types the values: ' + L(g), 'الـ <b>parallelogram</b> للإدخال: المستخدم كتب ' + L(g)]; }
    if (s.k === 'out') return ['<b>Parallelogram: output.</b> The screen shows ' + L(s.say), 'الـ <b>parallelogram</b> للإخراج: الشاشة بتعرض ' + L(s.say)];
    if (s.k === 'set') { const same = s.w === s.r; return ['<b>Rectangle: process.</b> ' + (same ? '' : 'Calculate ' + L(s.w + ' = ' + s.r) + ', then store ') + (same ? 'Store ' : '') + L(s.r) + ' in ' + L(s.ch[0]) + '.', 'الـ <b>rectangle</b> للحساب: ' + (same ? 'خزّن ' : 'احسب ' + L(s.w + ' = ' + s.r) + ' وخزّن ') + L(s.r) + ' في ' + L(s.ch[0])]; }
    const back = s.k !== 'if'; return ['<b>Diamond: decision.</b> Is ' + L(bare(s.w)) + '? ' + (s.yes ? 'True, take the <b>Yes</b> line' : 'False, take the <b>No</b> line') + (back ? (s.k === 'while' ? (s.yes ? ' and do the steps of the loop.' : ': the loop ends.') : (s.yes ? ' and go back up.' : ': the loop ends.')) : '.'),
      'الـ <b>diamond</b> للقرار: هل ' + L(bare(s.w)) + '؟ ' + (s.yes ? 'صح، امشي في خط <b>Yes</b>' : 'غلط، امشي في خط <b>No</b>') + (back ? (s.k === 'while' ? (s.yes ? ' وادخل جوه الـ loop.' : ' واخرج من الـ loop.') : (s.yes ? ' وارجع لفوق.' : ' واخرج من الـ loop.')) : '.')];
  }
  // the loop that gets a trace table, and the variables that change inside it
  const loopOf = list => { for (const n of list) { if (n.k === 'while' || n.k === 'until') return n; const x = loopOf([].concat(n.a || [], n.b || [])); if (x) return x; } return null; };
  const changed = list => [...new Set(list.flatMap(n => n.k === 'in' ? n.v : n.k === 'set' ? [n.v] : [].concat(changed(n.a || []), changed(n.b || []), changed(n.body || []))))];
  function trace(prog, steps) { const lp = loopOf(prog.body); if (!lp) return null; const cols = changed(lp.body).slice(0, 5), rows = []; let first = lp.k === 'while'; steps.forEach(s => { if (s.id !== lp.id) return; if (first) { first = false; return; } rows.push(cols.map(c => s.V[c] === undefined ? '' : F.fmt(s.V[c]))); }); return { cols, rows }; }
  const values = str => { const p = str.split(/[,\s]+/).filter(Boolean); return p.map(x => /^-?\d{1,7}(\.\d{1,4})?$/.test(x) ? +x : /^[A-Za-z]{1,12}$/.test(x) ? x : null); };
  const wordsOk = (prog, vals) => { const names = []; const w = l => l.forEach(n => { if (n.k === 'in') names.push(...n.v); w(n.a || []); w(n.b || []); w(n.body || []); }); w(prog.body); return vals.every((v, i) => v !== null && (typeof v === 'number' || names[i] === 'NAME')); };

  function Run({ list, ar, pick = true, c, cmap }) {
    const [k, setK] = useState(0), P = list[k], [txt, setTxt] = useState(P.tests[0]), [i, setI] = useState(0), [play, setPlay] = useState(false), [all, setAll] = useState(false), [side, setSide] = useState(false);
    const prog = useMemo(() => F.parse(P.src), [k]), d = useMemo(() => F.draw(prog), [k]), vals = values(txt), ok = wordsOk(prog, vals), r = useMemo(() => F.run(prog, ok ? vals : []), [k, txt]);
    const n = r.steps.length, at = Math.min(i, n - 1), s = r.steps[at], prev = r.steps[at - 1], path = prev && d.Ed.find(e => e.from === prev.id && e.to === s.id && (e.label == null || (e.label === 'Yes') === prev.yes));
    const seen = useMemo(() => new Set(r.steps.slice(0, at).map(x => x.id)), [r, at]), box = useRef(null), view = useRef(null), code = useRef(null), tr = trace(prog, r.steps.slice(0, at + 1)), asks = prog.body.some(function q(x) { return x.k === 'in' || [].concat(x.a || [], x.b || [], x.body || []).some(q); });
    useLayoutEffect(() => { const b = box.current; if (!b || typeof ResizeObserver !== 'function') return; // a book page changes the figure's width while it fits it, so there the choice depends on the drawing alone (or it would flip for ever)
      const f = () => setSide(b.closest('.hfb') ? d.W <= 214 : b.clientWidth >= d.W + 124); f(); const ro = new ResizeObserver(f); ro.observe(b); return () => ro.disconnect(); }, [k]);
    useEffect(() => { if (!play) return; if (at >= n - 1) { setPlay(false); return; } const t = setTimeout(() => setI(at + 1), 1500); return () => clearTimeout(t); }, [play, at, n]);
    useEffect(() => { const v = view.current, q = d.N.find(x => x.id === s.id); if (v && q) v.scrollTo({ top: q.y - v.clientHeight / 2, behavior: calm() ? 'auto' : 'smooth' }); const cd = code.current, l = cd && cd.children[s.line]; if (l) cd.scrollTo({ top: l.offsetTop - cd.clientHeight / 2 + l.offsetHeight / 2, behavior: calm() ? 'auto' : 'smooth' }); }, [at, k, side, all]);
    const to = j => { setPlay(false); setI(Math.max(0, Math.min(n - 1, j))); }, set = t => { setPlay(false); setI(0); setTxt(t); }, [en, arr] = ok || !asks ? say(s, r, at) : ['Type numbers only, with commas between them.', 'اكتب أرقام بس، وبينهم comma.'];
    return html`<figure className="fig"><div className="fig-stage"><div className=${"icv8-w" + (c ? " icv8-hasc" : "")} dir="ltr" ref=${box}>
      ${(pick || asks) && html`<div className="icv8-top">${pick && html`<select value=${k} aria-label="Choose a program" onChange=${e => { const j = +e.target.value; setPlay(false); setI(0); setK(j); setTxt(list[j].tests[0]); }}>${list.map((x, j) => html`<option key=${j} value=${j}>${x.h}</option>`)}</select>`}
        ${asks && html`<div className="icv8-vals"><label><span>User types</span><input type="text" value=${txt} aria-label="Values the user types, separated by commas" onInput=${e => set(e.target.value)} onChange=${() => {}} /></label>${P.tests.length > 1 && P.tests.map((t, j) => html`<button key=${j} aria-pressed=${String(t === txt)} onClick=${() => set(t)}>${t}</button>`)}</div>`}</div>`}
      <div className=${'icv8-main' + (side ? ' icv8-side' : '')}><div className=${'icv8-view' + (all ? ' icv8-all' : '')} ref=${view}><${Chart} d=${d} cur=${s.id} seen=${seen} path=${path} label=${'Flowchart: ' + P.h} /></div>
        <div className=${'icv8-code' + (all ? ' icv8-all' : '')} ref=${code} aria-label="Pseudocode">${prog.lines.map((l, j) => html`<div key=${j} className=${j === s.line ? 'icv8-on' : ''}><i>${l.step || ''}</i><span style=${{ paddingLeft: l.d * 9 + 'px' }}>${l.t}</span></div>`)}</div></div>
      ${c && html`<div className="icv8-c" aria-label="C program">${c.map((l, j) => html`<div key=${j} className=${cmap[s.line] === j ? 'icv8-on' : ''}>${l}</div>`)}</div>`}
      <div className="icv8-st"><div><p>Variables now</p><div className="icv8-vars">${Object.keys(s.V).length ? Object.entries(s.V).map(([a, b]) => html`<span key=${a} className=${s.ch && s.ch.includes(a) ? 'icv8-on' : ''}>${a} = ${F.fmt(b)}</span>`) : 'none yet'}</div></div>
        <div><p>Screen</p><div className="icv8-scr">${s.out.slice(-3).map((o, j) => html`<div key=${j}>${o}</div>`)}</div></div></div></div></div>
      <${Cap} en=${en} ar=${arr} showAr=${ar} />
      <div className="fig-bar icv8-b"><span className="icv8-ct">${at + 1} / ${n}</span><span className="grow"></span>
        <button className="fig-btn" onClick=${() => to(at - 1)} disabled=${at === 0} aria-label="Previous step">‹ Back</button><button className="fig-btn solid" onClick=${() => to(at + 1)} disabled=${at === n - 1} aria-label="Next step">Next ›</button>
        <button className="fig-btn" onClick=${() => { if (play) setPlay(false); else { if (at === n - 1) setI(0); setPlay(true); } }}>${play ? 'Pause' : 'Run'}</button><button className="fig-btn" onClick=${() => to(at === n - 1 ? 0 : n - 1)}>${at === n - 1 ? 'Start' : 'End'}</button>
        ${d.H > 372 && html`<button className="fig-btn icv8-tall" aria-pressed=${String(all)} onClick=${() => setAll(!all)}>${all ? 'Small' : 'Whole drawing'}</button>`}</div>
      ${tr && html`<div className="icv8-trw"><p>Trace table: values at the end of each pass</p><table className="icv8-tr" dir="ltr"><thead><tr>${tr.cols.map(x => html`<th key=${x}>${x}</th>`)}</tr></thead><tbody>${tr.rows.length ? tr.rows.map((w, j) => html`<tr key=${j}>${w.map((x, y) => html`<td key=${y}>${x}</td>`)}</tr>`) : html`<tr>${tr.cols.map(x => html`<td key=${x}>·</td>`)}</tr>`}</tbody></table></div>`}</figure>`;
  }

  /* ── section 2: the three constructs ── */
  function Constructs({ ar }) {
    const steps = [
      { en: '<b>Sequence:</b> steps one after the other. Symbols joined by flow lines, top to bottom.', ar: 'الـ <b>sequence</b> (التتابع): خطوات ورا بعض، والأشكال متوصلة بأسهم من فوق لتحت.' },
      { en: '<b>Selection:</b> choose one of two paths (IF). A diamond with Yes and No; only one side runs.', ar: 'الـ <b>selection</b> (الاختيار): طريق واحد من اتنين. شكل diamond عليه Yes و No، وجنب واحد بس بيتنفذ.' },
      { en: '<b>Repetition:</b> repeat steps (loop). A diamond and an arrow that goes back up.', ar: 'الـ <b>repetition</b> (التكرار): بنعيد نفس الخطوات. شكل diamond وسهم بيرجع لفوق.' }
    ];
    const [i, ctl] = useSteps(3, 4600);
    const bx = (x, y, on) => html`<path d=${F.shape('set', x, y, 46, 26)} className=${'icv8-sh' + (on ? ' icv8-on' : '')} />`, di = (x, y, on) => html`<path d=${F.shape('if', x, y, 50, 36)} className=${'icv8-sh' + (on ? ' icv8-on' : '')} />`;
    const ln = (p, on) => { const n = p.length, [x, y] = p[n - 1], [a, b] = p[n - 2], r = Math.atan2(y - b, x - a) * 180 / Math.PI; return html`<g><path d=${'M' + p.map(q => q.join(' ')).join('L')} className=${'icv8-ln' + (on ? ' icv8-on' : '')} /><path d="M0 0L-7 -4L-7 4Z" transform=${`translate(${x} ${y}) rotate(${r})`} className=${'icv8-hd' + (on ? ' icv8-on' : '')} /></g>`; };
    const PATH = ['M48 12V188', 'M152 12V52H124V120V146H152V188', 'M262 12V74V120V136H222V26H262V74V120V136H222V26H262V52H306V150H262V188'][i];
    const yn = (x, y, t) => html`<text x=${x} y=${y} className="icv8-yn">${t}</text>`;
    return html`<figure className="fig"><div className="fig-stage"><svg className="icv8-svg icv8-big" viewBox="0 0 318 222" style=${{ width: '360px' }} role="img" aria-label="Sequence, selection and repetition drawn as small flowcharts">
      <g opacity=${i === 0 ? 1 : 0.55}>${ln([[48, 10], [48, 32]], i === 0)}${bx(48, 46, i === 0)}${ln([[48, 59], [48, 85]], i === 0)}${bx(48, 99, i === 0)}${ln([[48, 112], [48, 138]], i === 0)}${bx(48, 152, i === 0)}${ln([[48, 165], [48, 190]], i === 0)}</g>
      <g opacity=${i === 1 ? 1 : 0.55}>${ln([[152, 10], [152, 34]], i === 1)}${di(152, 52, i === 1)}${ln([[127, 52], [124, 52], [124, 107]], i === 1)}${ln([[177, 52], [180, 52], [180, 107]], i === 1)}${bx(124, 120, i === 1)}${bx(180, 120, i === 1)}${ln([[180, 133], [180, 150], [152, 150], [152, 190]], i === 1)}<path d="M124 133V150H152" className=${'icv8-ln' + (i === 1 ? ' icv8-on' : '')} />${yn(100, 46, 'Yes')}${yn(182, 46, 'No')}</g>
      <g opacity=${i === 2 ? 1 : 0.55}>${ln([[262, 10], [262, 34]], i === 2)}${di(262, 52, i === 2)}${ln([[262, 70], [262, 107]], i === 2)}${bx(262, 120, i === 2)}${ln([[262, 133], [262, 144], [224, 144], [224, 22], [262, 22], [262, 34]], i === 2)}${ln([[287, 52], [304, 52], [304, 158], [262, 158], [262, 190]], i === 2)}${yn(266, 90, 'Yes')}${yn(287, 46, 'No')}</g>
      ${['Sequence', 'Selection', 'Repetition'].map((t, j) => html`<text key=${t} x=${[48, 152, 262][j]} y="212" textAnchor="middle" style=${{ fontSize: '15px', fontWeight: 700 }} className=${i === j ? 'icv8-yn' : ''}>${t}</text>`)}
      ${!calm() && html`<circle key=${i} r="5.5" className="icv8-dot"><animateMotion dur=${['2.6s', '3s', '6s'][i]} repeatCount="indefinite" path=${PATH.replace('V74V120V136H222V26H262V74V120V136H222V26H262V52H306V150H262V188', 'V144H224V22H262V144H224V22H262V52H304V158H262V188').replace('V52H124V120V146H152V188', 'V52H124V150H152V188')} /></circle>`}</svg></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 4: the symbols ── */
  const SYM = [
    ['Oval', F.shape('end', 24, 15, 44, 24), 'Start / End', 'Denotes the beginning or end of the program.', 'بداية البرنامج أو نهايته.'],
    ['Parallelogram', F.shape('in', 24, 15, 46, 24), 'Input / output', 'Input and output operations. Lecture 8, LAB 1 and Sheet 3 use it for both.', 'الإدخال والإخراج. محاضرة 8 والـ Lab و Sheet 3 بيستخدموه للاتنين.'],
    ['Rectangle', F.shape('set', 24, 15, 44, 24), 'Processing operation', 'A process to be carried out, e.g. addition, subtraction, division.', 'عملية بتتنفذ، زي الجمع والطرح والقسمة.'],
    ['Diamond', F.shape('if', 24, 15, 46, 28), 'Decision', 'Check a logical condition; continue along one of two routes (IF/THEN/ELSE).', 'بنختبر شرط، ونكمل في طريق واحد من اتنين.'],
    ['Circle', 'M14 15A10 10 0 1 1 34 15A10 10 0 1 1 14 15Z', 'Connector', 'Indicates logical flow from one page to another.', 'بيوصل الرسم من صفحة لصفحة تانية.'],
    ['Arrow', null, 'Direction of logic', 'The flow line: direction of flow of logic in the program. It connects the symbols.', 'خط الاتجاه: بيوضح البرنامج ماشي فين، وبيوصل الأشكال ببعض.'],
    ['Hybrid', 'M2 15L13 3H35A12 12 0 0 1 35 27H13Z', 'Output (Lecture 9)', 'Denotes an output operation. Pointed on the left, round on the right. We use the parallelogram for output.', 'عملية إخراج في محاضرة 9 بس: مدبب من الشمال ومدور من اليمين. إحنا بنستخدم الـ parallelogram.'],
    ['Open box', null, 'Comment', 'An open box with a dashed line: any comments for explanatory notes.', 'مربع مفتوح بخط متقطع: لأي ملاحظة بتشرح خطوة.']
  ];
  function Symbols({ ar }) {
    const [i, setI] = useState(0), s = SYM[i];
    const pic = j => html`<svg viewBox="0 0 48 30" aria-hidden="true">${SYM[j][1] ? html`<path d=${SYM[j][1]} className=${'icv8-sh' + (i === j ? ' icv8-on' : '')} />` : j === 5 ? html`<g><path d="M24 2V20" className="icv8-ln" /><path d="M24 28L18.5 18H29.5Z" className="icv8-hd" /></g>` : html`<g><path d="M44 4H22V26H44" className="icv8-ln" /><path d="M2 15H22" className="icv8-ln" strokeDasharray="4 3" /></g>`}</svg>`;
    return html`<figure className="fig"><div className="fig-stage"><div className="icv8-w" dir="ltr"><div className="icv8-g icv8-g2">${SYM.map((x, j) => html`<button key=${j} aria-pressed=${String(i === j)} onClick=${() => setI(j)}>${pic(j)}<span>${x[0]}</span></button>`)}</div>
      <div className="icv8-card"><b className="icv8-t">${s[0]}: ${s[2]}</b>${s[3]}</div></div></div>
      <${Cap} en="Tap a symbol to see its function. In the exam draw the real shape." ar=${s[4]} showAr=${ar} /></figure>`;
  }

  /* ── section 14: a wrong drawing with the five common mistakes ── */
  const RIGHT = 'Step 1: Start\nStep 2: Input Score\nStep 3: If Score > 50 then\n          Print "PASS"\n        Else\n          Print "FAIL"\n        Endif\nStep 4: End';
  const ERR = [
    ['There is no <b>Start</b>. Every flowchart begins with an oval Start and finishes with an oval End.', 'مفيش <b>Start</b>. أي flowchart بيبدأ بـ oval مكتوب فيه Start وبينتهي بـ oval مكتوب فيه End.'],
    ['An <b>input in a rectangle</b>. Input and output go in a parallelogram; the rectangle is for calculations.', 'الإدخال مرسوم في <b>rectangle</b>، وده غلط. الإدخال والإخراج في parallelogram، والـ rectangle للحساب.'],
    ['A <b>missing arrow</b>. A plain line does not show the direction of the logic.', 'السهم <b>ناقص</b>. الخط العادي مش بيوضح البرنامج ماشي في أنهي اتجاه.'],
    ['A diamond <b>without Yes and No</b>. The reader cannot know which side is PASS.', 'الـ diamond <b>من غير Yes و No</b>. اللي بيقرا مش هيعرف أنهي ناحية هي PASS.'],
    ['A branch that <b>goes nowhere</b>. After Print "PASS" there must be a line to End.', 'الفرع ده <b>مش واصل لحاجة</b>. بعد طباعة PASS لازم خط يوصل لـ End.']
  ];
  function Mistakes({ ar }) {
    const [f, setF] = useState([]), [cur, setCur] = useState(null), [good, setGood] = useState(false), d = useMemo(() => F.draw(F.parse(RIGHT)), []);
    const hit = j => { setCur(j); if (j >= 0 && !f.includes(j)) setF(f.concat(j)); };
    const G = (j, x, y, el) => html`<g className="icv8-hit" role="button" tabIndex="0" aria-label=${j < 0 ? 'A part of the drawing' : 'Part ' + (j + 1) + ' of the drawing'} onClick=${() => hit(j)} onKeyDown=${e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); hit(j); } }}>${el}${j >= 0 && f.includes(j) && html`<g><circle cx=${x} cy=${y} r="10" className="icv8-num" /><text x=${x} y=${y + 4.5} textAnchor="middle" className="icv8-nt">${j + 1}</text></g>`}</g>`;
    const sh = (k, x, y, w, h, t, j) => html`<g><path d=${F.shape(k, x, y, w, h)} className=${'icv8-sh' + (j != null && f.includes(j) ? ' icv8-x' : '')} /><text x=${x} y=${y + 4.5} textAnchor="middle">${t}</text></g>`;
    const ar1 = (p, x, y) => html`<g><path d=${p} className="icv8-ln" /><path d=${`M${x} ${y}l-4.2 -8h8.4Z`} className="icv8-hd" /></g>`;
    return html`<figure className="fig"><div className="fig-stage"><div className="icv8-w" dir="ltr">${good ? html`<${Chart} d=${d} label="The corrected flowchart" />` : html`<svg className="icv8-svg" style=${{ width: '264px' }} viewBox="0 0 264 300" role="group" aria-label="A flowchart with five mistakes">
      ${G(0, 176, 20, html`<g><rect x="90" y="4" width="84" height="32" rx="6" fill="transparent" stroke=${f.includes(0) ? 'var(--pen)' : 'none'} strokeWidth="2" strokeDasharray="5 4" />${f.includes(0) && html`<text x="132" y="25" textAnchor="middle" className="icv8-bad">Start ?</text>`}</g>`)}
      ${G(1, 192, 62, sh('set', 132, 62, 100, 30, 'Input Score', 1))}
      ${G(2, 152, 94, html`<g><rect x="112" y="78" width="40" height="30" fill="transparent" /><path d="M132 77V110" className="icv8-ln" /></g>`)}
      <path d="M80 133H60V170" className="icv8-ln" />${ar1('M184 133H204V170', 204, 178)}<path d="M60 178l-4.2 -8h8.4Z" className="icv8-hd" />
      ${G(3, 132, 168, sh('if', 132, 133, 104, 46, 'Score > 50 ?', 3))}
      ${G(4, 60, 226, html`<g><rect x="14" y="178" width="92" height="52" fill="transparent" />${sh('out', 60, 193, 104, 30, 'Print "PASS"', 4)}</g>`)}
      ${G(-1, 0, 0, sh('out', 204, 193, 100, 30, 'Print "FAIL"'))}${ar1('M204 208V240H132V252', 132, 260)}${G(-1, 0, 0, sh('end', 132, 276, 70, 30, 'End'))}</svg>`}</div></div>
      <${Cap} en=${good ? 'The corrected drawing: Start, a parallelogram for the input, arrows, Yes and No, and both branches reach End.' : cur == null ? 'Print PASS if the score is greater than 50, else FAIL. This drawing has <b>5 mistakes</b>. Tap them.' : cur < 0 ? 'This part is right. Look somewhere else.' : ERR[cur][0] + ' <b>' + f.length + ' of 5 found.</b>'}
        ar=${good ? 'الرسمة بعد التصليح: Start، والإدخال في parallelogram، وأسهم، و Yes و No، والفرعين واصلين لـ End.' : cur == null ? 'المطلوب نطبع PASS لو الدرجة أكبر من 50 وإلا FAIL. الرسمة دي فيها <b>5 غلطات</b>، اضغط عليهم.' : cur < 0 ? 'الجزء ده صح. دوّر في حتة تانية.' : ERR[cur][1] + ' <b>لقيت ' + f.length + ' من 5.</b>'} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => { const j = [0, 1, 2, 3, 4].find(x => !f.includes(x)); setGood(false); if (j != null) hit(j); }} disabled=${f.length === 5 && !good}>Show one</button><button className="fig-btn solid" aria-pressed=${String(good)} onClick=${() => setGood(!good)}>${good ? 'The wrong drawing' : 'The right drawing'}</button><button className="fig-btn" onClick=${() => { setF([]); setCur(null); setGood(false); }}>↻ Reset</button></div></figure>`;
  }

  /* the programs: the pseudocode of the notes, word for word, with the tests written there */
  const PROG = {
  "run-lecture": [
    { "h": "Sum of two numbers", "src": "Step 1: Start\nStep 2: Print \"Enter two numbers\"\nStep 3: Input a, b\nStep 4: c = a + b\nStep 5: Print c\nStep 6: End", "tests": [ "5, 6" ] },
    { "h": "Feet to centimetres", "src": "Step 1: Start\nStep 2: Input Lft\nStep 3: Lcm = Lft * 30\nStep 4: Print Lcm\nStep 5: End", "tests": [ "6" ] },
    { "h": "Area of a rectangle", "src": "Step 1: Start\nStep 2: Input W, L\nStep 3: A = L * W\nStep 4: Print A\nStep 5: End", "tests": [ "4, 7" ] },
    { "h": "Roots of a quadratic equation", "src": "Step 1: Start\nStep 2: Input a, b, c\nStep 3: d = sqrt(b*b - 4*a*c)\nStep 4: x1 = (-b + d) / (2*a)\nStep 5: x2 = (-b - d) / (2*a)\nStep 6: Print x1, x2\nStep 7: End", "tests": [ "1, 5, 6", "1, -3, 2" ] },
    { "h": "Average of three numbers", "src": "Step 1: Start\nStep 2: Input N1, N2, N3\nStep 3: Avg = (N1 + N2 + N3) / 3\nStep 4: Print Avg\nStep 5: End", "tests": [ "10, 20, 60" ] },
    { "h": "Negative value of a number", "src": "Step 1: Start\nStep 2: Input num1\nStep 3: num2 = -num1\nStep 4: Print num2\nStep 5: End", "tests": [ "7", "-4" ] } ],
  "run-sheet": [
    { "h": "Sheet 3 Q2.1: km to miles", "src": "Step 1: Start\nStep 2: Print \"Enter distance in km\"\nStep 3: Input Km\nStep 4: Mile = Km / 1.5\nStep 5: Print Mile\nStep 6: End", "tests": [ "15" ] },
    { "h": "Sheet 3 Q2.2: area of a triangle", "src": "Step 1: Start\nStep 2: Print \"Enter base and height\"\nStep 3: Input Base, Height\nStep 4: Area = 0.5 * Base * Height\nStep 5: Print Area\nStep 6: End", "tests": [ "6, 5" ] },
    { "h": "Sheet 3 Q2.3: rectangle area, perimeter", "src": "Step 1: Start\nStep 2: Print \"Enter length and width\"\nStep 3: Input Length, Width\nStep 4: Area = Length * Width\nStep 5: Perim = 2 * (Length + Width)\nStep 6: Print Area, Perim\nStep 7: End", "tests": [ "6, 4" ] },
    { "h": "Sheet 3 Q2.4: depth to temperature", "src": "Step 1: Start\nStep 2: Print \"Enter depth in km\"\nStep 3: Input Depth\nStep 4: C = 10 * Depth + 20\nStep 5: F = 1.8 * C + 32\nStep 6: Print C, F\nStep 7: End", "tests": [ "3" ] },
    { "h": "Sheet 3 Q2.5: sum, product, average", "src": "Step 1: Start\nStep 2: Input N1, N2\nStep 3: Sum = N1 + N2\nStep 4: Product = N1 * N2\nStep 5: Average = Sum / 2\nStep 6: Print Sum, Product, Average\nStep 7: End", "tests": [ "6, 9" ] },
    { "h": "Sheet 3 Q3.1: product", "src": "Step 1: Start\nStep 2: Input N1, N2\nStep 3: Product = N1 * N2\nStep 4: Print Product\nStep 5: End", "tests": [ "8, 7" ] } ],
  "run-exercise": [
    { "h": "Exercise 3 Q2: difference, product, quotient", "src": "Step 1: Start\nStep 2: Print \"Enter 2 integers\"\nStep 3: Input N1, N2\nStep 4: Diff = N1 - N2\nStep 5: Product = N1 * N2\nStep 6: Print Diff, Product\nStep 7: If N2 = 0 then\n          Print \"No quotient\"\n        Else\n          Quot = N1 / N2\n          Print Quot\n        Endif\nStep 8: End", "tests": [ "20, 8", "7, 0" ] },
    { "h": "Exercise 3 Q1: sum and average", "src": "Step 1: Start\nStep 2: Print \"Enter 2 integers\"\nStep 3: Input N1, N2\nStep 4: Sum = N1 + N2\nStep 5: Average = Sum / 2\nStep 6: Print Sum, Average\nStep 7: End", "tests": [ "7, 10" ] },
    { "h": "Exercise 3 Q3: tax and new price", "src": "Step 1: Start\nStep 2: Print \"Enter computer price\"\nStep 3: Input Price\nStep 4: Print \"Enter tax rate (%)\"\nStep 5: Input Rate\nStep 6: Tax = Price * Rate / 100\nStep 7: NewPrice = Price + Tax\nStep 8: Print Tax, NewPrice\nStep 9: End", "tests": [ "20000, 14" ] },
    { "h": "Exercise 3 Q4: rectangle and circle", "src": "Step 1: Start\nStep 2: Print \"Enter length and width\"\nStep 3: Input Length, Width\nStep 4: Print \"Enter radius\"\nStep 5: Input R\nStep 6: RArea = Length * Width\nStep 7: CArea = 3.14 * R^2\nStep 8: Circum = 2 * 3.14 * R\nStep 9: Print RArea, CArea, Circum\nStep 10: End", "tests": [ "6, 3, 2", "8, 5, 5" ] } ],
  "run-if": [
    { "h": "Even or odd", "src": "Step 1: Start\nStep 2: Input N\nStep 3: If N mod 2 = 0 then\n          Print \"even\"\n        Else\n          Print \"odd\"\n        Endif\nStep 4: End", "tests": [ "14", "9", "0" ] },
    { "h": "Final grade: PASS or FAIL", "src": "Step 1: Start\nStep 2: Input M1, M2, M3, M4\nStep 3: GRADE = (M1+M2+M3+M4) / 4\nStep 4: If GRADE < 50 then\n          Print \"FAIL\"\n        Else\n          Print \"PASS\"\n        Endif\nStep 5: End", "tests": [ "40, 60, 55, 45", "30, 60, 50, 40" ] } ],
  "run-one": [
    { "h": "Largest of two values", "src": "Step 1: Start\nStep 2: Input VALUE1, VALUE2\nStep 3: If VALUE1 > VALUE2 then\n          MAX = VALUE1\n        Else\n          MAX = VALUE2\n        Endif\nStep 4: Print \"The largest is\", MAX\nStep 5: End", "tests": [ "12, 30", "9, 4" ] },
    { "h": "Which value is larger", "src": "Step 1: Start\nStep 2: Input V1, V2\nStep 3: If V1 > V2 then\n          Print \"The first is larger\"\n        Else\n          Print \"The second is larger\"\n        Endif\nStep 4: End", "tests": [ "8, 3", "3, 8" ] },
    { "h": "Sheet 3 Q2.7: score over 50", "src": "Step 1: Start\nStep 2: Print \"Enter your score\"\nStep 3: Input Score\nStep 4: If Score > 50 then\n          Print \"PASS\"\n        Else\n          Print \"FAIL\"\n        Endif\nStep 5: End", "tests": [ "51", "50" ] },
    { "h": "Division with an error message", "src": "Step 1: Start\nStep 2: Input N1, N2\nStep 3: If N2 = 0 then\n          Print \"Invalid\"\n        Else\n          Div = N1 / N2\n          Print Div\n        Endif\nStep 4: End", "tests": [ "15, 4", "15, 0" ] },
    { "h": "Sheet 3 Q2.6: wage with extra hours", "src": "Step 1: Start\nStep 2: Print \"Enter hours and rate\"\nStep 3: Input H, Rate\nStep 4: If H <= 30 then\n          Pay = H * Rate\n        Else\n          Extra = H - 30\n          Pay = 30*Rate + 2*Rate*Extra\n        Endif\nStep 5: Print Pay\nStep 6: End", "tests": [ "25, 20", "30, 20", "36, 20" ] },
    { "h": "Exercise 3 Q6: two numbers in order", "src": "Step 1: Start\nStep 2: Print \"Enter 2 numbers\"\nStep 3: Input N1, N2\nStep 4: If N1 > N2 then\n          Print N2, N1\n        Else\n          Print N1, N2\n        Endif\nStep 5: End", "tests": [ "9, 4", "3, 8" ] } ],
  "run-nested": [
    { "h": "Exercise 3 Q5: maximum of three (short way)", "src": "Step 1: Start\nStep 2: Print \"Enter 3 numbers\"\nStep 3: Input N1, N2, N3\nStep 4: MAX = N1\nStep 5: If N2 > MAX then\n          MAX = N2\n        Endif\nStep 6: If N3 > MAX then\n          MAX = N3\n        Endif\nStep 7: Print \"The maximum is\", MAX\nStep 8: End", "tests": [ "4, 9, 6", "8, 8, 3", "1, 2, 3" ] },
    { "h": "Largest of three (nested IF)", "src": "Step 1: Start\nStep 2: Input N1, N2, N3\nStep 3: If N1 > N2 then\n          If N1 > N3 then\n            MAX = N1\n          Else\n            MAX = N3\n          Endif\n        Else\n          If N2 > N3 then\n            MAX = N2\n          Else\n            MAX = N3\n          Endif\n        Endif\nStep 4: Print \"The largest is\", MAX\nStep 5: End", "tests": [ "9, 4, 6", "5, 2, 8", "3, 7, 1", "4, 6, 11" ] },
    { "h": "Positive, negative or zero", "src": "Step 1: Start\nStep 2: Input Num\nStep 3: If Num > 0 then\n          Print \"positive\"\n        Else\n          If Num < 0 then\n            Print \"negative\"\n          Else\n            Print \"zero\"\n          Endif\n        Endif\nStep 4: End", "tests": [ "5", "-2", "0" ] },
    { "h": "Sheet 3 Q3.2: colors", "src": "Step 1: Start\nStep 2: Print \"Enter N\"\nStep 3: Input N\nStep 4: If N < 0 then\n          Print \"Invalid\"\n        Else\n          If N <= 10 then\n            Print \"blue\"\n          Else\n            If N <= 20 then\n              Print \"red\"\n            Else\n              If N <= 30 then\n                Print \"green\"\n              Else\n                Print \"Invalid\"\n              Endif\n            Endif\n          Endif\n        Endif\nStep 5: End", "tests": [ "7", "10", "15", "30", "31", "-1" ] },
    { "h": "Sheet 3 Q3.5: sort three numbers", "src": "Step 1: Start\nStep 2: Input A, B, C\nStep 3: If A > B then\n          T = A\n          A = B\n          B = T\n        Endif\nStep 4: If B > C then\n          T = B\n          B = C\n          C = T\n        Endif\nStep 5: If A > B then\n          T = A\n          A = B\n          B = T\n        Endif\nStep 6: Print A, B, C\nStep 7: End", "tests": [ "9, 5, 2", "1, 2, 3", "4, 7, 4" ] } ],
  "run-grades": [
    { "h": "Exercise 3 Q7: score to letter grade", "src": "Step 1: Start\nStep 2: Print \"Enter score\"\nStep 3: Input S\nStep 4: If S >= 85 then\n          Print \"Ex\"\n        Else\n          If S >= 75 then\n            Print \"VG\"\n          Else\n            If S >= 65 then\n              Print \"G\"\n            Else\n              If S >= 50 then\n                Print \"Pass\"\n              Else\n                Print \"Fail\"\n              Endif\n            Endif\n          Endif\n        Endif\nStep 5: End", "tests": [ "85", "84.5", "70", "50", "49" ] },
    { "h": "LAB 1 assignment: average of 3 marks", "src": "Step 1: Start\nStep 2: Input X, Y, Z\nStep 3: A = (X + Y + Z) / 3\nStep 4: If A >= 85 then\n          Print \"Excellent\"\n        Else\n          If A >= 75 then\n            Print \"Very Good\"\n          Else\n            If A >= 65 then\n              Print \"Good\"\n            Else\n              If A >= 50 then\n                Print \"Pass\"\n              Else\n                Print \"Fail\"\n              Endif\n            Endif\n          Endif\n        Endif\nStep 5: End", "tests": [ "80, 70, 90", "90, 85, 95", "60, 70, 68", "30, 40, 50" ] },
    { "h": "Lecture 9 assignment: bonus (assumed rule)", "src": "Step 1: Start\nStep 2: Input NAME, OVERTIME, ABSENT\nStep 3: X = OVERTIME - (2/3)*ABSENT\nStep 4: If X > 40 then\n          PAYMENT = 50\n        Else\n          If X > 30 then\n            PAYMENT = 40\n          Else\n            If X > 20 then\n              PAYMENT = 30\n            Else\n              If X > 10 then\n                PAYMENT = 20\n              Else\n                PAYMENT = 10\n              Endif\n            Endif\n          Endif\n        Endif\nStep 5: Print NAME, PAYMENT\nStep 6: End", "tests": [ "Ali, 36, 9", "Mona, 50, 3", "Omar, 12, 6" ] } ],
  "run-loops": [
    { "h": "Sheet 3 Q3.6: running sum, stop at a negative", "src": "Step 1: Start\nStep 2: Sum = 0\nStep 3: Print \"Enter a number\"\nStep 4: Input N\nStep 5: While N >= 0 do\nStep 6:   Sum = Sum + N\nStep 7:   Print \"Enter a number\"\nStep 8:   Input N\nStep 9: End while\nStep 10: Print \"The sum is\", Sum\nStep 11: End", "tests": [ "5, 12, 3, -1", "-4" ] },
    { "h": "Print \"Hello World\" ten times", "src": "Step 1: Start\nStep 2: Count = 0\nStep 3: Print \"Hello World\"\nStep 4: Count = Count + 1\nStep 5: If Count < 10 go to Step 3\nStep 6: End", "tests": [ "" ] },
    { "h": "Sum of ten numbers", "src": "Step 1: Start\nStep 2: Sum = 0\nStep 3: Count = 0\nStep 4: Input N\nStep 5: Sum = Sum + N\nStep 6: Count = Count + 1\nStep 7: If Count < 10 go to Step 4\nStep 8: Print Sum\nStep 9: End", "tests": [ "4, 7, 1, 9, 3, 5, 2, 8, 6, 10" ] },
    { "h": "Sheet 3 Q3.3: multiples of 5", "src": "Step 1: Start\nStep 2: Num = 5\nStep 3: While Num <= 100 do\nStep 4:   Print Num\nStep 5:   Num = Num + 5\nStep 6: End while\nStep 7: End", "tests": [ "" ] },
    { "h": "Sheet 3 Q3.4: count the even numbers", "src": "Step 1: Start\nStep 2: Print \"Enter stopping point\"\nStep 3: Input Stop\nStep 4: Count = 0\nStep 5: Num = 1\nStep 6: While Num <= Stop do\nStep 7:   If Num mod 2 = 0 then\n            Count = Count + 1\n          Endif\nStep 8:   Num = Num + 1\nStep 9: End while\nStep 10: Print Count\nStep 11: End", "tests": [ "7", "10", "1" ] } ],
  "run-loops2": [
    { "h": "Exercise 3 Q11: factorial", "src": "Step 1: Start\nStep 2: Print \"Enter N\"\nStep 3: Input N\nStep 4: If N < 0 then\n          Print \"Not defined\"\n        Else\n          Fact = 1\n          I = 1\n          While I <= N do\n            Fact = Fact * I\n            I = I + 1\n          End while\n          Print Fact\n        Endif\nStep 5: End", "tests": [ "5", "0", "-3" ] },
    { "h": "Exercise 3 Q8: five pairs of integers", "src": "Step 1: Start\nStep 2: Counter = 0\nStep 3: While Counter < 5 do\nStep 4:   Print \"Enter 2 integers\"\nStep 5:   Input N1, N2\nStep 6:   Sum = N1 + N2\nStep 7:   Diff = N1 - N2\nStep 8:   Prod = N1 * N2\nStep 9:   Print Sum, Diff, Prod\nStep 10:   If N2 = 0 then\n             Print \"No quotient\"\n           Else\n             Quot = N1 / N2\n             Print Quot\n           Endif\nStep 11:   Counter = Counter + 1\nStep 12: End while\nStep 13: End", "tests": [ "6, 3, 5, 0, 20, 8, 7, 10, 9, 4" ] },
    { "h": "Exercise 3 Q9: ten temperatures", "src": "Step 1: Start\nStep 2: Counter = 0\nStep 3: While Counter < 10 do\nStep 4:   Print \"Enter Fahrenheit\"\nStep 5:   Input F\nStep 6:   C = (F - 32) * 5 / 9\nStep 7:   Print \"Celsius =\", C\nStep 8:   Counter = Counter + 1\nStep 9: End while\nStep 10: End", "tests": [ "32, 212, 50, -40, 14, 23, 41, 59, 68, 77" ] },
    { "h": "Exercise 3 Q10: positive or negative sum", "src": "Step 1: Start\nStep 2: Counter = 0\nStep 3: While Counter < 10 do\nStep 4:   Print \"Enter 2 numbers\"\nStep 5:   Input N1, N2\nStep 6:   Sum = N1 + N2\nStep 7:   Print Sum\nStep 8:   If Sum > 0 then\n            Print \"positive\"\n          Else\n            If Sum < 0 then\n              Print \"negative\"\n            Else\n              Print \"zero\"\n            Endif\n          Endif\nStep 9:   Counter = Counter + 1\nStep 10: End while\nStep 11: End", "tests": [ "3, 4, -9, 2, 5, -5, 1, 1, -2, -2, 6, 0, 0, 0, 8, -9, 2, 7, -1, 4" ] },
    { "h": "A loop for N students", "src": "Step 1: Start\nStep 2: Input N\nStep 3: Count = 1\nStep 4: While Count <= N do\nStep 5:   Input Q1, Q2\nStep 6:   Avg = (Q1 + Q2) / 2\nStep 7:   Print Avg\nStep 8:   If Avg >= 10 then\n            Print \"Passed\"\n          Else\n            Print \"Failed\"\n          Endif\nStep 9:   Count = Count + 1\nStep 10: End while\nStep 11: End", "tests": [ "3, 12, 16, 8, 9, 10, 10" ] } ],
  "run-exams": [
    { "h": "Exam 2025/26: 3 quizzes for N students", "src": "Step 1: Start\nStep 2: Input N\nStep 3: Count = 1\nStep 4: While Count <= N do\nStep 5:   Input Quiz1, Quiz2, Quiz3\nStep 6:   Avg = (Quiz1+Quiz2+Quiz3)/3\nStep 7:   Print Avg\nStep 8:   If Avg >= 20 then\n              Print \"Passed\"\n          Else\n              Print \"Failed\"\n          Endif\nStep 9:   Count = Count + 1\nStep 10: End while\nStep 11: End", "tests": [ "2, 18, 22, 23, 10, 20, 15" ] },
    { "h": "Exam 2025/26: area of a piece of land", "src": "Step 1: Start\nStep 2: Print \"Enter length and width\"\nStep 3: Input Length, Width\nStep 4: Area = Length * Width\nStep 5: Print \"Area = \", Area\nStep 6: End", "tests": [ "20, 15" ] },
    { "h": "Exam 2023/24: largest of four numbers", "src": "Step 1: Start\nStep 2: Input N1, N2, N3, N4\nStep 3: MAX = N1\nStep 4: if (N2 > MAX) then\n            MAX = N2\n        endif\nStep 5: if (N3 > MAX) then\n            MAX = N3\n        endif\nStep 6: if (N4 > MAX) then\n            MAX = N4\n        endif\nStep 7: Print \"The largest is\", MAX\nStep 8: End", "tests": [ "7, 12, 5, 9" ] },
    { "h": "Exam 2023/24: megabyte to gigabyte", "src": "Step 1: Start\nStep 2: Print \"Enter size in MB\"\nStep 3: Input MB\nStep 4: GB = MB / 1024\nStep 5: Print GB, \" GB\"\nStep 6: End", "tests": [ "3072", "512" ] },
    { "h": "Exam 2022/23: factorial, test N = 6", "src": "Step 1: Start\nStep 2: Print \"Enter N\"\nStep 3: Input N\nStep 4: Fact = 1\nStep 5: I = 1\nStep 6: While I <= N do\nStep 7:   Fact = Fact * I\nStep 8:   I = I + 1\nStep 9: End while\nStep 10: Print Fact\nStep 11: End", "tests": [ "6" ] },
    { "h": "Exam 2021/22: Tall or Short", "src": "Step 1: Start\nStep 2: Print \"Enter height in cm\"\nStep 3: Input height\nStep 4: If height <= 0 then\n          Print \"Error\"\n        Else\n          If height >= 175 then\n            Print \"Tall\"\n          Else\n            Print \"Short\"\n          Endif\n        Endif\nStep 5: End", "tests": [ "180", "175", "160.5", "0", "-5" ] } ]
};
  const C = ["#include <stdio.h>","int main()","{","  int a, b, c;","  printf(\"Enter numbers in a and b: \");","  scanf(\"%d%d\", &a, &b);","  c = a + b;","  printf(\"Displayed c: %d\", c);","}"];
  Object.keys(PROG).forEach(k => { window.FIGS['ic-' + k] = ({ ar }) => html`<${Run} list=${PROG[k]} ar=${ar} />`;
    // one program alone, for the pages of the Head First chapter: ic-run-if-1, ic-run-loops-2 ...
    PROG[k].forEach((p, j) => { window.FIGS['ic-' + k + '-' + (j + 1)] = ({ ar }) => html`<${Run} list=${[p]} ar=${ar} pick=${false} />`; }); });
  window.FIGS['ic-three-forms'] = ({ ar }) => html`<${Run} list=${[PROG['run-lecture'][0]]} ar=${ar} pick=${false} c=${C} cmap=${[2, 4, 5, 6, 7, 8]} />`;
  Object.assign(window.FIGS, { 'ic-constructs': Constructs, 'ic-symbols': Symbols, 'ic-mistakes': Mistakes });
})();

/* ── part L9 ── */
/* ── part L9 ── */
// Introduction to Computer Science visuals, Lecture 9 (Python 1): input() is text, the slice ruler, string methods on the lab's sentence, int/round/floor/ceil on a number line,
// the quadratic program with the lab's swapped a and b, the way into nested lists and dictionaries, list and dictionary operations, sort and reverse. Everything follows the lecture's notes.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar, pop } = window.FIGKIT;
  const CSS = `
.icv9-w{ max-width:460px; margin:0 auto; color:var(--ink); }
.icv9-code{ margin:0; font:600 13px/1.5 var(--mono); white-space:pre; background:var(--paper-2); border:1px solid var(--line); border-left:4px solid var(--fig-k); border-radius:7px; padding:6px 8px; color:var(--ink); font-variant-ligatures:none; }
.icv9-code i{ font-style:normal; color:var(--fig-k); font-weight:800; }
.icv9-out{ margin:7px 0 0; font:700 14px/1.4 var(--mono); border:1.5px solid var(--fig-k); border-radius:7px; background:var(--paper); padding:5px 8px; min-height:33px; white-space:pre-wrap; overflow-wrap:anywhere; font-variant-ligatures:none; }
.icv9-out small{ display:block; font:600 11.5px/1.2 var(--body); color:var(--graphite); }
.icv9-out.icv9-x{ border-color:var(--pen); color:var(--pen); }
.icv9-bt{ display:flex; flex-wrap:wrap; gap:5px; margin:8px 0 0; }
.icv9-bt button{ flex:1 1 auto; font:600 12.5px/1.2 var(--mono); min-height:36px; padding:4px 7px; border-radius:7px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; font-variant-ligatures:none; }
.icv9-bt button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.icv9-bt button:disabled{ opacity:.4; cursor:default; }
.icv9-bt.icv9-sans button{ font-family:var(--body); font-size:13px; font-weight:700; }
.icv9-rg{ display:grid; grid-template-columns:auto minmax(0,1fr) 34px; gap:8px; align-items:center; margin:6px 0 0; font:600 13px/1.2 var(--body); }
.icv9-rg input{ width:100%; min-width:0; margin:0; min-height:28px; accent-color:var(--fig-s); } .icv9-rg b{ text-align:right; font:700 14px/1 var(--mono); }
.icv9-mem{ display:grid; grid-template-columns:1fr 1fr; gap:8px; margin:8px 0 0; }
.icv9-mem div{ border:1.5px solid var(--graphite); border-radius:8px; background:var(--paper); padding:5px 8px; text-align:center; font:700 17px/1.3 var(--mono); } .icv9-mem small{ display:block; font:600 12px/1.3 var(--body); color:var(--graphite); }
.icv9-str{ display:grid; border-left:1px solid var(--graphite); }
.icv9-str span{ min-width:0; text-align:center; border:1px solid var(--graphite); border-left:0; background:var(--paper); font:700 16px/26px var(--mono); height:28px; transition:background .25s; }
.icv9-str span.icv9-on{ background:var(--fig-s); color:#fff; }
.icv9-ix{ display:grid; } .icv9-ix span{ min-width:0; text-align:center; font:600 11.5px/1.45 var(--body); letter-spacing:-.03em; color:var(--graphite); white-space:nowrap; } .icv9-ix span.icv9-on{ color:var(--fig-k); font-weight:800; }
.icv9-se{ display:grid; grid-template-columns:44px 38px 44px 38px minmax(0,1fr); gap:5px; align-items:center; margin:7px 0 0; font:700 13px/1.1 var(--body); }
.icv9-se button{ font:700 14px/1 var(--body); min-height:34px; padding:0 3px; border-radius:7px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; } .icv9-se button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; } .icv9-se button[aria-pressed]{ font-size:12px; }
.icv9-se b{ text-align:center; font:700 15px/1 var(--mono); }
.icv9-svg{ display:block; width:100%; height:auto; max-width:460px !important; margin:0 auto; } .icv9-svg text{ fill:var(--ink); font-family:var(--body); font-weight:600; } .icv9-svg text.icv9-k{ fill:var(--fig-k); font-weight:800; }
.icv9-fn{ display:grid; grid-template-columns:1fr 1fr; gap:6px; margin:6px 0 0; } .icv9-fn div{ display:flex; justify-content:space-between; align-items:baseline; border:1.5px solid var(--line); border-radius:7px; background:var(--paper); padding:5px 8px; font:600 13px/1.3 var(--mono); } .icv9-fn b{ font-size:16px; color:var(--fig-k); }
.icv9-kv{ display:grid; gap:4px; margin:0; }
.icv9-kv > div{ display:grid; grid-template-columns:76px minmax(0,1fr); gap:8px; border:1.5px solid var(--line); border-radius:7px; background:var(--paper); padding:5px 8px; font:600 13px/1.35 var(--mono); } .icv9-kv > div > b{ color:var(--fig-k); font-weight:700; } .icv9-kv > div.icv9-on{ border-color:var(--fig-k); box-shadow:0 0 0 1.5px var(--fig-k); }
.icv9-lv{ display:grid; grid-template-columns:minmax(0,1fr); gap:5px; }
.icv9-lv > p{ margin:0; font:700 12.5px/1.2 var(--mono); color:var(--fig-k); }
.icv9-rw{ display:grid; gap:5px; } .icv9-rw div{ min-width:0; text-align:center; border:1.5px solid var(--line); border-radius:7px; background:var(--paper); padding:3px 2px; font:700 13px/1.35 var(--mono); transition:border-color .3s; overflow-wrap:anywhere; } .icv9-rw small{ display:block; font:600 11.5px/1.3 var(--body); color:var(--graphite); }
.icv9-rw div.icv9-on{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 20%, var(--paper)); }
.icv9-li{ display:grid; grid-template-columns:repeat(4, minmax(0,1fr)); gap:5px; min-height:98px; align-content:start; } .icv9-li div{ min-width:0; text-align:center; border:1.5px solid var(--graphite); border-radius:7px; background:var(--paper); padding:5px 1px 3px; font:700 13px/1.3 var(--body); } .icv9-li small{ display:block; font:600 11.5px/1.3 var(--mono); color:var(--graphite); }
.icv9-li div.icv9-on{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 20%, var(--paper)); }
.icv9-nil{ grid-column:1 / -1; margin:0; padding:26px 0; text-align:center; border:1.5px dashed var(--graphite); border-radius:7px; font:700 14px/1.3 var(--mono); color:var(--graphite); }
.icv9-bars{ display:grid; grid-template-columns:repeat(8, minmax(0,1fr)); gap:5px; align-items:end; height:122px; border-bottom:2px solid var(--graphite); } .icv9-bars div{ background:color-mix(in srgb, var(--fig-k) 55%, var(--paper)); border-radius:5px 5px 0 0; text-align:center; font:800 14px/1.4 var(--body); color:var(--ink); transition:height .4s; }
.icv9-sum{ margin:7px 0 0; font:600 13px/1.5 var(--body); } .icv9-sum b{ font-family:var(--mono); }
@media (prefers-reduced-motion: reduce){ .icv9-str span, .icv9-rw div, .icv9-bars div{ transition:none; } }
`;
  if (!document.getElementById('icv9-css')) { const s = document.createElement('style'); s.id = 'icv9-css'; s.textContent = CSS; document.head.appendChild(s); }
  const Rst = ({ go }) => html`<div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${go}>↻ Reset</button></div>`;
  const cols = n => ({ gridTemplateColumns: `repeat(${n}, minmax(0,1fr))` });

  /* ── section 6: what the user types is text ── */
  function InputText({ ar }) {
    const [m, setM] = useState(0), [x, setX] = useState(5), [y, setY] = useState(3), F = ['', 'int', 'float'][m];
    const v = n => m === 0 ? '"' + n + '"' : m === 1 ? '' + n : n + '.0', T = ['str (text)', 'int', 'float'][m], out = m === 0 ? '' + x + y : m === 1 ? '' + (x + y) : (x + y) + '.0';
    const ln = (a, s) => html`${a} = ${F && html`<i>${F}(</i>`}input("${s}: ")${F && html`<i>)</i>`}${'\n'}`;
    const E = ['<b>input() gives text</b>, so + joins the two texts.', '<b>int()</b> changes each text to a whole number, so + adds.', '<b>float()</b> changes each text to a decimal number. This is what the labs write.'], A = ['اللي بييجي من <b>input نص</b>، فعلامة + بتلزق النصين جنب بعض.', 'هنا <b>int()‎</b> حوّلت كل نص لرقم صحيح، فعلامة + جمعت.', 'هنا <b>float()‎</b> حوّلت كل نص لرقم عشري. وده اللي المعمل بيكتبه.'];
    return html`<figure className="fig"><div className="fig-stage"><div className="icv9-w" dir="ltr">
      <pre className="icv9-code">${ln('x', 'First')}${ln('y', 'Second')}print(x + y)</pre>
      <div className="icv9-bt">${['input()', 'int(input())', 'float(input())'].map((b, j) => html`<button key=${j} aria-pressed=${String(j === m)} onClick=${() => setM(j)}>${b}</button>`)}</div>
      <label className="icv9-rg"><span>User types x</span><input type="range" min="0" max="20" value=${x} onInput=${e => setX(+e.target.value)} onChange=${() => {}} aria-label="First typed value" /><b>${x}</b></label>
      <label className="icv9-rg"><span>User types y</span><input type="range" min="0" max="20" value=${y} onInput=${e => setY(+e.target.value)} onChange=${() => {}} aria-label="Second typed value" /><b>${y}</b></label>
      <div className="icv9-mem"><div><small>x is ${T}</small>${v(x)}</div><div><small>y is ${T}</small>${v(y)}</div></div>
      <div className="icv9-out"><small>print(x + y)</small>${out}</div></div></div>
      <${Cap} en=${E[m]} ar=${A[m]} showAr=${ar} /><${Rst} go=${() => { setM(0); setX(5); setY(3); }} /></figure>`;
  }

  /* ── section 2: the slice ruler ── */
  const B = 'Hello, World!', N = B.length, PRE = [[2, 5], [null, 5], [2, null], [-5, -2]];
  function Slice({ ar }) {
    const [s, setS] = useState(2), [e, setE] = useState(5), at = (v, d) => v == null ? d : v < 0 ? Math.max(0, N + v) : v, a = at(s, 0), z = at(e, N);
    const nm = (p, q) => `b[${p == null ? '' : p}:${q == null ? '' : q}]`, out = B.slice(a, z), on = j => j >= a && j < z;
    const step = (v, set, d) => () => set(v == null ? (d < 0 ? N - 1 : 1) : Math.max(-N, Math.min(N, v + d)));
    const row = (l, v, set) => html`<div className="icv9-se"><span>${l}</span><button aria-label=${l + ' minus 1'} onClick=${step(v, set, -1)}>−</button><b>${v == null ? '·' : v}</b><button aria-label=${l + ' plus 1'} onClick=${step(v, set, 1)}>+</button><button aria-pressed=${String(v == null)} onClick=${() => set(v == null ? (l === 'start' ? 2 : 5) : null)}>leave it out</button></div>`;
    const en = !out ? 'The start is not before the end, so the slice is <b>empty</b>.' : s != null && s < 0 || e != null && e < 0 ? '<b>Negative</b> indexes count from the back: the last character is -1. The end is still <b>not included</b>.' : s == null || e == null ? 'No start: from the first character. No end: <b>to the last one</b>.' : `From position ${a} up to ${z}, but position ${z} is <b>not included</b>: ${z} - ${a} = ${z - a} character${z - a === 1 ? '' : 's'}.`;
    const arT = !out ? 'البداية مش قبل النهاية، فالناتج <b>نص فاضي</b>.' : s != null && s < 0 || e != null && e < 0 ? 'الأرقام <b>السالبة</b> بتعد من الآخر، وآخر حرف رقمه <bdi dir="ltr">-1</bdi>. والنهاية برضه <b>مش محسوبة</b>.' : s == null || e == null ? 'لو سبت البداية هيبدأ من أول حرف، ولو سبت النهاية هيكمّل <b>لآخر حرف</b>.' : `من مكان ${a} لحد مكان ${z}، بس مكان ${z} نفسه <b>مش محسوب</b>. عدد الحروف: ${z - a}.`;
    return html`<figure className="fig"><div className="fig-stage"><div className="icv9-w" dir="ltr">
      <div className="icv9-ix" style=${cols(N)}>${[...B].map((c, j) => html`<span key=${j} className=${on(j) ? 'icv9-on' : ''}>${j}</span>`)}</div>
      <div className="icv9-str" style=${cols(N)}>${[...B].map((c, j) => html`<span key=${j} className=${on(j) ? 'icv9-on' : ''}>${c === ' ' ? '\u00a0' : c}</span>`)}</div>
      <div className="icv9-ix" style=${cols(N)}>${[...B].map((c, j) => html`<span key=${j} className=${on(j) ? 'icv9-on' : ''}>${j - N}</span>`)}</div>
      ${row('start', s, setS)}${row('end', e, setE)}
      <div className="icv9-bt">${PRE.map((p, j) => html`<button key=${j} aria-pressed=${String(p[0] === s && p[1] === e)} onClick=${() => { setS(p[0]); setE(p[1]); }}>${nm(...p)}</button>`)}</div>
      <div className="icv9-out"><small>print(${nm(s, e)})</small>${out || '(empty text)'}</div></div></div>
      <${Cap} en=${en} ar=${arT} showAr=${ar} /></figure>`;
  }

  /* ── section 3: methods on the lab's sentence ── */
  const TX = 'I love apples, apple are my favorite fruit';
  const all = w => { const o = []; for (let i = TX.indexOf(w); i >= 0; i = TX.indexOf(w, i + w.length)) o.push(i); return o; };
  const MT = [
    ['txt.count("fruit")', '1', 'fruit', 'How many times the value occurs.', 'عدد مرات ظهور الكلمة.'],
    ['txt.count("apple")', '2', 'apple', '"apples" <b>contains</b> "apple", so the answer is 2.', 'الناتج 2، لأن apples نفسها <b>جواها</b> كلمة apple.'],
    ['len(txt)', '42', null, 'All characters: letters, spaces and the comma. The last index is 41.', 'كل الحروف والمسافات والفاصلة. وآخر رقم مكان هو 41.'],
    ['txt.find("favorite")', '28', 'favorite', 'The position where the value <b>starts</b>.', 'رقم المكان اللي الكلمة <b>بتبدأ</b> منه.'],
    ['txt.find("kiwi")', '-1', '', 'The value is not there: find() returns <b>-1</b>.', 'الكلمة مش موجودة، فالـ find بترجع <b><bdi dir="ltr">-1</bdi></b>.'],
    ['txt.index("kiwi")', 'ValueError', '', 'The value is not there: index() <b>stops the program</b>.', 'الكلمة مش موجودة، فالـ index <b>بتوقف البرنامج</b>.'],
    ['txt.replace("apple","kiwi")', TX.split('apple').join('kiwi'), 'apple', 'A <b>new</b> string. The boxes above, txt itself, did not change.', 'الناتج string <b>جديدة</b>. أما txt نفسها، اللي في المربعات، متغيرتش.'],
    ['txt.upper()', TX.toUpperCase(), '', 'A <b>new</b> string. The boxes above, txt itself, did not change.', 'الناتج string <b>جديدة</b>. أما txt نفسها، اللي في المربعات، متغيرتش.']];
  function Methods({ ar }) {
    const [k, setK] = useState(1), r = MT[k], hit = r[2] ? all(r[2]) : [], on = j => r[2] === null || hit.some(i => j >= i && j < i + r[2].length);
    return html`<figure className="fig"><div className="fig-stage"><div className="icv9-w" dir="ltr">
      ${[0, 14, 28].map(o => html`<div key=${o}><div className="icv9-str" style=${cols(14)}>${[...TX.slice(o, o + 14)].map((c, j) => html`<span key=${j} className=${on(o + j) ? 'icv9-on' : ''}>${c === ' ' ? '\u00a0' : c}</span>`)}</div>
        <div className="icv9-ix" style=${cols(14)}>${[...TX.slice(o, o + 14)].map((c, j) => html`<span key=${j} className=${hit.includes(o + j) ? 'icv9-on' : ''}>${o + j}</span>`)}</div></div>`)}
      <div className="icv9-bt">${MT.map((q, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${q[0].replace('txt.', '')}</button>`)}</div>
      <div className=${'icv9-out' + (k === 5 ? ' icv9-x' : '')}><small>print(${r[0]})</small>${r[1]}</div></div></div>
      <${Cap} en=${r[3]} ar=${r[4]} showAr=${ar} /></figure>`;
  }

  /* ── section 7: int, round, floor and ceil on the number line (t = tenths, so halves are exact) ── */
  const fl = t => Math.floor(t / 10), ce = t => Math.ceil(t / 10) + 0, rd = t => { const f = fl(t), r = t - f * 10; return r < 5 ? f : r > 5 ? f + 1 : f % 2 === 0 ? f : f + 1; };
  function Rounding({ ar }) {
    const [t, setT] = useState(73), f = fl(t), c = ce(t), r = rd(t), half = t - f * 10 === 5, n = f - 1, X = v => 34 + (v - n) * 84, tr = t < 0 ? c : f, s = (t / 10).toFixed(1), z = v => v === 0 ? 0 : v;
    const V = [['int(x)', tr], ['round(x)', r], ['floor(x)', f], ['ceil(x)', c]];
    const en = half ? `Exactly half way: Python 3 goes to the <b>even</b> number, ${z(r)} ‡` : f === c ? 'Already a whole number: all four agree.' : t < 0 ? `Negative: floor goes down to ${f}, but int only <b>cuts</b> the decimals and gives ${z(c)}.` : `ceil always goes <b>up</b>, floor always <b>down</b>, round to the <b>nearest</b>.`;
    const at = half ? `في النص بالظبط، فـ Python 3 بتروح للرقم <b>الزوجي</b>: <bdi dir="ltr">${z(r)}</bdi> ‡` : f === c ? 'الرقم صحيح أصلًا، فالأربعة زي بعض.' : t < 0 ? `رقم سالب: الـ floor بتنزل لـ <bdi dir="ltr">${f}</bdi>، لكن int <b>بتقطع</b> الكسر بس وتدّي <bdi dir="ltr">${z(c)}</bdi>.` : 'الـ ceil دايمًا <b>لفوق</b>، والـ floor دايمًا <b>لتحت</b>، والـ round <b>للأقرب</b>.';
    return html`<figure className="fig"><div className="fig-stage"><div className="icv9-w" dir="ltr">
      <svg className="icv9-svg" viewBox="0 0 320 104" role="img" aria-label=${'Number line with x = ' + s}>
        <path d="M10 62H310" stroke="var(--graphite)" strokeWidth="2" />${[0, 1, 2, 3].map(j => html`<g key=${j}><path d=${`M${X(n + j)} 54V70`} stroke="var(--graphite)" strokeWidth="2" /><text x=${X(n + j)} y="92" textAnchor="middle" fontSize="16" className=${n + j === r ? 'icv9-k' : ''}>${n + j}</text></g>`)}
        ${f !== c && html`<g fill="none" stroke="var(--fig-k)" strokeWidth="2.4" strokeLinejoin="round"><path d=${`M${X(t / 10)} 46Q${(X(t / 10) + X(r)) / 2} 24 ${X(r)} 48`} /><path d=${`M${X(r) - 6} 41L${X(r)} 49L${X(r) + 6} 41`} /></g>`}
        <circle cx=${X(t / 10)} cy="62" r="6.5" fill="var(--fig-k)" /><text x=${X(t / 10)} y="18" textAnchor="middle" fontSize="16" className="icv9-k">x = ${s}</text></svg>
      <label className="icv9-rg"><span>x</span><input type="range" min="-30" max="80" value=${t} onInput=${e => setT(+e.target.value)} onChange=${() => {}} aria-label="x in tenths" /><b>${s}</b></label>
      <div className="icv9-fn">${V.map(v => html`<div key=${v[0]}><span>${v[0]}</span><b>${z(v[1])}</b></div>`)}</div>
      <div className="icv9-bt">${[73, 75, 25, 27, -28].map(v => html`<button key=${v} aria-pressed=${String(v === t)} onClick=${() => setT(v)}>${(v / 10).toFixed(1)}</button>`)}</div></div></div>
      <${Cap} en=${en + ' The arrow is round().'} ar=${at + ' السهم هو الـ round.'} showAr=${ar} /></figure>`;
  }

  /* ── section 8: the quadratic program, corrected and as the lab stores the values ── */
  const nf = v => { const r = Math.round(v * 100) / 100; return String(r === 0 ? 0 : r); };
  function Quad({ ar }) {
    const [q, setQ] = useState([1, 5, 6]), [lab, setLab] = useState(false), a = lab ? q[1] : q[0], b = lab ? q[0] : q[1], c = q[2], d = b * b - 4 * a * c;
    const set = (j, v) => { const n = q.slice(); n[j] = Math.max(j ? -9 : 1, Math.min(9, n[j] + v)); setQ(n); };
    const tm = (k, s, first) => k === 0 ? '' : (first ? (k < 0 ? '-' : '') : k < 0 ? ' - ' : ' + ') + (Math.abs(k) === 1 && s ? '' : Math.abs(k)) + s, eq = (tm(a, 'x²', true) + tm(b, 'x', a === 0) + tm(c, '', a === 0 && b === 0) || '0') + ' = 0';
    const im = Math.sqrt(Math.abs(d)) / Math.abs(2 * a), re = -b / (2 * a), roots = a === 0 ? 'ZeroDivisionError' : d >= 0 ? nf((-b - Math.sqrt(d)) / (2 * a)) + '  and  ' + nf((-b + Math.sqrt(d)) / (2 * a)) : (nf(re) === '0' ? '' : nf(re) + ' ') + '± ' + nf(im) + 'j';
    const en = a === 0 ? 'The program divides by 2*a, so a must not be 0.' : lab ? "The lab's lines store the first value in <b>b</b> and the second in <b>a</b>, so it solves <b>another equation</b> ‡" : d < 0 ? 'd is negative, so the roots are <b>complex</b>. math.sqrt(d) would stop with a ValueError; <b>cmath</b> gives an answer with j ‡' : 'Each message and its variable agree. For 1, 5, 6 the roots are <b>-3 and -2</b>.';
    const at = a === 0 ? 'البرنامج بيقسم على ضعف a، فمينفعش تبقى صفر.' : lab ? 'سطور المعمل بتخزن أول قيمة في <b>b</b> والتانية في <b>a</b>، فالبرنامج بيحل <b>معادلة تانية</b> ‡' : d < 0 ? 'الـ d سالبة، فالجذور <b>complex</b>. الـ math.sqrt كانت هتوقف بـ ValueError، والـ <b>cmath</b> بتدّي إجابة فيها j ‡' : 'كل رسالة بتخزن في الـ variable بتاعها. ومع 1 و 5 و 6 الجذور <b><bdi dir="ltr">-3</bdi> و <bdi dir="ltr">-2</bdi></b>.';
    return html`<figure className="fig"><div className="fig-stage"><div className="icv9-w" dir="ltr">
      ${['a', 'b', 'c'].map((l, j) => html`<div key=${l} className="icv9-se" style=${{ gridTemplateColumns: 'minmax(0,1fr) 44px 36px 44px' }}><span>Enter value of ${l}:</span><button aria-label=${l + ' minus 1'} onClick=${() => set(j, -1)}>−</button><b>${q[j]}</b><button aria-label=${l + ' plus 1'} onClick=${() => set(j, 1)}>+</button></div>`)}
      <div className="icv9-bt icv9-sans"><button aria-pressed=${String(!lab)} onClick=${() => setLab(false)}>Corrected program</button><button aria-pressed=${String(lab)} onClick=${() => setLab(true)}>The lab's lines</button></div>
      <p className="icv9-sum">Stored: <b>a = ${a}, b = ${b}, c = ${c}</b><br/>It solves: <b>${eq}</b><br/>d = b² - 4ac = <b>${d}</b></p>
      <div className=${'icv9-out' + (a === 0 || lab ? ' icv9-x' : '')}><small>roots (2 decimals)</small>${roots}</div></div></div>
      <${Cap} en=${en} ar=${at} showAr=${ar} /><${Rst} go=${() => { setQ([1, 5, 6]); setLab(false); }} /></figure>`;
  }

  /* ── sections 9 and 13: the way into something nested, one bracket at a time ── */
  const LST = { name: 'x', key: ['[1]', '[2]', '[1]', '[2]'], rows: [['10', 'a list', "'foo'"], ['3.141', '20', 'a list'], ['30', "'baz'", '2.718'], ['b', 'a', 'z']], pick: [1, 2, 1, 2], lab: ['0', '1', '2'],
    steps: [{ en: 'x is a list of 3 items. Item 1 is <b>another list</b>.', ar: 'الـ x فيها 3 عناصر، والعنصر رقم 1 هو نفسه <b>list تانية</b>.' }, { en: '<b>[1]</b> opens the inner list. Its item 2 is a list too.', ar: 'أول رقم <b><bdi dir="ltr">[1]</bdi></b> دخّلنا القايمة الداخلية، والعنصر رقم 2 فيها list كمان.' }, { en: '<b>[2]</b> opens it: 30, baz, 2.718.', ar: 'تاني رقم <b><bdi dir="ltr">[2]</bdi></b> فتحها، وجواها كلمة baz في مكان 1.' }, { en: '<b>[1]</b> is the word baz. A word has indexes too: b is 0.', ar: 'تالت رقم <b><bdi dir="ltr">[1]</bdi></b> جاب الكلمة baz. والكلمة كمان ليها أرقام، والـ b رقمه 0.' }, { en: '<b>[2]</b> is its third letter: <b>z</b>.', ar: 'رابع رقم <b><bdi dir="ltr">[2]</bdi></b> جاب تالت حرف: <b>z</b>.' }], end: 'z' };
  const DCT = { name: 'sampleDict', key: ['["class"]', '["student"]', '["marks"]', '["history"]'], rows: [['a dictionary'], ['a dictionary'], ['"Mike"', 'a dictionary'], ['70', '80']], pick: [0, 0, 1, 1], lab: [['"class"'], ['"student"'], ['"name"', '"marks"'], ['"physics"', '"history"']],
    steps: [{ en: 'The outer dictionary has one key: <b>class</b>.', ar: 'الـ dictionary الخارجية فيها key واحد: <b>class</b>.' }, { en: 'Inside it: the key <b>student</b>.', ar: 'جواها key اسمه <b>student</b>.' }, { en: 'Inside student: <b>name</b> and <b>marks</b>. We need marks.', ar: 'جوه student فيه <b>name</b> و <b>marks</b>، وإحنا عايزين marks.' }, { en: 'Inside marks: <b>physics</b> and <b>history</b>.', ar: 'جوه marks فيه <b>physics</b> و <b>history</b>.' }, { en: 'The value is <b>80</b>. Skip one level, and you get a KeyError.', ar: 'القيمة هي <b>80</b>. ولو نطّيت مستوى هيطلعلك KeyError.' }], end: '80' };
  const Path = D => function ({ ar }) {
    const [i, ctl] = useSteps(5, 3200), shown = Math.min(i, 3);
    return html`<figure className="fig"><div className="fig-stage"><div className="icv9-w icv9-lv" dir="ltr">
      ${D.rows.map((r, j) => html`<div key=${j} className=${'icv9-lv ' + pop(j <= shown)}><p>${j === 0 ? D.name : D.key[j - 1]}</p><div className="icv9-rw" style=${cols(r.length)}>${r.map((v, m) => html`<div key=${m} className=${m === D.pick[j] && i > j ? 'icv9-on' : ''}><small>${Array.isArray(D.lab[0]) ? D.lab[j][m] : D.lab[m]}</small>${v}</div>`)}</div></div>`)}
      <div className="icv9-out"><small>${i < 4 ? 'so far' : 'print'}</small>${D.name}${D.key.slice(0, i).join('')}${i === 4 ? html`<br/>→ ${D.end}` : ''}</div></div></div>
      <${Cap} ...${D.steps[i]} showAr=${ar} /><${Bar} steps=${D.steps} i=${i} ctl=${ctl} /></figure>`;
  };

  /* ── section 10: change, add and remove on one list ── */
  const L0 = ['apple', 'banana', 'cherry'];
  const LO = [
    ['x[1] = "Mango"', x => x.length > 1, x => [x.map((v, i) => i === 1 ? 'Mango' : v), [1]], 'The item at index 1 is <b>replaced</b>.', 'العنصر اللي في مكان 1 <b>اتبدّل</b>.'],
    ['x.append("orange")', x => x.length < 8, x => [x.concat('orange'), [x.length]], 'append() adds at the <b>end</b>.', 'الـ append بتزوّد في <b>الآخر</b>.'],
    ['x.insert(1, "kiwi")', x => x.length < 8, x => [[...x.slice(0, 1), 'kiwi', ...x.slice(1)], [Math.min(1, x.length)]], 'insert() adds <b>at an index</b>; the items after it move one place.', 'الـ insert بتزوّد <b>في مكان محدد</b>، واللي بعده بيتزحزح خطوة.'],
    ['x.extend(["fig", "date"])', x => x.length < 7, x => [x.concat('fig', 'date'), [x.length, x.length + 1]], 'extend() adds <b>the elements</b> of another list.', 'الـ extend بتزوّد <b>عناصر</b> list تانية.'],
    ['x.remove("banana")', x => x.includes('banana'), x => { const i = x.indexOf('banana'); return [x.filter((v, j) => j !== i), []]; }, 'remove() works <b>by value</b>, and removes the first occurrence only.', 'الـ remove بتشيل <b>بالقيمة</b>، وأول ظهور بس.'],
    ['x.pop(1)', x => x.length > 1, x => [x.filter((v, j) => j !== 1), []], 'pop(1) removes <b>by index</b>.', 'الـ pop ومعاها 1 بتشيل <b>برقم المكان</b>.'],
    ['x.pop()', x => x.length > 0, x => [x.slice(0, -1), []], 'pop() with no index removes the <b>last</b> item.', 'الـ pop الفاضية بتشيل <b>آخر عنصر</b>.'],
    ['del x[0]', x => x.length > 0, x => [x.slice(1), []], 'del x[0] removes the item at index 0. All the others move back one place.', 'الـ del شالت العنصر اللي في مكان 0، والباقي رجع خطوة.'],
    ['x.clear()', x => x.length > 0, () => [[], []], 'clear() empties the list. The list <b>still exists</b>.', 'الـ clear فضّت الـ list، بس الـ list نفسها <b>لسه موجودة</b>.']];
  function ListOps({ ar }) {
    const [st, setSt] = useState({ x: L0, on: [], k: -1 }), o = LO[st.k];
    return html`<figure className="fig"><div className="fig-stage"><div className="icv9-w" dir="ltr">
      <pre className="icv9-code">${o ? o[0] : 'x = ["apple","banana","cherry"]'}</pre>
      <div className="icv9-li" style=${{ marginTop: '8px' }}>${st.x.length ? st.x.map((v, i) => html`<div key=${i} className=${st.on.includes(i) ? 'icv9-on' : ''}><small>${i}</small>${v}</div>`) : html`<p className="icv9-nil">[ ]</p>`}</div>
      <div className="icv9-bt">${LO.map((q, k) => html`<button key=${k} disabled=${!q[1](st.x)} aria-pressed=${String(k === st.k)} onClick=${() => { const [x, on] = q[2](st.x); setSt({ x, on, k }); }}>${q[0]}</button>`)}</div></div></div>
      <${Cap} en=${o ? o[3] : 'Tap a line of code: it runs on this list. The small numbers are the indexes.'} ar=${o ? o[4] : 'اضغط على أي سطر كود وهيشتغل على الـ list دي. الأرقام الصغيرة هي الـ index.'} showAr=${ar} /><${Rst} go=${() => setSt({ x: L0, on: [], k: -1 })} /></figure>`;
  }

  /* ── section 11: sort and reverse ── */
  const S0 = [3, 7, 1, 6, 9, 2, 5, 8];
  const SO = [['x.sort()', x => x.slice().sort((a, b) => a - b), 'sort(): ascending, from small to large.', 'الـ sort رتّبت تصاعدي: من الصغير للكبير.'], ['x.reverse()', x => x.slice().reverse(), 'reverse() only reads the list <b>from the end</b>. It does not sort ‡', 'الـ reverse قلبت الترتيب <b>من الآخر للأول</b> بس. هي مش بترتّب ‡'], ['x.sort(reverse = True)', x => x.slice().sort((a, b) => b - a), 'Descending in <b>one line</b>.', 'ترتيب تنازلي في <b>سطر واحد</b>.']];
  function SortRev({ ar }) {
    const [x, setX] = useState(S0), [h, setH] = useState([]), k = h[h.length - 1], done = x.every((v, i) => !i || x[i - 1] > v);
    const go = j => { setX(SO[j][1](x)); setH(h.concat(j).slice(-2)); };
    return html`<figure className="fig"><div className="fig-stage"><div className="icv9-w" dir="ltr">
      <div className="icv9-bars">${x.map((v, i) => html`<div key=${i} style=${{ height: 18 + v * 11 + 'px' }}>${v}</div>`)}</div>
      <div className="icv9-out"><small>${h.length ? h.map(j => SO[j][0]).join('  then  ') : 'the list at the start'}</small>[${x.join(', ')}]</div>
      <div className="icv9-bt">${SO.map((s, j) => html`<button key=${j} onClick=${() => go(j)}>${s[0]}</button>`)}</div></div></div>
      <${Cap} en=${(k == null ? '<b>LAB 7 exercise 1:</b> make it descending. Try reverse() alone first.' : SO[k][2]) + (done ? ' <b>Descending: solved.</b>' : '')} ar=${(k == null ? 'تمرين 1 من <b>LAB 7</b>: خلّيها تنازلي. جرّب الـ reverse لوحدها الأول.' : SO[k][3]) + (done ? ' <b>بقت تنازلي، كده اتحلّت.</b>' : '')} showAr=${ar} /><${Rst} go=${() => { setX(S0); setH([]); }} /></figure>`;
  }

  /* ── section 13: one dictionary, all the operations ── */
  const D0 = [['brand', 'Ford'], ['model', 'Mustang'], ['year', 1964]], rp = v => typeof v === 'number' ? '' + v : "'" + v + "'";
  const put = (d, k, v) => d.some(p => p[0] === k) ? d.map(p => p[0] === k ? [k, v] : p) : d.concat([[k, v]]), get = (d, k) => { const p = d.find(q => q[0] === k); return p && p[1]; };
  const DO = [
    ['x["year"] = 2018', d => put(d, 'year', 2018), 'year', d => get(d, 'year') != null ? ['The key exists, so its value <b>changes</b>.', 'الـ key موجود، فالقيمة بتاعته <b>اتغيّرت</b>.'] : ['The key is not there now, so a <b>new</b> pair is added.', 'الـ key مش موجود دلوقتي، فاتضاف زوج <b>جديد</b>.']],
    ['x["color"] = "red"', d => put(d, 'color', 'red'), 'color', d => get(d, 'color') == null ? ['A <b>new</b> key: the pair is added at the end.', 'ده key <b>جديد</b>، فالزوج اتضاف في الآخر.'] : ['The key is already there. No second copy: <b>no duplicate keys</b>.', 'الـ key موجود أصلًا، ومفيش نسخة تانية: <b>الـ key مش بيتكرر</b>.']],
    ['x.update({"year": 2020})', d => put(d, 'year', 2020), 'year', () => ['update() changes the value, or adds the pair if the key does not exist.', 'الـ update بتغيّر القيمة، ولو الـ key مش موجود بتضيفه.']],
    ['x.pop("model")', d => d.filter(p => p[0] !== 'model'), null, () => ['pop() removes the pair with <b>this key</b>.', 'الـ pop شالت الزوج اللي الـ <b>key</b> بتاعه model.'], d => get(d, 'model') != null],
    ['x.popitem()', d => d.slice(0, -1), null, () => ['popitem() removes the <b>last inserted</b> pair.', 'الـ popitem شالت <b>آخر زوج دخل</b>.'], d => d.length > 0],
    ['x.clear()', () => [], null, () => ['clear() leaves an empty dictionary.', 'الـ clear سابت dictionary فاضية.'], d => d.length > 0],
    ['x["color"]', null, 'color', d => get(d, 'color') == null ? ['The key is missing: the program <b>stops</b> ‡', 'الـ key مش موجود، فالبرنامج <b>بيقف</b> ‡'] : ['The value of the key color.', 'دي قيمة الـ key اللي اسمه color.'], null, d => get(d, 'color') == null ? "KeyError: 'color'" : 'red'],
    ['x.get("color")', null, 'color', d => get(d, 'color') == null ? ['The key is missing: get() gives <b>None</b> and the program goes on ‡', 'الـ key مش موجود، فالـ get رجّعت <b>None</b> والبرنامج كمّل ‡'] : ['The same result as x["color"].', 'نفس نتيجة القوسين المربعين.'], null, d => get(d, 'color') == null ? 'None' : 'red']];
  function DictOps({ ar }) {
    const S = { d: D0, k: -1, cap: null, out: null }, [st, setSt] = useState(S), o = DO[st.k], pr = '{' + st.d.map(p => "'" + p[0] + "': " + rp(p[1])).join(', ') + '}';
    return html`<figure className="fig"><div className="fig-stage"><div className="icv9-w" dir="ltr">
      <div className="icv9-kv" style=${{ minHeight: '130px', alignContent: 'start' }}>${st.d.length ? st.d.map(p => html`<div key=${p[0]} className=${o && o[2] === p[0] ? 'icv9-on' : ''}><b>"${p[0]}"</b><span>${typeof p[1] === 'number' ? p[1] : '"' + p[1] + '"'}</span></div>`) : html`<p className="icv9-nil">{ }</p>`}</div>
      <div className=${'icv9-out' + (st.out && /Error/.test(st.out) ? ' icv9-x' : '')} style=${{ fontSize: '13px' }}><small>${st.out ? 'print(' + o[0] + ')' : (o ? o[0] + '   then   ' : '') + 'print(x)'}</small>${st.out || pr}</div>
      <div className="icv9-bt">${DO.map((q, k) => html`<button key=${k} disabled=${q[4] ? !q[4](st.d) : false} aria-pressed=${String(k === st.k)} onClick=${() => setSt({ d: q[1] ? q[1](st.d) : st.d, k, cap: q[3](st.d), out: q[5] ? q[5](st.d) : null })}>${q[1] ? q[0] : 'print(' + q[0] + ')'}</button>`)}</div></div></div>
      <${Cap} en=${st.cap ? st.cap[0] : 'Keys on the left, values on the right. Tap a line of code.'} ar=${st.cap ? st.cap[1] : 'الـ keys على الشمال والقيم على اليمين. اضغط على أي سطر كود.'} showAr=${ar} /><${Rst} go=${() => setSt(S)} /></figure>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'ic-input-text': InputText, 'ic-slice': Slice, 'ic-str-methods': Methods, 'ic-rounding': Rounding, 'ic-quadratic': Quad, 'ic-nested-list': Path(LST), 'ic-list-ops': ListOps, 'ic-sort-reverse': SortRev, 'ic-dict-ops': DictOps, 'ic-nested-dict': Path(DCT) });
})();

/* ── part L10 ── */
/* ── part L10 ── */
// Introduction to Computer Science visuals, Lecture 10 (Python 2: conditions, loops, functions). The step-by-step runs (RUNS) were recorded from real Python 3 (sys.settrace),
// so the highlighted line, the variables and the screen are exactly what the interpreter does. The rest: comparisons, and/or/not as switches, range() on a number grid, star shapes, arguments to parameters.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar, calm } = window.FIGKIT;
  const CSS = `
.icv10-w{ max-width:460px; margin:0 auto; color:var(--ink); }
.icv10-code{ border:1px solid var(--line); border-left:4px solid var(--fig-k); border-radius:7px; background:var(--paper); padding:5px 0; font:500 12.5px/1.45 var(--mono); font-variant-ligatures:none; }
.icv10-code div{ display:grid; grid-template-columns:24px minmax(0,1fr); padding-right:5px; }
.icv10-code i{ font-style:normal; color:var(--graphite); font-size:11.5px; line-height:18px; text-align:right; padding-right:7px; user-select:none; }
.icv10-code span{ white-space:pre-wrap; overflow-wrap:anywhere; padding-left:2em; text-indent:-2em; }
.icv10-code div.icv10-on{ background:color-mix(in srgb, var(--fig-k) 24%, var(--paper)); box-shadow:inset 3px 0 0 var(--fig-k); font-weight:700; }
.icv10-ev{ margin:6px 0; min-height:28px; border-radius:7px; background:var(--paper); border:1px solid var(--line); padding:4px 8px; font:600 12.5px/1.45 var(--mono); text-align:center; font-variant-ligatures:none; overflow-wrap:anywhere; }
.icv10-ev b{ display:inline-block; padding:0 7px; border-radius:5px; color:#fff; background:var(--ok); } .icv10-ev b.icv10-f{ background:var(--pen); }
:root[data-theme="dark"] .icv10-ev b{ color:#111; } @media (prefers-color-scheme: dark){ :root:not([data-theme="light"]) .icv10-ev b{ color:#111; } }
.icv10-two{ display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1.15fr); gap:7px; align-items:stretch; }
.icv10-two.icv10-one{ grid-template-columns:minmax(0,1fr); }
.icv10-h{ margin:0 0 2px; font:700 11.5px/1.3 var(--body); color:var(--graphite); }
.icv10-vars{ display:flex; flex-direction:column; gap:4px; align-items:flex-start; }
.icv10-vars span{ font:700 12.5px/1.35 var(--mono); border:1.5px solid var(--line); border-radius:6px; background:var(--paper); padding:2px 6px; overflow-wrap:anywhere; max-width:100%; box-sizing:border-box; }
.icv10-vars span.icv10-new{ border-color:var(--fig-k); box-shadow:0 0 0 1px var(--fig-k); }
.icv10-scr{ background:#161B24; border-radius:7px; padding:6px 8px; font:500 12.5px/1.42 var(--mono); color:#E8EDF5; white-space:pre-wrap; overflow-wrap:anywhere; box-sizing:border-box; border:1px solid var(--line); font-variant-ligatures:none; }
.icv10-scr div{ min-height:1.42em; } .icv10-scr div.icv10-new{ color:#FFE08A; font-weight:700; }
.icv10-tabs{ display:flex; flex-wrap:wrap; gap:5px; margin:0 0 7px; }
.icv10-tabs button{ flex:1 1 auto; font:700 12.5px/1.2 var(--body); min-height:34px; padding:4px 8px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.icv10-tabs.icv10-mono button{ font:600 12px/1.2 var(--mono); min-height:32px; }
.icv10-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.icv10-step{ display:grid; grid-auto-flow:column; grid-auto-columns:minmax(0,1fr); gap:7px; margin:0 0 8px; }
.icv10-step > div{ text-align:center; font:700 12px/1.3 var(--body); color:var(--graphite); }
.icv10-step p{ display:grid; grid-template-columns:28px minmax(0,1fr) 28px; margin:2px 0 0; border:1.5px solid var(--line); border-radius:8px; overflow:hidden; background:var(--paper); }
.icv10-step p button{ border:0; background:var(--paper-2); color:var(--ink); font:700 17px/34px var(--body); height:34px; padding:0; cursor:pointer; } .icv10-step p button:disabled{ opacity:.35; }
.icv10-step p b{ font:700 14px/34px var(--mono); color:var(--ink); }
.icv10-six{ display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:6px; }
.icv10-six div{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:5px 6px; text-align:center; font:500 12px/1.35 var(--body); }
.icv10-six div.icv10-y{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 11%, var(--paper)); }
.icv10-six code{ display:block; font:700 14px/1.4 var(--mono); font-variant-ligatures:none; background:none; padding:0; }
.icv10-six b{ color:var(--pen); } .icv10-six .icv10-y b{ color:var(--ok); }
.icv10-grid{ display:grid; grid-template-columns:repeat(10, minmax(0,1fr)); gap:3px; }
.icv10-grid span{ font:600 12px/24px var(--mono); text-align:center; border-radius:5px; background:var(--paper); border:1px solid var(--line); color:var(--graphite); }
.icv10-grid span.icv10-in{ background:var(--fig-s); color:#fff; border-color:transparent; font-weight:800; }
.icv10-grid span.icv10-stop{ border:2px solid var(--pen); color:var(--pen); line-height:22px; font-weight:800; }
.icv10-sum{ margin:8px 0 0; text-align:center; font:700 13px/1.4 var(--mono); overflow-wrap:anywhere; } .icv10-sum small{ display:block; font:600 12.5px/1.4 var(--body); color:var(--graphite); }
.icv10-svg{ display:block; width:100%; height:auto; max-width:420px !important; margin:0 auto; }
.icv10-svg text{ fill:var(--ink); font-family:var(--body); } .icv10-svg text.icv10-m{ font-family:var(--mono); font-variant-ligatures:none; } .icv10-svg text.icv10-mu{ fill:var(--graphite); } .icv10-svg text.icv10-r{ fill:var(--pen); font-weight:700; } .icv10-svg text.icv10-ok{ fill:var(--ok); font-weight:700; }
.icv10-bx{ fill:var(--paper); stroke:var(--graphite); stroke-width:1.6; } .icv10-bx.icv10-on{ stroke:var(--fig-k); stroke-width:2.4; fill:color-mix(in srgb, var(--fig-k) 16%, var(--paper)); } .icv10-bx.icv10-bad{ stroke:var(--pen); stroke-width:2.4; stroke-dasharray:5 4; }
.icv10-wire{ fill:none; stroke:var(--graphite); stroke-width:2.4; stroke-linecap:round; } .icv10-wire.icv10-on{ stroke:var(--ok); stroke-width:3.4; }
.icv10-arrow{ fill:none; stroke:var(--fig-k); stroke-width:2.6; stroke-linecap:round; stroke-linejoin:round; }
.icv10-draw{ stroke-dasharray:340; animation:icv10-dr .9s ease-out both; } @keyframes icv10-dr{ from{ stroke-dashoffset:340; } to{ stroke-dashoffset:0; } }
@media (prefers-reduced-motion: reduce){ .icv10-draw{ animation:none; } }
`;
  if (!document.getElementById('icv10-css')) { const s = document.createElement('style'); s.id = 'icv10-css'; s.textContent = CSS; document.head.appendChild(s); }
  const RUNS = {"chain":[{"tab":"if / elif / else","runs":[{"src":"a = 33\nb = 200\nif b > a:\n  print(\"b is greater than a\")\nelif a == b:\n  print(\"a and b are equal\")\nelse:\n  print(\"a is greater than b\")","test":"a = 33, b = 200","out":"b is greater than a\n","st":[[1,"a = 33",0,"s","a","33"],[2,"a = 33|b = 200",0,"s","b","200"],[3,"a = 33|b = 200",0,"c","200 > 33",1,"if"],[4,"a = 33|b = 200",20,"p","b is greater than a",""]]},{"src":"a = 33\nb = 33\nif b > a:\n  print(\"b is greater than a\")\nelif a == b:\n  print(\"a and b are equal\")\nelse:\n  print(\"a is greater than b\")","test":"a = 33, b = 33","out":"a and b are equal\n","st":[[1,"a = 33",0,"s","a","33"],[2,"a = 33|b = 33",0,"s","b","33"],[3,"a = 33|b = 33",0,"c","33 > 33",0,"if"],[5,"a = 33|b = 33",0,"c","33 == 33",1,"elif"],[6,"a = 33|b = 33",18,"p","a and b are equal",""]]},{"src":"a = 200\nb = 33\nif b > a:\n  print(\"b is greater than a\")\nelif a == b:\n  print(\"a and b are equal\")\nelse:\n  print(\"a is greater than b\")","test":"a = 200, b = 33","out":"a is greater than b\n","st":[[1,"a = 200",0,"s","a","200"],[2,"a = 200|b = 33",0,"s","b","33"],[3,"a = 200|b = 33",0,"c","33 > 200",0,"if"],[5,"a = 200|b = 33",0,"c","200 == 33",0,"elif"],[8,"a = 200|b = 33",20,"p","a is greater than b",""]]}]},{"tab":"nested if","runs":[{"src":"num = 5\nif num > 0:\n    print(\"The number is positive.\")\nelse:\n    if num < 0:\n        print(\"The number is negative.\")\n    else:\n        print(\"The number is zero.\")","test":"num = 5","out":"The number is positive.\n","st":[[1,"num = 5",0,"s","num","5"],[2,"num = 5",0,"c","5 > 0",1,"if"],[3,"num = 5",24,"p","The number is positive.",""]]},{"src":"num = -3\nif num > 0:\n    print(\"The number is positive.\")\nelse:\n    if num < 0:\n        print(\"The number is negative.\")\n    else:\n        print(\"The number is zero.\")","test":"num = -3","out":"The number is negative.\n","st":[[1,"num = -3",0,"s","num","-3"],[2,"num = -3",0,"c","-3 > 0",0,"if"],[5,"num = -3",0,"c","-3 < 0",1,"if"],[6,"num = -3",24,"p","The number is negative.",""]]},{"src":"num = 0\nif num > 0:\n    print(\"The number is positive.\")\nelse:\n    if num < 0:\n        print(\"The number is negative.\")\n    else:\n        print(\"The number is zero.\")","test":"num = 0","out":"The number is zero.\n","st":[[1,"num = 0",0,"s","num","0"],[2,"num = 0",0,"c","0 > 0",0,"if"],[5,"num = 0",0,"c","0 < 0",0,"if"],[8,"num = 0",20,"p","The number is zero.",""]]}]}],"while":[{"tab":"while","runs":[{"src":"i = 1\nwhile i < 6:\n  print(i)\n  i += 1","test":null,"out":"1\n2\n3\n4\n5\n","st":[[1,"i = 1",0,"s","i","1"],[2,"i = 1",0,"c","1 < 6",1,"while"],[3,"i = 1",2,"p","1",""],[4,"i = 2",2,"s","i","2"],[2,"i = 2",2,"c","2 < 6",1,"while"],[3,"i = 2",4,"p","2",""],[4,"i = 3",4,"s","i","3"],[2,"i = 3",4,"c","3 < 6",1,"while"],[3,"i = 3",6,"p","3",""],[4,"i = 4",6,"s","i","4"],[2,"i = 4",6,"c","4 < 6",1,"while"],[3,"i = 4",8,"p","4",""],[4,"i = 5",8,"s","i","5"],[2,"i = 5",8,"c","5 < 6",1,"while"],[3,"i = 5",10,"p","5",""],[4,"i = 6",10,"s","i","6"],[2,"i = 6",10,"c","6 < 6",0,"while"]]}]}],"wstop":[{"tab":"break","runs":[{"src":"i = 1\nwhile i < 6:\n  print(i)\n  if (i == 3):\n    break\n  i += 1","test":null,"out":"1\n2\n3\n","st":[[1,"i = 1",0,"s","i","1"],[2,"i = 1",0,"c","1 < 6",1,"while"],[3,"i = 1",2,"p","1",""],[4,"i = 1",2,"c","1 == 3",0,"if"],[6,"i = 2",2,"s","i","2"],[2,"i = 2",2,"c","2 < 6",1,"while"],[3,"i = 2",4,"p","2",""],[4,"i = 2",4,"c","2 == 3",0,"if"],[6,"i = 3",4,"s","i","3"],[2,"i = 3",4,"c","3 < 6",1,"while"],[3,"i = 3",6,"p","3",""],[4,"i = 3",6,"c","3 == 3",1,"if"],[5,"i = 3",6,"b","",""]]}]},{"tab":"continue","runs":[{"src":"i = 0\nwhile i < 6:\n  i += 1\n  if i == 3:\n    continue\n  print(i)","test":null,"out":"1\n2\n4\n5\n6\n","st":[[1,"i = 0",0,"s","i","0"],[2,"i = 0",0,"c","0 < 6",1,"while"],[3,"i = 1",0,"s","i","1"],[4,"i = 1",0,"c","1 == 3",0,"if"],[6,"i = 1",2,"p","1",""],[2,"i = 1",2,"c","1 < 6",1,"while"],[3,"i = 2",2,"s","i","2"],[4,"i = 2",2,"c","2 == 3",0,"if"],[6,"i = 2",4,"p","2",""],[2,"i = 2",4,"c","2 < 6",1,"while"],[3,"i = 3",4,"s","i","3"],[4,"i = 3",4,"c","3 == 3",1,"if"],[5,"i = 3",4,"k","",""],[2,"i = 3",4,"c","3 < 6",1,"while"],[3,"i = 4",4,"s","i","4"],[4,"i = 4",4,"c","4 == 3",0,"if"],[6,"i = 4",6,"p","4",""],[2,"i = 4",6,"c","4 < 6",1,"while"],[3,"i = 5",6,"s","i","5"],[4,"i = 5",6,"c","5 == 3",0,"if"],[6,"i = 5",8,"p","5",""],[2,"i = 5",8,"c","5 < 6",1,"while"],[3,"i = 6",8,"s","i","6"],[4,"i = 6",8,"c","6 == 3",0,"if"],[6,"i = 6",10,"p","6",""],[2,"i = 6",10,"c","6 < 6",0,"while"]]}]},{"tab":"else","runs":[{"src":"i = 1\nwhile i < 6:\n  print(i)\n  i += 1\nelse:\n  print(\"i is no longer less than 6\")","test":null,"out":"1\n2\n3\n4\n5\ni is no longer less than 6\n","st":[[1,"i = 1",0,"s","i","1"],[2,"i = 1",0,"c","1 < 6",1,"while"],[3,"i = 1",2,"p","1",""],[4,"i = 2",2,"s","i","2"],[2,"i = 2",2,"c","2 < 6",1,"while"],[3,"i = 2",4,"p","2",""],[4,"i = 3",4,"s","i","3"],[2,"i = 3",4,"c","3 < 6",1,"while"],[3,"i = 3",6,"p","3",""],[4,"i = 4",6,"s","i","4"],[2,"i = 4",6,"c","4 < 6",1,"while"],[3,"i = 4",8,"p","4",""],[4,"i = 5",8,"s","i","5"],[2,"i = 5",8,"c","5 < 6",1,"while"],[3,"i = 5",10,"p","5",""],[4,"i = 6",10,"s","i","6"],[2,"i = 6",10,"c","6 < 6",0,"while"],[6,"i = 6",37,"p","i is no longer less than 6",""]]}]}],"for":[{"tab":"every item","runs":[{"src":"fruits = [\"apple\", \"banana\", \"cherry\"]\nfor x in fruits:\n  print(x)","test":null,"out":"apple\nbanana\ncherry\n","st":[[1,"fruits = ['apple', 'banana', 'cherry']",0,"s","fruits","['apple', 'banana', 'cherry']"],[2,"fruits = ['apple', 'banana', 'cherry']|x = 'apple'",0,"f","x","'apple'"],[3,"fruits = ['apple', 'banana', 'cherry']|x = 'apple'",6,"p","apple",""],[2,"fruits = ['apple', 'banana', 'cherry']|x = 'banana'",6,"f","x","'banana'"],[3,"fruits = ['apple', 'banana', 'cherry']|x = 'banana'",13,"p","banana",""],[2,"fruits = ['apple', 'banana', 'cherry']|x = 'cherry'",13,"f","x","'cherry'"],[3,"fruits = ['apple', 'banana', 'cherry']|x = 'cherry'",20,"p","cherry",""],[2,"fruits = ['apple', 'banana', 'cherry']|x = 'cherry'",20,"f","x",null]]}]},{"tab":"print, then break","runs":[{"src":"fruits = [\"apple\", \"banana\", \"cherry\"]\nfor x in fruits:\n  print(x)\n  if x == \"banana\":\n    break","test":null,"out":"apple\nbanana\n","st":[[1,"fruits = ['apple', 'banana', 'cherry']",0,"s","fruits","['apple', 'banana', 'cherry']"],[2,"fruits = ['apple', 'banana', 'cherry']|x = 'apple'",0,"f","x","'apple'"],[3,"fruits = ['apple', 'banana', 'cherry']|x = 'apple'",6,"p","apple",""],[4,"fruits = ['apple', 'banana', 'cherry']|x = 'apple'",6,"c","'apple' == \"banana\"",0,"if"],[2,"fruits = ['apple', 'banana', 'cherry']|x = 'banana'",6,"f","x","'banana'"],[3,"fruits = ['apple', 'banana', 'cherry']|x = 'banana'",13,"p","banana",""],[4,"fruits = ['apple', 'banana', 'cherry']|x = 'banana'",13,"c","'banana' == \"banana\"",1,"if"],[5,"fruits = ['apple', 'banana', 'cherry']|x = 'banana'",13,"b","",""]]}]},{"tab":"break, then print","runs":[{"src":"fruits = [\"apple\", \"banana\", \"cherry\"]\nfor x in fruits:\n  if x == \"banana\":\n    break\n  print(x)","test":null,"out":"apple\n","st":[[1,"fruits = ['apple', 'banana', 'cherry']",0,"s","fruits","['apple', 'banana', 'cherry']"],[2,"fruits = ['apple', 'banana', 'cherry']|x = 'apple'",0,"f","x","'apple'"],[3,"fruits = ['apple', 'banana', 'cherry']|x = 'apple'",0,"c","'apple' == \"banana\"",0,"if"],[5,"fruits = ['apple', 'banana', 'cherry']|x = 'apple'",6,"p","apple",""],[2,"fruits = ['apple', 'banana', 'cherry']|x = 'banana'",6,"f","x","'banana'"],[3,"fruits = ['apple', 'banana', 'cherry']|x = 'banana'",6,"c","'banana' == \"banana\"",1,"if"],[4,"fruits = ['apple', 'banana', 'cherry']|x = 'banana'",6,"b","",""]]}]},{"tab":"continue","runs":[{"src":"fruits = [\"apple\", \"banana\", \"cherry\"]\nfor x in fruits:\n  if x == \"banana\":\n    continue\n  print(x)","test":null,"out":"apple\ncherry\n","st":[[1,"fruits = ['apple', 'banana', 'cherry']",0,"s","fruits","['apple', 'banana', 'cherry']"],[2,"fruits = ['apple', 'banana', 'cherry']|x = 'apple'",0,"f","x","'apple'"],[3,"fruits = ['apple', 'banana', 'cherry']|x = 'apple'",0,"c","'apple' == \"banana\"",0,"if"],[5,"fruits = ['apple', 'banana', 'cherry']|x = 'apple'",6,"p","apple",""],[2,"fruits = ['apple', 'banana', 'cherry']|x = 'banana'",6,"f","x","'banana'"],[3,"fruits = ['apple', 'banana', 'cherry']|x = 'banana'",6,"c","'banana' == \"banana\"",1,"if"],[4,"fruits = ['apple', 'banana', 'cherry']|x = 'banana'",6,"k","",""],[2,"fruits = ['apple', 'banana', 'cherry']|x = 'cherry'",6,"f","x","'cherry'"],[3,"fruits = ['apple', 'banana', 'cherry']|x = 'cherry'",6,"c","'cherry' == \"banana\"",0,"if"],[5,"fruits = ['apple', 'banana', 'cherry']|x = 'cherry'",13,"p","cherry",""],[2,"fruits = ['apple', 'banana', 'cherry']|x = 'cherry'",13,"f","x",null]]}]}],"more":[{"tab":"for ... else","runs":[{"src":"for x in range(6):\n  print(x)\nelse:\n  print(\"Finally finished!\")","test":null,"out":"0\n1\n2\n3\n4\n5\nFinally finished!\n","st":[[1,"x = 0",0,"f","x","0"],[2,"x = 0",2,"p","0",""],[1,"x = 1",2,"f","x","1"],[2,"x = 1",4,"p","1",""],[1,"x = 2",4,"f","x","2"],[2,"x = 2",6,"p","2",""],[1,"x = 3",6,"f","x","3"],[2,"x = 3",8,"p","3",""],[1,"x = 4",8,"f","x","4"],[2,"x = 4",10,"p","4",""],[1,"x = 5",10,"f","x","5"],[2,"x = 5",12,"p","5",""],[1,"x = 5",12,"f","x",null],[4,"x = 5",30,"p","Finally finished!",""]]}]},{"tab":"break skips else","runs":[{"src":"for x in range(6):\n  if x == 3:\n    break\n  print(x)\nelse:\n  print(\"Finally finished!\")","test":null,"out":"0\n1\n2\n","st":[[1,"x = 0",0,"f","x","0"],[2,"x = 0",0,"c","0 == 3",0,"if"],[4,"x = 0",2,"p","0",""],[1,"x = 1",2,"f","x","1"],[2,"x = 1",2,"c","1 == 3",0,"if"],[4,"x = 1",4,"p","1",""],[1,"x = 2",4,"f","x","2"],[2,"x = 2",4,"c","2 == 3",0,"if"],[4,"x = 2",6,"p","2",""],[1,"x = 3",6,"f","x","3"],[2,"x = 3",6,"c","3 == 3",1,"if"],[3,"x = 3",6,"b","",""]]}]},{"tab":"nested loops","runs":[{"src":"adj = [\"red\", \"big\", \"tasty\"]\nfruits = [\"apple\", \"banana\", \"cherry\"]\nfor x in adj:\n  for y in fruits:\n    print(x, y)","test":null,"out":"red apple\nred banana\nred cherry\nbig apple\nbig banana\nbig cherry\ntasty apple\ntasty banana\ntasty cherry\n","st":[[1,"adj = ['red', 'big', 'tasty']",0,"s","adj","['red', 'big', 'tasty']"],[2,"adj = ['red', 'big', 'tasty']|fruits = ['apple', 'banana', 'cherry']",0,"s","fruits","['apple', 'banana', 'cherry']"],[3,"adj = ['red', 'big', 'tasty']|fruits = ['apple', 'banana', 'cherry']|x = 'red'",0,"f","x","'red'"],[4,"adj = ['red', 'big', 'tasty']|fruits = ['apple', 'banana', 'cherry']|x = 'red'|y = 'apple'",0,"f","y","'apple'"],[5,"adj = ['red', 'big', 'tasty']|fruits = ['apple', 'banana', 'cherry']|x = 'red'|y = 'apple'",10,"p","red apple",""],[4,"adj = ['red', 'big', 'tasty']|fruits = ['apple', 'banana', 'cherry']|x = 'red'|y = 'banana'",10,"f","y","'banana'"],[5,"adj = ['red', 'big', 'tasty']|fruits = ['apple', 'banana', 'cherry']|x = 'red'|y = 'banana'",21,"p","red banana",""],[4,"adj = ['red', 'big', 'tasty']|fruits = ['apple', 'banana', 'cherry']|x = 'red'|y = 'cherry'",21,"f","y","'cherry'"],[5,"adj = ['red', 'big', 'tasty']|fruits = ['apple', 'banana', 'cherry']|x = 'red'|y = 'cherry'",32,"p","red cherry",""],[4,"adj = ['red', 'big', 'tasty']|fruits = ['apple', 'banana', 'cherry']|x = 'red'|y = 'cherry'",32,"f","y",null],[3,"adj = ['red', 'big', 'tasty']|fruits = ['apple', 'banana', 'cherry']|x = 'big'|y = 'cherry'",32,"f","x","'big'"],[4,"adj = ['red', 'big', 'tasty']|fruits = ['apple', 'banana', 'cherry']|x = 'big'|y = 'apple'",32,"f","y","'apple'"],[5,"adj = ['red', 'big', 'tasty']|fruits = ['apple', 'banana', 'cherry']|x = 'big'|y = 'apple'",42,"p","big apple",""],[4,"adj = ['red', 'big', 'tasty']|fruits = ['apple', 'banana', 'cherry']|x = 'big'|y = 'banana'",42,"f","y","'banana'"],[5,"adj = ['red', 'big', 'tasty']|fruits = ['apple', 'banana', 'cherry']|x = 'big'|y = 'banana'",53,"p","big banana",""],[4,"adj = ['red', 'big', 'tasty']|fruits = ['apple', 'banana', 'cherry']|x = 'big'|y = 'cherry'",53,"f","y","'cherry'"],[5,"adj = ['red', 'big', 'tasty']|fruits = ['apple', 'banana', 'cherry']|x = 'big'|y = 'cherry'",64,"p","big cherry",""],[4,"adj = ['red', 'big', 'tasty']|fruits = ['apple', 'banana', 'cherry']|x = 'big'|y = 'cherry'",64,"f","y",null],[3,"adj = ['red', 'big', 'tasty']|fruits = ['apple', 'banana', 'cherry']|x = 'tasty'|y = 'cherry'",64,"f","x","'tasty'"],[4,"adj = ['red', 'big', 'tasty']|fruits = ['apple', 'banana', 'cherry']|x = 'tasty'|y = 'apple'",64,"f","y","'apple'"],[5,"adj = ['red', 'big', 'tasty']|fruits = ['apple', 'banana', 'cherry']|x = 'tasty'|y = 'apple'",76,"p","tasty apple",""],[4,"adj = ['red', 'big', 'tasty']|fruits = ['apple', 'banana', 'cherry']|x = 'tasty'|y = 'banana'",76,"f","y","'banana'"],[5,"adj = ['red', 'big', 'tasty']|fruits = ['apple', 'banana', 'cherry']|x = 'tasty'|y = 'banana'",89,"p","tasty banana",""],[4,"adj = ['red', 'big', 'tasty']|fruits = ['apple', 'banana', 'cherry']|x = 'tasty'|y = 'cherry'",89,"f","y","'cherry'"],[5,"adj = ['red', 'big', 'tasty']|fruits = ['apple', 'banana', 'cherry']|x = 'tasty'|y = 'cherry'",102,"p","tasty cherry",""],[4,"adj = ['red', 'big', 'tasty']|fruits = ['apple', 'banana', 'cherry']|x = 'tasty'|y = 'cherry'",102,"f","y",null],[3,"adj = ['red', 'big', 'tasty']|fruits = ['apple', 'banana', 'cherry']|x = 'tasty'|y = 'cherry'",102,"f","x",null]]}]}],"fn":[{"tab":"define and call","runs":[{"src":"def my_function(fname):\n  print(\"Hello\" + \" \" + fname)\n\nmy_function(\"Nasser\")\nmy_function(\"Ahmed\")\nmy_function(\"Ali\")","test":null,"out":"Hello Nasser\nHello Ahmed\nHello Ali\n","st":[[1,"",0,"d","my_function",""],[4,"fname = 'Nasser'",0,"C","my_function","fname = 'Nasser'"],[2,"fname = 'Nasser'",13,"p","Hello Nasser",""],[2,"",13,"e","",""],[5,"fname = 'Ahmed'",13,"C","my_function","fname = 'Ahmed'"],[2,"fname = 'Ahmed'",25,"p","Hello Ahmed",""],[2,"",25,"e","",""],[6,"fname = 'Ali'",25,"C","my_function","fname = 'Ali'"],[2,"fname = 'Ali'",35,"p","Hello Ali",""],[2,"",35,"e","",""]]}]},{"tab":"a list","runs":[{"src":"def my_function(food):\n  for x in food:\n    print(x)\n\nfruits = [\"apple\", \"banana\", \"cherry\"]\n\nmy_function(fruits)","test":null,"out":"apple\nbanana\ncherry\n","st":[[1,"",0,"d","my_function",""],[5,"fruits = ['apple', 'banana', 'cherry']",0,"s","fruits","['apple', 'banana', 'cherry']"],[7,"food = ['apple', 'banana', 'cherry']",0,"C","my_function","food = ['apple', 'banana', 'cherry']"],[2,"food = ['apple', 'banana', 'cherry']|x = 'apple'",0,"f","x","'apple'"],[3,"food = ['apple', 'banana', 'cherry']|x = 'apple'",6,"p","apple",""],[2,"food = ['apple', 'banana', 'cherry']|x = 'banana'",6,"f","x","'banana'"],[3,"food = ['apple', 'banana', 'cherry']|x = 'banana'",13,"p","banana",""],[2,"food = ['apple', 'banana', 'cherry']|x = 'cherry'",13,"f","x","'cherry'"],[3,"food = ['apple', 'banana', 'cherry']|x = 'cherry'",20,"p","cherry",""],[2,"food = ['apple', 'banana', 'cherry']|x = 'cherry'",20,"f","x",null],[2,"fruits = ['apple', 'banana', 'cherry']",20,"e","",""]]}]},{"tab":"return","runs":[{"src":"def my_function(x):\n  return 5 * x\n\nprint(my_function(3))\nprint(my_function(5))\nprint(my_function(9))","test":null,"out":"15\n25\n45\n","st":[[1,"",0,"d","my_function",""],[4,"x = 3",0,"C","my_function","x = 3"],[2,"x = 3",3,"r","5 * 3","15","15"],[5,"x = 5",3,"C","my_function","x = 5"],[2,"x = 5",6,"r","5 * 5","25","25"],[6,"x = 9",6,"C","my_function","x = 9"],[2,"x = 9",9,"r","5 * 9","45","45"]]}]},{"tab":"no return","runs":[{"src":"def twice(x):\n  x * 2\n\nprint(twice(4))","test":null,"out":"None\n","st":[[1,"",0,"d","twice",""],[4,"x = 4",0,"C","twice","x = 4"],[2,"x = 4",0,"x","",""],[2,"",5,"n","None",""]]}]}],"labs":[{"tab":"squares: for","runs":[{"src":"x = [1, 2, 3, 4]\ny = []\nfor i in x:\n    y.append(pow(i, 2))\nprint(y)","test":null,"out":"[1, 4, 9, 16]\n","st":[[1,"x = [1, 2, 3, 4]",0,"s","x","[1, 2, 3, 4]"],[2,"x = [1, 2, 3, 4]|y = []",0,"s","y","[]"],[3,"x = [1, 2, 3, 4]|y = []|i = 1",0,"f","i","1"],[4,"x = [1, 2, 3, 4]|y = [1]|i = 1",0,"a","y","1"],[3,"x = [1, 2, 3, 4]|y = [1]|i = 2",0,"f","i","2"],[4,"x = [1, 2, 3, 4]|y = [1, 4]|i = 2",0,"a","y","4"],[3,"x = [1, 2, 3, 4]|y = [1, 4]|i = 3",0,"f","i","3"],[4,"x = [1, 2, 3, 4]|y = [1, 4, 9]|i = 3",0,"a","y","9"],[3,"x = [1, 2, 3, 4]|y = [1, 4, 9]|i = 4",0,"f","i","4"],[4,"x = [1, 2, 3, 4]|y = [1, 4, 9, 16]|i = 4",0,"a","y","16"],[3,"x = [1, 2, 3, 4]|y = [1, 4, 9, 16]|i = 4",0,"f","i",null],[5,"x = [1, 2, 3, 4]|y = [1, 4, 9, 16]|i = 4",14,"p","[1, 4, 9, 16]",""]]}]},{"tab":"squares: while","runs":[{"src":"x = [1, 2, 3, 4]\ny = []\nindex = 0\nwhile index < len(x):\n    y.append(pow(x[index], 2))\n    index += 1\nprint(y)","test":null,"out":"[1, 4, 9, 16]\n","st":[[1,"x = [1, 2, 3, 4]",0,"s","x","[1, 2, 3, 4]"],[2,"x = [1, 2, 3, 4]|y = []",0,"s","y","[]"],[3,"x = [1, 2, 3, 4]|y = []|index = 0",0,"s","index","0"],[4,"x = [1, 2, 3, 4]|y = []|index = 0",0,"c","0 < 4",1,"while"],[5,"x = [1, 2, 3, 4]|y = [1]|index = 0",0,"a","y","1"],[6,"x = [1, 2, 3, 4]|y = [1]|index = 1",0,"s","index","1"],[4,"x = [1, 2, 3, 4]|y = [1]|index = 1",0,"c","1 < 4",1,"while"],[5,"x = [1, 2, 3, 4]|y = [1, 4]|index = 1",0,"a","y","4"],[6,"x = [1, 2, 3, 4]|y = [1, 4]|index = 2",0,"s","index","2"],[4,"x = [1, 2, 3, 4]|y = [1, 4]|index = 2",0,"c","2 < 4",1,"while"],[5,"x = [1, 2, 3, 4]|y = [1, 4, 9]|index = 2",0,"a","y","9"],[6,"x = [1, 2, 3, 4]|y = [1, 4, 9]|index = 3",0,"s","index","3"],[4,"x = [1, 2, 3, 4]|y = [1, 4, 9]|index = 3",0,"c","3 < 4",1,"while"],[5,"x = [1, 2, 3, 4]|y = [1, 4, 9, 16]|index = 3",0,"a","y","16"],[6,"x = [1, 2, 3, 4]|y = [1, 4, 9, 16]|index = 4",0,"s","index","4"],[4,"x = [1, 2, 3, 4]|y = [1, 4, 9, 16]|index = 4",0,"c","4 < 4",0,"while"],[7,"x = [1, 2, 3, 4]|y = [1, 4, 9, 16]|index = 4",14,"p","[1, 4, 9, 16]",""]]}]},{"tab":"even numbers","runs":[{"src":"def is_even_num(x):\n    enum = []\n    for n in x:\n        if n % 2 == 0:\n            enum.append(n)\n    return enum\nprint(is_even_num([1, 2, 3, 4, 5, 6, 7, 8, 9]))","test":null,"out":"[2, 4, 6, 8]\n","st":[[1,"",0,"d","is_even_num",""],[7,"x = [1, 2, 3, 4, 5, 6, 7, 8, 9]",0,"C","is_even_num","x = [1, 2, 3, 4, 5, 6, 7, 8, 9]"],[2,"x = [1, 2, 3, 4, 5, 6, 7, 8, 9]|enum = []",0,"s","enum","[]"],[3,"x = [1, 2, 3, 4, 5, 6, 7, 8, 9]|enum = []|n = 1",0,"f","n","1"],[4,"x = [1, 2, 3, 4, 5, 6, 7, 8, 9]|enum = []|n = 1",0,"c","1 % 2 == 0",0,"if"],[3,"x = [1, 2, 3, 4, 5, 6, 7, 8, 9]|enum = []|n = 2",0,"f","n","2"],[4,"x = [1, 2, 3, 4, 5, 6, 7, 8, 9]|enum = []|n = 2",0,"c","2 % 2 == 0",1,"if"],[5,"x = [1, 2, 3, 4, 5, 6, 7, 8, 9]|enum = [2]|n = 2",0,"a","enum","2"],[3,"x = [1, 2, 3, 4, 5, 6, 7, 8, 9]|enum = [2]|n = 3",0,"f","n","3"],[4,"x = [1, 2, 3, 4, 5, 6, 7, 8, 9]|enum = [2]|n = 3",0,"c","3 % 2 == 0",0,"if"],[3,"x = [1, 2, 3, 4, 5, 6, 7, 8, 9]|enum = [2]|n = 4",0,"f","n","4"],[4,"x = [1, 2, 3, 4, 5, 6, 7, 8, 9]|enum = [2]|n = 4",0,"c","4 % 2 == 0",1,"if"],[5,"x = [1, 2, 3, 4, 5, 6, 7, 8, 9]|enum = [2, 4]|n = 4",0,"a","enum","4"],[3,"x = [1, 2, 3, 4, 5, 6, 7, 8, 9]|enum = [2, 4]|n = 5",0,"f","n","5"],[4,"x = [1, 2, 3, 4, 5, 6, 7, 8, 9]|enum = [2, 4]|n = 5",0,"c","5 % 2 == 0",0,"if"],[3,"x = [1, 2, 3, 4, 5, 6, 7, 8, 9]|enum = [2, 4]|n = 6",0,"f","n","6"],[4,"x = [1, 2, 3, 4, 5, 6, 7, 8, 9]|enum = [2, 4]|n = 6",0,"c","6 % 2 == 0",1,"if"],[5,"x = [1, 2, 3, 4, 5, 6, 7, 8, 9]|enum = [2, 4, 6]|n = 6",0,"a","enum","6"],[3,"x = [1, 2, 3, 4, 5, 6, 7, 8, 9]|enum = [2, 4, 6]|n = 7",0,"f","n","7"],[4,"x = [1, 2, 3, 4, 5, 6, 7, 8, 9]|enum = [2, 4, 6]|n = 7",0,"c","7 % 2 == 0",0,"if"],[3,"x = [1, 2, 3, 4, 5, 6, 7, 8, 9]|enum = [2, 4, 6]|n = 8",0,"f","n","8"],[4,"x = [1, 2, 3, 4, 5, 6, 7, 8, 9]|enum = [2, 4, 6]|n = 8",0,"c","8 % 2 == 0",1,"if"],[5,"x = [1, 2, 3, 4, 5, 6, 7, 8, 9]|enum = [2, 4, 6, 8]|n = 8",0,"a","enum","8"],[3,"x = [1, 2, 3, 4, 5, 6, 7, 8, 9]|enum = [2, 4, 6, 8]|n = 9",0,"f","n","9"],[4,"x = [1, 2, 3, 4, 5, 6, 7, 8, 9]|enum = [2, 4, 6, 8]|n = 9",0,"c","9 % 2 == 0",0,"if"],[3,"x = [1, 2, 3, 4, 5, 6, 7, 8, 9]|enum = [2, 4, 6, 8]|n = 9",0,"f","n",null],[6,"x = [1, 2, 3, 4, 5, 6, 7, 8, 9]|enum = [2, 4, 6, 8]|n = 9",13,"r","[2, 4, 6, 8]","[2, 4, 6, 8]","[2, 4, 6, 8]"]]}]},{"tab":"calculator","runs":[{"src":"num1 = float(input(\"Enter first number: \"))\nnum2 = float(input(\"Enter second number: \"))\nop = input(\"Enter operation you want to apply: \")\ndef add(n1, n2):\n    return n1 + n2\ndef sub(n1, n2):\n    return n1 - n2\ndef mul(n1, n2):\n    return n1 * n2\ndef div(n1, n2):\n    return n1 / n2\nif (op == '+'):\n    print(num1, \"+\", num2, \"=\", add(num1, num2))\nelif (op == '-'):\n    print(num1, \"-\", num2, \"=\", sub(num1, num2))\nelif (op == '*'):\n    print(num1, \"*\", num2, \"=\", mul(num1, num2))\nelif (op == '/'):\n    print(num1, \"/\", num2, \"=\", div(num1, num2))\nelse:\n    print(\"Wrong choice! please try again\")","test":"4  6  +","out":"Enter first number: 4\nEnter second number: 6\nEnter operation you want to apply: +\n4.0 + 6.0 = 10.0\n","st":[[1,"num1 = 4.0",22,"i","num1","4.0"],[2,"num1 = 4.0|num2 = 6.0",45,"i","num2","6.0"],[3,"num1 = 4.0|num2 = 6.0|op = '+'",82,"i","op","'+'"],[4,"num1 = 4.0|num2 = 6.0|op = '+'",82,"d","add",""],[6,"num1 = 4.0|num2 = 6.0|op = '+'",82,"d","sub",""],[8,"num1 = 4.0|num2 = 6.0|op = '+'",82,"d","mul",""],[10,"num1 = 4.0|num2 = 6.0|op = '+'",82,"d","div",""],[12,"num1 = 4.0|num2 = 6.0|op = '+'",82,"c","'+' == '+'",1,"if"],[13,"n1 = 4.0|n2 = 6.0",82,"C","add","n1 = 4.0, n2 = 6.0"],[5,"n1 = 4.0|n2 = 6.0",99,"r","4.0 + 6.0","10.0","4.0 + 6.0 = 10.0"]]},{"src":"num1 = float(input(\"Enter first number: \"))\nnum2 = float(input(\"Enter second number: \"))\nop = input(\"Enter operation you want to apply: \")\ndef add(n1, n2):\n    return n1 + n2\ndef sub(n1, n2):\n    return n1 - n2\ndef mul(n1, n2):\n    return n1 * n2\ndef div(n1, n2):\n    return n1 / n2\nif (op == '+'):\n    print(num1, \"+\", num2, \"=\", add(num1, num2))\nelif (op == '-'):\n    print(num1, \"-\", num2, \"=\", sub(num1, num2))\nelif (op == '*'):\n    print(num1, \"*\", num2, \"=\", mul(num1, num2))\nelif (op == '/'):\n    print(num1, \"/\", num2, \"=\", div(num1, num2))\nelse:\n    print(\"Wrong choice! please try again\")","test":"8  2  /","out":"Enter first number: 8\nEnter second number: 2\nEnter operation you want to apply: /\n8.0 / 2.0 = 4.0\n","st":[[1,"num1 = 8.0",22,"i","num1","8.0"],[2,"num1 = 8.0|num2 = 2.0",45,"i","num2","2.0"],[3,"num1 = 8.0|num2 = 2.0|op = '/'",82,"i","op","'/'"],[4,"num1 = 8.0|num2 = 2.0|op = '/'",82,"d","add",""],[6,"num1 = 8.0|num2 = 2.0|op = '/'",82,"d","sub",""],[8,"num1 = 8.0|num2 = 2.0|op = '/'",82,"d","mul",""],[10,"num1 = 8.0|num2 = 2.0|op = '/'",82,"d","div",""],[12,"num1 = 8.0|num2 = 2.0|op = '/'",82,"c","'/' == '+'",0,"if"],[14,"num1 = 8.0|num2 = 2.0|op = '/'",82,"c","'/' == '-'",0,"elif"],[16,"num1 = 8.0|num2 = 2.0|op = '/'",82,"c","'/' == '*'",0,"elif"],[18,"num1 = 8.0|num2 = 2.0|op = '/'",82,"c","'/' == '/'",1,"elif"],[19,"n1 = 8.0|n2 = 2.0",82,"C","div","n1 = 8.0, n2 = 2.0"],[11,"n1 = 8.0|n2 = 2.0",98,"r","8.0 / 2.0","4.0","8.0 / 2.0 = 4.0"]]},{"src":"num1 = float(input(\"Enter first number: \"))\nnum2 = float(input(\"Enter second number: \"))\nop = input(\"Enter operation you want to apply: \")\ndef add(n1, n2):\n    return n1 + n2\ndef sub(n1, n2):\n    return n1 - n2\ndef mul(n1, n2):\n    return n1 * n2\ndef div(n1, n2):\n    return n1 / n2\nif (op == '+'):\n    print(num1, \"+\", num2, \"=\", add(num1, num2))\nelif (op == '-'):\n    print(num1, \"-\", num2, \"=\", sub(num1, num2))\nelif (op == '*'):\n    print(num1, \"*\", num2, \"=\", mul(num1, num2))\nelif (op == '/'):\n    print(num1, \"/\", num2, \"=\", div(num1, num2))\nelse:\n    print(\"Wrong choice! please try again\")","test":"4  6  %","out":"Enter first number: 4\nEnter second number: 6\nEnter operation you want to apply: %\nWrong choice! please try again\n","st":[[1,"num1 = 4.0",22,"i","num1","4.0"],[2,"num1 = 4.0|num2 = 6.0",45,"i","num2","6.0"],[3,"num1 = 4.0|num2 = 6.0|op = '%'",82,"i","op","'%'"],[4,"num1 = 4.0|num2 = 6.0|op = '%'",82,"d","add",""],[6,"num1 = 4.0|num2 = 6.0|op = '%'",82,"d","sub",""],[8,"num1 = 4.0|num2 = 6.0|op = '%'",82,"d","mul",""],[10,"num1 = 4.0|num2 = 6.0|op = '%'",82,"d","div",""],[12,"num1 = 4.0|num2 = 6.0|op = '%'",82,"c","'%' == '+'",0,"if"],[14,"num1 = 4.0|num2 = 6.0|op = '%'",82,"c","'%' == '-'",0,"elif"],[16,"num1 = 4.0|num2 = 6.0|op = '%'",82,"c","'%' == '*'",0,"elif"],[18,"num1 = 4.0|num2 = 6.0|op = '%'",82,"c","'%' == '/'",0,"elif"],[21,"num1 = 4.0|num2 = 6.0|op = '%'",113,"p","Wrong choice! please try again",""]]}]},{"tab":"factorial","runs":[{"src":"n = int(input(\"N = \"))\nf = 1\nfor i in range(1, n + 1):\n    f = f * i\nprint(\"N! =\", f)","test":null,"out":"N = 6\nN! = 720\n","st":[[1,"n = 6",6,"i","n","6"],[2,"n = 6|f = 1",6,"s","f","1"],[3,"n = 6|f = 1|i = 1",6,"f","i","1"],[4,"n = 6|f = 1|i = 1",6,"s","f","1"],[3,"n = 6|f = 1|i = 2",6,"f","i","2"],[4,"n = 6|f = 2|i = 2",6,"s","f","2"],[3,"n = 6|f = 2|i = 3",6,"f","i","3"],[4,"n = 6|f = 6|i = 3",6,"s","f","6"],[3,"n = 6|f = 6|i = 4",6,"f","i","4"],[4,"n = 6|f = 24|i = 4",6,"s","f","24"],[3,"n = 6|f = 24|i = 5",6,"f","i","5"],[4,"n = 6|f = 120|i = 5",6,"s","f","120"],[3,"n = 6|f = 120|i = 6",6,"f","i","6"],[4,"n = 6|f = 720|i = 6",6,"s","f","720"],[3,"n = 6|f = 720|i = 6",6,"f","i",null],[5,"n = 6|f = 720|i = 6",15,"p","N! = 720",""]]}]},{"tab":"Tall or Short","runs":[{"src":"h = float(input(\"Height in cm: \"))\nif h <= 0:\n    print(\"Error\")\nelif h >= 175:\n    print(\"Tall\")\nelse:\n    print(\"Short\")","test":"h = 175","out":"Height in cm: 175\nTall\n","st":[[1,"h = 175.0",18,"i","h","175.0"],[2,"h = 175.0",18,"c","175.0 <= 0",0,"if"],[4,"h = 175.0",18,"c","175.0 >= 175",1,"elif"],[5,"h = 175.0",23,"p","Tall",""]]},{"src":"h = float(input(\"Height in cm: \"))\nif h <= 0:\n    print(\"Error\")\nelif h >= 175:\n    print(\"Tall\")\nelse:\n    print(\"Short\")","test":"h = 174","out":"Height in cm: 174\nShort\n","st":[[1,"h = 174.0",18,"i","h","174.0"],[2,"h = 174.0",18,"c","174.0 <= 0",0,"if"],[4,"h = 174.0",18,"c","174.0 >= 175",0,"elif"],[7,"h = 174.0",24,"p","Short",""]]},{"src":"h = float(input(\"Height in cm: \"))\nif h <= 0:\n    print(\"Error\")\nelif h >= 175:\n    print(\"Tall\")\nelse:\n    print(\"Short\")","test":"h = 0","out":"Height in cm: 0\nError\n","st":[[1,"h = 0.0",16,"i","h","0.0"],[2,"h = 0.0",16,"c","0.0 <= 0",1,"if"],[3,"h = 0.0",22,"p","Error",""]]}]}]};

  const Code = ({ src, on }) => html`<div className="icv10-code">${src.split('\n').map((l, j) => { const pad = l.length - l.trimStart().length; return html`<div key=${j} className=${j + 1 === on ? 'icv10-on' : ''}><i>${j + 1}</i><span style=${{ marginLeft: pad + 'ch' }}>${l.trimStart() || ' '}</span></div>`; })}</div>`;
  const Tabs = ({ list, at, set, mono }) => html`<div className=${'icv10-tabs' + (mono ? ' icv10-mono' : '')}>${list.map((x, j) => html`<button key=${j} aria-pressed=${String(j === at)} onClick=${() => set(j)}>${x}</button>`)}</div>`;
  const Num = ({ label, v, set, min, max, step = 1, skip }) => { const mv = d => { let n = v + d * step; if (n === skip) n += d * step; if (n >= min && n <= max) set(n); }; return html`<div>${label}<p><button aria-label=${label + ' down'} disabled=${v <= min} onClick=${() => mv(-1)}>−</button><b>${v}</b><button aria-label=${label + ' up'} disabled=${v >= max} onClick=${() => mv(1)}>+</button></p></div>`; };

  /* ── what each recorded step means ── */
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'), C = s => '<code>' + esc(s) + '</code>';
  function say(st, src) {
    const [ln, , , k, a, b, w] = st, line = src.split('\n')[ln - 1].trim();
    switch (k) {
      case 's': return ['Store ' + C(b) + ' in ' + C(a) + '.', 'بنخزّن ' + C(b) + ' في ' + C(a) + '.'];
      case 'i': return ['The user types a value. It is stored in ' + C(a) + ' as ' + C(b) + '.', 'المستخدم بيكتب قيمة، وبتتخزن في ' + C(a) + ' بالشكل ده ' + C(b) + '.'];
      case 'c': return w === 'while'
        ? (b ? ['The condition is <b>True</b>: do one more round.', 'الشرط <b>صح</b>: نعمل لفة كمان.'] : ['The condition is <b>False</b>: the loop ends.', 'الشرط <b>غلط</b>: الـ loop خلصت.'])
        : (b ? ['The condition is <b>True</b>: do the indented lines under it.', 'الشرط <b>صح</b>: ننفذ السطور اللي داخلة لجوه تحته.'] : ['The condition is <b>False</b>: skip the lines under it.', 'الشرط <b>غلط</b>: ننط السطور اللي تحته.']);
      case 'f': return b == null ? ['No items are left: this loop is finished.', 'مفيش عناصر تانية: الـ loop دي خلصت.'] : ['Take the next item: ' + C(a) + ' is now ' + C(b) + '.', 'ناخد العنصر اللي بعده: ' + C(a) + ' بقت ' + C(b) + '.'];
      case 'p': return ['Print it on the screen.', 'نطبع على الشاشة.'];
      case 'b': return ['<b>break</b>: leave the whole loop now. Its else, if there is one, is skipped.', 'الـ <b>break</b>: نخرج من الـ loop كلها فورًا، ولو ليها else مش هتتنفذ.'];
      case 'k': return ['<b>continue</b>: drop this round only and go back to the top of the loop.', 'الـ <b>continue</b>: نسيب اللفة دي بس ونرجع لأول الـ loop.'];
      case 'd': return ['Python only <b>remembers</b> the function ' + C(a) + '. Nothing inside it runs yet.', 'بايثون <b>بتحفظ</b> الـ function ' + C(a) + ' بس. ولا سطر جواها اشتغل لسه.'];
      case 'C': return ['<b>Call:</b> jump into ' + C(a) + '. The argument arrives in the parameter: ' + C(b) + '.', 'هنا <b>النداء</b>: ندخل جوه ' + C(a) + '، والـ argument بيوصل للـ parameter: ' + C(b)];
      case 'r': return ['<b>return</b> hands ' + C(b) + ' back to the caller, which prints it.', 'الـ <b>return</b> بترجّع ' + C(b) + ' للي نادى، وهو بيطبعها.'];
      case 'e': return ['The function has ended. Go back to the line after the call.', 'الـ function خلصت. نرجع للسطر اللي بعد النداء.'];
      case 'n': return ['The function ended without <b>return</b>, so the caller gets ' + C('None') + ' and prints it.', 'الـ function خلصت من غير <b>return</b>، فاللي نادى بياخد ' + C('None') + ' ويطبعها.'];
      case 'a': return ['Add ' + C(b) + ' to the end of the list ' + C(a) + '.', 'نضيف ' + C(b) + ' في آخر الـ list ' + C(a) + '.'];
      default: return [C(line) + ' is calculated and then lost: nobody stored it, printed it or returned it.', 'السطر ' + C(line) + ' بيتحسب ويضيع: محدش خزّنه ولا طبعه ولا رجّعه.'];
    }
  }
  function Play({ run, ar }) {
    const S = run.st, [i, ctl] = useSteps(S.length, 1500), st = S[i], prev = i ? S[i - 1] : [0, '', 0], [en, a] = say(st, run.src);
    const pv = prev[1].split('|'), vars = st[1] ? st[1].split('|').filter(v => !/^(fruits|adj) = /.test(v)) : [], hasVars = S.some(s => s[1].split('|').some(v => v && !/^(fruits|adj) = /.test(v)));
    const total = run.out.replace(/\n$/, '').split('\n'), shown = run.out.slice(0, st[2]).replace(/\n$/, '').split('\n'), before = prev[2] ? run.out.slice(0, prev[2]).replace(/\n$/, '').split('\n').length : 0;
    const ev = st[3] === 'c' ? html`${st[4]} → <b className=${st[5] ? '' : 'icv10-f'}>${st[5] ? 'True' : 'False'}</b>` : st[3] === 'r' ? (st[4] === st[5] ? 'return ' + st[5] : 'return ' + st[4] + ' → ' + st[5]) : 'line ' + st[0];
    return html`<div className="fig-stage"><div className="icv10-w" dir="ltr"><${Code} src=${run.src} on=${st[0]} />
      <div className="icv10-ev">${ev}</div>
      <div className=${'icv10-two' + (hasVars ? '' : ' icv10-one')}>${hasVars && html`<div><p className="icv10-h">Variables</p><div className="icv10-vars">${vars.map((v, j) => html`<span key=${j} className=${pv.includes(v) ? '' : 'icv10-new'}>${v}</span>`)}</div></div>`}
        <div><p className="icv10-h">Screen</p><div className="icv10-scr">${total.map((_, j) => html`<div key=${j} className=${j < shown.length && j >= before && st[2] > prev[2] ? 'icv10-new' : ''}>${st[2] && j < shown.length ? shown[j] : ''}</div>`)}</div></div></div></div></div>
      <${Cap} en=${en} ar=${a} showAr=${ar} /><${Bar} steps=${S} i=${i} ctl=${ctl} />`;
  }
  function Run({ list, ar }) {
    const [p, setP] = useState(0), [v, setV] = useState(0), P = list[p], R = P.runs[v] || P.runs[0];
    return html`<figure className="fig">${(list.length > 1 || P.runs.length > 1) && html`<div className="fig-stage" style=${{ paddingBottom: 0 }}><div className="icv10-w" dir="ltr">
        ${list.length > 1 && html`<${Tabs} list=${list.map(x => x.tab)} at=${p} set=${j => { setP(j); setV(0); }} />`}
        ${P.runs.length > 1 && html`<${Tabs} mono=${true} list=${P.runs.map(x => x.test)} at=${v} set=${setV} />`}</div></div>`}
      <${Play} key=${p + '-' + v} run=${R} ar=${ar} /></figure>`;
  }
  Object.keys(RUNS).forEach(g => { window.FIGS['ic-py-' + g] = ({ ar }) => html`<${Run} list=${RUNS[g]} ar=${ar} />`;
    // one program alone, for the pages of the Head First chapter: ic-py-for-2 ...
    RUNS[g].forEach((p, j) => { window.FIGS['ic-py-' + g + '-' + (j + 1)] = ({ ar }) => html`<${Run} list=${[p]} ar=${ar} />`; }); });

  /* ── section 0: the six comparisons ── */
  function Compare({ ar }) {
    const [a, setA] = useState(33), [b, setB] = useState(200), PR = [[33, 200], [33, 33], [200, 33]];
    const R = [['Equals', '==', a === b], ['Not equals', '!=', a !== b], ['Less than', '<', a < b], ['Less or equal', '<=', a <= b], ['Greater than', '>', a > b], ['Greater or equal', '>=', a >= b]], n = R.filter(r => r[2]).length;
    return html`<figure className="fig"><div className="fig-stage"><div className="icv10-w" dir="ltr">
      <div className="icv10-step"><${Num} label="a" v=${a} set=${setA} min=${0} max=${250} /><${Num} label="b" v=${b} set=${setB} min=${0} max=${250} /></div>
      <${Tabs} mono=${true} list=${PR.map(p => p.join(', '))} at=${PR.findIndex(p => p[0] === a && p[1] === b)} set=${j => { setA(PR[j][0]); setB(PR[j][1]); }} />
      <div className="icv10-six">${R.map((r, j) => html`<div key=${j} className=${r[2] ? 'icv10-y' : ''}>${r[0]}<code>${a} ${r[1]} ${b}</code><b>${r[2] ? 'True' : 'False'}</b></div>`)}</div></div></div>
      <${Cap} en=${n + ' of the six are True. ' + (a === b ? 'When a and b are equal, <code>==</code>, <code>&lt;=</code> and <code>&gt;=</code> are all True.' : 'Now make a and b equal and see which ones change.')} ar=${'فيه ' + n + ' من الستة صح. ' + (a === b ? 'لما الاتنين يتساووا: المساواة، وكمان "أصغر أو يساوي" و"أكبر أو يساوي" بيبقوا صح.' : 'خلي الاتنين متساويين وشوف مين هيتغير.')} showAr=${ar} /></figure>`;
  }

  /* ── section 3: and / or / not as switches and a lamp (our analogy) ── */
  function Logic({ ar }) {
    const [a, setA] = useState(true), [b, setB] = useState(false), tf = v => v ? 'True' : 'False';
    const Sw = (x, y, on, l) => html`<g><circle cx=${x} cy=${y} r="3.5" fill="var(--ink)" /><circle cx=${x + 40} cy=${y} r="3.5" fill="var(--ink)" /><path d=${on ? `M${x} ${y}H${x + 40}` : `M${x} ${y}L${x + 34} ${y - 17}`} className=${'icv10-wire' + (on ? ' icv10-on' : '')} /><text x=${x + 20} y=${y + 18} textAnchor="middle" fontSize="15" fontWeight="700">${l}</text></g>`;
    const Lamp = (y, on) => html`<g><circle cx="234" cy=${y} r="13" fill=${on ? '#FFD34D' : 'var(--paper)'} stroke="var(--ink)" strokeWidth="2" /><path d=${`M226 ${y - 8}l16 16m0 -16l-16 16`} stroke=${on ? '#5B4300' : 'var(--ink)'} strokeWidth="1.6" /><text x="254" y=${y + 5} fontSize="15" className=${on ? 'icv10-ok' : 'icv10-r'}>${tf(on)}</text></g>`;
    const W = (d, on) => html`<path d=${d} className=${'icv10-wire' + (on ? ' icv10-on' : '')} />`;
    return html`<figure className="fig"><div className="fig-stage"><div className="icv10-w" dir="ltr">
      <div className="icv10-tabs"><button aria-pressed=${String(a)} onClick=${() => setA(!a)}>A is ${tf(a)}</button><button aria-pressed=${String(b)} onClick=${() => setB(!b)}>B is ${tf(b)}</button></div>
      <svg className="icv10-svg" viewBox="0 0 304 236" role="img" aria-label=${`A and B is ${tf(a && b)}, A or B is ${tf(a || b)}, not A is ${tf(!a)}`}>
        <text x="4" y="18" fontSize="15" fontWeight="700" className="icv10-m">A and B</text>${W('M8 50H40', 1)}${Sw(40, 50, a, 'A')}${W('M80 50H124', a)}${Sw(124, 50, b, 'B')}${W('M164 50H221', a && b)}${Lamp(50, a && b)}
        <path d="M4 82H300M4 176H300" stroke="var(--line)" strokeWidth="1.4" />
        <text x="4" y="104" fontSize="15" fontWeight="700" className="icv10-m">A or B</text>${W('M8 134H60M60 134V112H80M60 134V150H80', 1)}${Sw(80, 112, a, '')}${Sw(80, 150, b, '')}<text x="138" y="108" fontSize="15" fontWeight="700">A</text><text x="138" y="168" fontSize="15" fontWeight="700">B</text>${W('M120 112H160V134', a)}${W('M120 150H160V134', b)}${W('M160 134H221', a || b)}${Lamp(134, a || b)}
        <text x="4" y="198" fontSize="15" fontWeight="700" className="icv10-m">not A</text><rect x="70" y="194" width="84" height="32" rx="7" className="icv10-bx icv10-on" /><text x="112" y="215" textAnchor="middle" fontSize="15" fontWeight="700">reverse</text>${W('M8 210H70', a)}<text x="32" y="228" fontSize="15" fontWeight="700">A</text>${W('M154 210H221', !a)}${Lamp(210, !a)}</svg></div></div>
      <${Cap} en="Our picture of it: <b>and</b> needs both switches closed, <b>or</b> needs at least one, <b>not</b> reverses. Tap A and B and try all four cases." ar="الصورة دي من عندنا: الـ <b>and</b> عايزة المفتاحين مقفولين، والـ <b>or</b> كفاية واحد على الأقل، والـ <b>not</b> بتعكس. اضغط على الزرارين وجرّب الأربع حالات." showAr=${ar} /></figure>`;
  }

  /* ── section 7: range(start, stop, step) on a grid of numbers ── */
  function Range({ ar }) {
    const PR = [[[0, 6, 1], 'range(6)'], [[2, 6, 1], 'range(2, 6)'], [[2, 30, 3], 'range(2, 30, 3)'], [[4, 0, -1], 'range(4, 0, -1)'], [[4, 0, 1], 'range(4, 0)']];
    const [r, setR] = useState([2, 30, 3]), [s, e, d] = r, set = k => v => setR(r.map((x, j) => j === k ? v : x)), V = [];
    for (let x = s; d > 0 ? x < e : x > e; x += d) V.push(x);
    const at = PR.findIndex(p => p[0].join() === r.join()), next = V.length ? V[V.length - 1] + d : s;
    return html`<figure className="fig"><div className="fig-stage"><div className="icv10-w" dir="ltr">
      <${Tabs} mono=${true} list=${PR.map(p => p[1])} at=${at} set=${j => setR(PR[j][0])} />
      <div className="icv10-step"><${Num} label="start" v=${s} set=${set(0)} min=${0} max=${30} /><${Num} label="stop" v=${e} set=${set(1)} min=${0} max=${30} /><${Num} label="step" v=${d} set=${set(2)} min=${-5} max=${5} skip=${0} /></div>
      <div className="icv10-grid">${Array.from({ length: 31 }, (_, j) => html`<span key=${j} className=${j === e ? 'icv10-stop' : V.includes(j) ? 'icv10-in' : ''}>${j}</span>`)}</div>
      <p className="icv10-sum">${V.length ? V.join(' ') : '(empty)'}<small>${V.length} ${V.length === 1 ? 'value' : 'values'}</small></p></div></div>
      <${Cap} en=${'The red number is <b>stop</b>: it is never included. ' + (V.length ? 'The next value would be ' + next + ', so the loop ends.' : 'From ' + s + ' with step ' + d + ' it can never get closer to ' + e + ', so there is nothing to print ‡.')}
        ar=${'الرقم الأحمر هو الـ <b>stop</b>، وعمره ما بيدخل. ' + (V.length ? 'القيمة اللي بعدها كانت هتبقى <bdi dir="ltr">' + next + '</bdi>، فالـ loop بتقف.' : 'الحركة هنا مش رايحة ناحية النهاية أصلًا، فمفيش ولا رقم ‡.')} showAr=${ar} /></figure>`;
  }

  /* ── section 9: the star shapes of LAB 8, one row per step ── */
  const SHAPE = [
    { t: 'Increasing', src: 'k = 1\nfor i in range(rows):\n    for j in range(k):\n        print("* ", end="")\n    k = k + 1\n    print()', on: () => 3, rows: n => Array.from({ length: n }, (_, i) => ({ i, call: `range(${i + 1})`, n: i + 1, x: `k = ${i + 1}` })) },
    { t: 'Decreasing', src: 'for i in range(rows):\n    for j in range(rows, i, -1):\n        print("* ", end="")\n    print()', on: () => 2, rows: n => Array.from({ length: n }, (_, i) => ({ i, call: `range(${n}, ${i}, -1)`, n: n - i })) },
    { t: 'Shifted right', src: 'for i in range(rows, 0, -1):\n    for j in range(rows-i):\n        print(end=" ")\n    for j in range(i):\n        print("* ", end=" ")\n    print()', on: () => 4, rows: n => Array.from({ length: n }, (_, j) => ({ i: n - j, call: `range(${n - j})`, n: n - j, sp: j })) },
    { t: 'Right pyramid', src: "for i in range(star):\n    for j in range(0, i + 1):\n        print(\"* \", end='')\n    print()\nfor i in range(star, 0, -1):\n    for j in range(0, i - 1):\n        print(\"* \", end='')\n    print()", on: r => r.dn ? 6 : 2, rows: n => Array.from({ length: n }, (_, i) => ({ i, call: `range(0, ${i + 1})`, n: i + 1 })).concat(Array.from({ length: n }, (_, j) => ({ i: n - j, call: `range(0, ${n - j - 1})`, n: n - j - 1, dn: 1 }))) }];
  const draw = r => ' '.repeat(r.sp || 0) + (r.sp != null ? '*  ' : '* ').repeat(r.n);
  function StarRun({ sh, n, ar }) {
    const R = SHAPE[sh].rows(n), [i, ctl] = useSteps(R.length, 1700), r = R[i], w = (k, a) => k === 1 ? '1 ' + a : k + ' ' + a + 's';
    return html`<div className="fig-stage" style=${{ paddingTop: 0 }}><div className="icv10-w" dir="ltr"><${Code} src=${SHAPE[sh].src} on=${SHAPE[sh].on(r)} />
      <div className="icv10-ev">i = ${r.i}${r.x ? ', ' + r.x : ''}: ${r.call} → ${w(r.n, 'star')}</div>
      <div className="icv10-scr">${R.map((q, j) => html`<div key=${j} style=${{ whiteSpace: 'pre' }} className=${j === i ? 'icv10-new' : ''}>${j <= i ? draw(q) : ''}</div>`)}</div></div></div>
      <${Cap} en=${`Row ${i + 1}: ${r.sp != null ? 'the first inner loop prints ' + w(r.sp, 'space') + ', the second prints ' : 'the inner loop prints '}<b>${w(r.n, 'star')}</b>, then <code>print()</code> goes to a new line.${r.n === 0 ? ' No star here: only an empty line.' : ''}`}
        ar=${`الصف رقم ${i + 1}: ${r.sp != null ? 'أول loop جوانية بتطبع المسافات (عددها ' + r.sp + ')، والتانية بتطبع النجوم' : 'الـ loop الجوانية بتطبع النجوم'} (عددها <b>${r.n}</b>)، وبعدها <code>print()</code> بتنزل سطر جديد.`} showAr=${ar} /><${Bar} steps=${R} i=${i} ctl=${ctl} />`;
  }
  const Stars = only => function ({ ar }) {
    const [p, setP] = useState(only == null ? 0 : only), [n, setN] = useState(4);
    return html`<figure className="fig"><div className="fig-stage" style=${{ paddingBottom: 0 }}><div className="icv10-w" dir="ltr">${only == null && html`<${Tabs} list=${SHAPE.map(s => s.t)} at=${p} set=${setP} />`}${only !== 3 && html`<div className="icv10-step"><${Num} label=${p === 3 ? 'star (maximum in one line)' : 'rows'} v=${n} set=${setN} min=${2} max=${5} /></div>`}</div></div>
      <${StarRun} key=${p + '-' + n} sh=${p} n=${n} ar=${ar} /></figure>`;
  };

  /* ── sections 10 and 11: from the arguments of the call to the parameters of the definition ── */
  const Q = s => '"' + s + '"';
  const ARGS = [
    { t: '2 for 2', d: 'def my_function(fname, lname):', c: 'my_function("Ali", "Ahmed")', a: [Q('Ali'), Q('Ahmed')], p: ['fname', 'lname'], m: [[0, 0], [1, 1]], o: 'Ali Ahmed', en: 'Each argument goes to the parameter in the <b>same position</b>.', ar: 'كل argument بيروح للـ parameter اللي في <b>نفس مكانه</b>.' },
    { t: '1 for 2', d: 'def my_function(fname, lname):', c: 'my_function("Ali")', a: [Q('Ali')], p: ['fname', 'lname'], m: [[0, 0]], bad: 1, o: "TypeError: my_function() missing 1 required positional argument: 'lname'", en: '<code>lname</code> gets nothing: an <b>error</b>. The number of arguments must be right.', ar: 'الـ <code>lname</code> موصلهاش حاجة، فطلع <b>error</b>. لازم عدد الـ arguments يبقى مظبوط.' },
    { t: '3 for 2', d: 'def my_function(fname, lname):', c: 'my_function("Ali", "Ahmed", "Omer")', a: [Q('Ali'), Q('Ahmed'), Q('Omer')], p: ['fname', 'lname'], m: [[0, 0], [1, 1]], bad: 1, o: 'TypeError: my_function() takes 2 positional arguments but 3 were given', en: 'The third argument has no parameter to go to: an <b>error</b> again.', ar: 'الـ argument التالت ملوش parameter يروحله، فطلع <b>error</b> برضه.' },
    { t: '*args', d: 'def my_function(*kids):', c: 'my_function("Ali", "Omer", "Ahmed")', a: [Q('Ali'), Q('Omer'), Q('Ahmed')], p: ['kids[0]', 'kids[1]', 'kids[2]'], hot: 2, m: [[0, 0], [1, 1], [2, 2]], o: 'The youngest child is Ahmed', en: 'With <code>*</code> the function receives <b>one tuple</b> of all the arguments. The index starts from 0, so <code>kids[2]</code> is the <b>third</b>.', ar: 'مع النجمة الـ function بتستلم <b>tuple واحدة</b> فيها كل القيم. والعد من صفر، يعني <code>kids[2]</code> هي <b>التالتة</b>.' },
    { t: 'keyword', d: 'def my_function(child3, child2, child1):', c: 'my_function(child1 = "Ali", child2 = "Ahmed", child3 = "Omer")', a: [Q('Ali'), Q('Ahmed'), Q('Omer')], k: ['child1 =', 'child2 =', 'child3 ='], p: ['child3', 'child2', 'child1'], hot: 0, m: [[0, 2], [1, 1], [2, 0]], o: 'The youngest child is Omer', en: 'With <i>key = value</i> the argument goes to the parameter with the <b>same name</b>. The order does not matter.', ar: 'مع <bdi dir="ltr"><i>key = value</i></bdi> كل قيمة بتروح للـ parameter اللي <b>بنفس الاسم</b>، والترتيب مش مهم.' },
    { t: 'default', d: 'def my_function(country = "Egypt"):', c: 'my_function()', a: [], p: ['country'], m: [], df: Q('Egypt'), o: 'I am from Egypt', en: 'The call sends nothing, so the parameter keeps its <b>default value</b>. <code>my_function("Sweden")</code> would print I am from Sweden.', ar: 'النداء مبعتش حاجة، فالـ parameter بياخد <b>القيمة الـ default</b>. لو ناديت بـ <code>"Sweden"</code> هتتطبع هي.' }];
  const ArgsFig = idx => function ({ ar }) {
    const [i, setI] = useState(0), L = idx.map(j => ARGS[j]), g = L[i], X = (k, n) => n === 1 ? 160 : n === 2 ? 88 + k * 144 : 56 + k * 104;
    return html`<figure className="fig"><div className="fig-stage"><div className="icv10-w" dir="ltr"><${Tabs} list=${L.map(x => x.t)} at=${i} set=${setI} />
      <div className="icv10-code" style=${{ marginBottom: '6px' }}><div style=${{ gridTemplateColumns: 'minmax(0,1fr)', paddingLeft: '9px' }}><span>${g.d}</span></div><div style=${{ gridTemplateColumns: 'minmax(0,1fr)', paddingLeft: '9px' }}><span>${g.c}</span></div></div>
      <svg key=${i} className="icv10-svg" viewBox="0 0 320 174" role="img" aria-label=${g.t + ': arguments ' + (g.a.join(', ') || 'none') + ', parameters ' + g.p.join(', ')}>
        <text x="4" y="15" fontSize="15" className="icv10-mu">Arguments (in the call)</text>
        ${g.a.length === 0 && html`<text x="160" y="50" textAnchor="middle" fontSize="15" className="icv10-mu">nothing was sent</text>`}
        ${g.a.map((v, k) => { const x = X(k, g.a.length), lost = !g.m.some(m => m[0] === k); return html`<g key=${'a' + k}><rect x=${x - 48} y="23" width="96" height=${g.k ? 42 : 32} rx="7" className=${'icv10-bx' + (lost ? ' icv10-bad' : '')} />${g.k && html`<text x=${x} y="39" textAnchor="middle" fontSize="14" className="icv10-m">${g.k[k]}</text>`}<text x=${x} y=${g.k ? 57 : 44} textAnchor="middle" fontSize="15" fontWeight="700" className="icv10-m">${v}</text>${lost && html`<text x=${x} y="74" textAnchor="middle" fontSize="15" className="icv10-r">no place</text>`}</g>`; })}
        ${g.m.map(([f, to], k) => { const x1 = X(f, g.a.length), x2 = X(to, g.p.length), y1 = g.k ? 67 : 57; return html`<g key=${'m' + k}><path d=${`M${x1} ${y1}C${x1} ${y1 + 26} ${x2} 88 ${x2} 110`} className=${'icv10-arrow' + (calm() ? '' : ' icv10-draw')} /><path d=${`M${x2 - 6} 103L${x2} 111L${x2 + 6} 103`} className="icv10-arrow" /></g>`; })}
        ${g.p.map((v, k) => { const x = X(k, g.p.length), miss = !g.df && !g.m.some(m => m[1] === k); return html`<g key=${'p' + k}><rect x=${x - (g.df ? 90 : 48)} y="114" width=${g.df ? 180 : 96} height="32" rx="7" className=${'icv10-bx' + (miss ? ' icv10-bad' : g.hot == null || g.hot === k ? ' icv10-on' : '')} /><text x=${x} y="135" textAnchor="middle" fontSize="15" fontWeight="700" className="icv10-m">${g.df ? v + ' = ' + g.df : v}</text>${miss && html`<text x=${x} y="106" textAnchor="middle" fontSize="15" className="icv10-r">empty!</text>`}</g>`; })}
        ${g.t === '*args' && html`<rect x="3" y="109" width="314" height="42" rx="10" fill="none" stroke="var(--fig-k)" strokeWidth="1.8" strokeDasharray="6 4" />`}
        <text x="4" y="170" fontSize="15" className="icv10-mu">${g.t === '*args' ? 'Parameter: one tuple, kids' : g.df ? 'Parameter (default value)' : 'Parameters (in the definition)'}</text></svg>
      <div className="icv10-scr" style=${{ marginTop: '6px', color: g.bad ? '#FF9C93' : null }}>${g.o}</div></div></div>
      <${Cap} en=${g.en} ar=${g.ar} showAr=${ar} /></figure>`;
  };
  Object.assign(window.FIGS, { 'ic-py-compare': Compare, 'ic-py-logic': Logic, 'ic-py-range': Range, 'ic-py-stars': Stars(null), 'ic-py-stars-1': Stars(0), 'ic-py-stars-2': Stars(1), 'ic-py-stars-3': Stars(2), 'ic-py-stars-4': Stars(3), 'ic-py-args': ArgsFig([0, 1, 2, 3, 4, 5]), 'ic-py-args-1': ArgsFig([0, 1, 2]), 'ic-py-args-2': ArgsFig([3, 4, 5]) });
})();
