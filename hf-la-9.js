// Head First chapter for Linear Algebra Lecture 9 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Laplace transform: the definition, the table, linearity, derivatives, multiplying by t, shifting, the inverse (table, completing the square, partial fractions),
// initial value problems, systems and the book's exercises. Every fact, example and number comes from the lecture's notes; analogies and drills marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.la = H.chapters.la || {};
  const { html, T } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-la9')) {
    const s = document.createElement('style'); s.id = 'hf-css-la9';
    s.textContent = `
.hfb .hfp math.tml-display{ margin:.28em 0; overflow:hidden; } .hfb .hfp .mw-d{ margin:.2em 0; line-height:1.9; }
.hfb .hfp math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.32em; } .hfb .hfp .hf-mcq math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.16em; } .hfb .hfp .hf-la9-rp .w math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.1em; } .hfb .hfp .hf-la9-sh math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.16em; }
.hfb .hf-la9-ex{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 10px 6px; background:var(--paper); }
.hfb .hf-la9-ex.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 26%, transparent); }
.hfb .hf-la9-ex > b.t{ display:block; font:800 13.5px/1.25 var(--body); color:var(--hf-k); margin-bottom:2px; }
.hfb .hf-la9-ex > p{ margin:0; font-size:14px; line-height:1.4; color:var(--ink); } .hf-ar .hf-la9-ex > p, .hf-ar .hf-la9-ex > b.t{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-la9-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-la9-tb > span{ padding:4px 8px; font-size:13.8px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; display:flex; align-items:center; }
.hfb .hf-la9-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-la9-tb > span.k{ background:var(--hf-grey); font-weight:600; }
.hf-ar .hf-la9-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-la9-ol{ display:grid; gap:4px; margin:0; padding:0; list-style:none; counter-reset:la; }
.hfb .hf-la9-ol li{ position:relative; padding-left:26px; font-size:14px; line-height:1.38; color:var(--ink); counter-increment:la; }
.hfb .hf-la9-ol li::before{ content:counter(la); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-la9-ol li{ padding-left:0; padding-right:26px; line-height:1.58; font-family:"IBM Plex Sans Arabic", var(--body); } .hf-ar .hf-la9-ol li::before{ left:auto; right:0; top:2px; }
.hfb .hf-la9-rp{ display:grid; gap:4px; direction:ltr; }
.hfb .hf-la9-rp .q{ margin:0; font:600 13.8px/1.35 var(--body); color:var(--ink); } .hfb .hf-la9-rp .q small{ font:600 12.5px/1 var(--body); color:var(--graphite); }
.hfb .hf-la9-rp .os{ display:grid; gap:4px; margin-top:3px; }
.hfb .hf-la9-rp .tf{ display:grid; grid-template-columns:minmax(0,1fr) 112px; gap:8px; align-items:center; } .hfb .hf-la9-rp .tf .os{ margin:0; }
.hfb .hf-la9-rp .os button{ font:600 13.5px/1.2 var(--body); min-height:32px; padding:3px 4px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:center; }
.hfb .hf-la9-rp .os button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); } .hfb .hf-la9-rp .os button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 11%, var(--paper)); }
.hfb .hf-la9-rp .w{ margin:0; min-height:50px; border-left:3px solid var(--hf-k); padding-left:9px; font-size:13.5px; line-height:1.36; color:var(--ink); }
.hf-ar .hf-la9-rp .w[dir=rtl]{ border-left:0; padding-left:0; border-right:3px solid var(--hf-k); padding-right:9px; font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-la9-wq{ margin:0 0 6px; font-size:14px; line-height:1.4; color:var(--ink); } .hf-ar .hf-la9-wq{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; } .hfb .hf-la9-wq small{ color:var(--graphite); font-weight:600; }
.hfb .hf-la9-svg text{ direction:ltr; unicode-bidi:isolate; }
.hfb .hf-la9-svg{ display:block; width:100%; height:auto; } .hfb .hf-la9-svg text{ fill:var(--ink); font:600 14.5px var(--body); }
.hfb .hf-la9-svg .c{ fill:none; stroke:var(--hf-k); stroke-width:3; } .hfb .hf-la9-svg .l{ fill:none; stroke:var(--hf-red); stroke-width:2.4; } .hfb .hf-la9-svg .g{ fill:none; stroke:var(--graphite); stroke-width:1.3; } .hfb .hf-la9-svg .k{ fill:none; stroke:var(--ok); stroke-width:2.4; } .hfb .hf-la9-svg .d{ stroke-dasharray:5 4; } .hfb .hf-la9-svg text.r{ fill:var(--hf-red); } .hfb .hf-la9-svg text.b{ fill:var(--hf-k); }
`;
    document.head.appendChild(s);
  }

  const strip = s => String(s).replace(/<[^>]+>/g, '');
  const noref = s => String(s).replace(/\s*\(L\d[^()]*\)\s*$/, '');
  const Ex = ({ t, k, children }) => html`<div className=${'hf-la9-ex hf-in' + (k ? ' k' : '')}>${t && html`<b className="t">${T(t)}</b>`}${[].concat(children).filter(Boolean).map((x, i) => html`<p key=${i}>${typeof x === 'string' ? T(x) : x}</p>`)}</div>`;
  const TB = ({ cols, rows, head }) => html`<div className="hf-la9-tb hf-in" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
  const OL = ({ items }) => html`<ol className="hf-la9-ol hf-in">${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;

  const shortSrc = s => strip(s).replace(/^Exam /, '').replace(/, Exam /g, ', ').replace(/ Model B/g, ' B');
  // several short questions of the doctors on one page: every one is answered on its own, and the reason of the last tap is shown below
  function Rapid({ id, qs, cols = 4 }) {
    const ar = useAr(), [p, setP] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null);
    const why = last == null ? null : ar && qs[last][1] ? qs[last][1][p[last]] : qs[last][0].o[p[last]][1];
    return html`<div className="hf-la9-rp hf-in">${qs.map(([q], i) => html`<div key=${i} className=${q.o.length === 2 ? 'tf' : ''}><p className="q">${T((i + 1) + '. ' + q.q)} <small>${!q.src ? '' : qs.length === 1 ? strip(q.src) : shortSrc(q.src)}</small></p>
        <div className="os" style=${{ gridTemplateColumns: `repeat(${q.o.length === 2 ? 2 : [].concat(cols)[i] || [].concat(cols)[0]}, minmax(0,1fr))` }}>${q.o.map((o, j) => html`<button key=${j} className=${p[i] == null ? '' : j === q.a ? 'ok' : j === p[i] ? 'no' : ''} aria-pressed=${String(p[i] === j)} onClick=${() => { if (p[i] == null) setP(Object.assign({}, p, { [i]: j })); setLast(i); }}>${T(o[0])}</button>`)}</div></div>`)}
      <p className="w" dir=${ar ? 'rtl' : 'ltr'}>${why ? T((ar ? 'سؤال ' : 'Question ') + (last + 1) + ': ' + noref(why)) : ar ? 'اختار إجابة، والسبب هيظهر هنا.' : 'Pick an answer and the reason appears here.'}</p></div>`;
  }

  // the graph of a function: sampled from the function itself, X and Y turn maths into pixels
  const pth = (f, a, b, X, Y) => Array.from({ length: 81 }, (_, i) => { const x = a + (b - a) * i / 80; return (i ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(f(x)).toFixed(1); }).join('');
  const Pt = ({ x, y, red }) => html`<circle cx=${x} cy=${y} r="5" fill=${red ? 'var(--hf-red)' : 'var(--hf-k)'} />`;
  const Svg = ({ h, label, children }) => html`<svg className="hf-la9-svg hf-in" viewBox=${'0 0 320 ' + h} role="img" aria-label=${label} dir="ltr">${children}</svg>`;

  H.chapters.la[9] = {
    title: 'Laplace Transform', kicker: 'Chapter 9', run: 'to the s world and back',
    ar: { title: 'تحويل Laplace', kicker: 'الفصل 9', run: 'رايح لعالم s وراجع' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, Go } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 9), arQ = ((window.AR && window.AR.la && window.AR.la.lectures && window.AR.la.lectures[9]) || {}).quiz || [];
      const norm = s => strip(s).replace(/[\s\u2061]+/g, '');
      const get = (re, own) => { const i = lec.quiz.findIndex(x => !!x.src === !own && re.test(norm(x.q))), q = lec.quiz[i]; return q ? [Object.assign({}, q, { o: q.o.map(o => [o[0], noref(o[1])]) }), arQ[i] && arQ[i].map(noref)] : null; };   // the doctors' questions have a source; the pattern sees the text without spaces and tags
      const mq = (id, re) => { const g = get(re); return g && html`<${MCQ} id=${id} q=${g[0]} why=${g[1]} />`; };
      const rq = (id, cols, ...res) => html`<${Rapid} id=${id} cols=${cols} qs=${res.map(r => get(r)).filter(Boolean)} />`;
      const own = (id, cols, ...res) => html`<${Rapid} id=${id} cols=${cols} qs=${res.map(r => get(r, true)).filter(Boolean)} />`;
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<p className="hf-p small">${X(en, ar)}</p>`;
      const ex = (tt, lines, k) => html`<${Ex} t=${tt} k=${k}>${lines}</${Ex}>`;
      const box = (kind, el, title) => html`<${Box} kind=${kind} title=${title}>${el}</${Box}>`;
      const exam = (el, title) => box('exam', el, title), watch = (en, ar) => box('watch', S(en, ar)), brain = (en, ar) => box('brain', S(en, ar));
      const talk = (who, en, ar, flip) => html`<${Talk} who=${who} flip=${!!flip}>${X(en, ar)}</${Talk}>`;
      const p = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const h1 = (en, ar) => html`<${H1}>${X(en, ar)}</${H1}>`, h2 = (en, ar) => html`<${H2}>${X(en, ar)}</${H2}>`, hand = (en, ar, red) => html`<${Hand} red=${!!red}>${t(en, ar)}</${Hand}>`, def = (en, ar) => html`<${Def}>${X(en, ar)}</${Def}>`;
      // a written question of a past paper: try it first, then open the solution
      const wq = (id, src, q, lines) => html`<div><p className="hf-la9-wq">${T(q)} <small>${T(src)}</small></p><${Reveal} id=${id} label=${t('Solve it on paper, then tap here', 'حلها على ورقة وبعدين دوس هنا')}>${ex(t('Solution', 'الحل'), lines, true)}</${Reveal}></div>`;
      const fromLec = t('From the lecture', 'من أمثلة المحاضرة'), fromBook = t('From the book', 'من الكتاب'), ours = t('Practice questions (ours)', 'أسئلة تدريب من عندنا');
      const b = s => '<bdi dir="ltr">' + s + '</bdi>';
      return [
        page(html`
          ${h2('Before we start', 'قبل ما نبدأ')}
          ${box('watch', S('This chapter comes from the <b>older slides</b> of the class Drive. The finals of 2023/24 and 2025/26 do not ask it. Check with your doctors if it is included this year.', 'الفصل ده من <b>السلايدات الأقدم</b> اللي على درايف الدفعة. وفاينل ' + b('2023/24') + ' و ' + b('2025/26') + ' مسألوش فيه. اتأكد من الدكاترة هو داخل السنة دي ولا لأ.'))}
          ${brain('You have to divide 1378 by 26 in Roman numerals: MCCCLXXVIII. What do you do first?', 'مطلوب منك تقسم 1378 على 26 بالأرقام الرومانية ' + b('MCCCLXXVIII') + '. أول حاجة هتعملها إيه؟')}
          ${p('You <b>translate</b> to normal numbers, divide there, and translate the answer back. Laplace does the same with a differential equation. (Our analogy.)', '<b>هتترجم</b> لأرقام عادية، وتقسم هناك، وترجّع الإجابة. و Laplace بيعمل كده بالظبط مع المعادلة التفاضلية. (تشبيه من عندنا.)')}
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises.</b> Your answers are saved.', '<b>حل التمارين.</b> إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('A misprint corrected, or a small addition of ours.', 'غلطة مطبوعة واتصلّحت، أو إضافة صغيرة من عندنا.')}</span></div>
          </div>
          <${Grow} />
          ${hand('You need: integration by parts and partial fractions.', 'محتاج معاك: التكامل بالتجزئة والكسور الجزئية.')}`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">9</span><span className="t">${A ? html`الفصل التاسع<br/>تحويل Laplace` : html`Chapter nine<br/>Laplace transform`}</span></div>
            <${Gap} h=${8} />${h1('To the s World and Back', 'رايح جاي: من عالم t لعالم s')}</div>
          ${talk('dev', 'A differential equation has y, y′, y″... I never know which method to use.', 'المعادلة التفاضلية فيها y ومشتقاتها، وأنا مابعرفش أستخدم أنهي طريقة.')}
          ${talk('curve', 'Send me to the s world. There a derivative is only a <b>multiplication by s</b>, and the equation is plain algebra.', 'ابعتني لعالم s. هناك المشتقة مجرد <b>ضرب في s</b>، والمعادلة تبقى جبر عادي.', true)}
          <${P}>${X('The plan: <b>(1)</b> learn to translate, <b>(2)</b> learn to translate back, <b>(3)</b> solve real problems with the round trip.', 'الخطة: <b>أول حاجة</b> نتعلم نترجم، <b>وبعدين</b> نتعلم نرجع، <b>وفي الآخر</b> نحل مسايل حقيقية رايح جاي.')}</${P}>
          ${hand('The exams we have ask mostly parts 1 and 2.', 'الامتحانات اللي معانا بتسأل أكتر في أول جزئين.')}`, t('What it is', 'يعني إيه')),

        page(html`
          ${h2('What is it?', 'هو إيه أصلًا؟')}
          ${def('The <b>Laplace transform (LT)</b> is a special type of a wider class of <b>integral transforms</b>, used to simplify the methods of solution of many engineering problems.', 'الـ <b>Laplace transform (LT)</b> نوع خاص من عيلة أكبر اسمها <b>integral transforms</b>، بنستخدمه عشان نسهّل حل مسايل هندسية كتير.')}
          ${ex(t('Its applications', 'بيتستخدم في إيه'), [t('Ordinary differential equations (ODE), partial ones (PDE), integral equations, evaluation of integrals, and others.', 'المعادلات التفاضلية العادية (ODE) والجزئية (PDE)، والمعادلات التكاملية، وحساب التكاملات، وغيرها.'), t('In this chapter: <b>initial value problems</b> of linear ODEs.', 'في الفصل ده: <b>initial value problems</b>، يعني معادلة خطية ومعاها قيم عند الصفر.')], true)}
          <${TB} head=${true} cols="1fr 1fr" rows=${[[t('t world', 'عالم t'), t('s world', 'عالم s')], [t('function <b>f(t)</b>, small letter', 'الدالة ' + b('f(t)') + ' بحرف صغير'), t('transform <b>F(s)</b>, capital', 'التحويل ' + b('F(s)') + ' بحرف كبير')], [t('unknown y(t)', 'المجهول ' + b('y(t)')), t('unknown Y(s)', 'المجهول ' + b('Y(s)'))], [t('derivatives', 'مشتقات'), t('multiplying by s', 'ضرب في s')]]} />`),

        page(html`
          ${h1('The definition', 'التعريف')}
          ${def('Let f(t) be defined on ' + tex`0<t<\infty` + '. Its Laplace transform is' + texd`F(s)=L[f(t)]=\int_0^\infty e^{-st}f(t)\,dt` + 'provided that this improper integral <b>converges</b>.', 'لو ' + tex`f(t)` + ' معرّفة لما ' + tex`0<t<\infty` + '، التحويل بتاعها هو' + texd`F(s)=L[f(t)]=\int_0^\infty e^{-st}f(t)\,dt` + 'بشرط إن التكامل <b>يطلع رقم محدد</b> (converges).')}
          ${ex(t('Improper means: a limit', 'التكامل لحد مالانهاية يعني limit'), [texd`\int_0^\infty e^{-st}f\,dt=\lim_{b\to\infty}\int_0^b e^{-st}f\,dt`], true)}
          ${p('We integrate over <b>t</b>, so t disappears. Only <b>s</b> stays in the answer.', 'إحنا بنكامل بالنسبة لـ <b>t</b>، فالـ t بتختفي. اللي بيفضل في الناتج <b>s</b> بس.')}
          ${watch('If your F(s) still contains a t, something went wrong.', 'لو طلعلك ' + tex`F(s)` + ' ولسه جواها t، يبقى فيه غلطة.')}`),

        page(html`<${Fig} name="la-lap-area" head=${t('F(s) is an area', 'الـ F(s) مساحة')} />`),

        page(html`${exam(mq('q-def', /^TheLaplacetransformF\(s\)is$/))}`),

        page(html`
          ${h2('Three from the definition', 'تلاتة من التعريف')}
          ${ex('(i) ' + tex`f(t)=1`, [texd`L[1]=\int_0^\infty e^{-st}dt=\left[\frac{e^{-st}}{-s}\right]_0^\infty`, texd`=0-\frac1{-s}=\frac1s,\quad s>0`], true)}
          ${ex(t('(ii) ' + tex`f(t)=t` + ', by parts', 'بالتجزئة: ' + b('(ii) ' + tex`f(t)=t`)), [texd`L[t]=\left[\frac{te^{-st}}{-s}\right]_0^\infty+\frac1s\int_0^\infty e^{-st}dt`, texd`=0+\frac1s\cdot\frac1s=\frac1{s^2},\quad s>0`], true)}
          ${p('At infinity ' + tex`e^{-st}` + ' is 0; at t = 0 it is 1. In (ii) the integral that remains is exactly L[1].', 'عند مالانهاية ' + tex`e^{-st}` + ' بصفر، وعند الصفر بواحد. وفي التانية التكامل اللي فاضل هو نفسه ' + tex`L[1]` + '.')}`, t('From the definition', 'من التعريف')),

        page(html`
          ${ex('(iii) ' + tex`f(t)=e^{at}`, [texd`L[e^{at}]=\int_0^\infty e^{-st}e^{at}dt`, texd`=\int_0^\infty e^{-(s-a)t}dt`, texd`=\left[-\frac{e^{-(s-a)t}}{s-a}\right]_0^\infty=\frac1{s-a},\quad s>a`], true)}
          ${p('<b>Why s &gt; a?</b> The power is ' + tex`-(s-a)t` + '. It goes to minus infinity, and the exponential to 0, only when ' + tex`s-a>0` + '.', '<b>ليه ' + b('s &gt; a') + '؟</b> الأس هو ' + tex`-(s-a)t` + '، ومش هيودّي الـ exponential لصفر إلا لو ' + tex`s-a>0` + '.')}
          ${box('exam', own('o-cond', 4, /holdsonlyfor$/), ours)}`),

        page(html`${exam(rq('r-first', 4, /Laplacetransformof1is$/, /Laplacetransformoftis$/, /Laplacetransformofeatis$/))}
          ${hand('Easy marks: three lines of a table.', 'درجات سهلة من تلات سطور في جدول.')}`),

        page(html`
          ${h1('The table', 'الجدول')}
          <${TB} head=${true} cols="1fr 1.2fr" rows=${[['f(t)', 'F(s)'], [tex`1`, tex`\frac1s`], [tex`t`, tex`\frac1{s^2}`], [tex`t^n`, tex`\frac{n!}{s^{n+1}}`], [tex`e^{at}`, tex`\frac1{s-a}`], [tex`\cos\omega t`, tex`\frac s{s^2+\omega^2}`], [tex`\sin\omega t`, tex`\frac\omega{s^2+\omega^2}`], [tex`\cosh\omega t`, tex`\frac s{s^2-\omega^2}`], [tex`\sinh\omega t`, tex`\frac\omega{s^2-\omega^2}`]]} />
          ${hand('Learn it by heart: every method ends here.', 'احفظه: كل الطرق بترجعلك هنا.')}`, t('The table', 'الجدول')),

        page(html`<${Fig} name="la-lap-table" head=${t('Match them', 'وصّلهم')} />`),

        page(html`
          ${h2('How to remember it', 'تحفظه إزاي')}
          ${ex(t('Powers of t: n! on top, one power more below', 'أسس t: فوق n! وتحت الأس بيزيد واحد'), [texd`L[t^2]=\frac{2!}{s^3}=\frac2{s^3}`, texd`L[t^3]=\frac{3!}{s^4}=\frac6{s^4}`, texd`L[t^4]=\frac{4!}{s^5}=\frac{24}{s^5}`], true)}
          <${TB} head=${true} cols="1fr 1fr 1fr" rows=${[['', t('below: +ω²', 'تحت: ' + b('+ω²')), t('below: −ω²', 'تحت: ' + b('−ω²'))], [t('s on top', 'فوق s'), 'cos', 'cosh'], [t('ω on top', 'فوق ω'), 'sin', 'sinh']]} />
          ${p('The circular functions (cos, sin) have <b>plus</b>, the hyperbolic ones (cosh, sinh) have <b>minus</b>.', 'الدوال الدائرية (cos و sin) تحتها <b>زائد</b>، والـ hyperbolic (cosh و sinh) تحتها <b>ناقص</b>.')}
          ${watch('ω is squared below: for cos 5t write <b>25</b>, not 5.', 'الـ ω متربعة في المقام: في ' + tex`\cos5t` + ' تكتب <b>25</b> مش 5.')}`),

        page(html`${exam(rq('r-cos', 4, /Laplacetransformofcoswtis$/))}
          ${box('exam', own('o-tab', 4, /^L\[cosh3t\]is$/, /^WhatisL\[t4\]/), ours)}`),

        page(html`
          ${h1('Linearity', 'التوزيع على الجمع')}
          ${def('If ' + tex`F=L[f]` + ', ' + tex`G=L[g]` + ' and a, b are constants:' + texd`L[af(t)+bg(t)]=aF(s)+bG(s)`, 'لو ' + tex`F=L[f]` + ' و ' + tex`G=L[g]` + ' والـ a و b ثوابت:' + texd`L[af(t)+bg(t)]=aF(s)+bG(s)`)}
          ${p('Work <b>term by term</b> and keep the constants in front.', 'اشتغل <b>حد حد</b> وسيب الثوابت بره زي ما هي.')}
          ${ex(t('Lecture example', 'مثال المحاضرة'), [texd`L[3t+2\cos5t]=3L[t]+2L[\cos5t]`, texd`=\frac3{s^2}+\frac{2s}{s^2+25}`], true)}
          ${ex(t('Section example', 'مثال السكشن'), [texd`L[3e^{2t}+t+4]=\frac3{s-2}+\frac1{s^2}+\frac4s`])}
          ${watch('L[4] is 4/s, <b>not</b> 4. A constant is 4 · 1.', 'تحويل 4 هو ' + tex`\frac4s` + ' <b>مش</b> 4. الثابت معناه 4 مضروبة في 1.')}`, t('Linearity', 'الـ linearity')),

        page(html`${exam(rq('r-lin', 2, /L\[3t\+2cos5t\]is$/))}
          ${exam(wq('w-1', 'Final 2022/23', t('Find ' + tex`L[t+\sin5t]` + '. (3 marks)', 'هات ' + tex`L[t+\sin5t]` + '. (3 درجات)'), [texd`L[t]=\frac1{s^2},\quad L[\sin5t]=\frac5{s^2+25}`, texd`L[t+\sin5t]=\frac1{s^2}+\frac5{s^2+25}`]), t('A written one', 'سؤال مقالي'))}`),

        page(html`
          ${h2('A long one, and a trap', 'واحد طويل، وفخ')}
          ${ex(t('Section: ' + tex`6e^{-2t}+3t^4+2\sin3t+4\cos2t`, 'السكشن: ' + tex`6e^{-2t}+3t^4+2\sin3t+4\cos2t`), [texd`\frac6{s+2}+\frac{72}{s^5}`, texd`+\frac6{s^2+9}+\frac{4s}{s^2+4}`, t('Because ' + tex`3\cdot4!=72` + ' and ' + tex`2\cdot3=6` + '.', 'لأن ' + tex`3\cdot4!=72` + ' و ' + tex`2\cdot3=6` + '.')], true)}
          ${watch('Linearity is for <b>sums</b>. It does not work for a <b>product</b>.', 'التوزيع ده للـ <b>جمع</b> بس. مع <b>الضرب</b> مابينفعش.')}
          ${box('exam', own('o-prod', 2, /^TrueorFalse:L\[f\(t\)g\(t\)\]/), ours)}`),

        page(html`
          ${h1('sin² is not in the table', 'الـ sin² مش في الجدول')}
          ${p('A square, or a product of sin and cos: first turn it into a <b>sum</b>. Three identities are enough:', 'لو عندك تربيع، أو sin في cos، حوّلهم لـ <b>جمع</b> الأول. تلات متطابقات تكفي:')}
          ${def(texd`\sin^2A=\tfrac12(1-\cos2A)` + texd`\cos^2A=\tfrac12(1+\cos2A)` + texd`\sin A\cos B=\tfrac12[\sin(A-B)+\sin(A+B)]`, texd`\sin^2A=\tfrac12(1-\cos2A)` + texd`\cos^2A=\tfrac12(1+\cos2A)` + texd`\sin A\cos B=\tfrac12[\sin(A-B)+\sin(A+B)]`)}
          ${ex(t('Section: ' + tex`\sin^23t`, 'السكشن: ' + tex`\sin^23t`), [texd`\sin^23t=\tfrac12-\tfrac12\cos6t`, texd`F(s)=\frac1{2s}-\frac s{2(s^2+36)}`], true)}
          ${hand('The angle doubles: 3t becomes 6t, so 36.', 'الزاوية بتتضاعف: ' + '3t بقت 6t، يعني 36.')}`, t('Squares and products', 'التربيع والضرب')),

        page(html`
          ${ex(t('Section: ' + tex`\sin3t\cos4t`, 'السكشن: ' + tex`\sin3t\cos4t`), [t('A = 3t, B = 4t, and ' + tex`\sin(-t)=-\sin t` + ':', 'هنا A هي 3t و B هي 4t، و ' + tex`\sin(-t)=-\sin t` + ':'), texd`\tfrac12[\sin(-t)+\sin7t]`, texd`F(s)=\frac12\left[\frac{-1}{s^2+1}+\frac7{s^2+49}\right]`], true)}
          ${ex(t('Section: ' + tex`\sin^3t`, 'السكشن: ' + tex`\sin^3t`), [texd`\sin t\cdot\tfrac12(1-\cos2t)`, texd`=\tfrac34\sin t-\tfrac14\sin3t`, texd`F(s)=\frac34\cdot\frac1{s^2+1}-\frac14\cdot\frac3{s^2+9}`], true)}
          ${p('In the second, ' + tex`\sin t\cos2t=\tfrac12[-\sin t+\sin3t]` + ': the same identity again.', 'في التانية ' + tex`\sin t\cos2t=\tfrac12[-\sin t+\sin3t]` + '، يعني نفس المتطابقة تاني.')}`),

        page(html`${box('exam', own('o-sin2', 2, /^L\[sin22t\]equals$/), ours)}
          ${talk('lens', 'The transform of sin² 2t is not the square of the transform of sin 2t.', 'تحويل ' + tex`\sin^22t` + ' مش هو مربع تحويل ' + tex`\sin2t` + '.')}`),

        page(html`
          ${h1('A derivative becomes a multiplication', 'المشتقة بتبقى ضرب')}
          ${def(texd`L[f'(t)]=sF(s)-f(0)` + texd`L[f''(t)]=s^2F(s)-sf(0)-f'(0)`, texd`L[f'(t)]=sF(s)-f(0)` + texd`L[f''(t)]=s^2F(s)-sf(0)-f'(0)`)}
          ${ex(t('Proof of the first, by parts', 'إثبات الأولى بالتجزئة'), [texd`L[f']=\int_0^\infty e^{-st}f'(t)\,dt`, texd`=\left[e^{-st}f(t)\right]_0^\infty+s\int_0^\infty e^{-st}f(t)\,dt`, texd`=0-f(0)+sF(s)`], true)}
          ${p('We need ' + tex`e^{-st}f(t)\to0` + ' at infinity. The second rule is from the book.', 'محتاجين إن ' + tex`e^{-st}f(t)` + ' تروح لصفر عند مالانهاية. والقاعدة التانية من الكتاب.')}
          ${watch('In the second, <b>f(0)</b> is multiplied by s and <b>f ′(0)</b> is not.', 'في التانية ' + b('f(0)') + ' مضروبة في s، لكن ' + b('f ′(0)') + ' لأ.')}`, t('Derivatives', 'المشتقات')),

        page(html`
          ${ex(t('Book: ' + tex`\sin^2t` + ' with the derivative rule', 'الكتاب: ' + tex`\sin^2t` + ' بقاعدة المشتقة'), [texd`f'(t)=2\sin t\cos t=\sin2t,\quad f(0)=0`, texd`sF(s)-0=\frac2{s^2+4}`, texd`F(s)=\frac2{s(s^2+4)}`], true)}
          ${p('The identity gives ' + tex`\frac1{2s}-\frac s{2(s^2+4)}` + ', which is the same fraction ‡.', 'والمتطابقة بتدّي ' + tex`\frac1{2s}-\frac s{2(s^2+4)}` + '، وهي نفس الكسر ‡.')}
          ${box('exam', own('o-d2', 2, /f\(0\)=2andf'\(0\)=5/), ours)}`),

        page(html`
          ${h1('Multiplying by t', 'الضرب في t')}
          ${def('Let ' + tex`F(s)=L[f(t)]` + '. Then' + texd`L[tf(t)]=-\frac d{ds}F(s)` + texd`L[t^nf(t)]=(-1)^n\frac{d^n}{ds^n}F(s)`, 'لو ' + tex`F(s)=L[f(t)]` + ' يبقى' + texd`L[tf(t)]=-\frac d{ds}F(s)` + texd`L[t^nf(t)]=(-1)^n\frac{d^n}{ds^n}F(s)`)}
          ${ex(t('Proof', 'الإثبات'), [texd`\frac d{ds}F(s)=\int_0^\infty\frac d{ds}e^{-st}f(t)\,dt`, texd`=-\int_0^\infty e^{-st}\,tf(t)\,dt=-L[tf(t)]`], true)}
          ${p('n = 1, 2, 3, ... One t: minus. Two: plus. Three: minus.', 'الـ n بتاخد 1 و 2 و 3 وهكذا. لو t واحدة سالب، ولو اتنين موجب، ولو تلاتة سالب.')}`, t('Multiplying by t', 'الضرب في t')),

        page(html`${exam(rq('r-dt', [1, 2], /^ThederivativeoftheLaplacetransformis$/, /of4tsin2t\.$/))}
          ${hand('Minus the derivative in s: that sign is the whole question.', 'سالب المشتقة بالنسبة لـ s: السؤال كله في الإشارة دي.')}`),

        page(html`${exam(wq('w-2', 'Final 2021/22', t('Find the Laplace transform of ' + tex`t\cos2t` + '. (5 marks, also a lecture example)', 'هات تحويل ' + tex`t\cos2t` + '. (5 درجات، وهو كمان مثال المحاضرة)'), [texd`F(s)=L[\cos2t]=\frac s{s^2+4}`, texd`F'(s)=\frac{(s^2+4)-s(2s)}{(s^2+4)^2}=\frac{4-s^2}{(s^2+4)^2}`, texd`L[t\cos2t]=-F'(s)=\frac{s^2-4}{(s^2+4)^2}`]))}
          ${p('Quotient rule: (bottom × derivative of the top − top × derivative of the bottom) over the bottom squared. The minus turns the top around.', 'قاعدة القسمة: (المقام في مشتقة البسط ناقص البسط في مشتقة المقام) على مربع المقام. والسالب هو اللي بيقلب البسط.')}`),

        page(html`${exam(wq('w-3', 'Final 2021/22', t('Find the Laplace transform of ' + tex`t^2e^{-3t}` + '. (5 marks, also a lecture example)', 'هات تحويل ' + tex`t^2e^{-3t}` + '. (5 درجات، وهو كمان مثال المحاضرة)'), [texd`F(s)=L[e^{-3t}]=\frac1{s+3}`, texd`F'=\frac{-1}{(s+3)^2},\qquad F''=\frac2{(s+3)^3}`, t(tex`(-1)^2=1` + ', so the sign stays plus:', 'الإشارة موجبة لأن ' + tex`(-1)^2=1` + ':'), texd`L[t^2e^{-3t}]=\frac2{(s+3)^3}`]))}
          ${ex(t('Section: ' + tex`t^3e^{-2t}` + ', three derivatives', 'السكشن: ' + tex`t^3e^{-2t}` + '، تلات مشتقات'), [texd`-\frac{d^3}{ds^3}\left[\frac1{s+2}\right]=\frac6{(s+2)^4}`])}`),

        page(html`${exam(wq('w-4', 'Final 2022/23', t('Find ' + tex`L[t^2\cos3t]` + '. (3 marks)', 'هات ' + tex`L[t^2\cos3t]` + '. (3 درجات)'), [texd`F=\frac s{s^2+9},\qquad F'=\frac{9-s^2}{(s^2+9)^2}`, texd`F''=\frac{-2s(s^2+9)-4s(9-s^2)}{(s^2+9)^3}`, texd`=\frac{2s^3-54s}{(s^2+9)^3}`, texd`L[t^2\cos3t]=\frac{2s(s^2-27)}{(s^2+9)^3}`]))}
          ${p('After the second derivative, divide top and bottom once by ' + tex`s^2+9` + '. That is why the power is 3 and not 4.', 'بعد المشتقة التانية اقسم البسط والمقام مرة على ' + tex`s^2+9` + '. عشان كده الأس 3 مش 4.')}`),

        page(html`
          ${h1('The first shifting theorem', 'نظرية الـ shifting الأولى')}
          ${def('Let ' + tex`F(s)=L[f(t)]` + '. Then' + texd`L[e^{at}f(t)]=F(s-a)`, 'لو ' + tex`F(s)=L[f(t)]` + ' يبقى' + texd`L[e^{at}f(t)]=F(s-a)`)}
          ${p('<b>(1)</b> Forget the exponential and find F(s). <b>(2)</b> Replace <b>every</b> s with s − a.', '<b>الأول</b> انسى الـ exponential وهات ' + tex`F(s)` + '. <b>وبعدين</b> شيل <b>كل</b> s وحط ' + tex`s-a` + '.')}
          ${ex(t('Lecture examples', 'أمثلة المحاضرة'), [texd`L[t^2]=\frac2{s^3}\Rightarrow L[t^2e^{-3t}]=\frac2{(s+3)^3}`, texd`L[\cos3t]=\frac s{s^2+9}`, texd`L[e^{2t}\cos3t]=\frac{s-2}{(s-2)^2+9}`], true)}
          ${watch('The sign turns around: ' + tex`e^{2t}` + ' gives s − 2 and ' + tex`e^{-3t}` + ' gives s + 3.', 'الإشارة بتتعكس: ' + tex`e^{2t}` + ' بتدّي ' + tex`s-2` + '، و ' + tex`e^{-3t}` + ' بتدّي ' + tex`s+3` + '.')}`, t('Shifting', 'الـ shifting')),

        page(html`<${Fig} name="la-lap-shift" head=${t('Slide the graph', 'زق الرسمة')} />`),

        page(html`
          ${h2('Both rules together', 'القاعدتين مع بعض')}
          ${ex(t('Lecture: ' + tex`te^{-t}\cos3t` + ', first t, then the shift', 'المحاضرة: ' + tex`te^{-t}\cos3t` + '، الأول t وبعدين الـ shift'), [texd`L[t\cos3t]=\frac{s^2-9}{(s^2+9)^2}`, texd`L[te^{-t}\cos3t]=\frac{(s+1)^2-9}{[(s+1)^2+9]^2}`], true)}
          ${ex(t('Section', 'السكشن'), [texd`L[e^{2t}\cos4t]=\frac{s-2}{(s-2)^2+16}`, texd`L[t^3e^{-2t}]=\frac6{(s+2)^4}`])}
          ${talk('dev', tex`t^3e^{-2t}` + ' again! Shifting did it in one line.', 'دي ' + tex`t^3e^{-2t}` + ' تاني! الـ shifting خلّصها في سطر.')}`),

        page(html`
          ${ex(t('Section: ' + tex`e^{-t}(t+1)^2` + ', expand first', 'السكشن: ' + tex`e^{-t}(t+1)^2` + '، فك القوس الأول'), [texd`(t+1)^2=t^2+2t+1`, texd`\frac2{(s+1)^3}+\frac2{(s+1)^2}+\frac1{s+1}`], true)}
          ${ex(t('Section exercise: ' + tex`e^t\cos^24t` + ', identity then shift', 'تمرين السكشن: ' + tex`e^t\cos^24t` + '، متطابقة وبعدين shift'), [texd`\cos^24t=\tfrac12+\tfrac12\cos8t`, texd`\frac1{2(s-1)}+\frac{s-1}{2[(s-1)^2+64]}`], true)}
          ${p('The section left the second one unsolved: this is our answer.', 'السكشن ساب التانية من غير حل: دي إجابتنا إحنا.')}`),

        page(html`${exam(rq('r-shift', 2, /ofe2tcos3t\.$/, /ofte−tcos3t\.$/), fromLec)}
          ${hand('The s on top changes too!', 'الـ s اللي في البسط بتتغير كمان!', true)}`),

        page(html`
          <${Fireside} sub=${t('Tonight: "times t" and "times e". (Our own dialogue.)', 'الليلة: "الضرب في t" و "الضرب في e". (حوار من عندنا.)')} />
          <${Chat} names=${[t('Times t', 'الضرب في t'), t('Times e', 'الضرب في e')]} lines=${A ? [
            [0, 'لما أضرب الدالة، التحويل <b>بيتشتق</b>. شغل بجد.'], [1, 'وأنا <b>بزق</b> بس. كل s بتبقى ' + tex`s-a` + ' وخلاص.'],
            [0, 'بس أنا عندي إشارة لازم الناس تاخد بالها منها.'], [1, 'وأنا كمان. الناس بتكتب ' + tex`s+2` + ' مع ' + tex`e^{2t}` + '.'],
            [0, 'ولو إحنا الاتنين في نفس السؤال؟'], [1, 'إنت الأول وأنا بعدك. أو العكس، نفس الناتج.'],
            [0, 'و ' + tex`t^2e^{-3t}` + '؟'], [1, 'ابدأ من ' + tex`t^2` + ' وأنا أزقها. أسرع من مشتقتين.']
          ] : [
            [0, 'When I multiply, the transform gets <b>differentiated</b>. Real work.'], [1, 'I only <b>slide</b>. Every s becomes ' + tex`s-a` + ', done.'],
            [0, 'But I have a sign that people must watch.'], [1, 'Me too. They write ' + tex`s+2` + ' for ' + tex`e^{2t}` + '.'],
            [0, 'And if we are both in one question?'], [1, 'You first, then me. Or the other way: same answer.'],
            [0, 'And ' + tex`t^2e^{-3t}` + '?'], [1, 'Start from ' + tex`t^2` + ' and let me slide it. Quicker than two derivatives.']
          ]} />`),

        page(html`
          ${box('pencil', html`${S('Which tool first? <b>L</b> linearity and table, <b>I</b> identity, <b>T</b> derivative in s, <b>S</b> shifting. (Ours.)', 'أنهي أداة الأول؟ <b>L</b> جدول وتوزيع، و <b>I</b> متطابقة، و <b>T</b> مشتقة في s، و <b>S</b> shifting. (من عندنا.)')}
          <${Sort} id="s-tool" bins=${[['L', t('table, term by term', 'جدول حد حد')], ['I', t('identity first', 'متطابقة الأول')], ['T', t('minus d/ds', 'سالب المشتقة')], ['S', t('shift s', 'زق s')]]} items=${[[tex`3t+2\cos5t`, 0], [tex`\sin^23t`, 1], [tex`t\cos2t`, 2], [tex`e^{2t}\cos3t`, 3], [tex`\sin3t\cos4t`, 1], [tex`t\sin2t`, 2], [tex`t^3e^{-2t}`, 3]]} />`)}
          ${p(tex`t^3e^{-2t}` + ': three derivatives also work.', 'الأخيرة ' + tex`t^3e^{-2t}` + ' تنفع بتلات مشتقات كمان، بس الـ shifting أقصر.')}`),

        page(html`
          ${h1('Coming back: the inverse', 'الرجوع: التحويل العكسي')}
          ${def('f(t) is the <b>inverse LT</b> of F(s) if L[f(t)] = F(s). We write' + texd`L^{-1}[F(s)]=f(t)` + 'It is a <b>linear operator</b>:' + texd`L^{-1}[aF+bG]=aL^{-1}[F]+bL^{-1}[G]`, 'الدالة ' + tex`f(t)` + ' هي الـ <b>inverse LT</b> لـ ' + tex`F(s)` + ' لو ' + tex`L[f(t)]=F(s)` + '، وبنكتب' + texd`L^{-1}[F(s)]=f(t)` + 'وهو كمان <b>خطي (linear)</b>:' + texd`L^{-1}[aF+bG]=aL^{-1}[F]+bL^{-1}[G]`)}
          <${TB} head=${true} cols="1fr 1fr" rows=${[['F(s)', 'f(t)'], [tex`\frac cs`, tex`c`], [tex`\frac c{s-a}`, tex`ce^{at}`], [tex`\frac\omega{s^2+\omega^2}`, tex`\sin\omega t`], [tex`\frac s{s^2+\omega^2}`, tex`\cos\omega t`], [tex`\frac c{s^n}`, tex`\frac c{(n-1)!}t^{n-1}`]]} />`, t('The inverse', 'التحويل العكسي')),

        page(html`
          ${h2('Method 1: read the table backwards', 'الطريقة 1: اقرا الجدول بالعكس')}
          ${p('Use the definition and the basic theorems. <b>Fix the constant on top</b> so that it matches the table.', 'استخدم التعريف والقواعد الأساسية، و <b>ظبط الرقم اللي في البسط</b> عشان يبقى زي الجدول.')}
          ${ex(t('Section', 'السكشن'), [texd`L^{-1}\left[\frac3s+\frac4{s+2}\right]=3+4e^{-2t}`, texd`L^{-1}\left[\frac1{s^2+16}\right]=\frac14\sin4t`, t('The table needs 4 on top: ' + tex`\frac14\cdot\frac4{s^2+16}` + '.', 'الجدول محتاج 4 فوق: ' + tex`\frac14\cdot\frac4{s^2+16}` + '.'), texd`L^{-1}\left[\frac{s-3}{s^2+36}\right]=\cos6t-\frac12\sin6t`, t('Here ' + tex`3=\frac12\cdot6` + '.', 'وهنا ' + tex`3=\frac12\cdot6` + '.'), texd`L^{-1}\left[\frac6{s^4}\right]=t^3`], true)}`),

        page(html`${exam(rq('r-inv', 4, /^TheinverseLaplacetransformof1s2is$/, /^TheinverseLaplacetransformof1s\+2is$/))}
          ${box('exam', own('o-inv', 4, /^WhatisL−1\[10s2\+25\]/), ours)}`),

        page(html`
          ${h2('Dividing by s', 'القسمة على s')}
          ${ex(t('Lecture example 1', 'مثال المحاضرة 1'), [texd`L^{-1}\left[\frac1{s+2}\right]=e^{-2t}`, t('Dividing F(s) by s is the same as <b>integrating</b> f from 0 to t:', 'قسمة ' + tex`F(s)` + ' على s هي نفسها <b>تكامل</b> f من صفر لـ t:'), texd`L^{-1}\left[\frac1{s(s+2)}\right]=\int_0^te^{-2\tau}d\tau`, texd`=\tfrac12(1-e^{-2t})`], true)}
          ${p('It fits the derivative rule: times s is a derivative, divided by s is an integral. (Our remark.)', 'وده ماشي مع قاعدة المشتقة: الضرب في s اشتقاق، والقسمة على s تكامل. (ملاحظة من عندنا.)')}
`),

        page(html`${exam(rq('r-inv2', 2, /transformof1s\(s\+2\)\.$/), fromLec)}`),

        page(html`${exam(wq('w-5', 'Final 2022/23', t('Find ' + tex`L^{-1}\left[\frac1{(s+2)^2}\right]` + '. (2 marks, lecture example 2)', 'هات ' + tex`L^{-1}\left[\frac1{(s+2)^2}\right]` + '. (درجتين، ومثال 2 في المحاضرة)'), [texd`L^{-1}\left[\frac1{s^2}\right]=t`, t('Here s became s + 2, so multiply by ' + tex`e^{-2t}` + ':', 'الـ s بقت ' + tex`s+2` + '، يبقى اضرب في ' + tex`e^{-2t}` + ':'), texd`L^{-1}\left[\frac1{(s+2)^2}\right]=te^{-2t}`]))}
          <${TB} head=${true} cols="1fr 1fr" rows=${[[t('Do not mix them', 'أوعى تلخبطهم'), t('inverse', 'المعكوس')], [tex`\frac1{s+2}`, tex`e^{-2t}`], [tex`\frac1{(s+2)^2}`, tex`te^{-2t}`], [tex`\frac1{s(s+2)}`, tex`\frac12(1-e^{-2t})`]]} />`),

        page(html`
          ${h1('Completing the square', 'إكمال المربع')}
          ${p('For a quadratic with <b>no real factors</b> at the bottom:', 'لما يبقى تحت تربيعي <b>مابيتحللش</b>:')}
          <${OL} items=${A ? ['كمّل المربع: ' + tex`(s-a)^2+\omega^2` + '.', 'اكتب البسط بـ ' + tex`(s-a)` + ' زائد باقي.', 'ادّي الـ sin الـ ω بتاعتها في البسط.', 'اضرب في ' + tex`e^{at}` + '.'] : ['Complete the square: ' + tex`(s-a)^2+\omega^2` + '.', 'Write the top with ' + tex`(s-a)` + ' and a rest.', 'Give the sine its ω on top.', 'Multiply by ' + tex`e^{at}` + '.']} />
          ${exam(wq('w-6', 'Final 2021/22', t('Find ' + tex`L^{-1}\left[\frac s{s^2-4s+20}\right]` + '. (5 marks, lecture example 2)', 'هات ' + tex`L^{-1}\left[\frac s{s^2-4s+20}\right]` + '. (5 درجات، ومثال 2 في المحاضرة)'), [texd`s^2-4s+20=(s-2)^2+16`, texd`\frac{(s-2)+2}{(s-2)^2+16},\qquad2=\tfrac12\cdot4`, texd`e^{2t}\left(\cos4t+\tfrac12\sin4t\right)`]))}`, t('Completing the square', 'إكمال المربع')),

        page(html`<${Fig} name="la-lap-square" head=${t('Line by line', 'سطر سطر')} />`),

        page(html`
          ${h2('Three from the section', 'تلاتة من السكشن')}
          ${ex(tex`\frac s{(s-3)^2+64}`, [t('The top is (s − 3) + 3:', 'البسط هو ' + tex`(s-3)+3` + ':'), texd`e^{3t}\left(\cos8t+\tfrac38\sin8t\right)`])}
          ${ex(tex`\frac{s+6}{(s+4)^2+49}`, [t('The top is (s + 4) + 2:', 'البسط هو ' + tex`(s+4)+2` + ':'), texd`e^{-4t}\left(\cos7t+\tfrac27\sin7t\right)`])}
          ${ex(tex`\frac{s+8}{s^2+6s+34}`, [texd`(s+3)^2+25,\qquad s+8=(s+3)+5`, texd`e^{-3t}(\cos5t+\sin5t)`], true)}
          ${watch('The 5 on top is already the ω of the sine, so its coefficient is <b>1</b>. The notebook photo writes 5 sin 5t; that is wrong ‡.', 'الـ 5 اللي فوق هي نفسها ω بتاعة الـ sin، يبقى المعامل <b>1</b>. صورة الكشكول كاتبة 5 قدام الـ sin وده غلط ‡.')}`),

        page(html`${box('exam', own('o-sq', 2, /^WhatisL−1\[s−3s2−6s\+13\]/), ours)}
          ${talk('lens', 'If the top is exactly the bracket, there is no sine at all.', 'لو البسط هو القوس بالظبط، يبقى مفيش sin خالص.')}`),

        page(html`
          ${h1('Partial fractions (book)', 'الكسور الجزئية (الكتاب)')}
          ${p('<b>Method 2:</b> factor the bottom, split into simple fractions, find the constants, then use the table.', '<b>الطريقة التانية:</b> حلل المقام، وافصل لكسور بسيطة، وهات الثوابت، وبعدين الجدول.')}
          ${ex(t('(1) Different linear factors', '(1) عوامل خطية مختلفة'), [texd`\frac{s+1}{s^3+s^2-6s}=\frac{s+1}{s(s+3)(s-2)}`, texd`=\frac{-1/6}s+\frac{-2/15}{s+3}+\frac{3/10}{s-2}`, texd`L^{-1}=-\frac16-\frac2{15}e^{-3t}+\frac3{10}e^{2t}`], true)}
          ${ex(t('The constants, by covering the factor ‡', 'الثوابت بتغطية العامل ‡'), [texd`s=0:\ \frac1{(3)(-2)}=-\frac16`, texd`s=-3:\ \frac{-2}{(-3)(-5)}=-\frac2{15}`, texd`s=2:\ \frac3{2\cdot5}=\frac3{10}`])}`, t('Partial fractions', 'الكسور الجزئية')),

        page(html`<${Fig} name="la-lap-partial" head=${t('Cover and put in the root', 'غطي وعوض بالجذر')} />`),

        page(html`
          ${ex(t('(2) A repeated factor: one fraction for each power', '(2) عامل متكرر: كسر لكل أس'), [texd`\frac{s+2}{s(s-1)^2}=\frac As+\frac B{s-1}+\frac C{(s-1)^2}`, texd`=\frac2s-\frac2{s-1}+\frac3{(s-1)^2}`, texd`L^{-1}=2-2e^t+3te^t`], true)}
          ${ex(t('(3) A quadratic factor gets Bs + C on top', '(3) عامل تربيعي: بسطه ' + b('Bs + C')), [texd`\frac s{(s-1)(s^2+1)}=\frac{\frac12}{s-1}+\frac{-\frac12s+\frac12}{s^2+1}`, texd`L^{-1}=\tfrac12e^t-\tfrac12\cos t+\tfrac12\sin t`], true)}
          ${p('The end of the line in (2) is cut off in the book; we completed it ‡.', 'آخر سطر في رقم 2 مقصوص في الكتاب، وإحنا كمّلناه ‡.')}`),

        page(html`
          ${box('pencil', html`${S('Match each fraction with the <b>form</b> of its split. (Ours.)', 'وصّل كل كسر بـ <b>شكل</b> الفك بتاعه. (من عندنا.)')}
          <${Gap} h=${6} /><${Match} id="m-form" left=${[tex`\frac1{s(s-4)}`, tex`\frac{s+2}{s(s-1)^2}`, tex`\frac s{(s-1)(s^2+1)}`, tex`\frac s{s^2-4s+20}`]} right=${[tex`\frac A{s-1}+\frac{Bs+C}{s^2+1}`, t('complete the square', 'كمّل المربع'), tex`\frac As+\frac B{s-4}`, tex`\frac As+\frac B{s-1}+\frac C{(s-1)^2}`]} answer=${[2, 3, 0, 1]} />`)}
          ${hand('First question: does the bottom factor?', 'أول سؤال: المقام بيتحلل؟')}`),

        page(html`
          ${h1('The round trip', 'رحلة رايح جاي')}
          ${p('The book\'s diagram: the problem in t-space → apply LT → an algebraic (<b>subsidiary</b>) problem in s → solve it → apply the inverse LT → the solution in t-space.', 'رسمة الكتاب: المسألة في t، نطبق LT، تبقى مسألة جبرية (<b>subsidiary</b>) في s، نحلها، نطبق الـ inverse LT، ونرجع بالحل في t.')}
          <${OL} items=${A ? ['سمّي تحويل ' + tex`y(t)` + ' باسم ' + tex`Y(s)` + '.', 'طبّق LT على الطرفين، وعوّض بالقيم الابتدائية: تطلع معادلة جبرية في ' + tex`Y(s)` + '.', 'هات ' + tex`Y(s)` + ' لوحدها.', 'اعمل الـ inverse LT عشان تطلع ' + tex`y(t)` + '.'] : ['Assume that the LT of y(t) is Y(s).', 'Apply LT to both sides of the DE, using the initial conditions, to get an algebraic equation in Y(s).', 'Solve it for Y(s).', 'Apply the inverse LT to get y(t).']} />
          ${watch('The initial values go in at step 2. You never look for constants c₁ and c₂ at the end.', 'القيم الابتدائية بتدخل في الخطوة التانية. مش هتدور على ثوابت c₁ و c₂ في الآخر.')}`, t('Initial value problems', 'المعادلات بقيم ابتدائية')),

        page(html`<${Fig} name="la-lap-trip" head=${t('Go, solve, come back', 'روح، حل، ارجع')} />`),

        page(html`
          ${ex(t('Example 1: ' + tex`y'+2y=0` + ', y(0) = 1', 'مثال 1: ' + tex`y'+2y=0` + ' و ' + tex`y(0)=1`), [texd`sY-1+2Y=0`, texd`Y=\frac1{s+2}\ \Rightarrow\ y=e^{-2t}`], true)}
          ${ex(t('Example 2: ' + tex`y'-4y=1` + ', y(0) = 1', 'مثال 2: ' + tex`y'-4y=1` + ' و ' + tex`y(0)=1`), [texd`sY-1-4Y=\frac1s`, texd`Y=\frac1{s-4}+\frac1{s(s-4)}`, texd`\frac1{s(s-4)}=\frac14\left(\frac1{s-4}-\frac1s\right)`, texd`y=\frac54e^{4t}-\frac14`], true)}
          ${hand('Check ‡: t = 0 gives 5/4 − 1/4 = 1 = y(0).', 'راجع ‡: عوّض بصفر، يطلع 1 وهي القيمة المعطاة.')}`),

        page(html`${exam(rq('r-ivp', 4, /^Fory′\+2y=0/), fromBook)}
          <${Dumb} qa=${A ? [['لو ' + tex`y(0)=0` + '؟', 'أسهل كمان: ' + tex`L[y']=sY` + ' بس.'], ['المعادلة طرفها اليمين صفر، تحويله إيه؟', 'صفر. تكامل الصفر صفر.']] : [['What if y(0) = 0?', 'Even easier: ' + tex`L[y']=sY` + ' only.'], ['The right side is 0. What is its transform?', '0. The integral of 0 is 0.']]} />`),

        page(html`
          ${h2('Second order: example 3', 'الرتبة التانية: مثال 3')}
          ${p(tex`y''+4y=e^{-t}` + ', y(0) = 2, y′(0) = 1. (The book prints only the solution; the problem is read from its first lines ‡.)', 'المسألة ' + tex`y''+4y=e^{-t}` + ' و ' + tex`y(0)=2` + ' و ' + tex`y'(0)=1` + '. (الكتاب طابع الحل بس، والسؤال مفهوم من أول سطوره ‡.)')}
          ${ex(null, [texd`s^2Y-2s-1+4Y=\frac1{s+1}`, texd`Y=\frac{2s^2+3s+2}{(s+1)(s^2+4)}`, texd`=\frac1{5(s+1)}+\frac{9s+6}{5(s^2+4)}`, texd`y=\tfrac15e^{-t}+\tfrac95\cos2t+\tfrac35\sin2t`], true)}
          ${p('The sine: ' + tex`\frac65=\frac35\cdot2` + ', because the table needs ω = 2 on top.', 'الـ sin: ' + tex`\frac65=\frac35\cdot2` + ' لأن الجدول محتاج 2 في البسط.')}`, t('Second order', 'الرتبة التانية')),

        page(html`
          ${ex(t('Example 4: ' + tex`y''+4y'+3y=e^t` + ', y(0) = 0, y′(0) = 2', 'مثال 4: ' + tex`y''+4y'+3y=e^t` + ' و ' + tex`y(0)=0` + ' و ' + tex`y'(0)=2`), [texd`s^2Y-2+4sY+3Y=\frac1{s-1}`, texd`Y=\frac{2s-1}{(s-1)(s+1)(s+3)}`, texd`y=\tfrac18e^t+\tfrac34e^{-t}-\tfrac78e^{-3t}`], true)}
          ${ex(t('Example 5: ' + tex`y''+4y'+3y=0` + ', y(0) = 3, y′(0) = 1', 'مثال 5: ' + tex`y''+4y'+3y=0` + ' و ' + tex`y(0)=3` + ' و ' + tex`y'(0)=1`), [texd`(s^2+4s+3)Y-3s-13=0`, texd`Y=\frac{3s+13}{(s+1)(s+3)}=\frac5{s+1}-\frac2{s+3}`, texd`y=5e^{-t}-2e^{-3t}`], true)}
          ${hand('The 13 is y′(0) + 4y(0) = 1 + 12.', 'الـ 13 جاية من 1 زائد 12، ماتنساش 4 في 3.')}`),

        page(html`
          ${ex(t('Example 6: ' + tex`y''-5y'+6y=e^{-t}` + ', y(0) = 0, y′(0) = 2', 'مثال 6: ' + tex`y''-5y'+6y=e^{-t}` + ' و ' + tex`y(0)=0` + ' و ' + tex`y'(0)=2`), [texd`(s^2-5s+6)Y-2=\frac1{s+1}`, texd`Y=\frac2{(s-2)(s-3)}`, texd`+\frac1{(s+1)(s-2)(s-3)}`, texd`y=\tfrac94e^{3t}-\tfrac73e^{2t}+\tfrac1{12}e^{-t}`], true)}
          ${brain('Put t = 0 in this y. What must come out? And in y′?', 'عوّض بـ ' + tex`t=0` + ' في الـ y دي. لازم يطلع كام؟ وفي ' + tex`y'` + '؟')}
          ${p('0 and 2, the numbers of the question. The next page checks all four.', 'صفر و 2، نفس أرقام السؤال. والصفحة الجاية بتراجع الأربعة.')}`),

        page(html`<${Fig} name="la-lap-start" head=${t('Check the start', 'راجع البداية')} />`),

        page(html`
          ${h1('Systems (book)', 'أنظمة معادلات (الكتاب)')}
          ${p('Mechanical and electrical systems with several components lead to <b>systems</b> of DEs. Apply LT to every equation, then solve for X(s) and Y(s) together.', 'الأنظمة الميكانيكية والكهربية اللي فيها أكتر من جزء بتدّي <b>كذا معادلة مع بعض</b>. طبّق LT على كل معادلة، وبعدين هات ' + tex`X(s)` + ' و ' + tex`Y(s)` + ' مع بعض.')}
          ${ex(t('Example 7, all starting values 0', 'مثال 7، وكل القيم الابتدائية أصفار'), [texd`x''-2x'+3y'+2y=4`, texd`2y'-x'+3y=0`, t('After LT:', 'بعد الـ LT:'), texd`s^2X-2sX+3sY+2Y=\frac4s`, texd`2sY-sX+3Y=0`], true)}
          ${watch('The book prints −X(s) in the last line. The transform of −x′ is <b>−sX(s)</b>, and its later lines agree with that ‡.', 'الكتاب طابع ' + tex`-X(s)` + ' في آخر سطر. تحويل ' + tex`-x'` + ' هو ' + tex`-sX(s)` + '، وباقي حله ماشي على الصح ‡.')}`, t('Systems', 'أنظمة المعادلات')),

        page(html`
          ${ex(t('Example 7: solve for X and Y', 'مثال 7: هات X و Y'), [t('From the second equation:', 'من المعادلة التانية:'), texd`X=\frac{(2s+3)Y}s`, t('Put it in the first:', 'عوّض في الأولى:'), texd`Y=\frac2{s(s+2)(s-1)}`, texd`X=\frac{4s+6}{s^2(s+2)(s-1)}`], true)}
          ${ex(t('Partial fractions, then the table', 'كسور جزئية وبعدين الجدول'), [texd`x=-\tfrac72-3t+\tfrac16e^{-2t}+\tfrac{10}3e^t`, texd`y=-1+\tfrac13e^{-2t}+\tfrac23e^t`], true)}
          ${p('Check: ' + tex`-1+\frac13+\frac23=0` + ', and y(0) is 0.', 'راجع: ' + tex`-1+\frac13+\frac23=0` + ' وهي ' + tex`y(0)` + '.')}`),

        page(html`
          ${h2('Book exercises 1 to 7', 'تمارين الكتاب من 1 لـ 7')}
          ${p('Cover the right side and solve first. The book gives no answers; these are ours, checked ‡.', 'غطي الناحية اليمين وحل الأول. الكتاب مش كاتب إجابات، دي إجاباتنا ومتراجعة ‡.')}
          <${TB} cols="1fr 1.25fr" rows=${[['1. ' + tex`2\sinh t-4`, tex`\frac2{s^2-1}-\frac4s`], ['2. ' + tex`t^2-3t+5`, tex`\frac2{s^3}-\frac3{s^2}+\frac5s`], ['3. ' + tex`4t\sin2t`, tex`\frac{16s}{(s^2+4)^2}`], ['4. ' + tex`t-\cos5t`, tex`\frac1{s^2}-\frac s{s^2+25}`], ['5. ' + tex`(t+4)^2`, tex`\frac2{s^3}+\frac8{s^2}+\frac{16}s`], ['6. ' + tex`3e^{-t}+\sin6t`, tex`\frac3{s+1}+\frac6{s^2+36}`], ['7. ' + tex`t^3-3t+\cos4t`, tex`\frac6{s^4}-\frac3{s^2}+\frac s{s^2+16}`]].map(r => [b(r[0]), r[1]])} />`, t('Book exercises', 'تمارين الكتاب')),

        page(html`
          ${h2('Book exercises 8 to 14', 'تمارين الكتاب من 8 لـ 14')}
          <${TB} cols="1fr 1.25fr" rows=${[['8. ' + tex`-3\cos2t+5\sin4t`, tex`\frac{20}{s^2+16}-\frac{3s}{s^2+4}`], ['9. ' + tex`te^{4t}`, tex`\frac1{(s-4)^2}`], ['10. ' + tex`t^2e^{-2t}`, tex`\frac2{(s+2)^3}`], ['11. ' + tex`e^t\cos t`, tex`\frac{s-1}{(s-1)^2+1}`], ['12. ' + tex`t(t-2)e^{3t}`, tex`\frac2{(s-3)^3}-\frac2{(s-3)^2}`], ['13. ' + tex`t^3-\sinh2t`, tex`\frac6{s^4}-\frac2{s^2-4}`], ['14. ' + tex`e^{-2t}+4e^t`, tex`\frac1{s+2}+\frac4{s-1}`]].map(r => [b(r[0]), r[1]])} />
          ${hand('12: expand to t² − 2t first, then shift by 3.', 'رقم 12: فك القوس الأول، وبعدين زق بـ 3.')}`),

        page(html`${exam(rq('r-bk', 2, /of\(t\+4\)2\.$/, /ofe−2t\+4et\.$/), fromBook)}`),

        page(html`
          ${ex(t('Exercise 15: ' + tex`L^{-1}\left[\frac{s^2}{(s+1)^3}\right]`, 'تمرين 15: ' + tex`L^{-1}\left[\frac{s^2}{(s+1)^3}\right]`), [texd`s^2=(s+1)^2-2(s+1)+1`, texd`\frac1{s+1}-\frac2{(s+1)^2}+\frac1{(s+1)^3}`, texd`f(t)=e^{-t}\left(1-2t+\tfrac12t^2\right)`], true)}
          ${ex(t('Exercise 17, first shifting', 'تمرين 17 بالـ shifting'), [t('(i) ' + tex`e^t(\cos2t-3\sin5t)`, 'الأولى ' + tex`e^t(\cos2t-3\sin5t)`), texd`\frac{s-1}{(s-1)^2+4}-\frac{15}{(s-1)^2+25}`, t('(ii) ' + tex`e^{-2t}\cos4t`, 'التانية ' + tex`e^{-2t}\cos4t`), texd`\frac{s+2}{(s+2)^2+16}`], true)}
          ${p('‡ The book prints (s + 1)3 in 15; the 3 is a power.', '‡ في 15 الكتاب طابع ' + b('(s + 1)3') + ' والـ 3 دي أس.')}`),

        page(html`
          ${ex(t('Exercise 18: ' + tex`y''-6y'+9y=t^2e^{3t}` + ', y(0) = 2, y′(0) = 17', 'تمرين 18: ' + tex`y''-6y'+9y=t^2e^{3t}` + ' و ' + tex`y(0)=2` + ' و ' + tex`y'(0)=17`), [texd`(s-3)^2Y=2s+5+\frac2{(s-3)^3}`, texd`Y=\frac2{s-3}+\frac{11}{(s-3)^2}+\frac2{(s-3)^5}`, texd`y=e^{3t}\left(2+11t+\tfrac1{12}t^4\right)`], true)}
          ${ex(t('Exercise 20: ' + tex`y'-3y=13\sin2t` + ', y(0) = 6', 'تمرين 20: ' + tex`y'-3y=13\sin2t` + ' و ' + tex`y(0)=6`), [texd`Y=\frac6{s-3}+\frac{26}{(s-3)(s^2+4)}`, texd`y=8e^{3t}-2\cos2t-3\sin2t`], true)}
          ${p('In 18: ' + tex`2s+5=2(s-3)+11` + '. And ' + tex`\frac2{4!}=\frac1{12}` + '.', 'في 18: ' + tex`2s+5=2(s-3)+11` + '، و ' + tex`\frac2{4!}=\frac1{12}` + '.')}`),

        page(html`
          ${ex(t('Exercise 19: a system, x(0) = y(0) = 0, x′(0) = 1, y′(0) = −1', 'تمرين 19: نظام، والقيم ' + tex`x(0)=y(0)=0` + ' و ' + tex`x'(0)=1` + ' و ' + tex`y'(0)=-1`), [texd`x''+10x-4y=0`, texd`-4x+y''+4y=0`, texd`x=\tfrac{\sqrt3}5\sin2\sqrt3t-\tfrac{\sqrt2}{10}\sin\sqrt2t`, texd`y=-\tfrac{\sqrt3}{10}\sin2\sqrt3t-\tfrac{\sqrt2}5\sin\sqrt2t`], true)}
          ${ex(t('Exercise 21: ' + tex`y'''+2y''-y'-2y=\sin3t`, 'تمرين 21: ' + tex`y'''+2y''-y'-2y=\sin3t`), [t('y(0) = y′(0) = 0, y″(0) = 1. Left side: ' + tex`(s-1)(s+1)(s+2)Y-1` + '.', 'القيم ' + tex`y(0)=y'(0)=0` + ' و ' + tex`y''(0)=1` + '. والطرف الشمال ' + tex`(s-1)(s+1)(s+2)Y-1` + '.'), texd`y=\tfrac{13}{60}e^t-\tfrac{13}{20}e^{-t}+\tfrac{16}{39}e^{-2t}`, texd`+\tfrac3{130}\cos3t-\tfrac1{65}\sin3t`], true)}`),

        page(html`
          ${h2('What the doctors asked', 'الدكاترة سألوا في إيه')}
          <${TB} head=${true} cols="1fr 1.1fr" rows=${[[t('choice', 'اختياري'), t('written', 'مقالي')], [t('L of 1, t, ' + tex`e^{at}` + ', cos wt', 'تحويل 1 و t و ' + tex`e^{at}` + ' و cos'), t(tex`t\cos2t` + ', ' + tex`t^2e^{-3t}`, 'تحويل ' + tex`t\cos2t` + ' و ' + tex`t^2e^{-3t}`)], [t('the definition as an integral', 'التعريف بالتكامل'), t(tex`t+\sin5t` + ', ' + tex`t^2\cos3t`, 'تحويل ' + tex`t+\sin5t` + ' و ' + tex`t^2\cos3t`)], [t('the rule for t f(t)', 'قاعدة الضرب في t'), t('inverse of ' + tex`\frac s{s^2-4s+20}`, 'معكوس ' + tex`\frac s{s^2-4s+20}`)], [t('inverse of ' + tex`\frac1{s^2}` + ', ' + tex`\frac1{s+2}`, 'معكوس ' + tex`\frac1{s^2}` + ' و ' + tex`\frac1{s+2}`), t('inverse of ' + tex`\frac1{(s+2)^2}`, 'معكوس ' + tex`\frac1{(s+2)^2}`)]]} />
          ${p('These are the finals 2021/22 and 2022/23. No paper asks an initial value problem with LT, and 2023/24 and 2025/26 have nothing from this chapter.', 'دول من فاينل ' + b('2021/22') + ' و ' + b('2022/23') + '. مفيش ورقة طلبت حل معادلة بالـ LT، و ' + b('2023/24') + ' و ' + b('2025/26') + ' مفيهمش حاجة من الفصل ده.')}
          ${talk('lens', 'Table, times t, shift, square. That is the short list.', 'الجدول، والضرب في t، والـ shift، وإكمال المربع. دي القايمة القصيرة.')}`, t('Exam corner', 'ركن الامتحان')),

        page(html`
          <${Bullets} items=${A ? [
            'التعريف: ' + tex`F(s)=\int_0^\infty e^{-st}f(t)\,dt` + '.', 'الجدول: فوق s للـ cos، وفوق ω للـ sin، والـ hyperbolic بالسالب.', 'وزّع على <b>الجمع</b>، مش على الضرب.', 'تربيع sin أو cos؟ <b>المتطابقة</b> الأول.', 'المشتقة: ' + tex`L[y']=sY-y(0)` + '.', 'الضرب في t: <b>سالب</b> المشتقة في s.', 'الضرب في ' + tex`e^{at}` + ': كل s تبقى ' + tex`s-a` + '.', 'في المعكوس <b>ظبط الثابت</b>: ' + tex`\frac1{s^2+16}\to\frac14\sin4t` + '.', 'المقام مابيتحللش؟ <b>كمّل المربع</b>. بيتحلل؟ <b>كسور جزئية</b>.', 'المعادلة: حوّل، حل، ارجع، وراجع عند الصفر.'
          ] : [
            'Definition: ' + tex`F(s)=\int_0^\infty e^{-st}f(t)\,dt` + '.', 'Table: s on top for cos, ω on top for sin, minus for the hyperbolic ones.', 'Linear for <b>sums</b>, never for products.', 'A square of sin or cos? <b>Identity</b> first.', 'Derivative: ' + tex`L[y']=sY-y(0)` + '.', 'Times t: <b>minus</b> the derivative in s.', 'Times ' + tex`e^{at}` + ': every s becomes ' + tex`s-a` + '.', 'In the inverse <b>fix the constant</b>: ' + tex`\frac1{s^2+16}\to\frac14\sin4t` + '.', 'The bottom does not factor? <b>Complete the square</b>. It does? <b>Partial fractions</b>.', 'An equation: transform, solve, come back, check at t = 0.'
          ]} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            ${h1('You speak two languages now', 'بقيت بتتكلم لغتين')}
            <${P}>${t('t and s, there and back.', 'لغة t ولغة s، رايح جاي.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [9], t: Date.now() } }}>${t('Take the Lecture 9 quiz', 'حل كويز المحاضرة 9')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 9, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 9, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((q, i, all) => i === all.length - 1 ? Object.assign(q, { center: true }) : q);
    }
  };
})();
