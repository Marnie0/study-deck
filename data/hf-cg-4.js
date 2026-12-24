// Head First chapter for Computer Graphics Lecture 4 (built on hf.js), English + Egyptian Arabic, same pages in both.
// The two slow circles, the midpoint circle from the decision variable to full traces, eight-way symmetry, scan line and flood filling, edge coherence, and the book's storage formats, attribute byte and functions.
(function () {
  const H = window.HF; H.chapters.cg = H.chapters.cg || {};
  const { html, T } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-cg4')) {
    const s = document.createElement('style'); s.id = 'hf-css-cg4';
    s.textContent = `
.hfb .hf-cg4-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:7px; overflow:hidden; }
.hfb .hf-cg4-tb > span{ padding:4px 7px; font:500 13.5px/1.3 var(--body); border-top:1px solid var(--hf-grey2); color:var(--ink); overflow-wrap:break-word; }
.hfb .hf-cg4-tb > span.h{ font-weight:800; background:var(--hf-line); color:var(--paper); border-top:0; } .hfb .hf-cg4-tb > span.k{ font-weight:700; background:var(--hf-grey); }
.hf-ar .hf-cg4-tb:not([dir="ltr"]) > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-cg4-tb.num > span{ text-align:center; padding:3px 4px; font:600 13px/1.35 var(--mono); } .hfb .hf-cg4-tb.num.slim > span{ padding:3px 0; } .hfb .hf-cg4-tb.num > span.h{ font:800 13px/1.35 var(--body); }
.hfb .hf-cg4-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-cg4-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); min-width:0; } .hfb .hf-cg4-two > div:first-child{ border-color:var(--hf-k); }
.hfb .hf-cg4-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:3px; color:var(--ink); } .hfb .hf-cg4-two p{ margin:0; font-size:13.5px; line-height:1.32; color:var(--ink); } .hf-ar .hf-cg4-two p{ line-height:1.52; }
.hfb .hf-cg4-u{ margin:0; direction:ltr; text-align:left; font:700 13.5px/1.5 var(--mono); color:var(--ink); padding:6px 10px; background:var(--hf-grey); border-left:3px solid var(--hf-k); } .hfb .hf-cg4-u b{ color:var(--hf-k); }
.hfb .hf-cg4-cap{ margin:0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:36px; } .hf-ar .hf-cg4-cap{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; direction:rtl; text-align:right; }
.hfb .hf-cg4-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:7px; background:var(--paper); }
.hfb .hf-cg4-ask{ margin:0; text-align:center; direction:ltr; font:700 15px/1.35 var(--mono); color:var(--ink); padding:6px 4px; background:var(--hf-grey); border-radius:6px; }
.hfb .hf-cg4-ch{ display:grid; gap:5px; direction:ltr; } .hfb .hf-cg4-ch button{ min-width:0; font:700 13.5px/1.15 var(--body); min-height:34px; padding:3px 2px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-cg4-ch button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); } .hfb .hf-cg4-ch button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); } .hfb .hf-cg4-ch button.on{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-cg4-gr{ display:block; margin:0 auto; } .hfb .hf-cg4-gr text{ font:600 13px var(--mono); fill:var(--ink); }
`;
    document.head.appendChild(s);
  }

  /* the arithmetic of this chapter: every table on the pages comes from here, by the slides' rules */
  const num = v => String(+v.toFixed(2)), pt = p => `(${p[0]},${p[1]})`, sg = v => v < 0 ? `- ${num(-v)}` : `+ ${num(v)}`, round = v => Math.floor(.5 + v + 1e-9) + 0;
  function circ(r) { const o = [{ p: [0, r] }]; let x = 0, y = r, d = 1.25 - r; while (x < y) { const v = d, xp = x, yp = y, se = d > 0, inc = se ? 2 * x - 2 * y + 5 : 2 * x + 3; d += inc; if (se) y--; x++; o.push({ p: [x, y], v, xp, yp, se, inc, nv: d }); } return o; }
  const eight = ([x, y]) => [[x, y], [y, x], [y, 0 - x], [x, 0 - y], [0 - x, 0 - y], [0 - y, 0 - x], [0 - y, x], [0 - x, y]];
  const uniq = a => { const s = new Set(); return a.filter(p => !s.has(pt(p)) && s.add(pt(p))); };
  const POLY = [['A', 2, 3], ['B', 7, 1], ['C', 13, 5], ['D', 13, 11], ['E', 7, 7], ['F', 2, 9]];
  // an edge counts at its lower end, not at its upper end
  const cross = y => { const o = []; POLY.forEach((a, i) => { const b = POLY[(i + 1) % 6], [l, h] = a[2] < b[2] ? [a, b] : [b, a]; if (y >= l[2] && y < h[2]) o.push(l[1] + (y - l[2]) * (h[1] - l[1]) / (h[2] - l[2])); }); return o.sort((a, b) => a - b); };
  const spans = y => { const xs = cross(y), o = []; for (let i = 0; i + 1 < xs.length; i += 2) { const s = []; for (let x = Math.ceil(xs[i]); x < xs[i + 1]; x++) s.push(x); if (s.length) o.push(s); } return o; };
  const rowsOf = r => circ(r).map((q, i) => i ? [q.p[0], num(q.v), q.se ? 'SE' : 'E', (q.se ? `2(${q.xp})-2(${q.yp})+5` : `2(${q.xp})+3`) + ` = ${num(q.inc)}`, pt(q.p)] : ['0', '-', 'start', '-', pt(q.p)]);

  // a small pixel drawing: cells are [x, y, strong]
  function Px({ box, px, w = 300, h = 170, ring, poly, line, label }) {
    const [x0, y0, x1, y1] = box, nx = x1 - x0 + 1, ny = y1 - y0 + 1, c = Math.min((w - 34) / nx, (h - 20) / ny), L = 30, W = L + nx * c + 4, Ht = ny * c + 20, X = x => L + (x - x0 + .5) * c, Y = y => 2 + (y1 - y + .5) * c, sx = Math.ceil(22 / c), sy = Math.ceil(15 / c), md = (v, s) => ((v % s) + s) % s === 0;
    return html`<svg className="hf-cg4-gr hf-in" width=${Math.round(W)} height=${Math.round(Ht)} viewBox=${`0 0 ${W.toFixed(1)} ${Ht.toFixed(1)}`} role="img" aria-label=${label}>
      ${Array.from({ length: nx * ny }, (_, i) => { const x = x0 + i % nx, y = y0 + Math.floor(i / nx), p = px.find(q => q[0] === x && q[1] === y); return html`<rect key=${i} x=${X(x) - c / 2} y=${Y(y) - c / 2} width=${c} height=${c} stroke="var(--hf-grey2)" strokeWidth="1" fill=${p ? (p[2] ? 'var(--hf-red)' : 'var(--hf-k)') : 'var(--paper)'} />`; })}
      ${ring && html`<circle cx=${X(0)} cy=${Y(0)} r=${ring * c} fill="none" stroke="var(--ink)" strokeWidth="1.6" />`}
      ${poly && html`<path d=${`M${POLY.map(p => X(p[1]) + ' ' + Y(p[2])).join('L')}Z`} fill="none" stroke="var(--ink)" strokeWidth="2" />`}${poly && POLY.map(([n, x, y]) => html`<text key=${n} x=${X(x) + (x < 5 ? -11 : x > 10 ? 11 : 0)} y=${Y(y) + (n === 'B' ? -8 : n === 'E' ? 18 : 5)} textAnchor="middle">${n}</text>`)}
      ${line && html`<path d=${`M${X(x0)} ${Y(line)}H${X(x1)}`} stroke="var(--hf-red)" strokeWidth="2" strokeDasharray="5 4" />`}
      ${Array.from({ length: nx }, (_, i) => md(x0 + i, sx) && html`<text key=${'x' + i} x=${X(x0 + i)} y=${Ht - 5} textAnchor="middle">${x0 + i}</text>`)}${Array.from({ length: ny }, (_, i) => md(y0 + i, sy) && html`<text key=${'y' + i} x=${L - 5} y=${Y(y0 + i) + 4} textAnchor="end">${y0 + i}</text>`)}</svg>`;
  }
  const Chips = ({ items, on, pick, cols }) => html`<div className="hf-cg4-ch" style=${{ gridTemplateColumns: `repeat(${cols || items.length}, minmax(0,1fr))` }}>${items.map((x, j) => html`<button key=${j} className=${on === j ? 'on' : ''} aria-pressed=${String(on === j)} onClick=${() => pick(j)}>${x}</button>`)}</div>`;
  const Num = ({ cols, rows, slim }) => html`<div className=${'hf-cg4-tb num hf-in' + (slim ? ' slim' : '')} dir="ltr" style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${i === 0 ? 'h' : j === 0 ? 'k' : ''}>${c}</span>`))}</div>`;

  // be the algorithm: read the sign of d and choose E or SE until x reaches y
  const DR = [5, 7, 9, 11];
  function Drill() {
    const ar = useAr(), [st, setSt] = H.K.useSlot('drill', { g: 0, n: 0, bad: 0 }), r = DR[st.g], rows = circ(r), done = st.n >= rows.length - 1, q = rows[Math.min(st.n + 1, rows.length - 1)], cur = rows[Math.min(st.n, rows.length - 1)];
    const go = se => { if (!done) setSt(se === q.se ? { g: st.g, n: st.n + 1, bad: 0 } : Object.assign({}, st, { bad: 1 })); };
    const msg = done ? (ar ? `خلصت: ${L2(`${cur.p[0]} &lt; ${cur.p[1]}`)} مش متحقق، فنقف. عندك ${rows.length} pixels في التُمن.` : `Done: ${cur.p[0]} &lt; ${cur.p[1]} is false, so stop. ${rows.length} pixels in the octant.`)
      : st.bad ? (ar ? `لأ. ${L2('d = ' + num(q.v))} ${q.se ? 'موجبة، يعني M بره الدايرة' : 'سالبة، يعني M جوه الدايرة'}. جرّب التانية.` : `No. d = ${num(q.v)} is ${q.se ? 'positive: M is outside' : 'negative: M is inside'}. Try the other one.`)
        : st.n ? (ar ? `صح! الجديدة: ${L2(`d = ${num(cur.v)} ${sg(cur.inc)} = ${num(cur.nv)}`)}` : `Right. New d = ${num(cur.v)} ${sg(cur.inc)} = ${num(cur.nv)}.`) : (ar ? `البداية ${L2(`d = 5/4 - ${r}`)}. تروح فين؟` : `Start: d = 5/4 - ${r}. Where to?`);
    return html`<div className="hf-cg4-game hf-in"><${Chips} items=${DR.map(x => 'r = ' + x)} on=${st.g} pick=${g => setSt({ g, n: 0, bad: 0 })} />
      <p className="hf-cg4-ask">${pt(cur.p)}   d = ${num(done ? cur.nv : q.v)}</p>
      <div className="hf-cg4-ch" style=${{ gridTemplateColumns: '1fr 1fr' }}><button onClick=${() => go(false)} disabled=${done}>E</button><button onClick=${() => go(true)} disabled=${done}>SE</button></div>
      <p className="hf-cg4-cap">${T(msg)}</p>
      <p className="hf-cg4-ask" style=${{ fontSize: '13.5px', textAlign: 'left', padding: '6px 8px' }}>${rows.slice(0, st.n + 1).map((z, i) => (i ? (z.se ? 'SE ' : 'E ') : '') + pt(z.p)).join('  ')}</p>
      ${st.n > 0 && html`<div className="hf-row"><button className="hf-btn" onClick=${() => setSt({ g: st.g, n: 0, bad: 0 })}>${ar ? 'من الأول' : 'Start again'}</button></div>`}</div>`;
  }
  // be the scan line: colour the right pixels of one row of the slide's polygon
  const BY = [3, 7, 8, 9];
  function BeScan() {
    const ar = useAr(), [k, setK] = H.K.useSlot('bs:k', 0), [pk, setPk] = H.K.useSlot('bs', {}), [ok, setOk] = H.K.useSlot('bs:c', {}), y = BY[k], mine = pk[k] || [], good = spans(y).flat(), miss = good.filter(x => !mine.includes(x)).length, more = mine.filter(x => !good.includes(x)).length, chk = !!ok[k];
    return html`<div className="hf-cg4-game hf-in"><${Chips} items=${BY.map(v => 'y = ' + v)} on=${k} pick=${setK} />
      <p className="hf-cg4-ask">${cross(y).map(num).join(', ')}</p>
      <div className="hf-cg4-ch" style=${{ gridTemplateColumns: 'repeat(13, minmax(0,1fr))', gap: '2px' }}>${Array.from({ length: 13 }, (_, i) => i + 1).map(x => html`<button key=${x} className=${chk ? (good.includes(x) ? (mine.includes(x) ? 'on ok' : 'no') : mine.includes(x) ? 'on no' : '') : mine.includes(x) ? 'on' : ''} aria-pressed=${String(mine.includes(x))} aria-label=${'x = ' + x} onClick=${() => { setPk(Object.assign({}, pk, { [k]: mine.includes(x) ? mine.filter(v => v !== x) : mine.concat(x) })); setOk(Object.assign({}, ok, { [k]: false })); }}>${x}</button>`)}</div>
      <p className="hf-cg4-cap">${!chk ? (ar ? 'فوق التقاطعات مترتبة. دوس على كل x المفروض تتلون.' : 'The sorted crossings are above. Tap every x that must be filled.') : !miss && !more ? (ar ? 'صح! ' : 'Right! ') + (y === 7 ? (ar ? 'التقاطع 7 اتحسب مرتين، فمفيش فراغ.' : 'The 7 counts twice, so there is no hole.') : (ar ? 'الحرف اليمين بيفضل فاضي.' : 'The right edge stays empty.')) : (ar ? `ناقص ${miss}، وزيادة ${more}.` : `Missing: ${miss}. Too many: ${more}.`)}</p>
      <div className="hf-row"><button className="hf-btn solid" onClick=${() => setOk(Object.assign({}, ok, { [k]: true }))}>${ar ? 'صحّح' : 'Check'}</button><button className="hf-btn" onClick=${() => { setPk(Object.assign({}, pk, { [k]: good.slice() })); setOk(Object.assign({}, ok, { [k]: true })); }}>${ar ? 'ورّيني' : 'Show me'}</button></div></div>`;
  }
  const L2 = s => `<bdi dir="ltr">${s}</bdi>`;

  H.chapters.cg[4] = {
    title: 'Circles and Region Filling', kicker: 'Chapter 4', run: 'circles and region filling',
    ar: { title: 'الدواير وملء المناطق', kicker: 'الفصل 4', run: 'الدواير وملء المناطق' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Grow, Gap, UL, Go, Code } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(t(en, ar));
      const lec = kit.course.lectures.find(l => l.n === 4), arQ = ((window.AR && window.AR.cg && window.AR.cg.lectures && window.AR.cg.lectures[4]) || {}).quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' questions (with src) and our practice questions (without), found by a piece of their text
      const ask = (id, re, src) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const mq = (id, re) => html`<${Box} kind="exam">${ask(id, re, true)}</${Box}>`, pq = (id, re) => html`<${Box} kind="exam" title=${t('Practice questions', 'أسئلة تدريب')}>${ask(id, re, false)}</${Box}>`;
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<p className="hf-p small hf-in">${X(en, ar)}</p>`;
      const TB = ({ cols, rows, head, ltr }) => html`<div className="hf-cg4-tb hf-in" dir=${ltr ? 'ltr' : null} style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-cg4-two hf-in">${[a, b].map((x, i) => html`<div key=${i}><b className="t">${T(x[0])}</b><p>${T(x[1])}</p></div>`)}</div>`;
      const U = (...s) => html`<p className="hf-cg4-u hf-in">${T(s.join('<br>'))}</p>`;
      const fig = (name, en, ar) => html`<${Fig} name=${name} head=${t(en, ar)} />`;
      const trace = r => html`<${Num} cols="20px 47px 54px 142px 1fr" rows=${[['x', 'd', 'Choice', 'Add to d', 'Pixel'], ...rowsOf(r)]} />`;
      const oct = r => { const e = circ(r).map(q => q.p), l = e[e.length - 1]; return html`<${Px} box=${[0, Math.max(0, l[1] - 1), l[0] + 1, r]} px=${e} h=${r > 8 ? 86 : 120} w=${280} label=${'Octant pixels for radius ' + r} />`; };
      const r6 = Array.from({ length: 13 }, (_, i) => { const x = i - 6, y = Math.sqrt(36 - x * x); return [x, num(y), pt([x, round(y)]), pt([x, round(-y)])]; });
      const a6 = Array.from({ length: 12 }, (_, i) => { const a = i * 30, c = 6 * Math.cos(a * Math.PI / 180), s = 6 * Math.sin(a * Math.PI / 180); return [a + '°', num(c + 0), num(s + 0), pt([round(c), round(s)])]; });
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('Take squared paper. Draw a circle by filling whole squares only. Now do it with a rule a machine can follow, and without a square root.', 'هات ورقة مربعات. ارسم دايرة بتلوين مربعات كاملة بس. ودلوقتي اعملها بقاعدة الجهاز يقدر يمشي عليها، ومن غير جذر.')}</${Box}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Trace with a pen.</b> The tables here are computed, so compare your rows.', '<b>تتبع بالقلم.</b> الجداول هنا محسوبة، فقارن صفوفك بيها.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are the usual mistakes.', '<b>خلّي بالك!</b> دي الغلطات المتكررة.')}</span></div>
            <div className="row"><span className="mk">‡</span><span>${X('is not on the slides, or corrects them.', 'معناها إن الكلام مش في السلايدز، أو تصحيح ليها.')}</span></div>
          </div>
          <${Box} kind="relax">${S('No past paper we have asks this lecture. Sheet 3 and the MCQ sheet do, and the idea is the midpoint line again.', 'مفيش امتحان قديم عندنا سأل في المحاضرة دي. اللي سأل فيها شيت 3 وشيت الـ MCQ، والفكرة هي الـ midpoint line تاني.')}</${Box}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">4</span><span className="t">${A ? html`الفصل الرابع<br/>الدواير والملء` : html`Chapter four<br/>Circles and filling`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Going Round in Squares', 'بنلف في مربعات')}</${H1}></div>
          <${Talk} who="dev">${X('A circle has no slope to add. Do I start from zero?', 'الدايرة مالهاش ميل ثابت نضيفه. هبدأ من الصفر؟')}</${Talk}>
          <${Talk} who="cpu" flip=${true}>${X('No. Give me a number whose <b>sign</b> tells me where to go, and add to it. As with the line.', 'لأ. اديني رقم <b>إشارته</b> تقولي أروح فين، وزوّد عليه. زي الخط بالظبط.')}</${Talk}>
          <${P}>${X('First two slow circles, then the good one. Then we pour colour into shapes.', 'الأول دايرتين بطيئين، وبعدين الكويسة. وفي الآخر نصب اللون جوه الأشكال.')}</${P}>`),

        page(html`
          <${H1}>${t('Version 1: "really bad"', 'نسخة 1: وحشة جدًا')}</${H1}>
          ${S('That is what the slides call it. Take the circle equation and solve it for y:', 'السلايدز مسمياها <b>really bad</b>. خد معادلة الدايرة وهات منها y:')}
          ${U('x<sup>2</sup> + y<sup>2</sup> = R<sup>2</sup>', 'y = sqrt(R·R - x·x)')}
          <${Code} lines=${['For x = -R to R', '  y = sqrt(R*R - x*x)', '  Pixel(round(x), round(y))', '  Pixel(round(x), round(-y))']} />
          <${UL} items=${A ? ['كل x بتدينا نقطتين: واحدة في النص اللي فوق وواحدة في النص اللي تحت.', 'كل نقطة محتاجة ضرب و <b>جذر تربيعي</b>، يعني حسابات floating-point.'] : ['Each x lights two pixels: one in the upper half and one in the lower half.', 'Every pixel needs a multiplication and a <b>square root</b>: floating-point work.']} />
          <${Grow} />
          <${Hand}>${t('and it is not even a closed circle...', 'وكمان الدايرة مش مقفولة...')}</${Hand}>`, t('Circle version 1', 'الدايرة نسخة 1')),

        page(html`
          <${H2}>${t('Slide Example 2a: centre (0,0), R = 6', 'مثال السلايد: نصف القطر 6')}</${H2}>
          <${Num} cols=".5fr .8fr 1.1fr 1.2fr" rows=${[['x', 'y', 'Pixel 1', 'Pixel 2'], ...r6]} />
          ${S('(The slide fills only some rows.) <b>Gaps:</b> x = 5 has y = 3 and x = 6 has y = 0. Rows 1 and 2 are empty on the right side.', '(السلايد سايب صفوف فاضية.) <b>الفراغ:</b> عند الـ x بـ 5 الـ y بـ 3، وعند 6 الـ y بصفر. يعني الصف 1 و 2 فاضيين على اليمين.')}`),

        page(html`
          ${mq('m-v1', /^Circle version 1, radius 6/)}
          <${Grow} />
          <${Talk} who="lens">${X('Near the ends the circle is almost vertical. One step of x, a big jump of y.', 'عند الطرفين الدايرة واقفة تقريبًا. خطوة واحدة في x، ونطة كبيرة في y.')}</${Talk}>`),

        page(html`
          <${H1}>${t('Version 2: "slightly less bad"', 'نسخة 2: أهون شوية')}</${H1}>
          ${S('Walk around with an angle instead of x. The slides call it <b>slightly less bad</b>.', 'بدل ما نمشي بـ x نلف بالزاوية. السلايدز مسمياها <b>slightly less bad</b>.')}
          <${Code} lines=${['For angle = 0 to 360', '  Pixel(round(R*cos(angle)),', '        round(R*sin(angle)))']} />
          <${UL} items=${A ? ['لسه حسابات floating-point كتير: sin و cos وضرب وتقريب <b>لكل زاوية</b>.', 'الفراغات على حسب خطوة الزاوية: لو 30 درجة هينوّر 12 pixel بس.'] : ['Lots of floating-point calculations: sine, cosine, multiplication and rounding <b>for every angle</b>.', 'The gaps depend on the angle step: with 30° only 12 pixels are lit.']} />
          <${Box} kind="watch">${S('The figure on this slide, a quarter circle from (0,17) to (17,0), has one pixel for each x. So it shows <b>version 1</b>: close together near the top, spread apart near the right. ‡', 'رسمة السلايد دي ربع دايرة من <bdi dir="ltr">(0,17)</bdi> لـ <bdi dir="ltr">(17,0)</bdi>، وفيها pixel واحد لكل x. يعني دي صورة <b>نسخة 1</b>: متقاربة فوق ومتباعدة على اليمين. ‡')}</${Box}>`, t('Circle version 2', 'الدايرة نسخة 2')),

        page(html`
          <${H2}>${t('Slide Example 2b: R = 6, every 30°', 'مثال السلايد: كل 30 درجة')}</${H2}>
          <${Num} cols=".7fr 1fr 1fr 1.1fr" rows=${[['angle', '6 cos', '6 sin', 'Pixel'], ...a6]} />
          ${S('For 30° the slide writes 5.19: it cuts the number. Rounded it is 5.2. The pixel is (5,3) both ways.', 'عند 30 درجة السلايد كاتب 5.19 لأنه قص الرقم، وبالتقريب 5.2. والـ pixel واحد في الحالتين: <bdi dir="ltr">(5,3)</bdi>.')}`),

        page(html`
          ${mq('m-v2', /^Circle version 2, radius 6/)}
          <${Grow} />
          <${Box} kind="watch">${S('The book sums it up: the problem with the direct use of the circle equation, as in versions 1 and 2, is that <b>massive computation is needed</b>.', 'خلاصة الكتاب: مشكلة استخدام معادلة الدايرة مباشرة، زي نسخة 1 و 2، إنها محتاجة <b>حسابات كتير جدًا</b>:<span class="ltr">"massive computation is needed"</span>')}</${Box}>`),
        page(fig('cg-4-old', 'Change the radius. Where are the gaps?', 'غيّر نصف القطر. الفراغات فين؟')),

        page(html`
          <${H1}>${t('We need a decision variable', 'محتاجين متغير قرار')}</${H1}>
          <${Def}>${X('A <b>decision variable</b>: something that is <b>negative if we should move E and positive if we should move SE</b> (or vice versa).', 'الـ <b>decision variable</b>: رقم يطلع <b>سالب لو المفروض نروح E، وموجب لو المفروض نروح SE</b> (أو العكس).')}</${Def}>
          ${S('We follow the line strategy: the implicit equation.', 'نفس طريقة الخط: المعادلة الـ implicit.')}
          ${U('F(x, y) = x<sup>2</sup> + y<sup>2</sup> - R<sup>2</sup>')}
          <${TB} cols="auto 1fr" rows=${A ? [['بصفر', 'النقطة <b>على</b> الدايرة'], ['سالبة', 'النقطة <b>جوه</b>'], ['موجبة', 'النقطة <b>بره</b>']] : [['F = 0', '<b>on</b> the circle'], ['F &lt; 0', '<b>inside</b>'], ['F &gt; 0', '<b>outside</b>']]} />
          <${Grow} />
          <${Hand}>${t('at the centre F = -R²: as negative as it gets', 'في المركز F أصغر ما يمكن')}</${Hand}>`, t('The decision variable', 'متغير القرار')),

        page(html`
          <${H2}>${t('Two candidates and a midpoint', 'اختيارين ونقطة في النص')}</${H2}>
          ${S('We stand on P at the top of the circle. The curve goes right and down.', 'إحنا واقفين على P فوق الدايرة، والمنحنى رايح يمين ونازل.')}
          ${U('P  = (xp, yp)', 'E  = (xp + 1, yp)', 'SE = (xp + 1, yp - 1)', 'M  = (xp + 1, yp - 1/2)', '<b>d  = F(M)</b>', '   = (xp+1)<sup>2</sup> + (yp-1/2)<sup>2</sup> - R<sup>2</sup>')}
          <${TB} cols="auto 1fr" rows=${A ? [['الـ d سالبة', 'الـ M <b>جوه</b>، يعني الدايرة معدية فوقها، والمسافة الرأسية لـ E أقل: اختار <b>E</b>'], ['الـ d موجبة', 'الـ M <b>بره</b>، والعكس صحيح: اختار <b>SE</b>']] : [['d &lt; 0', 'M is <b>inside</b>: the circle passes above M and the vertical distance to E is smaller. Choose <b>E</b>'], ['d &gt; 0', 'M is <b>outside</b>, the opposite is true. Choose <b>SE</b>']]} />
          ${S('For d = 0 the pseudo code takes E (its test is d &lt;= 0).', 'لو d بصفر الـ pseudo code بياخد E، لأن الشرط <code>d &lt;= 0</code>.')}`),
        page(fig('cg-4-decide', 'Is M inside or outside?', 'الـ M جوه ولا بره؟')),
        page(html`
          ${mq('m-f', /^To apply the midpoint method, we define/)}
          <${Grow} />
          <${Hand}>${t('both squared, both plus, minus r²', 'الاتنين تربيع وموجبين، ناقص مربع نصف القطر')}</${Hand}>`),

        page(html`
          <${H1}>${t('What do we add to d?', 'نزوّد إيه على d؟')}</${H1}>
          ${S('<b>E chosen.</b> The next midpoint is one step to the right; only the x part changes:', '<b>لو اخترنا E:</b> النقطة M الجاية خطوة يمين، وجزء x بس هو اللي بيتغير:')}
          ${U('(x + 2)<sup>2</sup> - (x + 1)<sup>2</sup> = <b>2x + 3</b>')}
          ${S('<b>SE chosen.</b> One right and one down. The same x part, plus a y part:', '<b>لو اخترنا SE:</b> خطوة يمين وخطوة تحت. نفس جزء x، ومعاه جزء y:')}
          ${U('(y - 3/2)<sup>2</sup> - (y - 1/2)<sup>2</sup> = -2y + 2', '2x + 3 - 2y + 2 = <b>2x - 2y + 5</b>')}
          <${Box} kind="watch">${S('x and y in both formulas are the <b>OLD</b> values (xp, yp), before the move.', 'الـ x والـ y في المعادلتين هما القيم <b>القديمة</b>، قبل الحركة.')}</${Box}>
          ${S('Unlike the line, the increments are <b>not constant</b>. Compute them again in every row.', 'على عكس الخط، الزيادة هنا <b>مش رقم ثابت</b>. احسبها من جديد في كل صف.')}`, t('Updating d', 'تحديث d')),

        page(html`
          <${H2}>${t('Where does 5/4 come from?', 'الخمسة على أربعة دي جت منين؟')}</${H2}>
          ${S('We start at (0, r). The first midpoint is (1, r - ½). Put it into F:', 'بنبدأ من <bdi dir="ltr">(0, r)</bdi>، وأول M هي <bdi dir="ltr">(1, r - ½)</bdi>. عوّض بيها في F:')}
          ${U('d = 1 + (r - 1/2)<sup>2</sup> - r<sup>2</sup>', '  = 1 + r<sup>2</sup> - r + 1/4 - r<sup>2</sup>', '  = <b>5/4 - r</b>')}
          <${Dumb} qa=${A ? [['ليه بنكتبها 1.25 ومش بنقرّبها؟', 'عشان الإشارة هي اللي بتقرر، والكسر بيخلي الجدول زي السلايدز. ومع نصف قطر صحيح d دايمًا آخرها .25 أو .75، فعمرها ما تبقى صفر. ‡'], ['يعني علامة اليساوي في الشرط ملهاش لازمة؟', 'مش بتغير الناتج مع نصف قطر صحيح، بس اكتبها زي ما هي. ‡']] : [['Why keep 1.25 and not round it?', 'The sign decides, and the fraction keeps your table equal to the slides\'. With an integer r, d always ends in .25 or .75, so it is never exactly 0. ‡'], ['So the "=" in d &lt;= 0 is useless?', 'It never changes the result for an integer r. Write it anyway. ‡']]} />`, t('The first d', 'أول قيمة لـ d')),
        page(html`
          ${pq('p-add', /^In the midpoint circle algorithm the current pixel is \(2,9\)/)}
          <${Grow} />
          <${Hand}>${t('sign first, then the formula, then OLD x and y', 'الإشارة الأول، وبعدين المعادلة، وبالقيم القديمة')}</${Hand}>`),

        page(html`
          <${Interview} title=${t('Tonight\'s guest: d', 'ضيف الليلة: d')} sub=${t('Head First talks to the decision variable of the circle', 'لقاء مع متغير القرار بتاع الدايرة')} lines=${A ? [
            ['المذيع', 'اشتغلت مع الخط قبل كده. إيه اللي اتغير؟'],
            ['الضيف d', 'مع الخط كنت بزيد برقمين ثابتين. هنا الزيادة نفسها بتتغير مع x و y.'],
            ['المذيع', 'وإنت سالب قصدك إيه؟'],
            ['الضيف d', 'قصدي إن M جوه الدايرة. الدايرة فوقها، فخليك على نفس الصف: E.'],
            ['المذيع', 'ولو موجب؟'],
            ['الضيف d', 'يبقى M بره. انزل صف: SE.'],
            ['المذيع', 'أكتر حاجة بتضايقك؟'],
            ['الضيف d', 'اللي يقلل y <b>قبل</b> ما يحسبني. بطلع أكبر من الحقيقة بـ 2. ‡']
          ] : [
            ['Head First', 'You worked with the line before. What changed?'],
            ['d', 'There I added one of two fixed numbers. Here the increment itself changes with x and y.'],
            ['Head First', 'What do you mean when you are negative?'],
            ['d', 'That M is inside. The circle is above M, so stay on the row: E.'],
            ['Head First', 'And positive?'],
            ['d', 'M is outside. Go down a row: SE.'],
            ['Head First', 'Your pet hate?'],
            ['d', 'People who lower y <b>before</b> they compute me. I come out 2 too large. ‡']
          ]} />`, t('An interview with d', 'لقاء مع d')),

        page(html`
          <${H1}>${t('The algorithm', 'الخطوات كاملة')}</${H1}>
          <${Code} lines=${['Step1: input r (centre: origin)', 'Step2: x = 0;  y = r', '       d = 5/4 - r', '       WritePixel(x, y)', 'Step3: while (x < y) {', '  if (d <= 0)        // E', '    d = d + 2*x + 3', '  else {             // SE', '    d = d + 2*x - 2*y + 5', '    y = y - 1 }', '  x = x + 1', '  WritePixel(x, y) }']} />
          ${S('It stops when x is no longer smaller than y. That is <b>one eighth</b> of the circle, from the top to the 45° line. After each WritePixel come its 7 mirror pixels.', 'بيقف لما x متبقاش أصغر من y. وده <b>تُمن الدايرة</b> بس، من فوق لحد خط 45. وبعد كل WritePixel ارسم الـ 7 صور بتوعها.')}
          <${Hand}>${t('Sheet 3 asks you to write exactly this', 'شيت 3 طالب منك تكتب ده بالظبط')}</${Hand}>`, t('The algorithm', 'خطوات الـ algorithm')),

        page(html`
          <${H2}>${t('Three things about the slide\'s version', 'تلات ملاحظات على نسخة السلايد')}</${H2}>
          <${Box} kind="watch">${S('<b>Order ‡.</b> The slide lowers y first and then uses it in d + 2x - 2y + 5. The derivation uses the old y. Update d <b>before</b> y. With the new y the formula would be:', '<b>الترتيب ‡.</b> السلايد بيقلل y الأول وبعدين يستخدمها في d. والإثبات معمول بالـ y القديمة. حدّث d <b>قبل</b> y. ولو عايز الـ y الجديدة تبقى المعادلة:')}
            ${U('d + 2x - 2y<sub>new</sub> + 3')}</${Box}>
          ${S('It matters: for r = 4 the slide\'s printed order ends with (3,2); the correct order gives (1,4) (2,3) (3,3). ‡', 'وده بيفرق: مع نصف قطر 4 ترتيب السلايد بينتهي بـ <bdi dir="ltr">(3,2)</bdi>، والصح: ‡<span class="ltr">(1,4) (2,3) (3,3)</span>')}
          <${UL} items=${A ? ['السلايد ناسي <code>WritePixel(0, r)</code> بتاعة أول نقطة.', 'وكمان ناقصه السبع أتمان الباقيين. كلمة <b>Complete</b> في السلايد معناها إن انت اللي هتكملهم.'] : ['The slide leaves out WritePixel(0, r) for the start pixel.', 'It also leaves out the other seven eighths: the word <b>"Complete"</b> on the slide leaves them to you.']} />`, t('The slide\'s slip', 'غلطة السلايد')),
        page(fig('cg-4-code', 'Run it. Then try the slide\'s order.', 'شغّله، وبعدين جرّب ترتيب السلايد.')),

        page(html`
          <${H1}>${t('Buy one pixel, get eight', 'هات نقطة وخد 8')}</${H1}>
          ${S('A circle with its centre at the origin is symmetric about both axes and both 45° lines. Change the signs, and exchange x and y: ‡', 'الدايرة اللي مركزها الأصل متماثلة حوالين المحورين وحوالين خطين الـ 45. غيّر الإشارات، وبدّل x مع y: ‡')}
          ${U('(x, y)   (y, x)', '(y, -x)  (x, -y)', '(-x, -y) (-y, -x)', '(-y, x)  (-x, y)')}
          <${TB} cols="auto 1fr" ltr=${true} rows=${[[3, 5], [0, 6], [4, 4]].map(p => [pt(p), uniq(eight(p)).map(pt).join(' ')])} />
          ${S('A pixel on an axis or on a 45° line gives only <b>four</b>.', 'النقطة اللي على محور أو على خط 45 بتدي <b>4 بس</b>.')}
          ${S('<b>Centre not at the origin?</b> Compute for (0,0), then add the centre (xc, yc) to every pixel before drawing. ‡', '<b>المركز مش الأصل؟</b> احسب كأنه الأصل، وبعدين اجمع إحداثيات المركز على كل pixel قبل الرسم. ‡')}`, t('Eight-way symmetry', 'التماثل التماني')),
        page(fig('cg-4-eight', 'Tap a pixel, meet its mirrors', 'دوس على pixel وشوف صوره')),
        page(html`
          ${pq('p-sym', /^With eight-way symmetry, which of these pixels/)}
          <${Grow} />
          <${Hand}>${t('the same two digits, always', 'دايمًا نفس الرقمين')}</${Hand}>`),

        page(html`
          <${H1}>${t('Trace 1: radius 6', 'تتبع 1: نصف القطر 6')}</${H1}>
          ${S('Sheet 3 and slide Example 2c. d = 5/4 - 6 = <b>-4.75</b>.', 'ده في شيت 3 وفي مثال السلايد. البداية <bdi dir="ltr">d = 5/4 - 6 = <b>-4.75</b></bdi>.')}
          ${trace(6)}
          ${S('Stop after (4,4): x &lt; y is false there.', 'نقف بعد <bdi dir="ltr">(4,4)</bdi> لأن x مبقتش أصغر من y.')}
          <${Box} kind="watch">${S('The slide\'s table has d = 2.25 and the pixel (2,5) in the second step. Correct: -4.75 + 3 = <b>-1.75</b>, so <b>(2,6)</b>. Check: at x = 2, y = √32 = 5.66, nearer to 6. ‡', 'جدول السلايد في الخطوة التانية كاتب 2.25 و <bdi dir="ltr">(2,5)</bdi>. الصح <bdi dir="ltr">-4.75 + 3 = <b>-1.75</b></bdi>، يعني <bdi dir="ltr"><b>(2,6)</b></bdi>. وللتأكيد: الدايرة الحقيقية عند x بـ 2 على 5.66، أقرب لـ 6. ‡')}</${Box}>`, t('Trace: radius 6', 'تتبع نصف قطر 6')),
        page(html`
          <${H2}>${t('Now mirror it', 'ودلوقتي المرايات')}</${H2}>
          <${Px} box=${[-6, -6, 6, 6]} px=${[...circ(6).map(q => [...q.p, 1]), ...uniq(circ(6).flatMap(q => eight(q.p)))]} ring=${6} w=${300} h=${286} label="The full circle of radius 6" />
          ${S(`Red: the ${circ(6).length} octant pixels. With symmetry the full circle has <b>${uniq(circ(6).flatMap(q => eight(q.p))).length} pixels</b>, and no gaps.`, `الأحمر هو الـ ${circ(6).length} pixels بتوع التُمن. وبالتماثل الدايرة كلها <b>${uniq(circ(6).flatMap(q => eight(q.p))).length} pixel</b>، ومفيش فراغات.`)}
          <${Hand}>${t('compare the sides with version 1!', 'قارن الجناب بنسخة 1!')}</${Hand}>`),
        page(html`${mq('m-r6', /^Midpoint circle, radius 6: after the pixels/)}`),
        page(html`
          <${Box} kind="pencil" title=${t('Be the algorithm', 'خليك انت الـ algorithm')}>${S('Read the sign of d and pick E or SE.', 'بص على إشارة d واختار E أو SE.')}</${Box}>
          <${Drill} />`, t('Be the algorithm', 'خليك الـ algorithm')),
        page(fig('cg-4-tracer', 'Any radius from 2 to 12', 'أي نصف قطر من 2 لـ 12')),

        page(html`
          <${H2}>${t('Trace 2: radius 10', 'تتبع 2: نصف القطر 10')}</${H2}>
          ${trace(10)}
          ${oct(10)}
          <${UL} items=${A ? ['البداية <bdi dir="ltr">-8.75</bdi>، وتلات مرات E، وبعدين d بقت موجبة لأول مرة (6.25).', 'بعد SE ممكن d ترجع سالبة (<bdi dir="ltr">-2.75</bdi>). بص على الإشارة وماتخمنش.', 'آخر نقطة <bdi dir="ltr">(7,7)</bdi> على خط 45، والتُمن فيه 8 pixels.'] : ['Start -8.75, then three E moves before d turns positive (6.25).', 'After an SE, d can become negative again (-2.75). Look at the sign, never guess a pattern.', 'The last pixel (7,7) is on the 45° line. The octant has 8 pixels.']} />`, t('Trace: radius 10', 'تتبع نصف قطر 10')),
        page(html`
          <${H2}>${t('Trace 3: radius 8 crosses the 45° line', 'تتبع 3: نصف القطر 8 بيعدي خط 45')}</${H2}>
          ${trace(8)}
          ${oct(8)}
          ${S('At (5,6) the test x &lt; y is still true, so <b>(6,5)</b> is written too. It is only the mirror of (5,6): nothing is wrong. ‡', 'عند <bdi dir="ltr">(5,6)</bdi> الشرط لسه متحقق، فبيرسم <bdi dir="ltr"><b>(6,5)</b></bdi> كمان. دي صورة <bdi dir="ltr">(5,6)</bdi> في المراية، فمفيش مشكلة. ‡')}
          ${S('Check any row: at x = 4, √(64 - 16) = 6.93, so 7 is right.', 'راجع أي صف بالجذر: عند x بـ 4 الناتج 6.93، يعني 7 صح.')}`, t('Trace: radius 8', 'تتبع نصف قطر 8')),

        page(html`
          <${Fireside} sub=${t('Version 1 and Midpoint argue about circles', 'نسخة 1 والـ Midpoint بيتخانقوا على الدواير')} />
          <${Chat} names=${[t('Version 1', 'نسخة 1'), 'Midpoint']} lines=${A ? [
            [0, 'أنا بسيطة: معادلة وجذر، وخلاص.'], [1, 'جذر لكل عمود. أنا جمع وطرح وضرب في 2.'],
            [0, 'بس أنا برسم الدايرة كلها.'], [1, 'أنا بحسب التُمن وباخد الباقي من المراية.'],
            [0, 'وأنا مش محتاجة قيمة قديمة.'], [1, 'والفراغات اللي على جنابك؟ في التُمن بتاعي كل خطوة بتبعد صف واحد بالكتير.'],
            [0, 'طب والكسر اللي في 5/4؟'], [1, 'بحسبه مرة واحدة في الأول، وبعدها بزوّد أرقام صحيحة.']
          ] : [
            [0, 'I am simple: one equation, one root.'], [1, 'A square root for every column. I add, subtract and double.'],
            [0, 'But I draw the whole circle.'], [1, 'I compute one eighth and mirror the rest.'],
            [0, 'I need no memory of old values.'], [1, 'And the gaps at your sides? In my octant every step moves at most one row.'],
            [0, 'What about that 5/4?'], [1, 'Once, at the start. After that I only add whole numbers.']
          ]} />`, t('Fireside chat', 'دردشة')),

        page(html`
          <${H1}>${t('Now pour the colour', 'دلوقتي نصب اللون')}</${H1}>
          <${Def}>${X('<b>Region filling</b> is a process of coloring in a definite area or region. A region may be described at <b>pixel</b> level or at <b>geometric</b> level.', 'الـ <b>region filling</b> هو تلوين مساحة أو منطقة محددة. والمنطقة ممكن تتوصف على مستوى الـ <b>pixel</b> أو على المستوى الـ <b>geometric</b>.')}</${Def}>
          ${S('A rectangle needs two nested loops:', 'المستطيل محتاج loop جوه loop:')}
          <${Code} lines=${['For (y = ymin to ymax)', '  For (x = xmin to xmax)', '    WritePixel(x, y)']} />
          <${Px} box=${[1, 0, 7, 5]} px=${Array.from({ length: 20 }, (_, i) => [2 + i % 5, 1 + Math.floor(i / 5)])} w=${230} h=${130} label="Rectangle from (2,1) to (6,4)" />
          ${S('Corners (2,1) and (6,4): 5 columns × 4 rows = <b>20 pixels</b>.', 'من <bdi dir="ltr">(2,1)</bdi> لـ <bdi dir="ltr">(6,4)</bdi>: يعني 5 أعمدة في 4 صفوف، <b>20 pixel</b>.')}
          ${U('(xmax-xmin+1)(ymax-ymin+1)')}`, t('Region filling', 'ملء المناطق')),

        page(html`
          <${H2}>${t('Filling a polygon: two techniques', 'ملء الـ polygon: طريقتين')}</${H2}>
          <${Two} a=${[t('1. Scan line', '1. الـ scan line'), t('The <b>scan line polygon filling</b> algorithm. Works from the geometry: edges and intersections.', 'الـ <b>scan line polygon filling</b>. بيشتغل من الهندسة: أضلاع وتقاطعات.')]} b=${[t('2. Flood fill', '2. الـ flood fill'), t('The <b>flood filling</b> algorithm. Works from the pixels already on the screen, and needs a seed.', 'الـ <b>flood filling</b>. بيشتغل من الـ pixels اللي على الشاشة، ومحتاج seed.')]} />
          ${S('The two grids on that slide show one polygon, with its border pixels in black. On the left they are the nearest pixels, so some lie <b>outside</b> the polygon. On the right only pixels <b>inside</b> it are used. ‡', 'الرسمتين اللي في السلايد لنفس الـ polygon، وحدوده بالأسود. على الشمال مختار أقرب pixels، فبعضها <b>بره</b> الشكل. وعلى اليمين مختار اللي <b>جوه</b> بس. ‡')}
          ${S('In the slide\'s rectangle (xmin, ymin) is the <b>upper left</b> corner and (xmax, ymax) the lower right one: there y grows downward, as on a screen.', 'في مستطيل السلايد أصغر x وأصغر y في الركن <b>الشمال اللي فوق</b>، وأكبرهم في اليمين اللي تحت: الـ y هناك بتزيد لتحت، زي الشاشة.')}
          <${Box} kind="brain">${S('You move along one row of the screen from left to right. How do you know that you are inside the shape?', 'ماشي على صف واحد في الشاشة من الشمال لليمين. تعرف إزاي إنك جوه الشكل؟')}</${Box}>`, t('Filling a polygon', 'ملء الـ polygon')),

        page(html`
          <${H1}>${t('Scan line: find, sort, fill', 'الـ scan line: هات، رتب، لوّن')}</${H1}>
          <${TB} cols="auto 1fr" rows=${A ? [['1', 'هات تقاطعات الـ scan line مع <b>كل أضلاع</b> الـ polygon'], ['2', '<b>رتبهم</b> من الأصغر للأكبر حسب x'], ['3', 'لوّن كل الـ pixels اللي بين <b>كل زوج</b> من التقاطعات وجوه الشكل، بقاعدة الـ <b>odd-parity</b>']] : [['1', 'Find the intersections of the scan line with <b>all edges</b> of the polygon'], ['2', '<b>Sort</b> them in increasing order of the x coordinate'], ['3', 'Fill in all pixels between <b>pairs</b> of intersections that lie interior to the polygon, using the <b>odd-parity rule</b>']]} />
          <${Def}>${X('<b>Odd-parity rule:</b> parity is initially <b>even</b>; each intersection encountered <b>inverts</b> the parity bit. Draw when it is <b>odd</b>, do not draw when it is <b>even</b>.', 'قاعدة <b>odd-parity</b>: الـ parity بتبدأ <b>even</b>، وكل تقاطع <b>بيقلبها</b>. ارسم لما تبقى <b>odd</b>، وماترسمش لما تبقى <b>even</b>.')}</${Def}>
          <${Hand}>${t('like doors: in, out, in, out', 'زي الأبواب: دخلت، خرجت، دخلت، خرجت')}</${Hand}>`, t('Scan line filling', 'الـ scan line')),

        page(html`
          <${H2}>${t('The slide\'s polygon at y = 8', 'شكل السلايد عند الصف 8')}</${H2}>
          <${Px} box=${[1, 1, 14, 11]} px=${spans(8).flat().map(x => [x, 8])} poly=${true} line=${8} w=${320} h=${206} label="The polygon ABCDEF with scan line 8 filled" />
          ${U(`${cross(8).map((x, i) => 'abcd'[i] + ' = ' + num(x)).join(', ')}`)}
          <${UL} items=${A ? spans(8).map((s, i) => `بين ${i ? 'c و d' : 'a و b'}: لوّن ${L2('x = ' + s.join(', '))}`).concat('بين b و c الـ parity بتبقى even: ده بره الشكل، سيبه.') : spans(8).map((s, i) => `Between ${i ? 'c and d' : 'a and b'}: fill x = ${s.join(', ')}`).concat('Between b and c the parity is even: outside, skip.')} />
          ${S('A(2,3), B(7,1), C(13,5), D(13,11), E(7,7), F(2,9)', 'رؤوس الشكل:<span class="ltr">A(2,3) B(7,1) C(13,5)<br>D(13,11) E(7,7) F(2,9)</span>')}`, t('The slide\'s polygon', 'شكل السلايد')),
        page(fig('cg-4-scan', 'Move the scan line', 'حرّك الـ scan line')),
        page(html`
          <${H2}>${t('Every row of the same polygon', 'كل صفوف نفس الشكل')}</${H2}>
          <${Num} cols=".3fr 1.3fr 1.4fr" rows=${[['y', 'Sorted x', 'Filled x'], ...[2, 3, 4, 5, 6, 7, 8, 9, 10].map(y => [y, cross(y).map(num).join(', '), spans(y).map(s => s.length > 1 ? s[0] + ' to ' + s[s.length - 1] : s[0]).join(', ')])]} />
          <${UL} items=${A ? ['الـ pixel اللي <b>على الحرف اليمين بالظبط</b>، زي <bdi dir="ltr">x = 13</bdi>، مش بيتلون. في الرسمة هو الدايرة الفاضية.', 'عند الرأس: احسب الضلع عند طرفه <b>اللي تحت</b>، ومش عند طرفه اللي فوق، فالـ parity تفضل مظبوطة. ‡'] : ['A pixel <b>exactly on a right edge</b>, such as x = 13, is left out; the figure draws it as an empty circle.', 'At a vertex, count an edge at its <b>lower</b> end but not at its upper end, so the parity stays right. ‡']} />
          ${S('The slide pairs a<sub>2k</sub> with a<sub>2k+1</sub>. That fits only a list that starts at a<sub>0</sub>. With a<sub>1</sub> first: (a<sub>1</sub>, a<sub>2</sub>), (a<sub>3</sub>, a<sub>4</sub>). ‡', 'ترقيم الأزواج في السلايد ماشي بس لو القايمة بادئة من صفر. لو بادئة من a<sub>1</sub>: الأول مع التاني، والتالت مع الرابع. ‡')}`),
        page(html`
          <${Box} kind="pencil" title=${t('Be the scan line', 'خليك انت الـ scan line')}>${S('Same polygon. Which pixels do you light?', 'نفس الشكل. هتنوّر أنهي pixels؟')}</${Box}>
          <${BeScan} />
          <${Grow} />
          <${Talk} who="bug">${X('Forget to sort, and I will fill the outside for you.', 'انسى الترتيب، وأنا هلوّنلك اللي بره.')}</${Talk}>`, t('Be the scan line', 'خليك الـ scan line')),
        page(html`${pq('p-scan', /^A scan line crosses a polygon at x = 12/)}`),

        page(html`
          <${H1}>${t('Edge coherence', 'الـ edge coherence')}</${H1}>
          ${S('Must we solve the line equation for every edge on every row? No. The next row is only one step of y away.', 'لازم نحل معادلة كل ضلع في كل صف؟ لأ. الصف الجاي على بعد خطوة y واحدة.')}
          <${Def}>${X('The new x intersection of an edge is computed <b>from the old one</b> on the previous scan line.', 'تقاطع x الجديد بتاع الضلع بيتحسب <b>من القديم</b> بتاع الصف اللي قبله.')}</${Def}>
          ${U('x<sub>i+1</sub> = x<sub>i</sub> + 1/m', 'm = (ymax-ymin)/(xmax-xmin)')}
          ${S('Edge E(7,7) to D(13,11): m = 4/6, so 1/m = 1.5.', 'الضلع من <bdi dir="ltr">E(7,7)</bdi> لـ <bdi dir="ltr">D(13,11)</bdi>: الميل 4/6، ومقلوبه 1.5.')}
          <${Num} cols="1fr 1fr 1fr 1fr 1fr" rows=${[['y', 7, 8, 9, 10], ['x', ...[0, 1, 2, 3].map(i => num(7 + i * 1.5))]]} />
          <${Grow} />
          <${Hand}>${t('one addition per edge per row', 'جمعة واحدة لكل ضلع في كل صف')}</${Hand}>`, t('Edge coherence', 'الـ edge coherence')),

        page(html`
          <${H2}>${t('A left edge, without fractions', 'الضلع الشمال من غير كسور')}</${H2}>
          <${UL} items=${A ? ['لو الميل أكبر من <bdi dir="ltr">+1</bdi>: الـ x ليها جزء صحيح وكسر. لو الكسر مش صفر <b>قرّب لفوق</b>، عشان تاخد pixel جوه الشكل.', 'لما الكسر يعدي 1: زود x واطرح 1 من الكسر.', '<b>بأرقام صحيحة:</b> خزن البسط بس. المقام هو فرق الـ y. لما البسط يعدي المقام: زود x واطرح المقام.'] : ['Slope greater than +1: x has an integer part and a fractional part. When the fraction is not zero, <b>round up</b>, to get a pixel strictly inside.', 'When the fraction passes 1: increment x and subtract 1 from the fraction.', '<b>Integer version:</b> keep only the numerator; the denominator is ymax - ymin. When the numerator passes it: increment x and subtract the denominator.']} />
          <${Num} slim=${true} cols="28px repeat(11, minmax(0,1fr))" rows=${[['y', i => 1 + i], ['x', i => num(3 + i * .4)], ['up', i => Math.ceil(3 + i * .4 - 1e-9)]].map(([h, f]) => [h, ...Array.from({ length: 11 }, (_, i) => f(i))])} />
          ${S('Edge (3,1) to (7,11): 1/m = 4/10 = 0.4. The row "up" is x after rounding up.', 'الضلع من <bdi dir="ltr">(3,1)</bdi> لـ <bdi dir="ltr">(7,11)</bdi>، ومقلوب الميل 0.4. وصف up هو الـ x بعد التقريب لفوق.')}`, t('The left edge', 'الضلع الشمال')),
        page(html`
          <${H2}>${t('The same in C', 'نفس الكلام بالـ C')}</${H2}>
          <${Code} lines=${['void LeftEdge(int xmin, int ymin,', '              int xmax, int ymax) {', '  int x = xmin;', '  int numerator   = xmax - xmin;', '  int denominator = ymax - ymin;', '  int increment   = denominator;', '  for (int y = ymin;', '       y <= ymax; y++) {', '    WritePixel(x, y);', '    increment += numerator;', '    if (increment > denominator) {', '      x++;', '      increment -= denominator;', '    }', '  }', '}']} />
          ${S('The book mentions a C program but does not print it. This one is ours, and was run: it gives the table on the page before. ‡', 'الكتاب بيقول فيه برنامج C بس مش مطبوع. الكود ده بتاعنا وجربناه، وبيطلع جدول الصفحة اللي فاتت. ‡')}`),
        page(fig('cg-4-edge', 'Whole numbers climb the edge', 'أرقام صحيحة بتطلع على الضلع')),
        page(html`
          ${pq('p-edge', /^An edge goes from \(5,2\) to \(9,12\)/)}
          <${Grow} />
          <${Hand}>${t('1/m, not m!', 'مقلوب الميل، مش الميل!')}</${Hand}>`),

        page(html`
          <${H1}>${t('Flood filling: drop the paint', 'الـ flood filling: نقطة لون وتنتشر')}</${H1}>
          <${UL} items=${A ? ['المستخدم بيحدد pixel بداية جوه المنطقة اسمه <b>seed</b>.', 'من الـ seed <b>كل pixel من الـ 8 اللي حواليه</b> بنفحصه: وصلنا للحدود ولا لسه؟', 'ونكرر لحد ما كل الـ pixels اللي جوه تتفحص وتتلون.'] : ['The user defines an initial pixel called the <b>"seed"</b>, inside the region.', 'Starting from the seed, <b>each of the surrounding 8 pixels</b> is inspected to determine whether the extent (the border) has been reached.', 'Repeat until all pixels inside the region have been inspected and filled.']} />
          <${Code} lines=${['Flood(x, y)   // first: the seed', '  if (x, y) is border', '     or already filled : return', '  WritePixel(x, y)', '  for each of the 8 surrounding', '      pixels (a, b)', '    Flood(a, b)']} />
          ${S('The code is our short form. The slide prints "expected"; the word is inspected. ‡', 'الكود صياغتنا إحنا المختصرة. والسلايد كاتب expected والمقصود inspected. ‡')}`, t('Flood filling', 'الـ flood filling')),
        page(fig('cg-4-flood', 'Move the seed. Then try the diagonal border.', 'غيّر مكان الـ seed، وبعدين جرّب الحدود الورب.')),
        page(html`
          <${Box} kind="watch">${S('With 8 neighbours the fill can slip through a border that is only <b>diagonally</b> connected. Many programs use 4 neighbours (up, down, left, right) for that reason. ‡', 'مع 8 جيران اللون ممكن يهرب من حدود متوصلة <b>بالورب</b> بس. عشان كده فيه برامج كتير بتستخدم 4 جيران: فوق وتحت ويمين وشمال. ‡')}</${Box}>
          ${pq('p-seed', /^In flood filling, the "seed" is/)}`),
        page(html`
          <${Box} kind="pencil" title=${t('Who am I?', 'أنا مين؟')}>${S('S = scan line filling, F = flood filling.', 'الحرف S يعني scan line، والحرف F يعني flood.')}</${Box}>
          <${Sort} id="sf" bins=${[['S', 'Scan line'], ['F', 'Flood']]} items=${A ? [['محتاج pixel بداية جوه المنطقة', 1], ['بيرتب التقاطعات حسب x', 0], ['بيستخدم الـ odd-parity', 0], ['بيفحص الـ 8 جيران', 1], ['بيشتغل من الأضلاع', 0], ['بيشتغل من الـ pixels اللي على الشاشة', 1]] : [['Needs a starting pixel inside the region', 1], ['Sorts intersections by x', 0], ['Uses the odd-parity rule', 0], ['Inspects the 8 neighbours', 1], ['Works from the edges', 0], ['Works from the pixels on the screen', 1]]} />`, t('Scan line or flood?', 'scan line ولا flood؟')),

        page(html`
          <${H1}>${t('From the book: saving a picture', 'من الكتاب: نخزن الصورة')}</${H1}>
          ${S('There are many formats to store graphics on the storage device. A system can store:', 'فيه طرق كتير لتخزين الرسومات على الـ storage device. النظام ممكن يخزن:')}
          <${TB} cols="1fr 1.3fr" rows=${A ? [['1. الـ Image only storage format', 'الصورة اللي اتعملت بس'], ['2. الـ Display Memory Storage', 'اللي في الـ display memory بالظبط، bit بـ bit'], ['3. الـ Compressed Memory Storage', 'محتوى الـ display memory بس مضغوط'], ['4. الـ Information Storage Format', 'المعلومات اللي اشتغلنا بيها على الصورة بس']] : [['1. Image only storage format', 'only the image created'], ['2. Display Memory Storage', 'bit by bit exactly what is in display memory'], ['3. Compressed Memory Storage', 'the contents of display memory in compressed format'], ['4. Information Storage Format', 'only the information that was used to work with the image']]} />
          <${Box} kind="brain">${S('Format 4 stores a line as two points: its <b>starting point</b> and its <b>ending point</b>. Which algorithms draw it again?', 'الطريقة 4 بتخزن الخط كنقطتين: <b>البداية</b> و <b>النهاية</b>. مين اللي هيرسمه تاني؟')}</${Box}>
          <${Hand}>${t('the ones of Lecture 3', 'بتوع المحاضرة 3')}</${Hand}>`, t('Storage formats', 'طرق التخزين')),

        page(html`
          <${H2}>${t('A character takes two bytes', 'الحرف بياخد 2 bytes')}</${H2}>
          ${S('There are two modes of operation: <b>text mode</b> and <b>graphic mode</b>. In display memory the first byte is the <b>ASCII code</b>, the second the <b>character attributes</b>:', 'فيه وضعين للشغل: <b>text mode</b> و <b>graphic mode</b>. وفي الـ display memory أول byte هو الـ <b>ASCII code</b>، والتاني هو الـ <b>character attributes</b>:')}
          <${TB} cols="auto 1.1fr 1.3fr" head=${true} rows=${A ? [['الـ bit', 'المعنى', 'القيم'], ['0', 'Blink', 'صفر ثابت، 1 بيرمش'], ['1, 2, 3', 'Background', 'لون الخلفية'], ['4', 'Intensity', 'صفر واطية، 1 عالية'], ['5, 6, 7', 'Foreground', 'لون الحرف']] : [['Bit', 'Meaning', 'Values'], ['0', 'Blink', '0 not blink, 1 blink'], ['1, 2, 3', 'Background information', 'background colour'], ['4', 'Intensity bit', '0 low, 1 high'], ['5, 6, 7', 'Foreground information', 'character colour']]} />
          ${S('The book numbers the bits <b>from the left</b>. Hardware manuals number from the right, so blink is their bit 7. ‡', 'الكتاب بيرقّم الـ bits <b>من الشمال</b>. كتب الـ hardware بترقّم من اليمين، فالـ blink عندهم bit 7. ‡')}
          ${S('0 001 1 110: not blinking, background 001, high intensity, foreground 110.', 'مثال <bdi dir="ltr">0 001 1 110</bdi>: مش بيرمش، والخلفية 001، والشدة عالية، ولون الحرف 110.')}
          ${S('A text screen of 80 × 25 characters: 80 × 25 × 2 = <b>4000 bytes</b>. ‡', 'شاشة 80 في 25 حرف: <bdi dir="ltr">80 × 25 × 2 = <b>4000 bytes</b></bdi>. ‡')}`, t('A character in memory', 'الحرف في الذاكرة')),
        page(fig('cg-4-attr', 'Flip a bit', 'غيّر bit')),
        page(html`
          <${H2}>${t('Six things every graphics system must do', 'ست حاجات أي نظام رسومات لازم يعملها')}</${H2}>
          <${TB} cols="auto 1fr" rows=${A ? [['1', 'يشغّل graphic screen mode: <b>EGA و CGA و VGA و SVGA</b>'], ['2', 'يمسح الشاشة'], ['3', 'يرسم الـ graphic primitives: خط ودايرة و ellipse ومستطيل وغيرهم'], ['4', 'يملا المساحات بالألوان'], ['5', 'يحط نص (alphanumeric) على شاشة الرسومات'], ['6', 'يرجع للـ text mode الأساسي']] : [['1', 'Establish a graphic screen mode: <b>EGA, CGA, VGA and SVGA</b>'], ['2', 'Clear the screen'], ['3', 'Draw graphic primitives: line, circle, ellipse, rectangle, etc.'], ['4', 'Fill areas with colors'], ['5', 'Put alphanumeric (text) material onto the graphic screen'], ['6', 'Return back to the default text mode']]} />
          <${Grow} />
          <${Hand}>${t('open, clear, draw, fill, write, close', 'افتح، امسح، ارسم، لوّن، اكتب، اقفل')}</${Hand}>`, t('Six functions', 'الوظائف الستة')),

        page(html`
          <${Bullets} items=${A ? [
            'النسخة 1 جذر وفيها فراغات، والنسخة 2 بالـ sin والـ cos: الاتنين حساباتهم كتير.', 'الـ F سالبة جوه وموجبة بره، والـ d هي F عند M.', 'البداية <bdi dir="ltr">(0, r)</bdi> و <bdi dir="ltr">d = 5/4 - r</bdi>، ونكمّل طول ما x أصغر من y.', 'لو <bdi dir="ltr">d &lt;= 0</bdi>: نروح E ونضيف <bdi dir="ltr">2x + 3</bdi>.', 'لو <bdi dir="ltr">d &gt; 0</bdi>: نروح SE ونضيف <bdi dir="ltr">2x - 2y + 5</bdi>.', 'دايمًا بالـ x والـ y القديمة.', 'كل نقطة بتدي 8، أو 4 على المحور وخط 45. ‡', 'الـ scan line: هات، رتب، لوّن كل زوج (odd).', 'الـ edge coherence: زوّد مقلوب الميل.', 'الـ flood: من seed، وافحص الـ 8 جيران.', 'الحرف 2 bytes: الـ ASCII والـ attributes.'
          ] : [
            'Version 1 (root, gaps) and version 2 (sine, cosine): massive computation.', 'F is negative inside, positive outside. d = F(M).', 'Start (0, r), d = 5/4 - r, while x &lt; y.', 'd &lt;= 0: E, add 2x + 3.', 'd &gt; 0: SE, add 2x - 2y + 5.', 'Always the OLD x and y.', 'One pixel gives 8; on an axis or a 45° line, 4. ‡', 'Scan line: find, sort, fill between pairs (odd parity).', 'Edge coherence: add 1/m.', 'Flood fill: a seed, then inspect the 8 neighbours.', 'A character: 2 bytes, ASCII and attributes.'
          ]} />`, t('Bullet points', 'الخلاصة')),
        page(html`
          <div className="hf-end">
            <${H1}>${t('Full circle', 'لفّينا الدايرة كلها')}</${H1}>
            <${P}>${t('x is no longer smaller than y. Stop here, and test yourself.', 'الـ x مبقتش أصغر من y. اقف هنا، واختبر نفسك.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [4], t: Date.now() } }}>${t('Take the Lecture 4 quiz', 'حل كويز المحاضرة 4')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 4, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 4, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
