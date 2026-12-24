// Visuals for the Computer Graphics notes (names 'cg-…'), built on figs.js (window.FIGKIT).
// Every label and caption comes from the course material and the site's notes. build.mjs copies this file to data/; app.js loads it on demand.
(function(){ if (!document.getElementById('fcg-accent')) { const s = document.createElement('style'); s.id = 'fcg-accent'; s.textContent = '[data-fig^="cg-"]{ --fig-k: var(--k-mm); --fig-s: var(--s-mm); }'; document.head.appendChild(s); } })();
/* ── part L1 ── */
// Computer Graphics visuals, Lecture 1 (Introduction): the four tasks, one cube through the rendering pipeline, the geometry stage step by step, constant and flat shading with a light you move,
// rasterization of a triangle with aliasing and anti-aliasing, the frame buffer and its row numbering, one point through the five spaces, point to mesh, raster and vector under zoom.
// Every projection, brightness, pixel count and coordinate is computed here. The scenes (cubes, triangle, house) are ours; the steps and names are the lecture's.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar } = window.FIGKIT;
  const CSS = `
.cgv1-w{ --cgk:var(--fig-k, var(--k-cg, var(--k-hci))); --cgs:var(--fig-s, var(--s-cg, var(--s-hci))); max-width:440px; margin:0 auto; color:var(--ink); }
.cgv1-svg{ display:block; width:100%; height:auto; max-width:400px !important; margin:0 auto; }
.cgv1-svg text{ fill:var(--ink); font:600 15px var(--body); }
.cgv1-svg text.cgv1-mu{ fill:var(--graphite); font-weight:500; } .cgv1-svg text.cgv1-tk{ fill:var(--cgk); font-weight:700; } .cgv1-svg text.cgv1-mo{ font:600 14.5px var(--mono); }
.cgv1-ch{ display:grid; gap:5px; margin:0 0 8px; }
.cgv1-ch button{ min-width:0; font:600 .82rem/1.15 var(--body); min-height:34px; padding:3px 2px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.cgv1-ch button[aria-pressed="true"]{ background:var(--cgs); border-color:transparent; color:#fff; }
.cgv1-cl{ display:grid; gap:5px; margin-top:8px; } .cgv1-cl > div{ min-width:0; border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:4px 2px; text-align:center; font-size:.78rem; line-height:1.3; }
.cgv1-cl b{ display:block; font:700 .88rem/1.35 var(--mono); } .cgv1-cl > div.cgv1-on{ border-color:var(--cgk); box-shadow:0 0 0 1px var(--cgk); background:color-mix(in srgb, var(--cgk) 14%, var(--paper)); } .cgv1-cl > div.cgv1-dim{ opacity:.45; }
.cgv1-sl{ display:grid; grid-template-columns:1fr auto; font-size:.86rem; line-height:1.3; margin-top:7px; } .cgv1-sl input{ grid-column:1 / -1; width:100%; min-width:0; margin:0; min-height:28px; accent-color:var(--cgs); }
.cgv1-rg{ display:grid; grid-template-columns:1fr 1fr; gap:0 14px; }
.cgv1-bx{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:4px 8px; font-size:.84rem; line-height:1.3; transition:background .3s, border-color .3s; } .cgv1-bx b{ display:block; } .cgv1-bx small{ font-size:.76rem; color:var(--graphite); }
.cgv1-bx.cgv1-on{ border-color:var(--cgk); box-shadow:0 0 0 1px var(--cgk); background:color-mix(in srgb, var(--cgk) 16%, var(--paper)); }
.cgv1-bf{ text-align:center; font-size:.76rem; line-height:1.5; color:var(--graphite); } .cgv1-bf.cgv1-on{ color:var(--cgk); font-weight:800; }
.cgv1-pp{ display:grid; grid-template-columns:minmax(0,1fr) 98px; gap:10px; align-items:center; }
@media (prefers-reduced-motion: reduce){ .cgv1-bx{ transition:none; } }
`;
  if (!document.getElementById('cgv1-css')) { const s = document.createElement('style'); s.id = 'cgv1-css'; s.textContent = CSS; document.head.appendChild(s); }

  /* ── a small 3D kit: a cube of side 2 around its own centre, turned, moved, seen by a camera on the z axis ── */
  const r2 = v => Math.round(v * 100) / 100 || 0, B = s => `<bdi dir="ltr">${s}</bdi>`;
  const VX = [[-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1], [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]];
  const FC = [[[0, 0, 1], [4, 5, 6, 7]], [[0, 0, -1], [1, 0, 3, 2]], [[1, 0, 0], [5, 1, 2, 6]], [[-1, 0, 0], [0, 4, 7, 3]], [[0, 1, 0], [7, 6, 2, 3]], [[0, -1, 0], [0, 1, 5, 4]]];
  const ED = VX.flatMap((a, i) => VX.map((b, j) => [i, j]).filter(([, j]) => j > i && a.filter((v, k) => v !== VX[j][k]).length === 1));
  const turn = ([x, y, z], ry, rx) => { const a = ry * Math.PI / 180, b = rx * Math.PI / 180, x1 = x * Math.cos(a) + z * Math.sin(a), z1 = z * Math.cos(a) - x * Math.sin(a); return [x1, y * Math.cos(b) - z1 * Math.sin(b), y * Math.sin(b) + z1 * Math.cos(b)]; };
  const dot = (a, b) => a.reduce((s, v, i) => s + v * b[i], 0), unit = a => a.map(v => v / Math.hypot(...a));
  const LIGHT = unit([-.6, .8, .5]);
  // brightness of a face: a little light everywhere, and more when the face looks at the light (our simple rule)
  const bright = (n, l) => .45 + .55 * Math.max(0, dot(n, l)), ink = b => `color-mix(in srgb, var(--cgk) ${Math.round(100 * b)}%, #000)`;
  // the cube on the drawing: at = centre in the scene, cam = the camera's z; s = pixels for a size of 1 at distance 1
  const place = ({ at = [0, 0, 0], ry = 32, rx = 22, k = 1, cam = 7, s = 170, cx = 0, cy = 0 }) => {
    const w = VX.map(p => turn(p, ry, rx).map((v, i) => v * k + at[i])), pr = p => [cx + s * p[0] / (cam - p[2]), cy - s * p[1] / (cam - p[2])];
    return { P: w.map(pr), F: FC.map(([n, ix]) => { const m = turn(n, ry, rx), c = [0, 1, 2].map(i => ix.reduce((t, j) => t + w[j][i], 0) / 4); return { n: m, ix, see: dot(m, [-c[0], -c[1], cam - c[2]]) > 0 }; }) };
  };
  const path = (P, ix) => 'M' + ix.map(j => P[j].map(r2).join(' ')).join('L') + 'Z';
  // mode: wire (all edges), front (hidden faces removed), const (own colour only), flat (own colour and light)
  const Cube = ({ mode, l = LIGHT, dots, ...o }) => { const { P, F } = place(o);
    if (mode === 'wire') return html`<g>${ED.map(([a, b]) => html`<path key=${a + '-' + b} d=${`M${P[a].map(r2).join(' ')}L${P[b].map(r2).join(' ')}`} stroke="var(--ink)" strokeWidth="1.8" fill="none" />`)}${dots && P.map((p, j) => html`<circle key=${j} cx=${r2(p[0])} cy=${r2(p[1])} r="4" fill="var(--cgk)" />`)}</g>`;
    return html`<g>${F.filter(f => f.see).map((f, j) => html`<path key=${j} d=${path(P, f.ix)} fill=${mode === 'front' ? 'var(--paper)' : ink(mode === 'const' ? 1 : bright(f.n, l))} stroke=${mode === 'front' ? 'var(--ink)' : ink(mode === 'const' ? 1 : bright(f.n, l))} strokeWidth=${mode === 'front' ? 1.8 : .8} strokeLinejoin="round" />`)}</g>`; };
  const Svg = ({ h, w = 300, label, children }) => html`<svg className="cgv1-svg" viewBox=${`0 0 ${w} ${h}`} role="img" aria-label=${label}>${children}</svg>`;
  const Tx = ({ x, y, c, a = 'middle', children }) => html`<text x=${x} y=${y} textAnchor=${a} className=${c ? 'cgv1-' + c : ''}>${children}</text>`;
  const Chips = ({ items, on, pick, cols }) => html`<div className="cgv1-ch" style=${{ gridTemplateColumns: `repeat(${cols || items.length}, minmax(0,1fr))` }}>${items.map((s, j) => html`<button key=${j} aria-pressed=${String(on === j)} onClick=${() => pick(j)}>${s}</button>`)}</div>`;
  const Cells = ({ items }) => html`<div className="cgv1-cl" style=${{ gridTemplateColumns: `repeat(${items.length}, minmax(0,1fr))` }}>${items.map((c, j) => html`<div key=${j} className=${c[2] ? 'cgv1-' + c[2] : ''}>${c[0]}<b>${c[1]}</b></div>`)}</div>`;
  const Slide = ({ label, min, max, step = 1, v, set, show }) => html`<label className="cgv1-sl"><span>${label}</span><b>${show == null ? v : show}</b><input type="range" min=${min} max=${max} step=${step} value=${v} onInput=${e => set(+e.target.value)} onChange=${() => {}} aria-label=${label} /></label>`;
  const Arw = ({ x, y, d = 26 }) => html`<path d=${`M${x} ${y}h${d}M${x + d - 7} ${y - 6}l7 6l-7 6`} stroke="var(--graphite)" strokeWidth="2" fill="none" />`;
  const Free = ({ en, ar, showAr, children }) => html`<figure className="fig"><div className="fig-stage"><div className="cgv1-w" dir="ltr">${children}</div></div><${Cap} en=${en} ar=${ar} showAr=${showAr} /></figure>`;
  const Step = ({ steps, i, ctl, showAr, children }) => html`<figure className="fig"><div className="fig-stage"><div className="cgv1-w" dir="ltr">${children}</div></div><${Cap} ...${steps[i]} showAr=${showAr} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;

  /* ── section 2: the four tasks ── */
  const PIC = ['..######..', '.#......#.', '#..#..#..#', '#........#', '#.#....#.#', '#..####..#', '.#......#.', '..######..'];
  function Tasks({ ar }) {
    const [k, setK] = useState(0), [f, setF] = useState(1), ry = 20 + (f - 1) * 7;
    const cap = [
      ['<b>Imaging:</b> representing a <b>2D image</b>. This picture is only a table of 10 x 8 pixels. There is no object behind it.', 'الـ <b>imaging</b>: تمثيل <b>صورة 2D</b>. الصورة دي مجرد جدول ' + B('10 x 8') + ' pixels، ومفيش جسم وراها.'],
      ['<b>Modeling:</b> representing a <b>3D object</b>. The computer stores points (x, y, z) and a rule to connect them.', 'الـ <b>modeling</b>: تمثيل <b>جسم 3D</b>. الكمبيوتر بيخزن نقط ' + B('(x, y, z)') + ' وقاعدة بتوصلهم.'],
      ['<b>Rendering:</b> constructing a <b>2D image from the 3D model</b>. The model goes in, a picture comes out.', 'الـ <b>rendering</b>: عمل <b>صورة 2D من model 3D</b>. الـ model بيدخل والصورة بتطلع.'],
      ['<b>Animation:</b> <b>simulating changes of objects over time</b>. Move the time: every frame is one new picture.', 'الـ <b>animation</b>: <b>محاكاة تغير الأجسام مع الوقت</b>. حرّك الوقت: كل frame صورة جديدة.']][k];
    return html`<${Free} en=${cap[0]} ar=${cap[1]} showAr=${ar}><${Chips} items=${['Imaging', 'Modeling', 'Rendering', 'Animation']} on=${k} pick=${setK} cols=${2} />
      <${Svg} h=${150} label=${['A small 2D picture made of pixels', 'A cube as points and lines', 'From the wire model to a shaded picture', 'A cube that turns with time'][k]}>
        ${k === 0 && PIC.flatMap((r, y) => [...r].map((c, x) => html`<rect key=${x + '-' + y} x=${75 + x * 15} y=${14 + y * 15} width="15" height="15" fill=${c === '#' ? 'var(--cgk)' : 'var(--paper)'} stroke="var(--line)" strokeWidth="1" />`))}
        ${k === 1 && html`<g>${[4, 5, 6, 7].map((j, i) => html`<${Tx} key=${j} x=${10} y=${36 + i * 24} a="start" c="mo">${`(${VX[j].join(', ')})`}</${Tx}>`)}<${Tx} x=${10} y=${132} a="start" c="mu">... 8 points</${Tx}><${Cube} mode="wire" dots=${true} cx=${214} cy=${76} s=${250} /></g>`}
        ${k === 2 && html`<g><${Cube} mode="wire" cx=${66} cy=${68} s=${200} /><${Arw} x=${130} y=${68} d=${32} /><rect x="176" y="12" width="116" height="112" rx="5" fill="var(--paper)" stroke="var(--ink)" strokeWidth="2.5" /><${Cube} mode="flat" cx=${234} cy=${69} s=${200} /><${Tx} x=${66} y=${143} c="tk">3D model</${Tx}><${Tx} x=${234} y=${143} c="tk">2D image</${Tx}></g>`}
        ${k === 3 && html`<${Cube} mode="flat" cx=${150} cy=${76} s=${260} ry=${ry} />`}</${Svg}>
      ${k === 3 ? html`<${Slide} label="Time (frame)" min=${1} max=${12} v=${f} set=${setF} show=${f + ' of 12'} />` : html`<${Cells} items=${[['in', ['pixels', 'an idea', '3D model'][k]], ['out', ['2D image', '3D object', '2D image'][k], 'on']]} />`}</${Free}>`;
  }

  /* ── section 3: one cube goes through the three stages ── */
  const GRID = (n, inside) => { const o = []; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (inside(x + .5, y + .5)) o.push([x, y]); return o; };
  const inPoly = (P, x, y) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > y) !== (P[j][1] > y) && x < (P[j][0] - P[i][0]) * (y - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) c = !c; return c; };
  function Pipeline({ ar }) {
    const steps = [
      { en: '<b>1. Application stage.</b> Software on the <b>CPU</b>. It reads the geometry database and the user\'s input, and changes the view or the scene. We still have a <b>3D scene</b>.', ar: '<b>المرحلة الأولى: الـ application.</b> ده software على الـ <b>CPU</b>. بتقرا قاعدة بيانات الأشكال ودخل المستخدم، وبتغير المنظر أو المشهد. لسه معانا <b>مشهد 3D</b>.' },
      { en: 'Between two stages there is a <b>FIFO buffer</b>. The data of the cube waits there for the next stage.', ar: 'بين كل مرحلتين فيه <b>FIFO buffer</b>. بيانات المكعب بتستنى فيه لحد ما المرحلة اللي بعدها تاخدها.' },
      { en: '<b>2. Geometry stage.</b> Its own hardware (GE 1 ... GE n) places the object, looks from the camera, removes hidden surfaces and shades. Now the <b>vertices are on the screen plane</b>.', ar: '<b>المرحلة التانية: الـ geometry.</b> ليها hardware خاص (من GE 1 لـ GE n): بتحط الجسم مكانه، وتبص من الكاميرا، وتشيل المستخبي، وتحسب الألوان. دلوقتي <b>الـ vertices بقت على مستوى الشاشة</b>.' },
      { en: 'A second <b>FIFO buffer</b>. What waits here is <b>vertex information</b>, not pixels yet.', ar: 'تاني <b>FIFO buffer</b>. اللي مستني هنا <b>معلومات vertices</b>، لسه مفيش pixels.' },
      { en: '<b>3. Rasterization stage</b> (RU 1 ... RU n). It converts the vertex information into <b>pixel information</b>.', ar: '<b>المرحلة التالتة: الـ rasterization</b> (من RU 1 لـ RU n). بتحوّل معلومات الـ vertices لـ <b>معلومات pixels</b>.' },
      { en: 'The <b>output buffer</b> gives the picture to the <b>video controller</b>. 3D models went in, a <b>2D image</b> comes out.', ar: 'الـ <b>output buffer</b> بيدي الصورة للـ <b>video controller</b>. دخلت models 3D وطلعت <b>صورة 2D</b>.' }];
    const [i, ctl] = useSteps(steps.length, 5200), on = j => i === j ? ' cgv1-on' : '';
    const o = { cx: 45, cy: 45, s: 150 }, g = place(o), n = 18, q = 90 / n, px = g.F.filter(f => f.see).map(f => [bright(f.n, LIGHT), GRID(n, (x, y) => inPoly(f.ix.map(j => g.P[j]), x * q, y * q))]);
    return html`<${Step} steps=${steps} i=${i} ctl=${ctl} showAr=${ar}><div className="cgv1-pp"><div>
        <div className=${'cgv1-bx' + on(0)}><b>1. Application</b><small>CPU 1 ... CPU n, user input</small></div><div className=${'cgv1-bf' + on(1)}>↓ FIFO buffer ↓</div>
        <div className=${'cgv1-bx' + on(2)}><b>2. Geometry</b><small>GE 1 ... GE n</small></div><div className=${'cgv1-bf' + on(3)}>↓ FIFO buffer ↓</div>
        <div className=${'cgv1-bx' + on(4)}><b>3. Rasterization</b><small>RU 1 ... RU n</small></div><div className=${'cgv1-bf' + on(5)}>↓ output buffer ↓</div>
        <div className=${'cgv1-bx' + on(5)}><b>Video controller</b></div></div>
      <div><${Svg} w=${90} h=${90} label="The cube at this point of the pipeline"><rect x="1" y="1" width="88" height="88" rx="4" fill="var(--paper)" stroke="var(--line)" strokeWidth="1.5" />
          ${i < 2 ? html`<${Cube} mode="wire" dots=${true} ...${o} />` : i < 4 ? html`<g><${Cube} mode="front" ...${o} />${[...new Set(g.F.filter(f => f.see).flatMap(f => f.ix))].map(j => html`<circle key=${j} cx=${r2(g.P[j][0])} cy=${r2(g.P[j][1])} r="4" fill="var(--cgk)" />`)}</g>`
            : px.map(([b, l], j) => html`<path key=${j} d=${l.map(([x, y]) => `M${r2(x * q)} ${r2(y * q)}h${q}v${q}h${-q}z`).join('')} fill=${ink(b)} stroke=${i === 4 ? 'var(--paper)' : ink(b)} strokeWidth=".5" />`)}</${Svg}>
        <p className="cgv1-bf cgv1-on" style=${{ margin: '5px 0 0', lineHeight: 1.3 }}>${i < 2 ? '3D scene' : i < 4 ? 'vertices on the screen plane' : i === 4 ? px.reduce((s, x) => s + x[1].length, 0) + ' pixels' : '2D image'}</p></div></div></${Step}>`;
  }

  /* ── section 5: the five steps of the geometry stage on two equal cubes ── */
  function Geometry({ ar }) {
    const cam = 7, near = { at: [-.9, -.15, 0], ry: 32, rx: 22, cam, s: 250, cx: 156, cy: 70 }, far = { ...near, at: [1.1, .5, -5], ry: 58 }, dn = cam - near.at[2], df = cam - far.at[2];
    const steps = [
      { en: '<b>1. Loaded 3D models.</b> Two equal cubes. Each one is defined <b>in its own coordinate system</b>, around its own zero.', ar: '<b>أول خطوة: تحميل الـ models.</b> مكعبين زي بعض، وكل واحد متعرف في <b>نظام الإحداثيات بتاعه</b>، حوالين الصفر بتاعه.' },
      { en: '<b>2. Model transformation.</b> Translation, scaling and rotation put them into <b>one scene</b>. Seen from above: one near the camera, one far.', ar: '<b>تاني خطوة: الـ model transformation.</b> نقل وتكبير ولف عشان يتحطوا في <b>مشهد واحد</b>. ده المنظر من فوق: واحد قريب من الكاميرا وواحد بعيد.' },
      { en: `<b>3. Viewing.</b> The perspective projection gives 2D coordinates. The cubes are equal, but the one at distance ${df} is <b>smaller</b> than the one at ${dn}.`, ar: `<b>تالت خطوة: الـ viewing.</b> الـ perspective بيطلع إحداثيات 2D. المكعبين متساويين، بس اللي على مسافة ${df} بان <b>أصغر</b> من اللي على مسافة ${dn}.` },
      { en: '<b>4. Hidden surface elimination.</b> The back faces, and the part of the far cube behind the near one, <b>are not drawn</b>.', ar: '<b>رابع خطوة: الـ hidden surface elimination.</b> الوشوش اللي ورا، والجزء المستخبي من المكعب البعيد، <b>مش بيترسموا</b>.' },
      { en: '<b>5. Shading: reflection and lighting.</b> Every face gets its colour. Then the result goes to imaging.', ar: '<b>خامس خطوة: الـ shading.</b> كل وش بياخد لونه حسب الإضاءة والانعكاس. وبعدها الناتج يروح للـ imaging.' }];
    const [i, ctl] = useSteps(5, 5200), mode = ['', '', 'wire', 'front', 'flat'][i];
    const top = o => { const w = VX.map(p => turn(p, o.ry, o.rx).map((v, k) => v + o.at[k])); return ED.map(([a, b]) => `M${r2(150 + w[a][0] * 9.5)} ${r2(72 + w[a][2] * 9.5)}L${r2(150 + w[b][0] * 9.5)} ${r2(72 + w[b][2] * 9.5)}`).join(''); };
    const Ax = ({ x }) => html`<g><path d=${`M${x} 80V14M${x} 80H${x + 62}M${x} 80L${x - 34} 114`} stroke="var(--pen)" strokeWidth="2" fill="none" /><${Cube} mode="wire" cx=${x} cy=${80} s=${190} /><${Tx} x=${x} y=${142} c="mu">own (0, 0, 0)</${Tx}></g>`;
    return html`<${Step} steps=${steps} i=${i} ctl=${ctl} showAr=${ar}>
      <${Svg} h=${150} label=${'Step ' + (i + 1) + ' of the geometry stage'}>
        ${i === 0 && html`<g><${Ax} x=${76} /><${Ax} x=${220} /></g>`}
        ${i === 1 && html`<g><path d=${top(far)} stroke="var(--ink)" strokeWidth="1.6" fill="none" /><path d=${top(near)} stroke="var(--ink)" strokeWidth="1.6" fill="none" /><path d=${`M150 138L92 8M150 138L208 8`} stroke="var(--graphite)" strokeDasharray="4 4" strokeWidth="1.3" /><circle cx="150" cy="138" r="6" fill="var(--pen)" /><${Tx} x=${164} y=${143} a="start" c="mu">camera</${Tx}><${Tx} x=${106} y=${76} a="end" c="tk">near</${Tx}><${Tx} x=${204} y=${44} a="start" c="tk">far</${Tx}></g>`}
        ${i > 1 && html`<g><rect x="30" y="3" width="240" height="144" rx="5" fill="var(--paper-2)" stroke="var(--line)" strokeWidth="1.5" /><${Cube} mode=${mode} ...${far} /><${Cube} mode=${mode} ...${near} /></g>`}</${Svg}>
      <${Cells} items=${[['near cube', i < 1 ? 'side 2' : i < 2 ? 'distance ' + dn : `2/${dn} = ${(2 / dn).toFixed(2)}`, i > 1 ? 'on' : ''], ['far cube', i < 1 ? 'side 2' : i < 2 ? 'distance ' + df : `2/${df} = ${(2 / df).toFixed(2)}`, i > 1 ? 'on' : '']]} /></${Step}>`;
  }

  /* ── section 6: constant against flat shading, with a light that moves ── */
  function Shading({ ar }) {
    const [k, setK] = useState(1), [a, setA] = useState(-50), t = a * Math.PI / 180, l = unit([Math.sin(t), .55, Math.cos(t)]), o = { cx: 150, cy: 95, s: 205, ry: 40, rx: 25 };
    const F = place(o).F.filter(f => f.see), name = n => n[1] > .5 ? 'top' : n[0] < 0 ? 'left' : 'right', pc = f => Math.round(100 * (k ? bright(f.n, l) : 1)) + '%', lx = 150 + 118 * Math.sin(t), ly = 40 - 22 * Math.cos(t);
    const cap = k ? ['<b>Flat shading:</b> the object\'s own colour <b>and the lighting condition</b>, one colour for one face. Move the light: the face that looks at it gets brighter. (Our simple brightness rule.)', 'الـ <b>flat shading</b>: لون الجسم <b>ومعاه الإضاءة</b>، ولون واحد لكل وش. حرّك الضوء: الوش اللي باصص عليه بينوّر أكتر. (قاعدة الإضاءة البسيطة دي من عندنا.)']
      : ['<b>Constant (ambient) shading:</b> only the object\'s <b>own colour</b>. Move the light: nothing changes, and you cannot see where one face ends.', 'الـ <b>constant shading أو الـ ambient</b>: <b>لون الجسم</b> بس. حرّك الضوء: مفيش حاجة بتتغير، ومش هتعرف الوش بيخلص فين.'];
    return html`<${Free} en=${cap[0]} ar=${cap[1]} showAr=${ar}><${Chips} items=${['Constant (ambient)', 'Flat']} on=${k} pick=${setK} />
      <${Svg} h=${150} label="A cube and a light"><path d=${`M${r2(lx)} ${r2(ly)}L150 86`} stroke="var(--graphite)" strokeWidth="1.5" strokeDasharray="4 4" /><${Cube} mode=${k ? 'flat' : 'const'} l=${l} ...${o} /><circle cx=${r2(lx)} cy=${r2(ly)} r="9" fill="#f5b301" stroke="var(--ink)" strokeWidth="1.5" /></${Svg}>
      <${Cells} items=${['left', 'top', 'right'].map(s => [s + ' face', pc(F.find(f => name(f.n) === s))])} />
      <${Slide} label="Move the light" min=${-80} max=${80} step=${5} v=${a} set=${setA} show=${a < 0 ? 'left' : a > 0 ? 'right' : 'middle'} /></${Free}>`;
  }

  /* ── section 7: three vertices become pixels; jagged edges and their cure ── */
  const TRI = [[1.1, .8], [9.3, 3.6], [3.2, 9.2]];
  function Raster({ ar }) {
    const [k, setK] = useState(1), [g, setG] = useState(0), n = [8, 16, 32][g], q = 160 / n, T = TRI.map(p => p.map(v => v / 10 * n)), S = 4;
    const cen = GRID(n, (x, y) => inPoly(T, x, y)), cov = []; if (k === 2) for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { let c = 0; for (let a = 0; a < S; a++) for (let b = 0; b < S; b++) if (inPoly(T, x + (a + .5) / S, y + (b + .5) / S)) c++; if (c) cov.push([x, y, c / S / S]); }
    const part = cov.filter(c => c[2] < 1).length, cap = [
      ['What arrives from the geometry stage: only <b>3 vertices</b>. The display cannot show that; it needs pixels.', 'اللي بييجي من مرحلة الـ geometry: <b>3 vertices</b> بس. والشاشة مش بتعرف تعرض ده، هي محتاجة pixels.'],
      [`<b>Rasterization:</b> 3 vertices became <b>${cen.length} pixels</b>. The edges are <b>jagged</b>: that is <b>aliasing</b>. ${g < 2 ? 'Try a finer grid.' : 'The steps are smaller now, but still there.'}`, `الـ <b>rasterization</b>: الـ 3 vertices بقوا <b>${cen.length} pixel</b>. الحواف <b>مسننة</b> وده الـ <b>aliasing</b>. ${g < 2 ? 'جرّب شبكة أدق.' : 'السلالم صغرت بس لسه موجودة.'}`],
      [`<b>Anti-aliasing:</b> a technique to remove aliasing. Here ${part} border pixels get a <b>lighter colour</b>, by how much of them is covered (one common way ‡).`, `الـ <b>anti-aliasing</b>: أسلوب بيشيل التسنين. هنا ${part} pixel على الحافة خدوا <b>لون أفتح</b> على قد الجزء المتغطي منهم (دي طريقة مشهورة ‡).`]][k];
    return html`<${Free} en=${cap[0]} ar=${cap[1]} showAr=${ar}><${Chips} items=${['Vertices', 'Pixels', 'Anti-aliased']} on=${k} pick=${setK} /><${Chips} items=${['8 x 8', '16 x 16', '32 x 32']} on=${g} pick=${setG} />
      <${Svg} h=${172} label=${['Three vertices', 'The triangle as pixels', 'The triangle with smooth edges'][k]}><g transform="translate(70 6)"><rect width="160" height="160" fill="var(--paper)" stroke="var(--line)" />
        ${k === 1 && html`<path d=${cen.map(([x, y]) => `M${r2(x * q)} ${r2(y * q)}h${q}v${q}h${-q}z`).join('')} fill="var(--cgk)" />`}
        ${k === 2 && cov.map(([x, y, c]) => html`<rect key=${x + '-' + y} x=${r2(x * q)} y=${r2(y * q)} width=${q} height=${q} fill="var(--cgk)" fillOpacity=${c} />`)}
        ${n < 32 && html`<path d=${Array.from({ length: n - 1 }, (_, j) => `M${(j + 1) * q} 0V160M0 ${(j + 1) * q}H160`).join('')} stroke="var(--line)" strokeWidth=".7" />`}
        ${k < 2 && html`<path d=${'M' + TRI.map(p => p.map(v => r2(v * 16)).join(' ')).join('L') + 'Z'} fill="none" stroke="var(--ink)" strokeWidth="1.8" strokeDasharray=${k ? '4 3' : null} />`}
        ${k === 0 && TRI.map((p, j) => html`<circle key=${j} cx=${r2(p[0] * 16)} cy=${r2(p[1] * 16)} r="6" fill="var(--pen)" />`)}</g></${Svg}></${Free}>`;
  }

  /* ── section 8: a 12 by 8 frame buffer, and where row 0 is ── */
  function FrameBuffer({ ar }) {
    const C = 12, R = 8, [x, setX] = useState(3), [y, setY] = useState(5), [k, setK] = useState(0), q = 21.5, h = 18.5, L = 34, Tp = 22, scr = k ? R - 1 - y : y, half = scr < R / 2;
    return html`<${Free} en=${`Pixel (${x}, ${y}): column ${x}, row ${y}. Rows are counted from the <b>${k ? 'bottom' : 'top'}</b>, so it is in the <b>${half ? 'upper' : 'lower'} half</b>. In the other numbering its row is 7 - ${y} = <b>${R - 1 - y}</b>.`} ar=${`الـ pixel ${B(`(${x}, ${y})`)}: عمود ${x} وصف ${y}. العد من <b>${k ? 'تحت' : 'فوق'}</b>، يبقى هي في <b>النص اللي ${half ? 'فوق' : 'تحت'}</b>. وفي الترقيم التاني صفها ${B(`7 - ${y} = ${R - 1 - y}`)}.`} showAr=${ar}>
      <${Chips} items=${['Row 0 at the top', 'Row 0 at the bottom']} on=${k} pick=${setK} />
      <${Svg} h=${180} label=${`A frame buffer of 12 by 8 with the pixel ${x}, ${y} on`}>
        ${Array.from({ length: C }, (_, c) => html`<${Tx} key=${'c' + c} x=${L + c * q + q / 2} y=${15} c=${c === x ? 'tk' : 'mu'}>${c}</${Tx}>`)}
        ${Array.from({ length: R }, (_, r) => { const n = k ? R - 1 - r : r; return html`<${Tx} key=${'r' + r} x=${L - 8} y=${Tp + r * h + 15} a="end" c=${n === y ? 'tk' : 'mu'}>${n}</${Tx}>`; })}
        ${Array.from({ length: C * R }, (_, j) => { const c = j % C, r = (j - c) / C; return html`<rect key=${j} x=${L + c * q} y=${Tp + r * h} width=${q} height=${h} fill=${c === x && r === scr ? 'var(--cgk)' : c === x || r === scr ? 'color-mix(in srgb, var(--cgk) 18%, var(--paper))' : 'var(--paper)'} stroke="var(--line)" />`; })}</${Svg}>
      <${Cells} items=${[['elements', `${C} x ${R} = ${C * R}`], ['pixel', `(${x}, ${y})`, 'on']]} />
      <div className="cgv1-rg"><${Slide} label="column" min=${0} max=${C - 1} v=${x} set=${setX} /><${Slide} label="row" min=${0} max=${R - 1} v=${y} set=${setY} /></div></${Free}>`;
  }

  /* ── section 9: one point of a house through the five spaces (a flat scene of ours) ── */
  const HOUSE = [[0, 0], [2, 0], [2, 2], [1, 3], [0, 2]];
  const SP = (() => { const M = [[2, 4, 4], [1.5, 10, 4]].map(([k, a, b]) => p => [k * p[0] + a, k * p[1] + b]), V = p => [p[0] - 8, p[1] - 8], N = p => p.map(v => v / 8), D = p => p.map(v => (v + 1) / 2 * 512);
    const w = M.map(f => HOUSE.map(f)), v = w.map(h => h.map(V)), n = v.map(h => h.map(N)), d = n.map(h => h.map(D)); return [[HOUSE], w, v, n, d]; })();
  function Spaces({ ar }) {
    const nm = ['Model', 'World', 'View', 'NDC', 'Display'], P = SP.map(h => `(${h[0][3].map(r2).join(', ')})`), rng = [[-1, -1, 5, 5], [0, 0, 16, 16], [-8, -8, 8, 8], [-1, -1, 1, 1], [0, 0, 512, 512]];
    const steps = [
      { en: `<b>Model.</b> The house in its own coordinates. Follow the top of the roof: ${P[0]}.`, ar: `الـ <b>Model</b>: البيت في الإحداثيات بتاعته. امشي ورا راس السقف: ${B(P[0])}.` },
      { en: `<b>World.</b> M1 (scale 2, move by (4, 4)) puts it in the scene: ${P[1]}. A second copy comes with its own M2.`, ar: `الـ <b>World</b>: الـ M1 (تكبير 2 ونقل ${B('(4, 4)')}) حطته في المشهد: ${B(P[1])}. وفيه نسخة تانية ليها M2 بتاعتها.` },
      { en: `<b>View.</b> One V for everything: the camera looks at (8, 8), so that point becomes the new zero. The roof is at ${P[2]}.`, ar: `الـ <b>View</b>: V واحدة للكل. الكاميرا باصة على ${B('(8, 8)')} فالنقطة دي بقت الصفر، والسقف بقى ${B(P[2])}.` },
      { en: `<b>NDC.</b> Divide by 8: everything in the window is now from -1 to 1, on any screen. ${P[3]}.`, ar: `الـ <b>NDC</b>: اقسم على 8، فكل اللي في النافذة بقى من ${B('-1')} لـ ${B('1')} على أي شاشة: ${B(P[3])}.` },
      { en: `<b>Display.</b> On a 512 x 512 screen the roof is at ${P[4]}, with row 0 at the bottom. Rasterization makes the pixels.`, ar: `الـ <b>Display</b>: على شاشة ${B('512 x 512')} السقف في ${B(P[4])} والعد من تحت. والـ rasterization بتعمل الـ pixels.` }];
    const [i, ctl] = useSteps(5, 5000), [a, b, c, d] = rng[i], X = x => r2(75 + (x - a) / (c - a) * 150), Y = y => r2(156 - (y - b) / (d - b) * 150), zero = a <= 0 && b <= 0;
    return html`<${Step} steps=${steps} i=${i} ctl=${ctl} showAr=${ar}>
      <${Svg} h=${164} label=${nm[i] + ' space'}><rect x="75" y="6" width="150" height="150" fill="var(--paper)" stroke=${i > 1 ? 'var(--cgk)' : 'var(--line)'} strokeWidth=${i > 1 ? 2.4 : 1.4} />
        ${zero && i < 4 && html`<path d=${`M${X(0)} 6V156M75 ${Y(0)}H225`} stroke="var(--graphite)" strokeWidth="1.3" strokeDasharray="4 3" />`}
        ${SP[i].map((h, j) => html`<path key=${j} d=${'M' + h.map(p => X(p[0]) + ' ' + Y(p[1])).join('L') + 'Z'} fill=${`color-mix(in srgb, var(--cgk) ${j ? 14 : 34}%, var(--paper))`} stroke="var(--ink)" strokeWidth="1.8" />`)}
        <circle cx=${X(SP[i][0][3][0])} cy=${Y(SP[i][0][3][1])} r="5.5" fill="var(--pen)" />
        <${Tx} x=${69} y=${156} a="end" c="mu">${a}</${Tx}><${Tx} x=${69} y=${18} a="end" c="mu">${d}</${Tx}><${Tx} x=${231} y=${156} a="start" c="mu">${c}</${Tx}></${Svg}>
      <${Cells} items=${nm.slice(0, 3).map((s, j) => [s, j <= i ? P[j] : '...', j === i ? 'on' : j > i ? 'dim' : ''])} /><${Cells} items=${nm.slice(3).map((s, j) => [s, j + 3 <= i ? P[j + 3] : '...', j + 3 === i ? 'on' : j + 3 > i ? 'dim' : ''])} /></${Step}>`;
  }

  /* ── section 11: from one point to a mesh ── */
  function Build({ ar }) {
    const see = place({}).F.filter(f => f.see).length, steps = [
      { en: '<b>Point:</b> a location in space, 2D or 3D.', ar: 'الـ <b>point</b>: مكان في الفراغ، 2D أو 3D.' },
      { en: `<b>Vertex:</b> a point in 3D. The cube has <b>${VX.length}</b> of them ‡.`, ar: `الـ <b>vertex</b>: نقطة في الـ 3D. المكعب فيه <b>${VX.length}</b> ‡.` },
      { en: `<b>Edge:</b> a line in 3D connecting <b>two vertices</b>. The cube has <b>${ED.length}</b> ‡.`, ar: `الـ <b>edge</b>: خط في الـ 3D بيوصل <b>اتنين vertices</b>. المكعب فيه <b>${ED.length}</b> ‡.` },
      { en: '<b>Polygon (face, facet):</b> a shape formed by <b>connected vertices</b>. The fundamental unit of 3D graphics.', ar: 'الـ <b>polygon أو الـ face أو الـ facet</b>: شكل من <b>vertices متوصلة</b>. وده الوحدة الأساسية في الـ 3D.' },
      { en: `<b>Mesh:</b> a set of <b>connected polygons</b> forming a surface or object: ${FC.length} faces ‡ (${see} of them face us).`, ar: `الـ <b>mesh</b>: مجموعة <b>polygons متوصلة</b> بتعمل سطح أو جسم: ${FC.length} وشوش ‡ (وإحنا شايفين منهم ${see}).` }];
    const [i, ctl] = useSteps(5, 4000), o = { cx: 150, cy: 78, s: 265 }, g = place(o), f = g.F[0];
    return html`<${Step} steps=${steps} i=${i} ctl=${ctl} showAr=${ar}>
      <${Svg} h=${156} label=${['One point', 'Eight vertices', 'Twelve edges', 'One polygon', 'The mesh of a cube'][i]}>
        ${i === 4 && html`<${Cube} mode="flat" ...${o} />`}${i === 3 && html`<path d=${path(g.P, f.ix)} fill="color-mix(in srgb, var(--cgk) 45%, var(--paper))" />`}${i > 1 && i < 4 && html`<${Cube} mode="wire" ...${o} />`}
        ${g.P.map((p, j) => (i > 0 || j === 6) && i < 4 && html`<circle key=${j} cx=${r2(p[0])} cy=${r2(p[1])} r="5" fill="var(--cgk)" />`)}</${Svg}>
      <${Cells} items=${[['vertices', i ? VX.length : 1, i === 1 ? 'on' : ''], ['edges', i > 1 ? ED.length : 0, i === 2 ? 'on' : ''], ['polygons', i > 3 ? FC.length : i > 2 ? 1 : 0, i > 2 ? 'on' : '']]} /></${Step}>`;
  }

  /* ── section 12: zoom into a raster and a vector circle ── */
  function RasterVector({ ar }) {
    const [z, setZ] = useState(1), n = 16, W = 132, c = n / 2, rad = 6.6, px = GRID(n, (x, y) => Math.hypot(x - c, y - c) <= rad), u = W / n * z, fx = c + rad * Math.SQRT1_2, fy = c - rad * Math.SQRT1_2, o = z === 1 ? [0, 0] : [Math.min(n - n / z, fx - n / z / 2), Math.max(0, fy - n / z / 2)];
    const X = x => r2((x - o[0]) * u), Y = y => r2((y - o[1]) * u), box = (x, id, kid) => html`<svg x=${x} y="22" width=${W} height=${W} style=${{ width: W + 'px', height: W + 'px', maxWidth: 'none', overflow: 'hidden' }}><rect width=${W} height=${W} fill="var(--paper)" />${kid}<rect x=".75" y=".75" width=${W - 1.5} height=${W - 1.5} fill="none" stroke="var(--ink)" strokeWidth="1.5" /></svg>`;
    return html`<${Free} en=${z === 1 ? 'The same circle, stored in two ways. Move the zoom to look at its edge.' : `Zoom ${z}: the raster image has no more data, so its <b>pixels become big squares</b>. The vector image is <b>calculated again</b> from the description and stays smooth: it is <b>resolution independent</b>.`} ar=${z === 1 ? 'نفس الدايرة متخزنة بطريقتين. حرّك الـ zoom وبص على الحافة.' : `عند zoom ${z}: الـ raster معندوش بيانات زيادة فـ <b>الـ pixels بقت مربعات كبيرة</b>. والـ vector <b>بيتحسب تاني</b> من الوصف فبيفضل ناعم: <b>مش مرتبط بدقة معينة</b>.`} showAr=${ar}>
      <${Svg} h=${158} label="A circle as pixels and as a vector shape"><${Tx} x=${72} y=${15} c="tk">Raster</${Tx}><${Tx} x=${228} y=${15} c="tk">Vector</${Tx}>
        ${box(6, 'r', html`<path d=${px.map(([x, y]) => `M${X(x)} ${Y(y)}h${r2(u + .3)}v${r2(u + .3)}h${r2(-u - .3)}z`).join('')} fill="var(--cgk)" />`)}${box(162, 'v', html`<circle cx=${X(c)} cy=${Y(c)} r=${r2(rad * u)} fill="var(--cgk)" />`)}</${Svg}>
      <${Cells} items=${[['stores', `${n} x ${n} = ${n * n} values`], ['stores', '1 circle: centre, r']]} />
      <${Slide} label="Zoom" min=${1} max=${8} v=${z} set=${setZ} show=${'x ' + z} /></${Free}>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'cg-1-tasks': Tasks, 'cg-1-pipeline': Pipeline, 'cg-1-geometry': Geometry, 'cg-1-shading': Shading, 'cg-1-raster': Raster, 'cg-1-buffer': FrameBuffer, 'cg-1-spaces': Spaces, 'cg-1-mesh': Build, 'cg-1-vector': RasterVector });
})();

/* ── part L2 ── */
// Computer Graphics visuals, Lecture 2 (input and output devices): inside the CRT, raster scan against random scan, phosphor decay and interlacing, the two colour CRTs,
// the size of the frame buffer, one LCD pixel, one LED pixel, one plasma cell, the OLED layers.
// Lit pixels, stored values, light levels, memory sizes and colours are computed here; nothing is typed in as a result.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar } = window.FIGKIT;
  const CSS = `
.cgv2-w{ --cgk:var(--fig-k, var(--k-cg, var(--k-hci))); --cgs:var(--fig-s, var(--s-cg, var(--s-hci))); max-width:440px; margin:0 auto; color:var(--ink); }
.cgv2-svg{ display:block; width:100%; height:auto; max-width:440px !important; margin:0 auto; }
.cgv2-svg text{ fill:var(--ink); font:600 15px var(--body); } .cgv2-svg text.cgv2-mu{ fill:var(--graphite); font-weight:500; font-size:14.5px; }
.cgv2-svg text.cgv2-tk{ fill:var(--cgk); font-weight:700; } .cgv2-svg text.cgv2-tr{ fill:var(--pen); font-weight:700; }
.cgv2-gl{ fill:var(--paper); stroke:var(--graphite); stroke-width:2; stroke-linejoin:round; } .cgv2-pt{ fill:var(--paper-2); stroke:var(--graphite); stroke-width:2; }
.cgv2-hot{ fill:color-mix(in srgb, var(--cgk) 24%, var(--paper)); stroke:var(--cgk); stroke-width:2.8; } .cgv2-ln{ fill:none; stroke:var(--graphite); stroke-width:2; stroke-linecap:round; } .cgv2-hl{ fill:none; stroke:var(--cgk); stroke-width:3; stroke-linecap:round; }
.cgv2-bm{ fill:none; stroke:var(--cgk); stroke-linecap:round; stroke-dasharray:5 6; } .cgv2-ax{ fill:none; stroke:var(--graphite); stroke-width:1.4; } .cgv2-ds{ fill:none; stroke:var(--pen); stroke-width:1.6; stroke-dasharray:5 4; }
@media (prefers-reduced-motion: no-preference){ .cgv2-bm{ animation:cgv2-run .8s linear infinite; } } @keyframes cgv2-run{ to{ stroke-dashoffset:-22; } }
.cgv2-cell{ fill:var(--paper); stroke:var(--line); stroke-width:.8; } .cgv2-on{ fill:var(--cgk); stroke:var(--paper); stroke-width:.8; } .cgv2-row{ fill:color-mix(in srgb, var(--pen) 22%, transparent); }
.cgv2-ch{ display:grid; gap:5px; margin:0 0 8px; }
.cgv2-ch button{ min-width:0; font:600 .82rem/1.15 var(--body); min-height:34px; padding:3px 2px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.cgv2-ch button[aria-pressed="true"]{ background:var(--cgs); border-color:transparent; color:#fff; }
.cgv2-cl{ display:grid; gap:5px; margin-top:8px; } .cgv2-cl > div{ min-width:0; border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:4px 2px; text-align:center; font-size:.78rem; line-height:1.3; }
.cgv2-cl b{ display:block; font:700 .92rem/1.3 var(--mono); overflow-wrap:normal; } .cgv2-cl > div.cgv2-g{ border-color:var(--ok); box-shadow:0 0 0 1px var(--ok); } .cgv2-cl > div.cgv2-r{ border-color:var(--pen); box-shadow:0 0 0 1px var(--pen); }
.cgv2-rg{ display:grid; gap:2px 14px; margin-top:6px; } .cgv2-rg label{ display:grid; grid-template-columns:1fr auto; font-size:.86rem; line-height:1.3; min-width:0; }
.cgv2-rg input{ grid-column:1 / -1; width:100%; min-width:0; margin:0; min-height:28px; accent-color:var(--cgs); }
.cgv2-tb{ padding:12px 14px 0; } .cgv2-f{ margin:7px 0 0; font:600 .82rem/1.45 var(--mono); text-align:center; color:var(--ink); }
.cgv2-st{ display:grid; gap:4px; margin-top:8px; } .cgv2-st > div{ display:grid; height:16px; border-radius:4px; overflow:hidden; border:1px solid var(--line); }
`;
  if (!document.getElementById('cgv2-css')) { const s = document.createElement('style'); s.id = 'cgv2-css'; s.textContent = CSS; document.head.appendChild(s); }

  const B = s => `<bdi dir="ltr">${s}</bdi>`, big = v => String(v).replace(/\B(?=(\d{3})+$)/g, ','), pc = v => Math.round(v * 100) + '%';
  const Svg = ({ h, label, children }) => html`<svg className="cgv2-svg" viewBox=${`0 0 300 ${h}`} role="img" aria-label=${label}>${children}</svg>`;
  const Chips = ({ items, on, pick, cols }) => html`<div className="cgv2-ch" style=${{ gridTemplateColumns: `repeat(${cols || items.length}, minmax(0,1fr))` }}>${items.map((s, j) => html`<button key=${j} aria-pressed=${String(on === j)} onClick=${() => pick(j)}>${s}</button>`)}</div>`;
  const Cells = ({ items }) => html`<div className="cgv2-cl" style=${{ gridTemplateColumns: `repeat(${items.length}, minmax(min-content,1fr))` }}>${items.map((c, j) => html`<div key=${j} className=${c[2] ? 'cgv2-' + c[2] : ''}>${c[0]}<b>${c[1]}</b></div>`)}</div>`;
  const Slides = ({ cols = 2, children }) => html`<div className="cgv2-rg" style=${{ gridTemplateColumns: `repeat(${cols}, minmax(0,1fr))` }}>${children}</div>`;
  const Slide = ({ label, min, max, step = 1, v, set, show }) => html`<label><span>${label}</span><b>${show == null ? v : show}</b><input type="range" min=${min} max=${max} step=${step} value=${v} onInput=${e => set(+e.target.value)} onChange=${() => {}} aria-label=${label} /></label>`;
  const Tabs = props => html`<div className="cgv2-w cgv2-tb" dir="ltr"><${Chips} ...${props} /></div>`;
  const Stage = ({ children }) => html`<div className="fig-stage"><div className="cgv2-w" dir="ltr">${children}</div></div>`;
  const RGB = ['#E5383B', '#2BA84A', '#2F6BFF'], mix = (r, g, b) => `rgb(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)})`;
  const arrow = (x1, y1, x2, y2, s = 6) => { const a = Math.atan2(y2 - y1, x2 - x1), p = d => `${(x2 - s * Math.cos(a + d)).toFixed(1)} ${(y2 - s * Math.sin(a + d)).toFixed(1)}`; return `M${x1} ${y1}L${x2} ${y2}M${p(.6)}L${x2} ${y2}L${p(-.6)}`; };

  /* ── section 4: inside the cathode ray tube ── */
  // side view: the beam starts at the filament, is weakened by the grid, narrowed by the focusing system and bent between the plates; front view: the spot. light = strength of the beam, 0..1
  const Tube = ({ part, light, wide, dx, dy, spot }) => { const Y0 = 88, fx = 214, yF = Y0 - dy * 52, on = light > 0, hot = k => part === k ? 'cgv2-hot' : 'cgv2-pt', w = 1.2 + 3 * light;
    return html`<${Svg} h=${172} label="Side view of a cathode ray tube and the front of its screen">
      <path d="M12 66H150L200 22H214Q224 88 214 154H200L150 110H12Z" className="cgv2-gl" />
      <path d="M2 74H12M2 82H12M2 94H12M2 102H12" className="cgv2-ln" />
      <path d="M22 78l8 5l-8 5l8 5l-8 5" className=${part === 'gun' ? 'cgv2-hl' : 'cgv2-ln'} />
      <path d="M42 70h6v13h-6zM42 93h6v13h-6z" className=${hot('grid')} />
      <path d="M62 70h40v7h-40zM62 99h40v7h-40z" className=${hot('focus')} />
      <path d="M114 70h18v6h-18zM114 100h18v6h-18z" className=${hot('defl')} /><rect x="137" y="78" width="14" height="20" className=${hot('defl')} />
      <path d="M208 24Q218 88 208 152" fill="none" stroke=${part === 'phos' ? 'var(--cgk)' : 'var(--graphite)'} strokeWidth=${part === 'phos' ? 6 : 3.5} />
      <path d="M32 88H44" className="cgv2-bm" strokeWidth="4" />
      ${on && (wide ? html`<path d=${`M44 88L${fx - 4} 54M44 88L${fx - 1} 74M44 88L${fx - 1} 102M44 88L${fx - 4} 122`} className="cgv2-bm" strokeWidth=${w} opacity=".75" />` : html`<path d=${`M44 88H128L${fx - 2} ${yF}`} className="cgv2-bm" strokeWidth=${w} />`)}
      <rect x="232" y="54" width="64" height="68" rx="6" className="cgv2-gl" />
      ${on && spot && html`<circle cx=${264 + dx * 24} cy=${88 - dy * 26} r=${wide ? 20 : 6} fill="var(--cgk)" opacity=${wide ? .25 * light + .1 : .25 + .75 * light} />`}
      <text x="264" y="140" textAnchor="middle" className="cgv2-mu">front</text>
      <text x="25" y="58" textAnchor="middle" className=${part === 'gun' ? 'cgv2-tk' : 'cgv2-mu'}>1</text><text x="46" y="58" textAnchor="middle" className=${part === 'grid' ? 'cgv2-tk' : 'cgv2-mu'}>2</text><text x="82" y="58" textAnchor="middle" className=${part === 'focus' ? 'cgv2-tk' : 'cgv2-mu'}>3</text><text x="132" y="58" textAnchor="middle" className=${part === 'defl' ? 'cgv2-tk' : 'cgv2-mu'}>4</text><text x="190" y="18" textAnchor="middle" className=${part === 'phos' ? 'cgv2-tk' : 'cgv2-mu'}>5</text>
      <text x="4" y="166" className="cgv2-tk">${{ gun: '1 heating element', grid: '2 control grid', focus: '3 focusing system', defl: '4 y and x deflection', phos: '5 phosphor screen' }[part] || ''}</text></${Svg}>`; };
  function CrtParts({ ar }) {
    const S = [
      { p: 'gun', l: 1, w: 1, en: '<b>1. Heating element (filament):</b> it works as the electron gun. It gives the electrons.', ar: '<b>الـ heating element (filament):</b> بيشتغل كـ electron gun، وهو اللي بيطلع الإلكترونات.' },
      { p: 'grid', l: .3, w: 1, en: '<b>2. Control grid, small negative voltage:</b> fewer electrons pass. The spot is only <b>less bright</b>.', ar: '<b>الـ control grid بجهد سالب صغير:</b> إلكترونات أقل بتعدي، والنقطة <b>إضاءتها بتقل بس</b>.' },
      { p: 'grid', l: 0, w: 1, en: '<b>2. Control grid, high negative voltage:</b> no electrons pass. The beam is <b>off</b>.', ar: '<b>الـ control grid بجهد سالب عالي:</b> مفيش إلكترونات بتعدي، والشعاع <b>مقفول</b>.' },
      { p: 'focus', l: 1, w: 0, en: '<b>3. Focusing system:</b> the wide beam becomes <b>narrow</b>. Metal cylinders (electrostatic) or coils (magnetic).', ar: '<b>الـ focusing system:</b> الشعاع العريض بيبقى <b>رفيع</b>. بأسطوانات معدن (كهربي) أو ملفات (مغناطيسي).' },
      { p: 'defl', l: 1, w: 0, x: .7, y: .7, en: '<b>4. Deflection system:</b> it moves the beam in <b>y and x</b>. Plates (electrostatic) or coils (magnetic).', ar: '<b>الـ deflection system:</b> بيحرك الشعاع في <b>y و x</b>. بألواح (كهربي) أو ملفات (مغناطيسي).' },
      { p: 'phos', l: 1, w: 0, x: .7, y: .7, en: '<b>5. Phosphor coated screen:</b> it gives light <b>where the beam hits it</b>.', ar: '<b>شاشة الفوسفور:</b> بتنور في <b>المكان اللي الشعاع خبط فيه</b>.' }];
    const [i, ctl] = useSteps(S.length, 3000), s = S[i];
    return html`<${Stage}><${Tube} part=${s.p} light=${s.l} wide=${!!s.w} dx=${s.x || 0} dy=${s.y || 0} spot=${true} /></${Stage}><${Cap} en=${s.en} ar=${s.ar} showAr=${ar} /><${Bar} steps=${S} i=${i} ctl=${ctl} />`;
  }
  function CrtDrive({ ar }) {
    const [x, setX] = useState(4), [y, setY] = useState(6), [g, setG] = useState(3), l = 1 - g / 10, side = (v, a, b, c) => v > 0 ? a : v < 0 ? b : c;
    return html`<${Stage}><${Tube} part=${null} light=${l} wide=${false} dx=${x / 10} dy=${y / 10} spot=${true} />
      <${Slides} cols=${3}><${Slide} label="grid" min=${0} max=${10} v=${g} set=${setG} show=${g ? '-' + g : '0'} /><${Slide} label="x" min=${-10} max=${10} v=${x} set=${setX} /><${Slide} label="y" min=${-10} max=${10} v=${y} set=${setY} /></${Slides}></${Stage}>
      <${Cap} en=${l ? `The spot is ${side(x, 'right', 'left', 'in the middle')} and ${side(y, 'up', 'down', 'at mid height')}, with ${pc(l)} of the light. The <b>grid</b> decides how bright, the <b>deflection</b> decides where. (Scale: ours.)` : 'Grid at its most negative: <b>the beam is off</b>. The deflection still works, but there is nothing to move.'}
        ar=${l ? `النقطة ${side(x, 'يمين', 'شمال', 'في النص')} و${side(y, 'فوق', 'تحت', 'في نص الارتفاع')}، وإضاءتها ${B(pc(l))}. الـ <b>grid</b> بيحدد الإضاءة، والـ <b>deflection</b> بيحدد المكان. (الأرقام من عندنا.)` : 'الـ grid على أعلى جهد سالب: <b>الشعاع مقفول</b>. الـ deflection شغال بس مفيش حاجة يحركها.'} showAr=${ar} />`;
  }
  function Crt({ ar }) { const [k, setK] = useState(0); return html`<figure className="fig"><${Tabs} items=${['Part by part', 'Drive the beam']} on=${k} pick=${setK} />${k ? html`<${CrtDrive} ar=${ar} />` : html`<${CrtParts} ar=${ar} />`}</figure>`; }

  /* ── section 3: the same house by raster scan and by random scan ── */
  const NX = 16, NY = 12, HOUSE = [[1, 5, 8, 1], [8, 1, 14, 5], [1, 5, 14, 5], [1, 10, 14, 10], [14, 10, 14, 5], [1, 5, 1, 10]];
  const lit = new Set(); HOUSE.forEach(([a, b, c, d]) => { const n = Math.max(Math.abs(c - a), Math.abs(d - b)); for (let k = 0; k <= n; k++) lit.add(Math.round(a + (c - a) * k / n) + ',' + Math.round(b + (d - b) * k / n)); });
  const points = new Set(HOUSE.flatMap(([a, b, c, d]) => [a + ',' + b, c + ',' + d]));
  function Scan({ ar }) {
    const n = HOUSE.length, per = NY / n, c = 8.8, T = 24, xr = 157, row = (k, a, b) => `${a * per} to ${b * per - 1}`;
    const S = Array.from({ length: n + 1 }, (_, k) => k === 0 ? { en: 'The same house, two displays. Both beams start now.', ar: 'نفس البيت على شاشتين. والشعاعين هيبدأوا دلوقتي.' }
      : k < n ? { en: `<b>Raster:</b> scan lines ${row(k, k - 1, k)}, pixel by pixel, empty ones too. <b>Random:</b> straight to line ${k} of the list.`, ar: `<b>الـ raster:</b> الصفوف من ${(k - 1) * per} لـ ${k * per - 1} بكل الـ pixels حتى الفاضية. <b>الـ random:</b> رايح على طول للخط رقم ${k}.` }
      : { en: `Done. Raster stores a colour for <b>${NX} x ${NY} = ${NX * NY}</b> pixels, and its slanted lines are stairs. Random stores <b>${2 * n} end points</b> (${n} lines).`, ar: `خلصنا. الـ raster خزّن لون <b>${NX * NY}</b> pixel، وخطوطه المايلة سلالم. والـ random خزّن <b>${2 * n}</b> نقطة بداية ونهاية لـ ${n} خطوط.` });
    const [i, ctl] = useSteps(n + 1, 2200), done = i * per, X = x => xr + (x + .5) * c, Y = y => T + (y + .5) * c, cur = HOUSE[i - 1];
    return html`<figure className="fig"><${Stage}><${Svg} h=${136} label="A house drawn by raster scan and by random scan"><text x="72" y="16" textAnchor="middle" className="cgv2-tk">Raster scan</text><text x="227" y="16" textAnchor="middle" className="cgv2-tk">Random scan</text>
        ${Array.from({ length: NX * NY }, (_, k) => { const x = k % NX, y = (k - x) / NX; return html`<rect key=${k} x=${2 + x * c} y=${T + y * c} width=${c} height=${c} className=${y < done && lit.has(x + ',' + y) ? 'cgv2-on' : 'cgv2-cell'} />`; })}
        ${i > 0 && i < n && html`<g><rect x="2" y=${T + (done - per) * c} width=${NX * c} height=${per * c} className="cgv2-row" /><circle cx=${2 + NX * c} cy=${T + (done - .5) * c} r="4.5" fill="var(--pen)" /></g>`}
        <rect x=${xr} y=${T} width=${NX * c} height=${NY * c} className="cgv2-gl" />
        ${HOUSE.slice(0, i).map(([a, b, d, e], k) => html`<path key=${k} d=${`M${X(a)} ${Y(b)}L${X(d)} ${Y(e)}`} fill="none" stroke=${k === i - 1 && i < n ? 'var(--pen)' : 'var(--cgk)'} strokeWidth="3" strokeLinecap="round" />`)}
        ${cur && i < n && html`<circle cx=${X(cur[2])} cy=${Y(cur[3])} r="4.5" fill="var(--pen)" />`}</${Svg}>
      <${Cells} items=${[['pixels scanned', `${done * NX} / ${NX * NY}`], ['lines drawn', `${i} / ${n}`]]} /></${Stage}><${Cap} ...${S[i]} showAr=${ar} /><${Bar} steps=${S} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 5: phosphor persistence against refresh rate, and interlacing ── */
  // persistence T = the time to fall to one-tenth, so the light after t ms is 10^(-t / T)
  function Decay({ ar }) {
    const [T, setT] = useState(20), [f, setF] = useState(30), P = 1000 / f, low = Math.pow(10, -P / T), need = 1000 / T, ok = low >= .1 - 1e-9, X = t => 30 + t * 2.6, Y = v => 116 - v * 96, SPAN = 100;
    let d = ''; for (let s = 0; s < SPAN; s += P) { d += `${s ? 'L' : 'M'}${X(s).toFixed(1)} ${Y(1)}`; for (let k = 1; k <= 24; k++) { const t = P * k / 24; if (s + t > SPAN) break; d += `L${X(s + t).toFixed(1)} ${Y(Math.pow(10, -t / T)).toFixed(1)}`; } }
    return html`<${Stage}><${Svg} h=${142} label="Light of the phosphor against time"><path d="M30 12V116H294" className="cgv2-ax" /><path d=${`M30 ${Y(.1)}H292`} className="cgv2-ds" /><path d=${d} className="cgv2-hl" />
        <text x="26" y="24" textAnchor="end" className="cgv2-mu">1</text><text x="26" y=${Y(.1) + 3} textAnchor="end" className="cgv2-tr">.1</text><text x="30" y="134" className="cgv2-mu">0</text><text x="294" y="134" textAnchor="end" className="cgv2-mu">${SPAN} ms</text><text x="160" y="134" textAnchor="middle" className="cgv2-mu">light over time</text></${Svg}>
      <${Cells} items=${[['time between redraws', P.toFixed(1) + ' ms'], ['light falls to', pc(low), ok ? 'g' : 'r'], ['rate needed ‡', Math.ceil(need - 1e-9) + ' / s']]} />
      <${Slides}><${Slide} label="persistence" min=${10} max=${50} step=${5} v=${T} set=${setT} show=${T + ' ms'} /><${Slide} label="refresh rate" min=${20} max=${100} step=${5} v=${f} set=${setF} show=${f + ' / s'} /></${Slides}></${Stage}>
      <${Cap} en=${ok ? 'The next redraw comes <b>before</b> the light falls to one-tenth. The picture stays. Now lower the persistence.' : 'The light falls <b>below one-tenth</b> before the next redraw: the picture blinks (flicker). <b>Low persistence needs a higher refresh rate.</b>'}
        ar=${ok ? 'إعادة الرسم بتيجي <b>قبل</b> ما الضوء ينزل للعُشر، فالصورة ثابتة. جرّب تقلل الـ persistence.' : 'الضوء نزل <b>تحت العُشر</b> قبل إعادة الرسم، فالصورة بترعش (flicker). <b>الـ persistence القليل محتاج refresh أعلى.</b>'} showAr=${ar} />`;
  }
  const NL = 12, ORDER = [[...Array(NL).keys()], [...Array(NL).keys()].filter(x => x % 2 === 0).concat([...Array(NL).keys()].filter(x => x % 2))];
  function Lace({ ar }) {
    const q = NL / 4, S = [{ en: `One refresh cycle, ${NL} scan lines. Left: one sweep. Right: <b>2 sweeps</b>.`, ar: `دورة refresh واحدة و ${NL} صف. على الشمال مسحة واحدة، وعلى اليمين <b>مسحتين</b>.` },
      { en: '<b>Quarter of the cycle.</b> Both beams drew 3 lines, but the right one draws only the <b>even</b> lines.', ar: '<b>ربع الدورة.</b> كل شعاع رسم 3 صفوف، بس اللي على اليمين بيرسم <b>الزوجي</b> بس.' },
      { en: '<b>Half of the cycle.</b> Left: the bottom half is still waiting. Right: the <b>even frame</b> already covers the whole height.', ar: '<b>نص الدورة.</b> على الشمال النص اللي تحت لسه مستني. وعلى اليمين الـ <b>even frame</b> غطى الشاشة كلها.' },
      { en: '<b>Three quarters.</b> The right beam went back to the top and draws the <b>odd</b> lines between the even ones.', ar: '<b>تلات أرباع.</b> الشعاع اللي على اليمين رجع فوق وبيرسم <b>الفردي</b> بين الزوجي.' },
      { en: `<b>End.</b> Both drew ${NL} lines. With interlacing each region got light <b>twice</b> in the cycle, so less flicker ‡.`, ar: `<b>النهاية.</b> الاتنين رسموا ${NL} صف. ومع الـ interlacing كل منطقة نورت <b>مرتين</b> في الدورة، فالرعشة أقل ‡.` }];
    const [i, ctl] = useSteps(S.length, 3000), row = (o, y, x0) => { const at = ORDER[o].indexOf(y), on = at < i * q, now = on && at >= (i - 1) * q; return html`<path key=${o + '-' + y} d=${`M${x0} ${32 + y * 8.6}h132`} fill="none" stroke=${now ? 'var(--pen)' : on ? 'var(--cgk)' : 'var(--line)'} strokeWidth=${on ? 5 : 2} />`; };
    return html`<${Stage}><${Svg} h=${140} label="Scan lines without and with interlacing"><text x="72" y="16" textAnchor="middle" className="cgv2-tk">one sweep</text><text x="228" y="16" textAnchor="middle" className="cgv2-tk">interlaced</text>
        ${[0, 1].map(o => html`<g key=${o}><rect x=${o ? 157 : 1} y="23" width="142" height="113" rx="5" className="cgv2-gl" />${ORDER[o].map(y => row(o, y, o ? 162 : 6))}</g>`)}</${Svg}>
      <${Cells} items=${[['lines so far', `${i * q} / ${NL}`], ['frame now', i === 0 ? '-' : i < 3 ? 'even' : 'odd']]} /></${Stage}><${Cap} ...${S[i]} showAr=${ar} /><${Bar} steps=${S} i=${i} ctl=${ctl} />`;
  }
  function Refresh({ ar }) { const [k, setK] = useState(0); return html`<figure className="fig"><${Tabs} items=${['Phosphor fades', 'Interlacing']} on=${k} pick=${setK} />${k ? html`<${Lace} ar=${ar} />` : html`<${Decay} ar=${ar} />`}</figure>`; }

  /* ── section 6: the two colour CRTs ── */
  function Shadow({ ar }) {
    const [v, setV] = useState([255, 255, 0]), put = j => x => setV(v.map((o, k) => k === j ? x : o)), gy = [40, 80, 120], hx = 170, hy = 80, sx = 226;
    const land = y => hy + (hy - y) * (sx - hx) / (hx - 44), n = v.filter(x => x > 0).length, nm = ['red', 'green', 'blue'].filter((_, k) => v[k]), na = ['أحمر', 'أخضر', 'أزرق'].filter((_, k) => v[k]);
    return html`<${Stage}><${Svg} h=${150} label="Three electron guns, the shadow mask and a dot triangle">
        ${gy.map((y, k) => html`<g key=${k}><rect x="6" y=${y - 11} width="34" height="22" rx="4" className="cgv2-gl" style=${{ stroke: RGB[k] }} /><text x="23" y=${y + 5} textAnchor="middle">${'RGB'[k]}</text>${v[k] > 0 && html`<path d=${`M44 ${y}L${hx} ${hy}L${sx - 5} ${land(y).toFixed(1)}`} className="cgv2-bm" style=${{ stroke: RGB[k] }} strokeWidth=${1 + 3 * v[k] / 255} />`}</g>`)}
        <path d=${`M${hx} 18V${hy - 7}M${hx} ${hy + 7}V134`} stroke="var(--ink)" strokeWidth="5" fill="none" /><text x=${hx} y="148" textAnchor="middle" className="cgv2-mu">mask</text>
        <path d=${`M${sx} 22V134`} className="cgv2-ln" />${gy.map((y, k) => html`<circle key=${k} cx=${sx} cy=${land(y)} r="7" fill=${RGB[k]} opacity=${.2 + .8 * v[k] / 255} stroke="var(--ink)" strokeWidth="1" />`)}<text x=${sx} y="148" textAnchor="middle" className="cgv2-mu">screen</text>
        <rect x="250" y="56" width="44" height="48" rx="8" fill=${mix(...v)} stroke="var(--ink)" strokeWidth="1.6" /><text x="272" y="46" textAnchor="middle" className="cgv2-mu">we see</text></${Svg}>
      <${Slides} cols=${3}>${['R gun', 'G gun', 'B gun'].map((s, j) => html`<${Slide} key=${j} label=${s} min=${0} max=${255} step=${51} v=${v[j]} set=${put(j)} />`)}</${Slides}></${Stage}>
      <${Cap} en=${n ? `${n === 1 ? 'One beam passes' : n + ' beams pass'} the <b>same hole</b> and ${n === 1 ? 'hits only its own dot' : 'each hits only its own dot'}: ${nm.join(' + ')}. The eye mixes the dot triangle into one colour.` : 'All the beams are off: the dot triangle is dark, so the pixel is <b>black</b>.'}
        ar=${n ? `الأشعة بتعدي من <b>نفس الخرم</b>، وكل شعاع بيخبط النقطة بتاعته بس: ${na.join(' و')}. والعين بتخلط مثلث النقط في لون واحد.` : 'كل الأشعة مقفولة: المثلث ضلمة، يعني الـ pixel <b>أسود</b>.'} showAr=${ar} />`;
  }
  const DEEP = [['red', '#E5383B', 'أحمر', 1], ['orange', '#F28C28', 'برتقالي', 1.35], ['yellow', '#E9C716', 'أصفر', 1.65], ['green', '#2BA84A', 'أخضر', 2]];
  function Pen({ ar }) {
    const [k, setK] = useState(0), d = DEEP[k], x1 = 130, w = 44, end = x1 + w * d[3] - 6;
    return html`<${Stage}><${Svg} h=${128} label="One beam and two phosphor layers"><rect x="6" y="50" width="44" height="28" rx="4" className="cgv2-gl" /><text x="28" y="69" textAnchor="middle">gun</text>
        <rect x=${x1} y="18" width=${w} height="92" fill=${RGB[0]} opacity=${k < 3 ? .75 : .3} /><rect x=${x1 + w} y="18" width=${w} height="92" fill=${RGB[1]} opacity=${k ? .35 + .15 * k : .2} /><rect x=${x1 + 2 * w} y="18" width="10" height="92" className="cgv2-gl" />
        <path d=${arrow(52, 64, end, 64, 9)} fill="none" stroke="var(--ink)" strokeWidth=${2 + k} strokeLinecap="round" />
        <text x=${x1 + w / 2} y="124" textAnchor="middle" className="cgv2-mu">red</text><text x=${x1 + 1.5 * w} y="124" textAnchor="middle" className="cgv2-mu">green</text><rect x="242" y="42" width="50" height="48" rx="8" fill=${d[1]} stroke="var(--ink)" strokeWidth="1.6" /><text x="267" y="32" textAnchor="middle" className="cgv2-mu">we see</text></${Svg}>
      <${Slides} cols=${1}><${Slide} label="speed of the electrons ‡" min=${0} max=${3} v=${k} set=${setK} show=${`${k + 1} of ${DEEP.length}`} /></${Slides}></${Stage}>
      <${Cap} en=${`${['Slow electrons stop in the first layer', 'A little deeper: more red than green', 'Deeper still: red and green together', 'Fast electrons go through to the second layer'][k]}: <b>${d[0]}</b>. Only <b>${DEEP.length} colours</b> are possible.`}
        ar=${`${['الإلكترونات البطيئة بتقف في أول طبقة', 'دخلت أعمق شوية: الأحمر أكتر من الأخضر', 'دخلت أعمق كمان: أحمر مع أخضر', 'الإلكترونات السريعة بتوصل للطبقة التانية'][k]}، فاللون <b>${d[2]}</b>. وكل اللي ممكن <b>${DEEP.length} ألوان</b> بس.`} showAr=${ar} />`;
  }
  function Mask({ ar }) { const [k, setK] = useState(0); return html`<figure className="fig"><${Tabs} items=${['Shadow mask', 'Beam penetration']} on=${k} pick=${setK} />${k ? html`<${Pen} ar=${ar} />` : html`<${Shadow} ar=${ar} />`}</figure>`; }

  /* ── section 7: how big is the frame buffer, and how many colours ── */
  const SIZE = [[640, 480], [800, 600], [1280, 1024], [1920, 1200]], BITS = [3, 6, 12, 24], gcd = (a, b) => b ? gcd(b, a % b) : a;
  function Buffer({ ar }) {
    const [s, setS] = useState(1), [d, setD] = useState(3), [W, H] = SIZE[s], b = BITS[d], per = b / 3, lv = 2 ** per, px = W * H, by = px * b / 8, g = gcd(W, H), asp = W / g === 8 ? '16:10' : `${W / g}:${H / g}`, show = Math.min(lv, 32);
    return html`<figure className="fig"><${Stage}><${Chips} items=${SIZE.map(z => z.join(' x '))} on=${s} pick=${setS} cols=${2} /><${Chips} items=${BITS.map(z => z + ' bits')} on=${d} pick=${setD} />
      <div className="cgv2-st" aria-hidden="true">${[0, 1, 2].map(c => html`<div key=${c} style=${{ gridTemplateColumns: `repeat(${show}, 1fr)` }}>${Array.from({ length: show }, (_, k) => { const v = 255 * k / (show - 1); return html`<i key=${k} style=${{ background: mix(...[0, 1, 2].map(q => q === c ? v : 0)) }}></i>`; })}</div>`)}</div>
      <p className="cgv2-f">${W} x ${H} = ${big(px)} pixels<br/>x ${b} / 8 = ${big(by)} bytes</p>
      <${Cells} items=${[['levels per gun', `2^${per} = ${lv}`], ['colours', big(2 ** b)], ['aspect', asp]]} /></${Stage}>
      <${Cap} en=${`${b} bits per pixel / 3 guns = <b>${per} bit${per > 1 ? 's' : ''}</b> for each gun. ${b === 24 ? 'This is <b>true colour</b>: nearly 17 million colours, 3 bytes per pixel.' : `Only ${big(lv)} steps from dark to full: see the jumps in the bars.`}`}
        ar=${`نقسم ${B(b + ' / 3')} يطلع لكل gun <b>${B(per + (per > 1 ? ' bits' : ' bit'))}</b>. ${b === 24 ? 'وده الـ <b>true colour</b>: حوالي 17 مليون لون و 3 bytes لكل pixel.' : `عدد الدرجات ${lv} بس، والقفزات باينة في الشرايط.`}`} showAr=${ar} /></figure>`;
  }

  /* ── section 11: one LCD pixel. The voltage (0..1) removes the twist; light passing two crossed polarizers after a twist a is sin²(a) ── */
  const LV = [0, .5, 1], twist = v => 90 * (1 - v), pass = v => Math.sin(twist(v) * Math.PI / 180) ** 2;
  function LcdIn({ v, ar }) {
    const tw = twist(v), out = pass(v), S = [
      { en: '<b>Back light:</b> its light vibrates in <b>all directions</b>. The LCD makes no light of its own.', ar: '<b>الـ back light:</b> ضوءه بيهتز في <b>كل الاتجاهات</b>. والـ LCD نفسها مش بتطلع ضوء.' },
      { en: '<b>First polarizer:</b> only the vertical vibration passes. The light is now <b>polarized</b>.', ar: '<b>أول polarizer:</b> بيعدي الاهتزاز الرأسي بس، فالضوء بقى <b>polarized</b>.' },
      v === 0 ? { en: '<b>Liquid crystal, no field:</b> the twisted crystals turn the light by <b>90 degrees</b>.', ar: '<b>الـ liquid crystal من غير مجال:</b> الـ crystals الملفوفة بتلف الضوء <b>90 درجة</b>.' }
        : v === 1 ? { en: '<b>Liquid crystal, field on:</b> the crystals are straightened. The polarization is <b>not changed</b>.', ar: '<b>الـ liquid crystal مع المجال:</b> الـ crystals اتعدلت، فاتجاه الضوء <b>متغيرش</b>.' }
          : { en: `<b>Liquid crystal, middle voltage:</b> only part of the twist is left: ${tw} degrees here ‡.`, ar: `<b>الـ liquid crystal بجهد متوسط:</b> فاضل جزء من اللفة، هنا ${tw} درجة ‡.` },
      out > .99 ? { en: '<b>Second polarizer</b> (at right angle to the first): the light fits and passes. <b>Pixel ON.</b>', ar: '<b>تاني polarizer</b> (متعامد على الأول): الضوء ماشي معاه فبيعدي. <b>الـ pixel منوّر.</b>' }
        : out < .01 ? { en: '<b>Second polarizer</b> (at right angle to the first): the light does not fit and is blocked. <b>Pixel OFF.</b>', ar: '<b>تاني polarizer</b> (متعامد على الأول): الضوء عكسه فبيتمنع. <b>الـ pixel مطفي.</b>' }
          : { en: `<b>Second polarizer:</b> only a part passes, ${pc(out)} in our simple model ‡. An <b>intermediate intensity</b>.`, ar: `<b>تاني polarizer:</b> جزء بس بيعدي، ${B(pc(out))} في الحساب المبسط بتاعنا ‡. يعني <b>إضاءة متوسطة</b>.` }];
    const [i, ctl] = useSteps(4, 2800), Y = 74, rod = (x, a, L) => { const r = a * Math.PI / 180, dx = Math.sin(r) * L, dy = Math.cos(r) * L; return `M${(x - dx).toFixed(1)} ${(Y - dy).toFixed(1)}L${(x + dx).toFixed(1)} ${(Y + dy).toFixed(1)}`; };
    const plate = (x, k, hz) => html`<g><rect x=${x - 17} y="30" width="34" height="88" rx="4" className=${i === k ? 'cgv2-hot' : 'cgv2-pt'} /><path d=${hz ? [44, 59, 74, 89, 104].map(y => `M${x - 12} ${y}h24`).join('') : [-10, -3.5, 3, 9.5].map(q => `M${x + q} 37v74`).join('')} className="cgv2-ln" strokeWidth="1.6" /></g>`;
    const lens = Array.from({ length: 7 }, (_, k) => [125 + k * 12, tw * k / 6]);
    return html`<${Stage}><${Svg} h=${150} label="Light through one LCD pixel"><rect x="3" y="30" width="24" height="88" rx="4" fill="#FFF3B0" stroke=${i === 0 ? 'var(--cgk)' : 'var(--graphite)'} strokeWidth=${i === 0 ? 3 : 2} />
        <path d=${rod(42, 0, 15) + rod(42, 90, 9) + rod(42, 45, 12) + rod(42, -45, 12)} className="cgv2-hl" strokeWidth="2" />
        ${plate(72, 1, false)}${i >= 1 && html`<path d=${rod(102, 0, 15)} className="cgv2-hl" />`}
        <rect x="114" y="30" width="96" height="88" rx="4" className=${i === 2 ? 'cgv2-hot' : 'cgv2-gl'} />${lens.map(([x, a], k) => html`<path key=${k} d=${rod(x, a, 3 + 11 * (1 - v))} fill="none" stroke="var(--ink)" strokeWidth="4.5" strokeLinecap="round" />`)}
        ${i >= 2 && html`<path d=${rod(220, tw, 9)} className="cgv2-hl" />`}${plate(248, 3, true)}
        <rect x="272" y="50" width="26" height="48" rx="5" fill=${i >= 3 ? mix(255 * out, 243 * out, 176 * out) : 'none'} stroke="var(--ink)" strokeWidth="1.6" />
        <text x="4" y="20" className="cgv2-mu">light</text><text x="72" y="20" textAnchor="middle" className="cgv2-mu">vertical</text><text x="162" y="20" textAnchor="middle" className="cgv2-mu">crystals</text><text x="296" y="20" textAnchor="end" className="cgv2-mu">horizontal</text>
        <text x="4" y="142" className="cgv2-tk">twist ${tw}°</text><text x="296" y="142" textAnchor="end" className="cgv2-tk">${i >= 3 ? 'passes: ' + pc(out) : ''}</text></${Svg}></${Stage}><${Cap} ...${S[i]} showAr=${ar} /><${Bar} steps=${S} i=${i} ctl=${ctl} />`;
  }
  function Lcd({ ar }) { const [k, setK] = useState(0); return html`<figure className="fig"><${Tabs} items=${['No voltage', 'Middle', 'Full voltage']} on=${k} pick=${setK} /><${LcdIn} key=${k} v=${LV[k]} ar=${ar} /></figure>`; }

  /* ── section 12: one LED pixel, from near and from far ── */
  function Led({ ar }) {
    const [v, setV] = useState([255, 153, 0]), [far, setFar] = useState(0), put = j => x => setV(v.map((o, k) => k === j ? x : o)), n = [2, 5, 14][far], P = 116 / n, gap = [3, 1.2, 0][far];
    return html`<figure className="fig"><${Stage}><${Chips} items=${['Near', 'Middle', 'Far']} on=${far} pick=${setFar} />
      <${Svg} h=${148} label="Three diodes of one pixel and the screen seen from a distance"><text x="68" y="16" textAnchor="middle" className="cgv2-tk">one pixel</text><text x="226" y="16" textAnchor="middle" className="cgv2-tk">the screen</text>
        <rect x="4" y="24" width="128" height="118" rx="8" className="cgv2-gl" />
        ${v.map((x, k) => { const c = 28 + k * 40, l = x / 255; return html`<g key=${k}><path d=${arrow(c, 136, c, 104, 7)} fill="none" stroke="var(--graphite)" strokeWidth=${.6 + 4 * l} opacity=${x ? 1 : .3} /><circle cx=${c} cy="66" r=${12 + 7 * l} fill=${RGB[k]} opacity=${.28 * l} /><path d=${`M${c - 11} 84V64a11 11 0 0 1 22 0V84Z`} fill=${RGB[k]} fillOpacity=${.12 + .88 * l} stroke="var(--ink)" strokeWidth="1.5" /><text x=${c} y="44" textAnchor="middle">${'RGB'[k]}</text></g>`; })}
        <rect x="168" y="24" width="116" height="116" fill="#111" />
        ${Array.from({ length: n * n }, (_, k) => { const x = 168 + (k % n) * P, y = 24 + Math.floor(k / n) * P; return far === 2 ? html`<rect key=${k} x=${x} y=${y} width=${P + .3} height=${P + .3} fill=${mix(...v)} />` : html`<g key=${k}>${v.map((q, j) => html`<rect key=${j} x=${x + gap + j * (P - gap) / 3} y=${y + gap} width=${(P - gap) / 3 - gap} height=${P - 2 * gap} fill=${mix(...[0, 1, 2].map(z => z === j ? q : 0))} />`)}</g>`; })}</${Svg}>
      <${Slides} cols=${3}>${['R', 'G', 'B'].map((s, j) => html`<${Slide} key=${j} label=${s} min=${0} max=${255} step=${51} v=${v[j]} set=${put(j)} />`)}</${Slides}></${Stage}>
      <${Cap} en=${`The value in the frame buffer sets the <b>current</b>, and more current gives more light. ${['Near the screen you see three separate subpixels.', 'A few steps back, the subpixels start to mix.', `From far the eye sees <b>one colour</b>: the mixture (${v.join(', ')}).`][far]}`}
        ar=${`القيمة اللي في الـ frame buffer بتحدد <b>التيار</b>، وكل ما زاد النور زاد. ${['من قريب بتشوف التلات أجزاء لوحدهم.', 'ارجع خطوتين والأجزاء بتبدأ تختلط.', `من بعيد العين بتشوف <b>لون واحد</b> وهو الخليط ${B('(' + v.join(', ') + ')')}.`][far]}`} showAr=${ar} /></figure>`;
  }

  /* ── section 13: one plasma cell ── */
  function PlasmaIn({ c, ar }) {
    const nm = ['red', 'green', 'blue'][c], na = ['أحمر', 'أخضر', 'أزرق'][c], S = [
      { en: 'One sub-pixel at rest: a small cell full of <b>noble gas</b>, with electrodes above and below. No light.', ar: 'الـ sub-pixel وهو مرتاح: خلية صغيرة مليانة <b>غاز خامل</b>، وفوقها وتحتها electrodes. مفيش ضوء.' },
      { en: '<b>1. Voltage:</b> the electrodes pass a high voltage, and the gas turns into <b>plasma</b>. Free electrons hit the gas atoms.', ar: '<b>الأول الجهد:</b> الـ electrodes بتدي جهد عالي فالغاز بيبقى <b>plasma</b>، والإلكترونات الحرة بتخبط في الذرات.' },
      { en: '<b>2. UV:</b> an excited atom relaxes and releases a photon of <b>ultraviolet light</b>. We cannot see it.', ar: '<b>بعدها الـ UV:</b> الذرة لما تهدى بتطلع photon من الـ <b>ultraviolet</b>، وده إحنا مش بنشوفه.' },
      { en: `<b>3. Phosphor:</b> the UV hits the ${nm} phosphor, and it gives <b>visible ${nm} light</b> through the front glass.`, ar: `<b>وفي الآخر الفوسفور:</b> الـ UV بيخبط الفوسفور، فيطلع <b>ضوء ${na} بنشوفه</b> من الزجاج الأمامي.` }];
    const [i, ctl] = useSteps(4, 3000), G = [[112, 74], [140, 90], [166, 72], [188, 92], [126, 104], [160, 106]], uv = [[112, 74, 94, 96], [140, 90, 134, 122], [188, 92, 206, 104], [160, 106, 168, 122]];
    return html`<${Stage}><${Svg} h=${186} label="Cross section of one plasma cell"><rect x="60" y="30" width="180" height="12" className="cgv2-gl" /><rect x="60" y="42" width="180" height="14" className="cgv2-pt" />
        <path d="M94 45h40v8h-40zM166 45h40v8h-40z" className=${i === 1 ? 'cgv2-hot' : 'cgv2-ln'} fill="var(--graphite)" />
        <path d="M78 56h8v72h-8zM214 56h8v72h-8z" fill="var(--graphite)" stroke="none" /><path d="M90 58V124H210V58" fill="none" stroke=${RGB[c]} strokeWidth="7" opacity=${i === 3 ? 1 : .5} />
        <rect x="60" y="128" width="180" height="14" className="cgv2-pt" /><rect x="120" y="131" width="60" height="8" className=${i === 1 ? 'cgv2-hot' : 'cgv2-ln'} fill="var(--graphite)" /><rect x="60" y="142" width="180" height="12" className="cgv2-gl" />
        ${i >= 1 && html`<rect x="96" y="60" width="108" height="58" rx="10" fill="#B26BFF" opacity=".26" />`}${G.map(([x, y], k) => html`<g key=${k}><circle cx=${x} cy=${y} r="5" fill=${i ? '#B26BFF' : 'none'} stroke="var(--ink)" strokeWidth="1.5" />${i === 1 && html`<circle cx=${x + 10} cy=${y - 6} r="2.4" fill="var(--pen)" />`}</g>`)}
        ${i >= 2 && uv.map((u, k) => html`<path key=${k} d=${arrow(...u)} fill="none" stroke="#8A3FFC" strokeWidth="2.4" strokeDasharray="4 3" />`)}
        ${i === 3 && [118, 150, 182].map((x, k) => html`<path key=${k} d=${arrow(x, 28, x, 5, 7)} fill="none" stroke=${RGB[c]} strokeWidth="3.6" strokeLinecap="round" />`)}
        <text x="2" y="42" className="cgv2-mu">front</text><text x="2" y="56" className="cgv2-mu">glass</text><text x="298" y="54" textAnchor="end" className=${i === 1 ? 'cgv2-tk' : 'cgv2-mu'}>display</text><text x="298" y="95" textAnchor="end" className=${i === 3 ? 'cgv2-tk' : 'cgv2-mu'}>phosphor</text><text x="2" y="94" className="cgv2-mu">barrier</text><text x="298" y="140" textAnchor="end" className=${i === 1 ? 'cgv2-tk' : 'cgv2-mu'}>address</text><text x="2" y="152" className="cgv2-mu">rear</text>
        <text x="150" y="176" textAnchor="middle" className="cgv2-tk">${['gas', 'voltage → plasma', 'voltage → plasma → UV', 'voltage → UV → phosphor → light'][i]}</text></${Svg}></${Stage}><${Cap} ...${S[i]} showAr=${ar} /><${Bar} steps=${S} i=${i} ctl=${ctl} />`;
  }
  function Plasma({ ar }) { const [c, setC] = useState(0); return html`<figure className="fig"><${Tabs} items=${['Red cell', 'Green cell', 'Blue cell']} on=${c} pick=${setC} /><${PlasmaIn} key=${c} c=${c} ar=${ar} /></figure>`; }

  /* ── section 14: the OLED layers of the slide ── */
  function Oled({ ar }) {
    const L = [['cathode', 'pt'], ['emissive layer', 'gl'], ['conductive layer', 'gl'], ['anode', 'pt'], ['substrate', 'gl']], y = k => 20 + k * 27, S = [
      { h: -1, en: 'The five layers of the slide, <b>from top to bottom</b>. The two in the middle are organic: molecules or polymers.', ar: 'الخمس طبقات زي السلايد <b>من فوق لتحت</b>. والاتنين اللي في النص مواد organic.' },
      { h: 1, en: '<b>1. Current flows.</b> The cathode gives <b>electrons</b> to the emissive layer; the anode removes electrons from the conductive layer.', ar: '<b>الأول التيار بيمشي.</b> الـ cathode بيدي <b>إلكترونات</b> للـ emissive layer، والـ anode بياخد إلكترونات من الـ conductive layer.' },
      { h: 2, en: '<b>2. Holes.</b> Where an electron was taken away, the conductive layer now has a <b>hole</b>.', ar: '<b>بعدها الـ holes.</b> كل مكان اتاخد منه إلكترون في الـ conductive layer بقى فيه <b>hole</b>.' },
      { h: 1, en: '<b>3. Recombine.</b> The holes jump to the emissive layer and meet the electrons. The extra energy leaves as <b>light</b>.', ar: '<b>وفي الآخر الاتحاد.</b> الـ holes بتنط للـ emissive layer وتتحد مع الإلكترونات، والطاقة الزيادة بتطلع <b>ضوء</b>.' }];
    const [i, ctl] = useSteps(4, 3400), xs = [188, 215, 242], el = (x, yy, k) => html`<g key=${'e' + k}><circle cx=${x} cy=${yy} r="7.5" fill="var(--cgk)" /><path d=${`M${x - 4} ${yy}h8`} stroke="var(--paper)" strokeWidth="2" /></g>`, ho = (x, yy, k) => html`<circle key=${'h' + k} cx=${x} cy=${yy} r="6.8" fill="var(--paper)" stroke="var(--pen)" strokeWidth="2.4" />`;
    return html`<figure className="fig"><${Stage}><${Svg} h=${186} label="The layers of an OLED pixel">
        ${L.map(([n, c], k) => html`<g key=${k}><rect x="30" y=${y(k)} width="226" height="27" className=${S[i].h === k ? 'cgv2-hot' : 'cgv2-' + c} /><text x="38" y=${y(k) + 19}>${n}</text></g>`)}
        <path d=${`M256 ${y(0) + 13}H282V${y(2)}M282 ${y(2) + 12}V${y(3) + 13}H256M276 ${y(2)}h12M272 ${y(2) + 12}h20`} className=${i ? 'cgv2-hl' : 'cgv2-ln'} />
        ${i === 1 && xs.map((x, k) => html`<g key=${k}>${el(x, y(1) + 14, k)}<path d=${arrow(x, y(2) + 6, x, y(3) + 12, 6)} className="cgv2-ln" /></g>`)}
        ${i === 2 && xs.map((x, k) => html`<g key=${k}>${el(x, y(1) + 14, k)}${ho(x, y(2) + 14, k)}</g>`)}
        ${i === 3 && xs.map((x, k) => html`<g key=${k}><circle cx=${x} cy=${y(1) + 14} r="13" fill="#FFD43B" opacity=".75" />${el(x - 5, y(1) + 14, k)}${ho(x + 6, y(1) + 14, k)}<path d=${arrow(x, y(2) + 4, x, y(5) + 24, 8)} fill="none" stroke="#E0A800" strokeWidth="3.4" strokeLinecap="round" /></g>`)}
        ${i > 0 && html`<g>${el(12, 172, 'k')}<text x="24" y="177" className="cgv2-mu">electron</text></g>`}${i > 1 && html`<g>${ho(100, 172, 'k')}<text x="112" y="177" className="cgv2-mu">hole</text></g>`}</${Svg}></${Stage}>
      <${Cap} ...${S[i]} showAr=${ar} /><${Bar} steps=${S} i=${i} ctl=${ctl} /></figure>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'cg-2-crt': Crt, 'cg-2-scan': Scan, 'cg-2-refresh': Refresh, 'cg-2-mask': Mask, 'cg-2-buffer': Buffer, 'cg-2-lcd': Lcd, 'cg-2-led': Led, 'cg-2-plasma': Plasma, 'cg-2-oled': Oled });
})();

/* ── part L3 ── */
// Computer Graphics visuals, Lecture 3 (line algorithms): the pixel tracer for DDA, midpoint and Bresenham, implicit equations, why the vertical distance is enough,
// the midpoint M and the distances d1, d2, the pseudo code run line by line, rounding too early, the three algorithms side by side, and the other slopes.
// Every pixel, d, P and y is computed here with the slides' rules: Round(y) = Floor(0.5 + y), d = 0 goes to NE, P = 0 goes to y + 1.
(function () {
  const { useState, useRef, useEffect } = React;
  const { html, useSteps, Cap } = window.FIGKIT;
  const CSS = `
.cgv3-ch{ display:grid; gap:6px; margin:0 0 8px; direction:ltr; }
.cgv3-ch button{ min-width:0; min-height:34px; padding:3px 2px; font:700 .84rem/1.15 var(--body); border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.cgv3-ch button[aria-pressed="true"]{ background:var(--fig-s, var(--s-mm)); border-color:transparent; color:#fff; }
.cgv3-sel{ display:block; width:100%; min-height:34px; margin:0 0 8px; padding:3px 8px; font:600 .86rem/1.2 var(--body); border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); direction:ltr; }
.cgv3-own{ display:grid; grid-template-columns:repeat(4, minmax(0,1fr)); gap:6px; margin:0 0 8px; direction:ltr; }
.cgv3-own label{ font:600 .8rem/1.2 var(--mono); color:var(--ink); } .cgv3-own input{ width:100%; min-width:0; min-height:32px; box-sizing:border-box; padding:2px 5px; font:600 .95rem/1.2 var(--mono); border-radius:6px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); }
.cgv3-duo{ display:flex; flex-wrap:wrap; gap:8px 12px; align-items:flex-start; direction:ltr; } .cgv3-duo > *{ flex:1 1 250px; min-width:0; }
.cgv3-rule{ margin:0 0 5px; text-align:center; font:600 .8rem/1.4 var(--mono); color:var(--ink); direction:ltr; }
.cgv3-tab{ max-height:128px; overflow-y:auto; border:1px solid var(--line); border-radius:8px; background:var(--paper); scrollbar-width:thin; direction:ltr; position:relative; }
.cgv3-tab > div{ display:grid; font:600 .82rem/1.25 var(--mono); color:var(--ink); } .cgv3-tab > div > span{ padding:3px 5px; text-align:center; min-width:0; white-space:nowrap; }
.cgv3-tab > .cgv3-hd{ position:sticky; top:0; background:var(--paper-2); border-bottom:1px solid var(--line); font:700 .8rem/1.25 var(--body); }
.cgv3-tab > .cgv3-now{ background:color-mix(in srgb, var(--fig-k, var(--k-mm)) 20%, var(--paper)); }
@media (min-width:701px){ .cgv3-duo .cgv3-tab{ max-height:210px; } }
.cgv3-svg text{ font-family:var(--mono); font-weight:600; font-size:15px; }
.cgv3-gl{ stroke:var(--line); stroke-width:1; } .cgv3-off{ fill:var(--paper); }
.cgv3-px{ fill:color-mix(in srgb, var(--fig-k, var(--k-mm)) 52%, var(--paper)); } .cgv3-cur{ fill:var(--fig-s, var(--s-mm)); } .cgv3-bad{ stroke:var(--pen); stroke-width:2.4; fill:none; stroke-linecap:round; }
.cgv3-ln{ stroke:var(--ink); stroke-width:2; fill:none; stroke-linecap:round; } .cgv3-cand{ fill:none; stroke:var(--ink); stroke-width:1.6; stroke-dasharray:4 3; }
.cgv3-dot{ fill:var(--ink); stroke:var(--paper); stroke-width:1.8; } .cgv3-d1{ stroke:var(--ok); stroke-width:4; } .cgv3-d2{ stroke:var(--pen); stroke-width:4; }
.cgv3-bar{ display:flex; gap:8px; align-items:center; padding:0 12px 12px; direction:ltr; } .cgv3-bar .cgv3-n{ flex:1; font:600 .84rem/1.2 var(--mono); color:var(--graphite); }
.cgv3-code{ margin:0; border:1px solid var(--line); border-radius:8px; overflow:hidden; background:var(--paper); direction:ltr; } .cgv3-code > div{ font:600 .76rem/1.35 var(--mono); padding:2px 6px; white-space:pre; color:var(--ink); border-left:4px solid transparent; }
.cgv3-code > .cgv3-now{ background:color-mix(in srgb, var(--fig-k, var(--k-mm)) 20%, var(--paper)); border-left-color:var(--fig-s, var(--s-mm)); }
.cgv3-vars{ display:grid; gap:5px; margin:8px 0 0; direction:ltr; } .cgv3-vars span{ text-align:center; border:1px solid var(--line); border-radius:7px; background:var(--paper); padding:3px 2px; font:600 .8rem/1.25 var(--body); color:var(--graphite); min-width:0; } .cgv3-vars b{ display:block; font:700 .95rem/1.25 var(--mono); color:var(--ink); }
.cgv3-pt{ position:relative; display:grid; grid-template-columns:18px repeat(6, minmax(0,1fr)); gap:0; max-width:340px; margin:0 auto; direction:ltr; }
.cgv3-pt > i{ font:600 .8rem/1 var(--mono); color:var(--graphite); display:grid; place-items:center; min-height:18px; }
.cgv3-pt > button{ position:relative; aspect-ratio:1; min-width:0; padding:0; border:1px dotted var(--line); background:transparent; cursor:pointer; display:grid; place-items:center; } .cgv3-pt > button b{ position:relative; z-index:1; display:grid; place-items:center; width:30px; height:26px; border-radius:7px; font:700 .84rem/1 var(--mono); background:var(--paper); color:var(--ink); border:1.5px solid var(--faint); }
.cgv3-pt > button.cgv3-pos b{ border-color:var(--pen); } .cgv3-pt > button.cgv3-neg b{ border-color:var(--fig-k, var(--k-mm)); border-style:dashed; } .cgv3-pt > button.cgv3-zero b{ background:var(--ok); border-color:var(--ok); color:var(--paper); } .cgv3-pt > button[aria-pressed="true"] b{ box-shadow:0 0 0 3px var(--ink); }
.cgv3-pt > svg{ position:absolute; left:18px; top:0; width:calc(100% - 18px) !important; max-width:none !important; pointer-events:none; }
.cgv3-rg{ display:grid; grid-template-columns:auto minmax(0,1fr) auto; gap:8px; align-items:center; font:600 .86rem/1.2 var(--mono); color:var(--ink); direction:ltr; min-height:34px; } .cgv3-rg input{ width:100%; margin:0; accent-color:var(--fig-s, var(--s-mm)); }
`;
  if (!document.getElementById('cgv3-css')) { const s = document.createElement('style'); s.id = 'cgv3-css'; s.textContent = CSS; document.head.appendChild(s); }

  /* ── the algorithms, by the slides' rules ── */
  const num = v => String(+v.toFixed(3)), sum = (v, a) => `${num(v)} ${a < 0 ? '-' : '+'} ${num(Math.abs(a))} = ${num(v + a)}`, pt = p => `(${p[0]},${p[1]})`;
  // Round(y0 + k dy/dx) = Floor(0.5 + y), in whole numbers so that an exact half is never lost
  const rnd = (y0, k, dy, dx) => Math.floor((2 * (y0 * dx + k * dy) + dx) / (2 * dx));
  function trace(alg, [x0, y0, x1, y1]) {
    const dx = x1 - x0, dy = y1 - y0, rows = [{ p: [x0, y0], v: alg === 'dda' ? y0 : null }]; let y = y0, v = alg === 'mid' ? dy - dx / 2 : 2 * dy - dx;
    const lo = alg === 'mid' ? dy : 2 * dy, hi = alg === 'mid' ? dy - dx : 2 * (dy - dx);
    for (let k = 1; k <= dx; k++) {
      if (alg === 'dda') { const r = rnd(y0, k, dy, dx); rows.push({ p: [x0 + k, r], v: y0 + k * dy / dx, up: r > y, yp: y, half: (2 * k * dy) % (2 * dx) === dx }); y = r; continue; }
      const up = v >= 0, yp = y, inc = up ? hi : lo; if (up) y++; rows.push({ p: [x0 + k, y], v, up, yp, inc, nv: v + inc }); v += inc;
    }
    return { alg, dx, dy, m: dy / dx, lo, hi, start: rows[1] && rows[1].v, rows };
  }
  window.CGV3 = { trace, rnd };

  /* ── drawing: one square a pixel, the true line through the centres ── */
  function Grid({ box, px, cur = -1, bad, line, H = 168, W = 330, label, extra }) {
    const [x0, y0, x1, y1] = box, nx = x1 - x0 + 1, ny = y1 - y0 + 1, c = Math.min((W - 34) / nx, H / ny, 30), L = 28 + (W - 34 - c * nx) / 2, X = x => L + (x - x0 + .5) * c, Y = y => 3 + (y1 - y + .5) * c, h = c * ny, cell = (x, y, k, cls) => html`<rect key=${k} x=${X(x) - c / 2 + .7} y=${Y(y) - c / 2 + .7} width=${c - 1.4} height=${c - 1.4} className=${cls} />`;
    const sx = Math.ceil((String(x1).length > 1 ? 24 : 14) / c), sy = Math.ceil(15 / c), o = [];
    for (let i = 0; i <= nx; i++) o.push(html`<path key=${'v' + i} d=${`M${L + i * c} 3V${3 + h}`} className="cgv3-gl" />`); for (let i = 0; i <= ny; i++) o.push(html`<path key=${'h' + i} d=${`M${L} ${3 + i * c}H${L + nx * c}`} className="cgv3-gl" />`);
    return html`<svg className="cgv3-svg" viewBox=${`0 0 ${W} ${Math.ceil(h + 24)}`} role="img" aria-label=${label} style=${{ maxWidth: '400px' }}><rect x=${L} y="3" width=${nx * c} height=${h} className="cgv3-off" />${o}
      ${px.map((p, i) => cell(p[0], p[1], 'p' + i, i === cur ? 'cgv3-cur' : 'cgv3-px'))}
      ${line && html`<path d=${`M${X(line[0])} ${Y(line[1])}L${X(line[2])} ${Y(line[3])}`} className="cgv3-ln" />`}${(bad || []).map((p, i) => html`<path key=${'b' + i} d=${`M${X(p[0]) - c * .3} ${Y(p[1]) - c * .3}l${c * .6} ${c * .6}M${X(p[0]) + c * .3} ${Y(p[1]) - c * .3}l${-c * .6} ${c * .6}`} className="cgv3-bad" />`)}${extra && extra(X, Y, c)}
      ${Array.from({ length: nx }, (_, i) => i % sx === 0 && html`<text key=${'x' + i} x=${X(x0 + i)} y=${h + 19} textAnchor="middle">${x0 + i}</text>`)}${Array.from({ length: ny }, (_, i) => i % sy === 0 && html`<text key=${'y' + i} x=${L - 5} y=${Y(y0 + i) + 5} textAnchor="end">${y0 + i}</text>`)}</svg>`;
  }
  const Chips = ({ items, on, pick, cols }) => html`<div className="cgv3-ch" style=${{ gridTemplateColumns: `repeat(${cols || items.length}, minmax(0,1fr))` }}>${items.map((s, j) => html`<button key=${s} aria-pressed=${String(on === j)} onClick=${() => pick(j)}>${s}</button>`)}</div>`;
  // step buttons with a counter (a long trace has too many steps for dots)
  const Bar = ({ n, i, ctl }) => html`<div className="cgv3-bar"><span className="cgv3-n">${i} / ${n - 1}</span><button className="fig-btn" onClick=${() => ctl.go(Math.max(0, i - 1))} disabled=${i === 0} aria-label="Previous step">‹ Back</button><button className="fig-btn" onClick=${() => ctl.go(Math.min(n - 1, i + 1))} disabled=${i === n - 1} aria-label="Next step">Next ›</button><button className="fig-btn" onClick=${ctl.replay} aria-label="Replay">↻</button></div>`;
  const Tab = ({ cols, head, rows, w }) => { const box = useRef(null); useEffect(() => { const b = box.current; if (b) b.scrollTop = b.scrollHeight; }, [rows.length]);
    return html`<div className="cgv3-tab" ref=${box} tabIndex="0" role="region" aria-label="Trace table">${[head, ...rows].map((r, i) => html`<div key=${i} className=${i === 0 ? 'cgv3-hd' : i === rows.length ? 'cgv3-now' : ''} style=${{ gridTemplateColumns: cols }}>${r.map((c, j) => html`<span key=${j}>${c}</span>`)}</div>`)}</div>`; };
  const Frame = ({ children, en, a, ar, bar }) => html`<figure className="fig"><div className="fig-stage">${children}</div><${Cap} en=${en} ar=${a} showAr=${ar} />${bar}</figure>`;
  const B = s => `<bdi dir="ltr">${s}</bdi>`;

  /* ── sections 5 to 17: the tracer ── */
  const LINES = [[20, 41, 30, 44, 'Sheet 3, Final 2023/24'], [5, 3, 15, 10, 'Final 2025/26'], [4, 8, 10, 12, 'Final Summer 2023/24'], [4, 3, 14, 10, 'Final 2022/23'], [36, 42, 47, 51, 'Midterm 2023/24'], [0, 0, 12, 3, 'Midterm 2023/24'], [20, 10, 30, 18, 'Slides'], [0, 0, 20, 12, 'Slides, DDA']];
  const ALG = ['dda', 'mid', 'bre'], ALN = ['DDA', 'Midpoint', 'Bresenham'];
  const ruleOf = t => t.alg === 'dda' ? `m = ${t.dy}/${t.dx} = ${num(t.m)}` : t.alg === 'mid' ? `d<0: +${t.lo}   d>=0: ${t.hi}, y+1` : `P<0: +${t.lo}   P>=0: ${t.hi}, y+1`;
  const headOf = { dda: ['x', 'y', 'Round(y)', 'Pixel'], mid: ['k', 'd', 'Choice', 'Pixel'], bre: ['k', 'Pk', 'Pixel', 'Next P'] }, colsOf = { dda: '.7fr 1fr 1.1fr 1.2fr', mid: '.6fr 1fr 1fr 1.3fr', bre: '.5fr .8fr 1.2fr 1.8fr' };
  const rowOf = (t, r, k) => { const last = k === t.dx; if (t.alg === 'dda') return [r.p[0], num(r.v), r.p[1], pt(r.p)]; if (!k) return t.alg === 'mid' ? ['-', '-', 'start', pt(r.p)] : ['-', '-', pt(r.p), 'start']; return t.alg === 'mid' ? [k - 1, num(r.v), r.up ? 'NE' : 'E', pt(r.p)] : [k - 1, r.v, pt(r.p), last ? 'stop' : sum(r.v, r.inc)]; };
  function say(t, k) {
    const r = t.rows[k], p = pt(r.p), last = k === t.dx, V = t.alg === 'mid' ? 'd' : 'P';
    if (!k) return t.alg === 'dda' ? [`Start pixel ${p}. m = dy/dx = ${t.dy}/${t.dx} = <b>${num(t.m)}</b>.`, `أول pixel هو ${B(p)}. والميل ${B(`m = ${t.dy}/${t.dx} = <b>${num(t.m)}</b>`)}.`]
      : t.alg === 'mid' ? [`Start pixel ${p}. d = dy - dx/2 = ${t.dy} - ${num(t.dx / 2)} = <b>${num(t.start)}</b>.`, `أول pixel هو ${B(p)}. والبداية ${B(`d = ${t.dy} - ${num(t.dx / 2)} = <b>${num(t.start)}</b>`)}.`]
        : [`Start pixel ${p}. P<sub>0</sub> = 2dy - dx = ${2 * t.dy} - ${t.dx} = <b>${t.start}</b>.`, `أول pixel هو ${B(p)}. والبداية ${B(`P<sub>0</sub> = ${2 * t.dy} - ${t.dx} = <b>${t.start}</b>`)}.`];
    const end = last ? [' The end point: stop.', ' وصلنا نقطة النهاية.'] : ['', ''];
    if (t.alg === 'dda') return [`y = ${sum(t.rows[k - 1].v, t.m)}.${r.half ? ' A half goes <b>up</b>:' : ' Round:'} ${r.p[1]}. Pixel <b>${p}</b>.${end[0]}`, `نضيف الميل: ${B('y = ' + sum(t.rows[k - 1].v, t.m))}. ${r.half ? 'النص بيطلع <b>لفوق</b>' : 'نقرّب'} فتبقى ${r.p[1]}. الـ pixel هو ${B('<b>' + p + '</b>')}.${end[1]}`];
    const s = r.v < 0 ? ['negative', 'سالبة'] : r.v === 0 ? ['zero, and zero goes <b>up</b>', 'صفر، والصفر بيطلع <b>لفوق</b>'] : ['positive', 'موجبة'], go = t.alg === 'mid' ? (r.up ? ['NE', 'NE'] : ['E', 'E']) : (r.up ? ['y + 1', B('y + 1')] : ['y stays', 'الـ y ثابتة']);
    return [`${V} = ${num(r.v)} is ${s[0]}: ${go[0]}, pixel <b>${p}</b>.${last ? end[0] : ` New ${V} = ${sum(r.v, r.inc)}.`}`, `قيمة ${B(`${V} = ${num(r.v)}`)} ${s[1]}: ${go[1]}، والـ pixel هو ${B('<b>' + p + '</b>')}.${last ? end[1] : ` الجديدة ${B(`${V} = ${sum(r.v, r.inc)}`)}.`}`];
  }
  const okLine = v => { const n = v.map(s => /^\d{1,2}$/.test(String(s).trim()) ? +s : NaN), dx = n[2] - n[0], dy = n[3] - n[1]; return n.some(isNaN) || dx < 1 || dx > 20 || dy < 0 || dy > dx ? null : n; };
  function Tracer({ ar }) {
    const [g, setG] = useState(0), [k, setK] = useState(0), [own, setOwn] = useState(['2', '1', '12', '5']), mine = k === LINES.length, alg = ALG[g], l = mine ? okLine(own) : LINES[k].slice(0, 4);
    const t = trace(alg, l || [0, 0, 1, 0]), n = t.dx + 1, [j, ctl] = useSteps(n, 1700), i = Math.min(j, n - 1), r = t.rows[i];
    const [en, a] = l ? say(t, i) : ['Whole numbers from 0 to 99, x0 &lt; x1, at most 20 steps, and slope between 0 and 1.', 'أرقام صحيحة من 0 لـ 99، والبداية على الشمال، و 20 خطوة بالكتير، والميل من 0 لـ 1.'];
    // the two candidate squares are dashed; DDA shows the true y, midpoint shows M, Bresenham shows d1 and d2
    const extra = (X, Y, c) => { if (!i) return null; const x = r.p[0], yp = r.yp, yt = l[1] + (x - l[0]) * t.dy / t.dx; return html`<g>${[yp, yp + 1].filter(y => y <= l[3]).map(y => html`<rect key=${y} x=${X(x) - c / 2} y=${Y(y) - c / 2} width=${c} height=${c} className="cgv3-cand" />`)}
      ${alg === 'dda' && html`<circle cx=${X(x)} cy=${Y(yt)} r="4.5" className="cgv3-dot" />`}${alg === 'mid' && yp < l[3] && html`<circle cx=${X(x)} cy=${Y(yp + .5)} r="4.5" className="cgv3-dot" />`}${alg === 'bre' && yp < l[3] && html`<g><path d=${`M${X(x)} ${Y(yt)}V${Y(yp)}`} className="cgv3-d1" /><path d=${`M${X(x)} ${Y(yt)}V${Y(yp + 1)}`} className="cgv3-d2" /></g>`}</g>`; };
    return html`<${Frame} ar=${ar} en=${en} a=${a} bar=${l && html`<${Bar} n=${n} i=${i} ctl=${ctl} />`}>
      <${Chips} items=${ALN} on=${g} pick=${v => { setG(v); ctl.replay(); }} />
      <select className="cgv3-sel" aria-label="Choose a line" value=${String(k)} onChange=${e => { setK(+e.target.value); ctl.replay(); }}>${LINES.map((x, q) => html`<option key=${q} value=${String(q)}>${`${pt(x)} to ${pt(x.slice(2))}: ${x[4]}`}</option>`)}<option value=${String(LINES.length)}>Your own line</option></select>
      ${mine && html`<div className="cgv3-own">${['x0', 'y0', 'x1', 'y1'].map((s, q) => html`<label key=${s}>${s}<input inputMode="numeric" value=${own[q]} onChange=${e => { setOwn(own.map((o, z) => z === q ? e.target.value : o)); ctl.go(0); }} /></label>`)}</div>`}
      ${l && html`<p className="cgv3-rule">${ruleOf(t)}</p>`}
      ${l && html`<div className="cgv3-duo"><${Grid} box=${l} px=${t.rows.slice(0, i + 1).map(q => q.p)} cur=${i} line=${l} H=${150} extra=${extra} label=${`Pixels of the line ${pt(l)} to ${pt(l.slice(2))}`} /><${Tab} cols=${colsOf[alg]} head=${headOf[alg]} rows=${t.rows.slice(0, i + 1).map((q, z) => rowOf(t, q, z))} /></div>`}
    </${Frame}>`;
  }

  /* ── section 1: put a point into f(x, y) and read the sign ── */
  const FN = [
    { n: '-2x + 4y', f: (x, y) => -2 * x + 4 * y, s: (x, y) => `-2·${x} + 4·${y}`, pos: ['above', 'فوق الخط'], neg: ['below', 'تحت الخط'], on: ['on the line', 'على الخط'], line: 1 },
    { n: '2x - 4y', f: (x, y) => 2 * x - 4 * y, s: (x, y) => `2·${x} - 4·${y}`, pos: ['below', 'تحت الخط'], neg: ['above', 'فوق الخط'], on: ['on the line', 'على الخط'], line: 1 },
    { n: 'Circle', f: (x, y) => (x - 3) ** 2 + (y - 1) ** 2 - 2, s: (x, y) => `(${x}-3)² + (${y}-1)² - 2`, pos: ['outside', 'بره الدايرة'], neg: ['inside', 'جوه الدايرة'], on: ['on the circle', 'على الدايرة'] }];
  function Implicit({ ar }) {
    const [k, setK] = useState(0), [p, setP] = useState([4, 2]), F = FN[k], v = F.f(p[0], p[1]), w = v > 0 ? F.pos : v < 0 ? F.neg : F.on, note = [['Book form of the line through (0,0) and (4,2).', 'صيغة الكتاب للخط من ' + B('(0,0)') + ' لـ ' + B('(4,2)') + '.'], ['Midpoint form, F = dy·x - dx·y. Same line, opposite signs.', 'صيغة الـ midpoint: نفس الخط، والإشارات معكوسة.'], ['Centre (3,1), radius √2.', 'المركز ' + B('(3,1)') + ' ونصف القطر ' + B('√2') + '.']][k];
    return html`<${Frame} ar=${ar} en=${`${note[0]} f(${p}) = ${F.s(...p)} = <b>${v}</b>: the point is <b>${w[0]}</b>.`} a=${`${note[1]} عوّض بالنقطة: ${B(`f(${p}) = <b>${v}</b>`)}، يبقى النقطة <b>${w[1]}</b>.`}>
      <${Chips} items=${FN.map(x => x.n)} on=${k} pick=${setK} />
      <div className="cgv3-pt">${[3, 2, 1, 0].map(y => html`<${React.Fragment} key=${y}><i>${y}</i>${[0, 1, 2, 3, 4, 5].map(x => { const q = F.f(x, y); return html`<button key=${x} className=${q > 0 ? 'cgv3-pos' : q < 0 ? 'cgv3-neg' : 'cgv3-zero'} aria-pressed=${String(p[0] === x && p[1] === y)} aria-label=${`Point (${x},${y}): f = ${q}`} onClick=${() => setP([x, y])}><b>${q}</b></button>`; })}</${React.Fragment}>`)}<i></i>${[0, 1, 2, 3, 4, 5].map(x => html`<i key=${'x' + x}>${x}</i>`)}
        <svg viewBox="0 0 6 4" aria-hidden="true">${F.line ? html`<path d="M0 3.75L6 .75" stroke="var(--ink)" strokeWidth=".05" fill="none" />` : html`<circle cx="3.5" cy="2.5" r=${Math.SQRT2} stroke="var(--ink)" strokeWidth=".05" fill="none" />`}</svg></div>
    </${Frame}>`;
  }

  /* ── section 2: vertical and true distance, similar triangles ── */
  function VDist({ ar }) {
    const [k, setK] = useState(1), [q, setQ] = useState(3), M = [.25, .6, 1], m = M[k], c = 1 / Math.hypot(1, m), d1 = q / 10, d2 = 1 - d1, S = 104, cx = 165, y0 = 34 + S, yt = y0 - d1 * S, f2 = v => v.toFixed(2);
    // foot of the perpendicular from a pixel centre: distance = vertical * cos(angle)
    const foot = (yy, d, s) => { const t = d * S * c, a = Math.atan(m); return [cx - s * t * Math.sin(a), yy - s * t * Math.cos(a)]; }, A = foot(y0, d1, 1), C = foot(34, d2, -1), near = d1 < d2 ? 0 : 1;
    return html`<${Frame} ar=${ar} en=${`True distance = vertical distance × ${f2(c)} for <b>both</b> pixels. So the smaller vertical distance is also the nearer pixel: <b>${d1 === d2 ? 'a tie' : near ? 'the upper one' : 'the lower one'}</b>.`} a=${`المسافة الحقيقية هي الرأسية × ${f2(c)} <b>للاتنين</b>. يبقى الأقل رأسيًا هو الأقرب فعلًا: <b>${d1 === d2 ? 'هنا تعادل' : near ? 'اللي فوق' : 'اللي تحت'}</b>.`}>
      <${Chips} items=${M.map(x => 'm = ' + x)} on=${k} pick=${setK} />
      <svg className="cgv3-svg" viewBox="0 0 330 172" role="img" aria-label="Vertical and perpendicular distances from the two pixels to the line" style=${{ maxWidth: '400px' }}>
        <path d=${`M${cx} 6V166`} className="cgv3-gl" />
        <path d=${(() => { const L = Math.min(150, (170 - yt) / m), R = Math.min(150, (yt - 2) / m); return `M${cx - L} ${yt + L * m}L${cx + R} ${yt - R * m}`; })()} className="cgv3-ln" />
        <path d=${`M${cx} ${y0}V${yt}`} className="cgv3-d1" /><path d=${`M${cx} 34V${yt}`} className="cgv3-d2" />
        <path d=${`M${cx} ${y0}L${A[0]} ${A[1]}`} stroke="var(--ok)" strokeWidth="2.5" strokeDasharray="5 4" /><path d=${`M${cx} 34L${C[0]} ${C[1]}`} stroke="var(--pen)" strokeWidth="2.5" strokeDasharray="5 4" />
        ${[[34, near === 1 && d1 !== d2], [y0, near === 0]].map(([y, on], i) => html`<circle key=${i} cx=${cx} cy=${y} r="9" className=${on ? 'cgv3-cur' : 'cgv3-px'} stroke="var(--ink)" strokeWidth="1.5" />`)}</svg>
      <div className="cgv3-tab"><div className="cgv3-hd" style=${{ gridTemplateColumns: '1fr 1fr 1fr' }}><span>Pixel</span><span>Vertical</span><span>True (dashed)</span></div>${[['upper', d2], ['lower', d1]].map(([s, d]) => html`<div key=${s} style=${{ gridTemplateColumns: '1fr 1fr 1fr' }}><span>${s}</span><span>${f2(d)}</span><span>${f2(d * c)}</span></div>`)}</div>
      <label className="cgv3-rg" style=${{ marginTop: '6px' }}><span>line</span><input type="range" min="1" max="9" step="1" value=${q} aria-label="Height of the line between the two pixels" onInput=${e => setQ(+e.target.value)} onChange=${e => setQ(+e.target.value)} /><span>+${d1}</span></label>
    </${Frame}>`;
  }

  /* ── sections 8 and 14: one line height, three ways to decide ── */
  function Decide({ ar }) {
    const [k, setK] = useState(0), [q, setQ] = useState(3), h = q / 10, up = q >= 5, S = 92, x0 = 84, x1 = 210, yE = 150, yN = yE - S, yM = yE - S / 2, yQ = yE - h * S, tie = q === 5, m = (yE - yQ) / (x1 - x0);
    const T3 = [
      tie ? ['M is <b>on</b> the line, d = 0. The slides choose <b>NE</b>.', 'الـ M <b>على</b> الخط، يعني d بصفر. السلايدز بتختار <b>NE</b>.'] : up ? ['M is <b>below</b> the line, d &gt; 0: the line crosses the top half. Choose <b>NE</b>.', 'الـ M <b>تحت</b> الخط، و d موجبة: الخط معدي في النص اللي فوق. اختار <b>NE</b>.'] : ['M is <b>above</b> the line, d &lt; 0: the line crosses the bottom half. Choose <b>E</b>.', 'الـ M <b>فوق</b> الخط، و d سالبة: الخط معدي في النص اللي تحت. اختار <b>E</b>.'],
      [`d1 = ${num(h)}, d2 = ${num(1 - h)}. d1 - d2 = ${num(2 * h - 1)}, so P is <b>${tie ? 'zero' : up ? 'positive' : 'negative'}</b>: y ${up ? '+ 1' : 'stays'}.`, `عندنا ${B(`d1 = ${num(h)}`)} و ${B(`d2 = ${num(1 - h)}`)}، والفرق ${B(num(2 * h - 1))}. يبقى P <b>${tie ? 'بصفر' : up ? 'موجبة' : 'سالبة'}</b> والـ y ${up ? 'بتزيد 1' : 'ثابتة'}.`],
      [`Floor(0.5 + y) with y = yp + ${num(h)}: the drawn row is <b>yp${up ? ' + 1' : ''}</b>.${tie ? ' A half goes up.' : ''}`, `بنقرّب ${B(`y = yp + ${num(h)}`)}: الصف اللي هينور هو ${B(`<b>yp${up ? ' + 1' : ''}</b>`)}.${tie ? ' النص بيطلع لفوق.' : ''}`]][k];
    const dot = (x, y, t, on, r = 11) => html`<g><circle cx=${x} cy=${y} r=${r} className=${on ? 'cgv3-cur' : 'cgv3-off'} stroke="var(--ink)" strokeWidth="1.6" /><text x=${x + 18} y=${y + 5}>${t}</text></g>`;
    return html`<${Frame} ar=${ar} en=${T3[0]} a=${T3[1]}><${Chips} items=${['Midpoint M', 'd1 and d2', 'Round(y)']} on=${k} pick=${setK} />
      <svg className="cgv3-svg" viewBox="0 0 330 186" role="img" aria-label="Pixel P, the candidates E and NE, and the line between them" style=${{ maxWidth: '400px' }}>
        ${[x0, x1].map(x => html`<path key=${x} d=${`M${x} 14V172`} className="cgv3-gl" />`)}${[yE, yN].map(y => html`<path key=${y} d=${`M30 ${y}H300`} className="cgv3-gl" />`)}
        <path d=${`M36 ${yE + (x0 - 36) * m}L${300} ${yE - (300 - x0) * m}`} className="cgv3-ln" />
        ${k === 1 && html`<g><path d=${`M${x1} ${yE - 11}V${yQ}`} className="cgv3-d1" /><path d=${`M${x1} ${yN + 11}V${yQ}`} className="cgv3-d2" /><text x=${x1 - 8} y=${(yE + yQ) / 2 + 5} textAnchor="end">d1</text><text x=${x1 - 8} y=${(yN + yQ) / 2 + 2} textAnchor="end">d2</text></g>`}
        ${dot(x0, yE, '', true)}<text x=${x0 - 16} y=${yE - 14} textAnchor="end">P</text>${dot(x1, yE, k ? 'yp' : 'E', !up)}${dot(x1, yN, k ? 'yp + 1' : 'NE', up)}
        ${k === 0 && html`<g><path d=${`M${x1 - 6} ${yM - 6}l12 12m0 -12l-12 12`} stroke="var(--pen)" strokeWidth="3" /><text x=${x1 + 16} y=${yM + (tie ? 22 : up ? 14 : 2)}>M</text></g>`}<circle cx=${x1} cy=${yQ} r="5" className="cgv3-dot" />${k !== 1 && html`<text x=${x1 - 10} y=${yQ - 6} textAnchor="end">Q</text>`}<text x=${x0} y="184" textAnchor="middle">xp</text><text x=${x1} y="184" textAnchor="middle">xp + 1</text></svg>
      <label className="cgv3-rg"><span>Q = yp +</span><input type="range" min="0" max="10" step="1" value=${q} aria-label="Height where the line crosses the next column" onInput=${e => setQ(+e.target.value)} onChange=${e => setQ(+e.target.value)} /><span style=${{ minWidth: '2.2em' }}>${h.toFixed(1)}</span></label>
    </${Frame}>`;
  }

  /* ── sections 4, 10 and 15: run the pseudo code. One loop pass = two stops: move and test, then update and write ── */
  const CODE = {
    dda: { l: ['dx = x1 - x0 ,  dy = y1 - y0', 'm = dy / dx', 'x = x0 ,  y = y0', 'WritePixel(x, Round(y))', 'while (x < x1)', '  x = x + 1', '  y = y + m', '  WritePixel(x, Round(y))'], init: [0, 1, 2, 3], move: [4, 5], up: [6, 7], same: [6, 7], end: [4] },
    mid: { l: ['dx = x1 - x0 ,  dy = y1 - y0', 'd = dy - dx/2', 'dE = dy ,  dNE = dy - dx', 'x = x0 ,  y = y0', 'WritePixel(x, y)', 'while (x < x1)', '  x = x + 1', '  if (d < 0)  d = d + dE', '  else  d = d + dNE , y = y + 1', '  WritePixel(x, y)'], init: [0, 1, 2, 3, 4], move: [5, 6], up: [8, 9], same: [7, 9], end: [5] },
    bre: { l: ['dx = x1 - x0 ,  dy = y1 - y0', 'P = 2*dy - dx', 'x = x0 ,  y = y0', 'WritePixel(x, y)', 'while (x < x1)', '  x = x + 1', '  if (P < 0)  P = P + 2*dy', '  else P = P + 2*(dy-dx), y = y+1', '  WritePixel(x, y)'], init: [0, 1, 2, 3], move: [4, 5], up: [7, 8], same: [6, 8], end: [4] } };
  const CL = [4, 8, 10, 12];
  function CodeRun({ ar }) {
    const [g, setG] = useState(1), alg = ALG[g], C = CODE[alg], t = trace(alg, CL), n = 2 * t.dx + 2, [i, ctl] = useSteps(n, 1900), V = alg === 'dda' ? 'm' : alg === 'mid' ? 'd' : 'P';
    const k = Math.min(t.dx, Math.ceil(i / 2)), end = i === n - 1, moving = i % 2 === 1 && !end, r = t.rows[k], pr = t.rows[Math.max(0, k - 1)];
    const hot = !i ? C.init : end ? C.end : moving ? C.move : r.up ? C.up : C.same, x = r.p[0], y = alg === 'dda' ? num(moving ? pr.v : r.v) : moving ? pr.p[1] : r.p[1], v = alg === 'dda' ? num(t.m) : num(!k ? t.start : moving ? r.v : r.nv), pix = pt((moving ? pr : r).p), left = t.dx - k;
    const [en, a] = !i ? [`Before the loop: the start values, and the start pixel <b>${pix}</b> is written.`, `قبل الـ loop: قيم البداية، وأول pixel ${B('<b>' + pix + '</b>')} بيترسم.`]
      : end ? [`x = ${CL[2]} is not less than x1, so the loop ends. It ran dx = <b>${t.dx}</b> times and ${t.dx + 1} pixels are lit.`, `الـ x وصلت ${CL[2]} ومبقتش أصغر من x1، فالـ loop خلصت. لفت <b>${t.dx}</b> مرات، ونوّرت ${t.dx + 1} pixels.`]
        : moving ? [`Pass ${k} of ${t.dx}: x becomes <b>${x}</b>.${alg === 'dda' ? '' : ` Now test the old ${V} = <b>${v}</b>.`}`, `اللفة ${k} من ${t.dx}: الـ x بقت <b>${x}</b>.${alg === 'dda' ? '' : ` دلوقتي بص على ${V} القديمة: <b>${B(v)}</b>.`}`]
          : alg === 'dda' ? [`y = ${sum(pr.v, t.m)}. Write <b>${pix}</b>; y keeps its fraction.`, `نضيف الميل: ${B('y = ' + sum(pr.v, t.m))}. ارسم ${B('<b>' + pix + '</b>')}، والـ y بتفضل بكسرها.`]
            : [`${V} was ${r.up ? '&gt;= 0' : '&lt; 0'}: ${V} = ${sum(r.v, r.inc)}${r.up ? ' and y + 1' : ', y stays'}. Write <b>${pix}</b>.`, `كانت ${r.up ? 'مش سالبة' : 'سالبة'}: ${B(`${V} = ${sum(r.v, r.inc)}`)} والـ y ${r.up ? 'زادت 1' : 'ثابتة'}. ارسم ${B('<b>' + pix + '</b>')}.`];
    return html`<${Frame} ar=${ar} en=${en} a=${a} bar=${html`<${Bar} n=${n} i=${i} ctl=${ctl} />`}><${Chips} items=${ALN} on=${g} pick=${v => { setG(v); ctl.replay(); }} />
      <div className="cgv3-code">${C.l.map((s, j) => html`<div key=${j} className=${hot.includes(j) ? 'cgv3-now' : ''}>${s}</div>`)}</div>
      <div className="cgv3-vars" style=${{ gridTemplateColumns: 'repeat(4, minmax(0,1fr))' }}>${[['x', x], ['y', y], [V, v], ['last pixel', pix]].map(([h, q]) => html`<span key=${h}>${h}<b>${q}</b></span>`)}</div>
      <p className="cgv3-rule" style=${{ margin: '6px 0 0' }}>(4,8) to (10,12): ${left ? left + ' more' : 'all'} ${left ? 'to go' : 'written'}</p></${Frame}>`;
  }

  /* ── sections 4 and 20: continue from the rounded y and the line is lost ── */
  const DR = [[0, 0, 12, 3], [1, 1, 8, 7], [4, 3, 14, 10]];
  const drift = l => { const dx = l[2] - l[0], dy = l[3] - l[1], o = [[l[0], l[1]]]; let y = l[1]; for (let k = 1; k <= dx; k++) { y = rnd(y, 1, dy, dx); o.push([l[0] + k, y]); } return o; };
  window.CGV3.drift = drift;
  function Drift({ ar }) {
    const [g, setG] = useState(0), l = DR[g], t = trace('dda', l), w = drift(l), n = t.dx + 1, [j, ctl] = useSteps(n, 1100), i = Math.min(j, n - 1), good = t.rows.map(r => r.p), top = Math.max(l[3], ...w.map(p => p[1])), miss = w.slice(0, i + 1).filter((p, q) => p[1] !== good[q][1]).length, gy = num(t.rows[i].v);
    const [en, a] = !i ? ['Same line, two students. One rounds only for drawing, the other continues from the rounded y (red X).', 'نفس الخط واتنين طلبة: واحد بيقرّب للرسم بس، والتاني بيكمّل من الـ y المتقرّبة (علامة X الحمرا).']
      : [`x = ${good[i][0]}: right y = ${gy}, pixel <b>${pt(good[i])}</b>. Rounded too early: <b>${pt(w[i])}</b>. Wrong pixels so far: ${miss}.`, `عند ${B('x = ' + good[i][0])}: الصح ${B(`y = ${gy}`)} والـ pixel هو ${B(`<b>${pt(good[i])}</b>`)}. اللي قرّب بدري رسم ${B(`<b>${pt(w[i])}</b>`)}. الغلط لحد دلوقتي: ${miss}.`];
    return html`<${Frame} ar=${ar} en=${en} a=${a} bar=${html`<${Bar} n=${n} i=${i} ctl=${ctl} />`}><${Chips} items=${DR.map(q => `${pt(q)}-${pt(q.slice(2))}`)} on=${g} pick=${v => { setG(v); ctl.replay(); }} />
      <p className="cgv3-rule">m = ${t.dy}/${t.dx} = ${num(t.m)}</p><${Grid} box=${[l[0], l[1], l[2], top]} px=${good.slice(0, i + 1)} cur=${i} line=${l} bad=${w.slice(0, i + 1).filter((p, q) => p[1] !== good[q][1])} H=${185} label="Right pixels, and the pixels drawn when y is rounded too early" /></${Frame}>`;
  }

  /* ── section 17: the three algorithms on the same line ── */
  const TL = [[20, 41, 30, 44], [5, 3, 15, 10], [20, 10, 30, 18]];
  function Three({ ar }) {
    const [g, setG] = useState(0), l = TL[g], T = ALG.map(q => trace(q, l)), n = T[0].dx + 1, [j, ctl] = useSteps(n, 1700), i = Math.min(j, n - 1), R = T.map(t => t.rows[i]), p = pt(R[0].p), same = R.every(r => pt(r.p) === p), tie = i && R[1].v === 0;
    const [en, a] = !i ? [`Start at ${p}. m = ${num(T[0].m)}, d = ${num(T[1].start)}, P = ${T[2].start}.`, `البداية ${B(p)}: ${B(`m = ${num(T[0].m)}`)} و ${B(`d = ${num(T[1].start)}`)} و ${B(`P = ${T[2].start}`)}.`]
      : [`${tie ? '<b>A tie:</b> all three go up. ' : ''}P = 2 × ${num(R[1].v)} = ${R[2].v}. ${same ? 'All three light' : 'Different pixels:'} <b>${p}</b>.${i === n - 1 ? ' Identical results.' : ''}`, `${tie ? '<b>تعادل:</b> التلاتة بيطلعوا لفوق. ' : ''}دايمًا P ضعف d: ${B(`2 × ${num(R[1].v)} = ${R[2].v}`)}. التلاتة نوّروا ${B('<b>' + p + '</b>')}.${i === n - 1 ? ' النتيجة واحدة.' : ''}`];
    return html`<${Frame} ar=${ar} en=${en} a=${a} bar=${html`<${Bar} n=${n} i=${i} ctl=${ctl} />`}><${Chips} items=${TL.map(q => `${pt(q)}-${pt(q.slice(2))}`)} on=${g} pick=${v => { setG(v); ctl.replay(); }} />
      <div className="cgv3-vars" style=${{ gridTemplateColumns: 'repeat(3, minmax(0,1fr))', margin: '0 0 8px' }}>${R.map((r, q) => html`<span key=${q}>${ALN[q]}<b>${q ? (i ? `${q === 1 ? 'd' : 'P'} = ${num(r.v)}` : 'start') : 'y = ' + num(r.v)}</b>${i ? (q ? (r.v < 0 ? '< 0' : '>= 0') : 'Round ' + r.p[1]) : ' '}</span>`)}</div>
      <${Grid} box=${l} px=${T[0].rows.slice(0, i + 1).map(r => r.p)} cur=${i} line=${l} H=${165} label="The pixels chosen by all three algorithms" /></${Frame}>`;
  }

  /* ── section 19: other slopes. Step on x or on y, up or down ── */
  // general Bresenham for any direction: step on the chosen axis (s), move the other axis (o) when P >= 0
  function anyDir([x0, y0, x1, y1]) {
    const sx = Math.sign(x1 - x0), sy = Math.sign(y1 - y0), ax = Math.abs(x1 - x0), ay = Math.abs(y1 - y0), steep = ay > ax, a = steep ? ay : ax, b = steep ? ax : ay, rows = [{ p: [x0, y0] }]; let P = 2 * b - a, x = x0, y = y0;
    for (let k = 0; k < a; k++) { const v = P, mv = v >= 0; if (steep) { y += sy; if (mv) x += sx; } else { x += sx; if (mv) y += sy; } P += mv ? 2 * (b - a) : 2 * b; rows.push({ p: [x, y], v, mv }); }
    return { steep, a, b, sx, sy, lo: 2 * b, hi: 2 * (b - a), P0: 2 * b - a, rows };
  }
  window.CGV3.anyDir = anyDir;
  const OC = [['Steep', [3, 2, 7, 12]], ['Falling', [2, 9, 11, 4]], ['Right to left', [12, 3, 0, 0]]];
  function Slopes({ ar }) {
    const [g, setG] = useState(0), [wr, setWr] = useState(false), src = OC[g][1], l = g === 2 ? [src[2], src[3], src[0], src[1]] : src, t = anyDir(l), n = t.rows.length, [j, ctl] = useSteps(n, 1300), i = Math.min(j, n - 1), r = t.rows[i], p = pt(r.p), bad = wr && g === 0;
    const xs = []; if (bad) for (let k = 0; k <= t.b; k++) xs.push([l[0] + k, rnd(l[1], k, l[3] - l[1], l[2] - l[0])]);
    const box = [l[0], Math.min(l[1], l[3]), l[2], Math.max(l[1], l[3])], mv = [['y + 1', 'x + 1', 'x stays'], ['x + 1', 'y - 1', 'y stays'], ['x + 1', 'y + 1', 'y stays']][g];
    const [en, a] = bad ? [`Stepping on x lights only ${xs.length} pixels for ${t.a + 1} rows: the line has <b>gaps</b>.`, `لو مشينا على x هينوّر ${xs.length} pixels بس لـ ${t.a + 1} صف: الخط هيبقى فيه <b>فراغات</b>.`]
      : !i ? [[`|dy| &gt; |dx|, so <b>y is the axis to step on</b>. P<sub>0</sub> = 2dx - dy = ${t.P0}.`, `الـ dy أكبر، يبقى <b>نمشي على y</b>. والبداية ${B(`P<sub>0</sub> = 2dx - dy = ${t.P0}`)}.`], [`The line goes down: use |dy| = ${t.b} and <b>y - 1</b>. P<sub>0</sub> = ${t.P0}.`, `الخط نازل: استخدم ${B(`|dy| = ${t.b}`)} و <b>${B('y - 1')}</b>. والبداية ${B(`P<sub>0</sub> = ${t.P0}`)}.`], [`x0 &gt; x1: <b>swap the end points</b> and start at ${p}. P<sub>0</sub> = ${t.P0}.`, `البداية على اليمين: <b>بدّل النقطتين</b> وابدأ من ${B(p)}. والبداية ${B(`P<sub>0</sub> = ${t.P0}`)}.`]][g]
        : [`P = ${r.v} is ${r.v < 0 ? 'negative' : 'not negative'}: ${mv[0]}, ${r.mv ? mv[1] : mv[2]}. Pixel <b>${p}</b>.`, `قيمة ${B('P = ' + r.v)} ${r.v < 0 ? 'سالبة' : 'مش سالبة'}: ${B(mv[0])} و ${B(r.mv ? mv[1] : mv[2])}. الـ pixel هو ${B('<b>' + p + '</b>')}.`];
    return html`<${Frame} ar=${ar} en=${en} a=${a} bar=${!bad && html`<${Bar} n=${n} i=${i} ctl=${ctl} />`}><${Chips} items=${OC.map(q => q[0])} on=${g} pick=${v => { setG(v); setWr(false); ctl.replay(); }} />
      ${g === 0 ? html`<${Chips} items=${['Step on y', 'Step on x (wrong)']} on=${wr ? 1 : 0} pick=${v => { setWr(!!v); ctl.go(0); }} />` : null}<p className="cgv3-rule">${`${pt(src)} to ${pt(src.slice(2))}.  P<0: +${t.lo}  P>=0: ${t.hi}`}</p>
      <${Grid} box=${box} px=${bad ? xs : t.rows.slice(0, i + 1).map(q => q.p)} cur=${bad ? -1 : i} line=${l} H=${185} label=${OC[g][0] + ' line'} /></${Frame}>`;
  }
  window.FIGS = Object.assign(window.FIGS || {}, { 'cg-3-tracer': Tracer, 'cg-3-implicit': Implicit, 'cg-3-near': VDist, 'cg-3-decide': Decide, 'cg-3-code': CodeRun, 'cg-3-drift': Drift, 'cg-3-three': Three, 'cg-3-slopes': Slopes });
})();

/* ── part L4 ── */
// Computer Graphics visuals, Lecture 4 (circles and region filling): the two slow circles, the midpoint decision, the midpoint circle tracer for any radius,
// the pseudo code run line by line (and the slide's order slip), eight-way symmetry, scan line filling with the parity bit, edge coherence with whole numbers, flood fill, the attribute byte.
// Every pixel, d, intersection and fill is computed here with the slides' rules: Round(y) = Floor(0.5 + y), d <= 0 goes to E, both updates use the old x and y.
(function () {
  const { useState, useRef, useEffect } = React;
  const { html, useSteps, Cap, calm } = window.FIGKIT;
  const CSS = `
.cgv4-ch{ display:grid; gap:6px; margin:0 0 8px; direction:ltr; }
.cgv4-ch button, .cgv4-row button{ min-width:0; min-height:34px; padding:3px 2px; font:700 .84rem/1.15 var(--body); border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.cgv4-ch button[aria-pressed="true"]{ background:var(--fig-s, var(--s-mm)); border-color:transparent; color:#fff; }
.cgv4-row{ display:grid; grid-template-columns:44px minmax(0,1fr) 44px; gap:8px; align-items:center; margin:0 0 8px; direction:ltr; text-align:center; font:700 .92rem/1.2 var(--mono); color:var(--ink); } .cgv4-row button:disabled{ opacity:.4; cursor:default; } .cgv4-row input{ width:100%; margin:0; accent-color:var(--fig-s, var(--s-mm)); }
.cgv4-top{ display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1fr); gap:10px; } .cgv4-top .cgv4-row{ grid-template-columns:34px minmax(0,1fr) 34px; gap:4px; }
.cgv4-rule{ margin:0 0 5px; text-align:center; font:600 .8rem/1.4 var(--mono); color:var(--ink); direction:ltr; }
.cgv4-duo{ display:flex; flex-wrap:wrap; gap:8px 12px; align-items:flex-start; direction:ltr; } .cgv4-duo > *{ flex:1 1 250px; min-width:0; }
.cgv4-tab{ max-height:106px; overflow-y:auto; border:1px solid var(--line); border-radius:8px; background:var(--paper); scrollbar-width:thin; direction:ltr; position:relative; }
.cgv4-tab > div{ display:grid; font:600 .82rem/1.25 var(--mono); color:var(--ink); } .cgv4-tab > div > span{ padding:3px 4px; text-align:center; min-width:0; white-space:nowrap; }
.cgv4-tab > .cgv4-hd{ position:sticky; top:0; background:var(--paper-2); border-bottom:1px solid var(--line); font:700 .8rem/1.25 var(--body); }
.cgv4-tab > .cgv4-now{ background:color-mix(in srgb, var(--fig-k, var(--k-mm)) 20%, var(--paper)); }
@media (min-width:701px){ .cgv4-duo .cgv4-tab{ max-height:210px; } }
.cgv4-svg text{ font-family:var(--mono); font-weight:600; font-size:15px; }
.cgv4-gl{ stroke:var(--line); stroke-width:1; } .cgv4-off{ fill:var(--paper); } .cgv4-tap{ fill:transparent; cursor:pointer; }
.cgv4-px{ fill:color-mix(in srgb, var(--fig-k, var(--k-mm)) 52%, var(--paper)); } .cgv4-cur{ fill:var(--fig-s, var(--s-mm)); } .cgv4-lo{ fill:color-mix(in srgb, var(--fig-k, var(--k-mm)) 26%, var(--paper)); } .cgv4-wall{ fill:var(--ink); } .cgv4-gap{ fill:none; stroke:var(--pen); stroke-width:2; stroke-dasharray:3 2; }
.cgv4-ln{ stroke:var(--ink); stroke-width:2; fill:none; stroke-linecap:round; } .cgv4-ax{ stroke:var(--graphite); stroke-width:1.4; stroke-dasharray:5 4; } .cgv4-cand{ fill:none; stroke:var(--ink); stroke-width:1.6; stroke-dasharray:4 3; }
.cgv4-dot{ fill:var(--ink); stroke:var(--paper); stroke-width:1.8; } .cgv4-hit{ fill:var(--pen); stroke:var(--paper); stroke-width:1.8; } .cgv4-odd{ stroke:var(--ok); stroke-width:5; } .cgv4-even{ stroke:var(--graphite); stroke-width:1.6; stroke-dasharray:4 4; }
.cgv4-bar{ display:flex; gap:8px; align-items:center; padding:0 12px 12px; direction:ltr; } .cgv4-bar .cgv4-n{ flex:1; font:600 .84rem/1.2 var(--mono); color:var(--graphite); }
.cgv4-code{ margin:0; border:1px solid var(--line); border-radius:8px; overflow:hidden; background:var(--paper); direction:ltr; } .cgv4-code > div{ font:600 .76rem/1.35 var(--mono); padding:2px 5px; white-space:pre; color:var(--ink); border-left:4px solid transparent; }
.cgv4-code > .cgv4-now{ background:color-mix(in srgb, var(--fig-k, var(--k-mm)) 20%, var(--paper)); border-left-color:var(--fig-s, var(--s-mm)); }
.cgv4-vars{ display:grid; gap:5px; margin:8px 0 0; direction:ltr; } .cgv4-vars span{ text-align:center; border:1px solid var(--line); border-radius:7px; background:var(--paper); padding:3px 1px; font:600 .8rem/1.25 var(--body); color:var(--graphite); min-width:0; } .cgv4-vars b{ display:block; font:700 .88rem/1.25 var(--mono); color:var(--ink); white-space:nowrap; } .cgv4-vars .cgv4-new{ border-color:var(--fig-s, var(--s-mm)); background:color-mix(in srgb, var(--fig-k, var(--k-mm)) 20%, var(--paper)); }
.cgv4-bits{ display:grid; grid-template-columns:repeat(8, minmax(0,1fr)); gap:4px; direction:ltr; } .cgv4-bits button{ min-width:0; height:40px; padding:0; font:700 1.05rem/1 var(--mono); border-radius:7px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; } .cgv4-bits button[aria-pressed="true"]{ border-color:var(--fig-s, var(--s-mm)); background:color-mix(in srgb, var(--fig-k, var(--k-mm)) 26%, var(--paper)); }
.cgv4-bits span{ text-align:center; font:600 .78rem/1.3 var(--body); color:var(--ink); border-top:3px solid var(--fig-k, var(--k-mm)); padding-top:3px; min-width:0; }
.cgv4-scr{ display:grid; place-items:center; height:86px; margin:10px 0 0; border-radius:8px; border:1px solid var(--line); font:700 3rem/1 var(--mono); direction:ltr; }
@keyframes cgv4-bl{ 50%{ opacity:0; } } .cgv4-blink{ animation:cgv4-bl 1s steps(1) infinite; }
`;
  if (!document.getElementById('cgv4-css')) { const s = document.createElement('style'); s.id = 'cgv4-css'; s.textContent = CSS; document.head.appendChild(s); }

  /* ── the algorithms, by the slides' rules ── */
  const num = v => String(+v.toFixed(2)), pt = p => `(${p[0]},${p[1]})`, sg = v => v < 0 ? `- ${num(-v)}` : `+ ${num(v)}`;
  const round = v => Math.floor(.5 + v + 1e-9) + 0;
  // midpoint circle; slip = the slide's printed order, where y is lowered before d uses it
  function circ(r, slip) {
    const rows = [{ p: [0, r] }]; let x = 0, y = r, d = 1.25 - r;
    while (x < y) { const v = d, xp = x, yp = y, se = d > 0, inc = se ? 2 * x - 2 * (slip ? y - 1 : y) + 5 : 2 * x + 3; d += inc; if (se) y--; x++; rows.push({ p: [x, y], v, xp, yp, se, inc, nv: d }); }
    return rows;
  }
  const uniq = a => { const s = new Set(); return a.filter(p => !s.has(pt(p)) && s.add(pt(p))); };
  const eight = ([x, y]) => [[x, y], [y, x], [y, 0 - x], [x, 0 - y], [0 - x, 0 - y], [0 - y, 0 - x], [0 - y, x], [0 - x, y]];
  const POLY = [['A', 2, 3], ['B', 7, 1], ['C', 13, 5], ['D', 13, 11], ['E', 7, 7], ['F', 2, 9]];
  // an edge counts at its lower end, not at its upper end
  function cross(y) { const o = []; POLY.forEach((a, i) => { const b = POLY[(i + 1) % POLY.length], [l, h] = a[2] < b[2] ? [a, b] : [b, a]; if (y >= l[2] && y < h[2]) o.push({ e: a[0] + b[0], x: l[1] + (y - l[2]) * (h[1] - l[1]) / (h[2] - l[2]) }); }); return o; }
  function spans(y) { const xs = cross(y).map(c => c.x).sort((a, b) => a - b), o = []; for (let i = 0; i + 1 < xs.length; i += 2) { const s = []; for (let x = Math.ceil(xs[i]); x < xs[i + 1]; x++) s.push(x); o.push(s); } return { xs, runs: o }; }
  function leftEdge([x0, y0, x1, y1]) { const o = [], n = x1 - x0, D = y1 - y0; let x = x0, inc = D; for (let y = y0; y <= y1; y++) { const w = x, was = inc; inc += n; const add = inc, up = inc > D; if (up) { x++; inc -= D; } o.push({ y, x: w, was, add, up, inc, nx: x, exact: x0 + (y - y0) * n / D }); } return o; }
  // rounds of the flood: round 0 is the seed, round k holds the new neighbours of round k - 1
  const N8 = [[0, 1], [1, 0], [0, -1], [-1, 0], [1, 1], [1, -1], [-1, -1], [-1, 1]];
  function flood(map, seed, near) { const W = map[0].length, H = map.length, at = {}, free = (x, y) => x >= 0 && y >= 0 && x < W && y < H && map[y][x] !== '#' && at[pt([x, y])] == null; if (!free(...seed)) return []; at[pt(seed)] = 0; const o = [[seed]]; for (;;) { const nx = []; o[o.length - 1].forEach(([x, y]) => N8.slice(0, near).forEach(([a, b]) => { if (free(x + a, y + b)) { at[pt([x + a, y + b])] = o.length; nx.push([x + a, y + b]); } })); if (!nx.length) return o; o.push(nx); } }
  window.CGV4 = { circ, eight, uniq, cross, spans, leftEdge, flood, round };

  /* ── drawing: one square a pixel ── */
  function Grid({ box, px = [], H = 176, W = 330, off = [0, 0], label, under, extra, onCell, lab = true, max = 30, k = 1 }) {
    const [x0, y0, x1, y1] = box, nx = x1 - x0 + 1, ny = y1 - y0 + 1, c = Math.min((W - 40) / nx, H / ny, max), L = 34 + (W - 40 - c * nx) / 2, X = x => L + (x - x0 + .5) * c, Y = y => 3 + (y1 - y + .5) * c, h = c * ny, o = [], wide = Math.max(...[x0, x1].map(v => String(v + off[0]).length));
    const sx = Math.ceil((wide * 9 + 6) / c), sy = Math.ceil(16 / c), mod = (v, s) => ((v % s) + s) % s === 0;
    for (let i = 0; i <= nx; i++) o.push(html`<path key=${'v' + i} d=${`M${L + i * c} 3V${3 + h}`} className="cgv4-gl" />`); for (let i = 0; i <= ny; i++) o.push(html`<path key=${'h' + i} d=${`M${L} ${3 + i * c}H${L + nx * c}`} className="cgv4-gl" />`);
    const cells = []; if (onCell) for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) cells.push(html`<rect key=${x + ',' + y} x=${X(x) - c / 2} y=${Y(y) - c / 2} width=${c} height=${c} className="cgv4-tap" onClick=${() => onCell(x, y)} />`);
    return html`<svg className="cgv4-svg" viewBox=${`0 0 ${W} ${Math.ceil(h + (lab ? 24 : 6))}`} role="img" aria-label=${label} style=${{ maxWidth: '400px' }}><rect x=${L} y="3" width=${nx * c} height=${h} className="cgv4-off" />${o}${under && under(X, Y, c)}
      ${px.map((p, i) => html`<rect key=${'p' + i} x=${X(p[0]) - c / 2 + .7} y=${Y(p[1]) - c / 2 + .7} width=${c - 1.4} height=${c - 1.4} className=${p[2] || 'cgv4-px'} />`)}${extra && extra(X, Y, c)}
      ${lab && Array.from({ length: nx }, (_, i) => mod(x0 + i, sx) && html`<text key=${'x' + i} x=${X(x0 + i)} y=${h + 19} textAnchor="middle">${x0 + i + off[0]}</text>`)}${lab && Array.from({ length: ny }, (_, i) => mod(y0 + i, sy) && html`<text key=${'y' + i} x=${L - 5} y=${Y(y0 + i) + 5} textAnchor="end">${y0 + i + off[1]}</text>`)}${cells}</svg>`;
  }
  const Chips = ({ items, on, pick, cols }) => html`<div className="cgv4-ch" style=${{ gridTemplateColumns: `repeat(${cols || items.length}, minmax(0,1fr))` }}>${items.map((s, j) => html`<button key=${s} aria-pressed=${String(on === j)} onClick=${() => pick(j)}>${s}</button>`)}</div>`;
  const Pick = ({ v, lo, hi, set, children, name }) => html`<div className="cgv4-row"><button onClick=${() => set(v - 1)} disabled=${v <= lo} aria-label=${name + ' down'}>-</button><span>${children}</span><button onClick=${() => set(v + 1)} disabled=${v >= hi} aria-label=${name + ' up'}>+</button></div>`;
  const Bar = ({ n, i, ctl }) => html`<div className="cgv4-bar"><span className="cgv4-n">${i} / ${n - 1}</span><button className="fig-btn" onClick=${() => ctl.go(Math.max(0, i - 1))} disabled=${i === 0} aria-label="Previous step">‹ Back</button><button className="fig-btn" onClick=${() => ctl.go(Math.min(n - 1, i + 1))} disabled=${i === n - 1} aria-label="Next step">Next ›</button><button className="fig-btn" onClick=${ctl.replay} aria-label="Replay">↻</button></div>`;
  const Tab = ({ cols, head, rows }) => { const box = useRef(null); useEffect(() => { const b = box.current; if (b) b.scrollTop = b.scrollHeight; }, [rows.length]);
    return html`<div className="cgv4-tab" ref=${box} tabIndex="0" role="region" aria-label="Trace table">${[head, ...rows].map((r, i) => html`<div key=${i} className=${i === 0 ? 'cgv4-hd' : i === rows.length ? 'cgv4-now' : ''} style=${{ gridTemplateColumns: cols }}>${r.map((c, j) => html`<span key=${j}>${c}</span>`)}</div>`)}</div>`; };
  const Vars = ({ items, hot = [] }) => html`<div className="cgv4-vars" style=${{ gridTemplateColumns: `repeat(${items.length}, minmax(0,1fr))` }}>${items.map(([h, q], i) => html`<span key=${h + i} className=${hot.includes(i) ? 'cgv4-new' : ''}>${h}<b>${q}</b></span>`)}</div>`;
  const Frame = ({ children, en, a, ar, bar }) => html`<figure className="fig"><div className="fig-stage">${children}</div><${Cap} en=${en} ar=${a} showAr=${ar} />${bar}</figure>`;
  const B = s => `<bdi dir="ltr">${s}</bdi>`;

  /* ── sections 0 and 1: the two slow circles ── */
  const STEPS = [45, 30, 15, 5];
  function Old({ ar }) {
    const [k, setK] = useState(0), [r, setR] = useState(6), [s, setS] = useState(1);
    const xs = Array.from({ length: 2 * r + 1 }, (_, i) => i - r), v1 = uniq(xs.flatMap(x => { const y = Math.sqrt(r * r - x * x); return [[x, round(y)], [x, round(-y)]]; })), st = STEPS[s], v2 = uniq(Array.from({ length: 360 / st }, (_, i) => [round(r * Math.cos(i * st * Math.PI / 180)), round(r * Math.sin(i * st * Math.PI / 180))])), px = k ? v2 : v1;
    // the empty rows of version 1: between the last two columns
    const yl = round(Math.sqrt(2 * r - 1)), gap = []; if (!k) for (let y = 1; y < yl; y++) gap.push(y);
    const [en, a] = k ? [`Every ${st}°: ${360 / st} angles, each with a sine, a cosine, two multiplications and two roundings. Lit pixels: <b>${v2.length}</b>.`, `كل ${B(st + '°')} عندنا ${360 / st} زاوية، وكل واحدة محتاجة sin و cos وضربتين وتقريبين. الـ pixels اللي نوّرت: <b>${v2.length}</b>.`]
      : [`x = ${r - 1} gives y = ${yl}, x = ${r} gives y = 0. ${gap.length ? `Rows ${gap.length > 1 ? `1 to ${gap.length}` : '1'} stay empty on the right (dashed), and the same on every side: <b>gaps</b>.` : 'No gap at this size.'}`, `عند ${B('x = ' + (r - 1))} الـ ${B('y = ' + yl)}، وعند ${B('x = ' + r)} الـ ${B('y = 0')}. ${gap.length ? `فيه ${gap.length > 1 ? `صفوف من 1 لـ ${gap.length} فاضية` : 'صف 1 فاضي'} على اليمين (المتقطع)، ونفس الكلام في كل ناحية: <b>فراغات</b>.` : 'مفيش فراغ في الحجم ده.'}`];
    return html`<${Frame} ar=${ar} en=${en} a=${a}><${Chips} items=${['1: square root', '2: sine, cosine']} on=${k} pick=${setK} />
      <${Pick} v=${r} lo=${2} hi=${10} set=${setR} name="Radius">R = ${r}</${Pick}>${k ? html`<${Chips} items=${STEPS.map(x => x + '°')} on=${s} pick=${setS} />` : null}
      <${Grid} box=${[-r, -r, r, r]} px=${px} H=${k ? 180 : 205} label=${`Circle of radius ${r} drawn by version ${k + 1}`} extra=${(X, Y, c) => html`<g><circle cx=${X(0)} cy=${Y(0)} r=${r * c} className="cgv4-ln" style=${{ strokeWidth: 1.4 }} />${gap.map(y => html`<rect key=${y} x=${X(r) - c / 2 + 1.5} y=${Y(y) - c / 2 + 1.5} width=${c - 3} height=${c - 3} className="cgv4-gap" />`)}</g>`} /></${Frame}>`;
  }

  /* ── section 2: the midpoint M decides between E and SE ── */
  const RD = [6, 8, 10];
  function Decide({ ar }) {
    const [k, setK] = useState(0), r = RD[k], rows = circ(r).slice(1), n = rows.length, [j, ctl] = useSteps(n, 3200), i = Math.min(j, n - 1), q = rows[i], S = 82, x0 = q.xp - .9, yT = q.yp + .62, X = x => 6 + (x - x0) * S, Y = y => (yT - y) * S, m = [q.xp + 1, q.yp - .5];
    const arc = []; for (let u = 0; u <= 60; u++) { const x = x0 + u * 3.85 / 60, y = x <= r ? Math.sqrt(r * r - x * x) : NaN; if (y <= yT - .03 && y >= yT - 2.22) arc.push(`${arc.length ? 'L' : 'M'}${X(x).toFixed(1)} ${Y(y).toFixed(1)}`); }
    const calc = `${m[0]}² + ${m[1]}² - ${r}² = <b>${num(q.v)}</b>`;
    const dot = (x, y, t, on) => html`<g><circle cx=${X(x)} cy=${Y(y)} r="12" className=${on ? 'cgv4-cur' : 'cgv4-off'} stroke="var(--ink)" strokeWidth="1.6" /><text x=${X(x) + 17} y=${Y(y) - 9}>${t}</text></g>`;
    return html`<${Frame} ar=${ar} en=${`d = F(M) = ${calc}. ${q.se ? `Positive: M is <b>outside</b>, the circle passes below it. Choose <b>SE = ${pt(q.p)}</b>.` : `Negative: M is <b>inside</b>, the circle passes above it. Choose <b>E = ${pt(q.p)}</b>.`}`} a=${`نعوض بـ M: ${B(calc)}. ${q.se ? `موجبة: الـ M <b>بره</b> والدايرة معدية تحتها. اختار ${B(`<b>SE = ${pt(q.p)}</b>`)}.` : `سالبة: الـ M <b>جوه</b> والدايرة معدية فوقها. اختار ${B(`<b>E = ${pt(q.p)}</b>`)}.`}`} bar=${html`<${Bar} n=${n} i=${i} ctl=${ctl} />`}>
      <${Chips} items=${RD.map(x => 'r = ' + x)} on=${k} pick=${v => { setK(v); ctl.go(0); }} />
      <svg className="cgv4-svg" viewBox="0 0 330 184" role="img" aria-label="Pixel P, the candidates E and SE, their midpoint M and the true circle" style=${{ maxWidth: '400px' }}>
        ${[0, 1, 2].map(v => html`<path key=${v} d=${`M${X(q.xp + v)} 4V180`} className="cgv4-gl" />`)}${[0, 1].map(v => html`<path key=${'h' + v} d=${`M6 ${Y(q.yp - v)}H324`} className="cgv4-gl" />`)}
        <path d=${arc.join('')} className="cgv4-ln" />${dot(q.xp, q.yp, 'P', true)}${dot(q.xp + 1, q.yp, 'E', !q.se)}${dot(q.xp + 1, q.yp - 1, 'SE', q.se)}<circle cx=${X(m[0])} cy=${Y(m[1])} r="6" className="cgv4-hit" /><text x=${X(m[0]) - 12} y=${Y(m[1]) + 5} textAnchor="end">M</text></svg>
      <${Vars} items=${[['P', pt([q.xp, q.yp])], ['M', pt(m)], ['d', num(q.v)], ['choice', q.se ? 'SE' : 'E']]} hot=${[2, 3]} /></${Frame}>`;
  }

  /* ── sections 5 to 8: the tracer, any radius from 2 to 12 ── */
  function Tracer({ ar }) {
    const [k, setK] = useState(0), [r, setR] = useState(6), rows = circ(r), n = rows.length, [j, ctl] = useSteps(n, 2400), i = Math.min(j, n - 1), q = rows[i], last = i === n - 1, seen = rows.slice(0, i + 1), end = rows[n - 1].p, all = uniq(seen.flatMap(z => eight(z.p)));
    const px = k ? [...uniq(seen.slice(0, i).flatMap(z => eight(z.p))).map(p => [...p]), ...uniq(eight(q.p)).map(p => [...p, 'cgv4-cur'])] : seen.map((z, u) => [...z.p, u === i ? 'cgv4-cur' : 'cgv4-px']), box = k ? [-r, -r, r, r] : [0, Math.max(0, end[1] - 1), Math.max(end[0] + 1, 3), r];
    const stop = last ? [` ${end[0]} &lt; ${end[1]} is false: <b>stop</b>. ${k ? `Full circle: ${all.length} pixels.` : ''}`, ` والشرط ${B(`${end[0]} &lt; ${end[1]}`)} مش متحقق: <b>نقف</b>. ${k ? `الدايرة كلها ${all.length} pixel.` : ''}`] : ['', ''];
    const nd = i ? `d = ${num(q.v)} ${sg(q.inc)} = ${num(q.nv)}` : '';
    const [en, a] = !i ? [`Start pixel ${pt(q.p)}. d = 5/4 - ${r} = <b>${num(1.25 - r)}</b>.${k ? ' On the axes one pixel gives four.' : ''}`, `أول pixel هو ${B(pt(q.p))}. والبداية ${B(`d = 5/4 - ${r} = <b>${num(1.25 - r)}</b>`)}.${k ? ' النقطة اللي على المحور بتدي 4 بس.' : ''}`]
      : [`d = ${num(q.v)} ${q.se ? '&gt; 0: <b>SE</b>' : '&lt;= 0: <b>E</b>'}, pixel <b>${pt(q.p)}</b>.${last ? stop[0] : ` New ${nd}.`}`, `قيمة ${B('d = ' + num(q.v))} ${q.se ? 'موجبة: <b>SE</b>' : 'سالبة: <b>E</b>'}، والـ pixel هو ${B(`<b>${pt(q.p)}</b>`)}.${last ? stop[1] : ` الجديدة ${B(nd)}.`}`];
    return html`<${Frame} ar=${ar} en=${en} a=${a} bar=${html`<${Bar} n=${n} i=${i} ctl=${ctl} />`}><div className="cgv4-top"><${Pick} v=${r} lo=${2} hi=${12} set=${v => { setR(v); ctl.replay(); }} name="Radius">r = ${r}</${Pick}><${Chips} items=${['Octant', 'All 8']} on=${k} pick=${setK} /></div>
      <div className="cgv4-duo"><${Grid} box=${box} px=${px} H=${k ? 182 : 150} max=${26} label=${`Midpoint circle of radius ${r}`} extra=${(X, Y, c) => k ? html`<circle cx=${X(0)} cy=${Y(0)} r=${r * c} className="cgv4-ln" style=${{ strokeWidth: 1.4 }} />` : html`<g><path d=${Array.from({ length: 31 }, (_, u) => { const x = (box[2] + .4) * u / 30, y = Math.sqrt(Math.max(0, r * r - x * x)); return y >= box[1] - .5 ? `${u ? 'L' : 'M'}${X(x).toFixed(1)} ${Y(y).toFixed(1)}` : ''; }).join('')} className="cgv4-ln" />${i > 0 && html`<circle cx=${X(q.p[0])} cy=${Y(q.yp - .5)} r="4.5" className="cgv4-hit" />`}</g>`} />
      <${Tab} cols=".5fr 1fr .9fr .8fr 1.2fr" head=${['x', 'd', 'Choice', 'Add', 'Pixel']} rows=${seen.map((z, u) => u ? [z.p[0], num(z.v), z.se ? 'SE' : 'E', num(z.inc), pt(z.p)] : ['0', '-', 'start', '-', pt(z.p)])} /></div></${Frame}>`;
  }

  /* ── section 4: the pseudo code, in the right order and in the slide's order ── */
  const CR = [['x = 0;  y = r;  d = 5/4 - r', 'WritePixel(x, y)', 'while (x < y) {', '  if (d <= 0)', '    d = d + 2*x + 3', '  else { d = d + 2*x - 2*y + 5', '         y = y - 1 }', '  x = x + 1;  WritePixel(x, y) }'], ['x = 0;  y = r;  d = 5/4 - r', 'WritePixel(x, y)', 'while (x < y) {', '  if (d <= 0)', '    d = d + 2*x + 3', '  else { y = y - 1', '         d = d + 2*x - 2*y + 5 }', '  x = x + 1;  WritePixel(x, y) }']], RC = [4, 6, 8];
  function CodeRun({ ar }) {
    const [k, setK] = useState(0), [g, setG] = useState(0), r = RC[g], rows = circ(r, k === 1), good = circ(r).map(z => pt(z.p)), n = 2 * rows.length, [j, ctl] = useSteps(n, 2300), i = Math.min(j, n - 1), z = Math.ceil(i / 2), end = i === n - 1, test = i % 2 === 1 && !end, q = rows[Math.min(z, rows.length - 1)], pr = rows[Math.max(0, z - 1)];
    const hot = !i ? [0, 1] : end ? [2] : test ? [2, 3] : q.se ? [5, 6, 7] : [4, 7], now = test ? { p: [q.xp, q.yp], d: q.v } : { p: q.p, d: i ? q.nv : 1.25 - r }, done = rows.slice(0, test ? z : z + 1).map(w => pt(w.p)), bad = done.filter((s, u) => s !== good[u]).length;
    const yu = k === 1 && i && q.se ? q.yp - 1 : i ? q.yp : 0, calc = i ? q.se ? `${num(q.v)} + 2(${q.xp}) - 2(${yu}) + 5 = ${num(q.nv)}` : `${num(q.v)} + 2(${q.xp}) + 3 = ${num(q.nv)}` : '';
    const [en, a] = !i ? [`Before the loop: d = 5/4 - ${r} = <b>${num(1.25 - r)}</b>, pixel ${pt([0, r])}.`, `قبل الـ loop: ${B(`d = 5/4 - ${r} = <b>${num(1.25 - r)}</b>`)} وأول pixel ${B(pt([0, r]))}.`]
      : end ? [`x &lt; y is false: stop. ${bad ? `<b>${bad} wrong</b> pixel${bad > 1 ? 's' : ''}: the right octant is ${good.join(' ')}. ‡` : 'All pixels are right.'}`, `الشرط ${B('x &lt; y')} مش متحقق: نقف. ${bad ? `عندنا <b>${bad} غلط</b>، والصح: ${B(good.join(' '))} ‡` : 'كل الـ pixels صح.'}`]
        : test ? [`${q.xp} &lt; ${q.yp}: go on. d = ${num(q.v)} is ${q.se ? 'positive: <b>SE</b>' : 'not positive: <b>E</b>'}.`, `الشرط ${B(`${q.xp} &lt; ${q.yp}`)} متحقق: نكمّل. قيمة ${B(`d = ${num(q.v)}`)} ${q.se ? 'موجبة: <b>SE</b>' : 'مش موجبة: <b>E</b>'}.`]
          : [`d = ${calc}. ${q.se ? (k ? '<b>New</b> y used here! ' : 'Old y, then y - 1. ') : ''}Pixel <b>${pt(q.p)}</b>.`, `الحساب ${B(`d = ${calc}`)}. ${q.se ? (k ? 'هنا استخدم الـ y <b>الجديدة</b>! ' : 'بالـ y القديمة، وبعدها نقللها. ') : ''}ارسم ${B(`<b>${pt(q.p)}</b>`)}.`];
    return html`<${Frame} ar=${ar} en=${en} a=${a} bar=${html`<${Bar} n=${n} i=${i} ctl=${ctl} />`}><${Chips} items=${['Right order', 'Slide\'s order ‡']} on=${k} pick=${v => { setK(v); ctl.replay(); }} /><${Chips} items=${RC.map(x => 'r = ' + x)} on=${g} pick=${v => { setG(v); ctl.replay(); }} />
      <div className="cgv4-code">${CR[k].map((s, u) => html`<div key=${u} className=${hot.includes(u) ? 'cgv4-now' : ''}>${s}</div>`)}</div>
      <${Vars} items=${[['x', now.p[0]], ['y', now.p[1]], ['d', num(now.d)], ['last pixel', done[done.length - 1]]]} /></${Frame}>`;
  }

  /* ── section 5: one pixel gives eight; tap any pixel ── */
  const PS = [[3, 5], [2, 6], [0, 6], [4, 4]], CN = [[0, 0], [10, 20]];
  function Eight({ ar }) {
    const [p, setP] = useState([3, 5]), [k, setK] = useState(0), o = CN[k], e8 = eight(p), u = uniq(e8), sh = q => pt([q[0] + o[0], q[1] + o[1]]);
    return html`<${Frame} ar=${ar} en=${`${pt(p)} gives <b>${u.length}</b> ${u.length === 1 ? 'pixel' : 'different pixels'}${u.length < 8 ? ': it lies on an axis or on a 45° line, so the rest repeat' : ''}.${k ? ` The centre ${pt(o)} is added to every one.` : ''} Tap any pixel.`} a=${`النقطة ${B(pt(p))} بتدي <b>${u.length}</b> pixels${u.length < 8 ? '، لأنها على محور أو على خط 45 والباقي مكرر' : ''}.${k ? ` وبنجمع المركز ${B(pt(o))} على كل واحدة.` : ''} دوس على أي pixel.`}>
      <${Chips} items=${PS.map(pt)} on=${PS.findIndex(q => pt(q) === pt(p))} pick=${j => setP(PS[j])} /><${Chips} items=${CN.map(q => 'Centre ' + pt(q))} on=${k} pick=${setK} />
      <${Grid} box=${[-7, -7, 7, 7]} H=${196} off=${o} px=${u.map(q => [...q, pt(q) === pt(p) ? 'cgv4-cur' : 'cgv4-px'])} onCell=${(x, y) => setP([x, y])} label="A pixel and its mirror pixels on the four symmetry lines" extra=${(X, Y) => html`<path d=${`M${X(-7)} ${Y(0)}H${X(7)}M${X(0)} ${Y(-7)}V${Y(7)}M${X(-7)} ${Y(-7)}L${X(7)} ${Y(7)}M${X(-7)} ${Y(7)}L${X(7)} ${Y(-7)}`} className="cgv4-ax" />`} />
      <div className="cgv4-vars" style=${{ gridTemplateColumns: 'repeat(4, minmax(0,1fr))' }}>${e8.map((q, j) => html`<span key=${j} className=${u.includes(q) ? 'cgv4-new' : ''} style=${{ opacity: u.includes(q) ? 1 : .5 }}><b>${sh(q)}</b></span>`)}</div></${Frame}>`;
  }

  /* ── section 10: scan line filling of the slide's polygon ── */
  const names = 'abcdefgh';
  function Scan({ ar }) {
    const [k, setK] = useState(0), [y, setY] = useState(8), raw = cross(y), { xs, runs } = spans(y), fill = runs.flat(), list = a => a.length ? a.join(', ') : '-';
    const px = k === 2 ? fill.map(x => [x, y, 'cgv4-cur']) : k === 3 ? Array.from({ length: y }, (_, i) => i + 1).flatMap(v => spans(v).runs.flat().map(x => [x, v, v === y ? 'cgv4-cur' : 'cgv4-px'])) : [];
    const lit = runs.map(s => s.length > 1 ? `${s[0]} to ${s[s.length - 1]}` : s.length ? String(s[0]) : 'none'), litA = runs.map(s => s.length > 1 ? `من ${s[0]} لـ ${s[s.length - 1]}` : s.length ? String(s[0]) : 'ولا حاجة');
    const none = !raw.length;
    const [en, a] = none ? ['No edge counts here: y = 11 is the <b>upper</b> end of both edges at D. ‡', 'مفيش أضلاع بتتحسب هنا: الصف 11 هو الطرف <b>اللي فوق</b> للضلعين عند D. ‡'] : [
      [`Step 1: scan line y = ${y} meets ${raw.length} edges. Edge by edge: ${raw.map(c => `${c.e} at ${num(c.x)}`).join(', ')}.`, `الخطوة 1: الصف ${B('y = ' + y)} بيقطع ${raw.length} أضلاع: ${B(raw.map(c => `${c.e} = ${num(c.x)}`).join(', '))}.`],
      [`Step 2: sort by x: ${xs.map((x, i) => `<b>${names[i]} = ${num(x)}</b>`).join(', ')}.`, `الخطوة 2: نرتب حسب x: ${B(xs.map((x, i) => `<b>${names[i]} = ${num(x)}</b>`).join(', '))}.`],
      [`Step 3: parity starts even and flips at each crossing. Odd (green): fill x = <b>${lit.join(' and ')}</b>.`, `الخطوة 3: الـ parity بتبدأ even وبتتقلب عند كل تقاطع. الـ odd (الأخضر) بيتلون: <b>${litA.join(' و ')}</b>.`],
      [`All scan lines up to y = ${y}. A pixel exactly on a right edge stays empty.`, `كل الصفوف لحد ${B('y = ' + y)}. الـ pixel اللي على الحرف اليمين بالظبط بيفضل فاضي.`]][k];
    return html`<${Frame} ar=${ar} en=${en} a=${a}><${Chips} items=${['1 Find', '2 Sort', '3 Fill', 'All lines']} on=${k} pick=${setK} />
      <${Grid} box=${[1, 1, 14, 11]} H=${198} px=${px} label=${`Polygon ABCDEF and the scan line y = ${y}`} extra=${(X, Y) => html`<g><path d=${`M${POLY.map(p => X(p[1]) + ' ' + Y(p[2])).join('L')}Z`} className="cgv4-ln" />
        ${k < 2 ? html`<path d=${`M${X(1)} ${Y(y)}H${X(14)}`} className="cgv4-even" />` : k === 2 ? [1, ...xs, 14].slice(0, -1).map((x, i) => html`<path key=${i} d=${`M${X(x)} ${Y(y)}H${X([1, ...xs, 14][i + 1])}`} className=${i % 2 ? 'cgv4-odd' : 'cgv4-even'} />`) : null}
        ${k < 3 && xs.map((x, i) => html`<circle key=${i} cx=${X(x)} cy=${Y(y)} r="5" className="cgv4-hit" />`)}${POLY.map(([n, x, v]) => html`<text key=${n} x=${X(x) + (n === 'A' || n === 'F' ? -10 : n === 'C' || n === 'D' ? 10 : 0)} y=${Y(v) + (n === 'B' ? -9 : n === 'E' ? 20 : 5)} textAnchor="middle" style=${{ paintOrder: 'stroke', stroke: 'var(--paper)', strokeWidth: 3 }}>${n}</text>`)}</g>`} />
      <div className="cgv4-row" style=${{ gridTemplateColumns: 'auto minmax(0,1fr)', margin: '6px 0 0' }}><span>y = ${y}</span><input type="range" min="1" max="11" step="1" value=${y} aria-label="Scan line y" onInput=${e => setY(+e.target.value)} onChange=${e => setY(+e.target.value)} /></div>
      ${!none && html`<${Vars} items=${(k ? xs.map((x, i) => [names[i], num(x)]) : raw.map(c => [c.e, num(c.x)]))} />`}</${Frame}>`;
  }

  /* ── section 11: the left edge with whole numbers only ── */
  const EG = [[3, 1, 7, 11], [2, 1, 5, 9]];
  function Edge({ ar }) {
    const [k, setK] = useState(0), l = EG[k], rows = leftEdge(l), n = rows.length, [j, ctl] = useSteps(n, 2600), i = Math.min(j, n - 1), q = rows[i], N = l[2] - l[0], D = l[3] - l[1];
    const cmp = `${q.was} + ${N} = ${q.add}`;
    return html`<${Frame} ar=${ar} en=${`Write <b>${pt([q.x, q.y])}</b>; the exact x is ${num(q.exact)}. increment = ${cmp}${q.up ? ` &gt; ${D}: x + 1, and subtract ${D}: ${q.inc}` : `, not above ${D}: x stays`}.`} a=${`ارسم ${B(`<b>${pt([q.x, q.y])}</b>`)}، والـ x المظبوطة ${num(q.exact)}. الـ increment بقى ${B(cmp)}، ${q.up ? `أكبر من ${D}: زود x واطرح ${D}، يفضل ${q.inc}` : `مش أكبر من ${D}: الـ x ثابتة`}.`} bar=${html`<${Bar} n=${n} i=${i} ctl=${ctl} />`}>
      <${Chips} items=${EG.map(e => `${pt(e)} to ${pt(e.slice(2))}`)} on=${k} pick=${v => { setK(v); ctl.replay(); }} /><p className="cgv4-rule">1/m = ${N}/${D} = ${num(N / D)}</p>
      <div className="cgv4-duo"><${Grid} box=${[l[0] - 1, l[1], l[2] + 1, l[3]]} H=${165} px=${rows.slice(0, i + 1).map((z, u) => [z.x, z.y, u === i ? 'cgv4-cur' : 'cgv4-px'])} label="Pixels chosen for a left edge" extra=${(X, Y) => html`<path d=${`M${X(l[0])} ${Y(l[1])}L${X(l[2])} ${Y(l[3])}`} className="cgv4-ln" />`} />
      <${Tab} cols=".6fr 1fr 1.2fr .6fr" head=${['y', 'exact x', 'increment', 'x']} rows=${rows.slice(0, i + 1).map(z => [z.y, num(z.exact), z.was, z.x])} /></div></${Frame}>`;
  }

  /* ── section 12: flood fill in rounds; tap a pixel to move the seed ── */
  const MAP = [['..........', '.#######..', '.#.....#..', '.#.....##.', '.##.....#.', '..#.....#.', '..#######.', '..........'], ['....#.....', '...#.#....', '..#...#...', '.#.....#..', '..#...#...', '...#.#....', '....#.....', '..........']], SEED = [[4, 3], [4, 3]];
  // is the pixel inside: a 4-neighbour fill from the usual seed reaches it
  const inside = MAP.map((m, i) => new Set(flood(m, SEED[i], 4).flat().map(pt)));
  function Flood({ ar }) {
    const [k, setK] = useState(0), [g, setG] = useState(0), [s, setS] = useState(SEED[0]), near = g ? 4 : 8, R = flood(MAP[k], s, near), n = Math.max(1, R.length), [j, ctl] = useSteps(n, 1500), i = Math.min(j, n - 1), wall = MAP[k][s[1]][s[0]] === '#', done = R.slice(0, i + 1).flat(), leak = inside[k].has(pt(s)) && done.some(p => !inside[k].has(pt(p))), outS = !wall && !inside[k].has(pt(s)), last = i === n - 1;
    const [en, a] = wall ? ['This pixel is border: Flood returns at once and nothing is filled. Tap a pixel inside.', 'الـ pixel ده من الحدود: الـ Flood بترجع على طول ومفيش حاجة بتتلون. دوس على pixel جوه.']
      : leak ? [`<b>Leak!</b> The border is connected only diagonally, and the 8 neighbours include the diagonals. Filled: ${done.length}. Try 4. ‡`, `<b>اللون هرب!</b> الحدود متوصلة بالورب بس، والـ 8 جيران فيهم الورب. اتلون: ${done.length}. جرّب 4. ‡`]
        : !i ? [`The <b>seed</b> is lit (0).${outS ? ' It is outside, so the outside will be filled.' : ''} Next: inspect its ${near} neighbours.`, `الـ <b>seed</b> نوّرت (0).${outS ? ' بس دي بره الشكل، فاللي هيتلون هو بره.' : ''} بعدها نبص على الـ ${near} جيران.`]
          : [`Round ${i}: ${R[i].length} new pixel${R[i].length > 1 ? 's' : ''}. Border and filled pixels are skipped. Filled: <b>${done.length}</b>.${last ? ' Nothing new is left: done.' : ''}`, `اللفة ${i}: فيه ${R[i].length} pixels جديدة. الحدود واللي اتلون بنعديهم. المجموع <b>${done.length}</b>.${last ? ' مفيش جديد: خلصنا.' : ''}`];
    return html`<${Frame} ar=${ar} en=${en} a=${a} bar=${html`<${Bar} n=${n} i=${i} ctl=${ctl} />`}><${Chips} items=${['Closed border', 'Diagonal border']} on=${k} pick=${v => { setK(v); setS(SEED[v]); ctl.replay(); }} /><${Chips} items=${['8 neighbours', '4 neighbours ‡']} on=${g} pick=${v => { setG(v); ctl.replay(); }} />
      <svg className="cgv4-svg" viewBox="0 0 330 214" role="img" aria-label="Flood fill from a seed pixel" style=${{ maxWidth: '400px' }}>${MAP[k].flatMap((row, y) => [...row].map((c, x) => { const t = R.findIndex(z => z.some(p => p[0] === x && p[1] === y)), on = t >= 0 && t <= i, X = 32.5 + x * 26.5, Y = 1 + y * 26.5;
        return html`<g key=${x + '-' + y} onClick=${() => { setS([x, y]); ctl.replay(); }} style=${{ cursor: 'pointer' }}><rect x=${X} y=${Y} width="26" height="26" stroke="var(--line)" strokeWidth="1" className=${c === '#' ? 'cgv4-wall' : on ? (t === i ? 'cgv4-cur' : 'cgv4-px') : 'cgv4-off'} />${on ? html`<text x=${X + 13} y=${Y + 18.5} textAnchor="middle" style=${{ fill: t === i ? '#fff' : 'var(--ink)' }}>${t}</text>` : null}</g>`; }))}</svg></${Frame}>`;
  }

  /* ── section 14: the attribute byte ── */
  // ‡ the PC's colours: the three bits are red, green, blue; the intensity bit makes them bright, and dark yellow is shown as brown
  const CNM = [['black', 'أسود'], ['blue', 'أزرق'], ['green', 'أخضر'], ['cyan', 'سماوي'], ['red', 'أحمر'], ['magenta', 'بنفسجي'], ['brown', 'بني'], ['light grey', 'رمادي فاتح']], CBR = [['dark grey', 'رمادي غامق'], ['bright blue', 'أزرق فاتح'], ['bright green', 'أخضر فاتح'], ['bright cyan', 'سماوي فاتح'], ['bright red', 'أحمر فاتح'], ['bright magenta', 'بنفسجي فاتح'], ['yellow', 'أصفر'], ['white', 'أبيض']];
  const rgb = (v, hi) => v === 6 && !hi ? 'rgb(170,85,0)' : `rgb(${[4, 2, 1].map(b => (v & b ? 170 : 0) + (hi ? 85 : 0)).join(',')})`;
  function Attr({ ar }) {
    const [b, setB] = useState([0, 0, 0, 1, 1, 1, 1, 0]), bg = b[1] * 4 + b[2] * 2 + b[3], fg = b[5] * 4 + b[6] * 2 + b[7], F = (b[4] ? CBR : CNM)[fg];
    return html`<${Frame} ar=${ar} en=${`Byte <b>${b.join('')}</b>: ${b[0] ? '<b>blinking</b>' : 'not blinking'}, background ${b.slice(1, 4).join('')} (${CNM[bg][0]} ‡), ${b[4] ? 'high' : 'low'} intensity, foreground ${b.slice(5).join('')} (${F[0]} ‡).`} a=${`الـ byte هو ${B('<b>' + b.join('') + '</b>')}: ${b[0] ? '<b>بيرمش</b>' : 'مش بيرمش'}، والخلفية ${B(b.slice(1, 4).join(''))} (${CNM[bg][1]} ‡)، والشدة ${b[4] ? 'عالية' : 'واطية'}، ولون الحرف ${B(b.slice(5).join(''))} (${F[1]} ‡).`}>
      <div className="cgv4-bits">${b.map((v, i) => html`<button key=${i} aria-pressed=${String(!!v)} aria-label=${`Bit ${i} from the left: ${v}`} onClick=${() => setB(b.map((q, u) => u === i ? 1 - q : q))}>${v}</button>`)}<span>blink</span><span style=${{ gridColumn: 'span 3' }}>background</span><span>int.</span><span style=${{ gridColumn: 'span 3' }}>foreground</span></div>
      <div className="cgv4-scr" style=${{ background: rgb(bg, 0), color: rgb(fg, b[4]) }}><span className=${b[0] && !calm() ? 'cgv4-blink' : ''}>A</span></div>
      <${Vars} items=${[['byte 1: ASCII', '01000001'], ['byte 2: attributes', b.join('')]]} hot=${[1]} /></${Frame}>`;
  }
  window.FIGS = Object.assign(window.FIGS || {}, { 'cg-4-old': Old, 'cg-4-decide': Decide, 'cg-4-tracer': Tracer, 'cg-4-code': CodeRun, 'cg-4-eight': Eight, 'cg-4-scan': Scan, 'cg-4-edge': Edge, 'cg-4-flood': Flood, 'cg-4-attr': Attr });
})();

/* ── part L5 ── */
// Computer Graphics visuals, Lecture 5 (2D transformations): row times column, the rotating point, mirrors, the shear as sliding layers, the transformation playground,
// rotation about a pivot, scaling about a fixed point, the unit square of the final and of Sheet 4 (time order against product order), and rotate-scale-rotate.
// Every matrix, product and corner is computed here with the lecture's rules: column vectors, the first step at the far right, counterclockwise is positive.
(function () {
  const { useState, useRef, useLayoutEffect } = React;
  const { html, useSteps, Cap, Bar, calm } = window.FIGKIT;
  const CSS = `
.cgv5-ch{ display:grid; gap:5px; margin:0 0 6px; direction:ltr; }
.cgv5-ch button{ min-width:0; min-height:32px; padding:2px; font:700 .8rem/1.15 var(--body); border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.cgv5-ch button[aria-pressed="true"]{ background:var(--fig-s, var(--s-mm)); border-color:transparent; color:#fff; } .cgv5-ch button:disabled{ opacity:.4; cursor:default; }
.cgv5-ch.cgv5-add button{ border-style:dashed; } .cgv5-ch .cgv5-no{ display:block; font:600 .74rem/1.1 var(--body); opacity:.85; }
.cgv5-ed{ display:grid; grid-template-columns:1fr 1fr; gap:8px; margin:0 0 6px; min-height:32px; direction:ltr; }
.cgv5-ed > span{ display:grid; grid-template-columns:32px minmax(0,1fr) 32px; align-items:center; text-align:center; font:700 .82rem/1.1 var(--mono); color:var(--ink); }
.cgv5-ed button{ min-height:32px; padding:0; font:700 1rem/1 var(--body); border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.cgv5-svg{ max-width:440px !important; direction:ltr; } .cgv5-svg text{ font:600 15px var(--body); }
.cgv5-svg text.cgv5-tk{ fill:var(--graphite); font-weight:500; } .cgv5-svg text.cgv5-hl{ paint-order:stroke; stroke:var(--paper-2); stroke-width:4px; stroke-linejoin:round; font-weight:700; }
.cgv5-gl{ stroke:var(--line); stroke-width:1; } .cgv5-ax{ stroke:var(--graphite); stroke-width:1.8; }
.cgv5-now{ fill:color-mix(in srgb, var(--fig-k, var(--k-mm)) 34%, transparent); stroke:var(--fig-k, var(--k-mm)); stroke-width:2.6; stroke-linejoin:round; }
.cgv5-old{ fill:none; stroke:var(--graphite); stroke-width:1.6; stroke-dasharray:5 4; stroke-linejoin:round; }
.cgv5-red{ stroke:var(--pen); stroke-width:2.4; fill:none; } .cgv5-dash{ stroke-dasharray:6 5; } .cgv5-blk{ stroke:var(--ink); stroke-width:2.4; fill:none; } .cgv5-key{ stroke:var(--fig-k, var(--k-mm)); stroke-width:3; fill:none; }
.cgv5-pt{ fill:var(--pen); stroke:var(--paper); stroke-width:1.5; } .cgv5-pk{ fill:var(--fig-k, var(--k-mm)); stroke:var(--paper); stroke-width:1.5; } .cgv5-pi{ fill:var(--ink); }
.cgv5-pr{ display:flex; flex-wrap:wrap; justify-content:center; align-items:center; gap:4px 5px; margin:6px 0 0; font:700 .86rem/1 var(--mono); color:var(--ink); direction:ltr; }
.cgv5-mx{ display:inline-grid; gap:0 7px; padding:1px 6px; border:solid var(--ink); border-width:0 1.8px; border-radius:5px; font:600 .78rem/1.32 var(--mono); text-align:center; white-space:nowrap; }
.cgv5-mx.cgv5-big{ font-size:1rem; line-height:1.5; gap:0 12px; } .cgv5-mx span{ border-radius:4px; padding:0 1px; } .cgv5-mx .cgv5-h{ background:color-mix(in srgb, var(--fig-k, var(--k-mm)) 30%, var(--paper)); } .cgv5-mx .cgv5-g{ background:color-mix(in srgb, var(--ok) 30%, var(--paper)); }
.cgv5-mx.cgv5-res{ background:color-mix(in srgb, var(--fig-k, var(--k-mm)) 14%, var(--paper)); } .cgv5-mx button{ font:inherit; color:inherit; background:none; border:0; padding:0 3px; min-height:26px; cursor:pointer; border-radius:4px; }
.cgv5-ln{ margin:5px 0 0; text-align:center; font:600 .84rem/1.45 var(--mono); color:var(--ink); direction:ltr; } .cgv5-ln b{ color:var(--fig-k, var(--k-mm)); }
.cgv5-rg{ display:grid; grid-template-columns:auto minmax(0,1fr) auto; gap:8px; align-items:center; font:600 .86rem/1.2 var(--mono); color:var(--ink); direction:ltr; min-height:32px; } .cgv5-rg input{ width:100%; margin:0; accent-color:var(--fig-s, var(--s-mm)); }
`;
  if (!document.getElementById('cgv5-css')) { const s = document.createElement('style'); s.id = 'cgv5-css'; s.textContent = CSS; document.head.appendChild(s); }

  /* ── matrices and operations ── */
  const rd = v => Math.round(v * 1e9) / 1e9 || 0, n2 = v => String(Math.round(v * 100) / 100 || 0).replace('-', '−'), I3 = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
  const mul = (A, B) => A.map(r => B[0].map((_, j) => rd(r.reduce((s, a, k) => s + a * B[k][j], 0))));
  const ap = (M, [x, y]) => [rd(M[0][0] * x + M[0][1] * y + M[0][2]), rd(M[1][0] * x + M[1][1] * y + M[1][2])], pt = p => `(${n2(p[0])},${n2(p[1])})`;
  const cs = d => [rd(Math.cos(d * Math.PI / 180)), rd(Math.sin(d * Math.PI / 180))];
  const FX = { x: [1, 0, 0, -1], y: [-1, 0, 0, 1], o: [-1, 0, 0, -1], d: [0, 1, 1, 0] };
  // the matrix of an operation; t from 0 to 1 is how much of it is done (used to move the shape)
  const mat = (o, t = 1) => { const L = (a, b) => a + (b - a) * t;
    if (o.k === 'T') return [[1, 0, o.a * t], [0, 1, o.b * t], [0, 0, 1]];
    if (o.k === 'S') return [[L(1, o.a), 0, 0], [0, L(1, o.b), 0], [0, 0, 1]];
    if (o.k === 'R') { const [c, s] = cs(o.a * t); return [[c, rd(-s), 0], [s, c, 0], [0, 0, 1]]; }
    if (o.k === 'F') { const f = FX[o.a]; return [[L(1, f[0]), L(0, f[1]), 0], [L(0, f[2]), L(1, f[3]), 0], [0, 0, 1]]; }
    return o.a === 'x' ? [[1, o.b * t, 0], [0, 1, 0], [0, 0, 1]] : [[1, 0, 0], [o.b * t, 1, 0], [0, 0, 1]]; };
  const FN = { x: 'Fx', y: 'Fy', o: 'Fo', d: 'F(y=x)' };
  const nm = o => o.k === 'T' || o.k === 'S' ? `${o.k}(${n2(o.a)},${n2(o.b)})` : o.k === 'R' ? `R(${n2(o.a)}°)` : o.k === 'F' ? FN[o.a] : `SH${o.a}(${n2(o.b)})`;
  const chain = ops => ops.reduce((a, o) => a.concat([mul(mat(o), a[a.length - 1])]), [I3]);
  const B = s => `<bdi dir="ltr">${s}</bdi>`;

  /* ── small parts ── */
  const Mx = ({ m, res, big, hot }) => html`<span className=${'cgv5-mx' + (res ? ' cgv5-res' : '') + (big ? ' cgv5-big' : '')} style=${{ gridTemplateColumns: `repeat(${m[0].length}, auto)` }}>${m.map((r, i) => r.map((v, j) => html`<span key=${i + '-' + j} className=${(hot && hot(i, j)) || ''}>${typeof v === 'number' ? n2(v) : v}</span>`))}</span>`;
  const Chips = ({ items, on, pick, cols }) => html`<div className="cgv5-ch" style=${{ gridTemplateColumns: `repeat(${cols || items.length}, minmax(0,1fr))` }}>${items.map((s, j) => html`<button key=${j} type="button" aria-pressed=${String(on === j)} onClick=${() => pick(j)}>${s}</button>`)}</div>`;
  const Frame = ({ children, en, a, ar, bar }) => html`<figure className="fig"><div className="fig-stage">${children}</div><${Cap} en=${en} ar=${a} showAr=${ar} />${bar}</figure>`;
  // the step's matrix, times the product so far, gives the new product
  const Product = ({ ops, Ms, i }) => i === 0 ? html`<div className="cgv5-pr"><span>M =</span><${Mx} m=${I3} res=${true} /></div>` : html`<div className="cgv5-pr"><${Mx} m=${mat(ops[i - 1])} /><span>·</span><${Mx} m=${Ms[i - 1]} /><span>=</span><${Mx} m=${Ms[i]} res=${true} /></div>`;
  // f goes from 0 to 1 whenever the key changes and anim(before, now) says so
  function useGlide(key, anim) {
    const [f, setF] = useState(1), prev = useRef(key);
    useLayoutEffect(() => { const p = prev.current; if (p === key) return; prev.current = key; if (calm() || !anim(p, key)) { setF(1); return; }
      let raf, t0; const tick = t => { if (t0 == null) t0 = t; const q = Math.min(1, (t - t0) / 850); setF(q * q * (3 - 2 * q)); if (q < 1) raf = requestAnimationFrame(tick); };
      setF(0); raf = requestAnimationFrame(tick); return () => cancelAnimationFrame(raf); }, [key]);
    return f;
  }
  const fwd = (p, k) => k === p + 1;
  // axes and unit grid around the given points; children is a function of X and Y
  const Plot = ({ w = 300, h, see, label, children }) => {
    const xs = see.map(p => p[0]).concat(0), ys = see.map(p => p[1]).concat(0), x0 = Math.min(...xs) - .7, x1 = Math.max(...xs) + .7, y0 = Math.min(...ys) - .7, y1 = Math.max(...ys) + .7;
    const u = Math.min(w / (x1 - x0), h / (y1 - y0)), ox = w / 2 - u * (x0 + x1) / 2, oy = h / 2 + u * (y0 + y1) / 2, X = x => +(ox + u * x).toFixed(2), Y = y => +(oy - u * y).toFixed(2);
    const g = [1, 2, 5, 10, 20, 50].find(s => s * u >= 11) || 100, tk = [1, 2, 5, 10, 20, 50, 100].find(s => s * u >= 30) || 200, rng = (a, b, s) => { const r = []; for (let v = Math.ceil(a / s) * s; v <= b; v += s) r.push(v); return r; };
    const L = -ox / u, R = (w - ox) / u, D = (oy - h) / u, U = oy / u, ly = Math.min(h - 4, Math.max(14, oy + 16));
    return html`<svg className="cgv5-svg" viewBox=${`0 0 ${w} ${h}`} role="img" aria-label=${label}>
      ${rng(L, R, g).map(v => html`<path key=${'x' + v} className="cgv5-gl" d=${`M${X(v)} 0V${h}`} />`)}${rng(D, U, g).map(v => html`<path key=${'y' + v} className="cgv5-gl" d=${`M0 ${Y(v)}H${w}`} />`)}
      <path className="cgv5-ax" d=${`M0 ${oy.toFixed(2)}H${w}M${ox.toFixed(2)} 0V${h}`} />
      ${rng(L + .4 * tk, R - .3 * tk, tk).filter(v => v).map(v => html`<text key=${'a' + v} x=${X(v)} y=${ly} textAnchor="middle" className="cgv5-tk">${n2(v)}</text>`)}${rng(D + .3 * tk, U - .3 * tk, tk).filter(v => v).map(v => html`<text key=${'b' + v} x=${ox - 5} y=${Y(v) + 5} textAnchor="end" className="cgv5-tk">${n2(v)}</text>`)}
      ${children(X, Y, u)}</svg>`;
  };
  const poly = (ps, X, Y) => ps.map(p => X(p[0]) + ',' + Y(p[1])).join(' '), mid = ps => [ps.reduce((s, p) => s + p[0], 0) / ps.length, ps.reduce((s, p) => s + p[1], 0) / ps.length];
  // the shape at every step so far; the last one moves with f
  const Trail = ({ shape, ops, Ms, i, f, X, Y, zero = 'S' }) => { const M = i ? mul(mat(ops[i - 1], f), Ms[i - 1]) : I3, now = shape.map(p => ap(M, p)), m = mid(now);
    return html`<g>${Ms.slice(0, i).map((Q, j) => { const ps = shape.map(p => ap(Q, p)), c = mid(ps); return html`<g key=${j}><polygon points=${poly(ps, X, Y)} className="cgv5-old" /><text x=${X(c[0])} y=${Y(c[1]) + 5} textAnchor="middle" className="cgv5-tk cgv5-hl">${j || zero}</text></g>`; })}
      <polygon points=${poly(now, X, Y)} className="cgv5-now" /><circle cx=${X(now[0][0])} cy=${Y(now[0][1])} r="4.5" className="cgv5-pk" /><text x=${X(m[0])} y=${Y(m[1]) + 5} textAnchor="middle" className="cgv5-hl">${i || zero}</text></g>`; };
  const F = window.FIGS = window.FIGS || {};

  /* ── section 1: row times column, one entry at a time ── */
  const A23 = [[1, 2, 3], [4, 5, 6]], B32 = [[3, 5], [7, 5], [3, 2]], C33 = [[3, 5, 1], [7, 5, 2], [3, 2, 4]], PAIRS = [[A23, B32], [B32, A23], [A23, C33], [A23, A23]], sz = m => m.length + '×' + m[0].length;
  F['cg-5-mult'] = function ({ ar }) {
    const [k, setK] = useState(0), [P, Q] = PAIRS[k], ok = P[0].length === Q.length, R = ok ? mul(P, Q) : null, w = Q[0].length, n = ok ? P.length * w : 1;
    const steps = ok ? Array.from({ length: n }, (_, s) => { const r = s / w | 0, c = s % w, sum = P[r].map((v, j) => `${v}·${Q[j][c]}`).join(' + ') + ' = ' + R[r][c]; return { en: `Row ${r + 1} times column ${c + 1}: ${sum}.` + (s === n - 1 ? ` The result is <b>${sz(R)}</b>.` : ''), ar: `الصف ${r + 1} في العمود ${c + 1}: ${B(sum)}.` + (s === n - 1 ? ` والناتج مقاسه ${B('<b>' + sz(R) + '</b>')}.` : '') }; })
      : [{ en: `Not compatible: the first has <b>${P[0].length} columns</b>, the second has only <b>${Q.length} rows</b>. The second needs one more row.`, ar: `مينفعش: الأولى فيها <b>${P[0].length} أعمدة</b> والتانية فيها <b>صفين</b> بس. التانية ناقصها صف.` }];
    const [j, ctl] = useSteps(n, 1900), i = Math.min(j, n - 1), r = i / w | 0, c = i % w, pick = q => { setK(q); ctl.replay(); };
    return html`<${Frame} ar=${ar} en=${steps[i].en} a=${steps[i].ar} bar=${html`<${Bar} steps=${steps} i=${i} ctl=${ctl} />`}>
      <${Chips} items=${PAIRS.map(p => sz(p[0]) + '·' + sz(p[1]))} on=${k} pick=${pick} />
      <div className="cgv5-pr" style=${{ minHeight: '166px' }}><${Mx} big=${true} m=${P} hot=${a => ok && a === r ? 'cgv5-h' : ''} /><span>·</span><${Mx} big=${true} m=${Q} hot=${(a, b) => ok && b === c ? 'cgv5-g' : ''} /><span>${ok ? '=' : '✗'}</span>
        ${ok && html`<span className="cgv5-mx cgv5-big cgv5-res" style=${{ gridTemplateColumns: `repeat(${w}, auto)` }}>${R.flat().map((v, s) => html`<button key=${s} type="button" className=${s === i ? 'cgv5-h' : ''} aria-label=${`Entry row ${(s / w | 0) + 1}, column ${s % w + 1}`} onClick=${() => ctl.go(s)}>${s <= i ? n2(v) : '?'}</button>`)}</span>`}</div>
    </${Frame}>`;
  };

  /* ── section 5: a point rotates on its circle ── */
  const RP = [[3, 1], [1, 0], [1, 2]], RA = [45, 90, -90, 180];
  F['cg-5-rotate'] = function ({ ar }) {
    const [k, setK] = useState(0), [th, setTh] = useState(45), P = RP[k], [x, y] = P, r = Math.hypot(x, y), ph = Math.atan2(y, x) * 180 / Math.PI, [c, s] = cs(th), Q = ap(mat({ k: 'R', a: th }), P);
    const arc = (R, a, b, X, Y, u) => { const p = d => [X(R * Math.cos(d * Math.PI / 180)), Y(R * Math.sin(d * Math.PI / 180))], n = 40; return Array.from({ length: n + 1 }, (_, i) => (i ? 'L' : 'M') + p(a + (b - a) * i / n).map(v => v.toFixed(1)).join(' ')).join(''); };
    const way = th === 0 ? ['no turn', 'مفيش لف'] : th > 0 ? ['counterclockwise', 'عكس عقارب الساعة'] : ['clockwise', 'مع عقارب الساعة'], sg = (a, b) => `${n2(a)}·${b < 0 ? '(' + n2(b) + ')' : n2(b)}`;
    return html`<${Frame} ar=${ar} en=${`P is at angle φ = ${n2(ph)}° and distance r = ${n2(r)}. After θ = ${n2(th)}° (${way[0]}) it is at φ + θ = <b>${n2(ph + th)}°</b>; r is the same.`} a=${`النقطة P زاويتها ${B('φ = ' + n2(ph) + '°')} وبعدها ${B('r = ' + n2(r))}. لفّت ${B(n2(th) + '°')} (${way[1]}) فبقت عند ${B('<b>φ + θ = ' + n2(ph + th) + '°</b>')} والـ r زي ما هي.`}>
      <${Chips} items=${RP.map(p => 'P' + pt(p))} on=${k} pick=${setK} />
      <${Plot} h=${196} see=${[[r, r], [-r, -r]]} label="A point rotating about the origin on a circle">${(X, Y, u) => html`<g><path d=${arc(r, 0, 360, X, Y)} className="cgv5-old" />
        <path d=${`M${X(0)} ${Y(0)}L${X(x)} ${Y(y)}`} className="cgv5-blk" /><path d=${`M${X(0)} ${Y(0)}L${X(Q[0])} ${Y(Q[1])}`} className="cgv5-key" />${th ? html`<path d=${arc(r * .45, ph, ph + th, X, Y)} className="cgv5-red" />` : null}
        <circle cx=${X(x)} cy=${Y(y)} r="5" className="cgv5-pi" /><circle cx=${X(Q[0])} cy=${Y(Q[1])} r="6" className="cgv5-pk" /><text x=${X(x) + (x < 0 ? -9 : 9)} y=${Y(y) + (y > 0 ? 5 : -8)} className="cgv5-hl">P</text><text x=${X(Q[0]) + (Q[0] < 0 ? -9 : 9)} y=${Y(Q[1]) - 9} textAnchor=${Q[0] < 0 ? 'end' : 'start'} className="cgv5-hl">P′</text></g>`}</${Plot}>
      <label className="cgv5-rg"><span>θ</span><input type="range" min="-180" max="180" step="5" value=${th} onInput=${e => setTh(+e.target.value)} onChange=${() => {}} aria-label="Rotation angle in degrees" /><b>${n2(th)}°</b></label>
      <${Chips} items=${RA.map(a => n2(a) + '°')} on=${RA.indexOf(th)} pick=${j => setTh(RA[j])} />
      <p className="cgv5-ln">x′ = ${sg(x, c)} − ${sg(y, s)} = <b>${n2(Q[0])}</b><br/>y′ = ${sg(x, s)} + ${sg(y, c)} = <b>${n2(Q[1])}</b></p>
    </${Frame}>`;
  };

  /* ── section 7: the four mirrors, on the triangle of Sheet 4 ── */
  const TRI = [[-2, 4], [2, 3], [-1, 1]], AX = [['x', 'x axis', 'محور x'], ['y', 'y axis', 'محور y'], ['o', 'origin', 'الـ origin'], ['d', 'line y = x', 'الخط ' + B('y = x')]], WD = ['zero', 'one', 'two', 'three', 'four', 'five', 'six'];
  F['cg-5-mirror'] = function ({ ar }) {
    const [k, setK] = useState(0), [a, en, aa] = AX[k], op = { k: 'F', a }, M = mat(op), f = useGlide(k, () => true), now = TRI.map(p => ap(mat(op, f), p)), cnt = v => M.flat().filter(q => q === v).length, m1 = cnt(-1);
    return html`<${Frame} ar=${ar} en=${`About the ${en}: A${pt(TRI[0])} goes to A′${pt(ap(M, TRI[0]))}. The nine entries: <b>${WD[cnt(0)]}</b> are 0, ${WD[cnt(1)]} ${cnt(1) === 1 ? 'is' : 'are'} 1${m1 ? `, ${WD[m1]} ${m1 === 1 ? 'is' : 'are'} −1` : ''}.`} a=${`الانعكاس حوالين ${aa}: النقطة ${B('A' + pt(TRI[0]))} راحت ${B('A′' + pt(ap(M, TRI[0])))}. الخانات التسعة: عدد الأصفار <b>${cnt(0)}</b>، وعدد الـ 1 هو ${cnt(1)}، وعدد ${B('−1')} هو ${m1}.`}>
      <${Chips} items=${AX.map(q => q[1])} on=${k} pick=${setK} />
      <${Plot} h=${210} see=${[[4, 4], [-4, -4]]} label=${'Reflection of a triangle about the ' + en}>${(X, Y) => html`<g>
        ${a === 'x' || a === 'o' ? html`<path d=${`M0 ${Y(0)}H300`} className="cgv5-red cgv5-dash" />` : null}${a === 'y' || a === 'o' ? html`<path d=${`M${X(0)} 0V210`} className="cgv5-red cgv5-dash" />` : null}${a === 'd' ? html`<path d=${`M${X(-4.6)} ${Y(-4.6)}L${X(4.6)} ${Y(4.6)}`} className="cgv5-red cgv5-dash" />` : null}
        <polygon points=${poly(TRI, X, Y)} className="cgv5-old" /><polygon points=${poly(now, X, Y)} className="cgv5-now" />
        ${TRI.map((p, j) => html`<text key=${j} x=${X(p[0]) + (j === 1 ? 6 : -6)} y=${Y(p[1]) + (j === 2 ? 12 : 0)} textAnchor=${j === 1 ? 'start' : 'end'} className="cgv5-tk cgv5-hl">${'ABC'[j]}</text>`)}
        ${now.map((p, j) => html`<g key=${j}><circle cx=${X(p[0])} cy=${Y(p[1])} r="4" className="cgv5-pk" /><text x=${X(p[0]) + 7} y=${Y(p[1]) + 14} className="cgv5-hl">${'ABC'[j]}′</text></g>`)}</g>`}</${Plot}>
      <div className="cgv5-pr"><${Mx} m=${M} res=${true} hot=${(i, j) => M[i][j] === -1 || (a === 'd' && i !== j && M[i][j]) ? 'cgv5-h' : ''} /><span>·</span><${Mx} m=${TRI[0].concat(1).map(v => [v])} /><span>=</span><${Mx} m=${ap(M, TRI[0]).concat(1).map(v => [v])} /></div>
    </${Frame}>`;
  };

  /* ── section 8: a shear is a pile of layers that slide ── */
  const SQ = [[0, 0], [1, 0], [1, 1], [0, 1]];
  F['cg-5-shear'] = function ({ ar }) {
    const [d, setD] = useState(0), [v, setV] = useState(2), a = 'xy'[d], M = mat({ k: 'H', a, b: v }), out = SQ.map(p => ap(M, p)), N = 6, det = M[0][0] * M[1][1] - M[0][1] * M[1][0];
    const strips = Array.from({ length: N }, (_, i) => { const m = (i + .5) / N, s = v * m, q = i / N, e = (i + 1) / N; return d ? [[q, s], [e, s], [e, s + 1], [q, s + 1]] : [[s, q], [s + 1, q], [s + 1, e], [s, e]]; });
    return html`<${Frame} ar=${ar} en=${`Shear in ${a} by ${n2(v)}: each layer slides by ${n2(v)} times its ${'yx'[d]}. The layer at ${'yx'[d]} = 0 stays. Determinant = ${n2(det)}, so the <b>area stays the same</b>.`} a=${`الـ shear في اتجاه ${a} بمقدار ${B(n2(v))}: كل طبقة بتتزحلق حسب الـ ${'yx'[d]} بتاعتها، واللي عند الصفر ثابتة. الـ determinant بـ ${n2(det)}، يعني <b>المساحة ثابتة</b>.`}>
      <${Chips} items=${['in x direction', 'in y direction']} on=${d} pick=${setD} />
      <${Plot} h=${d ? 200 : 132} see=${d ? [[-1, -2], [2, 3]] : [[-2, 0], [3, 1]]} label="A unit square cut into layers and sheared">${(X, Y) => html`<g><polygon points=${poly(SQ, X, Y)} className="cgv5-old" />${strips.map((q, i) => html`<polygon key=${i} points=${poly(q, X, Y)} className="cgv5-now" style=${{ strokeWidth: 1 }} />`)}<polygon points=${poly(out, X, Y)} className="cgv5-red" /></g>`}</${Plot}>
      <label className="cgv5-rg"><span>sh${a}</span><input type="range" min="-2" max="2" step="0.5" value=${v} onInput=${e => setV(+e.target.value)} onChange=${() => {}} aria-label="Shear factor" /><b>${n2(v)}</b></label>
      <div className="cgv5-pr"><${Mx} m=${M} res=${true} hot=${(i, j) => i === d && j === 1 - d ? 'cgv5-h' : ''} /><span>${pt(SQ[d ? 1 : 3])} → ${pt(out[d ? 1 : 3])}<br/><br/>${pt(SQ[2])} → ${pt(out[2])}</span></div>
    </${Frame}>`;
  };

  /* ── section 9: the playground. Pick operations, change their numbers and their order; the shape moves step by step and the product grows on the left ── */
  const ELL = [[0, 0], [2, 0], [2, 1], [1, 1], [1, 3], [0, 3]], NEW = { T: { k: 'T', a: 2, b: 1 }, R: { k: 'R', a: 90 }, S: { k: 'S', a: 2, b: 1 }, F: { k: 'F', a: 'x' }, H: { k: 'H', a: 'x', b: 1 } }, FA = ['x', 'y', 'o', 'd'], FT = { x: 'x axis', y: 'y axis', o: 'origin', d: 'y = x' };
  F['cg-5-play'] = function ({ ar }) {
    const [ops, setOps] = useState([{ k: 'T', a: 3, b: 1 }, { k: 'S', a: 2, b: 2 }, { k: 'R', a: 30 }]), [sel, setSel] = useState(0), n = ops.length, [j, ctl] = useSteps(n + 1, 2200), i = Math.min(j, n), f = useGlide(i, fwd), Ms = chain(ops), o = ops[sel];
    const put = (q, s) => { setOps(q); setSel(Math.max(0, Math.min(s, q.length - 1))); ctl.go(q.length); };
    const swap = d => { const q = ops.slice(); [q[sel], q[sel + d]] = [q[sel + d], q[sel]]; put(q, sel + d); };
    const turn = (key, dir) => { const p = Object.assign({}, o); if (key === 'a' && o.k === 'F') p.a = FA[(FA.indexOf(o.a) + dir + 4) % 4]; else if (key === 'a' && o.k === 'H') p.a = o.a === 'x' ? 'y' : 'x';
      else { const [st, lo, hi] = o.k === 'R' ? [15, -180, 180] : o.k === 'T' ? [1, -4, 4] : o.k === 'S' ? [.5, -2, 3] : [.5, -2, 2]; let v = p[key] + dir * st; if (o.k === 'S' && v === 0) v += dir * st; p[key] = Math.max(lo, Math.min(hi, v)); } put(ops.map((q, m) => m === sel ? p : q), sel); };
    const step = (key, name, v) => html`<span key=${key}><button type="button" aria-label=${name + ' down'} onClick=${() => turn(key, -1)}>−</button><b>${v}</b><button type="button" aria-label=${name + ' up'} onClick=${() => turn(key, 1)}>+</button></span>`;
    const ed = !o ? null : o.k === 'T' ? [step('a', 'tx', 'tx ' + n2(o.a)), step('b', 'ty', 'ty ' + n2(o.b))] : o.k === 'S' ? [step('a', 'sx', 'sx ' + n2(o.a)), step('b', 'sy', 'sy ' + n2(o.b))] : o.k === 'R' ? [step('a', 'angle', 'θ ' + n2(o.a) + '°')] : o.k === 'F' ? [step('a', 'axis', FT[o.a])] : [step('a', 'direction', 'in ' + o.a), step('b', 'factor', 'sh ' + n2(o.b))];
    const word = ops.slice(0, i).reverse().map(nm).join(' · '), see = Ms.flatMap(M => ELL.map(p => ap(M, p)));
    const en = !n ? 'Add a transformation: T, R, S, reflection F or shear SH.' : i === 0 ? 'Start. Nothing is done yet, so M is the identity matrix.' : `Step ${i}: <b>${nm(ops[i - 1])}</b>. Its matrix goes on the <b>left</b> of the product so far.`;
    const a = !n ? 'ضيف عملية: T أو R أو S أو انعكاس F أو shear.' : i === 0 ? 'البداية: لسه معملناش حاجة، فـ M هي الـ identity.' : `الخطوة ${i}: ${B('<b>' + nm(ops[i - 1]) + '</b>')}. مصفوفتها بتتحط على <b>شمال</b> اللي فات.`;
    return html`<${Frame} ar=${ar} en=${en} a=${a} bar=${html`<${Bar} steps=${Ms} i=${i} ctl=${ctl} />`}>
      <div className="cgv5-ch cgv5-add" style=${{ gridTemplateColumns: 'repeat(5, minmax(0,1fr))' }}>${Object.keys(NEW).map(k => html`<button key=${k} type="button" disabled=${n >= 4} aria-label=${'Add ' + { T: 'a translation', R: 'a rotation', S: 'a scaling', F: 'a reflection', H: 'a shear' }[k]} onClick=${() => put(ops.concat([Object.assign({}, NEW[k])]), n)}>+ ${k === 'H' ? 'SH' : k}</button>`)}</div>
      <div className="cgv5-ch" style=${{ gridTemplateColumns: 'repeat(4, minmax(0,1fr))', minHeight: '36px' }}>${ops.map((q, m) => html`<button key=${m} type="button" aria-pressed=${String(sel === m)} onClick=${() => setSel(m)}><span className="cgv5-no">step ${m + 1}</span>${nm(q)}</button>`)}</div>
      <div className="cgv5-ch" style=${{ gridTemplateColumns: 'repeat(3, minmax(0,1fr))' }}><button type="button" disabled=${sel < 1} onClick=${() => swap(-1)}>‹ earlier</button><button type="button" disabled=${sel >= n - 1} onClick=${() => swap(1)}>later ›</button><button type="button" disabled=${!n} onClick=${() => put(ops.filter((_, m) => m !== sel), sel)}>remove</button></div>
      <div className="cgv5-ed">${ed}</div>
      <${Plot} h=${168} see=${see} label="An L shape after each transformation">${(X, Y) => html`<${Trail} shape=${ELL} ops=${ops} Ms=${Ms} i=${i} f=${f} X=${X} Y=${Y} />`}</${Plot}>
      <p className="cgv5-ln">M = <b>${word || 'I'}</b></p>
      <${Product} ops=${ops} Ms=${Ms} i=${i} />
    </${Frame}>`;
  };

  /* ── sections 10 and 11: go to the origin, do it there, come back; against doing it straight away ── */
  const TR = [[2, 2], [4, 2], [3, 4]];
  const About = (piv, op, L) => function ({ ar }) {
    const [k, setK] = useState(0), ops = k ? [op] : [{ k: 'T', a: -piv[0], b: -piv[1] }, op, { k: 'T', a: piv[0], b: piv[1] }], Ms = chain(ops), n = ops.length, [j, ctl] = useSteps(n + 1, 2300), i = Math.min(j, n), f = useGlide(i, fwd), M = Ms[n], back = ap(M, piv), see = Ms.flatMap(Q => TR.map(p => ap(Q, p))).concat([piv]);
    const end = TR.map(p => pt(ap(M, p))).join(' '), t = nm(op);
    const en = i === 0 ? `Start: the triangle A(2,2), B(4,2), C(3,4). The red point ${pt(piv)} must not move.` : k ? `Only ${t}: the red point would go to <b>${pt(back)}</b>. ${L.bad[0]}` : i === 1 ? `Step 1: ${nm(ops[0])} brings the red point to the <b>origin</b>.` : i === 2 ? `Step 2: ${t} about the origin. ${L.mid[0]}` : `Step 3: ${nm(ops[2])} brings it back. Corners: ${end}. Check: ${pt(piv)} gives <b>${pt(back)}</b>.`;
    const a = i === 0 ? `البداية: المثلث ${B('A(2,2) B(4,2) C(3,4)')} والنقطة الحمرا ${B(pt(piv))} لازم متتحركش.` : k ? `لو عملنا ${B(t)} لوحدها، النقطة الحمرا هتروح ${B('<b>' + pt(back) + '</b>')}. ${L.bad[1]}` : i === 1 ? `الخطوة 1: ${B(nm(ops[0]))} بتجيب النقطة الحمرا على الـ <b>origin</b>.` : i === 2 ? `الخطوة 2: ${B(t)} حوالين الـ origin. ${L.mid[1]}` : `الخطوة 3: ${B(nm(ops[2]))} بترجعه. الأركان: ${B(end)}. والمراجعة: ${B(pt(piv))} طلعت ${B('<b>' + pt(back) + '</b>')}.`;
    const red = ap(i ? mul(mat(ops[i - 1], f), Ms[i - 1]) : I3, piv);
    return html`<${Frame} ar=${ar} en=${en} a=${a} bar=${html`<${Bar} steps=${Ms} i=${i} ctl=${ctl} />`}>
      <${Chips} items=${['all three steps', 'only ' + t]} on=${k} pick=${q => { setK(q); ctl.replay(); }} />
      <${Plot} h=${200} see=${see} label=${L.label}>${(X, Y) => html`<g><${Trail} shape=${TR} ops=${ops} Ms=${Ms} i=${i} f=${f} X=${X} Y=${Y} /><circle cx=${X(piv[0])} cy=${Y(piv[1])} r="8" className="cgv5-red" /><circle cx=${X(red[0])} cy=${Y(red[1])} r="5" className="cgv5-pt" /></g>`}</${Plot}>
      <p className="cgv5-ln">M = <b>${ops.slice(0, i).reverse().map(nm).join(' · ') || 'I'}</b></p>
      <${Product} ops=${ops} Ms=${Ms} i=${i} />
    </${Frame}>`;
  };
  F['cg-5-pivot'] = About([2, 2], { k: 'R', a: 90 }, { label: 'Rotation of a triangle about the point (2,2)', bad: ['The object swings away around the origin.', 'الشكل طار حوالين الـ origin.'], mid: ['This is the matrix we know.', 'ودي المصفوفة اللي حافظينها.'] });
  F['cg-5-fixed'] = About([3, 3], { k: 'S', a: -1, b: 2 }, { label: 'Scaling of a triangle about the point (3,3)', bad: ['Scaling moved the object too.', 'الـ scaling حرّك الشكل كمان.'], mid: ['The minus mirrors it, the 2 makes it twice as tall.', 'السالب بيعكسه، والـ 2 بتخلي طوله الضعف.'] });

  /* ── section 12: the unit square. The final prints the time order, Sheet 4 prints the product; the arrows of both figures start with T(2,0) ── */
  const T20 = { k: 'T', a: 2, b: 0 }, R90 = { k: 'R', a: 90 }, T01 = { k: 'T', a: 0, b: 1 };
  const SEQ = [
    { tab: 'Final 23/24', print: [T20, R90, T01], first: 'left', en: 'The final prints the <b>time order</b>: the first name printed is done first.', ar: 'الفاينال كاتبها بترتيب <b>التنفيذ</b>: أول اسم مكتوب هو أول خطوة.' },
    { tab: 'Sheet 4 Q2', print: [R90, T01, R90, T20], first: 'right', en: 'Sheet 4 prints the <b>matrix product</b>: the last name printed is done first.', ar: 'شيت 4 كاتبها بترتيب <b>الضرب</b>: آخر اسم مكتوب هو أول خطوة.' },
    { tab: 'Wrong reading', print: [T20, R90, T01], first: 'right', en: '<b>Wrong:</b> the list of the final copied as a product, so T(0,1) is done first.', ar: '<b>غلط:</b> سلسلة الفاينال منقولة كأنها ضرب، فـ ' + B('T(0,1)') + ' اتنفذت الأول.' }];
  F['cg-5-square'] = function ({ ar }) {
    const [k, setK] = useState(0), q = SEQ[k], n = q.print.length, ops = q.first === 'left' ? q.print : q.print.slice().reverse(), Ms = chain(ops), [j, ctl] = useSteps(n + 1, 2400), i = Math.min(j, n), f = useGlide(i, fwd), at = m => q.first === 'left' ? m + 1 : n - m;
    const cor = SQ.map(p => pt(ap(Ms[i], p))).join(' '), home = i === n && SQ.map(p => pt(ap(Ms[n], p))).sort().join() === SQ.map(pt).sort().join();
    const en = i === 0 ? q.en : `Step ${i}, ${nm(ops[i - 1])}: corners ${cor}.` + (home ? ' The square is back on its start place, but the figure of the paper shows it up on the left. So this reading is <b>wrong</b>.' : i === n ? ' This is the <b>entire sequence</b>.' : '');
    const a = i === 0 ? q.ar : `الخطوة ${i} وهي ${B(nm(ops[i - 1]))}، والأركان: ${B(cor)}.` + (home ? ' المربع رجع مكانه الأول، والرسمة في الورقة بتقول إنه فوق على الشمال، يبقى القراءة دي <b>غلط</b>.' : i === n ? ' ودي <b>السلسلة كلها</b>.' : '');
    const see = SEQ.slice(0, 2).flatMap(z => chain(z.first === 'left' ? z.print : z.print.slice().reverse()).flatMap(M => SQ.map(p => ap(M, p))));
    return html`<${Frame} ar=${ar} en=${en} a=${a} bar=${html`<${Bar} steps=${Ms} i=${i} ctl=${ctl} />`}>
      <${Chips} items=${SEQ.map(z => z.tab)} on=${k} pick=${m => { setK(m); ctl.replay(); }} />
      <div className="cgv5-ch" style=${{ gridTemplateColumns: `repeat(${n}, minmax(0,1fr))` }}>${q.print.map((o, m) => html`<button key=${m} type="button" aria-pressed=${String(at(m) === i)} onClick=${() => ctl.go(at(m))}><span className="cgv5-no">step ${at(m)}</span>${nm(o)}</button>`)}</div>
      <${Plot} h=${188} see=${see} label="A unit square after each transformation">${(X, Y) => html`<${Trail} shape=${SQ} ops=${ops} Ms=${Ms} i=${i} f=${f} X=${X} Y=${Y} />`}</${Plot}>
      <p className="cgv5-ln">M = <b>${ops.slice(0, i).reverse().map(nm).join(' · ') || 'I'}</b></p>
      <${Product} ops=${ops} Ms=${Ms} i=${i} />
    </${Frame}>`;
  };

  /* ── section 14: any 2D matrix = rotate, scale, rotate (found by the code), shown on the book's clock ── */
  const split = ([[a, b], [c, d]]) => { const E = (a + d) / 2, G = (a - d) / 2, H = (c + b) / 2, J = (c - b) / 2, q = Math.hypot(E, J), r = Math.hypot(G, H), a1 = Math.atan2(H, G), a2 = Math.atan2(J, E), g = 180 / Math.PI; return [(a2 - a1) / 2 * g, q + r, q - r, (a2 + a1) / 2 * g]; };
  const DEC = [['shear-x(1)', [[1, 1], [0, 1]]], ['2 1 ; 1 1', [[2, 1], [1, 1]]], ['tilted scale', [[1.25, -.25], [-.25, 1.25]]]], d1 = v => String(Math.round(v * 10) / 10 || 0).replace('-', '−'), d3 = v => String(Math.round(v * 1000) / 1000).replace('-', '−');
  const RING = Array.from({ length: 48 }, (_, i) => cs(i * 7.5)), BOX = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
  F['cg-5-svd'] = function ({ ar }) {
    const [k, setK] = useState(0), A = DEC[k][1], [be, s1, s2, al] = split(A), ops = [{ k: 'R', a: be }, { k: 'S', a: s1, b: s2 }, { k: 'R', a: al }], Ms = chain(ops), [i, ctl] = useSteps(4, 2300), f = useGlide(i, fwd), M = i ? mul(mat(ops[i - 1], f), Ms[i - 1]) : I3, sym = A[0][1] === A[1][0], see = [[1.9, 1.9], [-1.9, -1.9]].concat(Ms.flatMap(Q => BOX.map(p => ap(Q, p))));
    const nr = [`rotate(${d1(be)}°)`, `scale(${d3(s1)}, ${d3(s2)})`, `rotate(${d1(al)}°)`], all = nr.slice().reverse().join(' ');
    const en = i === 0 ? 'Start: the clock of the book, a square outline and a round face.' : i < 3 ? `Step ${i}: <b>${nr[i - 1]}</b>.` + (i === 2 ? ' Now the circle is an ellipse.' : ' The circle looks the same, only the hand turned.') : `Step 3: <b>${nr[2]}</b>. The product is our matrix. ${sym ? 'The two rotations are opposite: a symmetric matrix is RSR<sup>T</sup>.' : 'This is the SVD: rotation, scale, rotation.'}`;
    const a = i === 0 ? 'البداية: ساعة الكتاب، إطار مربع ووش دايرة.' : i < 3 ? `الخطوة ${i}: ${B('<b>' + nr[i - 1] + '</b>')}.` + (i === 2 ? ' الدايرة بقت ellipse.' : ' الدايرة شكلها زي ما هي، العقرب بس اللي لف.') : `الخطوة 3: ${B('<b>' + nr[2] + '</b>')}. الناتج هو مصفوفتنا. ${sym ? 'اللفتين عكس بعض، يعني ' + B('RSR<sup>T</sup>') + ' عشان المصفوفة symmetric.' : 'وده الـ SVD: لفة وبعدها scale وبعدها لفة.'}`;
    const hand = [[0, 0], [0, .8]].map(p => ap(M, p));
    return html`<${Frame} ar=${ar} en=${en} a=${a} bar=${html`<${Bar} steps=${Ms} i=${i} ctl=${ctl} />`}>
      <${Chips} items=${DEC.map(z => z[0])} on=${k} pick=${m => { setK(m); ctl.replay(); }} />
      <${Plot} h=${204} see=${see} label="A clock that is rotated, scaled and rotated">${(X, Y) => html`<g><polygon points=${poly(BOX, X, Y)} className="cgv5-old" /><polygon points=${poly(BOX.map(p => ap(M, p)), X, Y)} className="cgv5-blk" /><polygon points=${poly(RING.map(p => ap(M, p)), X, Y)} className="cgv5-now" /><path d=${`M${X(hand[0][0])} ${Y(hand[0][1])}L${X(hand[1][0])} ${Y(hand[1][1])}`} className="cgv5-red" /></g>`}</${Plot}>
      <div className="cgv5-pr"><${Mx} m=${A} /><span>=</span></div><p className="cgv5-ln">${all}</p>
      <div className="cgv5-pr"><span>so far:</span><${Mx} m=${Ms[i].slice(0, 2).map(r => r.slice(0, 2))} res=${true} /></div>
    </${Frame}>`;
  };
})();

/* ── part L6 ── */
// Computer Graphics visuals, Lecture 6 (3D transformations): one box for the five transformations with its 4x4 matrix, the "missing letter" of a plane, rotation about x, y or z,
// scaling about a fixed point, mirrors, the shear as sliding layers, the two-step exam matrix in both orders, a composite built one matrix at a time, and a rotation about any axis.
// Every matrix, product and point is computed here (column vectors, P' = M P); the examples and their numbers are the lecture's.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar } = window.FIGKIT;
  const CSS = `
.cgv6-w{ --cgk:var(--fig-k, var(--k-cg, var(--k-hci))); --cgs:var(--fig-s, var(--s-cg, var(--s-hci))); max-width:440px; margin:0 auto; color:var(--ink); direction:ltr; }
.cgv6-svg{ display:block; width:100%; height:auto; max-width:440px !important; margin:0 auto; }
.hf-figin .cgv6-svg{ max-width:320px !important; }
.cgv6-svg text{ fill:var(--ink); font:600 15px var(--body); paint-order:stroke; stroke:var(--paper-2); stroke-width:4px; stroke-linejoin:round; }
.cgv6-svg text.cgv6-mu{ fill:var(--graphite); } .cgv6-svg text.cgv6-tk{ fill:var(--cgk); font-weight:700; } .cgv6-svg text.cgv6-tr{ fill:var(--pen); font-weight:700; }
.cgv6-ax{ stroke:var(--graphite); stroke-width:1.5; fill:none; } .cgv6-axh{ stroke:var(--pen); stroke-width:3.2; fill:none; }
.cgv6-gh{ stroke:var(--graphite); stroke-width:1.5; stroke-dasharray:4 4; fill:none; stroke-linejoin:round; } .cgv6-alt{ stroke:var(--pen); stroke-width:1.9; stroke-dasharray:6 4; fill:none; stroke-linejoin:round; }
.cgv6-f0,.cgv6-f1,.cgv6-f2{ stroke:var(--cgk); stroke-width:2; stroke-linejoin:round; }
.cgv6-f0{ fill:color-mix(in srgb, var(--cgk) 42%, var(--paper)); } .cgv6-f1{ fill:color-mix(in srgb, var(--cgk) 24%, var(--paper)); } .cgv6-f2{ fill:color-mix(in srgb, var(--cgk) 9%, var(--paper)); }
.cgv6-pl{ fill:color-mix(in srgb, var(--cgk) 16%, transparent); stroke:var(--cgk); stroke-width:1.2; } .cgv6-ln{ stroke:var(--cgk); stroke-width:2.4; fill:none; stroke-linejoin:round; stroke-linecap:round; } .cgv6-li{ stroke:var(--graphite); stroke-width:1.2; stroke-dasharray:2 4; fill:none; }
.cgv6-ch{ display:grid; gap:5px; margin:0 0 8px; }
.cgv6-ch button{ min-width:0; font:600 .82rem/1.15 var(--body); min-height:32px; padding:2px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.cgv6-ch button[aria-pressed="true"]{ background:var(--cgs); border-color:transparent; color:#fff; } .cgv6-ch button:disabled{ opacity:.45; cursor:default; }
.cgv6-rg{ display:grid; gap:2px 12px; margin-top:6px; } .cgv6-rg label{ display:grid; grid-template-columns:1fr auto; font-size:.84rem; line-height:1.3; min-width:0; } .cgv6-rg b{ font:700 .84rem/1.3 var(--mono); }
.cgv6-rg input{ grid-column:1 / -1; width:100%; min-width:0; margin:0; min-height:28px; accent-color:var(--cgs); }
.cgv6-pr{ display:flex; justify-content:center; align-items:center; gap:4px; margin-top:7px; font:600 12px/1 var(--mono); }
.cgv6-m{ display:grid; border:solid var(--ink); border-width:0 1.6px; border-radius:5px; padding:1px 2px; } .cgv6-m > span{ min-width:28px; height:19px; padding:0 2px; display:grid; place-items:center; text-align:center; white-space:nowrap; color:var(--ink); border-radius:3px; }
.cgv6-m > span.z{ color:var(--graphite); } .cgv6-m > span.h{ background:color-mix(in srgb, var(--cgk) 20%, transparent); font-weight:800; } .cgv6-m.r{ border-color:var(--cgk); }
.cgv6-mix{ display:grid; gap:10px; align-items:center; margin-top:7px; } .cgv6-mix .cgv6-ch, .cgv6-mix .cgv6-rg{ margin:0; }
.cgv6-eq{ margin:7px 0 0; text-align:center; font:600 .8rem/1.45 var(--mono); } .cgv6-eq b{ color:var(--cgk); }
.cgv6-cl{ display:grid; grid-template-columns:1fr 1fr; gap:6px; margin-top:8px; } .cgv6-cl > div{ min-width:0; border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:5px 4px; text-align:center; font-size:.8rem; line-height:1.3; } .cgv6-cl b{ display:block; font:700 1rem/1.35 var(--mono); color:var(--pen); }
.cgv6-cn{ display:flex; flex-wrap:wrap; justify-content:center; gap:4px; margin:0 0 6px; min-height:25px; } .cgv6-cn span{ font:700 .78rem/1 var(--mono); padding:5px 6px; border-radius:6px; border:1.4px solid var(--line); color:var(--graphite); background:var(--paper); } .cgv6-cn span.on{ border-color:var(--cgk); color:var(--ink); } .cgv6-cn span.nw{ background:var(--cgs); border-color:transparent; color:#fff; }
`;
  if (!document.getElementById('cgv6-css')) { const s = document.createElement('style'); s.id = 'cgv6-css'; s.textContent = CSS; document.head.appendChild(s); }

  /* ── matrices: 4x4, rows first; the point is a column on the right ── */
  const cl = v => Math.round(v * 1e9) / 1e9 || 0, n2 = v => String(Math.round(v * 100) / 100 || 0), par = v => v < 0 ? `(${n2(v)})` : n2(v);
  const I = () => [[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 1, 0], [0, 0, 0, 1]];
  const mul = (A, B) => A.map(r => B[0].map((_, j) => cl(r.reduce((s, a, k) => s + a * B[k][j], 0))));
  const app = (M, v) => M.slice(0, 3).map(r => cl(r[0] * v[0] + r[1] * v[1] + r[2] * v[2] + r[3]));
  const put = es => { const M = I(); es.forEach(([i, j, v]) => { M[i][j] = cl(v); }); return M; };
  const Tr = (x, y, z) => put([[0, 3, x], [1, 3, y], [2, 3, z]]), Sc = (x, y, z) => put([[0, 0, x], [1, 1, y], [2, 2, z]]);
  // about axis k the pair (i, j) turns: z turns x,y ; x turns y,z ; y turns z,x (the cyclic order)
  const pair = k => [(k + 1) % 3, (k + 2) % 3];
  const Ro = (k, deg) => { const [i, j] = pair(k), c = Math.cos(deg * Math.PI / 180), s = Math.sin(deg * Math.PI / 180); return put([[i, i, c], [i, j, -s], [j, i, s], [j, j, c]]); };
  const Mi = k => put([[k, k, -1]]);                                          // reflection on the plane whose name misses the letter k
  const Sh = (k, a, b) => { const [i, j] = [0, 1, 2].filter(x => x !== k); return put([[i, k, a], [j, k, b]]); };
  const XYZ = ['x', 'y', 'z'], PL = ['y-z', 'z-x', 'x-y'], pt = v => `(${v.map(n2).join(', ')})`, B = s => `<bdi dir="ltr">${s}</bdi>`;

  /* ── drawing: right hand system, x to the right, y up, z toward the viewer (down left); a slanted (oblique) projection ── */
  const KX = .5, KY = .38, EYE = [KX, KY, 1], W = 300;
  const flat = (v, zs = 1) => [v[0] - KX * v[2] * zs, v[1] - KY * v[2] * zs];
  function view(fit, h, max = 40, zs = 1) {                                   // the scale and origin that keep every point of `fit` inside the frame
    const q = [[0, 0, 0], ...fit].map(v => flat(v, zs)), xs = q.map(a => a[0]), ys = q.map(a => a[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const u = Math.min(max, (W - 56) / (x1 - x0), (h - 40) / (y1 - y0)), ox = W / 2 - u * (x0 + x1) / 2, oy = h / 2 + u * (y0 + y1) / 2;
    const p = v => { const f = flat(v, zs); return [ox + u * f[0], oy - u * f[1]]; }; p.u = u; p.o = [ox, oy]; p.h = h; p.zs = zs; return p;
  }
  const D = (p, vs, close) => vs.map((v, i) => (i ? 'L' : 'M') + p(v).map(x => x.toFixed(1)).join(' ')).join('') + (close ? 'Z' : '');
  const Svg = ({ p, hot, h, label, children }) => html`<svg className="cgv6-svg" viewBox=${`0 0 ${W} ${h}`} role="img" aria-label=${label}>${children}<${Axes} p=${p} hot=${hot} names=${true} /></svg>`;
  function Axes({ p, hot = -1, names }) {
    const [ox, oy] = p.o, k = (() => { const room = p.zs > 0 ? Math.min((ox - 14) / KX, (p.h - oy - 10) / KY) : Math.min((W - ox - 20) / KX, (oy - 14) / KY); return Math.max(20, Math.min(p.zs > 0 ? 110 : 70, room)); })();
    const e = [[W - 14, oy], [ox, 12], [ox - KX * k * p.zs, oy + KY * k * p.zs]], lab = [[W - 7, oy - 7], [ox + 11, 15], p.zs > 0 ? [e[2][0] - 8, e[2][1] + 2] : [e[2][0] + 10, e[2][1] + 4]];
    return html`<g>${e.map((q, i) => { const dx = q[0] - ox, dy = q[1] - oy, l = Math.hypot(dx, dy) || 1, ux = dx / l, uy = dy / l; return names ? html`<text key=${i} x=${lab[i][0]} y=${lab[i][1]} textAnchor="middle" className=${hot === i ? 'cgv6-tr' : 'cgv6-mu'}>${XYZ[i]}</text>` : html`<path key=${i} className=${hot === i ? 'cgv6-axh' : 'cgv6-ax'} d=${`M${ox} ${oy}L${q[0]} ${q[1]}M${q[0] - 7 * ux + 4 * uy} ${q[1] - 7 * uy - 4 * ux}L${q[0]} ${q[1]}L${q[0] - 7 * ux - 4 * uy} ${q[1] - 7 * uy + 4 * ux}`} />`; })}</g>`;
  }
  // a box a..b moved by M: the faces that look at the viewer are filled, each pair of faces keeps its own shade, so a turn or a mirror can be seen
  const FACES = [0, 1, 2].flatMap(k => [0, 1].map(s => { const [i, j] = pair(k); return { k, c: [[0, 0], [1, 0], [1, 1], [0, 1]].map(([m, n]) => { const v = [0, 0, 0]; v[k] = s; v[i] = m; v[j] = n; return v; }) }; }));
  const sub = (a, b) => a.map((x, i) => x - b[i]), dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0), cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const corners = (a, b) => [0, 1, 2, 3, 4, 5, 6, 7].map(n => [0, 1, 2].map(i => (n >> i) & 1 ? b[i] : a[i]));
  function Solid({ p, a = [0, 0, 0], b, M = I(), ghost, alt }) {
    const at = v => app(M, v.map((t, i) => a[i] + t * (b[i] - a[i]))), mid = at([.5, .5, .5]);
    const fs = FACES.map(f => { const q = f.c.map(at), n = cross(sub(q[1], q[0]), sub(q[2], q[0])), c = q[0].map((_, i) => (q[0][i] + q[2][i]) / 2), out = dot(n, sub(c, mid)) < 0 ? n.map(x => -x) : n; return { k: f.k, q, see: dot(out, EYE) > 1e-9 }; });
    if (ghost || alt) return html`<g>${fs.map((f, i) => html`<path key=${i} className=${alt ? 'cgv6-alt' : 'cgv6-gh'} d=${D(p, f.q, true)} style=${{ opacity: f.see ? 1 : .35 }} />`)}</g>`;
    return html`<g>${fs.filter(f => f.see).map((f, i) => html`<path key=${i} className=${'cgv6-f' + (2 - f.k)} d=${D(p, f.q, true)} />`)}</g>`;
  }
  // a named point; its label stays inside the frame
  function Dot({ p, v, t, c = 'cgv6-tk', dy = -9, dx = 0 }) {
    const [x, y] = p(v), w = String(t || '').length * 7.6, X = Math.max(4 + w / 2, Math.min(W - 4 - w / 2, x + dx)), Y = Math.max(14, Math.min(p.h - 5, y + dy));
    return html`<g><circle cx=${x} cy=${y} r="4.6" fill=${c === 'cgv6-tr' ? 'var(--pen)' : c === 'cgv6-mu' ? 'var(--graphite)' : 'var(--cgk)'} stroke="var(--paper)" strokeWidth="1.4" />${t && html`<text x=${X} y=${Y} textAnchor="middle" className=${c}>${t}</text>`}</g>`;
  }

  /* ── small HTML pieces ── */
  const Mat = ({ M, hl, r }) => html`<div className=${'cgv6-m' + (r ? ' r' : '')} style=${{ gridTemplateColumns: `repeat(${M[0].length}, auto)` }}>${M.map((row, i) => row.map((v, j) => html`<span key=${i + '-' + j} className=${(hl && hl(i, j) ? 'h ' : '') + (v === 0 ? 'z' : '')}>${n2(v)}</span>`))}</div>`;
  const col = v => [...v, 1].map(x => [x]);
  const offI = (M => (i, j) => M[i][j] !== (i === j ? 1 : 0));                // the cells that differ from the identity
  const Prod = ({ M, v, hl }) => html`<div className="cgv6-pr"><${Mat} M=${M} hl=${hl || offI(M)} /><${Mat} M=${col(v)} /><span>=</span><${Mat} M=${col(app(M, v))} r=${true} /></div>`;
  const Chips = ({ items, on, pick, cols }) => html`<div className="cgv6-ch" style=${{ gridTemplateColumns: `repeat(${cols || items.length}, minmax(0,1fr))` }}>${items.map((s, j) => html`<button key=${j} type="button" aria-pressed=${String(on === j)} onClick=${() => pick(j)}>${s}</button>`)}</div>`;
  const Range = ({ cols, items }) => html`<div className="cgv6-rg" style=${{ gridTemplateColumns: `repeat(${cols || items.length}, minmax(0,1fr))` }}>${items.map(([t, v, set, min, max, step, unit = '']) => html`<label key=${t}><span>${t}</span><b>${n2(v)}${unit}</b><input type="range" min=${min} max=${max} step=${step} value=${v} aria-label=${t} onInput=${e => set(+e.target.value)} onChange=${() => {}} /></label>`)}</div>`;
  const Frame = ({ children, en, a, ar, bar }) => html`<figure className="fig"><div className="fig-stage"><div className="cgv6-w">${children}</div></div><${Cap} en=${en} ar=${a} showAr=${ar} />${bar}</figure>`;

  /* ── section 0: one box, five transformations ── */
  const KIND = ['Translate', 'Rotate', 'Scale', 'Reflect', 'Shear'], BX = [2, 1, 1];
  function Lab({ ar }) {
    const [k, setK] = useState(1), [ax, setAx] = useState(2), [deg, setDeg] = useState(60), [t, setT] = useState([1, .5, -1]), [s, setS] = useState([1.5, 2, 1]), [h, setH] = useState([1, .5]);
    const three = (v, set, min, max) => XYZ.map((c, i) => [(k === 0 ? 't' : 's') + c, v[i], x => set(v.map((y, j) => j === i ? x : y)), min, max, .5]);
    const M = [() => Tr(...t), () => Ro(ax, deg), () => Sc(...s), () => Mi(ax), () => Sh(ax, ...h)][k](), P = BX, Q = app(M, P), o = [0, 1, 2].filter(i => i !== ax);
    const fit = [[[-2, -1.5, 0], [4, 3, 0], [-2, -1.5, 3]], [[-2.6, -2, 0], [2.7, 2.6, 0]], [[4, 2, 0], [0, 0, 2]], [[-2.2, -1.2, 0], [2.2, 1.6, 0]], [[-1.5, -2, 0], [3.5, 3.2, 0], [0, -1, 2], [2, -2, 3]]][k];
    const cap = [
      [`<b>Translation.</b> Every corner gets the same ${pt(t)}. The three distances stand in the <b>last column</b>.`, `الـ <b>translation</b>: كل ركن بيتجمع عليه ${B(pt(t))}، والمسافات التلاتة في <b>آخر عمود</b>.`],
      [`<b>Rotation</b> about ${XYZ[ax]} by ${deg}°, in the ${PL[ax]} plane. ${XYZ[ax]} of every corner stays, so its row and column are those of the identity.`, `الـ <b>rotation</b> حوالين ${XYZ[ax]} بزاوية ${B(deg + '°')}، يعني في الـ ${PL[ax]} plane. قيمة ${XYZ[ax]} ثابتة في كل ركن، فالصف والعمود بتوعها زي الـ identity.`],
      ['<b>Scaling</b> about the origin. The factors stand on the <b>diagonal</b>. The corner at the origin is the only one that cannot move.', 'الـ <b>scaling</b> حوالين الـ origin: العوامل على <b>القطر</b>، والركن اللي على الـ origin هو الوحيد اللي مابيتحركش.'],
      [`<b>Reflection</b> on the ${PL[ax]} plane. The missing letter is ${XYZ[ax]}, so only ${XYZ[ax]} changes its sign.`, `الـ <b>reflection</b> على الـ ${PL[ax]} plane: الحرف الناقص هو ${XYZ[ax]}، فإشارته هو بس اللي بتتقلب.`],
      [`<b>Shear</b> with respect to the ${XYZ[ax]} axis. ${XYZ[ax]} stays; ${XYZ[o[0]]} and ${XYZ[o[1]]} take a share of it. The factors stand in <b>column ${XYZ[ax]}</b>.`, `الـ <b>shear</b> بالنسبة لمحور ${XYZ[ax]}: قيمة ${XYZ[ax]} ثابتة، و ${XYZ[o[0]]} و ${XYZ[o[1]]} بياخدوا منها، والعوامل في <b>عمود ${XYZ[ax]}</b>.`]][k];
    const p = view(fit, 150, 34), sl = k === 0 ? three(t, setT, -2, 2) : k === 2 ? three(s, setS, .5, 2) : k === 1 ? [['Angle', deg, setDeg, 0, 360, 15, '°']] : k === 4 ? o.map((c, i) => ['sh' + XYZ[c], h[i], x => setH(h.map((y, j) => j === i ? x : y)), -1, 1, .5]) : null;
    return html`<${Frame} ar=${ar} en=${cap[0]} a=${cap[1]}>
      <${Chips} items=${KIND} on=${k} pick=${setK} cols=${3} />
      <${Svg} p=${p} hot=${k === 1 || k === 4 ? ax : -1} h=${150} label=${KIND[k] + ': the box before (dashed) and after'}><${Axes} p=${p} hot=${k === 1 || k === 4 ? ax : -1} /><${Solid} p=${p} b=${BX} ghost=${true} /><${Solid} p=${p} b=${BX} M=${M} /><${Dot} p=${p} v=${P} c="cgv6-mu" /><${Dot} p=${p} v=${Q} t=${pt(Q)} c="cgv6-tr" /></${Svg}>
      <${Prod} M=${M} v=${P} />
      <div className="cgv6-mix" style=${{ gridTemplateColumns: k === 1 || k === 4 ? 'minmax(0,1fr) minmax(0,1.6fr)' : 'minmax(0,1fr)' }}>${k % 2 || k === 4 ? html`<${Chips} items=${k === 3 ? PL.map(x => x + ' plane') : XYZ} on=${ax} pick=${setAx} />` : null}${sl && html`<${Range} items=${sl} />`}</div>
    </${Frame}>`;
  }

  /* ── section 2: the missing letter, and the two hands ── */
  function Planes({ ar }) {
    const [k, setK] = useState(2), [hand, setHand] = useState(0), zs = hand ? -1 : 1, [i, j] = pair(k), e = (n, r) => [0, 1, 2].map(m => m === n ? r : 0), add = (a, b) => a.map((x, m) => x + b[m]);
    const p = view([[2.2, 0, 0], [0, 2.2, 0], [0, 0, 2.2], [2, 0, 2], [0, 2, 2], [-1, -.8, 0]], 160, 44, zs), arc = Array.from({ length: 19 }, (_, m) => { const a = m * 5 * Math.PI / 180; return add(e(i, 1.25 * Math.cos(a)), e(j, 1.25 * Math.sin(a))); }), [x1, y1] = p(arc[18]), [x0, y0] = p(arc[16]), l = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / l, uy = (y1 - y0) / l;
    return html`<${Frame} ar=${ar} en=${`The name <b>${PL[k]}</b> has no <b>${XYZ[k]}</b>. That missing letter is the answer in both questions. ${hand ? 'Left hand system: z points <b>into</b> the screen, away from you.' : 'Right hand system: z points <b>out of</b> the screen, toward you.'}`} a=${`الاسم ${B(PL[k])} مافيهوش <b>${XYZ[k]}</b>، والحرف الناقص ده هو الإجابة في السؤالين. ${hand ? 'هنا left hand: الـ z داخل <b>جوه</b> الشاشة بعيد عنك.' : 'هنا right hand: الـ z <b>طالع</b> من الشاشة ناحيتك.'}`}>
      <${Chips} items=${PL.map(x => x + ' plane')} on=${k} pick=${setK} /><${Chips} items=${['Right hand', 'Left hand']} on=${hand} pick=${setHand} />
      <${Svg} p=${p} hot=${k} h=${160} label=${`The ${PL[k]} plane with the ${XYZ[k]} axis marked`}><path className="cgv6-pl" d=${D(p, [[0, 0, 0], e(i, 2), add(e(i, 2), e(j, 2)), e(j, 2)], true)} /><${Axes} p=${p} hot=${k} />
        <path className="cgv6-ln" d=${D(p, arc) + `M${x1 - 8 * ux + 5 * uy} ${y1 - 8 * uy - 5 * ux}L${x1} ${y1}L${x1 - 8 * ux - 5 * uy} ${y1 - 8 * uy + 5 * ux}`} /></${Svg}>
      <div className="cgv6-cl"><div>Rotation in ${PL[k]} is about<b>${XYZ[k]} axis</b></div><div>Reflection on ${PL[k]} changes<b>${XYZ[k]} to -${XYZ[k]}</b></div></div>
    </${Frame}>`;
  }

  /* ── sections 4 and 5: the point (1, 2, 3) on its circle about x, y or z ── */
  const P0 = [1, 2, 3];
  function Turn({ ar }) {
    const [k, setK] = useState(2), [deg, setDeg] = useState(90), M = Ro(k, deg), Q = app(M, P0), [i, j] = pair(k), c = M[i][i], s = M[j][i], N = XYZ;
    const ring = Array.from({ length: 49 }, (_, m) => app(Ro(k, m * 7.5), P0)), ctr = [0, 1, 2].map(m => m === k ? P0[k] : 0), p = view([...ring, [2, 0, 0], [0, 2, 0], [0, 0, 2]], 142, 26);
    const rows = [`${N[i]}' = ${n2(P0[i])}·${par(c)} - ${n2(P0[j])}·${par(s)} = `, `${N[j]}' = ${n2(P0[i])}·${par(s)} + ${n2(P0[j])}·${par(c)} = `], vals = [Q[i], Q[j]];
    return html`<${Frame} ar=${ar} en=${`About <b>${N[k]}</b>, the pair that turns is ${N[i]} and ${N[j]}; ${N[k]} stays ${P0[k]}. cos ${deg}° = ${n2(c)}, sin ${deg}° = ${n2(s)}. The angle grows from the ${N[i]} axis toward the ${N[j]} axis.`} a=${`حوالين <b>${N[k]}</b> اللي بيلفوا هما ${N[i]} و ${N[j]}، و ${N[k]} ثابتة على ${P0[k]}. هنا ${B(`cos ${deg}° = ${n2(c)}`)} و ${B(`sin ${deg}° = ${n2(s)}`)}. والزاوية بتزيد من محور ${N[i]} ناحية محور ${N[j]}.`}>
      <${Chips} items=${N.map(x => 'about ' + x)} on=${k} pick=${setK} />
      <${Svg} p=${p} hot=${k} h=${142} label=${`The point (1, 2, 3) turned by ${deg} degrees about ${N[k]}`}><${Axes} p=${p} hot=${k} /><path className="cgv6-gh" d=${D(p, ring)} /><path className="cgv6-li" d=${D(p, [P0, ctr, Q])} /><path className="cgv6-ln" d=${D(p, Array.from({ length: 41 }, (_, m) => app(Ro(k, deg * m / 40), P0)))} /><${Dot} p=${p} v=${P0} t="(1, 2, 3)" c="cgv6-mu" /><${Dot} p=${p} v=${Q} t=${pt(Q)} c="cgv6-tr" dy=${17} /></${Svg}>
      <${Prod} M=${M} v=${P0} hl=${(a, b) => a !== k && b !== k && a < 3 && b < 3} />
      <p className="cgv6-eq">${rows.map((r, m) => html`<span key=${m}>${r}<b>${n2(vals[m])}</b>${m < 1 ? html`<br />` : null}</span>`)}</p>
      <${Range} items=${[['Angle', deg, setDeg, 0, 360, 15, '°']]} />
    </${Frame}>`;
  }

  /* ── section 6: scale by 2 about the fixed point (1, 2, 3) ── */
  function Fixed({ ar }) {
    const f = P0, top = [2, 3, 2], Ms = [Tr(-1, -2, -3), Sc(2, 2, 2), Tr(1, 2, 3)], cum = Ms.reduce((a, m) => a.concat([mul(m, a[a.length - 1])]), [I()]), wrong = Sc(2, 2, 2);
    const steps = [
      { en: 'A small box. Its corner F(1, 2, 3) must <b>stay fixed</b> while the box doubles.', ar: `صندوق صغير، وركنه ${B('F(1, 2, 3)')} لازم <b>يفضل ثابت</b> وإحنا بنكبره مرتين.` },
      { en: '(1) Translate by (-1, -2, -3): F is now <b>on the origin</b>.', ar: `الخطوة 1: انقل بـ ${B('(-1, -2, -3)')} فـ F بقت <b>على الـ origin</b>.` },
      { en: '(2) Scale by 2 about the origin. F is at the origin, so it does not move.', ar: 'الخطوة 2: كبر مرتين حوالين الـ origin. الـ F واقفة هناك فمابتتحركش.' },
      { en: `(3) Translate back. F is again ${pt(app(cum[3], f))}. The last column is (1 - 2) times F: <b>${pt(cum[3].slice(0, 3).map(r => r[3]))}</b>.`, ar: `الخطوة 3: ارجع مكانك، و F رجعت ${B(pt(app(cum[3], f)))}. آخر عمود هو F مضروبة في ${B('(1 - 2)')} يعني ${B(pt(cum[3].slice(0, 3).map(r => r[3])))}.` },
      { en: `Without the three steps (red): scaling about the <b>origin</b> also throws the box away. F lands on ${pt(app(wrong, f))}.`, ar: `من غير التلات خطوات (الأحمر): الـ scaling حوالين <b>الـ origin</b> بيبعد الصندوق كمان، و F بتروح ${B(pt(app(wrong, f)))}.` }];
    const [i, ctl] = useSteps(steps.length, 2800), M = cum[Math.min(i, 3)], fit = [...cum, wrong].flatMap(m => corners(f, top).map(v => app(m, v))), p = view(fit, 180, 26), nm = ['T(-F)', 'S(2)', 'T(F)'];
    return html`<${Frame} ar=${ar} en=${steps[i].en} a=${steps[i].ar} bar=${html`<${Bar} steps=${steps} i=${i} ctl=${ctl} />`}>
      <div className="cgv6-cn">${i === 0 ? html`<span>no matrix yet</span>` : nm.slice(0, Math.min(i, 3)).map((n, m) => html`<span key=${m} className=${m === i - 1 ? 'nw' : 'on'}>${n}</span>`).reverse()}</div>
      <${Svg} p=${p} h=${180} label="A box scaled by 2 about its corner F"><${Axes} p=${p} /><${Solid} p=${p} a=${f} b=${top} ghost=${true} /><${Solid} p=${p} a=${f} b=${top} M=${M} />${i === 4 && html`<${Solid} p=${p} a=${f} b=${top} M=${wrong} alt=${true} />`}<${Dot} p=${p} v=${app(M, f)} t="F" c="cgv6-tr" dy=${17} /></${Svg}>
      <${Prod} M=${i === 4 ? wrong : M} v=${f} />
    </${Frame}>`;
  }

  /* ── section 7: the triangle of the solved problem in six mirrors ── */
  const TRI = [[3, 4, 1], [6, 4, 2], [5, 6, 3]];
  function Mirror({ ar }) {
    const [c, setC] = useState(2), axis = c > 2, k = c % 3, M = axis ? Ro(k, 180) : Mi(k), Q = TRI.map(v => app(M, v)), [i, j] = pair(k), R = 4, e = (a, b) => { const v = [0, 0, 0]; v[i] = a; v[j] = b; return v; };
    const p = view([...TRI, ...Q, ...(axis ? [] : [e(R, R), e(R, 0), e(0, R)])], 160, 24);
    return html`<${Frame} ar=${ar} en=${axis ? `<b>About the ${XYZ[k]} axis</b> = a 180° rotation about ${XYZ[k]}: <b>two</b> signs change, ${XYZ[i]} and ${XYZ[j]}.` : `<b>On the ${PL[k]} plane</b>: <b>one</b> sign changes, the missing letter ${XYZ[k]}. Each point and its image are at the same distance from the mirror.`} a=${axis ? `الانعكاس <b>حوالين محور ${XYZ[k]}</b> هو لفة ${B('180°')} حواليه: <b>إشارتين</b> بيتقلبوا، ${XYZ[i]} و ${XYZ[j]}.` : `الانعكاس <b>على الـ ${PL[k]} plane</b>: <b>إشارة واحدة</b> بتتقلب، الحرف الناقص ${XYZ[k]}. والنقطة وصورتها على نفس البعد من المراية.`}>
      <${Chips} items=${[...PL.map(x => x + ' plane'), ...XYZ.map(x => x + ' axis')]} on=${c} pick=${setC} cols=${3} />
      <${Svg} p=${p} hot=${axis ? k : -1} h=${160} label="A triangle and its mirror image">${!axis && html`<path className="cgv6-pl" d=${D(p, [[0, 0, 0], e(R, 0), e(R, R), e(0, R)], true)} />`}<${Axes} p=${p} hot=${axis ? k : -1} />${TRI.map((v, m) => html`<path key=${m} className="cgv6-li" d=${D(p, [v, Q[m]])} />`)}<path className="cgv6-gh" d=${D(p, TRI, true)} /><path className="cgv6-ln" d=${D(p, Q, true)} />${TRI.map((v, m) => html`<${Dot} key=${m} p=${p} v=${v} t=${'ABC'[m]} c="cgv6-mu" />`)}${Q.map((v, m) => html`<${Dot} key=${'q' + m} p=${p} v=${v} t=${'ABC'[m] + "'"} c="cgv6-tr" dy=${17} />`)}</${Svg}>
      <${Prod} M=${M} v=${TRI[0]} />
      <p className="cgv6-eq">A'${pt(Q[0])}<br />B'${pt(Q[1])}  C'${pt(Q[2])}</p>
    </${Frame}>`;
  }

  /* ── section 8: the unit cube as layers that slide ── */
  function Layers({ ar }) {
    const [k, setK] = useState(2), [h, setH] = useState([1, 1]), M = Sh(k, ...h), o = [0, 1, 2].filter(i => i !== k), one = [1, 1, 1], Q = app(M, one), p = view([[2.1, 2.1, 0], [0, 0, 2], [-1, -1, 1]], 160, 48);
    const layer = t => [[0, 0], [1, 0], [1, 1], [0, 1]].map(([a, b]) => { const v = [0, 0, 0]; v[k] = t; v[o[0]] = a; v[o[1]] = b; return app(M, v); });
    return html`<${Frame} ar=${ar} en=${`The cube is cut in layers. The layer ${XYZ[k]} = 0 <b>stays</b>; the layer ${XYZ[k]} = 1 slides by (${n2(h[0])}, ${n2(h[1])}) in ${XYZ[o[0]]} and ${XYZ[o[1]]}; those between slide in proportion. ${XYZ[k]} never changes.`} a=${`المكعب متقطع طبقات. الطبقة اللي عند ${B(XYZ[k] + ' = 0')} <b>ثابتة</b>، واللي عند ${B(XYZ[k] + ' = 1')} اتزحلقت ${B(`(${n2(h[0])}, ${n2(h[1])})`)} في ${XYZ[o[0]]} و ${XYZ[o[1]]}، واللي في النص بالنسبة. وقيمة ${XYZ[k]} مابتتغيرش.`}>
      <${Chips} items=${XYZ.map(x => 'w.r.t. ' + x)} on=${k} pick=${setK} />
      <${Svg} p=${p} hot=${k} h=${160} label=${'A unit cube sheared with respect to ' + XYZ[k]}><${Axes} p=${p} hot=${k} /><${Solid} p=${p} b=${one} ghost=${true} />${[0, .25, .5, .75, 1].map(t => html`<path key=${t} className=${t === 0 ? 'cgv6-f0' : 'cgv6-pl'} d=${D(p, layer(t), true)} />`)}<${Dot} p=${p} v=${Q} t=${pt(Q)} c="cgv6-tr" /></${Svg}>
      <${Prod} M=${M} v=${one} />
      <${Range} items=${o.map((c, i) => ['sh' + XYZ[c], h[i], x => setH(h.map((y, j) => j === i ? x : y)), -1, 1, .25])} />
    </${Frame}>`;
  }

  /* ── sections 9 and 10: the two exam sequences, in both orders ── */
  function Two({ ar }) {
    const [q, setQ] = useState(0), [th, setTh] = useState(60), [be, setBe] = useState(90), A = Ro(2, th), S2 = q ? Ro(0, be) : Mi(0), right = mul(S2, A), swap = mul(A, S2), n1 = 'Rz(θ)', nb = q ? 'Rx(β)' : 'F';
    const same = right.every((r, i) => r.every((v, j) => Math.abs(v - swap[i][j]) < 1e-9)), P = BX;
    const steps = [
      { en: `The start: a box with the corner P${pt(P)}.`, ar: `البداية: صندوق وعليه الركن ${B('P' + pt(P))}.` },
      { en: `Step 1, <b>in the x-y plane = about z</b>, by ${th}°. The matrix stands next to the point.`, ar: `الخطوة 1: <b>في الـ x-y plane يعني حوالين z</b> بزاوية ${B(th + '°')}. والمصفوفة بتقف جنب النقطة.` },
      { en: q ? `Step 2, <b>in the y-z plane = about x</b>, by ${be}°. Its matrix is written on the <b>left</b> of the first.` : 'Step 2, <b>reflect on the y-z plane</b>: x changes its sign. Its matrix is written on the <b>left</b> of the first.', ar: q ? `الخطوة 2: <b>في الـ y-z plane يعني حوالين x</b> بزاوية ${B(be + '°')}. ومصفوفتها بتتكتب على <b>شمال</b> الأولى.` : 'الخطوة 2: <b>اعكس على الـ y-z plane</b> فالـ x إشارتها بتتقلب. ومصفوفتها بتتكتب على <b>شمال</b> الأولى.' },
      { en: `The usual mistake, the swapped order (red dashes): P goes to ${pt(app(swap, P))} and not to ${pt(app(right, P))}. ${same ? 'At these angles both orders happen to agree.' : 'The order matters.'}`, ar: `الغلطة المشهورة إنك تعكس الترتيب (الأحمر المتقطع): النقطة بتروح ${B(pt(app(swap, P)))} بدل ${B(pt(app(right, P)))}. ${same ? 'عند الزوايا دي بالصدفة الترتيبين بيتفقوا.' : 'يعني الترتيب بيفرق.'}` }];
    const [i, ctl] = useSteps(4, 3000), M = [I(), A, right, right][i], prev = [null, I(), A, null][i], p = view([[-2.5, -2.3, 0], [2.6, 2.5, 0]], 150, 30), nm = i === 3 ? [n1, nb] : i === 2 ? [nb, n1] : i === 1 ? [n1] : [];
    return html`<${Frame} ar=${ar} en=${steps[i].en} a=${steps[i].ar} bar=${html`<${Bar} steps=${steps} i=${i} ctl=${ctl} />`}>
      <${Chips} items=${['Rotate, then reflect', 'Rotate, then rotate']} on=${q} pick=${setQ} />
      <div className="cgv6-cn">${i === 3 && html`<span>wrong order:</span>`}${nm.map((n, m) => html`<span key=${m} className=${i < 3 && m === 0 ? 'nw' : 'on'}>${n}</span>`)}<span>P</span></div>
      <${Svg} p=${p} hot=${i === 1 ? 2 : i === 2 && q ? 0 : -1} h=${150} label="A box after each of the two steps"><${Axes} p=${p} hot=${i === 1 ? 2 : i === 2 && q ? 0 : -1} />${prev && html`<${Solid} p=${p} b=${BX} M=${prev} ghost=${true} />`}<${Solid} p=${p} b=${BX} M=${M} />${i === 3 && html`<${Solid} p=${p} b=${BX} M=${swap} alt=${true} />`}<${Dot} p=${p} v=${app(M, P)} t=${i === 3 ? 'right' : pt(app(M, P))} c="cgv6-tk" />${i === 3 && html`<${Dot} p=${p} v=${app(swap, P)} t="wrong" c="cgv6-tr" dy=${17} />`}</${Svg}>
      <${Prod} M=${i === 3 ? swap : M} v=${P} />
      <${Range} items=${q ? [['θ', th, setTh, 0, 180, 15, '°'], ['β', be, setBe, 0, 180, 15, '°']] : [['θ', th, setTh, 0, 180, 15, '°']]} />
    </${Frame}>`;
  }

  /* ── section 11: a composite, one matrix at a time; the solved example, then your own ── */
  const EX = [['S(2,1,1)', Sc(2, 1, 1), 'M1'], ['T(-1,-1,-1)', Tr(-1, -1, -1), 'M2'], ['Rx(45°)', Ro(0, 45), 'M3'], ['T(1,1,1)', Tr(1, 1, 1), 'M4']];
  const OWN = [['T(1,0,0)', Tr(1, 0, 0)], ['S(2,1,1)', Sc(2, 1, 1)], ['Rx(90)', Ro(0, 90)], ['Rz(90)', Ro(2, 90)], ['Fyz', Mi(0)], ['SHz(1,0)', Sh(2, 1, 0)]];
  function Solved({ ar }) {
    const start = [.5, 1, 1], cum = EX.reduce((a, m) => a.concat([mul(m[1], a[a.length - 1])]), [I()]);
    const steps = [
      { en: 'The solved example. Follow the point (0.5, 1, 1) of a unit box. Nothing is done yet: the matrix is the identity.', ar: `المسألة المحلولة. تابع النقطة ${B('(0.5, 1, 1)')} في الصندوق. لسه ماعملناش حاجة، فالمصفوفة هي الـ identity.` },
      { en: 'M1: scale by 2 in x about the origin. The followed point becomes (1, 1, 1).', ar: `المصفوفة M1: كبر مرتين في x حوالين الـ origin. النقطة بقت ${B('(1, 1, 1)')}.` },
      { en: 'M2: "keep (1, 1, 1) fixed", so bring that point to the origin.', ar: `المصفوفة M2: مكتوب ثبت ${B('(1, 1, 1)')}، يبقى وديها للـ origin.` },
      { en: 'M3: rotate by 45° about x. The point sits on the origin and does not move.', ar: `المصفوفة M3: لف ${B('45°')} حوالين x. النقطة على الـ origin فمابتتحركش.` },
      { en: `M4: go back. C = M4 M3 M2 M1, and (0.5, 1, 1) lands on <b>${pt(app(cum[4], start))}</b>.`, ar: `المصفوفة M4: ارجع. الناتج ${B('C = M4 M3 M2 M1')} والنقطة راحت ${B(pt(app(cum[4], start)))}.` }];
    const [i, ctl] = useSteps(5, 2800), one = [1, 1, 1], fit = cum.flatMap(m => corners([0, 0, 0], one).map(v => app(m, v))), p = view(fit, 165, 44);
    return { steps, i, ctl, body: html`<div><div className="cgv6-cn">${i === 0 ? html`<span>identity</span>` : EX.slice(0, i).map((m, n) => html`<span key=${n} className=${n === i - 1 ? 'nw' : 'on'}>${i > 2 ? m[2] : m[0]}</span>`).reverse()}</div>
      <${Svg} p=${p} hot=${i === 3 ? 0 : -1} h=${165} label="The unit box after each matrix of the solved example"><${Axes} p=${p} hot=${i === 3 ? 0 : -1} />${i > 0 && html`<${Solid} p=${p} b=${one} M=${cum[i - 1]} ghost=${true} />`}<${Solid} p=${p} b=${one} M=${cum[i]} /><${Dot} p=${p} v=${app(cum[i], start)} t=${pt(app(cum[i], start))} c="cgv6-tr" /></${Svg}>
      <${Prod} M=${cum[i]} v=${start} /></div>` };
  }
  function Comp({ ar }) {
    const [mode, setMode] = useState(0), [seq, setSeq] = useState([3, 0]), ex = Solved({ ar }), Ms = seq.map(n => OWN[n]), M = Ms.reduce((a, m) => mul(m[1], a), I()), before = Ms.slice(0, -1).reduce((a, m) => mul(m[1], a), I()), rev = Ms.reduce((a, m) => mul(a, m[1]), I());
    const p = view([...corners([0, 0, 0], BX).flatMap(v => [app(M, v), app(before, v), v])], 140, 34);
    const en = !seq.length ? 'Tap a matrix. Each new one is written on the <b>left</b> of the others.' : `P goes to <b>${pt(app(M, BX))}</b>.` + (seq.length > 1 ? ` In the opposite order it would go to ${pt(app(rev, BX))}.` : ' Tap another matrix: it goes to the left.');
    const a = !seq.length ? 'دوس على مصفوفة. كل واحدة جديدة بتتكتب على <b>شمال</b> اللي قبلها.' : `النقطة راحت ${B(pt(app(M, BX)))}.` + (seq.length > 1 ? ` ولو الترتيب معكوس كانت هتروح ${B(pt(app(rev, BX)))}.` : ' دوس على مصفوفة تانية وهتتحط على الشمال.');
    return html`<${Frame} ar=${ar} en=${mode ? en : ex.steps[ex.i].en} a=${mode ? a : ex.steps[ex.i].ar} bar=${mode ? null : html`<${Bar} steps=${ex.steps} i=${ex.i} ctl=${ex.ctl} />`}>
      <${Chips} items=${['Solved example', 'Build your own']} on=${mode} pick=${setMode} />
      ${!mode ? ex.body : html`<div><div className="cgv6-cn">${Ms.map((m, n) => html`<span key=${n} className=${n === seq.length - 1 ? 'nw' : 'on'}>${m[0]}</span>`).reverse()}<span>P</span></div>
      <${Svg} p=${p} h=${140} label="A box after your own sequence of matrices"><${Axes} p=${p} />${seq.length > 0 && html`<${Solid} p=${p} b=${BX} M=${before} ghost=${true} />`}<${Solid} p=${p} b=${BX} M=${M} /><${Dot} p=${p} v=${app(M, BX)} t=${pt(app(M, BX))} c="cgv6-tr" /></${Svg}>
      <${Prod} M=${M} v=${BX} />
      <div className="cgv6-ch" style=${{ gridTemplateColumns: 'repeat(4, minmax(0,1fr))', margin: '8px 0 0' }}>${OWN.map((m, n) => html`<button key=${n} type="button" disabled=${seq.length > 3} onClick=${() => setSeq(seq.concat(n))}>${m[0]}</button>`)}<button type="button" disabled=${!seq.length} onClick=${() => setSeq(seq.slice(0, -1))}>Undo</button><button type="button" disabled=${!seq.length} onClick=${() => setSeq([])}>Clear</button></div></div>`}
    </${Frame}>`;
  }

  /* ── section 12: a rotation about any axis, seven matrices. Our axis goes through (1, 0, 0) with direction (2, 2, 1) ── */
  function Any({ ar }) {
    const A = [1, 0, 0], d = [2, 2, 1], deg = 90, al = Math.atan2(d[1], d[2]) * 180 / Math.PI, d1 = app(Ro(0, al), d), ph = -Math.atan2(d1[0], d1[2]) * 180 / Math.PI;
    const Ms = [['T', Tr(-1, 0, 0)], ['Rx', Ro(0, al)], ['Ry', Ro(1, ph)], ['Rz(θ)', Ro(2, deg)], ['Ry⁻¹', Ro(1, -ph)], ['Rx⁻¹', Ro(0, -al)], ['T⁻¹', Tr(1, 0, 0)]], cum = Ms.reduce((a, m) => a.concat([mul(m[1], a[a.length - 1])]), [I()]);
    const steps = [
      { en: 'Goal: turn the box by 90° about the <b>red axis</b> (our numbers: through (1, 0, 0), direction (2, 2, 1)).', ar: `الهدف: نلف الصندوق ${B('90°')} حوالين <b>المحور الأحمر</b>. الأرقام من عندنا: بيعدي على ${B('(1, 0, 0)')} واتجاهه ${B('(2, 2, 1)')}.` },
      { en: '(1) Translate: the axis passes through the <b>origin</b>.', ar: 'الخطوة 1: انقل لحد ما المحور يعدي على <b>الـ origin</b>.' },
      { en: `(2) Rotate about x by ${n2(al)}°: the axis falls into the <b>xz plane</b>.`, ar: `الخطوة 2: لف حوالين x بزاوية ${B(n2(al) + '°')} فالمحور ييجي في الـ <b>xz plane</b>.` },
      { en: `(2) Still step 2: rotate about y by ${n2(ph)}°. Now the axis lies <b>on z</b>.`, ar: `لسه الخطوة 2: لف حوالين y بزاوية ${B(n2(ph) + '°')}. دلوقتي المحور <b>منطبق على z</b>.` },
      { en: '(3) The rotation we wanted, by 90°, is now a plain rotation about z.', ar: `الخطوة 3: اللفة المطلوبة ${B('90°')} بقت لفة عادية حوالين z.` },
      { en: '(4) Undo the y rotation,', ar: 'الخطوة 4: ارجع في لفة y،' },
      { en: '(4) then the x rotation: the axis has its original <b>orientation</b>.', ar: 'الخطوة 4: وبعدها ارجع في لفة x، والمحور رجع <b>لاتجاهه</b>.' },
      { en: '(5) Translate back: the axis is at its original <b>position</b>, and only the box has turned.', ar: 'الخطوة 5: ارجع بالنقل، والمحور رجع <b>مكانه</b>، والصندوق بس هو اللي لف.' }];
    const [i, ctl] = useSteps(8, 2600), M = cum[i], b = [2, 1, 1], line = [-.5, 1].map(t => A.map((a, m) => a + t * d[m])), fit = cum.flatMap(m => [...corners([0, 0, 0], b), ...line].map(v => app(m, v))), p = view(fit, 190, 34);
    return html`<${Frame} ar=${ar} en=${steps[i].en} a=${steps[i].ar} bar=${html`<${Bar} steps=${steps} i=${i} ctl=${ctl} />`}>
      <div className="cgv6-cn">${i === 0 ? html`<span>start</span>` : Ms.slice(0, i).map((m, n) => html`<span key=${n} className=${n === i - 1 ? 'nw' : 'on'}>${m[0]}</span>`).reverse()}</div>
      <${Svg} p=${p} h=${190} label="A box and a slanted axis, moved by seven matrices"><${Axes} p=${p} />${i > 0 && html`<${Solid} p=${p} b=${b} M=${i === 7 ? I() : cum[i - 1]} ghost=${true} />`}<${Solid} p=${p} b=${b} M=${M} /><path className="cgv6-axh" d=${D(p, line.map(v => app(M, v)))} /></${Svg}>
      <div className="cgv6-pr"><${Mat} M=${M} hl=${offI(M)} /></div>
    </${Frame}>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'cg-6-box': Lab, 'cg-6-planes': Planes, 'cg-6-turn': Turn, 'cg-6-fixed': Fixed, 'cg-6-mirror': Mirror, 'cg-6-layers': Layers, 'cg-6-two': Two, 'cg-6-composite': Comp, 'cg-6-anyaxis': Any });
})();

/* ── part L7 ── */
// Computer Graphics visuals, Lecture 7 (2D viewing and clipping): the point that travels world -> NDC -> screen, the point test, the 4-bit region code by the sign function,
// the Cohen-Sutherland explorer (exam line, Sheet 5 lines, the slide's four lines, your own line), the four Sutherland-Hodgeman cases, the slide's p0..p7 vertex by vertex, a polygon clipped edge by edge.
// Every code, intersection and vertex list is computed here from the coordinates; nothing is typed in as an answer.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar, pop } = window.FIGKIT;
  const CSS = `
.cgv7-w{ --cgk:var(--fig-k, var(--k-cg, var(--k-hci))); --cgs:var(--fig-s, var(--s-cg, var(--s-hci))); max-width:440px; margin:0 auto; color:var(--ink); }
.cgv7-svg{ display:block; width:100%; height:auto; max-width:440px !important; margin:0 auto; }
.cgv7-svg text{ fill:var(--ink); font:600 15px var(--body); }
.cgv7-svg text.cgv7-mu{ fill:var(--graphite); font-weight:500; font-size:14.5px; } .cgv7-svg text.cgv7-tk{ fill:var(--cgk); font-weight:700; } .cgv7-svg text.cgv7-tr{ fill:var(--pen); font-weight:700; }
.cgv7-svg text.cgv7-hl{ paint-order:stroke; stroke:var(--paper-2); stroke-width:4px; stroke-linejoin:round; }
.cgv7-svg text.cgv7-cd{ font:600 15px var(--mono); fill:var(--graphite); } .cgv7-svg text.cgv7-cd.cgv7-on{ fill:var(--cgk); font-weight:800; }
.cgv7-win{ fill:var(--paper); stroke:var(--cgk); stroke-width:2.4; } .cgv7-ext{ stroke:var(--graphite); stroke-width:1.1; stroke-dasharray:4 4; fill:none; opacity:.75; }
.cgv7-hot{ stroke:var(--pen); stroke-width:4; fill:none; } .cgv7-old{ stroke:var(--graphite); stroke-width:1.8; stroke-dasharray:3 4; fill:none; } .cgv7-seg{ stroke:var(--ink); stroke-width:3; fill:none; stroke-linecap:round; }
.cgv7-ok{ stroke:var(--ok); stroke-width:4.2; fill:none; stroke-linecap:round; } .cgv7-no{ stroke:var(--pen); stroke-width:3; fill:none; opacity:.55; }
.cgv7-reg{ fill:color-mix(in srgb, var(--cgk) 16%, transparent); } .cgv7-bad{ fill:color-mix(in srgb, var(--pen) 13%, transparent); }
.cgv7-pf{ fill:color-mix(in srgb, var(--ok) 20%, transparent); stroke:var(--ok); stroke-width:3; stroke-linejoin:round; } .cgv7-po{ fill:none; stroke:var(--graphite); stroke-width:1.8; stroke-dasharray:4 4; stroke-linejoin:round; }
.cgv7-ch{ display:grid; gap:5px; margin:0 0 8px; }
.cgv7-ch button{ min-width:0; font:600 .82rem/1.15 var(--body); min-height:34px; padding:3px 2px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.cgv7-ch button[aria-pressed="true"]{ background:var(--cgs); border-color:transparent; color:#fff; }
.cgv7-cl{ display:grid; gap:5px; margin-top:8px; } .cgv7-cl > div{ min-width:0; border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:4px 2px; text-align:center; font-size:.78rem; line-height:1.3; }
.cgv7-cl b{ display:block; font:700 .95rem/1.3 var(--mono); } .cgv7-cl > div.cgv7-g{ border-color:var(--ok); box-shadow:0 0 0 1px var(--ok); } .cgv7-cl > div.cgv7-r{ border-color:var(--pen); box-shadow:0 0 0 1px var(--pen); }
.cgv7-f{ margin:7px 0 0; min-height:2.7em; font:600 .82rem/1.35 var(--mono); text-align:center; color:var(--ink); }
.cgv7-rg{ display:grid; grid-template-columns:1fr 1fr; gap:2px 14px; margin-top:6px; } .cgv7-rg label{ display:grid; grid-template-columns:1fr auto; font-size:.86rem; line-height:1.3; min-width:0; }
.cgv7-rg input{ grid-column:1 / -1; width:100%; min-width:0; margin:0; min-height:28px; accent-color:var(--cgs); }
.cgv7-tb{ padding:12px 14px 0; }
.cgv7-ls{ margin:7px 0 0; min-height:2.7em; font:600 .8rem/1.4 var(--mono); text-align:center; overflow-wrap:anywhere; }
.cgv7-ls i{ font-style:normal; color:var(--ok); }
`;
  if (!document.getElementById('cgv7-css')) { const s = document.createElement('style'); s.id = 'cgv7-css'; s.textContent = CSS; document.head.appendChild(s); }

  /* ── numbers and geometry ── */
  const cl = v => Math.round(v * 1e9) / 1e9 || 0, n2 = v => String(Math.round(v * 100) / 100 || 0), par = v => v < 0 ? `(${n2(v)})` : n2(v);
  const pt = p => `(${n2(p[0])}, ${n2(p[1])})`, B = s => `<bdi dir="ltr">${s}</bdi>`;
  // window W = [xmin, ymin, xmax, ymax]; the code in the order T B R L, by the sign function: a negative difference gives 1
  const diffs = (W, [x, y]) => [cl(W[3] - y), cl(y - W[1]), cl(W[2] - x), cl(x - W[0])];
  const code = (W, p) => diffs(W, p).map(d => d < 0 ? 1 : 0);
  const or = (a, b) => a.map((x, i) => x | b[i]), and = (a, b) => a.map((x, i) => x & b[i]), any = c => c.some(x => x);
  const EN = ['top', 'bottom', 'right', 'left'], AR = ['اللي فوق', 'اللي تحت', 'اليمين', 'الشمال'], EV = (W, e) => [W[3], W[1], W[2], W[0]][e];
  const hit = (W, a, b, e) => { const v = EV(W, e); return e < 2 ? [cl(a[0] + (b[0] - a[0]) * (v - a[1]) / (b[1] - a[1])), v] : [v, cl(a[1] + (b[1] - a[1]) * (v - a[0]) / (b[0] - a[0]))]; };

  /* a piece of the plane with equal scales on both axes */
  const plane = ([x0, y0, x1, y1], [l, t, w, h]) => { const k = Math.min(w / (x1 - x0), h / (y1 - y0)), ox = l + (w - k * (x1 - x0)) / 2, oy = t + (h + k * (y1 - y0)) / 2;
    return { k, X: x => ox + (x - x0) * k, Y: y => oy - (y - y0) * k, l, t, r: l + w, b: t + h }; };
  const Win = ({ g, W, hot, lab = true }) => { const { X, Y } = g, [a, b, c, d] = W;
    return html`<g><rect x=${X(a)} y=${Y(d)} width=${X(c) - X(a)} height=${Y(b) - Y(d)} className="cgv7-win" />
      <path d=${`M${X(a)} ${g.t}V${g.b}M${X(c)} ${g.t}V${g.b}M${g.l} ${Y(b)}H${g.r}M${g.l} ${Y(d)}H${g.r}`} className="cgv7-ext" />
      ${hot != null && html`<path d=${hot === 0 ? `M${g.l} ${Y(d)}H${g.r}` : hot === 1 ? `M${g.l} ${Y(b)}H${g.r}` : hot === 2 ? `M${X(c)} ${g.t}V${g.b}` : `M${X(a)} ${g.t}V${g.b}`} className="cgv7-hot" />`}
      ${lab && html`<g><text x=${X(a)} y=${g.b + 15} textAnchor="middle" className="cgv7-mu">${n2(a)}</text><text x=${X(c)} y=${g.b + 15} textAnchor="middle" className="cgv7-mu">${n2(c)}</text><text x=${g.r + 5} y=${Y(b) + 5} className="cgv7-mu">${n2(b)}</text><text x=${g.r + 5} y=${Y(d) + 5} className="cgv7-mu">${n2(d)}</text></g>`}</g>`; };
  const Dot = ({ x, y, c = 'var(--ink)', open, r = 5.5 }) => html`<circle cx=${x} cy=${y} r=${r} fill=${open ? 'var(--paper-2)' : c} stroke=${open ? c : 'var(--paper-2)'} strokeWidth="2" />`;
  const Svg = ({ h, label, children }) => html`<svg className="cgv7-svg" viewBox=${`0 0 300 ${h}`} role="img" aria-label=${label}>${children}</svg>`;
  const Chips = ({ items, on, pick, cols }) => html`<div className="cgv7-ch" style=${{ gridTemplateColumns: `repeat(${cols || items.length}, minmax(0,1fr))` }}>${items.map((s, j) => html`<button key=${j} aria-pressed=${String(on === j)} onClick=${() => pick(j)}>${s}</button>`)}</div>`;
  const Cells = ({ items }) => html`<div className="cgv7-cl" style=${{ gridTemplateColumns: `repeat(${items.length}, minmax(0,1fr))` }}>${items.map((c, j) => html`<div key=${j} className=${c[2] ? 'cgv7-' + c[2] : ''}>${c[0]}<b>${c[1]}</b></div>`)}</div>`;
  const Slide = ({ label, min, max, step = 1, v, set }) => html`<label><span>${label}</span><b>${n2(v)}</b><input type="range" min=${min} max=${max} step=${step} value=${v} onInput=${e => set(cl(+e.target.value))} onChange=${() => {}} aria-label=${label} /></label>`;

  /* ── section 3: the book's example, from the world to NDC to the screen ── */
  const MW = [2, 3, 4, 5], MV = [20, 20, 50, 25];
  function MapPt({ ar }) {
    const [x, setX] = useState(2.5), [y, setY] = useState(3.5), sx = 2 / (MW[2] - MW[0]), sy = 2 / (MW[3] - MW[1]), dx = -(MW[2] + MW[0]) / (MW[2] - MW[0]), dy = -(MW[3] + MW[1]) / (MW[3] - MW[1]);
    const nx = cl(sx * x + dx), ny = cl(sy * y + dy), w = MV[2] - MV[0], h = MV[3] - MV[1], px = cl(w / 2 * nx + w / 2 + MV[0]), py = cl(h / 2 * ny + h / 2 + MV[1]);
    const a = plane(MW, [8, 26, 76, 76]), b = plane([-1, -1, 1, 1], [110, 26, 76, 76]), s = plane([10, 0, 60, 48], [212, 26, 80, 76]);
    const box = (g, R) => html`<rect x=${g.X(R[0])} y=${g.Y(R[3])} width=${g.X(R[2]) - g.X(R[0])} height=${g.Y(R[1]) - g.Y(R[3])} className="cgv7-win" />`;
    return html`<figure className="fig"><div className="fig-stage"><div className="cgv7-w" dir="ltr">
      <${Svg} h=${124} label="The point in the world window, in NDC and on the screen"><text x="46" y="16" textAnchor="middle" className="cgv7-tk">World</text><text x="148" y="16" textAnchor="middle" className="cgv7-tk">NDC</text><text x="252" y="16" textAnchor="middle" className="cgv7-tk">Screen</text>
        <rect x="212" y="26" width="80" height="76" rx="4" fill="none" stroke="var(--graphite)" strokeWidth="1.6" />
        ${box(a, MW)}${box(b, [-1, -1, 1, 1])}${box(s, MV)}<path d="M148 26V102M110 64H186" className="cgv7-ext" /><path d="M90 64H103M98 59l6 5l-6 5M192 64H205M200 59l6 5l-6 5" stroke="var(--ink)" strokeWidth="2" fill="none" />
        <${Dot} x=${a.X(x)} y=${a.Y(y)} c="var(--pen)" /><${Dot} x=${b.X(nx)} y=${b.Y(ny)} c="var(--pen)" /><${Dot} x=${s.X(px)} y=${s.Y(py)} c="var(--pen)" r=${4.5} />
        <text x="46" y="120" textAnchor="middle" className="cgv7-mu">2..4, 3..5</text><text x="148" y="120" textAnchor="middle" className="cgv7-mu">-1..1</text><text x="248" y="120" textAnchor="middle" className="cgv7-mu">20..50, 20..25</text></${Svg}>
      <${Cells} items=${[['world', pt([x, y])], ['NDC', pt([nx, ny])], ['screen', pt([px, py])]]} />
      <p className="cgv7-f">x: ${n2(sx)}(${n2(x)}) - ${n2(-dx)} = ${n2(nx)}<br/>${n2(w / 2)}(${n2(nx)}) + ${n2(w / 2 + MV[0])} = ${n2(px)}</p>
      <div className="cgv7-rg"><${Slide} label="WX" min=${2} max=${4} step=${.1} v=${x} set=${setX} /><${Slide} label="WY" min=${3} max=${5} step=${.1} v=${y} set=${setY} /></div></div></div>
      <${Cap} en="The book's example starts at (2.5, 3.5). Move it: the dot keeps the <b>same relative place</b> in all three boxes. Only the units and the shape of the box change." ar=${'مثال الكتاب بيبدأ من ' + B('(2.5, 3.5)') + '. حرّك النقطة: مكانها <b>بالنسبة للمستطيل</b> ثابت في التلاتة، واللي بيتغير الوحدات وشكل المستطيل.'} showAr=${ar} /></figure>`;
  }

  /* ── section 4: point clipping, the four inequalities ── */
  function PointTest({ ar }) {
    const W = [0, 0, 5, 3], [x, setX] = useState(4), [y, setY] = useState(5), g = plane([-2, -1, 7, 5.4], [14, 6, 258, 132]);
    const t = [['xmin ≤ x', W[0] <= x, `0 ≤ ${n2(x)}`], ['x ≤ xmax', x <= W[2], `${n2(x)} ≤ 5`], ['ymin ≤ y', W[1] <= y, `0 ≤ ${n2(y)}`], ['y ≤ ymax', y <= W[3], `${n2(y)} ≤ 3`]], bad = t.filter(q => !q[1]).length, edge = !bad && diffs(W, [x, y]).some(d => d === 0);
    return html`<figure className="fig"><div className="fig-stage"><div className="cgv7-w" dir="ltr">
      <${Svg} h=${158} label=${`The point ${pt([x, y])} and the window from (0, 0) to (5, 3)`}><${Win} g=${g} W=${W} /><${Dot} x=${g.X(x)} y=${g.Y(y)} c=${bad ? 'var(--pen)' : 'var(--ok)'} open=${!!bad} r=${7} /></${Svg}>
      <${Cells} items=${t.map(q => [q[0], (q[1] ? '✓' : '✗'), q[1] ? 'g' : 'r'])} />
      <div className="cgv7-rg"><${Slide} label="x" min=${-2} max=${7} v=${x} set=${setX} /><${Slide} label="y" min=${-1} max=${5} v=${y} set=${setY} /></div></div></div>
      <${Cap} en=${bad ? `${pt([x, y])}: ${bad === 1 ? 'one inequality fails' : bad + ' inequalities fail'} (${t.filter(q => !q[1]).map(q => q[2]).join(', ')} is false). One is enough: the point is <b>clipped</b>.` : `${pt([x, y])}: all 4 hold${edge ? ' (it is <b>on the border</b>, and ≤ allows that)' : ''}. The point is <b>saved for display</b>.`}
        ar=${bad ? `النقطة ${B(pt([x, y]))}: ${bad === 1 ? 'فيه متباينة واحدة غلط' : 'فيه متباينتين غلط'}. وواحدة بس كفاية: النقطة <b>بتتشال</b>.` : `النقطة ${B(pt([x, y]))}: الأربعة متحققين${edge ? ' (وهي <b>على الحد</b>، والمتباينة فيها يساوي)' : ''}. النقطة <b>بتتعرض</b>.`} showAr=${ar} /></figure>`;
  }

  /* ── section 6: the region code, bit by bit with the sign function (window of Sheet 5, question 2) ── */
  function Codes({ ar }) {
    const W = [2, 2, 5, 4], [x, setX] = useState(1), [y, setY] = useState(1), g = plane([-1.6, -.2, 8.6, 6.2], [2, 4, 270, 150]), c = code(W, [x, y]), d = diffs(W, [x, y]), s = c.join('');
    const cx = [(g.l + g.X(2)) / 2, (g.X(2) + g.X(5)) / 2, (g.X(5) + g.r) / 2], cy = [(g.t + g.Y(4)) / 2, (g.Y(4) + g.Y(2)) / 2, (g.Y(2) + g.b) / 2], ex = [g.l, g.X(2), g.X(5), g.r], ey = [g.t, g.Y(4), g.Y(2), g.b];
    const reg = [0, 1, 2].flatMap(r => [0, 1, 2].map(q => [q, r, [r === 0 ? 1 : 0, r === 2 ? 1 : 0, q === 2 ? 1 : 0, q === 0 ? 1 : 0].join('')]));
    const on = EN.filter((_, i) => c[i]), onA = ['فوق', 'تحت', 'على اليمين', 'على الشمال'].filter((_, i) => c[i]);
    return html`<figure className="fig"><div className="fig-stage"><div className="cgv7-w" dir="ltr">
      <${Svg} h=${174} label=${`The nine regions; the point ${pt([x, y])} has the code ${s}`}><${Win} g=${g} W=${W} />
        ${reg.map(([q, r, k]) => html`<g key=${k}>${k === s && html`<rect x=${ex[q]} y=${ey[r]} width=${ex[q + 1] - ex[q]} height=${ey[r + 1] - ey[r]} className="cgv7-reg" />`}<text x=${cx[q]} y=${cy[r] - (r === 1 ? 6 : 4)} textAnchor="middle" className=${'cgv7-cd cgv7-hl' + (k === s ? ' cgv7-on' : '')}>${k}</text></g>`)}
        <${Dot} x=${g.X(x)} y=${g.Y(y)} c="var(--pen)" r=${6.5} /></${Svg}>
      <${Cells} items=${[['T: 4 - y', d[0]], ['B: y - 2', d[1]], ['R: 5 - x', d[2]], ['L: x - 2', d[3]]].map(([a, v], i) => [a, html`${n2(v)} → ${c[i]}`, c[i] ? 'r' : ''])} />
      <div className="cgv7-rg"><${Slide} label="x" min=${0} max=${7} v=${x} set=${setX} /><${Slide} label="y" min=${0} max=${6} v=${y} set=${setY} /></div></div></div>
      <${Cap} en=${`${pt([x, y])} has the code <b>${s}</b>: ` + (any(c) ? `outside, ${on.join(' and ')}. A <b>negative</b> difference gives 1.` : `inside${d.includes(0) ? ' (on the border: 0 still gives bit 0)' : ''}. No negative difference, so no 1.`) + (x === 1 && y === 1 ? ' (Point A of Sheet 5.)' : x === 3 && y === 5 ? ' (Point B of Sheet 5.)' : '')}
        ar=${`النقطة ${B(pt([x, y]))} كودها <b>${B(s)}</b>: ` + (any(c) ? `بره الـ window، ${onA.join(' و')}. الفرق <b>السالب</b> بيدي 1.` : `جوه الـ window${d.includes(0) ? ' (على الحد، والصفر بيدي 0)' : ''}. مفيش فرق سالب فمفيش 1.`)} showAr=${ar} /></figure>`;
  }

  /* ── section 7: Cohen-Sutherland, computed. trace() returns every state of the algorithm in order ── */
  const trace = (W, P, Q) => { let p = [P, Q]; const out = []; const m = Q[0] === P[0] ? null : (Q[1] - P[1]) / (Q[0] - P[0]); let k = 0;
    const st = o => { const c = p.map(z => code(W, z)); out.push(Object.assign({ p: p.slice(), c, or: or(...c), and: and(...c), m }, o)); return out[out.length - 1]; };
    st({ t: 'codes' });
    while (k++ < 9) { const s = st({ t: 'test' }); if (!any(s.or)) { s.v = 'accept'; break; } if (any(s.and)) { s.v = 'reject'; break; } s.v = 'clip';
      const w = any(s.c[0]) ? 0 : 1, e = s.c[w].indexOf(1), from = p[w], to = hit(W, from, p[1 - w], e); p = p.slice(); p[w] = to; st({ t: 'clip', w, e, from, to }); }
    return out; };
  const LINES = [
    { n: 'Exam', W: [0, 0, 5, 3], a: [-1, 0], b: [4, 5], l: ['P1', 'P2'], en: 'the line of all four finals', ar: 'خط الأربع فاينالات' },
    { n: 'Sheet Q2', W: [2, 2, 5, 4], a: [1, 1], b: [3, 5], l: ['A', 'B'], en: 'Sheet 5, question 2', ar: 'شيت 5 سؤال 2' },
    { n: 'Sheet Q3', W: [3, 3, 6, 5], a: [4, 1], b: [8, 6], l: ['E', 'I'], en: 'Sheet 5, question 3 c', ar: 'شيت 5 سؤال 3 ج' },
    { n: 'My line', W: [0, 0, 5, 3], l: ['P1', 'P2'], own: true, en: 'your own line', ar: 'الخط بتاعك' },
    { n: 'ab', W: [-3, 1, 2, 6], a: [-4, 2], b: [-1, 7], l: ['a', 'b'], en: 'line ab of the slide', ar: 'الخط ab من الـ slide' },
    { n: 'ed', W: [-3, 1, 2, 6], a: [-1, 5], b: [3, 8], l: ['e', 'd'], en: 'line ed of the slide', ar: 'الخط ed من الـ slide' },
    { n: 'ef', W: [-3, 1, 2, 6], a: [-2, 3], b: [1, 2], l: ['e', 'f'], en: 'line ef of the slide', ar: 'الخط ef من الـ slide' },
    { n: 'hj', W: [-3, 1, 2, 6], a: [-4, 7], b: [-2, 10], l: ['h', 'j'], en: 'line hj of the slide', ar: 'الخط hj من الـ slide' }];
  const say = (s, L) => { const cs = c => c.join(''), [p, q] = L.l;
    if (s.t === 'codes') return { en: `<b>Codes</b> (${L.en}): ${p} = <b>${cs(s.c[0])}</b>, ${q} = <b>${cs(s.c[1])}</b>. Order T B R L.`, ar: `<b>الأكواد</b> (${L.ar}): ${B(p + ' = ' + cs(s.c[0]))} و ${B(q + ' = ' + cs(s.c[1]))} بترتيب T B R L.` };
    if (s.t === 'clip') return { en: `<b>Clip ${L.l[s.w]}</b>: its first 1 from the left is <b>${'TBRL'[s.e]}</b>, the ${EN[s.e]} edge. ${pt(s.from)} becomes <b>${pt(s.to)}</b>. New code ${cs(s.c[s.w])}${any(s.c[s.w]) ? ': <b>still outside</b>' : ''}.`, ar: `<b>نقص ${L.l[s.w]}</b>: أول 1 من الشمال هو <b>${'TBRL'[s.e]}</b> يعني الحد ${AR[s.e]}. النقطة بقت <b>${B(pt(s.to))}</b> وكودها ${B(cs(s.c[s.w]))}${any(s.c[s.w]) ? '، يعني <b>لسه بره</b>' : ''}.` };
    if (s.v === 'accept') return { en: `<b>Test:</b> OR = 0000. <b>Accept.</b> The visible part is from <b>${pt(s.p[0])}</b> to <b>${pt(s.p[1])}</b>.`, ar: `<b>الاختبار:</b> الـ OR أصفار، <b>نقبل</b>. الجزء الظاهر من <b>${B(pt(s.p[0]))}</b> لـ <b>${B(pt(s.p[1]))}</b>.` };
    if (s.v === 'reject') return { en: `<b>Test:</b> AND = ${cs(s.and)}, not 0000: both ends are outside the ${EN[s.and.indexOf(1)]} edge. <b>Reject:</b> nothing is visible.`, ar: `<b>الاختبار:</b> الـ AND طلع ${B(cs(s.and))} مش أصفار: الطرفين بره الحد ${AR[s.and.indexOf(1)]}. <b>نرفض</b> ومفيش جزء ظاهر.` };
    return { en: `<b>Test:</b> OR = ${cs(s.or)}, not 0000: no accept. AND = 0000: no reject. <b>So clip.</b>`, ar: `<b>الاختبار:</b> الـ OR مش أصفار فمش مقبول، والـ AND أصفار فمش مرفوض. <b>يبقى نقص.</b>` }; };
  const calcLine = (W, s) => { if (s.t !== 'clip') return null; const v = EV(W, s.e), [x, y] = s.from;
    if (s.e < 2) return [`y = ${s.e ? 'ymin' : 'ymax'} = ${n2(v)}`, s.m == null ? `vertical line: x stays ${n2(x)}` : `x = ${n2(x)} + (${n2(v)} - ${par(y)})/${par(s.m)} = ${n2(s.to[0])}`];
    return [`x = ${s.e === 2 ? 'xmax' : 'xmin'} = ${n2(v)}`, `y = ${n2(y)} + ${par(s.m)}(${n2(v)} - ${par(x)}) = ${n2(s.to[1])}`]; };
  function CohenIn({ L, a, b, ar }) {
    const S = trace(L.W, a, b), steps = S.map(s => say(s, L)), [i0, ctl] = useSteps(S.length, 3600), i = Math.min(i0, S.length - 1), s = S[i], W = L.W;
    const xs = [W[0], W[2], a[0], b[0]], ys = [W[1], W[3], a[1], b[1]], g = plane(L.own ? [-4.6, -3.6, 9.6, 6.6] : [Math.min(...xs) - .9, Math.min(...ys) - .8, Math.max(...xs) + .9, Math.max(...ys) + .8], [6, 4, 266, 142]), { X, Y } = g;
    const up = s.p[1][1] >= s.p[0][1], tx = (p, j) => [X(p[0]) + (j === 0 ? -9 : 9), Y(p[1]) + ((j === 0) === up ? 17 : -8)], cls = s.v === 'accept' ? 'cgv7-ok' : s.v === 'reject' ? 'cgv7-no' : 'cgv7-seg', f = calcLine(W, s);
    return html`<div className="fig-stage"><div className="cgv7-w" dir="ltr">
      <${Svg} h=${166} label=${`Window ${pt(W)} to ${pt(W.slice(2))}, line from ${pt(a)} to ${pt(b)}`}><${Win} g=${g} W=${W} hot=${s.t === 'clip' ? s.e : null} />
        <path d=${`M${X(a[0])} ${Y(a[1])}L${X(b[0])} ${Y(b[1])}`} className="cgv7-old" /><path d=${`M${X(s.p[0][0])} ${Y(s.p[0][1])}L${X(s.p[1][0])} ${Y(s.p[1][1])}`} className=${cls} />
        ${[0, 1].map(j => html`<g key=${j}><${Dot} x=${X(s.p[j][0])} y=${Y(s.p[j][1])} c=${any(s.c[j]) ? 'var(--pen)' : 'var(--ok)'} /><text x=${tx(s.p[j], j)[0]} y=${tx(s.p[j], j)[1]} textAnchor=${j ? 'start' : 'end'} className="cgv7-hl">${L.l[j]}</text></g>`)}</${Svg}>
      <${Cells} items=${[[L.l[0], s.c[0].join(''), any(s.c[0]) ? 'r' : 'g'], [L.l[1], s.c[1].join(''), any(s.c[1]) ? 'r' : 'g'], ['OR', s.t === 'test' ? s.or.join('') : '?', s.v === 'accept' ? 'g' : ''], ['AND', s.t === 'test' ? s.and.join('') : '?', s.v === 'reject' ? 'r' : '']]} />
      <p className="cgv7-f">${f ? html`${f[0]}<br/>${f[1]}` : s.m == null ? 'vertical line' : `m = (${n2(b[1])} - ${par(a[1])})/(${n2(b[0])} - ${par(a[0])}) = ${n2(s.m)}`}</p></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} />`;
  }
  function Cohen({ ar }) {
    const [k, setK] = useState(0), [o, setO] = useState([-2, 2, 2, 6]), L = LINES[k], a = L.own ? [o[0], o[1]] : L.a, b = L.own ? [o[2], o[3]] : L.b, put = j => v => setO(o.map((z, i) => i === j ? v : z));
    return html`<figure className="fig"><div className="cgv7-w cgv7-tb" dir="ltr"><${Chips} items=${LINES.map(l => l.n)} on=${k} pick=${setK} cols=${4} />
      ${L.own && html`<div className="cgv7-rg" style=${{ margin: '0 0 6px' }}><${Slide} label="P1 x" min=${-4} max=${9} v=${o[0]} set=${put(0)} /><${Slide} label="P2 x" min=${-4} max=${9} v=${o[2]} set=${put(2)} /><${Slide} label="P1 y" min=${-3} max=${6} v=${o[1]} set=${put(1)} /><${Slide} label="P2 y" min=${-3} max=${6} v=${o[3]} set=${put(3)} /></div>`}</div>
      <${CohenIn} key=${k + ':' + a + ':' + b} L=${L} a=${a} b=${b} ar=${ar} /></figure>`;
  }

  /* ── section 12: the four cases; choose where the edge starts and where it ends ── */
  function Cases({ ar }) {
    const [u, setU] = useState(0), [v, setV] = useState(1), P = u ? [232, 110] : [66, 110], Q = v ? [232, 40] : [66, 40], X = 150, cross = u !== v, I = cross ? [X, P[1] + (Q[1] - P[1]) * (X - P[0]) / (Q[0] - P[0])] : null;
    const save = cross ? (v ? ['p'] : ['p', 'p[i]']) : v ? [] : ['p[i]'], nm = ['inside', 'outside'];
    const txt = [[['The previous vertex was saved in its own turn. Save only the <b>second vertex p[i]</b>.', 'النقطة اللي قبل اتسجلت في دورها، فنسجل <b>النقطة التانية ' + B('p[i]') + '</b> بس.'], ['The edge leaves: save only the <b>intersection p</b>.', 'الضلع خارج: نسجل <b>نقطة التقاطع p</b> بس.']],
      [['The edge comes back in: save the <b>intersection p, then p[i]</b>. The order matters.', 'الضلع راجع لجوه: نسجل <b>نقطة التقاطع p وبعدها ' + B('p[i]') + '</b>، والترتيب مهم.'], ['Both ends are outside: save <b>nothing</b>.', 'الطرفين بره: <b>مش بنسجل حاجة</b>.']]][u][v];
    return html`<figure className="fig"><div className="fig-stage"><div className="cgv7-w" dir="ltr">
      <${Chips} items=${['p[i-1] inside', 'p[i-1] outside']} on=${u} pick=${setU} /><${Chips} items=${['p[i] inside', 'p[i] outside']} on=${v} pick=${setV} />
      <${Svg} h=${146} label=${`Polygon edge from ${nm[u]} to ${nm[v]}`}><rect x="150" y="2" width="146" height="142" className="cgv7-bad" /><path d="M150 2V144" className="cgv7-hot" /><text x="8" y="18" className="cgv7-tk">inside</text><text x="292" y="18" textAnchor="end" className="cgv7-tr">outside</text>
        <path d=${`M${P[0]} ${P[1]}L${Q[0]} ${Q[1]}`} className="cgv7-seg" />${(() => { const a = Math.atan2(Q[1] - P[1], Q[0] - P[0]), mx = P[0] + (Q[0] - P[0]) * .3, my = P[1] + (Q[1] - P[1]) * .3, h = s => `${(mx - 11 * Math.cos(a + s)).toFixed(1)} ${(my - 11 * Math.sin(a + s)).toFixed(1)}`; return html`<path d=${`M${h(.5)}L${mx} ${my}L${h(-.5)}`} className="cgv7-seg" />`; })()}
        <${Dot} x=${P[0]} y=${P[1]} c="var(--graphite)" /><${Dot} x=${Q[0]} y=${Q[1]} c=${v ? 'var(--graphite)' : 'var(--ok)'} r=${v ? 5.5 : 7} />${I && html`<${Dot} x=${I[0]} y=${I[1]} c="var(--ok)" r=${7} />`}
        <text x=${P[0]} y=${P[1] + 23} textAnchor="middle" className="cgv7-hl">p[i-1]</text><text x=${Q[0]} y=${Q[1] - 11} textAnchor="middle" className="cgv7-hl" style=${{ display: 'inline' }}>${'p[i]'}</text>${I && html`<text x=${I[0] + (u ? -12 : 12)} y=${I[1] + 20} textAnchor=${u ? 'end' : 'start'} className="cgv7-hl">p</text>`}</${Svg}>
      <${Cells} items=${[['edge goes', `${u ? 'out' : 'in'} → ${v ? 'out' : 'in'}`], ['we save', save.length ? save.join(', ') : 'nothing', save.length ? 'g' : '']]} /></div></div>
      <${Cap} en=${txt[0]} ar=${txt[1]} showAr=${ar} /></figure>`;
  }

  /* one Sutherland-Hodgeman pass: returns the new list and what every vertex added; inside(e) is the same test as one bit of the code */
  const pass = (W, poly, e) => { const ins = p => diffs(W, p)[e] >= 0, out = [], log = []; poly.forEach((q, i) => { const p = poly[(i + poly.length - 1) % poly.length], a = ins(p), b = ins(q), add = []; if (a !== b) add.push({ p: hit(W, p, q, e), nw: true }); if (b) add.push({ p: q }); add.forEach(z => out.push(z)); log.push({ from: a, to: b, add }); }); return { out, log }; };

  /* ── section 13: the slide's polygon p0..p7 against one edge, vertex by vertex (redrawn from the slide) ── */
  const SP = [[2, 40], [177, -15], [196, 33], [116, 90], [176, 91], [189, 135], [121, 158], [48, 145]], SW = [-999, -999, 135, 999];
  function Walk({ ar }) {
    const { log } = pass(SW, SP, 2); let c = 0; const names = log.map((l, i) => l.add.map(z => z.nw ? 'abcd'[c++] : 'p' + i)), n = SP.length, io = b => b ? 'in' : 'out', ioA = b => b ? 'جوه' : 'بره';
    const steps = [{ en: 'The polygon is <b>p0 to p7</b>, the clip edge is the line. We go around it one vertex at a time.', ar: 'المضلع من <b>p0 لـ p7</b> والحد هو الخط الرأسي. بنلف عليه نقطة نقطة.' }, ...log.map((l, i) => ({ en: `<b>p${i}</b>: from p${(i + n - 1) % n}, ${io(l.from)} → ${io(l.to)}. Output: <b>${names[i].join(', ') || 'nothing'}</b>.${i === 0 ? ' The previous vertex of p0 is the last one, p7.' : ''}`, ar: `النقطة <b>p${i}</b> جاية من p${(i + n - 1) % n}: من ${ioA(l.from)} ل${ioA(l.to)}. ${names[i].length ? `بنسجل <b>${B(names[i].join(', '))}</b>.` : '<b>مش بنسجل حاجة</b>.'}${i === 0 ? ' اللي قبل p0 هي آخر نقطة p7.' : ''}` })),
      { en: `<b>Result:</b> ${names.flat().length} vertices, ${names.flat().filter(x => x[0] === 'p').length} old and ${c} new. The parts are joined along the clip edge.`, ar: `<b>الناتج:</b> ${names.flat().length} نقط، منهم ${names.flat().filter(x => x[0] === 'p').length} قديمة و${c} جديدة. والأجزاء متوصلة بخطوط على الحد نفسه.` }];
    const [i, ctl] = useSteps(steps.length, 2600), k = i - 1, X = x => 40 + x * 1.02, Y = y => 172 - (y + 15) * .92, path = l => l.map((p, j) => (j ? 'L' : 'M') + X(p[0]).toFixed(1) + ' ' + Y(p[1]).toFixed(1)).join(''), done = log.slice(0, Math.max(0, i)).flatMap(l => l.add), end = i === steps.length - 1;
    const off = [[-8, 14, 'end'], [6, 12, 'start'], [8, 6, 'start'], [-9, 5, 'end'], [2, 19, 'middle'], [8, 6, 'start'], [-6, -9, 'middle'], [-8, -5, 'end']], ab = { a: [-9, -7], b: [10, -3], c: [10, -5], d: [10, -5] };
    return html`<figure className="fig"><div className="fig-stage"><div className="cgv7-w" dir="ltr">
      <${Svg} h=${188} label="The polygon p0 to p7 and one clip edge"><rect x=${X(135)} y="0" width=${300 - X(135)} height="188" className="cgv7-bad" /><path d=${`M${X(135)} 0V188`} className="cgv7-hot" /><text x="6" y="184" className="cgv7-tk">inside</text><text x="294" y="184" textAnchor="end" className="cgv7-tr">outside</text>
        <path d=${path(SP) + 'Z'} className="cgv7-po" />${done.length > 1 && html`<path d=${path(done.map(z => z.p)) + (end ? 'Z' : '')} className="cgv7-pf" style=${end ? {} : { fill: 'none' }} />`}
        ${k >= 0 && k < n && html`<path d=${path([SP[(k + n - 1) % n], SP[k]])} className="cgv7-seg" style=${{ stroke: 'var(--pen)' }} />`}
        ${SP.map((p, j) => html`<g key=${j}><${Dot} x=${X(p[0])} y=${Y(p[1])} c=${j <= k && log[j].to ? 'var(--ok)' : 'var(--graphite)'} r=${j === k ? 7 : 5} /><text x=${X(p[0]) + off[j][0]} y=${Y(p[1]) + off[j][1]} textAnchor=${off[j][2]} className="cgv7-hl">${'p' + j}</text></g>`)}
        ${log.flatMap((l, j) => l.add.map((z, q) => z.nw && j <= k ? html`<g key=${j + '-' + q}><${Dot} x=${X(z.p[0])} y=${Y(z.p[1])} c="var(--ok)" r=${6} /><text x=${X(z.p[0]) + ab[names[j][q]][0]} y=${Y(z.p[1]) + ab[names[j][q]][1]} textAnchor=${ab[names[j][q]][0] < 0 ? 'end' : 'start'} className="cgv7-hl cgv7-tk">${names[j][q]}</text></g>` : null))}</${Svg}>
      <p className="cgv7-ls">${names.slice(0, Math.max(0, i)).flat().join(', ') || 'output list: empty'}</p></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 13: a whole polygon against the four edges in the slides' order: right, bottom, left, top ── */
  const PG = [
    { n: 'Triangle', W: [0, 0, 4, 4], p: [[1, 1], [6, 1], [1, 6]], v: [-1.2, -1.2, 7.2, 6.6], en: 'The triangle of the notes became a 5-gon.', ar: 'المثلث اللي في الشرح بقى شكل خماسي.' },
    { n: 'Slide', W: [0, 0, 6, 5], p: [[7, 6.5], [6.5, 4.5], [4.5, 3], [7, 2], [5, -1], [-1, 2.5]], v: [-2, -1.6, 8, 7], en: 'The polygon of the slides (redrawn). It is fully clipped.', ar: 'مضلع الـ slides (رسمناه تقريبي) واتقص بالكامل.' },
    { n: '7 sides', W: [0, 0, 6, 5], p: [[-2, -1], [8, 1], [2, 7]], v: [-3, -2, 9, 7.6], en: 'Three old sides and one new side on each window edge: <b>seven</b>, the maximum for a triangle.', ar: 'تلات أضلاع قديمة وضلع جديد على كل حد: <b>سبعة</b>، ودي أقصى حاجة للمثلث.' },
    { n: 'Tough', W: [0, 0, 7, 5], p: [[-4, 7], [5, 7], [5, 3.5], [3, 5.5], [-2, 5.5], [-2, .5], [-1, 0], [-1, 1.5], [1, 1.5], [1, -.5], [-4, -1]], v: [-4.8, -1.8, 8, 7.8], en: 'Concave: <b>two</b> visible pieces, but this algorithm gives <b>one list</b>. The pieces are joined by a line on the window edge.', ar: 'المضلع concave: الظاهر <b>حتتين</b>، بس الخوارزمية بتطلع <b>قايمة واحدة</b> والحتتين متوصلين بخط على حد الـ window.' }];
  const ORD = [2, 1, 3, 0], clean = l => l.filter((q, i) => { const p = l[(i + l.length - 1) % l.length]; return l.length < 2 || p[0] !== q[0] || p[1] !== q[1]; });
  function PolyIn({ d, ar }) {
    const S = [{ list: d.p }]; ORD.forEach(e => { const r = pass(d.W, S[S.length - 1].list, e); S.push({ e, inp: S[S.length - 1].list, list: clean(r.out.map(z => z.p)), nw: r.out.filter(z => z.nw).map(z => z.p), log: r.log }); });
    const eq = e => (e < 2 ? 'y' : 'x') + ' = ' + n2(EV(d.W, e)), cnt = (s, a, b) => s.log.filter(l => l.from === a && l.to === b).length;
    const steps = S.map((s, j) => { if (!j) return { en: `<b>Input:</b> a list of ${d.p.length} vertices. Order of the slides: right, bottom, left, top.`, ar: `<b>الـ input:</b> قايمة فيها ${d.p.length} ${d.p.length > 10 ? 'نقطة' : 'نقط'}. وترتيب الـ slides: يمين، تحت، شمال، فوق.` };
      const o = s.log.filter(l => !l.to).length, last = j === 4; return { en: `<b>${EN[s.e][0].toUpperCase() + EN[s.e].slice(1)} edge ${eq(s.e)}:</b> ` + (o ? `${o} vertex${o > 1 ? 'es' : ''} outside, ${s.nw.length} new point${s.nw.length === 1 ? '' : 's'}.`.replace('vertexes', 'vertices') : 'every vertex is inside, no change.') + (last ? ' ' + d.en : ''), ar: `<b>الحد ${AR[s.e]} ${B(eq(s.e))}:</b> ` + (o ? `عدد النقط اللي بره ${o}، ونقط التقاطع الجديدة ${s.nw.length}.` : 'كل النقط جوه، مفيش تغيير.') + (last ? ' ' + d.ar : '') }; });
    const [i, ctl] = useSteps(S.length, 3400), s = S[i], g = plane(d.v, [4, 2, 272, 152]), { X, Y } = g, path = l => l.length ? l.map((p, j) => (j ? 'L' : 'M') + X(p[0]).toFixed(1) + ' ' + Y(p[1]).toFixed(1)).join('') + 'Z' : 'M0 0', x = s.e != null && EV(d.W, s.e);
    const half = s.e === 2 ? [X(x), g.t, g.r - X(x), g.b - g.t] : s.e === 3 ? [g.l, g.t, X(x) - g.l, g.b - g.t] : s.e === 0 ? [g.l, g.t, g.r - g.l, Y(x) - g.t] : s.e === 1 ? [g.l, Y(x), g.r - g.l, g.b - Y(x)] : null;
    return html`<div className="fig-stage"><div className="cgv7-w" dir="ltr">
      <${Svg} h=${172} label="A polygon clipped against one window edge at a time">${half && html`<rect x=${half[0]} y=${half[1]} width=${half[2]} height=${half[3]} className="cgv7-bad" />`}<${Win} g=${g} W=${d.W} hot=${s.e} />
        <path d=${path(s.inp || d.p)} className="cgv7-po" /><path d=${path(s.list)} className="cgv7-pf" />${s.list.map((p, j) => html`<${Dot} key=${j} x=${X(p[0])} y=${Y(p[1])} c=${(s.nw || []).some(q => q[0] === p[0] && q[1] === p[1]) ? 'var(--pen)' : 'var(--ok)'} r=${4.5} />`)}</${Svg}>
      <${Cells} items=${i ? [['in → in', cnt(s, true, true)], ['in → out', cnt(s, true, false)], ['out → out', cnt(s, false, false)], ['out → in', cnt(s, false, true)]] : [['vertices', d.p.length], ['window', `${pt(d.W)} to ${pt(d.W.slice(2))}`]]} />
      <p className="cgv7-ls">${s.list.length} vertices: ${s.list.length < 8 ? s.list.map(p => `(${n2(p[0])},${n2(p[1])})`).join(' ') : 'see the picture'}</p></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} />`;
  }
  function Poly({ ar }) { const [k, setK] = useState(0); return html`<figure className="fig"><div className="cgv7-w cgv7-tb" dir="ltr"><${Chips} items=${PG.map(p => p.n)} on=${k} pick=${setK} /></div><${PolyIn} key=${k} d=${PG[k]} ar=${ar} /></figure>`; }

  window.FIGS = Object.assign(window.FIGS || {}, { 'cg-7-map': MapPt, 'cg-7-point': PointTest, 'cg-7-codes': Codes, 'cg-7-cohen': Cohen, 'cg-7-cases': Cases, 'cg-7-walk': Walk, 'cg-7-poly': Poly });
})();

/* ── part L8 ── */
/* ── part L8 ── */
// Computer Graphics visuals, Lecture 8: colour models. Every colour on the screen here is computed from its (R, G, B) numbers.
(function () {
  const { useState, useRef } = React;
  const { html, useSteps, Cap, Bar } = window.FIGKIT;
  const CSS = `
.cgv8-w{ max-width:440px; margin:0 auto; color:var(--ink); font-size:.84rem; line-height:1.32; }
.cgv8-w p{ margin:0; }
.cgv8-tabs{ display:grid; gap:5px; margin-bottom:8px; }
.cgv8-tabs button{ font:700 .8rem/1.2 var(--body); min-height:34px; padding:4px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.cgv8-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.cgv8-svg{ display:block; width:100%; height:auto; max-width:330px !important; margin:0 auto; } .cgv8-svg text{ font:700 15px var(--body); }
.cgv8-say{ min-height:36px; display:grid; place-items:center; text-align:center; font-weight:700; margin-top:6px !important; }
.cgv8-sw{ border:1.5px solid var(--graphite); border-radius:8px; min-height:36px; display:grid; place-items:center; text-align:center; font:700 .8rem/1.25 var(--mono); padding:3px 4px; }
.cgv8-g{ display:grid; gap:7px; align-items:center; }
.cgv8-rg{ display:grid; grid-template-columns:18px minmax(0,1fr) 40px; gap:7px; align-items:center; min-height:32px; font-weight:700; }
.cgv8-rg input{ width:100%; margin:0; accent-color:var(--fig-k); min-height:28px; } .cgv8-rg b{ font-family:var(--mono); text-align:right; }
.cgv8-bar{ display:grid; grid-template-columns:18px minmax(0,1fr); gap:7px; align-items:center; font-weight:700; margin-top:2px; }
.cgv8-bar > div{ display:flex; height:26px; border:1.5px solid var(--graphite); border-radius:6px; overflow:hidden; }
.cgv8-bar i{ display:grid; place-items:center; font:700 .76rem/1 var(--mono); white-space:nowrap; overflow:hidden; transition:flex-basis .4s; }
.cgv8-t{ border:1.5px solid var(--line); border-radius:8px; overflow:hidden; background:var(--paper); display:grid; } .cgv8-t > span{ padding:3px 6px; font-size:.79rem; line-height:1.35; border-top:1px solid var(--line); min-width:0; }
.cgv8-t > .cgv8-h{ font-weight:700; background:var(--paper-2); border-top:0; }
.cgv8-disk{ position:relative; width:150px; height:150px; border-radius:50%; margin:0 auto; border:1.5px solid var(--graphite); touch-action:none; }
.cgv8-disk i{ position:absolute; width:16px; height:16px; margin:-8px 0 0 -8px; border-radius:50%; border:2.5px solid #fff; box-shadow:0 0 0 1.5px #000; pointer-events:none; transition:left .4s, top .4s; }
@media (prefers-reduced-motion: reduce){ .cgv8-bar i, .cgv8-disk i{ transition:none; } }
`;
  if (!document.getElementById('cgv8-css')) { const s = document.createElement('style'); s.id = 'cgv8-css'; s.textContent = CSS; document.head.appendChild(s); }

  // colours are triples from 0 to 1
  const css = c => 'rgb(' + c.map(v => Math.round(v * 255)).join(',') + ')';
  const inkOn = c => 0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2] > 0.5 ? '#111' : '#fff';
  const add = (...cs) => [0, 1, 2].map(k => Math.min(1, cs.reduce((s, c) => s + c[k], 0)));   // lights: add
  const filter = (...cs) => [0, 1, 2].map(k => cs.reduce((p, c) => p * c[k], 1));               // inks on white paper: each one takes its part away
  const R = [1, 0, 0], G = [0, 1, 0], B = [0, 0, 1], W = [1, 1, 1], K0 = [0, 0, 0], C = add(G, B), M = add(R, B), Y = add(R, G);
  const NAMES = { '1,0,0': 'red', '0,1,0': 'green', '0,0,1': 'blue', '0,1,1': 'cyan', '1,0,1': 'magenta', '1,1,0': 'yellow', '1,1,1': 'white', '0,0,0': 'black' };
  const nameOf = c => NAMES[c.join(',')] || (c[0] === c[1] && c[1] === c[2] ? 'grey' : '');
  const f2 = v => String(Math.round(v * 100) / 100), tri = c => '(' + c.map(f2).join(', ') + ')';
  const Tabs = ({ items, v, set }) => html`<div className="cgv8-tabs" style=${{ gridTemplateColumns: `repeat(${items.length}, minmax(0,1fr))` }}>${items.map((x, j) => html`<button key=${j} aria-pressed=${String(v === j)} onClick=${() => set(j)}>${x}</button>`)}</div>`;
  const Fg = ({ ar, steps, i, ctl, children }) => html`<figure className="fig"><div className="fig-stage"><div className="cgv8-w" dir="ltr">${children}</div></div>
      <${Cap} ...${steps[i]} showAr=${ar} />${ctl && html`<${Bar} steps=${steps} i=${i} ctl=${ctl} />`}</figure>`;
  const Range = ({ l, v, max, show, on, aria }) => html`<label className="cgv8-rg"><span>${l}</span><input type="range" min="0" max=${max} step="1" value=${v} aria-label=${aria} onInput=${e => on(+e.target.value)} onChange=${() => {}} /><b>${show == null ? v : show}</b></label>`;
  let uid = 0;

  /* ── section 0: three lamps on a black wall, three inks on white paper ── */
  const SETS = [
    { col: [R, G, B], names: ['Red', 'Green', 'Blue'], bg: K0, mix: add,
      steps: [
        { en: 'A dark wall, one <b>red lamp</b>. No light = black.', ar: 'حيطة ضلمة ولمبة <b>حمرا</b> واحدة. ومن غير ضوء = أسود.' },
        { en: 'Add green light. Where the two meet: <b>R + G = yellow</b>.', ar: 'زوّدنا ضوء أخضر. مكان التقابل بقى <b>أصفر</b>.' },
        { en: 'Add blue: <b>G + B = cyan</b>, <b>R + B = magenta</b>, and all three = <b>white</b>. Light was only added: <b>additive</b>.', ar: 'زوّدنا الأزرق: طلع الـ cyan والـ magenta، والتلاتة مع بعض <b>أبيض</b>. إحنا بس بنجمع ضوء، وده معنى <b>additive</b>.' }] },
    { col: [C, M, Y], names: ['Cyan', 'Magenta', 'Yellow'], bg: W, mix: filter,
      steps: [
        { en: 'White paper, one <b>cyan ink</b>. No ink = the white of the paper.', ar: 'ورقة بيضا وحبر <b>cyan</b> واحد. ومن غير حبر = لون الورقة الأبيض.' },
        { en: 'Print magenta over it. Where they overlap: <b>C + M = blue</b>, darker than both.', ar: 'طبعنا فوقه magenta. مكان التداخل بقى <b>أزرق</b>، وأغمق من الاتنين.' },
        { en: 'Add yellow: <b>C + Y = green</b>, <b>M + Y = red</b>, all three = <b>black</b> (in theory). Each ink takes light away: <b>subtractive</b>.', ar: 'زوّدنا الأصفر: طلع الأخضر والأحمر، والتلاتة <b>أسود</b> (نظريًا). كل حبر بيشيل ضوء، وده معنى <b>subtractive</b>.' }] }];
  const POS = [[118, 78], [182, 78], [150, 132]], RAD = 56;
  function MixRun({ ar, k, tabs }) {
    const s = SETS[k], [i, ctl] = useSteps(3, 4200), id = useRef(null); if (!id.current) id.current = 'cgv8c' + (++uid);
    const circ = j => html`<circle cx=${POS[j][0]} cy=${POS[j][1]} r=${RAD} />`, u = j => 'url(#' + id.current + j + ')';
    const col = js => s.mix(...js.map(j => s.col[j])), P = [[0, 1, 150, 62], [0, 2, 118, 116], [1, 2, 182, 116]];
    const lab = (c, x, y, t) => html`<text x=${x} y=${y} textAnchor="middle" style=${{ fill: inkOn(c), fontSize: '14px' }}>${t}</text>`;
    return html`<${Fg} ar=${ar} steps=${s.steps} i=${i} ctl=${ctl}>${tabs}
      <svg className="cgv8-svg" viewBox="0 0 300 204" role="img" aria-label=${s.names.slice(0, i + 1).join(' + ') + ' circles overlapping'}>
        <defs>${[0, 1, 2].map(j => html`<clipPath key=${j} id=${id.current + j}>${circ(j)}</clipPath>`)}</defs>
        <rect x="1" y="1" width="298" height="202" rx="10" fill=${css(s.bg)} stroke="var(--graphite)" />
        ${[0, 1, 2].filter(j => j <= i).map(j => html`<g key=${'a' + j} fill=${css(s.col[j])}>${circ(j)}</g>`)}
        ${P.filter(p => p[1] <= i).map(([a, b]) => html`<g key=${'p' + a + b} clipPath=${u(a)} fill=${css(col([a, b]))}>${circ(b)}</g>`)}
        ${i === 2 && html`<g clipPath=${u(0)}><g clipPath=${u(1)} fill=${css(col([0, 1, 2]))}>${circ(2)}</g></g>`}
        ${[[95, 74], [205, 74], [150, 172]].map(([x, y], j) => j <= i && html`<g key=${'t' + j}>${lab(s.col[j], x, y, s.names[j])}</g>`)}
        ${i === 2 && lab(col([0, 1, 2]), 150, 102, nameOf(col([0, 1, 2])))}
      </svg>
      <p className="cgv8-say">${i === 0 ? s.names[0] + ' alone' : P.filter(p => p[1] <= i).map(([a, b]) => s.names[a][0] + ' + ' + s.names[b][0] + ' = ' + nameOf(col([a, b]))).join(',  ')}</p></${Fg}>`;
  }
  function Mix({ ar }) {
    const [k, setK] = useState(0);
    return html`<${MixRun} key=${k} ar=${ar} k=${k} tabs=${html`<${Tabs} items=${['Light (additive)', 'Ink (subtractive)']} v=${k} set=${setK} />`} />`;
  }

  /* ── section 2: the RGB cube ── */
  // R to the right, G up, B towards us (down left)
  const pj = c => [96 + 112 * c[0] - 50 * c[2], 134 - 100 * c[1] + 42 * c[2]];
  const CORN = [K0, R, G, B, C, M, Y, W], EDGE = []; CORN.forEach((a, x) => CORN.forEach((b, y) => { if (y > x && a.filter((v, k) => v !== b[k]).length === 1) EDGE.push([a, b]); }));
  const same = (a, b) => a.join() === b.join();
  function Cube({ p, trail, opp, small }) {
    const [x, y] = pj(p), line = (a, b, o) => { const A = pj(a), D = pj(b); return html`<line x1=${A[0]} y1=${A[1]} x2=${D[0]} y2=${D[1]} ...${o} />`; };
    const at = { 0: [9, 17], 1: [9, 17], 2: [-2, -17], 3: [-1, 23], 4: [-12, -17], 5: [6, 23], 6: [14, -17], 7: [0, -17] };
    return html`<svg className="cgv8-svg" style=${small ? { width: '228px' } : null} viewBox="0 0 290 206" role="img" aria-label=${'RGB cube, point ' + tri(p)}>
      ${EDGE.map(([a, b], j) => html`<g key=${j}>${line(a, b, { stroke: 'var(--graphite)', strokeWidth: 1.4, strokeDasharray: same(a, K0) ? '4 4' : null })}</g>`)}
      ${line(K0, W, { stroke: 'var(--ink)', strokeWidth: 2, strokeDasharray: '2 5' })}
      ${opp && line(p, opp, { stroke: 'var(--fig-k)', strokeWidth: 3 })}
      ${(trail || []).map(([a, b], j) => html`<g key=${'t' + j}>${line(a, b, { stroke: 'var(--fig-k)', strokeWidth: 4, strokeLinecap: 'round' })}</g>`)}
      ${CORN.map((c, j) => { const [a, b] = pj(c); return html`<g key=${'c' + j}><circle cx=${a} cy=${b} r="7" fill=${css(c)} stroke="var(--ink)" strokeWidth="1.5" /></g>`; })}
      ${CORN.map((c, j) => { const [a, b] = pj(c), d = at[j]; return html`<text key=${'n' + j} x=${a + d[0]} y=${b + d[1]} textAnchor=${j < 2 ? 'start' : 'middle'} style=${{ paintOrder: 'stroke', stroke: 'var(--paper-2)', strokeWidth: 4 }}>${nameOf(c)}</text>`; })}
      <circle cx=${x} cy=${y} r="12" fill=${css(p)} stroke="var(--fig-k)" strokeWidth="4" />
    </svg>`;
  }
  const Read = ({ p }) => html`<div className="cgv8-sw" style=${{ background: css(p), color: inkOn(p), marginTop: '6px' }}>${tri(p)} ${nameOf(p)}</div>`;
  const WALK = [
    { p: K0, en: '<b>Black (0,0,0)</b>: all three lights are off.', ar: 'البداية <b>الأسود</b>: التلات أضواء مطفيين.' },
    { p: R, t: [[K0, R]], en: 'Walk along the R axis to 1: <b>red (1,0,0)</b>.', ar: 'امشي على محور R لحد 1: وصلنا <b>للأحمر</b>.' },
    { p: Y, t: [[K0, R], [R, Y]], en: 'Now G goes to 1 too: red + green = <b>yellow (1,1,0)</b>.', ar: 'دلوقتي G كمان بقى 1: أحمر مع أخضر = <b>أصفر</b>.' },
    { p: W, t: [[K0, R], [R, Y], [Y, W]], en: 'And B: all three on = <b>white (1,1,1)</b>.', ar: 'وبعدين B: التلاتة شغالين = <b>أبيض</b>.' },
    { p: [0.5, 0.5, 0.5], t: [[K0, W]], en: 'The dotted diagonal from black to white: R = G = B everywhere on it. This is the <b>grey scale</b>.', ar: 'القطر المنقط من الأسود للأبيض: التلات قيم متساوية عليه دايمًا. ده <b>الـ grey scale</b>.' },
    { p: G, opp: M, en: 'Opposite corners are <b>complementary</b>: green (0,1,0) + magenta (1,0,1) = (1,1,1) white.', ar: 'الأركان المتقابلة <b>مكملة لبعض</b>: الأخضر مع الـ magenta مجموعهم أبيض.' }];
  function CubeWalk({ ar, tabs }) {
    const [i, ctl] = useSteps(WALK.length, 3800), s = WALK[i];
    return html`<${Fg} ar=${ar} steps=${WALK} i=${i} ctl=${ctl}>${tabs}<${Cube} p=${s.p} trail=${s.t} opp=${s.opp} /><${Read} p=${s.p} /></${Fg}>`;
  }
  function CubeTry({ ar, tabs }) {
    const [v, setV] = useState([255, 128, 0]), p = v.map(x => x / 255), set = k => x => setV(v.map((o, j) => j === k ? x : o));
    return html`<${Fg} ar=${ar} steps=${[{ en: 'One byte for each: 0 to 255. Make a grey, then a pure yellow.', ar: 'كل لون byte واحد من 0 لـ 255. جرّب تعمل رمادي، وبعده أصفر صافي.' }]} i=${0}>${tabs}<${Cube} p=${p} small=${true} /><${Read} p=${p} />
      <div style=${{ marginTop: '5px' }}>${['R', 'G', 'B'].map((l, k) => html`<${Range} key=${l} l=${l} v=${v[k]} max="255" on=${set(k)} aria=${['Red', 'Green', 'Blue'][k] + ' from 0 to 255'} />`)}</div></${Fg}>`;
  }
  function CubeFig({ ar }) {
    const [k, setK] = useState(0), tabs = html`<${Tabs} items=${['Walk the cube', 'Move the point']} v=${k} set=${setK} />`;
    return k ? html`<${CubeTry} ar=${ar} tabs=${tabs} />` : html`<${CubeWalk} ar=${ar} tabs=${tabs} />`;
  }

  /* ── section 2: bits per component, levels, colours ── */
  function Levels({ ar }) {
    const [b, setB] = useState(2), n = 2 ** b, total = n ** 3, num = x => x.toLocaleString('en-US');
    const ramp = c => { const at = v => css(c.map(x => x * v)); if (b > 6) return `linear-gradient(90deg, #000, ${css(c)})`; const st = []; for (let j = 0; j < n; j++) st.push(`${at(j / (n - 1))} ${100 * j / n}% ${100 * (j + 1) / n}%`); return `linear-gradient(90deg, ${st.join(', ')})`; };
    const cap = b === 8 ? { en: '<b>8 bits each</b>: the usual case. One byte per component, three bytes per pixel: <b>24-bit colour</b>.', ar: 'كل لون <b>8 bits</b>، وده المعتاد: byte لكل لون، يعني 3 bytes لكل بكسل، واسمه <b>24-bit color</b>.' }
      : { en: 'Move to 8 bits. The levels are <b>multiplied</b>, because each light is chosen independently.', ar: 'وصّلها لـ 8 bits. الدرجات <b>بتتضرب في بعض</b>، لأن كل ضوء بنختاره لوحده.' };
    return html`<${Fg} ar=${ar} steps=${[cap]} i=${0}>
      <p style=${{ textAlign: 'center' }}><b>Bits for each light: ${b}</b></p><${Range} l="b" v=${b - 1} max="7" show=${b} on=${x => setB(x + 1)} aria="Bits for each component" />
      <div className="cgv8-g" style=${{ gap: '4px', margin: '5px 0 8px' }}>${[R, G, B].map((c, k) => html`<div key=${k} style=${{ height: '24px', borderRadius: '5px', border: '1.5px solid var(--graphite)', background: ramp(c) }}></div>`)}</div>
      <div className="cgv8-t" style=${{ gridTemplateColumns: '1fr 1.25fr' }}>${[['Levels of each light', `2^${b} = ${n}`], ['Pixel depth', `3 × ${b} = ${3 * b} bits`], ['Different colours', `${n} × ${n} × ${n}`], ['', `= 2^${3 * b} = ${num(total)}`]].map((r, j) => html`<${React.Fragment} key=${j}><span>${r[0]}</span><span style=${{ fontFamily: 'var(--mono)', fontWeight: 700 }}>${r[1]}</span></${React.Fragment}>`)}</div></${Fg}>`;
  }

  /* ── section 3: C = W - R, M = W - G, Y = W - B on real bars ── */
  function ToCmy({ ar }) {
    const EX = [2, 5, 9], [v, setV] = useState(EX), p = v.map(x => x / 10), ink = v.map(x => (10 - x) / 10), set = k => x => setV(v.map((o, j) => j === k ? x : o));
    const cap = { en: 'Each bar is white = 1. What the light does not fill is the <b>ink</b>: C = 1 - R, M = 1 - G, Y = 1 - B.', ar: 'كل شريط هو الأبيض وطوله 1. الجزء اللي الضوء مش ماليه هو <b>الحبر</b>، يعني بنطرح كل لون من 1.' };
    return html`<${Fg} ar=${ar} steps=${[cap]} i=${0}>
      ${[['R', R, 'C', C, 'Red'], ['G', G, 'M', M, 'Green'], ['B', B, 'Y', Y, 'Blue']].map(([l, c, m, d, name], k) => html`<div key=${l}>
        <${Range} l=${l} v=${v[k]} max="10" show=${f2(p[k])} on=${set(k)} aria=${name + ' in tenths'} />
        <div className="cgv8-bar"><span></span><div><i style=${{ flex: `0 0 ${p[k] * 100}%`, background: css(c), color: inkOn(c) }}>${v[k] > 2 ? l + ' ' + f2(p[k]) : v[k] ? f2(p[k]) : ''}</i><i style=${{ flex: `0 0 ${ink[k] * 100}%`, background: css(d), color: inkOn(d) }}>${ink[k] > 0.2 ? m + ' ' + f2(ink[k]) : ink[k] ? f2(ink[k]) : ''}</i></div></div></div>`)}
      <div className="cgv8-g" style=${{ gridTemplateColumns: '1fr 1fr', marginTop: '9px' }}>${[['RGB', p], ['CMY', ink]].map(([n, x]) => html`<div key=${n} className="cgv8-sw" style=${{ background: css(p), color: inkOn(p) }}><span>${n}<br />${tri(x)}</span></div>`)}</div></${Fg}>`;
  }

  /* ── section 4: the light goes down to the paper and what is left comes back ── */
  const INK = { C: { c: C, eats: 0, n: 'cyan ink' }, M: { c: M, eats: 1, n: 'magenta ink' }, Y: { c: Y, eats: 2, n: 'yellow ink' } };
  function Rays({ inks, lamp }) {
    const light = [R, G, B], top = 28, paper = 156, H = 24, X = [34, 94, 154], L = ['R', 'G', 'B'];
    const band = j => paper - H * (j + 1), stop = k => { for (let j = inks.length - 1; j >= 0; j--) if (INK[inks[j]].eats === k) return j; return -1; };
    const ray = (x, y1, y2, c) => { const s = y2 > y1 ? 1 : -1, e = y2 - 9 * s; return html`<g><line x1=${x} y1=${y1} x2=${x} y2=${e} stroke="#111" strokeWidth="7" /><path d=${`M${x - 8} ${e}h16l-8 ${10 * s}z`} fill=${css(c)} stroke="#111" strokeWidth="1.5" /><line x1=${x} y1=${y1} x2=${x} y2=${e} stroke=${css(c)} strokeWidth="4" /></g>`; };
    const dark = { style: { fill: '#111' } };
    return html`<svg className="cgv8-svg" viewBox="0 0 300 186" role="img" aria-label=${'White light on ' + (inks.length ? inks.map(x => INK[x].n).join(' and ') : 'bare paper')}>
      <rect x="1" y="1" width="298" height="184" rx="8" fill="#DDE0E6" stroke="var(--graphite)" />
      ${inks.map((x, j) => html`<g key=${x}><rect x="1" y=${band(j)} width="298" height=${H} fill=${css(INK[x].c)} stroke="#111" strokeWidth="1" /><text x="192" y=${band(j) + 17} ...${dark}>${INK[x].n}</text></g>`)}
      <rect x="1" y=${paper} width="298" height="29" fill="#fff" stroke="#111" strokeWidth="1" /><text x="192" y=${paper + 20} ...${dark}>white paper</text>
      <text x="192" y="22" ...${dark}>down: lamp</text><text x="192" y="42" ...${dark}>up: to the eye</text>
      ${light.map((c, k) => { if (!lamp[k]) return html`<text key=${k} x=${X[k]} y="20" textAnchor="middle" style=${{ fill: '#4b5563' }}>${L[k]} off</text>`; const j = stop(k), y = j < 0 ? paper + 2 : band(j) + H / 2;
        return html`<g key=${k}><text x=${X[k]} y="20" textAnchor="middle" ...${dark}>${L[k]}</text>${ray(X[k] - 12, top, y, c)}${j < 0 ? ray(X[k] + 12, paper, top, c) : html`<g><circle cx=${X[k] - 12} cy=${y + 1} r="9" fill="#111" /><path d=${`M${X[k] - 16} ${y - 3}l8 8m0 -8l-8 8`} stroke="#fff" strokeWidth="2.4" strokeLinecap="round" /></g>`}</g>`; })}
    </svg>`;
  }
  const back = (inks, lamp) => filter(lamp, ...inks.map(x => INK[x].c));
  const Seen = ({ inks, lamp }) => { const c = back(inks, lamp), l = ['R', 'G', 'B'].filter((_, k) => c[k]);
    return html`<div className="cgv8-g" style=${{ gridTemplateColumns: '1fr 96px', marginTop: '7px' }}><b>${l.length ? 'Comes back: ' + l.join(' + ') : 'Nothing comes back'}</b><div className="cgv8-sw" style=${{ background: css(c), color: inkOn(c) }}>${nameOf(c)}</div></div>`; };
  const PRINT = [
    { k: [], en: 'White light = R + G + B. Bare paper <b>reflects all of it</b>: we see white.', ar: 'الضوء الأبيض فيه التلاتة. والورقة الفاضية <b>بترجّعهم كلهم</b>، فبنشوفها بيضا.' },
    { k: ['C'], en: '<b>Cyan ink absorbs red</b>. Green and blue are reflected back: together they are cyan.', ar: 'حبر الـ <b>cyan بيمتص الأحمر</b>. الأخضر والأزرق بيرجعوا، ومع بعض هما cyan.' },
    { k: ['C', 'Y'], en: 'A yellow layer over it <b>absorbs blue</b>. Only <b>green</b> comes back.', ar: 'طبقة أصفر فوقه <b>بتمتص الأزرق</b>. مفيش غير <b>الأخضر</b> بيرجع.' },
    { k: ['C', 'M'], en: 'Cyan + magenta: red and green are absorbed, <b>blue</b> comes back.', ar: 'مع الـ magenta: الأحمر والأخضر اتمصوا، و<b>الأزرق</b> بس بيرجع.' },
    { k: ['M', 'Y'], en: 'Magenta + yellow: green and blue are absorbed, <b>red</b> comes back.', ar: 'ماجنتا مع أصفر: الأخضر والأزرق اتمصوا، و<b>الأحمر</b> بس بيرجع.' },
    { k: ['C', 'M', 'Y'], en: 'All three inks absorb <b>all the incident light</b>: black.', ar: 'التلات أحبار امتصوا <b>الضوء كله</b>: أسود.' }];
  function InkWalk({ ar, tabs }) {
    const [i, ctl] = useSteps(PRINT.length, 4000), s = PRINT[i];
    return html`<${Fg} ar=${ar} steps=${PRINT} i=${i} ctl=${ctl}>${tabs}<${Rays} inks=${s.k} lamp=${W} /><${Seen} inks=${s.k} lamp=${W} /></${Fg}>`;
  }
  function InkTry({ ar, tabs }) {
    const [ink, setInk] = useState([0, 1, 0]), [lamp, setLamp] = useState([0, 1, 0]), inks = ['C', 'M', 'Y'].filter((_, k) => ink[k]);
    const row = (names, st, set) => html`<div className="cgv8-tabs" style=${{ gridTemplateColumns: 'repeat(3, minmax(0,1fr))', margin: '6px 0 0' }}>${names.map((n, k) => html`<button key=${n} aria-pressed=${String(!!st[k])} onClick=${() => set(st.map((o, j) => j === k ? 1 - o : o))}>${n}</button>`)}</div>`;
    return html`<${Fg} ar=${ar} steps=${[{ en: 'Choose the lamp and the inks. At the start: green light on magenta ink. Why is it black?', ar: 'اختار اللمبة والأحبار. البداية: ضوء أخضر على حبر magenta. ليه طلع أسود؟' }]} i=${0}>${tabs}<${Rays} inks=${inks} lamp=${lamp} /><${Seen} inks=${inks} lamp=${lamp} />
      ${row(['Red light', 'Green light', 'Blue light'], lamp, setLamp)}${row(['Cyan', 'Magenta', 'Yellow'], ink, setInk)}</${Fg}>`;
  }
  function InkFig({ ar }) {
    const [k, setK] = useState(0), tabs = html`<${Tabs} items=${['Step by step', 'Your own print']} v=${k} set=${setK} />`;
    return k ? html`<${InkTry} ar=${ar} tabs=${tabs} />` : html`<${InkWalk} ar=${ar} tabs=${tabs} />`;
  }

  /* ── section 6: two gamuts, three test colours ── */
  // outline of the visible colours (CIE 1931 x, y) and a screen triangle; the CMYK corners and the test colours are placed by us to show what the slide says
  const TONGUE = [[.1741, .005], [.1566, .0177], [.144, .0297], [.1241, .0578], [.0913, .1327], [.0454, .295], [.0082, .5384], [.0139, .7502], [.0743, .8338], [.1547, .8059], [.2296, .7543], [.3016, .6923], [.3731, .6245], [.4441, .5547], [.5125, .4866], [.5752, .4242], [.627, .3725], [.6915, .3083], [.7347, .2653]];
  const GRGB = [[.64, .33], [.3, .6], [.15, .06]], GCMYK = [[.17, .235], [.21, .15], [.44, .25], [.57, .335], [.42, .47], [.235, .49]];
  const inside = (p, g) => { let r = false; for (let a = 0, b = g.length - 1; a < g.length; b = a++) if ((g[a][1] > p[1]) !== (g[b][1] > p[1]) && p[0] < (g[b][0] - g[a][0]) * (p[1] - g[a][1]) / (g[b][1] - g[a][1]) + g[a][0]) r = !r; return r; };
  const TEST = [{ p: [.36, .36], c: [.9, .78, .68] }, { p: [.17, .1], c: [.1, .1, 1] }, { p: [.2, .32], c: [0, .68, .8] }];
  function Gamut({ ar }) {
    const steps = [
      { en: 'Our sketch of the slide: all visible colours are inside the tongue. The <b>RGB</b> gamut of a screen is a <b>triangle</b>.', ar: 'رسمة تقريبية للـ slide: كل الألوان اللي بنشوفها جوه الشكل اللي زي اللسان. والـ gamut بتاع <b>RGB مثلث</b>.' },
      { en: 'The <b>CMYK</b> gamut is <b>smaller</b> and <b>not triangular</b>: another mixing method, and the black.', ar: 'الـ gamut بتاع <b>CMYK أصغر ومش مثلث</b>: طريقة الخلط مختلفة وفيه أسود.' },
      { en: 'A soft colour is inside <b>both</b>: screen and paper can match.', ar: 'لون هادي جوه <b>الاتنين</b>: الشاشة والورق يقدروا يطلعوه.' },
      { en: 'A bright blue is <b>only in RGB</b>. The printed page will look different.', ar: 'أزرق فاقع موجود في <b>RGB بس</b>. المطبوع هيطلع مختلف.' },
      { en: 'This cyan is <b>only in CMYK</b>. So CMYK is <b>not a strict subset</b> of RGB.', ar: 'الـ cyan ده موجود في <b>CMYK بس</b>. يبقى الـ CMYK <b>مش جزء كامل من RGB</b>.' }];
    const [i, ctl] = useSteps(5, 4200), q = p => [16 + p[0] * 340, 212 - p[1] * 236], pts = g => g.map(p => q(p).map(v => v.toFixed(1)).join(',')).join(' '), t = i > 1 ? TEST[i - 2] : null, at = t && q(t.p), yes = b => b ? 'yes ✓' : 'no ✗';
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>
      <svg className="cgv8-svg" viewBox="0 0 300 220" role="img" aria-label="Gamut of RGB, a triangle, and of CMYK, a shape with more sides">
        <polygon points=${pts(TONGUE)} fill="var(--paper)" stroke="var(--graphite)" strokeWidth="2" strokeLinejoin="round" />
        <polygon points=${pts(GRGB)} fill="var(--fig-k)" fillOpacity=".14" stroke="var(--fig-k)" strokeWidth="3" strokeLinejoin="round" />
        ${i > 0 && html`<polygon points=${pts(GCMYK)} fill="var(--ink)" fillOpacity=".1" stroke="var(--ink)" strokeWidth="2.5" strokeDasharray="7 4" strokeLinejoin="round" />`}
        <line x1="172" y1="22" x2="198" y2="22" stroke="var(--fig-k)" strokeWidth="4" /><text x="206" y="27">RGB</text>
        ${i > 0 && html`<g><line x1="172" y1="44" x2="198" y2="44" stroke="var(--ink)" strokeWidth="3" strokeDasharray="7 4" /><text x="206" y="49">CMYK</text></g>`}
        ${t && html`<circle cx=${at[0]} cy=${at[1]} r="9" fill=${css(t.c)} stroke="var(--ink)" strokeWidth="3" />`}
      </svg>
      <p className="cgv8-say">${t ? `On screen: ${yes(inside(t.p, GRGB))}   |   In print: ${yes(inside(t.p, GCMYK))}` : i ? 'smaller, with more sides' : 'a triangle: three primaries'}</p></${Fg}>`;
  }

  /* ── section 7: hue is the angle, saturation the distance from the centre, value the brightness ── */
  const hsv = (h, s, v) => { const f = n => { const k = (n + h / 60) % 6; return v - v * s * Math.max(0, Math.min(k, 4 - k, 1)); }; return [f(5), f(3), f(1)]; };
  function Disk({ h, s, v, on }) {
    const a = h * Math.PI / 180, ref = useRef(null);
    const hit = e => { if (!on || !ref.current) return; const r = ref.current.getBoundingClientRect(), x = (e.clientX - r.left - r.width / 2) / (r.width / 2), y = (r.top + r.height / 2 - e.clientY) / (r.height / 2); on(Math.round((Math.atan2(y, x) * 180 / Math.PI + 360) % 360) % 360, Math.min(1, Math.round(Math.hypot(x, y) * 100) / 100)); };
    const bg = `linear-gradient(rgba(0,0,0,${1 - v}), rgba(0,0,0,${1 - v})), radial-gradient(closest-side, #fff, rgba(255,255,255,0)), conic-gradient(from 90deg, #f00, #f0f, #00f, #0ff, #0f0, #ff0, #f00)`;
    return html`<div style=${{ position: 'relative', width: '206px', height: '186px' }}>
      ${[0, 60, 120, 180, 240, 300].map(d => html`<span key=${d} style=${{ position: 'absolute', left: 103 + 90 * Math.cos(d * Math.PI / 180) + 'px', top: 93 - 86 * Math.sin(d * Math.PI / 180) + 'px', transform: 'translate(-50%,-50%)', font: '700 .75rem/1 var(--mono)' }}>${d}°</span>`)}
      <div ref=${ref} className="cgv8-disk" style=${{ position: 'absolute', left: '28px', top: '18px', background: bg, cursor: on ? 'crosshair' : null }} onPointerDown=${hit}><i style=${{ left: 50 + 50 * s * Math.cos(a) + '%', top: 50 - 50 * s * Math.sin(a) + '%' }}></i></div></div>`;
  }
  const HsvRow = ({ h, s, v, on }) => { const c = hsv(h, s, v); return html`<div><div style=${{ display: 'flex', gap: '4px', alignItems: 'center', justifyContent: 'center' }}><${Disk} h=${h} s=${s} v=${v} on=${on} /><div className="cgv8-sw" style=${{ background: css(c), color: inkOn(c), minHeight: '104px', width: '60px', flex: '0 0 60px' }}><span>H ${h}°<br />S ${Math.round(s * 100)}%<br />V ${Math.round(v * 100)}%</span></div></div>
    <p className="cgv8-say" style=${{ minHeight: '24px', marginTop: '2px' }}>RGB = ${tri(c)}</p></div>`; };
  const TURN = [
    { v: [0, 1, 1], en: '<b>Hue 0°</b>, full saturation, full value: pure red.', ar: 'الـ <b>hue بصفر</b> والباقي كامل: أحمر صافي.' },
    { v: [120, 1, 1], en: 'Turn the <b>hue</b> to 120°: green. Only the kind of colour changed.', ar: 'لفّينا الـ <b>hue</b> لـ 120 درجة: أخضر. نوع اللون بس اللي اتغير.' },
    { v: [240, 1, 1], en: 'Hue 240°: blue. The primaries are 120° apart.', ar: 'عند 240 درجة: أزرق. بين كل لون أساسي والتاني 120 درجة.' },
    { v: [240, 0.3, 1], en: 'Lower the <b>saturation</b> to 30%: the point moves to the centre and the colour is <b>faded</b>.', ar: 'قللنا الـ <b>saturation</b> لـ <bdi dir="ltr">30%</bdi>: النقطة قربت من النص واللون بقى <b>باهت</b>.' },
    { v: [240, 1, 0.4], en: 'Saturation back to 100%, <b>value</b> 40%: the whole slice gets darker.', ar: 'رجّعنا الـ saturation كاملة والـ <b>value</b> بقت <bdi dir="ltr">40%</bdi>: القطاع كله غمق.' },
    { v: [240, 1, 0], en: 'Value 0: <b>black</b> for every hue (‡).', ar: 'لما الـ value تبقى صفر: <b>أسود</b> مع أي hue (‡).' }];
  function HsvWalk({ ar, tabs }) {
    const [i, ctl] = useSteps(TURN.length, 3800), [h, s, v] = TURN[i].v;
    return html`<${Fg} ar=${ar} steps=${TURN} i=${i} ctl=${ctl}>${tabs}<${HsvRow} h=${h} s=${s} v=${v} /></${Fg}>`;
  }
  function HsvPick({ ar, tabs }) {
    const [p, setP] = useState([30, 0.8]), [v, setV] = useState(1);
    return html`<${Fg} ar=${ar} steps=${[{ en: 'The HSV colour picker: set V, then tap the disk. Angle = hue, distance = saturation.', ar: 'ده الـ HSV picker: حدد الـ V وبعدين دوس على القرص. الزاوية هي الـ hue والبعد هو الـ saturation.' }]} i=${0}>${tabs}<${HsvRow} h=${p[0]} s=${p[1]} v=${v} on=${(h, s) => setP([h, s])} />
      <${Range} l="H" v=${p[0]} max="359" on=${x => setP([x, p[1]])} aria="Hue in degrees" /><${Range} l="S" v=${Math.round(p[1] * 100)} max="100" on=${x => setP([p[0], x / 100])} aria="Saturation in percent" /><${Range} l="V" v=${Math.round(v * 100)} max="100" on=${x => setV(x / 100)} aria="Value in percent" /></${Fg}>`;
  }
  function HsvFig({ ar }) {
    const [k, setK] = useState(0), tabs = html`<${Tabs} items=${['Turn the dials', 'Pick a colour']} v=${k} set=${setK} />`;
    return k ? html`<${HsvPick} ar=${ar} tabs=${tabs} />` : html`<${HsvWalk} ar=${ar} tabs=${tabs} />`;
  }

  /* ── section 9: the same colour, once with light and once with ink ── */
  const GOAL = [['Orange', [1, 0.5, 0]], ['Green', G], ['White', W], ['Black', K0]];
  function RaceRun({ ar, g, tabs }) {
    const rgb = g[1], cmy = rgb.map(v => 1 - v), D = s => '<bdi dir="ltr">' + s + '</bdi>', L = ['R', 'G', 'B'], I = ['C', 'M', 'Y'], N = ['red', 'green', 'blue'], NA = ['الأحمر', 'الأخضر', 'الأزرق'];
    const steps = [{ en: 'One goal, two starts: the screen is <b>black</b> (no light), the paper is <b>white</b>.', ar: 'هدف واحد وبدايتين: الشاشة <b>سودا</b> (مفيش ضوء)، والورقة <b>بيضا</b>.' }].concat(L.map((l, k) => ({
      en: `The ${N[k]} part: the screen <b>adds</b> ${l} = ${f2(rgb[k])}. The paper <b>takes away</b> with ${I[k]} = 1 - ${f2(rgb[k])} = ${f2(cmy[k])}.` + (k === 2 ? (same(rgb, K0) ? ' In practice <b>K</b> ink prints the black.' : ' Same colour at the end.') : ''),
      ar: `الجزء بتاع <b>${NA[k]}</b>: الشاشة <b>بتزوّد</b> ضوء والورقة <b>بتشيل</b> بالحبر:<br>${D(`${l} = ${f2(rgb[k])} , ${I[k]} = ${f2(cmy[k])}`)}` + (k === 2 ? (same(rgb, K0) ? '<br>وعمليًا الأسود بيتطبع بحبر <b>K</b>.' : '<br>وفي الآخر نفس اللون.') : '') })));
    const [i, ctl] = useSteps(4, 4200), scr = rgb.map((v, k) => k < i ? v : 0), pap = cmy.map((v, k) => k < i ? 1 - v : 1);
    const col = (h, sub, c, names, vals, cols) => html`<div><p style=${{ textAlign: 'center' }}><b>${h}</b><br />${sub}</p><div className="cgv8-sw" style=${{ background: css(c), color: inkOn(c), minHeight: '74px', margin: '5px 0' }}>${i === 0 ? 'start' : i === 3 ? 'done' : ''}</div>
      <div className="cgv8-g" style=${{ gridTemplateColumns: 'repeat(3, 1fr)', gap: '4px' }}>${names.map((n, k) => html`<div key=${n} className="cgv8-sw" style=${{ background: k < i ? css(cols[k]) : 'var(--paper)', color: k < i ? inkOn(cols[k]) : 'var(--graphite)', padding: '2px 0' }}><span>${n}<br />${k < i ? f2(vals[k]) : '?'}</span></div>`)}</div></div>`;
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>${tabs}<div className="cgv8-g" style=${{ gridTemplateColumns: '1fr 1fr', gap: '12px' }}>${col('Screen: RGB', 'adds light', scr, L, rgb, [R, G, B])}${col('Paper: CMY', 'takes light away', pap, I, cmy, [C, M, Y])}</div></${Fg}>`;
  }
  function Race({ ar }) {
    const [k, setK] = useState(0);
    return html`<${RaceRun} key=${k} ar=${ar} g=${GOAL[k]} tabs=${html`<${Tabs} items=${GOAL.map(g => g[0])} v=${k} set=${setK} />`} />`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'cg-8-mix': Mix, 'cg-8-cube': CubeFig, 'cg-8-levels': Levels, 'cg-8-to-cmy': ToCmy, 'cg-8-ink': InkFig, 'cg-8-gamut': Gamut, 'cg-8-hsv': HsvFig, 'cg-8-compare': Race });
})();

/* ── part L9 ── */
// Computer Graphics visuals, Lecture 9 (labs: Godot and GDScript): parent and children + one scene file with many instances, delta on slow and fast screens, the coin signal,
// the jump (gravity, is_on_floor), coyote time and jump buffer, pixel to cell + terrains, parallax with camera limits, the enemy's states, and the inventory as data and view.
// Everything shown is computed here from the numbers of the lab.
(function () {
  const { useState } = React;
  const { html, Cap, Bar, useSteps } = window.FIGKIT;
  const CSS = `
.cgv9-w{ max-width:440px; margin:0 auto; color:var(--ink); display:grid; gap:8px; } .cgv9-w > *{ min-width:0; }
.cgv9-tabs{ display:flex; gap:4px; } .cgv9-tabs button{ flex:1 1 auto; min-width:0; font:700 .78rem/1.15 var(--body); min-height:34px; padding:4px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.cgv9-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; } .cgv9-tabs button:disabled{ opacity:.4; cursor:default; }
.cgv9-seg{ display:grid; grid-template-columns:92px minmax(0,1fr); gap:6px; align-items:center; font:600 .78rem/1.2 var(--body); } .cgv9-seg .cgv9-tabs button{ min-height:31px; }
.cgv9-sl{ display:grid; grid-template-columns:104px minmax(0,1fr); gap:6px; align-items:center; font:700 .78rem/1.2 var(--mono); } .cgv9-sl input{ width:100%; min-width:0; margin:0; accent-color:var(--fig-k); height:26px; }
.cgv9-code{ margin:0; font:500 .78rem/1.42 var(--mono); font-variant-ligatures:none; background:var(--paper); border:1.5px solid var(--line); border-radius:8px; padding:4px 0; white-space:pre; overflow:hidden; }
.cgv9-code > div{ padding:0 7px; border-left:4px solid transparent; min-height:1.42em; } .cgv9-code > div.cgv9-on{ background:color-mix(in srgb, var(--fig-k) 22%, var(--paper)); border-color:var(--fig-k); font-weight:700; } .cgv9-code > div.cgv9-dim{ opacity:.45; }
.cgv9-ver{ border-radius:8px; border:2px solid var(--line); background:var(--paper); padding:5px 9px; font:700 .82rem/1.3 var(--body); } .cgv9-ver.cgv9-ok{ border-color:var(--ok); } .cgv9-ver.cgv9-no{ border-color:var(--pen); }
.cgv9-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; } .cgv9-two > *{ min-width:0; }
.cgv9-bx{ border:1.8px solid var(--graphite); border-radius:9px; background:var(--paper); padding:5px 7px 6px; font:600 .78rem/1.42 var(--mono); min-width:0; } .cgv9-bx > b{ display:block; font:800 .8rem/1.3 var(--body); color:var(--fig-k); } .cgv9-bx.cgv9-hot{ border-color:var(--fig-k); box-shadow:0 0 0 1.5px var(--fig-k); } .cgv9-bx.cgv9-gone{ border-style:dashed; opacity:.5; }
.cgv9-bx i{ display:block; font-style:normal; border-radius:5px; padding:0 3px; } .cgv9-bx i.cgv9-chg{ background:color-mix(in srgb, var(--fig-k) 24%, var(--paper)); }
.fig-stage .cgv9-svg{ display:block; width:100%; max-width:380px; height:auto; margin:0 auto; border:1.5px solid var(--line); border-radius:8px; background:var(--paper); box-sizing:border-box; } .cgv9-svg text{ font:600 14px/1 var(--body); fill:var(--ink); }
.cgv9-svg .cgv9-ln{ fill:none; stroke:var(--fig-k); stroke-width:2.4; } .cgv9-svg .cgv9-g{ fill:none; stroke:var(--line); stroke-width:1; } .cgv9-svg .cgv9-ink{ fill:none; stroke:var(--graphite); stroke-width:1.8; } .cgv9-svg .cgv9-k{ fill:var(--fig-k); } .cgv9-svg .cgv9-soft{ fill:color-mix(in srgb, var(--fig-k) 22%, var(--paper)); } .cgv9-svg .cgv9-gr{ fill:var(--graphite); } .cgv9-svg .cgv9-p{ fill:var(--pen); } .cgv9-svg .cgv9-pl{ fill:none; stroke:var(--pen); stroke-width:2; stroke-dasharray:5 4; }
.cgv9-tree{ display:grid; gap:3px; } .cgv9-tree button{ display:flex; justify-content:space-between; gap:6px; text-align:left; font:600 .78rem/1.2 var(--mono); padding:4px 8px; min-height:28px; border:1.5px solid var(--line); border-radius:7px; background:var(--paper); color:var(--ink); cursor:pointer; } .cgv9-tree button[aria-pressed="true"]{ border-color:var(--fig-k); box-shadow:0 0 0 1.5px var(--fig-k); }
.cgv9-lvl{ display:flex; flex-wrap:wrap; gap:6px; min-height:34px; align-items:center; } .cgv9-lvl span{ width:30px; height:30px; border-radius:8px 8px 4px 4px; display:grid; place-items:center; color:#fff; font:800 .82rem/1 var(--mono); }
.cgv9-btns{ display:flex; flex-wrap:wrap; gap:6px; }
.cgv9-grid{ display:grid; grid-template-columns:repeat(8, 32px); justify-content:center; background:var(--line); gap:1px; padding:1px; width:max-content; margin:0 auto; } .cgv9-grid button{ width:32px; height:32px; padding:0; border:0 solid var(--ok); background:var(--paper); color:var(--ink); font:800 .8rem/1 var(--mono); cursor:pointer; box-sizing:border-box; } .cgv9-grid button[aria-pressed="true"]{ background:color-mix(in srgb, var(--fig-k) 28%, var(--paper)); }
.cgv9-st{ display:grid; grid-template-columns:repeat(3, 1fr); gap:5px; } .cgv9-st span{ text-align:center; font:700 .78rem/1 var(--mono); padding:8px 2px; border:1.5px solid var(--line); border-radius:8px; background:var(--paper); } .cgv9-st span.cgv9-on{ background:var(--fig-s); border-color:transparent; color:#fff; } .cgv9-st span.cgv9-nx{ border-style:dashed; border-color:var(--fig-k); }
.cgv9-inv{ display:grid; grid-template-columns:repeat(5, 1fr); gap:4px; } .cgv9-inv span{ height:38px; border:1.5px solid var(--line); border-radius:7px; background:var(--paper); display:grid; place-items:center; font:700 .75rem/1.1 var(--body); text-align:center; } .cgv9-inv span.cgv9-full{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 16%, var(--paper)); }
`;
  if (!document.getElementById('cgv9-css')) { const s = document.createElement('style'); s.id = 'cgv9-css'; s.textContent = CSS; document.head.appendChild(s); }
  const cx = (...a) => a.filter(Boolean).join(' ');
  const c = s => `<bdi dir="ltr"><code>${s}</code></bdi>`, b = s => `<bdi dir="ltr">${s}</bdi>`;   // code and signed numbers inside Arabic
  const r = (x, d = 0) => { const s = (Math.round(x * 10 ** d) / 10 ** d).toFixed(d); return /^-0(\.0*)?$/.test(s) ? s.slice(1) : s; };
  const Tabs = ({ list, i, set, label }) => html`<div className="cgv9-tabs" role="group" aria-label=${label}>${list.map((x, j) => html`<button key=${j} aria-pressed=${String(i === j)} onClick=${() => set(j)}>${x}</button>`)}</div>`;
  const Seg = p => html`<div className="cgv9-seg"><span>${p.label}</span><${Tabs} ...${p} /></div>`;
  const Slide = ({ label, v, set, min, max, step = 1, name }) => html`<label className="cgv9-sl"><span>${label}</span><input type="range" aria-label=${name} min=${min} max=${max} step=${step} value=${v} onChange=${e => set(+e.target.value)} /></label>`;
  const Code = ({ lines, on = [], dim = [] }) => html`<div className="cgv9-code">${lines.map((l, j) => html`<div key=${j} className=${cx(on.includes(j) && 'cgv9-on', dim.includes(j) && 'cgv9-dim')}>${l}</div>`)}</div>`;
  const Ver = ({ ok, children }) => html`<div className=${cx('cgv9-ver', ok ? 'cgv9-ok' : 'cgv9-no')}>${ok ? '✓ ' : '✗ '}${children}</div>`;
  const Bx = ({ name, f, chg = [], hot, gone }) => html`<div className=${cx('cgv9-bx', hot && 'cgv9-hot', gone && 'cgv9-gone')}><b>${name}</b>${f.map((x, j) => html`<i key=${j} className=${chg.includes(j) ? 'cgv9-chg' : ''}>${x}</i>`)}</div>`;
  const Frame = ({ en, ar, showAr, bar, children }) => html`<figure className="fig"><div className="fig-stage"><div className="cgv9-w" dir="ltr">${children}</div></div><${Cap} en=${en} ar=${ar} showAr=${showAr} />${bar}</figure>`;

  /* ── section 1: the parent carries its children; one scene file, many instances ── */
  const KIDS = [['Sprite2D', 0, -8], ['CollisionShape2D', 0, 0], ['Camera2D', 40, -20]];
  const COL = [['orange', '#b45309'], ['blue', '#1d4ed8'], ['green', '#15803d']];
  function Tree({ ar }) {
    const [tab, setTab] = useState(0), [sel, setSel] = useState(0), [p, setP] = useState([80, 70]), [k, setK] = useState(KIDS.map(x => [x[1], x[2]])), [col, setCol] = useState(0), [n, setN] = useState(3);
    const g = k.map(q => [p[0] + q[0], p[1] + q[1]]);
    const move = d => { if (sel === 0) setP([Math.max(30, Math.min(230, p[0] + d)), p[1]]); else setK(k.map((q, j) => j === sel - 1 ? [Math.max(-60, Math.min(60, q[0] + d)), q[1]] : q)); };
    if (tab) return html`<${Frame} showAr=${ar} en=${`One file was edited, and <b>${n + 2} enemies</b> in two levels show it. An instance is only a light reference to <code>Enemy.tscn</code>.`} ar=${`اتعدل ملف واحد، و<b>${n + 2} أعداء</b> في اتنين levels اتغيروا معاه. كل instance مجرد reference خفيف للملف ${c('Enemy.tscn')}.`}>
      <${Tabs} list=${['Move the parent', 'Edit once, update all']} i=${tab} set=${setTab} label="Part" />
      <${Seg} label="Enemy.tscn" list=${COL.map(x => x[0])} i=${col} set=${setCol} />
      ${[['Level1.tscn', n], ['Level2.tscn', 2]].map(([t, m]) => html`<div key=${t} className="cgv9-bx"><b>${t}</b><div className="cgv9-lvl">${Array.from({ length: m }, (_, j) => html`<span key=${j} style=${{ background: COL[col][1] }}>E</span>`)}</div></div>`)}
      <div className="cgv9-btns"><button className="fig-btn" disabled=${n >= 6} onClick=${() => setN(n + 1)}>+ Instance in Level1</button><button className="fig-btn" onClick=${() => { setN(3); setCol(0); }}>↻ Reset</button></div></${Frame}>`;
    return html`<${Frame} showAr=${ar} en=${sel === 0 ? '<b>Move Player</b>: all three children go with it, because each child position is counted from its parent ‡.' : `<b>Move ${KIDS[sel - 1][0]}</b>: only this child moves. Player and the other children stay.`} ar=${sel === 0 ? '<b>حرك الـ Player</b>: التلات children بيتحركوا معاه، لأن مكان كل child محسوب من الـ parent ‡.' : `<b>حرك الـ ${KIDS[sel - 1][0]}</b>: الـ child ده بس اللي بيتحرك، والباقي ثابت مكانه.`}>
      <${Tabs} list=${['Move the parent', 'Edit once, update all']} i=${tab} set=${setTab} label="Part" />
      <div className="cgv9-tree" role="group" aria-label="Scene tree">${[['Player', p], ...KIDS.map((x, j) => ['└ ' + x[0], g[j]])].map(([t, q], j) => html`<button key=${j} aria-pressed=${String(sel === j)} onClick=${() => setSel(j)}><span>${t}</span><span>(${q[0]}, ${q[1]})</span></button>`)}</div>
      <svg className="cgv9-svg" viewBox="0 0 300 110" role="img" aria-label="The player in the viewport"><path className="cgv9-ink" d="M0 98H300" /><rect className="cgv9-soft" x=${g[0][0] - 14} y=${g[0][1] - 14} width="28" height="42" rx="6" /><circle className="cgv9-k" cx=${g[0][0]} cy=${g[0][1] - 4} r="7" /><rect className="cgv9-ln" x=${g[1][0] - 17} y=${g[1][1] - 26} width="34" height="54" rx="17" /><rect className="cgv9-pl" x=${Math.max(2, g[2][0] - 75)} y=${g[2][1] - 42} width=${Math.min(298, g[2][0] + 75) - Math.max(2, g[2][0] - 75)} height="86" /><circle className="cgv9-p" cx=${p[0]} cy=${p[1]} r="3" /></svg>
      <div className="cgv9-btns"><button className="fig-btn" onClick=${() => move(-10)}>‹ x - 10</button><button className="fig-btn" onClick=${() => move(10)}>x + 10 ›</button><button className="fig-btn" onClick=${() => { setP([80, 70]); setK(KIDS.map(x => [x[1], x[2]])); setSel(0); }}>↻ Reset</button></div></${Frame}>`;
  }

  /* ── section 3: one second on a slow and on a fast screen ── */
  const FPS = [10, 25, 50, 100], SPD = 200, PER = 4;
  function Delta({ ar }) {
    const [f, setF] = useState(2), [ms, setMs] = useState(1000), fps = FPS[f], d = 1 / fps, n = Math.floor(ms / 1000 * fps + 1e-9), A = SPD * d, a = n * A, z = n * PER, X = v => 14 + v * .68;
    const lane = (y, step, end) => html`<g><path className="cgv9-g" d=${`M14 ${y}H286`} />${Array.from({ length: n + 1 }, (_, j) => html`<circle key=${j} className="cgv9-soft" cx=${X(j * step)} cy=${y} r="3" />`)}<circle className="cgv9-k" cx=${X(end)} cy=${y} r="8" /></g>`;
    return html`<${Frame} showAr=${ar} en=${`${fps} fps: delta = ${d} s. With delta each frame moves ${A} px, so one second is always <b>200 px</b>. Without it, one second gives <b>${fps * PER} px</b>: the speed depends on the machine.`} ar=${`بمعدل ${b(fps + ' fps')} الـ delta بتساوي ${b(d + ' s')}. لما نضرب فيها، كل frame بيتحرك ${b(A + ' px')} والثانية دايمًا <b>${b('200 px')}</b>. ومن غيرها الثانية بتدي <b>${b(fps * PER + ' px')}</b>، يعني السرعة على حسب الجهاز.`}>
      <${Seg} label="Frames / s" list=${FPS} i=${f} set=${setF} />
      <${Slide} label=${`t = ${r(ms / 1000, 2)} s`} name="Time" min=${0} max=${1000} step=${20} v=${ms} set=${setMs} />
      <svg className="cgv9-svg" viewBox="0 0 300 152" role="img" aria-label="Two objects moving"><path className="cgv9-pl" d=${`M${X(200)} 6V146`} /><text x="10" y="20">x += 200 * delta</text>${lane(44, A, a)}<text x="290" y="70" textAnchor="end">${n} frames: ${r(a)} px</text><text x="10" y="96">x += 4</text>${lane(118, PER, z)}<text x="290" y="144" textAnchor="end">${n} frames: ${z} px</text></svg></${Frame}>`;
  }

  /* ── section 3: the coin and the player ── */
  const CO = ['# Coin.gd', 'signal collected(value)', 'func _on_body_entered(body):', "  emit_signal('collected', 10)", '  queue_free()', '# Player.gd, in _ready():', 'coin.collected.connect(', '  _on_coin_collected)', 'func _on_coin_collected(val):', '  score += val'];
  function Signal({ ar }) {
    const [con, setCon] = useState(0), ok = con === 0;
    const ST = [
      { on: [1], en: '<b>Declare.</b> The coin says: I can send a message called collected, with one value.', ar: '<b>التعريف.</b> العملة بتقول: أقدر أبعت رسالة اسمها collected ومعاها قيمة.' },
      { on: ok ? [6, 7] : [], en: ok ? '<b>Connect.</b> The player asks to be told. The coin is not changed at all.' : 'The connect line is missing. Nobody asked to be told.', ar: ok ? '<b>التوصيل.</b> الـ player طلب إنه يتبلغ، والعملة متغيرش فيها حاجة.' : 'سطر الـ connect مش موجود، يعني محدش طلب يتبلغ.' },
      { on: [2, 3], en: '<b>Emit.</b> A body touched the coin, so it sends collected with 10.', ar: '<b>الإرسال.</b> جسم لمس العملة، فبعتت collected ومعاها 10.' },
      { on: ok ? [8, 9] : [], sc: ok ? 10 : 0, en: ok ? 'The connected function runs with val = 10. <b>score = 0 + 10 = 10</b>.' : 'Nobody is connected, so no function runs. The score stays 0, and there is <b>no error</b> ‡.', ar: ok ? `الـ function المتوصلة اشتغلت والـ val بـ 10، فالـ <b>score بقى 10</b>.` : 'محدش متوصل، فمفيش function اشتغلت. الـ score فضل صفر و<b>من غير error</b> ‡.' },
      { on: [4], sc: ok ? 10 : 0, gone: 1, en: '<b>queue_free()</b> removes the coin. The player never notices, because the coin never needed to know it.', ar: `الـ ${c('queue_free()')} مسحت العملة. الـ player مش متأثر، لأن العملة أصلًا متعرفوش.` }];
    const [i, ctl] = useSteps(ST.length, 3200), s = ST[i];
    return html`<${Frame} showAr=${ar} en=${s.en} ar=${s.ar} bar=${html`<${Bar} steps=${ST} i=${i} ctl=${ctl} />`}>
      <${Seg} label="connect line" list=${['written', 'missing']} i=${con} set=${setCon} />
      <${Code} lines=${CO} on=${s.on} dim=${ok ? [] : [6, 7]} />
      <div className="cgv9-two"><${Bx} name="Coin" f=${[s.gone ? 'removed' : i === 2 ? 'sends 10 →' : 'waiting']} hot=${i === 0 || i === 2} chg=${i === 2 ? [0] : []} gone=${!!s.gone} /><${Bx} name="Player" f=${['score = ' + (s.sc || 0)]} hot=${ok && (i === 1 || i === 3)} chg=${i === 3 && ok ? [0] : []} /></div></${Frame}>`;
  }

  /* ── section 5: the jump, from the numbers of the code ── */
  const G = 980, PRESS2 = .5;
  // flight as pieces [start time, start height, upward speed]; the second press counts only if nobody checks the floor
  const flight = (J, check) => { const v = -J; if (v <= 0) return { P: [], land: 0, at: () => [0, 0] };
    const P = [[0, 0, v]], h1 = v * PRESS2 - G * PRESS2 ** 2 / 2; if (!check && h1 > 0) P.push([PRESS2, h1, v]);
    const q = P[P.length - 1], land = q[0] + (q[2] + Math.sqrt(q[2] ** 2 + 2 * G * q[1])) / G;
    return { P, land, at: t => { if (t >= land) return [0, 0]; const s = P.filter(x => x[0] <= t).pop(), u = t - s[0]; return [s[1] + s[2] * u - G * u * u / 2, -(s[2] - G * u)]; } }; };
  const JV = [-300, -450, 450];
  function Jump({ ar }) {
    const [j, setJ] = useState(1), [ck, setCk] = useState(0), [ms, setMs] = useState(460), J = JV[j], F = flight(J, ck === 0), t = ms / 1000, [h, vy] = F.at(t), air = h > 0, TM = 1.7;
    const X = u => 34 + u * 155, Y = m => 152 - m * .62, pts = F.P.length ? Array.from({ length: 103 }, (_, k) => k / 60).filter(u => u <= F.land).concat(F.land).map(u => `${r(X(u), 1)},${r(Y(F.at(u)[0]), 1)}`).join(' ') : '';
    const last = F.P[F.P.length - 1], peak = last ? last[1] + last[2] ** 2 / (2 * G) : 0, dbl = F.P.length > 1;
    const T = J > 0 ? ['A positive speed points <b>down</b>, because y grows downward. The player only pushes into the floor: no jump.', 'السرعة الموجبة معناها <b>لتحت</b>، لأن الـ y بيزيد لتحت. الـ player بيزق في الأرض ومش هينط.']
      : dbl ? [`Without the floor check, the second press at 0.5 s jumps <b>in the air</b>. Top: ${r(peak)} px. This is the double-jump bug.`, `من غير ما نسأل على الأرض، الضغطة التانية عند ${b('0.5 s')} نطت <b>وهو في الهوا</b>. أعلى نقطة ${b(r(peak) + ' px')}. ده الـ double jump.`]
      : [`Top after ${-J} / 980 = <b>${r(-J / G, 2)} s</b>, at ${-J}² / (2 × 980) = <b>${r(peak)} px</b>. The second press at 0.5 s is refused: not on the floor.`, `أعلى نقطة بعد <b>${b(r(-J / G, 2) + ' s')}</b> على ارتفاع <b>${b(r(peak) + ' px')}</b>. والضغطة التانية عند ${b('0.5 s')} اترفضت لأنه مش على الأرض.`];
    return html`<${Frame} showAr=${ar} en=${T[0]} ar=${T[1]}>
      <${Seg} label="JUMP_VELOCITY" list=${JV} i=${j} set=${setJ} /><${Seg} label="is_on_floor()" list=${['checked', 'not checked']} i=${ck} set=${setCk} />
      <svg className="cgv9-svg" viewBox="0 0 300 172" role="img" aria-label="Height of the player over time">${[1, 2, 3, 4, 5, 6].map(k => html`<path key=${k} className="cgv9-g" d=${`M34 ${Y(k * 32)}H296`} />`)}${[2, 4, 6].map(k => html`<text key=${k} x="30" y=${Y(k * 32) + 5} textAnchor="end">${k * 32}</text>`)}<path className="cgv9-ink" d="M34 152H296" />
        ${pts && html`<polyline className="cgv9-ln" points=${pts} />`}<path className="cgv9-pl" d=${`M${X(PRESS2)} 14V152`} /><text x=${X(PRESS2) + 4} y="168">0.5 s: 2nd press</text><rect className="cgv9-k" x=${X(t) - 6} y=${Y(h) - 14} width="12" height="14" rx="4" /></svg>
      <${Slide} label=${`t = ${r(t, 2)} s`} name="Time" min=${0} max=${TM * 1000} step=${20} v=${ms} set=${setMs} />
      <div className="cgv9-two"><${Bx} name="velocity.y" f=${[r(vy) + ' px/s']} chg=${air ? [0] : []} /><${Bx} name="height" f=${[r(h) + ' px, ' + (air ? 'in the air' : 'on floor')]} /></div></${Frame}>`;
  }

  /* ── section 6: coyote time and jump buffer, counted in physics steps of 1/60 s ── */
  function Coyote({ ar }) {
    const [tab, setTab] = useState(0), [n, setN] = useState(6), W = 9, left = Math.max(0, W - n), ok = tab ? n <= W : n < W, ms = r(n * 1000 / 60);   // the timer in sixtieths: 0.15 s = 9 steps
    const pos = k => [k * SPD / 60, G * (k / 60) ** 2 / 2], sc = 2.6;
    const pt = tab ? pos(-n) : pos(n);
    const C = tab === 0
      ? [n === 0 ? 'Still on the floor: the timer is full, 0.15 s.' : ok ? `${n} steps (${ms} ms) after the ledge the timer still has ${r(left / 60, 3)} s. <b>The jump is allowed.</b>` : `${n} steps (${ms} ms) after the ledge the timer is used up. <b>Too late</b>, he falls.`,
        n === 0 ? `لسه على الأرض، فالـ timer مليان ${b('0.15 s')}.` : ok ? `بعد الحافة بـ ${n} خطوات (${b(ms + ' ms')}) لسه في الـ timer ${b(r(left / 60, 3) + ' s')}. <b>النطة مسموحة.</b>` : `بعد الحافة بـ ${n} خطوة (${b(ms + ' ms')}) الـ timer خلص. <b>اتأخر</b> وهيقع.`]
      : [n === 0 ? 'Pressed exactly on landing: a normal jump.' : ok ? `Pressed ${ms} ms <b>before</b> landing. The press is remembered and done on landing.` : `Pressed ${ms} ms before landing: longer than the 150 ms memory. The press is forgotten.`,
        n === 0 ? 'داس لحظة ما لمس الأرض: نطة عادية.' : ok ? `داس <b>قبل</b> ما ينزل بـ ${b(ms + ' ms')}. الضغطة اتسجلت وهتتنفذ أول ما يلمس الأرض.` : `داس قبل ما ينزل بـ ${b(ms + ' ms')}، أطول من ذاكرة الـ ${b('150 ms')}، فالضغطة اتنست.`];
    return html`<${Frame} showAr=${ar} en=${C[0]} ar=${C[1]}>
      <${Tabs} list=${['Coyote time', 'Jump buffer']} i=${tab} set=${t => { setTab(t); setN(6); }} label="Part" />
      ${tab === 0 ? html`<svg className="cgv9-svg" viewBox="0 0 300 136" role="img" aria-label="Walking off a ledge"><path className="cgv9-soft" d="M0 60H110V136H0Z" /><path className="cgv9-ink" d="M0 60H110V136" />${Array.from({ length: 15 }, (_, k) => { const q = pos(k); return html`<circle key=${k} className=${k < W ? 'cgv9-k' : 'cgv9-gr'} cx=${110 + q[0] * sc} cy=${54 + q[1] * sc} r=${k === n ? 8 : 3} />`; })}<text x="8" y="100">floor</text><text x="150" y="22">pressed here: step ${n}</text><path className="cgv9-ln" d=${`M${110 + pt[0] * sc} 28V${44 + pt[1] * sc}`} /></svg>`
      : html`<svg className="cgv9-svg" viewBox="0 0 300 130" role="img" aria-label="Pressing before landing"><path className="cgv9-ink" d="M0 112H300" />${Array.from({ length: 15 }, (_, k) => { const u = 14 - k, y = 106 - (106 - 30) * (1 - (k / 14) ** 2); return html`<circle key=${k} className=${u <= W ? 'cgv9-k' : 'cgv9-gr'} cx=${30 + k * 17} cy=${y} r=${u === n ? 8 : 3} />`; })}<text x="292" y="22" textAnchor="end">pressed ${n} steps early</text><text x="262" y="128" textAnchor="middle">lands</text></svg>`}
      <${Slide} label=${`step ${n} of 14`} name="Step of the press" min=${0} max=${14} v=${n} set=${setN} />
      <${Code} lines=${tab === 0 ? [`coyote_timer = ${r(left / 60, 3)}`, `can_jump = ${n === 0} or ${left > 0}`] : [`waited = ${r(n / 60, 3)} s`, `waited <= 0.15 is ${ok}`]} on=${[1]} />
      <${Ver} ok=${ok}>${ok ? (tab ? 'Jump on landing' : 'Jump') : 'No jump'}</${Ver}></${Frame}>`;
  }

  /* ── section 7: pixel to cell and back; terrains choose the picture ── */
  const TS = 32, NC = 8, NR = 5, P0 = [[2, 2], [3, 2], [4, 2], [2, 3], [3, 3], [4, 3], [2, 4], [3, 4], [4, 4]].map(q => q[1] * NC + q[0]);
  function Tiles({ ar }) {
    const [tab, setTab] = useState(0), [x, setX] = useState(170), [y, setY] = useState(100), [on, setOn] = useState(P0);
    const cxx = Math.floor(x / TS), cy = Math.floor(y / TS), m = [cxx * TS + TS / 2, cy * TS + TS / 2];
    const head = html`<${Tabs} list=${['Pixel to cell', 'Terrains']} i=${tab} set=${setTab} label="Part" />`;
    if (!tab) return html`<${Frame} showAr=${ar} en=${`Divide by 32 and drop the fraction: cell <b>(${cxx}, ${cy})</b>. The way back gives the <b>center</b> of the cell, not your pixel: (${m[0]}, ${m[1]}).`} ar=${`اقسم على 32 وارمي الكسر، تطلع الخلية <b>${b(`(${cxx}, ${cy})`)}</b>. والرجوع بيديك <b>نص</b> الخلية مش البكسل بتاعك: ${b(`(${m[0]}, ${m[1]})`)}.`}>${head}
      <svg className="cgv9-svg" viewBox="0 0 300 186" role="img" aria-label="Grid of tiles">${Array.from({ length: NC }, (_, i) => html`<text key=${i} x=${38 + i * TS} y="16" textAnchor="middle">${i}</text>`)}${Array.from({ length: NR }, (_, i) => html`<text key=${i} x="10" y=${43 + i * TS} textAnchor="middle">${i}</text>`)}<rect className="cgv9-soft" x=${22 + cxx * TS} y=${22 + cy * TS} width=${TS} height=${TS} />${Array.from({ length: NC + 1 }, (_, i) => html`<path key=${i} className="cgv9-g" d=${`M${22 + i * TS} 22V${22 + NR * TS}`} />`)}${Array.from({ length: NR + 1 }, (_, i) => html`<path key=${i} className="cgv9-g" d=${`M22 ${22 + i * TS}H${22 + NC * TS}`} />`)}<circle className="cgv9-ln" cx=${22 + m[0]} cy=${22 + m[1]} r="6" /><circle className="cgv9-p" cx=${22 + x} cy=${22 + y} r="4" /></svg>
      <${Slide} label=${'x = ' + x} name="x in pixels" min=${0} max=${255} v=${x} set=${setX} /><${Slide} label=${'y = ' + y} name="y in pixels" min=${0} max=${159} v=${y} set=${setY} />
      <${Code} lines=${[`${x}/32 = ${r(Math.floor(x / 32 * 100) / 100, 2)} -> ${cxx}`, `${y}/32 = ${r(Math.floor(y / 32 * 100) / 100, 2)} -> ${cy}`]} /></${Frame}>`;
    // open sides of a painted cell: up, right, down, left
    const S = new Set(on), has = (i, j) => i >= 0 && j >= 0 && i < NC && j < NR && S.has(j * NC + i), open = q => { const i = q % NC, j = (q - i) / NC; return [!has(i, j - 1), !has(i + 1, j), !has(i, j + 1), !has(i - 1, j)]; };
    const kind = o => { const n = o.filter(Boolean).length; return n === 0 ? 'center' : n === 1 ? 'edge' : n === 2 && o[0] !== o[2] ? 'corner' : 'thin'; }, cnt = {}; on.forEach(q => { const k = kind(open(q)); cnt[k] = (cnt[k] || 0) + 1; });
    return html`<${Frame} showAr=${ar} en="Tap cells to paint or erase. You choose only <b>where</b>; the piece (corner, edge, center) follows from the neighbours, and the neighbours change too." ar="اضغط على الخلايا ترسم أو تمسح. إنت بتختار <b>المكان</b> بس، والقطعة (ركن أو حافة أو نص) بتتحدد من الجيران، والجيران نفسهم بيتغيروا.">${head}
      <div className="cgv9-grid">${Array.from({ length: NC * NR }, (_, q) => { const p = S.has(q), o = p ? open(q) : []; return html`<button key=${q} aria-pressed=${String(p)} aria-label=${`Cell ${q % NC}, ${Math.floor(q / NC)}`} style=${p ? { borderWidth: o.map(z => z ? '4px' : '0').join(' ') } : null} onClick=${() => setOn(p ? on.filter(z => z !== q) : on.concat(q))}>${p ? { center: '', edge: 'E', corner: 'C', thin: 'T' }[kind(o)] : ''}</button>`; })}</div>
      <${Code} lines=${[`corner C: ${cnt.corner || 0}    edge E: ${cnt.edge || 0}`, `center: ${cnt.center || 0}      thin T: ${cnt.thin || 0}`]} />
      <div className="cgv9-btns"><button className="fig-btn" onClick=${() => setOn(P0)}>↻ Reset</button><button className="fig-btn" onClick=${() => setOn([])}>Clear</button></div></${Frame}>`;
  }

  /* ── section 8: parallax and the camera limits ── */
  const LW = 3200, VW = 1280, LAY = [[.1, 'mountains'], [.4, 'hills'], [.7, 'trees'], [1, 'ground']];
  function Parallax({ ar }) {
    const [p, setP] = useState(740), [lim, setLim] = useState(0), want = p - VW / 2, cam = lim === 0 ? Math.max(0, Math.min(LW - VW, want)) : want, k = 300 / VW, clamped = cam !== want;
    const rep = (m, w) => { const s = cam * m * k, a = Math.floor(s / w) - 1; return Array.from({ length: Math.ceil(300 / w) + 3 }, (_, i) => (a + i) * w - s); };   // mirroring: the same picture again and again
    const void0 = Math.max(0, -cam) * k, void1 = Math.max(0, cam + VW - LW) * k;
    const T = void0 || void1 ? ['No limits: the camera shows <b>empty space</b> outside the level (red). Turn the limits on.', 'من غير limits الكاميرا بتعرض <b>فراغ</b> بره الـ level (الأحمر). شغّل الـ limits.']
      : clamped ? [`The player is near the end of the level, so the limit holds the camera at <b>${r(cam)}</b> and the player leaves the center.`, `الـ player قرب من طرف الـ level، فالـ limit وقف الكاميرا عند <b>${b(r(cam))}</b> والـ player ساب النص.`]
      : [`Camera at ${r(cam)} px. Each layer moves camera × Motion Scale: far layers barely move, near layers move most.`, `الكاميرا عند ${b(r(cam) + ' px')}. كل طبقة بتتحرك الكاميرا في الـ Motion Scale: البعيد بالكاد، والقريب أكتر.`];
    return html`<${Frame} showAr=${ar} en=${T[0]} ar=${T[1]}>
      <${Seg} label="Limits 0, 3200" list=${['on', 'off']} i=${lim} set=${setLim} />
      <svg className="cgv9-svg" viewBox="0 0 300 150" role="img" aria-label="What the camera shows">
        ${rep(.1, 150).map((x, i) => html`<path key=${'m' + i} className="cgv9-ink" d=${`M${r(x, 1)} 84l45 -62 38 50 22 -26 45 38`} />`)}
        ${rep(.4, 110).map((x, i) => html`<path key=${'h' + i} className="cgv9-soft" d=${`M${r(x, 1)} 112q55 -58 110 0z`} />`)}
        ${rep(.7, 75).map((x, i) => html`<g key=${'t' + i}><path className="cgv9-gr" d=${`M${r(x + 20, 1)} 126v-14h-10l13 -26 13 26h-10v14z`} /></g>`)}
        ${rep(1, 32 * k * 4).map((x, i) => html`<rect key=${'g' + i} className="cgv9-soft" x=${r(x, 1)} y="126" width=${32 * k * 4 - 2} height="24" />`)}
        <rect className="cgv9-k" x=${r((p - cam) * k - 6, 1)} y="104" width="12" height="22" rx="5" />
        ${void0 > 0 && html`<rect className="cgv9-p" x="0" y="0" width=${void0} height="150" opacity=".55" />`}${void1 > 0 && html`<rect className="cgv9-p" x=${300 - void1} y="0" width=${void1} height="150" opacity=".55" />`}</svg>
      <${Slide} label=${'player ' + p} name="Player x in the level" min=${0} max=${LW} step=${20} v=${p} set=${setP} />
      <${Code} lines=${LAY.map(([m, n]) => `${n.padEnd(10)}${m.toFixed(1)} * ${r(cam)} = ${r(cam * m)}`)} /></${Frame}>`;
  }

  /* ── section 9: the enemy is in one state at a time ── */
  const NEXT = { IDLE: ['PATROL', 'CHASE'], PATROL: ['CHASE'], CHASE: ['ATTACK'], ATTACK: ['CHASE'], HURT: ['CHASE'], DEAD: [] };
  const see = (s, d) => (s === 'IDLE' || s === 'PATROL') && d <= 200 ? see('CHASE', d) : s === 'CHASE' && d < 40 ? 'ATTACK' : s === 'ATTACK' && d >= 40 ? 'CHASE' : s;
  const SAY = {
    IDLE: ['Stands still and waits.', 'واقف مكانه ومستني.'], PATROL: ['Walks at 80 px/s and turns at a wall or at a missing floor. The player is outside the 200 px circle.', `بيمشي بسرعة ${b('80 px/s')} وبيلف عند الحيطة أو لو مفيش أرض. والـ player بره دايرة الـ ${b('200 px')}.`],
    CHASE: ['Runs after the player at 150 px/s. It attacks when the distance is <b>less than 40</b>, so 40 itself is still CHASE.', `بيجري ورا الـ player بسرعة ${b('150 px/s')}. وبيهاجم لما المسافة تبقى <b>أقل من 40</b>، يعني 40 نفسها لسه CHASE.`],
    ATTACK: ['Plays the attack animation. Then it goes back to CHASE.', 'بيشغل حركة الهجوم، وبعدها بيرجع CHASE.'], HURT: ['Plays the hit reaction, then CHASE.', 'بيشغل حركة إنه اتضرب، وبعدها CHASE.'], DEAD: ['Death animation, then <code>queue_free()</code>. No way out of this state.', `حركة الموت، وبعدها ${c('queue_free()')}. الحالة دي مفيش خروج منها.`] };
  function Enemy({ ar }) {
    const [d, setD] = useState(260), [s, setS] = useState('PATROL'), far = s === 'CHASE' && d > 200, X = v => 30 + v * .82;
    const mv = v => { setD(v); setS(see(s, v)); }, C = far ? ['You ran out of the circle, but the lab gives <b>no arrow from CHASE back to PATROL</b>. It keeps chasing.', 'خرجت من الدايرة، بس في اللاب <b>مفيش سهم من CHASE لـ PATROL</b>، فهيفضل يجري وراك.'] : SAY[s];
    return html`<${Frame} showAr=${ar} en=${C[0]} ar=${C[1]}>
      <div className="cgv9-st">${Object.keys(NEXT).map(x => html`<span key=${x} className=${x === s ? 'cgv9-on' : NEXT[s].includes(x) ? 'cgv9-nx' : ''}>${x}</span>`)}</div>
      <svg className="cgv9-svg" viewBox="0 0 300 104" role="img" aria-label="Enemy and player"><circle className="cgv9-soft" cx=${X(0)} cy="70" r=${200 * .82} opacity=".6" /><path className="cgv9-pl" d=${`M${X(40)} 34V88`} /><path className="cgv9-ink" d="M0 88H300" /><rect className="cgv9-p" x=${X(0) - 9} y="62" width="18" height="26" rx="5" opacity=${s === 'DEAD' ? .3 : 1} /><rect className="cgv9-k" x=${X(d) - 7} y="64" width="14" height="24" rx="6" /><text x="8" y="20">circle 200</text><text x=${X(40) + 4} y="46">40</text></svg>
      <${Slide} label=${'distance ' + d} name="Distance to the player" min=${0} max=${300} v=${d} set=${mv} />
      <${Code} lines=${[`${d} <= 200 ${d <= 200 ? 'yes: player detected' : 'no: outside'}`, `${d} < 40   ${d < 40 ? 'yes: attack range' : 'no: too far to attack'}`]} />
      <div className="cgv9-btns">${s === 'IDLE' && html`<button className="fig-btn" onClick=${() => setS(see('PATROL', d))}>Start patrol</button>`}${s === 'HURT' && html`<button className="fig-btn" onClick=${() => setS(see('CHASE', d))}>Hurt ends</button>`}<button className="fig-btn" disabled=${s === 'DEAD' || s === 'HURT'} onClick=${() => setS('HURT')}>Hit it</button><button className="fig-btn" disabled=${s === 'DEAD'} onClick=${() => setS('DEAD')}>Kill it</button><button className="fig-btn" onClick=${() => { setD(260); setS('IDLE'); }}>↻ Reset</button></div></${Frame}>`;
  }

  /* ── section 11: the inventory keeps data, the UI only draws it ── */
  const MAX = 3;   // small, to see a full stack; the lab's default is 99
  const addTo = (slots, item, stack) => { if (stack) { const j = slots.findIndex(q => q[0] === item && q[1] < MAX); if (j >= 0) return slots.map((q, i) => i === j ? [q[0], q[1] + 1] : q); } return slots.concat([[item, 1]]); };
  function Inventory({ ar }) {
    const [st, setSt] = useState(0), [li, setLi] = useState(0), [data, setData] = useState([['potion', 1]]), [view, setView] = useState([['potion', 1]]);
    const add = it => { if (data.length >= 10) return; const n = addTo(data, it, st === 1); setData(n); if (li === 0) setView(n); };
    const stale = JSON.stringify(data) !== JSON.stringify(view), reset = () => { setData([]); setView([]); };
    const T = stale ? ['The data changed, the picture did not: the UI is not listening to <code>inventory_changed</code>, so <code>refresh()</code> never ran.', `البيانات اتغيرت والصورة لأ: الـ UI مش سامع ${c('inventory_changed')}، فالـ ${c('refresh()')} مشتغلتش.`]
      : st ? ['Stacking ‡: first look for a slot with the same item and room in it. Here max_stack = 3, to see a full stack; the lab default is 99.', `التجميع ‡: دور الأول على slot فيها نفس الـ item ولسه فيها مكان. هنا الـ ${c('max_stack')} بـ 3 عشان تشوفها وهي بتتملي، وفي اللاب 99.`]
      : ['The lab code always appends: the same potion twice gives <b>two slots</b>. The inventory only emits a signal; it does not know the UI.', 'كود اللاب دايمًا بيضيف في الآخر: نفس الـ potion مرتين يعني <b>اتنين slots</b>. والـ inventory بيبعت signal وبس، ومش عارف الـ UI.'];
    return html`<${Frame} showAr=${ar} en=${T[0]} ar=${T[1]}>
      <${Seg} label="add_item" list=${['lab code', 'with stacking']} i=${st} set=${v => { setSt(v); reset(); }} /><${Seg} label="UI connected" list=${['yes', 'no']} i=${li} set=${v => { setLi(v); if (v === 0) setView(data); }} />
      <div className="cgv9-btns"><button className="fig-btn" disabled=${data.length >= 10} onClick=${() => add('potion')}>+ potion</button><button className="fig-btn" disabled=${data.length >= 10} onClick=${() => add('sword')}>+ sword</button><button className="fig-btn" onClick=${reset}>↻ Empty</button></div>
      <${Bx} name=${`Inventory.slots (data): ${data.length}`} f=${[data.length ? data.map(q => q[0] + ' ' + q[1]).join(', ') : '[ ]']} hot=${stale} />
      <div className="cgv9-bx"><b>InventoryUI (view), 5 columns</b><div className="cgv9-inv">${Array.from({ length: 10 }, (_, j) => view[j] ? html`<span key=${j} className="cgv9-full">${view[j][0]}<br/>× ${view[j][1]}</span>` : html`<span key=${j}></span>`)}</div></div></${Frame}>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'cg-9-tree': Tree, 'cg-9-delta': Delta, 'cg-9-signal': Signal, 'cg-9-jump': Jump, 'cg-9-coyote': Coyote, 'cg-9-tiles': Tiles, 'cg-9-parallax': Parallax, 'cg-9-enemy': Enemy, 'cg-9-inventory': Inventory });
})();
