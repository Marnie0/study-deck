// Head First chapter for Computer Graphics Lecture 7 (built on hf.js), English + Egyptian Arabic, same pages in both.
// 2D viewing and clipping: world, NDC and screen, window to viewport, point clipping, Cohen-Sutherland with the exam line and Sheet 5, the slide's four lines, Sutherland-Hodgeman.
// Every code, intersection and trace table on the pages is computed here from the coordinates; facts come from the lecture's notes; analogies marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.cg = H.chapters.cg || {};
  const { html, T } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-cg7')) {
    const s = document.createElement('style'); s.id = 'hf-css-cg7';
    s.textContent = `
.hfb .hfp math.tml-display{ margin:.28em 0; overflow:hidden; } .hfb .hfp .mw-d{ margin:.2em 0; line-height:1.9; }
.hfb .hf-cg7-ex{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 10px 6px; background:var(--paper); }
.hfb .hf-cg7-ex.hf-cg7-k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 26%, transparent); }
.hfb .hf-cg7-ex > b.t{ display:block; font:800 13.5px/1.25 var(--body); color:var(--hf-k); margin-bottom:2px; }
.hfb .hf-cg7-ex > p{ margin:0; font-size:14px; line-height:1.4; color:var(--ink); } .hf-ar .hf-cg7-ex > p, .hf-ar .hf-cg7-ex > b.t{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-cg7-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-cg7-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); display:flex; align-items:center; }
.hfb .hf-cg7-tb > span.h{ font:800 13px/1.25 var(--body); background:var(--hf-line); color:var(--paper); } .hfb .hf-cg7-tb > span.k{ background:var(--hf-grey); font-weight:600; }
.hf-ar .hf-cg7-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; } .hfb .hf-cg7-tb.hf-cg7-l{ direction:ltr; }
.hfb .hf-cg7-map{ display:grid; grid-template-columns:repeat(3, 1fr); border:1.5px dashed var(--graphite); direction:ltr; } .hfb .hf-cg7-map span{ display:grid; place-items:center; height:40px; font:800 17px/1 var(--mono); border:.5px dashed var(--graphite); color:var(--ink); }
.hfb .hf-cg7-map span.w{ border:2.5px solid var(--hf-k); color:var(--hf-k); }
.hfb .hf-cg7-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; counter-reset:c7; }
.hfb .hf-cg7-ol li{ position:relative; padding-left:26px; font-size:14px; line-height:1.38; color:var(--ink); counter-increment:c7; }
.hfb .hf-cg7-ol li::before{ content:counter(c7); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-cg7-ol li{ padding-left:0; padding-right:26px; line-height:1.58; font-family:"IBM Plex Sans Arabic", var(--body); } .hf-ar .hf-cg7-ol li::before{ left:auto; right:0; top:2px; }
.hfb .hf-cg7-rp{ display:grid; gap:7px; direction:ltr; }
.hfb .hf-cg7-rp .q{ margin:0; font:600 13.8px/1.32 var(--body); color:var(--ink); } .hfb .hf-cg7-rp .q small{ font:600 12.5px/1 var(--body); color:var(--graphite); }
.hfb .hf-cg7-rp .os{ display:grid; gap:4px; margin-top:3px; }
.hfb .hf-cg7-rp .os button{ font:600 13.2px/1.2 var(--body); min-height:32px; padding:3px 4px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:center; min-width:0; }
.hfb .hf-cg7-rp .os button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); } .hfb .hf-cg7-rp .os button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 11%, var(--paper)); }
.hfb .hf-cg7-rp .w{ margin:0; min-height:56px; border-left:3px solid var(--hf-k); padding-left:9px; font-size:13.5px; line-height:1.36; color:var(--ink); }
.hf-ar .hf-cg7-rp .w[dir=rtl]{ border-left:0; padding-left:0; border-right:3px solid var(--hf-k); padding-right:9px; font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-cg7-svg{ display:block; width:100%; height:auto; } .hfb .hf-cg7-svg text{ fill:var(--ink); font:600 14.5px var(--body); direction:ltr; unicode-bidi:isolate; }
.hfb .hf-cg7-svg text.b{ fill:var(--hf-k); font-weight:800; } .hfb .hf-cg7-svg text.r{ fill:var(--hf-red); } .hfb .hf-cg7-svg text.g{ fill:var(--graphite); font-weight:500; } .hfb .hf-cg7-svg text.o{ paint-order:stroke; stroke:var(--paper); stroke-width:4px; stroke-linejoin:round; }
.hfb .hf-cg7-svg .w{ fill:color-mix(in srgb, var(--hf-k) 9%, var(--paper)); stroke:var(--hf-k); stroke-width:2.2; } .hfb .hf-cg7-svg .e{ fill:none; stroke:var(--graphite); stroke-width:1; stroke-dasharray:4 4; }
.hfb .hf-cg7-svg .l{ fill:none; stroke:var(--graphite); stroke-width:2; stroke-dasharray:4 4; } .hfb .hf-cg7-svg .v{ fill:none; stroke:var(--ok); stroke-width:4; stroke-linecap:round; } .hfb .hf-cg7-svg .a{ fill:none; stroke:var(--ink); stroke-width:2; } .hfb .hf-cg7-svg .p{ fill:color-mix(in srgb, var(--ok) 20%, transparent); stroke:var(--ok); stroke-width:2.6; stroke-linejoin:round; } .hfb .hf-cg7-svg .x{ fill:none; stroke:var(--hf-red); stroke-width:2.6; }
.hfb .hf-cg7-bits{ display:grid; grid-template-columns:minmax(0,1fr) repeat(4, 40px) 26px; gap:5px; align-items:center; direction:ltr; font:600 14px/1.2 var(--body); color:var(--ink); }
.hfb .hf-cg7-bits i{ font:800 13px/1 var(--mono); text-align:center; color:var(--graphite); } .hfb .hf-cg7-bits button{ font:800 16px/1 var(--mono); height:32px; padding:0; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-cg7-bits button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); } .hfb .hf-cg7-bits b.y{ color:var(--ok); } .hfb .hf-cg7-bits b.n{ color:var(--hf-red); font:700 11.5px/1 var(--mono); }
.hfb .hf-cg7-fl{ display:grid; justify-items:center; gap:0; } .hfb .hf-cg7-fl .bx{ border:1.6px solid var(--hf-line); border-radius:7px; padding:6px 10px; font:600 13.5px/1.3 var(--body); text-align:center; color:var(--ink); background:var(--paper); max-width:100%; }
.hfb .hf-cg7-fl .bx.q{ border-color:var(--hf-k); border-radius:20px; background:color-mix(in srgb, var(--hf-k) 10%, var(--paper)); } .hfb .hf-cg7-fl .aw{ font:700 13px/1.15 var(--body); color:var(--graphite); padding:4px 0; }
.hfb .hf-cg7-fl .rw{ display:grid; grid-template-columns:auto auto auto; gap:7px; align-items:center; } .hf-ar .hf-cg7-fl .bx, .hf-ar .hf-cg7-fl .aw{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.45; } .hfb .hf-cg7-fl .bx.ok{ border-color:var(--ok); } .hfb .hf-cg7-fl .bx.no{ border-color:var(--hf-red); }
`;
    document.head.appendChild(s);
  }

  /* the same small geometry as the visuals: codes, intersections and traces are computed, never typed */
  const cl = v => Math.round(v * 1e9) / 1e9 || 0, n2 = v => String(Math.round(v * 100) / 100 || 0), pt = p => `(${n2(p[0])}, ${n2(p[1])})`, bd = s => '<bdi dir="ltr">' + s + '</bdi>';
  const code = (W, [x, y]) => [W[3] - y, y - W[1], W[2] - x, x - W[0]].map(d => cl(d) < 0 ? 1 : 0), any = c => c.some(x => x), or = (a, b) => a.map((x, i) => x | b[i]), and = (a, b) => a.map((x, i) => x & b[i]);
  const hit = (W, a, b, e) => { const v = [W[3], W[1], W[2], W[0]][e]; return e < 2 ? [cl(a[0] + (b[0] - a[0]) * (v - a[1]) / (b[1] - a[1])), v] : [v, cl(a[1] + (b[1] - a[1]) * (v - a[0]) / (b[0] - a[0]))]; };
  const solve = (W, a, b) => { let p = [a, b]; const cuts = []; for (let k = 0; k < 9; k++) { const c = p.map(z => code(W, z)); if (!any(or(...c))) return { ok: true, p, cuts }; if (any(and(...c))) return { ok: false, p, cuts, and: and(...c) }; const w = any(c[0]) ? 0 : 1, e = c[w].indexOf(1), to = hit(W, p[w], p[1 - w], e); cuts.push({ w, e, from: p[w], c: c[w], to, nc: code(W, to) }); p = p.slice(); p[w] = to; } };

  const strip = s => String(s).replace(/<[^>]+>/g, '');
  const noref = s => String(s).replace(/\s*\(L\d[^()]*\)\s*$/, '');
  const Ex = ({ t, k, children }) => html`<div className=${'hf-cg7-ex hf-in' + (k ? ' hf-cg7-k' : '')}>${t && html`<b className="t">${T(t)}</b>`}${[].concat(children).filter(Boolean).map((x, i) => html`<p key=${i}>${typeof x === 'string' ? T(x) : x}</p>`)}</div>`;
  const TB = ({ cols, rows, head, ltr }) => html`<div className=${'hf-cg7-tb hf-in' + (ltr ? ' hf-cg7-l' : '')} style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
  const OL = ({ items }) => html`<ol className="hf-cg7-ol hf-in">${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
  // the rows of a clipping solution, one for each intersection
  const Cuts = ({ W, a, b, names }) => { const ar = useAr(), s = solve(W, a, b), E = ['T', 'B', 'R', 'L'], V = i => (i < 2 ? 'y = ' : 'x = ') + n2([W[3], W[1], W[2], W[0]][i]); return html`<${TB} ltr=${true} head=${true} cols="1.25fr .85fr 1fr 1.15fr .85fr" rows=${[ar ? ['الطرف', 'الكود', 'الحد', 'الجديدة', 'كودها'] : ['End', 'Code', 'Edge', 'New point', 'Code'], ...s.cuts.map(c => [names[c.w] + pt(c.from).replace(', ', ','), c.c.join(''), E[c.e] + ': ' + V(c.e), pt(c.to), c.nc.join('')])]} />`; };

  // several short questions on one page: each is answered on its own, the reason of the last tap is shown below
  function Rapid({ id, qs, cols }) {
    const ar = useAr(), [p, setP] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null);
    const why = last == null ? null : ar && qs[last][1] ? qs[last][1][p[last]] : qs[last][0].o[p[last]][1];
    return html`<div className="hf-cg7-rp hf-in">${qs.map(([q], i) => html`<div key=${i}><p className="q">${T((qs.length > 1 ? (i + 1) + '. ' : '') + q.q)} ${q.src && html`<small>${strip(q.src)}</small>`}</p>
        <div className="os" style=${{ gridTemplateColumns: `repeat(${[].concat(cols)[i] || [].concat(cols)[0]}, minmax(0,1fr))` }}>${q.o.map((o, j) => html`<button key=${j} className=${p[i] == null ? '' : j === q.a ? 'ok' : j === p[i] ? 'no' : ''} aria-pressed=${String(p[i] === j)} onClick=${() => { if (p[i] == null) setP(Object.assign({}, p, { [i]: j })); setLast(i); }}>${T(o[0])}</button>`)}</div></div>`)}
      <p className="w" dir=${ar ? 'rtl' : 'ltr'}>${why ? T((qs.length > 1 ? (ar ? 'سؤال ' : 'Question ') + (last + 1) + ': ' : '') + noref(why)) : ar ? 'اختار إجابة، والسبب هيظهر هنا.' : 'Pick an answer and the reason appears here.'}</p></div>`;
  }

  // a window with a line: the visible part is computed and drawn thick
  function Pic({ W, a, b, names = ['', ''], h = 150, only, label }) {
    const xs = [W[0], W[2], a[0], b[0]], ys = [W[1], W[3], a[1], b[1]], x0 = Math.min(...xs) - .9, x1 = Math.max(...xs) + .9, y0 = Math.min(...ys) - .7, y1 = Math.max(...ys) + .7, k = Math.min(250 / (x1 - x0), (h - 18) / (y1 - y0)), ox = (320 - k * (x1 - x0)) / 2, X = x => ox + (x - x0) * k, Y = y => 2 + (y1 - y) * k, s = solve(W, a, b), B = Y(y0), up = b[1] >= a[1];
    return html`<svg className="hf-cg7-svg hf-in" viewBox=${'0 0 320 ' + h} role="img" aria-label=${label} dir="ltr"><rect x=${X(W[0])} y=${Y(W[3])} width=${X(W[2]) - X(W[0])} height=${Y(W[1]) - Y(W[3])} className="w" /><path d=${`M${X(W[0])} 2V${B}M${X(W[2])} 2V${B}M${X(x0)} ${Y(W[1])}H${X(x1)}M${X(x0)} ${Y(W[3])}H${X(x1)}`} className="e" />
      <path d=${`M${X(a[0])} ${Y(a[1])}L${X(b[0])} ${Y(b[1])}`} className="l" />${s.ok && !only && html`<path d=${`M${X(s.p[0][0])} ${Y(s.p[0][1])}L${X(s.p[1][0])} ${Y(s.p[1][1])}`} className="v" />`}
      ${[a, b].map((p, j) => html`<g key=${j}><circle cx=${X(p[0])} cy=${Y(p[1])} r="4.5" fill="var(--hf-red)" /><text x=${X(p[0]) + (j ? 8 : -8)} y=${Y(p[1]) + ((j === 0) === up ? 15 : -5)} textAnchor=${j ? 'start' : 'end'} className="o">${names[j]}</text></g>`)}
      ${[W[0], W[2]].map((v, j) => html`<text key=${'x' + j} x=${X(v)} y=${B + 14} textAnchor="middle" className="g">${n2(v)}</text>`)}${[W[1], W[3]].map((v, j) => html`<text key=${'y' + j} x=${X(x1) + 5} y=${Y(v) + 5} className="g">${n2(v)}</text>`)}</svg>`;
  }
  const Svg = ({ h, label, children }) => html`<svg className="hf-cg7-svg hf-in" viewBox=${'0 0 320 ' + h} role="img" aria-label=${label} dir="ltr">${children}</svg>`;

  // exercise: write the region code of each point by switching the bits; the right code is computed
  function Coder({ id, W, pts }) {
    const ar = useAr(), [v, setV] = H.K.useSlot(id, {}), [ck, setCk] = H.K.useSlot(id + ':c', false), get = i => v[i] || [0, 0, 0, 0], good = pts.filter((p, i) => get(i).join('') === code(W, p).join('')).length;
    return html`<div className="hf-in"><div className="hf-cg7-bits"><span></span>${['T', 'B', 'R', 'L'].map(x => html`<i key=${x}>${x}</i>`)}<span></span>
      ${pts.map((p, i) => { const r = code(W, p).join(''), ok = get(i).join('') === r; return html`<${React.Fragment} key=${i}><span>${pt(p)}</span>${[0, 1, 2, 3].map(j => html`<button key=${j} aria-pressed=${String(!!get(i)[j])} aria-label=${pt(p) + ' ' + 'TBRL'[j]} onClick=${() => { setCk(false); setV(Object.assign({}, v, { [i]: get(i).map((z, q) => q === j ? 1 - z : z) })); }}>${get(i)[j]}</button>`)}${ck ? ok ? html`<b className="y">✓</b>` : html`<b className="n">${r}</b>` : html`<span></span>`}</${React.Fragment}>`; })}</div>
      <div className="hf-row" style=${{ marginTop: '8px' }}><button className="hf-btn solid" onClick=${() => setCk(true)}>${ar ? 'صحّح' : 'Check'}</button><button className="hf-btn" onClick=${() => { setV({}); setCk(false); }}>${ar ? 'امسح' : 'Clear'}</button>${ck && html`<span className="hf-score"><bdi dir="ltr">${good} / ${pts.length}</bdi></span>`}</div></div>`;
  }

  const EX = { W: [0, 0, 5, 3], a: [-1, 0], b: [4, 5] }, Q2 = { W: [2, 2, 5, 4], a: [1, 1], b: [3, 5] }, Q3 = { W: [3, 3, 6, 5], a: [4, 1], b: [8, 6] }, SL = [-3, 1, 2, 6];

  H.chapters.cg[7] = {
    title: '2D Viewing and Clipping', kicker: 'Chapter 7', run: 'what fits in the window',
    ar: { title: 'العرض والقص في 2D', kicker: 'الفصل 7', run: 'اللي جوه الـ window بس' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Code, UL, Grow, Gap, Go } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 7), arQ = ((window.AR && window.AR.cg && window.AR.cg.lectures && window.AR.cg.lectures[7]) || {}).quiz || [];
      const get = (re, own) => { const i = lec.quiz.findIndex(x => !!x.src === !own && re.test(strip(x.q))), q = lec.quiz[i]; return q ? [Object.assign({}, q, { o: q.o.map(o => [o[0], noref(o[1])]) }), arQ[i] && arQ[i].map(noref)] : null; };   // the doctors' questions have a source
      const mq = (id, re) => { const g = get(re); return g && html`<${MCQ} id=${id} q=${g[0]} why=${g[1]} />`; };
      const rq = (id, cols, own, ...res) => html`<${Rapid} id=${id} cols=${cols} qs=${res.map(r => get(r, own)).filter(Boolean)} />`;
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<p className="hf-p small">${X(en, ar)}</p>`;
      const ex = (tt, lines, k) => html`<${Ex} t=${tt} k=${k}>${lines}</${Ex}>`;
      const exam = (el, title) => html`<${Box} kind="exam" title=${title}>${el}</${Box}>`;
      const ours = t('Practice questions', 'أسئلة تدريب'), b = bd, cs = (W, p) => code(W, p).join('');
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('You take a photo of a street from your window. A bus is half in the picture. What does the camera do with the other half? And who decides how big the photo is on your phone?', 'بتصور الشارع من الشباك، والأتوبيس نصه بس اللي داخل الصورة. الكاميرا بتعمل إيه في النص التاني؟ ومين بيحدد حجم الصورة على الموبايل؟')}</${Box}>
          <${P} small=${true}>${X('Two jobs. <b>Clipping</b> throws away what is outside the frame. The <b>viewing transformation</b> puts the frame on the screen. That is the whole chapter. (Our analogy.)', 'دول شغلتين. الـ <b>clipping</b> بيرمي اللي بره الكادر. والـ <b>viewing transformation</b> بيحط الكادر على الشاشة. وده الفصل كله. (تشبيه من عندنا.)')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('A slip in the slides, corrected, or a small addition of ours.', 'غلطة في الـ slides واتصلّحت، أو إضافة صغيرة من عندنا.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('You need Lecture 5: scale and translation matrices.', 'محتاج من اللي فات: مصفوفات الـ scale والـ translation.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">7</span><span className="t">${A ? html`الفصل السابع<br/>العرض والقص` : html`Chapter seven<br/>Viewing and clipping`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('What Fits in the Window', 'اللي جوه الـ window بس')}</${H1}></div>
          <${Talk} who="dev">${X('My city is 3 km wide. My screen is 800 pixels wide. Now what?', 'المدينة بتاعتي عرضها 3 كيلو، والشاشة 800 بكسل. أعمل إيه؟')}</${Talk}>
          <${Talk} who="cam" flip=${true}>${X('Choose a rectangle of the city. I <b>clip</b> the rest and <b>map</b> your rectangle to the screen.', 'اختار مستطيل من المدينة. أنا <b>هقص</b> الباقي <b>وأنقل</b> المستطيل للشاشة.')}</${Talk}>
          <${P} small=${true}>${X('We will clip <b>points</b>, <b>lines</b> and <b>polygons</b>. (The outline also promises OpenGL, but no slide shows any. The code here is the slides\' pseudo code.)', 'هنقص <b>نقط</b> و <b>خطوط</b> و <b>مضلعات</b>. (الـ outline واعد بـ OpenGL بس مفيش slide فيها كود منه. الكود هنا هو الـ pseudo code بتاع الـ slides.)')}</${P}>
          <${Hand} arrow="right">${t('One clipping line came in all four finals we have!', 'فيه خط واحد للقص جه في الأربع فاينالات اللي عندنا!')}</${Hand}>`),

        page(html`
          <${H1}>${t('The viewing transformation', 'الـ viewing transformation')}</${H1}>
          <${Def}>${X('Displaying a picture means mapping its points and lines from <b>picture coordinates</b> to the <b>device coordinates</b> where it is displayed. In short: it <b>maps coordinates from one coordinate system to another</b>.', 'عشان نعرض صورة بننقل نقطها وخطوطها من <b>إحداثيات الصورة</b> لـ <b>إحداثيات الجهاز</b> (device coordinates). باختصار: <b>بينقل الإحداثيات من نظام لنظام تاني</b>.')}</${Def}>
          <${Svg} h=${118} label="A window in the world is displayed in a viewport on the screen"><path d="M6 100L34 56L58 84L86 34L128 100Z" className="l" /><rect x="50" y="26" width="56" height="50" className="w" style=${{ fill: 'none' }} /><text x="66" y="116" textAnchor="middle" className="g">world</text><text x="78" y="20" textAnchor="middle" className="b">window</text>
            <path d="M136 54H176M168 47l9 7l-9 7" className="a" /><rect x="188" y="8" width="126" height="92" rx="6" className="a" /><rect x="222" y="30" width="72" height="56" className="w" /><text x="258" y="24" textAnchor="middle" className="b">viewport</text><text x="250" y="116" textAnchor="middle" className="g">screen</text></${Svg}>
          <${TB} cols="auto 1fr" rows=${[['window', t('the part of the <b>world</b> we choose to show, in world coordinates', 'الجزء اللي اخترناه من الـ <b>world</b>، بإحداثيات الـ world')], ['viewport', t('the region of the <b>screen</b> where that part is displayed, in device coordinates', 'المكان على <b>الشاشة</b> اللي بيظهر فيه الجزء ده، بإحداثيات الجهاز')]]} />
          <${Hand}>${t('Window: what. Viewport: where.', 'الـ window: إيه. والـ viewport: فين.')}</${Hand}>`, t('Window and viewport', 'الـ window والـ viewport')),

        page(html`
          <${H1}>${t('Three coordinate systems', 'تلات أنظمة إحداثيات')}</${H1}>
          <${P} small=${true}>${X('<b>Why more than one?</b> The programmer wants units that fit the <b>application</b>. Every visual device has its <b>own</b> specific coordinates.', '<b>ليه أكتر من واحد؟</b> المبرمج عايز وحدات تناسب <b>التطبيق</b>، وكل جهاز عرض ليه إحداثيات <b>خاصة بيه</b>.')}</${P}>
          <${TB} head=${true} cols="1fr 1.6fr" rows=${[[t('System', 'النظام'), t('What it is', 'هو إيه')], [t('World', 'World') + '<br/>' + t('any units', 'أي وحدات'), t('Lets the user set any dimension without being forced by any output device', 'بيخليك تحط أي أبعاد من غير ما أي جهاز يجبرك')], ['NDC<br/>' + b('-1..1'), t('Normalized device coordinates: used before the final conversion to the device, so the graphics can match any output device', 'اسمه normalized device coordinates: مرحلة قبل التحويل الأخير، عشان الرسم يناسب أي جهاز')], [t('Device', 'Device') + '<br/>' + b('(0,0)..'), t('The coordinates of the specific device, from (0,0) to (Xmax, Ymax)', 'إحداثيات الجهاز نفسه، من ' + b('(0,0)') + ' لـ ' + b('(Xmax, Ymax)'))]]} />
          <${Hand}>${t('The order: World, NDC, Screen.', 'الترتيب: World وبعده NDC وبعده Screen.')}</${Hand}>`, t('Coordinate systems', 'أنظمة الإحداثيات')),

        page(html`
          <${H2}>${t('World space and screen space', 'الـ world space والـ screen space')}</${H2}>
          ${ex(t('World space', 'الـ world space'), [t('The <b>natural coordinate system for the problem in hand</b>. It does not depend on screen or window sizes.', 'النظام <b>الطبيعي للمسألة نفسها</b>، ومش مربوط بحجم شاشة ولا window.'), t('The slide\'s bicycle: 2 m by 1.25 m. In metres, not pixels.', 'مثال الـ slide عجلة مقاسها 2 متر في 1.25 متر. بالمتر مش بالبكسل.'), t('<b>Object space</b>, where the application model is defined, is this same system.', 'الـ <b>object space</b> اللي بنعرف فيه الـ model هو نفس النظام ده.')], true)}
          ${ex(t('Screen space', 'الـ screen space'), [t('Where we ultimately display images. <b>Pixels are addressed</b> in it. It depends on:', 'اللي بنعرض عليه في الآخر، و <b>البكسلات بتتحدد بيه</b>. وبيعتمد على:')])}
          <${OL} items=${[t('the <b>resolution</b> of the display (pixels in x and y)', 'الـ <b>resolution</b> يعني عدد البكسلات في x و y'), t('the <b>size of the window</b> that displays our graphics', '<b>حجم الـ window</b> اللي بنعرض فيها'), t('the window <b>aspect ratio</b> = width / height', 'الـ <b>aspect ratio</b> يعني العرض على الارتفاع')]} />
          <${P} small=${true}>${X('800 by 600 pixels: aspect ratio 800/600 = <b>1.33</b>.', 'شاشة 800 في 600: الـ aspect ratio هو ' + b('800/600 = 1.33') + '.')}</${P}>`),

        page(html`${exam(mq('q-vp', /^What is a viewport/))}
          <${P} small=${true}>${X('Do not pick "a window": in this lecture the two words mean different rectangles.', 'أوعى تختار اللي فيه كلمة window: في المحاضرة دي كل كلمة مستطيل مختلف.')}</${P}>`),

        page(html`${exam(mq('q-obj', /^The object space or the space/))}
          <${Hand}>${t('Object space = world coordinates.', 'الـ object space هو نفسه الـ world.')}</${Hand}>`),

        page(html`
          <${H2}>${t('NDC: the space in the middle', 'الـ NDC: المرحلة اللي في النص')}</${H2}>
          <${Def}>${X('An intermediate "<b>rendering space</b>" between world and screen. It is similar to screen space, but <b>without any hardware display dependencies</b>.', 'مرحلة في النص بين الـ world والشاشة (rendering space). شبه الـ screen space بس <b>من غير أي اعتماد على جهاز العرض</b>.')}</${Def}>
          <${Box} kind="watch">${S('Two ranges are printed. The <b>definition</b> slide says <b>0 to 1</b>. All the <b>mapping</b> slides use <b>-1 to 1</b>. Calculate with -1 to 1, and mention 0 to 1 if you are asked for the definition.', 'فيه مدى مكتوب بطريقتين. slide <b>التعريف</b> بتقول <b>من 0 لـ 1</b>. وكل slides <b>القوانين</b> من <b>' + b('-1') + ' لـ ' + b('1') + '</b>. احسب بالتانية، واذكر الأولى لو سألك عن التعريف.')}</${Box}>
          <${Talk} who="dev">${X('Why not jump from the world straight to pixels?', 'ليه منروحش من الـ world للبكسلات على طول؟')}</${Talk}>
          <${Talk} who="cam" flip=${true}>${X('With NDC only the <b>last step</b> knows the screen. New screen? Change only that step.', 'مع الـ NDC <b>آخر خطوة</b> بس هي اللي عارفة الشاشة. الشاشة اتغيرت؟ غيّر الخطوة دي بس.')}</${Talk}>`),

        page(html`
          <${H1}>${t('World to NDC', 'من الـ world للـ NDC')}</${H1}>
          <${P} small=${true}>${X('Just a <b>scale</b> and an <b>offset</b>. The left edge w.l goes to -1, the right edge w.r goes to 1.', 'مجرد <b>scale</b> وبعده <b>إزاحة</b>. الحد الشمال w.l بيروح لـ ' + b('-1') + ' واليمين w.r بيروح لـ ' + b('1') + '.')}</${P}>
          ${ex(t('Scale, then translate', 'نضرب وبعدين نزود'), ["<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><msub><mi>s</mi><mi>x</mi></msub><msub><mi>X</mi><mi>w</mi></msub><mo>+</mo><msub><mi>d</mi><mi>x</mi></msub><mo>=</mo><msub><mi>X</mi><mrow><mi>N</mi><mi>D</mi></mrow></msub></mrow></math>", "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><msub><mi>s</mi><mi>y</mi></msub><msub><mi>Y</mi><mi>w</mi></msub><mo>+</mo><msub><mi>d</mi><mi>y</mi></msub><mo>=</mo><msub><mi>Y</mi><mrow><mi>N</mi><mi>D</mi></mrow></msub></mrow></math>"])}
          ${ex(t('Write it for the two edges', 'نكتبها عند الحدين'), ["<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><msub><mi>s</mi><mi>x</mi></msub><mspace width=\"0.1667em\"></mspace><mi>w</mi><mi>.</mi><mi>l</mi><mo>+</mo><msub><mi>d</mi><mi>x</mi></msub><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>1</mn></mrow></math>", "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><msub><mi>s</mi><mi>x</mi></msub><mspace width=\"0.1667em\"></mspace><mi>w</mi><mi>.</mi><mi>r</mi><mo>+</mo><msub><mi>d</mi><mi>x</mi></msub><mo>=</mo><mn>1</mn></mrow></math>"])}
          ${ex(t('Subtract and solve', 'نطرح ونحل'), ["<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><msub><mi>s</mi><mi>x</mi></msub><mo>=</mo><mfrac><mn>2</mn><mrow><mi>w</mi><mi>.</mi><mi>r</mi><mo>−</mo><mi>w</mi><mi>.</mi><mi>l</mi></mrow></mfrac></mrow></math>", "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><msub><mi>d</mi><mi>x</mi></msub><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mfrac><mrow><mi>w</mi><mi>.</mi><mi>r</mi><mo>+</mo><mi>w</mi><mi>.</mi><mi>l</mi></mrow><mrow><mi>w</mi><mi>.</mi><mi>r</mi><mo>−</mo><mi>w</mi><mi>.</mi><mi>l</mi></mrow></mfrac></mrow></math>"], true)}
          <${Hand}>${t('2 because NDC is 2 wide: from -1 to 1.', 'الـ 2 لأن عرض الـ NDC اتنين.')}</${Hand}>`, t('The mapping', 'التحويل')),

        page(html`
          <${H2}>${t('The same in y, then one matrix', 'نفس الكلام في y، وبعدها مصفوفة')}</${H2}>
          ${ex(t('With bottom and top ‡', 'بالحد اللي تحت واللي فوق ‡'), ["<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><msub><mi>s</mi><mi>y</mi></msub><mo>=</mo><mfrac><mn>2</mn><mrow><mi>w</mi><mi>.</mi><mi>t</mi><mo>−</mo><mi>w</mi><mi>.</mi><mi>b</mi></mrow></mfrac></mrow></math>", "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><msub><mi>d</mi><mi>y</mi></msub><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mfrac><mrow><mi>w</mi><mi>.</mi><mi>t</mi><mo>+</mo><mi>w</mi><mi>.</mi><mi>b</mi></mrow><mrow><mi>w</mi><mi>.</mi><mi>t</mi><mo>−</mo><mi>w</mi><mi>.</mi><mi>b</mi></mrow></mfrac></mrow></math>"])}
          <${P} small=${true}>${X('‡ The slide says "solving for Sx and dx" here too. It means Sy and dy.', '‡ الـ slide كاتبة هنا كمان Sx و dx، والمقصود Sy و dy.')}</${P}>
          <${P} small=${true}>${X('The mapping is linear, so one matrix multiplication does it:', 'التحويل linear، فبنكتبه بضرب مصفوفة واحدة:')}${X("<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">[</mo><mtable><mtr><mtd style=\"padding-left:0em;padding-right:0em;\"><mi>x</mi></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:0em;\"><mi>y</mi></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:0em;\"><mn>1</mn></mtd></mtr></mtable><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">]</mo></mrow><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">[</mo><mtable><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><msub><mi>s</mi><mi>x</mi></msub></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><msub><mi>d</mi><mi>x</mi></msub></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><msub><mi>s</mi><mi>y</mi></msub></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><msub><mi>d</mi><mi>y</mi></msub></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>1</mn></mtd></mtr></mtable><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">]</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">[</mo><mtable><mtr><mtd style=\"padding-left:0em;padding-right:0em;\"><msub><mi>x</mi><mi>w</mi></msub></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:0em;\"><msub><mi>y</mi><mi>w</mi></msub></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:0em;\"><mn>1</mn></mtd></mtr></mtable><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">]</mo></mrow></mrow></math>", "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">[</mo><mtable><mtr><mtd style=\"padding-left:0em;padding-right:0em;\"><mi>x</mi></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:0em;\"><mi>y</mi></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:0em;\"><mn>1</mn></mtd></mtr></mtable><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">]</mo></mrow><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">[</mo><mtable><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><msub><mi>s</mi><mi>x</mi></msub></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><msub><mi>d</mi><mi>x</mi></msub></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><msub><mi>s</mi><mi>y</mi></msub></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><msub><mi>d</mi><mi>y</mi></msub></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:5.9776pt;\"><mn>0</mn></mtd><mtd style=\"padding-left:5.9776pt;padding-right:0em;\"><mn>1</mn></mtd></mtr></mtable><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">]</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">[</mo><mtable><mtr><mtd style=\"padding-left:0em;padding-right:0em;\"><msub><mi>x</mi><mi>w</mi></msub></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:0em;\"><msub><mi>y</mi><mi>w</mi></msub></mtd></mtr><mtr><mtd style=\"padding-left:0em;padding-right:0em;\"><mn>1</mn></mtd></mtr></mtable><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">]</mo></mrow></mrow></math>")}</${P}>
          <${Hand}>${t('Scale on the diagonal, offset in the last column.', 'الـ scale على القطر، والإزاحة في آخر عمود.')}</${Hand}>`),

        page(html`
          <${H2}>${t('NDC to screen', 'من الـ NDC للشاشة')}</${H2}>
          <${P} small=${true}>${X('Now -1 goes to Dxmin, and 1 goes to Dxmin + width:', 'دلوقتي ' + b('-1') + ' بتروح لـ Dxmin، و 1 بتروح لـ Dxmin زائد العرض:')}</${P}>
          ${ex(null, ["<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><msub><mi>s</mi><mi>x</mi></msub><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>1</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>+</mo><msub><mi>d</mi><mi>x</mi></msub><mo>=</mo><msub><mi>D</mi><mrow><mi>x</mi><mi>m</mi><mi>i</mi><mi>n</mi></mrow></msub></mrow></math>", "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><msub><mi>s</mi><mi>x</mi></msub><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>+</mo><msub><mi>d</mi><mi>x</mi></msub><mo>=</mo><msub><mi>D</mi><mrow><mi>x</mi><mi>m</mi><mi>i</mi><mi>n</mi></mrow></msub><mo>+</mo><mi>w</mi><mi>i</mi><mi>d</mi><mi>t</mi><mi>h</mi></mrow></math>"])}
          ${ex(t('Solution', 'الحل'), ["<span class=\"mw mw-d\"><math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><msub><mi>s</mi><mi>x</mi></msub></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mfrac><mrow><mi>w</mi><mi>i</mi><mi>d</mi><mi>t</mi><mi>h</mi></mrow><mn>2</mn></mfrac></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mspace width=\"1em\"></mspace><msub><mi>d</mi><mi>x</mi></msub></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mfrac><mrow><mi>w</mi><mi>i</mi><mi>d</mi><mi>t</mi><mi>h</mi></mrow><mn>2</mn></mfrac><mo>+</mo><msub><mi>D</mi><mrow><mi>x</mi><mi>m</mi><mi>i</mi><mi>n</mi></mrow></msub></mstyle></math></span>", "<span class=\"mw mw-d\"><math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><msub><mi>s</mi><mi>y</mi></msub></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mfrac><mrow><mi>h</mi><mi>e</mi><mi>i</mi><mi>g</mi><mi>h</mi><mi>t</mi></mrow><mn>2</mn></mfrac></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mspace width=\"1em\"></mspace><msub><mi>d</mi><mi>y</mi></msub></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mfrac><mrow><mi>h</mi><mi>e</mi><mi>i</mi><mi>g</mi><mi>h</mi><mi>t</mi></mrow><mn>2</mn></mfrac><mo>+</mo><msub><mi>D</mi><mrow><mi>y</mi><mi>m</mi><mi>i</mi><mi>n</mi></mrow></msub></mstyle></math></span>"], true)}
          <${P} small=${true}>${X('The matrix slide writes ' + "<math><mrow><msub><mi>d</mi><mi>x</mi></msub><mo>=</mo><mfrac><mrow><msub><mi>D</mi><mrow><mi>x</mi><mi>m</mi><mi>a</mi><mi>x</mi></mrow></msub><mo>+</mo><msub><mi>D</mi><mrow><mi>x</mi><mi>m</mi><mi>i</mi><mi>n</mi></mrow></msub></mrow><mn>2</mn></mfrac></mrow></math>" + '. <b>Same number</b>, because Dxmax = Dxmin + width.', 'في slide المصفوفة مكتوبة ' + "<math><mrow><msub><mi>d</mi><mi>x</mi></msub><mo>=</mo><mfrac><mrow><msub><mi>D</mi><mrow><mi>x</mi><mi>m</mi><mi>a</mi><mi>x</mi></mrow></msub><mo>+</mo><msub><mi>D</mi><mrow><mi>x</mi><mi>m</mi><mi>i</mi><mi>n</mi></mrow></msub></mrow><mn>2</mn></mfrac></mrow></math>" + '، ودي <b>نفس القيمة</b> لأن أكبر x هي أقل x زائد العرض.')}</${P}>
          <${P} small=${true}>${X('‡ The course book sets this step up backwards (screen to -1 and 1), but the results it prints are right for NDC to screen.', '‡ كتاب المادة كاتب معادلات الخطوة دي بالعكس، بس النتايج اللي مطلعها صح للتحويل من الـ NDC للشاشة.')}</${P}>`),

        page(html`
          <${H2}>${t('Shortcut: window to viewport', 'الطريق المختصر: من window لـ viewport')}</${H2}>
          <${P} small=${true}>${X('The course book also goes there directly. Window (WXmin, WXmax, WYmin, WYmax), viewport (VXmin, VXmax, VYmin, VYmax):', 'كتاب المادة كمان بيروح على طول، بحدود الـ window الأربعة وحدود الـ viewport الأربعة:')}</${P}>
          ${ex(null, ["<span class=\"mw mw-d\"><math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><msub><mi>V</mi><mi>X</mi></msub></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mfrac><mrow><mi>V</mi><msub><mi>X</mi><mrow><mi>m</mi><mi>a</mi><mi>x</mi></mrow></msub><mo>−</mo><mi>V</mi><msub><mi>X</mi><mrow><mi>m</mi><mi>i</mi><mi>n</mi></mrow></msub></mrow><mrow><mi>W</mi><msub><mi>X</mi><mrow><mi>m</mi><mi>a</mi><mi>x</mi></mrow></msub><mo>−</mo><mi>W</mi><msub><mi>X</mi><mrow><mi>m</mi><mi>i</mi><mi>n</mi></mrow></msub></mrow></mfrac><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msub><mi>W</mi><mi>X</mi></msub><mo>−</mo><mi>W</mi><msub><mi>X</mi><mrow><mi>m</mi><mi>i</mi><mi>n</mi></mrow></msub><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>+</mo><mi>V</mi><msub><mi>X</mi><mrow><mi>m</mi><mi>i</mi><mi>n</mi></mrow></msub></mstyle></math></span>", "<span class=\"mw mw-d\"><math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><msub><mi>V</mi><mi>Y</mi></msub></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mfrac><mrow><mi>V</mi><msub><mi>Y</mi><mrow><mi>m</mi><mi>a</mi><mi>x</mi></mrow></msub><mo>−</mo><mi>V</mi><msub><mi>Y</mi><mrow><mi>m</mi><mi>i</mi><mi>n</mi></mrow></msub></mrow><mrow><mi>W</mi><msub><mi>Y</mi><mrow><mi>m</mi><mi>a</mi><mi>x</mi></mrow></msub><mo>−</mo><mi>W</mi><msub><mi>Y</mi><mrow><mi>m</mi><mi>i</mi><mi>n</mi></mrow></msub></mrow></mfrac><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msub><mi>W</mi><mi>Y</mi></msub><mo>−</mo><mi>W</mi><msub><mi>Y</mi><mrow><mi>m</mi><mi>i</mi><mi>n</mi></mrow></msub><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>+</mo><mi>V</mi><msub><mi>Y</mi><mrow><mi>m</mi><mi>i</mi><mi>n</mi></mrow></msub></mstyle></math></span>"], true)}
          <${OL} items=${A ? ['بعد النقطة عن <b>شمال الـ window</b>.', 'نضربه في الـ <b>scale</b>: عرض الـ viewport على عرض الـ window.', 'نزود <b>شمال الـ viewport</b>.'] : ['Distance from the <b>left edge of the window</b>.', 'Times the <b>scale</b>: viewport width over window width.', 'Plus the <b>left edge of the viewport</b>.']} />
          <${Hand}>${t('Subtract, scale, add. The same in y.', 'اطرح، اضرب، زوّد. ونفس الكلام في y.')}</${Hand}>`),

        page(html`
          <${H2}>${t('The book\'s example', 'مثال الكتاب')}</${H2}>
          <${TB} head=${true} ltr=${true} cols="1.2fr 1fr 1fr" rows=${[['', 'x', 'y'], ['window', '2 to 4', '3 to 5'], ['viewport', '20 to 50', '20 to 25'], ['point', '2.5', '3.5']]} />
          ${ex(t('Directly', 'على طول'), ["<span class=\"mw mw-d\"><math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><msub><mi>V</mi><mi>X</mi></msub></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mfrac><mrow><mn>50</mn><mo>−</mo><mn>20</mn></mrow><mrow><mn>4</mn><mo>−</mo><mn>2</mn></mrow></mfrac><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>2.5</mn><mo>−</mo><mn>2</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>+</mo><mn>20</mn></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mn>27.5</mn></mstyle></math></span>", "<span class=\"mw mw-d\"><math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><msub><mi>V</mi><mi>Y</mi></msub></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mfrac><mrow><mn>25</mn><mo>−</mo><mn>20</mn></mrow><mrow><mn>5</mn><mo>−</mo><mn>3</mn></mrow></mfrac><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>3.5</mn><mo>−</mo><mn>3</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>+</mo><mn>20</mn></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mn>21.25</mn></mstyle></math></span>"], true)}
          <${P} small=${true}>${X('The point on the screen is <b>(27.5, 21.25)</b>. ‡ The book\'s table prints VXmin = 20 twice; the second is VYmin.', 'النقطة على الشاشة <b>' + b('(27.5, 21.25)') + '</b>. ‡ جدول الكتاب كاتب VXmin مرتين، والتانية VYmin.')}</${P}>
          <${Hand}>${t('Next page: the long way. Same answer?', 'الصفحة الجاية: الطريق الطويل. هيطلع نفس الناتج؟')}</${Hand}>`),

        page(html`
          <${H2}>${t('The same point through NDC', 'نفس النقطة عن طريق الـ NDC')}</${H2}>
          ${ex(t('Through NDC: x', 'عن طريق الـ NDC في x'), ["<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><msub><mi>s</mi><mi>x</mi></msub><mo>=</mo><mstyle displaystyle=\"false\" scriptlevel=\"0\"><mfrac><mn>2</mn><mn>2</mn></mfrac></mstyle><mo>=</mo><mn>1</mn><mo separator=\"true\">,</mo><mtext> </mtext><msub><mi>d</mi><mi>x</mi></msub><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mstyle displaystyle=\"false\" scriptlevel=\"0\"><mfrac><mn>6</mn><mn>2</mn></mfrac></mstyle><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>3</mn></mrow></math>", "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mn>2.5</mn><mo>−</mo><mn>3</mn><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>0.5</mn></mrow></math>", "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mn>15</mn><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>0.5</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>+</mo><mn>35</mn><mo>=</mo><mn>27.5</mn></mrow></math>"])}
          ${ex(t('Through NDC: y', 'عن طريق الـ NDC في y'), ["<span class=\"mw mw-d\"><math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><msub><mi>s</mi><mi>y</mi></msub></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mn>1</mn><mo separator=\"true\">,</mo><mtext> </mtext><msub><mi>d</mi><mi>y</mi></msub></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mstyle displaystyle=\"false\" scriptlevel=\"0\"><mfrac><mn>8</mn><mn>2</mn></mfrac></mstyle></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>4</mn><mo separator=\"true\">,</mo><mtext> </mtext><mn>3.5</mn><mo>−</mo><mn>4</mn></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>0.5</mn></mstyle></math></span>", "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mn>2.5</mn><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>0.5</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>+</mo><mn>22.5</mn><mo>=</mo><mn>21.25</mn></mrow></math>"])}
          <${P} small=${true}>${X('In NDC the point is (-0.5, -0.5): a quarter of the way in both directions. Both ways give <b>(27.5, 21.25)</b>.', 'في الـ NDC النقطة هي ' + b('(-0.5, -0.5)') + '، يعني عند ربع المسافة في الاتجاهين. والطريقتين طلعوا <b>' + b('(27.5, 21.25)') + '</b>.')}</${P}>
          <${Talk} who="cam">${X('Where 35 comes from: width/2 + Dxmin = 15 + 20. And 22.5 = 2.5 + 20.', 'رقم 35 جه منين؟ نص العرض زائد أقل x يعني ' + b('15 + 20') + '. و 22.5 هي ' + b('2.5 + 20') + '.')}</${Talk}>`),

        page(html`<${Fig} name="cg-7-map" head=${t('Move the point in all three systems', 'حرّك النقطة في التلات أنظمة')} />`),

        page(html`<${Box} kind="exam" title=${ours}>${rq('o-map', 4, true, /^The world window goes from x = 0/, /^A screen region starts at/, /^A window has x from 10 to 30/)}</${Box}>`),

        page(html`
          <${H1}>${t('Clipping', 'الـ clipping')}</${H1}>
          <${Def}>${X('<b>Clipping</b> refers to the <b>removal of part of a scene</b>. A rectangular window is specified, and only the part of the object that lies <b>inside the window</b> is drawn.', 'الـ <b>clipping</b> هو <b>إزالة جزء من المشهد</b>. بنحدد window مستطيلة، واللي بيترسم بس هو الجزء اللي <b>جوه الـ window</b>.')}</${Def}>
          <${P} small=${true}>${X('Three kinds: <b>(1)</b> point clipping, <b>(2)</b> line clipping, <b>(3)</b> polygon clipping.', 'أنواعه تلاتة: قص <b>نقطة</b>، وقص <b>خط</b>، وقص <b>مضلع</b>.')}</${P}>
          <${Svg} h=${126} label="A window with points, a line and a triangle; only the inside parts are kept"><rect x="80" y="22" width="150" height="82" className="w" /><path d="M36 92L276 34" className="l" /><path d="M80 81.4L230 45.1" className="v" /><circle cx="128" cy="42" r="5" fill="var(--ok)" /><circle cx="48" cy="38" r="5" fill="none" stroke="var(--hf-red)" strokeWidth="2" /><text x="230" y="16" textAnchor="middle" className="g">(xmax, ymax)</text><text x="80" y="121" textAnchor="middle" className="g">(xmin, ymin)</text></${Svg}>
          <${Hand}>${t('Two corners are enough to define the window.', 'ركنين بس كفاية يحددوا الـ window.')}</${Hand}>`, t('Clipping a point', 'قص النقطة')),

        page(html`${exam(mq('q-clip', /^Which of the following is defined as the process of elimination/))}
          <${Hand}>${t('Asked in three finals.', 'جه في 3 فاينالات.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Point clipping', 'قص النقطة')}</${H2}>
          <${P} small=${true}>${X('The window is a rectangle in standard position. We <b>save</b> the point P = (x, y) for display if', 'الـ window مستطيل في الوضع العادي. <b>بنسيب</b> النقطة ونعرضها لو')}</${P}>
          ${ex(null, ["<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><msub><mi>x</mi><mrow><mi>m</mi><mi>i</mi><mi>n</mi></mrow></msub><mo>≤</mo><mi>x</mi><mo>≤</mo><msub><mi>x</mi><mrow><mi>m</mi><mi>a</mi><mi>x</mi></mrow></msub></mrow></math>", "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><msub><mi>y</mi><mrow><mi>m</mi><mi>i</mi><mi>n</mi></mrow></msub><mo>≤</mo><mi>y</mi><mo>≤</mo><msub><mi>y</mi><mrow><mi>m</mi><mi>a</mi><mi>x</mi></mrow></msub></mrow></math>"], true)}
          <${P} small=${true}>${X('If <b>any one of the 4 inequalities</b> is not satisfied, the point is <b>clipped</b> (removed).', 'لو <b>أي واحدة من الـ 4 متباينات</b> مش متحققة، النقطة <b>بتتشال</b>.')}</${P}>
          ${ex(t('Window: x from 0 to 5, y from 0 to 3', 'الـ window: x من 0 لـ 5 و y من 0 لـ 3'), [t('(2, 3) <b>stays</b>. It is on the top border, and ≤ allows that.', 'النقطة ' + b('(2, 3)') + ' <b>بتفضل</b>. هي على الحد، والمتباينة فيها يساوي.'), t('(4, 5) is <b>clipped</b>: 5 is greater than 3, although its x is fine.', 'النقطة ' + b('(4, 5)') + ' <b>بتتشال</b>: الـ y أكبر من 3 حتى لو الـ x تمام.')])}
          <${Box} kind="watch">${S('The <b>border counts as inside</b>. This will matter for every code below.', '<b>الحد نفسه محسوب جوه</b>. ودي هتفرق في كل الأكواد الجاية.')}</${Box}>`),

        page(html`<${Fig} name="cg-7-point" head=${t('Is the point saved or clipped?', 'النقطة بتفضل ولا بتتشال؟')} />`),

        page(html`
          <${Box} kind="watch" title=${t('A question with a problem', 'سؤال فيه مشكلة')}>
            ${S('Finals 2023/2024 and summer 2023/2024: "For a point to be clipped, which of the following conditions must be satisfied by the point?"', 'فاينال 2023/2024 وصيفي 2023/2024:<span class="ltr">"For a point to be clipped, which of the following conditions must be satisfied by the point?"</span>')}
          </${Box}>
          <${TB} ltr=${true} cols="auto 1fr" rows=${[['A', 'ywmin &lt; y &lt; ywmax'], ['B', 'ywmin &gt; y &gt; ywmax'], ['C', 'ywmin = y = ywmax'], ['D', 'xwmin &lt; x &lt; xwmax']]} />
          <${P} small=${true}>${X('<b>A</b> is the y half of the condition and <b>D</b> is the x half. The slide needs <b>both</b>, so the question has no single full answer. We mark <b>A</b>, with this remark.', 'الاختيار <b>A</b> هو نص الشرط بتاع y، و <b>D</b> هو نص الشرط بتاع x. والـ slide محتاجة <b>الاتنين</b>، فالسؤال ملوش إجابة واحدة كاملة. إحنا معلمين على <b>A</b> مع الملاحظة دي.')}</${P}>
          <${P} small=${true}>${X('"Clipped" here is meant as "passes the clipping test". Strictly, a clipped point is one that is <b>removed</b>.', 'كلمة clipped هنا مقصود بيها إن النقطة عدت الاختبار. إنما بالمعنى الدقيق النقطة الـ clipped هي اللي <b>اتشالت</b>.')}</${P}>`),

        page(html`
          <${H1}>${t('Now a whole line', 'دلوقتي خط كامل')}</${H1}>
          <${P} small=${true}>${X('So far we assumed that all primitives (lines, triangles, polygons) lie entirely within the viewport. In general that is <b>not true</b>.', 'لحد دلوقتي كنا فاكرين إن كل الخطوط والمثلثات والمضلعات جوه الـ viewport بالكامل. وده <b>مش بيحصل</b> دايما.')}</${P}>
          <${Def}>${X('Clipping = <b>analytically calculating</b> the portions of primitives within the viewport.', 'الـ clipping هو إننا <b>نحسب بالمعادلات</b> الأجزاء اللي جوه الـ viewport.')}</${Def}>
          <${H2}>${t('Why clip?', 'ليه بنقص؟')}</${H2}>
          <${OL} items=${A ? ['غلط نعمل rasterize لبكسلات بره حدود الـ <b>frame buffer</b>.', 'مش عايزين <b>نضيع وقت</b> في scan conversion لبكسلات بره الـ window. وممكن تبقى <b>مليارات</b> لو الجسم قريب قوي.'] : ['It is a bad idea to rasterize outside the <b>frame buffer</b> bounds.', 'Do not <b>waste time</b> scan converting pixels outside the window. There could be <b>billions</b> of them for very close objects.']} />
          <${Talk} who="mem">${X('Write to a pixel at x = -40 and you write somewhere that is not mine.', 'لو كتبت في بكسل مكانه سالب، يبقى بتكتب في حتة مش بتاعتي أصلا.')}</${Talk}>`, t('Clipping a line', 'قص الخط')),

        page(html`
          <${H2}>${t('Two easy cases, one hard', 'حالتين سهلين وواحدة صعبة')}</${H2}>
          <${Svg} h=${142} label="Three lines: one inside, one completely above, one crossing the window"><rect x="90" y="44" width="140" height="70" className="w" /><path d="M10 44H310M10 114H310M90 6V138M230 6V138" className="e" /><path d="M112 96L196 62" className="v" /><path d="M120 14L270 30" className="x" /><path d="M46 130L170 26" className="l" /><text x="200" y="80" className="b">1</text><text x="276" y="28" className="r">2</text><text x="34" y="128">3</text></${Svg}>
          <${TB} cols="auto 1fr" rows=${[[t('1 Accept', '1 نقبل'), t('Both ends inside <b>all</b> edges: draw the whole segment. No clipping.', 'الطرفين جوه <b>كل</b> الحدود: نرسم الخط كله من غير قص.')], [t('2 Reject', '2 نرفض'), t('Both ends on the wrong side of the <b>same</b> edge: draw nothing.', 'الطرفين بره <b>نفس</b> الحد: مش بنرسم حاجة.')], [t('3 Split', '3 نقسم'), t('Otherwise split the line at a window edge, until each piece is an easy case.', 'غير كده بنقسم الخط عند حد من الحدود لحد ما نوصل لحالة سهلة.')]]} />
          <${Box} kind="watch">${S('Both ends outside is <b>not</b> enough to reject. Line 3 is outside two <b>different</b> edges.', 'الطرفين بره <b>مش كفاية</b> عشان نرفض. الخط 3 طرفينه بره حدين <b>مختلفين</b>.')}</${Box}>`),

        page(html`
          <${Fireside} sub=${t('Tonight: two ways to clip a line', 'الليلة: طريقتين لقص الخط')} />
          <${Chat} names=${[t('Solving equations', 'حل المعادلات'), 'Cohen-Sutherland']} lines=${A ? [
            [0, 'بحل معادلة الخط مع معادلة كل حد، والحل هو التقاطع.'], [1, 'كل حد؟ المستطيل ليه 4 حدود.'], [0, 'شغل كتير، معترف.'], [1, 'أنا ببص على كودين الأول. ساعات مش بحسب أي تقاطع.'], [0, 'ولو الخط معدي على الحد؟'], [1, 'الكود بيقولي أنهي حد، وبحسب تقاطع واحد في المرة.'], [0, 'ومين بييجي في الامتحان؟'], [1, 'أنا.']]
            : [[0, 'I solve the line F(x, y) = 0 with each edge Fi(x, y) = 0. The roots are the shared pixels.'], [1, 'Each edge? There are four.'], [0, 'So much work, I admit.'], [1, 'I look at two codes first. Sometimes I compute no intersection at all.'], [0, 'And if the line crosses an edge?'], [1, 'The code tells me which edge. One intersection at a time.'], [0, 'Who is in the exams?'], [1, 'Me.']]} />`),

        page(html`
          <${H1}>${t('Nine regions, four bits', '9 مناطق و4 bits')}</${H1}>
          <${P} small=${true}>${X('Extend the four window edges: the plane falls into <b>9 regions</b>, the window and its 8 surrounding regions. Nine regions need <b>4 bits</b>. Each endpoint gets the code of its region.', 'لو مدينا حدود الـ window الأربعة، المستوى بيتقسم <b>9 مناطق</b>: الـ window و8 حواليها. والتسعة محتاجين <b>4 bits</b>. وكل طرف بياخد كود المنطقة بتاعته.')}</${P}>
          <div className="hf-cg7-map hf-in">${[[-1, 6], [1, 6], [9, 6], [-1, 1], [1, 1], [9, 1], [-1, -1], [1, -1], [9, -1]].map((p, i) => html`<span key=${i} className=${i === 4 ? 'w' : ''}>${cs(EX.W, p)}</span>`)}</div>
          <${TB} ltr=${true} head=${true} cols="repeat(4, 1fr)" rows=${[['T', 'B', 'R', 'L'], ['above', 'below', 'right', 'left']]} />
          <${P} small=${true}>${X('The bit is <b>1</b> when the point is outside on that side, otherwise 0. So 1010 is above <b>and</b> right.', 'الـ bit بـ <b>1</b> لو النقطة بره من الناحية دي، وغير كده 0. يعني ' + b('1010') + ' فوق <b>و</b> يمين.')}</${P}>
          <${Hand}>${t('Top, Bottom, Right, Left. Always this order.', 'فوق، تحت، يمين، شمال. الترتيب ده دايما.')}</${Hand}>`, t('Region codes', 'أكواد المناطق')),

        page(html`
          <${H2}>${t('How a program finds the code', 'البرنامج بيجيب الكود إزاي؟')}</${H2}>
          <${P} small=${true}>${X('The <b>sign function</b>: take a difference. <b>Negative gives 1</b>; zero or positive gives 0.', 'بالـ <b>sign function</b>: نجيب الفرق. <b>السالب بـ 1</b>، والصفر أو الموجب بـ 0.')}</${P}>
          ${ex(null, ["<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>T</mi><mo lspace=\"0.2222em\" rspace=\"0.2222em\">:</mo><mtext> </mtext><msub><mi>y</mi><mrow><mi>m</mi><mi>a</mi><mi>x</mi></mrow></msub><mo>−</mo><mi>y</mi><mspace width=\"2em\"></mspace><mi>B</mi><mo lspace=\"0.2222em\" rspace=\"0.2222em\">:</mo><mtext> </mtext><mi>y</mi><mo>−</mo><msub><mi>y</mi><mrow><mi>m</mi><mi>i</mi><mi>n</mi></mrow></msub></mrow></math>", "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>R</mi><mo lspace=\"0.2222em\" rspace=\"0.2222em\">:</mo><mtext> </mtext><msub><mi>x</mi><mrow><mi>m</mi><mi>a</mi><mi>x</mi></mrow></msub><mo>−</mo><mi>x</mi><mspace width=\"2em\"></mspace><mi>L</mi><mo lspace=\"0.2222em\" rspace=\"0.2222em\">:</mo><mtext> </mtext><mi>x</mi><mo>−</mo><msub><mi>x</mi><mrow><mi>m</mi><mi>i</mi><mi>n</mi></mrow></msub></mrow></math>"], true)}
          <${UL} items=${A ? ['الكود ' + b('0000') + ' يعني النقطة <b>جوه</b>، والنقطة اللي على الحد كمان كودها ' + b('0000') + '.', '<b>أي bit بـ 1</b> يعني النقطة <b>بره</b> الـ window.', 'مستحيل T و B مع بعض، ولا R و L مع بعض. فبيظهر <b>9 أكواد بس من 16</b> ‡.'] : ['0000 means <b>inside</b>. A point on the border also gets 0000.', '<b>Any nonzero bit</b> means the point is <b>outside</b> the clipping window.', 'T and B cannot both be 1, and R and L cannot both be 1. So only <b>9 of the 16</b> codes appear ‡.']} />
          <${Box} kind="brain">${S('Can a point ever get the code 1100?', 'ممكن نقطة تاخد الكود ' + b('1100') + '؟')}<${Reveal} id="r-1100">${S('No. It would be above and below the window at the same time.', 'لأ. معناه إنها فوق وتحت الـ window في نفس الوقت.')}</${Reveal}></${Box}>`),

        page(html`<${Fig} name="cg-7-codes" head=${t('Walk through the nine regions', 'اتمشى في التسع مناطق')} />`),

        page(html`
          <${Box} kind="pencil">
            ${S('Window <b>(0, 0) to (5, 3)</b>. Tap the bits to write the code of each point.', 'الـ window من <b>' + b('(0, 0)') + ' لـ ' + b('(5, 3)') + '</b>. دوس على الـ bits واكتب كود كل نقطة.')}
            <${Gap} h=${6} /><${Coder} id="x-code" W=${EX.W} pts=${[[-1, 0], [4, 5], [7, 5], [2, -1], [-2, -3], [5, 3]]} /></${Box}>
          <${Hand}>${t('The last one is a trap!', 'آخر واحدة فخ!')}</${Hand}>`),

        page(html`
          <${Box} kind="watch" title=${t('Two confusing details', 'حاجتين بيلخبطوا')}>
            ${S('<b>1.</b> One slide says "first bit: left, second: right, third: below, fourth: above" and calls the codes LRBT. It counts from the <b>right</b> end of T B R L. All tables and examples write T first: do the same.', '<b>الأولى:</b> فيه slide بتقول إن أول bit هي left وبتسمي الكود LRBT. دي بتعد من <b>اليمين</b>. كل الجداول والأمثلة بتكتب T الأول، فامشي على كده.')}
            ${S('<b>2.</b> Sheet 5 prints "L = 1 for any region on the right". It must be <b>left</b> ‡.', '<b>التانية:</b> شيت 5 كاتب إن L بـ 1 على اليمين، والصح <b>الشمال</b> ‡.')}</${Box}>
          ${exam(rq('q-nz', 2, false, /^If the region code of a point has a nonzero bit/), t('From Sheet 5', 'من شيت 5'))}`),

        page(html`
          <${H1}>${t('The Cohen-Sutherland algorithm', 'خوارزمية Cohen-Sutherland')}</${H1}>
          <${TB} cols="auto 1fr" rows=${[[t('Step 1', 'خطوة 1'), t('Compute the 4-bit outcode of each endpoint.', 'نحسب الكود بتاع كل طرف.')],
            [t('Step 2', 'خطوة 2'), t('<b>code1 OR code2 = 0000</b>: trivially visible. Pass the endpoints to the draw routine.', 'لو الـ <b>OR</b> بينهم ' + b('0000') + ': الخط ظاهر كله، نقبله ونرسمه.')],
            [t('Step 3', 'خطوة 3'), t('<b>code1 AND code2 ≠ 0000</b>: trivially invisible. Reject the entire line.', 'لو الـ <b>AND</b> بينهم مش ' + b('0000') + ': الخط مش ظاهر، نرفضه كله.')],
            [t('Step 4', 'خطوة 4'), t('Otherwise it is <b>indeterminate</b>: clip an outside endpoint against one edge.', 'غير كده الحالة <b>مش محسومة</b>: نقص طرف بره مع حد واحد.')],
            [t('Step 5', 'خطوة 5'), t('Replace the endpoint, <b>recode it</b>, go back to step 2.', 'نحط النقطة الجديدة مكانه، <b>ونحسب كودها</b>، ونرجع لخطوة 2.')]]} />
          <${P} small=${true}>${X('<b>Why AND?</b> It keeps a 1 only where <b>both</b> codes have a 1: both ends are outside the same edge.', '<b>ليه AND؟</b> لأنها بتسيب 1 بس لو <b>الكودين</b> فيهم 1 في نفس المكان: يعني الطرفين بره نفس الحد.')}</${P}>
          <${Hand}>${t('OR for accept. AND for reject.', 'الـ OR للقبول، والـ AND للرفض.')}</${Hand}>`, t('Cohen-Sutherland', 'خوارزمية Cohen-Sutherland')),

        page(html`
          <${H2}>${t('Step 4: which edge, what to calculate?', 'خطوة 4: أنهي حد ونحسب إيه؟')}</${H2}>
          <${P} small=${true}>${X('Take the endpoint that is <b>outside</b>. Read its code from <b>left to right</b>. Clip at the <b>first 1</b>.', 'خد الطرف اللي <b>بره</b>. اقرا الكود من <b>الشمال لليمين</b>. وقص عند <b>أول 1</b>.')}</${P}>
          <${TB} head=${true} ltr=${true} cols="auto 1fr 1fr" rows=${[[t('Bit', 'Bit'), t('We know', 'معروف'), t('We find', 'نحسب')], ['T', 'y = ymax', 'x'], ['B', 'y = ymin', 'x'], ['R', 'x = xmax', 'y'], ['L', 'x = xmin', 'y']]} />
          ${ex(t('From the line equation', 'من معادلة الخط'), ["<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>m</mi><mo>=</mo><mfrac><mrow><msub><mi>y</mi><mn>1</mn></msub><mo>−</mo><msub><mi>y</mi><mn>0</mn></msub></mrow><mrow><msub><mi>x</mi><mn>1</mn></msub><mo>−</mo><msub><mi>x</mi><mn>0</mn></msub></mrow></mfrac></mrow></math>", "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>y</mi><mo>−</mo><msub><mi>y</mi><mn>0</mn></msub><mo>=</mo><mi>m</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>x</mi><mo>−</mo><msub><mi>x</mi><mn>0</mn></msub><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>"], false)}
          ${ex(t('T or B: find x. R or L: find y', 'في T و B نحسب x، وفي R و L نحسب y'), ["<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>x</mi><mo>=</mo><msub><mi>x</mi><mn>0</mn></msub><mo>+</mo><mfrac><mrow><mi>y</mi><mo>−</mo><msub><mi>y</mi><mn>0</mn></msub></mrow><mi>m</mi></mfrac></mrow></math>", "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>y</mi><mo>=</mo><msub><mi>y</mi><mn>0</mn></msub><mo>+</mo><mi>m</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>x</mi><mo>−</mo><msub><mi>x</mi><mn>0</mn></msub><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>"], true)}
`),

        page(html`
          <${H2}>${t('The flowchart', 'الـ flowchart')}</${H2}>
          <div className="hf-cg7-fl hf-in">
            <div className="bx">${X('Find the codes of P1 and P2', 'نحسب كود P1 و P2')}</div><div className="aw">↓</div>
            <div className="rw"><div className="bx q">${X('OR = 0000?', 'الـ OR أصفار؟')}</div><div className="aw">${t('yes →', 'أيوه ←')}</div><div className="bx ok">${X('Accept, next line', 'نقبل، الخط اللي بعده')}</div></div><div className="aw">${t('no ↓', 'لأ ↓')}</div>
            <div className="rw"><div className="bx q">${X('AND = 0000?', 'الـ AND أصفار؟')}</div><div className="aw">${t('no →', 'لأ ←')}</div><div className="bx no">${X('Reject, next line', 'نرفض، الخط اللي بعده')}</div></div><div className="aw">${t('yes ↓', 'أيوه ↓')}</div>
            <div className="bx">${X('Extract the nonzero bits from left to right (T, B, R, L) and clip', 'ناخد الـ bits اللي بـ 1 من الشمال لليمين (T, B, R, L) ونقص')}</div><div className="aw">↓</div>
            <div className="bx">${X('Recode the clipped point', 'نحسب كود النقطة الجديدة')}</div><div className="aw">${t('↺ back to the OR test', '↺ نرجع لسؤال الـ OR')}</div></div>
          <${Box} kind="watch">${S('OR = 0000 means accept. AND = 0000 only means "not rejected yet".', 'الـ OR أصفار يعني نقبل. إنما الـ AND أصفار معناها بس إنه لسه ما اترفضش.')}</${Box}>`),

        page(html`
          <${H2}>${t('The pseudo code (1)', 'الـ pseudo code (الجزء الأول)')}</${H2}>
          <${Code} lines=${['Input:  x0, y0, x1, y1', 'Output: x0, y0, x1, y1', '', 'repeat', '  Check for trivial reject', '    or accept', '  Pick the point outside', '    the rectangle', '  if TOP', '    x = x0 + (x1-x0)', '        *(ymax-y0)/(y1-y0)', '    y = ymax', '  else if BOTTOM', '    x = x0 + (x1-x0)', '        *(ymin-y0)/(y1-y0)', '    y = ymin']} />
          <${P} small=${true}>${X('Same formula: (x1-x0)/(y1-y0) is 1/m. The input is the segment, the output is the part that is left.', 'نفس القانون: الكسر اللي في الكود هو مقلوب الميل. الـ input هو الخط والـ output هو الجزء اللي فضل.')}</${P}>`),

        page(html`
          <${H2}>${t('The pseudo code (2)', 'الـ pseudo code (الجزء التاني)')}</${H2}>
          <${Code} lines=${['  else if RIGHT', '    y = y0 + (y1-y0)', '        *(xmax-x0)/(x1-x0)', '    x = xmax', '  else if LEFT', '    y = y0 + (y1-y0)', '        *(xmin-x0)/(x1-x0)', '    x = xmin', '  end all ifs', 'until done']} />
          <${Box} kind="watch" title=${t('Slide slips ‡', 'غلطات في الـ slides ‡')}>
            ${S('The explanation takes P0 as the outside point, then says "read P1\'s code". Read the code of the point that is <b>outside</b>.', 'الشرح بيقول إن P0 هي اللي بره وبعدين يقول اقرا كود P1. الصح نقرا كود النقطة <b>اللي بره</b>.')}
            ${S('The short algorithm sheet writes "C0/C1 = 0000" and "C0/C1 ≠ 0000" without the words: the first is <b>OR</b>, the second is <b>AND</b>.', 'ورقة الخوارزميات ناسية الكلمتين: الشرط الأول <b>OR</b> والتاني <b>AND</b>.')}</${Box}>`),

        page(html`
          <${Box} kind="pencil">${S('Two codes, one decision. <b>A</b> accept, <b>R</b> reject, <b>C</b> clip.', 'كودين وقرار واحد: <b>A</b> نقبل، <b>R</b> نرفض، <b>C</b> نقص.')}
            <${Gap} h=${4} /><${Sort} id="x-dec" bins=${[['A', t('accept', 'نقبل')], ['R', t('reject', 'نرفض')], ['C', t('clip', 'نقص')]]} items=${[['0000', '0000'], ['0001', '1000'], ['1001', '1000'], ['0000', '0010'], ['0101', '0001'], ['0100', '1010'], ['0110', '0010'], ['1000', '0100']].map(([p, q]) => { const c = [...p].map(Number), d = [...q].map(Number); return [b(p + ' , ' + q), !any(or(c, d)) ? 0 : any(and(c, d)) ? 1 : 2]; })} /></${Box}>`),

        page(html`
          <${H1}>${t('The line of all four finals', 'خط الأربع فاينالات')}</${H1}>
          <${Box} kind="exam" title=${t('Finals 2022/23 to 2025/26, 4 to 5 marks', 'فاينالات من 2022/23 لـ 2025/26، من 4 لـ 5 درجات')}>
            <p className="hf-p small" dir="ltr" style=${{ textAlign: 'left' }}>A window is defined as x = 0, y = 0, x = 5 and y = 3. Find the visible portions of line joining point P1(-1,0) and point P2(4,5).</p></${Box}>
          <${Pic} W=${EX.W} a=${EX.a} b=${EX.b} names=${['P1', 'P2']} h=${122} only=${true} label="The exam window and the line from (-1, 0) to (4, 5)" />
          ${ex(t('1. Codes', '1. الأكواد'), [t('P1: x = -1 is less than 0, left: <b>' + cs(EX.W, EX.a) + '</b>', 'النقطة P1 على الشمال: <b>' + b(cs(EX.W, EX.a)) + '</b>'), t('P2: y = 5 is greater than 3, above: <b>' + cs(EX.W, EX.b) + '</b>', 'النقطة P2 فوق: <b>' + b(cs(EX.W, EX.b)) + '</b>')], true)}
          ${ex(t('2. Tests', '2. الاختبارين'), [t('OR = ' + or(code(EX.W, EX.a), code(EX.W, EX.b)).join('') + ': no trivial accept.', 'الـ OR طلع ' + b(or(code(EX.W, EX.a), code(EX.W, EX.b)).join('')) + ': مش مقبول على طول.'), t('AND = ' + and(code(EX.W, EX.a), code(EX.W, EX.b)).join('') + ': no trivial reject. <b>Clip.</b>', 'الـ AND طلع ' + b(and(code(EX.W, EX.a), code(EX.W, EX.b)).join('')) + ': مش مرفوض. <b>نقص.</b>')])}`, t('The exam question', 'سؤال الامتحان')),

        page(html`
          ${ex(t('3. Slope', '3. الميل'), ["<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>m</mi><mo>=</mo><mfrac><mrow><mn>5</mn><mo>−</mo><mn>0</mn></mrow><mrow><mn>4</mn><mo>−</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>1</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></mfrac><mo>=</mo><mn>1</mn></mrow></math>"])}
          ${ex(t('4. Clip P1: bit L, so x = 0', '4. نقص P1 مع الشمال'), ["<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>y</mi><mo>=</mo><mn>0</mn><mo>+</mo><mn>1</mn><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0</mn><mo>−</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>1</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mn>1</mn></mrow></math>", t('New point (0, 1), code 0000.', 'النقطة الجديدة ' + b('(0, 1)') + ' وكودها أصفار.')], true)}
          ${ex(t('5. Clip P2: bit T, so y = 3', '5. نقص P2 مع فوق'), ["<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>x</mi><mo>=</mo><mn>4</mn><mo>+</mo><mfrac><mrow><mn>3</mn><mo>−</mo><mn>5</mn></mrow><mn>1</mn></mfrac><mo>=</mo><mn>2</mn></mrow></math>", t('New point (2, 3), code 0000.', 'النقطة الجديدة ' + b('(2, 3)') + ' وكودها أصفار.')], true)}
          ${ex(t('6. Test again', '6. نختبر تاني'), [t('OR = 0000, accept. <b>Visible: from (0, 1) to (2, 3).</b>', 'الـ OR أصفار، نقبل. <b>الجزء الظاهر من ' + b('(0, 1)') + ' لـ ' + b('(2, 3)') + '</b>.')])}
          <${P} small=${true}>${X('<b>Quick check:</b> both points satisfy y = x + 1 and lie on the border. In the exam, <b>draw</b> the window and the line too.', '<b>مراجعة سريعة:</b> النقطتين بيحققوا ' + b('y = x + 1') + ' والاتنين على حدود الـ window. وفي الامتحان <b>ارسم</b> الـ window والخط كمان.')}</${P}>`),

        page(html`<${Fig} name="cg-7-cohen" head=${t('The explorer: exam, sheet, slide, your line', 'جرّب: الامتحان والشيت والـ slide وخطك')} />`),

        page(html`
          <${Box} kind="exam" title=${t('Final 2023/2024, 5 marks', 'فاينال 2023/2024، 5 درجات')}>
            <p className="hf-p small" dir="ltr" style=${{ textAlign: 'left' }}>Describe the Cohen Sutherland algorithm for clipping line in 2D coordinates system.</p></${Box}>
          <${Reveal} id="r-desc" label=${t('Show the model answer', 'ورّيني الإجابة')}><${OL} items=${A ? ['حدود الـ window بتقسم المستوى <b>9 مناطق</b>، وكل طرف بياخد كود <b>4 bits</b> بترتيب T B R L. وجوه الـ window الكود ' + b('0000') + '.', 'لو الـ <b>OR</b> أصفار نقبل ونرسم الخط كله.', 'لو الـ <b>AND</b> مش أصفار نرفض ومش بنرسم حاجة.', 'غير كده ناخد طرف بره، ونقرا الكود من الشمال لليمين، وعند أول 1 نحسب التقاطع:<span class="ltr">T, B: x = x0 + (y - y0)/m</span><span class="ltr">R, L: y = y0 + m(x - x0)</span>', 'نحط التقاطع مكان الطرف، نحسب كوده، ونرجع لاختبار الـ OR لحد ما الخط يتقبل أو يترفض.'] : ['The window edges divide the plane into <b>9 regions</b>. Each endpoint gets a <b>4-bit code</b> T B R L (above, below, right, left). Inside: 0000.', '<b>code1 OR code2 = 0000</b>: accept, draw the whole line.', '<b>code1 AND code2 ≠ 0000</b>: reject, draw nothing.', 'Otherwise take an endpoint that is outside and read its code from left to right. At the first 1 find the intersection:<br/>T (ymax), B (ymin): x = x0 + (y - y0)/m<br/>R (xmax), L (xmin): y = y0 + m(x - x0)', 'Put the intersection in place of the endpoint, find its new code, and go back to the OR test until the line is accepted or rejected.']} /></${Reveal}>
          <${P} small=${true}>${X('Add the 3 by 3 picture of the codes: it is worth more than a paragraph. (Our advice.)', 'ارسم كمان مربع الأكواد 3 في 3، أحسن من فقرة كلام. (نصيحة من عندنا.)')}</${P}>`),

        page(html`
          <${H1}>${t('Sheet 5: two clips for one end', 'شيت 5: قص مرتين لنفس الطرف')}</${H1}>
          <${P} small=${true}>${X('<b>Q2.</b> Window (2, 2) to (5, 4), A = (1, 1), B = (3, 5). (a) Find the codes with the sign function.', '<b>سؤال 2:</b> الـ window من ' + b('(2, 2)') + ' لـ ' + b('(5, 4)') + '، و ' + b('A = (1, 1)') + ' و ' + b('B = (3, 5)') + '. الأول هات الأكواد بالـ sign function.')}</${P}>
          <${TB} head=${true} ltr=${true} cols="auto 1fr 1fr" rows=${[['', 'A = (1, 1)', 'B = (3, 5)'], ...['T: 4 - y', 'B: y - 2', 'R: 5 - x', 'L: x - 2'].map((n, i) => { const d = p => [4 - p[1], p[1] - 2, 5 - p[0], p[0] - 2][i]; return [n, d(Q2.a) + ' → <b>&nbsp;' + code(Q2.W, Q2.a)[i] + '</b>', d(Q2.b) + ' → <b>&nbsp;' + code(Q2.W, Q2.b)[i] + '</b>']; }), ['code', '<b>' + cs(Q2.W, Q2.a) + '</b>', '<b>' + cs(Q2.W, Q2.b) + '</b>']]} />
          <${Pic} W=${Q2.W} a=${Q2.a} b=${Q2.b} names=${['A', 'B']} h=${118} label="Sheet 5 question 2: the window (2, 2) to (5, 4) and the line AB" />
          <${P} small=${true}>${X('A is below <b>and</b> left: two bits are 1.', 'النقطة A تحت <b>و</b> شمال: فيها اتنين 1.')}</${P}>`, t('Sheet 5', 'شيت 5')),

        page(html`
          <${H2}>${t('Q2 b: clip AB', 'سؤال 2 ب: قص AB')}</${H2}>
          <${P} small=${true}>${X('OR = 1101, AND = 0000: clip. m = (5 - 1)/(3 - 1) = 2.', 'الـ OR هو ' + b('1101') + ' والـ AND أصفار: نقص. والميل 2.')}</${P}>
          ${ex(t('A: the first 1 is the bottom bit, so y = 2', 'النقطة A، أول 1 هو تحت'), ["<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>x</mi><mo>=</mo><mn>1</mn><mo>+</mo><mfrac><mrow><mn>2</mn><mo>−</mo><mn>1</mn></mrow><mn>2</mn></mfrac><mo>=</mo><mn>1.5</mn></mrow></math>", t('(1.5, 2), new code 0001: <b>still outside!</b>', 'بقت ' + b('(1.5, 2)') + ' وكودها ' + b('0001') + ': <b>لسه بره!</b>')], true)}
          ${ex(t('A again: now the left bit, so x = 2', 'النقطة A تاني، دلوقتي الشمال'), ["<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>y</mi><mo>=</mo><mn>1</mn><mo>+</mo><mn>2</mn><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>2</mn><mo>−</mo><mn>1</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mn>3</mn></mrow></math>", t('(2, 3), code 0000.', 'بقت ' + b('(2, 3)') + ' وكودها أصفار.')], true)}
          ${ex(t('B: the top bit, so y = 4', 'النقطة B مع فوق'), ["<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>x</mi><mo>=</mo><mn>1</mn><mo>+</mo><mfrac><mrow><mn>4</mn><mo>−</mo><mn>1</mn></mrow><mn>2</mn></mfrac><mo>=</mo><mn>2.5</mn></mrow></math>", t('(2.5, 4), code 0000.', 'بقت ' + b('(2.5, 4)') + ' وكودها أصفار.')], true)}
          <${P} small=${true}>${X('<b>Visible: (2, 3) to (2.5, 4).</b> Any point of the line works as (x0, y0): here we used A.', '<b>الجزء الظاهر من ' + b('(2, 3)') + ' لـ ' + b('(2.5, 4)') + '</b>. وأي نقطة على الخط تنفع تكون البداية في القانون، وإحنا استخدمنا A.')}</${P}>`),


        page(html`${exam(rq('q-s2', [4, 2], false, /^Window \(xmin, ymin\) = \(2, 2\)/, /^Window \(2, 2\) to \(5, 4\)\. Clip the line AB/), t('From Sheet 5', 'من شيت 5'))}`),

        page(html`
          <${H2}>${t('Q3 a and b: read the codes', 'سؤال 3 أ و ب: اقرا الأكواد')}</${H2}>
          <${Svg} h=${132} label="Point X above the window, line AB inside, line KL on the left"><rect x="118" y="42" width="120" height="52" className="w" /><path d="M20 42H306M20 94H306M118 6V128M238 6V128" className="e" /><circle cx="178" cy="22" r="5" fill="var(--hf-red)" /><text x="190" y="24">X</text><path d="M142 82L212 56" className="v" /><text x="136" y="78" textAnchor="end">A</text><text x="218" y="62">B</text><path d="M52 114L74 22" className="x" /><text x="42" y="122" textAnchor="end">K</text><text x="82" y="24">L</text></${Svg}>
          <${TB} head=${true} cols="auto auto 1fr" rows=${[[t('What', 'إيه'), t('Codes', 'الكود'), t('So', 'يبقى')], ['X', b('1000'), t('a nonzero bit: <b>outside</b>', 'فيه bit بـ 1: <b>بره</b>')], ['AB', b('0000') + '<br/>' + b('0000'), t('OR = 0000: <b>totally visible</b>', 'الـ OR أصفار: <b>ظاهر كله</b>')], ['KL', b('0101') + '<br/>' + b('1001'), t('AND = 0001, not zero: <b>totally invisible</b>', 'الـ AND طلع ' + b('0001') + ': <b>مش ظاهر خالص</b>')]]} />
          <${P} small=${true}>${X('K is below left, L is above left. The common 1 is the <b>L</b> bit: both ends are left of the window.', 'النقطة K تحت شمال، و L فوق شمال. الـ 1 المشترك هو بتاع <b>الشمال</b>: الطرفين على شمال الـ window.')}</${P}>`),

        page(html`${exam(mq('q-kl', /^In the figure of Sheet 5, K lies/), t('From Sheet 5', 'من شيت 5'))}`),

        page(html`
          <${H2}>${t('Q3 c: the line EI', 'سؤال 3 ج: الخط EI')}</${H2}>
          <${P} small=${true}>${X('Window (3, 3) to (6, 5), E = (4, 1), I = (8, 6). Codes 0100 and 1010. OR = 1110, AND = 0000. m = 5/4 = 1.25.', 'الـ window من ' + b('(3, 3)') + ' لـ ' + b('(6, 5)') + '، و ' + b('E = (4, 1)') + ' و ' + b('I = (8, 6)') + '. الأكواد ' + b('0100') + ' و ' + b('1010') + ' والـ AND أصفار. والميل 1.25.')}</${P}>
          <${Pic} W=${Q3.W} a=${Q3.a} b=${Q3.b} names=${['E', 'I']} h=${132} label="Sheet 5 question 3: window (3, 3) to (6, 5) and the line EI" />
          ${ex(t('Three clips', 'قص 3 مرات'), [t('E, B bit: x = 4 + 2/1.25 = 5.6<br/>(5.6, 3), code 0000', 'الطرف E مع تحت: ' + b('x = 4 + 2/1.25 = 5.6') + '<br/>بقى ' + b('(5.6, 3)') + ' وكوده أصفار'), t('I, T bit first: x = 4 + 4/1.25 = 7.2<br/>(7.2, 5), code 0010: <b>still outside</b>', 'الطرف I مع فوق: ' + b('x = 4 + 4/1.25 = 7.2') + '<br/>بقى ' + b('(7.2, 5)') + ' وكوده ' + b('0010') + ': <b>لسه بره</b>'), t('I, then R bit: y = 1 + 1.25(6 - 4) = 3.5<br/>(6, 3.5), code 0000', 'وبعدها مع اليمين: ' + b('y = 1 + 1.25(6 - 4) = 3.5') + '<br/>بقى ' + b('(6, 3.5)') + ' وكوده أصفار')], true)}
          <${P} small=${true}>${X('<b>Visible: (5.6, 3) to (6, 3.5).</b> A very short piece!', '<b>الجزء الظاهر من ' + b('(5.6, 3)') + ' لـ ' + b('(6, 3.5)') + '</b>. حتة صغيرة خالص!')}</${P}>`),

        page(html`${exam(rq('q-ei', 2, false, /^Window \(3, 3\) to \(6, 5\)\. Which part of the line EI/), t('From Sheet 5', 'من شيت 5'))}
          <${Box} kind="watch">${S('An endpoint with <b>two</b> 1 bits <b>may need two clips</b>. That is why every new point must be recoded.', 'الطرف اللي كوده فيه <b>اتنين</b> 1 <b>ممكن يحتاج قص مرتين</b>. عشان كده لازم نحسب الكود من جديد كل مرة.')}</${Box}>`),

        page(html`
          <${H1}>${t('Four lines, four categories', 'أربع خطوط، وكل واحد نوعه إيه؟')}</${H1}>
          <${P} small=${true}>${X('Slide example: lower left corner (-3, 1), upper right corner printed "(92, 6)". Find the category of each line.', 'مثال الـ slides: الركن اللي تحت ' + b('(-3, 1)') + ' واللي فوق مطبوع ' + b('(92, 6)') + '. هات نوع كل خط.')}</${P}>
          <${TB} ltr=${true} head=${true} cols="1.35fr .85fr .85fr .85fr .9fr" rows=${[A ? ['الخط', 'الأكواد', 'OR', 'AND', 'النوع'] : ['Line', 'Codes', 'OR', 'AND', 'Type'], ...[['ab', [-4, 2], [-1, 7]], ['ed', [-1, 5], [3, 8]], ['ef', [-2, 3], [1, 2]], ['hj', [-4, 7], [-2, 10]]].map(([n, p, q]) => { const c = code(SL, p), d = code(SL, q), o = or(c, d), a = and(c, d); return ['<span><b>' + n + '</b> (' + p + ')<br/>(' + q + ')</span>', c.join('') + '<br/>' + d.join(''), o.join(''), a.join(''), !any(o) ? t('Accept', 'نقبل') : any(a) ? t('Reject', 'نرفض') : t('Clip', 'نقص')]; })]} />
          <${P} small=${true}>${X('The slide fills only the rows of ab and ed. We completed ef and hj.', 'الـ slide حالة صفين ab و ed بس، وإحنا كملنا ef و hj.')}</${P}>`, t('Four categories', 'تصنيف الخطوط')),

        page(html`
          <${Box} kind="watch" title=${t('The misprint ‡', 'الغلطة المطبعية ‡')}>${S('The slide gives (3, 8) the code <b>1010</b>: right of the window. That needs xmax smaller than 3. So the corner must be <b>(2, 6)</b>: the "9" is a slip for "(". With 92 the code would be 1000. The categories and visible parts stay the same.', 'الـ slide مدية ' + b('(3, 8)') + ' كود <b>' + b('1010') + '</b> يعني على اليمين، وده محتاج xmax أقل من 3. فالركن المقصود <b>' + b('(2, 6)') + '</b>. لو كان 92 الكود هيبقى ' + b('1000') + '. والنوع والجزء الظاهر مش بيتغيروا.')}</${Box}>
          ${ex(t('ab: m = 5/3', 'الخط ab وميله ' + b('5/3')), ["<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>x</mi><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>3</mn><mo lspace=\"0.2222em\" rspace=\"0.2222em\">:</mo><mtext> </mtext><mi>y</mi><mo>=</mo><mn>2</mn><mo>+</mo><mstyle displaystyle=\"false\" scriptlevel=\"0\"><mfrac><mn>5</mn><mn>3</mn></mfrac></mstyle><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mn>3.67</mn></mrow></math>", "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>y</mi><mo>=</mo><mn>6</mn><mo lspace=\"0.2222em\" rspace=\"0.2222em\">:</mo><mtext> </mtext><mi>x</mi><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>4</mn><mo>+</mo><mfrac><mn>4</mn><mrow><mn>5</mn><mi>/</mi><mn>3</mn></mrow></mfrac><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>1.6</mn></mrow></math>", t('Visible: (-3, 3.67) to (-1.6, 6).', 'الجزء الظاهر من ' + b('(-3, 3.67)') + ' لـ ' + b('(-1.6, 6)') + '.')], true)}
          ${ex(t('ed: m = 3/4, (-1, 5) is inside', 'الخط ed وميله ' + b('3/4') + ' وأوله جوه'), ["<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>y</mi><mo>=</mo><mn>6</mn><mo lspace=\"0.2222em\" rspace=\"0.2222em\">:</mo><mtext> </mtext><mi>x</mi><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>1</mn><mo>+</mo><mfrac><mn>1</mn><mrow><mn>3</mn><mi>/</mi><mn>4</mn></mrow></mfrac><mo>=</mo><mn>0.33</mn></mrow></math>", t('New code 0000. Visible: (-1, 5) to (0.33, 6).', 'الكود الجديد أصفار. الجزء الظاهر من ' + b('(-1, 5)') + ' لـ ' + b('(0.33, 6)') + '.')], true)}`),

        page(html`${exam(mq('q-ab', /^Window with lower left corner \(-3, 1\)/))}`),

        page(html`
          <${H2}>${t('Rejected late ‡', 'خط اترفض متأخر ‡')}</${H2}>
          <${P} small=${true}>${X('Window (0, 0) to (5, 3), line (-2, 2) to (2, 6). Codes 0001 and 1000: AND = 0000, so we clip.', 'الـ window من ' + b('(0, 0)') + ' لـ ' + b('(5, 3)') + ' والخط من ' + b('(-2, 2)') + ' لـ ' + b('(2, 6)') + '. الـ AND أصفار، يبقى نقص.')}</${P}>
          <${Pic} W=${EX.W} a=${[-2, 2]} b=${[2, 6]} names=${['P1', 'P2']} h=${124} label="A line that passes the corner of the window without entering it" />
          <${Cuts} W=${EX.W} a=${[-2, 2]} b=${[2, 6]} names=${['P1', 'P2']} />
          <${P} small=${true}>${X('Now both ends have T = 1. AND = <b>1000</b>: reject. The line passes the corner without entering.', 'دلوقتي الطرفين فوق، والـ AND بقى <b>' + b('1000') + '</b>: نرفض. الخط عدّى جنب الركن من غير ما يدخل.')}</${P}>
          <${Box} kind="watch">${S('AND = 0000 at the start does <b>not</b> promise a visible part.', 'الـ AND لو أصفار في الأول <b>مش ضمان</b> إن فيه جزء ظاهر.')}</${Box}>`),

        page(html`<${Dumb} qa=${A ? [['ينفع أبدأ بـ P2 قبل P1؟', 'أيوه. أي طرف بره ينفع، والناتج واحد. بس اكتب إنت شغال على مين.'], ['ليه الكود بيتقرا من الشمال لليمين؟', 'ده الترتيب اللي في الـ slides: فوق، تحت، يمين، شمال. لو غيرته هتعدي على نقط تانية في النص بس الناتج الأخير نفسه.'], ['ممكن أقص كام مرة بالكتير؟', 'كل طرف فيه بالكتير اتنين 1، يعني 4 مرات للخط كله ‡.'], ['لو الخط رأسي والميل مش موجود؟', 'الـ x ثابتة، فمع فوق أو تحت الـ x الجديدة هي هي ‡.']] : [['Can I start with P2 instead of P1?', 'Yes. Any endpoint that is outside will do, and the answer is the same. Just say which one you clip.'], ['Why read the code from left to right?', 'It is the order of the slides: top, bottom, right, left. Another order visits other points on the way, but the final part is the same.'], ['How many clips can one line need?', 'Each end has at most two 1 bits, so at most 4 for the whole line ‡.'], ['What if the line is vertical and m does not exist?', 'Then x never changes: at the top or bottom edge the new x is the old x ‡.']]} />`),

        page(html`
          <${H1}>${t('Clipping a polygon', 'قص المضلع')}</${H1}>
          <${P} small=${true}>${X('Polygon clipping differs from line clipping in several respects:', 'قص المضلع بيختلف عن قص الخط في 3 حاجات:')}</${P}>
          <${OL} items=${A ? ['الـ <b>input</b> مضلع، وبنشوفه ببساطة كـ <b>list of vertices</b>.', 'الـ <b>output</b> مضلع <b>واحد أو أكتر</b>.', 'ممكن يطلع <b>vertices مش على أي ضلع</b> من المضلع الأصلي.'] : ['The <b>input</b> to the clipper is a polygon, viewed for simplicity as a <b>list of vertices</b>.', 'The <b>output</b> is <b>one or more</b> polygons.', 'It may <b>generate vertices that do not lie on any of the edges</b> of the original polygon.']} />
          <${Svg} h=${140} label="A triangle that covers a corner of the window: the corner becomes a new vertex"><rect x="90" y="22" width="150" height="96" className="w" /><path d="M150 60L300 40L236 140Z" className="l" /><path d="M150 60L240 48L240 118L212.4 118Z" className="p" /><circle cx="240" cy="118" r="6" fill="var(--hf-red)" /><text x="250" y="134" className="r o">new</text></${Svg}>
          <${P} small=${true}>${X('The red vertex is a <b>corner of the window</b>. So it is <b>not just clipping all the boundary lines</b>: we may have to add new segments along the window edges.', 'النقطة الحمرا دي <b>ركن الـ window</b>. عشان كده <b>مينفعش نقص كل ضلع لوحده وخلاص</b>، لازم أحيانا نضيف خطوط جديدة على حدود الـ window.')}</${P}>`, t('Polygon clipping', 'قص المضلع')),

        page(html`
          <${H2}>${t('What happens to a triangle?', 'المثلث بيحصله إيه؟')}</${H2}>
          <${P} small=${true}>${X('It can stay a triangle, become a quadrilateral, a 5-gon... at most <b>seven</b> sides: its own 3 plus one new side for each of the 4 window edges.', 'ممكن يفضل مثلث أو يبقى رباعي أو خماسي، وأقصى حاجة <b>7 أضلاع</b>: التلاتة بتوعه وضلع جديد مع كل حد من الأربعة.')}</${P}>
          <${Box} kind="watch" title=${t('A really tough case', 'أصعب حالة')}>${S('Clipping a <b>concave</b> polygon can give <b>multiple polygons</b>.', 'قص مضلع <b>concave</b> ممكن يطلع <b>أكتر من مضلع</b>.')}</${Box}>
          <${P} small=${true}>${X('<b>Classes of polygons:</b> triangles, convex, concave, holes and self-intersection.', '<b>أنواع المضلعات:</b> مثلثات، convex، concave، ومضلعات فيها فتحات أو بتقطع نفسها.')}</${P}>
          ${exam(rq('q-7', 4, false, /^What is the largest number of sides/), t('From the lecture', 'من المحاضرة'))}`),

        page(html`
          <${H1}>${t('Sutherland-Hodgeman', 'خوارزمية Sutherland-Hodgeman')}</${H1}>
          <${Def}>${X('Consider each edge of the viewport <b>individually</b>. Clip the polygon against the edge equation. <b>After doing all edges, the polygon is fully clipped.</b>', 'ناخد كل حد من الـ viewport <b>لوحده</b>، ونقص المضلع كله معاه. <b>وبعد كل الحدود المضلع بيبقى اتقص بالكامل.</b>')}</${Def}>
          <div className="hf-cg7-fl hf-in" dir="ltr"><div className="bx">${t('list of vertices', 'list of vertices')}</div><div className="aw">↓</div><div className="bx q">right → bottom → left → top</div><div className="aw">↓</div><div className="bx ok">${t('clipped list', 'clipped list')}</div></div>
          <${UL} items=${A ? ['الناتج من حد بيدخل <b>input</b> على اللي بعده.', 'الـ input: قايمة vertices <b>بالترتيب</b>.', 'الـ output: قايمة فيها vertices قديمة (يمكن) وجديدة (يمكن).'] : ['The output of one edge is the <b>input</b> of the next one.', 'Input: list of polygon vertices <b>in order</b>.', 'Output: list of clipped vertices: old ones (maybe) and new ones (maybe).']} />`, t('Sutherland-Hodgeman', 'خوارزمية Sutherland-Hodgeman')),

        page(html`
          <${H2}>${t('Two questions, four cases', 'سؤالين وأربع حالات')}</${H2}>
          <${P} small=${true}>${X('Go around the polygon one vertex at a time. Is <b>this</b> vertex p[i] inside? Is the <b>previous</b> one p[i-1] inside?', 'بنلف على المضلع نقطة نقطة ونسأل: النقطة <b>دي</b> جوه ولا بره؟ واللي <b>قبلها</b> جوه ولا بره؟')}</${P}>
          <${TB} head=${true} cols="1fr 1.35fr" rows=${[[t('The edge goes', 'الضلع رايح'), t('We save', 'بنسجل')], [t('in → in', 'من جوه لجوه'), t('the second vertex <b>p[i]</b>', 'النقطة التانية <b>' + b('p[i]') + '</b>')], [t('in → out', 'من جوه لبره'), t('the intersection <b>p</b>', 'نقطة التقاطع <b>p</b>')], [t('out → out', 'من بره لبره'), t('<b>nothing</b>', '<b>ولا حاجة</b>')], [t('out → in', 'من بره لجوه'), t('the intersection <b>p, then p[i]</b>', 'نقطة التقاطع <b>p وبعدها ' + b('p[i]') + '</b>')]]} />
          <${Box} kind="relax" title=${t('Memory aid', 'عشان تحفظها')}>${S('<b>Crossing</b> the edge always saves p. <b>Ending inside</b> always saves p[i]. That gives all four rows.', '<b>لو عدى الحد</b> بنسجل p. <b>ولو آخره جوه</b> بنسجل ' + b('p[i]') + '. ومن دول بتطلع الأربع حالات.')}</${Box}>
          <${P} small=${true}>${X('For i = 0 the previous vertex is the <b>last</b> one: p[-1] = p[n-1]. The polygon is closed.', 'لما i تساوي 0 اللي قبلها هي <b>آخر</b> نقطة في القايمة، عشان المضلع مقفول.')}</${P}>`),

        page(html`<${Fig} name="cg-7-cases" head=${t('Choose the two ends of the edge', 'اختار مكان طرفين الضلع')} />`),

        page(html`
          <${H2}>${t('The code', 'الكود')}</${H2}>
          <${Code} lines=${['clipPolygonToEdge(p[n], edge) {', ' for (i = 0; i < n; i++) {', '  if (p[i] inside edge) {', '   if (p[i-1] inside edge)', '    output p[i];', '   else {', '    p = intersect(p[i-1],', '                  p[i], edge);', '    output p, p[i];', '   }', '  } else {', '   if (p[i-1] inside edge) {', '    p = intersect(p[i-1],', '                  p[i], edge);', '    output p;', '   }', '  }', ' } }']} />
          <${P} small=${true}>${X('out → out has no line at all: it outputs nothing.', 'الحالة اللي طرفيها بره ملهاش سطر، يعني مش بتسجل حاجة.')}</${P}>`),

        page(html`
          <${Box} kind="watch" title=${t('Slide slips ‡', 'غلطات في الـ slides ‡')}>
            ${S('In the four small pictures, "Output p" and "No output" have their two labels <b>swapped</b>: the arrow starts at the previous vertex v(k-1).', 'في الأربع رسومات، رسمة Output p ورسمة No output أسماء النقطتين فيهم <b>متبدلة</b>: السهم لازم يبدأ من النقطة اللي قبل.')}
            ${S('The last picture prints "Output vk, p". The order in the list is <b>p, then vk</b>, as the code shows.', 'آخر رسمة كاتبة النقطة قبل التقاطع. الترتيب الصح <b>التقاطع الأول وبعده النقطة</b> زي الكود.')}
            ${S('The code lacks its last closing bracket and prints p[I] for p[i]. Ours is complete.', 'والكود ناقصه قوس في الآخر وحرف i مكتوب كبير. اللي عندنا كامل.')}</${Box}>
          <${H2}>${t('Like Cohen-Sutherland?', 'شبه Cohen-Sutherland؟')}</${H2}>
          <${UL} items=${A ? ['اختبار جوه وبره زي <b>الأكواد</b>.', 'التقاطع بيتحسب <b>بإحداثي الحد نفسه</b>.'] : ['The inside/outside tests are like the <b>outcodes</b>.', 'The intersection of a segment with an edge uses the <b>window-edge coordinates</b>.']} />`),

        page(html`
          <${H2}>${t('The slide\'s polygon', 'مضلع الـ slide')}</${H2}>
          <${P} small=${true}>${X('One edge. Inside: p0, p3, p6, p7. Outside: p1, p2, p4, p5. Crossings: a (p0p1), b (p2p3), c (p3p4), d (p5p6).', 'حد واحد. جوه: ' + b('p0, p3, p6, p7') + '. وبره: ' + b('p1, p2, p4, p5') + '. ونقط التقاطع سميناها ' + b('a, b, c, d') + '.')}</${P}>
          <${TB} head=${true} ltr=${true} cols="auto 1.3fr 1fr" rows=${(() => { const inn = [1, 0, 0, 1, 0, 0, 1, 1]; let c = 0; return [['p[i]', t('Previous → this', 'قبلها → هي'), 'Output'], ...inn.map((v, i) => { const u = inn[(i + 7) % 8], o = []; if (u !== v) o.push('abcd'[c++]); if (v) o.push('p' + i); return ['p' + i, (u ? 'in' : 'out') + ' → ' + (v ? 'in' : 'out'), o.join(', ') || t('nothing', 'nothing')]; })]; })()} />
          <${P} small=${true}>${X('Result: <b>p0, a, b, p3, c, d, p6, p7</b>. 8 vertices, 4 old and 4 new. The polygon is concave, yet we get <b>one</b> list: a to b and c to d run along the clip edge.', 'الناتج 8 نقط، 4 قديمة و4 جديدة:<span class="ltr"><b>p0, a, b, p3, c, d, p6, p7</b></span>المضلع concave ومع ذلك طلعت <b>قايمة واحدة</b>، والأجزاء متوصلة على الحد نفسه.')}</${P}>`, t('Two examples', 'مثالين')),

        page(html`<${Fig} name="cg-7-walk" head=${t('Around the polygon, vertex by vertex', 'لف على المضلع نقطة نقطة')} />`),

        page(html`
          <${H2}>${t('With numbers (ours)', 'مثال بأرقام من عندنا')}</${H2}>
          <${P} small=${true}>${X('Triangle (1,1), (6,1), (1,6). Window (0,0) to (4,4).', 'مثلث نقطه ' + b('(1,1), (6,1), (1,6)') + ' والـ window من ' + b('(0,0)') + ' لـ ' + b('(4,4)') + '.')}</${P}>
          ${ex(t('Right edge, x = 4', 'الحد اليمين ' + b('x = 4')), [t('Only (6,1) is outside. Going to it saves (4,1), coming back saves (4,3).', 'النقطة ' + b('(6,1)') + ' بس اللي بره. وإحنا رايحين ليها بنسجل ' + b('(4,1)') + ' وراجعين بنسجل ' + b('(4,3)') + '.'), b('(1,1), (4,1), (4,3), (1,6)')], true)}
          ${ex(t('Bottom y = 0 and left x = 0', 'اللي تحت والشمال'), [t('Every vertex is inside: no change.', 'كل النقط جوه، مفيش تغيير.')])}
          ${ex(t('Top edge, y = 4', 'الحد اللي فوق ' + b('y = 4')), [t('Only (1,6) is outside. (4,3) to (1,6) crosses at (3,4); (1,6) to (1,1) crosses at (1,4).', 'النقطة ' + b('(1,6)') + ' بس اللي بره، وبتتبدل بـ ' + b('(3,4)') + ' و ' + b('(1,4)') + '.'), '<b>' + b('(1,1), (4,1), (4,3), (3,4), (1,4)') + '</b>'], true)}
          <${P} small=${true}>${X('The triangle became a <b>5-gon</b>. A program may start the list at (1,4): same polygon.', 'المثلث بقى <b>خماسي</b>. والبرنامج ممكن يبدأ القايمة من ' + b('(1,4)') + '، وده نفس المضلع.')}</${P}>`),

        page(html`<${Fig} name="cg-7-poly" head=${t('Right, bottom, left, top: clip it', 'يمين، تحت، شمال، فوق: قص')} />`),

        page(html`
          <${H2}>${t('What the doctors ask', 'الدكاترة بيسألوا في إيه')}</${H2}>
          <${TB} cols="auto 1fr" rows=${[[t('4 finals', '4 فاينالات'), t('Clip P1(-1,0), P2(4,5) in the window 0..5, 0..3. Answer: (0,1) to (2,3). 4 to 5 marks.', 'قص الخط ' + b('P1(-1,0), P2(4,5)') + '. الناتج من ' + b('(0,1)') + ' لـ ' + b('(2,3)') + '، وعليه من 4 لـ 5 درجات.')],
            [t('1 final', 'فاينال واحد'), t('Describe the Cohen-Sutherland algorithm. 5 marks.', 'اشرح خوارزمية Cohen-Sutherland، وعليه 5 درجات.')],
            ['MCQ', t('Elimination of parts outside a window = clipping. The model is defined in the world coordinate system. Viewport = a region of the screen.', 'إزالة الأجزاء اللي بره هي clipping. والـ model بيتعرف في الـ world coordinate system. والـ viewport مكان على الشاشة.')],
            [t('Not yet', 'لسه مجاش'), t('The mapping formulas and polygon clipping, in the papers we have. Know the idea and the four cases.', 'قوانين الـ mapping وقص المضلعات، في الامتحانات اللي عندنا. اعرف الفكرة والأربع حالات.')]]} />
          <${Talk} who="lens">${X('If you prepare one written question from this chapter, prepare the first row.', 'لو هتحضّر سؤال مقالي واحد من الفصل ده، حضّر أول صف.')}</${Talk}>`, t('Exam corner', 'ركن الامتحان')),

        page(html`
          <${Bullets} items=${A ? ['الـ window جزء من الـ world، والـ viewport مكان على الشاشة.', 'الترتيب World وبعده NDC وبعده Screen، والـ NDC من ' + b('-1') + ' لـ ' + b('1') + '.', 'التحويل كله scale وإزاحة.', 'النقطة بتفضل لو الأربع متباينات متحققين، والحد محسوب جوه.', 'الكود بترتيب <b>T B R L</b>، والسالب بـ 1.', 'الـ <b>OR</b> أصفار نقبل، والـ <b>AND</b> مش أصفار نرفض، وغير كده نقص.', 'في T و B نحسب x، وفي R و L نحسب y.', 'كل نقطة جديدة لازم <b>نحسب كودها</b>.', 'المضلع بعد القص ممكن ياخد أركان من الـ window، والمثلث أقصاه 7 أضلاع.', 'خوارزمية Sutherland-Hodgeman: حد واحد في المرة وأربع حالات.']
            : ['Window: part of the world. Viewport: region of the screen.', 'World, then NDC (-1 to 1), then screen. Each step is a scale and an offset.', 'A point stays if all 4 inequalities hold. The border is inside.', 'Code order <b>T B R L</b>. A negative difference gives 1.', '<b>OR = 0000</b>: accept. <b>AND ≠ 0000</b>: reject. Otherwise clip.', 'T, B: find x. R, L: find y. Read the code from left to right.', '<b>Recode</b> every new point: two 1 bits may need two clips.', 'A clipped polygon can gain corners of the window. A triangle: at most 7 sides.', 'Sutherland-Hodgeman: one edge at a time, four cases, the output feeds the next edge.']} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('Only what fits in the window', 'اللي جوه الـ window وبس')}</${H1}>
            <${P}>${t('Two codes, two tests, one recode. You can clip anything now.', 'كودين واختبارين ونحسب من جديد. دلوقتي تقدر تقص أي حاجة.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [7], t: Date.now() } }}>${t('Take the Lecture 7 quiz', 'حل كويز المحاضرة 7')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 7, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 7, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
