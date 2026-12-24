// Visuals for the Computer Architecture notes (names 'ac-…'), built on figs.js (window.FIGKIT).
// Every label and caption comes from the course material and the site's notes. build.mjs copies this file to data/; app.js loads it on demand.
(function(){ if (!document.getElementById('fac-accent')) { const s = document.createElement('style'); s.id = 'fac-accent'; s.textContent = '[data-fig^="ac-"]{ --fig-k: var(--k-os); --fig-s: var(--s-os); }'; document.head.appendChild(s); } })();
/* ── part L1 ── */
/* ── part L1 ── */
// Computer Architecture visuals, Lecture 1 (introduction). The drawings follow the lecture's figures; examples marked "ours" are ours.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar } = window.FIGKIT;
  const CSS = `
.acv1-w{ max-width:440px; margin:0 auto; color:var(--ink); font-size:.86rem; line-height:1.32; }
.acv1-w p{ margin:0; }
.acv1-tabs{ display:grid; gap:5px; margin-bottom:8px; }
.acv1-tabs button{ min-width:0; font:700 .82rem/1.2 var(--body); min-height:34px; padding:4px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.acv1-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.acv1-g{ display:grid; gap:6px; align-items:stretch; }
.acv1-bx{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:5px 7px; text-align:center; min-width:0; overflow-wrap:break-word; transition:background .35s, border-color .35s, opacity .35s; }
.acv1-bx b{ display:block; } .acv1-bx small{ display:block; font-size:.78rem; line-height:1.3; color:var(--graphite); }
.acv1-bx.acv1-on{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 17%, var(--paper)); box-shadow:0 0 0 1px var(--fig-k); }
.acv1-bx.acv1-ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 14%, var(--paper)); box-shadow:0 0 0 1px var(--ok); }
.acv1-bx.acv1-bad{ border-color:var(--pen); background:color-mix(in srgb, var(--pen) 11%, var(--paper)); box-shadow:0 0 0 1px var(--pen); }
.acv1-bx.acv1-dash{ border-style:dashed; }
.acv1-mono{ font:600 .84rem/1.35 var(--mono); }
.acv1-say{ min-height:32px; display:grid; place-items:center; text-align:center; font-weight:700; margin-top:6px !important; color:var(--fig-k); }
.acv1-svg{ display:block; width:100%; height:auto; max-width:360px !important; margin:0 auto; }
.acv1-svg text{ fill:var(--ink); font:700 15px var(--body); text-anchor:middle; }
.acv1-svg text.acv1-t2{ fill:var(--graphite); font-weight:600; }
.acv1-svg ellipse{ fill:var(--paper); stroke:var(--graphite); stroke-width:1.8; transition:fill .35s, stroke .35s; }
.acv1-svg .acv1-on ellipse{ fill:color-mix(in srgb, var(--fig-k) 22%, var(--paper)); stroke:var(--fig-k); stroke-width:3; }
.acv1-ln{ stroke:var(--graphite); stroke-width:1.6; fill:none; }
.acv1-path{ stroke:var(--fig-k); stroke-width:3.4; fill:none; stroke-linecap:round; } .acv1-head{ fill:var(--fig-k); } .acv1-hd2{ fill:var(--graphite); }
.acv1-lv{ border:2px solid var(--graphite); border-radius:12px; padding:3px 6px 6px; background:var(--paper); display:grid; gap:4px; transition:border-color .35s, background .35s; }
.acv1-lv > p{ text-align:center; font-weight:800; font-size:.84rem; line-height:1.3; }
.acv1-lv.acv1-hot{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 10%, var(--paper)); } .acv1-lv.acv1-hot > p{ color:var(--fig-k); }
.acv1-lv .acv1-bx{ padding:3px 4px; font-weight:600; font-size:.82rem; line-height:1.25; display:grid; place-items:center; }
@media (prefers-reduced-motion: reduce){ .acv1-bx, .acv1-lv, .acv1-svg ellipse{ transition:none; } }
`;
  if (!document.getElementById('acv1-css')) { const s = document.createElement('style'); s.id = 'acv1-css'; s.textContent = CSS; document.head.appendChild(s); }
  const D = s => `<bdi dir="ltr">${s}</bdi>`;
  // a box with a state: '' plain, 'on' active, 'ok' good, 'bad' must change, 'dash' empty
  const Bx = ({ s, children }) => html`<div className=${'acv1-bx' + (s ? ' acv1-' + s : '')}>${children}</div>`;
  const G = ({ c, gap, children }) => html`<div className="acv1-g" style=${{ gridTemplateColumns: c, gap: gap || null }}>${children}</div>`;
  const Say = ({ children }) => html`<p className="acv1-say">${children}</p>`;
  const Tabs = ({ items, v, set, cols }) => html`<div className="acv1-tabs" style=${{ gridTemplateColumns: `repeat(${cols || items.length}, minmax(0,1fr))` }}>${items.map((x, j) => html`<button key=${j} aria-pressed=${String(v === j)} onClick=${() => set(j)}>${x}</button>`)}</div>`;
  const Fg = ({ ar, steps, i, ctl, cap, children }) => html`<figure className="fig"><div className="fig-stage"><div className="acv1-w" dir="ltr">${children}</div></div>
      <${Cap} ...${cap || steps[i]} showAr=${ar} />${steps && html`<${Bar} steps=${steps} i=${i} ctl=${ctl} />`}</figure>`;
  // an arrow head at (x, y) that points away from (fx, fy)
  const Head = ({ x, y, fx, fy, cls, r = 8 }) => html`<path d=${`M${r} 0L${-r * .8} ${r * .75}V${-r * .75}Z`} transform=${`translate(${x} ${y}) rotate(${(Math.atan2(y - fy, x - fx) * 180 / Math.PI).toFixed(1)})`} className=${cls || 'acv1-head'} />`;
  const Oval = ({ x, y, t, on, rx = 47, ry = 20 }) => html`<g className=${on ? 'acv1-on' : ''}><ellipse cx=${x} cy=${y} rx=${rx} ry=${ry} /><text x=${x} y=${y + 5}>${t}</text></g>`;

  /* ── section 2: change one attribute; does the programmer notice? ── */
  const ATT = [
    ['Instruction set', 1], ['Bits for data', 1], ['I/O mechanisms', 1], ['Addressing', 1],
    ['Control signals', 0], ['Interfaces', 0], ['Memory technology', 0]];
  const ATT_AR = ['الـ instruction set', 'عدد الـ bits اللي بنمثل بيها الداتا', 'الـ I/O mechanisms', 'الـ addressing techniques', 'الـ control signals', 'الـ interfaces مع الـ peripherals', 'الـ memory technology'];
  function Layers({ ar }) {
    const [k, setK] = useState(0), a = ATT[k][1];
    return html`<${Fg} ar=${ar} cap=${a
      ? { en: `<b>${ATT[k][0]}</b> is an <b>architecture</b> attribute: it is visible to the programmer, so the program itself is affected ‡.`, ar: `${ATT_AR[k]} من صفات الـ <b>architecture</b>: المبرمج شايفها، فالبرنامج نفسه بيتأثر ‡.` }
      : { en: `<b>${ATT[k][0]}</b>: an <b>organization</b> attribute. It is transparent (hidden), so the program stays the same ‡.`, ar: `${ATT_AR[k]} من صفات الـ <b>organization</b>: مخفية عن المبرمج، فالبرنامج زي ما هو ‡.` }}>
      <p style=${{ fontWeight: 700, marginBottom: '5px' }}>Tap the thing we change:</p>
      <${Tabs} items=${ATT.map(x => x[0])} v=${k} set=${setK} cols=${2} />
      <${G} c="1fr"><${Bx} s=${a ? 'bad' : 'ok'}><small>what the programmer sees</small><b>${a ? 'Your program must change' : 'Same program, untouched'}</b></${Bx}>
      <${G} c="1fr 1fr"><${Bx} s=${a ? 'on' : ''}><b>Architecture</b><small>what it offers</small></${Bx}><${Bx} s=${a ? '' : 'on'}><b>Organization</b><small>how it is done</small></${Bx}></${G}></${G}></${Fg}>`;
  }

  /* ── section 3: one instruction, two machines. Every sum is computed ── */
  const MUL = [[6, 4], [5, 3], [9, 2]];
  function MulRun({ ar, a, b, tabs }) {
    const steps = [{ en: `The program asks for <b>${a} × ${b}</b>. Both machines offer a multiply instruction: <b>same architecture</b>.`, ar: `البرنامج عايز ${D(`<b>${a} × ${b}</b>`)}. الجهازين فيهم multiply instruction، يعني <b>نفس الـ architecture</b>.` },
      { en: `<b>Machine A</b> has a special hardware multiply unit. Out comes <b>${a * b}</b>.`, ar: `جهاز <b>A</b> فيه hardware multiply unit مخصوص، وطلّع <b>${a * b}</b>.` }]
      .concat(Array.from({ length: b }, (_, j) => j ? { en: `<b>Machine B</b> adds ${a} again: ${a * j} + ${a} = <b>${a * (j + 1)}</b>.`, ar: `جهاز <b>B</b> بيجمع ${a} تاني: ${D(`${a * j} + ${a} = <b>${a * (j + 1)}</b>`)}` } : { en: `<b>Machine B</b> has no such unit. It uses <b>repeated addition</b>: start with ${a}.`, ar: `جهاز <b>B</b> معندوش الوحدة دي. بيستخدم <b>جمع متكرر</b>، وبيبدأ بـ ${a}.` }))
      .concat([{ en: `Same program, same answer ${a * b}. Only the inside differs: <b>different organization</b>.`, ar: `نفس البرنامج ونفس الناتج ${a * b}. اللي اختلف الشغل من جوه: <b>organization مختلفة</b>.` }]);
    const n = steps.length, [i, ctl] = useSteps(n, 2600), add = Math.max(0, Math.min(b, i - 1)), end = i === n - 1;
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>${tabs}
      <${Bx} s=${i === 0 || end ? 'on' : ''}><small>the program, on both machines</small><b className="acv1-mono">multiply ${a}, ${b}</b></${Bx}>
      <div style=${{ height: '6px' }}></div><${G} c="1fr 1fr">
        <${Bx} s=${i === 1 ? 'on' : end ? 'ok' : ''}><b>Machine A</b><small>hardware multiply unit</small><div className="acv1-mono" style=${{ minHeight: '96px', display: 'grid', placeItems: 'center' }}>${i > 0 ? `${a} × ${b} = ${a * b}` : '...'}</div></${Bx}>
        <${Bx} s=${end ? 'ok' : i > 1 ? 'on' : ''}><b>Machine B</b><small>repeated addition</small><div className="acv1-mono" style=${{ minHeight: '96px', display: 'grid', alignContent: 'center' }}>${add ? Array.from({ length: add }, (_, j) => html`<div key=${j}>${j ? `+ ${a} = ${a * (j + 1)}` : `${a}`}</div>`) : '...'}</div></${Bx}></${G}></${Fg}>`;
  }
  function Multiply({ ar }) {
    const [k, setK] = useState(0);
    return html`<${MulRun} key=${k} ar=${ar} a=${MUL[k][0]} b=${MUL[k][1]} tabs=${html`<${Tabs} items=${MUL.map(m => m.join(' × '))} v=${k} set=${setK} />`} />`;
  }

  /* ── section 6: the functional view, one oval at a time ── */
  function Functional({ ar }) {
    const steps = [
      { en: 'Four ovals. Every road passes the <b>control mechanism</b>; the other three are not joined directly.', ar: 'أربع دواير. كل الطرق بتعدي على الـ <b>control</b>، والتلاتة التانيين مش متوصلين ببعض مباشرة.' },
      { en: '<b>Data movement:</b> data goes between the computer and the outside world.', ar: 'وظيفة الـ <b>data movement</b>: نقل الداتا بين الكمبيوتر والعالم الخارجي.' },
      { en: '<b>Data storage:</b> short-term for the data in work now, long-term for files.', ar: 'وظيفة الـ <b>data storage</b>: مؤقت للداتا اللي شغالين عليها، وطويل للملفات.' },
      { en: '<b>Data processing:</b> the data may take a wide variety of forms.', ar: 'وظيفة الـ <b>data processing</b>: معالجة الداتا، وأشكالها كتير.' },
      { en: '<b>Control:</b> a control unit manages the resources and controls the other three.', ar: 'وظيفة الـ <b>control</b>: الـ control unit بتدير موارد الجهاز وبتتحكم في التلاتة التانيين.' }];
    const [i, ctl] = useSteps(5, 3800);
    // a pair of opposite arrows between two points, as on the slide
    const Two = ({ a, b }) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), ox = -dy / l * 7, oy = dx / l * 7, p = [a[0] + ox, a[1] + oy], q = [b[0] + ox, b[1] + oy], r = [b[0] - ox, b[1] - oy], s = [a[0] - ox, a[1] - oy];
      return html`<g><path className="acv1-ln" d=${`M${p}L${q}M${r}L${s}`} /><${Head} x=${q[0]} y=${q[1]} fx=${p[0]} fy=${p[1]} r=${6} cls="acv1-hd2" /><${Head} x=${s[0]} y=${s[1]} fx=${r[0]} fy=${r[1]} r=${6} cls="acv1-hd2" /></g>`; };
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>
      <svg viewBox="0 0 308 220" className="acv1-svg" role="img" aria-label="Functional view: movement on top, control in the centre, storage and processing below">
        <text x="154" y="14" className="acv1-t2">Operating environment</text>
        <${Two} a=${[154, 24]} b=${[154, 42]} /><${Two} a=${[154, 92]} b=${[154, 108]} /><${Two} a=${[112, 152]} b=${[86, 174]} /><${Two} a=${[196, 152]} b=${[222, 174]} />
        <${Oval} x=${154} y=${68} t="Movement" on=${i === 1} /><${Oval} x=${154} y=${132} t="Control" on=${i === 4 || i === 0} /><${Oval} x=${58} y=${196} t="Storage" on=${i === 2} /><${Oval} x=${250} y=${196} t="Processing" on=${i === 3} />
      </svg></${Fg}>`;
  }

  /* ── section 7: numbers processed on the fly, then a file. The total is computed ── */
  const NUM = [12, 7, 30];
  function Storage({ ar }) {
    const sums = NUM.map((_, j) => NUM.slice(0, j + 1).reduce((a, b) => a + b, 0)), T = sums[sums.length - 1];
    const steps = NUM.map((v, j) => ({ en: j ? `${v} arrives: ${sums[j - 1]} + ${v} = <b>${sums[j]}</b>. The old number is not needed any more.` : `Numbers arrive and are added <b>on the fly</b>. Still, ${v} must be held somewhere: <b>short-term</b>.`, ar: j ? `وصل ${v}: ${D(`${sums[j - 1]} + ${v} = <b>${sums[j]}</b>`)}. الرقم القديم خلاص مش محتاجينه.` : `الأرقام بتوصل وبتتجمع <b>على طول</b>. برضه لازم ${v} يتخزن في حتة: ده الـ <b>short-term</b>.` }))
      .concat([{ en: `We save the total as a <b>file</b>: <b>long-term</b> storage.`, ar: `حفظنا المجموع في <b>file</b>: ده الـ <b>long-term</b>.` }, { en: `Later: open the file (<b>retrieval</b>), add 1, save again (<b>update</b>). Now it holds <b>${T + 1}</b>.`, ar: `بعدين فتحنا الملف (<b>retrieval</b>) وزودنا 1 وحفظناه (<b>update</b>). بقى فيه <b>${T + 1}</b>.` }]);
    const [i, ctl] = useSteps(steps.length, 3800), n = NUM.length, fly = i < n;
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>
      <${G} c=${`repeat(${n}, 1fr)`}>${NUM.map((v, j) => html`<${Bx} key=${j} s=${j === i ? 'on' : j < i ? 'dash' : ''}><b className="acv1-mono">${v}</b><small>${j === i ? 'now' : j < i ? 'gone' : 'next'}</small></${Bx}>`)}</${G}>
      <div style=${{ height: '8px' }}></div>
      <${Bx} s=${fly || i === n + 1 ? 'on' : ''}><b>Short-term storage</b><small>only the data being worked on now</small><div className="acv1-mono" style=${{ minHeight: '24px' }}>${fly ? `number ${NUM[i]}, total ${sums[i]}` : i === n ? `total ${T}` : `${T} + 1 = ${T + 1}`}</div></${Bx}>
      <div style=${{ height: '8px' }}></div>
      <${Bx} s=${fly ? 'dash' : 'ok'}><b>Long-term storage</b><small>files, for retrieval and update later</small><div className="acv1-mono" style=${{ minHeight: '24px' }}>${fly ? '(no file yet)' : `file "total": ${i === n ? T : T + 1}`}</div></${Bx}></${Fg}>`;
  }

  /* ── section 8: who is on the other side? ── */
  const DEV = [
    ['Keyboard', 1, 0], ['Printer', 1, 1], ['A computer in another city', 0, 2]];
  const DEV_AR = ['الـ keyboard', 'الـ printer', 'كمبيوتر في مدينة تانية'];
  function IoComm({ ar }) {
    const [k, setK] = useState(0), [name, io, dir] = DEV[k];
    return html`<${Fg} ar=${ar} cap=${io
      ? { en: `The ${name.toLowerCase()} is <b>directly connected</b>: this is <b>I/O</b>, and the device is a <b>peripheral</b>. Data is ${dir ? 'delivered to it' : 'received from it'}.`, ar: `${DEV_AR[k]} متوصلة بالكمبيوتر <b>مباشرة</b>: يبقى ده <b>I/O</b>، والجهاز اسمه <b>peripheral</b>. ${dir ? 'الداتا رايحة لها.' : 'الداتا جاية منها.'}` }
      : { en: 'The data moves over <b>longer distances</b>, to or from a <b>remote device</b>: this is <b>data communications</b>.', ar: 'الداتا بتتنقل <b>لمسافات أبعد</b>، من أو إلى <b>جهاز remote</b>: يبقى ده <b>data communications</b>.' }}>
      <${Tabs} items=${['Keyboard', 'Printer', 'Far computer']} v=${k} set=${setK} />
      <${G} c=${io ? '1fr 58px 1fr' : '1fr'}>
        <${Bx}><b>Computer</b><small>data movement</small></${Bx}>
        <div style=${{ textAlign: 'center', alignSelf: 'center', fontWeight: 800, color: 'var(--fig-k)', lineHeight: 1.2 }}>${io ? html`<div style=${{ fontSize: '1.3rem' }}>${dir ? '→' : '←'}</div><small>cable</small>` : '↕   long distance, over a network   ↕'}</div>
        <${Bx} s="on"><b>${name}</b><small>${io ? 'peripheral' : 'remote device'}</small></${Bx}></${G}>
      <${Say}>${io ? 'Input-output (I/O)' : 'Data communications'}</${Say}></${Fg}>`;
  }

  /* ── section 9: figures (a) to (d). Same four circles, only the arrow changes ── */
  const AT = { M: [154, 24, 'Movement'], C: [154, 94, 'Control'], S: [62, 162, 'Storage'], P: [240, 162, 'Processing'] };
  const LOOP = 'C304 176 292 194 256 194H168Q136 194 112 178';
  const OPS = [
    { t: '(a) Data movement', d: 'M94 16V96Q94 126 154 126Q214 126 214 96V14', h: [[214, 12, 214, 40]], at: 'MCM', en: ['Data comes in from one peripheral. Our example: a scanner.', '<b>Control</b> directs it. Storage and processing are not used.', 'It goes out to another peripheral, a printer. <b>Simply transferred.</b>'], ar: ['الداتا داخلة من peripheral. مثال من عندنا: scanner.', 'الـ <b>control</b> بيوجهها، ومن غير storage ولا processing.', 'خرجت على peripheral تاني، طابعة مثلًا. <b>مجرد نقل</b>.'] },
    { t: '(b) Storage', d: 'M94 16V84Q94 112 62 134', h: [[94, 14, 94, 40], [60, 136, 94, 110]], at: 'MCSCM', en: ['Data arrives from the external environment.', '<b>Control</b> directs it.', 'It lands in <b>storage</b>. The slide calls this direction <b>read</b>.', 'The other way starts at storage and passes <b>control</b>.', 'Out to the external environment: the slide calls it <b>write</b>.'], ar: ['الداتا وصلت من العالم الخارجي.', 'الـ <b>control</b> بيوجهها.', 'دخلت الـ <b>storage</b>. السلايد مسمي الاتجاه ده <b>read</b>.', 'العكس: الداتا طالعة من الـ storage وبتعدي على الـ <b>control</b>.', 'خرجت للعالم الخارجي، والسلايد مسمي ده <b>write</b>.'] },
    { t: '(c) From/to storage', d: 'M26 138C50 96 96 60 154 60C212 60 268 92 294 142' + LOOP, h: [[110, 176, 134, 192]], at: 'SCPS', en: ['The data is already in <b>storage</b>. Our example: a file to sort.', '<b>Control</b> sends it on.', '<b>Processing</b> works on it: the file is sorted.', 'The result goes <b>back to storage</b>. It never left the computer.'], ar: ['الداتا أصلًا في الـ <b>storage</b>. مثال من عندنا: ملف عايزين نرتبه.', 'الـ <b>control</b> بيبعتها.', 'الـ <b>processing</b> اشتغل عليها والملف اترتب.', 'النتيجة <b>رجعت للـ storage</b>، ومخرجتش بره الكمبيوتر.'] },
    { t: '(d) Storage to I/O', d: 'M214 16V74C214 110 284 104 294 142' + LOOP, h: [[214, 14, 214, 40], [110, 176, 134, 192]], at: 'SPCM', en: ['Data leaves <b>storage</b>. Our example: numbers of a file.', '<b>Processing</b> happens on the way: they are added.', 'The path passes by <b>control</b>.', 'The total goes out, to a screen: <b>en route between storage and the external environment</b>.'], ar: ['الداتا طالعة من الـ <b>storage</b>. مثال من عندنا: أرقام في ملف.', 'الـ <b>processing</b> بيحصل في السكة: جمعنا الأرقام.', 'الطريق بيعدي على الـ <b>control</b>.', 'المجموع خرج على الشاشة: يعني <b>في السكة بين الـ storage والعالم الخارجي</b>.'] }];
  function OpRun({ ar, o, tabs }) {
    const steps = o.en.map((e, j) => ({ en: e, ar: o.ar[j] })), [i, ctl] = useSteps(steps.length, 3200);
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>${tabs}
      <svg viewBox="0 0 308 204" className="acv1-svg" role="img" aria-label=${'Operation ' + o.t}>
        <path className="acv1-ln" d="M154 44V74M126 111L90 146M182 111L212 146" />
        ${Object.keys(AT).map(k => html`<${Oval} key=${k} x=${AT[k][0]} y=${AT[k][1]} t=${AT[k][2]} on=${o.at[i] === k} />`)}
        <path className="acv1-path" d=${o.d} />${o.h.map((h, j) => html`<${Head} key=${j} x=${h[0]} y=${h[1]} fx=${h[2]} fy=${h[3]} r=${9} />`)}
      </svg></${Fg}>`;
  }
  function FourOps({ ar }) {
    const [k, setK] = useState(0);
    return html`<${OpRun} key=${k} ar=${ar} o=${OPS[k]} tabs=${html`<${Tabs} items=${OPS.map(o => o.t)} v=${k} set=${setK} cols=${2} />`} />`;
  }

  /* ── section 11: three boxes, one inside the other ── */
  function Zoom({ ar }) {
    const steps = [
      { en: '<b>Simplest view:</b> storage and processing inside; peripherals and communication lines around.', ar: '<b>أبسط شكل</b>: الـ storage والـ processing جوه، والـ peripherals والـ communication lines حواليه.' },
      { en: '<b>Open the computer:</b> I/O, main memory, system bus (system interconnection), CPU.', ar: '<b>افتح الكمبيوتر</b>: هتلاقي I/O و main memory و system bus و CPU.' },
      { en: '<b>Open the CPU:</b> registers, ALU, internal bus (CPU interconnection), control unit.', ar: '<b>افتح الـ CPU</b>: هتلاقي registers و ALU و internal bus و control unit.' },
      { en: '<b>Open the control unit:</b> sequencing logic, its registers and decoders, control memory.', ar: '<b>افتح الـ control unit</b>: هتلاقي sequencing logic، والـ registers والـ decoders بتوعها، و control memory.' }];
    const [i, ctl] = useSteps(4, 4400), lv = n => 'acv1-lv' + (i === n ? ' acv1-hot' : ''), s = n => i === n ? 'on' : '';
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>
      <${G} c="1fr 1fr"><${Bx} s=${s(0) || 'dash'}><b>Peripherals ↕</b></${Bx}><${Bx} s=${s(0) || 'dash'}><b>Comm. lines ↕</b></${Bx}></${G}>
      <div style=${{ height: '5px' }}></div>
      <div className=${lv(1)}><p>COMPUTER</p>
        ${i === 0 ? html`<div style=${{ minHeight: '196px', display: 'grid', alignContent: 'center', gap: '8px' }}><${Bx} s="on">Storage</${Bx}><${Bx} s="on">Processing</${Bx}></div>`
        : html`<${G} c="1fr 1fr" gap="4px"><${Bx} s=${s(1)}>I/O</${Bx}><${Bx} s=${s(1)}>Main memory</${Bx}></${G}><${Bx} s=${s(1)}>System bus</${Bx}>
        <div className=${lv(2)}><p>CPU</p>${i === 1 ? html`<div style=${{ minHeight: '128px', display: 'grid', placeItems: 'center' }}>still closed</div>` : html`<${G} c="1fr 1fr" gap="4px"><${Bx} s=${s(2)}>Registers</${Bx}><${Bx} s=${s(2)}>ALU</${Bx}></${G}><${Bx} s=${s(2)}>Internal bus</${Bx}>
          <div className=${lv(3)}><p>CONTROL UNIT</p>${i === 2 ? html`<div style=${{ minHeight: '50px', display: 'grid', placeItems: 'center' }}>still closed</div>` : html`<${G} c="1.15fr 1fr 1fr" gap="4px"><${Bx} s="on">Sequencing logic</${Bx}><${Bx} s="on">Registers, decoders</${Bx}><${Bx} s="on">Control memory</${Bx}></${G}>`}</div>`}</div>`}
      </div></${Fg}>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'ac-1-layers': Layers, 'ac-1-multiply': Multiply, 'ac-1-functional': Functional, 'ac-1-storage': Storage, 'ac-1-io-comm': IoComm, 'ac-1-four-ops': FourOps, 'ac-1-zoom': Zoom });
})();

/* ── part L2 ── */
// Computer Architecture visuals, Lecture 2 (evolution, IAS, performance): the vacuum tube, the 40-bit word builder, the structure of the IAS, the flowchart path by path,
// a register-by-register run of IAS programs, the 21 instructions with live values, data channels against the Omnibus, the two IC scales, and the two-stage pipeline.
// Words, traces, results and counts are computed here from the lecture's formats, flowchart and tables.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar, calm } = window.FIGKIT;
  const CSS = `
.acv2-ch{ display:grid; gap:6px; margin:0 0 10px; direction:ltr; }
.acv2-ch button{ min-width:0; min-height:36px; padding:3px 4px; font:700 .84rem/1.15 var(--body); border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.acv2-ch button[aria-pressed="true"]{ background:var(--fig-s, var(--s-compiler)); border-color:transparent; color:#fff; }
.acv2-ch.m button{ font-family:var(--mono); }
.acv2-svg{ direction:ltr; } .acv2-svg svg text{ font:700 15px var(--body); } .acv2-svg svg text.m{ font:600 13.6px var(--mono); font-variant-ligatures:none; } .acv2-svg svg text.s{ font-size:14px; font-weight:600; } .acv2-svg svg text.g{ fill:var(--graphite); } .acv2-svg svg text.w{ fill:#fff; } .acv2-svg svg text.k{ fill:var(--fig-k, var(--k-compiler)); }
.acv2-bx{ fill:var(--paper); stroke:var(--graphite); stroke-width:1.6; } .acv2-bx.hot{ fill:var(--fig-s, var(--s-compiler)); stroke:var(--fig-s, var(--s-compiler)); } .acv2-bx.near{ stroke:var(--fig-k, var(--k-compiler)); stroke-width:2.6; } .acv2-bx.un{ fill:none; stroke-dasharray:5 4; stroke:var(--graphite); }
.acv2-ln{ fill:none; stroke:var(--faint); stroke-width:1.8; } .acv2-ln.hot{ stroke:var(--fig-k, var(--k-compiler)); stroke-width:3; } .acv2-hd{ fill:var(--faint); } .acv2-hd.hot{ fill:var(--fig-k, var(--k-compiler)); }
.acv2-tap{ cursor:pointer; outline:none; } .acv2-tap:focus-visible rect{ stroke:var(--pen); stroke-width:3; }
.acv2-el{ fill:var(--fig-k, var(--k-compiler)); animation:acv2-up 1.5s linear infinite; } @keyframes acv2-up{ 0%{ transform:translateY(0); opacity:0; } 12%{ opacity:1; } 88%{ opacity:1; } 100%{ transform:translateY(-104px); opacity:0; } }
.acv2-rg{ display:grid; grid-template-columns:86px minmax(0,1fr) 46px; gap:8px; align-items:center; font:600 .84rem/1.2 var(--body); color:var(--ink); direction:ltr; min-height:34px; } .acv2-rg input{ width:100%; margin:0; min-height:28px; accent-color:var(--fig-s, var(--s-compiler)); } .acv2-rg b{ text-align:right; font-family:var(--mono); }
.acv2-ed{ display:grid; grid-template-columns:42px minmax(0,1fr); gap:6px 8px; align-items:center; direction:ltr; font:700 .84rem/1.2 var(--body); color:var(--ink); margin-bottom:10px; }
.acv2-sel{ width:100%; min-width:0; min-height:36px; font:600 .9rem/1.2 var(--mono); color:var(--ink); background:var(--paper); border:1.5px solid var(--line); border-radius:8px; padding:2px 6px; }
.acv2-ad{ display:grid; grid-template-columns:36px minmax(0,1fr) 36px 34px; gap:6px; align-items:center; } .acv2-ad button{ min-height:34px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); font:700 1rem/1 var(--body); cursor:pointer; padding:0; } .acv2-ad input{ width:100%; margin:0; min-height:28px; accent-color:var(--fig-s, var(--s-compiler)); } .acv2-ad b{ font-family:var(--mono); text-align:right; }
.acv2-bits{ direction:ltr; margin:0 0 8px; } .acv2-bl{ display:grid; grid-template-columns:8fr 12fr; font:600 .78rem/1.3 var(--body); color:var(--graphite); text-align:center; }
.acv2-bt{ display:grid; grid-template-columns:repeat(20, minmax(0,1fr)); border:1.5px solid var(--graphite); border-radius:6px; overflow:hidden; } .acv2-bt i{ font:700 .88rem/28px var(--mono); font-style:normal; text-align:center; color:var(--ink); background:var(--paper); } .acv2-bt i.o{ background:var(--fig-s, var(--s-compiler)); color:#fff; }
.acv2-regs{ display:grid; grid-template-columns:repeat(6, minmax(0,1fr)); gap:5px; direction:ltr; margin-bottom:8px; }
.acv2-r{ border:1.5px solid var(--line); border-radius:7px; background:var(--paper); padding:3px 6px 4px; min-width:0; } .acv2-r small{ display:block; font:700 .74rem/1.2 var(--body); color:var(--graphite); } .acv2-r b{ display:block; font:700 .84rem/1.25 var(--mono); color:var(--ink); white-space:nowrap; overflow:hidden; }
.acv2-r.c b{ font-size:.78rem; }
.acv2-r.new{ border-color:var(--fig-k, var(--k-compiler)); box-shadow:0 0 0 1.5px var(--fig-k, var(--k-compiler)); } .acv2-r.new b{ color:var(--fig-k, var(--k-compiler)); }
.acv2-mem{ display:grid; gap:3px; direction:ltr; } .acv2-mem > div{ display:grid; grid-template-columns:22px minmax(0,1fr); gap:4px; font:600 .76rem/24px var(--mono); background:var(--paper); border:1.5px solid var(--line); border-radius:6px; padding:0 5px; color:var(--ink); white-space:nowrap; } .acv2-mem > div > span:first-child{ color:var(--graphite); } .acv2-mem .d{ grid-template-columns:repeat(3, 1fr); } .acv2-mem u{ text-decoration:none; border-radius:4px; padding:0 2px; } .acv2-mem u.hot{ background:var(--fig-s, var(--s-compiler)); color:#fff; }
.acv2-ct{ margin:8px 0 0; font:600 .82rem/1.35 var(--body); color:var(--graphite); direction:ltr; text-align:center; } .acv2-ct b{ color:var(--ink); }
.acv2-ex{ display:grid; gap:5px; direction:ltr; } .acv2-ex p{ margin:0; text-align:center; font:700 .84rem/1.3 var(--body); color:var(--graphite); } .acv2-ex button{ display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1.05fr); gap:6px; align-items:center; text-align:left; border:1.5px solid var(--line); border-radius:8px; background:var(--paper); color:var(--ink); padding:5px 7px; min-height:44px; cursor:pointer; font:700 .8rem/1.35 var(--body); } .acv2-ex button span:last-child{ font:600 .78rem/1.4 var(--mono); }
.acv2-ex button[aria-pressed="true"]{ border-color:var(--fig-k, var(--k-compiler)); box-shadow:0 0 0 1.5px var(--fig-k, var(--k-compiler)); }
.acv2-sc{ direction:ltr; margin:0 0 9px; } .acv2-sc p{ margin:0 0 3px; font:600 .84rem/1.3 var(--body); color:var(--graphite); } .acv2-sc > div{ display:grid; grid-template-columns:repeat(5, minmax(0,1fr)); gap:4px; } .acv2-sc span{ text-align:center; font:700 .84rem/32px var(--body); border:1.5px solid var(--line); border-radius:7px; background:var(--paper); color:var(--graphite); } .acv2-sc span.on{ background:var(--fig-s, var(--s-compiler)); border-color:transparent; color:#fff; }
.acv2-num{ margin:0 0 2px; text-align:center; font:800 1.35rem/1.2 var(--mono); color:var(--ink); direction:ltr; }
@media (prefers-reduced-motion: reduce){ .acv2-el{ animation:none; opacity:1; } }
`;
  if (!document.getElementById('acv2-css')) { const s = document.createElement('style'); s.id = 'acv2-css'; s.textContent = CSS; document.head.appendChild(s); }
  const B = s => `<bdi dir="ltr">${s}</bdi>`, LT = s => `<span class="ltr" style="display:block;direction:ltr;text-align:left">${s}</span>`;
  const Frame = ({ children, en, a, ar, bar }) => html`<figure className="fig"><div className="fig-stage">${children}</div><${Cap} en=${en} ar=${a} showAr=${ar} />${bar}</figure>`;
  const Chips = ({ items, on, pick, cols, mono }) => html`<div className=${'acv2-ch' + (mono ? ' m' : '')} style=${{ gridTemplateColumns: `repeat(${cols || items.length}, minmax(0,1fr))` }}>${items.map((s, j) => html`<button key=${j} type="button" aria-pressed=${String(on === j)} onClick=${() => pick(j)}>${s}</button>`)}</div>`;
  const Svg = ({ w, h, label, children }) => html`<div className="acv2-svg"><svg viewBox=${`0 0 ${w} ${h}`} role="img" aria-label=${label}>${children}</svg></div>`;
  // a line through points with an arrow head at the end (both: at the start too)
  const head = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, x = (b[0] - a[0]) / l, y = (b[1] - a[1]) / l, p = (k, s) => `${(b[0] - x * k - y * s).toFixed(1)} ${(b[1] - y * k + x * s).toFixed(1)}`; return `M${b[0]} ${b[1]}L${p(9, 5)}L${p(9, -5)}Z`; };
  const Ln = ({ p, hot, both, plain }) => { const n = p.length, c = hot ? ' hot' : ''; return html`<g><path d=${'M' + p.map(q => q.join(' ')).join('L')} className=${'acv2-ln' + c} />${!plain && html`<path d=${head(p[n - 2], p[n - 1])} className=${'acv2-hd' + c} />`}${both && html`<path d=${head(p[1], p[0])} className=${'acv2-hd' + c} />`}</g>`; };
  const tapKey = f => q => { if (q.key === 'Enter' || q.key === ' ') { q.preventDefault(); f(); } };

  /* ── the instruction set (slide table): opcode, symbol, type ── */
  const ISA = [['00001010', 'LOAD MQ', 0], ['00001001', 'LOAD MQ,M(X)', 0], ['00100001', 'STOR M(X)', 0], ['00000001', 'LOAD M(X)', 0], ['00000010', 'LOAD -M(X)', 0], ['00000011', 'LOAD |M(X)|', 0], ['00000100', 'LOAD -|M(X)|', 0],
    ['00001101', 'JUMP M(X,0:19)', 1], ['00001110', 'JUMP M(X,20:39)', 1], ['00001111', 'JUMP +M(X,0:19)', 2], ['00010000', 'JUMP +M(X,20:39)', 2],
    ['00000101', 'ADD M(X)', 3], ['00000111', 'ADD |M(X)|', 3], ['00000110', 'SUB M(X)', 3], ['00001000', 'SUB |M(X)|', 3], ['00001011', 'MUL M(X)', 3], ['00001100', 'DIV M(X)', 3], ['00010100', 'LSH', 3], ['00010101', 'RSH', 3], ['00010010', 'STOR M(X,8:19)', 4], ['00010011', 'STOR M(X,28:39)', 4]];
  const TYPES = ['Data transfer', 'Unconditional branch', 'Conditional branch', 'Arithmetic', 'Address modify'];
  const OP = Object.fromEntries(ISA.map(r => [r[1], r[0]])), bin = (n, w) => n.toString(2).padStart(w, '0');
  const put = (sym, x) => sym.replace('X', x), Opts = () => TYPES.map((t, k) => html`<optgroup key=${k} label=${t}>${ISA.filter(r => r[2] === k).map(r => html`<option key=${r[1]} value=${r[1]}>${r[1]}</option>`)}</optgroup>`);

  /* ── section 0: the vacuum tube. The grid regulates the electrons from the cathode to the plate ── */
  function Tube({ ar }) {
    const [g, setG] = useState(2), xs = [[], [155], [131, 179], [119, 143, 167, 191]][g];
    const cap = [['The grid holds the electrons back: <b>no current</b> reaches the plate.', 'الـ grid حاجزة الإلكترونات: <b>مفيش تيار</b> بيوصل للـ plate.'], ['The grid lets a <b>few</b> electrons through.', 'الـ grid معدية إلكترونات <b>قليلة</b>.'], ['The grid lets <b>more</b> electrons through.', 'الـ grid معدية إلكترونات <b>أكتر</b>.'], ['The grid is fully open: the <b>most</b> electrons reach the plate.', 'الـ grid مفتوحة على الآخر: <b>أكبر عدد</b> من الإلكترونات بيوصل للـ plate.']][g];
    return html`<${Frame} ar=${ar} en=${cap[0] + ' The <b>grid regulates the flow of electrons from the cathode</b>. ENIAC had 18,000 of these.'} a=${cap[1] + ' يعني <b>الـ grid بتنظم مرور الإلكترونات اللي طالعة من الـ cathode</b>. والـ ENIAC كان فيه 18,000 واحدة زيها.'}>
      <${Svg} w=${310} h=${186} label="Vacuum tube: plate at the top, grid in the middle, cathode at the bottom">
        <path d="M105 170V60A50 50 0 0 1 205 60V170Z" className="acv2-bx" />
        <rect x="117" y="38" width="76" height="9" rx="2" fill="var(--ink)" /><path d=${`M113 94H197`} stroke="var(--fig-k, var(--k-compiler))" strokeWidth="4" strokeDasharray=${['84 0', '20 7', '12 10', '7 14'][g]} /><rect x="117" y="150" width="76" height="8" rx="2" fill="var(--pen)" />
        ${xs.map((x, i) => [0, 1].map(k => html`<circle key=${i + '-' + k} cx=${x} cy=${calm() ? 80 + k * 48 : 148} r="4.5" className="acv2-el" style=${{ animationDelay: -(i * .37 + k * .75) + 's' }} />`))}
        ${g === 0 && [126, 146, 166, 186].map(x => html`<circle key=${x} cx=${x} cy=${132} r="4.5" fill="var(--fig-k, var(--k-compiler))" />`)}
        <text x="8" y="47">Plate</text><path d="M50 42H112" className="acv2-ln" /><text x="8" y="99" className="k">Grid</text><path d="M42 94H108" className="acv2-ln" /><text x="8" y="159">Cathode</text><path d="M70 154H112" className="acv2-ln" />
        <text x="214" y="99" className="s g">glass tube</text>
      </${Svg}>
      <label className="acv2-rg"><span>Grid</span><input type="range" min="0" max="3" step="1" value=${g} onInput=${e => setG(+e.target.value)} onChange=${() => {}} aria-label="How open the grid is" /><b>${g} / 3</b></label>
    </${Frame}>`;
  }

  /* ── section 2: build a 40-bit word from two instructions ── */
  function Word({ ar }) {
    const [w, setW] = useState([['LOAD M(X)', 100], ['ADD M(X)', 101]]), set = (i, j, v) => setW(w.map((r, k) => k === i ? r.map((q, m) => m === j ? v : q) : r));
    const code = w.map(([o, x]) => OP[o] + bin(/X/.test(o) ? x : 0, 12)), nm = w.map(([o, x]) => put(o, x));
    const Row = i => html`<${React.Fragment} key=${i}><span>${i ? 'Right' : 'Left'}</span><select className="acv2-sel" value=${w[i][0]} onChange=${e => set(i, 0, e.target.value)} aria-label=${(i ? 'Right' : 'Left') + ' instruction'}>${Opts()}</select>
      <span>X</span><div className="acv2-ad"><button type="button" aria-label=${(i ? 'Right' : 'Left') + ' address minus 1'} onClick=${() => set(i, 1, Math.max(0, w[i][1] - 1))}>−</button><input type="range" min="0" max="999" value=${w[i][1]} onInput=${e => set(i, 1, +e.target.value)} onChange=${() => {}} aria-label=${(i ? 'Right' : 'Left') + ' address'} /><button type="button" aria-label=${(i ? 'Right' : 'Left') + ' address plus 1'} onClick=${() => set(i, 1, Math.min(999, w[i][1] + 1))}>+</button><b>${w[i][1]}</b></div></${React.Fragment}>`;
    const Bits = i => html`<div className="acv2-bits" key=${'b' + i}><div className="acv2-bl"><span>${i ? 'bits 20:27' : 'bits 0:7'}</span><span>${i ? 'bits 28:39' : 'bits 8:19'}</span></div><div className="acv2-bt">${[...code[i]].map((c, k) => html`<i key=${k} className=${k < 8 ? 'o' : ''}>${c}</i>`)}</div></div>`;
    return html`<${Frame} ar=${ar} en=${`One word = <b>${nm[0]}</b> | <b>${nm[1]}</b>. Coloured: the 8-bit opcode. White: the 12-bit address in binary. 2 × (8 + 12) = 40 bits.`} a=${`الكلمة دي فيها تعليمتين: ${LT(`<b>${nm[0]}</b> | <b>${nm[1]}</b>`)}الملوّن هو الـ opcode وطوله 8 bits، والباقي العنوان بالـ binary وطوله 12 bits. المجموع ${B('2 × (8 + 12) = 40')}.`}>
      <div className="acv2-ed">${Row(0)}${Row(1)}</div>${Bits(0)}${Bits(1)}
    </${Frame}>`;
  }

  /* ── section 3: the structure of the IAS. Tap a part: its connections and its job ── */
  const N = { AC: [92, 20, 60, 26], MQ: [168, 20, 60, 26], ALC: [92, 58, 200, 24, 'Arithmetic-logic circuits'], MBR: [92, 96, 60, 26], MAR: [92, 162, 54, 26], IBR: [166, 162, 54, 26], IR: [240, 162, 52, 26], PC: [92, 210, 54, 26], CC: [166, 210, 126, 26, 'Control circuits'], M: [4, 92, 58, 144], IO: [4, 20, 58, 48] };
  // from, to, points, two-way
  const E = [['AC', 'ALC', [[122, 46], [122, 58]], 1], ['MQ', 'ALC', [[198, 46], [198, 58]], 1], ['ALC', 'MBR', [[122, 82], [122, 96]], 1], ['M', 'MBR', [[62, 114], [92, 114]], 1], ['IO', 'MBR', [[62, 44], [77, 44], [77, 104], [92, 104]], 1],
    ['MBR', 'MAR', [[136, 122], [136, 142], [119, 142], [119, 162]]], ['MBR', 'IBR', [[136, 122], [136, 142], [193, 142], [193, 162]]], ['MBR', 'IR', [[136, 122], [136, 142], [266, 142], [266, 162]]], ['IBR', 'MAR', [[166, 175], [146, 175]]], ['IBR', 'IR', [[220, 175], [240, 175]]], ['PC', 'MAR', [[119, 210], [119, 188]], 1], ['MAR', 'M', [[92, 175], [62, 175]]], ['IR', 'CC', [[266, 188], [266, 210]]]];
  const PARTS = [
    ['M', 'Main memory (M)', 'stores <b>instructions and data</b>: 1000 words of 40 bits.', 'بتخزن <b>التعليمات والداتا</b>: 1000 كلمة، كل واحدة 40 bits.'],
    ['IO', 'I/O equipment (I, O)', 'input and output equipment <b>operated by the control unit</b>. Its data pass through the MBR.', 'أجهزة الإدخال والإخراج، <b>بيشغلها الـ control unit</b>. والداتا بتاعتها بتعدي على الـ MBR.'],
    ['MBR', 'MBR, 40 bits', 'the door for <b>contents</b>. It contains a word to be stored in memory or sent to the I/O unit, or receives a word from them.', 'باب <b>المحتوى</b>: بيشيل الكلمة اللي رايحة للـ memory أو الـ I/O، أو اللي جاية منهم.'],
    ['MAR', 'MAR, 12 bits', 'the door for <b>addresses</b>. It specifies the address in memory of the word to be written from or read into the MBR.', 'باب <b>العناوين</b>: بيحدد عنوان الكلمة اللي هتتكتب من الـ MBR أو هتتقري فيه.'],
    ['PC', 'PC, 12 bits', 'contains the address of the <b>next instruction pair</b> to be fetched from memory.', 'بيشيل عنوان <b>جوز التعليمات الجاي</b> اللي هيتجاب من الـ memory.'],
    ['IBR', 'IBR, 20 bits', 'holds temporarily the <b>right-hand instruction</b> from a word in memory.', 'بيشيل مؤقتًا <b>التعليمة اليمين</b> من الكلمة.'],
    ['IR', 'IR, 8 bits', 'contains the <b>8-bit opcode</b> instruction being executed.', 'بيشيل الـ <b>opcode</b> (8 bits) بتاع التعليمة اللي بتتنفذ دلوقتي.'],
    ['CC', 'Control circuits', 'the IR feeds them, and they send the <b>control signals</b> to the rest of the machine.', 'الـ IR بيغذيها، وهي بتبعت <b>control signals</b> لباقي الجهاز.'],
    ['ALC', 'Arithmetic-logic circuits', 'the part of the ALU that <b>operates on binary data</b>.', 'الجزء اللي <b>بيحسب على الـ binary data</b> جوه الـ ALU.'],
    ['AC', 'AC, 40 bits', 'holds temporarily operands and results of ALU operations. In a product: the <b>most significant</b> 40 bits.', 'بيشيل مؤقتًا الأرقام والنتايج بتاعة الـ ALU. وفي الضرب بياخد الـ 40 bits <b>الأعلى قيمة</b>.'],
    ['MQ', 'MQ, 40 bits', 'also holds operands and results. In a product: the <b>least significant</b> 40 bits.', 'برضه بيشيل أرقام ونتايج. وفي الضرب بياخد الـ 40 bits <b>الأقل قيمة</b>.']];
  function Ias({ ar }) {
    const steps = PARTS.map(p => ({ en: `<b>${p[1]}</b>: ${p[2]}`, ar: `${/^(MBR|MAR|PC|IBR|IR|AC|MQ)/.test(p[1]) ? 'الـ ' : 'الجزء '}<b>${B(p[1])}</b>: ${p[3]}` }));
    const [i, ctl] = useSteps(steps.length, 3200), cur = PARTS[i][0], ed = E.map(e => e[0] === cur || e[1] === cur), near = new Set(E.filter((e, k) => ed[k]).flatMap(e => [e[0], e[1]]));
    const order = E.map((e, k) => k).sort((a, b) => ed[a] - ed[b]);
    return html`<${Frame} ar=${ar} en=${steps[i].en} a=${steps[i].ar} bar=${html`<${Bar} steps=${steps} i=${i} ctl=${ctl} />`}>
      <${Svg} w=${310} h=${268} label="Structure of the IAS computer: memory and I/O on the left, the CPU with its ALU and program control unit on the right">
        <rect x="83" y="3" width="224" height="124" rx="8" className="acv2-bx un" /><rect x="83" y="132" width="224" height="132" rx="8" className="acv2-bx un" />
        <text x="301" y="40" textAnchor="end" className="g">ALU</text><text x="195" y="256" textAnchor="middle" className="s g">Program control unit</text>
        ${order.map(k => html`<${Ln} key=${k} p=${E[k][2]} both=${E[k][3]} hot=${ed[k]} />`)}
        ${Object.keys(N).map(n => { const [x, y, w, h, l] = N[n], hot = n === cur, cls = hot ? 'w' : '', go = () => ctl.go(PARTS.findIndex(p => p[0] === n)), cy = y + h / 2 + 5, cx = x + w / 2;
          return html`<g key=${n} className="acv2-tap" role="button" tabIndex=${0} aria-label=${PARTS.find(p => p[0] === n)[1]} onClick=${go} onKeyDown=${tapKey(go)}><rect x=${x} y=${y} width=${w} height=${h} rx="5" className=${'acv2-bx' + (hot ? ' hot' : near.has(n) ? ' near' : '')} />
            ${n === 'M' ? ['Main', 'mem-', 'ory'].map((s, j) => html`<text key=${j} x=${cx} y=${cy - 18 + j * 18} textAnchor="middle" className=${cls}>${s}</text>`) : html`<text x=${cx} y=${cy} textAnchor="middle" className=${(l ? 's ' : '') + cls}>${n === 'IO' ? 'I/O' : l || n}</text>`}</g>`; })}
      </${Svg}>
    </${Frame}>`;
  }

  /* ── section 6: the flowchart, one path at a time ── */
  const FB = { A: [8, 62, 130, 60, ['IR ← IBR(0:7)', 'MAR ← IBR(8:19)', 'PC ← PC + 1']], B: [160, 62, 146, 42, ['MAR ← PC', 'MBR ← M(MAR)']], C: [16, 178, 136, 60, ['IR ← MBR(20:27)', 'MAR ← MBR(28:39)', 'PC ← PC + 1']], D: [160, 178, 146, 60, ['IBR ← MBR(20:39)', 'IR ← MBR(0:7)', 'MAR ← MBR(8:19)']] };
  const FE = [['1', [[50, 24], [30, 24], [30, 62]]], ['23', [[260, 24], [283, 24], [283, 62]]], ['23', [[233, 104], [233, 124]]], ['3', [[164, 139], [146, 139], [146, 178]]], ['2', [[233, 154], [233, 178]]], ['1', [[8, 92], [3, 92], [3, 252], [72, 252]]], ['3', [[84, 238], [84, 248]]], ['2', [[233, 238], [233, 248]]]];
  const FC = [['1', 'A', 'The next instruction is waiting in the IBR: <b>no memory access is required</b>. The word is finished after it, so <b>PC ← PC + 1</b>.', `التعليمة الجاية مستنية في الـ IBR: <b>مش محتاجين نروح للـ memory</b>. وبعدها الكلمة خلصت، فالـ PC يزيد واحد.`], ['2', 'BD', 'Read the word at PC, then take the <b>left</b> instruction and save the right one in the IBR. <b>PC is not incremented</b>.', 'اقرا الكلمة اللي عنوانها في الـ PC، ونفّذ <b>الشمال</b> وشيل اليمين في الـ IBR. <b>والـ PC مش بيزيد</b>.'], ['3', 'BC', 'Left not required, for example after a jump to a right half: take bits <b>20:27 and 28:39</b>, then <b>PC ← PC + 1</b>.', `الشمال مش مطلوب، زي بعد jump لنص يمين: خد الـ bits من ${B('20:27')} ومن ${B('28:39')}، وبعدها الـ PC يزيد واحد.`]];
  const FX = [['LOAD: AC ← M(X)', ['MBR ← M(MAR)', 'AC ← MBR'], 'Read the word into the MBR, then copy it to the AC.', 'هات الكلمة في الـ MBR، وبعدين انقلها للـ AC.'], ['Go to M(X, 0:19)', ['PC ← MAR'], 'An unconditional jump only changes the PC. The next fetch does the rest.', 'الـ jump كل اللي بيعمله إنه بيغير الـ PC. والباقي على الـ fetch اللي بعده.'], ['If AC > 0 then go to M(X, 0:19)', ['Yes: PC ← MAR', 'No: nothing'], 'One extra question: is AC > 0? If no, nothing happens and the program simply continues.', `فيه سؤال زيادة: هل ${B('AC > 0')}؟ لو لأ، مفيش حاجة بتحصل والبرنامج بيكمل عادي.`], ['ADD: AC ← AC + M(X)', ['MBR ← M(MAR)', 'AC ← AC + MBR'], 'The same read as LOAD, but the MBR is added to the AC.', 'نفس قراية الـ LOAD، بس الـ MBR بيتجمع على الـ AC.']];
  function Flow({ ar }) {
    const [tab, setTab] = useState(0), [c, setC] = useState(1), [x, setX] = useState(0), [id, on, en, a] = FC[c];
    return html`<${Frame} ar=${ar} en=${tab ? FX[x][2] : en} a=${tab ? FX[x][3] : a}>
      <${Chips} items=${['Fetch cycle', 'Execution cycle']} on=${tab} pick=${setTab} />
      ${tab === 0 ? html`<${Svg} w=${310} h=${272} label="Fetch cycle of the IAS flowchart">
          ${FE.map((e, k) => html`<${Ln} key=${k} p=${e[1]} hot=${e[0].includes(id)} />`)}
          <path d="M50 24L64 6H246L260 24L246 42H64Z" className="acv2-bx near" /><text x="155" y="29" textAnchor="middle" className="s">Next instruction in IBR?</text>
          <path d="M164 139L176 124H290L302 139L290 154H176Z" className=${'acv2-bx' + (id !== '1' ? ' near' : '')} /><text x="233" y="144" textAnchor="middle" className="s">Left required?</text>
          <text x="37" y="56" className=${id === '1' ? 's k' : 's g'}>Yes</text><text x="276" y="56" textAnchor="end" className=${id !== '1' ? 's k' : 's g'}>No</text><text x="140" y="160" textAnchor="end" className=${id === '3' ? 's k' : 's g'}>No</text><text x="241" y="171" className=${id === '2' ? 's k' : 's g'}>Yes</text>
          ${Object.keys(FB).map(k => { const [bx, y, w, h, l] = FB[k], hot = on.includes(k); return html`<g key=${k}><rect x=${bx} y=${y} width=${w} height=${h} rx="5" className=${'acv2-bx' + (hot ? ' hot' : '')} />${l.map((s, j) => html`<text key=${j} x=${bx + w / 2} y=${y + 17 + j * 17.5} textAnchor="middle" className=${'m' + (hot ? ' w' : '')}>${s}</text>`)}</g>`; })}
          <rect x="72" y="248" width="234" height="22" rx="5" className="acv2-bx" /><text x="189" y="264" textAnchor="middle" className="s">Decode the instruction in IR</text>
        </${Svg}><div style=${{ height: '8px' }}></div><${Chips} items=${['IBR is full', 'Left needed', 'Right needed']} on=${c} pick=${setC} />`
      : html`<div className="acv2-ex"><p>Decode the instruction in IR ↓</p>${FX.map((r, k) => html`<button key=${k} type="button" aria-pressed=${String(x === k)} onClick=${() => setX(k)}><span>${r[0]}</span><span>${r[1].map((s, j) => html`<span key=${j} style=${{ display: 'block' }}>${s}</span>`)}</span></button>`)}<p>↓ Back to the first question of the fetch cycle</p></div>`}
    </${Frame}>`;
  }

  /* ── section 7: run IAS programs one micro-operation at a time. The machine follows the lecture's flowchart ── */
  const PG = [
    { n: 'The lecture\'s four', pc: 8, words: { 8: [['LOAD M(X)', 100], ['ADD M(X)', 101]], 9: [['STOR M(X)', 102], ['JUMP M(X,0:19)', 8]] }, data: { 100: 5, 101: 7, 102: null }, count: 4 },
    { n: 'Jump to a right half', pc: 8, words: { 8: [['LOAD M(X)', 100], ['JUMP +M(X,20:39)', 9]], 9: [['ADD M(X)', 101], ['STOR M(X)', 102]] }, data: { 100: 5, 101: 7, 102: null }, count: 3 }];
  function runIas(p) {
    const s = { PC: p.pc, MAR: null, IR: null, IBR: null, MBR: null, AC: null }, data = { ...p.data }, out = []; let right = false, fetches = 0, uses = 0, word = null;
    const say = (hot, mem, en, ar) => out.push({ ...s, data: { ...data }, hot, mem, fetches, uses, en, ar });
    say([], '', `Start: PC = ${p.pc}, the IBR is empty. Press Next.`, `البداية: ${B('PC = ' + p.pc)} والـ IBR فاضي. دوس Next.`);
    for (let n = 1; n <= p.count; n++) {
      let ins;
      if (s.IBR) { ins = s.IBR; s.IBR = null; s.IR = ins[0]; s.MAR = ins[1]; s.PC++; say(['IBR', 'IR', 'MAR', 'PC'], '', `<b>${n}. Fetch:</b> the instruction waits in the IBR, so no memory access. IR ← opcode, MAR ← ${ins[1]}, PC ← ${s.PC}.`, `<b>التعليمة ${n}، fetch:</b> مستنية في الـ IBR، فمش هنروح للـ memory. الـ opcode راح للـ IR والعنوان ${ins[1]} للـ MAR، والـ PC بقى ${s.PC}.`); }
      else {
        s.MAR = s.PC; word = p.words[s.PC]; s.MBR = 'word ' + s.PC; fetches++; say(['MAR', 'MBR'], 'w' + s.PC, `<b>${n}. Fetch:</b> the IBR is empty. MAR ← PC = ${s.PC}, then MBR ← M(MAR): the whole word ${s.PC}.`, `<b>التعليمة ${n}، fetch:</b> الـ IBR فاضي. الـ MAR ياخد الـ PC يعني ${s.PC}، والكلمة ${s.PC} كلها تيجي في الـ MBR.`);
        if (right) { ins = word[1]; right = false; s.IR = ins[0]; s.MAR = ins[1]; s.PC++; say(['IR', 'MAR', 'PC'], '', `Left <b>not</b> required: IR ← MBR(20:27), MAR ← MBR(28:39) = ${ins[1]}, PC ← ${s.PC}.`, `الشمال <b>مش</b> مطلوب، ناخد اليمين: الـ opcode للـ IR، والعنوان ${ins[1]} للـ MAR، والـ PC بقى ${s.PC}.`); }
        else { ins = word[0]; s.IBR = word[1]; s.IR = ins[0]; s.MAR = ins[1]; say(['IBR', 'IR', 'MAR'], '', `Left required: the right one waits in the IBR, IR ← opcode, MAR ← ${ins[1]}. <b>PC stays ${s.PC}.</b>`, `الشمال مطلوب: اليمين تستنى في الـ IBR، والـ opcode للـ IR، والعنوان ${ins[1]} للـ MAR. <b>والـ PC لسه ${s.PC}.</b>`); }
      }
      const [o, x] = ins, nm = put(o, x);
      if (/^JUMP/.test(o)) { const go = !/\+/.test(o) || s.AC >= 0; if (go) { s.PC = s.MAR; s.IBR = null; right = /20:39/.test(o); } say(['PC'], '', `<b>Execute ${nm}:</b> ${/\+/.test(o) ? `AC = ${s.AC} is ${go ? '' : 'not '}nonnegative, ` : ''}${go ? `PC ← MAR = ${s.PC}${right ? ', and the right half is wanted' : ''}.` : 'no jump.'}`, `<b>نفّذ:</b> ${LT(nm)}${/\+/.test(o) ? `الـ AC بـ ${s.AC}، يعني ${go ? 'مش سالب' : 'سالب'}. ` : ''}${go ? `الـ PC ياخد الـ MAR ويبقى ${s.PC}${right ? '، والمطلوب النص اليمين' : ''}.` : 'مفيش jump.'}`); }
      else if (/^STOR/.test(o)) { s.MBR = s.AC; data[x] = s.AC; uses++; say(['MBR'], 'd' + x, `<b>Execute ${nm}:</b> MBR ← AC, then M(${x}) ← MBR = ${s.AC}.`, `<b>نفّذ:</b> ${LT(nm)}الـ AC يروح للـ MBR ومنه للـ memory: المكان ${x} بقى فيه ${s.AC}.`); }
      else { const add = /^ADD/.test(o), old = s.AC; s.MBR = data[x]; uses++; s.AC = add ? s.AC + s.MBR : s.MBR; say(['MBR', 'AC'], 'd' + x, `<b>Execute ${nm}:</b> MBR ← M(${x}) = ${s.MBR}, then AC ← ${add ? `${old} + ${s.MBR} = ${s.AC}` : s.AC}.`, `<b>نفّذ:</b> ${LT(nm)}الـ MBR جاب ${s.MBR} من المكان ${x}، والـ AC بقى ${add ? B(`${old} + ${s.MBR} = ${s.AC}`) : s.AC}.`); }
    }
    return out;
  }
  const RUNS = PG.map(runIas);
  function RunOne({ k, ar }) {
    const S = RUNS[k], p = PG[k], [i, setI] = useState(0), s = S[i], f = v => v == null ? '-' : String(v);
    const R = (n, v, span) => html`<div key=${n} className=${'acv2-r' + (s.hot.includes(n) ? ' new' : '')} style=${{ gridColumn: 'span ' + span }}><small>${n}</small><b>${v}</b></div>`;
    return html`<div>
      <div className="acv2-regs">${R('PC', f(s.PC), 2)}${R('MAR', f(s.MAR), 2)}${R('IR', s.IR ? OP[s.IR] : '-', 2)}${R('IBR', s.IBR ? put(...s.IBR) : 'empty', 4)}${R('AC', f(s.AC), 2)}</div>
      <div className="acv2-regs">${R('MBR', f(s.MBR), 3)}<div className="acv2-r" style=${{ gridColumn: 'span 3' }}><small>IR means</small><b>${s.IR ? s.IR.split(' ')[0] : '-'}</b></div></div>
      <div className="acv2-mem">${Object.keys(p.words).map(a => html`<div key=${a}><span>${a}</span><span>${p.words[a].map((w, j) => html`<${React.Fragment} key=${j}>${j ? '|' : ''}<u className=${s.mem === 'w' + a ? 'hot' : ''}>${put(...w)}</u></${React.Fragment}>`)}</span></div>`)}
        <div className="d">${Object.keys(s.data).map(a => html`<span key=${a} style=${{ color: 'var(--ink)' }}><u className=${s.mem === 'd' + a ? 'hot' : ''}>${a}: ${f(s.data[a])}</u></span>`)}</div></div>
      <p className="acv2-ct">Instruction fetches: <b>${s.fetches}</b> · Data reads and writes: <b>${s.uses}</b></p>
      <div className="fig-cap" aria-live="polite" style=${{ padding: '8px 2px 6px' }}><span dangerouslySetInnerHTML=${{ __html: s.en }}></span>${ar && html`<span className="ar" dangerouslySetInnerHTML=${{ __html: s.ar }}></span>`}</div>
      <div className="fig-bar" style=${{ padding: 0 }}><b style=${{ font: '700 .86rem/1 var(--mono)' }}>${i} / ${S.length - 1}</b><span className="grow"></span>
        <button type="button" className="fig-btn" aria-label="Previous step" disabled=${i === 0} onClick=${() => setI(i - 1)}>‹ Back</button><button type="button" className="fig-btn solid" aria-label="Next step" disabled=${i === S.length - 1} onClick=${() => setI(i + 1)}>Next ›</button><button type="button" className="fig-btn" aria-label="Restart" onClick=${() => setI(0)}>↻</button></div></div>`;
  }
  function Run({ ar }) { const [k, setK] = useState(0);
    return html`<figure className="fig"><div className="fig-stage"><${Chips} items=${PG.map(p => p.n)} on=${k} pick=${setK} /><${RunOne} key=${k} k=${k} ar=${ar} /></div></figure>`; }

  /* ── section 8: one instruction, real values ── */
  function doIns(sym, ac, mq, m) {
    const r = { AC: ac, MQ: mq, M: m }, abs = Math.abs(m), pos = v => Math.abs(v);
    switch (sym) {
      case 'LOAD MQ': r.AC = mq; return [r, 'AC ← MQ'];
      case 'LOAD MQ,M(X)': r.MQ = m; return [r, 'MQ ← M(X)'];
      case 'STOR M(X)': r.M = ac; return [r, 'M(X) ← AC'];
      case 'LOAD M(X)': r.AC = m; return [r, 'AC ← M(X)'];
      case 'LOAD -M(X)': r.AC = m === 0 ? 0 : -m; return [r, 'AC ← -M(X)'];
      case 'LOAD |M(X)|': r.AC = abs; return [r, 'AC ← |M(X)|'];
      case 'LOAD -|M(X)|': r.AC = abs === 0 ? 0 : -abs; return [r, 'AC ← -|M(X)|'];
      case 'ADD M(X)': r.AC = ac + m; return [r, 'AC ← AC + M(X)'];
      case 'ADD |M(X)|': r.AC = ac + abs; return [r, 'AC ← AC + |M(X)|'];
      case 'SUB M(X)': r.AC = ac - m; return [r, 'AC ← AC - M(X)'];
      case 'SUB |M(X)|': r.AC = ac - abs; return [r, 'AC ← AC - |M(X)|'];
      case 'MUL M(X)': { const z = mq * m, H = 2 ** 40; r.AC = Math.floor(z / H); r.MQ = z % H; return [r, 'AC, MQ ← MQ × M(X)']; }
      case 'DIV M(X)': if (!m) return [r, 'cannot divide by 0']; r.MQ = Math.floor(ac / m); r.AC = ac % m; return [r, 'MQ, AC ← AC ÷ M(X)'];
      case 'LSH': r.AC = ac * 2; return [r, 'AC ← AC × 2'];
      case 'RSH': r.AC = Math.floor(ac / 2); return [r, 'AC ← AC ÷ 2'];
    }
    const h = /0:19/.test(sym) ? 'left' : 'right';
    if (/^JUMP/.test(sym)) { const go = !/\+/.test(sym) || ac >= 0; return [r, go ? `next: ${h} half of M(X)` : 'AC is negative: no jump', go]; }
    return [r, `${/8:19/.test(sym) ? 'left' : 'right'} address field ← ${bin(ac, 12)}`];
  }
  const IA = { 'LOAD MQ': 'محتوى الـ MQ بيتنقل للـ AC.', 'LOAD MQ,M(X)': 'محتوى المكان X بيتنقل للـ MQ.', 'STOR M(X)': 'محتوى الـ AC بيتخزن في المكان X.', 'LOAD M(X)': 'محتوى المكان X بييجي في الـ AC.', 'LOAD -M(X)': 'القيمة بتيجي في الـ AC بعكس الإشارة.', 'LOAD |M(X)|': 'القيمة المطلقة بتيجي في الـ AC.', 'LOAD -|M(X)|': 'سالب القيمة المطلقة بييجي في الـ AC.', 'JUMP M(X,0:19)': 'التعليمة الجاية من النص الشمال في X.', 'JUMP M(X,20:39)': 'التعليمة الجاية من النص اليمين في X.', 'JUMP +M(X,0:19)': 'لو الـ AC مش سالب، التعليمة الجاية من النص الشمال في X.', 'JUMP +M(X,20:39)': 'لو الـ AC مش سالب، التعليمة الجاية من النص اليمين في X.', 'ADD M(X)': 'بيجمع قيمة X على الـ AC.', 'ADD |M(X)|': 'بيجمع القيمة المطلقة على الـ AC.', 'SUB M(X)': 'بيطرح قيمة X من الـ AC.', 'SUB |M(X)|': 'بيطرح القيمة المطلقة من الـ AC.', 'MUL M(X)': 'بيضرب X في الـ MQ. النص الأعلى في الـ AC والأقل في الـ MQ. الأرقام الصغيرة كلها بتنزل في الـ MQ.', 'DIV M(X)': 'بيقسم الـ AC على X. الناتج في الـ MQ والباقي في الـ AC.', 'LSH': 'بيزحلق الـ AC شمال خانة، يعني ضرب في 2.', 'RSH': 'بيزحلق الـ AC يمين خانة، يعني قسمة على 2.', 'STOR M(X,8:19)': 'بيغير حقل العنوان الشمال في X بآخر 12 bit يمين من الـ AC.', 'STOR M(X,28:39)': 'بيغير حقل العنوان اليمين في X بآخر 12 bit يمين من الـ AC.' };
  const IE = { 'LOAD MQ': 'Transfer contents of register MQ to the AC.', 'LOAD MQ,M(X)': 'Transfer contents of memory location X to MQ.', 'STOR M(X)': 'Transfer contents of the accumulator to memory location X.', 'LOAD M(X)': 'Transfer M(X) to the accumulator.', 'LOAD -M(X)': 'Transfer -M(X) to the accumulator.', 'LOAD |M(X)|': 'Transfer the absolute value of M(X) to the accumulator.', 'LOAD -|M(X)|': 'Transfer -|M(X)| to the accumulator.', 'JUMP M(X,0:19)': 'Take the next instruction from the left half of M(X).', 'JUMP M(X,20:39)': 'Take the next instruction from the right half of M(X).', 'JUMP +M(X,0:19)': 'If the AC is nonnegative, take the next instruction from the left half of M(X).', 'JUMP +M(X,20:39)': 'If the AC is nonnegative, take the next instruction from the right half of M(X).', 'ADD M(X)': 'Add M(X) to AC; put the result in AC.', 'ADD |M(X)|': 'Add |M(X)| to AC; put the result in AC.', 'SUB M(X)': 'Subtract M(X) from AC; put the result in AC.', 'SUB |M(X)|': 'Subtract |M(X)| from AC; put the result in AC.', 'MUL M(X)': 'Multiply M(X) by MQ: most significant bits in AC, least significant in MQ. A small product fits in MQ alone.', 'DIV M(X)': 'Divide AC by M(X): quotient in MQ, remainder in AC.', 'LSH': 'Multiply the AC by 2: shift left one bit position.', 'RSH': 'Divide the AC by 2: shift right one position.', 'STOR M(X,8:19)': 'Replace the left address field at M(X) by the 12 rightmost bits of AC.', 'STOR M(X,28:39)': 'Replace the right address field at M(X) by the 12 rightmost bits of AC.' };
  function Isa({ ar }) {
    const [op, setOp] = useState('DIV M(X)'), [v, setV] = useState([17, 6, 5]), pos = /MUL|DIV|LSH|RSH|,8:19|,28:39/.test(op), V = pos ? v.map(Math.abs) : v, [r, rule, jump] = doIns(op, V[0], V[1], V[2]), q = ISA.find(x => x[1] === op);
    const Cell = (n, a, b, w) => html`<div key=${n} className=${'acv2-r c' + (a !== b ? ' new' : '')} style=${{ gridColumn: 'span 2' }}><small>${n}</small><b>${a === b ? a : `${a} → ${b}`}</b></div>`;
    return html`<${Frame} ar=${ar} en=${`<b>${TYPES[q[2]]}</b>, opcode ${q[0]}. ${IE[op]}`} a=${`التعليمة: ${LT(`<b>${op}</b> &nbsp; ${q[0]}`)}${IA[op]}`}>
      <select className="acv2-sel" value=${op} onChange=${e => setOp(e.target.value)} aria-label="Choose an instruction">${Opts()}</select><div style=${{ height: '8px' }}></div>
      ${['AC', 'MQ', 'M(X)'].map((n, j) => html`<label key=${n} className="acv2-rg"><span>${n} before</span><input type="range" min=${pos ? 0 : -20} max="40" value=${V[j]} onInput=${e => setV(V.map((z, m) => m === j ? +e.target.value : z))} onChange=${() => {}} aria-label=${n + ' before'} /><b>${V[j]}</b></label>`)}
      <p className="acv2-num" style=${{ fontSize: '.95rem', margin: '8px 0' }}>${rule}</p>
      <div className="acv2-regs" style=${{ marginBottom: 0 }}>${Cell('AC', V[0], r.AC)}${Cell('MQ', V[1], r.MQ)}${Cell('M(X)', V[2], r.M)}</div>
    </${Frame}>`;
  }

  /* ── section 10: how the units are connected: data channels and a multiplexor, or one shared bus ── */
  function Bus({ ar }) {
    const [k, setK] = useState(1), [a, setA] = useState(1);
    const U = [['Console', 'controller'], ['CPU'], ['Main', 'memory'], ['I/O', 'module']], x = i => 4 + i * 77, NM = ['console controller', 'CPU', 'main memory', 'I/O module'], NA = ['الـ console controller', 'الـ CPU', 'الـ main memory', 'الـ I/O module'];
    return html`<${Frame} ar=${ar} en=${k ? `<b>PDP-8, bus structure:</b> the ${NM[a]} joins the same shared bus as everybody else, the <b>Omnibus</b>. Tap a unit.` : 'The <b>multiplexor</b> is the central termination point for data channels, CPU and memory. A <b>data channel</b> is an independent I/O module with its own processor and instruction set.'} a=${k ? `نظام الـ PDP-8: <b>bus structure</b>. ${NA[a]} متوصل على نفس الـ bus المشترك زي الباقيين، واسمه <b>Omnibus</b>. دوس على أي وحدة.` : 'الـ <b>multiplexor</b> هو نقطة التجمع بتاعة الـ data channels والـ CPU والـ memory. والـ <b>data channel</b> وحدة I/O مستقلة ليها processor و instruction set بتوعها.'}>
      <${Chips} items=${['IBM 7000: channels', 'PDP-8: Omnibus']} on=${k} pick=${setK} />
      ${k ? html`<${Svg} w=${310} h=${150} label="PDP-8: four units on one shared bus, the Omnibus">
          ${U.map((u, i) => { const go = () => setA(i); return html`<g key=${i} className="acv2-tap" role="button" tabIndex=${0} aria-label=${NM[i]} onClick=${go} onKeyDown=${tapKey(go)}><${Ln} p=${[[x(i) + 35, 62], [x(i) + 35, 100]]} both=${true} hot=${a === i} /><rect x=${x(i)} y="10" width="71" height="52" rx="6" className=${'acv2-bx' + (a === i ? ' hot' : '')} />${u.map((s, j) => html`<text key=${j} x=${x(i) + 35.5} y=${u.length > 1 ? 32 + j * 18 : 41} textAnchor="middle" className=${'s' + (a === i ? ' w' : '')}>${s}</text>`)}</g>`; })}
          <rect x="4" y="100" width="302" height="34" rx="6" className="acv2-bx near" /><text x="155" y="122" textAnchor="middle">Omnibus</text></${Svg}>`
      : html`<${Svg} w=${310} h=${190} label="IBM 7000: the CPU, the memory and the data channels meet at the multiplexor">
          ${[[95, 'CPU', 4, 8], [95, 'Memory', 4, 140]].map((q, i) => html`<g key=${i}><rect x=${q[2]} y=${q[3]} width="82" height="40" rx="6" className="acv2-bx" /><text x="45" y=${q[3] + 25} textAnchor="middle">${q[1]}</text><${Ln} p=${[[86, q[3] + 20], [112, q[3] + 20]]} both=${true} hot=${true} /></g>`)}
          <rect x="112" y="4" width="56" height="182" rx="6" className="acv2-bx near" /><text transform="translate(145 95) rotate(-90)" textAnchor="middle">Multiplexor</text>
          ${[20, 78, 136].map((y, i) => html`<g key=${y}><${Ln} p=${[[168, y + 17], [196, y + 17]]} both=${true} hot=${true} /><rect x="196" y=${y} width="110" height="34" rx="6" className="acv2-bx" /><text x="251" y=${y + 22} textAnchor="middle" className="s">Data channel</text></g>`)}</${Svg}>`}
    </${Frame}>`;
  }

  /* ── section 11: one count, two scales ── */
  const SN = ['SSI', 'MSI', 'LSI', 'VLSI', 'ULSI'], DEV = [100, 3000, 1e5, 1e8], GAT = [10, 100, 1e4, 1e5], lvl = (n, b) => { const i = b.findIndex(x => n <= x); return i < 0 ? 4 : i; };
  const STEPS = [5, 10, 20, 50, 100, 200, 500, 1000, 3000, 5000, 1e4, 2e4, 5e4, 1e5, 2e5, 1e6, 1e7, 1e8, 5e8, 1e9];
  const HOLD = [['basic gates and flip-flops', 'الـ gates الأساسية والـ flip-flops'], ['encoders, decoders, counters, registers, multiplexers, arithmetic circuits, small memories', 'حاجات زي encoders و decoders و counters و registers و multiplexers ودواير حسابية وذواكر صغيرة'], ['includes memories', 'فيها memories'], ['more than 10,000 to 100,000 equivalent gates', `من فوق ${B('10,000')} لحد ${B('100,000')} gate`], ['very large memories, larger microprocessors, larger single-chip computers', 'ذواكر ضخمة جدًا و microprocessors أكبر وكمبيوتر كامل على chip واحدة']];
  function Scale({ ar }) {
    const [i, setI] = useState(3), n = STEPS[i], d = lvl(n, DEV), g = lvl(n, GAT), f = n.toLocaleString('en-US');
    const Strip = (t, on) => html`<div className="acv2-sc"><p>${t}</p><div>${SN.map((s, j) => html`<span key=${s} className=${on === j ? 'on' : ''}>${s}</span>`)}</div></div>`;
    return html`<${Frame} ar=${ar} en=${`${f} <b>devices</b> on a chip: <b>${SN[d]}</b>. ${f} <b>equivalent gates</b>: <b>${SN[g]}</b>${d === g ? ', the same word this time' : ''}. ${SN[g]} on slide 20: ${HOLD[g][0]}.`} a=${`لو ${f} <b>devices</b> على الـ chip يبقى <b>${SN[d]}</b>. ولو ${f} <b>equivalent gates</b> يبقى <b>${SN[g]}</b>. الـ ${SN[g]} في سلايد 20: ${HOLD[g][1]}.`}>
      <p className="acv2-num">${f}</p><label className="acv2-rg"><span>How many?</span><input type="range" min="0" max=${STEPS.length - 1} value=${i} onInput=${e => setI(+e.target.value)} onChange=${() => {}} aria-label="How many on the chip" /><b></b></label>
      ${Strip('If they are devices (slide 19)', d)}${Strip('If they are equivalent gates (slide 20)', g)}
    </${Frame}>`;
  }

  /* ── section 13: two equal stages, with and without a pipeline ── */
  function Pipe({ ar }) {
    const NS = [2, 3, 4, 6], [k, setK] = useState(1), n = NS[k], T = 2 * n, [t0, setT] = useState(4), t = Math.min(t0, T), W = 300 / T, plain = Math.floor(t / 2), piped = Math.max(0, Math.min(n, t - 1));
    const Cell = (key, x, y, j, e, slot) => html`<g key=${key} opacity=${slot < t ? 1 : .38}><rect x=${x} y=${y} width=${W - 2} height="22" rx="4" className=${'acv2-bx' + (e ? ' hot' : '')} /><text x=${x + W / 2 - 1} y=${y + 16} textAnchor="middle" className=${'s' + (e ? ' w' : '')}>${(e ? 'E' : 'F') + (j + 1)}</text></g>`, H = 84 + n * 25;
    return html`<${Frame} ar=${ar} en=${`After ${t} time slot${t === 1 ? '' : 's'}: <b>${plain}</b> finished without a pipeline, <b>${piped}</b> with it. All ${n} instructions take 2n = ${T} slots without it and n + 1 = <b>${n + 1}</b> with it ‡.`} a=${`بعد ${t} time slots: خلص <b>${plain}</b> من غير pipeline و <b>${piped}</b> بيها. الـ ${n} تعليمات كلهم محتاجين ${B(`2n = ${T}`)} من غيرها، و ${B(`n + 1 = <b>${n + 1}</b>`)} بيها ‡.`}>
      <${Chips} items=${NS.map(x => x + ' instr.')} on=${k} pick=${setK} />
      <${Svg} w=${310} h=${H} label="Nonpipelined and pipelined execution of fetch and execute stages">
        <text x="5" y="16" className="s g">Nonpipelined (e.g. 8085)</text>${Array.from({ length: n }, (_, j) => [0, 1].map(e => Cell('n' + j + e, 5 + (2 * j + e) * W, 23, j, e, 2 * j + e)))}
        <text x="5" y="69" className="s g">Pipelined (e.g. 8086)</text>${Array.from({ length: n }, (_, j) => [0, 1].map(e => Cell('p' + j + e, 5 + (j + e) * W, 76 + j * 25, j, e, j + e)))}
        <path d=${`M${5 + t * W - 1} 20V${H - 2}`} stroke="var(--pen)" strokeWidth="2.4" strokeDasharray="5 4" /></${Svg}>
      <label className="acv2-rg"><span>Time slots</span><input type="range" min="0" max=${T} step="1" value=${t} onInput=${e => setT(+e.target.value)} onChange=${() => {}} aria-label="Time slots passed" /><b>${t}</b></label>
    </${Frame}>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'ac-2-tube': Tube, 'ac-2-word': Word, 'ac-2-ias': Ias, 'ac-2-flow': Flow, 'ac-2-run': Run, 'ac-2-isa': Isa, 'ac-2-bus': Bus, 'ac-2-scale': Scale, 'ac-2-pipe': Pipe });
  window.FIGS['ac-2-run'].trace = RUNS;
})();

/* ── part L3 ── */
// Computer Architecture visuals, Lecture 3: the execution trace simulator (lecture example, every exam problem, our longer ones), a random trace to fill in,
// the word format, fetch with and without a jump, program flow with and without interrupts on one time scale, the interrupt cycle, multiple interrupts in time, the system bus, bus widths.
// Every trace, time and count is computed here from the program or the durations.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar } = window.FIGKIT;
  const CSS = `
.acv3-ch{ display:grid; gap:6px; margin:0 0 10px; direction:ltr; }
.acv3-ch button, .acv3-bt{ min-width:0; min-height:36px; padding:3px 4px; font:700 .84rem/1.1 var(--body); border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.acv3-ch button[aria-pressed="true"]{ background:var(--fig-s, var(--hero)); border-color:transparent; color:#fff; }
.acv3-sel{ display:block; width:100%; min-height:38px; margin:0 0 10px; padding:4px 8px; font:700 .92rem/1.2 var(--body); color:var(--ink); background:var(--paper); border:1.5px solid var(--line); border-radius:8px; }
.acv3-m{ display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1fr); gap:12px; direction:ltr; align-items:start; max-width:420px; margin:0 auto; }
.acv3-h{ margin:0 0 4px; font:700 .8rem/1.2 var(--body); color:var(--graphite); }
.acv3-r{ display:grid; grid-template-columns:42px minmax(0,1fr); gap:5px; align-items:center; margin:0 0 3px; font:600 .86rem/1 var(--mono); color:var(--ink); }
.acv3-r > b{ display:grid; place-items:center; min-height:23px; border:1.5px solid var(--line); border-radius:5px; background:var(--paper); font-weight:700; overflow-wrap:anywhere; text-align:center; }
.acv3-r > b.rd{ border-color:var(--fig-k, var(--ink)); box-shadow:0 0 0 1px var(--fig-k, var(--ink)); }
.acv3-r > b.wr{ background:var(--fig-s, var(--hero)); border-color:transparent; color:#fff; }
.acv3-r > b.tx{ font-family:var(--body); font-size:.8rem; padding:2px 4px; }
.acv3-r > span.pt{ color:var(--fig-k, var(--ink)); font-weight:800; }
.acv3-dots{ height:12px; font:700 .8rem/8px var(--mono); color:var(--graphite); padding-left:58px; }
.acv3-ph{ margin:6px 0 0; padding:5px 8px; border-radius:7px; border:1.5px solid var(--fig-k, var(--ink)); text-align:center; font:700 .84rem/1.2 var(--body); color:var(--ink); }
.acv3-r input{ width:100%; min-width:0; min-height:34px; box-sizing:border-box; margin:0; padding:2px 6px; font:700 16px/1 var(--mono); text-transform:uppercase; color:var(--ink); background:var(--paper); border:1.5px solid var(--faint); border-radius:6px; }
.acv3-r input.ok{ border-color:var(--ok); box-shadow:0 0 0 1px var(--ok); } .acv3-r input.no{ border-color:var(--pen); box-shadow:0 0 0 1px var(--pen); }
.acv3-row{ display:flex; flex-wrap:wrap; gap:6px; margin:8px 0 0; direction:ltr; } .acv3-row .acv3-bt{ flex:1 1 auto; padding:3px 9px; }
.acv3-bt.main{ background:var(--fig-s, var(--hero)); border-color:transparent; color:#fff; } .acv3-bt:disabled{ opacity:.45; cursor:default; }
.acv3-bits{ display:grid; grid-template-columns:repeat(8, minmax(0,1fr)); gap:3px; direction:ltr; text-align:center; max-width:400px; margin:0 auto 8px; }
.acv3-bits i{ font:600 .74rem/1.1 var(--mono); color:var(--graphite); font-style:normal; }
.acv3-bits button{ min-width:0; min-height:32px; padding:0; font:700 1rem/1 var(--mono); border-radius:6px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.acv3-bits button.op{ background:var(--fig-s, var(--hero)); border-color:transparent; color:#fff; }
.acv3-bits b{ grid-column:span 4; font:700 .95rem/1.5 var(--mono); color:var(--ink); border-top:2px solid var(--graphite); margin:0 3px; } .acv3-bits b.op{ border-color:var(--fig-k, var(--ink)); color:var(--fig-k, var(--ink)); }
.acv3-cy{ display:grid; grid-template-columns:1fr auto 1fr auto 1fr; gap:4px; align-items:center; direction:ltr; margin:0 0 10px; font:700 .84rem/1.1 var(--body); color:var(--ink); text-align:center; }
.acv3-cy span{ padding:7px 2px; border:1.5px solid var(--line); border-radius:8px; background:var(--paper); min-width:0; } .acv3-cy span.on{ background:var(--fig-s, var(--hero)); color:#fff; border-color:transparent; } .acv3-cy span.off{ opacity:.4; }
.acv3-st{ display:grid; grid-template-columns:auto minmax(0,1fr); gap:4px 8px; direction:ltr; margin:8px 0 0; font:600 .86rem/1.3 var(--body); color:var(--ink); } .acv3-st span{ color:var(--graphite); }
.acv3-rg{ display:grid; grid-template-columns:minmax(0,1fr) 78px; gap:8px; align-items:center; direction:ltr; font:700 .88rem/1.2 var(--body); color:var(--ink); } .acv3-rg input{ width:100%; margin:0; min-height:30px; accent-color:var(--fig-s, var(--hero)); }
.acv3-big{ margin:4px 0 10px; text-align:center; direction:ltr; font:700 1.02rem/1.4 var(--mono); color:var(--ink); overflow-wrap:anywhere; }
.acv3-ax{ stroke:var(--graphite); stroke-width:1.5; fill:none; }
.acv3-us{ fill:color-mix(in srgb, var(--fig-k, var(--ink)) 26%, var(--paper)); stroke:var(--fig-k, var(--ink)); stroke-width:1.2; }
.acv3-io{ fill:var(--paper); stroke:var(--fig-k, var(--ink)); stroke-width:1.2; }
.acv3-wt{ fill:color-mix(in srgb, var(--pen) 16%, var(--paper)); stroke:var(--pen); stroke-width:1.2; stroke-dasharray:4 3; }
.acv3-dv{ fill:color-mix(in srgb, var(--ok) 28%, var(--paper)); stroke:var(--ok); stroke-width:1.2; }
.acv3-now{ stroke:var(--pen); stroke-width:2; } .acv3-ar{ fill:var(--pen); }
.acv3-bx{ fill:var(--paper); stroke:var(--graphite); stroke-width:1.6; } .acv3-bx.on{ stroke:var(--fig-k, var(--ink)); stroke-width:3; } .acv3-band{ fill:var(--paper); stroke:var(--line); stroke-width:1.5; } .acv3-band.on{ fill:color-mix(in srgb, var(--fig-k, var(--ink)) 22%, var(--paper)); stroke:var(--fig-k, var(--ink)); }
.acv3-ln{ stroke:var(--faint); stroke-width:1.6; } .acv3-ln.on{ stroke:var(--fig-k, var(--ink)); stroke-width:3.6; } .acv3-hd{ fill:var(--fig-k, var(--ink)); }
`;
  if (!document.getElementById('acv3-css')) { const s = document.createElement('style'); s.id = 'acv3-css'; s.textContent = CSS; document.head.appendChild(s); }
  const Chips = ({ items, on, pick, cols }) => html`<div className="acv3-ch" style=${{ gridTemplateColumns: `repeat(${cols || items.length}, minmax(0,1fr))` }}>${items.map((s, j) => html`<button key=${s} type="button" aria-pressed=${String(on === j)} onClick=${() => pick(j)}>${s}</button>`)}</div>`;
  const Frame = ({ children, en, a, ar, bar }) => html`<figure className="fig"><div className="fig-stage">${children}</div><${Cap} en=${en} ar=${a} showAr=${ar} />${bar}</figure>`;
  const B = s => `<bdi dir="ltr">${s}</bdi>`;
  const Row = ({ a, v, cls, pt }) => html`<div className="acv3-r"><span className=${pt ? 'pt' : ''}>${a}</span><b className=${cls || ''}>${v || '\u00a0'}</b></div>`;

  /* ── the machine of the lecture: 4-bit opcode + 12-bit address, everything in hexadecimal ── */
  const num = s => parseInt(s, 16), hx = (n, w) => n.toString(16).toUpperCase().padStart(w, '0');
  // one box for each fetch and each execute; as in the lecture's figure the new PC is drawn in the execute box
  function run(p) {
    const mem = Object.assign({}, p.data), out = [], s0 = num(p.start); let ac = null;
    const snap = (kind, k, x) => out.push(Object.assign({ kind, at: hx(s0 + k, 3), ir: p.code[k], pc: hx(s0 + k + (kind === 'execute' ? 1 : 0), 3), ac: ac == null ? '' : hx(ac, 4), mem: Object.assign({}, mem) }, x));
    p.code.forEach((c, k) => {
      const op = c[0], ad = c.slice(1), old = ac == null ? '' : hx(ac, 4), v = mem[ad];
      snap('fetch', k, { op, ad });
      if (op === '1') ac = num(v); else if (op === '5') ac = (ac + num(v)) % 65536; else mem[ad] = hx(ac, 4);
      snap('execute', k, { op, ad, old, v });
    });
    return out;
  }

  /* ── section 5: step through any trace ── */
  const PR = [
    { n: 'Lecture example (300 to 302)', start: '300', code: ['1940', '5941', '2941'], data: { 940: '0003', 941: '0002' } },
    { n: 'Final Summer 2024/25', start: '300', code: ['1940', '5941', '2940'], data: { 940: '0512', 941: '0317' } },
    { n: 'Final 2024/25, first term', start: '705', code: ['1740', '5741', '2740'], data: { 740: '000C', 741: '0005' } },
    { n: 'Final 2023/24, 2nd term + Midterm A', start: '300', code: ['1940', '5941', '2940'], data: { 940: '0002', 941: '0006' } },
    { n: 'Midterm 2023/24, model B', start: '300', code: ['1941', '5940', '2941'], data: { 940: '0004', 941: '0005' } },
    { n: 'Ours: result in a third place', start: '500', code: ['1A20', '5A21', '2A22'], data: { A20: '00F7', A21: '0019', A22: '0000' } },
    { n: 'Ours: add three numbers', start: '400', code: ['1850', '5851', '5852', '2853'], data: { 850: '001A', 851: '0026', 852: '000F', 853: '0000' } },
    { n: 'Ours: five instructions', start: '2FE', code: ['1C10', '5C11', '2C10', '5C10', '2C11'], data: { C10: '0009', C11: '0008' } }
  ];
  const say = (s, i) => {
    const h = `<b>Step ${i + 1}, ${s.kind}.</b> `, k = `<b>خطوة ${i + 1}، الـ ${s.kind}.</b> `;
    if (s.kind === 'fetch') return [h + `PC = ${s.pc}, so the word ${s.ir} is copied into IR.${i ? ' The new PC is drawn in the next box.' : ' AC is still empty.'}`, k + `العنوان اللي في الـ PC هو ${B(s.pc)}، فالكلمة ${B(s.ir)} بتدخل الـ IR.${i ? ' والـ PC الجديد بيترسم في المربع اللي بعده.' : ' والـ AC لسه فاضي.'}`];
    if (s.op === '1') return [h + `1 = load: AC takes the content of ${s.ad}, AC = <b>${s.ac}</b>. PC = ${s.pc}.`, k + `رقم 1 يعني load: الـ AC بياخد اللي في ${B(s.ad)} فيبقى ${B(`<b>${s.ac}</b>`)}، والـ PC بقى ${B(s.pc)}.`];
    if (s.op === '5') return [h + `5 = add: AC = ${s.old} + ${s.v} = <b>${s.ac}</b>. PC = ${s.pc}.`, k + `رقم 5 يعني add: ${B(`${s.old} + ${s.v} = <b>${s.ac}</b>`)}، والـ PC بقى ${B(s.pc)}.`];
    return [h + `2 = store: AC is written in ${s.ad}. The old ${s.v} is lost, AC stays ${s.ac}. PC = ${s.pc}.`, k + `رقم 2 يعني store: الـ AC بيتكتب في ${B(s.ad)}. القديم ${B(s.v)} راح، والـ AC زي ما هو، والـ PC بقى ${B(s.pc)}.`];
  };
  function Trace({ ar }) {
    const [k, setK] = useState(0), p = PR[k], rows = run(p), [i0, ctl] = useSteps(rows.length, 3200), i = Math.min(i0, rows.length - 1), s = rows[i], cap = say(s, i), ex = s.kind === 'execute', s0 = num(p.start);
    return html`<${Frame} ar=${ar} en=${cap[0]} a=${cap[1]} bar=${html`<${Bar} steps=${rows} i=${i} ctl=${ctl} />`}>
      <select className="acv3-sel" aria-label="Choose a problem" value=${k} onChange=${e => { setK(+e.target.value); ctl.go(0); }}>${PR.map((x, j) => html`<option key=${j} value=${j}>${x.n}</option>`)}</select>
      <div className="acv3-m"><div><p className="acv3-h">Memory</p>
        ${p.code.map((c, j) => { const a = hx(s0 + j, 3), on = !ex && a === s.at; return html`<${Row} key=${a} a=${a} v=${c} cls=${on ? 'rd' : ''} pt=${a === s.pc} />`; })}
        <div className="acv3-dots">...</div>
        ${Object.keys(p.data).sort().map(a => html`<${Row} key=${a} a=${a} v=${s.mem[a]} cls=${ex && a === s.ad ? (s.op === '2' ? 'wr' : 'rd') : ''} />`)}
      </div><div><p className="acv3-h">CPU registers</p>
        <${Row} a="PC" v=${s.pc} cls=${ex ? 'wr' : ''} /><${Row} a="AC" v=${s.ac} cls=${ex && s.op !== '2' ? 'wr' : ''} /><${Row} a="IR" v=${s.ir} cls=${ex ? '' : 'wr'} />
        <p className="acv3-ph">Step ${i + 1} of ${rows.length}: ${s.kind}</p>
      </div></div>
    </${Frame}>`;
  }

  /* ── section 6: a new problem every time, one box after the other ── */
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const fresh = () => { const d = rnd(0x81, 0xEF) * 16, A = hx(d + rnd(0, 7), 3), C = hx(num(A) + 1, 3), third = Math.random() < .3 ? hx(num(A) + 2, 3) : '', to = third || (Math.random() < .5 ? A : C), data = { [A]: hx(rnd(0x11, 0x2FF), 4), [C]: hx(rnd(0x11, 0x2FF), 4) }; if (third) data[third] = '0000';
    return { start: hx(rnd(0x100, 0x7FC), 3), code: ['1' + A, '5' + C, '2' + to], data }; };
  function Practice({ ar }) {
    const [p, setP] = useState(() => ({ start: '620', code: ['1B30', '5B31', '2B31'], data: { B30: '002D', B31: '0016' } })), [k, setK] = useState(1), [v, setV] = useState({}), [chk, setChk] = useState(false);
    const rows = run(p), s = rows[k], b = rows[k - 1], last = k === rows.length - 1, ask = [['PC', s.pc], ['AC', s.ac], ['IR', s.ir]].concat(last ? [[s.ad, s.mem[s.ad]]] : []);
    const good = ([n, x]) => /^[0-9a-f]{1,4}$/i.test(v[n] || '') && num(v[n]) === num(x), all = ask.every(good), put = (n, x) => { setV(Object.assign({}, v, { [n]: x.trim() })); setChk(false); };
    const go = j => { setK(j); setV({}); setChk(false); }, c = say(s, k), cap = !chk ? [`Fill box <b>${k + 1}</b> (${s.kind}). Before it: PC = ${b.pc}, AC = ${b.ac || 'empty'}, IR = ${b.ir}.`, `املا مربع <b>${k + 1}</b> وهو ${s.kind}. اللي قبله: ${B(`PC = ${b.pc}, AC = ${b.ac || '----'}, IR = ${b.ir}`)}`] : [(all ? 'Right. ' : 'Not yet. ') + c[0], (all ? 'صح! ' : 'لسه. ') + c[1]];
    const inp = ([n, x]) => html`<div className="acv3-r" key=${n}><span>${n}</span><input value=${v[n] || ''} maxLength="4" className=${chk ? (good([n, x]) ? 'ok' : 'no') : ''} aria-label=${n + ' in box ' + (k + 1)} autoComplete="off" autoCapitalize="characters" spellCheck="false" onInput=${e => put(n, e.target.value)} onChange=${() => {}} /></div>`;
    return html`<${Frame} ar=${ar} en=${cap[0]} a=${cap[1]}>
      <div className="acv3-m"><div><p className="acv3-h">Memory before box ${k + 1}</p>
        ${p.code.map((w, j) => { const a = hx(num(p.start) + j, 3); return html`<${Row} key=${a} a=${a} v=${w} />`; })}<div className="acv3-dots">...</div>
        ${Object.keys(p.data).sort().map(a => html`<${Row} key=${a} a=${a} v=${b.mem[a]} />`)}
      </div><div><p className="acv3-h">Box ${k + 1} of ${rows.length}: ${s.kind}</p>${ask.map(inp)}</div></div>
      <div className="acv3-row"><button type="button" className="acv3-bt main" onClick=${() => setChk(true)}>Check</button><button type="button" className="acv3-bt" onClick=${() => { setV(Object.fromEntries(ask)); setChk(true); }}>Show me</button>
        ${last ? null : html`<button type="button" className="acv3-bt" disabled=${!(chk && all)} onClick=${() => go(k + 1)}>Next box</button>`}<button type="button" className="acv3-bt" onClick=${() => { setP(fresh()); go(1); }}>New numbers</button></div>
    </${Frame}>`;
  }

  /* ── section 4: read a 16-bit word as an instruction or as an integer ── */
  const OPN = { 1: ['load AC from', 'حمّل الـ AC من'], 2: ['store AC in', 'خزّن الـ AC في'], 5: ['add to AC the content of', 'اجمع على الـ AC اللي في'] };
  function Format({ ar }) {
    const [mode, setMode] = useState(0), [w, setW] = useState('1940'), bits = num(w).toString(2).padStart(16, '0'), ps = mode ? ['0003', '0002', '8003'] : ['1940', '5941', '2941'];
    const flip = i => setW(hx(num(w) ^ (1 << (15 - i)), 4)), isOp = i => mode ? i === 0 : i < 4, o = OPN[w[0]], mag = num(w) & 0x7FFF, neg = bits[0] === '1';
    const cap = mode ? [`Bit 0 is the sign (${bits[0]}), bits 1 to 15 are the magnitude: ${mag}. The value is <b>${neg ? '-' : '+'}${mag}</b>.${neg ? ' (Sign 1 = negative ‡)' : ''}`, `الـ bit رقم 0 للإشارة، والباقي هو الـ magnitude. القيمة ${B(`<b>${neg ? '-' : '+'}${mag}</b>`)}.${neg ? ' والإشارة 1 يعني سالب ‡.' : ''}`]
      : [`Opcode ${bits.slice(0, 4)} = ${w[0]}, address = ${w.slice(1)}. ` + (o ? `<b>${o[0][0].toUpperCase() + o[0].slice(1)} location ${w.slice(1)}</b>.` : 'This opcode is not in the partial list of the lecture.'), `الـ opcode هو ${B(bits.slice(0, 4))} والعنوان ${B(w.slice(1))}. ` + (o ? `<b>${o[1]} ${B(w.slice(1))}</b>.` : 'الـ opcode ده مش في قايمة المحاضرة.')];
    return html`<${Frame} ar=${ar} en=${cap[0]} a=${cap[1]}>
      <${Chips} items=${['As an instruction', 'As an integer']} on=${mode} pick=${m => { setMode(m); setW(m ? '0003' : '1940'); }} />
      ${[0, 8].map(r => html`<div key=${r} className="acv3-bits">${[...Array(8)].map((_, j) => html`<i key=${'n' + j}>${r + j}</i>`)}${[...Array(8)].map((_, j) => html`<button key=${j} type="button" className=${isOp(r + j) ? 'op' : ''} aria-label=${'Bit ' + (r + j) + ' = ' + bits[r + j]} onClick=${() => flip(r + j)}>${bits[r + j]}</button>`)}${[0, 1].map(j => html`<b key=${'h' + j} className=${!mode && r + j === 0 ? 'op' : ''}>${w[r / 4 + j]}</b>`)}</div>`)}
      <${Chips} items=${ps} on=${ps.indexOf(w)} pick=${j => setW(ps[j])} />
    </${Frame}>`;
  }

  /* ── section 3: the five points of the fetch cycle, with an ordinary instruction and with the jump of the slide (149, then 182) ── */
  function Jump({ ar }) {
    const [j, setJ] = useState(0), jump = j === 0, word = jump ? 'go to 182' : 'add', next = jump ? '182' : '150';
    const steps = [
      { en: '<b>(1)</b> PC holds the address of the next instruction to fetch: 149.', ar: 'أول حاجة الـ PC شايل عنوان التعليمة اللي عليها الدور: 149.', pc: '149', ir: '', at: '149', w: '' },
      { en: '<b>(2)</b> The processor fetches the instruction from the location pointed to by PC.', ar: 'تاني حاجة الـ processor بيجيب التعليمة من المكان اللي الـ PC بيشاور عليه.', pc: '149', ir: '', at: '149', rd: '149', w: '' },
      { en: '<b>(3)</b> PC is incremented, unless told otherwise: 150.', ar: 'تالت حاجة الـ PC بيزيد 1 (إلا لو اتقاله غير كده) فبقى 150.', pc: '150', ir: '', at: '150', w: 'PC' },
      { en: '<b>(4)</b> The instruction is loaded into IR.', ar: 'رابع حاجة التعليمة بتتحط في الـ IR.', pc: '150', ir: word, at: '150', w: 'IR' },
      jump ? { en: '<b>(5)</b> Interpret and perform. This is a <b>control</b> action: PC is set to 182.', ar: 'خامس حاجة يفسر وينفذ. دي عملية <b>control</b>: بيحط 182 في الـ PC.', pc: '182', ir: word, at: '182', w: 'PC' } : { en: '<b>(5)</b> Interpret and perform: the sum is made, and PC stays 150.', ar: 'خامس حاجة يفسر وينفذ: بيعمل الجمع، والـ PC فاضل 150.', pc: '150', ir: word, at: '150', w: '' },
      { en: `The next fetch is from <b>${next}</b>${jump ? ', not from 150' : ', the next in sequence'}.`, ar: `الـ fetch الجاي من <b>${next}</b>${jump ? ' مش من 150' : '، اللي عليه الدور'}.`, pc: next, ir: word, at: next, rd: next, w: '' }];
    const [i, ctl] = useSteps(steps.length, 2600), s = steps[i], M = [['149', word], ['150', 'instruction'], null, ['182', 'instruction']];
    return html`<${Frame} ar=${ar} en=${s.en} a=${s.ar} bar=${html`<${Bar} steps=${steps} i=${i} ctl=${ctl} />`}>
      <${Chips} items=${['149 is a jump', '149 is an add']} on=${j} pick=${x => { setJ(x); ctl.go(0); }} />
      <div className="acv3-m"><div><p className="acv3-h">Memory</p>${M.map((m, q) => m ? html`<${Row} key=${q} a=${m[0]} v=${m[1]} pt=${s.at === m[0]} cls=${'tx' + (s.rd === m[0] ? ' rd' : '')} />` : html`<div key=${q} className="acv3-dots">...</div>`)}</div>
        <div><p className="acv3-h">CPU registers</p><${Row} a="PC" v=${s.pc} cls=${s.w === 'PC' ? 'wr' : ''} /><${Row} a="IR" v=${s.ir} cls=${'tx' + (s.w === 'IR' ? ' wr' : '')} /></div></div>
    </${Frame}>`;
  }

  /* ── section 9: the WRITE program on one time scale, without and with interrupts. Lengths (ours): 1 = 2, 4 = 2, 5 = 2, 2 = 5, 3 = 5 units ── */
  const LEN = { 1: 2, 4: 2, 5: 2, 2: 5, 3: 5 };
  function flow(D, intr) {
    const cpu = [], dev = [], xs = []; let t = 0; const add = (n, d) => { cpu.push({ n, t0: t, t1: t += d }); };
    add('1', LEN[1]);
    ['2', '3'].forEach(k => {
      add('4', LEN[4]); const end = t + D; dev.push({ t0: t, t1: end });
      if (!intr) { add('wait', D); add('5', LEN[5]); add(k, LEN[k]); }
      else if (D < LEN[k]) { add(k + 'a', D); xs.push(t); add('5', LEN[5]); add(k + 'b', LEN[k] - D); }
      else { add(k, LEN[k]); if (end > t) add('wait', end - t); xs.push(t); add('5', LEN[5]); }
    });
    return { cpu, dev, xs, end: t, wait: cpu.filter(c => c.n === 'wait').reduce((a, c) => a + c.t1 - c.t0, 0) };
  }
  function Flow({ ar }) {
    const DS = [2, 3, 7, 8], [d, setD] = useState(0), D = DS[d], F = [flow(D, false), flow(D, true)], u = 6.3, y0 = 40, long = D > 5;
    const en = `<b>${long ? '(c) Long' : '(b) Short'} I/O wait.</b> Without interrupts the processor waits ${F[0].wait} units, with interrupts <b>${F[1].wait}</b>. End: ${F[0].end} against ${F[1].end}.` + (long ? ' The second WRITE comes before the first I/O is complete.' : ' At ✕ the interrupt cuts the section in two.');
    const a = `الانتظار <b>${long ? 'طويل (c)' : 'قصير (b)'}</b>: من غير interrupts الـ processor بيستنى ${F[0].wait}، وبيها <b>${F[1].wait}</b>. والنهاية بقت عند ${F[1].end} بدل ${F[0].end}.`;
    return html`<${Frame} ar=${ar} en=${en} a=${a}>
      <${Chips} items=${DS.map(x => 'I/O = ' + x)} on=${d} pick=${setD} />
      <svg viewBox=${`0 0 300 ${y0 + 36 * u + 6}`} role="img" aria-label="Time lines of the processor and the I/O device, without and with interrupts" style=${{ maxWidth: '400px' }}>
        ${F.map((f, q) => { const x = q ? 156 : 6, on = c => c.n === 'wait' ? 'acv3-wt' : /[45]/.test(c.n) ? 'acv3-io' : 'acv3-us'; return html`<g key=${q}>
          <text x=${x + 69} y="14" textAnchor="middle" fontSize="15" fontWeight="700">${q ? 'Interrupts' : 'No interrupts'}</text><text x=${x + 36} y="33" textAnchor="middle" fontSize="14">CPU</text><text x=${x + 110} y="33" textAnchor="middle" fontSize="14">device</text>
          ${f.cpu.map((c, j) => html`<g key=${j}><rect x=${x} y=${y0 + c.t0 * u} width="72" height=${(c.t1 - c.t0) * u} className=${on(c)} /><text x=${x + 36} y=${y0 + (c.t0 + c.t1) / 2 * u + 5} textAnchor="middle" fontSize="14" fontWeight="600">${c.n}</text></g>`)}
          ${f.dev.map((c, j) => html`<rect key=${'d' + j} x=${x + 86} y=${y0 + c.t0 * u} width="48" height=${(c.t1 - c.t0) * u} className="acv3-dv" />`)}
          ${f.xs.map((t, j) => html`<g key=${'x' + j}><path d=${`M${x + 72} ${y0 + t * u}H${x + 134}`} className="acv3-now" /><text x=${x + 79} y=${y0 + t * u + 5} textAnchor="middle" fontSize="14" fontWeight="800" style=${{ fill: 'var(--pen)' }}>✕</text></g>`)}</g>`; })}
      </svg>
    </${Frame}>`;
  }

  /* ── section 10: the interrupt cycle, three situations ── */
  function IntCycle({ ar }) {
    const [m, setM] = useState(0);
    const S = [[
      { en: 'Instruction <b>i</b> is being executed. An interrupt signal arrives now.', ar: 'التعليمة <b>i</b> بتتنفذ، وفي اللحظة دي جه interrupt signal.', c: 1, at: 'i', pc: 'i + 1' },
      { en: 'Instruction i is finished first. Then the <b>interrupt cycle</b> checks the signal: an interrupt is pending. <b>(1)</b> Suspend the program.', ar: 'التعليمة i بتخلص الأول، وبعدين الـ <b>interrupt cycle</b> بيلاقي interrupt مستني. أول حاجة: وقف البرنامج.', c: 2, at: 'i', pc: 'i + 1' },
      { en: '<b>(2)</b> Save the context: the PC and the other registers ‡.', ar: 'تاني حاجة: احفظ الـ context، يعني الـ PC وباقي الـ registers ‡.', c: 2, at: 'i', pc: 'i + 1', sv: 'PC = i + 1', w: 'sv' },
      { en: '<b>(3)</b> Set PC to the start address of the interrupt handler routine.', ar: 'تالت حاجة: حط في الـ PC عنوان أول الـ interrupt handler.', c: 2, at: 'h1', pc: 'start', sv: 'PC = i + 1', w: 'pc' },
      { en: '<b>(4)</b> Process the interrupt: the handler runs to its last instruction.', ar: 'رابع حاجة: نفذ الـ interrupt لحد آخر تعليمة في الـ handler.', c: 2, at: 'h3', pc: 'handler', sv: 'PC = i + 1' },
      { en: '<b>(5)</b> Restore the context. The program continues at <b>i + 1</b> as if nothing happened.', ar: `خامس حاجة: رجع الـ context، والبرنامج يكمل من ${B('<b>i + 1</b>')} كأن مفيش حاجة حصلت.`, c: 0, at: 'i + 1', pc: 'i + 1', w: 'pc' }], [
      { en: 'Instruction <b>i</b> is executed.', ar: 'التعليمة <b>i</b> بتتنفذ.', c: 1, at: 'i', pc: 'i + 1' }, { en: 'The interrupt cycle checks: <b>no interrupt signal</b>.', ar: 'الـ interrupt cycle بيبص: <b>مفيش interrupt</b>.', c: 2, at: 'i', pc: 'i + 1' }, { en: 'Fetch the next instruction, <b>i + 1</b>.', ar: `هات التعليمة اللي بعدها، ${B('<b>i + 1</b>')}.`, c: 0, at: 'i + 1', pc: 'i + 1' }], [
      { en: 'Instruction <b>i</b> is executed, with interrupts <b>disabled</b>.', ar: 'التعليمة <b>i</b> بتتنفذ، والـ interrupts <b>disabled</b>.', c: 1, at: 'i', pc: 'i + 1' }, { en: 'No check at all: straight to the fetch of <b>i + 1</b>. A waiting interrupt stays pending.', ar: `مفيش فحص خالص: على طول fetch للتعليمة ${B('<b>i + 1</b>')}. ولو فيه interrupt بيفضل مستني.`, c: 0, at: 'i + 1', pc: 'i + 1' }]][m];
    const [i0, ctl] = useSteps(S.length, 3000), i = Math.min(i0, S.length - 1), s = S[i], cell = (k, t) => html`<${Row} key=${k} a=${s.at === k ? '▶' : ''} pt=${true} v=${t} cls=${'tx' + (s.at === k ? ' rd' : '')} />`;
    return html`<${Frame} ar=${ar} en=${s.en} a=${s.ar} bar=${html`<${Bar} steps=${S} i=${i} ctl=${ctl} />`}>
      <${Chips} items=${['Interrupt pending', 'No interrupt', 'Disabled']} on=${m} pick=${x => { setM(x); ctl.go(0); }} />
      <div className="acv3-cy"><span className=${s.c === 0 ? 'on' : ''}>Fetch</span>→<span className=${s.c === 1 ? 'on' : ''}>Execute</span>→<span className=${s.c === 2 ? 'on' : m === 2 ? 'off' : ''}>Interrupt</span></div>
      <div className="acv3-m"><div><p className="acv3-h">User program</p>${['i - 1', 'i', 'i + 1', 'i + 2'].map(k => cell(k, k))}</div>
        <div><p className="acv3-h">Interrupt handler</p>${cell('h1', 'first')}${cell('h2', '...')}${cell('h3', 'last')}</div></div>
      <div className="acv3-m" style=${{ marginTop: '6px' }}><${Row} a="PC" v=${s.pc} cls=${'tx' + (s.w === 'pc' ? ' wr' : '')} /><${Row} a="Saved" v=${s.sv || '-'} cls=${'tx' + (s.w === 'sv' ? ' wr' : '')} /></div>
    </${Frame}>`;
  }

  /* ── section 11: three interrupts in time. Arrival times, the 10-unit routines and the priority order are the lecture's ── */
  const DEV = [{ n: 'Printer', at: 10, p: 1 }, { n: 'Comm.', at: 15, p: 3 }, { n: 'Disk', at: 20, p: 2 }], NEED = 10, TEND = 46;
  function isr(pri) {
    const left = DEV.map(() => NEED), segs = []; let cur = -1;
    for (let t = 0; t < TEND; t++) {
      const wait = DEV.map((d, j) => j).filter(j => DEV[j].at <= t && left[j] > 0);
      if (pri || cur < 0 || !left[cur]) cur = wait.length ? wait.sort((a, b) => pri ? DEV[b].p - DEV[a].p : DEV[a].at - DEV[b].at)[0] : -1;
      const s = segs[segs.length - 1]; if (s && s.j === cur) s.t1 = t + 1; else segs.push({ j: cur, t0: t, t1: t + 1 });
      if (cur >= 0) left[cur]--;
    }
    return segs;
  }
  function Isr({ ar }) {
    const [m, setM] = useState(0), segs = isr(m === 0), ts = [...new Set(segs.map(s => s.t0).concat(DEV.map(d => d.at)))].sort((a, b) => a - b), [i0, ctl] = useSteps(ts.length, 2800), i = Math.min(i0, ts.length - 1), t = ts[i];
    const run = segs.find(s => s.t0 <= t && t < s.t1).j, nm = j => j < 0 ? 'User program' : DEV[j].n.replace('.', '') + ' ISR', begun = j => segs.some(s => s.j === j && s.t0 <= t), over = j => segs.filter(s => s.j === j).every(s => s.t1 <= t);
    const stack = (run < 0 ? [] : ['User']).concat(DEV.map((d, j) => j).filter(j => j !== run && begun(j) && !over(j)).map(j => DEV[j].n.replace('.', ''))), held = DEV.map((d, j) => j).filter(j => DEV[j].at <= t && !begun(j)).map(j => DEV[j].n.replace('.', ''));
    const starts = run >= 0 && segs.find(s => s.j === run).t0 === t, came = DEV.findIndex(d => d.at === t), x0 = 62, u = 5.2, X = v => x0 + v * u, lane = j => 6 + (j + 1) * 27;
    const en = `<b>t = ${t}.</b> ` + (came >= 0 ? `${DEV[came].n.replace('.', '')} interrupt. ` + (came === run ? (stack.length > 1 ? 'Higher priority: it interrupts the running ISR.' : 'The user program goes on the stack and the ISR starts.') : `It is ${m ? 'pending: interrupts are disabled' : 'of lower priority: held'}.` + (starts ? ` ${nm(run)} starts.` : '')) : t === 0 ? 'The user program starts.' : `${nm(run)} ${run < 0 ? 'resumes' : segs.filter(s => s.j === run)[0].t0 < t ? 'resumes' : 'starts'}.`);
    const a = `عند ${B(`<b>t = ${t}</b>`)}: ` + (came >= 0 ? `جه interrupt من الـ ${DEV[came].n.replace('.', '')}. ` + (came === run ? (stack.length > 1 ? 'الـ priority بتاعته أعلى، فقطع الـ ISR اللي شغال.' : 'البرنامج راح على الـ stack والـ ISR بدأ.') : m ? 'بيفضل pending عشان الـ interrupts مقفولة.' : 'الـ priority بتاعته أقل فبيستنى.') + (starts && came !== run ? ` والـ ${nm(run)} بدأ.` : '') : t === 0 ? 'البرنامج بدأ.' : run < 0 ? 'البرنامج رجع يكمل.' : `الـ ${nm(run)} ${segs.filter(s => s.j === run)[0].t0 < t ? 'رجع يكمل' : 'بدأ'}.`);
    return html`<${Frame} ar=${ar} en=${en} a=${a} bar=${html`<${Bar} steps=${ts} i=${i} ctl=${ctl} />`}>
      <${Chips} items=${['Priorities (slide)', 'Disable interrupts']} on=${m} pick=${x => { setM(x); ctl.go(0); }} />
      <svg viewBox="0 0 306 142" role="img" aria-label="Which routine runs at each time" style=${{ maxWidth: '460px' }}>
        ${['User', ...DEV.map(d => d.n)].map((n, j) => html`<g key=${n}><text x="0" y=${lane(j - 1) + 15} fontSize="14" fontWeight="600">${n}</text><path d=${`M${x0} ${lane(j - 1) + 22}H302`} className="acv3-ax" style=${{ opacity: .35 }} /></g>`)}
        ${segs.filter(s => s.t0 <= t).map((s, j) => html`<rect key=${j} x=${X(s.t0)} y=${lane(s.j)} width=${(Math.min(s.t1, ts[i + 1] || TEND) - s.t0) * u} height="20" className=${s.j < 0 ? 'acv3-io' : 'acv3-us'} />`)}
        ${DEV.map((d, j) => d.at <= t ? html`<path key=${j} d=${`M${X(d.at) - 5} ${lane(j) - 5}h10l-5 8z`} className="acv3-ar" />` : null)}
        <path d=${`M${X(t)} 2V118`} className="acv3-now" />${[0, 10, 20, 30, 40].map(v => html`<text key=${v} x=${X(v)} y="135" textAnchor="middle" fontSize="14">${v}</text>`)}
      </svg>
      <div className="acv3-st"><span>Running</span><b>${nm(run)}</b><span>On the stack</span><b>${stack.join(', ') || '-'}</b><span>Waiting</span><b>${held.join(', ') || '-'}</b></div>
    </${Frame}>`;
  }

  /* ── section 12: the five types of transfer on the three groups of bus lines ── */
  // from, to, who drives the address and control lines, the control signal
  const TR = [['Mem → CPU', 1, 0, 0, 'Read', 'Memory to processor: the processor reads an instruction or a unit of data.', 'من الـ memory للـ processor: بيقرا تعليمة أو وحدة بيانات.'], ['CPU → Mem', 0, 1, 0, 'Write', 'Processor to memory: the processor writes a unit of data.', 'من الـ processor للـ memory: بيكتب وحدة بيانات.'], ['I/O → CPU', 2, 0, 0, 'Read', 'I/O to processor: it reads data from a device via an I/O module. The address is a port number.', 'من الـ I/O للـ processor: بيقرا من جهاز عن طريق الـ I/O module، والعنوان هو الـ port number.'], ['CPU → I/O', 0, 2, 0, 'Write', 'Processor to I/O: it sends data to the device.', 'من الـ processor للـ I/O: بيبعت بيانات للجهاز.'], ['DMA', 2, 1, 2, 'Write', 'I/O to memory by <b>DMA</b>: the processor is not on the path. The other direction works the same way.', 'من الـ I/O للـ memory بالـ <b>DMA</b>: الـ processor مش في الطريق، والاتجاه التاني زيه.']];
  function Bus({ ar }) {
    const [k, setK] = useState(0), [, from, to, own, sig, en, a] = TR[k], bx = [104, 184, 264], N = ['CPU', 'Memory', 'I/O'], bands = [['control', 92, sig], ['address', 124, ''], ['data', 156, '']];
    const other = own === to ? from : to, act = (b, l) => l === 2 ? (b === from ? 'dn' : b === to ? 'up' : '') : b === own ? 'dn' : b === other ? 'up' : '';
    return html`<${Frame} ar=${ar} en=${en} a=${a}>
      <${Chips} items=${TR.map(x => x[0])} on=${k} pick=${setK} cols=${3} />
      <svg viewBox="0 0 306 186" role="img" aria-label="CPU, memory and I/O on the control, address and data lines" style=${{ maxWidth: '440px' }}>
        ${bands.map(([n, y, s]) => html`<g key=${n}><rect x="1" y=${y} width="304" height="24" rx="4" className="acv3-band on" /><text x="6" y=${y + 17} fontSize="14" fontWeight="600">${n}</text></g>`)}
        ${bx.map((x, b) => html`<g key=${b}>${[0, 1, 2].map(l => { const q = act(b, l), sx = x - 21 + l * 21, y1 = bands[l][1] + 12; return html`<g key=${l}><path d=${`M${sx} 44V${y1}`} className=${'acv3-ln' + (q ? ' on' : '')} />${q === 'dn' ? html`<path d=${`M${sx - 7} ${y1 - 3}h14l-7 11z`} className="acv3-hd" />` : q === 'up' ? html`<path d=${`M${sx - 7} 56h14l-7 -11z`} className="acv3-hd" />` : null}</g>`; })}
          <rect x=${x - 36} y="6" width="72" height="38" rx="6" className=${'acv3-bx' + (b === from || b === to ? ' on' : '')} /><text x=${x} y="30" textAnchor="middle" fontSize="15" fontWeight="700">${N[b]}</text></g>`)}
      </svg>
      <div className="acv3-st"><span>Control line</span><b>${sig}</b><span>Address and control from</span><b>${N[own]}${own ? ' ‡' : ''}</b></div>
    </${Frame}>`;
  }

  /* ── section 13: what each width decides ── */
  const nice = n => n < 10 ? String(2 ** n) : 2 ** (n % 10) + ['', 'K', 'M', 'G'][Math.floor(n / 10)];
  function Width({ ar }) {
    const [n, setN] = useState(16), [d, setD] = useState(1), W = [8, 16, 32, 64][d], mk = { 12: 'the machine of the example', 16: 'the 8080', 20: '1M locations' }[n];
    return html`<${Frame} ar=${ar} en=${`<b>Address bus</b> of ${n} lines: ${nice(n)} locations at most${mk ? ' (' + mk + ')' : ''}. <b>Data bus</b> of ${W} bits: ${64 / W} transfer${W === 64 ? '' : 's'} for 64 bits.`} a=${`عرض الـ <b>address bus</b> بيحدد أقصى memory: ${B(nice(n))} مكان. وعرض الـ <b>data bus</b> بيحدد السرعة: ${64 / W === 1 ? 'نقلة واحدة' : 64 / W === 2 ? 'نقلتين' : (64 / W) + ' نقلات'} لـ 64 bits.`}>
      <p className="acv3-h">Address bus: ${n} lines</p>
      <div className="acv3-rg"><input type="range" min="1" max="32" step="1" value=${n} aria-label="Number of address lines" onInput=${e => setN(+e.target.value)} onChange=${() => {}} /><b>${nice(n)}</b></div>
      <p className="acv3-big">2<sup>${n}</sup> = ${(2 ** n).toLocaleString('en-US')}</p>
      <p className="acv3-h">Data bus: ${W} bits, one bit on each line</p>
      <${Chips} items=${['8', '16', '32', '64']} on=${d} pick=${setD} />
      <svg viewBox="0 0 300 48" role="img" aria-label=${64 / W + ' transfers for 64 bits'} style=${{ maxWidth: '420px' }}>${[...Array(64 / W)].map((_, j) => { const w = 296 / (64 / W); return html`<g key=${j}><rect x=${2 + j * w} y="4" width=${w - 3} height="38" rx="5" className="acv3-us" /><text x=${2 + j * w + (w - 3) / 2} y="28" textAnchor="middle" fontSize="15" fontWeight="700">${W}</text></g>`; })}</svg>
    </${Frame}>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'ac-3-trace': Trace, 'ac-3-practice': Practice, 'ac-3-format': Format, 'ac-3-jump': Jump, 'ac-3-flow': Flow, 'ac-3-intcycle': IntCycle, 'ac-3-isr': Isr, 'ac-3-bus': Bus, 'ac-3-width': Width });
})();

/* ── part L4 ── */
// Computer Architecture visuals, Lecture 4 (instruction sets, addressing modes): how the bits of an instruction are shared out, c = a + b with 3, 2, 1 and 0 addresses,
// the shift and rotate bench, the ISZ skip loop, all addressing modes on one set of numbers, the exam drawing of each mode part by part, and A + (R) walking over an array.
// Every number is computed by the code from the starting values; the starting values are the lecture notes'.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar } = window.FIGKIT;
  const CSS = `
.acv4-ch{ display:grid; gap:6px; margin:0 0 10px; direction:ltr; }
.acv4-ch button{ min-width:0; min-height:34px; padding:3px 2px; font:700 .8rem/1.1 var(--body); border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.acv4-ch button[aria-pressed="true"]{ background:var(--fig-s, var(--s-arch)); border-color:transparent; color:#fff; }
.acv4-lb{ margin:0 0 4px; font:600 .8rem/1.2 var(--body); color:var(--graphite); direction:ltr; text-align:left; }
.acv4-word{ display:grid; gap:2px; direction:ltr; margin:0 0 8px; } .acv4-word i{ height:26px; border-radius:3px; border:1px solid var(--line); background:var(--paper); }
.acv4-word i.f0{ background:var(--fig-s, var(--s-arch)); border-color:transparent; } .acv4-word i.f1, .acv4-word i.f3{ background:color-mix(in srgb, var(--fig-k, var(--k-arch)) 45%, var(--paper)); border-color:transparent; } .acv4-word i.f2{ background:color-mix(in srgb, var(--fig-k, var(--k-arch)) 20%, var(--paper)); border-color:transparent; }
.acv4-flds{ display:grid; gap:4px; direction:ltr; } .acv4-flds div{ display:grid; grid-template-columns:86px 58px minmax(0,1fr); gap:6px; font:600 .82rem/1.25 var(--body); color:var(--ink); padding:5px 7px; border-radius:7px; background:var(--paper); border:1px solid var(--line); } .acv4-flds div b{ color:var(--fig-k, var(--k-arch)); }
.acv4-two{ display:grid; grid-template-columns:minmax(0,1.15fr) minmax(0,1fr); gap:10px; direction:ltr; }
.acv4-code{ display:grid; gap:3px; align-content:start; } .acv4-code span{ font:600 .84rem/1.2 var(--mono); padding:5px 7px; border-radius:6px; background:var(--paper); border:1.5px solid var(--line); color:var(--ink); white-space:pre; }
.acv4-code span.now{ border-color:var(--fig-k, var(--k-arch)); background:color-mix(in srgb, var(--fig-k, var(--k-arch)) 16%, var(--paper)); } .acv4-code span.past{ color:var(--graphite); } .acv4-code span.skip{ color:var(--faint); text-decoration:line-through; }
.acv4-st{ display:grid; gap:4px; align-content:start; } .acv4-st div{ display:flex; justify-content:space-between; gap:6px; font:600 .84rem/1.2 var(--mono); color:var(--ink); padding:4px 8px; border-radius:6px; background:var(--paper); border:1.5px solid var(--line); } .acv4-st div.hit{ border-color:var(--ok); color:var(--ok); }
.acv4-bits{ display:grid; grid-template-columns:repeat(8, minmax(0,1fr)); gap:4px; direction:ltr; }
.acv4-bits > *{ min-width:0; height:34px; padding:0; display:grid; place-items:center; font:800 1rem/1 var(--mono); border-radius:6px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); } .acv4-bits button{ cursor:pointer; border-color:var(--faint); }
.acv4-bits .in{ border-color:var(--ok); color:var(--ok); } .acv4-bits .sg{ background:color-mix(in srgb, var(--fig-k, var(--k-arch)) 22%, var(--paper)); }
.acv4-gap{ height:8px; }
.acv4-svg text{ font-size:14.5px; font-family:var(--body); font-weight:600; } .acv4-svg text{ fill:var(--ink); } .acv4-svg .mo{ font-family:var(--mono); } .acv4-svg .mu{ fill:var(--graphite); } .acv4-svg .hk{ fill:var(--fig-k, var(--k-arch)); font-weight:800; } .acv4-svg .gd{ fill:var(--ok); font-weight:800; }
.acv4-svg .bx{ fill:var(--paper); stroke:var(--faint); stroke-width:1.5; } .acv4-svg .hb{ fill:color-mix(in srgb, var(--fig-k, var(--k-arch)) 20%, var(--paper)); stroke:var(--fig-k, var(--k-arch)); stroke-width:2.2; } .acv4-svg .gb{ fill:color-mix(in srgb, var(--ok) 18%, var(--paper)); stroke:var(--ok); stroke-width:2.4; }
.acv4-svg .ln{ fill:none; stroke:var(--fig-k, var(--k-arch)); stroke-width:2.4; stroke-linejoin:round; } .acv4-svg .hd{ fill:var(--fig-k, var(--k-arch)); }
.acv4-eq{ margin:6px 0 0; text-align:center; font:700 .95rem/1.4 var(--mono); color:var(--ink); direction:ltr; }
.acv4-cells{ display:grid; grid-template-columns:repeat(5, minmax(0,1fr)); gap:4px; direction:ltr; margin:10px 0 0; } .acv4-cells div{ display:grid; gap:3px; text-align:center; font:600 .8rem/1.1 var(--mono); color:var(--graphite); } .acv4-cells div b{ display:grid; place-items:center; height:36px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); font-size:.95rem; } .acv4-cells div.hit{ color:var(--ok); } .acv4-cells div.hit b{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); color:var(--ok); }
`;
  if (!document.getElementById('acv4-css')) { const s = document.createElement('style'); s.id = 'acv4-css'; s.textContent = CSS; document.head.appendChild(s); }
  const Chips = ({ items, on, pick, cols }) => html`<div className="acv4-ch" style=${{ gridTemplateColumns: `repeat(${cols || items.length}, minmax(0,1fr))` }}>${items.map((s, j) => html`<button key=${s} type="button" aria-pressed=${String(on === j)} onClick=${() => pick(j)}>${s}</button>`)}</div>`;
  const Frame = ({ children, en, a, ar, bar }) => html`<figure className="fig"><div className="fig-stage">${children}</div><${Cap} en=${en} ar=${a} showAr=${ar} />${bar}</figure>`;
  const B = s => `<bdi dir="ltr">${s}</bdi>`;

  /* ── section 1: the bits of one instruction, shared between the opcode and the references. The opcode keeps the lecture's 4 bits ── */
  const WL = [16, 28, 40], RN = ['1 reference', '2 references', '3 references'];
  function Format({ ar }) {
    const [w, setW] = useState(0), [r, setR] = useState(1), n = r + 1, bits = WL[w], ref = (bits - 4) / n, slide = w === 0 && r === 1;
    const num = x => x.toLocaleString('en-US'), pl = 2 ** ref;
    const en = (slide ? '<b>The lecture\'s format:</b> ' : '<b>Our variation:</b> ') + `(${bits} - 4) / ${n} = ${ref} bits for each reference, so each one can name 2<sup>${ref}</sup> = <b>${num(pl)}</b> places.` + (ref < 6 ? ' More references in the same word: each one reaches less.' : ref >= 12 && n === 3 ? ' Three wide references need a very long word.' : '');
    const a = (slide ? '<b>شكل المحاضرة:</b> ' : '<b>تجربة من عندنا:</b> ') + `كل reference ليه ${B(`(${bits} - 4) / ${n} = ${ref} bits`)}، يعني يقدر يحدد ${B(`2<sup>${ref}</sup> = <b>${num(pl)}</b>`)} مكان.` + (ref < 6 ? ' كل ما نزود references في نفس الـ word، كل واحد يوصل لأماكن أقل.' : ref >= 12 && n === 3 ? ' تلات references واسعين محتاجين word طويلة جدًا.' : '');
    return html`<${Frame} ar=${ar} en=${en} a=${a}>
      <${Chips} items=${WL.map(x => x + ' bits')} on=${w} pick=${setW} /><${Chips} items=${RN} on=${r} pick=${setR} />
      <div className="acv4-word" style=${{ gridTemplateColumns: `repeat(${bits > 20 ? bits / 2 : bits}, minmax(0,1fr))` }} role="img" aria-label=${`${bits} bits: 4 for the opcode, ${n} times ${ref} for the references`}>${Array.from({ length: bits }, (_, i) => html`<i key=${i} className=${'f' + (i < 4 ? 0 : 1 + Math.floor((i - 4) / ref))}></i>`)}</div>
      <div className="acv4-flds"><div><span>Opcode</span><b>4 bits</b><span>16 operations</span></div>${Array.from({ length: n }, (_, i) => html`<div key=${i}><span>Reference ${i + 1}</span><b>${ref} bits</b><span>${num(pl)} places</span></div>`)}</div>
    </${Frame}>`;
  }

  /* ── section 2: c = a + b with 3, 2, 1 and 0 addresses, run by a small machine ── */
  const PR = [
    [['ADD  c, a, b', m => { m.c = m.a + m.b; }, 'c', 'One instruction names all three places: two operands and the result.', 'تعليمة واحدة فيها التلات أماكن: اتنين operands ومكان الناتج.']],
    [['MOVE c, a', m => { m.c = m.a; }, 'c', 'Extra work first: copy a into c, so that a is not destroyed.', 'شغل زيادة الأول: ننسخ a في c عشان a متضيعش.'], ['ADD  c, b', m => { m.c = m.c + m.b; }, 'c', 'One address is used twice: c is an operand <b>and</b> the result.', 'عنوان واحد بيتستخدم مرتين: الـ c هي operand <b>وكمان</b> مكان الناتج.']],
    [['LOAD a', m => { m.AC = m.a; }, 'AC', 'The second place is implicit: the <b>accumulator</b> gets a.', 'المكان التاني ضمني: الـ <b>accumulator</b> أخد a.'], ['ADD  b', m => { m.AC = m.AC + m.b; }, 'AC', 'AC = AC + b. The instruction names only b.', `بيحصل ${B('AC = AC + b')}، والتعليمة مكتوب فيها b بس.`], ['STOR c', m => { m.c = m.AC; }, 'c', 'Store the accumulator in c.', 'نخزن اللي في الـ accumulator جوه c.']],
    [['push a', m => { m.st = [m.a, ...m.st]; }, 'st', 'a goes on top of the stack.', 'الـ a اتحطت فوق الـ stack.'], ['push b', m => { m.st = [m.b, ...m.st]; }, 'st', 'b goes on top of it.', 'الـ b اتحطت فوقها.'], ['add', m => { m.st = [m.st[0] + m.st[1], ...m.st.slice(2)]; }, 'st', '<b>No address at all:</b> add pops the top two items and pushes their sum.', '<b>من غير أي عنوان:</b> الـ add شالت أول اتنين من فوق وحطت مجموعهم.'], ['pop  c', m => { m.c = m.st[0]; m.st = m.st.slice(1); }, 'st c', 'The top of the stack goes into c.', 'اللي على قمة الـ stack راح في c.']]
  ];
  const trace = p => { const out = [{ a: 5, b: 7, c: '?', AC: '?', st: [] }]; p.forEach(s => { const m = { ...out[out.length - 1] }; s[1](m); out.push(m); }); return out; };
  function Addr({ ar }) {
    const [k, setK] = useState(0), p = PR[k], st = trace(p), [i0, ctl] = useSteps(p.length + 1, 2200), i = Math.min(i0, p.length), m = st[i], hot = i ? p[i - 1][2] : '';
    const n = ['Three addresses', 'Two addresses', 'One address', 'Zero addresses'][k], na = ['تلات عناوين', 'عنوانين', 'عنوان واحد', 'صفر عناوين'][k], cnt = p.length + (p.length === 1 ? ' instruction' : ' instructions');
    const steps = [{ en: `<b>${n}: ${cnt}</b> for c = a + b. Press Next to run them.`, ar: `الشكل ده <b>${na}</b>، وعدد التعليمات <b>${p.length}</b> عشان نحسب ${B('c = a + b')}. دوس Next.` }, ...p.map((s, j) => ({ en: s[3] + (j === p.length - 1 ? ` <b>c = ${st[j + 1].c}</b>.` : ''), ar: s[4] + (j === p.length - 1 ? ` الناتج ${B(`<b>c = ${st[j + 1].c}</b>`)}.` : '') }))];
    const cell = (l, v, h) => html`<div key=${l} className=${h ? 'hit' : ''}><span>${l}</span><span>${v}</span></div>`;
    return html`<${Frame} ar=${ar} en=${steps[i].en} a=${steps[i].ar} bar=${html`<${Bar} steps=${steps} i=${i} ctl=${ctl} />`}>
      <${Chips} items=${['3', '2', '1', '0'].map(x => x + ' addr.')} on=${k} pick=${j => { setK(j); ctl.replay(); }} />
      <div className="acv4-two"><div><p className="acv4-lb">Program</p><div className="acv4-code">${p.map((s, j) => html`<span key=${j} className=${j === i - 1 ? 'now' : j < i - 1 ? 'past' : ''}>${s[0]}</span>`)}</div></div>
        <div><p className="acv4-lb">Memory</p><div className="acv4-st">${['a', 'b', 'c'].map(x => cell(x, m[x], hot.split(' ').includes(x)))}</div>
          ${k === 2 && html`<div><div className="acv4-gap"></div><p className="acv4-lb">Accumulator</p><div className="acv4-st">${cell('AC', m.AC, hot === 'AC')}</div></div>`}
          ${k === 3 && html`<div><div className="acv4-gap"></div><p className="acv4-lb">Stack</p><div className="acv4-st">${cell('top', m.st.length ? m.st[0] : '-', hot.includes('st'))}${cell('below', m.st.length > 1 ? m.st[1] : '-', false)}</div></div>`}</div></div>
    </${Frame}>`;
  }

  /* ── section 5: shift and rotate, one bit at a time ── */
  const OP = [['Logical right', b => [0, ...b.slice(0, 7)], 'R'], ['Arithm. right', b => [b[0], ...b.slice(0, 7)], 'R'], ['Rotate right', b => [b[7], ...b.slice(0, 7)], 'R'], ['Logical left', b => [...b.slice(1), 0], 'L'], ['Arithm. left', b => [b[0], ...b.slice(2), 0], 'A'], ['Rotate left', b => [...b.slice(1), b[0]], 'L']];
  const sv = b => b.reduce((a, x, j) => a + x * (j ? 2 ** (7 - j) : -128), 0);
  function Shift({ ar }) {
    const [b, setB] = useState([1, 0, 1, 0, 0, 1, 1, 0]), [k, setK] = useState(0), [i, ctl] = useSteps(4, 1900), rows = [b]; for (let j = 0; j < 3; j++) rows.push(OP[k][1](rows[j]));
    const o = rows[i], prev = i ? rows[i - 1] : b, out = OP[k][2] === 'R' ? prev[7] : OP[k][2] === 'L' ? prev[0] : prev[1], where = OP[k][2] === 'R' ? 0 : 7, rot = k % 3 === 2, ari = k % 3 === 1;
    const why = [[`the bit ${out} falls off and is <b>lost</b>; a <b>0</b> enters.`, `الـ bit ${out} خرجت <b>وضاعت</b> ودخل <b>صفر</b>.`], k === 1 ? [`the bit ${out} is lost; the <b>sign bit ${b[0]} is copied</b> to its right.`, `الـ bit ${out} ضاعت، والـ <b>sign bit</b> اللي هو ${b[0]} <b>اتكرر</b> على يمينه.`] : [`the <b>sign bit ${b[0]} stays</b>; the bit ${out} beside it is lost and a 0 enters.`, `الـ <b>sign bit</b> اللي هو ${b[0]} <b>ثابت</b>، والـ bit ${out} اللي جنبه ضاعت ودخل صفر.`], [`the bit ${out} leaves one end and <b>enters at the other</b>. Nothing is lost.`, `الـ bit ${out} خرجت من ناحية <b>ودخلت من التانية</b>. مفيش حاجة ضاعت.`]][k % 3];
    const val = ari ? ` Signed value: ${sv(prev)} becomes <b>${sv(o)}</b>${k === 4 && sv(o) !== 2 * sv(prev) ? ' (overflow, so not doubled)' : ''}.` : '', vala = ari ? ` القيمة بالإشارة كانت ${B(sv(prev))} وبقت ${B('<b>' + sv(o) + '</b>')}${k === 4 && sv(o) !== 2 * sv(prev) ? ' (حصل overflow فمش الضعف)' : ''}.` : '';
    const steps = [0, 1, 2, 3].map(j => j ? { en: `Shift ${j}: ${why[0]}${val}`, ar: `الخطوة ${j}: ${why[1]}${vala}` } : { en: 'Tap a bit to change the input, choose an operation, then press Next: three shifts of one bit each.', ar: 'دوس على أي bit عشان تغيره، واختار العملية، وبعدين Next: تلات خطوات كل واحدة bit.' });
    return html`<${Frame} ar=${ar} en=${steps[i].en} a=${steps[i].ar} bar=${html`<${Bar} steps=${steps} i=${i} ctl=${ctl} />`}>
      <${Chips} items=${OP.map(x => x[0])} on=${k} pick=${j => { setK(j); ctl.go(i); }} cols=${3} />
      <p className="acv4-lb">Input (tap to flip)</p><div className="acv4-bits">${b.map((x, j) => html`<button key=${j} type="button" className=${j === 0 ? 'sg' : ''} aria-label=${'Bit ' + (7 - j) + ' = ' + x} onClick=${() => { setB(b.map((q, z) => z === j ? 1 - q : q)); ctl.go(0); }}>${x}</button>`)}</div>
      <div className="acv4-gap"></div><p className="acv4-lb">After ${i} ${i === 1 ? 'shift' : 'shifts'}</p><div className="acv4-bits">${o.map((x, j) => html`<span key=${j} className=${(i && j === where ? 'in ' : '') + (j === 0 ? 'sg' : '')}>${x}</span>`)}</div>
    </${Frame}>`;
  }

  /* ── section 6: increment and skip if zero ── */
  const isz = v => { const s = [{ at: -1, r: v, n: 0 }]; let n = 0; do { v++; s.push({ at: 0, r: v, n, z: v === 0 }); if (v !== 0) { n++; s.push({ at: 1, r: v, n }); } } while (v !== 0); s.push({ at: 2, r: 0, n }); return s; };
  function Isz({ ar }) {
    const [k, setK] = useState(0), S = isz(k - 3), [i0, ctl] = useSteps(S.length, 1900), i = Math.min(i0, S.length - 1), s = S[i], skipped = i > 0 && s.r === 0;
    const say = q => q.at < 0 ? { en: `Register1 starts at <b>${q.r}</b>. ISZ = increment and skip if zero.`, ar: `الـ Register1 بدأ بـ ${B('<b>' + q.r + '</b>')}. والـ ISZ يعني زود 1 ولو الناتج صفر نط.` } : q.at === 0 ? (q.z ? { en: 'ISZ adds 1: the result is <b>0</b>, so the next instruction is <b>skipped</b>.', ar: 'الـ ISZ زودت 1 والناتج <b>صفر</b>، فالتعليمة اللي بعدها <b>هتتنط</b>.' } : { en: `ISZ adds 1: the result is <b>${q.r}</b>, not zero, so nothing is skipped.`, ar: `الـ ISZ زودت 1 والناتج ${B('<b>' + q.r + '</b>')} مش صفر، فمفيش نط.` }) : q.at === 1 ? { en: `Branch xxxx is executed (time ${q.n}): back to the start of the loop.`, ar: `الـ Branch اتنفذ (المرة رقم ${q.n}) ورجعنا لأول الـ loop.` } : { en: `The branch was skipped and <b>ADD A</b> runs. The branch was taken <b>${q.n}</b> ${q.n === 1 ? 'time' : 'times'}.`, ar: `الـ branch اتنط واشتغلت <b>ADD A</b>. عدد مرات الـ branch هو <b>${q.n}</b>.` };
    const steps = S.map(say);
    return html`<${Frame} ar=${ar} en=${steps[i].en} a=${steps[i].ar} bar=${html`<${Bar} steps=${steps} i=${i} ctl=${ctl} />`}>
      <${Chips} items=${['start at -3', 'start at -2', 'start at -1']} on=${k} pick=${j => { setK(j); ctl.replay(); }} />
      <div className="acv4-two"><div className="acv4-code"><span>xxxx ...</span>${['ISZ Register1', 'Branch xxxx', 'ADD A'].map((x, j) => html`<span key=${x} className=${s.at === j ? 'now' : j === 1 && skipped ? 'skip' : ''}>${x}</span>`)}</div>
        <div className="acv4-st"><div className=${s.at === 0 ? 'hit' : ''}><span>Reg1</span><span>${s.r}</span></div><div className=${s.at === 1 ? 'hit' : ''}><span>Branches</span><span>${s.n}</span></div></div></div>
    </${Frame}>`;
  }

  /* ── drawing pieces for the addressing pictures ── */
  const Arrow = ({ pts, dash }) => { const n = pts.length, [x, y] = pts[n - 1], [px, py] = pts[n - 2], a = Math.atan2(y - py, x - px) * 180 / Math.PI; return html`<g><polyline points=${pts.map(p => p.join(',')).join(' ')} className="ln" strokeDasharray=${dash ? '5 4' : null} /><path d="M1 0L-8 -5V5Z" className="hd" transform=${`translate(${x} ${y}) rotate(${a})`} /></g>`; };
  const Cell = ({ x, y, w, h = 22, t, k, mo }) => html`<g><rect x=${x} y=${y} width=${w} height=${h} rx="2" className=${k === 'g' ? 'gb' : k ? 'hb' : 'bx'} />${t != null && html`<text x=${x + w / 2} y=${y + h / 2 + 5} textAnchor="middle" className=${(mo ? 'mo ' : '') + (k === 'g' ? 'gd' : '')}>${t}</text>`}</g>`;
  const Plus = ({ x, y }) => html`<g><circle cx=${x} cy=${y} r="11" className="hb" /><path d=${`M${x - 5} ${y}h10M${x} ${y - 5}v10`} className="ln" /></g>`;

  /* ── section 12: every mode on the lecture's one set of numbers. Each step is worked out from A, R, PC and the memory ── */
  const N = { A: 300, R: 120, PC: 205, M: { 120: 88, 300: 450, 420: 640, 450: 17, 505: 33, 570: 61, 640: 75 } };
  const MA = Object.keys(N.M).map(Number).sort((a, b) => a - b), ry = a => 51 + 24 * MA.indexOf(a), RY = { R: 107, PC: 161 };
  const MN = ['Immediate', 'Direct', 'Indirect', 'Register', 'Reg. indirect', 'Displacement', 'Relative', 'Preindex', 'Postindex'];
  // returns the steps of one mode: what is drawn so far, what is lit, how many memory reads, the EA and the operand
  function route(k, n) {
    const { A, R, PC, M } = n, out = [], seg = []; let reads = 0, ea = null, lit = [], plus = null;
    const put = (en, ar, o = {}) => out.push({ en, ar, seg: seg.slice(), lit: lit.slice(), plus, reads, ea, op: o.op, at: o.at });
    const loop = (p, q) => [[272, ry(p)], [290, ry(p)], [290, ry(q)], [274, ry(q)]], bus = (y, q) => [[159, y], [168, y], [168, ry(q)], [178, ry(q)]];
    const read = (c, last) => { reads++; lit.push('m' + c); return last ? { op: M[c], at: 'm' + c } : {}; };
    if (k === 0) { put('Look at the instruction only.', 'بص على التعليمة بس.'); lit.push('A'); put(`The address field <b>is</b> the operand: <b>${A}</b>. No EA, no memory read.`, `الـ address field <b>هو نفسه</b> الـ operand: <b>${A}</b>. مفيش EA ولا زيارة للـ memory.`, { op: A, at: 'A' }); return out; }
    if (k === 1) { put(`The field holds the address of the operand: A = ${A}.`, `الـ field فيه عنوان الـ operand: ${B('A = ' + A)}.`); ea = A; seg.push([[148, 24], [148, ry(A)], [178, ry(A)]]); const o = read(A, 1); put(`<b>EA = A = ${A}</b>. Cell ${A} holds the operand <b>${M[A]}</b>. One read, and stop.`, `العنوان ${B(`<b>EA = A = ${A}</b>`)}. المكان ${A} فيه الـ operand <b>${M[A]}</b>. زيارة واحدة ونقف.`, o); return out; }
    if (k === 2) { put(`The field holds A = ${A}, the address of a <b>pointer</b>.`, `الـ field فيه ${B('A = ' + A)}، وده عنوان <b>pointer</b>.`); seg.push([[148, 24], [148, ry(A)], [178, ry(A)]]); read(A); ea = M[A]; put(`First read: cell ${A} holds ${M[A]}. That is an <b>address</b>, not the operand. <b>EA = (A) = ${M[A]}</b>.`, `أول زيارة: المكان ${A} فيه ${M[A]}. ده <b>عنوان</b> مش الـ operand. يعني ${B(`<b>EA = (A) = ${M[A]}</b>`)}.`); seg.push(loop(A, M[A])); const o = read(M[A], 1); put(`Second read: cell ${ea} holds the operand <b>${M[ea]}</b>.`, `تاني زيارة: المكان ${ea} فيه الـ operand <b>${M[ea]}</b>.`, o); return out; }
    if (k === 3 || k === 4) { put('The field names a <b>register</b>: R.', 'الـ field فيه اسم <b>register</b>: الـ R.'); seg.push([[128, 24], [128, 101], [84, 101]]); lit.push('R');
      if (k === 3) { ea = 'R'; put(`<b>EA = R</b>. The register itself holds the operand <b>${R}</b>. No memory read.`, `العنوان ${B('<b>EA = R</b>')}. الـ register نفسه فيه الـ operand <b>${R}</b>. من غير أي زيارة للـ memory.`, { op: R, at: 'R' }); return out; }
      ea = R; put(`R holds ${R}, and here it is an <b>address</b>: <b>EA = (R) = ${R}</b>. No memory read yet.`, `الـ R جواه ${R}، وهنا ده <b>عنوان</b>: ${B(`<b>EA = (R) = ${R}</b>`)}. لسه مفيش زيارة للـ memory.`); seg.push([[80, 113], [168, 113], [168, ry(R)], [178, ry(R)]]); const o = read(R, 1); put(`One read: cell ${R} holds the operand <b>${M[R]}</b>.`, `زيارة واحدة: المكان ${R} فيه الـ operand <b>${M[R]}</b>.`, o); return out; }
    if (k === 8) { put(`<b>Post = after</b>: the pointer is read first, the index is added after it.`, `كلمة <b>post يعني بعد</b>: نقرا الـ pointer الأول، والجمع بعده.`); seg.push([[148, 24], [148, 70], [178, 70]]); read(A); put(`First read: cell ${A} holds the pointer <b>${M[A]}</b>, so (A) = ${M[A]}.`, `أول زيارة: المكان ${A} فيه الـ pointer، يعني ${B(`<b>(A) = ${M[A]}</b>`)}.`); lit.push('R'); plus = 113; ea = M[A] + R; seg.push([[90, 24], [90, 101], [84, 101]], [[178, 82], [148, 82], [148, 101]], [[80, 113], [136, 113]]); put(`Now add the contents of R: <b>EA = (A) + (R) = ${M[A]} + ${R} = ${ea}</b>.`, `دلوقتي نجمع اللي في R: <span class="ltr"><b>EA = ${M[A]} + ${R} = ${ea}</b></span>`); seg.push(bus(113, ea)); const o = read(ea, 1); put(`Second read: cell ${ea} holds the operand <b>${M[ea]}</b>.`, `تاني زيارة: المكان ${ea} فيه الـ operand <b>${M[ea]}</b>.`, o); return out; }
    // displacement, relative, preindex: one addition first
    const rel = k === 6, y = rel ? 161 : 113, v = rel ? PC : R, nm = rel ? 'PC' : 'R', sum = A + v;
    put(rel ? 'Displacement with the <b>PC</b> as the register: it is not named in the instruction.' : k === 7 ? '<b>Pre = before</b>: the index is added before the pointer is read.' : 'The instruction holds two things: a value A and a register R.', rel ? 'ده displacement والـ register هو الـ <b>PC</b>، ومش مكتوب في التعليمة.' : k === 7 ? 'كلمة <b>pre يعني قبل</b>: الجمع بيحصل قبل ما نقرا الـ pointer.' : 'التعليمة فيها حاجتين: قيمة A و register اسمه R.');
    if (!rel) seg.push([[90, 24], [90, 101], [84, 101]]); lit.push(nm); plus = y; seg.push([[148, 24], [148, y - 12]], [[80, y], [136, y]]); if (k !== 7) ea = sum;
    put(`Add: A + (${nm}) = ${A} + ${v} = <b>${sum}</b>${k === 7 ? '. This is the address of the <b>pointer</b>.' : ', the EA.'}`, `نجمع: <span class="ltr">A + (${nm}) = ${A} + ${v} = <b>${sum}</b></span>${k === 7 ? 'وده عنوان الـ <b>pointer</b>.' : 'وده الـ EA.'}`);
    seg.push(bus(y, sum));
    if (k !== 7) { const o = read(sum, 1); put(`One read: cell ${sum} holds the operand <b>${M[sum]}</b>.`, `زيارة واحدة: المكان ${sum} فيه الـ operand <b>${M[sum]}</b>.`, o); return out; }
    read(sum); ea = M[sum]; put(`First read: cell ${sum} holds ${ea}. <b>EA = (A + (R)) = ${ea}</b>.`, `أول زيارة: المكان ${sum} فيه ${ea}. يعني ${B(`<b>EA = (A + (R)) = ${ea}</b>`)}.`); seg.push(loop(sum, ea)); const o = read(ea, 1); put(`Second read: cell ${ea} holds the operand <b>${M[ea]}</b>.`, `تاني زيارة: المكان ${ea} فيه الـ operand <b>${M[ea]}</b>.`, o); return out;
  }
  function Modes({ ar }) {
    const [k, setK] = useState(1), S = route(k, N), [i0, ctl] = useSteps(S.length, 2600), i = Math.min(i0, S.length - 1), s = S[i], has = x => s.lit.includes(x), kd = x => s.at === x ? 'g' : has(x) ? 'h' : null;
    const useA = ![3, 4].includes(k), useR = [3, 4, 5, 7, 8].includes(k), opw = useA && !useR ? 106 : 66;
    return html`<${Frame} ar=${ar} en=${s.en} a=${s.ar} bar=${html`<${Bar} steps=${S} i=${i} ctl=${ctl} />`}>
      <${Chips} items=${MN} on=${k} pick=${j => { setK(j); ctl.replay(); }} cols=${3} />
      <svg viewBox="0 0 304 210" className="acv4-svg" role="img" aria-label=${`${MN[k]} addressing with A = ${N.A}, R = ${N.R}, PC = ${N.PC}`}>
        <${Cell} x=${4} y=${2} w=${opw} t="Opcode" />${useR && html`<${Cell} x=${70} y=${2} w=${useA ? 40 : 116} t=${useA ? 'R' : 'Register R'} k=${'h'} />`}${useA && html`<${Cell} x=${110} y=${2} w=${76} t=${'A = ' + N.A} k=${s.at === 'A' ? 'g' : 'h'} />`}
        <text x="4" y="88" className="mu">Registers</text>${['R', 'PC'].map(r => html`<g key=${r}><text x="22" y=${RY[r] + 5} textAnchor="end" className="mu">${r}</text><${Cell} x=${26} y=${RY[r] - 11} w=${54} t=${N[r]} k=${kd(r)} mo=${true} /></g>`)}
        <text x="242" y="34" textAnchor="middle" className="mu">Memory</text>${MA.map(a => html`<g key=${a}><text x="207" y=${ry(a) + 5} textAnchor="end" className=${'mo ' + (has('m' + a) ? 'hk' : 'mu')}>${a}</text><${Cell} x=${212} y=${ry(a) - 11} w=${60} t=${N.M[a]} k=${kd('m' + a)} mo=${true} /></g>`)}
        ${s.seg.map((p, j) => html`<${Arrow} key=${j} pts=${p} />`)}${s.plus && html`<${Plus} x=${148} y=${s.plus} />`}
        <text x="4" y="48" className="mu">Reads: ${s.reads}</text><text x="4" y="190" className="hk">${s.ea == null ? (k === 0 ? 'No EA' : 'EA = ?') : 'EA = ' + s.ea}</text><text x="4" y="207" className=${s.op != null ? 'gd' : 'mu'}>Operand = ${s.op != null ? s.op : '?'}</text>
      </svg>
    </${Frame}>`;
  }

  /* ── section 13: the picture the exam asks for, part by part ── */
  const Fields = ({ f }) => html`<g><text x="4" y="13" className="mu">Instruction</text>${f.map(([t, a, b, k]) => html`<${Cell} key=${t} x=${a} y=${18} w=${b - a} h=${24} t=${t} k=${k} />`)}</g>`;
  const Store = ({ x, y, w, title, rows }) => html`<g><text x=${x + w / 2} y=${y - 6} textAnchor="middle" className="mu">${title}</text>${rows.map((r, j) => html`<${Cell} key=${j} x=${x} y=${y + j * 24} w=${w} h=${24} t=${r || null} k=${/Operand/.test(r) ? 'g' : r ? 'h' : null} />`)}</g>`;
  const A2 = [['Opcode', 4, 84], ['Address A', 84, 180, 'h']], R2 = [['Opcode', 4, 84], ['Register R', 84, 180, 'h']], RA = [['Opcode', 4, 70], ['Register R', 70, 150, 'h'], ['Address A', 150, 230, 'h']];
  const ST = html`<${Fields} f=${RA} />`;
  const DR = [
    { n: 'Immediate', h: 62, p: [html`<${Fields} f=${[['Opcode', 4, 100], ['Operand', 100, 220, 'g']]} />`], s: [['Two fields, and the second one is the <b>operand itself</b>. No memory box, no arrow.', 'خانتين، والتانية هي <b>الـ operand نفسه</b>. مفيش memory ولا أسهم.']], ea: 'operand = address field', ex: 'ADD 5', g: 'no memory reference, fast', b: 'limited range', ga: 'مفيش memory reference، وسريع', ba: 'مدى محدود' },
    { n: 'Direct', h: 148, p: [html`<${Fields} f=${A2} />`, html`<g><${Store} x=${204} y=${72} w=${92} title="Memory" rows=${['', 'Operand', '']} /><${Arrow} pts=${[[132, 42], [132, 108], [201, 108]]} /><text x="166" y="101">A</text></g>`], s: [['Opcode and address A.', 'خانة opcode وخانة address A.'], ['<b>One arrow</b> from A into memory, straight to the operand.', '<b>سهم واحد</b> من A للـ memory، على الـ operand على طول.']], ea: 'EA = A', ex: 'ADD A', g: 'single memory reference, no calculation', b: 'limited address space', ga: 'زيارة واحدة ومفيش حسابات', ba: 'الـ address space محدود' },
    { n: 'Indirect', h: 184, p: [html`<${Fields} f=${A2} />`, html`<g><${Store} x=${188} y=${60} w=${92} title="Memory" rows=${['', 'Pointer', '', 'Operand', '']} /><${Arrow} pts=${[[132, 42], [132, 96], [185, 96]]} /><text x="158" y="89">A</text></g>`, html`<${Arrow} pts=${[[280, 96], [297, 96], [297, 144], [283, 144]]} />`], s: [['The same instruction box as direct.', 'نفس مربع التعليمة بتاع الـ direct.'], ['The first arrow reaches a cell called <b>pointer to operand</b>.', 'أول سهم يوصل لخانة اسمها <b>pointer to operand</b>.'], ['A <b>second arrow</b> goes from it to the operand, in the <b>same memory</b>.', '<b>سهم تاني</b> يخرج منها للـ operand في <b>نفس الـ memory</b>.']], ea: 'EA = (A)', ex: 'ADD (A)', g: 'large address space 2<sup>n</sup>, may be nested', b: 'multiple memory accesses, slower', ga: 'الـ address space كبير وممكن nested', ba: 'كذا زيارة فأبطأ' },
    { n: 'Register', h: 148, p: [html`<${Fields} f=${R2} />`, html`<g><${Store} x=${204} y=${72} w=${92} title="Registers" rows=${['', 'Operand', '']} /><${Arrow} pts=${[[132, 42], [132, 108], [201, 108]]} /><text x="166" y="101">R</text></g>`], s: [['The second field is a register address R.', 'الخانة التانية رقم register: الـ R.'], ['Like direct, but the arrow goes to the <b>registers</b>, not to memory.', 'زي الـ direct، بس السهم رايح للـ <b>registers</b> مش للـ memory.']], ea: 'EA = R', ex: 'the operand is in R', exa: 'الـ operand جوه R', g: 'no memory access, very fast, small field', b: 'very limited address space', ga: 'مفيش memory access وسريع جدًا', ba: 'الـ address space محدود جدًا' },
    { n: 'Reg. indirect', h: 162, p: [html`<${Fields} f=${R2} />`, html`<g><${Store} x=${40} y=${84} w=${84} title="Registers" rows=${['', 'Pointer', '']} /><${Arrow} pts=${[[132, 42], [132, 58], [16, 58], [16, 120], [37, 120]]} /></g>`, html`<g><${Store} x=${204} y=${84} w=${92} title="Memory" rows=${['', 'Operand', '']} /><${Arrow} pts=${[[124, 120], [201, 120]]} /></g>`], s: [['The field names register R.', 'الخانة فيها رقم الـ register: الـ R.'], ['The first arrow goes to the <b>registers</b>: R holds a pointer.', 'أول سهم للـ <b>registers</b>، والـ R جواه pointer.'], ['The second arrow goes from the register to the operand in <b>memory</b>. Two boxes, not one.', 'السهم التاني من الـ register للـ operand في الـ <b>memory</b>. يعني رسمتين مش واحدة.']], ea: 'EA = (R)', ex: 'R points to the operand', exa: 'الـ R بيشاور على الـ operand', g: 'large address space, one fewer access than indirect', b: 'one memory access is still needed', ga: 'مساحة كبيرة وأقل من الـ indirect بزيارة', ba: 'لسه محتاج زيارة' },
    { n: 'Displacement', h: 162, p: [ST, html`<g><${Store} x=${36} y=${84} w=${84} title="Registers" rows=${['', '(R)', '']} /><${Arrow} pts=${[[110, 42], [110, 58], [16, 58], [16, 120], [33, 120]]} /></g>`, html`<g><${Arrow} pts=${[[190, 42], [190, 107]]} /><${Arrow} pts=${[[120, 120], [177, 120]]} /><${Plus} x=${190} y=${120} /></g>`, html`<g><${Store} x=${226} y=${84} w=${74} title="Memory" rows=${['', 'Operand', '']} /><${Arrow} pts=${[[201, 120], [223, 120]]} /><text x="190" y="150" textAnchor="middle">A + (R)</text></g>`], s: [['<b>Three fields:</b> opcode, register R, address A.', '<b>تلات خانات:</b> الـ opcode والـ R والـ A.'], ['R leads to the registers: take its contents (R).', 'الـ R يودينا للـ registers وناخد اللي جواه.'], ['(R) and A enter an <b>adder</b>.', 'اللي جوه R مع A يدخلوا على <b>جمع</b>.'], ['The sum points to the operand in memory.', 'والناتج بيشاور على الـ operand في الـ memory.']], ea: 'EA = A + (R)', ex: 'arrays: A = base, R = index', exa: 'الـ arrays: الـ A هي الـ base والـ R الـ index', g: 'flexible, good for arrays ‡', b: 'needs an addition ‡', ga: 'مرن وممتاز للـ arrays ‡', ba: 'محتاج عملية جمع ‡' },
    { n: 'Stack', h: 148, p: [html`<${Fields} f=${[['Opcode', 4, 120]]} />`, html`<g><${Store} x=${188} y=${72} w=${108} title="Stack" rows=${['Operand 1', 'Operand 2', '']} /><${Arrow} dash=${true} pts=${[[62, 42], [62, 84], [185, 84]]} /><text x="120" y="77" textAnchor="middle">implicit: top</text></g>`], s: [['Only an opcode: there is <b>no address field</b>.', 'فيه opcode بس: <b>مفيش address field</b>.'], ['The operands are implicitly on the <b>top of the stack</b>.', 'الـ operands ضمنيًا على <b>قمة الـ stack</b>.']], ea: 'EA = top of the stack', ex: 'ADD pops the top two items and adds them', exa: 'الـ ADD بتاخد أول اتنين من فوق وتجمعهم', g: 'no address in the instruction ‡', b: 'only the top can be used ‡', ga: 'مفيش عنوان في التعليمة ‡', ba: 'مش بنوصل غير للقمة ‡' },
    { n: 'Preindex', h: 210, p: [ST, html`<g><${Store} x=${36} y=${84} w=${84} title="Registers" rows=${['', '(R)', '']} /><${Arrow} pts=${[[110, 42], [110, 58], [16, 58], [16, 120], [33, 120]]} /><${Arrow} pts=${[[190, 42], [190, 107]]} /><${Arrow} pts=${[[120, 120], [177, 120]]} /><${Plus} x=${190} y=${120} /></g>`, html`<g><${Store} x=${222} y=${84} w=${66} title="Memory" rows=${['', 'Pointer', '', 'Operand', '']} /><${Arrow} pts=${[[201, 120], [219, 120]]} /><text x="186" y="150" textAnchor="middle">A + (R)</text></g>`, html`<${Arrow} pts=${[[288, 120], [300, 120], [300, 168], [290, 168]]} />`], s: [['Three fields, as in displacement.', 'تلات خانات زي الـ displacement.'], ['<b>Add first:</b> A and the contents of R.', '<b>الجمع الأول:</b> الـ A مع اللي جوه R.'], ['The sum is the address of a <b>pointer</b>.', 'الناتج عنوان <b>pointer</b>.'], ['Follow the pointer to the operand.', 'امشي ورا الـ pointer للـ operand.']], ea: 'EA = (A + (R))', ex: 'review question 8; older slides call it preindex', exa: 'سؤال المراجعة 8، والسلايدات القديمة اسمها عندهم preindex', g: '', b: '' },
    { n: 'Postindex', h: 184, p: [ST, html`<g><${Store} x=${222} y=${60} w=${74} title="Memory" rows=${['Pointer', '', '', 'Operand', '']} /><${Arrow} pts=${[[190, 42], [190, 66], [219, 66]]} /></g>`, html`<g><${Store} x=${36} y=${108} w=${84} title="Registers" rows=${['', '(R)', '']} /><${Arrow} pts=${[[110, 42], [110, 58], [16, 58], [16, 144], [33, 144]]} /><${Arrow} pts=${[[222, 79], [190, 79], [190, 131]]} /><${Arrow} pts=${[[120, 144], [177, 144]]} /><${Plus} x=${190} y=${144} /></g>`, html`<g><${Arrow} pts=${[[201, 144], [219, 144]]} /><text x="180" y="174" textAnchor="middle">(A) + (R)</text></g>`], s: [['Three fields again.', 'برضه تلات خانات.'], ['<b>Memory first:</b> read the pointer in cell A.', '<b>الـ memory الأول:</b> اقرا الـ pointer من A.'], ['<b>Then add</b> the contents of R to the pointer.', '<b>وبعدين اجمع</b> عليه اللي جوه R.'], ['The sum is the address of the operand.', 'الناتج هو عنوان الـ operand.']], ea: 'EA = (A) + (R)', ex: 'older slides only, given as homework', exa: 'في السلايدات القديمة بس، وكان homework', g: '', b: '' }
  ];
  function Draw({ ar }) {
    const [k, setK] = useState(2), d = DR[k];
    const steps = [...d.s.map(([en, a]) => ({ en, ar: a })), { en: `Write <b>${d.ea}</b> (${d.ex}).` + (d.g ? ` + ${d.g}. − ${d.b}.` : ' Two memory accesses.'), ar: `اكتب ${B('<b>' + d.ea + '</b>')}، والمثال: ${d.exa || B(d.ex)}. ` + (d.ga ? `الميزة: ${d.ga}. العيب: ${d.ba}.` : 'محتاجة زيارتين للـ memory.') }];
    const [i0, ctl] = useSteps(steps.length, 2600), i = Math.min(i0, steps.length - 1);
    return html`<${Frame} ar=${ar} en=${steps[i].en} a=${steps[i].ar} bar=${html`<${Bar} steps=${steps} i=${i} ctl=${ctl} />`}>
      <${Chips} items=${DR.map(x => x.n)} on=${k} pick=${j => { setK(j); ctl.replay(); }} cols=${3} />
      <svg viewBox=${`0 0 304 ${d.h}`} className="acv4-svg" role="img" aria-label=${'Diagram of ' + d.n + ' addressing'}>${d.p.map((x, j) => html`<g key=${j} style=${{ opacity: j <= i ? 1 : 0, transition: 'opacity .4s' }}>${x}</g>`)}</svg>
      <p className="acv4-eq">${i === steps.length - 1 ? d.ea : 'EA = ?'}</p>
    </${Frame}>`;
  }

  /* ── section 10: the three uses of A + (R), on real cells ── */
  const DT = { 500: [31, 47, 12, 58, 26], 700: [64, 15, 90, 33, 71], 205: [8, 19, 42, 5, 77] };
  function Disp({ ar }) {
    const [k, setK] = useState(0), [d, setD] = useState(0), [b, setB] = useState(0), base = k === 2 ? 205 : k === 1 ? [500, 700][b] : 500, ea = base + d, A = k === 0 ? base : d, R = k === 0 ? d : base, rn = k === 2 ? 'PC' : 'R';
    const cap = [
      [`<b>A = base</b> of the array, fixed. <b>R = index</b>: R++ moves to the next element. Now element ${d}.`, `الـ A هي <b>الـ base</b> بتاعة الـ array وثابتة. والـ R هو <b>الـ index</b>، و ${B('R++')} يودينا للعنصر اللي بعده. إحنا عند العنصر ${d}.`],
      [`<b>A = displacement</b>, <b>R = base address</b>. Change R: the same instruction works on another block.`, `الـ A هي <b>الـ displacement</b>، والـ R جواه <b>الـ base address</b>. غيّر R ونفس التعليمة تشتغل على block تاني.`],
      [`The register is the <b>PC</b>. The operand is <b>A = ${d} cells away</b> from the current location.`, `الـ register هو <b>الـ PC</b>. والـ operand بعيد عن المكان الحالي بمقدار ${B('A = ' + d)}.`]][k];
    const btn = (t, f, off) => html`<button type="button" className="fig-btn" disabled=${off} style=${{ opacity: off ? .5 : 1 }} onClick=${f}>${t}</button>`;
    return html`<${Frame} ar=${ar} en=${cap[0]} a=${cap[1]}>
      <${Chips} items=${['Indexing', 'Base reg.', 'Relative']} on=${k} pick=${j => { setK(j); setD(j ? 2 : 0); }} />
      <div className="acv4-st" style=${{ gridTemplateColumns: '1fr 1fr', direction: 'ltr' }}><div className=${k ? 'hit' : ''}><span>A</span><span>${A}</span></div><div className=${k ? '' : 'hit'}><span>${rn}</span><span>${R}</span></div></div>
      <p className="acv4-eq">EA = A + (${rn}) = ${A} + ${R} = ${ea}</p>
      <div className="acv4-cells">${DT[base].map((v, j) => html`<div key=${j} className=${j === d ? 'hit' : ''}><b>${v}</b><span>${base + j}</span></div>`)}</div>
      <div style=${{ display: 'flex', gap: '8px', justifyContent: 'center', flexWrap: 'wrap', marginTop: '10px', direction: 'ltr' }}>${btn(k ? 'A - 1' : 'R--', () => setD(d - 1), d === 0)}${btn(k ? 'A + 1' : 'R++', () => setD(d + 1), d === 4)}${k === 1 && btn('R = ' + [700, 500][b], () => setB(1 - b))}</div>
    </${Frame}>`;
  }

  // a finished drawing by its number in DR, for the Head First chapter: 0 immediate, 1 direct, 2 indirect, 3 register, 4 register indirect, 5 displacement, 6 stack, 7 preindex, 8 postindex
  window.ACK4 = { route, Picture: ({ k }) => html`<svg viewBox=${`0 0 304 ${DR[k].h}`} className="acv4-svg" role="img" aria-label=${'Diagram of ' + DR[k].n + ' addressing'}>${DR[k].p.map((x, j) => html`<g key=${j}>${x}</g>`)}</svg>` };
  window.FIGS = Object.assign(window.FIGS || {}, { 'ac-4-format': Format, 'ac-4-addr': Addr, 'ac-4-shift': Shift, 'ac-4-isz': Isz, 'ac-4-disp': Disp, 'ac-4-modes': Modes, 'ac-4-draw': Draw });
})();

/* ── part L5 ── */
/* ── part L5 ── */
// Computer Architecture visuals, Lecture 5 (internal memory). Facts come from the lecture's notes; our own numbers say so.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar } = window.FIGKIT;
  const CSS = `
.acv5-w{ max-width:420px; margin:0 auto; color:var(--ink); font-size:.84rem; line-height:1.32; }
.acv5-w p{ margin:0; }
.acv5-tabs{ display:grid; gap:5px; margin-bottom:9px; }
.acv5-tabs button{ font:700 .8rem/1.2 var(--body); min-height:34px; padding:4px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; min-width:0; }
.acv5-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.acv5-tabs button:disabled{ opacity:.45; cursor:default; }
.acv5-g{ display:grid; gap:4px; }
.acv5-c{ border:1.5px solid var(--line); border-radius:5px; background:var(--paper); min-height:30px; display:grid; place-items:center; font:700 .76rem/1.1 var(--mono); min-width:0; transition:background .3s, border-color .3s; }
.acv5-c.acv5-on{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 30%, var(--paper)); }
.acv5-c.acv5-via{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 12%, var(--paper)); }
.acv5-c.acv5-ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 20%, var(--paper)); }
.acv5-c.acv5-bad{ border-color:var(--pen); background:color-mix(in srgb, var(--pen) 14%, var(--paper)); }
.acv5-blk{ border:1.5px dashed var(--graphite); border-radius:8px; padding:4px; } .acv5-blk.acv5-plain{ border-color:transparent; }
.acv5-lb{ font-size:.76rem; line-height:1.3; color:var(--graphite); text-align:center; }
.acv5-say{ min-height:36px; display:grid; place-items:center; text-align:center; font-weight:700; margin-top:8px !important; color:var(--fig-k); }
.acv5-say.acv5-bad{ color:var(--pen); } .acv5-say.acv5-ok{ color:var(--ok); }
.acv5-t{ display:flex; height:32px; border:1.5px solid var(--line); border-radius:6px; overflow:hidden; background:var(--paper); }
.acv5-t > span{ display:grid; place-items:center; font:700 .76rem/1.1 var(--body); min-width:0; white-space:nowrap; transition:background .3s; color:var(--graphite); }
.acv5-t > span.acv5-on{ background:color-mix(in srgb, var(--fig-k) 30%, var(--paper)); color:var(--ink); }
.acv5-t > span.acv5-rec{ background:repeating-linear-gradient(135deg, var(--paper) 0 5px, var(--paper-2) 5px 10px); color:var(--ink); }
.acv5-card{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:6px; text-align:center; min-width:0; }
.acv5-card b{ display:block; }
.acv5-tank{ position:relative; height:84px; width:58px; margin:6px auto; border:2px solid var(--graphite); border-top-width:0; border-radius:0 0 8px 8px; overflow:hidden; }
.acv5-tank i{ position:absolute; left:0; right:0; bottom:0; background:var(--fig-k); opacity:.7; transition:height .6s; }
.acv5-tank u{ position:absolute; left:0; right:0; border-top:2px dashed var(--pen); }
.acv5-sw{ height:84px; width:58px; margin:6px auto; display:grid; grid-template-rows:1fr 1fr; border:2px solid var(--graphite); border-radius:8px; overflow:hidden; }
.acv5-sw span{ display:grid; place-items:center; font:700 .8rem/1 var(--mono); color:var(--graphite); } .acv5-sw span.acv5-on{ background:var(--fig-s); color:#fff; }
.acv5-svg{ display:block; width:100%; height:auto; max-width:340px !important; margin:0 auto; } .acv5-svg text{ fill:var(--ink); font:700 15px var(--body); }
@media (prefers-reduced-motion: reduce){ .acv5-c, .acv5-tank i, .acv5-t > span{ transition:none; } }
`;
  if (!document.getElementById('acv5-css')) { const s = document.createElement('style'); s.id = 'acv5-css'; s.textContent = CSS; document.head.appendChild(s); }
  const C = ({ s, children }) => html`<div className=${'acv5-c' + (s ? ' acv5-' + s : '')}>${children}</div>`;
  const G = ({ c, children, gap }) => html`<div className="acv5-g" style=${{ gridTemplateColumns: c, gap: gap || null }}>${children}</div>`;
  const Say = ({ s, children }) => html`<p className=${'acv5-say' + (s ? ' acv5-' + s : '')}>${children}</p>`;
  const Tabs = ({ items, v, set, cols }) => html`<div className="acv5-tabs" style=${{ gridTemplateColumns: `repeat(${cols || items.length}, minmax(0,1fr))` }}>${items.map((x, j) => html`<button key=${j} aria-pressed=${String(v === j)} onClick=${() => set(j)}>${x}</button>`)}</div>`;
  const Fg = ({ ar, steps, i, ctl, children }) => html`<figure className="fig"><div className="fig-stage"><div className="acv5-w" dir="ltr">${children}</div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  const seq = n => Array.from({ length: n }, (_, j) => j), ld = s => '<bdi dir="ltr">' + s + '</bdi>';

  /* ── section 1: how many units does an address of A bits reach? ── */
  const units = a => a >= 30 ? 2 ** (a - 30) + ' G' : a >= 20 ? 2 ** (a - 20) + ' M' : a >= 10 ? 2 ** (a - 10) + ' K' : String(2 ** a);
  function Capacity({ ar }) {
    const [a, setA] = useState(16), P = [10, 16, 20, 24];
    const en = `An address of <b>${a} bits</b> reaches 2<sup>${a}</sup> = <b>${(2 ** a).toLocaleString('en-US')}</b> units. One more bit doubles it.`;
    const arT = `عنوان طوله <b>${ld(a + ' bits')}</b> بيوصل لعدد <b>${ld((2 ** a).toLocaleString('en-US'))}</b> مكان. وكل bit زيادة بتضاعف العدد.`;
    return html`<figure className="fig"><div className="fig-stage"><div className="acv5-w" dir="ltr">
      <${Tabs} items=${P.map(x => x + ' bits')} v=${P.indexOf(a)} set=${j => setA(P[j])} />
      <div className="acv5-tabs" style=${{ gridTemplateColumns: '1fr 1fr' }}><button disabled=${a <= 1} onClick=${() => setA(a - 1)} aria-label="One bit less">− 1 bit</button><button disabled=${a >= 32} onClick=${() => setA(a + 1)} aria-label="One bit more">+ 1 bit</button></div>
      <p className="acv5-lb">the address, bit by bit</p>
      <div style=${{ minHeight: '50px' }}><${G} c="repeat(16, minmax(0,1fr))" gap="2px">${seq(a).map(j => html`<div key=${j} className="acv5-c acv5-via" style=${{ minHeight: '23px', borderRadius: '3px' }}>1</div>`)}</${G}></div>
      <${Say}>2^${a} = ${units(a)} units${a >= 10 ? html`<br/>1 byte each: ${units(a)}B` : ''}</${Say}></div></div>
      <${Cap} en=${en} ar=${arT} showAr=${ar} /></figure>`;
  }

  /* ── section 2: reach location 11, then location 2, with each access method ── */
  const LOC = 12, BLK = 4;
  // the locations that are read on the way to t: [visited..., t]
  const path = [t => seq(t).map(j => j + 1), t => { const b = Math.floor((t - 1) / BLK) * BLK; return seq(t - b).map(j => b + j + 1); }, t => [t], t => [t]];
  const ACC = ['Sequential', 'Direct', 'Random', 'Associative'];
  function AccRun({ ar, k, tabs }) {
    const n = t => path[k](t).length, far = path[k](11), near = path[k](2);
    const steps = [
      [{ en: '<b>Tape.</b> We want location 11. Start at the beginning.', ar: 'ده <b>tape</b>. عايزين المكان 11، وبنبدأ من الأول.' }, { en: 'Read through <b>in order</b>. No jumping.', ar: 'بنعدي عليهم <b>بالترتيب</b>، ومفيش نط.' }, { en: `Found after <b>${n(11)}</b> locations.`, ar: `وصلنا بعد <b>${n(11)}</b> مكان.` }, { en: `Location 2 takes only <b>${n(2)}</b>. The time <b>depends on the location</b>.`, ar: `المكان 2 خد <b>${n(2)}</b> بس. يعني الوقت <b>بيعتمد على المكان</b>.` }],
      [{ en: '<b>Disk.</b> Every <b>block</b> has a unique address. We want location 11.', ar: 'ده <b>disk</b>. كل <b>block</b> له عنوان. عايزين المكان 11.' }, { en: '<b>Jump</b> to the vicinity: block 3.', ar: 'بننط <b>قريب منه</b>: الـ block رقم 3.' }, { en: `Then a <b>sequential search</b> inside the block: ${n(11)} locations.`, ar: `وبعدها <b>بحث بالترتيب</b> جوه الـ block: ${n(11)} أماكن.` }, { en: `Location 2: jump to block 1, then ${n(2)} locations. The time still <b>depends on the location</b>.`, ar: `المكان 2: ننط للـ block الأول وبعدها ${n(2)}. الوقت لسه <b>بيعتمد على المكان</b>.` }],
      [{ en: '<b>RAM.</b> Every location has its own address. We want 11.', ar: 'دي <b>RAM</b>. كل مكان له عنوان لوحده. عايزين 11.' }, { en: 'The address identifies the location <b>exactly</b>.', ar: 'العنوان بيحدد المكان <b>بالظبط</b>.' }, { en: 'We are there. Nothing was passed on the way.', ar: 'وصلنا على طول من غير ما نعدي على حاجة.' }, { en: 'Location 2 takes the <b>same time</b>: independent of location.', ar: 'المكان 2 بياخد <b>نفس الوقت</b>. مش فارق المكان.' }],
      [{ en: '<b>Cache.</b> We do not give a location. We give a piece of the <b>contents</b>: K.', ar: 'دي <b>cache</b>. مش بنقول المكان، بنقول جزء من <b>المحتوى</b>: الحرف K.' }, { en: 'K is <b>compared</b> with that portion of the store.', ar: 'بنعمل <b>مقارنة</b> بين K والجزء ده من المخزن.' }, { en: 'The matching entry answers.', ar: 'اللي طلع مطابق هو اللي بيرد.' }, { en: 'Looking for B takes the <b>same time</b>: independent of location.', ar: 'لو بندور على B هناخد <b>نفس الوقت</b>. مش فارق المكان.' }]][k];
    const [i, ctl] = useSteps(4, 4000), t = i === 3 ? 2 : 11, p = i === 3 ? near : far;
    const st = j => { if (k === 3) return i === 0 ? '' : i === 1 ? 'via' : j === t ? 'ok' : 'via'; if (i === 0) return ''; if (i === 1) return k === 0 ? (j <= 6 ? 'via' : '') : k === 1 ? (Math.floor((j - 1) / BLK) === 2 ? 'via' : '') : j === t ? 'on' : ''; return j === t ? 'ok' : p.includes(j) ? 'via' : ''; };
    const say = [k === 3 ? 'Wanted contents: K' : 'Wanted location: 11', ['reading in order...', 'jumped to block 3', 'address 11', 'compare K with the contents'][k], k < 2 ? (k ? 'jump + ' : '') + n(11) + ' locations read' : k === 3 ? 'match: K' : '1 location read', k < 2 ? (k ? 'jump + ' : '') + n(2) + ' locations read' : k === 3 ? 'match: B' : '1 location read'][i];
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>${tabs}
      <${G} c="1fr" gap="5px">${seq(LOC / BLK).map(b => html`<div key=${b} className=${'acv5-blk' + (k === 1 ? '' : ' acv5-plain')} style=${{ display: 'grid', gridTemplateColumns: '58px 1fr', alignItems: 'center' }}><span className="acv5-lb">${k === 1 ? 'block ' + (b + 1) : ''}</span><${G} c="repeat(4, minmax(0,1fr))">${seq(BLK).map(q => { const j = b * BLK + q + 1; return html`<${C} key=${q} s=${st(j)}>${k === 3 ? String.fromCharCode(64 + j) : j}</${C}>`; })}</${G}></div>`)}</${G}>
      <${Say} s=${i > 1 ? 'ok' : ''}>${say}</${Say}></${Fg}>`;
  }
  function Access({ ar }) {
    const [k, setK] = useState(0);
    return html`<${AccRun} key=${k} ar=${ar} k=${k} tabs=${html`<${Tabs} cols=${2} items=${ACC} v=${k} set=${setK} />`} />`;
  }

  /* ── section 3: access time, recovery, cycle, transfer rate ── */
  const CYC = [[60, 40], [70, 30], [30, 20]];
  function CycRun({ ar, a, r, tabs }) {
    const c = a + r, rate = 32 * 1000 / c;   // 32 bits every c ns = 32000/c million bits per second
    const steps = [
      { en: `The address is presented. After <b>${a} ns</b> the valid data is here: <b>access time</b>.`, ar: `قدمنا العنوان، وبعد <b>${ld(a + ' ns')}</b> البيانات الصحيحة وصلت. ده الـ <b>access time</b>.` },
      { en: `The memory must <b>recover</b> for ${r} ns before a second access can begin.`, ar: `الذاكرة لازم <b>تسترجع نفسها</b> لمدة ${ld(r + ' ns')} قبل أي وصول تاني.` },
      { en: `Second access: it starts at <b>${c} ns</b>, not at ${a}. <b>Cycle time</b> = access + recovery.`, ar: `الوصول التاني بيبدأ عند <b>${ld(c + ' ns')}</b> مش عند ${a}. يبقى الـ <b>cycle time</b> هو الوقتين مع بعض.` },
      { en: `If each cycle moves 32 bits, the <b>transfer rate</b> = 32 bits / ${c} ns = ${rate} million bits/second.`, ar: `لو كل cycle بينقل 32 bit، يبقى الـ <b>transfer rate</b> بيساوي ${rate} مليون bit في الثانية.` }];
    const [i, ctl] = useSteps(4, 4600), w = v => ({ width: 100 * v / c + '%' });
    const Row = ({ n, A, R }) => html`<div style=${{ marginBottom: '7px' }}><p className="acv5-lb" style=${{ textAlign: 'left' }}>access ${n + 1} starts at <b>${n * c} ns</b></p><div className="acv5-t"><span className=${A ? 'acv5-on' : ''} style=${w(a)}>access ${a}</span><span className=${R ? 'acv5-rec' : ''} style=${w(r)}>recovery ${r}</span></div></div>`;
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>${tabs}
      <${Row} n=${0} A=${true} R=${i > 0} /><${Row} n=${1} A=${i > 1} R=${i > 2} /><${Row} n=${2} A=${i > 2} R=${i > 2} />
      <${Say}>${i === 0 ? 'access time = ' + a + ' ns' : i < 3 ? `cycle = ${a} + ${r} = ${c} ns` : `32 / (${c} × 10⁻⁹) = ${(rate * 1e6).toLocaleString('en-US')} bits/s`}</${Say}></${Fg}>`;
  }
  function Cycle({ ar }) {
    const [k, setK] = useState(0);
    return html`<${CycRun} key=${k} ar=${ar} a=${CYC[k][0]} r=${CYC[k][1]} tabs=${html`<${Tabs} items=${CYC.map(x => x[0] + ' + ' + x[1])} v=${k} set=${setK} />`} />`;
  }

  /* ── section 6: one DRAM cell, written and read ── */
  // v: bit line voltage (1 high, 0 low, null nothing), g: address line active, q: charge, sa: the sense amplifier works
  const DR = [
    ['Write 1', [{ v: null, g: 0, q: 0 }, { v: 1, g: 0, q: 0 }, { v: 1, g: 1, q: 1 }, { v: null, g: 0, q: 1 }]],
    ['Write 0', [{ v: null, g: 0, q: 1 }, { v: 0, g: 0, q: 1 }, { v: 0, g: 1, q: 0 }, { v: null, g: 0, q: 0 }]],
    ['Read 1', [{ v: null, g: 0, q: 1 }, { v: null, g: 1, q: 1 }, { v: 1, g: 1, q: 0.15, sa: 1 }, { v: 1, g: 1, q: 1, sa: 1 }]]];
  function DramRun({ ar, k, tabs }) {
    const b = k === 0 ? 1 : 0;
    const steps = k < 2 ? [
      { en: `We want to write a <b>${b}</b>. The address line is quiet, so the transistor is off.`, ar: `عايزين نكتب <b>${b}</b>. الـ address line ساكت، فالـ transistor قافل السكة.` },
      { en: `<b>First</b> put the voltage on the bit line: ${b ? 'high for 1' : 'low for 0'}.`, ar: `<b>الأول</b> بنحط الجهد على الـ bit line: ${b ? 'عالي عشان 1' : 'واطي عشان 0'}.` },
      { en: `<b>Then</b> signal the address line. The transistor conducts, and the capacitor is ${b ? 'charged' : 'emptied'}.`, ar: `<b>وبعدها</b> ندي إشارة للـ address line. الـ transistor بيوصّل، والـ capacitor ${b ? 'بيتشحن' : 'بيفضى'}.` },
      { en: `The address line is off again. The ${b} is stored as ${b ? 'charge, and the charge will leak: <b>refresh</b> it' : 'an empty capacitor'}.`, ar: `الـ address line سكت تاني. الـ ${b} متخزن ${b ? 'كشحنة، والشحنة بتسرب فلازم <b>refresh</b>' : 'على شكل capacitor فاضي'}.` }] : [
      { en: 'A 1 is stored: the capacitor holds charge.', ar: 'متخزن 1، يعني الـ capacitor فيه شحنة.' },
      { en: 'The <b>address line</b> is selected and the transistor turns on.', ar: 'اخترنا الـ <b>address line</b>، والـ transistor اشتغل.' },
      { en: 'The charge goes along the bit line to the <b>sense amplifier</b>, which compares it with a <b>reference value</b>. The answer: 1.', ar: 'الشحنة مشيت على الـ bit line للـ <b>sense amplifier</b>، وقارنها <b>بقيمة مرجعية</b>. النتيجة 1.' },
      { en: 'The read drained the capacitor ‡, so the charge <b>must be restored</b>.', ar: 'القراية فضّت الـ capacitor ‡، فلازم <b>نرجّع الشحنة</b>.' }];
    const [i, ctl] = useSteps(4, 4400), s = DR[k][1][i], hot = 'var(--fig-k)', dim = 'var(--graphite)';
    const bl = s.v === 1 ? hot : s.v === 0 ? 'var(--pen)' : dim, ad = s.g ? hot : dim, L = (d, c, w) => html`<path d=${d} fill="none" stroke=${c} strokeWidth=${w || 2.5} />`;
    const full = 'M50 42 V184', left = 'M50 92 H140 V74', right = 'M180 74 V92 H250 V112', flow = s.g ? (s.v != null ? bl : hot) : dim, h = 36 * s.q;
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>${tabs}
      <svg className="acv5-svg" viewBox="0 0 310 214" role="img" aria-label="DRAM cell: address line, transistor, bit line, storage capacitor, ground, sense amplifier">
        ${L('M105 26 H300', ad, s.g ? 4 : 2.5)}${L('M160 26 V60', ad)}${L('M138 62 H182', ad, 4)}
        ${L(full, bl, s.v != null ? 4 : 2.5)}${L(left, s.v != null ? bl : dim)}${L(right, flow)}
        <path d="M136 74 H184" fill="none" stroke=${s.g ? flow : dim} strokeWidth="5" strokeDasharray=${s.g ? null : '6 6'} />
        ${L('M225 113 H275', dim, 4)}${L('M225 153 H275', dim, 4)}${h > 0 && html`<rect x="229" y=${151 - h} width="42" height=${h} fill=${hot} opacity=".6" />`}
        ${L('M250 153 V180 M234 181 H266 M241 187 H259', dim)}
        <rect x="6" y="182" width="126" height="28" rx="6" fill=${s.sa ? 'color-mix(in srgb, var(--fig-k) 28%, var(--paper))' : 'var(--paper)'} stroke=${s.sa ? hot : dim} strokeWidth="2" />
        <text x="69" y="201" textAnchor="middle">Sense amplifier</text>
        <text x="202" y="18" textAnchor="middle">Address line</text><text x="50" y="34" textAnchor="middle">Bit line B</text>
        <text x="146" y="114" textAnchor="middle">Transistor</text><text x="216" y="140" textAnchor="end">Capacitor</text><text x="250" y="206" textAnchor="middle">Ground</text>
      </svg>
      <${Say} s=${i === 3 ? 'ok' : ''}>${(k < 2 ? ['address line off', 'bit line: ' + (b ? 'high' : 'low'), 'address line on: charge ' + (b ? 'goes in' : 'goes out'), 'stored: ' + b] : ['stored: 1', 'address line on', 'above the reference: 1', 'charge restored'])[i]}</${Say}></${Fg}>`;
  }
  function DramCell({ ar }) {
    const [k, setK] = useState(0);
    return html`<${DramRun} key=${k} ar=${ar} k=${k} tabs=${html`<${Tabs} items=${DR.map(x => x[0])} v=${k} set=${setK} />`} />`;
  }

  /* ── section 7: the same 1 in a DRAM cell and an SRAM cell while time passes ── */
  function LeakRace({ ar }) {
    const KEEP = 0.7, REF = 0.4;   // our numbers: 30% leaks in each period, the reference is at 40%
    const lv = [1, KEEP, KEEP * KEEP, 1, 0];
    const steps = [
      { en: 'Write a <b>1</b> in both. DRAM: charge in a capacitor. SRAM: a flip-flop switched on.', ar: 'كتبنا <b>1</b> في الاتنين. الـ DRAM: شحنة في capacitor. والـ SRAM: الـ flip-flop بقى on.' },
      { en: 'Time passes. The charge <b>leaks</b>; the switch has nothing to leak.', ar: 'الوقت بيعدي. الشحنة <b>بتسرب</b>، والـ switch مفيهوش حاجة تسرب.' },
      { en: 'More leaks. If it drops below the dashed <b>reference</b>, the 1 will be read as 0.', ar: 'بتسرب كمان. لو نزلت تحت الخط المتقطع (<b>القيمة المرجعية</b>) الـ 1 هيتقري 0.' },
      { en: '<b>Refresh</b> just in time. Only the DRAM needs it, and during it the data cannot be accessed.', ar: 'لحقناها بالـ <b>refresh</b>. الـ DRAM بس اللي محتاجاه، ووقته مينفعش نوصل للبيانات.' },
      { en: 'Power off: <b>both</b> lose the data. Both are <b>volatile</b>.', ar: 'الكهربا قطعت: <b>الاتنين</b> ضيعوا البيانات، لأن الاتنين <b>volatile</b>.' }];
    const [i, ctl] = useSteps(5, 4200), off = i === 4, q = lv[i];
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>
      <${G} c="1fr 1fr" gap="8px"><div className="acv5-card"><b>Dynamic RAM</b><div className="acv5-tank"><i style=${{ height: q * 100 + '%' }}></i><u style=${{ bottom: REF * 100 + '%' }}></u></div><p>charge ${Math.round(q * 100)}%</p><p><b>${off ? 'data lost' : 'read as ' + (q > REF ? 1 : 0)}</b></p></div>
        <div className="acv5-card"><b>Static RAM</b><div className="acv5-sw"><span className=${off ? '' : 'acv5-on'}>on</span><span>off</span></div><p>flip-flop</p><p><b>${off ? 'data lost' : 'read as 1'}</b></p></div></${G}>
      <${Say} s=${off ? 'bad' : i === 3 ? 'ok' : ''}>${['both store 1', 'the charge leaks', 'close to the reference!', 'DRAM refreshed', 'power off'][i]}</${Say}>
      <p className="acv5-lb">The percentages are our own numbers.</p></${Fg}>`;
  }

  /* ── section 9: change one byte: how much is erased? ── */
  const NB = 16, TG = 6;
  const ER = [
    ['EEPROM', j => j === TG, 'electrically, byte-level', 'بالكهربا، على مستوى الـ byte'],
    ['Flash', j => Math.floor(j / 4) === Math.floor(TG / 4), 'electrically, block-level', 'بالكهربا، على مستوى الـ block'],
    ['EPROM', () => true, 'UV light, chip-level', 'بضوء UV، الـ chip كلها'],
    ['ROM, PROM', () => false, 'not possible', 'مش ممكن']];
  function EraseRun({ ar, k, tabs }) {
    const [name, hit, how, howAr] = ER[k], n = seq(NB).filter(hit).length;
    const steps = [
      { en: `A small chip of ours: ${NB} bytes in 4 blocks. We want to change <b>byte ${TG}</b>.`, ar: `ده chip صغير من عندنا: ${NB} byte في 4 blocks. وعايزين نغير <b>الـ byte رقم ${TG}</b>.` },
      { en: `Erasure of ${name}: <b>${how}</b>. ${n ? n + (n > 1 ? ' bytes go.' : ' byte is touched.') : 'The old contents stay.'}`, ar: `المسح هنا <b>${howAr}</b>. ${n ? 'عدد الـ bytes اللي اتمسحت: ' + n + '.' : 'المحتوى القديم فاضل زي ما هو.'}` },
      n ? { en: `The new value is written <b>electrically</b>.${k === 0 ? ' EEPROM can do this at any time without erasing prior contents.' : ' The other ' + (n - 1) + ' erased bytes are empty now.'}`, ar: `القيمة الجديدة بتتكتب <b>بالكهربا</b>.${k === 0 ? ' والـ EEPROM بيعمل ده في أي وقت من غير ما يمسح القديم.' : ' وباقي اللي اتمسح (' + (n - 1) + ') بقى فاضي.'}` }
        : { en: 'ROM is written by <b>masks</b> in the factory; PROM electrically, but only <b>once</b>. No second try.', ar: 'الـ ROM بيتكتب بالـ <b>masks</b> في المصنع، والـ PROM بالكهربا بس <b>مرة واحدة</b>. مفيش فرصة تانية.' }];
    const [i, ctl] = useSteps(3, 4600);
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>${tabs}
      <${G} c="1fr 1fr" gap="6px">${seq(4).map(b => html`<div key=${b} className="acv5-blk"><p className="acv5-lb" style=${{ marginBottom: '3px' }}>block ${b}</p><${G} c="repeat(4, minmax(0,1fr))" gap="2px">${seq(4).map(q => { const j = b * 4 + q, e = i > 0 && hit(j), nw = i === 2 && n && j === TG; return html`<${C} key=${q} s=${nw ? 'ok' : e ? 'bad' : j === TG ? (n || i === 0 ? 'on' : 'bad') : ''}>${nw ? 'new' : e ? '·' : j}</${C}>`; })}</${G}></div>`)}</${G}>
      <${Say} s=${i === 0 ? '' : !n ? 'bad' : i === 2 ? 'ok' : 'bad'}>${i === 0 ? 'change byte ' + TG : n ? (i === 1 ? `erased: ${n} of ${NB} bytes` : 'written') : 'cannot be changed'}</${Say}></${Fg}>`;
  }
  function Erase({ ar }) {
    const [k, setK] = useState(0);
    return html`<${EraseRun} key=${k} ar=${ar} k=${k} tabs=${html`<${Tabs} cols=${2} items=${ER.map(x => x[0])} v=${k} set=${setK} />`} />`;
  }

  /* ── section 10: eight consecutive words in K banks ── */
  const WN = 8, KS = [1, 2, 4];
  function BankRun({ ar, K, tabs }) {
    const R = WN / K;
    const steps = [{ en: `Words 0 to 7. Word n goes to <b>bank n mod ${K}</b>.`, ar: `عندنا words من 0 لـ 7. كل word رقم n مكانها <b>${ld('bank n mod ' + K)}</b>.` }].concat(seq(R).map(r => ({
      en: `Round ${r + 1}: ${K > 1 ? K + ' banks work at the same time' : 'one bank, one word'}.${r === R - 1 ? ` All ${WN} words in <b>${R} rounds</b>: rate × ${K}.` : ''}`,
      ar: `الدورة رقم ${r + 1}: ${K > 1 ? K + ' banks شغالين في نفس الوقت' : 'فيه bank واحد وبيجيب word واحدة'}.${r === R - 1 ? ` خلصنا الـ ${WN} في <b>${R} دورات</b>، والسرعة مضروبة في ${K}.` : ''}` })));
    const [i, ctl] = useSteps(steps.length, K === 1 ? 1500 : 3200);
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>${tabs}
      <${G} c=${`repeat(${K}, minmax(0,1fr))`} gap="6px">${seq(K).map(b => html`<div key=${b} className="acv5-blk"><p className="acv5-lb" style=${{ marginBottom: '4px' }}>bank ${b}</p><${G} c=${K === 1 ? 'repeat(4, minmax(0,1fr))' : K === 2 ? '1fr 1fr' : '1fr'}>${seq(WN).filter(w => w % K === b).map((w, r) => html`<${C} key=${w} s=${r === i - 1 ? 'on' : r < i - 1 ? 'ok' : ''}>${K === 4 ? 'w' + w : 'word ' + w}</${C}>`)}</${G}></div>`)}</${G}>
      <${Say} s=${i === R ? 'ok' : ''}>${Math.min(WN, i * K)} of ${WN} words after ${i} ${i === 1 ? 'round' : 'rounds'}</${Say}></${Fg}>`;
  }
  function Banks({ ar }) {
    const [k, setK] = useState(2);
    return html`<${BankRun} key=${k} ar=${ar} K=${KS[k]} tabs=${html`<${Tabs} items=${KS.map(x => x + (x > 1 ? ' banks' : ' bank'))} v=${k} set=${setK} />`} />`;
  }

  /* ── section 11: soft error or hard failure? Write again and look ── */
  const W0 = [1, 0, 1, 1], BADB = 2;
  function ErrRun({ ar, k, tabs }) {
    const hard = k === 1, flip = W0.map((b, j) => j === BADB ? 0 : b), rows = [W0, flip, hard ? flip : W0];
    const steps = hard ? [
      { en: 'Our example: we wrote 1011.', ar: 'مثال من عندنا: كتبنا <bdi dir="ltr">1011</bdi>.' },
      { en: 'A <b>permanent physical defect</b>: this cell is <b>stuck at 0</b>. (Others switch erratically between 0 and 1.)', ar: '<b>عيب مادي دايم</b>: الخلية دي <b>لزقت على 0</b>. وفيه خلايا بتتقلب عشوائي بين 0 و 1.' },
      { en: 'Write 1011 again: still wrong. The hardware is broken. That is a <b>hard failure</b>.', ar: 'كتبنا <bdi dir="ltr">1011</bdi> تاني ولسه غلط. الهاردوير نفسه عطلان، وده <b>hard failure</b>.' }] : [
      { en: 'Our example: we wrote 1011.', ar: 'مثال من عندنا: كتبنا <bdi dir="ltr">1011</bdi>.' },
      { en: 'A <b>random, nondestructive event</b>, for example from a power supply problem: one bit flips.', ar: '<b>حدث عشوائي مش بيتلف حاجة</b>، مثلا مشكلة في الـ power supply: فيه bit اتقلبت.' },
      { en: 'Write 1011 again: correct. The cell still works; only the data had changed. That is a <b>soft error</b>.', ar: 'كتبنا <bdi dir="ltr">1011</bdi> تاني وبقت صح. الخلية سليمة، والبيانات بس اللي اتغيرت. ده <b>soft error</b>.' }];
    const [i, ctl] = useSteps(3, 4600), r = rows[i], ok = r.join('') === W0.join('');
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>${tabs}
      <p className="acv5-lb" style=${{ marginBottom: '4px' }}>written: ${W0.join(' ')}</p>
      <${G} c="repeat(4, minmax(0,1fr))" gap="6px">${r.map((b, j) => html`<div key=${j} className=${'acv5-c' + (b !== W0[j] ? ' acv5-bad' : i === 2 ? ' acv5-ok' : '')} style=${{ minHeight: '52px', fontSize: '1.25rem' }}>${b}</div>`)}</${G}>
      <${Say} s=${ok ? (i === 2 ? 'ok' : '') : 'bad'}>${['stored correctly', hard ? 'stuck at 0' : 'one bit flipped', hard ? 'written again: still wrong' : 'written again: correct'][i]}</${Say}></${Fg}>`;
  }
  function Errors({ ar }) {
    const [k, setK] = useState(0);
    return html`<${ErrRun} key=${k} ar=${ar} k=${k} tabs=${html`<${Tabs} items=${['Soft error', 'Hard failure']} v=${k} set=${setK} />`} />`;
  }

  /* ── section 13: once per clock against twice per clock ── */
  function Ddr({ ar }) {
    const N = 4, MHZ = 100, BITS = 64, X0 = 12, P = 70;   // our clock and width, as in the notes
    const steps = [{ en: 'One clock, two memories. The arrows mark the <b>rising</b> edges.', ar: 'عندنا clock واحد وذاكرتين. والأسهم على الـ <b>rising edges</b>.' }].concat(seq(N).map(c => ({
      en: `Clock ${c + 1}: SDRAM has sent <b>${c + 1}</b>, DDR <b>${2 * (c + 1)}</b> (rising and falling edge).${c === N - 1 ? ` At ${MHZ} MHz and ${BITS} bits: ${MHZ * BITS} against <b>${MHZ * 2 * BITS} Mbit/s</b>.` : ''}`,
      ar: `الـ clock رقم ${c + 1}: الـ SDRAM بعتت <b>${c + 1}</b>، والـ DDR بعتت <b>${2 * (c + 1)}</b> عشان بتستخدم الـ rising والـ falling edge.${c === N - 1 ? ` مع ${ld(MHZ + ' MHz')} و ${BITS} bit: ${ld(MHZ * BITS)} قصاد <b>${ld(MHZ * 2 * BITS + ' Mbit/s')}</b>.` : ''}` })));
    const [i, ctl] = useSteps(N + 1, 3200);
    let d = `M${X0 - 8} 50`; seq(N).forEach(c => { const x = X0 + c * P; d += ` H${x} V18 H${x + P / 2} V50`; }); d += ` H${X0 + N * P}`;
    const Dot = ({ x, y, t }) => html`<g><rect x=${x - 13} y=${y} width="26" height="24" rx="5" fill="var(--fig-s)" /><text x=${x} y=${y + 17} textAnchor="middle" style=${{ fill: '#fff' }}>${t}</text></g>`;
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>
      <svg className="acv5-svg" viewBox="-6 0 310 176" role="img" aria-label="Clock, SDRAM transfers and DDR transfers">
        ${i > 0 && html`<rect x=${X0 + (i - 1) * P - 2} y="6" width=${P} height="164" fill="var(--fig-k)" opacity=".13" />`}
        <path d=${d} fill="none" stroke="var(--graphite)" strokeWidth="2.5" />${seq(N).map(c => html`<path key=${c} d=${`M${X0 + c * P - 5} 37 L${X0 + c * P} 29 L${X0 + c * P + 5} 37`} fill="none" stroke="var(--fig-k)" strokeWidth="2.5" />`)}
        <text x="0" y="76">SDRAM: rising edge only</text>${seq(N).filter(c => c < i).map(c => html`<${Dot} key=${c} x=${X0 + c * P + 6} y=${84} t=${c + 1} />`)}
        <text x="0" y="132">DDR: rising and falling edge</text>${seq(2 * N).filter(c => c < 2 * i).map(c => html`<${Dot} key=${c} x=${X0 + c * P / 2 + 6} y=${140} t=${c + 1} />`)}
      </svg>
      <${Say} s=${i === N ? 'ok' : ''}>${i === N ? `${MHZ * BITS} against ${MHZ * 2 * BITS} Mbit/s` : `SDRAM ${i} transfers, DDR ${2 * i}`}</${Say}></${Fg}>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'ac-5-capacity': Capacity, 'ac-5-access': Access, 'ac-5-cycle': Cycle, 'ac-5-dram-cell': DramCell, 'ac-5-leak': LeakRace, 'ac-5-erase': Erase, 'ac-5-banks': Banks, 'ac-5-errors': Errors, 'ac-5-ddr': Ddr });
})();

/* ── part L6 ── */
// Computer Architecture visuals, Lecture 6 (cache memory): words and blocks, the read flowchart, where a block may go (direct, then all three mappings), the address splitter,
// the tag lookup in the lecture's own cache, the field size calculator, the hit and miss simulator (LRU / FIFO), write through against write back.
// Every tag, line, set, hit and miss is computed here from the address or the block number. The 2-way tags are the computed ones (five labels on the slide are wrong).
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar } = window.FIGKIT;
  const CSS = `
.acv6-w{ max-width:400px; margin:0 auto; direction:ltr; color:var(--ink); font-family:var(--body); }
.acv6-ch{ display:grid; gap:5px; margin:0 0 9px; }
.acv6-ch button, .acv6-act button{ min-width:0; min-height:34px; padding:3px 2px; font:700 .8rem/1.1 var(--body); border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.acv6-ch button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.acv6-ch button:disabled, .acv6-act button:disabled{ opacity:.45; cursor:default; }
.acv6-ch.acv6-mono button{ font-family:var(--mono); font-weight:600; font-size:.78rem; }
.acv6-act{ display:flex; gap:6px; margin-top:9px; } .acv6-act button{ flex:1 1 0; }
.acv6-lb{ margin:0 0 4px; font:700 .78rem/1.25 var(--body); color:var(--graphite); }
.acv6-g{ display:grid; gap:3px; margin:0 0 9px; }
.acv6-c{ min-width:0; min-height:25px; padding:0; display:grid; place-items:center; font:600 .78rem/1 var(--mono); border:1.5px solid var(--line); border-radius:5px; background:var(--paper); color:var(--ink); }
button.acv6-c{ cursor:pointer; }
.acv6-c.acv6-soft{ background:color-mix(in srgb, var(--fig-k) 20%, var(--paper)); border-color:var(--fig-k); }
.acv6-c.acv6-hot{ background:var(--fig-s); border-color:transparent; color:#fff; }
.acv6-c.acv6-ok{ border-color:var(--ok); box-shadow:inset 0 0 0 1px var(--ok); }
.acv6-c.acv6-hd{ border-color:transparent; background:none; color:var(--graphite); font-family:var(--body); font-size:.74rem; min-height:17px; }
.acv6-c.acv6-gone{ opacity:.35; }
.acv6-in{ min-width:0; width:100%; box-sizing:border-box; height:36px; padding:0 8px; font:600 1rem/1 var(--mono); border:1.5px solid var(--line); border-radius:8px; background:var(--paper); color:var(--ink); }
.acv6-bits{ display:flex; justify-content:space-between; margin:0 0 9px; }
.acv6-bits span{ display:flex; } .acv6-bits i{ font:700 12px/22px var(--mono); font-style:normal; width:10px; text-align:center; }
.acv6-t{ background:var(--fig-s); color:#fff; } .acv6-x{ background:color-mix(in srgb, var(--fig-k) 30%, var(--paper)); color:var(--ink); } .acv6-o{ background:color-mix(in srgb, var(--ok) 28%, var(--paper)); color:var(--ink); }
.acv6-f{ display:grid; grid-template-columns:78px minmax(0,1fr) auto; gap:8px; align-items:center; min-height:32px; border-bottom:1px solid var(--line); font:600 .78rem/1.2 var(--mono); }
.acv6-f > span:first-child{ font:700 .78rem/1.2 var(--body); border-radius:5px; padding:4px 5px; } .acv6-f b{ font-size:1rem; }
.acv6-tb{ display:grid; border:1.5px solid var(--line); border-radius:8px; overflow:hidden; background:var(--paper); }
.acv6-tb > div{ display:grid; align-items:center; min-height:25px; padding:0 6px; gap:5px; font:600 12px/1.15 var(--mono); border-top:1px solid var(--line); }
.acv6-tb > div:first-child{ border-top:0; font-family:var(--body); font-weight:700; color:var(--graphite); }
.acv6-tb > div.acv6-row{ background:color-mix(in srgb, var(--fig-k) 18%, var(--paper)); }
.acv6-eq{ color:var(--ok); font-weight:800; } .acv6-ne{ color:var(--pen); font-weight:800; }
.acv6-bar{ display:flex; height:38px; margin:0 0 8px; border-radius:8px; overflow:hidden; border:1.5px solid var(--line); }
.acv6-bar span{ display:grid; place-items:center; min-width:46px; font:700 .78rem/1.1 var(--body); text-align:center; }
.acv6-rg{ display:grid; grid-template-columns:62px minmax(0,1fr) 74px; gap:8px; align-items:center; min-height:31px; font:600 .82rem/1.2 var(--body); } .acv6-rg input{ width:100%; margin:0; min-height:28px; accent-color:var(--fig-s); } .acv6-rg b{ text-align:right; }
.acv6-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; } .acv6-two > div{ min-width:0; border:1.5px solid var(--line); border-radius:9px; background:var(--paper); padding:8px; }
.acv6-kv{ display:flex; justify-content:space-between; align-items:center; gap:4px; min-height:28px; font:600 .8rem/1.15 var(--body); border-top:1px solid var(--line); } .acv6-kv b{ font:700 .92rem/1 var(--mono); }
.acv6-b{ fill:var(--paper); stroke:var(--line); stroke-width:1.6; } .acv6-b.acv6-on{ fill:color-mix(in srgb, var(--fig-k) 26%, var(--paper)); stroke:var(--fig-k); stroke-width:2.4; }
.acv6-l{ fill:none; stroke:var(--graphite); stroke-width:1.6; } .acv6-l.acv6-on{ stroke:var(--fig-k); stroke-width:3; }
`;
  if (!document.getElementById('acv6-css')) { const s = document.createElement('style'); s.id = 'acv6-css'; s.textContent = CSS; document.head.appendChild(s); }

  /* ── the arithmetic ── */
  const bin = (n, w) => w <= 0 ? '' : n.toString(2).padStart(w, '0');
  const nib = b => { const o = []; for (let e = b.length; e > 0; e -= 4) o.unshift(b.slice(Math.max(0, e - 4), e)); return o; };   // groups of 4 from the right end
  const hex = b => nib(b).map(g => parseInt(g, 2).toString(16).toUpperCase()).join('');
  // cut an address of `len` bits: w word bits on the right, then x index bits, the rest is the tag
  const cut = (a, len, x, w) => { const b = bin(a, len), t = len - x - w, p = { t: b.slice(0, t), x: b.slice(t, t + x), w: b.slice(t + x) }; return { b, bits: p, tag: hex(p.t), idx: hex(p.x), word: hex(p.w) }; };
  // m slots, k lines a set (k = 1 direct, k = m associative); the first empty line is used, then the policy chooses
  const run = (seq, m, k, fifo) => { const n = m / k, slot = Array(m).fill(null), born = Array(m).fill(-1), used = Array(m).fill(-1);
    return seq.map((b, t) => { const s = b % n, L = Array.from({ length: k }, (_, j) => s * k + j); let at = L.find(j => slot[j] === b), hit = at !== undefined, out = null;
      if (!hit) { at = L.find(j => slot[j] === null); if (at === undefined) { const c = fifo ? born : used; at = L.reduce((p, q) => c[q] < c[p] ? q : p); out = slot[at]; } slot[at] = b; born[at] = t; }
      used[at] = t; return { b, s, hit, at, out, slots: slot.slice() }; }); };

  const D = s => `<bdi dir="ltr">${s}</bdi>`;
  const Chips = ({ items, on, pick, cols, mono, off }) => html`<div className=${'acv6-ch' + (mono ? ' acv6-mono' : '')} style=${{ gridTemplateColumns: `repeat(${cols || items.length}, minmax(0,1fr))` }}>${items.map((s, j) => html`<button key=${s} disabled=${!!(off && off(j))} aria-pressed=${String(on === j)} onClick=${() => pick(j)}>${s}</button>`)}</div>`;
  const Frame = ({ children, en, a, ar, bar }) => html`<figure className="fig"><div className="fig-stage"><div className="acv6-w">${children}</div></div><${Cap} en=${en} ar=${a} showAr=${ar} />${bar}</figure>`;
  const cols = c => ({ gridTemplateColumns: c });

  /* ── section 1: the CPU takes a word, the cache takes the whole block. 32 words, blocks of 4, 4 lines ── */
  function Move({ ar }) {
    const [lines, setLines] = useState([null, null, null, null]), [next, setNext] = useState(0), [last, setLast] = useState(null), K = 4;
    const ask = w => { const b = Math.floor(w / K), at = lines.indexOf(b); if (at >= 0) { setLast({ w, b, at, hit: true }); return; } const q = lines.slice(), out = q[next]; q[next] = b; setLines(q); setLast({ w, b, at: next, hit: false, out }); setNext((next + 1) % 4); };
    const l = last, en = !l ? 'Main memory has 32 words in 8 blocks of K = 4. <b>Tap any word</b>: the CPU asks for it.' : l.hit ? `Word ${l.w}: tag ${l.b} is in line ${l.at}. <b>Hit</b>: only the word travels, fast.` : `Word ${l.w} was not there: <b>miss</b>. The <b>whole block ${l.b}</b> went to line ${l.at}${l.out !== null ? ` in place of block ${l.out}` : ''}, and its tag says which block it is.`;
    const a = !l ? `الـ main memory فيها 32 word في 8 blocks، كل block فيه 4. <b>دوس على أي word</b> كأن الـ CPU طلبها.` : l.hit ? `الـ word رقم ${l.w}: الـ tag ${l.b} موجود في line ${l.at}. ده <b>hit</b>، والـ word بس اللي بتتنقل بسرعة.` : `الـ word رقم ${l.w} مش موجودة: <b>miss</b>. جبنا <b>الـ block رقم ${l.b} كله</b> في line ${l.at}${l.out !== null ? ` مكان block ${l.out}` : ''}، والـ tag بيقول ده أنهي block.`;
    return html`<${Frame} ar=${ar} en=${en} a=${a}>
      <p className="acv6-lb">Main memory: one column = one block</p>
      <div className="acv6-g" style=${cols('repeat(8, minmax(0,1fr))')}>${Array.from({ length: 8 }, (_, b) => html`<span key=${'h' + b} className="acv6-c acv6-hd">B${b}</span>`)}
        ${Array.from({ length: 32 }, (_, i) => { const w = (i % 8) * K + Math.floor(i / 8), b = i % 8; return html`<button key=${w} aria-label=${'Read word ' + w} className=${'acv6-c' + (l && l.w === w ? ' acv6-hot' : lines.includes(b) ? ' acv6-soft' : '')} onClick=${() => ask(w)}>${w}</button>`; })}</div>
      <p className="acv6-lb">Cache: 4 lines, each one block and its tag</p>
      <div className="acv6-g" style=${Object.assign({ margin: 0 }, cols('52px 40px repeat(4, minmax(0,1fr))'))}><span className="acv6-c acv6-hd">Line</span><span className="acv6-c acv6-hd">Tag</span><span className="acv6-c acv6-hd" style=${{ gridColumn: 'span 4' }}>Block (4 words)</span>
        ${lines.flatMap((b, j) => [html`<span key=${'n' + j} className="acv6-c acv6-hd">${j}</span>`, html`<span key=${'t' + j} className=${'acv6-c' + (l && l.at === j ? ' acv6-soft' : '')}>${b === null ? '' : b}</span>`, ...[0, 1, 2, 3].map(q => html`<span key=${j + '-' + q} className=${'acv6-c' + (b !== null && l && l.w === b * K + q ? ' acv6-hot' : '')}>${b === null ? '' : b * K + q}</span>`)])}</div>
    </${Frame}>`;
  }

  /* ── section 2: the read flowchart, one path at a time ── */
  const RH = [['Receive the address <b>RA</b> from the CPU.', 'نستلم العنوان <b>RA</b> من الـ CPU.'], ['Check the cache: is the block containing RA here?', 'ندور في الـ cache: الـ block اللي فيه RA موجود؟']];
  const RP = [
    [...RH, ['<b>Yes: a hit.</b> Fetch the RA word and deliver it to the CPU.', '<b>أيوه: hit.</b> هات الـ word وسلمها للـ CPU.'], ['DONE. Main memory was not touched.', 'خلصنا: DONE، ومن غير ما نروح للـ main memory.']],
    [...RH, ['<b>No: a miss.</b> Access main memory for the block containing RA.', '<b>لأ: miss.</b> نروح للـ main memory نجيب الـ block اللي فيه RA.'], ['Allocate a cache line for the main memory block.', 'نخصص line في الـ cache للـ block ده.'], ['These two boxes occur <b>in parallel</b>: load the block into the line, and deliver the RA word.', 'الخطوتين دول <b>مع بعض</b>: نحمل الـ block في الـ line، ونسلم الـ word للـ CPU.'], ['DONE. Both branches end here: do not forget it in the drawing.', 'خلصنا: DONE. الفرعين بينتهوا هنا، متنساهاش في الرسمة.']]];
  function Read({ ar }) {
    const [miss, setMiss] = useState(1), P = RP[miss], steps = P.map(x => ({ en: x[0], ar: x[1] })), [j, ctl] = useSteps(steps.length, 2200), i = Math.min(j, steps.length - 1), end = i === steps.length - 1;
    const Bx = (x, y, w, h, on, ...t) => html`<g><rect x=${x} y=${y} width=${w} height=${h} rx="5" className=${'acv6-b' + (on ? ' acv6-on' : '')} />${t.map((s, q) => html`<text key=${q} x=${x + w / 2} y=${y + h / 2 + 5 + (q - (t.length - 1) / 2) * 15} textAnchor="middle" fontSize="14">${s}</text>`)}</g>`;
    const Ln = (d, on) => html`<path d=${d} className=${'acv6-l' + (on ? ' acv6-on' : '')} />`, H = !miss, M = !!miss;
    return html`<${Frame} ar=${ar} en=${steps[i].en} a=${steps[i].ar} bar=${html`<${Bar} steps=${steps} i=${i} ctl=${ctl} />`}>
      <${Chips} items=${['Hit', 'Miss']} on=${miss} pick=${q => { setMiss(q); ctl.replay(); }} />
      <svg viewBox="0 0 302 272" role="img" aria-label="Cache read operation flowchart" style=${{ maxWidth: '360px' }}>
        ${Ln('M151 14V20M151 42V50', true)}${Ln('M56 74V100', H && i >= 2)}${Ln('M210 74V100', M && i >= 2)}${Ln('M210 136V146', M && i >= 3)}${Ln('M160 182V194M254 182V194', M && i >= 4)}
        ${Ln('M56 152V260H124', H && end)}${Ln('M160 230V248M254 230V260H178', M && end)}
        <text x="151" y="12" textAnchor="middle" fontSize="14" fontWeight="700">START</text>
        ${Bx(40, 20, 222, 22, i === 0, 'Receive address RA from CPU')}${Bx(24, 50, 254, 24, i === 1, 'Is block containing RA in cache?')}
        <text x="64" y="92" fontSize="14" fontWeight="700">Yes</text><text x="218" y="92" fontSize="14" fontWeight="700">No</text>
        ${Bx(2, 100, 108, 52, H && i === 2, 'Fetch RA word', 'and deliver', 'to CPU')}${Bx(120, 100, 180, 36, M && i === 2, 'Access main memory for', 'block containing RA')}${Bx(120, 146, 180, 36, M && i === 3, 'Allocate cache line for', 'main memory block')}
        ${Bx(120, 194, 84, 36, M && i === 4, 'Load block', 'into line')}${Bx(210, 194, 90, 36, M && i === 4, 'Deliver RA', 'word to CPU')}${Bx(124, 248, 54, 23, end, 'DONE')}
      </svg></${Frame}>`;
  }

  /* ── sections 4 and 9: 32 memory blocks, 8 slots. Where may block j go? ── */
  const SL = 8, WAY = [['Direct', 1], ['2-way', 2], ['Associative', SL]];
  function Memory({ j, set, n }) { return html`<div className="acv6-g" style=${cols('repeat(8, minmax(0,1fr))')}>${Array.from({ length: 32 }, (_, b) => html`<button key=${b} aria-label=${'Block ' + b} aria-pressed=${String(b === j)} className=${'acv6-c' + (b === j ? ' acv6-hot' : b % n === j % n ? ' acv6-soft' : '')} onClick=${() => set(b)}>${b}</button>`)}</div>`; }
  const Slots = ({ j, k }) => { const n = SL / k, s = j % n; return html`<div className="acv6-g" style=${Object.assign({ marginBottom: '7px' }, cols('repeat(8, minmax(0,1fr))'))}>${Array.from({ length: SL }, (_, q) => html`<span key=${q} className=${'acv6-c' + (Math.floor(q / k) === s ? ' acv6-hot' : '')} style=${k > 1 && k < SL && q % k === k - 1 && q < SL - 1 ? { marginRight: '4px' } : null}>${q}</span>`)}</div>`; };
  function Direct({ ar }) {
    const [j, setJ] = useState(19), i = j % SL, same = [0, 1, 2, 3].map(q => q * SL + i);
    return html`<${Frame} ar=${ar} en=${`i = j mod m: <b>${j} mod 8 = ${i}</b>, because ${j} = ${Math.floor(j / SL)} × 8 + ${i}. Blocks ${same.join(', ')} share line ${i}: only one of them can be there at a time.`} a=${`الباقي هو رقم الـ line: ${D(`<b>${j} mod 8 = ${i}</b>`)}. والـ blocks رقم ${D(same.join(', '))} كلهم على line ${i}، وواحد بس فيهم يقعد في المرة.`}>
      <p className="acv6-lb">Main memory blocks (tap one)</p><${Memory} j=${j} set=${setJ} n=${SL} />
      <p className="acv6-lb">Cache, m = 8 lines</p><${Slots} j=${j} k=${1} /></${Frame}>`;
  }
  function Where({ ar }) {
    const [j, setJ] = useState(19), [w, setW] = useState(1), k = WAY[w][1], n = SL / k, s = j % n, share = 32 / n;
    const en = [`Direct: ${j} mod 8 = <b>line ${s}</b>. One place only.`, `2-way: 8 / 2 = 4 sets. ${j} mod 4 = <b>set ${s}</b>, so slot ${s * 2} or ${s * 2 + 1}.`, `Associative: <b>any of the 8 slots</b>. One set holds them all.`][w] + ` ${share} of the 32 blocks compete for ${k === 1 ? 'this line' : 'these ' + k + ' slots'}.`;
    const a = [`في الـ direct: ${D(`${j} mod 8 = <b>${s}</b>`)} يعني مكان واحد بس.`, `في الـ 2-way: عندنا 4 sets، و ${D(`${j} mod 4 = <b>${s}</b>`)} يعني slot ${s * 2} أو ${s * 2 + 1}.`, 'في الـ associative: <b>أي slot من التمانية</b>، كأنهم set واحدة.'][w] + ` فيه ${share} من الـ 32 block بيتنافسوا على ${k === 1 ? 'الـ line ده' : 'الأماكن دي'}.`;
    return html`<${Frame} ar=${ar} en=${en} a=${a}><${Chips} items=${WAY.map(x => x[0])} on=${w} pick=${setW} />
      <p className="acv6-lb">Main memory blocks (tap one)</p><${Memory} j=${j} set=${setJ} n=${n} />
      ${WAY.map((x, q) => html`<div key=${q} style=${{ opacity: q === w ? 1 : .5 }}><p className="acv6-lb">${x[0]}: ${['line = j mod 8', 'set = j mod 4', 'any slot'][q]}</p><${Slots} j=${j} k=${x[1]} /></div>`)}</${Frame}>`;
  }

  /* ── section 6: the address splitter. The lecture system: 24-bit address, 4-byte blocks, 16 K lines ── */
  const SYS = [['Direct', 14, 'Line'], ['2-way', 13, 'Set'], ['Associative', 0, '']], EX = ['16339C', '2AEF38', 'FFFFFC', '3D6B54'];
  function Split({ ar }) {
    const [m, setM] = useState(0), [txt, setTxt] = useState('16339C'), ok = /^[0-9a-f]{1,6}$/i.test(txt), c = cut(ok ? parseInt(txt, 16) : 0, 24, SYS[m][1], 2), nm = SYS[m][2], T = c.bits.t.length;
    const kind = q => q < T ? 'acv6-t' : q < 22 ? 'acv6-x' : 'acv6-o';
    const F = [['Tag', c.bits.t, c.tag, 'acv6-t'], ...(nm ? [[nm, c.bits.x, c.idx, 'acv6-x']] : []), ['Word', c.bits.w, c.word, 'acv6-o']];
    const en = !ok ? 'Type up to 6 hex digits: 0 to 9 and A to F.' : `Cut 2 bits from the right (word)${nm ? `, then ${SYS[m][1]} (${nm.toLowerCase()})` : ''}; the ${T} left are the tag. In each part <b>group by 4 from its own right end</b>, then write the hex.`;
    const a = !ok ? 'اكتب لحد 6 أرقام hex: من 0 لـ 9 ومن A لـ F.' : `اقطع 2 bits من اليمين للـ word${nm ? `، وبعدهم ${SYS[m][1]} للـ ${nm.toLowerCase()}` : ''}، والـ ${T} اللي فاضلين هم الـ tag. وفي كل جزء <b>اجمع كل 4 من يمينه هو</b> وبعدين حوّل لـ hex.`;
    return html`<${Frame} ar=${ar} en=${en} a=${a}><${Chips} items=${SYS.map(x => x[0])} on=${m} pick=${setM} />
      <input className="acv6-in" value=${txt} maxLength="6" spellCheck="false" autoCapitalize="characters" aria-label="Address in hex" onInput=${e => setTxt(e.target.value.trim())} onChange=${() => {}} style=${{ marginBottom: '6px' }} />
      <${Chips} mono=${true} items=${EX} on=${EX.indexOf(txt.toUpperCase())} pick=${q => setTxt(EX[q])} />
      <div className="acv6-bits" aria-label=${'Binary ' + c.b}>${nib(c.b).map((g, q) => html`<span key=${q}>${[...g].map((x, r) => html`<i key=${r} className=${kind(q * 4 + r)}>${x}</i>`)}</span>`)}</div>
      ${F.map(f => html`<div key=${f[0]} className="acv6-f"><span className=${f[3]}>${f[0]}: ${f[1].length}</span><span>${nib(f[1]).join(' ')}</span><b>${f[2]}</b></div>`)}
    </${Frame}>`;
  }

  /* ── section 10: look an address up in the lecture's cache. The contents are the slides' figures ── */
  const DATA = { '000000': '13579246', '160000': '77777777', '160004': '11235813', '16339C': 'FEDCBA98', '16FFFC': '12345678', 'FFFFF8': '11223344', 'FFFFFC': '24682468', 'FFFFF4': '33333333' };
  const IN = [['000000', '160004', '16339C', 'FFFFF8', '16FFFC'], ['000000', '160000', '160004', '16339C', 'FFFFF8', '16FFFC', 'FFFFFC'], [['0000', 'FFFFF8'], ['0001', '16339C'], ['3FFD', 'FFFFF4'], ['3FFE', '000000'], ['3FFF', 'FFFFFC']]];
  const ASK = [['000000', '160000', '160004', '16339C', 'FFFFF8', '16FFFC', 'FFFFFC'], ['000000', '160000', '008000', '160004', '16339C', 'FFFFF8', '16FFFC', 'FFFFFC'], ['16339C', '000000', 'FFFFF4', 'FFFFFC', 'FFFFF8', '160000']];
  const c24 = (h, x) => cut(parseInt(h, 16), 24, x, 2);
  function Look({ ar }) {
    const [m, setM] = useState(1), [q, setQ] = useState(1), x = SYS[m][1], ad = ASK[m][Math.min(q, ASK[m].length - 1)], c = c24(ad, x);
    let rows; if (m === 2) rows = IN[2].map(([l, h]) => ({ i: l, L: [{ t: c24(h, 0).tag, d: DATA[h] }] }));
    else { rows = []; IN[m].forEach(h => { const p = c24(h, x), r = rows.find(z => z.i === p.idx), e = { t: p.tag, d: DATA[h] }; if (r) r.L.push(e); else rows.push({ i: p.idx, L: [e] }); }); }
    const cmp = r => m === 2 || r.i === c.idx, hit = rows.some(r => cmp(r) && r.L.some(e => e.t === c.tag)), W = m === 1 ? '40px 62px 62px' : '56px 86px 1fr', nm = SYS[m][2].toLowerCase();
    const en = m === 2 ? `The tag ${c.tag} is compared with the tags of <b>all lines</b>. ` + (hit ? '<b>Hit</b>: the word field picks the word.' : 'No line shown has it: <b>a miss</b>, the block comes from main memory.')
      : `${SYS[m][2]} ${c.idx} is selected and ${m ? 'its 2 tags are' : 'its one tag is'} compared with ${c.tag}. ` + (hit ? '<b>Match: hit.</b>' : '<b>No match: miss</b>, the full address goes to main memory.');
    const a = m === 2 ? `الـ tag ${D(c.tag)} بيتقارن مع tags <b>كل الـ lines</b>. ` + (hit ? '<b>لقيناه: hit</b>، والـ word field يختار الـ word.' : 'مفيش line من اللي ظاهرين فيه الـ tag ده: <b>miss</b>، ونجيب الـ block من الـ main memory.')
      : `الـ ${nm} رقم ${D(c.idx)} هو اللي اتاختار، و${m ? 'الـ 2 tags بتوعه اتقارنوا' : 'الـ tag بتاعه اتقارن'} مع ${D(c.tag)}. ` + (hit ? '<b>زي بعض: hit.</b>' : '<b>مش زي بعض: miss</b>، والعنوان كله يروح للـ main memory.');
    const cell = (r, e) => { const on = cmp(r); return html`<span>${e ? html`${e.t}${on ? html`<b className=${e.t === c.tag ? 'acv6-eq' : 'acv6-ne'}> ${e.t === c.tag ? '=' : '≠'}</b>` : ''}` : ''}</span>`; };
    return html`<${Frame} ar=${ar} en=${en} a=${a}><${Chips} items=${SYS.map(z => z[0])} on=${m} pick=${z => { setM(z); setQ(1); }} />
      <${Chips} mono=${true} cols=${4} items=${ASK[m]} on=${ASK[m].indexOf(ad)} pick=${setQ} />
      <div className="acv6-bar"><span className="acv6-t" style=${{ flex: 3 }}>Tag ${c.tag}</span>${nm && html`<span className="acv6-x" style=${{ flex: 3 }}>${SYS[m][2]} ${c.idx}</span>`}<span className="acv6-o" style=${{ flex: 1 }}>W ${c.word}</span></div>
      <div className="acv6-tb"><div style=${cols(W)}>${(m === 1 ? ['Set', 'Tag 1', 'Tag 2'] : ['Line', 'Tag', 'Data']).map(z => html`<span key=${z}>${z}</span>`)}</div>
        ${rows.map(r => html`<div key=${r.i} className=${cmp(r) ? 'acv6-row' : ''} style=${cols(W)}><span>${r.i}</span>${cell(r, r.L[0])}${m === 1 ? cell(r, r.L[1]) : html`<span>${r.L[0].d}</span>`}</div>`)}</div>
    </${Frame}>`;
  }

  /* ── section 11: field sizes for any system ── */
  const lg = Math.log2, sz = e => e >= 30 ? 2 ** (e - 30) + ' GB' : e >= 20 ? 2 ** (e - 20) + ' MB' : e >= 10 ? 2 ** (e - 10) + ' KB' : 2 ** e + ' B', WY = [1, 2, 4, 8, 0];
  function Size({ ar }) {
    const [v, setV] = useState([20, 14, 4, 0]), [M, C, B, y] = v, ln = C - B, k = WY[y] || 2 ** ln, x = ln - lg(k), t = M - x - B, dir = k === 1, ass = !WY[y], nm = dir ? 'Line' : 'Set';
    const R = [['Memory', 20, 32, sz(M)], ['Cache', 10, 19, sz(C)], ['Block', 2, 6, sz(B)], ['Mapping', 0, 4, ass ? 'associative' : dir ? 'direct' : k + '-way']];
    const n = 2 ** x, idx = ass ? '' : dir ? `, line = ${x}` : `; ${2 ** ln} / ${k} = ${n} sets, set = ${x}`;
    return html`<${Frame} ar=${ar} en=${`Address = ${M} bits. Word = log<sub>2</sub> ${2 ** B} = ${B}. Lines = ${sz(C)} / ${sz(B)} = ${2 ** ln}${idx}. Tag = ${M} − ${ass ? '' : x + ' − '}${B} = <b>${t}</b>.`}
      a=${`العنوان ${M} bit، والـ word ${B}، وعدد الـ lines ${2 ** ln}. ${ass ? 'مفيش جزء للـ line.' : dir ? `يبقى الـ line ${x}.` : `عدد الـ sets ${n} يبقى الـ set ${x}.`} والباقي tag: ${D(`${M} − ${ass ? '' : x + ' − '}${B} = <b>${t}</b>`)}`}>
      <div className="acv6-bar"><span className="acv6-t" style=${{ flex: t }}>Tag ${t}</span>${x > 0 && html`<span className="acv6-x" style=${{ flex: x }}>${nm} ${x}</span>`}<span className="acv6-o" style=${{ flex: B }}>Word ${B}</span></div>
      ${R.map((r, j) => html`<label key=${r[0]} className="acv6-rg"><span>${r[0]}</span><input type="range" min=${r[1]} max=${r[2]} step="1" value=${v[j]} aria-label=${r[0]} aria-valuetext=${r[3]} onInput=${e => setV(v.map((q, z) => z === j ? +e.target.value : q))} onChange=${() => {}} /><b>${r[3]}</b></label>`)}
    </${Frame}>`;
  }

  /* ── section 12: hits and misses, 8 slots, any sequence of up to 8 blocks ── */
  const SEQ = ['3 11 3 11 19 3', '3 7 3 11 3', '4 7 4 12 9 7 12', '2 10 2 18 2 10'];
  function Sim({ ar }) {
    const [txt, setTxt] = useState(SEQ[0]), [w, setW] = useState(1), [fifo, setFifo] = useState(false), seq = (txt.match(/\d+/g) || []).slice(0, 8).map(q => Math.min(+q, 999)), k = WAY[w][1], n = SL / k;
    const T = run(seq, SL, k, fifo), [j, ctl] = useSteps(seq.length + 1, 1500), i = Math.min(j, seq.length), r = i ? T[i - 1] : null, h = T.slice(0, i).filter(q => q.hit).length, again = f => { f(); ctl.replay(); };
    const pl = !r ? '' : k === 1 ? `line ${r.s}` : k === SL ? `slot ${r.at}` : `set ${r.s}, slot ${r.at}`, by = fifo ? 'the oldest to enter' : 'the least recently used';
    const en = !seq.length ? 'Type some block numbers.' : !r ? 'The cache starts empty: 8 slots. Press Next to use the blocks one by one.' : `Block ${r.b}, ${pl}: ` + (r.hit ? '<b>hit</b>.' : `<b>miss</b>${r.out === null ? ', loaded into an empty slot.' : `, it replaces ${r.out}${k > 1 ? ' (' + by + ')' : ''}.`}`) + ` So far <b>${h} hit${h === 1 ? '' : 's'}, ${i - h} miss${i - h === 1 ? '' : 'es'}</b>.`;
    const a = !seq.length ? 'اكتب أرقام blocks.' : !r ? 'الـ cache فاضية في الأول وفيها 8 slots. دوس Next وامشي block block.' : `الـ block رقم ${r.b} في ${D(pl)}: ` + (r.hit ? '<b>hit</b>.' : `<b>miss</b>${r.out === null ? ' ودخل مكان فاضي.' : ` وشال ${r.out}${k > 1 ? (fifo ? ' عشان هو أقدم واحد دخل' : ' عشان هو اللي متستخدمش من زمان') : ''}.`}`) + ` لحد دلوقتي ${D(`<b>${h} H, ${i - h} M</b>`)}.`;
    const G = cols('34px repeat(8, minmax(0,1fr)) 24px'), steps = Array.from({ length: seq.length + 1 });
    return html`<${Frame} ar=${ar} en=${en} a=${a} bar=${html`<${Bar} steps=${steps} i=${i} ctl=${ctl} />`}>
      <div style=${{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) auto', gap: '6px', marginBottom: '8px' }}><input className="acv6-in" value=${txt} aria-label="Block numbers, up to 8" onInput=${e => again(() => setTxt(e.target.value))} onChange=${() => {}} /><button className="fig-btn" onClick=${() => again(() => setTxt(SEQ[(SEQ.indexOf(txt) + 1) % SEQ.length]))}>Example</button></div>
      <div className="acv6-ch" style=${cols('repeat(5, minmax(0,1fr))')}>${['Direct', '2-way', 'Assoc.'].map((s, q) => html`<button key=${s} aria-pressed=${String(w === q)} onClick=${() => again(() => setW(q))}>${s}</button>`)}
        ${['LRU', 'FIFO'].map((s, q) => html`<button key=${s} disabled=${k === 1} aria-pressed=${String(k > 1 && fifo === !!q)} onClick=${() => again(() => setFifo(!!q))}>${s}</button>`)}</div>
      <div className="acv6-g" style=${Object.assign({ marginBottom: 0 }, G)}><span className="acv6-c acv6-hd">${k === 1 ? 'Line' : k === SL ? 'Slot' : 'Set'}</span>${Array.from({ length: SL }, (_, q) => html`<span key=${q} className="acv6-c acv6-hd">${k > 1 && k < SL ? Math.floor(q / k) : q}</span>`)}<span></span>
        ${T.flatMap((s, t) => { const on = t < i; return [html`<span key=${'b' + t} className=${'acv6-c' + (t === i - 1 ? ' acv6-soft' : '')}>${s.b}</span>`, ...s.slots.map((b, q) => html`<span key=${t + '-' + q} className=${'acv6-c' + (on && q === s.at ? (s.hit ? ' acv6-ok' : ' acv6-hot') : on ? '' : ' acv6-gone')}>${on && b !== null ? b : ''}</span>`), html`<b key=${'r' + t} className=${s.hit ? 'acv6-eq' : 'acv6-ne'} style=${{ alignSelf: 'center', textAlign: 'center' }}>${on ? (s.hit ? 'H' : 'M') : ''}</b>`]; })}</div>
    </${Frame}>`;
  }

  /* ── section 13: the same writes under both policies ── */
  function Write({ ar }) {
    const [w, setW] = useState(0), [gone, setGone] = useState(false), back = gone && w > 0 ? 1 : 0;
    const P = [{ t: 'Write through', mem: w, bit: null, n: w }, { t: 'Write back', mem: gone ? w : 0, bit: gone ? null : w > 0 ? 1 : 0, n: back }];
    const cap = gone ? (w ? [`Replacement: write back found update bit = 1, so it wrote the block <b>once</b>. Total: ${w} against 1.`, `وقت الاستبدال: الـ write back لقت الـ update bit بـ 1 فكتبت الـ block <b>مرة واحدة</b>. المجموع ${w} قصاد 1.`] : ['Nothing was written, update bit = 0: the block is simply overwritten. <b>0 writes</b> to main memory.', 'محدش كتب حاجة والـ update bit بـ 0: نحط الجديد فوقه على طول، <b>ومفيش كتابة</b> في الـ main memory.'])
      : w ? [`${w} write${w > 1 ? 's' : ''}. Write through: main memory is up to date. Write back: main memory still has the <b>old</b> value and the update bit is set.`, `عدد مرات الكتابة ${w}. في الـ write through الـ main memory متحدثة. وفي الـ write back لسه فيها القيمة <b>القديمة</b> والـ update bit بقت 1.`]
      : ['Both start with value 0 in the cache and in main memory. Let the CPU write.', 'الاتنين بادئين بقيمة 0 في الـ cache وفي الـ main memory. خلّي الـ CPU يكتب.'];
    return html`<${Frame} ar=${ar} en=${cap[0]} a=${cap[1]}>
      <div className="acv6-two">${P.map((p, j) => html`<div key=${p.t}><p className="acv6-lb" style=${{ color: 'var(--ink)' }}>${p.t}</p>
        <div className="acv6-kv"><span>Cache</span><b>${gone ? 'new' : w}</b></div><div className="acv6-kv"><span>Update bit</span><b>${j === 0 ? 'none' : p.bit === null ? 0 : p.bit}</b></div>
        <div className="acv6-kv"><span>Main memory</span><b className=${!gone && p.mem !== w ? 'acv6-ne' : 'acv6-eq'}>${p.mem}</b></div><div className="acv6-kv"><span>Memory writes</span><b>${p.n}</b></div></div>`)}</div>
      <div className="acv6-act"><button disabled=${gone || w >= 99} onClick=${() => setW(w + 1)}>CPU writes</button><button disabled=${gone} onClick=${() => setGone(true)}>Replace block</button><button onClick=${() => { setW(0); setGone(false); }}>Reset</button></div>
    </${Frame}>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'ac-6-move': Move, 'ac-6-read': Read, 'ac-6-direct': Direct, 'ac-6-split': Split, 'ac-6-where': Where, 'ac-6-look': Look, 'ac-6-size': Size, 'ac-6-sim': Sim, 'ac-6-write': Write });
})();

/* ── part L7 ── */
// Computer Architecture visuals, Lecture 7 (external storage and RAID): the three disk layouts, the ST506 sector, the cylinder, one disk access in time,
// round robin striping, parity and the rebuild of a lost disk, the RAID 4 small write, the parity bottleneck, and the seven RAID levels with disks you can break.
// Every number, parity block and rebuilt value is computed here from the layout; nothing is typed in.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar } = window.FIGKIT;
  const CSS = `
.acv7-ch{ display:grid; gap:5px; margin:0 0 9px; direction:ltr; }
.acv7-ch button, .acv7-bt button{ min-width:0; min-height:34px; padding:3px 4px; font:700 .84rem/1.1 var(--body); border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.acv7-ch button[aria-pressed="true"]{ background:var(--fig-s, var(--s-arch)); border-color:transparent; color:#fff; }
.acv7-bt{ display:flex; gap:6px; margin-top:9px; direction:ltr; } .acv7-bt button{ flex:1 1 0; } .acv7-bt button:disabled{ opacity:.45; cursor:default; }
.acv7-rg{ display:grid; grid-template-columns:74px minmax(0,1fr) 70px; gap:8px; align-items:center; font:600 .82rem/1.2 var(--body); color:var(--ink); direction:ltr; min-height:30px; }
.acv7-rg input{ width:100%; min-width:0; margin:0; min-height:26px; accent-color:var(--fig-s, var(--s-arch)); } .acv7-rg b{ text-align:right; }
.acv7-kv{ display:grid; gap:6px; margin-top:8px; direction:ltr; }
.acv7-kv > div{ min-width:0; border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:5px 4px; text-align:center; font:500 .74rem/1.2 var(--body); color:var(--graphite); }
.acv7-kv b{ display:block; font:800 .95rem/1.2 var(--body); color:var(--ink); }
.acv7-kv > div.hot{ border-color:var(--fig-s, var(--s-arch)); }
.fig-stage .acv7-svg{ max-width:330px; direction:ltr; } .acv7-svg text{ fill:var(--ink); font:600 15px var(--body); } .acv7-svg text.mu{ fill:var(--graphite); }
.acv7-spin{ animation:acv7-spin 4s linear infinite; } @keyframes acv7-spin{ to{ transform:rotate(-360deg); } }
@media (prefers-reduced-motion: reduce){ .acv7-spin{ animation:none; } .acv7-mv{ transition:none !important; } }
.acv7-mv{ transition:transform .9s ease-in-out; }
.acv7-sec{ display:flex; gap:2px; height:52px; direction:ltr; }
.acv7-sec button{ min-width:0; padding:0; border:1.5px solid var(--line); border-radius:5px; background:var(--paper); color:var(--ink); font:700 .76rem/1.05 var(--body); cursor:pointer; }
.acv7-sec button.id{ background:color-mix(in srgb, var(--ok) 20%, var(--paper)); } .acv7-sec button.da{ background:color-mix(in srgb, var(--fig-s, var(--s-arch)) 20%, var(--paper)); }
.acv7-sec button[aria-pressed="true"]{ border:2.5px solid var(--ink); }
.acv7-in{ display:grid; gap:4px; margin-top:8px; direction:ltr; }
.acv7-in div{ display:flex; justify-content:space-between; gap:8px; font:600 .84rem/1.25 var(--body); color:var(--ink); padding:4px 9px; border-radius:6px; background:var(--paper); border:1px solid var(--line); }
.acv7-tl{ display:flex; height:26px; border:1.5px solid var(--line); border-radius:7px; overflow:hidden; background:var(--paper); direction:ltr; margin-top:4px; }
.acv7-tl i{ display:block; height:100%; transition:opacity .4s; }
.acv7-g{ display:grid; gap:3px; direction:ltr; }
.acv7-c{ min-width:0; display:grid; place-items:center; align-content:center; min-height:24px; border:1.5px solid var(--line); border-radius:5px; background:var(--paper); color:var(--ink); font:700 .76rem/1.1 var(--body); padding:0; overflow:hidden; white-space:nowrap; }
.acv7-c small{ font:600 .72rem/1.1 var(--mono); color:var(--graphite); }
.acv7-c.off{ opacity:.28; } .acv7-c.now{ background:var(--fig-s, var(--s-arch)); border-color:transparent; color:#fff; }
.acv7-c.par{ background:color-mix(in srgb, var(--fig-s, var(--s-arch)) 22%, var(--paper)); } .acv7-c.q{ background:color-mix(in srgb, var(--ok) 20%, var(--paper)); }
.acv7-c.mir{ background:var(--paper-2); border-style:dashed; }
.acv7-c.dead{ border:1.5px dashed var(--pen); color:var(--pen); background:none; } .acv7-c.back{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); }
.acv7-hd{ min-width:0; min-height:32px; border:1.5px solid var(--ink); border-radius:7px 7px 3px 3px; background:var(--paper); color:var(--ink); font:800 .76rem/1 var(--body); padding:0; cursor:pointer; }
.acv7-hd[aria-pressed="true"]{ background:var(--pen); border-color:var(--pen); color:var(--paper); }
span.acv7-hd{ display:grid; place-items:center; cursor:default; min-height:24px; }
.acv7-lab{ font:700 .78rem/1.2 var(--body); color:var(--graphite); margin:0 0 4px; direction:ltr; text-align:left; }
.acv7-px{ display:grid; grid-template-columns:44px repeat(4, minmax(0,1fr)) 62px; gap:4px; align-items:center; direction:ltr; font:700 .84rem/1.1 var(--body); color:var(--ink); }
.acv7-px button{ min-width:0; min-height:32px; border:1.5px solid var(--line); border-radius:7px; background:var(--paper); color:var(--ink); font:800 1rem/1 var(--mono); padding:0; cursor:pointer; }
.acv7-px button.fl{ font:700 .78rem/1 var(--body); } .acv7-px button.p{ background:color-mix(in srgb, var(--fig-s, var(--s-arch)) 22%, var(--paper)); }
.acv7-px button.dead{ border:1.5px dashed var(--pen); color:var(--pen); } .acv7-px button.back{ border-color:var(--ok); color:var(--ok); }
.acv7-px button:disabled{ cursor:default; } .acv7-px .n{ text-align:center; font:600 .78rem/1.2 var(--body); color:var(--graphite); }
.acv7-bars{ display:grid; grid-template-columns:repeat(5, minmax(0,1fr)); gap:5px; align-items:end; height:78px; direction:ltr; }
.acv7-bars div{ display:flex; flex-direction:column; justify-content:flex-end; align-items:center; height:100%; font:700 .76rem/1.15 var(--body); color:var(--ink); }
.acv7-bars i{ display:block; width:100%; border-radius:4px 4px 0 0; }
`;
  if (!document.getElementById('acv7-css')) { const s = document.createElement('style'); s.id = 'acv7-css'; s.textContent = CSS; document.head.appendChild(s); }
  const S = 'var(--fig-s, var(--s-arch))';
  const Chips = ({ items, on, pick, cols, label }) => html`<div className="acv7-ch" role="group" aria-label=${label} style=${{ gridTemplateColumns: `repeat(${cols || items.length}, minmax(0,1fr))` }}>${items.map((s, j) => html`<button type="button" key=${s} aria-pressed=${String(on === j)} onClick=${() => pick(j)}>${s}</button>`)}</div>`;
  const Frame = ({ children, en, a, ar, bar }) => html`<figure className="fig"><div className="fig-stage">${children}</div><${Cap} en=${en} ar=${a} showAr=${ar} />${bar}</figure>`;
  const Range = ({ t, v, set, min, max, step = 1, show }) => html`<label className="acv7-rg"><span>${t}</span><input type="range" min=${min} max=${max} step=${step} value=${v} onInput=${e => set(+e.target.value)} onChange=${() => {}} aria-label=${t} /><b>${show}</b></label>`;
  const KV = ({ items, hot, cols }) => html`<div className="acv7-kv" style=${{ gridTemplateColumns: cols || `repeat(${items.length}, minmax(0,1fr))` }}>${items.map(([k, v], j) => html`<div key=${j} className=${hot === j ? 'hot' : ''}><b>${v}</b>${k}</div>`)}</div>`;
  const B = s => `<bdi dir="ltr">${s}</bdi>`, r2 = x => +x.toFixed(2), bin = v => v.toString(2).padStart(4, '0');

  /* ── section 3: CAV, CLV and zones. Every ring is drawn with its own number of bits ── */
  const RR = [28, 46, 64, 82], N0 = 24;
  const LAY = {
    CAV: r => ({ n: N0, turn: 1 }),
    CLV: r => ({ n: Math.round(N0 * RR[r] / RR[0]), turn: RR[r] / RR[0] }),
    Zones: r => ({ n: Math.round(N0 * RR[r < 2 ? 0 : 2] / RR[0]), turn: 1 })
  };
  function Layout({ ar }) {
    const [m, setM] = useState(0), [k, setK] = useState(3), name = Object.keys(LAY)[m], L = RR.map((_, r) => LAY[name](r)), c = L[k], den = c.n / RR[k] / (N0 / RR[0]);
    const cap = [['<b>CAV:</b> one speed and the same bits on every track. Outer bits are spread out: space is wasted.', 'الـ <b>CAV</b>: سرعة واحدة ونفس عدد الـ bits في كل track. اللي بره متباعدين، يعني مساحة ضايعة.'],
      ['<b>CLV:</b> slower near the outer edge. Track capacity and rotational delay both increase outward.', 'الـ <b>CLV</b>: بيبطأ عند الحافة اللي بره. سعة الـ track والـ rotational delay بيزيدوا كل ما نطلع لبره.'],
      ['<b>Zones:</b> two zones here, each with a fixed number of bits per track. The speed stays the same ‡.', 'الـ <b>zones</b>: هنا منطقتين، وكل منطقة فيها عدد bits ثابت لكل track. والسرعة واحدة ‡.']][m];
    return html`<${Frame} ar=${ar} en=${cap[0]} a=${cap[1]}>
      <${Chips} items=${['CAV', 'CLV', 'Zones']} on=${m} pick=${setM} label="Layout" />
      <svg className="acv7-svg" viewBox="0 0 300 184" role="img" aria-label=${name + ' layout: four tracks and their bits'}>
        <circle cx="150" cy="92" r="90" fill="var(--paper)" stroke="var(--line)" strokeWidth="2" />
        <g key=${name + k} className="acv7-spin" style=${{ transformOrigin: '150px 92px', animationDuration: 5 * c.turn + 's' }}>
          ${m === 0 && [0, 45, 90, 135, 180, 225, 270, 315].map(a => html`<line key=${a} x1="150" y1="92" x2=${150 + 90 * Math.cos(a * Math.PI / 180)} y2=${92 + 90 * Math.sin(a * Math.PI / 180)} stroke="var(--line)" strokeWidth="1.5" />`)}
          ${RR.map((r, j) => html`<circle key=${j} cx="150" cy="92" r=${r} fill="none" stroke=${j === k ? S : 'var(--graphite)'} strokeWidth=${j === k ? 9 : 5} strokeOpacity=${j === k ? 1 : .5} pathLength=${2 * L[j].n} strokeDasharray="1 1" />`)}
        </g><circle cx="150" cy="92" r="9" fill="var(--ink)" /></svg>
      <${Chips} items=${['Track 1', 'Track 2', 'Track 3', 'Track 4']} on=${k} pick=${setK} label="Track, from the inside" />
      <${KV} items=${[['bits on it', c.n], ['packing', r2(den) + '×'], ['time of a turn', r2(c.turn) + '×']]} />
    </${Frame}>`;
  }

  /* ── section 2: one ST506 sector, 600 bytes ── */
  const SEC = [['Gap 1', 17, null], ['ID', 7, [['Synch byte', 1], ['Track #', 2], ['Head #', 1], ['Sector #', 1], ['CRC', 2]]], ['Gap 2', 41, null], ['Data', 515, [['Synch byte', 1], ['Data', 512], ['CRC', 2]]], ['Gap 3', 20, null]];
  function Sector({ ar }) {
    const [k, setK] = useState(1), tot = SEC.reduce((a, s) => a + s[1], 0), user = SEC[3][2][1][1], s = SEC[k], W = [40, 34, 40, 0, 40];
    const en = k === 1 ? 'The <b>ID field</b> says where we are: track, head and sector. The user never sees it.' : k === 3 ? `The <b>data field</b>: ${user} bytes are yours, the other ${s[1] - user} are not.` : `A <b>gap</b>: ${s[1]} bytes of space.`;
    const a = k === 1 ? 'الـ <b>ID field</b> بيقول إحنا فين: أنهي track و head و sector. والمستخدم مش بيشوفه.' : k === 3 ? `الـ <b>data field</b>: ليك منه ${B(user + ' bytes')} والباقي ${s[1] - user} مش ليك.` : `ده <b>gap</b>، يعني فراغ حجمه ${B(s[1] + ' bytes')}.`;
    return html`<${Frame} ar=${ar} en=${en + ' Tap another part.'} a=${a + ' دوس على جزء تاني.'}>
      <p className="acv7-lab">One sector (widths not to scale)</p>
      <div className="acv7-sec">${SEC.map((x, j) => html`<button type="button" key=${j} className=${j === 1 ? 'id' : j === 3 ? 'da' : ''} aria-pressed=${String(j === k)} aria-label=${x[0] + ', ' + x[1] + ' bytes'} style=${W[j] ? { flex: '0 0 ' + W[j] + 'px' } : { flex: '1 1 0' }} onClick=${() => setK(j)}>${x[0]}<br />${x[1]}</button>`)}</div>
      <div className="acv7-in" style=${{ minHeight: '156px', alignContent: 'start' }}>${(s[2] || [['Space', s[1]]]).map((x, j) => html`<div key=${j}><span>${x[0]}</span><b>${x[1]}</b></div>`)}</div>
      <${KV} items=${[['bytes a sector', tot], ['overhead', tot - user], ['useful', (user / tot * 100).toFixed(1) + '%'], ['data a track', 30 * user]]} />
    </${Frame}>`;
  }

  /* ── section 5: platters, heads and the cylinder, seen from the side ── */
  function Cylinder({ ar }) {
    const [p, setP] = useState(4), [pos, setPos] = useState(1), n = p + 1, x = 78 - pos * 14, gap = 30, y = j => 20 + j * gap, H = 5 * gap + 14;
    return html`<${Frame} ar=${ar} en=${`${n} platter${n > 1 ? 's' : ''} × 2 sides = <b>${2 * n} surfaces and ${2 * n} heads</b>. One cylinder = <b>${2 * n} tracks</b>, all read without moving the heads.`} a=${`عندنا <b>${2 * n} surfaces</b> وعليهم <b>${2 * n} heads</b>. الـ cylinder فيه <b>${2 * n} tracks</b> بتتقري كلها من غير ما الـ heads تتحرك.`}>
      <p className="acv7-lab">Platters</p><${Chips} items=${['1', '2', '3', '4', '5']} on=${p} pick=${setP} label="Number of platters" />
      <svg className="acv7-svg" viewBox=${`0 0 300 ${H}`} role="img" aria-label=${n + ' platters on one spindle with joined heads'}>
        <rect x="103" y="4" width="14" height=${y(n - 1) + 12} rx="3" fill="var(--graphite)" />
        ${Array.from({ length: n }, (_, j) => html`<g key=${j}><rect x="20" y=${y(j) - 3} width="180" height="6" rx="3" fill="var(--paper)" stroke="var(--ink)" strokeWidth="1.5" /></g>`)}
        <g className="acv7-mv" style=${{ transform: `translateX(${x}px)` }}>${Array.from({ length: n }, (_, j) => [-1, 1].map(s => html`<rect key=${j + 's' + s} x="106" y=${y(j) + (s < 0 ? -6 : 3)} width="8" height="3" fill=${S} />`))}
          ${Array.from({ length: n }, (_, j) => [-1, 1].map(s => html`<g key=${j + 'h' + s}><line x1="110" y1=${y(j) + s * 11} x2="176" y2=${y(j) + s * 11} stroke="var(--graphite)" strokeWidth="2.5" /><circle cx="110" cy=${y(j) + s * 9} r="3.4" fill="var(--pen)" /></g>`))}
          <rect x="172" y="4" width="12" height=${y(n - 1) + 14} rx="3" fill="var(--ink)" /></g>
        <g className="acv7-mv" style=${{ transform: `translateX(${-x}px)` }}>${Array.from({ length: n }, (_, j) => [-1, 1].map(s => html`<rect key=${j + 'm' + s} x="106" y=${y(j) + (s < 0 ? -6 : 3)} width="8" height="3" fill=${S} />`))}</g>
      </svg>
      <${Range} t="Move the arm" v=${pos} set=${setPos} min=${0} max=${3} show=${pos === 0 ? 'edge' : pos === 3 ? 'center' : 'middle'} />
    </${Frame}>`;
  }

  /* ── section 6: one disk access, from the request to the data ── */
  const RPM = [3600, 6000, 7200, 15000], SPT = 30;
  function Access({ ar }) {
    const [q, setQ] = useState(1), [seek, setSeek] = useState(9), [w, setW] = useState(40), turn = 60000 / RPM[q], rot = turn * w / 100, tr = turn / SPT, lat = seek + rot, acc = lat + tr;
    const ms = x => r2(x) + ' ms', da = 360 / SPT, a0 = w * 3.6;
    const steps = [
      { en: 'A request: read the coloured sector. The head is on another track.', ar: 'جه طلب: اقرا الـ sector الملوّن. والـ head واقف على track تاني.' },
      { en: `<b>Seek time</b>: the head moves to the correct track. ${ms(seek)}`, ar: `الـ <b>seek time</b>: الـ head بيتحرك للـ track الصح. ${B(ms(seek))}` },
      { en: `<b>Rotational time</b>: wait for the start of the sector. ${w}% of a ${r2(turn)} ms turn = ${ms(rot)}`, ar: `الـ <b>rotational time</b>: بنستنى بداية الـ sector. ${B(`${w}% × ${r2(turn)} = ${ms(rot)}`)}` },
      { en: `<b>Transfer time</b>: the data rotates under the head. One of ${SPT} sectors = ${ms(tr)}`, ar: `الـ <b>transfer time</b>: البيانات بتعدي تحت الـ head. ده sector واحد من ${SPT} يعني ${B(ms(tr))}` },
      { en: `<b>Latency</b> = seek + rotational = ${ms(lat)}. <b>Access</b> = latency + transfer = <b>${ms(acc)}</b>`, ar: `الـ <b>latency</b> بتجمع أول اتنين: ${B(ms(lat))}. والـ <b>access</b> بيزود الـ transfer: ${B('<b>' + ms(acc) + '</b>')}` }];
    const [i, ctl] = useSteps(steps.length, 2600), deg = i >= 3 ? a0 + da : i >= 2 ? a0 : 0, R = 62, hx = i >= 1 ? R : 34;
    const pt = (a, r) => [100 + r * Math.cos(a * Math.PI / 180), 84 + r * Math.sin(a * Math.PI / 180)].map(z => z.toFixed(2)).join(' ');
    const col = [S, 'var(--graphite)', 'var(--ok)'], val = [seek, rot, tr];
    return html`<${Frame} ar=${ar} en=${steps[i].en} a=${steps[i].ar} bar=${html`<${Bar} steps=${steps} i=${i} ctl=${ctl} />`}>
      <svg className="acv7-svg" viewBox="0 0 300 168" style=${{ maxWidth: '262px' }} role="img" aria-label="A platter from above with one head">
        <circle cx="100" cy="84" r="80" fill="var(--paper)" stroke="var(--ink)" strokeWidth="2" />
        <g className="acv7-mv" style=${{ transformOrigin: '100px 84px', transform: `rotate(${-deg}deg)` }}>
          ${[34, 48, 62, 76].map(r => html`<circle key=${r} cx="100" cy="84" r=${r} fill="none" stroke="var(--line)" strokeWidth=${r === R ? 11 : 1.5} />`)}
          <path d=${`M${pt(a0, R)}A${R} ${R} 0 0 1 ${pt(a0 + da, R)}`} fill="none" stroke=${S} strokeWidth="11" /></g>
        <circle cx="100" cy="84" r="8" fill="var(--ink)" />
        <g className="acv7-mv" style=${{ transform: `translateX(${hx}px)` }}><line x1="103" y1="84" x2="196" y2="84" stroke="var(--graphite)" strokeWidth="4" /><circle cx="100" cy="84" r="5" fill="var(--pen)" /></g>
        <text x="240" y="26" textAnchor="middle" className="mu">one turn</text><text x="240" y="46" textAnchor="middle">${r2(turn)} ms</text><text x="236" y="150" textAnchor="middle" className="mu">head and arm</text></svg>
      <div className="acv7-tl" role="img" aria-label="Seek, rotational and transfer time to scale">${val.map((v, j) => html`<i key=${j} style=${{ width: v / acc * 100 + '%', background: col[j], opacity: i > j ? 1 : .15 }}></i>`)}</div>
      <${KV} hot=${i >= 1 && i <= 3 ? i - 1 : -1} items=${[['seek', r2(seek)], ['rotational', r2(rot)], ['transfer', r2(tr)], ['access (ms)', r2(acc)]]} />
      <div style=${{ height: '6px' }}></div><${Chips} items=${RPM.map(String)} on=${q} pick=${setQ} label="Revolutions per minute" />
      <${Range} t="Seek" v=${seek} set=${setSeek} min=${1} max=${15} show=${seek + ' ms'} /><${Range} t="Wait" v=${w} set=${setW} min=${0} max=${95} step=${5} show=${w + '% turn'} />
    </${Frame}>`;
  }

  /* ── section 8: round robin striping, strip k of the logical disk on N physical disks ── */
  function Stripe({ ar }) {
    const [m, setM] = useState(1), [k, setK] = useState(13), N = m + 3, d = k % N, r = Math.floor(k / N);
    return html`<${Frame} ar=${ar} en=${`Strip ${k}: disk = ${k} mod ${N} = <b>${d}</b>, row = ${k} div ${N} = <b>${r}</b> (counting from 0) ‡`} a=${`الـ strip رقم ${k}:<br>${B(`disk = ${k} mod ${N} = <b>${d}</b>`)}<br>${B(`row = ${k} div ${N} = <b>${r}</b>`)} (العد من صفر) ‡`}>
      <${Chips} items=${['3 disks', '4 disks', '5 disks', '6 disks']} on=${m} pick=${setM} label="Number of disks" />
      <p className="acv7-lab">Logical disk: one long drive</p>
      <div className="acv7-g" style=${{ gridTemplateColumns: 'repeat(8, minmax(0,1fr))' }}>${Array.from({ length: 16 }, (_, j) => html`<span key=${j} className=${'acv7-c' + (j === k ? ' now' : j > k ? ' off' : '')}>${j}</span>`)}</div>
      <p className="acv7-lab" style=${{ marginTop: '9px' }}>Physical disks: strips in turn</p>
      <div className="acv7-g" style=${{ gridTemplateColumns: `repeat(${N}, minmax(0,1fr))`, minHeight: '184px', alignContent: 'start' }}>${Array.from({ length: N }, (_, j) => html`<span key=${'h' + j} className="acv7-hd">Disk ${j}</span>`)}
        ${Array.from({ length: Math.ceil(16 / N) * N }, (_, j) => html`<span key=${j} className=${'acv7-c' + (j === k ? ' now' : '')} style=${j > k ? { opacity: j > 15 ? 0 : .22 } : null}>${j <= k ? j : ''}</span>`)}</div>
      <${Range} t="Strips" v=${k} set=${setK} min=${0} max=${15} show=${'strip ' + k} />
    </${Frame}>`;
  }

  /* ── section 9: parity over four data disks, and one lost disk rebuilt by XOR ── */
  function Parity({ ar }) {
    const [x, setX] = useState([10, 6, 12, 3]), [dead, setDead] = useState(null), [back, setBack] = useState(false), all = [...x, x[0] ^ x[1] ^ x[2] ^ x[3]], names = ['X0', 'X1', 'X2', 'X3', 'X4'];
    const others = [4, 3, 2, 1, 0].filter(j => j !== dead), got = others.reduce((a, j) => a ^ all[j], 0), sum = others.map(j => bin(all[j])).join(' ⊕ ');
    const cap = dead == null ? [`X4 = X3 ⊕ X2 ⊕ X1 ⊕ X0 = <b>${bin(all[4])}</b>. Tap a data bit, or make a disk fail.`, `الـ parity بتطلع ${B('<b>' + bin(all[4]) + '</b>')} من الـ XOR بتاع الأربعة. اقلب أي bit، أو عطّل قرص.`]
      : !back ? [`Disk ${names[dead]} has failed. Four disks are left: XOR them.`, `القرص ${B(names[dead])} عطل. فاضل أربعة: اعملهم XOR.`]
        : [`${names[dead]} = ${sum} = <b>${bin(got)}</b>`, `رجع بالـ XOR بتاع الباقيين: ${B(`<b>${names[dead]} = ${bin(got)}</b>`)}`];
    const fail = j => { setDead(dead === j ? null : j); setBack(false); };
    return html`<${Frame} ar=${ar} en=${cap[0]} a=${cap[1]}>
      <div className="acv7-px">${names.map((n, j) => { const lost = dead === j && !back; return html`<${React.Fragment} key=${n}><span>${j === 4 ? 'X4 P' : n}</span>
        ${[3, 2, 1, 0].map(b => html`<button type="button" key=${b} className=${(j === 4 ? 'p' : '') + (dead === j ? (back ? ' back' : ' dead') : '')} disabled=${j === 4 || dead != null} aria-label=${n + ' bit ' + b} onClick=${() => setX(x.map((v, m) => m === j ? v ^ (1 << b) : v))}>${lost ? '?' : ((dead === j ? got : all[j]) >> b) & 1}</button>`)}
        <button type="button" className="fl" aria-pressed=${String(dead === j)} onClick=${() => fail(j)}>${dead === j ? 'Repair' : 'Fail'}</button></${React.Fragment}>`; })}
        <span className="n" style=${{ textAlign: 'left' }}>ones</span>${[3, 2, 1, 0].map(b => html`<span key=${b} className="n">${all.reduce((a, v, j) => a + (dead === j && !back ? 0 : (v >> b) & 1), 0)}</span>`)}<span className="n">${dead == null || back ? 'all even' : ''}</span></div>
      <div className="acv7-bt"><button type="button" disabled=${dead == null || back} onClick=${() => setBack(true)}>Rebuild the lost disk</button></div>
    </${Frame}>`;
  }

  /* ── section 10: a small write. The parity is updated from the old block, the new block and the old parity ── */
  function Write({ ar }) {
    const X = [10, 6, 12, 3], [nw, setNw] = useState(15), old = X[0] ^ X[1] ^ X[2] ^ X[3], half = old ^ X[1], par = half ^ nw, full = X[3] ^ X[2] ^ nw ^ X[0];
    const steps = [
      { en: 'Change X1. Tap the bits of the new block X1\'.', ar: `هنغيّر X1. دوس على الـ bits بتاعة البلوك الجديد ${B("X1'")}.` },
      { en: `Take the old X1 out of the parity: ${bin(old)} ⊕ ${bin(X[1])} = <b>${bin(half)}</b>`, ar: `شيل X1 القديم من الـ parity: ${B(`${bin(old)} ⊕ ${bin(X[1])} = <b>${bin(half)}</b>`)}` },
      { en: `Put the new one in: ${bin(half)} ⊕ ${bin(nw)} = <b>${bin(par)}</b>`, ar: `دخّل الجديد: ${B(`${bin(half)} ⊕ ${bin(nw)} = <b>${bin(par)}</b>`)}` },
      { en: `Check with all disks: X3 ⊕ X2 ⊕ X1' ⊕ X0 = <b>${bin(full)}</b>. Same answer, but X0, X2 and X3 were never needed.`, ar: `راجع بكل الأقراص: طلعت ${B('<b>' + bin(full) + '</b>')} برضه. بس مكناش محتاجين نقرا X0 و X2 و X3.` }];
    const [i, ctl] = useSteps(steps.length, 3200), cell = (n, v, c) => html`<div className=${"acv7-c " + c} style=${{ minHeight: '46px' }}>${n}<small style=${{ fontSize: '.9rem', color: 'inherit' }}>${v}</small></div>`;
    return html`<${Frame} ar=${ar} en=${steps[i].en} a=${steps[i].ar} bar=${html`<${Bar} steps=${steps} i=${i} ctl=${ctl} />`}>
      <p className="acv7-lab">Before</p><div className="acv7-g" style=${{ gridTemplateColumns: 'repeat(5, minmax(0,1fr))' }}>${X.map((v, j) => cell('X' + j, bin(v), j === 1 ? (i === 1 ? 'now' : '') : i === 3 ? '' : 'off'))}${cell('X4', bin(old), i === 1 ? 'now' : 'par')}</div>
      <p className="acv7-lab" style=${{ marginTop: '9px' }}>New block X1'</p>
      <div className="acv7-px" style=${{ gridTemplateColumns: 'repeat(4, minmax(0,1fr))' }}>${[3, 2, 1, 0].map(b => html`<button type="button" key=${b} aria-label=${"New X1 bit " + b} onClick=${() => setNw(nw ^ (1 << b))}>${(nw >> b) & 1}</button>`)}</div>
      <p className="acv7-lab" style=${{ marginTop: '9px' }}>After</p><div className="acv7-g" style=${{ gridTemplateColumns: 'repeat(5, minmax(0,1fr))' }}>${X.map((v, j) => cell(j === 1 ? "X1'" : 'X' + j, bin(j === 1 ? nw : v), j === 1 ? 'back' : i === 3 ? '' : 'off'))}${cell("X4'", i >= 2 ? bin(par) : '?', i >= 2 ? 'par back' : 'par')}</div>
      <${KV} items=${[["X4 ⊕ X1 ⊕ X1'", i >= 2 ? bin(par) : '?'], ['disks written', 2]]} />
    </${Frame}>`;
  }

  /* ── the seven levels as real layouts. A cell: { t label, v value, k kind }; d data, m mirror, p parity, q second parity, h Hamming check ── */
  const gf2 = v => { const w = v << 1; return w & 16 ? (w ^ 19) & 15 : w; }, SAMPLE = [10, 6, 12, 3, 9, 14, 5, 7, 2, 13, 8, 1, 15, 4, 11, 6, 3, 10, 0, 12], VAL = i => SAMPLE[i], BITS = [[1, 0, 1, 1], [0, 1, 1, 0], [1, 1, 0, 0], [0, 0, 1, 1]];
  const P4 = d => d.reduce((a, v) => a ^ v, 0), Q3 = d => d[0] ^ gf2(d[1]) ^ gf2(gf2(d[2]));
  const HAM = b => [b[0] ^ b[1] ^ b[3], b[0] ^ b[2] ^ b[3], b[1] ^ b[2] ^ b[3]];
  const RD = [
    { rows: 4, n: 4, disks: 4, red: 0, bits: 0, form: 'N', cat: 'striping', make: (d, r) => d.map((v, j) => ({ k: 'd', v, t: String(4 * r + j) })) },
    { rows: 4, n: 4, disks: 8, red: 4, bits: 0, form: '2N', cat: 'mirroring', make: (d, r) => [...d.map((v, j) => ({ k: 'd', v, t: String(4 * r + j) })), ...d.map((v, j) => ({ k: 'm', v, t: String(4 * r + j) }))] },
    { rows: 4, n: 4, disks: 7, red: 2, bits: 1, form: 'N + m', cat: 'parallel', make: d => [...d.map(v => ({ k: 'd', v, t: '' })), ...HAM(d).map(v => ({ k: 'h', v, t: '' }))] },
    { rows: 4, n: 4, disks: 5, red: 1, bits: 1, form: 'N + 1', cat: 'parallel', make: d => [...d.map(v => ({ k: 'd', v, t: '' })), { k: 'p', v: P4(d), t: '' }] },
    { rows: 4, n: 4, disks: 5, red: 1, bits: 0, form: 'N + 1', cat: 'independent', make: (d, r) => [...d.map((v, j) => ({ k: 'd', v, t: String(4 * r + j) })), { k: 'p', v: P4(d), t: `P${4 * r}-${4 * r + 3}` }] },
    { rows: 5, n: 4, disks: 5, red: 1, bits: 0, form: 'N + 1', cat: 'independent', make: (d, r) => { const o = d.map((v, j) => ({ k: 'd', v, t: String(4 * r + j) })); o.splice(4 - r, 0, { k: 'p', v: P4(d), t: `P${4 * r}-${4 * r + 3}` }); return o; } },
    { rows: 5, n: 3, disks: 5, red: 2, bits: 0, form: 'N + 2', cat: 'independent', make: (d, r) => { const o = Array(5).fill(null), p = (8 - r) % 5, q = (p + 1) % 5, L = 'ABCDE'[r]; o[p] = { k: 'p', v: P4(d), t: L + 'p' }; o[q] = { k: 'q', v: Q3(d), t: L + 'q' }; let i = 0; for (let j = 0; j < 5; j++) if (!o[j]) { o[j] = { k: 'd', v: d[i], t: L + (i + 1) }; i++; } return o; } }
  ];
  const dataOf = (l, r) => RD[l].bits ? BITS.map(b => b[r]) : Array.from({ length: RD[l].n }, (_, j) => VAL(RD[l].n * r + j));
  const layout = l => Array.from({ length: RD[l].rows }, (_, r) => RD[l].make(dataOf(l, r), r));
  // rebuild one row from the disks that still work: try every value of the missing data and keep what agrees with all the disks left
  const rebuildRow = (l, r, down) => {
    const L = RD[l], row = L.make(dataOf(l, r), r), miss = row.map((c, j) => j).filter(j => down.includes(j));
    if (!miss.length) return row.map(c => c.v);
    const at = []; row.forEach((c, j) => { if (c.k === 'd') at.push(j); });
    const know = at.map((j, i) => !down.includes(j) ? row[j].v : l === 1 && !down.includes(j + 4) ? row[j + 4].v : null), un = know.map((v, i) => v == null ? i : -1).filter(i => i >= 0);
    if (un.length > (l === 2 ? 3 : L.red > 2 ? 0 : L.red)) return null;
    const base = L.bits ? 2 : 16, found = [];
    for (let t = 0; t < Math.pow(base, un.length); t++) { const d = know.slice(); let z = t; un.forEach(i => { d[i] = z % base; z = Math.floor(z / base); }); const c = L.make(d, r); if (c.every((q, j) => down.includes(j) || q.v === row[j].v)) found.push(c.map(q => q.v)); }
    return found.length === 1 ? found[0] : null;
  };
  const rebuild = (l, down) => { const rows = Array.from({ length: RD[l].rows }, (_, r) => rebuildRow(l, r, down)); return rows.every(Boolean) ? rows : null; };
  window.ACV7RAID = { RD, layout, rebuild };
  const ABOUT = [
    ['RAID 0, non-redundant: strips round robin on N disks.', 'الـ RAID 0: الـ strips متوزعة بالدور على N أقراص، من غير أي احتياطي.'], ['RAID 1, mirrored: a second copy of every strip (dashed).', 'الـ RAID 1: نسخة تانية من كل strip (المنقطة).'],
    ['RAID 2, Hamming code: tiny stripes, three check disks f0 to f2 ‡.', `الـ RAID 2 بالـ Hamming code: stripes صغيرة جدًا و 3 أقراص check ‡.`], ['RAID 3, bit-interleaved: one parity bit for each row of bits.', 'الـ RAID 3: عندنا parity bit لكل صف bits، وقرص parity واحد.'],
    ['RAID 4, block-level parity: every parity block on one disk.', 'الـ RAID 4: كل بلوكات الـ parity على قرص واحد.'], ['RAID 5: the parity block moves one disk to the left in each row.', 'الـ RAID 5: بلوك الـ parity بيتحرك قرص شمال في كل صف.'],
    ['RAID 6: two different parity blocks, p and q, in each row.', 'الـ RAID 6: اتنين parity مختلفين، p و q، في كل صف.']];
  function Raid({ ar }) {
    const [l, setL] = useState(5), [down, setDown] = useState([]), [fix, setFix] = useState(false), L = RD[l], rows = layout(l), got = down.length ? rebuild(l, down) : null, ok = !down.length || !!got;
    const name = j => l === 2 ? (j < 4 ? 'b' + j : 'f' + (j - 4)) : l === 3 ? (j < 4 ? 'b' + j : 'P') : L.disks > 5 ? 'D' + j : 'Disk ' + j, same = got && got.every((r, a) => r.every((v, b) => v === rows[a][b].v));
    const list = down.map(name).join(' + '), src = down.length === 1 && l >= 3 && l <= 5 && got ? [0, 1, 2, 3, 4].filter(j => j !== down[0]).map(j => rows[0][j]).map(c => L.bits ? c.v : bin(c.v)).join(' ⊕ ') + ' = ' + (L.bits ? got[0][down[0]] : bin(got[0][down[0]])) : '';
    const cap = !down.length ? [ABOUT[l][0] + ' <b>Tap a disk to break it.</b>', ABOUT[l][1] + ' <b>دوس على قرص عشان يعطل.</b>']
      : !ok ? [`${list} failed: <b>data is lost</b>. ${l === 0 ? 'RAID 0 has no redundancy.' : l === 1 ? 'Both copies are gone.' : 'More disks failed than this level can rebuild.'}`, `عطل ${B(list)} و <b>البيانات ضاعت</b>. ${l === 0 ? 'مفيش أي احتياطي.' : l === 1 ? 'النسختين راحوا.' : 'العدد أكبر من اللي المستوى ده يقدر يرجعه.'}`]
        : l === 2 && down.length > 1 && !fix ? [`${list} failed, but <b>no data is lost</b>: we know which disks are missing ‡. For an error in an unknown place it corrects one bit and detects two.`, `عطل ${B(list)} بس <b>مفيش بيانات ضاعت</b> عشان عارفين مين اللي عطل ‡. لو مكان الغلطة مش معروف بيصلّح bit واحد ويكتشف اتنين.`]
        : !fix ? [`${list} failed, but <b>no data is lost</b>. Press Rebuild, or break another disk.`, `عطل ${B(list)} بس <b>مفيش بيانات ضاعت</b>. دوس Rebuild أو عطّل قرص كمان.`]
          : [`Rebuilt${same ? ' and correct' : ''}. ${l === 1 ? 'Copied from the mirror.' : src ? 'First row: ' + src : 'Computed from the disks that are left ‡.'}`, `رجعت البيانات صح. ${l === 1 ? 'اتنسخت من الـ mirror.' : src ? 'أول صف: ' + B(src) : 'محسوبة من الأقراص الباقية ‡.'}`];
    const tap = j => { setDown(down.includes(j) ? down.filter(q => q !== j) : [...down, j].sort((a, b) => a - b)); setFix(false); };
    return html`<${Frame} ar=${ar} en=${cap[0]} a=${cap[1]}>
      <p className="acv7-lab">RAID level</p><${Chips} items=${['0', '1', '2', '3', '4', '5', '6']} on=${l} pick=${q => { setL(q); setDown([]); setFix(false); }} label="RAID level" />
      <div className="acv7-g" style=${{ gridTemplateColumns: `repeat(${L.disks}, minmax(0,1fr))`, columnGap: L.disks > 5 ? '2px' : '3px', minHeight: '206px', alignContent: 'start' }}>
        ${Array.from({ length: L.disks }, (_, j) => html`<button type="button" key=${j} className="acv7-hd" aria-label=${name(j) + (down.includes(j) ? ' failed' : ' works')} aria-pressed=${String(down.includes(j))} onClick=${() => tap(j)}>${name(j)}</button>`)}
        ${rows.map((row, r) => row.map((c, j) => { const x = down.includes(j), v = x && fix && got ? got[r][j] : c.v; return html`<span key=${r + '-' + j} className=${'acv7-c' + (x && !(fix && got) ? ' dead' : (c.k === 'm' ? ' mir' : c.k === 'p' || c.k === 'h' ? ' par' : c.k === 'q' ? ' q' : '') + (x ? ' back' : ''))} style=${{ minHeight: '31px' }}>${x && !(fix && got) ? '✗' : L.bits ? v : html`${c.t}<small>${bin(v)}</small>`}</span>`; }))}</div>
      <${KV} cols="minmax(0,1fr) minmax(0,1.3fr) minmax(0,.7fr)" items=${[['disks', L.form + ' = ' + L.disks], [L.cat === 'parallel' || L.cat === 'independent' ? 'access' : 'method', L.cat], ['data', ok ? 'safe' : 'LOST']]} />
      <div className="acv7-bt"><button type="button" disabled=${!down.length || !ok || fix} onClick=${() => setFix(true)}>Rebuild</button><button type="button" disabled=${!down.length} onClick=${() => { setDown([]); setFix(false); }}>New disks</button></div>
    </${Frame}>`;
  }

  /* ── section 10: who writes the parity? the same small writes on RAID 4 and RAID 5 ── */
  const homeOf = b => { const r = Math.floor(b / 4), c = RD[5].make([0, 0, 0, 0], r).map(q => q.t); return { r4: [b % 4, 4], r5: [c.indexOf(String(b)), 4 - r] }; };
  function Load({ ar }) {
    const [n, setN] = useState(20), cnt = key => Array.from({ length: 5 }, (_, d) => { let a = 0, p = 0; for (let b = 0; b < n; b++) { const h = homeOf(b)[key]; if (h[0] === d) a++; if (h[1] === d) p++; } return [a, p]; }), A = cnt('r4'), C = cnt('r5'), top = 20;
    const draw = q => html`<div className="acv7-bars">${q.map(([a, p], d) => html`<div key=${d}>${a + p}<i style=${{ height: p / top * 46 + 'px', background: S, borderRadius: p ? '4px 4px 0 0' : 0 }}></i><i style=${{ height: a / top * 46 + 'px', background: 'var(--graphite)', borderRadius: 0 }}></i><span>Disk ${d}</span></div>`)}</div>`, mx = q => Math.max(...q.map(x => x[0] + x[1]));
    return html`<${Frame} ar=${ar} en=${`After ${n} small writes the busiest disk has <b>${mx(A)}</b> writes in RAID 4 (the parity disk) and <b>${mx(C)}</b> in RAID 5. That parity disk is the <b>bottleneck</b>.`.replace('After 1 small writes', 'After 1 small write')} a=${`بعد ${n} كتابة صغيرة، أكتر قرص مشغول عليه <b>${mx(A)}</b> في الـ RAID 4 (قرص الـ parity) و <b>${mx(C)}</b> في الـ RAID 5. قرص الـ parity ده هو الـ <b>bottleneck</b>.`}>
      <p className="acv7-lab">RAID 4: gray = data, colour = parity</p>${draw(A)}
      <p className="acv7-lab" style=${{ marginTop: '10px' }}>RAID 5: the parity is shared</p>${draw(C)}
      <${Range} t="Writes" v=${n} set=${setN} min=${1} max=${20} show=${n + (n > 1 ? ' blocks' : ' block')} />
    </${Frame}>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'ac-7-sector': Sector, 'ac-7-layout': Layout, 'ac-7-cylinder': Cylinder, 'ac-7-access': Access, 'ac-7-stripe': Stripe, 'ac-7-parity': Parity, 'ac-7-write': Write, 'ac-7-load': Load, 'ac-7-raid': Raid });
})();

/* ── part L8 ── */
// Computer Architecture visuals, Lecture 8 (Input / Output). Everything comes from the lecture's notes; our own numbers say so.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar } = window.FIGKIT;
  const CSS = `
.acv8-w{ max-width:440px; margin:0 auto; color:var(--ink); font-size:.84rem; line-height:1.32; }
.acv8-w p{ margin:0; }
.acv8-tabs{ display:grid; gap:5px; margin-bottom:8px; }
.acv8-tabs button, .acv8-act{ font:700 .8rem/1.2 var(--body); min-height:34px; padding:4px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.acv8-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.acv8-act{ min-width:44px; font-size:1rem; border-color:var(--fig-k); } .acv8-act:disabled{ opacity:.45; cursor:default; }
.fig-stage svg.acv8-svg{ display:block; width:100%; height:auto; max-width:338px; margin:0 auto; }
.acv8-svg text{ fill:var(--ink); font:600 15px var(--body); }
.acv8-svg text.acv8-sm{ font-size:15px; }
.acv8-svg text.acv8-dir{ fill:var(--graphite); font-size:14.5px; }
.acv8-svg text.acv8-hot{ fill:var(--fig-k); font-weight:800; }
.acv8-svg text.acv8-red{ fill:var(--pen); font-weight:800; }
.acv8-svg g{ transition:opacity .35s; }
.acv8-off{ opacity:.1; }
.acv8-bx{ fill:var(--paper); stroke:var(--graphite); stroke-width:1.6; transition:fill .3s, stroke .3s; }
.acv8-bx.acv8-on{ fill:color-mix(in srgb, var(--fig-k) 20%, var(--paper)); stroke:var(--fig-k); stroke-width:2.6; }
.acv8-bx.acv8-bad{ fill:color-mix(in srgb, var(--pen) 15%, var(--paper)); stroke:var(--pen); stroke-width:2.6; }
.acv8-bx.acv8-ok{ fill:color-mix(in srgb, var(--ok) 15%, var(--paper)); stroke:var(--ok); stroke-width:2.6; }
.acv8-ln{ fill:none; stroke:var(--graphite); stroke-width:1.8; } .acv8-hd{ fill:var(--graphite); }
.acv8-ln.acv8-on{ stroke:var(--fig-k); stroke-width:3; } .acv8-hd.acv8-on{ fill:var(--fig-k); }
.acv8-ln.acv8-bad{ stroke:var(--pen); stroke-width:3; } .acv8-hd.acv8-bad{ fill:var(--pen); }
.acv8-cnt{ display:grid; gap:5px; margin-top:7px; }
.acv8-cnt > div{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:3px 4px; text-align:center; font-size:.76rem; line-height:1.25; color:var(--graphite); min-width:0; }
.acv8-cnt b{ display:block; font-size:.95rem; color:var(--ink); } .acv8-cnt .acv8-chg{ border-color:var(--fig-k); } .acv8-cnt .acv8-chg b{ color:var(--fig-k); }
.acv8-step{ font-weight:700; font-size:.88rem; color:var(--graphite); }
.acv8-lane{ display:grid; grid-template-columns:78px 1fr; gap:6px; align-items:center; margin-top:5px; font-weight:700; font-size:.78rem; }
.acv8-lane > span small{ display:block; font-weight:500; font-size:.74rem; color:var(--graphite); }
.acv8-cells{ display:grid; gap:2px; } .acv8-cells i{ display:grid; place-items:center; height:26px; border-radius:4px; background:var(--paper); border:1px solid var(--line); font:700 .74rem/1 var(--body); color:var(--ink); }
.acv8-cells i.acv8-run{ background:var(--fig-s); border-color:transparent; color:#fff; } .acv8-cells i.acv8-wt{ border:1.5px dashed var(--pen); color:var(--pen); }
.acv8-cells i.acv8-now{ outline:2px solid var(--ink); outline-offset:0; }
.acv8-strip{ display:flex; height:20px; border-radius:5px; overflow:hidden; border:1px solid var(--line); margin-top:3px; }
.acv8-strip i{ flex:1 1 0; min-width:0; } .acv8-c{ background:var(--fig-s); } .acv8-x{ background:var(--pen); } .acv8-f{ background:color-mix(in srgb, var(--ok) 35%, var(--paper)); }
.acv8-key{ display:flex; gap:4px 12px; flex-wrap:wrap; font-size:.76rem; margin-top:7px; } .acv8-key i{ display:inline-block; width:12px; height:12px; border-radius:3px; margin-right:4px; vertical-align:-1px; }
.acv8-t{ margin-top:8px; } .acv8-t > p{ display:flex; justify-content:space-between; gap:6px; font-size:.79rem; } .acv8-t > p b{ font-size:.82rem; }
@media (prefers-reduced-motion: reduce){ .acv8-svg g, .acv8-bx{ transition:none; } }
`;
  if (!document.getElementById('acv8-css')) { const s = document.createElement('style'); s.id = 'acv8-css'; s.textContent = CSS; document.head.appendChild(s); }
  const cx = (...a) => a.filter(Boolean).join(' ');
  const Tabs = ({ items, v, set }) => html`<div className="acv8-tabs" style=${{ gridTemplateColumns: `repeat(${items.length}, minmax(0,1fr))` }}>${items.map((x, j) => html`<button key=${j} aria-pressed=${String(v === j)} onClick=${() => set(j)}>${x}</button>`)}</div>`;
  // a stepper bar for long runs: a counter in place of the dots
  const Num = ({ n, i, ctl }) => html`<div className="fig-bar"><span className="acv8-step">${i + 1} / ${n}</span><span className="grow"></span>
    <button className="fig-btn" onClick=${() => ctl.go(Math.max(0, i - 1))} disabled=${i === 0} aria-label="Previous step">‹ Back</button>
    <button className="fig-btn" onClick=${() => ctl.go(Math.min(n - 1, i + 1))} disabled=${i === n - 1} aria-label="Next step">Next ›</button>
    <button className="fig-btn" onClick=${ctl.replay} aria-label="Replay">↻</button></div>`;
  const Fg = ({ ar, steps, i, ctl, num, children }) => html`<figure className="fig"><div className="fig-stage"><div className="acv8-w" dir="ltr">${children}</div></div>
    <${Cap} ...${steps[i]} showAr=${ar} />${num ? html`<${Num} n=${steps.length} i=${i} ctl=${ctl} />` : html`<${Bar} steps=${steps} i=${i} ctl=${ctl} />`}</figure>`;
  const Svg = ({ w, h, label, children }) => html`<svg className="acv8-svg" viewBox=${`0 0 ${w} ${h}`} role="img" aria-label=${label}>${children}</svg>`;
  // a line through points with a head at its end (and at its start when both): state '' | 'on' | 'bad'
  const head = (a, b) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L, q = [b[0] - 9 * ux, b[1] - 9 * uy]; return `${b[0]},${b[1]} ${q[0] - 4.6 * uy},${q[1] + 4.6 * ux} ${q[0] + 4.6 * uy},${q[1] - 4.6 * ux}`; };
  const Ar = ({ p, s, dash, both, plain }) => html`<g><polyline className=${cx('acv8-ln', s && 'acv8-' + s)} points=${p.map(x => x.join(',')).join(' ')} strokeDasharray=${dash ? '5 4' : null} />
    ${!plain && html`<polygon className=${cx('acv8-hd', s && 'acv8-' + s)} points=${head(p[p.length - 2], p[p.length - 1])} />`}${both && html`<polygon className=${cx('acv8-hd', s && 'acv8-' + s)} points=${head(p[1], p[0])} />`}</g>`;
  const Tx = ({ x, y, c, end, mid, children }) => html`<text x=${x} y=${y} className=${c ? 'acv8-' + c : null} textAnchor=${mid ? 'middle' : end ? 'end' : null}>${children}</text>`;
  // a box with one, two or three centred lines
  const Bx = ({ x, y, w, h, s, t, sm }) => html`<g><rect className=${cx('acv8-bx', s && 'acv8-' + s)} x=${x} y=${y} width=${w} height=${h} rx="4" />${t.map((l, j) => html`<text key=${j} className=${sm ? 'acv8-sm' : null} x=${x + w / 2} y=${y + h / 2 + 5 + (j - (t.length - 1) / 2) * 16.5} textAnchor="middle">${l}</text>`)}</g>`;
  const Dm = ({ x, y, w, h, s, t }) => html`<g><polygon className=${cx('acv8-bx', s && 'acv8-' + s)} points=${`${x - w / 2},${y} ${x},${y - h / 2} ${x + w / 2},${y} ${x},${y + h / 2}`} /><text x=${x} y=${y + 5} textAnchor="middle">${t}</text></g>`;
  const Cnt = ({ items }) => html`<div className="acv8-cnt" style=${{ gridTemplateColumns: `repeat(${items.length}, minmax(0,1fr))` }}>${items.map(([l, v, on], j) => html`<div key=${j} className=${on ? 'acv8-chg' : ''}><b>${v}</b>${l}</div>`)}</div>`;

  /* ── section 1: control and timing, the five steps of a transfer from a device to the CPU ── */
  const TM = [[0, 1, 'device status?', 'The CPU checks the status of the device: it asks the <b>I/O module</b>, not the device.', 'الـ CPU بيسأل عن حالة الجهاز، وبيسأل الـ <b>I/O module</b> مش الجهاز.'],
    [1, 0, 'status: READY', 'The I/O module <b>returns the status</b> (BUSY or READY).', 'الـ I/O module <b>بيرد بالـ status</b> يا إما BUSY يا إما READY.'],
    [0, 1, 'transfer data!', '<b>If ready</b>, the CPU requests the data transfer.', '<b>لو جاهز</b>، الـ CPU بيطلب نقل البيانات.'],
    [2, 1, 'data', 'The I/O module <b>gets the data from the device</b>.', 'الـ I/O module <b>بيجيب البيانات من الجهاز</b>.'],
    [1, 0, 'data', 'The I/O module <b>transfers the data to the CPU</b>. The CPU never touched the device.', 'الـ I/O module <b>بيبعت البيانات للـ CPU</b>. يعني الـ CPU ماكلمش الجهاز خالص.']];
  function Timing({ ar }) {
    const steps = TM.map(x => ({ en: x[3], ar: x[4] })), [i, ctl] = useSteps(5, 3600), X = [38, 178, 292];
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}><${Svg} w=${330} h=${238} label="Five messages between the CPU, the I/O module and the device">
      ${[['CPU', 4, 68], ['I/O module', 130, 96], ['Device', 260, 66]].map(([t, x, w], j) => html`<${Bx} key=${j} x=${x} y=${2} w=${w} h=${28} t=${[t]} s=${TM[i][0] === j || TM[i][1] === j ? 'on' : ''} />`)}
      ${X.map((x, j) => html`<${Ar} key=${j} p=${[[x, 30], [x, 236]]} plain=${true} />`)}
      ${TM.map(([a, b, t], j) => { const y = 68 + j * 40, l = Math.min(X[a], X[b]), r = Math.max(X[a], X[b]); return html`<g key=${j} className=${j <= i ? '' : 'acv8-off'}><${Ar} p=${[[X[a] + (b > a ? 2 : -2), y], [X[b] + (b > a ? -2 : 2), y]]} s=${j === i ? 'on' : ''} /><${Tx} x=${(l + r) / 2} y=${y - 7} mid=${true} c=${j === i ? 'hot' : 'sm'}>${j + 1}. ${t}</${Tx}></g>`; })}
    </${Svg}></${Fg}>`;
  }

  /* ── section 2: the I/O module diagram, part by part ── */
  const MD = [['The module stands between the <b>system bus</b> (left) and the <b>external devices</b> (right).', 'الـ module واقف بين الـ <b>system bus</b> على الشمال والـ <b>أجهزة</b> على اليمين.'],
    ['<b>Data lines</b> connect to the <b>data registers</b> and the <b>status/control registers</b>.', 'الـ <b>data lines</b> رايحة للـ <b>data registers</b> والـ <b>status/control registers</b>.'],
    ['<b>Address lines</b> and <b>control lines</b> connect to the <b>I/O logic</b>.', 'الـ <b>address lines</b> والـ <b>control lines</b> رايحين للـ <b>I/O logic</b>.'],
    ['The I/O logic is joined to the registers and to <b>one interface logic block for each device</b>.', 'الـ I/O logic متوصل بالـ registers وبـ <b>interface logic لكل جهاز</b>.'],
    ['Each block has three links: <b>data</b> both ways, <b>status</b> in, <b>control</b> out.', 'كل block ليه تلات خطوط: الـ <b>data</b> رايح جاي، والـ <b>status</b> داخل، والـ <b>control</b> خارج.']];
  function Module({ ar }) {
    const steps = MD.map(x => ({ en: x[0], ar: x[1] })), [i, ctl] = useSteps(5, 4200), v = k => i >= k ? '' : 'acv8-off', s = k => i === k ? 'on' : '';
    const dev = (y, k) => html`<g key=${k}><g className=${v(3)}><${Bx} x=${208} y=${y} w=${66} h=${70} t=${['Device', 'interface', 'logic']} sm=${true} s=${i === 3 || i === 4 ? 'on' : ''} /></g>
      <g className=${v(4)}><${Ar} p=${[[274, y + 12], [290, y + 12]]} both=${true} s=${s(4)} /><${Tx} x=${292} y=${y + 17} c="sm">data</${Tx}><${Ar} p=${[[290, y + 35], [274, y + 35]]} s=${s(4)} /><${Tx} x=${292} y=${y + 40} c="sm">status</${Tx}><${Ar} p=${[[274, y + 58], [290, y + 58]]} s=${s(4)} /><${Tx} x=${292} y=${y + 63} c="sm">control</${Tx}></g></g>`;
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}><${Svg} w=${344} h=${236} label="I/O module diagram: registers and I/O logic on the bus side, interface logic on the device side">
      <rect x="62" y="22" width="220" height="210" rx="6" fill="var(--paper-2)" stroke=${i === 0 ? 'var(--fig-k)' : 'var(--graphite)'} strokeWidth=${i === 0 ? 3 : 1.6} />
      <${Tx} x=${2} y=${14} c=${i === 0 ? 'hot' : 'sm'}>System bus</${Tx}><${Tx} x=${172} y=${14} mid=${true} c="sm">I/O module</${Tx}><${Tx} x=${342} y=${14} end=${true} c=${i === 0 ? 'hot' : 'sm'}>Devices</${Tx}>
      <g className=${v(1)}><${Bx} x=${78} y=${30} w=${108} h=${28} t=${['Data registers']} s=${s(1)} /><${Bx} x=${78} y=${68} w=${108} h=${38} t=${['Status/control', 'registers']} sm=${true} s=${s(1)} />
        <${Tx} x=${2} y=${62} c="sm">Data</${Tx}><${Tx} x=${2} y=${78} c="sm">lines</${Tx}><${Ar} p=${[[40, 65], [66, 65], [66, 44], [78, 44]]} s=${s(1)} /><${Ar} p=${[[40, 65], [66, 65], [66, 87], [78, 87]]} s=${s(1)} /></g>
      <g className=${v(2)}><${Bx} x=${108} y=${142} w=${66} h=${82} t=${['I/O', 'logic']} s=${i === 2 || i === 3 ? 'on' : ''} />
        <${Tx} x=${2} y=${150} c="sm">Address</${Tx}><${Ar} p=${[[40, 161], [108, 161]]} both=${true} s=${s(2)} /><${Tx} x=${2} y=${166} c="sm">lines</${Tx}><${Tx} x=${2} y=${199} c="sm">Control</${Tx}><${Ar} p=${[[40, 210], [108, 210]]} both=${true} s=${s(2)} /><${Tx} x=${2} y=${215} c="sm">lines</${Tx}></g>
      <g className=${v(3)}><${Ar} p=${[[130, 106], [130, 142]]} both=${true} s=${s(3)} /><${Ar} p=${[[186, 44], [192, 44], [192, 124], [156, 124], [156, 142]]} both=${true} s=${s(3)} />
        <${Ar} p=${[[174, 188], [208, 188]]} both=${true} s=${s(3)} /><${Ar} p=${[[174, 160], [200, 160], [200, 72], [208, 72]]} both=${true} s=${s(3)} /></g>
      ${dev(36, 0)}${dev(150, 1)}<g className=${v(3)}><${Tx} x=${241} y=${132} mid=${true}>· · ·</${Tx}></g>
    </${Svg}></${Fg}>`;
  }

  /* ── section 4: inside an external device, followed for a printer and a keyboard ── */
  const DV = [['A <b>control signal</b> from the I/O module enters the <b>control logic</b>: it says which function to perform.', 'الـ <b>control signal</b> جاية من الـ I/O module وداخلة على الـ <b>control logic</b>، وبتقول الجهاز يعمل إيه.'],
    ['A <b>status signal</b> goes back to the module: ready or not-ready.', 'الـ <b>status signal</b> راجعة للـ module: جاهز ولا مش جاهز.'],
    ['<b>Data bits</b> go to and from the module through the <b>buffer</b>, which holds them for a while.', 'الـ <b>data bits</b> رايحة جاية من خلال الـ <b>buffer</b>، وهو بيمسكها شوية.'],
    ['The control logic <b>drives</b> the buffer and transducer block.', 'الـ control logic هو اللي <b>بيشغّل</b> الـ buffer والـ transducer.'],
    ['The <b>transducer</b> converts electrical signals to the energy the device uses, and meets the <b>environment</b>.', 'الـ <b>transducer</b> بيحوّل الإشارة الكهربية لشكل الطاقة بتاع الجهاز، وبيتعامل مع <b>البيئة اللي بره</b>.']];
  function Device({ ar }) {
    const steps = DV.map(x => ({ en: x[0], ar: x[1] })), [i, ctl] = useSteps(5, 4200), s = k => i === k ? 'on' : '', v = k => i >= k ? '' : 'acv8-off';
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}><${Svg} w=${330} h=${250} label="Block diagram of an external device: control logic, buffer and transducer">
      <${Tx} x=${165} y=${14} mid=${true} c="dir">I/O module side</${Tx}>
      <rect x="6" y="78" width="318" height="122" rx="6" fill="var(--paper-2)" stroke="var(--graphite)" strokeWidth="1.6" />
      <${Bx} x=${28} y=${108} w=${112} h=${50} t=${['Control', 'logic']} s=${i === 0 || i === 3 ? 'on' : ''} /><${Bx} x=${196} y=${100} w=${108} h=${30} t=${['Buffer']} s=${i === 2 || i === 3 ? 'on' : ''} /><${Bx} x=${196} y=${130} w=${108} h=${44} t=${['Transducer']} s=${i >= 3 ? 'on' : ''} />
      <g><${Tx} x=${48} y=${34} mid=${true} c=${i === 0 ? 'hot' : 'sm'}>control</${Tx}><${Ar} p=${[[52, 40], [52, 108]]} s=${s(0)} /></g>
      <g className=${v(1)}><${Tx} x=${118} y=${34} mid=${true} c=${i === 1 ? 'hot' : 'sm'}>status</${Tx}><${Ar} p=${[[116, 108], [116, 40]]} s=${s(1)} /></g>
      <g className=${v(2)}><${Tx} x=${250} y=${34} mid=${true} c=${i === 2 ? 'hot' : 'sm'}>data bits</${Tx}><${Ar} p=${[[250, 40], [250, 100]]} both=${true} s=${s(2)} /></g>
      <g className=${v(3)}><${Ar} p=${[[140, 133], [196, 133]]} s=${s(3)} /></g>
      <g className=${v(4)}><${Ar} p=${[[250, 174], [250, 224]]} both=${true} s=${s(4)} /><${Tx} x=${250} y=${242} mid=${true} c=${i === 4 ? 'hot' : 'sm'}>environment</${Tx}><${Tx} x=${240} y=${219} end=${true} c="sm">data (device-unique)</${Tx}></g>
    </${Svg}></${Fg}>`;
  }

  /* ── the flowcharts of "Three Techniques for Input of a Block of Data" ──
     kind 0 = (a) programmed, 1 = (b) interrupt-driven, 2 = (c) DMA; seen(part) = is it drawn yet, st(part) = its state */
  const Chart = ({ kind, seen, st }) => {
    const v = k => seen(k) ? '' : 'acv8-off', s = k => st(k) || '', hot = k => s(k) ? 'hot' : 'dir';
    if (kind === 2) return html`<${Svg} w=${332} h=${170} label="Flowchart (c): direct memory access">
      <g className=${v('issue')}><${Bx} x=${6} y=${4} w=${188} h=${50} t=${['Issue Read block', 'command to I/O module']} s=${s('issue')} /><${Tx} x=${202} y=${16} c=${hot('issue')}>CPU → DMA</${Tx}></g>
      <g className=${v('else')}><${Ar} p=${[[194, 36], [222, 36]]} dash=${true} s=${s('else')} /><${Tx} x=${227} y=${36} c=${s('else') ? 'hot' : 'sm'}>Do something</${Tx}><${Tx} x=${227} y=${53} c=${s('else') ? 'hot' : 'sm'}>else</${Tx}></g>
      <g className=${v('int')}><${Ar} p=${[[222, 90], [194, 90]]} dash=${true} s=${s('int')} /><${Tx} x=${227} y=${95} c=${s('int') ? 'hot' : 'sm'}>Interrupt</${Tx}></g>
      <g className=${v('stat')}><${Bx} x=${6} y=${76} w=${188} h=${44} t=${['Read status', 'of DMA module']} s=${s('stat')} /><${Tx} x=${202} y=${116} c=${hot('stat')}>DMA → CPU</${Tx}></g>
      <g className=${v('next')}><${Ar} p=${[[100, 120], [100, 142]]} s=${s('next')} /><${Tx} x=${100} y=${159} mid=${true} c=${s('next') ? 'hot' : 'sm'}>Next instruction</${Tx}></g></${Svg}>`;
    const b = kind === 1, C = 132;
    return html`<${Svg} w=${338} h=${360} label=${b ? 'Flowchart (b): interrupt-driven I/O' : 'Flowchart (a): programmed I/O'}>
      <g className=${v('issue')}><${Bx} x=${52} y=${4} w=${160} h=${40} t=${['Issue Read command', 'to I/O module']} s=${s('issue')} /><${Tx} x=${219} y=${15} c=${hot('issue')}>CPU → I/O</${Tx}></g>
      ${b && html`<g className=${v('else')}><${Ar} p=${[[212, 32], [232, 32]]} dash=${true} s=${s('else')} /><${Tx} x=${235} y=${33} c=${s('else') ? 'hot' : 'sm'}>Do something</${Tx}><${Tx} x=${235} y=${49} c=${s('else') ? 'hot' : 'sm'}>else</${Tx}></g>`}
      ${b && html`<g className=${v('int')}><${Ar} p=${[[232, 72], [212, 72]]} dash=${true} s=${s('int')} /><${Tx} x=${235} y=${77} c=${s('int') ? 'hot' : 'sm'}>Interrupt</${Tx}></g>`}
      <g className=${v('stat')}>${!b && html`<${Ar} p=${[[C, 44], [C, 62]]} s=${s('stat')} />`}<${Bx} x=${52} y=${62} w=${160} h=${38} t=${['Read status', 'of I/O module']} s=${s('stat')} /><${Tx} x=${219} y=${b ? 97 : 86} c=${hot('stat')}>I/O → CPU</${Tx}></g>
      <g className=${v('check')}><${Ar} p=${[[C, 100], [C, 114]]} s=${s('check')} /><${Dm} x=${C} y=${139} w=${160} h=${50} t="Check status" s=${s('check')} />
        <${Ar} p=${[[212, 139], [232, 139]]} /><${Tx} x=${236} y=${136} c="sm">Error</${Tx}><${Tx} x=${236} y=${152} c="sm">condition</${Tx}></g>
      ${!b && html`<g className=${v('wait')}><${Ar} p=${[[52, 139], [30, 139], [30, 53], [C - 2, 53]]} s=${s('wait') ? 'bad' : ''} /><${Tx} x=${34} y=${115} c=${s('wait') ? 'red' : 'sm'}>Not ready</${Tx}></g>`}
      <g className=${v('read')}><${Ar} p=${[[C, 164], [C, 184]]} s=${s('read')} /><${Tx} x=${C + 8} y=${178} c=${s('read') ? 'hot' : 'sm'}>Ready</${Tx}><${Bx} x=${52} y=${184} w=${160} h=${38} t=${['Read word', 'from I/O module']} s=${s('read')} /><${Tx} x=${219} y=${208} c=${hot('read')}>I/O → CPU</${Tx}></g>
      <g className=${v('write')}><${Ar} p=${[[C, 222], [C, 236]]} s=${s('write')} /><${Bx} x=${52} y=${236} w=${160} h=${38} t=${['Write word', 'into memory']} s=${s('write')} /><${Tx} x=${219} y=${260} c=${hot('write')}>CPU → memory</${Tx}></g>
      <g className=${v('done')}><${Ar} p=${[[C, 274], [C, 288]]} s=${s('done')} /><${Dm} x=${C} y=${309} w=${160} h=${42} t="Done?" s=${s('done')} /></g>
      <g className=${v('no')}><${Ar} p=${[[52, 309], [12, 309], [12, 24], [52, 24]]} s=${s('no')} /><${Tx} x=${20} y=${303} c=${s('no') ? 'hot' : 'sm'}>No</${Tx}></g>
      <g className=${v('next')}><${Ar} p=${[[C, 330], [C, 345]]} s=${s('next')} /><${Tx} x=${C + 8} y=${343} c=${s('next') ? 'hot' : 'sm'}>Yes</${Tx}><${Tx} x=${C + 42} y=${356} c=${s('next') ? 'hot' : 'sm'}>Next instruction</${Tx}></g></${Svg}>`;
  };
  // drawing order for the exam: [the parts drawn at this step, English, Arabic]
  const DRAW = [
    [[['issue'], 'Box 1: <b>Issue Read command</b> to I/O module. Write the direction beside it: CPU → I/O.', 'المربع الأول: <b>Issue Read command</b>. واكتب الاتجاه جنبه، من الـ CPU للـ I/O.'],
      [['stat'], 'Box 2: <b>Read status</b> of I/O module. The status comes back: I/O → CPU.', 'المربع التاني: <b>Read status</b>. الحالة راجعة من الـ I/O للـ CPU.'],
      [['check'], 'Diamond: <b>Check status</b>. It has three exits. First one: Error condition.', 'المعيّن: <b>Check status</b>، وليه تلات مخارج. أول واحد هو الـ Error condition.'],
      [['wait'], 'Second exit: <b>Not ready</b>. It returns to <b>read status</b>. This loop is the wasted CPU time.', 'المخرج التاني: <b>Not ready</b>، بيرجع لـ <b>read status</b>. الـ loop دي هي الوقت الضايع.'],
      [['read'], 'Third exit: Ready. Box 3: <b>Read word</b> from I/O module, I/O → CPU.', 'المخرج التالت: Ready، وبعده مربع <b>Read word</b>، من الـ I/O للـ CPU.'],
      [['write'], 'Box 4: <b>Write word into memory</b>, CPU → memory. The CPU moves every word.', 'المربع الرابع: <b>Write word into memory</b>، من الـ CPU للـ memory. يعني هو اللي بينقل كل كلمة.'],
      [['done'], 'Second diamond: <b>Done?</b> Is the whole block in memory?', 'المعيّن التاني: <b>Done?</b> يعني الـ block كله خلص؟'],
      [['no'], '<b>No</b>: the big loop goes back to <b>Issue Read command</b> for the next word.', 'لو <b>No</b>: الـ loop الكبيرة بترجع لـ <b>Issue Read command</b> عشان الكلمة اللي بعدها.'],
      [['next'], '<b>Yes</b>: next instruction. Chart (a) is complete.', 'لو <b>Yes</b>: التعليمة اللي بعدها. كده رسمة (a) كملت.']],
    [[['issue'], 'Box 1 is the same as in (a): <b>Issue Read command</b>, CPU → I/O.', 'المربع الأول زي رسمة (a): <b>Issue Read command</b>، من الـ CPU للـ I/O.'],
      [['else'], 'A <b>dashed</b> arrow goes out: the CPU does <b>something else</b>. No solid arrow down to box 2.', 'سهم <b>متقطع</b> خارج: الـ CPU بيعمل <b>حاجة تانية</b>. ومفيش سهم نازل للمربع التاني.'],
      [['int', 'stat'], 'A <b>dashed</b> arrow comes in: the <b>Interrupt</b>. Then <b>Read status</b>, I/O → CPU.', 'سهم <b>متقطع</b> داخل: الـ <b>Interrupt</b>. وبعده <b>Read status</b>، من الـ I/O للـ CPU.'],
      [['check'], '<b>Check status</b>: only Error and Ready. There is <b>no "Not ready" loop</b>.', 'المعيّن <b>Check status</b>: فيه Error و Ready بس، و<b>مفيش loop للـ Not ready</b>.'],
      [['read'], 'Ready: <b>Read word</b> from I/O module, I/O → CPU.', 'لو Ready: مربع <b>Read word</b>، من الـ I/O للـ CPU.'],
      [['write'], '<b>Write word into memory</b>, CPU → memory. The CPU still moves every word.', 'مربع <b>Write word into memory</b>، من الـ CPU للـ memory. لسه هو اللي بينقل كل كلمة.'],
      [['done'], 'Diamond: <b>Done?</b>', 'المعيّن <b>Done?</b> بيسأل: الـ block خلص؟'],
      [['no'], '<b>No</b>: back to <b>Issue Read command</b>. So there is one interrupt for every word.', 'لو <b>No</b>: ارجع لـ <b>Issue Read command</b>. يعني interrupt مع كل كلمة.'],
      [['next'], '<b>Yes</b>: next instruction. Chart (b) is complete.', 'لو <b>Yes</b>: التعليمة اللي بعدها. كده رسمة (b) كملت.']],
    [[['issue'], 'Box 1: Issue Read <b>block</b> command. The arrow label is CPU → DMA: it goes to the DMA module ‡.', 'المربع الأول: أمر قراية <b>block كامل</b>. والسهم مكتوب عليه من الـ CPU للـ DMA، يعني رايح للـ DMA module ‡.'],
      [['else'], 'Dashed arrow out: the CPU does <b>something else</b> while the DMA moves the whole block.', 'سهم متقطع خارج: الـ CPU بيعمل <b>حاجة تانية</b> والـ DMA بينقل الـ block كله.'],
      [['int', 'stat'], 'Dashed arrow in: <b>one Interrupt</b>. Then <b>Read status of DMA module</b>, DMA → CPU.', 'سهم متقطع داخل: <b>interrupt واحد</b>. وبعده <b>Read status of DMA module</b>، من الـ DMA للـ CPU.'],
      [['next'], '<b>Next instruction</b>. No diamonds, no loops, no word through the CPU.', 'وبعدين <b>Next instruction</b>. مفيش معيّنات ولا loops، ومفيش كلمة عدّت على الـ CPU.']]];
  function DrawRun({ ar, kind, tabs }) {
    const D = DRAW[kind], steps = D.map(d => ({ en: d[1], ar: d[2] })), [i, ctl] = useSteps(D.length, 4200);
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl} num=${true}>${tabs}<${Chart} kind=${kind} seen=${k => D.some((d, j) => j <= i && d[0].includes(k))} st=${k => D[i][0].includes(k) ? 'on' : ''} /></${Fg}>`;
  }
  // run the chart on a small block. busy = how many times the status is "not ready" for each word (our numbers)
  const BUSY = [2, 1];
  function runCpu(kind) {
    const out = [], c = { cmd: 0, chk: 0, int: 0, mem: 0 }, N = BUSY.length, add = (at, en, ar) => out.push({ at, en, ar, c: Object.assign({}, c) });
    for (let w = 1; w <= N; w++) {
      const W = 'word ' + w, A = 'الكلمة رقم ' + w;
      c.cmd++; add('issue', `The CPU issues the read command for ${W}.`, `الـ CPU بيبعت أمر القراية بتاع ${A}.`);
      if (kind === 0) {
        for (let k = 0; k < BUSY[w - 1]; k++) { c.chk++; add('wait', `Read status, check: <b>not ready</b>. Go back and read it again.`, 'قرا الـ status ولقاه <b>مش جاهز</b>، فيرجع يقراه تاني.'); }
      } else {
        add('else', 'The CPU does <b>something else</b> while the module gets the word.', 'الـ CPU بيشتغل في <b>حاجة تانية</b> والـ module بيجيب الكلمة.');
        c.int++; add('int', 'The module is ready: <b>interrupt</b>. The CPU saves its context.', 'الـ module جهز وبعت <b>interrupt</b>. الـ CPU بيحفظ الـ context.');
      }
      c.chk++; add('check', 'Read status, check: <b>ready</b>.', 'قرا الـ status ولقاه <b>جاهز</b>.');
      add('read', `The CPU reads ${W} from the I/O module.`, `الـ CPU بيقرا ${A} من الـ I/O module.`);
      c.mem++; add('write', `The CPU writes ${W} into memory.`, `الـ CPU بيكتب ${A} في الـ memory.`);
      if (w < N) add('no', 'Done? <b>No</b>. Go back for the next word.', 'خلصنا؟ <b>لأ</b>. ارجع عشان الكلمة اللي بعدها.');
    }
    add('next', `Done? <b>Yes</b>. ${N} words, ${c.cmd} commands, ${c.int} interrupts.`, `خلصنا؟ <b>أيوه</b>. الكلمات ${N} والأوامر ${c.cmd} والـ interrupts ${c.int}.`);
    return out;
  }
  const LIT = { wait: ['wait', 'stat'], check: ['stat', 'check'], int: ['int'], no: ['done', 'no'], next: ['done', 'next'] };
  function CpuRun({ ar, kind, tabs }) {
    const R = runCpu(kind), [i, ctl] = useSteps(R.length, 2600), r = R[i], p = i ? R[i - 1].c : { cmd: 0, chk: 0, int: 0, mem: 0 };
    return html`<${Fg} ar=${ar} steps=${R} i=${i} ctl=${ctl} num=${true}>${tabs}<${Chart} kind=${kind} seen=${() => true} st=${k => (LIT[r.at] || [r.at]).includes(k) ? 'on' : ''} />
      <${Cnt} items=${[['commands', r.c.cmd, r.c.cmd !== p.cmd], ['status checks', r.c.chk, r.c.chk !== p.chk], ['interrupts', r.c.int, r.c.int !== p.int], ['in memory', r.c.mem, r.c.mem !== p.mem]]} /></${Fg}>`;
  }
  const tabbed = Parts => function ({ ar }) { const [k, setK] = useState(0), P = Parts[k][1]; return html`<${P} key=${k} ar=${ar} ...${Parts[k][2]} tabs=${html`<${Tabs} items=${Parts.map(x => x[0])} v=${k} set=${setK} />`} />`; };
  const Programmed = tabbed([['Draw it', DrawRun, { kind: 0 }], ['Run it (2 words)', CpuRun, { kind: 0 }]]);
  const Interrupt = tabbed([['Draw it', DrawRun, { kind: 1 }], ['Run it (2 words)', CpuRun, { kind: 1 }]]);

  // the DMA run of the notes' example: read 512 words from device 5 into memory from address 2000
  function DmaRun({ ar, tabs }) {
    const N = 512, S = 2000, L = S + N - 1;
    const R = [['issue', 0, 0, 'The CPU tells the DMA controller <b>four things</b>: read, device 5, start 2000, amount 512.', 'الـ CPU بيقول للـ DMA controller <b>أربع حاجات</b>: قراية، وجهاز 5، والبداية 2000، والعدد 512.'],
      ['else', 1, 0, `Word 1 goes to address ${S}. The CPU is busy with <b>other work</b>.`, `الكلمة الأولى راحت للعنوان ${S}، والـ CPU في <b>شغل تاني</b>.`],
      ['else', 2, 0, `Word 2 goes to address ${S + 1}. The DMA controller counts, not the CPU.`, `الكلمة التانية راحت للعنوان ${S + 1}. اللي بيعدّ هو الـ DMA controller.`],
      ['else', N, 0, `Word ${N} goes to address ${S} + ${N} - 1 = ${L}. The block is complete.`, `الكلمة رقم ${N} راحت للعنوان ${L}. كده الـ block خلص.`],
      ['int', N, 1, 'The DMA controller sends <b>one interrupt</b>: finished.', 'الـ DMA controller بعت <b>interrupt واحد</b>: أنا خلصت.'],
      ['stat', N, 1, 'The CPU reads the status of the DMA module.', 'الـ CPU بيقرا الـ status بتاع الـ DMA module.'],
      ['next', N, 1, `Next instruction. ${N} words, 1 command, 1 interrupt.`, `التعليمة اللي بعدها. الكلمات ${N}، بأمر واحد و interrupt واحد.`]];
    const steps = R.map(r => ({ en: r[3], ar: r[4] })), [i, ctl] = useSteps(R.length, 3800), r = R[i];
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl} num=${true}>${tabs}<${Chart} kind=${2} seen=${() => true} st=${k => k === r[0] ? 'on' : ''} />
      <${Cnt} items=${[['command', 'Read', i === 0], ['device', 5, i === 0], ['start', S, i === 0], ['amount', N, i === 0]]} />
      <${Cnt} items=${[['words moved', r[1], i > 0 && r[1] !== R[i - 1][1]], ['last address', r[1] ? S + r[1] - 1 : '-', i > 0 && r[1] !== R[i - 1][1]], ['interrupts', r[2], i === 4]]} /></${Fg}>`;
  }
  const Dma = tabbed([['Draw it', DrawRun, { kind: 2 }], ['Run it (512 words)', DmaRun, {}]]);

  /* ── section 5: the same block with the three techniques; the device needs 3 ticks for a word (our number) ── */
  function Compare({ ar }) {
    const [n, setN] = useState(8), DEV = 3, total = n * (DEV + 2);
    const rep = (k, m) => Array.from({ length: m }, () => k), each = mid => [].concat(...Array.from({ length: n }, () => ['c', ...rep(mid, DEV), 'c']));
    const dma = ['c', ...rep('f', n * DEV), 'c']; while (dma.length < total) dma.push('f');
    const T3 = [['Programmed', each('x'), n, 0], ['Interrupt-driven', each('f'), n, n], ['DMA', dma, 1, 1]];
    const cnt = (a, k) => a.filter(x => x === k).length, D = T3.map(t => cnt(t[1], 'x')), F = T3.map(t => cnt(t[1], 'f'));
    return html`<figure className="fig"><div className="fig-stage"><div className="acv8-w" dir="ltr">
      <div style=${{ display: 'flex', gap: '8px', alignItems: 'center', justifyContent: 'center' }}><button className="acv8-act" disabled=${n <= 1} onClick=${() => setN(n - 1)} aria-label="One word less">−</button><b style=${{ minWidth: '118px', textAlign: 'center' }}>block of ${n} word${n > 1 ? 's' : ''}</b><button className="acv8-act" disabled=${n >= 10} onClick=${() => setN(n + 1)} aria-label="One word more">+</button></div>
      ${T3.map(([t, s, c, q]) => html`<div key=${t} className="acv8-t"><p><b>${t}</b><span>${c} command${c > 1 ? 's' : ''}, ${q} interrupt${q === 1 ? '' : 's'}</span></p><div className="acv8-strip">${s.map((k, j) => html`<i key=${j} className=${'acv8-' + k}></i>`)}</div></div>`)}
      <div className="acv8-key"><span><i className="acv8-c"></i>CPU on I/O</span><span><i className="acv8-x"></i>CPU waits</span><span><i className="acv8-f"></i>other work</span></div>
    </div></div><${Cap} en=${`Each strip is the CPU's time. It wastes <b>${D[0]}</b> of ${total} ticks with programmed I/O and none with the other two. Free for other work: ${F[1]} with interrupts, <b>${F[2]}</b> with DMA. (Ours: 3 ticks a word for the device.)`}
      ar=${`كل شريط هو وقت الـ CPU. الـ programmed بيضيّع <b>${D[0]}</b> من ${total}. والفاضي لشغل تاني ${F[1]} مع الـ interrupts و <b>${F[2]}</b> مع الـ DMA. (الأرقام من عندنا.)`} showAr=${ar} /></figure>`;
  }

  /* ── section 8: two interrupts, two priorities: a tiny scheduler works out who runs ── */
  const JOBS = { printer: { pr: 1, d: 3 }, disk: { pr: 2, d: 2 } }, NM = { program: 'program', printer: 'printer routine', disk: 'disk routine' };
  function sched(at) {
    const left = { printer: JOBS.printer.d, disk: JOBS.disk.d }, out = [], T = 7;
    for (let t = 0; t < T; t++) {
      const ready = Object.keys(at).filter(j => at[j] <= t && left[j] > 0).sort((a, b) => JOBS[b].pr - JOBS[a].pr), run = ready[0] || 'program', wait = ready.slice(1), prev = t ? out[t - 1].run : 'program', came = Object.keys(at).find(j => at[j] === t);
      if (run !== 'program') left[run]--;
      out.push({ run, wait, prev, came });
    }
    return out;
  }
  function PrioRun({ ar, at, tabs }) {
    const S = sched(at), steps = S.map(x => {
      if (x.came && x.run === x.came) return x.prev === 'program' ? { en: `The <b>${x.came}</b> interrupts the program. Save the context, start its routine.`, ar: `الـ <b>${x.came}</b> قاطع البرنامج. احفظ الـ context وابدأ الـ routine بتاعته.` } : { en: `The <b>${x.came}</b> has higher priority: it <b>interrupts the ${NM[x.prev]}</b>. Save the context again.`, ar: `الـ <b>${x.came}</b> أعلى priority، <b>فقاطع الـ ${x.prev}</b>. احفظ الـ context تاني.` };
      if (x.came) return { en: `The <b>${x.came}</b> interrupts too, but its priority is lower: it <b>waits</b>.`, ar: `الـ <b>${x.came}</b> بعت interrupt هو كمان، بس الـ priority بتاعته أقل، <b>فيستنى</b>.` };
      if (x.run !== x.prev) return x.run === 'program' ? { en: 'All routines are done. Restore the context, the <b>program</b> continues.', ar: 'كله خلص. رجّع الـ context، و<b>البرنامج</b> يكمّل.' } : { en: `The ${x.prev} is done. Now the <b>${NM[x.run]}</b> ${at[x.run] < at[x.prev] ? 'continues' : 'starts'}.`, ar: `الـ ${x.prev} خلص. دلوقتي الـ <b>${x.run}</b> ${at[x.run] < at[x.prev] ? 'يكمّل' : 'يبدأ'}.` };
      return { en: `The <b>${NM[x.run]}</b> runs.`, ar: x.run === 'program' ? 'اللي شغال <b>البرنامج</b>.' : `اللي شغال الـ routine بتاعة الـ <b>${x.run}</b>.` };
    }), [i, ctl] = useSteps(steps.length, 3000);
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl} num=${true}>${tabs}
      ${[['disk', 'Disk', 'high priority'], ['printer', 'Printer', 'low priority'], ['program', 'Program', 'no interrupt']].map(([k, t, n]) => html`<div key=${k} className="acv8-lane"><span>${t}<small>${n}</small></span><div className="acv8-cells" style=${{ gridTemplateColumns: `repeat(${S.length}, minmax(0,1fr))` }}>${S.map((x, j) => html`<i key=${j} className=${cx(j <= i && x.run === k && 'acv8-run', j <= i && x.wait.includes(k) && 'acv8-wt', j === i && 'acv8-now')}>${j <= i ? (x.wait.includes(k) ? '…' : x.came === k ? 'int' : '') : ''}</i>`)}</div></div>`)}
      <p style=${{ marginTop: '8px', textAlign: 'center', fontWeight: 700 }}>CPU now: ${NM[S[i].run]}</p><p style=${{ textAlign: 'center', fontSize: '.76rem', color: 'var(--graphite)' }}>int = interrupt arrives, … = waits (times are ours)</p></${Fg}>`;
  }
  const Priority = tabbed([['Printer, then disk', PrioRun, { at: { printer: 1, disk: 2 } }], ['Disk, then printer', PrioRun, { at: { disk: 1, printer: 2 } }]]);

  /* ── section 10: the three DMA configurations; hops on the system bus are counted from the route ── */
  // bx: [id, text, x, y, width]; wires: [points]; hops: [route points, uses the system bus?, boxes lit]
  const BUS = [
    { nm: 'Single bus, detached DMA', h: 92, bars: [[4, 326, 26, 'System bus', 1]],
      bx: [['cpu', 'Processor', 4, 48, 76], ['dma', 'DMA', 90, 48, 48], ['io', 'I/O', 148, 48, 40], ['io2', 'I/O', 212, 48, 40], ['mem', 'Memory', 262, 48, 64]], dots: [200, 66],
      w: [[42, 26, 48], [114, 26, 48], [168, 26, 48], [232, 26, 48], [294, 26, 48]],
      hops: [[[[168, 48], [168, 26], [114, 26], [114, 48]], true, ['io', 'dma']], [[[114, 48], [114, 26], [294, 26], [294, 48]], true, ['dma', 'mem']]] },
    { nm: 'Single bus, integrated DMA', h: 152, bars: [[4, 326, 26, 'System bus', 1]],
      bx: [['cpu', 'Processor', 4, 48, 76], ['dma0', 'DMA', 90, 48, 48], ['io0', 'I/O', 90, 76, 48], ['dma', 'DMA', 172, 48, 56], ['io', 'I/O', 152, 112, 44], ['io2', 'I/O', 206, 112, 44], ['mem', 'Memory', 262, 48, 64]],
      w: [[42, 26, 48], [114, 26, 48], [200, 26, 48], [294, 26, 48]], x: [[[200, 76], [174, 112]], [[200, 76], [228, 112]]],
      hops: [[[[174, 112], [200, 76]], false, ['io', 'dma']], [[[200, 48], [200, 26], [294, 26], [294, 48]], true, ['dma', 'mem']]] },
    { nm: 'Separate I/O bus', h: 168, bars: [[4, 326, 26, 'System bus', 1], [60, 300, 108, 'I/O bus', 0]],
      bx: [['cpu', 'Processor', 4, 48, 76], ['dma', 'DMA', 136, 48, 56], ['mem', 'Memory', 262, 48, 64], ['io', 'I/O', 74, 130, 44], ['io2', 'I/O', 158, 130, 44], ['io3', 'I/O', 242, 130, 44]],
      w: [[42, 26, 48], [164, 26, 48], [294, 26, 48], [164, 76, 108], [96, 108, 130], [180, 108, 130], [264, 108, 130]],
      hops: [[[[96, 130], [96, 108], [164, 108], [164, 76]], false, ['io', 'dma']], [[[164, 48], [164, 26], [294, 26], [294, 48]], true, ['dma', 'mem']]] }];
  const uses = b => b.hops.filter(h => h[1]).length;
  const BTX = [['Processor, DMA, all I/O modules and memory hang on <b>one bus</b>.', 'الـ processor والـ DMA والـ I/O والـ memory كلهم على <b>bus واحد</b>.'],
    ['The I/O modules are attached to the <b>DMA module itself</b>. One controller may support more than one device.', 'الـ I/O متوصل <b>بالـ DMA نفسه</b>. والـ controller ممكن يخدم أكتر من جهاز.'],
    ['The I/O modules are on their <b>own bus</b>, behind the DMA. It supports all DMA enabled devices.', 'الـ I/O على <b>bus لوحده</b> ورا الـ DMA، وبيخدم كل الأجهزة اللي بتدعم الـ DMA.']];
  function BusRun({ ar, k, tabs }) {
    const b = BUS[k], n = uses(b), H1 = b.hops[0][1];
    const steps = [{ en: BTX[k][0], ar: BTX[k][1] },
      { en: H1 ? 'Hop 1, <b>I/O to DMA</b>: over the system bus. The CPU is suspended.' : 'Hop 1, <b>I/O to DMA</b>: the system bus is <b>not used</b>, the CPU can work.', ar: H1 ? 'النقلة الأولى <b>من الـ I/O للـ DMA</b>: على الـ system bus، فالـ CPU واقف.' : 'النقلة الأولى <b>من الـ I/O للـ DMA</b>: الـ system bus <b>مش مستخدم</b>، والـ CPU شغال.' },
      { en: 'Hop 2, <b>DMA to memory</b>: over the system bus. The CPU is suspended.', ar: 'النقلة التانية <b>من الـ DMA للـ memory</b>: على الـ system bus، فالـ CPU واقف.' },
      { en: `One word: bus used <b>${n === 1 ? 'once' : 'twice'}</b>, CPU suspended <b>${n === 1 ? 'once' : 'twice'}</b>. For 100 words: 100 × ${n} = ${100 * n}.`, ar: `الكلمة الواحدة بتستخدم الـ bus <b>${n === 1 ? 'مرة' : 'مرتين'}</b>، والـ CPU بيقف <b>${n === 1 ? 'مرة' : 'مرتين'}</b>. ولـ 100 كلمة يبقى ${100 * n}.` }];
    const [i, ctl] = useSteps(4, 4200), hop = i === 1 || i === 2 ? b.hops[i - 1] : null, sus = !!(hop && hop[1]), used = b.hops.slice(0, i).filter(h => h[1]).length;
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>${tabs}<p style=${{ textAlign: 'center', fontWeight: 700, marginBottom: '4px' }}>${b.nm}</p>
      <div style=${{ minHeight: '136px', display: 'grid', alignItems: 'center' }}><${Svg} w=${330} h=${b.h} label=${b.nm}>
      ${b.bars.map(([x1, x2, y, t], j) => html`<g key=${'b' + j}><line x1=${x1} x2=${x2} y1=${y} y2=${y} stroke="var(--ink)" strokeWidth="4" /><${Tx} x=${j ? 224 : 4} y=${y - 8} c="sm">${t}</${Tx}></g>`)}
      ${b.w.map(([x, y1, y2], j) => html`<line key=${'w' + j} x1=${x} x2=${x} y1=${y1} y2=${y2} className="acv8-ln" />`)}${(b.x || []).map((p, j) => html`<${Ar} key=${'x' + j} p=${p} plain=${true} />`)}
      ${b.bx.map(([id, t, x, y, w]) => html`<${Bx} key=${id} x=${x} y=${y} w=${w} h=${28} t=${[t]} s=${id === 'cpu' && sus ? 'bad' : hop && hop[2].includes(id) ? 'on' : ''} />`)}
      ${b.dots && html`<${Tx} x=${b.dots[0]} y=${b.dots[1]} mid=${true}>··</${Tx}>`}${hop && html`<${Ar} p=${hop[0]} s="on" />`}</${Svg}></div>
      <${Cnt} items=${[['system bus uses', used, sus], ['CPU suspended', used, sus], ['CPU now', sus ? 'waits' : 'free', sus]]} /></${Fg}>`;
  }
  const Buses = tabbed([['1. Detached', BusRun, { k: 0 }], ['2. Integrated', BusRun, { k: 1 }], ['3. I/O bus', BusRun, { k: 2 }]]);

  window.FIGS = Object.assign(window.FIGS || {}, { 'ac-8-timing': Timing, 'ac-8-module': Module, 'ac-8-device': Device, 'ac-8-compare': Compare, 'ac-8-programmed': Programmed, 'ac-8-interrupt': Interrupt, 'ac-8-priority': Priority, 'ac-8-dma': Dma, 'ac-8-buses': Buses });
})();

/* ── part L9 ── */
// Computer Architecture visuals, Lecture 9 (computer arithmetic): sign-magnitude bits, the 4-bit number circle with overflow, the add/subtract hardware,
// multiplication by hand, the multiplier block diagram drawn arrow by arrow, its flowchart running, a step-through C A Q M multiplier for any two numbers up to 31, the binary point.
// Every row, sum, carry and value is computed here from the chosen numbers; the examples are the lecture's and the exams'.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap } = window.FIGKIT;
  const CSS = `
.acv9-ch{ display:grid; gap:5px; margin:0 0 9px; direction:ltr; }
.acv9-ch button, .acv9-num button{ min-width:0; min-height:34px; padding:2px; font:700 .84rem/1.1 var(--body); border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.acv9-ch button[aria-pressed="true"]{ background:var(--fig-s, var(--s-os)); border-color:transparent; color:#fff; }
.acv9-nums{ display:grid; grid-template-columns:1fr 1fr; gap:10px; margin:0 0 9px; direction:ltr; }
.acv9-num{ display:grid; grid-template-columns:auto 30px minmax(0,1fr) 30px; gap:4px; align-items:center; font:700 .88rem/1 var(--mono); color:var(--ink); }
.acv9-num input{ width:100%; min-width:0; height:34px; box-sizing:border-box; text-align:center; font:700 1rem/1 var(--mono); border:1.5px solid var(--line); border-radius:8px; background:var(--paper); color:var(--ink); padding:0; }
.acv9-reg{ display:flex; justify-content:center; gap:9px; direction:ltr; margin:0 0 7px; }
.acv9-rg{ display:grid; gap:3px; justify-items:center; } .acv9-rg > b{ font:700 .84rem/1 var(--body); color:var(--graphite); }
.acv9-bits{ display:flex; gap:2px; }
.acv9-bits i, .acv9-bits button{ font:700 1rem/1 var(--mono); width:20px; height:28px; display:grid; place-items:center; border:1.5px solid var(--line); border-radius:5px; background:var(--paper); color:var(--ink); padding:0; font-style:normal; }
.acv9-bits.w i, .acv9-bits.w button{ width:29px; height:34px; } .acv9-bits button{ cursor:pointer; }
.acv9-bits .on{ border-color:var(--fig-k, var(--k-os)); color:var(--fig-k, var(--k-os)); box-shadow:0 0 0 1px var(--fig-k, var(--k-os)); }
.acv9-bits .neg{ border-color:var(--pen); color:var(--pen); } .acv9-bits .q0{ border-bottom-width:4px; border-bottom-color:var(--fig-k, var(--k-os)); }
.acv9-tb{ display:grid; direction:ltr; border:1.5px solid var(--line); border-radius:8px; overflow:hidden; background:var(--paper); font:600 .84rem/1 var(--mono); color:var(--ink); max-width:380px; margin:0 auto; }
.acv9-tb > div{ display:grid; grid-template-columns:24px 1fr 1fr 1fr 1.35fr; min-height:21px; align-items:center; text-align:center; border-top:1px solid var(--line); } .acv9-tb > div:first-child{ border-top:0; color:var(--graphite); font-family:var(--body); }
.acv9-tb > div.cur{ background:color-mix(in srgb, var(--fig-k, var(--k-os)) 16%, var(--paper)); } .acv9-tb span:last-child{ font-family:var(--body); font-size:.8rem; }
.acv9-big{ margin:8px 0 0; text-align:center; direction:ltr; font:700 1rem/1.4 var(--mono); color:var(--ink); min-height:1.4em; } .acv9-big.s{ font-size:.86rem; } .acv9-big b{ color:var(--fig-k, var(--k-os)); }
.acv9-hand{ display:grid; justify-content:center; direction:ltr; gap:1px 2px; font:700 1.05rem/25px var(--mono); color:var(--ink); text-align:center; }
.acv9-hand span{ height:25px; } .acv9-hand .top{ border-top:2px solid var(--ink); } .acv9-hand .hot{ color:var(--fig-k, var(--k-os)); } .acv9-hand .dim{ color:var(--graphite); } .acv9-hand .off{ visibility:hidden; }
.acv9-hand .nt{ font:600 .8rem/25px var(--body); text-align:left; padding-left:8px; color:var(--graphite); white-space:nowrap; }
.acv9-bx{ fill:var(--paper); stroke:var(--ink); stroke-width:1.8; } .acv9-bx.on{ stroke:var(--fig-k, var(--k-os)); stroke-width:3; } .acv9-bx.bad{ stroke:var(--pen); stroke-width:3; }
.acv9-ln{ fill:none; stroke:var(--graphite); stroke-width:1.8; } .acv9-ln.on{ stroke:var(--fig-k, var(--k-os)); stroke-width:3; } .acv9-hd{ fill:var(--graphite); stroke:none; } .acv9-hd.on{ fill:var(--fig-k, var(--k-os)); }
.acv9-t{ font:600 14.5px var(--body); text-anchor:middle; } .acv9-m{ font:700 15px var(--mono); text-anchor:middle; } .fig svg .acv9-g{ fill:var(--graphite); } .fig svg .acv9-k{ fill:var(--fig-k, var(--k-os)); } .fig svg .acv9-r{ fill:var(--pen); }
.acv9-p{ transition:opacity .35s ease; } .acv9-p.off{ opacity:.1; }
.acv9-cnt{ font:700 .88rem/1 var(--mono); color:var(--graphite); }
`;
  if (!document.getElementById('acv9-css')) { const s = document.createElement('style'); s.id = 'acv9-css'; s.textContent = CSS; document.head.appendChild(s); }
  const B = s => `<bdi dir="ltr">${s}</bdi>`, bin = (x, n) => (x >>> 0).toString(2).padStart(n, '0').slice(-n), sg = x => (x < 0 ? '-' : x ? '+' : '') + Math.abs(x);
  const Chips = ({ items, on, pick, cols }) => html`<div className="acv9-ch" style=${{ gridTemplateColumns: `repeat(${cols || items.length}, minmax(0,1fr))` }}>${items.map((s, j) => html`<button type="button" key=${j} aria-pressed=${String(on === j)} onClick=${() => pick(j)}>${s}</button>`)}</div>`;
  const Frame = ({ children, en, a, ar, bar }) => html`<figure className="fig"><div className="fig-stage">${children}</div><${Cap} en=${en} ar=${a} showAr=${ar} />${bar}</figure>`;
  // the kit's step bar with a counter in place of dots: these traces have up to 20 steps
  const SBar = ({ n, i, ctl }) => html`<div className="fig-bar"><span className="acv9-cnt" aria-hidden="true">${i + 1}/${n}</span><span className="grow"></span>
    <button type="button" className="fig-btn" onClick=${() => ctl.go(Math.max(0, i - 1))} disabled=${i === 0} aria-label="Previous step">‹ Back</button>
    <button type="button" className="fig-btn" onClick=${() => ctl.go(Math.min(n - 1, i + 1))} disabled=${i === n - 1} aria-label="Next step">Next ›</button>
    <button type="button" className="fig-btn" onClick=${ctl.replay}>↻ Replay</button></div>`;
  // a whole number with minus and plus buttons; typed text is read digit by digit
  function Num({ name, v, min = 0, max, set }) {
    const [txt, setTxt] = useState(null), put = x => { setTxt(null); set(Math.max(min, Math.min(max, x))); };
    const read = s => { const neg = min < 0 && s.trim()[0] === '-', d = s.replace(/[^0-9]/g, '').slice(0, 3); if (!d) return setTxt(neg ? '-' : ''); put((neg ? -1 : 1) * parseInt(d, 10)); };
    return html`<div className="acv9-num"><span>${name}</span><button type="button" aria-label=${name + ' minus 1'} onClick=${() => put(v - 1)}>−</button><input type="text" inputMode=${min < 0 ? 'text' : 'numeric'} aria-label=${name + ', from ' + min + ' to ' + max} value=${txt === null ? String(v) : txt} onInput=${e => read(e.target.value)} onChange=${() => {}} onBlur=${() => setTxt(null)} /><button type="button" aria-label=${name + ' plus 1'} onClick=${() => put(v + 1)}>+</button></div>`;
  }
  // a line through points with an arrow head at its end
  const Ln = ({ p, on, head = true }) => { const [x, y] = p[p.length - 1], [u, v] = p[p.length - 2], L = Math.hypot(x - u, y - v) || 1, dx = (x - u) / L, dy = (y - v) / L, bx = x - dx * 9, by = y - dy * 9;
    return html`<g><path className=${'acv9-ln' + (on ? ' on' : '')} d=${'M' + p.slice(0, -1).map(q => q.join(' ')).join('L') + 'L' + (head ? [x - dx * 6, y - dy * 6] : [x, y]).join(' ')} />${head && html`<path className=${'acv9-hd' + (on ? ' on' : '')} d=${`M${x} ${y}L${bx - dy * 5} ${by + dx * 5}L${bx + dy * 5} ${by - dx * 5}Z`} />`}</g>`; };
  const Bx = ({ x, y, w, h, on, bad, rx = 5, t = [], mono, dy = 18 }) => html`<g><rect className=${'acv9-bx' + (bad ? ' bad' : on ? ' on' : '')} x=${x} y=${y} width=${w} height=${h} rx=${rx} />${t.map((s, i) => html`<text key=${i} className=${mono ? 'acv9-m' : 'acv9-t'} x=${x + w / 2} y=${y + h / 2 + 5 - (t.length - 1) * dy / 2 + i * dy}>${s}</text>`)}</g>`;
  const P = ({ on, children }) => html`<g className=${'acv9-p' + (on ? '' : ' off')}>${children}</g>`;
  // the multiplication of the lecture: every row of the C A Q M table
  const trace = (m, q, n) => { const R = [{ C: 0, A: 0, Q: q, step: 'Start', cyc: 0 }], k = 1 << n; let C = 0, A = 0, Q = q;
    for (let c = 1; c <= n; c++) { if (Q & 1) { const s = A + m; C = s >= k ? 1 : 0; A = s % k; R.push({ C, A, Q, step: 'Add', cyc: c }); } Q = (Q >> 1) | ((A & 1) << (n - 1)); A = (A >> 1) | (C << (n - 1)); C = 0; R.push({ C, A, Q, step: 'Shift', cyc: c }); }
    return R; };
  const wid = (...v) => Math.max(4, ...v.map(x => x.toString(2).length));

  /* ── section 2: sign-magnitude ── */
  function SignMag({ ar }) {
    const [b, setB] = useState([1, 0, 0, 1, 0, 0, 1, 0]), mag = b.slice(1).reduce((a, x) => a * 2 + x, 0), v = (b[0] ? '-' : '+') + mag, SET = [['+18', 18], ['-18', 146], ['+0', 0], ['-0', 128]], code = b.reduce((a, x) => a * 2 + x, 0);
    const sum = b.slice(1).map((x, i) => x ? 64 >> i : 0).filter(Boolean).join(' + ') || '0', z = mag === 0;
    return html`<${Frame} ar=${ar} en=${z ? `The magnitude is 0, and the sign bit still says ${b[0] ? 'minus' : 'plus'}: this is <b>${v}</b>. Two codes for one zero.` : `Sign bit ${b[0]}: <b>${b[0] ? 'negative' : 'positive'}</b>. The other seven bits: ${sum}${/\+/.test(sum) ? ' = ' + mag : ''}. Tap any bit.`} a=${z ? `القيمة صفر والـ sign bit لسه بيقول ${b[0] ? 'سالب' : 'موجب'}: ده ${B('<b>' + v + '</b>')}. يعني كودين لصفر واحد.` : `الـ sign bit بـ ${b[0]} يعني <b>${b[0] ? 'سالب' : 'موجب'}</b>. وباقي الـ bits بتقول ${mag}. دوس على أي bit.`}>
      <${Chips} items=${SET.map(x => x[0])} on=${SET.findIndex(x => x[1] === code)} pick=${j => setB([...bin(SET[j][1], 8)].map(Number))} />
      <div className="acv9-reg"><div className="acv9-rg"><b>Sign</b><div className="acv9-bits w"><button type="button" className=${b[0] ? 'neg' : 'on'} aria-label=${'Sign bit = ' + b[0]} onClick=${() => setB(b.map((x, i) => i ? x : 1 - x))}>${b[0]}</button></div></div>
        <div className="acv9-rg"><b>Magnitude</b><div className="acv9-bits w">${b.slice(1).map((x, i) => html`<button type="button" key=${i} className=${x ? 'on' : ''} aria-label=${'Bit worth ' + (64 >> i) + ' = ' + x} onClick=${() => setB(b.map((q, j) => j === i + 1 ? 1 - q : q))}>${x}</button>`)}</div></div></div>
      <p className="acv9-big">${b.join('')} = <b>${v}</b></p></${Frame}>`;
  }

  /* ── section 3: twos complement on a circle. 4 bits hold -8 to +7; crossing from +7 to -8 is the overflow ── */
  const WH = [[7, -2, '7 - 2'], [2, -7, '2 - 7'], [5, 4, '5 + 4'], [-5, -4, '-5 - 4']];
  function Wheel({ ar }) {
    const [k, setK] = useState(0), [a, b, name] = WH[k], n = Math.abs(b) + 2, [i0, ctl] = useSteps(n, 900), i = Math.min(i0, n - 1), moved = Math.min(i, Math.abs(b)), d = Math.sign(b), at = a + d * moved, done = i === n - 1, r = a + b, of = r > 7 || r < -8, crossed = at > 7 || at < -8, sh = ((at + 8) % 16 + 16) % 16 - 8;
    const xy = (v, R) => { const t = (v * 22.5 - 90) * Math.PI / 180; return [155 + R * Math.cos(t), 121 + R * Math.sin(t)]; }, seg = Array.from({ length: moved + 1 }, (_, j) => xy(a + d * j, 82));
    const add = `${bin(a, 4)} + ${bin(b, 4)} = ${(a & 15) + (b & 15) > 15 ? '(1)' : ''}${bin(r, 4)}`;
    const en = done ? (of ? `${add} reads ${sg(sh)}, but the answer is ${r}: <b>overflow</b>. Same signs in, opposite sign out.` : `${add} reads <b>${sg(sh)}</b>, correct. We never crossed the red gap.`) : i === 0 ? `Start at ${sg(a)} = ${bin(a, 4)}. ${b < 0 ? 'Adding a negative number moves back' : 'Adding a positive number moves forward'}, ${Math.abs(b)} places.` : crossed ? `At ${bin(at, 4)}. We <b>crossed the red gap</b> between +7 and -8.` : `At ${bin(at, 4)} = ${sg(sh)}.`;
    const am = done ? (of ? `العملية ${B(add)} بتتقري ${B(sg(sh))}، والصح ${B(r)}: يعني <b>overflow</b>. الرقمين نفس الإشارة والناتج عكسهم.` : `العملية ${B(add)} بتتقري <b>${B(sg(sh))}</b> وده صح. ماعديناش على الخط الأحمر.`) : i === 0 ? `ابدأ من ${B(sg(a) + ' = ' + bin(a, 4))} و${b < 0 ? 'ارجع لورا' : 'امشي لقدام'} ${Math.abs(b)} خطوات.` : crossed ? `وصلنا ${B(bin(at, 4))}. <b>عدّينا الخط الأحمر</b> اللي بين ${B('+7')} و ${B('-8')}.` : `وصلنا ${B(bin(at, 4) + ' = ' + sg(sh))}.`;
    return html`<${Frame} ar=${ar} en=${en} a=${am} bar=${html`<${SBar} n=${n} i=${i} ctl=${ctl} />`}>
      <${Chips} items=${WH.map(x => x[2])} on=${k} pick=${j => { setK(j); ctl.go(0); }} />
      <svg viewBox="0 0 310 244" style=${{ maxWidth: '330px' }} role="img" aria-label=${'The sixteen 4-bit codes on a circle, ' + name}>
        <circle cx="155" cy="121" r="82" className="acv9-ln" /><path d=${`M${xy(7.5, 40).join(' ')}L${xy(7.5, 119).join(' ')}`} style=${{ stroke: 'var(--pen)', strokeWidth: 3, strokeDasharray: '5 4' }} />
        ${moved > 0 && html`<path className="acv9-ln on" style=${{ strokeWidth: 6 }} d=${'M' + seg.map(q => q.join(' ')).join('L')} />`}
        ${Array.from({ length: 16 }, (_, j) => { const v = j - 8, [x, y] = xy(v, 106), [u, w] = xy(v, 60), [c, e] = xy(v, 82), on = v === sh; return html`<g key=${j}><circle cx=${c} cy=${e} r=${on ? 9 : 4} style=${{ fill: on ? (crossed ? 'var(--pen)' : 'var(--fig-k, var(--k-os))') : 'var(--graphite)' }} /><text x=${x} y=${y + 5} className=${'acv9-m' + (on ? ' acv9-k' : '')}>${bin(v, 4)}</text><text x=${u} y=${w + 5} className=${'acv9-t' + (on ? ' acv9-k' : ' acv9-g')}>${v}</text></g>`; })}
        <text x="155" y="126" className="acv9-m">${name}</text></svg></${Frame}>`;
  }

  /* ── section 4: the hardware for addition and subtraction ── */
  function AddSub({ ar }) {
    const [op, setOp] = useState(1), [a, setA] = useState(7), [b, setB] = useState(2), [i, ctl] = useSteps(5, 2600);
    const eb = op ? (16 - (b & 15)) & 15 : b & 15, raw = (a & 15) + eb, res = raw & 15, val = res > 7 ? res - 16 : res, tru = op ? a - b : a + b, of = tru !== val, name = `${a} ${op ? '-' : '+'} ${b < 0 ? '(' + b + ')' : b}`, set = f => v => { f(v); ctl.go(0); };
    const S = [
      [`The registers hold the two numbers: A = ${bin(a, 4)}, B = ${bin(b, 4)}. We want <b>${name}</b>.`, `الـ registers فيها الرقمين: ${B(`A = ${bin(a, 4)}, B = ${bin(b, 4)}`)} وعايزين ${B('<b>' + name + '</b>')}.`],
      [`B goes out on <b>two paths</b>. The complementer makes its twos complement: ${bin((16 - (b & 15)) & 15, 4)}.`, `الـ B طالع من <b>طريقين</b>. والـ complementer بيجيب الـ twos complement: ${B(bin((16 - (b & 15)) & 15, 4))}.`],
      [op ? '<b>SW is set to subtract:</b> it passes the complement of B.' : '<b>SW is set to add:</b> it passes B itself.', op ? 'الـ <b>SW على الطرح</b>: بيعدّي الـ complement بتاع B.' : 'الـ <b>SW على الجمع</b>: بيعدّي B زي ما هو.'],
      [`The adder adds: ${bin(a, 4)} + ${bin(eb, 4)} = ${raw > 15 ? '(1)' : ''}${bin(res, 4)}.${raw > 15 ? ' The carry out is dropped.' : ''}`, `الـ adder بيجمع: ${B(`${bin(a, 4)} + ${bin(eb, 4)} = ${raw > 15 ? '(1)' : ''}${bin(res, 4)}`)}.${raw > 15 ? ' والـ carry بيترمي.' : ''}`],
      [of ? `The result goes back to A and reads ${val}, not ${tru}. <b>OF = 1: overflow.</b>` : `The result goes back to the <b>A register</b>: ${bin(res, 4)} = <b>${val}</b>. OF = 0.`, of ? `الناتج رجع لـ A وبيتقري ${B(val)} مش ${B(tru)}. <b>الـ OF بقى 1: overflow.</b>` : `الناتج رجع للـ <b>A register</b>: ${B(`${bin(res, 4)} = <b>${val}</b>`)} والـ OF بصفر.`]];
    return html`<${Frame} ar=${ar} en=${S[i][0]} a=${S[i][1]} bar=${html`<${SBar} n=${5} i=${i} ctl=${ctl} />`}>
      <${Chips} items=${['A + B', 'A - B']} on=${op} pick=${set(setOp)} />
      <div className="acv9-nums"><${Num} name="A" v=${a} min=${-8} max=${7} set=${set(setA)} /><${Num} name="B" v=${b} min=${-8} max=${7} set=${set(setB)} /></div>
      <svg viewBox="0 0 310 204" style=${{ maxWidth: '350px' }} role="img" aria-label="B register, complementer, switch SW, adder, A register and the overflow bit OF">
        <${Ln} p=${[[60, 38], [60, 112]]} on=${i >= 1 && !(op && i >= 2)} /><${Ln} p=${[[122, 38], [122, 58]]} on=${i >= 1 && (op || i < 2)} /><${Ln} p=${[[122, 88], [122, 112]]} on=${i >= 1 && (op || i < 2)} />
        <${Ln} p=${[[90, 142], [90, 162]]} on=${i >= 2} /><${Ln} p=${[[230, 38], [230, 162]]} on=${i >= 3} /><${Ln} p=${[[268, 179], [303, 179], [303, 22], [289, 22]]} on=${i >= 4} /><${Ln} p=${[[62, 179], [42, 179]]} on=${i >= 4} />
        <${Bx} x=${44} y=${6} w=${98} h=${32} mono=${true} t=${['B ' + bin(b, 4)]} on=${i === 0} /><${Bx} x=${180} y=${6} w=${109} h=${32} mono=${true} t=${['A ' + (i >= 4 ? bin(res, 4) : bin(a, 4))]} on=${i === 0 || i === 4} />
        <${Bx} x=${84} y=${58} w=${116} h=${30} t=${['Complementer']} on=${i === 1} /><${Bx} x=${44} y=${112} w=${92} h=${30} t=${[i >= 2 ? (op ? 'SW: subtract' : 'SW: add') : 'SW']} on=${i === 2} />
        <${Bx} x=${62} y=${162} w=${206} h=${34} t=${[i >= 3 ? 'Adder = ' + bin(res, 4) : 'Adder']} on=${i === 3} /><${Bx} x=${2} y=${163} w=${40} h=${32} t=${[i >= 4 ? 'OF ' + (of ? 1 : 0) : 'OF']} bad=${i >= 4 && of} />
      </svg></${Frame}>`;
  }

  /* ── section 5: multiplication by hand ── */
  const HM = [[11, 13], [9, 11], [14, 5]];
  function Hand({ ar }) {
    const [k, setK] = useState(0), [m, q] = HM[k], [i, ctl] = useSteps(6, 2200), M = bin(m, 4), Q = bin(q, 4), W = 8, cols = Array.from({ length: W }), bitOf = j => +Q[3 - j];
    const row = (s, right, c, note, key) => { const full = s.padStart(s.length + W - s.length - right, ' ').padEnd(W, ' '); return [...cols.map((_, j) => html`<span key=${key + j} className=${typeof c === 'function' ? c(j) : c}>${full[j] === ' ' ? '' : full[j]}</span>`), html`<span key=${key + 'n'} className=${'nt ' + (typeof c === 'string' ? c : '')}>${note}</span>`]; };
    const j = i - 1, en = i === 0 ? `Multiplicand ${m} = ${M} on top, multiplier ${q} = ${Q} under it. Read the multiplier <b>from the right</b>.` : i <= 4 ? `Multiplier bit ${i} is <b>${bitOf(j)}</b>: ${bitOf(j) ? 'copy the multiplicand' : 'write zeros'}${j ? `, starting ${j} column${j > 1 ? 's' : ''} further left` : ''}.` : `Add the partial products: <b>${bin(m * q, 8)} = ${m * q}</b>. Two 4-bit numbers, an 8-bit (double length) result.`;
    const am = i === 0 ? `فوق الـ multiplicand ${B(m + ' = ' + M)} وتحته الـ multiplier ${B(q + ' = ' + Q)}. اقرا الـ multiplier <b>من اليمين</b>.` : i <= 4 ? `الـ bit رقم ${i} بـ <b>${bitOf(j)}</b>: ${bitOf(j) ? 'انسخ الـ multiplicand' : 'اكتب أصفار'}${j ? ' وابدأ أبعد ناحية الشمال بـ ' + j : ''}.` : `اجمع الكل: ${B(`<b>${bin(m * q, 8)} = ${m * q}</b>`)}. رقمين 4 bits والناتج 8 bits، يعني ضعف الطول.`;
    return html`<${Frame} ar=${ar} en=${en} a=${am} bar=${html`<${SBar} n=${6} i=${i} ctl=${ctl} />`}>
      <${Chips} items=${HM.map(x => x.join(' × '))} on=${k} pick=${x => { setK(x); ctl.go(0); }} />
      <div className="acv9-hand" role="img" aria-label=${m + ' times ' + q + ' by hand in binary'} style=${{ gridTemplateColumns: 'repeat(8, 17px) 100px' }}>
        ${row(M, 0, i >= 1 && i <= 4 && bitOf(j) ? 'hot' : '', 'Multiplicand', 'm')}${row(Q, 0, x => i >= 1 && i <= 4 && x === 7 - j ? 'hot' : '', '× Multiplier', 'q')}
        ${[0, 1, 2, 3].map(x => row(bitOf(x) ? M : '0000', x, (x ? '' : 'top ') + (i > x ? (i === x + 1 ? 'hot' : bitOf(x) ? '' : 'dim') : 'off'), 'bit ' + bitOf(x) + (bitOf(x) ? ': copy' : ': zeros'), 'p' + x))}
        ${row(bin(m * q, 8), 0, 'top ' + (i === 5 ? 'hot' : 'off'), 'Product', 's')}</div></${Frame}>`;
  }

  /* ── section 6: the block diagram, in the order you draw it in the exam ── */
  function Block({ ar }) {
    const S = [
      ['Draw <b>M</b> on top: it holds the multiplicand and never changes.', 'ارسم <b>M</b> فوق: فيه الـ multiplicand ومش بيتغير.'],
      ['Under it the <b>n-Bit Adder</b>, with an arrow from M.', 'تحته الـ <b>n-Bit Adder</b> وسهم داخله من M.'],
      ['In one row: <b>C, A, Q</b>. C is 1 bit, A starts at 0, Q holds the multiplier.', 'في صف واحد: <b>C و A و Q</b>. الـ C bit واحد، والـ A بيبدأ بصفر، والـ Q فيه الـ multiplier.'],
      ['The adder sends its <b>sum to A</b> and its <b>carry to C</b>.', 'الـ adder بيبعت <b>المجموع لـ A</b> والـ <b>carry لـ C</b>.'],
      ['The loop: <b>A goes back</b> to the adder as its second input.', 'السهم الراجع: الـ <b>A بيرجع</b> للـ adder كمدخل تاني.'],
      ['The <b>control logic reads Q<sub>0</sub></b>. If it is 1, it orders <b>Add</b>.', 'الـ <b>control logic بيقرا Q<sub>0</sub></b>. لو 1 بيأمر بـ <b>Add</b>.'],
      ['Then it always orders <b>Shift Right</b>: C into A, A into Q. The diagram is complete.', 'وبعدها دايمًا بيأمر بـ <b>Shift Right</b>: الـ C تدخل A والـ A تدخل Q. كده الرسمة كملت.']];
    const [i, ctl] = useSteps(S.length, 2600);
    return html`<${Frame} ar=${ar} en=${S[i][0]} a=${S[i][1]} bar=${html`<${SBar} n=${S.length} i=${i} ctl=${ctl} />`}>
      <svg viewBox="0 0 312 246" style=${{ maxWidth: '390px' }} role="img" aria-label="Block diagram for unsigned binary multiplication: M, n-bit adder, C, A, Q and the shift and add control logic">
        <${Bx} x=${44} y=${6} w=${130} h=${34} t=${['M: multiplicand']} on=${i === 0} />
        <${P} on=${i >= 1}><${Ln} p=${[[109, 40], [109, 72]]} on=${i === 1} /><${Bx} x=${44} y=${72} w=${130} h=${38} t=${['n-Bit Adder']} on=${i === 1} /></${P}>
        <${P} on=${i >= 2}><${Bx} x=${6} y=${172} w=${34} h=${34} t=${['C']} on=${i === 2} /><${Bx} x=${58} y=${172} w=${108} h=${34} t=${['A: starts at 0']} on=${i === 2} /><${Bx} x=${184} y=${172} w=${112} h=${34} t=${['Q: multiplier']} on=${i === 2} /></${P}>
        <${P} on=${i >= 3}><${Ln} p=${[[104, 110], [104, 172]]} on=${i === 3} /><text x="124" y="136" className="acv9-t acv9-g">sum</text><${Ln} p=${[[62, 110], [62, 138], [23, 138], [23, 172]]} on=${i === 3} /><text x="26" y="130" className="acv9-t acv9-g">carry</text></${P}>
        <${P} on=${i >= 4}><${Ln} p=${[[152, 172], [152, 150], [187, 150], [187, 101], [174, 101]]} on=${i === 4} /></${P}>
        <${P} on=${i >= 5}><${Bx} x=${204} y=${64} w=${94} h=${54} t=${['Shift & Add', 'Control']} on=${i === 5} /><${Ln} p=${[[280, 172], [280, 118]]} on=${i === 5} /><text x="264" y="150" className="acv9-m">Q0</text><${Ln} p=${[[204, 82], [174, 82]]} on=${i === 5} /><text x="190" y="74" className="acv9-t acv9-g">Add</text></${P}>
        <${P} on=${i >= 6}><${Ln} p=${[[40, 189], [58, 189]]} on=${i === 6} /><${Ln} p=${[[166, 189], [184, 189]]} on=${i === 6} /><${Ln} p=${[[298, 90], [307, 90], [307, 226], [23, 226], [23, 206]]} on=${i === 6} /><${Ln} p=${[[112, 226], [112, 206]]} on=${i === 6} /><${Ln} p=${[[240, 226], [240, 206]]} on=${i === 6} /><text x="172" y="242" className="acv9-t acv9-g">Shift Right</text></${P}>
      </svg></${Frame}>`;
  }

  /* ── section 7: the flowchart, running ── */
  const FX = [[11, 13], [9, 9], [13, 13]];
  function Flow({ ar }) {
    const [k, setK] = useState(0), [m, q] = FX[k], n = 4, R = trace(m, q, n), S = [];
    const push = (at, r, cnt, en, a) => S.push({ at, r, cnt, en, a });
    push('start', null, null, 'START. Nothing is in the registers yet.', 'البداية. لسه مفيش حاجة في الـ registers.');
    push('init', R[0], n, `Start values: C and A are 0, M = ${bin(m, n)}, Q = ${bin(q, n)}, Count = ${n}.`, `قيم البداية: الـ C والـ A بصفر و ${B(`M = ${bin(m, n)}, Q = ${bin(q, n)}, Count = ${n}`)}.`);
    let r = R[0];
    for (let c = 1; c <= n; c++) { const add = R.find(x => x.cyc === c && x.step === 'Add'), sh = R.find(x => x.cyc === c && x.step === 'Shift'), cnt = n - c + 1;
      push('q0', r, cnt, `Cycle ${c}: Q<sub>0</sub> is ${r.Q & 1}. <b>${add ? 'Yes: add' : 'No: go straight to the shift'}</b>.`, `الـ cycle رقم ${c}: الـ Q<sub>0</sub> بـ ${r.Q & 1}. <b>${add ? 'أيوه، اجمع' : 'لأ، انزل على الـ shift'}</b>.`);
      if (add) { push('add', add, cnt, `${bin(r.A, n)} + ${bin(m, n)} = ${add.C ? '1 ' : ''}${bin(add.A, n)}${add.C ? ', so <b>C = 1</b>' : ', C = 0'}.`, `الجمع: ${B(`${bin(r.A, n)} + ${bin(m, n)} = ${add.C ? '1 ' : ''}${bin(add.A, n)}`)} والـ C بـ ${add.C}.`); }
      r = sh; push('shift', r, cnt - 1, `Shift right C, A, Q. Count becomes <b>${cnt - 1}</b>.`, `زحلق C و A و Q يمين. والـ Count بقى <b>${cnt - 1}</b>.`);
      push('cnt', r, cnt - 1, cnt - 1 ? `Count = ${cnt - 1}, not 0: <b>go back</b> to the first question.` : 'Count = 0: <b>Yes, we are done</b>.', cnt - 1 ? `الـ Count بـ ${cnt - 1} مش صفر: <b>ارجع</b> للسؤال الأول.` : 'الـ Count وصل صفر: <b>أيوه، خلصنا</b>.'); }
    push('end', r, 0, `END. Product in A, Q: <b>${bin(r.A, n)} ${bin(r.Q, n)} = ${m * q}</b>.`, `النهاية. الناتج في A و Q: ${B(`<b>${bin(r.A, n)} ${bin(r.Q, n)} = ${m * q}</b>`)}.`);
    const [i0, ctl] = useSteps(S.length, 2300), i = Math.min(i0, S.length - 1), s = S[i], prev = i ? S[i - 1].at : '', on = x => s.at === x, came = (a, b) => prev === a && s.at === b;
    const Dia = ({ x, y, w, h, t, hot }) => html`<g><path className=${'acv9-bx' + (hot ? ' on' : '')} d=${`M${x} ${y - h / 2}L${x + w / 2} ${y}L${x} ${y + h / 2}L${x - w / 2} ${y}Z`} /><text className="acv9-t" x=${x} y=${y + 5}>${t}</text></g>`;
    return html`<${Frame} ar=${ar} en=${s.en} a=${s.a} bar=${html`<${SBar} n=${S.length} i=${i} ctl=${ctl} />`}>
      <${Chips} items=${FX.map(x => x.join(' × '))} on=${k} pick=${x => { setK(x); ctl.go(0); }} />
      <svg viewBox="0 0 310 268" style=${{ maxWidth: '350px' }} role="img" aria-label="Flowchart for unsigned binary multiplication">
        <${Ln} p=${[[110, 24], [110, 36]]} on=${came('start', 'init')} /><${Ln} p=${[[110, 84], [110, 106]]} on=${came('init', 'q0')} />
        <${Ln} p=${[[110, 152], [110, 176]]} on=${came('q0', 'shift')} /><text x="96" y="168" className="acv9-t acv9-g">No</text>
        <${Ln} p=${[[166, 129], [196, 129]]} on=${came('q0', 'add')} /><text x="180" y="121" className="acv9-t acv9-g">Yes</text><${Ln} p=${[[250, 146], [250, 194], [200, 194]]} on=${came('add', 'shift')} />
        <${Ln} p=${[[110, 212], [110, 221]]} on=${came('shift', 'cnt')} /><${Ln} p=${[[50, 244], [8, 244], [8, 95], [104, 95]]} on=${came('cnt', 'q0')} /><text x="30" y="237" className="acv9-t acv9-g">No</text>
        <${Ln} p=${[[170, 244], [208, 244]]} on=${came('cnt', 'end')} /><text x="187" y="237" className="acv9-t acv9-g">Yes</text>
        <${Bx} x=${70} y=${2} w=${80} h=${22} rx=${11} t=${['START']} on=${on('start')} /><${Bx} x=${20} y=${36} w=${180} h=${48} t=${['C, A ← 0,  Count ← n', 'load M and Q']} on=${on('init')} />
        <${Dia} x=${110} y=${129} w=${112} h=${46} t="Q0 = 1 ?" hot=${on('q0')} /><${Bx} x=${196} y=${112} w=${110} h=${34} t=${['C, A ← A + M']} on=${on('add')} />
        <${Bx} x=${20} y=${176} w=${180} h=${36} t=${['Shift right C, A, Q', 'Count ← Count - 1']} dy=${15.5} on=${on('shift')} /><${Dia} x=${110} y=${244} w=${120} h=${46} t="Count = 0 ?" hot=${on('cnt')} /><${Bx} x=${208} y=${229} w=${70} h=${30} rx=${15} t=${['END']} on=${on('end')} />
        <text x="256" y="22" className="acv9-m">${'C A    Q   '.replace(/ /g, '\u00a0')}</text><text x="256" y="42" className="acv9-m acv9-k">${s.r ? `${s.r.C} ${bin(s.r.A, n)} ${bin(s.r.Q, n)}` : '- ---- ----'}</text><text x="256" y="62" className="acv9-m">M ${s.r ? bin(m, n) : '----'}</text><text x="256" y="82" className="acv9-m">Count ${s.cnt === null ? '-' : s.cnt}</text>
      </svg></${Frame}>`;
  }

  /* ── section 8: the multiplier. The reader chooses the numbers ── */
  const PS = [[11, 13], [9, 9], [13, 13], [9, 11], [19, 21]];
  const ORD = ['', 'أول', 'تاني', 'تالت', 'رابع', 'خامس'];
  function Mult({ ar }) {
    const [[m, q], setMQ] = useState(PS[0]), [view, setView] = useState(0), n = wid(m, q), R = trace(m, q, n), [i0, ctl] = useSteps(R.length, 2600), i = Math.min(i0, R.length - 1), r = R[i], p = R[i - 1], last = i === R.length - 1, set = x => { setMQ(x); ctl.go(0); };
    const res = last ? ` Product: ${bin(r.A, n)} ${bin(r.Q, n)} = <b>${m * q}</b>.` : '', resA = last ? ` الناتج: ${B(`${bin(r.A, n)} ${bin(r.Q, n)} = <b>${m * q}</b>`)}.` : '';
    const en = !p ? `Start: n = ${n} bits, so ${n} cycles. C and A are 0. <b>Q<sub>0</sub> = ${r.Q & 1}</b>, so ${r.Q & 1 ? 'we add M first' : 'the first cycle only shifts'}.` : r.step === 'Add' ? `Cycle ${r.cyc}, <b>Add</b> because Q<sub>0</sub> = 1: ${bin(p.A, n)} + ${bin(m, n)} = ${r.C ? '1 ' : ''}${bin(r.A, n)}${r.C ? '. The carry goes to <b>C</b>' : ''}.` : `Cycle ${r.cyc}, <b>Shift</b>${p.step === 'Add' ? '' : ' only (Q<sub>0</sub> was 0)'}: C (${p.C}) enters A, A<sub>0</sub> (${p.A & 1}) enters Q.${res}`;
    const am = !p ? `البداية: ${B('n = ' + n)} يعني ${n} cycles، والـ C والـ A بصفر. الـ <b>Q<sub>0</sub></b> بـ ${r.Q & 1} يبقى ${r.Q & 1 ? 'هنجمع M' : 'shift بس'}.` : r.step === 'Add' ? `في ${ORD[r.cyc]} cycle <b>بنجمع</b> عشان Q<sub>0</sub> بـ 1: ${B(`${bin(p.A, n)} + ${bin(m, n)} = ${r.C ? '1 ' : ''}${bin(r.A, n)}`)}${r.C ? ' والـ carry راح لـ <b>C</b>' : ''}.` : `في ${ORD[r.cyc]} cycle <b>shift</b>${p.step === 'Add' ? '' : ' بس (الـ Q<sub>0</sub> كان بصفر)'}: الـ C (${p.C}) دخل A، والـ A<sub>0</sub> (${p.A & 1}) دخل Q.${resA}`;
    const Reg = ({ t, v, w, hot }) => html`<div className="acv9-rg"><b>${t}</b><div className="acv9-bits">${[...bin(v, w)].map((x, j) => html`<i key=${j} className=${hot(j)}>${x}</i>`)}</div></div>`, add = r.step === 'Add', sh = r.step === 'Shift';
    const Row = (x, j) => html`<div key=${j} className=${j === i ? 'cur' : ''} style=${j > i ? { visibility: 'hidden' } : null}><span>${x.C}</span><span>${bin(x.A, n)}</span><span>${bin(x.Q, n)}</span><span>${bin(m, n)}</span><span>${x.cyc ? x.cyc + ': ' + x.step : 'Initial'}</span></div>`;
    const Head = html`<div><span>C</span><span>A</span><span>Q</span><span>M</span><span>Cycle</span></div>`, from = Math.max(0, i - 2);
    return html`<${Frame} ar=${ar} en=${en} a=${am} bar=${html`<${SBar} n=${R.length} i=${i} ctl=${ctl} />`}>
      <${Chips} items=${PS.map(x => x.join('×'))} on=${PS.findIndex(x => x[0] === m && x[1] === q)} pick=${j => set(PS[j])} />
      <div className="acv9-nums"><${Num} name="M" v=${m} max=${31} set=${v => set([v, q])} /><${Num} name="Q" v=${q} max=${31} set=${v => set([m, v])} /></div>
      <${Chips} items=${['Registers', 'Whole table']} on=${view} pick=${setView} />
      ${view ? html`<div className="acv9-tb">${Head}${R.map(Row)}</div>` : html`<div>
        <div className="acv9-reg"><${Reg} t="M (multiplicand)" v=${m} w=${n} hot=${() => add ? 'on' : ''} /></div>
        <div className="acv9-reg"><${Reg} t="C" v=${r.C} w=${1} hot=${() => add && r.C ? 'neg' : ''} /><${Reg} t="A" v=${r.A} w=${n} hot=${j => add || (sh && j === 0) ? 'on' : ''} /><${Reg} t="Q" v=${r.Q} w=${n} hot=${j => (sh && j === 0 ? 'on' : '') + (j === n - 1 && !last ? ' q0' : '')} /></div>
        <div className="acv9-tb">${Head}${R.slice(from, from + 3).map((x, j) => Row(x, from + j))}</div></div>`}</${Frame}>`;
  }

  /* ── section 14: the binary point ── */
  function Point({ ar }) {
    const [b, setB] = useState([1, 0, 0, 1, 1, 0, 1, 0]), [pt, setPt] = useState(4), w = j => 2 ** (pt - 1 - j), v = b.reduce((a, x, j) => a + x * w(j), 0), str = b.slice(0, pt).join('') + (pt < 8 ? '.' + b.slice(pt).join('') : ''), sum = b.map((x, j) => x ? w(j) : 0).filter(Boolean).join(' + ') || '0', ex = b.join('') === '10011010';
    const en = pt === 4 && ex ? "The slide's example. Left of the point: 8, 4, 2, 1. Right of it: 0.5, 0.25, 0.125, 0.0625. <b>Move the point.</b>" : `Now the point is after place ${pt}, and the value is <b>${v}</b>. The bits alone do not say where the point is.`;
    const am = pt === 4 && ex ? 'مثال السلايد. على شمال النقطة 8 و 4 و 2 و 1، وعلى يمينها النص والربع والتمن ونص التمن. <b>حرّك النقطة.</b>' : `النقطة دلوقتي بعد الخانة رقم ${pt} والقيمة بقت ${B('<b>' + v + '</b>')}. الـ bits لوحدها مش بتقول النقطة فين.`;
    return html`<${Frame} ar=${ar} en=${en} a=${am}>
      <div className="acv9-reg" style=${{ gap: 0 }}><div className="acv9-bits w">${b.map((x, j) => html`<button type="button" key=${j} className=${x ? 'on' : ''} style=${j === pt ? { marginLeft: '12px' } : null} aria-label=${'Bit worth ' + w(j) + ' = ' + x} onClick=${() => setB(b.map((y, z) => z === j ? 1 - y : y))}>${x}</button>`)}</div></div>
      <p className="acv9-big">${str}</p><p className="acv9-big s">${sum}</p><p className="acv9-big">= <b>${v}</b></p>
      <div style=${{ height: '9px' }}></div><div className="acv9-ch" style=${{ gridTemplateColumns: '1fr 1fr 1fr', margin: 0 }}><button type="button" disabled=${pt <= 1} onClick=${() => setPt(pt - 1)}>‹ Point left</button><button type="button" onClick=${() => { setPt(4); setB([1, 0, 0, 1, 1, 0, 1, 0]); }}>Reset</button><button type="button" disabled=${pt >= 8} onClick=${() => setPt(pt + 1)}>Point right ›</button></div></${Frame}>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'ac-9-signmag': SignMag, 'ac-9-wheel': Wheel, 'ac-9-addsub': AddSub, 'ac-9-hand': Hand, 'ac-9-block': Block, 'ac-9-flow': Flow, 'ac-9-mult': Mult, 'ac-9-point': Point });
})();

/* ── part L10 ── */
// Computer Architecture visuals, Lecture 10 (the labs): instruction type from the IR bits, the instruction cycle, SISD to MIMD, shared and distributed memory,
// signed magnitude, an 8086 register tracer, the half and full adder, the seven-segment display and its Karnaugh maps.
// Everything shown is computed here: the tracer runs the lines, the circuits are solved from their gates, the map groups come from the products.
// Part 1: gates, truth tables and Karnaugh maps (our own drawing kit, window.ACKIT10, also used by hf-arch-10.js).
(function () {
  const { html } = window.FIGKIT || {}; if (!html) return;
  const CSS = `
.acv10-svg{ display:block; width:100%; height:auto; margin:0 auto; font-family:var(--body); --acv10-hi:var(--ok); --acv10-lo:var(--graphite); --acv10-k:var(--fig-k, var(--hf-k, var(--ink))); --acv10-s:var(--fig-s, var(--hf-k, var(--ink))); direction:ltr; }
.acv10-svg text{ fill:var(--ink); font:600 15px var(--body); }
.acv10-svg text.acv10-mu{ fill:var(--graphite); font-weight:500; } .acv10-svg text.acv10-sm{ font-size:14px; } .acv10-svg text.acv10-hk{ fill:var(--acv10-k); }
.acv10-svg text.acv10-t1{ fill:var(--acv10-hi); font-weight:700; } .acv10-svg text.acv10-t0{ fill:var(--acv10-lo); font-weight:700; } .acv10-svg text.acv10-tx{ fill:var(--warn); font-weight:700; }
.acv10-w{ fill:none; stroke:var(--ink); stroke-width:2; stroke-linejoin:round; stroke-linecap:round; transition:stroke .2s; } .acv10-w.acv10-1{ stroke:var(--acv10-hi); stroke-width:2.8; } .acv10-w.acv10-0{ stroke:var(--acv10-lo); }
.acv10-g{ fill:var(--paper); stroke:var(--ink); stroke-width:2; stroke-linejoin:round; transition:fill .2s; } .acv10-g.acv10-on{ fill:color-mix(in srgb, var(--acv10-hi) 20%, var(--paper)); } .acv10-g.acv10-hot{ stroke:var(--acv10-k); stroke-width:3.4; }
.acv10-ln{ fill:none; stroke:var(--ink); stroke-width:2; } .acv10-ln.acv10-hot{ stroke:var(--acv10-k); stroke-width:3.4; }
.acv10-d1{ fill:var(--acv10-hi); } .acv10-d0{ fill:var(--acv10-lo); } .acv10-du{ fill:var(--ink); }
.acv10-bx{ fill:color-mix(in srgb, var(--acv10-k) 9%, var(--paper)); stroke:var(--ink); stroke-width:2; } .acv10-bx.acv10-hot{ stroke:var(--acv10-k); stroke-width:3.4; }
.acv10-tap{ cursor:pointer; } .acv10-tap:focus-visible{ outline:2px solid var(--acv10-k); outline-offset:2px; }
.acv10-sw{ fill:var(--paper); stroke:var(--acv10-lo); stroke-width:2; } .acv10-sw.acv10-1{ fill:color-mix(in srgb, var(--acv10-hi) 22%, var(--paper)); stroke:var(--acv10-hi); }
.acv10-lamp{ fill:var(--paper); stroke:var(--acv10-lo); stroke-width:2; } .acv10-lamp.acv10-1{ fill:var(--acv10-hi); stroke:var(--acv10-hi); }
.acv10-band{ fill:color-mix(in srgb, var(--acv10-k) 17%, transparent); } .acv10-dash{ stroke:var(--acv10-lo); stroke-width:1.2; stroke-dasharray:4 4; opacity:.65; } .acv10-hit{ fill:transparent; }
.acv10-sws{ display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin:8px 0 0; direction:ltr; }
.acv10-sws button{ display:inline-flex; align-items:center; gap:7px; min-height:38px; padding:4px 10px; border-radius:9px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); font:600 .92rem/1.15 var(--body); cursor:pointer; }
.acv10-sws button b{ display:inline-grid; place-items:center; min-width:22px; height:22px; border-radius:6px; background:var(--graphite); color:var(--paper); font-size:.9rem; }
.acv10-sws button[aria-pressed="true"]{ border-color:var(--ok); } .acv10-sws button[aria-pressed="true"] b{ background:var(--ok); }
.acv10-tt{ border-collapse:collapse; margin:0 auto; font:600 14px/1.2 var(--mono); direction:ltr; background:var(--paper); color:var(--ink); width:auto; }
.acv10-tt th, .acv10-tt td{ border:1px solid var(--line); padding:4px 9px; text-align:center; color:var(--ink); background:transparent; white-space:nowrap; }
.acv10-tt th{ font-weight:700; background:color-mix(in srgb, var(--fig-k, var(--hf-k, var(--ink))) 15%, var(--paper)); }
.acv10-tt .acv10-o{ border-left:2px solid var(--ink); } .acv10-tt td.acv10-c1{ color:var(--ok); font-weight:800; } .acv10-tt td.acv10-c0{ color:var(--graphite); } .acv10-tt td.acv10-cx{ color:var(--warn); }
.acv10-tt tr.acv10-cur td{ background:color-mix(in srgb, var(--hl) var(--hlp), transparent); } .acv10-tt tr.acv10-row{ cursor:pointer; }
.acv10-tt.acv10-small{ font-size:13px; } .acv10-tt.acv10-small th, .acv10-tt.acv10-small td{ padding:2px 6px; }
.acv10-kc{ fill:var(--paper); stroke:var(--graphite); stroke-width:1.2; } .acv10-kc.acv10-1{ fill:color-mix(in srgb, var(--ok) 13%, var(--paper)); } .acv10-kc.acv10-cur{ fill:color-mix(in srgb, var(--hl) var(--hlp), var(--paper)); }
.acv10-svg text.acv10-nm{ fill:var(--graphite); font:500 12.2px var(--body); }
@media (prefers-reduced-motion: reduce){ .acv10-w, .acv10-g{ transition:none; } }
`;
  if (!document.getElementById('acv10-css')) { const s = document.createElement('style'); s.id = 'acv10-css'; s.textContent = CSS; document.head.appendChild(s); }

  /* ── logic ── */
  const sum = a => a.reduce((x, y) => x + y, 0);
  const GATE = { BUF: a => a[0], NOT: a => 1 - a[0], AND: a => +a.every(Boolean), OR: a => +a.some(Boolean), NAND: a => 1 - a.every(Boolean), NOR: a => 1 - a.some(Boolean), XOR: a => sum(a) % 2, XNOR: a => 1 - sum(a) % 2 };
  function parse(src, names) {
    const nm = [...(names || [])].sort((a, b) => b.length - a.length), tk = []; let s = String(src).replace(/[’′]/g, "'").replace(/−/g, '-'), i = 0;
    while (i < s.length) {
      const r = s.slice(i), sp = r.match(/^\s+/); if (sp) { i += sp[0].length; continue; }
      const op = r.match(/^(XNOR|NAND|XOR|NOR|NOT|AND|OR)(?![A-Za-z0-9'])/); if (op && (i === 0 || /[\s()']/.test(s[i - 1]))) { tk.push(['o', op[1]]); i += op[0].length; continue; }
      const n = nm.find(x => r.startsWith(x)); if (n) { tk.push(['v', n]); i += n.length; continue; }
      const v = r.match(/^[A-Za-z]\d*/); if (v) { tk.push(['v', v[0]]); i += v[0].length; continue; }
      const c = r[0]; if (c === '0' || c === '1') tk.push(['n', +c]); else if ('()\''.includes(c)) tk.push([c, c]); else if (c === '+') tk.push(['o', 'OR']); else if ('.·*'.includes(c)) tk.push(['o', 'AND']); else if ('⊕^'.includes(c)) tk.push(['o', 'XOR']); else throw new Error('unknown sign: ' + c);
      i++;
    }
    let p = 0; const vars = new Set(), pk = () => tk[p] || ['end'], isOp = (...o) => pk()[0] === 'o' && o.includes(pk()[1]);
    const bin = (next, ops) => () => { let a = next(); while (isOp(...ops)) { const f = GATE[tk[p++][1]], l = a, r = next(); a = e => f([l(e), r(e)]); } return a; };
    const prim = () => { const [k, v] = pk(); let f;
      if (k === 'o' && v === 'NOT') { p++; const g = prim(); return e => 1 - g(e); }
      if (k === 'v') { p++; vars.add(v); f = e => { if (!(v in e)) throw new Error('no value for ' + v); return +!!e[v]; }; }
      else if (k === 'n') { p++; f = () => v; }
      else if (k === '(') { p++; f = or(); if (pk()[0] !== ')') throw new Error('missing )'); p++; }
      else throw new Error('something is missing');
      while (pk()[0] === "'") { p++; const g = f; f = e => 1 - g(e); } return f; };
    const and = () => { let a = prim(); for (;;) { if (isOp('AND')) p++; else if (!['v', 'n', '('].includes(pk()[0]) && !isOp('NOT')) break; const l = a, r = prim(); a = e => l(e) & r(e); } return a; };
    const nand = bin(and, ['NAND']), xor = bin(nand, ['XOR', 'XNOR']), or = bin(xor, ['OR', 'NOR']);
    const f = or(); if (p < tk.length) throw new Error('unexpected ' + tk[p][1]);
    return { vars: [...vars].sort(), ev: f };
  }
  const bits = (n, w) => Array.from({ length: w }, (_, i) => (n >> (w - 1 - i)) & 1);
  const envOf = (vars, k) => { const b = bits(k, vars.length), e = {}; vars.forEach((v, i) => { e[v] = b[i]; }); return e; };
  const fn = (f, vars) => typeof f === 'function' ? f : parse(f, vars).ev;
  const ones = (f, vars) => { const v = vars || parse(f).vars, g = fn(f, v); return Array.from({ length: 1 << v.length }, (_, k) => k).filter(k => +g(envOf(v, k)) === 1); };
  const solve = (gates, env) => { const e = { ...env }; gates.forEach(g => { let a = g.in.map(q => e[Array.isArray(q) ? q[0] : q]); if (g.neg) a = a.map(x => x === undefined ? x : 1 - x); e[g.id] = a.some(x => x === undefined) ? undefined : GATE[g.type](a); }); return e; };
  function groupTerm(cells, vars) { const S = [...new Set(cells)], n = vars.length; if (!S.length || (S.length & (S.length - 1))) return null;
    const keep = vars.map((v, i) => { const b = new Set(S.map(k => (k >> (n - 1 - i)) & 1)); return b.size === 1 ? [v, [...b][0]] : null; }).filter(Boolean);
    if (1 << (n - keep.length) !== S.length) return null; return keep.map(([v, b]) => v + (b ? '' : "'")).join('') || '1'; }

  /* ── small drawing parts ── */
  const lv = v => v === 1 || v === true ? ' acv10-1' : v === 0 || v === false ? ' acv10-0' : '';
  const tc = v => v === 1 ? 'acv10-t1' : v === 0 ? 'acv10-t0' : v === 'X' ? 'acv10-tx' : '';
  const Svg = ({ w = 300, h, label, max, children }) => html`<svg className="acv10-svg" viewBox=${`0 0 ${w} ${h}`} style=${{ maxWidth: (max || Math.round(w * 1.35)) + 'px' }} role="img" aria-label=${label || 'Logic diagram'}>${children}</svg>`;
  const Txt = ({ x, y, a = 'middle', c = '', children, s }) => html`<text x=${x} y=${y} textAnchor=${a} className=${c} style=${s ? { fontSize: s + 'px' } : null}>${children}</text>`;
  const Wire = ({ pts, v, dots = [] }) => html`<g><path className=${'acv10-w' + lv(v)} d=${'M' + pts.map(p => p.join(' ')).join('L')} />${dots.map((d, i) => html`<circle key=${i} cx=${d[0]} cy=${d[1]} r="3.6" className=${v === 1 ? 'acv10-d1' : v === 0 ? 'acv10-d0' : 'acv10-du'} />`)}</g>`;
  const tapProps = (f, label, on) => f ? { onClick: f, onKeyDown: e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(); } }, role: 'button', tabIndex: 0, 'aria-label': label, 'aria-pressed': on === undefined ? undefined : String(!!on), className: 'acv10-tap' } : {};
  const SvgSwitch = ({ x, y, v, set, label }) => html`<g ...${tapProps(set, (label || 'input') + ' = ' + v, v)}><rect x=${x - 18} y=${y - 18} width="36" height="36" className="acv10-hit" /><rect x=${x - 11} y=${y - 11} width="22" height="22" rx="5" className=${'acv10-sw' + lv(v)} /><text x=${x} y=${y + 5.5} textAnchor="middle" className=${tc(v)}>${v}</text></g>`;
  const Lamp = ({ x, y, v, r = 10, label }) => html`<g>${v === 1 && [0, 45, 90, 135, 180, 225, 270, 315].map(a => { const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180); return html`<path key=${a} className="acv10-w acv10-1" d=${`M${x + c * (r + 4)} ${y + s * (r + 4)}L${x + c * (r + 8)} ${y + s * (r + 8)}`} />`; })}<circle cx=${x} cy=${y} r=${r} className=${'acv10-lamp' + lv(v)} />${label && html`<${Txt} x=${x} y=${y + r + 21}>${label}</${Txt}>`}</g>`;

  /* ── gates ── */
  const BUB = 4.2, one = t => t === 'NOT' || t === 'BUF', inv = t => /^(NOT|NAND|NOR|XNOR)$/.test(t), cur = t => /OR$/.test(t);
  const dims = ({ type, w, h }) => ({ w: w || (one(type) ? 32 : 48), h: h || (one(type) ? 30 : 38) });
  function gatePins(p) { const { type, x, y, n = 2, neg } = p, { w, h } = dims(p), m = one(type) ? 1 : n;
    const ins = Array.from({ length: m }, (_, i) => { const t = (i + .5) / m, dx = cur(type) ? 2 * t * (1 - t) * .28 * w - (/^X/.test(type) ? 6 : 0) : 0; return [x + dx - (neg ? BUB * 2 : 0), y + t * h]; });
    return { ins, out: [x + w + (inv(type) ? BUB * 2 : 0), y + h / 2] }; }
  const shape = (type, x, y, w, h) => one(type) ? `M${x} ${y}L${x + w} ${y + h / 2}L${x} ${y + h}Z` : /AND$/.test(type) ? `M${x} ${y}H${x + w - h / 2}A${h / 2} ${h / 2} 0 0 1 ${x + w - h / 2} ${y + h}H${x}Z`
    : `M${x} ${y}H${x + w * .3}Q${x + w * .76} ${y} ${x + w} ${y + h / 2}Q${x + w * .76} ${y + h} ${x + w * .3} ${y + h}H${x}Q${x + w * .28} ${y + h / 2} ${x} ${y}Z`;
  const Body = p => { const { type, x, y, neg, label, hot, v } = p, { w, h } = dims(p), P = gatePins(p), H = hot ? ' acv10-hot' : '';
    return html`<g><path d=${shape(type, x, y, w, h)} className=${'acv10-g' + (v === 1 ? ' acv10-on' : '') + H} />${/^X/.test(type) && html`<path className=${'acv10-ln' + H} d=${`M${x - 6} ${y}Q${x - 6 + w * .28} ${y + h / 2} ${x - 6} ${y + h}`} />`}
      ${inv(type) && html`<circle cx=${x + w + BUB} cy=${y + h / 2} r=${BUB} className=${'acv10-g' + H} />`}${neg && P.ins.map((q, i) => html`<circle key=${i} cx=${q[0] + BUB} cy=${q[1]} r=${BUB} className=${'acv10-g' + H} />`)}
      ${label && html`<text x=${x + w * (one(type) ? .32 : cur(type) ? .53 : .45)} y=${y + h / 2 + 5} textAnchor="middle" style=${{ fontSize: '14px' }}>${label}</text>`}</g>`; };
  const Gate = p => { const { type, ins = [], stub = 14, n = ins.length || 2 } = p, q = { ...p, n }, P = gatePins(q), v = p.out !== undefined ? p.out : solve([{ id: 'z', type, neg: p.neg, in: Array.from({ length: one(type) ? 1 : n }, (_, i) => 'i' + i) }], Object.fromEntries(ins.map((a, i) => ['i' + i, a]))).z;
    return html`<g>${P.ins.map((a, i) => html`<${Wire} key=${i} pts=${[[p.x - stub - (/^X/.test(type) ? 6 : 0), a[1]], a]} v=${ins[i]} />`)}<${Wire} pts=${[P.out, [P.out[0] + stub, P.out[1]]]} v=${v} /><${Body} ...${q} v=${v} /></g>`; };

  /* ── a whole circuit with automatic wires ── */
  function junctions(paths) { const seg = [], pt = {}; paths.forEach(p => p.forEach((a, i) => { pt[a.join()] = a; if (i) seg.push([p[i - 1], a]); }));
    return Object.values(pt).filter(([x, y]) => { const d = new Set(); seg.forEach(([[a, b], [c, e]]) => { if (b === e && Math.abs(b - y) < .01) { if (Math.min(a, c) < x - .01 && Math.max(a, c) >= x) d.add('l'); if (Math.max(a, c) > x + .01 && Math.min(a, c) <= x) d.add('r'); } else if (a === c && Math.abs(a - x) < .01) { if (Math.min(b, e) < y - .01 && Math.max(b, e) >= y) d.add('u'); if (Math.max(b, e) > y + .01 && Math.min(b, e) <= y) d.add('d'); } }); return d.size >= 3; }); }
  function Circuit({ w = 300, h, max, label, inputs, gates, env = {}, outs = [], onInput, upto = 99, hot, lab = {}, bare, children }) {
    const e = solve(gates, env), G = gates.map(g => ({ ...g, n: g.in.length })), P = {}; G.forEach(g => { P[g.id] = gatePins(g); });
    const src = {}, shown = G.slice(0, upto); shown.forEach(g => g.in.forEach((q, i) => { const [nm, bx] = Array.isArray(q) ? q : [q], a = inputs[nm] ? [inputs[nm][0] + (bare ? 0 : 11), inputs[nm][1]] : P[nm].out, b = P[g.id].ins[Math.min(i, P[g.id].ins.length - 1)], m = bx === undefined ? (a[0] + b[0]) / 2 : bx;
      (src[nm] = src[nm] || []).push(Math.abs(a[1] - b[1]) < .5 ? [a, [b[0], a[1]]] : [a, [m, a[1]], [m, b[1]], b]); }));
    return html`<${Svg} w=${w} h=${h} label=${label} max=${max}>
      ${Object.keys(src).map(k => html`<g key=${k}>${src[k].map((p, i) => html`<${Wire} key=${i} pts=${p} v=${e[k]} />`)}<${Wire} pts=${[src[k][0][0], src[k][0][0]]} v=${e[k]} dots=${junctions(src[k])} /></g>`)}
      ${shown.map(g => { const o = outs.find(q => (Array.isArray(q) ? q[0] : q) === g.id), O = P[g.id].out; return html`<g key=${g.id}>${o && html`<g><${Wire} pts=${[O, [O[0] + 14, O[1]]]} v=${e[g.id]} /><text x=${O[0] + 19} y=${O[1] + 5} className=${tc(e[g.id])}>${Array.isArray(o) ? o[1] : o}${e[g.id] === undefined ? '' : ' = ' + e[g.id]}</text></g>`}
        <${Body} ...${g} hot=${hot === g.id} v=${e[g.id]} />${lab[g.id] && html`<text x=${O[0] + lab[g.id][0]} y=${O[1] + lab[g.id][1]} textAnchor="middle" className="acv10-hk">${g.id}</text>`}</g>`; })}
      ${Object.keys(inputs).map(k => { const [x, y] = inputs[k]; return html`<g key=${k}>${bare || env[k] === undefined ? html`<text x=${x + (bare ? -4 : 6)} y=${y + 5} textAnchor="end">${k}</text>` : html`<g><${SvgSwitch} x=${x} y=${y} v=${env[k]} set=${onInput ? () => onInput(k) : null} label=${k} /><text x=${x - 15} y=${y + 5} textAnchor="end">${k}</text></g>`}</g>`; })}${children}</${Svg}>`;
  }

  const Switches = ({ items, set }) => html`<div className="acv10-sws">${items.map(([n, v, t]) => html`<button key=${n} type="button" aria-pressed=${String(!!v)} aria-label=${n + ' = ' + v} onClick=${() => set(n)}><span>${t || n}</span><b>${v}</b></button>`)}</div>`;

  /* ── truth table ── */
  function TruthTable({ vars, cols, cur, onRow, upto = 99, show = 99, rows, small }) {
    const F = cols.map(c => fn(c.f, vars)), R = rows || Array.from({ length: 1 << vars.length }, (_, k) => k), C = cols.slice(0, show);
    const cell = v => v === 'X' ? 'acv10-cx' : v ? 'acv10-c1' : 'acv10-c0';
    return html`<table className=${'acv10-tt' + (small ? ' acv10-small' : '')} dir="ltr"><thead><tr>${vars.map(v => html`<th key=${v}>${v}</th>`)}${C.map((c, i) => html`<th key=${'o' + i} className=${i ? '' : 'acv10-o'}>${c.h}</th>`)}</tr></thead>
      <tbody>${R.map((k, r) => { const e = envOf(vars, k); return html`<tr key=${k} className=${(cur === k ? 'acv10-cur ' : '') + (onRow ? 'acv10-row' : '')} onClick=${onRow ? () => onRow(k) : null}>${vars.map(v => html`<td key=${v}>${e[v]}</td>`)}${C.map((c, i) => { const v = F[i](e), on = r < upto; return html`<td key=${'o' + i} className=${(i ? '' : 'acv10-o ') + (on ? cell(v) : '')}>${on ? (typeof v === 'boolean' ? +v : v) : '\u00a0'}</td>`; })}</tr>`; })}</tbody></table>`;
  }

  /* ── Karnaugh map ── */
  const GRAY = { 1: [0, 1], 2: [0, 1, 3, 2] }, GC = ['var(--pen)', 'var(--acv10-k)', 'var(--warn)', 'var(--ok)', 'var(--hf-hand, #3B6FE0)', 'var(--graphite)'];
  function KMap({ side, top, topName, cellW, vars, f = [], dc = [], groups = [], cur, onCell, num, upto = 99, zeros = true, w, label, max }) {
    const sv = side.split(''), tv = top.split(''), V = vars || [...sv, ...tv].sort(), n = V.length, R = GRAY[sv.length], C = GRAY[tv.length], cw = cellW || (C.length > 2 ? 50 : 60), ch = 38, x0 = 52, y0 = 42, W = w || x0 + C.length * cw + 14, H = y0 + R.length * ch + 12;
    const idx = (r, c) => { const e = {}; sv.forEach((v, i) => { e[v] = (r >> (sv.length - 1 - i)) & 1; }); tv.forEach((v, i) => { e[v] = (c >> (tv.length - 1 - i)) & 1; }); return V.reduce((a, v) => a * 2 + e[v], 0); };
    const L = Array.isArray(f) ? f : ones(f, V), val = k => dc.includes(k) ? 'X' : L.includes(k) ? 1 : 0, code = (v, m) => bits(v, m).join('');
    const pos = {}; R.forEach((r, i) => C.forEach((c, j) => { pos[idx(r, c)] = [i, j]; }));
    // runs of neighbours along one side; a group that wraps round the border gives two open runs
    const runs = (S, len) => { const s = [...S].sort((a, b) => a - b), o = []; s.forEach(k => { const q = o[o.length - 1]; if (q && q[1] === k - 1) q[1] = k; else o.push([k, k]); }); const wrap = o.length === 2 && len === 4; return o.map(([a, b], i) => [a, b, wrap && i === 0, wrap && i === 1]); };
    const ring = (g, gi) => { const rs = new Set(g.map(k => pos[k][0])), cs = new Set(g.map(k => pos[k][1])), p = 4 + (gi % 3) * 2.6, out = [];
      runs(rs, R.length).forEach(([a, b, oT, oB]) => runs(cs, C.length).forEach(([c, d, oL, oR]) => { const l = x0 + c * cw + (oL ? -7 : p), r = x0 + (d + 1) * cw + (oR ? 7 : -p), t = y0 + a * ch + (oT ? -7 : p), u = y0 + (b + 1) * ch + (oB ? 7 : -p), q = 9;
        const lt = !oL && !oT, rt = !oR && !oT, rb = !oR && !oB, lb = !oL && !oB, A = (x, y) => `A${q} ${q} 0 0 1 ${x} ${y}`; let s = '';
        if (!oT) s += `M${l + (lt ? q : 0)} ${t}H${r - (rt ? q : 0)}` + (rt ? A(r, t + q) : ''); if (!oR) s += (rt ? '' : `M${r} ${t}`) + `V${u - (rb ? q : 0)}` + (rb ? A(r - q, u) : '');
        if (!oB) s += (rb ? '' : `M${r} ${u}`) + `H${l + (lb ? q : 0)}` + (lb ? A(l, u - q) : ''); if (!oL) s += (lb ? '' : `M${l} ${u}`) + `V${t + (lt ? q : 0)}` + (lt ? A(l + q, t) : ''); out.push(s); })); return out.join(''); };
    return html`<${Svg} w=${W} h=${H} label=${label || 'Karnaugh map'} max=${max || Math.round(W * 1.2)}>
      <path className="acv10-ln" style=${{ strokeWidth: 1.4 }} d=${`M${x0} ${y0}L${x0 - 24} ${y0 - 24}`} /><text x=${x0 - 6} y=${y0 - 21} textAnchor="middle" className="acv10-hk">${topName || top}</text><text x=${x0 - 26} y=${y0 - 3} textAnchor="middle" className="acv10-hk">${side}</text>
      ${C.map((c, j) => html`<text key=${'c' + j} x=${x0 + (j + .5) * cw} y=${y0 - 11} textAnchor="middle" className="acv10-sm">${code(c, tv.length)}</text>`)}${R.map((r, i) => html`<text key=${'r' + i} x=${x0 - 10} y=${y0 + (i + .5) * ch + 5} textAnchor="end" className="acv10-sm">${code(r, sv.length)}</text>`)}
      ${R.map((r, i) => C.map((c, j) => { const k = idx(r, c), v = val(k); return html`<g key=${k} ...${tapProps(onCell ? () => onCell(k) : null, 'cell ' + k + ' = ' + v)}><rect x=${x0 + j * cw} y=${y0 + i * ch} width=${cw} height=${ch} className=${'acv10-kc' + (v === 1 ? ' acv10-1' : '') + (cur === k ? ' acv10-cur' : '')} />
        ${(v !== 0 || zeros) && html`<text x=${x0 + (j + .5) * cw - (num ? 8 : 0)} y=${y0 + (i + .5) * ch + 5.5} textAnchor="middle" className=${tc(v)}>${v}</text>`}${num && html`<text x=${x0 + (j + 1) * cw - 11} y=${y0 + (i + 1) * ch - 12} textAnchor="end" className="acv10-nm">${k}</text>`}</g>`; }))}
      ${groups.slice(0, upto).map((g, i) => html`<path key=${i} d=${ring(g, i)} fill="none" stroke=${GC[i % GC.length]} strokeWidth="2.6" strokeLinecap="round" pointerEvents="none" />`)}</${Svg}>`;
  }

  window.ACKIT10 = { parse, envOf, ones, bits, GATE, solve, groupTerm, Svg, Txt, Wire, Gate, Body, gatePins, Circuit, Lamp, SvgSwitch, Switches, TruthTable, KMap, groupColors: GC };
})();
// Part 2: the lecture's own numbers and small machines, shared with the book.
(function () {
  const K = window.ACKIT10; if (!K) return;
  const bin = (n, w) => (n >>> 0).toString(2).padStart(w, '0').slice(-w), B = s => `<bdi dir="ltr">${s}</bdi>`;
  // type of a 16-bit instruction, by the lab's rule: bits 14-12 first, then bit 15
  const irType = n => { const op = (n >> 12) & 7, I = n >> 15; return op === 7 ? (I ? 'io' : 'reg') : I ? 'ind' : 'dir'; };
  // signed magnitude of v in m bits
  const signed = (v, m) => { const max = 2 ** (m - 1) - 1, a = Math.abs(v), div = []; for (let q = a; q > 0; q = q >> 1) div.push([q, q >> 1, q & 1]); return { max, ok: a <= max, div, code: a <= max ? (v < 0 ? '1' : '0') + bin(a, m - 1) : null }; };
  // a very small 8086: 16-bit AX BX CX DX, constants and registers, ZF SF CF. undefined = not set yet. MUL and DIV leave the flags as '?'
  const M = 65536, R = ['AX', 'BX', 'CX', 'DX'];
  function run(lines) {
    let s = { AX: undefined, BX: undefined, CX: undefined, DX: undefined, ZF: undefined, SF: undefined, CF: undefined }; const out = [{ s, ch: [], en: 'Nothing has run yet. The registers still hold old values (?).', ar: `لسه مفيش ولا سطر اشتغل. الـ registers فيها قيم قديمة ${B('(?)')}.` }];
    lines.forEach(line => {
      const m = /^\s*(MOV|ADD|SUB|XCHG|MUL|DIV|AND|OR|XOR)\s+(\w+)(?:\s*,\s*(\w+))?/.exec(line.split(';')[0]); if (!m) throw new Error('line: ' + line);
      const [, op, a, b] = m, val = x => R.includes(x) ? s[x] : +x, n = { ...s }, x = val(a), y = b === undefined ? undefined : val(b); let ch = [a], en, ar;
      const fl = (r, c) => { n.ZF = +(r === 0); n.SF = r >> 15; n.CF = c; };
      if (op === 'MOV') { n[a] = y; en = `<b>${a} = ${y}</b>. MOV copies, the flags do not change.`; ar = `بقى ${B(`<b>${a} = ${y}</b>`)}. الـ MOV بينسخ ومش بيغير الـ flags.`; }
      else if (op === 'XCHG') { n[a] = y; n[b] = x; ch = [a, b]; en = `The two values are exchanged: <b>${a} = ${y}, ${b} = ${x}</b>.`; ar = `القيمتين اتبدلوا: ${B(`<b>${a} = ${y}, ${b} = ${x}</b>`)}`; }
      else if (op === 'ADD' || op === 'SUB') { const r = op === 'ADD' ? x + y : x - y, w = ((r % M) + M) % M, g = op === 'ADD' ? '+' : '-'; n[a] = w; fl(w, +(r < 0 || r >= M)); en = `${x} ${g} ${y} = <b>${w}</b>. The result goes to the first operand, <b>${a}</b>.`; ar = `الحسبة ${B(`${x} ${g} ${y} = <b>${w}</b>`)} والناتج راح لأول operand: <b>${a}</b>.`; }
      else if (op === 'MUL') { const p = s.AX * x; n.AX = p % M; n.DX = Math.floor(p / M); ch = ['AX', 'DX']; n.ZF = n.SF = n.CF = '?'; en = `AX × ${a} = ${s.AX} × ${x} = <b>${p}</b>. The full result is in <b>DX:AX</b>, so AX = ${n.AX} and DX = ${n.DX}. ‡`; ar = `الضرب ${B(`AX × ${a} = ${s.AX} × ${x} = <b>${p}</b>`)} والناتج الكامل في ${B('<b>DX:AX</b>')} يعني ${B(`AX = ${n.AX}, DX = ${n.DX}`)}. ‡`; }
      else if (op === 'DIV') { if (s.DX === undefined) throw new Error('DX is not set before DIV'); const p = s.DX * M + s.AX, q = Math.floor(p / x); if (q >= M) throw new Error('quotient too big'); n.AX = q; n.DX = p % x; ch = ['AX', 'DX']; n.ZF = n.SF = n.CF = '?'; en = `DX:AX = ${p}, and ${p} / ${x} gives the quotient <b>AX = ${q}</b> and the remainder <b>DX = ${n.DX}</b>. ‡`; ar = `الـ ${B('DX:AX')} فيه ${p}، والقسمة على ${x} طلعت ناتج ${B(`<b>AX = ${q}</b>`)} وباقي ${B(`<b>DX = ${n.DX}</b>`)}. ‡`; }
      else { const f = { AND: (p, q) => p & q, OR: (p, q) => p | q, XOR: (p, q) => p ^ q }[op], r = f(x, y), w = Math.max(1, x.toString(2).length, y.toString(2).length); n[a] = r; fl(r, 0); en = `Bit by bit: ${bin(x, w)} ${op} ${bin(y, w)} = <b>${bin(r, w)}</b>, so ${a} = ${r}. ZF = ${n.ZF}, CF = 0. ‡`; ar = `بتشتغل bit مع bit: ${B(`${bin(x, w)} ${op} ${bin(y, w)} = <b>${bin(r, w)}</b>`)} يعني ${B(`${a} = ${r}`)}. والـ flags: ${B(`ZF = ${n.ZF}, CF = 0`)}. ‡`; }
      s = n; out.push({ s, ch, en, ar });
    });
    return out;
  }
  const FORMULA = (A, Bv, C, D) => [`MOV AX,${A}`, 'MOV BX,35', 'MUL BX', `ADD AX,${Bv}`, `MOV BX,${C}`, 'DIV BX', `SUB AX,${D}`];
  // the slide's seven-segment table: segments a to g for 0 to F
  const SEG = ['1111110', '0110000', '1101101', '1111001', '0110011', '1011011', '1011111', '1110000', '1111111', '1111011', '1110111', '0011111', '1001110', '0111101', '1001111', '1000111'];
  const TERMS = { e: ["B'D'", 'AB', 'AC', "CD'"], c: ["A'B", "AB'", "A'D", "C'D", "A'C'"], f: ["C'D'", "BD'", "AB'", 'AC', "A'BC'"], g: ["B'C", "CD'", "AB'", 'AD', "A'BC'"] };
  const segOnes = s => SEG.map((r, k) => r['abcdefg'.indexOf(s)] === '1' ? k : -1).filter(k => k >= 0), cellsOf = t => K.ones(t, ['A', 'B', 'C', 'D']);
  const HEX = '0123456789ABCDEF';
  // the full adder of the Lab 2 assignment and the half adder of Lab 5
  const FULL = { w: 322, h: 154, inputs: { A: [32, 18], B: [32, 52], Ci: [32, 88] }, outs: ['S', 'Co'], gates: [{ id: 'P', type: 'XOR', x: 80, y: 14, w: 40, h: 36, in: [['A', 68], ['B', 57]] }, { id: 'S', type: 'XOR', x: 156, y: 20, w: 40, h: 36, in: [['P', 132], ['Ci', 144]] },
    { id: 'Q', type: 'AND', x: 156, y: 72, w: 40, h: 34, in: [['P', 132], ['Ci', 144]] }, { id: 'R', type: 'AND', x: 156, y: 116, w: 40, h: 34, in: [['A', 68], ['B', 57]] }, { id: 'Co', type: 'OR', x: 218, y: 94, w: 36, h: 34, in: ['Q', 'R'] }] };
  const HALF = { w: 250, h: 116, inputs: { A: [32, 26], B: [32, 74] }, outs: ['S', 'C'], gates: [{ id: 'S', type: 'XOR', x: 120, y: 12, w: 48, h: 38, in: [['A', 92], ['B', 74]] }, { id: 'C', type: 'AND', x: 120, y: 70, w: 48, h: 38, in: [['A', 92], ['B', 74]] }] };
  // the display itself: on = '1111110'
  const PATH = { a: 'M27 14h46l7 7-7 7H27l-7-7z', b: 'M82 23l7 7v36l-7 7-7-7V30z', c: 'M82 79l7 7v36l-7 7-7-7V86z', d: 'M27 124h46l7 7-7 7H27l-7-7z', e: 'M18 79l7 7v36l-7 7-7-7V86z', f: 'M18 23l7 7v36l-7 7-7-7V30z', g: 'M27 69h46l7 7-7 7H27l-7-7z' };
  const LAB = { a: [50, 26], b: [82, 53], c: [82, 109], d: [50, 136], e: [18, 109], f: [18, 53], g: [50, 81] };
  const { html } = window.FIGKIT;
  const Seven = ({ on, tap, names = true, w = 116 }) => html`<svg viewBox="0 0 100 150" className="acv10-xseg" style=${{ width: w + 'px', maxWidth: w + 'px' }} role="img" aria-label=${'Seven-segment display, lit: ' + ([...'abcdefg'].filter((s, i) => on[i] === '1').join(' ') || 'none')}>
    ${[...'abcdefg'].map((s, i) => html`<g key=${s} className=${on[i] === '1' ? 'on' : ''} ...${tap ? { onClick: () => tap(i), role: 'button', tabIndex: 0, 'aria-label': 'segment ' + s, 'aria-pressed': String(on[i] === '1'), style: { cursor: 'pointer' }, onKeyDown: e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tap(i); } } } : {}}><path d=${PATH[s]} />${names && html`<text x=${LAB[s][0]} y=${LAB[s][1]} textAnchor="middle">${s}</text>`}</g>`)}</svg>`;
  Object.assign(K, { bin, irType, signed, run, FORMULA, SEG, TERMS, segOnes, cellsOf, HEX, FULL, HALF, Seven, REGS: R });
})();
// Part 3: the visuals.
(function () {
  const { useState } = React; const { html, useSteps, Cap, Bar } = window.FIGKIT, K = window.ACKIT10; if (!K) return;
  const { Circuit, TruthTable, KMap, Svg } = K;
  const CSS = `
.acv10-xch{ display:grid; gap:6px; margin:0 0 10px; direction:ltr; }
.acv10-xch button{ min-width:0; min-height:36px; padding:3px 2px; font:700 .84rem/1.1 var(--body); border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.acv10-xch button[aria-pressed="true"]{ background:var(--fig-s, var(--ink)); border-color:transparent; color:#fff; }
.acv10-xeq{ margin:8px 0 0; text-align:center; font:700 .95rem/1.45 var(--mono); color:var(--ink); direction:ltr; } .acv10-xeq b{ color:var(--fig-k, var(--ink)); }
.acv10-xir{ display:grid; grid-template-columns:repeat(4, 34px) minmax(0,1fr); gap:4px; direction:ltr; align-items:end; text-align:center; font:600 .76rem/1.2 var(--body); color:var(--graphite); }
.acv10-xir button, .acv10-xir i{ font:800 1.1rem/1 var(--mono); height:40px; display:grid; place-items:center; border-radius:7px; border:1.6px solid var(--line); background:var(--paper); color:var(--ink); width:100%; padding:0; font-style:normal; } .acv10-xir button{ cursor:pointer; border-color:var(--fig-k, var(--ink)); }
.acv10-xir button[aria-pressed="true"]{ background:color-mix(in srgb, var(--ok) 18%, var(--paper)); border-color:var(--ok); } .acv10-xir i{ font-size:.86rem; }
.acv10-xty{ display:grid; grid-template-columns:1fr 1fr; gap:6px; margin-top:10px; direction:ltr; } .acv10-xty span{ border:1.6px solid var(--line); border-radius:8px; padding:7px 6px; text-align:center; font:600 .82rem/1.2 var(--body); color:var(--graphite); background:var(--paper); }
.acv10-xty span.on{ border-color:var(--ok); color:var(--ink); font-weight:800; box-shadow:0 0 0 1.5px var(--ok); }
.acv10-xcy{ display:grid; grid-template-columns:1fr 1fr; gap:7px; direction:ltr; } .acv10-xcy > div{ border:1.7px solid var(--line); border-radius:9px; padding:7px 8px; background:var(--paper); min-width:0; font:600 .84rem/1.35 var(--body); color:var(--ink); }
.acv10-xcy > div.on{ border-color:var(--fig-k, var(--ink)); box-shadow:0 0 0 1.5px var(--fig-k, var(--ink)); } .acv10-xcy small{ display:block; font:700 .74rem/1.2 var(--body); color:var(--graphite); } .acv10-xcy code{ font:600 .84rem/1.4 var(--mono); background:none; padding:0; color:var(--ink); display:block; white-space:nowrap; } .acv10-xcy code.on{ background:color-mix(in srgb, var(--hl) var(--hlp), transparent); }
.acv10-xbx{ fill:var(--paper); stroke:var(--ink); stroke-width:1.8; } .acv10-xbx.i{ fill:color-mix(in srgb, var(--fig-k, var(--ink)) 16%, var(--paper)); } .acv10-xbx.d{ fill:color-mix(in srgb, var(--ok) 15%, var(--paper)); } .acv10-xbx.bad{ stroke:var(--pen); stroke-width:3; stroke-dasharray:5 4; }
.acv10-xln{ fill:none; stroke:var(--fig-k, var(--ink)); stroke-width:2.4; stroke-dasharray:7 5; animation:acv10-xgo 1s linear infinite; } .acv10-xln.d{ stroke:var(--ok); } .acv10-xln.off{ stroke:var(--faint); animation:none; } @keyframes acv10-xgo{ to{ stroke-dashoffset:-12; } }
.acv10-xrow{ display:flex; flex-wrap:wrap; gap:6px; justify-content:center; margin-top:8px; direction:ltr; }
.acv10-xdv{ display:grid; gap:2px; direction:ltr; font:600 .84rem/1.3 var(--mono); text-align:center; color:var(--ink); margin-top:8px; } .acv10-xdv span{ min-width:0; padding:2px 0; border-bottom:1px solid var(--line); } .acv10-xdv .r{ color:var(--fig-k, var(--ink)); font-weight:800; border-bottom:0; }
.acv10-xcd{ display:flex; justify-content:center; gap:3px; margin-top:8px; direction:ltr; } .acv10-xcd span{ width:28px; height:34px; display:grid; place-items:center; border:1.6px solid var(--line); border-radius:6px; font:800 1.05rem/1 var(--mono); color:var(--ink); background:var(--paper); } .acv10-xcd span.s{ border-color:var(--pen); color:var(--pen); }
.acv10-xsl{ width:100%; margin:6px 0; min-height:28px; accent-color:var(--fig-s, var(--ink)); }
.acv10-xem{ display:grid; grid-template-columns:minmax(0,1.05fr) minmax(0,1fr); gap:10px; direction:ltr; align-items:start; } .acv10-xem ol{ list-style:none; margin:0; padding:5px; border:1.6px solid var(--line); border-radius:8px; background:var(--paper); font:600 .84rem/1.55 var(--mono); color:var(--ink); min-width:0; } .acv10-xem li{ padding:0 5px; border-radius:4px; white-space:nowrap; } .acv10-xem li.on{ background:color-mix(in srgb, var(--hl) var(--hlp), transparent); }
.acv10-xrg{ display:grid; grid-template-columns:auto minmax(0,1fr); gap:4px 7px; align-items:center; font:700 .86rem/1.2 var(--mono); color:var(--ink); } .acv10-xrg b{ border:1.6px solid var(--line); border-radius:6px; padding:4px 6px; text-align:right; background:var(--paper); } .acv10-xrg b.on{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); }
.acv10-xfl{ margin:8px 0 0; font:700 .82rem/1.3 var(--mono); color:var(--ink); }
.acv10-xseg{ display:block; margin:0 auto; } .acv10-xseg path{ fill:color-mix(in srgb, var(--graphite) 14%, var(--paper)); stroke:var(--graphite); stroke-width:.8; transition:fill .2s; } .acv10-xseg .on path{ fill:#E5383B; stroke:#A4161A; } .acv10-xseg text{ font:700 14px var(--body); fill:var(--graphite); } .acv10-xseg .on text{ fill:#fff; }
.acv10-xside{ display:grid; grid-template-columns:116px minmax(0,1fr); gap:12px; align-items:center; direction:ltr; } .acv10-xbits{ font:700 .92rem/1.6 var(--mono); color:var(--ink); }
@media (prefers-reduced-motion: reduce){ .acv10-xln{ animation:none; } .acv10-xseg path{ transition:none; } }
`;
  if (!document.getElementById('acv10-css2')) { const s = document.createElement('style'); s.id = 'acv10-css2'; s.textContent = CSS; document.head.appendChild(s); }
  const Chips = ({ items, on, pick, cols }) => html`<div className="acv10-xch" style=${{ gridTemplateColumns: `repeat(${cols || items.length}, minmax(0,1fr))` }}>${items.map((s, j) => html`<button key=${s} type="button" aria-pressed=${String(on === j)} onClick=${() => pick(j)}>${s}</button>`)}</div>`;
  const Frame = ({ children, en, a, ar, bar }) => html`<figure className="fig"><div className="fig-stage">${children}</div><${Cap} en=${en} ar=${a} showAr=${ar} />${bar}</figure>`;
  const B = s => `<bdi dir="ltr">${s}</bdi>`;

  /* ── section 1: which type is it? ── */
  const TY = { dir: ['Memory-reference, direct', 'memory-reference و direct'], ind: ['Memory-reference, indirect', 'memory-reference و indirect'], reg: ['Register-reference', 'register-reference'], io: ['Input/output', 'input/output'] };
  const EX = [[0xA064, 'Slide'], [0x2064, 'Direct'], [0x7800, 'Reg'], [0xF800, 'I/O']];
  function Classify({ ar }) {
    const [n, setN] = useState(0xA064), b = K.bin(n, 16), t = K.irType(n), op = b.slice(1, 4), I = b[0], mem = op !== '111';
    const en = `Bits 14-12 = <b>${op}</b>${mem ? ', not 111, so it is a memory reference' : ', so it is <b>not</b> a memory reference'}. Bit 15 = <b>${I}</b>: <b>${TY[t][0]}</b>.`;
    const a = `الـ bits من 14 لـ 12 هي <b>${op}</b>، ${mem ? 'مش 111 يبقى memory' : 'يبقى <b>مش</b> memory'}. والـ bit رقم 15 بـ <b>${I}</b>: يعني <b>${TY[t][1]}</b>.`;
    return html`<${Frame} ar=${ar} en=${en} a=${a}>
      <${Chips} items=${EX.map(x => x[1])} on=${EX.findIndex(x => x[0] === n)} pick=${j => setN(EX[j][0])} />
      <div className="acv10-xir">${['15', '14', '13', '12'].map(x => html`<span key=${x}>${x}</span>`)}<span>11 to 0</span>
        ${[15, 14, 13, 12].map(k => html`<button key=${k} type="button" aria-label=${`bit ${k} = ${(n >> k) & 1}`} aria-pressed=${String(!!((n >> k) & 1))} onClick=${() => setN(n ^ (1 << k))}>${(n >> k) & 1}</button>`)}<i>${b.slice(4).replace(/(....)(?=.)/g, '$1 ')}</i>
        <span>I</span><span style=${{ gridColumn: 'span 3' }}>op-code</span><span>${mem ? 'memory address' : t === 'reg' ? 'register operation' : 'I/O operation'}</span></div>
      <div className="acv10-xty">${Object.keys(TY).map(k => html`<span key=${k} className=${k === t ? 'on' : ''}>${TY[k][0]}</span>`)}</div>
    </${Frame}>`;
  }

  /* ── section 2: the instruction cycle on two real lines (addresses are ours) ── */
  const CP = [['100', 'MOV AX,5'], ['101', 'ADD AX,3']];
  const CY = [
    { at: 'pc', pc: 0, en: '<b>Start.</b> The PC holds the address of the next instruction (our addresses: 100, 101).', ar: '<b>البداية.</b> الـ PC فيه عنوان الـ instruction اللي عليها الدور (العناوين من عندنا: 100 و 101).' },
    { at: 'ir', pc: 0, ir: 0, en: '<b>1. Fetch.</b> The instruction is copied from memory address 100 to the IR.', ar: '<b>الخطوة 1، Fetch.</b> الـ instruction اتنقلت من العنوان 100 في الـ memory للـ IR.' },
    { at: 'cu', pc: 1, ir: 0, en: '<b>2. Decode.</b> The instruction inside the IR gets decoded: MOV, register AX, value 5. The PC now points to the next one.', ar: '<b>الخطوة 2، Decode.</b> بنفهم اللي جوه الـ IR: الأمر MOV والـ register هو AX والقيمة 5. والـ PC بقى على اللي بعدها.' },
    { at: 'alu', pc: 1, ir: 0, ax: 5, en: '<b>3. Execute.</b> The control unit passes the information to the relevant units. AX = 5.', ar: `<b>الخطوة 3، Execute.</b> الـ control unit بعت المعلومات للوحدات المطلوبة. دلوقتي ${B('AX = 5')}.` },
    { at: 'ir', pc: 1, ir: 1, ax: 5, en: '<b>Back to 1. Fetch</b> the next instruction, from address 101.', ar: '<b>نرجع للخطوة 1، Fetch</b> للـ instruction اللي بعدها، من العنوان 101.' },
    { at: 'cu', pc: 2, ir: 1, ax: 5, en: '<b>2. Decode.</b> An addition: AX plus 3.', ar: `<b>الخطوة 2، Decode.</b> عملية جمع: ${B('AX + 3')}.` },
    { at: 'alu', pc: 2, ir: 1, ax: 8, en: '<b>3. Execute.</b> The ALU does the mathematics: 5 + 3 = 8.', ar: `<b>الخطوة 3، Execute.</b> الـ ALU عمل الحسبة: ${B('5 + 3 = 8')}.` },
    { at: 'out', pc: 2, ir: 1, ax: 8, out: 8, en: '<b>4. Store.</b> A result is stored in the main memory or sent to an output device. Then the next fetch, or HALT.', ar: '<b>الخطوة 4، Store.</b> الناتج بيتخزن في الـ main memory أو يروح لـ output device. وبعدها fetch جديد أو HALT.' }];
  function Cycle({ ar }) {
    const [i, ctl] = useSteps(CY.length, 2800), s = CY[i], c = k => s.at === k ? 'on' : '';
    return html`<${Frame} ar=${ar} en=${s.en} a=${s.ar} bar=${html`<${Bar} steps=${CY} i=${i} ctl=${ctl} />`}>
      <div className="acv10-xcy"><div className=${c('pc')}><small>PC</small><code>${100 + s.pc}</code></div>
        <div className=${s.at === 'ir' ? 'on' : ''}><small>IR</small><code>${s.ir === undefined ? '-' : CP[s.ir][1]}</code></div>
        <div style=${{ gridColumn: '1 / -1' }} className=${s.at === 'ir' ? 'on' : ''}><small>Main memory</small>${CP.map((r, j) => html`<code key=${j} className=${s.at === 'ir' && s.ir === j ? 'on' : ''}>${r[0]}: ${r[1]}</code>`)}</div>
        <div className=${c('cu')}><small>Control unit</small>${s.at === 'cu' ? 'decoding' : '-'}</div>
        <div className=${c('alu')}><small>Registers and ALU</small><code>AX = ${s.ax === undefined ? '?' : s.ax}</code></div>
        <div style=${{ gridColumn: '1 / -1' }} className=${c('out')}><small>Result in memory, or output device</small><code>${s.out === undefined ? '-' : s.out}</code></div></div>
    </${Frame}>`;
  }

  /* ── section 3: Flynn's four classes ── */
  const FL = [
    ['SISD', 1, 1, 1, 'Single instruction, single data: a <b>uniprocessor</b> machine that executes a single instruction on a single data stream.', 'الـ <b>SISD</b>: جهاز <b>uniprocessor</b> بينفذ instruction واحدة على data stream واحد.'],
    ['SIMD', 1, 3, 3, 'Single instruction, multiple data: a multiprocessor machine that executes the <b>same instruction on all the CPUs</b>, each with its own data stream.', 'الـ <b>SIMD</b>: كذا processor بينفذوا <b>نفس الـ instruction</b>، وكل واحد له data stream بتاعه.'],
    ['MISD', 3, 3, 1, 'Multiple instruction, single data: <b>different instructions</b> on different PEs, but all of them on the <b>same dataset</b>.', 'الـ <b>MISD</b>: كل PE بينفذ <b>instruction مختلفة</b>، بس كلهم على <b>نفس الـ dataset</b>.'],
    ['MIMD', 3, 3, 3, 'Multiple instruction, multiple data: <b>multiple instructions on multiple data sets</b>.', 'الـ <b>MIMD</b>: <b>كذا instruction على كذا data set</b>.']];
  function Flynn({ ar }) {
    const [k, setK] = useState(0), [nm, I, P, D, en, a] = FL[k], ys = n => n === 1 ? [84] : [30, 84, 138];
    const link = (x1, x2, f, t, c) => { const m = Math.max(f.length, t.length); return Array.from({ length: m }, (_, i) => html`<path key=${c + i} className=${'acv10-xln ' + c} d=${`M${x1} ${f[i % f.length]}L${x2} ${t[i % t.length]}`} />`); };
    return html`<${Frame} ar=${ar} en=${en} a=${a}><${Chips} items=${FL.map(x => x[0])} on=${k} pick=${setK} />
      <${Svg} w=${300} h=${170} label=${`${nm}: ${I} instruction stream, ${P} processor, ${D} data stream`}>
        ${link(74, 118, ys(I), ys(P), 'i')}${link(226, 182, ys(D), ys(P), 'd')}
        ${ys(I).map((y, j) => html`<g key=${'i' + j}><rect x="4" y=${y - 17} width="70" height="34" rx="6" className="acv10-xbx i" /><text x="39" y=${y + 5} textAnchor="middle">Instr ${I > 1 ? j + 1 : ''}</text></g>`)}
        ${ys(P).map((y, j) => html`<g key=${'p' + j}><rect x="118" y=${y - 20} width="64" height="40" rx="6" className="acv10-xbx" /><text x="150" y=${y + 5} textAnchor="middle">${P > 1 ? 'PE ' + (j + 1) : 'CPU'}</text></g>`)}
        ${ys(D).map((y, j) => html`<g key=${'d' + j}><rect x="226" y=${y - 17} width="70" height="34" rx="6" className="acv10-xbx d" /><text x="261" y=${y + 5} textAnchor="middle">Data ${D > 1 ? j + 1 : ''}</text></g>`)}
      </${Svg}></${Frame}>`;
  }

  /* ── section 4: shared or distributed ── */
  function Mimd({ ar }) {
    const [d, setD] = useState(0), [bad, setBad] = useState(false), [more, setMore] = useState(false), n = d && more ? 4 : 3, W = 300, w = n === 4 ? 62 : 74, xs = Array.from({ length: n }, (_, i) => (i + .5) * W / n);
    const cap = bad ? (d ? ['PE 2 failed. The other PEs have their own memory: the failure <b>will not affect the entire system</b>.', 'الـ PE رقم 2 عطل. الباقيين كل واحد معاه memory بتاعته: العطل <b>مش بيأثر على السيستم كله</b>.'] : ['The global memory failed. Every PE needs it: the failure <b>affects the whole system</b>. A failed PE does the same.', 'الـ global memory عطلت. وكل الـ PEs محتاجينها: العطل <b>بيأثر على السيستم كله</b>. ونفس الكلام لو PE عطل.'])
      : more ? (d ? ['A fourth PE with its own memory joins the network: <b>much easier</b>.', 'الـ PE الرابع دخل على الـ network ومعاه memory بتاعته: <b>أسهل بكتير</b>.'] : ['Adding more PEs to an existing shared memory system is <b>very difficult</b>.', 'إضافة PEs لسيستم shared memory موجود <b>صعبة جدًا</b>.'])
      : d ? ['<b>Distributed:</b> every PE has its own local memory. They communicate through the <b>interconnection network</b>. Slightly difficult to program.', 'الـ <b>distributed</b>: كل PE له local memory بتاعته. والكلام بينهم من خلال الـ <b>interconnection network</b>. برمجته أصعب شوية.'] : ['<b>Shared:</b> all PEs have access to one <b>global memory</b>, each over its memory bus. Easy to program.', 'الـ <b>shared</b>: كل الـ PEs بتوصل لـ <b>global memory</b> واحدة، كل واحد من الـ memory bus بتاعه. وبرمجته سهلة.'];
    const dead = i => bad && (!d || i === 1);
    return html`<${Frame} ar=${ar} en=${cap[0]} a=${cap[1]}><${Chips} items=${['Shared', 'Distributed']} on=${d} pick=${j => { setD(j); setBad(false); setMore(false); }} />
      <${Svg} w=${W} h=${176} label=${d ? 'Distributed memory MIMD' : 'Shared memory MIMD'}>
        ${xs.map((x, i) => html`<g key=${i}><path className=${'acv10-xln' + (dead(i) ? ' off' : '')} d=${`M${x} 42V134`} /><rect x=${x - w / 2} y="6" width=${w} height="36" rx="6" className=${'acv10-xbx i' + (dead(i) ? ' bad' : '')} /><text x=${x} y="29" textAnchor="middle">PE ${i + 1}</text>
          ${d ? html`<g><rect x=${x - w / 2} y="64" width=${w} height="36" rx="6" className=${'acv10-xbx d' + (dead(i) ? ' bad' : '')} /><text x=${x} y="87" textAnchor="middle" style=${{ fontSize: '14px' }}>Memory</text></g>` : html`<text x=${x + 7} y="93" style=${{ fontSize: '14px' }}>bus</text>`}</g>`)}
        <rect x="4" y="134" width="292" height="36" rx="6" className=${'acv10-xbx ' + (d ? '' : 'd') + (bad && !d ? ' bad' : '')} /><text x="150" y="157" textAnchor="middle">${d ? 'Interconnection network' : 'Global memory'}</text>
      </${Svg}>
      <div className="acv10-xch" style=${{ gridTemplateColumns: '1fr 1fr', margin: '10px 0 0' }}><button type="button" aria-pressed=${String(bad)} onClick=${() => { setBad(!bad); setMore(false); }}>${bad ? 'Repair' : d ? 'Break PE 2' : 'Break the memory'}</button><button type="button" aria-pressed=${String(more)} onClick=${() => { setMore(!more); setBad(false); }}>${more ? 'Back to 3 PEs' : 'Add a PE'}</button></div>
    </${Frame}>`;
  }
  Object.assign(K, { Chips, Frame });
  window.FIGS = Object.assign(window.FIGS || {}, { 'ac-10-classify': Classify, 'ac-10-cycle': Cycle, 'ac-10-flynn': Flynn, 'ac-10-mimd': Mimd });
})();
(function () {
  const { useState } = React; const { html, useSteps, Bar } = window.FIGKIT, K = window.ACKIT10; if (!K) return;
  const { Circuit, TruthTable, KMap, Chips, Frame, Seven } = K, B = s => `<bdi dir="ltr">${s}</bdi>`, sg = v => (v > 0 ? '+' : '') + v;

  /* ── section 6: signed magnitude in three steps ── */
  const SV = [66, -122, -201, 20, -50];
  function Signed({ ar }) {
    const [m, setM] = useState(8), [v, setV] = useState(-122), r = K.signed(v, m), mag = r.ok ? r.code.slice(1) : '';
    const en = r.ok ? `Range &plusmn;${r.max}: <b>${sg(v)} fits</b>. ${Math.abs(v)} in ${m - 1} bits is ${mag}, read from the last remainder to the first. Sign bit ${r.code[0]}: <b>${sg(v)} = ${r.code}</b>.` : `For m = ${m} the range is -${r.max} to +${r.max}. <b>${sg(v)} is out of range, it can't be represented.</b>`;
    const a = r.ok ? `المدى ${B('&plusmn;' + r.max)} فالرقم ${B(sg(v))} <b>ينفع</b>. القيمة في ${m - 1} bits هي ${B(mag)} والبواقي بتتقري من الآخر للأول. وبعدين الإشارة ${r.code[0]}: <span class="ltr"><b>${sg(v)} = ${r.code}</b></span>` : `لما ${B('m = ' + m)} المدى من ${B('-' + r.max)} لـ ${B('+' + r.max)}. يبقى <b>${B(sg(v))} برا المدى ومش بيتمثل</b>.`;
    return html`<${Frame} ar=${ar} en=${en} a=${a}>
      <${Chips} items=${['m = 8 bits', 'm = 6 bits']} on=${m === 8 ? 0 : 1} pick=${j => setM(j ? 6 : 8)} />
      <${Chips} items=${SV.map(sg)} on=${SV.indexOf(v)} pick=${j => setV(SV[j])} />
      <input className="acv10-xsl" dir="ltr" type="range" min="-210" max="210" step="1" value=${v} onInput=${e => setV(+e.target.value)} onChange=${() => {}} aria-label="Decimal value" />
      <p className="acv10-xeq" style=${{ margin: 0 }}>-${r.max} ≤ <b>${sg(v)}</b> ≤ +${r.max} ${r.ok ? '✓' : '✗'}</p>
      ${r.ok ? html`<div><div className="acv10-xdv" style=${{ gridTemplateColumns: `44px repeat(${Math.max(1, r.div.length)}, minmax(0,1fr))` }}><span>/ 2</span>${r.div.length ? r.div.map((x, i) => html`<span key=${i}>${x[0]}</span>`) : html`<span>0</span>`}<span className="r">rem.</span>${r.div.length ? r.div.map((x, i) => html`<span key=${'r' + i} className="r">${x[2]}</span>`) : html`<span className="r">0</span>`}</div>
        <div className="acv10-xcd">${[...r.code].map((c, i) => html`<span key=${i} className=${i ? '' : 's'}>${c}</span>`)}</div></div>` : null}
    </${Frame}>`;
  }

  /* ── section 9: the lab programs, line by line ── */
  const PR = [['XCHG', ['MOV AX,5', 'MOV BX,3', 'XCHG AX,BX']], ['5+3-2', ['MOV AX,5', 'ADD AX,3', 'SUB AX,2', 'MOV CX,AX']], ['2*5', ['MOV AX,5', 'MOV BX,2', 'MUL BX']], ['10/2', ['MOV AX,10', 'MOV DX,0', 'MOV BX,2', 'DIV BX']],
    ['AND', ['MOV AX,0', 'MOV BX,1', 'AND AX,BX']], ['OR', ['MOV AX,1', 'MOV BX,0', 'OR AX,BX']], ['XOR', ['MOV AX,1', 'MOV BX,1', 'XOR AX,BX']], ['Formula', K.FORMULA(2, 10, 4, 3)]];
  const sh = v => v === undefined ? '?' : v;
  function Tracer({ lines, ar, head }) {
    const S = K.run(lines), [i, ctl] = useSteps(S.length, 2200), { s, ch, en, ar: a } = S[i];
    return html`<${Frame} ar=${ar} en=${en} a=${a} bar=${html`<${Bar} steps=${S} i=${i} ctl=${ctl} />`}>${head}
      <div className="acv10-xem"><ol>${lines.map((l, j) => html`<li key=${j} className=${j === i - 1 ? 'on' : ''}>${l}</li>`)}</ol>
        <div><div className="acv10-xrg">${K.REGS.map(r => [html`<span key=${r}>${r}</span>`, html`<b key=${r + 'v'} className=${ch.includes(r) ? 'on' : ''}>${sh(s[r])}</b>`])}</div><p className="acv10-xfl">ZF ${sh(s.ZF)}  SF ${sh(s.SF)}  CF ${sh(s.CF)}</p></div></div>
    </${Frame}>`;
  }
  function Emu({ ar }) { const [k, setK] = useState(1);
    return html`<${Tracer} key=${k} lines=${PR[k][1]} ar=${ar} head=${html`<${Chips} items=${PR.map(p => p[0])} on=${k} pick=${setK} cols=${4} />`} />`; }

  /* ── section 12: half adder and full adder ── */
  function Adder({ ar }) {
    const [k, setK] = useState(1), [e, setE] = useState({ A: 1, B: 0, Ci: 1 }), C = k ? K.FULL : K.HALF, v = k ? ['A', 'B', 'Ci'] : ['A', 'B'], env = Object.fromEntries(v.map(n => [n, e[n]])), o = K.solve(C.gates, env), c = k ? o.Co : o.C, t = v.reduce((a, n) => a + e[n], 0);
    const en = k ? `<b>Full adder</b>, three inputs. ${t} ${t === 1 ? 'input is' : 'inputs are'} 1, so the result is ${t}: carry out ${c}, sum ${o.S}. Tap the inputs.` : `<b>Half adder</b>: XOR gives the Sum, AND gives the Carry. It has no place for a carry from the previous column. Tap the inputs.`;
    const a = k ? `الـ <b>full adder</b> بـ 3 مداخل. عدد الوحايد ${t} يبقى الناتج ${t}: الـ carry out بـ ${c} والـ sum بـ ${o.S}. دوس على المداخل.` : `الـ <b>half adder</b>: الـ XOR بتطلع الـ Sum والـ AND بتطلع الـ Carry. ومفيش مكان لـ carry جاي من الخانة اللي قبلها. دوس على المداخل.`;
    return html`<${Frame} ar=${ar} en=${en} a=${a}><${Chips} items=${['Half adder', 'Full adder']} on=${k} pick=${setK} />
      <${Circuit} w=${C.w} h=${C.h} label=${k ? 'Full adder circuit' : 'Half adder circuit'} inputs=${C.inputs} gates=${C.gates} outs=${C.outs} env=${env} onInput=${n => setE({ ...e, [n]: 1 - e[n] })} />
      <p className="acv10-xeq">${v.map(n => e[n]).join(' + ')} = ${t} = <b>${c}${o.S}</b> in binary</p>
      <p className="acv10-xeq" style=${{ marginTop: 0 }}>carry ${c}, sum ${o.S}</p></${Frame}>`;
  }

  /* ── section 13: the display ── */
  function Display({ ar }) {
    const [on, setOn] = useState(K.SEG[2]), k = K.SEG.indexOf(on), L = [...'abcdefg'].filter((_, i) => on[i] === '1');
    const en = k >= 0 ? `Input ${K.bin(k, 4)}: digit <b>${K.HEX[k]}</b> needs <b>${L.join(', ')}</b>.${k === 11 || k === 13 ? ' It is drawn as a small letter. ‡' : ''} Tap a segment to change it.` : `Lit: ${L.join(', ') || 'none'}. This is not a digit of the table. Keep tapping, or pick a digit.`;
    const a = k >= 0 ? `المدخل ${B(K.bin(k, 4))}: الرقم <b>${K.HEX[k]}</b> محتاج ${B('<b>' + L.join(', ') + '</b>')}.${k === 11 || k === 13 ? ' ومرسوم حرف small. ‡' : ''} دوس على segment عشان تغيره.` : `اللي منور: ${L.length ? B(L.join(', ')) : 'ولا حاجة'}. ده مش رقم من الجدول. كمل أو اختار رقم.`;
    return html`<${Frame} ar=${ar} en=${en} a=${a}><${Chips} items=${[...K.HEX]} on=${k} pick=${j => setOn(K.SEG[j])} cols=${8} />
      <div className="acv10-xside"><${Seven} on=${on} tap=${i => setOn([...on].map((c, j) => j === i ? String(1 - c) : c).join(''))} /><div className="acv10-xbits">${k >= 0 ? html`<div>ABCD = ${K.bin(k, 4)}</div>` : html`<div>ABCD = ?</div>`}<div>abcdefg</div><div>${on}</div></div></div></${Frame}>`;
  }

  /* ── section 14: from the table column to the equation ── */
  const SN = ['e', 'c', 'f', 'g'], AN = { "e:B'D'": ['the four corners', 'الأربع أركان'], 'e:AB': ['row 11', 'الصف 11'], 'e:AC': ['the lower right square', 'المربع اللي تحت يمين'], "e:CD'": ['column 10', 'العمود 10'] };
  function MapRun({ s, head, ar }) {
    const T = K.TERMS[s], O = K.segOnes(s), G = T.map(K.cellsOf), hx = g => g.map(k => K.HEX[k]).join(', ');
    const steps = [{ en: `<b>Fill the map.</b> Segment ${s} is on for ${hx(O)}. Those cells get a 1.`, ar: `<b>املا الـ map.</b> الـ segment ${s} منور مع: ${B(hx(O))} والخلايا دي ناخد فيها 1.` },
      ...T.map((t, i) => { const w = AN[s + ':' + t]; return { en: `<b>Group ${i + 1}</b>${w ? ', ' + w[0] : ''}: ${hx(G[i])}. What stays the same gives <b>${t}</b>.`, ar: `<b>المجموعة ${i + 1}</b>${w ? '، ' + w[1] : ''}: ${B(hx(G[i]))} واللي ثابت فيها هو ${B('<b>' + t + '</b>')}.` }; }),
      { en: `<b>${s} = ${T.join(' + ')}</b>. One AND for each group, then one OR.${s === 'e' ? '' : ' ‡'}`, ar: `الناتج: <span class="ltr"><b>${s} = ${T.join(' + ')}</b></span>لكل مجموعة AND، وبعدهم OR واحدة.${s === 'e' ? '' : ' ‡'}` }];
    const [i, ctl] = useSteps(steps.length, 2400);
    return html`<${Frame} ar=${ar} en=${steps[i].en} a=${steps[i].ar} bar=${html`<${Bar} steps=${steps} i=${i} ctl=${ctl} />`}>${head}
      <${KMap} side="AB" top="CD" f=${O} groups=${G} upto=${i} max=${270} label=${'Karnaugh map of segment ' + s} />
      <p className="acv10-xeq">${s} = ${i ? T.slice(0, i).join(' + ') : '...'}</p></${Frame}>`;
  }
  function SegMap({ ar }) { const [k, setK] = useState(0); return html`<${MapRun} key=${k} s=${SN[k]} ar=${ar} head=${html`<${Chips} items=${SN.map(x => 'Segment ' + x)} on=${k} pick=${setK} cols=${4} />`} />`; }

  window.FIGS = Object.assign(window.FIGS || {}, { 'ac-10-signed': Signed, 'ac-10-emu': Emu, 'ac-10-adder': Adder, 'ac-10-seven': Display, 'ac-10-segmap': SegMap });
})();
