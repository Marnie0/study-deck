// Head First chapter for Linear Algebra Lecture 10 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Fourier series: periodic functions, the series and its coefficients, the square and the triangular wave, the sum pi squared over 8, even and odd functions,
// cosine and sine series, the sawtooth and a function on [-3, 3]. Every fact, example and number comes from the lecture's notes; analogies and drills marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.la = H.chapters.la || {};
  const { html, T } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-la10')) {
    const s = document.createElement('style'); s.id = 'hf-css-la10';
    s.textContent = `
.hfb .hfp math.tml-display{ margin:.28em 0; overflow:hidden; } .hfb .hfp .mw-d{ margin:.2em 0; line-height:1.9; }
.hfb .hfp math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.32em; } .hfb .hfp .hf-mcq math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.16em; } .hfb .hfp .hf-la10-rp .w math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.1em; } .hfb .hfp .hf-la10-sh math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.16em; }
.hfb .hf-la10-ex{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 10px 6px; background:var(--paper); }
.hfb .hf-la10-ex.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 26%, transparent); }
.hfb .hf-la10-ex > b.t{ display:block; font:800 13.5px/1.25 var(--body); color:var(--hf-k); margin-bottom:2px; }
.hfb .hf-la10-ex > p{ margin:0; font-size:14px; line-height:1.4; color:var(--ink); } .hf-ar .hf-la10-ex > p, .hf-ar .hf-la10-ex > b.t{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-la10-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-la10-tb > span{ padding:4px 8px; font-size:13.8px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; display:flex; align-items:center; }
.hfb .hf-la10-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-la10-tb > span.k{ background:var(--hf-grey); font-weight:600; }
.hf-ar .hf-la10-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-la10-ol{ display:grid; gap:4px; margin:0; padding:0; list-style:none; counter-reset:la; }
.hfb .hf-la10-ol li{ position:relative; padding-left:26px; font-size:14px; line-height:1.38; color:var(--ink); counter-increment:la; }
.hfb .hf-la10-ol li::before{ content:counter(la); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-la10-ol li{ padding-left:0; padding-right:26px; line-height:1.58; font-family:"IBM Plex Sans Arabic", var(--body); } .hf-ar .hf-la10-ol li::before{ left:auto; right:0; top:2px; }
.hfb .hf-la10-rp{ display:grid; gap:4px; direction:ltr; }
.hfb .hf-la10-rp .q{ margin:0; font:600 13.8px/1.35 var(--body); color:var(--ink); } .hfb .hf-la10-rp .q small{ font:600 12.5px/1 var(--body); color:var(--graphite); }
.hfb .hf-la10-rp .os{ display:grid; gap:4px; margin-top:3px; }
.hfb .hf-la10-rp .tf{ display:grid; grid-template-columns:minmax(0,1fr) 112px; gap:8px; align-items:center; } .hfb .hf-la10-rp .tf .os{ margin:0; }
.hfb .hf-la10-rp .os button{ font:600 13.5px/1.2 var(--body); min-height:32px; padding:3px 4px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:center; }
.hfb .hf-la10-rp .os button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); } .hfb .hf-la10-rp .os button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 11%, var(--paper)); }
.hfb .hf-la10-rp .w{ margin:0; min-height:50px; border-left:3px solid var(--hf-k); padding-left:9px; font-size:13.5px; line-height:1.36; color:var(--ink); }
.hf-ar .hf-la10-rp .w[dir=rtl]{ border-left:0; padding-left:0; border-right:3px solid var(--hf-k); padding-right:9px; font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-la10-wq{ margin:0 0 6px; font-size:14px; line-height:1.4; color:var(--ink); } .hf-ar .hf-la10-wq{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; } .hfb .hf-la10-wq small{ color:var(--graphite); font-weight:600; }
.hfb .hf-la10-svg text{ direction:ltr; unicode-bidi:isolate; }
.hfb .hf-la10-svg{ display:block; width:100%; height:auto; } .hfb .hf-la10-svg text{ fill:var(--ink); font:600 14.5px var(--body); }
.hfb .hf-la10-svg .c{ fill:none; stroke:var(--hf-k); stroke-width:3; } .hfb .hf-la10-svg .l{ fill:none; stroke:var(--hf-red); stroke-width:2.4; } .hfb .hf-la10-svg .g{ fill:none; stroke:var(--graphite); stroke-width:1.3; } .hfb .hf-la10-svg .k{ fill:none; stroke:var(--ok); stroke-width:2.4; } .hfb .hf-la10-svg .d{ stroke-dasharray:5 4; } .hfb .hf-la10-svg text.r{ fill:var(--hf-red); } .hfb .hf-la10-svg text.b{ fill:var(--hf-k); }
`;
    document.head.appendChild(s);
  }

  const strip = s => String(s).replace(/<[^>]+>/g, '');
  const noref = s => String(s).replace(/\s*\(L\d[^()]*\)\s*$/, '');
  const Ex = ({ t, k, children }) => html`<div className=${'hf-la10-ex hf-in' + (k ? ' k' : '')}>${t && html`<b className="t">${T(t)}</b>`}${[].concat(children).filter(Boolean).map((x, i) => html`<p key=${i}>${typeof x === 'string' ? T(x) : x}</p>`)}</div>`;
  const TB = ({ cols, rows, head }) => html`<div className="hf-la10-tb hf-in" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
  const OL = ({ items }) => html`<ol className="hf-la10-ol hf-in">${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;

  const shortSrc = s => strip(s).replace(/^Exam /, '').replace(/, Exam /g, ', ').replace(/ Model B/g, ' B');
  // several short questions of the doctors on one page: every one is answered on its own, and the reason of the last tap is shown below
  function Rapid({ id, qs, cols = 4 }) {
    const ar = useAr(), [p, setP] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null);
    const why = last == null ? null : ar && qs[last][1] ? qs[last][1][p[last]] : qs[last][0].o[p[last]][1];
    return html`<div className="hf-la10-rp hf-in">${qs.map(([q], i) => html`<div key=${i} className=${q.o.length === 2 ? 'tf' : ''}><p className="q">${T((i + 1) + '. ' + q.q)} <small>${!q.src ? '' : qs.length === 1 ? strip(q.src) : shortSrc(q.src)}</small></p>
        <div className="os" style=${{ gridTemplateColumns: `repeat(${q.o.length === 2 ? 2 : [].concat(cols)[i] || [].concat(cols)[0]}, minmax(0,1fr))` }}>${q.o.map((o, j) => html`<button key=${j} className=${p[i] == null ? '' : j === q.a ? 'ok' : j === p[i] ? 'no' : ''} aria-pressed=${String(p[i] === j)} onClick=${() => { if (p[i] == null) setP(Object.assign({}, p, { [i]: j })); setLast(i); }}>${T(o[0])}</button>`)}</div></div>`)}
      <p className="w" dir=${ar ? 'rtl' : 'ltr'}>${why ? T((ar ? 'سؤال ' : 'Question ') + (last + 1) + ': ' + noref(why)) : ar ? 'اختار إجابة، والسبب هيظهر هنا.' : 'Pick an answer and the reason appears here.'}</p></div>`;
  }

  // the graph of a function: sampled from the function itself, X and Y turn maths into pixels
  const pth = (f, a, b, X, Y) => Array.from({ length: 81 }, (_, i) => { const x = a + (b - a) * i / 80; return (i ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(f(x)).toFixed(1); }).join('');
  const Pt = ({ x, y, red }) => html`<circle cx=${x} cy=${y} r="5" fill=${red ? 'var(--hf-red)' : 'var(--hf-k)'} />`;
  const Svg = ({ h, label, children }) => html`<svg className="hf-la10-svg hf-in" viewBox=${'0 0 320 ' + h} role="img" aria-label=${label} dir="ltr">${children}</svg>`;

  // a wave drawn from its own formula: f on one period [-l, l), repeated; ticks are [x, text]
  const Wave = ({ f, l, k = 1.9, lo, hi, h = 92, ticks, label }) => { const X = x => 160 + x / (k * l) * 146, base = h - 24, Y = y => base - (y - lo) / (hi - lo) * (base - 10), e = 1e-6;
    const part = (a, b) => b > a ? pth(f, a, b, x => X(x), Y) : '';
    return html`<${Svg} h=${h} label=${label}><path className="g" d=${`M8 ${Y(0)}H312M160 ${h - 18}V4`} />${[-1, 0, 1].map(m => { const c = 2 * m * l, a = Math.max(-k * l, c - l), b = Math.min(k * l, c + l), F = x => f(x - c), P = (u, v) => v > u ? pth(F, u, v, X, Y) : ''; return html`<g key=${m}><path className="c" d=${P(a, Math.min(b, c - e))} /><path className="c" d=${P(Math.max(a, c + e), b - e)} /></g>`; })}
      ${ticks.map(([x, s]) => html`<text key=${s} x=${X(x)} y=${h - 4} textAnchor="middle">${s}</text>`)}</${Svg}>`; };
  H.chapters.la[10] = {
    title: 'Fourier Series', kicker: 'Chapter 10', run: 'any wave from sines',
    ar: { title: 'متسلسلة Fourier', kicker: 'الفصل 10', run: 'أي موجة من sin و cos' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, Go } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 10), arQ = ((window.AR && window.AR.la && window.AR.la.lectures && window.AR.la.lectures[10]) || {}).quiz || [];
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
      const wq = (id, src, q, lines) => html`<div><p className="hf-la10-wq">${T(q)} <small>${T(src)}</small></p><${Reveal} id=${id} label=${t('Solve it on paper, then tap here', 'حلها على ورقة وبعدين دوس هنا')}>${ex(t('Solution', 'الحل'), lines, true)}</${Reveal}></div>`;
      const fromLec = t('From the lecture', 'من أمثلة المحاضرة'), fromBook = t('From the book', 'من الكتاب'), ours = t('Practice questions (ours)', 'أسئلة تدريب من عندنا');
      const b = s => '<bdi dir="ltr">' + s + '</bdi>';
      return [
        page(html`
          ${h2('Before we start', 'قبل ما نبدأ')}
          ${box('watch', S('This chapter comes from the <b>older slides</b> of the class Drive. The finals of 2023/24 and 2025/26 do not ask it. Check with your doctors if it is included this year.', 'الفصل ده من <b>السلايدات الأقدم</b> اللي على درايف الدفعة. وفاينل ' + b('2023/24') + ' و ' + b('2025/26') + ' مسألوش فيه. اتأكد من الدكاترة هو داخل السنة دي ولا لأ.'))}
          ${brain('A guitar chord is one sound, but it is made of several pure notes. Could you write the <b>recipe</b>: how much of each note?', 'صوت الجيتار نغمة واحدة في ودنك، بس جواها كذا نغمة صافية. تعرف تكتب <b>الوصفة</b>: كام من كل نغمة؟')}
          ${p('That recipe is a Fourier series. The pure notes are sin nx and cos nx, and the amounts are the coefficients. (Our analogy.)', 'الوصفة دي هي متسلسلة Fourier. النغمات الصافية هي ' + tex`\sin nx` + ' و ' + tex`\cos nx` + '، والكميات هي المعاملات. (تشبيه من عندنا.)')}
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises.</b> Your answers are saved.', '<b>حل التمارين.</b> إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('A misprint corrected, or a small addition of ours.', 'غلطة مطبوعة واتصلّحت، أو إضافة صغيرة من عندنا.')}</span></div>
          </div>
          <${Grow} />
          ${hand('You need: integrals of sin, cos, and by parts.', 'محتاج معاك: تكامل sin و cos والتكامل بالتجزئة.')}`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">10</span><span className="t">${A ? html`الفصل العاشر<br/>متسلسلة Fourier` : html`Chapter ten<br/>Fourier series`}</span></div>
            <${Gap} h=${8} />${h1('Any Wave from Sines', 'أي موجة من sin و cos')}</div>
          ${talk('dev', 'This graph is made of flat lines and jumps. Sines are smooth curves. No way.', 'الرسمة دي خطوط مستقيمة وقفزات. والـ sin منحنى ناعم. مستحيل.')}
          ${talk('curve', 'Give me enough sines and I will build it. You only have to tell me <b>how much</b> of each.', 'اديني sin كفاية وأنا أبنيها. إنت بس قولي <b>كام</b> من كل واحدة.', true)}
          <${P}>${X('The plan: what is a period, what is the series, how to get the coefficients, then five waves solved in full.', 'الخطة: يعني إيه دورة، وشكل المتسلسلة، وإزاي تجيب المعاملات، وبعدين خمس موجات محلولين بالكامل.')}</${P}>
          ${hand('One question from here was worth 15 marks.', 'سؤال واحد من هنا كان بـ 15 درجة.')}`, t('Periodic functions', 'الدوال الدورية')),

        page(html`
          ${h2('Periodic functions', 'الدوال الدورية')}
          ${def('f(x) is <b>periodic with period p &gt; 0</b> if f(x) is defined for all real x, and' + texd`f(x+p)=f(x)` + 'for all x, where p is the <b>smallest</b> number with this property.', 'الدالة <b>periodic</b> (دورية) بدورة p موجبة لو معرّفة لكل x حقيقي، و' + texd`f(x+p)=f(x)` + 'لكل x، و p هي <b>أصغر</b> رقم يحقق ده.')}
          ${ex(t('Four facts from the slide', 'أربع معلومات من السلايد'), [t('<b>(1)</b> sin x and cos x have period 2π.', '<b>أولًا:</b> ' + tex`\sin x` + ' و ' + tex`\cos x` + ' دورتهم ' + b('2π') + '.'), t('<b>(2)</b> sin nx and cos nx have period ' + tex`\frac{2\pi}n` + '. So sin 4x repeats every ' + tex`\frac\pi2` + '.', '<b>ثانيًا:</b> ' + tex`\sin nx` + ' و ' + tex`\cos nx` + ' دورتهم ' + tex`\frac{2\pi}n` + '. يعني ' + tex`\sin4x` + ' كل ' + tex`\frac\pi2` + '.'), t('<b>(3)</b> We consider f(x) = 1 as periodic with <b>any</b> period.', '<b>ثالثًا:</b> الثابت ' + b('f(x) = 1') + ' بنعتبره دوري بـ <b>أي</b> دورة.'), t('<b>(4)</b> ' + tex`a_0+a_1\cos x+b_1\sin x+a_2\cos2x+b_2\sin2x` + ' has period 2π: every term repeats after 2π.', '<b>رابعًا:</b> المجموع ' + tex`a_0+a_1\cos x+b_1\sin x+a_2\cos2x+b_2\sin2x` + ' دورته ' + b('2π') + '، لأن كل حد بيرجع لنفسه بعدها.')], true)}
          ${hand('Fact 4 is the seed of the whole chapter.', 'المعلومة الرابعة هي بذرة الفصل كله.')}`),

        page(html`
          <${Svg} h=${126} label="sin x and cos x from 0 to 3 pi"><path className="g" d="M8 60H314M20 112V8" /><path className="c" d=${pth(Math.sin, 0, 9.42, x => 20 + 30 * x, y => 60 - 40 * y)} /><path className="l" d=${pth(Math.cos, 0, 9.42, x => 20 + 30 * x, y => 60 - 40 * y)} /><text x="114" y="80" textAnchor="middle">π</text><text x="208" y="80" textAnchor="middle">2π</text><text x="302" y="80" textAnchor="middle">3π</text><text x="70" y="16" className="b">sin x</text><text x="118" y="118" className="r">cos x</text></${Svg}>
          ${p('sin x is 0 at 0, π, 2π, 3π. cos x starts at 1 and is 0 at ' + tex`\frac\pi2,\frac{3\pi}2,\frac{5\pi}2` + '. Both go between −1 and 1.', 'الـ sin بصفر عند ' + b('0, π, 2π, 3π') + '. والـ cos بتبدأ من 1، وبصفر عند ' + tex`\frac\pi2,\frac{3\pi}2,\frac{5\pi}2` + '. والاتنين بين ' + b('−1') + ' و 1.')}
          ${box('exam', own('o-per', 4, /^Whatistheperiodofcos5x/), ours)}`),

        page(html`<${Fig} name="la-four-period" head=${t('How many fit in 2π?', 'كام دورة في 2π؟')} />`),

        page(html`
          ${h1('The Fourier series', 'متسلسلة Fourier')}
          ${def('Any continuous periodic function of period <b>2L</b> can be represented by the trigonometric series' + texd`f(x)=\frac{a_0}2+\sum_{n=1}^\infty\left(a_n\cos\frac{n\pi}Lx+b_n\sin\frac{n\pi}Lx\right)`, 'أي دالة دورية متصلة دورتها <b>' + b('2L') + '</b> نقدر نكتبها كده:' + texd`f(x)=\frac{a_0}2+\sum_{n=1}^\infty\left(a_n\cos\frac{n\pi}Lx+b_n\sin\frac{n\pi}Lx\right)`)}
          <${TB} head=${true} cols="1fr 1fr" rows=${[[t('period', 'الدورة'), 'L'], ['2', '1'], [t('interval ', 'الفترة ') + b('[−3, 3]'), '3'], ['2π', 'π']]} />
          ${watch('L is <b>half</b> of the period, not the period.', 'الـ L هي <b>نص</b> الدورة، مش الدورة كلها.')}`, t('The series', 'المتسلسلة')),

        page(html`
          ${h2('What about jumps?', 'طب والقفزات؟')}
          ${p('The series also works for any <b>piecewise continuous</b> function: a finite number of points of discontinuity in a period.', 'المتسلسلة شغالة كمان مع أي دالة <b>piecewise continuous</b>، يعني عدد نقط القفز في الدورة محدود.')}
          ${def('At a <b>jump discontinuity</b> c the series gives the average:' + texd`f(c)=\frac{f(c^+)+f(c^-)}2` + 'the right-hand limit and the left-hand limit, over 2.', 'عند نقطة <b>قفزة</b> c المتسلسلة بتدّي المتوسط:' + texd`f(c)=\frac{f(c^+)+f(c^-)}2` + 'يعني النهاية من اليمين زائد النهاية من الشمال، على 2.')}
          ${p('A jump from 0 to 1 gives ' + tex`\frac{0+1}2=\frac12` + '.', 'قفزة من 0 لـ 1 بتدّي ' + tex`\frac{0+1}2=\frac12` + '.')}`),

        page(html`${box('exam', own('o-L', [4, 2], /^Afunctionhasperiod8/, /^Atapointc,fjumps/), ours)}`),

        page(html`
          ${h1('The coefficients', 'المعاملات')}
          ${ex(t('For period 2L', 'لدورة ' + b('2L')), [texd`a_0=\frac1L\int_{-L}^Lf(x)\,dx`, texd`a_n=\frac1L\int_{-L}^Lf(x)\cos\frac{n\pi}Lx\,dx`, texd`b_n=\frac1L\int_{-L}^Lf(x)\sin\frac{n\pi}Lx\,dx`], true)}
          ${ex(t('For period 2π, put L = π', 'لدورة ' + b('2π') + '، حط ' + b('L = π')), [texd`f(x)=\frac{a_0}2+\sum_{n=1}^\infty(a_n\cos nx+b_n\sin nx)`, texd`a_0=\frac1\pi\int_{-\pi}^\pi f(x)\,dx`, texd`a_n=\frac1\pi\int_{-\pi}^\pi f(x)\cos nx\,dx`, texd`b_n=\frac1\pi\int_{-\pi}^\pi f(x)\sin nx\,dx`], true)}`, t('The coefficients', 'المعاملات')),

        page(html`${exam(rq('r-ser', 1, /^TheFourierseriesforcontinuousperiodicfunctionswithperiod2πis$/))}
          ${p('Asked in both older finals, word for word.', 'اتسأل في الفاينلين الأقدم بنفس الكلام.')}
          ${talk('dev', '<b>a</b> goes with <b>c</b>os and <b>b</b> with <b>s</b>in: alphabetical order. (Our trick.)', 'الـ <b>a</b> مع الـ <b>cos</b> والـ <b>b</b> مع الـ <b>sin</b>: بالترتيب الأبجدي. (حيلة من عندنا.)')}`),

        page(html`${exam(rq('r-ab', [2, 2], /^IntheFourierseriesthecoefficienta0is$/, /^IntheFourierseriesthecoefficientbnis$/))}`),

        page(html`<${Fig} name="la-four-area" head=${t('Green minus red', 'الأخضر ناقص الأحمر')} />`),

        page(html`
          ${watch('The first term of the series is ' + tex`\frac{a_0}2` + ', <b>not</b> ' + tex`a_0` + '. It is the <b>average value</b> of f over one period.', 'أول حد في المتسلسلة ' + tex`\frac{a_0}2` + ' <b>مش</b> ' + tex`a_0` + '. وهو <b>متوسط</b> الدالة على دورة كاملة.')}
          ${ex(t('Harmonic analysis', 'الـ harmonic analysis'), [t('The computation and study of Fourier series. It <b>breaks up</b> an arbitrary periodic function into simple terms that can be plugged in, <b>solved individually</b>, and then <b>recombined</b> to get the solution of the original problem, or an approximation to it, to whatever accuracy is desired or practical.', 'ده اسم حساب ودراسة متسلسلات Fourier. فايدته: <b>نكسر</b> أي دالة دورية لحدود بسيطة، <b>نحل كل حد لوحده</b>، وبعدين <b>نجمعهم تاني</b> فنوصل لحل المسألة الأصلية، أو لتقريب ليه بالدقة اللي عايزينها.')], true)}
          ${box('exam', own('o-tf', 2, /^TrueorFalse:inaFourierseries/), ours)}`),

        page(html`
          ${h1('Your toolbox', 'شنطة العدة')}
          ${def('For every integer n = 0, 1, 2, ...:' + texd`\sin n\pi=0,\qquad\cos n\pi=(-1)^n`, 'لأي n صحيح من أول الصفر:' + texd`\sin n\pi=0,\qquad\cos n\pi=(-1)^n`)}
          <${TB} head=${true} cols="1.3fr 1fr 1fr" rows=${[['', t('n even', 'لو n زوجي'), t('n odd', 'لو n فردي')], [tex`\cos n\pi`, '1', b('−1')], [tex`1-\cos n\pi`, '0', '2'], [tex`(-1)^{n+1}`, b('−1'), '1']]} />
          ${ex(t('Integrals', 'التكاملات'), [texd`\int\cos nx\,dx=\frac{\sin nx}n`, texd`\int\sin nx\,dx=-\frac{\cos nx}n`], true)}
          ${p('Also ' + tex`-(-1)^n=(-1)^{n+1}` + '. Never forget to <b>divide by n</b>.', 'وكمان ' + tex`-(-1)^n=(-1)^{n+1}` + '. وأوعى تنسى <b>القسمة على n</b>.')}`, t('Values and integrals', 'القيم والتكاملات')),

        page(html`
          ${ex(t('By parts', 'بالتجزئة'), [texd`\int x\cos nx\,dx=\frac{x\sin nx}n+\frac{\cos nx}{n^2}`, texd`\int x\sin nx\,dx=-\frac{x\cos nx}n+\frac{\sin nx}{n^2}`], true)}
          ${watch('Always find ' + tex`a_0` + ' <b>alone</b>. The formula for ' + tex`a_n` + ' has n in the denominator: you cannot put n = 0 in it.', 'احسب ' + tex`a_0` + ' <b>لوحدها</b> دايمًا. ناتج ' + tex`a_n` + ' فيه n في المقام، ومش هينفع تعوض بصفر.')}`),

        page(html`
          ${box('pencil', html`${S('Even n, odd n: what is each one? (Ours.)', 'كل واحد من دول بكام؟ (من عندنا.)')}<${Sort} id="s-cos" bins=${[['0', t('zero', 'صفر')], ['1', t('one', 'واحد')], ['−1', t('minus one', 'سالب واحد')], ['2', t('two', 'اتنين')]]} items=${[[tex`\cos4\pi`, 1], [tex`\sin7\pi`, 0], [tex`\cos5\pi`, 2], [tex`1-\cos3\pi`, 3], [tex`1-\cos2\pi`, 0], [tex`(-1)^{3+1}`, 1]]} />`)}`),

        page(html`
          ${h1('Example 1: the square wave', 'مثال 1: الموجة المربعة')}
          ${ex(null, [texd`f(x)=\begin{cases}0&-\pi\le x<0\\1&0\le x<\pi\end{cases}`, t('and ' + tex`f(x+2\pi)=f(x)` + '. Period 2π, so L = π.', 'و ' + tex`f(x+2\pi)=f(x)` + '. الدورة ' + b('2π') + ' يبقى ' + b('L = π') + '.')], true)}
          <${Wave} f=${x => x >= 0 ? 1 : 0} l=${Math.PI} lo=${0} hi=${1.15} ticks=${[[-Math.PI, '−π'], [0, '0'], [Math.PI, 'π']]} label="The square wave: 0, then 1, repeated" />
          ${p('1 on (0, π), 0 on (π, 2π), and so on: jumps at every multiple of π.', 'الدالة 1 من صفر لـ π، وبعدين صفر لحد ' + b('2π') + '، وهكذا. والقفزات عند كل مضاعفات π.')}
          ${ex(tex`a_0`, [texd`a_0=\frac1\pi\int_{-\pi}^00\,dx+\frac1\pi\int_0^\pi1\,dx`, texd`=0+\frac1\pi(\pi)=1`], true)}`, t('Example 1', 'مثال 1')),

        page(html`
          ${ex(t(tex`a_n` + ': all zero', 'المعامل ' + tex`a_n` + ': كله أصفار'), [texd`a_n=\frac1\pi\int_0^\pi\cos nx\,dx=\frac1\pi\left[\frac{\sin nx}n\right]_0^\pi`, texd`=\frac1{n\pi}(\sin n\pi-\sin0)=0`], true)}
          ${ex(t(tex`b_n` + ': only odd n', 'المعامل ' + tex`b_n` + ': الفردي بس'), [texd`b_n=\frac1\pi\int_0^\pi\sin nx\,dx=-\frac1\pi\left[\frac{\cos nx}n\right]_0^\pi`, texd`=-\frac1{n\pi}(\cos n\pi-\cos0)`, t('0 if n is even, ' + tex`\frac2{n\pi}` + ' if n is odd.', 'صفر لو n زوجي، و ' + tex`\frac2{n\pi}` + ' لو n فردي.')], true)}
          ${p('‡ One line of the slide writes sin x dx; it must be sin nx dx.', '‡ سطر في السلايد كاتب ' + tex`\sin x\,dx` + ' والصح ' + tex`\sin nx\,dx` + '.')}
          ${hand('−cos 0 = −1, and minus that is +1. The favourite slip!', 'خد بالك من cos 0: قيمتها 1، والسالب قدامها بيتقلب.', true)}`),

        page(html`
          ${h2('Write the series', 'اكتب المتسلسلة')}
          ${ex(null, [texd`f(x)=\frac12+\frac2\pi\sin x+\frac2{3\pi}\sin3x`, texd`+\frac2{5\pi}\sin5x+\frac2{7\pi}\sin7x+\dots`, t('Odd integers are n = 2k − 1, so in sigma notation:', 'الأعداد الفردية هي ' + tex`n=2k-1` + '، يبقى بالـ sigma:'), texd`\frac12+\sum_{k=1}^\infty\frac2{(2k-1)\pi}\sin(2k-1)x`], true)}
          ${p('‡ The slide begins with ' + tex`a_0` + ', but by its own definition the first term is ' + tex`\frac{a_0}2=\frac12` + '. The value ½ on the slide is right.', '‡ السلايد بادئة بـ ' + tex`a_0` + '، بس حسب تعريفها أول حد ' + tex`\frac{a_0}2=\frac12` + '. الرقم نص اللي في السلايد صح.')}
          ${p('At the jumps x = 0, ±π, ±2π, ... all the sines are 0, and the series gives ½: the average of 0 and 1.', 'عند القفزات ' + b('0, ±π, ±2π') + ' كل الـ sin بأصفار، فالمتسلسلة بتدّي نص: متوسط 0 و 1.')}
          ${hand('Quick check ‡: f is 1 half of the time. Average ½.', 'مراجعة سريعة ‡: الدالة 1 نص الوقت، يبقى المتوسط نص.')}`),

        page(html`<${Fig} name="la-four-build" head=${t('Build the wave', 'ابني الموجة')} />`),

        page(html`${exam(wq('w-1', 'Final 2021/22', t('Find the Fourier coefficients and Fourier series of the function: 0 on ' + tex`[-\pi,0)` + ' and 1 on ' + tex`[0,\pi)` + '. (15 marks)', 'هات معاملات ومتسلسلة Fourier للدالة: صفر على ' + tex`[-\pi,0)` + ' و 1 على ' + tex`[0,\pi)` + '. (15 درجة)'), [t('L = π.', 'هنا ' + b('L = π') + '.'), texd`a_0=\frac1\pi\int_0^\pi1\,dx=1`, texd`a_n=\frac1\pi\left[\frac{\sin nx}n\right]_0^\pi=0`, texd`b_n=-\frac1{n\pi}\left[\cos nx\right]_0^\pi=\frac{1-(-1)^n}{n\pi}`, t('0 for even n, ' + tex`\frac2{n\pi}` + ' for odd n.', 'صفر مع الزوجي، و ' + tex`\frac2{n\pi}` + ' مع الفردي.'), texd`f(x)=\frac12+\sum_{k=1}^\infty\frac2{(2k-1)\pi}\sin(2k-1)x`]))}`),

        page(html`${exam(rq('r-sq', 1, /^InthesquarewaveofExample1/), fromLec)}`),

        page(html`${box('exam', own('o-pm', 4, /^Forf\(x\)=−1on/), ours)}`),

        page(html`
          ${h1('Example 2: the triangular wave', 'مثال 2: الموجة المثلثية')}
          ${p(tex`f(x)=|x|` + ' for ' + tex`-1\le x\le1` + ', and ' + tex`f(x+2)=f(x)` + '. The period is 2, so <b>L = 1</b>.', 'الدالة ' + tex`f(x)=|x|` + ' لما ' + tex`-1\le x\le1` + '، و ' + tex`f(x+2)=f(x)` + '. الدورة 2 يبقى <b>' + b('L = 1') + '</b>.')}
          <${Wave} f=${x => Math.abs(x)} l=${1} lo=${0} hi=${1.15} ticks=${[[-1, '−1'], [0, '0'], [1, '1']]} label="The triangular wave" />
          ${p('A zigzag: 0 at the even integers and 1 at the odd integers.', 'زجزاج: صفر عند الأعداد الزوجية، و 1 عند الفردية.')}
          ${ex(tex`a_0`, [texd`a_0=\int_{-1}^1|x|dx=\int_{-1}^0(-x)dx+\int_0^1x\,dx`, texd`=\frac12+\frac12=1`], true)}
          ${hand('Two formulas? Split the integral at 0.', 'قانونين؟ اقسم التكامل عند الصفر.')}`, t('Example 2', 'مثال 2')),

        page(html`
          ${ex(t(tex`a_n` + ': ' + tex`|x|\cos(n\pi x)` + ' is even, so take twice the half', 'المعامل ' + tex`a_n` + ': الدالة ' + tex`|x|\cos(n\pi x)` + ' زوجية، فخد ضعف النص'), [texd`a_n=2\int_0^1x\cos(n\pi x)\,dx`, t('By parts, u = x and dv = cos(nπx) dx:', 'بالتجزئة، ' + b('u = x') + ' و ' + b('dv = cos(nπx) dx') + ':'), texd`=2\left[\frac x{n\pi}\sin(n\pi x)\right]_0^1`, texd`-\frac2{n\pi}\int_0^1\sin(n\pi x)dx`, texd`=0+\frac2{n^2\pi^2}(\cos n\pi-1)`, t('0 if n is even, ' + tex`-\frac4{n^2\pi^2}` + ' if n is odd.', 'صفر لو n زوجي، و ' + tex`-\frac4{n^2\pi^2}` + ' لو فردي.')], true)}
          ${ex(t(tex`b_n` + ': ' + tex`|x|\sin(n\pi x)` + ' is odd', 'المعامل ' + tex`b_n` + ': الدالة ' + tex`|x|\sin(n\pi x)` + ' فردية'), [texd`b_n=\int_{-1}^1|x|\sin(n\pi x)dx=0`], true)}`),

        page(html`
          ${ex(t('The series', 'المتسلسلة'), [texd`\frac12-\frac4{\pi^2}\cos\pi x-\frac4{9\pi^2}\cos3\pi x-\frac4{25\pi^2}\cos5\pi x-\dots`, texd`=\frac12-\sum_{k=1}^\infty\frac{4\cos((2k-1)\pi x)}{(2k-1)^2\pi^2}`], true)}
          ${p('‡ The slide writes n = 1 under this sum; the letter must be k.', '‡ السلايد كاتبة n تحت الـ sigma، والصح k.')}
          ${ex(t('For which x is f(x) equal to the sum of its series?', 'عند أنهي x الدالة بتساوي مجموع المتسلسلة؟'), [t('The wave is <b>continuous everywhere</b>, so by the <b>Fourier Convergence Theorem</b> they are equal <b>for all x</b>.', 'الموجة <b>متصلة في كل مكان</b>، يبقى حسب الـ <b>Fourier Convergence Theorem</b> بيتساووا <b>لكل x</b>.')], true)}
          ${talk('lens', 'No jump, no exception. With a jump you must name the points.', 'مفيش قفزة يبقى مفيش استثناء. لو فيه قفزة لازم تقول النقط.')}`),

        page(html`${exam(rq('r-tri', [4, 1], /^Whatisthecoefficienta0ofthetriangularwave/, /^Forwhichvaluesofxisthetriangularwave/), fromLec)}`),

        page(html`
          ${h1('A surprise: π²/8', 'مفاجأة: ' + b('π²/8'))}
          ${p('The slide asks: use Example 2 to prove that', 'السلايد طالبة نستخدم مثال 2 ونثبت إن')}
          ${ex(null, [texd`1+\frac1{3^2}+\frac1{5^2}+\dots=\frac{\pi^2}8`])}
          ${ex(t('Put x = 0 in the series of |x|', 'عوّض بـ ' + b('x = 0') + ' في متسلسلة ' + b('|x|')), [texd`|x|=\frac12-\sum_{k=1}^\infty\frac{4\cos[(2k-1)\pi x]}{(2k-1)^2\pi^2}`, t('Every cosine becomes 1, and |0| = 0:', 'كل cos بقت 1، والدالة عند الصفر بصفر:'), texd`0=\frac12-\frac4{\pi^2}\sum_{k=1}^\infty\frac1{(2k-1)^2}`, texd`\sum_{k=1}^\infty\frac1{(2k-1)^2}=\frac12\cdot\frac{\pi^2}4=\frac{\pi^2}8`], true)}
          ${p('<b>The idea:</b> choose x so that every cosine or sine becomes a simple number. Then the series gives the sum of a number series.', '<b>الفكرة:</b> اختار x تخلي كل cos أو sin رقم بسيط، فالمتسلسلة تديك مجموع متسلسلة أرقام.')}`, t('A number series', 'متسلسلة أرقام')),

        page(html`<${Fig} name="la-four-pi" head=${t('Climb to the line', 'اطلع لحد الخط')} />`),

        page(html`
          ${h1('Even and odd (book)', 'زوجية وفردية (الكتاب)')}
          ${ex(t('Even: symmetric about the y-axis', 'زوجية (even): متماثلة حوالين محور y'), [texd`f(-x)=f(x)`, t('Examples: ' + tex`x^2,\ \cos x,\ 5x^6,\ 2\sin^2x` + '.', 'أمثلة: ' + tex`x^2,\ \cos x,\ 5x^6,\ 2\sin^2x` + '.')], true)}
          ${ex(t('Odd: symmetric about the origin', 'فردية (odd): متماثلة حوالين نقطة الأصل'), [texd`f(-x)=-f(x)`, t('Examples: ' + tex`x,\ x^3,\ \sin x,\ 5x^7-2\sin^3x` + '.', 'أمثلة: ' + tex`x,\ x^3,\ \sin x,\ 5x^7-2\sin^3x` + '.')], true)}
          ${p('‡ The book prints "2sin2x" as even: the power was lost. sin 2x itself is odd.', '‡ الكتاب طابع ' + b('2sin2x') + ' على إنها زوجية: الأس ضاع. ' + tex`\sin2x` + ' نفسها فردية.')}
          ${watch('Many functions are <b>neither</b>, like the 0 and 1 square wave. Then calculate all three coefficients.', 'فيه دوال كتير <b>لا زوجية ولا فردية</b>، زي موجة الصفر والواحد. ساعتها احسب التلات معاملات.')}`, t('Even and odd', 'زوجية وفردية')),

        page(html`<${Fig} name="la-four-even" head=${t('Test it', 'جرّب')} />`),

        page(html`
          ${h2('Why it saves you work', 'ليه بتوفر عليك')}
          ${ex(t('Integrals from −L to L', 'التكامل من ' + b('−L') + ' لـ L'), [t('f even: ' + texd`\int_{-L}^Lf(x)dx=2\int_0^Lf(x)dx`, 'لو زوجية: ' + texd`\int_{-L}^Lf(x)dx=2\int_0^Lf(x)dx`), t('f odd: ' + texd`\int_{-L}^Lf(x)dx=0`, 'لو فردية: ' + texd`\int_{-L}^Lf(x)dx=0`)], true)}
          <${TB} head=${true} cols="1.4fr 1fr" rows=${[[t('product ‡', 'الضرب ‡'), t('is', 'يطلع')], [t('even × even', 'زوجي في زوجي'), t('even', 'زوجي')], [t('odd × odd', 'فردي في فردي'), t('even', 'زوجي')], [t('even × odd', 'زوجي في فردي'), t('<b>odd</b>', '<b>فردي</b>')]]} />
          ${p('So for an <b>even</b> f: f · sin is odd, and ' + tex`b_n=0` + '. For an <b>odd</b> f: f · cos is odd, and ' + tex`a_n=0` + '.', 'يعني لو f <b>زوجية</b>: ضربها في sin فردي، يبقى ' + tex`b_n=0` + '. ولو <b>فردية</b>: ضربها في cos فردي، يبقى ' + tex`a_n=0` + '.')}`),

        page(html`
          ${box('pencil', html`${S('Even, odd or neither? (Ours, from the rules above.)', 'زوجية ولا فردية ولا الاتنين لأ؟ (من عندنا على نفس القواعد.)')}<${Sort} id="s-eo" bins=${[[t('E', 'زوج'), t('even', 'زوجية')], [t('O', 'فرد'), t('odd', 'فردية')], [t('N', 'لأ'), t('neither', 'لا دي ولا دي')]]} items=${[[tex`|x|`, 0], [tex`x\cos nx`, 1], [tex`x\sin nx`, 0], [tex`x^2\sin nx`, 1], [tex`x+1`, 2], [tex`5x^6`, 0]]} />`)}`),

        page(html`${box('exam', own('o-odd', 4, /^Whichofthesefunctionsisodd/), ours)}`),

        page(html`
          ${h1('Cosine series, sine series', 'متسلسلة cosine ومتسلسلة sine')}
          ${ex(t('f even, period 2L: all ' + tex`b_n=0` + ', only cosines', 'لو f زوجية: كل ' + tex`b_n=0` + '، و cos بس'), [texd`f(x)=\frac{a_0}2+\sum_{n=1}^\infty a_n\cos\frac{n\pi}Lx`, texd`a_0=\frac2L\int_0^Lf(x)\,dx`, texd`a_n=\frac2L\int_0^Lf(x)\cos\frac{n\pi}Lx\,dx`], true)}
          ${ex(t('f odd, period 2L: all ' + tex`a_n=0` + ' and ' + tex`a_0=0` + ', only sines', 'لو f فردية: كل ' + tex`a_n=0` + ' و ' + tex`a_0=0` + '، و sin بس'), [texd`f(x)=\sum_{n=1}^\infty b_n\sin\frac{n\pi}Lx`, texd`b_n=\frac2L\int_0^Lf(x)\sin\frac{n\pi}Lx\,dx`], true)}
          ${watch(tex`\frac2L` + ' goes with <b>0 to L</b>. Never with −L to L.', 'الـ ' + tex`\frac2L` + ' مع الحدود <b>من 0 لـ L</b> بس. مش من ' + b('−L') + ' لـ L.')}`, t('Cosine and sine series', 'متسلسلة cosine و sine')),

        page(html`${box('exam', own('o-ev', [1, 4], /^Iffisevenwithperiod2L/, /^Whatisa0forf\(x\)=x²/), ours)}`),

        page(html`
          ${h1('The sawtooth, period 2 (book)', 'سن المنشار بدورة 2 (الكتاب)')}
          ${p(tex`f(t)=t` + ' for ' + tex`-1\le t\le1` + ', ' + tex`f(t+2)=f(t)` + '. So L = 1.', 'الدالة ' + tex`f(t)=t` + ' لما ' + tex`-1\le t\le1` + '، و ' + tex`f(t+2)=f(t)` + '. يبقى ' + b('L = 1') + '.')}
          <${Wave} f=${x => x} l=${1} k=${3} lo=${-1.1} hi=${1.1} h=${104} ticks=${[[-3, '−3'], [-1, '−1'], [1, '1'], [3, '3']]} label="The sawtooth from -3 to 3" />
          ${p('It rises in a straight line from −1 to 1, then drops back to −1 at t = ±1, ±3.', 'بتطلع في خط مستقيم من ' + b('−1') + ' لـ 1، وبعدين بتقع لـ ' + b('−1') + ' عند ' + b('±1, ±3') + '.')}
          ${ex(t('Odd, so these are expected', 'فردية، فده متوقع'), [texd`a_0=\int_{-1}^1t\,dt=\left[\frac{t^2}2\right]_{-1}^1=0`, texd`a_n=\int_{-1}^1t\cos n\pi t\,dt=0`], true)}`, t('Sawtooth waves', 'سن المنشار')),

        page(html`
          ${ex(tex`b_n`, [texd`b_n=\int_{-1}^1t\sin n\pi t\,dt`, texd`=\left[-\frac{t\cos n\pi t}{n\pi}\right]_{-1}^1+\left[\frac{\sin n\pi t}{n^2\pi^2}\right]_{-1}^1`, texd`=-\frac{2\cos n\pi}{n\pi}=\frac{2(-1)^{n+1}}{n\pi}`], true)}
          ${ex(t('The series: <b>every</b> n, signs + − + −', 'المتسلسلة: <b>كل</b> n، والإشارات ' + b('+ − + −')), [texd`f(t)=\sum_{n=1}^\infty\frac{2(-1)^{n+1}}{n\pi}\sin n\pi t`, texd`=\frac2\pi\sin\pi t-\frac2{2\pi}\sin2\pi t+\frac2{3\pi}\sin3\pi t-\dots`], true)}`),

        page(html`${exam(rq('r-saw', 4, /^Forf\(t\)=t,/), fromBook)}`),

        page(html`
          ${h2('The sawtooth, period 2π (example 3)', 'سن المنشار بدورة ' + b('2π') + ' (مثال 3)')}
          ${p(tex`f(x)=x` + ' for ' + tex`-\pi<x\le\pi` + ', ' + tex`f(x+2\pi)=f(x)` + '. (The book loses the minus before the first π ‡.) f is odd: all ' + tex`a_n=0` + '.', 'الدالة ' + tex`f(x)=x` + ' لما ' + tex`-\pi<x\le\pi` + '. (الكتاب ضايع منه السالب قبل أول π ‡.) فردية يبقى كل ' + tex`a_n=0` + '.')}
          ${ex(tex`b_n`, [texd`b_n=\frac2\pi\int_0^\pi x\sin nx\,dx=-\frac2n\cos n\pi`, texd`=(-1)^{n+1}\frac2n`], true)}
          ${ex(t('The series', 'المتسلسلة'), [texd`2\left[\sin x-\frac12\sin2x+\frac13\sin3x-\dots\right]`], true)}
          ${ex(t('For which x is f(x) equal to the sum?', 'عند أنهي x بيتساووا؟'), [t('For all x <b>except x = ±π, ±3π, ±5π, ...</b>, the jumps. There the series gives ' + tex`\frac{\pi+(-\pi)}2=0` + '.', 'لكل x <b>ما عدا ' + b('±π, ±3π, ±5π') + '</b> وهكذا، ودي نقط القفز. هناك المتسلسلة بتدّي ' + tex`\frac{\pi+(-\pi)}2=0` + '.')], true)}`),

        page(html`<${Fig} name="la-four-terms" head=${t('One sine at a time', 'موجة ورا موجة')} />`),

        page(html`
          ${h2('The long way (example 4)', 'الطريق الطويل (مثال 4)')}
          ${p('The same function with the <b>full formulas</b>, on [−π, π]. (The book prints infinity signs ‡.)', 'نفس الدالة بس <b>بالقوانين الكاملة</b> على ' + b('[−π, π]') + '. (الكتاب طابعها مالانهاية بالغلط ‡.)')}
          ${ex(null, [texd`a_n=\left[\frac{\cos nx}{n^2\pi}+\frac{x\sin nx}{n\pi}\right]_{-\pi}^\pi=0`, texd`b_n=\left[\frac{\sin nx}{n^2\pi}-\frac{x\cos nx}{n\pi}\right]_{-\pi}^\pi`, texd`=\frac2n(-1)^{n+1}`], true)}
          ${ex(t('Its series', 'المتسلسلة'), [texd`2\sin x-\sin2x+\tfrac23\sin3x-\tfrac12\sin4x+\tfrac25\sin5x-\dots`], true)}
          ${p('The constant term and the cosine coefficients are all zero: only sine terms. The same answer as example 3, with twice the work.', 'الثابت ومعاملات الـ cos كلهم أصفار: sin بس. نفس ناتج مثال 3، بس بضعف الشغل.')}
          ${talk('dev', 'So I test even or odd <b>first</b>.', 'يعني أول حاجة أعملها: زوجية ولا فردية؟')}`),

        page(html`${exam(rq('r-sawx', 1, /^Forthesawtoothfunctionf\(x\)=x/), fromBook)}`),

        page(html`
          ${h1('Neither even nor odd (example 5)', 'لا زوجية ولا فردية (مثال 5)')}
          ${ex(null, [texd`f(x)=\begin{cases}0&-3\le x\le0\\x&0\le x\le3\end{cases}`, t('Here <b>L = 3</b>, and we need all the coefficients.', 'هنا <b>' + b('L = 3') + '</b>، ومحتاجين كل المعاملات.')], true)}
          <${Svg} h=${84} label="0 up to x = 0, then the line y = x up to 3"><path className="g" d="M20 62H300M160 74V6" /><path className="c" d="M46 62H160L274 14" /><text x="46" y="80" textAnchor="middle">−3</text><text x="274" y="80" textAnchor="middle">3</text><text x="284" y="16">3</text></${Svg}>
          ${ex(tex`a_0`, [texd`a_0=\frac13\int_0^3x\,dx=\frac13\cdot\frac92=\frac32`], true)}
          ${ex(tex`a_n`, [texd`\left[\frac3{n^2\pi^2}\cos\frac{n\pi x}3+\frac x{n\pi}\sin\frac{n\pi x}3\right]_0^3`, texd`a_n=\frac3{n^2\pi^2}\left[(-1)^n-1\right]`], true)}`, t('A function on [−3, 3]', 'دالة على ' + b('[−3, 3]'))),

        page(html`
          ${ex(tex`b_n`, [texd`b_n=\frac13\int_0^3x\sin\frac{n\pi x}3dx`, texd`=\left[\frac3{n^2\pi^2}\sin\frac{n\pi x}3-\frac x{n\pi}\cos\frac{n\pi x}3\right]_0^3`, texd`=\frac3{n\pi}(-1)^{n+1}`], true)}
          ${ex(t('The series on [−3, 3]', 'المتسلسلة على ' + b('[−3, 3]')), [texd`f(x)=\frac34+\sum_{n=1}^\infty\left[\frac{3[(-1)^n-1]}{n^2\pi^2}\cos\frac{n\pi x}3\right.`, texd`\left.+\frac{3(-1)^{n+1}}{n\pi}\sin\frac{n\pi x}3\right]`], true)}
          ${p('The integral of ' + tex`a_n` + ' was ' + tex`\frac13\int_0^3x\cos\frac{n\pi x}3dx` + '. From −3 to 0 the function is 0 and adds nothing.', 'تكامل ' + tex`a_n` + ' كان ' + tex`\frac13\int_0^3x\cos\frac{n\pi x}3dx` + '. ومن ' + b('−3') + ' لـ 0 الدالة صفر فمش بتضيف حاجة.')}`),

        page(html`${exam(rq('r-ex5', 4, /^Forf\(x\)=0on\[−3,0\]/), fromBook)}
          ${hand('Its first term is a₀/2, and a₀ was 3/2.', 'أول حد نص a₀، و a₀ كانت 3 على 2.')}`),

        page(html`
          ${h1('Six steps for any question', 'ست خطوات لأي سؤال')}
          <${OL} items=${A ? ['هات الدورة، ومنها ' + b('L') + '.', 'الدالة زوجية ولا فردية ولا الاتنين لأ؟', 'احسب ' + tex`a_0` + ' <b>لوحدها</b>.', 'احسب ' + tex`a_n` + ' و ' + tex`b_n` + '، وعوّض ' + tex`\sin n\pi=0` + ' و ' + tex`\cos n\pi=(-1)^n` + '.', 'افصل n الزوجي عن الفردي لو محتاج.', 'اكتب المتسلسلة وابدأ بـ ' + tex`\frac{a_0}2` + '.'] : ['Find the period and L.', 'Is f even, odd or neither?', 'Calculate ' + tex`a_0` + ' <b>alone</b>.', 'Calculate ' + tex`a_n` + ' and ' + tex`b_n` + ', and use ' + tex`\sin n\pi=0` + ', ' + tex`\cos n\pi=(-1)^n` + '.', 'Separate even n and odd n if needed.', 'Write the series, starting with ' + tex`\frac{a_0}2` + '.']} />
          ${watch('<b>The four usual mistakes:</b> ' + tex`a_0` + ' instead of ' + tex`\frac{a_0}2` + '; L as the whole period; no division by n; losing the −(−1) from cos 0.', '<b>الأربع غلطات المشهورة:</b> تكتب ' + tex`a_0` + ' بدل ' + tex`\frac{a_0}2` + '، أو تاخد L الدورة كلها، أو تنسى القسمة على n، أو تضيّع إشارة cos عند الصفر.')}
          ${p('Two formulas for f? Split every integral where the formula changes.', 'الدالة بقانونين؟ اقسم كل تكامل عند النقطة اللي القانون بيتغير فيها.')}`, t('How to solve any question', 'إزاي تحل أي سؤال')),

        page(html`
          ${h2('All five waves on one page', 'الخمس موجات في صفحة')}
          <${TB} head=${true} cols="1.25fr .5fr .45fr 1.15fr 1fr" rows=${[[t('f', 'الدالة'), t('period', 'الدورة'), 'a₀', 'aₙ', 'bₙ'], [t('0 then 1', '0 وبعدين 1'), '2π', '1', '0', tex`\frac2{n\pi}` + t(' odd n', ' للفردي')], [t('|x| on [−1, 1]', 'دالة ' + b('|x|') + ' على ' + b('[−1, 1]')), '2', '1', tex`-\frac4{n^2\pi^2}` + t(' odd n', ' للفردي'), '0'], [t('t on [−1, 1]', 'دالة ' + b('t') + ' على ' + b('[−1, 1]')), '2', '0', '0', tex`\frac{2(-1)^{n+1}}{n\pi}`], [t('x on [−π, π]', 'دالة ' + b('x') + ' على ' + b('[−π, π]')), '2π', '0', '0', tex`\frac{2(-1)^{n+1}}n`], [t('0 then x, [−3, 3]', '0 وبعدين x على ' + b('[−3, 3]')), '6', tex`\frac32`, tex`\frac{3[(-1)^n-1]}{n^2\pi^2}`, tex`\frac{3(-1)^{n+1}}{n\pi}`]]} />
          ${p('Look: even has only <b>a</b>, odd has only <b>b</b>, for the others calculate everything.', 'بص: الزوجية ليها <b>a</b> بس، والفردية ليها <b>b</b> بس، والباقي لازم تحسبه كله.')}`),

        page(html`
          <${Fireside} sub=${t('Tonight: Cosine and Sine. (Our own dialogue.)', 'الليلة: الـ cos والـ sin. (حوار من عندنا.)')} />
          <${Chat} names=${['cos', 'sin']} lines=${A ? [
            [0, 'أنا مراية: نفسي على يمين الصفر وشماله. الدوال الزوجية بتناديني أنا.'], [1, 'وأنا بتقلب عند الصفر. الدوال الفردية بتاعتي.'],
            [0, 'المثلثات كلها شغلي. ومعايا الثابت كمان.'], [1, 'وسن المنشار كله شغلي، ومن غير ثابت.'],
            [0, 'وموجة الصفر والواحد؟'], [1, 'دي لا زوجية ولا فردية، ومع ذلك طلعت بـ sin بس وثابت.'],
            [0, 'علشان كده لازم يحسبوا، مش يخمنوا.'], [1, 'ولو قلنا ' + b('[−3, 3]') + '، محتاجين بعض إحنا الاتنين.']
          ] : [
            [0, 'I am a mirror: the same on both sides of 0. Even functions call me.'], [1, 'I turn over at 0. Odd functions are mine.'],
            [0, 'The triangular wave is all my work. With a constant.'], [1, 'The sawtooth is all mine, with no constant.'],
            [0, 'And the 0 and 1 wave?'], [1, 'Neither even nor odd, and yet it came out with a constant and only me.'],
            [0, 'That is why they must calculate, not guess.'], [1, 'And on [−3, 3] they needed us both.']
          ]} />`),

        page(html`
          <${Dumb} qa=${A ? [['ليه الموجة المربعة طلع كل ' + tex`a_n=0` + ' وهي مش فردية؟', 'لأن لو نزّلتها نص بقت فردية: ' + b('−½') + ' وبعدين ' + b('½') + '. فالـ cos مالهاش مكان، والثابت بس هو اللي بيفرق ‡.'], ['لازم أكتب الـ sigma؟', 'اكتب أول كام حد والـ sigma. الاتنين موجودين في حل المحاضرة.']] : [['Why does the square wave have all ' + tex`a_n=0` + ' when it is not odd?', 'Because moved down by ½ it becomes odd: −½, then ½. So there is no place for cosines, only the constant differs ‡.'], ['Do I have to write the sigma?', 'Write the first terms and the sigma. The lecture\'s solution has both.']]} />
          ${ex(t('What the doctors asked', 'الدكاترة سألوا في إيه'), [t('<b>Written, 15 marks:</b> the square wave, coefficients and series (2021/22).', '<b>مقالي بـ 15:</b> الموجة المربعة، المعاملات والمتسلسلة (' + b('2021/22') + ').'), t('<b>Choice:</b> the series for period 2π (2021/22 and 2022/23), the formulas of ' + tex`a_0` + ' and ' + tex`b_n` + ' (2022/23).', '<b>اختياري:</b> المتسلسلة لدورة ' + b('2π') + ' (في السنتين)، وقانون ' + tex`a_0` + ' وقانون ' + tex`b_n` + ' (' + b('2022/23') + ').'), t('Finals 2023/24 and 2025/26: nothing.', 'فاينل ' + b('2023/24') + ' و ' + b('2025/26') + ': ولا سؤال.')], true)}`, t('Exam corner', 'ركن الامتحان')),

        page(html`
          <${Bullets} items=${A ? [
            'الدورة: أصغر p موجبة بتخلي ' + tex`f(x+p)=f(x)` + '.', 'دورة ' + tex`\sin nx` + ' هي ' + tex`\frac{2\pi}n` + '.', 'الـ L هي <b>نص</b> الدورة.', 'أول حد ' + tex`\frac{a_0}2` + '، وهو <b>متوسط</b> الدالة.', 'الـ a مع cos، والـ b مع sin.', 'القيم: ' + tex`\sin n\pi=0` + ' و ' + tex`\cos n\pi=(-1)^n` + '.', 'لو <b>زوجية</b>: cos بس. لو <b>فردية</b>: sin بس.', 'الـ ' + tex`\frac2L` + ' مع الحدود من 0 لـ L.', 'عند القفزة: <b>متوسط الطرفين</b>.', 'الموجة المربعة: ' + tex`\frac12+\frac2\pi\sin x+\frac2{3\pi}\sin3x+\dots`
          ] : [
            'Period: the smallest p &gt; 0 with ' + tex`f(x+p)=f(x)` + '.', 'sin nx has period ' + tex`\frac{2\pi}n` + '.', 'L is <b>half</b> of the period.', 'The first term is ' + tex`\frac{a_0}2` + ', the <b>average</b> of f.', 'a with cos, b with sin.', tex`\sin n\pi=0` + ' and ' + tex`\cos n\pi=(-1)^n` + '.', '<b>Even</b>: only cosines. <b>Odd</b>: only sines.', tex`\frac2L` + ' goes with 0 to L.', 'At a jump: the <b>average of the two sides</b>.', 'Square wave: ' + tex`\frac12+\frac2\pi\sin x+\frac2{3\pi}\sin3x+\dots`
          ]} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            ${h1('Now you can write the recipe', 'دلوقتي تعرف تكتب الوصفة')}
            <${P}>${t('Flat lines, jumps and zigzags: all of them from waves.', 'خطوط وقفزات وزجزاج: كله من موجات.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [10], t: Date.now() } }}>${t('Take the Lecture 10 quiz', 'حل كويز المحاضرة 10')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 10, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 10, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((q, i, all) => i === all.length - 1 ? Object.assign(q, { center: true }) : q);
    }
  };
})();
