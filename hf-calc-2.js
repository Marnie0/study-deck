// Head First chapter for Calculus Lecture 2 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Inverse, Even and Odd Functions, and Limits: switching x and y, one-to-one, the algebra of the inverse, exam types, restricted domains, exponential and logarithm,
// even and odd, the limit from both sides, factor and cancel, and L'Hospital's rule. Every fact, example and number comes from the lecture's notes; analogies and drills marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.calc = H.chapters.calc || {};
  const { html, T } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-calc2')) {
    const s = document.createElement('style'); s.id = 'hf-css-calc2';
    s.textContent = `
.hfb .hfp math.tml-display{ margin:.28em 0; overflow:hidden; } .hfb .hfp .mw-d{ margin:.2em 0; line-height:1.9; }
.hfb .hfp math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.32em; } .hfb .hfp .hf-mcq math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.16em; } .hfb .hfp .hf-calc2-rp .w math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.1em; } .hfb .hfp .hf-calc2-sh math:has(mfrac){ font-size:1.16em; }
.hfb .hf-calc2-ex{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 10px 6px; background:var(--paper); }
.hfb .hf-calc2-ex.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 26%, transparent); }
.hfb .hf-calc2-ex > b.t{ display:block; font:800 13.5px/1.25 var(--body); color:var(--hf-k); margin-bottom:2px; }
.hfb .hf-calc2-ex > p{ margin:0; font-size:14px; line-height:1.4; color:var(--ink); } .hf-ar .hf-calc2-ex > p, .hf-ar .hf-calc2-ex > b.t{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-calc2-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-calc2-tb > span{ padding:4px 8px; font-size:13.8px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; display:flex; align-items:center; }
.hfb .hf-calc2-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-calc2-tb > span.k{ background:var(--hf-grey); font-weight:600; }
.hf-ar .hf-calc2-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-calc2-ol{ display:grid; gap:4px; margin:0; padding:0; list-style:none; counter-reset:c2; }
.hfb .hf-calc2-ol li{ position:relative; padding-left:26px; font-size:14px; line-height:1.38; color:var(--ink); counter-increment:c2; }
.hfb .hf-calc2-ol li::before{ content:counter(c2); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-calc2-ol li{ padding-left:0; padding-right:26px; line-height:1.58; font-family:"IBM Plex Sans Arabic", var(--body); } .hf-ar .hf-calc2-ol li::before{ left:auto; right:0; top:2px; }
.hfb .hf-calc2-rp{ display:grid; gap:4px; direction:ltr; }
.hfb .hf-calc2-rp .q{ margin:0; font:600 13.8px/1.35 var(--body); color:var(--ink); } .hfb .hf-calc2-rp .q small{ font:600 12.5px/1 var(--body); color:var(--graphite); }
.hfb .hf-calc2-rp .os{ display:grid; gap:4px; margin-top:3px; }
.hfb .hf-calc2-rp .tf{ display:grid; grid-template-columns:minmax(0,1fr) 112px; gap:8px; align-items:center; } .hfb .hf-calc2-rp .tf .os{ margin:0; }
.hfb .hf-calc2-rp .os button{ font:600 13.5px/1.2 var(--body); min-height:32px; padding:3px 4px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:center; }
.hfb .hf-calc2-rp .os button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); } .hfb .hf-calc2-rp .os button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 11%, var(--paper)); }
.hfb .hf-calc2-rp .w{ margin:0; min-height:50px; border-left:3px solid var(--hf-k); padding-left:9px; font-size:13.5px; line-height:1.36; color:var(--ink); }
.hf-ar .hf-calc2-rp .w[dir=rtl]{ border-left:0; padding-left:0; border-right:3px solid var(--hf-k); padding-right:9px; font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-calc2-svg text{ direction:ltr; unicode-bidi:isolate; }
.hfb .hf-calc2-svg{ display:block; width:100%; height:auto; } .hfb .hf-calc2-svg text{ fill:var(--ink); font:600 14.5px var(--body); }
.hfb .hf-calc2-svg .c{ fill:none; stroke:var(--hf-k); stroke-width:3; } .hfb .hf-calc2-svg .l{ fill:none; stroke:var(--hf-red); stroke-width:2.4; } .hfb .hf-calc2-svg .g{ fill:none; stroke:var(--graphite); stroke-width:1.3; }
.hfb .hf-calc2-svg .d{ stroke-dasharray:6 5; } .hfb .hf-calc2-svg .p{ fill:var(--hf-k); stroke:var(--paper); stroke-width:1.5; } .hfb .hf-calc2-svg .q{ fill:var(--hf-red); stroke:var(--paper); stroke-width:1.5; }
.hfb .hf-calc2-g3{ display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:8px; } .hfb .hf-calc2-g3 > div{ border:1.5px solid var(--hf-line); border-radius:8px; background:var(--paper); padding:4px; text-align:center; font:700 13.5px/1.3 var(--body); color:var(--ink); }
`;
    document.head.appendChild(s);
  }

  const strip = s => String(s).replace(/<[^>]+>/g, '');
  const noref = s => String(s).replace(/\s*\(L\d[^()]*\)\s*$/, '');
  const Ex = ({ t, k, children }) => html`<div className=${'hf-calc2-ex hf-in' + (k ? ' k' : '')}>${t && html`<b className="t">${T(t)}</b>`}${[].concat(children).filter(Boolean).map((x, i) => html`<p key=${i}>${typeof x === 'string' ? T(x) : x}</p>`)}</div>`;
  const TB = ({ cols, rows, head }) => html`<div className="hf-calc2-tb hf-in" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
  const OL = ({ items }) => html`<ol className="hf-calc2-ol hf-in">${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;

  const shortSrc = s => strip(s || '').replace(/^Exam /, '').replace(/, Exam /g, ', ').replace(/ Model B/g, ' B');
  // several short questions of the doctors on one page: every one is answered on its own, and the reason of the last tap is shown below
  function Rapid({ id, qs, cols = 4 }) {
    const ar = useAr(), [p, setP] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null);
    const why = last == null ? null : ar && qs[last][1] ? qs[last][1][p[last]] : qs[last][0].o[p[last]][1];
    return html`<div className="hf-calc2-rp hf-in">${qs.map(([q], i) => html`<div key=${i} className=${q.o.length === 2 ? 'tf' : ''}><p className="q">${T((i + 1) + '. ' + q.q)} <small>${qs.length === 1 ? strip(q.src || '') : shortSrc(q.src)}</small></p>
        <div className="os" style=${{ gridTemplateColumns: `repeat(${q.o.length === 2 ? 2 : [].concat(cols)[i] || [].concat(cols)[0]}, minmax(0,1fr))` }}>${q.o.map((o, j) => html`<button key=${j} className=${p[i] == null ? '' : j === q.a ? 'ok' : j === p[i] ? 'no' : ''} aria-pressed=${String(p[i] === j)} onClick=${() => { if (p[i] == null) setP(Object.assign({}, p, { [i]: j })); setLast(i); }}>${T(o[0])}</button>`)}</div></div>`)}
      <p className="w" dir=${ar ? 'rtl' : 'ltr'}>${why ? T((ar ? 'سؤال ' : 'Question ') + (last + 1) + ': ' + noref(why)) : ar ? 'اختار إجابة، والسبب هيظهر هنا.' : 'Pick an answer and the reason appears here.'}</p></div>`;
  }
  // a small graph drawn from the functions themselves: curves [{ f, a, b, c, inv }], points [[x, y, class]], ticks, dashed guide lines
  function Plot({ x, y, h = 150, w = 300, xt = [], yt = [], cv = [], pt = [], gl = [], label }) {
    const X = v => 6 + (v - x[0]) / (x[1] - x[0]) * (w - 22), Y = v => 8 + (y[1] - v) / (y[1] - y[0]) * (h - 16), oy = Y(Math.max(y[0], Math.min(y[1], 0))), ox = X(Math.max(x[0], Math.min(x[1], 0))), n = v => String(v).replace('-', '−');
    const path = c => { let d = '', up = true; for (let k = 0; k <= 240; k++) { const u = c.a + (c.b - c.a) * k / 240, v = c.f(u), p = c.inv ? v : u, q = c.inv ? u : v; if (!isFinite(v) || p < x[0] || p > x[1] || q < y[0] || q > y[1]) { up = true; continue; } d += (up ? 'M' : 'L') + X(p).toFixed(1) + ' ' + Y(q).toFixed(1); up = false; } return d; };
    return html`<svg className="hf-calc2-svg" viewBox=${`0 0 ${w} ${h}`} role="img" aria-label=${label}><path className="g" d=${`M6 ${oy}H${w - 6}m-6 -4l6 4l-6 4M${ox} ${h - 4}V6m-4 6l4 -6l4 6`} />
      ${gl.map((g, i) => html`<path key=${'g' + i} className="g d" d=${g[0] === 'x' ? `M${X(g[1])} 8V${h - 8}` : g[0] === 'y' ? `M6 ${Y(g[1])}H${w - 16}` : `M${X(Math.max(x[0], y[0]))} ${Y(Math.max(x[0], y[0]))}L${X(Math.min(x[1], y[1]))} ${Y(Math.min(x[1], y[1]))}`} />`)}
      ${xt.map(v => html`<text key=${'x' + v} x=${X(v)} y=${oy + 16} textAnchor="middle">${n(v)}</text>`)}${yt.map(v => html`<text key=${'y' + v} x=${ox - 6} y=${Y(v) + 5} textAnchor="end">${n(v)}</text>`)}
      ${cv.map((c, i) => html`<path key=${'c' + i} className=${c.c || 'c'} d=${path(c)} />`)}${pt.map((p, i) => html`<circle key=${'p' + i} className=${p[2] || 'p'} cx=${X(p[0])} cy=${Y(p[1])} r="5" />`)}</svg>`;
  }

  H.chapters.calc[2] = {
    title: 'Inverse, Even and Odd Functions, and Limits', kicker: 'Chapter 2', run: 'inverse, even, odd, limits',
    ar: { title: 'الدالة العكسية، والزوجية والفردية، والنهايات', kicker: 'الفصل 2', run: 'العكسية والزوجية والنهايات' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, Go } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 2), arQ = ((window.AR && window.AR.calc && window.AR.calc.lectures && window.AR.calc.lectures[2]) || {}).quiz || [];
      const norm = s => strip(s).replace(/[\s\u2061]+/g, '');
      const get = (re, ours) => { const i = lec.quiz.findIndex(x => !x.src === !!ours && re.test(norm(x.q))), q = lec.quiz[i]; return q ? [Object.assign({}, q, { o: q.o.map(o => [o[0], noref(o[1])]) }), arQ[i] && arQ[i].map(noref)] : null; };   // the pattern sees the text without spaces and tags
      const mq = (id, re) => { const g = get(re); return g && html`<${MCQ} id=${id} q=${g[0]} why=${g[1]} />`; };
      const rq = (id, cols, ...res) => html`<${Rapid} id=${id} cols=${cols} qs=${res.map(r => get(r)).filter(Boolean)} />`;
      const own = (id, cols, ...res) => html`<${Box} kind="pencil" title=${t('Practice questions (ours)', 'أسئلة تدريب من عندنا')}><${Rapid} id=${id} cols=${cols} qs=${res.map(r => get(r, true)).filter(Boolean)} /></${Box}>`;
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<p className="hf-p small">${X(en, ar)}</p>`;
      const ex = (tt, lines, k) => html`<${Ex} t=${tt} k=${k}>${lines}</${Ex}>`;
      const exam = el => html`<${Box} kind="exam">${el}</${Box}>`;
      const book = el => html`<${Box} kind="pencil" title=${t('Book example', 'مثال من الكتاب')}>${el}</${Box}>`;
      const L = s => '<bdi dir="ltr">' + s + '</bdi>';
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('A friend says: "I took a number, multiplied it by 3 and subtracted 4. I got 5." Can you find the number <b>without guessing</b>?', 'صاحبك قالك: "أخدت رقم، ضربته في 3، وطرحت 4، وطلع 5." تعرف تجيب الرقم <b>من غير تخمين</b>؟')}</${Box}>
          <${P} small=${true}>${X('You walk his steps backwards: add 4, divide by 3. The number is 3. You just used an <b>inverse function</b>.', 'هتمشي خطواته بالعكس: اجمع 4 واقسم على 3. الرقم هو 3. كده إنت استخدمت <b>inverse function</b>.')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are traps.', '<b>خلّي بالك!</b> دي الفخاخ.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('Not in the material, or a misprint corrected.', 'حاجة مش في المادة، أو غلطة مطبوعة واتصلّحت.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('Three topics: go back, look in the mirror, come close.', 'تلات مواضيع: ارجع لورا، بص في المراية، وقرّب.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">2</span><span className="t">${A ? html`الفصل التاني<br/>العكسية والنهايات` : html`Chapter two<br/>Inverse and limits`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Where Did This y Come From?', 'الـ y دي جاية منين؟')}</${H1}></div>
          <${Talk} who="curve">${X('Give me x and I give you y. That is my job.', 'اديني x أديك y. ده شغلي.')}</${Talk}>
          <${Talk} who="dev" flip=${true}>${X('And if I have the y and want the <b>x</b> back?', 'ولو معايا الـ y وعايز أرجّع <b>x</b>؟')}</${Talk}>
          <${P}>${X('Then you need the <b>inverse</b>. After it: functions with a mirror inside them (<b>even</b> and <b>odd</b>), and the idea that starts all of calculus, the <b>limit</b>.', 'يبقى محتاج الـ <b>inverse</b>. وبعده دوال جواها مراية (<b>even</b> و <b>odd</b>)، وبعدها الفكرة اللي الـ calculus كله قايم عليها: الـ <b>limit</b>.')}</${P}>`, t('The inverse', 'الدالة العكسية')),

        page(html`
          <${H1}>${t('Switch the x and the y', 'بدّل الـ x والـ y')}</${H1}>
          <${Def}>${X('Getting the <b>inverse</b> of a function is simply <b>switching the x and the y</b>. We write it ' + tex`f^{-1}` + '.', 'الـ <b>inverse</b> معناه ببساطة إنك <b>تبدّل الـ x والـ y</b>. وبنكتبه ' + tex`f^{-1}` + '.')}</${Def}>
          <${TB} cols="auto 1fr" rows=${[[tex`f`, t('"I give you x, what is y?"', '"معاك x، هات y"')], [tex`f^{-1}`, t('"I know y, which x gave it?"', '"معاك y، كان جاي من أنهي x؟"')]]} />
          ${ex(t('Lecture example: ' + tex`f(x)=3x-4` + ', find ' + tex`f^{-1}(5)`, 'مثال المحاضرة: ' + tex`f(x)=3x-4` + '، هات ' + tex`f^{-1}(5)`), [t('Put the 5 in the place of <b>y</b>:', 'حط الـ 5 مكان <b>y</b>:'), texd`5=3x-4`, texd`3x=9,\quad x=3`, t('So ' + tex`f^{-1}(5)=3` + '. Check: ' + tex`f(3)=9-4=5` + '.', 'يبقى ' + tex`f^{-1}(5)=3` + '. واتأكد: ' + tex`f(3)=9-4=5` + '.')], true)}
          <${Box} kind="watch">${S('The −1 is only notation, <b>not</b> an exponent: ' + tex`f^{-1}(x)` + ' does not mean ' + tex`\frac{1}{f(x)}` + '.', 'الـ ' + L('−1') + ' هنا رمز و<b>مش</b> أس: ' + tex`f^{-1}(x)` + ' مش هي ' + tex`\frac{1}{f(x)}` + '.')}</${Box}>`),

        page(html`
          <${H2}>${t('Two formulas that undo each other', 'معادلتين كل واحدة بترجّع التانية')}</${H2}>
          ${ex(t('Celsius to Fahrenheit', 'من سيليزيوس لفهرنهايت'), [texd`F=\tfrac95C+32`, t('26 °C gives ' + tex`F=78.8` + ', about 79.', 'لو 26 سيليزيوس يبقى ' + tex`F=78.8` + '، يعني حوالي 79.')], true)}
          ${ex(t('Fahrenheit to Celsius', 'من فهرنهايت لسيليزيوس'), [texd`C=\tfrac59(F-32)`, t('90 °F gives ' + tex`C\approx32.2` + ', about 32.', 'لو 90 فهرنهايت يبقى ' + tex`C\approx32.2` + '، يعني حوالي 32.')], true)}
          <${P} small=${true}>${X('Draw both on the same axes: they are <b>symmetrical around the line ' + tex`y=x` + '</b>. Fold the paper along that line and the two graphs sit on top of each other.', 'ارسمهم على نفس المحاور: هتلاقيهم <b>متماثلين حوالين الخط ' + tex`y=x` + '</b>. لو طبقت الورقة على الخط ده هينطبقوا على بعض.')}</${P}>
          <${Hand}>${t('A mirror. You will move it yourself soon.', 'مراية! وهتحرّكها بنفسك بعد شوية.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Domain, range, and a car factory', 'الـ domain والـ range ومصنع عربيات')}</${H2}>
          <${TB} cols="auto 1fr" rows=${[['domain', t('the x values we are allowed to plug in: screws and bolts go in', 'قيم x المسموح تدخل: مسامير وصواميل')], ['range', t('the y values that come out: a car', 'قيم y اللي بتطلع: عربية')]]} />
          <${P} small=${true}>${X('That is the book\'s picture: a function is a machine on an assembly line.', 'ده تشبيه الكتاب: الدالة ماكينة على خط إنتاج.')}</${P}>
          <${Box} kind="watch">${S('<b>Often the inverse is not a function.</b> Two x values may share one y. After switching, that is one x with <b>two answers</b>, and a function cannot do that. Then we only have a <b>relation</b>.', '<b>ساعات كتير الـ inverse مايبقاش دالة.</b> عادي قيمتين x يدّوا نفس الـ y. بس بعد التبديل بقت x واحدة ليها <b>إجابتين</b>، وده ممنوع في الدالة. ساعتها اسمها <b>relation</b> بس.')}</${Box}>
          <${Talk} who="dev">${X('So I can always switch x and y, but the result is not always a function.', 'يعني أقدر أبدّل x و y دايمًا، بس الناتج مش دايمًا دالة.')}</${Talk}>`),

        page(html`
          <${H1}>${t('The t-chart method', 'طريقة جدول النقط')}</${H1}>
          <${OL} items=${A ? ['اعمل <b>جدول نقط</b> للدالة.', '<b>بدّل</b> x و y في كل نقطة.', '<b>ارسم</b> النقط الجديدة.'] : ['Make a <b>table of points</b> (a t-chart).', '<b>Switch</b> x and y in every point.', '<b>Plot</b> the new points.']} />
          <${TB} head=${true} cols="auto 1fr 1fr" rows=${[['', t('points', 'النقط'), t('switched', 'بعد التبديل')], [t('graph', 'رسمة'), L('(−4, 5) (0, 1)<br/>(2, 2) (5, −7)'), L('(5, −4) (1, 0)<br/>(2, 2) (−7, 5)')], [tex`x^2`, L('(−2, 4) (0, 0) (2, 4)'), L('(4, −2) (0, 0) (4, 2)')], [tex`x^3`, L('(−2, −8) (0, 0) (2, 8)'), L('(−8, −2) (0, 0) (8, 2)')]]} />
          <${P} small=${true}>${X('Is the inverse a function? The graph: <b>no</b>. ' + tex`x^2` + ': <b>no</b>, it is ' + tex`\pm\sqrt x` + '. ' + tex`x^3` + ': <b>yes</b>, it is ' + tex`\sqrt[3]{x}` + '.', 'العكسية دالة؟ الرسمة: <b>لأ</b>. و ' + tex`x^2` + ' كمان <b>لأ</b>، لأنها ' + tex`\pm\sqrt x` + '. أما ' + tex`x^3` + ' <b>فأيوه</b>، وهي ' + tex`\sqrt[3]{x}` + '.')}</${P}>`, t('By graph', 'بالرسم')),

        page(html`<${Fig} name="ca-mirror" head=${t('The mirror y = x', 'المراية: بدّل النقطة')} />`),

        page(html`
          <${H2}>${t('Domain and range change places', 'الـ domain والـ range بيتبدلوا')}</${H2}>
          <${TB} head=${true} cols="auto 1fr 1fr" rows=${[['', 'domain', 'range'], [t('graph', 'رسمة'), L('[−4, 5]'), L('[−7, 5]')], [t('its inverse', 'عكسيتها'), L('[−7, 5]'), L('[−4, 5]')], [tex`x^2`, L('(−∞, ∞)'), L('[0, ∞)')], [tex`\pm\sqrt x`, L('[0, ∞)'), L('(−∞, ∞)')], [tex`x^3,\ \sqrt[3]{x}`, L('(−∞, ∞)'), L('(−∞, ∞)')]]} />
          <${P} small=${true}>${X('For ' + tex`x^2` + ' we need both ' + tex`\sqrt x` + ' and ' + tex`-\sqrt x` + '. With one of them we have only half of the graph. ‡ The book prints [0, −∞) there; the right interval is [0, ∞).', 'مع ' + tex`x^2` + ' لازم ' + tex`\sqrt x` + ' و ' + tex`-\sqrt x` + ' مع بعض. لو خدت واحدة معاك نص الرسمة بس. ‡ الكتاب طابعها ' + L('[0, −∞)') + ' والصح ' + L('[0, ∞)') + '.')}</${P}>
          <${Box} kind="pencil">${S('Points only: what is the inverse of {(1, 3), (4, 5), (3, 8)}?', 'نقط بس: إيه عكسية ' + L('{(1, 3), (4, 5), (3, 8)}') + '؟')}
          <${Reveal} id="r-pts">${ex(null, [tex`\{(3,1),(5,4),(8,3)\}`], true)}</${Reveal}></${Box}>`),

        page(html`
          <${H1}>${t('Two line tests', 'اختبارين بالخطوط')}</${H1}>
          <${TB} head=${true} cols="1fr 1.5fr" rows=${[[t('Test', 'الاختبار'), t('It tells you', 'بيقولك إيه')], [t('<b>Vertical</b> Line Test', 'الـ <b>Vertical</b> Line Test'), t('the graph is a <b>function</b>: every vertical line meets it at most once', 'الرسمة <b>دالة</b>: أي خط رأسي يقطعها مرة بالكتير')], [t('<b>Horizontal</b> Line Test', 'الـ <b>Horizontal</b> Line Test'), t('the function <b>has an inverse function</b>: every horizontal line meets it at most once', 'الدالة <b>ليها inverse function</b>: أي خط أفقي يقطعها مرة بالكتير')]]} />
          <${Def}>${X('Passes the horizontal test: <b>one-to-one</b>, or <b>invertible</b>. Otherwise <b>non-invertible</b>.', 'نجحت في الأفقي: اسمها <b>one-to-one</b> أو <b>invertible</b>. غير كده <b>non-invertible</b>.')}</${Def}>
          <${P} small=${true}>${X('In words: each x has only one y, <b>and</b> each y comes from only one x. Then the inverse passes the vertical test.', 'بالكلام: كل x ليها y واحدة، <b>وكمان</b> كل y جاية من x واحدة. ساعتها العكسية بتنجح في الرأسي.')}</${P}>
          <${Hand}>${t('Vertical: function? Horizontal: inverse?', 'الرأسي للدالة، والأفقي للعكسية.')}</${Hand}>`, 'One-to-one'),

        page(html`<${Fig} name="ca-hline" head=${t('Move the horizontal line', 'حرّك الخط الأفقي')} />`),

        page(html`
          <${H2}>${t('Even powers always turn back', 'الأس الزوجي دايمًا بيلف ويرجع')}</${H2}>
          <${P} small=${true}>${X('<b>Even powered functions</b> (degree 2, 4, 6, ...) have no inverse unless you modify them. The curve turns back, so a y value repeats. You must <b>restrict the domain</b>.', '<b>الدوال اللي أسها زوجي</b> (2 و 4 و 6 ...) مالهاش inverse من غير تعديل. المنحنى بيلف فالـ y بتتكرر. لازم <b>تقيّد الـ domain</b>.')}</${P}>
          ${book(rq('r-set', 2, /isafunction,butitdoesnothaveaninverse/))}
          <${Hand} arrow="right">${t('Look at the y values: 4, 5, 2, 4.', 'بص على قيم y بس: ' + '4 و 5 و 2 و 4.')}</${Hand}>`),


        page(html`
          <${H1}>${t('Four steps to the formula', 'أربع خطوات للقانون')}</${H1}>
          <${OL} items=${A ? ['اكتب ' + tex`y=f(x)` + '.', '<b>بدّل</b> x و y.', '<b>حل</b> لحد ما y الجديدة تبقى لوحدها، و<b>فك من بره لجوه</b>.', 'سمّيها ' + tex`f^{-1}(x)` + ' واكتب الـ <b>domain</b> بتاعها.'] : ['Write ' + tex`y=f(x)` + '.', '<b>Switch</b> x and y.', '<b>Solve</b> for the new y, from the <b>outside to the inside</b> ("undoing the algebra").', 'Replace the new y by ' + tex`f^{-1}(x)` + ', and write its <b>domain</b>.']} />
          ${ex(t('Example A: ' + tex`y=3x-4`, 'مثال A: ' + tex`y=3x-4`), [texd`x=3y-4`, t('Undo −4: add 4.', 'فك الطرح: اجمع 4.'), texd`x+4=3y`, t('Undo times 3: divide by 3.', 'فك الضرب: اقسم على 3.'), texd`y=\frac{x+4}{3}`], true)}
          <${P} small=${true}>${X('Some solve for x first and switch at the end. Same thing. But the final answer must be "y =", never "x =".', 'ممكن تحل في x الأول وتبدّل في الآخر، نفس النتيجة. بس الإجابة لازم تبقى y لوحدها، مش x.')}</${P}>`, t('By algebra', 'بالجبر')),

        page(html`<${Fig} name="ca-undo" head=${t('Undo it, line by line', 'فكها سطر بسطر')} />`),

        page(html`
          <${H2}>${t('Fractions, signs and even powers', 'الكسور والإشارات والأس الزوجي')}</${H2}>
          ${ex(t('Example B: ' + tex`y=-\frac54x-2`, 'مثال B: ' + tex`y=-\frac54x-2`), [texd`x=-\tfrac54y-2`, texd`\tfrac54y=-x-2`, texd`y=\tfrac45(-x-2)=\frac{-4x-8}{5}`], true)}
          ${ex(t('Example C: ' + tex`y=(x-1)^2`, 'مثال C: ' + tex`y=(x-1)^2`), [texd`x=(y-1)^2`, texd`y-1=\pm\sqrt x`, texd`y=\pm\sqrt x+1`], true)}
          <${P} small=${true}>${X('C is <b>not a function</b>: a complete "sideways parabola". To make it one, keep the plus or the minus, not both.', 'الـ C <b>مش دالة</b>: قطع مكافئ نايم على جنبه. عايزها دالة؟ خد الموجب أو السالب، مش الاتنين.')}</${P}>`),

        page(html`
          <${H2}>${t('An even root brings a condition', 'الجذر الزوجي بيجيب معاه شرط')}</${H2}>
          ${ex(t('Example D: ' + tex`y=\sqrt{x+3}`, 'مثال D: ' + tex`y=\sqrt{x+3}`), [texd`x=\sqrt{y+3}`, texd`x^2=y+3`, texd`y=x^2-3,\quad x\ge0`], true)}
          <${P} small=${true}>${X(tex`x\ge0` + ' is <b>part of the answer</b>. It comes from the range [0, ∞) of the original, and it erases the extra half of the parabola.', 'الشرط ' + tex`x\ge0` + ' <b>جزء من الإجابة</b>. جاي من الـ range بتاع الأصلية ' + L('[0, ∞)') + '، وبيمسح النص الزيادة.')}</${P}>
          <${Plot} label="The graph of the square root of x + 3 and its inverse, half of a parabola" x=${[-5, 7]} y=${[-4, 4]} h=${170} xt=${[-3, 3]} yt=${[-3, 3]} gl=${[['d']]} cv=${[{ f: x => Math.sqrt(x + 3), a: -3, b: 7 }, { f: x => Math.sqrt(x + 3), a: -3, b: 7, inv: true, c: 'l' }]} pt=${[[-3, 0], [0, -3, 'q']]} />`),

        page(html`
          <${H2}>${t('When must you restrict a domain?', 'إمتى لازم تقيّد الـ domain؟')}</${H2}>
          <${OL} items=${A ? ['فيه x في <b>المقام</b> وممكن المقام يبقى صفر.', 'فيه x جوه <b>جذر زوجي</b> وممكن اللي جوه يبقى سالب.', '<b>المسألة نفسها</b> كاتبة شرط.'] : ['There is an x in a <b>denominator</b> that could be 0.', 'There is an x inside an <b>even root</b> and the radicand could be negative.', 'The <b>problem itself</b> says that the domain is restricted.']} />
          <${TB} head=${true} cols="1fr 1fr" rows=${[[t('f, domain, range', 'الدالة، والـ domain، والـ range'), t('inverse, domain, range', 'العكسية بنفس الترتيب')], [tex`3x+8` + '<br/>' + L('ℝ, ℝ'), tex`\frac{x-8}{3}` + '<br/>' + L('ℝ, ℝ')], [tex`-\frac54x-2` + '<br/>' + L('ℝ, ℝ'), tex`\frac{-4x-8}{5}` + '<br/>' + L('ℝ, ℝ')], [tex`(x-1)^2` + '<br/>' + L('ℝ, [0, ∞)'), tex`\pm\sqrt x+1` + '<br/>' + L('[0, ∞), ℝ')], [tex`\sqrt{x+3}` + '<br/>' + L('[−3, ∞), [0, ∞)'), tex`x^2-3,\ x\ge0` + '<br/>' + L('[0, ∞), [−3, ∞)')]].map(r => r.map(c => '<span>' + c + '</span>'))} />
          <${Hand}>${t('Range of f too hard? Find the inverse and take its domain.', 'الـ range صعب؟ هات العكسية وخد الـ domain بتاعها.')}</${Hand}>`),

        page(html`
          <${H1}>${t('x twice? Complete the square', 'الـ x مرتين؟ كمّل المربع')}</${H1}>
          <${P} small=${true}>${X(tex`y=x^2-12x+20` + ' has x in two places. You cannot undo it until x appears <b>once</b>.', 'الدالة ' + tex`y=x^2-12x+20` + ' فيها x في مكانين. مش هتقدر تفكها غير لما x تظهر <b>مرة واحدة</b>.')}</${P}>
          ${ex(t('Half of −12 is −6, squared is 36', 'نص الـ ' + L('−12') + ' هو ' + L('−6') + ' ومربعه 36'), [texd`y=(x-6)^2+20-36`, texd`y=(x-6)^2-16`], true)}
          ${ex(t('Now switch and solve', 'دلوقتي بدّل وحل'), [texd`x+16=(y-6)^2`, texd`y=\pm\sqrt{x+16}+6`, t('f: domain ℝ, range [−16, ∞).', 'الدالة f: الـ domain كل الأعداد والـ range ' + L('[−16, ∞)') + '.'), t('Inverse: domain [−16, ∞), range ℝ. Not a function.', 'العكسية: الـ domain ' + L('[−16, ∞)') + ' والـ range كل الأعداد. ومش دالة.')], true)}`, t('Harder inverses', 'عكسيات أصعب')),

        page(html`
          <${H2}>${t('Make it a function: keep one half', 'خليها دالة: سيب نص واحد')}</${H2}>
          ${ex(t('Use ' + tex`x\ge6` + ' only', 'خد ' + tex`x\ge6` + ' بس'), [texd`f^{-1}(x)=\sqrt{x+16}+6`, t('Domain [−16, ∞), range [6, ∞).', 'الـ domain هو ' + L('[−16, ∞)') + ' والـ range هو ' + L('[6, ∞)') + '.')], true)}
          <${Box} kind="watch">${S('‡ The book first prints ' + tex`x^2-12x-10` + ', but all its steps use ' + tex`x^2-12x+20` + '. With −10 it would be ' + tex`(x-6)^2-46` + '.', '‡ الكتاب كاتب في الأول ' + tex`x^2-12x-10` + ' لكن الحل كله على ' + tex`x^2-12x+20` + '. لو كانت ' + L('−10') + ' كان هيطلع ' + tex`(x-6)^2-46` + '.')}</${Box}>
          <${Dumb} qa=${A ? [['ليه 6 بالذات؟', 'لأن راس القطع المكافئ عند ' + tex`x=6` + '، ومن عندها لليمين المنحنى طالع بس، فمفيش y بتتكرر.']] : [['Why 6?', 'The vertex of the parabola is at ' + tex`x=6` + '. To the right of it the curve only rises, so no y repeats.']]} />`),

        page(html`
          <${H2}>${t('Two pieces: invert each one', 'جزئين: اعكس كل واحد لوحده')}</${H2}>
          <${P} small=${true}>${X('Each piece gets its inverse, <b>and its condition changes too</b>.', 'كل جزء بيتعكس، <b>والشرط بتاعه كمان بيتغير</b>.')}</${P}>
          ${ex(null, [texd`f(x)=\begin{cases}x-2,&x\le-2\\(x+1)^3,&x\gt-2\end{cases}`])}
          ${ex(t('Piece 1', 'الجزء الأول'), [L(tex`x=y-2` + ' ⇒ ' + tex`y=x+2`), t('When ' + tex`x\le-2` + ' the outputs are ' + tex`\le-4` + '.', 'لما ' + tex`x\le-2` + ' النواتج بتبقى ' + tex`\le-4` + '.')], true)}
          ${ex(t('Piece 2', 'الجزء التاني'), [L(tex`x=(y+1)^3` + ' ⇒ ' + tex`y=\sqrt[3]{x}-1`), t('When ' + tex`x\gt-2` + ' the outputs are ' + tex`\gt-1` + '.', 'لما ' + tex`x\gt-2` + ' النواتج بتبقى ' + tex`\gt-1` + '.')], true)}
          <${Hand} arrow="right">${t('Old outputs = new inputs.', 'النواتج القديمة هي المدخلات الجديدة.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Put the pieces together', 'اجمع الجزئين')}</${H2}>
          ${ex(null, [texd`f^{-1}(x)=\begin{cases}x+2,&x\le-4\\\sqrt[3]{x}-1,&x\gt-1\end{cases}`, t('Domain: ' + tex`(-\infty,-4]\cup(-1,\infty)`, 'الـ domain: ' + tex`(-\infty,-4]\cup(-1,\infty)`), t('Range: ' + tex`\mathbb R`, 'الـ range: ' + tex`\mathbb R`)], true)}
          <${Plot} label="The two pieces of the inverse function, with a gap between -4 and -1" x=${[-9, 9]} y=${[-5.5, 3]} h=${150} xt=${[-4, 4, 8]} yt=${[-2, 2]} gl=${[['x', -4], ['x', -1]]} cv=${[{ f: x => x + 2, a: -9, b: -4 }, { f: x => Math.cbrt(x) - 1, a: -1, b: 9 }]} pt=${[[-4, -2]]} />
          <${Box} kind="watch">${S('‡ The book writes the range of f as ' + tex`(-\infty,-4]\cup(-4,\infty)` + '. The right one is ' + tex`(-\infty,-4]\cup(-1,\infty)` + ', the same as the domain of the inverse.', '‡ الكتاب كاتب الـ range بتاع f كده: ' + tex`(-\infty,-4]\cup(-4,\infty)` + '. والصح ' + tex`(-\infty,-4]\cup(-1,\infty)` + '، زي الـ domain بتاع العكسية.')}</${Box}>`),

        page(html`
          <${H2}>${t('A fraction: collect the y', 'الكسر: لم الـ y')}</${H2}>
          ${ex(t('Book: ', 'الكتاب: ') + tex`y=\frac{2x-5}{x+3}`, [t('Switch, then multiply by the denominator:', 'بدّل، وبعدها اضرب في المقام:'), texd`x(y+3)=2y-5`, texd`xy+3x=2y-5`, t('All y terms on one side:', 'كل اللي فيه y في ناحية:'), texd`3x+5=2y-xy`, t('y as a common factor, then divide:', 'خد y عامل مشترك، وبعدها اقسم:'), texd`3x+5=y(2-x)`, texd`f^{-1}(x)=\frac{3x+5}{2-x}`], true)}
          <${Hand}>${t('The common factor is the whole trick.', 'العامل المشترك هو الحيلة كلها.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Do you trust the book? Test one number', 'واثق في الكتاب؟ جرّب رقم')}</${H2}>
          <${Box} kind="watch">${S('‡ The book ends with ' + tex`\frac{3x-5}{2-x}` + ', a sign mistake. ' + tex`f(0)=-\frac53` + ', so the inverse at ' + tex`-\frac53` + ' must be 0. Only ' + tex`3x+5` + ' gives 0 there.', '‡ الكتاب مخلّصها ' + tex`\frac{3x-5}{2-x}` + ' ودي غلطة إشارة. ' + tex`f(0)=-\frac53` + '، يبقى العكسية عند ' + tex`-\frac53` + ' لازم تطلع صفر. وده بيحصل مع ' + tex`3x+5` + ' بس.')}</${Box}>
          <${TB} head=${true} cols="1.4fr 1fr 1fr" rows=${[['', 'f', tex`f^{-1}`], ['domain', tex`x\ne-3`, tex`x\ne2`], ['range', tex`y\ne2`, tex`y\ne-3`], [t('vertical asymptote', 'خط التقارب الرأسي'), tex`x=-3`, tex`x=2`], [t('horizontal asymptote', 'خط التقارب الأفقي'), tex`y=2`, tex`y=-3`]]} />
          <${Hand}>${t('Everything about x becomes a fact about y.', 'كل حاجة كانت عن x بقت عن y.')}</${Hand}>`),

        page(html`<${Fig} name="ca-harder" head=${t('All three, step by step', 'التلاتة خطوة خطوة')} />`),

        page(html`
          <${H1}>${t('One value? Skip the formula', 'عايز قيمة واحدة؟ سيبك من القانون')}</${H1}>
          <${Def}>${X('For ' + tex`f^{-1}(b)` + ': b is the <b>y</b> value. Write ' + tex`f(x)=b` + ' and solve for x.', 'عشان تجيب ' + tex`f^{-1}(b)` + ': الـ b هي قيمة <b>y</b>. اكتب ' + tex`f(x)=b` + ' وحل في x.')}</${Def}>
          ${ex(t('Book: ' + tex`f(x)=2x+6` + ', find ' + tex`f^{-1}(3)`, 'الكتاب: ' + tex`f(x)=2x+6` + '، هات ' + tex`f^{-1}(3)`), [texd`3=2x+6`, texd`2x=-3,\quad x=-\tfrac32`], true)}
          ${ex(t('Second way: with the formula', 'طريقة تانية: بالقانون'), [texd`f^{-1}(x)=\frac{x-6}{2}`, texd`f^{-1}(3)=\frac{3-6}{2}=-\tfrac32`])}
          <${Box} kind="watch">${S('The common trap: calculating ' + tex`f(b)` + '. In a choice question put each <b>option</b> in f and see which one gives b.', 'الفخ المشهور: تحسب ' + tex`f(b)` + '. في الاختياري عوّض بكل <b>اختيار</b> في f وشوف مين بيطلع b.')}</${Box}>`, t('Exam types', 'أسئلة الامتحان')),

        page(html`${book(rq('r-inv', [4, 2], /^Iff\(x\)=2x\+6/, /^Theinverseofy=3x−4is/))}`),

        page(html`
          <${H2}>${t('No algebra works? Try small numbers', 'الجبر مش نافع؟ جرّب أرقام صغيرة')}</${H2}>
          ${ex(t('Book: ' + tex`f(x)=\sqrt{x^3+2x+6}` + ', find ' + tex`f^{-1}(3)`, 'الكتاب: ' + tex`f(x)=\sqrt{x^3+2x+6}` + '، هات ' + tex`f^{-1}(3)`), [t('Square first:', 'ربّع الأول:'), texd`x^3+2x+6=9`, texd`x^3+2x=3`, t('Try ' + tex`x=1` + ': ' + tex`1+2=3` + ' ✓', 'جرّب ' + tex`x=1` + ' تلاقي ' + tex`1+2=3` + ' ✓'), t('So ' + tex`f^{-1}(3)=1` + '.', 'يبقى ' + tex`f^{-1}(3)=1` + '.')], true)}
          <${P} small=${true}>${X('f is one-to-one, so there is <b>no other answer</b>. Stop when one number works.', 'الدالة one-to-one، يبقى <b>مفيش إجابة تانية</b>. أول رقم ينفع، وقّف.')}</${P}>
          <${Talk} who="lens">${X('The midterm has exactly this question with a longer root. Try 1 first.', 'الميدتيرم جاب نفس السؤال ده بالظبط بس بجذر أطول. جرّب 1 الأول.')}</${Talk}>`),

        page(html`${exam(mq('q-m8', /withoutsolvingfortheinverse/))}`),

        page(html`
          <${H2}>${t('The tricky one', 'السؤال اللي بيلخبط')}</${H2}>
          ${ex(t('Book: ' + tex`f(x)=x^5+x^3`, 'الكتاب: ' + tex`f(x)=x^5+x^3`), [t('Find:', 'المطلوب:'), texd`(f^{-1}(4))^5+(f^{-1}(4))^3-4`, t('Give the ugly thing a name:', 'سمّي الشكل الوحش باسم:'), texd`a=f^{-1}(4)\ \Rightarrow\ f(a)=4`, texd`a^5+a^3=4`, texd`4-4=0`], true)}
          <${P} small=${true}>${X('We never found a, and we never needed it.', 'ماعرفناش a بكام، ومااحتجناهاش أصلًا.')}</${P}>
          <${Hand}>${t('f and its inverse cancel each other.', 'الدالة والعكسية بيلغوا بعض.')}</${Hand}>`),

        page(html`${book(mq('q-x5', /x5\+x3/))}`),

        page(html`
          <${H1}>${t('Prove that two functions are inverses', 'اثبت إن دالتين عكس بعض')}</${H1}>
          <${Def}>${X('Show that <b>both</b> compositions give x:' + texd`f(g(x))=x` + texd`g(f(x))=x`, 'لازم <b>الاتنين</b> composition يطلعوا x:' + texd`f(g(x))=x` + texd`g(f(x))=x`)}</${Def}>
          ${ex(t('Book: ' + tex`f=3x-5` + ', ' + tex`g=\frac13x+\frac53`, 'الكتاب: ' + tex`f=3x-5` + ' و ' + tex`g=\frac13x+\frac53`), [texd`f(g(x))=3\left(\tfrac13x+\tfrac53\right)-5`, texd`=x+5-5=x`, texd`g(f(x))=\tfrac13(3x-5)+\tfrac53`, texd`=x-\tfrac53+\tfrac53=x`, t('Therefore they are inverses of each other.', 'يبقى هما عكس بعض.')], true)}`),

        page(html`
          <${H2}>${t('The same question in disguise', 'نفس السؤال بس متنكّر')}</${H2}>
          <${P} small=${true}>${X('"Find g such that ' + tex`f(g(x))=g(f(x))=x` + '" means: <b>find ' + tex`f^{-1}` + '</b>.', 'لو قالك هات g بحيث ' + tex`f(g(x))=g(f(x))=x` + ' يبقى قصده: <b>هات ' + tex`f^{-1}` + '</b>.')}</${P}>
          ${ex(t('Book: ' + tex`f(x)=2x^5-7`, 'الكتاب: ' + tex`f(x)=2x^5-7`), [texd`x=2y^5-7`, texd`y^5=\frac{x+7}{2}`, texd`g(x)=\sqrt[5]{\frac{x+7}{2}}`], true)}
          <${Box} kind="watch">${S('An <b>odd</b> root has no ±. Only an even root does.', 'الجذر <b>الفردي</b> مالوش ±. الـ ± للجذر الزوجي بس.')}</${Box}>`),

        page(html`${exam(mq('q-m7', /^Thefunctiong\(x\)suchthat/))}`),

        page(html`
          <${H2}>${t('Both midterm questions, written out', 'سؤالين الميدتيرم بالحل كامل')}</${H2}>
          ${ex(t('', 'الدالة ') + tex`f=\sqrt{x^5+30x^3+32x+1}`, [t('Find ' + tex`f^{-1}(8)` + '. Put f(x) = 8 and square:', 'المطلوب ' + tex`f^{-1}(8)` + '. ساوي الدالة بـ 8 وربّع:'), texd`x^5+30x^3+32x+1=64`, t('Try 1:', 'جرّب 1:'), texd`1+30+32+1=64`, t('So ' + tex`f^{-1}(8)=1` + '.', 'يبقى ' + tex`f^{-1}(8)=1` + '.')], true)}
          ${ex(t(tex`f=11x^7+12`, 'الدالة ' + tex`f=11x^7+12`), [texd`x=11y^7+12`, texd`y^7=\frac{x-12}{11}`, texd`g(x)=\sqrt[7]{\frac{x-12}{11}}`], true)}`),

        page(html`${own('o-val', [4, 2, 1], /isone-to-one\.Find/, /Theinverseoff\(x\)=3x\+1x−2is/, /Theinverseoff\(x\)=x−4is/)}`),

        page(html`
          <${H1}>${t('Plus or minus? Ask the domain', 'موجب ولا سالب؟ اسأل الـ domain')}</${H1}>
          <${Def}>${X('The <b>range of the inverse</b> is the <b>domain of f</b>. Choose ' + tex`+\sqrt{\ }` + ' or ' + tex`-\sqrt{\ }` + ' to land inside the given domain of f.', 'الـ <b>range بتاع العكسية</b> هو الـ <b>domain بتاع f</b>. اختار ' + tex`+\sqrt{\ }` + ' أو ' + tex`-\sqrt{\ }` + ' اللي يخليك جوه الـ domain المكتوب.')}</${Def}>
          ${ex(t('Example 1: ' + tex`(x+2)^2-3,\ x\gt-2`, 'مثال 1: ' + tex`(x+2)^2-3,\ x\gt-2`), [texd`x+3=(y+2)^2`, texd`y=\pm\sqrt{x+3}-2`, t('The new y must be ' + tex`\gt-2` + ': take the <b>plus</b>.', 'الـ y الجديدة لازم ' + tex`\gt-2` + '، يبقى <b>الموجب</b>.'), texd`f^{-1}(x)=\sqrt{x+3}-2`, t('Its domain is (−3, ∞), and that is the range of f.', 'الـ domain بتاعها ' + L('(−3, ∞)') + ' وهو نفسه الـ range بتاع f.')], true)}`, t('Restricted domain', 'لما الـ domain متقيد')),

        page(html`
          ${ex(t('Example 2: ' + tex`(x-2)^2-1` + ', you choose the half', 'مثال 2: ' + tex`(x-2)^2-1` + '، إنت اللي بتختار'), [t('Vertex (2, −1). Either half works if the inverse matches it. With the right half, ' + tex`x\ge2` + ':', 'الراس عند ' + L('(2, −1)') + '. أي نص ينفع بس العكسية تمشي معاه. لو خدنا اليمين ' + tex`x\ge2` + ':'), texd`f^{-1}(x)=\sqrt{x+1}+2`], true)}
          ${ex(t('Example 3: ' + tex`x^2+3,\ x\le-2`, 'مثال 3: ' + tex`x^2+3,\ x\le-2`), [texd`x-3=y^2`, t('Here ' + tex`y\le-2` + ' is negative: take the <b>minus</b>.', 'هنا ' + tex`y\le-2` + ' يعني سالبة: خد <b>السالب</b>.'), texd`f^{-1}(x)=-\sqrt{x-3}`, t(tex`f(-2)=7` + ' and the values grow, so the range of f is [7, ∞). The inverse starts at (7, −2).', 'الدالة ' + tex`f(-2)=7` + ' وبتزيد، يبقى الـ range بتاع f هو ' + L('[7, ∞)') + '. والعكسية بتبدأ من ' + L('(7, −2)') + '.')], true)}`),

        page(html`<${Fig} name="ca-half" head=${t('Keep one half', 'سيب نص واحد')} />`),

        page(html`
          <${Box} kind="watch">${S('The domain of the inverse is <b>not always</b> the natural domain of its formula. ' + tex`-\sqrt{x-3}` + ' could take ' + tex`x\ge3` + ', but as the inverse of this f its domain is only <b>[7, ∞)</b>.', 'الـ domain بتاع العكسية <b>مش دايمًا</b> اللي القانون يقبله. ' + tex`-\sqrt{x-3}` + ' تقبل ' + tex`x\ge3` + '، بس كعكسية للدالة دي الـ domain هو <b>' + L('[7, ∞)') + '</b> بس.')}</${Box}>
          <${TB} head=${true} cols="1fr 1fr" rows=${[[t('f, domain, range', 'الدالة، والـ domain، والـ range'), t('inverse, domain, range', 'العكسية بنفس الترتيب')], [tex`(x+2)^2-3` + '<br/>' + L('(−2, ∞), (−3, ∞)'), tex`\sqrt{x+3}-2` + '<br/>' + L('(−3, ∞), (−2, ∞)')], [tex`(x-2)^2-1` + '<br/>' + L('[2, ∞), [−1, ∞)'), tex`\sqrt{x+1}+2` + '<br/>' + L('[−1, ∞), [2, ∞)')], [tex`x^2+3` + '<br/>' + L('(−∞, −2], [7, ∞)'), tex`-\sqrt{x-3}` + '<br/>' + L('[7, ∞), (−∞, −2]')], [tex`\frac{x+2}{(x-1)^2}` + '<br/>' + L('(1, ∞), (0, ∞)'), t('drawn, next page', 'بالرسم، الصفحة الجاية') + '<br/>' + L('(0, ∞), (1, ∞)')]].map(r => r.map(c => '<span>' + c + '</span>'))} />`),

        page(html`
          <${H2}>${t('Too hard to solve? Draw it', 'صعبة تتحل؟ ارسمها')}</${H2}>
          <${P} small=${true}>${X('Example 4: ' + tex`f(x)=\frac{x+2}{(x-1)^2}` + '. Asymptotes ' + tex`y=0` + ' and ' + tex`x=1` + '.', 'مثال 4: ' + tex`f(x)=\frac{x+2}{(x-1)^2}` + '. خطوط التقارب ' + tex`y=0` + ' و ' + tex`x=1` + '.')}</${P}>
          <${TB} cols="auto repeat(5, 1fr)" rows=${[['x', '−3', '−1', '0', '2', '7'].map((s, i) => i ? L(s) : s), ['y', '−0.0625', '0.25', '2', '4', '0.25'].map((s, i) => i ? L(s) : s)]} />
          <${P} small=${true}>${X('0.25 repeats, so erase the left part and keep ' + tex`x\gt1` + '. Then switch the points and the asymptotes: ' + tex`y=1` + ' and ' + tex`x=0` + '.', 'القيمة 0.25 اتكررت، فامسح الشمال وسيب ' + tex`x\gt1` + '. وبعدها بدّل النقط وخطوط التقارب: ' + tex`y=1` + ' و ' + tex`x=0` + '.')}</${P}>
          <${Plot} label="The right part of f and its inverse, mirrored in y = x" x=${[-1, 11]} y=${[-.8, 7.4]} h=${190} xt=${[4, 7]} yt=${[2, 4, 7]} gl=${[['d'], ['x', 1], ['y', 1]]} cv=${[{ f: x => (x + 2) / (x - 1) ** 2, a: 1.2, b: 11 }, { f: x => (x + 2) / (x - 1) ** 2, a: 1.2, b: 11, inv: true, c: 'l' }]} pt=${[[2, 4], [7, .25], [4, 2, 'q'], [.25, 7, 'q']]} />`),
        page(html`
          <${H1}>${t('Exponential and logarithm', 'الأسية واللوغاريتم')}</${H1}>
          <${Def}>${X(tex`y=b^x` + ' and ' + tex`y=\log_bx` + ' are <b>inverses</b>. So are ' + tex`e^x` + ' and ' + tex`\ln x` + '.', 'الدالتين ' + tex`y=b^x` + ' و ' + tex`y=\log_bx` + ' <b>عكس بعض</b>. وكمان ' + tex`e^x` + ' و ' + tex`\ln x` + '.')}</${Def}>
          <${P} small=${true}>${X('The book shows it in 3 ways.', 'الكتاب مثبتها بتلات طرق.')}</${P}>
          ${ex(t('1. Switch and use the log "loop"', 'الطريقة 1: بدّل وحوّل من أس للوغاريتم'), [texd`x=b^y\ \Rightarrow\ y=\log_bx`])}
          ${ex(t('2. Take logs, change of base', 'الطريقة 2: خد log وغيّر الأساس'), [texd`\log x=y\log b`, texd`y=\frac{\log x}{\log b}=\log_bx`])}
          ${ex(t('3. Composition', 'الطريقة 3: الـ composition'), [texd`b^{\log_bx}=x`, texd`\log_bb^x=x`])}`, t('Exponential and log', 'الأسية واللوغاريتم')),

        page(html`<${Fig} name="ca-explog" head=${t('In the mirror again', 'في المراية تاني')} />`),

        page(html`
          ${ex(t('Example 1: ' + tex`y=3^{x-3}+2`, 'مثال 1: ' + tex`y=3^{x-3}+2`), [t('Shift right 3, up 2. Undo the +2 first:', 'متزحلقة 3 يمين و 2 فوق. شيل الـ 2 الأول:'), texd`x-2=3^{y-3}`, texd`\log_3(x-2)=y-3`, texd`y=\log_3(x-2)+3`, t('The asymptote ' + tex`y=2` + ' becomes ' + tex`x=2` + '.', 'خط التقارب ' + tex`y=2` + ' بيبقى ' + tex`x=2` + '.')], true)}
          ${ex(t('Example 2: ' + tex`y=2\ln(3x+6)`, 'مثال 2: ' + tex`y=2\ln(3x+6)`), [texd`\tfrac x2=\ln(3y+6)`, texd`e^{x/2}=3y+6`, texd`y=\tfrac13e^{x/2}-2`, t('The asymptote ' + tex`x=-2` + ' becomes ' + tex`y=-2` + '.', 'خط التقارب ' + tex`x=-2` + ' بيبقى ' + tex`y=-2` + '.')], true)}`),

        page(html`
          ${ex(t('Example 3: ' + tex`y=2(3)^{1-x}`, 'مثال 3: ' + tex`y=2(3)^{1-x}`), [texd`\tfrac x2=3^{1-y}`, texd`\log_3\tfrac x2=1-y`, texd`y=1-\log_3\tfrac x2`], true)}
          <${P} small=${true}>${X('‡ The label on the book\'s figure says ' + tex`\log_3\frac x3` + '. The steps with ' + tex`\frac x2` + ' are right.', '‡ مكتوب على رسمة الكتاب ' + tex`\log_3\frac x3` + '. والصح اللي في الحل: ' + tex`\frac x2` + '.')}</${P}>
          <${TB} head=${true} cols="1fr 1.1fr 1fr" rows=${[['f', t('inverse', 'العكسية'), t('range of f', 'الـ range بتاع f')], [tex`2^x`, tex`\log_2x`, L('(0, ∞)')], [tex`e^x`, tex`\ln x`, L('(0, ∞)')], [tex`3^{x-3}+2`, tex`\log_3(x-2)+3`, L('(2, ∞)')], [tex`2(3)^{1-x}`, tex`1-\log_3\tfrac x2`, L('(0, ∞)')]]} />
          <${P} small=${true}>${X('All four have domain ℝ. The odd one out: ' + tex`2\ln(3x+6)` + ' has domain (−2, ∞) and range ℝ. For the inverses, swap.', 'الأربعة الـ domain بتاعهم كل الأعداد. أما ' + tex`2\ln(3x+6)` + ' فالـ domain بتاعها ' + L('(−2, ∞)') + ' والـ range كل الأعداد. وللعكسيات بدّل.')}</${P}>`),

        page(html`${book(mq('q-log', /^Theinverseofy=3x−3\+2is/))}`),

        page(html`
          <${H1}>${t('A mirror inside the function', 'مراية جوه الدالة')}</${H1}>
          <${Def}>${X('<b>Even:</b> the same value for x and −x.' + texd`f(-x)=f(x)`, '<b>الزوجية (even):</b> نفس الناتج عند x وسالب x.' + texd`f(-x)=f(x)`)}</${Def}>
          <${Def}>${X('<b>Odd:</b> replacing x by −x gives the negative of the function.' + texd`f(-x)=-f(x)`, '<b>الفردية (odd):</b> لما تحط سالب x، الناتج كله إشارته بتتقلب.' + texd`f(-x)=-f(x)`)}</${Def}>
          <${TB} head=${true} cols="1fr 1.6fr" rows=${[[t('even', 'زوجية'), t('odd', 'فردية')], [tex`x^2,\ |x|,\ \cos x`, tex`x^3,\ \tfrac1x,\ \sin x,\ \tan x`]].map((r, i) => i ? r.map(c => '<span>' + c + '</span>') : r)} />
          <${P} small=${true}>${X('Because ' + tex`(-x)^2=x^2` + ' and ' + tex`(-x)^3=-x^3` + '.', 'والسبب إن ' + tex`(-x)^2=x^2` + ' و ' + tex`(-x)^3=-x^3` + '.')}</${P}>`, t('Even and odd', 'الزوجية والفردية')),

        page(html`
          <${H2}>${t('In a table, and in points', 'في الجدول وبالنقط')}</${H2}>
          <${TB} cols="1.3fr repeat(7, 1fr)" rows=${[['x', '−3', '−2', '−1', '0', '1', '2', '3'], [tex`x^2`, '9', '4', '1', '0', '1', '4', '9'], [tex`x^3`, '−27', '−8', '−1', '0', '1', '8', '27']].map(r => r.map((c, i) => i ? '<bdi dir="ltr" style="font-size:12.5px;margin:0 -5px">' + c + '</bdi>' : c))} />
          <${P} small=${true}>${X('<b>Even:</b> the two halves are identical. <b>Odd:</b> the left half is the negative of the right half, for example ' + tex`f(-1)=-f(1)` + '. (The book prints "f(1) = −f(1)", a misprint ‡.)', '<b>الزوجية:</b> النصين زي بعض. <b>الفردية:</b> النص الشمال سالب اليمين، يعني ' + tex`f(-1)=-f(1)` + '. (الكتاب كاتبها ' + L('f(1) = −f(1)') + ' ودي غلطة ‡.)')}</${P}>
          <${TB} head=${true} cols="1fr 1fr 1.2fr" rows=${[[t('on the graph', 'على الرسمة'), t('then also', 'يبقى كمان'), t('symmetric about', 'متماثلة حوالين')], [t('even: ', 'زوجية: ') + L('(x, y)'), L('(−x, y)'), t('the y-axis', 'محور y')], [t('odd: ', 'فردية: ') + L('(x, y)'), L('(−x, −y)'), t('the origin', 'نقطة الأصل')]]} />`),

        page(html`
          <${H2}>${t('Draw half, get the other half free', 'ارسم نص، وخد التاني ببلاش')}</${H2}>
          <div className="hf-calc2-g3" style=${{ gridTemplateColumns: '1fr 1fr' }}><div><${Plot} label="The graph of the absolute value of x, a V shape" x=${[-4.6, 4.6]} y=${[-.6, 4.8]} w=${150} h=${120} cv=${[{ f: Math.abs, a: 0, b: 4.6 }, { f: Math.abs, a: -4.6, b: 0, c: 'l' }]} pt=${[[1, 1], [2, 2], [3, 3], [4, 4]]} />${T(tex`|x|`)}</div><div><${Plot} label="The two branches of 1 over x" x=${[-4.6, 4.6]} y=${[-4.6, 4.6]} w=${150} h=${120} cv=${[{ f: x => 1 / x, a: .2, b: 4.6 }, { f: x => 1 / x, a: -4.6, b: -.2, c: 'l' }]} pt=${[[.25, 4], [.5, 2], [1, 1], [2, .5], [4, .25]]} />${T(tex`\tfrac1x`)}</div></div>
          <${P} small=${true}>${X('<b>Even:</b> plot the right half, reflect it over the y-axis. |x|: (0, 0), (1, 1), (2, 2), (3, 3), (4, 4) give the right arm of a V.', '<b>الزوجية:</b> ارسم النص اليمين واعكسه على محور y. مثلًا |x| نقطها ' + L('(0, 0) (1, 1) (2, 2) (3, 3) (4, 4)') + ' بتدّي دراع الـ V اليمين.')}</${P}>
          <${P} small=${true}>${X('<b>Odd:</b> change <b>both</b> signs. ' + tex`\frac1x` + ': (¼, 4), (½, 2), (1, 1), (2, ½), (4, ¼) give the top right branch, and the signs give the bottom left one.', '<b>الفردية:</b> اقلب <b>الإشارتين</b>. النقط ' + L('(¼, 4) (½, 2) (1, 1) (2, ½) (4, ¼)') + ' بتدّي الفرع اللي فوق يمين، والتاني تحت شمال.')}</${P}>
          <${P} small=${true}>${X('‡ For |x| the book prints 0, 1, 4, 9, 16: those are the values of ' + tex`x^2` + '. The right ones are 0, 1, 2, 3, 4.', '‡ الكتاب كاتب لـ |x| القيم 0 و 1 و 4 و 9 و 16، ودي قيم ' + tex`x^2` + '. والصح 0 و 1 و 2 و 3 و 4.')}</${P}>`),

        page(html`<${Fig} name="ca-evenodd" head=${t('Same, opposite, or neither?', 'زي بعض، ولا عكس بعض، ولا ولا حاجة؟')} />`),

        page(html`
          <${Fireside} sub=${t('Tonight: Even and Odd. (Our own dialogue.)', 'الليلة: الزوجية والفردية. (حوار من عندنا.)')} />
          <${Chat} names=${[t('Even', 'الزوجية'), t('Odd', 'الفردية')]} lines=${A ? [
            [0, 'أنا بنسى الإشارة. سالب ولا موجب، نفس الناتج.'], [1, 'وأنا عمري ما بنساها. اقلب x وأنا أقلب الناتج.'],
            [0, 'محور y مرايتي.'], [1, 'وأنا لف الورقة نص لفة، هتلاقيني زي ما أنا.'],
            [0, 'الكتاب بيقول طبّق الورقة بالورب عشانك.'], [1, 'ده مش بينفع دايمًا، جرّبه مع ' + tex`\sin x` + '. اللفة 180 درجة مضمونة ‡.'],
            [0, 'وأغلب الدوال؟'], [1, 'لا أنا ولا إنت. الأسماء مجرد أسماء.']
          ] : [
            [0, 'I forget signs. Minus or plus, same value.'], [1, 'I never forget. Flip x and I flip the value.'],
            [0, 'The y-axis is my mirror.'], [1, 'Turn the page half a turn: I look the same.'],
            [0, 'The book says to fold the page diagonally for you.'], [1, 'That fails for ' + tex`\sin x` + '. The 180 degree turn always works ‡.'],
            [0, 'And most functions?'], [1, 'Neither you nor me. The names are just names.']
          ]} />`),

        page(html`
          <${H1}>${t('The test: put −x everywhere', 'الاختبار: حط سالب x في كل حتة')}</${H1}>
          <${OL} items=${A ? ['شيل كل x وحط ' + tex`(-x)` + ' <b>بالأقواس</b>.', '<b>بسّط</b>.', '<b>قارن</b>: زي الأصل يبقى even، وكل الإشارات اتقلبت يبقى odd، وغير كده neither.'] : ['Replace every x by ' + tex`(-x)` + ', <b>with brackets</b>.', '<b>Simplify</b>.', '<b>Compare</b>: the same as f(x) is even, every sign changed is odd, anything else is neither.']} />
          ${ex(t('Book: ' + tex`f(x)=x^2-1`, 'الكتاب: ' + tex`f(x)=x^2-1`), [texd`f(-x)=(-x)^2-1=x^2-1`, t('The same expression: <b>even</b>.', 'نفس الدالة: <b>even</b>.')], true)}
          ${ex(t('Book: ' + tex`h(x)=-3x^5`, 'الكتاب: ' + tex`h(x)=-3x^5`), [texd`h(-x)=-3(-x)^5=3x^5`, texd`=-(-3x^5)=-h(x)`, t('Every sign changed: <b>odd</b>.', 'كل الإشارات اتقلبت: <b>odd</b>.')], true)}`),

        page(html`
          <${H2}>${t('Most functions are neither', 'أغلب الدوال ولا واحدة')}</${H2}>
          ${ex(t('Book: ' + tex`g(x)=|x-1|`, 'الكتاب: ' + tex`g(x)=|x-1|`), [texd`g(-x)=|-x-1|=|x+1|`, t('Not g(x), not −g(x): <b>neither</b>. With numbers: ' + tex`g(1)=0` + ' but ' + tex`g(-1)=2` + '.', 'لا الأصل ولا سالبه: <b>neither</b>. وبالأرقام: ' + tex`g(1)=0` + ' بس ' + tex`g(-1)=2` + '.')], true)}
          ${ex(t('Book: ' + tex`f(x)=(x+1)^2`, 'الكتاب: ' + tex`f(x)=(x+1)^2`), [texd`f(x)=x^2+2x+1`, texd`f(-x)=(1-x)^2=x^2-2x+1`, texd`-f(x)=-x^2-2x-1`, t(tex`f(-x)` + ' equals neither of them: <b>neither</b>.', 'الناتج مش زي ولا واحدة فيهم: <b>neither</b>.')], true)}
          <${P} small=${true}>${X(tex`x^3-x` + ' is odd, but add 1 and ' + tex`x^3-x+1` + ' is neither.', 'الدالة ' + tex`x^3-x` + ' فردية، بس زوّد 1 تبقى ' + tex`x^3-x+1` + ' ودي neither.')}</${P}>`),

        page(html`
          <${Def}>${X('<b>Shortcut for polynomials ‡:</b> only even powers (a constant is power 0): even. Only odd powers: odd. A mixture: neither.', '<b>اختصار لكثيرات الحدود ‡:</b> كل الأسس زوجية (والرقم لوحده أسه صفر) تبقى even. كلها فردية تبقى odd. مخلوطة تبقى neither.')}</${Def}>
          <${Box} kind="pencil">${S('Even (E), odd (O) or neither (N)? (Our own drill.)', 'صنّف: E زوجية، O فردية، N ولا واحدة. (تدريب من عندنا.)')}
          <${Sort} id="s-eo" bins=${[['E', 'even'], ['O', 'odd'], ['N', 'neither']]} items=${[[tex`x^4-3x^2+7`, 0], [tex`x^5+2x`, 1], [tex`x^3+1`, 2], [tex`|x|+2`, 0], [tex`\tfrac5x`, 1], [tex`x^2+x`, 2]]} /></${Box}>`),

        page(html`
          <${H2}>${t('From a table, from a graph', 'من جدول ومن رسمة')}</${H2}>
          <${TB} cols="1fr auto" rows=${[['x: −4, −2, 0, 2, 4<br/>y: 17, 5, 1, 5, 17', 'even'], ['x: −3, −1, 0, 1, 3<br/>y: 18, 4, 1, 4, 18', 'even'], ['x: −4, −2, −½, 0, ½, 2, 4<br/>y: −64, −8, −⅛, 0, ⅛, 8, 64', 'odd']].map(r => ['<bdi dir="ltr" style="font-weight:500;font-size:13px">' + r[0] + '</bdi>', '<b>' + r[1] + '</b>'])} />
          <div className="hf-calc2-g3"><div><${Plot} label="A parabola opening down with its top on the y-axis" x=${[-3, 3]} y=${[-3, 3]} w=${100} h=${92} cv=${[{ f: x => 2 - x * x, a: -3, b: 3 }]} />even</div><div><${Plot} label="A wave through the origin" x=${[-6.6, 6.6]} y=${[-2, 2]} w=${100} h=${92} cv=${[{ f: Math.sin, a: -6.4, b: 6.4 }]} />odd</div><div><${Plot} label="A U shape whose bottom is to the right of the y-axis" x=${[-2, 4]} y=${[-1, 5]} w=${100} h=${92} cv=${[{ f: x => (x - 1.5) ** 2 + .5, a: -2, b: 4 }]} />neither</div></div>
          <${P} small=${true}>${X('Example 4: top on the y-axis, even. A sine-like wave through the origin, odd. A U with its bottom to the right of the y-axis has no symmetry of either kind.', 'مثال 4: الراس على محور y يبقى even. موجة زي الـ sine معدية بالأصل يبقى odd. وحرف U قاعه يمين محور y مافيهوش تماثل منهم.')}</${P}>`),

        page(html`
          <${H2}>${t('Fill in the missing half', 'كمّل النص الناقص')}</${H2}>
          ${ex(t('Example 5: f odd. Change the signs.', 'مثال 5: الدالة odd. اقلب الإشارات.'), [L(tex`f(-1)=-2` + ' ⇒ ' + tex`f(1)=2`), L(tex`f(-\tfrac12)=-4` + ' ⇒ ' + tex`f(\tfrac12)=4`), L(tex`f(-\tfrac14)=-8` + ' ⇒ ' + tex`f(\tfrac14)=8`)], true)}
          ${ex(t('f even, f(0) = −6. Copy the values.', 'الدالة even و ' + tex`f(0)=-6` + '. انقل القيم.'), [L(tex`f(1)=-5` + ' ⇒ ' + tex`f(-1)=-5`), L(tex`f(3)=-3` + ' ⇒ ' + tex`f(-3)=-3`), t('‡ The book writes "3 and 1" here, which is wrong.', '‡ الكتاب كاتب هنا 3 و 1، وده غلط.')], true)}
          <${P} small=${true}>${X('<b>Example 6:</b> f even, points (−3, 0), (−2, −2), (−1, −4), (0, −6). Join and reflect: (1, −4), (2, −2), (3, 0). A V with its lowest point at (0, −6).', '<b>مثال 6:</b> f زوجية ونقطها ' + L('(−3, 0) (−2, −2) (−1, −4) (0, −6)') + '. وصّل واعكس: ' + L('(1, −4) (2, −2) (3, 0)') + '. حرف V وأوطى نقطة ' + L('(0, −6)') + '.')}</${P}>
          <${Plot} label="The V-shaped graph of example 6" x=${[-5, 5]} y=${[-6.8, 1.6]} h=${120} xt=${[-3, 3]} yt=${[-6]} cv=${[{ f: x => -2 * x - 6, a: -3, b: 0 }, { f: x => 2 * x - 6, a: 0, b: 3, c: 'l' }]} pt=${[[-3, 0], [-2, -2], [-1, -4], [1, -4, 'q'], [2, -2, 'q'], [3, 0, 'q'], [0, -6]]} />`),

        page(html`
          <${H1}>${t('Combine them like signs', 'اضربهم زي الإشارات')}</${H1}>
          <${TB} head=${true} cols="1.2fr 1fr 1fr 1.1fr" rows=${[['', 'E, E', 'O, O', 'E, O'], ['+ −', 'even', 'odd', t('neither, in general ‡', 'غالبًا neither ‡')], ['× ÷', 'even', '<b>even</b> ‡', 'odd ‡'], [t('f(g(x))', L('f(g(x))')), 'even', 'odd', 'even ‡']]} />
          <${P} small=${true}>${X('Product: treat even as + and odd as −. ' + tex`x\cdot x^3=x^4` + ' is even, ' + tex`x^2\cdot x=x^3` + ' is odd. Sum: ' + tex`\sin x+\tan x` + ' is odd. Composition: ' + tex`(\cos x)^2` + ' is even.', 'في الضرب اعتبر الزوجية موجب والفردية سالب: ' + tex`x\cdot x^3=x^4` + ' زوجية، و ' + tex`x^2\cdot x=x^3` + ' فردية. وفي الجمع ' + tex`\sin x+\tan x` + ' فردية. وفي التركيب ' + tex`(\cos x)^2` + ' زوجية.')}</${P}>
          ${ex(t('Why odd × odd is even ‡', 'ليه فردية × فردية تطلع زوجية ‡'), [texd`f(-x)\,g(-x)=(-f(x))(-g(x))`, texd`=f(x)\,g(x)`], true)}
          <${Box} kind="watch">${S('‡ The book says "the same goes for odd functions" about products too. Wrong: only sums and differences stay odd. It also calls ' + tex`(\cos x)^2` + ' odd, a misprint.', '‡ الكتاب بيقول "نفس الكلام للفردية" في الضرب كمان. غلط: الجمع والطرح بس اللي بيفضلوا فرديين. وكاتب إن ' + tex`(\cos x)^2` + ' فردية، ودي غلطة مطبعية.')}</${Box}>`),

        page(html`${book(rq('r-eo', [2, 3], /^Thefunctiong\(x\)=\|x−1\|is/, /^Thefunctionh\(x\)=−3x5is/))}`),
        page(html`${own('o-eo', [2, 2], /productoftwooddfunctions/, /Whichofthesefunctionsisodd/)}`),
        page(html`
          <${H1}>${t('Near it, not at it', 'جنبها، مش عندها')}</${H1}>
          <${Talk} who="dev">${X('What is ' + tex`\frac{x^2-4}{x-2}` + ' at 2? I get 0/0.', 'الكسر ' + tex`\frac{x^2-4}{x-2}` + ' عند 2 بكام؟ طلع لي ' + L('0/0') + '.')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('At 2: nothing, it is undefined. But what happens <b>near</b> 2?', 'عند 2 مفيش حاجة، مش معرّفة. بس إيه اللي بيحصل <b>جنب</b> 2؟')}</${Talk}>
          <${Def}>${X('We say ' + texd`\lim_{x\to a}f(x)=L` + 'if we can make f(x) as close as we like to L by taking x <b>sufficiently close to a, on either side, but not equal to a</b>.', 'بنقول ' + texd`\lim_{x\to a}f(x)=L` + 'لو نقدر نقرّب f(x) من L زي ما إحنا عايزين لما نقرّب x من a <b>من الناحيتين، من غير ما تساوي a</b>.')}</${Def}>
          <${P} small=${true}>${X('A limit describes the behaviour of a function <b>near</b> a point, not at that point.', 'الـ limit بيوصف سلوك الدالة <b>جنب</b> النقطة، مش عندها.')}</${P}>`, t('Limits', 'النهايات')),

        page(html`
          <${H2}>${t('Two functions, one number apart', 'دالتين شبه بعض جدًا')}</${H2}>
          <${TB} head=${true} cols="auto 1fr 1.2fr" rows=${[['x', tex`\frac{x^2-4}{x-2}`, tex`\frac{x^2-5}{x-2}`], ['1.9', '3.9', '13.9'], ['1.99', '3.99', '103.99'], ['1.999', '3.999', '1003.999'], ['1.9999', '3.9999', '10,003.9999'], ['2.1', '4.1', '−5.9'], ['2.01', '4.01', '−95.99'], ['2.001', '4.001', '−995.999'], ['2.0001', '4.0001', '−9995.9999']].map((r, i) => i ? r.map(L) : r)} />
          <${Box} kind="brain">${S('Both are undefined at 2. Which one is heading to a number?', 'الاتنين مش معرّفين عند 2. مين فيهم رايح لرقم؟')}</${Box}>`),

        page(html`<${Fig} name="ca-closer" head=${t('Come closer', 'قرّب كمان')} />`),

        page(html`
          <${H2}>${t('From the left, from the right', 'من الشمال ومن اليمين')}</${H2}>
          <${TB} cols="auto 1fr" rows=${[[tex`x\to2^-`, t('from the <b>left</b>: ' + tex`x\lt2`, 'من <b>الشمال</b>: ' + tex`x\lt2`)], [tex`x\to2^+`, t('from the <b>right</b>: ' + tex`x\gt2`, 'من <b>اليمين</b>: ' + tex`x\gt2`)]]} />
          <${P} small=${true}>${X('These are the <b>one-sided limits</b>.', 'دول اسمهم <b>one-sided limits</b>.')}</${P}>
          <${Def}>${X('A limit exists <b>if and only if</b> both one-sided limits exist <b>and are equal</b>.', 'الـ limit موجود <b>لو وبس لو</b> النهايتين موجودين <b>ومتساويين</b>.')}</${Def}>
          ${ex(t(tex`f=\frac{x^2-4}{x-2}` + ': both sides approach 4', 'الأولى ' + tex`\frac{x^2-4}{x-2}` + ': الناحيتين رايحين لـ 4'), [texd`\lim_{x\to2^-}f(x)=\lim_{x\to2^+}f(x)=4`, t('The graph is the line ' + tex`y=x+2` + ' with an open circle at (2, 4).', 'الرسمة هي الخط ' + tex`y=x+2` + ' وفيه دايرة مفتوحة عند ' + L('(2, 4)') + '.')], true)}
          ${ex(t(tex`g=\frac{x^2-5}{x-2}` + ': no limit', 'التانية ' + tex`\frac{x^2-5}{x-2}` + ': مفيش limit'), [t('Left: grows without bound. Right: falls without bound. Neither one-sided limit exists. The graph has a dashed vertical line at ' + tex`x=2` + '.', 'الشمال بيكبر من غير حد واليمين بيصغر من غير حد. ولا نهاية فيهم موجودة. والرسمة فيها خط رأسي متقطع عند ' + tex`x=2` + '.')])}`),

        page(html`${book(mq('q-g', /^Considerg\(x\)/))}`),

        page(html`<${Fig} name="ca-onesided" head=${t('Example 1: limits from a graph', 'مثال 1: النهايات من الرسمة')} />`),

        page(html`
          <${H2}>${t('What your finger told you', 'صباعك قالك إيه؟')}</${H2}>
          <${P} small=${true}>${X('Left piece: down through the solid point (−1, 1) to (0, 0), up to an <b>open</b> circle at (1, 2). Right piece: from a <b>solid</b> circle at (1, −1), going up.', 'الجزء الشمال: نازل من عند ' + L('(−1, 1)') + ' لحد ' + L('(0, 0)') + ' وطالع لدايرة <b>مفتوحة</b> عند ' + L('(1, 2)') + '. واليمين: من دايرة <b>مقفولة</b> عند ' + L('(1, −1)') + ' وطالع.')}</${P}>
          ${ex(t('At 1', 'عند 1'), [texd`\lim_{x\to1^-}f(x)=2`, texd`\lim_{x\to1^+}f(x)=-1`, t('Different: ' + tex`\lim_{x\to1}f(x)` + ' does not exist.', 'مختلفين: ' + tex`\lim_{x\to1}f(x)` + ' مش موجود.')], true)}
          ${ex(t('At −1', 'عند ' + L('−1')), [t('Both sides approach 1:', 'الناحيتين رايحين لـ 1:'), texd`\lim_{x\to-1}f(x)=1`])}
          <${Box} kind="watch">${S('Open or solid circles <b>do not change a limit</b>. They only tell you the value: ' + tex`f(1)=-1` + ', the solid one.', 'الدايرة مفتوحة أو مقفولة <b>مش بتغيّر الـ limit</b>. بتقولك قيمة الدالة بس: ' + tex`f(1)=-1` + '، المقفولة.')}</${Box}>`),

        page(html`
          <${H1}>${t('A fraction: substitute first', 'كسر؟ عوّض الأول')}</${H1}>
          <${P} small=${true}>${X('Put ' + tex`x=a` + ' in the top and in the bottom. Three things can happen ‡:', 'حط ' + tex`x=a` + ' فوق وتحت. فيه 3 احتمالات ‡:')}</${P}>
          <${TB} head=${true} cols="auto 1fr" rows=${[[t('You get', 'طلع لك'), t('Then', 'يبقى')], [t('bottom not 0', 'المقام مش صفر'), t('that number is the answer', 'الرقم ده هو الإجابة')], [tex`\frac00`, t('factor, cancel the common factor, substitute again', 'حلّل، واختصر المشترك، وعوّض تاني')], [t('bottom 0, top not 0', 'المقام صفر والبسط لأ'), t('the limit does not exist: the values grow without bound, positive or negative', 'الـ limit مش موجود: القيم بتكبر من غير حد، بالموجب أو بالسالب')]]} />
          <${Dumb} qa=${A ? [['ليه ينفع نشطب ' + tex`(x-2)` + '؟ مش ده صفر؟', 'لأ. في الـ limit الـ x قريبة من 2 بس ' + tex`x\ne2` + '، يبقى ' + tex`x-2\ne0` + '. إحنا مش بنقسم على صفر.']] : [['Why may we cancel ' + tex`(x-2)` + '? Is it not zero?', 'No. In the limit x is close to 2 but ' + tex`x\ne2` + ', so ' + tex`x-2\ne0` + '. We are not dividing by zero.']]} />`, t('Calculating limits', 'حساب النهايات')),

        page(html`<${Fig} name="ca-cancel" head=${t('0/0 means: keep working', 'صفر على صفر معناها: كمّل')} />`),

        page(html`
          ${ex(t('Factor and cancel', 'حلّل واختصر'), [texd`\lim_{x\to2}\frac{x^2-4}{x-2}`, texd`=\lim_{x\to2}\frac{(x-2)(x+2)}{x-2}`, texd`=\lim_{x\to2}(x+2)=4`], true)}
          ${ex(t('Example 2', 'مثال 2'), [texd`\lim_{x\to-3}\frac{3x+9}{x^2-9}`, texd`=\lim_{x\to-3}\frac{3(x+3)}{(x+3)(x-3)}`, texd`=\lim_{x\to-3}\frac{3}{x-3}=\frac{3}{-6}=-\tfrac12`, t('Both one-sided limits are ' + tex`-\frac12` + '. Open circle at ' + tex`(-3,-\frac12)` + '.', 'النهايتين الاتنين ' + tex`-\frac12` + '. وفيه دايرة مفتوحة عند ' + tex`(-3,-\frac12)` + '.')], true)}`),

        page(html`${book(mq('q-lim', /^Evaluatelimx→−33x\+9/))}`),

        page(html`
          <${H2}>${t('Same fraction, other point', 'نفس الكسر، نقطة تانية')}</${H2}>
          ${ex(t(tex`\frac{3x+9}{x^2-9}` + ' at ' + tex`x=3` + ' ‡', 'الكسر ' + tex`\frac{3x+9}{x^2-9}` + ' عند ' + tex`x=3` + ' ‡'), [t('Top 18, bottom 0: ' + tex`(x-3)` + ' stays in the bottom. Right side grows without bound, left side falls. <b>The limit does not exist.</b>', 'البسط 18 والمقام صفر: القوس ' + tex`(x-3)` + ' فضل تحت. اليمين بيكبر من غير حد والشمال بيصغر. <b>الـ limit مش موجود.</b>')], true)}
          <${P} small=${true}>${X('(The book mentions an "Example 2.3" where neither one-sided limit exists, but the example itself is missing.)', '(الكتاب بيشاور على ' + L('"Example 2.3"') + ' النهايتين فيه مش موجودين، بس المثال نفسه ناقص.)')}</${P}>
          ${ex(t('The form you need in Lecture 3 ‡', 'الشكل اللي هتحتاجه في محاضرة 3 ‡'), [texd`\lim_{h\to0}\frac{(3+h)^2-9}{h}`, texd`=\lim_{h\to0}\frac{6h+h^2}{h}`, texd`=\lim_{h\to0}(6+h)=6`], true)}
          <${Hand}>${t('This one IS the derivative. See you in Chapter 3.', 'ده هو المشتقة نفسها. نتقابل في الفصل 3.')}</${Hand}>`),

        page(html`
          <${H2}>${t('No algebra? Use a table', 'مفيش جبر؟ اعمل جدول')}</${H2}>
          <${P} small=${true}>${X('Example 4: nothing simplifies ' + tex`\frac{\sin x}{x}` + ', so compute values near 0. The calculator must be in <b>radians</b> ‡.', 'مثال 4: مفيش جبر يبسّط ' + tex`\frac{\sin x}{x}` + '، فاحسب قيم جنب الصفر. والآلة لازم على <b>radian</b> ‡.')}</${P}>
          <${TB} head=${true} cols="1fr 1.4fr" rows=${[['x', tex`\frac{\sin x}{x}`], ['±0.1', '0.998334'], ['±0.01', '0.999983'], ['±0.001', '0.99999983'], ['±0.0001', '0.9999999983'], ['±0.00001', '0.999999999983']].map((r, i) => i ? r.map(L) : r)} />
          <${Def}>${X(texd`\lim_{x\to0}\frac{\sin x}{x}=1`, texd`\lim_{x\to0}\frac{\sin x}{x}=1`)}</${Def}>
          <${P} small=${true}>${X('The curve has its top at an open circle (0, 1). Same value at x and −x, because odd over odd is <b>even</b>.', 'المنحنى أعلى نقطة فيه دايرة مفتوحة عند ' + L('(0, 1)') + '. والقيمة عند x زي سالب x، لأن فردية على فردية تطلع <b>زوجية</b>.')}</${P}>`),

        page(html`
          <${H2}>${t('Two formulas, two sides', 'قانونين، ناحيتين')}</${H2}>
          <${P} small=${true}>${X('<b>Piecewise:</b> the left formula for the left limit, the right formula for the right limit, then compare.', '<b>الـ piecewise:</b> قانون الشمال للنهاية الشمال، وقانون اليمين لليمين، وبعدها قارن.')}</${P}>
          ${ex(t(tex`x+3` + ' when ' + tex`x\lt1` + ', ' + tex`5x` + ' when ' + tex`x\ge1` + ' ‡', 'القانون ' + tex`x+3` + ' لما ' + tex`x\lt1` + '، و ' + tex`5x` + ' لما ' + tex`x\ge1` + ' ‡'), [t('Left: ' + tex`1+3=4` + '. Right: ' + tex`5(1)=5` + '.', 'الشمال: ' + tex`1+3=4` + '. واليمين: ' + tex`5(1)=5` + '.'), t('4 is not 5, so ' + tex`\lim_{x\to1}f(x)` + ' does not exist.', 'الـ 4 مش 5، يبقى ' + tex`\lim_{x\to1}f(x)` + ' مش موجود.')], true)}
          ${own('o-pw', [1, 2], /^f\(x\)=x2\+1forx/)}`),

        page(html`${own('o-lim', [4, 2], /^Evaluatelimx→3x2−x−6/, /^Iff\(a\)isundefined/)}`),

        page(html`
          <${H1}>${t('L\'Hospital\'s rule ‡', 'قاعدة L\'Hospital ‡')}</${H1}>
          <${P} small=${true}>${X('No lecture, sheet or book page teaches it, but Final 2017/2018 asked for it. It needs derivatives (Lectures 3 to 6): <b>come back after them</b>.', 'مش مشروحة في أي محاضرة ولا شيت ولا في الكتاب، بس جت في فاينل ' + L('2017/2018') + '. ومحتاجة المشتقات (من محاضرة 3 لـ 6): <b>ارجع لها بعدهم</b>.')}</${P}>
          <${Def}>${X('Only for ' + tex`\frac00` + ' or ' + tex`\frac{\infty}{\infty}` + ':' + texd`\lim_{x\to a}\frac{f(x)}{g(x)}=\lim_{x\to a}\frac{f'(x)}{g'(x)}` + 'when the new limit exists.', 'بس مع ' + tex`\frac00` + ' أو ' + tex`\frac{\infty}{\infty}` + ':' + texd`\lim_{x\to a}\frac{f(x)}{g(x)}=\lim_{x\to a}\frac{f'(x)}{g'(x)}` + 'بشرط إن النهاية الجديدة موجودة.')}</${Def}>
          <${OL} items=${A ? ['عوّض واكتب الشكل.', 'لو ' + tex`\infty-\infty` + ' <b>وحّد المقامات</b> الأول.', 'فاضل فوق <b>لوحده</b> وتحت <b>لوحده</b>. دي مش قاعدة القسمة.', 'عوّض تاني. لسه ' + tex`\frac00` + '؟ كرر.'] : ['Substitute and write down the form.', tex`\infty-\infty` + '? Make <b>one fraction</b> first.', 'Differentiate top and bottom <b>separately</b>. This is not the quotient rule.', 'Substitute again. Still ' + tex`\frac00` + '? Repeat.']} />`, 'L\'Hospital ‡'),

        page(html`
          <${H2}>${t('Check it on three limits you know ‡', 'جرّبها على 3 نهايات تعرفهم ‡')}</${H2}>
          ${ex(null, [texd`\lim_{x\to2}\frac{x^2-4}{x-2}=\lim_{x\to2}\frac{2x}{1}=4`, texd`\lim_{x\to-3}\frac{3x+9}{x^2-9}=\lim_{x\to-3}\frac{3}{2x}=-\tfrac12`, texd`\lim_{x\to0}\frac{\sin x}{x}=\lim_{x\to0}\frac{\cos x}{1}=1`], true)}
          <${Box} kind="watch">${S('Never use it on another form. ' + tex`\frac{x^2-5}{x-2}` + ' at 2 is ' + tex`\frac{-1}{0}` + '. The rule would "give" 4, but the limit does not exist.', 'ماتستخدمهاش مع أي شكل تاني. ' + tex`\frac{x^2-5}{x-2}` + ' عند 2 شكلها ' + tex`\frac{-1}{0}` + '. القاعدة هتطلع لك 4 وده غلط، لأن الـ limit مش موجود.')}</${Box}>`),

        page(html`
          <${H2}>${t('Final 2017/2018, solved ‡', 'سؤال فاينل 2017/2018 بالحل ‡')}</${H2}>
          ${ex(t('Use L\'Hospital\'s Rule', 'المطلوب بقاعدة L\'Hospital'), [texd`\lim_{x\to0}\left(\frac1x-\frac{1}{e^x-1}\right)`, t('The form is ' + tex`\infty-\infty` + '. One fraction:', 'الشكل ' + tex`\infty-\infty` + '. وحّد المقامات:'), texd`\frac{e^x-1-x}{x(e^x-1)}`, t(tex`\frac00` + ': differentiate top and bottom (product rule below):', 'بقى ' + tex`\frac00` + ': فاضل فوق وتحت (وتحت بقاعدة الضرب):'), texd`\lim_{x\to0}\frac{e^x-1}{e^x-1+xe^x}`, t('Still ' + tex`\frac00` + ', repeat:', 'لسه ' + tex`\frac00` + '، كرر:'), texd`\lim_{x\to0}\frac{e^x}{2e^x+xe^x}=\frac{1}{2+0}=\tfrac12`], true)}`),

        page(html`${own('o-lh', 4, /^ByL'Hospital'srule/)}
          <${Def}>${X('<b>Continuity ‡.</b> f is continuous at a when (1) ' + tex`f(a)` + ' is defined, (2) ' + tex`\lim_{x\to a}f(x)` + ' exists, (3) the two are equal.', '<b>الاتصال (continuity) ‡:</b> الدالة متصلة عند a لو (1) ' + tex`f(a)` + ' معرّفة، (2) و ' + tex`\lim_{x\to a}f(x)` + ' موجود، (3) والاتنين متساويين.')}</${Def}>
          <${P} small=${true}>${X(tex`\frac{x^2-4}{x-2}` + ' is not continuous at 2: the limit is 4, but f(2) is not defined. The graph has a <b>hole</b>. The book only has the heading, and no paper asks it.', 'الدالة ' + tex`\frac{x^2-4}{x-2}` + ' مش متصلة عند 2: الـ limit بـ 4 بس ' + L('f(2)') + ' مش معرّفة، فالرسمة فيها <b>خرم</b>. الكتاب كاتب العنوان بس، ومفيش امتحان سأل فيه.')}</${P}>`),

        page(html`
          <${Bullets} items=${A ? [
            'العكسية: <b>بدّل x و y</b>. و ' + tex`f^{-1}(b)=a` + ' معناها ' + tex`f(a)=b` + '.', 'الرسمتين مراية حوالين ' + tex`y=x` + '، والـ domain والـ range بيتبدلوا.', 'لازم <b>one-to-one</b>، واختبارها الخط الأفقي.', 'عايز قيمة واحدة؟ حل ' + tex`f(x)=b` + ' وجرّب أرقام صغيرة.', 'أس زوجي: اكتب ±، والـ domain بتاع f هو اللي يختار الإشارة.', 'الأسية ' + tex`b^x` + ' عكسها ' + tex`\log_bx` + '.', 'الزوجية: ' + tex`f(-x)=f(x)` + ' ومحور y. والفردية: ' + tex`f(-x)=-f(x)` + ' ونقطة الأصل.', 'ضرب فردية في فردية يطلع <b>زوجية</b> ‡.', 'الـ limit موجود لو الشمال واليمين <b>متساويين</b>. وقيمة الدالة نفسها مش مهمة.', 'لو ' + tex`\frac00` + ': حلّل واختصر وعوّض. ورقم على صفر: مش موجود ‡.'
          ] : [
            'Inverse: <b>switch x and y</b>. ' + tex`f^{-1}(b)=a` + ' means ' + tex`f(a)=b` + '.', 'The graphs mirror each other in ' + tex`y=x` + '; domain and range swap.', 'It must be <b>one-to-one</b>: horizontal line test.', 'One value? Solve ' + tex`f(x)=b` + ', try small numbers.', 'Even power: write ±, and let the domain of f choose the sign.', tex`b^x` + ' and ' + tex`\log_bx` + ' are inverses.', 'Even: ' + tex`f(-x)=f(x)` + ', the y-axis. Odd: ' + tex`f(-x)=-f(x)` + ', the origin.', 'Odd times odd is <b>even</b> ‡.', 'A limit exists when left and right are <b>equal</b>. The value f(a) does not matter.', tex`\frac00` + ': factor, cancel, substitute. Nonzero over 0: does not exist ‡.'
          ]} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('You can go back, and you can come close', 'بقيت تعرف ترجع لورا وتقرّب')}</${H1}>
            <${P}>${t('Next: one limit that measures the slope of any curve.', 'اللي جاي: limit واحد بيقيس ميل أي منحنى.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [2], t: Date.now() } }}>${t('Take the Lecture 2 quiz', 'حل كويز المحاضرة 2')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 2, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 2, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
