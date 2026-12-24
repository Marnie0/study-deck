// Head First chapter for Linear Algebra Lecture 7 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Higher order linear differential equations with constant coefficients: the D operator, y_c and y_p, the characteristic equation and its three cases, initial and boundary values, higher orders, the non-homogeneous exam question, Sheets 2 and 8.
// Every equation, solution and number comes from the lecture's notes (‡ = a corrected misprint or a small addition of ours); every solution was checked by substitution.
(function () {
  const H = window.HF; H.chapters.la = H.chapters.la || {};
  const { html, T } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-la7')) {
    const s = document.createElement('style'); s.id = 'hf-css-la7';
    s.textContent = `
.hfb .hfp math.tml-display{ margin:.28em 0; overflow:hidden; } .hfb .hfp .mw-d{ margin:.2em 0; line-height:1.9; }
.hfb .hfp math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.28em; } .hfb .hfp .hf-mcq math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.16em; } .hfb .hfp .hf-la7-rp math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.16em; } .hfb .hfp .hf-la7-tb.sm math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.12em; }
.hfb .hf-la7-ex{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 10px 6px; background:var(--paper); }
.hfb .hf-la7-ex.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 26%, transparent); }
.hfb .hf-la7-ex > b.t{ display:block; font:800 13.5px/1.25 var(--body); color:var(--hf-k); margin-bottom:2px; }
.hfb .hf-la7-ex > p{ margin:0; font-size:14px; line-height:1.4; color:var(--ink); } .hf-ar .hf-la7-ex > p, .hf-ar .hf-la7-ex > b.t{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-la7-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-la7-tb > span{ padding:4px 7px; font-size:13.8px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; display:flex; align-items:center; }
.hfb .hf-la7-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-la7-tb > span.k{ background:var(--hf-grey); font-weight:600; }
.hf-ar .hf-la7-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-la7-ol{ display:grid; gap:4px; margin:0; padding:0; list-style:none; counter-reset:la7; }
.hfb .hf-la7-ol li{ position:relative; padding-left:26px; font-size:14px; line-height:1.38; color:var(--ink); counter-increment:la7; }
.hfb .hf-la7-ol li::before{ content:counter(la7); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-la7-ol li{ padding-left:0; padding-right:26px; line-height:1.58; font-family:"IBM Plex Sans Arabic", var(--body); } .hf-ar .hf-la7-ol li::before{ left:auto; right:0; top:2px; }
.hfb .hf-la7-rp{ display:grid; gap:6px; direction:ltr; }
.hfb .hf-la7-rp .q{ margin:0; font:600 13.8px/1.4 var(--body); color:var(--ink); } .hfb .hf-la7-rp .q small{ font:600 12.5px/1 var(--body); color:var(--graphite); }
.hfb .hf-la7-rp .os{ display:grid; gap:4px; margin-top:3px; }
.hfb .hf-la7-rp .tf{ display:grid; grid-template-columns:minmax(0,1fr) 112px; gap:8px; align-items:center; } .hfb .hf-la7-rp .tf .os{ margin:0; }
.hfb .hf-la7-rp .os button{ font:600 13.5px/1.2 var(--body); min-height:32px; padding:3px 4px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:center; }
.hfb .hf-la7-rp .os button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); } .hfb .hf-la7-rp .os button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 11%, var(--paper)); }
.hfb .hf-la7-rp .w{ margin:0; min-height:50px; border-left:3px solid var(--hf-k); padding-left:9px; font-size:13.5px; line-height:1.36; color:var(--ink); }
.hf-ar .hf-la7-rp .w[dir=rtl]{ border-left:0; padding-left:0; border-right:3px solid var(--hf-k); padding-right:9px; font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
`;
    document.head.appendChild(s);
  }

  const strip = s => String(s).replace(/<[^>]+>/g, '');
  const noref = s => String(s).replace(/\s*\(L\d[^()]*(?:\([^()]*\)[^()]*)*\)\s*$/, '');
  const Ex = ({ t, k, children }) => html`<div className=${'hf-la7-ex hf-in' + (k ? ' k' : '')}>${t && html`<b className="t">${T(t)}</b>`}${[].concat(children).filter(Boolean).map((x, i) => html`<p key=${i}>${typeof x === 'string' ? T(x) : x}</p>`)}</div>`;
  const TB = ({ cols, rows, head, sm }) => html`<div className=${'hf-la7-tb hf-in' + (sm ? ' sm' : '')} style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
  const OL = ({ items }) => html`<ol className="hf-la7-ol hf-in">${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
  const shortSrc = s => strip(s).replace(/^Exam /, '').replace(/, Exam /g, ', ');
  // several short questions on one page: every one is answered on its own, and the reason of the last tap is shown below
  function Rapid({ id, qs, cols = 2 }) {
    const ar = useAr(), [p, setP] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null);
    const why = last == null ? null : ar && qs[last][1] ? qs[last][1][p[last]] : qs[last][0].o[p[last]][1];
    return html`<div className="hf-la7-rp hf-in">${qs.map(([q], i) => html`<div key=${i} className=${q.o.length === 2 ? 'tf' : ''}><p className="q">${T((i + 1) + '. ' + q.q)} <small>${!q.src ? '' : shortSrc(q.src)}</small></p>
        <div className="os" style=${{ gridTemplateColumns: `repeat(${q.o.length === 2 ? 2 : [].concat(cols)[i] || [].concat(cols)[0]}, minmax(0,1fr))` }}>${q.o.map((o, j) => html`<button key=${j} className=${p[i] == null ? '' : j === q.a ? 'ok' : j === p[i] ? 'no' : ''} aria-pressed=${String(p[i] === j)} onClick=${() => { if (p[i] == null) setP(Object.assign({}, p, { [i]: j })); setLast(i); }}>${T(o[0])}</button>`)}</div></div>`)}
      <p className="w" dir=${ar ? 'rtl' : 'ltr'}>${why ? T((ar ? 'سؤال ' : 'Question ') + (last + 1) + ': ' + noref(why)) : ar ? 'اختار إجابة، والسبب هيظهر هنا.' : 'Pick an answer and the reason appears here.'}</p></div>`;
  }
  const END = [['Roots in, solution out', 'هات الجذور تاخد الحل'], ['Characteristic equation, roots, case, constants. The same four moves every time.', 'الـ characteristic equation، الجذور، الحالة، الثوابت. نفس الأربع حركات كل مرة.']];

  H.chapters.la[7] = {
    title: 'Higher Order Linear Equations', kicker: 'Chapter 7', run: 'roots make solutions',
    ar: { title: 'المعادلات الـ linear من الرتب الأعلى', kicker: 'الفصل 7', run: 'الجذور بتعمل الحلول' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, Go } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en), pick = x => Array.isArray(x) ? A ? x[1] : x[0] : x;   // [english, arabic] or one text for both
      const lec = kit.course.lectures.find(l => l.n === 7), arQ = ((window.AR && window.AR.la && window.AR.la.lectures && window.AR.la.lectures[7]) || {}).quiz || [];
      const norm = s => strip(s).replace(/[\s\u2061]+/g, '');
      const get = (re, own) => { const i = lec.quiz.findIndex(x => !!x.src === !own && re.test(norm(x.q) + '|' + x.o.map(o => norm(o[0])).join('|'))), q = lec.quiz[i]; return q ? [Object.assign({}, q, { o: q.o.map(o => [o[0], noref(o[1])]) }), arQ[i] && arQ[i].map(noref)] : null; };   // questions of the doctors have a source; the pattern sees the question and its options, without spaces and tags
      const mq = (id, re, own) => { const g = get(re, own); return g && html`<${MCQ} id=${id} q=${g[0]} why=${g[1]} />`; };
      const rq = (id, cols, ...res) => html`<${Rapid} id=${id} cols=${cols} qs=${res.map(r => get(r)).filter(Boolean)} />`;
      const own = (id, cols, ...res) => html`<${Rapid} id=${id} cols=${cols} qs=${res.map(r => get(r, true)).filter(Boolean)} />`;
      const page = (el, sec) => ({ el, sec });
      const h1 = (en, ar) => html`<${H1}>${X(en, ar)}</${H1}>`, h2 = (en, ar) => html`<${H2}>${X(en, ar)}</${H2}>`;
      const p = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`, def = (en, ar) => html`<${Def}>${X(en, ar)}</${Def}>`, hand = (en, ar) => html`<${Hand}>${X(en, ar)}</${Hand}>`;
      const box = (kind, en, ar) => html`<${Box} kind=${kind}><p className="hf-p small">${X(en, ar)}</p></${Box}>`, watch = (en, ar) => box('watch', en, ar), brain = (en, ar) => box('brain', en, ar);
      const say = (who, en, ar, flip) => html`<${Talk} who=${who} flip=${!!flip}>${X(en, ar)}</${Talk}>`;
      const ex = (tt, lines, k) => html`<${Ex} t=${pick(tt)} k=${k}>${lines.map(pick)}</${Ex}>`;
      const tb = (cols, rows, sm) => html`<${TB} head=${true} sm=${sm} cols=${cols} rows=${rows.map(r => r.map(pick))} />`;
      const ol = items => html`<${OL} items=${items.map(pick)} />`;
      const exam = (el, title) => html`<${Box} kind="exam" title=${title}>${el}</${Box}>`, practice = el => exam(el, t('Practice questions (ours)', 'أسئلة تدريب من عندنا'));
      const show = (id, el) => html`<${Reveal} id=${id}>${el}</${Reveal}>`, gap = html`<${Gap} h=${6} />`;
      const pencil = (...els) => html`<${Box} kind="pencil">${els}</${Box}>`;
      return [
        page(html`
          ${h2('Before we start', 'قبل ما نبدأ')}
          ${brain('Which function is still itself after you differentiate it, only multiplied by a number?', 'أنهي دالة لما تشتقها تفضل زي ما هي، بس مضروبة في رقم؟')}
          ${p(tex`e^{\lambda x}` + '. Its derivatives are ' + tex`\lambda e^{\lambda x}` + ' and ' + tex`\lambda^2e^{\lambda x}` + '. That one fact turns every equation of this chapter into <b>algebra</b>: find the roots, read the solution.', 'الـ ' + tex`e^{\lambda x}` + '. مشتقاتها ' + tex`\lambda e^{\lambda x}` + ' و ' + tex`\lambda^2e^{\lambda x}` + '. المعلومة دي لوحدها بتحول كل معادلات الفصل لـ <b>جبر</b>: هات الجذور واقرا الحل.')}
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('A misprint in the slides or the book, corrected, or a small addition of ours.', 'غلطة مطبوعة في السلايدز أو الكتاب واتصلّحت، أو إضافة صغيرة من عندنا.')}</span></div>
          </div>
          <${Grow} />
          ${hand('You need the quadratic formula. That is all!', 'محتاج قانون المعادلة التربيعية وبس!')}`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">7</span><span className="t">${A ? html`الفصل السابع<br/>الـ DEs من الرتب الأعلى` : html`Chapter seven<br/>Higher order DEs`}</span></div>
            <${Gap} h=${8} />${h1('Roots Make Solutions', 'الجذور بتعمل الحلول')}</div>
          ${say('dev', 'Second derivatives, fourth derivatives... Do I integrate four times?', 'مشتقة تانية ورابعة... هكامل أربع مرات؟')}
          ${say('lens', 'You will not integrate at all. Solve a polynomial and write down the answer.', 'مش هتكامل خالص. هتحل معادلة جبرية وتكتب الإجابة.', true)}
          ${p('All four finals we have (2021/2022, 2022/2023, 2023/2024, 2025/2026) ask this lecture: the three cases, ' + tex`y_c` + ' and ' + tex`y_p` + ', and one equation to solve.', 'الأربع فاينالات اللي معانا (2021/2022 و 2022/2023 و 2023/2024 و 2025/2026) فيها المحاضرة دي: التلات حالات، والـ ' + tex`y_c` + ' والـ ' + tex`y_p` + '، ومعادلة تتحل.')}
          ${hand('Learn three lines by heart and you own these marks.', 'احفظ تلات سطور وخد الدرجات دي.')}`, t('The nth order linear ODE', 'الـ linear ODE من الرتبة n')),

        page(html`
          ${h1('Linear, of order n', 'الـ linear من الرتبة n')}
          ${def(texd`a_n\frac{d^ny}{dx^n}+a_{n-1}\frac{d^{n-1}y}{dx^{n-1}}+\dots` + ' ' + texd`\dots+a_1\frac{dy}{dx}+a_0y=f(x)`, texd`a_n\frac{d^ny}{dx^n}+a_{n-1}\frac{d^{n-1}y}{dx^{n-1}}+\dots` + ' ' + texd`\dots+a_1\frac{dy}{dx}+a_0y=f(x)`)}
          ${p('It is <b>linear</b> when:', 'بتبقى <b>linear</b> لما:')}
          ${ol([['y and all its derivatives are of the <b>first degree</b>;', 'الـ y وكل مشتقاتها من <b>الدرجة الأولى</b>.'], ['all the coefficients ' + tex`a_n,\dots,a_0` + ' are functions of the independent variable <b>x only</b>, or constants.', 'كل المعاملات ' + tex`a_n,\dots,a_0` + ' دوال في <b>x بس</b> (الـ independent variable) أو ثوابت.']])}
          ${p('‡ The slide prints ' + tex`dy^n` + ' under the first derivative; it must be ' + tex`dx^n` + '.', '‡ السلايد كاتبة ' + tex`dy^n` + ' تحت أول مشتقة، والصح ' + tex`dx^n` + '.')}
          ${tb('1fr 1.5fr', [[['Right side', 'الطرف اليمين'], ['Name', 'الاسم']], [tex`f(x)=0`, '<b>homogeneous</b>'], [tex`f(x)\ne0`, '<b>non-homogeneous</b>']])}
          ${p('Here: homogeneous DEs with <b>constant</b> coefficients.', 'هنا هنحل الـ homogeneous اللي معاملاتها <b>ثوابت</b>.')}`),

        page(html`
          ${watch('This "homogeneous" (right side zero) is <b>not</b> the one of Lecture 2, where homogeneous first order DEs depend on ' + tex`\frac yx` + '.', 'كلمة homogeneous هنا (الطرف اليمين صفر) <b>غير</b> بتاعة محاضرة 2، اللي كانت بتعتمد على ' + tex`\frac yx` + '.')}
          ${h2('The D operator', 'الـ D operator')}
          ${def(tex`D=\frac d{dx}` + ', so ' + tex`Dy=\frac{dy}{dx}` + '. In the same way ' + texd`D^2y=\frac{d^2y}{dx^2},\qquad D^ny=\frac{d^ny}{dx^n}`, 'الـ ' + tex`D=\frac d{dx}` + '، يعني ' + tex`Dy=\frac{dy}{dx}` + '. وبنفس الطريقة ' + texd`D^2y=\frac{d^2y}{dx^2},\qquad D^ny=\frac{d^ny}{dx^n}`)}
          ${ex(['Read it aloud', 'اقراها بصوت عالي'], [texd`(D^4-8D^2+16)y=0`, ['means', 'معناها'], texd`y^{(4)}-8y''+16y=0`, ['The number 16 multiplies <b>y itself</b>.', 'الرقم 16 مضروب في <b>y نفسها</b>.']], true)}`),

        page(html`
          ${h1('How many constants?', 'كام ثابت؟')}
          ${def('<b>Theorem:</b> if ' + tex`y_1,y_2,\dots,y_n` + ' are n <b>independent</b> solutions of the homogeneous DE, then the general solution is ' + texd`y=c_1y_1+c_2y_2+\dots+c_ny_n`, '<b>النظرية:</b> لو ' + tex`y_1,y_2,\dots,y_n` + ' هما n حلول <b>مستقلة</b> للمعادلة الـ homogeneous، يبقى الحل العام ' + texd`y=c_1y_1+c_2y_2+\dots+c_ny_n`)}
          ${tb('1fr 1fr', [[['Order', 'الرتبة'], ['Constants', 'الثوابت']], [['second', 'التانية'], '2'], [['third', 'التالتة'], '3'], [['fourth', 'الرابعة'], '4'], ['n', 'n']])}
          ${say('lens', 'Order n needs n independent solutions. <b>Count the constants</b> before you put the pen down.', 'الرتبة n محتاجة n حلول مستقلة. <b>عد الثوابت</b> قبل ما تسيب القلم.', true)}
          ${hand('Two constants for order four? Something is missing.', 'ثابتين بس لرتبة رابعة؟ يبقى فيه حاجة ناقصة.')}`, t('Independent solutions', 'الحلول المستقلة')),

        page(html`
          ${h2('Independent? The book explains', 'يعني إيه مستقلة؟ كلام الكتاب')}
          ${def('Two functions are <b>linearly independent</b> if neither one is a constant multiple of the other.', 'دالتين <b>linearly independent</b> لو مفيش واحدة منهم هي التانية مضروبة في ثابت.')}
          ${tb('1fr 1fr', [[['Pair', 'الدالتين'], ['Verdict', 'الحكم']], [tex`x^2,\ 5x^2`, '<b>dependent</b>'], [tex`e^x,\ xe^x`, '<b>independent</b>']])}
          ${p('<b>Theorem 3:</b> if ' + tex`y_1` + ' and ' + tex`y_2` + ' solve the linear homogeneous DE, so does ' + tex`c_1y_1+c_2y_2` + '. Substitute: the terms group into ' + tex`c_1(0)+c_2(0)=0` + '.', '<b>نظرية 3:</b> لو ' + tex`y_1` + ' و ' + tex`y_2` + ' حلين للمعادلة الـ linear homogeneous، يبقى ' + tex`c_1y_1+c_2y_2` + ' كمان حل. عوّض: الحدود بتتجمع ' + tex`c_1(0)+c_2(0)=0` + '.')}
          ${p('<b>Theorem 4:</b> for ' + tex`P(x)y''+Q(x)y'+R(x)y=0` + ' with P(x) never 0, two linearly independent solutions give the general solution ' + tex`y=c_1y_1+c_2y_2` + '.', '<b>نظرية 4:</b> في ' + tex`P(x)y''+Q(x)y'+R(x)y=0` + ' والـ <bdi dir="ltr">P(x)</bdi> عمرها ما تبقى صفر، أي حلين مستقلين بيدوا الحل العام ' + tex`y=c_1y_1+c_2y_2` + '.')}`),

        page(html`
          ${h1('Three names you must know', 'تلات أسماء لازم تعرفهم')}
          ${tb('auto 1fr', [[['Symbol', 'الرمز'], ['Name and meaning', 'الاسم والمعنى']], [tex`y_c`, ['<b>complementary</b> (or homogeneous) solution: the solution of the homogeneous case', 'الـ <b>complementary</b> (أو homogeneous) solution: حل حالة الـ homogeneous']], [tex`y_p`, ['<b>particular</b> solution: any solution that satisfies the non-homogeneous case', 'الـ <b>particular</b> solution: أي حل بيحقق حالة الـ non-homogeneous']], [tex`y_G`, ['<b>general</b> solution', 'الـ <b>general</b> solution: الحل العام']]])}
          ${ex(null, [texd`y_G=y_c+y_p`], true)}
          ${watch(tex`y_c` + ' is <b>never</b> a solution of the given non-homogeneous DE. It solves the one with the same left side and 0 on the right. ' + tex`y_p` + ' always solves the given DE.', 'الـ ' + tex`y_c` + ' <b>عمرها</b> ما تكون حل للمعادلة الـ non-homogeneous نفسها. دي حل اللي ليها نفس الشمال واليمين صفر. والـ ' + tex`y_p` + ' دايمًا حل للمعادلة المعطاة.')}`, t('Complementary, particular, general', 'الـ complementary والـ particular والـ general')),

        page(html`${exam(rq('r-yc', 4, /^Thecomplementarysolutionis\|/, /^Thecomplementary\(orhomogeneous\)solutionis/, /^ThegeneralsolutionyG=/))}`),

        page(html`
          ${h2('Why does the sum work? (book)', 'ليه الجمع شغال؟ (الكتاب)')}
          ${p('Take any two solutions of the non-homogeneous DE. Their <b>difference</b> solves the homogeneous one: the right sides cancel. So every solution is one particular solution plus some ' + tex`y_c` + '.', 'خد أي حلين للـ non-homogeneous. <b>الفرق</b> بينهم حل للـ homogeneous، لأن الطرف اليمين بيروح مع بعضه. يبقى كل حل هو ' + tex`y_p` + ' واحد زائد ' + tex`y_c` + '.')}
          ${ex(['A small one: ' + tex`y''+4y=12` + ' ‡', 'مثال صغير: ' + tex`y''+4y=12` + ' ‡'], [[tex`y_p=3` + ' works, because ' + tex`0+4\cdot3=12` + '.', 'الـ ' + tex`y_p=3` + ' تنفع، لأن ' + tex`0+4\cdot3=12` + '.'], [tex`y_c=c_1\cos2x+c_2\sin2x` + ' (case 2 will show how).', 'والـ ' + tex`y_c=c_1\cos2x+c_2\sin2x` + ' (الحالة 2 هتوريك إزاي).'], texd`y_G=c_1\cos2x+c_2\sin2x+3`], true)}
          ${p('To find ' + tex`y_p` + ' the book names <b>undetermined coefficients</b> and <b>variation of parameters</b>, and says only the first is studied. The exam question that needs it is solved near the end.', 'عشان تجيب ' + tex`y_p` + ' الكتاب ذاكر <b>undetermined coefficients</b> و <b>variation of parameters</b>، وبيقول إن الأولى بس هي اللي بتتدرس. والسؤال اللي محتاجها محلول قرب الآخر.')}`),

        page(html`${practice(own('o-yc', [2, 2, 4], /^Thecomplementarysolutionycisitself/, /^Thedifferenceofanytwosolutions/, /^Ify=e2x,then/))}
          ${hand('For the last one: ' + tex`D^2y=4e^{2x}` + ' and ' + tex`Dy=2e^{2x}` + '.', 'للأخيرة: ' + tex`D^2y=4e^{2x}` + ' و ' + tex`Dy=2e^{2x}`)}`),

        page(html`
          ${h1('The characteristic equation', 'الـ characteristic equation')}
          ${p('Take ' + tex`y''+a_1y'+a_0y=0` + ' and try ' + tex`y=e^{\lambda x}` + ':', 'خد ' + tex`y''+a_1y'+a_0y=0` + ' وجرب ' + tex`y=e^{\lambda x}` + ':')}
          ${ex(null, [texd`y'=\lambda e^{\lambda x},\qquad y''=\lambda^2e^{\lambda x}`, texd`(\lambda^2+a_1\lambda+a_0)e^{\lambda x}=0`, [tex`e^{\lambda x}` + ' is never 0, so the bracket is:', 'الـ ' + tex`e^{\lambda x}` + ' عمرها ما تبقى صفر، يبقى القوس هو اللي صفر:'], texd`\lambda^2+a_1\lambda+a_0=0`], true)}
          ${def('This is the <b>characteristic equation (c/e)</b>, or <b>auxiliary equation</b>, of the DE.', 'دي اسمها <b>characteristic equation (c/e)</b> أو <b>auxiliary equation</b>.')}
          ${say('dev', 'So the whole DE became a quadratic?', 'يعني المعادلة كلها بقت معادلة تربيعية؟')}
          ${hand('Yes. The book writes r instead of λ.', 'أيوه. والكتاب بيكتب r بدل λ.')}`, t('The characteristic equation', 'الـ characteristic equation')),

        page(html`
          ${h2('The quick rule', 'القاعدة السريعة')}
          ${tb('1fr 1fr', [[['Replace', 'شيل'], ['by', 'وحط']], [tex`y''`, tex`\lambda^2`], [tex`y'`, tex`\lambda`], [tex`y`, '<b>1</b>']])}
          ${watch('If y itself is missing there is <b>no constant term</b>; if ' + tex`y'` + ' is missing there is <b>no λ term</b>. ' + tex`2y''-8y=0` + ' is ' + tex`2\lambda^2-8=0` + ', not ' + tex`2\lambda^2-8\lambda=0` + '.', 'لو y نفسها مش موجودة يبقى <b>مفيش حد ثابت</b>، ولو ' + tex`y'` + ' مش موجودة يبقى <b>مفيش حد λ</b>. المعادلة ' + tex`2y''-8y=0` + ' تبقى ' + tex`2\lambda^2-8=0` + ' مش ' + tex`2\lambda^2-8\lambda=0` + '.')}
          ${ex(['Roots of ' + tex`ay''+by'+cy=0`, 'جذور ' + tex`ay''+by'+cy=0`], [['Factor, or use the formula:', 'حلل، أو استخدم القانون:'], texd`\lambda=\frac{-b\pm\sqrt{b^2-4ac}}{2a}`], true)}`),

        page(html`<${Fig} name="la-char" head=${t('The machine: set a, b, c', 'الماكينة: غيّر a و b و c')} />`),

        page(html`
          ${h1('Three lines to learn by heart', 'تلات سطور تتحفظ')}
          ${p('The sign of ' + tex`b^2-4ac` + ' decides:', 'إشارة ' + tex`b^2-4ac` + ' هي اللي بتحكم:')}
          ${ex(tex`b^2-4ac\gt0` + ': <b>real and distinct</b>', [texd`\lambda_1\ne\lambda_2`, texd`y=c_1e^{\lambda_1x}+c_2e^{\lambda_2x}`], true)}
          ${ex(tex`b^2-4ac=0` + ': <b>repeated</b>', [texd`\lambda_1=\lambda_2=\lambda`, texd`y=c_1e^{\lambda x}+c_2xe^{\lambda x}`], true)}
          ${ex(tex`b^2-4ac\lt0` + ': <b>complex conjugate</b>', [texd`\lambda_{1,2}=\alpha\pm i\beta`, texd`y=e^{\alpha x}(c_1\cos\beta x+c_2\sin\beta x)`], true)}
          ${hand('Every final asks this table directly.', 'كل فاينال بيسأل الجدول ده مباشرة.')}`, t('The three cases', 'التلات حالات')),

        page(html`${exam(rq('r-case', 2, /^Whenλ1,λ2arerealanddistinct/, /^Ifwehaveλ1,λ2repeatedroots/, /^Whenλ1,λ2arecomplexconjugate/))}`),

        page(html`
          ${h1('Case 1: real and distinct', 'الحالة 1: حقيقيين مختلفين')}
          ${p('Lecture example, and <b>written in the Final 2023/2024</b> (5 marks): ' + texd`y''+5y'+6y=0`, 'مثال المحاضرة، وجه <b>مقالي في فاينال 2023/2024</b> (5 درجات): ' + texd`y''+5y'+6y=0`)}
          ${ex(['Write exactly this', 'اكتب كده بالظبط'], [texd`\lambda^2+5\lambda+6=0`, texd`(\lambda+2)(\lambda+3)=0`, texd`\lambda_1=-2,\qquad\lambda_2=-3`, texd`y=c_1e^{-2x}+c_2e^{-3x}`], true)}
          ${watch('The root makes the bracket <b>zero</b>: ' + tex`(\lambda+2)=0` + ' gives <bdi dir="ltr">−2</bdi>, <b>not</b> <bdi dir="ltr">+2</bdi>.', 'الجذر هو اللي بيخلي القوس <b>صفر</b>: ' + tex`(\lambda+2)=0` + ' بتدي <bdi dir="ltr">−2</bdi> <b>مش</b> <bdi dir="ltr">+2</bdi>.')}`, t('Case 1: real and distinct roots', 'الحالة 1: جذرين حقيقيين مختلفين')),

        page(html`
          ${ex(['Book Example 1 (also Sheet 2): ' + tex`y''+y'-6y=0`, 'مثال الكتاب 1 (وفي شيت 2): ' + tex`y''+y'-6y=0`], [texd`(\lambda-2)(\lambda+3)=0`, texd`y=c_1e^{2x}+c_2e^{-3x}`], true)}
          ${ex(['Book Example 2: ' + tex`3y''+y'-y=0`, 'مثال الكتاب 2: ' + tex`3y''+y'-y=0`], [texd`3\lambda^2+\lambda-1=0`, texd`\lambda=\frac{-1\pm\sqrt{1+12}}6=\frac{-1\pm\sqrt{13}}6`, ['Ugly roots, the same rule:', 'جذور شكلها وحش، بس نفس القاعدة:'], texd`y=c_1e^{(-1+\sqrt{13})x/6}+{}` + ' ' + texd`c_2e^{(-1-\sqrt{13})x/6}`], true)}
          ${say('dev', 'A root under a root sign is still real?', 'يعني الجذر اللي فيه √ لسه حقيقي؟')}
          ${say('lens', 'Yes: 13 is positive. Only a <b>negative</b> number under the root brings i.', 'أيوه: 13 موجب. الـ i بتيجي بس لما اللي تحت الجذر <b>سالب</b>.', true)}`),

        page(html`
          ${h1('Case 2: complex roots', 'الحالة 2: جذور complex')}
          ${def(tex`\lambda_{1,2}=\alpha\pm i\beta` + ': ' + texd`y=e^{\alpha x}(c_1\cos\beta x+c_2\sin\beta x)` + ' ' + tex`\alpha` + ' goes to the exponential; ' + tex`\beta` + ', the number next to i, goes to cos and sin.', 'لما ' + tex`\lambda_{1,2}=\alpha\pm i\beta` + ': ' + texd`y=e^{\alpha x}(c_1\cos\beta x+c_2\sin\beta x)` + ' الـ ' + tex`\alpha` + ' مع الـ exponential، والـ ' + tex`\beta` + ' (الرقم اللي جنب i) مع cos و sin.')}
          ${ex(['Lecture example: ' + tex`y''+4y'+13y=0`, 'مثال المحاضرة: ' + tex`y''+4y'+13y=0`], [texd`\lambda^2+4\lambda+13=0`, texd`\lambda=\frac{-4\pm\sqrt{16-52}}2=\frac{-4\pm6i}2`, texd`\lambda_{1,2}=-2\pm3i`, texd`y=e^{-2x}(c_1\cos3x+c_2\sin3x)`], true)}
          ${watch('Divide <b>both</b> parts by 2a: 6i becomes 3i.', 'اقسم <b>الجزئين</b> على 2a: الـ <bdi dir="ltr">6i</bdi> تبقى <bdi dir="ltr">3i</bdi>.')}`, t('Case 2: complex conjugate roots', 'الحالة 2: جذور complex conjugate')),

        page(html`
          ${h2('One sign changes everything', 'إشارة واحدة بتغير كل حاجة')}
          ${ex(tex`y''+9y=0`, [texd`\lambda^2+9=0,\qquad\lambda_{1,2}=\pm3i`, [tex`\alpha=0` + ', ' + tex`\beta=3` + ', and ' + tex`e^{0x}=1` + ':', 'هنا ' + tex`\alpha=0` + ' و ' + tex`\beta=3` + ' و ' + tex`e^{0x}=1` + ':'], texd`y=c_1\cos3x+c_2\sin3x`], true)}
          ${ex(tex`y''-9y=0`, [texd`\lambda^2-9=0,\qquad\lambda=\pm3`, texd`y=c_1e^{3x}+c_2e^{-3x}`])}
          ${p('‡ The slide writes ' + tex`\lambda_1=\lambda_2=\pm3i` + '. The two roots are different, 3i and <bdi dir="ltr">−3i</bdi>; this is <b>not</b> the repeated case.', '‡ السلايد كاتبة ' + tex`\lambda_1=\lambda_2=\pm3i` + '. الجذرين مختلفين، <bdi dir="ltr">3i</bdi> و <bdi dir="ltr">−3i</bdi>، ودي <b>مش</b> حالة التكرار.')}
          ${hand('y″ + 9y = 0 came in three finals.', 'المعادلة الأولى جت في تلات فاينالات.')}`),

        page(html`${exam(rq('r-cx', 1, /^Thesolutionofy″\+9y=0is\|y=/, /^Thesolutionofy″\+4y′\+13y=0is/))}`),

        page(html`${pencil(html`<p className="hf-p small">${X('Match each DE with its c/e.', 'وصّل كل DE بالـ c/e بتاعتها.')}</p>`, html`<${Match} id="m-ce" left=${[tex`y''+9y=0`, tex`y''-7y'=0`, tex`y''+2y'+y=0`]} right=${[tex`\lambda^2-7\lambda=0`, tex`\lambda^2+2\lambda+1=0`, tex`\lambda^2+9=0`]} answer=${[2, 0, 1]} />`)}`),

        page(html`${practice(html`${mq('o-16', /^Thesolutionofy″−16y=0is/, true)}${mq('o-12i', /^WhichDEhasthecharacteristicroots/, true)}`)}`),

        page(html`
          ${ex(['Book Example 4: ' + tex`y''-6y'+13y=0`, 'مثال الكتاب 4: ' + tex`y''-6y'+13y=0`], [texd`\lambda=\frac{6\pm\sqrt{36-52}}2=\frac{6\pm\sqrt{-16}}2`, texd`\lambda=3\pm2i`, texd`y=e^{3x}(c_1\cos2x+c_2\sin2x)`], true)}
          ${ex(['In general (book)', 'بشكل عام (الكتاب)'], [texd`\alpha=-\frac b{2a},\qquad\beta=\frac{\sqrt{4ac-b^2}}{2a}`])}
          ${brain('Build it backwards: roots ' + tex`\alpha\pm i\beta` + ' come from ' + tex`\lambda^2-2\alpha\lambda+(\alpha^2+\beta^2)=0` + '. Try 3 ± 2i: ' + tex`\lambda^2-6\lambda+13` + '. ‡', 'امشي بالعكس: الجذور ' + tex`\alpha\pm i\beta` + ' بتيجي من ' + tex`\lambda^2-2\alpha\lambda+(\alpha^2+\beta^2)=0` + '. جرب <bdi dir="ltr">3 ± 2i</bdi>: تطلع ' + tex`\lambda^2-6\lambda+13` + '. ‡')}`),

        page(html`
          ${h2('Where do cos and sin come from?', 'الـ cos والـ sin جم منين؟')}
          ${p('From Euler’s equation (book):', 'من معادلة Euler (الكتاب):')}
          ${ex(null, [texd`e^{i\theta}=\cos\theta+i\sin\theta`], true)}
          ${ex(['Put the two roots in case 1’s formula', 'حط الجذرين في قانون الحالة 1'], [texd`C_1e^{(\alpha+i\beta)x}+C_2e^{(\alpha-i\beta)x}`, texd`=e^{\alpha x}[(C_1+C_2)\cos\beta x+{}` + ' ' + texd`i(C_1-C_2)\sin\beta x]`, ['Call ' + tex`c_1=C_1+C_2` + ' and ' + tex`c_2=i(C_1-C_2)` + '.', 'سمّي ' + tex`c_1=C_1+C_2` + ' و ' + tex`c_2=i(C_1-C_2)` + '.']])}
          <${Dumb} qa=${[[t('So case 2 is really case 1?', 'يعني الحالة 2 هي الحالة 1؟'), t('Yes, written with real functions. In the exam write the cos and sin form, never ' + tex`e^{3ix}` + '.', 'أيوه، بس مكتوبة بدوال حقيقية. في الامتحان اكتب شكل cos و sin، مش ' + tex`e^{3ix}` + '.')]]} />`),

        page(html`
          ${h1('Case 3: repeated roots', 'الحالة 3: جذور متكررة')}
          ${def(tex`\lambda_1=\lambda_2=\lambda` + ': ' + texd`y=c_1e^{\lambda x}+c_2xe^{\lambda x}` + ' The second solution is multiplied by <b>x</b>.', 'لما ' + tex`\lambda_1=\lambda_2=\lambda` + ': ' + texd`y=c_1e^{\lambda x}+c_2xe^{\lambda x}` + ' الحل التاني مضروب في <b>x</b>.')}
          ${ex(['Lecture example: ' + tex`y''-4y'+4y=0`, 'مثال المحاضرة: ' + tex`y''-4y'+4y=0`], [texd`\lambda^2-4\lambda+4=0`, texd`(\lambda-2)^2=0,\qquad\lambda_1=\lambda_2=2`, texd`y=c_1e^{2x}+c_2xe^{2x}`], true)}
          ${watch('Forgetting the x is the most common mistake here. A solved copy of Sheet 8 that goes around forgets it twice.', 'نسيان الـ x أشهر غلطة هنا. فيه حل منتشر لشيت 8 ناسيها مرتين.')}`, t('Case 3: repeated roots', 'الحالة 3: جذور متكررة')),

        page(html`
          ${pencil(html`<p className="hf-p small">${X('<b>Final 2025/2026, written:</b> solve ' + tex`y''+2y'+y=0` + '. On paper first.', '<b>فاينال 2025/2026، مقالي:</b> حل ' + tex`y''+2y'+y=0` + '. على ورقة الأول.')}</p>`, show('w-f25', ex(null, [texd`\lambda^2+2\lambda+1=0`, texd`(\lambda+1)^2=0`, texd`\lambda_1=\lambda_2=-1`, ['Repeated, so the second solution gets an x:', 'متكرر، يبقى الحل التاني ياخد x:'], texd`y=c_1e^{-x}+c_2xe^{-x}`])))}
          ${ex(['Book Example 3 (the page lost the equation itself): ' + tex`4y''+12y'+9y=0`, 'مثال الكتاب 3 (الصفحة ضاعت منها المعادلة نفسها): ' + tex`4y''+12y'+9y=0`], [texd`4\lambda^2+12\lambda+9=(2\lambda+3)^2=0`, texd`\lambda=-\tfrac32`, texd`y=c_1e^{-3x/2}+c_2xe^{-3x/2}`], true)}`),

        page(html`${exam(rq('r-rep', 2, /^Thesolutionofy″\+2y′\+y=0is/, /^Thesolutionofy″−4y′\+4y=0is/, /^Thesolutionofy″\+9y=0is\|yc=/))}`),

        page(html`
          ${h2('Why do we need the x?', 'ليه محتاجين الـ x؟')}
          ${ex(['Without it', 'من غيرها'], [texd`c_1e^{\lambda x}+c_2e^{\lambda x}=(c_1+c_2)e^{\lambda x}`, ['Only <b>one</b> solution with one constant. Order 2 needs two <b>independent</b> solutions, and ' + tex`e^{\lambda x}` + ', ' + tex`xe^{\lambda x}` + ' are independent.', 'حل <b>واحد</b> بثابت واحد. والرتبة التانية عايزة حلين <b>مستقلين</b>، والـ ' + tex`e^{\lambda x}` + ' والـ ' + tex`xe^{\lambda x}` + ' مستقلين.']], true)}
          ${ex(['The book’s check: ' + tex`y_2=xe^{rx}` + ' in ' + tex`ay''+by'+cy`, 'تأكيد الكتاب: حط ' + tex`y_2=xe^{rx}` + ' في ' + tex`ay''+by'+cy`], [texd`(2ar+b)e^{rx}+(ar^2+br+c)xe^{rx}=0`, ['The first bracket is 0 because ' + tex`r=-\frac b{2a}` + '; the second because r is a root.', 'القوس الأول صفر لأن ' + tex`r=-\frac b{2a}` + '، والتاني صفر لأن r جذر.']])}
          ${brain('Would ' + tex`xe^{\lambda x}` + ' also work for two <b>different</b> roots? Look at the first bracket.', 'طب ' + tex`xe^{\lambda x}` + ' تنفع لو الجذرين <b>مختلفين</b>؟ بص على القوس الأول.')}
          ${p('No: then ' + tex`r\ne-\frac b{2a}` + ', and the first bracket is not 0.', 'لأ: ساعتها ' + tex`r\ne-\frac b{2a}` + ' والقوس الأول مش صفر.')}`),

        page(html`<${Fig} name="la-cases" head=${t('Name the case', 'سمّي الحالة')} />`),

        page(html`<${Fig} name="la-shapes" head=${t('What do they look like?', 'شكلهم إيه؟')} />`),

        page(html`
          <${Fireside} sub=${t('Tonight: Repeated and Complex. (Our own dialogue.)', 'الليلة: Repeated و Complex. (حوار من عندنا.)')} />
          <${Chat} names=${['Repeated', 'Complex']} lines=${A ? [[0, 'أنا جذر واحد شغال شغلانتين.'], [1, 'وأنا زوج: ' + tex`\alpha+i\beta` + ' و ' + tex`\alpha-i\beta` + '. مابنتفرقش.'], [0, 'عشان أبقى حلين باخد x في التاني.'], [1, 'وأنا باخد cos و sin. الـ ' + tex`\beta` + ' جواهم.'], [0, 'والـ ' + tex`\alpha` + ' بتاعتك؟'], [1, 'في الـ e برة القوس. ولو صفر بتختفي.'], [0, 'الناس بتنسى الـ x بتاعتي.'], [1, 'وبتحط الـ ' + tex`\beta` + ' في الـ e. خسارة درجات!']] : [[0, 'I am one root doing two jobs.'], [1, 'I am a pair: ' + tex`\alpha+i\beta` + ' and ' + tex`\alpha-i\beta` + '. We never travel alone.'], [0, 'To give two solutions I put an x in the second.'], [1, 'I use cos and sin, with ' + tex`\beta` + ' inside.'], [0, 'And your ' + tex`\alpha` + '?'], [1, 'In the e, outside the bracket. When it is 0 it disappears.'], [0, 'People forget my x.'], [1, 'And they put my ' + tex`\beta` + ' in the e. Lost marks!']]} />`),

        page(html`
          ${h1('Find the constants: IVP', 'هات الثوابت: IVP')}
          ${def('<b>Initial-value problem (IVP):</b> both conditions are at the <b>same</b> point: ' + texd`y(x_0)=y_0,\qquad y'(x_0)=y_1`, 'الـ <b>initial-value problem (IVP):</b> الشرطين عند <b>نفس</b> النقطة: ' + texd`y(x_0)=y_0,\qquad y'(x_0)=y_1`)}
          ${p('With continuous coefficients and ' + tex`P(x)\ne0` + ' (the book’s conditions) it has <b>exactly one</b> solution.', 'لو المعاملات متصلة و ' + tex`P(x)\ne0` + ' (شروط الكتاب) يبقى ليها <b>حل واحد بالظبط</b>.')}
          ${ol([['Find the general solution.', 'هات الحل العام.'], ['Differentiate it.', 'اشتقه.'], ['Put the two conditions.', 'عوّض بالشرطين.'], ['Solve two equations for ' + tex`c_1` + ' and ' + tex`c_2` + '.', 'حل معادلتين في ' + tex`c_1` + ' و ' + tex`c_2` + '.']])}
          ${watch('Put the conditions in the <b>general</b> solution, and differentiate <b>before</b> you put x = 0.', 'عوّض بالشروط في الحل <b>العام</b>، واشتق <b>قبل</b> ما تحط <bdi dir="ltr">x = 0</bdi>.')}`, t('Initial and boundary values', 'الـ initial والـ boundary values')),

        page(html`
          ${h2('The lecture example', 'مثال المحاضرة')}
          ${p(texd`y''-4y'-5y=0,\quad y(0)=1,\ y'(0)=0`, texd`y''-4y'-5y=0,\quad y(0)=1,\ y'(0)=0`)}
          ${ex(['General solution and its derivative', 'الحل العام ومشتقته'], [texd`(\lambda-5)(\lambda+1)=0,\quad\lambda=5,\,-1`, texd`y=c_1e^{5x}+c_2e^{-x}`, texd`y'=5c_1e^{5x}-c_2e^{-x}`])}
          ${ex(['At x = 0 every exponential is 1', 'عند <bdi dir="ltr">x = 0</bdi> كل exponential بواحد'], [texd`c_1+c_2=1,\qquad5c_1-c_2=0`, ['Add them: ' + tex`6c_1=1` + '.', 'اجمعهم: ' + tex`6c_1=1` + '.'], texd`c_1=\tfrac16,\qquad c_2=\tfrac56`, texd`y=\tfrac16e^{5x}+\tfrac56e^{-x}`], true)}
          ${hand('Check: 1/6 + 5/6 = 1 and 5/6 − 5/6 = 0.', 'اتأكد: <bdi dir="ltr">1/6 + 5/6 = 1</bdi> و <bdi dir="ltr">5/6 − 5/6 = 0</bdi>')}`),

        page(html`<${Fig} name="la-ivp7" head=${t('A point and a slope', 'نقطة وميل')} />`),

        page(html`
          ${ex(['Book Example 5: ' + tex`y''+y'-6y=0` + ', ' + tex`y(0)=1` + ', ' + tex`y'(0)=0`, 'مثال الكتاب 5: ' + tex`y''+y'-6y=0` + ' و ' + tex`y(0)=1` + ' و ' + tex`y'(0)=0`], [texd`y=c_1e^{2x}+c_2e^{-3x}`, texd`c_1+c_2=1,\qquad2c_1-3c_2=0`, texd`c_2=\tfrac23c_1,\quad c_1=\tfrac35,\quad c_2=\tfrac25`, texd`y=\tfrac35e^{2x}+\tfrac25e^{-3x}`], true)}
          ${exam(mq('q-ivp', /^Thesolutionofy″−4y′−5y=0/))}`),

        page(html`
          ${h2('Two different points: BVP', 'نقطتين مختلفتين: BVP')}
          ${def('<b>Boundary-value problem (BVP):</b> the conditions are at two <b>different</b> points, ' + tex`y(x_0)=y_0` + ' and ' + tex`y(x_1)=y_1` + '. It does <b>not always</b> have a solution.', 'الـ <b>boundary-value problem (BVP):</b> الشرطين عند نقطتين <b>مختلفتين</b>، ' + tex`y(x_0)=y_0` + ' و ' + tex`y(x_1)=y_1` + '. و <b>مش دايمًا</b> ليها حل.')}
          ${ex(['Book Example 6: ' + tex`y''+2y'+y=0` + ', ' + tex`y(0)=1` + ', ' + tex`y(1)=3`, 'مثال الكتاب 6: ' + tex`y''+2y'+y=0` + ' و ' + tex`y(0)=1` + ' و ' + tex`y(1)=3`], [texd`y=c_1e^{-x}+c_2xe^{-x}`, ['x = 0 gives ' + tex`c_1=1` + '. Then x = 1:', 'عند الصفر ' + tex`c_1=1` + '. وبعدين عند 1:'], texd`e^{-1}+c_2e^{-1}=3\ \Rightarrow\ 1+c_2=3e`, texd`y=e^{-x}+(3e-1)xe^{-x}`], true)}
          ${hand('No y′ here: a BVP needs no derivative.', 'مفيش مشتقة هنا: الـ BVP مش محتاجاها.')}`),

        page(html`<${Fig} name="la-bvp" head=${t('Aim at the second point', 'صوّب على النقطة التانية')} />`),

        page(html`
          ${h1('Order 3, 4, n: three steps', 'رتبة 3 و 4 و n: تلات خطوات')}
          ${ol([['<b>Set the c/e:</b> ' + texd`a_n\lambda^n+a_{n-1}\lambda^{n-1}+\dots+a_1\lambda+a_0=0`, '<b>اكتب الـ c/e:</b> ' + texd`a_n\lambda^n+a_{n-1}\lambda^{n-1}+\dots+a_1\lambda+a_0=0`], ['<b>Find the roots</b> ' + tex`\lambda_1,\lambda_2,\dots,\lambda_n` + '.', '<b>هات الجذور</b> ' + tex`\lambda_1,\lambda_2,\dots,\lambda_n` + '.'], ['According to the <b>nature of these roots</b>, write the linearly independent solutions and add them.', 'حسب <b>نوع الجذور</b>، اكتب الحلول المستقلة واجمعهم.']])}
          ${tb('1fr 1.6fr', [[['Root', 'الجذر'], ['Its part', 'الجزء بتاعه']], [tex`\lambda=0`, [tex`c_1` + ', because ' + tex`e^{0x}=1`, 'الثابت ' + tex`c_1` + ' لأن ' + tex`e^{0x}=1`]], [['real, once', 'حقيقي مرة'], tex`c_1e^{\lambda x}`], [['real, twice', 'حقيقي مرتين'], tex`c_1e^{\lambda x}+c_2xe^{\lambda x}`], [['real, k times ‡', 'حقيقي k مرة ‡'], tex`(c_1+c_2x+\dots{}` + ' ' + tex`{}+c_kx^{k-1})e^{\lambda x}`], [[tex`\alpha\pm i\beta` + ', once', tex`\alpha\pm i\beta` + ' مرة'], tex`e^{\alpha x}(c_1\cos\beta x{}` + ' ' + tex`{}+c_2\sin\beta x)`], [[tex`\alpha\pm i\beta` + ', twice', tex`\alpha\pm i\beta` + ' مرتين'], ['the same, plus <b>x times</b> a second copy with new constants', 'نفس الجزء، زائد نسخة تانية <b>مضروبة في x</b> بثوابت جديدة']]])}`, t('Higher orders', 'الرتب الأعلى')),

        page(html`
          ${h2('How to find the roots', 'إزاي تجيب الجذور')}
          ${tb('1fr 1.25fr', [[['You see', 'لو شفت'], ['Do', 'اعمل']], [['no constant term', 'مفيش حد ثابت'], ['take ' + tex`\lambda` + ' out', 'خد ' + tex`\lambda` + ' عامل مشترك']], [['four terms', 'أربع حدود'], ['group them two by two', 'جمّعهم اتنين اتنين']], [['only ' + tex`\lambda^4` + ' and ' + tex`\lambda^2`, tex`\lambda^4` + ' و ' + tex`\lambda^2` + ' بس'], ['a quadratic in ' + tex`\lambda^2`, 'معادلة تربيعية في ' + tex`\lambda^2`]], [['none of these', 'ولا حاجة من دول'], ['try small divisors of the constant term (' + tex`\pm1,\pm2` + ') and divide', 'جرب قواسم الحد الثابت الصغيرة (' + tex`\pm1,\pm2` + ') واقسم']]])}
          ${ex(['Lecture Example 1: ' + tex`y'''-2y''-3y'=0`, 'مثال المحاضرة 1: ' + tex`y'''-2y''-3y'=0`], [texd`\lambda(\lambda^2-2\lambda-3)=0`, texd`\lambda(\lambda-3)(\lambda+1)=0`, texd`\lambda_1=0,\ \lambda_2=-1,\ \lambda_3=3`, texd`y=c_1+c_2e^{-x}+c_3e^{3x}`], true)}
          ${watch('Do not divide by ' + tex`\lambda` + ': you lose the root 0 and the lone ' + tex`c_1` + '.', 'أوعى تقسم على ' + tex`\lambda` + ': هتضيع الجذر صفر ومعاه الـ ' + tex`c_1` + ' اللي لوحدها.')}`),

        page(html`
          ${ex(['Lecture Example 2, grouping', 'مثال المحاضرة 2، بالتجميع'], [texd`y'''-y''+4y'-4y=0`, texd`\lambda^3-\lambda^2+4\lambda-4=0`, texd`\lambda^2(\lambda-1)+4(\lambda-1)=0`, texd`(\lambda-1)(\lambda^2+4)=0`, texd`\lambda_1=1,\quad\lambda_{2,3}=\pm2i`, texd`y=c_1e^x+c_2\cos2x+c_3\sin2x`], true)}
          ${practice(mq('o-7', /^Solvey″−7y′=0/, true))}`, t('The four lecture examples', 'الأربع أمثلة بتوع المحاضرة')),

        page(html`
          ${ex(['Example 3: ' + tex`(D^4+2D^2+1)y=0`, 'مثال 3: ' + tex`(D^4+2D^2+1)y=0`], [texd`(\lambda^2+1)^2=0`, texd`\lambda_{1,2}=\pm i=\lambda_{3,4}`, texd`y=(c_1\cos x+c_2\sin x)` + ' ' + texd`{}+x(c_3\cos x+c_4\sin x)`], true)}
          ${ex(['Example 4: ' + tex`(D^4-8D^2+16)y=0`, 'مثال 4: ' + tex`(D^4-8D^2+16)y=0`], [texd`\lambda^4-8\lambda^2+16=(\lambda^2-4)^2=0`, texd`(\lambda-2)^2(\lambda+2)^2=0`, texd`\lambda_{1,2}=2,\quad\lambda_{3,4}=-2`, texd`y=(c_1e^{2x}+c_2xe^{2x})` + ' ' + texd`{}+(c_3e^{-2x}+c_4xe^{-2x})`], true)}
          ${watch('They look alike but differ in <b>one sign</b>: ' + tex`(\lambda^2+1)^2` + ' gives cos and sin, ' + tex`(\lambda^2-4)^2` + ' gives exponentials.', 'شبه بعض بس الفرق <b>إشارة واحدة</b>: ' + tex`(\lambda^2+1)^2` + ' بتدي cos و sin، و ' + tex`(\lambda^2-4)^2` + ' بتدي exponentials.')}`),

        page(html`<${Fig} name="la-roots" head=${t('Every root adds its part', 'كل جذر بيزود جزءه')} />`),

        page(html`${exam(html`${mq('q-h2', /^Thesolutionofy‴−y″\+4y′−4y=0is/)}${mq('q-h3', /^Thesolutionof\(D4\+2D2\+1\)y=0is/)}`)}`),

        page(html`
          ${h1('The one with a right side', 'اللي ليها طرف يمين')}
          ${p('Final 2021/2022, a choice: ' + texd`y''+10y'+25y=4e^{-5x}` + ' The paper says "general solution", but every option is a <b>particular</b> solution ' + tex`y_p` + '.', 'فاينال 2021/2022، اختياري: ' + texd`y''+10y'+25y=4e^{-5x}` + ' الورقة كاتبة "general solution"، بس كل الاختيارات <b>particular</b> يعني ' + tex`y_p` + '.')}
          ${ex(['Fastest way in the exam: substitute ' + tex`y_p=2x^2e^{-5x}`, 'أسرع طريقة في الامتحان: عوّض بـ ' + tex`y_p=2x^2e^{-5x}`], [texd`y_p'=(4x-10x^2)e^{-5x}`, texd`y_p''=(4-40x+50x^2)e^{-5x}`])}
          ${ex(['Add ' + tex`y_p''+10y_p'+25y_p`, 'اجمع ' + tex`y_p''+10y_p'+25y_p`], [[tex`x^2` + ' terms: ' + tex`50-100+50=0`, 'حدود ' + tex`x^2` + ': ' + tex`50-100+50=0`], ['x terms: ' + tex`-40+40=0`, 'حدود x: ' + tex`-40+40=0`], [tex`4e^{-5x}` + ' is left. <b>It fits.</b>', 'فضل ' + tex`4e^{-5x}` + '. <b>يبقى هو.</b>']], true)}`, t('The non-homogeneous exam question', 'سؤال الـ non-homogeneous')),

        page(html`
          ${h2('How is it found? ‡', 'بنجيبه إزاي؟ ‡')}
          ${p('Undetermined coefficients. First ' + tex`y_c` + ':', 'بالـ undetermined coefficients. الأول ' + tex`y_c` + ':')}
          ${ex(null, [texd`(\lambda+5)^2=0`, texd`y_c=c_1e^{-5x}+c_2xe^{-5x}`])}
          ${p('The right side is ' + tex`e^{-5x}` + ', so we would try ' + tex`Ae^{-5x}` + '. But ' + tex`e^{-5x}` + ' and ' + tex`xe^{-5x}` + ' are <b>already in</b> ' + tex`y_c` + ', so multiply by ' + tex`x^2` + ':', 'الطرف اليمين ' + tex`e^{-5x}` + '، فكنا هنجرب ' + tex`Ae^{-5x}` + '. بس ' + tex`e^{-5x}` + ' و ' + tex`xe^{-5x}` + ' <b>موجودين</b> في ' + tex`y_c` + '، يبقى اضرب في ' + tex`x^2` + ':')}
          ${ex(['Try ' + tex`y_p=Ax^2e^{-5x}`, 'جرب ' + tex`y_p=Ax^2e^{-5x}`], [texd`2Ae^{-5x}=4e^{-5x},\qquad A=2`, ['The full general solution:', 'والحل العام كله:'], texd`y_G=c_1e^{-5x}+c_2xe^{-5x}+2x^2e^{-5x}`], true)}`),

        page(html`<${Fig} name="la-ledger" head=${t('Who leaves what?', 'مين بيسيب إيه؟')} />`),

        page(html`${exam(mq('q-nh', /^ThegeneralsolutionoftheDEy″\+10y′/))}
          ${hand('Test each option by substituting. No theory needed.', 'اختبر كل اختيار بالتعويض. من غير نظري.')}`),

        page(html`
          ${h1('Sheet 2, questions 6 to 14', 'شيت 2، من 6 لـ 14')}
          ${tb('1.25fr .85fr 1.5fr', [[['Equation', 'المعادلة'], ['Roots', 'الجذور'], ['Solution, y =', 'الحل <bdi dir="ltr">y =</bdi>']],
            ['<bdi dir="ltr">6.</bdi> ' + tex`y''+y'-6y=0`, tex`2,\ -3`, tex`c_1e^{2x}+c_2e^{-3x}`], ['<bdi dir="ltr">7.</bdi> ' + tex`y''-9y'` + ' ' + tex`{}+20y=0`, tex`4,\ 5`, tex`c_1e^{4x}+c_2e^{5x}`], ['<bdi dir="ltr">8.</bdi> ' + tex`6y''+5y'` + ' ' + tex`{}-6y=0`, tex`\frac23,\ -\frac32`, tex`c_1e^{2x/3}` + ' ' + tex`{}+c_2e^{-3x/2}`], ['<bdi dir="ltr">9.</bdi> ' + tex`9y''-6y'` + ' ' + tex`{}-y=0`, tex`\frac{1\pm\sqrt2}3`, tex`c_1e^{(1+\sqrt2)x/3}` + ' ' + tex`{}+c_2e^{(1-\sqrt2)x/3}`], ['<bdi dir="ltr">10.</bdi> ' + tex`y''-10y'` + ' ' + tex`{}+25y=0`, tex`5,\ 5`, tex`c_1e^{5x}+c_2xe^{5x}`], ['<bdi dir="ltr">11.</bdi> ' + tex`4y''+4y'` + ' ' + tex`{}+y=0`, tex`-\frac12,\ -\frac12`, tex`c_1e^{-x/2}` + ' ' + tex`{}+c_2xe^{-x/2}`]], true)}
          ${hand('Cover the last two columns and solve.', 'غطي آخر عمودين وحل.')}`, t('Sheet 2 solved', 'شيت 2 محلول')),

        page(html`
          ${tb('1.1fr .9fr 1.5fr', [[['Equation', 'المعادلة'], ['Roots', 'الجذور'], ['Solution, y =', 'الحل <bdi dir="ltr">y =</bdi>']], ['<bdi dir="ltr">12.</bdi> ' + tex`y''-4y'` + ' ' + tex`{}+13y=0`, tex`2\pm3i`, tex`e^{2x}(c_1\cos3x` + ' ' + tex`{}+c_2\sin3x)`], ['<bdi dir="ltr">13.</bdi> ' + tex`y''-6y'` + ' ' + tex`{}+25y=0`, tex`3\pm4i`, tex`e^{3x}(c_1\cos4x` + ' ' + tex`{}+c_2\sin4x)`], ['<bdi dir="ltr">14.</bdi> ' + tex`9y''+12y'` + ' ' + tex`{}+29y=0`, tex`-\frac23\pm\frac53i`, tex`e^{-2x/3}(c_1\cos\frac{5x}3` + ' ' + tex`{}+c_2\sin\frac{5x}3)`]], true)}
          ${p('A number in front of ' + tex`y''` + '? The formula divides by <b>2a</b>.', 'فيه رقم قدام ' + tex`y''` + '؟ القانون بيقسم على <b>2a</b>.')}
          ${ex(['The three hard ones', 'التلاتة الصعبين'], ['<bdi dir="ltr">8:</bdi> ' + tex`6\lambda^2+5\lambda-6=` + ' ' + tex`(3\lambda-2)(2\lambda+3)`, '<bdi dir="ltr">9:</bdi> ' + tex`\lambda=\frac{6\pm\sqrt{36+36}}{18}` + ' ' + tex`=\frac{6\pm6\sqrt2}{18}` + ' ' + tex`=\frac{1\pm\sqrt2}3`, '<bdi dir="ltr">14:</bdi> ' + tex`\lambda=\frac{-12\pm\sqrt{144-1044}}{18}` + ' ' + tex`=\frac{-12\pm30i}{18}` + ' ' + tex`=-\frac23\pm\frac53i`], true)}`),

        page(html`${exam(html`${mq('q-6y', /^Solve6d2ydx2\+5dydx/)}${mq('q-4y', /^Solve4d2ydx2\+4dydx/)}`)}`),
        page(html`${exam(html`${mq('q-12', /^Solved2ydx2−4dydx\+13y/)}${mq('q-14', /^Solve9d2ydx2\+12dydx/)}`)}`),

        page(html`
          ${h1('Sheet 8, solved', 'شيت 8 محلول')}
          ${ex('<bdi dir="ltr">(i)</bdi> ' + tex`2y''-8y=0`, [texd`2\lambda^2-8=0,\quad\lambda^2=4,\quad\lambda=\pm2`, texd`y=c_1e^{2x}+c_2e^{-2x}`], true)}
          ${ex('<bdi dir="ltr">(ii)</bdi> ' + tex`y''-2y'+y=0`, [texd`(\lambda-1)^2=0`, texd`y=c_1e^x+c_2xe^x`], true)}
          ${ex('<bdi dir="ltr">(iii)</bdi> ' + tex`y''-4y'+3y=0`, [texd`(\lambda-3)(\lambda-1)=0`, texd`y=c_1e^{3x}+c_2e^x`], true)}
          ${hand('(ii) is repeated: where is your x?', 'التانية متكررة: فين الـ x؟')}`, t('Sheet 8 solved', 'شيت 8 محلول')),

        page(html`
          ${ex('<bdi dir="ltr">(iv)</bdi> ' + tex`y''-2y'-2y=0`, [texd`\lambda=\frac{2\pm\sqrt{4+8}}2=1\pm\sqrt3`, texd`y=c_1e^{(1+\sqrt3)x}+c_2e^{(1-\sqrt3)x}`, ['Real roots (no i), so no cos or sin.', 'جذور حقيقية (مفيش i) يبقى مفيش cos ولا sin.']], true)}
          ${ex('<bdi dir="ltr">(v)</bdi> ' + tex`y'''-3y'-2y=0`, [['Try <bdi dir="ltr">−1</bdi>: ' + tex`-1+3-2=0` + ', so ' + tex`\lambda+1` + ' is a factor:', 'جرب <bdi dir="ltr">−1</bdi>: ' + tex`-1+3-2=0` + '، يبقى ' + tex`\lambda+1` + ' عامل:'], texd`(\lambda+1)(\lambda^2-\lambda-2)=0`, texd`(\lambda+1)^2(\lambda-2)=0`, texd`y=c_1e^{-x}+c_2xe^{-x}+c_3e^{2x}`], true)}
          ${ex('<bdi dir="ltr">(vi)</bdi> ' + tex`2y'''-3y''+y'=0`, [texd`\lambda(2\lambda-1)(\lambda-1)=0`, texd`y=c_1+c_2e^x+c_3e^{x/2}`], true)}
          ${p('‡ (vi) is printed with ' + tex`3''y` + '; it means ' + tex`3y''` + '.', '‡ الأخيرة مكتوبة ' + tex`3''y` + ' والمقصود ' + tex`3y''` + '.')}`),

        page(html`${exam(html`${mq('q-81', /^Solve2y″−8y=0/)}${mq('q-82', /^Solvey″−2y′\+y=0/)}`)}`),
        page(html`${exam(html`${mq('q-84', /^Solvey″−2y′−2y=0/)}${mq('q-85', /^Solvey‴−3y′−2y=0/)}`)}`),

        page(html`${exam(mq('q-86', /^Solve2y‴−3y″\+y′=0/))}
          <${Dumb} qa=${[[t('Does it matter which root is ' + tex`\lambda_1` + '?', 'تفرق مين فيهم ' + tex`\lambda_1` + '؟'), t('No. ' + tex`c_1` + ' and ' + tex`c_2` + ' are any constants, so the order is free.', 'لأ. الـ ' + tex`c_1` + ' والـ ' + tex`c_2` + ' أي ثوابت، فالترتيب براحتك.')], [t('How do I check quickly?', 'أتأكد بسرعة إزاي؟'), t('Count the constants, then put each root back in the c/e: it must give 0.', 'عد الثوابت، وبعدين حط كل جذر في الـ c/e: لازم يدي صفر.')]]} />`),

        page(html`
          <${Bullets} items=${A ? ['الـ linear: y ومشتقاتها درجة أولى، والمعاملات في x بس أو ثوابت.', 'الرتبة n محتاجة n حلول مستقلة و n ثوابت.', 'الـ ' + tex`y_c` + ' حل الـ homogeneous، والـ ' + tex`y_p` + ' أي حل للأصلية، و ' + tex`y_G=y_c+y_p` + '.', 'الـ c/e: ' + tex`y''\to\lambda^2` + ' و ' + tex`y'\to\lambda` + ' و ' + tex`y\to1` + '.', 'مختلفين: ' + tex`c_1e^{\lambda_1x}+c_2e^{\lambda_2x}` + '.', 'متكررين: ' + tex`c_1e^{\lambda x}+c_2xe^{\lambda x}` + '.', 'الـ complex: ' + tex`e^{\alpha x}(c_1\cos\beta x+c_2\sin\beta x)` + '.', 'المعادلة ' + tex`y''+9y=0` + ' فيها cos و sin، و ' + tex`y''-9y=0` + ' فيها exponentials.', 'الـ IVP شرطين عند نفس النقطة، والـ BVP عند نقطتين وممكن مايبقاش ليها حل.', 'الجذر صفر بيدي ثابت لوحده.'] : ['Linear: y and its derivatives of the first degree; coefficients in x only, or constants.', 'Order n needs n independent solutions and n constants.', tex`y_c` + ' solves the homogeneous case, ' + tex`y_p` + ' is any solution of the given DE, ' + tex`y_G=y_c+y_p` + '.', 'The c/e: ' + tex`y''\to\lambda^2` + ', ' + tex`y'\to\lambda` + ', ' + tex`y\to1` + '.', 'Distinct: ' + tex`c_1e^{\lambda_1x}+c_2e^{\lambda_2x}` + '.', 'Repeated: ' + tex`c_1e^{\lambda x}+c_2xe^{\lambda x}` + '.', 'Complex: ' + tex`e^{\alpha x}(c_1\cos\beta x+c_2\sin\beta x)` + '.', tex`y''+9y=0` + ' gives cos and sin; ' + tex`y''-9y=0` + ' gives exponentials.', 'IVP: conditions at one point. BVP: at two points, and it may have no solution.', 'Root 0 gives a constant alone.']} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t(END[0][0], END[0][1])}</${H1}>
            <${P}>${t(END[1][0], END[1][1])}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [7], t: Date.now() } }}>${t('Take the Lecture 7 quiz', 'حل كويز المحاضرة 7')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 7, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 7, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((x, i, all) => i === all.length - 1 ? Object.assign(x, { center: true }) : x);
    }
  };
})();
