// Head First final revision for Human Rights (built on hf.js). The course has one language, so the book is Arabic only:
// the book's formal wording for what goes on the exam paper, Egyptian for the chat.
// Self-rating, course map, anatomy of the four finals, the hot list (counted from exams.json), the eight lectures in short,
// every written question of the finals point by point (hidden until the reader tries), showdowns, an exam corner, an exam-day plan.
// Every fact comes from the lecture notes, the final summary (final/hr.js) and the worked answers of the papers.
// Article numbers are the book's (1971 constitution); the current constitution (asked in the midterm) is marked ‡.
// Analogies, scenes, clues, practice cases, time plans and advice are ours and say so.
(function () {
  const H = window.HF; H.chapters.hr = H.chapters.hr || {};
  const { html, T, calm } = H.K; const { useState, useEffect } = React;

  if (!document.getElementById('hf-css-hrF')) {
    const s = document.createElement('style'); s.id = 'hf-css-hrF';
    s.textContent = `
.hfb{ --hrF-1:#2563EB; --hrF-2:#7C3AED; --hrF-3:#0E8F62; --hrF-4:#C26A06; }
@media (prefers-color-scheme: dark){ :root:not([data-theme="light"]) .hfb{ --hrF-1:#82A8FF; --hrF-2:#BC9BF7; --hrF-3:#55D3A6; --hrF-4:#F5B358; } }
:root[data-theme="dark"] .hfb{ --hrF-1:#82A8FF; --hrF-2:#BC9BF7; --hrF-3:#55D3A6; --hrF-4:#F5B358; }
.hfb .hf-hrF-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-hrF-tb > span{ padding:4px 8px; font-size:13.5px; line-height:1.5; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; }
.hfb .hf-hrF-tb > span.h{ font-weight:700; background:var(--hf-line); color:var(--paper); } .hfb .hf-hrF-tb > span.k{ font-weight:700; color:var(--hf-k); background:var(--hf-grey); }
.hfb .hf-hrF-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; } .hfb .hf-hrF-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:6px 9px; background:var(--paper); }
.hfb .hf-hrF-two > div.k{ border-color:var(--hf-k); } .hfb .hf-hrF-two > div.r{ border-color:var(--hf-red); }
.hfb .hf-hrF-two b.t{ display:block; font-size:15px; font-weight:700; line-height:1.5; } .hfb .hf-hrF-two p{ margin:0; font-size:13.5px; line-height:1.55; color:var(--ink); }
.hfb .hf-hrF-ol{ display:grid; gap:4px; margin:0; padding:0; list-style:none; counter-reset:hrF; }
.hfb .hf-hrF-ol li{ position:relative; padding-right:27px; font-size:14px; line-height:1.55; color:var(--ink); counter-increment:hrF; }
.hfb .hf-hrF-ol li::before{ content:counter(hrF); position:absolute; right:0; top:2px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hfb .hf-hrF-parts{ display:grid; gap:4px; } .hfb .hf-hrF-parts > div{ border-right:4px solid var(--hf-k); background:var(--hf-grey); padding:4px 10px; font-size:14px; line-height:1.55; }
.hfb .hf-hrF-parts > div b{ color:var(--hf-k); }
.hfb .hf-hrF-tag{ align-self:flex-start; font:600 13px/1.3 "IBM Plex Sans Arabic", var(--body); color:var(--hf-k); border:1.5px solid var(--hf-k); border-radius:99px; padding:2px 10px; margin:0; }
.hfb .hf-hrF-n{ width:23px; height:23px; border-radius:50%; display:inline-grid; place-items:center; font:800 13px/1 var(--body); color:var(--paper); flex:none; }
.hfb .hf-hrF-g1{ background:var(--hrF-1); } .hfb .hf-hrF-g2{ background:var(--hrF-2); } .hfb .hf-hrF-g3{ background:var(--hrF-3); } .hfb .hf-hrF-g4{ background:var(--hrF-4); }
.hfb .hf-hrF-rd{ display:grid; gap:3px; }
.hfb .hf-hrF-rd .rw{ display:grid; grid-template-columns:24px 1fr auto; gap:7px; align-items:center; padding:1px 0; border-bottom:1px dotted var(--faint); }
.hfb .hf-hrF-rd .nm{ font:600 13.5px/1.3 "IBM Plex Sans Arabic", var(--body); color:var(--ink); }
.hfb .hf-hrF-rd .bt{ display:flex; gap:3px; }
.hfb .hf-hrF-rd .bt button{ font:600 13px/1 "IBM Plex Sans Arabic", var(--body); height:28px; padding:0 7px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-hrF-rd .bt button.k0[aria-pressed="true"]{ background:var(--hf-red); border-color:var(--hf-red); color:var(--paper); }
.hfb .hf-hrF-rd .bt button.k1[aria-pressed="true"]{ background:var(--hrF-4); border-color:var(--hrF-4); color:var(--paper); }
.hfb .hf-hrF-rd .bt button.k2[aria-pressed="true"]{ background:var(--ok); border-color:var(--ok); color:var(--paper); }
.hfb .hf-hrF-map{ position:relative; height:158px; }
.hfb .hf-hrF-map svg{ position:absolute; left:0; top:0; width:100%; height:100%; overflow:visible; }
.hfb .hf-hrF-stop{ position:absolute; transform:translateX(-50%); width:80px; display:flex; flex-direction:column; align-items:center; gap:3px; background:none; border:0; padding:0; cursor:pointer; color:var(--ink); }
.hfb .hf-hrF-stop .hf-hrF-n{ width:31px; height:31px; font-size:14.5px; border:3px solid var(--paper); box-shadow:0 0 0 2px var(--hf-line); transition:transform .25s; }
.hfb .hf-hrF-stop.on .hf-hrF-n{ transform:scale(1.2); box-shadow:0 0 0 3px var(--hf-line); }
.hfb .hf-hrF-stop.on.pulse .hf-hrF-n{ animation:hf-hrF-pulse 1.3s ease-in-out infinite; }
@keyframes hf-hrF-pulse{ 50%{ box-shadow:0 0 0 7px color-mix(in srgb, var(--hf-k) 25%, transparent); } }
.hfb .hf-hrF-stop > span:last-child{ font:600 13px/1.25 "IBM Plex Sans Arabic", var(--body); text-align:center; }
.hfb .hf-hrF-card{ border:2px solid var(--hf-line); border-radius:9px; padding:8px 10px; min-height:172px; background:var(--paper); box-shadow:4px 4px 0 var(--hf-grey2); }
.hfb .hf-hrF-card p{ margin:0; font:400 14px/1.55 "IBM Plex Sans Arabic", var(--body); color:var(--ink); }
.hfb .hf-hrF-card p.hd{ display:flex; align-items:center; gap:7px; font-weight:600; font-size:15px; margin-bottom:3px; }
.hfb .hf-hrF-card p.pp{ font-weight:600; font-size:13px; color:var(--hf-k); margin-top:4px; }
.hfb .hf-hrF-tabs{ display:grid; grid-template-columns:repeat(3, 1fr); gap:4px; }
.hfb .hf-hrF-tabs button{ min-height:34px; padding:3px 4px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); font:600 13px/1.2 "IBM Plex Sans Arabic", var(--body); cursor:pointer; }
.hfb .hf-hrF-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-hrF-bar{ display:flex; height:30px; border:2px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-hrF-bar span{ display:grid; place-items:center; font:800 13px/1 var(--body); color:var(--paper); white-space:nowrap; overflow:hidden; }
.hfb .hf-hrF-qs{ display:grid; gap:5px; } .hfb .hf-hrF-qs > div{ display:grid; grid-template-columns:36px 1fr; gap:8px; align-items:start; border-bottom:1px dotted var(--faint); padding-bottom:4px; }
.hfb .hf-hrF-qs b.q{ font:800 14px/1.5 var(--body); } .hfb .hf-hrF-qs p{ margin:0; font-size:13.5px; line-height:1.5; color:var(--ink); }
.hfb .hf-hrF-hot{ display:grid; gap:6px; } .hfb .hf-hrF-hot > div{ display:grid; grid-template-columns:18px 118px 1fr; gap:6px; align-items:center; }
.hfb .hf-hrF-hot .r{ font:800 13px/1 var(--body); color:var(--graphite); text-align:center; }
.hfb .hf-hrF-hot .nm{ font:600 13.5px/1.3 "IBM Plex Sans Arabic", var(--body); color:var(--ink); }
.hfb .hf-hrF-hot .bx{ display:flex; align-items:center; gap:5px; } .hfb .hf-hrF-hot .tr{ flex:none; width:84px; height:13px; background:var(--hf-grey2); border-radius:3px; display:flex; overflow:hidden; }
.hfb .hf-hrF-hot .tr i{ display:block; height:100%; transform-origin:100% 50%; animation:hf-hrF-grow .8s cubic-bezier(.2,.7,.2,1) both; }
@keyframes hf-hrF-grow{ from{ transform:scaleX(0); } }
.hfb .hf-hrF-hot .v{ font:600 13px/1.2 "IBM Plex Sans Arabic", var(--body); color:var(--ink); white-space:nowrap; }
.hfb .hf-hrF-lg{ display:flex; flex-wrap:wrap; gap:4px 12px; } .hfb .hf-hrF-lg span{ display:inline-flex; align-items:center; gap:5px; font:600 13px/1.3 "IBM Plex Sans Arabic", var(--body); color:var(--ink); } .hfb .hf-hrF-lg i{ width:11px; height:11px; border-radius:2px; }
.hfb .hf-hrF-game{ border:2px solid var(--hf-line); border-radius:8px; padding:9px; display:grid; gap:7px; }
.hfb .hf-hrF-gr{ display:grid; grid-template-columns:92px minmax(0,1fr); gap:6px; align-items:center; font-size:13.5px; line-height:1.4; font-weight:700; color:var(--ink); }
.hfb .hf-hrF-pk{ display:grid; grid-template-columns:repeat(var(--n), minmax(0,1fr)); gap:4px; } .hfb .hf-hrF-pk button{ font:600 13px/1.35 "IBM Plex Sans Arabic", var(--body); min-height:34px; padding:3px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-hrF-pk button.on{ background:var(--hf-line); color:var(--paper); border-color:var(--hf-line); } .hfb .hf-hrF-pk button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); } .hfb .hf-hrF-pk button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-hrF-fb{ margin:0; font-size:13.5px; line-height:1.55; color:var(--ink); }
.hfb .hf-hrF-line{ display:grid; gap:4px; } .hfb .hf-hrF-line button{ text-align:right; display:flex; gap:8px; align-items:center; font:600 13.5px/1.45 "IBM Plex Sans Arabic", var(--body); min-height:36px; padding:4px 9px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-hrF-line button b{ flex:none; width:22px; height:22px; border-radius:50%; background:var(--hf-grey2); text-align:center; line-height:22px; font-size:12.5px; } .hfb .hf-hrF-line button.on b{ background:var(--hf-k); color:var(--paper); }
.hfb .hf-hrF-line button.ok{ border-color:var(--ok); } .hfb .hf-hrF-line button.no{ border-color:var(--hf-red); }
.hfb .hf-hrF-case{ min-height:66px; border-right:4px solid var(--hf-k); background:var(--hf-grey); padding:7px 11px; font-size:14.5px; line-height:1.6; color:var(--ink); }
.hfb .hf-hrF-exq{ border:2px solid var(--hf-line); border-radius:8px; padding:7px 11px 8px; background:var(--hf-grey); }
.hfb .hf-hrF-exq small{ display:block; font:600 13px/1.4 "IBM Plex Sans Arabic", var(--body); color:var(--hf-red); } .hfb .hf-hrF-exq p{ margin:2px 0 0; font:600 15px/1.6 "IBM Plex Sans Arabic", var(--body); color:var(--ink); }
.hfb .hf-hrF-ans{ display:grid; gap:4px; }
.hfb .hf-hrF-ans > button{ text-align:right; display:grid; grid-template-columns:22px 1fr; gap:7px; align-items:start; width:100%; font:400 13.5px/1.5 "IBM Plex Sans Arabic", var(--body); padding:4px 8px; border-radius:7px; border:1.5px dashed var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-hrF-ans > button > b{ width:20px; height:20px; border-radius:50%; background:var(--hf-grey2); color:var(--ink); text-align:center; font:800 12px/20px var(--body); }
.hfb .hf-hrF-ans > button.op{ border:1.5px solid var(--hf-line); color:var(--ink); } .hfb .hf-hrF-ans > button.op > b{ background:var(--hf-k); color:var(--paper); }
.hfb .hf-hrF-ans > button.got{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 9%, var(--paper)); } .hfb .hf-hrF-ans > button.got > b{ background:var(--ok); }
.hfb .hf-hrF-ans strong{ font-weight:600; }
.hfb .hf-hrF-bk{ margin:0; font:400 15px/2.25 "IBM Plex Sans Arabic", var(--body); color:var(--ink); }
.hfb .hf-hrF-bk button{ font:600 14px/1.4 "IBM Plex Sans Arabic", var(--body); padding:2px 8px; margin:0 1px; border-radius:6px; border:1.5px dashed var(--hf-hand); background:var(--paper); color:var(--hf-hand); cursor:pointer; }
.hfb .hf-hrF-bk button.ok{ border:1.5px solid var(--ok); color:var(--ok); } .hfb .hf-hrF-bk button.no{ border:1.5px solid var(--hf-red); color:var(--hf-red); }
.hfb .hf-hrF-fl{ display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:6px; }
.hfb .hf-hrF-fl button{ min-height:62px; padding:4px 5px; border-radius:8px; border:1.6px solid var(--hf-line); background:var(--paper); color:var(--ink); cursor:pointer; font:600 13px/1.4 "IBM Plex Sans Arabic", var(--body); text-align:center; }
.hfb .hf-hrF-fl button big{ font:800 21px/1.2 var(--body); color:var(--hf-k); } .hfb .hf-hrF-fl button.op{ background:var(--hf-grey); border-color:var(--hf-k); }
@media (prefers-reduced-motion: reduce){ .hfb .hf-hrF-stop.on.pulse .hf-hrF-n, .hfb .hf-hrF-hot .tr i{ animation:none; } }
`;
    document.head.appendChild(s);
  }

  /* ── the eight lectures ── */
  const LEC = [
    { n: 1, g: 1, ar: 'التعريف والأسس الفلسفية', s: 'التعريف والأسس', d: 'تكتب تعريف بكتيه وسن لارج بالنص، وتحط كل فيلسوف في عصره ومع كتابه.', pp: '10 أسئلة اختيار من متعدد في النهائيات الأربعة، ومقالي في ورقتين' },
    { n: 2, g: 1, ar: 'مجموعات الحقوق', s: 'المجموعات', d: 'تقرا اسم أي حق وتقول فوراً: مدني، ولا سياسي، ولا اقتصادي واجتماعي.', pp: '28 سؤالاً موضوعياً: الأعلى في المادة كلها' },
    { n: 3, g: 2, ar: 'المواثيق والآليات', s: 'المواثيق والآليات', d: 'تعدّ الآليات، وتفرّق الملزم من غير الملزم، وتقول الشرعة الدولية مكونة من إيه.', pp: '11 سؤالاً موضوعياً، ونصف سؤال مقالي' },
    { n: 4, g: 2, ar: 'مبادئ الدستور المصري', s: 'الدستور', d: 'تكتب العشرين مبدأ تحت أبوابهم التلاتة، بأرقام المواد في الكتاب.', pp: '14 سؤالاً موضوعياً، ومقالي في ورقتين' },
    { n: 5, g: 3, ar: 'مفهوم الحق والخصائص والملامح', s: 'الحق والملامح', d: 'تكتب الخصائص السبع والملامح الستة ومقومات الحق الأربعة من غير ما تخلطهم.', pp: 'مقالي بس، لكن في النهائيات الأربعة كلها' },
    { n: 6, g: 4, ar: 'هيئات الاتفاقيات السبع', s: 'اللجان السبع', d: 'تعدّ اللجان السبع، وتقول الفرد يشتكي بأنهي شروط.', pp: 'أسماء اللجان جزء من سؤال السياسة الخارجية، و4 أسئلة ميدتيرم' },
    { n: 7, g: 4, ar: 'القيود والمحكمة الجنائية', s: 'القيود والمحكمة', d: 'تقول أنهي حقوق مبتتعلقش أبداً، وتطبّق اختصاصات المحكمة على قضية.', pp: 'ماجاش منها سؤال في النهائيات الأربعة، وسؤال واحد في الميدتيرم' },
    { n: 8, g: 3, ar: 'السياسة الخارجية والعقبات', s: 'السياسة والعقبات', d: 'تكتب العقبات بنوعيها، وتبدأ السياسة الخارجية بالثوابت قبل الأمثلة.', pp: '7 أسئلة موضوعية، والأمية فيهم كل مرة، ومقالي في 3 نهائيات' }
  ];
  const Num = ({ n }) => html`<span className=${'hf-hrF-n hf-hrF-g' + LEC[n - 1].g}>${n}</span>`;

  // how ready am I? one row per lecture, kept with the book's state
  const LV = ['مهزوز', 'نص نص', 'تمام'];
  function Ready() {
    const [r, setR] = H.K.useSlot('ready', {}), sh = LEC.filter(l => r[l.n] === 0).map(l => l.n);
    const msg = !Object.keys(r).length ? 'قيّم كل محاضرة. خليك صريح، محدش شايفك.' : sh.length ? 'ابدأ بالمهزوز: ' + sh.join(' و') : 'مفيش مهزوز. روح على الأسئلة المقالي.';
    return html`<div className="hf-hrF-rd hf-in" role="group" aria-label="إنت جاهز قد إيه">${LEC.map(l => html`<div key=${l.n} className="rw"><${Num} n=${l.n} /><span className="nm">${l.ar}</span>
      <span className="bt">${LV.map((x, k) => html`<button key=${k} className=${'k' + k} aria-pressed=${String(r[l.n] === k)} onClick=${() => setR(Object.assign({}, r, { [l.n]: k }))}>${x}</button>`)}</span></div>`)}</div>
      <p className="hf-hand">${msg}</p>`;
  }

  // the course map: eight stops on one line, right to left then back
  const POS = [[88, 0], [62, 0], [37, 0], [12, 0], [12, 1], [37, 1], [62, 1], [88, 1]], ROWY = [18, 100];
  function CourseMap() {
    const [pick, setPick] = H.K.useSlot('map', null), [cur, setCur] = useState(pick == null ? 0 : pick), auto = pick == null && !calm();
    useEffect(() => { if (!auto) return; const id = setInterval(() => setCur(c => (c + 1) % 8), 2600); return () => clearInterval(id); }, [auto]);
    const l = LEC[cur];
    return html`<div className="hf-hrF-map hf-in"><svg viewBox="0 0 100 158" preserveAspectRatio="none" aria-hidden="true"><polyline points="88,18 12,18 12,100 88,100" fill="none" stroke="var(--hf-line)" strokeWidth="3" strokeLinejoin="round" vectorEffect="non-scaling-stroke" /></svg>
      ${LEC.map((s, i) => html`<button key=${s.n} className=${'hf-hrF-stop' + (i === cur ? ' on' + (auto ? ' pulse' : '') : '')} style=${{ left: POS[i][0] + '%', top: (ROWY[POS[i][1]] - 15) + 'px' }} aria-pressed=${String(i === cur)} onClick=${() => { setCur(i); setPick(i); }}><${Num} n=${s.n} /><span>${s.s}</span></button>`)}</div>
      <div className="hf-hrF-card"><p className="hd"><${Num} n=${l.n} />${l.ar}</p><p><b>بعدها لازم تعرف: </b>${l.d}</p><p className="pp">${l.pp}</p></div>`;
  }

  // the real papers: sections and marks
  const C = ['var(--hrF-1)', 'var(--hrF-3)', 'var(--hrF-4)', 'var(--hf-red)'];
  const PAPERS = [
    ['نهائي 2025/2026', 'ساعتان · 60 درجة · 4 أسئلة', [[15, 'اختيار من متعدد: 5 نقاط، كل نقطة 3 درجات'], [15, 'صح وخطأ: 5 نقاط، كل نقطة 3 درجات'], [15, 'مقالي: السياسة الخارجية للدولة بشأن حقوق الإنسان'], [15, 'مقالي: الخصائص والملامح العامة']]],
    ['نهائي 2024/2025', 'ساعتان · 60 درجة · 3 أسئلة', [[10, 'صح وخطأ: 10 نقاط، كل نقطة درجة'], [10, 'اختيار من متعدد: 10 نقاط، كل نقطة درجة'], [40, '4 أسئلة مقالي، كل سؤال 10: مفهوم وفلسفة الحق، ومفهوم حقوق الإنسان وأسسها، والعقبات، ومبادئ الدستور']]],
    ['نهائي 2023/2024', 'ساعتان · 60 درجة · 3 أسئلة', [[20, 'صح وخطأ: 10 نقاط، كل نقطة درجتان'], [20, 'اختيار من متعدد: 10 نقاط، كل نقطة درجتان'], [20, 'مقالي، كل سؤال 10: الخصائص والملامح مع العقبات، ثم الدولة الرأسمالية والديمقراطية مع السياسة الخارجية']]],
    ['نهائي 2022/2023', 'ساعتان · 60 درجة · 3 أسئلة', [[20, 'صح وخطأ: 10 نقاط، كل نقطة درجتان'], [20, 'اختيار من متعدد: 10 نقاط، كل نقطة درجتان'], [20, 'مقالي، كل سؤال 10: مفهوم الحق مع مبادئ الدستور، ثم الأسس الفلسفية مع الآليات']]]
  ];
  function Paper() {
    const [k, setK] = H.K.useSlot('paper', 0), P = PAPERS[k];
    return html`<div className="hf-hrF-tabs hf-in" style=${{ gridTemplateColumns: '1fr 1fr' }} role="group" aria-label="الامتحانات">${PAPERS.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${x[0]}</button>`)}</div>
      <p className="hf-hrF-fb"><b>${P[1]}</b></p>
      <div className="hf-hrF-bar">${P[2].map((x, j) => html`<span key=${j} style=${{ width: x[0] / 60 * 100 + '%', background: C[j] }}>${x[0]}</span>`)}</div>
      <div className="hf-hrF-qs">${P[2].map((x, j) => html`<div key=${j}><b className="q" style=${{ color: C[j] }}>${'س' + (j + 1)}</b><p>${x[1]}</p></div>`)}</div>`;
  }

  // the hot list: objective items and written questions in the four finals, counted from exams.json
  const HOT = [['تصنيف الحقوق', 28, 0, 4], ['مبادئ الدستور', 14, 2, 4], ['آليات حقوق الإنسان', 11, 1, 4], ['العقبات', 7, 2, 4], ['الفلاسفة والعصور', 7, 2, 4], ['التعريفات', 3, 1, 3], ['الخصائص والملامح', 0, 2, 2], ['مفهوم الحق', 0, 2, 2], ['السياسة الخارجية', 0, 2, 2], ['الرأسمالية والديمقراطية', 0, 1, 1]];
  const Hot = () => html`<div className="hf-hrF-hot hf-in">${HOT.map((h, i) => html`<div key=${i}><span className="r">${i + 1}</span><span className="nm">${h[0]}</span><span className="bx"><span className="tr"><i style=${{ width: h[1] * 2.8 + 'px', background: C[0] }}></i><i style=${{ width: h[2] * 2.8 + 'px', background: C[2] }}></i></span><span className="v">${h[1] ? h[1] + (h[2] ? ' + ' + h[2] + ' مقالي' : '') : h[2] + ' مقالي'}</span></span></div>`)}</div>`;

  /* ── exercises ── */
  // one row per item, one tap per answer
  function PickGame({ id, rows, opts, ask, win, lose }) {
    const [pick, setPick] = H.K.useSlot(id, {}), [chk, setChk] = H.K.useSlot(id + ':c', false), n = rows.filter((a, j) => pick[j] === a[1]).length;
    return html`<div className="hf-hrF-game hf-in">${rows.map((a, j) => html`<div key=${j} className="hf-hrF-gr"><span>${a[0]}</span><div className="hf-hrF-pk" style=${{ '--n': opts.length }}>${opts.map((g, q) => html`<button key=${q} aria-pressed=${String(pick[j] === q)} className=${chk && q === a[1] ? 'ok' : pick[j] === q ? (chk ? 'no' : 'on') : ''} onClick=${() => { setChk(false); setPick(Object.assign({}, pick, { [j]: q })); }}>${g}</button>`)}</div></div>`)}
      <p className="hf-hrF-fb">${!chk ? ask : n === rows.length ? win : lose}</p>
      <div className="hf-row"><button className="hf-btn solid" disabled=${!Object.keys(pick).length} onClick=${() => setChk(true)}>صحّح</button><button className="hf-btn" onClick=${() => { const p = {}; rows.forEach((a, j) => { p[j] = a[1]; }); setPick(p); setChk(true); }}>ورّيني الإجابات</button>${chk && html`<span className="hf-score"><bdi dir="ltr">${n} / ${rows.length}</bdi></span>`}</div></div>`;
  }
  // tap the lines in the right order
  function OrderGame({ id, plan, shown, ask, win, lose }) {
    const [seq, setSeq] = H.K.useSlot(id, []), full = seq.length === plan.length, good = full && seq.every((x, i) => x === i);
    return html`<div className="hf-hrF-game hf-in"><div className="hf-hrF-line">${shown.map(j => { const at = seq.indexOf(j); return html`<button key=${j} aria-pressed=${String(at >= 0)} className=${(at >= 0 ? 'on' : '') + (full ? (at === j ? ' ok' : ' no') : '')} onClick=${() => { if (at >= 0) setSeq(seq.filter(x => x !== j)); else if (!full) setSeq(seq.concat(j)); }}><b>${at >= 0 ? at + 1 : '؟'}</b>${plan[j]}</button>`; })}</div>
      <p className="hf-hrF-fb">${!full ? ask : good ? win : lose}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setSeq(plan.map((_, i) => i))}>ورّيني الترتيب</button><button className="hf-btn" disabled=${!seq.length} onClick=${() => setSeq([])}>امسح</button></div></div>`;
  }
  // one case at a time: [text, options, right, why]
  function Cases({ id, items }) {
    const [i, setI] = H.K.useSlot(id, 0), [got, setGot] = H.K.useSlot(id + ':g', {}), c = items[i], p = got[i], right = items.filter((x, j) => got[j] === x[2]).length, last = i === items.length - 1;
    return html`<div className="hf-hrF-game hf-in"><p className="hf-hrF-fb"><b>${'رقم ' + (i + 1) + ' من ' + items.length}</b></p><div className="hf-hrF-case">${T(c[0])}</div>
      <div className="hf-hrF-pk" style=${{ '--n': 2 }}>${c[1].map((o, q) => html`<button key=${i + '-' + q} aria-pressed=${String(p === q)} className=${p == null ? '' : q === c[2] ? 'ok' : q === p ? 'no' : ''} onClick=${() => p == null && setGot(Object.assign({}, got, { [i]: q }))}>${o}</button>`)}</div>
      <p className="hf-hrF-fb" style=${{ minHeight: '64px' }}>${p == null ? 'اختار إجابة.' : T((p === c[2] ? '<b>صح.</b> ' : '<b>لأ.</b> ') + c[3])}</p>
      <div className="hf-row"><button className="hf-btn" disabled=${i === 0} onClick=${() => setI(i - 1)}>السابق</button>${last ? html`<button className="hf-btn" onClick=${() => { setGot({}); setI(0); }}>من الأول</button>` : html`<button className="hf-btn solid" onClick=${() => setI(i + 1)}>التالي</button>`}<span className="hf-score"><bdi dir="ltr">${right} / ${items.length}</bdi></span></div></div>`;
  }
  // the model answer, point by point: a cue first, the point after a tap; tap an open point when you had written it
  function Ans({ id, items, from = 1 }) {
    const [st, setSt] = H.K.useSlot(id, {}), nx = items.findIndex((_, j) => !st[j]), got = items.filter((_, j) => st[j] === 2).length;
    return html`<div className="hf-hrF-ans hf-in">${items.map((x, j) => html`<button key=${j} className=${st[j] ? 'op' + (st[j] === 2 ? ' got' : '') : ''} aria-expanded=${String(!!st[j])} onClick=${() => setSt(Object.assign({}, st, { [j]: st[j] === 1 ? 2 : 1 }))}><b>${st[j] === 2 ? '✓' : from + j}</b><span>${st[j] ? T('<strong>' + x[1] + '</strong>' + (x[2] ? ' ' + x[2] : '')) : T(x[0])}</span></button>`)}</div>
      <div className="hf-row"><button className="hf-btn solid" disabled=${nx < 0} onClick=${() => setSt(Object.assign({}, st, { [nx]: 1 }))}>اكشف اللي بعدها</button><button className="hf-btn" onClick=${() => { const o = {}; if (nx >= 0) items.forEach((_, j) => { o[j] = st[j] || 1; }); setSt(o); }}>${nx >= 0 ? 'اكشف الكل' : 'اقفلهم'}</button><span className="hf-score">${got ? 'كتبت ' + got + ' من ' + items.length : ''}</span></div>`;
  }
  // tap a gap to go through the candidate words: parts are strings or [candidates, right]
  function Blanks({ id, parts }) {
    const [v, setV] = H.K.useSlot(id, {}), [chk, setChk] = H.K.useSlot(id + ':c', false), gaps = parts.map((x, i) => i).filter(i => Array.isArray(parts[i])), n = gaps.filter(i => v[i] === parts[i][1]).length;
    return html`<div className="hf-hrF-game hf-in"><p className="hf-hrF-bk">${parts.map((x, i) => Array.isArray(x) ? html`<button key=${i} className=${chk && v[i] != null ? (v[i] === x[1] ? 'ok' : 'no') : ''} onClick=${() => { setChk(false); setV(Object.assign({}, v, { [i]: v[i] == null ? 0 : (v[i] + 1) % x[0].length })); }}>${v[i] == null ? 'اضغط' : x[0][v[i]]}</button>` : html`<span key=${i}>${T(x)}</span>`)}</p>
      <div className="hf-row"><button className="hf-btn solid" disabled=${!Object.keys(v).length} onClick=${() => setChk(true)}>صحّح</button><button className="hf-btn" onClick=${() => { const o = {}; gaps.forEach(i => { o[i] = parts[i][1]; }); setV(o); setChk(true); }}>ورّيني الإجابات</button>${chk && html`<span className="hf-score"><bdi dir="ltr">${n} / ${gaps.length}</bdi></span>`}</div></div>`;
  }
  // article numbers as cards: tap to turn
  function Flip({ id, cards }) {
    const [o, setO] = H.K.useSlot(id, {});
    return html`<div className="hf-hrF-fl hf-in">${cards.map((c, j) => html`<button key=${j} className=${o[j] ? 'op' : ''} aria-pressed=${String(!!o[j])} onClick=${() => setO(Object.assign({}, o, { [j]: !o[j] }))}>${o[j] ? c[1] : html`<big>${c[0]}</big>`}</button>`)}</div>
      <div className="hf-row"><button className="hf-btn" onClick=${() => { const a = {}; cards.forEach((_, j) => { a[j] = true; }); setO(a); }}>اقلبهم كلهم</button><button className="hf-btn" onClick=${() => setO({})}>رجّعهم</button></div>`;
  }

  const AR = { title: 'المادة كلها في كتاب واحد: اعرف مكان كل حق', kicker: 'المراجعة النهائية', run: 'المراجعة النهائية' };
  H.chapters.hr.final = {
    title: AR.title, kicker: AR.kicker, run: AR.run, ar: AR,
    pages(K, kit) {
      const { H1, H2, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Grow, Gap, UL, Go } = K;
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      const srcAr = s => s && s.replace(/Exam (\d{4})\/(\d\d)/g, 'نهائي $1/20$2').replace(/Midterm (\d{4})\/(\d\d)/g, 'ميدتيرم $1/20$2').replace(/, /g, ' و');
      const whys = n => (window.AR && window.AR.hr && window.AR.hr.lectures && window.AR.hr.lectures[n] && window.AR.hr.lectures[n].quiz) || [];
      // a question from any lecture; n narrows it to one lecture. Every pattern matches exactly one question.
      const ask = (id, re, src, n) => {
        const hits = [];
        kit.course.lectures.forEach(l => { if (!n || l.n === n) l.quiz.forEach((x, i) => { if (!!x.src === src && re.test(strip(x.q) + ' ' + x.o.map(o => strip(o[0])).join(' / '))) hits.push([l.n, i, x]); }); });
        if (hits.length !== 1) { console.error('hf-hr-final: ' + hits.length + ' questions for ' + id); if (!hits.length) return null; }
        const [ln, i, q] = hits[0];
        return html`<${MCQ} id=${id} q=${Object.assign({}, q, { src: srcAr(q.src) })} why=${whys(ln)[i]} />`;
      };
      const mq = (id, re, n) => ask(id, re, true, n), pq = (id, re, n) => ask(id, re, false, n);
      const page = (el, sec) => ({ el, sec });
      const p = s => html`<p className="hf-p small hf-in">${T(s)}</p>`;
      const OL = ({ items }) => html`<ol className="hf-hrF-ol hf-in">${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
      const TB = ({ cols, rows, head }) => html`<div className="hf-hrF-tb hf-in" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Two = ({ a, b, ca = 'k', cb = 'k' }) => html`<div className="hf-hrF-two hf-in"><div className=${ca}><b className="t">${T(a[0])}</b><p>${T(a[1])}</p></div><div className=${cb}><b className="t">${T(b[0])}</b><p>${T(b[1])}</p></div></div>`;
      const Parts = ({ items }) => html`<div className="hf-hrF-parts hf-in">${items.map((x, i) => html`<div key=${i}>${T(x)}</div>`)}</div>`;
      const Tag = ({ n }) => html`<p className="hf-hrF-tag">${'المحاضرة ' + n + ': ' + LEC[n - 1].ar}</p>`;
      const Q = ({ src, q }) => html`<div className="hf-hrF-exq hf-in"><small>${src}</small><p>${T(q)}</p></div>`;
      const say = (who, s, flip) => html`<${Talk} who=${who} flip=${!!flip}>${T(s)}</${Talk}>`;
      const exam = (a, b, sec) => page(html`<${Box} kind="exam">${a}${b && html`<${Gap} h=${12} />`}${b}</${Box}>`, sec);
      const fig = (name, head) => page(html`<${Fig} name=${name} head=${head} />`);
      const ALL = LEC.map(l => l.n);
      return [
        page(html`
          <${H2}>الكتاب ده بيتذاكر إزاي</${H2}>
          <${OL} items=${['<b>قيّم نفسك</b> تحت، دوسة لكل محاضرة.', '<b>شوف الخريطة</b> والموضوعات اللي بتيجي أكتر.', '<b>المحاضرات</b> بسرعة، والمهزوز الأول.', '<b>المقالي</b> بورقة وقلم: اكتب، وبعدين اكشف.']} />
          <${Ready} />`, 'قبل ما نبدأ'),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">★</span><span className="t">المراجعة النهائية<br/>حقوق الإنسان</span></div>
            <${Gap} h=${8} /><${H1}>اعرف مكان كل حق</${H1}></div>
          ${say('cust', 'عندي حقوق كتير، بس ورقة الامتحان بتسألني كل واحد فيهم «من» إيه.')}
          ${say('scales', 'بالظبط. نص الورقة سؤال واحد متكرر: <b>البند ده مكانه فين؟</b> والنص التاني: <b>عدّد واشرح</b>.', true)}
          <${Grow} />
          <${Parts} items=${['<b>‡</b> معلومة أو تصحيح من بره الكتاب', '<b>الكلام الفصيح</b> هو اللي تكتبه في الورقة', '<b>أرقام الصفحات</b> بتاعة ملف الـ PDF، والمطبوع أقل بعشرة: ص 13 مكتوب عليها 3']} />`, 'البداية'),

        page(html`
          <${H2}>المادة كلها في خط واحد</${H2}>
          <div className="hf-hrF-lg hf-in">${['الفكرة ومجموعاتها', 'النصوص: دولية ومصرية', 'المفهوم والواقع', 'مين يحمي؟'].map((x, i) => html`<span key=${i}><i className=${'hf-hrF-g' + (i + 1)}></i>${x}</span>`)}</div>
          <${CourseMap} />
          <${Hand} arrow="up">دوس على محطة، وشوف لازم تعرف تعمل إيه بعدها</${Hand}>`, 'الصورة الكبيرة'),

        page(html`
          <${H2}>شكل ورقة النهائي</${H2}>
          ${p('الأربع نهائيات <b>ساعتين و60 درجة</b>. اللي بيتغير: المقالي كام.')}
          <${Paper} />
          <${Grow} />
          <${Hand} red=${true}>المقالي وصل لـ 40 درجة في 2024/2025</${Hand}>`, 'شكل الامتحان'),

        page(html`
          <${H2}>نفس السؤال، سنة ورا سنة</${H2}>
          <${TB} cols="1fr 74px" head=${true} rows=${[['السؤال', 'كام نهائي'], ['الأمية من العقبات التي تعترض حقوق الإنسان', '4 من 4'], ['حقوق الأقليات من: آليات حقوق الإنسان', '3 من 4'], ['مجانية التعليم تعتبر من: مبادئ الدستور المصري', '3 من 4'], ['فلسفة جستنيان ترجع إلى: العصور الوسطى', '3 من 4'], ['حق تقرير المصير من: آليات حقوق الإنسان', '2 من 4'], ['الأحزاب والتحزب من السياسات الخارجية: خطأ', '2 من 4'], ['الحق في العدل من الحقوق: الاقتصادية', '2 من 4']]} />
          ${p('ومجانية التعليم جت في الورقة الرابعة كمان، بس بصيغة <b>صح وخطأ</b> (نهائي 2023/2024). وتقرير المصير برضه.')}
          <${Grow} />
          ${say('dev', 'يعني فيه درجات محفوظة قبل ما أدخل اللجنة.')}`, 'اللي بيتكرر'),

        page(html`
          <${H2}>أكتر حاجة بتيجي</${H2}>
          ${p('عدّيناها من النهائيات الأربعة: <b>70</b> سؤال موضوعي و<b>10</b> أسئلة مقالي (السؤال المركب محسوب للموضوعين).')}
          <div className="hf-hrF-lg hf-in"><span><i style=${{ background: 'var(--hrF-1)' }}></i>موضوعي</span><span><i style=${{ background: 'var(--hrF-4)' }}></i>مقالي</span></div>
          <${Hot} />
          <${Grow} />
          <${Hand}>التصنيف لوحده 28 من 70. ابدأ بيه</${Hand}>`, 'أكتر حاجة بتيجي'),

        page(html`
          <${H2}>دستورين، متلخبطش بينهم</${H2}>
          <${Two} ca="k" cb="r" a=${['دستور 1971', 'ده دستور <b>الكتاب</b>. أرقامه هي اللي تكتبها في <b>النهائي</b> لما تشرح «مبادئ الدستور المصري».']} b=${['الدستور الحالي ‡', '2014 المعدل في 2019. <b>الميدتيرم</b> سأل عنه بالاسم: المادة 102 و75 و87 و192.']} />
          <${TB} cols="1.3fr 1fr 1fr" head=${true} rows=${[['المبدأ', 'الكتاب 1971', 'الحالي ‡'], ['الشعب مصدر السلطات', '3', '4'], ['التعليم ومجانيته', '18 و20', '19'], ['العمل ومنع السخرة', '13', '12'], ['التجارب الطبية', '43', '60'], ['العقيدة والشعائر', '46', '64'], ['حرية الصحافة', '48', '70 و71']]} />
          <${Grow} />
          <${Box} kind="watch">${p('السؤال قال «الكتاب» أو سكت؟ اكتب رقم 1971. قال «تعديلات 2019» أو «الحالي»؟ اكتب الرقم التاني.')}</${Box}>`, 'دستور 1971 والحالي ‡'),

        /* ── Lecture 1 ── */
        page(html`
          <${Tag} n=${1} />
          <${Def}>${T('<b>حقوق الإنسان:</b> الحق الثابت لكل فرد <b>بصفته الإنسانية</b>، وهي حقوق فطرية لصيقة به.')}</${Def}>
          <${Def}>${T('<b>جان بكتيه:</b> ذلك <b>الجزء الخاص من القانون الدولي</b> الذي شكله الإحساس بالإنسانية والذي يستهدف حماية الفرد الإنساني.')}</${Def}>
          <${Def}>${T('<b>سن لارج:</b> ذلك القانون الذي يتكون من <b>مجموعة القواعد الدولية المكتوبة أو العرفية</b> التي تؤكد احترام الإنسان الفرد وازدهاره.')}</${Def}>
          <${Grow} />
          <${Box} kind="watch">${p('سن لارج جزء من إيه؟ <b>لا شيء مما سبق</b>. «جزء من القانون الدولي» دي جملة بكتيه (نهائي 2024/2025).')}</${Box}>`, 'المحاضرة 1'),
        fig('hr-thinkers', 'ستة أسماء: العصر، والكتاب، والفكرة'),
        page(html`
          <${H2}>مين في أنهي عصر؟</${H2}>
          <${PickGame} id="age" opts=${['الروماني', 'الوسطى', 'الحديث']} rows=${[['روسو', 2], ['جستنيان', 1], ['أفلاطون', 0], ['لوك', 2]]} ask="اختار لكل اسم عصره زي ما الامتحان بيقسمها." win="تمام. العصور جابت 7 أسئلة موضوعية في النهائيات الأربعة." lose="اللي بإطار أخضر هو الصح: روماني، ثم وسطى، ثم حديث." />
          <${Box} kind="watch">${p('أفلاطون فيلسوف <b>يوناني</b>، والكتاب نفسه بيقول كده. بس إجابة الامتحان <b>العصر الروماني</b>، لأن الرومان نقلوا فلسفته.')}</${Box}>
          <${Grow} />
          <${Hand}>«الوسيط» و«الوسطى» نفس الإجابة لجستنيان</${Hand}>`),
        page(html`
          <${H2}>الأساس النظري والديمقراطية</${H2}>
          <${Def}>${T('تنبع أهمية حقوق الإنسان من <b>قيمة الإنسان ذاته</b>، فهو خليفة الله في الكون، ومحور الارتكاز الذي من أجله تتشكل كل الأنظمة.')}</${Def}>
          ${p('<b>قواعد الحكم الديمقراطي:</b>')}
          <${OL} items=${['الشعب هو مصدر السلطة السياسية الحاكمة.', 'للشعب أو أغلبيته حق تغيير النظام.', 'السلطة مقيدة حتماً وبصفة دائمة، وبوجه خاص في الوسائل.']} />
          ${p('<b>ساعد على التقنين:</b> ترابط العلاقات الاجتماعية، والمجتمعات المنظمة، وظاهرة التنظيم، وسيادة القانون، وحق الجميع في العدالة.')}
          ${p('<b>الفرد دولياً:</b> محكمة الغنائم (لاهاي 1907)، ومحكمة عدل دول أمريكا الوسطى من 1908 (خمس دول).')}
          <${Grow} />
          <${Hand} red=${true}>«الأساس النظري» أول عنوان في المقالي</${Hand}>`),

        /* ── Lecture 2 ── */
        page(html`
          <${Tag} n=${2} />
          <${H2}>تلات عائلات</${H2}>
          <${TB} cols="98px 1fr" rows=${[['مدنية = شخصية = فردية', 'الاسم، والأمن والسلامة، والانتقال، والفكر والتعبير، والاعتقاد، والحياة الخاصة، وحرمة المسكن، والشرف والسمعة'], ['سياسية', 'الانتخاب، والترشح، والأحزاب، ومخاطبة السلطات العامة'], ['اقتصادية واجتماعية', 'الحقوق الخمسة: الحياة الكريمة، والمساواة، والحرية، والعدل، والمشاركة السياسية. ومعها العمل والتعلم والضمان والصحة والسكن']]} />
          ${say('dev', 'مدنية ولا شخصية ولا فردية؟')}
          ${say('scales', 'تلات أسماء لحاجة واحدة. لو لقيت أي اسم فيهم، ده هو.', true)}
          <${Grow} />
          <${Hand} red=${true}>«كل ما سبق» مكانتش صح ولا مرة في أسئلة التصنيف دي</${Hand}>`, 'المحاضرة 2'),
        fig('hr-classify', 'تلات أسئلة توصّلك لمجموعة أي حق'),
        page(html`
          <${Box} kind="watch">${p('<b>حرية الاعتقاد</b> حق مدني. لكن <b>حرية العقيدة وإقامة الشعائر الدينية</b> بالصيغة دي مبدأ دستوري. اقرا الجملة لآخرها.')}</${Box}>
          <${Box} kind="pencil">${p('<b>م</b> مدني، و<b>س</b> سياسي، و<b>ق</b> اقتصادي واجتماعي.')}
          <${Sort} id="s2" bins=${[['م', 'مدني'], ['س', 'سياسي'], ['ق', 'اقتصادي']]} items=${[['حرية الانتقال', 0], ['الحق في العدل', 2], ['حرية الفكر والتعبير', 0], ['الحياة الكريمة', 2], ['حماية الشرف والسمعة', 0], ['الحق في الانتخاب', 1]]} /></${Box}>`),
        page(html`
          <${H2}>مدني قصاد سياسي</${H2}>
          <${Two} a=${['المدنية', 'تثبت للإنسان بصفته <b>فرداً</b>، ودون تفرقة. حق لصيق بالشخصية.']} b=${['السياسية', 'تثبت له بصفته <b>عضواً في جماعة سياسية</b> برابطة الجنسية. لا تثبت للأجانب.']} cb="" />
          ${p('<b>خصائص المدنية:</b> لا يجوز التصرف فيها ‡ ولا الحجز عليها، ولا تنتقل بالميراث، ولا تسقط بالتقادم، والاعتداء عليها ينشئ حقاً في التعويض.')}
          ${p('<b>سمتا السياسية:</b> لا تقرر لإشباع مصلحة شخصية، وهي حقوق وأحياناً واجبات: الانتخاب واجب وطني.')}
          <${TB} cols="1fr 1fr 1fr" head=${true} rows=${[['الناخب', 'الوزير', 'رئيس الجمهورية'], ['<b>18</b>', '35 (الحالي 30 ‡)', '40']]} />
          <${Grow} />
          ${p('الأعمار من الكتاب. ومن مواد 1971 برضه: التنقل 50 و52، والانتخاب والترشيح ومخاطبة السلطات 62 و63.')}`),
        page(html`
          <${H2}>جيل يقول «ابعد» وجيل يقول «ساعد»</${H2}>
          <${Two} a=${['الجيل الأول', 'المدنية والسياسية. تحتاج من الدولة <b>الامتناع</b> عن وضع العقبات.']} b=${['الجيل الثاني', 'الاقتصادية والاجتماعية والثقافية. تحتاج <b>العمل الإيجابي</b>، لا القوانين وحدها.']} />
          ${p('والجيل الثالث ‡: حقوق التضامن، كالتنمية والبيئة والسلام (ميدتيرم 2026/2027).')}
          <${Box} kind="exam">${mq('l2-move', /^حرية الانتقال من:/)}</${Box}>`),

        /* ── Lecture 3 ── */
        page(html`
          <${Tag} n=${3} />
          <${Def}>${T('<b>الشرعة الدولية</b> = الإعلان العالمي (1948) + العهدان الدوليان (1966) + البروتوكولان الاختياريان.')}</${Def}>
          <${TB} cols="86px 1fr" rows=${[['الميثاق', '26 يونيو 1945، سان فرانسيسكو، خمسون دولة'], ['الإعلان', '10 ديسمبر 1948، 48 صوتاً وامتناع 8، ديباجة و30 مادة، <b>غير ملزم قانوناً</b>'], ['حجرا الزاوية', 'المادة 3: الحياة والحرية والأمان. والمادة 22: الضمان الاجتماعي'], ['العهدان', 'القرار 2200 لسنة 1966، و35 تصديقاً لكل منهما، <b>ملزمان</b> للأطراف. المدني 53 مادة و6 أجزاء، والاقتصادي 31 مادة و5 أجزاء'], ['النفاذ', 'الاقتصادي 3 يناير 1976، والمدني 23 مارس 1976']]} />
          <${Grow} />
          ${p('<b>الأهمية في سطر:</b> مثل أعلى مشترك، ومحك تقاس به المعايير، ومصدر إلهام للجهود، وأساس للصكوك الملزمة.')}`, 'المحاضرة 3'),
        fig('hr-binding', 'أول كلمة في اسم الوثيقة بتقول كل حاجة'),
        page(html`
          <${H2}>يعني إيه «آلية»؟</${H2}>
          ${p('وثائق وضعها <b>المجتمع الدولي</b> إلى جانب الاتفاقيات الرئيسية. فأي بند عن <b>فئة أو شعب</b> بتحميه وثيقة دولية، مكانه هنا:')}
          <${Parts} items=${['تقرير المصير', 'الأقليات والشعوب الأصلية', 'كبار السن', 'الأشخاص المعوقون']} />
          <${Box} kind="watch">${p('<b>كبار السن من مبادئ الدستور المصري</b>؟ خطأ (نهائي 2022/2023). دستور الكتاب مفيهوش مبدأ ليهم.')}</${Box}>
          <${Grow} />
          ${p('<b>فيينا 1993:</b> الحقوق عالمية وغير قابلة للتجزئة ومترابطة ومتشابكة.')}
          ${p('<b>الاتفاقيات السبع في الكتاب:</b> التمييز العنصري 1965، والعهدان 1966، والمرأة 1979، والتعذيب 1984، والطفل 1989، والعمال المهاجرون 1990. (بقت تسعة ‡)')}`),

        /* ── Lecture 4 ── */
        page(html`
          <${Tag} n=${4} />
          <${H2}>عشرين مبدأ، تلات أبواب</${H2}>
          <${TB} cols="70px 1fr 52px" head=${true} rows=${[['الباب', 'اسمه', 'العدد'], ['الأول', 'ما يتصل بالدولة: من يملك السلطة، ومن المواطن', '3'], ['الثاني', 'المقومات الأساسية للمجتمع: أسرة وعمل وتعليم ومال', '9'], ['الثالث', 'الحريات والحقوق والواجبات العامة: أنت وحريتك وبيتك ورأيك', '8']]} />
          <${Grow} />
          ${say('dev', 'أحفظهم كلهم؟')}
          ${say('scales', 'احفظ الرقم: <b>3 و9 و8</b>. المجموع 20. ولو نسيت واحد هتعرف إنه ناقص.', true)}
          <${Hand} red=${true}>كل ما ليه مادة في الأبواب التلاتة يبقى مبدأ دستوري</${Hand}>`, 'المحاضرة 4'),
        page(html`
          <${H2}>المادة دي بتقول إيه؟</${H2}>
          ${p('أرقام <b>دستور 1971</b> زي الكتاب. قول الإجابة وبعدين اقلب الكارت.')}
          <${Flip} id="f4" cards=${[['3', 'الشعب مصدر السلطات'], ['5', 'تعدد الأحزاب'], ['6', 'الجنسية المصرية'], ['8', 'تكافؤ الفرص'], ['11', 'المساواة بين الرجل والمرأة'], ['13', 'العمل ومنع السخرة'], ['14', 'الوظائف العامة'], ['18 و20', 'إلزام التعليم، ثم مجانيته'], ['34 و36', 'الملكية الخاصة'], ['41', 'الحرية الشخصية'], ['43', 'التجارب الطبية'], ['46', 'العقيدة والشعائر']]} />`),
        fig('hr-mechanism', 'مبدأ في الدستور ولا آلية دولية؟'),
        page(html`
          <${Box} kind="watch">${p('الشعب مصدر السلطات من: <b>مبادئ حقوق الإنسان</b> (نهائي 2023/2024). الورقة ساعات بتكتب اسم تاني لـ «مبادئ الدستور المصري». المعنى واحد.')}</${Box}>
          <${Box} kind="exam">${mq('l4-med', /من آليات حقوق الإنسان إجراء التجارب/)}</${Box}>`),
        page(html`
          <${H2}>الدستور الحالي في جدول ‡</${H2}>
          ${p('اللي الميدتيرم سأل عنه. ده <b>مش</b> دستور الكتاب.')}
          <${TB} cols="62px 1fr" rows=${[['1 و5 ‡', 'المواطنة وسيادة القانون، والتعددية، والتداول السلمي للسلطة، والفصل بين السلطات'], ['17 ‡', 'الضمان الاجتماعي لمن لا يتمتع بتأمين ولا يقدر على إعالة نفسه وأسرته'], ['75 ‡', 'الجمعيات الأهلية بمجرد <b>الإخطار</b>، ولا تحل إلا بحكم قضائي'], ['87 ‡', 'المشاركة واجب وطني، والقيد بقاعدة الناخبين دون طلب'], ['102 ‡', 'للمرأة <b>ربع</b> مقاعد مجلس النواب على الأقل'], ['192 ‡', 'المحكمة الدستورية العليا دون غيرها تراقب دستورية القوانين واللوائح']]} />
          <${Grow} />
          <${Hand}>إخطار، مش ترخيص</${Hand}>`),

        /* ── Lecture 5 ── */
        page(html`
          <${Tag} n=${5} />
          <${H2}>ركّز: تلات قوايم مختلفة</${H2}>
          <${TB} cols="96px 1fr" rows=${[['مقومات الحق: 4', 'قدرة أو مكنة، وحرية تصرف، وليس مطلقاً من كل قيد، وسلطة مخولة بقبول المجتمع'], ['خصائص حقوق الإنسان: 7', 'العالمية، واللزومية، والحدود العملية، وعدم الارتباط بالسلطات، والتصور الإيجابي، والحركية، والتناسب العكسي'], ['ملامحها العامة: 6', 'شرح الخصائص الست الأولى واحدة واحدة']]} />
          <${Box} kind="watch">${p('سؤال «مفهوم <b>الحق</b>» غير سؤال «مفهوم <b>حقوق الإنسان</b>». الأول من المحاضرة 5، والتاني تعريفاته في المحاضرة 1.')}</${Box}>
          <${Grow} />
          <${Hand}>أربعة، وسبعة، وستة</${Hand}>`, 'المحاضرة 5'),
        fig('hr-seven', 'احفظ السبعة، تكسب الستة'),
        page(html`
          <${H2}>تلات أنواع من الدول</${H2}>
          <${Match} id="m5" left=${['الرأسمالية', 'الاشتراكية', 'الديمقراطية']} right=${['مشاركة أوسع للجماهير في صنع القرارات والحكم', 'حرية الفرد في التملك والعمل الحر', 'إلغاء الملكية الخاصة والملكية الجماعية']} answer=${[1, 2, 0]} />
          ${p('<b>الديمقراطية التعددية</b> شرط لازم وليست شرطاً كافياً، ويكملها مبدأ الشفافية ومبدأ المشاركة.')}
          <${Grow} />
          ${say('mgr', 'أنا بقول: سيبني أملك وأشتغل.')}
          ${say('cust', 'وأنا بقول: اسألوني قبل ما تقرروا.', true)}`),

        /* ── Lecture 6 ── */
        page(html`
          <${Tag} n=${6} />
          <${H2}>سبع لجان: 18، و10، و23</${H2}>
          <${TB} cols="1fr 48px 1.05fr" head=${true} rows=${[['اللجنة', 'العدد', 'التقرير'], ['المعنية بحقوق الإنسان', '18', 'تتابع العهد المدني والسياسي'], ['الاقتصادية والاجتماعية', '18', 'سنتان، ثم كل 5'], ['التمييز العنصري', '18', 'شامل كل 4، وموجز كل سنتين'], ['حقوق الطفل', '10', 'سنتان، ثم كل 5'], ['مناهضة التعذيب', '10', 'سنة، ثم كل 4'], ['العمال المهاجرون', '10', 'سنة، ثم كل 5'], ['التمييز ضد المرأة', '23', 'سنة، ثم كل 4']]} />
          ${p('<b>المشترك:</b> خبراء بصفتهم الشخصية، يفحصون تقارير الدول، ويرفعون تقريراً إلى الجمعية العامة.')}
          <${Grow} />
          <${Hand} red=${true}>الأسماء أهم من الأعداد: هي اللي بتتكتب</${Hand}>`, 'المحاضرة 6'),
        fig('hr-whoami', 'من أنا؟ خمّن اللجنة من الدليل'),
        page(html`
          <${H2}>الشكوى مش تلقائية</${H2}>
          <${OL} items=${['الدولة <b>قبلت اختصاص</b> اللجنة.', 'سبل الانتصاف <b>المحلية استنفدت</b>.', 'البلاغ <b>مكتوب</b>، وينظر في <b>جلسات مغلقة</b>.']} />
          <${Box} kind="watch">${p('<b>مجلس</b> حقوق الإنسان غير <b>لجان</b> الاتفاقيات. اللجنة للي صدّق، والمجلس بيفحص كل الدول الأعضاء (الاستعراض الدوري الشامل ‡).')}</${Box}>
          <${Grow} />
          ${p('<b>شكوى دولة ضد دولة:</b> لازم الدولتين الاتنين معترفين بالاختصاص.')}
          ${say('cust', 'اشتكيت على طول من غير ما أروح المحكمة عندنا.')}
          ${say('lens', 'يبقى الشكوى هتترفض. المحلي الأول.', true)}`),

        /* ── Lecture 7 ── */
        page(html`
          <${Tag} n=${7} />
          ${p('<b>القيدان:</b> حالات الطوارئ، ومبدأ عدم التمييز. وشروط التعليق (المادة 4 من العهد):')}
          <${OL} items=${['طوارئ استثنائية <b>تهدد حياة الأمة</b>', '<b>معلن</b> قيامها رسمياً', 'تدابير في <b>أضيق الحدود</b>', 'لا تنافي التزامات القانون الدولي الأخرى', 'لا تنطوي على <b>تمييز</b>']} />
          <${Def}>${T('<b>لا يعلق أبداً:</b> الحياة، ومنع التعذيب، ومنع الرق والعقوبة بأثر رجعي، والاعتراف القانوني، وحرية الفكر والضمير والعقيدة.')}</${Def}>
          <${Grow} />
          ${say('clock', 'وأول ما الطوارئ تخلص، التعليق يخلص معاها.')}`, 'المحاضرة 7'),
        fig('hr-emergency', 'احكم إنت: التعليق ده ينفع؟'),
        page(html`
          <${H2}>المحكمة الجنائية الدولية</${H2}>
          <${Def}>${T('هيئة قضائية <b>مستقلة دائمة</b> مقرها <b>لاهاي</b>، تهدف إلى محاكمة مرتكبي الجرائم التي تشكل تهديداً للإنسانية وللأمن والسلم الدوليين.')}</${Def}>
          <${TB} cols="78px 1fr" rows=${[['المبادئ', 'التكامل، والشرعية، وعدم الرجعية وعدم التقادم، والمسؤولية الفردية'], ['الأجهزة', 'الرئاسة، والقضاة (18 في 3 شعب)، ومكتب المدعي العام، وقلم المحكمة'], ['الجرائم', 'الإبادة الجماعية، والجرائم ضد الإنسانية، وجرائم الحرب، والعدوان'], ['التواريخ', 'روما 17 يوليو 1998، والنفاذ 1 يوليو 2002 بعد 60 تصديقاً']]} />
          <${Grow} />
          ${p('<b>قبلها محاكم مؤقتة:</b> نورمبورغ 1945، وطوكيو 1946، ويوغسلافيا بالقرار 808 لسنة 1993، ورواندا بالقرار 955 لسنة 1994.')}
          ${p('<b>قبل أي قضية اسأل:</b> الجريمة من الأربع؟ وشخص طبيعي فوق 18؟ وبعد النفاذ؟ وفي إقليم دولة طرف أو تقبل الولاية؟')}`),
        page(html`
          <${Box} kind="watch">${p('حرب أو طوارئ، التعذيب والرق <b>محظورين برضه</b>. كلمة «مطلقة» في السؤال معناها مفيش استثناء.')}</${Box}>
          <${Box} kind="exam">${mq('l7-abs', /تعطيل الحقوق المطلقة/)}</${Box}>
          <${Grow} />
          ${p('<b>بعد سبتمبر 2001:</b> الكتاب بيشرح أثر القيود في الولايات المتحدة على أربعة حقوق: الحرية والأمان، والحماية من التعذيب، والمحاكمة العادلة، وحرية الصحافة.')}`),

        /* ── Lecture 8 ── */
        page(html`
          <${Tag} n=${8} />
          <${H2}>نصين مالهمش دعوة ببعض</${H2}>
          <${Def}>${T('<b>الثوابت:</b> الاحترام المتبادل، والجنوح للسلام، وإعلاء قواعد القانون الدولي.')}</${Def}>
          <${Def}>${T('<b>معوقات الإدراك والوعي:</b> عوامل ذاتية واجتماعية تجعل المواطن قاصراً عن إدراك حقوقه أو زاهداً فيها.')}</${Def}>
          <${Def}>${T('<b>معوقات الممارسة:</b> عوامل موضوعية مسلطة على المواطن في الحياة العامة.')}</${Def}>
          <${Box} kind="watch">${p('<b>الأحزاب والتحزب</b> كلمة سياسية، بس مكانها <b>العقبات</b>، مش السياسة الخارجية (خطأ في نهائيين).')}</${Box}>
          <${Grow} />
          <${Hand}>الأول مش عارف، والتاني عارف وممنوع</${Hand}>`, 'المحاضرة 8'),
        fig('hr-rightpath', 'كل عقبة واقفة فين في الطريق؟'),
        page(html`
          <${H2}>إدراك ولا ممارسة؟</${H2}>
          <${Box} kind="pencil">${p('<b>د</b> معوق إدراك ووعي، و<b>م</b> معوق ممارسة.')}
          <${Sort} id="s8" bins=${[['د', 'إدراك'], ['م', 'ممارسة']]} items=${[['الأمية', 0], ['الأحكام العرفية', 1], ['التعتيم الإعلامي', 0], ['تبعية القضاء للسلطة التنفيذية', 1], ['الإحباط وفتور الحوافز', 0], ['التفاوت الكبير بين الطبقات', 1], ['الأحزاب والتحزب', 0]]} /></${Box}>
          <${Grow} />
          <${Hand}>لو بيمنعك من بره، يبقى ممارسة</${Hand}>`),

        /* ── the written questions ── */
        page(html`
          <${H1}>المقالي: 10 أسئلة، 9 موضوعات</${H1}>
          <${TB} cols="1.45fr 1fr" head=${true} rows=${[['الموضوع', 'النهائي'], ['الخصائص والملامح', '25/26 و23/24'], ['العقبات', '24/25 و23/24'], ['مبادئ الدستور المصري', '24/25 و22/23'], ['السياسة الخارجية واللجان', '25/26 و23/24'], ['مفهوم وفلسفة الحق', '24/25 و22/23'], ['الأسس الفلسفية والنظرية', '24/25 و22/23'], ['تعريف حقوق الإنسان', '24/25'], ['الآليات', '22/23'], ['الرأسمالية والديمقراطية', '23/24']]} />
          ${p('الستة الأوائل جم <b>مرتين من أربعة</b>. ابدأ بيهم.')}
          <${Grow} />
          <${Hand}>الصفحات الجاية: كل موضوع بنقاطه</${Hand}>`, 'الأسئلة المقالي'),
        page(html`
          <${H2}>إزاي تكتب إجابة تتصحّح بسهولة</${H2}>
          <${OL} items=${['<b>جملة تعريف</b> بصيغة الكتاب في الأول.', '<b>عناوين مرقمة</b>، كل عنوان في سطر لوحده.', '<b>سطر شرح</b> تحت كل عنوان، ومثال أو رقم مادة لو موجود.', 'لو السؤال <b>جزئين</b>، اكتب عنوان كبير لكل جزء من أول الصفحة.']} />
          ${p('الطريقة دي نصيحة من عندنا.')}
          <${Box} kind="pencil" title="إزاي تستخدم الصفحات الجاية">
            <${OL} items=${['اقرا السؤال، واكتب إجابتك على ورقة.', 'كل سطر مقفول فيه <b>تلميح</b>. قول النقطة قبل ما تكشفها.', 'اضغط على النقطة تاني لو كنت كاتبها، تتعلّم أخضر.']} /></${Box}>
          <${Grow} />
          <${Hand}>الكشف قبل الكتابة بيضيّع التمرين</${Hand}>`),

        // 1: characteristics and features
        page(html`
          <${Q} src="نهائي 2025/2026 (15 درجة) و2023/2024 مع العقبات" q="ما هي الخصائص التي تميز حقوق الإنسان، موضحاً الملامح العامة لحقوق الإنسان." />
          <${H2}>أولاً: الخصائص السبع</${H2}>
          <${Ans} id="w1a" items=${[['حقوق مين في العالم؟', 'عالمية حقوق الإنسان.'], ['ينفع تبيعها أو تسيبها؟', 'لزوميتها وعدم إمكان التنازل عنها.'], ['على أرض الواقع؟', 'الحدود العملية لحقوق الإنسان.'], ['لو السلطة مش ملتزمة؟', 'عدم ارتباط حقوق الإنسان بالتزام السلطات العامة بغرض احترامها.'], ['بيبص للفرد إزاي؟', 'استناد هذا المفهوم إلى تصور إيجابي للفرد.'], ['واقف ولا بيتحرك؟', 'الطبيعة الحركية لمفهوم حقوق الإنسان.'], ['القضية بتكبر فين؟', 'التناسب العكسي بين أهمية قضية حقوق الإنسان ودرجة توفيرها في أي مجتمع.']]} />`, 'الخصائص والملامح'),
        page(html`
          <${H2}>ثانياً: الملامح من 1 إلى 3</${H2}>
          <${Ans} id="w1b" items=${[['كانت مسألة داخلية، وبعدين؟', 'الطابع العالمي:', 'الأصل أنها مسألة داخلية تخص الدولة بأركانها (الشعب والإقليم والسلطة السياسية)، ثم تقلصت قبضة الدولة. وظهر ذلك في المواثيق الدولية، والآليات الدولية، والتدخل الدولي الإنساني.'], ['ينفع يتحط عليها قيود؟', 'حقوق أصلية لا يمكن التنازل عنها:', 'ويجوز تنظيمها بقيود في أضيق الحدود، وللمصلحة العامة، ودون تمييز.'], ['مثال المدارس في الدول النامية', 'ذات طابع عملي ونسبي:', 'يتوقف التمتع بها على ظروف الدولة وإمكاناتها، فقد لا تسمح بتوفير المدارس لكل الأطفال.']]} />
          <${Grow} />
          <${Hand}>«مواثيق، وآليات، وتدخل»: التلاتة يتكتبوا</${Hand}>`),
        page(html`
          <${H2}>ثانياً: الملامح من 4 إلى 6</${H2}>
          <${Ans} id="w1c" from=${4} items=${[['مثال الاتفاقية الأوروبية لعام 1950', 'تطبيقها لا يتوقف على قبول السلطات العامة:', 'فعلى أعضاء المجتمع امتلاك الوسائل اللازمة لحمل السلطات على احترام القانون، كإقامة الأفراد دعاوى ضد الدول.'], ['بشرطين: ضرورة وقبول', 'تقوم على دور إيجابي للفرد في إطار الجماعة:', 'بشرط ضرورة الحق لاستقامة الحياة، وقبول المجتمع له بموجب قوانينه.'], ['اتطورت من إيه لإيه؟', 'ذات مفهوم متطور وطبيعة متجددة:', 'انتقلت من الطابع الداخلي إلى العالمي، واستحدثت حقوق جديدة.']]} />
          <${Grow} />
          <${Box} kind="watch">${p('السبعة لوحدها <b>عناوين</b>. السؤال قال «موضحاً الملامح»، يعني الشرح والأمثلة عليهم درجات.')}</${Box}>`),
        page(html`
          <${H2}>تمرين من عندنا: أنهي ملمح؟</${H2}>
          <${Cases} id="c1" items=${[['دولة نامية معترفة بحق التعليم، لكن إمكاناتها لا تكفي لبناء مدارس لكل الأطفال.', ['الطابع العالمي', 'عملي ونسبي', 'لا تنازل عنها', 'متطور ومتجدد'], 1, 'الإقرار بالحق لا يعني التمتع به دوماً، والتطبيق بحسب إمكانات الدولة.'], ['فرد رفع دعوى ضد دولته وفق الاتفاقية الأوروبية لعام 1950.', ['عملي ونسبي', 'دور إيجابي للفرد', 'لا يتوقف على قبول السلطات', 'لا تنازل عنها'], 2, 'المجتمع يملك وسائل تحمل السلطات على النزول على حكم القانون.'], ['موظف وقّع على ورقة يتنازل فيها عن حريته مقابل مبلغ.', ['لا تنازل عنها', 'متطور ومتجدد', 'الطابع العالمي', 'عملي ونسبي'], 0, 'الحقوق أصلية ولا يمكن التنازل عنها، حتى لا يفقد الفرد إنسانيته.'], ['ظهر حق جديد لم يكن معروفاً من قبل واعترفت به الدول.', ['لا تنازل عنها', 'عملي ونسبي', 'دور إيجابي للفرد', 'متطور ومتجدد'], 3, 'المفهوم يتطور في نطاقه وفي أنواعه، وتستحدث حقوق جديدة.']]} />`),

        // 2: obstacles
        page(html`
          <${Q} src="نهائي 2024/2025 (10 درجات) و2023/2024 مع الخصائص" q="اشرح العقبات التي تعترض حقوق الإنسان في مصر." />
          <${H2}>خطّة الإجابة</${H2}>
          <${OrderGame} id="o8" plan=${['تعريف معوقات الإدراك والوعي', 'الأمية', 'الأحزاب والتحزب', 'التعتيم الإعلامي', 'الإحباط وفتور الحوافز', 'معوقات الممارسة']} shown=${[3, 5, 1, 4, 0, 2]} ask="رتّب بترتيب الكتاب." win="بالظبط: نوعين، والأول جواه أربعة." lose="ابدأ بالتعريف، وبعده الأربعة: أمية، أحزاب، تعتيم، إحباط. والممارسة في الآخر." />`, 'العقبات'),
        page(html`
          <${H2}>أ) معوقات الإدراك والوعي</${H2}>
          <${Ans} id="w2a" items=${[['أهم عوامل التأخر', 'الأمية:', 'من مخلفات الاستعمار، منتشرة في المنطقة العربية، وتُبقي الأغلبية فاقدة للوعي السياسي بحقوقها وتابعة للأحزاب ومطاوعة للحكام.'], ['أصلها كويس، وبعدين انحرفت', 'الأحزاب والتحزب:', 'الأصل أنها تنشر الثقافة السياسية وتعلم قبول الاختلاف، لكنها انحرفت إلى حكم الزعيم الواحد وتزوير الانتخابات واحتكار المسئوليات.'], ['مين بيختار الخبر؟', 'التعتيم الإعلامي:', 'انتقاء الأخبار وتغليب البرامج الترفيهية، فلا يصل إلى المواطن إلا ما يحمل الرضا بالأوضاع القائمة.'], ['«مفيش فايدة»', 'الإحباط وفتور الحوافز:', 'الزهد في الحقوق وترك التصويت لاعتقاد المواطن أن النتائج مقررة سلفاً.']]} />
          <${Grow} />
          ${p('<b>مزايا الأحزاب نظرياً:</b> قبول الاختلاف، وأفكار منزهة عن الأهواء، ومدرسة للديمقراطية. وعنوان الكتاب «في <b>المنطقة العربية</b>» ومنها مصر، فالإجابة واحدة.')}`),
        page(html`
          <${H2}>ب) معوقات الممارسة</${H2}>
          <${Ans} id="w2b" items=${[['مواطن عارف حقه، والظروف منعته', 'التعريف:', 'عوامل موضوعية مسلطة على المواطن في الحياة العامة.'], ['حكم بقواعد غير عادية', 'أنظمة الاستثناء:', 'كالحكم العسكري والأحكام العرفية والطوارئ، وحكم الفرد بلا رقابة.'], ['فوق أوي وتحت أوي', 'اختلال البنية الاجتماعية:', 'التفاوت الكبير بين الطبقات.'], ['الشارع والموظف', 'اختلال الأمن وتسلط الإدارة.'], ['القاضي بيسمع كلام مين؟', 'تبعية القضاء للسلطة التنفيذية.']]} />
          ${p('ملخصات المحاضرات بتضيف: <b>تعذيب المواطنين في السجون</b>.')}
          <${Grow} />
          <${Hand}>اقفل الإجابة بالخلاصة: الممارسة لسه ناقصة رغم الدساتير والمواثيق</${Hand}>`),

        // 3: constitution
        page(html`
          <${Q} src="نهائي 2024/2025 (10 درجات) و2022/2023 مع مفهوم الحق" q="اشرح مبادئ الدستور المصري." />
          ${p('ابدأ بالتقسيم: <b>3 أبواب، وتحتها 3 و9 و8 مبادئ</b>. الأرقام من دستور 1971 كما في الكتاب.')}
          <${H2}>الباب الأول</${H2}>
          <${Ans} id="w3a" items=${[['المادة 3', 'الشعب مصدر السلطات (م 3):', 'السيادة للشعب وحده.'], ['المادة 5', 'الحرية السياسية وتعدد الأحزاب (م 5):', 'يقوم النظام السياسي على أساس تعدد الأحزاب.'], ['المادة 6', 'الحق في الجنسية المصرية (م 6):', 'الجنسية المصرية ينظمها القانون.']]} />
          <${Grow} />
          <${Hand}>مين بيحكم، وإزاي، ومين المواطن</${Hand}>`, 'مبادئ الدستور'),
        page(html`
          <${H2}>الباب الثاني: المقومات الأساسية للمجتمع</${H2}>
          <${Ans} id="w3b" items=${[['م 8: الكل يبدأ من نفس الخط', 'تكافؤ الفرص لجميع المواطنين (م 8).'], ['م 9 و10: البيت', 'حماية الأسرة والأمومة والطفولة ورعاية النشء (م 9 و10).'], ['م 11: هو وهي', 'المساواة بين الرجل والمرأة (م 11).'], ['م 13: الشغل', 'الحق في العمل ومنع السخرة (م 13).'], ['م 14: عند الحكومة', 'تولي الوظائف العامة (م 14).'], ['م 16 و17: خدمات وتأمين', 'الخدمات الثقافية والاجتماعية والصحية والتأمين الاجتماعي (م 16 و17).'], ['م 18 و20: المدرسة', 'مجانية التعليم وإلزاميته في المرحلة الأساسية (م 18 و20).'], ['م 23 و25: المرتب', 'عدالة توزيع الدخل القومي والحد الأدنى للأجور والقضاء على البطالة (م 23 و25).'], ['م 34 و36: الملك', 'صون الملكية الخاصة (م 34 و36).']]} />`),
        page(html`
          <${H2}>الباب الثالث: الحريات والحقوق والواجبات</${H2}>
          <${Ans} id="w3c" items=${[['م 40: كلنا زي بعض', 'المساواة وعدم التمييز أو التفرقة العنصرية (م 40).'], ['م 41: مفيش قبض من غير أمر', 'صون الحرية الشخصية (م 41).'], ['جوه الحبس', 'معاملة من تقيد حريته بما يحفظ كرامته ومنع تعذيبه.'], ['م 43: المعمل', 'منع التجارب الطبية أو العلمية على أي إنسان بغير رضائه الحر (م 43).'], ['م 44 و45: الباب والتليفون', 'حرمة المساكن والحياة الخاصة (م 44 و45).'], ['م 46: العبادة', 'حرية العقيدة وممارسة الشعائر الدينية (م 46).'], ['م 47 و48: الكلام والجرنال', 'حرية الرأي والتعبير والإعلام والنشر (م 47 و48).'], ['الباحث والفنان', 'حرية البحث العلمي والإبداع الأدبي والفني والثقافي.']]} />`),
        page(html`
          <${H2}>تمرين من عندنا: أنهي باب؟</${H2}>
          <${PickGame} id="bab" opts=${['الأول', 'الثاني', 'الثالث']} rows=${[['الجنسية', 0], ['مجانية التعليم', 1], ['حرمة المساكن', 2], ['تعدد الأحزاب', 0], ['منع السخرة', 1], ['حرية الرأي', 2], ['الملكية الخاصة', 1]]} ask="حط كل مبدأ في بابه." win="كده تقدر تقسّم الإجابة من غير ما تخلط." lose="الدولة في الأول، والمجتمع في الثاني، وأنت وحريتك في الثالث." />
          <${Grow} />
          <${Hand}>المساواة ليها موضعين: م 11 وم 40</${Hand}>`),

        // 4: foreign policy
        page(html`
          <${Q} src="نهائي 2025/2026 (15 درجة) و2023/2024 مع أنواع الدول" q="تعددت لجان حقوق الإنسان لسياسة مصر الخارجية. اشرح بالتفصيل السياسة الخارجية للدولة بشأن حقوق الإنسان." />
          ${p('الإجابة <b>3 أجزاء</b>: الثوابت، ثم الهيئات السبع، ثم أمثلة.')}
          <${H2}>أ) الثوابت</${H2}>
          <${Ans} id="w4a" items=${[['الجملة الافتتاحية', 'الاحترام المتبادل والجنوح للسلام وإعلاء قواعد القانون الدولي.'], ['شرق وغرب', 'الحفاظ على المصالح الوطنية مع التوازن والتنوع في العلاقات.'], ['المحيط العربي والإقليمي والدولي', 'تعزيز السلام والاستقرار.'], ['شئون الغير', 'عدم التدخل في الشئون الداخلية للدول.'], ['منظمات وإرهاب ولاجئين', 'دعم المنظمات الدولية ومواجهة الإرهاب والهجرة غير الشرعية ودعم اللاجئين.']]} />`, 'السياسة الخارجية'),
        page(html`
          <${H2}>ب) سبع هيئات تراقب الاتفاقيات</${H2}>
          <${Ans} id="w4b" items=${[['العهد المدني والسياسي', 'اللجنة المعنية بحقوق الإنسان.'], ['العهد التاني', 'لجنة الحقوق الاقتصادية والاجتماعية والثقافية.'], ['الصغيرين', 'لجنة حقوق الطفل.'], ['23 خبيراً', 'لجنة القضاء على التمييز ضد المرأة.'], ['اتفاقية 1984', 'لجنة مناهضة التعذيب.'], ['أول هيئة بمعاهدة', 'لجنة القضاء على التمييز العنصري.'], ['نفاذ يوليو 2003', 'لجنة العمال المهاجرين.']]} />
          <${Box} kind="watch">${p('ملخص بيكتبها «ست هيئات». الكتاب بيقول <b>سبع</b> (ص 87).')}</${Box}>
          <${Grow} />
          <${Hand}>عهدين، وفئتين: طفل ومرأة، وتعذيب، وعنصرية، وعمال</${Hand}>`),
        page(html`
          <${H2}>ج) أمثلة تطبيقية</${H2}>
          <${Ans} id="w4c" items=${[['3 مناصب دولية', 'العضويات والرئاسات:', 'مجلس الأمن 2016 و2017، ومجلس حقوق الإنسان في يناير 2017، ورئاسة الاتحاد الأفريقي 2019.'], ['القضية الأقدم', 'فلسطين:', 'دعم الحقوق المشروعة للشعب الفلسطيني وإعادة إعمار غزة.'], ['الجيران', 'ليبيا والسودان ولبنان واليمن:', 'العمل على حل الأزمة الليبية، ومساعدة السودان ولبنان واليمن.'], ['الضيوف', 'اللاجئون:', 'استضافة ملايين المهاجرين واللاجئين.']]} />
          <${Grow} />
          ${say('dev', 'أكتب كل الزيارات والقمم؟')}
          ${say('lens', 'لأ. ماجاش سؤال موضوعي عن تواريخها في النهائيات الأربعة. الثوابت واللجان الأول.', true)}`),

        // 5: the concept of right
        page(html`
          <${Q} src="نهائي 2024/2025 (10 درجات) و2022/2023 مع مبادئ الدستور" q="عرف مفهوم وفلسفة الحق." />
          <${Ans} id="w5a" items=${[['كلمة «الحق» في اللغات', 'لا يوجد معنى واحد محدد:', 'في العربية الصدق والحقيقة والصواب والأمانة والطريق المستقيم، وفي الإنجليزية ما هو صحيح أو صائب أو مشروع، وفي اللاتينية الحق أو القانون.'], ['المشترك بين كل التعريفات', 'العنصر المشترك:', 'قدرة أو مكنة أو مساحة من الحرية متروكة لصاحب الحق يستخدمها كيفما يشاء، وهو مطلب واجب الوفاء به.'], ['الدرع', 'البعد الأول:', 'نوع من الحصانة للفرد في علاقته بالآخرين وبالمجتمع.'], ['المساحة', 'البعد الثاني:', 'هامش من الحرية متروك لصاحبه على أسس مقبولة أخلاقياً.'], ['الميزة', 'البعد الثالث:', 'امتياز بسبب انتمائه إلى جماعة إنسانية تقبل هذا الحق.']]} />`, 'مفهوم الحق'),
        page(html`
          <${H2}>المقومات الأربعة للحق</${H2}>
          <${Ans} id="w5b" items=${[['لازم تكون قادر فعلاً؟', 'قدرة أو مكنة', 'يدعيها الفرد استناداً إلى أسس قانونية أو أخلاقية، ولا يشترط أن تتوافر القدرة الفعلية.'], ['مثال السيارة: تشتري وترفض تبيع', 'مرادف لحرية التصرف:', 'صورة إيجابية (شراء سيارة)، وصورة سلبية (رفض بيعها).'], ['سور حواليك', 'ليس مطلقاً من كل قيد:', 'يقيده عدم المساس بحقوق الآخرين، ويثبت للفرد داخل جماعة لا لفرد منعزل.'], ['على مين؟ وبموافقة مين؟', 'سلطة مخولة', 'لصاحب الحق على الأشياء أو الأشخاص بقبول المجتمع، مباشرة أو غير مباشرة.']]} />
          <${Grow} />
          <${Box} kind="watch">${p('سؤال «مفهوم الحق بالتفصيل» محتاج التلات أجزاء: المعنى، والأبعاد، والمقومات.')}</${Box}>`),

        // 6: human rights and the foundations
        page(html`
          <${Q} src="نهائي 2024/2025 (10 درجات)، والأسس جت برضه في 2022/2023" q="عرف مفهوم حقوق الإنسان، موضحاً الأسس الفلسفية والنظرية." />
          ${p('الأول التعريفات. كمّل الناقص، كل ضغطة بتغيّر الكلمة:')}
          <${Blanks} id="b6" parts=${['<b>بكتيه:</b> ذلك الجزء الخاص من القانون ', [['المدني', 'الدولي', 'الجنائي'], 1], ' الذي شكله الإحساس ', [['بالإنسانية', 'بالقوة', 'بالوطنية'], 0], ' والذي يستهدف ', [['احترام', 'عقاب', 'حماية'], 2], ' الفرد الإنساني.<br/><b>سن لارج:</b> مجموعة القواعد الدولية المكتوبة أو ', [['العرفية', 'الدينية', 'الجنائية'], 0], ' التي تؤكد ', [['حماية', 'احترام'], 1], ' الإنسان الفرد ', [['وازدهاره', 'وعقابه'], 0], '.']} />
          <${Grow} />
          ${p('وتعريف وثائق <b>الأمم المتحدة</b> يقوّي الإجابة: «الحقوق المتأصلة في طبيعتنا والتي لا يتسنى بدونها أن نعيش عيشة البشر».')}`, 'المفهوم والأسس'),
        page(html`
          <${H2}>وبعدها الأسس</${H2}>
          <${Ans} id="w6" items=${[['قبل أي فيلسوف', 'الأساس النظري:', 'قيمة الإنسان ذاته، فهو خليفة الله في الكون ومحور كل الأنظمة.'], ['«الجمهورية» و«القوانين»', 'أفلاطون (العصر الروماني في تقسيم المحاضرات):', 'الدولة ضرورة، ومسئولة عن رفاهية الشعب عن طريق القوانين.'], ['سنة 533م', 'جستنيان (العصور الوسطى):', 'مدونة فيها القانون المدني وقانون الشعوب والقانون الطبيعي.'], ['أبو القانون الدولي العام', 'جروسيوس:', '«قانون الحرب والسلام»، وانتقد لأنه أجاز الاستعباد والاسترقاق.'], ['«الحكومة المدنية»', 'جون لوك:', 'حقوق طبيعية تستمد قوتها من القانون الطبيعي.'], ['«العقد الاجتماعي»', 'روسو (العصر الحديث):', 'المساواة بين البشر عن طريق إبرام العقد الاجتماعي.']]} />`),

        // 7: mechanisms
        page(html`
          <${Q} src="نهائي 2022/2023، مع الأسس الفلسفية في سؤال واحد (10 درجات)" q="اشرح آليات حقوق الإنسان." />
          <${Def}>${T('هي ما وضعه المجتمع الدولي إلى جانب الاتفاقيات الرئيسية. الإعلانات والمبادئ والتوصيات <b>غير ملزمة</b> ولها قوة معنوية، والعهود والبروتوكولات والاتفاقيات <b>ملزمة</b> للدول التي تنضم إليها.')}</${Def}>
          <${Ans} id="w7a" items=${[['شعب يقرر لنفسه', 'حق تقرير المصير.'], ['أهل الأرض، والعدد القليل', 'حقوق الشعوب الأصلية والأقليات.'], ['أجر وتعليم وعمل', 'منع التمييز.'], ['اتفاقية التمييز ضد...', 'حقوق المرأة.'], ['حظر أسوأ أشكال العمل', 'حقوق الطفل.']]} />`, 'الآليات'),
        page(html`
          <${H2}>كمّل: من 6 إلى 15</${H2}>
          <${Ans} id="w7b" from=${6} items=${[['سن كبير', 'حقوق كبار السن.'], ['تكافؤ الفرص ليهم', 'حقوق الأشخاص المعوقين.'], ['في السجن', 'حماية المحتجزين والسجناء ومنع التعذيب.'], ['تقدم', 'الرفاهية والتقدم والإنماء في الميدان الاجتماعي.'], ['مبادئ باريس', 'تعزيز حقوق الإنسان بمؤسسات وطنية.'], ['بالرضا', 'الزواج بالرضا وبحد أدنى للسن.'], ['دكتور', 'الحق في الصحة.'], ['شغل', 'الحق في العمل وفي شروط استخدام منصفة.'], ['نقابة', 'حرية الاشتراك في النقابات.'], ['استعباد', 'منع الرق والسخرة.']]} />
          <${Grow} />
          ${p('وبعدهم: حماية ضحايا الحرب (بروتوكولا اتفاقيات جنيف).')}`),

        // 8: states
        page(html`
          <${Q} src="نهائي 2023/2024 (مع السياسة الخارجية: 10 درجات)" q="عرف الدولة الرأسمالية والدولة الديمقراطية." />
          <${Ans} id="w8" items=${[['أساسها التملك', 'الدولة الرأسمالية:', 'هي الدولة التي تأخذ بالفلسفة الرأسمالية التي تجعل من حرية الفرد في التملك والعمل الحر أساساً لها.'], ['اتغير فيها إيه؟', 'تطورها:', 'أبقت على جوهر المذهب الفردي، إلا أنها أصبحت تتدخل في أوجه النشاط التي كانت حكراً على المبادرة الفردية.'], ['أساسها المشاركة', 'الدولة الديمقراطية:', 'هي التي تقوم على مشاركة أوسع للجماهير والمواطنين في عملية صنع القرارات والحكم.'], ['أحزاب كتير', 'الديمقراطية التعددية:', 'تقوم على تعدد الأحزاب والقوى السياسية، وهي الأساس اللازم لاحترام حقوق الإنسان.']]} />
          <${Grow} />
          ${p('وفي ورقة المراجعة معاهم <b>الاشتراكية</b>: ألغت الملكية الخاصة وقامت على الملكية الجماعية.')}`, 'أنواع الدول'),
        page(html`
          <${H2}>لما السؤال يبقى سؤالين</${H2}>
          ${p('نهائيات 2022/2023 و2023/2024: كل سؤال مقالي فيه <b>موضوعين</b> على 10 درجات.')}
          <${TB} cols="1fr 1fr" head=${true} rows=${[['الجزء الأول', 'الجزء الثاني'], ['الخصائص والملامح', 'العقبات'], ['الرأسمالية والديمقراطية', 'السياسة الخارجية'], ['مفهوم الحق', 'مبادئ الدستور'], ['الأسس الفلسفية', 'الآليات']]} />
          <${Box} kind="watch">${p('اللي يكتب صفحتين في الأول وينسى التاني بيضيّع نصيب جزء كامل. اكتب <b>العنوانين الاتنين</b> قبل ما تبدأ.')}</${Box}>
          ${say('clock', 'اقسم وقت السؤال على اتنين. العناوين كلها الأول، والشرح بعدها. (نصيحة من عندنا.)')}`, 'السؤال المركب'),

        // revision-sheet questions
        page(html`
          <${H2}>من ورقة المراجعة: لسه ماجاش مقالي</${H2}>
          ${p('الأسئلة دي في ورقة المراجعة، وماجتش مقالي في النهائيات الأربعة. حضّرها.')}
          <${Q} src="ورقة المراجعة" q="اشرح الحقوق السياسية." />
          <${Ans} id="w9" items=${[['بصفته إيه؟', 'التعريف:', 'تثبت للفرد بصفته عضواً في جماعة سياسية معينة، ليشارك في إدارة شئون المجتمع الذي يرتبط به برابطة الجنسية. ولا تثبت للأجانب.'], ['اتنين', 'السمتان:', 'لا تقرر لإشباع مصلحة شخصية، وهي حقوق وأحياناً واجبات.'], ['سن وشرف', 'الشروط:', 'السن، وعدم ارتكاب جرائم مخلة بالشرف.'], ['صندوق وحزب', 'الأمثلة:', 'الانتخاب، والترشح، وتعدد الأحزاب، ومخاطبة السلطات العامة.']]} />`, 'ورقة المراجعة'),
        page(html`
          <${Q} src="ورقة المراجعة" q="اشرح الحقوق الاقتصادية والاجتماعية." />
          <${Ans} id="w10" items=${[['أنهي جيل؟', 'حقوق الجيل الثاني:', 'لا يكفي لها إصدار القوانين، بل لا بد من العمل الإيجابي.'], ['معيشة وصحة ودخل وسكن', 'الحياة الكريمة:', 'مستوى معيشي لائق وحماية صحية ودخل مناسب وسكن آدمي.'], ['أصل واحد', 'المساواة:', 'لا فرق بسبب الجنس أو اللون أو العقيدة.'], ['مولود بيها', 'الحرية:', 'حالة فطرية يولد عليها البشر، وفي مقدمتها الحرية الدينية.'], ['القانون فوق مين؟', 'العدل:', 'سيادة القانون فوق الجميع.'], ['واجب مش بس حق', 'المشاركة السياسية:', 'واجب المواطن في المشاركة في تسيير شئون جماعته.']]} />
          <${Grow} />
          <${Hand}>خمسة: كرامة، مساواة، حرية، عدل، مشاركة</${Hand}>`),
        page(html`
          <${Q} src="ورقة المراجعة" q="ما أهمية الإعلان العالمي؟ وما أهمية دراسة حقوق الإنسان؟" />
          <${Ans} id="w11" items=${[['بنوصل له كلنا', 'مثل أعلى مشترك', 'تبلغه كافة الشعوب، ومحك يقاس به احترام المعايير الدولية.'], ['بيلهم مين؟', 'مصدر يلهم الجهود', 'الوطنية والإقليمية والدولية.'], ['طلع منه إيه؟', 'الفلسفة الأساسية', 'لعدد واسع من الصكوك الملزمة قانوناً.']]} />
          <${H2}>دراسة حقوق الإنسان</${H2}>
          <${Ans} id="w12" items=${[['عصر 1', 'عصر الحريات.'], ['عصر 2', 'عصر المجتمع الديمقراطي.'], ['عصر 3', 'عصر العلم والمعرفة.']]} />`),

        /* ── showdowns ── */
        page(html`
          <${Fireside} sub="المبدأ الدستوري قصاد الآلية الدولية" />
          <${Chat} names=${['المبدأ', 'الآلية']} lines=${[[0, 'أنا ليّ <b>رقم مادة</b> في دستور بلدي.'], [1, 'وأنا ليّ <b>وثيقة</b> كتبها المجتمع الدولي.'], [0, 'مجانية التعليم، والجنسية، والوظائف العامة، والشعائر: كلهم عندي.'], [1, 'تقرير المصير، والأقليات، وكبار السن، والمعوقون: عندي أنا.'], [0, 'طيب والمرأة والطفل؟'], [1, 'مشتركين: «<b>حقوق</b> المرأة» وثيقة عندي، و«المساواة بين الرجل والمرأة» مادة 11 عندك.']]} />
`, 'مواجهات'),
        page(html`
          <${H2}>التصنيف الكبير: المادة كلها</${H2}>
          <${Box} kind="pencil">${p('<b>آ</b> آلية، <b>م</b> مبدأ دستوري، <b>خ</b> سياسة خارجية، <b>ع</b> عقبة.')}
          <${Sort} id="big" bins=${[['آ', 'آلية'], ['م', 'مبدأ'], ['خ', 'خارجية'], ['ع', 'عقبة']]} items=${[['تقرير المصير', 0], ['الجنسية', 1], ['الجنوح للسلام', 2], ['الأمية', 3], ['كبار السن', 0], ['التحزب', 3], ['الحقوق الفكرية', 1], ['حقوق الأقليات', 0]]} /></${Box}>`),
        page(html`
          <${Interview} title="مين بيحاسب مين؟" sub="لقاء بين لجنة ومحكمة، وإحنا كاتبين الحوار" lines=${[['المذيع', 'بتحاسبوا مين؟'], ['اللجنة', 'أنا بفحص تقارير <b>الدول</b> الأطراف، وأنظر بلاغات الأفراد لو الدولة قبلت.'], ['المحكمة', 'وأنا بحاكم <b>الأشخاص الطبيعيين فقط</b>، فوق 18 سنة، ومهما كان المنصب.'], ['المذيع', 'وإمتى دوركم؟'], ['اللجنة', 'بعد <b>استنفاد</b> سبل الانتصاف المحلية.'], ['المحكمة', 'وأنا <b>مكملة</b>: الاختصاص الأولي للقضاء الداخلي.'], ['المذيع', 'ومكانكم؟'], ['المحكمة', 'لاهاي، وهيئة دائمة ومستقلة.'], ['اللجنة', 'أنا الهيئة التابعة للعهد المدني والسياسي، و18 عضواً.']]} />
          <${Grow} />
          <${Hand}>الدولة قدام اللجنة، والشخص قدام المحكمة</${Hand}>`),
        page(html`
          <${H2}>من أنا؟ من المادة كلها</${H2}>
          <${Cases} id="who" items=${[['نشرت مدونة سنة 533م، فيها ثلاثة نماذج من القانون.', ['أفلاطون', 'جستنيان', 'جروسيوس', 'روسو'], 1, 'المدني، وقانون الشعوب، والطبيعي. وعصره في الامتحان: العصور الوسطى.'], ['ديباجة و30 مادة، ولست ملزماً قانوناً.', ['ميثاق الأمم المتحدة', 'العهد المدني', 'الإعلان العالمي', 'نظام روما'], 2, 'الإعلان العالمي، 10 ديسمبر 1948. قوته معنوية.'], ['أنا المادة 13 في دستور 1971.', ['العمل ومنع السخرة', 'مجانية التعليم', 'الجنسية', 'حرية الرأي'], 0, 'العمل حق وواجب وشرف تكفله الدولة.'], ['حصانة، وهامش حرية، وامتياز.', ['الديمقراطية', 'فلسفة الحق', 'الشرعة الدولية', 'التكامل'], 1, 'الأبعاد الثلاثة للحق، من المحاضرة 5.'], ['عددنا 23، وأغلبنا نساء.', ['لجنة الطفل', 'لجنة التعذيب', 'لجنة العنصرية', 'لجنة المرأة'], 3, 'لجنة القضاء على التمييز ضد المرأة.'], ['أختار لك الأخبار، وأغلّب الترفيه.', ['الأمية', 'الإحباط', 'التعتيم الإعلامي', 'التحزب'], 2, 'معوق إدراك ووعي، وجه في نهائي 2023/2024.']]} />`),

        /* ── the exam corner ── */
        exam(mq('x1', /^حقوق الأقليات من:/), mq('x2', /الأحزاب والتحزب من السياسات/), 'ركن الامتحان'),
        exam(mq('x3', /مجانية التعليم تعتبر من/), mq('x4', /الأمية من العقبات/)),
        exam(mq('x5', /سن لارج/), mq('x6', /الحق في الجنسية المصرية من آليات/)),
        exam(mq('x7', /الإمبراطور جستنيان .*(?=العصور الوسطى)/), mq('x8', /الحق في المشاركة السياسية من الحقوق الشخصية/)),
        exam(mq('x9', /الشعب مصدر السلطات من/), mq('x10', /صون الحقوق الفكرية/)),
        exam(mq('x11', /^حق تقرير المصير من:/), mq('x12', /حرية العقيدة وإقامة الشعائر الدينية من آليات/)),
        page(html`
          <${Box} kind="exam" title="من الميدتيرم: أوسع من الكتاب ‡">${mq('x13', /استنفاد طرق الانتصاف القضائية/)}<${Gap} h=${10} />${mq('x14', /تملك اللجان التعاهدية/)}</${Box}>`),
        page(html`<${Box} kind="exam" title="أسئلة تدريب">${pq('x15', /تنشأ بموجب معاهدة دولية لحقوق الإنسان/)}<${Gap} h=${12} />${pq('x16', /محكمة رواندا سنة 1994/)}</${Box}>`),

        /* ── exam day ── */
        page(html`
          <${H2}>خطة الـ 120 دقيقة</${H2}>
          <${TB} cols="70px 1fr" head=${true} rows=${[['الدقايق', 'تعمل إيه'], ['10', 'اقرا الورقة كلها، واكتب عناوين المقالي على جنب'], ['25', 'الموضوعي كله: أول إجابة بعد ما تقرا الجملة لآخرها'], ['75', 'المقالي: 4 أسئلة يعني حوالي 18 دقيقة للسؤال، وسؤالين يعني حوالي 37'], ['10', 'راجع: كل سؤال مركب، جزئيه الاتنين موجودين؟']]} />
          ${p('الخطة من عندنا، ومبنية على ورق النهائيات: ساعتين و60 درجة.')}
          <${Box} kind="watch" title="قبل ما تسلّم">
            <${OL} items=${['<b>من آليات</b> ولا <b>من مبادئ</b>؟ راجع الكلمة.', 'أرقام المواد من دستور <b>1971</b>، إلا لو السؤال قال الحالي ‡.', 'اللجان <b>سبع</b>، والمبادئ <b>عشرين</b>، والخصائص <b>سبع</b>.', 'أفلاطون <b>روماني</b> في الامتحان.']} /></${Box}>`, 'يوم الامتحان'),

        page(html`
          <${Bullets} items=${['<b>حقوق الإنسان:</b> الحق الثابت لكل فرد بصفته الإنسانية. بكتيه: جزء من القانون الدولي. سن لارج: قواعد مكتوبة أو عرفية.', '<b>العصور:</b> أفلاطون الروماني، وجستنيان الوسطى، وروسو الحديث.', '<b>مدنية = شخصية = فردية:</b> اسم، وأمن، وانتقال، وفكر، واعتقاد، وخصوصية، وشرف.', '<b>سياسية:</b> انتخاب، وترشح، وأحزاب. <b>اقتصادية:</b> الحياة الكريمة والعدل.', '<b>آليات:</b> تقرير المصير، والأقليات، والشعوب الأصلية، وكبار السن، والمعوقون.', '<b>مبادئ الدستور:</b> 3 و9 و8. مجانية التعليم، والجنسية، والوظائف، والشعائر، والحقوق الفكرية.']} />
          <${Grow} />
          <${Hand}>لو قريت صفحتين بس، يبقوا دول</${Hand}>`, 'الخلاصة'),
        page(html`
          <${Bullets} items=${['<b>الحق:</b> حصانة، وهامش حرية، وامتياز. ومقوماته أربعة.', '<b>الخصائص السبع</b> عناوين، <b>والملامح الستة</b> شرح وأمثلة.', '<b>السياسة الخارجية:</b> الثوابت، ثم الهيئات السبع، ثم الأمثلة.', '<b>العقبات:</b> إدراك (أمية، وأحزاب، وتعتيم، وإحباط)، وممارسة (استثناء، وطبقات، وأمن وإدارة، وقضاء تابع).', '<b>الشكوى الفردية:</b> الدولة قبلت الاختصاص، والسبل المحلية استنفدت.', '<b>لا يعلق أبداً:</b> الحياة، والتعذيب، والرق، والعقيدة، والاعتراف القانوني.', '<b>المحكمة الجنائية:</b> لاهاي، وأشخاص طبيعيون، وأربع جرائم، ومن يوليو 2002.', '<b>الدستور الحالي ‡:</b> 75 إخطار، و87 ناخبين، و102 ربع المقاعد، و192 الدستورية العليا.']} />`),

        Object.assign(page(html`
          <div className="hf-end">
            <${H1}>خلّصت المادة كلها!</${H1}>
            <${Talk} who="scales">${T('دلوقتي كل حق عندك له مكان. جرّب نفسك زي الامتحان.')}</${Talk}>
            <div className="hf-row" style=${{ justifyContent: 'center' }}>
              <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: ALL, mock: 40, t: Date.now() } }}>نهائي تجريبي بالوقت</${Go}>
              <${Go} to=${{ mode: 'quiz', quizPreset: { lecs: ALL, only: 'prof', t: Date.now() } }}>أسئلة الدكاترة</${Go}>
            </div>
            <div className="hf-row" style=${{ justifyContent: 'center' }}>
              <${Go} to=${{ mode: 'read', lec: 'fin', anchor: null }}>ملخص النهائي</${Go}>
              <${Go} to=${{ mode: 'papers' }}>الامتحانات السابقة</${Go}>
            </div>
          </div>`, 'النهاية'), { center: true })
      ];
    }
  };
})();
