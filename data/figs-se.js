// Visuals for the Software Engineering notes (names 'se-…'), built on figs.js (window.FIGKIT).
// Every label and caption comes from the course material and the site's notes. build.mjs copies this file to data/; app.js loads it on demand.
(function(){ if (!document.getElementById('fse-accent')) { const s = document.createElement('style'); s.id = 'fse-accent'; s.textContent = '[data-fig^="se-"]{ --fig-k: var(--k-fp); --fig-s: var(--s-fp); }'; document.head.appendChild(s); } })();
/* ── part L1 ── */
/* ── part L1 ── */
// Software Engineering visuals, Lecture 1 (introduction). Everything comes from the lecture's notes; our own examples say so.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar } = window.FIGKIT;
  const CSS = `
.sev1-w{ max-width:440px; margin:0 auto; color:var(--ink); font-size:.84rem; line-height:1.32; }
.sev1-w p{ margin:0; }
.sev1-tabs{ display:grid; gap:5px; margin-bottom:8px; }
.sev1-tabs button{ font:700 .8rem/1.2 var(--body); min-height:34px; padding:4px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.sev1-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.sev1-g{ display:grid; gap:6px; align-items:stretch; }
.sev1-bx{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:5px 6px; text-align:center; min-width:0; overflow-wrap:break-word; transition:background .35s, border-color .35s; }
.sev1-bx b{ display:block; } .sev1-bx small{ display:block; font-size:.76rem; line-height:1.3; color:var(--graphite); }
.sev1-bx.sev1-on{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 17%, var(--paper)); box-shadow:0 0 0 1px var(--fig-k); }
.sev1-bx.sev1-ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 14%, var(--paper)); box-shadow:0 0 0 1px var(--ok); }
.sev1-bx.sev1-bad{ border-color:var(--pen); background:color-mix(in srgb, var(--pen) 11%, var(--paper)); box-shadow:0 0 0 1px var(--pen); }
.sev1-bx.sev1-dash{ border-style:dashed; color:var(--graphite); }
.sev1-dn{ text-align:center; line-height:1; padding:3px 0; font-size:.8rem; color:var(--graphite); } .sev1-dn.sev1-on{ color:var(--fig-k); font-weight:800; } .sev1-dn.sev1-bad{ color:var(--pen); font-weight:800; }
.sev1-say{ min-height:34px; display:grid; place-items:center; text-align:center; font-weight:700; margin-top:7px !important; }
.sev1-say.sev1-k{ color:var(--fig-k); } .sev1-say.sev1-bad{ color:var(--pen); } .sev1-say.sev1-ok{ color:var(--ok); }
.sev1-mid{ display:grid; place-items:center; }
.sev1-track{ height:16px; border-radius:5px; background:var(--paper); border:1px solid var(--line); overflow:hidden; } .sev1-track i{ display:block; height:100%; background:var(--fig-k); transition:width .5s; } .sev1-track.sev1-hot i{ background:var(--pen); }
.sev1-svg{ display:block; width:100%; height:auto; max-width:340px !important; margin:0 auto; } .sev1-svg text{ fill:var(--ink); font:700 15px var(--body); }
.sev1-chips{ display:flex; flex-wrap:wrap; gap:4px; justify-content:center; }
.sev1-chips > span{ font-size:.75rem; line-height:1.25; padding:2px 6px; border-radius:7px; border:1px solid var(--line); background:var(--paper); color:var(--ink); } .sev1-chips > span.sev1-hit{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 20%, var(--paper)); font-weight:800; }
.sev1-bits{ display:grid; grid-template-columns:repeat(16, 1fr); gap:1px; } .sev1-bits span{ font:700 .76rem/1.7 var(--mono); text-align:center; border:1px solid var(--line); border-radius:3px; background:var(--paper); min-width:0; }
.sev1-bits span.sev1-one{ background:var(--fig-s); border-color:transparent; color:#fff; } .sev1-bits span.sev1-lost{ background:var(--pen); border-color:transparent; color:var(--paper); }
@media (prefers-reduced-motion: reduce){ .sev1-bx, .sev1-track i{ transition:none; } }
`;
  if (!document.getElementById('sev1-css')) { const s = document.createElement('style'); s.id = 'sev1-css'; s.textContent = CSS; document.head.appendChild(s); }
  // a box with a state: '' plain, 'on' active, 'ok' good, 'bad' wrong, 'dash' not there yet
  const Bx = ({ s, children, st }) => html`<div className=${'sev1-bx' + (s ? ' sev1-' + s : '')} style=${st || null}>${children}</div>`;
  const G = ({ c, children, gap }) => html`<div className="sev1-g" style=${{ gridTemplateColumns: c, gap: gap || null }}>${children}</div>`;
  const Dn = ({ s, children }) => html`<div className=${'sev1-dn' + (s ? ' sev1-' + s : '')}>${children || '↓'}</div>`;
  const Say = ({ s, children }) => html`<p className=${'sev1-say' + (s ? ' sev1-' + s : '')}>${children}</p>`;
  const Tabs = ({ items, v, set, cols }) => html`<div className="sev1-tabs" style=${{ gridTemplateColumns: `repeat(${cols || items.length}, minmax(0,1fr))` }}>${items.map((x, j) => html`<button key=${j} aria-pressed=${String(v === j)} onClick=${() => set(j)}>${x}</button>`)}</div>`;
  const Fg = ({ ar, steps, i, ctl, children }) => html`<figure className="fig"><div className="fig-stage"><div className="sev1-w" dir="ltr">${children}</div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  // a visual whose tabs restart the steps
  const Tabbed = (Run, names, cols) => function TabbedFig({ ar }) {
    const [k, setK] = useState(0);
    return html`<${Run} key=${k} ar=${ar} k=${k} tabs=${html`<${Tabs} items=${names} v=${k} set=${setK} cols=${cols} />`} />`;
  };


  /* ── section 1: the two techniques; the crossing links are counted by the code ── */
  const LEVEL = [['Level 1: what the student needs', 'code, name, seats'], ['Level 2: the rules', 'seats left > 0, prerequisite passed'], ['Level 3: the storage', 'table, columns, index']];
  function AbsRun({ ar, tabs }) {
    const steps = [
      { en: '<b>Abstraction:</b> keep what matters for this purpose, omit the rest.', ar: 'الـ <b>abstraction</b>: سيب اللي يخص الهدف وشيل الباقي.' },
      { en: 'The simple problem is solved. Now take the details of the <b>next lower level</b>.', ar: 'المشكلة البسيطة اتحلت. دلوقتي تفاصيل <b>المستوى اللي تحته</b>.' },
      { en: 'And the next. Details were <b>postponed</b>, not deleted. (Example: ours.)', ar: 'وبعده اللي تحته. التفاصيل <b>اتأجلت</b> ومتمسحتش. (المثال من عندنا.)' }];
    const [i, ctl] = useSteps(3, 4200);
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>${tabs}
      <${G} c="1fr">${LEVEL.map(([a, b], j) => html`<${Bx} key=${j} s=${j === i ? 'on' : j < i ? 'ok' : 'dash'}><small>${a}</small><b>${j <= i ? b : 'omitted for now'}</b></${Bx}>`)}</${G}>
      <${Say} s="k">A course in the registration system</${Say}></${Fg}>`;
  }
  const FN = ['password', 'session', 'course list', 'seat count', 'add course', 'drop course', 'fee', 'receipt'];
  const LINK = [[0, 1], [2, 3], [4, 5], [6, 7], [1, 4], [3, 4], [4, 6]];
  const BAD = [[0, 2], [1, 6], [3, 5], [4, 7]], GOOD = [[0, 1], [2, 3], [4, 5], [6, 7]];
  const crossing = cut => LINK.filter(([a, b]) => cut.findIndex(p => p.includes(a)) !== cut.findIndex(p => p.includes(b)));
  function DecRun({ ar, tabs }) {
    const cb = crossing(BAD).length, cg = crossing(GOOD).length, all = LINK.length;
    const steps = [
      { en: `One big program: 8 functions, ${all} links between them. (Example: ours.)`, ar: `برنامج واحد كبير: 8 وظايف وبينهم ${all} روابط. (المثال من عندنا.)` },
      { en: `<b>A bad cut:</b> ${cb} of ${all} links cross. No part can be solved alone.`, ar: `<b>تقسيم وحش</b>: ${cb} من ${all} روابط بتعدي بين الأجزاء. ومفيش جزء يتحل لوحده.` },
      { en: `<b>An effective cut:</b> only ${cg} links cross. It <b>minimizes interactions</b>.`, ar: `<b>تقسيم شاطر</b>: ${cg} روابط بس بتعدي. يعني <b>أقل تعامل</b> بين الأجزاء.` },
      { en: 'Solve each part alone, then <b>combine</b> the solutions.', ar: 'حل كل جزء لوحده، وبعدها <b>جمّع</b> الحلول.' }];
    const [i, ctl] = useSteps(4, 4600), cut = i === 1 ? BAD : GOOD, nm = i === 1 ? ['Part A', 'Part B', 'Part C', 'Part D'] : ['Login', 'Courses', 'Registration', 'Payment'];
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>${tabs}<div style=${{ minHeight: '136px' }}>
      ${i === 0 ? html`<${Bx} s="bad"><b>One program</b><${G} c="1fr 1fr" gap="3px">${FN.map(f => html`<span key=${f}>${f}</span>`)}</${G}></${Bx}>`
        : html`<${G} c="1fr 1fr">${cut.map((p, j) => html`<${Bx} key=${j} s=${i === 1 ? 'bad' : i === 3 ? 'ok' : 'on'}><b>${nm[j]}${i === 3 ? ' ✓' : ''}</b>${p.map(f => html`<div key=${f}>${FN[f]}</div>`)}</${Bx}>`)}</${G}>`}</div>
      <${Say} s=${i < 2 ? 'bad' : 'ok'}>${i === 0 ? 'Everything depends on everything' : i === 3 ? 'Combined: the whole system' : `Crossing links: ${crossing(cut).length} of ${all}`}</${Say}></${Fg}>`;
  }
  const Cut = Tabbed(({ ar, k, tabs }) => k ? html`<${DecRun} ar=${ar} tabs=${tabs} />` : html`<${AbsRun} ar=${ar} tabs=${tabs} />`, ['Abstraction', 'Decomposition']);

  /* ── section 2: test an exam choice against the five challenges ── */
  const FIVE = ['Large software', 'Scalability', 'Cost', 'Dynamic nature', 'Quality management'];
  const CHOICE = [
    ['Scalability', 1, 'Without engineering, scaling the software is harder than <b>recreating</b> it.', 'من غير هندسة، تكبير السوفتوير أصعب من إنك <b>تعمله من الأول</b>.'],
    ['Small software', 0, 'The slide says <b>large</b>. Small programs might not need these principles.', 'السلايد كاتبة <b>large</b>. البرنامج الصغير ممكن يمشي من غيرها.'],
    ['Static nature', 3, 'The slide says <b>dynamic</b>: software constantly evolves with user environments.', 'السلايد كاتبة <b>dynamic</b>: السوفتوير بيتغير دايمًا مع بيئة المستخدم.'],
    ['Cost', 2, 'Hardware became cheaper; software stays <b>expensive</b> without proper processes.', 'الـ hardware رخص، والسوفتوير لسه <b>غالي</b> من غير طريقة مظبوطة.'],
    ['Large software', 0, 'A house needs more than bricks. Big projects need a <b>scientific process</b>.', 'البيت محتاج أكتر من طوب. والمشروع الكبير محتاج <b>طريقة علمية</b>.'],
    ['Quality', 4, 'A structured process ensures a <b>better and higher-quality</b> product.', 'الطريقة المنظمة بتضمن منتج <b>جودته أعلى</b>.']];
  function Essential({ ar }) {
    const [k, setK] = useState(0), [c, row, en, a] = CHOICE[k], trap = /^S(mall|tatic)/.test(c);
    return html`<figure className="fig"><div className="fig-stage"><div className="sev1-w" dir="ltr">
      <${Tabs} items=${CHOICE.map(x => x[0])} v=${k} set=${setK} cols=${3} />
      <${G} c="1fr 1fr" gap="5px">${FIVE.map((f, j) => html`<${Bx} key=${j} s=${j === row ? (trap ? 'bad' : 'ok') : ''}><b>${f}</b></${Bx}>`)}</${G}>
      <${Say} s=${trap ? 'bad' : 'ok'}>${c}: ${trap ? 'the opposite, wrong choice' : 'on the list ✓'}</${Say}></div></div><${Cap} en=${en} ar=${a} showAr=${ar} /></figure>`;
  }

  /* ── section 3: a wide number into 16 bits; everything is computed ── */
  const OV = [12000, 32767, 32768, 50000], MAX16 = Math.pow(2, 15) - 1;
  const low16 = v => { const u = v % 65536; return u > MAX16 ? u - 65536 : u; };
  const bits16 = v => (v % 65536).toString(2).padStart(16, '0').split('');
  function Overflow({ ar }) {
    const steps = [
      { en: '12000 needs few bits. It fits, and the 16-bit copy is right.', ar: 'الرقم 12000 صغير. دخل في <bdi dir="ltr">16-bit</bdi> والنسخة صح.' },
      { en: `${MAX16} is the <b>largest</b> signed 16-bit value ‡. Still right.`, ar: `الرقم ${MAX16} هو <b>أكبر</b> قيمة signed في <bdi dir="ltr">16-bit</bdi> ‡. لسه صح.` },
      { en: 'One more, and the first bit, the <b>sign</b>, turns on. <b>Overflow.</b>', ar: 'زوّدنا واحد بس، فأول bit بتاعة <b>الإشارة</b> بقت 1. ده <b>overflow</b>.' },
      { en: 'In Ariane 5 a <b>64-bit</b> number went into a <b>16-bit</b> space: crash after 36.7 seconds.', ar: 'في Ariane 5 رقم <b><bdi dir="ltr">64-bit</bdi></b> راح لمكان <b><bdi dir="ltr">16-bit</bdi></b>، والصاروخ وقع بعد 36.7 ثانية.' }];
    const [i, ctl] = useSteps(4, 4400), v = OV[i], r = low16(v), ok = r === v;
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>
      <${Bx}><small>64-bit number (our values)</small><b style=${{ fontSize: '1.15rem' }}>${v}</b></${Bx}>
      <${Dn} s=${ok ? 'on' : 'bad'}>↓ keep only 16 bits ↓</${Dn}>
      <div className="sev1-bits">${bits16(v).map((b, j) => html`<span key=${j} className=${b === '1' ? (j === 0 ? 'sev1-lost' : 'sev1-one') : ''}>${b}</span>`)}</div>
      <${Dn} s=${ok ? 'on' : 'bad'} />
      <${Bx} s=${ok ? 'ok' : 'bad'}><small>read back as signed 16-bit ‡</small><b style=${{ fontSize: '1.15rem' }}>${r}</b></${Bx}>
      <${Say} s=${ok ? 'ok' : 'bad'}>${ok ? 'Same number ✓' : `${v} became ${r}`}</${Say}></${Fg}>`;
  }

  /* ── section 5: put the parts together and read the exam choice ── */
  function Parts({ ar }) {
    const [on, setOn] = useState([true, false, false]), n = on.filter(Boolean).length, full = n === 3;
    const P = [['Programs', 'the code'], ['Documentation', 'system + user'], ['Data', 'configuration']];
    const names = ['set of programs', 'documentation', 'configuration of data'], txt = P.map((p, j) => on[j] ? names[j] : null).filter(Boolean).join(' + ') || 'nothing yet';
    const cap = full ? { en: 'All three: <b>set of programs, documentation & configuration of data</b>. This is the right choice.', ar: 'التلاتة مع بعض، وده <b>الاختيار الصح</b> في الشيت.' }
      : on[0] && n === 1 ? { en: '"Set of programs" alone is a <b>wrong choice</b>. Tap the missing parts.', ar: 'البرامج لوحدها <b>اختيار غلط</b>. دوس على الأجزاء الناقصة.' }
      : on[0] ? { en: 'Closer, but one part is still <b>missing</b>.', ar: 'قربت، بس لسه فيه جزء <b>ناقص</b>.' }
      : { en: 'Without the <b>programs</b> nothing runs. Also a wrong choice.', ar: 'من غير <b>البرامج</b> مفيش حاجة تشتغل. ده كمان اختيار غلط.' };
    return html`<figure className="fig"><div className="fig-stage"><div className="sev1-w" dir="ltr">
      <${G} c="1fr">${P.map(([a, b], j) => html`<button key=${j} aria-pressed=${String(on[j])} className=${'sev1-bx ' + (on[j] ? 'sev1-on' : 'sev1-dash')} style=${{ font: 'inherit', cursor: 'pointer', color: 'inherit', minHeight: '46px' }} onClick=${() => setOn(on.map((x, m) => m === j ? !x : x))}><b>${on[j] ? '✓ ' : '+ '}${a}</b><small>${b}</small></button>`)}</${G}>
      <${Dn} s=${full ? 'on' : ''} /><${Bx} s=${full ? 'ok' : 'bad'}><small>Software is defined as</small><b>${txt}</b></${Bx}></div></div><${Cap} ...${cap} showAr=${ar} /></figure>`;
  }

  /* ── section 6: the same change request, two owners ── */
  const OWN = [
    { who: ['Many customers', 'Software developer'], ask: 'A dentist asks: "add SMS reminders"', win: 1,
      en: ['<b>Generic:</b> one appointments system is sold to <b>any</b> dentist. One of them asks for a change.', 'The <b>developer owns the specification</b>, so the developer decides.', 'If the answer is yes, the change goes into the product that <b>every buyer</b> gets. (Scene: ours.)'],
      ar: ['الـ <b>generic</b>: نظام مواعيد بيتباع <b>لأي</b> دكتور أسنان. واحد منهم طلب تعديل.', '<b>المطور صاحب الـ specification</b>، فهو اللي بيقرر.', 'لو وافق، التعديل بينزل في المنتج <b>لكل اللي بيشتري</b>. (الموقف من عندنا.)'], out: 'In the product for everybody' },
    { who: ['One customer', 'Software developer'], ask: 'The airport asks: "add a second radar"', win: 0,
      en: ['<b>Customized:</b> air traffic control software, <b>commissioned</b> by one customer.', 'The <b>customer owns the specification</b>, so the customer decides on the change.', 'The developer builds it <b>for this customer</b>. (Scene: ours.)'],
      ar: ['الـ <b>customized</b>: برنامج مراقبة طيران معمول <b>بطلب</b> من عميل واحد.', '<b>العميل صاحب الـ specification</b>، فهو اللي بيقرر التعديل.', 'والمطور بينفذه <b>للعميل ده</b>. (الموقف من عندنا.)'], out: 'In the system of this customer' }];
  const Owner = Tabbed(function OwnerRun({ ar, k, tabs }) {
    const o = OWN[k], steps = o.en.map((e, j) => ({ en: e, ar: o.ar[j] })), [i, ctl] = useSteps(3, 4600);
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>${tabs}
      <${Bx} s=${i === 0 ? 'on' : ''}><small>change request</small><b>${o.ask}</b></${Bx}><${Dn} s=${i === 1 ? 'on' : ''}>↓ who decides?</${Dn}>
      <${G} c="1fr 1fr">${o.who.map((w, j) => html`<${Bx} key=${j} s=${i > 0 ? (j === o.win ? 'ok' : 'dash') : ''}><b>${w}</b><small>${i > 0 && j === o.win ? 'owns the specification' : i > 0 ? 'does not own it' : '?'}</small></${Bx}>`)}</${G}>
      <${Dn} s=${i === 2 ? 'on' : ''} /><${Bx} s=${i === 2 ? 'on' : 'dash'}><b>${i === 2 ? o.out : '...'}</b></${Bx}></${Fg}>`;
  }, ['Generic', 'Customized']);

  /* ── section 7: which field covers which work; the exam sentences ── */
  const FIELD = ['Computer science', 'Software engineering', 'Systems engineering', 'Computer engineering'];
  function Fields({ ar }) {
    const steps = [
      { at: 0, say: 'theory and fundamentals', en: '<b>Computer science</b> gives the foundation: <b>theory and fundamentals</b>.', ar: 'الـ <b>computer science</b> بتدي الأساس: <b>النظرية والأساسيات</b>.' },
      { at: 1, say: 'practical: useful software', en: '<b>Software engineering:</b> the <b>practicalities</b> of design, development and delivery.', ar: 'الـ <b>software engineering</b>: <b>الجانب العملي</b> من تصميم وتطوير وتسليم.' },
      { at: 2, say: 'hardware + software + process', en: '<b>Systems engineering</b> is wider and older. Software engineering is <b>part of it</b>.', ar: 'الـ <b>systems engineering</b> أوسع وأقدم. والـ software engineering <b>جزء منها</b>.' },
      { at: 3, say: 'computing devices and systems', en: '<b>Computer engineering</b> <b>covers</b> the architecture and design of computing devices. The sheet adds "not": false.', ar: 'الـ <b>computer engineering</b> <b>بتغطي</b> معمارية وتصميم الأجهزة. الشيت زوّد كلمة not فبقت غلط.' }];
    const [i, ctl] = useSteps(4, 4400), S = j => steps[i].at === j ? 'on' : '';
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>
      <${Bx} s=${S(2)}><b>Systems engineering</b><${G} c="1fr 1fr 1fr" gap="4px"><${Bx}>hardware</${Bx}><${Bx} s=${i === 1 ? 'on' : i === 2 ? 'ok' : ''}>software</${Bx}><${Bx}>process</${Bx}></${G}>
        <${Dn} s=${i === 1 || i === 2 ? 'on' : ''}>↑ this part</${Dn}><${Bx} s=${i === 2 ? 'ok' : S(1)}><b>Software engineering</b></${Bx}></${Bx}>
      <${Dn} s=${i === 0 ? 'on' : ''}>↑ foundation knowledge</${Dn}><${Bx} s=${S(0)}><b>Computer science</b></${Bx}><div style=${{ height: '8px' }}></div>
      <${Bx} s=${S(3)}><b>Computer engineering</b></${Bx}>
      <${Say} s="k">${FIELD[steps[i].at]}: ${steps[i].say}</${Say}></${Fg}>`;
  }

  /* ── section 8: one product through the four activities, under the umbrella ── */
  const ACT = ['Specification', 'Development', 'Validation', 'Evolution'];
  const ACTQ = ['What? Which constraints?', 'Design and program it', 'Is it what the customer requires?', 'Change it with the market'];
  function Process({ ar }) {
    const steps = [
      { en: '<b>1. Specification:</b> customers and engineers define the software and its <b>constraints</b>.', ar: '<b>أول نشاط</b> specification: العميل والمهندس يحددوا المطلوب و<b>القيود</b>.' },
      { en: '<b>2. Development:</b> it is <b>designed and programmed</b>.', ar: '<b>تاني نشاط</b> development: <b>تصميم وبرمجة</b>.' },
      { en: '<b>3. Validation:</b> check that it is <b>what the customer requires</b>.', ar: '<b>تالت نشاط</b> validation: نتأكد إنه <b>اللي العميل عايزه</b>.' },
      { en: '<b>4. Evolution:</b> modify it when the customer or the market changes.', ar: '<b>رابع نشاط</b> evolution: نعدّله لما العميل أو السوق يتغير.' },
      { en: 'The exam added <b>Dependence</b>. It is not one of the four. The umbrella (quality assurance) was open <b>all the time</b>.', ar: 'الامتحان زوّد <b>Dependence</b>، ودي مش من الأربعة. والشمسية (الـ quality assurance) كانت مفتوحة <b>طول الوقت</b>.' }];
    const [i, ctl] = useSteps(5, 4400);
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>
      <${Bx} s="ok"><b>☂ Umbrella: quality assurance</b><small>open during every step</small></${Bx}><div style=${{ height: '7px' }}></div>
      <${G} c="1fr" gap="5px">${ACT.map((a, j) => html`<${Bx} key=${a} s=${j === i ? 'on' : j < i ? 'ok' : 'dash'}><b>${j + 1}. ${a}</b><small>${ACTQ[j]}</small></${Bx}>`)}
        <${Bx} s=${i === 4 ? 'bad' : 'dash'}><b>${i === 4 ? 'Dependence ✗' : '...'}</b></${Bx}></${G}></${Fg}>`;
  }

  /* ── section 9: an event tests one criterion; the code finds its aspect ── */
  const ASPECT = [['Operational', 'budget, usability, efficiency, correctness, functionality, dependability, security, safety'.split(', ')], ['Transitional', 'portability, interoperability, reusability, adaptability'.split(', ')], ['Maintenance', 'modularity, maintainability, flexibility, scalability'.split(', ')]];
  const aspOf = c => ASPECT.findIndex(a => a[1].includes(c));
  function Aspects({ ar }) {
    const steps = [
      { c: ['usability'], en: 'A new user works without help: <b>usability</b>. It is about <b>operation</b>.', ar: 'مستخدم جديد اشتغل من غير مساعدة: <b>usability</b>. دي <b>تشغيل</b>.' },
      { c: ['reusability'], en: 'Its login part is used in another product: <b>reusability</b>. It <b>moves</b>.', ar: 'جزء الـ login اتاخد لمنتج تاني: <b>reusability</b>. يعني <b>بيتنقل</b>.' },
      { c: ['maintainability'], en: 'A bug is fixed in one hour: <b>maintainability</b>.', ar: 'غلطة اتصلحت في ساعة: <b>maintainability</b>، يعني <b>صيانة</b>.' },
      { c: ['usability', 'reusability', 'maintainability'], en: 'Exam 2025/26 offered these three: one from <b>each</b> aspect, so <b>All Answers</b>.', ar: 'امتحان 2025/26 جاب التلاتة دول: واحدة من <b>كل</b> جانب، فالإجابة <b>All Answers</b>.' },
      { c: ['adaptability', 'scalability', 'flexibility'], en: 'Easy to mix up: <b>adaptability</b> is transitional, <b>flexibility and scalability</b> are maintenance.', ar: 'اللي بيتلخبط: <b>adaptability</b> انتقال، لكن <b>flexibility و scalability</b> صيانة.' }];
    const [i, ctl] = useSteps(5, 4600), c = steps[i].c, hit = c.map(aspOf);
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>
      <${G} c="1fr">${ASPECT.map(([n, l], j) => html`<${Bx} key=${n} s=${hit.includes(j) ? 'on' : ''}><b style=${{ marginBottom: '4px' }}>${n} (${l.length})</b><div className="sev1-chips">${l.map(x => html`<span key=${x} className=${c.includes(x) ? 'sev1-hit' : ''}>${x}</span>`)}</div></${Bx}>`)}</${G}></${Fg}>`;
  }

  /* ── section 11: the cost bars, read from the drawing (about) ── */
  const BAR5 = [
    ['Waterfall', [['Specification', 15], ['Design', 25], ['Development', 20], ['Integration and testing', 40]]],
    ['Iterative', [['Specification', 10], ['Iterative development', 55], ['System testing', 35]]],
    ['CBSE', [['Specification', 20], ['Development', 30], ['Integration and testing', 50]]],
    ['Generic', [['Specification', 10], ['Development', 30], ['System testing', 60]]],
    ['Long life', [['System development', 100], ['System evolution', 300]]]];
  function Costs({ ar }) {
    const [k, setK] = useState(0), [n, ps] = BAR5[k], sum = ps.reduce((s, p) => s + p[1], 0), top = ps.reduce((a, b) => b[1] > a[1] ? b : a), life = sum > 100;
    const cap = life ? { en: `Development is 100, evolution is about 300: <b>${ps[1][1] / ps[0][1]} times</b> as much.`, ar: `التطوير 100 والـ evolution حوالي 300، يعني <b>${ps[1][1] / ps[0][1]} أضعاف</b>.` }
      : { en: `<b>About</b>, from the drawing. Biggest: <b>${top[0].toLowerCase()}, ${top[1]}%</b>.${k === 3 ? ' (Specification is under 10.)' : k === 2 ? ' (Specification is 15 to 20.)' : ''}`, ar: `الأرقام <b>تقريبية</b>. الأكبر هنا <bdi dir="ltr">${top[1]}%</bdi>.${k === 3 ? ' والـ specification أقل من 10.' : k === 2 ? ' والـ specification من 15 لـ 20.' : ''}` };
    return html`<figure className="fig"><div className="fig-stage"><div className="sev1-w" dir="ltr">
      <${Tabs} items=${BAR5.map(b => b[0])} v=${k} set=${setK} cols=${3} />
      <div style=${{ minHeight: '168px' }}><${G} c="1fr" gap="7px">${ps.map((p, j) => html`<div key=${j}><div style=${{ display: 'flex', justifyContent: 'space-between', gap: '4px' }}><span>${p[0]}</span><b>${life ? p[1] : p[1] + '%'}</b></div><div className=${'sev1-track' + (p === top ? ' sev1-hot' : '')}><i style=${{ width: (life ? p[1] / 3 : p[1]) + '%' }}></i></div></div>`)}</${G}></div>
      </div></div><${Cap} ...${cap} showAr=${ar} /></figure>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'se-1-cut': Cut, 'se-1-essential': Essential, 'se-1-overflow': Overflow, 'se-1-parts': Parts, 'se-1-owner': Owner, 'se-1-fields': Fields, 'se-1-process': Process, 'se-1-aspects': Aspects, 'se-1-costs': Costs });
})();

/* ── part L2 ── */
/* ── part L2 ── */
// Software Engineering visuals, Lecture 2 (life cycle and process models). Everything comes from the lecture's notes; our own examples say so.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar } = window.FIGKIT;
  const CSS = `
.sev2-w{ max-width:440px; margin:0 auto; color:var(--ink); font-size:.84rem; line-height:1.32; }
.sev2-w p{ margin:0; }
.sev2-tabs{ display:grid; gap:5px; margin-bottom:8px; }
.sev2-tabs button{ font:700 .8rem/1.2 var(--body); min-height:34px; padding:4px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.sev2-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.sev2-g{ display:grid; gap:6px; align-items:stretch; }
.sev2-bx{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:5px 6px; text-align:center; min-width:0; overflow-wrap:break-word; transition:background .35s, border-color .35s; }
.sev2-bx b{ display:block; } .sev2-bx small{ display:block; font-size:.76rem; line-height:1.3; color:var(--graphite); }
.sev2-bx.sev2-on{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 17%, var(--paper)); box-shadow:0 0 0 1px var(--fig-k); }
.sev2-bx.sev2-ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 14%, var(--paper)); box-shadow:0 0 0 1px var(--ok); }
.sev2-bx.sev2-bad{ border-color:var(--pen); background:color-mix(in srgb, var(--pen) 11%, var(--paper)); box-shadow:0 0 0 1px var(--pen); }
.sev2-bx.sev2-dash{ border-style:dashed; color:var(--graphite); }
.sev2-dn{ text-align:center; line-height:1; padding:3px 0; font-size:.8rem; color:var(--graphite); } .sev2-dn.sev2-on{ color:var(--fig-k); font-weight:800; } .sev2-dn.sev2-bad{ color:var(--pen); font-weight:800; }
.sev2-say{ min-height:34px; display:grid; place-items:center; text-align:center; font-weight:700; margin-top:7px !important; }
.sev2-say.sev2-k{ color:var(--fig-k); } .sev2-say.sev2-bad{ color:var(--pen); } .sev2-say.sev2-ok{ color:var(--ok); }
.sev2-mid{ display:grid; place-items:center; }
.sev2-track{ height:16px; border-radius:5px; background:var(--paper); border:1px solid var(--line); overflow:hidden; } .sev2-track i{ display:block; height:100%; background:var(--fig-k); transition:width .5s; } .sev2-track.sev2-hot i{ background:var(--pen); }
.sev2-svg{ display:block; width:100%; height:auto; max-width:340px !important; margin:0 auto; } .sev2-svg text{ fill:var(--ink); font:700 15px var(--body); }
@media (prefers-reduced-motion: reduce){ .sev2-bx, .sev2-track i{ transition:none; } }
`;
  if (!document.getElementById('sev2-css')) { const s = document.createElement('style'); s.id = 'sev2-css'; s.textContent = CSS; document.head.appendChild(s); }
  // a box with a state: '' plain, 'on' active, 'ok' good, 'bad' wrong, 'dash' not there yet
  const Bx = ({ s, children, st }) => html`<div className=${'sev2-bx' + (s ? ' sev2-' + s : '')} style=${st || null}>${children}</div>`;
  const G = ({ c, children, gap }) => html`<div className="sev2-g" style=${{ gridTemplateColumns: c, gap: gap || null }}>${children}</div>`;
  const Dn = ({ s, children }) => html`<div className=${'sev2-dn' + (s ? ' sev2-' + s : '')}>${children || '↓'}</div>`;
  const Say = ({ s, children }) => html`<p className=${'sev2-say' + (s ? ' sev2-' + s : '')}>${children}</p>`;
  const Tabs = ({ items, v, set, cols }) => html`<div className="sev2-tabs" style=${{ gridTemplateColumns: `repeat(${cols || items.length}, minmax(0,1fr))` }}>${items.map((x, j) => html`<button key=${j} aria-pressed=${String(v === j)} onClick=${() => set(j)}>${x}</button>`)}</div>`;
  const Fg = ({ ar, steps, i, ctl, children }) => html`<figure className="fig"><div className="fig-stage"><div className="sev2-w" dir="ltr">${children}</div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  // a visual whose tabs restart the steps
  const Tabbed = (Run, names, cols) => function TabbedFig({ ar }) {
    const [k, setK] = useState(0);
    return html`<${Run} key=${k} ar=${ar} k=${k} tabs=${html`<${Tabs} items=${names} v=${k} set=${setK} cols=${cols} />`} />`;
  };

  /* ── section 2: Fig. 3, built phase by phase ── */
  const PH = ['Requirements', 'Design', 'Implementation', 'Testing'];
  function Phases({ ar }) {
    const steps = [
      { en: '<b>1. Requirements:</b> services, constraints and goals, by consultation with the user.', ar: '<b>المتطلبات</b>: الخدمات والقيود والأهداف، بالتشاور مع المستخدم.' },
      { en: '<b>2. Design:</b> split to hardware or software, then represent the functions.', ar: '<b>التصميم</b>: نوزع على hardware أو software، وبعدها نمثل الـ functions.' },
      { en: '<b>3. Implementation and unit testing:</b> program units, each checked against its specification.', ar: '<b>التنفيذ</b>: وحدات برامج، وكل وحدة تتراجع على الـ specification بتاعتها.' },
      { en: '<b>4. System testing:</b> the units together, as a complete system. Then <b>delivery</b>.', ar: '<b>اختبار السيستم</b>: الوحدات كلها مع بعض، وبعدها <b>التسليم</b>.' },
      { en: '<b>5. Operation and maintenance:</b> the longest phase. The system is in practical use.', ar: '<b>التشغيل والصيانة</b>: أطول مرحلة، والسيستم شغال فعلًا.' },
      { en: 'Fig. 3 is complete: maintenance can send us back to <b>any</b> earlier phase.', ar: 'كده Fig. 3 كملت: الصيانة ممكن ترجعنا <b>لأي</b> مرحلة قبلها.' }];
    const [i, ctl] = useSteps(6, 4400), back = i === 5;
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>
      <${G} c="1fr 98px" gap="4px"><${G} c="1fr" gap="8px">${PH.map((p, j) => html`<div key=${j} className="sev2-g" style=${{ gridTemplateColumns: '1fr 20px', gap: '2px', paddingLeft: j * 8 + 'px' }}><${Bx} s=${i === j ? 'on' : i > j ? 'ok' : 'dash'} st=${{ padding: '9px 2px' }}><b>${p}</b></${Bx}><div className="sev2-mid"><${Dn} s=${back ? 'bad' : ''}>${back ? '←' : ''}</${Dn}></div></div>`)}</${G}>
        <${Bx} s=${i > 3 ? 'on' : 'dash'} st=${{ display: 'grid', placeItems: 'center', padding: '4px 2px' }}><b>Operations and Maintenance</b></${Bx}></${G}>
      <${Say} s=${back ? 'bad' : 'k'}>${back ? 'Four arrows back: draw them all' : 'Phase ' + (i + 1) + ' of 5' + (i === 4 ? ': the longest' : '')}</${Say}></${Fg}>`;
  }

  /* ── section 3: Fig. 4 turned into money ── */
  const COST = [['Command and control', 46, 20, 34], ['Space borne', 34, 20, 46], ['Operating system', 33, 17, 50], ['Scientific', 44, 26, 30], ['Business', 44, 28, 28]];
  const PART = ['Requirements and design', 'Implementation', 'Testing'], usd = v => '$' + String(v).replace(/\B(?=(\d{3})+$)/g, ',');
  function Cost({ ar }) {
    const [k, setK] = useState(2), [b, setB] = useState(200), r = COST[k], v = r.slice(1), top = Math.max(...v), best = PART.filter((p, j) => v[j] === top)[0];
    const cap = { en: `Biggest part: <b>${best.toLowerCase()}</b>, ${top}%. Maintenance is extra: 2 to 4 times the total.`, ar: `أكبر جزء هنا <bdi dir="ltr">${top}%</bdi>. والصيانة فوق المبلغ ده، من مرتين لأربع مرات.` };
    return html`<figure className="fig"><div className="fig-stage"><div className="sev2-w" dir="ltr">
      <${Tabs} items=${['Command', 'Space', 'OS', 'Scientific', 'Business']} v=${k} set=${setK} cols=${3} />
      <${Tabs} items=${['$100,000', '$200,000', '$300,000']} v=${b / 100 - 1} set=${j => setB((j + 1) * 100)} />
      <${G} c="1fr" gap="5px">${PART.map((p, j) => html`<div key=${j}><div style=${{ display: 'flex', justifyContent: 'space-between', gap: '4px' }}><span>${p}</span><b>${v[j]}% = ${usd(b * 10 * v[j])}</b></div><div className=${'sev2-track' + (v[j] === top ? ' sev2-hot' : '')}><i style=${{ width: v[j] * 2 + '%' }}></i></div></div>`)}</${G}>
      <${Say} s="k">Maintenance: ${usd(b * 2000)} to ${usd(b * 4000)}</${Say}></div></div><${Cap} ...${cap} showAr=${ar} /></figure>`;
  }

  /* ── section 5: one design mistake, without and with feedback paths ── */
  const FALL = [['Feasibility study', 'Requirements', 'Design', 'Coding', 'Testing', 'Maintenance'], ['Requirements', 'Design', 'Implementation', 'System testing', 'Operation']];
  const redo = (born, found) => found - born + 1;
  function FallRun({ ar, k, tabs }) {
    const L = FALL[k], born = L.indexOf('Design'), test = L.findIndex(x => /esting/.test(x)), late = redo(born, test);
    const steps = k ? [
      { en: 'Same stairs, but now there are <b>feedback paths</b> back to the earlier phases.', ar: 'نفس السلم، بس بقى فيه <b>feedback paths</b> راجعة للمراحل اللي قبلها.' },
      { en: 'A mistake is made in <b>Design</b>.', ar: 'حصلت غلطة في الـ <b>Design</b>.' },
      { en: 'Best case: we detect it <b>in the same phase</b>. Redo 1 phase only.', ar: 'أحسن حالة: مسكناها <b>في نفس المرحلة</b>. نعيد مرحلة واحدة بس.' },
      { en: `Detected later, in testing? The path back to Design <b>exists</b>, but it costs ${late} phases.`, ar: `اتكشفت متأخر في الاختبار؟ السكة للـ Design <b>موجودة</b>، بس هنعيد ${late} مراحل.` }]
      : [
      { en: 'Classical waterfall: the arrows go <b>down only</b>.', ar: 'الـ waterfall الكلاسيكي: الأسهم <b>لتحت بس</b>.' },
      { en: 'A mistake is made in <b>Design</b>. The model assumes that <b>no errors are made</b>.', ar: 'حصلت غلطة في الـ <b>Design</b>. والنموذج مفترض إن <b>محدش بيغلط</b>.' },
      { en: '<b>Coding</b> is built on the wrong design. Nobody has noticed.', ar: 'الـ <b>Coding</b> اتبنى على تصميم غلط، ومحدش واخد باله.' },
      { en: '<b>Testing</b> finds it: detected <b>late</b>.', ar: 'الـ <b>Testing</b> كشفها: يعني <b>متأخر</b>.' },
      { en: `Now ${late} phases must be done again, and the figure has <b>no arrow back</b>.`, ar: `دلوقتي ${late} مراحل لازم تتعاد، والرسمة <b>مفيهاش سهم رجوع</b>.` }];
    const [i, ctl] = useSteps(steps.length, 4200), end = i === steps.length - 1;
    const st = j => k ? (i === 0 ? '' : i === 1 ? (j === born ? 'bad' : '') : i === 2 ? (j === born ? 'ok' : '') : j >= born && j <= test ? 'bad' : '')
      : (i === 0 ? '' : end ? (j >= born && j <= test ? 'bad' : '') : j >= born && j < born + i ? 'bad' : '');
    const tag = j => end && j >= born && j <= test ? 'redo' : k && i === 2 && j === born ? 'fixed here' : i > 0 && j === born ? 'mistake' : !k && i === 3 && j === test ? 'found' : '';
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>${tabs}
      <${G} c="1fr" gap="4px">${L.map((p, j) => html`<div key=${j} style=${{ paddingLeft: j * 9 + 'px' }}><${Bx} s=${st(j)} st=${{ display: 'flex', justifyContent: 'space-between', padding: '4px 8px' }}><span><b style=${{ display: 'inline' }}>${p}</b></span><span>${tag(j) || (k && j < L.length - 1 ? '↩' : j < L.length - 1 ? '↓' : '')}</span></${Bx}></div>`)}</${G}>
      <${Say} s=${end ? 'bad' : k && i === 2 ? 'ok' : 'k'}>${end ? 'Redo ' + late + ' phases' : k && i === 2 ? 'Redo ' + redo(born, born) + ' phase' : k ? '↩ = feedback path' : '↓ = the only direction'}</${Say}></${Fg}>`;
  }

  /* ── section 6: the prototyping loop on a small screen (our example) ── */
  const RING = ['Design', 'Prototyping', 'Customer Evaluation', 'Review & Updation'];
  function Proto({ ar }) {
    const steps = [
      { en: '<b>Initial requirements</b> (ours): "a login page". Incomplete, and the look is unclear.', ar: '<b>المتطلبات المبدئية</b> (من عندنا): "صفحة login". ناقصة، والشكل مش واضح.' },
      { en: 'Enter the loop: a quick <b>design</b>.', ar: 'دخلنا اللفة: <b>تصميم</b> سريع.' },
      { en: '<b>Prototyping:</b> a crude toy version. The button does nothing yet.', ar: 'الـ <b>prototyping</b>: نسخة لعبة بدائية، والزرار لسه مش بيعمل حاجة.' },
      { en: '<b>Customer evaluation:</b> not satisfied. So we do <b>not</b> go to development.', ar: '<b>تقييم العميل</b>: مش راضي. يبقى <b>مش</b> هنروح للتطوير.' },
      { en: '<b>Review and updation:</b> note what to change, then back to <b>Design</b>.', ar: '<b>المراجعة والتحديث</b>: نكتب المطلوب ونرجع للـ <b>Design</b>.' },
      { en: 'Second round: the new prototype is evaluated again. <b>Satisfied.</b>', ar: 'اللفة التانية: العميل قيّم النسخة الجديدة، و<b>راضي</b>.' },
      { en: 'Only now: <b>Development, Test, Maintain</b>.', ar: 'دلوقتي بس: <b>تطوير، ثم اختبار، ثم صيانة</b>.' }];
    const [i, ctl] = useSteps(7, 4000), at = [-1, 0, 1, 2, 3, 2, -1][i], out = i === 6, two = i >= 5;
    const R = j => html`<${Bx} s=${at === j ? (i === 3 ? 'bad' : i === 5 ? 'ok' : 'on') : ''} st=${{ display: 'grid', placeItems: 'center', minHeight: '44px' }}><b>${RING[j]}</b></${Bx}>`, A = c => html`<div className="sev2-mid"><${Dn}>${c}</${Dn}></div>`;
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>
      <${Bx} s=${i ? '' : 'on'}><b>Initial Requirements</b></${Bx}><${Dn} />
      <${G} c="1fr 18px 1fr" gap="3px">${R(0)}${A('→')}${R(1)}${A('↑')}<span></span>${A('↓')}${R(3)}${A('←')}${R(2)}</${G}>
      <div style=${{ margin: '7px 0' }}><${G} c="112px 1fr"><${Bx} s=${i < 2 ? 'dash' : ''} st=${{ minHeight: '62px' }}>${i < 2 ? html`<small>no prototype yet</small>` : html`<small>Name ____</small>${two ? html`<small>Password ____</small>` : ''}<b>[ Log in ]</b>`}</${Bx}>
        <${Bx} s=${i === 3 || i === 4 ? 'bad' : two ? 'ok' : 'dash'} st=${{ display: 'grid', placeItems: 'center' }}>${i === 3 || i === 4 ? '"Where do I write my password?"' : two ? '"Yes, this is it."' : 'customer: ...'}</${Bx}></${G}></div>
      <${G} c="1.3fr 1fr 1fr">${['Development', 'Test', 'Maintain'].map((x, j) => html`<${Bx} key=${j} s=${out ? 'ok' : 'dash'} st=${{ padding: '5px 1px' }}><b>${x}</b></${Bx}>`)}</${G}></${Fg}>`;
  }

  /* ── section 7: versions grow, and the core is tested again in each one ── */
  const MOD = ['Books (core)', 'Search', 'Loans', 'Fines'];
  function Evo({ ar }) {
    const steps = [
      { en: 'Concept, preliminary requirements, then the <b>architecture and system core</b>. (Library example: ours.)', ar: 'الفكرة، ثم متطلبات مبدئية، ثم <b>المعمارية وقلب السيستم</b>. (مثال المكتبة من عندنا.)' },
      { en: '<b>Develop and deliver version 1.</b> Small, but it really works.', ar: '<b>طورنا وسلمنا النسخة 1.</b> صغيرة بس شغالة فعلًا.' },
      { en: '<b>Elicit and incorporate feedback:</b> "I need to search". Version 2 is built on version 1.', ar: '<b>خدنا رأي العميل</b>: "عايز أبحث". والنسخة 2 مبنية على النسخة 1.' },
      { en: 'Version 3. Look at the test column: old modules are tested <b>again</b>.', ar: 'النسخة 3. بص على عمود الاختبار: القديم بيتختبر <b>تاني</b>.' },
      { en: '<b>Deliver the final version.</b> The core was tested the most, so errors are reduced.', ar: '<b>سلمنا النسخة النهائية.</b> قلب السيستم اتختبر أكتر حاجة، فالأخطاء قلت.' }];
    const [i, ctl] = useSteps(5, 4400), tests = j => Math.max(0, i - j);
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>
      <${G} c="1fr" gap="5px">${MOD.map((m, j) => html`<div key=${j} className="sev2-g" style=${{ gridTemplateColumns: '1fr 118px' }}><${Bx} s=${i === j + 1 ? 'on' : i > j ? 'ok' : 'dash'}><b>${m}</b></${Bx}><${Bx} s=${tests(j) ? '' : 'dash'}>${tests(j) ? 'tested ' + tests(j) + '×' : 'not yet'}</${Bx}></div>`)}</${G}>
      <div style=${{ marginTop: '8px' }}><${G} c="1fr 1fr" gap="5px">${['Develop a version', 'Deliver it', 'Elicit feedback', 'Incorporate it'].map((x, j) => html`<${Bx} key=${j} s=${i > 0 && i < 4 ? 'on' : i === 4 && j === 1 ? 'ok' : ''} st=${{ padding: '4px 2px' }}>${(j + 1) + '. ' + x}</${Bx}>`)}</${G}></div>
      <${Say} s=${i === 4 ? 'ok' : 'k'}>${i === 0 ? 'Before the loop' : i === 4 ? 'Final version' : 'Version ' + i + ', then round again'}</${Say}></${Fg}>`;
  }

  /* ── section 8: walk the spiral, quadrant by quadrant ── */
  const CX = 150, CY = 126, R0 = 10, GR = 14, pt = q => { const a = Math.PI + q * Math.PI / 2, r = R0 + GR * q / 2; return [CX + r * Math.cos(a), CY + r * Math.sin(a)]; };
  const curve = q => { let d = ''; for (let x = 0; x <= q + 1e-9; x += 0.125) { const p = pt(x); d += (d ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1); } return d; };
  const QD = [['1 Objectives', 8, 16, 'start'], ['2 Risks', 292, 16, 'end'], ['3 Development', 292, 246, 'end'], ['4 Planning', 8, 246, 'start']], LOOP = ['feasibility study', 'requirements', 'design'];
  function Spiral({ ar }) {
    const steps = [
      { en: '<b>Each loop is one phase.</b> Quadrant 1, objective setting: identify the objectives and examine their risks.', ar: '<b>كل لفة مرحلة.</b> الربع الأول: نحدد الأهداف ونبص على مخاطرها.' },
      { en: 'Quadrant 2, <b>risk assessment and reduction</b>: analyze each risk in detail, then reduce it.', ar: 'الربع التاني: <b>نحلل كل خطر</b> بالتفصيل ونقلله.' },
      { en: 'Quadrant 3, <b>development and validation</b>: build the next level of the product.', ar: 'الربع التالت: <b>نطور ونتأكد</b> من المستوى الجاي من المنتج.' },
      { en: 'Quadrant 4, <b>review and planning</b>: with the customer, then plan the next iteration.', ar: 'الربع الرابع: <b>نراجع</b> مع العميل ونخطط للفة الجاية.' },
      { en: 'Loop 2, the same four quadrants. Risky requirements? Build a <b>prototype</b> in quadrant 2.', ar: 'اللفة 2 بنفس الأربع أرباع. المتطلبات فيها خطر؟ نعمل <b>prototype</b> في الربع التاني.' },
      { en: 'Loop 3: a <b>more complete version</b>. Farther from the centre = more <b>cumulative cost</b>.', ar: 'اللفة 3: <b>نسخة أكمل</b>. وكل ما نبعد عن النص <b>التكلفة التراكمية</b> بتزيد.' }];
    const [i, ctl] = useSteps(6, 4600), q = [1, 2, 3, 4, 8, 12][i], hot = i < 4 ? i : -1, p = pt(q), box = [[CX - 104, CY - 104], [CX, CY - 104], [CX, CY], [CX - 104, CY]];
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>
      <svg className="sev2-svg" viewBox="0 0 300 254" role="img" aria-label=${'Spiral model, loop ' + Math.ceil(q / 4)}>
        ${box.map((b, j) => html`<rect key=${j} x=${b[0]} y=${b[1]} width="104" height="104" fill=${j === hot ? 'color-mix(in srgb, var(--fig-k) 24%, var(--paper))' : 'var(--paper)'} stroke="var(--line)" />`)}
        <path d=${curve(12)} fill="none" stroke="var(--line)" strokeWidth="2" /><path d=${curve(q)} fill="none" stroke="var(--fig-k)" strokeWidth="4" strokeLinecap="round" />
        <circle cx=${p[0]} cy=${p[1]} r="7" fill="var(--pen)" />
        ${QD.map((t, j) => html`<text key=${j} x=${t[1]} y=${t[2]} textAnchor=${t[3]} style=${j === hot ? { fill: 'var(--fig-k)' } : null}>${t[0]}</text>`)}</svg>
      <${Say} s="k">Loop ${Math.ceil(q / 4)}, for example: ${LOOP[Math.ceil(q / 4) - 1]}</${Say}></${Fg}>`;
  }

  /* ── section 9: make a mistake on the left, see which test on the right catches it ── */
  const V = [['Requirements spec.', 'Acceptance test', 'acceptance test plan', 'the business requirements', 'متطلبات الشغل'], ['Functional spec.', 'System test', 'system test plan', 'performance in a production setting', 'الأداء في بيئة التشغيل'], ['System design', 'Integration test', 'integration test plan', 'errors in interfaces', 'أخطاء الـ interfaces'], ['Unit design', 'Unit test', 'test cases', 'faults of writing code', 'أخطاء كتابة الكود']];
  const SLIP = [['Nobody wrote that customers also pay in cash.', 'محدش كتب إن العميل ممكن يدفع كاش.'], ['The report takes 5 minutes when all branches work.', 'التقرير بياخد 5 دقايق لما كل الفروع تشتغل.'], ['One module sends day/month, the other reads month/day.', 'جزء بيبعت اليوم الأول، والتاني بيقرا الشهر الأول.'], ['The unit subtracts the tax instead of adding it.', 'الوحدة بتطرح الضريبة بدل ما تجمعها.']];
  function VRun({ ar, k, tabs }) {
    const steps = [
      { en: `Mistake (ours): ${SLIP[k][0]} Level: <b>${V[k][0]}</b>`, ar: `الغلطة (من عندنا): ${SLIP[k][1]} والمستوى متعلم بالأحمر.` },
      { en: `This level already prepared the <b>${V[k][2]}</b>, before any code.`, ar: `المستوى ده مجهز <b>خطة اختباره</b> من قبل الكود.` }];
    for (let j = 3; j >= k; j--) steps.push(j > k ? { en: `<b>${V[j][1]}</b> looks at ${V[j][3]}. That is not our mistake, so we go up.`, ar: `الـ <b>${V[j][1]}</b> بيبص على ${V[j][4]}. دي مش غلطتنا، فنطلع لفوق.` }
      : { en: `<b>${V[j][1]}</b> looks at ${V[j][3]}: <b>caught</b>.${j ? '' : ' The customers perform this test.'}`, ar: `الـ <b>${V[j][1]}</b> بيبص على ${V[j][4]}: <b>اتمسكت</b>.${j ? '' : ' والاختبار ده بيعمله العميل.'}` });
    const [i, ctl] = useSteps(steps.length, 4200), t = i < 2 ? 4 : 5 - i;   // t: the test that runs now, 3 = unit ... 0 = acceptance
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>${tabs}
      <${G} c="1fr" gap="5px">${V.map((r, j) => html`<div key=${j} className="sev2-g" style=${{ gridTemplateColumns: '1.15fr 16px 1fr', gap: '2px', padding: '0 ' + j * 5 + 'px' }}>
        <${Bx} s=${j === k ? 'bad' : ''} st=${{ padding: '5px 2px' }}>${r[0]}</${Bx}><div className="sev2-mid"><${Dn} s=${j === k && i > 0 ? 'on' : ''}>⇢</${Dn}></div><${Bx} s=${j === t ? (j === k ? 'ok' : 'on') : j > t ? 'dash' : ''} st=${{ padding: '5px 2px' }}>${r[1]}</${Bx}></div>`)}</${G}>
      <div style=${{ width: '36%', margin: '5px auto 0' }}><${Bx}><b>Code</b></${Bx}></div>
      <${Say} s=${t === k ? 'ok' : i ? 'k' : 'bad'}>${i === 0 ? 'Mistake made on the left side' : i === 1 ? '⇢ ' + V[k][2] : t === k ? 'Caught by: ' + V[k][1] : 'Not caught yet, climb up ↑'}</${Say}></${Fg}>`;
  }

  /* ── section 11: the product backlog feeds one release after another ── */
  function Scrum({ ar }) {
    const steps = [
      { en: 'The <b>product owner</b> defines the requirements. They go in the <b>product backlog</b>. (Food app: ours.)', ar: 'الـ <b>product owner</b> بيحدد المتطلبات، وبتتحط في الـ <b>product backlog</b>. (المثال من عندنا.)' },
      { en: 'The <b>development team</b>, no more than 7 people, takes a small part of the list.', ar: 'الـ <b>development team</b>، وهم 7 بالكتير، بياخدوا جزء صغير من القايمة.' },
      { en: 'A short <b>daily meeting</b> of the whole team. The <b>scrum master</b> ensures that the process is followed.', ar: '<b>اجتماع يومي</b> قصير للفريق كله. والـ <b>scrum master</b> بيتأكد إن الطريقة ماشية صح.' },
      { en: '<b>Release 1</b> is tested and delivered. The customer uses it and gives <b>feedback</b>.', ar: 'الـ <b>release 1</b> اتختبر واتسلم. والعميل استخدمه وقال <b>رأيه</b>.' },
      { en: 'The feedback becomes a <b>new item</b> in the backlog.', ar: 'رأي العميل بقى <b>بند جديد</b> في الـ backlog.' },
      { en: '<b>Release 2</b> is built <b>on</b> release 1. This is <b>incremental progress</b>.', ar: 'الـ <b>release 2</b> مبني <b>على</b> release 1. وده معنى <b>incremental progress</b>.' }];
    const [i, ctl] = useSteps(6, 4800);
    const back = [['Menu', 'Order', 'Pay'], ['Pay'], ['Pay'], ['Pay'], ['Pay', 'Repeat order'], []][i], doing = i === 1 || i === 2 ? ['Menu', 'Order'] : [], done = i < 3 ? [] : i < 5 ? ['Menu', 'Order'] : ['Menu', 'Order', 'Pay', 'Repeat order'];
    const Col = (name, items, hot, fresh) => html`<${Bx} s=${hot} st=${{ minHeight: '146px', padding: '5px 3px' }}><b>${name}</b>${items.map(x => html`<div key=${x} className=${'sev2-bx' + (x === fresh ? ' sev2-bad' : '')} style=${{ marginTop: '4px', padding: '3px 1px' }}>${x}</div>`)}</${Bx}>`;
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>
      <${G} c="1fr 1fr 1fr">${[['Product owner', 0], ['Scrum master', 2], ['Team (up to 7)', 1]].map((r, j) => html`<${Bx} key=${j} s=${i === r[1] || (i === 2 && r[1] === 1) ? 'on' : ''} st=${{ padding: '4px 1px' }}>${r[0]}</${Bx}>`)}</${G}>
      <div style=${{ marginTop: '7px' }}><${G} c="1fr 1fr 1fr">${Col('Backlog', back, i === 0 || i === 4 ? 'on' : '', i === 4 ? 'Repeat order' : '')}${Col('In work', doing, i === 1 || i === 2 ? 'on' : '')}${Col(i < 5 ? 'Release 1' : 'Release 2', done, i === 3 || i === 5 ? 'ok' : i < 3 ? 'dash' : '')}</${G}></div>
      <${Say} s="k">${['Fill the backlog', 'Take a small part', 'Daily meeting', 'Deliver, then listen', 'Feedback goes into the backlog', 'Built on release 1'][i]}</${Say}></${Fg}>`;
  }

  /* ── section 13: which model? four questions, in our own order ── */
  const PROJ = [['GUI', { ui: 1 }], ['Text editor', { stable: 1 }], ['Defence', { risk: 1 }], ['Heart monitor', { stable: 1, test: 1 }], ['Food app', {}]];
  const ASK = { risk: ['Large, complex, full of risks?', 'كبير ومعقد ومليان مخاطر؟'], stable: ['Are the requirements clear and stable?', 'المتطلبات واضحة وثابتة؟'], ui: ['Is the interface or solution unclear?', 'الواجهة أو الحل مش واضح؟'], test: ['Must testing start on day one?', 'لازم الاختبار يبدأ من أول يوم؟'] };
  const WIN = { spiral: ['Spiral', 'risk management', 'إدارة المخاطر'], proto: ['Prototyping', 'a toy version the customer evaluates', 'نسخة لعبة العميل بيقيمها'], agile: ['Agile', 'feedback', 'رأي الناس'], v: ['V-model', 'testing', 'الاختبار'], iter: ['Iterative waterfall', 'feedback paths for error correction', 'سكك رجوع لتصليح الأخطاء'] };
  const walk = f => f.risk ? [['risk', 1], 'spiral'] : f.stable ? [['risk', 0], ['stable', 1], ['test', f.test ? 1 : 0], f.test ? 'v' : 'iter'] : [['risk', 0], ['stable', 0], ['ui', f.ui ? 1 : 0], f.ui ? 'proto' : 'agile'];
  function PickRun({ ar, k, tabs }) {
    const path = walk(PROJ[k][1]), win = WIN[path[path.length - 1]], qs = path.slice(0, -1);
    const steps = qs.map(([q, y]) => ({ en: ASK[q][0] + ' <b>' + (y ? 'Yes.' : 'No.') + '</b>', ar: ASK[q][1] + ' <b>' + (y ? 'أيوه.' : 'لأ.') + '</b>' }));
    steps.push({ en: `<b>${win[0]}</b>. Its key feature: ${win[1]}.` + (k === 1 ? ' (Exam 2025/2026, our choice.)' : k === 0 ? ' (Exam 2025/2026.)' : ''), ar: `الاختيار <b>${win[0]}</b>، وأهم حاجة فيه ${win[2]}.` + (k === 1 ? ' (امتحان 2025/2026، واختيارنا إحنا.)' : k === 0 ? ' (امتحان 2025/2026.)' : '') });
    const [i, ctl] = useSteps(steps.length, 3600);
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>${tabs}
      <div style=${{ minHeight: '108px' }}><${G} c="1fr" gap="5px">${qs.map(([q, y], j) => html`<${Bx} key=${j} s=${i === j ? 'on' : i > j ? '' : 'dash'} st=${{ display: 'grid', gridTemplateColumns: '1fr 34px', gap: '4px', textAlign: 'left' }}><span>${ASK[q][0]}</span><b style=${{ textAlign: 'right' }}>${i >= j ? (y ? 'Yes' : 'No') : '?'}</b></${Bx}>`)}</${G}></div>
      <${Dn} s=${i === qs.length ? 'on' : ''} /><${Bx} s=${i === qs.length ? 'ok' : 'dash'}><b>${i === qs.length ? win[0] : 'Which model?'}</b></${Bx}></${Fg}>`;
  }

  window.FIGS = window.FIGS || {};
  Object.assign(window.FIGS, {
    'se-2-phases': Phases, 'se-2-cost': Cost, 'se-2-fall': Tabbed(FallRun, ['Classical', 'Iterative']), 'se-2-proto': Proto, 'se-2-evo': Evo, 'se-2-spiral': Spiral,
    'se-2-vbug': Tabbed(VRun, ['Need', 'Function', 'Design', 'Unit']), 'se-2-scrum': Scrum, 'se-2-pick': Tabbed(PickRun, PROJ.map(p => p[0]), 3)
  });
})();

/* ── part L3 ── */
/* ── part L3 ── */
// Software Engineering visuals, Lecture 3 (framework, principles, maturity, reliability). Facts come from the lecture's notes; examples marked "ours" are ours.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar } = window.FIGKIT;
  const CSS = `
.sev3-w{ max-width:440px; margin:0 auto; color:var(--ink); font-size:.82rem; line-height:1.32; }
.sev3-w p{ margin:0; }
.sev3-tabs{ display:grid; gap:5px; margin-bottom:8px; }
.sev3-tabs button{ font:700 .78rem/1.2 var(--body); min-height:34px; padding:4px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.sev3-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.sev3-g{ display:grid; gap:6px; align-items:stretch; }
.sev3-bx{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:5px 6px; text-align:center; min-width:0; overflow-wrap:break-word; transition:background .35s, border-color .35s; }
.sev3-bx b{ display:block; } .sev3-bx small{ display:block; font-size:.75rem; line-height:1.3; color:var(--graphite); }
.sev3-fz .sev3-bx{ padding:7px 0; }
.sev3-bx.sev3-l{ text-align:left; }
.sev3-bx.sev3-on{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 17%, var(--paper)); box-shadow:0 0 0 1px var(--fig-k); }
.sev3-bx.sev3-ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 14%, var(--paper)); }
.sev3-bx.sev3-bad{ border-color:var(--pen); background:color-mix(in srgb, var(--pen) 11%, var(--paper)); }
.sev3-bx.sev3-dash{ border-style:dashed; color:var(--graphite); }
.sev3-dn{ text-align:center; line-height:1; padding:3px 0; font-size:.78rem; color:var(--graphite); } .sev3-dn.sev3-on{ color:var(--fig-k); font-weight:800; }
.sev3-say{ min-height:34px; display:grid; place-items:center; text-align:center; font-weight:700; margin-top:6px !important; color:var(--fig-k); }
.sev3-say.sev3-bad{ color:var(--pen); } .sev3-say.sev3-ok{ color:var(--ok); }
.sev3-svg{ display:block; width:100%; height:auto; max-width:360px !important; margin:0 auto; } .sev3-svg text{ fill:var(--ink); font:700 15px var(--body); }
.sev3-face{ fill:var(--paper); stroke:var(--graphite); stroke-width:1.6; stroke-linejoin:round; transition:fill .35s; } .sev3-face.sev3-on{ fill:color-mix(in srgb, var(--fig-k) 30%, var(--paper)); stroke:var(--fig-k); stroke-width:2.4; }
@media (prefers-reduced-motion: reduce){ .sev3-bx, .sev3-face{ transition:none; } }
`;
  if (!document.getElementById('sev3-css')) { const s = document.createElement('style'); s.id = 'sev3-css'; s.textContent = CSS; document.head.appendChild(s); }
  // a box with a state: '' plain, 'on' active, 'ok' good, 'bad' wrong, 'dash' not there yet
  const Bx = ({ s, l, h, children }) => html`<div className=${'sev3-bx' + (s ? ' sev3-' + s : '') + (l ? ' sev3-l' : '')} style=${h ? { minHeight: h + 'px' } : null}>${children}</div>`;
  const G = ({ c, children, gap }) => html`<div className="sev3-g" style=${{ gridTemplateColumns: c, gap: (gap || 6) + 'px' }}>${children}</div>`;
  const Dn = ({ on, children }) => html`<div className=${'sev3-dn' + (on ? ' sev3-on' : '')}>${children || '↓'}</div>`;
  const Say = ({ s, children }) => html`<p className=${'sev3-say' + (s ? ' sev3-' + s : '')}>${children}</p>`;
  const Tabs = ({ items, v, set, two }) => html`<div className="sev3-tabs" style=${{ gridTemplateColumns: `repeat(${two ? 2 : items.length}, minmax(0,1fr))` }}>${items.map((x, j) => html`<button key=${j} aria-pressed=${String(v === j)} onClick=${() => set(j)}>${x}</button>`)}</div>`;
  const Fg = ({ ar, steps, i, ctl, children }) => html`<figure className="fig"><div className="fig-stage"><div className="sev3-w" dir="ltr">${children}</div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;

  /* ── section 0: Fig. 1, the box with three faces ── */
  const FACES = [
    ['Goals', ['Correctness', 'Usability', 'Cost effectiveness']],
    ['Activities', ['Requirements', 'Design', 'Implementation', 'Validation', 'Support']],
    ['Principles', ['System design', 'Software design', 'Process support', 'Process management']]];
  function Cube({ ar }) {
    const steps = [
      { en: 'Top face: the <b>3 goals</b>. What we want.', ar: 'الوش اللي فوق: <b>3 أهداف</b>، يعني عايزين إيه.' },
      { en: 'Side face: the <b>5 activities</b>. What we do, in this order.', ar: 'الوش اللي على الجنب: <b>5 أنشطة</b>، يعني بنعمل إيه وبالترتيب ده.' },
      { en: 'Front face: the <b>4 principles</b>. The rules we follow.', ar: 'الوش اللي قدام: <b>4 مبادئ</b>، يعني القواعد اللي ماشيين عليها.' },
      { en: '<b>Look-alikes:</b> one word alone is an activity; two words together are a principle.', ar: '<b>المتشابهين</b>: الكلمة لوحدها activity، والكلمتين مع بعض principle.' }];
    const [i, ctl] = useSteps(4, 4200), f = k => 'sev3-face' + (i === k || (i === 3 && k > 0) ? ' sev3-on' : ''), lab = k => FACES[k][0] + ' (' + FACES[k][1].length + ')';
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>
      <svg className="sev3-svg" viewBox="0 0 310 170" role="img" aria-label="Fig. 1: a box with the faces goals, activities and principles">
        <polygon className=${f(0)} points="20,56 80,12 290,12 230,56" /><polygon className=${f(1)} points="230,56 290,12 290,120 230,164" /><rect className=${f(2)} x="20" y="56" width="210" height="108" />
        <text x="155" y="40" textAnchor="middle">${lab(0)}</text><text x="125" y="115" textAnchor="middle">${lab(2)}</text><text transform="translate(265,88) rotate(-90)" textAnchor="middle" style=${{ fontSize: '14px' }}>${lab(1)}</text></svg>
      <div style=${{ minHeight: '100px', marginTop: '8px' }}>${i < 3 ? html`<${G} c="1fr 1fr" gap=${5}>${FACES[i][1].map((x, j) => html`<${Bx} key=${j} s="on"><b>${x}</b></${Bx}>`)}</${G}>`
        : html`<${G} c="1fr 1fr" gap=${5}><b style=${{ fontSize: '.8rem' }}>Activity</b><b style=${{ fontSize: '.8rem' }}>Principle</b><${Bx} s="ok"><b>Design</b></${Bx}><${Bx} s="on"><b>System design, software design</b></${Bx}><${Bx} s="ok"><b>Support</b></${Bx}><${Bx} s="on"><b>Process support</b></${Bx}></${G}>`}</div></${Fg}>`;
  }

  /* ── section 2: the outside of each module first, then the inside ── */
  const MODS = [['Login', 'in: id, pass', 'out: ok', 'find id, compare'], ['Courses', 'in: course', 'out: hours', 'add hours, max 18'], ['Payment', 'in: amount', 'out: receipt', 'charge, save']];
  function Design({ ar }) {
    const steps = [
      { en: 'The requirements are ready. Our example: a university registration program.', ar: 'الـ requirements جاهزة. مثال من عندنا: برنامج تسجيل المواد في الجامعة.' },
      { en: '<b>Conceptual work:</b> the overall architecture. We cut the program into <b>modules</b>.', ar: 'الـ <b>conceptual work</b>: شكل الـ architecture كله. بنقسم البرنامج لـ <b>modules</b>.' },
      { en: 'We go on until the <b>interfaces of each module are fully defined</b>. This is the <b>outside</b>.', ar: 'بنكمل لحد ما <b>الـ interface بتاعة كل module تتحدد بالكامل</b>. وده <b>بره</b> الـ module.' },
      { en: '<b>Detailed design:</b> what happens <b>inside</b> each module. These are the <b>internal</b> module designs.', ar: 'الـ <b>detailed design</b>: إيه اللي بيحصل <b>جوه</b> كل module. وده الـ <b>internal</b> module design.' },
      { en: 'Implementation proceeds from the internal designs. "<b>External</b>" is the trap: the outside was already finished in the phase before.', ar: 'الـ implementation بيبدأ من التصميم الداخلي. وكلمة <b>external</b> هي الفخ، لأن اللي بره خلص في المرحلة اللي قبلها.' }];
    const [i, ctl] = useSteps(5, 4600);
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>
      <${Bx} s=${i === 0 ? 'on' : ''}><b>Registration program</b><small>online, at most 18 hours</small></${Bx}><${Dn} on=${i === 1} />
      <div style=${{ minHeight: '142px' }}>${i > 0 && html`<${G} c="1fr 1fr 1fr" gap=${5}>${MODS.map(m => html`<${Bx} key=${m[0]} s=${i === 1 ? 'on' : ''}><b>${m[0]}</b>
        <div style=${{ minHeight: '40px', fontSize: '.74rem', color: i === 2 ? 'var(--fig-k)' : null, fontWeight: i === 2 ? 700 : 500 }}>${i > 1 ? html`<div>${m[1]}</div><div>${m[2]}</div>` : 'outside ?'}</div>
        <div style=${{ minHeight: '52px', borderTop: '1.5px dashed var(--line)', paddingTop: '4px', fontSize: '.74rem', color: i >= 3 ? 'var(--fig-k)' : null, fontWeight: i >= 3 ? 700 : 500 }}>${i > 2 ? m[3] : 'inside ?'}</div></${Bx}>`)}</${G}>`}</div>
      <${Say} s=${i === 4 ? 'ok' : ''}>${['Requirements', 'Phase 1: architecture', 'Phase 1: interfaces (outside)', 'Phase 2: internal designs', 'internal designs → code'][i]}</${Say}></${Fg}>`;
  }

  /* ── section 3: the same mistake with validation throughout, and with validation only at the end ── */
  const STG = ['Requirement', 'Design', 'Implementation + integration', 'Completed product'], NEED = 18, WROTE = 8;
  const VAL = [
    { fix: 0, en: ['Our example: students need 18 hours, but somebody writes <b>8</b> in the requirement.', 'The requirement is validated with <b>both the users and designers</b>. Users: "this is not what we want". Designers: "18 can be built". Corrected here.', '<b>Throughout</b> design, implementation and integration: find errors, and stay in line with likely requirements changes.', 'The <b>final validation step</b> assures that the completed product <b>meets users\' needs</b>.'],
      ar: ['مثال من عندنا: الطلبة محتاجين 18 ساعة، بس حد كتب <b>8</b> في الـ requirement.', 'بنراجع الـ requirement مع <b>الـ users والـ designers</b>. الـ users قالوا مش ده اللي عايزينه، والـ designers قالوا الـ 18 ينفع تتعمل. فاتصلحت هنا.', '<b>طول</b> الـ design والـ implementation والـ integration: بنلاقي الأخطاء ونفضل ماشيين مع التغييرات.', '<b>الخطوة النهائية</b> بتأكد إن المنتج الكامل <b>بيلبي احتياج المستخدمين</b>.'] },
    { fix: 3, en: ['The same wrong <b>8</b>, but this team validates only at the end.', 'Nobody asked the users or the designers. The design is made for 8.', 'The code is written for 8 too. Everything looks fine.', 'Now the users say 18. The requirement, the design and the code must <b>all</b> be repaired.'],
      ar: ['نفس الغلطة <b>8</b>، بس الفريق ده بيعمل validation في الآخر بس.', 'محدش سأل الـ users ولا الـ designers. والـ design اتعمل على 8.', 'والكود كمان اتكتب على 8، وكله باين إنه تمام.', 'دلوقتي الـ users قالوا 18. فالـ requirement والـ design والكود <b>كلهم</b> لازم يتصلحوا.'] }];
  function ValRun({ ar, v, tabs }) {
    const steps = v.en.map((e, j) => ({ en: e, ar: v.ar[j] })), [i, ctl] = useSteps(4, 4800);
    // how far the work has reached at each step, and the number written in each stage
    const reach = v.fix === 0 ? [0, 0, 2, 3][i] : i, fixed = v.fix === 0 ? i >= 1 : false, num = fixed ? NEED : WROTE, late = v.fix === 3 && i === 3;
    const redo = v.fix === 0 ? 1 : STG.length - 1;
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>${tabs}
      <${G} c="1fr" gap=${4}>${STG.map((s, j) => { const here = j <= reach, bad = here && num !== NEED;
        return html`<${Bx} key=${s} l=${true} s=${!here ? 'dash' : bad ? 'bad' : 'ok'}><div style=${{ display: 'flex', justifyContent: 'space-between', gap: '6px' }}><b>${s}</b><span style=${{ whiteSpace: 'nowrap' }}>${here ? 'max ' + num + ' h ' + (bad ? '✗' : '✓') : '...'}</span></div></${Bx}>`; })}</${G}>
      <${Say} s=${late || (i === 0) ? 'bad' : 'ok'}>${i === 0 ? 'A wrong number is born' : late ? 'To repair: ' + redo + ' stages of work' : v.fix === 3 ? 'No validation yet' : i === 1 ? 'To repair: ' + redo + ' stage only' : i === 2 ? 'Checked at every stage' : 'Meets users\' needs'}</${Say}></${Fg}>`;
  }
  function Validate({ ar }) {
    const [k, setK] = useState(0);
    return html`<${ValRun} key=${k} ar=${ar} v=${VAL[k]} tabs=${html`<${Tabs} items=${['Throughout', 'Only at the end']} v=${k} set=${setK} />`} />`;
  }

  /* ── section 4: the software requirements come out of the system design activity ── */
  function SysDesign({ ar }) {
    const steps = [
      { en: 'Our example: a car park wants an automatic gate. This is a <b>whole system</b>, not only a program.', ar: 'مثال من عندنا: جراج عايز بوابة أوتوماتيك. ده <b>نظام كامل</b>، مش برنامج بس.' },
      { en: '<b>System design</b> partitions it into its essential elements. The software is only <b>one part</b>.', ar: 'الـ <b>system design</b> بيقسم النظام لأجزائه الأساسية. والـ software <b>جزء واحد</b> منهم.' },
      { en: 'Only now we know what the software must do: the <b>software requirements</b> came out of the <b>system design activity</b>.', ar: 'دلوقتي بس عرفنا الـ software مطلوب منه إيه. يعني الـ <b>software requirements</b> طلعت من الـ <b>system design activity</b>.' },
      { en: 'The gate works, and people work in a new way: they want to pay by phone. Needs are <b>fluid</b>, so we go round again: <b>iterative</b>.', ar: 'البوابة اشتغلت والناس غيرت طريقتها، وعايزين يدفعوا بالموبايل. الاحتياجات <b>بتتغير</b>، فبنلف تاني، يعني <b>iterative</b>.' }];
    const [i, ctl] = useSteps(4, 4600);
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>
      <${Bx} s=${i === 0 || i === 3 ? 'on' : ''}><b>Whole system: a car park gate</b><small>${i === 3 ? '+ pay by phone' : 'opens only for a paid card'}</small></${Bx}>
      <${Dn} on=${i === 1 || i === 3}>${i === 3 ? '↓ system design, again' : '↓ system design'}</${Dn}>
      <div style=${{ minHeight: '72px' }}>${i > 0 && html`<${G} c="1fr 1fr 1fr" gap=${5}><${Bx} s=${i === 1 ? 'on' : ''}><b>Hardware</b><small>card reader, motor</small></${Bx}><${Bx} s="on"><b>Software</b><small>${i > 1 ? 'decides' : 'does what?'}</small></${Bx}><${Bx} s=${i === 1 ? 'on' : ''}><b>People</b><small>one guard</small></${Bx}></${G}>`}</div>
      <${Dn} on=${i > 1} />
      <${Bx} l=${true} s=${i > 1 ? 'ok' : 'dash'} h=${84}><b>Software requirements</b>${i > 1 ? html`<div>1. Read the card number</div><div>2. If paid, tell the motor to open</div><div>${i > 2 ? html`<b>3. Accept a phone payment (new)</b>` : '3. If not, call the guard'}</div>` : 'nobody can write them yet'}</${Bx}></${Fg}>`;
  }

  /* ── section 4: a late change when the hardware is frozen, and when both are designed together ── */
  const FRZ = [
    { hw: ['design', 'design', 'frozen', 'frozen'], sw: ['', 'start', 'design', 'design'], to: ['sw'],
      en: ['<b>Common practice:</b> the hardware design is <b>frozen</b> before the software design is completed.', 'A <b>late system change</b> arrives.', 'The hardware is closed, so the change must be implemented <b>in the software</b>.'],
      ar: ['<b>العادة المنتشرة</b>: تصميم الـ hardware <b>بيتثبت</b> قبل ما تصميم الـ software يخلص.', 'وصل <b>تغيير متأخر</b> في النظام.', 'الـ hardware مقفول، فالتغيير لازم يتعمل <b>في الـ software</b>.'] },
    { hw: ['design', 'design', 'design', 'design'], sw: ['design', 'design', 'design', 'design'], to: ['hw', 'sw'],
      en: ['New software <b>and</b> new hardware: a <b>coordinated and concurrent</b> design effort is usually needed.', 'The same late change arrives.', 'Both designs are still open, so the two teams can choose the better place (a <b>trade-off</b>).'],
      ar: ['الـ software جديد والـ hardware جديد: غالبًا لازم الاتنين يتصمموا <b>في نفس الوقت وبتنسيق</b>.', 'وصل نفس التغيير المتأخر.', 'التصميمين لسه مفتوحين، فالفريقين يختاروا المكان الأنسب (<b>trade-off</b>).'] }];
  function FreezeRun({ ar, v, tabs }) {
    const steps = v.en.map((e, j) => ({ en: e, ar: v.ar[j] })), [i, ctl] = useSteps(3, 4400);
    const row = (nm, k) => html`<${React.Fragment}><div style=${{ alignSelf: 'center', fontWeight: 700 }}>${nm}</div>${v[k].map((c, j) => html`<${Bx} key=${j} h=${34} s=${i === 2 && j === 3 && v.to.includes(k) ? 'on' : c === 'frozen' ? 'bad' : c === '' ? 'dash' : ''}><small style=${{ color: 'var(--ink)' }}>${i === 2 && j === 3 && v.to.includes(k) ? 'change' : c || '-'}</small></${Bx}>`)}</${React.Fragment}>`;
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>${tabs}
      <div className="sev3-fz"><${G} c="66px 1fr 1fr 1fr 1fr" gap=${3}><div></div><div></div><div></div><div style=${{ gridColumn: 'span 2', minHeight: '20px', textAlign: 'right', fontWeight: 700, color: 'var(--fig-k)' }}>${i > 0 ? 'late change ↓' : ''}</div>${row('Hardware', 'hw')}${row('Software', 'sw')}</${G}></div>
      <p style=${{ textAlign: 'right', fontSize: '.75rem', color: 'var(--graphite)' }}>time →</p>
      <${Say} s=${i === 2 && v.to.length > 1 ? 'ok' : ''}>${i < 2 ? '' : 'The change goes to: ' + v.to.map(x => ({ hw: 'hardware', sw: 'software' })[x]).join(' or ')}</${Say}></${Fg}>`;
  }
  function Freeze({ ar }) {
    const [k, setK] = useState(0);
    return html`<${FreezeRun} key=${k} ar=${ar} v=${FRZ[k]} tabs=${html`<${Tabs} items=${['Freeze hardware first', 'Design both together']} v=${k} set=${setK} />`} />`;
  }

  /* ── section 5: five considerations, the same program without and with each one ── */
  const TAXED = [['Cart', 'Bill', 'Report', 'Refund'], ['Tax']]; // files that hold a tax rule: scattered, localized
  const FIVE = [
    ['Modularity', ['Shop: one block', 'cart, payment, stock all mixed'], ['Cart', 'Payment', 'Stock'], 'how systems should be structured',
      '<b>Modularity</b> defines how software systems <b>should</b> be structured. Trap: "shouldn\'t".', 'الـ <b>modularity</b> بتحدد الأنظمة <b>should</b> تتبني إزاي. والفخ كلمة <bdi dir="ltr">shouldn\'t</bdi>.'],
    ['Abstraction and information hiding', ['Circle, Square: strangers', 'outside code sets r = -5: accepted'], ['Shape = Circle, Square', 'r is private: no access'], 'unessential information: inaccessible',
      'What is common becomes <b>Shape</b>; the inside is made <b>inaccessible</b>. Trap: "accessible".', 'المشترك بقى <b>Shape</b>، واللي جوه بقى <b>inaccessible</b> يعني محدش يوصله. والفخ كلمة accessible.'],
    ['Localization', ['tax rule in: ' + TAXED[0].join(', '), 'change it: ' + TAXED[0].length + ' files'], ['tax rule in: ' + TAXED[1].join(', '), 'change it: ' + TAXED[1].length + ' file'], 'related things: close together',
      '<b>Localization</b> brings related things into <b>physical proximity</b>, so the effect of a change stays in one place.', 'الـ <b>localization</b> بيقرب الحاجات المرتبطة من بعض (<b>physical proximity</b>)، فتأثير التغيير بيفضل في مكان واحد.'],
    ['Uniformity', ['getTotal()', 'read_tax()', 'PRICE()'], ['getTotal()', 'getTax()', 'getPrice()'], 'ensures consistency',
      '<b>Uniformity</b> ensures <b>consistency</b>: one style everywhere.', 'الـ <b>uniformity</b> بتضمن الـ <b>consistency</b>، يعني نفس الأسلوب في كل مكان.'],
    ['Conformability', ['add(hours)', 'is add(25) right? Nobody can say'], ['add(hours), 0 to 18', 'add(25) is wrong: we can check'], 'what we need to verify is written',
      '<b>Conformability</b> ensures that information needed to <b>verify correctness</b> has been stated <b>explicitly</b>.', 'الـ <b>conformability</b> بتضمن إن المعلومات اللي محتاجينها عشان <b>نتأكد إن البرنامج صح</b> مكتوبة <b>بوضوح</b>.']];
  function Five({ ar }) {
    const steps = FIVE.map(f => ({ en: f[4], ar: f[5] })), [i, ctl] = useSteps(5, 5000), f = FIVE[i];
    const side = (t, a, s) => html`<div><p style=${{ textAlign: 'center', fontWeight: 700, marginBottom: '4px' }}>${t}</p><${G} c="1fr" gap=${4}>${a.map((x, j) => html`<${Bx} key=${j} s=${s}>${x}</${Bx}>`)}</${G}></div>`;
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>
      <${Bx} s="on"><b>${(i + 1) + '. ' + f[0]}</b></${Bx}>
      <div style=${{ minHeight: '158px', marginTop: '8px' }}><${G} c="1fr 1fr" gap=${8}>${side('Without', f[1], 'bad')}${side('With', f[2], 'ok')}</${G}></div>
      <${Say}>${f[3]}</${Say}></${Fg}>`;
  }

  /* ── section 6: how much of the life cycle does the support cover? ── */
  const LC = ['Early requirements', 'Design', 'Implementation', 'Early test', 'Final test', 'Field support'];
  function Tools({ ar }) {
    const steps = [
      { on: ['Implementation'], say: 'A small private aid', en: 'At first: <b>small private aids</b>. One person, one task.', ar: 'في الأول: <b>أدوات صغيرة شخصية</b>. شخص واحد ومهمة واحدة.' },
      { on: LC, say: 'The full life cycle', en: 'Now: <b>large-scale support environments</b> for entire teams. They include the <b>full</b> life cycle, from <b>early requirements</b> through <b>final test and field support</b>.', ar: 'دلوقتي: <b>بيئات دعم large-scale</b> لفريق كامل. وفيها الـ life cycle <b>كاملة</b>، من <b>early requirements</b> لحد <b>final test and field support</b>.' },
      { on: LC.filter(x => x !== 'Final test'), say: 'The exam trap', en: '"... through <b>early test</b> and field support": read like this, the <b>final test</b> has no support. The sentence is <b>false</b>.', ar: 'لو كتبوا <b>early test</b> بدل final test، يبقى الـ <b>final test</b> من غير دعم. والجملة <b>False</b>.' }];
    const [i, ctl] = useSteps(3, 5000), s = steps[i], n = s.on.length;
    return html`<${Fg} ar=${ar} steps=${steps.map(x => ({ en: x.en, ar: x.ar }))} i=${i} ctl=${ctl}>
      <${G} c="1fr" gap=${4}>${LC.map(x => { const c = s.on.includes(x); return html`<${Bx} key=${x} l=${true} s=${c ? 'ok' : i === 2 ? 'bad' : 'dash'}><div style=${{ display: 'flex', justifyContent: 'space-between' }}><b>${x}</b><span>${c ? 'supported ✓' : i === 2 ? 'missing ✗' : '-'}</span></div></${Bx}>`; })}</${G}>
      <${Say} s=${i === 2 ? 'bad' : i === 1 ? 'ok' : ''}>${s.say + ': ' + n + ' of ' + LC.length}</${Say}></${Fg}>`;
  }

  /* ── section 8: Fig. 2 as a staircase you climb ── */
  const LEV = [['Initial', 'Unpredictable and poorly controlled'], ['Repeatable', 'Previously mastered tasks can be repeated'], ['Defined', 'Process characterized, fairly well understood'], ['Managed', 'Process measured and controlled'], ['Optimizing', 'Focus on process improvement']];
  const ADD = ['Basic management control', 'Process definitions', 'Process measurement', 'Process control'];
  function Maturity({ ar }) {
    const [has, setHas] = useState([false, false, false, false]);
    let n = 0; while (n < 4 && has[n]) n++;             // the level is the number of additions without a gap, plus 1
    const extra = has.some((x, j) => x && j > n), miss = ADD[n];
    const en = n === 4 ? 'All four are there: <b>level 5, optimizing</b>, the highest level.' : extra ? 'A higher step is ready, but <b>' + miss.toLowerCase() + '</b> is missing, so the company stays at <b>level ' + (n + 1) + '</b>.' : 'Tap what the company has. To climb from level ' + (n + 1) + ' to level ' + (n + 2) + ' it needs <b>' + miss.toLowerCase() + '</b>.';
    const a = n === 4 ? 'الأربعة موجودين: <b>المستوى 5 وهو optimizing</b>، وده أعلى مستوى.' : extra ? 'فيه حاجة أعلى جاهزة، بس ناقص الـ <b>' + miss.toLowerCase() + '</b>، فالشركة لسه في <b>المستوى ' + (n + 1) + '</b>.' : 'دوس على اللي عند الشركة. عشان تطلع من المستوى ' + (n + 1) + ' للمستوى ' + (n + 2) + ' محتاجة الـ <b>' + miss.toLowerCase() + '</b>.';
    return html`<figure className="fig"><div className="fig-stage"><div className="sev3-w" dir="ltr">
      <svg className="sev3-svg" viewBox="0 0 310 132" role="img" aria-label=${'Staircase of five levels. The company is at level ' + (n + 1)}>
        ${LEV.map((l, j) => { const h = 22 + j * 19; return html`<g key=${j}><rect className=${'sev3-face' + (j <= n ? ' sev3-on' : '')} x=${5 + j * 60} y=${130 - h} width="60" height=${h} /><text x=${35 + j * 60} y="124" textAnchor="middle">${j + 1}</text></g>`; })}
        <circle cx=${35 + n * 60} cy=${130 - (22 + n * 19) - 13} r="9" fill="var(--fig-k)" /></svg>
      <${Bx} s="on" h=${52}><b>${'Level ' + (n + 1) + ': ' + LEV[n][0]}</b><small style=${{ color: 'var(--ink)' }}>${LEV[n][1]}</small></${Bx}>
      <div style=${{ height: '7px' }}></div>
      <div className="sev3-tabs" style=${{ gridTemplateColumns: '1fr 1fr', marginBottom: 0 }}>${ADD.map((x, j) => html`<button key=${j} aria-pressed=${String(has[j])} onClick=${() => setHas(has.map((v, q) => q === j ? !v : v))}>${(has[j] ? '✓ ' : '+ ') + x}</button>`)}</div></div></div>
      <${Cap} en=${en} ar=${a} showAr=${ar} /></figure>`;
  }

  /* ── section 11: specification → design → code → documentation, one broken link at a time ── */
  const JOB = ['Register', 'Max 18 h', 'Payment'], COL = ['Spec', 'Design', 'Code', 'Docs'];
  const RUN = [
    { f: {}, en: 'Every part passed through all four.', ar: 'كل جزء عدى على الأربعة صح.', end: ['<b>Reliable:</b> it is correct, meets its initial specifications, and performs as specified.', '<b>كده reliable</b>: صح، وبيحقق الـ specifications الأولية، وبيشتغل زي ما اتكتب.'] },
    { f: { d: 1 }, end: ['The design <b>skipped a part</b> of the specification, so nobody coded it. Rule 2: the design implements <b>all parts</b> of the specification.', 'الـ design <b>ساب جزء</b> من الـ specification، فمحدش كتب له كود. القاعدة التانية: الـ design ينفذ <b>كل الأجزاء</b>.'] },
    { f: { c: 2 }, end: ['The design is complete, but one part was <b>never coded</b>. Rule 3: all parts of the design are <b>actually implemented</b>.', 'الـ design كامل، بس فيه جزء <b>متكتبش له كود</b>. القاعدة التالتة: كل أجزاء الـ design <b>تتنفذ فعلًا</b>.'] },
    { f: { m: 1 }, end: ['The program is right, but the document says 20 hours. Rule 4: the documentation <b>must</b> describe system facilities <b>correctly</b>.', 'البرنامج صح، بس الـ documentation كاتبة 20 ساعة. القاعدة الرابعة: <b>لازم</b> توصف إمكانيات النظام <b>صح</b>.'] }];
  function RelRun({ ar, v, tabs }) {
    const steps = [
      { en: 'Understand the <b>environment</b> and prepare a <b>specification</b>. Ours has three parts.', ar: 'نفهم <b>البيئة</b> ونكتب <b>specification</b>. بتاعتنا فيها تلات أجزاء.' },
      { en: 'The <b>design</b> should implement all parts of the specification.', ar: 'الـ <b>design</b> المفروض ينفذ كل أجزاء الـ specification.' },
      { en: 'The <b>implementation</b> is a correct mapping of the design into a programming language.', ar: 'الـ <b>implementation</b> بيحوّل الـ design صح للغة البرمجة.' },
      { en: v.end[0], ar: v.end[1] }];
    const [i, ctl] = useSteps(4, 4400);
    const cell = (r, c) => { const spec = true, d = spec && v.f.d !== r, k = d && v.f.c !== r, m = v.f.m !== r && k; return [spec, d, k, m][c]; };
    const bad = JOB.some((_, r) => !cell(r, 3)), H = x => html`<div style=${{ textAlign: 'center', fontWeight: 700, fontSize: '.75rem' }}>${x}</div>`;
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>${tabs}
      <${G} c="74px 1fr 1fr 1fr 1fr" gap=${4}><div></div>${COL.map(c => html`<${React.Fragment} key=${c}>${H(c)}</${React.Fragment}>`)}
        ${JOB.map((j, r) => html`<${React.Fragment} key=${j}><div style=${{ alignSelf: 'center', fontWeight: 700 }}>${j}</div>${COL.map((c, q) => html`<${Bx} key=${q} h=${32} s=${q > i ? 'dash' : cell(r, q) ? 'ok' : 'bad'}>${q > i ? '' : cell(r, q) ? '✓' : q === 3 && v.f.m === r ? '20 ✗' : '✗'}</${Bx}>`)}</${React.Fragment}>`)}</${G}>
      <${Say} s=${i < 3 ? '' : bad ? 'bad' : 'ok'}>${i < 3 ? '' : bad ? 'Not reliable: one link is broken' : 'Reliable'}</${Say}></${Fg}>`;
  }
  function Reliable({ ar }) {
    const [k, setK] = useState(0);
    return html`<${RelRun} key=${k} ar=${ar} v=${RUN[k]} tabs=${html`<${Tabs} two=${true} items=${['All match', 'Design skips a part', 'A part is not coded', 'Wrong document']} v=${k} set=${setK} />`} />`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'se-3-cube': Cube, 'se-3-design': Design, 'se-3-validate': Validate, 'se-3-sysdesign': SysDesign, 'se-3-freeze': Freeze, 'se-3-five': Five, 'se-3-tools': Tools, 'se-3-maturity': Maturity, 'se-3-reliable': Reliable });
})();

/* ── part L4 ── */
/* ── part L4 ── */
// Software Engineering visuals, Lecture 4: DevOps, requirements, the SRS, decision trees and tables. Everything comes from the lecture's notes; our own examples say so.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar } = window.FIGKIT;
  const CSS = `
.sev4-w{ max-width:440px; margin:0 auto; color:var(--ink); font-size:.84rem; line-height:1.32; }
.sev4-w p{ margin:0; }
.sev4-tabs{ display:grid; gap:5px; margin-bottom:8px; }
.sev4-tabs button, .sev4-act{ font:700 .8rem/1.2 var(--body); min-height:34px; padding:4px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; min-width:0; }
.sev4-tabs button[aria-pressed="true"], .sev4-act[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.sev4-act:disabled{ opacity:.5; cursor:default; }
.sev4-g{ display:grid; gap:6px; align-items:stretch; }
.sev4-bx{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:5px 7px; text-align:center; min-width:0; overflow-wrap:break-word; transition:background .35s, border-color .35s; }
.sev4-bx b{ display:block; } .sev4-bx small{ display:block; font-size:.76rem; line-height:1.3; color:var(--graphite); }
.sev4-bx.sev4-l{ text-align:left; }
.sev4-bx.sev4-on{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 17%, var(--paper)); box-shadow:0 0 0 1px var(--fig-k); }
.sev4-bx.sev4-ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 14%, var(--paper)); box-shadow:0 0 0 1px var(--ok); }
.sev4-bx.sev4-bad{ border-color:var(--pen); background:color-mix(in srgb, var(--pen) 11%, var(--paper)); box-shadow:0 0 0 1px var(--pen); }
.sev4-chips{ display:flex; flex-wrap:wrap; gap:4px; justify-content:center; margin-top:4px; } .sev4-chips span{ border:1.5px solid var(--fig-k); border-radius:99px; padding:1px 9px; font-weight:700; font-size:.78rem; background:var(--paper); }
.sev4-say{ min-height:34px; display:grid; place-items:center; text-align:center; font-weight:700; margin-top:7px !important; }
.sev4-say.sev4-k{ color:var(--fig-k); } .sev4-say.sev4-bad{ color:var(--pen); } .sev4-say.sev4-ok{ color:var(--ok); }
.sev4-dt{ display:grid; border:1.5px solid var(--line); border-radius:8px; overflow:hidden; background:var(--paper); }
.sev4-dt > span{ font-size:.75rem; line-height:1.25; padding:3px 1px; border-top:1px solid var(--line); text-align:center; min-width:0; transition:background .35s; } .sev4-dt > span.sev4-n{ text-align:left; padding-left:6px; font-weight:600; }
.sev4-dt > span.sev4-hd{ border-top:0; font-weight:800; background:var(--paper-2); } .sev4-dt > span.sev4-cut{ border-top:2px solid var(--ink); }
.sev4-dt > span.sev4-on{ background:color-mix(in srgb, var(--fig-k) 22%, var(--paper)); font-weight:800; } .sev4-dt > span.sev4-ok{ background:color-mix(in srgb, var(--ok) 20%, var(--paper)); font-weight:800; }
.sev4-svg{ display:block; width:100%; height:auto; max-width:400px !important; margin:0 auto; } .sev4-svg text{ font:700 14.5px var(--body); }
@media (prefers-reduced-motion: reduce){ .sev4-bx, .sev4-dt > span{ transition:none; } }
`;
  if (!document.getElementById('sev4-css')) { const s = document.createElement('style'); s.id = 'sev4-css'; s.textContent = CSS; document.head.appendChild(s); }
  const Bx = ({ s, l, children }) => html`<div className=${'sev4-bx' + (s ? ' sev4-' + s : '') + (l ? ' sev4-l' : '')}>${children}</div>`;
  const G = ({ c, children, gap }) => html`<div className="sev4-g" style=${{ gridTemplateColumns: c, gap: gap || null }}>${children}</div>`;
  const Say = ({ s, children }) => html`<p className=${'sev4-say' + (s ? ' sev4-' + s : '')}>${children}</p>`;
  const Tabs = ({ items, v, set, n }) => html`<div className="sev4-tabs" style=${{ gridTemplateColumns: `repeat(${n || items.length}, minmax(0,1fr))` }}>${items.map((x, j) => html`<button key=${j} aria-pressed=${String(v === j)} onClick=${() => set(j)}>${x}</button>`)}</div>`;
  // a stepper, and a free one (you press, the caption follows)
  const Fg = ({ ar, steps, i, ctl, children }) => html`<figure className="fig"><div className="fig-stage"><div className="sev4-w" dir="ltr">${children}</div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  const Free = ({ ar, cap, children }) => html`<figure className="fig"><div className="fig-stage"><div className="sev4-w" dir="ltr">${children}</div></div><${Cap} en=${cap[0]} ar=${cap[1]} showAr=${ar} /></figure>`;
  // a decision table: rows = [name, cells..., cut?]; mark(col, row) gives a class for a cell
  const DT = ({ head, rows, w, cut, mark }) => html`<div className="sev4-dt" style=${{ gridTemplateColumns: `minmax(0,1fr) repeat(${head.length}, ${w}px)` }}>
      <span className="sev4-n sev4-hd">Rule</span>${head.map((h, j) => html`<span key=${'h' + j} className="sev4-hd">${h}</span>`)}
      ${rows.map((r, i) => r.map((c, j) => { const m = j > 0 && mark ? mark(j - 1, i) : ''; return html`<span key=${i + '-' + j} className=${(j ? '' : 'sev4-n') + (i === cut ? ' sev4-cut' : '') + (m ? ' sev4-' + m : '')}>${c}</span>`; }))}</div>`;

  // the DevOps infinity loop drawn as on the slide: two rings and a crossed middle (Release passes over Plan)
  const LP = [
    { n: 'PLAN', c: '#c0322b', tools: [] }, { n: 'CODE', c: '#1d6fb8', arc: [78, -45, -135], tools: ['Confluence', 'Jira', 'Git'] },
    { n: 'BUILD', c: '#15803d', arc: [78, -135, -225], tools: ['sbt', 'Maven'] }, { n: 'TEST', c: '#b45309', arc: [78, 135, 45], tools: ['Selenium', 'JUnit'] },
    { n: 'RELEASE', c: '#15803d', tools: ['Jenkins', 'Codeship'] }, { n: 'DEPLOY', c: '#b45309', arc: [242, -135, -45], tools: ['DC/OS', 'Docker', 'AWS'] },
    { n: 'OPERATE', c: '#c0322b', arc: [242, -45, 45], tools: ['Chef', 'Ansible', 'Kubernetes'] }, { n: 'MONITOR', c: '#1d6fb8', arc: [242, 45, 135], tools: ['Nagios', 'Splunk', 'Datadog'] }];
  const CW = { I: 0.34, M: 0.9, O: 0.8, D: 0.76, P: 0.68, R: 0.7, N: 0.76, U: 0.74, C: 0.74, E: 0.62, L: 0.58, T: 0.64, A: 0.74, Y: 0.68, B: 0.7, S: 0.66 };   // letter widths of the bold font, in em
  const LR = 58, LY = 78, rad = a => a * Math.PI / 180, r1 = v => Math.round(v * 10) / 10;
  const lpt = (cx, a, r) => [r1(cx + r * Math.cos(rad(a))), r1(LY + r * Math.sin(rad(a)))];
  const larc = (cx, a, b, r) => `M${lpt(cx, a, r).join(' ')} A${r} ${r} 0 0 ${b > a ? 1 : 0} ${lpt(cx, b, r).join(' ')}`;
  // on = the lit stage (-1: all of them), show(j) = is the name written yet, side = write Dev / Ops in the rings
  function Loop({ on = -1, show = () => true, side }) {
    const dim = j => on >= 0 && on !== j, col = j => dim(j) ? `color-mix(in srgb, ${LP[j].c} 26%, var(--paper))` : LP[j].c;
    const ink = j => ({ fill: dim(j) ? 'var(--ink)' : '#fff', font: '700 14px var(--body)' });
    const band = j => html`<path key=${'b' + j} d=${LP[j].arc ? larc(LP[j].arc[0], LP[j].arc[1], LP[j].arc[2], LR) : j ? 'M119 119 L201 37' : 'M201 119 L119 37'} fill="none" strokeWidth="32" style=${{ stroke: col(j) }} />`;
    const tip = j => { const a = LP[j].arc, s = a && a[2] > a[1] ? 1 : -1, p = a ? lpt(a[0], a[2], LR) : j ? [201, 37] : [119, 37], q = Math.SQRT1_2, d = a ? [-s * Math.sin(rad(a[2])), s * Math.cos(rad(a[2]))] : j ? [q, -q] : [-q, -q];
      const pts = [[p[0] - d[1] * 16, p[1] + d[0] * 16], [p[0] + d[0] * 10, p[1] + d[1] * 10], [p[0] + d[1] * 16, p[1] - d[0] * 16]].map(v => v.map(r1).join(' '));
      return html`<path key=${'t' + j} d=${'M' + pts.join(' L')} strokeWidth="2" style=${{ fill: col(j), stroke: 'var(--paper)' }} />`; };
    const word = j => { const w = show(j) ? LP[j].n : '?', a = LP[j].arc;
      if (!a) return html`<text key=${'w' + j} textAnchor="middle" transform=${j ? 'translate(163.5 81.5) rotate(-45)' : 'translate(127.5 52.5) rotate(45)'} style=${ink(j)}>${w}</text>`;
      // letters are placed one by one along the ring; k: which way the word is read, up: 1 when the letters point away from the middle
      const k = j === 1 || j === 5 || j === 6 ? 1 : -1, r = LR - 5 * k, W = [...w].map(c => CW[c] || 0.68), all = W.reduce((x, y) => x + y, 0);
      let at = (a[1] + a[2]) / 2 + (a[2] > a[1] ? 5 : -5) - k * all * 7 * 180 / Math.PI / LR;
      return html`<g key=${'w' + j}>${[...w].map((c, i) => { const g = at + k * W[i] * 7 * 180 / Math.PI / LR; at += k * W[i] * 14 * 180 / Math.PI / LR; const p = lpt(a[0], g, r);
        return html`<text key=${i} textAnchor="middle" transform=${`translate(${p[0]} ${p[1]}) rotate(${r1(g + 90 * k)})`} style=${ink(j)}>${c}</text>`; })}</g>`; };
    return html`<svg viewBox="0 0 320 156" role="img" aria-label="Infinity loop: Plan, Code, Build, Test, Release, Deploy, Operate, Monitor, and back to Plan. Release crosses over Plan in the middle." style=${{ display: 'block', width: '100%', height: 'auto', maxWidth: '420px', margin: '0 auto' }}>
      ${[0, 1, 2, 3, 5, 6, 7].map(band)}<path d="M125 113 L195 43" fill="none" strokeWidth="37" style=${{ stroke: 'var(--paper)' }} />${band(4)}${[0, 1, 2, 3, 4, 5, 6, 7].map(tip)}${[0, 1, 2, 3, 4, 5, 6, 7].map(word)}
      ${side && [['Dev ‡', 78], ['Ops ‡', 242]].map(([s, x]) => html`<text key=${s} x=${x} y="83" textAnchor="middle" style=${{ fill: 'var(--ink)', font: '800 16px var(--body)' }}>${s}</text>`)}</svg>`;
  }

  /* ── section 0: stage by stage round the loop, with the tools of the slide ── */
  const WHAT = [['Decide the features and tasks of the next release', 'بنحدد الـ features والشغل بتاع النسخة الجاية'], ['Write the code and keep its versions', 'بنكتب الكود ونحتفظ بنسخه'], ['Compile and package the code into a runnable product', 'بنحوّل الكود لبرنامج جاهز يشتغل'], ['Run automatic tests on the build', 'بنشغّل اختبارات آلية على الـ build'],
    ['Approve and prepare the version to go out', 'بنوافق على النسخة ونجهزها للنزول'], ['Put the version into production', 'بننزّل النسخة للـ production'], ['Configure and run the system for its users', 'بنظبط السيستم ونشغّله للمستخدمين'], ['Watch the running system and collect feedback', 'بنراقب السيستم وهو شغال ونجمع feedback']];
  const WHERE = [['in the middle, going up to Code', 'في النص، طالعة لـ Code'], ['top of the left ring', 'فوق في الحلقة الشمال'], ['left side of the left ring', 'على شمال الحلقة الشمال'], ['bottom of the left ring', 'تحت في الحلقة الشمال'], ['in the middle, over Plan, going up to Deploy', 'في النص فوق Plan، طالعة لـ Deploy'], ['top of the right ring', 'فوق في الحلقة اليمين'], ['right side of the right ring', 'على يمين الحلقة اليمين'], ['bottom of the right ring', 'تحت في الحلقة اليمين']];
  function DevOpsLoop({ ar }) {
    const steps = LP.map((s, j) => ({ en: `<b>${j + 1}. ${s.n[0] + s.n.slice(1).toLowerCase()}</b> (${WHERE[j][0]}). ${WHAT[j][0]} ‡.`, ar: `المرحلة ${j + 1} (${WHERE[j][1]}): ${WHAT[j][1]} ‡.` }))
      .concat([{ en: 'Monitor sends its feedback to <b>Plan</b>, and the loop starts again: it <b>never ends</b>. (Dev and Ops are not printed on the slide ‡.)', ar: 'الـ feedback بتاع Monitor بيرجع لـ <b>Plan</b> والدورة تبدأ من تاني: <b>مش بتخلص</b>. (كلمتين Dev و Ops مش مكتوبين في السلايد ‡.)' }]);
    const [i, ctl] = useSteps(9, 3800), s = LP[i];
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}><${Loop} on=${s ? i : -1} side=${!s} />
      <div style=${{ minHeight: '66px', marginTop: '8px' }}><${Bx} s="on"><b>${s ? 'Tools on the slide' : 'Eight stages, no end'}</b><div className="sev4-chips">${s ? (s.tools.length ? s.tools.map(x => html`<span key=${x}>${x}</span>`) : 'none: no line leaves Plan') : 'Monitor → Plan → Code → ...'}</div></${Bx}></div></${Fg}>`;
  }

  /* ── section 1: six features, DevOps against Agile ── */
  const VS = [
    ['Agility', 'in both Development and Operations', 'in only Development', 'Agile makes <b>development</b> agile. DevOps extends it to <b>operations</b>.', 'الـ Agile مرن في الـ <b>development</b> بس، والـ DevOps بيمد ده للـ <b>operations</b>.'],
    ['Processes / Practices', 'processes such as CI, CD, CT', 'practices such as Agile Scrum, Agile Kanban', 'CI, CD, CT ‡: continuous integration, delivery or deployment, testing.', 'الحروف CI و CD و CT ‡ يعني integration و delivery أو deployment و testing بشكل مستمر.'],
    ['Key focus area', 'timeliness and quality have equal priority', 'timeliness is the main priority', 'In DevOps time and quality are <b>equal</b>. In Agile <b>time</b> comes first.', 'في الـ DevOps الوقت والجودة <b>متساويين</b>. وفي الـ Agile <b>الوقت</b> الأول.'],
    ['Release cycles', 'smaller, with immediate feedback', 'smaller', '<b>Trap:</b> small cycles are in both. DevOps adds the <b>immediate</b> feedback.', 'خد بالك: الـ cycles الصغيرة في الاتنين. الـ DevOps بيزود إن الـ feedback <b>فوري</b>.'],
    ['Source of feedback', 'from self (monitoring tools)', 'from customers', 'Who tells us? The <b>monitoring tools</b>, or the <b>customers</b>.', 'مين بيبلغنا؟ <b>أدوات المراقبة</b> في الـ DevOps، و<b>العملاء</b> في الـ Agile.'],
    ['Scope of work', 'agility and need for automation', 'agility only', 'DevOps = agility <b>plus automation</b>.', 'الـ DevOps يعني agility <b>وفوقها automation</b>.']];
  function VsAgile({ ar }) {
    const steps = VS.map(r => ({ en: r[3], ar: r[4] })), [i, ctl] = useSteps(6, 4200), r = VS[i];
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>
      <${G} c="1fr 1fr" gap="4px">${VS.map((x, j) => html`<${Bx} key=${j} s=${j === i ? 'on' : ''}><span style=${{ fontWeight: 700, fontSize: '.78rem' }}>${j + 1}. ${x[0]}</span></${Bx}>`)}</${G}>
      <div style=${{ height: '8px' }}></div>
      <div className="sev4-g" style=${{ gridTemplateColumns: '1fr 1fr', minHeight: '92px' }}><${Bx} s="ok"><b>DevOps</b>${r[1]}</${Bx}><${Bx}><b>Agile</b>${r[2]}</${Bx}></div></${Fg}>`;
  }

  /* ── section 5: functional or non-functional? the eight sentences of the slide's table ── */
  const SENT = [['The system shall process credit card payments.', 0, 'a new ability: pay', 'قدرة جديدة: الدفع'], ['The checkout transaction must complete in under 3 seconds.', 1, 'a limit on speed', 'حد للسرعة'], ['Users can search the catalog using keywords.', 0, 'a new ability: search', 'قدرة جديدة: البحث'], ['The search feature must handle 10,000 concurrent users.', 1, 'a limit on the number of users', 'حد لعدد المستخدمين'],
    ['Users can reset their passwords via email link.', 0, 'a new ability: reset a password', 'قدرة جديدة: تغيير الباسورد'], ['User passwords must never be stored in plain text.', 1, 'about safety, not a new ability', 'كلام عن الأمان مش قدرة جديدة'], ['The system shall support multi-language display.', 0, 'a new ability: translate', 'قدرة جديدة: الترجمة'], ['The user interface must comply with WCAG 2.1 guidelines.', 1, 'about ease of use', 'كلام عن سهولة الاستخدام']];
  function WhatHow({ ar }) {
    const [k, setK] = useState(0), [a, setA] = useState({}), s = SENT[k], p = a[k], done = p != null, ok = p === s[1], right = SENT.filter((x, j) => a[j] === x[1]).length;
    const cap = !done ? ['Read the sentence. Is it <b>what</b> the system does, or <b>how</b> it behaves?', 'اقرا الجملة: دي بتقول السيستم <b>بيعمل إيه</b> ولا <b>بيتصرف إزاي</b>؟']
      : [`${ok ? 'Right.' : 'Not quite.'} It is <b>${s[1] ? 'non-functional' : 'functional'}</b>: ${s[2]}.`, `${ok ? 'صح.' : 'لأ.'} دي <b>${s[1] ? 'non-functional' : 'functional'}</b>: ${s[3]}.`];
    return html`<${Free} ar=${ar} cap=${cap}><${Tabs} n=${8} items=${SENT.map((x, j) => (a[j] == null ? '' : a[j] === x[1] ? '✓' : '✗') || j + 1)} v=${k} set=${setK} />
      <p style=${{ fontWeight: 700, color: 'var(--graphite)' }}>${['Checkout', 'Search', 'Security', 'Usability'][k >> 1]}</p>
      <div style=${{ minHeight: '62px' }}><${Bx} l=${true} s=${done ? (ok ? 'ok' : 'bad') : 'on'}><b>${s[0]}</b></${Bx}></div>
      <div className="sev4-g" style=${{ gridTemplateColumns: '1fr 1fr', marginTop: '7px' }}>${['Functional (what)', 'Non-functional (how)'].map((x, j) => html`<button key=${j} className="sev4-act" aria-pressed=${String(p === j)} onClick=${() => setA(Object.assign({}, a, { [k]: j }))}>${x}</button>`)}</div>
      <${Say} s="k">${right} / 8 right</${Say}></${Free}>`;
  }

  /* ── section 7: R1 withdraw cash, played; the rule of R1.3 is computed ── */
  const okAmt = v => Number.isInteger(v) && v > 100 && v < 10000 && v % 100 === 0;
  const whyAmt = v => v <= 100 ? ['it is not greater than 100', 'مش أكبر من 100'] : v >= 10000 ? ['it is not less than 10,000', 'مش أقل من 10,000'] : ['it is not a multiple of 100', 'مش من مضاعفات 100'];
  const RQ = [['R1.1', 'select withdraw amount option', '"withdraw amount" option', 'user prompted to enter the account type'], ['R1.2', 'select account type', 'user option', 'prompt to enter amount'], ['R1.3', 'get required amount', 'amount to be withdrawn', 'the requested cash and printed transaction statement']];
  function Atm({ ar }) {
    const [st, setSt] = useState(0), [v, setV] = useState(null), good = v != null && okAmt(v), f = n => n.toLocaleString('en-US');
    const cap = st === 0 ? ['You are at the ATM. Press the option: this is the <b>input of R1.1</b>.', 'إنت قدام الـ ATM. دوس على الاختيار: ده <b>الـ input بتاع R1.1</b>.']
      : st === 1 ? ['The <b>output of R1.1</b> asks for the account type (the two names are ours).', '<b>الـ output بتاع R1.1</b> بيسألك على نوع الحساب (الاسمين من عندنا).']
      : v == null ? ['The <b>output of R1.2</b> asks for the amount. Try good and bad amounts.', '<b>الـ output بتاع R1.2</b> بيطلب المبلغ. جرّب مبالغ صح وغلط.']
      : good ? [`<b>${f(v)}</b> is accepted: greater than 100, less than 10,000, a multiple of 100.`, `المبلغ <b>${f(v)}</b> مقبول: أكبر من 100 وأقل من 10,000 ومن مضاعفات 100.`] : [`<b>${f(v)}</b> is refused: ${whyAmt(v)[0]}.`, `المبلغ <b>${f(v)}</b> مرفوض: ${whyAmt(v)[1]}.`];
    const B = (l, fn, on) => html`<button key=${l} className="sev4-act" aria-pressed=${String(!!on)} onClick=${fn}>${l}</button>`;
    return html`<${Free} ar=${ar} cap=${cap}><p style=${{ fontWeight: 800, marginBottom: '5px' }}>R1: withdraw cash</p>
      <${G} c="1fr" gap="5px">${RQ.map((r, j) => html`<${Bx} key=${j} l=${true} s=${j === st ? (j === 2 && v != null ? (good ? 'ok' : 'bad') : 'on') : j < st ? 'ok' : ''}><b>${r[0]} ${r[1]}</b>${j === st ? html`<small>Input: ${r[2]}<br/>Output: ${r[3]}</small>` : null}</${Bx}>`)}</${G}>
      <div style=${{ minHeight: '74px', marginTop: '8px' }}>${st === 0 ? B('Withdraw amount', () => setSt(1)) : st === 1 ? html`<${G} c="1fr 1fr">${['Savings', 'Current'].map(x => B(x, () => setSt(2)))}</${G}>`
        : html`<${G} c="repeat(4, 1fr)" gap="5px">${[100, 200, 250, 1500, 9900, 9950, 10000].map(x => B(f(x), () => setV(x), v === x))}${B('↻', () => { setSt(0); setV(null); })}</${G}>`}</div></${Free}>`;
  }

  /* ── section 9: the library membership tree and its table are the same logic ── */
  const LC = ['Valid selection', 'New member', 'Renewal', 'Cancellation'], LMS = [
    { t: 'Invalid', c: ['No', '-', '-', '-'], a: [0], w: 'Rule 1' }, { t: 'New', c: ['Yes', 'Yes', 'No', 'No'], a: [1, 2, 3] }, { t: 'Renewal', c: ['Yes', 'No', 'Yes', 'No'], a: [4, 5, 3] }, { t: 'Cancel', c: ['Yes', 'No', 'No', 'Yes'], a: [4, 7, 6] }];
  const LA = ['Display error message', 'Ask member\'s details', 'Build customer record', 'Generate bill', 'Ask name + membership no.', 'Update expiry date', 'Print cheque', 'Delete record'];
  const LCAP = [['An invalid option: only an <b>error message</b>. The other conditions do not matter, so they are dashes.', 'اختيار غلط: <b>error message</b> وبس. وباقي الشروط مش فارقة، فمكانها شرطة.'], ['<b>New member:</b> ask the details, build the record, generate the bill.', 'العضو الجديد: ناخد بياناته، ونعمله record، ونطلع <b>bill</b>.'], ['<b>Renewal:</b> ask name and number, update the expiry date, generate the bill.', 'التجديد: ناخد الاسم ورقم العضوية، ونحدث تاريخ الانتهاء، ونطلع <b>bill</b>.'], ['<b>Cancellation:</b> delete the record and print a <b>cheque</b>: money goes back.', 'الإلغاء: نمسح الـ record ونطلع <b>cheque</b>، لأن الفلوس بترجع للعضو.']];
  function Lms({ ar }) {
    const [k, setK] = useState(1), r = LMS[k];
    const rows = LC.map((n, i) => [n].concat(LMS.map(x => x.c[i]))).concat(LA.map((n, i) => [n].concat(LMS.map(x => x.a.includes(i) ? 'x' : '-'))));
    return html`<${Free} ar=${ar} cap=${LCAP[k]}><${Tabs} items=${LMS.map(x => x.t)} v=${k} set=${setK} />
      <p style=${{ textAlign: 'center', fontWeight: 700, margin: '0 0 6px' }}>Tree: Valid? → ${k ? html`Yes → ${LC[k]}` : 'No'}</p>
      <${DT} head=${[1, 2, 3, 4]} w=${29} rows=${rows} cut=${4} mark=${(c, i) => c !== k ? '' : i < 4 ? 'on' : r.a.includes(i - 4) ? 'ok' : 'on'} /></${Free}>`;
  }

  /* ── section 10: the sales promotion policy; the answer is computed from the three conditions ── */
  const ACT = ['5% discount', 'Additional 5%', '$25 coupon', '$5 coupon'];
  const deal = (p, o, c) => !p ? [3] : !o ? [2] : c ? [0, 1] : [0];   // indexes of ACT
  function Promo({ ar }) {
    const [p, setP] = useState(true), [amt, setAmt] = useState(1500), [c, setC] = useState(true);
    const o = amt >= 1000, d = deal(p, o, c), leaf = !p ? 3 : !o ? 5 : c ? 6 : 7, rule = { 6: 1, 7: 2, 5: 3, 3: 4 }[leaf], edge = amt === 1000 && p;
    const path = !p ? [1, 3] : !o ? [1, 2, 5] : [1, 2, 4, leaf];
    const N = { 1: [22, 140], 2: [95, 85], 3: [90, 200], 4: [170, 45], 5: [170, 125], 6: [246, 20], 7: [246, 72] }, E = [[1, 2], [1, 3], [2, 4], [2, 5], [4, 6], [4, 7]], on = (a, b) => path.includes(a) && path.includes(b);
    const lab = [['Preferred', 2, 92, 1, 2], ['Not', 4, 184, 1, 3], ['preferred', 4, 200, 1, 3], ['≥ $1,000', 76, 46, 2, 4], ['< $1,000', 76, 132, 2, 5], ['card used', 156, 15, 4, 6], ['not used', 168, 87, 4, 7], ['$5 coupon', 108, 205, 1, 3], ['$25 coupon', 188, 130, 2, 5], ['5% + 5%', 264, 25, 4, 6], ['5%', 264, 77, 4, 7]];
    const cap = edge ? ['Exactly $1,000 ‡: the drawn solution (≥) gives the 5%. By the words "more than 1000$" it is the $25 coupon. Copy the condition as the question states it.', 'طلب بـ 1000 بالظبط ‡: الرسمة بتديله الـ 5%، وكلام السؤال (أكتر من 1000) بيديله كوبون الـ 25. اكتب الشرط زي ما هو في السؤال.']
      : [`Path ${path.join(' → ')}: rule ${rule} of the simplified table. ${!p ? 'The order and the card do not matter.' : !o ? 'The card does not matter.' : 'All three conditions were asked.'}`, `المسار بيوصل للمربع ${leaf}، يعني rule رقم ${rule} في الجدول المبسط. ${!p ? 'الطلب والكارت مش فارقين.' : !o ? 'الكارت مش فارق.' : 'سألنا التلات شروط كلهم.'}`];
    const T2 = (label, v, set, opts) => html`<div style=${{ display: 'grid', gridTemplateColumns: `66px repeat(${opts.length}, minmax(0,1fr))`, gap: '5px', alignItems: 'center', marginBottom: '5px' }}><b>${label}</b>${opts.map(([n, x]) => html`<button key=${n} className="sev4-act" style=${{ minHeight: '32px' }} aria-pressed=${String(v === x)} onClick=${() => set(x)}>${n}</button>`)}</div>`;
    return html`<${Free} ar=${ar} cap=${cap}>${T2('Preferred', p, setP, [['Yes', true], ['No', false]])}${T2('Order', amt, setAmt, [['$700', 700], ['$1,000', 1000], ['$1,500', 1500]])}${T2('Card', c, setC, [['Used', true], ['Not used', false]])}
      <svg className="sev4-svg" viewBox="0 0 330 216" role="img" aria-label="Decision tree of the sales promotion policy">
        ${E.map(([a, b]) => html`<path key=${a + '-' + b} d=${`M${N[a].join(' ')} L${N[b].join(' ')}`} fill="none" strokeWidth=${on(a, b) ? 5 : 2} style=${{ stroke: on(a, b) ? 'var(--fig-k)' : 'var(--graphite)' }} />`)}
        ${Object.keys(N).map(k => { const n = +k, h = path.includes(n), st = { fill: h ? 'var(--fig-s)' : 'var(--paper)', stroke: h ? 'var(--fig-s)' : 'var(--graphite)' }, [x, y] = N[n];
          return html`<g key=${k}>${[1, 2, 4].includes(n) ? html`<circle cx=${x} cy=${y} r="13" strokeWidth="2" style=${st} />` : html`<rect x=${x - 12} y=${y - 12} width="24" height="24" strokeWidth="2" style=${st} />`}<text x=${x} y=${y + 5} textAnchor="middle" style=${{ fill: h ? '#fff' : 'var(--ink)' }}>${n}</text></g>`; })}
        ${lab.map(([s, x, y, a, b], j) => html`<text key=${j} x=${x} y=${y} style=${{ fill: on(a, b) ? 'var(--ink)' : 'var(--graphite)', fontWeight: on(a, b) ? 800 : 500 }}>${s}</text>`)}</svg>
      <${Say} s="ok">${d.map(x => ACT[x]).join(' + ')}</${Say}></${Free}>`;
  }

  /* ── section 10: from 8 rules to 4; the table and the merging are computed ── */
  const FULL = [0, 1, 2, 3, 4, 5, 6, 7].map(r => { const v = [!(r & 4), !(r & 2), !(r & 1)]; return { r: [r + 1], c: v.map(x => x ? 'Y' : 'N'), a: deal(...v) }; });
  const mergeAll = (list, only) => { const out = []; list.forEach(x => { const m = only(x) && out.find(y => y.a.join() === x.a.join()); if (m) { m.r = m.r.concat(x.r); m.c = m.c.map((v, i) => v === x.c[i] ? v : '-'); } else out.push({ r: x.r, c: x.c.slice(), a: x.a }); }); return out; };
  function Merge({ ar }) {
    const steps = [
      { en: '3 yes/no conditions give 2<sup>3</sup> = <b>8 rules</b>. Fill the rows in halves: YYYYNNNN, YYNNYYNN, YNYNYNYN.', ar: 'عندنا 3 شروط، يبقى <b>8 rules</b>. املا الصفوف بالنص: 4 و4، وبعدين 2 و2، وبعدين واحد وواحد.' },
      { en: 'Read each column and mark its <b>actions</b> with X.', ar: 'اقرا كل عمود وعلّم <b>الـ actions</b> بتاعته بـ X.' },
      { en: 'Rules <b>3 and 4</b>: same action, only the card differs. The card does not matter.', ar: 'العمودين <b>3 و4</b>: نفس الـ action والفرق في الكارت بس. يبقى الكارت مش فارق.' },
      { en: 'Merge them: the card becomes a <b>dash</b>. 7 rules.', ar: 'ندمجهم ونحط <b>شرطة</b> مكان الكارت. بقوا 7.' },
      { en: 'Rules <b>5, 6, 7, 8</b>: all get the $5 coupon. Order and card do not matter.', ar: 'الأعمدة <b>من 5 لـ 8</b>: كلهم كوبون الـ 5 دولار. الطلب والكارت مش فارقين.' },
      { en: '<b>4 rules</b>, like the 4 squares of the tree. Check: 1 + 1 + 2 + 4 = 8.', ar: 'وصلنا لـ <b>4 rules</b> زي الـ 4 مربعات في الشجرة. راجع: <bdi dir="ltr">1 + 1 + 2 + 4 = 8</bdi>.' }];
    const [i, ctl] = useSteps(6, 4600), one = mergeAll(FULL, x => x.a[0] === 2), cols = i < 3 ? FULL : i < 5 ? one : mergeAll(FULL, () => true);
    const hot = x => i === 2 ? x.a[0] === 2 : i === 3 ? x.r.length > 1 : i === 4 ? x.a[0] === 3 : i === 5 && x.r.length > 1, rg = r => r.length > 1 ? r[0] + '-' + r[r.length - 1] : r[0];
    const rows = ['Preferred', 'Order $1000+', 'Used card'].map((n, j) => [n].concat(cols.map(x => x.c[j]))).concat(ACT.map((n, j) => [n].concat(cols.map(x => i && x.a.includes(j) ? 'X' : ''))));
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}><${DT} head=${cols.map(x => rg(x.r))} w=${cols.length > 7 ? 20 : cols.length > 4 ? 23 : 34} rows=${rows} cut=${3} mark=${(c, r) => hot(cols[c]) ? 'on' : i && r > 2 && cols[c].a.includes(r - 3) ? 'ok' : ''} />
      <${Say} s="k">${cols.length} rules${i === 5 ? ': ' + cols.map(x => x.r.length).join(' + ') + ' = ' + cols.reduce((s, x) => s + x.r.length, 0) : ''}</${Say}></${Fg}>`;
  }

  /* ── section 12: the RTM finds the requirement that nobody finished (our example of LibrarySys) ── */
  const RT = [['REQ-01', 'LoanRule', 'borrow()', 'T1'], ['REQ-02', 'Mailer', 'remind()', 'T2'], ['PERF-01', 'Index', 'search()', 'T3']], HD = ['Req', 'Design', 'Code', 'Test'];
  function Rtm({ ar }) {
    const [cut, setCut] = useState({}), k = (r, c) => r + '-' + c, gaps = []; RT.forEach((r, i) => [1, 2, 3].forEach(j => { if (cut[k(i, j)]) gaps.push([r[0], HD[j]]); }));
    const cap = !gaps.length ? ['Each row follows one requirement from its <b>origin</b> to the <b>final product</b>. Tap a cell to erase it (our example ‡).', 'كل صف بيمشي ورا requirement من <b>أصله</b> لحد <b>المنتج النهائي</b>. دوس على خانة وامسحها (مثال من عندنا ‡).']
      : [`Seen at once: ${gaps.map(g => `<b>${g[0]}</b> has no ${g[1].toLowerCase()}`).join('; ')}. Tap again to fill it.`, `بان على طول: فيه ${gaps.length === 1 ? 'خانة فاضية' : 'خانات فاضية'} عند ${gaps.map(g => `<b>${g[0]}</b>`).join(' و ')}، يعني شغل لسه ناقص. دوس تاني ترجعها.`];
    return html`<${Free} ar=${ar} cap=${cap}><${G} c="repeat(4, minmax(0,1fr))" gap="5px">${HD.map(h => html`<b key=${h} style=${{ textAlign: 'center' }}>${h}</b>`)}
      ${RT.map((r, i) => { const bad = [1, 2, 3].some(j => cut[k(i, j)]); return r.map((x, j) => j ? html`<button key=${k(i, j)} className="sev4-act" style=${{ minHeight: '40px', borderStyle: cut[k(i, j)] ? 'dashed' : 'solid', borderColor: cut[k(i, j)] ? 'var(--pen)' : 'var(--fig-k)' }} aria-label=${r[0] + ' ' + HD[j] + (cut[k(i, j)] ? ', empty' : ', ' + x)} onClick=${() => setCut(Object.assign({}, cut, { [k(i, j)]: !cut[k(i, j)] }))}>${cut[k(i, j)] ? '' : x}</button>`
        : html`<${Bx} key=${k(i, j)} s=${bad ? 'bad' : 'ok'}><b style=${{ fontSize: '.76rem', lineHeight: '26px', whiteSpace: 'nowrap' }}>${x}</b></${Bx}>`); })}</${G}>
      <${Say} s=${gaps.length ? 'bad' : 'ok'}>${gaps.length ? gaps.length + (gaps.length > 1 ? ' gaps' : ' gap') : 'Every requirement is accounted for'}</${Say}></${Free}>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'se-4-loop': DevOpsLoop, 'se-4-vs-agile': VsAgile, 'se-4-what-how': WhatHow, 'se-4-atm': Atm, 'se-4-lms': Lms, 'se-4-promo': Promo, 'se-4-merge': Merge, 'se-4-rtm': Rtm });
})();

/* ── part L5 ── */
/* ── part L5 ── */
// Software Engineering visuals, Lecture 5 (requirements definition and software specification). Everything comes from the lecture's notes; our own examples say so.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar } = window.FIGKIT;
  const CSS = `
.sev5-w{ max-width:440px; margin:0 auto; color:var(--ink); font-size:.84rem; line-height:1.32; }
.sev5-w p{ margin:0; }
.sev5-tabs{ display:grid; gap:5px; margin-bottom:8px; }
.sev5-tabs button, .sev5-act{ font:700 .8rem/1.2 var(--body); min-height:34px; padding:4px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.sev5-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.sev5-act{ padding:4px 10px; border-color:var(--fig-k); }
.sev5-act[aria-pressed="true"]{ background:color-mix(in srgb, var(--fig-k) 20%, var(--paper)); box-shadow:0 0 0 1px var(--fig-k); }
.sev5-g{ display:grid; gap:6px; align-items:stretch; }
.sev5-bx{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:5px 6px; text-align:center; min-width:0; overflow-wrap:break-word; transition:background .35s, border-color .35s; }
.sev5-bx b{ display:block; } .sev5-bx small{ display:block; font-size:.76rem; line-height:1.3; color:var(--graphite); }
.sev5-bx.sev5-on{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 17%, var(--paper)); box-shadow:0 0 0 1px var(--fig-k); }
.sev5-bx.sev5-ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 14%, var(--paper)); box-shadow:0 0 0 1px var(--ok); }
.sev5-bx.sev5-bad{ border-color:var(--pen); background:color-mix(in srgb, var(--pen) 11%, var(--paper)); box-shadow:0 0 0 1px var(--pen); }
.sev5-bx.sev5-dash{ border-style:dashed; color:var(--graphite); }
.sev5-dn{ text-align:center; line-height:1; padding:3px 0; font-size:.8rem; color:var(--graphite); } .sev5-dn.sev5-on{ color:var(--fig-k); font-weight:800; }
.sev5-code{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper-2); overflow:hidden; padding:3px 0; }
.sev5-code > div{ font:600 12px/1.55 var(--mono); white-space:pre; padding:0 7px; color:var(--ink); }
.sev5-code > div.sev5-on{ background:color-mix(in srgb, var(--fig-k) 22%, var(--paper)); } .sev5-code > div.sev5-bad{ background:color-mix(in srgb, var(--pen) 18%, var(--paper)); } .sev5-code > div.sev5-ok{ background:color-mix(in srgb, var(--ok) 18%, var(--paper)); }
.sev5-t{ border:1.5px solid var(--line); border-radius:8px; overflow:hidden; background:var(--paper); margin-top:7px; }
.sev5-r{ display:grid; } .sev5-r > span{ padding:2px 6px; font-size:.78rem; line-height:1.45; border-top:1px solid var(--line); min-width:0; white-space:nowrap; }
.sev5-r.sev5-h > span{ font-weight:700; color:var(--graphite); border-top:0; background:var(--paper-2); }
.sev5-r.sev5-on > span{ background:color-mix(in srgb, var(--fig-k) 20%, var(--paper)); font-weight:700; }
.sev5-r.sev5-ok > span{ background:color-mix(in srgb, var(--ok) 14%, var(--paper)); }
.sev5-r.sev5-bad > span{ background:color-mix(in srgb, var(--pen) 14%, var(--paper)); font-weight:700; }
.sev5-say{ min-height:34px; display:grid; place-items:center; text-align:center; font-weight:700; margin-top:7px !important; }
.sev5-say.sev5-k{ color:var(--fig-k); } .sev5-say.sev5-bad{ color:var(--pen); } .sev5-say.sev5-ok{ color:var(--ok); }
.sev5-row{ display:flex; flex-wrap:wrap; gap:5px; justify-content:center; align-items:center; margin-top:7px; }
.sev5-in{ width:84px; min-height:34px; font:700 16px/1.2 var(--mono); text-align:center; border:1.5px solid var(--fig-k); border-radius:8px; background:var(--paper); color:var(--ink); }
.sev5-svg{ display:block; width:100%; height:auto; max-width:360px !important; margin:0 auto; }
.sev5-svg text{ font:600 14.5px var(--body); fill:var(--ink); text-anchor:middle; } .sev5-svg .sev5-nd{ fill:var(--paper); stroke:var(--graphite); stroke-width:1.8; transition:fill .35s, stroke .35s; }
.sev5-svg .sev5-nd.sev5-on{ fill:color-mix(in srgb, var(--fig-k) 18%, var(--paper)); stroke:var(--fig-k); stroke-width:2.4; } .sev5-svg .sev5-nd.sev5-ok{ stroke:var(--ok); }
.sev5-svg .sev5-ln{ fill:none; stroke:var(--graphite); stroke-width:1.8; } .sev5-svg .sev5-ln.sev5-on{ stroke:var(--fig-k); stroke-width:3.2; } .sev5-svg .sev5-ln.sev5-bad{ stroke:var(--pen); stroke-width:3; stroke-dasharray:6 4; }
.sev5-ex{ font:600 13px/1.7 var(--mono); overflow-wrap:anywhere; text-align:left; } .sev5-ex mark{ background:color-mix(in srgb, var(--fig-k) 26%, var(--paper)); color:var(--ink); border-radius:4px; padding:1px 2px; }
.sev5-m{ font:600 12.5px/1.5 var(--mono); white-space:pre; text-align:left; }
.sev5-para{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:7px 9px; font-weight:600; line-height:1.5; } .sev5-para span{ border-radius:4px; transition:background .35s; } .sev5-para span.sev5-on{ background:color-mix(in srgb, var(--fig-k) 26%, var(--paper)); }
.sev5-track{ position:relative; height:22px; border:1.5px solid var(--line); border-radius:6px; background:var(--paper-2); margin:22px 0 4px; } .sev5-track i{ position:absolute; left:0; top:0; bottom:0; border-radius:4px; background:var(--fig-k); transition:width .5s; } .sev5-track i.sev5-bad{ background:var(--pen); } .sev5-track i.sev5-ok{ background:var(--ok); }
.sev5-track u{ position:absolute; top:-5px; bottom:-5px; width:0; border-left:2.5px solid var(--ink); } .sev5-track em{ position:absolute; top:-22px; transform:translateX(-50%); font:700 .76rem/1.2 var(--body); white-space:nowrap; }
@media (prefers-reduced-motion: reduce){ .sev5-bx{ transition:none; } }
`;
  if (!document.getElementById('sev5-css')) { const s = document.createElement('style'); s.id = 'sev5-css'; s.textContent = CSS; document.head.appendChild(s); }
  // a box with a state: '' plain, 'on' active, 'ok' good, 'bad' wrong, 'dash' not there yet
  const Bx = ({ s, children, st }) => html`<div className=${'sev5-bx' + (s ? ' sev5-' + s : '')} style=${st || null}>${children}</div>`;
  const G = ({ c, children, gap }) => html`<div className="sev5-g" style=${{ gridTemplateColumns: c, gap: gap || null }}>${children}</div>`;
  const Dn = ({ on, children }) => html`<div className=${'sev5-dn' + (on ? ' sev5-on' : '')}>${children || '↓'}</div>`;
  const Say = ({ s, children }) => html`<p className=${'sev5-say' + (s ? ' sev5-' + s : '')}>${children}</p>`;
  const Tabs = ({ items, v, set, two }) => html`<div className="sev5-tabs" style=${{ gridTemplateColumns: `repeat(${two ? 2 : items.length}, minmax(0,1fr))` }}>${items.map((x, j) => html`<button key=${j} aria-pressed=${String(v === j)} onClick=${() => set(j)}>${x}</button>`)}</div>`;
  const Code = ({ lines, mark = {} }) => html`<div className="sev5-code">${lines.map((l, j) => html`<div key=${j} className=${mark[j] ? 'sev5-' + mark[j] : ''}>${l}</div>`)}</div>`;
  const Tb = ({ cols, head, rows, st }) => html`<div className="sev5-t"><div className="sev5-r sev5-h" style=${{ gridTemplateColumns: cols }}>${head.map((h, j) => html`<span key=${j}>${h}</span>`)}</div>
    ${rows.map((r, i) => html`<div key=${i} className=${'sev5-r' + (st && st(r, i) ? ' sev5-' + st(r, i) : '')} style=${{ gridTemplateColumns: cols }}>${r.map((c, j) => html`<span key=${j}>${c}</span>`)}</div>`)}</div>`;
  const Fg = ({ ar, steps, i, ctl, children }) => html`<figure className="fig"><div className="fig-stage"><div className="sev5-w" dir="ltr">${children}</div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;


  // steps from pairs [en, ar]
  const St = a => a.map(([en, ar]) => ({ en, ar }));

  /* ── section 0: a requirement can be tested, a goal cannot (the two sentences of the notes, our measured times) ── */
  const LIMIT = 2, RUNS = [1.4, 2.6], MAXT = 3;
  function TestRun({ ar, k, tabs }) {
    const verdict = t => t <= LIMIT ? 'PASS' : 'FAIL';
    const steps = St(k ? [
      ['The <b>requirement</b> gives a limit we can measure: <b>' + LIMIT + ' seconds</b>.', 'الـ <b>requirement</b> فيه حد ينفع نقيسه: <b>ثانيتين</b>.'],
      ['We run a search (our time): ' + RUNS[0] + ' s. Under the limit, so <b>' + verdict(RUNS[0]) + '</b>.', 'جربنا بحث (الوقت من عندنا) وأخد <bdi dir="ltr">' + RUNS[0] + ' s</bdi>. أقل من الحد، يبقى <b>نجح</b>.'],
      ['Another search: ' + RUNS[1] + ' s. Over the limit, so <b>' + verdict(RUNS[1]) + '</b>. Nobody has to argue: it can be <b>tested</b>.', 'بحث تاني أخد <bdi dir="ltr">' + RUNS[1] + ' s</bdi>. عدّى الحد، يبقى <b>سقط</b>. ومن غير خناق، لأنه <b>بيتختبر</b>.']
    ] : [
      ['The <b>goal</b>: a <b>general characteristic</b>. There is no number in it.', 'الـ <b>goal</b>: <b>صفة عامة</b>، ومفيهاش أي رقم.'],
      ['We run the same search: ' + RUNS[0] + ' s. Is that fast? The sentence does not say.', 'نفس البحث أخد <bdi dir="ltr">' + RUNS[0] + ' s</bdi>. ده سريع؟ الجملة مقالتش.'],
      [RUNS[1] + ' s. The user says slow, the programmer says fast. <b>No test can decide.</b>', 'المرة دي <bdi dir="ltr">' + RUNS[1] + ' s</bdi>. المستخدم شايفه بطيء والمبرمج شايفه سريع. <b>مفيش اختبار يحسمها.</b>']
    ]), [i, ctl] = useSteps(3, 4200), t = i ? RUNS[i - 1] : 0, v = k && i ? verdict(t) : '';
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>${tabs}
      <${Bx} s="on"><b>${k ? 'A search shall show its result within ' + LIMIT + ' seconds.' : 'The program should be fast.'}</b></${Bx}>
      <div className="sev5-track"><i className=${v ? 'sev5-' + (v === 'PASS' ? 'ok' : 'bad') : ''} style=${{ width: 100 * t / MAXT + '%' }}></i>${k ? html`<u style=${{ left: 100 * LIMIT / MAXT + '%' }}></u><em style=${{ left: 100 * LIMIT / MAXT + '%' }}>limit ${LIMIT} s</em>` : html`<em style=${{ left: '50%' }}>where is the limit?</em>`}</div>
      <${Say} s=${v === 'PASS' ? 'ok' : v ? 'bad' : 'k'}>${!i ? 'Not measured yet' : 'Measured: ' + t + ' s. ' + (k ? v : 'Pass or fail? ???')}</${Say}></${Fg}>`;
  }
  function Testable({ ar }) {
    const [k, setK] = useState(1);
    return html`<${TestRun} key=${k} ar=${ar} k=${k} tabs=${html`<${Tabs} items=${['Goal', 'Requirement']} v=${k} set=${setK} />`} />`;
  }

  /* ── section 2: Salter's control, function and data, in the ATM example of the notes (our numbers) ── */
  const BAL = 500, ASK = 200;
  function AtmRun({ ar, k, tabs }) {
    const good = !k, steps = St([
      ['<b>Data</b> comes in: the card number, the PIN and the amount. No function works yet.', 'الـ <b>data</b> دخلت: رقم الكارت والـ PIN والمبلغ. ولسه مفيش function اشتغلت.'],
      ['<b>Control</b> activates the first <b>function</b>: check the PIN. ' + (good ? 'It is right.' : 'It is <b>wrong</b>.'), 'الـ <b>control</b> شغّل أول <b>function</b>: مراجعة الـ PIN. ' + (good ? 'طلع صح.' : 'طلع <b>غلط</b>.')],
      good ? ['Only now does <b>control</b> activate the second: ' + BAL + ' − ' + ASK + ' = ' + (BAL - ASK) + '. The new balance is output <b>data</b>.', 'دلوقتي بس الـ <b>control</b> شغّل التانية: <bdi dir="ltr">' + BAL + ' − ' + ASK + ' = ' + (BAL - ASK) + '</bdi>. والرصيد الجديد <b>data</b> خارجة.']
        : ['<b>Control</b> never activates "update balance". Its turn does not come, and the balance stays ' + BAL + '.', 'الـ <b>control</b> مشغّلش تحديث الرصيد خالص. دورها مجاش، والرصيد فضل ' + BAL + '.']]);
    const [i, ctl] = useSteps(3, 4400), upd = good && i === 2, out = upd ? BAL - ASK : BAL;
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>${tabs}
      <${Bx} s=${i === 0 ? 'on' : ''}><small>DATA in</small><b>card, PIN ${good ? '✓' : '✗'}, amount ${ASK}</b></${Bx}><${Dn} on=${i === 0} />
      <${Bx} s=${i > 0 ? 'on' : ''}><small>CONTROL: who works now?</small><b>${['waiting', '1. check PIN', good ? '2. update balance' : 'stop'][i]}</b></${Bx}>
      <${G} c="1fr 1fr" gap="8px"><${Dn} on=${i === 1}>↓ activates</${Dn}><${Dn} on=${upd}>${!good && i === 2 ? '✗ not activated' : '↓ activates'}</${Dn}></${G}>
      <${G} c="1fr 1fr" gap="8px"><${Bx} s=${i === 1 ? (good ? 'on' : 'bad') : i > 1 && good ? 'ok' : ''}><small>FUNCTION 1</small><b>Check PIN</b></${Bx}><${Bx} s=${upd ? 'on' : 'dash'}><small>FUNCTION 2</small><b>Update balance</b></${Bx}></${G}>
      <${Dn} on=${upd} /><${Bx} s=${upd ? 'ok' : ''}><small>DATA out</small><b>balance ${out}</b></${Bx}></${Fg}>`;
  }
  function Control({ ar }) {
    const [k, setK] = useState(0);
    return html`<${AtmRun} key=${k} ar=${ar} k=${k} tabs=${html`<${Tabs} items=${['Right PIN', 'Wrong PIN']} v=${k} set=${setK} />`} />`;
  }

  /* ── sections 3 and 4: the two exam drawings. The links are the tables of the notes; w: a bend or the two ends of the line ── */
  const OFFICE = { h: 288, nodes: { U: ['User', 160, 20], M: ['Electronic|Mail', 54, 82, 100], S: ['Spread-|sheet', 266, 82, 94], P: ['Document|Preparation', 165, 140, 98], C: ['Communication|System', 56, 200, 106], R: ['Information|Retrieval', 265, 200, 96], D: ['Database|System', 165, 262, 104] },
    links: [['U', 'M', '128,26 60,62'], ['U', 'P', '162,36 165,120'], ['U', 'R', '186,32 244,180'], ['U', 'S', '193,25 260,62'], ['M', 'C', '54,102 54,180'], ['M', 'D', '98,102 126,242'], ['P', 'R', '198,160 230,180'], ['S', 'R', '276,102 276,180'], ['C', 'D', '56,220 113,256'], ['R', 'D', '265,220 217,256']] };
  const MAIL = { h: 266, nodes: { U: ['User', 160, 20], F: ['Forward|Mail', 47, 86, 76], A: ['Acknowledge|Mail', 160, 86, 104], R: ['Read|Mail', 273, 86, 76], S: ['Send|Mail', 97, 160, 76], L: ['File|Mail', 223, 160, 76], C: ['Communication|System', 56, 240, 106], X: ['Delete|Mail', 164, 240, 72], D: ['Document|Database', 268, 240, 88] },
    links: [['U', 'S', '132,29 97,62 97,140'], ['U', 'L', '188,29 223,62 223,140'], ['U', 'R', '194,22 268,66'], ['U', 'A', '160,36 160,66'], ['U', 'F', '126,22 52,66'], ['S', 'C', '88,180 62,220'], ['A', 'S', '134,106 118,140'], ['F', 'S', '58,106 76,140'], ['L', 'D', '236,180 252,220'], ['R', 'D', '290,106 290,220'], ['X', 'D', '200,240 224,240']] };
  const nm = (P, a) => P.nodes[a][0].replace('-|', '').replace('|', ' ');
  const key = (a, b) => [a, b].sort().join('');
  const mid = (P, a, b) => { const p = P.nodes[a], q = P.nodes[b]; return p[1] + ',' + p[2] + ' ' + q[1] + ',' + q[2]; };
  // on: link indexes drawn; hot: indexes drawn strongly; wrong: extra pairs; tap: makes the boxes buttons
  const Net = ({ P, on, hot = [], mark = {}, wrong = [], tap }) => html`<svg className="sev5-svg" viewBox=${'2 0 316 ' + P.h} role="img" aria-label="Conceptual model">
    ${wrong.map(([a, b]) => html`<polyline key=${'w' + a + b} className="sev5-ln sev5-bad" points=${mid(P, a, b)} />`)}
    ${P.links.map((l, j) => on.includes(j) ? html`<polyline key=${j} className=${'sev5-ln' + (hot.includes(j) ? ' sev5-on' : '')} points=${l[2]} />` : null)}
    ${Object.keys(P.nodes).map(a => { const [t, x, y, w] = P.nodes[a], ls = t.split('|'), c = 'sev5-nd' + (mark[a] ? ' sev5-' + mark[a] : '');
      return html`<g key=${a} ...${tap ? { role: 'button', tabIndex: 0, 'aria-label': nm(P, a), style: { cursor: 'pointer' }, onClick: () => tap(a), onKeyDown: e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tap(a); } } } : {}}>
        ${w ? html`<rect className=${c} x=${x - w / 2} y=${y - 20} width=${w} height="40" rx="3" />` : html`<ellipse className=${c} cx=${x} cy=${y} rx="35" ry="16.5" />`}
        ${ls.map((s, q) => html`<text key=${q} x=${x} y=${y + 5 + (ls.length > 1 ? (q ? 8.5 : -8.5) : 0)} ...${s.length > 12 ? { textLength: 96, lengthAdjust: 'spacingAndGlyphs' } : {}}>${s}</text>`)}</g>`; })}</svg>`;
  const idx = (P, f) => P.links.map((l, j) => f(l) ? j : -1).filter(j => j >= 0);
  // a drawing in groups of links: [filter, en, ar]; the first step has the boxes only, the last one counts
  function Draw({ ar, P, groups, first, last }) {
    const steps = St([first, ...groups.map(g => [g[1], g[2]]), last]), [i, ctl] = useSteps(steps.length, 4400);
    const upTo = groups.slice(0, i).reduce((a, g) => a.concat(idx(P, g[0])), []), hot = i > 0 && i <= groups.length ? idx(P, groups[i - 1][0]) : [], mark = {};
    hot.forEach(j => { mark[P.links[j][0]] = 'on'; mark[P.links[j][1]] = 'on'; });
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}><${Net} P=${P} on=${upTo} hot=${hot} mark=${mark} />
      <p className="sev5-say sev5-k" style=${{ minHeight: '20px', marginTop: '3px' }}>${upTo.length} of ${P.links.length} lines</p></${Fg}>`;
  }
  const boxes = P => Object.keys(P.nodes).length - 1;
  const Office = ({ ar }) => html`<${Draw} ar=${ar} P=${OFFICE} first=${['Start with the boxes: the <b>User is an ellipse</b> on top, then <b>' + boxes(OFFICE) + ' rectangles</b>.', 'ابدأ بالأشكال: الـ <b>User شكل بيضاوي</b> فوق، وبعده <b>' + boxes(OFFICE) + ' مستطيلات</b>.']}
    groups=${[[l => l[0] === 'U', 'The user is joined to his <b>four services</b>. Not to the two shared systems.', 'الـ User متوصل <b>بالأربع خدمات</b> بتوعه، ومش متوصل بالنظامين المشتركين.'],
      [l => l[0] === 'M', '<b>Electronic Mail</b> needs both: Communication System (to send) and Database System (to keep) ‡.', 'الـ <b>Electronic Mail</b> محتاج الاتنين: الـ Communication System عشان يبعت، والـ Database System عشان يحفظ ‡.'],
      [l => l[1] === 'R' && l[0] !== 'U', '<b>Document Preparation</b> and <b>Spreadsheet</b> both go to Information Retrieval.', 'الـ <b>Document Preparation</b> والـ <b>Spreadsheet</b> الاتنين بيروحوا للـ Information Retrieval.'],
      [l => l[1] === 'D' && l[0] !== 'M', 'The last two end in the <b>Database System</b>: Communication System and Information Retrieval.', 'آخر خطين بينزلوا على الـ <b>Database System</b>: من الـ Communication System ومن الـ Information Retrieval.']]}
    last=${['<b>Count:</b> 1 ellipse, ' + boxes(OFFICE) + ' rectangles, <b>' + OFFICE.links.length + ' lines</b>. No arrowheads in the slide.', '<b>عِد</b>: شكل بيضاوي واحد، و ' + boxes(OFFICE) + ' مستطيلات، و <b>' + OFFICE.links.length + ' خطوط</b>. ومن غير رؤوس أسهم.']} />`;
  const Mail = ({ ar }) => html`<${Draw} ar=${ar} P=${MAIL} first=${['The boxes: six services, one Communication System, one Document Database (the slide writes it twice).', 'الأشكال: ست خدمات، و Communication System، و Document Database (السلايد كاتباها مرتين).']}
    groups=${[[l => l[0] === 'U', 'The user is joined to <b>five</b> services. <b>Delete Mail has no line from the user</b> in the slide.', 'الـ User متوصل <b>بخمس</b> خدمات. و<b>Delete Mail مالوش خط من الـ User</b> في السلايد.'],
      [l => l[1] === 'S' && l[0] !== 'U', '<b>Acknowledge</b> and <b>Forward</b> end by sending a message ‡, so both go to <b>Send Mail</b>.', 'الـ <b>Acknowledge</b> والـ <b>Forward</b> آخرهم رسالة بتتبعت ‡، فالاتنين بيروحوا للـ <b>Send Mail</b>.'],
      [l => l[0] === 'S', 'Only <b>Send Mail</b> needs the <b>Communication System</b>.', 'الـ <b>Send Mail</b> بس هو اللي محتاج الـ <b>Communication System</b>.'],
      [l => l[1] === 'D', '<b>File, Read, Delete</b> work on stored mail ‡, so they go to the <b>Document Database</b>.', 'التلاتة <b>File و Read و Delete</b> شغالين على ميل متخزن ‡، فبيروحوا للـ <b>Document Database</b>.']]}
    last=${['<b>Count:</b> ' + MAIL.links.length + ' lines: 5 from the user, 2 into Send, 1 to Communication, 3 to the database.', '<b>عِد</b>: <b>' + MAIL.links.length + ' خط</b>. خمسة من الـ User، واتنين للـ Send، وواحد للـ Communication، وتلاتة للـ database.']} />`;

  /* ── section 5: one paragraph, three kinds of sentences (our paragraph) ── */
  const PARTS = [['The system should be friendly', 'Goal', 'a general characteristic', ['<b>First piece:</b> "friendly" is a <b>goal</b>. It cannot be tested.', '<b>أول حتة</b>: كلمة friendly دي <b>goal</b>، ومينفعش تتختبر.']],
    ['a student can print his timetable', 'Functional', 'a service', ['<b>Second piece:</b> a <b>service</b> the user expects: <b>functional</b>.', '<b>تاني حتة</b>: <b>خدمة</b> المستخدم متوقعها، يبقى <b>functional</b>.']],
    ['it shall appear within 3 seconds', 'Non-functional', 'a constraint on the service', ['<b>Third piece:</b> a <b>constraint</b> on that service: <b>non-functional</b>.', '<b>تالت حتة</b>: <b>قيد</b> على الخدمة دي، يبقى <b>non-functional</b>.']]];
  function Mixed({ ar }) {
    const steps = St([['One paragraph in natural language (ours). It reads well. <b>How many requirements are in it?</b>', 'فقرة واحدة باللغة العادية (من عندنا) وشكلها كويس. <b>فيها كام requirement؟</b>'], ...PARTS.map(p => p[3]),
      ['That was <b>problem 1</b> (the kinds are not distinguished) and <b>problem 2</b> (several requirements in one statement).', 'دي <b>المشكلة الأولى</b> (الأنواع مش مفصولة) و<b>المشكلة التانية</b> (كذا requirement في جملة واحدة).']]);
    const [i, ctl] = useSteps(5, 4200);
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>
      <p className="sev5-para">${PARTS.map((p, j) => html`<${React.Fragment} key=${j}><span className=${i === j + 1 ? 'sev5-on' : ''}>${p[0]}</span>${[', ', ', and ', '.'][j]}</${React.Fragment}>`)}</p><${Dn} on=${i > 0} />
      <${G} c="1fr">${PARTS.map((p, j) => html`<${Bx} key=${j} s=${i === j + 1 ? 'on' : i > j ? 'ok' : 'dash'}><b>${i > j ? p[1] : '?'}</b><small>${i > j ? p[2] : 'not separated yet'}</small></${Bx}>`)}</${G}></${Fg}>`;
  }

  /* ── section 9: from one user service to the three design stages (our service) ── */
  const COMP = ['Find timetable', 'Make page', 'Send to printer'];
  function Stages({ ar }) {
    const steps = St([
      ['The <b>requirement definition</b> holds a <b>user service</b>, in the user\'s words. It is not design yet.', 'الـ <b>requirement definition</b> فيه <b>خدمة للمستخدم</b> بكلامه هو. ولسه مش design.'],
      ['<b>Stage 1, specification:</b> abstract components, each with a precise <b>what</b>. One service needed <b>' + COMP.length + '</b> of them.', '<b>المرحلة 1 الـ specification</b>: كل component مكتوب بدقة بيعمل <b>إيه</b>. والخدمة الواحدة احتاجت <b>' + COMP.length + '</b>.'],
      ['<b>Stage 2, high-level design:</b> how the components are <b>related to each other</b>.', '<b>المرحلة 2 الـ high-level design</b>: الـ components <b>مرتبطة ببعض</b> إزاي.'],
      ['<b>Stage 3, detailed design</b> of each component, close to <b>executable code</b>. Low-level detail is <b>here</b>.', '<b>المرحلة 3 الـ detailed design</b> لكل component، قريب من <b>الكود</b>. الـ low-level مكانه <b>هنا</b>.']]);
    const [i, ctl] = useSteps(4, 4800);
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>
      <${Bx} s=${i === 0 ? 'on' : ''}><small>USER SERVICE</small><b>"I can print my timetable"</b></${Bx}><${Dn} on=${i === 1} />
      <${G} c=${i > 1 ? '1fr 14px 1fr 14px 1fr' : '1fr 1fr 1fr'} gap=${i > 1 ? '1px' : '6px'}>${COMP.map((c, j) => html`<${React.Fragment} key=${j}>${j > 0 && i > 1 && html`<div style=${{ alignSelf: 'center', textAlign: 'center', fontWeight: 800, color: 'var(--fig-k)' }}>→</div>`}<${Bx} s=${i === 0 ? 'dash' : i === 3 ? (j === 1 ? 'on' : 'ok') : 'on'}>${i ? html`<b>${c}</b>` : '?'}</${Bx}></${React.Fragment}>`)}</${G}>
      <${Dn} on=${i === 3} /><div style=${{ minHeight: '72px' }}><${Bx} s=${i === 3 ? 'on' : 'dash'}><small>${i === 3 ? 'inside "Make page"' : 'code: not yet'}</small>${i === 3 && html`<div className="sev5-m">${'for each day\n  write the day\n  write its lectures'}</div>`}</${Bx}></div>
      <${Say} s="k">${['Before design', 'Specification = WHAT', 'Relations between components', 'Detailed design = HOW'][i]}</${Say}></${Fg}>`;
  }

  /* ── section 10: the three advantages of a formal specification, each one doing its work (our tiny examples) ── */
  const count = (s, c) => s.split(c).length - 1, BADAX = 'pop(push(s, x) = s', GOODAX = 'pop(push(s, x)) = s', miss = count(BADAX, '(') - count(BADAX, ')');
  const ADV = [
    { rows: [['spec: if x >= 0 then y > 0', 'program: y = x + 1'], ['put the program in the spec:', 'y > 0  becomes  x + 1 > 0'], ['x >= 0  gives  x + 1 >= 1', 'and 1 > 0: true for every x']],
      say: ['Does the program meet it?', 'Replace y by x + 1', 'PROVED, without running it'],
      st: [['<b>Advantage 1: prove.</b> A tiny specification and a tiny program (ours).', '<b>الميزة الأولى: الإثبات</b>. عندنا specification صغيرة وبرنامج صغير (من عندنا).'], ['We know what <code>=</code> means in the language (its <b>semantics</b>), so we replace y.', 'عارفين معنى علامة <code>=</code> في اللغة (الـ <b>semantics</b>)، فبنشيل y ونحط قيمتها.'], ['True for <b>every</b> x: the program <b>meets its specification</b>. Tests only try some values.', 'صح لـ <b>كل</b> x، يبقى البرنامج <b>مطابق للـ specification</b>. أما الاختبار فبيجرب شوية قيم بس.']] },
    { rows: [['spec A: r = 2 * n', 'spec B: r = n + n'], ['mathematics:', '2 * n = n + n'], ['A and B ask for the same r', 'for every n']],
      say: ['Do they mean the same?', 'Use mathematics', 'EQUIVALENT'],
      st: [['<b>Advantage 2: study mathematically.</b> Two people wrote two specifications (ours).', '<b>الميزة التانية: ندرسها رياضيًا</b>. اتنين كتبوا اتنين specifications (من عندنا).'], ['The notation is mathematics, so we can use its rules.', 'الـ notation رياضيات، فنقدر نستخدم قواعدها.'], ['The <b>equivalence of specifications</b> is answered. With English paragraphs we could only argue.', 'كده جاوبنا على سؤال <b>تكافؤ الـ specifications</b>. ولو فقرات عادية كنا هنفضل نتناقش.']] },
    { rows: [[BADAX], [BADAX, 'opened ' + count(BADAX, '(') + ', closed ' + count(BADAX, ')')], [GOODAX, 'opened ' + count(GOODAX, '(') + ', closed ' + count(GOODAX, ')')]],
      say: ['The tool reads the line', 'ERROR: ' + miss + ' bracket missing', 'Accepted'],
      st: [['<b>Advantage 3: processable by computers.</b> A designer typed an axiom of the stack.', '<b>الميزة التالتة: الكمبيوتر يقدر يعالجها</b>. الـ designer كتب axiom من بتوع الـ stack.'], ['The syntax is formal, so a <b>tool</b> finds the mistake alone.', 'الـ syntax متعرف formal، فالـ <b>tool</b> لقت الغلطة لوحدها.'], ['Tools assist in the <b>development, understanding and debugging</b> of specifications.', 'الـ tools بتساعد في <b>الكتابة والفهم والـ debugging</b> بتاع الـ specifications.']] }];
  function AdvRun({ ar, k, tabs }) {
    const a = ADV[k], [i, ctl] = useSteps(3, 4600), bad = k === 2 && i === 1;
    return html`<${Fg} ar=${ar} steps=${St(a.st)} i=${i} ctl=${ctl}>${tabs}
      <${G} c="1fr">${a.rows.map((r, j) => k === 2 && j !== i ? null : html`<${Bx} key=${j} s=${j > i ? 'dash' : bad ? 'bad' : j === i ? (i === 2 ? 'ok' : 'on') : ''}><div className="sev5-m" style=${{ minHeight: '38px' }}>${j > i ? ' ' : r.join('\n')}</div></${Bx}>`)}</${G}>
      <${Say} s=${bad ? 'bad' : i === 2 ? 'ok' : 'k'}>${a.say[i]}</${Say}></${Fg}>`;
  }
  function Formal({ ar }) {
    const [k, setK] = useState(0);
    return html`<${AdvRun} key=${k} ar=${ar} k=${k} tabs=${html`<${Tabs} items=${['1. Prove', '2. Study', '3. Tools']} v=${k} set=${setK} />`} />`;
  }

  /* ── section 11: the same function, specified by conditions and by its transformation (the factorial of the notes) ── */
  const fact = n => n === 0 ? 1 : n * fact(n - 1), down = (n, to) => { const a = []; for (let v = n; v > to; v--) a.push(v); return a; };
  function SpecRun({ ar, k, n, tabs }) {
    const okPre = n >= 0, r = okPre ? fact(n) : null, prod = n > 0 ? Array.from({ length: n }, (_, j) => j + 1).join(' * ') : '1';
    const lines = k ? ['fact(' + n + ')', ...down(n, 0).map((v, j) => '= ' + down(n, v - 1).join(' * ') + ' * fact(' + (v - 1) + ')'), n ? '= ' + down(n, 0).join(' * ') + ' * 1 = ' + r : '= 1'] : [];
    const steps = St(k ? lines.map((l, j) => j === 0 ? ['<b>Operational:</b> the transformation is <b>written explicitly</b>. We can follow it.', 'الـ <b>operational</b>: التحويل <b>مكتوب بوضوح</b>، ونقدر نمشي وراه.'] : j === lines.length - 1 ? ['n = 0 gives 1, and the result is <b>' + r + '</b>. It could even be executed.', 'لما n توصل لصفر الناتج 1، والنتيجة <b>' + r + '</b>. وممكن كمان تتنفذ.'] : ['n is not 0, so use <code>n * fact(n - 1)</code>.', 'لسه n مش صفر، فبنستخدم <code>n * fact(n - 1)</code>.'])
      : okPre ? [['<b>Input constraint</b> (pre-condition): is n >= 0? Yes.', '<b>قيد الـ input</b> (pre-condition): هل <bdi dir="ltr">n >= 0</bdi>؟ أيوه.'], ['How is r computed? The interface specification <b>does not say</b>. Any correct method is allowed.', 'طيب r بتتحسب إزاي؟ الـ interface specification <b>مقالتش</b>. أي طريقة صح مسموحة.'], ['<b>Output constraint</b> (post-condition): r must be the product of 1..n. ' + r + ' is accepted.', '<b>قيد الـ output</b> (post-condition): لازم r تبقى حاصل ضرب الأرقام من 1 لحد n. والـ ' + r + ' مقبولة.']]
        : [['<b>Input constraint</b> (pre-condition): is n >= 0? <b>No.</b> The input is not allowed, so nothing is promised about r.', '<b>قيد الـ input</b> (pre-condition): هل <bdi dir="ltr">n >= 0</bdi>؟ <b>لأ</b>. الـ input ده مش مسموح، فمفيش أي وعد عن r.']]);
    const [i, ctl] = useSteps(steps.length, 3600);
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>${tabs}
      ${k ? html`<div style=${{ minHeight: '146px' }}><${Bx}><div className="sev5-m">${'if n = 0 then 1\nelse n * fact(n - 1)'}</div></${Bx}><div style=${{ height: '6px' }}></div><${Code} lines=${lines.slice(0, i + 1)} mark=${{ [i]: i === lines.length - 1 ? 'ok' : 'on' }} /></div>`
        : html`<div><${Bx} s=${!okPre ? 'bad' : i === 0 ? 'on' : 'ok'}><small>pre: n >= 0</small><b>${n} >= 0 ${okPre ? '✓' : '✗'}</b></${Bx}><${Dn} on=${i === 1} /><${Bx} s=${!okPre ? 'dash' : i === 1 ? 'on' : ''}><b>${okPre ? '? ? ?' : 'not promised'}</b><small>the way is not described</small></${Bx}><${Dn} on=${i === 2} /><${Bx} s=${i === 2 ? 'ok' : 'dash'}><small>post: r = product of 1..n</small><b>${i === 2 ? r + ' = ' + prod + ' ✓' : 'r = ?'}</b></${Bx}></div>`}</${Fg}>`;
  }
  function PrePost({ ar }) {
    const [k, setK] = useState(0), [n, setN] = useState(3), lo = k ? 0 : -1;
    return html`<${SpecRun} key=${k + ':' + n} ar=${ar} k=${k} n=${n} tabs=${html`<div><${Tabs} items=${['Interface', 'Operational']} v=${k} set=${j => { setK(j); if (n < 0) setN(3); }} />
      <div className="sev5-row" style=${{ margin: '0 0 7px' }}><button className="sev5-act" aria-label="Smaller n" disabled=${n <= lo} onClick=${() => setN(n - 1)}>−</button><b style=${{ minWidth: '58px', textAlign: 'center' }}>n = ${n}</b><button className="sev5-act" aria-label="Bigger n" disabled=${n >= 4} onClick=${() => setN(n + 1)}>+</button></div></div>`} />`;
  }

  /* ── section 12: the axioms alone find the answer (a small rewriting engine over the axioms part) ── */
  const RULES = [['isEmpty(new) = true', e => e[0] === 'isEmpty' && e[1] === 'new' ? 'true' : undefined],
    ['isEmpty(push(s, x)) = false', e => e[0] === 'isEmpty' && e[1][0] === 'push' ? 'false' : undefined],
    ['pop(push(s, x)) = s', e => e[0] === 'pop' && e[1][0] === 'push' ? e[1][1] : undefined],
    ['top(push(s, x)) = x', e => e[0] === 'top' && e[1][0] === 'push' ? e[1][2] : undefined]];
  const str = (e, hot) => { const s = Array.isArray(e) ? e[0] + '(' + e.slice(1).map(x => str(x, hot)).join(', ') + ')' : String(e); return e === hot ? '<mark>' + s + '</mark>' : s; };
  // the innermost place where an axiom fits: [place, axiom number, new expression]
  const redex = e => { if (!Array.isArray(e)) return null; for (let j = 1; j < e.length; j++) { const r = redex(e[j]); if (r) return [r[0], r[1], e.map((x, q) => q === j ? r[2] : x)]; }
    for (let q = 0; q < RULES.length; q++) { const v = RULES[q][1](e); if (v !== undefined) return [e, q, v]; } return null; };
  const run = e => { const out = []; let r; while ((r = redex(e))) { out.push({ e, hot: r[0], ax: r[1], to: r[2] }); e = r[2]; } return { steps: out, end: e }; };
  const pu = (s, x) => ['push', s, x], EXS = [['top', ['pop', pu(pu('new', 5), 8)]], ['top', pu(['pop', pu(pu('new', 2), 7)], 9)], ['isEmpty', ['pop', pu('new', 4)]]];
  const ORD = ['الأول', 'التاني', 'التالت', 'الرابع'], ORDE = ['first', 'second', 'third', 'fourth'];
  function AxRun({ ar, k, tabs }) {
    const R = run(EXS[k]), m = R.steps.length;
    const steps = St([['Read it from the inside: ' + (k === 1 ? 'push 2, push 7, pop, push 9, then ask for the top.' : k ? 'push 4, pop, then ask: is it empty?' : 'push 5, push 8, pop, then ask for the top.'), 'اقراها من جوه لبره: ' + (k === 1 ? 'push لـ 2، وبعدها push لـ 7، وبعدها pop، وبعدها push لـ 9، وبعدها عايزين الـ top.' : k ? 'push لـ 4، وبعدها pop، وبعدها نسأل فاضي ولا لأ.' : 'push لـ 5، وبعدها push لـ 8، وبعدها pop، وبعدها عايزين الـ top.')],
      ...R.steps.map((s, j) => ['The <b>' + ORDE[s.ax] + ' axiom</b> fits the marked part.' + (j === m - 1 ? ' The answer is <b>' + str(R.end) + '</b>, with no array and no pointer.' : ''), 'الـ <b>axiom ' + ORD[s.ax] + '</b> ماشي على الجزء المتعلم.' + (j === m - 1 ? ' والإجابة <b>' + str(R.end) + '</b>، من غير array ولا pointer.' : '')])]);
    const [i, ctl] = useSteps(m + 1, 4600), s = i ? R.steps[i - 1] : null;
    const Ex = ({ e, hot }) => html`<div className="sev5-ex" dangerouslySetInnerHTML=${{ __html: str(e, hot) }}></div>`;
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>${tabs}
      <${Bx} s=${i ? '' : 'on'}><${Ex} e=${s ? s.e : EXS[k]} hot=${s ? s.hot : null} /></${Bx}>
      <${Dn} on=${i > 0} /><${Bx} s=${i === m ? 'ok' : i ? 'on' : 'dash'}>${s ? html`<${Ex} e=${s.to} />` : html`<div className="sev5-ex">?</div>`}</${Bx}>
      <div style=${{ height: '8px' }}></div><${Code} lines=${RULES.map(r => r[0])} mark=${s ? { [s.ax]: 'on' } : {}} /></${Fg}>`;
  }
  function Axioms({ ar }) {
    const [k, setK] = useState(0);
    return html`<${AxRun} key=${k} ar=${ar} k=${k} tabs=${html`<${Tabs} items=${['top, pop', 'top, push', 'isEmpty']} v=${k} set=${setK} />`} />`;
  }

  window.SE5 = { Net, OFFICE, MAIL, key, nm, run, str, pu };
  window.FIGS = Object.assign(window.FIGS || {}, { 'se-5-testable': Testable, 'se-5-control': Control, 'se-5-office': Office, 'se-5-mail': Mail, 'se-5-mixed': Mixed, 'se-5-stages': Stages, 'se-5-formal': Formal, 'se-5-prepost': PrePost, 'se-5-axioms': Axioms });
})();

/* ── part L6 ── */
/* ── part L6 ── */
// Software Engineering visuals, Lecture 6 (software design, data flow diagrams). Everything comes from the lecture's notes; our own examples say so.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar } = window.FIGKIT;
  const CSS = `
.sev6-w{ max-width:440px; margin:0 auto; color:var(--ink); font-size:.84rem; line-height:1.32; }
.sev6-w p{ margin:0; }
.sev6-tabs{ display:grid; gap:5px; margin-bottom:8px; }
.sev6-tabs button, .sev6-act{ font:700 .8rem/1.2 var(--body); min-height:34px; padding:4px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.sev6-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.sev6-act{ padding:4px 10px; border-color:var(--fig-k); }
.sev6-row{ display:flex; flex-wrap:wrap; gap:6px; justify-content:center; align-items:center; margin-top:7px; }
.sev6-g{ display:grid; gap:6px; align-items:stretch; }
.sev6-bx{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:5px 6px; text-align:center; min-width:0; overflow-wrap:break-word; }
.sev6-bx b{ display:block; } .sev6-bx small{ display:block; font-size:.76rem; line-height:1.3; color:var(--graphite); }
.sev6-bx.sev6-on{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 17%, var(--paper)); }
.sev6-bx.sev6-ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 14%, var(--paper)); }
.sev6-bx.sev6-bad{ border-color:var(--pen); background:color-mix(in srgb, var(--pen) 11%, var(--paper)); }
.sev6-svg{ display:block; width:100%; height:auto; margin:0 auto; }
.sev6-svg text{ fill:var(--ink); font:700 14.7px var(--body); }
.sev6-svg text.sev6-lb{ font-weight:600; paint-order:stroke; stroke:var(--paper-2); stroke-width:4px; stroke-linejoin:round; }
.sev6-svg .sev6-sh{ fill:var(--paper); stroke:var(--graphite); stroke-width:1.6; }
.sev6-svg .sev6-ln{ fill:none; stroke:var(--graphite); stroke-width:1.7; }
.sev6-svg .sev6-hd{ fill:var(--graphite); stroke:none; }
.sev6-svg .sev6-out .sev6-ln{ stroke:var(--fig-k); stroke-width:2.4; } .sev6-svg .sev6-out .sev6-hd{ fill:var(--fig-k); }
.sev6-svg .sev6-zoom{ cursor:pointer; } .sev6-svg .sev6-zoom .sev6-sh{ stroke:var(--fig-k); stroke-width:3; fill:color-mix(in srgb, var(--fig-k) 17%, var(--paper)); }
.sev6-svg .sev6-tap{ cursor:pointer; } .sev6-svg .sev6-fat{ fill:none; stroke:transparent; stroke-width:24; pointer-events:stroke; }
.sev6-svg .sev6-err .sev6-ln{ stroke:var(--pen); stroke-width:3; } .sev6-svg .sev6-err .sev6-hd{ fill:var(--pen); } .sev6-svg .sev6-err .sev6-sh{ stroke:var(--pen); stroke-width:3; fill:color-mix(in srgb, var(--pen) 12%, var(--paper)); }
.sev6-svg .sev6-good .sev6-ln{ stroke:var(--ok); } .sev6-svg .sev6-good .sev6-hd{ fill:var(--ok); } .sev6-svg .sev6-good .sev6-sh{ stroke:var(--ok); stroke-width:2.4; }
.sev6-svg .sev6-dim{ opacity:.3; }
.sev6-t{ border:1.5px solid var(--line); border-radius:8px; overflow:hidden; background:var(--paper); }
.sev6-r{ display:grid; grid-template-columns:32px 1fr 1fr 20px; } .sev6-r > span{ padding:3px 5px; font-size:.78rem; line-height:1.35; border-top:1px solid var(--line); min-width:0; overflow-wrap:break-word; }
.sev6-r.sev6-h > span{ font-weight:700; color:var(--graphite); border-top:0; background:var(--paper-2); }
.sev6-r.sev6-ok > span{ background:color-mix(in srgb, var(--ok) 12%, var(--paper)); } .sev6-r.sev6-bad > span{ background:color-mix(in srgb, var(--pen) 13%, var(--paper)); font-weight:700; }
.sev6-say{ min-height:32px; display:grid; place-items:center; text-align:center; font-weight:700; margin-top:6px !important; }
.sev6-say.sev6-k{ color:var(--fig-k); } .sev6-say.sev6-bad{ color:var(--pen); } .sev6-say.sev6-ok{ color:var(--ok); }
.sev6-in{ animation:sev6-in .55s ease-out both; } @keyframes sev6-in{ from{ opacity:0; transform:scale(.35); } to{ opacity:1; transform:none; } }
@media (prefers-reduced-motion: reduce){ .sev6-in{ animation:none; } }
`;
  if (!document.getElementById('sev6-css')) { const s = document.createElement('style'); s.id = 'sev6-css'; s.textContent = CSS; document.head.appendChild(s); }
  const Bx = ({ s, children }) => html`<div className=${'sev6-bx' + (s ? ' sev6-' + s : '')}>${children}</div>`;
  const G = ({ c, children }) => html`<div className="sev6-g" style=${{ gridTemplateColumns: c }}>${children}</div>`;
  const Say = ({ s, children }) => html`<p className=${'sev6-say' + (s ? ' sev6-' + s : '')}>${children}</p>`;
  const Tabs = ({ items, v, set }) => html`<div className="sev6-tabs" style=${{ gridTemplateColumns: `repeat(${items.length}, minmax(0,1fr))` }}>${items.map((x, j) => html`<button key=${j} aria-pressed=${String(v === j)} onClick=${() => set(j)}>${x}</button>`)}</div>`;

  /* ── the DFD kit: nodes and flows are data, the drawing and every check are computed from them ──
     node: { id, k: 'p' bubble | 's' store | 'e' entity | 'd' document, t: [lines], x, y, w, h }   (w, h = half sizes)
     flow: { a, b, n: name, l: [lines], x, y, at: text-anchor, c: bow, two: both ways }   (a or b = [x, y] when the flow crosses the border) */
  const P = (id, t, x, y, w, h) => ({ id, k: 'p', t, x, y, w: w || 44, h: h || 32 });
  const S = (id, x, y, w) => ({ id, k: 's', t: [id], x, y, w: w || 44, h: 14 });
  const E = (id, x, y, w) => ({ id, k: 'e', t: [id], x, y, w: w || 44, h: 17 });
  const F = (a, b, n, x, y, at, o) => Object.assign({ a, b, n: n || '', x, y, at: at || 'start' }, o);
  const isPt = v => Array.isArray(v);
  // the point where the line from a shape's centre towards (tx, ty) leaves the shape
  const edgePt = (n, tx, ty) => {
    const dx = tx - n.x, dy = ty - n.y, k = n.k === 'p' ? 1 / Math.hypot(dx / n.w, dy / n.h) : Math.min(Math.abs(n.w / (dx || 1e-6)), Math.abs(n.h / (dy || 1e-6)));
    return [n.x + dx * k, n.y + dy * k];
  };
  const geo = (f, by) => {
    const A = isPt(f.a) ? null : by[f.a], B = isPt(f.b) ? null : by[f.b], p = A ? [A.x + (f.ax || 0), A.y] : f.a, q = B ? [B.x + (f.bx || 0), B.y] : f.b;
    const c = f.c || 0, mid = (p, q) => { const L = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; return [(p[0] + q[0]) / 2 - (q[1] - p[1]) / L * c, (p[1] + q[1]) / 2 + (q[0] - p[0]) / L * c]; }, m = mid(p, q), wide = N => N.k === 's' ? 9e9 : N.w;
    const s = A ? edgePt(A.k === 'p' ? A : Object.assign({}, A, { x: p[0], w: wide(A) }), m[0], m[1]) : p, e = B ? edgePt(B.k === 'p' ? B : Object.assign({}, B, { x: q[0], w: wide(B) }), m[0], m[1]) : q;
    return { s, m: mid(s, e), e };
  };
  const head = (e, m) => { const g = Math.atan2(e[1] - m[1], e[0] - m[0]), z = r => [e[0] - 10 * Math.cos(g + r), e[1] - 10 * Math.sin(g + r)].map(v => v.toFixed(1)).join(' '); return `M${e[0].toFixed(1)} ${e[1].toFixed(1)}L${z(.42)}L${z(-.42)}z`; };
  const Shape = ({ n }) => { const { x, y, w, h } = n, top = y - (n.t.length - 1) * 7.5 + 5;
    return html`<${React.Fragment}>${n.k === 'p' ? html`<ellipse className="sev6-sh" cx=${x} cy=${y} rx=${w} ry=${h} />`
      : n.k === 'e' ? html`<rect className="sev6-sh" x=${x - w} y=${y - h} width=${2 * w} height=${2 * h} />`
      : n.k === 'd' ? html`<path className="sev6-sh" d=${`M${x - w} ${y - h}H${x + w - 14}L${x + w} ${y - h + 12}V${y + h}H${x - w}z`} />`
      : html`<rect x=${x - w} y=${y - h} width=${2 * w} height=${2 * h} fill="var(--paper)" stroke="none" /><path className="sev6-ln" d=${`M${x - w} ${y - h}h${2 * w}M${x - w} ${y + h}h${2 * w}`} />`}
      ${n.t.map((s, i) => html`<text key=${i} x=${x} y=${top + i * 15} textAnchor="middle">${s}</text>`)}</${React.Fragment}>`; };
  const Draw = ({ d, zoom, onZoom, cls, tap, from }) => {
    const by = {}; d.nodes.forEach(n => { by[n.id + (n.u || '')] = n; });
    const act = (f, label) => f ? { role: 'button', tabIndex: 0, 'aria-label': label, onClick: f, onKeyDown: e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(); } } } : {};
    return html`<svg className="sev6-svg" viewBox=${'0 0 310 ' + d.h} style=${{ maxWidth: Math.min(380, Math.round(265 * 310 / d.h)) + 'px' }} role="group" aria-label=${d.name}><g className="sev6-in" style=${{ transformOrigin: from ? from[0] + 'px ' + from[1] + 'px' : '155px 120px' }}>
      ${d.flows.map((f, i) => { const { s, m, e } = geo(f, by), p = `M${s[0].toFixed(1)} ${s[1].toFixed(1)}Q${m[0].toFixed(1)} ${m[1].toFixed(1)} ${e[0].toFixed(1)} ${e[1].toFixed(1)}`, t = tap && (() => tap('f' + i));
        return html`<g key=${'f' + i} className=${((isPt(f.a) || isPt(f.b)) && !tap ? 'sev6-out ' : '') + (tap ? 'sev6-tap ' : '') + (cls ? cls('f' + i) : '')} ...${act(t, 'Arrow: ' + (f.n || 'no name') + ', from ' + (isPt(f.a) ? 'outside' : f.a) + ' to ' + (isPt(f.b) ? 'outside' : f.b))}>
          ${tap && html`<path className="sev6-fat" d=${p} />`}<path className="sev6-ln" d=${p} /><path className="sev6-hd" d=${head(e, m)} />${f.two && html`<path className="sev6-hd" d=${head(s, m)} />`}</g>`; })}
      ${d.nodes.map((n, i) => { const z = zoom === n.id && onZoom, t = tap && (() => tap('n' + i));
        return html`<g key=${'n' + i} className=${(z ? 'sev6-zoom ' : '') + (tap ? 'sev6-tap ' : '') + (cls ? cls('n' + i) : '')} ...${act(z ? onZoom : t, z ? 'Zoom into bubble ' + n.id : n.t.join(' '))}><${Shape} n=${n} /></g>`; })}
      ${d.flows.map((f, i) => f.n && f.x != null && (f.l || [f.n]).map((s, j) => html`<text key=${i + '-' + j} className="sev6-lb" style=${{ pointerEvents: 'none' }} x=${f.x} y=${f.y + j * 14} textAnchor=${f.at}>${s}</text>`))}</g></svg>`;
  };

  /* balance: the flows of a bubble against the flows that cross the border of its own diagram */
  const nameOf = (f, d, end) => f.n || (d.nodes.find(n => n.id === f[end]) || {}).id;   // an arrow without a name carries the store's data
  const ofBubble = (d, id) => ({ in: d.flows.filter(f => f.b === id || (f.two && f.a === id)).map(f => nameOf(f, d, f.b === id ? 'a' : 'b')), out: d.flows.filter(f => f.a === id || (f.two && f.b === id)).map(f => nameOf(f, d, f.a === id ? 'b' : 'a')) });
  const ofBorder = d => ({ in: d.flows.filter(f => isPt(f.a)).map(f => f.n), out: d.flows.filter(f => isPt(f.b)).map(f => f.n) });
  const uniq = a => [...new Set(a)];
  const balance = (parent, id, child, dict) => {
    const leaves = n => dict[n] ? dict[n].flatMap(leaves) : [n], A = ofBubble(parent, id), B = ofBorder(child), rows = [];
    for (const dir of ['in', 'out']) {
      const kids = uniq(B[dir]), used = new Set();
      uniq(A[dir]).forEach(p => { const L = leaves(p), mine = kids.filter(k => leaves(k).every(x => L.includes(x))); mine.forEach(k => used.add(k)); const got = mine.flatMap(leaves); rows.push([dir, p, mine.join(' + '), L.every(x => got.includes(x))]); });
      kids.filter(k => !used.has(k)).forEach(k => rows.push([dir, '', k, false]));
    }
    return rows;
  };
  const twice = d => { const ids = d.nodes.filter(n => n.k === 'p').map(n => n.id); return uniq(ids.filter((x, i) => ids.indexOf(x) !== i)); };

  /* ── the explorer: Next (or a tap on the marked bubble) goes one level down; the balance check compares the two levels ── */
  function Explore({ ar, sys, tabs }) {
    const [i, ctl] = useSteps(sys.levels.length, 5200), [chk, setChk] = useState(false);
    const d = sys.levels[i], up = i ? sys.levels[i - 1] : null, rows = up ? balance(up, up.zoom, d, sys.dict) : [], bad = rows.filter(r => !r[3]), dup = twice(d), show = chk && up, pn = up && up.nodes.find(n => n.id === up.zoom);
    return html`<figure className="fig"><div className="fig-stage"><div className="sev6-w" dir="ltr">${tabs}
      <p style=${{ fontWeight: 700, textAlign: 'center', marginBottom: '4px' }}>${d.name}</p>
      ${show ? html`<div className="sev6-t"><div className="sev6-r sev6-h"><span></span><span>${'Bubble ' + up.zoom}</span><span>${'Inside it'}</span><span></span></div>
          ${rows.map((r, j) => html`<div key=${j} className=${'sev6-r sev6-' + (r[3] ? 'ok' : 'bad')}><span>${r[0]}</span><span>${r[1] || '(nothing)'}</span><span>${r[2] || '(nothing)'}</span><span>${r[3] ? '✓' : '✗'}</span></div>`)}</div>
          <${Say} s=${bad.length ? 'bad' : 'ok'}>${bad.length ? 'NOT balanced: ' + bad.length + (bad.length > 1 ? ' flows do' : ' flow does') + ' not match' : 'Balanced'}</${Say}>${dup.length > 0 && html`<${Say} s="bad">${'Number used twice: ' + dup.join(', ')}</${Say}>`}`
        : html`<${Draw} key=${i + d.name} d=${d} zoom=${d.zoom} onZoom=${sys.levels[i + 1] && (() => ctl.go(i + 1))} from=${pn && [pn.x, pn.y]} />`}
      <div className="sev6-row"><button className="sev6-act" disabled=${!up} style=${up ? null : { opacity: .5 }} onClick=${() => { ctl.go(i); setChk(!chk); }}>${show ? 'Show the drawing' : up ? 'Check the balance' : 'Balance: from the next level'}</button></div></div></div>
      <${Cap} ...${show ? sys.why && sys.why[i] || WHY : d} showAr=${ar} /><${Bar} steps=${sys.levels} i=${i} ctl=${ctl} /></figure>`;
  }
  const WHY = { en: 'Left: what flows into and out of the bubble. Right: what crosses the border of its own diagram. The two <b>must match</b>.', ar: 'على الشمال اللي داخل واللي خارج من الدايرة، وعلى اليمين اللي بيعدّي حدود الرسمة بتاعتها. <b>لازم يبقوا زي بعض</b>.' };
  const explorer = list => function DfdExplorer({ ar }) {
    const [k, setK] = useState(0);
    return html`<${Explore} key=${k} ar=${ar} sys=${list[k]} tabs=${list.length > 1 ? html`<${Tabs} items=${list.map(s => s.tab)} v=${k} set=${setK} />` : null} />`;
  };

  /* section 8: RMS */
  const RMS = { dict: { 'valid-numbers': ['a', 'b', 'c'] }, levels: [
    { name: 'Level 0: context diagram', h: 190, zoom: '0', nodes: [E('User', 56, 150, 40), P('0', ['Compute-', 'RMS', '0'], 225, 62, 54, 42)],
      flows: [F('User', '0', 'data-items', 74, 62, 'middle', { c: -40 }), F('0', 'User', 'result', 200, 160, 'start', { c: -40 })],
      en: 'One bubble, number <b>0</b>, and the only entity: <b>User</b>. Tap the marked bubble or press Next to open it.', ar: 'دايرة واحدة رقمها <b>0</b>، و entity واحد هو الـ <b>User</b>. دوس على الدايرة المتعلمة أو Next عشان نفتحها.' },
    { name: 'Level 1: inside bubble 0', h: 252, zoom: '0.3', nodes: [P('0.1', ['Read-', 'numbers', '0.1'], 84, 48), P('0.2', ['Validate-', 'numbers', '0.2'], 236, 48), P('0.3', ['Compute-', 'rms', '0.3'], 236, 188), P('0.4', ['Display', '0.4'], 84, 188)],
      flows: [F([14, 128], '0.1', 'data-items', 4, 143, 'start', { c: -10 }), F('0.1', '0.2', 'numbers', 160, 38, 'middle'), F('0.2', '0.3', 'valid-numbers', 243, 112, 'start', { l: ['valid-', 'numbers'] }), F('0.2', '0.4', 'error', 140, 112, 'end'), F('0.3', '0.4', 'RMS', 160, 206, 'middle'), F('0.4', [10, 244], 'result', 4, 218, 'start')],
      en: 'Read, validate, compute, display. The entity is gone. Coloured arrows cross the border: <b>data-items</b> and <b>result</b>.', ar: 'نقرا ونتأكد ونحسب ونعرض. الـ entity اختفى. الأسهم الملونة هي اللي بتعدّي الحدود: <b>data-items</b> و <b>result</b>.' },
    { name: 'Level 2: inside bubble 0.3', h: 238, zoom: '0.3.1', nodes: [P('0.3.1', ['Calculate-', 'squared-', 'sum', '0.3.1'], 78, 52, 48, 42), P('0.3.2', ['Calculate-', 'mean', '0.3.2'], 246, 52, 46), P('0.3.3', ['Calculate-', 'root', '0.3.3'], 166, 180, 46)],
      flows: [F([20, 150], '0.3.1', 'valid-numbers', 4, 166, 'start', { c: -8 }), F('0.3.1', '0.3.2', 'squared-sum', 163, 28, 'middle', { l: ['squared-', 'sum'] }), F('0.3.2', '0.3.3', 'mean-square', 220, 124, 'start'), F('0.3.3', [50, 226], 'RMS', 74, 206, 'middle')],
      en: 'Only bubble 0.3 is opened. Its children are <b>0.3.1, 0.3.2, 0.3.3</b>.', ar: 'فتحنا الدايرة 0.3 بس، وولادها أرقامهم <bdi dir="ltr"><b>0.3.1, 0.3.2, 0.3.3</b></bdi>.' },
    { name: 'Level 3: inside bubble 0.3.1', h: 238, nodes: [P('0.3.1.1', ['Square', '0.3.1.1'], 52, 70, 42, 26), P('0.3.1.2', ['Square', '0.3.1.2'], 155, 70, 42, 26), P('0.3.1.3', ['Square', '0.3.1.3'], 258, 70, 42, 26), P('0.3.1.4', ['Sum', '0.3.1.4'], 155, 166, 42, 26)],
      flows: [F([52, 6], '0.3.1.1', 'a', 62, 20), F([155, 6], '0.3.1.2', 'b', 165, 20), F([258, 6], '0.3.1.3', 'c', 268, 20), F('0.3.1.1', '0.3.1.4', 'asq', 78, 132, 'end'), F('0.3.1.2', '0.3.1.4', 'bsq', 161, 124), F('0.3.1.3', '0.3.1.4', 'csq', 232, 132), F('0.3.1.4', [155, 234], 'squared-sum', 164, 222)],
      en: 'Three <b>Square</b> bubbles and one <b>Sum</b>. The names now have three points: 0.3.1.1 and so on.', ar: 'تلات دواير <b>Square</b> ودايرة <b>Sum</b>. الأرقام بقى فيها تلات نقط زي 0.3.1.1.' }],
    why: { 3: { en: 'The names differ, but the dictionary says <b>valid-numbers = a + b + c</b>. So it is balanced.', ar: 'الأسماء مختلفة، بس الـ dictionary بيقول إن الـ valid-numbers هي <b>a و b و c</b> مع بعض. يبقى balanced.' } } };

  /* section 9: Tic-Tac-Toe */
  const TTT = { dict: { display: ['game', 'result'] }, levels: [
    { name: 'Level 0: context diagram', h: 190, zoom: '0', nodes: [E('Human Player', 64, 156, 56), P('0', ['Tic-Tac-Toe', 'Software', '0'], 230, 56, 54, 42)],
      flows: [F('0', 'Human Player', 'display', 92, 62, 'middle', { c: 40 }), F('Human Player', '0', 'move', 196, 158, 'start', { c: 40 })],
      en: 'One entity: the <b>Human Player</b>. The computer is <b>not</b> an entity: it is inside the bubble.', ar: 'عندنا entity واحد: الـ <b>Human Player</b>. الكمبيوتر <b>مش</b> entity لأنه جوه الدايرة نفسها.' },
    { name: 'Level 1: inside bubble 0', h: 250, nodes: [P('0.2', ['validate-', 'move', '0.2'], 58, 64), P('0.1', ['display-', 'board', '0.1'], 252, 64), P('0.3', ['play-', 'move', '0.3'], 58, 188), P('0.4', ['check-', 'winner', '0.4'], 252, 188), S('board', 155, 126, 42)],
      flows: [F([58, 4], '0.2', 'move', 68, 18), F('0.2', 'board', '', null, null, null, { bx: -22 }), F('0.3', 'board', '', null, null, null, { bx: -22 }), F('board', '0.1', '', null, null, null, { ax: 22 }), F('board', '0.4', '', null, null, null, { ax: 22 }), F('0.1', [252, 4], 'game', 242, 18, 'end'), F('0.4', [252, 247], 'result', 242, 242, 'end')],
      en: 'Four bubbles around the store <b>board</b>. 0.2 and 0.3 <b>write</b> to it, 0.1 and 0.4 <b>read</b> from it.', ar: 'أربع دواير حوالين الـ store اللي اسمه <b>board</b>. الدايرتين 0.2 و 0.3 <b>بيكتبوا</b>، و 0.1 و 0.4 <b>بيقروا</b>.' }],
    why: { 1: { en: '<b>display = game + result</b> in the dictionary, so one arrow became two and it is still balanced.', ar: 'الـ dictionary بيقول إن الـ display هو <b>game و result</b>، فالسهم الواحد بقى اتنين والرسمة لسه balanced.' } } };

  /* section 10: the supermarket, as printed and corrected (‡) */
  const MD = { 'gen-winner-command': ['generate-winner-command'], 'winner-list': ['surprise-gift-winner-list', 'gold-coin-winner-list'] };
  const M0 = { name: 'Level 0: context diagram', h: 262, zoom: '0', nodes: [E('Sales-clerk', 50, 24, 46), E('Manager', 42, 112, 38), E('Customer', 186, 240, 42), { id: 'document', k: 'd', t: ['(document)'], x: 262, y: 24, w: 44, h: 18 }, P('0', ['supermarket', 'software', '0'], 186, 118, 54, 40)],
    flows: [F('Sales-clerk', '0', 'sales-details', 122, 54), F('Manager', '0', 'gen-winner-command', 28, 146, 'start', { l: ['gen-winner-', 'command'] }), F('Customer', '0', 'customer-details', 158, 194, 'end', { c: -16, ax: -14 }), F('0', 'Customer', 'CN', 214, 190, 'start', { c: -16, bx: 14 }), F('0', 'document', 'winner-list', 306, 78, 'end')],
    en: 'Three entities and a printed document. <b>Customer</b> sends details and receives CN.', ar: 'عندنا تلات entities وورقة مطبوعة. الـ <b>Customer</b> بيبعت بياناته وبياخد CN.' };
  const M1 = fix => ({ name: 'Level 1: inside bubble 0', h: 274, zoom: '0.2', nodes: [P('0.1', ['Register-', 'customer', '0.1'], 72, 62), P('0.3', ['Register-', 'sales', '0.3'], 238, 62), S('Customer-data', 72, 138, 54), S('Sales-info', 238, 138, 48), P('0.2', ['Generate-', 'winner-list', '0.2'], 155, 226, 48, 34)],
    flows: [F([34, 4], '0.1', 'customer-details', 42, 14), F('0.1', [156, 62], 'CN', 138, 54, 'middle'), F('0.1', 'Customer-data', ''), F([276, 4], '0.3', 'sales-details', 268, 14, 'end'), F('0.3', 'Sales-info', ''), F('Customer-data', '0.2', '', null, null, null, { ax: 10 }), F('Sales-info', '0.2', '', null, null, null, { ax: -20 }), F('0.2', [14, 258], 'winner-list', 6, 226), F([304, 224], '0.2', 'generate-winner-command', 232, 240, 'start', { l: ['generate-', 'winner-', 'command'] })].concat(fix ? [F('0.2', 'Sales-info', '', null, null, null, { bx: 26, c: 18 })] : []),
    en: fix ? 'Corrected ‡: a second arrow goes from 0.2 <b>back</b> to Sales-info, for the reset.' : 'Three bubbles, two stores: <b>Customer-data</b> and <b>Sales-info</b>. Open 0.2 and check the balance.', ar: fix ? 'بعد التصليح ‡: سهم تاني من 0.2 <b>راجع</b> للـ Sales-info عشان التصفير.' : 'تلات دواير واتنين stores: <b>Customer-data</b> و <b>Sales-info</b>. افتح 0.2 وراجع الـ balance.' });
  const M2 = fix => ({ name: 'Level 2: inside bubble 0.2', h: 288, nodes: [P('0.2.1', ['gen-', 'surprise-', 'gift-winner', '0.2.1'], 60, 82, 50, 39), P('0.2.3', ['find-', 'total-sales', '0.2.3'], 246, 88, 48, 32), S('total-sales', 164, 158, 44), P('0.2.2', ['gen-gold-', 'coin-gift-', 'winner', '0.2.2'], 60, 210, 48, 39), Object.assign(P(fix ? '0.2.4' : '0.2.3', ['reset', fix ? '0.2.4' : '0.2.3'], 236, 214, 38, 24), { u: 'r' })],
    flows: [F('0.2.1', [60, 4], 'surprise-gift-winner-list', 68, 14, 'start', { l: ['surprise-gift-', 'winner-list'] }), F([262, 4], '0.2.3', 'generate-winner-command', 254, 14, 'end', { l: ['generate-', 'winner-', 'command'] }), F([292, 160], '0.2.3', 'Sales-info', 308, 174, 'end'), F('0.2.3', 'total-sales', '', null, null, null, { bx: 20 }), F('total-sales', '0.2.1', '', null, null, null, { ax: -18 }),
      fix ? F('total-sales', '0.2.2', '', null, null, null, { ax: -18 }) : F('0.2.2', 'total-sales', '', null, null, null, { bx: -18 }), F('0.2.2', [60, 276], 'gold-coin-winner-list', 70, 268, 'start', { l: ['gold-coin-', 'winner-list'] }), F(fix ? '0.2.4r' : '0.2.3r', [236, 274], 'Sales-info', 308, 262, 'end')].concat(fix ? [F([36, 140], '0.2.1', 'Customer-data', 2, 152), F([36, 156], '0.2.2', 'Customer-data')] : []),
    en: fix ? 'Corrected ‡: reset is <b>0.2.4</b>, the gold bubble <b>reads</b> total-sales, and Customer-data goes into both winner bubbles.' : 'As printed. Look for a number used twice and for an arrow in the wrong direction. Then check the balance.', ar: fix ? 'بعد التصليح ‡: الـ reset بقت <b>0.2.4</b>، ودايرة الدهب <b>بتقرا</b> من total-sales، والـ Customer-data داخل للدايرتين.' : 'زي ما هي في السلايد. دوّر على رقم متكرر وسهم اتجاهه غلط، وبعدها راجع الـ balance.' });
  const MARKET = [{ tab: 'As on the slide', dict: MD, levels: [M0, M1(false), M2(false)], why: { 1: { en: 'It matches. The slide only writes one flow in two ways: <b>gen-</b> and <b>generate-</b>winner-command.', ar: 'كله مظبوط. بس السلايد كاتبة نفس السهم بطريقتين: <b>gen-</b> و <b>generate-</b> قبل winner-command.' },
      2: { en: 'Customer-data disappears, and reset writes to Sales-info although level 1 does not show it ‡. See the other tab.', ar: 'الـ Customer-data اختفى، والـ reset بيكتب في Sales-info ومفيش كده في الـ level 1 ‡. شوف الـ tab التاني.' } } },
    { tab: 'Corrected ‡', dict: MD, levels: [M0, M1(true), M2(true)], why: { 2: { en: 'Every flow has its partner, and <b>winner-list</b> is the two lists together.', ar: 'كل سهم لقى اللي يقابله، والـ <b>winner-list</b> هي القايمتين مع بعض.' } } }];

  /* section 7: the balancing figure, and two broken versions (ours) */
  const B1 = { name: 'Level 1', h: 200, zoom: 'P3', nodes: [P('P1', ['P1'], 60, 130, 28, 24), P('P2', ['P2'], 155, 42, 28, 24), P('P3', ['P3'], 250, 130, 28, 24)],
    flows: [F([10, 192], 'P1', 'a', 22, 168, 'end'), F('P1', 'P2', 'b', 92, 78, 'end'), F('P2', 'P3', 'c', 218, 78), F('P3', 'P1', 'd', 155, 122, 'middle'), F('P3', [300, 192], 'e', 288, 168)],
    en: 'Bubble <b>P3</b>: c flows in, d and e flow out. Open it.', ar: 'الدايرة <b>P3</b>: داخل لها c، وخارج منها d و e. افتحها.' };
  const B2 = v => ({ name: 'Level 2: inside bubble P3', h: 212, nodes: [P('P3.1', ['P3.1'], 155, 60, 30, 24), P('P3.2', ['P3.2'], 70, 145, 30, 24), P('P3.3', ['P3.3'], 240, 145, 30, 24)],
    flows: [F([155, 4], 'P3.1', 'c', 165, 20), F('P3.1', 'P3.3', 'c1', 210, 96), F('P3.3', 'P3.2', 'e1', 155, 138, 'middle'), F('P3.2', 'P3.1', 'd1', 100, 96, 'end'), F('P3.2', [14, 204], 'd', 26, 180, 'end')].concat(v === 1 ? [] : [F('P3.3', [296, 204], 'e', 284, 180)], v === 2 ? [F([300, 60], 'P3.3', 's', 266, 90, 'end')] : []),
    en: ['The slide\'s figure. c1, d1 and e1 stay <b>inside</b>, so they do not count.', 'Our broken copy: one arrow is lost. Which one?', 'Our broken copy: one arrow appears from nowhere. Which one?'][v], ar: ['رسمة السلايد. الأسهم c1 و d1 و e1 <b>جوه</b>، فمش بتتحسب.', 'نسخة بوظناها إحنا: فيه سهم ضاع. أنهي واحد؟', 'نسخة بوظناها إحنا: فيه سهم ظهر من العدم. أنهي واحد؟'][v] });
  const P3 = ['Slide', 'Broken 1', 'Broken 2'].map((tab, v) => ({ tab, dict: {}, levels: [B1, B2(v)] }));

  /* ── section 2: move operations between two classes; cohesion and coupling are counted (our simple count) ── */
  const OPS = [['Open()', 0], ['Close()', 0], ['GetBalance()', 0], ['Grant()', 1], ['Decrease()', 1], ['GetInstallment()', 1]], MIX = [0, 1, 0, 0, 1, 1], GOOD = [0, 0, 0, 1, 1, 1];
  function Cohesion({ ar }) {
    const [at, setAt] = useState(MIX), pairs = OPS.flatMap((o, i) => OPS.slice(i + 1).map((q, j) => [i, i + 1 + j])).filter(([i, j]) => OPS[i][1] === OPS[j][1]);
    const cross = pairs.filter(([i, j]) => at[i] !== at[j]).length, jobs = [0, 1].map(c => new Set(OPS.filter((o, i) => at[i] === c).map(o => o[1])).size), hi = jobs.every(n => n < 2);
    const cap = !cross && hi ? { en: '<b>High cohesion, low coupling.</b> Each class does one job: the slide\'s BankAccount and BankLoan.', ar: '<b>الـ cohesion عالي والـ coupling واطي.</b> كل class ليه شغلانة واحدة، زي BankAccount و BankLoan في السلايد.' }
      : !cross ? { en: 'No links between the classes, but one class does <b>two jobs</b>: its cohesion is low.', ar: 'مفيش علاقات بين الـ classes، بس فيه class بيعمل <b>شغلانتين</b>، يعني الـ cohesion بتاعه واطي.' }
      : { en: 'Tap an operation to move it to the other class. Operations of the same job share data, so splitting them makes links (our count).', ar: 'دوس على أي operation تنقلها للـ class التاني. اللي شغلانتهم واحدة بيستخدموا نفس الداتا، فلو فرّقتهم بيظهر علاقات (العد ده من عندنا).' };
    return html`<figure className="fig"><div className="fig-stage"><div className="sev6-w" dir="ltr"><${G} c="1fr 1fr">${[0, 1].map(c => html`<div key=${c}><${Bx} s=${jobs[c] > 1 ? 'bad' : 'ok'}><b>${'Class ' + 'AB'[c]}</b><small>${jobs[c] > 1 ? 'cohesion: low' : jobs[c] ? 'cohesion: high' : 'empty'}</small></${Bx}>
        <div style=${{ display: 'grid', gap: '4px', marginTop: '5px' }}>${OPS.map((o, i) => at[i] === c && html`<button key=${i} className="sev6-act" style=${{ borderStyle: o[1] ? 'dashed' : 'solid', padding: '4px 2px' }} aria-label=${'Move ' + o[0]} onClick=${() => setAt(at.map((x, j) => j === i ? 1 - x : x))}>${o[0]}<br/><small style=${{ fontWeight: 500, fontSize: '.76rem' }}>${o[1] ? 'loan' : 'account'}</small></button>`)}</div></div>`)}</${G}>
      <${Say} s=${cross ? 'bad' : 'ok'}>${'Links between the classes (coupling): ' + cross}</${Say}>
      <div className="sev6-row"><button className="sev6-act" onClick=${() => setAt(GOOD)}>Good design</button><button className="sev6-act" onClick=${() => setAt(MIX)}>Mix again</button></div></div></div><${Cap} ...${cap} showAr=${ar} /></figure>`;
  }

  /* ── section 5: the symbols of the slide, one by one ── */
  const SY = [
    [{ nodes: [E('Customer', 155, 45, 48)], flows: [] }, 'External entity', '<b>Entity:</b> source and destination of data. A <b>rectangle</b> with its name.', 'الـ <b>entity</b>: الداتا جاية منه أو رايحة له. <b>مستطيل</b> جواه الاسم.'],
    [{ nodes: [P('0.1', ['Register-', 'customer', '0.1'], 155, 45)], flows: [] }, 'Process', '<b>Process:</b> an action taken on the data. A <b>circle</b> (bubble) or a round-edged rectangle.', 'الـ <b>process</b>: شغل بيتعمل على الداتا. <b>دايرة</b> أو مستطيل حروفه مدورة.'],
    [{ nodes: [S('Customer-data', 155, 45, 56)], flows: [] }, 'Data store', '<b>Data storage:</b> data kept in the system. <b>Two parallel lines</b>, or a rectangle with one side missing.', 'الـ <b>data storage</b>: داتا متخزنة جوه السيستم. <b>خطين متوازيين</b>، أو مستطيل ناقص ضلع.'],
    [{ nodes: [], flows: [F([80, 50], [230, 50], 'customer-details', 155, 38, 'middle')] }, 'Data flow', '<b>Data flow:</b> from the <b>base</b> of the arrow (source) to its <b>head</b> (destination). The name of the data is on it.', 'الـ <b>data flow</b>: من <b>أول السهم</b> (المصدر) لـ <b>راسه</b> (الوجهة)، ومكتوب عليه اسم الداتا.'],
    [{ nodes: [{ id: 'winner-list', k: 'd', t: ['winner-list'], x: 155, y: 45, w: 52, h: 24 }], flows: [] }, 'Output', '<b>Output:</b> a fifth shape in the slide\'s figure, a printed document. The text still counts <b>four</b> components.', 'الـ <b>output</b>: شكل خامس في رسمة السلايد لورقة مطبوعة. بس الكلام نفسه بيعد <b>أربع</b> مكونات.']];
  function Symbols({ ar }) {
    const steps = SY.map(s => ({ en: s[2], ar: s[3] })), [i, ctl] = useSteps(5, 4200);
    return html`<figure className="fig"><div className="fig-stage"><div className="sev6-w" dir="ltr"><p style=${{ fontWeight: 700, textAlign: 'center' }}>${SY[i][1]}</p><${Draw} key=${i} d=${Object.assign({ h: 90, name: SY[i][1] }, SY[i][0])} />
      <${G} c="repeat(5, 1fr)">${['▭', '◯', '═', '→', '▱'].map((s, j) => html`<${Bx} key=${j} s=${j === i ? 'on' : ''}><b>${s}</b></${Bx}>`)}</${G}></div></div><${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 6: a definition is read by a small parser, which then judges the data you put in ── */
  const DEFS = ['a+(b)', '[a,b]', '{name}5', '{name}*', 'item+(note)+[cash,card]'];
  const parseDef = s => s.match(/\([^)]*\)|\[[^\]]*\]|\{[^}]*\}(\*|\d+)|[\w-]+/g).map(t => t[0] === '(' ? { k: 'opt', of: [t.slice(1, -1)] } : t[0] === '[' ? { k: 'sel', of: t.slice(1, -1).split(',') } : t[0] === '{' ? { k: 'rep', of: [t.slice(1, t.indexOf('}'))], n: t.endsWith('*') ? '*' : +t.slice(t.indexOf('}') + 1) } : { k: 'one', of: [t] });
  const judge = (terms, have) => { for (const t of terms) { const c = t.of.map(x => have.filter(h => h === x).length), sum = c.reduce((a, b) => a + b, 0);
    if (t.k === 'one' && sum !== 1) return ['needs ' + t.of[0] + ' exactly once', 'لازم ' + t.of[0] + ' ييجي مرة واحدة'];
    if (t.k === 'opt' && sum > 1) return [t.of[0] + ' may come once or not at all', 'الـ ' + t.of[0] + ' ييجي مرة أو ميجيش'];
    if (t.k === 'sel' && sum !== 1) return ['needs one of ' + t.of.join(' or ') + ', and only one', 'لازم واحد بس من ' + t.of.join(' أو ')];
    if (t.k === 'rep' && t.n !== '*' && sum !== t.n) return ['needs ' + t.n + ' of ' + t.of[0] + ', you have ' + sum, 'لازم ' + t.n + ' من ' + t.of[0] + ' وإنت عندك ' + sum]; } return null; };
  function Dictionary({ ar }) {
    const [k, setK] = useState(0), [have, setHave] = useState([]), terms = parseDef(DEFS[k]), err = judge(terms, have), names = terms.flatMap(t => t.of);
    const cap = err ? { en: 'Not yet: ' + err[0] + '.', ar: 'لسه: ' + err[1] + '.' } : have.length ? { en: '<b>Allowed.</b> This data fits the definition. Try to add more.', ar: '<b>مسموح.</b> الداتا دي ماشية مع التعريف. جرب تزود كمان.' } : { en: '<b>Allowed</b> even when empty: * means zero or more.', ar: '<b>مسموح</b> حتى وهو فاضي، لأن النجمة معناها صفر أو أكتر.' };
    return html`<figure className="fig"><div className="fig-stage"><div className="sev6-w" dir="ltr"><div className="sev6-tabs" style=${{ gridTemplateColumns: 'repeat(4, minmax(0,1fr))' }}>${DEFS.map((x, j) => html`<button key=${j} style=${j === 4 ? { gridColumn: '1 / -1' } : null} aria-pressed=${String(k === j)} onClick=${() => { setK(j); setHave([]); }}>${j === 4 ? 'order = ' + x : x}</button>`)}</div>
      <p style=${{ textAlign: 'center' }}>Tap to put data in:</p><div className="sev6-row">${names.map(n => html`<button key=${n} className="sev6-act" onClick=${() => have.length < 7 && setHave(have.concat(n))}>${'+ ' + n}</button>`)}<button className="sev6-act" style=${{ borderColor: 'var(--line)' }} onClick=${() => setHave([])}>Empty</button></div>
      <div style=${{ minHeight: '58px', marginTop: '7px' }}><${Bx} s=${err ? 'bad' : 'ok'}><b>${have.length ? have.join(' + ') : '(nothing)'}</b><small>${err ? '✗ not allowed' : '✓ allowed'}</small></${Bx}></div></div></div><${Cap} ...${cap} showAr=${ar} /></figure>`;
  }

  /* ── section 12: the two figures; a small checker finds the errors from the drawing itself ── */
  const lint = d => { const kind = v => isPt(v) ? 'x' : d.nodes.find(n => n.id === v).k, out = {};
    d.flows.forEach((f, i) => { const a = kind(f.a), b = kind(f.b); if (a === 's' && b === 's') out['f' + i] = 'ss'; else if ((a === 'x' && b === 's') || (a === 's' && b === 'x')) out['f' + i] = 'xs'; else if (a !== 's' && b !== 's' && !f.n) out['f' + i] = 'nn'; });
    d.nodes.forEach((n, i) => { if (n.k !== 'p') return; const b = ofBubble(d, n.id); if (!b.out.length) out['n' + i] = 'in'; });
    return out; };
  const WHYS = {
    xs: ['from outside <b>straight into a store</b>. Data must pass through a process.', 'سهم من بره <b>على الـ store على طول</b>. الداتا لازم تعدّي على process.'],
    ss: ['from <b>store to store</b>, with no process between them.', 'سهم من <b>store لـ store</b> ومفيش process بينهم.'],
    nn: ['this data flow has <b>no name</b>.', 'الـ data flow ده <b>مالوش اسم</b>.'],
    ct: ['one bubble <b>or</b> the other, by a condition. That is <b>control</b>, and a DFD does not represent it.', 'يا الدايرة دي <b>يا</b> التانية حسب شرط. ده <b>control</b>، والـ DFD مش بيرسمه.'],
    in: ['this bubble has <b>only inputs</b>. Nothing comes out of it.', 'الدايرة دي <b>كله داخل</b> ومفيش حاجة بتخرج منها.'] };
  const FE1 = { name: 'Find Error Example-1', h: 168, nodes: [P('Check number', ['Check', 'number'], 100, 84, 38, 28), P('Generate Error', ['Generate', 'Error'], 200, 34, 40, 26), P('Search', ['Search'], 196, 134, 36, 24)],
    flows: [F([6, 84], 'Check number', 'number', 32, 74, 'middle'), F('Check number', 'Generate Error', ''), F('Check number', 'Search', 'number', 140, 128, 'end'), F('Generate Error', [306, 34], 'message', 308, 24, 'end'), F('Search', [306, 134], '[found, not-found]', 308, 106, 'end', { l: ['[found,', 'not-found]'] })] };
  const FE4 = { name: 'Find 4 Errors', h: 292, nodes: [S('Item-file', 46, 98, 40), S('inventory', 146, 38, 40), P('Process-order', ['Process-', 'order', '0.2'], 146, 122), P('Handle-query', ['Handle-', 'query', '0.3'], 260, 92, 40, 32), P('Handle-indent-request', ['Handle-', 'indent-', 'request', '0.4'], 50, 200, 44, 38), S('Sales-statistics', 248, 182, 58), S('pending-order', 134, 262, 50)],
    flows: [F([184, 4], 'inventory', 'item', 156, 16, 'end'), F('inventory', 'Item-file', '', null, null, null, { ax: -28, bx: 18 }), F('Process-order', 'inventory', ''), F([240, 26], 'Handle-query', 'query', 238, 24, 'end'), F([298, 22], 'Handle-query', 'statistics', 308, 14, 'end'), F('Sales-statistics', 'Handle-query', ''), F('Process-order', 'Sales-statistics', '', null, null, null, { two: true, bx: -22 }), F('Item-file', 'Handle-indent-request', '', null, null, null, { ax: -34, bx: -10 }), F('Process-order', 'Handle-indent-request', 'statistics', 106, 134, 'end'), F('Process-order', 'pending-order', ''), F('pending-order', 'Handle-indent-request', '', null, null, null, { ax: -30 }), F('Process-order', [212, 256], 'Material-issue-slip + bill', 306, 270, 'end', { l: ['Material-issue-', 'slip + bill'] })] };
  const finder = (d, extra, text, story) => function FindErrors({ ar }) {
    const errs = Object.assign(lint(d), extra), keys = Object.keys(errs), [got, setGot] = useState([]), [last, setLast] = useState(null), hit = last && errs[last], all = got.length === keys.length;
    const cap = last === 'all' ? text.end : hit ? { en: 'Error: ' + WHYS[hit][0], ar: 'غلطة: ' + WHYS[hit][1] } : last ? { en: 'This part breaks no rule. Look for another one.', ar: 'الجزء ده مش كاسر أي قاعدة. دوّر على غيره.' } : text.start;
    const tap = id => { setLast(id); if (errs[id] && !got.includes(id)) setGot(got.concat(id)); };
    return html`<figure className="fig"><div className="fig-stage"><div className="sev6-w" dir="ltr">${story && html`<p style=${{ marginBottom: '6px' }}>${story}</p>`}
      <${Draw} d=${d} tap=${tap} cls=${id => got.includes(id) ? 'sev6-err' : last === id ? 'sev6-good' : ''} />
      <div className="sev6-row"><b>${'Found ' + got.length + ' / ' + keys.length}</b><button className="sev6-act" onClick=${() => { setGot(keys); setLast('all'); }}>Show all</button><button className="sev6-act" style=${{ borderColor: 'var(--line)' }} onClick=${() => { setGot([]); setLast(null); }}>Clear</button></div></div></div><${Cap} ...${all && !hit ? text.end : cap} showAr=${ar} /></figure>`;
  };
  const Find1 = finder(FE1, { n0: 'ct' }, { start: { en: 'Two things are wrong. Tap an <b>arrow</b> or a <b>bubble</b>.', ar: 'فيه حاجتين غلط. دوس على <b>سهم</b> أو <b>دايرة</b>.' }, end: { en: 'Our answer ‡: an arrow with <b>no name</b>, and Check number tries to show <b>control</b>. The slide prints no answer.', ar: 'حلنا ‡: سهم <b>مالوش اسم</b>، ودايرة Check number بتحاول توضح <b>control</b>. السلايد مش كاتبة إجابة.' } }, 'Less than -1000 or greater than +1000: error message. Otherwise: search for the number.');
  const Find4 = finder(FE4, {}, { start: { en: 'Four things are wrong. Tap an <b>arrow</b> or a <b>bubble</b>.', ar: 'فيه أربع حاجات غلط. دوس على <b>سهم</b> أو <b>دايرة</b>.' }, end: { en: 'Our four ‡: item into a store, store to store, and two bubbles (0.3, 0.4) with only inputs. In 0.3, <b>statistics</b> should go out.', ar: 'الأربعة عندنا ‡: الـ item داخل store على طول، وسهم من store لـ store، ودايرتين (0.3 و 0.4) كله داخل. وفي 0.3 الـ <b>statistics</b> المفروض تخرج.' } });

  window.FIGS = Object.assign(window.FIGS || {}, { 'se-6-cohesion': Cohesion, 'se-6-symbols': Symbols, 'se-6-dictionary': Dictionary, 'se-6-balance': explorer(P3), 'se-6-rms': explorer([RMS]), 'se-6-tictactoe': explorer([TTT]), 'se-6-market': explorer(MARKET), 'se-6-find1': Find1, 'se-6-find4': Find4 });
})();

/* ── part L7 ── */
/* ── part L7 ── */
// Software Engineering visuals, Lecture 7 (design methods, notations, validation). Everything comes from the lecture's notes; our own examples say so.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar } = window.FIGKIT;
  const CSS = `
.sev7-w{ max-width:440px; margin:0 auto; color:var(--ink); font-size:.84rem; line-height:1.3; }
.sev7-w p{ margin:0; }
.sev7-tabs{ display:grid; gap:5px; margin-bottom:8px; }
.sev7-tabs button{ font:700 .8rem/1.2 var(--body); min-height:34px; padding:4px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.sev7-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.sev7-g{ display:grid; gap:6px; align-items:stretch; }
.sev7-bx{ border:1.5px solid var(--line); border-radius:3px; background:var(--paper); padding:3px 5px; text-align:center; min-width:0; overflow-wrap:break-word; transition:background .35s, border-color .35s; }
.sev7-bx.sev7-p{ border-radius:14px; }
.sev7-bx.sev7-l{ text-align:left; padding:4px 8px; }
.sev7-bx b{ display:block; font-size:.79rem; line-height:1.25; } .sev7-bx small{ display:block; font-size:.75rem; line-height:1.3; color:var(--graphite); }
.sev7-bx.sev7-on{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 18%, var(--paper)); box-shadow:0 0 0 1px var(--fig-k); }
.sev7-bx.sev7-ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); }
.sev7-bx.sev7-bad{ border-color:var(--pen); background:color-mix(in srgb, var(--pen) 12%, var(--paper)); box-shadow:0 0 0 1px var(--pen); }
.sev7-bx.sev7-dash{ border-style:dashed; color:var(--graphite); }
.sev7-dn{ text-align:center; line-height:1.15; padding:2px 0; font-size:.75rem; color:var(--graphite); } .sev7-dn.sev7-on{ color:var(--fig-k); font-weight:700; } .sev7-dn.sev7-bad{ color:var(--pen); font-weight:700; }
.sev7-say{ min-height:34px; display:grid; place-items:center; text-align:center; font-weight:700; margin-top:6px !important; }
.sev7-say.sev7-k{ color:var(--fig-k); } .sev7-say.sev7-bad{ color:var(--pen); } .sev7-say.sev7-ok{ color:var(--ok); }
.sev7-row{ display:grid; grid-template-columns:20px 1fr; gap:6px; padding:3px 6px; border-radius:6px; font-size:.8rem; line-height:1.3; color:var(--graphite); }
.sev7-row.sev7-past{ color:var(--ink); } .sev7-row.sev7-on{ background:color-mix(in srgb, var(--fig-k) 18%, var(--paper)); color:var(--ink); font-weight:700; }
.sev7-svg{ display:block; width:100%; height:auto; max-width:330px !important; margin:0 auto; } .sev7-svg text{ fill:var(--ink); font:700 15px var(--body); }
.sev7-lay{ border:1px solid var(--line); border-radius:4px; font-size:.74rem; line-height:1; height:21px; display:grid; place-items:center; white-space:nowrap; background:var(--paper); color:var(--graphite); }
.sev7-lay.sev7-on{ background:color-mix(in srgb, var(--fig-k) 24%, var(--paper)); border-color:var(--fig-k); color:var(--ink); font-weight:700; }
.sev7-ca{ display:flex; gap:3px; align-items:center; justify-content:center; font-size:.73rem; line-height:1.15; min-height:28px; color:var(--graphite); } .sev7-ca svg{ flex:none; }
.sev7-ca.sev7-on{ color:var(--fig-k); font-weight:700; }
@media (prefers-reduced-motion: reduce){ .sev7-bx{ transition:none; } }
`;
  if (!document.getElementById('sev7-css')) { const s = document.createElement('style'); s.id = 'sev7-css'; s.textContent = CSS; document.head.appendChild(s); }
  // F = a file or table (plain rectangle), P = a process (round-edged), as in the lecture's figures
  const Bx = ({ s, l, p, children }) => html`<div className=${'sev7-bx' + (p ? ' sev7-p' : '') + (s ? ' sev7-' + s : '') + (l ? ' sev7-l' : '')}>${children}</div>`;
  const G = ({ c, children, gap }) => html`<div className="sev7-g" style=${{ gridTemplateColumns: c, gap: gap || null }}>${children}</div>`;
  const Dn = ({ s, children }) => html`<div className=${'sev7-dn' + (s ? ' sev7-' + s : '')}>${children || '↓'}</div>`;
  const Say = ({ s, children }) => html`<p className=${'sev7-say' + (s ? ' sev7-' + s : '')}>${children}</p>`;
  const Tabs = ({ items, v, set }) => html`<div className="sev7-tabs" style=${{ gridTemplateColumns: `repeat(${items.length}, minmax(0,1fr))` }}>${items.map((x, j) => html`<button key=${j} aria-pressed=${String(v === j)} onClick=${() => set(j)}>${x}</button>`)}</div>`;
  const Fg = ({ ar, steps, i, ctl, children }) => html`<figure className="fig"><div className="fig-stage"><div className="sev7-w" dir="ltr">${children}</div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;

  /* ── section 1: functions round one shared memory, against objects that send messages ── */
  function FunRun({ ar, tabs }) {
    const steps = [
      { en: 'F1, F2 and F3 <b>exchange data in both directions</b> with one <b>shared memory</b>.', ar: 'كل من F1 و F2 و F3 <b>بيقرا ويكتب</b> في <b>shared memory</b> واحدة.' },
      { en: 'Calls: F1 calls F4 and F5, F2 calls F4, F3 calls F5.', ar: 'النداءات: الأولى بتنادي F4 و F5، والتانية بتنادي F4، والتالتة بتنادي F5.' },
      { en: 'The shared data changes: <b>every function that uses it</b> can be affected ‡.', ar: 'الداتا المشتركة اتغيرت: <b>كل function بتستعملها</b> ممكن تتأثر ‡.' }];
    const [i, ctl] = useSteps(3, 4000), X = { F1: 48, F2: 155, F3: 262 }, Y = { F4: 100, F5: 210 }, bad = i === 2;
    const box = (n, x, y, st) => html`<g key=${n}><rect x=${x - 32} y=${y} width="64" height="32" rx="14" fill=${st === 'bad' ? 'color-mix(in srgb, var(--pen) 16%, var(--paper))' : st ? 'color-mix(in srgb, var(--fig-k) 22%, var(--paper))' : 'var(--paper)'} stroke=${st === 'bad' ? 'var(--pen)' : st ? 'var(--fig-k)' : 'var(--graphite)'} strokeWidth="2" /><text x=${x} y=${y + 21} textAnchor="middle">${n}</text></g>`;
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>${tabs}
      <svg className="sev7-svg" viewBox="0 0 310 206" role="img" aria-label="Shared memory on top, F1 to F3 under it, F4 and F5 at the bottom">
        <defs><marker id="sev7-ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="var(--graphite)" /></marker></defs>
        <rect x="14" y="4" width="282" height="36" rx="3" fill=${bad ? 'color-mix(in srgb, var(--pen) 22%, var(--paper))' : 'color-mix(in srgb, var(--fig-k) 14%, var(--paper))'} stroke=${bad ? 'var(--pen)' : 'var(--fig-k)'} strokeWidth="2" /><text x="155" y="27" textAnchor="middle">${bad ? 'Shared memory: changed!' : 'Shared memory'}</text>
        ${Object.keys(X).map(k => html`<line key=${k} x1=${X[k]} y1="44" x2=${X[k]} y2="82" stroke=${i === 1 ? 'var(--line)' : 'var(--graphite)'} strokeWidth="2.2" markerStart="url(#sev7-ah)" markerEnd="url(#sev7-ah)" />`)}
        ${[['F1', 'F4'], ['F1', 'F5'], ['F2', 'F4'], ['F3', 'F5']].map(([a, b]) => html`<line key=${a + b} x1=${X[a]} y1="118" x2=${Y[b] + (X[a] < Y[b] ? -10 : 10)} y2="165" stroke=${i === 1 ? 'var(--fig-k)' : 'var(--graphite)'} strokeWidth=${i === 1 ? 2.8 : 1.6} markerEnd="url(#sev7-ah)" />`)}
        ${Object.keys(X).map(k => box(k, X[k], 85, bad ? 'bad' : i === 0 ? 'on' : ''))}${Object.keys(Y).map(k => box(k, Y[k], 169, i === 1 ? 'on' : ''))}</svg></${Fg}>`;
  }
  function ObjRun({ ar, tabs }) {
    const steps = [
      { en: 'Each object <b>hides its data</b> and has a <b>set of permitted operations</b>. (Names are ours.)', ar: 'كل object <b>مخبي الداتا بتاعته</b> وليه <b>عمليات مسموحة</b>. (الأسماء من عندنا.)' },
      { en: 'Payslip needs the net pay. It does not read the data: it <b>sends a message</b>.', ar: 'الـ Payslip عايز صافي المرتب. مش بيقرا الداتا بنفسه، ده <b>بيبعت message</b>.' },
      { en: 'The message holds an <b>instruction to activate a function</b>. Only the result comes back.', ar: 'الرسالة فيها <b>أمر بتشغيل function</b>، واللي بيرجع هو النتيجة بس.' },
      { en: 'Employee stores its data in a new way. Payslip <b>does not notice</b>: the operation is the same.', ar: 'الـ Employee غيّر طريقة تخزين الداتا، والـ Payslip <b>محسش بحاجة</b>: العملية زي ما هي.' }];
    const [i, ctl] = useSteps(4, 4200);
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>${tabs}
      <${Bx} l=${true} s=${i === 1 ? 'on' : i === 3 ? 'ok' : ''}><b>object: Payslip${i === 3 ? '  (no change)' : ''}</b><small>operation: print()</small></${Bx}>
      <div style=${{ minHeight: '42px', display: 'grid', placeItems: 'center' }}><${Dn} s=${i === 1 || i === 2 ? 'on' : ''}>${i === 1 ? '↓ message: getNetPay()' : i === 2 ? '↑ the result: net pay' : '↓ messages only ↑'}</${Dn}></div>
      <${Bx} l=${true} s=${i === 2 ? 'on' : ''}><b>object: Employee</b><small>operations: getNetPay(), addBonus()</small><div style=${{ height: '5px' }}></div><${Bx} s=${i === 3 ? 'bad' : 'dash'}><small>${i === 3 ? 'hidden data: stored in a new way' : 'hidden data: pay, deductions'}</small></${Bx}></${Bx}></${Fg}>`;
  }
  function Views({ ar }) {
    const [k, setK] = useState(0), tabs = html`<${Tabs} items=${['Functions', 'Objects']} v=${k} set=${setK} />`;
    return k ? html`<${ObjRun} key="o" ar=${ar} tabs=${tabs} />` : html`<${FunRun} key="f" ar=${ar} tabs=${tabs} />`;
  }

  /* ── section 4: the payroll DFD, drawn in the order you would draw it in the exam ── */
  const OUT = [['Tax', 'tax deduction + SS number + tax office', 'Write tax transaction', 'Tax transactions', 'الضرايب'], ['Pension', 'pension deduction + SS number', 'Write pension data', 'Pension data', 'المعاش'], ['Payslip', 'employee data + deductions', 'Print payslip', 'PRINTER', 'ورقة المرتب'], ['Bank', 'net payment + bank account info.', 'Write bank transaction', 'Bank transactions', 'البنك'], ['Social', 'social security deduction + SS number', 'Write social security data', 'Social security data', 'التأمينات']];
  const TOTAL = 2 + 1 + 1 + OUT.length;
  function Payroll({ ar }) {
    const steps = [
      { en: 'Two files feed two <b>read</b> processes. Square corners = file, round = process.', ar: 'ملفين داخلين على اتنين processes بيقروا. <b>المربع ملف، والمدوّر process</b>.' },
      { en: 'Both results enter <b>Validate employee data</b>.', ar: 'الناتجين بيدخلوا على <b>Validate employee data</b>.' },
      { en: '<b>Compute salary</b> takes the valid record and reads <b>two tables</b>.', ar: 'عند <b>Compute salary</b> بيدخل السجل السليم، ومعاه <b>جدولين</b>.' }]
      .concat(OUT.map((o, j) => ({ en: 'Output ' + (j + 1) + ' of 5: <b>' + o[2] + '</b>' + (o[3] === 'PRINTER' ? ', the only one that does not write a file.' : '.') + (j === 4 ? ' Count: 2 + 1 + 1 + 5 = <b>' + TOTAL + ' processes</b>.' : ''), ar: 'المخرج رقم ' + (j + 1) + ' من 5: <b>' + o[4] + '</b>' + (o[3] === 'PRINTER' ? '، وده الوحيد اللي مش بيكتب في ملف.' : '.') + (j === 4 ? ' العدد كله <b>' + TOTAL + ' processes</b>.' : '') })));
    const [i, ctl] = useSteps(8, 3600), o = i > 2 ? OUT[i - 3] : null, st = k => i === k ? 'on' : i > k ? 'ok' : 'dash';
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>
      <${G} c="1fr 1fr" gap="0 8px"><${Bx} s=${i === 0 ? 'on' : ''}><b>Employee records</b></${Bx}><${Bx} s=${i === 0 ? 'on' : ''}><b>Monthly pay data</b></${Bx}><${Dn} /><${Dn} />
        <${Bx} p=${true} s=${st(0)}><b>Read employee record</b></${Bx}><${Bx} p=${true} s=${st(0)}><b>Read monthly pay data</b></${Bx}>
        <${Dn} s=${i === 1 ? 'on' : ''}>↘ decoded employee record</${Dn}><${Dn} s=${i === 1 ? 'on' : ''}>↙ pay information</${Dn}></${G}>
      <${Bx} p=${true} s=${st(1)}><b>Validate employee data</b></${Bx}><${Dn} s=${i === 2 ? 'on' : ''}>↓ valid employee record</${Dn}>
      <${G} c="1fr 14px 1.1fr 14px 1fr" gap="2px"><${Bx} s=${i === 2 ? 'on' : ''}><b>Monthly pay rates</b></${Bx}><${Dn} s=${i === 2 ? 'on' : ''}><br/>→</${Dn}><${Bx} p=${true} s=${st(2)}><b>Compute salary</b></${Bx}><${Dn} s=${i === 2 ? 'on' : ''}><br/>←</${Dn}><${Bx} s=${i === 2 ? 'on' : ''}><b>Tax<br/>tables</b></${Bx}></${G}>
      <${Dn} s=${o ? 'on' : ''}>↙ ↓ five arrows ↓ ↘</${Dn}>
      <${G} c="repeat(5, minmax(0,1fr))" gap="3px">${OUT.map((x, j) => html`<div key=${j} className=${'sev7-bx sev7-p sev7-' + st(j + 3)} style=${{ padding: '3px 0' }}><b style=${{ fontSize: '.74rem' }}>${x[0]}</b></div>`)}</${G}>
      <div style=${{ minHeight: '58px', marginTop: '6px' }}>${o && html`<${Bx} l=${true} s="on"><small>${o[1]}</small><b>→ (${o[2]})</b><b>→ [${o[3]}]</b></${Bx}>`}</div></${Fg}>`;
  }

  /* ── section 5: the order form travels; no order between supplier and budget ── */
  function Order({ ar }) {
    const steps = [
      { en: '<b>Complete order form:</b> order details and a blank order form come in.', ar: 'أول process <b>Complete order form</b>: داخل عليها تفاصيل الطلب ونموذج فاضي.' },
      { en: '<b>Validate order:</b> the completed form becomes a <b>signed</b> order form.', ar: 'بعدها <b>Validate order</b>: النموذج المليان بيبقى <b>ممضي</b>.' },
      { en: '<b>Record order:</b> three arrows leave it. The details go to the Orders file.', ar: 'عند <b>Record order</b> بيخرج تلات أسهم، والتفاصيل بتروح لملف الـ Orders.' },
      { en: 'The signed form goes to <b>Send to supplier</b> and to <b>Adjust available budget</b>.', ar: 'والنموذج الممضي رايح على <b>Send to supplier</b> وعلى <b>Adjust available budget</b>.' },
      { en: 'Which one first? The diagram <b>does not say</b>: that is sequencing information.', ar: 'مين فيهم الأول؟ الرسمة <b>مش بتقول</b>، لأن ده sequencing.' }];
    const [i, ctl] = useSteps(5, 4000), st = k => i === k ? 'on' : i > k ? 'ok' : 'dash', a = k => i === k ? 'on' : '';
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>
      <${Dn} s=${a(0)}>↓ order details + blank order form</${Dn}><${Bx} p=${true} s=${st(0)}><b>Complete order form</b></${Bx}>
      <${Dn} s=${a(1)}>↓ completed order form</${Dn}><${Bx} p=${true} s=${st(1)}><b>Validate order</b></${Bx}>
      <${Dn} s=${a(2)}>↓ signed order form</${Dn}><${Bx} p=${true} s=${st(2)}><b>Record order</b></${Bx}>
      <${G} c="0.8fr 1.1fr 1.1fr" gap="0 6px"><${Dn} s=${a(2)}>↓ order details</${Dn}><${Dn} s=${a(3)}>↓ signed order form</${Dn}><${Dn} s=${a(3)}>↓ signed order form</${Dn}>
        <${Bx} s=${st(2)}><b>Orders file</b></${Bx}><${Bx} p=${true} s=${i === 4 ? 'on' : st(3)}><b>Send to supplier${i === 4 ? ' ?' : ''}</b></${Bx}><${Bx} p=${true} s=${i === 4 ? 'on' : st(3)}><b>Adjust available budget${i === 4 ? ' ?' : ''}</b></${Bx}>
        <span></span><${Dn} s=${a(3)}>↓ checked and signed order + order notification</${Dn}><${Dn} s=${a(3)}>↓ order amount + account details</${Dn}><span></span><span></span><${Bx} s=${i > 2 ? 'ok' : 'dash'}><b>Budget file</b></${Bx}></${G}></${Fg}>`;
  }

  /* ── section 6: the payroll DFD as a structure chart (our example, as in the notes) ── */
  const TREE = [['Get valid employee', ['Read employee record', 'Read monthly pay data', 'Validate employee data'], 'input'], ['Compute salary', [], 'transform'], ['Write results', OUT.map(o => o[2]), 'output']];
  const FLOW = [['valid employee record', 0, 1], ['deductions, net payment', 1, 2]];
  const Circ = ({ up }) => html`<svg style=${{ width: "12px", height: "24px" }} viewBox="0 0 12 24" aria-hidden="true"><g transform=${up ? '' : 'rotate(180 6 12)'}><circle cx="6" cy="19" r="3.6" fill="none" stroke="currentColor" strokeWidth="1.6" /><path d="M6 15 V3 M2.5 7 L6 2.5 L9.5 7" fill="none" stroke="currentColor" strokeWidth="1.8" /></g></svg>`;
  function Chart({ ar }) {
    const steps = [
      { en: 'A <b>tree of rectangles</b>: the main unit on top, and an arrow to each unit it uses. (Our example ‡.)', ar: 'شجرة <b>مستطيلات</b>: الـ unit الرئيسية فوق، وسهم لكل unit بتستخدمها. (مثال من عندنا ‡.)' },
      { en: 'Under Get valid employee: the <b>input</b> side of the DFD.', ar: 'تحت Get valid employee ناحية <b>الدخول</b> من الـ DFD.' },
      { en: 'Under Write results: the five <b>output</b> processes.', ar: 'تحت Write results الخمس processes بتوع <b>الخروج</b>.' },
      { en: '<b>Circled arrow:</b> the valid employee record goes <b>up</b> to the main unit, then <b>down</b> to Compute salary.', ar: 'الـ <b>circled arrow</b>: السجل السليم <b>بيطلع</b> للـ unit الرئيسية وبعدها <b>بينزل</b> على Compute salary.' },
      { en: 'Deductions and net payment go up, then down to Write results.', ar: 'الخصومات وصافي المرتب بيطلعوا، وبعدها ينزلوا على Write results.' },
      { en: 'Types of flow ‡: input, transform, output, and the main unit <b>coordinates</b>. No <b>order of activation</b> is shown.', ar: 'أنواع الـ flow ‡: دخول وتحويل وخروج، والـ unit الرئيسية <b>coordinate</b>. ومفيش <b>ترتيب تشغيل</b> في الرسمة.' }];
    const [i, ctl] = useSteps(6, 4400), br = i === 1 ? 0 : i === 2 ? 2 : -1, fl = i > 2 ? FLOW.slice(0, i - 2) : [];
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>
      <${Bx} s=${i === 0 || i === 5 ? 'on' : ''}><b>Payroll system${i === 5 ? ': coordinate' : ''}</b></${Bx}>
      <${G} c="repeat(3, minmax(0,1fr))" gap="0 5px">${TREE.map((t, j) => html`<${Dn} key=${'a' + j} />`)}
        ${TREE.map((t, j) => html`<div key=${'f' + j} style=${{ minHeight: '68px' }}>${fl.map(([d, a, b], k) => j === a || j === b ? html`<div key=${k} className=${'sev7-ca' + (k === i - 3 ? ' sev7-on' : '')}><${Circ} up=${j === a} /><span>${d}</span></div>` : null)}</div>`)}
        ${TREE.map((t, j) => html`<${Bx} key=${j} s=${i === 0 || i === 5 || br === j || fl.length && i < 5 && FLOW[i - 3].slice(1).includes(j) ? 'on' : ''}><b>${t[0]}</b>${i === 5 && html`<small>${t[2]}</small>`}</${Bx}>`)}</${G}>
      <div style=${{ minHeight: '118px', marginTop: '7px' }}>${br >= 0 && html`<${G} c="1fr 1fr" gap="5px">${TREE[br][1].map((x, j) => html`<${Bx} key=${j} s="ok"><b>${x}</b></${Bx}>`)}</${G}>`}${br < 0 && html`<${Say} s="k">${i === 0 ? 'rectangle = unit, arrow = connects units' : i === 5 ? 'Which unit runs first? Not in the chart.' : 'circled arrow = name of the data passed'}</${Say}>`}</div></${Fg}>`;
  }

  /* ── section 8: the five stages of the essay question, on the payroll system (the content of the panel is ours) ── */
  const STG = [
    ['Study and understand the problem', 'the problem in payroll', ['Every month, pay each employee', 'the right amount.'], '<b>Study and understand the problem.</b>', '<b>افهم المشكلة</b> وادرسها كويس.'],
    ['Gross features of a solution', 'a first idea, no details', ['read data, compute salary,', 'write the results'], 'Identify <b>gross features</b> of <b>at least one</b> possible solution.', 'حدد <b>الملامح العامة</b> لحل <b>واحد على الأقل</b>.'],
    ['Data flow diagram', 'how data is transformed', ['(Validate) → (Compute salary)', '→ (Write bank transaction)'], 'Construct a <b>data flow diagram</b> showing <b>gross data transformations</b>.', 'ارسم <b>data flow diagram</b> بالتحويلات الكبيرة.'],
    ['Structure chart', 'the program units, as a tree', ['Payroll system', '|-- Get valid employee', '|-- Compute salary', '\\-- Write results'], 'Construct a <b>structure chart</b> showing the <b>program units</b>.', 'ارسم <b>structure chart</b> بالـ <b>program units</b>.'],
    ['Describe each abstraction', 'in a description language', ['compute salary:', '  look up the pay rate', '  look up the tax', '  net = pay - deductions'], 'Describe <b>each abstraction</b> used in the solution in a <b>description language</b>.', 'اوصف <b>كل abstraction</b> في الحل بـ <b>description language</b>.']];
  function Stages({ ar }) {
    const steps = STG.map((s, j) => ({ en: 'Stage ' + (j + 1) + ': ' + s[3], ar: 'المرحلة رقم ' + (j + 1) + ': ' + s[4] })), [i, ctl] = useSteps(5, 4000);
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>
      ${STG.map((s, k) => html`<div key=${k} className=${'sev7-row' + (k === i ? ' sev7-on' : k < i ? ' sev7-past' : '')}><span>${k + 1}</span><span>${s[0]}</span></div>`)}
      <div style=${{ minHeight: '112px', marginTop: '7px' }}><${Bx} l=${true} s="on"><small>${STG[i][1]} (ours)</small><div style=${{ fontFamily: 'var(--mono)', fontSize: '.75rem', lineHeight: 1.45, whiteSpace: 'pre', marginTop: '3px' }}>${STG[i][2].join('\n')}</div></${Bx}></div></${Fg}>`;
  }

  /* ── section 10: two aims, two ways to check ── */
  function CorrRun({ ar, tabs }) {
    const steps = [
      { en: 'Aim 1: show that the design is <b>correct</b>. This is called <b>verification</b>.', ar: 'الهدف الأول: نثبت إن التصميم <b>صحيح</b>، وده اسمه <b>verification</b>.' },
      { en: 'Language like <b>Ada</b>: proving the <b>implementation</b> is usually the best approach.', ar: 'مع لغة زي <b>Ada</b> الأحسن غالبا نثبت <b>الـ implementation</b>.' },
      { en: 'Language like <b>C</b>: apply the proof to the <b>detailed software design</b>.', ar: 'مع لغة زي <b>C</b> الأحسن نعمل الإثبات على <b>الـ detailed design</b>.' },
      { en: 'Or explain <b>why the program is correct</b> with an argument: easier, quicker and cheaper.', ar: 'أو نشرح بالكلام <b>ليه البرنامج صح</b>: أسهل وأسرع وأرخص.' }];
    const [i, ctl] = useSteps(4, 4200), at = [-1, 1, 0, -1][i];
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>${tabs}
      <${G} c="1fr 20px 1fr" gap="4px">${[0, 1].map(j => html`<${React.Fragment} key=${j}>${j ? html`<${Dn}><br/>→</${Dn}>` : null}<${Bx} s=${at === j ? 'on' : ''}><b>${['Detailed design', 'Implementation'][j]}</b><small>${at === j ? 'proof here: ' + ['C', 'Ada'][j] : '\u00a0'}</small></${Bx}></${React.Fragment}>`)}</${G}>
      <div style=${{ height: '9px' }}></div>
      <${G} c="1fr 1fr"><${Bx} s=${i < 3 ? 'on' : ''}><b>Mathematical proof</b><small>difficult</small><small>expensive</small></${Bx}><${Bx} s=${i === 3 ? 'ok' : ''}><b>Informal argument</b><small>easier, quicker</small><small>cheaper</small></${Bx}></${G}></${Fg}>`;
  }
  const REQ = [['Pay into the bank', 'Write bank transaction'], ['Give each employee a payslip', 'Print payslip'], ['Report the tax', 'Write tax transaction'], ['Pay extra hours', null]];
  function ValRun({ ar, tabs }) {
    const miss = REQ.filter(r => !r[1]).length;
    const steps = [{ en: 'Aim 2: show that the design is <b>valid</b>: it <b>meets the requirements in full</b>. (Requirements are ours.)', ar: 'الهدف التاني: نثبت إن التصميم <b>valid</b>، يعني <b>محقق كل المتطلبات</b>. (المتطلبات من عندنا.)' }]
      .concat(REQ.map((r, j) => r[1] ? { en: 'The review compares requirement ' + (j + 1) + ' with the design: <b>found</b>.', ar: 'الـ review بيقارن المتطلب رقم ' + (j + 1) + ' بالتصميم: <b>موجود</b>.' } : { en: 'Requirement ' + (j + 1) + ': <b>nothing in the design</b>. Better now than in <b>system testing</b>, where it is extremely expensive.', ar: 'المتطلب رقم ' + (j + 1) + ': <b>مفيش حاجة في التصميم</b>. نعرف دلوقتي أحسن من الـ <b>system testing</b>، هناك التصليح غالي جدا.' }));
    const [i, ctl] = useSteps(steps.length, 3600);
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>${tabs}
      <${G} c="1fr 1fr" gap="4px 6px"><${Dn}><b>Requirement</b></${Dn}><${Dn}><b>Design</b></${Dn}>
        ${REQ.map((r, j) => { const s = i <= j ? '' : r[1] ? 'ok' : 'bad'; return html`<${React.Fragment} key=${j}><${Bx} s=${i === j + 1 && r[1] ? 'on' : s}><b>${r[0]}</b></${Bx}><${Bx} s=${i <= j ? 'dash' : s}><b>${i <= j ? '?' : r[1] || 'nothing!'}</b></${Bx}></${React.Fragment}>`; })}</${G}>
      <${Say} s=${i === REQ.length ? 'bad' : 'k'}>${i === REQ.length ? 'Not valid yet: ' + miss + ' missing' : 'design review'}</${Say}></${Fg}>`;
  }
  function Validate({ ar }) {
    const [k, setK] = useState(0), tabs = html`<${Tabs} items=${['Is it correct?', 'Is it valid?']} v=${k} set=${setK} />`;
    return k ? html`<${ValRun} key="v" ar=${ar} tabs=${tabs} />` : html`<${CorrRun} key="c" ar=${ar} tabs=${tabs} />`;
  }

  /* ── section 11: four bands from the world to the machine ── */
  const BAND = ['Environment, hidden', 'Environment, visible', 'Implementation, visible', 'Implementation, hidden'];
  const PH = [
    [[0, 'the physical book', 'The system never knows about the <b>physical book</b> itself.', 'السيستم ميعرفش حاجة عن <b>الكتاب نفسه</b>.'], [1, 'the bar code', 'The librarian scans the <b>bar code</b>: in the world, and the system sees it.', 'أمين المكتبة بيعمل scan للـ <b>bar code</b>: في العالم والسيستم شايفه.'], [3, 'internal identifier or pointer', 'The <b>internal identifier</b> or pointer lives only inside the program.', 'الـ <b>internal identifier</b> أو الـ pointer عايش جوه البرنامج بس.'], [-1, '', 'The <b>development specification</b> sits between the two and uses only <b>visible</b> phenomena: here, the bar code.', 'الـ <b>development specification</b> بتقف في النص وبتستعمل الـ <b>visible</b> بس: هنا الـ bar code.']],
    [[1, '1. person tries the door handle', 'Event 1: the system <b>reacts</b> to the handle, so it is visible. (Solution is ours ‡.)', 'الحدث رقم 1: السيستم <b>بيحس</b> بالمقبض، يبقى visible. (الحل من عندنا ‡.)'], [2, '2. door is unlocked', 'Event 2: the <b>machine</b> unlocks the door, and people can see it.', 'الحدث رقم 2: <b>السيستم</b> بيفتح الباب، والناس شايفاه.'], [0, '4. employee has an identical twin', 'Event 4: true in the world, but <b>nobody tells the system</b>.', 'الحدث رقم 4: حقيقي في العالم، بس <b>محدش قال للسيستم</b>.'], [3, '5. minimal number of similarities', 'Event 5: the number exists only <b>inside the matching algorithm</b>.', 'الحدث رقم 5: الرقم ده موجود <b>جوه الـ algorithm</b> بس.']]];
  function PhRun({ ar, d, tabs }) {
    const steps = d.map(x => ({ en: x[2], ar: x[3] })), [i, ctl] = useSteps(4, 4200), spec = d[i][0] < 0;
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>${tabs}
      <${G} c="1fr" gap="5px">${BAND.map((b, j) => { const it = d.findIndex(x => x[0] === j), seen = it >= 0 && it <= i, vis = j === 1 || j === 2; return html`<div key=${j}>${j === 2 && html`<${Dn} s="on">── the system boundary ──</${Dn}>`}<${Bx} l=${true} s=${spec ? vis ? 'on' : 'dash' : it === i ? 'on' : seen ? 'ok' : ''}><small>${b}</small><b style=${{ minHeight: '17px' }}>${seen ? d[it][1] : spec && j === 2 ? '(no example on the slide)' : '\u00a0'}</b></${Bx}></div>`; })}</${G}>
      <${Say} s="k">${spec ? 'development specification = visible only' : ''}</${Say}></${Fg}>`;
  }
  function Phenomena({ ar }) {
    const [k, setK] = useState(0);
    return html`<${PhRun} key=${k} ar=${ar} d=${PH[k]} tabs=${html`<${Tabs} items=${['Library', 'Face recognition']} v=${k} set=${setK} />`} />`;
  }

  /* ── section 12: who creates the loan? the return values of the two interfaces ── */
  const BOR = [
    [['patron', 'patron::borrow(isbn)', '', 'The patron side starts: <code>patron::borrow</code> gets only an <b>isbn</b>. There is no loan yet.', 'البداية من <code>patron::borrow</code>، وداخل ليها <b>isbn</b> بس. لسه مفيش loan.'], ['loan', 'patron::borrow(isbn)', '1', 'The book is available: the <b>loan instance is created</b> and 1 comes back.', 'الكتاب موجود: <b>اتعمل loan instance</b> ورجع 1.'], ['copy', 'bookcopy::borrow(loannumber)', '', '<code>bookcopy::borrow</code> takes a <b>loannumber</b>, so the loan already exists.', 'دلوقتي <code>bookcopy::borrow</code> بتاخد <b>loannumber</b>، يبقى الـ loan موجود أصلا.'], ['copy', 'bookcopy::borrow(loannumber)', '1', 'The bookcopy is updated successfully: 1.', 'الـ bookcopy اتحدّث بنجاح، ورجع 1.']],
    [['patron', 'patron::borrow(isbn)', '', 'The same call with an isbn.', 'نفس النداء بالـ isbn.'], ['patron', 'patron::borrow(isbn)', '0', 'The book is <b>not available</b>: 0, and no loan is created.', 'الكتاب <b>مش متاح</b>: رجع 0 ومفيش loan اتعمل.']],
    [['patron', 'patron::borrow(isbn)', '', 'The same call with an isbn.', 'نفس النداء بالـ isbn.'], ['patron', 'patron::borrow(isbn)', '-1', 'An <b>error condition</b>: -1, and no loan is created.', 'حصل <b>error</b>: رجع <bdi dir="ltr">-1</bdi> ومفيش loan اتعمل.']]];
  function BorRun({ ar, d, tabs }) {
    const steps = d.map(x => ({ en: x[3], ar: x[4] })), [i, ctl] = useSteps(d.length, 4000), s = d[i], loan = d.slice(0, i + 1).some(x => x[0] === 'loan'), bad = s[2] !== '' && +s[2] < 1;
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>${tabs}
      <${G} c="repeat(3, minmax(0,1fr))"><${Bx} s=${s[0] === 'patron' || s[0] === 'loan' ? 'on' : ''}><b>patron</b><small>borrow</small></${Bx}><${Bx} s=${s[0] === 'loan' ? 'on' : loan ? 'ok' : 'dash'}><b>loan</b><small>${loan ? 'created' : 'none yet'}</small></${Bx}><${Bx} s=${s[0] === 'copy' ? 'on' : ''}><b>bookcopy</b><small>borrow</small></${Bx}></${G}>
      <div style=${{ height: '9px' }}></div>
      <${Bx} l=${true}><small>called now</small><div style=${{ fontFamily: 'var(--mono)', fontSize: '.76rem', fontWeight: 600 }}>${s[1]}</div></${Bx}>
      <${Say} s=${bad ? 'bad' : s[2] ? 'ok' : 'k'}>${s[2] ? 'return value: ' + s[2] : 'return value: ?'}</${Say}></${Fg}>`;
  }
  function Borrow({ ar }) {
    const [k, setK] = useState(0);
    return html`<${BorRun} key=${k} ar=${ar} d=${BOR[k]} tabs=${html`<${Tabs} items=${['Available', 'Not available', 'Error']} v=${k} set=${setK} />`} />`;
  }

  /* ── section 13: seven layers at the ends, three in the middle ── */
  const LAY = ['Application', 'Presentation', 'Session', 'Transport', 'Network', 'Data link', 'Physical'].map((n, j) => [7 - j, n]);
  function Osi({ ar }) {
    const mid = LAY.filter(l => l[0] <= 3).length;
    const steps = [
      { en: 'The two end systems have <b>all seven layers</b>. 7 is on top, 1 is at the bottom.', ar: 'الجهازين اللي في الأطراف فيهم <b>السبع طبقات</b>، رقم 7 فوق ورقم 1 تحت.' },
      { en: 'Data goes <b>down</b> from layer 7 to layer 1, then to the communications medium ‡.', ar: 'الداتا <b>بتنزل</b> من طبقة 7 لطبقة 1، وبعدها على الـ communications medium ‡.' },
      { en: 'The node between them has only <b>' + mid + ' layers</b>: Physical, Data link, Network.', ar: 'الجهاز اللي في النص فيه <b>' + mid + ' طبقات</b> بس: الـ Physical والـ Data link والـ Network.' },
      { en: 'In the other end system the data goes <b>up</b> from layer 1 to layer 7 ‡.', ar: 'في الطرف التاني الداتا <b>بتطلع</b> من طبقة 1 لطبقة 7 ‡.' }];
    const [i, ctl] = useSteps(4, 4200), Col = (c, on) => LAY.map(([n, name], r) => html`<div key=${c + r} style=${{ gridColumn: c, gridRow: r + 2 }}>${c !== 2 || n <= 3 ? html`<div className=${'sev7-lay' + (on ? ' sev7-on' : '')}>${c === 2 ? n : n + ' ' + name}</div>` : null}</div>`);
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>
      <div className="sev7-g" style=${{ gridTemplateColumns: '1fr 54px 1fr', gap: '3px 8px' }}><${Dn}><b>End system${i === 1 ? ' ↓' : ''}</b></${Dn}><${Dn}><b>Node</b></${Dn}><${Dn}><b>End system${i === 3 ? ' ↑' : ''}</b></${Dn}>
        ${Col(1, i < 2)}${Col(2, i === 2)}${Col(3, i === 0 || i === 3)}</div>
      <div style=${{ height: '6px' }}></div><${Bx} s=${i > 0 ? 'on' : ''}><b>Communications medium</b></${Bx}></${Fg}>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'se-7-views': Views, 'se-7-payroll': Payroll, 'se-7-order': Order, 'se-7-chart': Chart, 'se-7-stages': Stages, 'se-7-validate': Validate, 'se-7-phenomena': Phenomena, 'se-7-borrow': Borrow, 'se-7-osi': Osi });
})();

/* ── part L8 ── */
/* ── part L8 ── */
// Software Engineering visuals, Lecture 8 (programming practice). Everything comes from the lecture's notes; our own examples say so.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar } = window.FIGKIT;
  const CSS = `
.sev8-w{ max-width:440px; margin:0 auto; color:var(--ink); font-size:.84rem; line-height:1.32; }
.sev8-w p{ margin:0; }
.sev8-tabs{ display:grid; gap:5px; margin-bottom:8px; }
.sev8-tabs button, .sev8-act{ font:700 .8rem/1.2 var(--body); min-height:34px; padding:4px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.sev8-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.sev8-act{ padding:4px 10px; border-color:var(--fig-k); }
.sev8-act[aria-pressed="true"]{ background:color-mix(in srgb, var(--fig-k) 20%, var(--paper)); box-shadow:0 0 0 1px var(--fig-k); }
.sev8-g{ display:grid; gap:6px; align-items:stretch; }
.sev8-bx{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:5px 6px; text-align:center; min-width:0; overflow-wrap:break-word; transition:background .35s, border-color .35s; }
.sev8-bx b{ display:block; } .sev8-bx small{ display:block; font-size:.76rem; line-height:1.3; color:var(--graphite); }
.sev8-bx.sev8-on{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 17%, var(--paper)); box-shadow:0 0 0 1px var(--fig-k); }
.sev8-bx.sev8-ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 14%, var(--paper)); box-shadow:0 0 0 1px var(--ok); }
.sev8-bx.sev8-bad{ border-color:var(--pen); background:color-mix(in srgb, var(--pen) 11%, var(--paper)); box-shadow:0 0 0 1px var(--pen); }
.sev8-bx.sev8-dash{ border-style:dashed; color:var(--graphite); }
.sev8-dn{ text-align:center; line-height:1; padding:3px 0; font-size:.8rem; color:var(--graphite); } .sev8-dn.sev8-on{ color:var(--fig-k); font-weight:800; }
.sev8-code{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper-2); overflow:hidden; padding:3px 0; }
.sev8-code > div{ font:600 12px/1.55 var(--mono); white-space:pre; padding:0 7px; color:var(--ink); }
.sev8-code > div.sev8-on{ background:color-mix(in srgb, var(--fig-k) 22%, var(--paper)); } .sev8-code > div.sev8-bad{ background:color-mix(in srgb, var(--pen) 18%, var(--paper)); } .sev8-code > div.sev8-ok{ background:color-mix(in srgb, var(--ok) 18%, var(--paper)); }
.sev8-t{ border:1.5px solid var(--line); border-radius:8px; overflow:hidden; background:var(--paper); margin-top:7px; }
.sev8-r{ display:grid; } .sev8-r > span{ padding:2px 6px; font-size:.78rem; line-height:1.45; border-top:1px solid var(--line); min-width:0; white-space:nowrap; }
.sev8-r.sev8-h > span{ font-weight:700; color:var(--graphite); border-top:0; background:var(--paper-2); }
.sev8-r.sev8-on > span{ background:color-mix(in srgb, var(--fig-k) 20%, var(--paper)); font-weight:700; }
.sev8-r.sev8-ok > span{ background:color-mix(in srgb, var(--ok) 14%, var(--paper)); }
.sev8-r.sev8-bad > span{ background:color-mix(in srgb, var(--pen) 14%, var(--paper)); font-weight:700; }
.sev8-say{ min-height:34px; display:grid; place-items:center; text-align:center; font-weight:700; margin-top:7px !important; }
.sev8-say.sev8-k{ color:var(--fig-k); } .sev8-say.sev8-bad{ color:var(--pen); } .sev8-say.sev8-ok{ color:var(--ok); }
.sev8-row{ display:flex; flex-wrap:wrap; gap:5px; justify-content:center; align-items:center; margin-top:7px; }
.sev8-in{ width:84px; min-height:34px; font:700 16px/1.2 var(--mono); text-align:center; border:1.5px solid var(--fig-k); border-radius:8px; background:var(--paper); color:var(--ink); }
@media (prefers-reduced-motion: reduce){ .sev8-bx{ transition:none; } }
`;
  if (!document.getElementById('sev8-css')) { const s = document.createElement('style'); s.id = 'sev8-css'; s.textContent = CSS; document.head.appendChild(s); }
  // a box with a state: '' plain, 'on' active, 'ok' good, 'bad' wrong, 'dash' not there yet
  const Bx = ({ s, children, st }) => html`<div className=${'sev8-bx' + (s ? ' sev8-' + s : '')} style=${st || null}>${children}</div>`;
  const G = ({ c, children, gap }) => html`<div className="sev8-g" style=${{ gridTemplateColumns: c, gap: gap || null }}>${children}</div>`;
  const Dn = ({ on, children }) => html`<div className=${'sev8-dn' + (on ? ' sev8-on' : '')}>${children || '↓'}</div>`;
  const Say = ({ s, children }) => html`<p className=${'sev8-say' + (s ? ' sev8-' + s : '')}>${children}</p>`;
  const Tabs = ({ items, v, set, two }) => html`<div className="sev8-tabs" style=${{ gridTemplateColumns: `repeat(${two ? 2 : items.length}, minmax(0,1fr))` }}>${items.map((x, j) => html`<button key=${j} aria-pressed=${String(v === j)} onClick=${() => set(j)}>${x}</button>`)}</div>`;
  const Code = ({ lines, mark = {} }) => html`<div className="sev8-code">${lines.map((l, j) => html`<div key=${j} className=${mark[j] ? 'sev8-' + mark[j] : ''}>${l}</div>`)}</div>`;
  const Tb = ({ cols, head, rows, st }) => html`<div className="sev8-t"><div className="sev8-r sev8-h" style=${{ gridTemplateColumns: cols }}>${head.map((h, j) => html`<span key=${j}>${h}</span>`)}</div>
    ${rows.map((r, i) => html`<div key=${i} className=${'sev8-r' + (st && st(r, i) ? ' sev8-' + st(r, i) : '')} style=${{ gridTemplateColumns: cols }}>${r.map((c, j) => html`<span key=${j}>${c}</span>`)}</div>`)}</div>`;
  const Fg = ({ ar, steps, i, ctl, children }) => html`<figure className="fig"><div className="fig-stage"><div className="sev8-w" dir="ltr">${children}</div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;

  /* ── section 1: the payroll program (ours), written from the top or from the bottom ── */
  const TREE = [['run payroll'], ['read employees', 'compute pay', 'print slips'], ['read one line', 'add tax', 'format a number']];
  const LV = ['highest level', 'middle level', 'lowest level'];
  const LCODE = [['void runPayroll() {', '  readEmployees();', '  computePay(); printSlips();', '}'], ['void computePay() {', '  net = gross * 0.90;', '  addTax(gross * 0.10);', '}'], ['void addTax(double tax) {', '  totalTax = totalTax + tax;', '}']];
  const BUILD = [
    { order: [0, 1, 2], steps: [
      { en: '<b>Top-down:</b> write the <b>highest level</b> first. It calls units which are not written yet.', ar: 'في الـ <b>top-down</b> بنكتب <b>أعلى مستوى</b> الأول، وهو بينادي على وحدات لسه ماتكتبتش.' },
      { en: 'Then the level under it. The structure must be <b>hierarchical</b>: each unit belongs under a higher one.', ar: 'وبعده المستوى اللي تحته. الشكل لازم يبقى <b>hierarchical</b>: كل وحدة ليها مكان تحت اللي أعلى منها.' },
      { en: 'The <b>lowest level</b> is implemented using <b>basic programming language facilities</b>.', ar: 'أما <b>أقل مستوى</b> فبيتكتب بـ <b>أدوات اللغة الأساسية</b>.' },
      { en: 'The programmer saw the system as <b>one entity</b>: programs are <b>more readable and more reliable</b>.', ar: 'المبرمج شاف السيستم <b>كيان واحد</b>، فالبرنامج <b>أسهل في القراءة وأوثق</b>.' }] },
    { order: [2, 1, 0], steps: [
      { en: '<b>Bottom-up</b> is the converse: write the <b>basic building blocks</b> first.', ar: 'الـ <b>bottom-up</b> هو العكس: بنكتب الـ <b>building blocks</b> الأساسية الأول.' },
      { en: 'Use them to build <b>more complex blocks</b>.', ar: 'وبعدين نركب منها <b>blocks أكبر</b>.' },
      { en: 'Finally the <b>highest design level</b> is implemented.', ar: 'وفي الآخر بننفذ <b>أعلى مستوى في التصميم</b>.' },
      { en: 'The programmer saw a <b>collection of parts</b>: <b>local optimizations at the expense of system quality</b>.', ar: 'المبرمج شاف <b>شوية أجزاء</b>، فحسّن كل جزء لوحده <b>على حساب جودة السيستم</b>.' }] }];
  function BuildRun({ ar, b, tabs }) {
    const [i, ctl] = useSteps(4, 4600), at = i < 3 ? b.order[i] : -1, done = b.order.slice(0, Math.min(i, 3)), td = b.order[0] === 0;
    return html`<${Fg} ar=${ar} steps=${b.steps} i=${i} ctl=${ctl}>${tabs}
      ${TREE.map((row, l) => html`<div key=${l}>${l ? html`<${Dn} on=${i < 3 && at === (td ? l : l - 1)}>${td ? '↓' : '↑'}</${Dn}>` : null}
        <${G} c=${`repeat(${row.length}, minmax(0,1fr))`} gap="4px">${row.map(n => html`<${Bx} key=${n} s=${l === at ? 'on' : done.includes(l) ? 'ok' : 'dash'} st=${{ padding: '4px 2px', fontSize: '.78rem' }}>${n}</${Bx}>`)}</${G}></div>`)}
      <div style=${{ height: '7px' }}></div><div style=${{ minHeight: '82px' }}><${Code} lines=${at >= 0 ? LCODE[at] : td ? ['seen as: one entity', 'result:  more readable,', '         more reliable'] : ['seen as: a collection of parts', 'result:  local optimizations,', '         system quality suffers']} /></div>
      <${Say} s=${i === 3 ? (td ? 'ok' : 'bad') : 'k'}>${i === 3 ? (td ? 'Top-down: finished' : 'Bottom-up: finished') : 'Writing now: the ' + LV[at]}</${Say}></${Fg}>`;
  }
  function Build({ ar }) {
    const [k, setK] = useState(0);
    return html`<${BuildRun} key=${k} ar=${ar} b=${BUILD[k]} tabs=${html`<${Tabs} items=${['Top-down', 'Bottom-up']} v=${k} set=${setK} />`} />`;
  }

  /* ── section 3: a large system (ours): factor the services out, then go top-down ── */
  const APP = [['Admission', ['login', 'files']], ['Fees', ['login', 'print']], ['Results', ['login', 'files', 'print']]];
  const SERV = ['login', 'files', 'print'], usedBy = s => APP.filter(a => a[1].includes(s)).length;
  function Big({ ar }) {
    const steps = [
      { en: 'A <b>large</b> system (our example). The same services are needed in many places, so it is not a clean hierarchy.', ar: 'سيستم <b>كبير</b> (مثال من عندنا). نفس الخدمات مطلوبة في كذا مكان، فالشكل مش هرمي نضيف.' },
      { en: '<b>Factor out</b> the components that <b>provide services to other components</b>.', ar: 'بنطلّع بره (<b>factor out</b>) الـ components اللي <b>بتقدم خدمات لغيرها</b>.' },
      { en: 'What is left is <b>approximately hierarchical</b>.', ar: 'اللي فضل بقى <b>تقريبًا هرمي</b>.' },
      { en: 'The <b>service components</b> are implemented <b>in advance or in parallel</b>.', ar: 'الـ <b>service components</b> بتتعمل <b>قبل باقي الشغل أو بالتوازي معاه</b>.' },
      { en: 'The structure itself is implemented <b>top-down</b>. Neither strict approach was used alone.', ar: 'والشكل نفسه بيتنفذ <b>top-down</b>. يعني ماستخدمناش طريقة واحدة بشكل صارم.' }];
    const [i, ctl] = useSteps(5, 4600), top = i === 4 ? 'ok' : i === 2 ? 'on' : i === 3 ? 'dash' : '';
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>
      <div style=${{ width: '62%', margin: '0 auto' }}><${Bx} s=${top}><b>University system</b></${Bx}></div><${Dn} on=${i === 2 || i === 4}>↓</${Dn}>
      <${G} c="repeat(3, minmax(0,1fr))" gap="5px">${APP.map(([n, u]) => html`<${Bx} key=${n} s=${top} st=${{ padding: '5px 2px' }}><b style=${{ fontSize: '.8rem' }}>${n}</b>
        <div style=${{ minHeight: '66px', display: 'grid', gap: '2px', alignContent: 'start', marginTop: '3px' }}>${i === 0 ? u.map(s => html`<span key=${s} style=${{ border: '1.5px dashed var(--pen)', borderRadius: '5px', fontSize: '.76rem' }}>${s}</span>`) : html`<small>${'uses ' + u.join(', ')}</small>`}</div></${Bx}>`)}</${G}>
      <${Dn} on=${i === 1}>${i ? 'services factored out ↓' : ' '}</${Dn}>
      <${G} c="repeat(3, minmax(0,1fr))" gap="5px">${SERV.map(s => html`<${Bx} key=${s} s=${i === 0 ? 'dash' : i === 1 || i === 3 ? 'on' : i === 4 ? 'ok' : ''} st=${{ padding: '5px 2px' }}><b>${i ? s : '...'}</b><small>${i ? 'used by ' + usedBy(s) : 'empty'}</small></${Bx}>`)}</${G}>
      <${Say} s=${i === 0 ? 'bad' : i === 4 ? 'ok' : 'k'}>${['Services mixed in everywhere', 'Step 1: factor out', 'Approximately hierarchical', 'Services: in advance or in parallel', 'Step 2: top-down'][i]}</${Say}></${Fg}>`;
  }

  /* ── section 4: the Account class of the notes, with the field hidden or open; every balance is computed ── */
  const money = c => (c / 100).toFixed(1);
  const HIDE = [
    { tab: 'private (hidden)', priv: true, steps: [
      { en: '<code>cents</code> is <b>private</b>. <code>Main</code> does not see it; it sees only <code>pay</code> and <code>balance</code>.', ar: 'الـ <code>cents</code> معمولة <b>private</b>. الـ <code>Main</code> مش شايفها، شايف بس <code>pay</code> و <code>balance</code>.' },
      { en: '<code>Main</code> asks for a payment. The class changes its own data.', ar: 'الـ <code>Main</code> بتطلب دفع، والـ class هي اللي بتغير بياناتها بنفسها.' },
      { en: 'Another payment. Only what is <b>needed</b> is used: this is <b>"need to know"</b>.', ar: 'دفعة تانية. كل وحدة بتستخدم اللي <b>محتاجاه</b> بس، وده مبدأ الـ <b>need to know</b>.' },
      { en: 'Another unit tries to write to the field. The compiler refuses: <b>hidden information will not be corrupted</b>.', ar: 'وحدة تانية عايزة تكتب في الـ field، والـ compiler رفض: <b>المعلومة المتخبية مش هتخرب</b>.' },
      { en: 'The <b>data representation</b> is changed. <code>Main</code> is <b>not changed</b>, and the output is the same.', ar: 'غيرنا <b>طريقة تمثيل البيانات</b>، والـ <code>Main</code> <b>ماتغيرتش</b> والناتج هو هو.' }] },
    { tab: 'public (open)', priv: false, steps: [
      { en: 'The same class, but <code>cents</code> is <b>public</b>. Every unit can reach it.', ar: 'نفس الـ class، بس الـ <code>cents</code> بقت <b>public</b>، وأي وحدة توصلها.' },
      { en: 'The first payment works.', ar: 'أول دفعة تمام.' }, { en: 'The second one works too. No problem is visible yet.', ar: 'والتانية تمام برضه. لسه مفيش مشكلة باينة.' },
      { en: 'Another unit writes a wrong value straight into the field. The data is <b>corrupted</b>.', ar: 'وحدة تانية كتبت قيمة غلط في الـ field على طول، والبيانات <b>خربت</b>.' },
      { en: 'The representation is changed: every unit that used <code>cents</code> <b>must be rewritten</b>.', ar: 'غيرنا طريقة التمثيل، فكل وحدة استخدمت <code>cents</code> <b>لازم تتكتب تاني</b>.' }] }];
  const ACT = ['Account x = new Account();', 'x.pay(5);', 'x.pay(2.5);', 'x.cents = -900;', 'System.out.println(x.balance());'];
  function HideRun({ ar, h, tabs }) {
    const [i, ctl] = useSteps(5, 4600); let c = 0; [0, 5, 2.5].slice(0, i + 1).forEach(p => { c += Math.round(p * 100); }); if (i >= 3 && !h.priv) c = -900;
    const bad = i === 3 || (i === 4 && !h.priv), kw = h.priv ? 'private ' : 'public ';
    return html`<${Fg} ar=${ar} steps=${h.steps} i=${i} ctl=${ctl}>${tabs}
      <${Bx} s=${bad ? 'bad' : 'on'}><small>${i === 3 || (i === 4 && !h.priv) ? 'another program unit' : 'Main'}</small><b style=${{ font: '700 12px/1.5 var(--mono)' }}>${i === 4 && !h.priv ? 'x.cents = -900;  // error now' : ACT[i]}</b></${Bx}>
      <${Dn} on=${!bad}>${i === 3 && h.priv ? '✗ refused by the compiler' : i === 3 ? '↓ straight into the data' : '↓'}</${Dn}>
      <${Bx}><b>class Account</b><div style=${{ height: '4px' }}></div>
        <${G} c="1fr 1fr" gap="5px"><${Bx} s=${i === 1 || i === 2 ? 'on' : ''}><small>open to all</small><b>pay()</b></${Bx}><${Bx} s=${i === 4 && h.priv ? 'on' : ''}><small>open to all</small><b>balance()</b></${Bx}></${G}>
        <div style=${{ height: '5px' }}></div><${Bx} s=${i === 3 && !h.priv ? 'bad' : h.priv ? 'ok' : 'dash'}><small>${h.priv ? 'hidden' : 'not hidden'}</small><b style=${{ font: '700 12px/1.5 var(--mono)' }}>${kw + (i === 4 ? 'double pounds = ' + money(c) : 'int cents = ' + c)}</b></${Bx}></${Bx}>
      <${Say} s=${i < 3 ? 'k' : bad && !h.priv ? 'bad' : 'ok'}>${i < 3 ? 'balance() = ' + money(c) : i === 3 ? (h.priv ? 'balance() is still ' + money(c) : 'balance() = ' + money(c) + ' : corrupted') : h.priv ? 'Main unchanged. It prints ' + money(c) : 'x.cents does not exist any more'}</${Say}></${Fg}>`;
  }
  function Hide({ ar }) {
    const [k, setK] = useState(0);
    return html`<${HideRun} key=${k} ar=${ar} h=${HIDE[k]} tabs=${html`<${Tabs} items=${HIDE.map(x => x.tab)} v=${k} set=${setK} />`} />`;
  }

  /* ── section 7: rename the three variables and read the line again ── */
  const VARS = [['n', 'netPay', 'the net pay'], ['h', 'hoursWorked', 'the hours worked'], ['r', 'hourlyRate', 'the hourly rate']];
  function Names({ ar }) {
    const [on, setOn] = useState([false, false, false]), v = VARS.map((x, j) => x[on[j] ? 1 : 0]), n = on.filter(Boolean).length, hours = 40, rate = 25;
    const cap = n === 0 ? { en: 'Short and <b>easy to type</b>, but what does the line compute? Tap a name to change it.', ar: 'أسماء قصيرة و<b>سهلة في الكتابة</b>، بس السطر بيحسب إيه؟ دوس على اسم عشان تغيره.' }
      : n < 3 ? { en: 'Better. The names you changed now <b>say what they model</b>. Change the rest.', ar: 'أحسن. الأسماء اللي غيرتها بقت <b>بتقول هي بتمثل إيه</b>. كمل الباقي.' }
        : { en: 'Now the line explains itself. The names are <b>closely related to the real-world entities</b>.', ar: 'دلوقتي السطر مفهوم لوحده. الأسماء <b>قريبة جدًا من الحاجات الحقيقية</b> اللي بتمثلها.' };
    return html`<figure className="fig"><div className="fig-stage"><div className="sev8-w" dir="ltr">
      <${Code} lines=${[v[0] + ' = ' + v[1] + ' * ' + v[2] + ';']} mark=${n === 3 ? { 0: 'ok' } : {}} />
      <p style=${{ textAlign: 'center', margin: '9px 0 4px' }}>Tap a name:</p>
      <${G} c="1fr" gap="5px">${VARS.map((x, j) => html`<button key=${j} className="sev8-act" aria-pressed=${String(on[j])} onClick=${() => setOn(on.map((o, q) => q === j ? !o : o))}><code>${x[0]}</code>${' ⇄ '}<code>${x[1]}</code></button>`)}</${G}>
      <div style=${{ height: '8px' }}></div>
      <${Bx} s=${n === 3 ? 'ok' : ''}><small>a new reader understands</small><b>${VARS.map((x, j) => (on[j] ? x[2] : '???')).join(' / ')}</b></${Bx}>
      <${Say} s="k">${'With 40 and 25 the computer gets ' + hours * rate + ' either way'}</${Say}></div></div><${Cap} ...${cap} showAr=${ar} /></figure>`;
  }

  /* ── section 9: the seven facilities, on one job: software for a washing machine (ours) ── */
  const FAC = [
    ['Communications software', 'link', '<b>1.</b> It <b>links the development computer to the target machine</b>: our finished program is sent to the washing machine.', '<b>الأولى</b> بتوصل <b>جهاز التطوير بالـ target machine</b>: البرنامج بيتبعت للغسالة.'],
    ['Target machine simulators', 'sim', '<b>2.</b> The chip is imitated on the development computer. Valuable for <b>microprocessor software</b>.', '<b>التانية</b> بتقلد الجهاز وهو مش موجود. مهمة لما نعمل <b>software للـ microprocessor</b>.'],
    ['Testing and debugging tools', 'dev', '<b>3.</b> Test drivers, <b>dynamic and static program analysis</b>, test output analysis.', '<b>التالتة</b> فيها الـ test drivers وتحليل البرنامج <b>الـ dynamic والـ static</b> وتحليل ناتج الاختبار.'],
    ['Test processing tools', 'dev', '<b>4.</b> Tools for processing the tests. The slide gives only the name.', '<b>الرابعة</b> أدوات للتعامل مع الاختبارات. والسلايد كاتبة الاسم بس.'],
    ['Requirement spec. and analysis', 'dev', '<b>5.</b> They help to write and analyze <b>what the washing machine must do</b>.', '<b>الخامسة</b> بتساعد في كتابة وتحليل <b>المطلوب من الغسالة</b>.'],
    ['Computer-aided design system', 'dev', '<b>6.</b> It supports the <b>more clerical aspects</b> of software design.', '<b>السادسة</b> بتشيل <b>الشغل الكتابي الروتيني</b> في التصميم.'],
    ['Project management tools', 'dev', '<b>7.</b> They estimate <b>time</b> and <b>cost</b>, and report the <b>status of the project at any time</b>.', '<b>السابعة</b> بتقدر <b>الوقت والتكلفة</b> وتطلع تقرير عن <b>حالة المشروع في أي لحظة</b>.']];
  function Env({ ar }) {
    const steps = FAC.map(f => ({ en: f[2], ar: f[3] })), [i, ctl] = useSteps(7, 4400), w = FAC[i][1];
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>
      <${G} c="1fr 34px 1fr" gap="4px"><${Bx} s=${w === 'link' ? '' : 'on'} st=${{ padding: '5px 2px' }}><small>development</small><b>Computer</b><small>${w === 'sim' ? '+ simulated chip' : 'tools run here'}</small></${Bx}>
        <div style=${{ display: 'grid', placeItems: 'center', fontWeight: 800, fontSize: '1.1rem', color: w === 'link' ? 'var(--fig-k)' : 'var(--line)' }}>⇄</div>
        <${Bx} s=${w === 'link' ? 'on' : w === 'sim' ? 'dash' : ''} st=${{ padding: '5px 2px' }}><small>target machine</small><b>Washer chip</b><small>${w === 'sim' ? 'not needed yet' : 'software runs here'}</small></${Bx}></${G}>
      <div className="sev8-t">${FAC.map((f, j) => html`<div key=${j} className=${'sev8-r' + (j === i ? ' sev8-on' : '')} style=${{ gridTemplateColumns: '24px 1fr', cursor: 'pointer' }} onClick=${() => ctl.go(j)}><span>${j + 1}</span><span>${f[0]}</span></div>`)}</div></${Fg}>`;
  }

  /* ── section 10: three techniques for portability ── */
  // each step: rows of boxes [text, small text, state]
  const LET = 'LET X = 5', NOLET = LET.replace(/^LET /, '');
  const PORT = [
    { tab: 'Emulate', steps: [
      { rows: [[['Program', 'code of machine A', 'on']], [['Machine A', 'runs it', 'ok']]], say: 'Runs on A only', s: 'k', en: 'The program is in the machine code of <b>machine A</b>.', ar: 'البرنامج مكتوب بلغة <b>الجهاز A</b>.' },
      { rows: [[['Program', 'code of machine A', 'on']], [['Machine B', 'other instructions', 'bad']]], say: 'Machine B does not understand it', s: 'bad', en: '<b>Machine B</b> has other instructions, so it cannot run it.', ar: 'أما <b>الجهاز B</b> فالتعليمات بتاعته مختلفة، ومش هيعرف يشغله.' },
      { rows: [[['Program', 'not changed', 'on']], [['Micro code', 'imitates machine A', 'on']], [['Machine B', '', 'ok']]], say: 'B behaves like A', s: 'ok', en: '<b>Emulating</b> one machine on another using <b>micro code</b>: B now acts like A.', ar: 'الحل <b>emulation</b>: نقلد جهاز على جهاز تاني بالـ <b>micro code</b>، فالـ B بقى يتصرف زي A.' }] },
    { tab: 'Abstract', steps: [
      { rows: [[['Source program', 'high-level language', 'on']]], say: 'One program', s: 'k', en: 'We start from <b>one</b> source program.', ar: 'عندنا برنامج <b>واحد</b> بلغة عالية.' },
      { rows: [[['Source program', 'compiled once', '']], [['Abstract machine code', 'for a machine that is not real', 'on']]], say: 'Compile', s: 'k', en: '<b>Compile</b> it into an <b>abstract machine language</b>. (Java: bytecode ‡.)', ar: 'بنعمله <b>compile</b> للغة <b>abstract machine</b>، زي الـ bytecode في الـ Java ‡.' },
      { rows: [[['Source program', 'compiled once', '']], [['Abstract machine code', 'the same for all', 'ok']], [['PC', 'abstract machine', 'on'], ['Mac', 'abstract machine', 'on'], ['Phone', 'abstract machine', 'on']]], say: 'The same code runs on 3 computers', s: 'ok', en: '<b>Implement the abstract machine</b> on a variety of computers. (Java: the JVM ‡.)', ar: 'وبعدها <b>ننفذ الـ abstract machine</b> على أجهزة مختلفة، زي الـ JVM ‡.' }] },
    { tab: 'Preprocess', steps: [
      { rows: [[[LET, 'BASIC, dialect 1 (ours ‡)', 'on']], [['Compiler 2', 'wants dialect 2', 'bad']]], say: 'Same language, other dialect', s: 'bad', en: 'The second compiler accepts another <b>dialect</b> of the same language.', ar: 'الـ compiler التاني بيقبل <b>dialect</b> تاني من نفس اللغة.' },
      { rows: [[[LET, 'dialect 1', '']], [['Preprocessor', 'translates the text', 'on']], [[NOLET, 'dialect 2', 'on']]], say: LET + '  →  ' + NOLET, s: 'k', en: 'A <b>preprocessor</b> translates from one dialect to another.', ar: 'الـ <b>preprocessor</b> بيترجم من dialect لـ dialect.' },
      { rows: [[[LET, 'dialect 1', '']], [['Preprocessor', '', '']], [[NOLET, 'dialect 2', 'ok']], [['Compiler 2', 'accepts it', 'ok']]], say: 'Accepted', s: 'ok', en: 'Now the compiler accepts it. We keep <b>one</b> version of the program.', ar: 'كده الـ compiler قبله، ولسه عندنا <b>نسخة واحدة</b> من البرنامج.' }] }];
  function PortRun({ ar, p, tabs }) {
    const [i, ctl] = useSteps(p.steps.length, 4400), st = p.steps[i];
    return html`<${Fg} ar=${ar} steps=${p.steps} i=${i} ctl=${ctl}>${tabs}
      <div style=${{ minHeight: '196px', display: 'grid', alignContent: 'center' }}>${st.rows.map((r, a) => html`<div key=${a}>${a ? html`<${Dn} on=${true} />` : null}<${G} c=${`repeat(${r.length}, minmax(0,1fr))`} gap="5px">${r.map((b, q) => html`<${Bx} key=${q} s=${b[2]} st=${{ padding: '4px 2px' }}><b>${b[0]}</b>${b[1] ? html`<small>${b[1]}</small>` : null}</${Bx}>`)}</${G}></div>`)}</div>
      <${Say} s=${st.s}>${st.say}</${Say}></${Fg}>`;
  }
  function Port({ ar }) {
    const [k, setK] = useState(0);
    return html`<${PortRun} key=${k} ar=${ar} p=${PORT[k]} tabs=${html`<${Tabs} items=${PORT.map(x => x.tab)} v=${k} set=${setK} />`} />`;
  }

  /* ── section 12: one counter on two word lengths; both values are computed ── */
  const wrap = (v, bits) => { const m = Math.pow(2, bits), h = m / 2; return ((v + h) % m + m) % m - h; };
  const maxOf = bits => Math.pow(2, bits - 1) - 1;
  function Word({ ar }) {
    const [v, setV] = useState(32000), W = [16, 32].map(b => ({ b, x: wrap(v, b), ok: wrap(v, b) === v })), broken = !W[0].ok, edge = v === maxOf(16);
    const cap = broken ? { en: 'The same program, the same steps. The 16-bit machine <b>overflows</b>: a hidden dependency on <b>word length</b> ‡.', ar: 'نفس البرنامج ونفس الخطوات. جهاز الـ 16 bit عمل <b>overflow</b>، وده اعتماد خفي على <b>طول الـ word</b> ‡.' }
      : edge ? { en: 'This is the <b>largest</b> signed integer in 16 bits. Now press +1.', ar: 'ده <b>أكبر</b> رقم signed في 16 bit. دوس دلوقتي على <bdi dir="ltr">+1</bdi>.' }
        : { en: 'Both machines agree. Go on adding.', ar: 'الجهازين متفقين لحد دلوقتي. كمل زيادة.' };
    return html`<figure className="fig"><div className="fig-stage"><div className="sev8-w" dir="ltr">
      <${Code} lines=${['int count;  // one word on each', 'count = count + step;']} /><div style=${{ height: '8px' }}></div>
      <${G} c="1fr 1fr">${W.map(w => html`<${Bx} key=${w.b} s=${w.ok ? 'ok' : 'bad'}><small>${w.b + '-bit machine'}</small><b style=${{ font: '800 1.15rem/1.5 var(--mono)' }}>${w.x}</b><small>${'largest: ' + maxOf(w.b)}</small></${Bx}>`)}</${G}>
      <div className="sev8-row"><button className="sev8-act" onClick=${() => setV(v + 1)}>+1</button><button className="sev8-act" onClick=${() => setV(v + 1000)}>+1000</button><button className="sev8-act" onClick=${() => setV(maxOf(16))}>go to 32767</button><button className="sev8-act" onClick=${() => setV(32000)}>Reset</button></div>
      <${Say} s=${broken ? 'bad' : 'ok'}>${broken ? 'Right answer: ' + v + '. Only 32 bits has it.' : 'Same answer on both machines'}</${Say}></div></div><${Cap} ...${cap} showAr=${ar} /></figure>`;
  }

  /* ── section 13: terminal code scattered or isolated; the number to rewrite is counted ── */
  const USES = ['login', 'menu', 'search', 'report', 'help'], TERM = ['readKey', 'showLine'];
  const ISO = [
    { tab: 'Scattered', boxes: USES.map(n => [n, true]), steps: [
      { en: 'Our program on <b>UNIX</b>: the terminal is a <b>special file</b>. Every procedure talks to it by itself.', ar: 'برنامجنا على <b>UNIX</b>: الـ terminal <b>ملف خاص</b>، وكل procedure بتكلمه بنفسها.' },
      { en: 'Move to another system: the terminal is a <b>device distinct from files</b>, with its own primitives.', ar: 'نقلناه لنظام تاني: الـ terminal <b>جهاز مختلف عن الملفات</b> وله أوامر لوحده.' },
      { en: 'All of them must be found and <b>rewritten</b>.', ar: 'لازم ندور عليهم كلهم و<b>نكتبهم من جديد</b>.' }] },
    { tab: 'Isolated', boxes: USES.map(n => [n, false]).concat(TERM.map(n => [n, true])), steps: [
      { en: 'The <b>hardware-specific code</b> is isolated in <b>clearly defined procedures</b>. The others only call them.', ar: 'الكود الخاص بالـ <b>hardware</b> معزول في <b>procedures واضحة</b>، والباقي بيناديهم بس.' },
      { en: 'Move to the same new system. What does not fit any more?', ar: 'نقلناه لنفس النظام الجديد. إيه اللي مابقاش ينفع؟' },
      { en: 'Only the isolated procedures are <b>rewritten</b>. The rest is moved as it is.', ar: 'الـ procedures المعزولة بس هي اللي <b>بتتكتب من جديد</b>، والباقي بيتنقل زي ما هو.' }] }];
  function IsoRun({ ar, o, tabs }) {
    const [i, ctl] = useSteps(3, 4600), hw = o.boxes.filter(b => b[1]).length;
    return html`<${Fg} ar=${ar} steps=${o.steps} i=${i} ctl=${ctl}>${tabs}
      <${G} c="repeat(6, minmax(0,1fr))" gap="5px">${o.boxes.map(([n, t], j) => html`<${Bx} key=${n} s=${t ? ['on', 'bad', 'ok'][i] : ''} st=${{ padding: '4px 2px', gridColumn: 'span ' + (j < 3 ? 2 : 3) }}><b>${n + '()'}</b><small>${t ? ['terminal code', 'does not work', 'rewritten'][i] : 'calls them'}</small></${Bx}>`)}</${G}>
      <${Dn} on=${i === 1}>↓</${Dn}><${Bx} s=${i ? 'on' : ''}><small>${i ? 'the other system' : 'UNIX'}</small><b>${i ? 'terminal = separate device' : 'terminal = special file'}</b></${Bx}>
      <${Say} s=${i === 0 ? 'k' : i === 1 ? 'bad' : hw > 2 ? 'bad' : 'ok'}>${i === 0 ? hw + ' procedures know the terminal' : i === 1 ? hw + ' procedures do not work' : 'Rewritten: ' + hw + ' of ' + o.boxes.length}</${Say}></${Fg}>`;
  }
  function Iso({ ar }) {
    const [k, setK] = useState(0);
    return html`<${IsoRun} key=${k} ar=${ar} o=${ISO[k]} tabs=${html`<${Tabs} items=${ISO.map(x => x.tab)} v=${k} set=${setK} />`} />`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'se-8-build': Build, 'se-8-big': Big, 'se-8-hide': Hide, 'se-8-names': Names, 'se-8-env': Env, 'se-8-port': Port, 'se-8-word': Word, 'se-8-isolate': Iso });
})();

/* ── part L9 ── */
// Software Engineering visuals, Lecture 9 (UML): the 14 diagrams, include and extend, the ATM use case diagram, two activity diagrams, the six class relationships,
// the researchers class diagram, the ATM sequence in three frames, the car agency state machine, and the hotel reservation with a live room count.
// Notation is drawn by one small kit (Edge, ClassBox, Actor, Oval, ...), which the book also uses as window.SE9.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar } = window.FIGKIT;
  const CSS = `
.sev9-dr{ direction:ltr; } .sev9-dr svg{ display:block; width:100%; height:auto; max-width:300px !important; margin:0 auto; font-family:var(--body); }
.sev9-dr text{ fill:var(--ink); font-size:14px; font-weight:600; } .sev9-dr text.b{ font-weight:800; } .sev9-dr text.r{ font-weight:500; } .sev9-dr text.s{ font-size:13.2px; } .sev9-dr text.n{ font-family:var(--mono); font-weight:800; }
.sev9-dr text.h{ paint-order:stroke; stroke:var(--paper-2); stroke-width:4px; stroke-linejoin:round; }
.sev9-bx{ fill:var(--paper); stroke:var(--ink); stroke-width:1.5; } .sev9-ln{ fill:none; stroke:var(--ink); stroke-width:1.5; } .sev9-ln.d{ stroke-dasharray:5 4; } .sev9-ln.l{ stroke:var(--graphite); stroke-dasharray:3 4; }
.sev9-hf{ fill:var(--ink); stroke:var(--ink); stroke-width:1.5; stroke-linejoin:round; } .sev9-he{ fill:var(--paper); stroke:var(--ink); stroke-width:1.5; stroke-linejoin:round; } .sev9-ho{ fill:none; stroke:var(--ink); stroke-width:1.6; stroke-linecap:round; stroke-linejoin:round; }
.sev9-now .sev9-bx, .sev9-now .sev9-ln, .sev9-now .sev9-he, .sev9-now .sev9-ho{ stroke:var(--fig-k, var(--ink)); stroke-width:2.4; } .sev9-now .sev9-hf{ fill:var(--fig-k, var(--ink)); stroke:var(--fig-k, var(--ink)); } .sev9-now text{ fill:var(--fig-k, var(--ink)); }
.sev9-gone{ opacity:.18; } .sev9-sys{ fill:none; stroke:var(--graphite); stroke-width:1.5; }
.sev9-x{ stroke:var(--pen, var(--ink)); stroke-width:3; stroke-linecap:round; }
.sev9-tabs{ display:grid; gap:5px; margin:0 0 9px; direction:ltr; } .sev9-tabs button{ min-width:0; min-height:34px; padding:3px 4px; font:700 .8rem/1.15 var(--body); border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; } .sev9-tabs button:disabled{ opacity:.45; cursor:default; }
.sev9-tabs button[aria-pressed="true"]{ background:var(--fig-s, var(--ink)); border-color:transparent; color:#fff; }
.sev9-map{ display:grid; grid-template-columns:1fr 1fr; gap:4px 8px; direction:ltr; max-width:360px; margin:0 auto; } .sev9-map > div{ display:grid; gap:4px; align-content:start; } .sev9-map b{ font:800 .8rem/18px var(--body); color:var(--graphite); }
.sev9-map button{ min-width:0; min-height:31px; padding:2px 6px; text-align:left; font:700 .8rem/1.1 var(--body); border-radius:7px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; } .sev9-map button[aria-pressed="true"]{ background:var(--fig-s, var(--ink)); border-color:transparent; color:#fff; }
`;
  if (!document.getElementById('sev9-css')) { const s = document.createElement('style'); s.id = 'sev9-css'; s.textContent = CSS; document.head.appendChild(s); }

  /* ── the drawing kit: UML notation ── */
  // heads, drawn with the tip at 0,0 and pointing right: open arrow, filled arrow, empty triangle, empty and filled diamond
  const HEAD = { open: ['M-9 -5L0 0L-9 5', 'ho'], full: ['M0 0L-10 -5L-10 5z', 'hf'], tri: ['M0 0L-14 -8L-14 8z', 'he'], dia: ['M0 0L-9 -6L-18 0L-9 6z', 'he'], black: ['M0 0L-9 -6L-18 0L-9 6z', 'hf'] };
  const Head = ({ k, x, y, a }) => html`<path d=${HEAD[k][0]} className=${'sev9-' + HEAD[k][1]} transform=${`translate(${x} ${y}) rotate(${Math.round(a * 10) / 10})`} />`;
  const ang = (p, q) => Math.atan2(q[1] - p[1], q[0] - p[0]) * 180 / Math.PI;
  // a line through points p; a and b = the heads at its start and at its end; d = dashed
  const Edge = ({ p, a, b, d }) => { const n = p.length; return html`<g><path d=${'M' + p.map(q => q.join(' ')).join('L')} className=${'sev9-ln' + (d ? ' d' : '')} />${a && html`<${Head} k=${a} x=${p[0][0]} y=${p[0][1]} a=${ang(p[1], p[0])} />`}${b && html`<${Head} k=${b} x=${p[n - 1][0]} y=${p[n - 1][1]} a=${ang(p[n - 2], p[n - 1])} />`}</g>`; };
  // text, one line or several around y; c: b bold, r regular, h halo, s a little smaller
  const Tx = ({ x, y, t, c = '', e, u }) => { const L = [].concat(t); return html`<g>${L.map((s, i) => html`<text key=${i} x=${x} y=${y + 5 + (i - (L.length - 1) / 2) * 15.5} textAnchor=${e || 'middle'} className=${c} style=${u ? { textDecoration: 'underline' } : null}>${s}</text>`)}</g>`; };
  // a part of a drawing that appears at step n; the newest part is coloured
  const At = ({ n, i, children, keep }) => i < n ? null : html`<g className=${i === n && !keep ? 'sev9-now' : ''}>${children}</g>`;
  const Actor = ({ x, y, t, side }) => html`<g><circle cx=${x} cy=${y + 6} r="5.5" className="sev9-bx" /><path d=${`M${x} ${y + 12}V${y + 25}M${x - 10} ${y + 16}H${x + 10}M${x} ${y + 25}L${x - 8} ${y + 36}M${x} ${y + 25}L${x + 8} ${y + 36}`} className="sev9-ln" />${side ? html`<${Tx} x=${x + 17} y=${y + 18} t=${t} e="start" c="b" />` : html`<${Tx} x=${x} y=${y + 45} t=${t} c="b" />`}</g>`;
  const Oval = ({ x, y, t, rx = 45, ry = 20 }) => html`<g><ellipse cx=${x} cy=${y} rx=${rx} ry=${ry} className="sev9-bx" /><${Tx} x=${x} y=${y} t=${t} /></g>`;
  const Round = ({ x, y, w, h = 26, t, r = 10 }) => html`<g><rect x=${x - w / 2} y=${y - h / 2} width=${w} height=${h} rx=${r} className="sev9-bx" /><${Tx} x=${x} y=${y} t=${t} /></g>`;
  const Dia = ({ x, y, w = 24, h = 24, t }) => html`<g><path d=${`M${x} ${y - h / 2}L${x + w / 2} ${y}L${x} ${y + h / 2}L${x - w / 2} ${y}z`} className="sev9-bx" />${t && html`<${Tx} x=${x} y=${y} t=${t} />`}</g>`;
  const Start = ({ x, y }) => html`<circle cx=${x} cy=${y} r="7" className="sev9-hf" />`;
  const End = ({ x, y }) => html`<g><circle cx=${x} cy=${y} r="9" className="sev9-bx" /><circle cx=${x} cy=${y} r="5" className="sev9-hf" /></g>`;
  const Sync = ({ x, y, w }) => html`<rect x=${x} y=${y - 2.5} width=${w} height="5" className="sev9-hf" />`;
  // class box: name, attributes, operations. at and op may be null: that compartment is not drawn yet
  const boxH = (at, op) => 23 + (at ? 8 + 16 * at.length : 0) + (op ? 8 + 16 * op.length : 0);
  const ClassBox = ({ x, y, w, t, at, op }) => { const y1 = y + 23, y2 = y1 + (at ? 8 + 16 * at.length : 0), H = boxH(at, op); return html`<g><rect x=${x} y=${y} width=${w} height=${H} className="sev9-bx" /><${Tx} x=${x + w / 2} y=${y + 11.5} t=${t} c="b" />
    ${at && html`<path d=${`M${x} ${y1}h${w}`} className="sev9-ln" />`}${(at || []).map((s, j) => html`<text key=${'a' + j} x=${x + 7} y=${y1 + 16 + j * 16} className="r">${s}</text>`)}
    ${op && html`<path d=${`M${x} ${y2}h${w}`} className="sev9-ln" />`}${(op || []).map((s, j) => html`<text key=${'o' + j} x=${x + 7} y=${y2 + 16 + j * 16} className="r">${s}</text>`)}</g>`; };
  const Svg = ({ w = 300, h, label, children, max }) => html`<div className="sev9-dr"><svg viewBox=${`0 0 ${w} ${h}`} role="img" aria-label=${label} style=${max ? { maxWidth: max + 'px' } : null}>${children}</svg></div>`;
  const INC = '«include»', EXT = '«extend»';
  window.SE9 = { Edge, Tx, Actor, Oval, Round, Dia, Start, End, Sync, ClassBox, boxH, Svg };

  const Tabs = ({ items, v, set, cols }) => html`<div className="sev9-tabs" style=${{ gridTemplateColumns: `repeat(${cols || items.length}, minmax(0,1fr))` }}>${items.map((x, j) => html`<button key=${j} aria-pressed=${String(v === j)} onClick=${() => set(j)}>${x}</button>`)}</div>`;
  const Frame = ({ ar, s, bar, children }) => html`<figure className="fig"><div className="fig-stage"><div>${children}</div></div><${Cap} en=${s[0]} ar=${s[1]} showAr=${ar} />${bar}</figure>`;
  const Steps = ({ ar, steps, ms = 4200, draw, top }) => { const [i, ctl] = useSteps(steps.length, ms); return html`<${Frame} ar=${ar} s=${steps[i]} bar=${html`<${Bar} steps=${steps} i=${i} ctl=${ctl} />`}>${top}${draw(i)}</${Frame}>`; };

  /* ── section 1: the 14 diagrams ── */
  const MAP = [
    ['Class', 'classes, their attributes and operations, and the relationships between them.', 'الـ <b>class</b>: الـ classes والـ attributes والـ operations والعلاقات بينهم.'],
    ['Object', '<b>instances</b> instead of classes, with underlined names.', 'الـ <b>object</b>: <b>instances</b> بدل الـ classes، والأسامي تحتها خط.'],
    ['Package', 'related UML elements grouped in <b>folders</b>.', 'الـ <b>package</b>: العناصر القريبة من بعض متجمعة في <b>فولدرات</b>.'],
    ['Component', 'the <b>dependencies among software components</b>.', 'الـ <b>component</b>: <b>أجزاء السوفتوير</b> ومين معتمد على مين.'],
    ['Composite structure', 'the <b>internal structure</b>: parts and connectors.', 'الـ <b>composite structure</b>: <b>التركيب الداخلي</b>، parts و connectors.'],
    ['Deployment', 'which software is on which <b>hardware node</b>.', 'الـ <b>deployment</b>: أنهي برنامج على أنهي <b>جهاز</b>.'],
    ['Profile', 'UML 2.2 adds it to this group. With it the count is <b>14</b>, without it 13.', 'الـ <b>profile</b>: زاد في <bdi dir="ltr">UML 2.2</bdi>. معاه العدد <b>14</b>، ومن غيره 13.'],
    ['Use case', 'the <b>actors</b> and what the system offers them.', 'الـ <b>use case</b>: الـ <b>actors</b> والسيستم بيقدملهم إيه.'],
    ['Activity', 'the <b>flow</b> of steps, decisions and parallel work.', 'الـ <b>activity</b>: <b>خطوات</b> الشغل والقرارات والحاجات اللي مع بعض.'],
    ['State machine', 'the life of <b>one object</b>: its states and the events that change them.', 'الـ <b>state machine</b>: حياة <b>object واحد</b>، حالاته والأحداث اللي بتغيرها.'],
    ['Sequence', 'messages between objects in <b>time order</b>.', 'الـ <b>sequence</b>: الرسايل بين الـ objects <b>بترتيب الوقت</b>.'],
    ['Communication', 'the links between objects, with <b>numbered messages</b>.', 'الـ <b>communication</b>: الروابط بين الـ objects، والرسايل <b>عليها أرقام</b>.'],
    ['Timing', 'behavior on a time axis that runs from <b>left to right</b>.', 'الـ <b>timing</b>: السلوك على محور زمن ماشي من <b>الشمال لليمين</b>.'],
    ['Interaction overview', 'an activity diagram whose <b>nodes are interactions</b>.', 'الـ <b>interaction overview</b>: زي الـ activity بس <b>كل node فيه interaction</b>.']];
  function UmlMap({ ar }) {
    const [k, setK] = useState(null), B = j => html`<button key=${j} aria-pressed=${String(k === j)} onClick=${() => setK(j)}>${MAP[j][0]}</button>`, R = (a, b) => Array.from({ length: b - a }, (_, i) => B(a + i));
    const s = k == null ? ['Tap a diagram to see what it shows.', 'دوس على أي diagram تعرف بيوضح إيه.'] : [`<b>${MAP[k][0]}</b> (${k < 7 ? 'structural' : k < 10 ? 'behavioral' : 'behavioral, interaction'}): ${MAP[k][1]}`, MAP[k][2]];
    return html`<${Frame} ar=${ar} s=${s}><div className="sev9-map"><div><b>Structural</b>${R(0, 7)}</div><div><b>Behavioral</b>${R(7, 10)}<b>Interaction</b>${R(10, 14)}</div></div></${Frame}>`;
  }

  /* ── section 2: include and extend, and the way the arrow points ── */
  const IE = [
    { base: ['Withdraw', 'Funds'], who: 'Customer', other: ['Validate', 'PIN'], lab: INC, cond: null, up: false, steps: [
      ['The <b>base</b> use case: the customer withdraws funds. Actor and ellipse are joined by a <b>solid line</b>.', 'ده الـ use case <b>الأساسي</b>: العميل بيسحب فلوس. وبينه وبين الـ actor <b>خط متصل</b>.'],
      ['The PIN is needed <b>every time</b>, so it becomes its own ellipse: the <b>included</b> use case.', 'الـ PIN محتاجينه <b>كل مرة</b>، فبقى ellipse لوحده: الـ <b>included</b>.'],
      ['<b>include</b>: dashed arrow <b>from the base to the included</b> one. Read it: "Withdraw Funds includes Validate PIN".', 'الـ <b>include</b>: سهم مقطع <b>من الأساسي للي جواه</b>. اقراها: السحب جواه تأكيد الـ PIN.']] },
    { base: ['Serve', 'Food'], who: 'Waiter', other: ['Serve', 'Water'], lab: EXT, cond: ['{if water was', 'ordered}'], up: true, steps: [
      ['The <b>base</b> use case: the waiter serves food. It is complete without anything else.', 'ده الـ use case <b>الأساسي</b>: الـ waiter بيقدم الأكل. وهو كامل لوحده.'],
      ['Water is an <b>extra</b>. Some guests want it, some do not.', 'المية <b>حاجة زيادة</b>. فيه ناس عايزاها وناس لأ.'],
      ['<b>extend</b>: dashed arrow <b>from the extra to the base</b>. It is always <b>optional</b>; the condition is in braces.', 'الـ <b>extend</b>: سهم مقطع <b>من الزيادة للأساسي</b>. ودايمًا <b>اختياري</b>، والشرط بين أقواس.']] }];
  function IncExt({ ar }) {
    const [k, setK] = useState(0), c = IE[k];
    return html`<${Steps} key=${k} ar=${ar} steps=${c.steps} top=${html`<${Tabs} items=${['include', 'extend']} v=${k} set=${setK} />`} draw=${i => html`<${Svg} h=${172} label=${c.lab + ' between ' + c.base.join(' ') + ' and ' + c.other.join(' ')}>
      <${At} n=${0} i=${i}><${Actor} x=${38} y=${6} t=${c.who} /><${Edge} p=${[[54, 28], [120, 28]]} /><${Oval} x=${175} y=${28} rx=${55} ry=${24} t=${c.base} /><${Tx} x=${234} y=${28} t="base" e="start" c="r" /></${At}>
      <${At} n=${1} i=${i}><${Oval} x=${175} y=${144} rx=${55} ry=${24} t=${c.other} /><${Tx} x=${234} y=${144} t=${k ? 'extra' : 'included'} e="start" c="r" /></${At}>
      <${At} n=${2} i=${i}><${Edge} d=${true} b="open" p=${c.up ? [[175, 120], [175, 52]] : [[175, 52], [175, 120]]} /><${Tx} x=${184} y=${86} t=${c.lab} e="start" />${c.cond && html`<${Tx} x=${166} y=${86} t=${c.cond} e="end" c="r" />`}</${At}></${Svg}>`} />`;
  }

  /* ── section 3: the ATM use case diagram ── the three customer cases sit above Validate PIN, the operator's below it */
  const CU = [['Withdraw', 'Funds'], ['Query', 'Account'], ['Transfer', 'Funds']], OP = ['Add Cash', 'Startup', 'Shutdown'], CX = [51, 150, 249];
  function AtmUse({ ar }) {
    const steps = [
      ['The <b>system boundary</b>: a rectangle with the name of the system.', 'أول حاجة <b>حدود السيستم</b>: مستطيل عليه اسم السيستم.'],
      ['<b>Step 1, actors.</b> ATM Customer and Operator stand <b>outside</b>, on two sides (here above and below, to fit a phone).', '<b>الخطوة 1: الـ actors</b>. العميل والـ operator <b>بره</b> المستطيل، كل واحد في ناحية (هنا فوق وتحت عشان الموبايل).'],
      ['<b>Step 2, use cases.</b> The customer: withdraw, query, transfer. Solid lines, no arrowheads.', '<b>الخطوة 2: الـ use cases</b>. العميل ليه سحب واستعلام وتحويل. وخطوط متصلة من غير أسهم.'],
      ['The operator: <b>Add Cash, Startup, Shutdown</b>.', 'والـ operator ليه تلاتة: يحط فلوس، ويشغّل، ويقفل.'],
      ['<b>Step 3, the common part.</b> All three customer cases check the PIN, so it is taken out: <b>Validate PIN</b>.', '<b>الخطوة 3: الجزء المشترك</b>. التلاتة بتوع العميل محتاجين الـ PIN، فطلعناه لوحده.'],
      ['Three dashed arrows, <b>from each base to Validate PIN</b>, each with <b>«include»</b>. Finished.', 'تلات أسهم مقطعة <b>من كل واحد للـ Validate PIN</b>، وعلى كل سهم كلمة include. وكده خلصنا.']];
    return html`<${Steps} ar=${ar} steps=${steps} draw=${i => html`<${Svg} h=${318} label="Use case diagram of the bank ATM">
      <${At} n=${0} i=${i}><rect x="1.5" y="52" width="297" height="216" className="sev9-sys" /><${Tx} x=${8} y=${63} t="ATM" e="start" c="b" /></${At}>
      <${At} n=${2} i=${i}>${CU.map((t, j) => html`<g key=${j}><${Edge} p=${[[150, 39], [CX[j], 79]]} /><${Oval} x=${CX[j]} y=${98} t=${t} /></g>`)}</${At}>
      <${At} n=${1} i=${i}><${Actor} x=${150} y=${1} t="ATM Customer" side=${true} /></${At}>
      <${At} n=${3} i=${i}>${OP.map((t, j) => html`<g key=${j}><${Edge} p=${[[150, 280], [CX[j], 258]]} /><${Oval} x=${CX[j]} y=${242} ry=${17} t=${t} /></g>`)}</${At}>
      <${At} n=${1} i=${i}><${Actor} x=${150} y=${280} t="Operator" side=${true} /></${At}>
      <${At} n=${4} i=${i}><${Oval} x=${150} y=${193} rx=${54} ry=${17} t="Validate PIN" /></${At}>
      <${At} n=${5} i=${i}><${Edge} d=${true} b="open" p=${[[62, 117], [112, 179]]} /><${Edge} d=${true} b="open" p=${[[150, 118], [150, 175]]} /><${Edge} d=${true} b="open" p=${[[238, 117], [188, 179]]} />
        ${[60, 150, 240].map(x => html`<${Tx} key=${x} x=${x} y=${146} t=${INC} c="h s" />`)}</${At}></${Svg}>`} />`;
  }

  /* ── section 6: two activity diagrams, drawn node by node ── */
  const ACT = [
    { h: 279, label: 'Activity diagram of the login page', steps: [
      ['The <b>start</b> is a filled circle. A note can explain it: joined with a dashed line, no arrow.', 'الـ <b>start</b> دايرة مليانة. وممكن note تشرحه، بخط مقطع من غير سهم.'],
      ['First <b>action</b>, a rounded rectangle: the client enters the login name and password.', 'أول <b>action</b> في مستطيل حوافه مدورة: العميل بيكتب الاسم والباسورد.'],
      ['A <b>decision</b> diamond: one flow in, two out. Only <b>one</b> is taken.', 'بعده معين الـ <b>decision</b>: داخله طريق وطالع اتنين، وبنمشي في <b>واحد بس</b>.'],
      ['<b>No:</b> "Invalid login/password", then <b>back</b> to the entry step. The drawing has a <b>loop</b>.', '<b>لو No</b>: رسالة غلط، وبعدها <b>نرجع</b> لخطوة الكتابة. يعني فيه <b>loop</b>.'],
      ['<b>Yes:</b> the client logs in and his settings are displayed.', '<b>لو Yes</b>: العميل يدخل، وإعداداته تظهر.'],
      ['The <b>end</b>: a black circle <b>inside a ring</b>. No arrow leaves it.', 'آخر حاجة الـ <b>end</b>: دايرة سودا <b>جوه حلقة</b>، ومفيش سهم بيطلع منها.']],
      draw: i => html`<g>
        <${At} n=${0} i=${i}><${Start} x=${105} y=${12} /><${Edge} p=${[[174, 12], [114, 12]]} d=${true} /><path d="M174 1h110l14 10v12h-124z" className="sev9-bx" /><${Tx} x=${233} y=${12} t="client is registered" c="r s" /></${At}>
        <${At} n=${1} i=${i}><${Edge} p=${[[105, 19], [105, 34]]} b="open" /><${Round} x=${105} y=${54} w=${156} h=${40} t=${['Client enters login', 'name and password']} /></${At}>
        <${At} n=${2} i=${i}><${Edge} p=${[[105, 74], [105, 90]]} b="open" /><${Dia} x=${105} y=${125} w=${206} h=${70} t=${['Correct login', 'and password?']} /></${At}>
        <${At} n=${3} i=${i}><${Edge} p=${[[208, 125], [250, 125], [250, 94]]} b="open" /><${Tx} x=${226} y=${115} t="No" /><${Round} x=${250} y=${74} w=${98} h=${40} t=${['Invalid login/', 'password']} /><${Edge} p=${[[250, 54], [250, 42], [183, 42]]} b="open" /></${At}>
        <${At} n=${4} i=${i}><${Edge} p=${[[105, 160], [105, 178]]} b="open" /><${Tx} x=${113} y=${167} t="Yes" e="start" /><${Round} x=${105} y=${191} w=${190} t="Client successfully logs in" /><${Edge} p=${[[105, 204], [105, 218]]} b="open" /><${Round} x=${105} y=${231} w=${202} t="Client's settings are displayed" /></${At}>
        <${At} n=${5} i=${i}><${Edge} p=${[[105, 244], [105, 259]]} b="open" /><${End} x=${105} y=${268} /></${At}></g>` },
    { h: 290, label: 'Activity diagram of course registration', steps: [
      ['Start, then the first action: <b>Select Course</b>.', 'البداية، وبعدها أول action: اختار المادة.'],
      ['A <b>decision</b>. The condition is a <b>guard</b> in square brackets. [delete course] ends quickly.', 'بعدها <b>decision</b>. والشرط اسمه <b>guard</b> وبين قوسين مربعين. طريق المسح بيخلص بسرعة.'],
      ['[add course] reaches a thick bar, the <b>fork</b>: one flow in, several out.', 'طريق الإضافة بيوصل لخط تخين، وده الـ <b>fork</b>: داخله واحد وطالع منه كذا واحد.'],
      ['Both checks run <b>at the same time</b>. No condition here: a fork takes <b>all</b> the paths.', 'الاتنين checks شغالين <b>في نفس الوقت</b>. مفيش شرط، لأن الـ fork بيمشي في <b>كله</b>.'],
      ['The <b>join</b> waits for both, then <b>one</b> flow continues.', 'الـ <b>join</b> بيستنى الاتنين، وبعده <b>طريق واحد</b> بيكمل.'],
      ['Second decision, <b>[checks completed]</b>: assign to the course, update the schedule, end.', 'تاني decision، <b>لو الـ checks تمام</b>: يتسجل في المادة، والجدول يتحدث، ونخلص.'],
      ['<b>[checks failed]</b>: resolve the conflicts, end. Every path now reaches an end node.', '<b>لو الـ checks فشلت</b>: نحل التعارض ونخلص. وكده كل طريق وصل لنهاية.']],
      draw: i => html`<g>
        <${At} n=${0} i=${i}><${Start} x=${10} y=${20} /><${Edge} p=${[[17, 20], [36, 20]]} b="open" /><${Round} x=${89} y=${20} w=${106} t="Select Course" /></${At}>
        <${At} n=${1} i=${i}><${Edge} p=${[[142, 20], [160, 20]]} b="open" /><${Dia} x=${172} y=${20} /><${Edge} p=${[[184, 20], [252, 20], [252, 42]]} b="open" /><${Tx} x=${244} y=${9} t="[delete course]" c="s" /><${Round} x=${245} y=${55} w=${104} t="Delete Course" /><${Edge} p=${[[252, 68], [252, 82]]} b="open" /><${End} x=${252} y=${91} /></${At}>
        <${At} n=${2} i=${i}><${Edge} p=${[[172, 32], [172, 71]]} b="open" /><${Tx} x=${164} y=${50} t="[add course]" e="end" c="s" /><${Sync} x=${10} y=${74} w=${190} /></${At}>
        <${At} n=${3} i=${i}><${Edge} p=${[[52, 77], [52, 93]]} b="open" /><${Edge} p=${[[152, 77], [152, 93]]} b="open" /><${Round} x=${52} y=${113} w=${84} h=${40} t=${['Check', 'Schedule']} /><${Round} x=${152} y=${113} w=${104} h=${40} t=${['Check Pre-', 'requisites']} /></${At}>
        <${At} n=${4} i=${i}><${Edge} p=${[[52, 133], [52, 149]]} b="open" /><${Edge} p=${[[152, 133], [152, 149]]} b="open" /><${Sync} x=${10} y=${152} w=${190} /></${At}>
        <${At} n=${5} i=${i}><${Edge} p=${[[152, 155], [152, 170]]} b="open" /><${Dia} x=${152} y=${182} /><${Edge} p=${[[140, 182], [66, 182], [66, 202]]} b="open" /><${Tx} x=${70} y=${171} t="[checks completed]" c="s" /><${Round} x=${74} y=${215} w=${130} t="Assign to Course" /><${Edge} p=${[[74, 228], [74, 242]]} b="open" /><${Round} x=${74} y=${255} w=${130} t="Update Schedule" /><${Edge} p=${[[139, 255], [157, 255]]} b="open" /><${End} x=${166} y=${255} /></${At}>
        <${At} n=${6} i=${i}><${Edge} p=${[[164, 182], [238, 182], [238, 202]]} b="open" /><${Tx} x=${226} y=${171} t="[checks failed]" c="s" /><${Round} x=${230} y=${215} w=${134} t="Resolve Conflicts" /><${Edge} p=${[[238, 228], [238, 246]]} b="open" /><${End} x=${238} y=${255} /></${At}></g>` }];
  function Activity({ ar }) {
    const [k, setK] = useState(0), c = ACT[k];
    return html`<${Steps} key=${k} ar=${ar} steps=${c.steps} top=${html`<${Tabs} items=${['Login (loop)', 'Registration (fork)']} v=${k} set=${setK} />`} draw=${i => html`<${Svg} h=${c.h} label=${c.label}>${c.draw(i)}</${Svg}>`} />`;
  }

  /* ── section 8: the six relationships ── L and R boxes, the line with its heads at the L end (a) and at the R end (b) */
  const REL = [
    { n: 'Association', l: 'Student', r: 'Instructor', steps: [
      ['<b>Association:</b> a solid line between two classes that <b>communicate</b>. An arrow may show the navigation direction.', 'الـ <b>association</b>: خط متصل بين اتنين classes <b>بيتعاملوا مع بعض</b>. وممكن سهم يوضح الاتجاه.'],
      ['1..* stands at <b>Instructor</b>, so it counts instructors: <b>one student, 1 or more instructors</b>.', 'الرقم <bdi dir="ltr">1..*</bdi> جنب الـ <b>Instructor</b>، يبقى بيعد الـ instructors: <b>طالب واحد ليه instructor أو أكتر</b>.'],
      ['The other end counts students: <b>one instructor, 1 or more students</b>.', 'والطرف التاني بيعد الطلبة: <b>instructor واحد ليه طالب أو أكتر</b>.']],
      m: i => [i > 1 ? '1..*' : '', i > 0 ? '1..*' : ''] },
    { n: 'Aggregation', l: 'Car', r: 'Wheel', a: 'dia', del: [0, 1], steps: [
      ['<b>Aggregation:</b> an object of one class "owns" an object of another. Solid line, <b>empty diamond</b>.', 'الـ <b>aggregation</b>: object "عنده" object تاني. خط متصل و<b>معين فاضي</b>.'],
      ['The diamond is at the <b>whole</b> (Car), never at the part (Wheel).', 'المعين عند <b>الكل</b> (Car)، وعمره ما يبقى عند الجزء (Wheel).'],
      ['Delete the car: the wheel <b>still exists</b>. The child can exist independently of the parent.', 'امسح العربية: العجلة <b>لسه موجودة</b>. يعني الـ child يعيش من غير الـ parent.']] },
    { n: 'Composition', l: 'Person', r: 'Head', a: 'black', del: [1, 1], steps: [
      ['<b>Composition:</b> also a whole and its part, but stronger. Solid line, <b>filled diamond</b>.', 'الـ <b>composition</b>: برضه كل وجزء بس أقوى. خط متصل و<b>معين مليان</b>.'],
      ['Again the diamond is at the <b>whole</b> (Person).', 'والمعين برضه عند <b>الكل</b> (Person).'],
      ['Delete the whole: the part goes <b>with it</b>. The child cannot exist without the parent.', 'امسح الكل: الجزء بيروح <b>معاه</b>. الـ child ميعيش من غير الـ parent.']] },
    { n: 'Generalization', l: 'Student', r: 'Person', b: 'tri', steps: [
      ['<b>Generalization</b> is inheritance: a Student <b>is a</b> Person.', 'الـ <b>generalization</b> هي الـ inheritance: الـ Student <b>هو</b> Person.'],
      ['Solid line, <b>empty triangle at the parent</b>. The child points to the parent.', 'خط متصل و<b>مثلث فاضي عند الـ parent</b>. والـ child هو اللي بيشاور.'],
      ['No parents: <b>root</b>. No children: <b>leaf</b>. One parent: <b>single</b> inheritance. More: <b>multiple</b>.', 'اللي ملوش parents اسمه <b>root</b>، واللي ملوش children اسمه <b>leaf</b>. و parent واحد يبقى <b>single</b>، وأكتر يبقى <b>multiple</b>.']] },
    { n: 'Dependency', l: ['Accounting', 'System'], r: 'Receipt', b: 'open', d: true, steps: [
      ['<b>Dependency:</b> one class <b>uses</b> another. The Accounting System uses a Receipt.', 'الـ <b>dependency</b>: الـ class <b>بيستخدم</b> class تاني. الـ Accounting System بيستخدم Receipt.'],
      ['<b>Dashed</b> line, open arrow at the class that is <b>used</b>.', 'خط <b>مقطع</b>، والسهم المفتوح عند اللي <b>بيتستخدم</b>.'],
      ['‡ Older slides draw it solid, supplier to client. Correct: <b>dashed, client to supplier</b>.', 'علامة ‡: السلايدز القديمة راسماه متصل وبالعكس. الصح <b>مقطع ومن اللي بيستخدم للي بيتستخدم</b>.']] },
    { n: 'Realization', l: ['Printer', 'Setup'], r: 'Printer', b: 'tri', d: true, steps: [
      ['<b>Realization</b> (older slides): one class <b>implements</b> what another one defines.', 'الـ <b>realization</b> (سلايدز قديمة): class <b>بينفذ</b> اللي class تاني معرّفه.'],
      ['<b>Dashed</b> line, <b>empty triangle</b> at the interface or class that is implemented.', 'خط <b>مقطع</b>، و<b>مثلث فاضي</b> عند اللي بيتنفذ.'],
      ['Compare: generalization has the same triangle with a <b>solid</b> line; dependency is dashed with an <b>open arrow</b>.', 'قارن: الـ generalization نفس المثلث بس الخط <b>متصل</b>. والـ dependency مقطع بس <b>بسهم مفتوح</b>.']] }];
  // one relationship: two boxes and the line; del = the whole was deleted
  const RelDraw = ({ c, i }) => { const gone = i > 1 && c.del, y = 44, m = c.m ? c.m(i) : ['', ''], Bx = (x, t) => html`<g><rect x=${x} y=${y - 23} width="96" height="46" className="sev9-bx" /><${Tx} x=${x + 48} y=${y} t=${t} c="b" /></g>`;
    return html`<g><g className=${gone ? 'sev9-gone' : ''}>${Bx(3, c.l)}</g><g className=${gone && c.del[0] ? 'sev9-gone' : ''}>${Bx(201, c.r)}</g>
      <g className=${gone ? 'sev9-gone' : i < 2 ? 'sev9-now' : ''}><${Edge} p=${[[99, y], [201, y]]} a=${c.a} b=${c.b} d=${c.d} /></g>
      ${gone && html`<path d=${`M36 ${y - 18}l30 36m0 -36l-30 36`} className="sev9-x" />`}
      ${m[0] && html`<${Tx} x=${105} y=${y - 13} t=${m[0]} e="start" c="n" />`}${m[1] && html`<${Tx} x=${195} y=${y - 13} t=${m[1]} e="end" c="n" />`}
      ${i === 1 && c.del && html`<g><${Tx} x=${51} y=${y + 34} t="whole" c="r" /><${Tx} x=${249} y=${y + 34} t="part" c="r" /></g>`}${gone && html`<${Tx} x=${249} y=${y + 34} t=${c.del[0] ? 'gone too' : 'still here'} c="b" />`}
      ${c.b && i > 0 && html`<g><${Tx} x=${51} y=${y + 34} t=${c.n === 'Generalization' ? 'child' : c.n === 'Dependency' ? 'client (uses)' : 'implements'} c="r" /><${Tx} x=${249} y=${y + 34} t=${c.n === 'Generalization' ? 'parent' : c.n === 'Dependency' ? 'supplier' : 'defines'} c="r" /></g>`}</g>`; };
  function Relations({ ar }) {
    const [k, setK] = useState(0), c = REL[k];
    return html`<${Steps} key=${k} ar=${ar} steps=${c.steps} ms=${4600} top=${html`<${Tabs} cols=${2} items=${REL.map(r => r.n)} v=${k} set=${setK} />`} draw=${i => html`<${Svg} h=${88} label=${c.n + ': ' + [].concat(c.l).join(' ') + ' and ' + [].concat(c.r).join(' ')}><${RelDraw} c=${c} i=${i} /></${Svg}>`} />`;
  }
  window.SE9.REL = REL;

  /* ── section 9: the researchers class diagram ── */
  function Research({ ar }) {
    const steps = [
      ['Nouns with their own data become <b>classes</b>: Institution, Researcher, Research Interests.', 'الأسماء اللي ليها بيانات تبقى <b>classes</b>: الجامعة والباحث والاهتمامات.'],
      ['Their details become <b>attributes</b>. The slash marks a <b>derived</b> one: it is computed from the date ‡. Write one per line.', 'تفاصيلهم تبقى <b>attributes</b>. وعلامة الـ slash معناها <b>derived</b>: بيتحسب من التاريخ ‡. واكتب كل واحد في سطر.'],
      ['"The system should produce / change ..." becomes <b>operations</b>.', 'كلام زي "السيستم يطلّع أو يغيّر" يبقى <b>operations</b>.'],
      ['"Associated with <b>one</b> institution": 1 at Institution. One institution has 1..* researchers.', 'كل باحث في <b>جامعة واحدة</b>: يبقى 1 عند الـ Institution. والجامعة فيها باحث أو أكتر.'],
      ['"<b>Up to five</b> interests": 1..5 at Research Interests. An interest has 1..* researchers.', 'كلمة <b>لحد خمسة</b>: يبقى <bdi dir="ltr">1..5</bdi> عند الاهتمامات. والاهتمام ليه باحث أو أكتر.'],
      ['‡ The system also lists interests with <b>no</b> researchers, so 0..* there would fit the text better than the slide\'s 1..*.', 'ملحوظة ‡: السيستم بيطلّع اهتمامات <b>ملهاش باحثين</b>، فالأدق هناك <bdi dir="ltr">0..*</bdi> بدل <bdi dir="ltr">1..*</bdi> بتاعة السلايد.']];
    return html`<${Steps} ar=${ar} steps=${steps} ms=${5000} draw=${i => { const at = i > 0, op = i > 1, C = [['Institution', ['Name, Location, Enrollment'], ['Number of researchers()']], ['Researcher', ['Name, Title, Position,', 'Date Curr. Position, /Years Curr. Inst.'], ['Produce contact info()']], ['Research Interests', ['Description, Top researcher'], ['Find no assoc. researcher()', 'Change researcher ranking()']]], Y = [1, 108, 231];
      return html`<${Svg} h=${320} label="Class diagram: Institution, Researcher, Research Interests">
        ${C.map(([t, a, o], j) => html`<g key=${j} className=${i === 0 ? 'sev9-now' : ''}><${ClassBox} x=${j === 1 ? 2 : 32} y=${Y[j]} w=${j === 1 ? 296 : 236} t=${t} at=${at ? a : null} op=${op ? o : null} /></g>`)}
        <${At} n=${3} i=${i}><${Edge} p=${[[150, 72], [150, 108]]} /><${Tx} x=${143} y=${80} t="1" e="end" c="n" /><${Tx} x=${143} y=${98} t="1..*" e="end" c="n" /><${Tx} x=${158} y=${89} t="associated" e="start" c="r" /></${At}>
        <${At} n=${4} i=${i}><${Edge} p=${[[150, 195], [150, 231]]} />${i < 5 && html`<${Tx} x=${143} y=${203} t="1..*" e="end" c="n" />`}<${Tx} x=${143} y=${221} t="1..5" e="end" c="n" /><${Tx} x=${158} y=${212} t="has" e="start" c="r" /></${At}>
        <${At} n=${5} i=${i}><${Tx} x=${143} y=${203} t="0..* ‡" e="end" c="n" /></${At}></${Svg}>`; }} />`;
  }

  /* ── section 11: the ATM withdrawal, one alt frame per tab ──
     rows: [from, to, text, kind] with kind s = solid (filled head), r = dashed (open head); ['if' | 'else', guard]; 'end' closes the frame */
  const LL = ['Customer', 'ATM', 'Server', 'Account'];
  const SEQ = [
    { n: 'Card', k: 3, rows: [[0, 1, 'Insert Card', 's'], [1, 2, 'Verify Card', 's'], ['if', '[if card is valid]'], [2, 1, 'Card OK', 'r'], [1, 0, 'Request PIN', 's'], ['else', '[else]'], [2, 1, 'Card Invalid', 'r'], [1, 0, 'Eject Card', 's']], steps: [
      [2, 'The customer inserts the card and the ATM asks the bank server. <b>Time goes down</b>: what is lower happens later.', 'العميل يدخّل الكارت، والـ ATM تسأل السيرفر. <b>الزمن نازل لتحت</b>: اللي تحت بيحصل بعدين.'],
      [5, 'An <b>alt</b> frame. Upper part: if the card is valid, the server answers and the ATM asks for the PIN.', 'إطار <b>alt</b>. الجزء الأول: لو الكارت سليم السيرفر يرد، والـ ATM تطلب الـ PIN.'],
      [8, 'Below the dashed line: <b>[else]</b>. Only <b>one</b> of the two parts runs. After "Eject Card" the interaction should stop ‡.', 'تحت الخط المقطع: <b>[else]</b>. وجزء <b>واحد بس</b> بيتنفذ. وبعد خروج الكارت المفروض نقف ‡.']] },
    { n: 'PIN', k: 3, rows: [[0, 1, 'PIN Entered', 'r'], [1, 2, 'Verify PIN', 's'], ['if', '[if PIN is valid]'], [2, 1, 'PIN OK', 'r'], [1, 0, 'Request Amount', 's'], ['else', '[else]'], [2, 1, 'PIN Invalid', 'r'], [1, 0, 'Eject Card', 's']], steps: [
      [2, 'The PIN is the <b>answer</b> to "Request PIN", so the slide draws it <b>dashed</b>. The ATM asks the server again.', 'الـ PIN <b>رد</b> على طلب الـ ATM، عشان كده السلايد راسمه <b>مقطع</b>. وبعدها الـ ATM تسأل السيرفر تاني.'],
      [5, 'Valid PIN: the ATM asks for the amount.', 'لو الـ PIN صح: الـ ATM تطلب المبلغ.'],
      [8, 'Else: the PIN is invalid and the card is ejected.', 'لو غلط: الـ PIN مرفوض والكارت يخرج.']] },
    { n: 'Funds', k: 4, rows: [[0, 1, 'Amount Entered', 'r'], [1, 2, 'Start Transaction', 's'], [2, 3, 'Sufficient Funds?', 's'], ['if', '[if funds are sufficient]'], [3, 2, 'Funds OK', 'r'], [2, 3, 'Withdraw Amount', 's'], [3, 2, 'Withdraw Successful', 'r'], [2, 1, 'Transaction Successful', 'r'], [1, 0, 'Dispense Cash', 's'], ['else', '[else]'], [3, 2, 'Insufficient Funds', 'r'], [2, 1, 'Transaction Unsuccessful', 'r']], steps: [
      [3, 'Now a fourth object works: the <b>Bank Account</b>. The server asks it about the funds.', 'دلوقتي دخل object رابع: الـ <b>Bank Account</b>. والسيرفر بيسأله على الرصيد.'],
      [6, 'Enough money: the server withdraws the amount from the account.', 'الرصيد كفاية: السيرفر يسحب المبلغ من الحساب.'],
      [9, 'The answers travel <b>back</b> (dashed) and the ATM dispenses the cash.', 'الردود <b>راجعة</b> بخط مقطع، والـ ATM تطلّع الفلوس.'],
      [12, '<b>[else]</b>: insufficient funds, and the transaction is unsuccessful.', 'جزء الـ <b>[else]</b>: الرصيد مش كفاية، والعملية فشلت.']] }];
  function SeqDraw({ c, i }) {
    const X = c.X || (c.k === 3 ? [38, 150, 262] : [36, 112, 188, 264]), W = c.bw || (c.k === 3 ? [74, 74, 74] : [70, 70, 70, 70]), NM = c.names || LL, rh = c.k === 3 ? 27 : 22.5, top = 28, vis = c.steps[i][0], prev = i ? c.steps[i - 1][0] : 0; let y = top + 2;
    const at = c.rows.map(r => { y += r.length === 2 ? 21 : rh; return y; }), H = y + 14, f = c.rows.findIndex(r => r[0] === 'if'), e = c.rows.findIndex(r => r[0] === 'else'), used = [0, 1, 2, 3].slice(0, c.k).map(l => { const ys = c.rows.map((r, j) => r.length > 2 && j < vis && (r[0] === l || r[1] === l) ? at[j] : null).filter(v => v != null); return ys.length ? [Math.min(...ys), Math.max(...ys)] : null; });
    const fTop = f >= 0 ? at[f] - 15 : 0;
    return html`<${Svg} h=${Math.round(H)} label=${(c.names ? 'Sequence diagram: ' : 'Sequence diagram of the ATM withdrawal: ') + c.n}>
      ${X.map((x, l) => html`<g key=${l}><path d=${`M${x} 24V${H}`} className="sev9-ln l" /><rect x=${x - W[l] / 2} y="1.5" width=${W[l]} height="23" className="sev9-bx" /><${Tx} x=${x} y=${13} t=${NM[l]} u=${true} c="s" />${used[l] && html`<rect x=${x - 4} y=${used[l][0] - 3} width="8" height=${used[l][1] - used[l][0] + 8} className="sev9-bx" />`}</g>`)}
      ${f >= 0 && vis > f && html`<g><rect x="1.5" y=${fTop} width="297" height=${(vis > e ? H - 3 : at[e] - 15) - fTop} className="sev9-sys" /><path d=${`M1.5 ${fTop}h38v11l-7 7h-31z`} className="sev9-bx" /><${Tx} x=${18} y=${fTop + 8} t="alt" c="b" /></g>`}
      ${e >= 0 && vis > e && html`<path d=${`M1.5 ${at[e] - 15}h297`} className="sev9-ln d" />`}
      ${c.rows.slice(0, vis).map((r, j) => { const yy = at[j]; if (r.length === 2) return html`<${Tx} key=${j} x=${r[0] === 'if' ? 46 : 8} y=${yy - 6} t=${r[1]} e="start" c="h r" />`;
        const s = r[0] < r[1] ? 1 : -1, a = X[r[0]] + 5 * s, b = X[r[1]] - 5 * s, w = r[2].length * 7.2, m = Math.min(298 - w / 2, Math.max(2 + w / 2, (a + b) / 2));
        return html`<g key=${j} className=${j >= prev ? 'sev9-now' : ''}><${Tx} x=${m} y=${yy - 10.5} t=${r[2]} c="h s" /><${Edge} p=${[[a, yy], [b, yy]]} d=${r[3] === 'r'} b=${r[3] === 'r' ? 'open' : 'full'} /></g>`; })}</${Svg}>`;
  }
  window.SE9.SeqDraw = SeqDraw;
  function AtmSeq({ ar }) {
    const [k, setK] = useState(0), c = SEQ[k];
    return html`<${Steps} key=${k} ar=${ar} ms=${5200} steps=${c.steps.map(s => [s[1], s[2]])} top=${html`<${Tabs} items=${['1. Card', '2. PIN', '3. Funds']} v=${k} set=${setK} />`} draw=${i => html`<${SeqDraw} c=${c} i=${i} />`} />`;
  }

  /* ── section 12: the car agency state machine ── */
  function CarState({ ar }) {
    const steps = [
      ['One object: <b>a car</b>. Filled circle = start. The event "Enter car" brings it to the first state.', 'عندنا object واحد: <b>عربية</b>. الدايرة المليانة هي البداية، والـ event بيوديها لأول state.'],
      ['An arrow is a <b>transition</b> with its <b>event</b> on it: review the paper, investigate the car.', 'السهم اسمه <b>transition</b> وعليه الـ <b>event</b>: نراجع الورق، وبعدين نفحص العربية.'],
      ['A <b>guard</b> in square brackets: the repair takes one day, so the car is <b>queued</b>.', 'الشرط بين قوسين مربعين اسمه <b>guard</b>: التصليح يوم واحد، يبقى العربية تدخل الـ <b>queue</b>.'],
      ['More than one day: it is <b>stored in the garage</b>, and moves to the queue when its repair day is today.', 'أكتر من يوم: تتحط في الـ <b>garage</b>، وتروح الـ queue لما ييجي يوم تصليحها.'],
      ['Repair, then the <b>customer review</b>.', 'تتصلح، وبعدها <b>العميل يراجعها</b>.'],
      ['<b>Not satisfied:</b> back to Queued. This is the loop of the diagram.', '<b>مش راضي</b>: ترجع الـ queue تاني. وده الـ loop اللي في الرسمة.'],
      ['<b>Satisfied:</b> Released, then the end: a circle in a ring.', '<b>راضي</b>: العربية تخرج، وبعدها النهاية: دايرة جوه حلقة.']];
    return html`<${Steps} ar=${ar} steps=${steps} ms=${4600} draw=${i => html`<${Svg} h=${276} label="State machine diagram of a car in the agency">
      <${At} n=${0} i=${i}><${Start} x=${64} y=${9} /><${Edge} p=${[[64, 16], [64, 41]]} b="open" /><${Tx} x=${72} y=${27} t="Enter car" e="start" c="s" /><${Round} x=${64} y=${54} w=${76} t="Entered" /></${At}>
      <${At} n=${1} i=${i}><${Edge} p=${[[64, 67], [64, 99]]} b="open" /><${Tx} x=${72} y=${81} t="Review paper" e="start" c="s" /><${Round} x=${64} y=${112} w=${84} t="Reviewed" /><${Edge} p=${[[64, 125], [64, 157]]} b="open" /><${Tx} x=${72} y=${139} t="investigate car" e="start" c="s" /><${Round} x=${64} y=${178} w=${106} h=${42} t=${['Car', 'investigated']} /></${At}>
      <${At} n=${2} i=${i}><${Edge} p=${[[117, 188], [170, 188]]} b="open" /><${Tx} x=${121} y=${212} t=${['[num_of_days', '= 1]']} e="start" c="s h" /><${Round} x=${205} y=${182} w=${70} t="Queued" /></${At}>
      <${At} n=${3} i=${i}><${Edge} p=${[[64, 199], [64, 243]]} b="open" /><${Tx} x=${72} y=${236} t="[num_of_days > 1]" e="start" c="s" /><${Round} x=${64} y=${257} w=${124} t="Stored in Garage" /><${Edge} p=${[[126, 257], [225, 257], [225, 195]]} b="open" /><${Tx} x=${178} y=${267} t="[repair = 1 day]" c="s h" /></${At}>
      <${At} n=${4} i=${i}><${Edge} p=${[[205, 169], [205, 142]]} b="open" /><${Tx} x=${198} y=${156} t="Repair" e="end" c="s" /><${Round} x=${205} y=${129} w=${78} t="Repaired" /><${Edge} p=${[[205, 116], [205, 91]]} b="open" /><${Tx} x=${198} y=${104} t="Review" e="end" c="s" /><${Round} x=${205} y=${71} w=${84} h=${40} t=${['Customer', 'Review']} /></${At}>
      <${At} n=${5} i=${i}><${Edge} p=${[[247, 71], [292, 71], [292, 182], [240, 182]]} b="open" /><${Tx} x=${289} y=${104} t="not satisfied" e="end" c="s h" /></${At}>
      <${At} n=${6} i=${i}><${Edge} p=${[[205, 51], [205, 27]]} b="open" /><${Tx} x=${212} y=${39} t="satisfied" e="start" c="s" /><${Round} x=${205} y=${14} w=${78} t="Released" /><${Edge} p=${[[244, 14], [270, 14]]} b="open" /><${End} x=${280} y=${14} /></${At}></${Svg}>`} />`;
  }

  /* ── section 12: the hotel reservation, three reservations and two rooms ── d = change of the room count; need 1 = a free room, 0 = none */
  const HOTEL = {
    Null: [['room request', 'none', 'Requested', 0]],
    Requested: [['room available', 'decrement room count', 'Confirmed', -1, 1], ['no room', 'put on list', 'On waiting list', 0, 0]],
    'On waiting list': [['room available', 'decrement room count', 'Confirmed', -1, 1], ['customer gives up', 'remove from list', 'Canceled', 0]],
    Confirmed: [['customer moves in', 'none', 'Used', 0], ['customer cancels', 'increment room count', 'Canceled', 1]],
    Used: [['customer pays', 'increment room count', 'Archived', 1]], Canceled: [], Archived: [] };
  const HP = { Null: [30, 16, 52], Requested: [134, 16, 88], 'On waiting list': [246, 16, 106], Confirmed: [134, 72, 88], Canceled: [252, 72, 78], Used: [134, 128, 60], Archived: [252, 128, 78] };
  const HE = [['Null', 'Requested', [[56, 16], [90, 16]]], ['Requested', 'Confirmed', [[134, 29], [134, 59]]], ['Requested', 'On waiting list', [[178, 16], [193, 16]]], ['On waiting list', 'Confirmed', [[214, 29], [170, 59]]], ['On waiting list', 'Canceled', [[252, 29], [252, 59]]], ['Confirmed', 'Canceled', [[178, 72], [213, 72]]], ['Confirmed', 'Used', [[134, 85], [134, 115]]], ['Used', 'Archived', [[164, 128], [213, 128]]]];
  window.SE9.HOTEL = HOTEL;
  function Hotel({ ar }) {
    const init = { s: ['Null', 'Null', 'Null'], f: [null, null, null], rooms: 2, msg: null }, [g, setG] = useState(init), [r, setR] = useState(0), st = g.s[r], evs = HOTEL[st];
    const fire = e => setG(o => { const s = o.s.slice(), f = o.f.slice(); f[r] = s[r]; s[r] = e[2]; return { s, f, rooms: o.rooms + e[3], msg: [r, e] }; });
    const L = x => `<bdi dir="ltr">${x}</bdi>`, m = g.msg, nm = 'ABC';
    const cap = m ? [`<b>${nm[m[0]]}: ${m[1][0]} / ${m[1][1]}.</b> New state: ${m[1][2]}. The room count ${m[1][3] ? (m[1][3] < 0 ? 'goes down by 1' : 'goes up by 1') : 'stays the same'}: <b>${g.rooms}</b>.`, `الحجز ${nm[m[0]]}: ${L(m[1][0] + ' / ' + m[1][1])}. عدد الأوض ${m[1][3] ? (m[1][3] < 0 ? 'نقص 1' : 'زاد 1') : 'زي ما هو'}، وبقى <b>${g.rooms}</b>.`]
      : ['Two free rooms, three reservations (our numbers). Pick A, B or C and fire its events. Each arrow is <b>event / action</b>.', 'أوضتين فاضيين وتلات حجوزات (الأرقام من عندنا). اختار A أو B أو C ودوس على الـ events. وكل سهم عليه <b>event</b> ومعاه <b>action</b>.'];
    return html`<${Frame} ar=${ar} s=${cap} bar=${html`<div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => { setG(init); setR(0); }}>↻ Restart</button></div>`}>
      <${Tabs} items=${[0, 1, 2].map(j => 'Reservation ' + nm[j])} v=${r} set=${setR} />
      <${Svg} h=${144} label="State diagram of a hotel reservation">
        ${HE.map(([a, b, p]) => html`<g key=${a + b} className=${g.f[r] === a && st === b ? 'sev9-now' : ''}><${Edge} p=${p} b="open" /></g>`)}
        ${Object.keys(HP).map(k => html`<g key=${k} className=${k === st ? 'sev9-now' : ''}><${Round} x=${HP[k][0]} y=${HP[k][1]} w=${HP[k][2]} t=${k} /></g>`)}
        <${Tx} x=${38} y=${70} t=${['Free', 'rooms']} c="r" /><text x="38" y="124" textAnchor="middle" className="n" style=${{ fontSize: '32px' }}>${g.rooms}</text></${Svg}>
      <div className="sev9-tabs" style=${{ gridTemplateColumns: '1fr 1fr', margin: '9px 0 0', minHeight: '38px' }}>${evs.length ? evs.map(e => html`<button key=${e[0]} disabled=${e[4] != null && (e[4] ? g.rooms < 1 : g.rooms > 0)} onClick=${() => fire(e)}>${e[0]}</button>`) : html`<button disabled=${true} style=${{ gridColumn: '1 / -1' }}>${st}: no more events</button>`}</div></${Frame}>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'se-9-map': UmlMap, 'se-9-incext': IncExt, 'se-9-atmuse': AtmUse, 'se-9-activity': Activity, 'se-9-rel': Relations, 'se-9-research': Research, 'se-9-atmseq': AtmSeq, 'se-9-car': CarState, 'se-9-hotel': Hotel });
})();

/* ── part L10 ── */
// Software Engineering visuals, Lecture 10 (project scheduling): the MIS network forwards, its paths, its network backwards with the slack, the Gantt chart with a day line,
// the exercise A to L as network, table and chart, the slip of H, E and K, both homeworks, and the links of Microsoft Project.
// Only the task tables are typed (duration and predecessors, from the lecture). Every ES, EF, LS, LF, slack, path and bar is computed by solve(). The book uses the same kit as window.SE10.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar } = window.FIGKIT;
  const CSS = `
.sev10-dr{ direction:ltr; } .sev10-dr svg{ display:block; width:100%; height:auto; max-width:420px; margin:0 auto; font-family:var(--body); }
.sev10-dr text{ fill:var(--ink); font-size:14px; font-weight:600; } .sev10-dr text.n{ font-family:var(--mono); font-weight:600; } .sev10-dr text.d{ font-family:var(--mono); font-weight:800; } .sev10-dr text.mu{ fill:var(--graphite); font-weight:500; } .sev10-dr text.sl{ fill:var(--ok); font-weight:800; font-family:var(--mono); } .sev10-dr text.z{ fill:var(--fig-k, var(--ink)); font-weight:800; font-family:var(--mono); }
.sev10-bx{ fill:var(--paper); stroke:var(--graphite); stroke-width:1.5; } .sev10-bx.crit{ stroke:var(--fig-k, var(--ink)); stroke-width:3; } .sev10-bx.now{ stroke:var(--ink); stroke-width:3; stroke-dasharray:5 3; } .sev10-bx.dim{ opacity:.45; }
.sev10-ln{ fill:none; stroke:var(--graphite); stroke-width:1.5; } .sev10-ln.crit{ stroke:var(--fig-k, var(--ink)); stroke-width:3.2; } .sev10-hd{ fill:var(--graphite); } .sev10-hd.crit{ fill:var(--fig-k, var(--ink)); }
.sev10-gl{ stroke:var(--line); stroke-width:1; } .sev10-bar{ fill:var(--graphite); } .sev10-bar.crit{ fill:var(--fig-s, var(--ink)); } .sev10-bar.dim{ opacity:.3; } .sev10-sk{ fill:none; stroke:var(--graphite); stroke-width:1.3; stroke-dasharray:3 3; } .sev10-day{ stroke:var(--pen, var(--ink)); stroke-width:2.2; }
.sev10-tap{ cursor:pointer; } .sev10-tap:focus-visible{ outline:2px solid var(--ink); outline-offset:2px; }
.sev10-ch{ display:grid; gap:6px; margin:0 0 10px; direction:ltr; } .sev10-ch button{ min-width:0; min-height:36px; padding:3px 4px; font:700 .84rem/1.15 var(--body); border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.sev10-ch button[aria-pressed="true"]{ background:var(--fig-s, var(--ink)); border-color:transparent; color:#fff; }
.sev10-tb{ width:100%; border-collapse:collapse; direction:ltr; font:600 12.5px/1.2 var(--mono); color:var(--ink); background:var(--paper); } .sev10-tb th, .sev10-tb td{ border:1px solid var(--line); padding:3px 2px; text-align:center; } .sev10-tb th{ font:700 12px/1.2 var(--body); color:var(--graphite); }
.sev10-tb tbody tr{ cursor:pointer; } .sev10-tb tr.crit td{ color:var(--fig-k, var(--ink)); font-weight:800; } .sev10-tb tr.now td{ box-shadow:inset 0 2px 0 var(--ink), inset 0 -2px 0 var(--ink); }
.sev10-rg{ display:grid; grid-template-columns:auto minmax(0,1fr) auto; gap:8px; align-items:center; margin-top:8px; direction:ltr; font:700 .86rem/1.2 var(--body); color:var(--ink); } .sev10-rg input{ width:100%; margin:0; min-height:28px; accent-color:var(--fig-s, var(--ink)); }
.sev10-sp{ display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:6px; margin-top:8px; direction:ltr; } .sev10-sp > div{ display:grid; grid-template-columns:30px 1fr 30px; align-items:center; text-align:center; border:1.5px solid var(--line); border-radius:8px; background:var(--paper); font:700 .82rem/1.1 var(--body); color:var(--ink); } .sev10-sp button{ height:34px; padding:0; border:0; background:none; font:800 1.1rem/1 var(--body); color:var(--ink); cursor:pointer; } .sev10-sp button:disabled{ opacity:.3; }
.sev10-pt{ display:grid; gap:4px; direction:ltr; margin:0 0 9px; } .sev10-pt > b{ font:700 .84rem/1.2 var(--body); color:var(--ink); } .sev10-pt > b.crit{ color:var(--fig-k, var(--ink)); }
.sev10-seg{ display:flex; height:30px; } .sev10-seg span{ display:grid; place-items:center; min-width:0; border:1.5px solid var(--graphite); border-left-width:0; background:var(--paper); font:700 12.5px/1 var(--mono); color:var(--ink); } .sev10-seg span:first-child{ border-left-width:1.5px; } .sev10-seg.crit span{ border-color:var(--fig-k, var(--ink)); border-top-width:3px; border-bottom-width:3px; }
`;
  if (!document.getElementById('sev10-css')) { const s = document.createElement('style'); s.id = 'sev10-css'; s.textContent = CSS; document.head.appendChild(s); }

  /* ── the solver ── */
  // tasks: [id, duration, [predecessors]]. over = { id: new duration }
  function solve(tasks, over = {}) {
    const by = {}, S = {}; tasks.forEach(([id, d, p]) => { by[id] = { id, d: over[id] == null ? d : over[id], p }; S[id] = []; });
    tasks.forEach(([id, , p]) => p.forEach(q => S[q].push(id)));
    const order = [], left = tasks.map(t => t[0]);
    while (left.length) { const i = left.findIndex(id => by[id].p.every(q => order.includes(q))); if (i < 0) throw new Error('cycle'); order.push(left.splice(i, 1)[0]); }
    order.forEach(id => { const t = by[id]; t.es = Math.max(0, ...t.p.map(q => by[q].ef)); t.ef = t.es + t.d; t.s = S[id]; });
    const total = Math.max(...order.map(id => by[id].ef));
    [...order].reverse().forEach(id => { const t = by[id]; t.lf = Math.min(total, ...t.s.map(q => by[q].ls)); t.ls = t.lf - t.d; t.sl = t.ls - t.es; t.crit = t.sl === 0; });
    const paths = [], walk = (id, a, n) => { const b = [...a, id], m = n + by[id].d; by[id].s.length ? by[id].s.forEach(q => walk(q, b, m)) : paths.push({ ids: b, len: m }); };
    order.filter(id => !by[id].p.length).forEach(id => walk(id, [], 0)); paths.sort((a, b) => b.len - a.len);
    return { by, order, total, paths, crit: paths.filter(p => p.len === total).map(p => p.ids) };
  }

  /* ── the lecture's four projects ── pos = [centre x, row], route = the few arrows that need their own way (g gives the row geometry) */
  const DATA = {
    mis: {
      unit: ['days', 'يوم'], w: 306, bw: 94, fin: [101, 4],
      t: [['Spec', 15, []], ['DDB', 45, ['Spec']], ['DGUI', 30, ['Spec']], ['CDB', 105, ['DDB']], ['CGUI', 45, ['DGUI']], ['Int', 120, ['CDB', 'CGUI']], ['Man', 60, ['Spec']]],
      nm: { Spec: 'Spec', DDB: 'Design DB', DGUI: 'Design GUI', CDB: 'Code DB', CGUI: 'Code GUI', Int: 'Integrate', Man: 'Manual' },
      full: { Spec: 'Specification', DDB: 'Design database', DGUI: 'Design GUI part', CDB: 'Code database', CGUI: 'Code GUI part', Int: 'Integrate and test', Man: 'Write user manual' },
      pos: { Spec: [152, 0], DDB: [50, 1], DGUI: [152, 1], Man: [256, 1], CDB: [50, 2], CGUI: [152, 2], Int: [101, 3] },
      route: { 'Man>Fin': g => [[256, g.bot(1)], [256, g.finY], [g.finR, g.finY]] }, ticks: [0, 60, 165, 285], grid: [0, 15, 45, 60, 75, 90, 165, 285], lab: 80
    },
    al: {
      unit: ['days', 'يوم'], w: 282, bw: 60,
      t: [['A', 2, []], ['B', 3, ['A']], ['C', 4, ['B']], ['D', 4, ['C', 'F']], ['E', 3, []], ['F', 4, ['E']], ['G', 4, ['F']], ['H', 6, ['F']], ['I', 5, ['F']], ['J', 4, ['G']], ['K', 2, ['D', 'G', 'H', 'I', 'J']], ['L', 3, ['K']]],
      pos: { A: [33, 0], B: [33, 1], C: [33, 2], D: [33, 3], E: [181, 0], F: [181, 1], G: [113, 2], H: [181, 2], I: [249, 2], J: [113, 3], K: [113, 4], L: [113, 5] },
      hide: ['G>K'], route: { 'F>D': g => [[181, g.bot(1)], [181, g.top(2) - g.gap / 2], [73, g.top(2) - g.gap / 2], [73, g.top(3) - g.gap / 2], [33, g.top(3) - g.gap / 2], [33, g.top(3)]] }, step: 5, lab: 20
    },
    hw1: {
      unit: ['months', 'شهر'], w: 306, bw: 56, fin: [122, 4],
      t: [['T1', 1, []], ['T2', 2, ['T1']], ['T3', 2, ['T2']], ['T4', 5, ['T2']], ['T5', 3, ['T2']], ['T6', 1, ['T2']], ['T7', 6, ['T3', 'T4', 'T5', 'T6']], ['T8', 3, []]],
      full: { T1: 'T1 Requirements', T2: 'T2 Design', T3: 'T3 Code actuator', T4: 'T4 Code sensor', T5: 'T5 Code user interface', T6: 'T6 Code control', T7: 'T7 Integrate and test', T8: 'T8 User manual' },
      pos: { T1: [122, 0], T2: [122, 1], T3: [31, 2], T4: [92, 2], T5: [153, 2], T6: [214, 2], T7: [122, 3], T8: [275, 0] },
      route: { 'T8>Fin': g => [[275, g.bot(0)], [275, g.finY], [g.finR, g.finY]] }, step: 2, lab: 26
    },
    hw2: {
      unit: ['weeks', 'أسبوع'], w: 280, bw: 60,
      t: [['1', 4, []], ['2', 4, []], ['3', 2, ['1']], ['4', 4, ['1']], ['5', 3, ['2']], ['6', 2, ['5']], ['7', 8, ['3', '4', '6']], ['8', 12, ['3', '4', '6']], ['9', 18, ['3', '4', '6']], ['10', 10, ['6']], ['11', 8, ['7', '8', '9']], ['12', 2, ['10', '11']]],
      full: { 1: '1. Obtain requirements', 2: '2. Analyze operations', 3: '3. Define subsystems', 4: '4. Develop database', 5: '5. Make decision analysis', 6: '6. Identify constraints', 7: '7. Build module 1', 8: '8. Build module 2', 9: '9. Build module 3', 10: '10. Write report', 11: '11. Integration and test', 12: '12. Implementation' },
      pos: { 1: [67, 0], 2: [190, 0], 3: [33, 1], 4: [101, 1], 5: [190, 1], 6: [190, 2], 7: [33, 3], 8: [101, 3], 9: [169, 3], 10: [245, 3], 11: [101, 4], 12: [101, 5] },
      route: { '6>10': g => [[220, g.mid(2)], [245, g.mid(2)], [245, g.top(3)]] }, step: 9, lab: 24
    }
  };
  const full = (P, id) => (P.full || {})[id] || id, short = (P, id) => (P.nm || {})[id] || id;
  const LR = s => `<bdi dir="ltr">${s}</bdi>`;

  /* ── the activity network. lines: 2 = name and "ES duration EF"; 3 = also "LS slack LF" ── */
  // seen(id, 'es' | 'ls') says which numbers are already known; pick/onTap make the boxes tappable
  function Net({ P, sol, lines = 2, seen = () => true, crit = true, now, onTap, picked, gap = 16, label, blank }) {
    const h = lines === 3 ? 52 : 36, top = r => 3 + r * (h + gap), rows = Math.max(...Object.values(P.pos).map(p => p[1])) + 1, FH = 24;
    const g = { gap, top, bot: r => top(r) + h, mid: r => top(r) + h / 2 }; if (P.fin) { g.finY = top(P.fin[1]) + FH / 2; g.finR = P.fin[0] + 44; }
    const H = (P.fin ? top(P.fin[1]) + FH : top(rows - 1) + h) + 4, on = id => picked ? picked.includes(id) : crit && sol.by[id].crit;
    const E = []; sol.order.forEach(id => { const t = sol.by[id]; t.s.forEach(q => { if (!(P.hide || []).includes(id + '>' + q)) E.push([id, q, sol.by[q].es === t.ef]); }); if (P.fin && !t.s.length) E.push([id, 'Fin', t.ef === sol.total]); });
    const way = (a, b) => { const key = a + '>' + b; if (P.route && P.route[key]) return P.route[key](g); const [x, r] = P.pos[a], [X, R] = b === 'Fin' ? P.fin : P.pos[b], y = top(R); return x === X ? [[x, g.bot(r)], [x, y]] : [[x, g.bot(r)], [x, y - gap / 2], [X, y - gap / 2], [X, y]]; };
    const arrows = E.map(([a, b, tight]) => { const p = way(a, b), z = p[p.length - 1], y = p[p.length - 2], left = z[1] === y[1], c = tight && on(a) && (b === 'Fin' || on(b)); return { k: a + b, c, d: 'M' + p.map((q, i) => i === p.length - 1 ? (left ? [q[0] + 5, q[1]] : [q[0], q[1] - 5]).join(' ') : q.join(' ')).join('L'), hd: left ? `M${z[0]} ${z[1]}l8 -4.5v9z` : `M${z[0]} ${z[1]}l-4.5 -8h9z` }; }).sort((a, b) => a.c - b.c);
    const v = (ok, x) => ok ? x : blank || '';
    return html`<div className="sev10-dr"><svg viewBox=${`0 0 ${P.w} ${H}`} style=${{ maxWidth: P.w + 'px' }} role="img" aria-label=${label || 'Activity network'}>
      ${arrows.map(a => html`<g key=${a.k}><path d=${a.d} className=${'sev10-ln' + (a.c ? ' crit' : '')} /><path d=${a.hd} className=${'sev10-hd' + (a.c ? ' crit' : '')} /></g>`)}
      ${sol.order.map(id => { const t = sol.by[id], [x, r] = P.pos[id], y = top(r), L = x - P.bw / 2 + 5, R = x + P.bw / 2 - 5, tap = onTap ? { role: 'button', tabIndex: 0, 'aria-label': full(P, id), 'aria-pressed': String(on(id)), className: 'sev10-tap', onClick: () => onTap(id), onKeyDown: e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onTap(id); } } } : {};
        return html`<g key=${id} ...${tap}><rect x=${x - P.bw / 2} y=${y} width=${P.bw} height=${h} rx="6" className=${'sev10-bx' + (now === id ? ' now' : on(id) ? ' crit' : '')} />
          <text x=${x} y=${y + 15} textAnchor="middle">${short(P, id)}</text>
          <text x=${L} y=${y + 30} className="n">${v(seen(id, 'es'), t.es)}</text><text x=${x} y=${y + 30} textAnchor="middle" className="d">${t.d}</text><text x=${R} y=${y + 30} textAnchor="end" className="n">${v(seen(id, 'es'), t.ef)}</text>
          ${lines === 3 && seen(id, 'ls') && html`<g><text x=${L} y=${y + 46} className="n">${t.ls}</text><text x=${x} y=${y + 46} textAnchor="middle" className=${t.sl ? 'sl' : 'z'}>${t.sl}</text><text x=${R} y=${y + 46} textAnchor="end" className="n">${t.lf}</text></g>`}</g>`; })}
      ${P.fin && html`<g><rect x=${P.fin[0] - 44} y=${top(P.fin[1])} width="88" height=${FH} rx="12" className="sev10-bx" /><text x=${P.fin[0]} y=${top(P.fin[1]) + 17} textAnchor="middle">Finish 0</text></g>`}
    </svg></div>`;
  }

  /* ── the Gantt chart: bar = ES to EF, dashed = slack ── */
  function Gantt({ P, sol, show, slack = true, crit = true, day, max, rh = 20, ticks, now, onTap, label, starts }) {
    const W = 306, lab = P.lab, T = max || sol.total, X = t => lab + t * (W - lab - 12) / T, ids = P.t.map(t => t[0]), n = ids.length, H = n * rh + 24;
    const tk = ticks || P.ticks || Array.from({ length: Math.floor(T / P.step) + 1 }, (_, i) => i * P.step), gr = P.grid || tk;
    return html`<div className="sev10-dr"><svg viewBox=${`0 0 ${W} ${H}`} role="img" aria-label=${label || 'Gantt chart'}>
      ${gr.map(t => html`<line key=${'g' + t} x1=${X(t)} x2=${X(t)} y1="2" y2=${n * rh + 3} className="sev10-gl" />`)}
      ${tk.map(t => html`<text key=${t} x=${X(t)} y=${H - 5} textAnchor="middle" className="mu">${t}</text>`)}
      ${ids.map((id, i) => { const t = sol.by[id], y = i * rh + 3, s = starts ? starts[id] : t.es, vis = show == null || i < show, run = day == null || (day >= s && day < s + t.d), tap = onTap ? { role: 'button', tabIndex: 0, 'aria-label': full(P, id), className: 'sev10-tap', onClick: () => onTap(id), onKeyDown: e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onTap(id); } } } : {};
        return html`<g key=${id} ...${tap}><rect x="0" y=${y - 1} width=${W} height=${rh} fill="transparent" /><text x="1" y=${y + rh / 2 + 4} style=${now === id ? { fontWeight: 800, textDecoration: 'underline' } : null}>${short(P, id)}</text>
          ${vis && html`<rect x=${X(s)} y=${y + 2} width=${X(s + t.d) - X(s)} height=${rh - 6} rx="2" className=${'sev10-bar' + (crit && t.crit ? ' crit' : '') + (run ? '' : ' dim')} />`}
          ${vis && slack && !starts && t.sl > 0 && html`<rect x=${X(t.ef)} y=${y + 2.5} width=${X(t.lf) - X(t.ef)} height=${rh - 7} rx="2" className="sev10-sk" />`}</g>`; })}
      ${day != null && html`<line x1=${X(day)} x2=${X(day)} y1="0" y2=${n * rh + 5} className="sev10-day" />`}
    </svg></div>`;
  }

  /* ── the table: tap a row ── */
  const Table = ({ P, sol, now, onTap, pred = true }) => html`<table className="sev10-tb"><thead><tr>${['', ...(pred ? ['After'] : []), 'Dur', 'ES', 'EF', 'LS', 'LF', 'Slack'].map(x => html`<th key=${x}>${x}</th>`)}</tr></thead>
    <tbody>${P.t.map(([id, , p]) => { const t = sol.by[id]; return html`<tr key=${id} className=${(t.crit ? 'crit' : '') + (now === id ? ' now' : '')} onClick=${onTap ? () => onTap(id) : null}><td>${short(P, id)}</td>${pred && html`<td>${p.join(',') || '-'}</td>`}${[t.d, t.es, t.ef, t.ls, t.lf, t.sl].map((x, i) => html`<td key=${i}>${x}</td>`)}</tr>`; })}</tbody></table>`;

  // the reason behind the numbers of one task, in both languages
  const maxOf = (f, a) => a.length > 1 ? `${f}(${a.join(', ')}) = ` : '';
  const fwd = (P, sol, id) => { const t = sol.by[id], e = t.p.map(q => sol.by[q].ef), eq = `ES = ${maxOf('max', e)}${t.es}`, ef = `EF = ${t.es} + ${t.d} = <b>${t.ef}</b>`, nm = full(P, id);
    return { en: `<b>${nm}</b> ${t.p.length ? 'comes after ' + t.p.map(q => full(P, q)).join(', ') : 'waits for nothing'}: ${eq}, ${ef}.`, ar: `عند <b>${LR(nm)}</b> ${t.p.length ? (t.p.length > 1 ? 'خد <b>أكبر</b> EF قبلها' : 'خد الـ EF اللي قبلها') : 'مفيش حاجة قبلها'}: <span class="ltr">${eq}<br>${ef}</span>` }; };
  const back = (P, sol, id) => { const t = sol.by[id], e = t.s.map(q => sol.by[q].ls), lf = `LF = ${maxOf('min', e)}${t.lf}`, ls = `LS = ${t.lf} - ${t.d} = <b>${t.ls}</b>`, sl = `Slack = ${t.ls} - ${t.es} = <b>${t.sl}</b>`, nm = full(P, id);
    return { en: `<b>${nm}</b>${t.s.length ? '' : ' ends the project'}: ${lf}, ${ls}, ${sl}.`, ar: `عند <b>${LR(nm)}</b> ${t.s.length > 1 ? 'خد <b>أصغر</b> LS بعدها' : t.s.length ? 'خد الـ LS اللي بعدها' : 'خد مدة المشروع كله'}: <span class="ltr">${lf}<br>${ls}<br>${sl}</span>` }; };
  const Chips = ({ items, on, pick, cols }) => html`<div className="sev10-ch" style=${{ gridTemplateColumns: `repeat(${cols || items.length}, minmax(0,1fr))` }}>${items.map((s, j) => html`<button key=${s} aria-pressed=${String(on === j)} onClick=${() => pick(j)}>${s}</button>`)}</div>`;
  const Frame = ({ children, en, a, ar, bar }) => html`<figure className="fig"><div className="fig-stage">${children}</div><${Cap} en=${en} ar=${a} showAr=${ar} />${bar}</figure>`;
  const SOL = {}; Object.keys(DATA).forEach(k => { SOL[k] = solve(DATA[k].t); });
  window.SE10 = { solve, DATA, SOL, Net, Gantt, Table, fwd, back, full, short };

  const M = DATA.mis, MS = SOL.mis, seq = (P, ids) => ids.map(id => short(P, id)).join(' → ');

  /* ── section 3: the MIS network, forward pass ── */
  function Forward({ ar }) {
    const ids = MS.order, steps = [
      { en: 'The table gives ES and EF. First find each duration: <b>EF - ES</b>. It is the bold number in the middle of each box.', ar: 'الجدول مديك ES و EF. أول حاجة المدة لكل task: <b>EF ناقص ES</b>. هي الرقم التقيل اللي في نص المربع.' },
      ...ids.map(id => fwd(M, MS, id)),
      { en: `Both ends go to Finish: max(${MS.by.Int.ef}, ${MS.by.Man.ef}) = <b>${MS.total}</b>. The thick path is the critical path.`, ar: `الاتنين بيوصلوا للـ Finish: <span class="ltr">max(${MS.by.Int.ef}, ${MS.by.Man.ef}) = <b>${MS.total}</b></span>والمسار التقيل هو الـ critical path.` }];
    const [i, ctl] = useSteps(steps.length, 2800), last = i === steps.length - 1;
    return html`<${Frame} ar=${ar} en=${steps[i].en} a=${steps[i].ar} bar=${html`<${Bar} steps=${steps} i=${i} ctl=${ctl} />`}>
      <${Net} P=${M} sol=${MS} seen=${id => ids.indexOf(id) < i} crit=${last} now=${i > 0 && !last ? ids[i - 1] : null} label="MIS activity network: ES, duration and EF of every task" /></${Frame}>`;
  }

  /* ── section 4: the three paths side by side ── */
  function Paths({ ar }) {
    const pp = MS.paths, sum = p => p.ids.map(id => MS.by[id].d).join(' + ') + ' = ' + p.len;
    const steps = [{ en: 'Three paths go from start to finish. They all <b>start on day 0 and run at the same time</b>.', ar: 'عندنا تلات مسارات من البداية للنهاية. كلهم <b>بيبدأوا يوم 0 وشغالين مع بعض</b>.' },
      ...pp.map(p => ({ en: `${p.ids.map(id => full(M, id)).join(', ')}: <b>${sum(p)}</b>.`, ar: `المسار ده مجموعه: <span class="ltr"><b>${sum(p)}</b></span>` })),
      { en: `<b>MT = max(${pp.map(p => p.len).join(', ')}) = ${MS.total}.</b> The short paths finish early and wait. The project ends with the longest one.`, ar: `أقل وقت للمشروع هو أطول مسار: <span class="ltr"><b>MT = max(${pp.map(p => p.len).join(', ')}) = ${MS.total}</b></span>القصيرين بيخلصوا بدري ويستنوا.` }];
    const [i, ctl] = useSteps(steps.length, 2800), last = i === steps.length - 1;
    return html`<${Frame} ar=${ar} en=${steps[i].en} a=${steps[i].ar} bar=${html`<${Bar} steps=${steps} i=${i} ctl=${ctl} />`}>
      ${pp.map((p, j) => { const c = last && p.len === MS.total; return html`<div key=${j} className="sev10-pt" style=${{ visibility: i > j || i === 0 ? 'visible' : 'hidden' }}><b className=${c ? 'crit' : ''}>${seq(M, p.ids)}${i > j ? ': ' + p.len : ''}</b>
        <div className=${'sev10-seg' + (c ? ' crit' : '')}>${p.ids.map(id => html`<span key=${id} style=${{ width: MS.by[id].d / MS.total * 100 + '%' }}>${MS.by[id].d >= 25 ? MS.by[id].d : ''}</span>`)}</div></div>`; })}
    </${Frame}>`;
  }

  /* ── section 5: the backward pass ── */
  function Backward({ ar }) {
    const ids = [...MS.order].reverse(), steps = [
      { en: `The forward pass is done. Now start from the end, day <b>${MS.total}</b>, and walk back. New third line: LS, slack, LF.`, ar: `خلصنا رايح. دلوقتي ارجع من الآخر، من يوم <b>${MS.total}</b>. السطر التالت الجديد فيه LS والـ slack و LF.` },
      ...ids.map(id => back(M, MS, id)),
      { en: `Slack 0: <b>${MS.crit[0].map(id => full(M, id)).join(', ')}</b>. It is the same critical path.`, ar: `الـ tasks اللي الـ slack بتاعها صفر: <span class="ltr"><b>${seq(M, MS.crit[0])}</b></span>وهو نفس الـ critical path.` }];
    const [i, ctl] = useSteps(steps.length, 3000), last = i === steps.length - 1;
    return html`<${Frame} ar=${ar} en=${steps[i].en} a=${steps[i].ar} bar=${html`<${Bar} steps=${steps} i=${i} ctl=${ctl} />`}>
      <${Net} P=${M} sol=${MS} lines=${3} seen=${(id, w) => w === 'es' || ids.indexOf(id) < i} crit=${last} now=${i > 0 && !last ? ids[i - 1] : null} label="MIS activity network with LS, slack and LF" /></${Frame}>`;
  }

  /* ── section 6: the Gantt chart and a day line ── */
  function MisGantt({ ar }) {
    const [day, setDay] = useState(50), run = MS.order.filter(id => day >= MS.by[id].es && day < MS.by[id].ef), c = run.filter(id => MS.by[id].crit);
    const en = day >= MS.total ? `<b>Day ${day}:</b> everything is finished.` : `<b>Day ${day}:</b> running: ${run.map(id => full(M, id)).join(', ')}. The critical one is <b>${c.map(id => full(M, id)).join(', ')}</b>.`;
    const a = day >= MS.total ? `يوم <b>${day}</b>: كله خلص.` : `يوم <b>${day}</b> شغالين: <span class="ltr">${run.map(id => full(M, id)).join('<br>')}</span>والـ critical فيهم: <span class="ltr"><b>${c.map(id => full(M, id)).join(', ')}</b></span>`;
    return html`<${Frame} ar=${ar} en=${en + ' Dashed = slack.'} a=${a + 'والمتقطع هو الـ slack.'}>
      <${Gantt} P=${M} sol=${MS} rh=${24} day=${day} label="Gantt chart of the MIS problem" />
      <label className="sev10-rg"><span>Day</span><input type="range" min="0" max=${MS.total} step="5" value=${day} onInput=${e => setDay(+e.target.value)} onChange=${() => {}} aria-label="Day of the project" /><b>${day}</b></label></${Frame}>`;
  }

  /* ── sections 7, 10, 11: one project as network, table and chart. Tap a task for its reason ── */
  const Case = (k, first, note) => function ProjectCase({ ar }) {
    const P = DATA[k], sol = SOL[k], [tab, setTab] = useState(0), [now, setNow] = useState(first), t = sol.by[now], nm = full(P, now), u = P.unit;
    const cap = tab === 0 ? fwd(P, sol, now) : tab === 1 ? back(P, sol, now) : { en: `<b>${nm}</b>: bar from ${t.es} to ${t.ef}. ${t.sl ? `Dashed part: slack ${t.sl}.` : 'No slack: critical.'} The project ends at <b>${sol.total} ${u[0]}</b>.`, ar: `خط <b>${LR(nm)}</b> من ${t.es} لحد ${t.ef}. ${t.sl ? `والمتقطع slack ${t.sl}.` : 'مفيش slack، يعني critical.'} والمشروع بيخلص عند <b>${sol.total}</b> ${u[1]}.` };
    return html`<${Frame} ar=${ar} en=${cap.en + (note && tab === 0 ? ' ' + note[0] : '')} a=${cap.ar + (note && tab === 0 ? note[1] : '')}>
      <${Chips} items=${['Network', 'Table', 'Gantt']} on=${tab} pick=${setTab} />
      ${tab === 0 ? html`<${Net} P=${P} sol=${sol} now=${now} onTap=${setNow} />` : tab === 1 ? html`<${Table} P=${P} sol=${sol} now=${now} onTap=${setNow} />` : html`<${Gantt} P=${P} sol=${sol} now=${now} onTap=${setNow} rh=${P.t.length > 10 ? 19 : 24} />`}</${Frame}>`;
  };

  /* ── section 9: let tasks slip ── */
  const AL = DATA.al, ALF = Object.assign({}, AL, { t: AL.t.map(x => x[0] === 'J' ? ['J', x[1], ['F']] : x) }), D0 = Object.fromEntries(AL.t.map(x => [x[0], x[1]]));
  window.SE10.ALF = ALF; SOL.alf = solve(ALF.t); SOL.slip = solve(AL.t, { E: 5, H: 8, K: 4 });
  function Slip({ ar }) {
    const [s, setS] = useState({ E: 0, H: 0, K: 0 }), [j, setJ] = useState(0), P = j ? ALF : AL, base = SOL[j ? 'alf' : 'al'], sol = solve(P.t, Object.fromEntries(Object.keys(s).map(k => [k, D0[k] + s[k]]))), late = sol.total - base.total, sum = s.E + s.H + s.K, cp = sol.crit.map(p => p.join(' '));
    return html`<${Frame} ar=${ar} en=${`<b>${sol.total} days</b>${sum ? `: the slips add up to ${sum}, the project is ${late} late` : ', nothing slips yet'}. Critical: <b>${cp.join('</b> and <b>')}</b>.`} a=${`المشروع <b>${sol.total}</b> يوم. ${sum ? `مجموع التأخيرات ${sum} والمشروع اتأخر ${late}.` : 'لسه مفيش تأخير، دوس على علامة الزيادة.'} والـ critical: <span class="ltr"><b>${cp.join('<br>')}</b></span>`}>
      <${Chips} items=${['J after G (slide chart)', 'J after F (table)']} on=${j} pick=${setJ} />
      <${Gantt} P=${P} sol=${sol} rh=${17} max=${30} label="Gantt chart of tasks A to L with the slips" />
      <div className="sev10-sp">${Object.keys(s).map(k => html`<div key=${k}><button aria-label=${k + ' one day less'} disabled=${s[k] === 0} onClick=${() => setS({ ...s, [k]: s[k] - 1 })}>-</button><span>${k} +${s[k]}</span><button aria-label=${k + ' one day more'} disabled=${s[k] === 3} onClick=${() => setS({ ...s, [k]: s[k] + 1 })}>+</button></div>`)}</div></${Frame}>`;
  }

  /* ── section 13: link types with lead and lag. A runs from day 2 to day 5, B takes 2 days ── */
  const LK = [['FS', 'finish to start', 'B starts when A finishes', 'الـ B تبدأ لما A تخلص'], ['SS', 'start to start', 'B starts when A starts', 'الـ B تبدأ لما A تبدأ'], ['FF', 'finish to finish', 'B finishes when A finishes', 'الـ B تخلص لما A تخلص']];
  function Links({ ar }) {
    const [k, setK] = useState(0), [g, setG] = useState(0), a0 = 2, a1 = 5, d = 2, s = (k === 0 ? a1 : k === 1 ? a0 : a1 - d) + g, X = t => 24 + t * 30, from = k === 1 ? a0 : a1, to = k === 2 ? s + d : s, y = [16, 74], out = k === 1 ? -9 : 9;
    const [n, name, en, a] = LK[k], gt = g < 0 ? ['a <b>lead</b> of 1 day (-1d): they overlap or move closer', `بـ <b>lead</b> يوم ${LR('(-1d)')}`] : g > 0 ? [`a <b>lag</b> of ${g} day${g > 1 ? 's' : ''} (${g}d): a gap`, `بـ <b>lag</b> فاصل ${LR(`(${g}d)`)}`] : ['no lead and no lag', 'من غير lead ولا lag'];
    return html`<${Frame} ar=${ar} en=${`<b>${n}, ${name}:</b> ${en}. Here with ${gt[0]}. B runs from day ${s} to day ${s + d}.`} a=${`نوع <b>${n}</b>: ${a}، ${gt[1]}. الـ B من يوم ${s} لحد يوم ${s + d}.`}>
      <${Chips} items=${LK.map(x => x[0])} on=${k} pick=${setK} />
      <div className="sev10-dr"><svg viewBox="0 0 306 134" role="img" aria-label=${`Task A and task B linked ${name}`}>
        ${Array.from({ length: 10 }, (_, t) => html`<g key=${t}><line x1=${X(t)} x2=${X(t)} y1="4" y2="112" className="sev10-gl" /><text x=${X(t)} y="129" textAnchor="middle" className="mu">${t}</text></g>`)}
        <rect x=${X(a0)} y=${y[0]} width=${X(a1) - X(a0)} height="24" rx="3" className="sev10-bar" /><rect x=${X(s)} y=${y[1]} width=${d * 30} height="24" rx="3" className="sev10-bar crit" /><text x="2" y=${y[0] + 17}>A</text><text x="2" y=${y[1] + 17}>B</text>
        <path className="sev10-ln" d=${`M${X(from)} ${y[0] + 12}h${out}V${(y[0] + y[1]) / 2 + 12}H${X(to) + (k === 2 ? 14 : -14)}V${y[1] + 12}H${X(to) + (k === 2 ? 6 : -6)}`} /><path className="sev10-hd" d=${k === 2 ? `M${X(to)} ${y[1] + 12}l8 -4.5v9z` : `M${X(to)} ${y[1] + 12}l-8 -4.5v9z`} /></svg></div>
      <div style=${{ height: '8px' }}></div><${Chips} items=${['Lead -1d', '0', 'Lag 1d', 'Lag 2d']} on=${g + 1} pick=${x => setG(x - 1)} /></${Frame}>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, {
    'se-10-net': Forward, 'se-10-paths': Paths, 'se-10-back': Backward, 'se-10-gantt': MisGantt, 'se-10-slip': Slip, 'se-10-links': Links,
    'se-10-al': Case('al', 'K', ['J comes after G (slide chart), so the arrow G to K is not drawn.', 'هنا J بعد G زي رسمة السلايد، فسهم G لـ K مش مرسوم.']),
    'se-10-hw1': Case('hw1', 'T7'), 'se-10-hw2': Case('hw2', '9')
  });
})();

/* ── part L11 ── */
// Software Engineering visuals, Lecture 11 (metrics, estimation, COCOMO, function points): the metric block of Fig. 5, a function point calculator in two parts (count-total, then the 14 questions),
// the expected value on its beta curve, the Putnam trade of time against effort, the COCOMO calculator step by step, the three models side by side, SEL against Walston-Felix, and the complexity formulas W, E, N0.
// Every result is computed here from the numbers on the screen; the constants, weights and questions are the lecture's.
(function () {
  const { useState } = React;
  const { html, Cap } = window.FIGKIT;
  const CSS = `
.sev11-w{ --sk:var(--fig-k, var(--k-se)); --ss:var(--fig-s, var(--s-se)); max-width:440px; margin:0 auto; color:var(--ink); }
.sev11-svg{ display:block; width:100%; height:auto; max-width:440px !important; margin:0 auto; } .sev11-svg text{ fill:var(--ink); font:500 15px var(--body); }
.sev11-svg text.sev11-mu{ fill:var(--graphite); font-size:14.5px; } .sev11-svg text.sev11-tk{ fill:var(--sk); font-weight:700; } .sev11-svg text.sev11-tr{ fill:var(--pen); font-weight:700; }
.sev11-hl{ paint-order:stroke; stroke:var(--paper); stroke-width:4px; stroke-linejoin:round; }
.sev11-ax{ stroke:var(--graphite); stroke-width:1.4; fill:none; } .sev11-cv{ stroke:var(--sk); stroke-width:3; fill:none; stroke-linejoin:round; } .sev11-ds{ stroke-dasharray:5 4; }
.sev11-fc{ fill:var(--paper); stroke:var(--ink); stroke-width:1.5; cursor:pointer; } .sev11-fc.sev11-on{ fill:color-mix(in srgb, var(--sk) 34%, var(--paper)); } .sev11-svg g[role="button"]{ cursor:pointer; }
.sev11-ch{ display:flex; gap:5px; margin:0 0 7px; } .sev11-ch button, .sev11-ws button, .sev11-q14 button{ font:600 12.5px/1.12 var(--body); border:1.5px solid var(--line); background:var(--paper); color:var(--ink); border-radius:8px; cursor:pointer; padding:3px 2px; min-width:0; }
.sev11-ch button{ flex:1 1 0; min-height:34px; } .sev11-ch button[aria-pressed="true"], .sev11-ws button[aria-pressed="true"], .sev11-q14 button[aria-pressed="true"]{ background:var(--ss); border-color:transparent; color:#fff; }
.sev11-in{ display:flex; gap:6px; align-items:center; margin:0 0 7px; font:600 13px/1.2 var(--body); } .sev11-in > span{ flex:none; }
.sev11-w input[type="text"]{ font:700 14px/1 var(--mono); width:100%; min-width:0; box-sizing:border-box; height:32px; padding:0 5px; margin:0; text-align:center; border:1.5px solid var(--graphite); border-radius:7px; background:var(--paper); color:var(--ink); }
.sev11-w input[aria-invalid="true"]{ border-color:var(--pen); }
.sev11-in .sev11-ch{ margin:0; flex:none; } .sev11-in .sev11-ch button{ padding:3px 8px; min-height:32px; }
.sev11-st{ display:grid; gap:3px; } .sev11-st button, .sev11-st > div{ display:flex; flex-wrap:wrap; gap:0 8px; align-items:baseline; width:100%; box-sizing:border-box; text-align:left; font:500 13px/1.3 var(--body); color:var(--ink); background:var(--paper); border:1.5px solid var(--line); border-radius:7px; padding:4px 7px; }
.sev11-st button{ cursor:pointer; min-height:29px; } .sev11-st button[aria-pressed="true"]{ border-color:var(--sk); box-shadow:0 0 0 1px var(--sk); }
.sev11-st b{ margin-left:auto; font-weight:700; white-space:nowrap; } .sev11-st sup{ font-size:.78em; line-height:0; }
.sev11-hd{ font:700 12.5px/1.2 var(--body); color:var(--graphite); margin:7px 0 3px; } .sev11-hd:first-child{ margin-top:0; }
.sev11-ws{ display:grid; grid-template-columns:minmax(0,1fr) 40px 108px 36px; gap:4px 5px; align-items:center; font:500 13px/1.15 var(--body); } .sev11-ws .sev11-g{ display:grid; grid-template-columns:repeat(3, 1fr); gap:3px; }
.sev11-ws button{ min-height:31px; } .sev11-ws b{ text-align:right; font-size:13.5px; } .sev11-ws small{ font:600 11.5px/1.1 var(--body); color:var(--graphite); text-align:center; letter-spacing:-.02em; }
.sev11-tot{ display:flex; justify-content:space-between; align-items:baseline; margin:7px 0 0; padding:6px 9px; border-radius:8px; background:color-mix(in srgb, var(--sk) 16%, var(--paper)); font:600 13.5px/1.25 var(--body); } .sev11-tot b{ font-size:17px; }
.sev11-q14{ display:grid; grid-template-columns:repeat(7, minmax(0,1fr)); gap:3px; margin:0 0 6px; } .sev11-q14 button{ min-height:30px; line-height:1; } .sev11-q14 small{ display:block; font:500 11.5px/1 var(--body); opacity:.8; }
.sev11-qt{ min-height:50px; margin:0 0 5px; font:600 13px/1.28 var(--body); }
.sev11-rg{ display:grid; grid-template-columns:92px minmax(0,1fr) 44px; gap:6px; align-items:center; font:500 13px/1.2 var(--body); min-height:30px; } .sev11-rg b{ text-align:right; } .sev11-rg input{ width:100%; min-width:0; margin:0; min-height:26px; accent-color:var(--ss); }
.sev11-br{ display:grid; grid-template-columns:86px minmax(0,1fr); gap:3px 6px; align-items:center; font:500 12.5px/1.1 var(--body); } .sev11-br > i{ display:flex; align-items:center; gap:5px; font-style:normal; font-weight:700; height:17px; white-space:nowrap; }
.sev11-br > i::before{ content:""; flex:none; height:13px; border-radius:3px; width:calc((100% - 58px) * var(--p)); background:var(--sk); transition:width .4s; }
@media (prefers-reduced-motion: reduce){ .sev11-br > i::before{ transition:none; } }
`;
  if (!document.getElementById('sev11-css')) { const s = document.createElement('style'); s.id = 'sev11-css'; s.textContent = CSS; document.head.appendChild(s); }
  const T = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;
  const n2 = (v, d = 2) => v == null || !isFinite(v) ? '?' : v.toFixed(d);                                  // fixed decimals; "?" while the box holds no valid number
  const raw = v => v == null || !isFinite(v) ? '?' : String(Math.round(v * 1e6) / 1e6);
  // our own number reader: digits, thousands commas and one point, inside a range; anything else is null
  const read = (s, lo, hi, whole) => { const t = String(s).replace(/[,\s]/g, ''); if (!(whole ? /^\d{1,9}$/ : /^\d{1,9}(\.\d{1,6})?$/).test(t)) return null; const v = +t; return v >= lo && v <= hi ? v : null; };
  const Box = ({ v, set, label, bad }) => html`<input type="text" inputMode="decimal" value=${v} aria-label=${label} aria-invalid=${String(!!bad)} onInput=${e => set(e.target.value)} onChange=${() => {}} />`;
  const Chips = ({ items, on, pick }) => html`<div className="sev11-ch">${items.map((s, j) => html`<button key=${j} aria-pressed=${String(on === j)} onClick=${() => pick(j)}>${T(s)}</button>`)}</div>`;
  // the steps of a calculation: [expression, result]; a tap selects one and the caption explains it
  const Steps = ({ rows, on, pick, from = 0 }) => html`<div className="sev11-st">${rows.map((r, j) => html`<button key=${j} aria-pressed=${String(on === from + j)} onClick=${() => pick(from + j)}>${T(r[0])}<b>= ${T(r[1])}</b></button>`)}</div>`;
  const Frame = ({ ar, cap, children }) => html`<figure className="fig"><div className="fig-stage"><div className="sev11-w" dir="ltr">${children}</div></div><${Cap} en=${cap[0]} ar=${cap[1]} showAr=${ar} /></figure>`;
  const Slide = ({ label, val, min, max, step, v, set }) => html`<label className="sev11-rg"><span>${T(label)}</span><input type="range" min=${min} max=${max} step=${step} value=${v} onInput=${e => set(+e.target.value)} onChange=${() => {}} aria-label=${label.replace(/<[^>]+>/g, '')} /><b>${val}</b></label>`;

  /* ── section 2: the block of Figure 5. Top face: what the metric is about; front face: how it is collected ── */
  const FACE = [
    ['Technical', 'The <b>character of the software</b> (logical complexity, modularity), not the process.', 'الـ <b>technical</b>: طبيعة السوفتوير نفسه، مش طريقة تطويره.'],
    ['Quality', 'How closely the software <b>conforms to customer requirements</b>, implicit and explicit.', 'الـ <b>quality</b>: ماشي مع متطلبات العميل الصريحة والضمنية قد إيه.'],
    ['Productivity', 'The <b>output</b> of the software engineering process.', 'الـ <b>productivity</b>: ناتج الـ process.'],
    ['Size-', '<b>Direct</b> measures of the output and its quality.', 'الـ <b>size-oriented</b>: مقاييس <b>direct</b>.'],
    ['Function-', '<b>Indirect</b> measures.', 'الـ <b>function-oriented</b>: مقاييس <b>indirect</b>.'],
    ['Human-', 'How <b>people</b> develop software, and how they see the tools and methods.', 'الـ <b>human-oriented</b>: الناس بتشتغل إزاي ورأيهم في الأدوات والطرق.']];
  const PAIR = [['KLOC / pm', 2, 3], ['defects / KLOC', 1, 3], ['FP / pm', 2, 4], ['defects / FP', 1, 4]];
  function Cube({ ar }) {
    const [s, setS] = useState([2, 3]), one = s.length === 1, hit = i => s.includes(i), pk = PAIR.findIndex(p => !one && p[1] === s[0] && p[2] === s[1]);
    const key = i => ({ role: 'button', tabIndex: 0, 'aria-label': FACE[i][0].replace('-', '-oriented') + ' metrics', 'aria-pressed': String(hit(i)), onClick: () => setS([i]), onKeyDown: e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setS([i]); } } });
    const X = y => 10 + (92 - y) / 2, top = [0, 1, 2].map(i => { const a = 8 + i * 28, b = a + 28; return `M${X(a)} ${a}h238L${X(b) + 238} ${b}h-238Z`; });
    const cap = one ? FACE[s[0]].slice(1) : [`<b>${PAIR[pk][0]}</b> sits on both faces: a <b>${FACE[s[0]][0].toLowerCase()}</b> metric, and <b>${FACE[s[1]][0].toLowerCase()}oriented</b>.`, `المقياس ده على الوشين مع بعض: <b>${FACE[s[0]][0].toLowerCase()}</b> وكمان <b>${FACE[s[1]][0].toLowerCase()}oriented</b>.`];
    return html`<${Frame} ar=${ar} cap=${cap}>
      <svg className="sev11-svg" viewBox="0 0 300 166" role="group" aria-label="Figure 5: metric categorization as a block">
        ${top.map((d, i) => html`<g key=${i} ...${key(i)}><path d=${d} className=${'sev11-fc' + (hit(i) ? ' sev11-on' : '')} /><text x=${X(22 + i * 28) + 119} y=${27 + i * 28} textAnchor="middle" fontWeight="600">${FACE[i][0]}</text></g>`)}
        <path d="M248 92L290 8V80L248 160Z" fill="var(--paper-2)" stroke="var(--ink)" strokeWidth="1.5" />
        ${[3, 4, 5].map((i, j) => html`<g key=${i} ...${key(i)}><rect x=${10 + j * 79.33} y="92" width="79.33" height="68" className=${'sev11-fc' + (hit(i) ? ' sev11-on' : '')} /><text x=${10 + (j + .5) * 79.33} y="122" textAnchor="middle" fontWeight="600">${FACE[i][0]}</text><text x=${10 + (j + .5) * 79.33} y="141" textAnchor="middle" fontWeight="600">oriented</text></g>`)}</svg>
      <p className="sev11-hd">One metric, two faces:</p>
      <div className="sev11-ch" style=${{ flexWrap: 'wrap', margin: 0 }}>${PAIR.map((p, j) => html`<button key=${j} style=${{ flexBasis: '45%' }} aria-pressed=${String(pk === j)} onClick=${() => setS([p[1], p[2]])}>${p[0]}</button>`)}</div></${Frame}>`;
  }

  /* ── section 4: function point calculator, part 1: the table of Figure 7 ── */
  const FPW = [['User inputs', 3, 4, 6], ['User outputs', 4, 5, 7], ['Inquiries', 3, 4, 6], ['Files', 7, 10, 15], ['Interfaces', 5, 7, 10]];
  const FPSET = [['our example', [20, 12, 10, 4, 2]], ['quiz question', [10, 8, 5, 3, 2]], ['clear', [0, 0, 0, 0, 0]]];
  function FpCount({ ar }) {
    const [c, setC] = useState(FPSET[0][1].map(String)), [w, setW] = useState([1, 1, 1, 1, 1]);
    const v = c.map(s => read(s, 0, 9999, true)), pr = v.map((x, i) => x == null ? NaN : x * FPW[i][w[i] + 1]), tot = pr.reduce((a, b) => a + b, 0), ok = isFinite(tot);
    const put = (arr, i, x) => arr.map((y, j) => j === i ? x : y), same = k => FPSET[k][1].every((x, i) => v[i] === x) && w.every(x => x === 1);
    return html`<${Frame} ar=${ar} cap=${ok ? [`${pr.map(x => raw(x)).join(' + ')} = <b>${raw(tot)}</b>. Change a count or its weight.`, `اجمع الخمس نواتج يطلع الـ <b>count-total</b>. غيّر أي عدد أو الوزن بتاعه.`] : ['Type a whole number from 0 to 9999 in every box.', 'اكتب رقم من 0 لـ 9999 في كل خانة.']}>
      <${Chips} items=${FPSET.map(p => p[0])} on=${[0, 1, 2].findIndex(same)} pick=${k => { setC(FPSET[k][1].map(String)); setW([1, 1, 1, 1, 1]); }} />
      <div className="sev11-ws"><small></small><small>count</small><small className="sev11-g"><span>simple</span><span>avg.</span><span>compl.</span></small><small>= </small>
        ${FPW.map((r, i) => html`<${React.Fragment} key=${i}><span>${r[0]}</span><${Box} v=${c[i]} set=${x => setC(put(c, i, x))} label=${'Number of ' + r[0].toLowerCase()} bad=${v[i] == null} />
          <span className="sev11-g">${[0, 1, 2].map(k => html`<button key=${k} aria-pressed=${String(w[i] === k)} aria-label=${r[0] + ', ' + ['simple', 'average', 'complex'][k] + ' weight ' + r[k + 1]} onClick=${() => setW(put(w, i, k))}>×${r[k + 1]}</button>`)}</span><b>${raw(pr[i])}</b></${React.Fragment}>`)}</div>
      <p className="sev11-tot"><span>count-total</span><b>${raw(tot)}</b></p></${Frame}>`;
  }

  /* ── section 5: function point calculator, part 2: the 14 answers of Figure 8 and the formula ── */
  const Q14 = [['Does the system require reliable backup and recovery?', 'محتاج backup و recovery موثوق؟'], ['Are data communications required?', 'محتاج data communications؟'], ['Are there distributed processing functions?', 'فيه distributed processing؟'], ['Is performance critical?', 'الـ performance حرج؟'],
    ['Will the system run in an existing, heavily utilized operational environment?', 'هيشتغل في بيئة موجودة وعليها ضغط عالي؟'], ['Will the system require on-line data entry?', 'محتاج إدخال بيانات on-line؟'], ['Does the on-line data entry require the input transaction to build over multiple screens or operations?', 'الإدخال بيتم على كذا شاشة أو كذا عملية؟'], ['Are the master files updated on-line?', 'الـ master files بتتحدث on-line؟'],
    ['Are the inputs, files, or inquiries complex?', 'الـ inputs أو الـ files أو الـ inquiries معقدة؟'], ['Is the internal processing complex?', 'المعالجة الداخلية معقدة؟'], ['Is the code designed to be reusable?', 'الكود معمول عشان يتعاد استخدامه؟'], ['Are conversion and installation included in the design? ‡', 'الـ conversion والـ installation داخلين في التصميم؟ ‡'],
    ['Is the system designed for multiple installations in different organizations?', 'النظام معمول يتركب في كذا مؤسسة؟'], ['Is the application designed to facilitate change and ease of use by the user?', 'التطبيق سهل التغيير وسهل الاستخدام؟']];
  function FpAdjust({ ar }) {
    const [ct, setCt] = useState('234'), [f, setF] = useState(Array(14).fill(3)), [q, setQ] = useState(0), [k, setK] = useState(0);
    const c = read(ct, 0, 99999), sum = f.reduce((a, b) => a + b, 0), base = [0.65, 0.6][k], br = base + sum / 100;
    return html`<${Frame} ar=${ar} cap=${c == null ? ['Type the count-total: a number from 0 to 99,999.', 'اكتب الـ count-total: رقم من 0 لـ 99999.'] : [k ? 'The slide prints <b>0.6</b>. The standard constant is 0.65 ‡.' : 'The standard constant is <b>0.65</b> ‡. Use the one printed in the question.', `السؤال رقم ${q + 1}: ` + Q14[q][1] + (k ? ' السلايد كاتبة 0.6.' : '')]}>
      <div className="sev11-in"><span>count-total</span><${Box} v=${ct} set=${setCt} label="count-total" bad=${c == null} /><${Chips} items=${['0.65 ‡', '0.6']} on=${k} pick=${setK} /></div>
      <div className="sev11-q14">${f.map((x, i) => html`<button key=${i} aria-pressed=${String(q === i)} aria-label=${`Question ${i + 1}, answer ${x}`} onClick=${() => setQ(i)}><small>F${i + 1}</small>${x}</button>`)}</div>
      <p className="sev11-qt">${q + 1}. ${Q14[q][0]}</p>
      <div className="sev11-ch">${[0, 1, 2, 3, 4, 5].map(x => html`<button key=${x} aria-pressed=${String(f[q] === x)} aria-label=${'Answer ' + x} onClick=${() => setF(f.map((y, j) => j === q ? x : y))}>${x}</button>`)}<button style=${{ flexGrow: 2.6 }} onClick=${() => setF(Array(14).fill(f[q]))}>all 14 = ${f[q]}</button></div>
      <div className="sev11-st"><div>SUM(F<sub>i</sub>) =<b>${sum}</b></div><div>${base} + 0.01 × ${sum} =<b>${n2(br)}</b></div><div>FP = ${raw(c)} × ${n2(br)} =<b>${c == null ? '?' : raw(Math.round(c * br * 100) / 100)}</b></div></div></${Frame}>`;
  }

  /* ── section 7: the expected value. The curve is the beta density whose mean is exactly (a + 4m + b) / 6 ── */
  function Expected({ ar }) {
    const [[a, m, b], set] = useState([400, 500, 900]), E = (a + 4 * m + b) / 6, avg = (a + m + b) / 3, X = v => 22 + (v - a) / (b - a) * 256, p = 4 * (m - a) / (b - a), r = 4 * (b - m) / (b - a);
    const g = t => (t ? t ** p : p ? 0 : 1) * (t < 1 ? (1 - t) ** r : r ? 0 : 1), top = g((m - a) / (b - a)), d = Array.from({ length: 101 }, (_, i) => (i ? 'L' : 'M') + (22 + 2.56 * i).toFixed(1) + ' ' + (104 - 72 * g(i / 100) / top).toFixed(1)).join('');
    const near = Math.abs(X(E) - X(avg)) < 1;
    return html`<${Frame} ar=${ar} cap=${near ? ['The range is even on both sides, so E and the plain average are the same.', 'المدى متساوي على الناحيتين، فالـ E هو نفس المتوسط العادي.'] : [`The plain average is ${Math.round(avg)}. <b>E stays nearer to m</b>, because m counts four times.`, `المتوسط العادي ${Math.round(avg)}. لكن الـ E <b>أقرب للـ m</b>، لأن الـ m محسوبة أربع مرات.`]}>
      <svg className="sev11-svg" viewBox="0 0 300 128" role="img" aria-label=${`Optimistic ${a}, most likely ${m}, pessimistic ${b}: expected value ${Math.round(E)}`}>
        <path d=${d + 'V104H22Z'} fill="color-mix(in srgb, var(--sk) 16%, transparent)" /><path d=${d} className="sev11-cv" /><path d="M8 104H292" className="sev11-ax" />
        <path d=${`M${X(E)} 104V22`} stroke="var(--pen)" strokeWidth="2.4" /><path d=${`M${X(avg)} 104V46`} className="sev11-ax sev11-ds" />
        <text x=${Math.max(34, Math.min(262, X(E)))} y="16" textAnchor="middle" className="sev11-tr sev11-hl">E = ${raw(Math.round(E * 10) / 10)}</text>
        <text x="22" y="122" textAnchor="middle">a</text><text x=${Math.max(40, Math.min(260, X(m)))} y="122" textAnchor="middle" className="sev11-tk">m</text><text x="278" y="122" textAnchor="middle">b</text></svg>
      <${Slide} label="a optimistic" val=${a} min=${100} max=${3000} step=${50} v=${a} set=${v => { const x = Math.min(v, b - 50); set([x, Math.max(x, m), b]); }} />
      <${Slide} label="m most likely" val=${m} min=${100} max=${3000} step=${50} v=${m} set=${v => set([a, Math.max(a, Math.min(b, v)), b])} />
      <${Slide} label="b pessimistic" val=${b} min=${100} max=${3000} step=${50} v=${b} set=${v => { const x = Math.max(v, a + 50); set([a, Math.min(x, m), x]); }} />
      <div className="sev11-st" style=${{ marginTop: '5px' }}><div>E = (${a} + 4×${m} + ${b}) / 6<b>= ${raw(Math.round(E * 10) / 10)}</b></div></div></${Frame}>`;
  }

  /* ── section 8: Putnam. K = L³ / (Ck³ td⁴) for the lecture's 80,000 LOC ── */
  const CK = [[2000, 'poor', 'ضعيفة'], [8000, 'good', 'كويسة'], [11000, 'excellent', 'ممتازة']];
  function Putnam({ ar }) {
    const [k, setK] = useState(1), [t, setT] = useState(2), L = 80000, C = CK[k][0], K = x => (L / C) ** 3 / x ** 4, X = x => 40 + (x - 1) / 3 * 240, Y = v => 116 - v / K(1) * 96;
    const d = Array.from({ length: 91 }, (_, i) => { const x = 1 + i / 30; return (i ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(K(x)).toFixed(1); }).join('');
    return html`<${Frame} ar=${ar} cap=${[t >= 2 ? `In half the time, ${raw(t / 2)} ${t === 2 ? 'year' : 'years'}, the same job needs <b>16 times</b> the effort: ${n2(K(t / 2), 1)} person-years.` : 'Slide right: a little more time saves a lot of effort, because t<sub>d</sub> has the power 4.', t >= 2 ? `في نص الوقت، الشغل نفسه محتاج جهد <b>16 مرة</b>، لأن الوقت أُس 4.` : 'حرّك لليمين: شوية وقت زيادة بيوفروا جهد كتير، لأن الوقت أُس 4.']}>
      <${Chips} items=${CK.map(c => `${c[1]}<br>${c[0].toLocaleString('en-US')}`)} on=${k} pick=${setK} />
      <svg className="sev11-svg" viewBox="0 0 300 142" role="img" aria-label=${`Effort ${n2(K(t), 1)} person-years for ${t} years`}>
        <path d="M40 10V116H290" className="sev11-ax" /><path d=${d} className="sev11-cv" /><path d=${`M${X(t)} 116V${Y(K(t))}`} className="sev11-ax sev11-ds" /><circle cx=${X(t)} cy=${Y(K(t))} r="6" fill="var(--pen)" stroke="var(--paper)" strokeWidth="2" />
        ${[1, 2, 3, 4].map(x => html`<text key=${x} x=${X(x)} y="135" textAnchor="middle" className="sev11-mu">${x}</text>`)}<text x="30" y="24" textAnchor="end" className="sev11-tk">K</text><text x="288" y="106" textAnchor="end" className="sev11-mu">years</text>
        <text x="288" y="36" textAnchor="end" className="sev11-tr">K = ${n2(K(t), 1)}</text><text x="288" y="54" textAnchor="end" className="sev11-mu">person-years</text></svg>
      <${Slide} label="t<sub>d</sub> in years" val=${raw(t)} min=${1} max=${4} step=${.5} v=${t} set=${setT} />
      <div className="sev11-st"><div>K = 80000<sup>3</sup> / (${C}<sup>3</sup> × ${raw(t)}<sup>4</sup>)<b>= ${n2(K(t), 1)}</b></div></div></${Frame}>`;
  }

  /* ── section 9: the COCOMO calculator ── */
  const CO = [['Organic', 2.4, 1.05, .38, 'application', 'organic'], ['Semi-detached', 3, 1.12, .35, 'utility', 'semi-detached'], ['Embedded', 3.6, 1.2, .32, 'system', 'embedded']];
  const A1 = ['2.4', '3.0', '3.6'], B2 = ['1.05', '1.12', '1.20'];
  const cocomo = (kloc, m) => { const [, a, b, d] = CO[m], E = a * kloc ** b, T = 2.5 * E ** d; return { E, T, P: E / T, R: kloc * 1000 / E }; };
  const COP = [['2000', '2000', 0, 0], ['4000', '4000', 0, 2], ['39,800', '39800', 0, 0], ['400 K', '400', 1, 0]];
  function Cocomo({ ar }) {
    const [s, setS] = useState('39800'), [u, setU] = useState(0), [m, setM] = useState(0), [i, setI] = useState(1);
    const v = read(s, u ? .1 : 100, u ? 10000 : 1e7), k = v == null ? NaN : u ? v : v / 1000, r = cocomo(k, m), ks = raw(k);
    const rows = [[u ? 'Size, already in KLOC' : `KLOC = ${raw(v)} / 1000`, `${ks} KLOC`], [`E = ${A1[m]} × (${ks})<sup>${B2[m]}</sup>`, `${n2(r.E)} PM`], [`T = 2.5 × (${n2(r.E)})<sup>${CO[m][3]}</sup>`, `${n2(r.T)} months`], [`P = ${n2(r.E)} / ${n2(r.T)}`, `${n2(r.P)} persons`], [`LOC / E = ${raw(k * 1000)} / ${n2(r.E)}`, `${n2(r.R, 1)}`]];
    const say = [
      [u ? 'The size is given in KLOC: do <b>not</b> divide by 1000.' : 'Divide the lines by 1000 first. The formula wants <b>KLOC</b>.', u ? 'الحجم متدي بالـ KLOC: <b>ماتقسمش</b> على 1000.' : 'اقسم السطور على 1000 الأول. المعادلة عايزة <b>KLOC</b>.'],
      [`<b>Effort</b> with a = ${A1[m]}, b = ${B2[m]}: ${CO[m][5]}, for ${CO[m][4]} programs ‡.`, `الـ <b>effort</b> بثوابت الـ ${CO[m][5]}، بتاعة الـ ${CO[m][4]} programs ‡.`],
      ['<b>TDEV</b>: put the <b>effort E</b> in the bracket, not the KLOC.', 'الـ <b>TDEV</b>: حط <b>الـ effort</b> جوه القوس، مش الـ KLOC.'],
      [`<b>Average staffing</b> (Person Required): about ${isFinite(r.P) ? Math.max(1, Math.round(r.P)) : '?'}. Round only here.`, 'عدد الأشخاص: الـ effort على الوقت. وقرّب <b>هنا بس</b>.'],
      ['<b>Productivity</b> ‡ in LOC per person-month: use LOC here, not KLOC.', 'الـ <b>productivity</b> ‡ بالسطور لكل شخص في الشهر: هنا LOC مش KLOC.']];
    return html`<${Frame} ar=${ar} cap=${v == null ? [u ? 'Type a size from 0.1 to 10,000 KLOC.' : 'Type a size from 100 to 10,000,000 lines.', u ? 'اكتب حجم من 0.1 لـ 10000 بالـ KLOC.' : 'اكتب عدد سطور من 100 لـ 10 مليون.'] : say[i]}>
      <${Chips} items=${COP.map(p => p[0])} on=${COP.findIndex(p => p[2] === u && read(p[1], 0, 1e9) === v && p[3] === m)} pick=${j => { setS(COP[j][1]); setU(COP[j][2]); setM(COP[j][3]); }} />
      <div className="sev11-in"><span>Size</span><${Box} v=${s} set=${setS} label="Size of the program" bad=${v == null} /><${Chips} items=${['LOC', 'KLOC']} on=${u} pick=${setU} /></div>
      <${Chips} items=${CO.map(c => c[0])} on=${m} pick=${setM} />
      <${Steps} rows=${rows} on=${i} pick=${setI} /></${Frame}>`;
  }

  /* ── section 10: one size, three models ── */
  function Three({ ar }) {
    const S = [10, 20, 40, 400], [k, setK] = useState(3), R = [0, 1, 2].map(m => cocomo(S[k], m));
    const grp = (h, key) => { const mx = Math.max(...R.map(r => r[key])); return html`<p className="sev11-hd">${h}</p><div className="sev11-br">${R.map((r, m) => html`<${React.Fragment} key=${m}><span>${CO[m][0]}</span><i style=${{ '--p': (r[key] / mx).toFixed(3) }}>${n2(r[key])}</i></${React.Fragment}>`)}</div>`; };
    return html`<${Frame} ar=${ar} cap=${[`From organic to embedded the effort is ${n2(R[2].E / R[0].E, 1)} times larger, but the <b>time is almost the same</b>. The difference goes into persons.`, 'من organic لـ embedded الجهد بيكبر جامد، بس <b>الوقت تقريبًا واحد</b>. الفرق بيروح في عدد الأشخاص.']}>
      <${Chips} items=${S.map(x => x + ' KLOC')} on=${k} pick=${setK} />
      ${grp('Effort E (PM)', 'E')}${grp('Time TDEV (months)', 'T')}${grp('Persons E / T', 'P')}</${Frame}>`;
  }

  /* ── section 11: SEL against Walston-Felix. Invert the given one to get L, then use L in the other ── */
  const SW = [['SEL', '1.4', '0.93', '4.6', '0.26'], ['Walston-Felix', '5.2', '0.91', '4.1', '0.36']];
  function SelWf({ ar }) {
    const PS = [['E = 50', '50', 0], ['D = 50', '50', 1], ['E = 100', '100', 0]];
    const [s, setS] = useState('50'), [g, setG] = useState(0), v = read(s, 1, g ? 100 : 10000);
    const R = SW.map(([, a, b, c, d]) => { const L = v == null ? NaN : (v / (g ? +c : +a)) ** (1 / (g ? +d : +b)); return { L, o: g ? +a * L ** +b : +c * L ** +d }; });
    const cap = v == null ? [g ? 'Type a duration from 1 to 100 months.' : 'Type an effort from 1 to 10,000 PM.', g ? 'اكتب مدة من 1 لـ 100 شهر.' : 'اكتب جهد من 1 لـ 10000 شخص-شهر.']
      : R[0].L > R[1].L ? [`For the same ${g ? 'duration' : 'effort'}, SEL gives <b>more code</b>${R[0].o > R[1].o ? (g ? ' and a <b>larger effort</b>' : ' and a <b>longer duration</b>') : ''}.`, `لنفس ${g ? 'المدة' : 'الجهد'}، الـ SEL بيدي <b>كود أكتر</b>${R[0].o > R[1].o ? (g ? ' و<b>جهد أكبر</b>' : ' و<b>مدة أطول</b>') : ''}.`]
      : ['At this value Walston-Felix gives more code than SEL.', 'عند الرقم ده الـ Walston-Felix هو اللي بيدي كود أكتر.'];
    return html`<${Frame} ar=${ar} cap=${cap}>
      <${Chips} items=${PS.map(p => p[0])} on=${PS.findIndex(p => p[2] === g && +p[1] === v)} pick=${j => { setS(PS[j][1]); setG(PS[j][2]); }} />
      <div className="sev11-in"><span>Given</span><${Chips} items=${['E (PM)', 'D (months)']} on=${g} pick=${setG} /><${Box} v=${s} set=${setS} label=${g ? 'Duration in months' : 'Effort in person-months'} bad=${v == null} /></div>
      ${SW.map(([n, a, b, c, d], m) => html`<${React.Fragment} key=${m}><p className="sev11-hd">${n}</p><div className="sev11-st">
        <div>L = (${raw(v)} / ${g ? c : a})<sup>(1/${g ? d : b})</sup><b>= ${n2(R[m].L)} KLOC</b></div>
        <div>${g ? 'E' : 'D'} = ${g ? a : c} × (${n2(R[m].L)})<sup>${g ? b : d}</sup><b>= ${n2(R[m].o)} ${g ? 'PM' : 'months'}</b></div></div></${React.Fragment}>`)}</${Frame}>`;
  }

  /* ── section 12: W, N1, N2, E and N0 in the order of the exam ── */
  function Complexity({ ar }) {
    const PS = [['exam question', [16, 24, 16, 94]], ['our example', [8, 16, 5, 7]]], NM = ['n1', 'n2', 'V(G)', 'P'];
    const [c, setC] = useState(PS[0][1].map(String)), [i, setI] = useState(0), v = c.map((s, j) => read(s, j > 2 ? 0 : 1, 9999, true)), ok = v.every(x => x != null), [n1, n2n, V, P] = ok ? v : [NaN, NaN, NaN, NaN];
    const lg = Math.log2, W = V + P, N1 = n1 * lg(n1), N2 = n2n * lg(n2n), l = lg(n1 + n2n), E = n1 * N2 * (N1 + N2) * l / (2 * n2n), e = E ** (2 / 3), w = .559 * W ** 1.177, N0 = e / 3000 * w, z = x => isFinite(x) ? raw(Math.round(x * 100) / 100) : '?';
    const rows = [[`W = ${raw(V)} + ${raw(P)}`, z(W)], [`N1 = ${raw(n1)} × log<sub>2</sub>(${raw(n1)})`, z(N1)], [`N2 = ${raw(n2n)} × log<sub>2</sub>(${raw(n2n)})`, z(N2)], [`E = ${raw(n1)}×${z(N2)}×${z(N1 + N2)}×${n2(l, 3)} / ${raw(2 * n2n)}`, n2(E, 1)], [`E<sup>(2/3)</sup> = ${n2(E, 1)}<sup>(2/3)</sup>`, n2(e)], [`0.559 × ${raw(W)}<sup>1.177</sup>`, n2(w)], [`N0 = (${n2(e)} / 3000) × ${n2(w)}`, n2(N0, 1)]];
    const say = [['<b>W</b> is the structural measure ‡: V(G) plus the number of loops.', 'الـ <b>W</b> هو الـ structural ‡: رقم McCabe زائد عدد الـ loops.'], ['<b>N1</b> uses the distinct <b>operators</b>. On a calculator: log(n1) / log(2).', 'الـ <b>N1</b> من الـ <b>operators</b>. وعلى الآلة: اقسم log على log(2)‎.'], ['<b>N2</b> uses the distinct <b>operands</b>.', 'الـ <b>N2</b> من الـ <b>operands</b>.'],
      ['<b>E</b> is the text measure ‡. The last factor is log<sub>2</sub>(n1 + n2); divide everything by 2 × n2.', 'الـ <b>E</b> هو الـ text ‡. اقسم حاصل الضرب <b>كله</b> على 2 في n2.'], ['Put brackets round <b>2/3</b> on the calculator.', 'حط <b>2/3</b> جوه أقواس على الآلة.'], ['This is <b>a W<sup>b</sup></b>, with a = 0.559 and b = 1.177.', 'ده الجزء التاني من المعادلة: الـ a في W أُس b.'], ['<b>N0</b>: the theoretical number of initial errors.', 'الـ <b>N0</b>: العدد النظري للأخطاء الأولية.']];
    return html`<${Frame} ar=${ar} cap=${ok ? say[i] : ['Type whole numbers: n1, n2 and V(G) from 1, P from 0.', 'اكتب أرقام صحيحة: الـ P ممكن تبقى صفر، والباقي من 1.']}>
      <${Chips} items=${PS.map(p => p[0])} on=${PS.findIndex(p => p[1].every((x, j) => x === v[j]))} pick=${j => setC(PS[j][1].map(String))} />
      <div style=${{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0,1fr))', gap: '5px', margin: '0 0 7px', textAlign: 'center', font: '600 12.5px/1.3 var(--body)' }}>${NM.map((n, j) => html`<label key=${j}>${n}<${Box} v=${c[j]} set=${x => setC(c.map((y, h) => h === j ? x : y))} label=${n} bad=${v[j] == null} /></label>`)}</div>
      <${Steps} rows=${rows} on=${i} pick=${setI} /></${Frame}>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'se-11-cube': Cube, 'se-11-fpcount': FpCount, 'se-11-fpadjust': FpAdjust, 'se-11-expected': Expected, 'se-11-putnam': Putnam, 'se-11-cocomo': Cocomo, 'se-11-three': Three, 'se-11-sel': SelWf, 'se-11-complexity': Complexity });
})();

/* ── part L12 ── */
/* ── part L12 ── */
// Software Engineering visuals, Lecture 12 (software testing). Everything comes from the lecture's notes; our own examples say so.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar } = window.FIGKIT;
  const CSS = `
.sev12-w{ max-width:440px; margin:0 auto; color:var(--ink); font-size:.84rem; line-height:1.32; }
.sev12-w p{ margin:0; }
.sev12-tabs{ display:grid; gap:5px; margin-bottom:8px; }
.sev12-tabs button, .sev12-act{ font:700 .8rem/1.2 var(--body); min-height:34px; padding:4px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.sev12-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.sev12-act{ padding:4px 10px; border-color:var(--fig-k); }
.sev12-act[aria-pressed="true"]{ background:color-mix(in srgb, var(--fig-k) 20%, var(--paper)); box-shadow:0 0 0 1px var(--fig-k); }
.sev12-g{ display:grid; gap:6px; align-items:stretch; }
.sev12-bx{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:5px 6px; text-align:center; min-width:0; overflow-wrap:break-word; transition:background .35s, border-color .35s; }
.sev12-bx b{ display:block; } .sev12-bx small{ display:block; font-size:.76rem; line-height:1.3; color:var(--graphite); }
.sev12-bx.sev12-on{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 17%, var(--paper)); box-shadow:0 0 0 1px var(--fig-k); }
.sev12-bx.sev12-ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 14%, var(--paper)); box-shadow:0 0 0 1px var(--ok); }
.sev12-bx.sev12-bad{ border-color:var(--pen); background:color-mix(in srgb, var(--pen) 11%, var(--paper)); box-shadow:0 0 0 1px var(--pen); }
.sev12-bx.sev12-dash{ border-style:dashed; color:var(--graphite); }
.sev12-dn{ text-align:center; line-height:1; padding:3px 0; font-size:.8rem; color:var(--graphite); } .sev12-dn.sev12-on{ color:var(--fig-k); font-weight:800; }
.sev12-code{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper-2); overflow:hidden; padding:3px 0; }
.sev12-code > div{ font:600 12px/1.55 var(--mono); white-space:pre; padding:0 7px; color:var(--ink); }
.sev12-code > div.sev12-on{ background:color-mix(in srgb, var(--fig-k) 22%, var(--paper)); } .sev12-code > div.sev12-bad{ background:color-mix(in srgb, var(--pen) 18%, var(--paper)); } .sev12-code > div.sev12-ok{ background:color-mix(in srgb, var(--ok) 18%, var(--paper)); }
.sev12-t{ border:1.5px solid var(--line); border-radius:8px; overflow:hidden; background:var(--paper); margin-top:7px; }
.sev12-r{ display:grid; } .sev12-r > span{ padding:2px 6px; font-size:.78rem; line-height:1.45; border-top:1px solid var(--line); min-width:0; white-space:nowrap; }
.sev12-r.sev12-h > span{ font-weight:700; color:var(--graphite); border-top:0; background:var(--paper-2); }
.sev12-r.sev12-on > span{ background:color-mix(in srgb, var(--fig-k) 20%, var(--paper)); font-weight:700; }
.sev12-r.sev12-ok > span{ background:color-mix(in srgb, var(--ok) 14%, var(--paper)); }
.sev12-r.sev12-bad > span{ background:color-mix(in srgb, var(--pen) 14%, var(--paper)); font-weight:700; }
.sev12-say{ min-height:34px; display:grid; place-items:center; text-align:center; font-weight:700; margin-top:7px !important; }
.sev12-say.sev12-k{ color:var(--fig-k); } .sev12-say.sev12-bad{ color:var(--pen); } .sev12-say.sev12-ok{ color:var(--ok); }
.sev12-row{ display:flex; flex-wrap:wrap; gap:5px; justify-content:center; align-items:center; margin-top:7px; }
.sev12-in{ width:84px; min-height:34px; font:700 16px/1.2 var(--mono); text-align:center; border:1.5px solid var(--fig-k); border-radius:8px; background:var(--paper); color:var(--ink); }
@media (prefers-reduced-motion: reduce){ .sev12-bx{ transition:none; } }
`;
  if (!document.getElementById('sev12-css')) { const s = document.createElement('style'); s.id = 'sev12-css'; s.textContent = CSS; document.head.appendChild(s); }
  // a box with a state: '' plain, 'on' active, 'ok' good, 'bad' wrong, 'dash' not there yet
  const Bx = ({ s, children, st }) => html`<div className=${'sev12-bx' + (s ? ' sev12-' + s : '')} style=${st || null}>${children}</div>`;
  const G = ({ c, children, gap }) => html`<div className="sev12-g" style=${{ gridTemplateColumns: c, gap: gap || null }}>${children}</div>`;
  const Dn = ({ on, children }) => html`<div className=${'sev12-dn' + (on ? ' sev12-on' : '')}>${children || '↓'}</div>`;
  const Say = ({ s, children }) => html`<p className=${'sev12-say' + (s ? ' sev12-' + s : '')}>${children}</p>`;
  const Tabs = ({ items, v, set, two }) => html`<div className="sev12-tabs" style=${{ gridTemplateColumns: `repeat(${two ? 2 : items.length}, minmax(0,1fr))` }}>${items.map((x, j) => html`<button key=${j} aria-pressed=${String(v === j)} onClick=${() => set(j)}>${x}</button>`)}</div>`;
  const Code = ({ lines, mark = {} }) => html`<div className="sev12-code">${lines.map((l, j) => html`<div key=${j} className=${mark[j] ? 'sev12-' + mark[j] : ''}>${l}</div>`)}</div>`;
  const Tb = ({ cols, head, rows, st }) => html`<div className="sev12-t"><div className="sev12-r sev12-h" style=${{ gridTemplateColumns: cols }}>${head.map((h, j) => html`<span key=${j}>${h}</span>`)}</div>
    ${rows.map((r, i) => html`<div key=${i} className=${'sev12-r' + (st && st(r, i) ? ' sev12-' + st(r, i) : '')} style=${{ gridTemplateColumns: cols }}>${r.map((c, j) => html`<span key=${j}>${c}</span>`)}</div>`)}</div>`;
  const Fg = ({ ar, steps, i, ctl, children }) => html`<figure className="fig"><div className="fig-stage"><div className="sev12-w" dir="ltr">${children}</div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;

  /* ── section 1: test, fail, debug, test again (our small program) ── */
  function Loop({ ar }) {
    const steps = [
      { en: 'The rule (ours): <b>50 or more passes</b>. Test 70: the output is the expected one.', ar: 'القاعدة (من عندنا): <b>من 50 وفوق ناجح</b>. جربنا 70 والناتج زي المتوقع.' },
      { en: 'Test 30: right again. Is the program correct? <b>We do not know.</b>', ar: 'جربنا 30 وطلع صح برضه. يبقى البرنامج سليم؟ <b>منعرفش</b>.' },
      { en: 'Test 50: wrong output. <b>Testing</b> has established the <b>existence</b> of an error.', ar: 'جربنا 50 وطلع غلط. الـ <b>testing</b> أثبت إن <b>فيه خطأ</b>، وبس.' },
      { en: '<b>Debugging</b>, part 1: <b>locate</b> the error. It is in the condition.', ar: 'الـ <b>debugging</b> أول جزء: <b>نلاقي المكان</b>. الغلطة في الشرط.' },
      { en: '<b>Debugging</b>, part 2: <b>correct</b> the code.', ar: 'الـ <b>debugging</b> تاني جزء: <b>نصلح الكود</b>.' },
      { en: '<b>Test again</b> ‡, old tests too. No failure now, but that is still not a proof.', ar: '<b>نختبر تاني</b> ‡ وبالقديم كمان. مفيش مشكلة ظهرت، بس ده برضه مش إثبات.' }];
    const [i, ctl] = useSteps(6, 4200), fixed = i > 3, run = x => (fixed ? x >= 50 : x > 50) ? 'pass' : 'fail', want = x => x >= 50 ? 'pass' : 'fail';
    const shown = i === 5 ? 3 : i === 4 ? 0 : Math.min(3, i + 1), rows = [70, 30, 50].map((x, j) => j < shown ? [String(x), want(x), run(x), run(x) === want(x) ? '✓' : '✗ failed'] : [String(x), want(x), '', '']);
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>
      <${Code} lines=${['string grade(int x) {', '  if (x ' + (fixed ? '>=' : '>') + ' 50) return "pass";', '  return "fail";', '}']} mark=${i === 3 ? { 1: 'bad' } : i === 4 ? { 1: 'ok' } : {}} />
      <${Tb} cols="1fr 1.3fr 1fr 1.2fr" head=${['Input', 'Expected', 'Output', '']} rows=${rows} st=${r => r[3] === '✓' ? 'ok' : r[3] ? 'bad' : ''} />
      <${Say} s=${['k', 'k', 'bad', 'bad', 'ok', 'ok'][i]}>${['Testing', 'Testing', 'Testing: an error exists', 'Debugging: locate', 'Debugging: correct', 'Testing again'][i]}</${Say}></${Fg}>`;
  }

  /* ── section 2: the V, one pair at a time ── */
  const V = [['Requirements specifications', 'Acceptance test', 'Acceptance test plan'], ['Functional specifications', 'System test', 'System test plan'], ['System design', 'Integration test', 'Integration test plan'], ['Unit design', 'Unit test', 'Test cases']];
  function VModel({ ar }) {
    const steps = [
      { en: 'The left arm goes <b>down</b>, from requirements to code. It carries the word <b>Verification</b>.', ar: 'الدراع الشمال <b>نازل</b> من المتطلبات للكود، ومكتوب عليه <b>Verification</b>.' },
      { en: 'The requirements give the <b>acceptance test plan</b>. The <b>customers</b> perform this test.', ar: 'المتطلبات بتطلع الـ <b>acceptance test plan</b>. والاختبار ده بيعمله <b>العميل</b>.' },
      { en: 'Functional specifications give the <b>system test plan</b>: does the system perform adequately in a production setting?', ar: 'الـ functional specifications بتطلع الـ <b>system test plan</b>: هل السيستم أداؤه كويس في بيئة التشغيل؟' },
      { en: 'System design gives the <b>integration test plan</b>: errors that occur in <b>interfaces</b>.', ar: 'الـ system design بيطلع الـ <b>integration test plan</b>: أخطاء الـ <b>interfaces</b>.' },
      { en: 'Unit design gives the <b>test cases</b> of the unit test: faults that occur when <b>writing code</b>.', ar: 'الـ unit design بيطلع الـ <b>test cases</b> بتاعة الـ unit test: أخطاء <b>كتابة الكود</b>.' },
      { en: 'The right arm goes <b>up</b>, from code to acceptance. It carries the word <b>Validation</b>.', ar: 'الدراع اليمين <b>طالع</b> من الكود للـ acceptance، ومكتوب عليه <b>Validation</b>.' }];
    const [i, ctl] = useSteps(6, 4600), at = i > 0 && i < 5 ? i - 1 : -1;
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>
      <${G} c="1fr 1fr"><${Dn} on=${i === 0}>↓ Verification</${Dn}><${Dn} on=${i === 5}>Validation ↑</${Dn}></${G}>
      <${G} c="1fr" gap="5px">${V.map((r, j) => html`<div key=${j} className="sev12-g" style=${{ gridTemplateColumns: '1.15fr 18px 1fr', gap: '3px', padding: '0 ' + j * 7 + 'px', alignItems: 'center' }}>
        <${Bx} s=${j === at || i === 0 ? 'on' : ''} st=${{ padding: '4px 3px' }}>${r[0]}</${Bx}><${Dn} on=${j === at}>⇢</${Dn}><${Bx} s=${j === at || i === 5 ? 'ok' : ''} st=${{ padding: '4px 3px' }}>${r[1]}</${Bx}></div>`)}</${G}>
      <div style=${{ width: '34%', margin: '5px auto 0' }}><${Bx} s=${i === 0 ? 'on' : i === 5 ? 'ok' : ''}><b>Code</b></${Bx}></div>
      <${Say} s="k">${at >= 0 ? '⇢ ' + V[at][2] : i ? 'From code up to acceptance' : 'From requirements down to code'}</${Say}></${Fg}>`;
  }

  /* ── section 3: the five stages on a student registration system (ours) ── */
  function Stages({ ar }) {
    const steps = [
      { en: '<b>1. Function (unit) testing:</b> <code>calcFees()</code> alone. One clear specification, not dependent on functions at the same level.', ar: 'المرحلة الأولى <b>function (unit) testing</b>: دالة <code>calcFees()</code> لوحدها، بـ specification واحدة واضحة ومن غير اعتماد على اللي في مستواها.' },
      { en: '<b>2. Module testing:</b> Payment as a <b>stand-alone entity</b>, without the other modules. Its functions may cooperate.', ar: 'المرحلة التانية <b>module testing</b>: الـ Payment <b>لوحده</b> من غير باقي الـ modules. والـ functions اللي جواه ممكن تتعاون.' },
      { en: '<b>3. Sub-system testing:</b> modules together. Look at the <b>interface</b>; the modules are assumed correct.', ar: 'المرحلة التالتة <b>sub-system testing</b>: الـ modules مع بعض. بص على الـ <b>interface</b>، وافترض إن كل module صح.' },
      { en: '<b>4. System (integration) testing:</b> the <b>entire system</b>. Functions and <b>dynamic characteristics</b> must match the requirements.', ar: 'المرحلة الرابعة <b>system (integration) testing</b>: السيستم <b>كله</b>. الوظايف والـ <b>dynamic characteristics</b> لازم يطابقوا المتطلبات.' },
      { en: '<b>5. Acceptance testing:</b> with <b>real data</b>. It demonstrates errors in the <b>system requirement definition</b>.', ar: 'المرحلة الخامسة <b>acceptance testing</b>: ببيانات <b>حقيقية</b>. بتكشف أخطاء في <b>تعريف المتطلبات</b>.' }];
    const [i, ctl] = useSteps(5, 4800), fn = { fontFamily: 'var(--mono)', fontSize: '12px', padding: '3px 2px' };
    const Mod = (name, fs, s, f0) => html`<${Bx} s=${s}><b>${name}</b><${G} c="1fr" gap="4px">${fs.map((f, j) => html`<${Bx} key=${j} s=${f0 && j === 0 ? 'on' : ''} st=${fn}>${f}</${Bx}>`)}</${G}></${Bx}>`;
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>
      <${Bx} s=${i === 4 ? 'on' : 'dash'}><b>Student affairs office</b><small>${i === 4 ? 'real students of this term ↓' : 'not used yet'}</small></${Bx}><div style=${{ height: '6px' }}></div>
      <${Bx} s=${i > 2 ? 'on' : ''}><small>the entire system</small>
        <${Bx} s=${i === 2 ? 'on' : ''}><small>sub-system</small>
          <${G} c="1fr 1fr">${Mod('Payment', ['calcFees()', 'receipt()'], i === 1 ? 'on' : '', i === 0)}${Mod('Registration', ['addCourse()', 'checkSeats()'], '', false)}</${G}>
          <${Dn} on=${i === 2}>↔ interface: registered hours</${Dn}></${Bx}>
        <div style=${{ height: '5px' }}></div><${Bx} s=${i > 2 ? '' : 'dash'}><small>another sub-system</small><b>Results</b></${Bx}></${Bx}>
      <${Say} s="k">${(i + 1) + '. ' + ['One function', 'One module', 'The interface between modules', 'Everything together', 'Real data'][i]}</${Say}></${Fg}>`;
  }

  /* ── section 6: the three things a stub can do; netPay is computed ── */
  const KIND = [
    { tab: 'Simplified', line: () => '  return 100;', en: 'This stub is a <b>very simplified version</b>: a fixed 100.', ar: 'الـ stub ده <b>نسخة مبسطة جدًا</b>: دايمًا 100.' },
    { tab: 'Random', line: () => '  return rand() % 1000;', en: 'This stub returns a <b>random value of the correct type</b> (a double).', ar: 'الـ stub ده بيرجع <b>قيمة عشوائية من النوع الصح</b> (double).' },
    { tab: 'Ask tester', line: () => '  double t; cin >> t; return t;', en: 'This stub <b>interacts with the tester</b>, who inputs an appropriate value. Pick one.', ar: 'الـ stub ده <b>بيسأل الـ tester</b> يدخل قيمة مناسبة. اختار واحدة.' }];
  function StubRun({ ar, k, tabs }) {
    const K = KIND[k], [v, setV] = useState([100, 320, 250][k]), sal = 5000;
    const steps = [{ en: 'We want to test <code>netPay</code> now. It calls <code>getTax</code>.', ar: 'عايزين نختبر <code>netPay</code> دلوقتي، وهي بتنادي على <code>getTax</code>.' },
      { en: 'The real <code>getTax</code> is <b>not written yet</b>. A <b>stub</b> stands in its place.', ar: 'الـ <code>getTax</code> الحقيقية <b>لسه ماتكتبتش</b>. فحطينا مكانها <b>stub</b>.' },
      { en: K.en, ar: K.ar }, { en: 'So <code>netPay</code> can be tested before the lower level exists ‡ (our example).', ar: 'وكده اختبرنا <code>netPay</code> قبل ما المستوى اللي تحت يتكتب ‡ (مثال من عندنا).' }];
    const [i, ctl] = useSteps(4, 4200);
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>${tabs}
      <${Bx} s=${i === 0 ? 'on' : i === 3 ? 'ok' : ''}><small>module under test</small><b>${'netPay(' + sal + ')' + (i === 3 ? ' = ' + sal + ' - ' + v + ' = ' + (sal - v) : '')}</b></${Bx}>
      <${Dn} on=${i === 1 || i === 2}>${i > 1 ? '↑ returns ' + v : '↓ calls getTax'}</${Dn}>
      <${Bx} s=${i === 0 ? 'dash' : i < 3 ? 'on' : ''}><small>${i === 0 ? 'lower level' : 'lower level, simulated'}</small><b>${i === 0 ? 'getTax: not written yet' : 'STUB for getTax'}</b></${Bx}>
      <div style=${{ height: '6px' }}></div><${Code} lines=${['double getTax(double salary) {', K.line(), '}']} mark=${i === 2 ? { 1: 'on' } : {}} />
      <div className="sev12-row" style=${{ minHeight: '34px' }}>${k === 1 ? html`<button className="sev12-act" onClick=${() => setV(Math.floor(Math.random() * 1000))}>Another random value</button>` : k === 2 ? [0, 250, 900].map(x => html`<button key=${x} className="sev12-act" aria-pressed=${String(v === x)} onClick=${() => setV(x)}>${x}</button>`) : html`<span style=${{ color: 'var(--graphite)' }}>always the same value</span>`}</div></${Fg}>`;
  }
  function Stub({ ar }) {
    const [k, setK] = useState(0);
    return html`<${StubRun} key=${k} ar=${ar} k=${k} tabs=${html`<${Tabs} items=${KIND.map(x => x.tab)} v=${k} set=${setK} />`} />`;
  }

  /* ── section 7: the same tree tested from the top or from the bottom ── */
  // state of [sub-system, module A, module B, functions of A, functions of B] at each step: t = under test, r = real and tested, s = stub, n = not there yet, d = driver calls it
  const ORD = [
    { st: ['tssnn', 'rtsss', 'rrtss', 'rrrtt'], show: [1, 1, 1, 1],
      en: ['Start at the <b>sub-system level</b>. Its modules are <b>stubs</b>. Design errors up here are seen <b>early</b>.', 'Now a module is tested in the same way: <b>its functions are stubs</b>.', 'Then the next module.', 'Finally the functions are <b>replaced by the actual code</b> and tested.'],
      ar: ['نبدأ من <b>الـ sub-system</b> فوق، والـ modules تحته <b>stubs</b>. أخطاء التصميم هنا بتبان <b>بدري</b>.', 'بعده module بنفس الطريقة: <b>الـ functions بتاعته stubs</b>.', 'وبعده الـ module اللي عليه الدور.', 'وفي الآخر نحط <b>الكود الحقيقي</b> للـ functions ونجربه.'] },
    { st: ['nnntt', 'ntnrr', 'nrtrr', 'trrrr'], show: [0, 0, 0, 1],
      en: ['Start with the <b>functions</b>, each one individually. A <b>driver</b> calls them ‡. The output is easy to observe.', 'Integrate functions into a <b>module</b> and test it.', 'Then the next module. There is still <b>no working program</b> to show.', 'Finally the <b>sub-system</b>. A design error up here is found <b>late</b>: rewriting and retesting below.'],
      ar: ['نبدأ بالـ <b>functions</b> واحدة واحدة، وفيه <b>driver</b> بيناديهم ‡. والناتج سهل يتشاف.', 'نجمع الـ functions في <b>module</b> ونجربه.', 'وبعده الـ module التاني. ولسه <b>مفيش برنامج شغال</b> نوريه.', 'وفي الآخر الـ <b>sub-system</b>. غلطة تصميم هنا بتبان <b>متأخر</b>، فنعيد كتابة واختبار اللي تحت.'] }];
  const STN = { t: ['on', 'testing now'], r: ['ok', 'tested ✓'], s: ['dash', 'stub'], n: ['', 'not yet'] };
  function OrdRun({ ar, o, tabs }) {
    const steps = o.en.map((e, j) => ({ en: e, ar: o.ar[j] })), [i, ctl] = useSteps(4, 4600), S = j => STN[o.st[i][j]];
    const B = (name, j) => html`<${Bx} s=${S(j)[0]} st=${o.st[i][j] === 'n' ? { opacity: .6 } : null}><b>${name}</b><small>${S(j)[1]}</small></${Bx}>`;
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>${tabs}
      <div style=${{ width: '56%', margin: '0 auto' }}>${B('Sub-system', 0)}</div><${Dn}>↙ ↘</${Dn}>
      <${G} c="1fr 1fr">${B('Payment', 1)}${B('Registration', 2)}<${Dn} /><${Dn} />${B('2 functions', 3)}${B('2 functions', 4)}</${G}>
      <${Say} s=${o.show[i] ? 'ok' : 'bad'}>${o.show[i] ? 'Working version to show: yes' : 'Working version to show: not yet'}</${Say}></${Fg}>`;
  }
  function Order({ ar }) {
    const [k, setK] = useState(0);
    return html`<${OrdRun} key=${k} ar=${ar} o=${ORD[k]} tabs=${html`<${Tabs} items=${['Top-down', 'Bottom-up']} v=${k} set=${setK} />`} />`;
  }

  /* ── section 9: the partitions and boundary values of a range, computed ── */
  const isInt = s => /^[+-]?\d{1,9}$/.test(s);
  const RANGES = [
    { tab: 'Exam: how many', a: 5, b: 5, mid: null, what: 'number of inputs' }, { tab: 'Exam: each value', a: 100, b: 999, mid: 500, what: 'value of one input' },
    { tab: 'Ours: how many', a: 3, b: 8, mid: 5, what: 'number of inputs' }, { tab: 'Ours: each value', a: 1000, b: 9999, mid: 5500, what: 'value of one input' }];
  const valuesOf = r => r.a === r.b ? [r.a - 1, r.a, r.b + 1] : [r.a - 1, r.a, r.mid, r.b, r.b + 1];
  const zone = (r, x) => x < r.a ? 0 : x > r.b ? 2 : 1;
  function PartRun({ ar, r, tabs }) {
    const [txt, setTxt] = useState(String(r.a)), t = txt.trim(), ok = isInt(t), z = ok ? zone(r, +t) : -1, vals = valuesOf(r);
    const cap = !ok ? { en: 'Not an integer: this is one more <b>invalid</b> input. The program must reject it.', ar: 'ده مش integer، يبقى input <b>invalid</b> كمان ولازم البرنامج يرفضه.' }
      : z === 1 ? { en: '<b>Valid</b> partition: the program should <b>accept</b> it.' + (+t === r.a || +t === r.b ? ' It is a <b>boundary</b>, so test it.' : ' One middle value stands for the whole group.'), ar: 'المجموعة الـ <b>valid</b>: البرنامج لازم <b>يقبله</b>.' + (+t === r.a || +t === r.b ? ' وده على <b>الحد</b> فلازم يتجرب.' : ' قيمة واحدة من النص تكفي عن المجموعة.') }
        : { en: '<b>Invalid</b> partition, ' + (z ? 'above' : 'below') + ' the range: the program should <b>reject</b> it.' + (+t === r.a - 1 || +t === r.b + 1 ? ' It is just outside the <b>boundary</b>.' : ''), ar: 'مجموعة <b>invalid</b> ' + (z ? 'فوق' : 'تحت') + ' الـ range: البرنامج لازم <b>يرفضه</b>.' + (+t === r.a - 1 || +t === r.b + 1 ? ' وده لازق في <b>الحد</b> من بره.' : '') };
    const Z = (j, name, rng) => html`<${Bx} s=${z === j ? (j === 1 ? 'ok' : 'bad') : ''}><small>${name}</small><b>${rng}</b></${Bx}>`;
    return html`<figure className="fig"><div className="fig-stage"><div className="sev12-w" dir="ltr">${tabs}
      <p style=${{ textAlign: 'center', fontWeight: 700, marginBottom: '6px' }}>${r.what + ': ' + (r.a === r.b ? 'exactly ' + r.a : r.a + ' to ' + r.b)}</p>
      <${G} c="1fr 1.25fr 1fr" gap="4px">${Z(0, 'invalid', 'under ' + r.a)}${Z(1, 'valid', r.a === r.b ? String(r.a) : r.a + '-' + r.b)}${Z(2, 'invalid', 'over ' + r.b)}</${G}>
      <p style=${{ textAlign: 'center', margin: '8px 0 0' }}>Test values: tap them</p>
      <div className="sev12-row" style=${{ marginTop: '4px' }}>${vals.map(x => html`<button key=${x} className="sev12-act" style=${{ padding: '4px 6px', minWidth: '38px' }} aria-pressed=${String(ok && +t === x)} onClick=${() => setTxt(String(x))}>${x}</button>`)}</div>
      <div className="sev12-row"><label style=${{ display: 'flex', gap: '7px', alignItems: 'center' }}>Your own: <input className="sev12-in" inputMode="text" maxLength="9" value=${txt} onChange=${e => setTxt(e.target.value)} aria-label="Your own test value" /></label></div>
      <${Say} s=${z === 1 ? 'ok' : 'bad'}>${(t || '(empty)') + (z === 1 ? ': accept ✓' : ': reject ✗')}</${Say}></div></div><${Cap} ...${cap} showAr=${ar} /></figure>`;
  }
  function Partition({ ar }) {
    const [k, setK] = useState(1);
    return html`<${PartRun} key=${k} ar=${ar} r=${RANGES[k]} tabs=${html`<${Tabs} two=${true} items=${RANGES.map(r => r.tab)} v=${k} set=${setK} />`} />`;
  }

  /* ── section 9: the test cases of the exam question go through the two checks ── */
  const CASES = [[100, 250, 500, 750, 999], [100, 250, 500, 750], [100, 250, 500, 750, 999, 300], [99, 250, 500, 750, 999], [100, 250, 500, 750, 1000], [99, 250, 500, 750]];
  const badVal = x => x < 100 || x > 999;
  function Cases({ ar }) {
    const steps = [
      { en: 'Five inputs, all from 100 to 999, both <b>boundaries</b> included.', ar: 'خمس مدخلات كلهم من المجموعة الصح، ومعاهم <b>الحدين</b>.' },
      { en: 'Only <b>four</b> inputs. Every value is fine, the number is not.', ar: 'المدخلات <b>أربعة</b> بس. القيم كلها سليمة والعدد غلط.' },
      { en: '<b>Six</b> inputs: one more than allowed.', ar: 'المدخلات <b>ستة</b>، يعني واحد زيادة.' },
      { en: 'Five inputs, but <b>99</b> is just below the range.', ar: 'خمس مدخلات، بس فيهم <b>99</b> وده تحت الحد على طول.' },
      { en: 'Five inputs, but <b>1000</b> has four digits: just above the range.', ar: 'خمس مدخلات، بس فيهم <b>1000</b> وده أربع خانات، فوق الحد على طول.' },
      { en: 'A <b>bad</b> test case (ours): two things are wrong. The rejection does not tell which check worked. Test <b>one invalid thing at a time</b> ‡.', ar: 'دي test case <b>وحشة</b> (من عندنا): فيها غلطتين، فالرفض مش بيقول أنهي check اشتغل. خلي <b>غلطة واحدة في كل مرة</b> ‡.' }];
    const [i, ctl] = useSteps(6, 4400), c = CASES[i], n = c.length === 5, bad = c.filter(badVal), v = !bad.length, both = !n && !v;
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>
      <p style=${{ fontWeight: 700, textAlign: 'center', marginBottom: '6px' }}>${i === 5 ? 'Not like this' : 'Test case ' + (i + 1)}</p>
      <${G} c="repeat(3, 1fr)" gap="5px">${[0, 1, 2, 3, 4, 5].map(j => html`<${Bx} key=${j} s=${j >= c.length ? 'dash' : badVal(c[j]) || j > 4 ? 'bad' : ''}><b>${j < c.length ? c[j] : j > 4 ? '-' : 'missing'}</b></${Bx}>`)}</${G}><div style=${{ height: '7px' }}></div>
      <${G} c="1fr" gap="5px"><${Bx} s=${n ? 'ok' : 'bad'}>${'Number of inputs: ' + c.length + (n ? ' ✓' : ' ✗ (must be 5)')}</${Bx}><${Bx} s=${v ? 'ok' : 'bad'}>${'Each value 100 to 999: ' + (v ? '✓' : '✗ (' + bad.join(', ') + ')')}</${Bx}></${G}>
      <${Say} s=${n && v ? 'ok' : 'bad'}>${n && v ? 'Expected: accepted' : both ? 'Rejected. But why?' : 'Expected: rejected'}</${Say}></${Fg}>`;
  }

  /* ── section 13: an execution flow summarizer counts, statement by statement ── */
  const DATA = [70, 50, 95, 49];
  const count = xs => { const c = [0, 0, 0, 0]; xs.forEach(x => { c[0]++; c[1]++; if (x >= 50) c[2]++; else c[3]++; }); return c; };
  function Efs({ ar }) {
    const steps = [
      { en: '<b>Instrumentation part:</b> a counter is added at the beginning of the <b>loop</b>, of the <b>sequence</b> and of each side of the <b>decision</b>.', ar: 'الـ <b>instrumentation part</b>: بنزود عداد في أول الـ <b>loop</b> والـ <b>sequence</b> وكل ناحية من الـ <b>decision</b>.' },
      { en: 'Test 70. The counters on its path go up.', ar: 'اختبار 70. العدادات اللي في طريقه زادت.' }, { en: 'Test 50: the same path.', ar: 'اختبار 50 ماشي في نفس الطريق.' }, { en: 'Test 95: the same path again.', ar: 'اختبار 95 برضه نفس الطريق.' },
      { en: '<b>Display part:</b> it prints the counters. One is <b>0</b>: the fail branch was <b>never executed</b>.', ar: 'الـ <b>display part</b> بيطبع العدادات. فيه واحد <b>صفر</b>، يعني جزء الـ fail <b>ماتنفذش خالص</b>.' },
      { en: 'So design a new test for it: <b>49</b>, just below the boundary. Now every statement ran.', ar: 'يبقى نعمل اختبار جديد يشغله: <b>49</b>، تحت الحد على طول. وكده كل الجمل اتنفذت.' }];
    const [i, ctl] = useSteps(6, 4000), n = i === 5 ? 4 : Math.min(i, 3), c = count(DATA.slice(0, n)), p = n ? count(DATA.slice(0, n - 1)) : c, moved = i > 0 && i !== 4;
    const rows = [['for (int x : t)', 'loop'], ['  grade(x) { ... }', 'function'], ['  if (x >= 50) pass', 'decision: yes'], ['  else         fail', 'decision: no']];
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>
      <${G} c="repeat(4, 1fr)" gap="5px">${DATA.map((x, j) => html`<${Bx} key=${j} s=${j === n - 1 && moved ? 'on' : j < n ? 'ok' : 'dash'}><b>${j < 3 || i === 5 ? x : '?'}</b></${Bx}>`)}</${G}>
      <div className="sev12-t">${rows.map(([code, name], j) => { const hot = moved && c[j] > p[j], zero = i === 4 && !c[j]; return html`<div key=${j} className=${'sev12-r' + (zero ? ' sev12-bad' : hot ? ' sev12-on' : '')} style=${{ gridTemplateColumns: '1fr 44px' }}><span style=${{ whiteSpace: 'normal' }}><code style=${{ whiteSpace: 'pre', fontSize: '12px' }}>${code}</code><br/>${name}</span><span style=${{ fontWeight: 800, fontSize: '1.1rem', textAlign: 'center', alignSelf: 'stretch', display: 'grid', placeItems: 'center' }}>${c[j]}</span></div>`; })}</div>
      <${Say} s=${i === 4 ? 'bad' : i === 5 ? 'ok' : 'k'}>${i === 0 ? 'All counters start at 0' : i < 4 ? 'Test ' + DATA[n - 1] + ' → ' + (DATA[n - 1] >= 50 ? 'pass' : 'fail') : 'Counters: ' + c.join(' ')}</${Say}></${Fg}>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'se-12-loop': Loop, 'se-12-vmodel': VModel, 'se-12-stages': Stages, 'se-12-stub': Stub, 'se-12-order': Order, 'se-12-partition': Partition, 'se-12-cases': Cases, 'se-12-efs': Efs });
})();

/* ── part L13 ── */
/* ── part L13 ── */
// Software Engineering visuals, Lecture 13 (SQA and reviews). Everything comes from the lecture's notes; our own examples say so.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar } = window.FIGKIT;
  const CSS = `
.sev13-w{ max-width:440px; margin:0 auto; color:var(--ink); font-size:.84rem; line-height:1.32; }
.sev13-w p{ margin:0; }
.sev13-tabs{ display:grid; gap:5px; margin-bottom:8px; }
.sev13-tabs button, .sev13-act{ font:700 .8rem/1.2 var(--body); min-height:34px; padding:4px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.sev13-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.sev13-act{ width:34px; border-color:var(--fig-k); } .sev13-act:disabled{ opacity:.45; cursor:default; }
.sev13-g{ display:grid; gap:6px; align-items:stretch; }
.sev13-bx{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:4px 7px; text-align:center; min-width:0; overflow-wrap:break-word; transition:background .35s, border-color .35s; }
.sev13-bx b{ display:block; } .sev13-bx small{ display:block; font-size:.76rem; line-height:1.3; color:var(--graphite); }
.sev13-bx.sev13-l{ text-align:left; }
.sev13-bx.sev13-on{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 17%, var(--paper)); box-shadow:0 0 0 1px var(--fig-k); }
.sev13-bx.sev13-ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 14%, var(--paper)); }
.sev13-bx.sev13-bad{ border-color:var(--pen); background:color-mix(in srgb, var(--pen) 11%, var(--paper)); box-shadow:0 0 0 1px var(--pen); }
.sev13-bx.sev13-dash{ border-style:dashed; color:var(--graphite); }
.sev13-dn{ text-align:center; line-height:1; padding:3px 0; font-size:.8rem; color:var(--graphite); } .sev13-dn.sev13-on{ color:var(--fig-k); font-weight:800; } .sev13-dn.sev13-bad{ color:var(--pen); font-weight:800; }
.sev13-say{ min-height:36px; display:grid; place-items:center; text-align:center; font-weight:700; margin-top:6px !important; }
.sev13-say.sev13-k{ color:var(--fig-k); } .sev13-say.sev13-bad{ color:var(--pen); } .sev13-say.sev13-ok{ color:var(--ok); }
.sev13-job{ display:grid; grid-template-columns:20px 1fr; gap:6px; padding:2px 6px; border-radius:6px; font-size:.79rem; line-height:1.35; color:var(--graphite); }
.sev13-job.sev13-past{ color:var(--ink); } .sev13-job.sev13-on{ background:color-mix(in srgb, var(--fig-k) 18%, var(--paper)); color:var(--ink); font-weight:700; }
.sev13-svg{ display:block; width:100%; height:auto; max-width:330px !important; margin:0 auto; } .sev13-svg text{ fill:var(--ink); font:700 15px var(--body); }
.sev13-chip{ border:1px solid var(--line); border-radius:6px; padding:2px 5px; font-size:.74rem; line-height:1.25; display:grid; place-items:center; text-align:center; color:var(--graphite); min-width:0; }
.sev13-chip.sev13-on{ background:color-mix(in srgb, var(--fig-k) 22%, var(--paper)); border-color:var(--fig-k); color:var(--ink); font-weight:700; }
.sev13-row{ display:grid; grid-template-columns:1fr 34px 22px 34px 40px 34px; gap:5px; align-items:center; margin-bottom:5px; font-size:.8rem; } .sev13-row > span{ text-align:center; } .sev13-row > span:first-child{ text-align:left; font-weight:700; }
.sev13-code{ border:1.5px solid var(--line); border-radius:8px; overflow:hidden; font:600 .78rem/1.55 var(--mono); background:var(--paper); }
.sev13-code > div{ display:grid; grid-template-columns:22px 1fr; white-space:pre; } .sev13-code > div > i{ font-style:normal; color:var(--graphite); text-align:center; }
.sev13-code > div.sev13-bad{ background:color-mix(in srgb, var(--pen) 17%, var(--paper)); box-shadow:inset 3px 0 0 var(--pen); }
.sev13-bar{ display:grid; grid-template-columns:48px 1fr 62px; gap:7px; align-items:center; margin-bottom:6px; font-size:.8rem; }
.sev13-bar > div{ height:20px; border-radius:5px; background:color-mix(in srgb, var(--pen) 22%, var(--paper)); overflow:hidden; } .sev13-bar > div > i{ display:block; height:100%; background:var(--ok); transition:width .5s; }
@media (prefers-reduced-motion: reduce){ .sev13-bx, .sev13-bar > div > i{ transition:none; } }
`;
  if (!document.getElementById('sev13-css')) { const s = document.createElement('style'); s.id = 'sev13-css'; s.textContent = CSS; document.head.appendChild(s); }
  const Bx = ({ s, l, children }) => html`<div className=${'sev13-bx' + (s ? ' sev13-' + s : '') + (l ? ' sev13-l' : '')}>${children}</div>`;
  const G = ({ c, children, gap }) => html`<div className="sev13-g" style=${{ gridTemplateColumns: c, gap: gap || null }}>${children}</div>`;
  const Dn = ({ s, children }) => html`<div className=${'sev13-dn' + (s ? ' sev13-' + s : '')}>${children || '↓'}</div>`;
  const Say = ({ s, children }) => html`<p className=${'sev13-say' + (s ? ' sev13-' + s : '')}>${children}</p>`;
  const Tabs = ({ items, v, set }) => html`<div className="sev13-tabs" style=${{ gridTemplateColumns: `repeat(${items.length}, minmax(0,1fr))` }}>${items.map((x, j) => html`<button key=${j} aria-pressed=${String(v === j)} onClick=${() => set(j)}>${x}</button>`)}</div>`;
  const Fg = ({ ar, steps, i, ctl, children }) => html`<figure className="fig"><div className="fig-stage"><div className="sev13-w" dir="ltr">${children}</div></div>
      <${Cap} ...${steps[i]} showAr=${ar} />${ctl && html`<${Bar} steps=${steps} i=${i} ctl=${ctl} />`}</figure>`;
  const num = v => String(Math.round(v * 1e4) / 1e4);

  /* ── section 0: the umbrella over the whole process, with its seven jobs ── */
  const JOBS = [['Methods and tools', 'analysis, design, coding and testing <b>methods and tools</b>', '<b>طرق وأدوات</b> التحليل والتصميم والكود والاختبار'],
    ['Formal technical reviews', '<b>formal technical reviews</b> applied during <b>each</b> software engineering step', 'الـ <b>formal technical reviews</b> في <b>كل</b> خطوة'],
    ['Multi-tier testing strategy', 'a <b>multi-tier testing strategy</b>', 'استراتيجية اختبار على <b>كذا مستوى</b>'],
    ['Control of documents and changes', 'control of <b>software documentation</b> and the <b>changes</b> made to it', 'التحكم في <b>المستندات</b> وفي <b>التغييرات</b> عليها'],
    ['Compliance with standards', 'a procedure to assure <b>compliance with standards</b>', 'طريقة نتأكد بيها من <b>الالتزام بالـ standards</b>'],
    ['Measurement', '<b>measurement</b>', 'القياس، يعني <b>measurement</b>'], ['Record keeping', '<b>record keeping</b>', 'السجلات، يعني <b>record keeping</b>']];
  function Umbrella({ ar }) {
    const steps = [{ en: 'SQA is an <b>umbrella activity</b>: it covers the <b>whole process</b>, not one phase at the end.', ar: 'الـ SQA <b>نشاط مظلة</b>: مغطي <b>العملية كلها</b>، مش مرحلة في الآخر.' }]
      .concat(JOBS.map((j, k) => ({ en: 'Job ' + (k + 1) + ': ' + j[1] + '.', ar: 'الشغلانة رقم ' + (k + 1) + ': ' + j[2] + '.' })));
    const [i, ctl] = useSteps(8, 2800), ph = ['Analysis', 'Design', 'Coding', 'Testing'];
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>
      <svg className="sev13-svg" viewBox="0 0 310 62" role="img" aria-label="An umbrella named SQA"><path d="M8 54 Q155 -40 302 54 Q265 40 228 54 Q191 40 155 54 Q118 40 82 54 Q45 40 8 54 Z" fill="color-mix(in srgb, var(--fig-k) 24%, var(--paper))" stroke="var(--fig-k)" strokeWidth="2" /><text x="155" y="35" textAnchor="middle">SQA</text></svg>
      <${G} c="repeat(4, minmax(0,1fr))" gap="4px">${ph.map((p, j) => html`<div key=${j} className=${'sev13-chip' + (i === 0 || i === 1 || i === 2 ? ' sev13-on' : '')}>${p}</div>`)}</${G}>
      <div style=${{ marginTop: '7px' }}>${JOBS.map((j, k) => html`<div key=${k} className=${'sev13-job' + (k + 1 === i ? ' sev13-on' : k + 1 < i ? ' sev13-past' : '')}><span>${k + 1}</span><span>${j[0]}</span></div>`)}</div></${Fg}>`;
  }

  /* ── section 3: eleven factors, three groups, each with a small story (ours) ── */
  const FAC = [
    ['Operation', 'using the product', [
      ['Correctness', 'satisfies its <b>specification</b> and fulfills the customer\'s mission activity.', 'البرنامج مطابق للـ <b>specification</b> وبيحقق مهمة العميل.', 'The report has every field that was asked for'],
      ['Reliability', 'performs its intended function with <b>required precision</b>.', 'بيفضل يعمل شغله <b>بالدقة المطلوبة</b>.', 'It adds the marks correctly every day'],
      ['Efficiency', 'the amount of <b>computing resources and code</b> required.', 'قد إيه محتاج <b>موارد وكود</b>.', 'It runs well on a small old computer'],
      ['Integrity', 'access by <b>unauthorized</b> persons can be controlled.', 'بنتحكم في وصول الناس <b>غير المصرح لهم</b>.', 'A student cannot open the marks file'],
      ['Usability', 'the effort to <b>learn, operate, prepare input and interpret output</b>.', 'مجهود إنك <b>تتعلمه وتشغله وتجهز الـ input وتفهم الـ output</b>.', 'A new clerk works alone after one hour']]],
    ['Revision', 'changing the product', [
      ['Maintainability', 'the effort to <b>locate and fix an error</b>.', 'مجهود إنك <b>تلاقي غلطة وتصلحها</b>.', 'The wrong total was found in ten minutes'],
      ['Flexibility', 'the effort to <b>modify</b> an operational program.', 'مجهود إنك <b>تعدل</b> برنامج شغال.', 'Now add a new kind of discount'],
      ['Testability', 'the effort to <b>test</b> that it performs its intended function.', 'مجهود إنك <b>تختبره</b> وتتأكد إنه بيعمل المطلوب.', 'Each function can be tested alone']]],
    ['Transition', 'moving the product', [
      ['Portability', 'the effort to <b>transfer</b> it to another hardware or software environment.', 'مجهود إنك <b>تنقله</b> لجهاز أو نظام تاني.', 'Written on Windows, compiled on Linux'],
      ['Reusability', 'the extent to which it can be <b>reused in other applications</b>.', 'قد إيه ينفع <b>نستخدمه في برامج تانية</b>.', 'One date-picker class in three projects'],
      ['Interoperability', 'the effort to <b>couple one system to another</b>.', 'مجهود إنك <b>توصل سيستم بسيستم</b>.', 'Exam system sends marks to student affairs']]]];
  function FacRun({ ar, g, tabs }) {
    const L = g[2], steps = L.map(f => ({ en: '<b>' + f[0] + ':</b> ' + f[1], ar: 'الـ <b>' + f[0] + '</b>: ' + f[2] })), [i, ctl] = useSteps(L.length, 4000);
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>${tabs}
      <${Dn} s="on">${g[1]}: ${L.length} factors</${Dn}>
      <div style=${{ minHeight: '172px' }}><${G} c="1fr" gap="4px">${L.map((f, j) => html`<${Bx} key=${j} s=${j === i ? 'on' : ''}><b>${f[0]}</b></${Bx}>`)}</${G}></div>
      <${Say} s="k"><span><small style=${{ fontWeight: 500, fontSize: '.8rem' }}>Our example: </small>${L[i][3]}</span></${Say}></${Fg}>`;
  }
  function Factors({ ar }) {
    const [k, setK] = useState(0);
    return html`<${FacRun} key=${k} ar=${ar} g=${FAC[k]} tabs=${html`<${Tabs} items=${FAC.map(g => g[0])} v=${k} set=${setK} />`} />`;
  }

  /* ── section 4: F = c1 m1 + c2 m2 + c3 m3, computed (our grades and weights, as in the notes) ── */
  const MT = [['Simplicity', 8, 3], ['Modularity', 6, 5], ['Self-doc.', 4, 2]];   // weights in tenths, so the sum stays exact
  function Metric({ ar }) {
    const [g, setG] = useState(MT.map(m => m[1])), F = g.reduce((s, x, j) => s + x * MT[j][2], 0) / 10;
    const set = (j, d) => setG(g.map((x, k) => k === j ? Math.max(0, Math.min(10, x + d)) : x));
    const steps = [{ en: 'Change the grades (our numbers). <b>Modularity</b> moves F most: it has the biggest weight.', ar: 'غيّر الدرجات (أرقام من عندنا). الـ <b>Modularity</b> بتحرك الـ F أكتر حاجة عشان وزنها أكبر.' }];
    return html`<${Fg} ar=${ar} steps=${steps} i=${0}>
      <${Say} s="k">Maintainability: F = c1 m1 + c2 m2 + c3 m3</${Say}>
      <div className="sev13-row" style=${{ color: 'var(--graphite)', fontSize: '.76rem' }}><span>metric</span><span></span><span>m</span><span></span><span>× c</span><span>=</span></div>
      ${MT.map((m, j) => html`<div key=${j} className="sev13-row"><span>${m[0]}</span><button className="sev13-act" aria-label=${m[0] + ' minus one'} disabled=${g[j] <= 0} onClick=${() => set(j, -1)}>−</button><span><b>${g[j]}</b></span><button className="sev13-act" aria-label=${m[0] + ' plus one'} disabled=${g[j] >= 10} onClick=${() => set(j, 1)}>+</button><span>× ${m[2] / 10}</span><span><b>${num(g[j] * m[2] / 10)}</b></span></div>`)}
      <${Bx} s="on"><b>F = ${g.map((x, j) => num(x * MT[j][2] / 10)).join(' + ')} = ${num(F)}</b><small>out of 10</small></${Bx}></${Fg}>`;
  }

  /* ── section 6: which metrics feed which factor (links of McCall's model, ‡ in the notes) ── */
  const MET = ['Auditability', 'Accuracy', 'Communication commonality', 'Completeness', 'Conciseness', 'Consistency', 'Data commonality', 'Error tolerance', 'Execution efficiency', 'Expandability', 'Generality', 'Hardware independence', 'Instrumentation', 'Modularity', 'Operability', 'Security', 'Self-documentation', 'Simplicity', 'Software system independence', 'Traceability', 'Training'];
  const LINK = [['Correctness', ['Completeness', 'Consistency', 'Traceability']], ['Integrity', ['Auditability', 'Instrumentation', 'Security']], ['Usability', ['Operability', 'Training']], ['Portability', ['Generality', 'Hardware independence', 'Modularity', 'Self-documentation', 'Software system independence']]];
  const LSAY = [['Is everything there, uniform, and traceable to a requirement?', 'كل حاجة موجودة وموحدة وراجعة لـ requirement؟'], ['Security is a <b>metric</b>; integrity is the <b>factor</b>.', 'الـ security <b>مقياس</b>، والـ integrity هي <b>العامل</b>.'], ['Easy to operate, and it helps new users.', 'سهل التشغيل وبيساعد المستخدم الجديد.'], ['Independent of the machine <b>and</b> of the operating system.', 'مستقل عن الجهاز <b>وكمان</b> عن نظام التشغيل.']];
  function Links({ ar }) {
    const steps = LINK.map((l, j) => ({ en: '<b>' + l[0] + '</b> is measured from <b>' + l[1].length + '</b> of the ' + MET.length + ' metrics ‡. ' + LSAY[j][0], ar: 'الـ <b>' + l[0] + '</b> بيتقاس من <b>' + l[1].length + '</b> من الـ ' + MET.length + ' مقياس ‡. ' + LSAY[j][1] }));
    const [i, ctl] = useSteps(LINK.length, 4600);
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>
      <${Bx} s="on"><small>quality factor</small><b>${LINK[i][0]}</b></${Bx}><${Dn} s="on">↑ measured from</${Dn}>
      <${G} c="repeat(3, minmax(0,1fr))" gap="4px">${MET.map((m, j) => html`<div key=${j} className=${'sev13-chip' + (LINK[i][1].includes(m) ? ' sev13-on' : '')}>${m}</div>`)}</${G}></${Fg}>`;
  }

  /* ── section 8: one small change, with and without change control (our modules) ── */
  const DEP = { Marks: ['Report'], Report: ['Print'], Print: [], Login: [] };
  const reach = m => { const out = [m]; for (let k = 0; k < out.length; k++) DEP[out[k]].forEach(x => { if (!out.includes(x)) out.push(x); }); return out; };
  const HIT = reach('Marks');
  const CHG = [
    { en: ['A phone call: "change the mark from 100 to 20". One small change in <b>Marks</b>.', 'Report still divides by 100. The change made a <b>side effect</b>.', 'The error <b>propagates</b> to Print. The customer finds it.'],
      ar: ['مكالمة: خلي الدرجة من 20 بدل 100. تغيير صغير في <b>Marks</b>.', 'الـ Report لسه بيقسم على 100. التغيير عمل <b>side effect</b>.', 'الغلطة <b>انتشرت</b> للـ Print، والعميل هو اللي لقاها.'],
      say: ['Marks is changed at once', 'Side effect in Report', 'The customer sees a wrong paper'], st: (m, i) => HIT.indexOf(m) >= 0 && HIT.indexOf(m) <= i ? (m === 'Marks' ? 'on' : 'bad') : '' },
    { en: ['Step 1: the request is <b>formalized</b>. It is written, nothing is changed yet.', 'Step 2: the <b>nature of the change is evaluated</b>. Three modules are touched, not one.', 'Step 3: the <b>impact is controlled</b>: all three are corrected and tested. The same is done later in <b>maintenance</b>.'],
      ar: ['الخطوة الأولى: الطلب يبقى <b>رسمي</b>. اتكتب ولسه مغيرناش حاجة.', 'الخطوة التانية: <b>نقيم نوع التغيير</b>. طلع بيلمس تلات modules مش واحد.', 'الخطوة التالتة: <b>نتحكم في التأثير</b>: التلاتة اتعدلوا واتختبروا. ونفس الكلام بعد كده في <b>الصيانة</b>.'],
      say: ['1. Formalize the request', '2. Evaluate the change: ' + HIT.length + ' modules', '3. Control the impact'], st: (m, i) => i === 0 || !HIT.includes(m) ? '' : i === 1 ? 'on' : 'ok' }];
  function ChRun({ ar, k, tabs }) {
    const c = CHG[k], steps = c.en.map((e, j) => ({ en: e, ar: c.ar[j] })), [i, ctl] = useSteps(3, 4400);
    const B = m => { const s = c.st(m, i); return html`<${Bx} s=${s}><b>${m}</b><small>${s === 'bad' ? 'broken' : s === 'ok' ? 'corrected, tested' : s === 'on' ? (k ? 'will be touched' : 'changed') : 'not touched'}</small></${Bx}>`; };
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>${tabs}
      <${G} c="1fr 1fr"><div>${['Marks', 'Report', 'Print'].map((m, j) => html`<div key=${m}>${j > 0 && html`<${Dn} s=${c.st(m, i) === 'bad' ? 'bad' : ''}>↓ used by</${Dn}>`}${B(m)}</div>`)}</div><div style=${{ alignSelf: 'center' }}>${B('Login')}</div></${G}>
      <${Say} s=${k ? (i === 2 ? 'ok' : 'k') : i ? 'bad' : 'k'}>${c.say[i]}</${Say}></${Fg}>`;
  }
  function Change({ ar }) {
    const [k, setK] = useState(0);
    return html`<${ChRun} key=${k} ar=${ar} k=${k} tabs=${html`<${Tabs} items=${['No control', 'Change control']} v=${k} set=${setK} />`} />`;
  }

  /* ── section 9: reviews as filters; our numbers: 8 new defects a stage, each review finds half ── */
  const ST = ['Analysis', 'Design', 'Coding'], NEW = 8;
  const flow = rev => { let d = 0; return ST.map(() => { const inn = d + NEW, cut = rev ? inn / 2 : 0; d = inn - cut; return { inn, cut, out: d }; }); };
  function FiRun({ ar, k, tabs }) {
    const f = flow(k === 0), steps = ST.map((s, j) => k === 0
      ? { en: '<b>' + s + ':</b> ' + f[j].inn + ' defects arrive at the review; it removes ' + f[j].cut + ', and ' + f[j].out + ' pass.' + (j === 2 ? ' Without reviews: ' + flow(false)[2].out + '.' : ''), ar: 'في مرحلة <b>' + s + '</b> وصل للـ review عدد ' + f[j].inn + '، شال منهم ' + f[j].cut + ' وعدّى ' + f[j].out + '.' + (j === 2 ? ' ومن غير reviews كانوا هيبقوا ' + flow(false)[2].out + '.' : '') }
      : { en: '<b>' + s + ':</b> ' + NEW + ' new defects, nobody looks. ' + f[j].out + ' go on.' + (j === 2 ? ' All of them wait for testing.' : ''), ar: 'في مرحلة <b>' + s + '</b> دخل ' + NEW + ' عيوب جديدة ومحدش بص، فكمّل ' + f[j].out + '.' + (j === 2 ? ' وكلهم مستنيين الاختبار.' : '') });
    const [i, ctl] = useSteps(3, 3800);
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>${tabs}
      ${ST.map((s, j) => html`<div key=${j} style=${{ opacity: j <= i ? 1 : .35 }}><${G} c="1fr 1fr"><${Bx} s=${j === i ? 'on' : ''}><b>${s}</b><small>+ ${NEW} new defects</small></${Bx}><${Bx} s=${k ? 'dash' : j <= i ? 'ok' : ''}><b>${k ? 'no review' : 'Review (filter)'}</b><small>${j <= i ? (k ? 'removes 0' : 'removes ' + f[j].cut + ' of ' + f[j].inn) : '...'}</small></${Bx}></${G}><${Dn} s=${j <= i ? (k ? 'bad' : 'on') : ''}>↓ ${j <= i ? f[j].out + ' defects' : ''}</${Dn}></div>`)}
      <${Say} s=${k ? 'bad' : 'ok'}>${f[i].out} defects left (our numbers)</${Say}></${Fg}>`;
  }
  function Filter({ ar }) {
    const [k, setK] = useState(0);
    return html`<${FiRun} key=${k} ar=${ar} k=${k} tabs=${html`<${Tabs} items=${['With reviews', 'Without reviews']} v=${k} set=${setK} />`} />`;
  }

  /* ── section 11: the C++ checklist reads a small program of ours; every answer is found by the code below ── */
  const BAD = ['class Test { public:', '  int *p;', '  Test() { }', '}', 'void f(int x) {', '  if (x = 5);', '    y = 1;'];
  const FIX = ['class Test { public:', '  int *p;', '  Test() { p = 0; }', '};', 'void f(int x) {', '  int y = 0;', '  if (x == 5)', '    y = 1;', '}'];
  const lines = (c, t) => c.map((l, j) => t(l, j) ? j : -1).filter(j => j >= 0), cnt = (c, ch) => c.join('').split(ch).length - 1;
  // each check returns the numbers of the faulty lines
  const CHK = [
    ['Are all pointers initialized in the constructor?', c => lines(c, l => /Test\(\) \{(?!.*p =)/.test(l)), 'the constructor leaves the pointer p without a value.', 'الـ constructor سايب الـ pointer من غير قيمة.'],
    ['Are all variables declared?', c => c.some(l => /int y/.test(l)) ? [] : lines(c, l => /^\s*y =/.test(l)), 'y is used but never declared.', 'الـ y مستخدمة ومحدش عرّفها.'],
    ['Does every "{" have a matching "}"?', c => cnt(c, '{') === cnt(c, '}') ? [] : lines(c, l => /^void/.test(l)), 'the "{" of the function f is never closed.', 'القوس بتاع الـ function مقفلش.'],
    ['Does every equality comparison have a double "="?', c => lines(c, l => /if \([^=]*[^=]=[^=]/.test(l)), 'a single = puts 5 in x, so it is always true.', 'علامة = واحدة بتحط 5 في الـ x، فالشرط صح دايمًا.'],
    ['Are any while or if conditions closed with a ";"?', c => lines(c, l => /if \(.*\);/.test(l)), '<b>Yes</b> is the bad answer here: the ";" ends the if.', 'هنا <b>Yes</b> هي الإجابة الوحشة: الـ semicolon قفلت الـ if.'],
    ['Does every class declaration end with a ";"?', c => lines(c, l => l === '}').slice(0, /^\};/m.test(c.join('\n')) ? 0 : 1), 'the ";" after the class is missing.', 'الـ semicolon اللي بعد الـ class ناقصة.']];
  function Checklist({ ar }) {
    const steps = CHK.map((q, j) => ({ en: 'Item ' + (j + 1) + ': ' + q[2], ar: 'البند رقم ' + (j + 1) + ': ' + q[3] })).concat({ en: 'Corrected (our program). Item 5 is the only question whose good answer is <b>no</b>.', ar: 'بعد التصليح (البرنامج من عندنا). البند الخامس هو الوحيد اللي إجابته الكويسة <b>لأ</b>.' });
    const [i, ctl] = useSteps(7, 4600), end = i === 6, code = end ? FIX : BAD, hit = end ? [] : CHK[i][1](code), left = CHK.filter(q => q[1](code).length).length;
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>
      <${Say} s="k">${end ? 'All six questions again: ' + left + ' faults' : (i + 1) + '. ' + CHK[i][0]}</${Say}>
      <div className="sev13-code" style=${{ marginTop: '6px', minHeight: '180px' }}>${code.map((l, j) => html`<div key=${j} className=${hit.includes(j) ? 'sev13-bad' : ''}><i>${j + 1}</i><span>${l}</span></div>`)}</div>
      <${Say} s=${end ? 'ok' : 'bad'}>${end ? 'Clean' : 'Answer: ' + (i === 4 ? 'yes' : 'no') + ', see line ' + hit.map(x => x + 1).join(', ')}</${Say}></${Fg}>`;
  }

  /* ── section 12: 200 test cases as dots, the errors in red ── */
  const TST = [[10, 200, 20], [6, 150, 15]];
  function RelRun({ ar, t, tabs }) {
    const [E, N, C] = t, F = E / N, R = 1 - F, red = new Set(Array.from({ length: E }, (_, k) => (k * 37 + 11) % N)), rows = N / C;
    const steps = [{ en: 'Each dot is one of <b>' + N + ' test cases</b>. We assume that they represent the real operation.', ar: 'كل نقطة واحدة من <b>' + N + ' test case</b>. وبنفترض إنهم شبه الاستخدام الحقيقي.' },
      { en: '<b>' + E + ' errors</b>. The part that failed is F(1), the probability of failing.', ar: 'طلع <b>' + E + ' أخطاء</b>. نسبة اللي وقع هي احتمال الفشل.' },
      { en: 'The rest is the reliability: the probability of <b>not failing</b>.' + (N === 200 ? ' (The slide prints 10/200 = 0.5 ‡.)' : ' (Our numbers ‡.)'), ar: 'الباقي هو الـ reliability، يعني احتمال إنه <b>ما يقعش</b>.' + (N === 200 ? ' (السلايد كاتبة ناتج القسمة 0.5 بالغلط ‡.)' : ' (الأرقام من عندنا ‡.)') }];
    const [i, ctl] = useSteps(3, 4000);
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>${tabs}
      <svg className="sev13-svg" viewBox=${`0 0 ${C * 14} ${rows * 14}`} role="img" aria-label=${N + ' dots, ' + E + ' of them red'} style=${{ maxHeight: '150px' }}>${Array.from({ length: N }, (_, j) => html`<circle key=${j} cx=${(j % C) * 14 + 7} cy=${Math.floor(j / C) * 14 + 7} r="4.6" fill=${i > 0 && red.has(j) ? 'var(--pen)' : i > 1 ? 'var(--ok)' : 'var(--line)'} />`)}</svg>
      <div style=${{ marginTop: '8px' }}><${G} c="1fr"><${Bx} s=${i === 1 ? 'bad' : i ? '' : 'dash'}><b>${i ? `F(1) = ${E} / ${N} = ${num(F)}` : 'F(1) = errors / test cases'}</b></${Bx}><${Bx} s=${i === 2 ? 'ok' : 'dash'}><b>${i === 2 ? `R(1) = 1 - ${num(F)} = ${num(R)}` : 'R(1) = 1 - F(1)'}</b></${Bx}></${G}></div></${Fg}>`;
  }
  function Tests({ ar }) {
    const [k, setK] = useState(0);
    return html`<${RelRun} key=${k} ar=${ar} t=${TST[k]} tabs=${html`<${Tabs} items=${TST.map(t => t[0] + ' errors in ' + t[1])} v=${k} set=${setK} />`} />`;
  }

  /* ── section 13: surviving day after day: multiply ── */
  const GAP = [2, 4, 5];
  function DayRun({ ar, d, tabs }) {
    const r = 1 - 1 / d, R = [1, 2, 3, 4].map(n => Math.pow(r, n)), sh = v => { const s = num(v); return (Math.abs(+s - v) > 1e-9 ? '≈ ' : '') + s; };
    const steps = [{ en: 'An error every ' + d + ' days: rate = 1 / ' + d + ' = ' + num(1 / d) + ' a day. This estimates F(1), so one day survives with ' + num(r) + '.' + (d === 2 ? '' : ' (Our example.)'), ar: 'خطأ كل ' + (d === 2 ? 'يومين' : d + ' أيام') + ' يعني ' + num(1 / d) + ' في اليوم، وده تقدير الفشل. فاليوم بيعدي باحتمال ' + num(r) + '.' + (d === 2 ? '' : ' (مثال من عندنا.)') }]
      .concat([2, 3, 4].map(n => ({ en: 'Day ' + n + ' must survive <b>too</b>: multiply by ' + num(r) + ' again ‡.' + (n === 4 ? ' The green part only gets <b>smaller</b>.' : ''), ar: 'اليوم رقم ' + n + ' لازم يعدي <b>هو كمان</b>، فنضرب في ' + num(r) + ' تاني ‡.' + (n === 4 ? ' والأخضر بيفضل <b>يقل</b>.' : '') })));
    const [i, ctl] = useSteps(4, 3800);
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>${tabs}
      ${R.map((v, j) => html`<div key=${j} className="sev13-bar" style=${{ opacity: j <= i ? 1 : .3 }}><b>${j + 1} day${j ? 's' : ''}</b><div><i style=${{ width: (j <= i ? v * 100 : 0) + '%' }}></i></div><b>${j <= i ? sh(v) : '?'}</b></div>`)}
      <${Bx} s="on"><b>R(${i + 1}) = ${Array(i + 1).fill(num(r)).join(' × ')}</b><small>R = ${sh(R[i])}, F = ${sh(1 - R[i])}</small></${Bx}>
      <${Say}><small style=${{ fontWeight: 500, fontSize: '.8rem' }}>green: not failing, red: failing</small></${Say}></${Fg}>`;
  }
  function Days({ ar }) {
    const [k, setK] = useState(0);
    return html`<${DayRun} key=${k} ar=${ar} d=${GAP[k]} tabs=${html`<${Tabs} items=${GAP.map(g => 'every ' + g + ' days')} v=${k} set=${setK} />`} />`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'se-13-umbrella': Umbrella, 'se-13-factors': Factors, 'se-13-metric': Metric, 'se-13-links': Links, 'se-13-change': Change, 'se-13-filter': Filter, 'se-13-checklist': Checklist, 'se-13-tests': Tests, 'se-13-days': Days });
})();
