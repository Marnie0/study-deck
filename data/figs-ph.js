// Visuals for the Physics: Electricity and Magnetism notes (names 'ph-…'), built on figs.js (window.FIGKIT).
// Every label and caption comes from the course material and the site's notes. build.mjs copies this file to data/; app.js loads it on demand.
(function(){ if (!document.getElementById('fph-accent')) { const s = document.createElement('style'); s.id = 'fph-accent'; s.textContent = '[data-fig^="ph-"]{ --fig-k: var(--k-qa); --fig-s: var(--s-qa); }'; document.head.appendChild(s); } })();
/* ── part L1 ── */
/* ── part L1 ── */
// Physics visuals, Lecture 1 (electric charge and Coulomb's law): Figure 1.1 with the rods, rubbing and conservation, quantization, Coulomb's law with numbers, the inverse square,
// the vector form (Figure 1.2), Example 1.2 on the right triangle, the 5 nC problem, Example 1.3 (zero resultant), the sliding bead of Sheet 1, and the equilateral triangle of Sheet 1.
// Every number shown is computed here or was recomputed by script; + charges are drawn in the pen colour, − charges in the course colour.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar, pop } = window.FIGKIT;
  const CSS = `
.phv1-svg{ display:block; width:100%; height:auto; max-width:460px !important; margin:0 auto; }
.phv1-svg text{ fill:var(--ink); font-family:var(--body); font-size:15px; } .phv1-svg text.phv1-m{ text-anchor:middle; } .phv1-svg text.phv1-e{ text-anchor:end; }
.phv1-svg text.phv1-k{ fill:var(--fig-k); font-weight:700; } .phv1-svg text.phv1-r{ fill:var(--pen); font-weight:700; } .phv1-svg text.phv1-g{ fill:var(--graphite); }
.phv1-w{ fill:none; stroke:var(--ink); stroke-width:1.6; stroke-linejoin:round; }
.phv1-d{ fill:none; stroke:var(--graphite); stroke-width:1.5; stroke-dasharray:5 4; }
.phv1-v{ fill:none; stroke:var(--ink); stroke-width:3; stroke-linecap:round; stroke-linejoin:round; } .phv1-v.phv1-r{ stroke:var(--pen); stroke-width:4; } .phv1-v.phv1-k{ stroke:var(--fig-k); } .phv1-v.phv1-c{ stroke:var(--graphite); stroke-width:2; }
.phv1-box{ max-width:460px; margin:0 auto; color:var(--ink); }
.phv1-sum{ margin:8px 0 0; text-align:center; font-weight:700; font-size:.92rem; line-height:1.45; color:var(--ink); } .phv1-sum em{ font-style:normal; color:var(--fig-k); } .phv1-sum em.phv1-x{ color:var(--pen); }
.phv1-rg{ display:grid; grid-template-columns:1fr auto; gap:0 10px; align-items:center; margin:7px 0 0; font-size:.88rem; line-height:1.3; color:var(--ink); }
.phv1-rg input{ grid-column:1 / -1; width:100%; margin:0; min-height:28px; accent-color:var(--fig-s); } .phv1-rg b{ white-space:nowrap; }
.phv1-tabs{ display:grid; grid-auto-flow:column; grid-auto-columns:minmax(0,1fr); gap:6px; margin:0 0 8px; }
.phv1-tabs button{ font:700 .84rem/1.2 var(--body); min-height:36px; padding:5px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.phv1-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.phv1-tb{ display:grid; border:1px solid var(--line); border-radius:8px; overflow:hidden; margin:8px 0 0; background:var(--paper); }
.phv1-tb span{ padding:4px 5px; font-size:.82rem; line-height:1.35; text-align:center; border-top:1px solid var(--line); color:var(--ink); } .phv1-tb span.phv1-h{ border-top:0; font-weight:700; background:var(--paper-2); } .phv1-tb span.phv1-k{ color:var(--fig-k); font-weight:700; }
.phv1-turn{ transition:transform .6s ease; }
@media (prefers-reduced-motion: reduce){ .phv1-turn{ transition:none; } }
`;
  if (!document.getElementById('phv1-css')) { const s = document.createElement('style'); s.id = 'phv1-css'; s.textContent = CSS; document.head.appendChild(s); }

  /* ── building blocks ── */
  const tx = (x, y, s, c) => html`<text x=${x} y=${y} className=${c || ''}>${s}</text>`;
  const Wire = d => html`<path d=${d} className="phv1-w" />`;
  // an arrow from (x, y) by (dx, dy)
  const Vec = (x, y, dx, dy, c) => { const L = Math.hypot(dx, dy); if (L < 2) return null; const a = Math.atan2(dy, dx), h = Math.min(10, L * .55), X = x + dx, Y = y + dy, p = b => `${(X - h * Math.cos(a + b)).toFixed(1)} ${(Y - h * Math.sin(a + b)).toFixed(1)}`; return html`<path d=${`M${x.toFixed(1)} ${y.toFixed(1)}L${X.toFixed(1)} ${Y.toFixed(1)}M${p(.5)}L${X.toFixed(1)} ${Y.toFixed(1)}L${p(-.5)}`} className=${'phv1-v ' + (c ? 'phv1-' + c : '')} />`; };
  // a charged ball: s = 1, -1 or 0
  const Ball = (x, y, s, r = 12) => { const c = s > 0 ? 'var(--pen)' : s < 0 ? 'var(--fig-k)' : 'var(--graphite)', h = r * .5; return html`<g><circle cx=${x} cy=${y} r=${r} fill="var(--paper)" /><circle cx=${x} cy=${y} r=${r} fill=${`color-mix(in srgb, ${c} 26%, var(--paper))`} stroke=${c} strokeWidth="1.7" />${s !== 0 && html`<path d=${`M${x - h} ${y}h${2 * h}` + (s > 0 ? `M${x} ${y - h}v${2 * h}` : '')} stroke="var(--ink)" strokeWidth="2" />`}</g>`; };
  const Rng = ({ label, val, ...p }) => html`<label className="phv1-rg"><span>${label}</span><b>${val}</b><input type="range" onChange=${() => {}} aria-label=${label} ...${p} /></label>`;
  const Tabs = ({ items, v, set, label }) => html`<div className="phv1-tabs" role="group" aria-label=${label}>${items.map(([k, t]) => html`<button key=${k} aria-pressed=${String(v === k)} onClick=${() => set(k)}>${t}</button>`)}</div>`;
  const Table = ({ cols, rows }) => html`<div className="phv1-tb" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => { const [t, k] = [].concat(c); return html`<span key=${i + '-' + j} className=${i === 0 ? 'phv1-h' : k || ''}>${t}</span>`; }))}</div>`;
  const Reset = ({ f }) => html`<div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${f}>↻ Reset</button></div>`;
  const Fr = ({ children }) => html`<div className="fig-stage"><div className="phv1-box" dir="ltr">${children}</div></div>`;
  const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  const sci = (x, d = 2) => { const [m, e] = x.toExponential(d).split('e'); return m.replace('-', '−') + ' × 10' + [...String(+e)].map(c => SUP[c]).join(''); };
  const sgn = x => String(x).replace('-', '−');
  const KE = 8.99e9;

  /* ── section 0: Figure 1.1, a hanging rod and a second rod ── */
  function Rods({ ar }) {
    const [m, setM] = useState('gr'), a = m === 'gr', top = m === 'gg' ? 1 : -1, low = m === 'rr' ? -1 : 1, nm = s => s > 0 ? 'Glass' : 'Rubber';
    const rod = (y, s) => html`<g><rect x="75" y=${y - 10} width="180" height="20" rx="10" fill=${`color-mix(in srgb, ${s > 0 ? 'var(--pen)' : 'var(--fig-k)'} 18%, var(--paper))`} stroke="var(--ink)" strokeWidth="1.5" />${[0, 1, 2, 3, 4].map(j => html`<path key=${j} d=${`M${86 + j * 17} ${y}h9` + (s > 0 ? `M${90.5 + j * 17} ${y - 4.5}v9` : '')} stroke=${s > 0 ? 'var(--pen)' : 'var(--fig-k)'} strokeWidth="2" />`)}</g>`;
    return html`<figure className="fig"><${Fr}>
      <${Tabs} label="The two rods" items=${[['gr', 'Glass near rubber'], ['rr', 'Rubber near rubber'], ['gg', 'Glass near glass']]} v=${m} set=${setM} />
      <svg className="phv1-svg" viewBox="0 0 330 184" role="img" aria-label=${`A ${nm(top)} rod hangs from a thread and a ${nm(low)} rod is brought near it: they ${a ? 'attract' : 'repel'}`}>
        <rect x="95" y="4" width="140" height="9" rx="2" fill="var(--graphite)" opacity=".45" />${Wire('M165 13V44')}
        <g className="phv1-turn" style=${{ transform: `rotate(${a ? -5 : 5}deg)`, transformOrigin: '165px 44px' }}>${Wire('M165 44L122 74M165 44L208 74')}${rod(84, top)}</g>
        ${rod(142, low)}${tx(262, a ? 78 : 100, nm(top))}${tx(262, 147, nm(low))}
        ${a ? html`<g>${Vec(56, 84, 0, 24, 'r')}${Vec(56, 142, 0, -24, 'r')}</g>` : html`<g>${Vec(56, 74, 0, -26, 'r')}${Vec(56, 142, 0, 26, 'r')}</g>`}
        ${tx(34, a ? 96 : 62, 'F', 'phv1-r')}${tx(34, a ? 138 : 162, 'F', 'phv1-r')}</svg>
      <p className="phv1-sum">${a ? 'opposite signs' : 'same sign'}: <em className="phv1-x">${a ? 'attract' : 'repel'}</em></p></${Fr}>
      <${Cap} en=${a ? 'Figure 1.1a. The hanging rubber (rubbed with fur) is <b>negative</b>, the glass (rubbed with silk) is <b>positive</b>. They attract.' : m === 'rr' ? 'Figure 1.1b. Both rods are rubber, both <b>negative</b>. They repel.' : 'Two charged glass rods, both <b>positive</b>, repel in the same way. So rubber and glass carry two different types of charge.'}
        ar=${a ? 'شكل 1.1a. المطاط المتعلق (اتدعك بفرو) <b>سالب</b>، والزجاج (اتدعك بحرير) <b>موجب</b>. بيتجاذبوا.' : m === 'rr' ? 'شكل 1.1b. الاتنين مطاط، يعني الاتنين <b>سالبين</b>. بيتنافروا.' : 'ساقين زجاج، الاتنين <b>موجبين</b>، بيتنافروا برضه. يبقى المطاط عليه نوع شحنة والزجاج عليه نوع تاني.'} showAr=${ar} /></figure>`;
  }

  /* ── section 1: rubbing moves electrons, the total stays zero ── */
  function Rubbing({ ar }) {
    const [p, setP] = useState('gs'), [n, setN] = useState(3), [A, B] = p === 'gs' ? ['Glass', 'Silk'] : ['Fur', 'Rubber'], [Aa, Ba, Bl] = p === 'gs' ? ['الزجاج', 'الحرير', 'للحرير'] : ['الفرو', 'المطاط', 'للمطاط'];
    const at = (x0, j) => [x0 + 16 + (j % 3) * 44, j < 3 ? 48 : 94], net = (k, s) => k ? s + k + 'e' : '0';
    return html`<figure className="fig"><${Fr}>
      <${Tabs} label="Rubbed pair" items=${[['gs', 'Glass and silk'], ['rf', 'Rubber and fur']]} v=${p} set=${setP} />
      <svg className="phv1-svg" viewBox="0 0 330 146" role="img" aria-label=${`${n} electrons moved from the ${A} to the ${B}`}>
        ${tx(80, 18, A, 'phv1-m')}${tx(250, 18, B, 'phv1-m')}
        <rect x="12" y="26" width="136" height="90" rx="10" fill="var(--paper)" stroke="var(--ink)" strokeWidth="1.5" /><rect x="182" y="26" width="136" height="90" rx="10" fill="var(--paper)" stroke="var(--ink)" strokeWidth="1.5" />
        ${[12, 182].map(x0 => [0, 1, 2, 3, 4, 5].map(j => { const [x, y] = at(x0, j); return html`<g key=${x0 + '-' + j}>${Ball(x, y, 1, 8.5)}${(x0 === 182 || j >= n) && Ball(x + 21, y, -1, 8.5)}</g>`; }))}
        ${Array.from({ length: n }, (_, j) => html`<g key=${j}>${Ball(208 + j * 28, 71, -1, 8.5)}</g>`)}
        ${n > 0 && Vec(150, 71, 30, 0, 'k')}
        ${tx(80, 138, net(n, '+'), 'phv1-m phv1-r')}${tx(250, 138, net(n, '−'), 'phv1-m phv1-k')}</svg>
      <${Rng} label="Electrons moved" val=${n} min="0" max="4" step="1" value=${n} onInput=${e => setN(+e.target.value)} />
      <p className="phv1-sum">Total = ${n ? `(+${n}e) + (−${n}e) = ` : ''}<em>0</em></p></${Fr}>
      <${Cap} en=${n ? `Electrons go from the ${A.toLowerCase()} to the ${B.toLowerCase()}. The ${B.toLowerCase()} becomes <b>negative</b>, the ${A.toLowerCase()} equally <b>positive</b>. No proton moved and the total did not change.` : 'Before rubbing both are <b>neutral</b>: as many protons as electrons. Move the slider.'}
        ar=${n ? `الـ electrons بتروح من ${Aa} ${Bl}. ${Ba} بيبقى <b>سالب</b>، و${Aa} <b>موجب</b> بنفس المقدار. ومفيش proton اتحرك، والمجموع زي ما هو.` : 'قبل الدعك الاتنين <b>متعادلين</b>: عدد الـ protons قد عدد الـ electrons. حرّك الشريط.'} showAr=${ar} />
      <${Reset} f=${() => { setP('gs'); setN(3); }} /></figure>`;
  }

  /* ── section 2: is this charge possible? ── */
  function Quantum({ ar }) {
    const [h, setH] = useState(6), [s, setS] = useState(-1), N = h / 2, ok = h % 2 === 0, q = (N * 1.6).toFixed(1), sg = s > 0 ? '+' : '−', W = 56, full = Math.floor(N);
    return html`<figure className="fig"><${Fr}>
      <${Tabs} label="Sign" items=${[[-1, 'Negative charge'], [1, 'Positive charge']]} v=${s} set=${setS} />
      <svg className="phv1-svg" viewBox="0 0 330 92" role="img" aria-label=${`The charge ${sg}${q} times ten to the minus 19 coulomb holds ${N} packets of e`}>
        ${[0, 1, 2, 3, 4].map(j => html`<rect key=${'o' + j} x=${25 + j * W} y="14" width=${W - 6} height="42" rx="8" fill="none" stroke="var(--line)" strokeWidth="1.5" />`)}
        ${Array.from({ length: full }, (_, j) => html`<g key=${j}>${Ball(25 + j * W + 25, 35, s, 17)}</g>`)}
        ${!ok && html`<g><path d=${`M${25 + full * W + 25} 18a17 17 0 0 0 0 34Z`} fill="color-mix(in srgb, var(--pen) 22%, var(--paper))" stroke="var(--pen)" strokeWidth="1.8" strokeDasharray="4 3" />${tx(25 + full * W + 36, 41, '½', 'phv1-m phv1-r')}</g>`}
        ${[0, 1, 2, 3, 4].map(j => tx(50 + j * W, 78, (j + 1) + 'e', 'phv1-m phv1-g'))}</svg>
      <${Rng} label="Charge q" val=${`${sg}${q} × 10⁻¹⁹ C`} min="2" max="10" step="1" value=${h} onInput=${e => setH(+e.target.value)} />
      <p className="phv1-sum">N = ${q} / 1.6 = ${N}: <em className=${ok ? '' : 'phv1-x'}>${ok ? 'allowed' : 'impossible'}</em></p></${Fr}>
      <${Cap} en=${ok ? `A whole number of packets: q = ${sg}${N}e. ${s < 0 ? 'The object has <b>extra</b>' : 'The object has <b>lost</b>'} ${N} electron${N > 1 ? 's' : ''}.` : `${N} packets do not exist. A free object can never carry this charge, because N must be an <b>integer</b>.`}
        ar=${ok ? `عدد صحيح من الباكتات: <span class="ltr">q = ${sg}${N}e</span>${s < 0 ? 'الجسم عليه electrons <b>زيادة</b>.' : 'الجسم <b>فقد</b> electrons.'}` : `مفيش حاجة اسمها <bdi dir="ltr">${N}</bdi> باكت. مستحيل جسم حر يشيل الشحنة دي، لأن N لازم <b>عدد صحيح</b>.`} showAr=${ar} />
      <${Reset} f=${() => { setH(6); setS(-1); }} /></figure>`;
  }

  /* ── section 4: Coulomb's law with two charges ── */
  function Coulomb({ ar }) {
    const [a, setA] = useState(10), [b, setB] = useState(5), [r, setR] = useState(150), F = KE * Math.abs(a * b) * 1e-12 / (r / 100) ** 2, rep = a * b > 0, z = a * b === 0;
    const gap = 100 + r * .5, x1 = 165 - gap / 2, x2 = 165 + gap / 2, L = z ? 0 : Math.max(8, Math.min(40, 6 + 8.5 * Math.log10(F / .001))), d = rep ? 1 : -1, q = v => (v > 0 ? '+' : '') + sgn(v) + ' µC';
    return html`<figure className="fig"><${Fr}>
      <svg className="phv1-svg" viewBox="0 0 330 104" role="img" aria-label=${`Charges ${a} and ${b} microcoulomb ${r} centimetres apart ${z ? 'do not act on each other' : rep ? 'repel' : 'attract'}`}>
        <path d=${`M${x1} 40H${x2}`} className="phv1-d" />${Wire(`M${x1} 72v12M${x2} 72v12M${x1} 78H${x2}`)}${tx(165, 98, 'r = ' + r + ' cm', 'phv1-m')}
        ${Vec(x1 - d * 13, 40, -d * L, 0, 'r')}${Vec(x2 + d * 13, 40, d * L, 0, 'r')}${Ball(x1, 40, Math.sign(a))}${Ball(x2, 40, Math.sign(b))}${tx(x1, 18, q(a), 'phv1-m')}${tx(x2, 18, q(b), 'phv1-m')}</svg>
      <${Rng} label="Charge q₁" val=${q(a)} min="-10" max="10" step="1" value=${a} onInput=${e => setA(+e.target.value)} />
      <${Rng} label="Charge q₂" val=${q(b)} min="-10" max="10" step="1" value=${b} onInput=${e => setB(+e.target.value)} />
      <${Rng} label="Separation r" val=${(r / 100).toFixed(1) + ' m'} min="30" max="150" step="10" value=${r} onInput=${e => setR(+e.target.value)} />
      <p className="phv1-sum">F = kₑ |q₁||q₂| / r² = <em>${z ? '0' : F.toPrecision(3)} N</em>${z ? '' : rep ? ', repulsion' : ', attraction'}</p></${Fr}>
      <${Cap} en=${z ? 'One charge is zero, so there is no electric force.' : a === 10 && b === 5 && r === 150 ? 'Bank question 11: 10 µC and 5 µC at 150 cm give 0.2 N. Now flip a sign: the <b>size</b> stays, only the direction changes.' : 'The two arrows are <b>always equal and opposite</b>, whatever the charges. (A longer arrow means a stronger force, but not to scale.)'}
        ar=${z ? 'فيه شحنة بصفر، يبقى مفيش قوة كهربية.' : a === 10 && b === 5 && r === 150 ? 'سؤال 11 في البنك: الناتج <bdi dir="ltr">0.2 N</bdi>. اقلب إشارة واحدة: <b>المقدار</b> ثابت والاتجاه بس بيتغيّر.' : 'السهمين <b>دايمًا متساويين وعكس بعض</b> مهما كانت الشحنات. (السهم الأطول قوة أكبر، بس مش بمقياس رسم.)'} showAr=${ar} />
      <${Reset} f=${() => { setA(10); setB(5); setR(150); }} /></figure>`;
  }

  /* ── section 5: the inverse square as a graph ── */
  function InvSq({ ar }) {
    const [m, setM] = useState(3), X = v => 46 + v * 84, Y = f => 168 - f * 35, F = 1 / (m * m), W = { 0.5: ['4 times', '4'], 1: ['the same', '1'], 1.5: ['1/2.25', '0.444'], 2: ['1/4', '0.25'], 2.5: ['1/6.25', '0.16'], 3: ['1/9', '0.111'] }[m];
    const curve = Array.from({ length: 61 }, (_, k) => { const v = .5 + k * (3.05 - .5) / 60; return `${k ? 'L' : 'M'}${X(v).toFixed(1)} ${Y(1 / (v * v)).toFixed(1)}`; }).join('');
    return html`<figure className="fig"><${Fr}>
      <svg className="phv1-svg" viewBox="0 0 330 210" role="img" aria-label="Graph of the force against the distance: it falls with the square of the distance">
        ${Wire('M46 176V8M40 18L46 8L52 18')}${Wire('M38 168H322M312 162l10 6l-10 6')}
        ${[1, 2, 3, 4].map(v => html`<g key=${v}>${Wire(`M42 ${Y(v)}h8`)}${tx(36, Y(v) + 5, v, 'phv1-e')}</g>`)}${[1, 2, 3].map(v => html`<g key=${v}>${Wire(`M${X(v)} 164v8`)}${tx(X(v), 188, v + 'r', 'phv1-m')}</g>`)}
        <path d=${curve} fill="none" stroke="var(--fig-k)" strokeWidth="3.2" />
        <path d=${`M${X(m)} 168V${Y(F)}H46`} fill="none" stroke="var(--pen)" strokeWidth="1.8" strokeDasharray="4 3" /><circle cx=${X(m)} cy=${Y(F)} r="6" fill="var(--pen)" />
        ${tx(58, 16, 'force (old force = 1)')}${tx(240, 204, 'distance', 'phv1-g')}</svg>
      <${Rng} label="New distance" val=${m + ' × r'} min="0.5" max="3" step="0.5" value=${m} onInput=${e => setM(+e.target.value)} />
      <p className="phv1-sum">1 / ${m}² = ${W[1]}: <em>${m === 0.5 || m === 1 ? W[0] : W[0] + ' of the old force'}</em></p></${Fr}>
      <${Cap} en=${m === 3 ? 'Bank question 9: the distance is tripled, so the force is <b>1/9</b>, not 1/3. The change of r is <b>squared</b>.' : m < 1 ? 'Half the distance: the force is <b>4 times</b> as large.' : 'Divide by the <b>square</b> of the change in distance.'} ar=${m === 3 ? 'سؤال 9 في البنك: المسافة بقت 3 أضعاف، فالقوة بقت <b>تسع</b> مش تلت. التغيّر في المسافة عليه <b>تربيع</b>.' : m < 1 ? 'نص المسافة يعني القوة <b>4 أضعاف</b>.' : 'اقسم على <b>مربع</b> التغيّر في المسافة.'} showAr=${ar} />
      <${Reset} f=${() => setM(3)} /></figure>`;
  }

  /* ── section 6: Figure 1.2, the vector form ── */
  function Pair({ ar }) {
    const steps = [
      { en: 'Figure 1.2a. Two <b>like</b> charges a distance r apart. The unit vector r̂₁₂ points <b>from q₁ to q₂</b>.', ar: 'شكل 1.2a. شحنتين <b>زي بعض</b>. متجه الوحدة r̂₁₂ اتجاهه <b>من q₁ لـ q₂</b>.' },
      { en: 'F₁₂ is the force <b>by q₁ on q₂</b>. The product q₁q₂ is positive, so F₁₂ is along +r̂₁₂: q₂ is pushed away.', ar: 'القوة F₁₂ من q₁ <b>على</b> q₂. حاصل الضرب موجب، فهي في نفس اتجاه r̂₁₂، يعني الشحنة q₂ بتتزق لبره.' },
      { en: 'F₂₁ is the force on q₁: <b>equal in magnitude, opposite in direction</b>. F₂₁ = −F₁₂.', ar: 'القوة F₂₁ على q₁: <b>نفس المقدار وعكس الاتجاه</b>. <span class="ltr">F₂₁ = −F₁₂</span>' },
      { en: 'Figure 1.2b. <b>Unlike</b> charges: q₁q₂ is negative, so F₁₂ is <b>opposite</b> to r̂₁₂. Each is pulled toward the other.', ar: 'شكل 1.2b. شحنتين <b>مختلفتين</b>: حاصل الضرب سالب، فالقوة F₁₂ <b>عكس</b> r̂₁₂. كل واحدة بتتشد ناحية التانية.' },
      { en: 'Make q₁ ten times larger: both forces grow <b>together</b>. The small charge and the large charge always feel the same size of force.', ar: 'كبّر q₁ عشر مرات: القوتين بيكبروا <b>مع بعض</b>. الشحنة الصغيرة والكبيرة دايمًا عليهم نفس مقدار القوة.' }
    ];
    const [i, ctl] = useSteps(steps.length, 4800), un = i === 3, big = i === 4, ux = .919, uy = -.394, P = [92, 116], Q = [232, 56], L = big ? 62 : 40, d = un ? -1 : 1, r1 = big ? 18 : 12;
    return html`<figure className="fig"><${Fr}>
      <svg className="phv1-svg" viewBox="0 0 330 178" role="img" aria-label=${un ? 'Unlike charges: the two forces point toward each other' : 'Like charges: the two forces point away from each other'}>
        <path d=${`M${P[0]} ${P[1]}L${Q[0]} ${Q[1]}`} className="phv1-d" />${tx(150, 72, 'r', 'phv1-m')}
        ${Vec(P[0] + 30, P[1] + 14, ux * 44, uy * 44, 'c')}${tx(172, 122, 'r̂₁₂', 'phv1-g')}
        ${i >= 1 && Vec(Q[0] + d * ux * 13, Q[1] + d * uy * 13, d * ux * L, d * uy * L, 'r')}${i >= 2 && Vec(P[0] - d * ux * (r1 + 1), P[1] - d * uy * (r1 + 1), -d * ux * L, -d * uy * L, 'k')}
        ${Ball(P[0], P[1], 1, r1)}${Ball(Q[0], Q[1], un ? -1 : 1)}${tx(P[0], P[1] + r1 + 18, big ? '10 q₁' : 'q₁', 'phv1-m')}${tx(Q[0], Q[1] + 30, 'q₂', 'phv1-m')}
        ${i >= 1 && tx(un ? 196 : 262, un ? 50 : 66, 'F₁₂', 'phv1-r')}${i >= 2 && tx(un ? 100 : 26, un ? 88 : 116, 'F₂₁', 'phv1-k')}
        ${tx(165, 172, i === 0 ? '' : 'q₁q₂ is ' + (un ? 'negative: attract' : 'positive: repel'), 'phv1-m')}</svg></${Fr}>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 8: Example 1.2, three charges on a right triangle ── */
  function Triangle({ ar }) {
    const steps = [
      { en: 'Example 1.2 (Figure 1.3). Find the resultant force on <b>q₃</b>. Here a = 0.1 m, so q₁ is √2 a = 0.141 m away.', ar: 'مثال 1.2 (شكل 1.3). المطلوب المحصلة على <b>q₃</b>. الضلع <bdi dir="ltr">a = 0.1 m</bdi>، يبقى q₁ على بعد <bdi dir="ltr">0.141 m</bdi>.' },
      { en: 'q₂ is negative, so it <b>attracts</b> q₃: F₂₃ = 9 N straight to the left (−x).', ar: 'الشحنة q₂ سالبة، يعني <b>بتشد</b> q₃: <span class="ltr">F₂₃ = 9 N</span>ناحية الشمال (x السالب).' },
      { en: 'q₁ is positive, so it <b>repels</b> q₃ along the diagonal: F₁₃ = 11 N at 45°, up and to the right.', ar: 'الشحنة q₁ موجبة، يعني <b>بتزق</b> q₃ على امتداد الوتر: <span class="ltr">F₁₃ = 11 N</span>بزاوية 45 لفوق ويمين.' },
      { en: 'Split F₁₃: 11.24 cos 45° = 7.9 N along x and 11.24 sin 45° = 7.9 N along y.', ar: 'حلّل F₁₃: <span class="ltr">11.24 cos 45° = 7.9 N</span><span class="ltr">11.24 sin 45° = 7.9 N</span>' },
      { en: 'Add each axis: x: 7.9 − 9 = −1.1 N. y: 7.9 + 0 = 7.9 N. So <b>F₃ = (−1.1 î + 7.9 ĵ) N</b>.', ar: 'اجمع كل محور لوحده: <span class="ltr">x: 7.9 − 9 = −1.1 N</span><span class="ltr">y: 7.9 + 0 = 7.9 N</span>' }
    ];
    const [i, ctl] = useSteps(steps.length, 5000), K = 6.6, c = 7.95 * K;
    return html`<figure className="fig"><${Fr}>
      <svg className="phv1-svg" viewBox="0 0 330 250" role="img" aria-label="Right triangle: q1 at the origin, q2 above it and q3 to the right of q2, with the forces on q3">
        <g transform="translate(16 0)">${Wire('M60 224V66M54 76L60 66L66 76M60 224H236M226 218l10 6l-10 6')}${tx(68, 72, 'y')}${tx(242, 229, 'x')}
        ${Wire('M60 122H160')}<path d="M60 224L160 122" className="phv1-d" />${tx(42, 178, 'a')}${tx(110, 142, 'a', 'phv1-m')}${tx(120, 184, '√2 a')}
        ${i === 3 && html`<g>${Vec(172, 122, c - 12, 0, 'c')}${Vec(160, 110, 0, -(c - 12), 'c')}<path d=${`M${160 + c} ${122 - c}V122M${160 + c} ${122 - c}H160`} className="phv1-d" />${tx(218, 126, '7.9 N')}${tx(152, 86, '7.9 N', 'phv1-e')}</g>`}
        ${i >= 1 && html`<g>${Vec(147, 122, -(8.99 * K - 13), 0, 'k')}${i !== 3 && tx(112, 106, 'F₂₃ = 9 N', 'phv1-m phv1-k')}</g>`}
        ${i >= 2 && html`<g>${Vec(169, 113, c - 9, -(c - 9), 'k')}${tx(218, 72, 'F₁₃ = 11 N', 'phv1-k')}</g>`}${i === 2 && tx(186, 116, '45°')}
        ${i >= 4 && html`<g>${Vec(159, 109, -1.04 * K + 1, -(c - 13), 'r')}${tx(140, 56, 'F₃', 'phv1-r phv1-m')}</g>`}
        ${Ball(60, 224, 1)}${Ball(60, 122, -1)}${Ball(160, 122, 1)}${tx(78, 244, 'q₁ = +5 µC')}${tx(-2, 118, 'q₂ =')}${tx(-10, 136, '−2 µC')}${tx(154, 152, 'q₃ = +5 µC')}</g></svg></${Fr}>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 9: the 5 nC figure, and the exam's other question on it ── */
  function Axes({ ar }) {
    const [w, setW] = useState('five'), f = w === 'five', A = [84, 78], B = [276, 78], C = [84, 158];
    return html`<figure className="fig"><${Fr}>
      <${Tabs} label="Force on" items=${[['five', 'Force on 5 nC'], ['three', 'Force on −3 nC']]} v=${w} set=${setW} />
      <svg className="phv1-svg" viewBox="0 0 330 206" role="img" aria-label=${f ? 'The 5 nC charge is pushed left and pulled down' : 'The minus 3 nC charge is pulled up, and pulled right and up toward the 6 nC charge'}>
        ${Wire('M84 200V22M78 32L84 22L90 32M20 78H322M312 72l10 6l-10 6')}${tx(94, 28, 'y')}${tx(314, 98, 'x')}
        ${tx(190, 96, '0.300 m', 'phv1-m')}${tx(14, 122, '0.100 m')}
        ${!f && html`<g><path d=${`M84 158L276 78`} className="phv1-d" />${tx(188, 142, '0.316 m')}</g>`}
        ${f ? html`<g>${Vec(71, 78, -40, 0, 'r')}${tx(22, 66, 'F₂₁', 'phv1-r')}${Vec(84, 91, 0, 46, 'k')}${tx(94, 124, 'F₃₁', 'phv1-k')}</g>`
          : html`<g>${Vec(84, 145, 0, -46, 'k')}${tx(94, 124, 'F₁₃', 'phv1-k')}${Vec(96, 153, 50, -20.8, 'r')}${tx(150, 160, 'F₂₃', 'phv1-r')}</g>`}
        ${Ball(...A, 1)}${Ball(...B, 1)}${Ball(...C, -1)}${tx(98, 64, 'q₁ = 5 nC')}${tx(276, 56, 'q₂ = 6 nC', 'phv1-m')}${tx(100, 184, 'q₃ = −3 nC')}</svg>
      <${Table} cols=".85fr 1.1fr 1.1fr" rows=${f ? [['Pull or push', 'x (N)', 'y (N)'], ['6 nC: push', '−2.99 × 10⁻⁶', '0'], ['−3 nC: pull', '0', '−1.35 × 10⁻⁵'], ['Sum', ['−2.99 × 10⁻⁶', 'phv1-k'], ['−1.35 × 10⁻⁵', 'phv1-k']]] : [['Both pull', 'x (N)', 'y (N)'], ['5 nC', '0', '1.35 × 10⁻⁵'], ['6 nC', '1.54 × 10⁻⁶', '0.51 × 10⁻⁶'], ['Sum', ['1.54 × 10⁻⁶', 'phv1-k'], ['1.40 × 10⁻⁵', 'phv1-k']]]} /></${Fr}>
      <${Cap} en=${f ? 'Slide example and Sheet 1 Q5. Each force already lies on one axis: nothing to split. (The arrows show directions, not sizes.)' : 'Exam January 2024/25, same figure. Now the 6 nC is on the <b>hypotenuse</b>, so its force must be split.'}
        ar=${f ? 'مثال السلايد وسؤال 5 في شيت 1. كل قوة ماشية على محور لوحدها، فمفيش تحليل. (الأسهم للاتجاه بس.)' : 'امتحان يناير 2024/25 بنفس الرسمة. دلوقتي الـ <bdi dir="ltr">6 nC</bdi> على <b>الوتر</b>، فقوتها لازم تتحلل.'} showAr=${ar} /></figure>`;
  }

  /* ── section 10: Example 1.3, slide q3 until the two forces balance ── */
  function Balance({ ar }) {
    const [x, setX] = useState(1.4), [s, setS] = useState(-1), f2 = 6 / x ** 2, f1 = 15 / (2 - x) ** 2, ok = Math.abs(f1 - f2) < .1, X = v => 45 + v * 120, len = f => Math.min(112, 36 * Math.sqrt(f / 10));
    const l = s < 0 ? f2 : f1, r = s < 0 ? f1 : f2;
    return html`<figure className="fig"><${Fr}>
      <${Tabs} label="Sign of q3" items=${[[-1, 'q₃ negative'], [1, 'q₃ positive']]} v=${s} set=${setS} />
      <svg className="phv1-svg" viewBox="0 0 330 168" role="img" aria-label=${`q3 at x = ${x.toFixed(3)} metres between 6 and 15 microcoulomb`}>
        ${Wire('M20 44H320')}${Ball(X(0), 44, 1)}${Ball(X(2), 44, 1, 16)}${Ball(X(x), 44, s, 9)}
        ${tx(X(0), 20, 'q₂ = 6 µC', 'phv1-m')}${tx(X(2), 20, 'q₁ = 15 µC', 'phv1-m')}${tx(X(0), 78, 'x = 0', 'phv1-m')}${tx(X(2), 78, '2.00 m', 'phv1-m')}${tx(X(x), 74, 'q₃', 'phv1-m phv1-k')}
        <path d=${`M${X(x)} 80L165 104`} className="phv1-d" />
        ${Vec(154, 118, -len(l), 0, 'k')}${Vec(176, 118, len(r), 0, 'r')}${Ball(165, 118, s, 9)}
        ${tx(150, 146, s < 0 ? 'F₂₃' : 'F₁₃', 'phv1-e phv1-k')}${tx(180, 146, s < 0 ? 'F₁₃' : 'F₂₃', 'phv1-r')}${tx(165, 164, ok ? 'balanced' : 'net force to the ' + (l > r ? 'left' : 'right'), 'phv1-m')}</svg>
      <${Rng} label="Position of q₃" val=${'x = ' + x.toFixed(3) + ' m'} min="0.3" max="1.7" step="0.025" value=${x} onInput=${e => setX(+(+e.target.value).toFixed(3))} />
      <p className="phv1-sum">6/x² = ${f2.toFixed(1)}  and  15/(2 − x)² = ${f1.toFixed(1)}</p></${Fr}>
      <${Cap} en=${ok ? '<b>x = 0.775 m</b>: the two forces are equal and opposite, so the resultant is zero. It is <b>closer to the smaller charge</b>. Change the sign of q₃: the point stays.' : 'Example 1.3 (Figure 1.4). Slide q₃ until the two arrows are equal.'}
        ar=${ok ? 'هنا <bdi dir="ltr">x = 0.775 m</bdi>: القوتين متساويتين وعكس بعض، فالمحصلة صفر. والمكان <b>أقرب للشحنة الأصغر</b>. غيّر إشارة q₃ وهتلاقي المكان ثابت.' : 'مثال 1.3 (شكل 1.4). حرّك q₃ لحد ما السهمين يتساووا.'} showAr=${ar} />
      <${Reset} f=${() => { setX(1.4); setS(-1); }} /></figure>`;
  }

  /* ── section 12: Sheet 1 question 3, is the equilibrium stable? ── */
  function Bead({ ar }) {
    const [k, setK] = useState(-5), [s, setS] = useState(1), x = Math.sqrt(3) / (1 + Math.sqrt(3)) + k * .02, a = 3 / x ** 2, b = 1 / (1 - x) ** 2, net = s * (a - b), X = v => 40 + v * 250, z = k === 0, back = s > 0, L = z ? 0 : Math.sign(net) * Math.min(60, 14 + 7 * Math.abs(net));
    return html`<figure className="fig"><${Fr}>
      <${Tabs} label="Charge of the third bead" items=${[[1, 'Third bead +'], [-1, 'Third bead −']]} v=${s} set=${setS} />
      <svg className="phv1-svg" viewBox="0 0 330 140" role="img" aria-label=${z ? 'The bead is at 0.634 d with zero net force' : `The bead is moved from 0.634 d and the net force ${back ? 'pushes it back' : 'takes it further away'}`}>
        <rect x="40" y="58" width="250" height="8" rx="4" fill="var(--line)" /><path d=${`M${X(.634)} 40V92`} stroke="var(--pen)" strokeWidth="1.8" strokeDasharray="4 3" />${tx(X(.634), 108, '0.634 d', 'phv1-m phv1-r')}
        ${Ball(40, 62, 1, 16)}${Ball(290, 62, 1)}${Ball(X(x), 62, s, 10)}${tx(40, 100, '3q', 'phv1-m')}${tx(290, 96, 'q', 'phv1-m')}
        ${Vec(X(x), 32, L, 0, 'k')}${tx(16, 14, 'net force on the bead', 'phv1-g')}${Wire('M40 116v12M290 116v12M40 122H290')}<rect x="154" y="112" width="22" height="20" fill="var(--paper-2)" />${tx(165, 127, 'd', 'phv1-m')}</svg>
      <${Rng} label="Move the bead" val=${'x = ' + x.toFixed(3) + ' d'} min="-8" max="8" step="1" value=${k} onInput=${e => setK(+e.target.value)} />
      <p className="phv1-sum">${z ? html`<em>net force = 0</em>` : back ? html`<em>pushed back: stable</em>` : html`<em className="phv1-x">runs away: unstable</em>`}</p></${Fr}>
      <${Cap} en=${z ? 'Equilibrium: 3/x² = 1/(d − x)², so x = 0.634 d. Now move the bead a little.' : back ? 'A <b>positive</b> bead moved toward one end is repelled more strongly by that end, and comes back.' : 'A <b>negative</b> bead moved toward one end is attracted more strongly by that end, and runs to it ‡.'}
        ar=${z ? 'مكان الاتزان: <span class="ltr">3/x² = 1/(d − x)² → x = 0.634 d</span>حرّك الخرزة شوية.' : back ? 'الخرزة <b>الموجبة</b> لو قرّبت من طرف، تنافره معاها بيزيد فبيرجّعها.' : 'الخرزة <b>السالبة</b> لو قرّبت من طرف، بيشدها أكتر فبتكمّل ناحيته ‡.'} showAr=${ar} />
      <${Reset} f=${() => { setK(-5); setS(1); }} /></figure>`;
  }

  /* ── sections 12 and 13: the equilateral triangle, Sheet 1 questions 4 and 6 ── */
  const T7 = [
    { en: 'Question 4: the force on the <b>7 µC</b> at the top. The side is 0.50 m and every angle is 60°.', ar: 'سؤال 4: القوة على الـ <bdi dir="ltr">7 µC</bdi> اللي فوق. الضلع <bdi dir="ltr">0.50 m</bdi> وكل زاوية 60.' },
    { en: 'The +2 µC <b>repels</b> it: F₁ = 0.503 N, up and to the right.', ar: 'الـ <bdi dir="ltr">+2 µC</bdi> <b>بتزقها</b> لفوق ويمين: <span class="ltr">F₁ = 0.503 N</span>' },
    { en: 'The −4 µC <b>attracts</b> it: F₂ = 1.01 N, down and to the right.', ar: 'الـ <bdi dir="ltr">−4 µC</bdi> <b>بتشدها</b> لتحت ويمين: <span class="ltr">F₂ = 1.01 N</span>' },
    { en: 'Both point right, so x adds: (0.503 + 1.01) cos 60° = <b>0.755 N</b>. In y they are opposite: (0.503 − 1.01) sin 60° = <b>−0.436 N</b>.', ar: 'الاتنين يمين فالـ x بيتجمع، وواحدة فوق وواحدة تحت فالـ y بيتطرح: <span class="ltr">Fx = 0.755 N</span><span class="ltr">Fy = −0.436 N</span>' },
    { en: 'Resultant: F = (0.755 î − 0.436 ĵ) N, size <b>0.872 N</b>, 30° below +x.', ar: 'المحصلة مقدارها <bdi dir="ltr">0.872 N</bdi>، و 30 درجة تحت محور x الموجب.' }
  ];
  const T2 = [
    { en: 'Question 6: the same triangle, but the force on the <b>2 µC</b> at the origin.', ar: 'سؤال 6: نفس المثلث، بس القوة على الـ <bdi dir="ltr">2 µC</bdi> اللي في الأصل.' },
    { en: 'The +7 µC <b>repels</b> it: F₂₁ = 0.503 N, down and to the left.', ar: 'الـ <bdi dir="ltr">+7 µC</bdi> <b>بتزقها</b> لتحت وشمال: <span class="ltr">F₂₁ = 0.503 N</span>' },
    { en: 'The −4 µC <b>attracts</b> it: F₃₁ = 0.288 N, straight to the right.', ar: 'الـ <bdi dir="ltr">−4 µC</bdi> <b>بتشدها</b> يمين: <span class="ltr">F₃₁ = 0.288 N</span>' },
    { en: 'x: 0.288 − 0.503 cos 60° = <b>0.036 N</b>. y: −0.503 <b>sin</b> 60° = <b>−0.436 N</b>. The solved sheet wrote cos here by mistake ‡.', ar: 'المركبات: <span class="ltr">Fx = 0.288 − 0.503 cos 60° = 0.036 N</span><span class="ltr">Fy = −0.503 sin 60° = −0.436 N</span>حل الشيت كاتب cos في الـ y بالغلط ‡.' },
    { en: 'Resultant: F = (0.036 î − 0.436 ĵ) N, size <b>0.437 N</b>, almost straight down.', ar: 'المحصلة مقدارها <bdi dir="ltr">0.437 N</bdi>، تقريبًا لتحت على طول.' }
  ];
  function Equi({ ar }) {
    const [w, setW] = useState(7), t = w === 7, steps = t ? T7 : T2, [i, ctl] = useSteps(5, 5000), C = Math.cos(Math.PI / 3), H = Math.sin(Math.PI / 3), K = t ? 80 : 110;
    const A = [80, 188], B = [240, 188], D = [160, 188 - 160 * H], F1 = .50344 * K, F2 = 1.00688 * K, F3 = .28768 * K, off = (x, y, ux, uy, L, c) => Vec(x + 13 * ux, y + 13 * uy, ux * (L - 13), uy * (L - 13), c);
    return html`<figure className="fig"><${Fr}>
      <${Tabs} label="Force on" items=${[[7, 'Q4: force on 7 µC'], [2, 'Q6: force on 2 µC']]} v=${w} set=${v => { setW(v); ctl.go(0); }} />
      <svg className="phv1-svg" viewBox="0 0 330 252" role="img" aria-label=${'Equilateral triangle with 2, minus 4 and 7 microcoulomb, forces on the ' + w + ' microcoulomb charge'}>
        ${Wire(`M${A.join(' ')}H${B[0]}L${D[0]} ${D[1].toFixed(1)}Z`)}${tx(160, 206, '0.50 m', 'phv1-m')}${tx(98, 180, '60°')}
        ${t ? html`<g>${i >= 1 && off(D[0], D[1], C, -H, F1, 'k')}${i >= 1 && tx(188, 20, 'F₁ = 0.503 N', 'phv1-k')}${i >= 2 && off(D[0], D[1], C, H, F2, 'k')}${i >= 2 && tx(212, 122, 'F₂ = 1.01 N', 'phv1-k')}${i >= 4 && Vec(D[0] + 11, D[1] + 7, .75516 * K - 11, .43600 * K - 7, 'r')}${i >= 4 && tx(228, 88, 'F = 0.872 N', 'phv1-r')}</g>`
          : html`<g>${i >= 1 && off(A[0], A[1], -C, H, F1, 'k')}${i >= 1 && tx(10, 216, 'F₂₁', 'phv1-k')}${i >= 2 && off(A[0], A[1], 1, 0, F3, 'k')}${i >= 2 && tx(100, 226, 'F₃₁ = 0.288 N', 'phv1-k')}${i >= 4 && Vec(A[0] + 1, A[1] + 13, .03596 * K - 1, .43600 * K - 13, 'r')}${i >= 4 && tx(92, 247, 'F = 0.437 N', 'phv1-r')}</g>`}
        ${Ball(...A, 1)}${Ball(...B, -1)}${Ball(...D, 1)}${tx(62, 184, '+2 µC', 'phv1-e')}${tx(258, 184, '−4 µC')}${tx(142, 48, '+7 µC', 'phv1-e')}</svg></${Fr}>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  Object.assign(window.FIGS = window.FIGS || {}, { 'ph-rods': Rods, 'ph-rubbing': Rubbing, 'ph-quantized': Quantum, 'ph-coulomb': Coulomb, 'ph-inverse-square': InvSq, 'ph-force-pair': Pair, 'ph-right-triangle': Triangle, 'ph-axes-5nc': Axes, 'ph-zero-point': Balance, 'ph-bead': Bead, 'ph-equilateral': Equi });
})();

/* ── part L2 ── */
/* ── part L2 ── */
// Physics visuals, Lecture 2 (electric field and field lines): the test charge as a detector, F = qE, the field of a point charge against distance, where the field is zero,
// Example 2.2, the dipole proof (Example 2.3), field lines with the tangent rule, reading the line figures of the sheet and the bank, Example 2.4 between plates, and Sheet 2 questions 5 and 8.
// Arrows and field lines are computed from the charges, not drawn by eye. Drawings where lines are counted use the in-plane field (1/r), so that the number of lines follows the charge.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar, pop } = window.FIGKIT;
  const CSS = `
.phv2-svg{ display:block; width:100%; height:auto; max-width:460px !important; margin:0 auto; }
.phv2-svg text{ fill:var(--ink); font-family:var(--body); font-size:15px; } .phv2-svg text.phv2-m{ text-anchor:middle; } .phv2-svg text.phv2-e{ text-anchor:end; }
.phv2-svg text.phv2-k{ fill:var(--fig-k); font-weight:700; } .phv2-svg text.phv2-r{ fill:var(--pen); font-weight:700; } .phv2-svg text.phv2-g{ fill:var(--graphite); } .phv2-svg text.phv2-i{ font-style:italic; }
.phv2-w{ fill:none; stroke:var(--ink); stroke-width:1.5; stroke-linejoin:round; }
.phv2-d{ fill:none; stroke:var(--graphite); stroke-width:1.3; stroke-dasharray:5 4; }
.phv2-l{ fill:none; stroke:var(--graphite); stroke-width:1.4; } .phv2-l.phv2-k{ stroke:var(--fig-k); stroke-width:2.2; }
.phv2-h{ fill:var(--graphite); } .phv2-h.phv2-k{ fill:var(--fig-k); }
.phv2-box{ max-width:460px; margin:0 auto; color:var(--ink); }
.phv2-sum{ margin:8px 0 0; text-align:center; font-weight:700; font-size:.94rem; line-height:1.45; color:var(--ink); } .phv2-sum em{ font-style:normal; color:var(--fig-k); }
.phv2-rg{ display:grid; grid-template-columns:1fr auto; gap:0 10px; align-items:center; margin:8px 0 0; font-size:.88rem; line-height:1.3; color:var(--ink); }
.phv2-rg input{ grid-column:1 / -1; width:100%; margin:0; min-height:28px; accent-color:var(--fig-s); } .phv2-rg b{ white-space:nowrap; }
.phv2-tabs{ display:grid; grid-auto-flow:column; grid-auto-columns:minmax(0,1fr); gap:6px; margin:8px 0 0; }
.phv2-tabs button{ font:700 .84rem/1.2 var(--body); min-height:36px; padding:5px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.phv2-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.phv2-tb{ display:grid; border:1px solid var(--line); border-radius:8px; overflow:hidden; margin:8px 0 0; background:var(--paper); }
.phv2-tb span{ padding:4px 5px; font-size:.86rem; line-height:1.35; text-align:center; border-top:1px solid var(--line); color:var(--ink); } .phv2-tb span.phv2-th{ border-top:0; font-weight:700; background:var(--paper-2); } .phv2-tb span.phv2-r{ color:var(--pen); font-weight:700; } .phv2-tb span.phv2-k{ color:var(--fig-k); font-weight:700; }
`;
  if (!document.getElementById('phv2-css')) { const s = document.createElement('style'); s.id = 'phv2-css'; s.textContent = CSS; document.head.appendChild(s); }

  const COL = { k: 'var(--fig-k)', r: 'var(--pen)', i: 'var(--ink)', g: 'var(--graphite)' };
  const tx = (x, y, s, c) => html`<text x=${x} y=${y} className=${c || ''}>${s}</text>`;
  const Dot = (x, y) => html`<circle cx=${x} cy=${y} r="3.6" fill="var(--ink)" />`;
  // a vector from (x, y) by (dx, dy) in screen pixels; c = k (field), r (force), i (ink), g (grey)
  const Vec = (x, y, dx, dy, c = 'k', w = 2.6) => { const L = Math.hypot(dx, dy); if (L < 1) return null; const u = dx / L, v = dy / L, h = Math.min(10, L * .7), bx = x + dx - u * h, by = y + dy - v * h, s = h * .48;
    return html`<g><path d=${`M${x} ${y}L${bx.toFixed(1)} ${by.toFixed(1)}`} stroke=${COL[c]} strokeWidth=${w} fill="none" /><path d=${`M${(x + dx).toFixed(1)} ${(y + dy).toFixed(1)}L${(bx - v * s).toFixed(1)} ${(by + u * s).toFixed(1)}L${(bx + v * s).toFixed(1)} ${(by - u * s).toFixed(1)}Z`} fill=${COL[c]} /></g>`; };
  // a charge: s = 1 (red, +) or -1 (accent, −)
  const Chg = (x, y, s, r = 10) => html`<g><circle cx=${x} cy=${y} r=${r} fill=${`color-mix(in srgb, ${s > 0 ? 'var(--pen)' : 'var(--fig-k)'} 26%, var(--paper))`} stroke=${s > 0 ? 'var(--pen)' : 'var(--fig-k)'} strokeWidth="1.8" /><path d=${`M${x - r * .5} ${y}h${r}` + (s > 0 ? `M${x} ${y - r * .5}v${r}` : '')} stroke="var(--ink)" strokeWidth="2" /></g>`;
  const Rng = ({ label, val, ...p }) => html`<label className="phv2-rg"><span>${label}</span><b>${val}</b><input type="range" onChange=${() => {}} aria-label=${label} ...${p} /></label>`;
  const Tabs = ({ items, v, set, label }) => html`<div className="phv2-tabs" role="group" aria-label=${label}>${items.map(([k, t]) => html`<button key=${k} aria-pressed=${String(v === k)} onClick=${() => set(k)}>${t}</button>`)}</div>`;
  const Table = ({ cols, rows }) => html`<div className="phv2-tb" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => { const [t, k] = [].concat(c); return html`<span key=${i + '-' + j} className=${i === 0 ? 'phv2-th' : k || ''}>${t}</span>`; }))}</div>`;
  const Reset = ({ f }) => html`<div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${f}>↻ Reset</button></div>`;
  const Fr = ({ children }) => html`<div className="fig-stage"><div className="phv2-box" dir="ltr">${children}</div></div>`;
  const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  const sci = (x, d = 2) => { const [m, e] = x.toExponential(d).split('e'); return m + ' × 10' + [...String(+e)].map(c => SUP[c]).join(''); };
  const KE = 8.99e9;

  /* ── field lines: Q = [[x, y, q], ...] in screen pixels; n = 2 for the real 1/r² field, 1 for the in-plane 1/r field ── */
  const fieldAt = (Q, x, y, n) => Q.reduce(([a, b], [cx, cy, q]) => { const dx = x - cx, dy = y - cy, r = Math.hypot(dx, dy), k = q / Math.pow(r, n + 1); return [a + k * dx, b + k * dy]; }, [0, 0]);
  // follow the field from a point near charge s; stops at a negative charge or far away. Returns the points and the charge reached (or -1)
  function trace(Q, s, ang, n, R = 11) {
    let x = Q[s][0] + R * Math.cos(ang), y = Q[s][1] - R * Math.sin(ang); const sg = Math.sign(Q[s][2]), P = [[x, y]];
    for (let i = 0; i < 4000; i++) {
      const near = Math.min(...Q.map(c => Math.hypot(x - c[0], y - c[1]))), h = Math.max(1, Math.min(60, near * .06)) * sg;
      const st = (a, b) => { const [u, v] = fieldAt(Q, a, b, n), m = Math.hypot(u, v) || 1; return [u / m, v / m]; };
      const [u, v] = st(x, y), [p, q] = st(x + u * h / 2, y + v * h / 2); x += p * h; y += q * h; P.push([x, y]);
      const e = Q.findIndex(c => Math.sign(c[2]) !== sg && Math.hypot(x - c[0], y - c[1]) < R + .6); if (e >= 0) return { P, e };
      if (Math.hypot(x - 165, y - 100) > 6000) break;
    }
    return { P, e: -1 };
  }
  // draw one line with an arrowhead in the middle of every part that can be seen; back = the points run against the field
  function Line({ P, W, H, on, back }) {
    const vis = ([x, y]) => x > 4 && x < W - 4 && y > 4 && y < H - 4, runs = []; let cur = null;
    P.forEach(p => { if (vis(p)) { if (!cur) runs.push(cur = []); cur.push(p); } else cur = null; });
    const heads = runs.filter(r => r.length > 6).map(r => { let L = 0; const S = r.map((p, i) => i ? L += Math.hypot(p[0] - r[i - 1][0], p[1] - r[i - 1][1]) : 0), j = Math.max(1, S.findIndex(s => s >= L * .55)), [x, y] = r[j], [a, b] = r[j - 1], m = Math.hypot(x - a, y - b) || 1, g = back ? -1 : 1, u = g * (x - a) / m, v = g * (y - b) / m;
      return L < 16 ? '' : `M${(x + u * 5).toFixed(1)} ${(y + v * 5).toFixed(1)}L${(x - u * 4 - v * 4).toFixed(1)} ${(y - v * 4 + u * 4).toFixed(1)}L${(x - u * 4 + v * 4).toFixed(1)} ${(y - v * 4 - u * 4).toFixed(1)}Z`; }).join('');
    const c = on ? ' phv2-k' : '';
    return html`<g><path className=${'phv2-l' + c} d=${runs.map(r => 'M' + r.filter((p, i) => i % 2 === 0 || i === r.length - 1).map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L')).join('')} /><path className=${'phv2-h' + c} d=${heads} /></g>`;
  }
  const memo = {}; const once = (k, f) => memo[k] || (memo[k] = f());
  const deg = Math.PI / 180, fan = (n, off = 0) => Array.from({ length: n }, (_, i) => (off + i * 360 / n) * deg);

  /* ── section 0: the test charge is only a detector (Figure 2.1) ── */
  function Detector({ ar }) {
    const [q, setQ] = useState(1), [on, setOn] = useState(true), E = KE * 2e-9 / .01, F = E * q * 1e-3; // q in pC, F in nN
    return html`<figure className="fig"><${Fr}>
      <svg className="phv2-svg" viewBox="0 0 330 142" role="img" aria-label="A large positive charge Q, and the field arrow at a point P to its right, pointing away from Q">
        <circle cx="62" cy="62" r="42" fill="color-mix(in srgb, var(--pen) 22%, var(--paper))" stroke="var(--pen)" strokeWidth="1.8" />
        ${[[38, 44], [62, 34], [86, 44], [30, 66], [94, 66], [42, 86], [66, 90], [84, 82]].map(([x, y]) => html`<path key=${x + '-' + y} d=${`M${x - 5} ${y}h10M${x} ${y - 5}v10`} stroke="var(--ink)" strokeWidth="1.7" />`)}${tx(62, 69, 'Q', 'phv2-m phv2-i')}
        ${on ? Chg(190, 62, 1) : html`<circle cx="190" cy="62" r="10" fill="none" className="phv2-d" />`}${tx(188, 42, on ? 'q₀' : 'P', 'phv2-m phv2-i')}
        ${Vec(204, 56, 84, 0, 'k', 3)}${tx(296, 61, 'E', 'phv2-k phv2-i')}
        ${on && html`<g>${Vec(204, 74, 22 * q, 0, 'r')}${tx(212 + 22 * q, 82, 'F', 'phv2-r phv2-i')}</g>`}
        <path className="phv2-w" d="M62 120H190M62 114v12M190 114v12" />${tx(126, 138, '10 cm', 'phv2-m')}</svg>
      <${Tabs} label="Test charge" items=${[[true, 'Test charge at P'], [false, 'Take it away']]} v=${on} set=${setOn} />
      <${Rng} label="Test charge q₀" val=${q + ' pC'} min="1" max="4" step="1" value=${q} disabled=${!on} onInput=${e => setQ(+e.target.value)} />
      <${Table} cols="1fr 1fr 1.2fr" rows=${[['q₀', 'Force F', 'E = F / q₀'], [on ? q + ' pC' : 'none', [on ? F.toFixed(1) + ' nN' : 'none', 'phv2-r'], ['1800 N/C', 'phv2-k']]]} /></${Fr}>
      <${Cap} en=${on ? 'Q = 2 nC, our numbers. Make q₀ bigger: the <b>force</b> grows with it, but <b>F / q₀ stays 1800 N/C</b>. The field belongs to Q.' : 'No test charge, so no force. But the field is <b>still there</b>: it is a property of its <b>source</b>. The test charge only detected it.'}
        ar=${on ? 'الأرقام من عندنا، و Q تساوي <bdi dir="ltr">2 nC</bdi>. كبّر q₀: <b>القوة</b> بتكبر معاها، بس <b>القسمة ثابتة</b> على <bdi dir="ltr">1800 N/C</bdi>. المجال بتاع Q.' : 'مفيش شحنة اختبار، يبقى مفيش قوة. بس المجال <b>لسه موجود</b> لأنه خاصية <b>للمصدر</b>. شحنة الاختبار كانت كاشف بس.'} showAr=${ar} />
      <${Reset} f=${() => { setQ(1); setOn(true); }} /></figure>`;
  }

  /* ── section 1: F = qE, along E or against it (Example 2.1) ── */
  function Force({ ar }) {
    const [s, setS] = useState(1), [q, setQ] = useState(4), [E, setE] = useState(5), F = q * E / 100, L = 18 + F * 105;
    return html`<figure className="fig"><${Fr}>
      <svg className="phv2-svg" viewBox="0 0 330 128" role="img" aria-label=${'Uniform field to the right. The force on a ' + (s > 0 ? 'positive charge points right' : 'negative charge points left')}>
        ${[16, 44, 84, 112].map(y => html`<g key=${y}>${Vec(14, y, 290, 0, 'k', 1 + E * .16)}</g>`)}${tx(308, 34, 'E', 'phv2-k phv2-i')}
        ${Vec(165 + s * 12, 64, s * L, 0, 'r', 4)}${Chg(165, 64, s, 12)}${tx(165 + s * (L + 24), 69, 'F', 'phv2-m phv2-r phv2-i')}</svg>
      <${Tabs} label="Sign of the charge" items=${[[1, 'q is positive'], [-1, 'q is negative']]} v=${s} set=${setS} />
      <${Rng} label="Size of the charge" val=${q + ' µC'} min="1" max="8" step="1" value=${q} onInput=${e => setQ(+e.target.value)} />
      <${Rng} label="Field E" val=${E + ' × 10⁴ N/C'} min="1" max="10" step="1" value=${E} onInput=${e => setE(+e.target.value)} />
      <p className="phv2-sum">F = (${q} × 10⁻⁶)(${E} × 10⁴) = <em>${+F.toFixed(2)} N</em>, to the ${s > 0 ? 'right' : 'left'}</p></${Fr}>
      <${Cap} en=${s > 0 ? '<b>Positive:</b> F is in the <b>same direction</b> as E. 4 µC in 5 × 10⁴ N/C is Example 2.1: <b>0.2 N</b>.' : '<b>Negative:</b> the size is the same, but F is <b>opposite</b> to E.'}
        ar=${s > 0 ? 'لو <b>موجبة</b>: القوة في <b>نفس اتجاه</b> المجال. الأرقام اللي بادئين بيها هي مثال 2.1 وناتجه <bdi dir="ltr">0.2 N</bdi>.' : 'لو <b>سالبة</b>: نفس المقدار بالظبط، بس القوة <b>عكس</b> المجال.'} showAr=${ar} />
      <${Reset} f=${() => { setS(1); setQ(4); setE(5); }} /></figure>`;
  }

  /* ── section 2: E = k|q|/r² (bank Q17) ── */
  function Distance({ ar }) {
    const [s, setS] = useState(1), [r, setR] = useState(10), Ef = r => KE * 2e-9 / (r / 100) ** 2, X = r => 44 + r * 8, Y = E => 196 - E / 7500 * 112, x = X(r), E = Ef(r);
    const FR = { 5: '4 times', 10: '1', 15: '4/9', 20: '1/4', 25: '4/25', 30: '1/9' };
    return html`<figure className="fig"><${Fr}>
      <svg className="phv2-svg" viewBox="0 0 330 220" role="img" aria-label="A point charge, a point P at distance r, and the graph of the field against the distance">
        <path className="phv2-d" d=${`M44 38H${x}`} />${Chg(44, 38, s)}${Vec(s > 0 ? x : x, 38, s * 26, 0, 'k', 3)}${Dot(x, 38)}${tx(x - 2, 24, 'P', 'phv2-m phv2-i')}${tx(44, 20, s > 0 ? '+2 nC' : '−2 nC', 'phv2-m')}
        <path className="phv2-w" d="M44 200V76M38 86L44 76L50 86M38 196H318M308 190l10 6l-10 6" />${tx(54, 84, 'E (N/C)', 'phv2-i')}
        <path d=${'M' + Array.from({ length: 53 }, (_, i) => { const a = 5 + i / 2; return X(a) + ' ' + Y(Ef(a)).toFixed(1); }).join('L')} fill="none" stroke="var(--fig-k)" strokeWidth="3" />
        <path className="phv2-d" d=${`M${x} 44V196M44 ${Y(E)}H${x}`} /><circle cx=${x} cy=${Y(E)} r="5.5" fill="var(--pen)" />
        ${[10, 20, 30].map(v => html`<g key=${v}><path className="phv2-w" d=${`M${X(v)} 192v8`} />${tx(X(v), 215, v + ' cm', 'phv2-m')}</g>`)}</svg>
      <${Tabs} label="Sign of the source" items=${[[1, 'Source +'], [-1, 'Source −']]} v=${s} set=${setS} />
      <${Rng} label="Distance r" val=${r + ' cm'} min="5" max="30" step="5" value=${r} onInput=${e => setR(+e.target.value)} />
      <${Table} cols="1fr 1fr 1.3fr" rows=${[['r', 'E (N/C)', 'against 10 cm'], [(r / 100).toFixed(2) + ' m', [String(Math.round(E + 1e-6)), 'phv2-k'], FR[r]]]} /></${Fr}>
      <${Cap} en=${'Bank Q17 is r = 10 cm: about <b>1800 N/C</b>. Double r and E is a <b>quarter</b>. The arrow shows the direction only: ' + (s > 0 ? '<b>away</b> from +.' : '<b>toward</b> −.')}
        ar=${'سؤال 17 في البنك عند <bdi dir="ltr">10 cm</bdi>: حوالي <bdi dir="ltr">1800 N/C</bdi>. ضاعف المسافة، المجال يبقى <b>الربع</b>. والسهم للاتجاه بس: ' + (s > 0 ? '<b>بعيد</b> عن الموجب.' : '<b>ناحية</b> السالب.')} showAr=${ar} />
      <${Reset} f=${() => { setS(1); setR(10); }} /></figure>`;
  }

  /* ── section 5: slide P along the line and look for zero (Sheet 2 Q2, and a same-sign pair) ── */
  function Zero({ ar }) {
    const [m, setM] = useState('q2'), [x, setX] = useState(-1), Q = m === 'q2' ? [-2.5, 6] : [4, 9], X = v => 30 + (v + 2.5) * 60;
    const f = (q, c) => 8.99 * q * Math.sign(x - c) / (x - c) ** 2, bad = Math.min(Math.abs(x), Math.abs(x - 1)) < .07, E1 = bad ? 0 : f(Q[0], 0), E2 = bad ? 0 : f(Q[1], 1), E = E1 + E2, zero = !bad && Math.abs(E) < .02, len = e => 105 * e / (Math.abs(e) + 8), sg = v => (v < 0 ? '−' : '+') + Math.abs(v).toFixed(2), where = x < 0 ? 0 : x < 1 ? 1 : 2;
    const T = m === 'q2' ? [['<b>Left of the −2.50 µC:</b> the two arrows are opposite. Move until they are equal.', 'على <b>شمال السالبة</b>: السهمين عكس بعض. اتحرك لحد ما يتساووا.'], ['<b>Between them</b> both arrows point left, so they add. No zero here.', 'في <b>النص بينهم</b> السهمين الاتنين شمال، فبيتجمعوا. مفيش صفر هنا.'], ['<b>Right of the 6.00 µC:</b> opposite arrows, but the bigger charge is also nearer. It always wins.', 'على <b>يمين الـ 6</b>: السهمين عكس بعض، بس الشحنة الكبيرة هي كمان الأقرب، فبتكسب دايمًا.']]
      : [['<b>Outside, on the left:</b> both arrows point left and add.', 'من <b>بره على الشمال</b>: السهمين الاتنين شمال وبيتجمعوا.'], ['<b>Between them</b> the arrows are opposite. The zero is nearer the <b>smaller</b> charge.', 'في <b>النص بينهم</b> السهمين عكس بعض. ومكان الصفر أقرب للشحنة <b>الأصغر</b>.'], ['<b>Outside, on the right:</b> both arrows point right and add.', 'من <b>بره على اليمين</b>: السهمين الاتنين يمين وبيتجمعوا.']];
    const cap = zero ? (m === 'q2' ? ['<b>Zero!</b> x = −1.82 m: that is <b>1.82 m to the left of the −2.50 µC</b>, the answer of Sheet 2, Q2.', 'وصلت <b>للصفر</b>! المكان <b>1.82 متر على شمال الشحنة السالبة</b>، وده حل مسألة 2 في الشيت.'] : ['<b>Zero!</b> x = 0.40 m, between the charges and nearer the 4 µC (our example).', 'وصلت <b>للصفر</b>! المكان <bdi dir="ltr">x = 0.40 m</bdi>، بين الشحنتين وأقرب للـ 4 (مثال من عندنا).']) : bad ? ['Too close to a charge: the field there is huge. Move away.', 'قريب أوي من شحنة والمجال هناك ضخم. ابعد شوية.'] : T[where];
    return html`<figure className="fig"><${Fr}>
      <${Tabs} label="Pair of charges" items=${[['q2', 'Sheet 2, Q2'], ['same', 'Same signs']]} v=${m} set=${k => { setM(k); setX(k === 'q2' ? -1 : .7); }} />
      <svg className="phv2-svg" viewBox="0 0 330 168" role="img" aria-label="Two charges one metre apart on a line, a movable point P, and the arrows of the two fields at P">
        <path className="phv2-w" d="M16 44H316" />${Chg(X(0), 44, Math.sign(Q[0]), 9)}${Chg(X(1), 44, 1, 11)}${tx(X(0) - 4, 24, m === 'q2' ? '−2.50' : '+4', 'phv2-m')}${tx(X(1) + 6, 24, m === 'q2' ? '+6.00 µC' : '+9 µC', 'phv2-m')}
        <path d=${`M${X(x)} 50l-7 13h14Z`} fill="var(--pen)" />${tx(X(x), 78, 'P', 'phv2-m phv2-r')}
        <path className="phv2-d" d="M165 86V166" />
        ${[[E1, 98, 'E₁', 'i'], [E2, 124, 'E₂', 'i'], [zero ? 0 : E, 152, 'E', 'k']].map(([e, y, n, c]) => html`<g key=${n}>${tx(6, y + 5, n, c === 'k' ? 'phv2-k' : '')}${Vec(165, y, len(e), 0, c, c === 'k' ? 4 : 2.6)}<circle cx="165" cy=${y} r="3.2" fill="var(--ink)" /></g>`)}</svg>
      <${Rng} label="Position of P (left charge at 0)" val=${x.toFixed(2).replace('-', '−') + ' m'} min="-2.5" max="2" step="0.02" value=${x} onInput=${e => setX(+(+e.target.value).toFixed(2))} />
      <${Table} cols="1fr 1fr 1.1fr" rows=${[['E₁ (kN/C)', 'E₂ (kN/C)', 'Sum (kN/C)'], bad ? ['...', '...', '...'] : [sg(E1), sg(E2), [zero ? '0' : sg(E), 'phv2-k']]]} /></${Fr}>
      <${Cap} en=${cap[0]} ar=${cap[1]} showAr=${ar} />
      <${Reset} f=${() => { setM('q2'); setX(-1); }} /></figure>`;
  }

  /* ── section 4: Example 2.2 (Figure 2.2); lengths 300 px per metre, fields 25 px per 10⁵ N/C ── */
  function Two({ ar }) {
    const steps = [
      { en: 'Example 2.2. +7 µC at the origin, −5 µC at x = 0.30 m. Find E at P(0, 0.4).', ar: 'مثال 2.2: المطلوب المجال عند P من الشحنتين.' },
      { en: '<b>Distances.</b> r₁ = 0.4 m. r₂ is the hypotenuse of a 3-4-5 triangle: <b>0.5 m</b>. So cos θ = 3/5 and sin θ = 4/5.', ar: 'المسافات: الأولى <bdi dir="ltr">0.4 m</bdi>، والتانية وتر المثلث: <span class="ltr">r₂ = √(0.3² + 0.4²) = 0.5 m</span>' },
      { en: '<b>E₁</b> points <b>away</b> from +7 µC: straight up. Size <b>3.9 × 10⁵ N/C</b>.', ar: 'السهم الأول <b>بيبعد</b> عن الموجبة، يعني لفوق: <span class="ltr">E₁ = 3.9 × 10⁵ N/C</span>' },
      { en: '<b>E₂</b> points <b>toward</b> −5 µC: right and down. Size <b>1.8 × 10⁵ N/C</b>.', ar: 'السهم التاني <b>رايح</b> للسالبة، يعني يمين وتحت: <span class="ltr">E₂ = 1.8 × 10⁵ N/C</span>' },
      { en: '<b>Split E₂:</b> 3/5 of it to the right (+1.1) and 4/5 of it down (−1.4).', ar: 'حلّل السهم التاني: <span class="ltr">x: +3/5 E₂ = +1.1 × 10⁵</span><span class="ltr">y: −4/5 E₂ = −1.4 × 10⁵</span>' },
      { en: '<b>Add:</b> x is 1.1, y is 3.9 − 1.4 = 2.5. So E = <b>2.7 × 10⁵ N/C</b>, at <b>66°</b> above +x.', ar: 'اجمع كل محور لوحده: <span class="ltr">Ex = 1.1,  Ey = 3.9 − 1.4 = 2.5</span>والمحصلة <bdi dir="ltr">2.7 × 10⁵ N/C</bdi> بزاوية <bdi dir="ltr">66°</bdi>.' }
    ];
    const [i, ctl] = useSteps(steps.length, 4600), e1 = KE * 7e-6 / .16 / 1e5, e2 = KE * 5e-6 / .25 / 1e5, K = 25, ox = 90, oy = 246, py = 126, ax = .6 * e2 * K, ay = .8 * e2 * K;
    return html`<figure className="fig"><${Fr}>
      <svg className="phv2-svg" viewBox="0 0 330 272" role="img" aria-label="Example 2.2: plus 7 microcoulomb at the origin, minus 5 microcoulomb on the x axis, point P above the origin, with the two field arrows and their resultant">
        <path className="phv2-w" d="M90 246V8M85 17L90 8L95 17M60 246H322M313 241l9 5l-9 5" />${tx(76, 18, 'y', 'phv2-i')}${tx(312, 266, 'x', 'phv2-i')}
        <path className="phv2-d" d=${`M90 ${py}L180 ${oy}`} style=${i >= 1 ? { stroke: 'var(--pen)', strokeWidth: 2 } : {}} />
        ${tx(84, 190, '0.40 m', 'phv2-e')}${tx(135, 266, '0.30 m', 'phv2-m')}${i >= 1 && tx(148, 190, 'r₂ = 0.50 m', 'phv2-r')}
        ${i >= 1 && html`<g><path className="phv2-w" d="M154 246A26 26 0 0 1 164.4 225.2" />${tx(141, 238, 'θ', 'phv2-i')}</g>`}
        ${i >= 5 && html`<path className="phv2-d" d=${`M90 ${py - e1 * K}l${ax} ${ay}L${90 + ax} ${py + ay}`} />`}
        ${i >= 2 && Vec(90, py, 0, -e1 * K, 'i')}${i >= 2 && tx(66, 44, 'E₁')}
        ${i >= 3 && Vec(90, py, ax, ay, 'i')}${i >= 3 && tx(122, 168, 'E₂')}
        ${i === 4 && html`<g>${Vec(90, py, ax, 0, 'r')}${Vec(90, py, 0, ay, 'r')}</g>`}
        ${i >= 5 && Vec(90, py, ax, ay - e1 * K, 'k', 3.6)}${i >= 5 && html`<g>${tx(122, 62, 'E', 'phv2-k')}<path className="phv2-d" d=${`M90 ${py}H140`} />${tx(112, 118, '66°', 'phv2-k')}</g>`}
        ${Chg(ox, oy, 1)}${Chg(180, oy, -1)}${tx(66, 266, '+7 µC', 'phv2-m')}${tx(214, 238, '−5 µC', 'phv2-m')}${Dot(90, py)}${tx(74, py + 5, 'P', 'phv2-i')}
        ${i >= 2 && tx(176, 40, 'E₁ = 3.9')}${i >= 3 && tx(176, 62, 'E₂ = 1.8')}${i >= 5 && tx(176, 86, 'E = 1.1 i + 2.5 j', 'phv2-k')}${i >= 5 && tx(176, 108, 'size 2.7', 'phv2-k')}${i >= 2 && tx(176, 18, 'in 10⁵ N/C:', 'phv2-g')}</svg></${Fr}>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 6: the dipole proof (Example 2.3) ── */
  function Dipole({ ar }) {
    const steps = [
      { en: 'A <b>dipole</b>: +q and −q, a distance 2a apart. P is on the y axis.', ar: 'الـ <b>dipole</b>: شحنتين <bdi dir="ltr">+q</bdi> و <bdi dir="ltr">−q</bdi> بينهم 2a.' },
      { en: '<b>Step 1.</b> P is equally far from both, so the sizes are equal: ' + "<math><mrow><msub><mi>E</mi><mn>1</mn></msub><mo>=</mo><msub><mi>E</mi><mn>2</mn></msub><mo>=</mo><msub><mi>k</mi><mi>e</mi></msub><mfrac><mi>q</mi><mrow><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><msup><mi>a</mi><mn>2</mn></msup></mrow></mfrac></mrow></math>", ar: 'خطوة 1: النقطة على نفس البعد من الاتنين، يبقى المقدارين متساويين.' },
      { en: '<b>Step 2.</b> The y parts cancel (one up, one down). The x parts add: ' + "<math><mrow><mi>E</mi><mo>=</mo><mn>2</mn><msub><mi>E</mi><mn>1</mn></msub><mrow><mspace width=\"0.1667em\"></mspace><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi></mrow></math>", ar: 'خطوة 2: مركبات y بتلغي بعض، ومركبات x بتتجمع.' },
      { en: '<b>Step 3.</b> From the triangle: ' + "<math><mrow><mrow><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi><mo>=</mo><mfrac><mi>a</mi><mi>r</mi></mfrac><mo>=</mo><mfrac><mi>a</mi><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><msup><mi>a</mi><mn>2</mn></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mn>1</mn><mi>/</mi><mn>2</mn></mrow></msup></mfrac></mrow></math>", ar: 'خطوة 3: الـ cos من المثلث، المجاور على الوتر.' },
      { en: '<b>Step 4.</b> Put it in: ' + "<math><mrow><mi>E</mi><mo>=</mo><msub><mi>k</mi><mi>e</mi></msub><mfrac><mrow><mn>2</mn><mi>q</mi><mi>a</mi></mrow><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><msup><mi>a</mi><mn>2</mn></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mn>3</mn><mi>/</mi><mn>2</mn></mrow></msup></mfrac></mrow></math>", ar: 'خطوة 4: عوّض، والأس بيبقى <bdi dir="ltr">3/2</bdi>.' },
      { en: '<b>Step 5.</b> Far away, y ≫ a, so neglect a²: ' + "<math><mrow><mi>E</mi><mo>=</mo><msub><mi>k</mi><mi>e</mi></msub><mfrac><mrow><mn>2</mn><mi>q</mi><mi>a</mi></mrow><msup><mi>y</mi><mn class=\"tml-sml-pad\">3</mn></msup></mfrac></mrow></math>" + ' along +x, from the + side to the − side.', ar: 'خطوة 5: بعيد أوي نهمل <bdi dir="ltr">a²</bdi> جنب <bdi dir="ltr">y²</bdi>. والاتجاه من ناحية الموجبة لناحية السالبة.' }
    ];
    const [i, ctl] = useSteps(steps.length, 5000), a = 72, h = 118, r = Math.hypot(a, h), K = 74, ux = a / r * K, uy = h / r * K, Py = 94, By = Py + h;
    return html`<figure className="fig"><${Fr}>
      <svg className="phv2-svg" viewBox="0 0 330 246" role="img" aria-label="Dipole with plus q on the left and minus q on the right; at P above the middle, E1 points up and right, E2 down and right, and the resultant points right">
        <path className="phv2-w" d=${`M165 ${By + 14}V6M160 15L165 6L170 15M40 ${By}H312M303 ${By - 5}l9 5l-9 5`} />${tx(150, 18, 'y', 'phv2-i')}${tx(300, By + 22, 'x', 'phv2-i')}
        <path className="phv2-d" d=${`M${165 - a} ${By}L165 ${Py}L${165 + a} ${By}`} style=${i === 3 ? { stroke: 'var(--pen)', strokeWidth: 2 } : {}} />
        ${tx(110, 152, 'r', 'phv2-i')}${tx(225, 178, 'r', 'phv2-i')}${tx(154, 186, 'y', 'phv2-i')}${tx(132, By + 20, 'a', 'phv2-m phv2-i')}${tx(198, By + 20, 'a', 'phv2-m phv2-i')}
        ${tx(114, By - 7, 'θ', 'phv2-i' + (i === 3 ? ' phv2-r' : ''))}${tx(206, By - 7, 'θ', 'phv2-i')}
        ${i >= 1 && html`<g>${Vec(165, Py, ux, -uy, 'i')}${Vec(165, Py, ux, uy, 'i')}${tx(172 + ux, Py - uy + 6, 'E₁')}${tx(176 + ux, Py + uy - 1, 'E₂')}</g>`}
        ${i === 2 && html`<g>${Vec(165, Py, 0, -uy, 'r')}${Vec(165, Py, 0, uy, 'r')}${tx(158, 56, 'cancel', 'phv2-e phv2-r')}</g>`}
        ${i >= 2 && html`<g><path className="phv2-d" d=${`M${165 + ux} ${Py - uy}L${165 + 2 * ux} ${Py}L${165 + ux} ${Py + uy}`} />${Vec(165, Py, 2 * ux, 0, 'k', 3.8)}${tx(174 + 2 * ux, Py + 5, 'E', 'phv2-k phv2-i')}</g>`}
        ${Chg(165 - a, By, 1)}${Chg(165 + a, By, -1)}${tx(165 - a, By + 28, '+q', 'phv2-m')}${tx(165 + a, By + 28, '−q', 'phv2-m')}${Dot(165, Py)}${tx(146, Py + 5, 'P', 'phv2-i')}</svg></${Fr}>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 7: field lines and the tangent rule (Figure 2.3) ── */
  function Lines({ ar }) {
    const [m, setM] = useState('p'), [k, setK] = useState(30), Q = m === 'p' ? [[165, 100, 1]] : m === 'n' ? [[165, 100, -1]] : [[105, 100, 1], [225, 100, -1]];
    const L = once('L' + m, () => m !== 'd' ? fan(12, 0).map(a => trace(Q, 0, a, 2).P) : fan(12, 15).map(a => trace(Q, 0, a, 2).P)), pi = 1; // the line that is walked
    const path = L[pi], back = m === 'n', seen = path.filter(p => p[0] > 10 && p[0] < 320 && p[1] > 14 && p[1] < 186), end = m === 'd' ? seen.length - 1 : seen.findIndex(p => Math.hypot(p[0] - 165, p[1] - 100) > 82), pt = seen[Math.round((k / 100) * end)];
    const [u, v] = fieldAt(Q, pt[0], pt[1], 2), e = Math.hypot(u, v) * 1e4, len = 14 + 46 * e / (e + 5);
    return html`<figure className="fig"><${Fr}>
      <${Tabs} label="Charges" items=${[['p', 'One +'], ['n', 'One −'], ['d', '+ and −']]} v=${m} set=${x => { setM(x); setK(30); }} />
      <svg className="phv2-svg" viewBox="0 0 330 200" role="img" aria-label=${m === 'p' ? 'Lines straight outward from a positive charge' : m === 'n' ? 'Lines straight inward to a negative charge' : 'Lines that leave the positive charge, bend, and end on the negative charge'}>
        ${L.map((P, j) => html`<${Line} key=${m + j} P=${P} W=${330} H=${200} on=${j === pi} back=${back} />`)}
        ${Q.map((c, j) => html`<g key=${j}>${Chg(c[0], c[1], c[2], 11)}</g>`)}
        ${Vec(pt[0], pt[1], u / Math.hypot(u, v) * len, v / Math.hypot(u, v) * len, 'r', 3.4)}<circle cx=${pt[0]} cy=${pt[1]} r="5" fill="var(--pen)" /></svg>
      <${Rng} label="Walk along the coloured line" val=${k + '%'} min="0" max="100" step="2" value=${k} onInput=${e => setK(+e.target.value)} />
      </${Fr}>
      <${Cap} en=${(m === 'p' ? '<b>Positive:</b> radially <b>outward</b>.' : m === 'n' ? '<b>Negative:</b> radially <b>inward</b>.' : 'Lines <b>begin on +</b> and <b>end on −</b> ‡.') + ' The red arrow is E: always <b>tangent</b> to the line, and longer where the lines are <b>close together</b>.'}
        ar=${(m === 'p' ? 'الشحنة <b>الموجبة</b>: الخطوط طالعة <b>لبره</b>.' : m === 'n' ? 'الشحنة <b>السالبة</b>: الخطوط داخلة <b>لجوه</b>.' : 'الخطوط <b>بتبدأ من الموجب</b> و <b>بتنتهي عند السالب</b> ‡.') + ' السهم الأحمر هو المجال: دايمًا <b>مماس</b> للخط، وأطول في المكان اللي الخطوط فيه <b>قريبة من بعض</b>.'} showAr=${ar} />
      <${Reset} f=${() => { setM('p'); setK(30); }} /></figure>`;
  }

  /* ── section 8: the three figures the doctors use (bank Q21, Sheet 2 Q7, Sheet 2 Q6) ── */
  const READ = {
    yz: { Q: [[105, 100, 1], [225, 100, -1]], H: 200, n: [12, 12], off: [15, 15] },
    r: { Q: [[165, 66, 3], [165, 146, -1]], H: 214, n: [18, 6], off: [0, 0] },
    t: { Q: [[165, 58, 1], [115, 144.6, 1], [215, 144.6, 1]], H: 200, n: [12, 12, 12], off: [15, 15, 15] }
  };
  function Read({ ar }) {
    const [m, setM] = useState('yz'), S = READ[m], Q = S.Q;
    const L = once('R' + m, () => { const o = []; Q.forEach((c, s) => { if (c[2] < 0) return; fan(S.n[s], S.off[s]).forEach(a => { const t = trace(Q, s, a, 1); o.push([t.P, t.e >= 0, false]); }); });
      // the lines that come back to Z from outside the picture are the same lines; nothing more to add for r and t
      return o; });
    const lab = { yz: [[105, 74, 'Y'], [225, 74, 'Z']], r: [[190, 60, 'q₂'], [165, 176, 'q₁']], t: [] }[m], num = L.filter(x => x[1]).length;
    const cap = { yz: ['<b>Bank Q21.</b> The arrows <b>leave Y</b> and <b>enter Z</b>, so Y is <b>positive</b> and Z is <b>negative</b>. The field is not strongest midway: the lines are closest beside the spheres.', 'سؤال 21 في البنك: الأسهم <b>طالعة من Y</b> و <b>داخلة على Z</b>، يبقى Y <b>موجبة</b> و Z <b>سالبة</b>. والمجال أقوى جنب الكورتين، مش في النص.'],
      r: ['<b>Sheet 2, Q7.</b> 18 lines leave q₂. Only the <b>6</b> coloured ones end on q₁. So q₁/q₂ = −6/18 = <b>−1/3</b>. In the choices you pick 1/3.', 'مسألة 7 في الشيت: فيه 18 خط طالعين من q₂، و <b>6</b> بس (الملونين) داخلين على q₁. النسبة: <span class="ltr">q₁/q₂ = −6/18 = −1/3</span>وفي الاختيارات خد <bdi dir="ltr">1/3</bdi>.'],
      t: ['<b>Sheet 2, Q6 (a).</b> Three equal + charges. The lines leave each charge and bend away; none joins two charges. At the <b>centre</b> the three fields cancel: <b>E = 0</b>.', 'مسألة 6 في الشيت: 3 شحنات موجبة متساوية. الخطوط بتبعد عن بعض ومفيش خط بيوصل شحنتين. وفي <b>المركز</b> المجالات بتلغي بعض: <bdi dir="ltr">E = 0</bdi>.'] }[m];
    return html`<figure className="fig"><${Fr}>
      <${Tabs} label="Figure" items=${[['yz', 'Y and Z'], ['r', 'q₁ / q₂'], ['t', 'Three +']]} v=${m} set=${setM} />
      <svg className="phv2-svg" viewBox=${`0 0 330 ${S.H}`} role="img" aria-label=${{ yz: 'Field lines leave sphere Y and enter sphere Z', r: 'Eighteen lines leave the upper charge q2 and six of them end on the lower charge q1', t: 'Field lines of three equal positive charges at the corners of a triangle' }[m]}>
        ${L.map(([P, hit], j) => html`<${Line} key=${m + j} P=${P} W=${330} H=${S.H} on=${m === 'r' && hit} />`)}
        ${Q.map((c, j) => html`<g key=${j}>${m === 'yz' ? html`<circle cx=${c[0]} cy=${c[1]} r="12" fill="var(--paper)" stroke="var(--ink)" strokeWidth="1.8" />` : Chg(c[0], c[1], c[2], 11)}</g>`)}
        ${m === 'yz' ? Q.map((c, j) => html`<g key=${'y' + j}>${tx(c[0], c[1] + 5, 'YZ'[j], 'phv2-m phv2-k')}</g>`) : lab.map(([x, y, s]) => html`<g key=${s}><rect x=${x - 12} y=${y - 13} width="24" height="18" rx="4" fill="var(--paper-2)" />${tx(x, y, s, 'phv2-m phv2-k')}</g>`)}
        ${m === 't' && html`<g><circle cx="165" cy="115.7" r="5" fill="var(--pen)" />${tx(165, 138, 'E = 0', 'phv2-m phv2-r')}</g>`}</svg>
      ${m === 'r' && html`<p className="phv2-sum">leave q₂: 18, enter q₁: <em>${num}</em>, go away: ${18 - num}</p>`}</${Fr}>
      <${Cap} en=${cap[0]} ar=${cap[1]} showAr=${ar} />
      <${Reset} f=${() => setM('yz')} /></figure>`;
  }

  /* ── section 9: Example 2.4 between two plates; the picture is to scale (2100 px per metre) ── */
  function Plates({ ar }) {
    const [p, setP] = useState('e'), [s, setS] = useState(6), e = p === 'e', m = e ? 9.11e-31 : 1.67e-27, a = 1.6e-19 * 200 / m, t = s / 100 / 3e6, y = a * t * t / 2, X = c => 62 + c * 21, sg = e ? 1 : -1, Y = c => 92 + sg * 2100 * a * (c / 100 / 3e6) ** 2 / 2;
    return html`<figure className="fig"><${Fr}>
      <${Tabs} label="Particle" items=${[['e', 'Electron'], ['p', 'Proton']]} v=${p} set=${setP} />
      <svg className="phv2-svg" viewBox="0 0 330 176" role="img" aria-label=${'Two plates with the field upward; the ' + (e ? 'electron bends down toward the positive plate' : 'proton goes almost straight')}>
        <rect x="62" y="22" width="210" height="8" fill="var(--fig-k)" opacity=".6" /><rect x="62" y="146" width="210" height="8" fill="var(--pen)" opacity=".6" />
        ${[0, 1, 2, 3, 4, 5, 6].map(j => html`<g key=${j}>${tx(77 + j * 30, 17, '−', 'phv2-m')}${tx(77 + j * 30, 169, '+', 'phv2-m')}${j < 6 && Vec(92 + j * 30, 142, 0, -106, 'k', 1.3)}</g>`)}${tx(300, 118, 'E', 'phv2-k phv2-i')}
        <path className="phv2-d" d="M62 92H300" /><path d=${'M14 92L' + Array.from({ length: 41 }, (_, j) => X(s * j / 40).toFixed(1) + ' ' + Y(s * j / 40).toFixed(1)).join('L')} fill="none" stroke="var(--ink)" strokeWidth="2.6" />
        ${Vec(12, 92, 36, 0, 'i')}${tx(14, 82, 'vᵢ', 'phv2-i')}${Vec(X(s), Y(s) + sg * 8, 0, sg * 22, 'r', 3)}${tx(X(s) + 8, Y(s) + sg * 22 + 5, 'F', 'phv2-r phv2-i')}${Chg(X(s), Y(s), e ? -1 : 1, 8)}</svg>
      <${Rng} label="Distance travelled along the plate" val=${s + ' cm'} min="0" max="10" step="1" value=${s} onInput=${v => setS(+v.target.value)} />
      <${Table} cols="1.5fr 1fr 1fr" rows=${[['size of a (m/s²)', 'time', 'bent by'], [[sci(a), 'phv2-k'], (t * 1e9).toFixed(1) + ' ns', e ? (y * 100).toFixed(2) + ' cm' : (y * 1e6).toFixed(1) + ' µm']]} /></${Fr}>
      <${Cap} en=${e ? 'Example 2.4: E = 200 N/C, L = 0.1 m. The electron accelerates <b>opposite to E</b>, always with the same <b>3.51 × 10¹³ m/s²</b>. We drew E upward; the path is from ½at² ‡.' : 'A proton with the same speed ‡: the same size of force, now <b>along E</b>, but about <b>1830 times</b> the mass. It hardly bends.'}
        ar=${e ? 'مثال 2.4: الإلكترون عجلته <b>عكس المجال</b> وثابتة: <bdi dir="ltr">3.51 × 10¹³ m/s²</bdi>. إحنا اللي رسمنا المجال لفوق، والمسار محسوب من <bdi dir="ltr">½at²</bdi> ‡.' : 'بروتون بنفس السرعة ‡: نفس مقدار القوة بس <b>مع المجال</b>، وكتلته أكبر حوالي <b>1830 مرة</b>، فيا دوب بينحني.'} showAr=${ar} />
      <${Reset} f=${() => { setP('e'); setS(6); }} /></figure>`;
  }

  /* ── section 11: Sheet 2, question 5; 17 px for one kq/a² ── */
  function Square({ ar }) {
    const steps = [
      { en: 'Sheet 2, Q5. Four positive charges on a square of side a. Find E at the corner of <b>q</b>.', ar: 'مسألة 5 في الشيت: المطلوب المجال عند <b>q</b>.' },
      { en: '<b>2q</b> is at distance a, on the left. It pushes to the <b>right</b>: 2 kq/a².', ar: 'الشحنة <bdi dir="ltr">2q</bdi> على الشمال على بعد a، وسهمها <b>يمين</b>: <span class="ltr">2 kq/a²</span>' },
      { en: '<b>4q</b> is at distance a, below. It pushes <b>up</b>: 4 kq/a².', ar: 'الشحنة <bdi dir="ltr">4q</bdi> تحت على بعد a، وسهمها <b>لفوق</b>: <span class="ltr">4 kq/a²</span>' },
      { en: '<b>3q</b> is across the diagonal: r² = <b>2a²</b>. So 3/2 = 1.5 kq/a², at 45°.', ar: 'الشحنة <bdi dir="ltr">3q</bdi> على القطر، ومربع المسافة <bdi dir="ltr">2a²</bdi>: <span class="ltr">3/2 = 1.5 kq/a²  (45°)</span>' },
      { en: '<b>Add:</b> x is 2 + 1.5 cos 45° = 3.06, y is 4 + 1.5 sin 45° = 5.06.', ar: 'اجمع كل محور: <span class="ltr">x: 2 + 1.06 = 3.06</span><span class="ltr">y: 4 + 1.06 = 5.06</span>' },
      { en: '<b>E = 5.91 kq/a²</b>, at <b>58.8°</b> above +x: up and to the right.', ar: 'المحصلة: <span class="ltr">E = √(3.06² + 5.06²) = 5.91 kq/a²</span>بزاوية <bdi dir="ltr">58.8°</bdi> فوق x الموجب.' }
    ];
    const [i, ctl] = useSteps(steps.length, 4400), K = 17, d = 1.5 * Math.SQRT1_2 * K, x = 146, y = 116;
    return html`<figure className="fig"><${Fr}>
      <svg className="phv2-svg" viewBox="0 0 330 232" role="img" aria-label="Square with 2q top left, q top right, 3q bottom left and 4q bottom right, and the field arrows at q">
        <path className="phv2-w" d="M56 116H146V206H56Z" />${tx(101, 110, 'a', 'phv2-m phv2-i')}${tx(44, 166, 'a', 'phv2-m phv2-i')}
        ${i === 3 && html`<g><path className="phv2-d" d="M56 206L146 116" style=${{ stroke: 'var(--pen)', strokeWidth: 2 }} />${tx(66, 158, 'a√2', 'phv2-r')}</g>`}
        ${i >= 1 && Vec(x, y, 2 * K, 0, i === 1 ? 'r' : 'i')}${i >= 2 && Vec(x, y, 0, -4 * K, i === 2 ? 'r' : 'i')}${i >= 3 && Vec(x, y, d, -d, i === 3 ? 'r' : 'i')}
        ${i >= 4 && html`<g><path className="phv2-d" d=${`M${x} ${y}h${2 * K + d}v${-4 * K - d}`} />${tx(x + 2 * K + d + 6, y + 5, '3.06')}${tx(x + 2 * K + d + 6, 66, '5.06')}</g>`}
        ${i >= 5 && html`<g>${Vec(x, y, 2 * K + d, -4 * K - d, 'k', 4)}${tx(x + 2 * K + d + 6, 28, 'E = 5.91', 'phv2-k')}</g>`}
        ${[[56, 116, '2q', 28, 104], [146, 116, 'q', 160, 140], [56, 206, '3q', 28, 226], [146, 206, '4q', 166, 226]].map(([a, b, s, u, v]) => html`<g key=${s}>${Chg(a, b, 1, 9)}${tx(u, v, s, 'phv2-i')}</g>`)}
        ${i >= 1 && html`<g>${tx(206, 158, '2q: 2, right', i === 1 ? 'phv2-r' : '')}${i >= 2 && tx(206, 180, '4q: 4, up', i === 2 ? 'phv2-r' : '')}${i >= 3 && tx(206, 202, '3q: 1.5, 45°', i === 3 ? 'phv2-r' : '')}${tx(206, 225, '(in kq/a²)', 'phv2-g')}</g>`}</svg></${Fr}>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 12: Sheet 2, question 8 ── */
  function Stop({ ar }) {
    const a = 1.6e-19 * 6e5 / 1.67e-27, v0 = Math.sqrt(2 * a * .07), T = v0 / a, [k, setK] = useState(0), t = T * k / 100, v = v0 - a * t, x = v0 * t - a * t * t / 2, X = 40 + x * 100 * 34, end = k === 100;
    return html`<figure className="fig"><${Fr}>
      <svg className="phv2-svg" viewBox="0 0 330 150" role="img" aria-label="A proton moves right against a field that points left, slows down and stops after 7 cm">
        ${[14, 100].map(y => html`<g key=${y}>${Vec(312, y, -290, 0, 'k', 1.8)}</g>`)}${tx(4, 32, 'E', 'phv2-k phv2-i')}
        <path className="phv2-w" d="M40 124H278" />${[0, 1, 2, 3, 4, 5, 6, 7].map(c => html`<path key=${c} className="phv2-w" d=${`M${40 + c * 34} 119v10`} />`)}${tx(40, 146, '0', 'phv2-m')}${tx(278, 146, '7 cm', 'phv2-m')}
        <path className="phv2-d" d=${`M40 62H${X}`} />${!end && Vec(X, 40, 14 + 44 * v / v0, 0, 'i', 3)}${!end && tx(X + 64 * (.35 + .65 * v / v0), 46, 'v', 'phv2-i')}${Vec(X - 10, 62, -34, 0, 'r', 3.4)}${tx(X - 40, 84, 'F', 'phv2-r phv2-i')}${Chg(X, 62, 1, 10)}</svg>
      <${Rng} label="Time" val=${(t * 1e9).toFixed(1) + ' ns'} min="0" max="100" step="2" value=${k} onInput=${e => setK(+e.target.value)} />
      <${Table} cols="1fr 1.3fr 1.3fr" rows=${[['x', 'v (m/s)', 'a (m/s²)'], [(x * 100).toFixed(2) + ' cm', [end ? '0' : sci(v), 'phv2-k'], '−5.75 × 10¹³']]} /></${Fr}>
      <${Cap} en=${end ? 'Stopped at 7 cm after <b>49.3 ns = 4.93 × 10⁻⁸ s</b>. The starting speed was <b>2.84 × 10⁶ m/s</b>.' : 'Sheet 2, Q8. The proton is <b>positive</b>, so the force is <b>along E</b>: to the left. It moves to the right, so it slows down. The acceleration never changes.'}
        ar=${end ? 'وقف عند <bdi dir="ltr">7 cm</bdi> بعد <bdi dir="ltr">4.93 × 10⁻⁸ s</bdi>. وسرعته في الأول كانت <bdi dir="ltr">2.84 × 10⁶ m/s</bdi>.' : 'مسألة 8 في الشيت: البروتون <b>موجب</b>، فالقوة <b>مع المجال</b>، يعني شمال. وهو ماشي يمين فبيبطأ. والعجلة ثابتة طول الوقت.'} showAr=${ar} />
      <${Reset} f=${() => setK(0)} /></figure>`;
  }

  Object.assign(window.FIGS = window.FIGS || {}, { 'ph-field-detector': Detector, 'ph-field-force': Force, 'ph-field-distance': Distance, 'ph-field-zero': Zero, 'ph-field-two': Two, 'ph-dipole-proof': Dipole, 'ph-field-lines': Lines, 'ph-read-lines': Read, 'ph-field-plates': Plates, 'ph-field-square': Square, 'ph-proton-stop': Stop });
})();

/* ── part L3 ── */
/* ── part L3 ── */
// Physics visuals, Lecture 3 (electric flux and Gauss's law): flux as lines through a surface (Figure 2.4), a tilted surface, the cube of Example 2.5, why the radius cancels (Figure 2.6),
// the five changes of Example 2.6, Sheet 2 Q13, the solid insulating sphere of Example 2.8 with its graph, the infinite rod (Figure 2.7), sheet and plates (Figures 2.8 to 2.10),
// and how each field changes with distance. Field lines leave positive charge; the numbers are computed from the lecture's constants.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar } = window.FIGKIT;
  const CSS = `
.phv3-svg{ display:block; width:100%; height:auto; max-width:460px !important; margin:0 auto; }
.phv3-svg text{ fill:var(--ink); font-family:var(--body); font-size:15px; paint-order:stroke; stroke:var(--paper-2); stroke-width:4px; stroke-linejoin:round; } .phv3-svg text.phv3-m{ text-anchor:middle; } .phv3-svg text.phv3-e{ text-anchor:end; }
.phv3-svg text.phv3-k{ fill:var(--fig-k); font-weight:700; } .phv3-svg text.phv3-r{ fill:var(--pen); font-weight:700; } .phv3-svg text.phv3-g{ fill:var(--graphite); } .phv3-svg text.phv3-i{ font-style:italic; }
.phv3-w{ fill:none; stroke:var(--ink); stroke-width:1.8; stroke-linejoin:round; }
.phv3-gs{ fill:none; stroke:var(--ink); stroke-width:1.8; stroke-dasharray:6 4; }
.phv3-ln{ fill:none; stroke:var(--fig-k); stroke-width:2; stroke-linecap:round; stroke-linejoin:round; }
.phv3-ln.phv3-off{ opacity:.35; } .phv3-ln.phv3-b{ stroke-width:3; } .phv3-ln.phv3-n{ stroke:var(--pen); stroke-width:3; }
.phv3-hl{ fill:color-mix(in srgb, var(--fig-k) 26%, var(--paper-2)); stroke:var(--fig-k); stroke-width:1.8; stroke-linejoin:round; }
.phv3-ch{ fill:color-mix(in srgb, var(--pen) 24%, var(--paper)); stroke:var(--pen); stroke-width:1.8; }
.phv3-box{ max-width:460px; margin:0 auto; color:var(--ink); }
.phv3-sum{ margin:8px 0 0; text-align:center; font-weight:700; font-size:.94rem; line-height:1.45; color:var(--ink); } .phv3-sum em{ font-style:normal; color:var(--fig-k); } .phv3-sum em.phv3-x{ color:var(--pen); }
.phv3-rg{ display:grid; grid-template-columns:1fr auto; gap:0 10px; align-items:center; margin:8px 0 0; font-size:.88rem; line-height:1.3; color:var(--ink); }
.phv3-rg input{ grid-column:1 / -1; width:100%; margin:0; min-height:28px; accent-color:var(--fig-s); } .phv3-rg b{ white-space:nowrap; }
.phv3-tabs{ display:grid; grid-auto-flow:column; grid-auto-columns:minmax(0,1fr); gap:6px; margin:8px 0 0; }
.phv3-tabs button{ font:700 .84rem/1.2 var(--body); min-height:36px; padding:5px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.phv3-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.phv3-tb{ display:grid; border:1px solid var(--line); border-radius:8px; overflow:hidden; margin:8px 0 0; background:var(--paper); }
.phv3-tb span{ padding:4px 4px; font-size:.86rem; line-height:1.35; text-align:center; border-top:1px solid var(--line); color:var(--ink); } .phv3-tb span.phv3-h{ border-top:0; font-weight:700; background:var(--paper-2); } .phv3-tb span.phv3-x{ color:var(--pen); font-weight:700; } .phv3-tb span.phv3-k{ color:var(--fig-k); font-weight:700; }
`;
  if (!document.getElementById('phv3-css')) { const s = document.createElement('style'); s.id = 'phv3-css'; s.textContent = CSS; document.head.appendChild(s); }

  const tx = (x, y, s, c) => html`<text x=${x} y=${y} className=${c || ''}>${s}</text>`;
  const f1 = v => v.toFixed(1);
  // an arrow from (x1, y1) to (x2, y2), head of size h at the end
  const arrow = (x1, y1, x2, y2, h = 7) => { const a = Math.atan2(y2 - y1, x2 - x1), p = d => `${f1(x2 - h * Math.cos(a + d))} ${f1(y2 - h * Math.sin(a + d))}`; return `M${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}M${p(.5)}L${f1(x2)} ${f1(y2)}L${p(-.5)}`; };
  const Arw = (x1, y1, x2, y2, c = '', h) => html`<path d=${arrow(x1, y1, x2, y2, h)} className=${'phv3-ln ' + c} />`;
  // a point charge with its sign
  const Chg = (x, y, r = 9, neg) => html`<g><circle cx=${x} cy=${y} r=${r} className="phv3-ch" /><path d=${`M${x - r / 2} ${y}h${r}` + (neg ? '' : `M${x} ${y - r / 2}v${r}`)} stroke="var(--pen)" strokeWidth="1.8" /></g>`;
  const Plus = (x, y, neg) => html`<path d=${`M${x - 3.5} ${y}h7` + (neg ? '' : `M${x} ${y - 3.5}v7`)} stroke="var(--pen)" strokeWidth="1.8" />`;
  const Rng = ({ label, val, ...p }) => html`<label className="phv3-rg"><span>${label}</span><b>${val}</b><input type="range" onChange=${() => {}} aria-label=${label} ...${p} /></label>`;
  const Tabs = ({ items, v, set, label }) => html`<div className="phv3-tabs" role="group" aria-label=${label}>${items.map(([k, t]) => html`<button key=${k} aria-pressed=${String(v === k)} onClick=${() => set(k)}>${t}</button>`)}</div>`;
  const Table = ({ cols, rows }) => html`<div className="phv3-tb" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => { const [t, k] = [].concat(c); return html`<span key=${i + '-' + j} className=${i === 0 ? 'phv3-h' : k || ''}>${t}</span>`; }))}</div>`;
  const Reset = ({ f }) => html`<div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${f}>↻ Reset</button></div>`;
  const Fr = ({ children }) => html`<div className="fig-stage"><div className="phv3-box" dir="ltr">${children}</div></div>`;
  const sg = x => x < 0 ? '−' + String(-x) : String(x);
  const L = s => `<span class="ltr">${s}</span>`, B = s => `<bdi dir="ltr">${s}</bdi>`;

  /* ── section 0: Figure 2.4, flux = number of lines through the surface ── */
  function Lines({ ar }) {
    const [e, setE] = useState(2), [a, setA] = useState(2), b = 166, t = b - 45 * a, n = e * a, sp = 45 / e;
    const ys = Array.from({ length: 3 * e }, (_, k) => b - (k + .5) * sp);
    return html`<figure className="fig"><${Fr}>
      <svg className="phv3-svg" viewBox="0 0 330 184" role="img" aria-label=${`Figure 2.4: a uniform field, ${n} of its lines penetrate a surface perpendicular to it`}>
        ${ys.map((y, k) => k < n ? html`<path key=${'l' + k} d=${`M22 ${f1(y)}H165`} className="phv3-ln" />` : html`<g key=${'l' + k}>${Arw(22, y, 296, y, 'phv3-off')}</g>`)}
        <path d=${`M142 ${b + 10}L188 ${b - 10}V${t - 10}L142 ${t + 10}Z`} className="phv3-hl" />
        ${ys.slice(0, n).map((y, k) => html`<g key=${'r' + k}>${Arw(165, y, 296, y)}<circle cx="165" cy=${f1(y)} r="3" fill="var(--pen)" /></g>`)}
        ${tx(303, 101, 'E', 'phv3-k phv3-i')}${tx(196, 180, 'area A', 'phv3-g')}</svg>
      <${Rng} label="Field E" val=${e * 100 + ' N/C'} min="1" max="3" step="1" value=${e} onInput=${x => setE(+x.target.value)} />
      <${Rng} label="Area A" val=${a + ' m²'} min="1" max="3" step="1" value=${a} onInput=${x => setA(+x.target.value)} />
      <p className="phv3-sum">Φ = E A = ${e * 100} × ${a} = <em>${n * 100} N·m²/C</em><br/>lines through the surface: <em>${n}</em></p></${Fr}>
      <${Cap} en="Figure 2.4. A stronger field means lines <b>closer together</b>. A larger area catches more of them. So the number of lines through the surface goes with the product EA: the <b>flux</b>. (Our drawing scale: one line for each 100 N·m²/C.)"
        ar=${'شكل 2.4. المجال الأقوى خطوطه <b>أقرب لبعض</b>، والمساحة الأكبر بتلقط خطوط أكتر. يبقى عدد الخطوط ماشي مع حاصل ضرب المجال في المساحة، وده هو <b>الفيض</b>. (مقياس الرسمة من عندنا: كل خط بـ ' + B('100 N·m²/C') + ')'} showAr=${ar} />
      <${Reset} f=${() => { setE(2); setA(2); }} /></figure>`;
  }

  /* ── section 1: a tilted surface, seen from the side ── */
  function Tilt({ ar }) {
    const [d, setD] = useState(60), q = d * Math.PI / 180, c = d === 90 ? 0 : Math.cos(q), s = Math.sin(q), X = 150, Y = 100, H = 60, h = H * Math.abs(c), phi = Math.round(1000 * c) / 10;
    const ys = Array.from({ length: 12 }, (_, k) => -66 + k * 12), N = 58, m = q / 2;
    return html`<figure className="fig"><${Fr}>
      <svg className="phv3-svg" viewBox="0 0 330 192" role="img" aria-label=${`A surface whose normal makes ${d} degrees with the field; flux ${phi}`}>
        ${ys.map(y => html`<g key=${y}>${Arw(12, Y + y, 316, Y + y, Math.abs(y) < h ? '' : 'phv3-off', 6)}</g>`)}
        ${h > 1 && html`<path d=${`M272 ${f1(Y - h)}V${f1(Y + h)}`} stroke="var(--fig-k)" strokeWidth="7" opacity=".5" />`}
        <path d=${`M${f1(X - H * s)} ${f1(Y - H * c)}L${f1(X + H * s)} ${f1(Y + H * c)}`} stroke="var(--ink)" strokeWidth="6" strokeLinecap="round" />
        ${d > 0 && html`<path d=${`M${X + 30} ${Y}A30 30 0 0 0 ${f1(X + 30 * c)} ${f1(Y - 30 * s)}`} className="phv3-w" />`}
        ${Arw(X, Y, X + N * c, Y - N * s, 'phv3-n', 10)}
        ${d > 0 && tx(f1(X + 44 * Math.cos(m)), f1(Y - 44 * Math.sin(m) + 5), 'θ', 'phv3-m phv3-r')}
        ${tx(f1(X + (N + 13) * c), f1(Y - (N + 13) * s + 5), 'n', 'phv3-m phv3-r phv3-i')}
        ${tx(14, 22, 'E', 'phv3-k phv3-i')}${tx(272, 22, 'A⊥', 'phv3-m phv3-k')}${tx(150, 188, 'the surface A, seen from its edge', 'phv3-m phv3-g')}</svg>
      <${Tabs} label="Angle" items=${[[0, '0°'], [60, '60°'], [90, '90°'], [180, '180°']]} v=${d} set=${setD} />
      <${Rng} label="Angle θ between E and the normal n" val=${d + '°'} min="0" max="180" step="10" value=${d} onInput=${x => setD(+x.target.value)} />
      <p className="phv3-sum">Φ = E A cos θ = 200 × 0.50 × cos ${d}°<br/>= <em className=${phi < 0 ? 'phv3-x' : ''}>${sg(phi)} N·m²/C</em></p></${Fr}>
      <${Cap} en=${d === 0 ? 'The normal is along the field, so the surface faces it fully. This is the <b>greatest</b> flux: +EA.' : d === 90 ? 'The lines slide along the surface and none crosses it: the flux is <b>zero</b>.' : d === 180 ? 'The normal is exactly against the field: <b>−EA</b>. On a closed surface this means that the lines <b>enter</b>.' : d < 90 ? 'Only the lines that hit the projection <b>A⊥ = A cos θ</b> cross the surface. θ is measured from the <b>normal</b>, not from the surface.' : 'More than 90°: cos θ is negative, so the flux is <b>negative</b>. The lines cross against the normal.'}
        ar=${d === 0 ? 'العمودي ماشي مع المجال، والسطح في وش الخطوط بالكامل. ده <b>أكبر</b> فيض: ' + B('+EA') : d === 90 ? 'الخطوط بتزحلق على السطح ومفيش ولا خط بيعدّي منه: الفيض <b>صفر</b>.' : d === 180 ? 'العمودي عكس المجال بالظبط: ' + B('−EA') + '. في السطح المقفول معناها إن الخطوط <b>داخلة</b>.' : d < 90 ? 'اللي بيعدّي بس هو الخطوط اللي على المسقط ' + B('A⊥ = A cos θ') + '. والزاوية متقاسة من <b>العمودي</b>، مش من السطح.' : 'أكبر من 90 درجة: الـ cos سالب، فالفيض <b>سالب</b>. الخطوط بتعدّي عكس العمودي.'} showAr=${ar} />
      <${Reset} f=${() => setD(60)} /></figure>`;
  }

  /* ── section 2: Example 2.5, the cube of Figure 2.5 ── */
  function Cube({ ar }) {
    const steps = [
      { en: 'Example 2.5. A uniform field along x and a cube of edge ℓ. Each face has A = ℓ².', ar: 'مثال 2.5. مجال منتظم في اتجاه x ومكعب ضلعه ℓ. مساحة كل وش ' + B('A = ℓ²') + '.' },
      { en: '<b>Face 1:</b> the field enters. dA points outward, to the left, so θ = 180° and the flux is <b>−EA</b>.', ar: '<b>الوش 1:</b> المجال داخل. المتجه dA لبره يعني شمال، فالزاوية 180 والفيض ' + B('−EA') + '.' },
      { en: '<b>Face 2:</b> the field leaves. dA is along E, so θ = 0° and the flux is <b>+EA</b>.', ar: '<b>الوش 2:</b> المجال خارج. المتجه dA مع المجال، فالزاوية صفر والفيض ' + B('+EA') + '.' },
      { en: '<b>Faces 3 and 4</b> (top and bottom): dA is perpendicular to E, θ = 90°, flux <b>0</b>.', ar: '<b>الوشين 3 و 4</b> (فوق وتحت): المتجه dA عمودي على المجال، الزاوية 90 والفيض <b>صفر</b>.' },
      { en: '<b>Faces 5 and 6</b> (front and back): again θ = 90°, flux <b>0</b>.', ar: '<b>الوشين 5 و 6</b> (قدام وورا): برضه الزاوية 90 والفيض <b>صفر</b>.' },
      { en: '<b>Net flux = −EA + EA + 0 + 0 + 0 + 0 = 0.</b> What enters also leaves: there is no charge inside.', ar: 'الفيض الكلي: ' + L('−EA + EA + 0 + 0 + 0 + 0 = 0') + 'اللي بيدخل بيخرج: مفيش شحنة جوه.' }
    ];
    const [i, ctl] = useSteps(steps.length, 4600), F = { 1: '80,80 80,180 120,148 120,48', 2: '180,80 180,180 220,148 220,48', 3: '80,80 180,80 220,48 120,48', 4: '80,180 180,180 220,148 120,148', 5: '80,80 180,80 180,180 80,180', 6: '120,48 220,48 220,148 120,148' };
    const on = [[], [1], [2], [3, 4], [5, 6], [1, 2]][i], D = { 1: [100, 114, 40, 114, 6, 119], 2: [200, 114, 264, 114, 270, 119], 3: [150, 64, 150, 18, 160, 24], 4: [150, 164, 150, 210, 160, 212], 5: [130, 130, 90, 162, 60, 178], 6: [170, 98, 220, 58, 226, 56] };
    const v = (k, s) => i >= k ? [s, s === '0' ? '' : s[0] === '−' ? 'phv3-x' : 'phv3-k'] : '?';
    return html`<figure className="fig"><${Fr}>
      <svg className="phv3-svg" viewBox="0 0 330 220" role="img" aria-label="Figure 2.5: a cube in a uniform field along x, with the outward vectors dA on its faces">
        ${on.map(f => html`<polygon key=${f} points=${F[f]} className="phv3-hl" opacity=".85" />`)}
        <path d="M120 48V148H220M120 148L80 180" fill="none" stroke="var(--graphite)" strokeWidth="1.3" strokeDasharray="4 4" />
        ${[94, 134].map(y => html`<g key=${y}><path d=${`M8 ${y}H100`} className="phv3-ln" /><path d=${`M100 ${y}H200`} className="phv3-ln phv3-off" strokeDasharray="5 5" />${Arw(200, y, 318, y)}</g>`)}
        <path d="M80 80H180V180H80ZM80 80L120 48H220L180 80M220 48V148L180 180" className="phv3-w" />
        ${tx(306, 84, 'E', 'phv3-k phv3-i')}
        ${on.map(f => { const [x1, y1, x2, y2, a, b] = D[f]; return html`<g key=${'d' + f}>${Arw(x1, y1, x2, y2, 'phv3-n', 9)}${tx(a, b, 'dA' + '₀₁₂₃₄₅₆'[f], 'phv3-r')}</g>`; })}
        ${i === 0 && html`<g>${tx(130, 197, 'ℓ', 'phv3-m phv3-i')}${tx(100, 118, '1', 'phv3-m')}${tx(200, 118, '2', 'phv3-m')}${tx(150, 69, '3', 'phv3-m')}${tx(150, 169, '4', 'phv3-m')}</g>`}</svg>
      <${Table} cols="repeat(7, minmax(0,1fr))" rows=${[['1', '2', '3', '4', '5', '6', 'Net'], [v(1, '−EA'), v(2, '+EA'), v(3, '0'), v(3, '0'), v(4, '0'), v(4, '0'), i >= 5 ? ['0', 'phv3-k'] : '?']]} /></${Fr}>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 3: Figure 2.6, why the radius cancels ── */
  function Radius({ ar }) {
    const [r, setR] = useState(1), p = 40 * r, k = 8.99e9 * 1e-9, E = k / (r * r), S = 4 * Math.PI * r * r, x = 165, y = 97, p3 = v => v.toPrecision(3);
    const A = Array.from({ length: 12 }, (_, j) => (j * 30 + 15) * Math.PI / 180);
    return html`<figure className="fig"><${Fr}>
      <svg className="phv3-svg" viewBox="0 0 330 194" role="img" aria-label=${`A point charge at the centre of a sphere of radius ${r} m; all 12 lines cross it`}>
        ${A.map((a, j) => html`<g key=${j}>${Arw(x + 10 * Math.cos(a), y + 10 * Math.sin(a), x + 95 * Math.cos(a), y + 95 * Math.sin(a), '', 6)}</g>`)}
        <circle cx=${x} cy=${y} r=${p} fill="color-mix(in srgb, var(--fig-k) 12%, transparent)" stroke="var(--ink)" strokeWidth="1.8" strokeDasharray="6 4" />
        ${A.map((a, j) => html`<circle key=${j} cx=${f1(x + p * Math.cos(a))} cy=${f1(y + p * Math.sin(a))} r="3.4" fill="var(--pen)" />`)}
        <path d=${`M${x} ${y}H${x + p}`} stroke="var(--ink)" strokeWidth="1.6" />${Chg(x, y, 9)}${r > .5 && tx(x + p / 2 + 5, y - 5, 'r', 'phv3-m phv3-i')}
        ${tx(6, 20, 'q = +1 nC', 'phv3-r')}${tx(262, 20, 'E', 'phv3-k phv3-i')}${tx(324, 188, 'gaussian sphere', 'phv3-e phv3-g')}</svg>
      <${Rng} label="Radius r of the sphere" val=${r.toFixed(1) + ' m'} min="0.5" max="2" step="0.5" value=${r} onInput=${e => setR(+e.target.value)} />
      <${Table} cols="1fr 1fr 1.1fr" rows=${[['E = kq/r²', 'A = 4πr²', 'Φ = E A'], [p3(E) + ' N/C', p3(S) + ' m²', [Math.round(E * S) + ' N·m²/C', 'phv3-k']]]} /></${Fr}>
      <${Cap} en="Figure 2.6. A larger sphere has a <b>weaker field</b> on it (1/r²) but a <b>larger area</b> (r²). The product never changes: <b>Φ = q/ε₀</b>. The same 12 lines cross every sphere."
        ar=${'شكل 2.6. الكرة الأكبر المجال عليها <b>أضعف</b> بنسبة ' + B('1/r²') + ' بس مساحتها <b>أكبر</b> بنسبة ' + B('r²') + '. فحاصل الضرب ثابت: ' + L('Φ = q/ε₀') + 'نفس الـ 12 خط بيعدّوا من أي كرة.'} showAr=${ar} />
      <${Reset} f=${() => setR(1)} /></figure>`;
  }

  /* ── section 4: Example 2.6 (and part e of the exam) ── */
  const CH = {
    s: ['q', 'Start: a sphere around the charge q. All 12 lines leave through it.', 'البداية: كرة حوالين الشحنة q، والـ 12 خط كلهم خارجين منها.'],
    a: ['3q', '<b>(a) Charge tripled:</b> three times the lines, so the flux is <b>tripled</b>. It is proportional to the charge inside.', '<b>الحالة a، الشحنة 3 أضعاف:</b> الخطوط 3 أضعاف، فالفيض <b>3 أضعاف</b>. الفيض بيتناسب مع الشحنة اللي جوه.'],
    b: ['q', '<b>(b) Radius doubled:</b> the same lines pass through. The flux <b>does not change</b>.', '<b>الحالة b، نصف القطر الضعف:</b> نفس الخطوط بتعدّي. الفيض <b>مش بيتغيّر</b>.'],
    c: ['q', '<b>(c) A cube instead of the sphere:</b> all the lines still pass through. The flux <b>does not change</b>: the shape does not matter.', '<b>الحالة c، مكعب بدل الكرة:</b> كل الخطوط لسه بتعدّي. الفيض <b>مش بيتغيّر</b>: الشكل مش بيفرق.'],
    d: ['q', '<b>(d) Charge moved to another place inside:</b> it is still enclosed. The flux <b>does not change</b>.', '<b>الحالة d، الشحنة اتنقلت جوه:</b> لسه جوه السطح. الفيض <b>مش بيتغيّر</b>.'],
    e: ['q', '<b>(e) Charge moved outside:</b> each line that enters (hollow dot) also leaves (full dot). q<sub>in</sub> = 0, so the flux is <b>zero</b>.', '<b>الحالة e، الشحنة طلعت بره:</b> كل خط بيدخل (نقطة فاضية) بيخرج (نقطة مليانة). مفيش شحنة جوه، فالفيض <b>صفر</b>.']
  };
  // where the ray from (x, y) at angle a meets the surface: list of [distance, leaves?]
  const hits = (x, y, a, cx, cy, R, cube) => {
    const u = Math.cos(a), v = Math.sin(a), X = x - cx, Y = y - cy; let t;
    if (cube) { const g = (p, d) => Math.abs(d) < 1e-9 ? [-1e9, 1e9] : [(-R - p) / d, (R - p) / d].sort((m, n) => m - n), [l1, h1] = g(X, u), [l2, h2] = g(Y, v); t = [Math.max(l1, l2), Math.min(h1, h2)]; if (t[0] >= t[1]) return []; }
    else { const b = X * u + Y * v, D = b * b - (X * X + Y * Y - R * R); if (D <= 0) return []; t = [-b - Math.sqrt(D), -b + Math.sqrt(D)]; }
    return t.map((z, i) => [z, i === 1]).filter(z => z[0] > 0);
  };
  function Change({ ar }) {
    const [c, setC] = useState('s'), n = c === 'a' ? 36 : 12, R = c === 'b' ? 84 : 42, cx = 165, cy = 98, qx = c === 'd' ? 184 : c === 'e' ? 90 : cx, qy = c === 'd' ? 110 : cy;
    const rays = Array.from({ length: n }, (_, j) => { const a = j * 2 * Math.PI / n, u = Math.cos(a), v = Math.sin(a), t = Math.min(u > 1e-9 ? (322 - qx) / u : u < -1e-9 ? (8 - qx) / u : 1e9, v > 1e-9 ? (190 - qy) / v : v < -1e-9 ? (6 - qy) / v : 1e9, 120 + (c === 'e' ? 110 : 0)); return { u, v, t, h: hits(qx, qy, a, cx, cy, R, c === 'c') }; });
    const out = rays.reduce((s, r) => s + r.h.filter(z => z[1]).length, 0), inn = rays.reduce((s, r) => s + r.h.filter(z => !z[1]).length, 0), flux = { a: '3q/ε₀', e: '0' }[c] || 'q/ε₀';
    return html`<figure className="fig"><${Fr}>
      <${Tabs} label="Case of Example 2.6" items=${[['s', 'Start'], ['a', '(a)'], ['b', '(b)'], ['c', '(c)'], ['d', '(d)'], ['e', '(e)']]} v=${c} set=${setC} />
      <svg className="phv3-svg" viewBox="0 0 330 196" role="img" aria-label=${`Example 2.6: ${out} lines leave and ${inn} enter the closed surface`}>
        ${c === 'c' ? html`<rect x=${cx - R} y=${cy - R} width=${2 * R} height=${2 * R} fill="color-mix(in srgb, var(--fig-k) 12%, transparent)" stroke="var(--ink)" strokeWidth="1.8" strokeDasharray="6 4" />` : html`<circle cx=${cx} cy=${cy} r=${R} fill="color-mix(in srgb, var(--fig-k) 12%, transparent)" stroke="var(--ink)" strokeWidth="1.8" strokeDasharray="6 4" />`}
        ${rays.map((r, j) => html`<g key=${j}>${Arw(qx + 10 * r.u, qy + 10 * r.v, qx + r.t * r.u, qy + r.t * r.v, r.h.length ? '' : 'phv3-off', 6)}</g>`)}
        ${rays.map((r, j) => r.h.map(([z, o], m) => html`<circle key=${j + '-' + m} cx=${f1(qx + z * r.u)} cy=${f1(qy + z * r.v)} r=${n > 12 ? 2.6 : 4} fill=${o ? 'var(--pen)' : 'var(--paper)'} stroke="var(--pen)" strokeWidth="1.8" />`))}
        ${Chg(qx, qy, 9)}${tx(8, 22, 'charge ' + CH[c][0], 'phv3-r')}</svg>
      <${Table} cols="1fr 1fr 1fr" rows=${[['Lines out', 'Lines in', 'Net flux Φ'], [String(out), String(inn), [flux, 'phv3-k']]]} /></${Fr}>
      <${Cap} en=${CH[c][1]} ar=${CH[c][2]} showAr=${ar} /></figure>`;
  }

  /* ── section 11: Sheet 2, question 13 ── */
  const S4 = {
    1: ['−2Q + Q = −Q', '−Q/ε₀', '<b>S₁</b> surrounds −2Q and +Q. The net charge is −Q, so the flux is negative: into the surface.', 'السطح <b>الأول</b> جواه ' + B('−2Q') + ' و ' + B('+Q') + '. المحصلة ' + B('−Q') + '، فالفيض سالب يعني داخل.'],
    2: ['+Q − Q = 0', '0', '<b>S₂</b> surrounds +Q and −Q. They <b>cancel</b>: zero net flux, although the field on the surface is not zero ‡.', 'السطح <b>التاني</b> جواه ' + B('+Q') + ' و ' + B('−Q') + '. <b>بيلاشوا بعض</b>: الفيض صفر، مع إن المجال على السطح مش صفر ‡.'],
    3: ['−2Q + Q − Q = −2Q', '−2Q/ε₀', '<b>S₃</b> surrounds all three charges. Add them with their signs: −2Q.', 'السطح <b>التالت</b> جواه التلات شحنات. اجمعهم بالإشارات: ' + B('−2Q') + '.'],
    4: ['no charge = 0', '0', '<b>S₄</b> crosses the other surfaces but has <b>no charge</b> inside: zero.', 'السطح <b>الرابع</b> بيقطع باقي السطوح بس <b>مفيش جواه شحنة</b>: صفر.']
  };
  function Four({ ar }) {
    const [k, setK] = useState(1), E = { 3: [175, 104, 112, 98], 4: [78, 104, 50, 78], 1: [172, 80, 62, 50], 2: [172, 128, 74, 46] }, inside = { 1: [0, 1], 2: [1, 2], 3: [0, 1, 2], 4: [] }[k];
    return html`<figure className="fig"><${Fr}>
      <svg className="phv3-svg" viewBox="0 0 330 208" role="img" aria-label="Sheet 2 question 13: four closed surfaces and the charges minus 2Q, plus Q and minus Q">
        ${[3, 4, 1, 2].map(j => { const [x, y, a, b] = E[j], on = j === k; return html`<ellipse key=${j} cx=${x} cy=${y} rx=${a} ry=${b} fill=${on ? 'color-mix(in srgb, var(--fig-k) 20%, transparent)' : 'none'} stroke=${on ? 'var(--fig-k)' : 'var(--graphite)'} strokeWidth=${on ? 3.4 : 1.5} />`; })}
        ${[['−2Q', 58, true], ['+Q', 104, false], ['−Q', 150, true]].map(([s, y, neg], j) => html`<g key=${s} opacity=${inside.includes(j) ? 1 : .5}>${Chg(150, y, 9, neg)}${tx(166, y + 5, s, 'phv3-r')}</g>`)}
        ${[[1, 228, 52], [2, 238, 166], [3, 294, 109], [4, 6, 109]].map(([j, x, y]) => html`<g key=${j}>${tx(x, y, 'S' + '₀₁₂₃₄'[j], j === k ? 'phv3-k' : '')}</g>`)}</svg>
      <${Tabs} label="Closed surface" items=${[[1, 'S₁'], [2, 'S₂'], [3, 'S₃'], [4, 'S₄']]} v=${k} set=${setK} />
      <p className="phv3-sum">inside: ${S4[k][0]}<br/>Φ = <em>${S4[k][1]}</em></p></${Fr}>
      <${Cap} en=${S4[k][2]} ar=${S4[k][3]} showAr=${ar} /></figure>`;
  }

  /* ── sections 5 and 6: the solid insulating sphere of Example 2.8 and the graph of E ── */
  function Sphere({ ar }) {
    const [r, setR] = useState(10), a = 40, kQ = 8.99e9 * 26e-6, E = r <= a ? kQ * (r / 100) / .064 : kQ / (r / 100) ** 2, qin = r < a ? 26 * (r / a) ** 3 : 26;
    const X = v => 176 + v * 1.72, Y = e => 156 - e / 1e6 * 84, cx = 78, cy = 92, u = .9, out = Array.from({ length: 41 }, (_, j) => 40 + j);
    const show = r === 0 ? '0' : E >= 1e6 ? (E / 1e6).toFixed(2) + ' MN/C' : Math.round(E / 1e3) + ' kN/C', z = r === 0 ? 'c' : r < a ? 'i' : r === a ? 's' : 'o';
    const law = { c: 'centre: E = 0', i: 'inside: E = kQr/a³', s: 'surface: E = kQ/a²', o: 'outside: E = kQ/r²' }[z];
    return html`<figure className="fig"><${Fr}>
      <svg className="phv3-svg" viewBox="0 0 330 186" role="img" aria-label=${`Solid sphere of radius 40 cm with a gaussian sphere of radius ${r} cm, and the graph of E against r`}>
        <circle cx=${cx} cy=${cy} r=${a * u} fill="color-mix(in srgb, var(--pen) 16%, var(--paper))" stroke="var(--pen)" strokeWidth="1.6" />
        ${r > 0 && html`<circle cx=${cx} cy=${cy} r=${Math.min(r, a) * u} fill="color-mix(in srgb, var(--pen) 34%, var(--paper))" />`}
        ${r > 0 && html`<circle cx=${cx} cy=${cy} r=${r * u} className="phv3-gs" />`}<circle cx=${cx} cy=${cy} r="2.6" fill="var(--ink)" />
        ${r > 0 && html`<path d=${`M${cx} ${cy}L${f1(cx + r * u * .707)} ${f1(cy - r * u * .707)}`} className="phv3-w" />`}
        ${tx(cx, 182, 'dashed: radius r', 'phv3-m phv3-g')}
        <path d="M176 164V12M171 21L176 12L181 21M168 156H324M315 151L324 156L315 161" className="phv3-w" />${tx(184, 22, 'E', 'phv3-i')}${tx(318, 176, 'r', 'phv3-i phv3-m')}
        <path d=${`M${X(a)} 156V${f1(Y(kQ / .16))}`} stroke="var(--graphite)" strokeWidth="1.2" strokeDasharray="4 4" />${tx(X(a), 176, 'a', 'phv3-m phv3-i')}
        <path d=${`M${X(0)} ${Y(0)}L${X(a)} ${f1(Y(kQ / .16))}L` + out.map(v => `${f1(X(v))} ${f1(Y(kQ / (v / 100) ** 2))}`).join('L')} fill="none" stroke="var(--fig-k)" strokeWidth="3" strokeLinejoin="round" />
        <circle cx=${f1(X(r))} cy=${f1(Y(E))} r="6" fill="var(--pen)" /></svg>
      <${Rng} label="Distance r from the centre" val=${r + ' cm'} min="0" max="80" step="10" value=${r} onInput=${e => setR(+e.target.value)} />
      <${Table} cols="1fr 1fr" rows=${[['Charge inside r', 'Field E'], [(r === 0 ? '0' : qin < 1 ? qin.toFixed(3) : qin.toFixed(1)) + ' µC', [show, 'phv3-k']]]} />
      <p className="phv3-sum">${law}</p></${Fr}>
      <${Cap} en=${{ c: 'Example 2.8, a = 40 cm, Q = 26 µC. At the centre no charge is enclosed: <b>E = 0</b>.', i: '<b>Inside</b> (r &lt; a): only the charge within r counts, and E grows <b>in proportion to r</b>: a straight line.', s: '<b>At the surface</b> the field is the <b>greatest</b>. Both laws give the same value here.', o: '<b>Outside</b> (r &gt; a): all of Q is inside, and the sphere acts like a point charge at its centre: E falls as 1/r².' }[z]}
        ar=${{ c: 'مثال 2.8: ' + L('a = 40 cm,  Q = 26 µC') + 'في المركز مفيش شحنة جوه السطح: المجال <b>صفر</b>.', i: '<b>جوه الكرة:</b> الشحنة اللي جوه r بس هي اللي بتتحسب، والمجال بيزيد <b>بالتناسب مع r</b>: خط مستقيم.', s: '<b>على السطح</b> المجال <b>أكبر ما يمكن</b>، والقانونين بيدّوا نفس الرقم.', o: '<b>بره الكرة:</b> الشحنة كلها جوه السطح، والكرة كأنها شحنة نقطية في المركز: المجال بيقل مع ' + B('1/r²') + '.' }[z]} showAr=${ar} />
      <${Reset} f=${() => setR(10)} /></figure>`;
  }

  /* ── section 7: Figure 2.7, the infinite rod ── */
  function Rod({ ar }) {
    const steps = [
      { en: 'Figure 2.7. A long rod with λ on each metre. The gaussian surface is a <b>cylinder</b> around it.', ar: 'شكل 2.7. قضيب طويل، كل متر عليه λ. وسطح جاوس <b>أسطوانة</b> حواليه.' },
      { en: 'The charge inside the cylinder is only the piece of length ℓ: <b>q<sub>in</sub> = λℓ</b>.', ar: 'الشحنة اللي جوه هي الحتة اللي طولها ℓ بس: ' + L('q = λ ℓ') },
      { en: '<b>Curved surface:</b> E is along dA, θ = 0, and E is constant. The area is 2πrℓ, so the flux is <b>E(2πrℓ)</b>.', ar: '<b>السطح الجانبي:</b> المجال مع dA والزاوية صفر والمجال ثابت: ' + L('Φ = E (2πrℓ)') },
      { en: '<b>The two flat ends:</b> E runs along them, perpendicular to dA, so they give <b>no flux</b> ‡.', ar: '<b>القاعدتين:</b> المجال عمودي على dA، فالفيض منهم <b>صفر</b> ‡.' },
      { en: 'Gauss: E(2πrℓ) = λℓ/ε₀. ℓ cancels: <b>E = λ/(2πε₀r) = 2k<sub>e</sub>λ/r</b>. The field falls as 1/r.', ar: 'قانون جاوس، والـ ℓ بتروح مع بعضها: ' + L('E (2πrℓ) = λℓ/ε₀') + L('E = λ/(2πε₀r) = 2kλ/r') },
      { en: 'Our example: λ = 6 × 10⁻⁹ C/m, r = 0.3 m. E = 2(8.99 × 10⁹)(6 × 10⁻⁹)/0.3 = <b>360 N/C</b>.', ar: 'مثال من عندنا: ' + L('λ = 6 × 10⁻⁹ C/m,  r = 0.3 m') + L('E = 2kλ/r = 360 N/C') }
    ];
    const [i, ctl] = useSteps(steps.length, 4800), x = 140, side = i === 2 || i >= 4;
    return html`<figure className="fig"><${Fr}>
      <svg className="phv3-svg" viewBox="0 0 330 206" role="img" aria-label="Figure 2.7: a charged rod inside a gaussian cylinder of radius r and length l">
        ${side && html`<path d="M78 54V152A62 15 0 0 0 202 152V54A62 15 0 0 1 78 54Z" className="phv3-hl" opacity=".8" />`}
        ${i === 3 && html`<g><ellipse cx=${x} cy="54" rx="62" ry="15" className="phv3-hl" /><ellipse cx=${x} cy="152" rx="62" ry="15" className="phv3-hl" /></g>`}
        <rect x=${x - 9} y="6" width="18" height="194" rx="3" fill="color-mix(in srgb, var(--pen) 14%, var(--paper))" stroke="var(--pen)" strokeWidth="1.6" />
        ${i === 1 && html`<rect x=${x - 9} y="54" width="18" height="98" fill="var(--pen)" opacity=".34" />`}
        ${[18, 36, 66, 84, 102, 120, 138, 170, 188].map(y => html`<g key=${y}>${Plus(x, y)}</g>`)}
        <ellipse cx=${x} cy="54" rx="62" ry="15" className="phv3-gs" /><path d="M78 54V152M202 54V152" className="phv3-gs" /><ellipse cx=${x} cy="152" rx="62" ry="15" className="phv3-gs" />
        <path d="M46 54V152M41 54h10M41 152h10" className="phv3-w" />${tx(32, 108, 'ℓ', 'phv3-m phv3-i')}
        <path d=${`M${x} 54H202`} className="phv3-w" />${tx(180, 49, 'r', 'phv3-m phv3-i')}${tx(156, 20, 'λ', 'phv3-r')}
        ${side && html`<g>${[84, 124].map(y => html`<g key=${y}>${Arw(202, y, 292, y, 'phv3-b', 9)}${Arw(78, y, 8, y, 'phv3-b', 9)}</g>`)}${Arw(202, 104, 242, 104, 'phv3-n', 9)}${tx(248, 109, 'dA', 'phv3-r')}${tx(300, 89, 'E', 'phv3-k phv3-i')}</g>`}
        ${i === 3 && html`<g>${Arw(170, 54, 170, 14, 'phv3-n', 9)}${Arw(170, 156, 170, 198, 'phv3-n', 9)}${tx(180, 24, 'dA', 'phv3-r')}${tx(180, 198, 'dA', 'phv3-r')}${Arw(202, 54, 280, 54, 'phv3-b', 9)}${Arw(202, 152, 280, 152, 'phv3-b', 9)}${tx(288, 59, 'E', 'phv3-k phv3-i')}${tx(288, 157, 'E', 'phv3-k phv3-i')}${tx(232, 108, 'θ = 90°', 'phv3-r')}</g>`}
        ${i === 1 && html`<g>${tx(214, 108, 'q = λℓ', 'phv3-r')}</g>`}</svg></${Fr}>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 8: Figures 2.8, 2.9 and 2.10, seen from the edge ── */
  const PL = {
    s: ['2', '2EA = σA/ε₀', 'E = σ/2ε₀', '<b>Insulating sheet.</b> The field leaves on <b>both</b> sides, so both ends of the cylinder count: 2EA. The curved side gives nothing, because E runs along it.', '<b>لوح عازل.</b> المجال خارج من <b>الناحيتين</b>، فالقاعدتين بيتحسبوا: ' + B('2EA') + '. والجنب مفيش منه فيض لأن المجال ماشي بمحاذاته.'],
    c: ['1', 'EA = σA/ε₀', 'E = σ/ε₀', '<b>Conducting plate.</b> One end of the cylinder is inside the metal, where E = 0. Only the outer end counts: EA. Here σ is the charge per unit area of <b>one face</b> ‡.', '<b>لوح موصل.</b> قاعدة من الاتنين جوه المعدن، والمجال هناك صفر. فالقاعدة اللي بره بس: ' + B('EA') + '. والـ σ هنا شحنة وحدة المساحة من <b>وش واحد</b> ‡.'],
    t: ['1', 'EA = σA/ε₀', 'E = σ/ε₀', '<b>Two plates, opposite charges.</b> The charges attract each other and sit on the two <b>inner faces</b>. The field goes from + to −.', '<b>لوحين بشحنتين عكس بعض.</b> الشحنات بتشد بعض فبتقعد على <b>الوشين الداخليين</b>. والمجال من الموجب للسالب.']
  };
  function Sheets({ ar }) {
    const [k, setK] = useState('s'), Y = [22, 46, 70, 94, 118, 142, 166], far = [34, 154], two = k === 't';
    const [x1, x2] = { s: [92, 238], c: [165, 246], t: [85, 170] }[k], metal = (x, w) => html`<rect x=${x} y="10" width=${w} height="168" fill="var(--faint)" stroke="var(--ink)" strokeWidth="1.5" />`;
    return html`<figure className="fig"><${Fr}>
      <${Tabs} label="Charged object" items=${[['s', 'Insulating sheet'], ['c', 'Conducting plate'], ['t', 'Two plates']]} v=${k} set=${setK} />
      <svg className="phv3-svg" viewBox="0 0 330 200" role="img" aria-label=${{ s: 'Figure 2.8: an insulating sheet and a gaussian cylinder through it', c: 'Figure 2.9: a conducting plate, one end of the cylinder inside the metal', t: 'Figure 2.10: the field between two plates of opposite charge' }[k]}>
        ${k === 's' && html`<g><rect x="161" y="10" width="8" height="168" fill="color-mix(in srgb, var(--pen) 16%, var(--paper))" stroke="var(--pen)" strokeWidth="1.4" />${Y.map(y => html`<g key=${y}>${Plus(165, y)}</g>`)}</g>`}
        ${k === 'c' && html`<g>${metal(148, 34)}${Y.map(y => html`<g key=${y}>${Plus(140, y)}${Plus(190, y)}</g>`)}</g>`}
        ${two && html`<g>${metal(72, 26)}${metal(232, 26)}${Y.map(y => html`<g key=${y}>${Plus(105, y)}${Plus(225, y, true)}</g>`)}</g>`}
        <path d=${`M${x1} 66H${x2}A11 28 0 0 1 ${x2} 122H${x1}A11 28 0 0 1 ${x1} 66Z`} fill="color-mix(in srgb, var(--fig-k) 18%, transparent)" stroke="var(--ink)" strokeWidth="1.6" strokeDasharray="6 4" /><ellipse cx=${x2} cy="94" rx="11" ry="28" className="phv3-hl" />${k === 's' && html`<ellipse cx=${x1} cy="94" rx="11" ry="28" className="phv3-hl" />`}
        ${!two && far.concat(94).map(y => { const c = y === 94, a = k === 's' ? 176 : 200, b = k === 's' ? 154 : 130; return html`<g key=${y}>${Arw(c ? x2 : a, y, 314, y, c ? 'phv3-b' : '', 8)}${Arw(c && k === 's' ? x1 : b, y, 16, y, c ? 'phv3-b' : '', 8)}</g>`; })}
        ${two && [34, 58, 94, 130, 154].map(y => html`<g key=${y}>${Arw(y === 94 ? 170 : 114, y, 216, y, y === 94 ? 'phv3-b' : '', 8)}</g>`)}
        ${tx(x2, 114, 'A', 'phv3-m phv3-i')}${tx(two ? 196 : 300, two ? 84 : 84, 'E', 'phv3-m phv3-k phv3-i')}
        ${k === 'c' && tx(165, 196, 'inside the metal E = 0', 'phv3-m phv3-g')}${k === 's' && tx(165, 196, 'σ', 'phv3-m phv3-r')}${two && html`<g>${tx(85, 196, '+σ', 'phv3-m phv3-r')}${tx(245, 196, '−σ', 'phv3-m phv3-r')}</g>`}</svg>
      <${Table} cols=".8fr 1.3fr 1.1fr" rows=${[['Ends', 'Gauss', 'Field'], [PL[k][0], PL[k][1], [PL[k][2], 'phv3-k']]]} /></${Fr}>
      <${Cap} en=${PL[k][3]} ar=${PL[k][4]} showAr=${ar} /></figure>`;
  }

  /* ── section 9: how each field changes with distance ── */
  function Dist({ ar }) {
    const [m, setM] = useState(2), X = v => 44 + (v - 1) * 84, Y = e => 158 - e * 128, F = [['sphere, outside', v => 1 / (v * v)], ['rod', v => 1 / v], ['sheet', () => 1]], n2 = v => String(+v.toFixed(3));
    const path = f => 'M' + Array.from({ length: 31 }, (_, j) => { const v = 1 + j / 10; return `${f1(X(v))} ${f1(Y(f(v)))}`; }).join('L'), dash = ['', '9 4', '3 5'];
    return html`<figure className="fig"><${Fr}>
      <svg className="phv3-svg" viewBox="0 0 330 186" role="img" aria-label="Graph of the field against distance for a sphere, a rod and a sheet, each starting from the same value">
        <path d="M44 166V10M39 19L44 10L49 19M36 158H322M313 153L322 158L313 163" className="phv3-w" />${tx(52, 20, 'E', 'phv3-i')}
        ${[1, 2, 3, 4].map(v => html`<g key=${v}><path d=${`M${X(v)} 154v8`} className="phv3-w" />${tx(X(v), 179, v === 1 ? 'r' : v + 'r', 'phv3-m')}</g>`)}
        ${F.map(([s, f], j) => html`<path key=${s} d=${path(f)} fill="none" stroke=${j === 1 ? 'var(--pen)' : 'var(--fig-k)'} strokeWidth="3" strokeDasharray=${dash[j]} />`)}
        <path d=${`M${X(m)} 158V30`} stroke="var(--graphite)" strokeWidth="1.3" strokeDasharray="4 4" />
        ${F.map(([s, f], j) => html`<circle key=${s} cx=${X(m)} cy=${f1(Y(f(m)))} r="5" fill=${j === 1 ? 'var(--pen)' : 'var(--fig-k)'} />`)}
        ${tx(312, 22, 'sheet', 'phv3-e phv3-k')}${tx(312, 108, 'rod 1/r', 'phv3-e phv3-r')}${tx(106, 146, 'sphere 1/r²', 'phv3-m phv3-k')}</svg>
      <${Rng} label="New distance" val=${m + ' × r'} min="1" max="4" step="0.5" value=${m} onInput=${e => setM(+e.target.value)} />
      <${Table} cols="1.2fr 1fr 1fr" rows=${[['Sphere (outside)', 'Rod', 'Sheet'], F.map(([, f], j) => ['× ' + n2(f(m)), j === 1 ? 'phv3-x' : 'phv3-k'])]} /></${Fr}>
      <${Cap} en=${m === 2 ? 'Double the distance: the sphere gives <b>1/4</b> of its field, the rod <b>1/2</b>, and the infinite sheet <b>the same</b>.' : 'Start each field from the same value at r and move away. The sphere falls fastest (1/r²), then the rod (1/r). The infinite sheet does not change.'}
        ar=${m === 2 ? 'ضاعف المسافة: مجال الكرة يبقى <b>الربع</b>، والقضيب <b>النص</b>، واللوح اللا نهائي <b>زي ما هو</b>.' : 'ابدأ كل مجال من نفس القيمة وابعد. الكرة بتقل أسرع ' + B('(1/r²)') + '، وبعدها القضيب ' + B('(1/r)') + '، واللوح اللا نهائي مش بيتغيّر.'} showAr=${ar} />
      <${Reset} f=${() => setM(2)} /></figure>`;
  }

  Object.assign(window.FIGS = window.FIGS || {}, { 'ph-flux-lines': Lines, 'ph-flux-tilt': Tilt, 'ph-flux-cube': Cube, 'ph-gauss-radius': Radius, 'ph-gauss-change': Change, 'ph-four-surfaces': Four, 'ph-gauss-sphere': Sphere, 'ph-gauss-rod': Rod, 'ph-gauss-sheets': Sheets, 'ph-gauss-distance': Dist });
})();

/* ── part L4 ── */
/* ── part L4 ── */
// Physics visuals, Lecture 4 (capacitors): how a battery charges the plates, Q against ΔV, C = εA/d, isolated plates or plates on a battery, 5 and 12 µF in parallel and in series,
// Example 3.2 as a potential staircase, Example 3.3, the six-capacitor network, Sheet 3 question 3, question 7 with its 2025/26 numbers, and the diamond of question 5.
// Circuits follow the book's and the sheet's figures; the moving dots are electrons.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar, pop } = window.FIGKIT;
  const CSS = `
.phv4-svg{ display:block; width:100%; height:auto; max-width:460px !important; margin:0 auto; }
.phv4-svg text{ fill:var(--ink); font-family:var(--body); font-size:15px; } .phv4-svg text.phv4-m{ text-anchor:middle; } .phv4-svg text.phv4-e{ text-anchor:end; }
.phv4-svg text.phv4-k{ fill:var(--fig-k); font-weight:700; } .phv4-svg text.phv4-r{ fill:var(--pen); font-weight:700; } .phv4-svg text.phv4-g{ fill:var(--graphite); } .phv4-svg text.phv4-i{ font-style:italic; } .phv4-svg text.phv4-s{ font-size:18px; font-weight:700; }
.phv4-w{ fill:none; stroke:var(--ink); stroke-width:1.8; stroke-linejoin:round; }
.phv4-z{ fill:none; stroke:var(--fig-k); stroke-width:3.4; }
.phv4-gap{ fill:var(--paper-2); }
.phv4-fl{ fill:none; stroke:var(--fig-k); stroke-width:6; stroke-linecap:round; stroke-dasharray:0 16; animation:phv4-run 1s linear infinite; }
@keyframes phv4-run{ from{ stroke-dashoffset:16; } to{ stroke-dashoffset:0; } }
.phv4-mv{ animation:phv4-mv 1.6s linear infinite; } .phv4-mv.phv4-back{ animation-name:phv4-mb; }
@keyframes phv4-mv{ to{ transform:translateX(44px); } }
@keyframes phv4-mb{ to{ transform:translateX(-44px); } }
.phv4-ar{ fill:none; stroke:var(--fig-k); stroke-width:2.6; stroke-linecap:round; stroke-linejoin:round; }
.phv4-hl{ fill:color-mix(in srgb, var(--fig-k) 20%, var(--paper-2)); }
.phv4-box{ max-width:460px; margin:0 auto; color:var(--ink); }
.phv4-sum{ margin:8px 0 0; text-align:center; font-weight:700; font-size:.94rem; line-height:1.45; color:var(--ink); } .phv4-sum em{ font-style:normal; color:var(--fig-k); } .phv4-sum em.phv4-x{ color:var(--pen); }
.phv4-rg{ display:grid; grid-template-columns:1fr auto; gap:0 10px; align-items:center; margin:8px 0 0; font-size:.88rem; line-height:1.3; color:var(--ink); }
.phv4-rg input{ grid-column:1 / -1; width:100%; margin:0; min-height:28px; accent-color:var(--fig-s); } .phv4-rg b{ white-space:nowrap; }
.phv4-tabs{ display:grid; grid-auto-flow:column; grid-auto-columns:minmax(0,1fr); gap:6px; margin:8px 0 0; }
.phv4-tabs button{ font:700 .84rem/1.2 var(--body); min-height:36px; padding:5px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.phv4-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.phv4-tb{ display:grid; border:1px solid var(--line); border-radius:8px; overflow:hidden; margin:8px 0 0; background:var(--paper); }
.phv4-tb span{ padding:4px 6px; font-size:.86rem; line-height:1.35; text-align:center; border-top:1px solid var(--line); color:var(--ink); } .phv4-tb span.phv4-h{ border-top:0; font-weight:700; background:var(--paper-2); } .phv4-tb span.phv4-x{ color:var(--pen); font-weight:700; } .phv4-tb span.phv4-k{ color:var(--fig-k); font-weight:700; }
@media (prefers-reduced-motion: reduce){ .phv4-fl, .phv4-mv{ animation:none; } }
`;
  if (!document.getElementById('phv4-css')) { const s = document.createElement('style'); s.id = 'phv4-css'; s.textContent = CSS; document.head.appendChild(s); }

  /* ── circuit symbols ── */
  // a capacitor centred on (x, y): two equal plates across the wire. v = true on a vertical wire, or an angle in degrees
  const Cp = (x, y, v) => html`<g transform=${`translate(${x} ${y})${v ? ` rotate(${v === true ? 90 : v})` : ''}`}><rect x="-4" y="-5" width="8" height="10" className="phv4-gap" /><path d="M-4.6 -12V12M4.6 -12V12" className="phv4-z" /></g>`;
  // a battery centred on (x, y): the long thin plate is +. plus = the way the + plate faces: r, d, l, u
  const Bat = (x, y, plus) => html`<g transform=${`translate(${x} ${y}) rotate(${{ r: 0, d: 90, l: 180, u: 270 }[plus]})`}><rect x="-4" y="-4" width="8" height="8" className="phv4-gap" /><path d="M4 -13V13" stroke="var(--pen)" strokeWidth="1.8" /><path d="M-4 -7V7" stroke="var(--pen)" strokeWidth="4.6" /></g>`;
  const Dot = (x, y) => html`<circle cx=${x} cy=${y} r="3.6" fill="var(--ink)" />`;
  const Term = (x, y) => html`<circle cx=${x} cy=${y} r="4" fill="var(--paper)" stroke="var(--pen)" strokeWidth="1.8" />`;
  // a current arrow centred on (x, y), pointing r, d, l or u
  const Arw = (x, y, dir) => html`<path d="M-11 0H11M5 -5L11 0L5 5" className="phv4-ar" transform=${`translate(${x} ${y}) rotate(${{ r: 0, d: 90, l: 180, u: 270 }[dir]})`} />`;
  const tx = (x, y, s, c) => html`<text x=${x} y=${y} className=${c || ''}>${s}</text>`;
  // moving charge along a path, in the direction the path is drawn; k = px per second for one ampere
  const Flow = (d, amps, k = 20) => html`<path d=${d} className="phv4-fl" style=${{ animationDuration: (16 / (k * amps)).toFixed(2) + 's' }} />`;
  const Wire = d => html`<path d=${d} className="phv4-w" />`;
  const Rng = ({ label, val, ...p }) => html`<label className="phv4-rg"><span>${label}</span><b>${val}</b><input type="range" onChange=${() => {}} aria-label=${label} ...${p} /></label>`;
  const Tabs = ({ items, v, set, label }) => html`<div className="phv4-tabs" role="group" aria-label=${label}>${items.map(([k, t]) => html`<button key=${k} aria-pressed=${String(v === k)} onClick=${() => set(k)}>${t}</button>`)}</div>`;
  const Table = ({ cols, rows }) => html`<div className="phv4-tb" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => { const [t, k] = [].concat(c); return html`<span key=${i + '-' + j} className=${i === 0 ? 'phv4-h' : k || ''}>${t}</span>`; }))}</div>`;
  const Reset = ({ f }) => html`<div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${f}>↻ Reset</button></div>`;
  const Fr = ({ children }) => html`<div className="fig-stage"><div className="phv4-box" dir="ltr">${children}</div></div>`;
  const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  const sci = (x, d = 2) => { const [m, e] = x.toExponential(d).split('e'); return m + ' × 10' + [...String(+e)].map(c => SUP[c]).join(''); };
  const num = x => String(+x.toFixed(3));

  const f3 = x => Number(x.toPrecision(3)) === 0 ? '0' : x.toPrecision(3);
  const Hl = (x, y, w, h) => html`<rect x=${x} y=${y} width=${w} height=${h} rx="12" className="phv4-hl" stroke="var(--fig-k)" strokeWidth="1.4" strokeDasharray="5 4" />`;
  const pm = (x, y, plus, r = 4) => html`<path key=${x + '-' + y} d=${`M${x - r} ${y}h${2 * r}` + (plus ? `M${x} ${y - r}v${2 * r}` : '')} stroke=${plus ? 'var(--pen)' : 'var(--fig-k)'} strokeWidth="2" fill="none" />`;

  /* ── section 1: a battery charges a capacitor (electrons move; the field points from + to −) ── */
  function Charge({ ar }) {
    const steps = [
      { en: 'Uncharged. The battery sets up an <b>electric field in the connecting wires</b>.', ar: 'المكثف لسه فاضي. البطارية بتعمل <b>مجال كهربي في الأسلاك</b>.' },
      { en: 'Look at the <b>right</b> plate, on the − terminal. The field pushes electrons from the wire <b>onto</b> it: it becomes <b>negative</b>.', ar: 'بص على اللوح <b>اليمين</b>، اللي على الطرف السالب. المجال بيزق الـ electrons من السلك <b>للوح</b>، فبيبقى <b>سالب</b>.' },
      { en: 'At the same time electrons leave the <b>left</b> plate for the wire, so it becomes <b>positive</b>. The two charges are always equal in size.', ar: 'في نفس الوقت الـ electrons بتسيب اللوح <b>الشمال</b> وتروح للسلك، فبيبقى <b>موجب</b>. والشحنتين دايمًا متساويتين في المقدار.' },
      { en: 'Each plate reaches the potential of its terminal: no field in the wires, so the electrons <b>stop</b>. Now ΔV of the plates = ΔV of the battery.', ar: 'كل لوح وصل لجهد الطرف بتاعه: مفيش مجال في السلك، فالـ electrons <b>وقفت</b>. ودلوقتي الجهد بين اللوحين هو جهد البطارية.' },
      { en: 'In the charged capacitor the electric field points from the <b>positive</b> plate to the <b>negative</b> plate.', ar: 'في المكثف المشحون المجال من اللوح <b>الموجب</b> للوح <b>السالب</b>.' }
    ];
    const [i, ctl] = useSteps(steps.length, 4600), n = [0, 2, 4, 4, 4][i], ys = [54, 86, 30, 110].slice(0, n);
    return html`<figure className="fig"><${Fr}>
      <svg className="phv4-svg" viewBox="0 0 330 214" role="img" aria-label=${['An uncharged capacitor joined to a battery', 'Electrons move onto the right plate', 'Electrons leave the left plate', 'The electrons have stopped and the plates are charged', 'The field points from the positive to the negative plate'][i]}>
        ${Wire('M126 70H40V178H290V70H204')}
        ${(i === 1 || i === 2) && html`<g>${Flow('M126 70H40V178H160', 2)}${Flow('M170 178H290V70H204', 2)}</g>`}
        ${i === 1 && Hl(190, 10, 50, 122)}${i === 2 && Hl(90, 10, 50, 122)}
        <rect x="126" y="20" width="7" height="100" fill="var(--ink)" /><rect x="197" y="20" width="7" height="100" fill="var(--ink)" />
        ${ys.map(y => html`<g key=${y}>${pm(114, y, true, 5)}${pm(216, y, false, 5)}</g>`)}
        ${i === 4 && html`<g>${[34, 60, 86, 110].map(y => html`<g key=${y}>${Wire(`M136 ${y}H194`)}<path d=${`M160 ${y - 5}l8 5l-8 5`} className="phv4-ar" /></g>`)}${tx(165, 134, 'E', 'phv4-m phv4-k phv4-i')}</g>`}
        ${i === 3 && html`<g>${tx(165, 66, 'ΔV', 'phv4-m phv4-k')}${tx(165, 84, 'same', 'phv4-m')}</g>`}
        ${i === 0 && tx(165, 76, 'no charge', 'phv4-m phv4-g')}
        ${i >= 3 && html`<g>${tx(82, 48, '+Q', 'phv4-e phv4-r')}${tx(236, 48, '−Q', 'phv4-k')}</g>`}
        ${(i === 1 || i === 2) && html`<g>${Arw(62, 124, 'd')}${Arw(268, 124, 'u')}${tx(165, 150, 'electrons', 'phv4-m phv4-k')}</g>`}
        ${Bat(165, 178, 'l')}${tx(140, 204, '+', 'phv4-m phv4-r')}${tx(190, 204, '−', 'phv4-m phv4-r')}${tx(220, 204, 'battery', 'phv4-g')}</svg></${Fr}>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 2: Q = C ΔV as a straight line; Sheet 3 question 1 ── */
  function Ratio({ ar }) {
    const [V, setV] = useState(12), [C, setC] = useState(4), Q = C * V, X = v => 48 + v * 20, Y = q => 172 - q * 2.5, s1 = C === 4 && (V === 12 || V === 1.5);
    return html`<figure className="fig"><${Fr}>
      <svg className="phv4-svg" viewBox="0 0 330 200" role="img" aria-label="Straight line of charge against potential difference through the origin, slope C">
        <path d="M48 180V10M42 20L48 10L54 20" className="phv4-w" /><path d="M40 172H318M308 166l10 6l-10 6" className="phv4-w" />
        ${[20, 40, 60].map(q => html`<g key=${q}><path d=${`M44 ${Y(q)}h8`} className="phv4-w" />${tx(38, Y(q) + 5, q, 'phv4-e')}</g>`)}
        ${[4, 8, 12].map(v => html`<g key=${v}><path d=${`M${X(v)} 168v8`} className="phv4-w" />${tx(X(v), 194, v, 'phv4-m')}</g>`)}
        <path d=${`M48 172L${X(12.4)} ${Y(C * 12.4)}`} stroke="var(--fig-k)" strokeWidth="3.2" fill="none" />
        <path d=${`M${X(V)} 172V${Y(Q)}H48`} fill="none" stroke="var(--pen)" strokeWidth="1.8" strokeDasharray="4 3" /><circle cx=${X(V)} cy=${Y(Q)} r="5.5" fill="var(--pen)" />
        ${tx(60, 18, 'Q (µC)', 'phv4-i')}${tx(326, 160, 'ΔV (V)', 'phv4-i phv4-e')}${tx(150, 160, 'slope = C', 'phv4-k')}</svg>
      <${Tabs} label="Capacitance" items=${[[2, '2 µF'], [4, '4 µF'], [5, '5 µF']]} v=${C} set=${setC} />
      <${Rng} label="Voltage ΔV" val=${V.toFixed(1) + ' V'} min="0" max="12" step="0.5" value=${V} onInput=${e => setV(+e.target.value)} />
      <p className="phv4-sum">Q = C ΔV = ${C} × ${V} = <em>${num(Q)} µC</em>${V > 0 ? html`<br/>Q / ΔV = ${num(Q)} / ${V} = <em>${C} µF</em>` : ''}</p></${Fr}>
      <${Cap} en=${s1 ? 'Sheet 3, Q1: 4.00 µF holds <b>48.0 µC</b> at 12.0 V and <b>6.00 µC</b> at 1.50 V. The charge changed, the capacitance did not.' : 'Move the voltage: Q and ΔV change together and their <b>ratio stays C</b>. A larger C is a steeper line: more charge for each volt.'}
        ar=${s1 ? 'شيت 3 سؤال 1: المكثف <bdi dir="ltr">4.00 µF</bdi> بياخد <bdi dir="ltr">48.0 µC</bdi> على <bdi dir="ltr">12.0 V</bdi>، وبياخد <bdi dir="ltr">6.00 µC</bdi> على <bdi dir="ltr">1.50 V</bdi>. الشحنة اتغيّرت والسعة لا.' : 'حرّك الجهد: الشحنة والجهد بيتغيّروا مع بعض و <b>النسبة بينهم ثابتة</b>. وسعة أكبر يعني خط أوقف: شحنة أكتر لكل volt.'} showAr=${ar} />
      <${Reset} f=${() => { setV(12); setC(4); }} /></figure>`;
  }

  /* ── sections 3 and 4: C = ε A / d, starting from Example 3.1 ── */
  function Plates({ ar }) {
    const [A, setA] = useState(2), [d, setD] = useState(1), [k, setK] = useState(1), C = 1.77 * k * (A / 2) / d, r = k * (A / 2) / d;
    const z = Math.sqrt(A / 2), s = 34 * z, h = 66 * z, g = 14 + d * 40, x0 = 160 - g / 2 - s / 2, x1 = x0 + g, yt = 78 - h / 2 + s / 4, yb = yt + h, up = s / 2;
    const plate = x => `M${x} ${yt}L${x + s} ${yt - up}V${yb - up}L${x} ${yb}Z`;
    return html`<figure className="fig"><${Fr}>
      <svg className="phv4-svg" viewBox="0 0 330 168" role="img" aria-label="Two parallel plates of area A a distance d apart, with the gap filled by air or by a dielectric">
        ${Wire(`M14 74H${x0 + s / 2}`)}
        <path d=${plate(x0)} fill="color-mix(in srgb, var(--pen) 22%, var(--paper))" stroke="var(--ink)" strokeWidth="1.6" />
        ${k > 1 && html`<path d=${`M${x0} ${yt}L${x0 + s} ${yt - up}H${x1 + s}L${x1} ${yt}ZM${x0} ${yt}H${x1}V${yb}H${x0}Z`} fill="color-mix(in srgb, var(--graphite) 34%, var(--paper))" stroke="var(--graphite)" strokeWidth="1" />`}
        <path d=${plate(x1)} fill="color-mix(in srgb, var(--fig-k) 26%, var(--paper))" stroke="var(--ink)" strokeWidth="1.6" />
        ${Wire(`M${x1 + s / 2} 74H316`)}${tx(x1 + s / 2 - 4, 98, 'A', 'phv4-m phv4-i')}
        <path d=${`M${x0} ${yb + 5}V${yb + 17}M${x1} ${yb + 5}V${yb + 17}M${x0} ${yb + 11}H${x1}`} className="phv4-w" style=${{ strokeWidth: 1.3 }} />${tx((x0 + x1) / 2, yb + 29, 'd', 'phv4-m phv4-i')}
        ${tx(30, 64, '+Q', 'phv4-r')}${tx(286, 64, '−Q', 'phv4-k')}</svg>
      <${Tabs} label="Material in the gap" items=${[[1, 'Air: ε₀'], [2, 'Dielectric: 2ε₀']]} v=${k} set=${setK} />
      <${Rng} label="Area A" val=${A + ' × 10⁻⁴ m²'} min="1" max="4" step="1" value=${A} onInput=${e => setA(+e.target.value)} />
      <${Rng} label="Separation d" val=${d + ' mm'} min="0.5" max="2" step="0.5" value=${d} onInput=${e => setD(+e.target.value)} />
      <p className="phv4-sum">C = ε A / d = <em>${f3(C)} pF</em></p></${Fr}>
      <${Cap} en=${A === 2 && d === 1 && k === 1 ? 'Example 3.1. Double A, then double d, and watch C. (The dielectric with 2ε₀ is our example ‡.)' : A === 4 && d === 2 && k === 1 ? '2A and 2d together: C is <b>unchanged</b>. This is an exam question.' : `C is now <b>${num(r)} times</b> the 1.77 pF of the example. Larger area, smaller spacing or higher permittivity: greater C.`}
        ar=${A === 2 && d === 1 && k === 1 ? 'مثال 3.1. ضاعف المساحة، وبعدين ضاعف المسافة، وراقب السعة. (الـ dielectric ده رقم من عندنا ‡)' : A === 4 && d === 2 && k === 1 ? 'المساحة والمسافة اتضاعفوا مع بعض: السعة <b>زي ما هي</b>. ده سؤال امتحان.' : `السعة بقت <b><bdi dir="ltr">${num(r)}</bdi> مرة</b> قد المثال. مساحة أكبر أو مسافة أصغر أو permittivity أعلى يعني سعة أكبر.`} showAr=${ar} />
      <${Reset} f=${() => { setA(2); setD(1); setK(1); }} /></figure>`;
  }

  /* ── section 4: isolated, or still on the battery? plates in side view; charge signs and field lines are drawn to scale ── */
  function Isolated({ ar }) {
    const [m, setM] = useState('iso'), [c, setC] = useState('0'), iso = m === 'iso', go = v => { setM(v); if (v === 'bat' && c === 'Q') setC('0'); };
    const a = c === 'A' ? 2 : 1, d = c === 'd' ? 2 : 1, cap = a / d, q = iso ? (c === 'Q' ? 2 : 1) : cap, v = q / cap, e = q / a, n = 4 * q, len = 60 * a, g = 44 * d, L = 165 - g / 2, R = 165 + g / 2;
    const ys = Array.from({ length: n }, (_, j) => 72 - len / 2 + len * (j + .5) / n), w = x => x === 1 ? 'same' : x === 2 ? ['× 2', 'phv4-k'] : ['÷ 2', 'phv4-x'];
    const T = {
      '0': ['Choose a change. The number of field lines per centimeter shows the field.', 'اختار تغيير. وزحمة خطوط المجال هي اللي بتبيّن قوته.'],
      A: iso ? ['<b>Isolated, 2A:</b> Q cannot change. C doubles, so ΔV = Q/C is <b>halved</b>. The same charge is spread thinner, so E is halved too (bank Q39).', '<b>معزول والمساحة الضعف:</b> الشحنة محبوسة. السعة اتضاعفت فالجهد بقى <b>النص</b>، والشحنة اتفردت فالمجال كمان النص (البنك س39).'] : ['<b>On a battery, 2A ‡:</b> ΔV is held by the battery. C doubles, so <b>Q doubles</b>.', '<b>على البطارية والمساحة الضعف ‡:</b> الجهد ماسكاه البطارية. السعة اتضاعفت <b>فالشحنة اتضاعفت</b>.'],
      d: iso ? ['<b>Isolated, 2d:</b> Q and A are the same, so <b>E does not change</b>. C is halved and ΔV = Ed is <b>doubled</b> (book MCQ 11).', '<b>معزول والمسافة الضعف:</b> الشحنة والمساحة زي ما هم، <b>فالمجال ثابت</b>. السعة بقت النص والجهد <b>اتضاعف</b> (الكتاب س11).'] : ['<b>On a battery, 2d ‡:</b> ΔV is fixed and C is halved, so Q is <b>halved</b>, and so is E.', '<b>على البطارية والمسافة الضعف ‡:</b> الجهد ثابت والسعة بقت النص، فالشحنة <b>النص</b> والمجال كمان.'],
      Q: ['<b>Charge doubled, same plates:</b> E and ΔV are both doubled. <b>C does not change</b> (bank Q40).', '<b>الشحنة الضعف ونفس اللوحين:</b> المجال والجهد اتضاعفوا، <b>والسعة ثابتة</b> (البنك س40).']
    }[c];
    return html`<figure className="fig"><${Fr}>
      <${Tabs} label="Connection" items=${[['iso', 'Isolated'], ['bat', 'On a battery']]} v=${m} set=${go} />
      <svg className="phv4-svg" viewBox="0 0 330 186" role="img" aria-label=${(iso ? 'Isolated plates' : 'Plates on a battery') + ': C times ' + cap + ', Q times ' + q + ', voltage times ' + v + ', field times ' + e}>
        ${iso ? html`<g>${Wire(`M${L} 72H60M${R} 72H270`)}${Term(58, 72)}${Term(272, 72)}${tx(165, 166, 'no battery: Q is fixed', 'phv4-m phv4-g')}</g>` : html`<g>${Wire(`M${L} 72H40V156H290V72H${R}`)}${Bat(165, 156, 'l')}${tx(142, 180, '+', 'phv4-m phv4-r')}${tx(182, 180, 'ΔV is fixed', 'phv4-g')}</g>`}
        ${ys.map(y => html`<path key=${y} d=${`M${L + 3} ${y}H${R - 4}M${R - 11} ${y - 3.5}l6 3.5l-6 3.5`} fill="none" stroke="var(--fig-k)" strokeWidth="1.5" />`)}
        <path d=${`M${L} ${72 - len / 2 - 2}V${72 + len / 2 + 2}M${R} ${72 - len / 2 - 2}V${72 + len / 2 + 2}`} stroke="var(--ink)" strokeWidth="5" />
        ${ys.map(y => html`<g key=${'q' + y}>${pm(L - 10, y, true, 3)}${pm(R + 10, y, false, 3)}</g>`)}</svg>
      <${Tabs} label="Change" items=${[['0', 'Start'], ['A', '2A'], ['d', '2d']].concat(iso ? [['Q', '2Q']] : [])} v=${c} set=${setC} />
      <${Table} cols="1fr 1fr 1fr 1fr" rows=${[['C', 'Q', 'ΔV', 'E'], [w(cap), w(q), w(v), w(e)]]} /></${Fr}>
      <${Cap} en=${T[0]} ar=${T[1]} showAr=${ar} /></figure>`;
  }

  /* ── section 8: Examples 3.5 and 3.6, the same two capacitors in parallel and in series ── */
  function Two({ ar }) {
    const [par, setPar] = useState(true), [V, setV] = useState(9), Ceq = par ? 17 : 60 / 17, Q = Ceq * V, v1 = par ? V : Q / 5, v2 = par ? V : Q / 12, q1 = 5 * v1, q2 = 12 * v2;
    return html`<figure className="fig"><${Fr}>
      <${Tabs} label="Connection" items=${[[true, 'Parallel'], [false, 'Series']]} v=${par} set=${setPar} />
      <svg className="phv4-svg" viewBox="0 0 330 176" role="img" aria-label=${'5 and 12 microfarad in ' + (par ? 'parallel' : 'series') + ' on a battery'}>
        ${par ? html`<g>${Wire('M40 148V34H290V148ZM40 92H290')}${Cp(165, 34)}${Cp(165, 92)}${tx(165, 16, '5.00 µF', 'phv4-m')}${tx(165, 74, '12.0 µF', 'phv4-m')}${[34, 92].map(y => html`<g key=${y}>${tx(140, y - 6, '+', 'phv4-m phv4-r')}${tx(190, y - 6, '−', 'phv4-m phv4-k')}</g>`)}${Dot(40, 92)}${Dot(290, 92)}</g>`
        : html`<g>${Wire('M40 148V56H290V148Z')}${Cp(105, 56)}${Cp(225, 56)}${tx(105, 36, '5.00 µF', 'phv4-m')}${tx(225, 36, '12.0 µF', 'phv4-m')}${[105, 225].map(x => html`<g key=${x}>${tx(x - 24, 50, '+', 'phv4-m phv4-r')}${tx(x + 24, 50, '−', 'phv4-m phv4-k')}</g>`)}${tx(165, 100, 'one path only', 'phv4-m phv4-g')}</g>`}
        ${Bat(165, 148, 'l')}${tx(140, 171, '+', 'phv4-m phv4-r')}${tx(180, 171, f3(V) + ' V')}</svg>
      <${Rng} label="Battery voltage" val=${V + ' V'} min="1" max="18" step="1" value=${V} onInput=${e => setV(+e.target.value)} />
      <${Table} cols="1.1fr 1fr 1fr 1fr" rows=${[['', '5.00 µF', '12.0 µF', 'Together'], ['ΔV (V)', [f3(v1), par ? 'phv4-k' : ''], [f3(v2), par ? 'phv4-k' : ''], f3(V)], ['Q (µC)', [f3(q1), par ? '' : 'phv4-k'], [f3(q2), par ? '' : 'phv4-k'], f3(Q)]]} />
      <p className="phv4-sum">C<sub>eq</sub> = ${par ? '5.00 + 12.0' : '(5 × 12) / (5 + 12)'} = <em>${f3(Ceq)} µF</em></p></${Fr}>
      <${Cap} en=${par ? '<b>Parallel:</b> the same voltage. The charges <b>add</b>, and C<sub>eq</sub> is greater than both. The larger capacitor takes the larger charge.' : '<b>Series:</b> the same charge. The voltages <b>add</b>, and C<sub>eq</sub> is less than both. The <b>smaller</b> capacitor takes the larger voltage.'}
        ar=${par ? 'التوصيل <b>parallel</b>: الجهد واحد، والشحنات <b>بتتجمع</b>، والمكافئة أكبر من الاتنين. والمكثف الأكبر بياخد شحنة أكبر.' : 'التوصيل <b>series</b>: الشحنة واحدة، والجهود <b>بتتجمع</b>، والمكافئة أقل من الاتنين. والمكثف <b>الأصغر</b> بياخد الجهد الأكبر.'} showAr=${ar} />
      <${Reset} f=${() => { setPar(true); setV(9); }} /></figure>`;
  }

  /* ── section 9: Example 3.2, the 18 V come down in four stairs ── */
  function Stairs({ ar }) {
    const steps = [
      { en: 'Example 3.2. Four capacitors one after the other in a single loop with 18 V.', ar: 'مثال 3.2. أربع مكثفات ورا بعض في لفة واحدة مع <bdi dir="ltr">18 V</bdi>.' },
      { en: '(a) Add the inverses: 1/3 + 1/6 + 1/12 + 1/24 = 15/24. Then flip: C<sub>eq</sub> = 24/15 = <b>1.6 µF</b>.', ar: 'المطلوب (a): اجمع المقلوبات وبعدين اقلب: <span class="ltr">1/3 + 1/6 + 1/12 + 1/24 = 15/24</span><span class="ltr">24/15 = 1.6 µF</span>' },
      { en: '(b) Q = 1.6 × 18 = <b>28.8 µC</b> (about 29). In series this same charge is on every one of the four.', ar: 'المطلوب (b): <span class="ltr">Q = 1.6 × 18 = 28.8 µC</span>والشحنة دي هي نفسها على الأربعة.' },
      { en: '(c) The 12 µF: ΔV = Q/C = 28.8 / 12 = <b>2.4 V</b>.', ar: 'المطلوب (c)، على الـ 12: <span class="ltr">ΔV = 28.8 / 12 = 2.4 V</span>' },
      { en: 'All four stairs: 9.6 + 4.8 + 2.4 + 1.2 = <b>18 V</b>. The <b>smallest</b> capacitor makes the biggest stair.', ar: 'الأربع سلمات مع بعض: <span class="ltr">9.6 + 4.8 + 2.4 + 1.2 = 18 V</span>و <b>أصغر</b> مكثف هو صاحب أكبر سلمة.' }
    ];
    const [i, ctl] = useSteps(steps.length, 4600), Cs = [3, 6, 12, 24], xs = [66, 132, 198, 264], dv = [9.6, 4.8, 2.4, 1.2], lv = [18, 8.4, 3.6, 1.2, 0], Y = v => 226 - v * 5;
    const path = 'M36 ' + Y(18) + xs.map((x, j) => `H${x}V${Y(lv[j + 1])}`).join('') + 'H300';
    return html`<figure className="fig"><${Fr}>
      <svg className="phv4-svg" viewBox="0 0 330 238" role="img" aria-label="Four capacitors in series on 18 volts and the potential falling in four steps of 9.6, 4.8, 2.4 and 1.2 volts">
        ${i === 3 && Hl(174, 2, 48, 60)}
        ${Wire('M36 42V96H300V42Z')}${xs.map((x, j) => html`<g key=${x}>${Cp(x, 42)}${tx(x, 22, (j < 2 ? Cs[j].toFixed(1) : Cs[j]) + '', 'phv4-m')}${i >= 2 && html`<g>${tx(x, 72, '28.8', 'phv4-m phv4-k')}</g>`}</g>`)}
        ${tx(306, 22, 'µF', 'phv4-g')}${i >= 2 && tx(304, 72, 'µC', 'phv4-k')}
        ${Bat(165, 96, 'l')}${tx(140, 119, '+', 'phv4-m phv4-r')}${tx(180, 119, '18 V')}
        <path d="M36 232V124" className="phv4-w" /><path d="M30 226H312" className="phv4-w" />${tx(30, 141, '18', 'phv4-e')}${tx(26, 231, '0', 'phv4-e')}${tx(44, 131, 'V', 'phv4-i')}
        ${i >= 3 && html`<path d=${path} fill="none" stroke="var(--fig-k)" strokeWidth="3.2" strokeLinejoin="round" opacity=${i === 3 ? .35 : 1} />`}
        ${i === 3 && html`<g><path d=${`M198 ${Y(3.6)}V${Y(1.2)}`} stroke="var(--pen)" strokeWidth="5" />${tx(208, 204, '2.4 V', 'phv4-r')}</g>`}
        ${i === 4 && xs.map((x, j) => html`<g key=${x}>${tx(x + 8, [164, 192, 206, 214][j], dv[j] + ' V', 'phv4-r')}</g>`)}</svg></${Fr}>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 10: Example 3.3, redraw after every step ── */
  function Ex33({ ar }) {
    const steps = [
      { en: 'Example 3.3 (all in µF). The wire after the 4.0 <b>branches</b>, so start with the groups inside.', ar: 'مثال 3.3 (كله µF). السلك بعد الـ 4.0 <b>بيتفرع</b>، فابدأ بالمجموعات اللي جوه.' },
      { en: 'Two parallel pairs: 1.0 + 3.0 = <b>4.0</b> and 6.0 + 2.0 = <b>8.0</b>.', ar: 'عندنا مجموعتين parallel: <span class="ltr">1.0 + 3.0 = 4.0</span><span class="ltr">6.0 + 2.0 = 8.0</span>' },
      { en: 'Redraw. Now each branch is a series pair of equal capacitors, so take half: 4/2 = <b>2.0</b> and 8/2 = <b>4.0</b>.', ar: 'ارسم من جديد. كل فرع بقى اتنين متساويين series، يبقى خد النص: <span class="ltr">4/2 = 2.0,  8/2 = 4.0</span>' },
      { en: 'Redraw. Two branches in parallel: 2.0 + 4.0.', ar: 'ارسم من جديد. فرعين parallel: <span class="ltr">2.0 + 4.0</span>' },
      { en: 'One capacitor is left between a and b: <b>C<sub>eq</sub> = 6.0 µF</b>.', ar: 'فضل مكثف واحد بين a و b: <span class="ltr">6.0 µF</span>' }
    ];
    const [i, ctl] = useSteps(steps.length, 4600), one = (x, y, s, below) => html`<g>${Cp(x, y)}${tx(x, below ? y + 28 : y - 18, s, 'phv4-m' + (i >= 2 ? ' phv4-k' : ''))}</g>`;
    return html`<figure className="fig"><${Fr}>
      <svg className="phv4-svg" viewBox="0 0 330 216" role="img" aria-label="Example 3.3 reduced step by step from six capacitors to one of 6.0 microfarad">
        ${i < 4 ? html`<g>${Wire('M14 108H40V56H290V108H316M40 108V164H290V108')}
          ${i < 2 && html`<g>${i === 1 && html`<g>${Hl(148, 2, 114, 106)}${Hl(52, 114, 96, 100)}</g>`}
            ${Wire('M160 56V32H250V56')}${i === 1 ? html`<rect x="161" y="52" width="88" height="8" className="phv4-hl" />` : html`<rect x="161" y="52" width="88" height="8" className="phv4-gap" />`}${Wire('M160 56V78H250V56')}
            ${Wire('M64 164V142H136V164')}${i === 1 ? html`<rect x="65" y="160" width="70" height="8" className="phv4-hl" />` : html`<rect x="65" y="160" width="70" height="8" className="phv4-gap" />`}${Wire('M64 164V186H136V164')}
            ${one(100, 56, '4.0')}${one(205, 32, '1.0')}${one(205, 78, '3.0', true)}${one(100, 142, '6.0')}${one(100, 186, '2.0', true)}${one(214, 164, '8.0')}</g>`}
          ${i === 2 && html`<g>${Hl(74, 22, 162, 56)}${Hl(74, 130, 162, 56)}${one(100, 56, '4.0')}${one(205, 56, '4.0')}${one(100, 164, '8.0')}${one(205, 164, '8.0')}</g>`}
          ${i === 3 && html`<g>${one(165, 56, '2.0')}${one(165, 164, '4.0')}</g>`}${Dot(40, 108)}${Dot(290, 108)}</g>`
        : html`<g>${Wire('M14 108H316')}${one(165, 108, '6.0 µF')}</g>`}
        ${Dot(14, 108)}${Dot(316, 108)}${tx(10, 96, 'a', 'phv4-i')}${tx(310, 96, 'b', 'phv4-i')}</svg></${Fr}>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 11: the six-capacitor network of the slides ── */
  function Six({ ar }) {
    const steps = [
      { en: 'The network of the slides: C₁ to C₆ are 1 to 6 µF. Two branches go from a to b.', ar: 'دايرة الـ slides: المكثفات من C₁ لـ C₆ قيمها من 1 لـ 6 ميكروفاراد. وفيه فرعين من a لـ b.' },
      { en: 'Step 1. C₆ and C₃ in <b>series</b>: 1/6 + 1/3 = 1/2, so C<sub>de</sub> = <b>2 µF</b>.', ar: 'خطوة 1. المكثفين C₆ و C₃ <b>series</b>: <span class="ltr">1/6 + 1/3 = 1/2 → 2 µF</span>' },
      { en: 'Step 2. C₁ and C₅ in <b>parallel</b>: C<sub>kl</sub> = 1 + 5 = <b>6 µF</b>.', ar: 'خطوة 2. المكثفين C₁ و C₅ <b>parallel</b>: <span class="ltr">1 + 5 = 6 µF</span>' },
      { en: 'Step 3. C₂ and C<sub>de</sub> in <b>parallel</b>: C<sub>gh</sub> = 2 + 2 = <b>4 µF</b>.', ar: 'خطوة 3. المكثف C₂ مع الـ 2 الجديد <b>parallel</b>: <span class="ltr">2 + 2 = 4 µF</span>' },
      { en: 'Step 4. C₄ and C<sub>gh</sub> in <b>series</b>: (4 × 4) / (4 + 4) = <b>2 µF</b>.', ar: 'خطوة 4. المكثف C₄ مع الـ 4 الجديد <b>series</b>: <span class="ltr">(4 × 4) / (4 + 4) = 2 µF</span>' },
      { en: 'Step 5. The two branches in <b>parallel</b>: C<sub>eq</sub> = 2 + 6 = <b>8 µF</b>.', ar: 'خطوة 5. الفرعين <b>parallel</b>: <span class="ltr">2 + 6 = 8 µF</span>' }
    ];
    const [i, ctl] = useSteps(steps.length, 4600), one = (x, y, s, k, below) => html`<g>${Cp(x, y)}${tx(x, below ? y + 28 : y - 17, s, 'phv4-m' + (k ? ' phv4-k' : ''))}</g>`, pt = (x, y, s, dy) => html`<g>${Dot(x, y)}${tx(x, y + dy, s, 'phv4-m phv4-i phv4-g')}</g>`;
    return html`<figure className="fig"><${Fr}>
      <svg className="phv4-svg" viewBox="0 0 330 226" role="img" aria-label="Six capacitors between a and b reduced in five steps to 8 microfarad">
        ${i === 1 && Hl(146, 55, 112, 50)}${i === 2 && Hl(84, 116, 82, 106)}${i === 3 && Hl(136, 2, 132, 104)}${i === 4 && Hl(68, 28, 162, 44)}${i === 5 && Hl(138, 28, 54, 162)}
        ${Wire('M14 114H40V58H140M262 58H300V114H316M40 114V170H90M160 170H300V114')}
        ${i <= 3 ? html`<g>${Wire('M140 58V32H262V58M140 58V86H262V58')}${one(201, 32, 'C₂ = 2')}${i <= 1 ? html`<g>${one(174, 86, 'C₆ = 6')}${one(230, 86, 'C₃ = 3')}</g>` : one(201, 86, '2', true)}</g>` : i === 4 ? html`<g>${Wire('M140 58H262')}${one(201, 58, '4', true)}</g>` : html`<g>${Wire('M140 58H262')}${one(165, 58, '2', true)}</g>`}
        ${i <= 2 ? html`<g>${Wire('M90 170V148H160V170M90 170V192H160V170')}${one(125, 148, 'C₁ = 1')}${one(125, 192, 'C₅ = 5', false, true)}</g>` : html`<g>${Wire('M90 170H160')}${one(i === 5 ? 165 : 125, 170, '6', true)}</g>`}
        ${i <= 4 && html`<g>${one(90, 58, 'C₄ = 4')}${pt(58, 58, 'm', 18)}${pt(122, 58, 'g', 18)}</g>`}${pt(282, 58, 'h', 18)}${pt(62, 170, 'k', 18)}${pt(200, 170, 'l', 18)}
        ${Dot(14, 114)}${Dot(316, 114)}${tx(10, 102, 'a', 'phv4-i')}${tx(312, 102, 'b', 'phv4-i')}${i === 5 && tx(220, 120, '8 µF', 'phv4-k phv4-s')}</svg></${Fr}>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 13: Sheet 3 question 3 (January 2023/24): in, and back out with the charges ── */
  function Q3({ ar }) {
    const steps = [
      { en: 'Sheet 3, Q3 (January 2023/24), all in µF, with 15.0 V between a and b.', ar: 'شيت 3 سؤال 3 (يناير 2023/24)، كله µF، والجهد بين a و b هو <bdi dir="ltr">15.0 V</bdi>.' },
      { en: 'Upper branch, series: (15.0 × 3.00) / 18.0 = <b>2.50 µF</b>.', ar: 'الفرع اللي فوق series: <span class="ltr">(15.0 × 3.00) / 18.0 = 2.50 µF</span>' },
      { en: 'In parallel with the 6.00: 2.50 + 6.00 = <b>8.50 µF</b>.', ar: 'ومعاه الـ 6.00 parallel: <span class="ltr">2.50 + 6.00 = 8.50 µF</span>' },
      { en: 'In series with the 20.0: (8.50 × 20.0) / 28.5 = <b>5.96 µF</b>.', ar: 'والكل series مع الـ 20.0: <span class="ltr">(8.50 × 20.0) / 28.5 = 5.96 µF</span>' },
      { en: 'Total charge: 5.965 × 15.0 = <b>89.5 µC</b>. Series: it is on the 20.0 <b>and</b> on the 8.50.', ar: 'الشحنة الكلية: <span class="ltr">5.965 × 15.0 = 89.5 µC</span>و series يعني هي على الـ 20.0 <b>وعلى</b> الـ 8.50.' },
      { en: 'Voltage of the parallel part: 89.5 / 8.50 = <b>10.5 V</b>. Both branches have it.', ar: 'جهد جزء الـ parallel: <span class="ltr">89.5 / 8.50 = 10.5 V</span>وهو نفسه على الفرعين.' },
      { en: 'Lower branch: 6.00 × 10.53 = <b>63.2 µC</b>. Upper branch: 2.50 × 10.53 = <b>26.3 µC</b>, on the 15.0 and on the 3.00.', ar: 'الفرع اللي تحت واللي فوق: <span class="ltr">6.00 × 10.53 = 63.2 µC</span><span class="ltr">2.50 × 10.53 = 26.3 µC</span>والـ 26.3 على الـ 15.0 وعلى الـ 3.00.' },
      { en: 'Check: 63.2 + 26.3 = <b>89.5 µC</b>, and 10.5 + 4.5 = <b>15.0 V</b>.', ar: 'المراجعة: <span class="ltr">63.2 + 26.3 = 89.5 µC</span><span class="ltr">10.5 + 4.5 = 15.0 V</span>' }
    ];
    const [i, ctl] = useSteps(steps.length, 4800), q = (x, y, s) => tx(x, y, s, 'phv4-m phv4-r');
    return html`<figure className="fig"><${Fr}>
      <svg className="phv4-svg" viewBox="0 0 330 246" role="img" aria-label="Sheet 3 question 3: 15 and 3 in series, in parallel with 6, then 20 in series; the reduction and the charges">
        ${i === 1 && Hl(56, 6, 138, 58)}${i === 2 && Hl(34, 2, 180, 154)}${i === 3 && Hl(70, 172, 192, 40)}${i === 5 && Hl(34, 2, 180, 154)}
        ${Wire('M14 80H44V44H204V80H316M44 80V118H204V80')}${Cp(88, 44)}${Cp(160, 44)}${Cp(124, 118)}${Cp(262, 80)}
        ${tx(88, 26, '15.0', 'phv4-m')}${tx(160, 26, '3.00', 'phv4-m')}${tx(124, 101, '6.00', 'phv4-m')}${tx(262, 62, '20.0', 'phv4-m')}
        ${i === 1 && tx(124, 60, '2.50', 'phv4-m phv4-k')}
        ${i >= 6 && html`<g>${q(88, 72, '26.3 µC')}${q(160, 72, '26.3 µC')}${q(124, 146, '63.2 µC')}</g>`}${i >= 4 && q(262, 108, '89.5 µC')}
        ${i === 5 && tx(124, 84, '10.5 V', 'phv4-m phv4-r')}
        ${Dot(44, 80)}${Dot(204, 80)}${Dot(14, 80)}${Dot(316, 80)}${tx(10, 68, 'a', 'phv4-i')}${tx(310, 68, 'b', 'phv4-i')}
        <g className=${pop(i >= 2)}>${Wire('M14 194H316')}${Cp(110, 194)}${Cp(230, 194)}${tx(110, 177, '8.50', 'phv4-m phv4-k')}${tx(230, 177, '20.0', 'phv4-m')}${Dot(14, 194)}${Dot(316, 194)}${tx(10, 182, 'a', 'phv4-i')}${tx(310, 182, 'b', 'phv4-i')}</g>
        ${i >= 3 && i < 5 && tx(165, 238, i === 3 ? 'together: 5.96 µF' : 'Q = 89.5 µC on both', 'phv4-m phv4-k')}
        ${i >= 5 && html`<g>${q(110, 224, '10.5 V')}${i >= 7 && q(230, 224, '4.5 V')}</g>`}</svg></${Fr}>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 13: Sheet 3 question 7 (August 2022/23) and the same circuit with the numbers of January 2025/26 ── */
  function Q7({ ar }) {
    const [p, setP] = useState('s'), s = p === 's', N = s ? { c: '17.40', y: '11.40', eq: '5.80', q: '52.2', qy: '34.2' } : { c: '8.00', y: '2.00', eq: '2.67', q: '24.0', qy: '6.00' };
    const steps = [
      { en: `One loop on 9.00 V, all in µF. ${s ? 'Sheet 3, Q7 (August 2022/23).' : 'Book sheet, Q7 (January 2025/26).'}`, ar: s ? 'لفة واحدة على <bdi dir="ltr">9.00 V</bdi> وكله µF. شيت 3 سؤال 7 (أغسطس 2022/23).' : 'لفة واحدة على <bdi dir="ltr">9.00 V</bdi> وكله µF. شيت الكتاب سؤال 7 (يناير 2025/26).' },
      { en: `Parallel pair: 6.00 + ${N.y} = <b>${N.c} µF</b>. The same value as the other two: no accident.`, ar: `المجموعة اللي فوق parallel: <span class="ltr">6.00 + ${N.y} = ${N.c} µF</span>وطلعت نفس قيمة الاتنين التانيين.` },
      { en: `Three equal ones in series: ${N.c} / 3 = <b>${N.eq} µF</b>.`, ar: `تلاتة متساويين series: <span class="ltr">${N.c} / 3 = ${N.eq} µF</span>` },
      { en: `Q = C<sub>eq</sub> × 9.00 = <b>${N.q} µC</b>. It is on each ${N.c} µF, and on the pair <b>as a whole</b>.`, ar: `الشحنة: <span class="ltr">Q = ${N.q} µC</span>وهي على كل مكثف <bdi dir="ltr">${N.c}</bdi>، وعلى المجموعة <b>كلها على بعضها</b>.` },
      { en: `Voltage of the pair: ${N.q} / ${N.c} = <b>3.00 V</b>.`, ar: `جهد المجموعة: <span class="ltr">${N.q} / ${N.c} = 3.00 V</span>` },
      { en: `The pair shares the charge: 6.00 × 3.00 = <b>18.0 µC</b> and ${N.y} × 3.00 = <b>${N.qy} µC</b>. Together ${N.q} µC.`, ar: `المجموعة بتقسم الشحنة: <span class="ltr">6.00 × 3.00 = 18.0 µC</span><span class="ltr">${N.y} × 3.00 = ${N.qy} µC</span>` }
    ];
    const [i, ctl] = useSteps(steps.length, 4800), r = (x, y, t) => tx(x, y, t, 'phv4-m phv4-r');
    return html`<figure className="fig"><${Fr}>
      <${Tabs} label="Numbers" items=${[['s', 'Sheet 3, Q7'], ['b', 'January 2025/26']]} v=${p} set=${setP} />
      <svg className="phv4-svg" viewBox="0 0 330 216" role="img" aria-label=${'One loop: ' + N.c + ', then 6.00 in parallel with ' + N.y + ', then ' + N.c + ' microfarad on 9.00 volts'}>
        ${i === 1 && Hl(100, 2, 130, 124)}
        ${Wire('M112 56H36V186H294V56H218M112 56V34H218V56M112 56V90H218V56')}${Cp(165, 34)}${Cp(165, 90)}${Cp(36, 124, true)}${Cp(294, 124, true)}
        ${tx(165, 17, '6.00', 'phv4-m')}${tx(165, 73, N.y, 'phv4-m')}${tx(54, 129, N.c)}${tx(276, 129, N.c, 'phv4-e')}
        ${i >= 3 && html`<g>${tx(54, 149, N.q + ' µC', 'phv4-r')}${tx(276, 149, N.q + ' µC', 'phv4-r phv4-e')}</g>`}
        ${i === 1 && tx(165, 119, 'pair: ' + N.c, 'phv4-m phv4-k')}${i === 2 && tx(165, 164, 'together ' + N.eq + ' µF', 'phv4-m phv4-k')}
        ${i === 3 && r(165, 119, 'pair: ' + N.q + ' µC')}${i === 4 && r(165, 119, '3.00 V')}
        ${i === 5 && html`<g>${tx(222, 38, '18.0 µC', 'phv4-r')}${r(165, 119, N.qy + ' µC')}</g>`}
        ${Bat(165, 186, 'l')}${tx(140, 210, '+', 'phv4-m phv4-r')}${tx(180, 210, '9.00 V')}</svg></${Fr}>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 14: Sheet 3 question 5, the diamond: colour the points that share a potential, then redraw ── */
  function Diamond({ ar }) {
    const steps = [
      { en: 'Sheet 3, Q5 (all in µF). It looks hard. But two sides of the diamond are <b>plain wires</b>.', ar: 'شيت 3 سؤال 5 (كله µF). شكلها صعب، بس فيه ضلعين من المعين <b>سلك فاضي</b>.' },
      { en: 'The lower left side is a wire: the <b>bottom corner is the same point as a</b>.', ar: 'الضلع الشمال اللي تحت سلك: يبقى <b>الركن اللي تحت هو نفسه a</b>.' },
      { en: 'The upper right side is a wire: the <b>top corner is the same point as b</b>.', ar: 'الضلع اليمين اللي فوق سلك: يبقى <b>الركن اللي فوق هو نفسه b</b>.' },
      { en: 'So every branch goes from a to b. Redraw it: three branches in <b>parallel</b>.', ar: 'يعني كل فرع رايح من a لـ b. ارسمها من جديد: تلات فروع <b>parallel</b>.' },
      { en: 'Series first: (5.0 × 7.0) / 12.0 = 2.92. Then add: 2.92 + 4.0 + 6.0 = <b>12.9 µF</b>.', ar: 'الـ series الأول وبعدين اجمع: <span class="ltr">(5.0 × 7.0) / 12.0 = 2.92</span><span class="ltr">2.92 + 4.0 + 6.0 = 12.9 µF</span>' }
    ];
    const [i, ctl] = useSteps(steps.length, 4800), A = i >= 1 ? 'var(--pen)' : 'var(--ink)', B = i >= 2 ? 'var(--fig-k)' : 'var(--ink)';
    const w = (d, c) => html`<path d=${d} fill="none" stroke=${c} strokeWidth=${c === 'var(--ink)' ? 1.8 : 4} strokeLinejoin="round" />`, dot = (x, y, c) => html`<circle cx=${x} cy=${y} r="5" fill=${c} />`;
    return html`<figure className="fig"><${Fr}>
      <svg className="phv4-svg" viewBox="0 0 330 222" role="img" aria-label=${i < 3 ? 'A diamond of capacitors with plain wires on two sides' : 'The same circuit redrawn as three parallel branches between a and b'}>
        ${i < 3 ? html`<g>${Wire('M60 110L165 20M165 200L270 110M165 20V200')}${w('M30 110H60L165 200', A)}${w('M300 110H270L165 20', B)}
          ${Cp(112.5, 65, -40.6)}${Cp(217.5, 155, -40.6)}${Cp(165, 80, true)}${Cp(165, 142, true)}${tx(94, 50, '4.0', 'phv4-e')}${tx(236, 176, '6.0')}${tx(184, 85, '7.0')}${tx(184, 147, '5.0')}
          ${dot(30, 110, A)}${dot(165, 200, A)}${dot(300, 110, B)}${dot(165, 20, B)}${tx(26, 96, 'a', 'phv4-i')}${tx(296, 96, 'b', 'phv4-i')}${i >= 1 && tx(148, 216, 'a', 'phv4-e phv4-r')}${i >= 2 && tx(182, 18, 'b', 'phv4-k')}</g>`
        : html`<g>${Wire('M60 40H270M60 110H270M60 180H270')}${w('M24 110H60M60 40V180', A)}${w('M306 110H270M270 40V180', B)}${Cp(165, 40)}${tx(165, 22, '4.0', 'phv4-m')}${Cp(125, 110)}${tx(125, 92, '5.0', 'phv4-m')}${Cp(205, 110)}${tx(205, 92, '7.0', 'phv4-m')}${Cp(165, 180)}${tx(165, 162, '6.0', 'phv4-m')}
          ${i === 4 && tx(165, 136, '2.92', 'phv4-m phv4-k')}${dot(24, 110, A)}${dot(306, 110, B)}${tx(20, 96, 'a', 'phv4-i')}${tx(302, 96, 'b', 'phv4-i')}${i === 4 && tx(165, 214, 'together 12.9 µF', 'phv4-m phv4-k')}</g>`}</svg></${Fr}>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  Object.assign(window.FIGS = window.FIGS || {}, { 'ph-cap-charge': Charge, 'ph-cap-ratio': Ratio, 'ph-cap-plates': Plates, 'ph-cap-isolated': Isolated, 'ph-cap-two': Two, 'ph-cap-stairs': Stairs, 'ph-cap-ex33': Ex33, 'ph-cap-six': Six, 'ph-cap-q3': Q3, 'ph-cap-q7': Q7, 'ph-cap-diamond': Diamond });
})();

/* ── part L5 ── */
/* ── part L5 ── */
// Physics visuals, Lecture 5 (current, resistance, power and emf): charge through a surface, direction of the current with DC and AC, charge as an area, R = ρl/A, Ohm's law, the sign of ΔV,
// adding resistors in series and in parallel, Examples 4.5 and 4.6, the emf circuit with its potential graph, and Sheet 4 questions 11 and 12. Circuits follow the book's figures;
// the moving dots are positive charge (conventional current), and their speed is proportional to the current.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar, pop } = window.FIGKIT;
  const CSS = `
.phv5-svg{ display:block; width:100%; height:auto; max-width:460px !important; margin:0 auto; }
.phv5-svg text{ fill:var(--ink); font-family:var(--body); font-size:15px; } .phv5-svg text.phv5-m{ text-anchor:middle; } .phv5-svg text.phv5-e{ text-anchor:end; }
.phv5-svg text.phv5-k{ fill:var(--fig-k); font-weight:700; } .phv5-svg text.phv5-r{ fill:var(--pen); font-weight:700; } .phv5-svg text.phv5-g{ fill:var(--graphite); } .phv5-svg text.phv5-i{ font-style:italic; }
.phv5-w{ fill:none; stroke:var(--ink); stroke-width:1.8; stroke-linejoin:round; }
.phv5-z{ fill:none; stroke:var(--pen); stroke-width:2.2; stroke-linejoin:round; }
.phv5-gap{ fill:var(--paper-2); }
.phv5-fl{ fill:none; stroke:var(--fig-k); stroke-width:6; stroke-linecap:round; stroke-dasharray:0 16; animation:phv5-run 1s linear infinite; }
@keyframes phv5-run{ from{ stroke-dashoffset:16; } to{ stroke-dashoffset:0; } }
.phv5-mv{ animation:phv5-mv 1.6s linear infinite; } .phv5-mv.phv5-back{ animation-name:phv5-mb; }
@keyframes phv5-mv{ to{ transform:translateX(44px); } }
@keyframes phv5-mb{ to{ transform:translateX(-44px); } }
.phv5-ar{ fill:none; stroke:var(--fig-k); stroke-width:2.6; stroke-linecap:round; stroke-linejoin:round; }
.phv5-hl{ fill:color-mix(in srgb, var(--fig-k) 20%, var(--paper-2)); }
.phv5-box{ max-width:460px; margin:0 auto; color:var(--ink); }
.phv5-sum{ margin:8px 0 0; text-align:center; font-weight:700; font-size:.94rem; line-height:1.45; color:var(--ink); } .phv5-sum em{ font-style:normal; color:var(--fig-k); } .phv5-sum em.phv5-x{ color:var(--pen); }
.phv5-rg{ display:grid; grid-template-columns:1fr auto; gap:0 10px; align-items:center; margin:8px 0 0; font-size:.88rem; line-height:1.3; color:var(--ink); }
.phv5-rg input{ grid-column:1 / -1; width:100%; margin:0; min-height:28px; accent-color:var(--fig-s); } .phv5-rg b{ white-space:nowrap; }
.phv5-tabs{ display:grid; grid-auto-flow:column; grid-auto-columns:minmax(0,1fr); gap:6px; margin:8px 0 0; }
.phv5-tabs button{ font:700 .84rem/1.2 var(--body); min-height:36px; padding:5px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.phv5-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.phv5-tb{ display:grid; border:1px solid var(--line); border-radius:8px; overflow:hidden; margin:8px 0 0; background:var(--paper); }
.phv5-tb span{ padding:4px 6px; font-size:.86rem; line-height:1.35; text-align:center; border-top:1px solid var(--line); color:var(--ink); } .phv5-tb span.phv5-h{ border-top:0; font-weight:700; background:var(--paper-2); } .phv5-tb span.phv5-x{ color:var(--pen); font-weight:700; } .phv5-tb span.phv5-k{ color:var(--fig-k); font-weight:700; }
@media (prefers-reduced-motion: reduce){ .phv5-fl, .phv5-mv{ animation:none; } }
`;
  if (!document.getElementById('phv5-css')) { const s = document.createElement('style'); s.id = 'phv5-css'; s.textContent = CSS; document.head.appendChild(s); }

  /* ── circuit symbols ── */
  // a resistor centred on (x, y); v = vertical
  const Res = (x, y, v) => html`<g transform=${`translate(${x} ${y})${v ? ' rotate(90)' : ''}`}><rect x="-20" y="-4" width="40" height="8" className="phv5-gap" /><path d="M-21 0H-20L-16.7 -7L-10 7L-3.3 -7L3.3 7L10 -7L16.7 7L20 0H21" className="phv5-z" /></g>`;
  // a battery centred on (x, y): the long thin plate is +. plus = the way the + plate faces: r, d, l, u
  const Bat = (x, y, plus) => html`<g transform=${`translate(${x} ${y}) rotate(${{ r: 0, d: 90, l: 180, u: 270 }[plus]})`}><rect x="-4" y="-4" width="8" height="8" className="phv5-gap" /><path d="M4 -13V13" stroke="var(--pen)" strokeWidth="1.8" /><path d="M-4 -7V7" stroke="var(--pen)" strokeWidth="4.6" /></g>`;
  const Dot = (x, y) => html`<circle cx=${x} cy=${y} r="3.6" fill="var(--ink)" />`;
  const Term = (x, y) => html`<circle cx=${x} cy=${y} r="4" fill="var(--paper)" stroke="var(--pen)" strokeWidth="1.8" />`;
  // a current arrow centred on (x, y), pointing r, d, l or u
  const Arw = (x, y, dir) => html`<path d="M-11 0H11M5 -5L11 0L5 5" className="phv5-ar" transform=${`translate(${x} ${y}) rotate(${{ r: 0, d: 90, l: 180, u: 270 }[dir]})`} />`;
  const tx = (x, y, s, c) => html`<text x=${x} y=${y} className=${c || ''}>${s}</text>`;
  // moving charge along a path, in the direction the path is drawn; k = px per second for one ampere
  const Flow = (d, amps, k = 20) => html`<path d=${d} className="phv5-fl" style=${{ animationDuration: (16 / (k * amps)).toFixed(2) + 's' }} />`;
  const Wire = d => html`<path d=${d} className="phv5-w" />`;
  const Rng = ({ label, val, ...p }) => html`<label className="phv5-rg"><span>${label}</span><b>${val}</b><input type="range" onChange=${() => {}} aria-label=${label} ...${p} /></label>`;
  const Tabs = ({ items, v, set, label }) => html`<div className="phv5-tabs" role="group" aria-label=${label}>${items.map(([k, t]) => html`<button key=${k} aria-pressed=${String(v === k)} onClick=${() => set(k)}>${t}</button>`)}</div>`;
  const Table = ({ cols, rows }) => html`<div className="phv5-tb" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => { const [t, k] = [].concat(c); return html`<span key=${i + '-' + j} className=${i === 0 ? 'phv5-h' : k || ''}>${t}</span>`; }))}</div>`;
  const Reset = ({ f }) => html`<div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${f}>↻ Reset</button></div>`;
  const Fr = ({ children }) => html`<div className="fig-stage"><div className="phv5-box" dir="ltr">${children}</div></div>`;
  const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  const sci = (x, d = 2) => { const [m, e] = x.toExponential(d).split('e'); return m + ' × 10' + [...String(+e)].map(c => SUP[c]).join(''); };
  const num = x => String(+x.toFixed(3));

  /* ── section 0: charge that passes through a surface A ── */
  function Current({ ar }) {
    const [i, setI] = useState(2), [t, setT] = useState(2), h = t === 3600, q = i * t;
    const P = (x, y) => html`<g key=${x + '-' + y}><circle cx=${x} cy=${y} r="9" fill="color-mix(in srgb, var(--pen) 24%, var(--paper))" stroke="var(--pen)" strokeWidth="1.6" /><path d=${`M${x - 4.5} ${y}h9M${x} ${y - 4.5}v9`} stroke="var(--pen)" strokeWidth="1.8" /></g>`;
    return html`<figure className="fig"><${Fr}>
      <svg className="phv5-svg" viewBox="0 0 330 158" role="img" aria-label="Positive charges move perpendicular to a surface of area A, and the current I points the same way">
        <defs><clipPath id="phv5-c1"><rect x="20" y="0" width="290" height="120" /></clipPath></defs>
        <ellipse cx="165" cy="62" rx="22" ry="54" fill="color-mix(in srgb, var(--fig-k) 20%, var(--paper))" stroke="var(--fig-k)" strokeWidth="2" />
        <g clipPath="url(#phv5-c1)">${[28, 62, 96].map((y, r) => html`<g key=${y} className="phv5-mv" style=${{ animationDuration: (3.2 / i).toFixed(2) + 's' }}>${[-1, 0, 1, 2, 3, 4, 5, 6].map(j => P(j * 44 + 16 + r * 15, y))}</g>`)}</g>
        ${tx(165, 134, 'area A', 'phv5-m')}${Arw(238, 142, 'r')}${tx(258, 147, 'I', 'phv5-k phv5-i')}</svg>
      <${Rng} label="Current I" val=${i + ' A'} min="0.5" max="5" step="0.5" value=${i} onInput=${e => setI(+e.target.value)} />
      <${Tabs} label="Time" items=${[[2, '2 s'], [60, '60 s'], [3600, '1 hour']]} v=${t} set=${setT} />
      <p className="phv5-sum">Q = I t = ${i} × ${t} = <em>${q} C</em>${h ? html`<br/>${i} A·h = ${q} C` : ''}</p></${Fr}>
      <${Cap} en=${h ? 'Current × time = charge, so <b>ampere-hour is a unit of charge</b>: 1 A·h = 3600 C. Try 0.5 A: that is the 60 W bulb of the exams.' : 'The current is the charge that passes through A <b>per unit time</b>. Positive charges and the arrow of I go the same way. For a constant current, Q = I t.'}
        ar=${h ? 'التيار في الزمن بيدّي شحنة، يعني الـ <b>ampere-hour وحدة شحنة</b>: <span class="ltr">1 A·h = 3600 C</span>جرّب <bdi dir="ltr">0.5 A</bdi>، دي لمبة الـ <bdi dir="ltr">60 W</bdi> بتاعة الامتحانات.' : 'التيار هو الشحنة اللي بتعدّي من المساحة A <b>في وحدة الزمن</b>. الشحنات الموجبة وسهم الـ I في نفس الاتجاه. ولو التيار ثابت اضرب التيار في الزمن.'} showAr=${ar} />
      <${Reset} f=${() => { setI(2); setT(2); }} /></figure>`;
  }

  /* ── section 1: direction of the current (Figure 4.2), DC and AC graphs, a negative current ── */
  function Direction({ ar }) {
    const steps = [
      { en: 'Figure 4.2. The current I leaves the <b>+</b> terminal of the battery and enters the conductor from the left: the direction of <b>positive</b> charge.', ar: 'شكل 4.2. التيار I بيخرج من الطرف <b>الموجب</b> للبطارية ويدخل الموصل من الشمال: ده اتجاه الشحنة <b>الموجبة</b>.' },
      { en: 'But in copper or aluminum the charges that move are <b>electrons</b>, and they go the <b>opposite</b> way: to the left.', ar: 'لكن في النحاس والألومنيوم اللي بيتحرك فعلًا هو الـ <b>electrons</b>، وبتمشي <b>عكس</b> التيار: ناحية الشمال.' },
      { en: '<b>Direct current (DC)</b> remains constant with time: a horizontal line.', ar: 'التيار المستمر <b>DC</b> ثابت مع الزمن: خط أفقي.' },
      { en: '<b>Alternating current (AC)</b> varies sinusoidally with time. Below the axis it has reversed its direction.', ar: 'التيار المتردد <b>AC</b> بيتغيّر مع الزمن على شكل sine. تحت المحور يبقى عكس اتجاهه.' },
      { en: 'The sign is only about direction: <b>−5 A</b> one way is the same current as <b>+5 A</b> the opposite way.', ar: 'الإشارة معناها اتجاه بس: تيار <bdi dir="ltr">−5 A</bdi> في اتجاه هو نفسه تيار <bdi dir="ltr">+5 A</bdi> في الاتجاه العكسي.' }
    ];
    const [i, ctl] = useSteps(steps.length, 4200), ax = i === 2 ? 164 : 100;
    const E = (x, y) => html`<g key=${x + '-' + y}><circle cx=${x} cy=${y} r="8.5" fill="color-mix(in srgb, var(--fig-k) 22%, var(--paper))" stroke="var(--fig-k)" strokeWidth="1.6" /><path d=${`M${x - 4.5} ${y}h9`} stroke="var(--ink)" strokeWidth="1.8" /></g>`;
    const sine = Array.from({ length: 121 }, (_, k) => `${k ? 'L' : 'M'}${(50 + k * 2).toFixed(1)} ${(100 - 52 * Math.sin(k / 120 * 4 * Math.PI)).toFixed(1)}`).join('');
    return html`<figure className="fig"><${Fr}>
      <svg className="phv5-svg" viewBox="0 0 330 200" role="img" aria-label=${['A battery drives a current I to the right through a conductor', 'Electrons in the conductor move to the left', 'Graph of a direct current', 'Graph of an alternating current', 'Plus five ampere one way equals minus five ampere the other way'][i]}>
        ${i < 2 && html`<g><defs><clipPath id="phv5-c2"><rect x="92" y="24" width="146" height="60" rx="14" /></clipPath></defs>
          ${Wire('M90 54H34V162H296V54H240')}
          <rect x="90" y="22" width="150" height="64" rx="16" fill="var(--paper)" stroke="var(--ink)" strokeWidth="1.8" />
          ${i === 1 && html`<g clipPath="url(#phv5-c2)">${[40, 68].map((y, r) => html`<g key=${y} className="phv5-mv phv5-back">${[0, 1, 2, 3, 4, 5].map(j => E(j * 44 + 96 + r * 20, y))}</g>`)}</g>`}
          ${i === 0 ? Flow('M155 162H34V54H296V162H160', 1.5) : html`<g>${Flow('M150 162H34V54H88', 1.5)}${Flow('M242 54H296V162H160', 1.5)}</g>`}
          ${Bat(155, 162, 'l')}${tx(134, 184, '+', 'phv5-r')}${tx(166, 184, '−', 'phv5-r')}${tx(196, 184, 'battery', 'phv5-g')}
          ${Arw(62, 34, 'r')}${tx(40, 39, 'I', 'phv5-k phv5-i')}
          ${i === 1 ? html`<g>${Arw(118, 104, 'l')}${tx(136, 109, 'electrons', 'phv5-k')}</g>` : tx(165, 109, 'conductor', 'phv5-m phv5-g')}</g>`}
        ${(i === 2 || i === 3) && html`<g><path d="M50 184V16M44 26L50 16L56 26" className="phv5-w" /><path d=${`M30 ${ax}H312M302 ${ax - 6}l10 6l-10 6`} className="phv5-w" />${tx(34, 28, 'i', 'phv5-i')}${tx(304, ax + 22, 't', 'phv5-i')}
          <path d=${i === 2 ? 'M50 74H296' : sine} fill="none" stroke="var(--fig-k)" strokeWidth="3.4" />${i === 2 ? tx(170, 62, 'DC: constant', 'phv5-m phv5-k') : tx(206, 34, 'AC: sinusoidal', 'phv5-m phv5-k')}</g>`}
        ${i === 4 && html`<g>${[0, 160].map((x, j) => html`<g key=${x} transform=${`translate(${x} 0)`}><path d="M52 176C52 110 84 64 138 44" className="phv5-w" style=${{ strokeWidth: 3 }} /><path d=${j ? 'M84 58C52 82 40 106 36 138M29 128l7 11l8 -10' : 'M36 138C40 106 52 82 84 58M71 58l14 -1l-5 13'} className="phv5-ar" />${tx(8, 72, j ? '−5 A' : '+5 A', 'phv5-k')}</g>`)}${tx(150, 130, '=', 'phv5-m phv5-r')}</g>`}
      </svg></${Fr}>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 1, lecture example 2: Q is the area under i = 3t² − t ── */
  function Area({ ar }) {
    const [T, setT] = useState(2), X = t => 40 + t * 120, Y = i => 178 - i * 15, f = t => 3 * t * t - t, F = t => t ** 3 - t * t / 2, Q = F(T) - F(1);
    const curve = (a, b) => Array.from({ length: 41 }, (_, k) => { const t = a + (b - a) * k / 40; return `${X(t).toFixed(1)} ${Y(f(t)).toFixed(1)}`; }).join('L');
    return html`<figure className="fig"><${Fr}>
      <svg className="phv5-svg" viewBox="0 0 330 212" role="img" aria-label="Graph of i = 3t squared minus t with the area from t = 1 s shaded">
        ${T > 1 && html`<path d=${`M${X(1)} ${Y(0)}L${curve(1, T)}L${X(T)} ${Y(0)}Z`} fill="var(--fig-k)" opacity=".3" />`}
        <path d="M40 192V12M34 22L40 12L46 22" className="phv5-w" /><path d="M28 178H318M308 172l10 6l-10 6" className="phv5-w" />
        <path d=${'M' + curve(0, 2.06)} fill="none" stroke="var(--fig-k)" strokeWidth="3" />
        ${[1, 2].map(t => html`<g key=${t}><path d=${`M${X(t)} 174v8`} className="phv5-w" />${tx(X(t), 200, t + ' s', 'phv5-m')}</g>`)}
        ${[2, 10].map(v => html`<g key=${v}><path d=${`M36 ${Y(v)}h8`} className="phv5-w" />${tx(32, Y(v) + 5, v, 'phv5-e')}</g>`)}
        ${tx(52, 24, 'i (A)', 'phv5-i')}${tx(306, 200, 't', 'phv5-i')}${tx(92, 76, 'i = 3t² − t', 'phv5-k')}
        ${T > 1 && html`<path d=${`M${X(T)} ${Y(0)}V${Y(f(T))}`} stroke="var(--pen)" strokeWidth="2" strokeDasharray="4 3" />`}</svg>
      <${Rng} label="From t = 1 s to" val=${T.toFixed(1) + ' s'} min="1" max="2" step="0.1" value=${T} onInput=${e => setT(+e.target.value)} />
      <p className="phv5-sum">Q = [t³ − t²/2] = ${num(F(T))} − 0.5 = <em>${num(Q)} C</em></p></${Fr}>
      <${Cap} en="Lecture example 2. The charge that enters is the <b>area under the graph of i</b>. From 1 s to 2 s it is <b>5.5 C</b>. Multiplying a current by the time works only when the current is constant." ar="مثال 2 من المحاضرة. الشحنة اللي دخلت هي <b>المساحة تحت منحنى الـ i</b>. ومن ثانية لثانيتين طلعت <bdi dir='ltr'>5.5 C</bdi>. ضرب التيار في الزمن ينفع بس لو التيار ثابت." showAr=${ar} />
      <${Reset} f=${() => setT(2)} /></figure>`;
  }

  /* ── section 2: R = ρ l / A (Figure 4.4 and Example 4.3) ── */
  function Cylinder({ ar }) {
    const [l, setL] = useState(10), [a, setA] = useState(2), [m, setM] = useState('al'), rho = m === 'al' ? 2.82e-8 : 3e10, R = rho * (l / 100) / (a * 1e-4);
    const w = 24 + l * 6.6, ry = 13 * Math.sqrt(a), rx = ry * .34, x0 = 160 - w / 2, x1 = x0 + w, fac = (l / 10) / (a / 2);
    return html`<figure className="fig"><${Fr}>
      <svg className="phv5-svg" viewBox="0 0 330 112" role="img" aria-label="A cylinder of length l and cross-section A with the current I along its axis">
        <path d=${`M${x0} 14v12M${x1} 14v12M${x0} 20H${x1}`} className="phv5-w" style=${{ strokeWidth: 1.3 }} /><rect x="148" y="10" width="24" height="20" className="phv5-gap" />${tx(160, 25, 'l', 'phv5-m phv5-i')}
        <path d=${`M${x0} ${72 - ry}H${x1}A${rx} ${ry} 0 0 1 ${x1} ${72 + ry}H${x0}A${rx} ${ry} 0 0 1 ${x0} ${72 - ry}Z`} fill="color-mix(in srgb, var(--fig-k) 16%, var(--paper))" stroke="var(--ink)" strokeWidth="1.6" />
        <ellipse cx=${x0} cy="72" rx=${rx} ry=${ry} fill="var(--paper)" stroke="var(--ink)" strokeWidth="1.6" />
        <ellipse cx="160" cy="72" rx=${rx} ry=${ry} fill="color-mix(in srgb, var(--fig-k) 34%, var(--paper))" stroke="var(--fig-k)" strokeWidth="1.6" strokeDasharray="4 3" />${tx(160, 77, 'A', 'phv5-m')}
        ${Arw(x1 + 24, 72, 'r')}${tx(x1 + 40, 77, 'I', 'phv5-k phv5-i')}</svg>
      <${Tabs} label="Material" items=${[['al', 'Aluminum'], ['gl', 'Glass']]} v=${m} set=${setM} />
      <${Rng} label="Length l" val=${l + ' cm = ' + num(l / 100) + ' m'} min="5" max="30" step="5" value=${l} onInput=${e => setL(+e.target.value)} />
      <${Rng} label="Area A" val=${a + ' × 10⁻⁴ m²'} min="1" max="4" step="1" value=${a} onInput=${e => setA(+e.target.value)} />
      <p className="phv5-sum">ρ = ${m === 'al' ? '2.82 × 10⁻⁸' : '3 × 10¹⁰'} Ω·m<br/>R = ρ l / A = <em>${sci(R)} Ω</em></p></${Fr}>
      <${Cap} en=${fac === 1 ? (m === 'al' ? 'Example 4.3: aluminum, 10 cm. Now press Glass, or change l and A.' : 'The same dimensions in glass: <b>18 orders of magnitude</b> greater than aluminum.') : `This piece has <b>${num(fac)} times</b> the resistance of the 10 cm example. <b>Longer</b> means more resistance, <b>thicker</b> means less.`}
        ar=${fac === 1 ? (m === 'al' ? 'مثال 4.3: ألومنيوم طوله <bdi dir="ltr">10 cm</bdi>. دلوقتي اضغط Glass، أو غيّر الـ l والـ A.' : 'نفس الأبعاد بس زجاج: أكبر من الألومنيوم بـ <b>18 orders of magnitude</b>.') : `القطعة دي مقاومتها <b><bdi dir="ltr">${num(fac)}</bdi> مرة</b> قد مقاومة المثال. <b>أطول</b> يعني مقاومة أكبر، و <b>أتخن</b> يعني أقل.`} showAr=${ar} />
      <${Reset} f=${() => { setL(10); setA(2); setM('al'); }} /></figure>`;
  }

  /* ── section 3: Ohm's law, I against ΔV ── */
  function Ohm({ ar }) {
    const [V, setV] = useState(120), [R, setR] = useState(60), I = V / R, X = v => 46 + v * 2, Y = i => 168 - i * 33, vm = Math.min(125, 4.1 * R);
    return html`<figure className="fig"><${Fr}>
      <svg className="phv5-svg" viewBox="0 0 330 200" role="img" aria-label="Straight line of current against potential difference through the origin, slope 1 over R">
        <path d="M46 176V10M40 20L46 10L52 20" className="phv5-w" /><path d="M38 168H318M308 162l10 6l-10 6" className="phv5-w" />
        ${[1, 2, 3, 4].map(v => html`<g key=${v}><path d=${`M42 ${Y(v)}h8`} className="phv5-w" />${tx(36, Y(v) + 5, v, 'phv5-e')}</g>`)}
        ${[60, 120].map(v => html`<g key=${v}><path d=${`M${X(v)} 164v8`} className="phv5-w" />${tx(X(v) - (v === 120 ? 26 : 0), 190, v, 'phv5-m')}</g>`)}
        <path d=${`M46 168L${X(vm)} ${Y(vm / R)}`} stroke="var(--fig-k)" strokeWidth="3.2" fill="none" />
        <path d=${`M${X(V)} 168V${Y(I)}H46`} fill="none" stroke="var(--pen)" strokeWidth="1.8" strokeDasharray="4 3" /><circle cx=${X(V)} cy=${Y(I)} r="5.5" fill="var(--pen)" />
        ${tx(58, 18, 'I (A)', 'phv5-i')}${tx(326, 190, 'ΔV (V)', 'phv5-i phv5-e')}${tx(196, 160, 'slope = 1/R', 'phv5-k')}</svg>
      <${Tabs} label="Resistance" items=${[30, 60, 120, 240].map(r => [r, r + ' Ω'])} v=${R} set=${setR} />
      <${Rng} label="Potential difference ΔV" val=${V + ' V'} min="0" max="120" step="10" value=${V} onInput=${e => setV(+e.target.value)} />
      <p className="phv5-sum">I = ΔV / R = ${V} / ${R} = <em>${num(I)} A</em></p></${Fr}>
      <${Cap} en=${'Ohmic material: a <b>straight line through the origin</b>, and its slope is <b>1/R</b>, not R. ' + (R === 60 && V === 120 ? 'This point is the electric iron: 2 A at 120 V, so R = 60 Ω.' : R > 60 ? 'Bigger R, flatter line.' : R < 60 ? 'Smaller R, steeper line.' : 'Twice the voltage gives twice the current.')}
        ar=${'مادة ohmic: <b>خط مستقيم بيعدّي بنقطة الأصل</b>، والميل بتاعه <bdi dir="ltr">1/R</bdi> مش R. ' + (R === 60 && V === 120 ? 'النقطة دي هي المكواة: <bdi dir="ltr">2 A</bdi> على <bdi dir="ltr">120 V</bdi>، يبقى المقاومة <bdi dir="ltr">60 Ω</bdi>.' : R > 60 ? 'المقاومة كبرت، فالخط نام أكتر.' : R < 60 ? 'المقاومة صغرت، فالخط وقف أكتر.' : 'ضعف الجهد بيدّي ضعف التيار.')} showAr=${ar} />
      <${Reset} f=${() => { setV(120); setR(60); }} /></figure>`;
  }

  /* ── section 3: the sign of ΔV depends on the way you walk ── */
  function Sign({ ar }) {
    const [w, setW] = useState('with'), a = w === 'with';
    return html`<figure className="fig"><${Fr}>
      <svg className="phv5-svg" viewBox="0 0 330 196" role="img" aria-label=${a ? 'You cross the resistor with the current, from high to low potential' : 'You cross the resistor against the current, from low to high potential'}>
        ${Wire('M165 16V180')}${Flow('M165 18V180', 2)}${Res(165, 98, true)}${Term(165, 14)}${Term(165, 182)}
        ${tx(143, 74, '+', 'phv5-r phv5-m')}${tx(143, 132, '−', 'phv5-r phv5-m')}${tx(130, 103, 'R', 'phv5-i')}
        ${Arw(186, 40, 'd')}${tx(198, 45, 'i', 'phv5-k phv5-i')}${tx(16, 32, 'high potential', 'phv5-g')}${tx(16, 178, 'low potential', 'phv5-g')}
        <path d=${a ? 'M238 58V138M229 127L238 140L247 127' : 'M238 140V60M229 71L238 58L247 71'} fill="none" stroke="var(--pen)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />${tx(254, 96, 'you', 'phv5-r')}${tx(254, 115, 'walk', 'phv5-r')}</svg>
      <${Tabs} label="Direction you walk" items=${[['with', 'With the current'], ['against', 'Against it']]} v=${w} set=${setW} />
      <p className="phv5-sum">ΔV = ${a ? '−' : '+'} i R: <em className=${a ? 'phv5-x' : ''}>${a ? 'voltage drop' : 'voltage rise'}</em></p></${Fr}>
      <${Cap} en=${a ? 'The current in a resistor goes from high to low potential. Cross it <b>with</b> the current and you go down: <b>−iR</b>.' : 'Cross the same resistor <b>against</b> the current and you climb to the higher potential: <b>+iR</b> ‡.'}
        ar=${a ? 'التيار جوه المقاومة بيمشي من الجهد العالي للواطي. عدّيها <b>مع</b> التيار تبقى نازل: <span class="ltr">ΔV = −iR</span>' : 'عدّي نفس المقاومة <b>عكس</b> التيار تبقى طالع للجهد الأعلى: <span class="ltr">ΔV = +iR ‡</span>'} showAr=${ar} />
      </figure>`;
  }

  /* ── section 6: add one more 20 Ω resistor (bank questions 58 to 60) ── */
  function AddRes({ ar }) {
    const [par, setPar] = useState(true), [n, setN] = useState(4), Req = par ? 20 / n : 20 * n, I = 20 / Req, each = par ? I / n : I;
    const ys = Array.from({ length: n }, (_, j) => 146 - j * 34), xs = Array.from({ length: n }, (_, j) => 165 + (j - (n - 1) / 2) * 62), top = ys[n - 1];
    return html`<figure className="fig"><${Fr}>
      <${Tabs} label="Connection" items=${[[false, 'Series'], [true, 'Parallel']]} v=${par} set=${setPar} />
      <svg className="phv5-svg" viewBox="0 22 330 196" role="img" aria-label=${n + ' resistors of 20 ohm in ' + (par ? 'parallel' : 'series') + ' on 20 volts'}>
        ${par ? html`<g>${Wire(`M34 192V${top}M296 192V${top}M34 192H296`)}${ys.map(y => html`<g key=${y}>${Wire(`M34 ${y}H296`)}${Flow(`M34 ${y}H296`, each)}</g>`)}${ys.slice(1).map((y, j) => html`<g key=${'b' + y}>${Flow(`M34 ${ys[j]}V${y}`, I - each * (j + 1))}${Flow(`M296 ${y}V${ys[j]}`, I - each * (j + 1))}</g>`)}${Flow(`M155 192H34V${ys[0]}`, I)}${Flow(`M296 ${ys[0]}V192H160`, I)}${ys.map(y => html`<g key=${y}>${Res(165, y)}${tx(194, y - 6, '20 Ω')}</g>`)}${Dot(34, ys[0])}${Dot(296, ys[0])}${tx(16, ys[0] + 5, 'a', 'phv5-i')}${tx(306, ys[0] + 5, 'b', 'phv5-i')}</g>`
        : html`<g>${Wire('M34 192V70H296V192Z')}${Flow('M155 192H34V70H296V192H160', I)}${xs.map(x => html`<g key=${x}>${Res(x, 70)}${tx(x, 54, '20 Ω', 'phv5-m')}</g>`)}${tx(165, 112, 'one path only', 'phv5-m phv5-g')}</g>`}
        ${Bat(155, 192, 'l')}${tx(130, 214, '+', 'phv5-r')}${tx(168, 214, '20 V')}
        ${Arw(16, 178, 'u')}${tx(6, 210, 'I', 'phv5-k phv5-i')}</svg>
      <${Rng} label="Number of 20 Ω resistors" val=${n} min="1" max="4" step="1" value=${n} onInput=${e => setN(+e.target.value)} />
      <${Table} cols="1.1fr 1fr 1fr" rows=${[['Equivalent', 'From battery', 'In each one'], [[num(Req) + ' Ω', 'phv5-k'], [num(I) + ' A', 'phv5-k'], [num(each) + ' A', 'phv5-k']]]} /></${Fr}>
      <${Cap} en=${par ? '<b>Parallel:</b> every new branch is one more way through, so R<sub>eq</sub> goes <b>down</b> and the total current goes <b>up</b>. Each resistor still has 20 V, so its own current stays 1 A.' : '<b>Series:</b> every new resistor is in the only path, so R<sub>eq</sub> goes <b>up</b> and the current goes <b>down</b>. It is the same current in all of them.'}
        ar=${par ? 'التوصيل <b>parallel</b>: كل فرع جديد طريق زيادة، فالمقاومة المكافئة <b>بتقل</b> والتيار الكلي <b>بيزيد</b>. وكل مقاومة لسه عليها <bdi dir="ltr">20 V</bdi>، فتيارها هي بيفضل <bdi dir="ltr">1 A</bdi>.' : 'التوصيل <b>series</b>: كل مقاومة جديدة في الطريق الوحيد، فالمقاومة المكافئة <b>بتزيد</b> والتيار <b>بيقل</b>. والتيار هو هو في كلهم.'} showAr=${ar} />
      <${Reset} f=${() => { setPar(true); setN(4); }} /></figure>`;
  }

  /* ── section 7: Example 4.5, reduce in steps and then find the currents ── */
  function Reduce({ ar }) {
    const steps = [
      { en: 'Example 4.5. Four resistors between a and c. Start by looking for a pair that is simply in series or in parallel.', ar: 'مثال 4.5. أربع مقاومات بين a و c. ابدأ ودوّر على اتنين واضح إنهم series أو parallel.' },
      { en: '8.0 Ω and 4.0 Ω are in <b>series</b>: 8.0 + 4.0 = <b>12.0 Ω</b>.', ar: 'المقاومتين 8 و 4 <b>series</b>: <span class="ltr">8.0 + 4.0 = 12.0 Ω</span>' },
      { en: '6.0 Ω and 3.0 Ω are in <b>parallel</b>: (6.0 × 3.0) / (6.0 + 3.0) = <b>2.0 Ω</b>.', ar: 'المقاومتين 6 و 3 <b>parallel</b>: <span class="ltr">(6.0 × 3.0) / (6.0 + 3.0) = 2.0 Ω</span>' },
      { en: 'Now 12.0 Ω and 2.0 Ω are in series: R<sub>eq</sub> = <b>14.0 Ω</b>.', ar: 'دلوقتي 12 و 2 بقوا series: <span class="ltr">12.0 + 2.0 = 14.0 Ω</span>' },
      { en: 'With 42 V between a and c: I = 42 / 14.0 = <b>3.0 A</b>. It passes through the 8.0 Ω <b>and</b> the 4.0 Ω.', ar: 'لو بين a و c فيه <bdi dir="ltr">42 V</bdi>، التيار الكلي: <span class="ltr">I = 42 / 14.0 = 3.0 A</span>وده بيعدّي في الـ 8 <b>وفي</b> الـ 4.' },
      { en: 'At b it splits. Same voltage: 6 I₁ = 3 I₂, so I₂ = 2 I₁. Then <b>I₁ = 1.0 A</b> and <b>I₂ = 2.0 A</b>.', ar: 'عند b بيتقسم. الجهد واحد على الفرعين: <span class="ltr">6 I₁ = 3 I₂ → I₂ = 2 I₁</span><span class="ltr">I₁ = 1.0 A,  I₂ = 2.0 A</span>' },
      { en: 'Check the voltages: 12.0 × 3.0 = 36 V, then 6 V on the parallel part. 36 + 6 = <b>42 V</b>.', ar: 'راجع بالجهود: <span class="ltr">12.0 × 3.0 = 36 V</span>وعلى الـ parallel فيه <bdi dir="ltr">6 V</bdi>، والمجموع <span class="ltr">36 + 6 = 42 V</span>' }
    ];
    const [i, ctl] = useSteps(steps.length, 4200), hl = (d, on) => on && html`<path d=${d} className="phv5-hl" />`, el = (x, y, a, b) => `M${x - a} ${y}a${a} ${b} 0 1 0 ${2 * a} 0a${a} ${b} 0 1 0 ${-2 * a} 0Z`;
    return html`<figure className="fig"><${Fr}>
      <svg className="phv5-svg" viewBox="0 0 330 246" role="img" aria-label="Example 4.5: 8 and 4 ohm in series with 6 and 3 ohm in parallel, reduced to 12 and 2 ohm and then to 14 ohm">
        ${hl(el(92, 58, 66, 26), i === 1)}${hl(el(223, 66, 47, 64), i === 2)}${hl(el(165, 172, 140, 27), i === 3)}
        ${Wire('M16 66H170M276 66H312M170 30H276V102H170Z')}
        ${i >= 4 && Flow('M16 66H170', 3, 14)}${i >= 4 && Flow('M276 66H312', 3, 14)}${i >= 5 && html`<g>${Flow('M170 66V30H276V66', 1, 14)}${Flow('M170 66V102H276V66', 2, 14)}</g>`}
        ${Res(62, 66)}${Res(122, 66)}${Res(223, 30)}${Res(223, 102)}${tx(62, 51, '8.0 Ω', 'phv5-m')}${tx(120, 51, '4.0 Ω', 'phv5-m')}${tx(223, 17, '6.0 Ω', 'phv5-m')}${tx(223, 126, '3.0 Ω', 'phv5-m')}
        ${Dot(16, 66)}${Dot(170, 66)}${Dot(312, 66)}${tx(11, 54, 'a', 'phv5-i')}${tx(155, 57, 'b', 'phv5-i')}${tx(308, 54, 'c', 'phv5-i')}
        ${i >= 4 && html`<g>${Arw(66, 88, 'r')}${tx(84, 93, 'I = 3.0 A', 'phv5-k')}</g>`}
        ${i >= 5 && html`<g>${Arw(182, 49, 'u')}${tx(190, 56, 'I₁ = 1.0 A', 'phv5-k')}${Arw(182, 84, 'd')}${tx(190, 86, 'I₂ = 2.0 A', 'phv5-k')}</g>`}
        <g className=${pop(i >= 1)}>${Wire('M16 172H312')}${i >= 2 ? html`<g>${Res(240, 172)}${tx(240, 157, '2.0 Ω', 'phv5-m phv5-k')}</g>` : html`<g><rect x="205" y="160" width="70" height="24" className="phv5-gap" />${tx(240, 177, '?', 'phv5-m phv5-g')}</g>`}${Res(92, 172)}${tx(92, 157, '12.0 Ω', 'phv5-m phv5-k')}${Dot(16, 172)}${Dot(170, 172)}${Dot(312, 172)}${tx(11, 160, 'a', 'phv5-i')}${tx(166, 160, 'b', 'phv5-i')}${tx(308, 160, 'c', 'phv5-i')}</g>
        ${i >= 6 && html`<g>${tx(92, 197, '36 V', 'phv5-m phv5-r')}${tx(240, 197, '6 V', 'phv5-m phv5-r')}</g>`}
        <g className=${pop(i >= 3)}>${Wire('M60 228H270')}${Res(165, 228)}${tx(165, 213, '14.0 Ω', 'phv5-m phv5-k')}${Dot(60, 228)}${Dot(270, 228)}${tx(55, 216, 'a', 'phv5-i')}${tx(266, 216, 'c', 'phv5-i')}</g></svg></${Fr}>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 7: Example 4.6, and the battery in another place ── */
  function Three({ ar }) {
    const [f, setF] = useState('a'), a = f === 'a', K = 7;
    const lab = (x, n, r) => html`<g key=${x}>${Res(x, 110, true)}${tx(x + 13, 115, r)}${Arw(x - 12, 70, 'd')}${tx(x + 7, 74, n, 'phv5-k')}</g>`;
    return html`<figure className="fig"><${Fr}>
      <${Tabs} label="Place of the battery" items=${[['a', 'Figure (a)'], ['b', 'Figure (b)']]} v=${f} set=${setF} />
      <svg className="phv5-svg" viewBox="0 0 330 214" role="img" aria-label=${'Three resistors of 3, 6 and 9 ohm in parallel on 18 volts, battery ' + (a ? 'on the left' : 'between the 6 and the 9 ohm')}>
        ${a ? html`<g>${Wire('M190 48V26H30V188H190V166M120 48H260V166H120ZM190 48V166')}
          ${Flow('M30 110V26H190V48', 11, K)}${Flow('M190 48H120V166H190', 6, K)}${Flow('M190 48V166', 3, K)}${Flow('M190 48H260V166H190', 2, K)}${Flow('M190 166V188H30V112', 11, K)}
          ${Bat(30, 110, 'u')}${tx(48, 115, '18.0 V')}${lab(120, 'I₁', '3.00 Ω')}${lab(190, 'I₂', '6.00 Ω')}${lab(260, 'I₃', '9.00 Ω')}
          ${Arw(96, 12, 'r')}${tx(114, 17, 'I', 'phv5-k phv5-i')}${Dot(190, 26)}${Dot(190, 188)}${tx(198, 23, 'a', 'phv5-i')}${tx(198, 203, 'b', 'phv5-i')}</g>`
        : html`<g>${Wire('M36 48H262V166H36ZM108 48V166M184 48V166')}
          ${Flow('M184 108V48', 11, K)}${Flow('M184 48H108', 9, K)}${Flow('M108 48H36V166H108', 6, K)}${Flow('M108 48V166', 3, K)}${Flow('M108 166H184', 9, K)}${Flow('M184 48H262V166H184', 2, K)}${Flow('M184 166V112', 11, K)}
          ${Bat(184, 110, 'u')}${tx(200, 115, '18.0 V')}${lab(36, 'I₁', '3.00 Ω')}${lab(108, 'I₂', '6.00 Ω')}${lab(262, 'I₃', '9.00 Ω')}
          ${Arw(172, 74, 'u')}${tx(192, 78, 'I', 'phv5-k phv5-i')}${Dot(184, 48)}${Dot(184, 166)}${tx(180, 36, 'a', 'phv5-i')}${tx(180, 188, 'b', 'phv5-i')}</g>`}</svg>
      <${Table} cols="1.1fr 1fr 1fr 1fr 1fr" rows=${[['', '3.00 Ω', '6.00 Ω', '9.00 Ω', 'Total'], ['I (A)', '6.00', '3.00', '2.00', ['11.0', 'phv5-k']], ['P (W)', ['108', 'phv5-x'], '54.0', '36.0', ['198', 'phv5-k']]]} />
      <p className="phv5-sum">R<sub>eq</sub> = 18.0 / 11.0 = <em>1.64 Ω</em></p></${Fr}>
      <${Cap} en=${a ? 'Example 4.6. Every resistor has 18.0 V. The <b>smallest</b> resistor takes the most current and the <b>most power</b>. Now move the battery: press Figure (b).' : 'The battery moved between the 6.00 Ω and the 9.00 Ω, and <b>nothing in the table changed</b>. It still applies 18.0 V between a and b, so the two circuits are electrically identical.'}
        ar=${a ? 'مثال 4.6. كل مقاومة عليها <bdi dir="ltr">18.0 V</bdi>. و <b>أصغر</b> مقاومة بتاخد أكبر تيار و <b>أكبر power</b>. دلوقتي انقل البطارية: اضغط على Figure (b).' : 'البطارية اتنقلت بين الـ 6 والـ 9، و <b>مفيش رقم في الجدول اتغيّر</b>. لسه بتدّي <bdi dir="ltr">18.0 V</bdi> بين a و b، فالدايرتين زي بعض كهربيًا.'} showAr=${ar} /></figure>`;
  }

  /* ── section 8: Figure 4.3, the circuit and the potential along it ── */
  function Emf({ ar }) {
    const steps = [
      { en: 'The dashed box is a <b>real battery</b>: ε with its internal resistance r. Walk from a with the current.', ar: 'المربع هو <b>البطارية الحقيقية</b>: ε ومعاها r. امشي مع التيار من a.' },
      { en: 'From the − plate to the + plate the potential <b>rises by ε</b>.', ar: 'من اللوح السالب للموجب الجهد <b>بيعلى بمقدار ε</b>.' },
      { en: 'Inside r it <b>drops by Ir</b>. At b the potential is ε − Ir: this is the <b>terminal voltage</b>.', ar: 'جوه r الجهد <b>بينزل بمقدار Ir</b>. وعند b بيبقى فاضل الـ <b>terminal voltage</b>: <span class="ltr">ΔV = ε − I r</span>' },
      { en: 'From b to c there is only wire, and wires have no resistance: the potential stays <b>flat</b> at IR.', ar: 'من b لـ c سلك بس، والسلك ملوش مقاومة: الجهد <b>ثابت</b> عند IR.' },
      { en: 'Across the load it <b>drops by IR</b> and comes back to zero at d. So ε = IR + Ir.', ar: 'على الـ load الجهد <b>بينزل بمقدار IR</b> ويرجع صفر عند d. يبقى: <span class="ltr">ε = I R + I r</span>' }
    ];
    const [i, ctl] = useSteps(steps.length, 4600);
    const P = [[64, 56], [150, 56], [258, 56], [220, 130], [110, 130]][i], G = [[80, 272], [116, 190], [190, 218], [230, 218], [300, 272]], mk = (x, y) => html`<circle cx=${x} cy=${y} r="7" fill="none" stroke="var(--pen)" strokeWidth="3" />`;
    return html`<figure className="fig"><${Fr}>
      <svg className="phv5-svg" viewBox="0 13 330 281" role="img" aria-label="Circuit of a battery with emf and internal resistance r and a load R, and the graph of the potential from a to d">
        <rect x="86" y="20" width="150" height="66" className="phv5-hl" /><rect x="86" y="20" width="150" height="66" fill="none" stroke="var(--ink)" strokeWidth="1.4" strokeDasharray="6 4" />
        ${Wire('M30 56H300V130H30Z')}${Flow('M64 130H30V56H300V130H64', 1.6)}
        <rect x="112" y="52" width="10" height="8" className="phv5-hl" /><path d="M121 43V69" stroke="var(--pen)" strokeWidth="1.8" /><path d="M113 49V63" stroke="var(--pen)" strokeWidth="4.6" />
        ${tx(100, 48, '−', 'phv5-r')}${tx(127, 48, '+', 'phv5-r')}${tx(117, 36, 'ε', 'phv5-m phv5-k')}
        <rect x="166" y="52" width="40" height="8" className="phv5-hl" /><path d="M165 56H166L169.3 49L176 63L182.7 49L189.3 63L196 49L202.7 63L206 56H207" className="phv5-z" />${tx(186, 42, 'r', 'phv5-m phv5-i')}
        ${Res(165, 130)}${tx(165, 117, 'R', 'phv5-m phv5-i')}
        ${[[64, 56, 'a', 44], [258, 56, 'b', 44], [220, 130, 'c', 150], [110, 130, 'd', 150]].map(([x, y, s, l]) => html`<g key=${s}>${Dot(x, y)}${tx(x, l, s, 'phv5-m phv5-i')}</g>`)}
        ${Arw(14, 94, 'u')}${tx(38, 99, 'I', 'phv5-k phv5-i')}${Arw(316, 94, 'd')}${tx(284, 99, 'I', 'phv5-k phv5-i')}${mk(...P)}
        <path d="M46 280V166M40 176L46 166L52 176" className="phv5-w" /><path d="M40 272H318" className="phv5-w" />${tx(54, 176, 'V', 'phv5-i')}
        <path d="M46 190H300M46 218H300M80 180V272M190 180V272M230 180V272M300 180V272" stroke="var(--graphite)" strokeWidth="1.1" strokeDasharray="4 4" fill="none" />
        ${tx(38, 195, 'ε', 'phv5-e phv5-k')}${tx(40, 223, 'IR', 'phv5-e phv5-k')}
        <path d=${'M' + G.slice(0, i + 1).map(p => p.join(' ')).join('L')} fill="none" stroke="var(--fig-k)" strokeWidth="3.6" strokeLinejoin="round" />${mk(...G[i])}
        ${i >= 2 && html`<g><path d="M262 192V216M258 197l4 -5l4 5M258 211l4 5l4 -5" stroke="var(--ink)" strokeWidth="1.5" fill="none" />${tx(270, 209, 'Ir', 'phv5-r')}</g>`}
        ${[[80, 'a'], [190, 'b'], [230, 'c'], [300, 'd']].map(([x, s]) => html`<g key=${s}>${tx(x, 290, s, 'phv5-m phv5-i')}</g>`)}</svg></${Fr}>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 12: Sheet 4, question 11 ── */
  function Q11({ ar }) {
    const steps = [
      { en: 'Question 11. The battery is in the <b>top</b> branch, with its + plate toward b. Find the current in the 20.0 Ω and the voltage between a and b.', ar: 'سؤال 11. البطارية في الفرع <b>اللي فوق</b> ولوحها الموجب ناحية b. المطلوب تيار الـ <bdi dir="ltr">20.0 Ω</bdi> والجهد بين a و b.' },
      { en: 'The outer path is one line: 5.00 and 20.0 in series = <b>25.0 Ω</b> between a and b.', ar: 'الطريق اللي بره خط واحد، والمقاومتين فيه series: <span class="ltr">5.00 + 20.0 = 25.0 Ω</span>' },
      { en: 'So three things are in parallel between a and b: 1/R<sub>p</sub> = 1/10 + 1/5 + 1/25 = 0.340, and <b>R<sub>p</sub> = 2.94 Ω</b>.', ar: 'يبقى عندنا 3 حاجات parallel بين a و b: <span class="ltr">1/Rp = 1/10 + 1/5 + 1/25 = 0.340</span><span class="ltr">Rp = 2.94 Ω</span>' },
      { en: 'The top 10.0 Ω is in series with that: I = 25.0 / (10.0 + 2.94) = <b>1.93 A</b>, leaving the + plate toward b.', ar: 'المقاومة اللي فوق series مع كل ده: <span class="ltr">I = 25.0 / (10.0 + 2.94) = 1.93 A</span>وبيخرج من الموجب ناحية b.' },
      { en: 'ΔV<sub>ab</sub> = 1.93 × 2.94 = <b>5.68 V</b>, and <b>b is higher than a</b>.', ar: 'الجهد بين النقطتين: <span class="ltr">1.93 × 2.94 = 5.68 V</span>والنقطة b <b>أعلى</b> من a.' },
      { en: 'Outer path: I = 5.68 / 25.0 = <b>0.227 A</b> in the 20.0 Ω. Check: 0.568 + 1.136 + 0.227 = 1.93 A.', ar: 'الطريق اللي بره: <span class="ltr">5.68 / 25.0 = 0.227 A</span>وللمراجعة: <span class="ltr">0.568 + 1.136 + 0.227 = 1.93 A</span>' }
    ];
    const [i, ctl] = useSteps(steps.length, 5000), K = 26, hl = d => html`<path d=${d} fill="none" stroke="var(--fig-k)" strokeWidth="13" opacity=".26" strokeLinejoin="round" />`;
    const outer = 'M222 102H290V212H34V102H90', mid = 'M222 102H90', low = 'M222 102V152H90V102';
    return html`<figure className="fig"><${Fr}>
      <svg className="phv5-svg" viewBox="0 0 330 224" role="img" aria-label="Sheet 4 question 11: three branches between a and b and an outer path through 5 and 20 ohm">
        ${(i === 1 || i === 2 || i === 5) && hl(outer)}${i === 2 && hl(mid + low)}${i === 3 && hl('M90 102V40H222V102')}
        ${Wire('M90 102V40H222V102M90 152H222M90 102V152M222 102V152M34 102H290V212H34Z')}
        ${i >= 3 && html`<g>${Flow('M90 102V40H222V102', 25 / (10 + 1 / .34), K)}${Flow(mid, .568, K)}${Flow(low, 1.136, K)}${Flow(outer, .227, K)}</g>`}
        ${Res(128, 40)}${tx(128, 25, '10.0 Ω', 'phv5-m')}${Bat(184, 40, 'r')}${tx(198, 25, '25.0 V')}
        ${Res(156, 102)}${tx(156, 87, '10.0 Ω', 'phv5-m')}${Res(156, 152)}${tx(156, 177, '5.00 Ω', 'phv5-m')}
        ${Res(34, 146, true)}${tx(48, 192, '5.00 Ω')}${Res(290, 146, true)}${tx(276, 192, '20.0 Ω', 'phv5-e')}
        ${Dot(62, 102)}${Dot(250, 102)}${tx(58, 90, 'a', 'phv5-i')}${tx(248, 90, 'b', 'phv5-i')}
        ${i >= 3 && html`<g>${Arw(106, 58, 'r')}${tx(122, 63, '1.93 A', 'phv5-k')}</g>`}
        ${i >= 4 && html`<g>${tx(38, 74, 'low', 'phv5-r')}${tx(240, 74, '+5.68 V', 'phv5-r')}</g>`}
        ${i >= 5 && html`<g>${Arw(308, 174, 'd')}${tx(256, 123, '0.227 A', 'phv5-m phv5-k')}</g>`}</svg></${Fr}>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 12: Sheet 4, question 12: which resistor reaches 25.0 W first? ── */
  function Q12({ ar }) {
    const [V, setV] = useState(45), I = V / 150, P1 = I * I * 100, P2 = P1 / 4, x = P1 > 25.0001, r2 = v => String(+v.toFixed(2)), cell = p => [r2(p), p > 25.0001 ? 'phv5-x' : 'phv5-k'];
    return html`<figure className="fig"><${Fr}>
      <svg className="phv5-svg" viewBox="0 0 330 134" role="img" aria-label="100 ohm in series with two parallel resistors of 100 ohm between terminals a and b">
        ${x && html`<ellipse cx="80" cy="64" rx="40" ry="22" fill="var(--pen)" opacity=".25" />`}
        ${Wire('M18 68H140M250 68H312M140 34H250V102H140Z')}
        ${V > 0 && html`<g>${Flow('M20 68H140', I, 90)}${Flow('M140 68V34H250V68', I / 2, 90)}${Flow('M140 68V102H250V68', I / 2, 90)}${Flow('M250 68H310', I, 90)}</g>`}
        ${Res(80, 68)}${Res(195, 34)}${Res(195, 102)}${tx(80, 53, '100 Ω', 'phv5-m')}${tx(195, 19, '100 Ω', 'phv5-m')}${tx(195, 126, '100 Ω', 'phv5-m')}${tx(80, 92, 'R₁', 'phv5-m phv5-k')}${tx(195, 56, 'R₂', 'phv5-m phv5-k')}${tx(195, 88, 'R₃', 'phv5-m phv5-k')}
        ${Term(16, 68)}${Term(314, 68)}${tx(12, 54, 'a', 'phv5-i')}${tx(310, 54, 'b', 'phv5-i')}</svg>
      <${Rng} label="Voltage between a and b" val=${V + ' V'} min="0" max="90" step="5" value=${V} onInput=${e => setV(+e.target.value)} />
      <${Table} cols="1fr 1fr 1fr 1fr" rows=${[['P₁ (W)', 'P₂ (W)', 'P₃ (W)', 'Total (W)'], [cell(P1), cell(P2), cell(P2), r2(P1 + 2 * P2)]]} />
      <p className="phv5-sum">I = ${V} / 150 = ${num(I)} A${x ? html`: <em className="phv5-x">R₁ is over 25.0 W</em>` : V === 75 ? html`: <em>the maximum</em>` : ''}</p></${Fr}>
      <${Cap} en=${V === 75 ? 'Exactly the limit: 0.5 A, R₁ takes <b>25.0 W</b>, the other two 6.25 W each, total 37.5 W. So the maximum voltage is <b>75.0 V</b>.' : 'Question 12. Raise the voltage until one resistor reaches its limit of 25.0 W. R₁ carries <b>all</b> the current, so it gets there first.'}
        ar=${V === 75 ? 'بالظبط على الحد: التيار <bdi dir="ltr">0.5 A</bdi>، و R₁ بتاخد <bdi dir="ltr">25.0 W</bdi>، والتانيين <bdi dir="ltr">6.25 W</bdi> لكل واحدة، والمجموع <bdi dir="ltr">37.5 W</bdi>. يبقى أقصى جهد <bdi dir="ltr">75.0 V</bdi>.' : 'سؤال 12. علّي الجهد لحد ما مقاومة توصل لحدها <bdi dir="ltr">25.0 W</bdi>. المقاومة R₁ بيعدّي فيها <b>كل</b> التيار، فبتوصل الأول.'} showAr=${ar} />
      <${Reset} f=${() => setV(45)} /></figure>`;
  }

  Object.assign(window.FIGS = window.FIGS || {}, { 'ph-current': Current, 'ph-direction': Direction, 'ph-charge-area': Area, 'ph-cylinder': Cylinder, 'ph-ohm': Ohm, 'ph-sign': Sign, 'ph-add-resistor': AddRes, 'ph-reduce': Reduce, 'ph-three-parallel': Three, 'ph-emf': Emf, 'ph-sheet4-q11': Q11, 'ph-sheet4-q12': Q12 });
})();

/* ── part L6 ── */
/* ── part L6 ── */
// Physics visuals, Lecture 6 (Kirchhoff's rules and RC circuits): nodes and branches, the six loops, the junction rule, the four sign conventions, Examples 5.2 to 5.5,
// charging and discharging a capacitor, and the bridge of Example 5.7. Circuits follow the figures of the book and the slides; the moving dots are positive charge
// (conventional current), they go the way the current really flows, and their speed is proportional to the current.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar } = window.FIGKIT;
  const CSS = `
.phv6-svg{ display:block; width:100%; height:auto; max-width:460px !important; margin:0 auto; }
.phv6-svg text{ fill:var(--ink); font-family:var(--body); font-size:15px; } .phv6-svg text.phv6-m{ text-anchor:middle; } .phv6-svg text.phv6-e{ text-anchor:end; }
.phv6-svg text.phv6-k{ fill:var(--fig-k); font-weight:700; } .phv6-svg text.phv6-r{ fill:var(--pen); font-weight:700; } .phv6-svg text.phv6-g{ fill:var(--graphite); } .phv6-svg text.phv6-i{ font-style:italic; }
.phv6-w{ fill:none; stroke:var(--ink); stroke-width:1.8; stroke-linejoin:round; }
.phv6-z{ fill:none; stroke:var(--pen); stroke-width:2.2; stroke-linejoin:round; }
.phv6-gap{ fill:var(--paper-2); }
.phv6-fl{ fill:none; stroke:var(--fig-k); stroke-width:6; stroke-linecap:round; stroke-dasharray:0 16; animation:phv6-run 1s linear infinite; }
@keyframes phv6-run{ from{ stroke-dashoffset:16; } to{ stroke-dashoffset:0; } }
.phv6-ar{ fill:none; stroke:var(--fig-k); stroke-width:2.6; stroke-linecap:round; stroke-linejoin:round; }
.phv6-hl{ fill:color-mix(in srgb, var(--fig-k) 20%, var(--paper-2)); }
.phv6-box{ max-width:460px; margin:0 auto; color:var(--ink); }
.phv6-sum{ margin:8px 0 0; text-align:center; font-weight:700; font-size:.94rem; line-height:1.45; color:var(--ink); } .phv6-sum em{ font-style:normal; color:var(--fig-k); } .phv6-sum em.phv6-x{ color:var(--pen); }
.phv6-rg{ display:grid; grid-template-columns:1fr auto; gap:0 10px; align-items:center; margin:8px 0 0; font-size:.88rem; line-height:1.3; color:var(--ink); }
.phv6-rg input{ grid-column:1 / -1; width:100%; margin:0; min-height:28px; accent-color:var(--fig-s); } .phv6-rg b{ white-space:nowrap; }
.phv6-tabs{ display:grid; grid-auto-flow:column; grid-auto-columns:minmax(0,1fr); gap:6px; margin:8px 0 0; }
.phv6-tabs button{ font:700 .84rem/1.2 var(--body); min-height:36px; padding:5px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.phv6-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.phv6-tb{ display:grid; border:1px solid var(--line); border-radius:8px; overflow:hidden; margin:8px 0 0; background:var(--paper); }
.phv6-tb span{ padding:4px 6px; font-size:.86rem; line-height:1.35; text-align:center; border-top:1px solid var(--line); color:var(--ink); } .phv6-tb span.phv6-h{ border-top:0; font-weight:700; background:var(--paper-2); } .phv6-tb span.phv6-x{ color:var(--pen); font-weight:700; } .phv6-tb span.phv6-k{ color:var(--fig-k); font-weight:700; }
@media (prefers-reduced-motion: reduce){ .phv6-fl{ animation:none; } }
`;
  if (!document.getElementById('phv6-css')) { const s = document.createElement('style'); s.id = 'phv6-css'; s.textContent = CSS; document.head.appendChild(s); }

  /* ── circuit symbols ── */
  // a resistor centred on (x, y); v = vertical
  const Res = (x, y, v) => html`<g transform=${`translate(${x} ${y})${v ? ' rotate(90)' : ''}`}><rect x="-20" y="-4" width="40" height="8" className="phv6-gap" /><path d="M-21 0H-20L-16.7 -7L-10 7L-3.3 -7L3.3 7L10 -7L16.7 7L20 0H21" className="phv6-z" /></g>`;
  // a battery centred on (x, y): the long thin plate is +. plus = the way the + plate faces: r, d, l, u
  const Bat = (x, y, plus) => html`<g transform=${`translate(${x} ${y}) rotate(${{ r: 0, d: 90, l: 180, u: 270 }[plus]})`}><rect x="-4" y="-4" width="8" height="8" className="phv6-gap" /><path d="M4 -13V13" stroke="var(--pen)" strokeWidth="1.8" /><path d="M-4 -7V7" stroke="var(--pen)" strokeWidth="4.6" /></g>`;
  const Dot = (x, y) => html`<circle cx=${x} cy=${y} r="3.6" fill="var(--ink)" />`;
  // a current arrow centred on (x, y), pointing r, d, l or u
  const Arw = (x, y, dir) => html`<path d="M-11 0H11M5 -5L11 0L5 5" className="phv6-ar" transform=${`translate(${x} ${y}) rotate(${{ r: 0, d: 90, l: 180, u: 270 }[dir]})`} />`;
  const tx = (x, y, s, c) => html`<text x=${x} y=${y} className=${c || ''}>${s}</text>`;
  // moving charge along a path, in the direction the path is drawn; k = px per second for one ampere
  const Flow = (d, amps, k = 20) => html`<path d=${d} className="phv6-fl" style=${{ animationDuration: (16 / (k * amps)).toFixed(2) + 's' }} />`;
  const Wire = d => html`<path d=${d} className="phv6-w" />`;
  const Rng = ({ label, val, ...p }) => html`<label className="phv6-rg"><span>${label}</span><b>${val}</b><input type="range" onChange=${() => {}} aria-label=${label} ...${p} /></label>`;
  const Tabs = ({ items, v, set, label }) => html`<div className="phv6-tabs" role="group" aria-label=${label}>${items.map(([k, t]) => html`<button key=${k} aria-pressed=${String(v === k)} onClick=${() => set(k)}>${t}</button>`)}</div>`;
  const Table = ({ cols, rows }) => html`<div className="phv6-tb" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => { const [t, k] = [].concat(c); return html`<span key=${i + '-' + j} className=${i === 0 ? 'phv6-h' : k || ''}>${t}</span>`; }))}</div>`;
  const Fr = ({ children }) => html`<div className="fig-stage"><div className="phv6-box" dir="ltr">${children}</div></div>`;
  const num = x => String(+x.toFixed(3));
  // a capacitor centred on (x, y) in a horizontal wire
  const Cpc = (x, y) => html`<g transform=${`translate(${x} ${y})`}><rect x="-5" y="-4" width="10" height="8" className="phv6-gap" /><path d="M-5 -13V13M5 -13V13" stroke="var(--fig-k)" strokeWidth="2.6" /></g>`;
  // round sources in a vertical wire: a voltage source (+ up) and a current source (arrow up)
  const Vs = (x, y) => html`<g transform=${`translate(${x} ${y})`}><circle r="15" fill="var(--paper)" stroke="var(--pen)" strokeWidth="1.8" /><path d="M-4 -6H4M0 -10V-2M-4 7H4" stroke="var(--pen)" strokeWidth="1.8" /></g>`;
  const Is = (x, y) => html`<g transform=${`translate(${x} ${y})`}><circle r="15" fill="var(--paper)" stroke="var(--pen)" strokeWidth="1.8" /><path d="M0 9V-9M-5 -3L0 -9L5 -3" fill="none" stroke="var(--pen)" strokeWidth="2" /></g>`;
  // the way you walk round a loop: cw = clockwise
  const Lp = (x, y, cw, s) => html`<g><path d="M-11.5 -9.6A15 15 0 1 1 -14.1 5.1M-15.5 13L-14.1 5.1L-8 10.2" transform=${`translate(${x} ${y})${cw ? '' : ' scale(-1 1)'}`} fill="none" stroke="var(--pen)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />${s && tx(x, y + 5, s, 'phv6-m phv6-r')}</g>`;
  // a current with a sign: negative runs against the direction the path is drawn, zero does not move
  const Fs = (d, a, k = 20) => Math.abs(a) < 0.005 ? null : html`<path d=${d} className="phv6-fl" style=${{ animationDuration: Math.min(12, 16 / (k * Math.abs(a))).toFixed(2) + 's', animationDirection: a < 0 ? 'reverse' : 'normal' }} />`;
  const Band = d => html`<path d=${d} fill="none" stroke="var(--fig-k)" strokeWidth="13" opacity=".28" strokeLinecap="round" strokeLinejoin="round" />`;
  const n2 = x => String(+x.toFixed(2)).replace('-', '−');
  const L = s => `<bdi dir="ltr">${s}</bdi>`, LL = s => `<span class="ltr">${s}</span>`;

  /* ── section 0: nodes (8 dots, 3 nodes) and branches ── */
  function Nodes({ ar }) {
    const steps = [
      { en: 'The drawing marks <b>8 dots</b>: 4 on the top wire and 4 on the bottom wire. Are they 8 nodes?', ar: 'الرسمة معلّمة <b>8 نقط</b>: أربعة فوق وأربعة تحت. يعني 8 nodes؟' },
      { en: 'No element between the three top dots to the right of R₁, only wire. They are <b>one node</b>.', ar: 'التلات نقط اللي فوق بعد R₁ مفيش بينهم أي عنصر، سلك بس. يبقوا <b>node واحدة</b>.' },
      { en: 'The same for the four bottom dots: <b>one node</b>.', ar: 'والأربع نقط اللي تحت نفس الحكاية: <b>node واحدة</b>.' },
      { en: 'With the dot between V and R₁, the circuit really has <b>3 nodes</b>.', ar: 'ومعاهم النقطة اللي بين V و R₁، يبقى الدايرة فيها فعلًا <b>3 nodes</b>.' },
      { en: 'Now branches. One element = one branch: 10 V, 5 Ω, 2 Ω, 3 Ω, 2 A. <b>Five branches</b>.', ar: 'دلوقتي الـ branches. كل عنصر branch: مصدر الجهد، والتلات مقاومات، ومصدر التيار. المجموع <b>5</b>.' },
      { en: 'The plain wire between two nodes (a <b>short circuit</b>) is <b>not</b> a branch.', ar: 'السلك الفاضي بين نقطتين (<b>short circuit</b>) <b>مش</b> branch.' }
    ];
    const [i, ctl] = useSteps(steps.length, 4200), X = [34, 126, 212, 296], b = i >= 4, tag = (x, y, n) => html`<g><circle cx=${x} cy=${y} r="11" fill="var(--fig-s)" /><text x=${x} y=${y + 5} className="phv6-m" style=${{ fill: '#fff', fontWeight: 700 }}>${n}</text></g>`;
    return html`<figure className="fig"><${Fr}>
      <svg className="phv6-svg" viewBox="0 0 330 200" role="img" aria-label="A voltage source and R1 on the left, then R2, R3 and a current source between the top wire and the bottom wire">
        ${(i === 1 || i === 3) && Band('M126 46H296')}${(i === 2 || i === 3) && Band('M34 160H296')}${i === 3 && Band('M34 46H34.1')}${i === 5 && Band('M132 46H206')}
        ${Wire('M34 46H296V160H34ZM126 46V160M212 46V160')}${Vs(34, 103)}${Res(80, 46)}${Res(126, 103, true)}${Res(212, 103, true)}${Is(296, 103)}
        ${b ? html`<g>${tx(80, 32, '5 Ω', 'phv6-m')}${tx(54, 90, '10 V')}${tx(140, 90, '2 Ω')}${tx(226, 90, '3 Ω')}${tx(274, 142, '2 A', 'phv6-e')}</g>`
          : html`<g>${tx(80, 32, 'R₁', 'phv6-m')}${tx(56, 108, 'V', 'phv6-i')}${tx(140, 108, 'R₂')}${tx(226, 108, 'R₃')}${tx(274, 108, 'I', 'phv6-e phv6-i')}</g>`}
        ${i < 4 && X.map(x => html`<g key=${x}>${Dot(x, 46)}${Dot(x, 160)}</g>`)}
        ${i === 3 && html`<g>${tag(34, 22, 1)}${tag(212, 22, 2)}${tag(170, 184, 3)}</g>`}
        ${i === 4 && html`<g>${tag(62, 118, 1)}${tag(112, 24, 2)}${tag(152, 118, 3)}${tag(238, 118, 4)}${tag(262, 118, 5)}</g>`}
        ${i === 5 && tx(170, 28, 'not a branch', 'phv6-m phv6-r')}</svg></${Fr}>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 1: the six closed paths, three of them independent ── */
  function Loops({ ar }) {
    const [k, setK] = useState(0), X = [34, 126, 212, 296];
    const T = [
      [0, 1, 1, 'Listed loop 1: path <b>abca</b>, the 10 V source, the 5 Ω and the 2 Ω.', 'الـ loop الأولى في القايمة: المسار <b>abca</b>، فيه مصدر الـ 10 فولت والـ 5 أوم والـ 2 أوم.'],
      [2, 3, 1, 'Listed loop 2: path <b>bcb</b>, the 3 Ω and the current source.', 'الـ loop التانية في القايمة: المسار <b>bcb</b>، فيه الـ 3 أوم ومصدر التيار.'],
      [1, 2, 1, 'Listed loop 3: the 2 Ω and the 3 Ω in parallel.', 'الـ loop التالتة في القايمة: الـ 2 أوم والـ 3 أوم اللي parallel.'],
      [0, 2, 0, 'Closed, but nothing new: every branch here is already in the three listed loops.', 'مسار مقفول بس مفيهوش جديد: كل فروعه موجودة في التلاتة اللي في القايمة.'],
      [1, 3, 0, 'Closed, but nothing new: the 2 Ω and the 2 A source are already in the listed loops.', 'مسار مقفول بس مفيهوش جديد: الـ 2 أوم ومصدر التيار موجودين في القايمة.'],
      [0, 3, 0, 'The outside path. Also closed, also nothing new.', 'المسار اللي بره خالص. برضه مقفول، وبرضه مفيهوش جديد.']
    ], [p, q, ind, en, arr] = T[k];
    return html`<figure className="fig"><${Fr}>
      <${Tabs} label="Closed path" items=${T.map((_, j) => [j, String(j + 1)])} v=${k} set=${setK} />
      <svg className="phv6-svg" viewBox="0 0 330 190" role="img" aria-label=${'Closed path number ' + (k + 1) + ' of six in the circuit'}>
        ${Band(`M${X[p]} 46H${X[q]}V156H${X[p]}Z`)}
        ${Wire('M34 46H296V156H34ZM126 46V156M212 46V156')}${Vs(34, 101)}${Res(80, 46)}${Res(126, 101, true)}${Res(212, 101, true)}${Is(296, 101)}
        ${tx(80, 32, '5 Ω', 'phv6-m')}${tx(54, 90, '10 V')}${tx(140, 90, '2 Ω')}${tx(226, 90, '3 Ω')}${tx(274, 138, '2 A', 'phv6-e')}
        ${Dot(34, 46)}${Dot(168, 46)}${Dot(168, 156)}${tx(28, 34, 'a', 'phv6-i')}${tx(164, 34, 'b', 'phv6-i')}${tx(164, 178, 'c', 'phv6-i')}</svg>
      <p className="phv6-sum">${ind ? html`<em>One of the 3 independent loops</em>` : 'A loop, but not a new one'}</p></${Fr}>
      <${Cap} en=${en + ' Check ‡: branches = independent loops + nodes − 1, so 5 = 3 + 3 − 1.'} ar=${arr + ' للمراجعة ‡: ' + LL('branches = loops + nodes − 1') + LL('5 = 3 + 3 − 1')} showAr=${ar} /></figure>`;
  }

  /* ── section 2: the junction rule (Figure 5.1, and all three arrows leaving) ── */
  function Junction({ ar }) {
    const [m, setM] = useState('in'), [a, setA] = useState(5), [b, setB] = useState(2), out = m === 'out', c = out ? -(a + b) : a - b;
    const P1 = 'M165 82H20', P2 = 'M165 82L208 34H312', P3 = 'M165 82L208 130H312', neg = c < 0;
    return html`<figure className="fig"><${Fr}>
      <${Tabs} label="Arrows" items=${[['in', 'One in, two out'], ['out', 'All three leave']]} v=${m} set=${setM} />
      <svg className="phv6-svg" viewBox="0 0 330 160" role="img" aria-label=${out ? 'Three arrows all pointing away from a junction' : 'I1 enters a junction and splits into I2 and I3'}>
        ${Wire(P1 + P2 + P3)}${Fs(P1, out ? a : -a, 14)}${Fs(P2, b, 14)}${Fs(P3, c, 14)}<circle cx="165" cy="82" r="6" fill="var(--ink)" />
        ${Arw(80, 60, out ? 'l' : 'r')}${tx(80, 46, 'I₁ = ' + a + ' A', 'phv6-m phv6-k')}
        ${Arw(262, 54, 'r')}${tx(258, 22, 'I₂ = ' + b + ' A', 'phv6-m phv6-k')}
        ${Arw(262, 110, 'r')}${tx(258, 153, 'I₃ = ' + n2(c) + ' A', 'phv6-m ' + (neg ? 'phv6-r' : 'phv6-k'))}</svg>
      <${Rng} label="I₁" val=${a + ' A'} min="1" max="6" step="1" value=${a} onInput=${e => setA(+e.target.value)} />
      <${Rng} label="I₂" val=${b + ' A'} min="1" max="6" step="1" value=${b} onInput=${e => setB(+e.target.value)} />
      <p className="phv6-sum">${out ? html`I₁ + I₂ + I₃ = ${a} + ${b} − ${a + b} = <em>0</em>` : html`I₁ = I₂ + I₃: ${a} = ${b} ${neg ? '− ' + -c : '+ ' + c}`}</p></${Fr}>
      <${Cap} en=${out ? 'Nothing enters, so the sum is <b>zero</b> and I₃ comes out <b>negative</b>: look at the dots, that current really flows <b>in</b>.' : neg ? 'I₂ is bigger than I₁, so I₃ is <b>negative</b>: it really flows <b>into</b> the junction, against its arrow.' : 'What enters must leave, because charge cannot build up at a point. Now make I₂ bigger than I₁.'}
        ar=${out ? 'مفيش حاجة داخلة، فالمجموع <b>صفر</b> و I₃ بيطلع <b>سالب</b>: بص على النقط، التيار ده في الحقيقة <b>داخل</b>.' : neg ? 'التيار I₂ أكبر من I₁، فـ I₃ طلع <b>سالب</b>: يعني في الحقيقة <b>داخل</b> النقطة، عكس السهم.' : 'اللي يدخل لازم يخرج، لأن الشحنة مش بتتجمع عند نقطة. دلوقتي خلّي I₂ أكبر من I₁.'} showAr=${ar} /></figure>`;
  }

  /* ── section 3: the four sign conventions (figures a to d) ── */
  function Signs({ ar }) {
    const [k, setK] = useState(0), up = k === 1 || k === 2, res = k < 2, y0 = up ? 162 : 122, y1 = up ? 122 : 162;
    const T = [
      ['−IR', 'Resistor, <b>with</b> the current: charges go from the high end to the low end, and you go down with them.', 'مقاومة و <b>مع</b> التيار: الشحنات ماشية من الجهد العالي للواطي، وإنت نازل معاها.'],
      ['+IR', 'Resistor, <b>against</b> the current: now you climb.', 'مقاومة و <b>عكس</b> التيار: المرة دي إنت طالع.'],
      ['+ε', 'Battery <b>from − to +</b>: the potential rises. The current does not matter, look only at the plates.', 'بطارية <b>من السالب للموجب</b>: الجهد بيعلى. ومتبصش على التيار، بص على اللوحين بس.'],
      ['−ε', 'Battery <b>from + to −</b>: the potential drops. The long thin plate is +.', 'بطارية <b>من الموجب للسالب</b>: الجهد بينزل. اللوح الطويل الرفيع هو الموجب.']
    ][k];
    return html`<figure className="fig"><${Fr}>
      <${Tabs} label="Case" items=${[[0, '(a)'], [1, '(b)'], [2, '(c)'], [3, '(d)']]} v=${k} set=${setK} />
      <svg className="phv6-svg" viewBox="0 0 330 196" role="img" aria-label=${'Going from a to b the potential changes by ' + T[0]}>
        ${Wire('M34 56H296')}${Dot(34, 56)}${Dot(296, 56)}${tx(28, 42, 'a', 'phv6-i')}${tx(292, 42, 'b', 'phv6-i')}
        ${res ? html`<g>${Res(165, 56)}${Arw(165, 28, k ? 'l' : 'r')}${tx(185, 33, 'I', 'phv6-k phv6-i')}</g>` : html`<g>${Bat(165, 56, k === 2 ? 'r' : 'l')}${tx(148, 38, k === 2 ? '−' : '+', 'phv6-m phv6-r')}${tx(182, 38, k === 2 ? '+' : '−', 'phv6-m phv6-r')}${tx(165, 24, 'ε', 'phv6-m phv6-i')}</g>`}
        <path d="M60 82H118M108 75L120 82L108 89" fill="none" stroke="var(--pen)" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />${tx(130, 88, 'you walk this way', 'phv6-r')}
        <path d="M20 184V108M14 118L20 108L26 118M14 178H312" className="phv6-w" />${tx(32, 114, 'V', 'phv6-i')}
        <path d=${`M34 ${y0}H144L186 ${y1}H296`} fill="none" stroke="var(--fig-k)" strokeWidth="3.6" strokeLinejoin="round" />
        ${tx(up ? 100 : 240, 148, up ? 'low' : 'high → low', 'phv6-m phv6-g')}${up && tx(240, 112, 'high', 'phv6-m phv6-g')}</svg>
      <p className="phv6-sum">ΔV = <em className=${up ? '' : 'phv6-x'}>${T[0]}</em></p></${Fr}>
      <${Cap} en=${T[1]} ar=${T[2]} showAr=${ar} /></figure>`;
  }

  /* ── section 4, Example 5.2: walk round one loop ── */
  function Ex52({ ar }) {
    const steps = [
      { en: 'Example 5.2. One loop, no junctions, so <b>one current</b>. Guess it clockwise and walk clockwise from a.', ar: 'مثال 5.2. مفيش ولا junction، يبقى <b>تيار واحد</b>. افترضه مع عقارب الساعة، وامشي زيه من a.' },
      { en: 'Cross the 6.0 V from − to +: write <b>+6.0</b>.', ar: 'عدّينا الـ 6 فولت من السالب للموجب: اكتب ' + L('<b>+6.0</b>') + '.' },
      { en: 'Cross the 8.0 Ω with the current: write <b>−8.0 I</b>.', ar: 'عدّينا الـ 8 أوم مع التيار: اكتب ' + L('<b>−8.0 I</b>') + '.' },
      { en: 'Cross the 12 V from + to −: write <b>−12</b>.', ar: 'عدّينا الـ 12 فولت من الموجب للسالب: اكتب ' + L('<b>−12</b>') + '.' },
      { en: 'Cross the 10 Ω with the current, and you are back at a: the sum is <b>zero</b>.', ar: 'عدّينا الـ 10 أوم مع التيار ورجعنا للنقطة a: المجموع <b>صفر</b>.' },
      { en: 'I = −6/18 = <b>−0.33 A</b>. Negative: the real current goes <b>anticlockwise</b>. The 12 V battery wins.', ar: 'الناتج ' + L('I = −6/18 = −0.33 A') + '. سالب، يعني الحقيقي <b>عكس عقارب الساعة</b>. بطارية الـ 12 هي اللي كسبت.' },
      { en: 'The potential along the walk: +6, +2.67, −12, +3.33. You end <b>exactly where you started</b>.', ar: 'الجهد وإنت ماشي: ' + LL('+6, +2.67, −12, +3.33') + 'وبترجع <b>لنفس الجهد اللي بدأت منه</b>.' }
    ];
    const [i, ctl] = useSteps(steps.length, 4200), Y = v => 198 - 5 * v, G = [[40, 0], [70, 0], [100, 6], [130, 6], [160, 8.667], [185, 8.667], [215, -3.333], [245, -3.333], [275, 0], [300, 0]];
    const walk = ['', 'M44 36H286', 'M290 40V116', 'M286 120H44', 'M40 116V44'][i] || '', term = ['+6.0', '− 8.0 I', '− 12', '− 10 I'];
    return html`<figure className="fig"><${Fr}>
      <svg className="phv6-svg" viewBox="0 0 330 232" role="img" aria-label="Rectangle a b c d: 6 volt on top, 8 ohm on the right, 12 volt at the bottom, 10 ohm on the left">
        ${walk && Band(walk)}${Wire('M40 36H290V120H40Z')}${i >= 5 && Fs('M40 36H290V120H40Z', -1 / 3, 70)}
        ${Bat(165, 36, 'r')}${tx(148, 26, '−', 'phv6-m phv6-r')}${tx(182, 26, '+', 'phv6-m phv6-r')}${tx(196, 24, '6.0 V')}
        ${Bat(165, 120, 'r')}${tx(148, 142, '−', 'phv6-m phv6-r')}${tx(182, 142, '+', 'phv6-m phv6-r')}${tx(196, 143, '12 V')}
        ${Res(290, 78, true)}${tx(274, 83, '8.0 Ω', 'phv6-e')}${Res(40, 78, true)}${tx(56, 83, '10 Ω')}
        ${[[40, 36, 'a', 26, 28], [290, 36, 'b', 298, 28], [290, 120, 'c', 298, 136], [40, 120, 'd', 26, 136]].map(([x, y, s, u, v]) => html`<g key=${s}>${Dot(x, y)}${tx(u, v, s, 'phv6-i')}</g>`)}
        ${i < 5 ? html`<g>${Arw(92, 54, 'r')}${tx(110, 59, 'I ?', 'phv6-k')}</g>` : html`<g>${Arw(92, 54, 'l')}${tx(110, 59, '0.33 A', 'phv6-k')}</g>`}
        ${i < 6 ? html`<g>${term.map((s, j) => i > j && html`<g key=${j}>${tx([42, 92, 158, 208][j], 190, s, i === j + 1 ? 'phv6-k' : '')}</g>`)}${i >= 4 && tx(262, 190, '= 0')}${i === 5 && tx(165, 218, 'I = −0.33 A', 'phv6-m phv6-r')}</g>`
          : html`<g><path d="M40 226V148M34 158L40 148L46 158" className="phv6-w" /><path d="M34 198H312" className="phv6-w" />${tx(22, 158, 'V', 'phv6-i')}
            <path d=${'M' + G.map(([x, v]) => x + ' ' + Y(v).toFixed(1)).join('L')} fill="none" stroke="var(--fig-k)" strokeWidth="3.4" strokeLinejoin="round" />
            ${tx(48, 182, '+6')}${tx(136, 187, '+2.67')}${tx(208, 178, '−12', 'phv6-r')}${tx(266, 224, '+3.33')}</g>`}</svg></${Fr}>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 5, Example 5.3: two batteries on one resistor, with the right battery adjustable ── */
  function Ex53({ ar }) {
    const [E, setE] = useState(6), V = (6 + E / 2) / 1.25, I1 = (12 - V) / 2, I2 = (E - V) / 2, I3 = V / 4, z = Math.abs(I2) < 1e-9, cl = x => [n2(x), x < -1e-9 ? 'phv6-x' : 'phv6-k'];
    return html`<figure className="fig"><${Fr}>
      <svg className="phv6-svg" viewBox="0 0 330 196" role="img" aria-label="12 volt and 2 ohm on the left, a second battery and 2 ohm on the right, both feeding 4 ohm in the middle">
        ${Wire('M36 40H294V172H36ZM165 40V172')}${Fs('M165 172H36V40H165', I1)}${Fs('M165 172H294V40H165', I2)}${Fs('M165 40V172', I3)}
        ${Bat(36, 110, 'u')}${tx(54, 115, '12 V')}${Bat(294, 110, 'u')}${tx(276, 115, E + ' V', 'phv6-e')}${tx(18, 98, '+', 'phv6-r')}${tx(306, 98, '+', 'phv6-r')}
        ${Res(82, 40)}${tx(82, 25, '2 Ω', 'phv6-m')}${Res(248, 40)}${tx(248, 25, '2 Ω', 'phv6-m')}${Res(165, 122, true)}${tx(179, 142, '4 Ω')}
        ${Dot(165, 40)}${Dot(165, 172)}${tx(165, 28, '(1)', 'phv6-m')}${tx(165, 192, '(2)', 'phv6-m')}
        ${Arw(130, 58, 'r')}${tx(104, 63, 'I₁', 'phv6-k')}${Arw(200, 58, 'l')}${tx(216, 63, 'I₂', 'phv6-k')}${Arw(150, 86, 'd')}${tx(128, 91, 'I₃', 'phv6-k')}</svg>
      <${Rng} label="Right battery" val=${E + ' V'} min="2" max="12" step="1" value=${E} onInput=${e => setE(+e.target.value)} />
      <${Table} cols="1fr 1fr 1fr" rows=${[['I₁ (A)', 'I₂ (A)', 'I₃ (A)'], [cl(I1), cl(I2), cl(I3)]]} /></${Fr}>
      <${Cap} en=${E === 6 ? 'Example 5.3: 2.4, <b>−0.6</b> and 1.8 A. I₂ is negative: the 12 V battery is <b>charging</b> the 6 V one ‡. Now make the right battery stronger.' : z ? 'At 8 V the right battery exactly balances node 1: <b>no current</b> in its branch.' : I2 < 0 ? 'Still too weak: I₂ is negative, so current is pushed <b>into</b> its + plate.' : 'Above 8 V, I₂ turns positive: <b>both</b> batteries feed the 4 Ω.'}
        ar=${E === 6 ? 'مثال 5.3: التيارات ' + LL('2.4, −0.6, 1.8 A') + 'والسالب معناه إن بطارية الـ 12 <b>بتشحن</b> الـ 6 ‡. دلوقتي قوّي البطارية اليمين.' : z ? 'عند 8 فولت البطارية اليمين متعادلة بالظبط مع النقطة 1: <b>مفيش تيار</b> في فرعها.' : I2 < 0 ? 'لسه ضعيفة: I₂ سالب، يعني التيار داخل <b>غصب عنها</b> من الموجب.' : 'فوق 8 فولت I₂ بقى موجب: <b>الاتنين</b> بيغذّوا الـ 4 أوم.'} showAr=${ar} /></figure>`;
  }

  /* ── section 6, Example 5.4 ── */
  function Ex54({ ar }) {
    const steps = [
      { en: 'Example 5.4. Junction c: I₁ and I₂ come in, I₃ goes out. <b>(1)</b> I₁ + I₂ = I₃', ar: 'مثال 5.4. عند c داخل I₁ و I₂ وخارج I₃: ' + LL('(1)  I₁ + I₂ = I₃') },
      { en: 'Loop abcda: 10 V from − to +, then both resistors with the current. <b>(2)</b> 10 − 6I₁ − 2I₃ = 0', ar: 'لفّة abcda: الـ 10 من السالب للموجب، والمقاومتين مع التيار: ' + LL('(2)  10 − 6I₁ − 2I₃ = 0') },
      { en: 'Loop efcbe: 14 V from + to −, the 6 Ω <b>against</b> I₁, 10 V from + to −, the 4 Ω with I₂. <b>(3)</b> −14 + 6I₁ − 10 − 4I₂ = 0', ar: 'لفّة efcbe: البطاريتين من الموجب للسالب، والـ 6 أوم <b>عكس</b> I₁: ' + LL('(3)  −14 + 6I₁ − 10 − 4I₂ = 0') },
      { en: 'Put (1) in (2), halve (3), subtract: 22 − 11I₁ = 0, so <b>I₁ = 2 A</b>. Then <b>I₂ = −3 A</b> and <b>I₃ = −1 A</b>.', ar: 'عوّض (1) في (2)، ونصّص (3)، واطرح: ' + LL('22 − 11I₁ = 0') + LL('I₁ = 2, I₂ = −3, I₃ = −1 A') },
      { en: 'The real directions: I₂ goes <b>up</b> with 3 A and I₃ goes <b>up</b> with 1 A. At c: 2 + 1 = 3.', ar: 'الاتجاهات الحقيقية: I₂ <b>طالع</b> بـ 3 أمبير و I₃ <b>طالع</b> بـ 1 أمبير. وعند c: ' + LL('2 + 1 = 3') }
    ];
    const [i, ctl] = useSteps(steps.length, 5200), r = i === 4;
    return html`<figure className="fig"><${Fr}>
      <svg className="phv6-svg" viewBox="0 0 330 216" role="img" aria-label="Three horizontal branches: 14 volt on top with 4 ohm on the left side, 10 volt and 6 ohm in the middle, 2 ohm at the bottom">
        ${i === 1 && html`<rect x="52" y="112" width="232" height="76" className="phv6-hl" />`}${i === 2 && html`<rect x="52" y="38" width="232" height="72" className="phv6-hl" />`}
        ${Wire('M50 36H286V190H50ZM50 112H286')}
        ${r && html`<g>${Fs('M50 112H286', 2, 14)}${Fs('M50 112V36H286V112', -3, 14)}${Fs('M286 112V190H50V112', -1, 14)}</g>`}
        ${Bat(168, 36, 'l')}${tx(152, 22, '+', 'phv6-m phv6-r')}${tx(184, 22, '−', 'phv6-m phv6-r')}${tx(196, 24, '14.0 V')}
        ${Res(50, 74, true)}${tx(64, 79, '4.0 Ω')}${Bat(98, 112, 'r')}${tx(98, 140, '10.0 V', 'phv6-m')}${tx(82, 102, '−', 'phv6-m phv6-r')}${tx(114, 102, '+', 'phv6-m phv6-r')}
        ${Res(172, 112)}${tx(172, 135, '6.0 Ω', 'phv6-m')}${Res(168, 190)}${tx(168, 211, '2.0 Ω', 'phv6-m')}
        ${[[50, 36, 'e', 30, 40], [286, 36, 'f', 294, 32], [50, 112, 'b', 30, 117], [286, 112, 'c', 294, 117], [50, 190, 'a', 30, 195], [286, 190, 'd', 294, 200]].map(([x, y, s, u, v]) => html`<g key=${s}>${Dot(x, y)}${tx(u, v, s, 'phv6-i')}</g>`)}
        ${Arw(230, 98, 'r')}${tx(230, 86, r ? '2 A' : 'I₁', 'phv6-m phv6-k')}${Arw(302, 74, r ? 'u' : 'd')}${tx(280, 66, r ? '3 A' : 'I₂', 'phv6-e phv6-k')}${Arw(302, 152, r ? 'u' : 'd')}${tx(280, 162, r ? '1 A' : 'I₃', 'phv6-e phv6-k')}
        ${i === 1 && Lp(116, 164, true)}${i === 2 && Lp(140, 72, true)}</svg></${Fr}>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 7, Example 5.5: the multiloop circuit with a capacitor ── */
  function Ex55({ ar }) {
    const steps = [
      { en: 'Example 5.5. Steady state: the capacitor is full, so <b>I = 0</b> in the whole bottom branch. Leave it for later.', ar: 'مثال 5.5. الحالة steady: المكثف مليان، يبقى <b>التيار صفر</b> في الفرع اللي تحت كله. سيبه للآخر.' },
      { en: 'Junction c: I₁ and I₂ come in, I₃ goes out. <b>(1)</b> I₁ + I₂ = I₃', ar: 'النقطة c: داخل I₁ و I₂ وخارج I₃: ' + LL('(1)  I₁ + I₂ = I₃') },
      { en: 'Loop defcd, clockwise: <b>(2)</b> 4 − 3I₂ − 5I₃ = 0', ar: 'لفّة defcd مع عقارب الساعة: ' + LL('(2)  4 − 3I₂ − 5I₃ = 0') },
      { en: 'Loop cfgbc, clockwise. The 3 Ω is crossed <b>against</b> I₂: <b>(3)</b> 3I₂ − 5I₁ + 8 = 0', ar: 'لفّة cfgbc مع عقارب الساعة. الـ 3 أوم عدّيناها <b>عكس</b> I₂: ' + LL('(3)  3I₂ − 5I₁ + 8 = 0') },
      { en: 'I₂ = −4/11 = <b>−0.364 A</b>, I₁ = <b>1.38 A</b>, I₃ = <b>1.02 A</b>. In the 3 Ω the real current goes from c to f.', ar: 'الحل: ' + LL('I₂ = −4/11 = −0.364 A') + LL('I₁ = 1.38 A,  I₃ = 1.02 A') + 'في الـ 3 أوم التيار الحقيقي من c لـ f.' },
      { en: 'Now loop bghab: −8 + ΔV<sub>cap</sub> − 3 = 0, so ΔV<sub>cap</sub> = <b>11 V</b> and Q = 6 × 11 = <b>66 µC</b>.', ar: 'دلوقتي لفّة bghab: ' + LL('−8 + ΔV − 3 = 0 → ΔV = 11 V') + LL('Q = 6 × 11 = 66 µC') }
    ];
    const [i, ctl] = useSteps(steps.length, 5000), y = [34, 92, 150, 208], f = i >= 4, lab = [[50, 34, 'd', 30, 39], [286, 34, 'e', 296, 39], [50, 92, 'c', 30, 97], [286, 92, 'f', 296, 97], [50, 150, 'b', 30, 155], [286, 150, 'g', 296, 155], [50, 208, 'a', 30, 213], [286, 208, 'h', 296, 213]];
    const box = { 2: 0, 3: 1, 5: 2 }[i];
    return html`<figure className="fig"><${Fr}>
      <svg className="phv6-svg" viewBox="0 6 330 234" role="img" aria-label="Four horizontal branches: 4 volt, 3 ohm, 8 volt, and 3 volt in series with a 6 microfarad capacitor">
        ${box != null && html`<rect x="52" y=${y[box] + 2} width="232" height="54" className="phv6-hl" />`}${i === 1 && html`<circle cx="50" cy="92" r="13" className="phv6-hl" />`}
        ${Wire('M50 150V34H286V150M50 92H286M50 150H286')}<path d="M50 150V208H286V150" className="phv6-w" strokeDasharray=${i < 5 ? '5 4' : ''} opacity=${i < 5 ? .55 : 1} />
        ${f && html`<g>${Fs('M50 92V34H286V92', 1.018, 26)}${Fs('M286 92H50', -.364, 26)}${Fs('M286 92V150H50V92', 1.382, 26)}</g>`}
        ${Bat(168, 34, 'r')}${tx(188, 25, '4.00 V')}${Res(50, 63, true)}${tx(64, 68, '5.00 Ω')}${Res(168, 92)}${tx(168, 80, '3.00 Ω', 'phv6-m')}
        ${Res(286, 121, true)}${tx(272, 126, '5.00 Ω', 'phv6-e')}${Bat(168, 150, 'l')}${tx(168, 178, '8.00 V', 'phv6-m')}${tx(152, 140, '+', 'phv6-m phv6-r')}${tx(184, 140, '−', 'phv6-m phv6-r')}
        ${Bat(112, 208, 'r')}${tx(112, 236, '3.00 V', 'phv6-m')}${Cpc(224, 208)}${tx(224, 236, '6.00 µF', 'phv6-m')}
        ${lab.map(([a, b, s, u, v]) => html`<g key=${s}>${Dot(a, b)}${tx(u, v, s, 'phv6-i')}</g>`)}
        ${Arw(20, 63, 'u')}${tx(14, 86, 'I₃', 'phv6-m phv6-k')}${Arw(310, 63, 'd')}${tx(314, 48, 'I₃', 'phv6-m phv6-k')}
        ${Arw(110, 104, f ? 'r' : 'l')}${tx(110, 126, f ? '0.364 A' : 'I₂', 'phv6-m phv6-k')}${Arw(310, 121, 'd')}${tx(316, 145, 'I₁', 'phv6-m phv6-k')}${Arw(20, 121, 'u')}${tx(14, 143, 'I₁', 'phv6-m phv6-k')}
        ${i === 0 && tx(168, 198, 'I = 0', 'phv6-m phv6-r')}${i === 5 && tx(224, 188, '11 V', 'phv6-m phv6-r')}${i === 2 && Lp(230, 62, true)}${i === 3 && Lp(196, 121, true)}${i === 5 && Lp(74, 180, true)}</svg></${Fr}>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 8: charging, in the circuit of the last slide (R = 1.00 MΩ, C = 5.00 µF, ε = 30.0 V) ── */
  function Charge({ ar }) {
    const [p, setP] = useState(0), [t, setT] = useState(5), [R, E] = [[1, 30], [2, 30], [1, 60]][p], C = 5, tau = R * C, Q = C * E, q = Q * (1 - Math.exp(-t / tau)), Vc = q / C, Vr = E - Vc, I = Vr / R;
    const X = s => 44 + s * 10.4, Y = u => 166 - u * .46, pts = Array.from({ length: 76 }, (_, k) => `${X(k / 3).toFixed(1)} ${Y(Q * (1 - Math.exp(-k / 3 / tau))).toFixed(1)}`).join('L'), f1 = x => x.toFixed(1);
    return html`<figure className="fig"><${Fr}>
      <${Tabs} label="Circuit" items=${[[0, '1 MΩ, 30 V'], [1, '2 MΩ, 30 V'], [2, '1 MΩ, 60 V']]} v=${p} set=${setP} />
      <svg className="phv6-svg" viewBox="0 0 330 194" role="img" aria-label=${'Charge against time: it starts at zero and flattens toward ' + Q + ' microcoulomb, time constant ' + tau + ' seconds'}>
        <path d="M44 174V10M38 20L44 10L50 20" className="phv6-w" /><path d="M36 166H318M308 160l10 6l-10 6" className="phv6-w" />
        <path d=${`M44 ${Y(Q)}H308`} stroke="var(--graphite)" strokeWidth="1.5" strokeDasharray="6 4" />${tx(300, Y(Q) - 6, 'Cε = ' + Q + ' µC', 'phv6-e phv6-g')}
        <path d=${`M${X(tau)} 166V${Y(.632 * Q)}H44`} fill="none" stroke="var(--pen)" strokeWidth="1.6" strokeDasharray="4 3" />${tx(X(tau) + 5, 184, 'τ = ' + tau + ' s', 'phv6-r')}${tx(X(tau) + 12, Y(.632 * Q) + 16, '63.2%', 'phv6-r')}
        <path d=${'M' + pts} fill="none" stroke="var(--fig-k)" strokeWidth="3.4" />
        <circle cx=${X(t)} cy=${Y(q)} r="6" fill="var(--fig-k)" stroke="var(--paper)" strokeWidth="1.5" />
        ${tx(56, 18, 'q', 'phv6-i')}${tx(304, 184, 't', 'phv6-i')}</svg>
      <${Rng} label="Time after closing S" val=${t + ' s'} min="0" max="25" step="1" value=${t} onInput=${e => setT(+e.target.value)} />
      <${Table} cols="1fr 1fr 1fr 1fr" rows=${[['q (µC)', html`V<sub>C</sub> (V)`, html`V<sub>R</sub> (V)`, 'I (µA)'], [[f1(q), 'phv6-k'], [f1(Vc), 'phv6-k'], [f1(Vr), 'phv6-x'], [f1(I), 'phv6-x']]]} /></${Fr}>
      <${Cap} en=${t === 0 ? 'At t = 0 the capacitor is empty: all the emf is on R, and the current is at its <b>maximum</b> ε/R.' : t === tau ? 'After exactly one τ the charge is <b>63.2%</b> of the maximum, and the current is down to <b>36.8%</b>.' : p === 2 ? 'Twice the emf: twice the charge, but the <b>same τ</b>. The battery is not in RC.' : p === 1 ? 'Twice the R: <b>twice the τ</b>, but the same final charge Cε.' : 'q and V<sub>C</sub> go up, V<sub>R</sub> and I go down, and V<sub>C</sub> + V<sub>R</sub> is always ε.'}
        ar=${t === 0 ? 'في البداية المكثف فاضي: الجهد كله على R، والتيار <b>أكبر ما يمكن</b>.' : t === tau ? 'بعد τ واحدة بالظبط الشحنة <b>63.2%</b> من أقصى قيمة، والتيار نزل لـ <b>36.8%</b>.' : p === 2 ? 'ضعف الـ emf: ضعف الشحنة، بس <b>نفس τ</b>. البطارية مش داخلة في RC.' : p === 1 ? 'ضعف المقاومة: <b>ضعف τ</b>، بس نفس الشحنة النهائية.' : 'الشحنة وجهد المكثف بيزيدوا، وجهد المقاومة والتيار بيقلّوا، ومجموع الجهدين دايمًا ε.'} showAr=${ar} /></figure>`;
  }

  /* ── section 9: discharging ── */
  function Discharge({ ar }) {
    const [m, setM] = useState('q'), [t, setT] = useState(1), y = Math.exp(-t), X = s => 48 + s * 50, Y = u => 160 - u * 126, pc = x => (100 * x).toFixed(1) + '%';
    const pts = Array.from({ length: 53 }, (_, k) => `${X(k / 10).toFixed(1)} ${Y(Math.exp(-k / 10)).toFixed(1)}`).join('L'), top = m === 'q' ? 'Q' : 'ε/R';
    return html`<figure className="fig"><${Fr}>
      <${Tabs} label="Graph" items=${[['q', 'Charge q'], ['i', 'Size of I']]} v=${m} set=${setM} />
      <svg className="phv6-svg" viewBox="0 0 330 188" role="img" aria-label=${(m === 'q' ? 'Charge' : 'Size of the current') + ' against time while discharging: it starts at its maximum and decays to zero'}>
        <path d="M48 168V10M42 20L48 10L54 20" className="phv6-w" /><path d="M40 160H318M308 154l10 6l-10 6" className="phv6-w" />
        ${[1, 2, 3, 4].map(k => html`<g key=${k}><path d=${`M${X(k)} 156v8`} className="phv6-w" />${tx(X(k), 180, k === 1 ? 'τ' : k + 'τ', 'phv6-m')}</g>`)}
        <path d=${`M${X(1)} 160V${Y(.368)}H48`} fill="none" stroke="var(--pen)" strokeWidth="1.6" strokeDasharray="4 3" />
        <path d=${'M' + pts} fill="none" stroke="var(--fig-k)" strokeWidth="3.4" />
        <path d=${`M${X(t)} 34V${(Y(y) - 7).toFixed(1)}`} stroke="var(--pen)" strokeWidth="2.4" opacity=${t ? .7 : 0} />${t > 0 && tx(t > 3 ? X(t) - 7 : X(t) + 7, 48, 'lost ' + pc(1 - y), t > 3 ? 'phv6-e phv6-r' : 'phv6-r')}
        <circle cx=${X(t)} cy=${Y(y)} r="6" fill="var(--fig-k)" stroke="var(--paper)" strokeWidth="1.5" />${tx(X(t) + 12, t ? Math.min(Y(y) - 5, 146) : 44, pc(y), 'phv6-k')}
        ${tx(42, 39, top, 'phv6-e phv6-k')}${tx(60, 18, m === 'q' ? 'q' : '|I|', 'phv6-i')}${tx(306, 180, 't', 'phv6-i')}</svg>
      <${Rng} label="Time" val=${t + ' τ'} min="0" max="4" step="0.5" value=${t} onInput=${e => setT(+e.target.value)} />
      <p className="phv6-sum">${m === 'q' ? 'q / Qmax' : '|I| / (ε/R)'} = e<sup>−${t}</sup> = <em>${y.toFixed(3)}</em></p></${Fr}>
      <${Cap} en=${t === 1 ? 'After one τ, <b>36.8% is left</b> and <b>63.2% is lost</b>. Read which of the two they ask for.' : t === 0 ? 'The start: the largest charge and the largest current, ε/R. No battery here.' : m === 'q' ? 'The charge decreases exponentially toward zero.' : 'The size of the current decays the same way. Its sign is <b>minus</b>: it runs opposite to the charging current.'}
        ar=${t === 1 ? 'بعد τ واحدة <b>فاضل 36.8%</b> و <b>راح 63.2%</b>. اقرا السؤال عايز أنهي واحدة.' : t === 0 ? 'البداية: أكبر شحنة وأكبر تيار. ومفيش بطارية هنا.' : m === 'q' ? 'الشحنة بتقل بشكل exponential ناحية الصفر.' : 'مقدار التيار بيقل بنفس الشكل. وإشارته <b>سالب</b>: عكس تيار الشحن.'} showAr=${ar} /></figure>`;
  }

  /* ── section 11, Example 5.7: a capacitor in a bridge ── */
  function Bridge({ ar }) {
    const steps = [
      { en: 'Example 5.7. Connected for a <b>long time</b>: the capacitor is full and no current goes through it.', ar: 'مثال 5.7. متوصلة من <b>وقت طويل</b>: المكثف مليان ومفيش تيار بيعدّي فيه.' },
      { en: 'Left arm 1 + 4 = 5 Ω, right arm 8 + 2 = 10 Ω, in parallel: <b>3.33 Ω</b>. The battery gives <b>3 A</b>.', ar: 'الدراع الشمال 5 أوم واليمين 10 أوم، والاتنين parallel: ' + LL('R = 3.33 Ω,  I = 10/3.33 = 3 A') },
      { en: 'Each arm has 10 V: <b>2 A</b> on the left, <b>1 A</b> on the right. So 2 V, 8 V and 8 V, 2 V.', ar: 'كل دراع عليه 10 فولت: <b>2 أمبير</b> شمال و <b>1 أمبير</b> يمين. اضرب كل تيار في مقاومته.' },
      { en: 'From a up (+2), then down to b (−8): V<sub>a</sub> − V<sub>b</sub> = <b>6 V</b>. Point a is higher.', ar: 'من a اطلع (زيادة 2) وانزل لـ b (نقص 8): ' + LL('Va − Vb = 6 V') + 'والنقطة a هي الأعلى.' },
      { en: 'Battery removed. The capacitor sees two paths: 1 + 8 = 9 Ω over the top and 4 + 2 = 6 Ω below. In parallel: <b>3.6 Ω</b> ‡.', ar: 'شلنا البطارية. المكثف شايف طريقين، 9 أوم من فوق و 6 أوم من تحت: ' + LL('R = 9 × 6 / 15 = 3.6 Ω ‡') },
      { en: 'Down to one tenth: t = RC ln 10 = 3.6 µs × 2.303 = <b>8.29 µs</b>.', ar: 'عشان يوصل للعُشر: ' + LL('t = RC ln 10') + LL('3.6 µs × 2.303 = 8.29 µs') }
    ];
    const [i, ctl] = useSteps(steps.length, 5000), T = [186, 28], a = [100, 110], b = [272, 110], B = [186, 192], d = 43.6;
    const Rs = (x, y, g) => html`<g transform=${`translate(${x} ${y}) rotate(${g})`}><rect x="-20" y="-4" width="40" height="8" className="phv6-gap" /><path d="M-21 0H-20L-16.7 -7L-10 7L-3.3 -7L3.3 7L10 -7L16.7 7L20 0H21" className="phv6-z" /></g>`;
    const v = i === 2 || i === 3, off = i >= 4, S = (...p) => 'M' + p.map(q => q.join(' ')).join('L');
    return html`<figure className="fig"><${Fr}>
      <svg className="phv6-svg" viewBox="0 0 330 222" role="img" aria-label="A 10 volt battery feeds a diamond of four resistors, and a 1 microfarad capacitor joins the left and right corners">
        ${i === 1 && html`<g>${Band(S(T, a, B))}<path d=${S(T, b, B)} fill="none" stroke="var(--pen)" strokeWidth="13" opacity=".2" strokeLinecap="round" strokeLinejoin="round" /></g>`}
        ${i === 4 && html`<g>${Band(S(a, T, b))}<path d=${S(a, B, b)} fill="none" stroke="var(--pen)" strokeWidth="13" opacity=".2" strokeLinecap="round" strokeLinejoin="round" /></g>`}
        ${Wire(S(T, a, B, b) + 'Z' + S(a, b))}${!off && html`<g>${Wire('M186 28H32V192H186')}${Bat(32, 110, 'u')}${tx(48, 98, '10 V')}${tx(14, 98, '+', 'phv6-r')}</g>`}
        ${i > 0 && !off && html`<g>${Fs('M186 192H32V28H186', 3, 12)}${Fs(S(T, a, B), 2, 12)}${Fs(S(T, b, B), 1, 12)}</g>`}${off && html`<g>${Fs(S(a, T, b), .667, 26)}${Fs(S(a, B, b), 1, 26)}</g>`}
        ${Rs(143, 69, -d)}${Rs(229, 69, d)}${Rs(143, 151, d)}${Rs(229, 151, -d)}${Cpc(186, 110)}
        ${tx(126, 58, '1 Ω', 'phv6-e')}${tx(246, 58, '8 Ω')}${tx(126, 172, '4 Ω', 'phv6-e')}${tx(246, 172, '2 Ω')}${tx(186, i === 2 || i === 3 ? 170 : 142, '1 µF', 'phv6-m')}
        ${v && html`<g>${tx(152, 88, '2 V', 'phv6-r')}${tx(220, 88, '8 V', 'phv6-e phv6-r')}${tx(150, 140, '8 V', 'phv6-m phv6-r')}${tx(224, 140, '2 V', 'phv6-m phv6-r')}</g>`}
        ${v && html`<g>${tx(76, 154, '2 A', 'phv6-k')}${tx(276, 154, '1 A', 'phv6-k')}</g>`}${i === 3 && html`<g>${tx(128, 104, '+', 'phv6-r')}${tx(236, 104, '−', 'phv6-r')}</g>`}
        ${Dot(...a)}${Dot(...b)}${tx(84, 115, 'a', 'phv6-i')}${tx(282, 115, 'b', 'phv6-i')}${i > 0 && !off && html`<g>${Arw(100, 14, 'r')}${tx(118, 19, '3 A', 'phv6-k')}</g>`}</svg></${Fr}>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  Object.assign(window.FIGS = window.FIGS || {}, { 'ph-nodes': Nodes, 'ph-loops': Loops, 'ph-junction': Junction, 'ph-kvl-signs': Signs, 'ph-one-loop': Ex52, 'ph-two-batteries': Ex53, 'ph-multiloop': Ex54, 'ph-steady-cap': Ex55, 'ph-rc-charge': Charge, 'ph-rc-discharge': Discharge, 'ph-bridge': Bridge });
})();

/* ── part L7 ── */
/* ── part L7 ── */
// Physics visuals, Lecture 7 (magnetic field, force and torque): the bar magnet with a compass, F = qvB sin θ with the angle, the lecture's direction drawings, electric against magnetic force,
// the wire between the poles, Sheet 6 question 7, the circular orbit, the forces on a loop, the torque at any angle, and the magnetic moment of Example 6.4.
// Colours: v red, B in the course colour, F in ink. x is right, y is up the page, z is out of the page.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar, pop } = window.FIGKIT;
  const CSS = `
.phv7-svg{ display:block; width:100%; height:auto; max-width:460px !important; margin:0 auto; }
.phv7-svg text{ fill:var(--ink); font-family:var(--body); font-size:15px; } .phv7-svg text.phv7-m{ text-anchor:middle; } .phv7-svg text.phv7-e{ text-anchor:end; }
.phv7-svg text.phv7-k{ fill:var(--fig-k); font-weight:700; } .phv7-svg text.phv7-r{ fill:var(--pen); font-weight:700; } .phv7-svg text.phv7-g{ fill:var(--graphite); } .phv7-svg text.phv7-i{ font-style:italic; }
.phv7-w{ fill:none; stroke:var(--ink); stroke-width:1.8; stroke-linejoin:round; }
.phv7-fl{ fill:none; stroke:var(--fig-k); stroke-width:6; stroke-linecap:round; stroke-dasharray:0 16; animation:phv7-run 1s linear infinite; }
@keyframes phv7-run{ from{ stroke-dashoffset:16; } to{ stroke-dashoffset:0; } }
.phv7-box{ max-width:460px; margin:0 auto; color:var(--ink); }
.phv7-sum{ margin:8px 0 0; text-align:center; font-weight:700; font-size:.94rem; line-height:1.45; color:var(--ink); } .phv7-sum em{ font-style:normal; color:var(--fig-k); } .phv7-sum em.phv7-x{ color:var(--pen); }
.phv7-rg{ display:grid; grid-template-columns:1fr auto; gap:0 10px; align-items:center; margin:8px 0 0; font-size:.88rem; line-height:1.3; color:var(--ink); }
.phv7-rg input{ grid-column:1 / -1; width:100%; margin:0; min-height:28px; accent-color:var(--fig-s); } .phv7-rg b{ white-space:nowrap; }
.phv7-tabs{ display:grid; grid-auto-flow:column; grid-auto-columns:minmax(0,1fr); gap:6px; margin:8px 0 0; }
.phv7-tabs button{ font:700 .84rem/1.2 var(--body); min-height:36px; padding:5px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.phv7-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.phv7-tb{ display:grid; border:1px solid var(--line); border-radius:8px; overflow:hidden; margin:8px 0 0; background:var(--paper); }
.phv7-tb span{ padding:4px 6px; font-size:.86rem; line-height:1.35; text-align:center; border-top:1px solid var(--line); color:var(--ink); } .phv7-tb span.phv7-h{ border-top:0; font-weight:700; background:var(--paper-2); } .phv7-tb span.phv7-x{ color:var(--pen); font-weight:700; } .phv7-tb span.phv7-k{ color:var(--fig-k); font-weight:700; }
.phv7-sp{ animation:phv7-ccw 3.7s linear infinite; } .phv7-sp.phv7-cw{ animation-name:phv7-cw; }
@keyframes phv7-ccw{ to{ transform:rotate(-360deg); } }
@keyframes phv7-cw{ to{ transform:rotate(360deg); } }
.phv7-v{ stroke:var(--pen); } .phv7-b{ stroke:var(--fig-k); } .phv7-f{ stroke:var(--ink); }
.phv7-ln{ fill:none; stroke-linecap:round; stroke-linejoin:round; }
.phv7-svg text.phv7-n{ fill:var(--ink); font-weight:800; }
@media (prefers-reduced-motion: reduce){ .phv7-fl, .phv7-sp{ animation:none; } }
`;
  if (!document.getElementById('phv7-css')) { const s = document.createElement('style'); s.id = 'phv7-css'; s.textContent = CSS; document.head.appendChild(s); }

  const tx = (x, y, s, c) => html`<text x=${x} y=${y} className=${c || ''}>${s}</text>`;
  const Wire = d => html`<path d=${d} className="phv7-w" />`;
  const Flow = (d, sec) => html`<path d=${d} className="phv7-fl" style=${{ animationDuration: sec + 's' }} />`;
  // an arrow from (x, y) by (dx, dy); c = v, b or f (the colour); w = width
  const Vec = (x, y, dx, dy, c, w = 3) => { const L = Math.hypot(dx, dy); if (L < 3) return null; const a = (Math.atan2(dy, dx) * 180 / Math.PI).toFixed(1), h = Math.min(8, L / 2);
    return html`<g transform=${`translate(${x} ${y}) rotate(${a})`}><path d=${`M0 0H${L.toFixed(1)}M${(L - h).toFixed(1)} ${-h * .75}L${L.toFixed(1)} 0L${(L - h).toFixed(1)} ${h * .75}`} className=${'phv7-ln phv7-' + c} strokeWidth=${w} /></g>`; };
  // a vector perpendicular to the page: out = dot, in = cross
  const Out = (x, y, c, r = 9) => html`<g><circle cx=${x} cy=${y} r=${r} fill="var(--paper)" className=${'phv7-' + c} strokeWidth="2" /><circle cx=${x} cy=${y} r=${Math.max(1.6, r / 3)} fill=${{ v: 'var(--pen)', b: 'var(--fig-k)', f: 'var(--ink)' }[c]} /></g>`;
  const In = (x, y, c, r = 9) => { const k = (r * .6).toFixed(1); return html`<g><circle cx=${x} cy=${y} r=${r} fill="var(--paper)" className=${'phv7-' + c} strokeWidth="2" /><path d=${`M${x - k} ${y - k}L${x + +k} ${y + +k}M${x - k} ${y + +k}L${x + +k} ${y - k}`} className=${'phv7-ln phv7-' + c} strokeWidth="2" /></g>`; };
  // the background field: a grid of small dots (out) or crosses (in)
  const Grid = (xs, ys, out) => html`<g opacity=".62">${xs.map(x => ys.map(y => out ? html`<circle key=${x + '-' + y} cx=${x} cy=${y} r="2.6" fill="var(--fig-k)" />` : html`<path key=${x + '-' + y} d=${`M${x - 4} ${y - 4}l8 8M${x - 4} ${y + 4}l8 -8`} className="phv7-ln phv7-b" strokeWidth="1.7" />`))}</g>`;
  const seq = (a, b, d) => Array.from({ length: Math.floor((b - a) / d + 1.001) }, (_, k) => a + k * d);
  // the charge
  const Q = (x, y, s = '+', r = 10) => html`<g><circle cx=${x} cy=${y} r=${r} fill="color-mix(in srgb, var(--pen) 24%, var(--paper))" stroke="var(--pen)" strokeWidth="1.6" /><path d=${`M${x - 5} ${y}h10${s === '+' ? `M${x} ${y - 5}v10` : ''}`} stroke="var(--ink)" strokeWidth="2" /></g>`;
  const Rng = ({ label, val, ...p }) => html`<label className="phv7-rg"><span>${label}</span><b>${val}</b><input type="range" onChange=${() => {}} aria-label=${label} ...${p} /></label>`;
  const Tabs = ({ items, v, set, label }) => html`<div className="phv7-tabs" role="group" aria-label=${label}>${items.map(([k, t]) => html`<button key=${k} aria-pressed=${String(v === k)} onClick=${() => set(k)}>${t}</button>`)}</div>`;
  const Reset = ({ f }) => html`<div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${f}>↻ Reset</button></div>`;
  const Fr = ({ children }) => html`<div className="fig-stage"><div className="phv7-box" dir="ltr">${children}</div></div>`;
  const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  const sci = (x, d = 2) => { const [m, e] = x.toExponential(d).split('e'); return m + ' × 10' + [...String(+e)].map(c => SUP[c]).join(''); };
  const num = x => String(+x.toFixed(3));


  /* ── section 0: a bar magnet, its lines and a compass ── */
  const PO = [[204, 100, 1], [126, 100, -1]]; // N on the right, S on the left (outside the magnet the field is that of two poles)
  const field = (x, y) => PO.reduce(([a, b], [px, py, s]) => { const dx = x - px, dy = y - py, r = Math.hypot(dx, dy) ** 3 || 1; return [a + s * dx / r, b + s * dy / r]; }, [0, 0]);
  const LINES = [28, 55, 85, 118].flatMap(a => [1, -1].map(up => {
    let x = 204 + 6 * Math.cos(a * Math.PI / 180), y = 100 - up * 6 * Math.sin(a * Math.PI / 180); const pts = [[x, y]];
    for (let k = 0; k < 900; k++) { const [u, w] = field(x, y), m = Math.hypot(u, w); x += 2 * u / m; y += 2 * w / m; pts.push([x, y]); if (Math.hypot(x - 126, y - 100) < 6 || Math.abs(x - 165) > 400 || Math.abs(y - 100) > 400) break; }
    // the arrowhead: at the middle of the line if it is in view, or on its way out
    const vis = pts.findIndex(p => p[0] < 165), top = vis > 0 && pts[vis][1] > 14 && pts[vis][1] < 186 ? vis : 24, p = pts[top], q = pts[top + 1];
    return { d: 'M' + pts.filter((_, k) => k % 3 === 0 || k === pts.length - 1).map(t => t[0].toFixed(1) + ' ' + t[1].toFixed(1)).join('L'), p, a: Math.atan2(q[1] - p[1], q[0] - p[0]) * 180 / Math.PI };
  }));
  function Magnet({ ar }) {
    const [m, setM] = useState('one'), [g, setG] = useState(90), t = g * Math.PI / 180, cx = 165 + 112 * Math.cos(t), cy = 100 - 66 * Math.sin(t), [u, w] = field(cx, cy), na = Math.atan2(w, u) * 180 / Math.PI;
    const Bar2 = (x, y, L, H, nRight) => html`<g><rect x=${x} y=${y} width=${L} height=${H} rx="3" fill="var(--paper)" stroke="var(--ink)" strokeWidth="1.6" /><rect x=${nRight ? x + L / 2 : x} y=${y} width=${L / 2} height=${H} fill="color-mix(in srgb, var(--pen) 34%, var(--paper))" stroke="var(--ink)" strokeWidth="1.6" />${tx(x + L / 4, y + H / 2 + 6, nRight ? 'S' : 'N', 'phv7-m phv7-n')}${tx(x + L * 3 / 4, y + H / 2 + 6, nRight ? 'N' : 'S', 'phv7-m phv7-n')}</g>`;
    const at = m === 'att';
    return html`<figure className="fig"><${Fr}>
      <${Tabs} label="Magnets" items=${[['one', 'One magnet'], ['att', 'N facing S'], ['rep', 'N facing N']]} v=${m} set=${setM} />
      <svg className="phv7-svg" viewBox="0 0 330 200" role="img" aria-label=${m === 'one' ? 'Field lines leave the north pole and enter the south pole of a bar magnet, and a compass needle lies along the line' : at ? 'A north pole facing a south pole: the magnets attract' : 'A north pole facing a north pole: the magnets repel'}>
        ${m === 'one' ? html`<g>${LINES.map((l, k) => html`<g key=${k}><path d=${l.d} fill="none" stroke="var(--fig-k)" strokeWidth="1.7" /><path d="M-6 -5L2 0L-6 5" className="phv7-ln phv7-b" strokeWidth="2.2" transform=${`translate(${l.p[0].toFixed(1)} ${l.p[1].toFixed(1)}) rotate(${l.a.toFixed(1)})`} /></g>`)}
          ${Bar2(119, 84, 92, 32, true)}
          <circle cx=${cx.toFixed(1)} cy=${cy.toFixed(1)} r="17" fill="var(--paper)" stroke="var(--ink)" strokeWidth="1.8" /><g transform=${`translate(${cx.toFixed(1)} ${cy.toFixed(1)}) rotate(${na.toFixed(1)})`}><path d="M0 -4.5L14 0L0 4.5Z" fill="var(--pen)" /><path d="M0 -4.5L-14 0L0 4.5Z" fill="var(--graphite)" /></g></g>`
        : html`<g>${Bar2(at ? 56 : 40, 74, 100, 46, true)}${Bar2(at ? 174 : 190, 74, 100, 46, at ? true : false)}
          ${at ? html`<g>${Vec(84, 50, 44, 0, 'f', 3.4)}${Vec(246, 50, -44, 0, 'f', 3.4)}</g>` : html`<g>${Vec(112, 50, -44, 0, 'f', 3.4)}${Vec(218, 50, 44, 0, 'f', 3.4)}</g>`}${tx(165, 154, at ? 'opposite poles attract' : 'like poles repel', 'phv7-m phv7-k')}</g>`}</svg>
      ${m === 'one' && html`<${Rng} label="Move the compass" val=${g + '°'} min="0" max="360" step="10" value=${g} onInput=${e => setG(+e.target.value)} />`}</${Fr}>
      <${Cap} en=${m === 'one' ? 'Outside the magnet the lines <b>leave N and enter S</b>. The red end of the needle shows the direction of B at that place.' : at ? '<b>Opposite poles attract</b>, like opposite charges.' : '<b>Like poles repel</b> (N-N or S-S), like equal signs of charge.'}
        ar=${m === 'one' ? 'بره المغناطيس الخطوط <b>بتخرج من N وتدخل في S</b>. والسن الأحمر بتاع البوصلة هو اتجاه المجال في المكان ده.' : at ? 'الأقطاب <b>المختلفة بتتجاذب</b>، زي الشحنات المختلفة.' : 'الأقطاب <b>المتشابهة بتتنافر</b> (شمالي مع شمالي أو جنوبي مع جنوبي).'} showAr=${ar} /></figure>`;
  }

  /* ── section 1: F = q v B sin θ (numbers of Sheet 6, Q1) ── */
  function Angle({ ar }) {
    const [a, setA] = useState(37), [neg, setNeg] = useState(false), s = a % 180 === 0 ? 0 : Math.sin(a * Math.PI / 180), F = 1.6e-19 * 3e6 * .3 * s, dx = 84 * Math.cos(a * Math.PI / 180), dy = -84 * s, X = 128, Y = 128;
    return html`<figure className="fig"><${Fr}>
      <svg className="phv7-svg" viewBox="0 0 330 176" role="img" aria-label=${'A charge moves at ' + a + ' degrees to the field B, which points to the right'}>
        <g opacity=".5">${[28, 78, 128].map(y => html`<g key=${y}>${Vec(14, y, 212, 0, 'b', 1.8)}</g>`)}</g>${tx(230, 33, 'B', 'phv7-k phv7-i')}
        ${s > .05 && html`<path d=${`M${X + dx} ${Y + dy}H${X}V${Y}`} fill="none" stroke="var(--pen)" strokeWidth="1.8" strokeDasharray="4 4" />`}
        ${a > 12 && html`<path d=${`M${X + 30} ${Y}A30 30 0 0 0 ${(X + 30 * Math.cos(a * Math.PI / 180)).toFixed(1)} ${(Y - 30 * s).toFixed(1)}`} fill="none" stroke="var(--ink)" strokeWidth="1.5" />`}
        ${Vec(X, Y, dx, dy, 'v', 3.6)}${tx(X + dx * 1.17 - 4, Y + dy * 1.12 + 4, 'v', 'phv7-r phv7-i')}${Q(X, Y, neg ? '-' : '+')}
        ${tx(X, 164, 'θ = ' + a + '°', 'phv7-m phv7-n')}
        ${s === 0 ? tx(284, 62, 'F = 0', 'phv7-m phv7-n') : html`<g>${(neg ? Out : In)(284, 56, 'f', 8 + 14 * s)}${tx(284, 102, neg ? 'F out' : 'F into', 'phv7-m phv7-n')}${tx(284, 120, 'of the page'.slice(neg ? 0 : 3), 'phv7-m phv7-n')}</g>`}</svg>
      <${Tabs} label="Charge" items=${[[false, 'Proton'], [true, 'Electron']]} v=${neg} set=${setNeg} />
      <${Rng} label="Angle θ between v and B" val=${a + '°'} min="0" max="180" step="1" value=${a} onInput=${e => setA(+e.target.value)} />
      <p className="phv7-sum">|q| v B = 1.44 × 10⁻¹³ N<br/>× sin θ (${s.toFixed(3)}): F = <em>${s === 0 ? '0' : sci(F) + ' N'}</em></p></${Fr}>
      <${Cap} en=${s === 0 ? 'v is parallel or antiparallel to B: <b>no force</b>.' : a === 90 ? 'Perpendicular: the <b>maximum</b>, F = qvB.' : 'Only the dashed upright part, v sin θ, makes the force. ' + (a === 37 ? 'This is Sheet 6 Q1.' : 'v and B may make <b>any</b> angle.')}
        ar=${s === 0 ? 'السرعة مع المجال أو عكسه بالظبط: <b>مفيش قوة</b>.' : a === 90 ? 'عمودي على المجال: <b>أكبر قوة</b>.' : 'الجزء المنقّط الواقف بس هو اللي بيعمل القوة. ' + (a === 37 ? 'دي س1 في شيت 6.' : 'والسرعة والمجال بينهم <b>أي</b> زاوية.')} showAr=${ar} />
      <${Reset} f=${() => { setA(37); setNeg(false); }} /></figure>`;
  }

  /* ── section 2: the lecture's direction drawings, for a proton and for an electron ── */
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const nm = v => { const k = v.findIndex(x => x); return (v[k] > 0 ? '+' : '−') + 'xyz'[k]; };
  const DIR = [{ v: [0, 1, 0], B: [-1, 0, 0] }, { v: [1, 0, 0], B: [0, 0, 1] }, { v: [0, 1, 0], B: [0, 0, -1] }, { v: [0, 0, 1], B: [0, -1, 0] }];
  const WORD = { '+x': ['to the right', 'يمين'], '−x': ['to the left', 'شمال'], '+y': ['up the page', 'لفوق'], '−y': ['down the page', 'لتحت'], '+z': ['out of the page', 'خارج من الورقة'], '−z': ['into the page', 'داخل جوه الورقة'] };
  function Directions({ ar }) {
    const [k, setK] = useState(0), [neg, setNeg] = useState(false), { v, B } = DIR[k], F = cross(v, B).map(x => (neg ? -x : x) || 0), X = 110, Y = 100;
    const draw = (u, c, L) => u[2] ? html`<g>${(u[2] > 0 ? Out : In)(X - 42, Y + 42, c, 11)}${tx(X - 26, Y + 47, c === 'v' ? 'v' : 'F', c === 'v' ? 'phv7-r' : 'phv7-n')}</g>` : html`<g>${Vec(X, Y, u[0] * L, -u[1] * L, c, 4)}${tx(X + u[0] * (L - 6) + (u[1] ? 9 : -4), Y - u[1] * (L - 10) - (u[0] ? 10 : 0), c === 'v' ? 'v' : 'F', c === 'v' ? 'phv7-r' : 'phv7-n')}</g>`;
    return html`<figure className="fig"><${Fr}>
      <${Tabs} label="Drawing" items=${[[0, '1'], [1, '2'], [2, '3'], [3, '4']]} v=${k} set=${setK} />
      <svg className="phv7-svg" viewBox="0 0 330 200" role="img" aria-label=${'v along ' + nm(v) + ', B along ' + nm(B) + ', force along ' + nm(F)}>
        <rect x="8" y="8" width="204" height="184" rx="8" fill="var(--paper)" stroke="var(--line)" />
        ${B[2] ? Grid(seq(28, 196, 28), seq(24, 184, 30), B[2] > 0) : html`<g opacity=".55">${B[0] ? seq(36, 164, 32).map(y => html`<g key=${y}>${Vec(196, y, -172, 0, 'b', 1.8)}</g>`) : seq(38, 182, 36).map(x => html`<g key=${x}>${Vec(x, 22, 0, 156, 'b', 1.8)}</g>`)}</g>`}
        ${draw(v, 'v', 66)}${draw(F, 'f', 66)}${Q(X, Y, neg ? '-' : '+', 11)}
        ${Vec(248, 76, 0, -46, 'f', 1.8)}${Vec(248, 76, 46, 0, 'f', 1.8)}${Out(248, 76, 'f', 6)}${tx(256, 34, '+y', 'phv7-g')}${tx(302, 81, '+x', 'phv7-g')}${tx(222, 96, '+z', 'phv7-g')}
        ${tx(228, 128, 'v = ' + nm(v), 'phv7-r')}${tx(228, 152, 'B = ' + nm(B), 'phv7-k')}${tx(228, 176, 'F = ' + nm(F), 'phv7-n')}</svg>
      <${Tabs} label="Charge" items=${[[false, 'Proton'], [true, 'Electron']]} v=${neg} set=${setNeg} /></${Fr}>
      <${Cap} en=${(neg ? 'Electron: take the right-hand answer and <b>reverse</b> it. ' : 'Fingers along v, curl toward B, thumb = F. ') + 'The force is <b>' + WORD[nm(F)][0] + '</b>.'}
        ar=${(neg ? 'للـ electron هات إجابة الإيد اليمين و <b>اعكسها</b>. ' : 'الصوابع مع السرعة وتتني ناحية المجال، والإبهام هو القوة. ') + 'اتجاه القوة: <b>' + WORD[nm(F)][1] + '</b>.'} showAr=${ar} /></figure>`;
  }

  /* ── section 4: the same charge between charged plates and in a magnetic field ── */
  function EvsB({ ar }) {
    const [m, setM] = useState('E'), [t, setT] = useState(4), e = m === 'E', pos = u => e ? [30 + 24 * u, 50 + 1.1 * u * u] : [30 + 180 * Math.sin(u * 24 / 180), -30 + 180 * Math.cos(u * 24 / 180)];
    const [x, y] = pos(t), vx = e ? 24 : 24 * Math.cos(t * 24 / 180), vy = e ? 2.2 * t : -24 * Math.sin(t * 24 / 180), sp = Math.hypot(vx, vy) / 24, d = [30 - x, -30 - y], L = Math.hypot(...d);
    return html`<figure className="fig"><${Fr}>
      <${Tabs} label="Field" items=${[['E', 'Electric field E'], ['B', 'Magnetic field B']]} v=${m} set=${setM} />
      <svg className="phv7-svg" viewBox="0 0 330 178" role="img" aria-label=${e ? 'A positive charge between charged plates bends along E and speeds up' : 'A positive charge in a field into the page bends sideways and keeps its speed'}>
        ${e ? html`<g><rect x="70" y="6" width="250" height="14" fill="color-mix(in srgb, var(--pen) 30%, var(--paper))" stroke="var(--ink)" /><rect x="70" y="162" width="250" height="14" fill="var(--paper)" stroke="var(--ink)" />${seq(90, 300, 35).map(q => html`<g key=${q}>${tx(q, 18, '+', 'phv7-m')}${tx(q, 174, '−', 'phv7-m')}<g opacity=".5">${Vec(q, 24, 0, 134, 'b', 1.8)}</g></g>`)}${tx(306, 96, 'E', 'phv7-k phv7-i')}</g>`
          : html`<g>${Grid(seq(75, 315, 40), seq(20, 170, 30), false)}<rect x="296" y="86" width="28" height="22" fill="var(--paper-2)" />${tx(310, 102, 'B', 'phv7-m phv7-k phv7-i')}</g>`}
        <path d=${'M' + seq(0, 8, .25).map(u => pos(u).map(q => q.toFixed(1)).join(' ')).join('L')} fill="none" stroke="var(--graphite)" strokeWidth="1.8" strokeDasharray="3 5" />
        ${Vec(x, y, vx * 1.9, vy * 1.9, 'v', 3.4)}${e ? Vec(x, y, 0, 36, 'f', 3.4) : Vec(x, y, d[0] / L * 38, d[1] / L * 38, 'f', 3.4)}${Q(x.toFixed(1) * 1, y.toFixed(1) * 1)}</svg>
      <${Rng} label="Time" val=${t} min="0" max="8" step="1" value=${t} onInput=${q => setT(+q.target.value)} />
      <p className="phv7-sum">speed = <em>${sp.toFixed(2)} × the start speed</em></p></${Fr}>
      <${Cap} en=${e ? 'The force (black) is <b>along E</b>. It does work, so the charge <b>speeds up</b>.' : 'The force (black) stays <b>perpendicular</b> to B and to v (red). It does <b>no work</b>: only the direction changes.'}
        ar=${e ? 'القوة (الأسود) <b>مع المجال E</b>. بتعمل شغل، فالشحنة <b>بتسرّع</b>.' : 'القوة (الأسود) <b>عمودية</b> على المجال وعلى السرعة (الأحمر). <b>مفيش شغل</b>، والاتجاه بس بيتغيّر.'} showAr=${ar} /></figure>`;
  }

  /* ── section 6: the wire between the poles, field into the page ── */
  function Deflect({ ar }) {
    const [c, setC] = useState(0), k = -c * 84, d = c < 0 ? `M165 14Q${165 + k} 96 165 178` : `M165 178Q${165 + k} 96 165 14`;
    return html`<figure className="fig"><${Fr}>
      <svg className="phv7-svg" viewBox="0 0 330 192" role="img" aria-label=${c === 0 ? 'No current: the wire stays vertical' : c > 0 ? 'Current upward: the wire deflects to the left' : 'Current downward: the wire deflects to the right'}>
        <rect x="78" y="46" width="174" height="100" rx="10" fill="var(--paper)" stroke="var(--line)" />${Grid(seq(95, 235, 28), seq(62, 134, 24), false)}${tx(258, 64, 'B into', 'phv7-k')}${tx(258, 82, 'page', 'phv7-k')}
        <path d="M120 12H210M120 180H210" stroke="var(--ink)" strokeWidth="5" />
        ${c !== 0 && html`<path d="M165 14V178" stroke="var(--graphite)" strokeWidth="1.4" strokeDasharray="4 4" />`}
        <path d=${d} fill="none" stroke="var(--ink)" strokeWidth="3" />${c !== 0 && Flow(d, .8)}
        ${c !== 0 && html`<g>${Vec(165 + k / 2, 96, -c * 40, 0, 'f', 4)}${tx(165 - c * 92, 101, 'F', 'phv7-m phv7-n')}${Vec(190 + (c < 0 ? 26 : 0), c > 0 ? 40 : 20, 0, c > 0 ? -22 : 22, 'v', 3)}${tx(202 + (c < 0 ? 26 : 0), 36, 'I', 'phv7-r phv7-i')}</g>`}</svg>
      <${Tabs} label="Current" items=${[[0, 'I = 0'], [1, 'I up'], [-1, 'I down']]} v=${c} set=${setC} /></${Fr}>
      <${Cap} en=${c === 0 ? 'No current: the wire remains <b>vertical</b>. Now switch the current on.' : c > 0 ? 'Current <b>up</b>: the wire deflects to the <b>left</b>. Fingers up, curl into the page, thumb left.' : 'Current <b>reversed</b>: the wire deflects to the <b>right</b>.'}
        ar=${c === 0 ? 'مفيش تيار: السلك <b>عدل</b>. دلوقتي شغّل التيار.' : c > 0 ? 'التيار <b>لفوق</b>: السلك مال <b>شمال</b>. الصوابع لفوق وتتني جوه الورقة، والإبهام شمال.' : 'التيار <b>اتعكس</b>: السلك مال <b>يمين</b>.'} showAr=${ar} /></figure>`;
  }

  /* ── section 7: Sheet 6, question 7 ── */
  function WireAngle({ ar }) {
    const [a, setA] = useState(60), s = a % 180 === 0 ? 0 : Math.sin(a * Math.PI / 180), F = 5.46 * s, c = Math.cos(a * Math.PI / 180), X = d => 186 + d * .72, Y = f => 142 - f * 19;
    return html`<figure className="fig"><${Fr}>
      <svg className="phv7-svg" viewBox="0 0 330 176" role="img" aria-label=${'Wire at ' + a + ' degrees to the field, force ' + F.toFixed(2) + ' newton, and the graph of the force against the angle'}>
        <g opacity=".5">${[38, 84, 130].map(y => html`<g key=${y}>${Vec(6, y, 124, 0, 'b', 1.8)}</g>`)}</g>${tx(136, 89, 'B', 'phv7-k phv7-i')}
        <path d=${`M${(68 - 50 * c).toFixed(1)} ${(84 + 50 * s).toFixed(1)}L${(68 + 50 * c).toFixed(1)} ${(84 - 50 * s).toFixed(1)}`} stroke="var(--ink)" strokeWidth="5" strokeLinecap="round" />${Vec(68, 84, 34 * c, -34 * s, 'v', 3)}
        ${tx(68, 164, 'θ = ' + a + '°', 'phv7-m phv7-n')}
        ${Wire('M186 150V20M180 30L186 20L192 30M178 142H326M317 137L326 142L317 147')}${tx(196, 26, 'F (N)', 'phv7-i')}
        <path d=${'M' + seq(0, 180, 5).map(d => X(d).toFixed(1) + ' ' + Y(5.46 * Math.sin(d * Math.PI / 180)).toFixed(1)).join('L')} fill="none" stroke="var(--fig-k)" strokeWidth="3" />
        ${[60, 120].map(d => html`<path key=${d} d=${`M${X(d)} 138v8`} className="phv7-w" />`)}${tx(X(60), 162, '60', 'phv7-m')}${tx(X(120), 162, '120', 'phv7-m')}${tx(X(180) - 2, 162, '180', 'phv7-m')}
        <path d=${`M${X(a).toFixed(1)} 142V${Y(F).toFixed(1)}`} stroke="var(--pen)" strokeWidth="1.8" strokeDasharray="4 3" /><circle cx=${X(a).toFixed(1)} cy=${Y(F).toFixed(1)} r="5.5" fill="var(--pen)" /></svg>
      <${Tabs} label="Parts of the question" items=${[[60, '(a) 60°'], [90, '(b) 90°'], [120, '(c) 120°']]} v=${a} set=${setA} />
      <${Rng} label="Angle θ (current to B)" val=${a + '°'} min="0" max="180" step="5" value=${a} onInput=${e => setA(+e.target.value)} />
      <p className="phv7-sum">I L B sin θ = 5.46 × ${s.toFixed(3)} = <em>${F.toFixed(2)} N</em></p></${Fr}>
      <${Cap} en=${s === 0 ? 'Current <b>parallel or antiparallel</b> to the field lines: <b>zero</b> force.' : a === 90 ? 'Current <b>perpendicular</b> to the field lines: the <b>strongest</b> force.' : 'ILB = 5.0 × 2.80 × 0.39 = 5.46 N. 60° and 120° give the <b>same</b> force.'}
        ar=${s === 0 ? 'التيار <b>موازي</b> لخطوط المجال أو عكسها: القوة <b>صفر</b>.' : a === 90 ? 'التيار <b>عمودي</b> على خطوط المجال: <b>أكبر</b> قوة.' : 'احسب مرة واحدة: <span class="ltr">ILB = 5.0 × 2.80 × 0.39 = 5.46 N</span>والقوة عند 60 هي <b>نفسها</b> عند 120.'} showAr=${ar} /></figure>`;
  }

  /* ── section 8: the circular orbit of a proton (lecture example: 14 cm, 0.35 T) ── */
  function Orbit({ ar }) {
    const [v, setV] = useState(4.7), [B, setB] = useState(.35), [neg, setNeg] = useState(false), r = 1.67e-27 * v * 1e6 / (1.6e-19 * B) * 100, R = r * 5.7, T = 2 * Math.PI * 1.67e-27 / (1.6e-19 * B), s = neg ? 1 : -1;
    return html`<figure className="fig"><${Fr}>
      <svg className="phv7-svg" viewBox="0 8 330 184" role="img" aria-label=${'A ' + (neg ? 'negative' : 'positive') + ' charge circles ' + (neg ? 'clockwise' : 'counterclockwise') + ' in a field into the page'}>
        ${Grid(seq(25, 305, 40), seq(20, 180, 40), false)}<circle cx="165" cy="100" r=${R.toFixed(1)} fill="none" stroke="var(--graphite)" strokeWidth="1.8" strokeDasharray="4 4" /><circle cx="165" cy="100" r="3" fill="var(--ink)" />
        <g className=${'phv7-sp' + (neg ? ' phv7-cw' : '')} style=${{ transformOrigin: '165px 100px', animationDuration: (T * 2e7).toFixed(2) + 's' }}>${Vec(165 + R, 100, 0, s * (12 + v * 7), 'v', 3.2)}${Vec(165 + R, 100, -Math.max(18, R * .55), 0, 'f', 3.2)}${Q(+(165 + R).toFixed(1), 100, neg ? '-' : '+', 9)}</g></svg>
      <div style=${{ display: 'grid', gridTemplateColumns: '1fr 1.7fr', gap: '14px' }}><${Tabs} label="Sign of the charge" items=${[[false, '+'], [true, '−']]} v=${neg} set=${setNeg} /><${Tabs} label="Field B" items=${[[.35, '0.35 T'], [.7, '0.70 T']]} v=${B} set=${setB} /></div>
      <${Rng} label="Speed v" val=${v.toFixed(1) + ' × 10⁶ m/s'} min="1.7" max="4.7" step="0.5" value=${v} onInput=${e => setV(+e.target.value)} />
      <p className="phv7-sum">r = mv/qB = <em>${r.toFixed(1)} cm</em><br/>T = 2πm/qB = <em>${sci(T)} s</em></p></${Fr}>
      <${Cap} en="Change the speed: r changes, <b>T does not</b>. The force (black) always points to the center." ar="غيّر السرعة: نصف القطر بيتغيّر و <b>زمن الدورة ثابت</b>. والقوة (الأسود) دايمًا ناحية المركز." showAr=${ar} /></figure>`;
  }

  /* ── section 9: the forces on the four sides of the loop, B parallel to its plane ── */
  function LoopForces({ ar }) {
    const steps = [
      { en: 'The loop carries a current I. B points right, <b>parallel to the plane</b> of the loop. The current goes down in side 2 and up in side 4.', ar: 'الـ loop ماشي فيه تيار، والمجال يمين و <b>موازي لمستواه</b>. التيار نازل في 2 وطالع في 4.' },
      { en: 'Sides <b>1 and 3</b> are parallel to B: <b>no force</b> on them.', ar: 'الضلعين <b>1 و 3</b> موازيين للمجال: <b>مفيش قوة</b> عليهم.' },
      { en: 'Side <b>2</b>: current down, B right. The force IaB comes <b>out of the page</b>.', ar: 'الضلع <b>2</b>: التيار نازل والمجال يمين. القوة <bdi dir="ltr">IaB</bdi> <b>خارجة من الورقة</b>.' },
      { en: 'Side <b>4</b>: current up. The force IaB goes <b>into the page</b>. Equal and opposite.', ar: 'الضلع <b>4</b>: التيار طالع. القوة <bdi dir="ltr">IaB</bdi> <b>داخلة جوه الورقة</b>. متساويتين وعكس بعض.' },
      { en: 'Look from below, along side 2. Both forces turn the loop <b>clockwise</b>, each at b/2 from O.', ar: 'بص من تحت على حرف الـ loop. القوتين بيلفوه <b>مع عقارب الساعة</b>، وكل واحدة على بعد <bdi dir="ltr">b/2</bdi> من O.' },
      { en: 'Add them: IaB·b/2 + IaB·b/2 = IabB, so <b>τ<sub>max</sub> = IAB</b>.', ar: 'اجمعهم: <span class="ltr">IaB·b/2 + IaB·b/2 = IabB</span><span class="ltr">τ<sub>max</sub> = IAB</span>' }
    ];
    const [i, ctl] = useSteps(steps.length, 4400), hl = d => html`<path d=${d} stroke="var(--fig-k)" strokeWidth="13" opacity=".28" strokeLinecap="round" />`;
    return html`<figure className="fig"><${Fr}>
      <svg className="phv7-svg" viewBox="0 0 330 188" role="img" aria-label="A rectangular current loop in a field parallel to its plane, seen from the front and from below">
        ${seq(56, 136, 20).map(y => html`<g key=${y} opacity=".7">${Vec(4, y, 38, 0, 'b', 2)}</g>`)}${tx(14, 40, 'B', 'phv7-k phv7-i')}
        ${i === 1 && html`<g>${hl('M56 38H146')}${hl('M56 148H146')}</g>`}${i === 2 && hl('M56 38V148')}${i === 3 && hl('M146 38V148')}
        ${Wire('M56 38V148H146V38Z')}${Flow('M56 38V148H146V38Z', .9)}
        ${tx(101, 58, '1', 'phv7-m phv7-n')}${tx(72, 98, '2', 'phv7-m phv7-n')}${tx(101, 140, '3', 'phv7-m phv7-n')}${tx(130, 98, '4', 'phv7-m phv7-n')}
        ${tx(101, 172, 'b', 'phv7-m phv7-i')}${tx(158, 98, 'a', 'phv7-i')}${Vec(114, 24, -28, 0, 'v', 2.6)}${tx(122, 29, 'I', 'phv7-r phv7-i')}
        ${i >= 1 && html`<g>${tx(28, 20, 'F₁ = 0', 'phv7-g')}${tx(28, 180, 'F₃ = 0', 'phv7-g')}</g>`}
        ${i >= 2 && html`<g>${Out(56, 118, 'f', 9)}${tx(70, 123, 'F₂', 'phv7-n')}</g>`}${i >= 3 && html`<g>${In(146, 118, 'f', 9)}${tx(158, 123, 'F₄', 'phv7-n')}</g>`}
        ${i >= 4 && html`<g className=${pop(true)}><path d="M208 94H296" stroke="var(--ink)" strokeWidth="3.2" /><path d="M238 82A18 18 0 1 1 246 111M254 105L245 111L255 117" className="phv7-ln phv7-v" strokeWidth="2.4" /><circle cx="252" cy="94" r="3.4" fill="var(--ink)" />
          ${Vec(208, 94, 0, -52, 'f', 3.6)}${Vec(296, 94, 0, 52, 'f', 3.6)}${Out(208, 94, 'v', 9)}${In(296, 94, 'v', 9)}${tx(216, 52, 'F₂', 'phv7-n')}${tx(290, 164, 'F₄', 'phv7-n')}${tx(192, 118, '2', 'phv7-n')}${tx(310, 84, '4', 'phv7-n')}${tx(276, 86, 'O', 'phv7-m phv7-i')}
          ${tx(204, 24, 'seen from below', 'phv7-g')}${Vec(200, 150, 44, 0, 'b', 2.4)}${tx(250, 155, 'B', 'phv7-k phv7-i')}</g>`}</svg></${Fr}>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 10: the torque at any angle, side view ── */
  function LoopAngle({ ar }) {
    const [a, setA] = useState(60), t = a * Math.PI / 180, s = Math.sin(t), c = Math.cos(t), X = 142, Y = 108, x2 = X - 62 * s, y2 = Y - 62 * c, x4 = X + 62 * s, y4 = Y + 62 * c;
    return html`<figure className="fig"><${Fr}>
      <svg className="phv7-svg" viewBox="0 0 330 216" role="img" aria-label=${'Side view of the loop: the normal A makes ' + a + ' degrees with B'}>
        ${Vec(X, Y, 160, 0, 'b', 3)}${tx(308, 113, 'B', 'phv7-k phv7-i')}
        <path d=${`M${x2.toFixed(1)} ${y2.toFixed(1)}L${x4.toFixed(1)} ${y4.toFixed(1)}`} stroke="var(--ink)" strokeWidth="4" />
        <path d=${`M${X} ${Y}H${x2.toFixed(1)}V${y2.toFixed(1)}`} fill="none" stroke="var(--pen)" strokeWidth="2.4" strokeDasharray="5 3" />
        <path d=${`M${X} ${Y}L${(X + 78 * c).toFixed(1)} ${(Y - 78 * s).toFixed(1)}`} stroke="var(--graphite)" strokeWidth="2" strokeDasharray="5 4" />${Vec(+(X + 60 * c).toFixed(1), +(Y - 60 * s).toFixed(1), 24 * c, -24 * s, 'f', 2.6)}${a > 8 && tx((X + 92 * c + 4).toFixed(1), (Y - 88 * s + 4).toFixed(1), 'A', 'phv7-n')}
        ${a > 14 && html`<path d=${`M${X + 32} ${Y}A32 32 0 0 0 ${(X + 32 * c).toFixed(1)} ${(Y - 32 * s).toFixed(1)}`} fill="none" stroke="var(--ink)" strokeWidth="1.5" />`}${a > 24 && tx((X + 46 * Math.cos(t / 2) - 3).toFixed(1), (Y - 46 * Math.sin(t / 2) + 6).toFixed(1), 'θ', 'phv7-m')}
        ${Vec(x2, y2, 0, -34, 'f', 3.6)}${Vec(x4, y4, 0, 34, 'f', 3.6)}${Out(+x2.toFixed(1), +y2.toFixed(1), 'v', 8)}${In(+x4.toFixed(1), +y4.toFixed(1), 'v', 8)}${tx((x2 - 26).toFixed(1), (y2 - 18).toFixed(1), 'F₂', 'phv7-n')}${tx((x4 + 10).toFixed(1), (y4 + 26).toFixed(1), 'F₄', 'phv7-n')}
        ${tx(8, 134, 'arm = b/2 · sin θ', 'phv7-r')}${tx(232, 20, 'plane to B:', 'phv7-g')}${tx(232, 38, (90 - a) + '°', 'phv7-g')}</svg>
      <${Rng} label="θ between B and the normal" val=${a + '°'} min="0" max="90" step="5" value=${a} onInput=${e => setA(+e.target.value)} />
      <p className="phv7-sum">τ = I A B sin θ = <em>${s.toFixed(2)} I A B</em></p></${Fr}>
      <${Cap} en=${a === 90 ? 'B is <b>parallel to the plane</b>: the arm is the full b/2 and the torque is <b>maximum</b>, IAB.' : a === 0 ? 'B is <b>perpendicular to the plane</b>: no arm, <b>zero torque</b>.' : 'θ is measured from the <b>normal</b> A, not from the plane.'}
        ar=${a === 90 ? 'المجال <b>موازي للمستوى</b>: الذراع كامل، والـ torque <b>أكبر ما يمكن</b>.' : a === 0 ? 'المجال <b>عمودي على المستوى</b>: مفيش ذراع، والـ torque <b>صفر</b>.' : 'الزاوية بتتقاس من <b>العمودي</b> A، مش من المستوى.'} showAr=${ar} />
      <${Reset} f=${() => setA(60)} /></figure>`;
  }

  /* ── section 11: Example 6.4, the magnetic moment of a coil ── */
  function Moment({ ar }) {
    const [N, setN] = useState(25), [I, setI] = useState(15), [cw, setCw] = useState(false), A = .054 * .085, mu = N * I * 1e-3 * A, ex = N === 25 && I === 15, d = cw ? 'M100 26H230V108H100Z' : 'M100 26V108H230V26Z';
    return html`<figure className="fig"><${Fr}>
      <svg className="phv7-svg" viewBox="0 0 330 136" role="img" aria-label=${'A coil with the current ' + (cw ? 'clockwise, moment into the page' : 'counterclockwise, moment out of the page')}>
        <g opacity=".5">${[44, 67, 90].map(y => html`<g key=${y}>${Vec(12, y, 300, 0, 'b', 1.8)}</g>`)}</g>${tx(302, 36, 'B', 'phv7-k phv7-i')}
        <path d=${d} fill="none" stroke="var(--ink)" strokeWidth=${2 + N / 10} />${Flow(d, 1.1)}
        ${(cw ? In : Out)(155, 67, 'v', 13)}${tx(174, 73, 'μ', 'phv7-r')}${tx(165, 18, '8.50 cm', 'phv7-m')}${tx(238, 114, '5.40 cm')}${tx(165, 130, cw ? 'μ into the page' : 'μ out of the page', 'phv7-m phv7-r')}</svg>
      <${Tabs} label="Direction of the current" items=${[[false, 'Counterclockwise'], [true, 'Clockwise']]} v=${cw} set=${setCw} />
      <${Rng} label="Turns N" val=${N} min="1" max="50" step="1" value=${N} onInput=${e => setN(+e.target.value)} />
      <${Rng} label="Current I" val=${I + ' mA'} min="5" max="30" step="5" value=${I} onInput=${e => setI(+e.target.value)} />
      <p className="phv7-sum">μ = N I A = <em>${sci(mu)} A·m²</em><br/>τ = μ B = <em>${sci(mu * .35)} N·m</em></p></${Fr}>
      <${Cap} en=${(ex ? 'Example 6.4: B = 0.350 T parallel to the plane, so θ = 90°. ' : 'A = 4.59 × 10⁻³ m², B = 0.350 T. ') + 'Curl the right hand with the current: the <b>thumb is μ</b> ‡.'}
        ar=${(ex ? 'مثال 6.4: المجال موازي للمستوى، يبقى الزاوية 90. ' : 'نفس المساحة ونفس المجال بتوع المثال. ') + 'لف إيدك اليمين مع التيار: <b>الإبهام هو μ</b> ‡.'} showAr=${ar} />
      <${Reset} f=${() => { setN(25); setI(15); setCw(false); }} /></figure>`;
  }

  Object.assign(window.FIGS = window.FIGS || {}, { 'ph-bar-magnet': Magnet, 'ph-force-angle': Angle, 'ph-vb-directions': Directions, 'ph-electric-magnetic': EvsB, 'ph-wire-deflects': Deflect, 'ph-wire-angle': WireAngle, 'ph-orbit': Orbit, 'ph-loop-forces': LoopForces, 'ph-loop-angle': LoopAngle, 'ph-coil-moment': Moment });
})();

/* ── part L8 ── */
/* ── part L8 ── */
// Physics visuals, Lecture 8 (sources of the magnetic field, the solenoid): field of a solenoid and its direction, B = μ0 N I / L, a moving charge, a current element and the sum along a straight wire,
// the 1/r field of a long wire, two parallel wires, Examples 7.3, 7.4 and 7.6, the axis of a loop, and question 4 of the book's Sheet 7. Conventions as in the book:
// a dot is a current or a field that comes out of the page, a cross goes into the page. The moving dots are positive charge (conventional current).
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar } = window.FIGKIT;
  const CSS = `
.phv8-svg{ display:block; width:100%; height:auto; max-width:460px !important; margin:0 auto; }
.phv8-svg text{ fill:var(--ink); font-family:var(--body); font-size:15px; } .phv8-svg text.phv8-m{ text-anchor:middle; } .phv8-svg text.phv8-e{ text-anchor:end; }
.phv8-svg text.phv8-k{ fill:var(--fig-k); font-weight:700; } .phv8-svg text.phv8-r{ fill:var(--pen); font-weight:700; } .phv8-svg text.phv8-g{ fill:var(--graphite); } .phv8-svg text.phv8-i{ font-style:italic; }
.phv8-w{ fill:none; stroke:var(--ink); stroke-width:1.8; stroke-linejoin:round; }
.phv8-th{ fill:none; stroke:var(--graphite); stroke-width:1.4; } .phv8-ds{ stroke-dasharray:5 4; }
.phv8-cu{ fill:none; stroke:color-mix(in srgb, var(--ink) 62%, var(--paper)); stroke-width:7; stroke-linejoin:round; stroke-linecap:round; }
.phv8-bl{ fill:none; stroke:var(--fig-k); stroke-width:2; }
.phv8-fl{ fill:none; stroke:var(--pen); stroke-width:5; stroke-linecap:round; stroke-dasharray:0 16; animation:phv8-run 1s linear infinite; }
@keyframes phv8-run{ from{ stroke-dashoffset:16; } to{ stroke-dashoffset:0; } }
.phv8-box{ max-width:460px; margin:0 auto; color:var(--ink); }
.phv8-sum{ margin:8px 0 0; text-align:center; font-weight:700; font-size:.94rem; line-height:1.45; color:var(--ink); } .phv8-sum em{ font-style:normal; color:var(--fig-k); } .phv8-sum em.phv8-x{ color:var(--pen); }
.phv8-rg{ display:grid; grid-template-columns:1fr auto; gap:0 10px; align-items:center; margin:8px 0 0; font-size:.88rem; line-height:1.3; color:var(--ink); }
.phv8-rg input{ grid-column:1 / -1; width:100%; margin:0; min-height:28px; accent-color:var(--fig-s); } .phv8-rg b{ white-space:nowrap; }
.phv8-tabs{ display:grid; grid-auto-flow:column; grid-auto-columns:minmax(0,1fr); gap:6px; margin:8px 0 0; }
.phv8-tabs button{ font:700 .84rem/1.2 var(--body); min-height:36px; padding:5px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.phv8-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
@media (prefers-reduced-motion: reduce){ .phv8-fl{ animation:none; } }
`;
  if (!document.getElementById('phv8-css')) { const s = document.createElement('style'); s.id = 'phv8-css'; s.textContent = CSS; document.head.appendChild(s); }

  const C = { k: 'var(--fig-k)', r: 'var(--pen)', i: 'var(--ink)', g: 'var(--graphite)' };
  const tx = (x, y, s, c) => html`<text x=${x} y=${y} className=${c || ''}>${s}</text>`;
  // an arrow from (x, y) with components (dx, dy) in screen pixels
  const Vec = (x, y, dx, dy, c = 'k', w = 3) => { const L = Math.hypot(dx, dy); if (L < 1) return null; const h = Math.min(Math.max(9, w * 2.2), L * .6);
    return html`<g transform=${`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(Math.atan2(dy, dx) * 180 / Math.PI).toFixed(1)})`} fill="none" stroke=${C[c]} strokeWidth=${w} strokeLinecap="round" strokeLinejoin="round"><path d=${`M0 0H${L.toFixed(1)}M${(L - h).toFixed(1)} ${(-h * .62).toFixed(1)}L${L.toFixed(1)} 0L${(L - h).toFixed(1)} ${(h * .62).toFixed(1)}`} /></g>`; };
  // out of the page (dot) or into the page (cross)
  const Sym = (x, y, out, c = 'r', r = 9) => html`<g><circle cx=${x} cy=${y} r=${r} fill="var(--paper)" stroke=${C[c]} strokeWidth="2" />${out ? html`<circle cx=${x} cy=${y} r=${r * .36} fill=${C[c]} />` : html`<path d=${`M${x - r * .5} ${y - r * .5}l${r} ${r}M${x + r * .5} ${y - r * .5}l${-r} ${r}`} stroke=${C[c]} strokeWidth="2" strokeLinecap="round" />`}</g>`;
  // an open arrow head at (x, y), pointing at the angle a (degrees, clockwise on the screen)
  const Head = (x, y, a, c = 'k', w = 2.2) => html`<path d="M-6 -5L2 0L-6 5" fill="none" stroke=${C[c]} strokeWidth=${w} strokeLinecap="round" strokeLinejoin="round" transform=${`translate(${x} ${y}) rotate(${a})`} />`;
  const Dot = (x, y) => html`<circle cx=${x} cy=${y} r="4" fill="var(--ink)" />`;
  const Flow = (d, k = 1) => html`<path d=${d} className="phv8-fl" style=${{ animationDuration: (1 / k).toFixed(2) + 's' }} />`;
  const Wire = d => html`<path d=${d} className="phv8-cu" />`;
  const Rng = ({ label, val, ...p }) => html`<label className="phv8-rg"><span>${label}</span><b>${val}</b><input type="range" onChange=${() => {}} aria-label=${label} ...${p} /></label>`;
  const Tabs = ({ items, v, set, label }) => html`<div className="phv8-tabs" role="group" aria-label=${label}>${items.map(([k, t]) => html`<button key=${String(k)} aria-pressed=${String(v === k)} onClick=${() => set(k)}>${t}</button>`)}</div>`;
  const Reset = ({ f }) => html`<div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${f}>↻ Reset</button></div>`;
  const Fr = ({ children }) => html`<div className="fig-stage"><div className="phv8-box" dir="ltr">${children}</div></div>`;
  const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  const sci = (x, d = 2) => { const [m, e] = x.toExponential(d).split('e'); return m + ' × 10' + [...String(+e)].map(c => SUP[c]).join(''); };
  const MU = 4e-7 * Math.PI;

  /* ── section 1: the coil, its field lines, the cut view of the book, the right hand ── */
  function Solenoid({ ar }) {
    const steps = [
      { en: 'A <b>solenoid</b>: a cylindrical coil of wire. When a current flows through it, it acts as a <b>magnet</b>.', ar: 'الـ <b>solenoid</b>: سلك ملفوف على شكل أسطوانة. لما يمر فيه تيار بيشتغل <b>كمغناطيس</b>.' },
      { en: 'Cut it along its length. Inside, the lines are straight, parallel and close: a <b>strong, uniform</b> field. They spread at the ends and return outside.', ar: 'اقطعه بالطول. جوه الخطوط مستقيمة ومتوازية وقريبة: مجال <b>قوي ومنتظم</b>. وعند الطرفين بتتفرد وترجع من بره.' },
      { en: 'The book\'s cut view. Current <b>into</b> the page (×) on the left, <b>out</b> (dot) on the right: B inside points <b>down</b>. Outside, B = 0.', ar: 'رسمة القطاع في الكتاب. التيار <b>داخل</b> الصفحة على الشمال (×) و <b>طالع</b> على اليمين (نقطة): المجال جوه <b>لتحت</b>، وبره صفر.' },
      { en: '<b>Right hand:</b> curl your fingers with the current round one turn. The thumb points along B inside: down.', ar: '<b>اليد اليمين:</b> لفّ صوابعك مع التيار في لفة واحدة. الإبهام بيشاور على المجال جوه: لتحت.' }
    ];
    const [i, ctl] = useSteps(steps.length, 5200);
    const xs = Array.from({ length: 11 }, (_, k) => 82 + k * 15), ys = Array.from({ length: 8 }, (_, k) => 26 + k * 22);
    const front = xs.map(x => `M${x} 62C${x - 12} 82 ${x - 6} 122 ${x + 7} 142`).join(''), back = xs.slice(0, -1).map(x => `M${x + 7} 142C${x + 20} 122 ${x + 26} 82 ${x + 15} 62`).join('');
    const loops = ['M95 90H235C284 90 292 40 235 34H95C38 40 46 90 95 90Z', 'M95 96H235C312 96 326 14 235 11H95C4 14 18 96 95 96Z'];
    return html`<figure className="fig"><${Fr}>
      <svg className="phv8-svg" viewBox="0 0 330 206" role="img" aria-label=${['A coil of wire: the current goes down the front of each turn', 'Field lines of a solenoid: straight inside from left to right, closing outside', 'Cut view: crosses on the left, dots on the right, field inside points down, zero outside', 'One turn of the solenoid with the direction of the current and the thumb pointing down'][i]}>
        ${i === 0 && html`<g><path d=${back} fill="none" stroke="var(--graphite)" strokeWidth="3" opacity=".45" /><path d=${front} fill="none" stroke="var(--ink)" strokeWidth="4.4" strokeLinecap="round" /><path d="M34 190V62H82M239 142H290V190" fill="none" stroke="var(--ink)" strokeWidth="4.4" strokeLinejoin="round" />
          ${Flow('M34 190V62H82', .9)}${Flow(front, .9)}${Flow('M239 142H290V190', .9)}
          ${Vec(16, 150, 0, -34, 'r')}${tx(12, 170, 'I', 'phv8-r phv8-i')}${Vec(312, 146, 0, 34, 'r')}${tx(308, 140, 'I', 'phv8-r phv8-i')}${tx(160, 34, 'cylindrical coil of wire', 'phv8-m')}${tx(160, 182, 'N turns', 'phv8-m phv8-g')}</g>`}
        ${i === 1 && html`<g>${loops.map((d, j) => html`<g key=${j}><path d=${d} className="phv8-bl" /><path d=${d} className="phv8-bl" transform="translate(0 206) scale(1 -1)" /></g>`)}<path d="M6 103H324" className="phv8-bl" />
          ${[90, 96, 103, 110, 116].map((y, j) => html`<g key=${y}>${Head(150 + (j % 2) * 26, y, 0)}</g>`)}${[34, 11, 172, 195].map(y => html`<g key=${y}>${Head(165, y, 180)}</g>`)}
          ${xs.map(x => html`<g key=${x}>${Sym(x + 8, 74, true, 'r', 6.5)}${Sym(x + 8, 132, false, 'r', 6.5)}</g>`)}${tx(308, 60, 'B', 'phv8-k phv8-i')}</g>`}
        ${i >= 2 && html`<g opacity=${i === 3 ? .35 : 1}>${ys.map(y => html`<g key=${y}><path d=${`M98 ${y}L212 ${y}`} stroke="var(--faint)" strokeWidth="1.4" />${Sym(98, y, false, 'r', 8)}${Sym(212, y, true, 'r', 8)}</g>`)}</g>`}
        ${i === 2 && html`<g>${[126, 155, 184].map(x => html`<g key=${x}>${Vec(x, 34, 0, 136, 'k', 3.4)}</g>`)}${tx(164, 108, 'B', 'phv8-k phv8-i')}${tx(40, 96, 'B = 0', 'phv8-m')}${tx(40, 115, 'outside', 'phv8-m phv8-g')}${tx(274, 96, 'B = 0', 'phv8-m')}${tx(274, 115, 'outside', 'phv8-m phv8-g')}</g>`}
        ${i === 3 && html`<g><path d="M98 92C98 62 212 62 212 92" fill="none" stroke="var(--pen)" strokeWidth="4" strokeDasharray="7 5" /><path d="M212 92C212 122 98 122 98 92" fill="none" stroke="var(--pen)" strokeWidth="4.6" />
          ${Head(158, 69.5, 0, 'r', 3.4)}${Head(152, 114.5, 180, 'r', 3.4)}${Vec(155, 92, 0, 92, 'k', 5.5)}${Sym(98, 92, false, 'r', 9)}${Sym(212, 92, true, 'r', 9)}
          ${tx(224, 74, 'fingers:', 'phv8-r')}${tx(228, 112, 'with I', 'phv8-r')}${tx(170, 180, 'thumb: B', 'phv8-k')}${tx(4, 74, 'behind', 'phv8-g')}${tx(4, 130, 'in front', 'phv8-g')}</g>`}
      </svg></${Fr}>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 1: B = μ0 (N / L) I with sliders ── */
  function Calc({ ar }) {
    const [N, setN] = useState(500), [L, setL] = useState(10), [I, setI] = useState(4), n = N / (L / 100), B = MU * n * I, w = L * 5.6, x0 = 165 - w / 2, k = N / 50, exam = N === 500 && L === 10 && I === 4;
    return html`<figure className="fig"><${Fr}>
      <svg className="phv8-svg" viewBox="0 0 330 84" role="img" aria-label=${`Solenoid of ${N} turns on ${L} cm with ${I} A: field ${(B * 1000).toFixed(1)} mT`}>
        ${Array.from({ length: k }, (_, j) => html`<ellipse key=${j} cx=${(x0 + (k > 1 ? j * w / (k - 1) : 0)).toFixed(1)} cy="32" rx="5" ry="25" fill="none" stroke="var(--ink)" strokeWidth="1.7" />`)}
        ${Vec(Math.max(4, x0 - 26), 32, Math.min(322, w + 52), 0, 'k', 2 + B * 90)}
        <path d=${`M${x0} 62v10M${x0 + w} 62v10M${x0} 67H${x0 + w}`} className="phv8-th" /><rect x="136" y="60" width="58" height="16" fill="var(--paper-2)" />${tx(165, 74, L + ' cm', 'phv8-m')}</svg>
      <${Rng} label="Turns N (1 ring = 50)" val=${N} min="100" max="1000" step="50" value=${N} onInput=${e => setN(+e.target.value)} />
      <${Rng} label="Length L" val=${(L / 100).toFixed(2) + ' m'} min="10" max="50" step="5" value=${L} onInput=${e => setL(+e.target.value)} />
      <${Rng} label="Current I" val=${I.toFixed(1) + ' A'} min="0.5" max="5" step="0.5" value=${I} onInput=${e => setI(+e.target.value)} />
      <p className="phv8-sum">n = N / L = ${Math.round(n)} turns/m<br/>B = μ₀ n I = <em>${(B * 1000).toFixed(1)} mT</em></p></${Fr}>
      <${Cap} en=${exam ? 'The exam question: 500 turns, 0.1 m, 4 A gives <b>25 mT</b>. Now double one thing at a time.' : 'Twice <b>N</b> or twice <b>I</b>: twice B. Twice <b>L</b> with the same turns: half of B. The radius is not in the formula.'}
        ar=${exam ? 'سؤال الامتحان: 500 لفة و <bdi dir="ltr">0.1 m</bdi> و <bdi dir="ltr">4 A</bdi> بيدّوا <b><bdi dir="ltr">25 mT</bdi></b>. دلوقتي ضاعف حاجة واحدة كل مرة.' : 'ضعف <b>N</b> أو ضعف <b>I</b> بيدّي ضعف المجال. وضعف <b>L</b> بنفس اللفات بيدّي النص. ونصف القطر مش في القانون.'} showAr=${ar} />
      <${Reset} f=${() => { setN(500); setL(10); setI(4); }} /></figure>`;
  }

  /* ── section 4: the field of a moving charge, seen from the side and from behind ── */
  function Moving({ ar }) {
    const [view, setView] = useState('side'), [pos, setPos] = useState(true), [f, setF] = useState(90), a = f * Math.PI / 180, s = Math.sin(a), x = 165 + 88 * Math.cos(a), y = 128 - 88 * s, zero = f === 0 || f === 180;
    const Q = (cx, cy) => html`<g><circle cx=${cx} cy=${cy} r="13" fill=${`color-mix(in srgb, ${pos ? C.r : C.k} 26%, var(--paper))`} stroke=${pos ? C.r : C.k} strokeWidth="2" /><path d=${`M${cx - 6} ${cy}h12${pos ? `M${cx} ${cy - 6}v12` : ''}`} stroke="var(--ink)" strokeWidth="2.2" /></g>`;
    return html`<figure className="fig"><${Fr}>
      <${Tabs} label="Point of view" items=${[['side', 'From the side'], ['back', 'From behind']]} v=${view} set=${setView} />
      <svg className="phv8-svg" viewBox="0 0 330 176" role="img" aria-label=${view === 'side' ? `A charge moves to the right. At P, ${f} degrees from the velocity, the field is ${zero ? 'zero' : pos ? 'out of the page' : 'into the page'}` : 'Seen from behind, the field lines are circles around the line of motion'}>
        ${view === 'side' ? html`<g><path d="M10 128H320" className="phv8-th phv8-ds" /><path d=${`M165 128L${x.toFixed(1)} ${y.toFixed(1)}`} className="phv8-w" />
          ${!zero && f !== 180 && html`<path d=${`M195 128A30 30 0 0 0 ${(165 + 30 * Math.cos(a)).toFixed(1)} ${(128 - 30 * s).toFixed(1)}`} fill="none" stroke="var(--graphite)" strokeWidth="1.8" />`}
          ${Vec(178, 128, 48, 0, 'r')}${tx(214, 148, 'v', 'phv8-r phv8-i')}${Q(165, 128)}${tx(150, 162, 'source point', 'phv8-m phv8-g')}
          ${zero ? html`<g>${Dot(x, y)}${tx(x, y - 12, 'B = 0', 'phv8-m phv8-r')}</g>` : html`<g>${Sym(x, y, pos, 'k', 6 + 7 * s)}</g>`}${tx(x + (f > 90 ? -20 : 20), y + 5 + (zero ? 18 : 0), 'P', 'phv8-m')}</g>`
        : html`<g>${[26, 50, 74].map(r => html`<g key=${r}><circle cx="110" cy="88" r=${r} className="phv8-bl" />${Head(110, 88 - r, pos ? 0 : 180)}${Head(110, 88 + r, pos ? 180 : 0)}</g>`)}${Sym(110, 88, false, pos ? 'r' : 'i', 10)}
          ${tx(206, 60, (pos ? '+' : '−') + ' charge goes')}${tx(206, 79, 'away from you')}${tx(206, 108, 'B: ' + (pos ? 'clockwise' : 'counter-'), 'phv8-k')}${!pos && tx(206, 127, 'clockwise ‡', 'phv8-k')}</g>`}</svg>
      <${Tabs} label="Sign of the charge" items=${[[true, '+ charge'], [false, '− charge']]} v=${pos} set=${setPos} />
      ${view === 'side' && html`<${Rng} label="Angle φ between v and r" val=${f + '°'} min="0" max="180" step="15" value=${f} onInput=${e => setF(+e.target.value)} />`}
      <p className="phv8-sum">${view === 'side' ? html`sin φ = ${s.toFixed(2)}: <em className=${zero ? 'phv8-x' : ''}>${zero ? 'no field here' : `${Math.round(s * 100)}% of the largest B`}</em>` : 'circles centered on the line of v'}</p></${Fr}>
      <${Cap} en=${view === 'side' ? (zero ? 'P is on the line of motion: sin φ = 0, so <b>B = 0</b>, in front of the charge and behind it.' : 'B is perpendicular to the plane of r and v: here ' + (pos ? '<b>out of the page</b>' : '<b>into the page</b> ‡') + '. It is largest at the side, φ = 90°.') : 'Right thumb along v of a <b>+</b> charge, the fingers curl with the field lines. For a − charge the direction is opposite ‡.'}
        ar=${view === 'side' ? (zero ? 'النقطة P على خط الحركة: الـ sin بصفر، يبقى <b>المجال صفر</b>، قدام الشحنة ووراها.' : 'المجال عمودي على مستوى r و v: هنا ' + (pos ? '<b>طالع من الصفحة</b>' : '<b>داخل الصفحة</b> ‡') + '. وأكبر قيمة من الجنب، لما الزاوية 90.') : 'إبهام اليمين مع سرعة الشحنة <b>الموجبة</b>، والصوابع بتلف مع خطوط المجال. والسالبة بالعكس ‡.'} showAr=${ar} />
      <${Reset} f=${() => { setView('side'); setPos(true); setF(90); }} /></figure>`;
  }

  /* ── sections 5 and 6: one element of a straight wire, then the whole wire ── */
  function Element({ ar }) {
    const [m, setM] = useState('one'), [y, setY] = useState(60), [k, setK] = useState(1), one = m === 'one', px = one ? 100 : 100 / k, P = 90 + px, ey = 116 - y, share = Math.pow(1 + (y / 100) ** 2, -1.5), all = k / Math.sqrt(1 + k * k);
    return html`<figure className="fig"><${Fr}>
      <${Tabs} label="Part of the wire" items=${[['one', 'One element'], ['all', 'Whole wire']]} v=${m} set=${setM} />
      <svg className="phv8-svg" viewBox="0 0 330 232" role="img" aria-label=${one ? 'An element of a vertical wire and the field it makes at P, into the page' : 'A straight wire of length 2a and the point P at the distance x'}>
        <path d="M90 116H318" className="phv8-th phv8-ds" />${Wire('M90 16V216')}${Flow('M90 216V16', .9)}
        ${Vec(62, 204, 0, -40, 'r')}${tx(44, 188, 'I', 'phv8-r phv8-i')}${tx(74, 22, 'a', 'phv8-e phv8-i')}${tx(74, 222, '−a', 'phv8-e phv8-i')}${tx(76, 121, 'O', 'phv8-e')}
        ${one && html`<g><path d=${`M90 ${ey}L${P} 116`} stroke="var(--fig-k)" strokeWidth="2.4" /><path d=${`M90 ${ey + 9}V${ey - 9}`} stroke="var(--fig-k)" strokeWidth="9" />${tx(76, ey + (Math.abs(y) < 16 ? -12 : 5), 'dl', 'phv8-e phv8-k phv8-i')}${tx(98 + px / 2, 116 - y / 2 + (y >= 0 ? -10 : 22), 'r', 'phv8-k phv8-i')}</g>`}
        ${tx(90 + px / 2, y < 0 && one ? 108 : 134, 'x', 'phv8-m phv8-i')}${Sym(P, 116, false, 'k', one ? 5 + 7 * share : 11)}${tx(P + 16, 108, 'P', '')}
        ${tx(214, 154, one ? 'dB: into the' : 'B: into the', 'phv8-k')}${tx(214, 173, 'page at P', 'phv8-k')}</svg>
      ${one ? html`<${Rng} label="Height y of the element" val=${(y / 100).toFixed(1) + ' x'} min="-80" max="80" step="20" value=${y} onInput=${e => setY(+e.target.value)} />` : html`<${Rng} label="Half length a" val=${k + ' x'} min="0.5" max="5" step="0.5" value=${k} onInput=${e => setK(+e.target.value)} />`}
      <p className="phv8-sum">${one ? html`dB = <em>${Math.round(share * 100)}%</em> of the dB at y = 0` : html`B = <em>${(all * 100).toFixed(1)}%</em> of μ₀I / (2πx)`}</p></${Fr}>
      <${Cap} en=${one ? 'One element makes a small dB. Slide it: far elements give less (bigger r, smaller sin φ), but <b>every dB at P goes into the page</b>, so they simply add.' : 'The whole wire of length 2a. When the wire is long compared with x, the answer becomes <b>μ₀I / (2πx)</b>.'}
        ar=${one ? 'كل جزء بيعمل dB صغيرة. حرّكه: البعيد بيدّي أقل، لكن <b>كل الـ dB عند P داخلة الصفحة</b>، فبنجمعهم على طول.' : 'السلك كله وطوله 2a. لما السلك يبقى طويل بالنسبة للمسافة x، الناتج بيبقى: <span class="ltr">B = μ₀I / (2πx)</span>'} showAr=${ar} />
      <${Reset} f=${() => { setM('one'); setY(60); setK(1); }} /></figure>`;
  }

  /* ── section 6: the field near a long straight wire, seen along the wire, and the 1/r graph ── */
  function LongWire({ ar }) {
    const [out, setOut] = useState(true), [I, setI] = useState(5), [r, setR] = useState(1), B = .2 * I / r, X = v => 206 + v * 20, Y = b => 158 - b * 1.3, px = 82 + r * 14;
    const curve = Array.from({ length: 41 }, (_, j) => { const v = 1 + j * .1; return `${j ? 'L' : 'M'}${X(v).toFixed(1)} ${Y(20 * I / v / 2).toFixed(1)}`; }).join('');
    return html`<figure className="fig"><${Fr}>
      <svg className="phv8-svg" viewBox="0 0 330 184" role="img" aria-label=${`A wire seen from its end, current ${out ? 'out of' : 'into'} the page, field lines are circles, and the graph of B against r`}>
        ${[1, 2, 3, 4, 5].map(v => html`<g key=${v}><circle cx="82" cy="88" r=${v * 14} fill="none" stroke="var(--fig-k)" strokeWidth=${(3.2 / Math.sqrt(v)).toFixed(2)} opacity=".6" /></g>`)}
        ${[3, 5].map(v => html`<g key=${v}>${Head(82, 88 - v * 14, out ? 180 : 0)}${Head(82, 88 + v * 14, out ? 0 : 180)}</g>`)}
        <path d=${`M82 88H${px}`} className="phv8-w" />${Sym(82, 88, out, 'r', 8)}${Dot(px, 88)}${Vec(px, 88, 0, (out ? -1 : 1) * (12 + 44 / r), 'k', 3.4)}
        ${tx(82, 180, 'wire end-on', 'phv8-m phv8-g')}
        <path d="M206 166V14M200 24L206 14L212 24" className="phv8-w" /><path d="M200 158H324M314 152l10 6l-10 6" className="phv8-w" />${tx(214, 22, 'B', 'phv8-i')}${tx(312, 178, 'r', 'phv8-i')}
        <path d=${curve} fill="none" stroke="var(--fig-k)" strokeWidth="3" /><path d=${`M${X(r)} 158V${Y(B * 50).toFixed(1)}`} stroke="var(--pen)" strokeWidth="1.8" strokeDasharray="4 3" /><circle cx=${X(r)} cy=${Y(B * 50).toFixed(1)} r="5" fill="var(--pen)" />
        ${[1, 2, 4].map(v => html`<g key=${v}>${tx(X(v), 178, v, 'phv8-m')}</g>`)}</svg>
      <${Tabs} label="Direction of the current" items=${[[true, 'I out of the page'], [false, 'I into the page']]} v=${out} set=${setOut} />
      <${Tabs} label="Current" items=${[[5, 'I = 5 A'], [10, 'I = 10 A']]} v=${I} set=${setI} />
      <${Rng} label="Distance r" val=${r.toFixed(1) + ' cm'} min="1" max="5" step="0.5" value=${r} onInput=${e => setR(+e.target.value)} />
      <p className="phv8-sum">B = 2 × 10⁻⁷ × ${I} / ${(r / 100).toFixed(3)} = <em>${sci(2e-5 * I / r)} T</em></p></${Fr}>
      <${Cap} en="The lines are closed circles around the wire. <b>Twice the distance, half the field</b> (1/r, not 1/r²). Right thumb along I, the fingers curl with B." ar="الخطوط دواير مقفولة حوالين السلك. <b>ضعف المسافة يعني نص المجال</b>، مش الربع. إبهام اليمين مع التيار والصوابع بتلف مع B." showAr=${ar} />
      <${Reset} f=${() => { setOut(true); setI(5); setR(1); }} /></figure>`;
  }

  /* ── section 7: two parallel wires (Example 7.7) ── */
  function Parallel({ ar }) {
    const [same, setSame] = useState(true), [a, setA] = useState(5), [b, setB] = useState(8), F = 2e-6 * a * b, len = 14 + 24 * Math.sqrt(F / 2e-4), s = same ? 1 : -1;
    const up = 'V12', dn = 'V152', w1 = 'M108 152' + up, w2 = same ? 'M222 152' + up : 'M222 12' + dn;
    return html`<figure className="fig"><${Fr}>
      <${Tabs} label="Directions of the currents" items=${[[true, 'Same direction'], [false, 'Opposite']]} v=${same} set=${setSame} />
      <svg className="phv8-svg" viewBox="0 0 330 184" role="img" aria-label=${`Two vertical wires 10 cm apart with currents in ${same ? 'the same direction: they attract' : 'opposite directions: they repel'}`}>
        ${Wire('M108 152V12')}${Wire('M222 152V12')}${Flow(w1, a / 5)}${Flow(w2, b / 5)}
        ${Vec(108, 82, s * len, 0, 'k', 4)}${Vec(222, 82, -s * len, 0, 'k', 4)}${tx(108 + s * 24, 72, 'F₁', 'phv8-m phv8-k')}${tx(222 - s * 24, 72, 'F₂', 'phv8-m phv8-k')}
        ${Sym(108, 122, same, 'i', 10)}${Sym(222, 122, false, 'i', 10)}${tx(92, 127, 'B₂', 'phv8-e')}${tx(238, 127, 'B₁')}
        ${Vec(88, 48, 0, -30, 'r')}${tx(76, 40, 'I₁', 'phv8-e phv8-r')}${same ? Vec(242, 48, 0, -30, 'r') : Vec(242, 18, 0, 30, 'r')}${tx(256, 40, 'I₂', 'phv8-r')}
        <path d="M108 160v10M222 160v10M108 165H222" className="phv8-th" /><rect x="136" y="156" width="58" height="18" fill="var(--paper-2)" />${tx(165, 171, '10 cm', 'phv8-m')}</svg>
      <${Rng} label="Current I₁" val=${a + ' A'} min="1" max="10" step="1" value=${a} onInput=${e => setA(+e.target.value)} />
      <${Rng} label="Current I₂" val=${b + ' A'} min="1" max="10" step="1" value=${b} onInput=${e => setB(+e.target.value)} />
      <p className="phv8-sum">B₁ = ${sci(2e-6 * a, 1)} T, B₂ = ${sci(2e-6 * b, 1)} T<br/>F / l = <em>${sci(F, 1)} N/m</em> on <em>each</em> wire</p></${Fr}>
      <${Cap} en=${same ? 'Currents in the <b>same</b> direction: the wires <b>attract</b>. The two fields can differ, but the two forces are equal and opposite.' : 'Currents in <b>opposite</b> directions: the wires <b>repel</b>, with the same size of force on each.'}
        ar=${same ? 'التيارين في <b>نفس</b> الاتجاه: السلكين <b>بيتجاذبوا</b>. المجالين ممكن يختلفوا، لكن القوتين متساويتين وعكس بعض.' : 'التيارين <b>عكس</b> بعض: السلكين <b>بيتنافروا</b>، والقوة نفس المقدار على الاتنين.'} showAr=${ar} />
      <${Reset} f=${() => { setSame(true); setA(5); setB(8); }} /></figure>`;
  }

  /* ── section 8: Example 7.3, three wires and the field at the origin ── */
  function Three({ ar }) {
    const steps = [
      { en: 'Example 7.3. Three long wires, I = 20 A. Find B at the origin. Take the wires one by one, <b>direction first</b>.', ar: 'مثال 7.3. تلات أسلاك طويلة و <bdi dir="ltr">I = 20 A</bdi>. عايزين المجال عند نقطة الأصل. خد سلك سلك، و <b>الاتجاه الأول</b>.' },
      { en: 'Wire 1 is above the origin, current to the right: B<sub>1</sub> goes <b>into</b> the page. Size: 4I / 2 = 2I.', ar: 'سلك 1 فوق الأصل وتياره يمين: مجاله <b>داخل</b> الصفحة. والمقدار: <span class="ltr">4I / 2 = 2I</span>' },
      { en: 'Wire 2 is below, current to the left: also <b>into</b> the page. Size: 2I / 1 = 2I.', ar: 'سلك 2 تحت الأصل وتياره شمال: برضه <b>داخل</b> الصفحة. والمقدار: <span class="ltr">2I / 1 = 2I</span>' },
      { en: 'Wire 3 is below, current to the right: <b>out of</b> the page. Size: 3I / 3 = I. This one is subtracted.', ar: 'سلك 3 تحت الأصل وتياره يمين: <b>طالع</b> من الصفحة، فده اللي بنطرحه. والمقدار: <span class="ltr">3I / 3 = I</span>' },
      { en: '2I + 2I − I = 3I. B = 2 × 10<sup>−7</sup> × 3 × 20 = <b>1.2 × 10<sup>−5</sup> T into the page</b>.', ar: 'المجموع لجوه الصفحة: <span class="ltr">2I + 2I − I = 3I</span><span class="ltr">B = 2 × 10<sup>−7</sup> × 3 × 20 = 1.2 × 10<sup>−5</sup> T</span>' }
    ];
    const [i, ctl] = useSteps(steps.length, 5200), Y = y => 88 - y * 33;
    const W = [[2, 1, '4I', '2I', false], [-1, -1, '2I', '2I', false], [-3, 1, '3I', 'I', true]];
    return html`<figure className="fig"><${Fr}>
      <svg className="phv8-svg" viewBox="0 0 330 222" role="img" aria-label="Three horizontal wires at y = 2, minus 1 and minus 3 metres, with the field each one makes at the origin">
        <path d="M110 216V6M104 16L110 6L116 16" className="phv8-th" /><path d="M10 88H206M196 82l10 6l-10 6" className="phv8-th" />${tx(120, 14, 'y', 'phv8-i')}${tx(196, 110, 'x', 'phv8-i')}
        ${W.map(([y, d, lab, f, out], j) => { const on = i === j + 1, done = i > j; return html`<g key=${j} opacity=${i === 0 || on || i === 4 ? 1 : .45}>${Wire(`M16 ${Y(y)}H200`)}${Flow(d > 0 ? `M16 ${Y(y)}H200` : `M200 ${Y(y)}H16`, 1.1)}${Head(56, Y(y) - 12, d > 0 ? 0 : 180, 'r', 3)}${tx(22, Y(y) - 8, lab, 'phv8-r')}${tx(116, Y(y) + 19, 'y = ' + (y < 0 ? '−' + -y : y))}
          ${on && html`<path d=${`M110 ${Y(y)}V88`} stroke="var(--pen)" strokeWidth="2.4" strokeDasharray="5 4" />`}
          ${done && html`<g>${Sym(226, Y(y), out, 'k', 10)}${tx(244, Y(y) + 5, (out ? '− ' : '+ ') + f, 'phv8-k')}</g>`}</g>`; })}
        ${i === 0 || i === 4 ? null : Sym(110, 88, W[i - 1][4], 'k', 9)}${i === 4 && Sym(110, 88, false, 'k', 13)}${i === 0 && Dot(110, 88)}
        ${i >= 1 && tx(214, 47, i === 4 ? 'total: 3I' : 'at the origin', 'phv8-g')}</svg></${Fr}>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 8: Example 7.6, where the two fields cancel. Sizes in units of μ0 I / (2π d) ── */
  function Cancel({ ar }) {
    const [k, setK] = useState(4), b1 = 12 / k, b2 = 60 / (12 - k), x = 40 + k * 20.5, eq = k === 2, S = 6.4;
    return html`<figure className="fig"><${Fr}>
      <svg className="phv8-svg" viewBox="0 0 330 184" role="img" aria-label=${`Two wires with currents I and 5I into the page. At r = ${k}/12 of d the fields are ${b1.toFixed(1)} and ${b2.toFixed(1)}`}>
        <path d="M40 88H286" className="phv8-th phv8-ds" />${Sym(40, 88, false, 'r', 11)}${Sym(286, 88, false, 'r', 16)}${tx(40, 66, 'I', 'phv8-m phv8-r')}${tx(286, 62, '5I', 'phv8-m phv8-r')}
        ${Vec(x, 88, 0, b1 * S, 'i', 4)}${Vec(x, 88, 0, -b2 * S, 'k', 4)}${Dot(x, 88)}${tx(x + 10, 88 + Math.max(26, b1 * S), 'B₁ of I')}${tx(x + 10, 88 - Math.max(20, b2 * S - 6), 'B₂ of 5I', 'phv8-k')}
        <path d="M40 166v10M286 166v10M40 171H286" className="phv8-th" /><rect x="152" y="162" width="22" height="18" fill="var(--paper-2)" />${tx(163, 177, 'd', 'phv8-m phv8-i')}</svg>
      <${Rng} label="Distance r from the wire I" val=${eq ? 'd / 6' : (k / 12).toFixed(2) + ' d'} min="1" max="6" step="0.5" value=${k} onInput=${e => setK(+e.target.value)} />
      <p className="phv8-sum">B₁ : B₂ = ${b1.toFixed(2)} : ${b2.toFixed(2)}<br/>${eq ? html`<em>equal and opposite: B = 0</em>` : html`<em className="phv8-x">${b1 > b2 ? 'too close to I' : 'too far from I'}</em>`}</p></${Fr}>
      <${Cap} en=${eq ? 'Example 7.6: at <b>r = d/6</b> the two fields cancel. The point is near the <b>smaller</b> current.' : 'Same direction of current, so between the wires the two fields are opposite. Move the point until they are equal.'}
        ar=${eq ? 'مثال 7.6: عند <b><bdi dir="ltr">r = d/6</bdi></b> المجالين بيلغوا بعض. والنقطة أقرب للتيار <b>الأصغر</b>.' : 'التيارين في نفس الاتجاه، فالمجالين بين السلكين عكس بعض. حرّك النقطة لحد ما يتساووا.'} showAr=${ar} />
      <${Reset} f=${() => setK(4)} /></figure>`;
  }

  /* ── section 9: the axis of a circular loop (seen edge-on) ── */
  function Loop({ ar }) {
    const steps = [
      { en: 'A loop of radius a, seen <b>edge-on</b>: the current comes out at the top and goes in at the bottom. P is on the axis.', ar: 'حلقة نصف قطرها a وباصين عليها <b>من الجنب</b>: التيار طالع من فوق وداخل من تحت. والنقطة P على المحور.' },
      { en: 'The top element makes dB at P, perpendicular to r. All elements are at the same distance: r² = x² + a².', ar: 'الجزء اللي فوق بيعمل dB عمودي على r. وكل الأجزاء على نفس البعد: <span class="ltr">r² = x² + a²</span>' },
      { en: 'The opposite element makes a dB of the same size, tilted the other way.', ar: 'الجزء اللي قصاده بيعمل dB بنفس المقدار، بس مايل الناحية التانية.' },
      { en: 'The dB<sub>y</sub> have the same size but opposite directions: they <b>cancel</b>.', ar: 'المركبتين dB<sub>y</sub> نفس المقدار وعكس بعض: <b>بيتلغوا</b>.' },
      { en: 'The dB<sub>x</sub> have the same direction: they <b>add</b>. So B is along the axis, where your right thumb points.', ar: 'المركبتين dB<sub>x</sub> في نفس الاتجاه: <b>بيتجمعوا</b>. يبقى المجال على المحور، مكان ما إبهام اليمين بيشاور.' }
    ];
    const [i, ctl] = useSteps(steps.length, 5000), T = 74, c = 70 / Math.hypot(150, 70), s = 150 / Math.hypot(150, 70), dx = T * c, dy = T * s;
    return html`<figure className="fig"><${Fr}>
      <svg className="phv8-svg" viewBox="0 0 330 216" role="img" aria-label="A current loop seen edge-on, the point P on its axis, and the fields of two opposite elements at P">
        <path d="M14 108H322" className="phv8-th phv8-ds" /><ellipse cx="60" cy="108" rx="11" ry="70" fill="none" stroke="color-mix(in srgb, var(--ink) 55%, var(--paper))" strokeWidth="5" />
        ${tx(40, 78, 'a', 'phv8-m phv8-i')}<path d="M60 108V50" className="phv8-th" />${tx(135, 126, 'x', 'phv8-m phv8-i')}
        ${i >= 1 && html`<g><path d="M60 38L210 108" className="phv8-w" />${tx(132, 62, 'r', 'phv8-i')}</g>`}${i >= 2 && html`<path d="M60 178L210 108" className="phv8-w" />`}
        ${Sym(60, 38, true, 'r', 10)}${Sym(60, 178, false, 'r', 10)}${tx(78, 30, 'I out', 'phv8-r')}${tx(78, 196, 'I in', 'phv8-r')}
        ${i >= 1 && html`<g opacity=${i >= 3 ? .4 : 1}>${Vec(210, 108, dx, -dy, 'k', 3.4)}${i < 3 && tx(250, 46, 'dB', 'phv8-k')}</g>`}${i >= 2 && html`<g opacity=${i >= 3 ? .4 : 1}>${Vec(210, 108, dx, dy, 'k', 3.4)}${i < 3 && tx(250, 180, 'dB', 'phv8-k')}</g>`}
        ${i >= 3 && html`<g opacity=${i === 4 ? .4 : 1}>${Vec(210, 108, 0, -dy, 'r', 3)}${Vec(210, 108, 0, dy, 'r', 3)}${tx(202, 52, 'dBy', 'phv8-e phv8-r')}${tx(202, 174, 'dBy', 'phv8-e phv8-r')}</g>`}
        ${i === 3 && html`<g>${tx(252, 60, 'cancel', 'phv8-r')}</g>`}${i === 4 && html`<g>${Vec(210, 108, 2 * dx, 0, 'k', 5)}${tx(262, 92, 'B', 'phv8-k')}${tx(236, 134, 'dBx + dBx', 'phv8-k')}</g>`}
        ${Dot(210, 108)}${tx(200, 126, 'P', 'phv8-e')}</svg></${Fr}>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 10: Example 7.4, two straight parts and three quarters of a circle ── */
  function ThreeQuarter({ ar }) {
    const steps = [
      { en: 'Example 7.4. One wire, three parts. Find B at P, the center of the arc.', ar: 'مثال 7.4. سلك واحد من تلات أجزاء. هات المجال عند P، مركز القوس.' },
      { en: 'Part 1 points straight at P: φ = 0, sin φ = 0, so <b>B<sub>1</sub> = 0</b>.', ar: 'الجزء 1 ماشي على خط بيعدي على P: الزاوية صفر والـ sin بصفر، يبقى <b>مجاله صفر</b>.' },
      { en: 'Part 3 is on a line through P too: φ = 180°, so <b>B<sub>3</sub> = 0</b>.', ar: 'الجزء 3 كمان على خط بيعدي على P: الزاوية 180، يبقى <b>مجاله صفر</b>.' },
      { en: 'Every element of the arc is at the distance R and perpendicular to it. Clockwise current: B goes <b>into the page</b>.', ar: 'كل أجزاء القوس على بعد R وعمودية عليه. والتيار مع عقارب الساعة: المجال <b>داخل الصفحة</b>.' },
      { en: 'The arc is θ = 3π/2, three quarters of a circle: B = (μ₀I / 4πR)(3π/2) = <b>3μ₀I / 8R</b>.', ar: 'زاوية القوس <bdi dir="ltr">3π/2</bdi>، يعني تلات أرباع دايرة: <span class="ltr">B = (μ₀I / 4πR)(3π/2) = 3μ₀I / 8R</span>' }
    ];
    const [i, ctl] = useSteps(steps.length, 5000), p1 = 'M10 104H86', arc = 'M86 104A62 62 0 1 1 148 166', p3 = 'M148 166V226', on = (n, d) => html`<g opacity=${i === 0 || i === n || i === 4 && n === 2 || i === 3 && n === 2 ? 1 : .35}>${Wire(d)}${Flow(d, 1)}</g>`;
    return html`<figure className="fig"><${Fr}>
      <svg className="phv8-svg" viewBox="0 0 330 234" role="img" aria-label="A wire comes in from the left toward P, follows three quarters of a circle of radius R clockwise, and leaves downward">
        ${on(1, p1)}${on(2, arc)}${i === 2 ? html`<g>${Wire(p3)}${Flow(p3, 1)}</g>` : html`<g opacity=${i === 0 ? 1 : .35}>${Wire(p3)}${Flow(p3, 1)}</g>`}
        ${i === 1 && html`<path d="M86 104H138" stroke="var(--pen)" strokeWidth="2.2" strokeDasharray="5 4" />`}${i === 2 && html`<path d="M148 166V116" stroke="var(--pen)" strokeWidth="2.2" strokeDasharray="5 4" />`}
        ${(i === 0 || i >= 3) && html`<g><path d="M148 104L192 60" className="phv8-w" />${tx(176, 94, 'R', 'phv8-i')}</g>`}
        ${i >= 3 ? Sym(148, 104, false, 'k', 11) : Dot(148, 104)}${tx(130, 126, 'P', 'phv8-m')}
        ${tx(34, 88, '1', 'phv8-m')}${tx(216, 56, '2', 'phv8-m')}${tx(166, 206, '3')}${Head(52, 122, 0, 'r', 3)}${tx(28, 127, 'I', 'phv8-r phv8-i')}
        ${i >= 1 && html`<g>${tx(226, 118, 'B₁ = 0', i === 1 ? 'phv8-r' : '')}${i >= 2 && tx(226, 142, 'B₃ = 0', i === 2 ? 'phv8-r' : '')}${i >= 3 && tx(226, 166, 'B₂: into', 'phv8-k')}${i >= 4 && tx(226, 190, '3μ₀I / 8R', 'phv8-k')}</g>`}</svg></${Fr}>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 11: the book's Sheet 7, question 4. 13 px = 1 cm, 7 px = 1 μT ── */
  function Q4({ ar }) {
    const steps = [
      { en: 'Question 4. Both currents are 3.00 A <b>into</b> the page. 5² + 12² = 13², so the angle at P is <b>90°</b>.', ar: 'سؤال 4. التيارين <bdi dir="ltr">3.00 A</bdi> و <b>داخلين</b> الصفحة. و <bdi dir="ltr">5² + 12² = 13²</bdi>، يبقى الزاوية عند P <b>قايمة</b>.' },
      { en: 'I<sub>1</sub>: B<sub>1</sub> = 2 × 10<sup>−7</sup> × 3 / 0.05 = <b>12.0 μT</b>, perpendicular to the 5 cm line, clockwise around I<sub>1</sub>.', ar: 'مجال I<sub>1</sub> عمودي على خط الـ 5 سم، ومع عقارب الساعة: <span class="ltr">B₁ = 2 × 10<sup>−7</sup> × 3 / 0.05 = 12.0 μT</span>' },
      { en: 'I<sub>2</sub>: B<sub>2</sub> = 2 × 10<sup>−7</sup> × 3 / 0.12 = <b>5.00 μT</b>, perpendicular to the 12 cm line.', ar: 'مجال I<sub>2</sub> عمودي على خط الـ 12 سم: <span class="ltr">B₂ = 2 × 10<sup>−7</sup> × 3 / 0.12 = 5.00 μT</span>' },
      { en: 'They are perpendicular: √(12² + 5²) = <b>13.0 μT</b>. The sideways parts (4.62 each) cancel, so B points to the <b>bottom of the page</b>.', ar: 'المجالين عموديين على بعض، والمركبتين الأفقيتين (4.62) بيتلغوا، فالمجال <b>لأسفل الصفحة</b>: <span class="ltr">√(12² + 5²) = 13.0 μT</span>' }
    ];
    const [i, ctl] = useSteps(steps.length, 5600), P = [150, 65], A = [90, 40], D = [90, 209];
    return html`<figure className="fig"><${Fr}>
      <svg className="phv8-svg" viewBox="0 0 330 230" role="img" aria-label="Two wires into the page 13 cm apart, P is 5 cm from the upper one and 12 cm from the lower one, with the two fields at P and their sum">
        <path d=${`M${A}V${D[1]}M${A}L${P}L${D}`} className="phv8-th phv8-ds" /><path d="M137.7 59.9L132.6 72.2L144.9 77.3" fill="none" stroke="var(--graphite)" strokeWidth="1.6" />
        ${Sym(...A, false, 'r', 11)}${Sym(...D, false, 'r', 11)}${tx(72, 38, 'I₁', 'phv8-e phv8-r')}${tx(72, 216, 'I₂', 'phv8-e phv8-r')}${tx(80, 130, '13.0 cm', 'phv8-e')}${tx(128, 40, '5.00 cm', '')}${tx(134, 172, '12.0 cm', '')}
        ${i >= 1 && html`<g opacity=${i === 3 ? .5 : 1}>${Vec(...P, -4.615 * 7, 11.077 * 7, 'k', 3.6)}</g>`}${i >= 2 && html`<g opacity=${i === 3 ? .5 : 1}>${Vec(...P, 4.615 * 7, 1.923 * 7, 'i', 3.6)}</g>`}
        ${i === 3 && html`<g>${Vec(...P, 0, 91, 'r', 5)}<path d="M117.7 142.5L150 156L182.3 78.5" className="phv8-th phv8-ds" /></g>`}
        ${Dot(...P)}${tx(158, 58, 'P')}
        ${i >= 1 && tx(222, 100, 'B₁ = 12.0 μT', 'phv8-k')}${i >= 2 && tx(222, 124, 'B₂ = 5.00 μT')}${i === 3 && html`<g>${tx(222, 148, 'B = 13.0 μT', 'phv8-r')}${tx(222, 167, 'down', 'phv8-r')}</g>`}</svg></${Fr}>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  Object.assign(window.FIGS = window.FIGS || {}, { 'ph-solenoid-field': Solenoid, 'ph-solenoid-calc': Calc, 'ph-charge-field': Moving, 'ph-wire-element': Element, 'ph-long-wire': LongWire, 'ph-two-wires': Parallel, 'ph-three-wires': Three, 'ph-cancel-point': Cancel, 'ph-loop-axis': Loop, 'ph-arc-wire': ThreeQuarter, 'ph-sheet7-q4': Q4 });
})();

/* ── part L9 ── */
/* ── part L9 ── */
// Physics visuals, Lecture 9 (Faraday's law, Lenz's law and inductance): Faraday's experiment, emf as minus the slope of the flux, BA cos θ, the ways to induce an emf, Lenz's law,
// the moving rod and the bar on rails, self-induction, L of a solenoid, Example 9.3 and problem 6 of the book's inductance sheet. Figures follow the book's figures 8.1 to 8.3 and those of chapter 9;
// the moving dots are positive charge (conventional current). × = into the page, a dot = out of the page.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar, pop } = window.FIGKIT;
  const CSS = `
.phv9-svg{ display:block; width:100%; height:auto; max-width:460px !important; margin:0 auto; }
.phv9-svg text{ fill:var(--ink); font-family:var(--body); font-size:15px; } .phv9-svg text.phv9-r,.phv9-svg text.phv9-k{ paint-order:stroke; stroke:var(--paper-2); stroke-width:4px; stroke-linejoin:round; } .phv9-svg text.phv9-m{ text-anchor:middle; } .phv9-svg text.phv9-e{ text-anchor:end; }
.phv9-svg text.phv9-k{ fill:var(--fig-k); font-weight:700; } .phv9-svg text.phv9-r{ fill:var(--pen); font-weight:700; } .phv9-svg text.phv9-g{ fill:var(--graphite); } .phv9-svg text.phv9-i{ font-style:italic; }
.phv9-w{ fill:none; stroke:var(--ink); stroke-width:1.8; stroke-linejoin:round; }
.phv9-z{ fill:none; stroke:var(--pen); stroke-width:2.2; stroke-linejoin:round; }
.phv9-gap{ fill:var(--paper-2); }
.phv9-fl{ fill:none; stroke:var(--fig-k); stroke-width:6; stroke-linecap:round; stroke-dasharray:0 16; animation:phv9-run 1s linear infinite; }
@keyframes phv9-run{ from{ stroke-dashoffset:16; } to{ stroke-dashoffset:0; } }
.phv9-ar{ fill:none; stroke:var(--fig-k); stroke-width:2.6; stroke-linecap:round; stroke-linejoin:round; }
.phv9-hl{ fill:color-mix(in srgb, var(--fig-k) 20%, var(--paper-2)); }
.phv9-box{ max-width:460px; margin:0 auto; color:var(--ink); }
.phv9-sum{ margin:8px 0 0; text-align:center; font-weight:700; font-size:.94rem; line-height:1.45; color:var(--ink); } .phv9-sum em{ font-style:normal; color:var(--fig-k); } .phv9-sum em.phv9-x{ color:var(--pen); }
.phv9-rg{ display:grid; grid-template-columns:1fr auto; gap:0 10px; align-items:center; margin:8px 0 0; font-size:.88rem; line-height:1.3; color:var(--ink); }
.phv9-rg input{ grid-column:1 / -1; width:100%; margin:0; min-height:28px; accent-color:var(--fig-s); } .phv9-rg b{ white-space:nowrap; }
.phv9-tabs{ display:grid; grid-auto-flow:column; grid-auto-columns:minmax(0,1fr); gap:6px; margin:8px 0 0; }
.phv9-tabs button{ font:700 .84rem/1.2 var(--body); min-height:36px; padding:5px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.phv9-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.phv9-tb{ display:grid; border:1px solid var(--line); border-radius:8px; overflow:hidden; margin:8px 0 0; background:var(--paper); }
.phv9-tb span{ padding:4px 6px; font-size:.86rem; line-height:1.35; text-align:center; border-top:1px solid var(--line); color:var(--ink); } .phv9-tb span.phv9-h{ border-top:0; font-weight:700; background:var(--paper-2); } .phv9-tb span.phv9-x{ color:var(--pen); font-weight:700; } .phv9-tb span.phv9-k{ color:var(--fig-k); font-weight:700; }
.phv9-rd{ fill:none; stroke:var(--pen); stroke-width:2.8; stroke-linecap:round; stroke-linejoin:round; }
.phv9-x1{ stroke:var(--graphite); stroke-width:1.5; stroke-linecap:round; fill:none; }
.phv9-x1 circle{ fill:var(--graphite); stroke:none; }
.phv9-to{ animation:phv9-to 1.9s ease-in-out infinite; } .phv9-aw{ animation:phv9-aw 1.9s ease-in-out infinite; }
@keyframes phv9-to{ 0%{ transform:translateX(16px); } 80%, 100%{ transform:translateX(-22px); } }
@keyframes phv9-aw{ 0%{ transform:translateX(-22px); } 80%, 100%{ transform:translateX(16px); } }
.phv9-nd{ transition:transform .5s; }
.phv9-duo{ display:grid; grid-template-columns:1fr 1fr; gap:7px 10px; margin:8px 0 0; }
.phv9-duo > div{ display:grid; grid-template-columns:auto 1fr 1fr; gap:4px; align-items:center; font-size:.86rem; color:var(--ink); }
.phv9-duo b{ min-width:14px; } .phv9-duo button{ font:700 .84rem/1.2 var(--body); min-height:36px; padding:4px 2px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.phv9-duo button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
@media (prefers-reduced-motion: reduce){ .phv9-fl, .phv9-to, .phv9-aw{ animation:none; } }
`;
  if (!document.getElementById('phv9-css')) { const s = document.createElement('style'); s.id = 'phv9-css'; s.textContent = CSS; document.head.appendChild(s); }

  // a resistor centred on (x, y); v = vertical
  const Res = (x, y, v) => html`<g transform=${`translate(${x} ${y})${v ? ' rotate(90)' : ''}`}><rect x="-20" y="-4" width="40" height="8" className="phv9-gap" /><path d="M-21 0H-20L-16.7 -7L-10 7L-3.3 -7L3.3 7L10 -7L16.7 7L20 0H21" className="phv9-z" /></g>`;
  // a battery centred on (x, y): the long thin plate is +. plus = the way the + plate faces: r, d, l, u
  const Bat = (x, y, plus) => html`<g transform=${`translate(${x} ${y}) rotate(${{ r: 0, d: 90, l: 180, u: 270 }[plus]})`}><rect x="-4" y="-4" width="8" height="8" className="phv9-gap" /><path d="M4 -13V13" stroke="var(--pen)" strokeWidth="1.8" /><path d="M-4 -7V7" stroke="var(--pen)" strokeWidth="4.6" /></g>`;
  const Dot = (x, y) => html`<circle cx=${x} cy=${y} r="3.6" fill="var(--ink)" />`;
  // an inductor centred on (x, y): four coil loops on the wire; v = vertical
  const Ind = (x, y, v) => html`<g transform=${`translate(${x} ${y})${v ? ' rotate(90)' : ''}`}><rect x="-20" y="-4" width="40" height="8" className="phv9-gap" /><path d="M-21 0H-20a5 6.5 0 0 1 10 0a5 6.5 0 0 1 10 0a5 6.5 0 0 1 10 0a5 6.5 0 0 1 10 0H21" className="phv9-z" /></g>`;
  // the field: a cross goes into the page, a dot comes out of it
  const Sy = (x, y, into, c = 'phv9-x1', k = 4.5) => into ? html`<path key=${x + '/' + y} d=${`M${x - k} ${y - k}L${x + k} ${y + k}M${x + k} ${y - k}L${x - k} ${y + k}`} className=${c} />` : html`<g key=${x + '/' + y} className=${c}><circle cx=${x} cy=${y} r="2.4" /></g>`;
  const grid = (xs, ys, into) => ys.map(y => xs.map(x => Sy(x, y, into)));
  // an arrow from (a, b) to (c, d)
  const Ln = (a, b, c, d, cls = 'phv9-ar', p) => { const q = Math.atan2(d - b, c - a), h = s => `${(c - 9 * Math.cos(q + s)).toFixed(1)} ${(d - 9 * Math.sin(q + s)).toFixed(1)}`; return html`<path d=${`M${a} ${b}L${c} ${d}M${h(.5)}L${c} ${d}L${h(-.5)}`} className=${cls} ...${p || {}} />`; };
  const Term = (x, y) => html`<circle cx=${x} cy=${y} r="4" fill="var(--paper)" stroke="var(--pen)" strokeWidth="1.8" />`;
  // a current arrow centred on (x, y), pointing r, d, l or u
  const Arw = (x, y, dir) => html`<path d="M-11 0H11M5 -5L11 0L5 5" className="phv9-ar" transform=${`translate(${x} ${y}) rotate(${{ r: 0, d: 90, l: 180, u: 270 }[dir]})`} />`;
  const tx = (x, y, s, c) => html`<text x=${x} y=${y} className=${c || ''}>${s}</text>`;
  // moving charge along a path, in the direction the path is drawn; k = px per second for one ampere
  const Flow = (d, amps, k = 20) => html`<path d=${d} className="phv9-fl" style=${{ animationDuration: (16 / (k * amps)).toFixed(2) + 's' }} />`;
  const Wire = d => html`<path d=${d} className="phv9-w" />`;
  const Rng = ({ label, val, ...p }) => html`<label className="phv9-rg"><span>${label}</span><b>${val}</b><input type="range" onChange=${() => {}} aria-label=${label} ...${p} /></label>`;
  const Tabs = ({ items, v, set, label }) => html`<div className="phv9-tabs" role="group" aria-label=${label}>${items.map(([k, t]) => html`<button key=${k} aria-pressed=${String(v === k)} onClick=${() => set(k)}>${t}</button>`)}</div>`;
  const Table = ({ cols, rows }) => html`<div className="phv9-tb" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => { const [t, k] = [].concat(c); return html`<span key=${i + '-' + j} className=${i === 0 ? 'phv9-h' : k || ''}>${t}</span>`; }))}</div>`;
  const Fr = ({ children }) => html`<div className="fig-stage"><div className="phv9-box" dir="ltr">${children}</div></div>`;
  const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  const sci = (x, d = 2) => { const [m, e] = x.toExponential(d).split('e'); return m + ' × 10' + [...String(+e)].map(c => SUP[c]).join(''); };
  const num = x => String(+x.toFixed(3));

  /* ── section 0: Faraday's experiment (Figure 8.1). Seen from the magnet's side: N comes nearer, the induced current is counterclockwise ── */
  function FaradayLoop({ ar }) {
    const [m, setM] = useState('to'), on = m !== 'rest', back = m === 'aw';
    const lp = 'M74 98V146H153V133.4A16 46 0 1 1 167 133.4V160H34V98', rv = 'M34 98V160H167V133.4A16 46 0 1 0 153 133.4V146H74V98';
    const C = {
      to: ['The magnet moves <b>toward</b> the loop: the needle deflects in one direction. There is no battery in this circuit.', 'المغناطيس بيقرّب من اللفة: المؤشر بيتحرك في اتجاه. ومفيش أي بطارية في الدايرة.', 'one direction'],
      rest: ['The magnet is <b>at rest</b>: no deflection, however strong the magnet is.', 'المغناطيس <b>واقف</b>: المؤشر على الصفر، مهما كان المغناطيس قوي.', 'no deflection'],
      aw: ['The magnet moves <b>away</b>: the needle deflects in the <b>opposite</b> direction, and the current I is reversed.', 'المغناطيس <b>بيبعد</b>: المؤشر بيروح الناحية <b>التانية</b>، والتيار I اتعكس.', 'the opposite direction'],
      lp: ['The magnet is fixed and the <b>loop</b> moves toward it: the needle deflects too. Only the <b>relative motion</b> matters.', 'المغناطيس ثابت و<b>اللفة</b> هي اللي بتقرّب: المؤشر بيتحرك برضه. المهم <b>الحركة النسبية</b>.', 'deflects again']
    }[m];
    return html`<figure className="fig"><${Fr}>
      <svg className="phv9-svg" viewBox="0 0 330 172" role="img" aria-label=${'A loop connected to a galvanometer and a bar magnet with its N pole facing the loop. Needle: ' + C[2]}>
        <rect x="8" y="16" width="92" height="82" rx="8" fill="var(--paper)" stroke="var(--ink)" strokeWidth="1.8" /><path d="M22 52A40 40 0 0 1 86 52M54 32V38M27 47L31 51M81 47L77 51" className="phv9-w" style=${{ strokeWidth: 1.4 }} />
        <path d="M54 84V40" className="phv9-rd phv9-nd" style=${{ transformOrigin: '54px 84px', transform: `rotate(${!on ? 0 : back ? -34 : 34}deg)` }} /><circle cx="54" cy="84" r="4" fill="var(--ink)" />
        ${Wire(lp)}<path d="M153 133.4A16 46 0 0 1 160 46" fill="none" stroke="var(--ink)" strokeWidth="4" />
        ${m === 'lp' && html`<g><ellipse cx="190" cy="92" rx="16" ry="46" fill="none" stroke="var(--graphite)" strokeWidth="1.6" strokeDasharray="4 4" />${Ln(150, 30, 190, 30, 'phv9-rd')}</g>`}
        ${on && Flow(back ? lp : rv, 1.6)}${on && html`<g>${Arw(130, 92, back ? 'u' : 'd')}${tx(108, 97, 'I', 'phv9-k phv9-i')}</g>`}
        <g className=${m === 'to' ? 'phv9-to' : back ? 'phv9-aw' : ''}><rect x="240" y="76" width="38" height="32" fill="var(--pen)" /><rect x="278" y="76" width="38" height="32" fill="var(--graphite)" />
          <text x="259" y="98" className="phv9-m" style=${{ fill: '#fff', fontWeight: 700 }}>N</text><text x="297" y="98" className="phv9-m" style=${{ fill: 'var(--paper)', fontWeight: 700 }}>S</text>
          ${Ln(236, 82, 208, 62, 'phv9-x1')}${Ln(236, 92, 202, 92, 'phv9-x1')}${Ln(236, 102, 208, 122, 'phv9-x1')}</g>
        ${(m === 'to' || back) && (back ? Ln(258, 52, 300, 52, 'phv9-rd') : Ln(300, 52, 258, 52, 'phv9-rd'))}${tx(222, 134, 'B', 'phv9-g')}</svg>
      <${Tabs} label="What is done" items=${[['to', 'Toward'], ['rest', 'At rest'], ['aw', 'Away'], ['lp', 'Move loop']]} v=${m} set=${setM} />
      <p className="phv9-sum">Needle: <em className=${on ? '' : 'phv9-x'}>${C[2]}</em></p></${Fr}>
      <${Cap} en=${C[0]} ar=${C[1]} showAr=${ar} /></figure>`;
  }

  /* ── section 4: Example 8.1 as two graphs, the flux of one turn and the emf of 200 turns. The flat part and the fall are ours ── */
  function FluxRate({ ar }) {
    const [t, setT] = useState(.5), X = s => 48 + s * 168, F = s => s < .8 ? s / .8 * 16.2 : s < 1.2 ? 16.2 : (1.6 - s) / .4 * 16.2, k = t < .8 ? 0 : t < 1.2 ? 1 : 2;
    const e = [-4.05, 0, 8.1][k], Yf = v => 88 - v * 3.7, Ye = v => 176 - v * 5;
    return html`<figure className="fig"><${Fr}>
      <svg className="phv9-svg" viewBox="0 0 330 212" role="img" aria-label="The flux rises, stays constant and falls; the emf is constant negative, zero, and larger positive">
        <path d=${`M${X([0, .8, 1.2][k])} 14h${[.8, .4, .4][k] * 168}V206h${-[.8, .4, .4][k] * 168}Z`} className="phv9-hl" />
        <path d="M48 94V14M42 24L48 14L54 24M40 88H322" className="phv9-w" /><path d=${`M${X(0)} ${Yf(0)}L${X(.8)} ${Yf(16.2)}H${X(1.2)}L${X(1.6)} ${Yf(0)}`} fill="none" stroke="var(--fig-k)" strokeWidth="3.4" strokeLinejoin="round" />
        ${tx(40, 24, 'Φ', 'phv9-e phv9-i')}${tx(40, Yf(16.2) + 13, '16.2', 'phv9-e')}${tx(60, 24, 'mWb, one turn', 'phv9-g')}
        <path d="M48 208V118M42 128L48 118L54 128M40 176H322" className="phv9-w" />
        <path d=${`M${X(0)} ${Ye(-4.05)}H${X(.8)}M${X(.8)} ${Ye(0)}H${X(1.2)}M${X(1.2)} ${Ye(8.1)}H${X(1.6)}`} fill="none" stroke="var(--pen)" strokeWidth="3.6" />
        ${tx(40, 128, 'ε', 'phv9-e phv9-i')}${tx(60, 128, 'volts', 'phv9-g')}${tx(40, Ye(-4.05) + 5, '−4.05', 'phv9-e')}${tx(X(1.4), Ye(8.1) - 6, '+8.1', 'phv9-m')}
        ${tx(X(.8), 107, '0.8 s', 'phv9-m')}${tx(X(1.2), 107, '1.2', 'phv9-m')}${tx(X(1.6) - 2, 107, '1.6', 'phv9-m')}
        <path d=${`M${X(t)} 14V206`} stroke="var(--ink)" strokeWidth="1.4" strokeDasharray="4 3" /><circle cx=${X(t)} cy=${Yf(F(t))} r="5.5" fill="var(--fig-k)" /><circle cx=${X(t)} cy=${Ye(e)} r="5.5" fill="var(--pen)" /></svg>
      <${Rng} label="Time t" val=${t.toFixed(1) + ' s'} min="0.1" max="1.5" step="0.2" value=${t} onInput=${x => setT(+x.target.value)} />
      <p className="phv9-sum">${['ε = −200 × 0.0162 / 0.8', 'ε = −200 × 0 / 0.4', 'ε = −200 × (−0.0162) / 0.4'][k]} = <em className="phv9-x">${['−4.05 V', '0 V', '+8.1 V'][k]}</em></p></${Fr}>
      <${Cap} en=${['Example 8.1: the flux grows steadily, so the emf is <b>constant</b>, minus the slope.', 'We added this part: the flux is at its <b>largest</b> and does not change, so the emf is <b>zero</b>.', 'We added this part: the flux falls in half the time, so the emf is <b>twice as large</b> and its sign is reversed.'][k]}
        ar=${['مثال 8.1: الفيض بيزيد بانتظام، فالـ emf <b>ثابتة</b>، وهي سالب الميل.', 'الجزء ده من عندنا: الفيض على <b>أكبر</b> قيمة بس مش بيتغيّر، فالـ emf <b>صفر</b>.', 'الجزء ده من عندنا: الفيض نزل في نص الوقت، فالـ emf بقت <b>الضعف</b> وإشارتها اتعكست.'][k]} showAr=${ar} /></figure>`;
  }

  /* ── section 3: Φ = BA cos θ, the loop seen from its edge ── */
  function FluxAngle({ ar }) {
    const [q, setQ] = useState(60), r = q * Math.PI / 180, c = Math.cos(r), s = Math.sin(r), n = x => String(+x.toFixed(2)).replace('-', '−'), v = q === 90 ? 0 : 12 * c, cx = 104, cy = 88, H = 56;
    const G = d => [226 + d * .5, 88 - 52 * Math.cos(d * Math.PI / 180)], a = Math.min(r, 3.1);
    return html`<figure className="fig"><${Fr}>
      <svg className="phv9-svg" viewBox="0 0 330 172" role="img" aria-label=${`A loop seen from its edge; its normal makes ${q} degrees with the field`}>
        ${[22, 44, 66, 88, 110, 132, 154].map(y => { const hit = Math.abs(y - cy) < H * Math.abs(c) - 1; return html`<g key=${y}>${Ln(12, y, 196, y, hit ? 'phv9-ar' : 'phv9-x1', { style: { strokeWidth: hit ? 2 : 1.3 } })}</g>`; })}
        <path d=${`M${(cx - H * s).toFixed(1)} ${(cy - H * c).toFixed(1)}L${(cx + H * s).toFixed(1)} ${(cy + H * c).toFixed(1)}`} stroke="var(--ink)" strokeWidth="6" strokeLinecap="round" />
        <path d=${`M${cx} ${cy}L${(cx + 74 * c).toFixed(1)} ${(cy - 74 * s).toFixed(1)}`} stroke="var(--pen)" strokeWidth="2.4" strokeDasharray="6 4" />
        ${q > 0 && html`<path d=${`M${cx + 28} ${cy}A28 28 0 0 0 ${(cx + 28 * Math.cos(a)).toFixed(1)} ${(cy - 28 * Math.sin(a)).toFixed(1)}`} fill="none" stroke="var(--pen)" strokeWidth="2" />`}
        ${tx(14, 15, 'B', 'phv9-k')}
        <path d="M226 166V22M220 88H322" className="phv9-w" style=${{ strokeWidth: 1.4 }} /><path d=${'M' + Array.from({ length: 37 }, (_, i) => G(i * 5).map(z => z.toFixed(1)).join(' ')).join('L')} fill="none" stroke="var(--fig-k)" strokeWidth="2.6" />
        <circle cx=${G(q)[0]} cy=${G(q)[1]} r="5.5" fill="var(--pen)" />${tx(232, 18, 'Φ', 'phv9-i')}${tx(260, 38, 'BA cos θ', 'phv9-k')}${tx(271, 106, '90°', 'phv9-e')}${tx(326, 82, '180°', 'phv9-e')}</svg>
      <${Rng} label="Angle θ between B and the normal" val=${q + '°'} min="0" max="180" step="15" value=${q} onInput=${e => setQ(+e.target.value)} />
      <p className="phv9-sum">Φ = 0.3 × 0.04 × cos ${q}° = <em>${n(v)} mWb</em></p></${Fr}>
      <${Cap} en=${q === 0 ? 'The field is <b>along the normal</b>, so it is perpendicular to the plane of the loop: the flux is the largest, <b>BA</b>.' : q === 90 ? 'The field is <b>parallel to the plane</b> of the loop. No line passes through it: the flux is <b>zero</b>.' : q === 180 ? 'Flipped by 180°: the flux is <b>−BA</b>. From 0° to 180° it changed by <b>2BA</b>, not by zero.' : 'The dashed line is the <b>normal</b> to the loop. θ is between B and this normal, not between B and the plane.'}
        ar=${q === 0 ? 'المجال <b>مع العمودي</b>، يعني عمودي على سطح اللفة: الفيض أكبر حاجة، <bdi dir="ltr"><b>BA</b></bdi>.' : q === 90 ? 'المجال <b>موازي لسطح</b> اللفة. مفيش ولا خط بيعدّي منها: الفيض <b>صفر</b>.' : q === 180 ? 'اتقلبت 180 درجة: الفيض بقى <bdi dir="ltr"><b>−BA</b></bdi>. يعني اتغيّر بمقدار <bdi dir="ltr"><b>2BA</b></bdi>، مش بصفر.' : 'الخط المتقطع هو <b>العمودي</b> على اللفة. الزاوية θ بين المجال والعمودي ده، مش بينه وبين السطح.'} showAr=${ar} /></figure>`;
  }

  /* ── section 3: what can change: B, the area, the angle (our numbers: one loop of 0.02 m², change in 0.1 s) ── */
  function ThreeWays({ ar }) {
    const [w, setW] = useState('b'), [p, setP] = useState(0), g = w === 'g', B = w === 'b' ? .1 + .4 * p : w === 'n' ? 2 : .5, A = w === 'a' ? .02 - .015 * p : .02, th = g ? 90 * p : 0, cs = th === 90 ? 0 : Math.cos(th * Math.PI / 180);
    const now = B * A * cs * 1000, F0 = { b: 2, a: 10, g: 10, n: 40 }[w], F1 = { b: 10, a: 2.5, g: 0, n: 40 }[w], d = Math.abs(F1 - F0), f = x => String(+x.toFixed(1));
    const W = w === 'a' ? 160 * A / .02 : 160 * (g ? Math.max(cs, .03) : 1), x0 = w === 'a' ? 85 : 165 - W / 2, xs = [31, 58, 85, 112, 139, 166, 193, 220, 247, 274, 301], k = w === 'n' ? 3.4 : .7 + B * 3;
    return html`<figure className="fig"><${Fr}>
      <${Tabs} label="What changes" items=${[['b', 'B'], ['a', 'Area'], ['g', 'Angle'], ['n', 'Nothing']]} v=${w} set=${x => { setW(x); setP(0); }} />
      <svg className="phv9-svg" viewBox="0 0 330 142" role="img" aria-label="A loop in a field directed into the page">
        <g style=${{ strokeWidth: k }}>${[24, 50, 76, 102, 128].map(y => xs.map(x => html`<path key=${x + '/' + y} d=${`M${x - 4.5} ${y - 4.5}l9 9m0 -9l-9 9`} stroke="var(--graphite)" fill="none" strokeLinecap="round" />`))}</g>
        <rect x=${x0} y="12" width=${W} height="116" fill="color-mix(in srgb, var(--fig-k) 20%, transparent)" stroke="var(--fig-k)" strokeWidth="4" strokeLinejoin="round" />${g && html`<path d="M165 2V140" stroke="var(--pen)" strokeWidth="1.8" strokeDasharray="6 4" />`}</svg>
      <${Rng} label="From start to end" val=${w === 'b' ? 'B = ' + B.toFixed(1) + ' T' : w === 'a' ? 'A = ' + String(+(A * 1e4).toFixed(1)) + ' cm²' : g ? 'θ = ' + String(+th.toFixed(1)) + '°' : 'B = 2 T'} min="0" max="1" step="0.25" value=${p} onInput=${e => setP(+e.target.value)} />
      <${Table} cols="1fr 1fr 1fr" rows=${[['Φ at start', 'Φ now', 'Φ at the end'], [f(F0) + ' mWb', [f(now) + ' mWb', 'phv9-k'], f(F1) + ' mWb']]} />
      <p className="phv9-sum">|ε| = ${f(d)} mWb / 0.1 s = <em className=${d ? '' : 'phv9-x'}>${f(d * 10)} mV</em></p></${Fr}>
      <${Cap} en=${{ b: 'The <b>magnitude of B</b> changes with time. (Our numbers: one loop of 200 cm², and the whole change takes 0.1 s.)', a: 'The <b>area</b> enclosed by the loop changes with time, while B stays 0.5 T.', g: 'The <b>angle θ</b> changes: the loop turns about the dashed line, while B stays 0.5 T and the area stays the same.', n: 'A field <b>four times stronger</b>, with the largest flux of all. Nothing changes, so nothing is induced.' }[w]}
        ar=${{ b: '<b>مقدار المجال</b> بيتغيّر مع الزمن. (الأرقام من عندنا: لفة واحدة <bdi dir="ltr">200 cm²</bdi>، والتغيّر كله في <bdi dir="ltr">0.1 s</bdi>.)', a: '<b>المساحة</b> اللي جوه اللفة بتتغيّر مع الزمن، والمجال ثابت على <bdi dir="ltr">0.5 T</bdi>.', g: '<b>الزاوية θ</b> بتتغيّر: اللفة بتلف حوالين الخط المتقطع، والمجال والمساحة ثابتين.', n: 'مجال <b>أقوى 4 مرات</b> وأكبر فيض فيهم. بس مفيش حاجة بتتغيّر، فمفيش emf.' }[w]} showAr=${ar} /></figure>`;
  }

  /* ── section 5: Lenz's law, the four cases ── */
  function Lenz({ ar }) {
    const [into, setInto] = useState(true), [up, setUp] = useState(true), ind = up ? !into : into, cw = ind;
    const ring = cw ? 'M112 28A66 66 0 1 1 111.9 28' : 'M112 28A66 66 0 1 0 112.1 28', w = b => b ? 'into' : 'out of';
    return html`<figure className="fig"><${Fr}>
      <svg className="phv9-svg" viewBox="0 0 330 188" role="img" aria-label=${`Field ${w(into)} the page, flux ${up ? 'increasing' : 'decreasing'}: the induced current is ${cw ? 'clockwise' : 'counterclockwise'}`}>
        ${[10, 38, 66, 94, 122, 150, 178].map(y => [22, 52, 82, 112, 142, 172, 202].map(x => { const d = Math.hypot(x - 112, y - 94); return d > 26 && Math.abs(d - 66) > 9 ? Sy(x, y, into) : null; }))}
        <circle cx="112" cy="94" r="66" fill="none" stroke="var(--ink)" strokeWidth="3" /><g key=${String(cw)}>${Flow(ring, 1.8)}</g>
        ${Arw(112, 28, cw ? 'r' : 'l')}${Arw(112, 160, cw ? 'l' : 'r')}
        <circle cx="112" cy="94" r="17" fill="var(--paper)" stroke="var(--pen)" strokeWidth="2.6" />${ind ? html`<path d="M103 85l18 18m0 -18l-18 18" className="phv9-rd" />` : html`<circle cx="112" cy="94" r="5.5" fill="var(--pen)" />`}
        ${tx(222, 34, 'B: ' + w(into))}${tx(222, 53, 'the page')}${tx(222, 88, 'Induced B:', 'phv9-r')}${tx(222, 107, w(ind) + ' it', 'phv9-r')}${tx(222, 142, 'Current I:', 'phv9-k')}${tx(222, 161, cw ? 'clockwise' : 'counter-', 'phv9-k')}${!cw && tx(222, 179, 'clockwise', 'phv9-k')}</svg>
      <${Tabs} label="Original field" items=${[[true, 'B into the page'], [false, 'B out of the page']]} v=${into} set=${setInto} />
      <${Tabs} label="Flux" items=${[[true, 'Flux increasing'], [false, 'Flux decreasing']]} v=${up} set=${setUp} /></${Fr}>
      <${Cap} en=${up ? 'The flux <b>grows</b>, so the induced field (red circle) is <b>opposite</b> to the original field. Thumb along the red field: the fingers curl along I.' : 'The flux <b>shrinks</b>, so the induced field (red circle) is in the <b>same</b> direction as the original: it tries to keep the flux. Thumb along it, fingers along I.'}
        ar=${up ? 'الفيض <b>بيزيد</b>، فالمجال المستحث (الدايرة الحمرا) <b>عكس</b> الأصلي. الإبهام معاه والصوابع مع التيار.' : 'الفيض <b>بيقل</b>، فالمجال المستحث (الدايرة الحمرا) في <b>نفس</b> اتجاه الأصلي عشان يحافظ على الفيض. الإبهام معاه والصوابع مع التيار.'} showAr=${ar} /></figure>`;
  }

  /* ── section 6: the moving rod (Figure 8.3) ── */
  function Rod({ ar }) {
    const steps = [
      { en: 'Figure 8.3. A rod of length l moves to the right with constant velocity v. The field B goes <b>into the page</b>.', ar: 'شكل 8.3. قضيب طوله l بيتحرك يمين بسرعة ثابتة، والمجال <b>داخل الصفحة</b>.' },
      { en: 'Each electron feels a magnetic force along the rod. Its charge is negative, so F<sub>B</sub> points <b>down</b>.', ar: 'كل electron عليه قوة مغناطيسية بطول القضيب. شحنته سالبة، فالقوة <b>لتحت</b>.' },
      { en: 'Electrons gather at the <b>lower</b> end and leave a net <b>positive</b> charge at the <b>upper</b> end.', ar: 'الـ electrons بتتجمع <b>تحت</b>، وبتسيب شحنة <b>موجبة فوق</b>.' },
      { en: 'The separated charge makes a field E from + to −, and an electric force F<sub>e</sub> <b>up</b> on the electron. They balance: qE = qvB, so <b>E = vB</b>.', ar: 'الشحنات عملت مجال E من الموجب للسالب، وقوة كهربية <b>لفوق</b> على الـ electron. لحد ما يتساووا: <span class="ltr">qE = qvB → E = vB</span>' },
      { en: 'So ΔV = El = <b>Blv</b>, and the upper end is at the higher potential, as long as the rod keeps moving.', ar: 'يبقى فرق الجهد: <span class="ltr">ΔV = E l = B l v</span>والطرف اللي فوق جهده أعلى، طول ما القضيب ماشي.' },
      { en: 'Reverse the motion and the <b>polarity is reversed</b>: now the lower end is positive.', ar: 'اعكس الحركة، <b>القطبية تتعكس</b>: الموجب بقى تحت.' }
    ];
    const [i, ctl] = useSteps(steps.length, 4600), rev = i === 5, P = y => tx(165, y, '+', 'phv9-m phv9-r'), N = y => tx(165, y, '−', 'phv9-m phv9-k');
    return html`<figure className="fig"><${Fr}>
      <svg className="phv9-svg" viewBox="0 0 330 194" role="img" aria-label="A vertical rod moving in a field into the page, with charge separated between its ends">
        ${grid([24, 54, 84, 268, 298], [20, 58, 96, 134, 172], true)}${grid([208, 238], [58, 96, 134], true)}${tx(290, 42, 'B', 'phv9-e phv9-g')}
        <rect x="150" y="12" width="30" height="170" rx="4" fill="color-mix(in srgb, var(--fig-k) 14%, var(--paper))" stroke="var(--ink)" strokeWidth="2" />
        ${!rev && html`<g><path d="M112 12H130M112 182H130M121 14V180" className="phv9-w" style=${{ strokeWidth: 1.4 }} /><rect x="112" y="86" width="18" height="22" className="phv9-gap" />${tx(121, 102, 'l', 'phv9-m phv9-i')}</g>`}
        ${rev ? html`<g>${Ln(146, 150, 88, 150, 'phv9-rd')}${tx(98, 140, 'v', 'phv9-r')}</g>` : html`<g>${Ln(184, 150, 244, 150, 'phv9-rd')}${tx(250, 155, 'v', 'phv9-r')}</g>`}
        ${i >= 2 && (rev ? html`<g>${N(28)}${N(44)}${P(164)}${P(179)}</g>` : html`<g>${P(29)}${P(45)}${N(163)}${N(178)}</g>`)}
        ${i >= 1 && i < 4 && html`<g>${Ln(165, 104, 165, 144)}<text x="184" y="128" className="phv9-k">F<tspan dy="4" style=${{ fontSize: 14.5 }}>B</tspan></text>${i === 3 && html`<g>${Ln(165, 84, 165, 52, 'phv9-rd')}<text x="184" y="74" className="phv9-r">F<tspan dy="4" style=${{ fontSize: 14.5 }}>e</tspan></text></g>`}
          <circle cx="165" cy="94" r="10" fill="var(--paper)" stroke="var(--fig-k)" strokeWidth="2" /><path d="M160 94h10" stroke="var(--ink)" strokeWidth="2.2" /></g>`}
        ${i >= 3 && !rev && html`<g>${Ln(142, 66, 142, 124, 'phv9-w')}${tx(136, 74, 'E', 'phv9-e phv9-i')}</g>`}
        ${i >= 4 && html`<g>${tx(188, rev ? 180 : 26, 'higher V', 'phv9-r')}${tx(188, rev ? 26 : 180, 'lower V', 'phv9-k')}</g>`}</svg></${Fr}>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 6: the bar on two rails (figure of problem 9), with the numbers of problems 9 and 11 ── */
  function Rails({ ar }) {
    const [v, setV] = useState(2), [B, setB] = useState(2.5), R = 6, l = 1.2, e = B * l * v, I = e / R, F = B * I * l, x = 130 + v * 28;
    return html`<figure className="fig"><${Fr}>
      <svg className="phv9-svg" viewBox="0 0 330 158" role="img" aria-label="A bar slides to the right on two rails joined by a resistor; the field is into the page; the induced current is counterclockwise">
        <rect x="34" y="26" width=${x - 34} height="106" className="phv9-hl" />${grid([84, 114, 144, 174, 204, 234, 264, 294], [44, 79, 114], true)}
        ${Wire('M316 26H34V132H316')}<path d=${`M${x} 20V138`} stroke="var(--ink)" strokeWidth="6" strokeLinecap="round" />
        ${I > 0 && Flow(`M${x} 132V26H34V132H${x}`, I, 14)}${Res(34, 79, true)}${tx(48, 84, 'R')}
        ${I > 0 && html`<g>${Arw(76, 12, 'l')}${tx(94, 17, 'I', 'phv9-k phv9-i')}${Ln(x + 5, 62, x + 44, 62, 'phv9-rd')}<text x=${x + 8} y="50" className="phv9-r">F<tspan dy="4" style=${{ fontSize: 14.5 }}>app</tspan></text>${Ln(x - 5, 96, x - 40, 96)}${tx(x - 42, 88, 'F', 'phv9-k')}</g>`}
        ${tx(300, 98, 'B', 'phv9-g')}<path d=${`M34 146H${x}M34 141v10M${x} 141v10`} className="phv9-w" style=${{ strokeWidth: 1.3 }} /><rect x=${(34 + x) / 2 - 10} y="138" width="20" height="16" className="phv9-gap" />${tx((34 + x) / 2, 151, 'x', 'phv9-m phv9-i')}</svg>
      <${Tabs} label="Magnetic field" items=${[1.25, 2.5, 5].map(b => [b, b + ' T'])} v=${B} set=${setB} />
      <${Rng} label="Speed v" val=${v + ' m/s'} min="0" max="4" step="0.5" value=${v} onInput=${z => setV(+z.target.value)} />
      <${Table} cols="1fr 1fr 1fr 1fr" rows=${[['Blv', 'I', 'BIl', 'I²R'], [[num(e) + ' V', 'phv9-k'], [num(I) + ' A', 'phv9-k'], num(F) + ' N', num(I * I * R) + ' W']]} />
      <p className="phv9-sum">R = 6 Ω, l = 1.2 m. F v = ${num(F)} × ${v} = <em>${num(F * v)} W</em></p></${Fr}>
      <${Cap} en=${v === 0 ? 'The bar is at rest: the area does not change, so there is no emf and no current.' : v === 1 && B === 2.5 ? 'Book problem 9: <b>1.00 m/s</b> gives exactly 0.500 A.' : v === 2 && B === 2.5 ? 'Book problem 11: the applied force is <b>3.00 N</b>, and all its power, <b>6.00 W</b>, goes to the resistor.' : 'The area lx grows, so a current flows. Its magnetic force F is <b>against</b> the motion; the applied force must equal it.'}
        ar=${v === 0 ? 'القضيب واقف: المساحة مش بتتغيّر، فمفيش emf ولا تيار.' : v === 1 && B === 2.5 ? 'مسألة 9 في الكتاب: سرعة <bdi dir="ltr"><b>1.00 m/s</b></bdi> بتدّي بالظبط <bdi dir="ltr">0.500 A</bdi>.' : v === 2 && B === 2.5 ? 'مسألة 11 في الكتاب: القوة <bdi dir="ltr"><b>3.00 N</b></bdi>، وكل قدرتها <bdi dir="ltr"><b>6.00 W</b></bdi> رايحة للمقاومة.' : 'المساحة بتزيد فبيمشي تيار. والقوة المغناطيسية بتاعته <b>عكس</b> الحركة، فلازم قوة الشد تساويها.'} showAr=${ar} /></figure>`;
  }

  /* ── section 9: self-induction when the switch is closed (figures A to D of the book). The curve is the usual exponential rise ── */
  function SelfInd({ ar }) {
    const steps = [
      { en: 'The switch is <b>open</b>: I = 0, and there is no field in the coil.', ar: 'المفتاح <b>مفتوح</b>: مفيش تيار، ومفيش مجال في الملف.' },
      { en: 'Close it. The current does <b>not</b> immediately reach its maximum value. The dashed line is a circuit with no coil ‡.', ar: 'اقفله. التيار <b>مش</b> بيوصل لأقصى قيمة على طول. الخط المتقطع دايرة من غير ملف ‡.' },
      { en: 'The current increases, so its magnetic flux through the coil <b>increases</b> too.', ar: 'التيار بيزيد، فالفيض بتاعه خلال الملف <b>بيزيد</b> معاه.' },
      { en: 'The growing flux induces ε<sub>L</sub>, which acts like a battery <b>against</b> the real one. The change comes from the circuit <b>itself</b>: self-inductance.', ar: 'الفيض اللي بيزيد عمل emf كأنها بطارية <b>عكس</b> الأصلية. والتغيّر جاي من الدايرة <b>نفسها</b>: self-inductance.' },
      { en: 'The current increases <b>gradually</b> to its final value. Then it is steady, dI/dt = 0, and ε<sub>L</sub> = <b>0</b>.', ar: 'التيار بيزيد <b>واحدة واحدة</b> لحد قيمته النهائية. بعدها ثابت، والـ emf المستحثة <b>صفر</b>.' }
    ];
    const [i, ctl] = useSteps(steps.length, 4800), T = [0, .12, .8, 1.3, 5][i], f = t => 1 - Math.exp(-t), X = t => 58 + t * 46, Y = c => 214 - c * 58, on = i > 0, amp = [0, .4, .8, 1.1, 1.8][i];
    const cur = b => 'M' + Array.from({ length: 41 }, (_, k) => `${X(b * k / 40).toFixed(1)} ${Y(f(b * k / 40)).toFixed(1)}`).join('L');
    return html`<figure className="fig"><${Fr}>
      <svg className="phv9-svg" viewBox="0 0 330 228" role="img" aria-label="A battery, a switch, a coil and a resistor in one loop, and the graph of the current against time">
        ${Wire('M136 28H46V116H238V28H164')}${on ? Wire('M136 28H164') : Wire('M136 28L160 12')}${Dot(136, 28)}${Dot(164, 28)}
        ${on && Flow('M46 66V28H238V116H46V78', amp)}${Bat(46, 72, 'u')}${tx(30, 62, '+', 'phv9-r phv9-m')}${tx(26, 92, 'V', 'phv9-e phv9-i')}${Res(140, 116)}${tx(140, 104, 'R', 'phv9-m phv9-i')}
        ${Ind(238, 72, true)}${tx(222, 77, 'L', 'phv9-e phv9-i')}
        ${on ? html`<g>${Arw(86, 28, 'r')}${tx(82, 48, 'I', 'phv9-k phv9-i')}</g>` : tx(140, 66, 'I = 0', 'phv9-m phv9-k')}
        ${i >= 2 && html`<g>${Ln(258, 100, 258, 42, 'phv9-x1', { style: { strokeWidth: 1 + i * .4 } })}${tx(264, 40, 'B', 'phv9-g')}</g>`}
        ${i === 3 && html`<g>${tx(224, 50, '+', 'phv9-r phv9-e')}${tx(224, 104, '−', 'phv9-r phv9-e')}<text x="270" y="78" className="phv9-r">ε<tspan dy="4" style=${{ fontSize: 14.5 }}>L</tspan></text></g>`}${i === 4 && html`<text x="266" y="78" className="phv9-r">ε<tspan dy="4" style=${{ fontSize: 14.5 }}>L</tspan><tspan dy="-4"> = 0</tspan></text>`}
        <path d="M58 220V138M52 148L58 138L64 148M50 214H318M308 208l10 6l-10 6" className="phv9-w" />${tx(48, 148, 'I', 'phv9-e phv9-i')}${tx(314, 204, 't', 'phv9-i')}${tx(50, Y(1) + 6, 'V/R', 'phv9-e')}
        ${on && html`<path d=${`M58 214V${Y(1)}H300`} fill="none" stroke="var(--graphite)" strokeWidth="1.6" strokeDasharray="5 4" />`}${on && html`<path d=${cur(T)} fill="none" stroke="var(--fig-k)" strokeWidth="3.4" />`}<circle cx=${X(T)} cy=${Y(f(T))} r="5.5" fill="var(--pen)" /></svg></${Fr}>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 10: L of a solenoid; it starts at Example 9.1 ── */
  function SolenoidL({ ar }) {
    const [s, setS] = useState({ N: 300, l: 25, A: 4, I: 1 }), { N, l, A, I } = s, m0 = 4e-7 * Math.PI, B = m0 * N * I / (l / 100), F = B * A * 1e-4, L = N * F / I, k = L / (m0 * 9e4 * 4e-4 / .25);
    const w = l * 5, n = N / 25, x0 = 165 - w / 2, ry = 19 * Math.sqrt(A / 4), dx = w / n, Duo = (key, lab, a, b, u) => html`<div role="group" aria-label=${lab}><b>${key}</b>${[a, b].map(x => html`<button key=${x} aria-pressed=${String(s[key] === x)} onClick=${() => setS(Object.assign({}, s, { [key]: x }))}>${x}${u}</button>`)}</div>`;
    return html`<figure className="fig"><${Fr}>
      <svg className="phv9-svg" viewBox="0 0 330 100" role="img" aria-label=${`A solenoid of ${N} turns, ${l} centimetres long`}>
        ${Ln(14, 48, 316, 48, 'phv9-ar', { style: { strokeWidth: 1.2 + I * 1.4 } })}${tx(318, 38, 'B', 'phv9-e phv9-k')}
        ${Array.from({ length: n }, (_, j) => html`<ellipse key=${j} cx=${(x0 + dx * (j + .5)).toFixed(1)} cy="48" rx="5" ry=${ry.toFixed(1)} fill="none" stroke="var(--pen)" strokeWidth="2.2" />`)}
        <path d=${`M${x0} 88H${x0 + w}M${x0} 83v10M${x0 + w} 83v10`} className="phv9-w" style=${{ strokeWidth: 1.3 }} /><rect x="136" y="80" width="58" height="18" className="phv9-gap" />${tx(165, 93, l + ' cm', 'phv9-m')}</svg>
      <div className="phv9-duo">${Duo('N', 'Turns N', 300, 600, '')}${Duo('l', 'Length l', 25, 50, ' cm')}${Duo('A', 'Area A', 4, 8, ' cm²')}${Duo('I', 'Current I', 1, 2, ' A')}</div>
      <${Table} cols="1fr 1.15fr 1fr" rows=${[['B (mT)', 'Φ, one turn (µWb)', 'L (mH)'], [(B * 1e3).toFixed(2), (F * 1e6).toFixed(3), [(L * 1e3).toFixed(3), 'phv9-k']]]} />
      <p className="phv9-sum">L = NΦ / I = µ₀N²A / l: <em>${num(k)} × the example</em></p></${Fr}>
      <${Cap} en=${I === 2 ? 'Twice the current: B and Φ are doubled, but <b>L stays the same</b>. L depends on the geometry only.' : N === 300 && l === 25 && A === 4 ? 'Example 9.1: 300 turns, 25 cm, 4 cm²: <b>L = 0.181 mH</b>. Now change one thing at a time. (One ring here is 25 turns.)' : 'Twice N gives <b>4 times</b> L. Twice the area gives <b>2 times</b>. Twice the length gives <b>half</b>.'}
        ar=${I === 2 ? 'التيار الضعف: المجال والفيض اتضاعفوا، لكن <b>الـ L زي ما هي</b>. بتعتمد على الشكل والأبعاد بس.' : N === 300 && l === 25 && A === 4 ? 'مثال 9.1، والـ inductance بتاعته: <span class="ltr">L = 0.181 mH</span>غيّر حاجة واحدة كل مرة. (الحلقة هنا بـ 25 لفة.)' : 'ضعف N يدّي <b>4 مرات</b> L. وضعف المساحة يدّي <b>الضعف</b>. وضعف الطول يدّي <b>النص</b>.'} showAr=${ar} /></figure>`;
  }

  /* ── section 12: Example 9.3 ── */
  function ReduceL({ ar }) {
    const steps = [
      { en: 'Example 9.3. Find the equivalent inductance. Start from the <b>far end</b>, away from the terminals.', ar: 'مثال 9.3. المطلوب الـ inductance المكافئة. ابدأ من <b>الطرف البعيد</b> عن المدخل.' },
      { en: '20 H, 12 H and 10 H carry the same current: <b>series</b>. 20 + 12 + 10 = <b>42 H</b>.', ar: 'التلاتة اللي على اليمين نفس التيار، يعني <b>series</b>: <span class="ltr">20 + 12 + 10 = 42 H</span>' },
      { en: '42 H and 7 H join the same two points: <b>parallel</b>. (42 × 7) / (42 + 7) = 294 / 49 = <b>6 H</b>.', ar: 'الـ 42 والـ 7 بين نفس النقطتين، يعني <b>parallel</b>: <span class="ltr">(42 × 7) / (42 + 7) = 6 H</span>' },
      { en: '4 H, 6 H and 8 H are in <b>series</b>: 4 + 6 + 8 = <b>18 H</b>.', ar: 'الـ 4 والـ 6 والـ 8 <b>series</b>: <span class="ltr">4 + 6 + 8 = 18 H</span>' },
      { en: 'The whole circuit acts like <b>one inductor of 18 H</b>.', ar: 'الدايرة كلها كأنها <b>ملف واحد</b>: <span class="ltr">Leq = 18 H</span>' }
    ];
    const [i, ctl] = useSteps(steps.length, 4400), hl = d => html`<path d=${d} fill="none" stroke="var(--fig-k)" strokeWidth="30" opacity=".22" strokeLinejoin="round" strokeLinecap="round" />`, k = 'phv9-k';
    return html`<figure className="fig"><${Fr}>
      <svg className="phv9-svg" viewBox="0 0 330 164" role="img" aria-label=${steps[i].en.replace(/<[^>]+>/g, '')}>
        ${i === 1 && hl('M196 36H276V124H196')}${i === 2 && hl('M150 66V94M276 66V94')}${i === 3 && hl('M70 36H150V124H70')}
        ${i < 3 && Wire('M22 36H276V124H22M150 36V124')}${i === 3 && Wire('M22 36H150V124H22')}${i === 4 && Wire('M22 36H150V124H22')}
        ${Term(20, 36)}${Term(20, 124)}
        ${i < 4 && html`<g>${Ind(82, 36)}${tx(82, 22, '4 H', 'phv9-m')}${Ind(82, 124)}${tx(82, 150, '8 H', 'phv9-m')}</g>`}
        ${i < 3 && html`<g>${Ind(150, 80, true)}${tx(166, 85, '7 H')}${Dot(150, 36)}${Dot(150, 124)}</g>`}
        ${i < 2 && html`<g>${Ind(214, 36)}${tx(214, 22, '20 H', 'phv9-m')}${Ind(276, 80, true)}${tx(290, 85, '12 H')}${Ind(214, 124)}${tx(214, 150, '10 H', 'phv9-m')}</g>`}
        ${i === 2 && html`<g>${Ind(276, 80, true)}${tx(290, 85, '42 H', k)}</g>`}${i === 3 && html`<g>${Ind(150, 80, true)}${tx(166, 85, '6 H', k)}</g>`}${i === 4 && html`<g>${Ind(150, 80, true)}${tx(166, 85, '18 H', k)}</g>`}
        ${Arw(24, 80, 'r')}<text x="8" y="66" className="phv9-i">L<tspan dy="4" style=${{ fontSize: 14.5 }}>eq</tspan></text></svg></${Fr}>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 13, problem 6: I = t² − 6t in a 90 mH inductor ── */
  function EmfTime({ ar }) {
    const [t, setT] = useState(1), I = t * t - 6 * t, s = 2 * t - 6, e = 90 * Math.abs(s), X = x => 46 + x * 44, Y = v => 30 + -v * 9.6, E = v => 170 - v * 60, sg = x => String(+x.toFixed(2)).replace('-', '−'), tl = Math.min(.9, 26 / (9.6 * Math.abs(s) || 1));
    return html`<figure className="fig"><${Fr}>
      <svg className="phv9-svg" viewBox="0 0 330 210" role="img" aria-label="The current falls to minus 9 ampere at 3 seconds and rises back; the induced emf is a falling straight line that crosses zero at 3 seconds">
        <path d="M46 124V10M36 30H322" className="phv9-w" />${tx(38, 20, 'I', 'phv9-e phv9-i')}${tx(38, Y(-9) + 5, '−9 A', 'phv9-e')}${tx(322, 22, 't', 'phv9-e phv9-i')}
        <path d=${'M' + Array.from({ length: 49 }, (_, k) => { const x = k / 8; return `${X(x).toFixed(1)} ${Y(x * x - 6 * x).toFixed(1)}`; }).join('L')} fill="none" stroke="var(--fig-k)" strokeWidth="3.2" />
        <path d=${`M${X(t - tl)} ${Y(I - tl * s)}L${X(t + tl)} ${Y(I + tl * s)}`} stroke="var(--pen)" strokeWidth="2.4" />
        <path d="M46 206V134M36 170H322" className="phv9-w" />${tx(38, 146, 'ε', 'phv9-e phv9-i')}<path d=${`M${X(0)} ${E(.54)}L${X(6)} ${E(-.54)}`} stroke="var(--pen)" strokeWidth="3" fill="none" />
        ${[1, 3, 4].map(x => html`<g key=${x}><path d=${`M${X(x)} 166v8`} className="phv9-w" />${tx(X(x), x === 1 ? 190 : 162, x + ' s', x === 1 ? 'phv9-m' : '')}</g>`)}
        <path d=${`M${X(t)} 14V204`} stroke="var(--ink)" strokeWidth="1.3" strokeDasharray="4 3" /><circle cx=${X(t)} cy=${Y(I)} r="5.5" fill="var(--fig-k)" /><circle cx=${X(t)} cy=${E(-.09 * s)} r="5.5" fill="var(--pen)" /></svg>
      <${Rng} label="Time t" val=${t.toFixed(1) + ' s'} min="0" max="6" step="0.5" value=${t} onInput=${x => setT(+x.target.value)} />
      <p className="phv9-sum">dI/dt = 2t − 6 = ${sg(s)} A/s<br/>|ε| = 0.09 × ${sg(Math.abs(s))} = <em>${sg(e)} mV</em></p></${Fr}>
      <${Cap} en=${t === 3 ? 'At <b>3.00 s</b> the current is at its lowest value, −9 A, and it stops changing for an instant. The slope is zero, so the emf is <b>zero</b>.' : t === 0 || t === 6 ? 'Here the current itself is <b>zero</b>, but it changes fastest, so the emf is the <b>largest</b> on this graph.' : 'The emf depends on the <b>slope</b> of I (the red tangent), not on the value of I. Try 1 s, 4 s and 3 s, as the problem asks.'}
        ar=${t === 3 ? 'عند <bdi dir="ltr"><b>3.00 s</b></bdi> التيار على أقل قيمة <bdi dir="ltr">−9 A</bdi> وواقف عن التغيّر لحظة. الميل صفر، فالـ emf <b>صفر</b>.' : t === 0 || t === 6 ? 'هنا التيار نفسه <b>صفر</b>، بس بيتغيّر أسرع حاجة، فالـ emf <b>أكبر</b> قيمة في الرسمة.' : 'الـ emf بتعتمد على <b>ميل</b> منحنى التيار (المماس الأحمر)، مش على قيمته. جرّب ثانية و 4 و 3 زي المسألة.'} showAr=${ar} /></figure>`;
  }

  Object.assign(window.FIGS = window.FIGS || {}, { 'ph-faraday-loop': FaradayLoop, 'ph-flux-rate': FluxRate, 'ph-flux-angle': FluxAngle, 'ph-three-ways': ThreeWays, 'ph-lenz': Lenz, 'ph-motional-rod': Rod, 'ph-sliding-bar': Rails, 'ph-self-induction': SelfInd, 'ph-solenoid-inductance': SolenoidL, 'ph-inductor-reduce': ReduceL, 'ph-inductor-emf': EmfTime });
})();

/* ── part L10 ── */
/* ── part L10 ── */
// Physics visuals, Lecture 10 (electromagnetic waves): who can cross empty space, the wave of Figure 10.1 moving, wavelength and period on two graphs, the constant ratio E/B, the direction of E × B,
// Sheet 10 questions 3 and 4, the intensity of a source that radiates in all directions, the average of S, and the radiation pressure.
// The axes are the book's: x to the lower right, y up, z to the lower left (towards you), so x × y = z. E is drawn in red and B in the course colour.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar, pop } = window.FIGKIT;
  const CSS = `
.phv10-svg{ display:block; width:100%; height:auto; max-width:460px !important; margin:0 auto; }
.phv10-svg text{ fill:var(--ink); font-family:var(--body); font-size:15px; } .phv10-svg text.phv10-m{ text-anchor:middle; } .phv10-svg text.phv10-e{ text-anchor:end; }
.phv10-svg text.phv10-k{ fill:var(--fig-k); font-weight:700; } .phv10-svg text.phv10-r{ fill:var(--pen); font-weight:700; } .phv10-svg text.phv10-g{ fill:var(--graphite); } .phv10-svg text.phv10-i{ font-style:italic; } .phv10-svg text.phv10-ok{ fill:var(--ok); font-weight:700; }
.phv10-w{ fill:none; stroke:var(--ink); stroke-width:1.8; stroke-linejoin:round; stroke-linecap:round; }
.phv10-d{ fill:none; stroke:var(--graphite); stroke-width:1.3; stroke-dasharray:4 4; }
.phv10-run{ animation:phv10-run 1.6s linear infinite; }
@keyframes phv10-run{ to{ transform:translateX(40px); } }
.phv10-back{ animation:phv10-back 1.6s linear infinite; }
@keyframes phv10-back{ to{ transform:translateX(-40px); } }
.phv10-box{ max-width:460px; margin:0 auto; color:var(--ink); }
.phv10-sum{ margin:8px 0 0; text-align:center; font-weight:700; font-size:.94rem; line-height:1.45; color:var(--ink); } .phv10-sum em{ font-style:normal; color:var(--fig-k); } .phv10-sum em.phv10-x{ color:var(--pen); }
.phv10-rg{ display:grid; grid-template-columns:1fr auto; gap:0 10px; align-items:center; margin:8px 0 0; font-size:.88rem; line-height:1.3; color:var(--ink); }
.phv10-rg input{ grid-column:1 / -1; width:100%; margin:0; min-height:28px; accent-color:var(--fig-s); } .phv10-rg b{ white-space:nowrap; }
.phv10-tabs{ display:grid; grid-auto-flow:column; grid-auto-columns:minmax(0,1fr); gap:6px; margin:8px 0 0; }
.phv10-tabs button{ font:700 .84rem/1.2 var(--body); min-height:36px; padding:5px 2px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.phv10-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.phv10-row{ display:grid; grid-template-columns:22px 1fr; gap:8px; align-items:center; } .phv10-row > b{ margin-top:8px; font-size:1rem; } .phv10-row .phv10-tabs{ gap:4px; }
.phv10-tb{ display:grid; border:1px solid var(--line); border-radius:8px; overflow:hidden; margin:8px 0 0; background:var(--paper); }
.phv10-tb span{ padding:4px 5px; font-size:.86rem; line-height:1.35; text-align:center; border-top:1px solid var(--line); color:var(--ink); } .phv10-tb span.phv10-h{ border-top:0; font-weight:700; background:var(--paper-2); } .phv10-tb span.phv10-x{ color:var(--pen); font-weight:700; } .phv10-tb span.phv10-k{ color:var(--fig-k); font-weight:700; }
.phv10-eq{ margin:0; text-align:center; font-weight:700; font-size:1.02rem; line-height:1.9; color:var(--ink); } .phv10-eq i{ font-style:normal; padding:2px 4px; border-radius:6px; border:1.5px solid transparent; } .phv10-eq i.phv10-on{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 18%, var(--paper)); }
.phv10-ls{ display:grid; gap:4px; margin:8px 0 0; } .phv10-ls div{ display:flex; justify-content:space-between; gap:8px; padding:4px 9px; border-radius:7px; border:1px solid var(--line); background:var(--paper); font-size:.88rem; line-height:1.35; color:var(--ink); } .phv10-ls div.phv10-on{ border-color:var(--fig-k); box-shadow:0 0 0 1px var(--fig-k); } .phv10-ls b{ white-space:nowrap; color:var(--fig-k); }
@media (prefers-reduced-motion: reduce){ .phv10-run, .phv10-back{ animation:none; } }
`;
  if (!document.getElementById('phv10-css')) { const s = document.createElement('style'); s.id = 'phv10-css'; s.textContent = CSS; document.head.appendChild(s); }

  /* ── small kit ── */
  const RED = 'var(--pen)', BLU = 'var(--fig-k)', INK = 'var(--ink)';
  const tx = (x, y, s, c) => html`<text x=${x} y=${y} className=${c || ''}>${s}</text>`;
  // an arrow from (x, y) to (u, v); a very short one is drawn as a plain line
  const Vec = (x, y, u, v, col, w = 2) => { const L = Math.hypot(u - x, v - y), a = Math.atan2(v - y, u - x), h = Math.min(4 + w * 1.7, L * .6), p = s => `${(u - h * Math.cos(a + s * .5)).toFixed(1)} ${(v - h * Math.sin(a + s * .5)).toFixed(1)}`;
    return html`<g key=${[x, y, u, v].map(z => z.toFixed(1)).join('_')}><path d=${`M${x.toFixed(1)} ${y.toFixed(1)}L${u.toFixed(1)} ${v.toFixed(1)}`} stroke=${col} strokeWidth=${w} strokeLinecap="round" fill="none" />${L > 7 && html`<path d=${`M${p(1)}L${u.toFixed(1)} ${v.toFixed(1)}L${p(-1)}`} stroke=${col} strokeWidth=${w} strokeLinecap="round" strokeLinejoin="round" fill="none" />`}</g>`; };
  const path = pts => 'M' + pts.map(p => p.map(z => z.toFixed(1)).join(' ')).join('L');
  const Rng = ({ label, val, ...p }) => html`<label className="phv10-rg"><span>${label}</span><b>${val}</b><input type="range" onChange=${() => {}} aria-label=${label} ...${p} /></label>`;
  const Tabs = ({ items, v, set, label }) => html`<div className="phv10-tabs" role="group" aria-label=${label}>${items.map(([k, t]) => html`<button key=${k} aria-pressed=${String(v === k)} onClick=${() => set(k)}>${t}</button>`)}</div>`;
  const Table = ({ cols, rows }) => html`<div className="phv10-tb" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => { const [t, k] = [].concat(c); return html`<span key=${i + '-' + j} className=${i === 0 ? 'phv10-h' : k || ''}>${t}</span>`; }))}</div>`;
  const Reset = ({ f }) => html`<div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${f}>↻ Reset</button></div>`;
  const Fr = ({ children }) => html`<div className="fig-stage"><div className="phv10-box" dir="ltr">${children}</div></div>`;
  const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  const sci = (x, d = 2) => { const [m, e] = x.toExponential(d).split('e'); return m + ' × 10' + [...String(+e)].map(c => SUP[c]).join(''); };
  const C = 3e8, MU = 4e-7 * Math.PI;

  /* ── section 0: with air and without air ── */
  function Medium({ ar }) {
    const [air, setAir] = useState(true);
    const sine = 'M-40 0' + Array.from({ length: 61 }, (_, k) => `L${-40 + k * 4} ${(-13 * Math.sin((-40 + k * 4) / 40 * 2 * Math.PI)).toFixed(1)}`).join('');
    // sound: the air gets denser and thinner along the direction of travel
    const dots = []; for (let j = -1; j < 5; j++) for (const [dx, r] of [[0, 0], [5, 1], [10, 2], [16, 0], [25, 1]]) dots.push([j * 40 + dx, -12 + r * 12]);
    return html`<figure className="fig"><${Fr}>
      <${Tabs} label="What is between the source and you" items=${[[true, 'Air between'], [false, 'Empty space']]} v=${air} set=${setAir} />
      <svg className="phv10-svg" viewBox="0 0 330 178" role="img" aria-label=${air ? 'With air between them both the sound and the light arrive' : 'In empty space only the light arrives'}>
        <defs><clipPath id="phv10-c1"><rect x="78" y="10" width="160" height="152" /></clipPath></defs>
        <rect x="76" y="8" width="164" height="156" rx="8" fill=${air ? 'color-mix(in srgb, var(--fig-k) 9%, var(--paper))' : 'var(--paper)'} stroke="var(--ink)" strokeWidth="1.4" strokeDasharray=${air ? '0' : '6 4'} />
        <path d="M22 38h10l14 -12v36l-14 -12h-10z" fill="var(--paper)" stroke="var(--ink)" strokeWidth="1.8" strokeLinejoin="round" />${tx(38, 82, 'sound', 'phv10-m phv10-k')}
        <circle cx="36" cy="118" r="12" fill="color-mix(in srgb, var(--pen) 22%, var(--paper))" stroke="var(--pen)" strokeWidth="1.8" /><path d="M31 131h10M32 136h8" className="phv10-w" />${tx(36, 156, 'light', 'phv10-m phv10-r')}
        <g clipPath="url(#phv10-c1)">
          ${air ? html`<g transform="translate(78 44)"><g className="phv10-run">${dots.map(([x, y], i) => html`<circle key=${i} cx=${x} cy=${y} r="2.6" fill="var(--fig-k)" />`)}</g></g>` : tx(158, 49, 'no medium, no sound', 'phv10-m phv10-g')}
          <g transform="translate(78 122)"><g className="phv10-run"><path d=${sine} fill="none" stroke="var(--pen)" strokeWidth="2.6" /></g></g></g>
        ${air ? html`<g>${Vec(248, 44, 272, 44, BLU, 2.6)}${tx(278, 49, 'heard', 'phv10-k')}</g>` : tx(250, 49, 'nothing')}
        ${Vec(248, 122, 272, 122, RED, 2.6)}${tx(278, 127, 'seen', 'phv10-r')}</svg></${Fr}>
      <${Cap} en=${air ? 'Sound is a <b>mechanical</b> wave: the air itself is disturbed. Light is an <b>electromagnetic</b> wave. With air between, both arrive. Now take the air away.' : 'Without a medium the mechanical wave has nothing to disturb. The electromagnetic wave does not care: it <b>can propagate through empty space</b>.'}
        ar=${air ? 'الصوت موجة <b>ميكانيكية</b>: الهوا نفسه هو اللي بيضطرب. والضوء موجة <b>كهرومغناطيسية</b>. في وجود الهوا الاتنين بيوصلوا. دلوقتي شيل الهوا.' : 'من غير وسط، الموجة الميكانيكية مالهاش حاجة تهزّها. لكن الكهرومغناطيسية مش فارق معاها: <b>بتمشي في الفراغ</b> عادي.'} showAr=${ar} /></figure>`;
  }

  /* ── section 1: the travelling wave of Figure 10.1 ── */
  const O = [46, 84], AX = [206, 66]; // origin, and one wavelength along the x axis on the screen
  const at = s => [O[0] + AX[0] * s, O[1] + AX[1] * s];
  function Wave({ ar }) {
    const [n, setN] = useState(0), [sh, setSh] = useState('both'), t = n / 8, f = s => Math.cos(2 * Math.PI * (s - t));
    const S = Array.from({ length: 101 }, (_, i) => i / 80), A = Array.from({ length: 21 }, (_, i) => i / 16);
    const Ep = s => { const [x, y] = at(s); return [x, y - 58 * f(s)]; }, Bp = s => { const [x, y] = at(s); return [x - 42 * f(s), y + 25 * f(s)]; };
    const e = sh !== 'B', b = sh !== 'E', [cx, cy] = at(t), end = at(1.32);
    return html`<figure className="fig"><${Fr}>
      <${Tabs} label="Which field" items=${[['E', 'E only'], ['B', 'B only'], ['both', 'Both']]} v=${sh} set=${setSh} />
      <svg className="phv10-svg" viewBox="0 0 330 222" role="img" aria-label="The electric field swings up and down in the xy plane, the magnetic field swings in the horizontal xz plane, and both move along plus x">
        ${Vec(O[0], O[1], O[0], 10, INK, 1.5)}${tx(54, 18, 'y', 'phv10-i')}${Vec(O[0], O[1], end[0], end[1], INK, 1.5)}${tx(306, 190, 'x', 'phv10-i')}${Vec(O[0], O[1], 2, 110, INK, 1.5)}${tx(6, 130, 'z', 'phv10-i')}
        ${b && html`<g><path d=${path(S.map(Bp))} fill="none" stroke=${BLU} strokeWidth="2.2" />${A.map(s => { const p = at(s), q = Bp(s); return Vec(p[0], p[1], q[0], q[1], BLU, 1.6); })}</g>`}
        ${e && html`<g><path d=${path(S.map(Ep))} fill="none" stroke=${RED} strokeWidth="2.2" />${A.map(s => { const p = at(s), q = Ep(s); return Vec(p[0], p[1], q[0], q[1], RED, 1.6); })}</g>`}
        <circle cx=${cx.toFixed(1)} cy=${cy.toFixed(1)} r="5" fill="var(--ink)" />${tx(180, 18, 'E: up and down', 'phv10-r')}${tx(180, 38, 'B: sideways', 'phv10-k')}
        ${Vec(208, 58, 258, 74, 'var(--ok)', 3)}${tx(266, 80, 'c', 'phv10-ok phv10-i')}${tx(20, 208, '● the same crest, all the time')}</svg>
      <${Rng} label="Time" val=${n === 0 ? 't = 0' : n === 8 ? 't = T' : `t = ${n}/8 T`} min="0" max="8" step="1" value=${n} onInput=${ev => setN(+ev.target.value)} /></${Fr}>
      <${Cap} en=${n === 8 ? 'After one full period T the crest has moved exactly <b>one wavelength</b> λ along +x: so c = λ / T = λ f.' : sh === 'both' ? 'Figure 10.1. E is in the <b>xy</b> plane, B in the <b>xz</b> plane. They are maximum at the same places and zero at the same places. Drag the time.' : sh === 'E' ? 'The electric field alone: its arrows are along <b>y</b>, never along the motion.' : 'The magnetic field alone: its arrows are along <b>z</b>, never along the motion.'}
        ar=${n === 8 ? 'بعد زمن دوري كامل القمة مشيت <b>طول موجي واحد</b> بالظبط ناحية x الموجب: <span class="ltr">c = λ / T = λ f</span>' : sh === 'both' ? 'شكل 10.1. المجال الكهربي في المستوى <b>xy</b> والمغناطيسي في المستوى <b>xz</b>. أقصى قيمة ليهم في نفس الأماكن، والصفر كمان. حرّك الزمن.' : sh === 'E' ? 'المجال الكهربي لوحده: أسهمه على محور <b>y</b>، وعمرها ما تبقى مع اتجاه الحركة.' : 'المجال المغناطيسي لوحده: أسهمه على محور <b>z</b>، وعمرها ما تبقى مع اتجاه الحركة.'} showAr=${ar} />
      <${Reset} f=${() => { setN(0); setSh('both'); }} /></figure>`;
  }

  /* ── section 2: the wavelength is read on x, the period is read on t ── */
  function TwoGraphs({ ar }) {
    const [m, setM] = useState('x'), [f, setF] = useState(40), X = m === 'x', lam = 300 / f, T = 1000 / f, per = X ? lam : T, max = X ? 15 : 50;
    const sx = v => 40 + v / max * 250, pts = Array.from({ length: 201 }, (_, i) => { const v = max * i / 200; return [sx(v), 82 - 46 * Math.cos(2 * Math.PI * v / per)]; });
    const r = (v, d) => String(+v.toFixed(d));
    return html`<figure className="fig"><${Fr}>
      <${Tabs} label="Which graph" items=${[['x', 'Freeze the time'], ['t', 'Stay at one point']]} v=${m} set=${setM} />
      <svg className="phv10-svg" viewBox="0 0 330 176" role="img" aria-label=${X ? 'Graph of E against x, one wavelength between two crests' : 'Graph of E against t, one period between two crests'}>
        <path d="M40 150V14M34 24L40 14L46 24" className="phv10-w" /><path d="M30 82H318M308 76l10 6l-10 6" className="phv10-w" />${tx(50, 20, 'E', 'phv10-r phv10-i')}${tx(306, 104, X ? 'x' : 't', 'phv10-i')}
        ${(X ? [5, 10, 15] : [10, 20, 30, 40, 50]).map(v => html`<g key=${v}><path d=${`M${sx(v)} 78v8`} className="phv10-w" />${tx(sx(v), 168, X ? v + ' m' : v + (v === 50 ? ' ns' : ''), 'phv10-m phv10-g')}<path d=${`M${sx(v)} 88V152`} className="phv10-d" /></g>`)}
        <path d=${path(pts)} fill="none" stroke=${RED} strokeWidth="2.8" />
        <path d=${`M40 26H${sx(per)}M47 21L40 26L47 31M${sx(per) - 7} 21L${sx(per)} 26L${sx(per) - 7} 31`} stroke=${BLU} strokeWidth="2.4" fill="none" />${tx((40 + sx(per)) / 2 + (per > max * .4 ? 0 : 8), 17, X ? 'λ' : 'T', 'phv10-m phv10-k')}</svg>
      <${Rng} label="Frequency f" val=${f + ' MHz'} min="20" max="60" step="20" value=${f} onInput=${e => setF(+e.target.value)} />
      <p className="phv10-sum">${X ? html`λ = c / f = <em>${r(lam, 1)} m</em><br/>k = 2π / λ = <em>${(2 * Math.PI / lam).toFixed(3)} rad/m</em>` : html`T = 1 / f = <em>${r(T, 1)} ns</em><br/>ω = 2π f = <em>${sci(2 * Math.PI * f * 1e6)} rad/s</em>`}</p></${Fr}>
      <${Cap} en=${X ? 'A <b>photo</b> of the wave: from crest to crest along <b>x</b> is the <b>wavelength λ</b>, and k belongs to it. Raise f: λ gets shorter.' : 'You stand still and the wave passes: from crest to crest along <b>t</b> is the <b>period T</b>, and ω belongs to it. Same shape, different axis.'}
        ar=${X ? '<b>صورة</b> للموجة: من قمة لقمة على محور x دي الـ <b>wavelength λ</b>، ومعاها k. زوّد التردد: الطول الموجي بيقصر.' : 'إنت واقف مكانك والموجة بتعدّي: من قمة لقمة على محور الزمن ده الـ <b>period T</b>، ومعاه ω. نفس الشكل بس المحور مختلف.'} showAr=${ar} />
      <${Reset} f=${() => { setM('x'); setF(40); }} /></figure>`;
  }

  /* ── section 4: E / B is the same number at every instant ── */
  function Ratio({ ar }) {
    const [n, setN] = useState(1), c = Math.cos(n * Math.PI / 6), zero = n % 6 === 3, E = 750 * c, B = 2.5 * c;
    const X = i => 40 + i * 21, crv = h => path(Array.from({ length: 73 }, (_, i) => [40 + i * 3.5, 84 - h * Math.cos(i / 6 * Math.PI / 6)]));
    return html`<figure className="fig"><${Fr}>
      <svg className="phv10-svg" viewBox="0 0 330 160" role="img" aria-label="The curves of E and B rise and fall together">
        <path d="M40 148V16M34 26L40 16L46 26" className="phv10-w" /><path d="M30 84H320M310 78l10 6l-10 6" className="phv10-w" />${tx(294, 106, 'time', 'phv10-g')}
        <path d=${crv(58)} fill="none" stroke=${RED} strokeWidth="2.6" /><path d=${crv(34)} fill="none" stroke=${BLU} strokeWidth="2.6" />${tx(74, 30, 'E', 'phv10-r phv10-i')}${tx(56, 73, 'B', 'phv10-k phv10-i')}
        <path d=${`M${X(n)} 14V152`} className="phv10-d" /><circle cx=${X(n)} cy=${84 - 58 * c} r="5.5" fill=${RED} /><circle cx=${X(n)} cy=${84 - 34 * c} r="5.5" fill=${BLU} /></svg>
      <${Rng} label="Move along the time axis" val="" min="0" max="12" step="1" value=${n} onInput=${e => setN(+e.target.value)} />
      <${Table} cols="1fr 1fr 1.2fr" rows=${[['E (N/C)', 'B (T)', 'E / B (m/s)'], [[zero ? '0' : E.toFixed(0).replace('-', '−'), 'phv10-x'], [zero ? '0' : B.toFixed(2).replace('-', '−') + ' × 10⁻⁶', 'phv10-k'], zero ? 'both are 0' : ['3 × 10⁸', '']]]} /></${Fr}>
      <${Cap} en=${zero ? 'E crosses zero, and B crosses zero <b>at the same instant</b>. They can never be zero and maximum together.' : 'Numbers of Example 10.1. The fields change all the time, but <b>E / B stays c</b>. (The two curves are drawn on different scales: B is a very small number.)'}
        ar=${zero ? 'المجال الكهربي عدّى بالصفر، والمغناطيسي كمان <b>في نفس اللحظة</b>. مستحيل واحد يبقى صفر والتاني أقصى قيمة.' : 'أرقام مثال 10.1. المجالين بيتغيّروا طول الوقت، بس <b>النسبة بينهم ثابتة وبتساوي c</b>. (كل منحنى مرسوم بمقياس مختلف، لأن المغناطيسي رقم صغير جدا.)'} showAr=${ar} />
      <${Reset} f=${() => setN(1)} /></figure>`;
  }

  /* ── axes in space, shared by the next two visuals ── */
  const U = { x: [82, 27], y: [0, -78], z: [-64, 39] }, CO = [160, 104];
  const end3 = (k, s, m = 1) => [CO[0] + U[k][0] * s * m, CO[1] + U[k][1] * s * m];
  const Axes = () => html`<g>${['x', 'y', 'z'].map(k => { const p = end3(k, 1, 1.22), q = end3(k, -1, 1.1), l = end3(k, 1, 1.38); return html`<g key=${k}><path d=${path([CO, q])} className="phv10-d" />${Vec(CO[0], CO[1], p[0], p[1], 'var(--graphite)', 1.4)}${tx(k === 'y' ? 146 : l[0], k === 'y' ? 18 : l[1] + 5, k, 'phv10-m phv10-i phv10-g')}</g>`; })}</g>`;
  const LAB = { E: [RED, 'phv10-r'], B: [BLU, 'phv10-k'], c: ['var(--ok)', 'phv10-ok'] };
  // a field arrow of the given name along axis k, sign s, with its letter beside the tip
  const Fld = (nm, k, s, txt) => { const p = end3(k, s, .92), o = { x: [0, -10], y: [16, 4], z: [-4, s > 0 ? 22 : -10] }[k]; return html`<g key=${nm}>${Vec(CO[0], CO[1], p[0], p[1], LAB[nm][0], 4)}${tx(p[0] + o[0], p[1] + o[1], txt || nm, 'phv10-m ' + LAB[nm][1])}</g>`; };
  const cross = (a, b) => { if (a[1] === b[1]) return null; const i = 'xyz'.indexOf(a[1]), j = 'xyz'.indexOf(b[1]), k = 3 - i - j, s = (j - i + 3) % 3 === 1 ? 1 : -1; return [s * (a[0] === '+' ? 1 : -1) * (b[0] === '+' ? 1 : -1), 'xyz'[k]]; };
  const DIR = ['+x', '−x', '+y', '−y', '+z', '−z'];

  /* ── section 4: E × B points along the motion ── */
  function Cross({ ar }) {
    const [e, setE] = useState('+y'), [b, setB] = useState('+z'), r = cross(e, b), sg = v => v[0] === '+' ? 1 : -1;
    return html`<figure className="fig"><${Fr}>
      <svg className="phv10-svg" viewBox="0 0 330 210" role="img" aria-label=${r ? `E along ${e}, B along ${b}, the wave moves along ${r[0] > 0 ? '+' : '−'}${r[1]}` : 'E and B are on the same axis, which is impossible in a wave'}>
        <${Axes} />${Fld('B', b[1], sg(b))}${Fld('E', e[1], sg(e))}${r && Fld('c', r[1], r[0])}</svg>
      <div className="phv10-row"><b style=${{ color: RED }}>E</b><${Tabs} label="Direction of E" items=${DIR.map(d => [d, d])} v=${e} set=${setE} /></div>
      <div className="phv10-row"><b style=${{ color: BLU }}>B</b><${Tabs} label="Direction of B" items=${DIR.map(d => [d, d])} v=${b} set=${setB} /></div>
      <p className="phv10-sum">${r ? html`E × B: the wave moves along <em>${r[0] > 0 ? '+' : '−'}${r[1]}</em>` : html`<em className="phv10-x">Not a wave: E and B on one axis</em>`}</p></${Fr}>
      <${Cap} en=${!r ? 'E and B must be <b>perpendicular</b> to each other. Choose another axis for one of them.' : e === '+y' && b === '+z' ? 'The lecture\'s wave: E along +y, B along +z, motion along <b>+x</b>. Flip <b>one</b> field and see where the wave goes.' : r[1] === 'x' && r[0] > 0 ? 'Again <b>+x</b>. Flipping <b>both</b> fields keeps the direction of motion.' : 'The motion is always perpendicular to both fields. Changing the order or flipping one field <b>reverses</b> it.'}
        ar=${!r ? 'المجالين لازم يبقوا <b>عموديين</b> على بعض. اختار محور تاني لواحد فيهم.' : e === '+y' && b === '+z' ? 'موجة المحاضرة: الكهربي على <bdi dir="ltr">+y</bdi> والمغناطيسي على <bdi dir="ltr">+z</bdi> والحركة على <b><bdi dir="ltr">+x</bdi></b>. اقلب <b>واحد</b> بس وشوف الموجة هتروح فين.' : r[1] === 'x' && r[0] > 0 ? 'برضه <b><bdi dir="ltr">+x</bdi></b>. لو قلبت <b>الاتنين</b> مع بعض اتجاه الحركة مش بيتغيّر.' : 'الحركة دايمًا عمودية على المجالين. ولو قلبت واحد بس أو عكست الترتيب، الاتجاه <b>بينعكس</b>.'} showAr=${ar} />
      <${Reset} f=${() => { setE('+y'); setB('+z'); }} /></figure>`;
  }

  /* ── section 7: Sheet 10, question 3 ── */
  function Q3({ ar }) {
    const steps = [
      { en: 'Question 3. The wave moves along <b>+x</b>, λ = 50.0 m, and at this instant E has its maximum, 22.0 V/m, along <b>−y</b>. Find B.', ar: 'سؤال 3. الموجة ماشية على <bdi dir="ltr">+x</bdi> وطولها <bdi dir="ltr">50.0 m</bdi>، والمجال الكهربي في أقصى قيمة <bdi dir="ltr">22.0 V/m</bdi> ناحية <bdi dir="ltr">−y</bdi>. هات B.' },
      { en: 'Size first: B = E / c = 22.0 / (3 × 10⁸) = 7.33 × 10⁻⁸ T = <b>73.3 nT</b>.', ar: 'المقدار الأول: <span class="ltr">B = E / c = 22.0 / (3 × 10⁸)</span><span class="ltr">B = 7.33 × 10⁻⁸ T = 73.3 nT</span>' },
      { en: 'B is on the z axis. Try <b>+z</b>: (−y) × (+z) = <b>−x</b>. The wave would go backwards. Wrong.', ar: 'المغناطيسي على محور z. جرّب <bdi dir="ltr">+z</bdi>: <span class="ltr">(−y) × (+z) = −x</span>كده الموجة ماشية لورا. غلط.' },
      { en: 'Try <b>−z</b>: (−y) × (−z) = <b>+x</b>. Right: E flipped, so B flipped too.', ar: 'جرّب <bdi dir="ltr">−z</bdi>: <span class="ltr">(−y) × (−z) = +x</span>صح: الكهربي اتقلب، فالمغناطيسي اتقلب معاه.' },
      { en: 'Then k = 2π / 50 = 0.126 rad/m and ω = 3.77 × 10⁷ rad/s: <b>B = −73.3 cos(0.126x − 3.77 × 10⁷ t)</b> nT, along the z unit vector.', ar: 'بعدها نكتب المعادلة بالـ nT على متجه الوحدة بتاع z: <span class="ltr">k = 0.126 rad/m, ω = 3.77 × 10⁷ rad/s</span><span class="ltr">B = −73.3 cos(0.126x − 3.77 × 10⁷ t)</span>' }
    ];
    const [i, ctl] = useSteps(steps.length, 5000);
    return html`<figure className="fig"><${Fr}>
      <svg className="phv10-svg" viewBox="0 0 330 210" role="img" aria-label=${i === 2 ? 'E along minus y and B along plus z give a motion along minus x: wrong' : 'E along minus y, motion along plus x' + (i > 2 ? ', B along minus z' : '')}>
        <${Axes} />${i === 2 ? html`<g>${Fld('B', 'z', 1, 'B ?')}${Fld('c', 'x', -1, 'c ✗')}</g>` : html`<g>${i > 2 && Fld('B', 'z', -1)}${Fld('c', 'x', 1)}</g>`}${Fld('E', 'y', -1)}
        ${i >= 1 && tx(322, 24, 'B = 73.3 nT', 'phv10-e phv10-k')}</svg></${Fr}>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 7: Sheet 10, question 4 (in two exams): everything is inside the equation ── */
  function Q4({ ar }) {
    const steps = [
      { en: 'Question 4, asked in two exams. Put it beside <b>E = E<sub>max</sub> cos(kx − ωt)</b> and read.', ar: 'سؤال 4، جه في امتحانين. حطّه جنب المعادلة العامة واقرا: <span class="ltr">E = E<sub>max</sub> cos(kx − ωt)</span>' },
      { en: 'The number before cos is the <b>amplitude</b>.', ar: 'الرقم اللي قبل الـ cos هو <b>القيمة العظمى</b>.' },
      { en: 'The number multiplied by x is <b>k</b>. It is not the wavelength.', ar: 'الرقم المضروب في x هو <b>k</b>. ومش هو الطول الموجي.' },
      { en: 'Divide the electric amplitude by c: 100 / (3 × 10⁸).', ar: 'اقسم قيمة الكهربي العظمى على c: <span class="ltr">100 / (3 × 10⁸)</span>' },
      { en: 'From k = 2π / λ: λ = 2π / 10⁷.', ar: 'من تعريف k: <span class="ltr">λ = 2π / k = 2π / 10⁷</span>' },
      { en: 'From c = λ f: f = (3 × 10⁸) / (6.28 × 10⁻⁷).', ar: 'من علاقة السرعة: <span class="ltr">f = c / λ = (3 × 10⁸) / (6.28 × 10⁻⁷)</span>' },
      { en: 'The 2023/24 paper also wants B: ω = ck, then the <b>same cos</b> with the magnetic amplitude.', ar: 'امتحان 2023/24 طلب معادلة B كمان: هات ω من <bdi dir="ltr">ω = ck</bdi>، وبعدها <b>نفس الـ cos</b> بالقيمة العظمى للمغناطيسي.' }
    ];
    const [i, ctl] = useSteps(steps.length, 4200), on = k => i === k ? 'phv10-on' : '';
    const rows = [[1, 'Amplitude of E', '100 V/m'], [2, 'Wave number k', '1 × 10⁷ rad/m'], [3, 'Amplitude of B', '3.33 × 10⁻⁷ T'], [4, 'Wavelength λ', '6.28 × 10⁻⁷ m'], [5, 'Frequency f', '4.77 × 10¹⁴ Hz'], [6, 'ω = ck', '3 × 10¹⁵ rad/s']];
    return html`<figure className="fig"><${Fr}>
      <p className="phv10-eq">E = <i className=${on(1)}>100</i> cos(<i className=${on(2)}>1 × 10⁷</i> x − <i className=${on(6)}>ω</i> t)</p>
      <div className="phv10-ls">${rows.map(([k, a, b]) => html`<div key=${k} className=${on(k)}><span>${a}</span><b>${i >= k ? b : '?'}</b></div>`)}</div>
      <p className=${'phv10-sum ' + pop(i >= 6)}>B = 3.33 × 10⁻⁷ cos(10⁷ x − 3 × 10¹⁵ t)</p></${Fr}>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 9: a source that radiates in all directions ── */
  function Sphere({ ar }) {
    const [n, setN] = useState(1), r = n * 10, I = 100 / (4 * Math.PI * r * r);
    const box = k => { const x = 24 + k * 80, h = k * 21, w = h * .5; return { x, h, w, p: (u, v) => [x + (u - .5) * w, 86 + (v - .5) * h * 1.6 + (u - .5) * h * .35] }; };
    const q = box(n), grid = []; for (let i = 0; i <= n; i++) { grid.push(path([q.p(i / n, 0), q.p(i / n, 1)])); grid.push(path([q.p(0, i / n), q.p(1, i / n)])); }
    return html`<figure className="fig"><${Fr}>
      <svg className="phv10-svg" viewBox="0 0 330 178" role="img" aria-label=${`At ${r} metres the same power covers ${n * n} squares`}>
        ${[[0, 0], [1, 0], [0, 1], [1, 1]].map(([u, v]) => html`<path key=${u + '' + v} d=${path([[24, 86], q.p(u, v)])} stroke=${RED} strokeWidth="1.3" fill="none" opacity=".7" />`)}
        ${[1, 2, 3].filter(k => k !== n).map(k => { const g = box(k); return html`<path key=${k} d=${path([g.p(0, 0), g.p(1, 0), g.p(1, 1), g.p(0, 1), g.p(0, 0)])} className="phv10-d" />`; })}
        <path d=${path([q.p(0, 0), q.p(1, 0), q.p(1, 1), q.p(0, 1)]) + 'Z'} fill=${BLU} fillOpacity=${(.75 / (n * n)).toFixed(2)} /><path d=${grid.join('')} stroke=${BLU} strokeWidth="2" fill="none" />
        <circle cx="24" cy="86" r="9" fill="color-mix(in srgb, var(--pen) 30%, var(--paper))" stroke=${RED} strokeWidth="2" />${tx(6, 118, '100 W', 'phv10-r')}
        ${[1, 2, 3].map(k => tx(24 + k * 80, 172, k * 10 + ' m', 'phv10-m ' + (k === n ? 'phv10-k' : 'phv10-g')))}</svg>
      <${Rng} label="Distance r" val=${r + ' m'} min="1" max="3" step="1" value=${n} onInput=${e => setN(+e.target.value)} />
      <p className="phv10-sum">I = power / 4πr² = 100 / (4π × ${r}²)<br/>I = <em>${I.toFixed(n === 1 ? 3 : 4)} W/m²</em></p></${Fr}>
      <${Cap} en=${n === 1 ? 'The book\'s question: a 100 W source, 10 m away. The power is spread over a <b>sphere</b>. Now go farther.' : `At ${n} times the distance the same power covers <b>${n * n} times</b> the area, so the intensity is <b>1/${n * n}</b>.`}
        ar=${n === 1 ? 'مصدر <bdi dir="ltr">100 W</bdi> على بعد <bdi dir="ltr">10 m</bdi>، زي سؤال الكتاب. القدرة متوزعة على <b>سطح كرة</b>. دلوقتي ابعد.' : `المسافة بقت ${n === 2 ? 'الضعف' : '3 أضعاف'}، فنفس القدرة متوزعة على مساحة قد الأولى <b>${n * n} مرات</b>، والشدة بقت <b><bdi dir="ltr">1/${n * n}</bdi></b>.`} showAr=${ar} />
      <${Reset} f=${() => setN(1)} /></figure>`;
  }

  /* ── section 9: the peak of S and its average ── */
  function Average({ ar }) {
    const [E, setE] = useState(200), P = E * E / (MU * C), I = P / 2, H = 112 * (E / 300) ** 2, Y = v => 142 - v, pts = Array.from({ length: 121 }, (_, i) => [40 + i * 2.1, Y(H * Math.cos(i / 60 * Math.PI) ** 2)]);
    return html`<figure className="fig"><${Fr}>
      <svg className="phv10-svg" viewBox="0 0 330 172" role="img" aria-label="S against time: it swings between zero and its peak, and its average is half of the peak">
        <path d=${path(pts) + `L292 142L40 142Z`} fill=${BLU} opacity=".18" /><path d="M40 152V14M34 24L40 14L46 24" className="phv10-w" /><path d="M30 142H318M308 136l10 6l-10 6" className="phv10-w" />${tx(50, 22, 'S', 'phv10-i')}${tx(306, 162, 't', 'phv10-i')}
        <path d=${path(pts)} fill="none" stroke=${BLU} strokeWidth="2.8" /><path d=${`M40 ${Y(H / 2)}H306`} stroke=${RED} strokeWidth="2.6" strokeDasharray="7 4" />
        ${tx(304, Y(H / 2) - 7, 'I', 'phv10-r phv10-i')}${tx(166, 164, 'one period of the wave', 'phv10-m phv10-g')}</svg>
      <${Rng} label="Electric amplitude" val=${E + ' V/m'} min="100" max="300" step="100" value=${E} onInput=${e => setE(+e.target.value)} />
      <${Table} cols="1fr 1fr" rows=${[['Peak of S', 'Average = I'], [[P.toFixed(1) + ' W/m²', 'phv10-k'], [I.toFixed(1) + ' W/m²', 'phv10-x']]]} /></${Fr}>
      <${Cap} en=${E === 200 ? 'S follows cos², so it is never negative and its average is <b>half</b> its peak ‡. That is the 2 in I = E<sub>max</sub>² / (2μ₀c).' : E === 300 ? 'Three times 100 V/m gives <b>nine</b> times the intensity: I follows the <b>square</b> of the amplitude.' : '100 V/m gives 13.3 W/m². Without the 2 you would write 26.5, the peak: the usual wrong choice.'}
        ar=${E === 200 ? 'المقدار S ماشي مع <bdi dir="ltr">cos²</bdi>، فعمره ما يبقى سالب ومتوسطه <b>نص</b> القمة ‡. ده سبب الـ 2 في القانون: <span class="ltr">I = E<sub>max</sub>² / (2μ₀c)</span>' : E === 300 ? 'المجال 3 أضعاف الـ <bdi dir="ltr">100 V/m</bdi>، والشدة <b>9 أضعاف</b>: الشدة مع <b>مربع</b> القيمة العظمى.' : 'المجال <bdi dir="ltr">100 V/m</bdi> بيدّي <bdi dir="ltr">13.3 W/m²</bdi>. من غير الـ 2 هتكتب <bdi dir="ltr">26.5</bdi>، ودي القمة: الاختيار الغلط المشهور.'} showAr=${ar} />
      <${Reset} f=${() => setE(200)} /></figure>`;
  }

  /* ── section 10: absorb, reflect, or a bit of both ── */
  function Pressure({ ar }) {
    const [a, setA] = useState(1), back = a - 1, P = a * 25 / C, L = 44 * a;
    const sine = 'M-40 0' + Array.from({ length: 71 }, (_, k) => `L${-40 + k * 4} ${(-11 * Math.sin((-40 + k * 4) / 40 * 2 * Math.PI)).toFixed(1)}`).join('');
    return html`<figure className="fig"><${Fr}>
      <svg className="phv10-svg" viewBox="0 0 330 150" role="img" aria-label=${a === 1 ? 'The surface absorbs the whole wave' : a === 2 ? 'The surface reflects the whole wave back' : 'The surface absorbs a part and reflects a part'}>
        <defs><clipPath id="phv10-c2"><rect x="14" y="0" width="182" height="150" /></clipPath></defs>
        <g clipPath="url(#phv10-c2)"><g transform="translate(14 46)"><g className="phv10-run"><path d=${sine} fill="none" stroke=${RED} strokeWidth="2.6" /></g></g>
          ${back > 0 && html`<g transform="translate(14 104)" opacity=${(.25 + .75 * back).toFixed(2)}><g className="phv10-back"><path d=${sine} fill="none" stroke=${RED} strokeWidth=${(1 + 1.6 * back).toFixed(1)} strokeDasharray=${a < 2 ? '7 4' : '0'} /></g></g>`}</g>
        <rect x="198" y="12" width="16" height="118" rx="3" fill=${`color-mix(in srgb, var(--ink) ${Math.round(85 - 70 * back)}%, var(--paper))`} stroke="var(--ink)" strokeWidth="1.8" />
        ${Vec(96, 22, 136, 22, RED, 2.6)}${tx(18, 24, 'arrives', 'phv10-r')}${back > 0 && html`<g>${Vec(136, 128, 96, 128, RED, 2.6)}${tx(18, 142, 'goes back', 'phv10-r')}</g>`}
        ${Vec(222, 72, 222 + L, 72, BLU, 5)}${tx(222, 104, 'push', 'phv10-k')}</svg>
      <${Rng} label="α" val=${a.toFixed(2)} min="1" max="2" step="0.25" value=${a} onInput=${e => setA(+e.target.value)} />
      <p className="phv10-sum">P = α S / c = ${a} × 25.0 / (3 × 10⁸)<br/>P = <em>${sci(P)} N/m²</em></p></${Fr}>
      <${Cap} en=${a === 1 ? '<b>Fully absorbed</b>, α = 1 (problem 11 of the book: 25.0 W/m²). The surface receives the momentum U/c. Slide α up.' : a === 2 ? '<b>Perfectly reflected</b>, α = 2. The wave turns back, the momentum given is 2U/c, and the pressure is <b>double</b>.' : 'A part is absorbed and a part is reflected: α is <b>between 1 and 2</b>. Never below 1, never above 2.'}
        ar=${a === 1 ? 'السطح <b>امتص الموجة كلها</b>، يعني α بواحد (مسألة 11: <bdi dir="ltr">25.0 W/m²</bdi>). وكمية الحركة اللي أخدها <bdi dir="ltr">U/c</bdi>. زوّد α.' : a === 2 ? 'السطح <b>عكس الموجة كلها</b>، يعني α باتنين. الموجة رجعت، وكمية الحركة <bdi dir="ltr">2U/c</bdi>، والضغط بقى <b>الضعف</b>.' : 'جزء اتمص وجزء انعكس: α <b>بين 1 و 2</b>. عمرها ما تقل عن 1 ولا تزيد عن 2.'} showAr=${ar} />
      <${Reset} f=${() => setA(1)} /></figure>`;
  }

  Object.assign(window.FIGS = window.FIGS || {}, { 'ph-em-medium': Medium, 'ph-em-wave': Wave, 'ph-em-two-graphs': TwoGraphs, 'ph-em-ratio': Ratio, 'ph-em-cross': Cross, 'ph-em-sheet10-q3': Q3, 'ph-em-sheet10-q4': Q4, 'ph-em-sphere': Sphere, 'ph-em-average': Average, 'ph-em-pressure': Pressure });
})();
