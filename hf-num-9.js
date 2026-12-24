// Head First chapter for Numerical Analysis Lecture 9 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Numerical integration (trapezoidal rule, Simpson's rule, their errors) and first order differential equations (Euler, Runge-Kutta of order two and four).
// Every fact, example and number comes from the lecture's notes; analogies and drills marked "ours" are ours. The tables are computed here by the methods themselves.
(function () {
  const H = window.HF; H.chapters.num = H.chapters.num || {};
  const { html, T } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-num9')) {
    const s = document.createElement('style'); s.id = 'hf-css-num9';
    s.textContent = `
.hfb .hfp math.tml-display{ margin:.28em 0; overflow:hidden; } .hfb .hfp .mw-d{ margin:.2em 0; line-height:1.9; }
.hfb .hf-num9-ex{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 10px 6px; background:var(--paper); }
.hfb .hf-num9-ex.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 26%, transparent); }
.hfb .hf-num9-ex > b.t{ display:block; font:800 13.5px/1.25 var(--body); color:var(--hf-k); margin-bottom:2px; }
.hfb .hf-num9-ex > p{ margin:0; font-size:14px; line-height:1.4; color:var(--ink); } .hf-ar .hf-num9-ex > p, .hf-ar .hf-num9-ex > b.t{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-num9-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-num9-tb > span{ padding:4px 7px; font-size:13.6px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); display:flex; align-items:center; }
.hfb .hf-num9-tb > span.h{ font:800 13.4px/1.25 var(--body); background:var(--hf-line); color:var(--paper); border-top:0; }
.hfb .hf-num9-tb > span.k{ background:var(--hf-grey); font-weight:600; }
.hfb .hf-num9-tb.n{ direction:ltr; } .hfb .hf-num9-tb.n > span{ justify-content:center; text-align:center; padding:4px 3px; font-variant-numeric:tabular-nums; }
.hf-ar .hf-num9-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-num9-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; counter-reset:n9; }
.hfb .hf-num9-ol li{ position:relative; padding-left:26px; font-size:14px; line-height:1.38; color:var(--ink); counter-increment:n9; }
.hfb .hf-num9-ol li::before{ content:counter(n9); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-num9-ol li{ padding-left:0; padding-right:26px; line-height:1.58; font-family:"IBM Plex Sans Arabic", var(--body); } .hf-ar .hf-num9-ol li::before{ left:auto; right:0; top:2px; }
.hfb .hf-num9-rp{ display:grid; gap:6px; direction:ltr; }
.hfb .hf-num9-rp .q{ margin:0; font:600 13.8px/1.4 var(--body); color:var(--ink); } .hfb .hf-num9-rp .q small{ font:600 12.5px/1 var(--body); color:var(--graphite); }
.hfb .hf-num9-rp .os{ display:grid; gap:4px; margin-top:4px; }
.hfb .hf-num9-rp .os button{ font:600 13.5px/1.2 var(--body); min-height:34px; padding:3px 4px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:center; }
.hfb .hf-num9-rp .os button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); } .hfb .hf-num9-rp .os button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 11%, var(--paper)); }
.hfb .hf-num9-rp .w{ margin:0; min-height:50px; border-left:3px solid var(--hf-k); padding-left:9px; font-size:13.5px; line-height:1.36; color:var(--ink); }
.hf-ar .hf-num9-rp .w[dir=rtl]{ border-left:0; padding-left:0; border-right:3px solid var(--hf-k); padding-right:9px; font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-num9-svg{ display:block; width:100%; height:auto; } .hfb .hf-num9-svg text{ fill:var(--ink); font:600 14.5px var(--body); direction:ltr; }
.hfb .hf-num9-svg .c{ fill:none; stroke:var(--hf-k); stroke-width:3; } .hfb .hf-num9-svg .l{ fill:none; stroke:var(--hf-red); stroke-width:2.4; } .hfb .hf-num9-svg .g{ fill:none; stroke:var(--graphite); stroke-width:1.3; } .hfb .hf-num9-svg .f{ fill:var(--hf-k); opacity:.18; stroke:none; } .hfb .hf-num9-svg .d{ stroke-dasharray:5 4; }
`;
    document.head.appendChild(s);
  }

  /* the methods, so that the tables below are computed and not typed */
  const trap = (f, a, b, n) => { const h = (b - a) / n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += 2 * f(a + i * h); return s * h / 2; };
  const simp = (f, a, b, n) => { const h = (b - a) / n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h); return s * h / 3; };
  const euler = (f, x, y, h) => y + h * f(x, y);
  const rk2 = (f, x, y, h) => { const k1 = h * f(x, y), k2 = h * f(x + h, y + k1); return y + (k1 + k2) / 2; };
  const rk4 = (f, x, y, h) => { const k1 = h * f(x, y), k2 = h * f(x + h / 2, y + k1 / 2), k3 = h * f(x + h / 2, y + k2 / 2), k4 = h * f(x + h, y + k3); return y + (k1 + 2 * k2 + 2 * k3 + k4) / 6; };
  const go = (m, f, x, y, h, n) => { for (let i = 0; i < n; i++) y = m(f, x + i * h, y, h); return y; };
  const nm = (v, d = 6) => String(+v.toFixed(d) || 0).replace('-', '−'), fx = (v, d) => v.toFixed(d).replace('-', '−');
  const rocket = t => 2000 * Math.log(140000 / (140000 - 2100 * t)) - 9.8 * t, rocketX = simp(rocket, 8, 30, 2000);
  const ball = (t, y) => -2.2067e-12 * (y ** 4 - 81e8), ballX = go(rk4, ball, 0, 1200, 2, 240);
  const xy = (x, y) => x + y, xyX = x => 2 * Math.exp(x) - x - 1;

  const strip = s => String(s).replace(/<[^>]+>/g, '');
  const noref = s => String(s).replace(/\s*\(L\d[^()]*\)\s*$/, '');
  const Ex = ({ t, k, children }) => html`<div className=${'hf-num9-ex hf-in' + (k ? ' k' : '')}>${t && html`<b className="t">${T(t)}</b>`}${[].concat(children).filter(Boolean).map((x, i) => html`<p key=${i}>${typeof x === 'string' ? T(x) : x}</p>`)}</div>`;
  const TB = ({ cols, rows, head, n }) => html`<div className=${'hf-num9-tb hf-in' + (n ? ' n' : '')} style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
  const OL = ({ items }) => html`<ol className="hf-num9-ol hf-in">${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;

  const shortSrc = s => strip(s).replace(/^Exam /, '').replace(/, Exam /g, ', ').replace(/ Version (\d)/g, ' v$1');
  // two or three short questions on one page: every one is answered on its own, and the reason of the last tap is shown below
  function Rapid({ id, qs, cols }) {
    const ar = useAr(), [p, setP] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null);
    const why = last == null ? null : ar && qs[last][1] ? qs[last][1][p[last]] : qs[last][0].o[p[last]][1];
    return html`<div className="hf-num9-rp hf-in">${qs.map(([q], i) => html`<div key=${i}><p className="q">${T((i + 1) + '. ' + q.q)} <small>${q.src ? shortSrc(q.src) : ''}</small></p>
        <div className="os" style=${{ gridTemplateColumns: `repeat(${cols[i]}, minmax(0,1fr))` }}>${q.o.map((o, j) => html`<button key=${j} className=${p[i] == null ? '' : j === q.a ? 'ok' : j === p[i] ? 'no' : ''} aria-pressed=${String(p[i] === j)} onClick=${() => { if (p[i] == null) setP(Object.assign({}, p, { [i]: j })); setLast(i); }}>${T(o[0])}</button>`)}</div></div>`)}
      <p className="w" dir=${ar ? 'rtl' : 'ltr'}>${why ? T((ar ? 'سؤال ' : 'Question ') + (last + 1) + ': ' + noref(why)) : ar ? 'اختار إجابة، والسبب هيظهر هنا.' : 'Pick an answer and the reason appears here.'}</p></div>`;
  }
  const pth = (f, a, b, X, Y) => Array.from({ length: 61 }, (_, i) => { const x = a + (b - a) * i / 60; return (i ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(f(x)).toFixed(1); }).join('');
  const Svg = ({ h, label, children }) => html`<svg className="hf-num9-svg hf-in" viewBox=${'0 0 320 ' + h} role="img" aria-label=${label} dir="ltr">${children}</svg>`;
  const Pt = ({ x, y, red }) => html`<circle cx=${x} cy=${y} r="4.5" fill=${red ? 'var(--hf-red)' : 'var(--hf-k)'} />`;

  H.chapters.num[9] = {
    title: 'Numerical Integration and Runge-Kutta', kicker: 'Chapter 9', run: 'areas and slopes',
    ar: { title: 'التكامل العددي و Runge-Kutta', kicker: 'الفصل 9', run: 'مساحات وميول' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, Go } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 9), arQ = ((window.AR && window.AR.num && window.AR.num.lectures && window.AR.num.lectures[9]) || {}).quiz || [];
      const norm = s => strip(s).replace(/[\s\u2061]+/g, '');
      // the doctors' questions have a source; the pattern sees the text without spaces and tags; `from` picks one of two questions with the same text
      const get = (re, own, from) => { const i = lec.quiz.findIndex(x => !!x.src === !own && re.test(norm(x.q)) && (!from || from.test(x.src))), q = lec.quiz[i]; return q ? [Object.assign({}, q, { o: q.o.map(o => [o[0], noref(o[1])]) }), arQ[i] && arQ[i].map(noref)] : null; };
      const mq = (id, re, from) => { const g = get(re, false, from); return g && html`<${MCQ} id=${id} q=${g[0]} why=${g[1]} />`; };
      const rq = (id, cols, ...res) => html`<${Rapid} id=${id} cols=${cols} qs=${res.map(r => get(r)).filter(Boolean)} />`;
      const own = (id, cols, ...res) => html`<${Rapid} id=${id} cols=${cols} qs=${res.map(r => get(r, true)).filter(Boolean)} />`;
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<p className="hf-p small">${X(en, ar)}</p>`;
      const ex = (tt, lines, k) => html`<${Ex} t=${tt} k=${k}>${lines}</${Ex}>`;
      const exam = (el, title) => html`<${Box} kind="exam" title=${title}>${el}</${Box}>`;
      const b = s => '<bdi dir="ltr">' + s + '</bdi>';
      const essay = (id, src, en, ar, lines) => html`<${Box} kind="exam" title=${src}>${S(en, ar)}<${Gap} h=${6} /><${Reveal} id=${id}>${ex(null, lines)}</${Reveal}></${Box}>`;
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('You must find the area of a lake. You only have a long rope and some straight planks. How do you do it?', 'مطلوب منك مساحة بحيرة، ومعاك حبل طويل وشوية ألواح خشب مستقيمة بس. هتعملها إزاي؟')}</${Box}>
          <${P} small=${true}>${X('Cut it into strips, treat each strip as a simple shape, and add. Thinner strips, better answer. That is the first half of this chapter. (Our analogy.)', 'قسمها شرايح، واعتبر كل شريحة شكل سهل، واجمع. كل ما الشرايح تضيق الناتج يتحسن. وده النص الأول من الفصل. (تشبيه من عندنا.)')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('A slip in the slides or the book, corrected, or a small addition of ours.', 'غلطة في السلايدات أو الكتاب واتصلحت، أو إضافة صغيرة من عندنا.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('Calculator ready, and in radians.', 'جهز الآلة وخليها على radians.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">9</span><span className="t">${A ? html`الفصل التاسع<br/>التكامل العددي` : html`Chapter nine<br/>Numerical integration`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Areas and Slopes', 'مساحات وميول')}</${H1}></div>
          <${Talk} who="dev">${X('I know integration rules. Why do I need numbers?', 'أنا عارف قوانين التكامل. محتاج أرقام ليه؟')}</${Talk}>
          <${Talk} who="curve" flip=${true}>${X('Try ' + tex`\int\sqrt{1+x^3}\,dx` + ' with your rules. I will wait.', 'جرب ' + tex`\int\sqrt{1+x^3}\,dx` + ' بالقوانين بتاعتك. أنا مستني.')}</${Talk}>
          <${P}>${X('Part one: the <b>area</b> under a curve (trapezoidal and Simpson). Part two: walking along a <b>slope</b> (Euler and Runge-Kutta).', 'الجزء الأول: <b>المساحة</b> تحت المنحنى بقاعدتين trapezoidal و Simpson. والتاني: نمشي على <b>الميل</b> بطريقتين Euler و Runge-Kutta.')}</${P}>
          <${Hand} arrow="right">${t('One integral by both rules: an essay in five of six finals!', 'تكامل واحد بالقاعدتين: سؤال مقالي في خمس امتحانات من ستة!')}</${Hand}>`),

        page(html`
          <${H1}>${t('An integral is an area', 'التكامل هو مساحة')}</${H1}>
          <${Def}>${X(tex`\int_a^b f(x)\,dx` + ' is the <b>area under the curve</b> ' + tex`y=f(x)` + ' between ' + tex`x=a` + ' and ' + tex`x=b` + '. Find the area A by some other means and you have the integral.', 'التكامل ' + tex`\int_a^b f(x)\,dx` + ' هو <b>المساحة تحت المنحنى</b> من ' + tex`x=a` + ' لحد ' + tex`x=b` + '. لو جبنا المساحة A بأي طريقة تانية يبقى جبنا التكامل.')}</${Def}>
          <${P} small=${true}>${X('Many integrals cannot be done by the usual rules, and integration by series cannot always be applied.', 'تكاملات كتير ما بتتحلش بالقوانين العادية، والتكامل بالمتسلسلات مش دايما بينفع.')}</${P}>
          <${TB} cols="auto 1fr" rows=${[['f(x)', t('the <b>integrand</b>', 'اسمها <b>integrand</b>')], ['a', t('the <b>lower limit</b>', 'الحد السفلي <b>lower limit</b>')], ['b', t('the <b>upper limit</b>', 'الحد العلوي <b>upper limit</b>')]]} />
          <${P} small=${true}>${X('<b>The idea of all the rules:</b> replace the curve by a simple polynomial. A <b>line</b> gives the trapezoidal rule, a <b>parabola</b> gives Simpson\'s rule.', '<b>فكرة كل القواعد:</b> نبدل المنحنى بشكل سهل. <b>خط مستقيم</b> يدينا trapezoidal، و <b>قطع مكافئ</b> يدينا Simpson.')}</${P}>
          <${Hand}>${t('Uses: velocity from acceleration, distance from velocity.', 'بنستخدمه نجيب السرعة من العجلة والمسافة من السرعة.')}</${Hand}>`, t('Why integrate numerically', 'ليه تكامل بالأرقام')),

        page(html`
          <${H2}>${t('One strip: a trapezoid', 'شريحة واحدة: شبه منحرف')}</${H2}>
          <${Svg} h=${130} label="The curve replaced by the straight line between its two end points: a trapezoid"><path className="f" d="M70 110L70 74L250 22L250 110Z" /><path className="g" d="M20 110H305M70 110V74M250 110V22" /><path className="c" d="M50 84Q170 84 270 8" /><path className="l" d="M70 74L250 22" /><${Pt} x=${70} y=${82} /><${Pt} x=${250} y=${22} /><text x="70" y="126" textAnchor="middle">a</text><text x="250" y="126" textAnchor="middle">b</text><text x="150" y="42" textAnchor="end">y = P₁(x)</text></${Svg}>
          <${P} small=${true}>${X('Join the two end points by the line ' + tex`y=P_1(x)` + '. The parallel sides are ' + tex`f(x_0)` + ' and ' + tex`f(x_1)` + ', the width is ' + tex`b-a` + ', with ' + tex`x_0=a,\ x_1=b` + '.', 'نوصل الطرفين بالخط ' + tex`y=P_1(x)` + '. الضلعين المتوازيين هما ' + tex`f(x_0)` + ' و ' + tex`f(x_1)` + ' والعرض ' + tex`b-a` + '، وعندنا ' + tex`x_0=a,\ x_1=b` + '.')}</${P}>
          <${Def}>${T(texd`\int_a^b f\,dx\approx\frac{b-a}{2}\left[f(x_0)+f(x_1)\right]`)}</${Def}>
          <${Talk} who="lens">${X('This one-strip form was an option in the 2020/2021 final. You will meet it soon.', 'الشكل ده بشريحة واحدة جه اختياري في فاينال 2020/2021. هتقابله كمان شوية.')}</${Talk}>`, t('The trapezoidal rule', 'قاعدة trapezoidal')),

        page(html`
          <${H2}>${t('Now n strips', 'دلوقتي n شرايح')}</${H2}>
          <${P} small=${true}>${X('For more accuracy cut [a, b] into <b>n subintervals</b> of length h and put a trapezoid on each:', 'عشان الدقة نقسم الفترة <b>n أجزاء</b> عرض كل واحد h، ونحط شبه منحرف على كل جزء:')}</${P}>
          ${ex(null, [texd`\tfrac12(y_0+y_1)h,\quad \tfrac12(y_1+y_2)h,\ \ldots`, t('Every <b>middle</b> y belongs to two trapezoids: it is counted twice.', 'كل y في <b>النص</b> مشتركة بين اتنين، فبتتحسب مرتين.'), texd`A=\left(\tfrac12y_0+y_1+\cdots+\tfrac12y_n\right)h`])}
          <${Def}>${T(t('<b>The trapezoidal rule</b>', '<b>قاعدة trapezoidal</b>') + texd`\int_a^b f\,dx\approx\frac h2\left[y_0+y_n+2(y_1+\cdots+y_{n-1})\right]`)}</${Def}>
          <${P} small=${true}>${X('The slide writes ' + tex`\frac{b-a}{2n}` + ' in front: the same as ' + tex`\frac h2` + '. Here ' + tex`y_i=f(x_i)` + '. Any n works, odd or even.', 'السلايد كاتب المعامل ' + tex`\frac{b-a}{2n}` + ' وهو نفسه ' + tex`\frac h2` + '. و ' + tex`y_i=f(x_i)` + '. وأي n تنفع، فردي أو زوجي.')}</${P}>
          <${Hand}>${t('Ends once, all the rest twice.', 'الطرفين مرة، والباقي كله مرتين.')}</${Hand}>`),

        page(html`<${Fig} name="nu-9-trap" head=${t('Move n and watch the red error', 'حرك n وراقب الخطأ الأحمر')} />`),

        page(html`
          <${H2}>${t('The step size h', 'حساب h')}</${H2}>
          <${Def}>${T(texd`h=\frac{b-a}{n}` + t('The same h for both rules. n = the number of intervals.', 'نفس القانون في القاعدتين، و n هي عدد الأجزاء.'))}</${Def}>
          <${P} small=${true}>${X('Points: ' + tex`x_0=a,\ x_1=a+h,\ x_2=a+2h,\ \ldots,\ x_n=b` + '.', 'النقط هي: ' + tex`x_0=a,\ x_1=a+h,\ x_2=a+2h,\ \ldots,\ x_n=b` + '.')}</${P}>
          <${TB} n=${true} head=${true} cols=".5fr .5fr .4fr .6fr 2fr" rows=${[['a', 'b', 'n', 'h', t('points', 'النقط')], ...[[1, 2, 4], [0, 4, 4], [0, 1, 4], [.2, 1, 8]].map(([a, c, n]) => { const h = (c - a) / n; return [nm(a), nm(c), String(n), nm(h), n > 4 ? `${nm(a)}, ${nm(a + h)}, …, ${nm(c)}` : Array.from({ length: n + 1 }, (_, i) => nm(a + i * h)).join(', ')]; })]} />
          <${Box} kind="watch">${S('n intervals need <b>n + 1</b> values of y. 8 intervals: 9 points.', 'عدد قيم y أكبر من عدد الأجزاء <b>بواحد</b>. يعني 8 أجزاء ليهم 9 نقط.')}</${Box}>
          <${Hand} red=${true}>${t('If the last point is not b, h is wrong.', 'لو آخر نقطة مش b يبقى h غلط.')}</${Hand}>`, t('The step size h', 'حساب h')),

        page(html`${exam(rq('q-h', [2, 3], /^Thevalueofhin.*8intervals/, /^ThevalueofhinSimpson/))}
          <${Hand}>${t('Final 2022/2023 (version 2) asked the first one as an essay part. The root is only decoration!', 'السؤال الأول جه كمان جزء مقالي في فاينال 2022/2023 نسخة 2. والجذر ملوش أي لازمة!')}</${Hand}>`),

        page(html`
          <${H1}>${t('The lecture\'s example', 'مثال المحاضرة')}</${H1}>
          <${P} small=${true}>${X('Use the trapezoidal rule with ' + tex`n=4` + ' to estimate ' + tex`\int_1^2x^2\,dx` + '. Compare with the exact value.', 'قدّر ' + tex`\int_1^2x^2\,dx` + ' بقاعدة trapezoidal و ' + tex`n=4` + '، وقارن بالقيمة الحقيقية.')}</${P}>
          ${ex(t('Step 1: h', 'الخطوة 1: قيمة h'), [texd`h=\frac{2-1}{4}=0.25`])}
          <${TB} n=${true} head=${true} cols=".7fr repeat(5, 1fr)" rows=${[['', ...[0, 1, 2, 3, 4].map(i => `x<sub>${i}</sub>`)], ['x', ...[0, 1, 2, 3, 4].map(i => nm(1 + i / 4))], ['x²', ...[0, 1, 2, 3, 4].map(i => nm((1 + i / 4) ** 2))]]} />
          ${ex(t('Step 3: put them in the rule', 'الخطوة 3: التعويض'), [texd`T=\tfrac{0.25}2[1+4+2(1.5625+2.25+3.0625)]`, texd`=0.125[5+13.75]=2.34375`], true)}
          <${Hand}>${t('Step 2 is the table. Never skip it.', 'الخطوة 2 هي الجدول. أوعى تنطه.')}</${Hand}>`, t('Lecture example', 'مثال المحاضرة')),

        page(html`
          <${H2}>${t('How wrong is it?', 'غلطانة قد إيه؟')}</${H2}>
          ${ex(t('The exact value', 'القيمة الحقيقية'), [texd`\int_1^2x^2dx=\left[\frac{x^3}3\right]_1^2=\frac73=2.33333`])}
          ${ex(t('The error', 'الخطأ'), [texd`|2.33333-2.34375|=0.01042`], true)}
          <${Svg} h=${96} label="A chord lying above a curve that bends upward"><path className="f" d=${pth(x => x * x, 0, 1, x => 60 + 200 * x, y => 84 - 70 * y) + 'Z'} /><path className="g" d="M30 84H300" /><path className="c" d=${pth(x => x * x, 0, 1.08, x => 60 + 200 * x, y => 84 - 70 * y)} /><path className="l" d="M60 84L260 14" /><text x="146" y="36" textAnchor="end">${t('the line', 'الخط')}</text><text x="196" y="76">${t('the curve', 'المنحنى')}</text></${Svg}>
          <${P} small=${true}>${X('A little <b>too big</b>: ' + tex`x^2` + ' bends upward, so each straight line lies above the curve ‡.', 'الناتج <b>أكبر</b> شوية: ' + tex`x^2` + ' مقوسة لفوق، فكل خط مستقيم فوق المنحنى ‡.')}</${P}>
          <${Box} kind="brain">${S('For which functions is the trapezoidal rule exact with any n? (Straight lines: the tops lie on the graph.)', 'إمتى قاعدة trapezoidal تطلع مظبوطة مع أي n؟ (لما الدالة نفسها خط مستقيم.)')}</${Box}>`),

        page(html`${exam(rq('q-ex', [4, 4], /^Thevalueoftheintegrationbythetrapezoidalrule/, /^Inthelecture'sexample/))}`),
        page(html`${exam(mq('q-tr', /^Thenumericalmethodforapproximatingadefiniteintegral/))}`),
        page(html`
          <${H2}>${t('Simpson: bend the line', 'قاعدة Simpson: نحني الخط')}</${H2}>
          <${P} small=${true}>${X('Simpson\'s rule is in <b>no slide deck</b>, but the finals ask for it, so it comes from the course book, which calls it <b>Simpson\'s 1/3 rule</b>.', 'قاعدة Simpson <b>مش في السلايدات</b> بس بتيجي في الفاينال، فجبناها من كتاب المادة، واسمها هناك <b>Simpson\'s 1/3 rule</b>.')}</${P}>
          <${TB} cols="auto 1fr" rows=${[['Trapezoidal', t('<b>first</b> order polynomial: a line through 2 points', 'درجة <b>أولى</b>: خط من نقطتين')], ['Simpson', t('<b>second</b> order: ' + tex`f_2(x)=a_0+a_1x+a_2x^2` + ' through 3 points', 'درجة <b>تانية</b> من 3 نقط: ' + tex`f_2(x)=a_0+a_1x+a_2x^2`)]]} />
          <${Def}>${X('<b>Two segments</b>, ' + tex`h=\frac{b-a}2` + ':' + texd`\int_a^bf\,dx\approx\frac h3\left[f(a)+4f\left(\tfrac{a+b}2\right)+f(b)\right]`, '<b>جزئين بس</b>، و ' + tex`h=\frac{b-a}2` + ':' + texd`\int_a^bf\,dx\approx\frac h3\left[f(a)+4f\left(\tfrac{a+b}2\right)+f(b)\right]`)}</${Def}>
          <${P} small=${true}>${X('You may also see ' + tex`\frac{b-a}6` + ' in front. It is the same number.', 'ممكن تلاقي المعامل ' + tex`\frac{b-a}6` + '. هو نفس الرقم.')}</${P}>`, t('Simpson\'s rule', 'قاعدة Simpson')),

        page(html`
          <${H2}>${t('Simpson with n segments', 'قاعدة Simpson مع n أجزاء')}</${H2}>
          <${Def}>${T(texd`\begin{aligned}S=\tfrac h3[&(y_0+y_n)\\&+4(y_1+y_3+\cdots)\\&+2(y_2+y_4+\cdots)]\end{aligned}`)}</${Def}>
          <${TB} n=${true} head=${true} cols=".4fr 1.3fr 1.3fr" rows=${[['n', 'Simpson', 'trapezoidal'], ...[2, 4, 6].map(n => [String(n), Array.from({ length: n + 1 }, (_, i) => i === 0 || i === n ? 1 : i % 2 ? 4 : 2).join(', '), Array.from({ length: n + 1 }, (_, i) => i === 0 || i === n ? 1 : 2).join(', ')]), ['×', 'h/3', 'h/2']]} />
          <${P} small=${true}>${X('Ends once, <b>odd</b> numbers times 4, <b>inner even</b> numbers times 2.', 'الطرفين مرة، والأرقام <b>الفردية</b> في 4، و <b>الزوجية اللي جوه</b> في 2.')}</${P}>
          <${Box} kind="watch">${S('<b>n must be even</b>: each parabola covers two segments. And ' + tex`y_n` + ' has an even number too, but it is an <b>end</b>: never times 2.', '<b>لازم n زوجي</b> لأن كل قطع مكافئ بياخد جزئين. وكمان ' + tex`y_n` + ' رقمها زوجي بس هي <b>طرف</b>: أوعى تضربها في 2.')}</${Box}>`),

        page(html`<${Fig} name="nu-9-simpson" head=${t('Parabolas instead of lines', 'قطوع مكافئة بدل الخطوط')} />`),
        page(html`${exam(mq('q-si', /^Simpson'srulefor/))}`),

        page(html`
          <${P} small=${true}>${X('<b>Why the 2?</b> Use 1, 4, 1 on ' + tex`[x_0,x_2]` + ', then on ' + tex`[x_2,x_4]` + ', and add. A point such as ' + tex`x_2` + ' ends one pair and starts the next: 1 + 1 = <b>2</b>.', '<b>ليه 2؟</b> بنستخدم 1 و 4 و 1 على ' + tex`[x_0,x_2]` + ' وبعدين على ' + tex`[x_2,x_4]` + ' ونجمع. نقطة زي ' + tex`x_2` + ' آخر زوج وأول اللي بعده، فوزنها 1 زائد 1 يعني <b>2</b>.')}</${P}>
          <${Box} kind="pencil">${S('Simpson with n = 6. Give every y its weight. (Our own drill.)', 'قاعدة Simpson و 6 أجزاء. ادي كل y الوزن بتاعها. (تدريب من عندنا.)')}
          <${Sort} id="s-w" bins=${[['1', '1'], ['4', '4'], ['2', '2']]} items=${[3, 0, 4, 1, 6, 2, 5].map(i => [`y<sub>${i}</sub>`, i === 0 || i === 6 ? 0 : i % 2 ? 1 : 2])} /></${Box}>`),

        page(html`
          <${H2}>${t('Where do 1, 4, 1 come from?', 'جابوا 1 و 4 و 1 منين؟')}</${H2}>
          <${P} small=${true}>${X('The book gets the rule in four ways: the parabola\'s ' + tex`a_0,a_1,a_2` + ', Newton\'s divided differences, Lagrange, and the <b>method of coefficients</b>, the shortest. Ask the rule to be exact for ' + tex`1,\ x,\ x^2` + ':', 'الكتاب جابها بأربع طرق: معاملات القطع المكافئ ' + tex`a_0,a_1,a_2` + '، و Newton divided difference، و Lagrange، و <b>طريقة المعاملات</b> وهي الأقصر. نشترط إن القانون يطلع مظبوط مع ' + tex`1,\ x,\ x^2` + ':')}</${P}>
          ${ex(null, [texd`c_1+c_2+c_3=b-a`, texd`c_1a+c_2\tfrac{a+b}2+c_3b=\tfrac{b^2-a^2}2`, texd`c_1a^2+c_2\left(\tfrac{a+b}2\right)^2+c_3b^2=\tfrac{b^3-a^3}3`])}
          ${ex(t('The solution', 'الحل'), [texd`c_1=c_3=\frac{b-a}6,\quad c_2=\frac{2(b-a)}3`, t('The middle weight is 4 times an end weight.', 'وزن اللي في النص 4 أمثال وزن الطرف.')], true)}`, t('Where Simpson comes from', 'أصل قاعدة Simpson')),

        page(html`
          <${H1}>${t('The exam question', 'سؤال الامتحان')}</${H1}>
          <${P} small=${true}>${X('One integral, both rules, ' + tex`n=4` + '. Always the same five steps:', 'تكامل واحد بالقاعدتين و ' + tex`n=4` + '. ودايما نفس الخمس خطوات:')}</${P}>
          <${OL} items=${A ? ['نحسب ' + tex`h=\frac{b-a}n` + '.', 'نعمل جدول x و y بـ <b>4 أرقام عشرية</b> أو أكتر.', 'قاعدة trapezoidal: ' + tex`\frac h2` + ' في (الطرفين + 2 في الباقي).', 'العدد n زوجي؟ قاعدة Simpson: ' + tex`\frac h3` + ' في (الطرفين + 4 في الفردي + 2 في الزوجي).', 'لو مطلوب: القيمة الحقيقية والخطأ.'] : [tex`h=\frac{b-a}n` + '.', 'A table of x and y, with <b>4 decimals</b> or more.', 'Trapezoidal: ' + tex`\frac h2` + ' [ends + 2(rest)].', 'n even? Simpson: ' + tex`\frac h3` + ' [ends + 4 odd + 2 even].', 'If asked: the exact value and the error.']} />
          <${Box} kind="watch">${S('Both rules use the <b>same table</b>. A wrong y ruins both answers: check it twice.', 'القاعدتين من <b>نفس الجدول</b>. قيمة y واحدة غلط بتبوظ الناتجين، فراجعه مرتين.')}</${Box}>
          <${Talk} who="lens">${X('Write the formula first, then the numbers. Factor ' + tex`\frac h2` + ' for lines, ' + tex`\frac h3` + ' for parabolas.', 'اكتب القانون الأول وبعدين الأرقام. المعامل ' + tex`\frac h2` + ' للخطوط و ' + tex`\frac h3` + ' للقطوع.')}</${Talk}>`, t('The exam question', 'سؤال الامتحان')),

        page(html`<${Fig} name="nu-9-exam" head=${t('All four exam integrals, step by step', 'تكاملات الامتحانات الأربعة خطوة خطوة')} />`),

        page(html`${essay('w-at', t('Finals 2021/2022 and 2020/2021', 'فاينال 2021/2022 و 2020/2021'), 'Evaluate ' + tex`\int_0^1\frac{dx}{1+x^2}` + ' approximately, using (a) the trapezoidal rule with n = 4, (b) Simpson\'s rule.', 'احسب ' + tex`\int_0^1\frac{dx}{1+x^2}` + ' تقريبيا: أولا بقاعدة trapezoidal و 4 أجزاء، وثانيا بقاعدة Simpson.', [
          texd`h=0.25`, t('y: 1, 0.941176, 0.8, 0.64, 0.5', 'القيم ' + b('1, 0.941176, 0.8, 0.64, 0.5')), texd`T=\tfrac{0.25}2[1.5+2(2.381176)]`, texd`=0.125(6.262353)=0.782794`, texd`S=\tfrac{0.25}3[1.5+4(1.581176)+2(0.8)]`, texd`=\tfrac{0.25}3(9.424706)=0.785392`, t('Exact ' + tex`\frac\pi4=0.785398` + ' (radians). Errors: 0.002604 and 0.000006.', 'الحقيقي ' + tex`\frac\pi4=0.785398` + ' على radians. الخطأ 0.002604 و 0.000006.')])}`),

        page(html`${essay('w-cu', t('Final 2025/2026', 'فاينال 2025/2026'), 'Evaluate ' + tex`\int_0^1x^3\,dx` + ' approximately, using (i) the trapezoidal rule with n = 4, (ii) Simpson\'s rule. (iii) Find the error.', 'احسب ' + tex`\int_0^1x^3\,dx` + ' تقريبيا بقاعدة trapezoidal و 4 أجزاء، وبقاعدة Simpson، وهات الخطأ.', [
          texd`h=0.25`, t('y: 0, 0.015625, 0.125, 0.421875, 1', 'القيم ' + b('0, 0.015625, 0.125, 0.421875, 1')), texd`T=0.125[1+2(0.5625)]=0.265625`, texd`S=\tfrac{0.25}3[1+4(0.4375)+2(0.125)]`, texd`=\tfrac{0.25}3(3)=0.25`, texd`I=\left[\tfrac{x^4}4\right]_0^1=0.25`, t('Errors: T <b>0.015625</b>, S <b>0</b>.', 'الخطأ: <b>0.015625</b> في الأولى و <b>صفر</b> في التانية.')])}`),

        page(html`${essay('w-sq4', t('Final 2023/2024', 'فاينال 2023/2024'), 'Evaluate ' + tex`\int_0^4x^2\,dx` + ' approximately, using (i) the trapezoidal rule with n = 4, (ii) Simpson\'s rule.', 'احسب ' + tex`\int_0^4x^2\,dx` + ' تقريبيا بقاعدة trapezoidal و 4 أجزاء، وبقاعدة Simpson.', [
          texd`h=1`, t('y: 0, 1, 4, 9, 16', 'القيم ' + b('0, 1, 4, 9, 16')), texd`T=\tfrac12[16+2(14)]=22`, texd`S=\tfrac13[16+4(10)+2(4)]=\tfrac{64}3`, texd`=21.33333`, t('The exact value is ' + tex`\frac{64}3` + ' too, so T is 0.66667 too big.', 'الحقيقي برضه ' + tex`\frac{64}3` + '، يعني خطأ الأولى 0.66667.')])}`),

        page(html`${essay('w-sq1', t('Final 2022/2023, version 1', 'فاينال 2022/2023 نسخة 1'), 'Evaluate ' + tex`\int_1^2x^2\,dx` + ' approximately, using i) the trapezoidal rule with n = 4, ii) Simpson\'s rule. iii) Find the errors in both cases.', 'احسب ' + tex`\int_1^2x^2\,dx` + ' تقريبيا بقاعدة trapezoidal و 4 أجزاء، وبقاعدة Simpson، وهات الخطأ في الحالتين.', [
          texd`h=0.25`, t('y: 1, 1.5625, 2.25, 3.0625, 4', 'القيم ' + b('1, 1.5625, 2.25, 3.0625, 4')), texd`T=0.125[5+2(6.875)]=2.34375`, texd`S=\tfrac{0.25}3[5+4(4.625)+2(2.25)]`, texd`=\tfrac{0.25}3(28)=2.33333`, t('Exact ' + tex`\frac73` + '. Errors: <b>0.01042</b> and <b>0</b>.', 'الحقيقي ' + tex`\frac73` + '. الخطأ <b>0.01042</b> و <b>صفر</b>.')])}`),

        page(html`
          <${H2}>${t('The error, all together', 'الخطأ في جدول واحد')}</${H2}>
          <${Def}>${T(texd`\text{error}=|\text{exact}-\text{approximate}|` + t('Get the exact value by ordinary integration.', 'القيمة الحقيقية بنجيبها بالتكامل العادي.'))}</${Def}>
          <${TB} n=${true} head=${true} cols="1fr 1fr 1fr 1fr" rows=${[['∫, n = 4', 'T', 'S', t('exact', 'الحقيقي')], ...[[tex`\int_1^2x^2`, x => x * x, 1, 2, 7 / 3, 5], [tex`\int_0^4x^2`, x => x * x, 0, 4, 64 / 3, 5], [tex`\int_0^1x^3`, x => x ** 3, 0, 1, .25, 6], [tex`\int_0^1\frac{dx}{1+x^2}`, x => 1 / (1 + x * x), 0, 1, Math.PI / 4, 6]].map(([q, f, a, c, e, d]) => [q, nm(trap(f, a, c, 4), d), nm(simp(f, a, c, 4), d), nm(e, d)])]} />
          <${Box} kind="brain">${S('Why is Simpson\'s error 0 even for ' + tex`x^3` + '? Its error formula contains the <b>fourth</b> derivative, which is zero for every polynomial of degree 3 or less ‡.', 'ليه خطأ Simpson صفر حتى مع ' + tex`x^3` + '؟ لأن قانون الخطأ فيه المشتقة <b>الرابعة</b>، ودي صفر لحد الدرجة التالتة ‡.')}</${Box}>
          <${Hand}>${t('Work each one again by hand, without looking.', 'حلهم تاني بإيدك من غير ما تبص.')}</${Hand}>`, t('The error', 'الخطأ')),
        page(html`
          <${H1}>${t('How far did the rocket go?', 'الصاروخ مشي قد إيه؟')}</${H1}>
          <${P} small=${true}>${X('The course book, examples 32 and 33. Distance in metres from 8 s to 30 s:', 'من كتاب المادة، مثال 32 و 33. المسافة بالمتر من الثانية 8 للثانية 30:')}${T(texd`x=\int_8^{30}f(t)\,dt` + texd`f(t)=2000\ln\left[\tfrac{140000}{140000-2100t}\right]-9.8t`)}</${P}>
          <${TB} n=${true} head=${true} cols=".6fr repeat(5, 1fr)" rows=${[['t', ...[8, 13.5, 19, 24.5, 30].map(v => nm(v))], ['f(t)', ...[8, 13.5, 19, 24.5, 30].map(v => fx(rocket(v), 2))]]} />
          ${ex(t('Two segments, h = 11', 'جزئين والخطوة 11'), [texd`x\approx\tfrac{22}6[177.27+4(484.75)+901.67]`, texd`=11065.72\text{ m}`], true)}
          <${Hand}>${t('Only the points 8, 19 and 30 are used here.', 'هنا استخدمنا النقط 8 و 19 و 30 بس.')}</${Hand}>`, t('The rocket', 'مثال الصاروخ')),

        page(html`
          ${ex(t('Four segments', 'أربع أجزاء'), [texd`h=\tfrac{30-8}4=5.5`, texd`\begin{aligned}x\approx\tfrac{11}6[&177.27+4(320.25)\\&+4(676.05)\\&+2(484.75)+901.67]\end{aligned}`, texd`=11061.64\text{ m}`], true)}
          <${P} small=${true}>${X('With the rounded values above your calculator shows 11065.78 and 11061.67: the book keeps all the digits ‡.', 'لو عوضت بالأرقام المقربة هتلاقي 11065.78 و 11061.67، لأن الكتاب محتفظ بكل الأرقام ‡.')}</${P}>
          ${ex(t('The book\'s two errors', 'نوعين الخطأ في الكتاب'), [t('<b>True error</b>, with its sign:', 'الـ <b>true error</b> بإشارته:'), texd`E_t=\text{true}-\text{approximate}`, texd`11061.34-11065.72=-4.38`, t('<b>Absolute relative true error:</b>', 'والـ <b>absolute relative true error</b>:'), texd`\left|\tfrac{E_t}{\text{true}}\right|\times100=0.0396\%`])}`),

        page(html`
          <${H2}>${t('Double n, divide by 16', 'ضاعف n والخطأ يتقسم على 16')}</${H2}>
          <${Def}>${X('<b>Error of Simpson\'s rule (book):</b>' + texd`E_t=-\frac{(b-a)^5}{180n^4}\bar f^{(4)}` + tex`\bar f^{(4)}` + ' is an average value of the fourth derivative.', '<b>خطأ Simpson من الكتاب:</b>' + texd`E_t=-\frac{(b-a)^5}{180n^4}\bar f^{(4)}` + 'الرمز ' + tex`\bar f^{(4)}` + ' متوسط قيمة المشتقة الرابعة.')}</${Def}>
          <${TB} n=${true} head=${true} cols=".4fr 1.1fr .8fr 1fr" rows=${[['n', 'Simpson', tex`E_t`, t('relative', 'النسبي')], ...[2, 4, 6, 8, 10].map(n => { const v = simp(rocket, 8, 30, n); return [String(n), fx(v, 2), fx(rocketX - v, 2), fx(Math.abs((rocketX - v) / rocketX) * 100, 4) + '%']; })]} />
          <${P} small=${true}>${X('n is to the power <b>4</b>: doubling n divides the error by about ' + tex`2^4=16` + '. Here 4.38 became 0.30.', 'لأن n أس <b>4</b>، لما نضاعفها الخطأ بيتقسم على حوالي ' + tex`2^4=16` + '. هنا 4.38 بقت 0.30.')}</${P}>`),

        page(html`<${Fig} name="nu-9-errors" head=${t('Two errors in a race to zero', 'سباق الخطأين للصفر')} />`),

        page(html`
          <${Fireside} sub=${t('Tonight: the line and the parabola. (Our own dialogue.)', 'الليلة: الخط والقطع المكافئ. (حوار من عندنا.)')} />
          <${Chat} names=${['Trapezoidal', 'Simpson']} lines=${A ? [
            [0, 'أنا بشتغل مع <b>أي</b> n، فردي أو زوجي.'], [1, 'وأنا عايز n <b>زوجي</b> بس. بس بص على الخطأ بتاعي.'],
            [0, 'أوزاني سهلة: الطرفين مرة والباقي في 2.'], [1, 'وأوزاني 1 و 4 و 2 و 4 و 1. مش صعبة برضه.'],
            [0, 'أنا مظبوط تماما مع الخط المستقيم.'], [1, 'وأنا لحد الدرجة <b>التالتة</b>.'],
            [0, 'على الأقل أنا موجود في السلايدات!'], [1, 'وأنا موجود في <b>الامتحان</b>.']
          ] : [
            [0, 'I work with <b>any</b> n, odd or even.'], [1, 'I need n <b>even</b>. But look at my error.'],
            [0, 'My weights are easy: ends once, the rest twice.'], [1, 'Mine are 1, 4, 2, 4, 1. Not so hard.'],
            [0, 'I am exact for a straight line.'], [1, 'I am exact up to degree <b>three</b>.'],
            [0, 'At least I am in the slides!'], [1, 'And I am in the <b>exam</b>.']
          ]} />`),

        page(html`<${Box} kind="exam" title=${t('Practice questions (ours)', 'أسئلة تدريب من عندنا')}>${own('o-1', [4, 4, 4], /^Thevaluesy=2,3,5,8/, /^Thevaluesy=1,3,4,6,11/, /^Forwhichnumberofintervals/)}</${Box}>`),

        page(html`
          <${H1}>${t('Part two: only the slope is known', 'الجزء التاني: معانا الميل بس')}</${H1}>
          <${Def}>${X('<b>Initial value problem:</b> the slope at every point, and one starting value.' + texd`\frac{dy}{dx}=f(x,y),\qquad y(x_0)=y_0`, 'الـ <b>initial value problem</b>: معانا الميل عند كل نقطة، وقيمة بداية واحدة.' + texd`\frac{dy}{dx}=f(x,y),\qquad y(x_0)=y_0`)}</${Def}>
          <${Talk} who="dev">${X('So the unknown is not a number?', 'يعني المجهول مش رقم؟')}</${Talk}>
          <${Talk} who="curve" flip=${true}>${X('It is me: a whole <b>function</b> y.', 'المجهول هو أنا: <b>دالة</b> كاملة اسمها y.')}</${Talk}>
          <${P} small=${true}>${X('The slide writes t for x:' + texd`\tfrac{dy}{dt}=f(t,y),\ a\le t\le b,\ y(a)=\alpha` + 'and finds y at ' + tex`N+1` + ' equally spaced numbers, so ' + tex`h=\frac{b-a}N` + ' ‡.', 'السلايد كاتبة t بدل x:' + texd`\tfrac{dy}{dt}=f(t,y),\ a\le t\le b,\ y(a)=\alpha` + 'وبتجيب y عند ' + tex`N+1` + ' نقطة المسافات بينهم متساوية، يعني ' + tex`h=\frac{b-a}N` + ' ‡.')}</${P}>
          <${Hand}>${t('All methods walk in steps of h. They differ in the slope they use.', 'كل الطرق بتمشي خطوات طولها h، والفرق في الميل.')}</${Hand}>`, t('Initial value problems', 'مسألة القيمة الابتدائية')),

        page(html`
          <${H2}>${t('First, leave y ′ alone', 'الأول خلي المشتقة لوحدها')}</${H2}>
          <${P} small=${true}>${X('These methods solve only <b>first order</b> equations in the form ' + tex`y'=f(x,y)` + '. Two from the book, both with ' + tex`y(0)=5` + ':', 'الطرق دي بتحل معادلات <b>الدرجة الأولى</b> بس في شكل ' + tex`y'=f(x,y)` + '. مثالين من الكتاب والبداية ' + tex`y(0)=5` + ':')}</${P}>
          ${ex(null, [texd`\tfrac{dy}{dx}+2y=1.3e^{-x}`, texd`f(x,y)=1.3e^{-x}-2y`])}
          ${ex(null, [texd`e^y\tfrac{dy}{dx}+x^2y^2=2\sin(3x)`, texd`f(x,y)=\frac{2\sin(3x)-x^2y^2}{e^y}`])}
          <${Hand}>${t('In the second one, divide the whole right side by the power of e.', 'في المثال التاني اقسم الطرف اليمين كله.')}</${Hand}>`),
        page(html`
          <${H2}>${t('Euler: one slope, whole step', 'طريقة Euler: ميل واحد للخطوة كلها')}</${H2}>
          <${Def}>${T(texd`y_{n+1}=y_n+h\,f(x_n,y_n)` + t('The slope at the <b>start</b> is used for the whole step. (Course book; also called Euler-Cauchy.)', 'الميل عند <b>أول</b> الخطوة بنمشي بيه الخطوة كلها. (من كتاب المادة، واسمها كمان Euler-Cauchy.)'))}</${Def}>
          <${Svg} h=${118} label="The tangent at the start leads to the predicted y1, away from the true curve"><path className="g" d="M24 104H305M60 104V84M240 104V14" /><path className="c" d=${pth(x => .25 * x + .55 * x * x, 0, 1.12, x => 60 + 180 * x, y => 84 - 88 * y)} /><path className="l" d="M60 84L240 62" /><${Pt} x=${60} y=${84} /><${Pt} x=${240} y=${62} red=${true} /><text x="248" y="68">${t('predicted y₁', 'المتوقعة')}</text><text x="196" y="26" textAnchor="end">${t('true curve', 'المنحنى الحقيقي')}</text><text x="150" y="100" textAnchor="middle">h</text></${Svg}>
          ${ex(t('Where it comes from: slope = rise / run', 'أصلها: الميل = فرق y على فرق x'), [texd`\frac{y_1-y_0}{x_1-x_0}=f(x_0,y_0),\quad x_1-x_0=h`, t('Also the first two terms of the Taylor series.', 'وهي كمان أول حدين من متسلسلة Taylor.')])}
          <${Hand}>${t('You walk on the tangent, so you leave the curve.', 'بتمشي على المماس، فبتبعد عن المنحنى.')}</${Hand}>`, t('Euler\'s method', 'طريقة Euler')),

        page(html`<${Fig} name="nu-9-euler" head=${t('Walk with Euler on y ′ = x + y', 'امشي مع Euler خطوة خطوة')} />`),

        page(html`
          <${H2}>${t('The cooling ball (book, 39)', 'الكرة اللي بتبرد (الكتاب، 39)')}</${H2}>
          <${P} small=${true}>${X('A ball at 1200 K cools in air at 300 K. Find θ at ' + tex`t=480` + ' s with ' + tex`h=240` + ' s.', 'كرة حرارتها 1200 كلفن بتبرد في هوا حرارته 300. هات الحرارة عند ' + tex`t=480` + ' والخطوة ' + tex`h=240` + '.')}${T(texd`\tfrac{d\theta}{dt}=-2.2067\times10^{-12}(\theta^4-81\times10^8)`)}</${P}>
          ${ex(t('Step 1', 'الخطوة 1'), [texd`f(0,1200)=-4.5579`, texd`\theta_1=1200-4.5579(240)=106.09`])}
          ${ex(t('Step 2', 'الخطوة 2'), [texd`f(240,106.09)=0.017595`, texd`\theta_2=106.09+0.017595(240)=110.32`], true)}
          <${Box} kind="watch">${S('The exact answer is <b>' + fx(ballX, 2) + ' K</b>. The first step even went below the temperature of the air!', 'الحقيقي <b>' + fx(ballX, 2) + '</b>. دي أول خطوة نزلت تحت حرارة الهوا نفسه!')}</${Box}>`),

        page(html`
          <${H2}>${t('A smaller step helps', 'الخطوة الأصغر أحسن')}</${H2}>
          <${TB} n=${true} head=${true} cols=".5fr 1fr 1fr 1fr" rows=${[['h', 'Euler θ(480)', tex`E_t`, t('relative', 'النسبي')], ...[[480, '252.54'], [240, '82.964'], [120, '15.566'], [60, '5.0352'], [30, '2.2864']].map(([h, r]) => { const v = go(euler, ball, 0, 1200, h, 480 / h), e = ballX - v; return [String(h), fx(v, 2), h === 480 ? fx(e, 1) : h > 90 ? fx(e, 2) : nm(e, 3), r + '%']; })]} />
          <${P} small=${true}>${X('The error of <b>one step</b> goes with ' + tex`h^2` + ', but the <b>total</b> error goes with ' + tex`h` + ': half of h, about <b>half</b> of the error.', 'خطأ <b>الخطوة الواحدة</b> بيتناسب مع ' + tex`h^2` + '، لكن الخطأ <b>الكلي</b> مع ' + tex`h` + ': نص h يعني حوالي <b>نص</b> الخطأ.')}</${P}>
          ${ex(t('Euler does an integral too (example 40)', 'طريقة Euler بتكامل كمان (مثال 40)'), [t(tex`\int_5^86x^3dx` + ' is ' + tex`y(8)` + ' for ' + tex`y'=6x^3,\ y(5)=0` + '. With ' + tex`h=1.5` + ':', 'التكامل ' + tex`\int_5^86x^3dx` + ' هو ' + tex`y(8)` + ' للمسألة ' + tex`y'=6x^3,\ y(5)=0` + '. والخطوة ' + tex`h=1.5` + ':'), texd`y_1=0+6(5)^3(1.5)=1125`, texd`y_2=1125+6(6.5)^3(1.5)=3596.625`, t('The exact value is 5206.5 ‡.', 'الحقيقي 5206.5 ‡.')])}`),

        page(html`
          <${H2}>${t('Runge-Kutta: ask more slopes', 'طريقة Runge-Kutta: اسأل كذا ميل')}</${H2}>
          <${P} small=${true}>${X('The slide: these methods have the high-order local truncation error of the <b>Taylor</b> methods, but <b>eliminate the need to compute and evaluate the derivatives</b> of ' + tex`f(t,y)` + '.', 'كلام السلايد: الطرق دي دقتها زي طرق <b>Taylor</b>، بس <b>من غير ما نحسب مشتقات</b> الدالة ' + tex`f(t,y)` + '.')}</${P}>
          <${Def}>${T(t('<b>Order two = modified Euler</b>', '<b>الدرجة التانية = modified Euler</b>') + texd`y_{n+1}=y_n+\frac12(k_1+k_2)` + texd`k_1=hf(x_n,y_n)` + texd`k_2=hf(x_n+h,\ y_n+k_1)`)}</${Def}>
          <${P} small=${true}>${X(tex`k_1` + ' is the change Euler would make. ' + tex`k_2` + ' is the change with the slope at the <b>end</b> of the step. Take the <b>average</b>.', 'الـ ' + tex`k_1` + ' هي خطوة Euler. والـ ' + tex`k_2` + ' خطوة بالميل اللي عند <b>آخر</b> الفترة. وناخد <b>المتوسط</b>.')}</${P}>
          <${Box} kind="watch">${S('The slides put h <b>inside</b> each k. The book multiplies by h at the end. Same answer, but never multiply by h twice.', 'السلايدات حاطة h <b>جوه</b> كل k، والكتاب بيضرب فيها في الآخر. الناتج واحد، بس أوعى تضرب مرتين.')}</${Box}>`, t('Runge-Kutta of order two', 'الدرجة التانية')),

        page(html`<${Fig} name="nu-9-heun" head=${t('Order two: two slopes, one step', 'الدرجة التانية: ميلين في خطوة')} />`),

        page(html`
          <${H2}>${t('Why one half and one half?', 'ليه نص ونص؟')}</${H2}>
          <${P} small=${true}>${X('Assume ' + tex`y_{n+1}=y_n+ak_1+bk_2` + ' and choose ' + tex`a,b,\alpha,\beta` + ' to agree with the Taylor series. The choice ' + tex`a=b=\frac12,\ \alpha=\beta=1` + ' gives our method.', 'نفرض ' + tex`y_{n+1}=y_n+ak_1+bk_2` + ' ونختار ' + tex`a,b,\alpha,\beta` + ' بحيث يطابق متسلسلة Taylor. الاختيار ' + tex`a=b=\frac12,\ \alpha=\beta=1` + ' بيدينا الطريقة دي.')}</${P}>
          <${TB} head=${true} cols="auto 1fr" rows=${[[t('book name', 'اسمها في الكتاب'), t('the step', 'الخطوة')], ['Heun', tex`y_n+\frac12(k_1+k_2)` + t(', the exam\'s one', ' وهي بتاعة الامتحان')], ['Midpoint', tex`y_n+k_2` + t(', ' + tex`k_2` + ' at the middle', ' والـ ' + tex`k_2` + ' من نص الخطوة')], ['Ralston', tex`y_n+\frac13k_1+\frac23k_2` + t(', ' + tex`k_2` + ' at ' + tex`\frac34`, ' والـ ' + tex`k_2` + ' عند ' + tex`\frac34`)]]} />
          <${P} small=${true}>${X('The slide says "two step (second order)": it means two <b>slopes</b> in one step ‡. The same procedure extends to higher orders, eight and even tenth.', 'السلايد كاتبة "two step" وتقصد <b>ميلين</b> جوه خطوة واحدة ‡. وبنفس الأسلوب ممكن نوصل للدرجة التامنة وحتى العاشرة.')}</${P}>`),

        page(html`${exam(mq('q-r2', /^TheRunge-Kuttamethodofordertwois/))}`),

        page(html`
          <${H1}>${t('Order four: the famous one', 'الدرجة الرابعة: الأشهر')}</${H1}>
          <${Def}>${T(texd`y_{n+1}=y_n+\frac16(k_1+2k_2+2k_3+k_4)`)}</${Def}>
          ${ex(t('The four k\'s, in this order', 'الأربع قيم بالترتيب ده'), [texd`k_1=hf(x_n,\ y_n)`, texd`k_2=hf\left(x_n+\tfrac h2,\ y_n+\tfrac{k_1}2\right)`, texd`k_3=hf\left(x_n+\tfrac h2,\ y_n+\tfrac{k_2}2\right)`, texd`k_4=hf(x_n+h,\ y_n+k_3)`], true)}
          <${P} small=${true}>${X('Order three is not generally used. Order four is the most common in use, and three finals asked for this formula.', 'الدرجة التالتة مش مستخدمة في العادة. الرابعة هي الأكتر استخداما، وقانونها جه في تلات امتحانات فاينال.')}</${P}>
          <${Hand}>${t('Start, middle, middle, end.', 'بداية، نص، نص، آخر.')}</${Hand}>`, t('Runge-Kutta of order four', 'الدرجة الرابعة')),

        page(html`<${Fig} name="nu-9-rk4" head=${t('Order four: four slopes, one step', 'الدرجة الرابعة: أربع ميول في خطوة')} />`),

        page(html`
          <${H2}>${t('How to remember it', 'تحفظها إزاي')}</${H2}>
          <${TB} n=${true} head=${true} cols=".5fr 1fr 1fr .7fr" rows=${[['', 'x', 'y', t('weight', 'الوزن')], [tex`k_1`, tex`x_n`, tex`y_n`, '1'], [tex`k_2`, tex`x_n+\frac h2`, tex`y_n+\frac{k_1}2`, '2'], [tex`k_3`, tex`x_n+\frac h2`, tex`y_n+\frac{k_2}2`, '2'], [tex`k_4`, tex`x_n+h`, tex`y_n+k_3`, '1']]} />
          <${P} small=${true}>${X('1 + 2 + 2 + 1 = 6, so divide by 6. The middle two use half of h and half of the k before. The last uses full h and full ' + tex`k_3` + '.', 'مجموع الأوزان 6 عشان كده بنقسم على 6. اللي في النص بياخدوا نص h ونص اللي قبلهم، والأخيرة بتاخد h كاملة و ' + tex`k_3` + ' كاملة.')}</${P}>
          ${ex(t('The algorithm ‡', 'خطوات الحل ‡'), [t('Start at ' + tex`(a,\alpha)` + ' with ' + tex`h=\frac{b-a}N` + '. Each step: ' + tex`k_1,k_2,k_3,k_4` + ', then the new y, then ' + tex`x+h` + '. Repeat N times.', 'نبدأ من ' + tex`(a,\alpha)` + ' و ' + tex`h=\frac{b-a}N` + '. كل خطوة: ' + tex`k_1,k_2,k_3,k_4` + ' وبعدين y الجديدة وبعدين ' + tex`x+h` + '. ونكرر N مرة.')])}`),

        page(html`<${Box} kind="pencil">${S('Order four: match each k with the point where f is taken. (Our own drill.)', 'الدرجة الرابعة: وصل كل k بالنقطة اللي بنحسب f عندها. (تدريب من عندنا.)')}
          <${Match} id="m-k" left=${[tex`k_1`, tex`k_2`, tex`k_3`, tex`k_4`]} right=${[tex`x_n+\frac h2,\ y_n+\frac{k_2}2`, tex`x_n+h,\ y_n+k_3`, tex`x_n,\ y_n`, tex`x_n+\frac h2,\ y_n+\frac{k_1}2`]} answer=${[2, 3, 0, 1]} /></${Box}>
          <${Box} kind="brain">${S('<b>Old friend (book):</b> if f has only x, then ' + tex`k_2=k_3` + ' and the weights become 1, 4, 1: <b>Simpson\'s rule</b>!', '<b>صاحبنا القديم (الكتاب):</b> لو f فيها x بس، يبقى ' + tex`k_2=k_3` + ' والأوزان تبقى 1 و 4 و 1: دي <b>Simpson</b>!')}</${Box}>`),

        page(html`${exam(mq('q-r4', /^TheRunge-Kuttamethodoforderfouris/, /2022\/23/))}`),
        page(html`${exam(mq('q-r4b', /^TheRunge-Kuttamethodoforderfouris/, /2023\/24/))}
          <${Hand} red=${true}>${t('No option was fully right: take yₙ with 1/6.', 'مفيش اختيار كامل صح: خد اللي فيه السدس.')}</${Hand}>`),
        page(html`
          <${H1}>${t('Solve one: order two', 'مثال محلول: الدرجة التانية')}</${H1}>
          <${P} small=${true}>${X('(Ours.) ' + tex`y'=x+y,\ y(0)=1,\ h=0.1` + '. Find ' + tex`y(0.1)` + ' and ' + tex`y(0.2)` + '.', 'المسألة من عندنا: ' + tex`y'=x+y,\ y(0)=1,\ h=0.1` + '. هات ' + tex`y(0.1)` + ' و ' + tex`y(0.2)` + '.')}</${P}>
          ${ex(t('Step 1, from (0, 1)', 'الخطوة 1 من ' + b('(0, 1)')), [texd`k_1=0.1(0+1)=0.1`, texd`k_2=0.1(0.1+1.1)=0.12`, texd`y_1=1+\tfrac12(0.1+0.12)=1.11`])}
          ${ex(t('Step 2, from (0.1, 1.11)', 'الخطوة 2 من ' + b('(0.1, 1.11)')), [texd`k_1=0.1(0.1+1.11)=0.121`, texd`k_2=0.1(0.2+1.231)=0.1431`, texd`y_2=1.11+\tfrac12(0.2641)=1.24205`], true)}
          <${Hand} red=${true}>${t('Step 2 starts from the NEW point.', 'الخطوة التانية من النقطة الجديدة!')}</${Hand}>`, t('Solved example', 'مثال محلول')),

        page(html`
          <${H2}>${t('The same, by order four', 'نفس المثال بالدرجة الرابعة')}</${H2}>
          ${ex(t('Step 1', 'الخطوة 1'), [texd`k_1=0.1(0+1)=0.1`, texd`k_2=0.1(0.05+1.05)=0.11`, texd`k_3=0.1(0.05+1.055)=0.1105`, texd`k_4=0.1(0.1+1.1105)=0.12105`, texd`0.1+0.22+0.221+0.12105=0.66205`, texd`y_1=1+\tfrac16(0.66205)=1.110342`], true)}
          <${TB} n=${true} head=${true} cols=".4fr .8fr 1fr 1.1fr 1.1fr" rows=${[['x', 'Euler', t('order 2', 'التانية'), t('order 4', 'الرابعة'), t('exact', 'الحقيقي')], ...[1, 2].map(n => [nm(n / 10), nm(go(euler, xy, 0, 1, .1, n)), nm(go(rk2, xy, 0, 1, .1, n)), nm(go(rk4, xy, 0, 1, .1, n)), nm(xyX(n / 10))])]} />
          <${P} small=${true}>${X('Exact: ' + tex`y=2e^x-x-1` + '. Order four agrees to about six decimals; Euler is the worst.', 'الحقيقي ' + tex`y=2e^x-x-1` + '. الرابعة مطابقة لحوالي ست أرقام عشرية، و Euler أبعدهم.')}</${P}>`),

        page(html`
          <${H2}>${t('The section\'s example', 'مثال السكشن')}</${H2}>
          <${P} small=${true}>${X('Find y at ' + tex`x=0.02` + ' for ' + tex`y'=x^2+y,\ y(0)=1,\ h=0.01` + ', by order two.', 'هات y عند ' + tex`x=0.02` + ' للمسألة ' + tex`y'=x^2+y,\ y(0)=1,\ h=0.01` + ' بالدرجة التانية.')}</${P}>
          ${ex(t('Step 1', 'الخطوة 1'), [texd`k_1=0.01(0+1)=0.01`, texd`k_2=0.01(0.0001+1.01)=0.010101`, texd`y_1=1.010051`])}
          ${ex(t('Step 2', 'الخطوة 2'), [texd`k_1=0.0101015,\quad k_2=0.0102055`, texd`y_2=1.020204`], true)}
          <${Box} kind="watch">${S('x is <b>squared</b> before you add: ' + tex`0.01^2=0.0001` + '.', 'لازم <b>تربع</b> x قبل ما تجمع: ' + tex`0.01^2=0.0001` + '.')}</${Box}>
          <${Hand}>${t('The board rounds to 1.010 and 1.020.', 'على السبورة مقربينهم 1.010 و 1.020.')}</${Hand}>`),

        page(html`
          <${H2}>${t('The ball again', 'نرجع للكرة')}</${H2}>
          <${P} small=${true}>${X(tex`\theta_0=1200,\ h=240` + '. Here k is written the <b>book\'s way</b>, without h.', 'عندنا ' + tex`\theta_0=1200,\ h=240` + '. والـ k هنا <b>بطريقة الكتاب</b> من غير h.')}</${P}>
          ${ex(t('Order two (Heun)', 'الدرجة التانية (Heun)'), [texd`k_1=-4.5579,\quad k_2=0.017595`, texd`\theta_1=1200+\tfrac12(-4.5403)(240)=655.16`, texd`k_1=-0.38869,\quad k_2=-0.20206`, texd`\theta_2=584.27`])}
          ${ex(t('Order four, step 1', 'الدرجة الرابعة، الخطوة 1'), [texd`k_1=-4.5579,\quad k_2=-0.38347`, texd`k_3=-3.8954,\quad k_4=0.0069750`, texd`\theta_1=1200+(-2.1848)(240)=675.65`], true)}
          <${P} small=${true}>${X('In the sum the book prints 0.069750 for ' + tex`k_4` + ' ‡.', 'الكتاب وهو بيجمع كتب ' + tex`k_4` + ' بقيمة 0.069750 وهي غلطة ‡.')}</${P}>`, t('The ball, all methods', 'الكرة بكل الطرق')),

        page(html`<${Fig} name="nu-9-ball" head=${t('Three methods cool the ball', 'تلات طرق بتبرد الكرة')} />`),

        page(html`
          ${ex(t('Order four, step 2', 'الدرجة الرابعة، الخطوة 2'), [texd`k_1=-0.44199,\quad k_2=-0.31372`, texd`k_3=-0.34775,\quad k_4=-0.25351`, texd`\theta_2=594.91\text{ K}`])}
          <${TB} n=${true} head=${true} cols=".5fr 1fr 1fr 1fr" rows=${[['h', 'Euler', t('order 2', 'التانية'), t('order 4', 'الرابعة')], ...[480, 240, 120, 60, 30].map(h => [String(h), ...[euler, rk2, rk4].map((m, j) => { const v = go(m, ball, 0, 1200, h, 480 / h); return j === 2 && h === 480 ? fx(v, 3) : fx(v, 2); })])]} />
          <${P} small=${true}>${X('Exact: 647.57. A smaller h helps every method, order four most. With h = 480 all are bad.', 'الحقيقي 647.57. الخطوة الأصغر بتحسن كل الطرق، والرابعة أقربهم بكتير. ومع خطوة 480 كلهم وحشين.')}</${P}>
          <${P} small=${true}>${X('<b>Book slip ‡:</b> for ' + tex`y'=e^{-2x}-3y,\ y(0)=5,\ h=0.2` + ' its text calls ' + tex`y(0.6)` + ' = 1.0930 "Heun\'s". It is the direct Taylor value; Heun gives 1.1013 (Euler 0.4955, exact 0.96239).', '<b>غلطة في الكتاب ‡:</b> في ' + tex`y'=e^{-2x}-3y,\ y(0)=5,\ h=0.2` + ' كاتب إن 1.0930 ناتج Heun عند ' + tex`y(0.6)` + '، وده ناتج Taylor المباشر. الصح 1.1013 (و Euler 0.4955 والحقيقي 0.96239).')}</${P}>`),

        page(html`
          <${Dumb} qa=${A ? [['ينفع أستخدم Simpson مع 5 أجزاء؟', 'لأ. لازم العدد زوجي. مع 5 أجزاء استخدم trapezoidal.'], ['الخطأ بإشارة ولا من غير؟', 'في الامتحان من غير إشارة: الفرق بين الحقيقي والتقريبي. الكتاب بس هو اللي بيكتب ' + tex`E_t` + ' بالإشارة.'], ['هيطلبوا أحل معادلة تفاضلية؟', 'مفيش امتحان من اللي معانا طلب كده، ولا سأل عن Euler. بييجي <b>القانون</b> اختياري. بس اتعلم خطوة واحدة من كل درجة احتياطي.']] : [['Can I use Simpson with 5 intervals?', 'No, n must be even. With 5 use the trapezoidal rule.'], ['Is the error signed?', 'In the exam no: |exact − approximate|. Only the book writes ' + tex`E_t` + ' with its sign.'], ['Will they ask me to solve a differential equation?', 'No paper on file does, and none asks about Euler. They ask for the <b>formula</b> as a choice. Still, learn one step of each order.']]} />`, t('No dumb questions', 'مفيش أسئلة غبية')),

        page(html`<${Box} kind="exam" title=${t('Practice: the book and ours', 'تدريب: من الكتاب ومن عندنا')}><${Rapid} id="o-2" cols=${[2, 4, 4]} qs=${[get(/^Euler'smethodcanbeconsidered/), get(/^y′=2x\+y/, true), get(/^y′=y−x/, true)].filter(Boolean)} /></${Box}>`),

        page(html`
          <${Bullets} items=${A ? [
            'التكامل مساحة. نقسمها n أجزاء و ' + tex`h=\frac{b-a}n` + '.', 'قاعدة trapezoidal: ' + tex`\frac h2` + ' والطرفين مرة والباقي في <b>2</b>.', 'قاعدة Simpson: ' + tex`\frac h3` + ' والفردي في <b>4</b> والزوجي اللي جوه في <b>2</b>، و n زوجي بس.', 'الخطأ هو الفرق من غير إشارة، و Simpson صفر لحد الدرجة التالتة ‡.', 'المقالي: تكامل واحد بالقاعدتين في <b>5 من 6</b> امتحانات، ومرتين معاه الخطأ.', 'طريقة Euler: ميل واحد من أول الخطوة.', 'الدرجة التانية: ' + tex`y_n+\frac12(k_1+k_2)` + '، جت مرتين.', 'الدرجة الرابعة: ' + tex`y_n+\frac16(k_1+2k_2+2k_3+k_4)` + '، جت تلات مرات.', 'حرف h <b>جوه</b> كل k زي السلايدات.', 'الخطوة التانية دايما من النقطة الجديدة.'
          ] : [
            'An integral is an area. Cut it into n parts, ' + tex`h=\frac{b-a}n` + '.', 'Trapezoidal: ' + tex`\frac h2` + ', ends once, the rest times <b>2</b>.', 'Simpson: ' + tex`\frac h3` + ', odd times <b>4</b>, inner even times <b>2</b>, n even only.', 'Error = |exact − approximate|. Simpson: 0 up to degree 3 ‡.', 'The essay: one integral by both rules in <b>5 of 6</b> finals, twice with the error.', 'Euler: one slope, from the start of the step.', 'Order two: ' + tex`y_n+\frac12(k_1+k_2)` + ', asked twice.', 'Order four: ' + tex`y_n+\frac16(k_1+2k_2+2k_3+k_4)` + ', asked three times.', 'h is <b>inside</b> each k, as in the slides.', 'Step two always starts from the new point.'
          ]} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('You can measure any area now', 'دلوقتي تقيس أي مساحة')}</${H1}>
            <${P}>${t('And follow any slope, one step at a time.', 'وتمشي على أي ميل، خطوة خطوة.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [9], t: Date.now() } }}>${t('Take the Lecture 9 quiz', 'حل كويز المحاضرة 9')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 9, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 9, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
