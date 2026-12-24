// Head First chapter for Numerical Analysis Lecture 1 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Why approximate answers, the five reasons, rounding (decimal places against significant figures), the error, absolute and relative error, the course book's true and approximate error,
// tolerance and correct digits, round-off against truncation. Every fact and number comes from the lecture's notes; analogies and drills marked "ours" are ours.
// The book computes what it shows by itself: it uses nothing defined in the visuals file.
(function () {
  const H = window.HF; H.chapters.num = H.chapters.num || {};
  const { html, T } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-num1')) {
    const s = document.createElement('style'); s.id = 'hf-css-num1';
    s.textContent = `
.hfb .hfp math.tml-display{ margin:.28em 0; overflow:hidden; } .hfb .hfp .mw-d{ margin:.2em 0; line-height:1.9; }
.hfb .hf-num1-ex{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 10px 6px; background:var(--paper); }
.hfb .hf-num1-ex.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 26%, transparent); }
.hfb .hf-num1-ex > b.t{ display:block; font:800 13.5px/1.25 var(--body); color:var(--hf-k); margin-bottom:2px; }
.hfb .hf-num1-ex > p{ margin:0; font-size:14px; line-height:1.4; color:var(--ink); } .hf-ar .hf-num1-ex > p, .hf-ar .hf-num1-ex > b.t{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-num1-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-num1-tb > span{ padding:4px 7px; font-size:13.8px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); display:flex; align-items:center; font-variant-numeric:tabular-nums; }
.hfb .hf-num1-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-num1-tb > span.k{ background:var(--hf-grey); font-weight:600; }
.hf-ar .hf-num1-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-num1-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; counter-reset:n1; }
.hfb .hf-num1-ol li{ position:relative; padding-left:26px; font-size:14px; line-height:1.38; color:var(--ink); counter-increment:n1; }
.hfb .hf-num1-ol li::before{ content:counter(n1); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-num1-ol li{ padding-left:0; padding-right:26px; line-height:1.58; font-family:"IBM Plex Sans Arabic", var(--body); } .hf-ar .hf-num1-ol li::before{ left:auto; right:0; top:2px; }
.hfb .hf-num1-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-num1-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); min-width:0; } .hfb .hf-num1-two > div:first-child{ border-color:var(--hf-k); }
.hfb .hf-num1-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:3px; color:var(--ink); } .hfb .hf-num1-two p{ margin:0; font-size:13.5px; line-height:1.34; color:var(--ink); }
.hf-ar .hf-num1-two p, .hf-ar .hf-num1-two b.t{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-num1-game{ border:2px solid var(--hf-line); border-radius:8px; padding:9px; display:grid; gap:8px; background:var(--paper); }
.hfb .hf-num1-bt{ display:grid; gap:5px; direction:ltr; } .hfb .hf-num1-bt button{ min-width:0; min-height:34px; padding:3px 4px; font:700 13.5px/1.2 var(--mono); border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-num1-bt button.on{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); } .hfb .hf-num1-bt button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); } .hfb .hf-num1-bt button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-num1-mono{ margin:0; direction:ltr; text-align:center; font:700 15px/1.6 var(--mono); color:var(--ink); } .hfb .hf-num1-mono b{ color:var(--hf-k); } .hfb .hf-num1-mono i{ font-style:normal; color:var(--hf-red); }
.hfb .hf-num1-cap{ margin:0; font-size:13.5px; line-height:1.36; color:var(--ink); min-height:38px; } .hf-ar .hf-num1-cap{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
`;
    document.head.appendChild(s);
  }

  const strip = s => String(s).replace(/<[^>]+>/g, '');
  const noref = s => String(s).replace(/\s*\(L\d[^()]*\)\s*$/, '');
  const Ex = ({ t, k, children }) => html`<div className=${'hf-num1-ex hf-in' + (k ? ' k' : '')}>${t && html`<b className="t">${T(t)}</b>`}${[].concat(children).filter(Boolean).map((x, i) => html`<p key=${i}>${T(x)}</p>`)}</div>`;
  const TB = ({ cols, rows, head, ltr }) => html`<div className="hf-num1-tb hf-in" dir=${ltr ? 'ltr' : null} style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
  const OL = ({ items }) => html`<ol className="hf-num1-ol hf-in">${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
  const Two = ({ a, b }) => html`<div className="hf-num1-two hf-in">${[a, b].map((x, i) => html`<div key=${i}><b className="t">${T(x[0])}</b><p>${T(x[1])}</p></div>`)}</div>`;

  // our example of propagation: 1/3 is stored with k digits, then used in 3000 × (1/3)
  function Spread() {
    const ar = useAr(), [k, setK] = H.K.useSlot('spread', 2), st = '0.' + '3'.repeat(k), r = 3000 * Number('3'.repeat(k)) / 10 ** k, show = v => String(+v.toFixed(6)), e = 1000 - r;
    return html`<div className="hf-num1-game hf-in"><div className="hf-num1-bt" style=${{ gridTemplateColumns: 'repeat(5, minmax(0,1fr))' }}>${[1, 2, 3, 4, 6].map(j => html`<button key=${j} className=${j === k ? 'on' : ''} aria-pressed=${String(j === k)} aria-label=${j + ' digits kept'} onClick=${() => setK(j)}>${j}</button>`)}</div>
      <p className="hf-num1-mono">1/3 → <b>${st}</b><br />3000 × ${st} = <b>${show(r)}</b><br />1000 − ${show(r)} = <i>${show(e)}</i></p>
      <p className="hf-num1-cap">${T(ar ? `سيبنا <b>${k}</b> من الأرقام بس في أول خطوة، فالناتج النهائي غلط بمقدار <b>${show(e)}</b>.` : `Only <b>${k}</b> digit${k > 1 ? 's' : ''} kept in the first step, and the final answer is wrong by <b>${show(e)}</b>.`)}</p></div>`;
  }

  // find the digit that decides: tap it. The places are computed from the number itself (d decimal places wanted)
  const HUNT = [['0.12345', 4], ['-0.44444', 4], ['0.000127351', 4], ['0.44449', 3], ['9.99996', 4]];
  const cutAt = (s, d) => s.indexOf('.') + 1 + d;
  const cutRound = (s, d) => { const neg = s[0] === '-', c = cutAt(s, d), up = +s[c] >= 5, digs = s.slice(neg ? 1 : 0, c).replace('.', ''), n = String(+digs + (up ? 1 : 0)).padStart(d + 1, '0'); return (neg ? '−' : '') + n.slice(0, n.length - d) + '.' + n.slice(n.length - d); };
  function Hunt() {
    const ar = useAr(), [k, setK] = H.K.useSlot('hunt:k', 0), [pick, setPick] = H.K.useSlot('hunt', {}), [s, d] = HUNT[k], p = pick[k], c = cutAt(s, d), ok = p === c, up = +s[c] >= 5;
    const say = p == null ? (ar ? 'دوس على الرقم اللي بيقرر.' : 'Tap the digit that decides.') : ok ? (ar ? `صح، الرقم ${s[c]} يبقى ${up ? 'نزود واحد' : 'نقطع'}: <bdi dir="ltr"><b>${cutRound(s, d)}</b></bdi>` : `Right. It is ${s[c]}, so round ${up ? 'up' : 'down'}: <b>${cutRound(s, d)}</b>`) : (ar ? 'مش ده. عد من بعد العلامة، وخد اللي بعد آخر رقم هتسيبه.' : 'Not that one. Count from the point and take the digit after the last one you keep.');
    return html`<div className="hf-num1-game hf-in"><div className="hf-num1-bt" style=${{ gridTemplateColumns: `repeat(${HUNT.length}, minmax(0,1fr))` }}>${HUNT.map((h, j) => html`<button key=${j} className=${j === k ? 'on' : ''} aria-label=${'Number ' + (j + 1)} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${j + 1}${pick[j] == null ? '' : pick[j] === cutAt(...HUNT[j]) ? ' ✓' : ' ✗'}</button>`)}</div>
      <p className="hf-num1-cap" style=${{ minHeight: 0 }}>${T(ar ? `عايزين <b>${d}</b> أرقام عشرية:` : `To <b>${d}</b> decimal places:`)}</p>
      <div className="hf-num1-bt" style=${{ gridTemplateColumns: `repeat(${s.length}, minmax(0,1fr))`, gap: '3px' }}>${[...s].map((ch, j) => /\d/.test(ch) ? html`<button key=${j} style=${{ padding: 0, fontSize: '16px' }} className=${p === j ? (ok ? 'ok' : 'no') : ''} aria-label=${'Digit ' + ch + ', place ' + j} onClick=${() => setPick(Object.assign({}, pick, { [k]: j }))}>${ch}</button>` : html`<span key=${j} style=${{ textAlign: 'center', font: '700 17px/34px var(--mono)' }}>${ch === '-' ? '−' : ch}</span>`)}</div>
      <p className="hf-num1-cap">${T(say)}</p></div>`;
  }

  H.chapters.num[1] = {
    title: 'Errors and Rounding', kicker: 'Chapter 1', run: 'errors and rounding',
    ar: { title: 'الأخطاء والتقريب', kicker: 'الفصل 1', run: 'الأخطاء والتقريب' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Interview, Fig, Sort, MCQ, Grow, Gap, Go } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 1), arQ = ((window.AR && window.AR.num && window.AR.num.lectures && window.AR.num.lectures[1]) || {}).quiz || [];
      const norm = s => strip(s).replace(/[\s\u2061]+/g, '');
      // the questions of the lectures, the book and the papers have a source, ours do not; the pattern sees the text without spaces and tags
      const ask = (id, re, src) => { const i = lec.quiz.findIndex(x => !!x.src === src && re.test(norm(x.q))), q = lec.quiz[i]; return q && html`<${MCQ} key=${id} id=${id} q=${Object.assign({}, q, { o: q.o.map(o => [o[0], noref(o[1])]) })} why=${arQ[i] && arQ[i].map(noref)} />`; };
      const mq = (id, re) => ask(id, re, true);
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<p className="hf-p small hf-in">${X(en, ar)}</p>`;
      const ex = (tt, lines, k) => html`<${Ex} t=${tt} k=${k}>${lines}</${Ex}>`;
      const exam = (...m) => html`<${Box} kind="exam">${m.map((x, i) => i ? html`<${Gap} key=${'g' + i} h=${11} />${x}` : x)}</${Box}>`;
      const b = s => '<bdi dir="ltr">' + s + '</bdi>';
      const fig = (name, en, ar) => html`<${Fig} name=${name} head=${t(en, ar)} />`;
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('Three friends split 10 pounds equally. The calculator says 3.3333333. Each one pays 3.33. Add the three payments: 9.99. Where did the last piastre go?', 'تلات صحاب بيقسموا 10 جنيه بالتساوي. الآلة الحاسبة قالت ' + b('3.3333333') + ' فكل واحد دفع ' + b('3.33') + '. اجمع اللي اتدفع: ' + b('9.99') + '. القرش الأخير راح فين؟')}</${Box}>
          ${S('It was lost in <b>rounding</b>. Nobody made a mistake, yet the answer is not exact. This chapter measures such losses. (Our example.)', 'ضاع في <b>التقريب</b>. محدش غلط، ومع ذلك الناتج مش مظبوط بالظبط. الفصل ده بيقيس الضايع ده. (مثال من عندنا.)')}
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="mk">‡</span><span>${X('A misprint on a slide or in the book, corrected, or a small addition of ours.', 'غلطة مطبوعة في السلايد أو الكتاب واتصلحت، أو إضافة صغيرة من عندنا.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('Keep a calculator next to you.', 'خلي الآلة الحاسبة جنبك.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">1</span><span className="t">${A ? html`الفصل الأول<br/>الأخطاء والتقريب` : html`Chapter one<br/>Errors and rounding`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Wrong, but by How Much?', 'غلط، بس بقد إيه؟')}</${H1}></div>
          <${Talk} who="dev">${X('A whole course about answers that are <b>not exact</b>? I will lose marks!', 'مادة كاملة عن إجابات <b>مش مظبوطة</b>؟ ده أنا كده هنقص درجات!')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('Not if you can tell me <b>how big the error is</b>. A close answer with a known error is worth a lot.', 'لأ، طالما تقدر تقولي <b>الخطأ قد إيه</b>. إجابة قريبة وعارفين خطأها حاجة قيمتها كبيرة.')}</${Talk}>
          <${P}>${X('You will round any number, name four kinds of error, and know when to stop a method without knowing the true answer.', 'هتقرب أي رقم، وتعرف أنواع الخطأ، وتعرف توقف الطريقة إمتى من غير ما تعرف الإجابة الحقيقية.')}</${P}>
          <${Hand} arrow="right">${t('These are quick marks in the choice questions.', 'دي درجات سريعة في الاختياري.')}</${Hand}>`, t('Why numerical methods', 'ليه الطرق العددية')),

        page(html`
          <${H1}>${t('What is this course about?', 'المادة دي عن إيه؟')}</${H1}>
          <${Def}>${X('<b>Numerical analysis</b> is, to a large extent, about two things: <b>methods for obtaining approximate values</b>, and <b>judging the error</b> in these approximations.', 'الـ <b>numerical analysis</b> بيدور حوالين حاجتين: <b>طرق بتجيب قيم تقريبية</b>، و <b>الحكم على الخطأ</b> اللي في القيم دي.')}</${Def}>
          <${Two} a=${[t('Exact', 'الحل الـ exact'), t('Comes from a closed formula:' + "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><msubsup><mo movablelimits=\"false\">∫</mo><mn>3</mn><mn>9</mn></msubsup><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mi>d</mi><mi>x</mi><mo>=</mo><mn>234</mn></mrow></math>", 'بييجي من قانون مباشر:' + "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><msubsup><mo movablelimits=\"false\">∫</mo><mn>3</mn><mn>9</mn></msubsup><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mi>d</mi><mi>x</mi><mo>=</mo><mn>234</mn></mrow></math>")]} b=${[t('Approximate', 'الحل التقريبي'), t('A number <b>close</b> to the true one, from a numerical method.', 'رقم <b>قريب</b> من الحقيقي، جاي من طريقة عددية.')]} />
          <${P}>${X('Why not always use the formula? In most real problems <b>there is no such formula</b>, or it is too hard to use.', 'طب ليه منستخدمش القانون على طول؟ لأن في أغلب المسائل الحقيقية <b>مفيش قانون</b>، أو صعب جدا نستخدمه.')}</${P}>
          <${Grow} />
          <${Hand}>${t('Remember 234. It comes back near the end.', 'افتكر الرقم 234، هيرجعلنا في آخر الفصل.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Where numerical methods are needed', 'بنحتاجها فين؟')}</${H2}>
          ${S('Course book: mathematical models of real problems lead to six kinds of mathematics.', 'من كتاب المادة: النماذج الرياضية للمسائل الحقيقية بتوصلنا لست أنواع من الرياضة.')}
          <${TB} head=${true} cols="1.7fr 1fr" rows=${[[t('Mathematics', 'النوع'), t('Where you meet it', 'هتقابله فين')],
            [t('(a) differentiation', 'التفاضل'), t('this chapter', 'في الفصل ده')], [t('(b) nonlinear equations', 'المعادلات غير الخطية'), t('Lectures 4 to 6', 'محاضرات من 4 لـ 6')], [t('(c) simultaneous linear equations', 'المعادلات الخطية مع بعض'), t('Lectures 2 and 3', 'محاضرات 2 و 3')],
            [t('(d) curve fitting by interpolation or regression', 'الـ curve fitting بالـ interpolation أو الـ regression'), t('Lectures 7 and 8', 'محاضرات 7 و 8')], [t('(e) integration', 'التكامل'), t('Lecture 9', 'محاضرة 9')], [t('(f) differential equations', 'المعادلات التفاضلية'), t('Lecture 9', 'محاضرة 9')]]} />
          <${Grow} />
          <${Talk} who="curve">${X('Integrals, slopes, roots: when the pen gives up on me, the numbers take over.', 'تكامل وميل وجذور: لما الورقة والقلم يستسلموا قدامي، الأرقام بتكمل.')}</${Talk}>`),

        page(html`
          <${H1}>${t('The shaft that got stuck', 'العمود اللي اتزنق')}</${H1}>
          ${S('A story from the course book. A steel shaft (a <b>trunnion</b>) had to slide into a <b>hub</b>. It was a little too wide, so it was cooled to make it shrink.', 'قصة من كتاب المادة. عمود حديد (اسمه <b>trunnion</b>) المفروض يدخل في فتحة (اسمها <b>hub</b>). كان أعرض منها شوية، فبردوه عشان ينكمش.')}
          <${TB} cols="1.7fr 1fr" rows=${[[t('shaft diameter', 'قطر العمود'), b('12.363 in')], [t('hub diameter', 'قطر الفتحة'), b('12.358 in')], [t('clearance wanted', 'الفراغ المطلوب'), b('0.01 in')]]} />
          ${ex(t('It must shrink by', 'لازم ينكمش'), ["<span class=\"mw mw-d\"><math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mn>12.363</mn><mo>−</mo><mn>12.358</mn><mo>+</mo><mn>0.01</mn></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mn>0.015</mn><mtext> in</mtext></mstyle></math></span>"], true)}
          ${S('A simple formula with <b>one constant coefficient</b> predicted <b>0.01504 in</b>. Just enough!', 'قانون بسيط <b>بمعامل واحد ثابت</b> قال هينكمش <b>' + b('0.01504 in') + '</b>. يدوب يكفي!')}
          <${Grow} />
          <${Hand} red=${true}>${t('In reality, the shaft got stuck in the hub.', 'وفي الحقيقة العمود اتزنق جوه الفتحة.')}</${Hand}>`),

        page(html`
          <${H2}>${t('What went wrong?', 'الغلط كان فين؟')}</${H2}>
          <${P}>${X('The expansion coefficient is <b>not constant</b>: it changes with temperature. Fit a curve to its table, integrate, and you get the honest number:', 'معامل التمدد <b>مش ثابت</b>، بيتغير مع الحرارة. لما نعمل curve fitting للجدول بتاعه ونكامل، بيطلع الرقم الصادق:')}</${P}>
          <${TB} head=${true} cols="1.5fr 1fr" rows=${[[t('shrinking', 'الانكماش'), 'in'], [t('needed', 'المطلوب'), b('0.015')], [t('simple formula', 'القانون البسيط'), b('0.01504') + ' ✓'], [t('curve fitting + integration', 'الـ curve fitting مع التكامل'), b('<b>0.013689</b>') + ' ✗']]} />
          <${P}>${X('0.013689 is <b>less</b> than 0.015. Curve fitting and integration are numerical methods, and a poor approximation cost real money.', 'الرقم ' + b('0.013689') + ' <b>أقل</b> من ' + b('0.015') + '. والـ curve fitting والتكامل طرق عددية، والتقريب الوحش كلف فلوس حقيقية.')}</${P}>
          <${Grow} />
          <${Talk} who="mgr">${X('Next time, tell me the error <b>before</b> we cool the steel.', 'المرة الجاية قولولي الخطأ قد إيه <b>قبل</b> ما نبرد الحديد.')}</${Talk}>`),

        page(html`
          <${H1}>${t('Five reasons to accept an approximation', 'خمس أسباب نرضى بالتقريب')}</${H1}>
          ${S('We calculate the current in a circuit, the viscosity of a fluid in a car, the price of a stock a year from now, or ' + "<math><mrow><mrow><mi>sin</mi><mo>⁡</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1.5</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>" + '. Often the exact value cannot be obtained, and we must be content with an <b>approximation to the true value</b>.', 'بنحسب التيار في دايرة، ولزوجة سايل في عربية، وسعر سهم بعد سنة، أو ' + "<math><mrow><mrow><mi>sin</mi><mo>⁡</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1.5</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>" + '. كتير القيمة الحقيقية مش بنعرف نوصلها، فبنكتفي <b>بتقريب ليها</b>.')}
          <${OL} items=${A ? ['أخطاء في <b>التقريبات الرياضية</b>.', 'قياسات فيزيائية <b>مش دقيقة</b>.', '<b>انتقال الخطأ</b> <bdi dir="ltr">(propagation)</bdi> في الحسابات المظبوطة.', 'أخطاء <b>round-off</b>، وانتقالها في حسابات الـ floating point.', '<b>نموذج رياضي</b> مش مظبوط لنظام فيزيائي.'] : ['Errors in <b>mathematical approximations</b>.', '<b>Imperfect physical measurements</b>.', '<b>Propagation of errors</b> in exact computations.', '<b>Round-off errors</b> and propagation of errors in floating point computations.', 'An <b>imperfect mathematical model</b> of a physical system.']} />
          <${Grow} />
          <${Hand}>${t('Which one was the stuck shaft? Number 5.', 'العمود اللي اتزنق كان أنهي سبب؟ رقم 5.')}</${Hand}>`, t('Reasons for approximation', 'أسباب التقريب')),

        page(html`
          <${H2}>${t('Errors travel', 'الخطأ بيسافر')}</${H2}>
          <${Def}>${X('<b>Propagation</b>: an error in an early number is carried into every later result that uses it.', 'الـ <b>propagation</b>: الخطأ اللي في رقم بدري بينتقل لكل نتيجة بعده بتستخدمه.')}</${Def}>
          ${S('Our example: 3000 × (1/3) is exactly 1000. First store 1/3 with a few digits only. How many?', 'مثال من عندنا: لو ضربنا 3000 في التلت الناتج 1000 بالظبط. خزن التلت الأول بأرقام قليلة. كام رقم؟')}
          <${Spread} />
          <${Box} kind="watch">${S('<b>Do not round while working.</b> Round only at the end.', '<b>متقربش في النص.</b> قرب في الآخر بس.')}</${Box}>`),

        page(html`
          <${H1}>${t('Rounding: the rule', 'التقريب: القاعدة')}</${H1}>
          ${S('In general a computer is unable to store every decimal place of a real number, so real numbers are <b>rounded</b>.', 'الكمبيوتر عموما مش بيقدر يخزن كل الأرقام اللي بعد العلامة، فالأرقام الحقيقية <b>بتتقرب</b>.')}
          <${Def}>${X('To round to ' + "<math><mi>n</mi></math>" + ' figures, look at digit number ' + "<math><mrow><mi>n</mi><mo>+</mo><mn>1</mn></mrow></math>" + ': <b>the first digit you are going to drop</b>.', 'عشان تقرب لـ ' + "<math><mi>n</mi></math>" + ' رقم، بص على الرقم اللي ترتيبه ' + "<math><mrow><mi>n</mi><mo>+</mo><mn>1</mn></mrow></math>" + ': يعني <b>أول رقم هترميه</b>.')}</${Def}>
          <${Two} a=${[b('0, 1, 2, 3, 4'), t('<b>Round down.</b> Simply chop: drop that digit and everything to its right.', '<b>نقطع وخلاص</b> (round down): ارمي الرقم ده وكل اللي على يمينه.')]} b=${[b('5, 6, 7, 8, 9'), t('<b>Round up.</b> Add 1 to the last digit you keep, then chop.', '<b>نزود واحد</b> (round up) على آخر رقم هتسيبه، وبعدين نقطع.')]} />
          <${Grow} />
          <${Hand}>${t('Chop or add 1. Nothing else can happen.', 'يا نقطع يا نزود واحد. مفيش حل تالت.')}</${Hand}>`, t('Rounding', 'التقريب')),

        page(html`
          <${H2}>${t('One digit decides. Only one.', 'رقم واحد بس هو اللي بيقرر')}</${H2}>
          <${Box} kind="watch">${S('<b>Never round twice.</b> 0.44449 to 3 decimals: the fourth decimal is 4, so the answer is <b>0.444</b>. Going first to 0.4445 and then to 0.445 is wrong.', '<b>أوعى تقرب مرتين.</b> الرقم ' + b('0.44449') + ' لتلات أرقام عشرية: الرابع 4 يبقى الناتج <b>' + b('0.444') + '</b>. لو عملتها ' + b('0.4445') + ' وبعدين ' + b('0.445') + ' تبقى غلط.')}</${Box}>
          <${Grow} />
          <${Talk} who="dev">${X('So 5 always goes up?', 'يعني الـ 5 دايما لفوق؟')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('In this course, yes. 5 to 9 round up.', 'في المادة دي آه. من 5 لـ 9 نزود واحد.')}</${Talk}>`),

        page(html`
          <${H2}>${t('Hunt the decider', 'اصطاد الرقم اللي بيقرر')}</${H2}>
          <${Hunt} />
          ${ex(t('Nines carry over', 'التسعات بتنقل'), [t('9.99996 to 4 decimals: the fifth decimal is 6, so add 1 to 9.9999. The result is <b>10.0000</b>.', 'الرقم ' + b('9.99996') + ' لأربع أرقام عشرية: الخامس 6، فنزود واحد على ' + b('9.9999') + ' ويطلع <b>' + b('10.0000') + '</b>.')], true)}
          <${Grow} />
          <${Hand}>${t('That is number 5 in the game.', 'ده الرقم 5 في اللعبة.')}</${Hand}>`),

        page(html`
          <${H1}>${t('Decimal places or significant figures?', 'الـ d.p. ولا الـ s.f.؟')}</${H1}>
          <${Two} a=${[t('Decimal places (d.p.)', 'الـ decimal places'), t('Counted from the <b>decimal point</b>.', 'بتتعد من <b>بعد العلامة العشرية</b>.')]} b=${[t('Significant figures (s.f.)', 'الـ significant figures'), t('Counted from the <b>first digit that is not zero</b>.', 'بتتعد من <b>أول رقم مش صفر</b>.')]} />
          <${TB} head=${true} ltr=${true} cols="1.3fr 1fr 1fr" rows=${[[t('Number', 'الرقم'), '4 s.f.', '4 d.p.'], ["<math><mstyle displaystyle=\"false\" scriptlevel=\"0\"><mfrac><mn>1</mn><mn>3</mn></mfrac></mstyle></math>", '0.3333', '0.3333'], ["<math><mstyle displaystyle=\"false\" scriptlevel=\"0\"><mfrac><mn>8</mn><mn>3</mn></mfrac></mstyle></math>", '2.667', '2.6667'], ["<math><mi>π</mi></math>", '3.142', '3.1416'], ['0.000127351', '0.0001274', '0.0001']]} />
          ${S('The slide\'s own examples: ' + "<math><mrow><mfrac><mn>1</mn><mn>3</mn></mfrac><mo>=</mo><mn>0.3333</mn></mrow></math>" + ' (4 s.f.), ' + "<math><mrow><mfrac><mn>8</mn><mn>3</mn></mfrac><mo>=</mo><mn>2.66667</mn></mrow></math>" + ' (6 s.f.) and ' + "<math><mrow><mi>π</mi><mo>=</mo><mn>3.142</mn></mrow></math>" + ' (4 s.f.).', 'أمثلة السلايد نفسها: ' + "<math><mrow><mfrac><mn>1</mn><mn>3</mn></mfrac><mo>=</mo><mn>0.3333</mn></mrow></math>" + ' (أربعة s.f.) و ' + "<math><mrow><mfrac><mn>8</mn><mn>3</mn></mfrac><mo>=</mo><mn>2.66667</mn></mrow></math>" + ' (ستة s.f.) و ' + "<math><mrow><mi>π</mi><mo>=</mo><mn>3.142</mn></mrow></math>" + ' (أربعة s.f.).')}
          <${Grow} />
          <${Hand} red=${true}>${t('Same number, two answers. Read which one is asked!', 'نفس الرقم وليه إجابتين. اقرا السؤال عايز إيه!')}</${Hand}>`, t('d.p. and s.f.', 'الـ d.p. والـ s.f.')),

        page(fig('nu-1-round', 'The rounding machine: put in any number', 'ماكينة التقريب: حط أي رقم')),

        page(exam(mq('q-83', /roundedto6significantfiguresis/), mq('q-pi', /roundedto4significantfiguresis/))),

        page(html`
          <${H2}>${t('Lecture Example 1', 'مثال 1 في المحاضرة')}</${H2}>
          ${S('Round these five numbers to <b>4 decimal places</b>. First the decision only: look at the <b>fifth decimal</b>. Up or down?', 'قرب الخمس أرقام دول لـ <b>4 أرقام عشرية</b>. القرار الأول بس: بص على <b>الرقم العشري الخامس</b>. نزود ولا نقطع؟')}
          <${Sort} id="ex1" bins=${[['↑', t('up', 'نزود')], ['↓', t('down', 'نقطع')]]} items=${[[b('0.12345'), 0], [b('−0.44444'), 1], [b('0.5555555'), 0], [b('0.000127351'), 1], [b('0.000005'), 1]]} />
          <${Grow} />
          <${Hand}>${t('Careful with the last two: count the zeros!', 'خد بالك من آخر اتنين: عد الأصفار!')}</${Hand}>`, t('Lecture Example 1', 'مثال المحاضرة')),

        page(html`
          <${H2}>${t('The answers', 'الإجابات')}</${H2}>
          <${TB} head=${true} ltr=${true} cols="1.5fr .6fr .8fr 1.1fr" rows=${[[t('Number', 'الرقم'), t('5th', 'الخامس'), '', '4 d.p.'], ['0.12345', '5', t('up', 'نزود'), '<b>0.1235</b>'], ['−0.44444', '4', t('down', 'نقطع'), '<b>−0.4444</b>'], ['0.5555555', '5', t('up', 'نزود'), '<b>0.5556</b>'], ['0.000127351', '2', t('down', 'نقطع'), '<b>0.0001</b> ‡'], ['0.000005', '0', t('down', 'نقطع'), '<b>0.0000</b> ‡']]} />
          ${S('<b>A negative number:</b> round its size and keep the sign.', '<b>الرقم السالب:</b> قرب قيمته وسيب الإشارة زي ما هي.')}
          <${Box} kind="watch">${S('<b>‡ Two slide errors.</b> The slide prints <b>0.0001274</b> for the fourth number: that is 4 <b>significant figures</b>. For the last one it prints <b>25680</b>, which belongs to some other number.', '<b>غلطتين في السلايد ‡.</b> الرقم الرابع مكتوب <b>' + b('0.0001274') + '</b> وده 4 <b>significant figures</b>. والأخير مكتوب <b>' + b('25680') + '</b> وده بتاع رقم تاني خالص.')}</${Box}>
          <${Grow} />
          <${Hand}>${t('0.12345 and 0.5555555 came back in the finals.', 'أول رقم وتالت رقم رجعوا في الفاينال بالنص.')}</${Hand}>`),

        page(exam(mq('q-neg', /^Writedown/), mq('q-0001', /^0\.000127351roundedto4decimal/))),
        page(exam(mq('q-12345', /number0\.12345to4/), mq('q-13', /^Rounding:/)), t('Rounding in the exams', 'التقريب في الامتحانات')),
        page(exam(mq('q-555a', /number0\.555555to4/), mq('q-555b', /number0\.5555555to4/))),

        page(html`
          <${H1}>${t('How much of a number can you trust?', 'تثق في كام رقم؟')}</${H1}>
          <${P}>${X('<b>Significant digits</b> show how much of a reported number you can trust (course book).', 'الـ <b>significant digits</b> بتقول قد إيه من الرقم المكتوب ممكن تثق فيه (من كتاب المادة).')}</${P}>
          <${Two} a=${[t('1 million people', 'مليون نسمة'), t('One significant digit: ' + "<math><mrow><mn>1</mn><mo>×</mo><msup><mn>10</mn><mn>6</mn></msup></mrow></math>", 'رقم معنوي واحد: ' + "<math><mrow><mn>1</mn><mo>×</mo><msup><mn>10</mn><mn>6</mn></msup></mrow></math>")]} b=${[b('1,079,587'), t('Seven, it was counted: ' + "<math><mrow><mn>1.079587</mn><mo>×</mo><msup><mn>10</mn><mn>6</mn></msup></mrow></math>", 'سبع أرقام لأنه اتعد فعلا: ' + "<math><mrow><mn>1.079587</mn><mo>×</mo><msup><mn>10</mn><mn>6</mn></msup></mrow></math>")]} />
          ${S('Scientific notation makes the count clear.', 'الكتابة العلمية بتوضح العدد من غير لبس.')}
          <${H2}>${t('What about the zeros?', 'طب والأصفار؟')}</${H2}>
          <${TB} cols="1.45fr auto auto" rows=${[[t('on the left: never count', 'على الشمال: مش بتتعد'), b('0.0459'), '3'], [t('between digits: count', 'بين الأرقام: بتتعد'), b('4008'), '4'], [t('at the end, after the point: count', 'في الآخر بعد العلامة: بتتعد'), b('4.590'), '4'], [t('both kinds', 'النوعين مع بعض'), b('4008.0'), '5']]} />
          <${Grow} />
          <${Hand}>${t('A zero you wrote on purpose is a promise.', 'الصفر اللي كتبته بمزاجك ده وعد.')}</${Hand}>`, t('Significant digits', 'الأرقام المعنوية')),

        page(fig('nu-1-count', 'Which digits count?', 'أنهي أرقام بتتعد؟')),

        page(html`${exam(mq('q-4008', /^Howmanysignificantdigitsdoes4008/))}
          <${Grow} />
          <${Talk} who="dev">${X('4008 and 4008.0 are the same number!', 'الرقم ' + b('4008') + ' هو نفسه ' + b('4008.0') + '!')}</${Talk}>
          <${Talk} who="scales" flip=${true}>${X('The same <b>value</b>, a different <b>promise</b>. The second one was measured to a tenth.', 'نفس <b>القيمة</b> بس <b>الوعد</b> مختلف. التاني متقاس لحد العُشر.')}</${Talk}>`),
        page(html`
          <${H1}>${t('The error, with its sign', 'الخطأ بإشارته')}</${H1}>
          <${Two} a=${["<math><mi>x</mi></math>", t('the <b>true</b> (exact) value', 'القيمة <b>الحقيقية</b> (exact)')]} b=${["<math><msub><mi>x</mi><mi>a</mi></msub></math>", t('the <b>approximate</b> value: numerical, measured or estimated', 'القيمة <b>التقريبية</b>: من طريقة عددية أو قياس أو تقدير')]} />
          <${Def}>${X('<b>The error</b> is the difference between the true value and the approximate value:' + "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>e</mi><mo>=</mo><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><mi>x</mi><mo>=</mo><mi>x</mi><mo>−</mo><msub><mi>x</mi><mi>a</mi></msub></mrow></math>", '<b>الخطأ</b> هو الفرق بين القيمة الحقيقية والقيمة التقريبية:' + "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>e</mi><mo>=</mo><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><mi>x</mi><mo>=</mo><mi>x</mi><mo>−</mo><msub><mi>x</mi><mi>a</mi></msub></mrow></math>")}</${Def}>
          ${S('It can be positive or negative. <b>Negative means the approximation is too big.</b>', 'ممكن يطلع موجب أو سالب. <b>السالب معناه إن التقريبي أكبر من الحقيقي.</b>')}
          <${Def}>${X('<b>The absolute error</b> is the <b>magnitude of the error</b>. It is never negative:' + "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>δ</mi><mo>=</mo><mi>|</mi><mi>x</mi><mo>−</mo><msub><mi>x</mi><mi>a</mi></msub><mi>|</mi></mrow></math>", '<b>الخطأ المطلق</b> هو <b>مقدار الخطأ</b> من غير إشارة، وعمره ما يطلع سالب:' + "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>δ</mi><mo>=</mo><mi>|</mi><mi>x</mi><mo>−</mo><msub><mi>x</mi><mi>a</mi></msub><mi>|</mi></mrow></math>")}</${Def}>
          <${Grow} />
          <${Hand} red=${true}>${t('True first, approximate second.', 'الحقيقي الأول وبعده التقريبي.')}</${Hand}>`, t('Error and absolute error', 'الخطأ والخطأ المطلق')),

        page(fig('nu-1-line', 'Move the approximation', 'حرك القيمة التقريبية')),

        page(html`
          <${H2}>${t('How the papers say it', 'الامتحان بيقولها إزاي')}</${H2}>
          <${TB} head=${true} cols="1.4fr 1fr" rows=${[[t('In the paper', 'في الورقة'), t('In the lecture', 'في المحاضرة')], [t('exact solution, true value', 'الـ exact solution أو الـ true value'), "<math><mi>x</mi></math>"], [t('numerical solution, measured value', 'الـ numerical solution أو الـ measured value'), "<math><msub><mi>x</mi><mi>a</mi></msub></math>"], [t('"the error"', 'كلمة <bdi dir="ltr">"the error"</bdi>'), "<math><mrow><mi>|</mi><mi>x</mi><mo>−</mo><msub><mi>x</mi><mi>a</mi></msub><mi>|</mi></mrow></math>"]]} />
          ${ex(t('Exam numbers', 'أرقام الامتحانات'), ["<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>|</mi><mn>4.567</mn><mo>−</mo><mn>3.476</mn><mi>|</mi><mo>=</mo><mn>1.091</mn></mrow></math>", "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>|</mi><mn>4.324</mn><mo>−</mo><mn>2.547</mn><mi>|</mi><mo>=</mo><mn>1.777</mn></mrow></math>"], true)}
          <${Box} kind="watch">${S('When a paper says only <b>"the error"</b>, it means the size, ' + "<math><mrow><mi>|</mi><mtext>exact</mtext><mrow><mspace width=\"0.222em\"></mspace><mo>−</mo><mspace width=\"0.222em\"></mspace></mrow><mtext>numerical</mtext><mi>|</mi></mrow></math>" + '. All the options are positive.', 'لما الورقة تقول <b>' + b('"the error"') + '</b> وبس، قصدها المقدار من غير إشارة. وكل الاختيارات بتبقى موجبة.')}</${Box}>
          <${Grow} />
          <${Hand}>${t('Subtract, drop the sign, tick.', 'اطرح، شيل الإشارة، علّم.')}</${Hand}>`),

        page(exam(mq('q-4567', /exactsolution=4\.567/), mq('q-4324', /exactsolution=4\.324/)), t('The error in the exams', 'الخطأ في الامتحانات')),
        page(exam(mq('q-mag', /^Theabsoluteerror,δ,isthemagnitude/), mq('q-abs', /^Theabsoluteerroris$/))),

        page(html`
          <${H1}>${t('Which one is worse?', 'أنهي أسوأ؟')}</${H1}>
          <${TB} head=${true} ltr=${true} cols="1fr 1fr 1fr 1fr" rows=${[['', "<math><mi>x</mi></math>", "<math><msub><mi>x</mi><mi>a</mi></msub></math>", "<math><mi>δ</mi></math>"], ['A', '100', '99', '1'], ['B', '5', '4.9', '0.1']]} />
          <${Talk} who="dev">${X('B is better. 0.1 is ten times smaller than 1.', 'الـ B أحسن. الخطأ ' + b('0.1') + ' أصغر عشر مرات من 1.')}</${Talk}>
          <${Talk} who="scales" flip=${true}>${X('Compared with <b>what</b>? 1 out of 100 is 1%. 0.1 out of 5 is <b>2%</b>.', 'بالنسبة <b>لإيه</b>؟ خطأ 1 من 100 يعني ' + b('1%') + '، وخطأ ' + b('0.1') + ' من 5 يعني <b>' + b('2%') + '</b>.')}</${Talk}>
          <${Def}>${X('<b>The relative error</b> ' + "<math><mi>ε</mi></math>" + ' is the absolute error <b>divided by the magnitude of the value</b>. It says how big the error is compared with the number itself.', '<b>الخطأ النسبي</b> ' + "<math><mi>ε</mi></math>" + ' هو الخطأ المطلق <b>مقسوم على مقدار القيمة</b>. بيقولك الخطأ كبير قد إيه بالنسبة للرقم نفسه.')}</${Def}>
          <${P}>${X('B has the smaller absolute error, but B is <b>less accurate</b>.', 'يبقى B خطأه المطلق أصغر، بس هو <b>الأقل دقة</b>.')}</${P}>`, t('Relative error', 'الخطأ النسبي')),

        page(html`
          <${H2}>${t('Two versions: what do you divide by?', 'نوعين: بتقسم على إيه؟')}</${H2}>
          ${ex(t('Divide by the true value', 'اقسم على الحقيقي'), ["<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><msub><mi>ε</mi><mi>t</mi></msub><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">|</mo><mfrac><mrow><mi>x</mi><mo>−</mo><msub><mi>x</mi><mi>a</mi></msub></mrow><mi>x</mi></mfrac><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">|</mo></mrow><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">|</mo><mfrac><msub><mi>x</mi><mi>a</mi></msub><mi>x</mi></mfrac><mo>−</mo><mn>1</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">|</mo></mrow></mrow></math>"], true)}
          ${ex(t('Divide by the approximate value', 'اقسم على التقريبي'), ["<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><msub><mi>ε</mi><mi>a</mi></msub><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">|</mo><mfrac><mrow><mi>x</mi><mo>−</mo><msub><mi>x</mi><mi>a</mi></msub></mrow><msub><mi>x</mi><mi>a</mi></msub></mfrac><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">|</mo></mrow><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">|</mo><mfrac><mi>x</mi><msub><mi>x</mi><mi>a</mi></msub></mfrac><mo>−</mo><mn>1</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">|</mo></mrow></mrow></math>"], true)}
          <${K.UL} items=${A ? ['للنسبة المئوية <b>اضرب في 100</b>.', 'الخطأ النسبي <b>مالوش وحدة</b> لأن الوحدات بتتشطب. أما ' + "<math><mi>e</mi></math>" + ' و ' + "<math><mi>δ</mi></math>" + ' فليهم نفس وحدة ' + "<math><mi>x</mi></math>" + '.'] : ['For a percentage, <b>multiply by 100</b>.', 'Relative errors have <b>no unit</b>, because the units cancel. ' + "<math><mi>e</mi></math>" + ' and ' + "<math><mi>δ</mi></math>" + ' have the unit of ' + "<math><mi>x</mi></math>" + '.']} />
          <${Grow} />
          <${Hand}>${t('t for true, a for approximate: the letter names the bottom.', 'حرف t من true وحرف a من approximate: الحرف بيقولك هتقسم على مين.')}</${Hand}>`),

        page(html`
          <${H2}>${t('The lecture example, all four', 'مثال المحاضرة بالأربع أخطاء')}</${H2}>
          <${P} small=${true}>${X('True value ' + "<math><mrow><mi>x</mi><mo>=</mo><mn>59.5</mn></mrow></math>" + ' in, approximate value ' + "<math><mrow><msub><mi>x</mi><mi>a</mi></msub><mo>=</mo><mn>59.7</mn></mrow></math>" + ' in.', 'القيمة الحقيقية ' + "<math><mrow><mi>x</mi><mo>=</mo><mn>59.5</mn></mrow></math>" + ' بوصة، والتقريبية ' + "<math><mrow><msub><mi>x</mi><mi>a</mi></msub><mo>=</mo><mn>59.7</mn></mrow></math>" + ' بوصة.')}</${P}>
          ${ex(t('Error, then absolute error', 'الخطأ وبعده المطلق'), ["<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>e</mi><mo>=</mo><mn>59.5</mn><mo>−</mo><mn>59.7</mn><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>0.2</mn><mtext> in</mtext></mrow></math>", "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>δ</mi><mo>=</mo><mi>|</mi><mo>−</mo><mn>0.2</mn><mi>|</mi><mo>=</mo><mn>0.2</mn><mtext> in</mtext></mrow></math>"])}
          ${ex(t('Relative to the true value', 'بالنسبة للحقيقي'), ["<span class=\"mw mw-d\"><math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><msub><mi>ε</mi><mi>t</mi></msub></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mstyle displaystyle=\"false\" scriptlevel=\"0\"><mfrac><mn>0.2</mn><mn>59.5</mn></mfrac></mstyle></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mn>0.003361</mn></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mn>0.3361</mn><mi>%</mi></mstyle></math></span>"], true)}
          ${ex(t('Relative to the approximate value', 'بالنسبة للتقريبي'), ["<span class=\"mw mw-d\"><math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><msub><mi>ε</mi><mi>a</mi></msub></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mstyle displaystyle=\"false\" scriptlevel=\"0\"><mfrac><mn>0.2</mn><mn>59.7</mn></mfrac></mstyle></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mn>0.003350</mn></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mn>0.3350</mn><mi>%</mi></mstyle></math></span>"], true)}
          ${S('Minus: the approximation is too big. The two relative errors are close because ' + "<math><mi>x</mi></math>" + ' and ' + "<math><msub><mi>x</mi><mi>a</mi></msub></math>" + ' are close.', 'السالب معناه إن التقريبي أكبر. والنسبيين قريبين من بعض لأن القيمتين نفسهم قريبين.')}`, t('The lecture example', 'مثال المحاضرة')),

        page(fig('nu-1-calc', 'The error calculator', 'حاسبة الأخطاء')),

        page(exam(mq('q-597', /measured\(approximate\)value/), mq('q-et', /approximatevalue,therelativeerror/)), t('Questions on 59.5', 'أسئلة على المثال')),

        page(html`
          <${H1}>${t('Now test a real method', 'نجرب على طريقة حقيقية')}</${H1}>
          ${S('The course book uses other letters for the same ideas:', 'كتاب المادة بيستخدم حروف تانية لنفس الأفكار:')}
          <${Def}>${X('<b>True error</b> ' + "<math><msub><mi>E</mi><mi>t</mi></msub></math>" + ' = true value − approximate value.<br/><b>Relative true error</b>, here <b>with its sign</b>:' + "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><msub><mi>ϵ</mi><mi>t</mi></msub><mo>=</mo><mfrac><msub><mi>E</mi><mi>t</mi></msub><mtext>true value</mtext></mfrac></mrow></math>", '<b>الخطأ الحقيقي</b> ' + "<math><msub><mi>E</mi><mi>t</mi></msub></math>" + ' هو الحقيقي ناقص التقريبي.<br/><b>والنسبي منه</b>، وهنا <b>بإشارته</b>:' + "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><msub><mi>ϵ</mi><mi>t</mi></msub><mo>=</mo><mfrac><msub><mi>E</mi><mi>t</mi></msub><mtext>true value</mtext></mfrac></mrow></math>")}</${Def}>
          ${ex(t('Book Example 1: ' + "<math><mrow><mi>f</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>x</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mn>7</mn><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mn>0.5</mn><mi>x</mi></mrow></msup></mrow></math>" + ', find ' + "<math><mrow><msup><mi>f</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-lrg-pad\">′</mo></msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>2</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>" + ' with ' + "<math><mrow><mi>h</mi><mo>=</mo><mn>0.3</mn></mrow></math>", 'مثال 1 في الكتاب: ' + "<math><mrow><mi>f</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>x</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mn>7</mn><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mn>0.5</mn><mi>x</mi></mrow></msup></mrow></math>" + ' وعايزين ' + "<math><mrow><msup><mi>f</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-lrg-pad\">′</mo></msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>2</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>" + ' مع ' + "<math><mrow><mi>h</mi><mo>=</mo><mn>0.3</mn></mrow></math>"), ["<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><msup><mi>f</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-lrg-pad\">′</mo></msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>x</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>≈</mo><mfrac><mrow><mi>f</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>x</mi><mo>+</mo><mi>h</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>−</mo><mi>f</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>x</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow><mi>h</mi></mfrac></mrow></math>", "<span class=\"mw mw-d\"><math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><msup><mi>f</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-lrg-pad\">′</mo></msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>2</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>≈</mo><mfrac><mrow><mn>22.107</mn><mo>−</mo><mn>19.028</mn></mrow><mn>0.3</mn></mfrac></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mn>10.2646</mn></mstyle></math></span>"], true)}
          ${S('Keep all the digits inside the calculator: with the rounded 22.107 and 19.028 you would get 10.263. (The book writes 10.265.)', 'سيب كل الأرقام جوه الآلة الحاسبة: لو قسمت بالأرقام المتقربة هيطلع ' + b('10.263') + '. (والكتاب كاتبها ' + b('10.265') + '.)')}`, t('True error of a method', 'الخطأ الحقيقي لطريقة')),

        page(html`
          <${H2}>${t('How wrong is 10.2646?', 'الرقم ده غلط بقد إيه؟')}</${H2}>
          ${ex(t('The true value, by differentiation', 'القيمة الحقيقية بالتفاضل'), ["<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><msup><mi>f</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-lrg-pad\">′</mo></msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>x</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mn>3.5</mn><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mn>0.5</mn><mi>x</mi></mrow></msup></mrow></math>", "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><msup><mi>f</mi><mo lspace=\"0em\" rspace=\"0em\" class=\"tml-prime tml-lrg-pad\">′</mo></msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>2</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mn>9.5140</mn></mrow></math>"])}
          ${ex(t('The errors', 'الأخطاء'), ["<span class=\"mw mw-d\"><math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><msub><mi>E</mi><mi>t</mi></msub></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mn>9.5140</mn><mo>−</mo><mn>10.2646</mn></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>0.7506</mn></mstyle></math></span>", "<span class=\"mw mw-d\"><math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><msub><mi>ϵ</mi><mi>t</mi></msub></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mstyle displaystyle=\"false\" scriptlevel=\"0\"><mfrac><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>0.7506</mn></mrow><mn>9.5140</mn></mfrac></mstyle></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>0.07889</mn></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>7.89</mn><mi>%</mi></mstyle></math></span>"], true)}
          ${S('The absolute relative true error is 7.89%. ‡ The book gets 0.078895, then writes 0.0758895 and 7.58895%. The correct value is <b>7.8895%</b>.', 'النسبي من غير إشارة ' + b('7.89%') + '. ‡ الكتاب حسبها ' + b('0.078895') + ' وبعدين كتب ' + b('0.0758895') + ' و ' + b('7.58895%') + '. الصح <b>' + b('7.8895%') + '</b>.')}
          <${Box} kind="brain">${S('Put ' + "<math><mrow><mn>7</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>6</mn></mrow></msup></mrow></math>" + ' in place of 7. The true error becomes a million times smaller, but the relative error is still 7.89%. <b>The size of ' + "<math><msub><mi>E</mi><mi>t</mi></msub></math>" + ' alone does not show how bad the error is.</b>', 'حط ' + "<math><mrow><mn>7</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>6</mn></mrow></msup></mrow></math>" + ' مكان الـ 7. الخطأ هيصغر مليون مرة، بس النسبي لسه ' + b('7.89%') + '. <b>حجم الخطأ لوحده مش بيقول هو وحش قد إيه.</b>')}</${Box}>`),

        page(exam(mq('q-e', /,theerrore=Δxis$/), mq('q-Et', /truevalue9\.5140/)), t('Here the sign stays', 'هنا الإشارة بتفضل')),

        page(fig('nu-1-slope', 'Shrink h and watch the error', 'صغّر h وشوف الخطأ')),

        page(html`
          <${H1}>${t('Nobody knows the true value', 'القيمة الحقيقية مش مع حد')}</${H1}>
          <${Talk} who="dev">${X('If I knew the true value, why would I need the method?', 'لو أنا عارف القيمة الحقيقية، محتاج الطريقة ليه؟')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('Exactly. So compare each result with <b>the one before it</b>.', 'بالظبط. فقارن كل نتيجة <b>باللي قبلها</b>.')}</${Talk}>
          <${Def}>${X('<b>Approximate error</b><br/>' + "<math><msub><mi>E</mi><mi>a</mi></msub></math>" + ' = present approximation − previous approximation<br/><b>Relative approximate error</b>' + "<span class=\"mw mw-d\"><math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><msub><mi>ϵ</mi><mi>a</mi></msub></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mfrac><msub><mi>E</mi><mi>a</mi></msub><mtext>present approximation</mtext></mfrac></mstyle></math></span>", '<b>الخطأ التقريبي</b> ' + "<math><msub><mi>E</mi><mi>a</mi></msub></math>" + '<br/>هو النتيجة الحالية ناقص اللي قبلها.<br/><b>والنسبي منه</b>:' + "<span class=\"mw mw-d\"><math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><msub><mi>ϵ</mi><mi>a</mi></msub></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mfrac><msub><mi>E</mi><mi>a</mi></msub><mtext>present approximation</mtext></mfrac></mstyle></math></span>")}</${Def}>
          <${Box} kind="watch">${S('Divide by the <b>present</b> one, not the previous one.', 'اقسم على <b>الحالية</b>، مش اللي قبلها.')}</${Box}>`, t('Approximate error', 'الخطأ التقريبي')),

        page(html`
          <${H2}>${t('The same slope, h halved', 'نفس الميل بنص الـ h')}</${H2}>
          <${TB} head=${true} ltr=${true} cols="1fr 1fr 1fr" rows=${[['', 'h', "f ′(2)"], [t('previous', 'القديمة'), '0.3', '10.2646'], [t('present', 'الحالية'), '0.15', '9.8799']]} />
          ${ex(t('Book Examples 3 and 4', 'أمثلة الكتاب 3 و 4'), ["<span class=\"mw mw-d\"><math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><msub><mi>E</mi><mi>a</mi></msub></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mn>9.8799</mn><mo>−</mo><mn>10.2646</mn></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>0.3847</mn></mstyle></math></span>", "<span class=\"mw mw-d\"><math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><msub><mi>ϵ</mi><mi>a</mi></msub></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mstyle displaystyle=\"false\" scriptlevel=\"0\"><mfrac><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>0.3847</mn></mrow><mn>9.8799</mn></mfrac></mstyle></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>0.03894</mn></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>3.894</mn><mi>%</mi></mstyle></math></span>"], true)}
          <${Box} kind="watch">${S('<b>Two different things look alike.</b> The slides\' ' + "<math><msub><mi>ε</mi><mi>a</mi></msub></math>" + ' compares the approximation with the <b>true value</b>. The book\'s ' + "<math><msub><mi>ϵ</mi><mi>a</mi></msub></math>" + ' compares <b>two approximations</b>. Both divide by the (newest) approximate value.', '<b>حاجتين شبه بعض.</b> بتاع السلايدز ' + "<math><msub><mi>ε</mi><mi>a</mi></msub></math>" + ' بيقارن التقريبي <b>بالحقيقي</b>. وبتاع الكتاب ' + "<math><msub><mi>ϵ</mi><mi>a</mi></msub></math>" + ' بيقارن <b>تقريبين ببعض</b>. والاتنين بيقسموا على القيمة التقريبية (الأحدث).')}</${Box}>`),

        page(fig('nu-1-halve', 'Halve h again and again', 'نصّف الـ h كذا مرة')),

        page(html`
          <${H1}>${t('When do I stop?', 'أوقف إمتى؟')}</${H1}>
          <${Def}>${X('Choose a limit ' + "<math><msub><mi>ϵ</mi><mi>s</mi></msub></math>" + ' before you start: the <b>pre-specified tolerance</b>. After each iteration compute ' + "<math><mrow><mi>|</mi><msub><mi>ϵ</mi><mi>a</mi></msub><mi>|</mi></mrow></math>" + ' and stop when' + "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>|</mi><msub><mi>ϵ</mi><mi>a</mi></msub><mi>|</mi><mo>≤</mo><msub><mi>ϵ</mi><mi>s</mi></msub></mrow></math>", 'اختار حد ' + "<math><msub><mi>ϵ</mi><mi>s</mi></msub></math>" + ' قبل ما تبدأ، واسمه الـ <b>pre-specified tolerance</b>. بعد كل iteration احسب ' + "<math><mrow><mi>|</mi><msub><mi>ϵ</mi><mi>a</mi></msub><mi>|</mi></mrow></math>" + ' ووقف لما' + "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>|</mi><msub><mi>ϵ</mi><mi>a</mi></msub><mi>|</mi><mo>≤</mo><msub><mi>ϵ</mi><mi>s</mi></msub></mrow></math>")}</${Def}>
          <${H2}>${t('How many digits are correct?', 'كام رقم صح؟')}</${H2}>
          <${Def}>${X('If' + "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>|</mi><msub><mi>ϵ</mi><mi>a</mi></msub><mi>|</mi><mo>≤</mo><mn>0.5</mn><mo>×</mo><msup><mn>10</mn><mrow><mn>2</mn><mo>−</mo><mi>m</mi></mrow></msup><mspace width=\"0.1667em\"></mspace><mi>%</mi></mrow></math>" + 'then <b>at least</b> ' + "<math><mi>m</mi></math>" + ' significant digits are correct.', 'لو' + "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>|</mi><msub><mi>ϵ</mi><mi>a</mi></msub><mi>|</mi><mo>≤</mo><mn>0.5</mn><mo>×</mo><msup><mn>10</mn><mrow><mn>2</mn><mo>−</mo><mi>m</mi></mrow></msup><mspace width=\"0.1667em\"></mspace><mi>%</mi></mrow></math>" + 'يبقى <b>على الأقل</b> ' + "<math><mi>m</mi></math>" + ' أرقام معنوية صح.')}</${Def}>
          <${TB} head=${true} ltr=${true} cols="1fr 1fr 1fr 1fr" rows=${[["<math><mi>m</mi></math>", '2', '3', '4'], [t('limit', 'الحد'), '0.5%', '0.05%', '0.005%']]} />
          <${Grow} />
          <${Hand}>${t('One more digit, a limit ten times smaller.', 'كل رقم زيادة، الحد بيصغر عشر مرات.')}</${Hand}>`, t('Tolerance and digits', 'الـ tolerance والأرقام')),

        page(html`
          <${H2}>${X('Book Example 5: ' + "<math><msup><mi>e</mi><mn class=\"tml-sml-pad\">0.7</mn></msup></math>", 'مثال 5 في الكتاب: ' + "<math><msup><mi>e</mi><mn class=\"tml-sml-pad\">0.7</mn></msup></math>")}</${H2}>
          <${P} small=${true}>${X('Add terms of the series:', 'بنجمع حدود المتسلسلة:')}${T("<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><msup><mi>e</mi><mi class=\"tml-sml-pad\">x</mi></msup><mo>=</mo><mn>1</mn><mo>+</mo><mi>x</mi><mo>+</mo><mfrac><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mrow><mn>2</mn><mo form=\"postfix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">!</mo></mrow></mfrac><mo>+</mo><mi>⋯</mi></mrow></math>")}${X('Five terms give 2.0122, six terms give 2.0136.', 'خمس حدود بيدوا ' + b('2.0122') + '، وست حدود بيدوا ' + b('2.0136') + '.')}</${P}>
          ${ex(t('Compare the two', 'قارن الاتنين'), ["<span class=\"mw mw-d\"><math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mi>|</mi><msub><mi>ϵ</mi><mi>a</mi></msub><mi>|</mi></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">|</mo><mfrac><mrow><mn>2.0136</mn><mo>−</mo><mn>2.0122</mn></mrow><mn>2.0136</mn></mfrac><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">|</mo></mrow><mo>×</mo><mn>100</mn></mstyle></math></span>", "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mo>=</mo><mn>0.0695</mn><mi>%</mi></mrow></math>"], true)}
          ${ex(t('Read the limits', 'بص على الحدود'), [t('0.0695% ≤ 0.5% ✓ (2 digits)', 'رقمين: ' + b('0.0695% ≤ 0.5%') + ' ✓'), t('0.0695% is more than 0.05% ✗ (3 digits)', 'تلاتة: ' + b('0.0695%') + ' أكبر من ' + b('0.05%') + ' ✗')])}
          <${P}>${X('So <b>at least 2</b> significant digits are correct.', 'يبقى <b>على الأقل رقمين</b> معنويين صح.')}</${P}>
          <${Grow} />
          <${Hand}>${t('The true value is 2.01375: better than promised.', 'الحقيقي 2.01375 يعني النتيجة أحسن من الضمان.')}</${Hand}>`),

        page(fig('nu-1-series', 'Add terms, earn digits', 'زود حدود واكسب أرقام')),

        page(exam(mq('q-Ea', /^Twosuccessiveapproximations/), mq('q-m2', /^Sixtermsoftheseries/)), t('Questions from the book', 'أسئلة من الكتاب')),

        page(html`
          <${H1}>${t('Two troublemakers', 'اتنين بيعملوا المشاكل')}</${H1}>
          ${S('Two sources of error belong to numerical methods themselves: <b>(1) round-off error</b> and <b>(2) truncation error</b>. Others come from outside: a wrong model, mistakes in programs, bad measurements.', 'فيه مصدرين للخطأ جوه الطرق العددية نفسها: الـ <b>round-off error</b> والـ <b>truncation error</b>. أما النموذج الغلط والبرنامج الغلط والقياس الوحش فدي أخطاء من بره.')}
          <${Def}>${X('<b>Round-off error</b> is caused because <b>a computer can only represent a number approximately</b>.', 'الـ <b>round-off error</b> سببه إن <b>الكمبيوتر بيقدر يمثل الرقم بشكل تقريبي بس</b>.')}</${Def}>
          ${ex(t('Store ' + "<math><mfrac><mn>1</mn><mn>3</mn></mfrac></math>" + ' as 0.333333', 'خزن ' + "<math><mfrac><mn>1</mn><mn>3</mn></mfrac></math>" + ' على إنه ' + b('0.333333')), ["<span class=\"mw mw-d\"><math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mstyle displaystyle=\"false\" scriptlevel=\"0\"><mfrac><mn>1</mn><mn>3</mn></mfrac></mstyle><mo>−</mo><mn>0.333333</mn></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mn>0.000000333</mn><mi>…</mi></mstyle></math></span>"], true)}
          ${S("<math><mi>π</mi></math>" + ' and ' + "<math><msqrt><mn>2</mn></msqrt></math>" + ' must also be approximated.', 'ونفس الكلام في ' + "<math><mi>π</mi></math>" + ' و ' + "<math><msqrt><mn>2</mn></msqrt></math>" + '، لازم يتقربوا.')}
          <${Grow} />
          <${Talk} who="mem">${X('I have a fixed number of places. The digits that do not fit fall off.', 'أنا عندي عدد خانات ثابت. الأرقام اللي متكفيش بتقع مني.')}</${Talk}>`, t('Round-off error', 'الـ round-off')),

        page(html`
          <${H2}>${t('A tiny error, 28 lives', 'خطأ صغير و 28 روح')}</${H2}>
          ${S('1991: the <b>Patriot</b> missile system counted time in tenths of a second and stored ' + "<math><mfrac><mn>1</mn><mn>10</mn></mfrac></math>" + ' in a <b>24-bit register</b>. The error was only ' + "<math><mrow><mn>9.537</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>8</mn></mrow></msup></mrow></math>" + ' s in each tenth.', 'سنة 1991: نظام صواريخ <b>Patriot</b> كان بيعد الوقت بعُشر الثانية، ومخزن ' + "<math><mfrac><mn>1</mn><mn>10</mn></mfrac></math>" + ' في <b>register من 24 bit</b>. الخطأ كان ' + "<math><mrow><mn>9.537</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>8</mn></mrow></msup></mrow></math>" + ' ثانية بس في كل عُشر.')}
          ${ex(t('After 100 hours without a restart', 'بعد 100 ساعة من غير restart'), ["<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mn>9.537</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>8</mn></mrow></msup><mo>×</mo><mn>10</mn><mo>×</mo><mn>3600</mn><mo>×</mo><mn>100</mn></mrow></math>", "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mo>=</mo><mn>0.3433</mn><mtext> s</mtext></mrow></math>"], true)}
          <${TB} cols="1.6fr 1fr" rows=${[[t('range gate shifted by', 'إزاحة الـ range gate'), b('687 m')], [t('"out of range" beyond', 'يتحسب بره المدى بعد'), b('137 m')]]} />
          <${P}>${X('The incoming missile was <b>not intercepted</b> and 28 people died.', 'الصاروخ اللي جاي <b>متصدش</b>، ومات 28 شخص.')}</${P}>
          <${Grow} />
          <${Hand} red=${true}>${t('Small errors can grow.', 'الخطأ الصغير ممكن يكبر.')}</${Hand}>`),

        page(fig('nu-1-patriot', 'Let the clock run', 'سيب الساعة شغالة')),

        page(html`
          <${H1}>${t('Cut short', 'اتقطعت بدري')}</${H1}>
          <${Def}>${X('<b>Truncation error</b> is the error caused by <b>truncating (cutting short) a mathematical procedure</b>. It exists even with perfect arithmetic.', 'الـ <b>truncation error</b> هو الخطأ اللي سببه <b>إننا قطعنا عملية رياضية قبل ما تخلص</b>. بيحصل حتى لو الحساب مظبوط مية في المية.')}</${Def}>
          <${P} small=${true}>${X('<b>1. A series.</b> ' + "<math><msup><mi>e</mi><mi class=\"tml-sml-pad\">x</mi></msup></math>" + ' has infinitely many terms. Take three:', '<b>المتسلسلة.</b> الـ ' + "<math><msup><mi>e</mi><mi class=\"tml-sml-pad\">x</mi></msup></math>" + ' حدودها مش بتخلص. ناخد تلاتة:')}${T("<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><msup><mi>e</mi><mi class=\"tml-sml-pad\">x</mi></msup><mo>≈</mo><mn>1</mn><mo>+</mo><mi>x</mi><mo>+</mo><mfrac><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mrow><mn>2</mn><mo form=\"postfix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">!</mo></mrow></mfrac></mrow></math>")}${X('The truncation error is all that we threw away:', 'والـ truncation error هو كل اللي رميناه:')}${T("<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mfrac><msup><mi>x</mi><mn class=\"tml-sml-pad\">3</mn></msup><mrow><mn>3</mn><mo form=\"postfix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">!</mo></mrow></mfrac><mo>+</mo><mfrac><msup><mi>x</mi><mn class=\"tml-sml-pad\">4</mn></msup><mrow><mn>4</mn><mo form=\"postfix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">!</mo></mrow></mfrac><mo>+</mo><mi>⋯</mi></mrow></math>")}</${P}>
          <${Grow} />
          <${Talk} who="cpu">${X('Even with a million digits I would be wrong here. You stopped the mathematics, not me.', 'حتى لو معايا مليون رقم هطلع غلط هنا. إنت اللي وقفت الرياضة، مش أنا.')}</${Talk}>`, t('Truncation error', 'الـ truncation')),

        page(html`
          <${H2}>${X('Controlling it: ' + "<math><msup><mi>e</mi><mn class=\"tml-sml-pad\">1.2</mn></msup></math>", 'نتحكم فيه إزاي: ' + "<math><msup><mi>e</mi><mn class=\"tml-sml-pad\">1.2</mn></msup></math>")}</${H2}>
          ${S('Add terms until ' + "<math><mrow><mi>|</mi><msub><mi>ϵ</mi><mi>a</mi></msub><mi>|</mi></mrow></math>" + ' is small enough. We want less than <b>1%</b>.', 'بنزود حدود لحد ما ' + "<math><mrow><mi>|</mi><msub><mi>ϵ</mi><mi>a</mi></msub><mi>|</mi></mrow></math>" + ' تصغر كفاية. عايزين أقل من <b>' + b('1%') + '</b>.')}
          <${TB} head=${true} ltr=${true} cols=".6fr 1fr 1.1fr 1.2fr" rows=${[['n', "<math><msup><mi>e</mi><mn class=\"tml-sml-pad\">1.2</mn></msup></math>", "<math><msub><mi>E</mi><mi>a</mi></msub></math>", "<math><mrow><mi>|</mi><msub><mi>ϵ</mi><mi>a</mi></msub><mi>|</mi></mrow></math>" + ' %'], ['1', '1', '', ''], ['2', '2.2', '1.2', '54.545 ‡'], ['3', '2.92', '0.72', '24.658'], ['4', '3.208', '0.288', '8.9776'], ['5', '3.2944', '0.0864', '2.6226'], ['6', '3.3151', '0.020736', '<b>0.62550</b>']]} />
          <${P}>${X('<b>6 terms</b> are needed for less than 1%.', 'محتاجين <b>6 حدود</b> عشان ننزل عن ' + b('1%') + '.')}</${P}>
          ${S('‡ The book prints 54.546 in the second row; ' + "<math><mfrac><mn>1.2</mn><mn>2.2</mn></mfrac></math>" + ' is 54.545%.', '‡ الكتاب كاتب ' + b('54.546') + ' في الصف التاني، و ' + "<math><mfrac><mn>1.2</mn><mn>2.2</mn></mfrac></math>" + ' بتساوي ' + b('54.545%') + '.')}
          <${Grow} />
          <${Hand}>${t('n is the number of terms.', 'حرف n هو عدد الحدود.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Two more places where we cut', 'مكانين كمان بنقطع فيهم')}</${H2}>
          ${ex(t('2. A derivative: ' + "<math><mrow><mi>f</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>x</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup></mrow></math>" + ' at 3', 'التفاضل: ' + "<math><mrow><mi>f</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>x</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup></mrow></math>" + ' عند 3'), [t('We need ' + "<math><mrow><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><mi>x</mi><mo>→</mo><mn>0</mn></mrow></math>" + ' but use a finite step, 0.2:', 'المفروض ' + "<math><mrow><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><mi>x</mi><mo>→</mo><mn>0</mn></mrow></math>" + ' بس بناخد خطوة حقيقية ' + b('0.2') + ':'), "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mfrac><mrow><msup><mn>3.2</mn><mn>2</mn></msup><mo>−</mo><msup><mn>3</mn><mn>2</mn></msup></mrow><mn>0.2</mn></mfrac><mo>=</mo><mfrac><mn>1.24</mn><mn>0.2</mn></mfrac><mo>=</mo><mn>6.2</mn></mrow></math>", t('Exact: 6. Truncation error: ' + "<math><mrow><mn>6</mn><mo>−</mo><mn>6.2</mn><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>0.2</mn></mrow></math>", 'الصح 6، يبقى الخطأ ' + "<math><mrow><mn>6</mn><mo>−</mo><mn>6.2</mn><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>0.2</mn></mrow></math>")], true)}
          ${ex(t('3. An integral: ' + "<math><mrow><msubsup><mo movablelimits=\"false\">∫</mo><mn>3</mn><mn>9</mn></msubsup><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mi>d</mi><mi>x</mi><mo>=</mo><mn>234</mn></mrow></math>", 'التكامل: ' + "<math><mrow><msubsup><mo movablelimits=\"false\">∫</mo><mn>3</mn><mn>9</mn></msubsup><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mi>d</mi><mi>x</mi><mo>=</mo><mn>234</mn></mrow></math>"), [t('Two rectangles of width 3, heights at 3 and 6:', 'مستطيلين عرضهم 3، والارتفاع عند 3 وعند 6:'), "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><msup><mn>3</mn><mn>2</mn></msup><mo>⋅</mo><mn>3</mn><mo>+</mo><msup><mn>6</mn><mn>2</mn></msup><mo>⋅</mo><mn>3</mn><mo>=</mo><mn>27</mn><mo>+</mo><mn>108</mn><mo>=</mo><mn>135</mn></mrow></math>", t('Truncation error: ' + "<math><mrow><mn>234</mn><mo>−</mo><mn>135</mn><mo>=</mo><mn>99</mn></mrow></math>", 'الخطأ: ' + "<math><mrow><mn>234</mn><mo>−</mo><mn>135</mn><mo>=</mo><mn>99</mn></mrow></math>")], true)}
          ${S('In the book\'s figure the rectangles lie below the curve. More rectangles make the error smaller.', 'في رسمة الكتاب المستطيلات تحت المنحنى. وكل ما نزود مستطيلات الخطأ يصغر.')}`),

        page(fig('nu-1-rects', 'Fill the gap with rectangles', 'املا الفراغ بمستطيلات')),

        page(html`
          <${Interview} title=${t('Head First interviews the two errors', 'لقاء مع الخطأين')} sub=${X('This week: round-off and truncation, on one sofa.', 'الأسبوع ده: الـ round-off والـ truncation على كنبة واحدة.')} lines=${A ? [
            ['المذيع', 'مين فيكم موجود في كل كمبيوتر؟'], ['الـ round-off', 'أنا. طول ما عدد الـ digits محدود أنا موجود.'], ['الـ truncation', 'وأنا موجود حتى على الورق، أول ما تقول "كفاية كده".'],
            ['المذيع', 'إزاي الناس تقلل منكم؟'], ['الـ round-off', 'بأرقام أكتر في التخزين.'], ['الـ truncation', 'بحدود أكتر، أو خطوة أصغر، أو مستطيلات أكتر.'], ['المذيع', 'لخصوا نفسكم في سطر.'], ['الـ round-off', '<b>تخزين الأرقام</b> بعدد خانات قليل.'], ['الـ truncation', '<b>إيقاف الرياضة</b> بدري.']
          ] : [
            ['Head First', 'Which of you lives in every computer?'], ['Round-off', 'I do. As long as the number of digits is limited, I am there.'], ['Truncation', 'I exist even on paper, the moment you say "that is enough".'],
            ['Head First', 'How do people reduce you?'], ['Round-off', 'With more digits.'], ['Truncation', 'With more terms, a smaller step, or more rectangles.'], ['Head First', 'One line each, please.'], ['Round-off', '<b>Storing numbers</b> with few digits.'], ['Truncation', '<b>Stopping the mathematics</b> early.']]} />`, t('Round-off or truncation?', 'أنهي نوع؟')),

        page(html`
          <${Box} kind="pencil">${S('<b>R</b> for round-off, <b>T</b> for truncation:', 'اختار <b>R</b> للـ round-off و <b>T</b> للـ truncation:')}</${Box}>
          <${Sort} id="rt" bins=${[['R', 'round-off'], ['T', 'truncation']]} items=${A ? [['التلت متخزن ' + b('0.333333'), 0], ['تلات حدود من ' + b('e<sup>x</sup>'), 1], ['عُشر الثانية في 24 bit', 0], ['مستطيلين تحت ' + b('x²'), 1], ['استخدام ' + b('π = 3.142'), 0], ['الميل بخطوة ' + b('0.2'), 1]]
            : [['1/3 stored as 0.333333', 0], ['Three terms of e<sup>x</sup>', 1], ['One tenth in 24 bits', 0], ['Two rectangles under x²', 1], ['Using 3.142 for π', 0], ['A slope with a step of 0.2', 1]]} />
          <${Grow} />
          <${Hand}>${t('Ask: were digits lost, or steps?', 'اسأل نفسك: اللي ضاع أرقام ولا خطوات؟')}</${Hand}>`),

        page(html`<${Dumb} qa=${A ? [
          ['أستخدم أنهي خطأ في الامتحان؟', 'لو كاتب the error أو absolute error يبقى ' + "<math><mrow><mi>|</mi><mi>x</mi><mo>−</mo><msub><mi>x</mi><mi>a</mi></msub><mi>|</mi></mrow></math>" + '. لو كاتب relative شوف هتقسم على مين.'],
          ['لو الرقم اللي بيقرر 4 وبعده 9؟', 'نقطع برضه. رقم واحد بس بيقرر: ' + b('0.44449') + ' بتبقى ' + b('0.444') + ' لتلات أرقام عشرية.'],
          ['ليه ' + b('0.0000') + ' مش 0 وخلاص؟', 'عشان السؤال طالب 4 أرقام عشرية، فبنكتبهم كلهم.'],
          ['الخطأ النسبي ليه وحدة؟', 'لأ، الوحدات بتتشطب. أما الخطأ والخطأ المطلق فبوحدة ' + "<math><mi>x</mi></math>" + '.']
        ] : [
          ['Which error does the exam want?', '"The error" or "absolute error": ' + "<math><mrow><mi>|</mi><mi>x</mi><mo>−</mo><msub><mi>x</mi><mi>a</mi></msub><mi>|</mi></mrow></math>" + '. "Relative": check what to divide by.'],
          ['What if the deciding digit is 4 and a 9 follows it?', 'Still down. Only one digit decides: 0.44449 is 0.444 to 3 decimals.'],
          ['Why write 0.0000 and not simply 0?', 'The question asks for 4 decimal places, so all four are written.'],
          ['Does a relative error have a unit?', 'No, the units cancel. The error and the absolute error have the unit of ' + "<math><mi>x</mi></math>" + '.']]} />`, t('No dumb questions', 'أسئلة')),

        page(html`
          <${Bullets} items=${A ? [
            'التقريب: أول رقم هترميه. من 0 لـ 4 اقطع، ومن 5 لـ 9 زود واحد.', 'الـ d.p. من بعد العلامة، والـ s.f. من أول رقم مش صفر.', 'قرب في الآخر بس، ومرة واحدة.', 'الخطأ ' + "<math><mrow><mi>e</mi><mo>=</mo><mi>x</mi><mo>−</mo><msub><mi>x</mi><mi>a</mi></msub></mrow></math>" + ' والمطلق ' + "<math><mrow><mi>δ</mi><mo>=</mo><mi>|</mi><mi>x</mi><mo>−</mo><msub><mi>x</mi><mi>a</mi></msub><mi>|</mi></mrow></math>" + '.', 'النسبي: ' + "<math><msub><mi>ε</mi><mi>t</mi></msub></math>" + ' بالقسمة على الحقيقي، و ' + "<math><msub><mi>ε</mi><mi>a</mi></msub></math>" + ' على التقريبي.',
            'من غير القيمة الحقيقية: الحالي ناقص القديم، والقسمة على الحالي.', 'وقف لما ' + "<math><mrow><mi>|</mi><msub><mi>ϵ</mi><mi>a</mi></msub><mi>|</mi><mo>≤</mo><msub><mi>ϵ</mi><mi>s</mi></msub></mrow></math>" + '. حد الرقمين ' + b('0.5%') + ' والتلاتة ' + b('0.05%') + '.', 'الـ round-off من تخزين الأرقام، والـ truncation من قطع الرياضة.'
          ] : [
            'Rounding: look at the first digit you drop. 0 to 4 chop, 5 to 9 add 1.', 'd.p. count from the point, s.f. from the first nonzero digit.', 'Round once, and only at the end.', 'Error ' + "<math><mrow><mi>e</mi><mo>=</mo><mi>x</mi><mo>−</mo><msub><mi>x</mi><mi>a</mi></msub></mrow></math>" + ', absolute error ' + "<math><mrow><mi>δ</mi><mo>=</mo><mi>|</mi><mi>x</mi><mo>−</mo><msub><mi>x</mi><mi>a</mi></msub><mi>|</mi></mrow></math>" + '.', 'Relative: ' + "<math><msub><mi>ε</mi><mi>t</mi></msub></math>" + ' divides by the true value, ' + "<math><msub><mi>ε</mi><mi>a</mi></msub></math>" + ' by the approximate one.',
            'No true value? Present minus previous, divided by the present.', 'Stop when ' + "<math><mrow><mi>|</mi><msub><mi>ϵ</mi><mi>a</mi></msub><mi>|</mi><mo>≤</mo><msub><mi>ϵ</mi><mi>s</mi></msub></mrow></math>" + '. 0.5% gives 2 digits, 0.05% gives 3.', 'Round-off: storing numbers. Truncation: stopping the mathematics.']} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('Error: under control', 'الخطأ: تحت السيطرة')}</${H1}>
            <${P}>${t('You know how wrong an answer is. Now see how right yours are.', 'بقيت تعرف الإجابة غلط بقد إيه. شوف بقى إجاباتك صح بقد إيه.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [1], t: Date.now() } }}>${t('Take the Lecture 1 quiz', 'حل كويز المحاضرة 1')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 1, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 1, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
