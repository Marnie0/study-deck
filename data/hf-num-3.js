// Head First chapter for Numerical Analysis Lecture 3 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Gauss-Seidel: use each new value at once; the formula, Jacobi against Gauss-Seidel, the lecture's examples, the solved exercises, the relative error stop, diagonal dominance, the order of the equations, the rocket, Sheet 1 and the papers.
// Every iteration, error and dominance check is computed on the page from the coefficients; every fact comes from the lecture's notes; analogies and drills marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.num = H.chapters.num || {};
  const { html, T } = H.K;

  if (!document.getElementById('hf-css-num3')) {
    const s = document.createElement('style'); s.id = 'hf-css-num3';
    s.textContent = `
.hfb .hf-num3-ex{ border:1.6px solid var(--hf-line); border-radius:8px; padding:6px 10px; background:var(--paper); } .hfb .hf-num3-ex.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 26%, transparent); }
.hfb .hf-num3-ex > b.t{ display:block; font:800 13.5px/1.3 var(--body); color:var(--hf-k); margin-bottom:2px; } .hfb .hf-num3-ex > div{ margin:0; font-size:14px; line-height:1.4; color:var(--ink); }
.hf-ar .hf-num3-ex > b.t, .hf-ar .hf-num3-ex > div{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-num3-m{ direction:ltr; unicode-bidi:isolate; text-align:left; font:500 14px/1.4 var(--body); color:var(--ink); } .hf-ar .hfb .hf-num3-m, .hf-ar .hf-num3-m{ font-family:var(--body); }
.hfb .hf-num3-m > div{ padding:1px 0; } .hfb .hf-num3-m.w > div{ line-height:1.95; } .hfb .hf-num3-m.c{ text-align:center; } .hfb .hf-num3-m sub, .hfb .hf-num3-m sup, .hfb .hf-num3-tb sub, .hfb .hf-num3-tb sup{ font-size:.72em; line-height:0; }
.hfb .hf-num3-x{ font-style:italic; font-family:"STIX Two Math", Georgia, serif; font-size:1.08em; white-space:nowrap; direction:ltr; unicode-bidi:isolate; } .hfb .hf-num3-x sub, .hfb .hf-num3-x sup{ font-style:normal; font-size:.72em; line-height:0; }
.hfb .hf-num3-f{ display:inline-block; vertical-align:middle; text-align:center; line-height:1.12; font-size:.92em; margin:0 2px; } .hfb .hf-num3-f > span{ display:block; padding:0 3px; } .hfb .hf-num3-f > span + span{ border-top:1.4px solid currentColor; }
.hfb .hf-num3-nw{ white-space:nowrap; } .hfb .hf-num3-n{ color:var(--ok); font-weight:800; } .hfb .hf-num3-dg{ background:color-mix(in srgb, var(--hf-red) 15%, transparent); border-radius:4px; padding:0 3px; font-weight:700; }
.hfb .hf-num3-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; } .hfb .hf-num3-tb > span{ padding:4px 6px; font-size:13.5px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); display:flex; align-items:center; font-variant-numeric:tabular-nums; }
.hfb .hf-num3-tb > span.h{ font:800 13px/1.25 var(--body); background:var(--hf-line); color:var(--paper); } .hfb .hf-num3-tb > span.k{ background:var(--hf-grey); font-weight:600; } .hf-ar .hf-num3-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; } .hf-ar .hf-num3-tb[dir=ltr] > span{ font-family:var(--body); line-height:1.35; }
.hfb .hf-num3-tb.s > span{ font-size:13px; padding:3px 4px; justify-content:center; }
.hfb .hf-num3-tab{ display:flex; gap:4px; margin:0 0 7px; direction:ltr; } .hfb .hf-num3-tab button{ flex:1 1 0; min-width:0; min-height:32px; padding:2px; font:700 13px/1.1 var(--body); border:1.5px solid var(--faint); border-radius:7px; background:var(--paper); color:var(--ink); cursor:pointer; } .hfb .hf-num3-tab button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
`;
    document.head.appendChild(s);
  }

  /* the methods, computed on the page */
  const one = (S, x, i) => (S.b[i] - S.A[i].reduce((s, a, j) => j === i ? s : s + a * x[j], 0)) / S.A[i][i];
  const gs = (S, x) => { const y = [...x]; S.b.forEach((_, i) => { y[i] = one(S, y, i); }); return y; };
  const ja = (S, x) => S.b.map((_, i) => one(S, x, i));
  const run = (S, n, f) => { const R = [S.x0 || S.b.map(() => 0)]; for (let k = 0; k < n; k++) R.push((f || gs)(S, R[k])); return R; };
  const err = (n, o) => Math.max(...n.map((v, j) => Math.abs((v - o[j]) / v) * 100));
  const ord = (S, o) => ({ ...S, A: o.map(r => S.A[r]), b: o.map(r => S.b[r]) });
  const off = (r, i) => r.reduce((s, a, j) => j === i ? s : s + Math.abs(a), 0);
  const L1 = { A: [[8, 1, 1], [1, 8, 1], [1, 1, 8]], b: [10, 10, 10] }, L2 = { A: [[10, -1, 2, 0], [-1, 11, -1, 3], [2, -1, 10, -1], [0, 3, -1, 8]], b: [6, 25, -11, 15] };
  const EX = { A: [[3, -1, 1], [3, 6, 2], [3, 3, 7]], b: [1, 0, 4] }, X4 = { A: [[4, 1, -1, 1], [1, 4, -1, -1], [-1, -1, 5, 1], [1, -1, 1, 3]], b: [-2, -1, 0, 1] }, P9 = { A: [[10, -1, 0], [-1, 10, -2], [0, -2, 10]], b: [9, 7, 6] };
  const SA = { A: [[12, 3, -5], [1, 5, 3], [3, 7, 13]], b: [1, 28, 76] }, SB = { A: [[1, 2, 1], [2, 5, 3], [1, 3, 4]], b: [2, 1, 5] }, SC = { A: [[0, 1, 1], [1, 2, 2], [2, 1, 2]], b: [1, 1, 3] }, SD = { A: [[5, 1, 1], [2, 6, 1], [1, 2, 9]], b: [7, 9, 12] };
  const RK = { A: [[25, 5, 1], [64, 8, 1], [144, 12, 1]], b: [106.8, 177.2, 279.2], x0: [1, 2, 5], v: 'a' }, B19 = { ...SA, x0: [1, 0, 1] }, B20 = ord(B19, [2, 1, 0]), NO = { A: [[1, 1, 1], [2, 3, 4], [1, 7, 1]], b: [3, 9, 9] };
  /* writing numbers and equations */
  const mi = s => String(s).replace('-', '−'), fx = (v, d) => mi((/^-0(\.0+)?$/.test(v.toFixed(d)) ? v.toFixed(d).slice(1) : v.toFixed(d)));
  const sh = (v, d) => { const s = fx(v, d); return /\./.test(s) ? s.replace(/\.?0+$/, '') : s; };                       // short: 1.250000 -> 1.25
  const sig = (v, n) => { const e = Math.floor(Math.log10(Math.abs(v))) + 1; return e >= n ? mi(Math.round(v / 10 ** (e - n)) * 10 ** (e - n)) : fx(v, n - e); };   // n significant digits, like the book's tables
  const xx = (j, k, v) => `<span class="hf-num3-x">${v || 'x'}<sub>${j + 1}</sub>${k == null ? '' : `<sup>(${k})</sup>`}</span>`;
  const fr = (a, b) => `<span class="hf-num3-f"><span>${a}</span><span>${b}</span></span>`, nw = s => `<span class="hf-num3-nw">${s}</span>`, b = s => `<bdi dir="ltr">${s}</bdi>`;
  const sum = ts => ts.filter(t => t[0]).map(([c, t], q) => nw(`${c < 0 ? (q ? '− ' : '−') : q ? '+ ' : ''}${t === '' ? Math.abs(c) : (Math.abs(c) === 1 ? '' : Math.abs(c)) + t}`)).join(' ') || '0';
  const eq = (S, i, mark) => sum(S.A[i].map((c, j) => [c, xx(j, null, S.v)])).replace(mark ? new RegExp(`(\\d*<span class="hf-num3-x">[a-z]<sub>${i + 1}</sub></span>)`) : '~', '<span class="hf-num3-dg">$1</span>') + ` = ${mi(S.b[i])}`;
  const rhs = (S, i, put) => { const a = S.A[i][i]; return `${a === 1 ? '' : fr(1, a)} [ ${sum([[S.b[i], ''], ...S.A[i].map((c, j) => { const p = put(j); return [j === i || p == null ? 0 : -c, p]; })])} ]`; };
  const M = ({ lines, w, c }) => html`<div className=${'hf-num3-m hf-in' + (w ? ' w' : '') + (c ? ' c' : '')}>${lines.map((l, i) => html`<div key=${i} dangerouslySetInnerHTML=${{ __html: l }}></div>`)}</div>`;
  const Sys = ({ S, mark, c = true }) => html`<${M} c=${c} lines=${S.b.map((_, i) => eq(S, i, mark))} />`;
  // the formulas with their iteration numbers: new values in green
  const Forms = ({ S, at }) => html`<${M} w=${true} lines=${S.b.map((_, i) => `${xx(i, at ? at : 'k', S.v)} = ` + rhs(S, i, j => j < i ? `<span class="hf-num3-n">${xx(j, at || 'k', S.v)}</span>` : xx(j, at ? at - 1 : 'k−1', S.v)))} />`;
  // the arithmetic of iteration k: values put in (dv decimals, zeros left out), result with d decimals
  const Work = ({ S, k, d = 6, dv = 6, zero, f }) => { const R = run(S, k, f), o = R[k - 1], n = R[k], isN = j => i => f !== ja && j < i;
    return html`<${M} w=${true} lines=${S.b.map((_, i) => `${xx(i, null, S.v)} = ` + rhs(S, i, j => { const nu = isN(j)(i), v = nu ? n[j] : o[j]; if (v === 0 && !zero) return null; const s = `${v < 0 ? '(' : ''}${sh(v, dv)}${v < 0 ? ')' : ''}`; return (Math.abs(S.A[i][j]) === 1 ? '' : '·') + (nu ? `<span class="hf-num3-n">${s}</span>` : s); }) + ` = ${nw('<b>' + sh(n[i], d) + '</b>')}`)} />`; };
  const Ex = ({ t, k, children }) => html`<div className=${'hf-num3-ex hf-in' + (k ? ' k' : '')}>${t && html`<b className="t">${T(t)}</b>`}${[].concat(children).filter(Boolean).map((x, i) => html`<div key=${i}>${typeof x === 'string' ? T(x) : x}</div>`)}</div>`;
  const TB = ({ cols, rows, ltr, sm }) => html`<div className=${'hf-num3-tb hf-in' + (sm ? ' s' : '')} dir=${ltr ? 'ltr' : null} style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
  // several questions of the doctors on one page, one open at a time (labels: the paper)
  function Set1({ id, names, qs }) { const [i, setI] = H.K.useSlot(id, 0), q = qs[i]; return html`<div><div className="hf-num3-tab">${names.map((n, j) => html`<button key=${j} aria-pressed=${String(i === j)} onClick=${() => setI(j)}>${n}</button>`)}</div><${H.K.MCQ} key=${i} id=${id + '-' + i} q=${q[0]} why=${q[1]} /></div>`; }

  H.chapters.num[3] = {
    title: 'Gauss-Seidel Iterative Method', kicker: 'Chapter 3', run: 'use the freshest value',
    ar: { title: 'طريقة Gauss-Seidel', kicker: 'الفصل 3', run: 'استخدم أحدث قيمة' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Fig, Sort, MCQ, Reveal, Grow, Gap, Go, UL } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 3), arQ = ((window.AR && window.AR.num && window.AR.num.lectures && window.AR.num.lectures[3]) || {}).quiz || [];
      const norm = s => String(s).replace(/<[^>]+>/g, '').replace(/[\s\u2061]+/g, ''), noref = s => String(s).replace(/\s*\(L\d[^()]*\)\s*$/, '');
      const get = re => { const i = lec.quiz.findIndex(x => re.test(norm((x.src || 'own') + '|' + x.q))), q = lec.quiz[i]; return q ? [Object.assign({}, q, { o: q.o.map(o => [o[0], noref(o[1])]) }), arQ[i] && arQ[i].map(noref)] : null; };   // the pattern sees "source|question" without spaces and tags
      const mq = (id, re) => { const g = get(re); return g && html`<${MCQ} id=${id} q=${g[0]} why=${g[1]} />`; };
      const set = (id, names, ...res) => html`<${Set1} id=${id} names=${names} qs=${res.map(get)} />`;
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<p className="hf-p small">${X(en, ar)}</p>`;
      const ex = (tt, kids, k) => html`<${Ex} t=${tt} k=${k}>${kids}</${Ex}>`;
      const exam = (el, title) => html`<${Box} kind="exam" title=${title}>${el}</${Box}>`;
      const tab = (Sy, n, d, f) => { const R = run(Sy, n, f); return html`<${TB} ltr=${true} sm=${true} cols=${`24px repeat(${Sy.b.length}, 1fr)`} rows=${[['k', ...Sy.b.map((_, j) => xx(j))], ...R.slice(1).map((r, k) => [String(k + 1), ...r.map(v => fx(v, d))])]} />`; };
      const GS = 'Gauss-Seidel', it = k => t('Iteration ' + k, 'الدورة ' + k);
      const G9 = run(B19, 6), G20 = run(B20, 6), GR = run(RK, 6);
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('A friend asks you for the bus time. You have <b>yesterday\'s</b> message and one that came <b>a minute ago</b>. Which one do you send him?', 'صاحبك بيسألك على معاد الأتوبيس. معاك رسالة من <b>امبارح</b> ورسالة وصلت <b>من دقيقة</b>. هتبعتله أنهي واحدة؟')}</${Box}>
          <${P} small=${true}>${X('The new one, of course. Jacobi sends yesterday\'s message until the whole new day is ready. <b>Gauss-Seidel sends the freshest one at once.</b> That is the whole chapter. (Our analogy.)', 'الجديدة طبعا. طريقة Jacobi بتفضل تبعت رسالة امبارح لحد ما اليوم الجديد يخلص كله. أما <b>Gauss-Seidel فبتبعت أحدث واحدة فورا.</b> وده الفصل كله. (تشبيه من عندنا.)')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span className="hf-num3-n">0.9</span><span>${X('A <b>green</b> number or letter is <b>new</b>: found in this iteration.', 'أي رقم أو حرف <b>أخضر</b> يبقى <b>جديد</b>: لسه محسوب في نفس الدورة.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('A slip in the slides or the book, corrected, or a small addition of ours.', 'غلطة في السلايد أو الكتاب واتصلّحت، أو إضافة صغيرة من عندنا.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('You need Lecture 2: Jacobi, the zero start and the stopping rule.', 'محتاج من محاضرة 2: طريقة Jacobi والبداية بأصفار وشرط الوقوف.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">3</span><span className="t">${A ? html`الفصل التالت<br/>طريقة Gauss-Seidel` : html`Chapter three<br/>Gauss-Seidel`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Fresh Values Only', 'أحدث قيمة بس')}</${H1}></div>
          <${Talk} who="table">${X('I am Jacobi. I compute the <b>whole</b> new row from the old row. Then I change rows.', 'أنا Jacobi. بحسب الصف الجديد <b>كله</b> من الصف القديم، وبعدها أبدّل.')}</${Talk}>
          <${Talk} who="dev" flip=${true}>${X('But when you reach ' + xx(1) + ', you already have a new ' + xx(0) + '. Why don\'t you use it?', 'بس لما بتوصل لـ ' + b(xx(1)) + ' بيبقى معاك ' + b(xx(0)) + ' جديد. ليه ما بتستخدموش؟')}</${Talk}>
          <${P}>${X('That question is the <b>Gauss-Seidel</b> method: a possible <b>improvement</b> of Jacobi. Both solve a system of linear equations ' + "<math><mrow><mi>A</mi><mi>x</mi><mo>=</mo><mi>b</mi></mrow></math>" + ' by iteration.', 'السؤال ده هو طريقة <b>Gauss-Seidel</b>: <b>تحسين</b> لطريقة Jacobi. والاتنين بيحلوا نظام معادلات خطية ' + "<math><mrow><mi>A</mi><mi>x</mi><mo>=</mo><mi>b</mi></mrow></math>" + ' بالتكرار.')}</${P}>
          <${Hand} arrow="right">${t('Every choice paper asks one to four questions from here!', 'كل ورقة اختياري فيها من سؤال لأربعة من هنا!')}</${Hand}>`, t('The idea', 'الفكرة')),

        page(html`
          <${H1}>${t('The observation', 'الملاحظة')}</${H1}>
          <${P} small=${true}>${X('<b>In Jacobi</b>, the components of ' + "<math><msup><mi>x</mi><mrow class=\"tml-sml-pad\"><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>k</mi><mo>−</mo><mn>1</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></msup></math>" + ' are used to compute <b>all</b> the components ' + "<math><msubsup><mi>x</mi><mi>i</mi><mrow class=\"tml-sml-pad\"><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>k</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></msubsup></math>" + '.', '<b>في Jacobi</b> بنستخدم قيم الدورة القديمة ' + "<math><msup><mi>x</mi><mrow class=\"tml-sml-pad\"><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>k</mi><mo>−</mo><mn>1</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></msup></math>" + ' عشان نحسب <b>كل</b> المجاهيل الجديدة ' + "<math><msubsup><mi>x</mi><mi>i</mi><mrow class=\"tml-sml-pad\"><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>k</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></msubsup></math>" + '.')}</${P}>
          <${P} small=${true}>${X('But when we reach ' + "<math><msubsup><mi>x</mi><mi>i</mi><mrow class=\"tml-sml-pad\"><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>k</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></msubsup></math>" + ' with ' + "<math><mrow><mi>i</mi><mo>&gt;</mo><mn>1</mn></mrow></math>" + ', these are <b>already computed</b>:' + "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><msubsup><mi>x</mi><mn>1</mn><mrow class=\"tml-sml-pad\"><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>k</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></msubsup><mo separator=\"true\">,</mo><mtext> </mtext><msubsup><mi>x</mi><mn>2</mn><mrow class=\"tml-sml-pad\"><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>k</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></msubsup><mo separator=\"true\">,</mo><mtext> </mtext><mi>…</mi><mo separator=\"true\">,</mo><mtext> </mtext><msubsup><mi>x</mi><mrow><mi>i</mi><mo>−</mo><mn>1</mn></mrow><mrow class=\"tml-sml-pad\"><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>k</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></msubsup></mrow></math>" + 'and they are expected to be <b>better</b> approximations to the solution than the old ones.', 'بس لما نوصل لـ ' + "<math><msubsup><mi>x</mi><mi>i</mi><mrow class=\"tml-sml-pad\"><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>k</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></msubsup></math>" + ' و ' + "<math><mrow><mi>i</mi><mo>&gt;</mo><mn>1</mn></mrow></math>" + '، القيم دي بتكون <b>اتحسبت خلاص</b>:' + "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><msubsup><mi>x</mi><mn>1</mn><mrow class=\"tml-sml-pad\"><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>k</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></msubsup><mo separator=\"true\">,</mo><mtext> </mtext><msubsup><mi>x</mi><mn>2</mn><mrow class=\"tml-sml-pad\"><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>k</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></msubsup><mo separator=\"true\">,</mo><mtext> </mtext><mi>…</mi><mo separator=\"true\">,</mo><mtext> </mtext><msubsup><mi>x</mi><mrow><mi>i</mi><mo>−</mo><mn>1</mn></mrow><mrow class=\"tml-sml-pad\"><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>k</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></msubsup></mrow></math>" + 'والمتوقع إنها <b>أقرب</b> للحل من القديمة.')}</${P}>
          <${Def}>${X('<b>Gauss-Seidel:</b> compute ' + "<math><msubsup><mi>x</mi><mi>i</mi><mrow class=\"tml-sml-pad\"><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>k</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></msubsup></math>" + ' using the <b>most recently calculated values</b>.', '<b>طريقة Gauss-Seidel:</b> احسب ' + "<math><msubsup><mi>x</mi><mi>i</mi><mrow class=\"tml-sml-pad\"><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>k</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></msubsup></math>" + ' <b>بأحدث قيم</b> اتحسبت (most recently calculated values).')}</${Def}>
          <${Talk} who="dice">${X('So nothing waits for the end of the row?', 'يعني مفيش حاجة بتستنى آخر الصف؟')}</${Talk}>
          <${Hand}>${t('Right. Found it? Use it.', 'بالظبط. لقيتها؟ استخدمها.')}</${Hand}>`),

        page(html`<${Fig} name="nu-3-memory" head=${t('Two rows of memory against one', 'صفين في الذاكرة قدام صف واحد')} />`),

        page(html`
          <${H2}>${t('Why iterate at all?', 'ليه أصلا بالتكرار؟')}</${H2}>
          <${UL} items=${A ? ['مع نظام <b>كبير</b>، الحذف بيطلع <b>أخطاء تقريب</b> كبيرة. الطرق التكرارية بتخلينا <b>نتحكم</b> في خطأ التقريب.', 'لو فاهمين المسألة كويس، <b>بداية</b> أحسن توصلنا أسرع.'] : ['For a <b>large</b> set of equations, elimination is prone to large <b>round-off errors</b>. An iterative method gives <b>control</b> of the round-off error.', 'If the physics of the problem is well known, a better <b>first guess</b> gives faster convergence.']} />
          ${exam(mq('q-imp', /improvement/))}`),

        page(html`
          <${H1}>${t('The formula', 'القانون')}</${H1}>
          <${Def}>${X('For ' + "<math><mrow><mi>i</mi><mo>=</mo><mn>1,2</mn><mo separator=\"true\">,</mo><mi>…</mi><mo separator=\"true\">,</mo><mi>n</mi></mrow></math>" + ':' + "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mtable displaystyle=\"true\" class=\"tml-jot\"><mtr><mtd class=\"tml-right\" style=\"padding-left:0em;padding-right:0em;\"><mrow><msubsup><mi>x</mi><mi>i</mi><mrow class=\"tml-sml-pad\"><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>k</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></msubsup><mo>=</mo><mfrac><mn>1</mn><msub><mi>a</mi><mrow><mi>i</mi><mi>i</mi></mrow></msub></mfrac><mo fence=\"false\" symmetric=\"true\" minsize=\"1.8em\" maxsize=\"1.8em\">[</mo></mrow></mtd><mtd class=\"tml-left\" style=\"padding-left:0em;padding-right:0em;\"><mrow><mo form=\"prefix\" stretchy=\"false\">−</mo><mrow><munderover><mo movablelimits=\"false\">∑</mo><mrow><mi>j</mi><mo>=</mo><mn>1</mn></mrow><mrow><mi>i</mi><mo>−</mo><mn>1</mn></mrow></munderover></mrow><msub><mi>a</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><msubsup><mi>x</mi><mi>j</mi><mrow class=\"tml-sml-pad\"><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>k</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></msubsup></mrow></mtd></mtr><mtr><mtd class=\"tml-right\" style=\"padding-left:0em;padding-right:0em;\"><mrow></mrow></mtd><mtd class=\"tml-left\" style=\"padding-left:0em;padding-right:0em;\"><mrow><mo form=\"prefix\" stretchy=\"false\">−</mo><mrow><munderover><mo movablelimits=\"false\">∑</mo><mrow><mi>j</mi><mo>=</mo><mi>i</mi><mo>+</mo><mn>1</mn></mrow><mi>n</mi></munderover></mrow><msub><mi>a</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><msubsup><mi>x</mi><mi>j</mi><mrow class=\"tml-sml-pad\"><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>k</mi><mo>−</mo><mn>1</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></msubsup><mo>+</mo><msub><mi>b</mi><mi>i</mi></msub><mo fence=\"false\" symmetric=\"true\" minsize=\"1.8em\" maxsize=\"1.8em\">]</mo></mrow></mtd></mtr></mtable></math>", 'لكل ' + "<math><mrow><mi>i</mi><mo>=</mo><mn>1,2</mn><mo separator=\"true\">,</mo><mi>…</mi><mo separator=\"true\">,</mo><mi>n</mi></mrow></math>" + ':' + "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mtable displaystyle=\"true\" class=\"tml-jot\"><mtr><mtd class=\"tml-right\" style=\"padding-left:0em;padding-right:0em;\"><mrow><msubsup><mi>x</mi><mi>i</mi><mrow class=\"tml-sml-pad\"><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>k</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></msubsup><mo>=</mo><mfrac><mn>1</mn><msub><mi>a</mi><mrow><mi>i</mi><mi>i</mi></mrow></msub></mfrac><mo fence=\"false\" symmetric=\"true\" minsize=\"1.8em\" maxsize=\"1.8em\">[</mo></mrow></mtd><mtd class=\"tml-left\" style=\"padding-left:0em;padding-right:0em;\"><mrow><mo form=\"prefix\" stretchy=\"false\">−</mo><mrow><munderover><mo movablelimits=\"false\">∑</mo><mrow><mi>j</mi><mo>=</mo><mn>1</mn></mrow><mrow><mi>i</mi><mo>−</mo><mn>1</mn></mrow></munderover></mrow><msub><mi>a</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><msubsup><mi>x</mi><mi>j</mi><mrow class=\"tml-sml-pad\"><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>k</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></msubsup></mrow></mtd></mtr><mtr><mtd class=\"tml-right\" style=\"padding-left:0em;padding-right:0em;\"><mrow></mrow></mtd><mtd class=\"tml-left\" style=\"padding-left:0em;padding-right:0em;\"><mrow><mo form=\"prefix\" stretchy=\"false\">−</mo><mrow><munderover><mo movablelimits=\"false\">∑</mo><mrow><mi>j</mi><mo>=</mo><mi>i</mi><mo>+</mo><mn>1</mn></mrow><mi>n</mi></munderover></mrow><msub><mi>a</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><msubsup><mi>x</mi><mi>j</mi><mrow class=\"tml-sml-pad\"><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>k</mi><mo>−</mo><mn>1</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></msubsup><mo>+</mo><msub><mi>b</mi><mi>i</mi></msub><mo fence=\"false\" symmetric=\"true\" minsize=\"1.8em\" maxsize=\"1.8em\">]</mo></mrow></mtd></mtr></mtable></math>")}</${Def}>
          <${P} small=${true}>${X('First sum: the unknowns <b>before</b> i, <b>new</b>. Second sum: the ones <b>after</b> i, <b>old</b>.', 'أول مجموع: المجاهيل اللي <b>قبل</b> i وقيمها <b>جديدة</b>. وتاني مجموع: اللي <b>بعد</b> i وقيمها <b>قديمة</b>.')}</${P}>
          <${H2}>${t('Three unknowns', 'تلات مجاهيل')}</${H2}>
          <${M} w=${true} lines=${[0, 1, 2].map(i => `${xx(i, 'k')} = ${fr(1, `a<sub>${i + 1}${i + 1}</sub>`)} [ b<sub>${i + 1}</sub> ` + [0, 1, 2].filter(j => j !== i).map(j => nw(`− a<sub>${i + 1}${j + 1}</sub>${j < i ? `<span class="hf-num3-n">${xx(j, 'k')}</span>` : xx(j, 'k−1')}`)).join(' ') + ' ]')} />
          <${Hand}>${t('All old, half and half, all new.', 'الأول كله قديم، والتاني نص ونص، والتالت كله جديد.')}</${Hand}>`, t('The formula', 'القانون')),

        page(html`<${Fig} name="nu-3-super" head=${t('New before the diagonal, old after it', 'الجديد قبل القطر والقديم بعده')} />`),

        page(html`
          <${H2}>${t('The slide writes m and m + 1', 'السلايد بتكتب m و m + 1')}</${H2}>
          <${P} small=${true}>${X('<b>m</b> is the old iteration, <b>m + 1</b> the new one, with m = 0, 1, 2, 3, … and ' + "<math><mrow><msup><mi>x</mi><mn class=\"tml-sml-pad\">0</mn></msup><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">[</mo><mn>0,0,0</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">]</mo></mrow></mrow></math>" + ':' + "<span class=\"mw mw-d\"><math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><msubsup><mi>x</mi><mn>2</mn><mrow class=\"tml-sml-pad\"><mi>m</mi><mo>+</mo><mn>1</mn></mrow></msubsup></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mstyle displaystyle=\"false\" scriptlevel=\"0\"><mfrac><mn>1</mn><msub><mi>a</mi><mn>22</mn></msub></mfrac></mstyle><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">[</mo><msub><mi>b</mi><mn>2</mn></msub><mo>−</mo><msub><mi>a</mi><mn>21</mn></msub><msubsup><mi>x</mi><mn>1</mn><mrow class=\"tml-sml-pad\"><mi>m</mi><mo>+</mo><mn>1</mn></mrow></msubsup><mo>−</mo><msub><mi>a</mi><mn>23</mn></msub><msubsup><mi>x</mi><mn>3</mn><mi class=\"tml-sml-pad\">m</mi></msubsup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">]</mo></mrow></mstyle></math></span>" + 'It is the <b>same formula</b>. With m = 0 you get the first iteration.', 'الحرف <b>m</b> هو الدورة القديمة، و <b>m + 1</b> الجديدة، و m بتبدأ من صفر، والبداية ' + "<math><mrow><msup><mi>x</mi><mn class=\"tml-sml-pad\">0</mn></msup><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">[</mo><mn>0,0,0</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">]</mo></mrow></mrow></math>" + ':' + "<span class=\"mw mw-d\"><math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><msubsup><mi>x</mi><mn>2</mn><mrow class=\"tml-sml-pad\"><mi>m</mi><mo>+</mo><mn>1</mn></mrow></msubsup></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mstyle displaystyle=\"false\" scriptlevel=\"0\"><mfrac><mn>1</mn><msub><mi>a</mi><mn>22</mn></msub></mfrac></mstyle><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">[</mo><msub><mi>b</mi><mn>2</mn></msub><mo>−</mo><msub><mi>a</mi><mn>21</mn></msub><msubsup><mi>x</mi><mn>1</mn><mrow class=\"tml-sml-pad\"><mi>m</mi><mo>+</mo><mn>1</mn></mrow></msubsup><mo>−</mo><msub><mi>a</mi><mn>23</mn></msub><msubsup><mi>x</mi><mn>3</mn><mi class=\"tml-sml-pad\">m</mi></msubsup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">]</mo></mrow></mstyle></math></span>" + 'ده <b>نفس القانون</b>. ولما m تساوي صفر بنحسب الدورة الأولى.')}</${P}>
          ${ex(t('Three things to remember', 'تلات حاجات افتكرهم'), [
            t('<b>The first unknown is special:</b> ' + "<math><msubsup><mi>x</mi><mn>1</mn><mrow class=\"tml-sml-pad\"><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></msubsup></math>" + ' is the same in Jacobi and Gauss-Seidel, because no new value exists yet.', '<b>أول مجهول حالة خاصة:</b> ' + "<math><msubsup><mi>x</mi><mn>1</mn><mrow class=\"tml-sml-pad\"><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></msubsup></math>" + ' واحد في الطريقتين، لأن لسه مفيش قيم جديدة.'),
            t('<b>The order of computing matters:</b> ' + xx(0) + ', then ' + xx(1) + ', then ' + xx(2) + '.', '<b>ترتيب الحساب بيفرق:</b> الأول، وبعده التاني، وبعده التالت.'),
            t('<b>The same two conditions as Jacobi:</b> a unique solution, and no zero on the diagonal.', '<b>نفس شرطين Jacobi:</b> حل وحيد، ومفيش صفر على القطر.')], true)}
          <${Talk} who="lens">${X('Write the superscripts <b>before</b> the numbers. That habit saves the mark.', 'اكتب أرقام الدورات فوق المجاهيل <b>قبل</b> ما تعوض. العادة دي بتنقذ الدرجة.')}</${Talk}>`),

        page(html`${exam(mq('q-form', /^Exam2025\/26\|Theseconditeration/))}
          <${Hand}>${t('x₁ was just found, x₃ did not get its turn yet.', 'الأول لسه محسوب، والتالت لسه دوره ما جاش.')}</${Hand}>`),

        page(html`
          <${Box} kind="pencil">${S('Gauss-Seidel, four unknowns, <b>iteration 3</b>. Is the value that goes in new, (3), or old, (2)?', 'نظام أربع مجاهيل بطريقة Gauss-Seidel، و <b>الدورة 3</b>. القيمة اللي هتدخل جديدة ' + b('(3)') + ' ولا قديمة ' + b('(2)') + '؟')}
            <${Sort} id="s-new" bins=${[[t('new', 'جديد'), t('new, (3)', 'جديدة')], [t('old', 'قديم'), t('old, (2)', 'قديمة')]]} items=${[[0, 1], [2, 1], [1, 0], [1, 2], [3, 2], [0, 3], [2, 3]].map(([j, i]) => [t(`${xx(j)} in the formula of ${xx(i)}`, `المجهول ${b(xx(j))} في قانون ${b(xx(i))}`), j < i ? 0 : 1])} /></${Box}>
          <${Hand}>${t('Smaller number than the one you compute? New.', 'رقمه أصغر من اللي بتحسبه؟ يبقى جديد.')}</${Hand}>`),

        page(html`
          <${H1}>${t('Jacobi against Gauss-Seidel', 'مقارنة الطريقتين')}</${H1}>
          <${P} small=${true}>${X('Same rewritten equations, same zero start, same stopping rule. <b>Only</b> the values that go into the right side differ.', 'نفس إعادة الكتابة ونفس البداية ونفس شرط الوقوف. الفرق <b>الوحيد</b> في القيم اللي بنعوض بيها.')}</${P}>
          <${TB} cols="1fr 1fr 1.15fr" rows=${[[t('Point', 'النقطة'), 'Jacobi', GS], [t('values on the right', 'القيم على اليمين'), t('all from k − 1', 'كلها من الدورة القديمة'), t('new for unknowns already found, old for the rest', 'جديدة للي اتحسب، وقديمة للباقي')], [t('order inside an iteration', 'الترتيب جوه الدورة'), t('does not matter', 'مش بيفرق'), t('<b>matters</b>', '<b>بيفرق</b>')], ["<math><msubsup><mi>x</mi><mn>2</mn><mrow class=\"tml-sml-pad\"><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>2</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></msubsup></math>" + t(' uses', ' بياخد'), "<math><mrow><msubsup><mi>x</mi><mn>1</mn><mrow class=\"tml-sml-pad\"><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></msubsup><mo separator=\"true\">,</mo><mtext> </mtext><msubsup><mi>x</mi><mn>3</mn><mrow class=\"tml-sml-pad\"><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></msubsup></mrow></math>", "<math><mrow><msubsup><mi>x</mi><mn>1</mn><mrow class=\"tml-sml-pad\"><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>2</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></msubsup><mo separator=\"true\">,</mo><mtext> </mtext><msubsup><mi>x</mi><mn>3</mn><mrow class=\"tml-sml-pad\"><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></msubsup></mrow></math>"], [t('4-unknown example', 'مثال الأربع مجاهيل'), t('10 iterations', '10 دورات'), t('<b>5</b> iterations', '<b>5</b> دورات')], [t('relation', 'العلاقة'), t('the basic method', 'الطريقة الأساسية'), t('an improvement of Jacobi', 'تحسين لـ Jacobi')]].map((r, i) => i === 3 && A ? ['قانون ' + r[0], r[1], r[2]] : r)} />
          ${S('<b>Speed ‡:</b> usually Gauss-Seidel is faster, but not for every possible system.', '<b>السرعة ‡:</b> غالبا Gauss-Seidel أسرع، بس مش لكل نظام في الدنيا.')}`, t('Two methods', 'الطريقتين')),

        page(html`
          <${Fireside} sub=${t('Tonight: the two iterators', 'الليلة: الطريقتين وش لوش')} />
          <${Chat} names=${['Jacobi', GS]} lines=${A ? [
            [0, 'أنا الأساس، وممكن أحسب المجاهيل بأي ترتيب.'], [1, 'صح. أنا لازم أمشي بالترتيب: الأول والتاني والتالت.'], [0, 'وأنا لازم أحفظ صفين كاملين: قديم وجديد.'], [1, 'وأنا صف واحد، وبكتب الجديد فوق القديم ‡.'], [0, 'طيب إنت دايما أسرع؟'], [1, 'غالبا، مش دايما. ولو القطر ضعيف ممكن أبعد عن الحل أنا كمان.'], [0, 'يبقى إحنا الاتنين محتاجين قطر قوي.'], [1, 'اتفقنا.']
          ] : [
            [0, 'I am the basic method. I can compute my unknowns in any order.'], [1, 'True. I must go in order: first, second, third.'], [0, 'I must keep two full rows: old and new.'], [1, 'I keep one row and write over each old value ‡.'], [0, 'So you are always faster?'], [1, 'Usually, not always. And with a weak diagonal I can run away from the solution too.'], [0, 'Then we both need a strong diagonal.'], [1, 'Agreed.']
          ]} />`),

        page(html`
          <${H1}>${t('Example 1, first by Jacobi', 'مثال 1، الأول بطريقة Jacobi')}</${H1}>
          <${Sys} S=${L1} />
          ${S('Start ' + "<math><mrow><msup><mi>x</mi><mrow class=\"tml-sml-pad\"><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></msup><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0,0,0</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>" + '. The exact solution is (1, 1, 1).', 'البداية ' + "<math><mrow><msup><mi>x</mi><mrow class=\"tml-sml-pad\"><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></msup><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0,0,0</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>" + '، والحل المظبوط ' + b('(1, 1, 1)') + '.')}
          <${Box} kind="watch">${S('<b>Slide note ‡:</b> the slide says "use Gauss-Seidel", but its first solution uses <b>old values only</b>. Those pages are the <b>Jacobi</b> iterations. The Gauss-Seidel solution comes after them.', '<b>ملاحظة على السلايد ‡:</b> مكتوب فيها Gauss-Seidel، لكن أول حل كله <b>بالقيم القديمة</b>. يعني الصفحات دي <b>Jacobi</b>، وحل Gauss-Seidel جاي بعدها.')}</${Box}>
          ${(() => { const J = run(L1, 3, ja).map(r => sh(r[0], 6)); return ex(t('All three unknowns are equal each time', 'التلات مجاهيل زي بعض كل مرة'), [html`<${M} w=${true} lines=${[`m = 0: ${fr(10, 8)} = <b>${J[1]}</b>`, `m = 1: ${fr(1, 8)} [ 10 − ${J[1]} − ${J[1]} ] = <b>${J[2]}</b>`, `m = 2: ${fr(1, 8)} [ 10 − ${J[2]} − ${J[2]} ] = <b>${J[3]}</b>`]} />`]); })()}`, t('Example 1', 'مثال 1')),

        page(html`
          <${H2}>${t('The same system, fresh values', 'نفس النظام بأحدث القيم')}</${H2}>
          ${ex(t('The formulas (green is new)', 'القوانين (الأخضر جديد)'), [html`<${Forms} S=${L1} />`])}
          ${ex(it(1), [html`<${Work} S=${L1} k=${1} />`], true)}
          <${P} small=${true}>${X('1.25 went into ' + xx(1) + ' at once, and then both went into ' + xx(2) + '.', 'القيمة 1.25 دخلت فورا في المجهول التاني، وبعدها الاتنين دخلوا في التالت.')}</${P}>
          <${Hand}>${t('Jacobi had 1.25 in all three places.', 'في Jacobi كانت 1.25 في التلات أماكن.')}</${Hand}>`),

        page(html`
          ${ex(it(2), [html`<${Work} S=${L1} k=${2} />`], true)}
          ${(() => { const g = run(L1, 2)[2], j = run(L1, 2, ja)[2], e = r => Math.max(...r.map(v => Math.abs(v - 1))); return html`<${TB} cols="1.3fr 1fr 1fr" rows=${[[t('After two iterations', 'بعد دورتين'), 'Jacobi', GS], [t('largest error', 'أكبر خطأ'), fx(e(j), 4), `<b>${fx(e(g), 4)}</b>`]]} />`; })()}
          ${S('About ten times closer after the same work.', 'يعني أدق حوالي عشر مرات بنفس المجهود.')}
          <${Box} kind="watch">${S('<b>Slide slip ‡:</b> its last line writes ' + "<math><mrow><msubsup><mi>x</mi><mn>3</mn><mn class=\"tml-sml-pad\">2</mn></msubsup><mo>=</mo><mfrac><mn>1</mn><mn>8</mn></mfrac><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">[</mo><mn>10</mn><mo>−</mo><msubsup><mi>x</mi><mn>1</mn><mn class=\"tml-sml-pad\">2</mn></msubsup><mo>−</mo><msubsup><mi>x</mi><mn>3</mn><mn class=\"tml-sml-pad\">2</mn></msubsup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">]</mo></mrow></mrow></math>" + '. The last term must be ' + "<math><msubsup><mi>x</mi><mn>2</mn><mn class=\"tml-sml-pad\">2</mn></msubsup></math>" + ': ' + xx(2) + ' cannot be on both sides.', '<b>غلطة في السلايد ‡:</b> آخر سطر مكتوب ' + "<math><mrow><msubsup><mi>x</mi><mn>3</mn><mn class=\"tml-sml-pad\">2</mn></msubsup><mo>=</mo><mfrac><mn>1</mn><mn>8</mn></mfrac><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">[</mo><mn>10</mn><mo>−</mo><msubsup><mi>x</mi><mn>1</mn><mn class=\"tml-sml-pad\">2</mn></msubsup><mo>−</mo><msubsup><mi>x</mi><mn>3</mn><mn class=\"tml-sml-pad\">2</mn></msubsup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">]</mo></mrow></mrow></math>" + '. والصح إن آخر حد ' + "<math><msubsup><mi>x</mi><mn>2</mn><mn class=\"tml-sml-pad\">2</mn></msubsup></math>" + '، لأن المجهول مش بيتحسب من نفسه.')}</${Box}>
          <${Hand}>${t('No unknown is ever computed from itself.', 'مفيش مجهول بيتحسب من نفسه أبدا.')}</${Hand}>`),

        page(html`<${Fig} name="nu-3-live" head=${t('Live: both methods side by side', 'لايف: الطريقتين جنب بعض')} />`),

        page(html`${exam(mq('q-l1', /^Lectureexample\|UsetheGauss/))}`),

        page(html`
          <${H1}>${t('Example 2: four unknowns', 'مثال 2: أربع مجاهيل')}</${H1}>
          ${S('The system of Example 1 in Lecture 2. Solution ' + "<math><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1,2</mn><mo separator=\"true\">,</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>1,1</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mi>t</mi></msup></math>" + ', zero start, until the relative infinity norm is below ' + "<math><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>3</mn></mrow></msup></math>" + '.', 'ده نظام مثال 1 في محاضرة 2. الحل ' + "<math><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1,2</mn><mo separator=\"true\">,</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>1,1</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mi>t</mi></msup></math>" + ' والبداية أصفار، لحد ما الـ relative infinity norm يبقى تحت ' + "<math><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>3</mn></mrow></msup></math>" + '.')}
          <${Sys} S=${L2} />
          ${ex(t('The formulas', 'القوانين'), [html`<${Forms} S=${L2} />`], true)}
          ${S('Count the green: none, one, two, two (' + xx(0) + ' is not in equation 4).', 'عد الأخضر: ولا واحد، وواحد، واتنين، واتنين (المجهول الأول مش موجود في المعادلة الرابعة).')}`, t('Example 2', 'مثال 2')),

        page(html`
          ${ex(it(1), [html`<${Work} S=${L2} k=${1} d=${4} dv=${4} />`], true)}
          ${S('The slide opens the bracket, for example ' + "<math><mrow><msub><mi>x</mi><mn>2</mn></msub><mo>=</mo><mstyle displaystyle=\"false\" scriptlevel=\"0\"><mfrac><mn>0.6</mn><mn>11</mn></mfrac></mstyle><mo>+</mo><mstyle displaystyle=\"false\" scriptlevel=\"0\"><mfrac><mn>25</mn><mn>11</mn></mfrac></mstyle></mrow></math>" + ' and ' + "<math><mrow><msub><mi>x</mi><mn>3</mn></msub><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mstyle displaystyle=\"false\" scriptlevel=\"0\"><mfrac><mn>0.6</mn><mn>5</mn></mfrac></mstyle><mo>+</mo><mstyle displaystyle=\"false\" scriptlevel=\"0\"><mfrac><mn>2.3273</mn><mn>10</mn></mfrac></mstyle><mo>−</mo><mn>1.1</mn></mrow></math>" + '. Its table differs by one in the last digit in places (2.3272, 1.0065, 0.9844) ‡: both are accepted.', 'السلايد بتفك القوس، زي ' + "<math><mrow><msub><mi>x</mi><mn>2</mn></msub><mo>=</mo><mstyle displaystyle=\"false\" scriptlevel=\"0\"><mfrac><mn>0.6</mn><mn>11</mn></mfrac></mstyle><mo>+</mo><mstyle displaystyle=\"false\" scriptlevel=\"0\"><mfrac><mn>25</mn><mn>11</mn></mfrac></mstyle></mrow></math>" + ' و ' + "<math><mrow><msub><mi>x</mi><mn>3</mn></msub><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mstyle displaystyle=\"false\" scriptlevel=\"0\"><mfrac><mn>0.6</mn><mn>5</mn></mfrac></mstyle><mo>+</mo><mstyle displaystyle=\"false\" scriptlevel=\"0\"><mfrac><mn>2.3273</mn><mn>10</mn></mfrac></mstyle><mo>−</mo><mn>1.1</mn></mrow></math>" + '. وفي جدولها فرق في آخر رقم في كام خانة (2.3272 و 1.0065 و 0.9844) ‡، والاتنين مقبولين.')}
          <${Box} kind="watch">${S('<b>Slide slips ‡:</b> next to the general formulas the slide prints 0.6000, 2.2727, 1.1000, 1.8750. Those are the constants, <b>Jacobi\'s</b> first iteration, copied from the other example. The next slide has the right values.', '<b>غلطة في السلايد ‡:</b> جنب القوانين مكتوب 0.6000 و 2.2727 و 1.1000 و 1.8750. دي الثوابت، يعني الدورة الأولى في <b>Jacobi</b>، منقولة من المثال التاني. والصفحة اللي بعدها فيها الأرقام الصح.')}</${Box}>`),

        page(html`
          <${H2}>${t('Five iterations and stop', 'خمس دورات ونقف')}</${H2}>
          ${tab(L2, 5, 4)}
          ${ex(t('The stopping test at k = 5', 'شرط الوقوف عند الدورة 5'), ["<span class=\"mw mw-d\"><math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mfrac><mrow><mi>‖</mi><msup><mi>x</mi><mrow class=\"tml-sml-pad\"><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>5</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></msup><mo>−</mo><msup><mi>x</mi><mrow class=\"tml-sml-pad\"><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>4</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></msup><msub><mi>‖</mi><mi>∞</mi></msub></mrow><mrow><mi>‖</mi><msup><mi>x</mi><mrow class=\"tml-sml-pad\"><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>5</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></msup><msub><mi>‖</mi><mi>∞</mi></msub></mrow></mfrac></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mfrac><mrow><mn>8.0</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>4</mn></mrow></msup></mrow><mn>2</mn></mfrac></mstyle></math></span>", "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mo>=</mo><mn>4</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>4</mn></mrow></msup><mo>&lt;</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>3</mn></mrow></msup></mrow></math>"], true)}
          ${S("<math><msup><mi>x</mi><mrow class=\"tml-sml-pad\"><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>5</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></msup></math>" + ' is accepted as a reasonable approximation. <b>Jacobi required twice as many iterations for the same accuracy.</b>', 'بنقبل ' + "<math><msup><mi>x</mi><mrow class=\"tml-sml-pad\"><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>5</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></msup></math>" + ' كتقريب معقول. و <b>Jacobi احتاجت ضعف عدد الدورات لنفس الدقة.</b>')}
          <${Box} kind="watch">${S('‡ The slide says "after <b>ten</b> iterations", but its fraction uses ' + "<math><msup><mi>x</mi><mrow class=\"tml-sml-pad\"><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>5</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></msup></math>" + ' and its table ends at 5.', '‡ مكتوب في السلايد "ten"، لكن الكسر فيها بـ ' + "<math><msup><mi>x</mi><mrow class=\"tml-sml-pad\"><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>5</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></msup></math>" + ' والجدول واقف عند 5.')}</${Box}>`),

        page(html`<${Fig} name="nu-3-race" head=${t('The race: who gets close first?', 'السباق: مين يقرب الأول؟')} />`),

        page(html`${exam(set('q-l2', [t('value of x₂', 'قيمة x₂'), t('5 or 10?', '5 ولا 10؟')], /^Lectureexample\|InExample2/, /^Lectureexample\|Forthesame/))}`),

        page(html`
          <${H2}>${t('The exercise the papers love', 'التمرين اللي الامتحانات بتحبه')}</${H2}>
          <${Sys} S=${EX} />
          ${S('Five iterations, six decimals, zero start. Its <b>first</b> and <b>third</b> iterations were exam questions.', 'خمس دورات بـ 6 أرقام عشرية من أصفار. و <b>الأولى</b> و <b>التالتة</b> جم في الامتحانات.')}
          ${ex(t('The formulas', 'القوانين'), [html`<${Forms} S=${EX} />`])}
          ${ex(it(1), [html`<${Work} S=${EX} k=${1} />`], true)}
          <${Hand} red=${true}>${t('x₂ is negative. Papers lost that minus!', 'المجهول التاني سالب. والورق نسي السالب!')}</${Hand}>`, t('Solved exercises', 'تمارين محلولة')),

        page(html`
          ${ex(it(2), [html`<${Work} S=${EX} k=${2} />`], true)}
          ${tab(EX, 5, 6)}
          ${(() => { const j = run(EX, 5, ja)[5], g = run(EX, 5)[5], e = run(EX, 80)[80]; return html`<${TB} sm=${true} ltr=${true} cols="1.15fr 1fr 1fr 1fr" rows=${[['k = 5', xx(0), xx(1), xx(2)], ['Jacobi', ...j.map(v => fx(v, 6))], [GS, ...g.map(v => fx(v, 6))], ['exact ‡', ...e.map(v => fx(v, 6))]]} />`; })()}
          <${Hand}>${t('Gauss-Seidel is closer in all three.', 'أقرب للحل في التلاتة: Gauss-Seidel.')}</${Hand}>`),

        page(html`${exam(set('q-ex', ['2022/23', '2020/21', t('2020/21, third', '2020/21 التالتة')], /^Exam2022\/23.*3x1/, /^Exam2020\/21\|Thefirst/, /^Exam2020\/21\|Thethird/))}`),

        page(html`<${Fig} name="nu-3-drill" head=${t('Your turn: type the iteration', 'دورك: اكتب الدورة بإيدك')} />`),

        page(html`
          <${H2}>${t('Exercise c: four unknowns', 'التمرين c: أربع مجاهيل')}</${H2}>
          ${S('No solution on the slides: this one is ours ‡.', 'مالوش حل في السلايد، فحليناه ‡.')}
          <${Sys} S=${X4} />
          ${ex(t('The formulas', 'القوانين'), [html`<${Forms} S=${X4} />`])}
          ${ex(it(1), [html`<${Work} S=${X4} k=${1} />`], true)}`),

        page(html`
          <${H2}>${t('Exercise c, five iterations', 'التمرين c، خمس دورات')}</${H2}>
          ${tab(X4, 5, 5)}
          <${H2}>${t('Who is closer at k = 5?', 'مين أقرب عند الدورة 5؟')}</${H2}>
          ${(() => { const j = run(X4, 5, ja)[5], g = run(X4, 5)[5], e = run(X4, 200)[200]; return html`<${TB} ltr=${true} sm=${true} cols="24px 1fr 1fr 1fr" rows=${[['', 'Jacobi', GS, 'exact ‡'], ...e.map((v, i) => [xx(i), fx(j[i], 6), fx(g[i], 6), fx(v, 6)])]} />`; })()}
          ${S('Gauss-Seidel is <b>much closer</b> in all four.', 'طريقة Gauss-Seidel <b>أقرب بكتير</b> في الأربعة.')}
          <${Talk} who="dice">${X('Same arithmetic per row. The only change: which value goes in.', 'نفس عدد العمليات في كل صف. الفرق بس: أنهي قيمة بتدخل.')}</${Talk}>`),

        page(html`
          <${H1}>${t('When do we stop?', 'نقف إمتى؟')}</${H1}>
          <${P} small=${true}>${X('At the end of every iteration the course book finds the <b>absolute relative approximate error</b> of each unknown:', 'في آخر كل دورة كتاب المادة بيحسب لكل مجهول الـ <b>absolute relative approximate error</b>:')}</${P}>
          <${Def}>${X("<span class=\"mw mw-d\"><math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mi>|</mi><msub><mi>ϵ</mi><mi>a</mi></msub><msub><mi>|</mi><mi>i</mi></msub></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">|</mo><mfrac><mrow><msubsup><mi>x</mi><mi>i</mi><mrow class=\"tml-sml-pad\"><mi>n</mi><mi>e</mi><mi>w</mi></mrow></msubsup><mo>−</mo><msubsup><mi>x</mi><mi>i</mi><mrow class=\"tml-sml-pad\"><mi>o</mi><mi>l</mi><mi>d</mi></mrow></msubsup></mrow><msubsup><mi>x</mi><mi>i</mi><mrow class=\"tml-sml-pad\"><mi>n</mi><mi>e</mi><mi>w</mi></mrow></msubsup></mfrac><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">|</mo></mrow><mo>×</mo><mn>100</mn></mstyle></math></span>" + 'Stop when it is less than the pre-specified tolerance for <b>every</b> unknown. So watch the <b>maximum</b> one.', "<span class=\"mw mw-d\"><math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mi>|</mi><msub><mi>ϵ</mi><mi>a</mi></msub><msub><mi>|</mi><mi>i</mi></msub></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">|</mo><mfrac><mrow><msubsup><mi>x</mi><mi>i</mi><mrow class=\"tml-sml-pad\"><mi>n</mi><mi>e</mi><mi>w</mi></mrow></msubsup><mo>−</mo><msubsup><mi>x</mi><mi>i</mi><mrow class=\"tml-sml-pad\"><mi>o</mi><mi>l</mi><mi>d</mi></mrow></msubsup></mrow><msubsup><mi>x</mi><mi>i</mi><mrow class=\"tml-sml-pad\"><mi>n</mi><mi>e</mi><mi>w</mi></mrow></msubsup></mfrac><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">|</mo></mrow><mo>×</mo><mn>100</mn></mstyle></math></span>" + 'نقف لما يبقى أقل من السماحية <b>لكل</b> المجاهيل. يعني راقب <b>أكبر</b> واحد.')}</${Def}>
          ${ex(t('Example: old 2.5, new 2.0', 'مثال: القديم 2.5 والجديد 2.0'), ["<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">|</mo><mfrac><mrow><mn>2.0</mn><mo>−</mo><mn>2.5</mn></mrow><mn>2.0</mn></mfrac><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">|</mo></mrow><mo>×</mo><mn>100</mn><mo>=</mo><mn>25</mn><mi>%</mi></mrow></math>"], true)}
          <${Box} kind="watch">${S('Divide by the <b>new</b> value, not the old one. And the slides use the <b>infinity norm</b> instead (Lecture 2): use the test that the question gives.', 'القسمة على <b>الجديد</b> مش القديم. والسلايدات بتستخدم الـ <b>infinity norm</b> (محاضرة 2): استخدم الشرط اللي السؤال كاتبه.')}</${Box}>`, t('Stopping', 'الوقوف')),

        page(html`<${Fig} name="nu-3-error" head=${t('Stop or go on?', 'نقف ولا نكمل؟')} />`),

        page(html`
          <${H2}>${t('A promise from the diagonal', 'وعد من القطر')}</${H2}>
          <${P} small=${true}>${X('The pitfall of iterative methods: they <b>may or may not</b> converge.', 'عيب الطرق التكرارية: <b>ممكن</b> تقرب من الحل و <b>ممكن</b> لأ.')}</${P}>
          <${Def}>${X('<b>Diagonally dominant:</b>' + "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>|</mi><msub><mi>a</mi><mrow><mi>i</mi><mi>i</mi></mrow></msub><mi>|</mi><mo>≥</mo><mrow><munder><mo movablelimits=\"false\">∑</mo><mrow><mi>j</mi><mo>≠</mo><mi>i</mi></mrow></munder></mrow><mi>|</mi><msub><mi>a</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><mi>|</mi><mtext> </mtext><mtext>for all </mtext><mi>i</mi></mrow></math>" + "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>|</mi><msub><mi>a</mi><mrow><mi>i</mi><mi>i</mi></mrow></msub><mi>|</mi><mo>&gt;</mo><mrow><munder><mo movablelimits=\"false\">∑</mo><mrow><mi>j</mi><mo>≠</mo><mi>i</mi></mrow></munder></mrow><mi>|</mi><msub><mi>a</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><mi>|</mi><mtext> </mtext><mtext>for at least one </mtext><mi>i</mi></mrow></math>", 'المصفوفة <b>diagonally dominant</b> لو:' + "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>|</mi><msub><mi>a</mi><mrow><mi>i</mi><mi>i</mi></mrow></msub><mi>|</mi><mo>≥</mo><mrow><munder><mo movablelimits=\"false\">∑</mo><mrow><mi>j</mi><mo>≠</mo><mi>i</mi></mrow></munder></mrow><mi>|</mi><msub><mi>a</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><mi>|</mi><mtext> </mtext><mtext>for all </mtext><mi>i</mi></mrow></math>" + "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>|</mi><msub><mi>a</mi><mrow><mi>i</mi><mi>i</mi></mrow></msub><mi>|</mi><mo>&gt;</mo><mrow><munder><mo movablelimits=\"false\">∑</mo><mrow><mi>j</mi><mo>≠</mo><mi>i</mi></mrow></munder></mrow><mi>|</mi><msub><mi>a</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><mi>|</mi><mtext> </mtext><mtext>for at least one </mtext><mi>i</mi></mrow></math>")}</${Def}>
          <${P} small=${true}>${X('In words: in <b>every</b> row the diagonal is at least the <b>sum</b> of the others (no signs), and strictly larger in one row at least.', 'يعني في <b>كل</b> صف القطر أكبر من أو يساوي <b>مجموع</b> الباقي (من غير إشارات)، وأكبر تماما في صف واحد على الأقل.')}</${P}>
          <${TB} cols="1fr 1.4fr" rows=${[[t('The matrix is', 'المصفوفة'), GS], [t('dominant', 'متحقق فيها الشرط'), t('<b>always converges</b>', '<b>أكيد بتقرب</b>')], [t('not dominant', 'مش متحقق'), t('<b>may or may not</b> converge', '<b>ممكن وممكن</b>، مش أكيد هتبعد')]]} />
          <${Hand}>${t('Enough, but not necessary.', 'شرط يكفي، بس مش لازم.')}</${Hand}>`, t('Convergence', 'التقارب')),

        page(html`
          <${Box} kind="pencil">${S('The shaded term is the diagonal one. Does the row <b>pass</b> (diagonal at least the sum of the others)?', 'الحد المظلل هو اللي على القطر. الصف <b>ناجح</b> (القطر أكبر من أو يساوي مجموع الباقي) ولا لأ؟')}
            <${Sort} id="s-dom" bins=${[['✓', t('it passes', 'ناجح')], ['✗', t('it fails', 'ساقط')]]} items=${[[SA, 0], [SB, 0], [SB, 1], [L2, 1], [B20, 0], [SD, 2], [RK, 1]].map(([Q, i]) => [b(eq({ ...Q, v: null }, i, true)), Math.abs(Q.A[i][i]) >= off(Q.A[i], i) ? 0 : 1])} /></${Box}>
          <${Hand}>${t('Equal is allowed, as long as one row is strictly larger.', 'التساوي مسموح، بس لازم صف واحد يكون أكبر تماما.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Course book, example 19', 'كتاب المادة، مثال 19')}</${H2}>
          <${Sys} S=${B19} mark=${true} />
          <${TB} ltr=${true} sm=${true} cols="1fr 1fr 1fr 1fr" rows=${[['row', 'diagonal', 'the others', ''], ...SA.A.map((r, i) => [String(i + 1), String(Math.abs(r[i])), r.filter((_, j) => j !== i).map(Math.abs).join(' + ') + ' = ' + off(r, i), Math.abs(r[i]) >= off(r, i) ? '✓' : '✗'])]} />
          ${S('Dominant, so it <b>converges</b>. The start here is <b>not</b> zero: (1, 0, 1).', 'الشرط متحقق، يبقى <b>هيقرب</b>. والبداية هنا <b>مش</b> أصفار: ' + b('(1, 0, 1)') + '.')}
          ${ex(it(1), [html`<${Work} S=${B19} k=${1} d=${4} dv=${4} zero=${true} />`], true)}
          <${Hand}>${t('Read the start before you compute.', 'اقرا البداية قبل ما تحسب.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Six iterations', 'ست دورات')}</${H2}>
          <${TB} ltr=${true} sm=${true} cols="24px 1fr 1fr 1fr 1.15fr" rows=${[['k', xx(0), xx(1), xx(2), 'max error %'], ...G9.slice(1).map((r, k) => [String(k + 1), fx(r[0], 5), fx(r[1], 4), fx(r[2], 4), sig(err(r, G9[k]), 5)])]} />
          ${S('They reach the exact solution <b>(1, 3, 4)</b>.', 'القيم وصلت للحل المظبوط <b>' + b('(1, 3, 4)') + '</b>.')}
          <${Box} kind="relax">${S('<b>Do not panic:</b> the maximum error rises from 100% to 240.61% in iteration 2, but the solution is not diverging. More iterations bring it down.', '<b>ما تتخضش:</b> أكبر خطأ زاد من ' + b('100%') + ' لـ ' + b('240.61%') + ' في الدورة 2، بس الحل مش بيبعد. كمّل وهتلاقيه بينزل.')}</${Box}>
          ${S('Why? ' + xx(0) + ' moved from 0.5 to 0.14679: a change bigger than the new value itself.', 'ليه؟ المجهول الأول راح من 0.5 لـ 0.14679: التغيير أكبر من القيمة الجديدة نفسها.')}`),

        page(html`${exam(set('q-19', [t('zero start', 'من أصفار'), t('start (1, 0, 1)', 'من (1, 0, 1)')], /^Sheet1\|.*firstiterationis12x1/, /^Book\|/), t('Same system, two starts', 'نفس النظام ببدايتين'))}`),

        page(html`<${Fig} name="nu-3-walk" head=${t('Drawn with two unknowns (ours ‡)', 'مرسومة بمجهولين (من عندنا ‡)')} />`),

        page(html`
          <${H1}>${t('Same equations, disaster', 'نفس المعادلات وكارثة')}</${H1}>
          ${S('<b>Example 20:</b> exchange the first and third equations of example 19. Same start (1, 0, 1).', '<b>مثال 20:</b> بدّلنا المعادلة الأولى مع التالتة في مثال 19. ونفس البداية ' + b('(1, 0, 1)') + '.')}
          <${Sys} S=${B20} mark=${true} />
          ${S(`Row 1: 3 against 7 + 13 = ${off(B20.A[0], 0)}. Row 3 fails too: 5 against ${off(B20.A[2], 2)}.`, `الصف الأول: 3 قدام ${b('7 + 13 = ' + off(B20.A[0], 0))}. والصف التالت ساقط كمان: 5 قدام ${off(B20.A[2], 2)}.`)}
          <${TB} ltr=${true} sm=${true} cols="24px 1fr 1fr 1fr" rows=${[['k', xx(0), xx(1), xx(2)], ...G20.slice(1).map((r, k) => [String(k + 1), ...r.map(v => sig(v, 5))])]} />
          ${S('The values <b>grow without limit</b> and change sign each time. The method <b>diverges</b>.', 'القيم <b>بتكبر من غير حد</b> وإشارتها بتتقلب كل مرة. الطريقة <b>بتبعد</b> (divergence).')}`, t('The order of the equations', 'ترتيب المعادلات')),

        page(html`
          <${H2}>${t('First look for a good order', 'دوّر على ترتيب كويس الأول')}</${H2}>
          <${Def}>${X('<b>Lesson:</b> a system can sometimes be made diagonally dominant by <b>exchanging the equations</b>. Always look for that order first.', '<b>الدرس:</b> ساعات نقدر نخلي النظام diagonally dominant بـ <b>تبديل المعادلات</b>. دايما دوّر على الترتيب ده الأول.')}</${Def}>
          <${UL} items=${A ? ['في كل معادلة هات أكبر معامل.', 'لو قد مجموع الباقي أو أكبر، حطها في الصف بتاع المجهول ده.', 'لو معادلتين عايزين نفس المكان، مفيش ترتيب ينفع.'] : ['In each equation find the largest coefficient.', 'If it is at least the sum of the others, put the equation in that unknown\'s row.', 'Two equations want the same place? Then no order works.']} />
          ${ex(t('Not always possible (book)', 'مش دايما ينفع (من الكتاب)'), [html`<${Sys} S=${NO} />`, t('In row 1 every coefficient is 1, and the other two add to 2. So no order works.', 'أول معادلة كل معاملاتها 1، والاتنين التانيين مجموعهم 2. فمفيش ترتيب ينفع.')], true)}
          <${Hand}>${t('The solution stays the same. Only the road changes.', 'الحل مش بيتغير. الطريق بس.')}</${Hand}>`),

        page(html`<${Fig} name="nu-3-order" head=${t('Reorder and check the diagonal', 'بدّل المعادلات وراجع القطر')} />`),

        page(html`
          <${H2}>${t('The rocket that never lands', 'الصاروخ اللي ما بيوصلش')}</${H2}>
          ${S('<b>Book, example 18:</b> the upward velocity is 106.8, 177.2, 279.2 m/s at t = 5, 8, 12 s. Find ' + "<math><mrow><mi>v</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>t</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><msub><mi>a</mi><mn>1</mn></msub><msup><mi>t</mi><mn class=\"tml-med-pad\">2</mn></msup><mo>+</mo><msub><mi>a</mi><mn>2</mn></msub><mi>t</mi><mo>+</mo><msub><mi>a</mi><mn>3</mn></msub></mrow></math>" + ' from the guess (1, 2, 5), two iterations.', '<b>مثال 18 من الكتاب:</b> سرعة الصاروخ 106.8 و 177.2 و 279.2 متر في الثانية عند الثواني 5 و 8 و 12. هات ' + "<math><mrow><mi>v</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>t</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><msub><mi>a</mi><mn>1</mn></msub><msup><mi>t</mi><mn class=\"tml-med-pad\">2</mn></msup><mo>+</mo><msub><mi>a</mi><mn>2</mn></msub><mi>t</mi><mo>+</mo><msub><mi>a</mi><mn>3</mn></msub></mrow></math>" + ' من البداية ' + b('(1, 2, 5)') + ' في دورتين.')}
          ${ex(t('Put the three times in v(t)', 'عوض بالتلات أزمنة'), [html`<${Sys} S=${RK} />`])}
          ${ex(it(1), [html`<${Work} S=${RK} k=${1} d=${3} dv=${3} />`], true)}
          ${S('‡ The book prints −7.8150 on one line: two digits swapped.', '‡ في سطر من الكتاب مكتوب ' + b('−7.8150') + ': رقمين مكان بعض.')}`, t('The rocket', 'الصاروخ')),

        page(html`
          <${TB} ltr=${true} sm=${true} cols="24px 1fr 1fr 1.1fr 1fr" rows=${[['k', xx(0, null, 'a'), xx(1, null, 'a'), xx(2, null, 'a'), 'max error'], ...[1, 2, 6].map(k => [String(k), ...GR[k].map(v => sig(v, 5)), sig(err(GR[k], GR[k - 1]), 5) + '%']), ['✓', '0.29048', '19.690', '1.0857', 'exact']]} />
          <${UL} items=${A ? [`أخطاء الدورة 1: ${b(GR[1].map((v, j) => sig(Math.abs((v - RK.x0[j]) / v) * 100, 5) + '%').join(', '))}`, `أخطاء الدورة 2: ${b(GR[2].map((v, j) => sig(Math.abs((v - GR[1][j]) / v) * 100, 5) + '%').join(', '))}`, `الصف 2 ساقط (8 قدام ${off(RK.A[1], 1)}) والصف 3 كمان (1 قدام ${off(RK.A[2], 2)}).`, `الكتاب كاتب بعدها ${b('−798.54')} بالغلط ‡.`] : [`Errors of iteration 1: ${GR[1].map((v, j) => sig(Math.abs((v - RK.x0[j]) / v) * 100, 5) + '%').join(', ')}`, `Errors of iteration 2: ${GR[2].map((v, j) => sig(Math.abs((v - GR[1][j]) / v) * 100, 5) + '%').join(', ')}`, `Rows 2 and 3 are not dominant: 8 against ${off(RK.A[1], 1)}, and 1 against ${off(RK.A[2], 2)}.`, 'On its next page the book prints −798.54 ‡.']} />
          <${Box} kind="watch">${S('<b>Sign of trouble:</b> the errors stay near 76% and do not fall. After six iterations the values are in the thousands.', '<b>علامة الخطر:</b> الأخطاء واقفة حوالين ' + b('76%') + ' ومش بتنزل. وبعد ست دورات القيم بقت بالآلاف.')}</${Box}>
`),

        page(html`
          <${H1}>${t('Sheet 1 a', 'شيت 1: النظام a')}</${H1}>
          ${S('<b>a)</b> Example 19 again, from a <b>zero</b> start (the sheet gives none). It goes to (1, 3, 4).', '<b>النظام a</b> هو مثال 19، بس من <b>أصفار</b> لأن الشيت مش كاتب بداية. وبيوصل لـ ' + b('(1, 3, 4)') + '.')}
          <${Sys} S=${SA} mark=${true} />
          ${ex(t('The formulas', 'القوانين'), [html`<${Forms} S=${SA} />`])}
          ${tab(SA, 5, 4)}
          <${Hand}>${t('The start changes the road, not the answer.', 'البداية بتغير الطريق مش النتيجة.')}</${Hand}>`, t('Sheet 1', 'شيت 1')),

        page(html`
          <${H1}>${t('Sheet 1 d', 'شيت 1: النظام d')}</${H1}>
          <${Sys} S=${SD} mark=${true} />
          ${S('<b>d)</b> Dominant: ' + SD.A.map((r, i) => r[i] + ' against ' + off(r, i)).join(', ') + '.', '<b>النظام d</b> متحقق فيه الشرط: ' + SD.A.map((r, i) => r[i] + ' قدام ' + off(r, i)).join('، و ') + '.')}
          ${ex(it(1), [html`<${Work} S=${SD} k=${1} d=${4} dv=${4} />`], true)}
          ${(() => { const R = run(SD, 3), f = r => b('(' + r.map(v => fx(v, 4)).join(', ') + ')'); return S(`Then ${f(R[2])} and ${f(R[3])}. Solution (1, 1, 1).`, `بعدها ${f(R[2])} و ${f(R[3])}. والحل ${b('(1, 1, 1)')}.`); })()}
          <${Talk} who="lens">${X('A strong diagonal, so three rows were enough.', 'قطر قوي، فتلات دورات كفاية.')}</${Talk}>`),

        page(html`
          <${H2}>${t('Sheet 1 b: no promise', 'شيت 1 النظام b: من غير ضمان')}</${H2}>
          <${Sys} S=${SB} mark=${true} />
          ${S('Row 1 fails: 1 against 3. No order fixes it: equations 1 and 2 would both need the place of ' + xx(1) + '. So we <b>cannot promise</b>; we try.', 'الصف الأول ساقط: 1 قدام 3. ومفيش ترتيب يصلحه، لأن المعادلة 1 و 2 الاتنين عايزين مكان ' + b(xx(1)) + '. يبقى <b>مش ضامنين</b>، ونجرب.')}
          ${tab(SB, 5, 4)}
          ${(() => { const r = run(SB, 12)[12], f = b('(' + r.map(v => fx(v, 4)).join(', ') + ')'); return S(`It <b>does converge</b> to (11, −6, 3), but very slowly: after 12 iterations it is only at ${f} ‡. Jacobi on the same system <b>diverges</b> ‡.`, `الطريقة <b>بتقرب فعلا</b> من ${b('(11, −6, 3)')} بس ببطء شديد: بعد 12 دورة لسه عند ${f} ‡. أما Jacobi على نفس النظام <b>بتبعد</b> ‡.`); })()}
`),

        page(html`
          <${H2}>${t('Sheet 1 c: a zero on the diagonal', 'شيت 1 النظام c: صفر على القطر')}</${H2}>
          <${Sys} S=${SC} />
          ${S('Here ' + "<math><mrow><msub><mi>a</mi><mn>11</mn></msub><mo>=</mo><mn>0</mn></mrow></math>" + ': Gauss-Seidel <b>cannot start</b>. Exchange equations 1 and 3:', 'هنا ' + "<math><mrow><msub><mi>a</mi><mn>11</mn></msub><mo>=</mo><mn>0</mn></mrow></math>" + '، فمش هينفع <b>نبدأ أصلا</b>. بدّل المعادلة 1 مع 3:')}
          ${ex(null, [html`<${Forms} S=${ord(SC, [2, 1, 0])} />`], true)}
          ${tab(ord(SC, [2, 1, 0]), 4, 4)}
          ${S('It goes <b>slowly</b> to (−1, −3, 4) ‡. Check: −3 + 4 = 1; −1 − 6 + 8 = 1; −2 − 3 + 8 = 3. The other orders without a zero on the diagonal move away ‡.', 'القيم بتقرب <b>ببطء</b> من ' + b('(−1, −3, 4)') + ' ‡. اتأكد: ' + b('−3 + 4 = 1') + ' و ' + b('−1 − 6 + 8 = 1') + ' و ' + b('−2 − 3 + 8 = 3') + '. وأي ترتيب تاني من غير أصفار بيبعد ‡.')}`),

        page(html`${exam(set('q-sh', ['d', 'b', 'c'], /^Sheet1\|.*seconditerationis5x1/, /^Sheet1\|Whichrow/, /^Sheet1\|Thissystemistobesolved/), t('Sheet 1: d, b and c', 'شيت 1: d و b و c'))}`),

        page(html`
          <${H1}>${t('The essay question', 'السؤال المقالي')}</${H1}>
          ${S('<b>Final 2020/2021:</b> find the first <b>three</b> iterations of the Gauss-Seidel method, using ' + "<math><mrow><msup><mi>x</mi><mrow class=\"tml-sml-pad\"><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></msup><mo>=</mo><mn>0</mn></mrow></math>" + '.', '<b>فاينال 2020/2021:</b> هات أول <b>تلات</b> دورات بطريقة Gauss-Seidel من ' + "<math><mrow><msup><mi>x</mi><mrow class=\"tml-sml-pad\"><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></msup><mo>=</mo><mn>0</mn></mrow></math>" + '.')}
          <${Sys} S=${P9} />
          ${ex(t('Write the formulas first', 'اكتب القوانين الأول'), [html`<${Forms} S=${P9} />`])}
          ${ex(it(1), [html`<${Work} S=${P9} k=${1} />`], true)}
          <${Hand}>${t('Jacobi gives 0.9, 0.7, 0.6. Do not mix them!', 'في Jacobi الناتج 0.9 و 0.7 و 0.6. ما تخلطش!')}</${Hand}>`, t('Exam corner', 'ركن الامتحان')),

        page(html`
          <${H2}>${t('Try 2 and 3, then look', 'جرب التانية والتالتة وبعدها بص')}</${H2}>
          <${Reveal} id="r-e2" label=${t('Show iteration 2', 'ورّيني الدورة 2')}>${ex(it(2), [html`<${Work} S=${P9} k=${2} />`], true)}</${Reveal}>
          <${Reveal} id="r-e3" label=${t('Show iteration 3', 'ورّيني الدورة 3')}>${ex(it(3), [html`<${Work} S=${P9} k=${3} />`], true)}</${Reveal}>
          ${S('The exact solution is 0.99579, 0.95789, 0.79158: already very close.', 'الحل المظبوط ' + b('0.99579, 0.95789, 0.79158') + '، يعني قربنا جدا.')}
          <${Box} kind="watch">${S('Three ways to lose marks: an <b>old</b> value where a new one is ready, a lost <b>sign</b>, and <b>rounding</b> between the steps. Keep all the digits on the calculator.', 'تلات طرق تضيع بيها الدرجة: قيمة <b>قديمة</b> والجديدة جاهزة، و <b>إشارة</b> ضايعة، و <b>تقريب</b> في النص. سيب الأرقام كاملة على الآلة.')}</${Box}>`),

        page(html`${exam(set('q-p9', ['2025/26', '2021/22'], /^Exam2025\/26\|.*forx1/, /^Exam2021\/22\|/))}`),

        page(html`${exam(set('q-num', ['2025/26', t('2023/24 first', '2023/24 الأولى'), t('2023/24 second', '2023/24 التانية')], /^Exam2025\/26\|.*=44/, /^Exam2023\/24\|Thefirst/, /^Exam2023\/24\|Thesecond/))}`),

        page(html`
          <${Box} kind="watch" title=${t('Misprints in the options', 'غلطات مطبعية في الاختيارات')}>${S('Papers sometimes misprint a digit or a sign: 0.166667 without its minus, −1.6667 for −0.16667, 0.5291 for 0.05291, 4.861 for 4.816.', 'الورق ساعات فيه رقم أو إشارة غلط: 0.166667 من غير السالب، و ' + b('−1.6667') + ' بدل ' + b('−0.16667') + '، و 0.5291 بدل 0.05291، و 4.861 بدل 4.816.')}
            ${S('<b>Compute first</b>, then take the option whose other values fit.', '<b>احسب الأول</b>، وبعدها خد الاختيار اللي باقي أرقامه مظبوطة.')}</${Box}>
          <${Dumb} qa=${A ? [
            ['لو الشرط مش متحقق، الطريقة أكيد هتبعد؟', 'لأ. ممكن وممكن. النظام b في الشيت مش متحقق وبرضه بيقرب.'], ['أبدأ بإيه لو السؤال ساكت؟', 'ابدأ بأصفار.'], ['دايما Gauss-Seidel أسرع؟', 'غالبا، بس مش لكل نظام ‡.']
          ] : [
            ['If the matrix is not dominant, does it surely diverge?', 'No. It may or may not. Sheet 1 b is not dominant and still converges.'], ['What start do I use if the question is silent?', 'Zero for every unknown.'], ['Is Gauss-Seidel always faster?', 'Usually, but not for every system ‡.']
          ]} />`),

        page(html`<${Box} kind="exam" title=${t('Practice questions (ours)', 'أسئلة تدريب من عندنا')}>${set('q-own', ['1', '2', '3', '4', '5', '6', '7'], /^own\|Forthreeunknowns/, /^own\|ThefirstGauss-Seideliterationfroma/, /^own\|From/, /^own\|Whichcoefficientmatrix/, /^own\|Anunknownchanges/, /^own\|Trueorfalse/, /^own\|Startingfromthesame/)}</${Box}>`),

        page(html`
          <${Bullets} items=${A ? [
            'طريقة Gauss-Seidel <b>تحسين</b> لـ Jacobi: استخدم أحدث قيمة فورا.', 'المجهول اللي <b>قبله</b> جديد، واللي <b>بعده</b> قديم.', 'أول مجهول في الدورة الأولى زي Jacobi بالظبط.', 'الترتيب بيفرق: الأول وبعده التاني وبعده التالت.', 'مثال المحاضرة: 5 دورات قدام 10.', 'الخطأ: الفرق على <b>الجديد</b> في 100، ولازم <b>كل</b> المجاهيل تعدّي.', 'القطر أكبر من أو يساوي مجموع الباقي في كل صف، وأكبر تماما في واحد: <b>أكيد بتقرب</b>.', 'مش متحقق؟ ممكن وممكن. <b>بدّل المعادلات</b> وجرب.', 'صفر على القطر؟ بدّل قبل أي حاجة.', 'سيب الأرقام كاملة لآخر الحل.'
          ] : [
            'Gauss-Seidel is an <b>improvement</b> of Jacobi: use each new value at once.', 'Unknowns <b>before</b> it are new, the ones <b>after</b> it are old.', 'The first unknown of iteration 1 is the same as in Jacobi.', 'The order matters: first, second, third.', 'Lecture example: 5 iterations against 10.', 'Error: the change over the <b>new</b> value, times 100. <b>Every</b> unknown must pass.', 'Diagonal at least the sum of the others in all rows, strictly larger in one: it <b>always converges</b>.', 'Not dominant? It may or may not. <b>Exchange the equations</b> and try.', 'A zero on the diagonal? Exchange before anything else.', 'Keep all the digits until the end.'
          ]} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('Always the freshest value', 'دايما أحدث قيمة')}</${H1}>
            <${P}>${t('Superscripts first, then the numbers, then the diagonal check.', 'أرقام الدورات الأول، وبعدها الحساب، وبعدها راجع القطر.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [3], t: Date.now() } }}>${t('Take the Lecture 3 quiz', 'حل كويز المحاضرة 3')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 3, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 3, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
