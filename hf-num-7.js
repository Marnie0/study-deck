// Head First chapter for Numerical Analysis Lecture 7 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Newton forward and backward interpolation: the census table, interpolation and extrapolation, the Weierstrass theorem, the forward and backward differences, the two formulas, the four examples of the slides,
// the solved exercises, the exam essays, Sheet 5 and Sheet 6. Every fact comes from the lecture's notes; analogies marked "ours" are ours.
// The difference tables, p, the terms and the sums on the pages are computed below from the x and y of each question; this file needs nothing from the visuals file.
(function () {
  const H = window.HF; H.chapters.num = H.chapters.num || {};
  const { html, T } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-num7')) {
    const s = document.createElement('style'); s.id = 'hf-css-num7';
    s.textContent = `
.hfb .hfp math.tml-display{ margin:.25em 0; overflow:hidden; } .hfb .hfp .mw-d{ margin:.2em 0; line-height:1.9; }
.hfb .hf-num7-ex{ border:1.6px solid var(--hf-line); border-radius:8px; padding:6px 10px; background:var(--paper); }
.hfb .hf-num7-ex.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 26%, transparent); }
.hfb .hf-num7-ex > b.t{ display:block; font:800 13.5px/1.25 var(--body); color:var(--hf-k); margin-bottom:2px; }
.hfb .hf-num7-ex > p{ margin:0; font-size:14px; line-height:1.4; color:var(--ink); } .hf-ar .hf-num7-ex > p, .hf-ar .hf-num7-ex > b.t{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-num7-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-num7-tb > span{ padding:4px 8px; font-size:13.8px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); display:flex; align-items:center; }
.hfb .hf-num7-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); } .hfb .hf-num7-tb > span.k{ background:var(--hf-grey); font-weight:600; }
.hf-ar .hf-num7-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-num7-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; counter-reset:n7; }
.hfb .hf-num7-ol li{ position:relative; padding-left:26px; font-size:14.2px; line-height:1.38; color:var(--ink); counter-increment:n7; }
.hfb .hf-num7-ol li::before{ content:counter(n7); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-num7-ol li{ padding-left:0; padding-right:26px; line-height:1.55; font-family:"IBM Plex Sans Arabic", var(--body); } .hf-ar .hf-num7-ol li::before{ left:auto; right:0; top:2px; }
.hfb .hf-num7-t{ width:100%; border-collapse:collapse; direction:ltr; font:500 13.2px/1.3 var(--body); font-variant-numeric:tabular-nums; color:var(--ink); }
.hfb .hf-num7-t th, .hfb .hf-num7-t td{ border:1px solid var(--hf-grey2); padding:2px; text-align:center; height:22px; white-space:nowrap; } .hfb .hf-num7-t th{ background:var(--hf-line); color:var(--paper); font-weight:700; }
.hfb .hf-num7-t.sm{ font-size:12.6px; } .hfb .hf-num7-t.sm th, .hfb .hf-num7-t.sm td{ height:20px; padding:1px; }
.hfb .hf-num7-t td.x{ background:var(--hf-grey); } .hfb .hf-num7-t td.f{ background:color-mix(in srgb, var(--hf-k) 24%, var(--paper)); font-weight:700; } .hfb .hf-num7-t td.b{ background:color-mix(in srgb, var(--hf-red) 18%, var(--paper)); font-weight:700; } .hfb .hf-num7-t td.f.b{ background:linear-gradient(135deg, color-mix(in srgb, var(--hf-k) 26%, var(--paper)) 50%, color-mix(in srgb, var(--hf-red) 20%, var(--paper)) 50%); }
.hfb .hf-num7-t td button{ min-width:44px; height:30px; padding:0 4px; border:1.5px dashed var(--hf-hand); border-radius:6px; background:var(--paper); color:var(--hf-hand); font:700 14px/1 var(--body); cursor:pointer; } .hfb .hf-num7-t td.sh{ color:var(--ok); font-weight:700; height:34px; } .hfb .hf-num7-t.dr td{ height:34px; }
.hfb .hf-num7-n{ margin:3px 0 0; font:500 12.8px/1.35 var(--body); color:var(--graphite); text-align:center; } .hf-ar .hf-num7-n{ font-family:"IBM Plex Sans Arabic", var(--body); }
.hfb .hf-num7-w{ direction:ltr; border:1.6px solid var(--hf-k); border-radius:8px; padding:6px 10px; background:var(--paper); display:grid; gap:3px; font:500 14px/1.4 var(--body); font-variant-numeric:tabular-nums; color:var(--ink); } .hfb .hf-num7-w.b{ border-color:var(--hf-red); }
.hfb .hf-num7-w .z{ border-top:1.5px solid var(--hf-grey2); padding-top:4px; } .hfb .hf-num7-w .z b{ color:var(--hf-k); font-size:15px; } .hfb .hf-num7-w.b .z b{ color:var(--hf-red); } .hfb .hf-num7-w i{ font-style:normal; white-space:nowrap; }
.hfb .hf-num7-f{ display:inline-grid; vertical-align:middle; text-align:center; line-height:1.18; margin:0 2px; font-size:.95em; } .hfb .hf-num7-f > span + span{ border-top:1.3px solid currentColor; }
.hfb .hf-num7-rp{ display:grid; gap:5px; direction:ltr; }
.hfb .hf-num7-rp .q{ margin:0; font:600 13.8px/1.35 var(--body); color:var(--ink); } .hfb .hf-num7-rp .q small{ font:600 12.5px/1 var(--body); color:var(--graphite); }
.hfb .hf-num7-rp .os{ display:grid; gap:4px; margin-top:3px; } .hfb .hf-num7-rp .os button{ font:600 13.5px/1.2 var(--body); min-height:32px; padding:3px 4px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:center; }
.hfb .hf-num7-rp .os button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); } .hfb .hf-num7-rp .os button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 11%, var(--paper)); }
.hfb .hf-num7-rp .w{ margin:0; min-height:50px; border-left:3px solid var(--hf-k); padding-left:9px; font-size:13.5px; line-height:1.36; color:var(--ink); } .hf-ar .hf-num7-rp .w[dir=rtl]{ border-left:0; padding-left:0; border-right:3px solid var(--hf-k); padding-right:9px; font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-num7-svg{ display:block; width:100%; height:auto; } .hfb .hf-num7-svg text{ fill:var(--ink); font:600 14.5px var(--body); direction:ltr; }
.hfb .hf-num7-svg .c{ fill:none; stroke:var(--hf-k); stroke-width:3; } .hfb .hf-num7-svg .g{ fill:none; stroke:var(--graphite); stroke-width:1.3; } .hfb .hf-num7-svg .d{ stroke-dasharray:4 4; }
`;
    document.head.appendChild(s);
  }

  /* numbers and the method, written once: differences, p, terms, sum */
  const cl = v => +v.toFixed(11) || 0;
  const num = (v, d = 7) => { const r = +v.toFixed(d) || 0; return r.toFixed(d).replace(/\.?0+$/, m => m[0] === '.' ? '' : d ? '' : m).replace('-', '−'); };
  const sm = (v, d) => v && Math.abs(v) < 10 ** (1 - d) ? num(v, Math.min(12, 1 - Math.floor(Math.log10(Math.abs(v))))) : num(v, d);
  const isx = (v, d) => Math.abs(v - +v.toFixed(d)) < 1e-11, par = s => s[0] === '−' ? `(${s})` : s, sup = k => k > 1 ? `<sup>${k}</sup>` : '', FACT = [1, 1, 2, 6, 24, 120, 720, 5040];
  const diffs = y => { const D = [y]; while (D[D.length - 1].length > 1) { const c = D[D.length - 1]; D.push(c.slice(1).map((v, i) => cl(v - c[i]))); } while (D.length > 2 && D[D.length - 1].every(v => v === 0)) D.pop(); return D; };
  const terms = (D, p, back) => D.map((c, k) => { let q = 1; const f = []; for (let j = 0; j < k; j++) { const g = back ? p + j : p - j; f.push(g); q *= g; } const d = back ? c[c.length - 1] : c[0]; return { k, d, f, v: q / FACT[k] * d }; });
  const solve = ({ x, y, at, back }) => { const D = diffs(y), h = cl(x[1] - x[0]), s = back ? x[x.length - 1] : x[0], p = cl((at - s) / h), t = terms(D, p, back); return { D, h, s, p, t, v: t.reduce((a, r) => a + r.v, 0) }; };
  const F = (a, b) => `<span class="hf-num7-f"><span>${a}</span><span>${b}</span></span>`;

  // a difference table; path: f = top row, b = last of each column, fb = both; u: differences in units of 10^-u
  const DT = ({ x, y, path = '', u, sm: small, xh = 'x', yh = 'y' }) => { const D = diffs(y), q = u ? 10 ** u : 1, ar = useAr();
    return html`<div className="hf-in"><table className=${'hf-num7-t' + (small || x.length > 5 ? ' sm' : '')}><thead><tr><th>${xh}</th><th>${yh}</th>${D.slice(1).map((_, k) => html`<th key=${k}>${T('Δ' + sup(k + 1))}</th>`)}</tr></thead><tbody>
      ${x.map((v, i) => html`<tr key=${i}><td className="x">${num(v)}</td>${D.map((c, k) => html`<td key=${k} className=${[path.includes('f') && i === 0 ? 'f' : '', path.includes('b') && i === c.length - 1 ? 'b' : ''].join(' ').trim()}>${i < c.length ? num(k ? c[i] * q : c[i]) : ''}</td>`)}</tr>`)}</tbody></table>
      ${u ? html`<p className="hf-num7-n">${T(ar ? `الفروق مكتوبة بوحدة <bdi dir="ltr">${num(1 / q)}</bdi>` : `differences in units of ${num(1 / q)}`)}</p>` : null}</div>`; };

  // the substitution, one term a line (brief: p and the sum only); d: decimals written
  const Work = ({ P, d = 6, brief, name }) => { const S = solve(P), g = P.back ? '∇' : 'Δ', y = P.back ? 'y<sub>n</sub>' : 'y<sub>0</sub>', o = P.back ? '+' : '−', E = v => isx(v, d) ? '=' : '≈';
    const pl = `p = ${F(P.back ? 'x − x<sub>n</sub>' : 'x − x<sub>0</sub>', 'h')} = ${F(num(P.at) + ' − ' + par(num(S.s)), num(S.h))} = <b>${num(S.p)}</b>`;
    const line = r => r.k === 1 ? `p ${g}${y} = ${par(num(r.f[0]))}(${num(r.d)}) ${E(r.v)} <b>${sm(r.v, d)}</b>` : `<i>${F('p(p' + o + '1)' + (r.k > 2 ? '…' : ''), r.k + '!')}${g}${sup(r.k)}${y} =</i> <i>${F(r.f.map((f, i) => i ? `(${num(f)})` : par(num(f))).join(''), FACT[r.k])}(${num(r.d)})</i> <i>${E(r.v)} <b>${sm(r.v, d)}</b></i>`;
    const ap = S.t.every(r => isx(r.v, d)) && isx(S.v, d) ? '=' : '≈', sum = S.t.map((r, i) => `<i>${(i ? r.v < 0 ? '− ' : '+ ' : r.v < 0 ? '−' : '') + (i ? sm : num)(Math.abs(r.v), i ? d : 7)}</i>`).join(' ');
    return html`<div className=${'hf-num7-w hf-in' + (P.back ? ' b' : '')}><div>${T(pl)}</div>${brief ? null : S.t.slice(1).map(r => html`<div key=${r.k}>${T(line(r))}</div>`)}<div className="z">${T(`${name || 'f(' + num(P.at) + ')'} = ${sum} <i>${ap} <b>${num(S.v, d)}</b></i>`)}</div></div>`; };

  // sharpen your pencil: the entries of the table are hidden; work each one out, then tap it
  function Blanks({ id, x, y }) { const ar = useAr(), [o, setO] = H.K.useSlot(id, {}), D = diffs(y);
    return html`<div className="hf-in"><table className="hf-num7-t dr"><thead><tr><th>x</th><th>y</th>${D.slice(1).map((_, k) => html`<th key=${k}>${T('Δ' + sup(k + 1))}</th>`)}</tr></thead><tbody>${x.map((v, i) => html`<tr key=${i}><td className="x">${num(v)}</td>${D.map((c, k) => { const q = k + '-' + i;
      return html`<td key=${k} className=${k && o[q] ? 'sh' : ''}>${i >= c.length ? '' : !k || o[q] ? num(c[i]) : html`<button aria-label=${`Show difference ${k}, row ${i + 1}`} onClick=${() => setO(Object.assign({}, o, { [q]: 1 }))}>?</button>`}</td>`; })}</tr>`)}</tbody></table>
      <div className="hf-row" style=${{ marginTop: '6px' }}><button className="hf-btn" onClick=${() => setO({})}>${ar ? 'خبّي الأرقام تاني' : 'Hide them again'}</button></div></div>`; }

  const strip = s => String(s).replace(/<[^>]+>/g, '');
  const noref = s => String(s).replace(/\s*\(L\d[^()]*\)\s*$/, '');
  const Ex = ({ t, k, children }) => html`<div className=${'hf-num7-ex hf-in' + (k ? ' k' : '')}>${t && html`<b className="t">${T(t)}</b>`}${[].concat(children).filter(Boolean).map((x, i) => html`<p key=${i}>${typeof x === 'string' ? T(x) : x}</p>`)}</div>`;
  const TB = ({ cols, rows, head }) => html`<div className="hf-num7-tb hf-in" style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
  const OL = ({ items }) => html`<ol className="hf-num7-ol hf-in">${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
  const shortSrc = s => strip(s).replace(/^Exam /, 'Final ').replace(/, Exam /g, ', ').replace(/ Version (\d)/g, ' v$1');
  // two short questions of the doctors on one page: each is answered on its own, the reason of the last tap is shown below
  function Rapid({ id, qs, cols }) {
    const ar = useAr(), [p, setP] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null);
    const why = last == null ? null : ar && qs[last][1] ? qs[last][1][p[last]] : qs[last][0].o[p[last]][1];
    return html`<div className="hf-num7-rp hf-in">${qs.map(([q], i) => html`<div key=${i}><p className="q">${T((i + 1) + '. ' + q.q)} <small>${shortSrc(q.src || '')}</small></p>
        <div className="os" style=${{ gridTemplateColumns: `repeat(${Math.min(cols[i], q.o.length)}, minmax(0,1fr))` }}>${q.o.map((o, j) => html`<button key=${j} className=${p[i] == null ? '' : j === q.a ? 'ok' : j === p[i] ? 'no' : ''} aria-pressed=${String(p[i] === j)} onClick=${() => { if (p[i] == null) setP(Object.assign({}, p, { [i]: j })); setLast(i); }}>${T(o[0])}</button>`)}</div></div>`)}
      <p className="w" dir=${ar ? 'rtl' : 'ltr'}>${why ? T((ar ? 'سؤال ' : 'Question ') + (last + 1) + ': ' + noref(why)) : ar ? 'اختار إجابة، والسبب هيظهر هنا.' : 'Pick an answer and the reason appears here.'}</p></div>`;
  }

  /* the tables of the slides, the sheets and the papers (x and y are the only typed numbers) */
  const US = { x: [1950, 1960, 1970, 1980, 1990, 2000], y: [151326, 179323, 203302, 226542, 249633, 281422] };
  const E1 = { x: [1, 2, 3, 4], y: [5, 2, 6, 3] }, SE = { x: [0, .2, .4, .6, .8, 1], y: [1, .808, .664, .616, .712, 1] }, FE = { x: SE.x.slice(0, 5), y: SE.y.slice(0, 5) }, F22 = { x: [20, 25, 30, 35, 40, 45], y: [354, 332, 291, 260, 231, 204] };
  const E3 = { x: [0, .001, .002, .003, .004, .005], y: [1.121, 1.123, 1.1255, 1.127, 1.128, 1.1285] }, E4 = { x: [.7, .72, .74, .76, .78], y: [.84229, .87707, .91309, .95045, .98926] }, CU = { x: [0, 1, 2, 3], y: [1, 2, 1, 10] }, BC = { x: [-.75, -.5, -.25, 0], y: [-.0718125, -.02475, .3349375, 1.101] };
  const S1 = { x: [1, 2, 3, 4], y: [6, 11, 18, 27] }, S2 = { x: [40, 50, 60, 70, 80], y: [31, 73, 124, 159, 190] }, S3 = { x: [0, 1, 2, 3], y: [5, 6, 3, 14] }, S4 = { x: [1971, 1981, 1991, 2001, 2011], y: [46, 66, 81, 93, 101] }, S6 = { x: [10, 20, 30, 40, 50, 60, 70, 80], y: [.9848, .9397, .866, .766, .6428, .5, .342, .1737] };
  const HZ = { x: [100, 150, 200, 250, 300, 350, 400], y: [10.63, 13.03, 15.04, 16.81, 18.42, 19.9, 21.27] }, AL = { x: [1, 2, 3, 4, 5], y: [1, -1, 1, -1, 1] }, T5 = { x: [.1, .3, .5, .7, .9, 1.1, 1.3], y: [.003, .067, .148, .248, .37, .518, .697] }, T6 = { x: [4, 6, 8, 10], y: [1, 3, 8, 16] }, EXP = { x: [1.7, 1.8, 1.9, 2, 2.1, 2.2, 2.3], y: [5.474, 6.05, 6.686, 7.389, 8.166, 9.025, 9.974] };
  const fw = (t, at) => ({ ...t, at }), bw = (t, at) => ({ ...t, at, back: 1 });
  const comma = v => String(Math.round(v)).replace(/\B(?=(\d{3})+$)/g, ',');

  H.chapters.num[7] = {
    title: 'Newton Forward and Backward Interpolation', kicker: 'Chapter 7', run: 'reading between the rows',
    ar: { title: 'الـ interpolation بطريقة Newton', kicker: 'الفصل 7', run: 'القراية بين السطور' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, Go } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 7), arQ = ((window.AR && window.AR.num && window.AR.num.lectures && window.AR.num.lectures[7]) || {}).quiz || [];
      const norm = s => strip(s).replace(/[\s\u2061]+/g, '');
      const get = re => { const i = lec.quiz.findIndex(x => x.src && re.test(norm(x.q))), q = lec.quiz[i]; return q ? [Object.assign({}, q, { o: q.o.map(o => [o[0], noref(o[1])]) }), arQ[i] && arQ[i].map(noref)] : null; };   // the doctors' questions have a source; the pattern sees the text without spaces and tags
      const mq = (id, re) => { const g = get(re); return g && html`<${MCQ} id=${id} q=${g[0]} why=${g[1]} />`; };
      const rq = (id, cols, ...res) => html`<${Rapid} id=${id} cols=${cols} qs=${res.map(get).filter(Boolean)} />`;
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<p className="hf-p small">${X(en, ar)}</p>`;
      const ex = (tt, lines, k) => html`<${Ex} t=${tt} k=${k}>${lines}</${Ex}>`;
      const exam = el => html`<${Box} kind="exam">${el}</${Box}>`;
      const b = s => '<bdi dir="ltr">' + s + '</bdi>';
      const w = (P, o = {}) => html`<${Work} P=${P} ...${o} />`;
      const val = (P, d = 6) => num(solve(P).v, d);
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('At 1 o\'clock it was 20 degrees, at 2 o\'clock 26. Nobody looked at 1:30. What was the temperature? And how sure are you about <b>midnight</b>?', 'الساعة 1 الحرارة كانت 20، والساعة 2 بقت 26. محدش بص الساعة واحدة ونص. كانت كام؟ وطب <b>نص الليل</b>، متأكد؟')}</${Box}>
          <${P} small=${true}>${X('About 23, and "no idea". That is this chapter: values <b>between</b> the rows of a table are safe, values far <b>outside</b> are a gamble. (Our own example.)', 'حوالي 23، ونص الليل "معرفش". وده الفصل كله: القيم <b>بين</b> صفوف الجدول أمان، والقيم <b>بعيد عنه</b> مغامرة. (مثال من عندنا.)')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do it on paper first</b>, then tap. Your answers are saved.', '<b>حل على ورقة الأول</b> وبعدين دوس. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('A misprint in the slides, corrected, or a small addition of ours.', 'غلطة مطبوعة في السلايدات واتصلّحت، أو إضافة صغيرة من عندنا.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('You need only subtraction, multiplication and a calm hand.', 'محتاج بس طرح وضرب وإيد هادية.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">7</span><span className="t">${A ? html`الفصل السابع<br/>قوانين Newton` : html`Chapter seven<br/>Newton's formulas`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Reading Between the Rows', 'القراية بين السطور')}</${H1}></div>
          <${Talk} who="dev">${X('My table has 1950, 1960, 1970… and the question asks about <b>1975</b>.', 'الجدول عندي فيه 1950 و 1960 و 1970، والسؤال عن سنة <b>1975</b>.')}</${Talk}>
          <${Talk} who="table" flip=${true}>${X('I only know my rows. But subtract them from each other, and I will tell you the rest.', 'أنا عارف صفوفي بس. لكن اطرحهم من بعض وأنا أقولك الباقي.')}</${Talk}>
          <${P}>${X('One <b>difference table</b>, two formulas: <b>forward</b> from the top, <b>backward</b> from the bottom.', 'جدول <b>فروق</b> واحد وقانونين: <b>forward</b> من فوق، و <b>backward</b> من تحت.')}</${P}>
          <${Hand} arrow="right">${t('The biggest topic of the finals: choices in every choice paper, and an essay almost every year!', 'أكبر موضوع في الفاينل: اختياري في كل امتحان فيه اختياري، ومقالي كل سنة تقريبًا!')}</${Hand}>`, t('The problem', 'المشكلة')),

        page(html`
          <${H1}>${t('A census every ten years', 'تعداد كل عشر سنين')}</${H1}>
          <${P} small=${true}>${X('Population of the United States, in <b>thousands</b>:', 'عدد السكان في أمريكا، الأرقام <b>بالألف</b>:')}</${P}>
          <${TB} head=${true} cols="1fr 1fr 1fr" rows=${[0, 3].flatMap(k => [US.x.slice(k, k + 3).map(v => '<b>' + v + '</b>'), US.y.slice(k, k + 3).map(comma)])} />
          <${P} small=${true}>${X('Plot the six points: they rise almost along a line. Can these data give a reasonable estimate for <b>1975</b>? Or even <b>2020</b>?', 'لو رسمت الست نقط هتلاقيهم طالعين تقريبًا على خط. ينفع نقدر من الأرقام دي سنة <b>1975</b>؟ وسنة <b>2020</b>؟')}</${P}>
          <${Def}>${X('Such predictions are made with <b>a function that fits the given data</b>. This process is called <b>interpolation</b>.', 'التوقع ده بيتعمل بـ <b>دالة بتعدي على النقط المعطاة</b>. والعملية دي اسمها <b>interpolation</b>.')}</${Def}>
          <${Hand}>${t('Guess 1975 before you turn the page.', 'خمّن سنة 1975 قبل ما تقلب الصفحة.')}</${Hand}>`),

        page(html`<${Fig} name="nu-7-census" head=${t('Move the year', 'حرّك السنة')} />`),

        page(html`
          <${H2}>${t('Inside is safe, outside is a gamble', 'جوه أمان وبره مغامرة')}</${H2}>
          <${TB} cols="auto 1fr" rows=${[['1975', t(`about <b>${comma(solve(fw(US, 1975)).v)}</b> thousand, between 203,302 and 226,542 ‡`, `حوالي <b>${comma(solve(fw(US, 1975)).v)}</b> ألف، بين 203,302 و 226,542 ‡`)], ['2020', t(`the same polynomial says <b>${comma(solve(fw(US, 2020)).v)}</b> thousand; the real number was about 331 million ‡`, `نفس الـ polynomial بيقول <b>${comma(solve(fw(US, 2020)).v)}</b> ألف، والحقيقي كان حوالي 331 مليون ‡`)]]} />
          <${Def}>${X('<b>Interpolation:</b> finding the curve through ' + tex`(x_0,y_0),\dots,(x_n,y_n)` + ' (the <b>interpolating curve</b>), and with it ' + tex`f(x_m)` + ' for ' + tex`x_0\le x_m\le x_n` + '.<br/><b>Extrapolation:</b> ' + tex`x_m` + ' is <b>not</b> in the range from ' + tex`x_0` + ' to ' + tex`x_n` + '.', 'الـ <b>interpolation</b>: تلاقي المنحنى اللي بيعدي على ' + tex`(x_0,y_0),\dots,(x_n,y_n)` + ' واسمه <b>interpolating curve</b>، وبيه تجيب ' + tex`f(x_m)` + ' لما ' + tex`x_0\le x_m\le x_n` + '.<br/>الـ <b>extrapolation</b>: لما ' + tex`x_m` + ' تبقى <b>بره</b> المدى من ' + tex`x_0` + ' لـ ' + tex`x_n` + '.')}</${Def}>
          <${Hand} red=${true}>${t('‡ Our calculation: the slides ask the question and do not finish it.', '‡ الحساب من عندنا، السلايدات سألت وما كملتش.')}</${Hand}>`, t('Interpolation or extrapolation', 'جوه الجدول ولا بره')),

        page(html`
          <${H2}>${t('First look: are the steps equal?', 'أول بصة: المسافات متساوية؟')}</${H2}>
          <${TB} head=${true} cols="1.1fr 1fr" rows=${[[t('spacing of x', 'المسافات بين x'), t('method (older slides)', 'الطريقة (السلايدات الأقدم)')], [t('equal: 0, 0.2, 0.4, 0.6', 'متساوية: ' + b('0, 0.2, 0.4, 0.6')), t('<b>Newton</b> (and Gauss)', 'طريقة <b>Newton</b> (و Gauss)')], [t('unequal: 0, 1, 2, 5', 'مش متساوية: ' + b('0, 1, 2, 5')), t('<b>Lagrange</b>, Lecture 8', 'طريقة <b>Lagrange</b>، محاضرة 8')]]} />
          <${P} small=${true}>${X('Gauss is only named there: no lecture and no paper uses it.', 'طريقة Gauss مذكورة بالاسم بس: مفيش محاضرة ولا امتحان استخدمها.')}</${P}>
          <${Def}>${X('<b>The interpolating polynomial through a given set of points is unique.</b> With n + 1 points its degree is at most n.', 'الـ <b>polynomial اللي بيعدي على مجموعة نقط وحيد (unique)</b>. ومع n + 1 نقطة درجته بالكتير n.')}</${Def}>
          <${Talk} who="lens">${X('So forward, backward and Lagrange <b>all give the same polynomial</b> on the same points. Only the amount of work differs.', 'يعني forward و backward و Lagrange <b>بيدوا نفس الـ polynomial</b> لنفس النقط. الفرق في كمية الشغل بس.')}</${Talk}>`),

        page(html`
          <${Box} kind="pencil">${S('Which way for each one? <b>F</b> forward (Newton, near the beginning), <b>B</b> backward (Newton, near the end), <b>L</b> Lagrange.', 'أنهي طريقة لكل واحدة؟ الحرف <b>F</b> يعني forward (قريب من الأول)، و <b>B</b> يعني backward (قريب من الآخر)، و <b>L</b> يعني Lagrange.')}
          <${Gap} h=${6} /><${Sort} id="s-way" bins=${[['F', 'forward'], ['B', 'backward'], ['L', 'Lagrange']]} items=${[
            [b('x: 1, 2, 3, 4 → 1.1'), 0], [b('x: 0, 1, 2, 5 → 1.5'), 2], [b('x: 0, 0.2, …, 0.8 → 0.7'), 1], [b('x: 20, 25, …, 45 → 22'), 0], [b('x: 1971, 1981, …, 2011 → 2005'), 1], [b('x: 1, 2, 4, 8 → 7'), 2]]} /></${Box}>
          <${Hand}>${t('Check the steps first. Then: which end is closer?', 'المسافات الأول، وبعدين: أنهي طرف أقرب؟')}</${Hand}>`),

        page(html`
          <${H2}>${t('Why polynomials?', 'ليه polynomials بالذات؟')}</${H2}>
          <${Def}>${X('<b>Algebraic polynomials:</b>' + texd`P_n(x)=a_nx^n+a_{n-1}x^{n-1}` + texd`+\cdots+a_1x+a_0` + 'n is a <b>nonnegative integer</b>, ' + tex`a_0,\dots,a_n` + ' are <b>real constants</b>.', 'الـ <b>algebraic polynomials</b>:' + texd`P_n(x)=a_nx^n+a_{n-1}x^{n-1}` + texd`+\cdots+a_1x+a_0` + 'الأس n <b>عدد صحيح مش سالب</b>، و ' + tex`a_0,\dots,a_n` + ' <b>ثوابت حقيقية</b>.')}</${Def}>
          <${P} small=${true}>${X('They <b>uniformly approximate continuous functions</b>:', 'السبب إنهم <b>بيقربوا من أي دالة متصلة</b> على الفترة كلها:')}</${P}>
          ${ex(t('Weierstrass Approximation Theorem', 'نظرية Weierstrass'), [t('Given any function that is <b>defined and continuous on a closed and bounded interval</b>, there is a polynomial that is <b>as close to it as desired</b>.', 'أي دالة <b>معرّفة ومتصلة على فترة مغلقة ومحدودة</b>، فيه polynomial <b>قريب منها بالقدر اللي إنت عايزه</b>.'), t('Draw a band: ' + tex`f(x)+\varepsilon` + ' above, ' + tex`f(x)-\varepsilon` + ' below. P stays <b>inside everywhere</b> on [a, b]:', 'ارسم شريط: ' + tex`f(x)+\varepsilon` + ' فوق و ' + tex`f(x)-\varepsilon` + ' تحت. منحنى P بيفضل <b>جوه الشريط</b> من a لـ b:') + texd`|f(x)-P(x)|<\varepsilon`], true)}`, t('Weierstrass', 'نظرية Weierstrass')),

        page(html`<${Fig} name="nu-7-band" head=${t('Squeeze the band', 'ضيّق الشريط')} />`),

        page(html`
          <${H1}>${t('Δ: next minus this', 'الرمز Δ: اللي بعدي ناقص أنا')}</${H1}>
          <${Def}>${X('<b>Forward difference operator</b> ' + tex`\Delta` + ' (delta). <b>First</b> forward differences:' + texd`\Delta y_0=y_1-y_0,\quad\Delta y_1=y_2-y_1` + texd`\Delta y_{n-1}=y_n-y_{n-1}`, 'الـ <b>forward difference operator</b> رمزه ' + tex`\Delta` + ' (دلتا). والفروق <b>الأولى</b>:' + texd`\Delta y_0=y_1-y_0,\quad\Delta y_1=y_2-y_1` + texd`\Delta y_{n-1}=y_n-y_{n-1}`)}</${Def}>
          <${P} small=${true}>${X('Differences of the differences are the <b>second</b> ones:', 'وفروق الفروق هي الفروق <b>التانية</b>:')}</${P}>
          ${ex(null, [texd`\Delta^2y_0=\Delta(\Delta y_0)=\Delta y_1-\Delta y_0` + texd`=(y_2-y_1)-(y_1-y_0)` + texd`=y_2-2y_1+y_0`], true)}
          <${Box} kind="watch">${S(tex`\Delta^2` + ' is not a square. It means: do the subtraction <b>twice</b>.', 'الرمز ' + tex`\Delta^2` + ' مش تربيع. معناه: اعمل الطرح <b>مرتين</b>.')}</${Box}>
          <${Hand}>${t('Slide note: Δf(x) = f(x + h) − f(x).', 'ملاحظة السلايد: ' + 'الفرق عند x هو القيمة بعد خطوة h ناقص القيمة عند x.')}</${Hand}>`, t('Forward differences', 'الفروق الأمامية')),

        page(html`
          <${H2}>${t('The forward difference table', 'جدول الفروق الأمامية')}</${H2}>
          <${TB} head=${true} cols="repeat(5, 1fr)" rows=${[['x', 'y', tex`\Delta y`, tex`\Delta^2y`, tex`\Delta^3y`], [tex`x_0`, tex`y_0`, tex`\Delta y_0`, tex`\Delta^2y_0`, tex`\Delta^3y_0`], [tex`x_1`, tex`y_1`, tex`\Delta y_1`, tex`\Delta^2y_1`, ''], [tex`x_2`, tex`y_2`, tex`\Delta y_2`, '', ''], [tex`x_3`, tex`y_3`, '', '', '']]} />
          ${ex(t('Always lower entry minus upper entry', 'دايمًا اللي تحت ناقص اللي فوق'), [texd`\Delta^3y_0=\Delta^2y_1-\Delta^2y_0` + texd`\Delta^3y_1=\Delta^2y_2-\Delta^2y_1` + texd`\Delta^4y_0=\Delta^3y_1-\Delta^3y_0`], true)}
          <${Box} kind="watch">${S('The slide\'s table prints ' + tex`\Delta^2y_1-\Delta^2y_2` + ' and ' + tex`\Delta^2y_3-\Delta^2y_2` + ' for the two third differences: misprints ‡. Use the rule above.', 'جدول السلايد كاتب ' + tex`\Delta^2y_1-\Delta^2y_2` + ' و ' + tex`\Delta^2y_3-\Delta^2y_2` + ' للفرقين التالتين: غلط مطبعي ‡. امشي على القاعدة اللي فوق.')}</${Box}>`),

        page(html`
          <${Box} kind="pencil">${S('Six subtractions. Write each one on paper, then tap the <b>?</b> to check it. Careful with the minus signs!', 'ست عمليات طرح. اكتب كل واحدة على ورقة وبعدين دوس على <b>?</b> وشوف. خلي بالك من السوالب!')}
            <${Gap} h=${6} /><${Blanks} id="bl-1" x=${E1.x} y=${E1.y} /></${Box}>
          <${Hand} arrow="up">${t('4 − (−3) = 7: minus a minus adds.', 'سالب السالب بيجمع، فالناتج 7.')}</${Hand}>
          <${P} small=${true}>${X('Each column is <b>one shorter</b>: n + 1 points give differences up to order n. Staggered rows show the same numbers.', 'كل عمود <b>أقصر بواحد</b>: عدد n + 1 نقطة بيدي فروق لحد رتبة n. ولو الأرقام مكتوبة بين السطور فهي هي.')}</${P}>
          <${P} small=${true}>${X('Keep this table: it comes back in Example 1 and in three finals.', 'احفظ الجدول ده: هيرجع في مثال 1 وفي تلات امتحانات.')}</${P}>`),

        page(html`<${Fig} name="nu-7-fill" head=${t('Change one y and look right', 'غيّر y واحدة وبص على اليمين')} />`),

        page(html`
          <${H1}>${t('∇: this minus the one before', 'الرمز ∇: أنا ناقص اللي قبلي')}</${H1}>
          <${Def}>${X('<b>Backward difference operator</b> ' + tex`\nabla` + ' (nabla):' + texd`\nabla y_1=y_1-y_0,\quad\nabla y_2=y_2-y_1` + texd`\nabla y_n=y_n-y_{n-1}`, 'الـ <b>backward difference operator</b> رمزه ' + tex`\nabla` + ' (نابلا):' + texd`\nabla y_1=y_1-y_0,\quad\nabla y_2=y_2-y_1` + texd`\nabla y_n=y_n-y_{n-1}`)}</${Def}>
          ${ex(t('Second, third, fourth', 'التانية والتالتة والرابعة'), [texd`\nabla^2y_2=\nabla y_2-\nabla y_1` + texd`=y_2-2y_1+y_0=\Delta^2y_0` + texd`\nabla^3y_3=\nabla^2y_3-\nabla^2y_2` + texd`\nabla^4y_4=\nabla^3y_4-\nabla^3y_3`], true)}
          <${Box} kind="watch">${S('Two misprints on the older slide ‡: the title says "First <b>Forward</b> differences", and the second difference starts with ' + tex`\nabla(\nabla y_1)` + ' instead of ' + tex`\nabla(\nabla y_2)` + '.', 'غلطتين مطبعيتين في السلايد القديم ‡: العنوان كاتب <b>Forward</b> بدل Backward، والفرق التاني بادئ بـ ' + tex`\nabla(\nabla y_1)` + ' والصح ' + tex`\nabla(\nabla y_2)` + '.')}</${Box}>`, t('Backward differences', 'الفروق الخلفية')),

        page(html`
          <${H2}>${t('One table, two names', 'جدول واحد واسمين')}</${H2}>
          <${TB} head=${true} cols="repeat(5, 1fr)" rows=${[['x', 'y', tex`\nabla y`, tex`\nabla^2y`, tex`\nabla^3y`], [tex`x_0`, tex`y_0`, '', '', ''], [tex`x_1`, tex`y_1`, tex`\nabla y_1`, '', ''], [tex`x_2`, tex`y_2`, tex`\nabla y_2`, tex`\nabla^2y_2`, ''], [tex`x_3`, tex`y_3`, tex`\nabla y_3`, tex`\nabla^2y_3`, tex`\nabla^3y_3`]]} />
          <${P} small=${true}>${X('Slide note: ' + tex`\nabla f(x+h)=f(x+h)-f(x)` + '. So ' + tex`\nabla y_1` + ' and ' + tex`\Delta y_0` + ' are <b>the same number</b>. Build <b>one</b> table for both formulas.', 'ملاحظة السلايد: ' + tex`\nabla f(x+h)=f(x+h)-f(x)` + '. يعني ' + tex`\nabla y_1` + ' و ' + tex`\Delta y_0` + ' <b>نفس الرقم</b>. اعمل جدول <b>واحد</b> للقانونين.')}</${P}>
          <${TB} cols="auto 1fr" rows=${[['forward', t('reads the <b>top entry</b> of each column', 'بيقرا <b>أول رقم فوق</b> في كل عمود')], ['backward', t('reads the <b>last entry</b> of each column', 'بيقرا <b>آخر رقم تحت</b> في كل عمود')]]} />
          <${Hand} red=${true}>${t('δ is the central difference (course book): a wrong option in the papers.', 'الرمز δ هو الـ central difference في كتاب المادة، وبييجي اختيار غلط.')}</${Hand}>`),

        page(html`<${Fig} name="nu-7-names" head=${t('Tap a difference', 'دوس على فرق')} />`),

        page(html`${exam(rq('r-sym', [4, 4], /forwarddifferenceoperator/, /backwarddifferenceoperator/))}
          <${Hand}>${t('Δ stands on its base and looks ahead. ∇ is upside down and looks back. (Our trick.)', 'المثلث العدل بيبص لقدام، والمقلوب بيبص لورا. (حيلة من عندنا.)')}</${Hand}>`),

        page(html`
          <${H1}>${t('Newton\'s forward formula', 'قانون Newton forward')}</${H1}>
          <${P} small=${true}>${X('If ' + tex`x_0,x_1,\dots,x_n` + ' are spaced at a <b>fixed h</b> and ' + tex`y_0,\dots,y_n` + ' are their values, then', 'لو ' + tex`x_0,x_1,\dots,x_n` + ' بينهم مسافة <b>ثابتة h</b> وقيمهم ' + tex`y_0,\dots,y_n` + '، يبقى:')}</${P}>
          <${Def}>${T(texd`f(x)=y_0+p\,\Delta y_0+\frac{p(p-1)}{2!}\Delta^2y_0` + texd`+\frac{p(p-1)(p-2)}{3!}\Delta^3y_0+\cdots` + texd`+\frac{p(p-1)\cdots(p-(n-1))}{n!}\Delta^ny_0`)}</${Def}>
          ${ex(null, [texd`p=\frac{x-x_0}{h},\qquad h=x_1-x_0`], true)}
          <${P} small=${true}>${X('h is any x value minus the one just before it. <b>Use the formula when x is near the beginning of the table.</b>', 'قيمة h هي أي x ناقص اللي قبلها على طول. <b>القانون ده لما x تبقى قريبة من أول الجدول.</b>')}</${P}>
          <${Hand} red=${true}>${t('Word for word in four finals. Learn it by writing it.', 'جه بالنص في أربع امتحانات. احفظه بالكتابة.')}</${Hand}>`, t('The forward formula', 'قانون forward')),

        page(html`
          <${H2}>${t('What p really is', 'يعني إيه p؟')}</${H2}>
          <${Talk} who="lens">${X('p counts <b>how many steps</b> x is from the start. Not metres, not years: <b>steps</b>.', 'قيمة p بتعد <b>كام خطوة</b> من أول الجدول لحد x. مش سنين ولا أمتار: <b>خطوات</b>.')}</${Talk}>
          <${TB} head=${true} cols="1.3fr .8fr 1fr" rows=${[[t('table', 'الجدول'), t('wanted x', 'المطلوب'), 'p'], [b('0, 0.2, 0.4, …'), '0.3', num(solve(fw(SE, .3)).p)], [b('20, 25, 30, …'), '22', num(solve(fw(F22, 22)).p)], [b('0, 0.001, …'), '0.0045', num(solve(fw(E3, .0045)).p)], [b('1, 2, 3, 4'), '0.9', b(num(solve(fw(S1, .9)).p))]]} />
          <${P} small=${true}>${X('The last one is a little <b>before</b> ' + tex`x_0` + ': allowed (course book), and p is negative. p may also be bigger than 1.', 'آخر واحدة <b>قبل</b> ' + tex`x_0` + ' بحاجة بسيطة: مسموح (كتاب المادة) والـ p سالبة. وممكن p تبقى أكبر من 1 عادي.')}</${P}>
          ${ex(t('Does it really pass through the points?', 'هو فعلًا بيعدي على النقط؟'), [t('At ' + tex`x=x_1` + ', p = 1. Every term after the second has the factor ' + tex`p-1=0` + ':', 'عند ' + tex`x=x_1` + ' قيمة p بواحد، وكل حد بعد التاني فيه ' + tex`p-1=0` + ':') + texd`f(x_1)=y_0+\Delta y_0=y_1`], true)}
          <${Hand}>${t('p = 1.5 is one and a half steps. Say it aloud.', 'لما p تبقى 1.5 يعني خطوة ونص.')}</${Hand}>`),

        page(html`${exam(rq('r-h', [4, 4], /^Thevalueof\(h\)/, /^InNewton'sdifferenceformula,hisdefinedas/))}
          <${Hand}>${t('Later minus earlier, one row apart. Never x itself.', 'اللي بعد ناقص اللي قبل، صف واحد بس. وعمرها ما تكون x المطلوبة.')}</${Hand}>`),
        page(exam(rq('r-p', [2, 2], /thevalueofx1is/, /^InNewton'sforwarddifferenceformula,pisdefinedas/))),
        page(exam(mq('q-fw', /^TheNewtonforwardinterpolationformulais/))),

        page(html`
          <${Dumb} qa=${A ? [
            ['القانون ده جه منين؟', 'من كتاب المادة: ' + tex`E` + ' بتنقلك خطوة، ' + tex`Ef(x)=f(x+h)` + '، و ' + tex`E=1+\Delta` + '. يبقى ' + tex`f(x_0+ph)=E^py_0=(1+\Delta)^py_0` + '، ولو فكيت القوس بالـ binomial يطلع القانون بالظبط.'],
            ['لازم أبدأ من أول صف؟', 'لأ. الكتاب جاب مسافة الأفق عند 218 قدم وبدأ من ' + tex`x_0=200` + '. بس في الامتحان ابدأ من <b>أول صف</b> عشان تستخدم كل الفروق.']
          ] : [
            ['Where does the formula come from?', 'From the course book: the shift operator E moves one step, ' + tex`Ef(x)=f(x+h)` + ', and ' + tex`E=1+\Delta` + '. So ' + tex`f(x_0+ph)=E^py_0=(1+\Delta)^py_0` + ', and the binomial expansion is exactly the formula.'],
            ['Must I start from the first row?', 'No. The book finds the horizon distance at 218 ft by starting at ' + tex`x_0=200` + '. In the papers start from the <b>first row</b>, so that every difference is used.']
          ]} />
          <${Work} P=${fw({ x: HZ.x.slice(2), y: HZ.y.slice(2) }, 218)} d=${4} brief=${true} name="y(218)" />`),

        page(html`
          <${H1}>${t('Newton\'s backward formula', 'قانون Newton backward')}</${H1}>
          <${P} small=${true}>${X('The same equally spaced table, read from the <b>end</b>:', 'نفس الجدول بنفس المسافات، بس بنقراه من <b>الآخر</b>:')}</${P}>
          <${Def}>${T(texd`f(x)=y_n+p\,\nabla y_n+\frac{p(p+1)}{2!}\nabla^2y_n` + texd`+\frac{p(p+1)(p+2)}{3!}\nabla^3y_n+\cdots` + texd`+\frac{p(p+1)\cdots(p+(n-1))}{n!}\nabla^ny_n`)}</${Def}>
          ${ex(null, [texd`p=\frac{x-x_n}{h}`], true)}
          <${P} small=${true}>${X('<b>Use it when x is near the end.</b> The course book adds: also a little <b>after</b> ' + tex`x_n` + '.', '<b>استخدمه لما x تبقى قريبة من آخر الجدول.</b> وكتاب المادة بيزود: وكمان <b>بعد</b> ' + tex`x_n` + ' بحاجة بسيطة.')}</${P}>
          <${Hand}>${t('The new slides use it without writing it. Three papers ask for it.', 'السلايدات الجديدة بتستخدمه من غير ما تكتبه، وتلات امتحانات طلبوه بالنص.')}</${Hand}>`, t('The backward formula', 'قانون backward')),

        page(html`
          <${H2}>${t('Side by side', 'جنب بعض')}</${H2}>
          <${TB} head=${true} cols="auto 1fr 1fr" rows=${[['', 'Forward', 'Backward'], [t('x is near', 'قريبة من'), t('the beginning', 'الأول'), t('the end', 'الآخر')], [t('starts from', 'بيبدأ بـ'), tex`y_0`, tex`y_n`], ['p', tex`\frac{x-x_0}{h}`, tex`\frac{x-x_n}{h}`], [t('reads', 'بيقرا'), t(tex`\Delta` + ': top of each column', 'أول رقم في كل عمود'), t(tex`\nabla` + ': last of each column', 'آخر رقم في كل عمود')], [t('brackets', 'الأقواس'), tex`p(p-1)(p-2)`, tex`p(p+1)(p+2)`]]} />
          <${Box} kind="watch">${S('Inside the table the backward p is <b>negative</b>, because x is before ' + tex`x_n` + '. After the table it is positive. Losing this minus is the most common mistake.', 'جوه الجدول قيمة p في الـ backward <b>سالبة</b>، لأن x قبل ' + tex`x_n` + '. وبعد الجدول موجبة. ونسيان السالب ده أشهر غلطة.')}</${Box}>
          <${P} small=${true}>${X('With <b>all</b> the differences both give the same number. The choice matters when you stop early: start from the closer end.', 'لو استخدمت <b>كل</b> الفروق الاتنين بيدوا نفس الرقم. الاختيار بيفرق لما توقف بدري: ابدأ من الطرف الأقرب.')}</${P}>`),

        page(exam(mq('q-bw', /^TheNewtonbackwardinterpolationformulais/))),
        page(exam(mq('q-pb', /^InNewton'sbackwarddifferenceformula,pisdefinedas/))),

        page(html`
          <${Fireside} sub=${t('Tonight: the two formulas. (Our own dialogue.)', 'الليلة: القانونين مع بعض. (حوار من عندنا.)')} />
          <${Chat} names=${['Forward', 'Backward']} lines=${A ? [
            [0, 'أنا باخد الصف اللي فوق وأمشي.'], [1, 'وأنا باخد آخر رقم في كل عمود.'],
            [0, 'أقواسي بتنزل: ' + tex`p-1` + ' وبعدها ' + tex`p-2` + '.'], [1, 'وأقواسي بتطلع: ' + tex`p+1` + ' وبعدها ' + tex`p+2` + '.'],
            [0, 'الـ p بتاعتي موجبة ومبسوطة.'], [1, 'وبتاعتي سالبة جوه الجدول، والطلبة بينسوا السالب.'],
            [0, 'لو كل الفروق موجودة، مين فينا الصح؟'], [1, 'إحنا الاتنين. الـ polynomial <b>واحد بس</b>.']
          ] : [
            [0, 'I take the top row and go.'], [1, 'I take the last number of every column.'],
            [0, 'My brackets go down: ' + tex`p-1` + ', ' + tex`p-2` + '.'], [1, 'Mine go up: ' + tex`p+1` + ', ' + tex`p+2` + '.'],
            [0, 'My p is positive and happy.'], [1, 'Mine is negative inside the table. Students forget the minus.'],
            [0, 'With all the differences, who is right?'], [1, 'Both of us. There is only <b>one</b> polynomial.']
          ]} />`),

        page(html`<${Fig} name="nu-7-both" head=${t('Who is closer?', 'مين أقرب؟')} />`),

        page(html`
          <${H1}>${t('Example 1: f(1.1)', 'مثال 1: القيمة عند 1.1')}</${H1}>
          <${DT} x=${E1.x} y=${E1.y} path="f" />
          <${P} small=${true}>${X('1.1 is near the <b>beginning</b>: forward, ' + tex`x_0=1` + ', h = 1, top row.', 'النقطة 1.1 قريبة من <b>الأول</b>: forward، و ' + tex`x_0=1` + '، و h بـ 1، وأول صف.')}</${P}>
          ${w(fw(E1, 1.1))}
          <${P} small=${true}>${X('<b>Watch it:</b> the lecture slide loses the factor (0.1 − 2) in the last term ‡. 3.986 is right only <b>with</b> it.', '<b>خلّي بالك:</b> السلايد ناسي القوس ' + b('(0.1 − 2)') + ' في آخر حد ‡. الناتج 3.986 صح <b>بيه</b> بس.')}</${P}>`, t('Example 1', 'مثال 1')),

        page(html`
          <${H1}>${t('Example 1: f(3.5)', 'مثال 1: القيمة عند 3.5')}</${H1}>
          <${DT} x=${E1.x} y=${E1.y} path="b" />
          <${P} small=${true}>${X('3.5 is near the <b>end</b>: backward, ' + tex`x_n=4` + ', the last entry of each column.', 'النقطة 3.5 قريبة من <b>الآخر</b>: backward، و ' + tex`x_n=4` + '، وآخر رقم في كل عمود.')}</${P}>
          ${w(bw(E1, 3.5))}
          <${Hand}>${t('Every term came out positive: minus times minus, each time.', 'كل الحدود طلعت موجبة: سالب في سالب كل مرة.')}</${Hand}>`),

        page(exam(rq('r-e1', [2, 3], /^Findf\(1\.1\)ifwehave/, /^Findf\(3\.5\)ifwehave/))),

        page(html`<${Fig} name="nu-7-newton" head=${t('Pick a question and press Next', 'اختار سؤال ودوس Next')} />`),

        page(html`
          <${H2}>${t('Example 2: no formula at all (older slides)', 'مثال 2: من غير أي قانون (السلايدات الأقدم)')}</${H2}>
          <${P} small=${true}>${X(tex`p_3(x)=x^3-6x^2+11x-3` + ' at x = 2, 4, 6, 8, 10 gives 3, 9, 63, 213, 507. Find ' + tex`p_3(12)` + ' by <b>working from right to left</b>.', 'عندنا ' + tex`p_3(x)=x^3-6x^2+11x-3` + ' وقيمه عند ' + b('2, 4, 6, 8, 10') + ' هي ' + b('3, 9, 63, 213, 507') + '. هات ' + tex`p_3(12)` + ' وإنت ماشي <b>من اليمين للشمال</b>.')}</${P}>
          <${Fig} name="nu-7-next" />`, t('Constant differences', 'الفروق الثابتة')),

        page(html`
          <${H2}>${t('A constant column tells you the degree', 'العمود الثابت بيقولك الدرجة')}</${H2}>
          <${Def}>${X('For a polynomial of degree n, the nth differences are <b>constant</b> and all higher ones are <b>zero</b> (course book):' + texd`\Delta^nf=a_0\,n!\,h^n` + tex`a_0` + ' is the coefficient of ' + tex`x^n` + '.', 'لو الـ polynomial درجته n، الفروق رقم n <b>ثابتة</b> واللي بعدها <b>أصفار</b> (كتاب المادة):' + texd`\Delta^nf=a_0\,n!\,h^n` + 'والـ ' + tex`a_0` + ' هو معامل ' + tex`x^n` + '.')}</${Def}>
          ${ex(t('Example 2', 'مثال 2'), [t('Degree 3, h = 2:', 'الدرجة 3 والخطوة 2:') + texd`1\cdot3!\cdot2^3=48`, t('Check by substitution:', 'اتأكد بالتعويض:') + texd`12^3-6(144)+11(12)-3=993`, t('Backward with p = 1 is the same sum:', 'وقانون backward مع p بواحد هو نفس الجمع:') + texd`507+294+144+48=993`], true)}
          <${P} small=${true}>${X('It works in reverse too: if the nth differences of an equally spaced table are constant, a polynomial of degree n fits it. That is <b>where to stop</b>.', 'والعكس صحيح: لو الفروق رقم n ثابتة، يبقى الجدول على polynomial درجته n. و<b>توقف عند العمود ده</b>.')}</${P}>`),

        page(html`<${Box} kind="exam" title=${t('From the lecture', 'من أمثلة المحاضرة')}>${mq('q-993', /^Thepolynomialp3\(x\)=x3−6x2/)}</${Box}>`),

        page(html`
          <${H2}>${t('Example 3: a tiny step', 'مثال 3: خطوة صغيرة جدًا')}</${H2}>
          <${P} small=${true}>${X('"Obtain Newton\'s forward interpolating polynomial ' + tex`p_5(x)` + ' and interpolate at x = 0.0045." Six points give degree 5.', 'المطلوب: الـ polynomial ' + tex`p_5(x)` + ' بقانون forward، وقيمته عند 0.0045. ست نقط يعني الدرجة 5.')}</${P}>
          <${DT} x=${E3.x} y=${E3.y} path="f" u=${4} />
          <${P} small=${true}>${X('So 20 means 0.002 and −15 means −0.0015. Here h = 0.001 and' + texd`p=\frac{0.0045-0}{0.001}=4.5`, 'يعني 20 معناها 0.002، و ' + b('−15') + ' معناها ' + b('−0.0015') + '. وعندنا h بـ 0.001:' + texd`p=\frac{0.0045-0}{0.001}=4.5`)}</${P}>
          <${Hand}>${t('4.5 steps from the start. p does not have to be below 1.', 'بعيد عن الأول بأربع خطوات ونص. مش لازم p تبقى أقل من 1.')}</${Hand}>`, t('Example 3', 'مثال 3')),

        page(html`
          ${w(fw(E3, .0045), { d: 8 })}
          <${Box} kind="watch">${S('The slide prints 1.12840045. The exact sum of its own terms is 1.128400390625 ‡.', 'السلايد كاتب 1.12840045، والدقيق 1.128400390625 ‡.')}</${Box}>
          <${P} small=${true}>${X(`0.0045 is really near the <b>end</b>. Backward has p = ${num(solve(bw(E3, .0045)).p)} and gives the same ${val(bw(E3, .0045), 8)}. The question asks for forward, so the slide uses forward.`, `النقطة قريبة من <b>الآخر</b>، و backward فيه p بـ ${b(num(solve(bw(E3, .0045)).p))} وبيدي نفس الناتج. بس السؤال طالب forward.`)}</${P}>`),

        page(html`
          <${H2}>${t('Example 4: tan 0.71', 'مثال 4: قيمة tan 0.71')}</${H2}>
          <${DT} x=${E4.x} y=${E4.y} path="f" u=${5} yh="tan x" sm=${true} />
          <${P} small=${true}>${X('<b>Radians.</b> The slide prints 0.072 for 0.72 ‡. ' + tex`\Delta^3` + ' is almost constant, so degree 3 is enough; the slide adds ' + tex`\Delta^4` + ' too.', 'الزاوية <b>radian</b>. السلايد كاتب 0.072 بدل 0.72 ‡. و ' + tex`\Delta^3` + ' تقريبًا ثابت فدرجة 3 كفاية، والسلايد زود ' + tex`\Delta^4` + ' كمان.')}</${P}>
          ${w(fw(E4, .71), { name: 'tan 0.71' })}`, t('Example 4', 'مثال 4')),

        page(html`
          <${H2}>${t('How wrong are we?', 'غلطنا قد إيه؟')}</${H2}>
          ${ex(t('Error = |exact − approximate|', 'الخطأ: الفرق من غير إشارة'), [texd`|y_E-y_A|=|0.8595287-0.859531|` + texd`\approx2.2\times10^{-6}`], true)}
          <${Box} kind="watch">${S('Slide errors ‡: it writes 0.859535, but its own numbers add up to 0.859531. And it says the error is below ' + tex`10^{-6}` + '; the right statement is below ' + tex`10^{-5}` + '. (The table has only five decimals.)', 'أخطاء السلايد ‡: كاتب 0.859535 وأرقامه نفسها مجموعها 0.859531. وقال الخطأ أقل من ' + tex`10^{-6}` + '، والصح أقل من ' + tex`10^{-5}` + '. (الجدول أصلًا خمس خانات بس.)')}</${Box}>
          <${H2}>${t('Left to the reader: tan 0.8', 'السلايد سابها عليك: tan 0.8')}</${H2}>
          ${w(bw(E4, .8), { d: 5, brief: true, name: 'tan 0.8' })}
          <${P} small=${true}>${X('p = 1: every coefficient is 1, just add the last entries. The true value is 1.02964 too. This is extrapolation by one step.', 'لما p بواحد كل المعاملات بواحد، فاجمع آخر رقم في كل عمود. والقيمة الحقيقية 1.02964 برضه. وده extrapolation بخطوة واحدة.')}</${P}>`),

        page(html`<${Box} kind="exam" title=${t('From the lecture', 'من أمثلة المحاضرة')}>${rq('r-lec', [2, 4], /^Thetableoftanxwith/, /thevalueofthefunctionatx=1\.1is/)}</${Box}>`),

        page(html`
          <${H2}>${t('Solved exercise: f(0.3) and f(1.1)', 'تمرين محلول: عند 0.3 وعند 1.1')}</${H2}>
          <${DT} x=${SE.x} y=${SE.y} path="fb" />
          <${P} small=${true}>${X('h = 0.2 and ' + tex`\Delta^3` + ' is constant: stop there. <b>x = 0.3</b> forward, <b>x = 1.1</b> backward, just <b>after</b> the table, so p is positive (extrapolation).', 'قيمة h بـ 0.2 و ' + tex`\Delta^3` + ' ثابت فنقف عنده. النقطة <b>0.3</b> بـ forward، والنقطة <b>1.1</b> بـ backward وهي <b>بعد</b> الجدول فالـ p موجبة (extrapolation).')}</${P}>
          ${w(fw(SE, .3), { brief: true })}
          ${w(bw(SE, 1.1), { brief: true })}
          <${Hand}>${t('p is 1.5, not 0.3: always divide by h.', 'قيمة p بـ 1.5 مش 0.3: لازم تقسم على h.')}</${Hand}>`, t('Solved exercise', 'التمرين المحلول')),

        page(html`
          <${Box} kind="exam" title=${t('Essay in three finals', 'مقالي في تلات امتحانات')}>
            ${S('For the following data, compute the value of the function at <b>x = 0.1</b> and <b>x = 0.7</b>. (Finals 2020/2021, 2021/2022, 2022/2023 version 2)', 'من الجدول ده احسب قيمة الدالة عند <b>0.1</b> وعند <b>0.7</b>. (نهائي 2020/2021 و 2021/2022 و 2022/2023 النسخة التانية)')}
            <${Gap} h=${5} /><${DT} x=${FE.x} y=${FE.y} path="fb" sm=${true} /></${Box}>
          <${P} small=${true}>${X('The same table without x = 1.0. The fourth difference is 0, so three are enough. Solve on paper, then tap.', 'نفس الجدول من غير آخر نقطة. الفرق الرابع صفر فتلاتة كفاية. حل على ورقة وبعدين دوس.')}</${P}>
          <${Reveal} id="w-01" label=${t('Show f(0.1)', 'ورّيني عند 0.1')}>${w(fw(FE, .1))}</${Reveal}>`, t('The exam essay', 'سؤال المقالي')),

        page(html`
          <${H2}>${t('The second half: f(0.7)', 'النص التاني: عند 0.7')}</${H2}>
          <${P} small=${true}>${X('0.7 is near the end. Last entries: 0.712, 0.096, 0.144, 0.048.', 'النقطة 0.7 قريبة من الآخر. آخر الأعمدة: ' + b('0.712, 0.096, 0.144, 0.048') + '.')}</${P}>
          <${Reveal} id="w-07" label=${t('Show f(0.7)', 'ورّيني عند 0.7')}>${w(bw(FE, .7))}</${Reveal}>
          ${ex(t('A check for all four answers', 'اتأكد من الأربع إجابات'), [t('This table is exactly', 'الجدول ده أصله') + texd`y=x^3-x+1`, texd`0.1^3-0.1+1=0.901` + texd`0.7^3-0.7+1=0.643`], true)}
          <${Hand}>${t('The two answers lie between their neighbours. Good sign.', 'كل ناتج طالع بين جيرانه في الجدول. علامة كويسة.')}</${Hand}>`),

        page(html`
          <${H1}>${t('Give me the polynomial itself', 'عايز الـ polynomial نفسه')}</${H1}>
          <${P} small=${true}>${X('<b>Method:</b> do not put a number for x. Write p in terms of x, expand and collect. If h = 1 and ' + tex`x_0=0` + ', then p = x.', '<b>الطريقة:</b> ما تعوضش برقم. اكتب p بدلالة x وفك واجمع. ولو h بواحد و ' + tex`x_0=0` + ' يبقى p هي x نفسها.')}</${P}>
          <${DT} x=${CU.x} y=${CU.y} path="f" sm=${true} />
          ${ex(t('Sheet 6 and the final: 0, 1, 2, 3 with 1, 2, 1, 10', 'سؤال Sheet 6 والنهائي'), [texd`f(x)=1+x+\frac{x(x-1)}{2}(-2)` + texd`+\frac{x(x-1)(x-2)}{6}(12)` + texd`=1+x-(x^2-x)` + texd`+2(x^3-3x^2+2x)` + texd`=\mathbf{2x^3-7x^2+6x+1}`], true)}
          <${P} small=${true}>${X('<b>Check two points:</b> f(1) = 2 and f(3) = 54 − 63 + 18 + 1 = 10. Both are in the table.', '<b>جرب نقطتين:</b> عند 1 يطلع 2، وعند 3 يطلع ' + b('54 − 63 + 18 + 1 = 10') + '. الاتنين في الجدول.')}</${P}>`, t('Finding the polynomial', 'إيجاد الـ polynomial')),

        page(html`
          ${exam(mq('q-f4', /^Forthecubicpolynomialwhichtakes/))}
          ${ex(t('Two ways to 41', 'طريقتين للـ 41'), [texd`f(4)=128-112+24+1=41`, t('Quicker: backward with p = 1, add the last entries: ' + tex`10+9+10+12=41` + '.', 'أسرع: backward و p بواحد، اجمع آخر رقم في كل عمود: ' + tex`10+9+10+12=41` + '.')])}`),

        page(html`<${Fig} name="nu-7-poly" head=${t('One more term, one more point', 'حد زيادة، نقطة زيادة')} />`),

        page(html`
          <${H2}>${t('Solved exercise 2: a backward cubic', 'تمرين محلول 2: cubic بـ backward')}</${H2}>
          <${TB} cols="1.35fr 1.1fr 1.2fr .8fr" rows=${[BC.x.map(v => '<b>' + b(num(v)) + '</b>'), BC.y.map(v => b(num(v)))]} />
          <${P} small=${true}>${X(`Last entries: ${solve(bw(BC, 0)).t.slice(1).map(r => num(r.d)).join(', ')}. h = 0.25, so p = 4x.`, `آخر رقم في كل عمود: ${b(solve(bw(BC, 0)).t.slice(1).map(r => num(r.d)).join(', '))}. والخطوة ربع فالـ p بـ 4x.`)}</${P}>
          ${ex(null, [texd`f(x)=1.101+(4x)(0.7660625)` + texd`+\frac{4x(4x+1)}{2!}(0.406375)` + texd`+\frac{4x(4x+1)(4x+2)}{3!}(0.09375)` + texd`=x^3+4.001x^2+4.002x+1.101`, texd`f\left(-\tfrac13\right)=0.174518519`], true)}
          <${P} small=${true}>${X('‡ The solution file prints ' + tex`(4x)(0.5+1)` + ' for ' + tex`(4x)(4x+1)` + ' and cuts the last digit (…518). Exact: 589/3375. Sheet 6, question 4 is the same exercise.', 'ملف الحل كاتب ' + tex`(4x)(0.5+1)` + ' والصح ' + tex`(4x)(4x+1)` + ' ‡، وقاطع آخر رقم. القيمة الدقيقة ' + b('589/3375') + '. وهو نفسه السؤال الرابع في Sheet 6.')}</${P}>`),

        page(html`
          <${Box} kind="exam" title=${t('Essay in two finals', 'مقالي في امتحانين')}>
            ${S('<b>2023/2024:</b> find the polynomial, then find f(22) in the forward formula. <b>2025/2026:</b> find f(22) by the forward formula.', '<b>نهائي 2023/2024:</b> هات الـ polynomial وبعدها القيمة عند 22 بقانون forward. <b>ونهائي 2025/2026:</b> القيمة عند 22 بس.')}
            <${Gap} h=${5} /><${DT} x=${F22.x} y=${F22.y} path="f" /></${Box}>
          <${P} small=${true}>${X('Before you turn the page: h = 5, and 22 is near the beginning. So the top row, and ' + tex`p=\frac{x-20}{5}` + '. Six points, so five differences and six terms.', 'قبل ما تقلب: قيمة h بـ 5، و 22 قريبة من الأول. يبقى أول صف، و ' + tex`p=\frac{x-20}{5}` + '. ست نقط يعني خمس فروق وست حدود.')}</${P}>
          <${Hand}>${t('The longest essay of the course. Do it once by hand.', 'أطول مقالي في المادة. حله مرة بإيدك.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Part one: the polynomial', 'الجزء الأول: الـ polynomial')}</${H2}>
          <${Reveal} id="w-22p" label=${t('Show the polynomial', 'ورّيني الـ polynomial')}>${ex(t('It may be left in p', 'ينفع تسيبه بدلالة p'), [texd`p=\frac{x-20}{5}` + texd`f=354-22p-\frac{19}{2}p(p-1)` + texd`+\frac{29}{6}p(p-1)(p-2)` + texd`-\frac{37}{24}p(p-1)(p-2)(p-3)` + texd`+\frac{45}{120}p(p-1)\cdots(p-4)`], true)}</${Reveal}>
          <${P} small=${true}>${X('Expanding five brackets in x takes long, so leave it in p. The numbers in front are the top row over 1!, 2!, 3!, 4!, 5!.', 'فك خمس أقواس بدلالة x طويل، فسيبه بدلالة p. والأرقام اللي قدام هي أول صف مقسوم على الـ factorials.')}</${P}>`),

        page(html`
          <${H2}>${t('Now put x = 22', 'دلوقتي عوض بـ 22')}</${H2}>
          <${Reveal} id="w-22" label=${t('Show f(22)', 'ورّيني عند 22')}>${w(fw(F22, 22))}</${Reveal}>
          <${P} small=${true}>${X('It lies between 354 and 332, as it should.', 'الناتج بين 354 و 332 وده منطقي.')}</${P}>
          <${Hand} red=${true}>${t('Write the formula first, then the numbers.', 'اكتب القانون الأول وبعدين الأرقام.')}</${Hand}>`),

        page(html`
          <${DT} x=${S1.x} y=${S1.y} path="f" sm=${true} />
          <${P} small=${true}>${X('Sheet 5, question 1. ' + tex`\Delta^2` + ' is constant: the polynomial is ' + tex`x^2+2x+3` + '.', 'السؤال الأول في Sheet 5: الفرق التاني ثابت، والـ polynomial هو ' + tex`x^2+2x+3` + '.')}</${P}>
          ${exam(rq('r-s51', [4, 4], /findf\(1\.4\)forthegivenset/, /findf\(0\.9\)forthegivenset/))}`, 'Sheet 5'),

        page(html`
          ${exam(mq('q-s53', /^Findthecubicpolynomialwiththegivensetofpoints/))}
          ${w(fw(S3, .5), { brief: true })}
          <${P} small=${true}>${X('Sheet 5, question 3 then asks f(0.5). Here p = x.', 'السؤال التالت في Sheet 5 بيطلب بعدها القيمة عند 0.5، وهنا p هي x.')}</${P}>`),

        page(html`
          <${H2}>${t('Sheet 5, question 2: the lost question', 'السؤال التاني: المطلوب ضايع')}</${H2}>
          <${P} small=${true}>${X('Marks less than 40, 50, 60, 70, 80: 31, 73, 124, 159, 190 students. The wanted value is <b>not printed</b>. The usual question: how many have less than 45? ‡', 'عدد الطلبة اللي جابوا أقل من ' + b('40, 50, 60, 70, 80') + ' هو ' + b('31, 73, 124, 159, 190') + '. والمطلوب <b>مش مطبوع</b>. السؤال المعتاد: كام طالب أقل من 45؟ ‡')}</${P}>
          <${DT} x=${S2.x} y=${S2.y} path="f" sm=${true} />
          ${w(fw(S2, 45), { d: 4, brief: true })}
          <${P} small=${true}>${X('About <b>48</b> students, so about 17 of them are between 40 and 45.', 'يعني حوالي <b>48</b> طالب، منهم حوالي 17 بين 40 و 45.')}</${P}>
          <${H2}>${t('Question 5: 1, 2, 1, 10 again', 'السؤال الخامس: نفس الجدول 1, 2, 1, 10')}</${H2}>
          <${TB} cols="auto 1fr" rows=${[[2.8], [3.5]].map(([v]) => { const s = solve(bw(CU, v)); return [b('f(' + v + ')'), b(`p = ${num(s.p)}: <b>${num(s.v)}</b>`)]; })} />`),

        page(exam(rq('r-s54', [4, 4], /thepopulationin1974isabout/, /thepopulationin2005isabout/))),

        page(html`
          <${H2}>${t('Question 4 in full', 'السؤال الرابع بالكامل')}</${H2}>
          <${DT} x=${S4.x} y=${S4.y} path="fb" sm=${true} />
          ${w(fw(S4, 1974), { d: 4, brief: true, name: 'f(1974)' })}
          ${w(bw(S4, 2005), { d: 4, brief: true, name: 'f(2005)' })}
          <${P} small=${true}>${X('In million: <b>52.76</b> and <b>96.84</b>. One table, two formulas: the model of the essay question.', 'بالمليون: <b>52.76</b> و <b>96.84</b>. جدول واحد وقانونين، وده نموذج سؤال المقالي.')}</${P}>`),

        page(exam(mq('q-cos', /^Forthetableofcosx/))),

        page(html`
          <${DT} x=${S6.x} y=${S6.y} path="fb" u=${4} yh="cos x" />
          ${w(bw(S6, 73), { d: 5, brief: true, name: 'cos 73°' })}
          ${w(fw(S6, 22), { d: 5, brief: true, name: 'cos 22°' })}
          <${Hand}>${t('Degrees here, because the table is in degrees.', 'هنا بالدرجات، لأن الجدول نفسه بالدرجات.')}</${Hand}>`),

        page(html`<${Fig} name="nu-7-sheets" head=${t('Both sheets, step by step', 'الشيتين خطوة خطوة')} />`),

        page(html`
          <${DT} x=${HZ.x} y=${HZ.y} path="fb" u=${2} />
          <${P} small=${true}>${X('Sheet 6, question 1: the visible horizon (nautical miles) at 160 ft and 410 ft.', 'السؤال الأول في Sheet 6: مسافة الأفق (بالميل البحري) عند 160 و 410 قدم.')}</${P}>
          ${w(fw(HZ, 160), { d: 4, brief: true, name: 'y(160)' })}
          ${w(bw(HZ, 410), { d: 4, brief: true, name: 'y(410)' })}
          <${P} small=${true}>${X('410 is outside: extrapolation. The course book stops after ' + tex`\nabla^4` + ': 21.53.', 'القيمة 410 بره الجدول. وكتاب المادة وقف عند ' + tex`\nabla^4` + ' وطلع 21.53.')}</${P}>`, 'Sheet 6'),

        page(exam(mq('q-hor', /^Thedistanceofthevisiblehorizon/))),

        page(html`
          <${H2}>${t('Question 3: degree 4, backward', 'السؤال التالت: درجة 4 بـ backward')}</${H2}>
          <${DT} x=${AL.x} y=${AL.y} path="b" sm=${true} />
          ${ex(t('p = x − 5', 'قيمة p هي ' + b('x − 5')), [texd`y=1+2p+\frac{p(p+1)}{2}(4)` + texd`+\frac{p(p+1)(p+2)}{6}(8)` + texd`+\frac{p(p+1)(p+2)(p+3)}{24}(16)` + texd`=\tfrac23p^4+\tfrac{16}3p^3+\tfrac{40}3p^2+\tfrac{32}3p+1`, t('Put p = x − 5 and expand:', 'ارجع لـ x وفك:') + texd`\tfrac23x^4-8x^3+\tfrac{100}3x^2-56x+31`], true)}
          <${Hand} red=${true}>${t('Do not stop at p: they want a polynomial in x.', 'أوعى تقف عند p: المطلوب polynomial في x.')}</${Hand}>`),

        page(exam(mq('q-06', /^Constructthedifferencetable/))),

        page(html`${exam(mq('q-12', /evaluatef\(12\)/))}
          ${w(bw(T6, 12), { brief: true })}
          <${P} small=${true}>${X('The first differences are 2, 5, 8 and the second 3, 3: the right to left method again.', 'الفروق الأولى ' + b('2, 5, 8') + ' والتانية ' + b('3, 3') + ': نفس طريقة اليمين للشمال.')}</${P}>`),

        page(html`${exam(mq('q-ex', /^Atableofy=exhasstep0\.1/))}
          <${TB} head=${true} cols="1fr 1fr 1fr" rows=${[['x', t('Newton', 'الناتج'), t('true', 'الحقيقي')], [t('1.85 (inside)', '1.85 (جوه)'), solve(fw(EXP, 1.85)).v.toFixed(4), num(Math.exp(1.85), 4)], [t('2.4 (outside)', '2.4 (بره)'), solve(bw(EXP, 2.4)).v.toFixed(4), num(Math.exp(2.4), 4)]]} />
          <${Hand}>${t('Inside is much closer than outside.', 'جوه الجدول أدق بكتير من براه.')}</${Hand}>`),

        page(html`
          <${H1}>${t('The essay in six steps', 'المقالي في ست خطوات')}</${H1}>
          <${OL} items=${A ? ['اتأكد إن المسافات <b>متساوية</b> واكتب h.', 'اعمل <b>جدول الفروق</b>.', 'قرر: قريب من الأول <b>forward</b>، قريب من الآخر <b>backward</b>.', 'احسب <b>p</b>.', 'اكتب <b>القانون</b>، وبعدين عوض حد حد.', 'اجمع، واتأكد إن الناتج <b>بين جيرانه</b> لو الجدول ماشي بنعومة.'] : ['Check that the spacing is <b>equal</b> and write h.', 'Build the <b>difference table</b>.', 'Near the start <b>forward</b>, near the end <b>backward</b>.', 'Compute <b>p</b>.', 'Write the <b>formula</b>, then substitute term by term.', 'Add. Check: is it <b>between its neighbours</b>?']} />
          <${Box} kind="pencil">${S('Match the entry with the formula that reads it. The table: 5, 2, 6, 3.', 'وصّل كل رقم بمكانه. الجدول هو ' + b('5, 2, 6, 3') + '.')}
            <${Gap} h=${5} /><${Match} id="m-ent" left=${[tex`\Delta y_0`, tex`\nabla y_3`, tex`\Delta^2y_0`, tex`\nabla^2y_3`]} right=${[b('7'), b('−7'), b('−3 = 2 − 5'), b('−3 = 3 − 6')]} answer=${[2, 3, 0, 1]} /></${Box}>`, t('How to answer', 'إزاي تجاوب')),

        page(html`
          <${H1}>${t('Five ways to lose marks', 'خمس طرق تضيّع بيها الدرجات')}</${H1}>
          <${OL} items=${A ? ['تنسى <b>القسمة على h</b>. النقطة 0.3 والخطوة 0.2: الـ p بـ 1.5 مش 0.3.', 'تبدل الأقواس. الـ forward <b>بينزل</b>: ' + tex`p,\ p-1,\ p-2` + '. والـ backward <b>بيطلع</b>: ' + tex`p,\ p+1,\ p+2` + '.', 'تضيّع <b>سالب p</b> في الـ backward، أو تطرح فوق ناقص تحت.', 'تنسى الـ <b>factorials</b>: ' + tex`2!,3!,4!` + ' يعني ' + b('2, 6, 24') + '.', 'تستخدم القانونين على مسافات <b>مش متساوية</b> زي ' + b('0, 1, 2, 5') + '. مفيش h أصلًا، فاستخدم Lagrange.'] : ['Forgetting to <b>divide by h</b>. For x = 0.3 with step 0.2, p is 1.5, not 0.3.', 'Mixing the brackets. Forward goes <b>down</b>: ' + tex`p,\ p-1,\ p-2` + '. Backward goes <b>up</b>: ' + tex`p,\ p+1,\ p+2` + '.', 'Losing the <b>minus of p</b> in the backward formula, or subtracting upper minus lower.', 'Forgetting the <b>factorials</b>: ' + tex`2!,3!,4!` + ' = 2, 6, 24.', 'Using the formulas on <b>unequal</b> spacing such as 0, 1, 2, 5. There is no h, so p has no meaning: use Lagrange.']} />
          <${Talk} who="lens">${X('I give marks for the table, for p, and for the formula. <b>Show all three.</b> (Our advice.)', 'اكتب الجدول و p والقانون <b>قدامي</b>، حتى لو الجمع غلط في الآخر. (نصيحة من عندنا.)')}</${Talk}>`),

        page(html`
          <${Bullets} items=${A ? [
            'جوه الجدول <b>interpolation</b>، وبره <b>extrapolation</b> وده أخطر.', 'الـ polynomial <b>وحيد</b>، ودرجته بالكتير n مع n + 1 نقطة.', 'نظرية Weierstrass: دالة متصلة على فترة مغلقة ومحدودة، فيه polynomial قريب منها قد ما تحب.', 'كل عمود: <b>اللي تحت ناقص اللي فوق</b>. و ' + tex`\Delta y_0=\nabla y_1` + '.', 'قانون forward: أول صف، ' + tex`p=\frac{x-x_0}{h}` + '، والأقواس بتنزل.', 'قانون backward: آخر رقم في كل عمود، ' + tex`p=\frac{x-x_n}{h}` + '، والأقواس بتطلع.', 'عمود ثابت؟ <b>قف عنده</b>. الثابت ' + tex`a_0\,n!\,h^n` + '.', 'لو p بواحد في الـ backward اجمع آخر رقم في كل عمود.', 'عايز الـ polynomial؟ سيب p <b>بدلالة x</b> وفك، وجرب نقطتين.', 'مسافات مش متساوية؟ <b>Lagrange</b>، الفصل الجاي.'
          ] : [
            'Inside the table: <b>interpolation</b>. Outside: <b>extrapolation</b>, and that is risky.', 'The polynomial is <b>unique</b>; with n + 1 points its degree is at most n.', 'Weierstrass: a continuous function on a closed and bounded interval has a polynomial as close as desired.', 'Every column: <b>lower minus upper</b>. ' + tex`\Delta y_0=\nabla y_1` + '.', 'Forward: top row, ' + tex`p=\frac{x-x_0}{h}` + ', brackets go down.', 'Backward: last of each column, ' + tex`p=\frac{x-x_n}{h}` + ', brackets go up.', 'A constant column? <b>Stop there.</b> The constant is ' + tex`a_0\,n!\,h^n` + '.', 'Backward with p = 1: just add the last entries.', 'The polynomial itself: leave p <b>in terms of x</b>, expand, check two points.', 'Unequal spacing? <b>Lagrange</b>, the next chapter.'
          ]} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('You can read between the rows', 'دلوقتي بتقرا بين السطور')}</${H1}>
            <${P}>${t('One table, one p, one formula. The rest is adding.', 'جدول واحد و p واحدة وقانون واحد، والباقي جمع.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [7], t: Date.now() } }}>${t('Take the Lecture 7 quiz', 'حل كويز المحاضرة 7')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 7, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 7, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
