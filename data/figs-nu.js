// Visuals for the Numerical Analysis notes (names 'nu-…'), built on figs.js (window.FIGKIT).
// Every label and caption comes from the course material and the site's notes. build.mjs copies this file to data/; app.js loads it on demand.
(function(){ if (!document.getElementById('fnu-accent')) { const s = document.createElement('style'); s.id = 'fnu-accent'; s.textContent = '[data-fig^="nu-"]{ --fig-k: var(--k-hci); --fig-s: var(--s-hci); }'; document.head.appendChild(s); } })();
/* ── part L1 ── */
// Numerical Analysis visuals, Lecture 1 (errors and rounding): the rounding machine (decimal places against significant figures, any number), counting significant digits, the error on a number line,
// the error calculator, the slope of 7e^(0.5x) with a finite h, halving h without the true value, the series of e^x with its trusted digits, the Patriot clock, and rectangles under x squared.
// Every result is computed here. The rounding machine and the calculator work on the typed digits with whole numbers, so no binary round-off gets into an answer.
(function () {
  const { useState } = React;
  const { html, Cap, Bar, useSteps } = window.FIGKIT;
  const CSS = `
.nuv1-w{ --nk:var(--fig-k, var(--ink)); --ns:var(--fig-s, var(--ink)); max-width:440px; margin:0 auto; color:var(--ink); }
.nuv1-in{ display:grid; grid-template-columns:minmax(0,1fr) auto; gap:8px; align-items:end; margin:0 0 8px; }
.nuv1-in.nuv1-i2{ grid-template-columns:repeat(2, minmax(0,1fr)); }
.nuv1-in label{ display:block; min-width:0; font-size:.8rem; line-height:1.3; color:var(--graphite); }
.nuv1-in input{ display:block; box-sizing:border-box; width:100%; min-width:0; height:38px; margin:2px 0 0; padding:0 9px; font:600 16px/1 var(--mono); color:var(--ink); background:var(--paper); border:1.5px solid var(--line); border-radius:8px; }
.nuv1-in input[aria-invalid="true"]{ border-color:var(--pen); }
.nuv1-ch{ display:grid; gap:5px; margin:0 0 8px; }
.nuv1-ch button, .nuv1-st button{ min-width:0; font:600 .82rem/1.2 var(--body); min-height:34px; padding:3px 2px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; font-variant-numeric:tabular-nums; }
.nuv1-ch button[aria-pressed="true"]{ background:var(--ns); border-color:transparent; color:#fff; }
.nuv1-st{ display:grid; grid-template-columns:36px minmax(24px,auto) 36px; gap:4px; align-items:center; text-align:center; }
.nuv1-st button{ min-height:38px; font-size:1.1rem; } .nuv1-st button:disabled{ opacity:.4; } .nuv1-st b{ font:700 1.05rem/1 var(--mono); }
.nuv1-dg{ display:flex; flex-wrap:wrap; justify-content:center; align-items:flex-end; gap:2px; margin:4px 0; min-height:44px; }
.nuv1-dg span{ flex:0 1 20px; min-width:13px; height:34px; display:grid; place-items:center; border-radius:5px; font:700 17px/1 var(--mono); border:1.5px solid transparent; }
.nuv1-dg span.nuv1-p{ flex:0 0 8px; min-width:8px; }
.nuv1-dg span.nuv1-kp{ background:color-mix(in srgb, var(--nk) 20%, var(--paper)); } .nuv1-dg span.nuv1-dc{ border-color:var(--pen); color:var(--pen); height:40px; } .nuv1-dg span.nuv1-dr{ color:var(--graphite); text-decoration:line-through; }
.nuv1-dg span.nuv1-lz{ color:var(--graphite); }
.nuv1-rs{ margin:4px 0 0; text-align:center; font-size:.9rem; line-height:1.4; } .nuv1-rs b{ font:700 1.25rem/1.3 var(--mono); color:var(--nk); overflow-wrap:anywhere; }
.nuv1-cs{ display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:6px; margin-top:8px; }
.nuv1-cs.nuv1-c3{ grid-template-columns:repeat(3, minmax(0,1fr)); }
.nuv1-cs > div{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:4px 3px; text-align:center; font-size:.78rem; line-height:1.3; min-width:0; }
.nuv1-cs b{ display:block; font-size:.96rem; font-variant-numeric:tabular-nums; overflow-wrap:anywhere; }
.nuv1-svg{ display:block; width:100%; height:auto; max-width:440px !important; margin:0 auto; }
.nuv1-svg text{ fill:var(--ink); font:600 15px var(--body); } .nuv1-svg text.nuv1-mu{ fill:var(--graphite); font-weight:500; font-size:14.5px; } .nuv1-svg text.nuv1-r{ fill:var(--pen); } .nuv1-svg text.nuv1-k{ fill:var(--nk); } .nuv1-svg text.nuv1-g{ fill:var(--ok); }
.nuv1-svg .nuv1-hl{ paint-order:stroke; stroke:var(--paper-2); stroke-width:4px; stroke-linejoin:round; }
.nuv1-ax{ stroke:var(--graphite); stroke-width:1.4; fill:none; } .nuv1-cv{ stroke:var(--nk); stroke-width:3; fill:none; } .nuv1-rd{ stroke:var(--pen); stroke-width:2.6; fill:none; } .nuv1-gn{ stroke:var(--ok); stroke-width:2.4; fill:none; stroke-dasharray:7 5; } .nuv1-dl{ stroke:var(--pen); stroke-width:7; stroke-linecap:round; }
.nuv1-ra{ fill:var(--nk); opacity:.28; } .nuv1-re{ fill:var(--pen); opacity:.5; } .nuv1-ro{ stroke:var(--ink); stroke-width:1.3; fill:none; }
.nuv1-rg{ display:grid; grid-template-columns:1fr auto; gap:0 10px; align-items:center; margin:6px 0 0; font-size:.88rem; line-height:1.3; }
.nuv1-rg input{ grid-column:1 / -1; width:100%; margin:0; min-height:28px; accent-color:var(--ns); }
.nuv1-t{ display:grid; border:1.5px solid var(--line); border-radius:8px; overflow:hidden; background:var(--paper); font-variant-numeric:tabular-nums; }
.nuv1-t > span{ padding:4px 3px; font-size:.86rem; line-height:1.35; min-height:28px; box-sizing:border-box; text-align:center; border-top:1px solid var(--line); min-width:0; }
.nuv1-t > span.nuv1-h{ border-top:0; font-weight:700; background:color-mix(in srgb, var(--nk) 14%, var(--paper)); } .nuv1-t > span.nuv1-on{ font-weight:700; color:var(--nk); }
.nuv1-ld{ display:grid; gap:3px; margin-top:8px; } .nuv1-ld > div{ display:grid; grid-template-columns:1fr auto auto; gap:10px; padding:3px 9px; border:1.5px solid var(--line); border-radius:7px; background:var(--paper); font-size:.84rem; line-height:1.35; color:var(--graphite); }
.nuv1-ld > div.nuv1-ok{ border-color:var(--ok); color:var(--ink); } .nuv1-ld > div.nuv1-ok b{ color:var(--ok); }
`;
  if (!document.getElementById('nuv1-css')) { const s = document.createElement('style'); s.id = 'nuv1-css'; s.textContent = CSS; document.head.appendChild(s); }
  const T = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;
  const B = s => `<bdi dir="ltr">${s}</bdi>`;

  /* ── exact decimal arithmetic on what the reader types ── */
  const big = s => BigInt(s), ten = k => big('1' + '0'.repeat(k)), Z = big('0');
  const clean = s => String(s).trim().replace(/[٠-٩]/g, c => '٠١٢٣٤٥٦٧٨٩'.indexOf(c)).replace(/[−–]/g, '-').replace(/٫/g, '.').replace(/\s+/g, '');
  // a typed number: sign, digits before the point, digits after it; more = the digits go on for ever
  function parse(raw, onlyDec) {
    const s = clean(raw); let m;
    if (!onlyDec && /^[+-]?(pi|π)$/i.test(s)) return { neg: s[0] === '-', i: '3', f: '14159265358979323846', more: true };
    if (!onlyDec && (m = /^([+-]?)(\d{1,9})\/(\d{1,9})$/.exec(s))) { let a = big(m[2]); const b = big(m[3]); if (b === Z) return null; const i = String(a / b); let f = ''; a %= b; while (a !== Z && f.length < 24) { a *= ten(1); f += String(a / b); a %= b; } return { neg: m[1] === '-', i, f, more: a !== Z }; }
    m = /^([+-]?)(\d*)(?:\.(\d*))?(?:e([+-]?\d{1,2}))?$/i.exec(s); if (!m || !((m[2] || '') + (m[3] || ''))) return null;
    let i = m[2] || '', f = m[3] || ''; const e = +(m[4] || 0); if (i.length + f.length > 18 || Math.abs(e) > 15) return null;
    if (e > 0) { f = f.padEnd(e, '0'); i += f.slice(0, e); f = f.slice(e); } if (e < 0) { i = i.padStart(-e, '0'); f = i.slice(i.length + e) + f; i = i.slice(0, i.length + e); }
    return { neg: m[1] === '-', i: i.replace(/^0+(?=\d)/, '') || '0', f, more: false };
  }
  const show = d => (d.neg ? '−' : '') + d.i + (d.f ? '.' + d.f : '');
  // round to n decimal places ('dp') or n significant figures ('sf'): one digit decides, k; c = how many digits are kept
  function round(d, mode, n) {
    const D = d.i + d.f, P = d.i.length, f0 = D.search(/[1-9]/), c = mode === 'dp' ? P + n : (f0 < 0 ? P - 1 : f0) + n, k = c < D.length ? +D[c] : 0, up = k >= 5, kept = D.slice(0, c).padEnd(c, '0');
    let body = up ? String(big(kept) + big('1')).padStart(c, '0') : kept; const grew = body.length - c, Q = P + grew;
    if (mode === 'sf' && f0 >= 0 && body.search(/[1-9]/) - grew < f0 && body.length > Q) body = body.slice(0, -1);   // 9.996 to 3 s.f. is 10.0, not 10.00
    const i = body.slice(0, Q).padEnd(Q, '0').replace(/^0+(?=\d)/, ''), f = body.slice(Q);
    return { c, k, up, f0, none: c >= D.length, res: (d.neg && /[1-9]/.test(body) ? '−' : '') + i + (f ? '.' + f : '') };
  }
  const frac = d => ({ n: big(d.i + d.f) * big(d.neg ? '-1' : '1'), s: d.f.length });
  const abs = n => n < Z ? -n : n;
  const sub = (a, b) => { const s = Math.max(a.s, b.s); return { n: a.n * ten(s - a.s) - b.n * ten(s - b.s), s }; };
  const plain = a => { const t = String(abs(a.n)).padStart(a.s + 1, '0'), i = t.slice(0, t.length - a.s), f = t.slice(t.length - a.s).replace(/0+$/, ''); return (a.n < Z ? '−' : '') + i + (f ? '.' + f : ''); };
  // num/den to k significant figures, halves up, by whole-number division
  function sig(num, den, k) {
    if (num === Z) return '0'; let e = k - (String(num).length - String(den).length);
    const q = x => { const a = x >= 0 ? num * ten(x) : num, b = x >= 0 ? den : den * ten(-x); return (a * big('2') + b) / (b * big('2')); };
    while (String(q(e)).length > k) e--; while (String(q(e)).length < k) e++;
    const t = String(q(e)); if (e <= 0) return t + '0'.repeat(-e); const u = t.padStart(e + 1, '0'); return u.slice(0, u.length - e) + '.' + u.slice(u.length - e);
  }
  // |a − b| / |c| as a fraction of whole numbers
  const ratio = (d, c) => { const s = Math.max(d.s, c.s); return [abs(d.n) * ten(s - d.s), abs(c.n) * ten(s - c.s)]; };
  // the largest m with |ε| ≤ 0.5 × 10^(2−m) %, that is 2·10^m·num ≤ den
  const digitsOf = (num, den) => { if (num === Z) return Infinity; let m = 0; while (m < 18 && num * big('2') * ten(m + 1) <= den) m++; return m; };

  const Field = ({ label, v, set, bad }) => html`<label>${T(label)}<input type="text" autoComplete="off" autoCapitalize="off" spellCheck=${false} maxLength=${20} value=${v} aria-invalid=${String(!!bad)} onInput=${e => set(e.target.value)} onChange=${() => {}} /></label>`;
  const Chips = ({ items, on, pick, cols }) => html`<div className="nuv1-ch" style=${{ gridTemplateColumns: `repeat(${cols || items.length}, minmax(0,1fr))` }}>${items.map((s, j) => html`<button key=${j} aria-pressed=${String(on === j)} onClick=${() => pick(j)}>${T(s)}</button>`)}</div>`;
  const Cells = ({ items, three }) => html`<div className=${'nuv1-cs' + (three ? ' nuv1-c3' : '')}>${items.map((c, j) => html`<div key=${j} style=${c[2] ? { borderColor: c[2] } : {}}>${T(c[0])}<b>${c[1]}</b></div>`)}</div>`;
  const Slide = ({ label, val, min, max, step, v, set }) => html`<label className="nuv1-rg"><span>${T(label)}</span><b>${val}</b><input type="range" min=${min} max=${max} step=${step} value=${v} onInput=${e => set(+e.target.value)} onChange=${() => {}} aria-label=${label.replace(/<[^>]+>/g, '')} /></label>`;
  const Svg = ({ h, label, children }) => html`<svg className="nuv1-svg" viewBox=${`0 0 300 ${h}`} role="img" aria-label=${label}>${children}</svg>`;
  const Frame = ({ en, a, ar, bar, children }) => html`<figure className="fig"><div className="fig-stage"><div className="nuv1-w" dir="ltr">${children}</div></div><${Cap} en=${en} ar=${a} showAr=${ar} />${bar}</figure>`;
  // "at least m digits" in Arabic
  const arD = m => m === 1 ? 'رقم معنوي <b>واحد</b> صح' : m === 2 ? '<b>رقمين</b> معنويين صح' : m < 11 ? `<b>${m}</b> أرقام معنوية صح` : `<b>${m}</b> رقم معنوي صح`;
  const num = (v, k) => (+v.toFixed(k) || 0).toFixed(k).replace('-', '−');

  /* ── section 3: the rounding machine ── */
  const RP = ['0.12345', '-0.44444', '0.5555555', '0.000127351', '0.000005', '1/3', '8/3', 'π', '9.99996'];
  const SAY = { '0.000127351': [' ‡ The slide prints 0.0001274, which is 4 s.f.', ` ‡ السلايد كاتب ${B('0.0001274')} وده 4 s.f.`], '0.000005': [' ‡ The slide prints 25680, from another number.', ` ‡ السلايد كاتب ${B('25680')} وده بتاع رقم تاني.`] };
  function Round({ ar }) {
    const [txt, setTxt] = useState(RP[0]), [mode, setMode] = useState(0), [n, setN] = useState(4), d = parse(txt), lo = mode ? 1 : 0, sf = mode === 1, U = sf ? 's.f.' : 'd.p.';
    const r = d && round(d, sf ? 'sf' : 'dp', n), D = d ? d.i + d.f : '', zero = d && r.f0 < 0;
    const len = d ? Math.min(D.length, Math.max(r.c + 4, d.i.length)) : 0, cells = [];
    if (d) { if (d.neg) cells.push(['−', 'nuv1-p']); for (let j = 0; j < len; j++) { if (j === d.i.length) cells.push(['.', 'nuv1-p']); cells.push([D[j], j < r.c ? (sf && j < r.f0 ? 'nuv1-lz' : 'nuv1-kp') : j === r.c ? 'nuv1-dc' : 'nuv1-dr']); } if (len < D.length || d.more) cells.push(['…', 'nuv1-lz']); }
    const tip = !sf && n === 4 && SAY[clean(txt)] || ['', ''];
    const en = !d ? 'Type a number such as 12.0456, 2/7, 3e-5 or π.' : zero ? 'Zero has no first nonzero digit, so it stays zero.' : r.none ? `There is no digit to drop: only zeros are added to reach ${n} ${U}` : `The first dropped digit is <b>${r.k}</b>: ${r.up ? '5 to 9, so <b>round up</b>' : '0 to 4, so <b>round down</b>'}.${tip[0]}`;
    const a = !d ? `اكتب أي رقم زي ${B('12.0456')} أو ${B('2/7')} أو ${B('3e-5')} أو π.` : zero ? 'الصفر مفيهوش أول رقم مش صفر، فبيفضل صفر.' : r.none ? `مفيش رقم هيترمي، بنكمل أصفار بس لحد ${B(n + ' ' + U)}` : `أول رقم هيترمي هو <b>${r.k}</b>، يبقى <b>${r.up ? 'نزود واحد' : 'نقطع وخلاص'}</b>.${tip[1]}`;
    return html`<${Frame} ar=${ar} en=${en} a=${a}>
      <div className="nuv1-in"><${Field} label="Any number" v=${txt} set=${setTxt} bad=${!d} />
        <div className="nuv1-st"><button onClick=${() => setN(Math.max(lo, n - 1))} disabled=${n <= lo} aria-label="One digit fewer">−</button><b>${n}</b><button onClick=${() => setN(Math.min(8, n + 1))} disabled=${n >= 8} aria-label="One digit more">+</button></div></div>
      <${Chips} items=${['decimal places', 'significant figures']} on=${mode} pick=${j => { setMode(j); if (j && !n) setN(1); }} />
      <${Chips} items=${RP.map(x => x.replace('-', '−'))} on=${RP.findIndex(x => clean(x) === clean(txt))} pick=${j => setTxt(RP[j])} cols=${3} />
      <div className="nuv1-dg" aria-hidden="true">${cells.map(([c, k], j) => html`<span key=${j} className=${k}>${c}</span>`)}</div>
      <p className="nuv1-rs">${d ? html`${n} ${U} = <b>${r.res}</b>` : 'not a number yet'}</p>
    </${Frame}>`;
  }

  /* ── section 5: which digits count ── */
  const CP = ['0.0459', '4.590', '4008', '4008.0', '1e6', '1.079587e6'];
  function Count({ ar }) {
    const [txt, setTxt] = useState(CP[0]), s = clean(txt), m = /^([^e]*)(e[+-]?\d+)?$/i.exec(s), d = m && parse(m[1], true), full = parse(s, true), ok = d && full, D = ok ? d.i + d.f : '', f0 = D.search(/[1-9]/);
    // zeros at the end of a whole number (1000) do not say whether they were measured: shown as doubtful
    const end = ok && !d.f ? D.replace(/0+$/, '').length : D.length, cnt = f0 < 0 ? 0 : end - f0, doubt = f0 < 0 ? 0 : D.length - end, pw = ok && m[2] ? m[2].slice(1).replace('+', '').replace('-', '−') : '';
    const cells = []; if (ok) { if (d.neg) cells.push(['−', 'nuv1-p']); for (let j = 0; j < D.length; j++) { if (j === d.i.length) cells.push(['.', 'nuv1-p']); cells.push([D[j], f0 < 0 || j < f0 ? 'nuv1-dr' : j < end ? 'nuv1-kp' : 'nuv1-dc']); } }
    const en = !ok ? 'Type a number such as 0.0070 or 2.50e3.' : f0 < 0 ? 'Only zeros: no significant digit.' : doubt ? `<b>${cnt}</b> for sure. The ${doubt} red zero${doubt > 1 ? 's' : ''} may or may not be measured ‡: write it as d.dd × 10ⁿ to be clear.` : f0 ? 'Zeros on the <b>left</b> never count. They only place the point.' : 'Zeros <b>between</b> digits count, and so do zeros at the end <b>after the point</b>.';
    const a = !ok ? `اكتب رقم زي ${B('0.0070')} أو ${B('2.50e3')}.` : f0 < 0 ? 'كله أصفار، يبقى مفيش ولا رقم معنوي.' : doubt ? `المؤكد <b>${cnt}</b>. الأصفار الحمرا مش واضح هي متقاسة ولا لأ ‡، فاكتب الرقم كتابة علمية.` : f0 ? 'الأصفار اللي على <b>الشمال</b> عمرها ما بتتعد.' : 'الأصفار اللي <b>في النص</b> بتتعد، واللي في الآخر <b>بعد العلامة</b> بتتعد.';
    return html`<${Frame} ar=${ar} en=${en} a=${a}>
      <div className="nuv1-in" style=${{ gridTemplateColumns: '1fr' }}><${Field} label="A reported number (e6 means × 10⁶)" v=${txt} set=${setTxt} bad=${!ok} /></div>
      <${Chips} items=${['0.0459', '4.590', '4008', '4008.0', '1 × 10⁶', '1.079587 × 10⁶']} on=${CP.findIndex(x => x === s)} pick=${j => setTxt(CP[j])} cols=${3} />
      <div className="nuv1-dg" aria-hidden="true">${cells.map(([c, k], j) => html`<span key=${j} className=${k}>${c}</span>`)}${pw && html`<span style=${{ flex: '0 0 auto' }}>${T('×10<sup style="font-size:.7em">' + pw + '</sup>')}</span>`}</div>
      <p className="nuv1-rs">significant digits: <b>${ok ? cnt + (doubt ? ' to ' + (cnt + doubt) : '') : '?'}</b></p>
    </${Frame}>`;
  }

  /* ── section 6: the error on a number line (x stays at 59.5, all in tenths of an inch) ── */
  function Line({ ar }) {
    const [k, setK] = useState(597), x = 595, e = x - k, X = v => 150 + (v - x) * 24, s = v => (v < 0 ? '−' : '') + (Math.abs(v) / 10).toFixed(1);
    const en = e === 0 ? 'The approximation is exact: no error at all.' : e < 0 ? `e is <b>negative</b>: the approximation is too <b>big</b>. δ is the length of the red bar.` : 'e is <b>positive</b>: the approximation is too <b>small</b>. δ is the length of the red bar.';
    const a = e === 0 ? 'التقريب طلع مظبوط، مفيش خطأ.' : e < 0 ? 'الخطأ <b>سالب</b>: التقريبي <b>أكبر</b> من الحقيقي. والخطأ المطلق هو طول الخط الأحمر.' : 'الخطأ <b>موجب</b>: التقريبي <b>أصغر</b> من الحقيقي. والخطأ المطلق هو طول الخط الأحمر.';
    return html`<${Frame} ar=${ar} en=${en} a=${a}>
      <${Svg} h=${118} label=${`Number line: true value 59.5, approximate value ${s(k)}`}>
        <path d="M10 66H290" className="nuv1-ax" />${[590, 595, 600].map(v => html`<g key=${v}><path d=${`M${X(v)} 60v12`} className="nuv1-ax" /><text x=${X(v)} y="110" textAnchor="middle" className="nuv1-mu">${s(v)}</text></g>`)}
        ${e !== 0 && html`<path d=${`M${X(x)} 66H${X(k)}`} className="nuv1-dl" />`}
        <circle cx=${X(x)} cy="66" r="7" fill="var(--ok)" /><circle cx=${X(k)} cy="66" r="7" fill="var(--nk)" stroke="var(--ink)" strokeWidth="1.5" />
        <text x=${X(x)} y="22" textAnchor="middle" className="nuv1-g">true x</text><path d=${`M${X(x)} 28V56`} className="nuv1-ax" strokeDasharray="3 3" />
        <text x=${X(k)} y="92" textAnchor="middle" className="nuv1-k nuv1-hl">approx.</text></${Svg}>
      <${Cells} items=${[['e = x − x<sub>a</sub>', `${s(e)} in`], ['δ = |x − x<sub>a</sub>|', `${s(Math.abs(e))} in`, 'var(--pen)']]} />
      <${Slide} label="approximate value x<sub>a</sub>" val=${s(k) + ' in'} min=${590} max=${600} step=${1} v=${k} set=${setK} />
    </${Frame}>`;
  }

  /* ── section 8: the error calculator. Left tab: the true value is known. Right tab: two results of a method ── */
  const CA = [[['59.5', '59.7'], '59.5, 59.7'], [['4.567', '3.476'], '4.567, 3.476'], [['100', '99'], '100, 99'], [['5', '4.9'], '5, 4.9']], CB = [[['10.2646', '9.8799'], '10.2646, 9.8799'], [['2.0122', '2.0136'], '2.0122, 2.0136']];
  function Calc({ ar }) {
    const [tab, setTab] = useState(0), [v, setV] = useState([CA[0][0], CB[0][0]]), P = tab ? CB : CA, cur = v[tab], set = j => s => setV(v.map((p, t) => t === tab ? p.map((q, i) => i === j ? s : q) : p));
    const a = parse(cur[0], true), b = parse(cur[1], true), ok = a && b, A = ok && frac(a), C = ok && frac(b);
    // tab 0: true minus approximate; tab 1: present minus previous
    const df = ok && (tab ? sub(C, A) : sub(A, C)), rel = c => { if (!ok || c.n === Z) return null; return ratio(df, c); }, pc = r => r ? sig(r[0] * big('100'), r[1], 4) + '%' : 'divide by 0', fr = r => r ? sig(r[0], r[1], 4) : 'divide by 0';
    const rt = rel(A), ra = rel(C), m = tab && ra ? digitsOf(ra[0], ra[1]) : 0, lim = k => k < 2 ? 5 * 10 ** (1 - k) + '%' : '0.' + '0'.repeat(k - 2) + '5%';
    let en, a2;
    if (!ok) { en = 'Type a number in each box.'; a2 = 'اكتب رقم في كل خانة.'; }
    else if (!tab) { const big1 = df.n < Z; en = df.n === Z ? 'No error: the two values are equal.' : `The approximation is too ${big1 ? 'big' : 'small'}. Relative errors: 4 significant figures.`; a2 = df.n === Z ? 'مفيش خطأ: القيمتين زي بعض.' : `القيمة التقريبية ${big1 ? 'أكبر' : 'أصغر'} من الحقيقية. الأخطاء النسبية هنا متقربة لـ ${B('4 s.f.')}`; }
    else if (!ra) { en = 'The present value is 0, so the relative error cannot be computed.'; a2 = 'القيمة الحالية صفر، فمينفعش نقسم عليها.'; }
    else if (m === Infinity) { en = 'The two results are identical: no change at all.'; a2 = 'النتيجتين زي بعض بالظبط: مفيش أي تغيير.'; }
    else if (!m) { en = 'More than 5%: not even one digit is promised.'; a2 = `أكبر من ${B('5%')}: مش ضامنين ولا رقم.`; }
    else { en = `Within ${lim(m)} but not ${lim(m + 1)}: at least <b>${m}</b> correct significant digit${m > 1 ? 's' : ''}.`; a2 = `مش أكبر من ${B(lim(m))} بس أكبر من ${B(lim(m + 1))}: على الأقل ${arD(m)}.`; }
    const q = '?';
    return html`<${Frame} ar=${ar} en=${en} a=${a2}>
      <${Chips} items=${['true value known', 'two approximations']} on=${tab} pick=${setTab} />
      <div className="nuv1-in nuv1-i2"><${Field} label=${tab ? 'previous' : 'true value x'} v=${cur[0]} set=${set(0)} bad=${!a} /><${Field} label=${tab ? 'present' : 'approximate x<sub>a</sub>'} v=${cur[1]} set=${set(1)} bad=${!b} /></div>
      <${Chips} items=${P.map(p => p[1])} on=${P.findIndex(p => p[0].join() === cur.map(clean).join())} pick=${j => setV(v.map((p, t) => t === tab ? P[j][0] : p))} cols=${2} />
      ${tab ? html`<${Cells} key="b" items=${[['E<sub>a</sub> = present − previous', ok ? plain(df) : q], ['|ε<sub>a</sub>| = |E<sub>a</sub> / present|', ok ? fr(ra) : q], ['|ε<sub>a</sub>| in percent', ok ? pc(ra) : q, 'var(--pen)'], ['correct digits, at least', !ok || !ra ? q : m === Infinity ? 'all shown' : m || 'none', 'var(--ok)']]} />`
        : html`<${Cells} key="a" items=${[['error e = x − x<sub>a</sub>', ok ? plain(df) : q], ['absolute δ = |e|', ok ? plain({ n: abs(df.n), s: df.s }) : q, 'var(--pen)'], ['ε<sub>t</sub> = δ / |x|', ok ? html`${fr(rt)}<br />${rt && pc(rt)}` : q], ['ε<sub>a</sub> = δ / |x<sub>a</sub>|', ok ? html`${fr(ra)}<br />${ra && pc(ra)}` : q]]} />`}
    </${Frame}>`;
  }

  /* ── section 9: the slope at 2 with a finite step h ── */
  const F7 = x => 7 * Math.exp(.5 * x), DT = 3.5 * Math.E, dq = h => (F7(2 + h) - F7(2)) / h;
  function Slope({ ar }) {
    const [j, setJ] = useState(6), h = j / 20, s = dq(h), Et = DT - s, X = x => 34 + (x - 1.5) / 1.7 * 250, Y = y => 146 - (y - 10) / 26 * 138;
    const ln = (m, x0, x1) => `M${X(x0)} ${Y(F7(2) + m * (x0 - 2))}L${X(x1)} ${Y(F7(2) + m * (x1 - 2))}`;
    let d = ''; for (let k = 0; k <= 60; k++) { const x = 1.5 + 1.62 * k / 60; d += (k ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(F7(x)).toFixed(1); }
    return html`<${Frame} ar=${ar} en="Red: the slope through two points, the approximation. Green: the true slope at 2. A smaller h, a smaller error." a="الأحمر: الميل بين نقطتين، يعني التقريب. الأخضر: الميل الحقيقي عند 2. كل ما h تصغر الخطأ يصغر.">
      <${Svg} h=${172} label=${`The curve 7e^(0.5x) with the line through x = 2 and x = ${num(2 + h, 2)}`}>
        <path d="M34 4V146H292" className="nuv1-ax" />${[2, 2.5, 3].map(v => html`<g key=${v}><path d=${`M${X(v)} 142v8`} className="nuv1-ax" /><text x=${X(v)} y="167" textAnchor="middle" className="nuv1-mu">${v}</text></g>`)}${[10, 20, 30].map(v => html`<text key=${v} x="28" y=${Y(v) + 5} textAnchor="end" className="nuv1-mu">${v}</text>`)}
        <path d=${d} className="nuv1-cv" /><path d=${ln(DT, 1.55, 3.1)} className="nuv1-gn" /><path d=${ln(s, 1.7, Math.max(2 + h, 2.5))} className="nuv1-rd" />
        ${[2, 2 + h].map((x, k) => html`<circle key=${k} cx=${X(x)} cy=${Y(F7(x))} r="5" fill="var(--pen)" stroke="var(--paper)" strokeWidth="1.8" />`)}
        <text x="44" y="22" className="nuv1-k">f(x) = 7e^(0.5x)</text></${Svg}>
      <${Cells} items=${[['(f(2+h) − f(2)) / h', num(s, 4), 'var(--pen)'], ["true f ′(2)", num(DT, 4), 'var(--ok)'], ['true error E<sub>t</sub>', num(Et, 4)], ['relative ε<sub>t</sub>', num(Et / DT * 100, 2) + '%']]} />
      <${Slide} label="step h" val=${num(h, 2)} min=${1} max=${20} step=${1} v=${j} set=${setJ} />
    </${Frame}>`;
  }

  /* ── section 10: halve h and compare with the previous result only ── */
  function Halve({ ar }) {
    const R = [.3, .15, .075, .0375].map((h, i) => { const v = dq(h), p = i ? dq(h * 2) : null; return { h, v, Ea: i ? v - p : null, ea: i ? Math.abs((v - p) / v) * 100 : null }; });
    const steps = [{ en: 'h = 0.3 gives 10.2646. There is nothing to compare it with yet.', ar: `مع ${B('h = 0.3')} طلع ${B('10.2646')}، ولسه مفيش حاجة نقارن بيها.` }, ...R.slice(1).map((r, i) => ({
      en: `E<sub>a</sub> = ${i ? 'present − previous' : num(r.v, 4) + ' − ' + num(R[i].v, 4)} = ${num(r.Ea, 4)}${i ? ' (from all the digits)' : ''}. Divide by the <b>present</b> ${num(r.v, 4)}: ${num(r.ea, 3)}%.${i ? ' (Our extra row.)' : ''}`,
      ar: `اطرح القديم من الجديد: ${B(num(r.Ea, 4))}، واقسم على <b>الحالي</b> ${B(num(r.v, 4))} يطلع ${B(num(r.ea, 3) + '%')}.${i ? ' (صف زيادة من عندنا.)' : ''}` }))];
    const [i, ctl] = useSteps(steps.length, 3000);
    return html`<${Frame} ar=${ar} en=${steps[i].en} a=${steps[i].ar} bar=${html`<${Bar} steps=${steps} i=${i} ctl=${ctl} />`}>
      <div className="nuv1-t" style=${{ gridTemplateColumns: '.9fr 1.1fr 1.1fr 1fr' }}>${['h', 'f ′(2) ≈', 'E<sub>a</sub>', '|ε<sub>a</sub>| %'].map((c, j) => html`<span key=${'h' + j} className="nuv1-h">${T(c)}</span>`)}
        ${R.map((r, k) => [String(r.h), num(r.v, 4), k ? num(r.Ea, 4) : '', k ? num(r.ea, 3) : ''].map((c, j) => html`<span key=${k + '-' + j} className=${k === i ? 'nuv1-on' : ''}>${k <= i || !j ? c : ''}</span>`))}</div>
    </${Frame}>`;
  }

  /* ── section 11: terms of e^x, the approximate error and the digits it promises ── */
  const EX = [.7, 1.2], lims = [5, .5, .05, .005, .0005], limT = ['5%', '0.5%', '0.05%', '0.005%', '0.0005%'];
  const sumE = (x, n) => { let s = 0, t = 1; for (let k = 1; k <= n; k++) { s += t; t *= x / k; } return s; };
  function Series({ ar }) {
    const [k, setK] = useState(0), [n, setN] = useState(6), x = EX[k], s = sumE(x, n), p = n > 1 ? sumE(x, n - 1) : null, ea = p === null ? null : Math.abs((s - p) / s) * 100, m = ea === null ? 0 : lims.filter(l => ea <= l).length;
    const book = !k && n === 6, dg = ea === null ? '' : ea >= 1 ? num(ea, 3) : ea >= .1 ? num(ea, 4) : ea >= .0001 ? num(ea, 5) : num(ea, 7);
    const en = ea === null ? 'One term: nothing to compare with yet. Add a term.' : book ? 'At least <b>2</b> digits. (The book works with the rounded 2.0136 and 2.0122 and writes 0.0695%.)' : m ? `At least <b>${m}</b> correct significant digit${m > 1 ? 's' : ''}, without knowing e<sup>${x}</sup>.` : 'More than 5%: no digit is promised yet.';
    const a = ea === null ? 'حد واحد بس: لسه مفيش حاجة نقارن بيها. زود حد.' : book ? `على الأقل <b>رقمين</b>. (الكتاب حسب بالأرقام المتقربة ${B('2.0136')} و ${B('2.0122')} فكتب ${B('0.0695%')}.)` : m ? `على الأقل ${arD(m)}، من غير ما نعرف القيمة الحقيقية.` : `أكبر من ${B('5%')}: لسه مش ضامنين ولا رقم.`;
    return html`<${Frame} ar=${ar} en=${en} a=${a}>
      <${Chips} items=${EX.map(v => `e<sup>${v}</sup>`)} on=${k} pick=${setK} />
      <${Cells} three=${true} items=${[['previous', p === null ? 'none' : num(p, 5)], ['present', num(s, 5)], ['|ε<sub>a</sub>| %', dg || 'none', 'var(--pen)']]} />
      <div className="nuv1-ld">${lims.map((l, j) => html`<div key=${j} className=${ea !== null && ea <= l ? 'nuv1-ok' : ''}><span>${j + 1} digit${j ? 's' : ''}</span><span>at most ${limT[j]}</span><b>${ea !== null && ea <= l ? '✓' : '·'}</b></div>`)}</div>
      <${Slide} label="number of terms" val=${n} min=${1} max=${10} step=${1} v=${n} set=${setN} />
    </${Frame}>`;
  }

  /* ── section 12: the Patriot clock. The shift is in proportion to the book's 687 m after 100 hours ‡ ── */
  function Patriot({ ar }) {
    const [h, setH] = useState(8), err = 9.537e-8 * 10 * 3600 * h, sh = 687 * h / 100, out = sh > 137, X = v => 12 + v / 700 * 276;
    const en = out ? 'The shift is more than <b>137 m</b>: the target counts as <b>out of range</b> and is not intercepted.' : 'Still inside the 137 m limit. Let it run without a restart.', a = out ? `الإزاحة عدت <b>${B('137 m')}</b>، فالهدف اتحسب <b>بره المدى</b> ومتصدش.` : `لسه جوه حد الـ ${B('137 m')}. سيبه شغال من غير restart.`;
    return html`<${Frame} ar=${ar} en=${en + ' (Shift in proportion to the book\'s 687 m ‡.)'} a=${a + ` (الإزاحة بالتناسب مع ${B('687 m')} بتاعة الكتاب ‡.)`}>
      <${Svg} h=${92} label=${`Range gate shifted by ${num(sh, 1)} metres`}>
        <rect x=${X(0)} y="34" width=${X(137) - X(0)} height="26" fill="var(--ok)" opacity=".28" /><path d=${`M${X(0)} 60H${X(700)}`} className="nuv1-ax" /><path d=${`M${X(137)} 26V66`} className="nuv1-gn" />
        <path d=${`M${X(0)} 47H${Math.max(X(0) + .1, X(sh))}`} className="nuv1-dl" /><circle cx=${X(sh)} cy="47" r="7" fill="var(--pen)" />
        <text x=${X(137)} y="20" textAnchor="middle" className="nuv1-g">limit 137 m</text><text x=${X(0)} y="83" className="nuv1-mu">0</text><text x=${X(687)} y="83" textAnchor="end" className="nuv1-mu">687 m</text></${Svg}>
      <${Cells} items=${[['clock error', num(err, 4) + ' s'], ['range gate shift', num(sh, 1) + ' m', out ? 'var(--pen)' : 'var(--ok)']]} />
      <${Slide} label="hours without a restart" val=${h + ' h'} min=${0} max=${100} step=${1} v=${h} set=${setH} />
    </${Frame}>`;
  }

  /* ── section 13: rectangles under x² from 3 to 9, heights at the left ends ── */
  const rects = n => { const w = 6 / n; let s = 0; for (let i = 0; i < n; i++) s += (3 + i * w) ** 2 * w; return s; };
  function Rects({ ar }) {
    const [n, setN] = useState(2), w = 6 / n, S = rects(n), X = x => 34 + (x - 2.6) / 6.6 * 254, Y = y => 140 - y / 84 * 132, c = (a, b) => { let d = ''; for (let k = 0; k <= 40; k++) { const x = a + (b - a) * k / 40; d += (k ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(x * x).toFixed(1); } return d; };
    const I = Array.from({ length: n }, (_, i) => 3 + i * w), tidy = v => String(+v.toFixed(3));
    return html`<${Frame} ar=${ar} en=${n === 2 ? 'The book\'s case: 27 + 108 = 135. The red area, 99, is the <b>truncation error</b>.' : 'Red is the truncation error. More rectangles, less red, but never zero.'} a=${n === 2 ? `مثال الكتاب: ${B('27 + 108 = 135')}. والمساحة الحمرا 99 هي الـ <b>truncation error</b>.` : 'الأحمر هو الـ truncation error. كل ما المستطيلات تزيد الأحمر يقل، بس مش بيوصل لصفر.'}>
      <${Svg} h=${164} label=${`${n} rectangles under x squared from 3 to 9`}>
        ${I.map((x, i) => html`<g key=${i}><path d=${c(x, x + w) + `L${X(x + w)} ${Y(x * x)}Z`} className="nuv1-re" /><rect x=${X(x)} y=${Y(x * x)} width=${X(x + w) - X(x)} height=${140 - Y(x * x)} className="nuv1-ra" /><rect x=${X(x)} y=${Y(x * x)} width=${X(x + w) - X(x)} height=${140 - Y(x * x)} className="nuv1-ro" /></g>`)}
        <path d="M34 4V140H292" className="nuv1-ax" /><path d=${c(2.7, 9.05)} className="nuv1-cv" />${[3, 6, 9].map(v => html`<text key=${v} x=${X(v)} y="159" textAnchor="middle" className="nuv1-mu">${v}</text>`)}${[36, 81].map(v => html`<text key=${v} x="28" y=${Y(v) + 5} textAnchor="end" className="nuv1-mu">${v}</text>`)}
        <text x="46" y="24" className="nuv1-k">y = x²</text></${Svg}>
      <${Cells} three=${true} items=${[['rectangles', tidy(S)], ['exact', '234'], ['error', tidy(234 - S), 'var(--pen)']]} />
      <${Slide} label=${`rectangles (width ${tidy(w)})`} val=${n} min=${1} max=${24} step=${1} v=${n} set=${setN} />
    </${Frame}>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'nu-1-round': Round, 'nu-1-count': Count, 'nu-1-line': Line, 'nu-1-calc': Calc, 'nu-1-slope': Slope, 'nu-1-halve': Halve, 'nu-1-series': Series, 'nu-1-patriot': Patriot, 'nu-1-rects': Rects });
})();

/* ── part L2 ── */
// Numerical Analysis visuals, Lecture 2 (Jacobi method): the live iterator (old values into each formula, table row by row, stopping test), one equation turned into its formula,
// old against new values, A = D - L - U with T and c, the algorithm run step by step, the norm test, the values settling on the solution, and the order of the equations.
// Every iterate, change and solution is computed here in full precision and only shown rounded; the systems are the lecture's, the sheet's, the solved exercises' and the papers'.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar, pop } = window.FIGKIT;
  const CSS = `
.nuv2-w{ --nu1:var(--k-mm); --nu2:var(--k-os); --nu3:var(--k-fp); --nu4:var(--k-qa); max-width:440px; margin:0 auto; color:var(--ink); direction:ltr; text-align:left; font:500 14px/1.45 var(--body); }
.nuv2-w sub, .nuv2-w sup{ font-size:max(11.6px, .74em); line-height:0; }
.nuv2-x{ font-style:italic; font-family:"STIX Two Math", Georgia, serif; font-size:1.08em; white-space:nowrap; } .nuv2-x sub, .nuv2-x sup{ font-style:normal; }
.nuv2-f{ display:inline-block; vertical-align:middle; text-align:center; line-height:1.12; font-size:.92em; margin:0 2px; } .nuv2-f > span{ display:block; padding:0 3px; } .nuv2-f > span + span{ border-top:1.4px solid currentColor; }
.nuv2-sel{ display:block; width:100%; min-height:36px; margin:0 0 7px; padding:4px 8px; font:600 13.5px/1.2 var(--body); color:var(--ink); background:var(--paper); border:1.5px solid var(--line); border-radius:8px; }
.nuv2-eq{ margin:0 0 5px; font-size:14px; line-height:1.4; } .nuv2-eq b{ color:var(--fig-k, var(--k-hci)); }
.nuv2-fm{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:5px 8px; margin:0 0 7px; min-height:66px; line-height:1.75; font-size:13.5px; } .nuv2-fm > div{ padding:1px 0; }
.nuv2-nw{ white-space:nowrap; }
.nuv2-p{ display:inline-block; padding:0 4px; border-radius:5px; border:1.5px solid currentColor; line-height:1.3; font-weight:600; font-variant-numeric:tabular-nums; }
.nuv2-c0{ color:var(--nu1); } .nuv2-c1{ color:var(--nu2); } .nuv2-c2{ color:var(--nu3); } .nuv2-c3{ color:var(--nu4); }
.nuv2-t{ display:grid; gap:2px; font-variant-numeric:tabular-nums; } .nuv2-t > span{ min-height:22px; padding:1px 2px; border-radius:5px; border:1.5px solid transparent; text-align:center; font-size:12.5px; line-height:1.4; white-space:nowrap; background:var(--paper); }
.nuv2-t > span.nuv2-h{ background:none; font-weight:700; } .nuv2-t.nuv2-sm > span{ font-size:11.6px; padding:2px 0; }
.nuv2-t > span.nuv2-old{ background:color-mix(in srgb, var(--fig-k, var(--k-hci)) 13%, var(--paper)); } .nuv2-t > span.nuv2-use{ border-color:currentColor; font-weight:700; }
.nuv2-t > span.nuv2-now{ background:var(--fig-s, var(--s-hci)); color:#fff; font-weight:700; } .nuv2-t > span.nuv2-dim{ color:var(--graphite); }
.nuv2-ts{ margin:6px 0 0; min-height:40px; font-size:13px; line-height:1.4; display:flex; gap:8px; align-items:center; } .nuv2-ts > span{ flex:1 1 auto; min-width:0; }
.nuv2-ts button{ flex:none; min-height:32px; padding:3px 8px; font:600 12px/1.1 var(--body); border:1.5px solid var(--line); border-radius:8px; background:var(--paper); color:var(--ink); cursor:pointer; }
.nuv2-ok{ color:var(--ok); font-weight:700; } .nuv2-no{ color:var(--pen); font-weight:700; }
.nuv2-ch{ display:flex; gap:5px; margin:0 0 8px; } .nuv2-ch button{ flex:1 1 0; min-width:0; min-height:36px; padding:3px 2px; font:600 12.5px/1.2 var(--body); border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.nuv2-ch button[aria-pressed="true"]{ background:var(--fig-s, var(--s-hci)); border-color:transparent; color:#fff; }
.nuv2-ln{ display:grid; grid-template-columns:74px minmax(0,1fr); gap:4px 8px; align-items:center; min-height:34px; font-size:15px; } .nuv2-ln > small{ font-size:12px; line-height:1.2; color:var(--graphite); }
.nuv2-dg{ background:color-mix(in srgb, var(--pen) 15%, transparent); border-radius:5px; padding:1px 3px; font-weight:700; }
.nuv2-svg{ display:block; width:100%; height:auto; max-width:440px !important; margin:0 auto; } .nuv2-svg text{ fill:var(--ink); font:600 15px var(--body); font-variant-numeric:tabular-nums; } .nuv2-svg text.nuv2-mu{ fill:var(--graphite); font-weight:500; font-size:14.5px; }
.nuv2-bx{ fill:var(--paper); stroke:var(--line); stroke-width:1.6; } .nuv2-hit{ cursor:pointer; }
.nuv2-mx{ display:flex; gap:10px; justify-content:center; align-items:flex-end; } .nuv2-mx > div{ text-align:center; } .nuv2-mx p{ margin:0 0 4px; font-size:13px; font-weight:700; line-height:1.3; }
.nuv2-g{ display:grid; gap:3px; border-left:2px solid var(--ink); border-right:2px solid var(--ink); border-radius:6px; padding:3px 4px; } .nuv2-g > span{ display:grid; place-items:center; width:34px; height:34px; border-radius:5px; background:var(--paper); font:600 13.5px/1 var(--body); transition:background .4s, color .4s; }
.nuv2-g > span.nuv2-D{ background:color-mix(in srgb, var(--pen) 24%, var(--paper)); } .nuv2-g > span.nuv2-L{ background:color-mix(in srgb, var(--nu4) 26%, var(--paper)); } .nuv2-g > span.nuv2-U{ background:color-mix(in srgb, var(--nu3) 26%, var(--paper)); } .nuv2-g > span.nuv2-z{ color:var(--graphite); font-weight:500; }
.nuv2-cd{ margin:0 0 8px; padding:6px 6px; border:1.5px solid var(--line); border-radius:8px; background:var(--paper); font:500 11.8px/1.4 var(--mono); } .nuv2-cd > div{ white-space:pre; padding:1.5px 4px; border-radius:4px; overflow:hidden; } .nuv2-cd > div.nuv2-on{ background:var(--fig-s, var(--s-hci)); color:#fff; font-weight:700; }
.nuv2-vr{ display:grid; grid-template-columns:auto repeat(3, minmax(0,1fr)); gap:2px 6px; font-size:13px; font-variant-numeric:tabular-nums; align-items:center; } .nuv2-vr > b{ font-size:12.5px; } .nuv2-vr > span{ text-align:center; background:var(--paper); border-radius:5px; padding:1px 2px; border:1.5px solid var(--line); }
.nuv2-rw{ display:grid; gap:5px; margin:0 0 8px; } .nuv2-rw button{ display:flex; justify-content:space-between; gap:8px; align-items:center; width:100%; min-height:38px; padding:3px 10px; font:500 14.5px/1.3 var(--body); text-align:left; border:1.5px solid var(--line); border-radius:8px; background:var(--paper); color:var(--ink); cursor:pointer; } .nuv2-rw button[aria-pressed="true"]{ box-shadow:0 0 0 2px var(--fig-k, var(--k-hci)); }
.nuv2-rg{ display:grid; grid-template-columns:auto minmax(0,1fr) auto; gap:8px; align-items:center; font-size:13.5px; margin-top:4px; } .nuv2-rg input{ width:100%; min-height:30px; margin:0; accent-color:var(--fig-s, var(--s-hci)); }
.nuv2-cl{ display:grid; gap:5px; margin-top:4px; } .nuv2-cl > div{ background:var(--paper); border:1.5px solid var(--line); border-top:4px solid currentColor; border-radius:7px; padding:2px; text-align:center; font-size:12.5px; line-height:1.35; } .nuv2-cl b{ display:block; color:var(--ink); font-variant-numeric:tabular-nums; }
`;
  if (!document.getElementById('nuv2-css')) { const s = document.createElement('style'); s.id = 'nuv2-css'; s.textContent = CSS; document.head.appendChild(s); }

  /* the method itself: one Jacobi step, a run of n steps, the infinity norm, and the exact solution (elimination) for the graphs */
  const step = (S, x) => S.A.map((r, i) => (S.b[i] - r.reduce((s, a, j) => j === i ? s : s + a * x[j], 0)) / r[i]);
  const run = (S, n) => { const R = [S.b.map(() => 0)]; for (let k = 0; k < n; k++) R.push(step(S, R[k])); return R; };
  const inf = v => Math.max(...v.map(Math.abs)), sub = (a, b) => a.map((v, j) => v - b[j]);
  const solve = S => { const n = S.b.length, M = S.A.map((r, i) => [...r, S.b[i]]); for (let c = 0; c < n; c++) { let p = c; for (let r = c; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r; [M[c], M[p]] = [M[p], M[c]]; for (let r = 0; r < n; r++) if (r !== c) { const f = M[r][c] / M[c][c]; for (let j = c; j <= n; j++) M[r][j] -= f * M[c][j]; } } return M.map((r, i) => r[n] / r[i]); };
  /* writing numbers and equations (all of it our own text, never the user's) */
  const fx = (v, d) => { const s = v.toFixed(d); return (/^-0(\.0+)?$/.test(s) ? s.slice(1) : s).replace('-', '−'); };
  const T = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;
  const X = (S, j, k) => `<span class="nuv2-x">${S.v ? S.v[j] : `x<sub>${j + 1}</sub>`}${k == null ? '' : `<sup>(${k})</sup>`}</span>`;
  const fr = (a, b) => `<span class="nuv2-f"><span>${a}</span><span>${b}</span></span>`;
  const B = s => `<bdi dir="ltr">${s}</bdi>`;
  // signed terms: [coefficient, text] pairs into "2x1 − 3x2"
  const sum = ts => ts.filter(t => t[0]).map(([c, t], q) => `<span class="nuv2-nw">${c < 0 ? (q ? '− ' : '−') : q ? '+ ' : ''}${t === '' ? Math.abs(c) : (Math.abs(c) === 1 ? '' : Math.abs(c)) + t}</span>`).join(' ') || '0';
  const eq = (S, i) => sum(S.A[i].map((a, j) => [a, X(S, j)])) + ` = ${fx(S.b[i], 0)}`;
  // the right side of the formula for unknown i; put(j) writes the unknown j (a letter or a value)
  const rhs = (S, i, put) => { const a = S.A[i][i]; return `${a < 0 ? '−' : ''}${fr(1, Math.abs(a))} [ ${sum([[S.b[i], ''], ...S.A[i].map((c, j) => [j === i ? 0 : -c, put(j)])])} ]`; };
  const Chips = ({ items, on, pick }) => html`<div className="nuv2-ch">${items.map((s, j) => html`<button key=${j} aria-pressed=${String(on === j)} onClick=${() => pick(j)}>${T(s)}</button>`)}</div>`;

  const S1 = { A: [[5, -2, 3], [-3, 9, 1], [2, -1, -7]], b: [-1, 2, 3] };
  const E1 = { A: [[10, -1, 2, 0], [-1, 11, -1, 3], [2, -1, 10, -1], [0, 3, -1, 8]], b: [6, 25, -11, 15] };
  const SI = { A: [[4, 2, -2], [1, -3, -1], [3, -1, 4]], b: [0, 7, 5] };
  const S3 = { A: [[6, 2, -1], [1, 5, 1], [2, 1, 4]], b: [4, 3, 27], v: ['x', 'y', 'z'] };

  /* ── section 3: the live iterator. n: rows it can fill; q: how many iterations the question asks; rule: how it stops ── */
  const LV = [
    { t: 'Slides: first example (3 unknowns)', ...S1, d: 3, n: 7, rule: 'same' },
    { t: 'Slides: Example 1 (4 unknowns)', ...E1, d: 4, n: 10, rule: 'norm' },
    { t: 'Exams: 4x₁ − x₂ = 3, first two', A: [[4, -1, 0], [-1, 4, -1], [0, -1, 4]], b: [3, 2, 3], d: 3, n: 8, rule: 'count', q: 2 },
    { t: 'Sheet 1 (i): the slow one', ...SI, d: 4, n: 12, rule: 'count', q: 3 },
    { t: 'Sheet 1 (iii): x, y, z', ...S3, d: 4, n: 8, rule: 'count', q: 5 },
    { t: 'Solved exercise, 6 decimals', A: [[3, -1, 1], [3, 6, 2], [3, 3, 7]], b: [1, 0, 4], d: 6, n: 8, rule: 'count', q: 5 },
    { t: 'Exercise c, 6 decimals', A: [[4, 1, -1, 1], [1, 4, -1, -1], [-1, -1, 5, 1], [1, -1, 1, 3]], b: [-2, -1, 0, 1], d: 6, n: 8, rule: 'count', q: 5 }].map(S => ({ ...S, R: run(S, S.n) }));
  // the verdict after a full row k: [stop?, English, Arabic, the line under the table]
  const verdict = (S, k) => { const a = S.R[k - 1], b = S.R[k];
    if (S.rule === 'same') { const same = b.map((v, j) => fx(v, S.d) === fx(a[j], S.d)), ok = same.every(Boolean); return [ok, ok ? `<b>Stop.</b> Rows ${k - 1} and ${k} are identical when rounded: this is the answer.` : `Row ${k} is full, but it still differs from row ${k - 1}. The new row becomes the <b>old</b> row: go on.`, ok ? `<b>نقف هنا.</b> الصف ${k - 1} والصف ${k} زي بعض بعد التقريب، وده الحل.` : `الصف ${k} خلص بس لسه مختلف عن اللي قبله. الصف الجديد هيبقى هو <b>القديم</b>، ونكمل.`, `Same as row ${k - 1}? ` + same.map((s, j) => `<span class="nuv2-nw">${X(S, j)} <b class="${s ? 'nuv2-ok' : 'nuv2-no'}">${s ? '✓' : '✗'}</b></span>`).join(' &nbsp;')]; }
    if (S.rule === 'norm') { const ch = inf(sub(b, a)), m = inf(b), r = ch / m, ok = r < 1e-3, nine = ok && k < S.n; return [ok && !nine, nine ? 'The norm test is <b>already</b> true here ‡. The slide divides each change by its <b>own</b> unknown, so it does one more: ten.' : ok ? '<b>Stop after ten iterations</b>, like the slide. The solution is (1, 2, −1, 1).' : `The change is still too big. Row ${k} becomes the <b>old</b> row: go on.`, nine ? 'شرط الـ norm <b>اتحقق</b> من هنا ‡. بس السلايد بتقسم كل فرق على المجهول <b>بتاعه</b>، فبتعمل دورة كمان: عشرة.' : ok ? `<b>نقف بعد عشر دورات</b> زي السلايد. والحل المظبوط ${B('(1, 2, −1, 1)')}.` : `التغيير لسه كبير. الصف ${k} هيبقى هو <b>القديم</b>، ونكمل.`, `${fr('largest change', 'largest value')} = ${fr(fx(ch, 4), fx(m, 4))} = ${fx(r, 4)} <b class="${ok ? 'nuv2-ok">&lt;' : 'nuv2-no">≥'} 0.001</b>`]; }
    const ok = k >= S.q; return [k === S.q, k === S.q ? `<b>Done:</b> the question asks for ${S.q} iterations. You may go on and watch the values settle.` : ok ? 'Extra rows, only to see where the values go.' : `Row ${k} is full. It becomes the <b>old</b> row for iteration ${k + 1}.`, k === S.q ? `<b>خلصنا:</b> المطلوب ${S.q} iterations بس. ممكن تكمل وتتفرج على القيم وهي بتثبت.` : ok ? 'دي صفوف زيادة عشان نشوف القيم رايحة فين.' : `الصف ${k} خلص، وهيبقى هو الصف <b>القديم</b> للدورة ${k + 1}.`, `Iterations asked: ${S.q}. Done: <b class="${ok ? 'nuv2-ok' : 'nuv2-no'}">${Math.min(k, S.q)} of ${S.q}</b>`]; };
  function Live({ ar }) {
    const [p, setP] = useState(0), [s, setS] = useState(0), [all, setAll] = useState(false), S = LV[p], n = S.b.length, max = S.n * n;
    // s = how many values are filled; the last one is unknown i of iteration k
    const k = s ? Math.ceil(s / n) : 1, i = s ? (s - 1) % n : 0, full = s > 0 && i === n - 1, old = S.R[k - 1], uses = j => j !== i && S.A[i][j] !== 0, v = full && verdict(S, k);
    const from = all ? 0 : Math.max(0, k - 3), ks = []; for (let q = from; q <= k; q++) ks.push(q);
    const cells = [html`<span key="h" className="nuv2-h">k</span>`, ...S.b.map((_, j) => html`<span key=${'h' + j} className=${'nuv2-h nuv2-c' + j}>${T(X(S, j))}</span>`)];
    ks.forEach(q => { cells.push(html`<span key=${q} className="nuv2-h">${q}</span>`); S.R[q].forEach((val, j) => { const on = q < k || (s > 0 && j <= i), now = q === k && s > 0 && j === i, use = q === k - 1 && uses(j); cells.push(html`<span key=${q + '-' + j} className=${now ? 'nuv2-now' : use ? 'nuv2-old nuv2-use nuv2-c' + j : q === k - 1 ? 'nuv2-old' : on ? '' : 'nuv2-dim'}>${on ? fx(val, S.d) : '·'}</span>`); }); });
    const srcs = S.b.map((_, j) => j).filter(uses).map(j => X(S, j)).join(', '), lastNew = i > 0;
    const cap = !s ? ['Start from <b>zero</b> for every unknown. The ringed old values go into the first formula. Press Next.', 'نبدأ <b>بأصفار</b>. القيم القديمة اللي عليها إطار هي اللي بتدخل في أول قانون. دوس Next.']
      : full ? [v[1], v[2]] : [`Only <b>row ${k - 1}</b> goes in: old ${srcs}.` + (lastNew ? ` The new values of row ${k} wait: <b>not used yet</b>.` : ''), `بنعوض من <b>الصف ${k - 1}</b> بس: القيم القديمة لـ ${B(srcs)}.` + (lastNew ? ` والقيم الجديدة في الصف ${k} <b>لسه مش بتتستخدم</b>.` : '')];
    return html`<figure className="fig"><div className="fig-stage"><div className="nuv2-w">
      <select className="nuv2-sel" aria-label="Choose a system" value=${p} onChange=${e => { setP(+e.target.value); setS(0); setAll(false); }}>${LV.map((l, j) => html`<option key=${j} value=${j}>${l.t}</option>`)}</select>
      <p className="nuv2-eq"><b>E${i + 1}:</b> ${T(eq(S, i))}</p>
      <div className="nuv2-fm" style=${{ minHeight: n > 3 ? '94px' : null }}><div>${T(X(S, i, k) + ' = ' + rhs(S, i, j => X(S, j, k - 1)))}</div><div>${T('= ' + rhs(S, i, j => `<span class="nuv2-p nuv2-c${j}">${fx(old[j], S.d)}</span>`).replace(/(\d)<span class="nuv2-p/g, '$1·<span class="nuv2-p') + ` = <b class="nuv2-nw">${s ? fx(S.R[k][i], S.d) : '?'}</b>`)}</div></div>
      <div className=${'nuv2-t' + (S.d > 4 || n > 3 ? ' nuv2-sm' : '')} style=${{ gridTemplateColumns: `22px repeat(${n}, minmax(0,1fr))` }}>${cells}</div>
      <div className="nuv2-ts"><span>${T(full ? v[3] : `<span style="color:var(--graphite)">The stopping test waits for a full row.</span>`)}</span>${k > 3 && html`<button onClick=${() => setAll(!all)} aria-pressed=${String(all)}>${all ? 'last rows' : 'all rows'}</button>`}</div></div></div>
      <${Cap} en=${cap[0]} ar=${cap[1]} showAr=${ar} />
      <div className="fig-bar"><button className="fig-btn" onClick=${() => setS(Math.max(0, s - 1))} disabled=${s === 0} aria-label="Previous step">‹ Back</button>
        <button className="fig-btn solid" onClick=${() => setS(Math.min(max, s + 1))} disabled=${s === max} aria-label="Next step">Next ›</button>
        <button className="fig-btn" onClick=${() => setS(Math.min(max, (Math.floor(s / n) + 1) * n))} disabled=${s === max} aria-label="Fill the whole row">Row »</button>
        <button className="fig-btn" onClick=${() => { setS(0); setAll(false); }} aria-label="Start again">↻</button></div></figure>`;
  }

  /* ── section 2: one equation becomes one formula ── */
  function RewriteIn({ r, ar }) {
    const S = S1, a = S.A[r][r], x = X(S, r), oth = S.A[r].map((c, j) => [j === r ? 0 : -c, X(S, j)]).filter(t => t[0]), neg = a < 0, sg = v => v < 0 ? '−' : '';
    const last = [[S.b[r], ''], ...oth].map(([c, t], q) => { const z = c / a; return `<span class="nuv2-nw">${z < 0 ? '− ' : q ? '+ ' : ''}${fr(Math.abs(c), Math.abs(a))}${t}</span>`; }).join(' ');
    const steps = [
      { en: `Equation ${r + 1} is solved for its <b>diagonal unknown</b> ${x}. Its coefficient is ${fx(a, 0)}.`, ar: `المعادلة رقم ${r + 1} بنطلع منها <b>مجهول القطر</b> ${B(x)}، ومعامله ${B(fx(a, 0))}.` },
      { en: 'Move every other term to the right: its <b>sign changes</b>.', ar: 'انقل باقي الحدود للطرف اليمين، وكل حد <b>إشارته بتتعكس</b>.' },
      { en: neg ? 'Divide by −7. The diagonal is <b>negative</b>, so the minus stays in front of the bracket.' : `Divide everything by the diagonal coefficient ${a}.`, ar: neg ? `اقسم على ${B('−7')}. القطر <b>سالب</b>، فالسالب بيفضل قدام القوس.` : `اقسم كل الحدود على معامل القطر ${a}.` },
      { en: neg ? 'Open the bracket: <b>all the signs change</b>. This is the form on the slide.' : 'Open the bracket: this is the form on the slide.', ar: neg ? 'افتح القوس: <b>كل الإشارات اتقلبت</b>. وده الشكل اللي في السلايد.' : 'افتح القوس: ده الشكل اللي في السلايد.' },
      { en: 'With a zero start only the constant is left: the <b>first iteration</b>.', ar: 'لو البداية أصفار مش بيفضل غير الثابت: دي <b>الدورة الأولى</b>.' }];
    const [i, ctl] = useSteps(steps.length, 3600), ln = (q, l, h) => html`<div className=${'nuv2-ln ' + pop(i >= q)}><small>${l}</small>${T(h)}</div>`;
    const diag = `<span class="nuv2-dg">${sg(a)}${Math.abs(a)}${x}</span>`, full = S.A[r].map((c, j) => j === r ? `${j ? (c < 0 ? '− ' : '+ ') : ''}<span class="nuv2-dg">${j ? '' : sg(c)}${Math.abs(c)}${x}</span>` : `${j ? (c < 0 ? '− ' : '+ ') : sg(c)}${Math.abs(c) === 1 ? '' : Math.abs(c)}${X(S, j)}`).join(' ') + ` = ${fx(S.b[r], 0)}`;
    return html`<div className="fig-stage" style=${{ paddingTop: 0 }}><div className="nuv2-w">
      ${ln(0, 'equation', full)}${ln(1, 'move', `${diag} = ${sum([[S.b[r], ''], ...oth])}`)}${ln(2, 'divide', `${x} = ${rhs(S, r, j => X(S, j))}`)}${ln(3, 'open', `${x} = ${last}`)}${ln(4, 'k = 1', `${X(S, r, 1)} = ${sg(S.b[r] / a)}${fr(Math.abs(S.b[r]), Math.abs(a))} = <b>${fx(S.b[r] / a, 3)}</b>`)}</div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} />`;
  }
  function Rewrite({ ar }) { const [r, setR] = useState(2); return html`<figure className="fig"><div className="fig-stage" style=${{ paddingBottom: 0 }}><div className="nuv2-w"><${Chips} items=${['Equation 1', 'Equation 2', 'Equation 3']} on=${r} pick=${setR} /></div></div><${RewriteIn} key=${r} r=${r} ar=${ar} /></figure>`; }

  /* ── section 3: which row do the arrows start from? Right (all old) against the usual mistake (a new value used at once) ── */
  const mix = (S, x) => { const y = [...x]; S.A.forEach((r, i) => { y[i] = (S.b[i] - r.reduce((s, a, j) => j === i ? s : s + a * y[j], 0)) / r[i]; }); return y; };
  const RJ = run(S1, 2), RM = [RJ[0]]; RM.push(mix(S1, RM[0])); RM.push(mix(S1, RM[1]));
  function OldNew({ ar }) {
    const [m, setM] = useState(0), [k, setK] = useState(2), [i, setI] = useState(1), R = m ? RM : RJ, O = R[k - 1], N = R[k], Y = j => 34 + j * 50, col = j => `var(--nu${j + 1})`, bad = m && i > 0;
    const tap = j => ({ onClick: () => setI(j), onKeyDown: e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setI(j); } }, role: 'button', tabIndex: 0, 'aria-label': `Show what goes into x${j + 1}`, className: 'nuv2-hit' });
    const name = (x, y, j) => html`<text x=${x} y=${y} textAnchor="end" style=${{ fill: col(j) }}>x<tspan dy="4" fontSize="13.4">${j + 1}</tspan></text>`;
    return html`<figure className="fig"><div className="fig-stage"><div className="nuv2-w">
      <${Chips} items=${['Jacobi: all old', 'Mistake: new at once']} on=${m} pick=${setM} />
      <${Chips} items=${['iteration 1', 'iteration 2']} on=${k - 1} pick=${j => setK(j + 1)} />
      <svg className="nuv2-svg" viewBox="0 0 310 186" role="img" aria-label=${`Values that go into x${i + 1} of iteration ${k}`}>
        <text x="68" y="18" textAnchor="middle" className="nuv2-mu">old, k = ${k - 1}</text><text x="222" y="18" textAnchor="middle" className="nuv2-mu">new, k = ${k}</text>
        ${[0, 1, 2].map(j => { const src = j !== i, late = m && j < i; return html`<g key=${j}>
          ${name(24, Y(j) + 22, j)}<rect x="32" y=${Y(j)} width="72" height="34" rx="7" className="nuv2-bx" style=${src && !late ? { stroke: col(j), strokeWidth: 2.6 } : { opacity: .55 }} /><text x="68" y=${Y(j) + 22} textAnchor="middle" opacity=${src && !late ? 1 : .5}>${fx(O[j], 3)}</text>
          ${src && !late && html`<path d=${`M106 ${Y(j) + 17}L180 ${Y(i) + 17}`} stroke=${col(j)} strokeWidth="2.6" fill="none" className="flow" />`}
          ${late && html`<path d=${`M262 ${Y(j) + 17}C300 ${Y(j) + 20} 300 ${Y(i) + 12} 264 ${Y(i) + 17}`} stroke="var(--pen)" strokeWidth="3" fill="none" />`}
          <g ...${tap(j)}><rect x="184" y=${Y(j)} width="76" height="34" rx="7" className="nuv2-bx" style=${j === i ? { stroke: 'var(--fig-k, var(--k-hci))', strokeWidth: 3 } : {}} /><text x="222" y=${Y(j) + 22} textAnchor="middle">${fx(N[j], 3)}</text></g></g>`; })}
        ${bad && html`<text x="304" y=${Y(i) + 48 > 180 ? 180 : Y(i) + 48} textAnchor="end" style=${{ fill: 'var(--pen)' }}>wrong source</text>`}</svg>
      <${Chips} items=${[0, 1, 2].map(j => 'into ' + X(S1, j))} on=${i} pick=${setI} /></div></div>
      <${Cap} en=${!m ? `Jacobi: both arrows into ${X(S1, i)} start in the <b>old</b> row k = ${k - 1}. Iteration ${k} is ${N.map(v => fx(v, 3)).join(', ')}.` : i ? `The red arrow takes a value of the <b>same</b> row: ${X(S1, i)} becomes ${fx(N[i], 3)} instead of ${fx(RJ[k][i], 3)}. That is Gauss-Seidel (Lecture 3), not Jacobi.` : `${X(S1, 0)} is computed first, so nothing new exists in this row yet. Tap ${X(S1, 1)} or ${X(S1, 2)} to see the mistake.`}
        ar=${!m ? `في Jacobi السهمين اللي داخلين على ${B(X(S1, i))} جايين من الصف <b>القديم</b>. والدورة ${k} هي ${B(N.map(v => fx(v, 3)).join(', '))}.` : i ? `السهم الأحمر واخد قيمة من <b>نفس</b> الصف: طلع ${B(fx(N[i], 3))} بدل ${B(fx(RJ[k][i], 3))}. دي طريقة Gauss-Seidel في المحاضرة 3، مش Jacobi.` : `المجهول ${B(X(S1, 0))} بيتحسب الأول، فلسه مفيش قيم جديدة. دوس على ${B(X(S1, 1))} أو ${B(X(S1, 2))} وشوف الغلطة.`} showAr=${ar} /></figure>`;
  }

  /* ── section 5: A = D - L - U, then T and c ── */
  function Split({ ar }) {
    const S = S1, n = 3, kind = (i, j) => i === j ? 'D' : i > j ? 'L' : 'U';
    const steps = [
      { t: 'A', en: 'A has three parts: the <b>diagonal</b>, the part <b>below</b> it and the part <b>above</b> it.', ar: 'المصفوفة A فيها 3 أجزاء: <b>القطر</b>، واللي <b>تحته</b>، واللي <b>فوقه</b>.' },
      { t: 'D', en: '<b>D</b> is the diagonal of A. Everything else is 0.', ar: 'المصفوفة <b>D</b> هي القطر بس، والباقي أصفار.' },
      { t: 'L', en: '<b>L</b> is the part below the diagonal with its <b>signs changed</b>: −3 becomes 3.', ar: `المصفوفة <b>L</b> هي اللي تحت القطر <b>بإشارة معكوسة</b>: ${B('−3')} بقت 3.` },
      { t: 'U', en: '<b>U</b> is the part above the diagonal with its <b>signs changed</b>: −2 becomes 2.', ar: `المصفوفة <b>U</b> هي اللي فوق القطر <b>بإشارة معكوسة</b>: ${B('−2')} بقت 2.` },
      { t: 'L + U', en: 'So A = D − L − U, and Dx = <b>(L + U)</b>x + b.', ar: `يبقى ${B('A = D − L − U')}، وبعد النقل ${B('Dx = (L + U)x + b')}.` },
      { t: 'T', en: 'Divide each row by its diagonal: <b>T = D⁻¹(L + U)</b>. Its diagonal is always 0.', ar: `اقسم كل صف على رقم القطر بتاعه: ${B('T = D⁻¹(L + U)')}. وقطرها دايمًا أصفار.` },
      { t: 'c', en: '<b>c = D⁻¹b</b>: each right side over its diagonal. It is also the first iteration from zero.', ar: `المتجه ${B('c = D⁻¹b')}: كل طرف يمين على رقم القطر. وهو نفسه الدورة الأولى من أصفار.` }];
    const [i, ctl] = useSteps(steps.length, 3800), t = steps[i].t, q = (c, a) => { const v = c / a; return v === 0 ? '0' : `${v < 0 ? '−' : ''}${fr(Math.abs(c), Math.abs(a))}`; };
    const val = (r, c) => { const a = S.A[r][c], K = kind(r, c); return t === 'A' ? [fx(a, 0), K] : t === 'D' ? K === 'D' ? [fx(a, 0), K] : ['0', 'z'] : t === 'L' || t === 'U' ? K === t ? [fx(-a, 0), K] : ['0', 'z'] : K === 'D' ? ['0', 'z'] : [t === 'L + U' ? fx(-a, 0) : q(-a, S.A[r][r]), K]; };
    const G = (cols, cells) => html`<div className="nuv2-g" style=${{ gridTemplateColumns: `repeat(${cols}, 34px)` }}>${cells.map((c, j) => html`<span key=${j} className=${'nuv2-' + c[1]}>${T(c[0])}</span>`)}</div>`, all = f => [0, 1, 2].flatMap(r => [0, 1, 2].map(c => f(r, c)));
    return html`<figure className="fig"><div className="fig-stage"><div className="nuv2-w" style=${{ minHeight: '148px' }}><div className="nuv2-mx">
      <div><p>A</p>${G(3, all((r, c) => [fx(S.A[r][c], 0), kind(r, c)]))}</div>
      ${t !== 'A' && t !== 'c' && html`<div key=${t}><p>${t === 'T' ? T('T = D<sup>−1</sup>(L + U)') : t}</p>${G(3, all(val))}</div>`}
      ${t === 'c' && html`<div key="b"><p>b</p>${G(1, S.b.map(v => [fx(v, 0), '']))}</div>`}${t === 'c' && html`<div key="c"><p>${T('c = D<sup>−1</sup>b')}</p><div style=${{ display: 'grid', placeItems: 'center' }}>${G(1, S.b.map((v, r) => [q(v, S.A[r][r]), 'D']))}</div></div>`}</div></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 6: the algorithm runs. One press is one step of the slide; TOL = 0.01 is our choice for a short run ── */
  const CODE = ['1  k = 1', '2  while k <= N:', '3    x = formula with XO', '4    if ||x-XO|| < TOL: stop', '5    k = k + 1', '6    XO = x', '7  output x: N was reached'];
  const trace = N => { const S = S1, E = []; let k = 1, XO = [0, 0, 0], x = null, ch = null; const put = (l, en, ar) => E.push({ l, k, XO, x, ch, en, ar });
    put(1, 'Step 1: the counter starts at 1. XO holds the start x<sup>(0)</sup> = 0.', 'الخطوة 1: العداد بيبدأ من 1، و XO فيها البداية أصفار.');
    for (;;) { if (k > N) { put(2, `Step 2: k = ${k} is larger than N = ${N}, so the loop ends.`, `الخطوة 2: العداد بقى ${k} وده أكبر من ${B('N = ' + N)}، فالـ loop بتقف.`); put(7, `Step 7: output x and stop. The tolerance was <b>not reached</b> in ${N} iterations.`, `الخطوة 7: اطبع x وقف. السماحية <b>ما اتحققتش</b> في ${N} دورات.`); return E; }
      put(2, `Step 2: k = ${k} is not larger than N = ${N}: go in.`, `الخطوة 2: العداد ${k} لسه ما عداش ${B('N = ' + N)}، ندخل.`);
      x = step(S, XO); ch = null; put(3, 'Step 3: every new x is computed from <b>XO only</b>.', 'الخطوة 3: كل قيم x الجديدة بتتحسب من <b>XO بس</b>.');
      ch = inf(sub(x, XO)); const ok = ch < .01; put(4, ok ? `Step 4: the largest change ${fx(ch, 3)} is below TOL = 0.01. <b>Output x and stop.</b>` : `Step 4: the largest change ${fx(ch, 3)} is not below TOL = 0.01: go on.`, ok ? `الخطوة 4: أكبر تغيير ${fx(ch, 3)} أقل من السماحية 0.01. <b>اطبع x وقف.</b>` : `الخطوة 4: أكبر تغيير ${fx(ch, 3)} مش أقل من السماحية 0.01، نكمل.`); if (ok) return E;
      k++; put(5, `Step 5: k becomes ${k}.`, `الخطوة 5: العداد بقى ${k}.`); XO = x; put(6, 'Step 6: the new values become the <b>old</b> ones: XO = x.', 'الخطوة 6: القيم الجديدة بقت هي <b>القديمة</b>، يعني XO خدت x.'); } };
  const TR = [trace(10), trace(3)];
  function Algo({ ar }) {
    const [m, setM] = useState(0), [i, setI] = useState(0), E = TR[m], e = E[i], row = (l, v, on) => [html`<b key=${l}>${l}</b>`, ...[0, 1, 2].map(j => html`<span key=${l + j} style=${on ? { borderColor: 'var(--fig-k, var(--k-hci))' } : {}}>${v ? fx(v[j], 3) : '·'}</span>`)];
    return html`<figure className="fig"><div className="fig-stage"><div className="nuv2-w">
      <${Chips} items=${['N = 10', 'N = 3 (too small)']} on=${m} pick=${j => { setM(j); setI(0); }} />
      <div className="nuv2-cd">${CODE.map((c, j) => html`<div key=${j} className=${e.l === j + 1 ? 'nuv2-on' : ''}>${c}</div>`)}</div>
      <div className="nuv2-vr">${row('XO', e.XO, e.l === 6 || e.l === 1)}${row('x', e.x, e.l === 3)}</div>
      <p className="nuv2-eq" style=${{ margin: '6px 0 0' }}><b>k = ${e.k}</b> · largest change: ${e.ch == null ? '·' : fx(e.ch, 3)}</p></div></div>
      <${Cap} en=${e.en} ar=${e.ar} showAr=${ar} />
      <div className="fig-bar"><button className="fig-btn" onClick=${() => setI(Math.max(0, i - 1))} disabled=${i === 0} aria-label="Previous step">‹ Back</button><button className="fig-btn solid" onClick=${() => setI(Math.min(E.length - 1, i + 1))} disabled=${i === E.length - 1} aria-label="Next step">Next ›</button><button className="fig-btn" onClick=${() => setI(E.length - 1)} disabled=${i === E.length - 1} aria-label="Go to the end">End »</button><button className="fig-btn" onClick=${() => setI(0)} aria-label="Start again">↻</button></div></figure>`;
  }

  /* ── section 7: the stopping test in four moves ── */
  const RE = run(E1, 10);
  const NM = [{ t: 'Notes example', o: [1.02, 1.97, -.96], n: [1, 2, -1.01], d: 2, r: 3 }, { t: 'Example 1, k = 8', o: RE[7], n: RE[8], d: 4, r: 4 }, { t: 'Example 1, k = 10', o: RE[9], n: RE[10], d: 4, r: 4 }];
  function NormIn({ w, ar }) {
    const df = sub(w.n, w.o).map(Math.abs), mx = inf(df), mv = inf(w.n), r = mx / mv, ok = r < 1e-3, jd = df.indexOf(mx), jv = w.n.map(Math.abs).indexOf(mv), f = v => fx(v, w.d), xn = j => X({}, j);
    const steps = [
      { en: 'Subtract the old row from the new one, unknown by unknown. Drop the signs.', ar: 'اطرح القديم من الجديد لكل مجهول، وسيبك من الإشارة.' },
      { en: `Largest <b>change</b>: ${f(mx)}, from ${xn(jd)}.`, ar: `أكبر <b>تغيير</b> هو ${f(mx)} من المجهول ${B(xn(jd))}.` },
      { en: `Largest absolute <b>value</b> of the <b>new</b> row: ${f(mv)}, from ${xn(jv)}.`, ar: `أكبر <b>قيمة</b> مطلقة في الصف <b>الجديد</b> هي ${f(mv)} من ${B(xn(jv))}.` },
      { en: ok ? 'Below 10<sup>−3</sup>: <b>stop</b>.' : 'Not below 10<sup>−3</sup>: do <b>another iteration</b>.', ar: ok ? `الناتج أقل من ${B('10<sup>−3</sup>')}: <b>نقف</b>.` : `الناتج مش أقل من ${B('10<sup>−3</sup>')}: <b>نعمل دورة كمان</b>.` }];
    const [i, ctl] = useSteps(steps.length, 3400);
    return html`<div className="fig-stage" style=${{ paddingTop: 0 }}><div className="nuv2-w"><div className="nuv2-t" style=${{ gridTemplateColumns: '30px repeat(3, minmax(0,1fr))' }}>
        ${['', 'old', 'new', 'change'].map((h, j) => html`<span key=${'h' + j} className="nuv2-h">${h}</span>`)}
        ${w.n.map((v, j) => [html`<span key=${'n' + j} className=${'nuv2-h nuv2-c' + j}>${T(xn(j))}</span>`, html`<span key=${'o' + j}>${f(w.o[j])}</span>`, html`<span key=${'v' + j} className=${i >= 2 && j === jv ? 'nuv2-now' : ''}>${f(v)}</span>`, html`<span key=${'d' + j} className=${i >= 1 && j === jd ? 'nuv2-now' : ''}>${f(df[j])}</span>`])}</div>
      <p className="nuv2-eq" style=${{ margin: '9px 0 0', textAlign: 'center', minHeight: '42px', fontSize: '15px' }}>${T(`${fr(i >= 1 ? f(mx) : '?', i >= 2 ? f(mv) : '?')} = ${i >= 3 ? `<b style="color:inherit">${fx(r, w.r)}</b> <b class="${ok ? 'nuv2-ok">&lt;' : 'nuv2-no">≥'} 0.001</b>` : '?'}`)}</p></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} />`;
  }
  function Norm({ ar }) { const [k, setK] = useState(0); return html`<figure className="fig"><div className="fig-stage" style=${{ paddingBottom: 0 }}><div className="nuv2-w"><${Chips} items=${NM.map(w => w.t)} on=${k} pick=${setK} /></div></div><${NormIn} key=${k} w=${NM[k]} ar=${ar} /></figure>`; }

  /* ── section 8 (and Sheet 1): the values settle on the solution, fast or slowly ── */
  const ST = [{ t: 'Example 1', ...E1, n: 10, y: [-2.2, 2.8], g: [-2, 0, 2] }, { t: 'Sheet (iii)', ...S3, n: 10, y: [-2, 7.4], g: [0, 3, 6] }, { t: 'Sheet (i), slow', ...SI, n: 25, y: [-3.2, 2.3], g: [-3, 0, 2] }].map(S => ({ ...S, R: run(S, S.n), e: solve(S) }));
  function Settle({ ar }) {
    const [p, setP] = useState(0), [k, setK] = useState(3), S = ST[p], x = q => 34 + q / S.n * 262, y = v => 8 + (S.y[1] - v) / (S.y[1] - S.y[0]) * 134, gap = inf(sub(S.R[k], S.e)), sol = S.e.map(v => fx(v, 0)).join(', '), slow = p === 2;
    return html`<figure className="fig"><div className="fig-stage"><div className="nuv2-w">
      <${Chips} items=${ST.map(s => s.t)} on=${p} pick=${j => { setP(j); setK(3); }} />
      <svg className="nuv2-svg" viewBox="0 0 310 166" role="img" aria-label=${`${S.t}: the unknowns up to iteration ${k}, with the exact solution dashed`}>
        ${S.g.map(v => html`<g key=${v}><path d=${`M34 ${y(v)}H300`} stroke="var(--line)" strokeWidth="1" /><text x="28" y=${y(v) + 5} textAnchor="end" className="nuv2-mu">${fx(v, 0)}</text></g>`)}
        ${(S.n === 10 ? [0, 2, 4, 6, 8, 10] : [0, 5, 10, 15, 20, 25]).map(q => html`<text key=${'k' + q} x=${x(q)} y="162" textAnchor="middle" className="nuv2-mu">${q}</text>`)}
        ${S.e.map((v, j) => html`<path key=${'e' + j} d=${`M34 ${y(v)}H300`} stroke=${`var(--nu${j + 1})`} strokeWidth="1.5" strokeDasharray="4 4" fill="none" />`)}
        ${S.e.map((_, j) => html`<g key=${'l' + j}><path d=${S.R.slice(0, k + 1).map((r, q) => (q ? 'L' : 'M') + x(q).toFixed(1) + ' ' + y(r[j]).toFixed(1)).join('')} stroke=${`var(--nu${j + 1})`} strokeWidth="2.6" fill="none" strokeLinejoin="round" /><circle cx=${x(k)} cy=${y(S.R[k][j])} r="4.5" fill=${`var(--nu${j + 1})`} /></g>`)}</svg>
      <div className="nuv2-cl" style=${{ gridTemplateColumns: `repeat(${S.e.length}, minmax(0,1fr))` }}>${S.R[k].map((v, j) => html`<div key=${j} className=${'nuv2-c' + j}>${T(X(S, j))}<b>${fx(v, 4)}</b></div>`)}</div>
      <label className="nuv2-rg"><span>k = <b>${k}</b></span><input type="range" min="0" max=${S.n} step="1" value=${k} onInput=${e => setK(+e.target.value)} onChange=${() => {}} aria-label="Iteration number" /><span>gap ${fx(gap, 4)}</span></label></div></div>
      <${Cap} en=${`The dashed lines are the exact solution (${sol}). At k = ${k} the largest distance to it is ${fx(gap, 4)}.` + (slow ? ' <b>Slow:</b> in rows 1 and 3 the diagonal 4 only equals the sum of the others.' : '')}
        ar=${`الخطوط المتقطعة هي الحل المظبوط ${B('(' + sol + ')')}. عند ${B('k = ' + k)} أكبر مسافة عنه ${fx(gap, 4)}.` + (slow ? ' وده <b>بطيء</b> لأن القطر 4 في الصف الأول والتالت بيساوي مجموع الباقي بس.' : '')} showAr=${ar} /></figure>`;
  }

  /* ── section 9: swap the equations and see what the iteration does ── */
  const OR = { A: [[1, 8, 2], [2, -1, 7], [9, 1, -1]], b: [11, 8, 9] };
  function Order({ ar }) {
    const [o, setO] = useState([0, 1, 2]), [sel, setSel] = useState(null), S = { A: o.map(r => OR.A[r]), b: o.map(r => OR.b[r]) }, R = run(S, 6), good = S.A.map((r, i) => Math.abs(r[i]) === inf(r)), all = good.every(Boolean), nr = good.filter(Boolean).length;
    const tap = i => { if (sel == null) return setSel(i); if (sel !== i) { const q = [...o]; [q[i], q[sel]] = [q[sel], q[i]]; setO(q); } setSel(null); }, f = v => Math.abs(v) < 100 ? fx(v, 3) : Math.abs(v) < 1e5 ? fx(v, 0) : fx(v / 1e6, 1) + 'M';
    return html`<figure className="fig"><div className="fig-stage"><div className="nuv2-w"><div className="nuv2-rw">${o.map((r, i) => html`<button key=${r} aria-pressed=${String(sel === i)} onClick=${() => tap(i)}>
        ${T(`<span><b>E<sub>${r + 1}</sub>:</b> ` + S.A[i].map((c, j) => `<span class="nuv2-nw">${j ? (c < 0 ? '− ' : '+ ') : ''}<span class="${j === i ? 'nuv2-dg' : ''}">${Math.abs(c) === 1 ? '' : Math.abs(c)}${X(S, j)}</span></span>`).join(' ') + ` = ${S.b[i]}</span>`)}<b className=${good[i] ? 'nuv2-ok' : 'nuv2-no'}>${good[i] ? '✓' : '✗'}</b></button>`)}</div>
      <div className="nuv2-t" style=${{ gridTemplateColumns: '22px repeat(3, minmax(0,1fr))' }}><span className="nuv2-h">k</span>${[0, 1, 2].map(j => html`<span key=${j} className=${'nuv2-h nuv2-c' + j}>${T(X(S, j))}</span>`)}
        ${[1, 2, 4, 6].map(k => [html`<span key=${k} className="nuv2-h">${k}</span>`, ...R[k].map((v, j) => html`<span key=${k + '-' + j}>${f(v)}</span>`)])}</div></div></div>
      <${Cap} en=${sel != null ? 'Now tap the equation to <b>swap</b> it with.' : all ? 'The diagonal is 9, 8, 7, the largest in each row: the values settle at once near (1, 1, 1). <b>This is the order to use.</b>' : `${nr} of 3 rows have their largest coefficient on the diagonal, and the values <b>run away</b>. Tap two equations to swap them.`}
        ar=${sel != null ? 'دوس دلوقتي على المعادلة اللي هتبدّلها معاها.' : all ? `القطر بقى 9 و 8 و 7، أكبر رقم في كل صف، والقيم ثبتت بسرعة قرب ${B('(1, 1, 1)')}. <b>ده الترتيب الصح.</b>` : `عندنا ${nr} من 3 صفوف أكبر معامل فيهم على القطر، والقيم <b>بتهرب بعيد</b>. دوس على معادلتين تبدّلهم.`} showAr=${ar} /></figure>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'nu-2-live': Live, 'nu-2-rewrite': Rewrite, 'nu-2-oldnew': OldNew, 'nu-2-split': Split, 'nu-2-algo': Algo, 'nu-2-norm': Norm, 'nu-2-settle': Settle, 'nu-2-order': Order });
})();

/* ── part L3 ── */
// Numerical Analysis visuals, Lecture 3 (Gauss-Seidel): the memory board (one row against two), new and old superscripts, the live iterator side by side with Jacobi and its error stop,
// the race of the two methods, the exam drill, the relative error per iteration, the walk between two lines, and diagonal dominance with equations you can reorder.
// Every iterate, error, exact solution and verdict is computed here in full precision and only shown rounded; the systems are the lecture's, the book's, Sheet 1's and the papers'.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar } = window.FIGKIT;
  const CSS = `
.nuv3-w{ --nvn:var(--ok); --nvo:var(--k-mm); max-width:440px; margin:0 auto; color:var(--ink); direction:ltr; text-align:left; font:500 13.5px/1.45 var(--body); }
.nuv3-w sub, .nuv3-w sup{ font-size:max(11.6px, .74em); line-height:0; }
.nuv3-x{ font-style:italic; font-family:"STIX Two Math", Georgia, serif; font-size:1.08em; white-space:nowrap; } .nuv3-x sub, .nuv3-x sup{ font-style:normal; }
.nuv3-f{ display:inline-block; vertical-align:middle; text-align:center; line-height:1.12; font-size:.92em; margin:0 2px; } .nuv3-f > span{ display:block; padding:0 3px; } .nuv3-f > span + span{ border-top:1.4px solid currentColor; }
.nuv3-nw{ white-space:nowrap; }
.nuv3-pn, .nuv3-po{ display:inline-block; padding:0 4px; border-radius:5px; line-height:1.3; font-weight:700; font-variant-numeric:tabular-nums; border:1.5px solid; color:var(--ink); }
.nuv3-pn{ border-color:var(--nvn); background:color-mix(in srgb, var(--nvn) 24%, var(--paper)); } .nuv3-po{ border-color:var(--nvo); border-style:dashed; background:var(--paper); }
.nuv3-top{ display:flex; gap:6px; margin:0 0 7px; } .nuv3-top select{ min-width:0; min-height:36px; padding:4px 6px; font:600 13px/1.2 var(--body); color:var(--ink); background:var(--paper); border:1.5px solid var(--line); border-radius:8px; } .nuv3-top select:first-child{ flex:1 1 auto; width:100%; } .nuv3-top select + select{ flex:0 0 78px; }
.nuv3-fm{ border:1.5px solid var(--line); border-left:4px solid var(--nvn); border-radius:8px; background:var(--paper); padding:3px 7px; margin:0 0 5px; min-height:62px; line-height:1.85; font-size:13px; } .nuv3-fm.nuv3-j{ border-left-color:var(--nvo); } .nuv3-fm > b:first-child{ font-size:12px; margin-right:4px; }
.nuv3-t{ display:grid; gap:2px 3px; font-variant-numeric:tabular-nums; } .nuv3-t > span{ min-height:22px; padding:1px 1px; border-radius:5px; border:1.5px solid transparent; text-align:center; font-size:12px; line-height:1.4; white-space:nowrap; background:var(--paper); }
.nuv3-t > span.nuv3-h{ background:none; font-weight:700; } .nuv3-t > span.nuv3-un{ border-color:var(--nvn); background:color-mix(in srgb, var(--nvn) 24%, var(--paper)); font-weight:700; } .nuv3-t > span.nuv3-uo{ border-color:var(--nvo); border-style:dashed; font-weight:700; }
.nuv3-t > span.nuv3-now{ background:var(--fig-s, var(--s-hci)); color:#fff; font-weight:700; } .nuv3-t > span.nuv3-dim{ color:var(--graphite); } .nuv3-t > span.nuv3-bad{ border-color:var(--pen); font-weight:700; }
.nuv3-er{ display:grid; grid-template-columns:1fr 1fr; gap:5px; margin:6px 0 0; } .nuv3-er > span{ border:1.5px solid var(--line); border-radius:7px; background:var(--paper); padding:2px 6px; font-size:12px; line-height:1.4; min-height:39px; } .nuv3-er b{ font-variant-numeric:tabular-nums; }
.nuv3-ok{ color:var(--ok); font-weight:700; } .nuv3-no{ color:var(--pen); font-weight:700; }
.nuv3-ch{ display:flex; gap:5px; margin:0 0 7px; } .nuv3-ch button{ flex:1 1 0; min-width:0; min-height:36px; padding:3px 2px; font:600 12.5px/1.2 var(--body); border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.nuv3-ch button[aria-pressed="true"]{ background:var(--fig-s, var(--s-hci)); border-color:transparent; color:#fff; }
.nuv3-bd{ display:grid; grid-template-columns:62px repeat(3, minmax(0,1fr)); gap:4px; align-items:center; margin:0 0 9px; } .nuv3-bd > b{ font-size:12.5px; line-height:1.2; } .nuv3-bd > p{ grid-column:1 / -1; margin:0; font:700 13.5px/1.3 var(--body); }
.nuv3-bd > span{ display:block; text-align:center; border:1.5px solid var(--line); border-radius:7px; background:var(--paper); padding:5px 1px; font-size:12.8px; line-height:1.3; font-variant-numeric:tabular-nums; } .nuv3-bd > span.nuv3-fresh{ background:var(--fig-s, var(--s-hci)); border-color:transparent; color:#fff; font-weight:700; } .nuv3-bd > span.nuv3-new{ border-color:var(--nvn); background:color-mix(in srgb, var(--nvn) 20%, var(--paper)); }
.nuv3-gr{ display:grid; gap:4px; margin:0 0 7px; } .nuv3-gr button{ display:grid; gap:4px; width:100%; padding:3px; border:1.5px solid var(--line); border-radius:8px; background:none; color:var(--ink); cursor:pointer; min-height:36px; } .nuv3-gr button[aria-pressed="true"]{ border-color:var(--ink); box-shadow:0 0 0 1px var(--ink); }
.nuv3-gr button > span{ display:grid; place-items:center; border-radius:5px; font:600 14px/1 var(--body); min-height:27px; background:var(--paper); } .nuv3-gr button > span.nuv3-gn{ background:color-mix(in srgb, var(--nvn) 28%, var(--paper)); } .nuv3-gr button > span.nuv3-go{ background:color-mix(in srgb, var(--nvo) 22%, var(--paper)); }
.nuv3-svg{ display:block; width:100%; height:auto; max-width:440px !important; margin:0 auto; } .nuv3-svg text{ fill:var(--ink); font:600 15px var(--body); font-variant-numeric:tabular-nums; } .nuv3-svg text.nuv3-mu{ fill:var(--graphite); font-weight:500; font-size:14.5px; }
.nuv3-rg{ display:grid; grid-template-columns:auto minmax(0,1fr); gap:8px; align-items:center; font-size:13.5px; margin-top:4px; } .nuv3-rg input{ width:100%; min-height:30px; margin:0; accent-color:var(--fig-s, var(--s-hci)); }
.nuv3-in{ display:grid; grid-template-columns:auto minmax(0,1fr); gap:5px 8px; align-items:center; } .nuv3-in input{ width:100%; box-sizing:border-box; min-height:36px; padding:3px 8px; font:600 16px/1.2 var(--body); color:var(--ink); background:var(--paper); border:1.5px solid var(--line); border-radius:7px; direction:ltr; } .nuv3-in input.nuv3-good{ border-color:var(--ok); } .nuv3-in input.nuv3-wrong{ border-color:var(--pen); }
.nuv3-eq{ margin:0 0 6px; font-size:13.8px; line-height:1.5; }
.nuv3-st{ display:grid; gap:3px; margin-top:7px; } .nuv3-st > span{ text-align:center; border:1.5px solid var(--line); border-radius:6px; background:var(--paper); font-size:11.6px; line-height:1.3; padding:2px 0; min-height:34px; font-variant-numeric:tabular-nums; } .nuv3-st > span b{ display:block; font-size:11.6px; color:var(--graphite); } .nuv3-st > span.nuv3-g{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 16%, var(--paper)); }
.nuv3-rw{ display:grid; gap:4px; margin:0 0 6px; } .nuv3-rw button{ display:flex; justify-content:space-between; gap:6px; align-items:center; width:100%; min-height:36px; padding:2px 8px; font:500 13.2px/1.3 var(--body); text-align:left; border:1.5px solid var(--line); border-radius:8px; background:var(--paper); color:var(--ink); cursor:pointer; } .nuv3-rw button[aria-pressed="true"]{ box-shadow:0 0 0 2px var(--fig-k, var(--k-hci)); } .nuv3-rw button > b{ flex:none; font-size:12.5px; }
.nuv3-dg{ background:color-mix(in srgb, var(--pen) 15%, transparent); border-radius:5px; padding:1px 3px; font-weight:700; }
.nuv3-zero{ margin:0; min-height:118px; display:grid; place-items:center; text-align:center; border:1.5px dashed var(--pen); border-radius:8px; padding:6px; font-size:14px; }
`;
  if (!document.getElementById('nuv3-css')) { const s = document.createElement('style'); s.id = 'nuv3-css'; s.textContent = CSS; document.head.appendChild(s); }

  /* the two methods: one Gauss-Seidel sweep, one Jacobi step, runs, errors, and the exact solution by elimination */
  const one = (S, x, i) => (S.b[i] - S.A[i].reduce((s, a, j) => j === i ? s : s + a * x[j], 0)) / S.A[i][i];
  const gs = (S, x) => { const y = [...x]; S.b.forEach((_, i) => { y[i] = one(S, y, i); }); return y; };
  const ja = (S, x) => S.b.map((_, i) => one(S, x, i));
  const run = (S, n, f) => { const R = [S.x0 || S.b.map(() => 0)]; for (let k = 0; k < n; k++) R.push(f(S, R[k])); return R; };
  const inf = v => Math.max(...v.map(Math.abs)), sub = (a, b) => a.map((v, j) => v - b[j]);
  const rel = (n, o) => n.map((v, j) => v === o[j] ? 0 : Math.abs((v - o[j]) / v) * 100);   // the book's error, in percent of the new value
  const solve = S => { const n = S.b.length, M = S.A.map((r, i) => [...r, S.b[i]]); for (let c = 0; c < n; c++) { let p = c; for (let r = c; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r; [M[c], M[p]] = [M[p], M[c]]; for (let r = 0; r < n; r++) if (r !== c) { const f = M[r][c] / M[c][c]; for (let j = c; j <= n; j++) M[r][j] -= f * M[c][j]; } } return M.map((r, i) => r[n] / r[i]); };
  /* writing numbers and equations */
  const fx = (v, d) => { const s = v.toFixed(d); return (/^-0(\.0+)?$/.test(s) ? s.slice(1) : s).replace('-', '−'); };
  const big = (v, d) => { const a = Math.abs(v); if (a < 100) return fx(v, d); if (a < 1e4) return fx(v, 1); if (a < 1e6) return fx(v, 0); const e = Math.floor(Math.log10(a)); return fx(v / 10 ** e, 1) + '·10' + String(e).split('').map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join(''); };
  const pc = v => !isFinite(v) ? '∞' : v >= 100 ? fx(v, 1) + '%' : v >= 1 ? fx(v, 2) + '%' : v === 0 ? '0%' : v < 1e-4 ? '&lt;0.0001%' : fx(v, 4) + '%';
  const T = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;
  const X = (j, k) => `<span class="nuv3-x">x<sub>${j + 1}</sub>${k == null ? '' : `<sup>(${k})</sup>`}</span>`;
  const fr = (a, b) => `<span class="nuv3-f"><span>${a}</span><span>${b}</span></span>`;
  const B = s => `<bdi dir="ltr">${s}</bdi>`;
  const num = c => String(c).replace('-', '−');
  const sum = ts => ts.filter(t => t[0]).map(([c, t], q) => `<span class="nuv3-nw">${c < 0 ? (q ? '− ' : '−') : q ? '+ ' : ''}${t === '' ? Math.abs(c) : (Math.abs(c) === 1 ? '' : Math.abs(c)) + t}</span>`).join(' ') || '0';
  const eq = (S, i, mark) => S.A[i].map((c, j) => [c, j]).filter(z => z[0] || (mark && z[1] === i)).map(([c, j], q) => `<span class="nuv3-nw">${c < 0 ? (q ? '− ' : '−') : q ? '+ ' : ''}<span class="${mark && j === i ? 'nuv3-dg' : ''}">${Math.abs(c) === 1 ? '' : Math.abs(c)}${X(j)}</span></span>`).join(' ') + ` = ${num(S.b[i])}`;
  // the right side of the formula for unknown i; put(j) writes the unknown j
  const rhs = (S, i, put) => { const a = S.A[i][i]; return `${a === 1 ? '' : (a < 0 ? '−' : '') + fr(1, Math.abs(a))} [ ${sum([[S.b[i], ''], ...S.A[i].map((c, j) => [j === i ? 0 : -c, put(j)])])} ]`; };
  const chip = (v, isNew, d) => `<span class="nuv3-${isNew ? 'pn' : 'po'}">${big(v, d)}</span>`;
  const dots = s => s.replace(/(\d)<span class="nuv3-p/g, '$1·<span class="nuv3-p');
  const Chips = ({ items, on, pick }) => html`<div className="nuv3-ch">${items.map((s, j) => html`<button key=${j} aria-pressed=${String([].concat(on).includes(j))} onClick=${() => pick(j)}>${T(s)}</button>`)}</div>`;
  const Btns = ({ i, max, set, more }) => html`<div className="fig-bar"><button className="fig-btn" onClick=${() => set(Math.max(0, i - 1))} disabled=${i === 0} aria-label="Previous step">‹ Back</button><button className="fig-btn solid" onClick=${() => set(Math.min(max, i + 1))} disabled=${i === max} aria-label="Next step">Next ›</button>${more}<button className="fig-btn" onClick=${() => set(0)} aria-label="Start again">↻</button></div>`;

  /* the systems */
  const L1 = { A: [[8, 1, 1], [1, 8, 1], [1, 1, 8]], b: [10, 10, 10] };
  const L2 = { A: [[10, -1, 2, 0], [-1, 11, -1, 3], [2, -1, 10, -1], [0, 3, -1, 8]], b: [6, 25, -11, 15] };
  const EX = { A: [[3, -1, 1], [3, 6, 2], [3, 3, 7]], b: [1, 0, 4] };
  const X4 = { A: [[4, 1, -1, 1], [1, 4, -1, -1], [-1, -1, 5, 1], [1, -1, 1, 3]], b: [-2, -1, 0, 1] };
  const P9 = { A: [[10, -1, 0], [-1, 10, -2], [0, -2, 10]], b: [9, 7, 6] };
  const P45 = { A: [[45, 2, 3], [-3, 22, 2], [5, 1, 20]], b: [58, 47, 67] };
  const P44 = { A: [[10, 1, 2], [2, 10, 1], [1, 2, 10]], b: [44, 51, 61] };
  const SA = { A: [[12, 3, -5], [1, 5, 3], [3, 7, 13]], b: [1, 28, 76] };
  const SB = { A: [[1, 2, 1], [2, 5, 3], [1, 3, 4]], b: [2, 1, 5] };
  const SC = { A: [[0, 1, 1], [1, 2, 2], [2, 1, 2]], b: [1, 1, 3] };
  const SD = { A: [[5, 1, 1], [2, 6, 1], [1, 2, 9]], b: [7, 9, 12] };
  const RK = { A: [[25, 5, 1], [64, 8, 1], [144, 12, 1]], b: [106.8, 177.2, 279.2], x0: [1, 2, 5] };
  const NO = { A: [[1, 1, 1], [2, 3, 4], [1, 7, 1]], b: [3, 9, 9] };
  const ord = (S, o) => ({ ...S, A: o.map(r => S.A[r]), b: o.map(r => S.b[r]) });

  /* ── section 0: Jacobi keeps two rows, Gauss-Seidel writes over one ── */
  const MJ = run(L1, 2, ja), MG = run(L1, 2, gs);
  function Memory({ ar }) {
    // step 0 = the start; steps 1..3 and 4..6 = the unknowns of iterations 1 and 2
    const steps = [{ en: 'Both methods start from zeros. Jacobi has <b>two</b> rows of memory, Gauss-Seidel only <b>one</b>.', ar: `الطريقتين بيبدأوا بأصفار. بس Jacobi عندها <b>صفين</b>، و Gauss-Seidel عندها <b>صف واحد</b>.` }];
    [1, 2].forEach(k => [0, 1, 2].forEach(i => { const g = fx(MG[k][i], 6), j = fx(MJ[k][i], 6), same = k === 1 && i === 0;
      steps.push(same ? { en: `${X(0, 1)} is ${fx(MG[1][0], 2)} in both: no new value exists yet. Gauss-Seidel writes it <b>over</b> the old 0.`, ar: `أول مجهول ${B(fx(MG[1][0], 2))} في الطريقتين، لسه مفيش قيم جديدة. و Gauss-Seidel كتبته <b>فوق</b> الصفر القديم.` }
        : i === 0 ? { en: `Iteration 2. Jacobi copied its whole new row down to old and gets ${j}. Gauss-Seidel gets ${g}.`, ar: `الدورة 2. نقلت Jacobi الصف الجديد كله مكان القديم وطلعت ${B(j)}، و Gauss-Seidel طلعت ${B(g)}.` }
          : { en: `Gauss-Seidel reads the <b>new</b> ${i === 1 ? X(0, k) : X(0, k) + ' and ' + X(1, k)} and gets ${g}. Jacobi reads its old row and gets ${j}.`, ar: `هنا Gauss-Seidel قرت ${i === 1 ? 'القيمة <b>الجديدة</b> للأول' : 'القيمتين <b>الجداد</b>'} وطلعت ${B(g)}. و Jacobi قرت الصف القديم وطلعت ${B(j)}.` }); }));
    const [s, ctl] = useSteps(steps.length, 3800), k = s ? Math.ceil(s / 3) : 1, i = s ? (s - 1) % 3 : -1;
    const cell = (v, cls, q) => html`<span key=${q} className=${cls}>${v == null ? '·' : fx(v, 6).replace(/\.?0+$/, '')}</span>`;
    return html`<figure className="fig"><div className="fig-stage"><div className="nuv3-w">
      <p className="nuv3-eq">${T(eq(L1, 0))}, ${T(eq(L1, 1))}, ${T(eq(L1, 2))}</p>
      <div className="nuv3-bd"><p>Jacobi: two rows</p><b>old, k = ${k - 1}</b>${[0, 1, 2].map(j => cell(MJ[k - 1][j], '', 'o' + j))}<b>new, k = ${k}</b>${[0, 1, 2].map(j => cell(j <= i ? MJ[k][j] : null, j === i ? 'nuv3-fresh' : j < i ? 'nuv3-new' : '', 'n' + j))}</div>
      <div className="nuv3-bd" style=${{ marginBottom: 0 }}><p>Gauss-Seidel: one row, written over</p><b>latest</b>${[0, 1, 2].map(j => cell(j <= i ? MG[k][j] : MG[k - 1][j], j === i ? 'nuv3-fresh' : j < i ? 'nuv3-new' : '', 'g' + j))}
        <b>from k =</b>${[0, 1, 2].map(j => html`<span key=${'k' + j} style=${{ border: 0, background: 'none', padding: 0 }}>${j <= i ? k : k - 1}</span>`)}</div></div></div>
      <${Cap} ...${steps[s]} showAr=${ar} /><${Bar} steps=${steps} i=${s} ctl=${ctl} /></figure>`;
  }

  /* ── section 1: which superscript does each unknown carry? ── */
  function Super({ ar }) {
    const [n, setN] = useState(3), [k, setK] = useState(2), [i, setI] = useState(1), [m, setM] = useState(1), N = Array.from({ length: n }, (_, j) => j);
    const isNew = (r, j) => m === 1 && j < r, a = (r, j) => `a<sub>${r + 1}${j + 1}</sub>`, nn = m ? i : 0, no = n - 1 - nn, names = f => N.filter(f).map(j => X(j, isNew(i, j) ? k : k - 1)).join(', ');
    return html`<figure className="fig"><div className="fig-stage"><div className="nuv3-w">
      <${Chips} items=${['Jacobi', 'Gauss-Seidel']} on=${m} pick=${setM} />
      <${Chips} items=${['n = 3', 'n = 4', 'k = 1', 'k = 2', 'k = 3']} on=${[n - 3, k + 1]} pick=${j => j < 2 ? (setN(j + 3), setI(Math.min(i, j + 2))) : setK(j - 1)} />
      <div className="nuv3-gr">${N.map(r => html`<button key=${r} aria-pressed=${String(r === i)} aria-label=${`Show the formula of x${r + 1}`} onClick=${() => setI(r)} style=${{ gridTemplateColumns: `repeat(${n}, minmax(0,1fr))` }}>${N.map(j => html`<span key=${j} className=${j === r ? '' : isNew(r, j) ? 'nuv3-gn' : 'nuv3-go'}>${j === r ? T(`÷ ${a(r, j)}`) : T(X(j, isNew(r, j) ? k : k - 1))}</span>`)}</button>`)}</div>
      <div className="nuv3-fm" style=${{ marginBottom: 0, borderLeftColor: m ? null : 'var(--nvo)' }}>${T(`${X(i, k)} = ${fr(1, a(i, i))} [ b<sub>${i + 1}</sub> ` + N.filter(j => j !== i).map(j => `<span class="nuv3-nw">− ${a(i, j)}<span class="nuv3-${isNew(i, j) ? 'pn' : 'po'}">${X(j, isNew(i, j) ? k : k - 1)}</span></span>`).join(' ') + ' ]')}</div></div></div>
      <${Cap} en=${!m ? `Jacobi: <b>every</b> unknown on the right is old, (${k - 1}). Change to Gauss-Seidel and watch the part before the diagonal.` : nn === 0 ? `${X(0, k)} is the first: all ${no} values on its right side are old, (${k - 1}). Tap another row.` : `Before the diagonal: <b>new</b> ${names(j => j < i)}. ` + (no ? `After it: <b>old</b> ${names(j => j > i)}.` : 'Nothing comes after it, so <b>all</b> are new.')}
        ar=${!m ? `في Jacobi <b>كل</b> اللي على اليمين قديم ${B(`(${k - 1})`)}. اختار Gauss-Seidel وبص على اللي قبل القطر.` : nn === 0 ? `المجهول الأول كل اللي على يمينه قديم ${B(`(${k - 1})`)}. دوس على صف تاني.` : `قبل القطر <b>جديد</b>: ${B(names(j => j < i))}. ` + (no ? `وبعد القطر <b>قديم</b>: ${B(names(j => j > i))}.` : 'ومفيش حاجة بعده، يبقى <b>كله جديد</b>.')} showAr=${ar} /></figure>`;
  }

  /* ── section 4: the live iterator, Gauss-Seidel and Jacobi side by side, with the relative error stop ── */
  const LV = [
    { t: 'Lecture, Example 1', ...L1 }, { t: 'Lecture, Example 2 (4 unknowns)', ...L2 }, { t: 'Solved exercise: 3x₁ − x₂ + x₃ = 1', ...EX }, { t: 'Exercise c (4 unknowns)', ...X4 },
    { t: 'Essay 2020/21: 10x₁ − x₂ = 9', ...P9 }, { t: 'Exam 2023/24: 45x₁ + 2x₂ + 3x₃ = 58', ...P45 }, { t: 'Exam 2025/26: 10x₁ + x₂ + 2x₃ = 44', ...P44 },
    { t: 'Sheet 1 a, zero start', ...SA }, { t: 'Book 19: the same, start (1, 0, 1)', ...SA, x0: [1, 0, 1] }, { t: 'Sheet 1 b: slow, Jacobi diverges', ...SB }, { t: 'Sheet 1 c: exchanged 1 and 3', ...ord(SC, [2, 1, 0]) }, { t: 'Sheet 1 d', ...SD }, { t: 'Book 20: the bad order, diverges', ...ord(SA, [2, 1, 0]), x0: [1, 0, 1] }].map(S => ({ ...S, G: run(S, 14, gs), J: run(S, 14, ja) }));
  const TOL = [10, 1, .1];
  const stopAt = (R, tol) => { for (let k = 1; k < R.length; k++) if (Math.max(...rel(R[k], R[k - 1])) < tol) return k; return 0; };
  function Live({ ar }) {
    const [p, setP] = useState(0), [s, setS] = useState(0), [q, setQ] = useState(1), S = LV[p], n = S.b.length, max = 14 * n, tol = TOL[q];
    // s = how many unknowns are done; the last one is unknown i of iteration k. With s = 0 the first formula waits for its answer
    const k = s ? Math.ceil(s / n) : 1, i = s ? (s - 1) % n : 0, full = s > 0 && i === n - 1, go = S.G[k - 1], gn = S.G[k], jo = S.J[k - 1], jn = S.J[k], uses = j => j !== i && S.A[i][j] !== 0;
    const line = (put, ans) => T(`${X(i, k)} = ` + dots(rhs(S, i, put)) + ` = <b class="nuv3-nw">${s ? big(ans, 5) : '?'}</b>`);
    const rows = S.b.map((_, j) => { const done = s > 0 && j <= i, now = s > 0 && j === i;
      return [html`<span key=${'x' + j} className="nuv3-h">${T(X(j))}</span>`,
        html`<span key=${'a' + j} className=${uses(j) && j > i ? 'nuv3-uo' : ''}>${big(go[j], 5)}</span>`, html`<span key=${'b' + j} className=${now ? 'nuv3-now' : done && uses(j) ? 'nuv3-un' : done ? '' : 'nuv3-dim'}>${done ? big(gn[j], 5) : '·'}</span>`,
        html`<span key=${'c' + j} className=${uses(j) ? 'nuv3-uo' : ''}>${big(jo[j], 5)}</span>`, html`<span key=${'d' + j} className=${now ? 'nuv3-now' : done ? '' : 'nuv3-dim'}>${done ? big(jn[j], 5) : '·'}</span>`]; });
    const err = (R, name) => { if (!full) return html`<span>${name}<br/><span style=${{ color: 'var(--graphite)' }}>row not full yet</span></span>`; const e = rel(R[k], R[k - 1]), m = Math.max(...e), ok = m < tol; return html`<span>${name}: ${T(`<b class="${ok ? 'nuv3-ok">STOP' : 'nuv3-no">go on'}</b>`)}<br/>${T(`max error <b>${m > 1e5 ? 'huge' : pc(m)}</b>`)}</span>`; };
    const nw = S.b.map((_, j) => j).filter(j => uses(j) && j < i), sg = stopAt(S.G, tol), sj = stopAt(S.J, tol), g0 = full && Math.max(...rel(gn, go)) < tol, j0 = full && Math.max(...rel(jn, jo)) < tol;
    const nwT = nw.map(j => X(j, k)), en0 = nwT.join(' and '), ar0 = nwT.length > 1 ? `القيم الجديدة ${B(nwT.join(', '))} دخلت` : `القيمة الجديدة ${B(nwT[0])} دخلت`;
    const cap = !s ? ['Same system, two methods. Press Next: each press finds one unknown in both.', 'نفس النظام بالطريقتين. دوس Next، وكل ضغطة بتحسب مجهول واحد في الاتنين.']
      : full ? (g0 && !j0 ? [`Row ${k} is full. Gauss-Seidel is below ${tol}% for <b>every</b> unknown and stops at k = ${sg}. ` + (sj ? `Jacobi needs k = ${sj}.` : 'Jacobi is not there in 14 iterations.'), `الدورة ${k} خلصت. في Gauss-Seidel <b>كل</b> المجاهيل بقت تحت ${B(tol + '%')} فنقف عند ${B('k = ' + sg)}. ` + (sj ? `أما Jacobi فمحتاجة ${B('k = ' + sj)}.` : 'أما Jacobi فما وصلتش في 14 دورة.')]
        : g0 ? [`Both methods are now below ${tol}%: stop.`, `الطريقتين دلوقتي تحت ${B(tol + '%')}، نقف.`]
          : j0 ? [`Row ${k} is full: Jacobi is below ${tol}% here, Gauss-Seidel not yet.`, `الدورة ${k} خلصت: هنا Jacobi تحت ${B(tol + '%')} و Gauss-Seidel لسه.`]
            : [`Row ${k} is full. The largest error of Gauss-Seidel is not below ${tol}%, so the new values become the old ones: go on.`, `الدورة ${k} خلصت. أكبر خطأ في Gauss-Seidel مش تحت ${B(tol + '%')}، فالجديد يبقى قديم ونكمل.`])
        : nw.length ? [`${en0} ${nw.length > 1 ? 'go' : 'goes'} in <b>at once</b> (green) in Gauss-Seidel. Jacobi still uses the old row.`, `${ar0} <b>فورا</b> (الأخضر) في Gauss-Seidel. و Jacobi لسه بالصف القديم.`]
          : [`${X(i, k)} uses only old values in both methods.` + (k > 1 ? ' But the old rows are already different.' : ' So the answer is the same.'), `المجهول ${B(X(i, k))} بياخد قيم قديمة بس في الطريقتين.` + (k > 1 ? ' بس الصف القديم نفسه مختلف.' : ' فالناتج واحد.')];
    return html`<figure className="fig"><div className="fig-stage"><div className="nuv3-w">
      <div className="nuv3-top"><select aria-label="Choose a system" value=${p} onChange=${e => { setP(+e.target.value); setS(0); }}>${LV.map((l, j) => html`<option key=${j} value=${j}>${l.t}</option>`)}</select><select aria-label="Tolerance" value=${q} onChange=${e => setQ(+e.target.value)}>${TOL.map((v, j) => html`<option key=${j} value=${j}>${'< ' + v + '%'}</option>`)}</select></div>
      <div className="nuv3-fm" style=${{ minHeight: n > 3 ? '86px' : null }}><b>Gauss-Seidel</b> ${line(j => chip(j < i ? gn[j] : go[j], j < i, 4), gn[i])}</div>
      <div className="nuv3-fm nuv3-j" style=${{ minHeight: n > 3 ? '86px' : null }}><b>Jacobi</b> ${line(j => chip(jo[j], false, 4), jn[i])}</div>
      <div className="nuv3-t" style=${{ gridTemplateColumns: '22px repeat(4, minmax(0,1fr))' }}><span className="nuv3-h"></span><span className="nuv3-h" style=${{ gridColumn: 'span 2' }}>Gauss-Seidel ${k - 1} → ${k}</span><span className="nuv3-h" style=${{ gridColumn: 'span 2' }}>Jacobi ${k - 1} → ${k}</span>${rows}</div>
      <div className="nuv3-er">${err(S.G, 'Gauss-Seidel')}${err(S.J, 'Jacobi')}</div></div></div>
      <${Cap} en=${cap[0]} ar=${cap[1]} showAr=${ar} />
      <${Btns} i=${s} max=${max} set=${setS} more=${html`<button className="fig-btn" onClick=${() => setS(Math.min(max, (Math.floor(s / n) + 1) * n))} disabled=${s === max} aria-label="Fill the whole iteration">Row »</button>`} /></figure>`;
  }

  /* ── section 5: the race. The distance to the exact solution, each grid line ten times smaller ── */
  const RC = [{ t: 'Example 2', ...L2 }, { t: '3x₁ − x₂ …', ...EX }, { t: 'Exercise c', ...X4 }, { t: 'Sheet 1 b', ...SB }].map(S => {
    const e = solve(S), D = f => run(S, 60, f).map(r => inf(sub(r, e))), g = D(gs).slice(0, 13), j = D(ja).slice(0, 13), all = [...g, ...j].map(v => Math.log10(Math.max(v, 1e-9)));
    return { ...S, g, j, sg: stopAt(run(S, 80, gs), .1), sj: stopAt(run(S, 80, ja), .1), hi: Math.ceil(Math.max(...all)), lo: Math.max(-6, Math.floor(Math.min(...all))) }; });
  const p10 = v => '10' + String(v).split('').map(c => c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('');
  function Race({ ar }) {
    const [p, setP] = useState(0), [k, setK] = useState(3), S = RC[p], H = S.hi - S.lo, x = q => 46 + q / 12 * 250, y = v => 10 + (S.hi - Math.max(S.lo, Math.log10(Math.max(v, 1e-9)))) / H * 128, ln = D => D.slice(0, k + 1).map((v, q) => (q ? 'L' : 'M') + x(q).toFixed(1) + ' ' + y(v).toFixed(1)).join('');
    const sh = v => v >= 100 ? big(v, 1) : v >= 1e-4 ? fx(v, 4) : fx(v, 6), grid = Array.from({ length: H + 1 }, (_, q) => S.lo + q).filter(v => H < 6 || (v - S.lo) % 2 === 0), bad = !S.sj;
    return html`<figure className="fig"><div className="fig-stage"><div className="nuv3-w">
      <${Chips} items=${RC.map(r => r.t)} on=${p} pick=${j => { setP(j); setK(3); }} />
      <svg className="nuv3-svg" viewBox="0 0 310 164" role="img" aria-label=${`Distance to the exact solution up to iteration ${k}: Gauss-Seidel ${sh(S.g[k])}, Jacobi ${sh(S.j[k])}`}>
        ${grid.map(v => html`<g key=${v}><path d=${`M46 ${y(10 ** v)}H300`} stroke="var(--line)" strokeWidth="1" /><text x="40" y=${y(10 ** v) + 5} textAnchor="end" className="nuv3-mu">${p10(v)}</text></g>`)}
        ${[0, 3, 6, 9, 12].map(q => html`<text key=${'k' + q} x=${x(q)} y="160" textAnchor="middle" className="nuv3-mu">${q}</text>`)}
        <path d=${ln(S.j)} stroke="var(--nvo)" strokeWidth="2.8" strokeDasharray="6 4" fill="none" /><circle cx=${x(k)} cy=${y(S.j[k])} r="5" fill="var(--nvo)" />
        <path d=${ln(S.g)} stroke="var(--nvn)" strokeWidth="3" fill="none" /><circle cx=${x(k)} cy=${y(S.g[k])} r="5" fill="var(--nvn)" /></svg>
      <div className="nuv3-er"><span>${T('<span style="color:var(--nvn);font-weight:800">━</span> Gauss-Seidel')}<br/>${T(`distance <b>${sh(S.g[k])}</b>`)}</span><span>${T('<span style="color:var(--nvo);font-weight:800">╍</span> Jacobi')}<br/>${T(`distance <b>${sh(S.j[k])}</b>`)}</span></div>
      <label className="nuv3-rg"><span>k = <b>${k}</b></span><input type="range" min="0" max="12" step="1" value=${k} onInput=${e => setK(+e.target.value)} onChange=${() => {}} aria-label="Iteration number" /></label></div></div>
      <${Cap} en=${`Distance to the exact solution; lower is better. Stop when every unknown changes by less than 0.1%: Gauss-Seidel at k = <b>${S.sg}</b>, ` + (bad ? 'Jacobi <b>never</b>: it diverges.' : `Jacobi at k = <b>${S.sj}</b>.`)}
        ar=${`المسافة عن الحل المظبوط، وكل ما تنزل أحسن. لو هنقف لما كل مجهول يتغير بأقل من ${B('0.1%')}: عند ${B(`k = <b>${S.sg}</b>`)} في Gauss-Seidel، ` + (bad ? 'و Jacobi <b>عمرها ما توصل</b> لأنها بتبعد.' : `وعند ${B(`k = <b>${S.sj}</b>`)} في Jacobi.`)} showAr=${ar} /></figure>`;
  }

  /* ── section 6: the drill. The learner types the values; the check knows the two usual mistakes ── */
  const DR = [{ t: 'Finals 2020/21, 2022/23: 3x₁ − x₂ + x₃ = 1', ...EX }, { t: 'Finals 2020/21 to 2025/26: 10x₁ − x₂ = 9', ...P9 }, { t: 'Final 2023/24: 45x₁ + 2x₂ + 3x₃ = 58', ...P45 }, { t: 'Final 2025/26: 10x₁ + x₂ + 2x₃ = 44', ...P44 }].map(S => ({ ...S, G: run(S, 3, gs) }));
  // "−1/6", "0,1667", "٠٫٩" and "0.9" are all numbers
  const parse = t => { const s = String(t).replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[٫,]/g, '.').replace(/[−–]/g, '-').replace(/\s/g, ''), m = /^([+-]?(?:\d+\.?\d*|\.\d+))(?:\/(\d+\.?\d*))?$/.exec(s); if (!m) return null; const v = +m[1] / (m[2] ? +m[2] : 1); return isFinite(v) ? v : null; };
  function Drill({ ar }) {
    const [p, setP] = useState(0), [k, setK] = useState(1), [v, setV] = useState(['', '', '']), [chk, setChk] = useState(false), [show, setShow] = useState(false), S = DR[p], O = S.G[k - 1], N = S.G[k], J = ja(S, O);
    const reset = () => { setV(['', '', '']); setChk(false); setShow(false); }, near = (a, b) => Math.abs(a - b) < 6e-4;
    const st = v.map((t, j) => { if (!t.trim()) return 'empty'; const z = parse(t); return z == null ? 'nan' : near(z, N[j]) ? 'ok' : near(z, -N[j]) ? 'sign' : near(z, J[j]) ? 'jac' : 'no'; }), good = st.every(x => x === 'ok'), first = st.findIndex(x => x !== 'ok'), xf = first < 0 ? '' : X(first, k);
    const msg = show ? ['Green goes in new, dashed goes in old. Cover them and try again.', 'الأخضر داخل جديد، والمتقطع داخل قديم. غطّيهم وجرب تاني.'] : !chk ? [`Find iteration ${k} by hand. Three decimals or more; a fraction like 1/3 is fine.`, `احسب الدورة ${k} بإيدك. اكتب 3 أرقام عشرية أو أكتر، والكسر زي ${B('1/3')} ينفع.`]
      : good ? ['<b>All three are right.</b> Try the next iteration.', '<b>التلاتة صح.</b> جرب الدورة اللي بعدها.']
        : { empty: [`${xf} is still empty.`, `المجهول ${B(xf)} لسه فاضي.`], nan: [`${xf}: write a number, like −0.1667 or 1/3.`, `المجهول ${B(xf)} محتاج رقم، زي ${B('−0.1667')} أو ${B('1/3')}.`], sign: [`${xf}: the size is right but the <b>sign</b> is wrong.`, `المجهول ${B(xf)} رقمه صح بس <b>الإشارة</b> غلط.`], jac: [`${xf}: that is the <b>Jacobi</b> value. A new value was ready and you used the old one.`, `المجهول ${B(xf)} ده ناتج <b>Jacobi</b>. القيمة الجديدة كانت جاهزة وإنت استخدمت القديمة.`], no: [`${xf} is not right. Check the values and the signs you put in.`, `المجهول ${B(xf)} مش مظبوط. راجع القيم والإشارات اللي عوضت بيها.`] }[st[first]];
    return html`<figure className="fig"><div className="fig-stage"><div className="nuv3-w">
      <div className="nuv3-top"><select aria-label="Choose an exam system" value=${p} onChange=${e => { setP(+e.target.value); reset(); }}>${DR.map((l, j) => html`<option key=${j} value=${j}>${l.t}</option>`)}</select></div>
      <${Chips} items=${['iteration 1', 'iteration 2', 'iteration 3']} on=${k - 1} pick=${j => { setK(j + 1); reset(); }} />
      <p className="nuv3-eq">${[0, 1, 2].map(i => html`<span key=${i} style=${{ display: 'block' }}>${T(eq(S, i))}</span>`)}<span style=${{ display: 'block', color: 'var(--graphite)', fontSize: '12.5px' }}>old row, k = ${k - 1}: ${O.map(z => fx(z, 6).replace(/\.?0+$/, '')).join(', ')}</span></p>
      ${show ? html`<div style=${{ minHeight: '118px' }}>${[0, 1, 2].map(i => html`<p key=${i} className="nuv3-eq" style=${{ margin: 0, lineHeight: 1.9 }}>${T(`${X(i)} = ` + dots(rhs(S, i, j => chip(j < i ? N[j] : O[j], j < i, 4))) + ` = <b class="nuv3-nw">${fx(N[i], 6)}</b>`)}</p>`)}</div>`
        : html`<div className="nuv3-in">${[0, 1, 2].map(j => [html`<span key=${'l' + j}>${T(X(j, k) + ' =')}</span>`, html`<input key=${'i' + j} type="text" autoComplete="off" value=${v[j]} aria-label=${`x${j + 1} of iteration ${k}`} className=${!chk || st[j] === 'empty' ? '' : st[j] === 'ok' ? 'nuv3-good' : 'nuv3-wrong'} onChange=${e => { const q = [...v]; q[j] = e.target.value; setV(q); setChk(false); }} />`])}</div>`}</div></div>
      <${Cap} en=${msg[0]} ar=${msg[1]} showAr=${ar} />
      <div className="fig-bar"><button className="fig-btn solid" onClick=${() => { setShow(false); setChk(true); }}>Check</button><button className="fig-btn" onClick=${() => setShow(!show)} aria-pressed=${String(show)}>${show ? 'Hide' : 'Show the work'}</button><button className="fig-btn" onClick=${reset} aria-label="Start again">↻</button></div></figure>`;
  }

  /* ── section 8: the absolute relative approximate error, iteration by iteration ── */
  const ER = [{ t: 'Example 19', ...SA, x0: [1, 0, 1] }, { t: 'Rocket', ...RK }, { t: 'Example 2', ...L2 }].map(S => { const R = run(S, 7, gs); return { ...S, R, E: R.map((r, k) => k ? rel(r, R[k - 1]) : null) }; });
  function Err({ ar }) {
    const [p, setP] = useState(0), [q, setQ] = useState(1), [i, setI] = useState(0), S = ER[p], k = i + 1, tol = TOL[q], E = S.E[k], m = Math.max(...E), jm = E.indexOf(m), at = S.E.findIndex(e => e && Math.max(...e) < tol), stop = m < tol, prev = k > 1 ? Math.max(...S.E[k - 1]) : null, rocket = p === 1;
    const cap = stop ? [`The maximum ${pc(m)} is below ${tol}%, so <b>every</b> unknown passes: stop at k = ${k}.`, `أكبر خطأ ${B(pc(m))} تحت ${B(tol + '%')}، يبقى <b>كل</b> المجاهيل نجحت، ونقف عند ${B('k = ' + k)}.`]
      : rocket ? [`Maximum ${pc(m)}. ` + (k > 3 ? 'The errors stay near 76% and do not fall: a <b>sign of divergence</b>.' : 'Go on and watch if it falls.'), `أكبر خطأ ${B(pc(m))}. ` + (k > 3 ? `الأخطاء واقفة حوالين ${B('76%')} ومش بتنزل: <b>علامة إن الطريقة بتبعد</b>.` : 'كمّل وشوف هينزل ولا لأ.')]
        : prev != null && m > prev ? [`The maximum <b>rose</b> from ${pc(prev)} to ${pc(m)}. The matrix is dominant, so do not panic: go on.`, `أكبر خطأ <b>زاد</b> من ${B(pc(prev))} لـ ${B(pc(m))}. بس الشرط متحقق في المصفوفة، فما تتخضش وكمّل.`]
          : [`The maximum is ${pc(m)}, from ${X(jm)}. One unknown above ${tol}% is enough to go on.`, `أكبر خطأ ${B(pc(m))} من المجهول ${B(X(jm))}. مجهول واحد فوق ${B(tol + '%')} يكفي عشان نكمل.`];
    return html`<figure className="fig"><div className="fig-stage"><div className="nuv3-w">
      <${Chips} items=${ER.map(e => e.t)} on=${p} pick=${j => { setP(j); setI(0); }} />
      <${Chips} items=${TOL.map(v => 'stop below ' + v + '%')} on=${q} pick=${setQ} />
      <div className="nuv3-t" style=${{ gridTemplateColumns: '24px repeat(2, minmax(0,1fr)) minmax(0,1.1fr)' }}>${['', `old (k = ${k - 1})`, `new (k = ${k})`, 'error'].map((h, j) => html`<span key=${'h' + j} className="nuv3-h">${h}</span>`)}
        ${S.b.map((_, j) => [html`<span key=${'x' + j} className="nuv3-h">${T(X(j))}</span>`, html`<span key=${'o' + j}>${big(S.R[k - 1][j], 4)}</span>`, html`<span key=${'n' + j}>${big(S.R[k][j], 4)}</span>`, html`<span key=${'e' + j} className=${j === jm ? 'nuv3-now' : ''}>${T(pc(E[j]))}</span>`])}</div>
      <p className="nuv3-eq" style=${{ margin: '6px 0 0', textAlign: 'center' }}>${T(`${fr(`| ${big(S.R[k][jm], 4)} − ${S.R[k - 1][jm] < 0 ? '(' + big(S.R[k - 1][jm], 4) + ')' : big(S.R[k - 1][jm], 4)} |`, `| ${big(S.R[k][jm], 4)} |`)} × 100 = <b>${pc(m)}</b>`)}</p>
      <div className="nuv3-st" style=${{ gridTemplateColumns: 'repeat(7, minmax(0,1fr))' }}>${S.E.slice(1).map((e, j) => { const w = Math.max(...e); return html`<span key=${j} className=${j <= i && w < tol ? 'nuv3-g' : ''} style=${j === i ? { borderColor: 'var(--ink)' } : j > i ? { opacity: .45 } : {}}><b>k=${j + 1}</b>${j <= i ? fx(w, w < 10 ? 2 : 0) + '%' : '·'}</span>`; })}</div></div></div>
      <${Cap} en=${cap[0]} ar=${cap[1]} showAr=${ar} />
      <${Btns} i=${i} max=${6} set=${setI} /></figure>`;
  }

  /* ── section 9: two unknowns drawn (our picture ‡): x1 moves sideways to its line, x2 moves up or down to its line ── */
  const W2 = { A: [[4, 1], [2, 5]], b: [5, 7] };
  const WK = [{ t: 'Good order', S: W2, vx: [-.25, 1.75], vy: [-.3, 1.7], gx: [0, 1], gy: [0, 1] }, { t: 'Exchanged', S: ord(W2, [1, 0]), vx: [-3, 29], vy: [-112, 14], gx: [0, 10, 20], gy: [0, -50, -100] }].map(w => {
    const pts = [[0, 0]]; for (let k = 0; k < 3; k++) [0, 1].forEach(i => { const q = [...pts[pts.length - 1]]; q[i] = one(w.S, q, i); pts.push(q); }); return { ...w, pts }; });
  function WalkIn({ w, ar, bad }) {
    const n = bad ? 5 : 6, X0 = v => 34 + (v - w.vx[0]) / (w.vx[1] - w.vx[0]) * 268, Y0 = v => 8 + (w.vy[1] - v) / (w.vy[1] - w.vy[0]) * 150, d = bad ? 1 : 4;
    const steps = Array.from({ length: n }, (_, s) => { if (!s) return { en: 'Start at (0, 0). Line E1 gives x<sub>1</sub>, line E2 gives x<sub>2</sub>. They cross at the solution (1, 1).', ar: `نبدأ من ${B('(0, 0)')}. الخط E1 بيدي المجهول الأول و E2 بيدي التاني، وتقاطعهم هو الحل ${B('(1, 1)')}.` };
      const i = (s - 1) % 2, k = Math.ceil(s / 2), v = fx(w.pts[s][i], d);
      return { en: `${X(i, k)} = ${v}: move ${i ? 'up or down' : 'sideways'} until you touch line E${i + 1}.` + (bad && s > 2 ? ' <b>Farther</b> from (1, 1) each time.' : s > 3 ? ' Almost at (1, 1).' : ''), ar: `المجهول ${B(`${X(i, k)} = ${v}`)}: امشي ${i ? 'لفوق أو لتحت' : 'بالعرض'} لحد ما تلمس الخط ${B('E' + (i + 1))}.` + (bad && s > 2 ? ` كل مرة <b>أبعد</b> عن ${B('(1, 1)')}.` : s > 3 ? ` وصلنا تقريبا لـ ${B('(1, 1)')}.` : '') }; });
    const [s, ctl] = useSteps(steps.length, 3400), id = 'nuv3cl' + (bad ? 1 : 0), line = i => { const [a, b] = w.S.A[i], c = w.S.b[i], y = x => (c - a * x) / b; return `M${X0(w.vx[0])} ${Y0(y(w.vx[0]))}L${X0(w.vx[1])} ${Y0(y(w.vx[1]))}`; }, P = w.pts.slice(0, s + 1), last = P[s];
    return html`<div className="fig-stage" style=${{ paddingTop: 0 }}><div className="nuv3-w">
      <p className="nuv3-eq">${T(`<b style="color:var(--nvn)">E1: ${eq(w.S, 0)}</b> &nbsp; <b style="color:var(--nvo)">E2: ${eq(w.S, 1)}</b>`)}</p>
      <svg className="nuv3-svg" viewBox="0 0 310 180" role="img" aria-label=${`Two lines that cross at (1, 1) and the Gauss-Seidel path, now at (${last.map(v => fx(v, d)).join(', ')})`}>
        <defs><clipPath id=${id}><rect x="34" y="8" width="268" height="150" /></clipPath></defs>
        ${w.gx.map(v => html`<g key=${'x' + v}><path d=${`M${X0(v)} 8V158`} stroke="var(--line)" strokeWidth="1" /><text x=${X0(v)} y="175" textAnchor="middle" className="nuv3-mu">${fx(v, 0)}</text></g>`)}${w.gy.map(v => html`<g key=${'y' + v}><path d=${`M34 ${Y0(v)}H302`} stroke="var(--line)" strokeWidth="1" /><text x="30" y=${Y0(v) + 5} textAnchor="end" className="nuv3-mu">${fx(v, 0)}</text></g>`)}
        <g clipPath=${`url(#${id})`}><path d=${line(0)} stroke="var(--nvn)" strokeWidth="2.6" fill="none" /><path d=${line(1)} stroke="var(--nvo)" strokeWidth="2.6" fill="none" />
          <path d=${P.map((q, j) => (j ? 'L' : 'M') + X0(q[0]).toFixed(1) + ' ' + Y0(q[1]).toFixed(1)).join('')} stroke="var(--pen)" strokeWidth="2.6" fill="none" strokeLinejoin="round" /></g>
        <circle cx=${X0(1)} cy=${Y0(1)} r="6" fill="none" stroke="var(--ink)" strokeWidth="2" /><circle cx=${X0(last[0])} cy=${Y0(last[1])} r="4.5" fill="var(--pen)" /></svg></div></div>
      <${Cap} ...${steps[s]} showAr=${ar} /><${Bar} steps=${steps} i=${s} ctl=${ctl} />`;
  }
  function Walk({ ar }) { const [p, setP] = useState(0); return html`<figure className="fig"><div className="fig-stage" style=${{ paddingBottom: 0 }}><div className="nuv3-w"><${Chips} items=${WK.map(w => w.t)} on=${p} pick=${setP} /></div></div><${WalkIn} key=${p} w=${WK[p]} bad=${p === 1} ar=${ar} /></figure>`; }

  /* ── section 10: diagonal dominance, with equations you can reorder; the iteration runs on every order ── */
  const OP = [{ t: 'Book 20: the order that diverges', ...ord(SA, [2, 1, 0]), x0: [1, 0, 1] }, { t: 'Sheet 1 a', ...SA }, { t: 'Sheet 1 b', ...SB }, { t: 'Sheet 1 c: zero on the diagonal', ...SC }, { t: 'Sheet 1 d', ...SD }, { t: 'Book: no order is dominant', ...NO }, { t: 'Book 18: the rocket, start (1, 2, 5)', ...RK }].map(S => ({ ...S, e: solve(S) }));
  const PERM = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
  const dom = S => S.A.map((r, i) => { const d = Math.abs(r[i]), s = r.reduce((q, a, j) => j === i ? q : q + Math.abs(a), 0); return { d, s, ok: d >= s, strict: d > s }; });
  const isDom = D => D.every(z => z.ok) && D.some(z => z.strict);
  // what the iteration really does: 0 cannot start, 1 converges (and at which k the error test 0.1% stops), 2 runs away, 3 does not settle
  const judge = (S, e) => { if (S.A.some((r, i) => !r[i])) return { v: 0 }; let x = S.x0 || [0, 0, 0], stop = 0; for (let k = 1; k <= 3000; k++) { const y = gs(S, x); if (!stop && Math.max(...rel(y, x)) < .1) stop = k; x = y; if (inf(x) > 1e9) return { v: 2 }; if (inf(sub(x, e)) < 1e-9) return { v: 1, stop }; } return { v: 3 }; };
  function Order({ ar }) {
    const [p, setP] = useState(0), [o, setO] = useState([0, 1, 2]), [sel, setSel] = useState(null), [ask, setAsk] = useState(false), P = OP[p], S = ord(P, o), D = dom(S), all = isDom(D), J = judge(S, P.e), R = J.v ? run(S, 10, gs) : null, best = PERM.find(q => isDom(dom(ord(P, q)))), try1 = best || PERM.find(q => judge(ord(P, q), P.e).v === 1), bad = D.map((z, i) => z.ok ? 0 : i + 1).filter(Boolean), sol = B('(' + P.e.map(v => fx(v, Math.abs(v - Math.round(v)) < 1e-9 ? 0 : 3)).join(', ') + ')');
    const tap = i => { setAsk(false); if (sel == null) return setSel(i); if (sel !== i) { const q = [...o]; [q[i], q[sel]] = [q[sel], q[i]]; setO(q); } setSel(null); };
    const out = J.v === 1 ? [`The values reach ${sol}` + (J.stop > 12 ? `, but <b>slowly</b>: ${J.stop} iterations until every change is below 0.1%.` : `: ${J.stop} iterations until every change is below 0.1%.`), `القيم بتوصل لـ ${sol}` + (J.stop > 12 ? ` بس <b>ببطء</b>: ${J.stop} دورة` : ` في ${J.stop} دورات`) + ` لحد ما كل تغيير يبقى تحت ${B('0.1%')}.`] : J.v === 2 ? ['Here the values <b>run away</b>.', 'وهنا القيم <b>بتهرب بعيد</b>.'] : ['Here the values swing and <b>do not settle</b>.', 'وهنا القيم بتروح وتيجي و <b>مش بتثبت</b>.'];
    const cap = sel != null ? ['Now tap the equation to <b>exchange</b> it with.', 'دوس دلوقتي على المعادلة اللي هتبدّلها معاها.']
      : ask && !best && J.v === 1 ? ['I tried all 6 orders: <b>none is dominant</b>. Nothing is promised, but trying this one works. ' + out[0], 'جربنا الـ 6 ترتيبات كلهم: <b>ولا واحد متحقق فيه الشرط</b>. يبقى مفيش ضمان، بس لما جربنا الترتيب ده نفع. ' + out[1]]
        : J.v === 0 ? ['A <b>zero</b> on the diagonal: you cannot divide by it. Exchange equations first.', 'فيه <b>صفر</b> على القطر ومينفعش نقسم عليه. بدّل المعادلات الأول.']
          : all ? [`<b>Dominant</b>: convergence is guaranteed. ${out[0]}`, `الشرط <b>متحقق</b> والتقارب مضمون. ${out[1]}`]
            : [`${bad.length > 1 ? 'Rows ' + bad.join(', ').replace(/, (\d)$/, ' and $1') + ' fail' : 'Row ' + bad[0] + ' fails'}: no promise. ${out[0]}`, `الشرط مكسور في الصف ${B(bad.join(', '))}، فمفيش ضمان. ${out[1]}`];
    return html`<figure className="fig"><div className="fig-stage"><div className="nuv3-w">
      <div className="nuv3-top"><select aria-label="Choose a system" value=${p} onChange=${e => { setP(+e.target.value); setO([0, 1, 2]); setSel(null); setAsk(false); }}>${OP.map((l, j) => html`<option key=${j} value=${j}>${l.t}</option>`)}</select></div>
      <div className="nuv3-rw">${o.map((r, i) => html`<button key=${r} aria-pressed=${String(sel === i)} onClick=${() => tap(i)}>${T(`<span>${eq(S, i, true)}</span>`)}<b className=${D[i].ok ? 'nuv3-ok' : 'nuv3-no'}>${num(D[i].d)} ${D[i].strict ? '>' : D[i].ok ? '=' : T('&lt;')} ${num(D[i].s)} ${D[i].ok ? '✓' : '✗'}</b></button>`)}</div>
      ${R ? html`<div className="nuv3-t" style=${{ gridTemplateColumns: '24px repeat(3, minmax(0,1fr))' }}><span className="nuv3-h">k</span>${[0, 1, 2].map(j => html`<span key=${j} className="nuv3-h">${T(X(j))}</span>`)}${[1, 2, 5, 10].map(k => [html`<span key=${k} className="nuv3-h">${k}</span>`, ...R[k].map((v, j) => html`<span key=${k + '-' + j}>${big(v, 4)}</span>`)])}</div>`
        : html`<p className="nuv3-zero">${T(`${X(S.A.findIndex((r, i) => !r[i]))} = ${fr('…', '0')} &nbsp; no first step`)}</p>`}</div></div>
      <${Cap} en=${cap[0]} ar=${cap[1]} showAr=${ar} />
      <div className="fig-bar"><button className="fig-btn solid" onClick=${() => { setSel(null); setAsk(true); if (try1) setO(try1); }}>Find an order</button><button className="fig-btn" onClick=${() => { setO([0, 1, 2]); setSel(null); setAsk(false); }} aria-label="Start again">↻</button></div></figure>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'nu-3-memory': Memory, 'nu-3-super': Super, 'nu-3-live': Live, 'nu-3-race': Race, 'nu-3-drill': Drill, 'nu-3-error': Err, 'nu-3-walk': Walk, 'nu-3-order': Order });
})();

/* ── part L4 ── */
// Numerical Analysis visuals, Lecture 4 (Newton-Raphson, secant): the Taylor derivation on the graph, the tangent construction beside its table, the sign table, which root a start reaches,
// when the decimals repeat, the ways the method fails, the secant line, the race with bisection, and the gutter (a maximum).
// Every value, tangent, crossing, root and error is computed here from f and its derivative; nothing is typed in.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar, pop } = window.FIGKIT;
  const CSS = `
.nuv4-w{ --nk:var(--fig-k, var(--ink)); --ns:var(--fig-s, var(--ink)); max-width:440px; margin:0 auto; color:var(--ink); }
.nuv4-w.nuv4-wide{ max-width:700px; } .nuv4-tb{ padding:12px 14px 2px; }
.nuv4-2{ display:flex; flex-wrap:wrap; gap:6px 14px; align-items:center; } .nuv4-2 > *{ flex:1 1 240px; min-width:0; }
.nuv4-svg{ display:block; width:100%; height:auto; max-width:360px !important; margin:0 auto; }
.nuv4-svg text{ fill:var(--ink); font:600 15px var(--body); paint-order:stroke; stroke:var(--paper-2); stroke-width:4px; stroke-linejoin:round; }
.nuv4-svg text.nuv4-mu{ fill:var(--graphite); font-weight:500; font-size:14.5px; }
.nuv4-ax{ stroke:var(--graphite); stroke-width:1.4; fill:none; } .nuv4-cv{ stroke:var(--nk); stroke-width:3; fill:none; stroke-linejoin:round; }
.nuv4-tn{ stroke:var(--pen); stroke-width:2.3; fill:none; } .nuv4-old{ stroke:var(--pen); stroke-width:1.5; opacity:.35; fill:none; } .nuv4-dr{ stroke:var(--ink); stroke-width:1.6; stroke-dasharray:4 4; fill:none; }
.nuv4-ok{ stroke:var(--ok); stroke-width:3; fill:none; } .nuv4-band{ fill:var(--ok); opacity:.18; }
.nuv4-top{ display:flex; gap:6px; margin:0 0 8px; }
.nuv4-top select{ flex:1 1 0; min-width:0; min-height:36px; padding:3px 6px; font:600 .9rem/1.2 var(--body); border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); }
.nuv4-top button, .nuv4-ch button{ font:600 .84rem/1.2 var(--body); min-height:36px; padding:3px 8px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.nuv4-ch{ display:flex; gap:5px; margin:0 0 8px; } .nuv4-ch button{ flex:1 1 0; min-width:0; padding:3px 1px; }
.nuv4-top button[aria-pressed="true"], .nuv4-ch button[aria-pressed="true"]{ background:var(--ns); border-color:transparent; color:#fff; }
.nuv4-ch small{ display:block; font-size:.75rem; font-weight:500; }
.nuv4-t{ display:grid; border:1.5px solid var(--line); border-radius:8px; overflow:hidden; font-variant-numeric:tabular-nums; background:var(--paper); }
.nuv4-t > span{ padding:2px 3px; font-size:.85rem; line-height:1.3; text-align:center; border-top:1px solid var(--line); min-height:22px; min-width:0; }
.nuv4-t > span.nuv4-h{ border-top:0; font-weight:700; background:color-mix(in srgb, var(--nk) 14%, var(--paper)); }
.nuv4-t > span.nuv4-on{ font-weight:700; background:color-mix(in srgb, var(--pen) 13%, var(--paper)); } .nuv4-t > span.nuv4-good{ font-weight:700; background:color-mix(in srgb, var(--ok) 18%, var(--paper)); }
.nuv4-fm{ margin:7px 0 0; text-align:center; font-size:.9rem; line-height:1.45; min-height:2.9em; font-variant-numeric:tabular-nums; } .nuv4-fm b{ color:var(--nk); }
.nuv4-rg{ display:grid; grid-template-columns:1fr auto; gap:0 10px; align-items:center; margin:6px 0 0; font-size:.88rem; line-height:1.3; } .nuv4-rg b{ font-variant-numeric:tabular-nums; }
.nuv4-rg input{ grid-column:1 / -1; width:100%; margin:0; min-height:28px; accent-color:var(--ns); }
`;
  if (!document.getElementById('nuv4-css')) { const s = document.createElement('style'); s.id = 'nuv4-css'; s.textContent = CSS; document.head.appendChild(s); }
  const T = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;

  /* numbers: short ones as they are, the rest with d decimals; a real minus sign */
  const num = (v, d = 6) => { if (!isFinite(v)) return '–'; const s = v.toFixed(d), short = String(+v.toFixed(4)); return (Math.abs(v - +short) < 1e-12 ? short : +s === 0 ? s.replace('-', '') : s).replace(/^-0$/, '0').replace('-', '−'); };
  const par = v => v < 0 ? `(${num(v)})` : num(v), sub = n => String(n).replace(/\d/g, c => '₀₁₂₃₄₅₆₇₈₉'[c]), si = n => `<sub>${n}</sub>`, L = s => `<bdi dir="ltr">${s}</bdi>`;
  const small = e => { if (e < 5e-13) return '0'; if (e >= 1e-4) return num(e, 5); const k = Math.floor(Math.log10(e)), m = (e / 10 ** k).toFixed(1); return m === '10.0' ? `10${sup(k + 1)}` : `${m}·10${sup(k)}`; };
  const sup = k => String(k).replace(/./g, c => ({ '-': '⁻' })[c] || '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]);

  /* the methods, each written once */
  const newton = (q, x0, N) => { const r = []; let x = x0; for (let n = 0; n <= N; n++) { const f = q.f(x), d = q.d(x); r.push({ x, f, d }); if (d === 0) break; x -= f / d; } return r; };
  const secant = (f, a, b, N) => { const r = [a, b]; for (let k = 1; k <= N; k++) { const p = r[k - 1], x = r[k], D = f(x) - f(p); if (D === 0) break; r.push(x - f(x) * (x - p) / D); } return r; };
  const bisect = (f, a, b, N) => { const r = []; for (let k = 0; k < N; k++) { const m = (a + b) / 2; r.push(m); if (f(a) * f(m) <= 0) b = m; else a = m; } return r; };
  const rootOf = (q, x0) => newton(q, x0, 60).slice(-1)[0].x;

  /* the equations: name, where it was asked, f, its derivative, the start the course uses, how many iterations are shown */
  const E3 = Math.exp, EQ = {
    q3: { n: '3x² + 3x − 5', s: 'Exams 20/21, 21/22', f: x => 3 * x * x + 3 * x - 5, d: x => 6 * x + 3, x0: .5, N: 4, iv: [0, 1] },
    c2: { n: '2x³ + x² − 1', s: 'Sheet 2, Exam 23/24', f: x => 2 * x ** 3 + x * x - 1, d: x => 6 * x * x + 2 * x, x0: .5, N: 4, iv: [0, 1] },
    c3: { n: 'x³ − 3x² − 4', s: 'Exams 21/22, 22/23', f: x => x ** 3 - 3 * x * x - 4, d: x => 3 * x * x - 6 * x, x0: 2.5, N: 3, iv: [1, 4] },
    s2: { n: 'x² − 2', s: 'Exam 22/23', f: x => x * x - 2, d: x => 2 * x, x0: 1, N: 3, iv: [1, 2] },
    s3: { n: 'x² − 3', s: 'Exam 20/21', f: x => x * x - 3, d: x => 2 * x, x0: 1, N: 3, iv: [1, 2] },
    q8: { n: 'x² − 8x + 11', s: 'Exam 25/26', f: x => x * x - 8 * x + 11, d: x => 2 * x - 8, x0: 6, N: 3, iv: [6, 7] },
    sh2: { n: 'x³ − 2x² + x − 3', s: 'Sheet 2', f: x => x ** 3 - 2 * x * x + x - 3, d: x => 3 * x * x - 4 * x + 1, x0: 2.5, N: 4, iv: [2, 3] },
    e4: { n: 'x + eˣ', s: 'Sheet 2', f: x => x + E3(x), d: x => 1 + E3(x), x0: -.5, N: 3, iv: [-1, 0] },
    e5: { n: 'e⁻ˣ − x', s: 'Sheet 2', f: x => E3(-x) - x, d: x => -E3(-x) - 1, x0: .5, N: 3, iv: [0, 1] },
    sl: { n: '0.4 − cos x', s: 'shape of the slide figure', f: x => .4 - Math.cos(x), d: x => Math.sin(x), x0: .5, N: 3, iv: [0, 2] }
  };

  /* a graph window */
  const win = ([x0, x1], [y0, y1], [l, t, w, h]) => { const X = x => l + (x - x0) / (x1 - x0) * w, Y = y => Math.max(-3000, Math.min(3000, t + h - (y - y0) / (y1 - y0) * h));
    const path = (f, a = x0, b = x1) => { let d = ''; for (let k = 0; k <= 140; k++) { const x = a + (b - a) * k / 140; d += (k ? 'L' : 'M') + X(x).toFixed(2) + ' ' + Y(f(x)).toFixed(2); } return d; };
    const seg = (a, b) => `M${X(a[0]).toFixed(2)} ${Y(a[1]).toFixed(2)}L${X(b[0]).toFixed(2)} ${Y(b[1]).toFixed(2)}`;
    return { X, Y, path, seg, box: [l, t, w, h], x0, x1, y0, y1 }; };
  const fitWin = (xs, ys, box, px = .16, py = .2) => { const a = Math.min(...xs), b = Math.max(...xs), c = Math.min(0, ...ys), e = Math.max(0, ...ys), w = Math.max(b - a, 1e-7), h = Math.max(e - c, 1e-14); return win([a - px * w, b + px * w], [c - py * h, e + py * h], box); };
  const Clip = ({ g, children }) => html`<svg x=${g.box[0]} y=${g.box[1]} width=${g.box[2]} height=${g.box[3]} viewBox=${g.box.join(' ')} overflow="hidden">${children}</svg>`;
  const AxisX = ({ g }) => html`<g><path d=${`M${g.box[0]} ${g.Y(0)}h${g.box[2] + 6}m-7 -4l7 4l-7 4`} className="nuv4-ax" /></g>`;
  const Dot = ({ g, x, y, c = 'var(--nk)', r = 5 }) => html`<circle cx=${g.X(x)} cy=${g.Y(y)} r=${r} fill=${c} stroke="var(--paper)" strokeWidth="1.8" />`;
  // a name beside the x axis: under it when the curve is above, over it when the curve is below
  const Lab = ({ g, x, up, c, children }) => html`<text x=${Math.max(12, Math.min(288, g.X(x)))} y=${g.Y(0) + (up ? -9 : 19)} textAnchor="middle" style=${c ? { fill: c } : {}}>${children}</text>`;
  const line = (r, g) => { const y = x => r.f + r.d * (x - r.x); return g.seg([g.x0, y(g.x0)], [g.x1, y(g.x1)]); };
  const svg = (h, label, body) => html`<svg className="nuv4-svg" viewBox=${`0 0 300 ${h}`} role="img" aria-label=${label}>${body}</svg>`;
  const Pick = ({ keys, on, pick, children, label }) => html`<div className="nuv4-top"><select value=${on} aria-label=${label || 'Choose the equation'} onChange=${e => pick(e.target.value)}>${keys.map(k => html`<option key=${k} value=${k}>${EQ[k].n} (${EQ[k].s})</option>`)}</select>${children}</div>`;
  const Chips = ({ items, on, pick }) => html`<div className="nuv4-ch">${items.map((s, j) => html`<button key=${j} aria-pressed=${String(on === j)} onClick=${() => pick(j)}>${T(s)}</button>`)}</div>`;
  const Slide = ({ label, val, min, max, step, v, set }) => html`<label className="nuv4-rg"><span>${T(label)}</span><b>${val}</b><input type="range" min=${min} max=${max} step=${step} value=${v} onInput=${e => set(+e.target.value)} onChange=${() => {}} aria-label=${label.replace(/<[^>]+>/g, '')} /></label>`;
  // rows: [cells], a row may carry .c = class and .off = still hidden
  const Table = ({ cols, head, rows }) => html`<div className="nuv4-t" style=${{ gridTemplateColumns: cols }}>${head.map((c, j) => html`<span key=${'h' + j} className="nuv4-h">${T(c)}</span>`)}${rows.map((r, i) => r.v.map((c, j) => html`<span key=${i + '-' + j} className=${(r.c || '') + ' ' + pop(!r.off)}>${T(String(c))}</span>`))}</div>`;

  /* ── section 3: the tangent construction beside its table ── */
  function TangentIn({ q, ar, zoom }) {
    const N = q.N, r = newton(q, q.x0, N), last = r[N], steps = [{ en: `<b>Start:</b> x${si(0)} = ${num(q.x0)}.${q === EQ.sl ? ' (Radians. Our curve, drawn like the slide.)' : ''}`, ar: `<b>البداية:</b> ${L('x' + si(0) + ' = ' + num(q.x0))}.${q === EQ.sl ? ' (بالـ radian، والمنحنى من عندنا على شكل رسمة السلايد.)' : ''}`, n: 0, k: 0, f: `f(x) = ${q.n}` }];
    for (let n = 0; n < N; n++) { const a = r[n], b = r[n + 1];
      steps.push({ n, k: 1, en: `Go to the curve at x${si(n)} and draw the <b>tangent</b>. Its slope is f′(x${si(n)}).`, ar: `روح للمنحنى عند ${L('x' + si(n))} وارسم <b>المماس</b>. ميله هو المشتقة هناك.`, f: `f(x${si(n)}) = ${num(a.f)}<br>f′(x${si(n)}) = ${num(a.d)}` });
      steps.push({ n, k: 2, en: `The tangent cuts the x axis at <b>x${si(n + 1)}</b>.${n === N - 1 ? (q.N === 3 && q === EQ.c3 ? ' The question wants three iterations: stop.' : ' The root is about ' + num(rootOf(q, q.x0)) + '.') : ''}`, ar: `المماس قطع محور x عند <b>${L('x' + si(n + 1))}</b>.${n === N - 1 ? (q === EQ.c3 ? ' السؤال عايز تلات خطوات بس: نقف.' : ' الجذر حوالي ' + L(num(rootOf(q, q.x0))) + '.') : ''}`, f: `x${si(n + 1)} = ${num(a.x)} − ${par(a.f)} / ${par(a.d)}<br>= <b>${num(b.x)}</b>` }); }
    const [i, ctl] = useSteps(steps.length, 3600), s = steps[i], a = r[s.n], b = r[Math.min(N, s.n + 1)], box = [8, 6, 280, 128];
    const g = zoom ? fitWin([a.x, b.x], [a.f, 0], box, .45, .28) : fitWin(r.map(p => p.x), r.map(p => p.f), box);
    const up = a.f < 0, near = Math.abs(g.X(a.x) - g.X(b.x)) < 30, shown = s.k === 2 ? s.n + 1 : s.n;
    return html`<div className="fig-stage"><div className="nuv4-w nuv4-wide" dir="ltr"><div className="nuv4-2">
        ${svg(140, `Newton's method on y = ${q.n}: step ${i} of ${steps.length - 1}`, html`
          <${Clip} g=${g}><path d=${g.path(q.f)} className="nuv4-cv" />${!zoom && r.slice(0, s.n).map((p, j) => html`<path key=${j} d=${line(p, g)} className="nuv4-old" />`)}${s.k > 0 && html`<path d=${line(a, g)} className="nuv4-tn" />`}</${Clip}>
          <${AxisX} g=${g} />${s.k > 0 && html`<path d=${g.seg([a.x, 0], [a.x, a.f])} className="nuv4-dr" /><${Dot} g=${g} x=${a.x} y=${a.f} />`}
          <${Dot} g=${g} x=${a.x} y=${0} r=${4} c="var(--ink)" /><${Lab} g=${g} x=${a.x} up=${up}>x${sub(s.n)}</${Lab}>
          ${s.k === 2 && html`<${Dot} g=${g} x=${b.x} y=${0} c="var(--pen)" /><${Lab} g=${g} x=${b.x} up=${near ? !up : up} c="var(--pen)">x${sub(s.n + 1)}</${Lab}>`}`)}
        <div><${Table} cols=".45fr 1.15fr 1.15fr 1.1fr" head=${['n', 'x' + si('n'), 'f(x' + si('n') + ')', 'f′(x' + si('n') + ')']} rows=${r.map((p, n) => ({ off: n > shown, c: n === shown ? 'nuv4-on' : '', v: [n, num(p.x), n < s.n || (n === s.n && s.k > 0) ? num(p.f) : '', n < s.n || (n === s.n && s.k > 0) ? num(p.d) : ''] }))} />
        <p className="nuv4-fm">${T(s.f)}</p></div></div></div></div>
      <${Cap} ...${s} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} />`;
  }
  const TK = ['q3', 'c2', 'c3', 'q8', 's2', 's3', 'sh2', 'e4', 'e5', 'sl'];
  function Tangent({ ar }) { const [k, setK] = useState('q3'), [z, setZ] = useState(false);
    return html`<figure className="fig"><div className="nuv4-w nuv4-tb" dir="ltr"><${Pick} keys=${TK} on=${k} pick=${setK}><button aria-pressed=${String(z)} onClick=${() => setZ(!z)}>Zoom in</button></${Pick}></div><${TangentIn} key=${k} q=${EQ[k]} zoom=${z} ar=${ar} /></figure>`; }

  /* ── section 2: the Taylor derivation, on the curve of the slide's shape ── */
  function Taylor({ ar }) {
    const q = EQ.sl, a = newton(q, q.x0, 1)[0], p1 = a.x - a.f / a.d, p = rootOf(q, q.x0), Lp = a.f + a.d * (p - a.x);
    const steps = [
      { en: 'We stand at p₀. The root p is what we want, and we do not know it.', ar: 'إحنا واقفين عند النقطة p₀. والجذر p هو اللي عايزينه ومش عارفينه.', f: "<span class=\"mw\"><math><mrow><msub><mi>p</mi><mn>0</mn></msub><mo>∈</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">[</mo><mi>a</mi><mo separator=\"true\">,</mo><mi>b</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">]</mo></mrow><mo separator=\"true\">,</mo><mtext> </mtext><msup><mi>f</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-lrg-pad\">′</mo></msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msub><mi>p</mi><mn>0</mn></msub><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>≠</mo><mn>0</mn><mo separator=\"true\">,</mo><mtext> </mtext><mi>|</mi><mi>p</mi></mrow></math> <math><mrow><mrow></mrow><mo>−</mo><msub><mi>p</mi><mn>0</mn></msub><mi>|</mi><mtext> small</mtext></mrow></math></span>" },
      { en: '<b>Step 1.</b> Taylor about p₀, at x = p: the tangent line, plus the remainder.', ar: '<b>الخطوة 1.</b> نكتب Taylor حوالين p₀ عند الجذر: خط المماس، وعليه الباقي.', f: "<math><mrow><mi>f</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>p</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mi>f</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msub><mi>p</mi><mn>0</mn></msub><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>+</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>p</mi><mo>−</mo><msub><mi>p</mi><mn>0</mn></msub><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><msup><mi>f</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-lrg-pad\">′</mo></msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msub><mi>p</mi><mn>0</mn></msub><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>" + '<br>' + "<math><mrow><mo form=\"prefix\" stretchy=\"false\">+</mo><mfrac><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>p</mi><mo>−</mo><msub><mi>p</mi><mn>0</mn></msub><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mn>2</mn></msup><mn>2</mn></mfrac><msup><mi>f</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-lrg-pad\">″</mo></msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>ξ</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>" },
      { en: '<b>Step 2.</b> p is the root, so f(p) = 0. The green gap is the remainder.', ar: '<b>الخطوة 2.</b> الجذر بيصفر الدالة. والفرق الأخضر هو الباقي.', f: "<math><mrow><mn>0</mn><mo>=</mo><mi>f</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msub><mi>p</mi><mn>0</mn></msub><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>+</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>p</mi><mo>−</mo><msub><mi>p</mi><mn>0</mn></msub><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><msup><mi>f</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-lrg-pad\">′</mo></msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msub><mi>p</mi><mn>0</mn></msub><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>" + '<br>' + "<math><mrow><mo form=\"prefix\" stretchy=\"false\">+</mo><mfrac><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>p</mi><mo>−</mo><msub><mi>p</mi><mn>0</mn></msub><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mn>2</mn></msup><mn>2</mn></mfrac><msup><mi>f</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-lrg-pad\">″</mo></msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>ξ</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>" },
      { en: '<b>Step 3.</b> p − p₀ is small, so its square is much smaller: drop the gap.', ar: '<b>الخطوة 3.</b> الفرق صغير ومربعه أصغر بكتير: نشيل الباقي.', f: "<math><mrow><mn>0</mn><mo>≈</mo><mi>f</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msub><mi>p</mi><mn>0</mn></msub><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>+</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>p</mi><mo>−</mo><msub><mi>p</mi><mn>0</mn></msub><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><msup><mi>f</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-lrg-pad\">′</mo></msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msub><mi>p</mi><mn>0</mn></msub><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>" },
      { en: '<b>Step 4.</b> Solve for p. The answer is not p itself but p₁, where the <b>tangent</b> is zero.', ar: '<b>الخطوة 4.</b> نجيب p لوحدها. الناتج مش الجذر نفسه، ده p₁ مكان ما <b>المماس</b> بيبقى صفر.', f: "<math><mrow><mi>p</mi><mo>≈</mo><msub><mi>p</mi><mn>0</mn></msub><mo>−</mo><mfrac><mrow><mi>f</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msub><mi>p</mi><mn>0</mn></msub><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow><mrow><msup><mi>f</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-lrg-pad\">′</mo></msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msub><mi>p</mi><mn>0</mn></msub><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></mfrac><mo>≡</mo><msub><mi>p</mi><mn>1</mn></msub></mrow></math>" }];
    const [i, ctl] = useSteps(steps.length, 5200), g = fitWin([a.x, p1], [a.f, q.f(p1)], [8, 6, 280, 148]);
    return html`<figure className="fig"><div className="fig-stage"><div className="nuv4-w" dir="ltr">
        ${svg(160, 'A curve, its tangent at p0, the root p and the point p1 where the tangent meets the x axis', html`
          <${Clip} g=${g}><path d=${g.path(q.f)} className="nuv4-cv" /><path d=${line(a, g)} className=${'nuv4-tn ' + pop(i >= 1)} /></${Clip}><${AxisX} g=${g} />
          <path d=${g.seg([a.x, 0], [a.x, a.f])} className="nuv4-dr" /><${Dot} g=${g} x=${a.x} y=${a.f} /><${Lab} g=${g} x=${a.x} up=${true}>p₀</${Lab}>
          <g className=${pop(i === 2)}><path d=${g.seg([p, 0], [p, Lp])} className="nuv4-ok" /><text x=${g.X(p) - 4} y=${g.Y(Lp) + 26} textAnchor="start" style=${{ fill: 'var(--ok)' }}>remainder</text></g>
          <${Dot} g=${g} x=${p} y=${0} c="var(--ok)" /><${Lab} g=${g} x=${p} up=${true} c="var(--ok)">p</${Lab}>
          <g className=${pop(i === 4)}><${Dot} g=${g} x=${p1} y=${0} c="var(--pen)" /><${Lab} g=${g} x=${p1} c="var(--pen)">p₁</${Lab}></g>`)}
        <p className="nuv4-fm" style=${{ minHeight: '4em' }}>${T(steps[i].f)}</p></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 4: the sign table and the middle of the interval ── */
  const SX = { q3: [0, 1, 2], c2: [-1, 0, 1], sh2: [0, 1, 2, 3], e4: [-2, -1, 0, 1], e5: [-1, 0, 1, 2], s2: [0, 1, 2], s3: [0, 1, 2] };
  function StartIn({ q, xs, ar }) {
    const ys = xs.map(q.f), j = ys.findIndex((y, m) => m && y * ys[m - 1] < 0), a = xs[j - 1], b = xs[j], x0 = (a + b) / 2, n4 = v => num(v, 4);
    const steps = [
      { en: 'No interval in the question? Put whole numbers in f.', ar: 'السؤال مش مدي فترة؟ عوض بأرقام صحيحة في الدالة.', f: `f(x) = ${q.n}` },
      { en: `Look for two neighbours with <b>opposite signs</b>: here ${num(a)} and ${num(b)}. The curve crosses zero between them.`, ar: `دور على رقمين جنب بعض <b>إشارتهم مختلفة</b>: هنا ${L(num(a))} و ${L(num(b))}. المنحنى بيعدي على الصفر بينهم.`, f: `f(${num(a)}) = ${n4(ys[j - 1])}, &nbsp; f(${num(b)}) = ${n4(ys[j])}` },
      { en: 'Start in the <b>middle</b> of that interval.', ar: 'ابدأ من <b>نص</b> الفترة دي.', f: `x${si(0)} = (${num(a)} + ${num(b)}) / 2 = <b>${num(x0)}</b>` }];
    const [i, ctl] = useSteps(3, 4200), g = fitWin(xs, ys, [8, 6, 280, 132], .08, .16);
    return html`<div className="fig-stage"><div className="nuv4-w" dir="ltr">
        ${svg(142, `The curve y = ${q.n} with its points at ${xs.map(v => num(v)).join(', ')}`, html`
          <rect x=${g.X(a)} y="6" width=${g.X(b) - g.X(a)} height="132" className=${'nuv4-band ' + pop(i >= 1)} />
          <${Clip} g=${g}><path d=${g.path(q.f)} className="nuv4-cv" /></${Clip}><${AxisX} g=${g} />
          ${xs.map((x, m) => html`<g key=${m}><path d=${g.seg([x, 0], [x, ys[m]])} className="nuv4-dr" /><${Dot} g=${g} x=${x} y=${ys[m]} c=${i >= 1 && (m === j || m === j - 1) ? 'var(--ok)' : 'var(--nk)'} /></g>`)}
          <g className=${pop(i === 2)}><${Dot} g=${g} x=${x0} y=${0} c="var(--pen)" /><${Lab} g=${g} x=${x0} up=${true} c="var(--pen)">x₀</${Lab}></g>`)}
        <${Table} cols=${`.8fr repeat(${xs.length}, 1fr)`} head=${['x', ...xs.map(v => num(v))]} rows=${[{ v: ['f(x)', ...ys.map(n4)] }, { off: i < 1, v: ['sign', ...ys.map((y, m) => m === j || m === j - 1 ? `<b style="color:var(--ok)">${y < 0 ? '−' : '+'}</b>` : y < 0 ? '−' : '+')] }]} />
        <p className="nuv4-fm" style=${{ minHeight: '1.5em' }}>${T(steps[i].f)}</p></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} />`;
  }
  function Start({ ar }) { const [k, setK] = useState('q3'); return html`<figure className="fig"><div className="nuv4-w nuv4-tb" dir="ltr"><${Pick} keys=${Object.keys(SX)} on=${k} pick=${setK} /></div><${StartIn} key=${k} q=${EQ[k]} xs=${SX[k]} ar=${ar} /></figure>`; }

  /* ── section 4: a different start, a different root ── */
  const BS = [{ q: EQ.q8, r: [0, 8], v: 6, bad: 4 }, { q: EQ.q3, r: [-3, 2], v: .5, bad: -.5 }];
  function Basin({ ar }) {
    const [k, setK] = useState(0), [v, setV] = useState(6), { q, r: rg, bad } = BS[k], r = newton(q, v, 4), dead = r.length < 5, end = dead ? null : rootOf(q, v), ye = [q.f(rg[0]), q.f(rg[1]), q.f(bad)], g = win([rg[0] - .2, rg[1] + .2], [Math.min(...ye) * 1.25, Math.max(...ye) * 1.08], [8, 6, 280, 142]);
    const roots = [rootOf(q, rg[0]), rootOf(q, rg[1])], right = v > bad, x1 = r[1] && r[1].x;
    return html`<figure className="fig"><div className="fig-stage"><div className="nuv4-w" dir="ltr">
      <${Chips} items=${BS.map(b => b.q.n)} on=${k} pick=${j => { setK(j); setV(BS[j].v); }} />
      ${svg(154, `The curve y = ${q.n}, the start ${num(v)} and its first tangent`, html`
        <${Clip} g=${g}><path d=${g.path(q.f)} className="nuv4-cv" /><path d=${line(r[0], g)} className="nuv4-tn" /></${Clip}><${AxisX} g=${g} />
        <path d=${`M${g.X(bad)} 10V148`} className="nuv4-dr" style=${{ opacity: .5 }} />
        ${roots.map((p, j) => html`<g key=${j}><${Dot} g=${g} x=${p} y=${0} r=${6} c="var(--ok)" /></g>`)}
        <path d=${g.seg([v, 0], [v, r[0].f])} className="nuv4-dr" /><${Dot} g=${g} x=${v} y=${r[0].f} /><${Lab} g=${g} x=${v} up=${r[0].f < 0}>x₀</${Lab}>`)}
      <${Table} cols="repeat(5, 1fr)" head=${[0, 1, 2, 3, 4].map(n => 'x' + si(n))} rows=${[{ v: [0, 1, 2, 3, 4].map(n => r[n] ? num(r[n].x, 4) : '–') }]} />
      <${Slide} label=${`start x${si(0)}`} val=${num(v)} min=${rg[0]} max=${rg[1]} step=${.25} v=${v} set=${setV} /></div></div>
      <${Cap} en=${dead ? `x₀ = ${num(v)}: the tangent is <b>horizontal</b>, f′ = 0. There is no x₁.` : `From ${num(v)} the method goes to the <b>${right ? 'right' : 'left'}</b> root, <b>${num(end, 4)}</b>.${Math.abs(x1 - v) > rg[1] - rg[0] ? ' The first jump was huge.' : ''}`}
        ar=${dead ? `البداية ${L(num(v))}: المماس <b>أفقي</b> والمشتقة صفر، فمفيش x₁.` : `من ${L(num(v))} الطريقة بتروح للجذر <b>${right ? 'اليمين' : 'الشمال'}</b>، <b>${L(num(end, 4))}</b>.${Math.abs(x1 - v) > rg[1] - rg[0] ? ' وأول نطة كانت كبيرة جدا.' : ''}`} showAr=${ar} /></figure>`;
  }

  /* ── section 5: write to k decimals and wait for a repeat ── */
  function Stop({ ar }) {
    const [key, setKey] = useState('c2'), [k, setK] = useState(3), q = EQ[key], r = newton(q, q.x0, 6), w = r.map(p => p.x.toFixed(k).replace('-', '−')), s = w.findIndex((v, n) => n > 0 && v === w[n - 1]), p = rootOf(q, q.x0);
    return html`<figure className="fig"><div className="fig-stage"><div className="nuv4-w" dir="ltr">
      <${Pick} keys=${['c2', 'q3', 'sh2', 'e4', 'e5']} on=${key} pick=${setKey} />
      <${Table} cols=".35fr 1.45fr 1.25fr 1fr" head=${['n', 'x' + si('n'), `${k} decimals`, '|error|']} rows=${r.slice(0, 6).map((v, n) => ({ off: n > s, c: n === s || n === s - 1 ? 'nuv4-good' : '', v: [n, num(v.x, 9), w[n], small(Math.abs(v.x - p))] }))} />
      <${Slide} label="decimals the question wants" val=${k} min=${2} max=${7} step=${1} v=${k} set=${setK} /></div></div>
      <${Cap} en=${`x${sub(s - 1)} and x${sub(s)} agree in ${k} decimals: <b>stop</b> and write <b>${w[s]}</b>. Look at the error: its correct digits about double each step ‡.`}
        ar=${`القيمتين ${L('x' + sub(s - 1))} و ${L('x' + sub(s))} زي بعض في ${k} أرقام عشرية: <b>اقف</b> واكتب <b>${L(w[s])}</b>. وبص على الخطأ: الأرقام الصح بتتضاعف تقريبا كل خطوة ‡.`} showAr=${ar} /></figure>`;
  }

  /* ── section 12: the ways it fails ── */
  const CY = { n: 'x³ − 2x + 2', f: x => x ** 3 - 2 * x + 2, d: x => 3 * x * x - 2 };
  const FL = [
    { c: 'f′ = 0', q: EQ.s2, x0: 0, N: 1, xs: [-2, 2], en: 'The tangent is <b>horizontal</b>: it never meets the x axis. Dividing by 0 is impossible, the method stops.', ar: 'المماس <b>أفقي</b> ومش هيقابل محور x أبدا. القسمة على صفر مستحيلة والطريقة بتقف.' },
    { c: 'f′ small', q: EQ.s2, x0: .1, N: 6, end: ['It came back this time, after wasting many steps.', 'رجعت المرة دي، بس بعد ما ضيعت خطوات كتير.'], one: ['The tangent is almost flat, so the step is <b>huge</b>.', 'المماس شبه أفقي، فالخطوة <b>كبيرة جدا</b>.'] },
    { c: 'a cycle', q: CY, x0: 0, N: 4, xs: [-1.95, 1.6], end: ['0, 1, 0, 1, ... It <b>never</b> ends.', 'القيم بتلف: صفر وواحد وصفر وواحد، و <b>مش بتخلص</b>.'] },
    { c: 'better x₀', q: CY, x0: -2, N: 3, xs: [-2.1, -1.65], end: ['Same equation, a start near the root: it settles.', 'نفس المعادلة وبداية قريبة من الجذر: القيم بتثبت.'] }];
  function FailIn({ c, ar }) {
    const r = newton(c.q, c.x0, c.N), dead = r.length === 1, steps = [{ en: `<b>Start:</b> x${si(0)} = ${num(c.x0)}.`, ar: `<b>البداية:</b> ${L('x' + si(0) + ' = ' + num(c.x0))}.`, f: `f(x) = ${c.q.n}` }];
    for (let n = 0; n < c.N; n++) { const a = r[n], b = r[n + 1], e = n === c.N - 1 ? c.end : n === 0 ? c.one : null; steps.push(dead ? { en: c.en, ar: c.ar, f: `x${si(1)} = ${num(a.x)} − ${par(a.f)} / <b>0</b>` } : { en: (e ? e[0] : `The tangent at x${si(n)} sends us to x${si(n + 1)}.`), ar: (e ? e[1] : `المماس عند ${L('x' + si(n))} بعتنا لـ ${L('x' + si(n + 1))}.`), f: `x${si(n + 1)} = ${num(a.x, 4)} − ${a.f < 0 ? `(${num(a.f, 4)})` : num(a.f, 4)} / ${a.d < 0 ? `(${num(a.d, 4)})` : num(a.d, 4)}<br>= <b>${num(b.x, 4)}</b>` }); }
    const [i, ctl] = useSteps(steps.length, 3600), xs = c.xs || r.map(p => p.x), pts = c.xs ? xs.concat(r.map(p => p.x)) : xs, g = fitWin(pts, pts.map(c.q.f), [8, 6, 280, 148], .06, .16), a = r[Math.max(0, i - 1)], b = r[i];
    return html`<div className="fig-stage"><div className="nuv4-w" dir="ltr">
        ${svg(160, `Newton's method on y = ${c.q.n} from ${num(c.x0)}, step ${i}`, html`
          <${Clip} g=${g}><path d=${g.path(c.q.f)} className="nuv4-cv" />${r.slice(0, Math.max(0, i - 1)).map((p, j) => html`<path key=${j} d=${line(p, g)} className="nuv4-old" />`)}${i > 0 && html`<path d=${line(a, g)} className="nuv4-tn" />`}</${Clip}><${AxisX} g=${g} />
          <path d=${g.seg([a.x, 0], [a.x, a.f])} className="nuv4-dr" /><${Dot} g=${g} x=${a.x} y=${a.f} /><${Lab} g=${g} x=${a.x} up=${a.f < 0}>x${sub(Math.max(0, i - 1))}</${Lab}>
          ${i > 0 && b && html`<${Dot} g=${g} x=${b.x} y=${0} c="var(--pen)" /><${Lab} g=${g} x=${b.x} up=${Math.abs(g.X(a.x) - g.X(b.x)) < 30 ? a.f >= 0 : a.f < 0} c="var(--pen)">x${sub(i)}</${Lab}>`}`)}
        <${Table} cols=${`repeat(${c.N + 1}, 1fr)`} head=${Array.from({ length: c.N + 1 }, (_, n) => 'x' + si(n))} rows=${[{ v: Array.from({ length: c.N + 1 }, (_, n) => n > i ? '&nbsp;' : r[n] ? num(r[n].x, c.N > 4 ? 2 : 4) : '✗') }]} />
        <p className="nuv4-fm">${T(steps[i].f)}</p></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} />`;
  }
  function Fail({ ar }) { const [k, setK] = useState(0); return html`<figure className="fig"><div className="nuv4-w nuv4-tb" dir="ltr"><${Chips} items=${FL.map(c => c.c)} on=${k} pick=${setK} /></div><${FailIn} key=${k} c=${FL[k]} ar=${ar} /></figure>`; }

  /* ── section 13: the secant line through the last two points ── */
  const SC = [{ c: 'floating ball<small>course book</small>', n: 'x³ − 0.165x² + 3.993·10⁻⁴', f: x => x ** 3 - .165 * x * x + 3.993e-4, a: .02, b: .05 }, { c: 'x² − 3<small>ours</small>', n: 'x² − 3', f: EQ.s3.f, a: 1, b: 2 }, { c: 'x³ − 3x² − 4<small>ours</small>', n: EQ.c3.n, f: EQ.c3.f, a: 3, b: 4 }];
  const sci = v => { if (v === 0 || Math.abs(v) >= .001) return num(v, 4); const k = Math.floor(Math.log10(Math.abs(v))); return `${(v / 10 ** k).toFixed(3).replace('-', '−')}·10${sup(k)}`; }, ps = v => v < 0 || Math.abs(v) < .001 ? `(${sci(v)})` : sci(v);
  function SecantIn({ q, ar }) {
    const N = 3, r = secant(q.f, q.a, q.b, N), ea = k => Math.abs((r[k + 1] - r[k]) / r[k + 1]) * 100, m = v => num(v, 5);
    const steps = [{ i: 1, k: 0, en: '<b>Two</b> guesses, no derivative.', ar: 'محتاجين <b>تخمينين</b>، ومن غير مشتقة.', f: `f(x) = ${q.n}` }];
    for (let k = 1; k <= N; k++) {
      steps.push({ i: k, k: 1, en: `Draw the straight line through the <b>last two</b> points, x${si(k - 1)} and x${si(k)}.`, ar: `ارسم خط مستقيم بين <b>آخر نقطتين</b>، ${L('x' + si(k - 1))} و ${L('x' + si(k))}.`, f: `f(x${si(k - 1)}) = ${sci(q.f(r[k - 1]))}<br>f(x${si(k)}) = ${sci(q.f(r[k]))}` });
      steps.push({ i: k, k: 2, en: `The line cuts the x axis at <b>x${si(k + 1)}</b>.${k < N ? ' Forget the oldest point.' : ' Done: about ' + m(r[k + 1]) + '.'}`, ar: `الخط قطع محور x عند <b>${L('x' + si(k + 1))}</b>.${k < N ? ' انسى أقدم نقطة.' : ' خلصنا: حوالي ' + L(m(r[k + 1])) + '.'}`, f: `x${si(k + 1)} = ${m(r[k])} − ${ps(q.f(r[k]))}(${m(r[k])} − ${m(r[k - 1])})<br>/ [${sci(q.f(r[k]))} − ${ps(q.f(r[k - 1]))}] = <b>${m(r[k + 1])}</b>` }); }
    const [i, ctl] = useSteps(steps.length, 4000), s = steps[i], a = r[s.i - 1], b = r[s.i], c = r[s.i + 1], fa = q.f(a), fb = q.f(b), g = fitWin([a, b, c], [fa, fb], [8, 6, 280, 132], .18, .24), sl = (fb - fa) / (b - a), y = x => fb + sl * (x - b), done = s.k === 2 ? s.i : s.i - 1;
    return html`<div className="fig-stage"><div className="nuv4-w" dir="ltr">
        ${svg(144, `Secant method on y = ${q.n}, iteration ${s.i}`, html`
          <${Clip} g=${g}><path d=${g.path(q.f)} className="nuv4-cv" />${s.k > 0 && html`<path d=${g.seg([g.x0, y(g.x0)], [g.x1, y(g.x1)])} className="nuv4-tn" />`}</${Clip}><${AxisX} g=${g} />
          ${[[a, fa, s.i - 1], [b, fb, s.i]].map(([x, v, n]) => html`<g key=${n}><path d=${g.seg([x, 0], [x, v])} className="nuv4-dr" /><${Dot} g=${g} x=${x} y=${v} /><${Lab} g=${g} x=${x} up=${v < 0}>x${sub(n)}</${Lab}></g>`)}
          ${s.k === 2 && html`<${Dot} g=${g} x=${c} y=${0} c="var(--pen)" /><${Lab} g=${g} x=${c} c="var(--pen)" up=${[[a, fa], [b, fb]].some(([x, v]) => Math.abs(g.X(x) - g.X(c)) < 30 && v >= 0)}>x${sub(s.i + 1)}</${Lab}>`}`)}
        <${Table} cols=".3fr 1fr 1fr 1fr .9fr" head=${['i', 'x' + si('i−1'), 'x' + si('i'), 'x' + si('i+1'), '|ε' + si('a') + '|%']} rows=${[1, 2, 3].map(k => ({ off: k > done, c: k === s.i ? 'nuv4-on' : '', v: [k, m(r[k - 1]), m(r[k]), m(r[k + 1]), +ea(k).toPrecision(4) >= .1 ? ea(k).toPrecision(4) : ea(k).toPrecision(3)] }))} />
        <p className="nuv4-fm">${T(s.f)}</p></div></div>
      <${Cap} ...${s} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} />`;
  }
  function Secant({ ar }) { const [k, setK] = useState(0); return html`<figure className="fig"><div className="nuv4-w nuv4-tb" dir="ltr"><${Chips} items=${SC.map(c => c.c)} on=${k} pick=${setK} /></div><${SecantIn} key=${k} q=${SC[k]} ar=${ar} /></figure>`; }

  /* ── section 13: the error of the three methods against the iteration ── */
  const LOW = 1e-12;
  function Race({ ar }) {
    const [key, setKey] = useState('c2'), [n, setN] = useState(4), q = EQ[key], [a, b] = q.iv, p = rootOf(q, (a + b) / 2), M = 8, nw = newton(q, (a + b) / 2, M), sc = secant(q.f, a, b, M), bi = bisect(q.f, a, b, M), at = (r, j) => r[Math.min(j, r.length - 1)];
    const E = [m => Math.abs(at(nw, m).x - p), m => Math.abs(at(sc, m + 1) - p), m => Math.abs(bi[m - 1] - p)], C = ['var(--pen)', 'var(--ok)', 'var(--nk)'], g = win([.7, 8.3], [-12.6, .5], [50, 6, 238, 142]), l = v => Math.log10(Math.max(LOW, v)), ns = [1, 2, 3, 4, 5, 6, 7, 8];
    const win3 = E[0](n) < E[1](n) && E[1](n) < E[2](n);
    return html`<figure className="fig"><div className="fig-stage"><div className="nuv4-w" dir="ltr">
      <${Pick} keys=${['c2', 'q3', 'e5', 's2']} on=${key} pick=${setKey} />
      ${svg(170, 'The error of Newton-Raphson, secant and bisection after each iteration, on a scale of powers of ten', html`
        ${[0, -3, -6, -9, -12].map(v => html`<g key=${v}><path d=${`M50 ${g.Y(v)}h238`} stroke="var(--line)" strokeWidth="1" /><text x="44" y=${g.Y(v) + 5} textAnchor="end" className="nuv4-mu">${v ? '10' + sup(v) : '1'}</text></g>`)}
        ${ns.map(v => html`<text key=${v} x=${g.X(v)} y="166" textAnchor="middle" className="nuv4-mu">${v}</text>`)}
        <path d=${`M${g.X(n)} 6V148`} className="nuv4-dr" />
        ${E.map((e, j) => html`<g key=${j}><path d=${ns.map((m, t) => (t ? 'L' : 'M') + g.X(m).toFixed(1) + ' ' + g.Y(l(e(m))).toFixed(1)).join('')} fill="none" stroke=${C[j]} strokeWidth="2.6" />${ns.map(m => html`<circle key=${m} cx=${g.X(m)} cy=${g.Y(l(e(m)))} r=${m === n ? 6 : 3.5} fill=${C[j]} stroke="var(--paper)" strokeWidth="1.5" />`)}</g>`)}`)}
      <${Table} cols="1fr 1fr 1fr" head=${['Newton', 'secant', 'bisection'].map((s, j) => `<span style="color:${C[j]}">${s}</span>`)} rows=${[{ v: [num(at(nw, n).x), num(at(sc, n + 1)), num(bi[n - 1])] }, { v: E.map(e => small(e(n))) }]} />
      <${Slide} label="iterations done" val=${n} min=${1} max=${8} step=${1} v=${n} set=${setN} /></div></div>
      <${Cap} en=${`Lower is better (bottom row: the error). ${win3 ? 'Newton first, secant second, bisection last.' : E[0](n) < LOW && E[1](n) < LOW ? 'Newton and secant have finished; bisection is still walking.' : 'The order is not settled in the first steps.'} Start: the interval [${num(a)}, ${num(b)}], Newton from its middle.`}
        ar=${`كل ما تنزل أحسن (الصف الأخير هو الخطأ). ${win3 ? 'نيوتن الأول، والـ secant التاني، والـ bisection الأخير.' : E[0](n) < LOW && E[1](n) < LOW ? 'نيوتن والـ secant خلصوا، والـ bisection لسه ماشي.' : 'الترتيب لسه مش ثابت في أول الخطوات.'} البداية هي الفترة ${L(`[${num(a)}, ${num(b)}]`)} ونيوتن من نصها.`} showAr=${ar} /></figure>`;
  }

  /* ── section 14: the gutter, Newton on the derivative ── */
  const A = t => 4 * Math.sin(t) * (1 + Math.cos(t)), GQ = { f: t => 4 * (Math.cos(t) + Math.cos(t) ** 2 - Math.sin(t) ** 2), d: t => -4 * Math.sin(t) * (1 + 4 * Math.cos(t)) };
  function Gutter({ ar }) {
    const [d, setD] = useState(45), t = d * Math.PI / 180, r = newton(GQ, t, 3), e = r[r.length - 1].x, fine = Math.abs(e - Math.PI / 3) < .01, g = win([0, 1.75], [0, 5.7], [172, 8, 118, 110]), u = 21, bx = 62, by = 112, cx = 2 * u * Math.cos(t), cy = 2 * u * Math.sin(t);
    return html`<figure className="fig"><div className="fig-stage"><div className="nuv4-w" dir="ltr">
      ${svg(142, `A gutter whose sides are bent up by ${d} degrees, and the curve of its area`, html`
        <path d=${`M${bx - cx} ${by - cy}L${bx} ${by}h${2 * u}L${bx + 2 * u + cx} ${by - cy}Z`} className="nuv4-band" /><path d=${`M${bx - cx} ${by - cy}L${bx} ${by}h${2 * u}L${bx + 2 * u + cx} ${by - cy}`} className="nuv4-cv" />
        <path d=${`M${bx + 2 * u} ${by}h34`} className="nuv4-dr" /><text x=${bx + u} y=${by + 18} textAnchor="middle">2</text><text x=${bx - cx / 2 - 9} y=${by - cy / 2 + 8} textAnchor="end">2</text><text x=${bx + 2 * u + 24} y=${by - 5}>θ</text>
        <path d="M172 118h122M172 118V6" className="nuv4-ax" /><path d=${g.path(A)} className="nuv4-cv" /><text x="180" y="20" className="nuv4-mu">A(θ)</text>
        <${Dot} g=${g} x=${t} y=${A(t)} c="var(--ink)" /><path d=${`M${g.X(Math.PI / 3)} 118V${g.Y(A(Math.PI / 3))}`} className="nuv4-dr" /><text x=${g.X(Math.PI / 3)} y="136" textAnchor="middle" className="nuv4-mu">1.0472</text>`)}
      <${Table} cols=".5fr 1fr 1fr 1fr" head=${['i', 'θ' + si('i'), 'f′(θ' + si('i') + ')', 'f″(θ' + si('i') + ')']} rows=${r.map((p, n) => ({ v: [n, num(p.x, 4), num(p.f, 4), num(p.d, 4)] }))} />
      <${Slide} label=${`start θ${si(0)}: A = ${num(A(t), 4)}`} val=${`${d}° = ${num(t, 4)}`} min=${20} max=${95} step=${5} v=${d} set=${setD} /></div></div>
      <${Cap} en=${fine ? `Newton on <b>f′</b> reaches <b>1.0472 = 60°</b>. There f″ is negative, so the area is a <b>maximum</b>: ${num(A(Math.PI / 3), 4)}.` : `A poor start: after three steps it is at ${num(e, 4)}, not near 1.0472. You need a <b>good first estimate</b>.`}
        ar=${fine ? `نيوتن على <b>المشتقة</b> وصل لـ <b>${L('1.0472 = 60°')}</b>. المشتقة التانية هناك سالبة، يبقى المساحة <b>maximum</b>: ${num(A(Math.PI / 3), 4)}.` : `بداية وحشة: بعد تلات خطوات إحنا عند ${L(num(e, 4))} وبعيد عن 1.0472. لازم <b>بداية كويسة</b>.`} showAr=${ar} /></figure>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'nu-4-taylor': Taylor, 'nu-4-tangent': Tangent, 'nu-4-start': Start, 'nu-4-basin': Basin, 'nu-4-stop': Stop, 'nu-4-fail': Fail, 'nu-4-secant': Secant, 'nu-4-race': Race, 'nu-4-gutter': Gutter });
})();

/* ── part L5 ── */
// Numerical Analysis visuals, Lecture 5 (the bisection method): the four figures of the theorem with a movable end, the method's own figure step by step, the algorithm running with its variables,
// the bisection bench (curve, bracket and table together, for every equation of the slides, Sheet 3 and the exams), the error bound against the real error, the sign table, and the ways bisection fails.
// Every middle, sign, error and count is computed here from the function itself; nothing is typed in.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar, pop } = window.FIGKIT;
  const CSS = `
.nuv5-w{ --nk:var(--fig-k, var(--ink)); --ns:var(--fig-s, var(--ink)); max-width:440px; margin:0 auto; color:var(--ink); }
.nuv5-svg{ display:block; width:100%; height:auto; max-width:440px !important; margin:0 auto; }
.nuv5-svg text{ fill:var(--ink); font:500 15px var(--body); }
.nuv5-svg text.nuv5-mu{ fill:var(--graphite); font-size:14.5px; }
.nuv5-svg text.nuv5-hl{ paint-order:stroke; stroke:var(--paper); stroke-width:4px; stroke-linejoin:round; font-weight:700; }
.nuv5-svg text.nuv5-sg{ font-size:19px; font-weight:800; paint-order:stroke; stroke:var(--paper); stroke-width:4px; }
.nuv5-ax{ stroke:var(--graphite); stroke-width:1.4; fill:none; } .nuv5-cv{ stroke:var(--nk); stroke-width:3; fill:none; stroke-linejoin:round; }
.nuv5-v{ stroke:var(--graphite); stroke-width:1.3; fill:none; stroke-dasharray:4 4; } .nuv5-vm{ stroke:var(--ink); stroke-width:1.8; fill:none; }
.nuv5-keep{ fill:var(--ok); opacity:.17; } .nuv5-drop{ fill:var(--graphite); opacity:.16; } .nuv5-tr{ fill:var(--graphite); opacity:.25; } .nuv5-tk{ fill:var(--nk); }
.nuv5-br{ stroke:var(--nk); stroke-width:3; fill:none; stroke-linecap:round; } .nuv5-ep{ stroke:var(--pen); stroke-width:2; stroke-dasharray:6 4; fill:none; }
.nuv5-rg{ display:grid; grid-template-columns:1fr auto; gap:0 10px; align-items:center; margin:6px 0 0; font-size:.88rem; line-height:1.3; }
.nuv5-rg input{ grid-column:1 / -1; width:100%; margin:0; min-height:28px; accent-color:var(--ns); }
.nuv5-ch{ display:flex; gap:5px; margin:0 0 8px; }
.nuv5-ch button{ flex:1 1 0; min-width:0; font:600 .8rem/1.2 var(--body); min-height:36px; padding:3px 1px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.nuv5-ch button[aria-pressed="true"]{ background:var(--ns); border-color:transparent; color:#fff; }
.nuv5-ch small{ display:block; font-size:.74rem; font-weight:500; }
.nuv5-tb{ padding:12px 14px 0; }
.nuv5-sel{ display:block; width:100%; min-height:38px; padding:4px 8px; font:600 .88rem/1.2 var(--body); color:var(--ink); background:var(--paper); border:1.5px solid var(--line); border-radius:8px; }
.nuv5-cs{ display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:6px; margin-top:8px; } .nuv5-cs.nuv5-c4{ grid-template-columns:repeat(4, minmax(0,1fr)); gap:4px; }
.nuv5-cs > div{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:4px 2px; text-align:center; font-size:.78rem; line-height:1.3; }
.nuv5-cs b{ display:block; font-size:.93rem; font-variant-numeric:tabular-nums; } .nuv5-cs.nuv5-c4 b{ font-size:.86rem; }
.nuv5-duo{ display:flex; flex-wrap:wrap; gap:8px 14px; max-width:680px; align-items:center; } .nuv5-duo > div{ flex:1 1 262px; min-width:0; }
.nuv5-fm{ margin:4px 0 0; text-align:center; font-size:.88rem; line-height:1.4; font-variant-numeric:tabular-nums; } .nuv5-fm b{ color:var(--nk); }
.nuv5-t{ display:grid; grid-template-columns:.5fr 1.2fr 1.2fr 1.25fr .5fr 1.2fr; border:1.5px solid var(--line); border-radius:8px; overflow:hidden; font-variant-numeric:tabular-nums; background:var(--paper); }
.nuv5-t > span{ padding:2px 1px; font-size:.75rem; line-height:1.35; text-align:center; border-top:1px solid var(--line); min-height:20px; white-space:nowrap; }
.nuv5-t > span.nuv5-h{ border-top:0; font-weight:700; background:color-mix(in srgb, var(--nk) 14%, var(--paper)); }
.nuv5-t > span.nuv5-on{ background:color-mix(in srgb, var(--ok) 13%, var(--paper)); font-weight:700; }
.nuv5-p{ color:var(--ok); font-weight:800; } .nuv5-n{ color:var(--pen); font-weight:800; }
.nuv5-al{ display:grid; gap:3px; } .nuv5-al > div{ display:grid; grid-template-columns:20px 1fr; gap:4px; padding:4px 6px; border:1.5px solid transparent; border-radius:7px; background:var(--paper); font-size:.84rem; line-height:1.35; }
.nuv5-al > div > b{ color:var(--nk); } .nuv5-al > div.nuv5-on{ border-color:var(--nk); background:color-mix(in srgb, var(--nk) 11%, var(--paper)); }
.nuv5-st{ display:grid; grid-auto-flow:column; grid-auto-columns:minmax(0,1fr); gap:5px; margin:2px 0 0; }
.nuv5-st > div{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper); text-align:center; padding:5px 0; font-size:.86rem; line-height:1.4; } .nuv5-st > div b{ display:block; font-size:1.25rem; line-height:1.1; }
.nuv5-st > div.nuv5-hit{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); }
`;
  if (!document.getElementById('nuv5-css')) { const s = document.createElement('style'); s.id = 'nuv5-css'; s.textContent = CSS; document.head.appendChild(s); }
  const T = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;

  /* numbers: rounded to d decimals, no trailing zeros, a real minus sign; very small values keep three significant digits */
  const num = (v, d = 5) => { const q = 10 ** d, r = Math.sign(v) * Math.round(Math.abs(v) * q * (1 + 1e-12)) / q || 0; return (Math.abs(r) < 1e-6 ? r.toFixed(d).replace(/0+$/, '').replace(/\.$/, '') : String(r)).replace('-', '−'); };
  const sml = v => { if (!v) return '0'; const d = Math.max(4, 2 - Math.floor(Math.log10(Math.abs(v)))); return num(v, Math.min(12, d)); };
  const sub = n => String(n).replace(/\d/g, c => '₀₁₂₃₄₅₆₇₈₉'[c]);
  const iv = (a, b) => `<bdi dir="ltr" style="white-space:nowrap">[${num(a)}, ${num(b)}]</bdi>`, L = s => `<bdi dir="ltr" style="white-space:nowrap">${s}</bdi>`;
  const sgn = v => v > 0 ? '+' : v < 0 ? '−' : '0', col = v => v > 0 ? 'var(--ok)' : v < 0 ? 'var(--pen)' : 'var(--ink)';

  /* the method, written once: rows of (a, b, middle, signs, |new - old|) */
  const bis = (f, a, b, n) => { const R = []; let old = null; for (let i = 0; i < n; i++) { const m = (a + b) / 2, fa = f(a), fb = f(b), fm = f(m), left = fa * fm < 0; R.push({ a, b, m, fa, fb, fm, left, d: old == null ? null : Math.abs(m - old) }); old = m; if (fm === 0) break; if (left) b = m; else a = m; } return R; };
  const root = (f, a, b) => { const r = bis(f, a, b, 60); return r[r.length - 1].m; };

  const win = ([x0, x1], [y0, y1], [l, t, w, h]) => { const X = x => l + (x - x0) / (x1 - x0) * w, Y = y => t + h - (y - y0) / (y1 - y0) * h;
    const path = (f, a = x0, b = x1) => { let d = '', up = true; for (let k = 0; k <= 160; k++) { const x = a + (b - a) * k / 160, y = f(x); if (!isFinite(y)) { up = true; continue; } d += (up ? 'M' : 'L') + X(x).toFixed(2) + ' ' + Math.max(-900, Math.min(900, Y(y))).toFixed(2); up = false; } return d; };
    return { X, Y, path, box: [l, t, w, h], x0, x1, y0, y1 }; };
  const span = (f, a, b) => { let lo = 0, hi = 0; for (let k = 0; k <= 80; k++) { const y = f(a + (b - a) * k / 80); if (isFinite(y)) { lo = Math.min(lo, y); hi = Math.max(hi, y); } } const p = (hi - lo) * .14; return [lo - p, hi + p]; };
  const Clip = ({ g, children }) => html`<svg x=${g.box[0]} y=${g.box[1]} width=${g.box[2]} height=${g.box[3]} viewBox=${g.box.join(' ')} overflow="hidden">${children}</svg>`;
  const Dot = ({ g, x, y, c = 'var(--nk)', r = 5 }) => html`<circle cx=${g.X(x)} cy=${g.Y(y)} r=${r} fill=${c} stroke="var(--paper)" strokeWidth="1.8" />`;
  const Slide = ({ label, val, min, max, step, v, set }) => html`<label className="nuv5-rg"><span>${T(label)}</span><b>${T(val)}</b><input type="range" min=${min} max=${max} step=${step} value=${v} onInput=${e => set(+e.target.value)} onChange=${() => {}} aria-label=${label.replace(/<[^>]+>/g, '')} /></label>`;
  const Chips = ({ items, on, pick }) => html`<div className="nuv5-ch">${items.map((s, j) => html`<button key=${j} aria-pressed=${String(on === j)} onClick=${() => pick(j)}>${T(s)}</button>`)}</div>`;
  const svg = (h, label, body) => html`<svg className="nuv5-svg" viewBox=${`0 0 300 ${h}`} role="img" aria-label=${label}>${body}</svg>`;
  const Cells = ({ items, n }) => html`<div className=${'nuv5-cs' + (n ? ' nuv5-c' + n : '')}>${items.map((c, j) => html`<div key=${j} style=${c[2] ? { borderColor: c[2] } : {}}>${T(c[0])}<b>${T(c[1])}</b></div>`)}</div>`;

  /* ── section 1: the four figures of the theorem; the right end moves, the roots are counted by the code ── */
  const FOUR = [
    { f: x => .55 * (x - 1.625) * (1 + .12 * x * x), hi: 3.4 }, { f: x => 1.1 * (x - 1.125) * (x - 2.725), hi: 3.7 },
    { f: x => .7 * (x - 1.9) ** 2 + .8, hi: 3.6 }, { f: x => .7 * (x - .825) * (x - 1.925) * (x - 3.025), hi: 3.6 }];
  const roots = (f, a, b) => { let n = 0, p = f(a); for (let k = 1; k <= 400; k++) { const y = f(a + (b - a) * k / 400); if (p * y < 0) n++; if (y !== 0) p = y; } return n; };
  function Four({ ar }) {
    const [k, setK] = useState(0), [u, setU] = useState(FOUR[0].hi), F = FOUR[k], a = .3, g = win([0, 4], [-2.6, 4], [8, 4, 284, 130]), fa = F.f(a), fu = F.f(u), neg = fa * fu < 0, n = roots(F.f, a, u);
    return html`<figure className="fig"><div className="fig-stage"><div className="nuv5-w" dir="ltr">
      <${Chips} items=${['Fig. 1', 'Fig. 2', 'Fig. 3', 'Fig. 4']} on=${k} pick=${j => { setK(j); setU(FOUR[j].hi); }} />
      ${svg(150, `Figure ${k + 1}: ends with ${neg ? 'opposite signs' : 'the same sign'}, ${n} roots between them`, html`
        <rect x=${g.X(a)} y="4" width=${g.X(u) - g.X(a)} height="130" className="nuv5-drop" />
        <path d=${`M8 ${g.Y(0)}H292m-7 -4l7 4l-7 4`} className="nuv5-ax" /><${Clip} g=${g}><path d=${g.path(F.f)} className="nuv5-cv" /></${Clip}>
        <path d=${`M${g.X(a)} 134V${g.Y(fa)}M${g.X(u)} 134V${g.Y(fu)}`} className="nuv5-v" />
        <text x=${g.X(a)} y="148" textAnchor="middle">xℓ</text><text x=${g.X(u)} y="148" textAnchor="middle">xᵤ</text>
        ${[[a, fa, 13], [u, fu, -13]].map(([x, y, dx], j) => html`<g key=${j}><${Dot} g=${g} x=${x} y=${y} r=${6} c=${col(y)} /><text x=${g.X(x) + dx} y=${g.Y(Math.min(3.4, y)) + 6} textAnchor="middle" className="nuv5-sg" style=${{ fill: col(y) }}>${sgn(y)}</text></g>`)}`)}
      <${Cells} items=${[['the signs', neg ? 'opposite' : 'the same'], ['f(xℓ) · f(xᵤ)', neg ? '&lt; 0' : '&gt; 0', neg ? 'var(--ok)' : 'var(--pen)'], ['roots inside', String(n)]]} />
      <${Slide} label="move the right end xᵤ" val=${num(u, 2)} min=${.85} max=${3.9} step=${.05} v=${u} set=${setU} /></div></div>
      <${Cap} en=${neg ? '<b>Opposite signs: at least one root</b>, guaranteed.' + (n > 1 ? ` Here there are ${n}.` : '') : '<b>Same sign: no guarantee.</b> ' + (n ? `There are ${n} roots, but the signs do not show them.` : 'Here there is no root.')}
        ar=${neg ? 'الإشارتين <b>مختلفتين: جذر واحد على الأقل</b> مضمون.' + (n > 1 ? ` وهنا فيه ${n}.` : '') : 'الإشارتين <b>زي بعض: مفيش ضمان</b>. ' + (n ? 'فيه جذرين هنا بس الإشارات مش مبيناهم.' : 'وهنا مفيش جذر.')} showAr=${ar} /></figure>`;
  }

  /* ── section 3: the figure of section 1.3.1. The curve is ours, with the slide's signs: f(p1) positive, f(p2) negative ── */
  const HF = x => 3 * (Math.exp(-2.2 * .32) - Math.exp(-2.2 * x));
  function Halving({ ar }) {
    const R = bis(HF, 0, 1, 3), steps = [
      { en: 'f(a) is below the axis and f(b) above it: the root p is between them.', ar: 'عند a المنحنى تحت المحور وعند b فوقه، يبقى الجذر p بينهم.' },
      { en: '<b>p₁</b> is the middle. f(p₁) is <b>positive</b>, like f(b).', ar: 'النص هو <b>p₁</b>، والدالة عنده <b>موجبة</b> زي b.' },
      { en: 'So b moves: <b>b₂ = p₁</b>, a₂ = a₁. Half of the interval is gone.', ar: 'يبقى b هي اللي تتحرك وتبقى مكان p₁. نص الفترة راح.' },
      { en: '<b>p₂</b> is the new middle. f(p₂) is <b>negative</b>, so <b>a₃ = p₂</b>.', ar: 'النص الجديد <b>p₂</b> والدالة عنده <b>سالبة</b>، يبقى a هي اللي تتحرك.' },
      { en: '<b>p₃</b> is the middle of [a₃, b₃]. Each bracket is half the one before.', ar: 'التالت <b>p₃</b> في نص الفترة الجديدة. كل فترة نص اللي قبلها.' }];
    const [i, ctl] = useSteps(steps.length, 3200), g = win([-.05, 1.05], [-1.8, 1.5], [10, 4, 280, 132]), at = [1, 3, 4], br = [0, 2, 3];
    return html`<figure className="fig"><div className="fig-stage"><div className="nuv5-w" dir="ltr">
      ${svg(212, 'The bisection figure: three middles and three brackets', html`
        <path d=${`M10 ${g.Y(0)}H290m-7 -4l7 4l-7 4`} className="nuv5-ax" /><path d=${g.path(HF, 0, 1)} className="nuv5-cv" />
        ${[[0, 'f(a)', 26, 6], [1, 'f(b)', -26, 21]].map(([x, s, dx, dy]) => html`<g key=${s}><path d=${`M${g.X(x)} ${g.Y(0)}V${g.Y(HF(x))}`} className="nuv5-v" /><${Dot} g=${g} x=${x} y=${HF(x)} c=${col(HF(x))} /><text x=${g.X(x) + dx} y=${g.Y(HF(x)) + dy} textAnchor="middle" className="nuv5-hl">${s}</text></g>`)}
        ${R.map((r, j) => html`<g key=${j} className=${pop(i >= at[j])}><path d=${`M${g.X(r.m)} ${g.Y(0)}V${g.Y(r.fm)}`} className="nuv5-vm" /><${Dot} g=${g} x=${r.m} y=${r.fm} c=${col(r.fm)} /><text x=${g.X(r.m)} y=${r.fm > 0 && j === 0 ? g.Y(0) + 17 : r.fm < 0 ? g.Y(0) - 7 : g.Y(0) + 17} textAnchor="middle" className="nuv5-hl">p${sub(j + 1)}</text></g>`)}
        ${R.map((r, j) => { const y = 156 + j * 24, w = g.X(r.b) - g.X(r.a); return html`<g key=${'b' + j} className=${pop(i >= br[j])}><path d=${`M${g.X(r.a)} ${y - 5}v10M${g.X(r.a)} ${y}h${w}M${g.X(r.b)} ${y - 5}v10`} className="nuv5-br" />
          <text x=${g.X(r.b) + 8} y=${y + 5} style=${{ display: j ? '' : 'none' }}>${`[a${sub(j + 1)}, b${sub(j + 1)}]`}</text>${j === 0 && html`<text x="150" y=${y - 7} textAnchor="middle" className="nuv5-hl">[a₁, b₁]</text>`}</g>`; })}`)}
      </div></div><${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 4: the five lines of the algorithm, running on x³ - x - 1 with a tolerance of 5% (our tolerance) ── */
  const AF = x => x ** 3 - x - 1, ES = 5;
  const RUN = (() => { let l = 1, u = 2, m = null, e = null; const E = [], put = (n, en, ar) => E.push({ n, l, u, m, e, en, ar });
    put(1, `f(1) = ${num(AF(1))} and f(2) = ${num(AF(2))}: the product is negative. We can start.`, 'الضرب سالب يبقى نقدر نبدأ.');
    m = (l + u) / 2; put(2, `x<sub>m</sub> = (1 + 2)/2 = ${num(m)}`, 'أول تقدير هو النص.');
    for (let k = 0; k < 20; k++) { const left = AF(l) * AF(m) < 0; if (left) u = m; else l = m;
      put(3, `f(x<sub>m</sub>) = ${num(AF(m), 4)}: the product is ${left ? 'negative, so <b>xᵤ = x<sub>m</sub></b>' : 'positive, so <b>xℓ = x<sub>m</sub></b>'}.`, left ? 'الضرب سالب، يبقى الطرف <b>اليمين</b> يتحرك.' : 'الضرب موجب، يبقى الطرف <b>الشمال</b> يتحرك.');
      const old = m; m = (l + u) / 2; e = Math.abs((m - old) / m) * 100;
      put(4, `|(${num(m)} − ${num(old)}) / ${num(m)}| × 100 = <b>${num(e, 2)}%</b>`, 'نص جديد، والقسمة على القيمة <b>الجديدة</b>.');
      if (e > ES) put(5, `${num(e, 2)}% is more than ${ES}%: <b>go back to line 3</b>.`, 'لسه أكبر من المسموح: <b>ارجع لسطر 3</b>.'); else { put(5, `${num(e, 2)}% is below ${ES}%: <b>stop</b>. The root is about ${num(m)}.`, 'أقل من المسموح: <b>اقف</b>.'); break; } }
    return E; })();
  const LINES = ['choose xℓ, xᵤ: f(xℓ)·f(xᵤ) &lt; 0', 'x<sub>m</sub> = (xℓ + xᵤ) / 2', 'f(xℓ)·f(x<sub>m</sub>) &lt; 0: xᵤ = x<sub>m</sub><br>&gt; 0: xℓ = x<sub>m</sub> &nbsp; = 0: stop', 'new x<sub>m</sub>, then |ε<sub>a</sub>|', '|ε<sub>a</sub>| &gt; ε<sub>s</sub>: go to 3, else stop'];
  function Algo({ ar }) {
    const [i, ctl] = useSteps(RUN.length, 3000), s = RUN[i];
    return html`<figure className="fig"><div className="fig-stage"><div className="nuv5-w" dir="ltr">
      <p className="nuv5-fm" style=${{ margin: '0 0 6px' }}>${T('f(x) = x³ − x − 1, ε<sub>s</sub> = ' + ES + '%')}</p>
      <div className="nuv5-al">${LINES.map((l, j) => html`<div key=${j} className=${s.n === j + 1 ? 'nuv5-on' : ''}><b>${j + 1}</b>${T(l)}</div>`)}</div>
      <${Cells} n="4" items=${[['xℓ', num(s.l)], ['xᵤ', num(s.u)], ['x<sub>m</sub>', s.m == null ? '?' : num(s.m), 'var(--nk)'], ['|ε<sub>a</sub>|', s.e == null ? '?' : num(s.e, 2) + '%', 'var(--pen)']]} /></div></div>
      <${Cap} en=${s.en} ar=${s.ar} showAr=${ar} /><${Bar} steps=${RUN} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 6: the bench. One picture and one table for every equation of the lecture; the picture zooms in as the bracket shrinks ── */
  const cub = x => x ** 3 - 7 * x * x + 14 * x - 6;
  const EQ = [
    { n: 'x³ + 4x² − 10', src: 'slides, Sheet 3 Q6', f: x => x ** 3 + 4 * x * x - 10, a: 1, b: 2, k: 13, p: 1, dec: 9 },
    { n: 'x³ − x − 1', src: 'Final 2025/2026', ask: 3, f: x => x ** 3 - x - 1, a: 1, b: 2, k: 4 },
    { n: 'x³ − x − 2', src: 'Final 2022/2023', dec: 2, f: x => x ** 3 - x - 2, a: 1, b: 2, k: 8 },
    { n: 'x² + 2x − 8', src: 'Sheet 3 Q2', ask: 2, f: x => x * x + 2 * x - 8, a: 1, b: 4, k: 2 },
    { n: 'x² + 3x − 5', src: 'Sheet 3 Q3', ask: 3, f: x => x * x + 3 * x - 5, a: 1, b: 2, k: 3 },
    { n: 'x³ − 2x² + 2', src: 'Sheet 3 Q5', ask: 3, f: x => x ** 3 - 2 * x * x + 2, a: -1, b: 0, k: 3 },
    { n: 'x³ − 7x² + 14x − 6', src: 'exercise a', dec: 4, f: cub, a: 0, b: 1, k: 7, p: 1 },
    { n: 'x³ − 7x² + 14x − 6', src: 'exercise b', dec: 4, f: cub, a: 1, b: 3.2, k: 8, p: 1 },
    { n: 'x³ − 7x² + 14x − 6', src: 'exercise c', dec: 4, f: cub, a: 3.2, b: 4, k: 7, p: 1 },
    { n: 'x³ − 0.165x² + …', src: 'floating ball', dec: 5, f: x => x ** 3 - .165 * x * x + 3.993e-4, a: 0, b: .11, k: 10, p: 1 }];
  function BenchIn({ q, ar }) {
    const R = bis(q.f, q.a, q.b, q.k), nm = j => q.p ? 'p' + sub(j + 1) : 'x' + sub(j), last = R.length - 1, first = '<b>' + R.slice(0, q.ask).map(r => num(r.m)).join(', ') + '</b>';
    const steps = R.map((r, j) => { const half = r.left ? [r.a, r.m] : [r.m, r.b], c = r.fm > 0 ? 'positive' : 'negative', like = r.left ? 'b' : 'a';
      return { en: `f(${nm(j)}) is <b>${c}</b>, like f(${like}). Keep the <b>${r.left ? 'left' : 'right'}</b> half ${iv(...half)}.${j === last ? (q.ask ? ` Asked: ${L(first)}.` : ` The answer: <b>${num(r.m, q.dec)}</b>.`) : ''}`,
        ar: `الدالة عند النص <b>${r.fm > 0 ? 'موجبة' : 'سالبة'}</b> زي الطرف ${like}، يبقى خد النص <b>${r.left ? 'الشمال' : 'اليمين'}</b> ${iv(...half)}.${j === last ? (q.ask ? ` والمطلوب ${L(first)}.` : ` والإجابة <b>${L(num(r.m, q.dec))}</b>.`) : ''}` }; });
    const [i, ctl] = useSteps(steps.length, 3000), r = R[i], w = R[Math.max(0, i - 1)], pad = (w.b - w.a) * .07;
    const g = win([w.a - pad, w.b + pad], span(q.f, w.a, w.b), [8, 4, 284, 96]), full = x => 12 + (x - q.a) / (q.b - q.a) * 276, from = Math.max(0, Math.min(i, last) - 2), rows = R.slice(from, i + 1);
    const lab = [[r.a, 'a', r.fa], [r.b, 'b', r.fb], [r.m, nm(i), r.fm]];
    return html`<div className="fig-stage"><div className="nuv5-w nuv5-duo" dir="ltr">
      <div>${svg(138, `Step ${i + 1}: bracket from ${num(r.a)} to ${num(r.b)}, middle ${num(r.m)}`, html`
        <rect x=${g.X(r.left ? r.a : r.m)} y="4" width=${g.X(r.b) - g.X(r.m)} height="96" className="nuv5-keep" /><rect x=${g.X(r.left ? r.m : r.a)} y="4" width=${g.X(r.b) - g.X(r.m)} height="96" className="nuv5-drop" />
        <path d=${`M8 ${g.Y(0)}H292`} className="nuv5-ax" /><${Clip} g=${g}><path d=${g.path(q.f)} className="nuv5-cv" /></${Clip}>
        <path d=${`M${g.X(r.a)} 100V${g.Y(r.fa)}M${g.X(r.b)} 100V${g.Y(r.fb)}`} className="nuv5-v" /><path d=${`M${g.X(r.m)} 100V${g.Y(r.fm)}`} className="nuv5-vm" />
        ${lab.map(([x, s, y], j) => html`<g key=${j}><${Dot} g=${g} x=${x} y=${y} r=${j === 2 ? 6 : 5} c=${col(y)} /><text x=${g.X(x) + (j === 1 ? -11 : 11)} y=${Math.max(18, Math.min(97, g.Y(y) + (y > 0 ? 3 : 8)))} textAnchor="middle" className="nuv5-sg" style=${{ fill: col(y) }}>${sgn(y)}</text><text x=${g.X(x)} y="115" textAnchor="middle" fontWeight=${j === 2 ? 700 : 500}>${s}</text></g>`)}
        <rect x="12" y="125" width="276" height="9" rx="4" className="nuv5-tr" /><rect x=${full(r.a)} y="123" width=${Math.max(3, full(r.b) - full(r.a))} height="13" rx="2" className="nuv5-tk" />`)}
        <p className="nuv5-fm">${T(`${nm(i)} = <b>${num(r.m, 9)}</b>, &nbsp;f = <b>${sml(r.fm)}</b>`)}</p></div>
      <div><div className="nuv5-t">${[q.p ? 'n' : 'i', 'a', 'b', 'middle', 'f', 'error'].map((h, j) => html`<span key=${j} className="nuv5-h">${h}</span>`)}
        ${rows.map((x, j) => { const o = from + j, on = o === i ? 'nuv5-on' : ''; return [String(o + (q.p ? 1 : 0)), num(x.a), num(x.b), num(x.m), null, x.d == null ? '' : num(x.d)].map((c, m) => html`<span key=${o + '-' + m} className=${on}>${m === 4 ? html`<i className=${x.fm > 0 ? 'nuv5-p' : 'nuv5-n'} style=${{ fontStyle: 'normal' }}>${sgn(x.fm)}</i>` : c}</span>`); })}</div>
        <p className="nuv5-fm">${T(r.d == null ? `bound (b − a)/2 = <b>${sml((r.b - r.a) / 2)}</b>` : `|new − old| = <b>${sml(r.d)}</b> &nbsp;(${num(r.d / Math.abs(r.m) * 100, r.d / Math.abs(r.m) < .01 ? 4 : 2)}%)`)}</p></div></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} />`;
  }
  const bench = first => function Bench({ ar }) { const [k, setK] = useState(first), q = EQ[k];
    return html`<figure className="fig"><div className="nuv5-w nuv5-tb" dir="ltr"><select className="nuv5-sel" aria-label="Choose the equation" value=${String(k)} onChange=${e => setK(+e.target.value)}>${EQ.map((e, j) => html`<option key=${j} value=${String(j)}>${`${e.n} · ${e.src}`}</option>`)}</select></div><${BenchIn} key=${k} q=${q} ar=${ar} /></figure>`; };

  /* ── section 7: the bound (b - a)/2^n in bars, the real error in dots, and how many steps an accuracy needs ── */
  const BQ = [EQ[0], EQ[6], EQ[3]];
  function Bound({ ar }) {
    const [k, setK] = useState(0), [e, setE] = useState(3), q = BQ[k], len = q.b - q.a, eps = 10 ** -e, need = Math.log(len / eps) / Math.LN2, n = Math.ceil(need - 1e-12), N = 16;
    const R = bis(q.f, q.a, q.b, N), z = root(q.f, q.a, q.b), er = R.map(r => Math.abs(r.m - z)), Y = v => 14 + Math.min(6.4, Math.max(0, .5 - Math.log10(v))) / 6.4 * 120, X = j => 40 + j * 16.2;
    return html`<figure className="fig"><div className="fig-stage"><div className="nuv5-w" dir="ltr">
      <${Chips} items=${BQ.map(x => `${x.n.length > 14 ? 'exercise a' : x.n}<small>[${num(x.a)}, ${num(x.b)}]</small>`)} on=${k} pick=${setK} />
      ${svg(156, `Error bound and real error for 1 to ${N} iterations; ${n} are needed for an accuracy of ${eps}`, html`
        ${[0, 2, 4].map(p => html`<text key=${p} x="33" y=${Y(10 ** -p) + 5} textAnchor="end" className="nuv5-mu">${['1', '', '0.01', '', '10⁻⁴'][p]}</text>`)}
        ${R.map((r, j) => { const b = len / 2 ** (j + 1), y = Y(b); return html`<g key=${j}><rect x=${X(j) - 6} y=${y} width="12" height=${134 - y} fill=${j + 1 >= n ? 'var(--ok)' : 'var(--nk)'} opacity=${j + 1 === n ? .75 : .32} /><circle cx=${X(j)} cy=${Y(er[j])} r="3.6" fill="var(--ink)" stroke="var(--paper)" strokeWidth="1.2" /></g>`; })}
        <path d="M30 134H296" className="nuv5-ax" /><path d=${`M30 ${Y(eps)}H296`} className="nuv5-ep" /><text x="294" y=${Y(eps) - 5} textAnchor="end" className="nuv5-hl" style=${{ fill: 'var(--pen)' }}>ε = ${num(eps, 4)}</text>
        ${[1, 5, 10, 15].map(j => html`<text key=${j} x=${X(j - 1)} y="151" textAnchor="middle" className="nuv5-mu">${j}</text>`)}`)}
      <${Cells} items=${[['ln((b−a)/ε)/ln 2', num(need, 2)], ['iterations n', String(n), 'var(--ok)'], ['real error then', sml(er[n - 1])]]} />
      <${Slide} label="wanted accuracy ε" val=${`10<sup>−${e}</sup>`} min=${1} max=${4} step=${1} v=${e} set=${setE} /></div></div>
      <${Cap} en=${`Bars: the bound (b − a)/2ⁿ. Dots: the <b>real</b> error, never above its bar. The first bar under the red line is <b>n = ${n}</b>.`} ar=${`الأعمدة هي الحد الأقصى، والنقط هي الخطأ <b>الحقيقي</b> وعمرها ما تعدي العمود. أول عمود تحت الخط الأحمر رقمه <b>${n}</b>.`} showAr=${ar} /></figure>`;
  }

  /* ── section 9: no interval given, so make a sign table ── */
  const SQ = [{ n: 'x³ − x − 1', s: 'Final 25/26', f: EQ[1].f, m: 2 }, { n: 'x³ + 4x² − 10', s: 'slides', f: EQ[0].f, m: 2 }, { n: 'exercise ‡', s: 'three roots', f: cub, m: 4 }];
  function SignIn({ q, ar }) {
    const P = Array.from({ length: q.m + 1 }, (_, x) => [x, q.f(x)]), hit = [], zero = P.filter(p => p[1] === 0).map(p => p[0]); P.forEach((p, j) => { if (j && P[j - 1][1] * p[1] < 0) hit.push([P[j - 1][0], p[0]]); });
    const more = q.f === cub ? [' The root near 3.41 stays hidden: f(3) = 0 and f(4) is positive. Try 3.2 too.', ' والجذر اللي عند 3.41 مستخبي، فجرب 3.2 كمان.'] : ['', ''];
    const steps = [...P.map(([x, y]) => ({ en: `f(${x}) = ${num(y)}: ${y > 0 ? 'positive' : y < 0 ? 'negative' : '<b>zero</b>, so this is a root itself'}.`, ar: `عند ${x} القيمة ${y > 0 ? 'موجبة' : y < 0 ? 'سالبة' : '<b>صفر</b>، يعني ده جذر أصلا'}.` })),
      { en: `The sign changes between <b>${hit.map(h => h.join(' and ')).join(', ')}</b>: start with ${hit.map(h => iv(...h)).join(', ')}.` + more[0], ar: `الإشارة اتغيرت بين <b>${hit.map(h => h.join(' و ')).join('، ')}</b>، يبقى نبدأ بـ ${hit.map(h => iv(...h)).join('، ')}.` + more[1] }];
    const [i, ctl] = useSteps(steps.length, 1900), fin = i === steps.length - 1, g = win([-.35, q.m + .35], span(q.f, 0, q.m), [8, 4, 284, 122]), inHit = x => fin && hit.some(h => h.includes(x));
    return html`<div className="fig-stage"><div className="nuv5-w" dir="ltr">
      ${svg(130, `The curve with its values at 0 to ${q.m}`, html`${hit.map((h, j) => html`<rect key=${j} x=${g.X(h[0])} y="4" width=${g.X(h[1]) - g.X(h[0])} height="122" className=${'nuv5-keep ' + pop(fin)} style=${fin ? {} : { opacity: 0 }} />`)}
        <path d=${`M8 ${g.Y(0)}H292`} className="nuv5-ax" /><g className=${pop(fin)}><path d=${g.path(q.f, 0, q.m)} className="nuv5-cv" /></g>
        ${P.map(([x, y]) => html`<g key=${x} className=${pop(i >= x)}><path d=${`M${g.X(x)} ${g.Y(0)}V${g.Y(y)}`} className="nuv5-v" /><${Dot} g=${g} x=${x} y=${y} r=${6} c=${col(y)} /></g>`)}`)}
      <div className="nuv5-st">${P.map(([x, y]) => html`<div key=${x} className=${inHit(x) ? 'nuv5-hit' : ''}>x = ${x}<br/>${i >= x ? num(y) : '?'}<b style=${{ color: col(y) }}>${i >= x ? sgn(y) : '·'}</b></div>`)}</div></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} />`;
  }
  function Signs({ ar }) { const [k, setK] = useState(0); return html`<figure className="fig"><div className="nuv5-w nuv5-tb" dir="ltr"><${Chips} items=${SQ.map(q => `${q.n}<small>${q.s}</small>`)} on=${k} pick=${setK} /></div><${SignIn} key=${k} q=${SQ[k]} ar=${ar} /></figure>`; }

  /* ── section 14: three drawbacks: a curve that only touches, a singularity, a guess that is already near ── */
  const TRY = [[-2, 1], [-1, 2], [.5, 2]], inv = x => 1 / x, NEAR = [1.3, 3.3], zn = root(EQ[1].f, 1, 2);
  function FailIn({ k, ar }) {
    const f = [x => x * x, inv, EQ[1].f][k], R = k === 0 ? TRY.map(([a, b]) => ({ a, b, fa: f(a), fb: f(b) })) : bis(f, ...(k === 1 ? [-2, 3] : NEAR), 6), last = R.length - 1;
    const steps = R.map((r, j) => k === 0 ? { en: `Try ${iv(r.a, r.b)}: f = ${num(r.fa)} and ${num(r.fb)}. <b>Both positive</b>.` + (j === last ? ' No pair works, yet x = 0 is a root.' : ''), ar: `جرب ${iv(r.a, r.b)}: القيمتين <b>موجبين</b>.` + (j === last ? ' مفيش فترة تنفع، مع إن الصفر جذر.' : '') }
      : k === 1 ? { en: `Middle ${num(r.m)}, but f = ${num(r.fm, 2)}.` + (j === last ? ' The middles go to 0 while |f| <b>grows</b>: 0 is a singularity, <b>not a root</b>.' : ''), ar: `النص ${L(num(r.m))} والدالة ${L(num(r.fm, 2))}.` + (j === last ? ' بنقرب من الصفر وقيمة الدالة <b>بتكبر</b>: ده <b>مش جذر</b>.' : '') }
      : { en: `Middle ${num(r.m)}: ${num(Math.abs(r.m - zn), 4)} from the root.` + (j === 0 ? ` But a = 1.3 was only ${num(zn - 1.3, 4)} away!` : j === last ? ' Only now, at step six, is it nearer than a was.' : ''), ar: `النص ${L(num(r.m))} وبعيد عن الجذر ${num(Math.abs(r.m - zn), 4)}.` + (j === 0 ? ` مع إن 1.3 كانت بعيدة ${num(zn - 1.3, 4)} بس!` : j === last ? ' يعني في الخطوة السادسة بس بقى أقرب من a.' : '') });
    const [i, ctl] = useSteps(steps.length, 2800), r = R[i], X = [[-2.4, 2.4], [-2.3, 3.3], [1.15, 3.4]][k], Yr = [[-1.2, 4.6], [-9, 9], [-5, 34]][k], g = win(X, Yr, [8, 4, 284, 140]);
    return html`<div className="fig-stage"><div className="nuv5-w" dir="ltr">${svg(166, ['The curve of x squared touches the axis at 0', 'The curve of 1/x has two pieces and never meets the axis', 'The curve of x³ − x − 1 with a left end near the root'][k], html`
        <rect x=${g.X(r.a)} y="4" width=${Math.max(3, g.X(r.b) - g.X(r.a))} height="140" className=${k === 0 ? 'nuv5-drop' : 'nuv5-keep'} />
        <path d=${`M8 ${g.Y(0)}H292`} className="nuv5-ax" /><${Clip} g=${g}>${k === 1 ? html`<g><path d=${g.path(f, X[0], -.02)} className="nuv5-cv" /><path d=${g.path(f, .02, X[1])} className="nuv5-cv" /><path d=${`M${g.X(0)} 0V150`} className="nuv5-ep" /></g>` : html`<path d=${g.path(f)} className="nuv5-cv" />`}</${Clip}>
        ${[[r.a, r.fa, 'a', -1], [r.b, r.fb, 'b', 1]].map(([x, y, s, d]) => html`<g key=${s}>${Math.abs(y) < 9 || k === 2 ? html`<${Dot} g=${g} x=${x} y=${y} c=${col(y)} />` : null}<text x=${Math.max(10, Math.min(290, g.X(x) + (g.X(r.b) - g.X(r.a) < 30 ? d * 9 : 0)))} y="160" textAnchor="middle">${s}</text></g>`)}
        ${k > 0 && html`<path d=${`M${g.X(r.m)} 144V4`} className="nuv5-vm" />`}`)}
      <${Cells} items=${k === 0 ? [['f(a)', num(r.fa)], ['f(b)', num(r.fb)], ['product', '&gt; 0', 'var(--pen)']] : [['bracket', `<span style="font-size:.86em">${num(r.a, 2)}, ${num(r.b, 2)}</span>`], ['middle', num(r.m)], [k === 1 ? 'f(middle)' : 'distance', num(k === 1 ? r.fm : Math.abs(r.m - zn), k === 1 ? 2 : 4), 'var(--pen)']]} /></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} />`;
  }
  function Fail({ ar }) { const [k, setK] = useState(0); return html`<figure className="fig"><div className="nuv5-w nuv5-tb" dir="ltr"><${Chips} items=${['x²<small>only touches</small>', '1/x<small>singularity</small>', 'near end<small>our example</small>']} on=${k} pick=${setK} /></div><${FailIn} key=${k} k=${k} ar=${ar} /></figure>`; }

  Object.assign(window.FIGS = window.FIGS || {}, { 'nu-5-four': Four, 'nu-5-halving': Halving, 'nu-5-algo': Algo, 'nu-5-bench': bench(0), 'nu-5-bound': Bound, 'nu-5-signs': Signs, 'nu-5-fail': Fail });
})();

/* ── part L6 ── */
// Numerical Analysis visuals, Lecture 6 (fixed point iteration): fixed points as crossings with y = x, the square of the two theorems, how the steps are drawn, the algorithm traced line by line,
// the cobweb beside the iteration table for the five forms of the lecture, for the choice of a form and for every Sheet 4 equation, and what the slope does to the error.
// Every value, root, slope, error and verdict is computed here from the function itself; nothing is typed in.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap } = window.FIGKIT;
  const CSS = `
.nuv6-w{ --nk:var(--fig-k, var(--ink)); --ns:var(--fig-s, var(--ink)); max-width:360px; margin:0 auto; color:var(--ink); }
.nuv6-svg{ display:block; width:100%; height:auto; max-width:400px !important; margin:0 auto; }
.nuv6-svg text{ fill:var(--ink); font:500 15px var(--body); } .nuv6-svg text.nuv6-mu{ fill:var(--graphite); font-size:14.5px; }
.nuv6-svg.nuv6-sm text, .nuv6-svg.nuv6-sm text.nuv6-mu{ font-size:12.6px; }
.nuv6-svg text.nuv6-hl{ paint-order:stroke; stroke:var(--paper); stroke-width:4px; stroke-linejoin:round; font-weight:700; }
.nuv6-ax{ stroke:var(--graphite); stroke-width:1.3; fill:none; } .nuv6-dg{ stroke:var(--graphite); stroke-width:1.8; fill:none; }
.nuv6-cv{ stroke:var(--nk); stroke-width:2.8; fill:none; stroke-linejoin:round; } .nuv6-f2{ stroke:var(--ok); stroke-width:2; stroke-dasharray:6 4; fill:none; }
.nuv6-lg{ stroke:var(--pen); stroke-width:1.9; fill:none; stroke-linejoin:round; } .nuv6-now{ stroke:var(--pen); stroke-width:3.4; fill:none; stroke-linecap:round; }
.nuv6-bx{ fill:var(--nk); fill-opacity:.1; stroke:var(--nk); stroke-width:1.6; stroke-dasharray:5 4; }
.nuv6-ch{ display:flex; gap:5px; margin:0 0 6px; }
.nuv6-ch button{ flex:1 1 0; min-width:0; font:600 .8rem/1.2 var(--body); min-height:34px; padding:3px 1px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.nuv6-ch button[aria-pressed="true"]{ background:var(--ns); border-color:transparent; color:#fff; }
.nuv6-ch sup, .nuv6-fm sup, .nuv6-cs sup{ font-size:max(11.6px, .75em); line-height:0; } .nuv6-ch sub, .nuv6-fm sub, .nuv6-cs sub, .nuv6-tb sub{ font-size:max(11.6px, .75em); line-height:0; }
.nuv6-tp{ padding:12px 14px 0; }
.nuv6-fm{ margin:0 0 5px; text-align:center; font-size:.9rem; line-height:1.35; font-variant-numeric:tabular-nums; } .nuv6-fm b{ color:var(--nk); }
.nuv6-two{ display:grid; grid-template-columns:minmax(0,1fr) 108px; gap:6px; align-items:start; } .nuv6-two.nuv6-nar{ grid-template-columns:minmax(0,1fr) 88px; }
.nuv6-lgd{ display:flex; justify-content:center; gap:9px; font-size:.76rem; line-height:1.3; } .nuv6-lgd i{ font-style:normal; font-weight:700; }
.nuv6-tb{ border:1.5px solid var(--line); border-radius:8px; overflow:hidden; font-variant-numeric:tabular-nums; }
.nuv6-tb > div{ display:grid; grid-template-columns:22px minmax(0,1fr); font-size:.78rem; line-height:1.25; height:18.5px; align-items:center; border-top:1px solid var(--line); } .nuv6-tb > div:first-child{ border-top:0; font-weight:700; background:color-mix(in srgb, var(--nk) 14%, var(--paper)); }
.nuv6-tb span{ text-align:center; white-space:nowrap; } .nuv6-tb > div.nuv6-on{ background:color-mix(in srgb, var(--pen) 14%, var(--paper)); font-weight:700; }
.nuv6-cs{ display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:5px; margin-top:6px; } .nuv6-cs.nuv6-c2{ grid-template-columns:repeat(2, minmax(0,1fr)); } .nuv6-cs.nuv6-c4{ grid-template-columns:30px repeat(3, minmax(0,1fr)); gap:4px; }
.nuv6-cs > div{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:3px 2px; text-align:center; font-size:.76rem; line-height:1.3; }
.nuv6-cs b{ display:block; font-size:.88rem; font-variant-numeric:tabular-nums; white-space:nowrap; }
.nuv6-rg{ display:grid; grid-template-columns:1fr auto; gap:0 10px; align-items:center; margin:6px 0 0; font-size:.88rem; line-height:1.3; } .nuv6-rg input{ grid-column:1 / -1; width:100%; margin:0; min-height:28px; accent-color:var(--ns); }
.nuv6-n{ font-size:.82rem; color:var(--graphite); font-variant-numeric:tabular-nums; }
.nuv6-cd{ border:1.5px solid var(--line); border-radius:8px; overflow:hidden; font:500 .78rem/1.5 var(--mono); }
.nuv6-cd > div{ padding:0 8px; white-space:pre; } .nuv6-cd > div.nuv6-on{ background:var(--ns); color:#fff; font-weight:700; }
`;
  if (!document.getElementById('nuv6-css')) { const s = document.createElement('style'); s.id = 'nuv6-css'; s.textContent = CSS; document.head.appendChild(s); }
  const T = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;

  /* numbers */
  const mn = s => String(s).replace(/-/g, '−');
  const pow10 = (v, d) => { let e = Math.floor(Math.log10(Math.abs(v))), m = (v / 10 ** e).toFixed(d); if (Math.abs(+m) >= 10) { e++; m = (v / 10 ** e).toFixed(d); } return `${mn(m)}×10<sup>${mn(e)}</sup>`; };
  const val = (v, d) => !Number.isFinite(v) ? 'not real' : Math.abs(v) >= 1e4 ? pow10(v, 2) : mn((+v.toFixed(Math.abs(v) >= 100 ? Math.min(d, 4) : d) || 0).toFixed(Math.abs(v) >= 100 ? Math.min(d, 4) : d));
  const short = (v, d = 4) => mn(+(+v.toFixed(d)) || 0);
  const small = v => v < 1e-12 ? '0' : v >= 1e4 || v < .001 ? pow10(v, 1) : short(v, v < .1 ? 4 : v < 100 ? 3 : 1);

  /* the mathematics, each thing once */
  const slope = (g, x) => { const h = 1e-5; return (g(x + h) - g(x - h)) / (2 * h); };
  const root = (f, a, b) => { let fa = f(a); for (let k = 0; k < 200; k++) { const m = (a + b) / 2, fm = f(m); if (fa * fm <= 0) b = m; else { a = m; fa = fm; } } return (a + b) / 2; };
  // the iteration itself: stops when the rounded value repeats, when the next value is not a real number, when it explodes, or after `cap` steps
  const run = (g, x0, d, cap = 40) => { const xs = [x0]; for (let k = 0; k < cap; k++) { const v = g(xs[k]); if (!Number.isFinite(v)) return { xs, kind: 'undef' }; xs.push(v); if (Math.abs(v) > 1e6) return { xs, kind: 'div' }; if (v.toFixed(d) === xs[k].toFixed(d)) { let p = v; for (let m = 0; m < 400; m++) p = g(p); return { xs, kind: 'conv', p }; } } return { xs: xs.slice(0, 11), kind: 'wander' }; };
  const legs = (xs, base) => { const P = [[xs[0], base]]; for (let k = 1; k < xs.length; k++) P.push([xs[k - 1], xs[k]], [xs[k], xs[k]]); return P; };

  /* a square graph window: the same scale on both axes, so y = x is the diagonal */
  const win = ([a, b], [c, d], [l, t, w, h]) => { const X = x => l + (x - a) / (b - a) * w, Y = y => t + h - (y - c) / (d - c) * h, cl = (v, m) => Math.max(-3 * m, Math.min(4 * m, v));
    const path = (f, u = a, v = b) => { let s = '', on = false, last = 0; for (let k = 0; k <= 160; k++) { const x = u + (v - u) * k / 160, y = f(x); if (!Number.isFinite(y)) { on = false; continue; } const Yy = cl(Y(y), h); if (on && Math.abs(Yy - last) > 3 * h) on = false; s += (on ? 'L' : 'M') + X(x).toFixed(2) + ' ' + Yy.toFixed(2); last = Yy; on = true; } return s || 'M0 0'; };
    const poly = p => p.map(([x, y], k) => (k ? 'L' : 'M') + cl(X(x), w).toFixed(2) + ' ' + cl(Y(y), h).toFixed(2)).join('');
    return { X, Y, path, poly, box: [l, t, w, h], a, b, c, d }; };
  const Clip = ({ g, children }) => html`<svg x=${g.box[0]} y=${g.box[1]} width=${g.box[2]} height=${g.box[3]} viewBox=${g.box.join(' ')} overflow="hidden">${children}</svg>`;
  const Axes = ({ g, xt = [], yt = xt }) => { const [l, t, w, h] = g.box; return html`<g><path d=${`M${l} ${t}V${t + h}H${l + w}`} className="nuv6-ax" />
    ${xt.map(v => html`<g key=${'x' + v}><path d=${`M${g.X(v)} ${t + h}v4`} className="nuv6-ax" /><text x=${g.X(v)} y=${t + h + 16} textAnchor="middle" className="nuv6-mu">${short(v)}</text></g>`)}
    ${yt.map(v => html`<g key=${'y' + v}><path d=${`M${l - 4} ${g.Y(v)}h4`} className="nuv6-ax" /><text x=${l - 6} y=${g.Y(v) + 4.5} textAnchor="end" className="nuv6-mu">${short(v)}</text></g>`)}</g>`; };
  const Dot = ({ g, x, y, c = 'var(--nk)', r = 4.5 }) => html`<circle cx=${g.X(x)} cy=${g.Y(y)} r=${r} fill=${c} stroke="var(--paper)" strokeWidth="1.6" />`;
  const Slide = ({ label, val: v0, min, max, step, v, set }) => html`<label className="nuv6-rg"><span>${T(label)}</span><b>${v0}</b><input type="range" min=${min} max=${max} step=${step} value=${v} onInput=${e => set(+e.target.value)} onChange=${() => {}} aria-label=${label.replace(/<[^>]+>/g, '')} /></label>`;
  const Chips = ({ items, on, pick }) => html`<div className="nuv6-ch">${items.map((s, j) => html`<button key=${j} aria-pressed=${String(on === j)} onClick=${() => pick(j)}>${T(s)}</button>`)}</div>`;
  const Cells = ({ items, n }) => html`<div className=${'nuv6-cs' + (n ? ' nuv6-c' + n : '')}>${items.map((c, j) => html`<div key=${j} style=${c[2] ? { borderColor: c[2] } : {}}>${T(c[0])}<b>${T(c[1])}</b></div>`)}</div>`;
  const Steps = ({ i, n, ctl, children }) => html`<div className="fig-bar"><span className="nuv6-n">${i} / ${n - 1}</span><span className="grow"></span>${children}
    <button className="fig-btn" onClick=${() => ctl.go(Math.max(0, i - 1))} disabled=${i === 0} aria-label="Previous step">‹ Back</button><button className="fig-btn" onClick=${() => ctl.go(Math.min(n - 1, i + 1))} disabled=${i === n - 1} aria-label="Next step">Next ›</button></div>`;
  const id = x => x, bd = s => `<bdi dir="ltr">${s}</bdi>`;

  /* ── section 0: slide x, is it a fixed point? The dashed curve is f(x) = x - g(x), zero at the same places ── */
  const CQ = [{ n: 'g(x) = x² − 2', g: x => x * x - 2, w: [-2.6, 3.2], t: [-2, 0, 2], s: 0 }, { n: 'g(x) = x² − 6', g: x => x * x - 6, w: [-6.6, 4.4], t: [-6, -2, 0, 3], s: 1 }];
  function CrossIn({ q, ar }) {
    const [x, setX] = useState(q.s), y = q.g(x), hit = Math.abs(y - x) < 1e-9, g = win(q.w, q.w, [34, 4, 200, 156]);
    return html`<${React.Fragment}><div className="nuv6-w nuv6-tp" dir="ltr" style=${{ paddingTop: 0 }}>
      <svg className="nuv6-svg" viewBox="0 0 268 180" role="img" aria-label=${`${q.n} with the line y = x; at x = ${x} the value is ${y}`}><${Axes} g=${g} xt=${q.t} />
        <${Clip} g=${g}><path d=${g.path(() => 0)} className="nuv6-ax" style=${{ opacity: .45 }} /><path d=${g.path(id)} className="nuv6-dg" /><path d=${g.path(v => v - q.g(v))} className="nuv6-f2" /><path d=${g.path(q.g)} className="nuv6-cv" />
        <path d=${g.poly([[x, g.c], [x, y]])} className="nuv6-lg" strokeDasharray="4 4" /><${Dot} g=${g} x=${x} y=${x} c="var(--graphite)" /><${Dot} g=${g} x=${x} y=${y} c=${hit ? 'var(--ok)' : 'var(--pen)'} r=${hit ? 7 : 5} /></${Clip}></svg>
      <div className="nuv6-lgd"><i style=${{ color: 'var(--nk)' }}>y = g(x)</i><i style=${{ color: 'var(--graphite)' }}>y = x</i><i style=${{ color: 'var(--ok)' }}>f(x) = x − g(x)</i></div>
      <${Cells} items=${[['in: x', short(x)], ['out: g(x)', short(y), hit ? 'var(--ok)' : 'var(--pen)'], ['f(x) = x − g(x)', short(x - y)]]} />
      <${Slide} label="move x" val=${short(x)} min=${Math.ceil(q.w[0])} max=${Math.floor(q.w[1])} step=${.5} v=${x} set=${setX} /></div>
      <${Cap} en=${hit ? `<b>Fixed point.</b> ${short(x)} goes in and ${short(x)} comes out: the curve is on the line, and f is 0.` : `${short(x)} goes in, ${short(y)} comes out: <b>not</b> a fixed point. Find the two places where they are equal.`}
        ar=${hit ? `<b>ده fixed point.</b> دخل ${bd(short(x))} وطلع نفس الرقم: المنحنى على الخط، والدالة f بصفر.` : `دخل ${bd(short(x))} وطلع ${bd(short(y))}، يبقى <b>مش</b> fixed point. دور على المكانين اللي بيتساووا فيهم.`} showAr=${ar} /></${React.Fragment}>`;
  }
  function Cross({ ar }) { const [k, setK] = useState(0); return html`<figure className="fig"><div className="nuv6-w nuv6-tp" dir="ltr"><${Chips} items=${CQ.map(q => q.n)} on=${k} pick=${setK} /></div><${CrossIn} key=${k} q=${CQ[k]} ar=${ar} /></figure>`; }

  /* the functions of the lecture */
  const g1 = x => x - x ** 3 - 4 * x * x + 10, g2 = x => Math.sqrt(10 / x - 4 * x), g3 = x => .5 * Math.sqrt(10 - x ** 3), g4 = x => Math.sqrt(10 / (4 + x)), g5 = x => x - (x ** 3 + 4 * x * x - 10) / (3 * x * x + 8 * x);
  const e3 = x => 3 ** -x, q3 = x => (x * x - 1) / 3;

  /* ── section 2: the square of the theorem: do the values stay inside, and is the slope below 1? ── */
  const BQ = [{ c: '(x²−1)/3', n: 'g(x) = (x² − 1)/3', g: q3, i: [-1, 1] }, { c: '3<sup>−x</sup>', n: 'g(x) = 3<sup>−x</sup>', g: e3, i: [0, 1] }, { c: 'g<sub>3</sub>', n: 'g<sub>3</sub>(x) = ½√(10 − x³)', g: g3, i: [1, 2] }, { c: 'g<sub>3</sub>', n: 'g<sub>3</sub>(x) = ½√(10 − x³)', g: g3, i: [1, 1.5] }, { c: 'g<sub>4</sub>', n: 'g<sub>4</sub>(x) = √(10/(4 + x))', g: g4, i: [1, 2] }];
  const judge = (g, [a, b]) => { let lo = Infinity, hi = -Infinity, k = 0; for (let j = 0; j <= 400; j++) { const x = a + (b - a) * j / 400, y = g(x), s = Math.abs(slope(g, x)); lo = Math.min(lo, y); hi = Math.max(hi, y); k = Math.max(k, s); } return { lo, hi, k, inside: lo >= a - 1e-9 && hi <= b + 1e-9, flat: k < 1 }; };
  function Box({ ar }) {
    const [k, setK] = useState(0), q = BQ[k], [a, b] = q.i, J = judge(q.g, q.i), m = (b - a) * .08 + Math.max((b - a) * .08, a - J.lo, J.hi - b), g = win([a - m, b + m], [a - m, b + m], [40, 4, 184, 152]), iv = `[${short(a)}, ${short(b)}]`, both = J.inside && J.flat;
    return html`<figure className="fig"><div className="fig-stage"><div className="nuv6-w" dir="ltr">
      <${Chips} items=${BQ.map(o => `${o.c}<br>[${short(o.i[0])}, ${short(o.i[1])}]`)} on=${k} pick=${setK} /><p className="nuv6-fm">${T(`<b>${q.n}</b> on ${iv}`)}</p>
      <svg className="nuv6-svg" viewBox="0 0 268 176" role="img" aria-label=${`The curve in the square from ${short(a)} to ${short(b)}`}><${Axes} g=${g} xt=${[a, b]} />
        <rect x=${g.X(a)} y=${g.Y(b)} width=${g.X(b) - g.X(a)} height=${g.Y(a) - g.Y(b)} className="nuv6-bx" /><path d=${g.path(id, a, b)} className="nuv6-dg" /><${Clip} g=${g}><path d=${g.path(q.g, a, b)} className="nuv6-cv" /></${Clip}>
        <${Dot} g=${g} x=${a} y=${q.g(a)} /><${Dot} g=${g} x=${b} y=${q.g(b)} /></svg>
      <${Cells} n="2" items=${[['values of g', `${short(J.lo)} to ${short(J.hi)} ${J.inside ? '✓' : '✗'}`, J.inside ? 'var(--ok)' : 'var(--pen)'], ['largest |g′|', `${short(J.k)} ${J.flat ? '< 1 ✓' : '> 1 ✗'}`, J.flat ? 'var(--ok)' : 'var(--pen)']]} /></div></div>
      <${Cap} en=${both ? 'Inside the square <b>and</b> the slope is below 1: exactly <b>one</b> fixed point, and the iteration reaches it.' : J.inside ? 'Inside the square: <b>at least one</b> fixed point. The slope test fails, so the theorem does not prove that it is the only one.' : `The curve leaves the square at the bottom, and the slope test fails: the theorem says <b>nothing</b> on ${iv}.`}
        ar=${both ? 'جوه المربع <b>و</b> الميل أقل من 1: فيه fixed point <b>واحد بالظبط</b>، والتكرار بيوصله.' : J.inside ? 'جوه المربع: فيه <b>واحد على الأقل</b>. بس شرط الميل فشل، فالنظرية مش بتثبت إنه الوحيد.' : 'المنحنى خرج من تحت المربع وشرط الميل فشل: النظرية <b>ساكتة</b> على الفترة دي.'} showAr=${ar} /></figure>`;
  }

  /* ── section 6: how the steps are drawn, one move at a time ── */
  const WQ = [{ n: 'falling g: cobweb', f: 'g(x) = 3<sup>−x</sup>, p<sub>0</sub> = 0.1', g: e3, x0: .1, w: [0, 1.05], t: [0, .5, 1] }, { n: 'rising g: stairs', f: 'g(x) = √(x + 2), p<sub>0</sub> = 0', g: x => Math.sqrt(x + 2), x0: 0, w: [0, 2.3], t: [0, 1, 2] }];
  function WalkIn({ q, ar }) {
    const xs = [q.x0]; for (let k = 0; k < 4; k++) xs.push(q.g(xs[k])); const P = legs(xs, q.w[0]), N = P.length, [i, ctl] = useSteps(N, 2200), g = win(q.w, q.w, [34, 4, 200, 160]), at = P[i], n = Math.ceil(i / 2), pn = `p<sub>${n}</sub>`, curve = i % 2 === 1, dirUp = i && P[i][1] >= P[i - 1][1];
    const en = !i ? `Start on the axis at p<sub>0</sub> = ${short(q.x0)}.` : curve ? `Go <b>${dirUp ? 'up' : 'down'} to the curve</b>: the height is g(p<sub>${n - 1}</sub>) = ${pn} = <b>${short(at[1])}</b>.` : `Go <b>across to the line y = x</b>: the height ${pn} is now the new x.${i === N - 1 ? (q.g(1) < q.g(0) ? ' The steps circle around p.' : ' The steps climb from one side.') : ''}`;
    const arT = !i ? `ابدأ على المحور عند القيمة ${bd(short(q.x0))}.` : curve ? `<b>${dirUp ? 'اطلع' : 'انزل'} للمنحنى</b>: الارتفاع هو القيمة الجديدة ${bd(`${pn} = ${short(at[1])}`)}.` : `امشي <b>أفقي لحد الخط</b> ${bd('y = x')}: الارتفاع بقى هو الـ x الجديدة.${i === N - 1 ? (q.g(1) < q.g(0) ? ' الخطوات بتلف حوالين الحل.' : ' الخطوات بتطلع سلم من ناحية واحدة.') : ''}`;
    return html`<${React.Fragment}><div className="nuv6-w nuv6-tp" dir="ltr" style=${{ paddingTop: 0 }}><p className="nuv6-fm">${T(q.f)}</p>
      <svg className="nuv6-svg" viewBox="0 0 268 184" role="img" aria-label=${`Fixed point iteration drawn: move ${i}`}><${Axes} g=${g} xt=${q.t} /><path d=${g.path(id)} className="nuv6-dg" /><path d=${g.path(q.g)} className="nuv6-cv" />
        <path d=${g.poly(P.slice(0, i + 1))} className="nuv6-lg" />${i > 0 && html`<path d=${g.poly(P.slice(i - 1, i + 1))} className="nuv6-now" />`}<${Dot} g=${g} x=${at[0]} y=${at[1]} c="var(--pen)" r=${5.5} /></svg>
      <div className="nuv6-lgd"><i style=${{ color: 'var(--nk)' }}>y = g(x)</i><i style=${{ color: 'var(--graphite)' }}>y = x</i><i style=${{ color: 'var(--pen)' }}>the steps</i></div></div>
      <${Cap} en=${en} ar=${arT} showAr=${ar} /><${Steps} i=${i} n=${N} ctl=${ctl} /></${React.Fragment}>`;
  }
  function Walk({ ar }) { const [k, setK] = useState(0); return html`<figure className="fig"><div className="nuv6-w nuv6-tp" dir="ltr"><${Chips} items=${WQ.map(q => q.n)} on=${k} pick=${setK} /></div><${WalkIn} key=${k} q=${WQ[k]} ar=${ar} /></figure>`; }

  /* ── section 7: the algorithm, one line at a time ── */
  const CODE = ['1  i = 1', '2  while i <= N0', '3    p = g(p0)', '4    |p − p0| < TOL ? stop', '5    i = i + 1', '6    p0 = p', '7  OUTPUT "failed"'];
  const AQ = [{ n: 'g₄, N0 = 10', f: 'g₄(x) = √(10/(4 + x)), TOL = 0.001', g: g4, N: 10 }, { n: 'g₃, N0 = 3', f: 'g₃(x) = ½√(10 − x³), TOL = 0.001', g: g3, N: 3 }];
  const trace = ({ g, N }, TOL = .001) => { const S = []; let i = 1, p0 = 1.5, p = null; const add = (l, en, ar) => S.push({ l, i, p0, p, en, ar });
    add(0, 'Start: i = 1, and p0 = 1.5 is given.', 'البداية: العداد 1، وقيمة البداية 1.5.');
    while (true) {
      if (i > N) { add(1, `i = ${i} is more than N0 = ${N}: leave the loop.`, `العداد ${i} بقى أكبر من الحد ${N}: اخرج من اللفة.`); add(6, `Step 7: the method failed after ${N} iterations. The values may still be good, but they are <b>not close enough</b> yet.`, `الخطوة 7: رسالة فشل بعد ${N} خطوات. القيم ممكن تكون ماشية صح بس <b>لسه مش قريبة كفاية</b>.`); return S; }
      p = g(p0); const df = Math.abs(p - p0); add(2, `Round ${i}: p = g(${short(p0, 6)}) = <b>${short(p, 6)}</b>.`, `اللفة ${i}: القيمة الجديدة <b>${short(p, 6)}</b>.`);
      if (df < TOL) { add(3, `|p − p0| = ${short(df, 6)} is below 0.001: OUTPUT p = <b>${short(p, 6)}</b>, <b>stop</b>.`, `الفرق ${short(df, 6)} أصغر من 0.001: اطبع القيمة و<b>اقف</b>.`); return S; }
      add(3, `|p − p0| = ${short(df, 6)} is not below 0.001: go on.`, `الفرق ${short(df, 6)} لسه مش أصغر من 0.001: كمل.`); i++; p0 = p; add(5, `i becomes ${i}, and the new p becomes the <b>old</b> p0.`, `العداد بقى ${i}، والقيمة الجديدة بقت هي <b>القديمة</b>.`);
    } };
  function AlgoIn({ q, ar }) {
    const S = trace(q), [k, ctl] = useSteps(S.length, 2400), s = S[k], six = v => v == null ? '?' : short(v, 6);
    return html`<${React.Fragment}><div className="nuv6-w nuv6-tp" dir="ltr" style=${{ paddingTop: 0 }}><p className="nuv6-fm">${q.f}</p>
      <div className="nuv6-cd">${CODE.map((c, j) => html`<div key=${j} className=${j === s.l || (s.l === 5 && j === 4) ? 'nuv6-on' : ''}>${c}</div>`)}</div>
      <${Cells} n="4" items=${[['i', s.i], ['p0 (old)', six(s.p0)], ['p (new)', six(s.p), 'var(--pen)'], ['|p − p0|', s.p == null ? '?' : six(Math.abs(s.p - s.p0))]]} /></div>
      <${Cap} en=${s.en} ar=${s.ar} showAr=${ar} /><${Steps} i=${k} n=${S.length} ctl=${ctl} /></${React.Fragment}>`;
  }
  function Algo({ ar }) { const [k, setK] = useState(0); return html`<figure className="fig"><div className="nuv6-w nuv6-tp" dir="ltr"><${Chips} items=${AQ.map(q => q.n)} on=${k} pick=${setK} /></div><${AlgoIn} key=${k} q=${AQ[k]} ar=${ar} /></figure>`; }

  /* ── the cobweb beside its table: one component for every form of every equation ──
     form: { n: chip, f: formula, g, x0, w: graph window, t: ticks }   equation: { f, br: bracket of the wanted root (null = no real root), d: decimals, disc } */
  const ROWS = 8;
  function WebIn({ q, o, d, ar }) {
    const R = run(o.g, o.x0, d), { xs, kind } = R, bad = kind === 'undef', N = xs.length + (bad ? 1 : 0), [i, ctl] = useSteps(N, 1300), [z, setZ] = useState(false);
    const want = q.br ? root(q.f, q.br[0], q.br[1]) : null, p = kind === 'conv' ? R.p : want, other = kind === 'conv' && want != null && Math.abs(p - want) > 1e-6, last = i === N - 1;
    const n = Math.min(i, xs.length - 1), E = xs.map(x => p == null ? NaN : Math.abs(x - p)), sl = p == null ? NaN : slope(o.g, p), as = Math.abs(sl) < 1e-6 ? 0 : Math.abs(sl);
    const zoom = z && kind === 'conv' && n >= 2, r = zoom ? Math.max(1e-11, 1.35 * Math.max(E[n - 2], E[n - 1])) : 0, W = zoom ? [p - r, p + r] : o.w, g = win(W, W, [30, 5, 124, 124]), P = legs(xs.slice(0, n + 1), W[0]), from = Math.max(0, Math.min(i, N - 1) - ROWS + 1), rows = Array.from({ length: Math.min(ROWS, N) }, (_, j) => from + j);
    const nx = `x<sub>${n}</sub>`, SL = short(as, as < 1 ? 3 : 2);
    const why = p == null ? '' : as === 0 ? '|g′| = 0 at the root' : `|g′| = ${SL} at the root`;
    const say = !last ? [i === 0 ? `Start at x<sub>0</sub> = ${short(o.x0)}. Each step: to the curve, then across to y = x.` : `${nx} = g(x<sub>${n - 1}</sub>) = <b>${val(xs[n], d)}</b>.${E[n] > E[n - 1] ? ' The error <b>grew</b>.' : E[n] < E[n - 1] ? ' The error <b>shrank</b>.' : ''}`,
      i === 0 ? `ابدأ من ${bd(short(o.x0))}. كل خطوة: للمنحنى، وبعدين أفقي للخط ${bd('y = x')}.` : `القيمة رقم ${n} هي ${bd(val(xs[n], d))}.${E[n] > E[n - 1] ? ' الخطأ <b>كبر</b>.' : E[n] < E[n - 1] ? ' الخطأ <b>قل</b>.' : ''}`]
      : kind === 'conv' ? [`${other ? `Converges to <b>${val(p, d)}</b>, the <b>other</b> root` : `<b>Converges</b> to ${val(p, d)}`}: step ${n} repeats ${d} decimals. ${why}, below 1${as === 0 ? ': the best possible' : `: each error is about ${SL} of the last`}.`, `${other ? `وصل لـ ${bd(val(p, d))} وده الجذر <b>التاني</b>` : `<b>وصل</b> لـ ${bd(val(p, d))}`}: الأرقام ثبتت في الخطوة ${n}. حجم المشتقة عند الجذر ${SL} يعني أقل من 1${as === 0 ? '، وده أحسن رقم ممكن' : '، وده اللي بيتضرب فيه الخطأ كل خطوة تقريبا'}.`]
      : p == null ? ['The curve and the line <b>never meet</b>: there is no real root, so no form can converge.', 'المنحنى والخط <b>مش بيتقابلوا أبدا</b>: مفيش جذر حقيقي، فمفيش صورة هتوصل.']
      : bad ? [`<b>Stops:</b> x<sub>${n + 1}</sub> is not a real number. ${why}, above 1: the root pushes the steps away.`, `<b>وقف:</b> القيمة اللي بعدها مش رقم حقيقي. حجم المشتقة عند الجذر ${SL} يعني أكبر من 1، فالجذر بيزق الخطوات بعيد.`]
      : kind === 'div' ? [`<b>Diverges.</b> ${why}, above 1: near the root each step makes the error larger.`, `<b>بيبعد.</b> حجم المشتقة عند الجذر ${SL} يعني أكبر من 1: قرب الجذر كل خطوة بتكبر الخطأ.`]
      : [`<b>Never settles</b> on the root. ${why}, above 1: the root pushes the steps away.`, `<b>مش بيثبت</b> على الجذر. حجم المشتقة عنده ${SL} يعني أكبر من 1، فالجذر بيزق الخطوات بعيد.`];
    return html`<${React.Fragment}><div className="nuv6-w nuv6-tp" dir="ltr" style=${{ paddingTop: 0 }}><p className="nuv6-fm">${T(`<b>${o.f}</b>`)}</p>
      <div className=${'nuv6-two' + (d < 6 ? ' nuv6-nar' : '')}><div><svg className="nuv6-svg nuv6-sm" viewBox="0 0 164 148" role="img" aria-label=${`Cobweb of the iteration after ${n} steps`}>${zoom ? html`<g><path d="M30 5V129H154" className="nuv6-ax" /><text x="92" y="144" textAnchor="middle" className="nuv6-mu">zoom ×${T2((o.w[1] - o.w[0]) / (2 * r))}</text></g>` : html`<${Axes} g=${g} xt=${o.t} yt=${o.y || o.t} />`}
        <${Clip} g=${g}><path d=${g.path(id)} className="nuv6-dg" /><path d=${g.path(o.g)} className="nuv6-cv" /><path d=${g.poly(P)} className="nuv6-lg" />${n > 0 && html`<path d=${g.poly(P.slice(-3))} className="nuv6-now" />`}${p != null && html`<${Dot} g=${g} x=${p} y=${p} c="var(--ok)" />`}</${Clip}></svg>
        <div className="nuv6-lgd"><i style=${{ color: 'var(--nk)' }}>g(x)</i><i style=${{ color: 'var(--graphite)' }}>y = x</i><i style=${{ color: 'var(--ok)' }}>${p == null ? '' : 'root'}</i></div></div>
        <div className="nuv6-tb"><div><span>n</span><span>${T('x<sub>n</sub>')}</span></div>${rows.map(k => html`<div key=${k} className=${k === i ? 'nuv6-on' : ''}><span>${k}</span><span>${k <= i ? T(k < xs.length ? val(xs[k], d) : 'not real') : ''}</span></div>`)}</div></div>
      ${p == null ? html`<${Cells} n="2" items=${[['b² − 4ac', short(q.disc)], ['real roots', q.disc < 0 ? 'none' : 'yes', 'var(--pen)']]} />` : html`<${Cells} items=${[['|g′| at root', as === 0 ? '0' : short(as, 3), as < 1 ? 'var(--ok)' : 'var(--pen)'], ['error now', small(E[n])], ['error ÷ last', n && E[n - 1] > 1e-12 ? small(E[n] / E[n - 1]) : '…']]} />`}</div>
      <${Cap} en=${say[0]} ar=${say[1]} showAr=${ar} /><${Steps} i=${i} n=${N} ctl=${ctl}>${kind === 'conv' && html`<button className="fig-btn" aria-pressed=${String(z)} onClick=${() => setZ(!z)}>Zoom</button>`}</${Steps}></${React.Fragment}>`;
  }
  const T2 = v => v >= 1e4 ? '10' + String(Math.floor(Math.log10(v))).replace(/./g, c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]) : String(+v.toPrecision(2));

  /* section 9: one equation, five forms */
  const f5 = x => x ** 3 + 4 * x * x - 10;
  const FIVE = { f: f5, br: [1, 2], forms: [{ n: '(a)', f: 'g<sub>1</sub> = x − x³ − 4x² + 10', g: g1, x0: 1.5, w: [-2, 8], t: [0, 4, 8] }, { n: '(b)', f: 'g<sub>2</sub> = √(10/x − 4x)', g: g2, x0: 1.5, w: [0, 3.4], t: [0, 1, 2, 3] }, { n: '(c)', f: 'g<sub>3</sub> = ½√(10 − x³)', g: g3, x0: 1.5, w: [1.2, 1.55], t: [1.2, 1.5] }, { n: '(d)', f: 'g<sub>4</sub> = √(10/(4 + x))', g: g4, x0: 1.5, w: [1.2, 1.55], t: [1.2, 1.5] }, { n: '(e)', f: 'g<sub>5</sub> = x − f(x)/f′(x)', g: g5, x0: 1.5, w: [1.2, 1.55], t: [1.2, 1.5] }] };
  function Five({ ar }) { const [k, setK] = useState(2); return html`<figure className="fig"><div className="nuv6-w nuv6-tp" dir="ltr"><${Chips} items=${FIVE.forms.map(o => o.n)} on=${k} pick=${setK} /></div><${WebIn} key=${k} q=${FIVE} o=${FIVE.forms[k]} d=${9} ar=${ar} /></figure>`; }

  /* section 12: three forms of one equation, choose by the slope at the start */
  const f2 = x => 2 * x ** 3 - 2 * x - 5, cb = x => Math.cbrt(x + 2.5), cu = x => x ** 3 - 2.5;
  const CH = { f: f2, br: [1, 2], forms: [{ f: 'x = (x + 2.5)<sup>1/3</sup>', g: cb, x0: 1.5, w: [1.4, 1.7], t: [1.4, 1.6] }, { f: 'x = x³ − 2.5', g: cu, x0: 1.5, w: [-9, 3], t: [-8, -4, 0] }, { f: 'x = 5/(2x² − 2)', g: x => 5 / (2 * x * x - 2), x0: 1.5, w: [-9, 3], t: [-8, -4, 0] }] };
  function Choose({ ar }) { const [k, setK] = useState(0); return html`<figure className="fig"><div className="nuv6-w nuv6-tp" dir="ltr"><${Chips} items=${CH.forms.map((o, j) => `form ${j + 1}<br>|g′(1.5)| = ${short(Math.abs(slope(o.g, 1.5)), 2)}`)} on=${k} pick=${setK} /></div><${WebIn} key=${k} q=${CH} o=${CH.forms[k]} d=${4} ar=${ar} /></figure>`; }

  /* sections 13 and 14: the Sheet 4 equations, each with the form of the solution and a second form */
  const S1 = [
    { n: '1', e: 'x⁴ − x − 10 = 0', f: x => x ** 4 - x - 10, br: [1, 2], forms: [{ f: 'x = (x + 10)<sup>1/4</sup>', g: x => (x + 10) ** .25, x0: 1.5, w: [1.4, 2], t: [1.4, 1.7, 2] }, { f: 'x = x⁴ − 10', g: x => x ** 4 - 10, x0: 1.5, w: [-10, 5], t: [-10, -5, 0, 5] }] },
    { n: '2', e: 'x² − x − 2 = 0', f: x => x * x - x - 2, br: [1, 3], forms: [{ f: 'x = √(x + 2)', g: x => Math.sqrt(x + 2), x0: 1.5, w: [1.4, 2.1], t: [1.4, 1.7, 2] }, { f: 'x = x² − 2', g: x => x * x - 2, x0: 1.5, w: [-2.4, 2.4], t: [-2, 0, 2] }] },
    { n: '3', e: 'x² − 2x − 3 = 0', f: x => x * x - 2 * x - 3, br: [2, 4], forms: [{ f: 'x = √(2x + 3)', g: x => Math.sqrt(2 * x + 3), x0: 2.5, w: [2.4, 3.1], t: [2.4, 2.7, 3] }, { f: 'x = 3/(x − 2)', g: x => 3 / (x - 2), x0: 2.5, w: [-4, 7], t: [-4, 0, 3, 6] }] },
    { n: '4', e: 'x² − 2x + 3 = 0', f: x => x * x - 2 * x + 3, br: null, disc: 4 - 4 * 3, forms: [{ f: 'x = (x² + 3)/2', g: x => (x * x + 3) / 2, x0: 1, w: [0, 8], t: [0, 4, 8] }, { f: 'x = √(2x − 3)', g: x => Math.sqrt(2 * x - 3), x0: 3, w: [0, 4], t: [0, 2, 4] }] },
    { n: '5', e: 'x² − x − 1 = 0', f: x => x * x - x - 1, br: [1, 2], forms: [{ f: 'x = √(x + 1)', g: x => Math.sqrt(x + 1), x0: 1.5, w: [1.45, 1.7], t: [1.5, 1.6, 1.7] }, { f: 'x = x² − 1', g: x => x * x - 1, x0: 1.5, w: [-1.3, 1.8], t: [-1, 0, 1] }] }];
  const S2 = [
    { n: '1) 2x³ − 2x − 5 = 0', f: f2, br: [1, 2], forms: [{ f: 'x = ((2x + 5)/2)<sup>1/3</sup>', g: cb, x0: 1.5, w: [1.4, 1.7], t: [1.4, 1.6] }, { f: 'x = x³ − 2.5', g: cu, x0: 1.5, w: [-9, 3], t: [-8, -4, 0] }] },
    { n: '2) x³ + 2x + 1 = 0', f: x => x ** 3 + 2 * x + 1, br: [-1, 0], forms: [{ f: 'x = −1/(x² + 2)', g: x => -1 / (x * x + 2), x0: -.5, w: [-.52, -.42], t: [-.5, -.45], y: [-.5] }, { f: 'x = −(x³ + 1)/2', g: x => -(x ** 3 + 1) / 2, x0: -.5, w: [-.52, -.42], t: [-.5, -.45], y: [-.5] }] }];
  const sheet = L => function Sheet({ ar }) { const [k, setK] = useState(0), [j, setJ] = useState(0), q = L[k];
    return html`<figure className="fig"><div className="nuv6-w nuv6-tp" dir="ltr"><${Chips} items=${L.map(o => o.n)} on=${k} pick=${v => { setK(v); setJ(0); }} /><${Chips} items=${[q.br ? 'solution form' : 'one form', 'another form']} on=${j} pick=${setJ} />${q.e && html`<p className="nuv6-fm" style=${{ margin: 0 }}>${q.e}</p>`}</div><${WebIn} key=${k + '-' + j} q=${q} o=${q.forms[j]} d=${4} ar=${ar} /></figure>`; };

  /* ── section 10: a straight g with a slope m you choose: the error is multiplied by m at each step ── */
  function Slope({ ar }) {
    const [m, setM] = useState(-.7), G = x => m * x, xs = [1]; for (let k = 0; k < 10; k++) xs.push(G(xs[k])); const g = win([-1.35, 1.35], [-1.35, 1.35], [34, 4, 200, 156]), a = Math.abs(m), e = n => a ** n, P = legs(xs, 0);
    const en = a < 1e-9 ? 'Slope 0: the first step lands <b>on the root</b>. Newton has this slope at the root.' : a > .999 && a < 1.001 ? `Slope ${short(m)}: the error <b>never changes</b>. The theorem needs k below 1.` : `The error is multiplied by <b>${short(a)}</b> at each step: it ${a < 1 ? '<b>dies out</b>' : '<b>grows</b>'}${m < 0 ? ', jumping from side to side.' : ', always on one side.'}`;
    const arT = a < 1e-9 ? 'الميل صفر: أول خطوة بتنزل <b>على الجذر</b>. طريقة Newton ميلها كده عند الجذر.' : a > .999 && a < 1.001 ? `الميل ${bd(short(m))}: الخطأ <b>مش بيتغير</b>. النظرية عايزة رقم أقل من 1.` : `الخطأ بيتضرب في <b>${short(a)}</b> كل خطوة: ${a < 1 ? '<b>بيختفي</b>' : '<b>بيكبر</b>'}${m < 0 ? '، وبينط من ناحية للتانية.' : '، ودايما من ناحية واحدة.'}`;
    return html`<figure className="fig"><div className="fig-stage"><div className="nuv6-w" dir="ltr">
      <svg className="nuv6-svg" viewBox="0 0 268 166" role="img" aria-label=${`A straight line g with slope ${short(m)} and its cobweb`}><${Clip} g=${g}><path d=${g.poly([[-2, 0], [2, 0]])} className="nuv6-ax" style=${{ opacity: .45 }} /><path d=${g.path(id)} className="nuv6-dg" /><path d=${g.path(G)} className="nuv6-cv" /><path d=${g.poly(P)} className="nuv6-lg" /><${Dot} g=${g} x=${0} y=${0} c="var(--ok)" r=${5.5} /><${Dot} g=${g} x=${1} y=${0} c="var(--pen)" /></${Clip}>
        <text x=${g.X(1)} y=${g.Y(0) + 19} textAnchor="middle" className="nuv6-hl" style=${{ fill: 'var(--pen)' }}>start</text><text x=${g.X(0) + 10} y=${g.Y(0) + 19} className="nuv6-hl" style=${{ fill: 'var(--ok)' }}>p</text></svg>
      <${Cells} items=${[['error at start', '1'], ['after 5 steps', small(e(5)), a < 1 ? 'var(--ok)' : 'var(--pen)'], ['after 10 steps', small(e(10)), a < 1 ? 'var(--ok)' : 'var(--pen)']]} />
      <${Slide} label="slope g′" val=${short(m)} min=${-1.3} max=${1.3} step=${.1} v=${m} set=${v => setM(Math.round(v * 10) / 10)} /></div></div>
      <${Cap} en=${en} ar=${arT} showAr=${ar} /></figure>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'nu-6-cross': Cross, 'nu-6-box': Box, 'nu-6-walk': Walk, 'nu-6-algo': Algo, 'nu-6-five': Five, 'nu-6-slope': Slope, 'nu-6-choose': Choose, 'nu-6-sheet': sheet(S1), 'nu-6-sheet2': sheet(S2) });
})();

/* ── part L7 ── */
// Numerical Analysis visuals, Lecture 7 (Newton forward and backward interpolation): the difference table filled column by column with the forward or backward path put term by term into the formula
// beside the curve through the points (slides, sheets and exams), the census polynomial, the Weierstrass band, a table you can edit, the two names of one difference, forward against backward,
// the next value from right to left, and the polynomial growing one term at a time. Every difference, term and value is computed here from the x and y of the question; only those are typed in.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar, pop } = window.FIGKIT;
  const CSS = `
.nuv7-w{ --nk:var(--fig-k, var(--ink)); --ns:var(--fig-s, var(--ink)); max-width:440px; margin:0 auto; color:var(--ink); }
.nuv7-w.nuv7-wide{ max-width:660px; }
.nuv7-two{ display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1fr); gap:6px 14px; align-items:center; }
@media (max-width:700px){ .nuv7-two{ grid-template-columns:minmax(0,1fr); } }
.nuv7-svg{ display:block; width:100%; height:auto; max-width:440px !important; margin:0 auto; }
.nuv7-svg text{ fill:var(--ink); font:500 15px var(--body); font-variant-numeric:tabular-nums; }
.nuv7-svg text.nuv7-mu{ fill:var(--graphite); font-size:14.5px; }
.nuv7-svg text.nuv7-hl{ paint-order:stroke; stroke:var(--paper-2); stroke-width:4px; stroke-linejoin:round; font-weight:700; }
.nuv7-ax{ stroke:var(--graphite); stroke-width:1.3; fill:none; } .nuv7-gd{ stroke:var(--graphite); stroke-width:1.2; fill:none; stroke-dasharray:3 4; opacity:.8; }
.nuv7-cv{ stroke:var(--nk); stroke-width:3; fill:none; stroke-linejoin:round; } .nuv7-cr{ stroke:var(--pen); stroke-width:2.6; fill:none; stroke-linejoin:round; }
.nuv7-c0{ stroke:var(--graphite); stroke-width:1.8; fill:none; stroke-dasharray:5 5; } .nuv7-ot{ fill:var(--pen); opacity:.1; } .nuv7-bn{ fill:var(--nk); opacity:.2; }
.nuv7-t{ width:100%; border-collapse:collapse; font:500 12px/1.3 var(--body); font-variant-numeric:tabular-nums; background:var(--paper); }
.nuv7-t th, .nuv7-t td{ border:1px solid var(--line); padding:2px 1px; text-align:center; white-space:nowrap; height:19px; }
.nuv7-t th{ font-weight:700; font-size:12px; background:color-mix(in srgb, var(--nk) 13%, var(--paper)); } .nuv7-t td.nuv7-x{ color:var(--graphite); }
.nuv7-t td.nuv7-f{ background:color-mix(in srgb, var(--nk) 20%, var(--paper)); font-weight:700; } .nuv7-t td.nuv7-b{ background:color-mix(in srgb, var(--pen) 17%, var(--paper)); font-weight:700; }
.nuv7-t td.nuv7-on{ box-shadow:inset 0 0 0 2px var(--ink); } .nuv7-t td.nuv7-nw{ color:var(--ok); font-weight:700; }
.nuv7-u{ margin:2px 0 0; font-size:12px; line-height:1.3; text-align:center; color:var(--graphite); }
.nuv7-fm{ margin:6px 0 0; text-align:center; font-size:13.5px; line-height:1.4; min-height:82px; font-variant-numeric:tabular-nums; }
.nuv7-fm > div + div{ margin-top:3px; } .nuv7-fm b{ color:var(--nk); } .nuv7-red .nuv7-fm b{ color:var(--pen); }
.nuv7-fr{ display:inline-grid; vertical-align:middle; text-align:center; line-height:1.2; margin:0 2px; } .nuv7-fr > span + span{ border-top:1.3px solid currentColor; }
.nuv7-n{ white-space:nowrap; }
.nuv7-sl{ display:block; width:100%; min-height:36px; margin:0 0 7px; padding:4px 8px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); font:600 13.5px/1.3 var(--body); }
.nuv7-ch{ display:flex; gap:5px; margin:0 0 8px; } .nuv7-ch button{ flex:1 1 0; min-width:0; font:600 12.8px/1.2 var(--body); min-height:36px; padding:3px 2px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.nuv7-ch button[aria-pressed="true"]{ background:var(--ns); border-color:transparent; color:#fff; }
.nuv7-rg{ display:grid; grid-template-columns:1fr auto; gap:0 10px; align-items:center; margin:6px 0 0; font-size:13.8px; line-height:1.3; } .nuv7-rg input{ grid-column:1 / -1; width:100%; margin:0; min-height:28px; accent-color:var(--ns); }
.nuv7-cs{ display:grid; gap:5px; margin-top:7px; } .nuv7-cs > div{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:3px 2px; text-align:center; font-size:12.5px; line-height:1.3; } .nuv7-cs b{ display:block; font-size:14px; font-variant-numeric:tabular-nums; }
.nuv7-st{ display:grid; grid-template-columns:36px repeat(4, minmax(0,1fr)); gap:0 5px; grid-auto-rows:21px; font-size:13px; font-variant-numeric:tabular-nums; } .nuv7-st > span{ display:grid; place-items:center; color:var(--graphite); } .nuv7-st > span.nuv7-h{ color:var(--ink); font-weight:700; }
.nuv7-st button{ align-self:center; height:37px; min-width:0; padding:0 1px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); font:600 13.5px/1 var(--body); font-variant-numeric:tabular-nums; cursor:pointer; }
.nuv7-st button.nuv7-f{ background:color-mix(in srgb, var(--nk) 24%, var(--paper)); } .nuv7-st button.nuv7-b{ background:color-mix(in srgb, var(--pen) 20%, var(--paper)); } .nuv7-st button.nuv7-pa{ border-color:var(--ok); border-width:2.5px; } .nuv7-st button[aria-pressed="true"]{ border-color:var(--ink); border-width:2.5px; }
.nuv7-pm{ display:flex; align-items:center; justify-content:center; gap:3px; } .nuv7-pm button{ width:32px; height:32px; padding:0; border-radius:7px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); font:700 16px/1 var(--body); cursor:pointer; } .nuv7-pm b{ min-width:26px; }
`;
  if (!document.getElementById('nuv7-css')) { const s = document.createElement('style'); s.id = 'nuv7-css'; s.textContent = CSS; document.head.appendChild(s); }
  const T = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;

  /* numbers: rounded to d decimals, no trailing zeros, a real minus sign; exact = nothing was cut */
  const cl = v => +v.toFixed(11) || 0;
  const num = (v, d = 6) => { const r = +v.toFixed(d) || 0; return r.toFixed(d).replace(/\.?0+$/, m => m[0] === '.' ? '' : d ? '' : m).replace('-', '−'); };
  // a term too small for d decimals keeps two digits
  const sm = (v, d) => v && Math.abs(v) < 10 ** (1 - d) ? num(v, Math.min(12, 1 - Math.floor(Math.log10(Math.abs(v))))) : num(v, d);
  const eq = (v, d = 6) => Math.abs(v - +v.toFixed(d)) < 1e-11 ? '=' : '≈';
  const par = s => s[0] === '−' ? `(${s})` : s;
  const fr = (a, b) => `<span class="nuv7-fr"><span>${a}</span><span>${b}</span></span>`;
  const nw = s => `<span class="nuv7-n">${s}</span>`;
  const sup = k => k > 1 ? `<sup>${k}</sup>` : '';
  const FACT = [1, 1, 2, 6, 24, 120, 720, 5040];

  /* the method, written once: all the differences, then one term after the other */
  const diffs = y => { const D = [y]; while (D[D.length - 1].length > 1) { const c = D[D.length - 1]; D.push(c.slice(1).map((v, i) => cl(v - c[i]))); } while (D.length > 2 && D[D.length - 1].every(v => v === 0)) D.pop(); return D; };
  const terms = (D, p, back) => D.map((c, k) => { let q = 1; const f = []; for (let j = 0; j < k; j++) { const g = back ? p + j : p - j; f.push(g); q *= g; } const d = back ? c[c.length - 1] : c[0]; return { k, d, f, v: q / FACT[k] * d }; });
  const setup = P => { const D = diffs(P.y), n = P.x.length - 1, h = cl(P.x[1] - P.x[0]), s = P.back ? P.x[n] : P.x[0], p = cl((P.at - s) / h), t = terms(D, p, P.back); return { D, n, h, s, p, t, m: D.length - 1 }; };
  // the polynomial with the first k + 1 terms, as a function of x
  const partial = (P, S, k) => x => terms(S.D, (x - S.s) / S.h, P.back).slice(0, k + 1).reduce((a, r) => a + r.v, 0);

  /* a graph window */
  const win = ([x0, x1], [y0, y1], [l, t, w, h]) => { const X = x => l + (x - x0) / (x1 - x0) * w, Y = y => t + h - (y - y0) / (y1 - y0) * h;
    const path = (f, a = x0, b = x1) => { let d = ''; for (let k = 0; k <= 120; k++) { const x = a + (b - a) * k / 120; d += (k ? 'L' : 'M') + X(x).toFixed(2) + ' ' + Math.max(-1500, Math.min(1500, Y(f(x)))).toFixed(2); } return d; };
    return { X, Y, path, box: [l, t, w, h], x0, x1, y0, y1 }; };
  const Clip = ({ g, children }) => html`<svg x=${g.box[0]} y=${g.box[1]} width=${g.box[2]} height=${g.box[3]} viewBox=${g.box.join(' ')} overflow="hidden">${children}</svg>`;
  const Dot = ({ g, x, y, c = 'var(--ink)', r = 4.5 }) => html`<circle cx=${g.X(x)} cy=${g.Y(y)} r=${r} fill=${c} stroke="var(--paper)" strokeWidth="1.8" />`;
  const svg = (h, label, body) => html`<svg className="nuv7-svg" viewBox=${`0 0 300 ${h}`} role="img" aria-label=${label}>${body}</svg>`;
  const Chips = ({ items, on, pick }) => html`<div className="nuv7-ch">${items.map((s, j) => html`<button key=${j} aria-pressed=${String(on === j)} onClick=${() => pick(j)}>${T(s)}</button>`)}</div>`;
  const Slide = ({ label, val, min, max, step, v, set }) => html`<label className="nuv7-rg"><span>${T(label)}</span><b>${val}</b><input type="range" min=${min} max=${max} step=${step} value=${v} onInput=${e => set(+e.target.value)} onChange=${() => {}} aria-label=${label.replace(/<[^>]+>/g, '')} /></label>`;
  const Cells = ({ items }) => html`<div className="nuv7-cs" style=${{ gridTemplateColumns: `repeat(${items.length}, minmax(0,1fr))` }}>${items.map((c, j) => html`<div key=${j} style=${c[2] ? { borderColor: c[2] } : {}}>${T(c[0])}<b>${c[1]}</b></div>`)}</div>`;

  /* ── the main one (sections 7 and 13): the table column by column, its path, the formula term by term, and the curve ── */
  const EX = [1, 2, 3, 4], EY = [5, 2, 6, 3], CX = [0, .2, .4, .6, .8], CY = [1, .808, .664, .616, .712], FX = [20, 25, 30, 35, 40, 45], FY = [354, 332, 291, 260, 231, 204];
  const TX = [.7, .72, .74, .76, .78], TY = [.84229, .87707, .91309, .95045, .98926], Z = [0, 1, 2, 3], ZY = [1, 2, 1, 10];
  // n: label, x, y, at: the wanted x, back: backward formula, u: differences shown in units of 10^-u, d: decimals written
  const MAIN = [
    { n: 'Example 1 and finals: f(1.1)', x: EX, y: EY, at: 1.1 },
    { n: 'Example 1 and finals: f(3.5)', x: EX, y: EY, at: 3.5, back: 1 },
    { n: 'Finals: f(0.1)', x: CX, y: CY, at: .1 },
    { n: 'Finals: f(0.7)', x: CX, y: CY, at: .7, back: 1 },
    { n: 'Finals: f(22)', x: FX, y: FY, at: 22 },
    { n: 'Final and Sheet 6: f(4)', x: Z, y: ZY, at: 4, back: 1 },
    { n: 'Solved exercise: f(0.3)', x: [...CX, 1], y: [...CY, 1], at: .3 },
    { n: 'Solved exercise: f(1.1)', x: [...CX, 1], y: [...CY, 1], at: 1.1, back: 1 },
    { n: 'Example 3: x = 0.0045', x: [0, .001, .002, .003, .004, .005], y: [1.121, 1.123, 1.1255, 1.127, 1.128, 1.1285], at: .0045, u: 4, d: 8 },
    { n: 'Example 4: tan 0.71', x: TX, y: TY, at: .71, u: 5, d: 6 },
    { n: 'Example 4: tan 0.8', x: TX, y: TY, at: .8, back: 1, u: 5, d: 5 }];
  const SX = [1, 2, 3, 4], SY = [6, 11, 18, 27], PX = [1971, 1981, 1991, 2001, 2011], PY = [46, 66, 81, 93, 101], HX = [100, 150, 200, 250, 300, 350, 400], HY = [10.63, 13.03, 15.04, 16.81, 18.42, 19.9, 21.27];
  const OX = [10, 20, 30, 40, 50, 60, 70, 80], OY = [.9848, .9397, .866, .766, .6428, .5, .342, .1737], VX = [1.7, 1.8, 1.9, 2, 2.1, 2.2, 2.3], VY = [5.474, 6.05, 6.686, 7.389, 8.166, 9.025, 9.974];
  const SHEETS = [
    { n: 'Sheet 5, Q1: f(1.4)', x: SX, y: SY, at: 1.4 },
    { n: 'Sheet 5, Q1: f(0.9)', x: SX, y: SY, at: .9 },
    { n: 'Sheet 5, Q2: marks below 45 ‡', x: [40, 50, 60, 70, 80], y: [31, 73, 124, 159, 190], at: 45, d: 4 },
    { n: 'Sheet 5, Q3: f(0.5)', x: Z, y: [5, 6, 3, 14], at: .5 },
    { n: 'Sheet 5, Q4: year 1974', x: PX, y: PY, at: 1974, d: 4 },
    { n: 'Sheet 5, Q4: year 2005', x: PX, y: PY, at: 2005, back: 1, d: 4 },
    { n: 'Sheet 5, Q5: f(2.8)', x: Z, y: ZY, at: 2.8, back: 1 },
    { n: 'Sheet 5, Q5: f(3.5)', x: Z, y: ZY, at: 3.5, back: 1 },
    { n: 'Sheet 5, Q6: cos 22°', x: OX, y: OY, at: 22, u: 4, d: 5 },
    { n: 'Sheet 5, Q6: cos 73°', x: OX, y: OY, at: 73, back: 1, u: 4, d: 5 },
    { n: 'Sheet 6, Q1: y(160)', x: HX, y: HY, at: 160, u: 2, d: 4 },
    { n: 'Sheet 6, Q1: y(410)', x: HX, y: HY, at: 410, back: 1, u: 2, d: 4 },
    { n: 'Sheet 6, Q5: f(0.6)', x: [.1, .3, .5, .7, .9, 1.1, 1.3], y: [.003, .067, .148, .248, .37, .518, .697], at: .6 },
    { n: 'Sheet 6, Q6: f(12)', x: [4, 6, 8, 10], y: [1, 3, 8, 16], at: 12, back: 1 },
    { n: 'Sheet 6, Q7: x = 1.85', x: VX, y: VY, at: 1.85, u: 3, d: 5 },
    { n: 'Sheet 6, Q7: x = 2.4', x: VX, y: VY, at: 2.4, back: 1, u: 3, d: 5 }];

  // one difference table: cols = how many difference columns are filled, path = highlight, on = the entry the formula is using now
  const Table = ({ P, S, cols, path, on }) => { const g = P.back ? '∇' : 'Δ', u = P.u ? 10 ** P.u : 1, c = P.back ? 'nuv7-b' : 'nuv7-f';
    return html`<div><table className="nuv7-t"><thead><tr><th>x</th><th>y</th>${S.D.slice(1).map((_, k) => html`<th key=${k}>${T(g + sup(k + 1))}</th>`)}</tr></thead><tbody>
      ${P.x.map((x, i) => html`<tr key=${i}><td className="nuv7-x">${num(x)}</td>${S.D.map((col, k) => { const last = P.back ? i === col.length - 1 : i === 0, cls = (path && last ? c + (on === k ? ' nuv7-on' : '') : !path && k && k === cols ? 'nuv7-nw' : '');
        return html`<td key=${k} className=${cls}>${i < col.length && k <= cols ? num(k ? col[i] * u : col[i], 7) : ''}</td>`; })}</tr>`)}</tbody></table>
      ${P.u ? html`<p className="nuv7-u">differences in units of ${num(1 / u, 7)}</p>` : null}</div>`; };

  function Graph({ P, S, k, done }) {
    const lo = Math.min(P.at, ...P.x), hi = Math.max(P.at, ...P.x), m = (hi - lo) * .06, full = partial(P, S, S.m);
    let a = Infinity, b = -Infinity; for (let i = 0; i <= 80; i++) { const v = full(lo + (hi - lo) * i / 80); a = Math.min(a, v); b = Math.max(b, v); } a = Math.min(a, ...P.y); b = Math.max(b, ...P.y);
    const e = (b - a) * .12, g = win([lo - m, hi + m], [a - e, b + e], [6, 4, 288, 84]), now = k < 0 ? null : partial(P, S, k), v = now && now(P.at), c = P.back ? 'var(--pen)' : 'var(--nk)', out = P.at > P.x[S.n] || P.at < P.x[0];
    const ax = Math.max(26, Math.min(274, g.X(P.at))), near = x => Math.abs(g.X(x) - ax) < 42;
    return svg(108, `The points and the curve with ${Math.max(0, k) + 1} terms`, html`
      <path d=${`M6 88H294`} className="nuv7-ax" /><path d=${`M${g.X(P.at)} 4V88`} className="nuv7-gd" />
      <${Clip} g=${g}>${now && k < S.m ? html`<path d=${g.path(full)} className="nuv7-c0" />` : null}${now ? html`<path d=${g.path(now)} className=${P.back ? 'nuv7-cr' : 'nuv7-cv'} />` : null}
        ${P.x.map((x, i) => html`<${Dot} key=${i} g=${g} x=${x} y=${P.y[i]} />`)}${now ? html`<${Dot} g=${g} x=${P.at} y=${v} c=${c} r=${6} />` : null}</${Clip}>
      ${[P.x[0], P.x[S.n]].filter(x => !near(x)).map((x, i) => html`<text key=${i} x=${Math.max(18, Math.min(282, g.X(x)))} y="104" textAnchor="middle" className="nuv7-mu">${num(x)}</text>`)}
      <text x=${ax} y="104" textAnchor="middle" style=${{ fill: c, fontWeight: 700 }}>${num(P.at)}</text>`);
  }

  // the text of one term: symbols, then numbers, then its value
  const termText = (P, r) => { const d = P.d || 6, g = (P.back ? '∇' : 'Δ') + sup(r.k), y = P.back ? 'y<sub>n</sub>' : 'y<sub>0</sub>', o = P.back ? '+' : '−', D = par(num(r.d, 7));
    if (r.k === 1) return `p ${g}${y} = ${nw(par(num(r.f[0])) + '(' + num(r.d, 7) + ')')} ${nw(eq(r.v, d) + ` <b>${sm(r.v, d)}</b>`)}`;
    const N = r.f.map((f, i) => i ? `(${num(f)})` : par(num(f))).join('');
    return `${fr('p(p' + o + '1)' + (r.k > 2 ? '…' : ''), r.k + '!')}${g}${y} = ${fr(N, FACT[r.k])}${nw((D[0] === '(' ? D : '(' + D + ')') + ' ' + eq(r.v, d) + ` <b>${sm(r.v, d)}</b>`)}`; };
  const sumText = (P, t) => { const d = P.d || 6, s = t.reduce((a, r) => a + r.v, 0), ap = t.some(r => eq(r.v, d) === '≈') || eq(s, d) === '≈' ? '≈' : '=';
    return t.map((r, i) => nw((i ? r.v < 0 ? '− ' : '+ ' : r.v < 0 ? '−' : '') + (i ? sm : num)(Math.abs(r.v), i ? d : 7))).join(' ') + (t.length > 1 ? ' ' + nw(`${ap} <b>${num(s, d)}</b>`) : ''); };

  function NewtonIn({ P, ar }) {
    const S = setup(P), g = P.back ? '∇' : 'Δ', at = num(P.at), out = P.at > P.x[S.n] || P.at < P.x[0], N = v => `<bdi dir="ltr">${v}</bdi>`;
    const steps = [{ en: `<b>The points.</b> Equal steps: h = ${num(S.h)}, so Newton is allowed.`, ar: `<b>النقط.</b> المسافات متساوية و h بـ ${N(num(S.h))}، يبقى Newton ينفع.` },
      ...Array.from({ length: S.m }, (_, k) => ({ en: `<b>Column ${k + 1}:</b> lower minus upper: ${num(S.D[k][1], 7)} − ${par(num(S.D[k][0], 7))} = ${num(S.D[k + 1][0], 7)}${S.D[k + 1].length > 1 ? ', and so on' : ''}.${k + 1 === S.m && S.D[k + 1].length > 1 ? ' <b>Constant:</b> stop here.' : ''}`,
        ar: `<b>العمود ${k + 1}:</b> اللي تحت ناقص اللي فوق: ${N(`${num(S.D[k][1], 7)} − ${par(num(S.D[k][0], 7))} = ${num(S.D[k + 1][0], 7)}`)}.${k + 1 === S.m && S.D[k + 1].length > 1 ? ' <b>ثابت:</b> نقف هنا.' : ''}` })),
      { en: P.back ? `${at} is near the <b>end</b>: backward, the <b>last</b> number of each column.${out ? ' (After the table: p is positive.)' : ' p is negative.'}` : `${at} is ${P.at < P.x[0] ? '<b>before</b> the table' : S.p > S.n / 2 ? 'near the end, but the question <b>asks</b> for forward' : 'near the <b>beginning</b>'}: forward, the <b>top</b> row.`,
        ar: P.back ? `القيمة ${N(at)} قريبة من <b>الآخر</b>: قانون backward و<b>آخر</b> رقم في كل عمود.${out ? ' (بعد الجدول فالـ p موجبة.)' : ' والـ p سالبة.'}` : `القيمة ${N(at)} ${P.at < P.x[0] ? '<b>قبل</b> الجدول' : S.p > S.n / 2 ? 'قريبة من الآخر، بس السؤال <b>طالب</b> forward' : 'قريبة من <b>الأول</b>'}: قانون forward و<b>أول صف</b>.` },
      ...S.t.slice(1).map(r => ({ en: r.k === S.m ? `<b>Last term</b>: the curve passes through ${S.m === S.n ? 'every point' : 'every point (the next differences are 0)'}. Answer: <b>${num(S.t.reduce((a, q) => a + q.v, 0), P.d || 6)}</b>.` : `<b>Term ${r.k + 1}:</b> now the curve passes through ${r.k + 1} points${P.back ? ', counted from the end' : ''}.`,
        ar: r.k === S.m ? `<b>آخر حد</b>: المنحنى بقى معدّي على كل النقط. الناتج <b>${N(num(S.t.reduce((a, q) => a + q.v, 0), P.d || 6))}</b>.` : `<b>الحد رقم ${r.k + 1}:</b> المنحنى معدّي دلوقتي على ${r.k + 1} نقط${P.back ? ' من الآخر' : ''}.` }))];
    const [i, ctl] = useSteps(steps.length, 3400), cols = Math.min(i, S.m), k = i - S.m - 1, r = k > 0 ? S.t[k] : null;
    return html`<div className="fig-stage" style=${{ paddingTop: 0 }}><div className=${'nuv7-w nuv7-wide' + (P.back ? ' nuv7-red' : '')} dir="ltr">
        <div className="nuv7-two"><${Table} P=${P} S=${S} cols=${cols} path=${k >= 0} on=${Math.max(0, k)} /><${Graph} P=${P} S=${S} k=${k} /></div>
        <div className="nuv7-fm">${k < 0 ? html`<div>${T(i ? `${g}${sup(i)}y = lower − upper` : `h = ${num(P.x[1])} − ${num(P.x[0])} = <b>${num(S.h)}</b>`)}</div>` : html`<div>${T(r ? termText(P, r) : `p = ${fr(P.back ? 'x − x<sub>n</sub>' : 'x − x<sub>0</sub>', 'h')} = ${fr(`${num(P.at)} − ${par(num(S.s))}`, num(S.h))} = <b>${num(S.p)}</b>`)}</div><div>${T(sumText(P, S.t.slice(0, k + 1)))}</div>`}</div></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} />`;
  }
  const newton = L => function Newton({ ar }) { const [j, setJ] = useState(0);
    return html`<figure className="fig"><div className="fig-stage" style=${{ paddingBottom: 0 }}><div className="nuv7-w nuv7-wide" dir="ltr"><select className="nuv7-sl" aria-label="Choose the question" value=${j} onChange=${e => setJ(+e.target.value)}>${L.map((P, m) => html`<option key=${m} value=${m}>${P.n}</option>`)}</select></div></div><${NewtonIn} key=${j} P=${L[j]} ar=${ar} /></figure>`; };

  /* ── section 0: the census, the polynomial of degree 5 inside and outside the table ── */
  const US = { x: [1950, 1960, 1970, 1980, 1990, 2000], y: [151326, 179323, 203302, 226542, 249633, 281422] };
  const comma = v => String(Math.round(v)).replace('-', '−').replace(/\B(?=(\d{3})+$)/g, ',');
  function Census({ ar }) {
    const [yr, setYr] = useState(1975), S = setup({ ...US, at: yr }), f = partial(US, S, S.m), v = f(yr), out = yr < 1950 || yr > 2000, g = win([1937, 2023], [90, 540], [40, 6, 252, 150]), m = x => f(x) / 1000;
    const row = US.x.indexOf(yr);
    return html`<figure className="fig"><div className="fig-stage"><div className="nuv7-w" dir="ltr">
      ${svg(178, `Population of the United States: six points and the polynomial, estimate for ${yr}`, html`
        <rect x=${g.X(1937)} y="6" width=${g.X(1950) - g.X(1937)} height="150" className="nuv7-ot" /><rect x=${g.X(2000)} y="6" width=${g.X(2023) - g.X(2000)} height="150" className="nuv7-ot" />
        <path d="M40 6V156H292" className="nuv7-ax" />${[100, 200, 300, 400, 500].map(q => html`<g key=${q}><path d=${`M36 ${g.Y(q)}h8`} className="nuv7-ax" /><text x="33" y=${g.Y(q) + 5} textAnchor="end" className="nuv7-mu">${q}</text></g>`)}
        ${[1950, 1975, 2000].map(q => html`<text key=${q} x=${g.X(q)} y="174" textAnchor="middle" className="nuv7-mu">${q}</text>`)}
        <${Clip} g=${g}><path d=${g.path(m)} className="nuv7-cv" /><path d=${g.path(m, 2000, 2023)} className="nuv7-cr" /><path d=${g.path(m, 1937, 1950)} className="nuv7-cr" /><path d=${`M${g.X(yr)} 6V156`} className="nuv7-gd" />
          ${US.x.map((x, i) => html`<${Dot} key=${i} g=${g} x=${x} y=${US.y[i] / 1000} />`)}<${Dot} g=${g} x=${yr} y=${v / 1000} c=${out ? 'var(--pen)' : 'var(--ok)'} r=${6.5} /></${Clip}>`)}
      <${Cells} items=${[['year', yr], ['thousands', comma(v), out ? 'var(--pen)' : 'var(--ok)'], ['this is', row >= 0 ? 'in the table' : out ? 'extrapolation' : 'interpolation']]} />
      <${Slide} label="Move the year" val=${yr} min=${1940} max=${2020} step=${1} v=${yr} set=${setYr} /></div></div>
      <${Cap} en=${yr === 2020 ? '2020: the polynomial says 513 million, the real number was about 331 million ‡. <b>Do not trust it far outside.</b>' : out ? 'Red = <b>outside</b> the table. The curve runs away quickly.' : 'Vertical axis in <b>millions</b>. Between the points the curve gives sensible values.'}
        ar=${yr === 2020 ? 'سنة 2020 المنحنى بيقول 513 مليون، والحقيقي كان حوالي 331 مليون ‡. <b>ما تصدقوش بعيد عن الجدول.</b>' : out ? 'الأحمر يعني <b>بره</b> الجدول، والمنحنى بيهرب بسرعة.' : 'المحور الرأسي <b>بالمليون</b>. بين النقط القيم منطقية.'} showAr=${ar} /></figure>`;
  }

  /* ── section 2: the Weierstrass band; the lowest degree that fits is searched for here ── */
  const wf = x => 1 + .55 * Math.sin(3.4 * x) + .7 * Math.abs(x - .55) - .25 * x, WN = 61;
  const cheb = n => { const N = n + 1, c = Array.from({ length: N }, (_, j) => { let s = 0; for (let i = 0; i < N; i++) { const t = Math.PI * (i + .5) / N; s += wf(1 + Math.cos(t)) * Math.cos(j * t); } return s * 2 / N; });
    return x => { const t = x - 1; let b1 = 0, b2 = 0; for (let j = n; j > 0; j--) { const b = 2 * t * b1 - b2 + c[j]; b2 = b1; b1 = b; } return t * b1 - b2 + c[0] / 2; }; };
  const far = q => { let m = 0; for (let i = 0; i <= 600; i++) { const x = i / 300; m = Math.max(m, Math.abs(q(x) - wf(x))); } return m; };
  let WE = null; const errs = () => WE || (WE = Array.from({ length: WN }, (_, n) => far(cheb(n))));
  const EPS = [.4, .3, .2, .15, .1, .07, .05, .03, .02];
  function Band({ ar }) {
    const [j, setJ] = useState(2), eps = EPS[j], E = errs(), n = E.findIndex(e => e < eps), q = cheb(n), g = win([-.06, 2.06], [.2, 2.35], [8, 4, 284, 150]);
    const band = g.path(x => wf(x) + eps, 0, 2) + Array.from({ length: 121 }, (_, i) => { const x = 2 - i / 60; return 'L' + g.X(x).toFixed(1) + ' ' + g.Y(wf(x) - eps).toFixed(1); }).join('') + 'Z';
    return html`<figure className="fig"><div className="fig-stage"><div className="nuv7-w" dir="ltr">
      ${svg(174, `A band of half width ${eps} around f and a polynomial of degree ${n} inside it`, html`
        <path d=${band} className="nuv7-bn" /><path d=${g.path(x => wf(x) + eps, 0, 2)} className="nuv7-c0" /><path d=${g.path(x => wf(x) - eps, 0, 2)} className="nuv7-c0" />
        <path d="M8 154H292" className="nuv7-ax" /><path d=${`M${g.X(0)} 150v8M${g.X(2)} 150v8`} className="nuv7-ax" /><text x=${g.X(0)} y="172" textAnchor="middle">a</text><text x=${g.X(2)} y="172" textAnchor="middle">b</text>
        <path d=${g.path(wf, 0, 2)} className="nuv7-cv" /><path d=${g.path(q, 0, 2)} className="nuv7-cr" />
        <text x="288" y="20" textAnchor="end" className="nuv7-hl" style=${{ fill: 'var(--nk)' }}>f(x)</text><text x="240" y="20" textAnchor="end" className="nuv7-hl" style=${{ fill: 'var(--pen)' }}>P(x)</text>`)}
      <${Cells} items=${[['band: f(x) ± ε', 'ε = ' + num(eps)], ['degree of P', n, 'var(--pen)'], ['largest |f − P|', num(E[n], 3)]]} />
      <${Slide} label="Make the band thinner" val=${'ε = ' + num(eps)} min=${0} max=${EPS.length - 1} step=${1} v=${j} set=${setJ} /></div></div>
      <${Cap} en="A thinner band needs a <b>higher degree</b>, but a polynomial that stays inside always exists. (Our own curve f.)" ar="كل ما الشريط يضيق الدرجة <b>بتعلى</b>، بس دايمًا فيه polynomial جوه الشريط. (المنحنى من عندنا.)" showAr=${ar} /></figure>`;
  }

  /* ── section 3: change y and watch every column; a constant column gives the degree ── */
  const FP = [{ n: 'x²', y: [0, 1, 4, 9, 16] }, { n: 'x³', y: [0, 1, 8, 27, 64] }, { n: '2x + 1', y: [1, 3, 5, 7, 9] }];
  const nth = ['first', 'second', 'third', 'fourth'], nthA = ['الأولى', 'التانية', 'التالتة', 'الرابعة'];
  function Fill({ ar }) {
    const [y, setY] = useState(FP[0].y), D = [y]; while (D[D.length - 1].length > 1) { const c = D[D.length - 1]; D.push(c.slice(1).map((v, i) => v - c[i])); }
    const on = FP.findIndex(p => p.y.every((v, i) => v === y[i])), deg = D.findIndex(c => c.every(v => v === c[0])), real = deg === 4 && D[4][0] !== 0;
    return html`<figure className="fig"><div className="fig-stage"><div className="nuv7-w" dir="ltr">
      <${Chips} items=${FP.map(p => p.n)} on=${on} pick=${j => setY(FP[j].y)} />
      <table className="nuv7-t"><thead><tr><th>x</th><th>y (change it)</th>${[1, 2, 3, 4].map(k => html`<th key=${k}>${T('Δ' + sup(k))}</th>`)}</tr></thead><tbody>
        ${y.map((v, i) => html`<tr key=${i}><td className="nuv7-x">${i}</td><td><span className="nuv7-pm"><button aria-label=${`Lower y at x = ${i}`} onClick=${() => setY(y.map((q, j) => j === i ? Math.max(-99, q - 1) : q))}>−</button><b>${num(v)}</b><button aria-label=${`Raise y at x = ${i}`} onClick=${() => setY(y.map((q, j) => j === i ? Math.min(99, q + 1) : q))}>+</button></span></td>
          ${[1, 2, 3, 4].map(k => html`<td key=${k} className=${k === deg && !real && i < D[k].length ? 'nuv7-f' : ''}>${i < D[k].length ? num(D[k][i]) : ''}</td>`)}</tr>`)}</tbody></table></div></div>
      <${Cap} en=${deg === 0 ? 'All the y values are equal: a constant.' : real ? 'No constant column before the last one: the five points need <b>degree 4</b>. One wrong y disturbs every column.' : `The <b>${nth[deg - 1]}</b> differences are constant: the points fit a polynomial of <b>degree ${deg}</b>. Now change one y by 1.`}
        ar=${deg === 0 ? 'كل قيم y متساوية: ثابت.' : real ? 'مفيش عمود ثابت قبل الأخير: الخمس نقط محتاجين <b>درجة 4</b>. وغلطة في y واحدة بتبوظ كل الأعمدة.' : `الفروق <b>${nthA[deg - 1]}</b> ثابتة: النقط على polynomial <b>درجته ${deg}</b>. جرّب تغير y واحدة بـ 1.`} showAr=${ar} /></figure>`;
  }

  /* ── section 4: tap a difference: where it comes from and its two names ── */
  function Names({ ar }) {
    const D = diffs(EY), [c, setC] = useState([2, 0]), [k, i] = c, v = D[k][i], sb = q => `<sub>${q}</sub>`, up = i === 0, low = i === D[k].length - 1;
    const isP = (a, b) => k > 0 && a === k - 1 && (b === i || b === i + 1);
    const full = k === 1 ? `y${sb(i + 1)} − y${sb(i)}` : k === 2 ? `y${sb(i + 2)} − 2y${sb(i + 1)} + y${sb(i)}` : `y${sb(3)} − 3y${sb(2)} + 3y${sb(1)} − y${sb(0)}`;
    return html`<figure className="fig"><div className="fig-stage"><div className="nuv7-w" dir="ltr">
      <div className="nuv7-st"><span className="nuv7-h" style=${{ gridRow: 1, gridColumn: 1 }}>x</span>${['y', '1st', '2nd', '3rd'].map((h, q) => html`<span key=${h} className="nuv7-h" style=${{ gridRow: 1, gridColumn: q + 2 }}>${h}</span>`)}
        ${EX.map((x, r) => html`<span key=${'x' + r} style=${{ gridRow: `${2 + 2 * r} / span 2`, gridColumn: 1 }}>${x}</span>`)}
        ${D.map((col, a) => col.map((w, b) => html`<button key=${a + '-' + b} style=${{ gridRow: `${2 + a + 2 * b} / span 2`, gridColumn: a + 2 }} className=${isP(a, b) ? 'nuv7-pa' : b === 0 ? 'nuv7-f' : b === col.length - 1 ? 'nuv7-b' : ''} aria-pressed=${String(a === k && b === i)} onClick=${() => setC([a, b])}>${num(w)}</button>`))}</div>
      <div className="nuv7-fm">${k ? html`<div>${T(nw(`Δ${sup(k)}y${sb(i)} = ∇${sup(k)}y${sb(i + k)}`) + ' ' + nw(`= ${num(D[k - 1][i + 1])} − ${par(num(D[k - 1][i]))} = <b>${num(v)}</b>`))}</div><div>${T(nw(`= ${full}`))}</div>` : html`<div>${T(`y${sb(i)} = <b>${num(v)}</b>`)}</div>`}</div></div></div>
      <${Cap} en=${!k ? 'A value of y. Tap a <b>difference</b> to see its two names.' : up && low ? 'One number, two names. The last column is on <b>both</b> paths.' : up ? 'On the <b>forward</b> path: the top number of each column.' : low ? 'On the <b>backward</b> path: the last number of each column.' : 'In the middle: neither formula reads this one directly.'}
        ar=${!k ? 'دي قيمة y. دوس على <b>فرق</b> عشان تشوف اسمينه.' : up && low ? 'رقم واحد باسمين، وآخر عمود موجود في <b>الطريقين</b>.' : up ? 'ده على طريق <b>forward</b>: أول رقم في كل عمود.' : low ? 'ده على طريق <b>backward</b>: آخر رقم في كل عمود.' : 'رقم في النص: مفيش قانون بيقراه على طول.'} showAr=${ar} /></figure>`;
  }

  /* ── section 6: forward and backward on the same table, with all the differences or fewer ── */
  function Both({ ar }) {
    const [k, setK] = useState(1), [at, setAt] = useState(.1), F = { x: CX, y: CY, at }, B = { ...F, back: 1 }, SF = setup(F), SB = setup(B), f = partial(F, SF, k), b = partial(B, SB, k), full = partial(F, SF, 3), g = win([-.06, 1.06], [.42, 1.3], [6, 4, 288, 120]);
    const ef = Math.abs(f(at) - full(at)), eb = Math.abs(b(at) - full(at)), all = k === 3, same = Math.abs(ef - eb) < 1e-9, w = ef < eb;
    return html`<figure className="fig"><div className="fig-stage"><div className="nuv7-w" dir="ltr">
      <${Chips} items=${['1 difference', '2', 'all 3']} on=${k - 1} pick=${j => setK(j + 1)} />
      ${svg(142, `Forward and backward curves with ${k} differences, at x = ${num(at)}`, html`
        <path d="M6 124H294" className="nuv7-ax" /><path d=${`M${g.X(at)} 4V124`} className="nuv7-gd" />
        <${Clip} g=${g}>${all ? null : html`<path d=${g.path(full)} className="nuv7-c0" />`}<path d=${g.path(f)} className="nuv7-cv" style=${all ? { strokeWidth: 6, opacity: .5 } : {}} /><path d=${g.path(b)} className="nuv7-cr" />
          ${CX.map((x, i) => html`<${Dot} key=${i} g=${g} x=${x} y=${CY[i]} />`)}<${Dot} g=${g} x=${at} y=${f(at)} c="var(--nk)" r=${5.5} /><${Dot} g=${g} x=${at} y=${b(at)} c="var(--pen)" r=${5.5} /></${Clip}>
        ${[0, .4, .8].map(x => html`<text key=${x} x=${g.X(x)} y="140" textAnchor="middle" className="nuv7-mu">${num(x)}</text>`)}`)}
      <${Cells} items=${[['forward, p = ' + num(SF.p), num(f(at), 4), 'var(--nk)'], ['backward, p = ' + num(SB.p), num(b(at), 4), 'var(--pen)'], ['true value', num(full(at), 4)]]} />
      <${Slide} label="Move x" val=${'x = ' + num(at)} min=${0} max=${1} step=${.05} v=${at} set=${v => setAt(cl(v))} /></div></div>
      <${Cap} en=${all ? 'All the differences: <b>one curve, one answer</b>. The polynomial is unique.' : same ? 'Here both miss by the same amount.' : `Stopped early: here <b>${w ? 'forward' : 'backward'}</b> is closer, because x is nearer to ${w ? 'its start, the beginning' : 'its start, the end'} of the table.`}
        ar=${all ? 'كل الفروق: <b>منحنى واحد وناتج واحد</b>، لأن الـ polynomial وحيد.' : same ? 'هنا الاتنين بعاد بنفس القدر.' : `وقفنا بدري: هنا <b>${w ? 'forward' : 'backward'}</b> أقرب، لأن x أقرب ${w ? 'لأول' : 'لآخر'} الجدول.`} showAr=${ar} /></figure>`;
  }

  /* ── section 8: the next value from right to left (slides, steps A to D) ── */
  const NX = [2, 4, 6, 8, 10, 12], ND = diffs([3, 9, 63, 213, 507]);
  function Next({ ar }) {
    const c = ND[3][0], last = ND.map(q => q[q.length - 1]), n2 = last[2] + c, n1 = last[1] + n2, n0 = last[0] + n1, add = [n0, n1, n2, c], N = v => `<bdi dir="ltr">${v}</bdi>`;
    const steps = [
      { en: `The third differences are <b>constant</b>: ${c}. We want y at x = 12.`, ar: `الفروق التالتة <b>ثابتة</b> بـ ${c}، وعايزين y عند 12.`, f: `Δ<sup>3</sup>y = ${c}, ${c}` },
      { en: '<b>A)</b> Write the constant once more.', ar: '<b>الخطوة A:</b> اكتب الثابت مرة كمان.', f: `new Δ<sup>3</sup> = <b>${c}</b>` },
      { en: '<b>B)</b> Go left: add it to the last second difference.', ar: '<b>الخطوة B:</b> اتحرك شمال: زوده على آخر فرق تاني.', f: `${last[2]} + ${c} = <b>${n2}</b>` },
      { en: '<b>C)</b> Left again: add to the last first difference.', ar: '<b>الخطوة C:</b> شمال كمان: زود على آخر فرق أول.', f: `${last[1]} + ${n2} = <b>${n1}</b>` },
      { en: `<b>D)</b> Left again: add to the last y. f(12) = <b>${n0}</b>. No formula needed.`, ar: `<b>الخطوة D:</b> زود على آخر y. الناتج عند 12 هو <b>${N(n0)}</b> من غير أي قانون.`, f: `${last[0]} + ${n1} = <b>${n0}</b>` }];
    const [i, ctl] = useSteps(steps.length, 2800);
    return html`<figure className="fig"><div className="fig-stage"><div className="nuv7-w" dir="ltr">
      <table className="nuv7-t" style=${{ fontSize: '13px' }}><thead><tr><th>x</th><th>y</th><th>Δ</th><th>${T('Δ' + sup(2))}</th><th>${T('Δ' + sup(3))}</th></tr></thead><tbody>
        ${NX.map((x, r) => html`<tr key=${r}><td className="nuv7-x">${x}</td>${ND.map((col, k) => { const isNew = r === col.length, s = 4 - k, from = i >= 1 && r === col.length - 1 && k === 4 - i;
          return html`<td key=${k} className=${isNew && s === i ? 'nuv7-b nuv7-on' : isNew && s < i ? 'nuv7-b' : from ? 'nuv7-f' : ''}>${r < col.length ? col[r] : isNew ? i >= s ? add[k] : k === 0 ? '?' : '' : ''}</td>`; })}</tr>`)}</tbody></table>
      <div className="nuv7-fm" style=${{ minHeight: '24px', fontSize: '15px' }}><div>${T(steps[i].f)}</div></div></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 12: the polynomial grows one term at a time ── */
  // px: how p is written in x; sl, c0: p = sl·x + c0
  const POLY = [{ n: '1, 2, 1, 10', x: Z, y: ZY }, { n: '5, 6, 3, 14', x: Z, y: [5, 6, 3, 14] }, { n: 'p = 4x', x: [-.75, -.5, -.25, 0], y: [-.0718125, -.02475, .3349375, 1.101], back: 1 }, { n: 'p = x − 5', x: [1, 2, 3, 4, 5], y: [1, -1, 1, -1, 1], back: 1 }];
  const lin = (a, b) => { const A = a === 1 ? 'x' : num(a) + 'x'; return b ? `${A} ${b < 0 ? '−' : '+'} ${num(Math.abs(b))}` : A; };
  const rat = v => { if (Math.abs(v * 1e7 - Math.round(v * 1e7)) < 1e-4) return num(v, 7); for (let d = 3; d < 200; d++) if (Math.abs(v * d - Math.round(v * d)) < 1e-8) return (v < 0 ? '−' : '') + fr(Math.abs(Math.round(v * d)), d); return num(v); };
  const polyText = c => { let o = ''; for (let k = c.length - 1; k >= 0; k--) { const v = cl(c[k]); if (!v) continue; const a = rat(Math.abs(v)), body = (k && a === '1' ? '' : a) + (k ? 'x' + sup(k) : ''); o += (o ? ' ' : '') + nw((o ? v < 0 ? '− ' : '+ ' : v < 0 ? '−' : '') + body); } return o || '0'; };
  // the expanded polynomial after each term
  const grow = P => { const S = setup({ ...P, at: 0 }), sl = 1 / S.h, c0 = cl(-S.s / S.h); let q = [1], sum = [0]; const out = []; for (let k = 0; k <= S.m; k++) { const d = S.t[k].d / FACT[k]; sum = Array.from({ length: Math.max(sum.length, q.length) }, (_, j) => (sum[j] || 0) + (q[j] || 0) * d); out.push(sum); const b = c0 + (P.back ? k : -k); q = [0, ...q].map((v, j) => v * sl + (q[j] || 0) * b); } return { S, sl, c0, out }; };
  function PolyIn({ P, ar }) {
    const { S, sl, c0, out } = grow(P), g0 = P.back ? '∇' : 'Δ', y0 = P.back ? 'y<sub>n</sub>' : 'y<sub>0</sub>', N = v => `<bdi dir="ltr">${v}</bdi>`;
    const steps = [...S.t.map(r => ({ en: r.k === 0 ? `Start with ${P.back ? 'the <b>last</b> y' : 'the <b>first</b> y'}: a flat line through one point.` : r.k === S.m ? 'The last term: <b>every point</b> is on the curve. Collect the powers of x.' : `Add the term of ${g0}${sup(r.k)}: one more point is on the curve (${r.k + 1} now).`,
        ar: r.k === 0 ? `ابدأ بـ <b>${P.back ? 'آخر' : 'أول'}</b> y: خط أفقي معدّي على نقطة واحدة.` : r.k === S.m ? 'آخر حد: <b>كل النقط</b> على المنحنى. اجمع قوى x المتشابهة.' : `زود حد ${N(g0 + sup(r.k))}: نقطة كمان بقت على المنحنى (بقوا ${r.k + 1}).` })),
      { en: '<b>Check</b> two given points before you use it.', ar: '<b>اتأكد</b> بنقطتين من الجدول قبل ما تستخدمه.' }];
    const [i, ctl] = useSteps(steps.length, 3400), k = Math.min(i, S.m), r = S.t[k], val = (c, x) => cl(c.reduceRight((a, v) => a * x + v, 0)), f = x => out[k].reduceRight((a, v) => a * x + v, 0), full = x => out[S.m].reduceRight((a, v) => a * x + v, 0);
    const lo = P.x[0], hi = P.x[P.x.length - 1], m = (hi - lo) * .08, ys = [...P.y, ...Array.from({ length: 61 }, (_, j) => full(lo + (hi - lo) * j / 60))], a = Math.min(...ys), b = Math.max(...ys), e = (b - a) * .14, g = win([lo - m, hi + m], [a - e, b + e], [6, 4, 288, 112]);
    const fac = Array.from({ length: k }, (_, j) => lin(sl, c0 + (P.back ? j : -j))), one = fac.length === 1 ? fac[0].includes(' ') ? `(${fac[0]})` : fac[0] : fac.map(s => s.includes(' ') ? `(${s})` : s).join('');
    const chk = P.back ? [0, 1] : [1, P.x.length - 1];
    return html`<div className="fig-stage" style=${{ paddingTop: 0 }}><div className=${'nuv7-w' + (P.back ? ' nuv7-red' : '')} dir="ltr">
        ${svg(134, `The points and the polynomial with ${k + 1} terms`, html`<path d="M6 116H294" className="nuv7-ax" />
          <${Clip} g=${g}>${k < S.m ? html`<path d=${g.path(full)} className="nuv7-c0" />` : null}<path d=${g.path(f)} className=${P.back ? 'nuv7-cr' : 'nuv7-cv'} />${P.x.map((x, j) => html`<${Dot} key=${j} g=${g} x=${x} y=${P.y[j]} c=${(P.back ? j >= P.x.length - 1 - k : j <= k) ? 'var(--ok)' : 'var(--ink)'} />`)}</${Clip}>
          ${P.x.map((x, j) => html`<text key=${j} x=${g.X(x)} y="132" textAnchor="middle" className="nuv7-mu">${num(x)}</text>`)}`)}
        <div className="nuv7-fm" style=${{ minHeight: '104px' }}>${i > S.m ? chk.map(j => html`<div key=${j}>${T(`f(${num(P.x[j])}) = <b>${num(val(out[S.m], P.x[j]), 7)}</b>, table: ${num(P.y[j], 7)} ✓`)}</div>`)
          : html`<div>${T(k === 0 ? `${y0} = <b>${num(r.d, 7)}</b>, p = ${lin(sl, c0)}` : `+ ${k > 1 ? fr(one, k + '!') : one} ${nw('(' + num(r.d, 7) + ')')}`)}</div>`}<div>${T('f(x) = <b>' + polyText(out[k]) + '</b>')}</div></div></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} />`;
  }
  function Poly({ ar }) { const [j, setJ] = useState(0); return html`<figure className="fig"><div className="fig-stage" style=${{ paddingBottom: 0 }}><div className="nuv7-w" dir="ltr"><${Chips} items=${POLY.map(p => p.n)} on=${j} pick=${setJ} /></div></div><${PolyIn} key=${j} P=${POLY[j]} ar=${ar} /></figure>`; }

  window.FIGS = Object.assign(window.FIGS || {}, { 'nu-7-census': Census, 'nu-7-band': Band, 'nu-7-fill': Fill, 'nu-7-names': Names, 'nu-7-both': Both, 'nu-7-newton': newton(MAIN), 'nu-7-next': Next, 'nu-7-poly': Poly, 'nu-7-sheets': newton(SHEETS) });
})();

/* ── part L8 ── */
// Numerical Analysis visuals, Lecture 8 (Lagrange interpolation, divided differences): the two weights of a line, the options test, the weights as curves that add up to the polynomial,
// each weight's fraction built factor by factor, the value table of an exam answer, the polynomial outside its nodes, degree one against degree two, and the divided difference table.
// Every weight, fraction, polynomial, value and error is computed here from the nodes and the y values (exact fractions where the y values are fractions); nothing is typed in.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar, pop } = window.FIGKIT;
  const CSS = `
.nuv8-w{ --nk:var(--fig-k, var(--ink)); --ns:var(--fig-s, var(--ink)); max-width:440px; margin:0 auto; color:var(--ink); }
.nuv8-svg{ display:block; width:100%; height:auto; max-width:440px !important; margin:0 auto; }
.nuv8-svg text{ fill:var(--ink); font:500 15px var(--body); }
.nuv8-svg text.nuv8-mu{ fill:var(--graphite); font-size:14.5px; }
.nuv8-svg text.nuv8-hl{ paint-order:stroke; stroke:var(--paper); stroke-width:4px; stroke-linejoin:round; font-weight:700; }
.nuv8-ax{ stroke:var(--graphite); stroke-width:1.4; fill:none; } .nuv8-gr{ stroke:var(--line); stroke-width:1.2; fill:none; } .nuv8-v{ stroke:var(--graphite); stroke-width:1.4; stroke-dasharray:4 4; fill:none; }
.nuv8-c{ stroke-width:2.4; fill:none; stroke-linejoin:round; } .nuv8-c.nuv8-th{ stroke-width:1.6; stroke-dasharray:6 4; } .nuv8-c.nuv8-bo{ stroke-width:3.4; } .nuv8-c.nuv8-lo{ opacity:.22; }
.nuv8-tb{ padding:12px 14px 2px; }
.nuv8-tp{ display:flex; gap:6px; margin:0 0 7px; align-items:stretch; }
.nuv8-tp select{ flex:1 1 0; min-width:0; min-height:36px; font:600 .86rem/1.2 var(--body); border:1.5px solid var(--line); border-radius:8px; background:var(--paper); color:var(--ink); padding:3px 6px; }
.nuv8-ch{ display:flex; gap:5px; margin:0 0 7px; } .nuv8-tp .nuv8-ch{ margin:0; flex:1 1 0; min-width:0; }
.nuv8-ch button{ flex:1 1 0; min-width:0; font:600 .82rem/1.2 var(--body); min-height:36px; padding:3px 1px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.nuv8-ch button[aria-pressed="true"]{ background:var(--ns); border-color:transparent; color:#fff; }
.nuv8-ch small{ display:block; font-size:.74rem; font-weight:500; }
.nuv8-cs{ display:grid; gap:4px; margin-top:6px; }
.nuv8-cs > *{ min-width:0; border:1.5px solid var(--line); border-radius:8px; background:var(--paper); color:var(--ink); padding:3px 1px; text-align:center; font:500 .78rem/1.3 var(--body); }
.nuv8-cs > button{ cursor:pointer; } .nuv8-cs > button[aria-pressed="true"]{ background:color-mix(in srgb, var(--nk) 14%, var(--paper)); }
.nuv8-cs b{ display:block; font-size:.86rem; font-weight:700; font-variant-numeric:tabular-nums; }
.nuv8-rg{ display:grid; grid-template-columns:1fr auto; gap:0 10px; align-items:center; margin:5px 0 0; font-size:.88rem; line-height:1.3; }
.nuv8-rg input{ grid-column:1 / -1; width:100%; margin:0; min-height:28px; accent-color:var(--ns); }
.nuv8-fm{ margin:6px 0 0; text-align:center; font-size:.9rem; line-height:1.45; font-variant-numeric:tabular-nums; } .nuv8-fm b{ color:var(--nk); } .nuv8-fm.nuv8-m2{ min-height:2.9em; } .nuv8-fm.nuv8-m3{ min-height:4.35em; }
.nuv8-fr{ display:flex; align-items:center; justify-content:center; gap:5px; min-height:58px; font:600 .86rem/1.3 var(--body); font-variant-numeric:tabular-nums; } .nuv8-fr.nuv8-sm{ font-size:.75rem; gap:3px; }
.nuv8-fr > span.nuv8-q{ display:grid; } .nuv8-fr .nuv8-r{ display:flex; justify-content:center; min-height:24px; align-items:center; } .nuv8-fr .nuv8-r + .nuv8-r{ border-top:2px solid var(--ink); }
.nuv8-fr .nuv8-r span{ white-space:nowrap; padding:1px 1px; border-radius:4px; } .nuv8-fr .nuv8-r span.nuv8-nw{ background:color-mix(in srgb, var(--pen) 18%, var(--paper)); }
.nuv8-mx{ display:flex; height:26px; border-radius:7px; overflow:hidden; border:1.5px solid var(--line); margin-top:5px; } .nuv8-mx > span{ display:flex; align-items:center; justify-content:center; min-width:0; overflow:hidden; white-space:nowrap; font:700 .8rem/1 var(--body); color:var(--paper); }
.nuv8-t{ display:grid; border:1.5px solid var(--line); border-radius:8px; overflow:hidden; font-variant-numeric:tabular-nums; }
.nuv8-t > span{ padding:3px 2px; font-size:.84rem; line-height:1.3; text-align:center; border-top:1px solid var(--line); min-height:25px; min-width:0; }
.nuv8-t > span.nuv8-h{ border-top:0; font-weight:700; font-size:.8rem; background:color-mix(in srgb, var(--nk) 14%, var(--paper)); }
.nuv8-t > span.nuv8-on{ background:color-mix(in srgb, var(--pen) 16%, var(--paper)); font-weight:700; } .nuv8-t > span.nuv8-u{ background:color-mix(in srgb, var(--nk) 20%, var(--paper)); font-weight:700; } .nuv8-t > span.nuv8-s{ font-weight:700; border-top:2px solid var(--ink); }
`;
  if (!document.getElementById('nuv8-css')) { const s = document.createElement('style'); s.id = 'nuv8-css'; s.textContent = CSS; document.head.appendChild(s); }
  const T = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;
  const sub = n => '₀₁₂₃₄₅'[n], sup = n => ['', '', '²', '³', '⁴'][n];

  /* numbers: rounded to d decimals, no trailing zeros, a real minus sign; short: what fits in a small cell */
  const num = (v, d = 6) => String(+v.toFixed(d) || 0).replace('-', '−');
  const short = v => num(v, Math.abs(v) >= 100 ? 1 : Math.abs(v) >= 10 ? 2 : 3);
  const par = v => v < 0 ? `(${num(v)})` : num(v);

  /* exact fractions [n, d]; a value that is not a fraction (cos x) stays a plain number and makes the result a plain number */
  const gcd = (a, b) => { a = Math.abs(a); while (b) [a, b] = [b, a % b]; return a || 1; };
  const fr = (n, d = 1) => { const g = gcd(n, Math.abs(d)) * (d < 0 ? -1 : 1); return [n / g || 0, d / g]; };
  const dec = v => fr(Math.round(v * 1e4), 1e4);
  const val = f => typeof f === 'number' ? f : f[0] / f[1];
  const two = g => (a, b) => typeof a === 'number' || typeof b === 'number' ? g[1](val(a), val(b)) : g[0](a, b);
  const add = two([(a, b) => fr(a[0] * b[1] + b[0] * a[1], a[1] * b[1]), (a, b) => a + b]);
  const sb = two([(a, b) => fr(a[0] * b[1] - b[0] * a[1], a[1] * b[1]), (a, b) => a - b]);
  const mul = two([(a, b) => fr(a[0] * b[0], a[1] * b[1]), (a, b) => a * b]);
  const div = two([(a, b) => fr(a[0] * b[1], a[1] * b[0]), (a, b) => a / b]);
  // a fraction as text; a denominator that is only 2, 5 or 10s is a short decimal and is written so when `d` is set
  const fs = (f, d) => typeof f === 'number' ? num(f) : f[1] === 1 ? num(f[0]) : d && [2, 4, 5, 8, 10, 20].includes(f[1]) ? num(val(f)) : num(f[0]) + '/' + f[1];

  /* Lagrange, written once: the weight, all weights, the value, and the coefficients (lowest power first) */
  const L = (xs, k, x) => xs.reduce((p, v, i) => i === k ? p : p * (x - v) / (xs[k] - v), 1);
  const P = (xs, ys, x) => xs.reduce((s, _, k) => s + ys[k] * L(xs, k, x), 0);
  const Lf = (xs, k, x) => xs.reduce((p, v, i) => i === k ? p : mul(p, div(sb(dec(x), dec(v)), sb(dec(xs[k]), dec(v)))), [1, 1]);
  const bottom = (xs, k) => xs.reduce((p, v, i) => i === k ? p : mul(p, sb(dec(xs[k]), dec(v))), [1, 1]);
  const coefs = (xs, ys) => { let S = xs.map(() => [0, 1]);
    xs.forEach((_, k) => { let c = [[1, 1]]; xs.forEach((v, i) => { if (i === k) return; const a = dec(-v), n = [...c, [0, 1]].map(() => [0, 1]); c.forEach((q, j) => { n[j + 1] = add(n[j + 1], q); n[j] = add(n[j], mul(q, a)); }); c = n; });
      const m = div(ys[k], bottom(xs, k)); S = S.map((s, j) => add(s, mul(c[j], m))); }); return S; };
  const poly = c => { let o = ''; for (let j = c.length - 1; j >= 0; j--) { const v = val(c[j]); if (Math.abs(v) < 1e-9) continue; const a = typeof c[j] === 'number' ? Math.abs(c[j]) : [Math.abs(c[j][0]), c[j][1]], one = j && Math.abs(Math.abs(v) - 1) < 1e-12, s = fs(a); o += (o ? (v < 0 ? ' − ' : ' + ') : v < 0 ? '−' : '') + (one ? '' : s.includes('/') && j ? `(${s})` : s) + (j ? 'x' + sup(j) : ''); } return o || '0'; };

  /* the point sets of the slides, the exercises, the book and the papers */
  const cos = Math.cos;
  const Q = {
    line: { n: 'Exam: nodes 2, 5', xs: [2, 5], ys: [[4, 1], [1, 1]], at: 3 },
    inv: { n: '1/x: nodes 2, 2.75, 4', xs: [2, 2.75, 4], ys: [[1, 2], [4, 11], [1, 4]], at: 3 },
    q3: { n: 'Exam: nodes 0, 1, 3', xs: [0, 1, 3], ys: [[0, 1], [1, 1], [0, 1]], at: 2 },
    q4: { n: 'Exam: nodes 0, 1, 2, 5', xs: [0, 1, 2, 5], ys: [[2, 1], [3, 1], [12, 1], [14, 1]], at: 3 },
    cos: { n: 'cos x: nodes 0, 0.6, 0.9', xs: [0, .6, .9], ys: [1, cos(.6), cos(.9)], at: .45 },
    book: { n: 'Book: 5, 7, 11, 13, 17', xs: [5, 7, 11, 13, 17], ys: [[150, 1], [392, 1], [1452, 1], [2366, 1], [5202, 1]], at: 9 }
  };
  const ALL = Object.values(Q);
  const yv = q => q.ys.map(val);
  window.NU8 = { L, P, Lf, coefs, poly, Q, val, fs, num };

  /* a graph window */
  const win = ([x0, x1], [y0, y1], [l, t, w, h]) => { const X = x => l + (x - x0) / (x1 - x0) * w, Y = y => t + h - (y - y0) / (y1 - y0) * h;
    const path = (f, a = x0, b = x1) => { let d = ''; for (let k = 0; k <= 110; k++) { const x = a + (b - a) * k / 110; d += (k ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Math.max(-900, Math.min(900, Y(f(x)))).toFixed(1); } return d; };
    return { X, Y, path, box: [l, t, w, h], x0, x1, y0, y1 }; };
  const range = (fs2, a, b) => { let lo = 0, hi = 0; for (const f of fs2) for (let i = 0; i <= 80; i++) { const v = f(a + (b - a) * i / 80); lo = Math.min(lo, v); hi = Math.max(hi, v); } const m = (hi - lo) * .07; return [lo - m, hi + m]; };
  const nice = (a, b) => { const r = (b - a) / 3, p = 10 ** Math.floor(Math.log10(r)), s = [1, 2, 5, 10].map(k => k * p).find(k => k >= r), o = []; for (let v = Math.ceil(a / s) * s; v <= b; v += s) o.push(+v.toFixed(9)); return o; };
  const Clip = ({ g, children }) => html`<svg x=${g.box[0]} y=${g.box[1]} width=${g.box[2]} height=${g.box[3]} viewBox=${g.box.join(' ')} overflow="hidden">${children}</svg>`;
  // node labels closer than 24 units would touch: the second one is left out (its dot stays)
  const Axes = ({ g, xt, yt }) => { const [l, t, w, h] = g.box; let last = -99; return html`<g>
    ${yt.map(v => html`<g key=${'y' + v}><path d=${`M${l} ${g.Y(v)}h${w}`} className="nuv8-gr" /><text x=${l - 5} y=${g.Y(v) + 5} textAnchor="end" className="nuv8-mu">${num(v)}</text></g>`)}
    <path d=${`M${l} ${g.Y(0)}h${w}`} className="nuv8-ax" />
    ${xt.map(v => { const x = g.X(v), show = x - last > 24; if (show) last = x; return html`<g key=${'x' + v}><path d=${`M${x} ${g.Y(0) - 3}v6`} className="nuv8-ax" />${show && html`<text x=${x} y=${t + h + 16} textAnchor="middle" className="nuv8-mu">${num(v)}</text>`}</g>`; })}</g>`; };
  const Dot = ({ g, x, y, c = 'var(--ink)', r = 5, hollow }) => html`<circle cx=${g.X(x)} cy=${g.Y(y)} r=${r} fill=${hollow ? 'var(--paper)' : c} stroke=${hollow ? c : 'var(--paper)'} strokeWidth="1.8" />`;
  const Slide = ({ label, val: v0, min, max, step, v, set }) => html`<label className="nuv8-rg"><span>${T(label)}</span><b>${v0}</b><input type="range" min=${min} max=${max} step=${step} value=${v} onInput=${e => set(+e.target.value)} onChange=${() => {}} aria-label=${label.replace(/<[^>]+>/g, '')} /></label>`;
  const Chips = ({ items, on, pick, label }) => html`<div className="nuv8-ch" role="group" aria-label=${label}>${items.map((s, j) => html`<button key=${j} aria-pressed=${String(on === j)} onClick=${() => pick(j)}>${T(s)}</button>`)}</div>`;
  const Pick = ({ items, on, pick }) => html`<select value=${on} onChange=${e => pick(+e.target.value)} aria-label="Points">${items.map((q, j) => html`<option key=${j} value=${j}>${q.n}</option>`)}</select>`;
  const svg = (h, label, body) => html`<svg className="nuv8-svg" viewBox=${`0 0 300 ${h}`} role="img" aria-label=${label}>${body}</svg>`;
  const COL = ['var(--nk)', 'var(--pen)', 'var(--ok)', 'var(--warn)', 'var(--graphite)'];
  const Cells = ({ items, n = items.length }) => html`<div className="nuv8-cs" style=${{ gridTemplateColumns: `repeat(${n}, minmax(0,1fr))` }}>${items.map((c, j) => c[3] ? html`<button key=${j} onClick=${c[3]} aria-pressed=${String(!!c[4])} style=${{ borderColor: c[2] }}>${T(c[0])}<b>${c[1]}</b></button>` : html`<div key=${j} style=${c[2] ? { borderColor: c[2] } : {}}>${T(c[0])}<b>${c[1]}</b></div>`)}</div>`;

  /* ── section 1: a line is a mix of two values ── */
  const LQ = [{ n: '(2, 4), (5, 1)', s: 'the exam', xs: [2, 5], ys: [4, 1], at: 3 }, { n: '(1, 2), (4, 11)', s: 'practice', xs: [1, 4], ys: [2, 11], at: 3 }, { n: '√(1+x)', s: 'nodes 0, 0.6', xs: [0, .6], ys: [1, Math.sqrt(1.6)], at: .45 }];
  function MixIn({ q, ar }) {
    const [x, setX] = useState(q.at), [a, b] = q.xs, w = [L(q.xs, 0, x), L(q.xs, 1, x)], y = P(q.xs, q.ys, x), m = (b - a) * .12, g = win([a - m, b + m], [0, Math.max(...q.ys) * 1.22], [30, 4, 258, 112]);
    const near = Math.abs(w[0] - w[1]) < 1e-9 ? 2 : w[0] > w[1] ? 0 : 1, end = w[near % 2] > 1 - 1e-9;
    return html`<div className="fig-stage"><div className="nuv8-w" dir="ltr">
      ${svg(136, `The line through (${num(a)}, ${num(q.ys[0], 3)}) and (${num(b)}, ${num(q.ys[1], 3)}), with the point at x = ${num(x)}`, html`
        <${Axes} g=${g} xt=${[a, b]} yt=${nice(0, g.y1).filter(v => v > 0)} /><path d=${g.path(t => P(q.xs, q.ys, t))} className="nuv8-c" stroke="var(--ink)" />
        <path d=${`M${g.X(x)} ${g.Y(0)}V${g.Y(y)}`} className="nuv8-v" />
        <${Dot} g=${g} x=${a} y=${q.ys[0]} c=${COL[0]} r=${6} /><${Dot} g=${g} x=${b} y=${q.ys[1]} c=${COL[1]} r=${6} /><${Dot} g=${g} x=${x} y=${y} r=${6} />`)}
      <div className="nuv8-mx" role="img" aria-label=${`Share of the first point ${num(w[0], 3)}, share of the second point ${num(w[1], 3)}`}><span style=${{ width: w[0] * 100 + '%', background: COL[0] }}>${w[0] > .16 ? 'L₀ ' + num(w[0], 3) : ''}</span><span style=${{ width: w[1] * 100 + '%', background: COL[1] }}>${w[1] > .16 ? 'L₁ ' + num(w[1], 3) : ''}</span></div>
      <p className="nuv8-fm">P = ${num(w[0], 3)} × ${num(q.ys[0], 4)} + ${num(w[1], 3)} × ${num(q.ys[1], 4)} = <b>${num(y, 4)}</b></p>
      <${Slide} label="x" val=${num(x)} min=${a} max=${b} step=${(b - a) / 60} v=${x} set=${v => setX(+v.toFixed(4))} /></div></div>
      <${Cap} en=${end ? `At a node one weight is <b>1</b> and the other is <b>0</b>: P is exactly y${sub(near)}.` : near === 2 ? 'Exactly half way: half of each y.' : `The bar is the two weights; together always 1. x is nearer to x${sub(near)}, so <b>y${sub(near)} counts more</b>.`}
        ar=${end ? 'عند النقطة نفسها وزن منهم <b>1</b> والتاني <b>0</b>، فالناتج هو y بتاعتها بالظبط.' : near === 2 ? 'في النص بالظبط: نص من كل y.' : `الشريط هو الوزنين، ومجموعهم دايما 1. إحنا أقرب للنقطة ${near ? 'التانية' : 'الأولى'} فالـ y بتاعتها <b>وزنها أكبر</b>.`} showAr=${ar} />`;
  }
  function Mix({ ar }) { const [k, setK] = useState(0); return html`<figure className="fig"><div className="nuv8-w nuv8-tb" dir="ltr"><${Chips} label="Points" items=${LQ.map(q => `${q.n}<small>${q.s}</small>`)} on=${k} pick=${setK} /></div><${MixIn} key=${k} q=${LQ[k]} ar=${ar} /></figure>`; }

  /* ── section 2: test the options of the papers on the two points ── */
  const OP = [[1, 5], [-1, 6], [1, -2], [1, 4], [3, -3], [1, 1], [1, 2]];
  const lineName = ([m, c]) => `${m === 1 ? '' : m === -1 ? '−' : m}x ${c < 0 ? '−' : '+'} ${Math.abs(c)}`;
  function Test({ ar }) {
    const [k, setK] = useState(0), o = OP[k], f = x => o[0] * x + o[1], pt = Q.line.xs.map((x, i) => [x, val(Q.line.ys[i])]), ok = pt.map(p => Math.abs(f(p[0]) - p[1]) < 1e-9), all = ok[0] && ok[1], g = win([0, 7], [-3, 13], [30, 4, 258, 140]);
    return html`<figure className="fig"><div className="fig-stage"><div className="nuv8-w" dir="ltr">
      ${[0, 4].map(s => html`<${Chips} key=${s} label="Options" items=${OP.slice(s, s + 4).map(lineName)} on=${k - s} pick=${j => setK(j + s)} />`)}
      ${svg(164, `The option ${lineName(o)} against the points (2, 4) and (5, 1)`, html`<${Axes} g=${g} xt=${[0, 2, 5]} yt=${[4, 8, 12]} />
        <${Clip} g=${g}><path d=${g.path(f)} className="nuv8-c" stroke=${all ? 'var(--ok)' : 'var(--pen)'} /></${Clip}>
        ${pt.map((p, i) => html`<g key=${i}>${!ok[i] && html`<path d=${`M${g.X(p[0])} ${g.Y(p[1])}V${g.Y(f(p[0]))}`} className="nuv8-v" />`}${!ok[i] && html`<${Dot} g=${g} x=${p[0]} y=${f(p[0])} c="var(--pen)" hollow=${true} />`}<${Dot} g=${g} x=${p[0]} y=${p[1]} r=${6} /><text x=${g.X(p[0]) + 9} y=${g.Y(p[1]) + (all ? -7 : 17)} className="nuv8-hl">(${p[0]}, ${p[1]})</text></g>`)}`)}
      <${Cells} items=${pt.map((p, i) => [`at x = ${p[0]}: needs ${p[1]}`, `gives ${num(f(p[0]))} ${ok[i] ? '✓' : '✗'}`, ok[i] ? 'var(--ok)' : 'var(--pen)'])} /></div></div>
      <${Cap} en=${all ? 'Both points fit. This is the answer in every paper: <b>P(x) = −x + 6</b>.' : ok[0] || ok[1] ? 'One point fits, the other does not: <b>out</b>. Always test both.' : 'Neither point fits: <b>out</b>. Tap the next option.'}
        ar=${all ? 'النقطتين راكبين. وده الإجابة في كل الامتحانات: <bdi dir="ltr"><b>P(x) = −x + 6</b></bdi>' : ok[0] || ok[1] ? 'نقطة راكبة والتانية لأ: <b>مرفوض</b>. لازم تجرب الاتنين.' : 'ولا نقطة راكبة: <b>مرفوض</b>. دوس على اختيار تاني.'} showAr=${ar} /></figure>`;
  }

  /* ── section 3: the weights as curves, and their mix through the points ── */
  function WeightsIn({ q, mode, ar }) {
    const n = q.xs.length, ys = yv(q), a = q.xs[0], b = q.xs[n - 1], m = (b - a) * .04, [x, setX] = useState(q.at), [hot, setHot] = useState(-1);
    const fn = q.xs.map((_, k) => mode ? t => ys[k] * L(q.xs, k, t) : t => L(q.xs, k, t)), PP = t => P(q.xs, ys, t), g = win([a - m, b + m], range(mode ? [...fn, PP] : [...fn, () => 1], a - m, b + m), [38, 4, 254, 134]);
    const w = q.xs.map((_, k) => fn[k](x)), sum = w.reduce((s, v) => s + v, 0), own = q.xs.findIndex(v => Math.abs(v - x) < 1e-9), st = (b - a) / 60 >= .1 ? .1 : .05, tap = k => () => setHot(hot === k ? -1 : k);
    const neg = w.findIndex(v => v < -1e-9), pc = coefs(q.xs, q.ys);
    return html`<div className="fig-stage"><div className="nuv8-w" dir="ltr">
      ${svg(158, mode ? `Every weight times its y value, and their sum: the polynomial through ${n} points` : `The ${n} Lagrange weights as curves, each 1 at its own node and 0 at the others`, html`
        <${Axes} g=${g} xt=${q.xs} yt=${mode ? nice(g.y0, g.y1) : [0, 1]} />
        <path d=${`M${g.X(x)} 4V138`} className="nuv8-v" />
        <${Clip} g=${g}>${fn.map((f, k) => html`<path key=${k} d=${g.path(f)} className=${'nuv8-c' + (mode ? ' nuv8-th' : '') + (hot === k ? ' nuv8-bo' : hot >= 0 ? ' nuv8-lo' : '')} stroke=${COL[k]} />`)}${mode && html`<path d=${g.path(PP)} className="nuv8-c nuv8-bo" stroke="var(--ink)" />`}</${Clip}>
        ${mode ? q.xs.map((v, k) => html`<${Dot} key=${k} g=${g} x=${v} y=${ys[k]} c=${COL[k]} r=${6} />`) : html`<g>${q.xs.map((v, k) => html`<${Dot} key=${'z' + k} g=${g} x=${v} y=${0} hollow=${true} r=${4} />`)}${q.xs.map((v, k) => (hot < 0 || hot === k) && html`<${Dot} key=${k} g=${g} x=${v} y=${1} c=${COL[k]} r=${6} />`)}</g>`}
        ${w.map((v, k) => (hot < 0 || hot === k) && html`<${Dot} key=${'w' + k} g=${g} x=${x} y=${v} c=${COL[k]} r=${3.6} />`)}${mode && html`<${Dot} g=${g} x=${x} y=${sum} r=${5} />`}`)}
      <${Cells} items=${[...w.map((v, k) => [(mode ? 'y' + sub(k) : '') + 'L' + sub(k), short(v), COL[k], tap(k), hot === k]), ['sum', short(sum), 'var(--ink)']]} />
      <p className="nuv8-fm nuv8-m2">${mode ? T(`P(x) = ${poly(pc)}<br>P(${num(x)}) = <b>${num(sum)}</b>`) : T(`at x = ${num(x)}: ${w.map((v, k) => (k ? v < 0 ? ' − ' : ' + ' : v < 0 ? '−' : '') + short(Math.abs(v))).join('')} = <b>${num(sum)}</b>`)}</p>
      <${Slide} label="x" val=${num(x)} min=${a} max=${b} step=${st} v=${x} set=${v => setX(+v.toFixed(4))} /></div></div>
      <${Cap} en=${own >= 0 ? `x is the node x${sub(own)}: only <b>L${sub(own)} = 1</b>, all the others are 0${mode ? `. So P passes through the point` : ''}.` : mode ? 'Each dashed curve is one weight times its y. The thick curve is their <b>sum</b>: P.' : neg >= 0 ? `Between the nodes L${sub(neg)} is negative here. Normal: the sum is still <b>1</b> ‡.` : 'Slide x onto a node. Tap a cell to follow one curve.'}
        ar=${own >= 0 ? `إحنا واقفين على نقطة رقم ${own}: وزنها <b>1</b> والباقي كله صفر${mode ? '، فالمنحنى بيعدي على النقطة' : ''}.` : mode ? 'كل خط متقطع هو وزن مضروب في الـ y بتاعته. والتقيل هو <b>المجموع</b>.' : neg >= 0 ? 'فيه وزن سالب هنا وده عادي: المجموع لسه <b>1</b> ‡.' : 'حرك x لحد نقطة. ودوس على خانة عشان تتابع منحنى واحد.'} showAr=${ar} />`;
  }
  function Weights({ ar }) {
    const [k, setK] = useState(1), [mode, setMode] = useState(0);
    return html`<figure className="fig"><div className="nuv8-w nuv8-tb" dir="ltr"><div className="nuv8-tp"><${Pick} items=${ALL} on=${k} pick=${setK} /></div><${Chips} label="Show" items=${['the weights L', 'times y, added up']} on=${mode} pick=${setMode} /></div><${WeightsIn} key=${k} q=${ALL[k]} mode=${mode} ar=${ar} /></figure>`;
  }

  /* ── section 3: one weight's fraction, factor by factor, with its curve so far ── */
  const minus = (a, b) => `(${a} − ${num(b)})`;
  function BuildIn({ q, k, ar }) {
    const xs = q.xs, me = xs[k], oth = xs.map((v, i) => [v, i]).filter(p => p[1] !== k), D = bottom(xs, k), inv = div([1, 1], D), y = q.ys[k], tops = oth.map(p => minus('x', p[0])).join('');
    const co = fs(inv) === '1' ? '' : fs(inv) === '−1' ? '−' : fs(inv).includes('/') ? `(${fs(inv)})` : fs(inv);
    const steps = [{ en: `We want a curve that is <b>1 at ${num(me)}</b> and <b>0 at ${oth.map(p => num(p[0])).join(', ')}</b>.`, ar: `عايزين منحنى قيمته <b>1</b> عند ${num(me)} و <b>صفر</b> عند ${oth.map(p => num(p[0])).join(' و ')}.`, f: `own node: x${sub(k)} = ${num(me)}` },
      ...oth.map(([v, i]) => ({ en: `Factor for ${num(v)}: the top makes a <b>zero</b> there, the bottom keeps the value <b>1</b> at ${num(me)}.`, ar: `قوس النقطة ${num(v)}: اللي فوق بيعمل <b>صفر</b> عندها، واللي تحت بيحافظ على <b>1</b> عند ${num(me)}.`, f: `bottom: ${num(me)} − ${num(v)} = <b>${num(me - v)}</b>` })),
      { en: 'Multiply the numbers of the bottom, and turn the result over.', ar: 'نضرب أرقام المقام في بعض ونقلب الناتج.', f: `bottom: ${oth.map(p => par(+(me - p[0]).toFixed(6))).join(' × ')} = <b>${num(val(D))}</b><br>L${sub(k)} = ${co}${tops}` },
      { en: `Last, the y value of the <b>same</b> node: this is its term in P.`, ar: 'آخر حاجة: نضرب في y بتاعة <b>نفس</b> النقطة، وده الحد بتاعها في الناتج.', f: val(y) === 0 ? `y${sub(k)} = 0, so the whole term is <b>0</b>` : `y${sub(k)} = ${fs(y)}, term = <b>(${fs(mul(y, inv))})</b>${tops}` }];
    const [i, ctl] = useSteps(steps.length, 3800), got = Math.min(i, oth.length), a = xs[0], b = xs[xs.length - 1], m = (b - a) * .06;
    const part = n => t => oth.slice(0, n).reduce((p, [v]) => p * (t - v) / (me - v), 1), g = win([a - m, b + m], range([part(oth.length), () => 1.15], a - m, b + m), [28, 4, 264, 96]);
    return html`<div className="fig-stage"><div className="nuv8-w" dir="ltr">
      <div className=${'nuv8-fr' + (oth.length > 3 ? ' nuv8-sm' : '')}><b>L${sub(k)} =</b><span className="nuv8-q">
        <span className="nuv8-r">${got ? oth.slice(0, got).map(([v], j) => html`<span key=${j} className=${i === j + 1 ? 'nuv8-nw' : ''}>${minus('x', v)}</span>`) : '?'}</span>
        <span className="nuv8-r">${got ? oth.slice(0, got).map(([v], j) => html`<span key=${j} className=${i === j + 1 ? 'nuv8-nw' : ''}>${minus(num(me), v)}</span>`) : '?'}</span></span></div>
      ${svg(120, `The product of the first ${got} factors of L${k}`, html`<${Axes} g=${g} xt=${xs} yt=${[0, 1]} /><${Clip} g=${g}><path d=${g.path(part(got))} className="nuv8-c nuv8-bo" stroke=${COL[k]} /></${Clip}>
        ${oth.map(([v], j) => html`<g key=${j} className=${pop(j < got)}><${Dot} g=${g} x=${v} y=${0} c=${COL[k]} hollow=${true} r=${5.5} /></g>`)}<${Dot} g=${g} x=${me} y=${1} c=${COL[k]} r=${6} />`)}
      <p className="nuv8-fm nuv8-m3">${T(steps[i].f)}</p></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} />`;
  }
  function Build({ ar }) {
    const [s, setS] = useState(1), [k, setK] = useState(0), q = ALL[s];
    return html`<figure className="fig"><div className="nuv8-w nuv8-tb" dir="ltr"><div className="nuv8-tp"><${Pick} items=${ALL} on=${s} pick=${j => { setS(j); setK(0); }} /></div><${Chips} label="Weight" items=${q.xs.map((_, j) => 'L' + sub(j))} on=${k} pick=${setK} /></div><${BuildIn} key=${s + '-' + k} q=${q} k=${k} ar=${ar} /></figure>`;
  }

  /* ── section 5: only a value is asked: the table of an exam answer ── */
  const VQ = [[Q.inv, 'f(3), 3 nodes', 'final 2020/21'], [Q.q4, 'f(3), 4 nodes', 'final 2022/23'], [Q.cos, 'cos 0.45', 'exercise']];
  function ValueIn({ q, ar }) {
    const { xs, ys, at } = q, n = xs.length, w = xs.map((_, k) => Lf(xs, k, at)), pr = w.map((v, k) => mul(v, ys[k])), S = pr.reduce(add, [0, 1]), ws = w.reduce(add, [0, 1]);
    const row = k => { const o = xs.filter((_, i) => i !== k), B = (s, c) => o.map(v => minus(s, v)).join('') + ' = ' + num(c); return `top: ${B(num(at), o.reduce((p, v) => p * (at - v), 1))}<br>bottom: ${B(num(xs[k]), val(bottom(xs, k)))}<br>L${sub(k)} = <b>${fs(w[k], true)}</b>`; };
    const steps = [...xs.map((v, k) => ({ en: k ? `Node ${num(v)}: leave out its <b>own</b> factor.` : `Put x = ${num(at)} in L₀ at once. No expanding.`, ar: k ? `النقطة ${num(v)}: سيب القوس <b>بتاعها هي</b>.` : `عوض عن x بـ ${num(at)} على طول من غير فك أقواس.`, f: row(k) })),
      { en: 'Check before you go on: the weights add up to <b>1</b> ‡.', ar: 'راجع قبل ما تكمل: مجموع الأوزان لازم <b>1</b> ‡.', f: `${w.map((v, k) => (k ? val(v) < 0 ? ' − ' : ' + ' : val(v) < 0 ? '−' : '') + fs([Math.abs(v[0]), v[1]], true)).join('')} = <b>${fs(ws)}</b>` },
      { en: 'Each weight times its own y, then add.', ar: 'كل وزن في الـ y بتاعته، ونجمع.', f: `f(${num(at)}) ≈ ${typeof S !== 'number' && ![1, 2, 4, 5, 10].includes(S[1]) ? fs(S) + ' = ' : ''}<b>${num(val(S))}</b>` }];
    const [i, ctl] = useSteps(steps.length, 4600), fin = i === n + 1;
    return html`<div className="fig-stage"><div className="nuv8-w" dir="ltr"><div className="nuv8-t" style=${{ gridTemplateColumns: '.6fr .8fr 1fr 1.2fr 1.3fr' }}>
        ${['k', 'node', 'weight', 'y', 'product'].map(h => html`<span key=${h} className="nuv8-h">${h}</span>`)}
        ${xs.map((v, k) => [k, num(v), html`<span className=${pop(i >= k)}>${fs(w[k], true)}</span>`, fs(ys[k]), html`<span className=${pop(fin)}>${num(val(pr[k]))}</span>`].map((c, j) => html`<span key=${k + '-' + j} className=${j === 2 && i === k ? 'nuv8-on' : ''}>${c}</span>`))}
        ${['', 'sum', html`<span className=${pop(i >= n)}>${fs(ws)}</span>`, '', html`<span className=${pop(fin)}>${num(val(S))}</span>`].map((c, j) => html`<span key=${'s' + j} className=${'nuv8-s' + (j === 2 && i === n || j === 4 && fin ? ' nuv8-on' : '')}>${c}</span>`)}</div>
      <p className="nuv8-fm nuv8-m3">${T(steps[i].f)}</p></div></div><${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} />`;
  }
  function Value({ ar }) { const [k, setK] = useState(0); return html`<figure className="fig"><div className="nuv8-w nuv8-tb" dir="ltr"><${Chips} label="Question" items=${VQ.map(q => `${q[1]}<small>${q[2]}</small>`)} on=${k} pick=${setK} /></div><${ValueIn} key=${k} q=${VQ[k][0]} ar=${ar} /></figure>`; }

  /* ── section 5: the slide's figure, inside and outside the nodes ── */
  function Outside({ ar }) {
    const [x, setX] = useState(3), q = Q.inv, ys = yv(q), p = P(q.xs, ys, x), f = 1 / x, g = win([0, 7.2], [0, 2.6], [30, 4, 260, 140]), inn = x >= 2 && x <= 4;
    return html`<figure className="fig"><div className="fig-stage"><div className="nuv8-w" dir="ltr">
      ${svg(162, `The curve 1/x and the polynomial through its points at 2, 2.75 and 4, at x = ${num(x)}`, html`
        <rect x=${g.X(2)} y="4" width=${g.X(4) - g.X(2)} height="140" fill="var(--nk)" opacity=".12" />
        <${Axes} g=${g} xt=${[0, 1, 2, 4, 6]} yt=${[1, 2]} />
        <${Clip} g=${g}><path d=${g.path(t => 1 / t, .3, 7.2)} className="nuv8-c nuv8-bo" stroke="var(--nk)" /><path d=${g.path(t => P(q.xs, ys, t))} className="nuv8-c" stroke="var(--pen)" /><path d=${`M${g.X(x)} ${g.Y(p)}V${g.Y(f)}`} stroke="var(--ink)" strokeWidth="3" /></${Clip}>
        ${q.xs.map((v, k) => html`<${Dot} key=${k} g=${g} x=${v} y=${ys[k]} r=${5} />`)}
        <text x="62" y="22" className="nuv8-hl" style=${{ fill: 'var(--nk)' }}>f(x) = 1/x</text><text x="282" y=${g.Y(P(q.xs, ys, 6.6)) - 10} textAnchor="end" className="nuv8-hl" style=${{ fill: 'var(--pen)' }}>P(x)</text>`)}
      <${Cells} items=${[['P(x)', num(p, 5), 'var(--pen)'], ['1/x', num(f, 5), 'var(--nk)'], ['|error|', num(Math.abs(p - f), 5)]]} />
      <${Slide} label="x" val=${num(x)} min=${.4} max=${7} step=${.05} v=${x} set=${v => setX(+v.toFixed(4))} /></div></div>
      <${Cap} en=${inn ? 'Inside the shaded part, between the nodes, P stays very close to 1/x.' : x < 2 ? 'Left of the nodes 1/x shoots up and P does not follow. <b>Do not trust P here.</b>' : 'Right of the nodes P turns up again while 1/x goes down. <b>Do not trust P here.</b>'}
        ar=${inn ? 'جوه الجزء الملون، يعني بين النقط، المنحنيين لازقين في بعض.' : x < 2 ? 'شمال النقط الدالة بتطير لفوق و P مش وراها. <b>ما تثقش فيها هنا.</b>' : 'يمين النقط P بتطلع تاني والدالة بتنزل. <b>ما تثقش فيها هنا.</b>'} showAr=${ar} /></figure>`;
  }

  /* ── sections 7 and 8: degree one against degree two for the four functions of the exercise ── */
  const FN = [['cos x', Math.cos], ['√(1+x)', x => Math.sqrt(1 + x)], ['ln(x+1)', x => Math.log(1 + x)], ['tan x', Math.tan]], N3 = [0, .6, .9];
  function Degree({ ar }) {
    const [k, setK] = useState(0), [x, setX] = useState(.45), f = FN[k][1], y = N3.map(f), p1 = t => P(N3.slice(0, 2), y.slice(0, 2), t), p2 = t => P(N3, y, t), e1 = t => Math.abs(f(t) - p1(t)), e2 = t => Math.abs(f(t) - p2(t));
    const g = win([0, .6], [0, range([e1, e2], 0, .6)[1]], [46, 6, 240, 112]), a = e1(x), b = e2(x), yt = nice(0, g.y1), node = x < 1e-9 || Math.abs(x - .6) < 1e-9;
    return html`<figure className="fig"><div className="fig-stage"><div className="nuv8-w" dir="ltr">
      <${Chips} label="Function" items=${FN.map(q => q[0])} on=${k} pick=${setK} />
      ${svg(140, `The absolute error of degree one and of degree two for ${FN[k][0]} between 0 and 0.6`, html`<${Axes} g=${g} xt=${[0, .2, .4, .6]} yt=${yt} />
        <path d=${`M${g.X(x)} 6V118`} className="nuv8-v" /><path d=${g.path(e1)} className="nuv8-c" stroke="var(--ink)" /><path d=${g.path(e2)} className="nuv8-c" stroke="var(--pen)" />
        <${Dot} g=${g} x=${x} y=${a} /><${Dot} g=${g} x=${x} y=${b} c="var(--pen)" /><text x="50" y="18" className="nuv8-hl">|error|</text>`)}
      <${Cells} items=${[['degree 1', num(p1(x))], ['degree 2', num(p2(x)), 'var(--pen)'], ['true', num(f(x))], ['|error| 1', num(a), 'var(--ink)'], ['|error| 2', num(b), 'var(--pen)'], ['ratio', b > 1e-9 ? num(a / b, 1) : 'none']]} n=${3} />
      <${Slide} label="x (radians)" val=${num(x)} min=${0} max=${.6} step=${.05} v=${x} set=${v => setX(+v.toFixed(4))} /></div></div>
      <${Cap} en=${node ? 'At a node there is no error at all, in both degrees.' : k === 3 ? 'tan x bends more and more: the third node hardly helps at 0.45.' : `Black: two nodes. Red: three nodes, <b>${num(a / b, 1)}</b> times better at this x.`}
        ar=${node ? 'عند النقطة نفسها مفيش خطأ خالص في الدرجتين.' : k === 3 ? 'دالة tan بتتقوس أكتر وأكتر، فالنقطة التالتة مش فارقة كتير عند 0.45.' : `الأسود نقطتين، والأحمر تلات نقط وخطؤه أقل <b>${num(a / b, 1)}</b> مرة هنا.`} showAr=${ar} /></figure>`;
  }

  /* ── section 9: the divided difference table, filled column by column, then used ── */
  const DQ = [[Q.book, 'f(9), book'], [Q.q4, 'f(3), exam points']];
  const table = q => { const X = q.xs.map(dec), c = [q.ys]; for (let j = 1; j < X.length; j++) c.push(c[j - 1].slice(1).map((v, i) => div(sb(v, c[j - 1][i]), sb(X[i + j], X[i])))); return c; };
  function DividedIn({ q, ar }) {
    const { xs, ys, at } = q, n = xs.length, D = table(q), top = D.map(c => c[0]), name = ['', '1st', '2nd', '3rd', '4th'], co = xs.map((_, j) => xs.slice(0, j).reduce((p, v) => mul(p, sb(dec(at), dec(v))), [1, 1])), term = top.map((t, j) => mul(t, co[j])), S = term.reduce(add, [0, 1]), W = f => fs(f, true), N = f => { const s = W(f); return s[0] === '−' || s.includes('/') ? `(${s})` : s; };
    const steps = [{ en: 'Write x and y. The steps of x are <b>not equal</b>.', ar: 'نكتب x و y. وخطوات x <b>مش متساوية</b>.', f: `x: ${xs.map(v => num(v)).join(', ')}` },
      ...Array.from({ length: n - 1 }, (_, j) => ({ en: `Column ${name[j + 1]}: difference of two neighbours, <b>divided</b> by the x distance they span.`, ar: `العمود رقم ${j + 1}: فرق اتنين جنب بعض <b>على</b> المسافة بين أول وآخر x ليهم.`, f: `first entry: (${W(D[j][1])} − ${N(D[j][0])}) / (${num(xs[j + 1])} − ${num(xs[0])})<br>= <b>${W(D[j + 1][0])}</b>` })),
      { en: 'Now only the <b>top row</b>. Each entry is multiplied by the factors (x − node) before it.', ar: 'دلوقتي <b>الصف الأول</b> بس. كل رقم مضروب في أقواس النقط اللي قبله.', f: term.map((_, j) => j ? `${xs.slice(0, j).map(v => `(${num(+(at - v).toFixed(6))})`).join('')}·${N(top[j])}` : W(top[0])).join(' + ') },
      { en: `Add: this is f(${num(at)}). Lagrange gives the same number.`, ar: 'نجمع ونطلع الناتج. وطريقة Lagrange بتدي نفس الرقم.', f: `${term.map((t, j) => (j ? val(t) < 0 ? ' − ' : ' + ' : '') + W(typeof t === 'number' ? Math.abs(t) : j ? [Math.abs(t[0]), t[1]] : t)).join('')} = <b>${num(val(S))}</b><br>Lagrange: ${num(P(xs, yv(q), at))}` }];
    const [i, ctl] = useSteps(steps.length, 4600), use = i >= n;
    return html`<div className="fig-stage"><div className="nuv8-w" dir="ltr"><div className="nuv8-t" style=${{ gridTemplateColumns: `.7fr 1.1fr repeat(${n - 1}, 1fr)` }}>
        ${['x', 'y', ...name.slice(1, n)].map(h => html`<span key=${h} className="nuv8-h">${h}</span>`)}
        ${xs.map((v, r) => [num(v), ...D.map(c => c[r])].map((c, j) => html`<span key=${r + '-' + j} className=${j && use && r === 0 ? 'nuv8-u' : j > 1 && j === i + 1 && c != null ? 'nuv8-on' : ''}>${c == null ? '' : j ? html`<span className=${pop(j < 2 || i >= j - 1)}>${W(c)}</span>` : c}</span>`))}</div>
      <p className="nuv8-fm nuv8-m3">${T(steps[i].f)}</p></div></div><${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} />`;
  }
  function Divided({ ar }) { const [k, setK] = useState(0); return html`<figure className="fig"><div className="nuv8-w nuv8-tb" dir="ltr"><${Chips} label="Points" items=${DQ.map(q => q[1])} on=${k} pick=${setK} /></div><${DividedIn} key=${k} q=${DQ[k][0]} ar=${ar} /></figure>`; }

  window.FIGS = Object.assign(window.FIGS || {}, { 'nu-8-mix': Mix, 'nu-8-test': Test, 'nu-8-build': Build, 'nu-8-weights': Weights, 'nu-8-value': Value, 'nu-8-outside': Outside, 'nu-8-degree': Degree, 'nu-8-divided': Divided });
})();

/* ── part L9 ── */
// Numerical Analysis visuals, Lecture 9 (numerical integration, Euler, Runge-Kutta): trapezoids and parabolas under a curve with n adjustable and the true error, the exam integral in five steps,
// the error when n grows, Euler walking on slopes, one step of order two and of order four with every k in turn, and the cooling ball by three methods.
// Every area, error, k and y is computed here from the function itself; nothing is typed in.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar, pop } = window.FIGKIT;
  const CSS = `
.nuv9-w{ --nk:var(--fig-k, var(--ink)); --ns:var(--fig-s, var(--ink)); max-width:440px; margin:0 auto; color:var(--ink); }
.nuv9-svg{ display:block; width:100%; height:auto; max-width:440px !important; margin:0 auto; }
.nuv9-svg text{ fill:var(--ink); font:500 15px var(--body); }
.nuv9-svg text.nuv9-mu{ fill:var(--graphite); font-size:14.5px; }
.nuv9-svg text.nuv9-hl{ paint-order:stroke; stroke:var(--paper); stroke-width:4px; stroke-linejoin:round; font-weight:700; }
.nuv9-svg text.nuv9-it{ font-style:italic; font-family:"STIX Two Math", Georgia, serif; font-size:17px; }
.nuv9-ax{ stroke:var(--graphite); stroke-width:1.4; fill:none; } .nuv9-sf{ stroke:var(--graphite); stroke-width:1.3; opacity:.5; fill:none; }
.nuv9-cv{ stroke:var(--nk); stroke-width:3; fill:none; stroke-linejoin:round; } .nuv9-l2{ stroke:var(--pen); stroke-width:2.6; fill:none; stroke-linejoin:round; } .nuv9-l3{ stroke:var(--ok); stroke-width:2.6; fill:none; stroke-linejoin:round; } .nuv9-l0{ stroke:var(--ink); stroke-width:2.2; fill:none; stroke-linejoin:round; }
.nuv9-ds{ stroke-dasharray:6 5; stroke-width:1.8; } .nuv9-tn{ stroke-width:5; stroke-linecap:round; fill:none; }
.nuv9-a{ fill:var(--nk); opacity:.2; stroke:none; } .nuv9-b{ fill:var(--nk); opacity:.36; stroke:none; } .nuv9-e{ fill:var(--pen); opacity:.6; stroke:none; } .nuv9-v{ stroke:var(--graphite); stroke-width:1.2; fill:none; }
.nuv9-rg{ display:grid; grid-template-columns:1fr auto; gap:0 10px; align-items:center; margin:6px 0 0; font-size:.88rem; line-height:1.3; }
.nuv9-rg input{ grid-column:1 / -1; width:100%; margin:0; min-height:28px; accent-color:var(--ns); }
.nuv9-ch{ display:flex; gap:5px; margin:0 0 8px; }
.nuv9-ch button{ flex:1 1 0; min-width:0; font:600 .8rem/1.2 var(--body); min-height:36px; padding:3px 1px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.nuv9-ch button[aria-pressed="true"]{ background:var(--ns); border-color:transparent; color:#fff; }
.nuv9-ch small{ display:block; font-size:.74rem; font-weight:500; }
.nuv9-tb{ padding:12px 14px 2px; }
.nuv9-cs{ display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:6px; margin-top:8px; }
.nuv9-cs.nuv9-c2{ grid-template-columns:repeat(2, minmax(0,1fr)); } .nuv9-cs.nuv9-c4{ grid-template-columns:repeat(4, minmax(0,1fr)); gap:4px; }
.nuv9-cs > div{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:4px 2px; text-align:center; font-size:.78rem; line-height:1.3; }
.nuv9-cs b{ display:block; font-size:.95rem; font-variant-numeric:tabular-nums; } .nuv9-cs.nuv9-c4 b{ font-size:.88rem; }
.nuv9-cs > div.nuv9-of{ opacity:.35; }
.nuv9-fm{ margin:7px 0 0; text-align:center; font-size:.92rem; line-height:1.45; min-height:2.9em; font-variant-numeric:tabular-nums; }
.nuv9-fm b{ color:var(--nk); }
.nuv9-t{ display:grid; grid-template-columns:.9fr 1.5fr .9fr .9fr; border:1.5px solid var(--line); border-radius:8px; overflow:hidden; font-variant-numeric:tabular-nums; }
.nuv9-t > span{ padding:3px 4px; font-size:.88rem; line-height:1.3; text-align:center; border-top:1px solid var(--line); min-height:24px; }
.nuv9-t > span.nuv9-h{ border-top:0; font-weight:700; font-size:.8rem; background:color-mix(in srgb, var(--nk) 14%, var(--paper)); }
.nuv9-t > span.nuv9-w4{ font-weight:700; color:var(--pen); } .nuv9-t > span.nuv9-w2{ font-weight:700; color:var(--nk); }
`;
  if (!document.getElementById('nuv9-css')) { const s = document.createElement('style'); s.id = 'nuv9-css'; s.textContent = CSS; document.head.appendChild(s); }
  const T = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;

  /* numbers: rounded to d decimals, no trailing zeros, a real minus sign */
  const num = (v, d = 6) => { const r = +v.toFixed(d) || 0; return String(+r.toFixed(d)).replace('-', '−'); };
  const err = v => v < 5e-10 ? '0' : v < 5e-7 ? 'below 0.000001' : num(v);

  /* the numerical methods, each written once */
  const pts = (f, a, b, n) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, f(x)]; });
  const trap = (f, a, b, n) => { const y = pts(f, a, b, n).map(p => p[1]); return (b - a) / n / 2 * y.reduce((s, v, i) => s + v * (i && i < n ? 2 : 1), 0); };
  const sw = (i, n) => i === 0 || i === n ? 1 : i % 2 ? 4 : 2;
  const simp = (f, a, b, n) => (b - a) / n / 3 * pts(f, a, b, n).reduce((s, p, i) => s + p[1] * sw(i, n), 0);
  const step1 = (f, x, y, h) => y + h * f(x, y);
  const step2 = (f, x, y, h) => { const k1 = h * f(x, y), k2 = h * f(x + h, y + k1); return { k: [k1, k2], y: y + (k1 + k2) / 2 }; };
  const step4 = (f, x, y, h) => { const k1 = h * f(x, y), k2 = h * f(x + h / 2, y + k1 / 2), k3 = h * f(x + h / 2, y + k2 / 2), k4 = h * f(x + h, y + k3); return { k: [k1, k2, k3, k4], y: y + (k1 + 2 * k2 + 2 * k3 + k4) / 6 }; };
  const walk = (st, f, x0, y0, h, N) => { const r = [[x0, y0]]; for (let i = 0; i < N; i++) { const [x, y] = r[i]; const v = st(f, x, y, h); r.push([x0 + (i + 1) * h, typeof v === 'number' ? v : v.y]); } return r; };
  window.NU9 = { trap, simp, step1, step2, step4, walk, pts, sw, num };

  /* a graph window */
  const win = ([x0, x1], [y0, y1], [l, t, w, h]) => { const X = x => l + (x - x0) / (x1 - x0) * w, Y = y => t + h - (y - y0) / (y1 - y0) * h;
    const path = (f, a = x0, b = x1) => { let d = ''; for (let k = 0; k <= 120; k++) { const x = a + (b - a) * k / 120; d += (k ? 'L' : 'M') + X(x).toFixed(2) + ' ' + Math.max(-2000, Math.min(2000, Y(f(x)))).toFixed(2); } return d; };
    const poly = p => p.map(([x, y], k) => (k ? 'L' : 'M') + X(x).toFixed(2) + ' ' + Y(y).toFixed(2)).join('');
    return { X, Y, path, poly, box: [l, t, w, h], x0, x1, y0, y1 }; };
  const Clip = ({ g, children }) => html`<svg x=${g.box[0]} y=${g.box[1]} width=${g.box[2]} height=${g.box[3]} viewBox=${g.box.join(' ')} overflow="hidden">${children}</svg>`;
  const Axes = ({ g, xt = [], yt = [], xl = 'x', at = 0 }) => { const oy = g.Y(at), [l, t, w, h] = g.box;
    return html`<g><path d=${`M${l} ${oy}h${w + 6}m-7 -4l7 4l-7 4M${l} ${t + h}v${-h}`} className="nuv9-ax" />
      ${xt.map(v => html`<g key=${'x' + v}><path d=${`M${g.X(v)} ${oy - 3}v6`} className="nuv9-ax" /><text x=${g.X(v)} y=${t + h + 17} textAnchor="middle" className="nuv9-mu">${num(v)}</text></g>`)}
      ${yt.map(v => html`<g key=${'y' + v}><path d=${`M${l - 3} ${g.Y(v)}h6`} className="nuv9-ax" /><text x=${l - 6} y=${g.Y(v) + 5} textAnchor="end" className="nuv9-mu">${num(v)}</text></g>`)}
      <text x=${l + w + 9} y=${oy + 5} className="nuv9-it">${xl}</text></g>`; };
  const Dot = ({ g, x, y, c = 'var(--nk)', r = 5 }) => html`<circle cx=${g.X(x)} cy=${g.Y(y)} r=${r} fill=${c} stroke="var(--paper)" strokeWidth="1.8" />`;
  const Slide = ({ label, val, min, max, step, v, set }) => html`<label className="nuv9-rg"><span>${T(label)}</span><b>${val}</b><input type="range" min=${min} max=${max} step=${step} value=${v} onInput=${e => set(+e.target.value)} onChange=${() => {}} aria-label=${label.replace(/<[^>]+>/g, '')} /></label>`;
  const Chips = ({ items, on, pick }) => html`<div className="nuv9-ch">${items.map((s, j) => html`<button key=${j} aria-pressed=${String(on === j)} onClick=${() => pick(j)}>${T(s)}</button>`)}</div>`;
  const svg = (h, label, body) => html`<svg className="nuv9-svg" viewBox=${`0 0 300 ${h}`} role="img" aria-label=${label}>${body}</svg>`;
  const Cells = ({ items, n }) => html`<div className=${'nuv9-cs' + (n ? ' nuv9-c' + n : '')}>${items.map((c, j) => html`<div key=${j} className=${c[3] ? 'nuv9-of' : ''} style=${c[2] ? { borderColor: c[2] } : {}}>${T(c[0])}<b>${c[1]}</b></div>`)}</div>`;

  /* the integrals: limits, function, exact value, name */
  const sq = x => x * x, cu = x => x ** 3, at = x => 1 / (1 + x * x);
  const F = {
    sq1: { n: 'x²', s: '1 to 2', f: sq, a: 1, b: 2, ex: 7 / 3, top: 4.4, xt: [1, 1.5, 2], yt: [2, 4] },
    sq4: { n: 'x²', s: '0 to 4', f: sq, a: 0, b: 4, ex: 64 / 3, top: 17.5, xt: [0, 2, 4], yt: [8, 16] },
    cu: { n: 'x³', s: '0 to 1', f: cu, a: 0, b: 1, ex: 1 / 4, top: 1.12, xt: [0, .5, 1], yt: [.5, 1] },
    at: { n: '1/(1+x²)', s: '0 to 1', f: at, a: 0, b: 1, ex: Math.PI / 4, top: 1.2, xt: [0, .5, 1], yt: [.5, 1] },
    x4: { n: 'x⁴', s: '0 to 2', f: x => x ** 4, a: 0, b: 2, ex: 32 / 5, top: 18, xt: [0, 1, 2], yt: [8, 16] }
  };
  const chip = q => `${q.n}<small>${q.s}</small>`;
  const area = q => { const m = (q.b - q.a) * .03; return win([q.a - m, q.b + m], [0, q.top], [34, 4, 246, 140]); };

  /* ── section 1: trapezoids under the curve, n adjustable, true error ── */
  const TQ = [F.sq1, F.sq4, F.cu, F.at];
  function Trap({ ar }) {
    const [k, setK] = useState(0), [n, setN] = useState(2), q = TQ[k], g = area(q), p = pts(q.f, q.a, q.b, n), A = trap(q.f, q.a, q.b, n), h = (q.b - q.a) / n, big = A > q.ex;
    return html`<figure className="fig"><div className="fig-stage"><div className="nuv9-w" dir="ltr">
      <${Chips} items=${TQ.map(chip)} on=${k} pick=${setK} />
      ${svg(166, `${n} trapezoids under y = ${q.n} from ${q.s}`, html`
        ${p.slice(1).map((r, i) => { const l = p[i]; return html`<g key=${i}><path d=${g.poly([[l[0], 0], l, r, [r[0], 0]]) + 'Z'} className=${i % 2 ? 'nuv9-b' : 'nuv9-a'} /><path d=${g.path(q.f, l[0], r[0]) + 'Z'} className="nuv9-e" /></g>`; })}
        ${p.map((r, i) => html`<path key=${i} d=${g.poly([[r[0], 0], r])} className="nuv9-v" />`)}
        <${Axes} g=${g} xt=${q.xt} yt=${q.yt} /><path d=${g.path(q.f, q.a, q.b)} className="nuv9-cv" /><path d=${g.poly(p)} className="nuv9-l0" style=${{ strokeWidth: 1.6 }} />
        ${p.map((r, i) => html`<${Dot} key=${i} g=${g} x=${r[0]} y=${r[1]} r=${n > 8 ? 3.5 : 4.5} c="var(--ink)" />`)}`)}
      <${Cells} items=${[['trapezoidal', num(A)], ['exact', num(q.ex)], ['|error|', err(Math.abs(A - q.ex)), 'var(--pen)']]} />
      <${Slide} label=${`strips n (h = ${num(h, 4)})`} val=${n} min=${1} max=${12} step=${1} v=${n} set=${setN} /></div></div>
      <${Cap} en=${`Red = the error. The rule is a little <b>${big ? 'too big' : 'too small'}</b> here. More strips, less red.`} ar=${`الأحمر هو الخطأ. الناتج هنا <b>${big ? 'أكبر' : 'أصغر'}</b> من الحقيقي شوية، وكل ما n تزيد الأحمر يقل.`} showAr=${ar} /></figure>`;
  }

  /* ── section 4: Simpson's parabolas with the weights written on the points ── */
  const SQ = [F.at, F.cu, F.x4];
  const para = (p, q, r) => x => p[1] * (x - q[0]) * (x - r[0]) / (p[0] - q[0]) / (p[0] - r[0]) + q[1] * (x - p[0]) * (x - r[0]) / (q[0] - p[0]) / (q[0] - r[0]) + r[1] * (x - p[0]) * (x - q[0]) / (r[0] - p[0]) / (r[0] - q[0]);
  const wc = w => w === 4 ? 'var(--pen)' : w === 2 ? 'var(--nk)' : 'var(--ink)';
  function Simpson({ ar }) {
    const [k, setK] = useState(2), [n, setN] = useState(2), q = SQ[k], g = area(q), p = pts(q.f, q.a, q.b, n), S = simp(q.f, q.a, q.b, n), Tr = trap(q.f, q.a, q.b, n), zero = Math.abs(S - q.ex) < 5e-10;
    return html`<figure className="fig"><div className="fig-stage"><div className="nuv9-w" dir="ltr">
      <${Chips} items=${SQ.map(chip)} on=${k} pick=${setK} />
      ${svg(166, `Simpson's rule with ${n} intervals: ${n / 2} parabolas over y = ${q.n}`, html`
        ${Array.from({ length: n / 2 }, (_, i) => { const a = p[2 * i], m = p[2 * i + 1], b = p[2 * i + 2], P = para(a, m, b); return html`<g key=${i}><path d=${g.path(P, a[0], b[0]) + `L${g.X(b[0])} ${g.Y(0)}L${g.X(a[0])} ${g.Y(0)}Z`} className=${i % 2 ? 'nuv9-b' : 'nuv9-a'} /><path d=${g.path(P, a[0], b[0])} className="nuv9-l2 nuv9-ds" style=${{ strokeWidth: 2.4 }} /></g>`; })}
        ${p.map((r, i) => html`<path key=${i} d=${g.poly([[r[0], 0], r])} className="nuv9-v" />`)}
        <${Axes} g=${g} xt=${q.xt} yt=${q.yt} /><path d=${g.path(q.f, q.a, q.b)} className="nuv9-cv" style=${{ strokeWidth: 2.2 }} />
        ${p.map((r, i) => html`<g key=${i}><${Dot} g=${g} x=${r[0]} y=${r[1]} r=${4.5} c=${wc(sw(i, n))} /><text x=${g.X(r[0])} y=${g.Y(r[1]) - 8} textAnchor="middle" className="nuv9-hl" style=${{ fill: wc(sw(i, n)) }}>${sw(i, n)}</text></g>`)}`)}
      <${Cells} n="4" items=${[['Simpson', num(S)], ['exact', num(q.ex)], ['|error|', zero ? '0' : num(Math.abs(S - q.ex)), 'var(--pen)'], ['trapez. |error|', num(Math.abs(Tr - q.ex))]]} />
      <${Slide} label="intervals n (even only)" val=${n} min=${2} max=${12} step=${2} v=${n} set=${setN} /></div></div>
      <${Cap} en=${zero ? 'x³ has degree 3: Simpson is <b>exact</b> with any even n ‡.' : `One dashed parabola per <b>two</b> intervals. The numbers are the <b>weights</b>.${k === 2 ? ' (x⁴ is our own example.)' : ''}`}
        ar=${zero ? 'الدرجة التالتة: ناتج Simpson <b>مظبوط بالظبط</b> ‡.' : `كل parabola متقطع بياخد <b>فترتين</b>، والأرقام هي <b>الأوزان</b>.${k === 2 ? ' (مثال من عندنا.)' : ''}`} showAr=${ar} /></figure>`;
  }

  /* ── section 6: the exam question in five steps, one table for both rules ── */
  const EQ = [F.at, F.cu, F.sq4, F.sq1];
  function ExamIn({ q, ar }) {
    const n = 4, p = pts(q.f, q.a, q.b, n), h = (q.b - q.a) / n, y = p.map(r => r[1]), ends = y[0] + y[4], mid = y[1] + y[2] + y[3], odd = y[1] + y[3], A = trap(q.f, q.a, q.b, n), S = simp(q.f, q.a, q.b, n), N = v => num(v), dv = d => (num(h) === '1' ? '1/' : num(h) + '/') + d;
    const steps = [
      { en: '<b>Step 1:</b> h = (b − a)/n.', ar: '<b>الخطوة 1:</b> نحسب h.', f: `h = (${num(q.b)} − ${num(q.a)}) / 4 = <b>${N(h)}</b>` },
      { en: '<b>Step 2:</b> 5 points, 5 values of y.', ar: '<b>الخطوة 2:</b> خمس نقط وخمس قيم y.', f: `x goes up by ${N(h)}, and y = ${q.n}` },
      { en: '<b>Step 3:</b> trapezoidal: ends once, all the rest times 2.', ar: '<b>الخطوة 3:</b> قاعدة trapezoidal: الطرفين مرة والباقي في 2.', f: `T = ${dv(2)} [${N(ends)} + 2(${N(mid)})]<br>= <b>${N(A)}</b>` },
      { en: '<b>Step 4:</b> n = 4 is even. Simpson: odd times 4, inner even times 2.', ar: '<b>الخطوة 4:</b> العدد زوجي. قاعدة Simpson: الفردي في 4 والزوجي اللي جوه في 2.', f: `S = ${dv(3)} [${N(ends)} + 4(${N(odd)}) + 2(${N(y[2])})]<br>= <b>${N(S)}</b>` },
      { en: '<b>Step 5:</b> error = |exact − approximate|.', ar: '<b>الخطوة 5:</b> الخطأ هو الفرق من غير إشارة.', f: `exact = ${N(q.ex)}<br>errors: T <b>${err(Math.abs(q.ex - A))}</b>, S <b>${err(Math.abs(q.ex - S))}</b>` }];
    const [i, ctl] = useSteps(steps.length, 3800);
    return html`<div className="fig-stage"><div className="nuv9-w" dir="ltr">
        <div className="nuv9-t"><span className="nuv9-h">x</span><span className="nuv9-h">y</span><span className="nuv9-h">T weight</span><span className="nuv9-h">S weight</span>
          ${p.map((r, j) => [html`<span key=${'x' + j} className=${pop(i >= 1)}>${N(r[0])}</span>`, html`<span key=${'y' + j} className=${pop(i >= 1)}>${N(r[1])}</span>`,
            html`<span key=${'t' + j} className=${(j && j < n ? 'nuv9-w2 ' : '') + pop(i >= 2)}>${j && j < n ? 2 : 1}</span>`, html`<span key=${'s' + j} className=${(sw(j, n) > 1 ? 'nuv9-w' + sw(j, n) + ' ' : '') + pop(i >= 3)}>${sw(j, n)}</span>`])}</div>
        <p className="nuv9-fm">${T(steps[i].f)}</p></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} />`;
  }
  function Exam({ ar }) { const [k, setK] = useState(0); return html`<figure className="fig"><div className="nuv9-w nuv9-tb" dir="ltr"><${Chips} items=${EQ.map(chip)} on=${k} pick=${setK} /></div><${ExamIn} key=${k} q=${EQ[k]} ar=${ar} /></figure>`; }

  /* ── section 8: how the two errors shrink when n grows (the rocket of the book) ── */
  const rk = t => 2000 * Math.log(140000 / (140000 - 2100 * t)) - 9.8 * t;
  const RX = simp(rk, 8, 30, 2000);
  function Errors({ ar }) {
    const [n, setN] = useState(2), Ns = [2, 4, 6, 8, 10, 12, 14, 16], E = r => m => Math.abs(r(rk, 8, 30, m) - RX), eT = E(trap), eS = E(simp), g = win([1, 17], [-3.3, 2.8], [52, 6, 230, 132]), L = Math.log10, d = v => num(v, v < .01 ? 5 : v < 1 ? 3 : 2);
    return html`<figure className="fig"><div className="fig-stage"><div className="nuv9-w" dir="ltr">
      ${svg(164, 'The error of both rules for the rocket integral against n, on a scale where every line is ten times smaller', html`
        ${[2, 1, 0, -1, -2, -3].map(v => html`<g key=${v}><path d=${`M52 ${g.Y(v)}h230`} stroke="var(--line)" strokeWidth="1" />${v % 2 === 0 && html`<text x="46" y=${g.Y(v) + 5} textAnchor="end" className="nuv9-mu">${num(10 ** v)}</text>`}</g>`)}
        ${Ns.map(v => html`<text key=${v} x=${g.X(v)} y="157" textAnchor="middle" className="nuv9-mu">${v}</text>`)}
        <path d=${`M${g.X(n)} 6V138`} className="nuv9-v" strokeDasharray="4 4" />
        <path d=${g.poly(Ns.map(m => [m, L(eT(m))]))} className="nuv9-l0" /><path d=${g.poly(Ns.map(m => [m, L(eS(m))]))} className="nuv9-l2" />
        ${Ns.map(m => html`<g key=${m}><${Dot} g=${g} x=${m} y=${L(eT(m))} r=${m === n ? 6 : 4} c="var(--ink)" /><${Dot} g=${g} x=${m} y=${L(eS(m))} r=${m === n ? 6 : 4} c="var(--pen)" /></g>`)}
        <text x="276" y=${g.Y(L(eT(13))) - 9} textAnchor="end" className="nuv9-hl">trapezoidal</text><text x="276" y=${g.Y(L(eS(12))) - 10} textAnchor="end" className="nuv9-hl" style=${{ fill: 'var(--pen)' }}>Simpson</text>`)}
      <${Cells} n="2" items=${[[`trapezoidal, n = ${n}`, num(trap(rk, 8, 30, n), 2) + ' m'], [`Simpson, n = ${n}`, num(simp(rk, 8, 30, n), 2) + ' m', 'var(--pen)'], ['|error|', d(eT(n)) + ' m'], ['|error|', d(eS(n)) + ' m', 'var(--pen)']]} />
      <${Slide} label="intervals n" val=${n} min=${2} max=${16} step=${2} v=${n} set=${setN} /></div></div>
      <${Cap} en=${`Each line down is 10 times smaller. From n = 2 to 4 the trapezoidal error is divided by <b>${num(eT(2) / eT(4), 1)}</b>, Simpson's by <b>${num(eS(2) / eS(4), 1)}</b>.`}
        ar=${`كل خط لتحت أصغر 10 مرات. لما n تتضاعف من 2 لـ 4 خطأ trapezoidal بيتقسم على <b>${num(eT(2) / eT(4), 1)}</b> وخطأ Simpson على <b>${num(eS(2) / eS(4), 1)}</b>.`} showAr=${ar} /></figure>`;
  }

  /* ── section 10: Euler walks on slopes. y' = x + y, y(0) = 1 ── */
  const G = (x, y) => x + y, GX = x => 2 * Math.exp(x) - x - 1;
  const Field = ({ g, xs, ys, f }) => html`<g>${xs.map(x => ys.map(y => { const sx = g.box[2] / (g.x1 - g.x0), sy = g.box[3] / (g.y1 - g.y0), a = Math.atan2(f(x, y) * sy, sx), c = 7 * Math.cos(a), s = 7 * Math.sin(a); return html`<path key=${x + '-' + y} d=${`M${(g.X(x) - c).toFixed(1)} ${(g.Y(y) + s).toFixed(1)}L${(g.X(x) + c).toFixed(1)} ${(g.Y(y) - s).toFixed(1)}`} className="nuv9-sf" />`; }))}</g>`;
  const EN = [1, 2, 4, 10];
  function Euler({ ar }) {
    const [k, setK] = useState(1), [i, setI] = useState(1), N = EN[k], h = 1 / N, r = walk(step1, G, 0, 1, h, N), [x, y] = r[i], g = win([-.05, 1.08], [.7, 3.7], [30, 4, 250, 146]), last = i === N, m = G(x, y);
    return html`<figure className="fig"><div className="fig-stage"><div className="nuv9-w" dir="ltr">
      <${Chips} items=${EN.map(v => 'h = ' + num(1 / v))} on=${k} pick=${j => { setK(j); setI(1); }} />
      ${svg(170, `Euler's method for y' = x + y with h = ${num(h)}, after ${i} steps`, html`
        <${Axes} g=${g} xt=${[0, .5, 1]} yt=${[1, 2, 3]} at=${.7} />
        <${Clip} g=${g}><${Field} g=${g} f=${G} xs=${[.1, .3, .5, .7, .9]} ys=${[1, 1.5, 2, 2.5, 3, 3.5]} /><path d=${g.path(GX, 0, 1.08)} className="nuv9-cv" /></${Clip}>
        <path d=${g.poly(r.slice(0, i + 1))} className="nuv9-l2" />
        <path d=${g.poly([[x, y], [x, GX(x)]])} className="nuv9-l0 nuv9-ds" />
        ${r.slice(0, i + 1).map((p, j) => html`<${Dot} key=${j} g=${g} x=${p[0]} y=${p[1]} r=${N > 4 ? 4 : 5} c="var(--pen)" />`)}
        <text x="60" y="30" className="nuv9-hl" style=${{ fill: 'var(--nk)' }}>exact curve</text><text x="60" y="50" className="nuv9-hl" style=${{ fill: 'var(--pen)' }}>Euler</text>`)}
      <${Cells} n="4" items=${[[`x<sub>${i}</sub>`, num(x)], [`y<sub>${i}</sub>`, num(y, 4), 'var(--pen)'], ['exact', num(GX(x), 4), 'var(--nk)'], ['|error|', num(Math.abs(GX(x) - y), 4)]]} />
      <${Slide} label="steps walked" val=${`${i} of ${N}`} min=${0} max=${N} step=${1} v=${i} set=${setI} /></div></div>
      <${Cap} en=${last ? `Reached x = 1. Try a smaller h: the error shrinks.` : `The slope here is x + y = <b>${num(m, 4)}</b>. The next step keeps it for the whole h.`}
        ar=${last ? 'وصلنا عند 1. جرب h أصغر والخطأ هيقل.' : `الميل هنا قيمته <b>${num(m, 4)}</b>، والخطوة الجاية هتمشي بيه لحد آخرها.`} showAr=${ar} /></figure>`;
  }

  /* ── sections 11 and 12: one step drawn on its slopes, every k in turn. y' = x + y, y(0) = 1 ── */
  const KC = ['var(--nk)', 'var(--pen)', 'var(--ok)', 'var(--ink)'], HS = [1, .5, .1];
  // where each k is measured: [part of h, the point's height above y0]
  const spots = (o, k) => o === 2 ? [[0, 0], [1, k[0]]] : [[0, 0], [.5, k[0] / 2], [.5, k[1] / 2], [1, k[2]]];
  function StepIn({ o, h, ar }) {
    const x0 = 0, y0 = 1, R = o === 2 ? step2(G, x0, y0, h) : step4(G, x0, y0, h), k = R.k, sp = spots(o, k), avg = R.y - y0, ex = GX(h), n = v => num(v), top = Math.max(...k), half = num(h / 2);
    const line = j => { const [a, d] = sp[j]; return `k<sub>${j + 1}</sub> = h · f(${num(a * h)}, ${n(y0 + d)}) = ${num(h)} × ${n(k[j] / h)} = <b>${n(k[j])}</b>`; };
    const steps = [
      { en: 'We know the point (0, 1) and the slope rule. The exact curve (dashed) is hidden from us.', ar: 'معانا نقطة البداية وقانون الميل بس. المنحنى المتقطع هو الحل الحقيقي اللي مش عارفينه.', f: `y′ = x + y, y(0) = 1, h = ${num(h)}` },
      { en: '<b>k₁:</b> the slope at the <b>start</b>.' + (o === 2 ? ' Follow it to the end.' : ' Follow it to the <b>middle</b>.'), ar: 'أول واحدة: الميل عند <b>البداية</b>، ونمشي بيه لحد ' + (o === 2 ? 'الآخر.' : '<b>النص</b>.'), f: line(0) },
      ...(o === 2 ? [{ en: '<b>k₂:</b> the slope at the <b>end</b>, at the point where k₁ took us.', ar: 'التانية: الميل عند <b>الآخر</b>، في النقطة اللي وصلنا لها بالأولى.', f: line(1) }]
        : [{ en: '<b>k₂:</b> the slope at the middle, at height y + k₁/2. Go back and follow it to the middle.', ar: 'التانية: الميل عند النص بعد نص الأولى. نرجع للبداية ونمشي بيه للنص تاني.', f: line(1) },
          { en: '<b>k₃:</b> the middle again, now at height y + k₂/2. Go back and follow it to the <b>end</b>.', ar: 'التالتة: النص تاني بس بعد نص التانية. نرجع ونمشي بيه لحد <b>الآخر</b>.', f: line(2) },
          { en: '<b>k₄:</b> the slope at the <b>end</b>, at height y + k₃.', ar: 'الرابعة: الميل عند <b>الآخر</b> بعد التالتة كاملة.', f: line(3) }]),
      { en: o === 2 ? 'Go back and take the <b>average</b> of the two.' : 'Weights 1, 2, 2, 1, over 6: one real step.', ar: o === 2 ? 'نرجع للبداية وناخد <b>متوسط</b> الاتنين.' : 'الأوزان 1 و 2 و 2 و 1 على 6: دي الخطوة الحقيقية.',
        f: (o === 2 ? `y<sub>1</sub> = 1 + (${n(k[0])} + ${n(k[1])}) / 2` : `y<sub>1</sub> = 1 + (${n(k[0])} + 2·${n(k[1])} + 2·${n(k[2])} + ${n(k[3])}) / 6`) + `<br>= <b>${n(R.y)}</b> &nbsp; exact ${n(ex)}` }];
    const [i, ctl] = useSteps(steps.length, 4200), fin = i === steps.length - 1;
    const g = win([-.08 * h, 1.2 * h], [y0 - .2 * top, y0 + 1.14 * top], [16, 4, 268, 150]), sx = g.box[2] / (g.x1 - g.x0), sy = g.box[3] / (g.y1 - g.y0);
    const tan = (j, L) => { const [a, d] = sp[j], s = k[j] / h, t = Math.atan2(s * sy, sx), c = L * Math.cos(t), v = L * Math.sin(t), px = g.X(a * h), py = g.Y(y0 + d); return `M${(px - c).toFixed(1)} ${(py + v).toFixed(1)}L${(px + c).toFixed(1)} ${(py - v).toFixed(1)}`; };
    const reach = o === 2 ? [1] : [.5, .5, 1], lab = o === 2 ? [[8, 16, 'start'], [-12, -6, 'end']] : [[8, 16, 'start'], [12, 16, 'start'], [-12, -7, 'end'], [-12, -6, 'end']];
    return html`<div className="fig-stage"><div className="nuv9-w" dir="ltr">
        ${svg(174, `One Runge-Kutta step of order ${o === 2 ? 'two' : 'four'} with h = ${num(h)}`, html`
          <path d="M12 154H292M${g.X(0)} 154V8M${g.X(h)} 154V8" className="nuv9-v" />${o === 4 && html`<path d=${`M${g.X(h / 2)} 154V8`} className="nuv9-v" strokeDasharray="3 5" />`}
          <text x=${g.X(0)} y="171" textAnchor="middle" className="nuv9-mu">0</text>${o === 4 && html`<text x=${g.X(h / 2)} y="171" textAnchor="middle" className="nuv9-mu">${half}</text>`}<text x=${g.X(h)} y="171" textAnchor="middle" className="nuv9-mu">${num(h)}</text>
          <${Clip} g=${g}><path d=${g.path(GX, 0, 1.2 * h)} className="nuv9-sf" strokeDasharray="5 5" style=${{ strokeWidth: 2.4, opacity: .8 }} />
            ${reach.map((a, j) => html`<path key=${j} d=${g.poly([[0, y0], [a * h, y0 + a * k[j]]])} className=${'nuv9-l0 nuv9-ds ' + pop(i >= j + 1)} style=${{ stroke: KC[j] }} />`)}
            ${sp.map((_, j) => html`<path key=${j} d=${tan(j, i === j + 1 ? 26 : 15)} className=${'nuv9-tn ' + pop(i >= j + 1)} style=${{ stroke: KC[j] }} />`)}
            <path d=${g.poly([[0, y0], [h, R.y]])} className=${'nuv9-l0 ' + pop(fin)} style=${{ strokeWidth: 3 }} /></${Clip}>
          ${sp.map(([a, d], j) => html`<g key=${j} className=${pop(i >= j + 1)}><${Dot} g=${g} x=${a * h} y=${y0 + d} r=${4.5} c=${KC[j]} /><text x=${g.X(a * h) + lab[j][0]} y=${g.Y(y0 + d) + lab[j][1]} textAnchor=${lab[j][2]} className="nuv9-hl" style=${{ fill: KC[j] }}>k${'₁₂₃₄'[j]}</text></g>`)}
          <${Dot} g=${g} x=${0} y=${y0} r=${5} c="var(--ink)" /><g className=${pop(fin)}><${Dot} g=${g} x=${h} y=${R.y} r=${6} c="var(--ink)" /><text x=${g.X(h) + 9} y=${g.Y(R.y) + 5} className="nuv9-hl">y₁</text></g>`)}
        <${Cells} n=${o === 2 ? 2 : 4} items=${k.map((v, j) => [`k<sub>${j + 1}</sub>`, i >= j + 1 ? n(v) : '?', KC[j], i < j + 1])} />
        <p className="nuv9-fm">${T(steps[i].f)}</p></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} />`;
  }
  const oneStep = o => function OneStep({ ar }) { const [j, setJ] = useState(0); return html`<figure className="fig"><div className="nuv9-w nuv9-tb" dir="ltr"><${Chips} items=${HS.map(h => 'h = ' + h + (h === .1 ? '<small>the example</small>' : '<small>ours</small>'))} on=${j} pick=${setJ} /></div><${StepIn} key=${j} o=${o} h=${HS[j]} ar=${ar} /></figure>`; };

  /* ── section 14: the cooling ball of the book by three methods ── */
  const B = (t, y) => -2.2067e-12 * (y ** 4 - 81e8), BN = [1, 2, 4, 8, 16], BX = walk(step4, B, 0, 1200, 4, 120), exB = BX[120][1];
  function Ball({ ar }) {
    const [k, setK] = useState(1), N = BN[k], h = 480 / N, W = [step1, step2, step4].map(s => walk(s, B, 0, 1200, h, N)), lo = Math.min(300, ...W.flat().map(p => p[1])), g = win([0, 490], [lo - 60, 1260], [44, 4, 240, 146]), end = W.map(w => w[N][1]), C = ['var(--pen)', 'var(--ok)', 'var(--ink)'];
    return html`<figure className="fig"><div className="fig-stage"><div className="nuv9-w" dir="ltr">
      <${Chips} items=${BN.map(v => `h = ${480 / v}`)} on=${k} pick=${setK} />
      ${svg(170, `Temperature of the ball by Euler, order two and order four with h = ${h}`, html`
        <${Axes} g=${g} xt=${[0, 240, 480]} yt=${lo < 0 ? [-600, 0, 600, 1200].filter(v => v > lo - 60) : [400, 800, 1200]} xl="t" at=${lo - 60} />
        <path d=${g.poly(BX)} className="nuv9-cv" style=${{ strokeWidth: 5, opacity: .55 }} />
        ${W.map((w, j) => html`<g key=${j}><path d=${g.poly(w)} className="nuv9-l0" style=${{ stroke: C[j] }} />${w.map((p, m) => html`<${Dot} key=${m} g=${g} x=${p[0]} y=${p[1]} r=${N > 8 ? 3 : 4} c=${C[j]} />`)}</g>`)}`)}
      <${Cells} n="4" items=${[['Euler', num(end[0], 2), C[0]], ['order two', num(end[1], 2), C[1]], ['order four', num(end[2], 2), C[2]], ['exact', num(exB, 2), 'var(--nk)']]} /></div></div>
      <${Cap} en=${`θ(480) in kelvin. ${N === 1 ? 'One giant step: <b>all three are bad</b>.' : N === 2 ? 'Two steps: order two and four are already near, Euler is lost.' : 'Smaller h: everybody gets closer, <b>order four first</b>.'}`}
        ar=${`الحرارة عند 480 ثانية. ${N === 1 ? 'خطوة واحدة عملاقة: <b>التلاتة وحشين</b>.' : N === 2 ? 'خطوتين: التانية والرابعة قربوا، و Euler تايه.' : 'كل ما h تصغر الكل بيقرب، و <b>الدرجة الرابعة أولهم</b>.'}`} showAr=${ar} /></figure>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'nu-9-trap': Trap, 'nu-9-simpson': Simpson, 'nu-9-exam': Exam, 'nu-9-errors': Errors, 'nu-9-euler': Euler, 'nu-9-heun': oneStep(2), 'nu-9-rk4': oneStep(4), 'nu-9-ball': Ball });
})();
