// Head First chapter for Computer Graphics Lecture 3 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Scan conversion of lines: explicit and implicit equations, the next pixel, DDA, midpoint, Bresenham, the exam lines traced step by step, comparison, other slopes, Lab 4.
// Every table, pixel and drawing is computed here with the slides' rules: Round(y) = Floor(0.5 + y), d = 0 goes to NE, P = 0 goes to y + 1.
(function () {
  const H = window.HF; H.chapters.cg = H.chapters.cg || {};
  const { html, T } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-cg3')) {
    const s = document.createElement('style'); s.id = 'hf-css-cg3';
    s.textContent = `
.hfb .hf-cg3-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:7px; overflow:hidden; }
.hfb .hf-cg3-tb > span{ padding:4px 7px; font:500 13.5px/1.3 var(--body); border-top:1px solid var(--hf-grey2); color:var(--ink); overflow-wrap:break-word; }
.hfb .hf-cg3-tb > span.h{ font-weight:800; background:var(--hf-line); color:var(--paper); border-top:0; } .hfb .hf-cg3-tb > span.k{ font-weight:700; background:var(--hf-grey); }
.hf-ar .hf-cg3-tb:not([dir="ltr"]) > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-cg3-tr{ display:grid; border:1.5px solid var(--hf-line); border-radius:7px; overflow:hidden; direction:ltr; }
.hfb .hf-cg3-tr > span{ padding:2px 4px; font:600 13.5px/1.35 var(--mono); text-align:center; color:var(--ink); border-top:1px solid var(--hf-grey2); white-space:nowrap; } .hfb .hf-cg3-tr > span.h{ font:800 13px/1.35 var(--body); background:var(--hf-line); color:var(--paper); border-top:0; } .hfb .hf-cg3-tr > span.z{ background:color-mix(in srgb, var(--hf-k) 18%, var(--paper)); }
.hfb .hf-cg3-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-cg3-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); min-width:0; } .hfb .hf-cg3-two > div:first-child{ border-color:var(--hf-k); }
.hfb .hf-cg3-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:3px; color:var(--ink); } .hfb .hf-cg3-two p{ margin:0; font-size:13.5px; line-height:1.32; color:var(--ink); } .hf-ar .hf-cg3-two p{ line-height:1.52; }
.hfb .hf-cg3-u{ margin:0; direction:ltr; text-align:left; font:700 13.5px/1.5 var(--mono); color:var(--ink); padding:6px 10px; background:var(--hf-grey); border-left:3px solid var(--hf-k); } .hfb .hf-cg3-u b{ color:var(--hf-k); }
.hfb .hf-cg3-svg{ display:block; margin:0 auto; direction:ltr; } .hfb .hf-cg3-svg text{ font:600 13px var(--mono); fill:var(--ink); }
.hfb .hf-cg3-gl{ stroke:var(--hf-grey2); stroke-width:1; fill:none; } .hfb .hf-cg3-px{ fill:color-mix(in srgb, var(--hf-k) 50%, var(--paper)); } .hfb .hf-cg3-cur{ fill:var(--hf-k); } .hfb .hf-cg3-ln{ stroke:var(--ink); stroke-width:2; stroke-linecap:round; fill:none; }
.hfb .hf-cg3-three{ display:grid; grid-template-columns:repeat(3, 1fr); gap:6px; direction:ltr; text-align:center; font:700 13.5px/1.3 var(--body); color:var(--ink); }
.hfb .hf-cg3-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:7px; background:var(--paper); }
.hfb .hf-cg3-ch{ display:grid; gap:6px; direction:ltr; } .hfb .hf-cg3-ch button{ min-width:0; font:700 14px/1.1 var(--body); min-height:36px; padding:3px 4px; border-radius:6px; border:1.5px solid var(--hf-line); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-cg3-cap{ margin:0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:37px; } .hf-ar .hf-cg3-cap{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; min-height:41px; }
.hfb .hf-cg3-vals{ margin:0; direction:ltr; text-align:left; font:600 13px/1.4 var(--mono); color:var(--ink); min-height:55px; overflow-wrap:break-word; } .hfb .hf-cg3-vals b{ color:var(--hf-k); }
.hfb .hf-cg3-bl{ direction:ltr; text-align:left; background:var(--hf-grey); border-left:3px solid var(--hf-k); padding:7px 8px; font:500 13.5px/1.3 var(--mono); color:var(--ink); } .hfb .hf-cg3-bl > div{ min-height:27px; display:flex; align-items:center; white-space:pre; }
.hfb .hf-cg3-bl button{ font:700 13.5px/1.1 var(--mono); min-height:25px; padding:1px 7px; border-radius:5px; border:1.5px dashed var(--hf-line); background:var(--paper); color:var(--ink); cursor:pointer; white-space:pre; } .hfb .hf-cg3-bl button.ok{ border:2px solid var(--ok); } .hfb .hf-cg3-bl button.no{ border:2px solid var(--hf-red); }
`;
    document.head.appendChild(s);
  }

  /* ── the three algorithms, exactly as on the slides ── */
  const num = v => String(+v.toFixed(3)), pt = p => `(${p[0]},${p[1]})`, sum = (v, a) => `${num(v)} ${a < 0 ? '-' : '+'} ${num(Math.abs(a))} = ${num(v + a)}`;
  const rnd = (y0, k, dy, dx) => Math.floor((2 * (y0 * dx + k * dy) + dx) / (2 * dx));
  function trace(alg, [x0, y0, x1, y1]) {
    const dx = x1 - x0, dy = y1 - y0, lo = alg === 'mid' ? dy : 2 * dy, hi = alg === 'mid' ? dy - dx : 2 * (dy - dx), start = alg === 'mid' ? dy - dx / 2 : 2 * dy - dx, rows = [{ p: [x0, y0], v: alg === 'dda' ? y0 : null }]; let y = y0, v = start;
    for (let k = 1; k <= dx; k++) { const yp = y; if (alg === 'dda') { y = rnd(y0, k, dy, dx); rows.push({ p: [x0 + k, y], v: y0 + k * dy / dx, up: y > yp, yp, half: (2 * k * dy) % (2 * dx) === dx }); } else { const up = v >= 0, inc = up ? hi : lo; if (up) y++; rows.push({ p: [x0 + k, y], v, up, yp, inc }); v += inc; } }
    return { alg, dx, dy, m: dy / dx, lo, hi, start, rows };
  }
  // one square a pixel; the true line goes through the centres
  function Px({ box, px, line, cur = -1, H: hh = 170, W = 326, axes = true, label }) {
    const [x0, y0, x1, y1] = box, a = axes ? 28 : 2, nx = x1 - x0 + 1, ny = y1 - y0 + 1, c = Math.min((W - a - 2) / nx, hh / ny, 30), L = a + (W - a - 2 - c * nx) / 2, X = x => L + (x - x0 + .5) * c, Y = y => 2 + (y1 - y + .5) * c, h = c * ny, sx = Math.ceil((x1 > 9 ? 21 : 12) / c), sy = Math.ceil(13 / c), tall = Math.ceil(h + (axes ? 20 : 4));
    let g = ''; for (let i = 0; i <= nx; i++) g += `M${L + i * c} 2V${2 + h}`; for (let i = 0; i <= ny; i++) g += `M${L} ${2 + i * c}H${L + nx * c}`;
    return html`<svg className="hf-cg3-svg hf-in" viewBox=${`0 0 ${W} ${tall}`} width=${W} height=${tall} style=${{ maxWidth: '100%' }} role="img" aria-label=${label || 'Pixel grid'}><path d=${g} className="hf-cg3-gl" />${px.map((p, i) => html`<rect key=${i} x=${X(p[0]) - c / 2 + .7} y=${Y(p[1]) - c / 2 + .7} width=${c - 1.4} height=${c - 1.4} className=${i === cur ? 'hf-cg3-cur' : 'hf-cg3-px'} />`)}
      ${line && html`<path d=${`M${X(line[0])} ${Y(line[1])}L${X(line[2])} ${Y(line[3])}`} className="hf-cg3-ln" />`}${axes && Array.from({ length: nx }, (_, i) => i % sx === 0 && html`<text key=${'x' + i} x=${X(x0 + i)} y=${h + 17} textAnchor="middle">${x0 + i}</text>`)}${axes && Array.from({ length: ny }, (_, i) => i % sy === 0 && html`<text key=${'y' + i} x=${L - 5} y=${Y(y0 + i) + 5} textAnchor="end">${y0 + i}</text>`)}</svg>`;
  }
  const Draw = ({ l, H: hh }) => html`<${Px} box=${l} px=${trace('dda', l).rows.map(r => r.p)} line=${l} H=${hh} label=${`The pixels of the line ${pt(l)} to ${pt(l.slice(2))}`} />`;
  // the exam table of one algorithm; rows with a tie (half, d = 0, P = 0) are tinted
  const HEAD = { dda: ['x', 'y', 'Round(y)', 'Pixel'], mid: ['k', 'd', 'Choice', 'Next pixel'], bre: ['k', 'Pk', 'Pixel', 'Next P'] }, COLS = { dda: '.6fr 1fr 1.1fr 1.2fr', mid: '.5fr 1fr 1fr 1.3fr', bre: '.4fr .7fr 1.1fr 1.7fr' };
  const cells = (t, r, k) => t.alg === 'dda' ? [r.p[0], num(r.v), r.p[1], pt(r.p)] : !k ? (t.alg === 'mid' ? ['-', '-', 'start', pt(r.p)] : ['-', '-', pt(r.p), 'start']) : t.alg === 'mid' ? [k - 1, num(r.v), r.up ? 'NE' : 'E', pt(r.p)] : [k - 1, r.v, pt(r.p), k === t.dx ? 'stop' : sum(r.v, r.inc)];
  function Tr({ alg, l, from = 0, to = 99 }) { const t = trace(alg, l);
    return html`<div className="hf-cg3-tr hf-in" style=${{ gridTemplateColumns: COLS[alg] }}>${HEAD[alg].map((h, j) => html`<span key=${'h' + j} className="h">${h}</span>`)}${t.rows.map((r, k) => k < from || k > to ? null : cells(t, r, k).map((c, j) => html`<span key=${k + '-' + j} className=${r.half || (k && r.v === 0 && alg !== 'dda') ? 'z' : ''}>${c}</span>`))}</div>`; }

  // your turn: decide every pixel yourself; the numbers are updated for you
  function Walk({ id, alg, l }) {
    const ar = useAr(), [s, setS] = H.K.useSlot(id, { i: 0, w: 0, m: null }), t = trace(alg, l), { i, w, m } = s, n = t.rows[i + 1], done = !n, V = alg === 'mid' ? 'd' : 'P', yes = ar ? 'صح. ' : 'Right. ', L2 = x => `<bdi dir="ltr">${x}</bdi>`;
    const opts = done ? [] : alg === 'dda' ? [`y = ${n.yp}`, `y = ${n.yp + 1}`] : alg === 'mid' ? [`E  ${pt([n.p[0], n.yp])}`, `NE  ${pt([n.p[0], n.yp + 1])}`] : ['y stays', 'y + 1'];
    const pick = j => { const good = !!j === n.up; if (!good) return setS({ i, w: w + 1, m: ar ? (n.v === 0 && alg !== 'dda' ? `لأ: ${L2(V + ' = 0')} يبقى نطلع لفوق.` : alg === 'dda' ? `لأ: زوّد 0.5 وخد الـ floor.${n.half ? ' النص بيطلع لفوق.' : ''}` : `لأ: ${L2(`${V} = ${num(n.v)}`)} ${n.v < 0 ? 'سالبة، يبقى y ثابتة.' : 'موجبة، يبقى y بتزيد.'}`) : (n.v === 0 && alg !== 'dda' ? `No: ${V} = 0 goes up.` : alg === 'dda' ? `No: add 0.5 and take the floor.${n.half ? ' A half goes up.' : ''}` : `No: ${V} = ${num(n.v)} is ${n.v < 0 ? 'negative, so y stays.' : 'positive, so y goes up.'}`) });
      setS({ i: i + 1, w, m: yes + (alg === 'dda' ? L2(pt(n.p)) : L2(`${pt(n.p)}`) + (i + 1 < t.dx ? (ar ? ` والجديدة ${L2(`${V} = ${sum(n.v, n.inc)}`)}` : `, new ${V} = ${sum(n.v, n.inc)}`) : '')) }); };
    const ask = done ? (ar ? `خلصت: ${t.dx + 1} pixels. عدد الغلطات: ${w}.` : `Done: ${t.dx + 1} pixels, ${w} wrong ${w === 1 ? 'tap' : 'taps'}.`) : alg === 'dda' ? (ar ? `عند ${L2('x = ' + n.p[0])}: ${L2('y = ' + sum(t.rows[i].v, t.m))}. أنهي صف؟` : `x = ${n.p[0]}: y = ${sum(t.rows[i].v, t.m)}. Which row?`) : (ar ? `عندك ${L2(`<b>${V} = ${num(n.v)}</b>`)}. نروح فين؟` : `<b>${V} = ${num(n.v)}</b>. Where next?`), seen = t.rows.slice(alg === 'dda' ? 0 : 1, i + 1);
    return html`<div className="hf-cg3-game hf-in"><${Px} box=${l} px=${t.rows.slice(0, i + 1).map(r => r.p)} cur=${i} line=${l} H=${130} W=${306} label="The pixels you have lit so far" />
      <p className="hf-cg3-cap">${m ? html`${T(m)}<br />` : ''}${T(ask)}</p>
      ${!done && html`<div className="hf-cg3-ch" style=${{ gridTemplateColumns: '1fr 1fr' }}>${opts.map((o, j) => html`<button key=${j} onClick=${() => pick(j)}>${o}</button>`)}</div>`}
      <p className="hf-cg3-vals"><b>${alg === 'dda' ? 'y' : V}:</b> ${seen.map(r => num(r.v)).join(', ')}<br /><b>Pixels:</b> ${t.rows.slice(0, i + 1).map(r => pt(r.p)).join(' ')}</p>
      <div className="hf-row">${!done && html`<button className="hf-btn" onClick=${() => setS({ i: t.dx, w, m: null })}>${ar ? 'ورّيني الحل كله' : 'Show it all'}</button>`}${i > 0 && html`<button className="hf-btn" onClick=${() => setS({ i: 0, w: 0, m: null })}>${ar ? 'من الأول' : 'Start again'}</button>`}</div></div>`;
  }
  // pseudo code with holes: tap a hole to change it, then check
  function Holes({ id, lines, holes }) {
    const ar = useAr(), [v, setV] = H.K.useSlot(id, {}), [c, setC] = H.K.useSlot(id + ':c', false), right = holes.filter((h, j) => v[j] === h[1]).length;
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '8px' }}><div className="hf-cg3-bl">${lines.map((s, i) => html`<div key=${i}>${s.split(/(#\d)/).map((x, q) => /^#\d$/.test(x) ? (j => html`<button key=${q} className=${c && v[j] != null ? (v[j] === holes[j][1] ? 'ok' : 'no') : ''} aria-label=${'Blank ' + (j + 1) + ': ' + (v[j] == null ? 'empty' : holes[j][0][v[j]])} onClick=${() => { setV(Object.assign({}, v, { [j]: v[j] == null ? 0 : (v[j] + 1) % holes[j][0].length })); setC(false); }}>${v[j] == null ? '  ?  ' : holes[j][0][v[j]]}</button>`)(+x[1]) : x)}</div>`)}</div>
      <div className="hf-row"><button className="hf-btn solid" onClick=${() => setC(true)}>${ar ? 'صحّح' : 'Check'}</button><button className="hf-btn" onClick=${() => { setV(Object.assign({}, holes.map(h => h[1]))); setC(true); }}>${ar ? 'ورّيني' : 'Show me'}</button>${c && html`<span className="hf-score"><bdi dir="ltr">${right} / ${holes.length}</bdi></span>`}</div></div>`;
  }

  // the pseudo code of the slides (step 1 shortened to fit the page)
  const HEADC = ['// Assume 0 <= m <= 1 , x0 < x1', 'Step1: input (x0,y0) and (x1,y1)', 'Step2: dx = x1 - x0', '       dy = y1 - y0'];
  const CODE = {
    dda: [...HEADC, '       m  = dy / dx', '       y  = y0', '       x  = x0', '       WritePixel(x, Round(y))', 'Step3: while (x < x1)', '  {', '    x = x + 1', '    y = y + m', '    WritePixel(x, Round(y))', '  }', 'Step4: Repeat step3 dx steps.'],
    mid: [...HEADC, '       d  = dy - dx/2', '       dE = dy', '       dNE = dy - dx', '       y = y0', '       x = x0', '       WritePixel(x, y)', 'Step3: while (x < x1)', '  {', '    x = x + 1', '    if (d < 0)', '      { d = d + dE }', '    else', '      { d = d + dNE', '        y = y + 1 }', '    WritePixel(x, y)', '  }', 'Step4: Repeat step3 dx steps.'],
    bre: [...HEADC, '       P  = 2*dy - dx', '       y = y0', '       x = x0', '       WritePixel(x, y)', 'Step3: while (x < x1)', '  {', '    x = x + 1', '    if (P < 0)', '      { P = P + 2*dy }', '    else', '      { P = P + 2*(dy - dx)', '        y = y + 1 }', '    WritePixel(x, y)', '  }', 'Step4: Repeat step3 dx steps.'] };

  H.chapters.cg[3] = {
    title: 'Scan Conversion: Line Algorithms', kicker: 'Chapter 3', run: 'line algorithms',
    ar: { title: 'الـ Scan Conversion: رسم الخطوط', kicker: 'الفصل 3', run: 'رسم الخطوط' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, Code, T } = K;
      const A = kit.lang === 'ar';
      // "1's", "2D" inside an Arabic line: a left-to-right mark keeps the number in front of its word
      const lr = s => s.replace(/<[^>]*>|(?<![\w.\u200e&#:-])\d+(?=(?:[-'’]|:1 )[A-Za-z])/g, m => m[0] === '<' ? m : '\u200e' + m);
      const t = (en, ar) => A ? lr(ar) : en, X = (en, ar) => T(t(en, ar));
      const lec = kit.course.lectures.find(l => l.n === 3), arQ = ((window.AR && window.AR.cg && window.AR.cg.lectures && window.AR.cg.lectures[3]) || {}).quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' questions (with src) and our practice questions (without), found by a piece of their text
      const ask = (id, re, src) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const mq = (id, re) => html`<${Box} kind="exam">${ask(id, re, true)}</${Box}>`, pq = (id, re) => html`<${Box} kind="exam" title=${t('Practice questions', 'أسئلة تدريب')}>${ask(id, re, false)}</${Box}>`;
      // two short questions in one box
      const mq2 = (i1, r1, i2, r2) => html`<${Box} kind="exam">${ask(i1, r1, true)}<${Gap} h=${10} />${ask(i2, r2, true)}</${Box}>`;
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<p className="hf-p small hf-in">${X(en, ar)}</p>`;
      const B = s => `<bdi dir="ltr">${s}</bdi>`;
      const TB = ({ cols, rows, head, ltr }) => html`<div className="hf-cg3-tb hf-in" dir=${ltr ? 'ltr' : null} style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-cg3-two hf-in">${[a, b].map((x, i) => html`<div key=${i}><b className="t">${T(x[0])}</b><p>${T(x[1])}</p></div>`)}</div>`;
      const U = (...s) => html`<p className="hf-cg3-u hf-in">${T(s.join('<br>'))}</p>`;
      const fig = (name, en, ar) => html`<${Fig} name=${name} head=${t(en, ar)} />`;
      const say = (who, en, ar, flip) => html`<${Talk} who=${who} flip=${!!flip}>${X(en, ar)}</${Talk}>`;
      const asked = (en, ar) => S('<b>Asked in:</b> ' + en, '<b>جه في:</b> ' + ar);
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('You have a floor of square tiles and a bucket of paint. You must "draw" a straight line from one corner area to another, but you may only paint <b>whole tiles</b>. Which tiles do you paint?', 'عندك أرضية بلاط مربع وعلبة دهان. مطلوب "ترسم" خط مستقيم من بلاطة لبلاطة، بس مسموح تدهن <b>بلاطات كاملة</b> بس. هتدهن أنهي بلاطات؟')}</${Box}>
          ${S('That is this whole chapter: three clever ways to pick the tiles. (Our analogy, not the slides\'.)', 'ده الفصل كله: تلات طرق ذكية نختار بيهم البلاطات. (تشبيه من عندنا.)')}
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.exam}</span><span>${X('A <b>pseudo code</b> and a <b>trace</b> came in every final we have. This chapter is worth the most.', 'سؤال <b>pseudo code</b> وسؤال <b>trace</b> جم في كل فاينال معانا. الفصل ده أهم فصل في الدرجات.')}</span></div>
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('Trace <b>on paper</b> first. Then let the page check you.', 'حل الـ trace <b>على ورقة</b> الأول، وبعدين خلي الصفحة تراجعلك.')}</span></div>
            <div className="row"><span className="mk">‡</span><span>${X('is not on the slides, or corrects them.', 'معناها إن الكلام مش في الـ slides، أو تصحيح ليها.')}</span></div>
          </div>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">3</span><span className="t">${A ? html`الفصل التالت<br/>رسم الخطوط` : html`Chapter three<br/>Line algorithms`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('There Is No Straight Line', 'مفيش خط مستقيم أصلًا')}</${H1}></div>
          <${Draw} l=${[0, 0, 12, 3]} H=${72} />
          ${say('curve', 'I am a perfect line. Smooth. Infinite points. Draw me!', 'أنا خط مثالي. ناعم، وفيّا نقط ملهاش آخر. ارسمني!')}
          ${say('cpu', 'I only have <b>squares</b>. Thirteen of them, and that is my final offer.', 'أنا معنديش غير <b>مربعات</b>. آخري 13 مربع، ومفيش غيرهم.', true)}
          <${P}>${X('You will learn to choose the best squares with <b>DDA</b>, <b>midpoint</b> and <b>Bresenham</b>.', 'هتتعلم تختار أحسن مربعات بـ <b>DDA</b> و <b>midpoint</b> و <b>Bresenham</b>.')}</${P}>`),

        page(html`
          <${H1}>${t('What is scan conversion?', 'يعني إيه scan conversion؟')}</${H1}>
          <${Def}>${X('<b>Scan conversion</b> is the process of representing graphics objects as a <b>collection of pixels</b>.', 'الـ <b>scan conversion</b> هو تمثيل الأشكال كـ <b>مجموعة pixels</b>.')}</${Def}>
          <${Two} a=${[t('The objects', 'الأشكال'), t('Points, lines, circles, ellipses: <b>continuous</b>.', 'نقط وخطوط ودواير و ellipses: <b>متصلة (continuous)</b>.')]} b=${[t('The pixels', 'الـ pixels'), t('Little squares, on or off: <b>discrete</b>.', 'مربعات صغيرة، منورة أو مطفية: <b>منفصلة (discrete)</b>.')]} />
          ${S('The display circuitry converts binary values: <b>0 = pixel off</b>, <b>1 = pixel on</b>.', 'دايرة العرض بتحوّل القيم الثنائية: الـ <b>0 معناه مطفي</b>، والـ <b>1 معناه منور</b>.')}
          <${Box} kind="watch">${S('The exam wording: "the process of <b>digitizing a given picture definition into a set of pixel-intensity for storage in the frame buffer</b>".', 'صيغة الامتحان: <span class="ltr">"the process of <b>digitizing a given picture definition into a set of pixel-intensity for storage in the frame buffer</b>"</span>')}</${Box}>`, t('What scan conversion is', 'يعني إيه scan conversion')),

        page(html`
          <${H2}>${t('Two ways to describe, two ways to display', 'طريقتين للوصف وطريقتين للعرض')}</${H2}>
          <${TB} cols="1fr 1.25fr" head=${true} rows=${A ? [['وصف الشكل', 'إزاي يتعرض'], ['الـ <b>pixel array</b>', '(1) نحمّل الـ pixel array في الـ frame buffer'], ['مجموعة <b>أشكال هندسية أساسية</b> زي الخطوط والـ polygons', '(2) نعمل <b>scan convert</b> للوصف الهندسي عشان يبقى نمط pixels']] : [['The shape is described by', 'So it is displayed by'], ['a <b>pixel array</b>', '(1) loading the pixel array into the frame buffer'], ['a set of <b>basic geometric structures</b> such as lines and polygons', '(2) <b>scan converting</b> the geometric specification into a pixel pattern']]} />
          <${H2}>${t('The problem, exactly', 'المسألة بالظبط')}</${H2}>
          ${S('Given two points <b>P and Q</b> with <b>integer coordinates</b>, determine which pixels on a raster screen should be <b>on</b>, to make a picture of a <b>unit-width</b> line segment from P to Q.', 'معاك نقطتين <b>P و Q</b> إحداثياتهم <b>أرقام صحيحة</b>. حدد أنهي pixels تبقى <b>on</b> عشان يظهر خط <b>عرضه pixel واحد</b> من P لحد Q.')}
          <${Grow} />
          <${Hand}>${t('three techniques: DDA, midpoint, Bresenham', 'تلات طرق: DDA و midpoint و Bresenham')}</${Hand}>`),

        page(html`${mq('m-scan', /^The process of digitizing a given picture/)}<${Grow} />${say('lens', '<b>Rasterization</b> is the near trap: the course keeps that word for the pipeline stage.', 'كلمة <b>rasterization</b> هي الفخ القريب: المادة بتستخدمها لمرحلة في الـ pipeline.')}`, t('The question of every year', 'سؤال كل سنة')),
        page(html`${mq('m-scan2', /^Which of the following is the process of digitizing/)}<${Grow} />${say('dev', 'Same sentence, new order of choices. I read all four now.', 'نفس الجملة والاختيارات متلخبطة. بقيت أقرا الأربعة.', true)}`),

        page(html`
          <${H1}>${t('Two ways to write a curve', 'طريقتين نكتب بيهم أي منحنى')}</${H1}>
          <${Two} a=${[t('Explicit', 'الـ explicit'), t('<b>y = f(x)</b>. Give x, get y. The line: y = mx + b (slope m, y intercept b; the slides also write B).', 'شكله ' + B('<b>y = f(x)</b>') + '. اديله x ياخد y. والخط ' + B('y = mx + b') + ': الـ m الميل، والـ b التقاطع مع y (أو B).')]} b=${[t('Implicit', 'الـ implicit'), t('<b>f(x, y) = 0</b> on the curve, not 0 off the curve. And the <b>sign</b> tells the side!', 'شكله ' + B('<b>f(x, y) = 0</b>') + ' على المنحنى، ومش صفر بره المنحنى. و<b>الإشارة</b> بتقولك أنهي ناحية!')]} />
          ${S('Circle with centre (3,1) and r = √2, from the book:', 'دايرة مركزها ' + B('(3,1)') + ' ونصف قطرها ' + B('√2') + ' من الكتاب:')}
          ${U('f = (x-xc)<sup>2</sup> + (y-yc)<sup>2</sup> - r<sup>2</sup>')}
          <${TB} ltr=${true} cols="auto 1fr auto" rows=${[[2, 0], [4, 2], [1, 1], [2, 1]].map(([x, y]) => { const a = (x - 3) ** 2, b = (y - 1) ** 2, f = a + b - 2; return [`f(${x},${y})`, `${a} + ${b} - 2 = <b>${f}</b>`, f ? (f > 0 ? 'outside' : 'inside') : 'on it']; })} />`, t('Explicit and implicit', 'الـ explicit والـ implicit')),

        page(html`
          <${H2}>${t('The line, implicit', 'الخط بالشكل الـ implicit')}</${H2}>
          ${S('General form: Ax + By + C = 0. Through (x0,y0) and (x1,y1):', 'الشكل العام ' + B('Ax + By + C = 0') + '. ولو معاك نقطتين:')}
          ${U('(y0-y1)x + (x1-x0)y', '  + x0·y1 - x1·y0 = 0')}
          <${Box} kind="pencil">${S('Book exercise: the line through (0,0) and (4,2).', 'تمرين الكتاب: الخط اللي بيعدي بـ ' + B('(0,0)') + ' و ' + B('(4,2)') + '.')}
            <${Reveal} id="imp">${U('(0-2)x + (4-0)y + 0 - 0 = 0', '<b>-2x + 4y = 0</b> , so y = x/2', 'check (4,2): -8 + 8 = 0')}</${Reveal}></${Box}>
          <${Box} kind="watch">${S('Multiply by -1: the same line, but the signs swap. In this book form f &gt; 0 is <b>above</b> the line. In the midpoint algorithm F &gt; 0 is <b>below</b> it.', 'اضرب في سالب واحد: نفس الخط، بس الإشارات بتتقلب. في صيغة الكتاب الموجب <b>فوق</b> الخط. وفي الـ midpoint الموجب <b>تحت</b> الخط.')}</${Box}>`),
        page(fig('cg-3-implicit', 'Tap a point, read the sign', 'دوس على نقطة وشوف الإشارة')),

        page(html`
          <${H1}>${t('Which pixel comes next?', 'أنهي pixel بعده؟')}</${H1}>
          <div className="hf-cg3-three hf-in">${[[[0, 0], [1, 0], [2, 0], [3, 0]], [[0, 0], [0, 1], [0, 2], [0, 3]], [[0, 0], [1, 1], [2, 2], [3, 3]]].map((q, i) => html`<div key=${i}><${Px} box=${[0, 0, 3, 3]} px=${q} W=${98} H=${92} axes=${false} />${['x + 1', 'y + 1', 'both + 1'][i]}</div>`)}</div>
          <${UL} items=${A ? ['خط <b>أفقي</b>: زوّد <b>x</b> بواحد.', 'خط <b>رأسي</b>: زوّد <b>y</b> بواحد.', 'خط <b>قطري</b>: زوّد <b>x و y</b> بواحد.', '<b>الحالة العامة:</b> زوّد x بواحد واختار النقطة <b>الأقرب للخط</b>، والقرب بنقيسه بالمسافة <b>الرأسية</b>.'] : ['<b>Horizontal</b> line: increment <b>x</b> by one.', '<b>Vertical</b> line: increment <b>y</b> by one.', '<b>Diagonal</b> line: increment <b>both</b>.', '<b>General case:</b> increment x by 1 and choose the point <b>closest to the line</b>, measured by the <b>vertical distance</b>.']} />
          ${S('Left to right there are only two choices: the <b>same height</b> or <b>one higher</b>.', 'من الشمال لليمين قدامك اختيارين بس: <b>نفس الارتفاع</b> أو <b>أعلى بواحد</b>.')}
          ${S('More horizontal than vertical? <b>Exactly one pixel in each column</b>, and maybe more than one per row.', 'الخط نايم أكتر ما هو واقف؟ <b>كل عمود فيه pixel واحد بالظبط</b>، والصف ممكن يبقى فيه أكتر من واحد.')}`, t('The next pixel', 'الـ pixel اللي بعده')),
        page(html`${fig('cg-3-near', 'Why vertical is enough: similar triangles', 'ليه الرأسية كفاية: مثلثات متشابهة')}
          <${Hand}>${t('the slide first says "congruent"; similar is right ‡', 'السلايد كاتب مرة congruent، والصح similar ‡')}</${Hand}>`),

        page(html`
          <${H1}>${t('DDA: just add the slope', 'الـ DDA: ضيف الميل وبس')}</${H1}>
          <${Def}>${X('<b>DDA = Digital Differential Analyzer</b>. The slides also call it the incremental algorithm.', 'الـ <b>DDA</b> اختصار <span class="ltr"><b>Digital Differential Analyzer</b></span>والـ slides بتسميه كمان incremental algorithm.')}</${Def}>
          <${H2}>${t('Start with the basic algorithm', 'ابدأ بالطريقة الأساسية')}</${H2}>
          <${UL} items=${A ? ['(1) هات معادلة الخط اللي بين P و Q.', '(2) ابدأ من أقصى الشمال، زوّد x بواحد، واحسب <span class="ltr">y<sub>i</sub> = m x<sub>i</sub> + B</span>', '(3) نوّر الـ pixel ' + B('(x<sub>i</sub>, Round(y<sub>i</sub>))') + '.'] : ['(1) Find the equation of the line that connects P and Q.', '(2) Starting with the leftmost point P, increment x<sub>i</sub> by 1 and calculate y<sub>i</sub> = m x<sub>i</sub> + B.', '(3) Intensify the pixel at (x<sub>i</sub>, Round(y<sub>i</sub>)).']} />
          <${Grow} />
          ${say('cpu', 'A floating-point <b>multiplication</b> in every iteration? I am tired already.', 'عملية <b>ضرب</b> floating-point في كل لفة؟ أنا تعبت من دلوقتي.')}`, t('DDA', 'الـ DDA')),
        page(html`
          <${H2}>${t('Make the multiplication vanish', 'خلّي الضرب يختفي')}</${H2}>
          ${U('y<sub>i+1</sub> = m x<sub>i+1</sub> + B', '     = m (x<sub>i</sub> + Δx) + B', '     = (m x<sub>i</sub> + B) + m Δx', '     = y<sub>i</sub> + m Δx')}
          ${S('x grows by one, so Δx = 1:', 'الـ x بتزيد بواحد، يعني ' + B('Δx = 1') + ':')}
          ${U('<b>y<sub>i+1</sub> = y<sub>i</sub> + m</b>')}
          ${S('Each step uses the result of the step before it. No multiplication, one addition.', 'كل خطوة بتستخدم نتيجة اللي قبلها. مفيش ضرب، عملية جمع واحدة.')}
          <${Box} kind="watch">${S('<b>Round(y) = Floor(0.5 + y).</b> A half always goes <b>up</b>: 0.5 gives 1, 1.5 gives 2, 2.5 gives 3, 6.5 gives 7.', 'قاعدة التقريب <span class="ltr"><b>Round(y) = Floor(0.5 + y)</b></span>النص دايمًا <b>لفوق</b>: ' + B('0.5 → 1') + ' و ' + B('1.5 → 2') + ' و ' + B('2.5 → 3') + ' و ' + B('6.5 → 7') + '.')}</${Box}>
          ${S('Rounding to the nearest y keeps the error at 1/2 or less.', 'التقريب لأقرب y بيخلي الخطأ نص أو أقل.')}`),
        page(html`
          <${H2}>${t('The same recipe in the book', 'نفس الوصفة في الكتاب')}</${H2}>
          <${UL} items=${A ? ['(1) قرّب نقطتين البداية والنهاية لأقرب pixels.', '(2) شوف المحور الأكبر: احسب ' + B('dx = x2 - x1') + ' و ' + B('dy = y2 - y1') + '. لو dx أكبر يبقى المحور x، والعكس.', '(3) الميل m هو فرق المحور الأصغر على فرق المحور الأكبر.', '(4) ابدأ من أقصى الشمال، زوّد واحد، وضيف m.', '(5) نوّر الـ pixel بعد التقريب.'] : ['(1) Round the end points to the nearest pixels.', '(2) Find the axis of greatest magnitude: dx = x2 - x1, dy = y2 - y1. If dx &gt; dy it is the x axis, and vice versa.', '(3) m = difference of the smaller axis / difference of the greater axis.', '(4) Start with the leftmost point, increment, add m.', '(5) Intensify the rounded pixel.']} />
          ${pq('p-mult', /^The incremental DDA algorithm needs/)}`),
        page(html`${mq2('m-dda1', /^Expansion of line DDA/, 'm-dda2', /^Which of the following is a correct abbreviation of DDA/)}`),

        page(html`
          <${H2}>${t('DDA pseudo code (5 marks)', 'الـ pseudo code بتاع DDA (5 درجات)')}</${H2}>
          <${Code} lines=${CODE.dda} />
          ${asked('Final 2025/26 and both midterms of 2023/24.', 'فاينال 2025/26 والميدتيرمين بتوع 2023/24.')}`, t('DDA pseudo code', 'كود الـ DDA')),
        page(html`
          <${H2}>${t('What the marker looks for', 'المصحح بيدور على إيه')}</${H2}>
          <${UL} items=${A ? ['أول سطر هو <b>الشرط</b>: الميل من 0 لـ 1 (السلايد كاتب ' + B('m &lt; 1') + ') و ' + B('x0 &lt; x1') + '.', 'الـ pixel الأول <b>قبل</b> الـ loop. والـ loop بيرسم dx كمان، يعني المجموع <b>' + B('dx + 1') + '</b>.', 'الترتيب جوه الـ loop: زوّد x، ضيف m على y، ارسم.', '<b>التقريب للرسم بس</b>. الـ y بتفضل بكسرها.', 'جملة Step 4 معناها إن الـ while بتلف dx مرة، مش loop تانية.'] : ['The first line is the <b>assumption</b>: slope between 0 and 1 (the slide writes m &lt; 1) and x0 &lt; x1.', 'The start pixel comes <b>before</b> the loop. The loop writes dx more, so <b>dx + 1 pixels</b>.', 'Order inside the loop: x + 1, then y + m, then WritePixel.', '<b>Only the drawn value is rounded.</b> y keeps its fraction.', '"Step 4: Repeat step 3 dx steps" means the while loop runs dx times. It is not a second loop.']} />
          <${Box} kind="watch">${S('The book writes <code>for (x = x0; x &lt; x1; x++)</code>: it stops before x1, so the last pixel is missing. Use the slide version, or x &lt;= x1 ‡.', 'الكتاب كاتب <code>for (x = x0; x &lt; x1; x++)</code> فبيقف قبل x1 وآخر pixel مش بيترسم. اكتب نسخة الـ slides، أو ' + B('x &lt;= x1') + ' ‡.')}</${Box}>`),
        page(html`<${Box} kind="pencil">${S('Fill the holes. Tap a hole to change it.', 'املا الفراغات. دوس على الفراغ عشان يتغير.')}</${Box}>
          <${Holes} id="h-dda" lines=${['m = #0', 'x = x0 ,  y = y0', 'WritePixel(x, #1)', 'while (#2)', '{', '  x = x + 1', '  y = #3', '  WritePixel(x, #4)', '}']} holes=${[[['dx / dy', 'dy / dx'], 1], [['Round(y)', 'x'], 0], [['x <= x1', 'x < x1', 'y < y1'], 1], [['Round(y + m)', 'y + 1', 'y + m'], 2], [['y + m', 'Round(y)', 'y'], 1]]} />
          <${Grow} />
          ${say('bug', 'Put Round inside <code>y = y + m</code> and I move in for good.', 'حط الـ Round جوه <code>y = y + m</code> وأنا هسكن عندك على طول.')}`),

        page(html`
          <${H1}>${t('Trace it: (0,0) to (20,12)', 'مثال السلايدز بالجدول')}</${H1}>
          ${S('dx = 20, dy = 12, m = 12/20 = <b>0.6</b>. The slide example:', 'الخط من ' + B('(0,0)') + ' لـ ' + B('(20,12)') + ': ' + B('dx = 20, dy = 12, m = <b>0.6</b>'))}
          <div className="hf-cg3-two hf-in" style=${{ gap: '6px', gridTemplateColumns: '1fr 1fr', direction: 'ltr' }}>${[[0, 10], [11, 20]].map(([f, z]) => { const q = trace('dda', [0, 0, 20, 12]); return html`<div key=${f} style=${{ border: 0, padding: 0 }}><div className="hf-cg3-tr" style=${{ gridTemplateColumns: '.7fr 1fr 1.6fr' }}>${['x', 'y', 'Pixel'].map(h => html`<span key=${h} className="h">${h}</span>`)}${q.rows.map((r, k) => k < f || k > z ? null : [r.p[0], num(r.v), pt(r.p)].map((c, j) => html`<span key=${k + '-' + j}>${c}</span>`))}</div></div>`; })}</div>
          ${S('At x = 13: y = 7.8, Floor(0.5 + 7.8) = <b>8</b>, pixel (13,8).', 'عند ' + B('x = 13') + ' الـ ' + B('y = 7.8') + '، و ' + B('Floor(8.3) = <b>8</b>') + '، والـ pixel هو ' + B('(13,8)') + '.')}
          <${Hand}>${t('last row = the end point, and dx + 1 = 21 rows', 'آخر صف هو نقطة النهاية، والصفوف 21')}</${Hand}>`, t('DDA traces', 'تتبع الـ DDA')),
        page(html`${mq('m-x13', /^DDA is applied to the line from \(0,0\) to \(20,12\)/)}<${Grow} />${say('dev', 'Shortcut: x = 13 is 13 steps from the start, so y = 13 × 0.6 = 7.8.', 'اختصار: ' + B('x = 13') + ' يعني 13 خطوة من البداية، يبقى ' + B('y = 13 × 0.6 = 7.8') + '.')}`),
        page(html`
          <${H2}>${X('Exam line: (0,0) to (12,3)', 'خط الامتحان: من ' + B('(0,0)') + ' لـ ' + B('(12,3)'))}</${H2}>
          ${asked('both midterms of 2023/24 and both of 2022/23. m = 3/12 = <b>0.25</b>.', 'ميدتيرمين 2023/24 وميدتيرمين 2022/23. الميل ' + B('3/12 = <b>0.25</b>') + '.')}
          <${Tr} alg="dda" l=${[0, 0, 12, 3]} />
          ${S('The three tinted rows are exact halves: they go <b>up</b>.', 'التلات صفوف الملونة أنصاص بالظبط: بتطلع <b>لفوق</b>.')}`),
        page(html`
          <${H2}>${t('Now draw it', 'دلوقتي ارسمه')}</${H2}>
          <${Draw} l=${[0, 0, 12, 3]} H=${110} />
          ${S('One pixel in every column, two to four in a row. Halves at x = 2, 6 and 10 give (2,1), (6,2) and (10,3).', 'كل عمود فيه pixel واحد. والأنصاص عند 2 و 6 و 10 بتدينا ' + B('(2,1)') + ' و ' + B('(6,2)') + ' و ' + B('(10,3)') + '.')}
          <${H2}>${t('What if it runs backwards?', 'طب لو الخط بالعكس؟')}</${H2}>
          ${S('The Midterm 2022/23 (C309) asks (12,3) <b>to the origin</b>. m is still (0 - 3)/(0 - 12) = 0.25.', 'ميدتيرم 2022/23 (C309) طالب من ' + B('(12,3)') + ' <b>للـ origin</b>. والميل برضه ' + B('(0-3)/(0-12) = 0.25') + '.')}
          <${Two} a=${[t('Swap', 'بدّل'), t('Exchange the two ends and use the same table.', 'بدّل النقطتين واستخدم نفس الجدول.')]} b=${[t('Or walk back', 'أو ارجع'), t('Go down with x - 1 and y - 0.25.', 'انزل بـ ' + B('x - 1') + ' و ' + B('y - 0.25') + '.')]} />
          <${Hand}>${t('the same pixels both ways', 'نفس الـ pixels في الحالتين')}</${Hand}>`),
        page(html`
          <${H2}>${X('Your turn: DDA, (4,3) to (14,10)', 'دورك: DDA من ' + B('(4,3)') + ' لـ ' + B('(14,10)'))}</${H2}>
          ${S('Final 2022/23. dx = 10, dy = 7, m = 0.7. Start y at 3, not 0, and continue from 6.5, not from 7.', 'فاينال 2022/23. ' + B('dx = 10, dy = 7, m = 0.7') + '. ابدأ الـ y من 3 مش صفر، وكمّل من 6.5 مش من 7.')}
          <${Walk} id="w-dda" alg="dda" l=${[4, 3, 14, 10]} />`),
        page(fig('cg-3-drift', 'Rounded too early: the lost line', 'قرّب بدري: الخط اللي ضاع')),
        page(fig('cg-3-tracer', 'The tracer: every exam line, every algorithm', 'كل خطوط الامتحانات بكل الطرق'), t('The line tracer', 'أداة التتبع')),

        page(html`
          <${H1}>${t('Midpoint: one question only', 'الـ Midpoint: سؤال واحد بس')}</${H1}>
          ${S('We have just selected the pixel <b>P = (xp, yp)</b>. The next one is one of two:', 'إحنا واقفين على الـ pixel ' + B('<b>P = (xp, yp)</b>') + '. واللي بعده واحد من اتنين:')}
          <${TB} cols="auto 1fr" rows=${A ? [['E', 'الـ east، على اليمين: ' + B('(xp + 1, yp)')], ['NE', 'الـ north-east، يمين وفوق: ' + B('(xp + 1, yp + 1)')], ['Q', 'المكان اللي الخط بيقطع فيه العمود ' + B('x = xp + 1')], ['M', '<b>نص المسافة</b> بين E و NE: ' + B('(xp + 1, yp + ½)')]] : [['E', 'east: (xp + 1, yp)'], ['NE', 'north-east: (xp + 1, yp + 1)'], ['Q', 'where the line crosses the grid line x = xp + 1'], ['M', 'the <b>midpoint</b> between E and NE: (xp + 1, yp + ½)']]} />
          ${S('The pixel closer to Q must be chosen. Instead of measuring twice, ask: on which side of the line is M?', 'لازم نختار الأقرب لـ Q. وبدل ما نقيس مرتين، اسأل: M في أنهي ناحية من الخط؟')}
          <${Two} a=${[t('M above the line', 'لو M فوق الخط'), t('The line crosses the <b>bottom half</b>: <b>E</b> is closer.', 'الخط معدي في <b>النص اللي تحت</b>: <b>E</b> أقرب.')]} b=${[t('M below the line', 'لو M تحت الخط'), t('The line crosses the <b>top half</b>: <b>NE</b> is closer.', 'الخط معدي في <b>النص اللي فوق</b>: <b>NE</b> أقرب.')]} />`, t('Midpoint algorithm', 'الـ midpoint')),
        page(html`${fig('cg-3-decide', 'Move the line: E or NE?', 'حرّك الخط: E ولا NE؟')}
          <${Hand}>${t('the error is always 1/2 or less', 'الخطأ دايمًا نص أو أقل')}</${Hand}>`),
        page(html`
          <${H2}>${t('Let the sign decide', 'خلّي الإشارة تقرر')}</${H2}>
          ${S('From y = (dy/dx)x + B we get the implicit line:', 'من ' + B('y = (dy/dx)x + B') + ' بنوصل للشكل الـ implicit:')}
          ${U('F(x,y) = dy·x - dx·y + B·dx = 0', 'a = dy ,  b = -dx ,  c = B·dx')}
          <${TB} ltr=${!A} cols="auto 1fr auto" head=${true} rows=${A ? [['قيمة ' + B('F(M)'), 'مكان M', 'اختار'], [B('= 0'), 'على الخط', 'NE *'], [B('&lt; 0'), '<b>فوق</b> الخط', 'E'], [B('&gt; 0'), '<b>تحت</b> الخط', 'NE']] : [['F(M)', 'M is', 'Choose'], ['= 0', 'on the line', 'NE *'], ['&lt; 0', '<b>above</b> the line', 'E'], ['&gt; 0', '<b>below</b> the line', 'NE']]} />
          <${Def}>${X('<b>Decision variable:</b> d = F(xp + 1, yp + ½)', 'الـ <b>decision variable</b> <span class="ltr">d = F(xp + 1, yp + ½)</span>')}</${Def}>
          ${S('* For d = 0 you may choose either one, but <b>consistently</b>. The slide code chooses <b>NE</b>.', 'النجمة: عند ' + B('d = 0') + ' ينفع أي واحد بس <b>تثبت عليه</b>. وكود الـ slides بيختار <b>NE</b>.')}`),
        page(html`
          <${H2}>${t('How d moves', 'الـ d بتتحرك إزاي')}</${H2}>
          ${S('The old value: d = a(xp + 1) + b(yp + ½) + c.', 'القديمة: ' + B('d = a(xp + 1) + b(yp + ½) + c') + '.')}
          <${Two} a=${[t('E was chosen', 'لو اخترنا E'), t('M moves one step in x. New: a(xp + 2) + b(yp + ½) + c. The difference is a.', 'الـ M اتحركت خطوة في x. الجديدة ' + B('a(xp + 2) + b(yp + ½) + c') + ' والفرق a.')]} b=${[t('NE was chosen', 'لو اخترنا NE'), t('M moves in x and in y. New: a(xp + 2) + b(yp + 3/2) + c. The difference is a + b.', 'الـ M اتحركت في x وفي y. الجديدة ' + B('a(xp + 2) + b(yp + 3/2) + c') + ' والفرق ' + B('a + b') + '.')]} />
          ${U('<b>ΔE  = a = dy</b>', '<b>ΔNE = a + b = dy - dx</b>')}
          ${S('And the first M is (x0 + 1, y0 + ½). The start point is on the line, so F(x0, y0) = 0:', 'وأول M هي ' + B('(x0 + 1, y0 + ½)') + '. ونقطة البداية على الخط، فقيمتها صفر:')}
          ${U('d = 0 + a + b/2 = <b>dy - dx/2</b>')}
          <${Grow} />
          <${Hand}>${t('only simple additions from now on', 'من هنا ورايح جمع بسيط بس')}</${Hand}>`),
        page(html`
          <${H2}>${t('Midpoint pseudo code (5 marks)', 'الـ pseudo code بتاع Midpoint')}</${H2}>
          <${Code} lines=${CODE.mid} />`, t('Midpoint pseudo code', 'كود الـ midpoint')),
        page(html`
          <${H2}>${t('Three things about that code', 'تلات حاجات في الكود ده')}</${H2}>
          ${asked('Final 2022/23, Final Summer 2023/24, and four midterms: the favourite.', 'فاينال 2022/23 وفاينال صيف 2023/24 وأربع ميدتيرمات: هو المفضل.')}
          <${UL} items=${A ? ['الـ pixel الأول قبل الـ loop، والـ loop بتلف dx مرة.', 'الاختبار على <b>d القديمة</b>: بص على الإشارة، حدّث d، ولو NE زوّد y، وبعدين ارسم.', 'الـ y عمرها ما بتتقرّب: رقم صحيح من الأول.'] : ['The start pixel is before the loop; the loop runs dx times.', 'The test uses the <b>old d</b>: look at the sign, update d and (for NE) y, then write.', 'y is never rounded: it is a whole number from the start.']} />
          <${Box} kind="watch">${S('The <b>book</b> doubles everything (d = 2dy - dx, incrE = 2dy, incrNE = 2(dy - dx)) and tests <code>d &lt;= 0</code> for E. So at d = 0 it picks <b>E</b>, the slides pick <b>NE</b>. In the exam use the slides, and keep one rule to the end ‡.', '<b>الكتاب</b> ضارب كله في 2 <span class="ltr">d = 2dy - dx<br>incrE = 2dy<br>incrNE = 2(dy - dx)</span>وبيختبر <code>d &lt;= 0</code> للـ E. يعني عند الصفر بيختار <b>E</b>، والـ slides بتختار <b>NE</b>. امشي على الـ slides وماتغيرش القاعدة في النص ‡.')}</${Box}>`),
        page(html`<${Box} kind="pencil">${S('Midpoint with holes. Watch the signs.', 'كود الـ midpoint بفراغات. ركز في الإشارات.')}</${Box}>
          <${Holes} id="h-mid" lines=${['d   = #0', 'dE  = #1', 'dNE = #2', 'WritePixel(x, y)', 'while (x < x1)', '{ x = x + 1', '  if (#3)', '    d = d + dE', '  else', '    { d = d + dNE', '      #4 }', '  WritePixel(x, y) }']} holes=${[[['2*dy - dx', 'dy - dx/2', 'dx - dy/2'], 1], [['dx', 'dy', 'dy - dx'], 1], [['dx - dy', 'dy', 'dy - dx'], 2], [['d > 0', 'd <= 0', 'd < 0'], 2], [['x = x + 1', 'y = y + 1', 'y = y + m'], 1]]} />`),
        page(fig('cg-3-code', 'Run the code, one stop at a time', 'شغّل الكود خطوة خطوة')),
        page(html`
          <${H2}>${X('Midpoint trace: (20,10) to (30,18)', 'تتبع: من ' + B('(20,10)') + ' لـ ' + B('(30,18)'))}</${H2}>
          ${U('dx = 10 , dy = 8', 'd = 8 - 5 = <b>3</b>', 'E (d &lt; 0): <b>+8</b>', 'NE (d &gt;= 0): 8 - 10 = <b>-2</b>')}
          <${Tr} alg="mid" l=${[20, 10, 30, 18]} />
          ${S('The slides\' <b>assignment</b> (Example 2). Same pixels as Bresenham, and each P there is 2d.', 'ده <b>الـ assignment</b> بتاع الـ slides (Example 2). نفس pixels الـ Bresenham، وكل P هناك ضعف d.')}`, t('Midpoint traces', 'تتبع الـ midpoint')),
        page(html`${mq('m-d7', /^Midpoint algorithm, line from \(20,10\) to \(30,18\)/)}<${Grow} />${say('dev', 'The row of a table shows the d that was <b>tested</b> and the pixel it gave.', 'كل صف في الجدول فيه الـ d اللي <b>اتختبرت</b> والـ pixel اللي طلع منها.')}`),
        page(html`
          <${H2}>${X('Your turn: (36,42) to (47,51)', 'دورك: من ' + B('(36,42)') + ' لـ ' + B('(47,51)'))}</${H2}>
          ${S('Both midterms of 2023/24. dx = 11 is odd: d = 9 - 5.5 = <b>3.5</b>. E: +9. NE: -2.', 'ميدتيرمين 2023/24. الـ dx فردي: ' + B('d = 9 - 5.5 = <b>3.5</b>') + '. الـ E: ' + B('+9') + ' والـ NE: ' + B('-2') + '.')}
          <${Walk} id="w-mid" alg="mid" l=${[36, 42, 47, 51]} />`),
        page(html`
          <${H2}>${t('The official answer agrees', 'الإجابة الرسمية زينا')}</${H2}>
          <${Tr} alg="mid" l=${[36, 42, 47, 51]} />
          ${S('<b>Keep the .5</b> all the way. Two E moves, nine NE moves: the number of NE moves is always dy = 9. The Midterm 2023/24 model answer has the same d values.', '<b>سيب النص زي ما هو</b> لحد الآخر. مرتين E و 9 مرات NE: وعدد مرات الـ NE دايمًا يساوي dy. الـ model answer بتاع ميدتيرم 2023/24 فيه نفس قيم d.')}`),
        page(html`
          <${H2}>${X('Exam line: (4,8) to (10,12)', 'خط الامتحان: من ' + B('(4,8)') + ' لـ ' + B('(10,12)'))}</${H2}>
          ${asked('Final Summer 2023/24, 10 marks.', 'فاينال صيف 2023/24، عليه 10 درجات.')}
          ${U('dx = 6 , dy = 4 , d = 4 - 3 = <b>1</b>', 'E: <b>+4</b> ,  NE: 4 - 6 = <b>-2</b>')}
          <${Tr} alg="mid" l=${[4, 8, 10, 12]} />
          <${Draw} l=${[4, 8, 10, 12]} H=${78} />
          ${S('1, -1, 3 repeats: 6 and 4 share the factor 2, so the line is two equal pieces.', 'القيم ' + B('1, -1, 3') + ' بتتكرر: الـ 6 والـ 4 بينهم عامل مشترك 2، فالخط نصين زي بعض.')}`),

        page(html`
          <${H1}>${t('Bresenham: whole numbers only', 'الـ Bresenham: أرقام صحيحة بس')}</${H1}>
          ${S('Its basic idea is slightly different from midpoint, but the mathematical analysis <b>produces the same results</b>.', 'الفكرة مختلفة سنة عن الـ midpoint، لكن التحليل الرياضي <b>بيوصّل لنفس النتايج</b>.')}
          <${Box} kind="bullets"><ul>${(A ? ['<b>أرقام صحيحة</b> بدل الـ floating-point.', 'مفيش عملية <b>القسمة</b> الوحيدة.', 'الاختبار بقى <b>مقارنة بالصفر</b>.'] : ['Removes floating-point calculations in favour of <b>integer operations</b>.', 'Removes the single <b>divide</b> operation.', 'Normalizes the tests to <b>test for zero</b>.']).map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ul></${Box}>
          <${H2}>${t('Two distances', 'مسافتين')}</${H2}>
          ${S('In the next column the true line is at y = m(x<sub>k</sub> + 1) + b.', 'في العمود الجاي الخط الحقيقي عند ' + B('y = m(x<sub>k</sub> + 1) + b') + '.')}
          <${TB} cols="auto 1fr" rows=${A ? [['d1', 'البعد عن الـ pixel <b>اللي تحت</b>: ' + B('y - y<sub>k</sub>')], ['d2', 'البعد عن الـ pixel <b>اللي فوق</b>: ' + B('(y<sub>k</sub> + 1) - y')]] : [['d1', 'y - y<sub>k</sub> : distance from the <b>lower</b> pixel'], ['d2', '(y<sub>k</sub> + 1) - y : distance from the <b>upper</b> pixel']]} />`, t('Bresenham', 'الـ Bresenham')),
        page(html`
          <${H2}>${t('From two distances to one integer', 'من مسافتين لرقم صحيح واحد')}</${H2}>
          ${U('d1 - d2 = 2m(x<sub>k</sub> + 1) - 2y<sub>k</sub> + 2b - 1')}
          ${S('m = Δy/Δx is a fraction. Multiply by Δx (positive, so the sign stays):', 'الـ m كسر، فاضرب في Δx (موجبة، يعني الإشارة مش هتتغير):')}
          ${U('<b>P<sub>k</sub> = Δx (d1 - d2)</b>')}
          <${TB} cols="1fr 1fr 1fr" head=${true} rows=${A ? [['المسافات', 'الـ P', 'الـ y'], [B('d1 &lt; d2'), '<b>سالبة</b>', 'ثابتة'], [B('d1 &gt;= d2'), B('&gt;= 0'), 'بتزيد 1']] : [['Distances', 'P<sub>k</sub>', 'y'], ['d1 &lt; d2', '<b>negative</b>', 'stays'], ['d1 &gt;= d2', '&gt;= 0', 'goes up by 1']]} />
          ${S('Update, and the first value:', 'التحديث، وأول قيمة:')}
          ${U('P<sub>k+1</sub> = P<sub>k</sub> + 2Δy', '       - 2Δx (y<sub>k+1</sub> - y<sub>k</sub>)', '<b>P<sub>0</sub> = 2Δy - Δx</b>')}
          ${S('The bracket is 0 when P &lt; 0 and 1 when P &gt;= 0. So you add <b>2Δy</b>, or <b>2Δy - 2Δx</b>.', 'القوس بصفر لو P سالبة، وبواحد لو مش سالبة. يعني بتضيف ' + B('<b>2Δy</b>') + ' أو ' + B('<b>2Δy - 2Δx</b>') + '.')}`),
        page(html`${mq('m-d1d2', /^In Bresenham's line algorithm, if the distances d1/)}<${Grow} /><${Hand}>${t('in three of the four finals', 'في تلاتة من الأربع فاينالات')}</${Hand}>`),
        page(html`
          <${H2}>${t('Bresenham pseudo code (5 marks)', 'الـ pseudo code بتاع Bresenham')}</${H2}>
          <${Code} lines=${CODE.bre} />
          ${S('Final 2023/24. The midpoint code, numbers doubled.', 'فاينال 2023/24. هو كود الـ midpoint مضروب في 2.')}`, t('Bresenham pseudo code', 'كود الـ Bresenham')),
        page(html`
          <${H2}>${X('Slide Example 1: (20,10) to (30,18)', 'مثال السلايدز: من ' + B('(20,10)') + ' لـ ' + B('(30,18)'))}</${H2}>
          ${U('Δx = 10, Δy = 8, P<sub>0</sub> = 16-10 = <b>6</b>', 'P &lt; 0: <b>+16</b>    P &gt;= 0: <b>-4</b>')}
          <${Tr} alg="bre" l=${[20, 10, 30, 18]} />
          ${S('Row k shows P<sub>k</sub> and the pixel it selects. Row 0 is the first pixel <b>after</b> the start. One slide has (29,18) in row 8: it is <b>(29,17)</b> ‡.', 'كل صف فيه الـ P والـ pixel اللي اختارته. وصف 0 هو أول pixel <b>بعد</b> البداية. فيه سلايد كاتبة ' + B('(29,18)') + ' في صف 8، والصح ' + B('<b>(29,17)</b>') + ' ‡.')}`, t('Bresenham traces', 'تتبع الـ Bresenham')),
        page(html`
          <${H2}>${X('Your turn: (5,3) to (15,10)', 'دورك: من ' + B('(5,3)') + ' لـ ' + B('(15,10)'))}</${H2}>
          ${S('Final 2025/26, and a solved problem of the course. P<sub>0</sub> = 14 - 10 = <b>4</b>. P &lt; 0: +14. P &gt;= 0: -6.', 'فاينال 2025/26، ومسألة محلولة في المادة. ' + B('P<sub>0</sub> = 14 - 10 = <b>4</b>') + '. لو سالبة ' + B('+14') + '، وغير كده ' + B('-6') + '.')}
          <${Walk} id="w-bre" alg="bre" l=${[5, 3, 15, 10]} />`),
        page(html`
          <${H2}>${t('Did you see the zero?', 'أخدت بالك من الصفر؟')}</${H2}>
          <${Tr} alg="bre" l=${[5, 3, 15, 10]} />
          ${S('Row 4 has <b>P = 0</b>. Zero belongs to "&gt;= 0": y goes up to 7 and P becomes -6.', 'صف 4 فيه ' + B('<b>P = 0</b>') + '. والصفر تبع حالة ' + B('&gt;= 0') + ': الـ y بتطلع لـ 7، والـ P بتبقى ' + B('-6') + '.')}
          <${Grow} />
          <${Hand}>${t('same shape as (4,3) to (14,10): same dx, same dy', 'نفس شكل الخط من (4,3): نفس dx ونفس dy')}</${Hand}>`),
        page(html`${mq('m-acc', /^An accurate and efficient raster line-generating/)}<${Grow} /><${Hand}>${t('"accurate and efficient" = Bresenham', 'الجملة دي معناها Bresenham')}</${Hand}>`),
        page(html`${mq('m-purp', /^What is the purpose of the Bresenham/)}<${Grow} />${say('mgr', 'He draws lines on a raster display. No lighting, no 3D, no textures.', 'شغلته رسم خطوط على شاشة raster. لا إضاءة ولا 3D ولا textures.')}`),

        page(html`
          <${H2}>${t('One line, three algorithms', 'خط واحد وتلات طرق')}</${H2}>
          ${S('Sheet 3 (and the Final 2023/24): (20,41) to (30,44).', 'شيت 3 (وفاينال 2023/24): من ' + B('(20,41)') + ' لـ ' + B('(30,44)') + '.')}
          ${U('dx = 10, dy = 3, m = 0.3', 'd: +3 or -7 &nbsp; P: +6 or -14')}
          <div className="hf-cg3-tr hf-in" style=${{ gridTemplateColumns: '.6fr 1fr .8fr .8fr 1.3fr' }}>${['k', 'DDA y', 'd', 'P', 'Pixel'].map(h => html`<span key=${h} className="h">${h}</span>`)}${(() => { const l = [20, 41, 30, 44], [a, b, c] = ['dda', 'mid', 'bre'].map(q => trace(q, l)); return a.rows.map((r, k) => [k ? k - 1 : '-', num(r.v), k ? num(b.rows[k].v) : '-', k ? c.rows[k].v : '-', pt(r.p)].map((x, j) => html`<span key=${k + '-' + j} className=${r.half ? 'z' : ''}>${x}</span>`)); })()}</div>
          ${S('<b>The same pixels</b>, and P = 2d always. The tie agrees: 42.5, d = 0 and P = 0 all go up.', '<b>نفس الـ pixels</b>، والـ P ضعف d في كل صف. حتى التعادل: ' + B('42.5') + ' بتطلع لفوق، والصفر في d و P بيطلع لفوق.')}`, t('Sheet 3: all three', 'شيت 3: التلاتة')),
        page(fig('cg-3-three', 'Watch them agree', 'شوفهم وهم متفقين')),
        page(html`
          <${H2}>${t('The comparison (a final question)', 'المقارنة (سؤال فاينال)')}</${H2}>
          <${TB} cols="auto 1fr 1fr 1fr" head=${true} rows=${A ? [['', 'DDA', 'Midpoint', 'Bresenham'], ['الفكرة', 'ضيف m على y وقرّب', 'الـ M في أنهي ناحية؟', 'مين أقرب: d1 ولا d2؟'], ['البداية', B('m = dy/dx'), B('d = dy - dx/2'), B('P = 2dy - dx')], ['التحديث', B('y + m'), 'يا ' + B('d + dy') + ' يا ' + B('d + dy - dx'), 'يا ' + B('P + 2dy') + ' يا ' + B('P + 2(dy-dx)')], ['الحساب', 'فيه كسور', 'جمع (ونص لو dx فردي)', 'أرقام صحيحة'], ['التقريب', 'كل خطوة', 'مفيش', 'مفيش'], ['السرعة', 'الأبطأ', 'سريع', 'الأسرع'], ['الدقة', 'أقل، والخطأ بيتجمع ‡', 'دقيق', 'دقيق']] : [['', 'DDA', 'Midpoint', 'Bresenham'], ['Idea', 'add m to y, round', 'on which side is M?', 'which is nearer, d1 or d2?'], ['Start', 'm = dy/dx', 'd = dy - dx/2', 'P = 2dy - dx'], ['Update', 'y + m', 'd + dy or d + dy - dx', 'P + 2dy or P + 2(dy-dx)'], ['Arith.', 'floating point', 'add only (a half if dx is odd)', 'integers only'], ['Round', 'every step', 'none', 'none'], ['Speed', 'slowest', 'fast', 'fastest'], ['Accuracy', 'less, error can add up ‡', 'accurate', 'accurate']]} />
          ${S('Final 2022/23: <b>ideas, equations, accuracy</b>.', 'فاينال 2022/23: <b>الفكرة والمعادلات والدقة</b>.')}`, t('Comparison', 'المقارنة')),
        page(html`
          <${Fireside} sub=${t('Tonight: DDA and Bresenham', 'الليلة: الـ DDA والـ Bresenham')} />
          <${Chat} names=${['DDA', 'Bresenham']} lines=${A ? [[0, 'أنا بسيط: ضيف الميل وقرّب. أي حد يفهمني.'], [1, 'وبتقرّب في <b>كل خطوة</b>. ده وقت ضايع.'], [0, 'بس بنطلّع نفس الـ pixels.'], [1, 'فعلًا. بس أنا بوصل <b>أسرع</b>.'], [0, 'وورقة المقارنة بتقول إن الاتنين بيرسموا دواير ومنحنيات.'], [1, 'وبتقول كمان إني <b>أدق وأرخص</b>.']] : [[0, 'I am simple: add the slope, round. Anyone can follow me.'], [1, 'You round at <b>every step</b>. That is time consuming.'], [0, 'But we light the same pixels.'], [1, 'True. I just get there <b>faster</b>.'], [0, 'The comparison sheet says we can both draw circles and curves.'], [1, 'And that I do it with <b>more accuracy</b>, and that you are more expensive.']]} />`),
        page(html`${mq('m-diff', /^What is the difference between the DDA algorithm and/)}`),
        page(html`${mq('m-dis', /^The disadvantage of line DDA/)}<${Grow} />
          <${Box} kind="watch">${S('The sheet says DDA uses multiplication and division. Exactly: the incremental DDA has <b>one division</b>, then additions; the multiplication belongs to y = mx + B ‡.', 'الورقة بتقول إن الـ DDA فيه ضرب وقسمة. وبالظبط: فيه <b>قسمة واحدة</b> وبعدها جمع، والضرب كان في الشكل الأساسي ' + B('y = mx + B') + ' ‡.')}</${Box}>`),
        page(html`
          <${Dumb} qa=${A ? [['ينفع أحل بـ Bresenham لو السؤال طالب midpoint؟', 'لأ. الـ pixels واحدة، بس القيم في الجدول مختلفة: d مش P.'], ['ليه الـ P ضعف d؟', 'عشان ' + B('2(dy - dx/2) = 2dy - dx') + ' والزيادات مضروبة في 2 كمان. وكده النص بيختفي.'], ['لو ' + B('dx = dy') + '؟', 'الـ P مش بتتغير، وكل خطوة لفوق: خط قطري.'], ['أكتب نقطة البداية؟', 'أيوه. الـ pixel الأول بيترسم قبل الـ loop، والمجموع ' + B('dx + 1') + '.']] : [['May I use Bresenham when the question says midpoint?', 'No. The pixels are the same, but the values in the table are d, not P.'], ['Why is P always 2d?', '2(dy - dx/2) = 2dy - dx, and both increments are doubled too. That is how the half disappears.'], ['What if dx = dy?', 'P never changes and every move goes up: a diagonal line.'], ['Do I list the start point?', 'Yes. The start pixel is written before the loop. The total is dx + 1.']]} />`),

        page(html`
          <${H1}>${t('Lines that misbehave', 'خطوط مش بتسمع الكلام')}</${H1}>
          ${S('The current slides solve only <b>0 &lt;= m &lt;= 1, left to right</b>. The book and the older Lab 4 slides cover all eight directions (octants).', 'السلايدز بتحل بس <b>ميل من 0 لـ 1 من الشمال لليمين</b>. الكتاب وسلايدز لاب 4 الأقدم بيكملوا التمن اتجاهات (octants).')}
          <${TB} cols="auto 1fr" rows=${A ? [['واقف ' + B('m &gt; 1'), 'امشي على <b>y</b> بواحد: ' + B('x = x + dx/dy') + '. وفي Bresenham بدّل الأدوار: ' + B('P<sub>0</sub> = 2dx - dy') + ' وارجع ارسم ' + B('(x, y)') + '.'], ['نازل ' + B('-1 &lt;= m &lt; 0'), 'الـ x بتزيد عادي والـ y <b>بتقل</b>. الـ DDA: ضيف الميل السالب. الـ Bresenham: استخدم ' + B('|dy|') + ' و ' + B('y - 1') + '.'], ['من اليمين ' + B('x0 &gt; x1'), '<b>بدّل النقطتين</b> وحل عادي. رسمة اللاب بتسيب الاتجاه وتمشي x بـ ' + B('-1') + '.']] : [['Steep m &gt; 1', 'Step <b>y</b> by 1: x = x + dx/dy. In Bresenham swap the roles: P<sub>0</sub> = 2dx - dy, and set the pixel back as (x, y).'], ['Falling -1 &lt;= m &lt; 0', 'x + 1 as usual, y goes <b>down</b>. DDA: add the negative m. Bresenham: use |dy| and y - 1.'], ['Right to left x0 &gt; x1', '<b>Swap the end points</b>, then the normal algorithm. The lab\'s figure keeps the direction and steps x by -1.']]} />
          ${S('On a falling line a tie can differ: Round goes up, y - 1 goes down. Both are equally near ‡.', 'في الخط النازل التعادل ممكن يختلف: الـ Round بيطلع والـ ' + B('y - 1') + ' بينزل. والاتنين نفس البعد ‡.')}`, t('Other slopes', 'الميول التانية')),
        page(html`
          <${H2}>${t('Two worked examples', 'مثالين محلولين')}</${H2}>
          ${S('<b>Steep</b> (3,2) to (7,12): dx = 4, dy = 10. Add 0.4 to x. P<sub>0</sub> = 8 - 10 = -2, then +8 or -12.', '<b>واقف</b> من ' + B('(3,2)') + ' لـ ' + B('(7,12)') + ': ضيف 0.4 على x. ' + B('P<sub>0</sub> = 8 - 10 = -2') + ' وبعدين ' + B('+8') + ' أو ' + B('-12') + '.')}
          <div className="hf-cg3-tr hf-in" style=${{ gridTemplateColumns: '.6fr 1fr .8fr 1.2fr' }}>${['y', 'DDA x', 'P', 'Pixel'].map(h => html`<span key=${h} className="h">${h}</span>`)}${(() => { const a = trace('dda', [2, 3, 12, 7]), c = trace('bre', [2, 3, 12, 7]); return a.rows.map((r, k) => [r.p[0], num(r.v), k ? c.rows[k].v : '-', pt([r.p[1], r.p[0]])].map((x, j) => html`<span key=${k + '-' + j}>${x}</span>`)); })()}</div>
          ${S('<b>Falling</b> (2,9) to (11,4): dx = 9, |dy| = 5, P<sub>0</sub> = 1, then +10 or -8.', '<b>نازل</b> من ' + B('(2,9)') + ' لـ ' + B('(11,4)') + ': ' + B('|dy| = 5') + ' و ' + B('P<sub>0</sub> = 1') + ' وبعدين ' + B('+10') + ' أو ' + B('-8') + '.')}
          ${(() => { const c = trace('bre', [2, 0, 11, 5]); return U('P: ' + c.rows.slice(1).map(r => r.v).join(' '), c.rows.slice(1).map(r => pt([r.p[0], 9 - r.p[1]])).join(' ')); })()}`),
        page(fig('cg-3-slopes', 'Steep, falling, right to left', 'واقف ونازل ومن اليمين للشمال')),

        page(html`
          <${H2}>${t('Lab 4: DDA in C# (older slides)', 'لاب 4: الـ DDA بـ C# (سلايدز أقدم)')}</${H2}>
          <${Code} lines=${['if (Math.Abs(dx) > Math.Abs(dy))', '     Steps = Math.Abs(dx);', 'else Steps = Math.Abs(dy);', 'xInc = (double)dx / Steps;', 'yInc = (double)dy / Steps;', 'GL.Begin(PrimitiveType.Points);', 'GL.Vertex2(Round(X), Round(Y));', 'for (c = 0; c < Steps; c++)', '{ X += xInc;  Y += yInc;', '  GL.Vertex2(Round(X), Round(Y)); }', 'GL.End();']} />
          ${S('Names shortened to fit. Steps = the larger of |dx| and |dy|, so it works in <b>every direction</b>. The program reads the end points from the console and opens a 500 × 500 window. No past paper asks it.', 'الأسامي متقصّرة عشان الصفحة. الـ Steps هي الأكبر بين ' + B('|dx|') + ' و ' + B('|dy|') + '، فبيشتغل في <b>أي اتجاه</b>. البرنامج بيقرا النقطتين من الـ console ويفتح شباك ' + B('500 × 500') + '. ومجاش في أي امتحان.')}`, t('Lab 4', 'لاب 4')),
        page(html`
          <${H2}>${t('Find the lab\'s slips ‡', 'دوّر على غلطات اللاب ‡')}</${H2}>
          ${S('<b>(2,3) to (12,8)</b>: increments 1 and 0.5. Bresenham: P = 0, -10, 0, -10, ...', '<b>من ' + B('(2,3)') + ' لـ ' + B('(12,8)') + '</b>: الزيادة 1 ونص. والـ Bresenham: ' + B('P = 0, -10, 0, -10') + '...')}
          ${U(trace('bre', [2, 3, 12, 8]).rows.map(r => pt(r.p)).join(' '))}
          <${UL} items=${A ? ['الميل مكتوب 0.8333، والصح ' + B('5/10 = <b>0.5</b>') + '.', 'الـ loop مكتوبة <code>Counter &lt;= Steps</code> فبتلف مرة زيادة. الصح <code>&lt;</code>.', 'جدول ' + B('(1,1)') + ' لـ ' + B('(8,7)') + ' بيبدأ من 2 بدل 1.857 وبيقف عند ' + B('x = 7') + '.'] : ['The slope is printed 0.8333, but 5/10 = <b>0.5</b>.', 'The loop <code>Counter &lt;= Steps</code> runs once too often; use <code>&lt;</code>.', 'The table of (1,1) to (8,7) starts from 2 instead of 1.857 and stops at x = 7.']} />
          ${S('Correct y: 1, 1.857, 2.714, 3.571, 4.429, 5.286, 6.143, 7, so:', 'الصح: ' + B('1, 1.857, 2.714, 3.571, 4.429, 5.286, 6.143, 7') + ' يعني:')}
          ${U(trace('dda', [1, 1, 8, 7]).rows.map(r => pt(r.p)).join(' '))}
          <${Box} kind="watch">${S('C#\'s <code>Math.Round</code> sends 4.5 to 4 (the nearest <b>even</b>). On paper use the course rule: 5 ‡.', 'الـ <code>Math.Round</code> في C# بتخلي 4.5 تبقى 4 (أقرب <b>زوجي</b>). على الورق امشي على قاعدة المادة: 5 ‡.')}</${Box}>`),

        page(html`
          <${H1}>${t('How to solve any trace', 'إزاي تحل أي trace')}</${H1}>
          <${UL} items=${A ? ['(1) احسب dx و dy.', '(2) قيمة البداية: m أو d أو P.', '(3) الزيادتين وشرط كل واحدة.', '(4) الجدول.', '(5) لستة الـ pixels.', '(6) الرسمة على شبكة.'] : ['(1) dx and dy.', '(2) The start value: m, d or P.', '(3) The two increments with their conditions.', '(4) The table.', '(5) The list of pixels.', '(6) The drawing on a grid.']} />
          <${H2}>${t('Then four checks', 'وبعدين أربع مراجعات')}</${H2}>
          <${TB} cols="auto 1fr" rows=${A ? [['1', 'آخر pixel هو نقطة النهاية'], ['2', 'عدد الـ pixels ' + B('dx + 1')], ['3', 'عدد مرات الطلوع dy'], ['4', 'الـ d بين ' + B('dy - dx') + ' و dy، والـ P بين ' + B('2(dy - dx)') + ' و ' + B('2dy') + ' ‡']] : [['1', 'the last pixel is the end point'], ['2', 'the number of pixels is dx + 1'], ['3', 'the number of upward moves is dy'], ['4', 'd stays between dy - dx and dy, P between 2(dy - dx) and 2dy ‡']]} />`, t('How to solve a trace', 'إزاي تحل الـ trace')),
        page(html`
          <${Box} kind="pencil">${S('Right or a classic mistake? (R = right, X = mistake)', 'صح ولا غلطة مشهورة؟ (R يعني صح، و X يعني غلطة)')}</${Box}>
          <${Sort} id="s-mist" bins=${[['R', t('right', 'صح')], ['X', t('mistake', 'غلطة')]]} items=${A ? [['نكتب نقطة البداية في لستة الـ pixels', 0], ['نقرّب y ونكمّل من المتقرّبة', 1], ['نختار E لما ' + B('d = 0'), 1], ['نسيب ' + B('d = 3.5') + ' بالنص', 0], ['نبدأ الـ midpoint بـ ' + B('2dy - dx'), 1], ['نضيف ' + B('dy - dx') + ' على d سالبة', 1], ['عند ' + B('P = 0') + ' الـ y بتزيد 1', 0]] : [['List the start pixel', 0], ['Round y and continue from the rounded value', 1], ['Take E when d = 0', 1], ['Keep d = 3.5 with its half', 0], ['Start midpoint with 2dy - dx', 1], ['Add dy - dx to a negative d', 1], ['At P = 0, y goes up by 1', 0]]} />`),
        page(html`${pq('p-tie', /^Trace the line from \(0,0\) to \(8,5\)/)}<${Grow} />${say('dev', 'dx = 8, dy = 5. I need four rows of the table.', 'عندي ' + B('dx = 8, dy = 5') + '. محتاج أربع صفوف من الجدول.')}`),
        page(html`
          <${H2}>${t('Exam corner: what they asked', 'ركن الامتحان: سألوا في إيه')}</${H2}>
          <${TB} cols="1.05fr .95fr 1.3fr" head=${true} rows=${[[t('Paper', 'الورقة'), 'Pseudo code', 'Trace'], ['Final 25/26', 'DDA', 'Bresenham (5,3) (15,10)'], ['Summer 23/24', 'Midpoint', 'Midpoint (4,8) (10,12)'], ['Final 23/24', 'Bresenham', 'Bresenham (20,41) (30,44)'], ['Final 22/23', 'Midpoint', 'DDA (4,3) (14,10)'], ['Midterms 23/24, A', 'DDA', 'Midpoint (36,42) (47,51)'], ['Midterms 23/24, B', 'Midpoint', 'DDA (0,0) (12,3)'], ['Mid 22/23 C309', 'Midpoint', 'DDA (12,3) (0,0)'], ['Mid 22/23 IT403', 'Midpoint', 'DDA (0,0) (12,3)']]} />`, t('Exam corner', 'ركن الامتحان')),
        page(html`
          <${Bullets} items=${A ? ['الـ scan conversion: وصف الصورة يبقى pixels في الـ frame buffer.', 'زوّد x واختار الأقرب رأسيًا (مثلثات متشابهة).', 'الـ DDA: ' + B('y = y + m') + ' والرسم ' + B('(x, Round(y))') + '، والنص لفوق.', 'الـ midpoint: ' + B('d = dy - dx/2') + '. سالبة E وضيف dy، وغير كده NE وضيف ' + B('dy - dx') + '.', 'الـ Bresenham: ' + B('P = 2dy - dx') + '. سالبة ' + B('+2dy') + '، وغير كده ' + B('y + 1') + ' و ' + B('+2(dy - dx)') + '.', 'الصفر بيطلع لفوق، والـ P ضعف d، والـ pixels واحدة.', 'لو ' + B('d1 &lt; d2') + ' تبقى P سالبة.', 'الـ pixel الأول قبل الـ loop، والمجموع ' + B('dx + 1') + '.', 'عيب الـ DDA: بطيء (time consuming).'] : ['Scan conversion: a picture definition becomes pixels in the frame buffer.', 'Step x, take the closest pixel by vertical distance (similar triangles).', 'DDA: y = y + m, pixel (x, Round(y)), a half goes up.', 'Midpoint: d = dy - dx/2. d &lt; 0: E, + dy. Otherwise NE, + dy - dx.', 'Bresenham: P = 2dy - dx. P &lt; 0: + 2dy. Otherwise y + 1, + 2(dy - dx).', 'Zero goes up, P = 2d, the pixels are the same.', 'd1 &lt; d2 means P is negative.', 'Start pixel before the loop, dx + 1 pixels in total.', 'Disadvantage of DDA: time consuming.']} />`, t('Bullet points', 'الخلاصة')),
        page(html`
          <div className="hf-end">
            <${H1}>${t('End point reached', 'وصلت نقطة النهاية')}</${H1}>
            <${P}>${t('Now trace one more line on paper, without this book.', 'دلوقتي حل خط كمان على ورقة من غير الكتاب.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [3], t: Date.now() } }}>${t('Take the Lecture 3 quiz', 'حل كويز المحاضرة 3')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 3, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 3, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
