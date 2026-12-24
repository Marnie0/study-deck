// Head First chapter for Computer Graphics Lecture 6 (built on hf.js), English + Egyptian Arabic, same pages in both.
// 3D transformations: the 4x4 matrix, the missing letter of a plane, translation, rotation about x, y and z, scaling (also about a fixed point), reflection, shearing,
// the two-step exam matrices, a composite of four matrices, any axis, the six elementary shears. Column vectors: P' = M P, the first step stands at the right.
// Number matrices and points are computed by this file; symbolic matrices (SY) are checked by a script against the same functions. Analogies and drills marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.cg = H.chapters.cg || {};
  const { html, T } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-cg6')) {
    const s = document.createElement('style'); s.id = 'hf-css-cg6';
    s.textContent = `
.hfb .hf-cg6-r{ display:flex; flex-wrap:wrap; justify-content:center; align-items:center; gap:5px 6px; direction:ltr; margin:3px 0; font:600 13px/1.2 var(--mono); color:var(--ink); }
.hfb .hf-cg6-m{ display:inline-grid; border:solid var(--ink); border-width:0 1.8px; border-radius:6px; padding:2px 3px; font:600 13px/1 var(--mono); direction:ltr; vertical-align:middle; }
.hfb .hf-cg6-m > i{ font-style:normal; min-width:20px; height:19px; padding:0 4px; display:grid; place-items:center; white-space:nowrap; border-radius:3px; color:var(--ink); }
.hfb .hf-cg6-m > i.z{ color:var(--graphite); font-weight:500; } .hfb .hf-cg6-m > i.h{ background:color-mix(in srgb, var(--hf-k) 22%, transparent); font-weight:800; } .hfb .hf-cg6-m > i.g{ background:color-mix(in srgb, var(--hf-red) 18%, transparent); font-weight:800; }
.hfb .hf-cg6-m.k{ border-color:var(--hf-k); } .hfb .hf-cg6-m.w{ border-color:var(--hf-red); }
.hfb .hf-cg6-n{ font:700 13px/1.2 var(--mono); color:var(--hf-k); }
.hfb .hf-cg6-ex{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 10px 7px; background:var(--paper); } .hfb .hf-cg6-ex.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 26%, transparent); }
.hfb .hf-cg6-ex > b.t{ display:block; font:800 13.5px/1.25 var(--body); color:var(--hf-k); margin-bottom:2px; } .hfb .hf-cg6-ex > p{ margin:0; font-size:14px; line-height:1.4; color:var(--ink); }
.hf-ar .hf-cg6-ex > p, .hf-ar .hf-cg6-ex > b.t{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-cg6-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-cg6-tb > span{ padding:4px 8px; font-size:13.6px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); display:flex; align-items:center; }
.hfb .hf-cg6-tb > span.h{ font:800 13.3px/1.25 var(--body); background:var(--hf-line); color:var(--paper); } .hfb .hf-cg6-tb > span.k{ background:var(--hf-grey); font-weight:600; }
.hf-ar .hf-cg6-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-cg6-ol{ display:grid; gap:4px; margin:0; padding:0; list-style:none; counter-reset:c6; } .hfb .hf-cg6-ol li{ position:relative; padding-left:26px; font-size:14px; line-height:1.38; color:var(--ink); counter-increment:c6; }
.hfb .hf-cg6-ol li::before{ content:counter(c6); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-cg6-ol li{ padding-left:0; padding-right:26px; line-height:1.58; font-family:"IBM Plex Sans Arabic", var(--body); } .hf-ar .hf-cg6-ol li::before{ left:auto; right:0; top:2px; }
.hfb .hf-cg6-rp{ display:grid; gap:6px; direction:ltr; } .hfb .hf-cg6-rp .q{ margin:0; font:600 13.8px/1.35 var(--body); color:var(--ink); } .hfb .hf-cg6-rp .os{ display:grid; gap:4px; margin-top:3px; }
.hfb .hf-cg6-rp .os button, .hfb .hf-cg6-bt button{ font:600 13.3px/1.2 var(--body); min-height:32px; padding:3px 5px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:center; min-width:0; }
.hfb .hf-cg6-rp .os button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); } .hfb .hf-cg6-rp .os button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 11%, var(--paper)); }
.hfb .hf-cg6-rp .w{ margin:0; min-height:50px; border-left:3px solid var(--hf-k); padding-left:9px; font-size:13.5px; line-height:1.36; color:var(--ink); }
.hf-ar .hf-cg6-rp .w[dir=rtl]{ border-left:0; padding-left:0; border-right:3px solid var(--hf-k); padding-right:9px; font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-cg6-bt{ display:grid; gap:5px; direction:ltr; margin-top:6px; } .hfb .hf-cg6-bt button[aria-pressed="true"]{ background:var(--hf-k); border-color:var(--hf-k); color:var(--paper); }
.hfb .hf-cg6-f button{ font:700 13px/1 var(--mono); min-width:52px; height:30px; margin:1px; border-radius:5px; border:1.5px dashed var(--hf-k); background:var(--paper); color:var(--ink); cursor:pointer; padding:0 3px; }
.hfb .hf-cg6-f button.ok{ border:1.5px solid var(--ok); } .hfb .hf-cg6-f button.no{ border:1.5px solid var(--hf-red); } .hfb .hf-cg6-f > i{ height:32px; }
.hfb .hf-cg6-l{ margin:4px 0 0; text-align:center; direction:ltr; font:600 13.5px/1.6 var(--mono); color:var(--ink); } .hfb .hf-cg6-l b{ color:var(--hf-k); }
`;
    document.head.appendChild(s);
  }

  /* ── the matrices, computed here (the book does not use the visuals file) ── */
  const cl = v => Math.round(v * 1e9) / 1e9 || 0, n2 = v => typeof v === 'number' ? String(Math.round(v * 100) / 100 || 0) : v, par = v => v < 0 ? '(' + n2(v) + ')' : n2(v);
  const put = es => { const M = [0, 1, 2, 3].map(i => [0, 1, 2, 3].map(j => +(i === j))); es.forEach(([i, j, v]) => { M[i][j] = cl(v); }); return M; };
  const mul = (A, B) => A.map(r => B[0].map((_, j) => cl(r.reduce((s, a, k) => s + a * B[k][j], 0))));
  const app = (M, v) => mul(M, [...v, 1].map(x => [x])).slice(0, 3).map(r => r[0]);
  const Tr = (x, y, z) => put([[0, 3, x], [1, 3, y], [2, 3, z]]), Sc = (x, y, z) => put([[0, 0, x], [1, 1, y], [2, 2, z]]), Mi = k => put([[k, k, -1]]);
  const Ro = (k, d) => { const i = (k + 1) % 3, j = (k + 2) % 3, c = Math.cos(d * Math.PI / 180), s = Math.sin(d * Math.PI / 180); return put([[i, i, c], [i, j, -s], [j, i, s], [j, j, c]]); };
  const Sh = (k, a, b) => { const [i, j] = [0, 1, 2].filter(x => x !== k); return put([[i, k, a], [j, k, b]]); };
  const pt = v => '(' + v.map(n2).join(', ') + ')';

  /* symbolic matrices: c = cos, s = sin; checked by a script */
  const c = 'cosθ', s = 'sinθ', ms = '-sinθ', cb = 'cosβ', sb = 'sinβ', msb = '-sinβ', q = '1/√2', mq2 = '-1/√2', Z4 = [0, 0, 0, 1];
  const SY = {
    T: [[1, 0, 0, 'tx'], [0, 1, 0, 'ty'], [0, 0, 1, 'tz'], Z4],
    S: [['sx', 0, 0, 0], [0, 'sy', 0, 0], [0, 0, 'sz', 0], Z4],
    SF: [['sx', 0, 0, '(1-sx)xf'], [0, 'sy', 0, '(1-sy)yf'], [0, 0, 'sz', '(1-sz)zf'], Z4],
    Rz: [[c, ms, 0, 0], [s, c, 0, 0], [0, 0, 1, 0], Z4],
    Rx: [[1, 0, 0, 0], [0, c, ms, 0], [0, s, c, 0], Z4],
    Ry: [[c, 0, s, 0], [0, 1, 0, 0], [ms, 0, c, 0], Z4],
    Rxb: [[1, 0, 0, 0], [0, cb, msb, 0], [0, sb, cb, 0], Z4],
    SHz: [[1, 0, 'shx', 0], [0, 1, 'shy', 0], [0, 0, 1, 0], Z4],
    SHx: [[1, 0, 0, 0], ['shy', 1, 0, 0], ['shz', 0, 1, 0], Z4],
    SHy: [[1, 'shx', 0, 0], [0, 1, 0, 0], [0, 'shz', 1, 0], Z4],
    FR: [['-cosθ', s, 0, 0], [s, c, 0, 0], [0, 0, 1, 0], Z4],
    RF: [['-cosθ', ms, 0, 0], [ms, c, 0, 0], [0, 0, 1, 0], Z4],
    RR: [[c, ms, 0, 0], ['cosβ sinθ', 'cosβ cosθ', msb, 0], ['sinβ sinθ', 'sinβ cosθ', cb, 0], Z4],
    R45: [[1, 0, 0, 0], [0, q, mq2, 0], [0, q, q, 0], Z4],
    C3: [[2, 0, 0, -1], [0, q, mq2, 0], [0, q, q, '-√2'], Z4],
    C: [[2, 0, 0, 0], [0, q, mq2, 1], [0, q, q, '1-√2'], Z4]
  };
  // a matrix as an HTML string, so it can stand inside any text; hl(i, j) marks cells
  const m4 = (M, hl, cls) => `<span class="hf-cg6-m${cls ? ' ' + cls : ''}" style="grid-template-columns:repeat(${M[0].length},auto)">${M.map((r, i) => r.map((v, j) => `<i class="${hl && hl(i, j) ? 'h' : v === 0 ? 'z' : ''}">${n2(v)}</i>`).join('')).join('')}</span>`;
  const cv = (v, k) => m4([...v, 1].map(x => [x]), null, k);
  const row = (...p) => `<span class="hf-cg6-r">${p.join('')}</span>`, nm = x => `<span class="hf-cg6-n">${x}</span>`;
  const off = M => (i, j) => M[i][j] !== (i === j ? 1 : 0);
  const act = (M, v) => row(m4(M, off(M)), cv(v), '=', cv(app(M, v), 'k'));

  const strip = x => String(x).replace(/<[^>]+>/g, ''), noref = x => String(x).replace(/\s*\(L\d[^()]*\)\s*$/, '');
  const Ex = ({ t, k, children }) => html`<div className=${'hf-cg6-ex hf-in' + (k ? ' k' : '')}>${t && html`<b className="t">${T(t)}</b>`}${[].concat(children).filter(Boolean).map((x, i) => html`<p key=${i}>${T(x)}</p>`)}</div>`;
  const TB = ({ cols, rows, head }) => html`<div className="hf-cg6-tb hf-in" style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((x, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(x)}</span>`))}</div>`;
  const OL = ({ items }) => html`<ol className="hf-cg6-ol hf-in">${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
  const Raw = ({ h }) => html`<div className="hf-in" dir="ltr" dangerouslySetInnerHTML=${{ __html: h }}></div>`;

  // short practice questions of ours: each is answered on its own, the reason of the last tap is shown below
  function Rapid({ id, qs, cols = [2] }) {
    const ar = useAr(), [p, setP] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null);
    const why = last == null ? null : ar && qs[last][1] ? qs[last][1][p[last]] : qs[last][0].o[p[last]][1];
    return html`<div className="hf-cg6-rp hf-in">${qs.map(([x], i) => html`<div key=${i}><p className="q">${T((qs.length > 1 ? (i + 1) + '. ' : '') + x.q)}</p>
        <div className="os" style=${{ gridTemplateColumns: `repeat(${cols[i] || cols[0]}, minmax(0,1fr))` }}>${x.o.map((o, j) => html`<button key=${j} className=${p[i] == null ? '' : j === x.a ? 'ok' : j === p[i] ? 'no' : ''} aria-pressed=${String(p[i] === j)} onClick=${() => { if (p[i] == null) setP(Object.assign({}, p, { [i]: j })); setLast(i); }}>${T(o[0])}</button>`)}</div></div>`)}
      <p className="w" dir=${ar ? 'rtl' : 'ltr'}>${why ? T((qs.length > 1 ? (ar ? 'سؤال ' : 'Question ') + (last + 1) + ': ' : '') + noref(why)) : ar ? 'اختار إجابة، والسبب هيظهر هنا.' : 'Pick an answer and the reason appears here.'}</p></div>`;
  }

  // row by column: every tap multiplies one more row of the matrix by the point
  function RowMul({ id, M, v }) {
    const ar = useAr(), [n, setN] = H.K.useSlot(id, 0), col = [...v, 1], sum = i => cl(M[i].reduce((a, x, k) => a + x * col[k], 0)), i = n - 1;
    return html`<div className="hf-in"><${Raw} h=${row(m4(M, r => r === i), m4(col.map(x => [x]), () => i >= 0), '=', m4(M.map((_, r) => [r < n ? sum(r) : '?']), r => r === i, 'k'))} />
      <p className="hf-cg6-l">${i < 0 ? '?' : html`${M[i].map((x, k) => par(x) + '·' + par(col[k])).join(' + ')} = <b>${n2(sum(i))}</b>`}</p>
      <div className="hf-row" style=${{ marginTop: '6px', justifyContent: 'center' }}><button className="hf-btn solid" onClick=${() => setN(n > 3 ? 0 : n + 1)}>${n > 3 ? (ar ? 'من الأول' : 'Start again') : ar ? 'اضرب الصف ' + (n + 1) : 'Multiply row ' + (n + 1)}</button></div></div>`;
  }

  // the cyclic change x -> y -> z -> x, done on the letters of the z rotation
  const SPIN = ["x' = x cosθ - y sinθ", "y' = x sinθ + y cosθ", "z' = z"], NEXT = { x: 'y', y: 'z', z: 'x' };
  const cyc = (t, n) => { for (let k = 0; k < n; k++) t = t.replace(/\b[xyz]\b/g, m => NEXT[m]); return t; };
  function Cycle({ id }) {
    const ar = useAr(), [n, setN] = H.K.useSlot(id, 0);
    return html`<div className="hf-in"><p className="hf-cg6-l">${html`<b>${ar ? 'حوالين ' : 'about '}${cyc('z', n)}</b>`}${SPIN.map((t, i) => html`<span key=${i}><br />${cyc(t, n)}</span>`)}</p>
      <div className="hf-row" style=${{ marginTop: '6px', justifyContent: 'center' }}><button className="hf-btn solid" onClick=${() => setN((n + 1) % 3)}>${ar ? 'بدّل: ' : 'Replace: '}<bdi dir="ltr">x→y→z→x</bdi></button></div></div>`;
  }

  // fill the matrix: a tap on a dashed cell changes it to the next choice
  function Fill({ id, M, holes, opts }) {
    const ar = useAr(), [p, setP] = H.K.useSlot(id, {}), [chk, setChk] = H.K.useSlot(id + ':c', false), key = (i, j) => i + '-' + j, isH = (i, j) => holes.some(h => h[0] === i && h[1] === j), good = holes.filter(([i, j]) => opts[p[key(i, j)]] === M[i][j]).length;
    return html`<div className="hf-in"><div className="hf-cg6-r"><span className="hf-cg6-m k hf-cg6-f" style=${{ gridTemplateColumns: 'repeat(4,auto)' }}>${M.map((r, i) => r.map((v, j) => { const k = key(i, j), a = p[k]; return isH(i, j) ? html`<button key=${k} className=${!chk || a == null ? '' : opts[a] === v ? 'ok' : 'no'} aria-label=${'Row ' + (i + 1) + ', column ' + (j + 1)} onClick=${() => { setChk(false); setP(Object.assign({}, p, { [k]: a == null ? 0 : (a + 1) % opts.length })); }}>${a == null ? '?' : opts[a]}</button>` : html`<i key=${k} className=${v === 0 ? 'z' : ''}>${v}</i>`; }))}</span></div>
      <div className="hf-row" style=${{ marginTop: '6px', justifyContent: 'center' }}><button className="hf-btn solid" onClick=${() => setChk(true)}>${ar ? 'صحّح' : 'Check'}</button><button className="hf-btn" onClick=${() => { const a = {}; holes.forEach(([i, j]) => { a[key(i, j)] = opts.indexOf(M[i][j]); }); setP(a); setChk(true); }}>${ar ? 'ورّيني' : 'Show me'}</button>${chk && html`<span className="hf-score">${good} / ${holes.length}</span>`}</div></div>`;
  }

  H.chapters.cg[6] = {
    title: '3D Transformations', kicker: 'Chapter 6', run: 'one more letter: z',
    ar: { title: 'التحويلات الـ 3D', kicker: 'الفصل 6', run: 'حرف زيادة اسمه z' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, Go } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en), b = x => '<bdi dir="ltr">' + x + '</bdi>';
      const lec = kit.course.lectures.find(l => l.n === 6), arQ = ((window.AR && window.AR.cg && window.AR.cg.lectures && window.AR.cg.lectures[6]) || {}).quiz || [];
      const get = (re, own) => { const i = lec.quiz.findIndex(x => !!x.src === !own && re.test(strip(x.q))), x = lec.quiz[i]; return x ? [Object.assign({}, x, { o: x.o.map(o => [o[0], noref(o[1])]) }), arQ[i] && arQ[i].map(noref)] : null; };   // the doctors' questions have a source
      const mq = (id, re) => { const g = get(re); return g && html`<${MCQ} id=${id} q=${g[0]} why=${g[1]} />`; };
      const own = (id, cols, ...res) => html`<${Rapid} id=${id} cols=${cols} qs=${res.map(r => get(r, true)).filter(Boolean)} />`;
      const page = (el, sec) => ({ el, sec }), S = (en, ar) => html`<p className="hf-p small">${X(en, ar)}</p>`, ex = (tt, lines, k) => html`<${Ex} t=${tt} k=${k}>${lines}</${Ex}>`;
      const exam = (el, title) => html`<${Box} kind="exam" title=${title}>${el}</${Box}>`, ours = t('Practice questions (ours)', 'أسئلة تدريب من عندنا');
      const V = [1, 2, 3], TRI = [[3, 4, 1], [6, 4, 2], [5, 6, 3]], SHT = [[0, 0, 0], [1, 1, 2], [1, 1, 3]], F2 = mul(Tr(1, 2, 3), mul(Sc(2, 2, 2), Tr(-1, -2, -3)));
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('Say "rotate the chair by 90°" in a real room: it can fall on its back, fall on its side, or just turn around. What did you forget to say?', 'قول لحد في أوضة "لف الكرسي 90 درجة": ممكن يقع على ضهره، أو على جنبه، أو يلف مكانه. إيه اللي نسيت تقوله؟')}</${Box}>
          <${P} small=${true}>${X('The <b>axis</b>. That is the only really new idea of this chapter. All the rest is Lecture 5 with one more letter, z. (Our example.)', 'نسيت <b>المحور</b>، ودي الفكرة الجديدة الوحيدة هنا. الباقي محاضرة 5 وزيادة حرف z. (المثال من عندنا.)')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('A misprint of the slides or the book, corrected, or a small addition of ours.', 'غلطة مطبوعة في السلايدز أو الكتاب واتصلّحت، أو إضافة صغيرة من عندنا.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('You need from Lecture 5: the first step stands at the right.', 'من محاضرة 5: أول خطوة على اليمين.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">6</span><span className="t">${A ? html`الفصل السادس<br/>التحويلات الـ 3D` : html`Chapter six<br/>3D transformations`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('One More Letter: z', 'حرف زيادة اسمه z')}</${H1}></div>
          <${Talk} who="dev">${X('So I must learn <b>everything</b> again for 3D?', 'يعني هذاكر <b>كل حاجة</b> من الأول عشان الـ 3D؟')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('No. The methods are <b>extended from 2D by including the z coordinate</b>. Translation and scaling are free. Only rotation asks one more question.', 'لأ. الطرق هي هي بتاعة الـ 2D <b>وزودنا عليها z</b>. النقل والتكبير ببلاش، والـ rotation بس هي اللي هتسألك سؤال زيادة.')}</${Talk}>
          <${P}>${X('Every final has a question from here: <b>a two-step 3D matrix</b>, 4 to 6 marks.', 'كل فاينال فيه سؤال من هنا: <b>مصفوفة 3D من خطوتين</b> بـ 4 لـ 6 درجات.')}</${P}>
          <${Hand} arrow="right">${t('Turn the page and move a box!', 'اقلب الصفحة وحرّك صندوق!')}</${Hand}>`, t('What and why', 'إيه وليه')),

        page(html`
          <${H1}>${t('What are they for?', 'بنستخدمها في إيه؟')}</${H1}>
          <${Def}>${X('Transformations are a fundamental part of computer graphics: the <b>movement of the object</b> in the Cartesian plane. When it takes place in 3D it is a <b>3D transformation</b>.', 'التحويلات جزء أساسي من الـ computer graphics: هي <b>حركة الـ object</b> في الـ Cartesian plane. ولما تحصل في الـ 3D يبقى اسمها <b>3D transformation</b>.')}</${Def}>
          <${P} small=${true}>${X('We use them to <b>position</b> objects, to <b>shape</b> objects, to change <b>viewing positions</b>, and even how something is viewed. In simple words:', 'بنستخدمها عشان نحدد <b>مكان</b> الـ object، و <b>شكله</b>، و <b>مكان المشاهدة</b>، وحتى طريقة المشاهدة. باختصار:')}</${P}>
          <${OL} items=${A ? ['للـ <b>modeling</b>.', 'للـ <b>viewing</b>.'] : ['<b>Modeling</b>', '<b>Viewing</b>']} />
          <${TB} head=${true} cols="1fr 1.25fr" rows=${[[t('Simple', 'البسيطة'), t('Complex & conjugate', 'المركبة (complex & conjugate)')], ['Translation', 'Reflection'], ['Rotation', 'Shearing'], ['Scaling', '&nbsp;']]} />
          <${P} small=${true}>${X('Translation and scaling are straightforward. <b>Rotation is more difficult</b>: we must also choose the axis.', 'الـ translation والـ scaling سهلين. <b>الـ rotation أصعب</b> عشان لازم تختار المحور كمان.')}</${P}>`),

        page(html`<${Fig} name="cg-6-box" head=${t('One box, five transformations', 'صندوق واحد وخمس تحويلات')} />`),

        page(html`
          <${H1}>${t('Four numbers for a 3D point', 'أربع أرقام لنقطة 3D')}</${H1}>
          <${P} small=${true}>${X('A point is a <b>column</b>. In homogeneous coordinates it has <b>4 components</b>, and the matrices are <b>4 × 4</b>.', 'النقطة <b>عمود</b>. في الـ homogeneous coordinates بنزود 1 في الآخر، فبقى فيها <b>4 أرقام</b> والمصفوفات بقت ' + b('4 × 4') + '.')}</${P}>
          <${Raw} h=${row(m4([['x'], ['y'], ['z']]), '→', m4([['x'], ['y'], ['z'], [1]], i => i === 3, 'k'))} />
          <${P} small=${true}>${X('<b>Why?</b> Nothing is lost, and it is easier to <b>compose translation and rotation</b>: all is multiplication.', '<b>ليه؟</b> مش بنخسر حاجة، وبقى أسهل <b>نجمع translation مع rotation</b>، لأن كله بقى ضرب مصفوفات.')}</${P}>
          <${Raw} h=${row(nm('M ='), m4([['a', 'b', 'c', 'tx'], ['d', 'e', 'f', 'ty'], ['g', 'h', 'i', 'tz'], Z4], (i, j) => j === 3 && i < 3))} />
          <${TB} cols="auto 1fr" rows=${[[t('upper left 3 × 3', 'الجزء ' + b('3 × 3')), t('rotation, scaling, reflection, shearing', 'فيه الـ rotation والـ scaling والـ reflection والـ shearing')], [t('last column', 'آخر عمود'), t('translation', 'فيه الـ translation')], [t('last row', 'آخر صف'), t('always 0 0 0 1', 'دايمًا ' + b('0 0 0 1'))]]} />
          <${P} small=${true}>${X("<b>P' = M P</b>, and the first transformation of a sequence stands at the <b>far right</b>, as in 2D.", 'النقطة الجديدة ' + b("<b>P' = M P</b>") + '، والخطوة الأولى بتقف <b>أقصى اليمين</b> زي الـ 2D.')}</${P}>`, t('The 4 × 4 matrix', 'المصفوفة 4 في 4')),

        page(html`
          <${H1}>${t('Left hand, right hand', 'إيد شمال وإيد يمين')}</${H1}>
          <${P} small=${true}>${X('Hold up a hand: thumb = <b>+x</b>, index finger = <b>+y</b>, middle finger = <b>+z</b>.', 'ارفع إيدك: الإبهام هو <b>+x</b>، والسبابة <b>+y</b>، والوسطى <b>+z</b>.')}</${P}>
          <${TB} head=${true} cols="auto 1fr" rows=${[[t('System', 'النظام'), t('Where does z point?', 'الـ z رايحة فين؟')], [t('left hand', 'left hand'), t('<b>away</b> from the viewer, into the screen (the slide figure)', '<b>بعيد</b> عنك، جوه الشاشة (رسمة السلايد)')], ['right hand', t('out of the screen, <b>toward</b> the viewer ‡', 'طالعة من الشاشة <b>ناحيتك</b> ‡')]]} />
          <${P} small=${true}>${X('The rotation slides, the book and our boxes: right hand.', 'رسومات الـ rotation في السلايدز والكتاب مرسومة بالـ right hand، ورسومات الصندوق عندنا كمان.')}</${P}>
          <${Box} kind="watch">${S('The exam says "<b>in the x-y plane</b>". Which letter is <b>missing</b>? z. That is your axis.', 'الامتحان مابيقولش "حوالين z". بيقول <b>in the x-y plane</b>. إيه الحرف <b>الناقص</b>؟ الـ z، وده هو المحور.')}</${Box}>
          <${TB} head=${true} cols="1fr 1fr 1fr" rows=${[[t('The question', 'السؤال'), t('Rotation about', 'اللف حوالين'), t('Reflection', 'الانعكاس')], ...[2, 0, 1].map(k => [['y-z', 'z-x', 'x-y'][k] + ' plane', t('xyz'[k] + ' axis', 'محور ' + 'xyz'[k]), b('xyz'[k] + ' → -' + 'xyz'[k])])]} />`, t('Planes and axes', 'المستويات والمحاور')),

        page(html`<${Fig} name="cg-6-planes" head=${t('Find the missing letter', 'دور على الحرف الناقص')} />`),

        page(html`
          <${Box} kind="pencil">${S('Which letter is the answer? For a rotation: the <b>axis</b>. For a reflection: the coordinate that <b>changes its sign</b>.', 'أنهي حرف هو الإجابة؟ في اللف: <b>المحور</b>. وفي الانعكاس: الإحداثي اللي <b>إشارته بتتقلب</b>.')}
          <${Gap} h=${6} /><${Sort} id="s-letter" bins=${[['x', 'x'], ['y', 'y'], ['z', 'z']]} items=${[[t('rotated in the y-z plane', 'لف في الـ y-z plane'), 0], [t('reflected on the x-y plane', 'اعكس على الـ x-y plane'), 2], [t('rotated in the z-x plane', 'لف في الـ z-x plane'), 1], [t('reflected on the y-z plane', 'اعكس على الـ y-z plane'), 0], [t('rotated in the x-y plane', 'لف في الـ x-y plane'), 2], [t('reflected on the z-x plane', 'اعكس على الـ z-x plane'), 1]]} /></${Box}>
          <${Hand} red=${true}>${t('This one trick saves the whole exam question.', 'الحركة دي لوحدها بتنقذ سؤال الامتحان كله.')}</${Hand}>`),

        page(html`
          <${H1}>${t('Translation: just add', 'الـ Translation: اجمع وخلاص')}</${H1}>
          <${Def}>${X('Moving an object is called <b>translation</b>. We translate <b>each of its defining points</b> (each vertex).', 'تحريك الـ object اسمه <b>translation</b>، وبيتم بنقل <b>كل نقطة بتحدده</b> (كل vertex).')}</${Def}>
          <${Raw} h=${"<p class=\"hf-cg6-l\">x' = x + tx , y' = y + ty<br>z' = z + tz</p>"} />
          <${Raw} h=${row(m4(SY.T, off(SY.T)), m4([['x'], ['y'], ['z'], [1]]), '=', m4([['x + tx'], ['y + ty'], ['z + tz'], [1]], null, 'k'))} />
          <${P} small=${true}>${X('tx, ty and tz are the <b>translation distances</b> for the directions x, y, z. They can be any real value, negative too.', 'الأرقام tx و ty و tz هي <b>مسافات النقل</b> في اتجاه x و y و z. وممكن تبقى أي رقم حقيقي، حتى بالسالب.')}</${P}>
          <${Box} kind="watch">${S('A negative distance is still <b>added</b>: 5 + (-2) = 3. One wrong option of the exam subtracts it.', 'المسافة السالبة برضه <b>بتتجمع</b>: ' + b('5 + (-2) = 3') + '. وفيه اختيار غلط في الامتحان بيطرحها.')}</${Box}>`, t('Translation', 'الـ Translation')),

        page(html`
          ${exam(mq('q-t', /^If the original point P = \(5, 7, 3\)/))}
          <${Reveal} id="r-t" label=${t('Show it as a matrix', 'ورّيني بالمصفوفة')}>${html`<${Raw} h=${act(Tr(-2, -1, 3), [5, 7, 3])} />`}</${Reveal}>`),
        page(html`
          <${H1}>${t('Rotation needs an axis', 'الـ Rotation عايزة محور')}</${H1}>
          <${Def}>${X('In general a rotation is specified by a <b>rotation axis</b> and an <b>angle</b>.', 'أي rotation بتتحدد بحاجتين: <b>محور</b> (rotation axis) و <b>زاوية</b>.')}</${Def}>
          <${Talk} who="dev">${X('Why did nobody ask me for an axis in 2D?', 'طب ليه محدش سألني على محور في الـ 2D؟')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('In 2D there is <b>only one choice</b> that leaves the points in the plane. In 3D the easiest axes are those <b>parallel to the coordinate axes</b>.', 'في الـ 2D فيه <b>اختيار واحد بس</b> بيسيب النقط جوه المستوى. في الـ 3D أسهل محاور هي <b>الموازية لمحاور الإحداثيات</b>.')}</${Talk}>
          <${Box} kind="watch">${S('<b>Positive = counterclockwise</b>, if you look along the <b>positive half</b> of the axis toward the origin.', '<b>الموجب عكس عقارب الساعة</b>، بشرط تكون باصص من <b>الناحية الموجبة</b> للمحور على الـ origin.')}</${Box}>`, t('Rotation', 'الـ Rotation')),

        page(html`
          <${H2}>${t('About z: the x-y plane', 'حوالين z: الـ x-y plane')}</${H2}>
          <${P} small=${true}>${X('The 2D rotation, and z stays.', 'هي نفس لفة الـ 2D، و z ثابتة.')}</${P}>
          <${Raw} h=${"<p class=\"hf-cg6-l\">x' = x cosθ - y sinθ<br>y' = x sinθ + y cosθ , z' = z</p>" + row(nm('Rz ='), m4(SY.Rz, (i, j) => i < 2 && j < 2))} />
          <${H2}>${t('About x: the y-z plane', 'حوالين x: الـ y-z plane')}</${H2}>
          <${P} small=${true}>${X('The same four cells, moved down to the rows of y and z.', 'نفس الأربع خانات، بس نزلوا لصفوف y و z.')}</${P}>
          <${Raw} h=${"<p class=\"hf-cg6-l\">y' = y cosθ - z sinθ<br>z' = y sinθ + z cosθ , x' = x</p>" + row(nm('Rx ='), m4(SY.Rx, (i, j) => (i === 1 || i === 2) && (j === 1 || j === 2)))} />`),

        page(html`
          <${H2}>${t('About y: the z-x plane', 'حوالين y: الـ z-x plane')}</${H2}>
          <${Raw} h=${"<p class=\"hf-cg6-l\">z' = z cosθ - x sinθ<br>x' = z sinθ + x cosθ , y' = y</p>" + row(nm('Ry ='), m4(SY.Ry, (i, j) => i === 2 && j === 0))} />
          <${Box} kind="watch">${S('Here the minus sign is in the <b>third row</b>, not in the first. This is the matrix people get wrong.', 'هنا السالب في <b>الصف التالت</b> مش الأول. ودي المصفوفة اللي الناس بتغلط فيها.')}</${Box}>
          <${H2}>${t('Memory check', 'راجع نفسك')}</${H2}>
          <${P} small=${true}>${X('The coordinate of the axis does not change. So <b>its row and its column</b> are those of the identity matrix.', 'إحداثي المحور مابيتغيرش. يبقى <b>صفه وعموده</b> زي الـ identity بالظبط.')}</${P}>
          <${TB} cols="auto 1fr" rows=${[[t('about x', 'حوالين x'), t('row 1 and column 1: 1 0 0 0', 'الصف 1 والعمود 1: ' + b('1 0 0 0'))], [t('about y', 'حوالين y'), t('row 2 and column 2: 0 1 0 0', 'الصف 2 والعمود 2: ' + b('0 1 0 0'))], [t('about z', 'حوالين z'), t('row 3 and column 3: 0 0 1 0', 'الصف 3 والعمود 3: ' + b('0 0 1 0'))]]} />`),

        page(html`
          <${H1}>${t('Remember one, get three', 'احفظ واحدة وهات التلاتة')}</${H1}>
          <${P} small=${true}>${X('<b>Cyclic permutation</b>: the other two rotations come from the z rotation by replacing <b>x → y → z → x</b>.', 'اسمها <b>cyclic permutation</b>: من لفة z هات الاتنين التانيين لما تبدل ' + b('<b>x → y → z → x</b>') + '.')}</${P}>
          <${Box} kind="pencil">${S('Tap and watch the letters. The signs never move.', 'دوس وشوف الحروف. الإشارات ثابتة.')}<${Cycle} id="cyc" /></${Box}>
          <${TB} cols="auto 1fr" rows=${[[b('z → x'), t('put y for x, z for y', 'الـ y مكان x، والـ z مكان y')], [b('z → y'), t('put z for x, and x for y', 'الـ z مكان x، والـ x مكان y')]]} />`),

        page(html`<${Fig} name="cg-6-turn" head=${t('Turn a point about any of the three', 'لف نقطة حوالين أي محور')} />`),

        page(html`
          <${H2}>${t('Solved: (1, 2, 3) by 90° about X', 'محلولة: لف 90 درجة حوالين X')}</${H2}>
          <${P} small=${true}>${X('cos 90° = 0 and sin 90° = 1. The matrix fills itself. Now multiply, row by row.', 'عندنا ' + b('cos 90° = 0') + ' و ' + b('sin 90° = 1') + '. المصفوفة جاهزة، واضرب بقى صف صف.')}</${P}>
          <${Box} kind="pencil"><${RowMul} id="rm-x" M=${Ro(0, 90)} v=${V} /></${Box}>
          <${Reveal} id="r-x" label=${t('Show the equations', 'ورّيني المعادلات')}>${ex(t('With the equations', 'بالمعادلات'), [t("x stays <b>1</b>.", 'الـ x ثابتة <b>1</b>.'), row("y' = 2·0 - 3·1 = -3"), row("z' = 2·1 + 3·0 = 2"), t('New point: <b>' + pt(app(Ro(0, 90), V)) + '</b>', 'النقطة الجديدة: ' + b('<b>' + pt(app(Ro(0, 90), V)) + '</b>'))], true)}</${Reveal}>`),

        page(html`
          <${H2}>${t('The same point about Y and Z', 'نفس النقطة حوالين Y و Z')}</${H2}>
          <${Raw} h=${row(nm('Y')) + act(Ro(1, 90), V) + row(nm('Z')) + act(Ro(2, 90), V)} />
          <${TB} head=${true} cols="auto 1.5fr 1fr" rows=${[[t('Axis', 'المحور'), t('at 90°', 'عند 90 درجة'), t('New point', 'النقطة')], ['X', b("y' = -z , z' = y"), b(pt(app(Ro(0, 90), V)))], ['Y', b("x' = z , z' = -x"), b(pt(app(Ro(1, 90), V)))], ['Z', b("x' = -y , y' = x"), b(pt(app(Ro(2, 90), V)))]]} />
          <${P} small=${true}>${X('‡ For Y the sheet prints "Znew = Yold cosθ - Xold sinθ". It must be <b>Zold</b> cosθ - Xold sinθ. Its result is right.', 'خد بالك ‡: في لفة Y الشيت كاتب ' + b('Yold cosθ') + ' والصح ' + b('<b>Zold</b> cosθ - Xold sinθ') + '. بس الناتج عنده مظبوط.')}</${P}>`),

        page(html`${exam(mq('q-rx', /^The point \(1, 2, 3\) is rotated by 90° about the X axis/), t('From the solved problems', 'من شيت المسائل المحلولة'))}`),

        page(html`${exam(own('o-ry', [2, 2], /^A rotation around the origin in the z-x plane/, /^Which rotation has the matrix/), ours)}`),

        page(html`
          <${H1}>${t('Scaling: multiply', 'الـ Scaling: اضرب')}</${H1}>
          <${Def}>${X('<b>Scaling</b> changes the size of an object. You expand or compress its dimensions by <b>multiplying</b> the coordinates by the scaling factors.', 'الـ <b>scaling</b> بيغير حجم الـ object: بتمده أو تضغطه لما <b>تضرب</b> الإحداثيات في الـ scaling factors.')}</${Def}>
          <${Raw} h=${"<p class=\"hf-cg6-l\">x' = x·sx , y' = y·sy , z' = z·sz</p>" + row(nm('S ='), m4(SY.S, off(SY.S)))} />
          <${P} small=${true}>${X('<b>Uniform scaling</b> (sx = sy = sz) preserves the original shape. If the factors are not all equal, the relative dimensions change (book).', 'الـ <b>uniform scaling</b> (العوامل التلاتة متساوية) بيحافظ على شكل الجسم. ولو مختلفين، النسب بتتغير (الكتاب).')}</${P}>
          <${Box} kind="watch">${S('Scaling about the origin changes the size <b>and repositions</b> the object. The box grows <b>and</b> runs away.', 'الـ scaling حوالين الـ origin بيغير الحجم <b>والمكان كمان</b>. الصندوق بيكبر <b>وبيبعد</b>.')}</${Box}>`, t('Scaling', 'الـ Scaling')),

        page(html`
          <${H1}>${t('Keep one point fixed', 'ثبّت نقطة')}</${H1}>
          <${OL} items=${A ? ['انقل الـ <b>fixed point للـ origin</b> ومعاها الـ object.', 'اعمل <b>scaling</b> بالنسبة للـ origin.', 'ارجع <b>بعكس نقلة</b> الخطوة 1.'] : ['Translate the object so that the <b>fixed point coincides with the origin</b>.', '<b>Scale</b> the object with respect to the origin.', 'Use the <b>inverse translation</b> of step 1 to return the object to its original position.']} />
          <${Raw} h=${row(nm('M = T(xf,yf,zf) S T(-xf,-yf,-zf)')) + row(m4(SY.SF, (i, j) => j === 3 && i < 3, 'k'))} />
          ${ex(t('Scale by 2 about (1, 2, 3)', 'كبر مرتين حوالين النقطة دي'), [t('Last column: (1 - 2) times the point.', 'آخر عمود: النقطة ' + b('(1, 2, 3)') + ' مضروبة في ' + b('(1 - 2)') + '.'), act(F2, V), t('The fixed point <b>stays</b>.', 'والـ fixed point <b>ثابتة</b>.')], true)}`),

        page(html`<${Fig} name="cg-6-fixed" head=${t('Three steps, one corner stays', 'تلات خطوات وركن واحد ثابت')} />`),

        page(html`
          ${exam(own('o-sc', [2], /^An object is scaled by S\(2, 3, 1\) about the fixed point/), ours)}
          <${H2}>${t('Book: the homogeneous trick', 'الكتاب: حيلة الرقم الرابع')}</${H2}>
          <${P} small=${true}>${X('Uniform scaling by s, changing only the <b>last</b> number:', 'الـ uniform scaling بمقدار s، وإنت بتغير <b>آخر</b> رقم بس:')}</${P}>
          <${Raw} h=${row(m4([[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 1, 0], [0, 0, 0, '1/s']], (i, j) => i === 3 && j === 3), m4([['x'], ['y'], ['z'], [1]]), '=', m4([['x'], ['y'], ['z'], ['1/s']], i => i === 3, 'k'))} />
          <${P} small=${true}>${X('Normalize the last number to 1: divide by 1/s. The point is <b>s times (x, y, z)</b>.', 'آخر رقم لازم يرجع 1، فاقسم الكل على ' + b('1/s') + ': النقطة بقت s في ' + b('(x, y, z)') + '.')}</${P}>`),
        page(html`
          <${H1}>${t('Reflection: flip one sign', 'الـ Reflection: اقلب إشارة')}</${H1}>
          <${P} small=${true}>${X('It emulates <b>reflective objects like mirrors and shiny surfaces</b>. The mirror can be the x-y, the y-z or the z-x plane.', 'بنقلد بيه <b>المرايات والأسطح اللامعة</b>. والمراية ممكن تكون الـ x-y أو الـ y-z أو الـ z-x plane.')}</${P}>
          <${Raw} h=${row(nm('Fxy'), m4(Mi(2), off(Mi(2))), nm('Fyz'), m4(Mi(0), off(Mi(0)))) + row(nm('Fzx'), m4(Mi(1), off(Mi(1))))} />
          <${TB} head=${true} cols="auto 1fr 1.1fr" rows=${[[t('Plane', 'المستوى'), t('New point', 'النقطة'), t('Diagonal', 'القطر')], ['x-y', b('(x, y, -z)'), b('1, 1, -1, 1')], ['y-z', b('(-x, y, z)'), b('-1, 1, 1, 1')], ['z-x', b('(x, -y, z)'), b('1, -1, 1, 1')]]} />
          <${Hand} red=${true}>${t('The y-z plane is the one in the finals: x flips.', 'الـ y-z plane هو بتاع الفاينال: x بتتقلب.')}</${Hand}>`, t('Reflection', 'الـ Reflection')),

        page(html`
          <${H2}>${t('Mirror on an axis', 'انعكاس حوالين محور')}</${H2}>
          <${P} small=${true}>${X('A reflection <b>about an axis</b> is equivalent to a <b>180° rotation about that axis</b>. About z: (x, y, z) goes to (-x, -y, z), so <b>two</b> signs change.', 'الانعكاس <b>حوالين محور</b> هو نفسه <b>لفة 180 درجة حوالين المحور ده</b>. حوالين z النقطة بتبقى ' + b('(-x, -y, z)') + '، يعني <b>إشارتين</b> بيتقلبوا.')}</${P}>
          <${Raw} h=${row(nm('Rz(180°) ='), m4(Ro(2, 180), off(Ro(2, 180))))} />
          <${Dumb} qa=${[
            [t('The slide says a reflection on a <b>plane</b> is a 180° rotation too. Is it?', 'السلايد بتقول إن الانعكاس على <b>plane</b> برضه لفة 180. صح؟'), t('‡ In the exam, write what the slide says: 180°. Strictly, no rotation inside 3D space changes only one sign.', 'خد بالك ‡: في الامتحان اكتب كلام السلايد، 180 درجة. لكن بدقة مفيش لفة جوه الـ 3D بتقلب إشارة واحدة بس.')],
            [t('So what does a plane reflection really do?', 'أمال الانعكاس على plane بيعمل إيه؟'), t('It turns a right hand system into a left hand one. Look at your right hand in a mirror.', 'بيحول النظام من right hand لـ left hand. بص على إيدك اليمين في المراية.')]
          ]} />`),

        page(html`<${Fig} name="cg-6-mirror" head=${t('Six mirrors, one triangle', 'ست مرايات ومثلث واحد')} />`),

        page(html`
          <${Fireside} sub=${t('Tonight: Rotation and Reflection argue about who turns the world.', 'الليلة: الـ Rotation والـ Reflection بيتخانقوا مين اللي بيقلب الدنيا.')} />
          <${Chat} names=${['Rotation', 'Reflection']} lines=${[
            [0, t('I need an axis <b>and</b> an angle. I am precise.', 'أنا محتاجة محور <b>وزاوية</b>. أنا دقيقة.')],
            [1, t('I need one plane. The <b>missing letter</b> flips. No sine, no cosine.', 'أنا محتاج plane واحد، والحرف <b>الناقص</b> بيتقلب. لا sin ولا cos.')],
            [0, t('At 180° about an axis I do your job.', 'عند 180 درجة أنا بعمل شغلك.')],
            [1, t('Only for an <b>axis</b>. On a plane I swap right hand and left hand. You never can.', 'مع <b>المحور</b> بس. على plane أنا ببدل right hand بـ left hand، وإنتي عمرك ما تقدري.')],
            [0, t('In the final we work together: me first, then you.', 'في الفاينال بنشتغل سوا: أنا الأول وبعدين إنت.')],
            [1, t('So I am written on your <b>left</b>.', 'يبقى أنا بتكتب على <b>شمالك</b>.')]
          ]} />`),

        page(html`
          ${exam(mq('q-rf', /^The point A\(3, 4, 1\) is reflected on the XY plane/), t('From the solved problems', 'من شيت المسائل المحلولة'))}
          <${Reveal} id="r-tri" label=${t('Show the whole triangle', 'ورّيني المثلث كله')}>${ex(t('Triangle on the XY plane: only z changes', 'المثلث على الـ XY plane: الـ z بس'), TRI.map((v, i) => row('ABC'[i] + pt(v) + ' → ' + 'ABC'[i] + "'" + pt(app(Mi(2), v)))), true)}</${Reveal}>`),

        page(html`
          <${H1}>${t('Shearing: push the deck', 'الـ Shearing: زق الكوتشينة')}</${H1}>
          <${Def}>${X('<b>Shearing</b> distorts the shape of an object such that the transformed shape appears as if the object were composed of <b>internal layers that had been caused to slide over each other</b>.', 'الـ <b>shearing</b> بيشوه شكل الـ object لحد ما يبان كأنه <b>طبقات جواه اتزحلقت فوق بعضها</b> (internal layers that slide over each other).')}</${Def}>
          <${P} small=${true}>${X('In 2D we shear relative to the x or the y axis. In 3D also relative to the <b>z axis</b>.', 'في الـ 2D بنعمل shear بالنسبة لمحور x أو y. وفي الـ 3D زاد <b>محور z</b>.')}</${P}>
          <${P} small=${true}>${X('It modifies object shapes, and it is <b>useful for perspective projections</b>: to draw a cube (3D) on a screen (2D), alter x and y by an amount proportional to the distance from z<sub>ref</sub>.', 'بيغير شكل الأجسام، <b>ومفيد في الـ perspective projection</b>: عشان ترسم مكعب 3D على شاشة 2D، غيّر x و y بمقدار بيتناسب مع البعد عن ' + b('z<sub>ref</sub>') + '.')}</${P}>
          <${Hand}>${t('Every box in this chapter is drawn like that!', 'كل صندوق في الفصل ده مرسوم كده!')}</${Hand}>`, t('Shearing', 'الـ Shearing')),

        page(html`
          <${H2}>${t('Three shears, one rule', 'تلاتة shear وقاعدة واحدة')}</${H2}>
          <${P} small=${true}>${X('With respect to an axis: <b>that coordinate stays</b>, and the other two take an amount proportional to it. The factors stand in <b>its column</b>.', 'الـ shear بالنسبة لمحور: <b>إحداثي المحور ثابت</b>، والتانيين بياخدوا مقدار بيتناسب معاه. والعوامل في <b>عمود المحور</b>.')}</${P}>
          <${Raw} h=${row(nm('SHz'), m4(SY.SHz, off(SY.SHz)), nm('SHx'), m4(SY.SHx, off(SY.SHx))) + row(nm('SHy'), m4(SY.SHy, off(SY.SHy)))} />
          <${TB} head=${true} cols="auto 1fr 1fr 1fr" rows=${[[t('axis', 'المحور'), "x'", "y'", "z'"], ['Z', 'x + z·shx', 'y + z·shy', '<b>z</b>'], ['X', '<b>x</b>', 'y + x·shy', 'z + x·shz'], ['Y', 'x + y·shx', '<b>y</b>', 'z + y·shz']]} />
          <${P} small=${true}>${X('The parameters can be any real values. For the z axis: planes perpendicular to z are <b>shifted</b> by an amount proportional to z.', 'العوامل ممكن تبقى أي رقم حقيقي. ومع محور z: كل مستوى عمودي على z <b>بيتزحلق</b> بمقدار بيتناسب مع z.')}</${P}>`),

        page(html`
          <${Box} kind="watch">${S('‡ The words turn around! <b>2D</b> "shear in x direction": x <b>changes</b>. <b>3D</b> "shear with respect to the x axis": x <b>stays</b> and the other two change.', 'خد بالك ‡: الكلام بيتعكس! في الـ <b>2D</b> كلمة shear in x معناها إن x <b>بتتغير</b>. وفي الـ <b>3D</b> كلمة w.r.t. the x axis معناها إن x <b>ثابتة</b> والتانيين بيتغيروا.')}</${Box}>
          ${ex(t('The slide cube: z axis, shx = shy = 1', 'مكعب السلايد: محور z والعاملين 1'), [t('The face z = 0 <b>stays</b>. The face z = 1 slides by (1, 1).', 'الوش اللي عند ' + b('z = 0') + ' <b>ثابت</b>. والوش اللي عند ' + b('z = 1') + ' بيتزحلق ' + b('(1, 1)') + '.'), row(pt([0, 0, 1]) + ' → ' + pt(app(Sh(2, 1, 1), [0, 0, 1]))), row(pt([1, 1, 1]) + ' → ' + pt(app(Sh(2, 1, 1), [1, 1, 1])))], true)}
          ${ex(t('Solved: C(1,1,3), shear in X axis, shy = 2, shz = 3', 'محلولة: النقطة C، shear على محور X، العاملين 2 و 3'), [act(Sh(0, 2, 3), SHT[2]), t('A(0,0,0) stays: its x is 0. B is your question, two pages on.', 'النقطة ' + b('A(0,0,0)') + ' مكانها لأن x بتاعتها صفر. و B سؤالك بعد صفحتين.')])}`),

        page(html`<${Fig} name="cg-6-layers" head=${t('Slide the layers', 'زحلق الطبقات')} />`),

        page(html`
          ${exam(mq('q-sh', /^The point B\(1, 1, 2\) is sheared in X axis/), t('From the solved problems', 'من شيت المسائل المحلولة'))}
          <${Reveal} id="r-sh" label=${t('Show the whole triangle', 'ورّيني المثلث كله')}>${html`<${Raw} h=${act(Sh(0, 2, 3), SHT[1]) + row(SHT.map((v, i) => 'ABC'[i] + "'" + pt(app(Sh(0, 2, 3), v))).join(' '))} />`}</${Reveal}>`),

        page(html`${exam(own('o-sh', [2, 1], /^The point \(1, 2, 3\) is sheared with respect to the y axis/, /^In a 3D shear with respect to the z axis/), ours)}`),
        page(html`
          <${H1}>${t('The exam matrix: two steps', 'مصفوفة الامتحان: خطوتين')}</${H1}>
          ${exam(html`<div>${S('A point (x,y,z) is rotated by an angle θ around the origin <b>in x-y plane</b>. Then the point is reflected <b>with respect to y-z plane</b>. Give the matrix at each step and the matrix of the entire sequence.', 'نقطة ' + b('(x,y,z)') + ' لفت بزاوية θ حوالين الـ origin <b>في الـ x-y plane</b>. وبعدين اتعكست <b>على الـ y-z plane</b>. اكتب مصفوفة كل خطوة ومصفوفة الـ sequence كلها.')}<p className="hf-p small"><b>${X('Sheet 4 Q1 · Final 2025/2026 · Final Summer 2023/2024 (5 marks)', 'جه في شيت 4 سؤال 1، وفاينال ' + b('2025/2026') + '، وفاينال صيف ' + b('2023/2024') + ' (5 درجات)')}</b></p></div>`)}
          <${TB} cols="auto 1fr" rows=${[[t('x-y plane', b('x-y plane')), t('z is missing: rotate about <b>z</b>', 'الناقص z: لف حوالين <b>z</b>')], [t('y-z plane', b('y-z plane')), t('x is missing: <b>x</b> changes its sign', 'الناقص x: إشارة <b>x</b> بتتقلب')]]} />
          <${Raw} h=${row(nm('R ='), m4(SY.Rz, off(SY.Rz)))} />
          <${Raw} h=${row(nm('F ='), m4(Mi(0), off(Mi(0))))} />`, t('The two-step exam question', 'سؤال الخطوتين')),

        page(html`
          <${H2}>${t('The entire sequence', 'الـ sequence كلها')}</${H2}>
          <${P} small=${true}>${X('The rotation is done first, so it stands at the <b>right</b>, next to the point: <b>M = F R</b>.', 'اللف حصل الأول، يبقى مكانه على <b>اليمين</b> جنب النقطة: ' + b('<b>M = F R</b>') + '.')}</${P}>
          <${Raw} h=${row(m4(Mi(0), off(Mi(0))), m4(SY.Rz, off(SY.Rz))) + row('=', m4(SY.FR, i => i === 0, 'k'))} />
          <${P} small=${true}>${X('F multiplies the <b>first row</b> of R by -1. Everything else stays.', 'الـ F بتضرب <b>أول صف</b> في R في سالب 1، والباقي زي ما هو.')}</${P}>
          <${Raw} h=${"<p class=\"hf-cg6-l\">x' = -x cosθ + y sinθ<br>y' = x sinθ + y cosθ , z' = z</p>"} />
          <${Hand}>${t('Write all three: R, F and M. The question asks for each.', 'اكتب التلاتة: R و F و M. السؤال طالبهم كلهم.')}</${Hand}>`),

        page(html`
          <${H2}>${t('The usual mistake: R F', 'الغلطة المشهورة: R F')}</${H2}>
          <${P} small=${true}>${X('Written in reading order, the point is reflected <b>first</b>. Now the first <b>column</b> of R changes its signs, not the first row:', 'لو كتبتهم بترتيب القراية يبقى الانعكاس حصل <b>الأول</b>. وساعتها أول <b>عمود</b> في R هو اللي إشاراته بتتقلب، مش أول صف:')}</${P}>
          <${Raw} h=${row(nm('R F ='), m4(SY.RF, (i, j) => j === 0 && i < 2, 'w'))} />
          <${Box} kind="pencil">${S('Close the last page. Fill in <b>M = F R</b>: tap a cell to change it.', 'املا ' + b('<b>M = F R</b>') + ' من دماغك: دوس على الخانة.')}
          <${Fill} id="f-fr" M=${SY.FR} holes=${[[0, 0], [0, 1], [1, 0], [1, 1]]} opts=${['cosθ', '-cosθ', 'sinθ', '-sinθ']} /></${Box}>`),

        page(html`<${Fig} name="cg-6-two" head=${t('Right order, wrong order', 'الترتيب الصح والترتيب الغلط')} />`),

        page(html`${exam(mq('q-s4', /^A point is rotated by θ around the origin in x-y plane, then reflected/), t('From Sheet 4', 'من شيت 4'))}`),

        page(html`
          <${H1}>${t('Two rotations', 'لفتين ورا بعض')}</${H1}>
          ${exam(html`<div>${S('A point is rotated by an angle θ around the origin <b>in x-y plane</b>. Then it is rotated by an angle β around the origin <b>in y-z plane</b>. Derive the transformation matrix for this two step process.', 'نقطة لفت بزاوية θ حوالين الـ origin <b>في الـ x-y plane</b>. وبعدين لفت بزاوية β <b>في الـ y-z plane</b>. هات مصفوفة الخطوتين.')}<p className="hf-p small"><b>${X('Final 2023/2024 (6 marks) · Final 2022/2023 (4 marks) · solved problems', 'جه في فاينال ' + b('2023/2024') + ' (6 درجات)، وفاينال ' + b('2022/2023') + ' (4 درجات)، وشيت المسائل')}</b></p></div>`)}
          <${P} small=${true}>${X('Step 1 is about <b>z</b> by θ, step 2 about <b>x</b> by β: <b>M = Rx(β) Rz(θ)</b>.', 'الخطوة 1 حوالين <b>z</b> بزاوية θ، والخطوة 2 حوالين <b>x</b> بزاوية β: ' + b('<b>M = Rx(β) Rz(θ)</b>') + '.')}</${P}>
          <${Raw} h=${row(nm('Rx(β)'), m4(SY.Rxb, off(SY.Rxb))) + row(nm('Rz(θ)'), m4(SY.Rz, off(SY.Rz)))} />`),

        page(html`
          <${H2}>${t('Multiply it out', 'كمّل الضرب')}</${H2}>
          <${P} small=${true}>${X('The slide solution stops at the product. Do not stop:', 'حل السلايد وقف عند شكل الضرب. إنت كمّل:')}</${P}>
          <${Raw} h=${row(nm('M ='), m4(SY.RR, i => i === 1, 'k'))} />
          ${ex(t('How row 2 is made', 'الصف 2 جه منين'), [t('Row 2 of Rx(β) is (0, cosβ, -sinβ, 0). So take cosβ times row 2 of Rz, minus sinβ times row 3 of Rz:', 'الصف 2 في ' + b('Rx(β)') + ' هو ' + b('(0, cosβ, -sinβ, 0)') + '. يبقى خد cosβ في الصف 2 بتاع Rz، ناقص sinβ في الصف 3:'), row('cosβ (sinθ, cosθ, 0)'), row('- sinβ (0, 0, 1)'), row('= (cosβ sinθ, cosβ cosθ, -sinβ)')], true)}
          <${P} small=${true}>${X('Row 1 of Rx is (1, 0, 0, 0): it just <b>copies</b> row 1 of Rz. Save time: work with the 3 × 3 part and write c and s.', 'الصف 1 في Rx <b>بينسخ</b> الصف 1 من Rz زي ما هو. ووفر وقتك: اشتغل بالجزء ' + b('3 × 3') + ' واكتب c و s.')}</${P}>`),

        page(html`
          <${H2}>${t('Check yourself with 90° and 90°', 'راجع نفسك بـ 90 و 90')}</${H2}>
          <${P} small=${true}>${X('Put θ = β = 90° and use the point (1, 2, 3).', 'حط الزاويتين 90 درجة وجرب على ' + b('(1, 2, 3)') + '.')}</${P}>
          ${ex(t('Step by step', 'خطوة خطوة'), [row(pt(V) + ' → ' + pt(app(Ro(2, 90), V)) + ' → ' + pt(app(Ro(0, 90), app(Ro(2, 90), V))))])}
          ${ex(t('With the one matrix', 'بالمصفوفة الواحدة'), [act(mul(Ro(0, 90), Ro(2, 90)), V)], true)}
          <${Box} kind="brain">${S('Swap the two rotations: first about x, then about z. Do you get the same point?', 'بدّل اللفتين: الأول حوالين x وبعدين حوالين z. هتطلع نفس النقطة؟')}
          <${Reveal} id="r-swap">${S('No: <b>' + pt(app(mul(Ro(2, 90), Ro(0, 90)), V)) + '</b>. The order matters.', 'لأ: ' + b('<b>' + pt(app(mul(Ro(2, 90), Ro(0, 90)), V)) + '</b>') + '. الترتيب بيفرق.')}</${Reveal}></${Box}>`),

        page(html`
          <${H1}>${t('Four matrices in one', 'أربع مصفوفات في واحدة')}</${H1}>
          ${ex(t('Example 1 of the solved problems', 'أول مثال في المسائل المحلولة'), [t('An object is scaled by a factor of 2 in the X direction about the origin. Then it is rotated by 45° positively about the X axis, <b>keeping the point (1,1,1) fixed</b>. Calculate the composite matrix.', 'جسم كبر مرتين في اتجاه X حوالين الـ origin. وبعدين لف 45 درجة موجب حوالين محور X <b>مع تثبيت النقطة ' + b('(1,1,1)') + '</b>. هات الـ composite matrix.')])}
          <${P} small=${true}>${X('"Keep fixed" always means <b>three</b> matrices: go, turn, come back.', 'كلمة fixed معناها دايمًا <b>تلات</b> مصفوفات: ودي، لف، رجع.')}</${P}>
          <${Raw} h=${row(nm('M1'), m4(Sc(2, 1, 1), off(Sc(2, 1, 1))), nm('M2'), m4(Tr(-1, -1, -1), off(Tr(-1, -1, -1)))) + row(nm('M3'), m4(SY.R45, off(SY.R45)), nm('M4'), m4(Tr(1, 1, 1), off(Tr(1, 1, 1))))} />
          <${P} small=${true}>${X('M1 = S(2,1,1), M2 = T(-1,-1,-1), M3 = Rx(45°), M4 = T(1,1,1).', 'عندنا ' + b('M1 = S(2,1,1)') + ' و ' + b('M2 = T(-1,-1,-1)') + ' و ' + b('M3 = Rx(45°)') + ' و ' + b('M4 = T(1,1,1)') + '.')}</${P}>`, t('A composite of four', 'Composite من أربعة')),

        page(html`
          <${Raw} h=${row(nm('C = M4 M3 M2 M1'))} />
          <${P} small=${true}>${X('The sheet stops here. Continue from the <b>right</b>:', 'الشيت وقف هنا. إحنا هنكمل من <b>اليمين</b>:')}</${P}>
          <${Raw} h=${row(nm('M2 M1 ='), m4(mul(Tr(-1, -1, -1), Sc(2, 1, 1)), (i, j) => j === 3 && i < 3)) + row(nm('M3 M2 M1 ='), m4(SY.C3, (i, j) => i > 0 && i < 3 && j > 0)) + row(nm('C ='), m4(SY.C, (i, j) => j === 3 && i < 3, 'k'))} />
          <${P} small=${true}>${X('<b>Check:</b> before the scaling the fixed point (1,1,1) was (0.5, 1, 1). C sends it to <b>' + pt(app(mul(Tr(1, 1, 1), mul(Ro(0, 45), mul(Tr(-1, -1, -1), Sc(2, 1, 1)))), [.5, 1, 1])) + '</b>.', '<b>المراجعة:</b> قبل التكبير النقطة الثابتة كانت ' + b('(0.5, 1, 1)') + '، والـ C بتوديها ' + b('<b>' + pt(app(mul(Tr(1, 1, 1), mul(Ro(0, 45), mul(Tr(-1, -1, -1), Sc(2, 1, 1)))), [.5, 1, 1])) + '</b>') + '.')}</${P}>`),

        page(html`<${Fig} name="cg-6-composite" head=${t('One matrix at a time', 'مصفوفة مصفوفة')} />`),

        page(html`${exam(mq('q-cp', /^An object is scaled by M/), t('From the solved problems', 'من شيت المسائل المحلولة'))}`),

        page(html`${exam(own('o-ord', [2, 2], /^In which order do the matrices stand/, /^What is the difference between specifying a rotation/), ours)}`),
        page(html`
          <${H1}>${t('Pitch, yaw, roll', 'الـ Pitch والـ Yaw والـ Roll')}</${H1}>
          <${P} small=${true}>${X('From the course book. The three <b>canonical rotation axes</b> are X, Y and Z, and aviation has names for them:', 'من كتاب المادة. المحاور الأساسية (canonical axes) هي X و Y و Z، وليهم أسماء من الطيران:')}</${P}>
          <${TB} cols="auto 1fr" rows=${[['X', t('<b>pitch</b>', 'اسمها <b>pitch</b>')], ['Y', t('<b>yaw</b> or <b>heading</b>', 'اسمها <b>yaw</b> أو <b>heading</b>')], ['Z', t('<b>roll</b> (sometimes used for any rotation)', 'اسمها <b>roll</b> (وساعات لأي لفة)')]]} />
          <${P} small=${true}>${X('Combined, with translations, they can specify <b>any general rotation</b>.', 'ولما نركبهم مع translations نعمل <b>أي لفة</b> في الدنيا.')}</${P}>
          ${exam(own('o-pyr', [2], /^In aviation terms/), ours)}`, t('From the book: any axis', 'من الكتاب: أي محور')),

        page(html`
          <${H2}>${t('Axis parallel to x, y or z: 3 steps', 'محور موازي لـ x أو y أو z: 3 خطوات')}</${H2}>
          <${OL} items=${A ? ['انقل لحد ما المحورين <b>ينطبقوا</b>.', 'لف الزاوية المطلوبة.', 'رجع المحور <b>لمكانه</b>.'] : ['Translate so the rotation axis coincides with the <b>coordinate axis</b>.', 'Rotate through the specified angle.', 'Translate so the axis returns to its <b>original position</b>.']} />
          <${H2}>${t('Arbitrary axis: 5 steps', 'محور مايل: 5 خطوات')}</${H2}>
          <${OL} items=${A ? ['انقل لحد ما المحور <b>يعدي على الـ origin</b>.', 'لف لحد ما المحور <b>ينطبق على محور أساسي</b>.', 'لف الزاوية المطلوبة.', 'رجع المحور <b>لاتجاهه</b> الأصلي.', 'رجع المحور <b>لمكانه</b> الأصلي.'] : ['Translate so the axis <b>passes through the origin</b>.', 'Rotate so the axis <b>coincides with a principal axis</b>.', 'Rotate through the specified angle.', 'Return the axis to its original <b>orientation</b>.', 'Return the axis to its original <b>position</b>.']} />
          <${Hand}>${t('Go there, do it, undo it backwards. (Our summary.)', 'روح، اعمل، وارجع بضهرك. (الملخص من عندنا.)')}</${Hand}>`),

        page(html`
          <${H2}>${t('Seven matrices', 'سبع مصفوفات')}</${H2}>
          <${P} small=${true}>${X('In the book, step 2 uses <b>two</b> rotations: about the <b>x axis</b> to place the rotation axis in the xz plane, then about the <b>y axis</b> to align it with the z axis.', 'في الكتاب الخطوة 2 بتتعمل <b>بلفتين</b>: حوالين <b>x</b> عشان المحور ييجي في الـ xz plane، وبعدين حوالين <b>y</b> عشان ينطبق على z.')}</${P}>
          ${ex(t('In our column convention ‡', 'بنظام الأعمدة بتاعنا ‡'), [row(nm('M = T<sup>-1</sup> Rx<sup>-1</sup> Ry<sup>-1</sup> Rz(θ) Ry Rx T')), t('Read it from the right. The last three <b>undo the first three in reverse order</b>.', 'اقراها من اليمين. آخر تلاتة <b>بيلغوا أول تلاتة بالترتيب المعكوس</b>.')], true)}
          <${Box} kind="watch">${S('‡ On that page the book prints the translation -x<sub>1</sub>, -y<sub>1</sub>, -z<sub>1</sub> in the last <b>row</b>. That is the row-vector form. With our column vectors it stands in the last <b>column</b>.', 'خد بالك ‡: الكتاب في الصفحة دي حاطط النقل في آخر <b>صف</b>، وده نظام الـ row vectors. إحنا شغالين بأعمدة، فمكانه آخر <b>عمود</b>.')}</${Box}>`),

        page(html`<${Fig} name="cg-6-anyaxis" head=${t('Seven matrices, one slanted axis', 'سبع مصفوفات ومحور مايل')} />`),

        page(html`
          <${H1}>${t('Six tiny shears', 'ست shears صغيرين')}</${H1}>
          <${P} small=${true}>${X('Book: the <b>basic form</b> is the identity with <b>one</b> non-zero off-diagonal element in the upper left 3 × 3 part. Six places, six shears.', 'الكتاب: أبسط shear هو identity وفيه <b>رقم واحد</b> بره القطر في الجزء ' + b('3 × 3') + '. ست أماكن يعني ست shears.')}</${P}>
          <${Raw} h=${row(nm('HXZ(s) ='), m4([[1, 0, 's', 0], [0, 1, 0, 0], [0, 0, 1, 0], Z4], (i, j) => i === 0 && j === 2))} />
          <${P} small=${true}>${X('<b>1st</b> letter: the coordinate that is <b>changed</b> (the row). <b>2nd</b> letter: the one that <b>does</b> the shearing (the column).', 'الحرف <b>الأول</b>: الإحداثي اللي <b>بيتغير</b> (الصف). والحرف <b>التاني</b>: اللي <b>بيعمل</b> التغيير (العمود).')}</${P}>
          <${TB} cols="auto 1fr auto 1fr" rows=${[['XY', "x' = x + s·y", '<b>XZ</b>', "x' = x + s·z"], ['YX', "y' = y + s·x", '<b>YZ</b>', "y' = y + s·z"], ['ZX', "z' = z + s·x", '<b>ZY</b>', "z' = z + s·y"]]} />
          <${P} small=${true}>${X('<b>Shears along planes</b> put two factors in one <b>column</b>: the three slide matrices. <b>Shears parallel to an axis</b> put two in one <b>row</b>:', 'الـ <b>shear على مستوى</b> فيه عاملين في <b>عمود</b> واحد: دي مصفوفات السلايدز. والـ <b>shear الموازي لمحور</b> فيه عاملين في <b>صف</b> واحد:')}</${P}>
          <${Raw} h=${"<p class=\"hf-cg6-l\">x' = x + shx1·y + shx2·z</p>"} />`, t('From the book: shears and rigid', 'من الكتاب: shears و rigid')),

        page(html`
          <${H2}>${t('Rigid transformation', 'الـ Rigid transformation')}</${H2}>
          <${Def}>${X('A combination of <b>rotation and translation without scaling</b>. It "moves" an object from one 3D pose to another.', 'هي <b>rotation مع translation من غير scaling</b>. بتنقل الـ object من وضع 3D لوضع تاني.')}</${Def}>
          <${Raw} h=${row(nm('M = T R ='), m4([['r11', 'r12', 'r13', 'Δx'], ['r21', 'r22', 'r23', 'Δy'], ['r31', 'r32', 'r33', 'Δz'], Z4], (i, j) => j === 3 && i < 3, 'k'))} />
          <${Box} kind="pencil">${S('Rigid or not?', 'الـ sequence دي rigid ولا لأ؟')}
          <${Gap} h=${5} /><${Sort} id="s-rigid" bins=${[[t('yes', 'أيوه'), t('rigid', 'rigid')], [t('no', 'لأ'), t('not rigid', 'مش rigid')]]} items=${[[t('rotate, then translate', 'لف وبعدين انقل'), 0], [t('translate, then scale by 2', 'انقل وبعدين كبر مرتين'), 1], [t('two rotations', 'لفتين ورا بعض'), 0]]} /></${Box}>`),

        page(html`${exam(own('o-last', [2, 2, 2], /^The point \(0, 1, 0\) is rotated by 90° about the x axis/, /^A translation moves \(1, -2, 4\)/, /^True or False: a 3D reflection about an axis/), ours)}`),

        page(html`
          <${H1}>${t('Exam corner', 'ركن الامتحان')}</${H1}>
          <${TB} head=${true} cols="1.35fr 1fr" rows=${[[t('What came', 'اللي جه'), t('Where', 'فين')],
            [t('rotate θ in x-y, then reflect in y-z: <b>F R</b>', 'لف في x-y وبعدين اعكس على y-z: ' + b('<b>F R</b>')), t('Final 2025/2026, Summer 2023/2024 (5)', 'فاينال ' + b('2025/2026') + ' وصيف ' + b('2023/2024') + ' (5 درجات)')],
            [t('rotate θ in x-y, then β in y-z: <b>Rx(β) Rz(θ)</b>', 'لف θ في x-y وبعدين β في y-z: ' + b('<b>Rx(β) Rz(θ)</b>')), t('Final 2023/2024 (6), 2022/2023 (4)', 'فاينال ' + b('2023/2024') + ' (6) و ' + b('2022/2023') + ' (4)')],
            [t('MCQ: P(5,7,3), T(-2,-1,3) gives <b>(3,6,6)</b>', 'اختياري النقل: الناتج ' + b('<b>(3,6,6)</b>')), t('three finals', 'تلات فاينالات')]]} />
          <${P} small=${true}>${X('<b>How to write the two-step answer:</b>', '<b>اكتب إجابة الخطوتين كده:</b>')}</${P}>
          <${OL} items=${A ? ['ترجم كل plane لحرفه الناقص.', 'اكتب مصفوفة كل خطوة ' + b('4 × 4') + '.', 'اكتب الضرب، <b>أول خطوة على اليمين</b>.', 'اضرب وكمّل للناتج.', 'راجع بـ 90 درجة ونقطة سهلة.'] : ['Translate each plane into its missing letter.', 'Write the 4 × 4 matrix of each step.', 'Write the product, <b>first step at the right</b>.', 'Multiply it out.', 'Check with 90° and an easy point.']} />
          <${P} small=${true}>${X('Shearing, fixed points and arbitrary axes have no question in the papers we have. The solved problems train the first two: do not skip them.', 'الـ shearing والـ fixed point والمحور المايل ماجوش في الامتحانات اللي معانا. بس المسائل المحلولة فيها أول اتنين، فماتسيبهمش.')}</${P}>`, t('Exam corner', 'ركن الامتحان')),

        page(html`
          <${Bullets} items=${A ? [
            'الـ 3D هو الـ 2D وزيادة z: نقطة من 4 أرقام ومصفوفة ' + b('4 × 4') + '.',
            'الـ translation جمع، ومكانه <b>آخر عمود</b>. والـ scaling ضرب، ومكانه <b>القطر</b>.',
            'الـ plane في السؤال؟ دور على <b>الحرف الناقص</b>.',
            'اللف: إحداثي المحور ثابت، وصفه وعموده زي الـ identity. وفي Ry السالب في <b>الصف التالت</b>.',
            'الانعكاس على plane بيقلب إشارة واحدة، وحوالين محور بيقلب <b>اتنين</b> (لفة 180).',
            'الـ 3D shear بالنسبة لمحور: إحداثيه <b>ثابت</b>، والعوامل في عموده.',
            'كلمة fixed point: ودي للـ origin، اعمل، رجع.',
            'أول خطوة <b>أقصى اليمين</b>: لف وبعدين اعكس يعني ' + b('F R') + '.',
            'محور مايل: سبع مصفوفات، وآخر تلاتة بيلغوا أول تلاتة.',
            'الـ rigid يعني rotation و translation من غير scaling.'
          ] : [
            '3D is 2D plus z: a point of 4 numbers and a 4 × 4 matrix.',
            'Translation adds and stands in the <b>last column</b>. Scaling multiplies and stands on the <b>diagonal</b>.',
            'A plane in the question? Find the <b>missing letter</b>.',
            'Rotation: the axis coordinate stays; its row and column are those of the identity. In Ry the minus is in the <b>third row</b>.',
            'Reflection on a plane flips one sign, about an axis <b>two</b> (a 180° rotation).',
            '3D shear w.r.t. an axis: that coordinate <b>stays</b>; the factors are in its column.',
            'Fixed point: to the origin, do it, come back.',
            'The first step stands at the <b>far right</b>: rotate, then reflect is F R.',
            'Arbitrary axis: seven matrices, the last three undo the first three.',
            'Rigid = rotation and translation, no scaling.'
          ]} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('You can move anything now', 'دلوقتي تقدر تحرّك أي حاجة')}</${H1}>
            <${P}>${t('Five transformations, one 4 × 4 matrix, one missing letter.', 'خمس تحويلات، ومصفوفة واحدة، وحرف ناقص واحد.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [6], t: Date.now() } }}>${t('Take the Lecture 6 quiz', 'حل كويز المحاضرة 6')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 6, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 6, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
