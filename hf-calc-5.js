// Head First chapter for Calculus Lecture 5 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Applications of the Derivative: increasing and decreasing, critical values, the first and second derivative tests, concavity and inflection points, the full exam question,
// closed intervals, curve sketching, asymptotes, optimization, the height of a ball. Every fact, example and number comes from the lecture's notes; analogies and drills marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.calc = H.chapters.calc || {};
  const { html, T } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-calc5')) {
    const s = document.createElement('style'); s.id = 'hf-css-calc5';
    s.textContent = `
.hfb .hfp math.tml-display{ margin:.28em 0; overflow:hidden; } .hfb .hfp .mw-d{ margin:.2em 0; line-height:1.9; }
.hfb .hfp math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.32em; } .hfb .hfp .hf-mcq math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.16em; } .hfb .hfp .hf-calc5-rp .w math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.1em; } .hfb .hfp .hf-calc5-sh math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.16em; }
.hfb .hf-calc5-ex{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 10px 6px; background:var(--paper); }
.hfb .hf-calc5-ex.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 26%, transparent); }
.hfb .hf-calc5-ex > b.t{ display:block; font:800 13.5px/1.25 var(--body); color:var(--hf-k); margin-bottom:2px; }
.hfb .hf-calc5-ex > p{ margin:0; font-size:14px; line-height:1.4; color:var(--ink); } .hf-ar .hf-calc5-ex > p, .hf-ar .hf-calc5-ex > b.t{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-calc5-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-calc5-tb > span{ padding:4px 8px; font-size:13.8px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; display:flex; align-items:center; }
.hfb .hf-calc5-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-calc5-tb > span.k{ background:var(--hf-grey); font-weight:600; }
.hf-ar .hf-calc5-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-calc5-ol{ display:grid; gap:4px; margin:0; padding:0; list-style:none; counter-reset:c5; }
.hfb .hf-calc5-ol li{ position:relative; padding-left:26px; font-size:14px; line-height:1.38; color:var(--ink); counter-increment:c5; }
.hfb .hf-calc5-ol li::before{ content:counter(c5); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-calc5-ol li{ padding-left:0; padding-right:26px; line-height:1.58; font-family:"IBM Plex Sans Arabic", var(--body); } .hf-ar .hf-calc5-ol li::before{ left:auto; right:0; top:2px; }
.hfb .hf-calc5-rp{ display:grid; gap:4px; direction:ltr; }
.hfb .hf-calc5-rp .q{ margin:0; font:600 13.8px/1.35 var(--body); color:var(--ink); } .hfb .hf-calc5-rp .q small{ font:600 12.5px/1 var(--body); color:var(--graphite); }
.hfb .hf-calc5-rp .os{ display:grid; gap:4px; margin-top:3px; }
.hfb .hf-calc5-rp .tf{ display:grid; grid-template-columns:minmax(0,1fr) 112px; gap:8px; align-items:center; } .hfb .hf-calc5-rp .tf .os{ margin:0; }
.hfb .hf-calc5-rp .os button{ font:600 13.5px/1.2 var(--body); min-height:32px; padding:3px 4px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:center; }
.hfb .hf-calc5-rp .os button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); } .hfb .hf-calc5-rp .os button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 11%, var(--paper)); }
.hfb .hf-calc5-rp .w{ margin:0; min-height:50px; border-left:3px solid var(--hf-k); padding-left:9px; font-size:13.5px; line-height:1.36; color:var(--ink); }
.hf-ar .hf-calc5-rp .w[dir=rtl]{ border-left:0; padding-left:0; border-right:3px solid var(--hf-k); padding-right:9px; font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-calc5-svg text{ direction:ltr; unicode-bidi:isolate; }
.hfb .hf-calc5-svg{ display:block; width:100%; height:auto; } .hfb .hf-calc5-svg text{ fill:var(--ink); font:600 14.5px var(--body); }
.hfb .hf-calc5-svg .c{ fill:none; stroke:var(--hf-k); stroke-width:3; } .hfb .hf-calc5-svg .l{ fill:none; stroke:var(--hf-red); stroke-width:2.4; } .hfb .hf-calc5-svg .g{ fill:none; stroke:var(--graphite); stroke-width:1.3; } .hfb .hf-calc5-svg .k{ fill:none; stroke:var(--ok); stroke-width:2.4; } .hfb .hf-calc5-svg .d{ stroke-dasharray:5 4; } .hfb .hf-calc5-svg text.r{ fill:var(--hf-red); } .hfb .hf-calc5-svg text.b{ fill:var(--hf-k); }
`;
    document.head.appendChild(s);
  }

  const strip = s => String(s).replace(/<[^>]+>/g, '');
  const noref = s => String(s).replace(/\s*\(L\d[^()]*\)\s*$/, '');
  const Ex = ({ t, k, children }) => html`<div className=${'hf-calc5-ex hf-in' + (k ? ' k' : '')}>${t && html`<b className="t">${T(t)}</b>`}${[].concat(children).filter(Boolean).map((x, i) => html`<p key=${i}>${typeof x === 'string' ? T(x) : x}</p>`)}</div>`;
  const TB = ({ cols, rows, head }) => html`<div className="hf-calc5-tb hf-in" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
  const OL = ({ items }) => html`<ol className="hf-calc5-ol hf-in">${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;

  const shortSrc = s => strip(s).replace(/^Exam /, '').replace(/, Exam /g, ', ').replace(/ Model B/g, ' B');
  // several short questions of the doctors on one page: every one is answered on its own, and the reason of the last tap is shown below
  function Rapid({ id, qs, cols = 4 }) {
    const ar = useAr(), [p, setP] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null);
    const why = last == null ? null : ar && qs[last][1] ? qs[last][1][p[last]] : qs[last][0].o[p[last]][1];
    return html`<div className="hf-calc5-rp hf-in">${qs.map(([q], i) => html`<div key=${i} className=${q.o.length === 2 ? 'tf' : ''}><p className="q">${T((i + 1) + '. ' + q.q)} <small>${!q.src ? '' : qs.length === 1 ? strip(q.src) : shortSrc(q.src)}</small></p>
        <div className="os" style=${{ gridTemplateColumns: `repeat(${q.o.length === 2 ? 2 : [].concat(cols)[i] || [].concat(cols)[0]}, minmax(0,1fr))` }}>${q.o.map((o, j) => html`<button key=${j} className=${p[i] == null ? '' : j === q.a ? 'ok' : j === p[i] ? 'no' : ''} aria-pressed=${String(p[i] === j)} onClick=${() => { if (p[i] == null) setP(Object.assign({}, p, { [i]: j })); setLast(i); }}>${T(o[0])}</button>`)}</div></div>`)}
      <p className="w" dir=${ar ? 'rtl' : 'ltr'}>${why ? T((ar ? 'سؤال ' : 'Question ') + (last + 1) + ': ' + noref(why)) : ar ? 'اختار إجابة، والسبب هيظهر هنا.' : 'Pick an answer and the reason appears here.'}</p></div>`;
  }

  // the graph of a function: sampled from the function itself, X and Y turn maths into pixels
  const pth = (f, a, b, X, Y) => Array.from({ length: 81 }, (_, i) => { const x = a + (b - a) * i / 80; return (i ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(f(x)).toFixed(1); }).join('');
  const Pt = ({ x, y, red }) => html`<circle cx=${x} cy=${y} r="5" fill=${red ? 'var(--hf-red)' : 'var(--hf-k)'} />`;
  const Svg = ({ h, label, children }) => html`<svg className="hf-calc5-svg hf-in" viewBox=${'0 0 320 ' + h} role="img" aria-label=${label} dir="ltr">${children}</svg>`;

  H.chapters.calc[5] = {
    title: 'Applications of the Derivative', kicker: 'Chapter 5', run: 'peaks, valleys, bends',
    ar: { title: 'تطبيقات المشتقة', kicker: 'الفصل 5', run: 'قمم وقيعان وتقعر' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, Go } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 5), arQ = ((window.AR && window.AR.calc && window.AR.calc.lectures && window.AR.calc.lectures[5]) || {}).quiz || [];
      const norm = s => strip(s).replace(/[\s\u2061]+/g, '');
      const get = (re, own) => { const i = lec.quiz.findIndex(x => !!x.src === !own && re.test(norm(x.q))), q = lec.quiz[i]; return q ? [Object.assign({}, q, { o: q.o.map(o => [o[0], noref(o[1])]) }), arQ[i] && arQ[i].map(noref)] : null; };   // the doctors' questions have a source; the pattern sees the text without spaces and tags
      const mq = (id, re) => { const g = get(re); return g && html`<${MCQ} id=${id} q=${g[0]} why=${g[1]} />`; };
      const rq = (id, cols, ...res) => html`<${Rapid} id=${id} cols=${cols} qs=${res.map(r => get(r)).filter(Boolean)} />`;
      const own = (id, cols, ...res) => html`<${Rapid} id=${id} cols=${cols} qs=${res.map(r => get(r, true)).filter(Boolean)} />`;
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<p className="hf-p small">${X(en, ar)}</p>`;
      const ex = (tt, lines, k) => html`<${Ex} t=${tt} k=${k}>${lines}</${Ex}>`;
      const exam = (el, title) => html`<${Box} kind="exam" title=${title}>${el}</${Box}>`;
      const fromLec = t('From the lecture', 'من أمثلة المحاضرة'), fromBook = t('From the book', 'من الكتاب');
      const b = s => '<bdi dir="ltr">' + s + '</bdi>';
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('You walk in the hills with your eyes closed. You only feel if the ground goes <b>up</b> or <b>down</b>. How do you know that you just passed a peak?', 'إنت ماشي في التلال ومغمّض عينك، وحاسس بس الأرض <b>طالعة</b> ولا <b>نازلة</b>. هتعرف إزاي إنك لسه معدّي من على قمة؟')}</${Box}>
          <${P} small=${true}>${X('Easy: it went up, and now it goes down. That is the whole chapter. The derivative is your feet: its <b>sign</b> says up or down, and where the sign changes there is a peak or a valley. (Our analogy.)', 'سهلة: كانت طالعة وبقت نازلة. وده الفصل كله. المشتقة هي رجلك: <b>إشارتها</b> بتقول طالع ولا نازل، ومكان ما الإشارة تتغير فيه قمة أو قاع. (تشبيه من عندنا.)')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('A misprint in the slides or the book, corrected, or a small addition of ours.', 'غلطة مطبوعة في السلايدز أو الكتاب واتصلّحت، أو إضافة صغيرة من عندنا.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('You need Lecture 3: the power rule, and f ′ is the slope.', 'محتاج من محاضرة 3: قاعدة القوة، وإن المشتقة هي الميل.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">5</span><span className="t">${A ? html`الفصل الخامس<br/>تطبيقات المشتقة` : html`Chapter five<br/>Using the derivative`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Peaks, Valleys and Bends', 'قمم وقيعان وانحناءات')}</${H1}></div>
          <${Talk} who="dev">${X('I can differentiate anything now. What is it <b>for</b>?', 'بقيت أعرف أشتق أي حاجة. بس ده بيتعمل <b>ليه</b>؟')}</${Talk}>
          <${Talk} who="curve" flip=${true}>${X('To read me without drawing me. ' + tex`f'` + ' tells you where I <b>climb</b>, ' + tex`f''` + ' tells you how I <b>bend</b>.', 'عشان تقراني من غير ما ترسمني. ' + tex`f'` + ' بتقولك أنا <b>طالع</b> فين، و ' + tex`f''` + ' بتقولك أنا <b>بتني</b> إزاي.')}</${Talk}>
          <${P}>${X('Five methods: the <b>first derivative test</b>, <b>concavity</b>, the <b>second derivative test</b>, <b>optimization</b> and <b>motion</b>.', 'خمس طرق: <b>اختبار المشتقة الأولى</b>، و <b>التقعر</b>، و <b>اختبار المشتقة التانية</b>، ومسايل <b>أكبر وأقل قيمة</b>، و <b>الحركة</b>.')}</${P}>
          <${Hand} arrow="right">${t('One long question from here keeps coming back in the papers!', 'فيه سؤال مقالي كامل من هنا بيتكرر في الامتحانات!')}</${Hand}>`, t('Increasing and decreasing', 'التزايد والتناقص')),

        page(html`
          <${H1}>${t('Rising or falling?', 'طالعة ولا نازلة؟')}</${H1}>
          <${Def}>${X('<b>Increasing</b> in an interval: the graph continuously <b>rises</b> from left to right.' + texd`x_1<x_2\ \Rightarrow\ f(x_1)<f(x_2)` + '<b>Decreasing:</b> it continuously <b>falls</b>.' + texd`x_1<x_2\ \Rightarrow\ f(x_1)>f(x_2)`, '<b>متزايدة</b> <bdi dir="ltr">(increasing)</bdi> في فترة: الرسم <b>بيطلع</b> على طول من الشمال لليمين.' + texd`x_1<x_2\ \Rightarrow\ f(x_1)<f(x_2)` + '<b>متناقصة</b> <bdi dir="ltr">(decreasing)</bdi>: الرسم <b>بينزل</b> على طول.' + texd`x_1<x_2\ \Rightarrow\ f(x_1)>f(x_2)`)}</${Def}>
          <${P} small=${true}>${X('<b>At a point c:</b> f is increasing there if it is increasing in some open interval that contains c.', '<b>وعند نقطة c:</b> الدالة متزايدة لو هي متزايدة في فترة مفتوحة جواها c.')}</${P}>
          <${Svg} h=${96} label="Two pieces of a graph below the x-axis: one rising, one falling"><path className="g" d="M8 16H312" /><text x="300" y="34">x</text><path className="k" d="M24 84L136 30" /><path className="l" d="M184 30L296 84" /><text x="86" y="84">−9 → −2</text><text x="176" y="84">−2 → −9</text></${Svg}>
          <${Box} kind="watch">${S('The sign of y does not matter. Below the x-axis, <b>less negative</b> means increasing and <b>more negative</b> means decreasing.', 'إشارة y مالهاش دعوة. تحت محور x، لو القيم <b>بتقرب من الصفر</b> تبقى متزايدة، ولو <b>بتبعد عنه</b> تبقى متناقصة.')}</${Box}>`),

        page(html`
          <${H2}>${t('The First Derivative Rule', 'قاعدة المشتقة الأولى')}</${H2}>
          <${Def}>${X(texd`f'(a)>0\ \Rightarrow\ \text{increasing at }a` + texd`f'(a)<0\ \Rightarrow\ \text{decreasing at }a`, texd`f'(a)>0\ \Rightarrow\ \text{increasing at }a` + texd`f'(a)<0\ \Rightarrow\ \text{decreasing at }a`)}</${Def}>
          <${P} small=${true}>${X('Why? ' + tex`f'(a)` + ' is the slope of the tangent. The book adds: ' + tex`f'(x)=0` + ' on a <b>whole interval</b> means f is <b>constant</b> there.', 'ليه؟ لأن ' + tex`f'(a)` + ' هي ميل المماس. والكتاب بيزود: لو ' + tex`f'(x)=0` + ' على <b>فترة كاملة</b> تبقى الدالة <b>ثابتة</b>.')}</${P}>
          <${Box} kind="watch">${S('Look at the sign of ' + tex`f'` + ', <b>not of f</b>. For ' + tex`f=x^2+4x-21` + ': ' + tex`f(0)=-21` + ' but ' + tex`f'(0)=4` + ': <b>increasing</b>.', 'بص على إشارة ' + tex`f'` + ' <b>مش f</b>. في ' + tex`f=x^2+4x-21` + ' عندنا ' + tex`f(0)=-21` + ' بس ' + tex`f'(0)=4` + '، يبقى <b>متزايدة</b> عند الصفر.')}</${Box}>
          <${H2}>${t('Sketch from properties (lecture)', 'ارسم من الصفات (المحاضرة)')}</${H2}>
          <${P} small=${true}>${X(tex`f(-1)=0` + ', ' + tex`f'<0` + ' before it, ' + tex`f'(-1)=0` + ', ' + tex`f'>0` + ' after. A U touching the x-axis, like ' + tex`y=(x+1)^2` + ' ‡.', 'المعطى: ' + tex`f(-1)=0` + '، و ' + tex`f'<0` + ' قبلها، و ' + tex`f'(-1)=0` + '، و ' + tex`f'>0` + ' بعدها. يعني حرف U لامس محور x، زي ' + tex`y=(x+1)^2` + ' ‡.')}</${P}>
          <${Svg} h=${84} label="The graph of (x+1) squared, touching the x-axis at -1"><path className="g" d="M20 64H300M210 80V6" /><path className="c" d=${pth(x => (x + 1) ** 2, -2.45, .45, x => 210 + 60 * x, y => 64 - 26 * y)} /><${Pt} x=${150} y=${64} red=${true} /><text x="150" y="82" textAnchor="middle">(−1, 0)</text></${Svg}>`),

        page(html`
          <${H1}>${t('Critical values: the suspects', 'القيم الحرجة: المشتبه فيهم')}</${H1}>
          <${Def}>${X('<b>Critical value:</b> a number a in the domain of f with ' + tex`f'(a)=0` + '. The <b>critical point</b> is ' + tex`(a,f(a))` + '.<br/>The book adds: or ' + tex`f'(a)` + ' <b>does not exist</b> while f(a) is defined (a sharp corner, a vertical tangent).', 'الـ <b>critical value</b>: رقم a في الـ domain وعنده ' + tex`f'(a)=0` + '. والـ <b>critical point</b> هي ' + tex`(a,f(a))` + '.<br/>والكتاب بيزود: أو ' + tex`f'(a)` + ' <b>مش موجودة</b> والدالة معرّفة (ركن حاد أو مماس رأسي).')}</${Def}>
          <${Svg} h=${104} label="The graph of x cubed: flat at 0 but rising before and after"><path className="g" d="M40 52H280M160 100V4" /><path className="c" d=${pth(x => x ** 3, -1.4, 1.4, x => 160 + 75 * x, y => 52 - 17 * y)} /><path className="l" d="M122 52H198" /><${Pt} x=${160} y=${52} red=${true} /><text x="214" y="30" textAnchor="end">y = x³</text></${Svg}>
          <${Box} kind="watch">${S('A critical value is only a <b>candidate</b>. For ' + tex`y=x^3` + ', ' + tex`f'(0)=0` + ', but the graph rises before and after 0: no maximum, no minimum. The section calls it a <b>saddle point</b>.', 'القيمة الحرجة <b>مرشحة</b> بس. في ' + tex`y=x^3` + ' عندنا ' + tex`f'(0)=0` + ' لكن الرسم طالع قبل الصفر وبعده: لا قمة ولا قاع. والسكشن بيسميها <b>saddle point</b>.')}</${Box}>`, t('Critical values and extrema', 'القيم الحرجة والقمم والقيعان')),

        page(html`
          <${H2}>${t('Local or absolute?', 'محلية ولا مطلقة؟')}</${H2}>
          <${TB} cols="auto 1fr" rows=${[[t('local max', 'local max'), t('the graph changes from <b>increasing to decreasing</b>', 'الرسم كان <b>طالع وبقى نازل</b>')], ['local min', t('it changes from <b>decreasing to increasing</b>', 'الرسم كان <b>نازل وبقى طالع</b>')], ['absolute max', t('the <b>largest</b> value on the whole domain', '<b>أكبر</b> قيمة في الدالة كلها')], ['absolute min', t('the <b>smallest</b> value on the whole domain', '<b>أصغر</b> قيمة في الدالة كلها')]]} />
          <${P} small=${true}>${X('Relative = local. Absolute = global. <b>Extremum</b> (plural extrema) = a maximum or a minimum.', 'كلمة relative هي نفسها local، و absolute هي global. و <b>extremum</b> (جمعها extrema) يعني قمة أو قاع.')}</${P}>
          ${ex(t('The two slide graphs', 'رسمتين السلايد'), [t('Graph 1: max. value 5 at (2, 5), min. value 1 at (4, 1).', 'الرسمة 1: الأكبر 5 عند ' + b('(2, 5)') + ' والأصغر 1 عند ' + b('(4, 1)') + '.'), t('Graph 2: min. value 2 at the end point (0, 2) and <b>no max. value</b>, because it keeps rising.', 'الرسمة 2: الأصغر 2 عند الطرف ' + b('(0, 2)') + '، و <b>مفيش أكبر قيمة</b> لأنها طالعة على طول.')], true)}
          ${ex(t('Slide 25 ‡', 'سلايد 25 ‡'), [t('Slope 0 at x = −2 (local maximum) and at x = 0 (local minimum). The slide prints "x = −2 and x = −2"; the second must be 0.', 'الميل صفر عند ' + b('x = −2') + ' (قمة) وعند ' + b('x = 0') + ' (قاع). السلايد كاتبة ' + b('−2') + ' مرتين، والتانية المفروض 0.')])}`),

        page(html`<${Fig} name="ca-points" head=${t('Tap a point: what is it?', 'دوس على نقطة: دي إيه؟')} />`),

        page(html`
          <${H2}>${t('Book exercise 1, the answers', 'تمرين الكتاب الأول، الحل')}</${H2}>
          <${TB} head=${true} cols="auto 1.55fr 1fr" rows=${[[t('point', 'النقطة'), t('type', 'النوع'), t('extremum', 'النتيجة')],
            ['A (−5)', t('endpoint', 'طرف'), 'maximum'], ['B (−3.5)', t('critical, ' + tex`f'=0`, 'حرجة، ' + tex`f'=0`), 'minimum'], ['C (−2.7)', t('critical, vertical tangent', 'حرجة، مماس رأسي'), t('none', 'ولا حاجة')], ['D (−2)', t('critical, ' + tex`f'=0`, 'حرجة، ' + tex`f'=0`), 'maximum'],
            ['E (0.5)', t('critical, sharp corner', 'حرجة، ركن حاد'), 'minimum'], ['F (3)', t('critical, ' + tex`f'=0`, 'حرجة، ' + tex`f'=0`), 'maximum'], ['G (4)', t('neither: a hole', 'ولا حاجة: فتحة'), t('none', 'ولا حاجة')], ['H (5)', t('endpoint', 'طرف'), 'maximum']].map((r, i) => i ? [b(r[0]), r[1], r[2]] : r)} />
          <${Box} kind="watch">${S('The <b>lecture counts endpoints</b> as local extrema. The book says some people dispute it. In this course: count them.', '<b>المحاضرة بتحسب الأطراف</b> قمم وقيعان محلية. الكتاب بيقول فيه ناس معترضة. في المادة دي: احسبهم.')}</${Box}>
          <${Hand}>${t('Graph 2 has a jump (D), an asymptote (F) and an open end (I).', 'الرسمة التانية فيها قفزة وخط تقارب وطرف مفتوح.')}</${Hand}>`),

        page(html`
          <${TB} head=${true} cols="1.25fr 1fr" rows=${[[t('The question says', 'السؤال بيقول'), t('Give', 'اكتب')], [b('maximum at x ='), 'x'], [b('maximum value'), tex`y=f(x)`], [b('maximum point'), tex`(x,y)`]]} />
          <${P} small=${true}>${X('Always get y from the <b>original f</b>, never from ' + tex`f'` + '.', 'الـ y دايمًا من <b>f الأصلية</b>، مش من ' + tex`f'` + '.')}</${P}>
          ${exam(rq('r-4x', [4, 3], /^Thefunctionf\(x\)=4x−x2hasthemaximumatx=$/, /^Themaximumvalueofthefunctionf\(x\)=4x−x2is$/))}`),

        page(html`
          <${H1}>${t('The First Derivative Test', 'اختبار المشتقة الأولى')}</${H1}>
          <${P} small=${true}>${X('Suppose ' + tex`f'(a)=0` + '. Look at the sign of ' + tex`f'` + ' before a and after a.', 'عندك ' + tex`f'(a)=0` + '. بص على إشارة ' + tex`f'` + ' قبل a وبعدها.')}</${P}>
          <${TB} head=${true} cols="auto 1fr" rows=${[[t('sign of f ′', 'الإشارة'), t('at a there is', 'عند a فيه')], ['+ → −', t('a <b>local maximum</b>', '<b>قمة</b> (local maximum)')], ['− → +', t('a <b>local minimum</b>', '<b>قاع</b> (local minimum)')], [t('no change', 'ما اتغيرتش'), t('<b>no local extremum</b>', '<b>لا قمة ولا قاع</b>')]].map((r, i) => i && i < 3 ? [b(r[0]), r[1]] : r)} />
          <${Svg} h=${112} label="Three small graphs: a peak, a valley, and a flat step with no change"><path className="k" d=${pth(x => -x * x, -1, 0, x => 54 + 38 * x, y => 30 - 50 * y)} /><path className="l" d=${pth(x => -x * x, 0, 1, x => 54 + 38 * x, y => 30 - 50 * y)} /><path className="l" d=${pth(x => x * x, -1, 0, x => 160 + 38 * x, y => 80 - 50 * y)} /><path className="k" d=${pth(x => x * x, 0, 1, x => 160 + 38 * x, y => 80 - 50 * y)} /><path className="k" d=${pth(x => x ** 3, -1, 1, x => 266 + 38 * x, y => 55 - 25 * y)} /><${Pt} x=${54} y=${30} /><${Pt} x=${160} y=${80} /><${Pt} x=${266} y=${55} />
            <text x="54" y="106" textAnchor="middle">+ → −</text><text x="160" y="106" textAnchor="middle">− → +</text><text x="266" y="106" textAnchor="middle">+ → +</text></${Svg}>
          <${Talk} who="lens">${X('The zero of ' + tex`f'` + ' is not the answer. The <b>change of sign</b> is.', 'صفر المشتقة مش هو الإجابة. الإجابة هي <b>تغير الإشارة</b>.')}</${Talk}>`, t('First derivative test', 'اختبار المشتقة الأولى')),

        page(html`
          <${H2}>${t('Five steps, every time', 'خمس خطوات كل مرة')}</${H2}>
          <${OL} items=${A ? ['هات ' + tex`f'(x)` + ' و <b>حللها عوامل</b>.', 'ساوي ' + tex`f'(x)=0` + ' وهات القيم الحرجة.', 'حطهم على <b>خط الأعداد</b> فيقسموه فترات.', 'خد <b>رقم من كل فترة</b> وعوّض في ' + tex`f'` + ' واكتب الإشارة.', 'الموجب متزايدة والسالب متناقصة. ومكان ما الإشارة <b>تتغير</b> فيه max أو min، وهات y من f.'] : ['Find ' + tex`f'(x)` + ' and <b>factor</b> it.', 'Solve ' + tex`f'(x)=0` + ': the critical values.', 'Put them on the <b>number line</b>: they cut it into intervals.', 'Test <b>one number from each interval</b> in ' + tex`f'` + ' and write + or −.', '+ is increasing, − is decreasing. Decide max or min where the sign <b>changes</b>, and get y from f.']} />
          <${Box} kind="watch">${S('Do not assume the signs always go +, −, +. A <b>squared factor</b> such as ' + tex`x^2` + ' never changes sign, and a <b>negative leading coefficient</b> gives −, +, −.', 'أوعى تحفظ إن الترتيب دايمًا ' + b('+, −, +') + '. <b>العامل المربع</b> زي ' + tex`x^2` + ' مابيغيرش الإشارة، ولو <b>المعامل الأول سالب</b> الترتيب بيبقى ' + b('−, +, −') + '.')}</${Box}>
          <${P} small=${true}>${X('<b>The slide\'s note:</b> if two consecutive intervals do not alternate between increasing and decreasing, there is no relative maximum or minimum at the x between them.', '<b>ملاحظة السلايد:</b> لو فترتين ورا بعض ليهم نفس الاتجاه، يبقى الـ x اللي بينهم لا قمة ولا قاع.')}</${P}>`),

        page(html`
          <${H2}>${t('The lecture example', 'مثال المحاضرة')}</${H2}>
          <${P} small=${true}>${X('Find the local maximum and minimum points (also in the First rev):', 'هات نقط القمة والقاع المحلية (وموجود كمان في الـ First rev):')}${X(texd`f(x)=6x^3+\tfrac32x^2-3x+3`, texd`f(x)=6x^3+\tfrac32x^2-3x+3`)}</${P}>
          ${ex(t('Steps 1 and 2: power rule, factor, solve', 'الخطوتين 1 و 2: قاعدة القوة، حلل، وحل'), [texd`f'(x)=18x^2+3x-3`, texd`=(9x-3)(2x+1)=0`, texd`x=\tfrac13,\qquad x=-\tfrac12`], true)}
          ${ex(t('The y values, from the original f', 'قيم y من الدالة الأصلية'), [texd`f\left(\tfrac13\right)=\tfrac{6}{27}+\tfrac{3}{18}-1+3=\tfrac{43}{18}`, texd`f\left(-\tfrac12\right)=-\tfrac68+\tfrac38+\tfrac32+3=\tfrac{33}{8}`])}
          <${Hand}>${t('Next page: steps 3, 4 and 5 on the number line.', 'الصفحة الجاية: الخطوات 3 و 4 و 5 على خط الأعداد.')}</${Hand}>`),

        page(html`<${Fig} name="ca-signchart" head=${t('Build the sign chart', 'ابني جدول الإشارات')} />`),

        page(html`
          <${H2}>${t('The same chart on paper', 'نفس الجدول على الورقة')}</${H2}>
          <${TB} head=${true} cols="1.2fr 1fr 1.25fr 1fr" rows=${[['', tex`x<-\frac12`, t('between', 'بينهم'), tex`x>\frac13`], [tex`9x-3`, '−', '−', '+'], [tex`2x+1`, '−', '+', '+'], [tex`f'(x)`, '<b>+</b>', '<b>−</b>', '<b>+</b>'], ['f', '↗', '↘', '↗']]} />
          <${P} small=${true}>${X('Multiply the signs: (−)(−) = +, (−)(+) = −, (+)(+) = +. Check: ' + tex`f'(-1)=12` + ', ' + tex`f'(0)=-3` + ', ' + tex`f'(1)=18` + '.', 'اضرب الإشارات: سالب في سالب موجب، وسالب في موجب سالب. واتأكد: ' + tex`f'(-1)=12` + ' و ' + tex`f'(0)=-3` + ' و ' + tex`f'(1)=18` + '.')}</${P}>
          ${ex(t('Step 5: the answer', 'الخطوة 5: الإجابة'), [t('Increasing on ' + tex`\left(-\infty,-\frac12\right)` + ' and ' + tex`\left(\frac13,\infty\right)`, 'متزايدة على ' + tex`\left(-\infty,-\frac12\right)` + ' و ' + tex`\left(\frac13,\infty\right)`), t('Decreasing on ' + tex`\left(-\frac12,\frac13\right)`, 'متناقصة على ' + tex`\left(-\frac12,\frac13\right)`), t('Local maximum ' + tex`\left(-\frac12,\frac{33}{8}\right)`, 'القمة ' + tex`\left(-\frac12,\frac{33}{8}\right)`), t('Local minimum ' + tex`\left(\frac13,\frac{43}{18}\right)`, 'القاع ' + tex`\left(\frac13,\frac{43}{18}\right)`)], true)}`),

        page(html`${exam(rq('r-fdt', 2, /^Thelocalmaximumpointoff\(x\)=6x3/, /=x3−12x2\+36x\+1isincreasingis$/))}`),

        page(html`
          <${H2}>${t('Four functions from the book', 'أربع دوال من الكتاب')}</${H2}>
          ${ex('<bdi dir="ltr">a)</bdi> ' + tex`f(x)=x^2+4x-21`, [texd`f'(x)=2x+4=0\Rightarrow x=-2`, texd`f'(-3)=-2,\quad f'(-1)=2`, t('Decreasing on ' + tex`(-\infty,-2)` + ', increasing on ' + tex`(-2,\infty)` + '.', 'متناقصة على ' + tex`(-\infty,-2)` + ' ومتزايدة على ' + tex`(-2,\infty)` + '.'), texd`f(-2)=4-8-21=-25`, t('− to +: <b>relative minimum</b> (−2, −25).', 'من سالب لموجب: <b>قاع</b> ' + b('(−2, −25)') + '.')], true)}
          ${ex('<bdi dir="ltr">b)</bdi> ' + tex`f(x)=5x+4`, [t(tex`f'(x)=5` + ' is never zero: <b>no critical number</b>, only one interval ' + tex`(-\infty,\infty)` + '. 5 is positive, so f always increases and has no extremum.', 'المشتقة ' + tex`f'(x)=5` + ' عمرها ما تبقى صفر: <b>مفيش قيم حرجة</b> وفترة واحدة بس ' + tex`(-\infty,\infty)` + '. والـ 5 موجبة يبقى طالعة على طول من غير قمة ولا قاع.')])}`),

        page(html`
          ${ex('<bdi dir="ltr">c)</bdi> ' + tex`f(x)=2x^3+3x^2-36x`, [texd`f'(x)=6x^2+6x-36`, texd`=6(x+3)(x-2)=0`, texd`x=-3,\qquad x=2`, texd`f'(-5)=84,\quad f'(0)=-36`, texd`f'(3)=36`], true)}
          ${ex(t('Signs +, −, +', 'الإشارات ' + b('+, −, +')), [t('Increasing on ' + tex`(-\infty,-3)` + ' and ' + tex`(2,\infty)` + ', decreasing on ' + tex`(-3,2)` + '.', 'متزايدة على ' + tex`(-\infty,-3)` + ' و ' + tex`(2,\infty)` + '، ومتناقصة على ' + tex`(-3,2)` + '.'), texd`f(-3)=-54+27+108=81`, texd`f(2)=16+12-72=-44`, t('<b>Relative maximum</b> (−3, 81), <b>relative minimum</b> (2, −44).', '<b>القمة</b> ' + b('(−3, 81)') + ' و <b>القاع</b> ' + b('(2, −44)') + '.')], true)}
          <${P} small=${true}>${X('‡ The book\'s text prints the intervals (−3, −2) and (3, ∞). Its own table has the right ones: (−3, 2) and (2, ∞).', '‡ كلام الكتاب كاتب الفترات ' + b('(−3, −2)') + ' و ' + b('(3, ∞)') + '. والجدول بتاعه نفسه صح: ' + b('(−3, 2)') + ' و ' + b('(2, ∞)') + '.')}</${P}>`),

        page(html`
          ${ex('<bdi dir="ltr">d)</bdi> ' + tex`f(x)=3x^3-2x^4`, [texd`f'(x)=9x^2-8x^3`, texd`=9x^2\left(1-\tfrac89x\right)=0`, texd`x=0,\qquad x=\tfrac98`, texd`f'(-1)=17,\quad f'(1)=1`, texd`f'(2)=-28`], true)}
          ${ex(t('Signs +, +, −', 'الإشارات ' + b('+, +, −')), [t('At 0: positive to positive, so (0, 0) is <b>not a relative extremum</b>.', 'عند الصفر: من موجب لموجب، يبقى ' + b('(0, 0)') + ' <b>لا قمة ولا قاع</b>.'), t('At ' + tex`\frac98` + ': positive to negative, a <b>relative maximum</b>.', 'عند ' + tex`\frac98` + ': من موجب لسالب، يبقى <b>قمة</b>.'), texd`f\left(\tfrac98\right)=3\left(\tfrac98\right)^3-2\left(\tfrac98\right)^4`, texd`=\tfrac{2187}{2048}\approx1.07`, t('There is no relative minimum.', 'ومفيش قاع خالص.')], true)}
          <${P} small=${true}>${X('‡ The book\'s text says "over (0, 8/9)"; the critical number is 9/8.', '‡ الكتاب كاتب الفترة لحد ' + tex`\frac89` + '، والقيمة الحرجة ' + tex`\frac98` + '.')}</${P}>`),

        page(html`${exam(rq('r-book', [2, 4, 2], /f\(x\)=x2\+4x−21decrease/, /criticalnumbersoff\(x\)=2x3/, /criticalnumberc=0/), fromBook)}`),

        page(html`
          <${H1}>${t('Which way does it bend?', 'بيتني على فين؟')}</${H1}>
          <${Def}>${X('<b>Concave up at a (∪):</b> near a the graph lies <b>above its tangent line</b>. The <b>slope increases</b> from left to right.<br/><b>Concave down at a (∩):</b> near a the graph lies <b>below its tangent line</b>. The <b>slope decreases</b>.', 'الـ <b>concave up</b> عند a (∪): الرسم حوالين a <b>فوق المماس</b> بتاعه، و <b>الميل بيزيد</b> وإنت ماشي يمين.<br/>والـ <b>concave down</b> عند a (∩): الرسم <b>تحت المماس</b> بتاعه، و <b>الميل بيقل</b>.')}</${Def}>
          <${Svg} h=${98} label="A cup above its tangent and a cap below its tangent"><path className="c" d=${pth(x => x * x, -1, 1, x => 80 + 60 * x, y => 78 - 66 * y)} /><path className="l" d=${pth(x => .09 + .6 * (x - .3), -.2, 1.05, x => 80 + 60 * x, y => 78 - 66 * y)} /><path className="c" d=${pth(x => -x * x, -1, 1, x => 240 + 60 * x, y => 16 - 66 * y)} /><path className="l" d=${pth(x => -.09 - .6 * (x - .3), -.2, 1.05, x => 240 + 60 * x, y => 16 - 66 * y)} /><text x="80" y="24" textAnchor="middle" className="b">∪</text><text x="240" y="76" textAnchor="middle" className="b">∩</text></${Svg}>
          <${Def}>${X('<b>Second Derivative Rule</b>' + texd`f''(a)>0\ \Rightarrow\ \text{concave up at }a` + texd`f''(a)<0\ \Rightarrow\ \text{concave down at }a`, '<b>قاعدة المشتقة التانية</b>' + texd`f''(a)>0\ \Rightarrow\ \text{concave up at }a` + texd`f''(a)<0\ \Rightarrow\ \text{concave down at }a`)}</${Def}>
          <${Hand}>${t('Our memory trick: + smiles ∪, − frowns ∩.', 'حيلة من عندنا: الموجب بيضحك ∪ والسالب مكشّر ∩.')}</${Hand}>`, t('Concavity and inflection', 'التقعر ونقط الانقلاب')),

        page(html`<${Fig} name="ca-bend" head=${t('Four ways to go', 'أربع حالات')} />`),

        page(html`
          <${H2}>${t('The four scenarios (slide 18)', 'الحالات الأربعة (سلايد 18)')}</${H2}>
          <${TB} head=${true} cols="auto auto 1fr" rows=${[[tex`f'`, tex`f''`, t('f at a', 'الدالة عند a')], ['+', '+', t('increasing, concave up: steeper', 'طالعة و ∪: بتسرّع')], ['+', '−', t('increasing, concave down: flatter', 'طالعة و ∩: بتهدى')], ['−', '+', t('decreasing, concave up: flatter', 'نازلة و ∪: بتهدى')], ['−', '−', t('decreasing, concave down: steeper', 'نازلة و ∩: بتسرّع')]]} />
          <${H2}>${t('Use two of them (lecture)', 'استخدم حالتين منهم (المحاضرة)')}</${H2}>
          <${P} small=${true}>${X('f lives only on ' + tex`x\ge0` + ', passes (0, 0) and (5, 6), ' + tex`f'>0` + ' always, ' + tex`f''<0` + ' before 5, ' + tex`f''(5)=0` + ', ' + tex`f''>0` + ' after 5.', 'الدالة معرّفة لـ ' + tex`x\ge0` + ' بس، وبتعدي على ' + b('(0, 0)') + ' و ' + b('(5, 6)') + '، و ' + tex`f'>0` + ' دايمًا، و ' + tex`f''<0` + ' قبل 5، و ' + tex`f''(5)=0` + '، و ' + tex`f''>0` + ' بعدها.')}</${P}>
          <${Svg} h=${122} label="A curve from (0,0) that rises, bends down until (5,6), then bends up"><path className="g" d="M40 112H300M46 118V6" /><path className="c" d=${pth(x => 6 + .4 * (x - 5) + .032 * (x - 5) ** 3, 0, 8.9, x => 46 + 26 * x, y => 112 - 10.5 * y)} /><${Pt} x=${46} y=${112} /><${Pt} x=${176} y=${49} red=${true} /><text x="180" y="70">(5, 6)</text><text x="96" y="40" className="b">∩</text><text x="262" y="60" className="b">∪</text></${Svg}>
          <${P} small=${true}>${X('(5, 6) is an inflection point, not a maximum or a minimum: it rises everywhere.', 'النقطة ' + b('(5, 6)') + ' انقلاب، ومش قمة ولا قاع لأنها طالعة على طول.')}</${P}>`),

        page(html`
          <${H2}>${t('Inflection points', 'نقط الانقلاب')}</${H2}>
          <${Def}>${X('<b>Inflection point:</b> a point on the graph where f is <b>continuous</b> and the graph changes from concave up to concave down, or vice versa. There the graph <b>crosses its tangent line</b>.', 'الـ <b>inflection point</b>: نقطة الدالة عندها <b>متصلة</b> والرسم بيتغير من concave up لـ concave down أو العكس. وعندها الرسم <b>بيقطع المماس</b>.')}</${Def}>
          <${OL} items=${A ? ['هات ' + tex`f''(x)` + '.', 'ساوي ' + tex`f''(x)=0` + ': دي نقط انقلاب <b>محتملة</b>.', 'جرّب رقم من كل فترة في ' + tex`f''` + '.', 'الموجب ∪ والسالب ∩.', 'لو الإشارة <b>اتغيرت</b> عند b تبقى ' + tex`(b,f(b))` + ' نقطة انقلاب.'] : ['Find ' + tex`f''(x)` + '.', 'Solve ' + tex`f''(x)=0` + ': the <b>possible</b> inflection points.', 'Test one number from each interval in ' + tex`f''` + '.', '+ is concave up, − is concave down.', 'If the sign <b>changes</b> at b, then ' + tex`(b,f(b))` + ' is an inflection point.']} />
          <${Box} kind="watch">${S('The slide warns: it is <b>not</b> where the graph changes from increasing to decreasing. It is where it changes its <b>concavity</b>.', 'السلايد بتحذر: دي <b>مش</b> المكان اللي الرسم بيتغير فيه من طالع لنازل. دي مكان تغير <b>التقعر</b>.')}</${Box}>`),

        page(html`
          ${ex(t('Quick example: ' + tex`f(x)=x^3-12x+5`, 'مثال سريع: ' + tex`f(x)=x^3-12x+5`), [texd`f'(x)=3x^2-12`, texd`f''(x)=6x=0\Rightarrow x=0`, t(tex`f''(-1)=-6` + ', ' + tex`f''(1)=6` + ': ∩ on ' + tex`(-\infty,0)` + ', ∪ on ' + tex`(0,\infty)` + ', inflection point (0, 5).', 'الإشارة: ' + tex`f''(-1)=-6` + ' و ' + tex`f''(1)=6` + '. يعني ∩ على ' + tex`(-\infty,0)` + ' و ∪ على ' + tex`(0,\infty)` + '، والانقلاب ' + b('(0, 5)') + '.')], true)}
          <${Box} kind="watch">${S(tex`f''(b)=0` + ' alone is not enough. ' + tex`f=x^4` + ' has ' + tex`f''=12x^2` + ': 0 at 0, positive on both sides, so <b>no</b> inflection point.', 'الصفر لوحده مش كفاية. الدالة ' + tex`f=x^4` + ' عندها ' + tex`f''=12x^2` + ': صفر عند 0 بس موجبة من الناحيتين، يبقى <b>مفيش</b> انقلاب.')}</${Box}>
          ${exam(rq('r-infl', 4, /^Thegraphofg\(x\)=x3−6x2hasapoint/))}`),

        page(html`
          <${H1}>${t('The Second Derivative Test', 'اختبار المشتقة التانية')}</${H1}>
          <${Def}>${X('Suppose ' + tex`f'(a)=0` + '.' + texd`f''(a)<0\ \Rightarrow\ \text{local maximum}` + texd`f''(a)>0\ \Rightarrow\ \text{local minimum}`, 'عندك ' + tex`f'(a)=0` + '.' + texd`f''(a)<0\ \Rightarrow\ \text{local maximum}` + texd`f''(a)>0\ \Rightarrow\ \text{local minimum}`)}</${Def}>
          <${Talk} who="dev">${X('Negative gives a <b>maximum</b>? That feels backwards.', 'السالب يدّي <b>قمة</b>؟ حاساها بالعكس.')}</${Talk}>
          <${Talk} who="curve" flip=${true}>${X('Look at the shape. Negative is ∩, and a cap has its <b>top</b> in the middle. Positive is ∪: its <b>bottom</b> is in the middle.', 'بص على الشكل. السالب ∩ وفي نصه <b>قمة</b>. والموجب ∪ وفي نصه <b>قاع</b>.')}</${Talk}>
          <${Box} kind="watch">${S('If ' + tex`f''(a)=0` + ' the test tells you <b>nothing</b>. Go back to the first derivative test: the sign of ' + tex`f'` + ' on both sides.', 'لو ' + tex`f''(a)=0` + ' الاختبار <b>مش بيقول حاجة</b>. ارجع لاختبار المشتقة الأولى وبص على إشارة ' + tex`f'` + ' من الناحيتين.')}</${Box}>`, t('Second derivative test', 'اختبار المشتقة التانية')),

        page(html`
          <${H2}>${X('Lecture: ' + tex`f(x)=x^3+6x^2+9x`, 'المحاضرة: ' + tex`f(x)=x^3+6x^2+9x`)}</${H2}>
          ${ex(t('Critical values', 'القيم الحرجة'), [texd`f'(x)=3x^2+12x+9`, texd`=(3x+9)(x+1)=0`, texd`x=-3,\qquad x=-1`, texd`f''(x)=6x+12`], true)}
          ${ex(t('Test −3', 'جرّب ' + b('−3')), [texd`f''(-3)=-18+12=-6<0`, t('A local <b>maximum</b>.', 'يعني <b>قمة</b>.'), texd`f(-3)=-27+54-27=0`])}
          ${ex(t('Test −1', 'جرّب ' + b('−1')), [texd`f''(-1)=-6+12=6>0`, t('A local <b>minimum</b>.', 'يعني <b>قاع</b>.'), texd`f(-1)=-1+6-9=-4`])}
          <${P} small=${true}>${X('The points: (−3, 0) and (−1, −4). The concavity changes at x = −2: inflection point (−2, −2) ‡.', 'النقط: ' + b('(−3, 0)') + ' و ' + b('(−1, −4)') + '. والتقعر بيتغير عند ' + b('−2') + ': الانقلاب ' + b('(−2, −2)') + ' ‡.')}</${P}>`),

        page(html`<${Fig} name="ca-three" head=${t('One x, three answers', 'رقم x واحد وتلات إجابات')} />`),

        page(html`
          <${H2}>${t('Reading the graphs of f ′ and f ″', 'قراءة رسمة المشتقتين')}</${H2}>
          <${TB} head=${true} cols="auto 1fr" rows=${[[t('function', 'الدالة'), t('tells you about (slide 46)', 'بتقولك عن (سلايد 46)')], [tex`f(x)`, t('<b>where</b> things are on the graph', '<b>مكان</b> النقط على الرسم')], [tex`f'(x)`, t('the <b>slope</b>', '<b>الميل</b>')], [tex`f''(x)`, t('the <b>concavity</b>', '<b>التقعر</b>')]]} />
          ${ex(t('Lecture: why does f have a relative minimum at x = 10?', 'المحاضرة: ليه الدالة عندها قاع عند 10؟'), [t('The graph of ' + tex`f'` + ' <b>crosses the x-axis</b> at 10, so ' + tex`f'(10)=0` + ': slope 0.', 'رسمة ' + tex`f'` + ' <b>بتقطع محور x</b> عند 10، يبقى ' + tex`f'(10)=0` + ' والميل صفر.'), t('The graph of ' + tex`f''` + ' is <b>above</b> the x-axis at 10, so ' + tex`f''(10)>0` + ': concave up.', 'رسمة ' + tex`f''` + ' <b>فوق</b> المحور عند 10، يبقى ' + tex`f''(10)>0` + ' والشكل ∪.'), t('Slope 0 and concave up: a <b>relative minimum</b>.', 'ميل صفر مع ∪ يبقى <b>قاع</b>.')], true)}
          <${Box} kind="brain">${S('On the graph of ' + tex`f'` + ', what does its <b>lowest point</b> tell you about f? The next page needs it.', 'على رسمة ' + tex`f'` + '، <b>أوطى نقطة</b> فيها بتقولك إيه عن f؟ هتحتاجها في الصفحة الجاية.')}</${Box}>`),

        page(html`
          <${H2}>${t('The drug in the blood (lecture)', 'الدوا في الدم (المحاضرة)')}</${H2}>
          <${P} small=${true}>${X(tex`f(t)` + ' is the amount of a drug in the blood after t hours. The figure shows ' + tex`f'` + ' and ' + tex`f''` + '.', 'الدالة ' + tex`f(t)` + ' هي كمية الدوا في الدم بعد t ساعة. والرسمة فيها ' + tex`f'` + ' و ' + tex`f''` + '.')}</${P}>
          ${ex(t('(a) At t = 5: increasing or decreasing?', 'المطلوب a: عند 5 ساعات بتزيد ولا بتقل؟'), [t(tex`f'(5)=-4` + ' is negative: the amount is <b>decreasing</b>.', 'عندنا ' + tex`f'(5)=-4` + ' سالبة: الكمية <b>بتقل</b>.')])}
          ${ex(t('(b) Concave up or down at t = 5?', 'المطلوب b: التقعر عند 5؟'), [t(tex`f''(5)=0.5` + ' is positive: <b>concave up</b>.', 'عندنا ' + tex`f''(5)=0.5` + ' موجبة: <b>concave up</b>.')])}
          ${ex(t('(c) When does it decrease the fastest?', 'المطلوب c: إمتى بتقل أسرع حاجة؟'), [t('Where ' + tex`f'` + ' is <b>smallest</b>, its lowest point: <b>t = 4</b>. There ' + tex`f''=0` + '.', 'مكان <b>أقل قيمة</b> لـ ' + tex`f'` + '، يعني أوطى نقطة فيها: <b>' + b('t = 4') + '</b>. وعندها ' + tex`f''=0` + '.')], true)}
          <${Hand} red=${true}>${t('Fastest fall = most negative slope, not f = 0!', 'أسرع نزول = أكبر ميل سالب، مش أقل كمية!')}</${Hand}>`),

        page(html`${exam(mq('q-drug', /Afteradrugistaken/), fromLec)}`),
        page(html`${exam(mq('q-2nd', /thesecondderivativetestatx=−3gives/), fromLec)}`),

        page(html`
          <${Fireside} sub=${t('Tonight: the two tests. (Our own dialogue.)', 'الليلة: الاختبارين مع بعض. (حوار من عندنا.)')} />
          <${Chat} names=${[t('First test', 'الاختبار الأول'), t('Second test', 'الاختبار التاني')]} lines=${A ? [
            [0, 'أنا بشتغل <b>دايمًا</b>. أبص قبل وبعد وأقول قمة ولا قاع.'], [1, 'وأنا أسرع: رقم واحد في المشتقة التانية وخلاص.'],
            [0, 'لحد ما تطلع بصفر، وساعتها تسكت.'], [1, 'صح. زي القوس أس 4: بترجعوا لك إنت.'],
            [0, 'وأنا بدّي فترات التزايد والتناقص كمان.'], [1, 'بس محتاج جدول إشارات. لو المطلوب max و min بس، أنا أوفر.'],
            [0, 'يعني الاختيار حسب السؤال.'], [1, 'بالظبط. ونفس الإجابة من الاتنين.']
          ] : [
            [0, 'I <b>always</b> work. I look before and after, and say peak or valley.'], [1, 'I am faster: one number in the second derivative, done.'],
            [0, 'Until you get 0. Then you say nothing.'], [1, 'True. For a bracket to the power 4 they go back to you.'],
            [0, 'And I give the increasing and decreasing intervals too.'], [1, 'But you need a sign table. If only max and min are asked, I am cheaper.'],
            [0, 'So the question decides.'], [1, 'Exactly. And we always agree.']
          ]} />`),

        page(html`
          <${H2}>${t('Which test do I use?', 'أستخدم أنهي اختبار؟')}</${H2}>
          <${TB} head=${true} cols="auto 1fr 1fr" rows=${[[t('test', 'الاختبار'), t('best when', 'الأنسب لما'), t('weak point', 'عيبه')], [t('First', 'الأول'), t('increasing and decreasing are asked too', 'السؤال عايز التزايد والتناقص كمان'), t('needs a sign table', 'محتاج جدول إشارات')], [t('Second', 'التاني'), t('only max and min, and ' + tex`f''` + ' is easy', 'المطلوب max و min بس و ' + tex`f''` + ' سهلة'), t('says nothing if ' + tex`f''(a)=0`, 'ساكت لو ' + tex`f''(a)=0`)]]} />
          <${Dumb} qa=${A ? [['لو الدالة فيها ' + tex`e^x` + ' أو ln؟', 'نفس الاختبارين بالظبط. أمثلة First rev، ' + tex`f=-1+(x-1)^2e^x` + ' و ' + tex`\frac{\ln x+1}{x}` + '، محلولة في <b>محاضرة 6</b> لأنها محتاجة قواعد مشتقة e و ln.'], ['المشتقة صفر معناها قمة أو قاع؟', 'معناها المماس أفقي بس. في ' + tex`3x^3-2x^4` + ' المشتقة صفر عند 0، بس ' + tex`f'(-1)=17` + ' و ' + tex`f'(1)=1` + ' الاتنين موجبين: ولا حاجة.']] : [['What if the function has ' + tex`e^x` + ' or ln?', 'Exactly the same two tests. The First rev examples ' + tex`f=-1+(x-1)^2e^x` + ' and ' + tex`\frac{\ln x+1}{x}` + ' are solved in <b>Lecture 6</b>, because they need the rules of e and ln.'], ['Does f ′ = 0 mean a maximum or a minimum?', 'Only a horizontal tangent. In ' + tex`3x^3-2x^4` + ' it is 0 at 0, but ' + tex`f'(-1)=17` + ' and ' + tex`f'(1)=1` + ' are both positive: nothing there.']]} />`),

        page(html`
          <${Box} kind="pencil">${S('What is at x = a? <b>M</b> maximum, <b>m</b> minimum, <b>I</b> inflection point, <b>?</b> you cannot say yet.', 'فيه إيه عند a؟ الحرف <b>M</b> قمة، و <b>m</b> قاع، و <b>I</b> انقلاب، و <b>?</b> لسه مانعرفش.')}
          <${Sort} id="s-what" bins=${[['M', t('maximum', 'قمة')], ['m', t('minimum', 'قاع')], ['I', t('inflection', 'انقلاب')], ['?', t('unknown', 'مانعرفش')]]} items=${[
            [t(tex`f'` + ' goes + to −', 'إشارة ' + tex`f'` + ' من موجب لسالب'), 0], [t(tex`f''` + ' goes − to +', 'إشارة ' + tex`f''` + ' من سالب لموجب'), 2], [t(tex`f'(a)=0,\ f''(a)=6`, tex`f'(a)=0,\ f''(a)=6`), 1], [t(tex`f'(a)=0,\ f''(a)=0`, tex`f'(a)=0,\ f''(a)=0`), 3], [t(tex`f'` + ' goes − to +', 'إشارة ' + tex`f'` + ' من سالب لموجب'), 1], [t(tex`f'(a)=0,\ f''(a)=-2`, tex`f'(a)=0,\ f''(a)=-2`), 0]]} /></${Box}>
          <${Hand}>${t('Our own drill, before the big question.', 'تدريب من عندنا قبل السؤال الكبير.')}</${Hand}>`),

        page(html`
          <${H1}>${t('The full exam question', 'سؤال الامتحان الكامل')}</${H1}>
          <${P} small=${true}>${X('Solved in the section and in the First rev:', 'محلول في السكشن وفي الـ First rev:')}${X(texd`f(x)=x^3-3x^2-9x+3`, texd`f(x)=x^3-3x^2-9x+3`)}</${P}>
          ${ex(t('(i) Domain', 'الخطوة (i): الـ domain'), [t('A polynomial: all real numbers R.', 'كثيرة حدود: كل الأعداد الحقيقية R.')])}
          ${ex(t('(ii) Critical points', 'الخطوة (ii): النقط الحرجة'), [texd`f'(x)=3x^2-6x-9=0`, texd`x^2-2x-3=0`, texd`(x+1)(x-3)=0`, texd`x=-1,\qquad x=3`, texd`f(-1)=-1-3+9+3=8`, texd`f(3)=27-27-27+3=-24`], true)}
          <${Hand}>${t('Divide by 3 to factor, but keep the real f ′ for the next steps.', 'اقسم على 3 عشان تحلل، بس سيب المشتقة الأصلية للي جاي.')}</${Hand}>`, t('The full question: cubic', 'السؤال الكامل: تكعيبية')),

        page(html`
          ${ex(t('(iii) Sign of f ′', 'الخطوة (iii): إشارة المشتقة الأولى'), [texd`f'(-2)=15,\quad f'(0)=-9`, texd`f'(4)=15`, t('Increasing on ' + tex`(-\infty,-1)\cup(3,\infty)`, 'متزايدة على ' + tex`(-\infty,-1)\cup(3,\infty)`), t('Decreasing on ' + tex`(-1,3)`, 'متناقصة على ' + tex`(-1,3)`)], true)}
          ${ex(t('(iv) Max and min', 'الخطوة (iv): القمة والقاع'), [t('At −1: + to −, local <b>maximum</b> point (−1, 8).', 'عند ' + b('−1') + ' من موجب لسالب: <b>قمة</b> ' + b('(−1, 8)') + '.'), t('At 3: − to +, local <b>minimum</b> point (3, −24).', 'عند 3 من سالب لموجب: <b>قاع</b> ' + b('(3, −24)') + '.')], true)}
          <${P} small=${true}>${X('The section writes open intervals as ]a, b[. It means the same as (a, b).', 'السكشن بيكتب الفترة المفتوحة ' + b(']a, b[') + ' وهي نفسها ' + b('(a, b)') + '.')}</${P}>
          <${Talk} who="lens">${X('Write the test numbers. "' + tex`f'(0)=-9` + '" on the paper is the proof of your minus.', 'اكتب أرقام التجربة. كتابة ' + tex`f'(0)=-9` + ' في الورقة هي إثبات السالب بتاعك.')}</${Talk}>`),

        page(html`
          ${ex(t('(v) Second derivative', 'الخطوة (v): المشتقة التانية'), [texd`f''(x)=6x-6=0\Rightarrow x=1`, texd`f(1)=1-3-9+3=-8`], true)}
          ${ex(t('(vi) Concavity', 'الخطوة (vi): التقعر'), [texd`f''(0)=-6,\qquad f''(2)=6`, t('Concave down on ' + tex`(-\infty,1)` + ', up on ' + tex`(1,\infty)` + '. The sign changes: (1, −8) is an <b>inflection point</b>.', 'الشكل ∩ على ' + tex`(-\infty,1)` + ' و ∪ على ' + tex`(1,\infty)` + '. الإشارة اتغيرت: ' + b('(1, −8)') + ' <b>انقلاب</b>.')], true)}
          <${TB} head=${true} cols="auto 1fr 1fr 1fr 1fr" rows=${[['x', b('…−1'), b('−1…1'), b('1…3'), b('3…')], [tex`f'`, '+', '−', '−', '+'], [tex`f''`, '−', '−', '+', '+'], ['f', '↗ ∩', '↘ ∩', '↘ ∪', '↗ ∪']]} />
          <${P} small=${true}>${X('‡ The section photo writes ' + tex`f''=2x-2` + ', from the divided equation. Same zero, but the correct one is ' + tex`6x-6` + '.<br/><b>Check:</b> the inflection point of a cubic is halfway between max and min ‡: ' + tex`\frac{-1+3}{2}=1` + ', ' + tex`\frac{8+(-24)}{2}=-8` + '.', '‡ صورة السكشن كاتبة ' + tex`f''=2x-2` + ' من المعادلة بعد القسمة. الصفر واحد بس الصح ' + tex`6x-6` + '.<br/><b>اتأكد:</b> انقلاب التكعيبية في النص بين القمة والقاع ‡: ' + tex`\frac{-1+3}{2}=1` + ' و ' + tex`\frac{8+(-24)}{2}=-8` + '.')}</${P}>`),

        page(html`<${Fig} name="ca-cubic" head=${t('The whole answer on one picture', 'الإجابة كلها على رسمة واحدة')} />`),

        page(html`${exam(rq('r-cub', 2, /=x3−3x2−9x\+3isdecreasingis$/, /^Thelocalminimumpointofthegraph/, /=x3−3x2−9x\+3isconcavedownis$/))}`),

        page(html`
          <${Box} kind="pencil" title=${t('Written: Final 2021/22, Midterm 2023/24 A', 'مقالي: فاينل 2021/22 وميدترم 2023/24 A')}>${S(tex`f(x)=x^3-3x^2-9x+1` + '.<br/>a) Intervals of increase and decrease, local maximum and minimum.', 'الدالة ' + tex`f(x)=x^3-3x^2-9x+1` + '.<br/>المطلوب a: فترات التزايد والتناقص، والقمة والقاع.')}
          <${Gap} h=${6} /><${Reveal} id="w-cub-a">${ex(null, [texd`f'(x)=3x^2-6x-9`, texd`=3(x+1)(x-3)=0`, texd`x=-1,\quad x=3`, texd`f'(-2)=15,\ f'(0)=-9,\ f'(4)=15`, t('Increasing: ' + tex`(-\infty,-1)` + ' and ' + tex`(3,\infty)`, 'متزايدة: ' + tex`(-\infty,-1)` + ' و ' + tex`(3,\infty)`), t('Decreasing: ' + tex`(-1,3)`, 'متناقصة: ' + tex`(-1,3)`), texd`f(-1)=-1-3+9+1=6`, texd`f(3)=27-27-27+1=-26`, t('Local maximum (−1, 6), local minimum (3, −26).', 'القمة ' + b('(−1, 6)') + ' والقاع ' + b('(3, −26)') + '.')])}</${Reveal}></${Box}>
          <${P} small=${true}>${X('+1 instead of +3: the graph only moves down 2. Same x values and intervals, new y values.', 'الـ +1 بدل +3 نزّلت الرسم 2 بس. نفس قيم x والفترات، والـ y هي اللي اتغيرت.')}</${P}>`),

        page(html`
          <${Box} kind="pencil" title=${t('Written, part b', 'المقالي، المطلوب b')}>${S('Same f, ' + tex`x^3-3x^2-9x+1` + '. Find the intervals where the graph is concave up or concave down, and the points of inflection (if any).', 'نفس الدالة ' + tex`x^3-3x^2-9x+1` + '. هات فترات concave up و concave down، ونقط الانقلاب لو فيه.')}
          <${Gap} h=${6} /><${Reveal} id="w-cub-b">${ex(null, [texd`f''(x)=6x-6=0\Rightarrow x=1`, texd`f''(0)=-6,\qquad f''(2)=6`, t('Concave down on ' + tex`(-\infty,1)`, 'الشكل concave down على ' + tex`(-\infty,1)`), t('Concave up on ' + tex`(1,\infty)`, 'الشكل concave up على ' + tex`(1,\infty)`), texd`f(1)=1-3-9+1=-10`, t('The concavity changes at 1: inflection point <b>(1, −10)</b>.', 'التقعر اتغير عند 1: الانقلاب <b>' + b('(1, −10)') + '</b>.')])}</${Reveal}></${Box}>
          <${Hand}>${t('The midterm asked only the intervals. Give the point anyway: it is one line.', 'الميدترم طلب الفترات بس. اكتب النقطة برضه، دي سطر واحد.')}</${Hand}>`),

        page(html`
          <${H1}>${t('Fourth degree: the trap', 'الدرجة الرابعة: الفخ')}</${H1}>
          <${P} small=${true}>${X('Section example. Midterm 2018/19 asked choice questions on this same function:', 'مثال السكشن. وميدترم ' + b('2018/19') + ' جاب اختياري على نفس الدالة:')}${X(texd`f(x)=3x^4-8x^3+1`, texd`f(x)=3x^4-8x^3+1`)}</${P}>
          ${ex(t('Critical points', 'النقط الحرجة'), [texd`f'(x)=12x^3-24x^2`, texd`=12x^2(x-2)=0`, texd`x=0,\qquad x=2`, texd`f(0)=1,\ f(2)=48-64+1=-15`], true)}
          ${ex(t('Signs −, −, +', 'الإشارات ' + b('−, −, +')), [texd`f'(-1)=-36,\ f'(1)=-12,\ f'(3)=108`, t('Decreasing on ' + tex`(-\infty,0)\cup(0,2)` + ', together ' + tex`(-\infty,2)` + ' ‡; increasing on ' + tex`(2,\infty)` + '.', 'متناقصة على ' + tex`(-\infty,0)\cup(0,2)` + ' يعني ' + tex`(-\infty,2)` + ' ‡، ومتزايدة على ' + tex`(2,\infty)` + '.'), t('Local minimum (2, −15). At 0 no change: a <b>saddle point</b>. <b>No local maximum.</b>', 'القاع ' + b('(2, −15)') + '. وعند 0 مفيش تغيير: <b>saddle point</b>. و <b>مفيش local maximum</b>.')], true)}
          <${Hand} red=${true}>${t('Do not divide by x²: you lose x = 0!', 'أوعى تقسم على x² وتضيّع حل الصفر!')}</${Hand}>`, t('The full question: fourth degree', 'السؤال الكامل: درجة رابعة')),

        page(html`
          <${H2}>${t('Its concavity ‡', 'التقعر بتاعها ‡')}</${H2}>
          <${P} small=${true}>${X('The section photo stops before this part, but the exams ask it.', 'صورة السكشن وقفت قبل الجزء ده، بس الامتحانات بتسأل فيه.')}</${P}>
          ${ex(t('Second derivative', 'المشتقة التانية'), [texd`f''(x)=36x^2-48x`, texd`=12x(3x-4)=0`, texd`x=0,\qquad x=\tfrac43`, texd`f''(-1)=84,\ f''(1)=-12,\ f''(2)=48`], true)}
          ${ex(t('Signs +, −, +', 'الإشارات ' + b('+, −, +')), [t('Up on ' + tex`(-\infty,0)` + ' and ' + tex`\left(\frac43,\infty\right)` + ', down on ' + tex`\left(0,\frac43\right)` + '.', 'الشكل ∪ على ' + tex`(-\infty,0)` + ' و ' + tex`\left(\frac43,\infty\right)` + '، و ∩ على ' + tex`\left(0,\frac43\right)` + '.'), texd`f\left(\tfrac43\right)=\tfrac{256}{27}-\tfrac{512}{27}+1=-\tfrac{229}{27}`, t('<b>Two</b> inflection points: (0, 1) and ' + tex`\left(\frac43,-\frac{229}{27}\right)` + '.', '<b>نقطتين</b> انقلاب: ' + b('(0, 1)') + ' و ' + tex`\left(\frac43,-\frac{229}{27}\right)` + '.')], true)}
          <${Hand}>${t('(0, 1): not a max, not a min, but an inflection point.', 'الصفر مش قمة ولا قاع، بس نقطة انقلاب.')}</${Hand}>`),

        page(html`<${Fig} name="ca-lens" head=${t('Colour it by f ′, then by f ″', 'لوّنها بالمشتقة الأولى وبعدها التانية')} />`),

        page(html`${exam(rq('r-4th', [2, 2, 2], /=3x4−8x3\+1hasalocalmaximumpointat$/, /=3x4−8x3\+1isincreasingis$/, /=x4−12x3hasalocalminimumpoint/))}`),

        page(html`
          <${Box} kind="pencil" title=${t('Written: Finals 2024/25, 2017/18, Midterm 2022/23 B', 'مقالي: فاينل 2024/25 و 2017/18 وميدترم 2022/23 B')}>${S(tex`f(x)=3x^4-4x^3+2` + '.<br/>i) Intervals of increase and decrease, local maximum and minimum.', 'الدالة ' + tex`f(x)=3x^4-4x^3+2` + '.<br/>المطلوب i: فترات التزايد والتناقص، والقمة والقاع.')}
          <${Gap} h=${6} /><${Reveal} id="w-4-i">${ex(null, [texd`f'(x)=12x^3-12x^2`, texd`=12x^2(x-1)=0`, texd`x=0,\quad x=1`, t(tex`12x^2` + ' is never negative, so the sign follows ' + tex`x-1` + '.', 'العامل ' + tex`12x^2` + ' عمره ما يبقى سالب، فالإشارة مع ' + tex`x-1` + '.'), texd`f'(-1)=-24,\ f'(0.5)=-1.5`, texd`f'(2)=48`, t('Decreasing on ' + tex`(-\infty,1)` + ', increasing on ' + tex`(1,\infty)` + '.', 'متناقصة على ' + tex`(-\infty,1)` + ' ومتزايدة على ' + tex`(1,\infty)` + '.'), texd`f(1)=3-4+2=1`, t('Local minimum <b>(1, 1)</b>. At 0 no change: <b>no local maximum</b>.', 'القاع <b>' + b('(1, 1)') + '</b>. وعند 0 مفيش تغيير: <b>مفيش قمة</b>.')])}</${Reveal}></${Box}>`),

        page(html`
          <${Box} kind="pencil" title=${t('Written, part ii', 'المقالي، المطلوب ii')}>${S('Same f, ' + tex`3x^4-4x^3+2` + '. Concave up, concave down, and the points of inflection (if any).', 'نفس الدالة ' + tex`3x^4-4x^3+2` + '. هات فترات التقعر ونقط الانقلاب لو فيه.')}
          <${Gap} h=${6} /><${Reveal} id="w-4-ii">${ex(null, [texd`f''(x)=36x^2-24x`, texd`=12x(3x-2)=0`, texd`x=0,\quad x=\tfrac23`, texd`f''(-1)=60,\ f''(0.5)=-3,\ f''(1)=12`, t('Up on ' + tex`(-\infty,0)` + ' and ' + tex`\left(\frac23,\infty\right)`, 'الشكل ∪ على ' + tex`(-\infty,0)` + ' و ' + tex`\left(\frac23,\infty\right)`), t('Down on ' + tex`\left(0,\frac23\right)`, 'الشكل ∩ على ' + tex`\left(0,\frac23\right)`), texd`f(0)=2`, texd`f\left(\tfrac23\right)=\tfrac{16}{27}-\tfrac{32}{27}+2=\tfrac{38}{27}`, t('Inflection points <b>(0, 2)</b> and ' + tex`\left(\frac23,\frac{38}{27}\right)` + '.', 'الانقلاب عند <b>' + b('(0, 2)') + '</b> و ' + tex`\left(\frac23,\frac{38}{27}\right)` + '.')])}</${Reveal}></${Box}>`),

        page(html`
          <${H2}>${t('f ″ = 0, and still no inflection', 'المشتقة التانية صفر، ومفيش انقلاب')}</${H2}>
          ${ex(tex`f(x)=(x-3)^4+2`, [texd`f'(x)=4(x-3)^3`, texd`f''(x)=12(x-3)^2`, t(tex`f'` + ' goes − to + at 3: local minimum <b>(3, 2)</b>.', 'المشتقة ' + tex`f'` + ' من سالب لموجب عند 3: قاع <b>' + b('(3, 2)') + '</b>.'), t('The second derivative test <b>fails</b>: ' + tex`f''(3)=0` + '.', 'اختبار المشتقة التانية <b>مانفعش</b>: ' + tex`f''(3)=0` + '.'), t(tex`f''` + ' is positive on both sides: concave up, <b>no</b> inflection point.', 'المشتقة ' + tex`f''` + ' موجبة من الناحيتين: ∪ و <b>مفيش</b> انقلاب.')], true)}
          <${TB} head=${true} cols="1fr 1fr" rows=${[[t('power of the factor', 'أس العامل'), t('its sign at the zero', 'إشارته عند الصفر')], [t('odd: ' + tex`x-2` + ', ' + tex`(x-3)^3`, 'فردي: ' + tex`x-2` + ' و ' + tex`(x-3)^3`), t('<b>changes</b>', '<b>بتتغير</b>')], [t('even: ' + tex`x^2` + ', ' + tex`(x-3)^2`, 'زوجي: ' + tex`x^2` + ' و ' + tex`(x-3)^2`), t('<b>stays</b>', '<b>ثابتة</b>')]]} />
          <${Hand}>${t('Odd or even: our shortcut for the whole chapter.', 'فردي ولا زوجي: اختصار من عندنا للفصل كله.')}</${Hand}>`),

        page(html`
          <${Box} kind="pencil" title=${t('Written, Final 2018/19', 'مقالي، فاينل 2018/19')}>${S(tex`f(x)=(x-2)^4+1` + '. a) ' + tex`f'` + ' and ' + tex`f''` + '. b) Increasing, decreasing. c) Local max and min. d) Concavity. e) Inflection points.', 'الدالة ' + tex`f(x)=(x-2)^4+1` + '. المطلوب: (a) المشتقتين، (b) التزايد والتناقص، (c) القمة والقاع، (d) التقعر، (e) الانقلاب.')}
          <${Gap} h=${6} /><${Reveal} id="w-p4">${ex(null, [texd`f'(x)=4(x-2)^3`, texd`f''(x)=12(x-2)^2`, texd`f'(1)=-4,\qquad f'(3)=4`, t('Decreasing on ' + tex`(-\infty,2)` + ', increasing on ' + tex`(2,\infty)` + '.', 'متناقصة على ' + tex`(-\infty,2)` + ' ومتزايدة على ' + tex`(2,\infty)` + '.'), t('− to +, and ' + tex`f(2)=1` + ': local minimum <b>(2, 1)</b>, no local maximum.', 'من سالب لموجب و ' + tex`f(2)=1` + ': قاع <b>' + b('(2, 1)') + '</b> ومفيش قمة.'), t(tex`f''>0` + ' for every ' + tex`x\neq2` + ': concave up on ' + tex`(-\infty,2)` + ' and ' + tex`(2,\infty)` + ', never down.', 'المشتقة ' + tex`f''>0` + ' لكل ' + tex`x\neq2` + ': ∪ على ' + tex`(-\infty,2)` + ' و ' + tex`(2,\infty)` + '، وعمرها ما تبقى ∩.'), t(tex`f''(2)=0` + ' but no change of sign: <b>no inflection point</b>.', 'عندنا ' + tex`f''(2)=0` + ' بس الإشارة ما اتغيرتش: <b>مفيش انقلاب</b>.')])}</${Reveal}></${Box}>`),

        page(html`
          <${H1}>${t('Closed intervals', 'الفترات المغلقة')}</${H1}>
          <${P} small=${true}>${X('Lecture example:' + texd`f(x)=x^3-3x^2-9x+1,\quad -2\le x\le6`, 'مثال المحاضرة:' + texd`f(x)=x^3-3x^2-9x+1,\quad -2\le x\le6`)}</${P}>
          <${OL} items=${A ? ['هات القيم الحرجة اللي <b>جوه الفترة</b>.', 'احسب f عند كل واحدة منهم وعند <b>الطرفين</b>.', 'أكبر y هي الـ <b>absolute maximum</b>، وأصغر y هي الـ <b>absolute minimum</b>.'] : ['Find the critical values <b>inside</b> the interval.', 'Compute f at each of them and at the <b>two endpoints</b>.', 'The largest y is the <b>absolute maximum</b>, the smallest y is the <b>absolute minimum</b>.']} />
          ${ex(t('a) Increasing, decreasing', 'المطلوب a: التزايد والتناقص'), [texd`f'(x)=3x^2-6x-9=0`, texd`(x+1)(x-3)=0`, texd`x=-1,\ x=3`, t('Both are inside. Increasing on (−2, −1) and (3, 6), decreasing on (−1, 3).', 'الاتنين جوه. متزايدة على ' + b('(−2, −1)') + ' و ' + b('(3, 6)') + '، ومتناقصة على ' + b('(−1, 3)') + '.')], true)}
          ${ex(t('The end on the right', 'الطرف اليمين'), [texd`f(6)=216-108-54+1=55`])}`, t('Closed intervals', 'الفترات المغلقة')),

        page(html`
          <${TB} head=${true} cols="1.2fr 1fr 1fr 1fr 1fr" rows=${[['x', '−2', '−1', '3', '6'], [t('kind', 'النوع'), t('end', 'طرف'), t('critical', 'حرجة'), t('critical', 'حرجة'), t('end', 'طرف')], ['f(x)', '−1', '6', '−26', '55'], [t('local', 'محلية'), 'min', 'max', 'min', 'max'], [t('absolute', 'مطلقة'), '', '', '<b>min</b>', '<b>max</b>']]} />
          <${P} small=${true}>${X('<b>The lecture\'s answer:</b> local maximum (−1, 6) <b>and</b> (6, 55); local minimum (−2, −1) <b>and</b> (3, −26). Endpoints are counted.', '<b>إجابة المحاضرة:</b> القمم ' + b('(−1, 6)') + ' <b>و</b> ' + b('(6, 55)') + '، والقيعان ' + b('(−2, −1)') + ' <b>و</b> ' + b('(3, −26)') + '. يعني الأطراف محسوبة.')}</${P}>
          ${ex(t('b) Concavity', 'المطلوب b: التقعر'), [texd`f''(x)=6x-6=0\Rightarrow x=1`, t('Down on (−2, 1), up on (1, 6), inflection point (1, −10). ‡ Slide 50 prints ' + tex`6x^2-6` + ', a misprint: that has two zeros, 1 and −1.', 'الشكل ∩ على ' + b('(−2, 1)') + ' و ∪ على ' + b('(1, 6)') + '، والانقلاب ' + b('(1, −10)') + '. ‡ سلايد 50 كاتبة ' + tex`6x^2-6` + ' ودي غلطة مطبعية: ليها صفرين 1 و ' + b('−1') + '.')])}
          ${ex(t('c) Absolute', 'المطلوب c: المطلقة'), [t('Maximum <b>(6, 55)</b>, an endpoint. Minimum <b>(3, −26)</b>.', 'الأكبر <b>' + b('(6, 55)') + '</b> وهو طرف. والأصغر <b>' + b('(3, −26)') + '</b>.')], true)}
          <${P} small=${true}>${X('<b>d)</b> Sketch: (−2, −1), up to (−1, 6), down through (1, −10) to (3, −26), up to (6, 55).', '<b>المطلوب d:</b> ارسم من ' + b('(−2, −1)') + ' اطلع لـ ' + b('(−1, 6)') + '، وانزل على ' + b('(1, −10)') + ' لحد ' + b('(3, −26)') + '، واطلع لـ ' + b('(6, 55)') + '.')}</${P}>`),

        page(html`<${Fig} name="ca-closed" head=${t('Move the end, watch the winner', 'حرّك الطرف وشوف مين بيكسب')} />`),

        page(html`${exam(mq('q-closed', /^Thelocalmaximumvalueofthefunction/))}
          <${P} small=${true}>${X('<b>No interval in the question?</b> Then this cubic has no absolute maximum or minimum: it goes to ∞ on the right and −∞ on the left ‡.', '<b>مفيش فترة في السؤال؟</b> يبقى التكعيبية دي مالهاش أكبر ولا أصغر قيمة مطلقة: يمين رايحة لـ ∞ وشمال لـ ' + b('−∞') + ' ‡.')}</${P}>`),

        page(html`
          <${H1}>${t('Curve sketching in 4 steps', 'رسم المنحنى في 4 خطوات')}</${H1}>
          <${OL} items=${A ? ['هات ' + tex`f'(x)` + ' و ' + tex`f''(x)` + '.', '<b>القمم والقيعان:</b> حل ' + tex`f'(x)=0` + '، وحط كل ' + tex`(a,f(a))` + ' بمماس أفقي صغير. وعوّض في ' + tex`f''(a)` + ': موجب ارسم ∪، سالب ارسم ∩، صفر بص على ' + tex`f'` + ' قبل وبعد.', '<b>الانقلاب:</b> حل ' + tex`f''(x)=0` + '، وحط ' + tex`(b,f(b))` + '، وجرّب التقعر يمين وشمال b.', '<b>الباقي:</b> قطع محور y وهو ' + tex`(0,f(0))` + '، وقطع محور x لو سهل أو مطلوب، والدالة معرّفة فين، والـ asymptotes، وكمّل الرسم.'] : ['Compute ' + tex`f'(x)` + ' and ' + tex`f''(x)` + '.', '<b>Extreme points:</b> solve ' + tex`f'(x)=0` + ' and plot each ' + tex`(a,f(a))` + ' with a small horizontal tangent. Compute ' + tex`f''(a)` + ': positive, draw a small ∪; negative, a small ∩; zero, examine ' + tex`f'` + ' to the left and right.', '<b>Inflection points:</b> solve ' + tex`f''(x)=0` + ', plot ' + tex`(b,f(b))` + ', test the concavity to the right and left of b.', '<b>The rest:</b> the y‑intercept ' + tex`(0,f(0))` + '; x‑intercepts only if easy or required; where f is defined; asymptotes; then complete the sketch.']} />
          <${P} small=${true}>${X('From slides 24, 47 and 48.', 'من سلايد 24 و 47 و 48.')}</${P}>
          <${Hand}>${t('Points first, small arcs second, line last.', 'النقط الأول، وبعدها الأقواس، وآخر حاجة الخط.')}</${Hand}>`, t('Curve sketching', 'رسم المنحنى')),

        page(html`
          <${H2}>${X('Example 1: ' + tex`f(x)=x^3-x+2`, 'مثال 1: ' + tex`f(x)=x^3-x+2`)}</${H2}>
          ${ex(null, [texd`f'(x)=3x^2-1=0`, texd`x^2=\tfrac13,\quad x=\pm\tfrac{\sqrt3}{3}\approx\pm0.577`, texd`f''(x)=6x`], true)}
          ${ex(t('Second derivative test', 'اختبار المشتقة التانية'), [texd`f''\left(\tfrac{\sqrt3}{3}\right)=2\sqrt3>0\ \text{(min)}`, texd`f\left(\tfrac{\sqrt3}{3}\right)=\tfrac{18-2\sqrt3}{9}\approx1.62`, texd`f''\left(-\tfrac{\sqrt3}{3}\right)=-2\sqrt3<0\ \text{(max)}`, texd`f\left(-\tfrac{\sqrt3}{3}\right)=\tfrac{18+2\sqrt3}{9}\approx2.38`])}
          <${P} small=${true}>${X('<b>Inflection:</b> ' + tex`6x=0` + ' at 0, from ∩ to ∪: (0, 2). It is also the y‑intercept.', '<b>الانقلاب:</b> ' + tex`6x=0` + ' عند 0، من ∩ لـ ∪: ' + b('(0, 2)') + '، وهي قطع محور y كمان.')}</${P}>
          <${Svg} h=${76} label="The graph of x cubed minus x plus 2"><path className="g" d="M30 70H296M160 74V4" /><path className="c" d=${pth(x => x ** 3 - x + 2, -1.5, 1.4, x => 160 + 78 * x, y => 70 - 19 * y)} /><${Pt} x=${160 - 78 * .577} y=${70 - 19 * 2.385} red=${true} /><${Pt} x=${160 + 78 * .577} y=${70 - 19 * 1.615} red=${true} /><${Pt} x=${160} y=${32} /><text x="100" y="15">max</text><text x="206" y="58">min</text><text x="168" y="24">(0, 2)</text></${Svg}>`),

        page(html`
          <${H2}>${X('Example 2: ' + tex`x^3-6x^2+12x-5`, 'مثال 2: ' + tex`x^3-6x^2+12x-5`)}</${H2}>
          ${ex(t('Critical value', 'القيمة الحرجة'), [texd`f'(x)=3x^2-12x+12`, texd`=3(x-2)^2=0\Rightarrow x=2`, texd`f''(x)=6x-12,\quad f''(2)=0`, t('The second test says nothing. But ' + tex`3(x-2)^2` + ' is positive on both sides: <b>no relative extrema</b>.', 'الاختبار التاني ساكت. بس ' + tex`3(x-2)^2` + ' موجبة من الناحيتين: <b>مفيش قمة ولا قاع</b>.')], true)}
          ${ex(t('Inflection', 'الانقلاب'), [texd`f''(1)=-6,\qquad f''(3)=6`, texd`f(2)=8-24+24-5=3`, t('The only inflection point is <b>(2, 3)</b>.', 'نقطة الانقلاب الوحيدة <b>' + b('(2, 3)') + '</b>.')], true)}
          <${Svg} h=${108} label="The graph of x cubed minus 6x squared plus 12x minus 5, always rising, flat at (2,3)"><path className="g" d="M30 64H300M70 104V4" /><path className="c" d=${pth(x => x ** 3 - 6 * x * x + 12 * x - 5, -.05, 3.85, x => 70 + 56 * x, y => 64 - 7 * y)} /><path className="l" d="M154 43H210" /><${Pt} x=${182} y=${43} red=${true} /><${Pt} x=${70} y=${99} /><text x="176" y="32" textAnchor="end">(2, 3)</text><text x="82" y="104">(0, −5)</text></${Svg}>`),

        page(html`
          ${ex(t('Where does it cross the x-axis?', 'بيقطع محور x فين؟'), [t(tex`x^3-6x^2+12x-5=0` + ' has no rational roots, so the lecture <b>tries numbers</b>:', 'المعادلة ' + tex`x^3-6x^2+12x-5=0` + ' مالهاش حل كسري، فالمحاضرة <b>جرّبت أرقام</b>:')], true)}
          <${TB} cols="auto 1fr 1fr 1fr 1fr" rows=${[['x', '0.54', '0.55', '0.56', '0.57'], ['f(x)', '−0.11', '−0.05', '<b>0.01</b>', '0.08']]} />
          <${P} small=${true}>${X('The sign changes between 0.55 and 0.56, and 0.56 is the closest to zero: the x‑intercept is about (0.56, 0). The y‑intercept is (0, −5).', 'الإشارة اتغيرت بين 0.55 و 0.56، والأقرب للصفر 0.56: يعني قطع محور x حوالي ' + b('(0.56, 0)') + '. وقطع محور y هو ' + b('(0, −5)') + '.')}</${P}>
          ${exam(rq('r-ext', 2, /^Howmanyrelativeextremepoints/), fromLec)}`),

        page(html`
          <${H1}>${t('Lines the graph follows', 'خطوط الرسم بيمشي وراها')}</${H1}>
          <${P} small=${true}>${X('<b>x‑intercept:</b> the graph crosses the x-axis (' + tex`f(x)=0` + '). <b>y‑intercept:</b> it crosses the y-axis (compute ' + tex`f(0)` + ').', '<b>الـ x‑intercept:</b> مكان قطع محور x (حل ' + tex`f(x)=0` + '). <b>والـ y‑intercept:</b> مكان قطع محور y (احسب ' + tex`f(0)` + ').')}</${P}>
          <${Def}>${X('<b>Horizontal asymptote:</b> a horizontal line that the graph follows indefinitely as <b>x</b> increases without bound. It occurs when ' + tex`\lim_{x\to\infty}f(x)` + ' or ' + tex`\lim_{x\to-\infty}f(x)` + ' exists: y = that limit.', 'الـ <b>horizontal asymptote</b>: خط أفقي الرسم بيمشي وراه على طول لما <b>x</b> تكبر من غير حدود. بيبقى موجود لو ' + tex`\lim_{x\to\infty}f(x)` + ' أو ' + tex`\lim_{x\to-\infty}f(x)` + ' موجودة، والخط هو y بتساوي النهاية.')}</${Def}>
          <${Def}>${X('<b>Vertical asymptote:</b> a vertical line that the graph follows indefinitely as <b>y</b> increases without bound. If f is undefined at a because a <b>denominator equals zero</b>, the line is ' + tex`x=a` + '.', 'الـ <b>vertical asymptote</b>: خط رأسي الرسم بيمشي وراه لما <b>y</b> تكبر من غير حدود. لو الدالة مش معرّفة عند a لأن <b>المقام صفر</b>، الخط هو ' + tex`x=a` + '.')}</${Def}>
          <${Box} kind="watch">${S('If the top is zero at a too, simplify first: it may be only a hole ‡.', 'لو البسط كمان صفر عند a اختصر الأول: ممكن تطلع مجرد فتحة ‡.')}</${Box}>`, t('Asymptotes', 'خطوط التقارب')),

        page(html`
          <${H2}>${t('Limits as x grows without bound', 'النهايات لما x تكبر أوي')}</${H2}>
          <${P} small=${true}>${X('<b>Divide top and bottom by the highest power of x in the denominator.</b> Then every ' + tex`\frac{\text{number}}{x^n}` + ' goes to 0.', '<b>اقسم البسط والمقام على أكبر أس لـ x في المقام.</b> وبعدها أي ' + tex`\frac{\text{number}}{x^n}` + ' بيروح لصفر.')}</${P}>
          ${ex(t('Bottom power is bigger', 'أس المقام أكبر'), [texd`\lim_{x\to\infty}\frac{10x+100}{x^2-30}=\frac{0+0}{1-0}=0`])}
          ${ex(t('Equal powers: divide the coefficients', 'الأسين متساويين: اقسم المعاملات'), [texd`\lim_{x\to\infty}\frac{10x^2+100}{5x^2-8}=\frac{10}{5}=2`], true)}
          ${ex(t('Top power is bigger', 'أس البسط أكبر'), [texd`\lim_{x\to\infty}\frac{10x^3+100}{x^2-30}=\infty`, t('It grows without bound: <b>no</b> horizontal asymptote.', 'بتكبر من غير حدود: <b>مفيش</b> horizontal asymptote.')])}
          <${Hand}>${t('The first two give the lines y = 0 and y = 2.', 'أول اتنين بيدّوا الخطين الأفقيين صفر و 2.')}</${Hand}>`),

        page(html`
          <${H2}>${X('Lecture: ' + tex`f(x)=\frac{12}{x}+3x+1` + ', x > 0', 'المحاضرة: ' + tex`f(x)=\frac{12}{x}+3x+1` + ' و x موجبة')}</${H2}>
          ${ex(t('Minimum', 'القاع'), [texd`f'(x)=-\frac{12}{x^2}+3=0`, texd`3x^2=12,\quad x^2=4,\quad x=2`, t('(−2 is outside the domain.)', 'الحل ' + b('−2') + ' برا الـ domain.'), texd`f''(x)=\frac{24}{x^3}>0`, t('∪ everywhere, and ' + tex`f(2)=6+6+1=13` + ': minimum <b>(2, 13)</b>.', 'الشكل ∪ على طول، و ' + tex`f(2)=6+6+1=13` + ': القاع <b>' + b('(2, 13)') + '</b>.')], true)}
          ${ex(t('Asymptotes', 'خطوط التقارب'), [t('Near 0, ' + tex`\frac{12}{x}` + ' grows without bound: the <b>y-axis</b>.', 'قرب الصفر ' + tex`\frac{12}{x}` + ' بتكبر من غير حدود: <b>محور y</b>.'), t('For large x it becomes insignificant: the graph lies slightly above the slanted line <b>y = 3x + 1</b>.', 'ولما x تكبر الجزء ده بيختفي: الرسم فوق الخط المايل <b>' + b('y = 3x + 1') + '</b> بحاجة بسيطة.')], true)}
          <${P} small=${true}>${X('‡ Slide 51 prints the sign − twice. ' + tex`f'` + ' is − on (0, 2) and <b>+</b> on ' + tex`(2,\infty)` + ': ' + tex`f'(3)=\frac53` + '.', '‡ سلايد 51 كاتبة سالب مرتين. الإشارة سالب على ' + b('(0, 2)') + ' و <b>موجب</b> على ' + tex`(2,\infty)` + ': ' + tex`f'(3)=\frac53` + '.')}</${P}>`),

        page(html`<${Fig} name="ca-slant" head=${t('The gap that disappears', 'الفرق اللي بيختفي')} />`),

        page(html`${exam(rq('r-asy', 4, /^limx→∞10x2/, /f\(x\)=12x\+3x\+1hasitsminimumat/), fromLec)}`),

        page(html`
          <${H2}>${t('The 6-point description of a graph', 'وصف الرسم في 6 نقط')}</${H2}>
          <${P} small=${true}>${X('Lecture example, a graph on ' + tex`-3\le x\le5.5` + ':', 'مثال المحاضرة، رسمة على ' + tex`-3\le x\le5.5` + ':')}</${P}>
          <${OL} items=${A ? [
            '<b>التزايد والتناقص والقمم والقيعان:</b> متزايدة على ' + tex`-3\le x<-1` + ' و ' + tex`3<x\le5.5` + '، ومتناقصة على ' + tex`-1<x<3` + '. القمم عند ' + b('−1') + ' و 5.5، والقيعان عند 3 و ' + b('−3') + '.',
            '<b>أكبر وأصغر قيمة:</b> الأكبر عند ' + b('x = −1') + ' والأصغر عند ' + b('x = −3') + '.', '<b>التقعر والانقلاب:</b> ∩ على ' + tex`-3\le x<1` + ' و ∪ على ' + tex`1<x\le5.5` + '، والانقلاب عند 1.',
            '<b>التقاطعات:</b> محور x عند ' + b('−2.5') + ' و 1.25 و 4.5، ومحور y عند 3.5.', '<b>النقط غير المعرّفة:</b> مفيش.', '<b>الـ asymptotes:</b> مفيش.'
          ] : [
            '<b>Increasing, decreasing, relative max and min:</b> increasing on ' + tex`-3\le x<-1` + ' and ' + tex`3<x\le5.5` + ', decreasing on ' + tex`-1<x<3` + '. Local maxima at −1 and 5.5, local minima at 3 and −3.',
            '<b>Maximum value, minimum value:</b> absolute maximum at x = −1, absolute minimum at x = −3.', '<b>Concavity, inflection points:</b> down on ' + tex`-3\le x<1` + ', up on ' + tex`1<x\le5.5` + ', one inflection point at 1.',
            '<b>Intercepts:</b> x‑intercepts −2.5, 1.25 and 4.5; y‑intercept 3.5.', '<b>Undefined points:</b> none.', '<b>Asymptotes:</b> none.'
          ]} />
          <${Hand}>${t('Same order every time, so nothing is forgotten.', 'نفس الترتيب كل مرة عشان ماتنساش حاجة.')}</${Hand}>`),

        page(html`
          <${H1}>${t('Word problems: the best one wins', 'المسايل الكلامية: مين الأحسن؟')}</${H1}>
          <${OL} items=${A ? ['<b>ارسم</b> وسمّي الأضلاع x و y.', 'اكتب الـ <b>objective equation</b>: الحاجة اللي عايز تكبرها أو تصغرها.', 'اكتب الـ <b>constraint equation</b>: الرقم الثابت في السؤال.', 'عوّض من الـ constraint عشان الـ objective يبقى فيه <b>متغير واحد</b>.', 'المشتقة بصفر، وحل، وسيب القيم المنطقية (الأطوال موجبة).', 'اتأكد max ولا min بـ ' + tex`f''` + '، وهات المتغير التاني من الـ constraint.'] : ['<b>Draw</b> a picture and name the sides x and y.', 'Write the <b>objective equation</b>: the quantity to maximize or minimize.', 'Write the <b>constraint equation</b>: the fixed number in the question.', 'Solve the constraint for one variable and substitute: the objective now has <b>one</b> variable.', 'Derivative = 0, solve, keep values that make sense (lengths are positive).', 'Check max or min with ' + tex`f''` + ', then find the other variable from the constraint.']} />
          <${Box} kind="watch">${S('<b>Do not mix the two equations.</b> The number in the question belongs to the <b>constraint</b>. You differentiate the <b>objective</b>.', '<b>أوعى تلخبط المعادلتين.</b> الرقم اللي في السؤال بتاع الـ <b>constraint</b>. واللي بتشتقه هو الـ <b>objective</b>.')}</${Box}>
          <${P} small=${true}>${X('No paper we have asked one yet, but it is a method of the lecture.', 'ما جتش في الامتحانات اللي معانا، بس هي في المحاضرة.')}</${P}>`, t('Optimization', 'مسايل أكبر وأقل قيمة')),

        page(html`
          <${H2}>${t('Two positive numbers', 'رقمين موجبين')}</${H2}>
          <${P} small=${true}>${X('Lecture 1: maximize ' + tex`Q=x^2y` + ' if ' + tex`x+y=6` + '.', 'مثال المحاضرة 1: عايزين أكبر ' + tex`Q=x^2y` + ' و ' + tex`x+y=6` + '.')}</${P}>
          ${ex(t('Substitute y = 6 − x', 'عوّض ' + b('y = 6 − x')), [texd`Q=x^2(6-x)=6x^2-x^3`, texd`\frac{dQ}{dx}=12x-3x^2`, texd`=3x(4-x)=0`, texd`x=0\quad\text{or}\quad x=4`], true)}
          ${ex(t('Check', 'اتأكد'), [texd`\frac{d^2Q}{dx^2}=12-6x`, t('At 0: 12 > 0, a minimum (and 0 is not positive).', 'عند 0: موجبة 12 يعني قاع (والصفر مش رقم موجب أصلًا).'), t('At 4: −12 < 0, a <b>maximum</b>.', 'عند 4: سالبة يعني <b>قمة</b>.'), texd`y=6-4=2,\quad Q=16\cdot2=32`], true)}
          <${Hand}>${t('x = 4, y = 2. Not 3 and 3!', 'الإجابة 4 و 2، مش 3 و 3!')}</${Hand}>`),

        page(html`
          <${H2}>${t('The largest garden', 'أكبر جنينة')}</${H2}>
          <${P} small=${true}>${X('Lecture 2: find the dimensions of the rectangular garden of greatest area that can be fenced off (all four sides) with 300 meters of fencing.', 'مثال المحاضرة 2: جنينة مستطيلة هتتسور من الأربع جوانب بـ 300 متر سور. هات الأبعاد اللي تدّي أكبر مساحة.')}</${P}>
          ${ex(t('Two equations', 'المعادلتين'), [t('Constraint: ' + tex`2x+2y=300` + ', so ' + tex`y=150-x`, 'الـ constraint: ' + tex`2x+2y=300` + ' يبقى ' + tex`y=150-x`), t('Objective: ' + tex`A=xy`, 'الـ objective: ' + tex`A=xy`), texd`A=x(150-x)=150x-x^2`])}
          ${ex(t('Solve', 'الحل'), [texd`A'=150-2x=0\Rightarrow x=75`, texd`2(75)+2y=300\Rightarrow y=75`, texd`A''=-2<0\ \text{(maximum)}`, t('The garden is <b>75 m × 75 m</b>, a square, with area 5625 m².', 'الجنينة <b>' + b('75 m × 75 m') + '</b>، يعني مربع، ومساحتها 5625 متر مربع.')], true)}
          <${P} small=${true}>${X('The graph of A is a parabola opening downwards, for x from 0 to 150.', 'رسمة A قطع مكافئ مفتوح لتحت، و x من 0 لـ 150.')}</${P}>`),

        page(html`<${Fig} name="ca-garden" head=${t('Slide to the top', 'اتحرك لحد القمة')} />`),

        page(html`
          <${H2}>${t('The cheapest wall', 'أرخص سور')}</${H2}>
          <${P} small=${true}>${X('Lecture 3: a garden of area 75 square feet. Three sides are a brick wall at $10 per foot, one side a fence at $5 per foot. Minimize the cost.', 'مثال المحاضرة 3: جنينة مساحتها 75 قدم مربع. تلات جوانب طوب، القدم بـ 10 دولار، وجانب سور، القدم بـ 5 دولار. عايزين أقل تكلفة.')}</${P}>
          ${ex(t('Objective and constraint', 'المعادلتين'), [texd`C=10(2x+y)+5y=20x+15y`, texd`xy=75\Rightarrow x=\frac{75}{y}`, texd`C=20\cdot\frac{75}{y}+15y=\frac{1500}{y}+15y`])}
          ${ex(t('Solve', 'الحل'), [texd`C'=-\frac{1500}{y^2}+15=0`, texd`15y^2=1500,\ y^2=100,\ y=10`, texd`x=\frac{75}{10}=7.5\qquad C''=\frac{3000}{y^3}>0`, t('A minimum: <b>7.5 ft by 10 ft</b>. The least cost is 20(7.5) + 15(10) = 300 dollars ‡.', 'يعني قاع: <b>' + b('7.5 ft × 10 ft') + '</b>. وأقل تكلفة 300 دولار ‡.')], true)}`),

        page(html`
          <${H2}>${t('The wind shelter', 'مظلة البحر')}</${H2}>
          <${P} small=${true}>${X('Lecture 4: a canvas shelter has a back, two <b>square</b> sides and a top. Volume 250 cubic feet, least canvas.', 'مثال المحاضرة 4: مظلة قماش ليها ضهر وسقف وجانبين <b>مربعين</b>. حجمها 250 قدم مكعب، وعايزين أقل قماش.')}</${P}>
          ${ex(t('Objective and constraint', 'المعادلتين'), [t('Sides ' + tex`x^2+x^2` + ', back ' + tex`xy` + ', top ' + tex`xy` + '. No front, no floor.', 'الجانبين ' + tex`x^2+x^2` + ' والضهر ' + tex`xy` + ' والسقف ' + tex`xy` + '. مفيش وش ولا أرضية.'), texd`A=2x^2+2xy`, texd`x^2y=250\Rightarrow y=\frac{250}{x^2}`, texd`A=2x^2+\frac{500}{x}`])}
          ${ex(t('Solve', 'الحل'), [texd`A'=4x-\frac{500}{x^2}=0`, texd`4x^3=500,\ x^3=125,\ x=5`, texd`y=\frac{250}{25}=10\qquad A''=4+\frac{1000}{x^3}>0`, t('A minimum: <b>x = 5 ft, y = 10 ft</b>, and 50 + 100 = 150 ft² of canvas ‡.', 'يعني قاع: <b>' + b('x = 5 ft, y = 10 ft') + '</b> والقماش 150 قدم مربع ‡.')], true)}`),

        page(html`<${Fig} name="ca-leastcost" head=${t('Slide to the bottom', 'اتحرك لحد القاع')} />`),

        page(html`
          <${Box} kind="pencil">${S('Match each problem with its <b>constraint</b>, the equation you do not differentiate.', 'وصّل كل مسألة بالـ <b>constraint</b> بتاعها، يعني المعادلة اللي مش بتشتقها.')}
          <${Gap} h=${6} /><${Match} id="m-con" left=${[t('max ' + tex`Q=x^2y`, 'أكبر ' + tex`Q=x^2y`), t('garden', 'الجنينة'), t('cost', 'التكلفة'), t('shelter', 'المظلة')]} right=${[tex`xy=75`, tex`x^2y=250`, tex`x+y=6`, tex`2x+2y=300`]} answer=${[2, 3, 0, 1]} /></${Box}>
          <${TB} head=${true} cols="1.2fr 1fr" rows=${[[t('objective', 'الـ objective'), t('answer', 'الإجابة')], [tex`Q=x^2y`, '4, 2'], [tex`A=xy`, '75 × 75 m'], [tex`C=20x+15y`, '7.5 × 10 ft'], [tex`A=2x^2+2xy`, '5 × 10 ft']].map((r, i) => i ? [r[0], b(r[1])] : r)} />`),

        page(html`${exam(rq('r-opt', [4, 2], /^Twopositivenumberssatisfy/, /^Awindshelterhasaback/), fromLec)}`),

        page(html`
          <${H1}>${t('How high does the ball go?', 'الكورة هتطلع لحد فين؟')}</${H1}>
          <${P} small=${true}>${X('From Lecture 3: ' + tex`v=s'` + ', ' + tex`a=v'=s''` + '. ' + tex`v>0` + ' is going up, ' + tex`v<0` + ' coming down. <b>Maximum height: v = 0.</b>', 'من محاضرة 3: ' + tex`v=s'` + ' و ' + tex`a=v'=s''` + '. لو ' + tex`v>0` + ' طالع، ولو ' + tex`v<0` + ' نازل. <b>وأقصى ارتفاع لما السرعة صفر.</b>')}</${P}>
          <${P} small=${true}>${X('Book: a ball is thrown upwards at 32 feet per second from a height of 150 feet:', 'الكتاب: كورة اترمت لفوق بسرعة 32 قدم في الثانية من ارتفاع 150 قدم:')}${X(texd`f(t)=-12t^2+32t+150`, texd`f(t)=-12t^2+32t+150`)}</${P}>
          ${ex(t('When? Solve f ′ = 0', 'إمتى؟ ساوي المشتقة بصفر'), [texd`f'(t)=-24t+32=0`, texd`t=\tfrac{32}{24}=\tfrac43\text{ s}\approx1.33\text{ s}`, t(tex`f'(0)=32` + ' and ' + tex`f'(2)=-16` + ': + to −, a <b>maximum</b>.', 'عندنا ' + tex`f'(0)=32` + ' و ' + tex`f'(2)=-16` + ': من موجب لسالب، <b>قمة</b>.')], true)}
          <${Hand}>${t('That is the time. The height is on the next page.', 'ده الوقت بس. الارتفاع في الصفحة الجاية.')}</${Hand}>`, t('Motion', 'الحركة')),

        page(html`
          ${ex(t('How high? Put t in f', 'ارتفاع قد إيه؟ عوّض في f'), [texd`f\left(\tfrac43\right)=-12\cdot\tfrac{16}{9}+32\cdot\tfrac43+150`, texd`=-\tfrac{64}{3}+\tfrac{128}{3}+\tfrac{450}{3}=\tfrac{514}{3}`, t('About <b>171.3 feet</b>.', 'يعني حوالي <b>171.3 قدم</b>.')], true)}
          <${TB} head=${true} cols="1fr 1.3fr" rows=${[[t('The word', 'الكلمة'), t('Answer with', 'الإجابة')], ['"when"', t('t, in <b>seconds</b>', 'الزمن t <b>بالثواني</b>')], ['"how high"', t(tex`f(t)` + ', in <b>feet</b>', 'الارتفاع ' + tex`f(t)` + ' <b>بالقدم</b>')]].map((r, i) => i ? [b(r[0]), r[1]] : r)} />
          <${P} small=${true}>${X(tex`f'(t)` + ' is a speed: never report it as the height.', 'المشتقة ' + tex`f'(t)` + ' سرعة: ماتكتبهاش على إنها ارتفاع.')}</${P}>
          ${exam(rq('r-ball', 4, /ball/), fromBook)}`),

        page(html`
          ${ex(t('Book exercise from a graph', 'تمرين الكتاب من رسمة'), [t('The change in height stops at c = 1.25 (read from the figure). The height <b>increases</b> on (0, 1.25) and <b>decreases</b> on (1.25, 5).', 'التغير في الارتفاع وقف عند 1.25 (قراءة من الرسمة). الارتفاع <b>بيزيد</b> على ' + b('(0, 1.25)') + ' و <b>بيقل</b> على ' + b('(1.25, 5)') + '.'), t('Time starts at 0, so ' + tex`(-\infty,1.25)` + ' is not a sensible choice.', 'الزمن بيبدأ من صفر، فاختيار ' + tex`(-\infty,1.25)` + ' مش منطقي.')])}
          ${ex(t('Extra example ‡: ' + tex`s(t)=t^3-6t^2+9t`, 'مثال زيادة ‡: ' + tex`s(t)=t^3-6t^2+9t`), [texd`v=3t^2-12t+9`, texd`=3(t-1)(t-3)`, t('At rest at t = 1 and t = 3.', 'واقف عند 1 وعند 3.'), t('Forward for ' + tex`0\le t<1` + ' and ' + tex`t>3` + '.', 'لقدام لما ' + tex`0\le t<1` + ' ولما ' + tex`t>3` + '.'), t('<b>Backward</b> for ' + tex`1<t<3` + ', because ' + tex`v(2)=-3` + '.', '<b>بيرجع</b> لما ' + tex`1<t<3` + ' لأن ' + tex`v(2)=-3` + '.'), texd`a=6t-12=0\Rightarrow t=2`], true)}
          <${Talk} who="dev">${X('So a motion question is just the sign chart of ' + tex`f'` + ' again.', 'يعني سؤال الحركة هو نفس جدول إشارات ' + tex`f'` + '.')}</${Talk}>`),

        page(html`<${Box} kind="exam" title=${t('Practice questions (ours)', 'أسئلة تدريب من عندنا')}>${own('o-1', [2, 2, 2, 4], /^Aninflectionpointisapoint/, /thenfmusthaveaninflectionpoint/, /^Thefunctionf\(x\)=−x3\+3x2\+9x/, /^Theinflectionpointsoff\(x\)=x4−4x3/)}</${Box}>`),
        page(html`<${Box} kind="exam" title=${t('Practice questions (ours)', 'أسئلة تدريب من عندنا')}>${own('o-2', [4, 4, 4], /^Thelocalmaximumvalueoff\(x\)=x3−27x/, /^Ontheclosedinterval\[0,3\]/, /^Arectanglemusthavearea36/)}</${Box}>`),

        page(html`
          <${Bullets} items=${A ? [
            'المشتقة ' + tex`f'` + ' للاتجاه (طالع أو نازل)، و ' + tex`f''` + ' للتقعر (∪ أو ∩).', 'القيمة الحرجة <b>مرشحة</b> بس. لازم الإشارة <b>تتغير</b>.', 'من موجب لسالب قمة، ومن سالب لموجب قاع، ومن غير تغيير saddle point.', 'اختبار المشتقة التانية: سالب قمة، موجب قاع، <b>صفر ارجع للأول</b>.', 'الانقلاب: ' + tex`f''=0` + ' <b>و</b> الإشارة تتغير.', 'العامل المربع مابيغيرش الإشارة: ' + tex`3x^4-8x^3+1` + ' <b>مالهاش قمة</b>.', 'فترة مغلقة؟ احسب <b>الطرفين</b> كمان.', 'الـ y دايمًا من <b>f الأصلية</b>. واقرا: at x ولا value ولا point.', 'النهاية: المقام أكبر صفر، متساويين اقسم المعاملات.', 'المسايل: اشتق الـ <b>objective</b>.', 'أقصى ارتفاع لما السرعة صفر.'
          ] : [
            tex`f'` + ' gives direction (up or down), ' + tex`f''` + ' gives the bend (∪ or ∩).', 'A critical value is only a <b>candidate</b>: the sign must <b>change</b>.', '+ to − is a maximum, − to + a minimum, no change a saddle point.', 'Second test: − maximum, + minimum, <b>0: use the first test</b>.', 'Inflection: ' + tex`f''=0` + ' <b>and</b> its sign changes.', 'A squared factor never changes sign: ' + tex`3x^4-8x^3+1` + ' has <b>no maximum</b>.', 'Closed interval? Compute the <b>two ends</b> too.', 'y always comes from the <b>original f</b>. Read: at x, value or point.', 'Limit at infinity: bigger bottom gives 0; equal powers, divide the coefficients.', 'Word problems: differentiate the <b>objective</b>.', 'Maximum height: where the velocity is 0.'
          ]} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('You can read a graph without seeing it', 'دلوقتي تقرا الرسم من غير ما تشوفه')}</${H1}>
            <${P}>${t('Two derivatives, two sign charts, the whole curve.', 'مشتقتين وجدولين إشارات، والمنحنى كله قدامك.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [5], t: Date.now() } }}>${t('Take the Lecture 5 quiz', 'حل كويز المحاضرة 5')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 5, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 5, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
