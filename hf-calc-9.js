// Head First chapter for Calculus Lecture 9 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Methods of Integration: which method, substitution, f(ax+b), completing the square, by parts (ILATE, tabular, the returning integral), partial fractions, cover-up,
// and definite integrals. Every example, sheet item and exam question comes from the lecture's notes; analogies and drills marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.calc = H.chapters.calc || {};
  const { html, T } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-calc9')) {
    const s = document.createElement('style'); s.id = 'hf-css-calc9';
    s.textContent = `
.hfb .hfp math.tml-display{ margin:.28em 0; overflow:hidden; } .hfb .hfp .mw-d{ margin:.2em 0; line-height:1.9; }
.hfb .hfp math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.32em; } .hfb .hfp .hf-mcq math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.16em; } .hfb .hfp .hf-calc9-rp .w math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.1em; } .hfb .hfp .hf-calc9-sh math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.16em; }
.hfb .hf-calc9-ex{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 10px 6px; background:var(--paper); }
.hfb .hf-calc9-ex.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 26%, transparent); }
.hfb .hf-calc9-ex > b.t{ display:block; font:800 13.5px/1.25 var(--body); color:var(--hf-k); margin-bottom:2px; }
.hfb .hf-calc9-ex > p{ margin:0; font-size:14px; line-height:1.4; color:var(--ink); } .hf-ar .hf-calc9-ex > p, .hf-ar .hf-calc9-ex > b.t{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-calc9-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-calc9-tb > span{ padding:4px 8px; font-size:13.8px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; display:flex; align-items:center; }
.hfb .hf-calc9-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-calc9-tb > span.k{ background:var(--hf-grey); font-weight:600; }
.hf-ar .hf-calc9-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-calc9-ol{ display:grid; gap:4px; margin:0; padding:0; list-style:none; counter-reset:c3; }
.hfb .hf-calc9-ol li{ position:relative; padding-left:26px; font-size:14px; line-height:1.38; color:var(--ink); counter-increment:c3; }
.hfb .hf-calc9-ol li::before{ content:counter(c3); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-calc9-ol li{ padding-left:0; padding-right:26px; line-height:1.58; font-family:"IBM Plex Sans Arabic", var(--body); } .hf-ar .hf-calc9-ol li::before{ left:auto; right:0; top:2px; }
.hfb .hf-calc9-rp{ display:grid; gap:4px; direction:ltr; }
.hfb .hf-calc9-rp .q{ margin:0; font:600 13.8px/1.35 var(--body); color:var(--ink); } .hfb .hf-calc9-rp .q small{ font:600 12.5px/1 var(--body); color:var(--graphite); }
.hfb .hf-calc9-rp .os{ display:grid; gap:4px; margin-top:3px; }
.hfb .hf-calc9-rp .tf{ display:grid; grid-template-columns:minmax(0,1fr) 112px; gap:8px; align-items:center; } .hfb .hf-calc9-rp .tf .os{ margin:0; }
.hfb .hf-calc9-rp .os button{ font:600 13.5px/1.2 var(--body); min-height:32px; padding:3px 4px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:center; }
.hfb .hf-calc9-rp .os button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); } .hfb .hf-calc9-rp .os button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 11%, var(--paper)); }
.hfb .hf-calc9-rp .w{ margin:0; min-height:50px; border-left:3px solid var(--hf-k); padding-left:9px; font-size:13.5px; line-height:1.36; color:var(--ink); }
.hf-ar .hf-calc9-rp .w[dir=rtl]{ border-left:0; padding-left:0; border-right:3px solid var(--hf-k); padding-right:9px; font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-calc9-svg text{ direction:ltr; unicode-bidi:isolate; }
.hfb .hf-calc9-svg{ display:block; width:100%; height:auto; } .hfb .hf-calc9-svg text{ fill:var(--ink); font:600 14.5px var(--body); }
.hfb .hf-calc9-svg .c{ fill:none; stroke:var(--hf-k); stroke-width:3; } .hfb .hf-calc9-svg .l{ fill:none; stroke:var(--hf-red); stroke-width:2.4; } .hfb .hf-calc9-svg .g{ fill:none; stroke:var(--graphite); stroke-width:1.3; }
`;
    document.head.appendChild(s);
  }

  const strip = s => String(s).replace(/<[^>]+>/g, '');
  const noref = s => String(s).replace(/\s*\(L\d[^()]*\)\s*$/, '');
  const Ex = ({ t, k, children }) => html`<div className=${'hf-calc9-ex hf-in' + (k ? ' k' : '')}>${t && html`<b className="t">${T(t)}</b>`}${[].concat(children).filter(Boolean).map((x, i) => html`<p key=${i}>${typeof x === 'string' ? T(x) : x}</p>`)}</div>`;
  const TB = ({ cols, rows, head }) => html`<div className="hf-calc9-tb hf-in" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
  const OL = ({ items }) => html`<ol className="hf-calc9-ol hf-in">${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;

  const shortSrc = s => strip(s).replace(/^Exam /, '').replace(/, Exam /g, ', ').replace(/ Model B/g, ' B');
  // several short questions of the doctors on one page: every one is answered on its own, and the reason of the last tap is shown below
  function Rapid({ id, qs, cols = 4 }) {
    const ar = useAr(), [p, setP] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null);
    const why = last == null ? null : ar && qs[last][1] ? qs[last][1][p[last]] : qs[last][0].o[p[last]][1];
    return html`<div className="hf-calc9-rp hf-in">${qs.map(([q], i) => html`<div key=${i} className=${q.o.length === 2 ? 'tf' : ''}><p className="q">${T((i + 1) + '. ' + q.q)} <small>${qs.length === 1 ? strip(q.src) : shortSrc(q.src)}</small></p>
        <div className="os" style=${{ gridTemplateColumns: `repeat(${q.o.length === 2 ? 2 : [].concat(cols)[i] || [].concat(cols)[0]}, minmax(0,1fr))` }}>${q.o.map((o, j) => html`<button key=${j} className=${p[i] == null ? '' : j === q.a ? 'ok' : j === p[i] ? 'no' : ''} aria-pressed=${String(p[i] === j)} onClick=${() => { if (p[i] == null) setP(Object.assign({}, p, { [i]: j })); setLast(i); }}>${T(o[0])}</button>`)}</div></div>`)}
      <p className="w" dir=${ar ? 'rtl' : 'ltr'}>${why ? T((ar ? 'سؤال ' : 'Question ') + (last + 1) + ': ' + noref(why)) : ar ? 'اختار إجابة، والسبب هيظهر هنا.' : 'Pick an answer and the reason appears here.'}</p></div>`;
  }

  H.chapters.calc[9] = {
    title: 'Methods of Integration', kicker: 'Chapter 9', run: 'substitution, parts, fractions',
    ar: { title: 'طرق التكامل', kicker: 'الفصل 9', run: 'التعويض والتجزئة والكسور' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, Go } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 9), arQ = ((window.AR && window.AR.calc && window.AR.calc.lectures && window.AR.calc.lectures[9]) || {}).quiz || [];
      const norm = s => strip(s).replace(/[\s\u2061]+/g, '');
      const find = re => lec.quiz.findIndex(x => x.src && re.test(norm(x.q)));   // the doctors' questions; the pattern sees the text without spaces and tags
      const get = re => { const i = find(re), q = lec.quiz[i]; return q ? [Object.assign({}, q, { o: q.o.map(o => [o[0], noref(o[1])]) }), arQ[i] && arQ[i].map(noref)] : null; };
      const mq = (id, re) => { const g = get(re); return g && html`<${MCQ} id=${id} q=${g[0]} why=${g[1]} />`; };
      const rq = (id, cols, ...res) => html`<${Rapid} id=${id} cols=${cols} qs=${res.map(get).filter(Boolean)} />`;
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<p className="hf-p small">${X(en, ar)}</p>`;
      const ex = (tt, lines, k) => html`<${Ex} t=${tt} k=${k}>${lines}</${Ex}>`;
      const exam = (el, title) => html`<${Box} kind="exam" title=${title}>${el}</${Box}>`;
      const fromLec = t('From the lecture', 'من أمثلة المحاضرة'), from4 = t('From Sheet 4', 'من أسئلة شيت 4'), from3 = t('From Sheet 3', 'من أسئلة شيت 3'), fromBook = t('From the course book', 'من أمثلة الكتاب');
      const it = (l, m) => t(l + ') ' + m, 'المسألة ' + l + ': ' + m);
      const let_ = (u, d) => t('Let ' + u + ', so ' + d + '.', 'خد ' + u + '، يبقى ' + d + '.');
      const uv = (u, v) => t('By parts: ' + u + ', ' + v + '.', 'بالتجزئة: ' + u + ' و ' + v + '.');
      // a written exam question: where it came, the integral, and the full solution on a tap
      const wr = (id, src, q, lines) => html`<div><p className="hf-p small">${X('<b>' + src + '</b>, evaluate:', '<b>سؤال مقالي</b> <bdi dir="ltr">' + src + '</bdi>:')}</p>${T(q)}<${Reveal} id=${id}>${ex(null, lines, true)}</${Reveal}></div>`;
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('You have a table of integrals from Lecture 7. Now you meet ' + tex`\int xe^{x^2}dx` + '. It is not in the table. What could you do?', 'معاك جدول التكاملات من محاضرة 7. وقابلك ' + tex`\int xe^{x^2}dx` + ' ومش موجود في الجدول. تعمل إيه؟')}</${Box}>
          <${P} small=${true}>${X('Differentiation is a road going down: there is always a rule. Integration is the way back up, and there you must <b>choose a path</b>. This chapter gives you four paths and tells you when to take each one. (Our analogy.)', 'التفاضل زي طريق نازل: دايما فيه قاعدة. والتكامل هو الطريق وإنت راجع طالع، ولازم <b>تختار سكة</b>. الفصل ده فيه أربع سكك وبيقولك تاخد كل واحدة إمتى. (تشبيه من عندنا.)')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Solve on paper first</b>, then tap "Show the answer".', '<b>حل على ورقة الأول</b>، وبعدها اضغط "ورّيني الإجابة".')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('A small addition that the slides do not have.', 'إضافة صغيرة مش موجودة في السلايدات.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('All of Sheet 4 is solved in here!', 'شيت 4 كله محلول هنا!')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">9</span><span className="t">${A ? html`الفصل التاسع<br/>طرق التكامل` : html`Chapter nine<br/>Methods of integration`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Not in the Table? Change It Until It Is', 'مش في الجدول؟ غيّره لحد ما يبقى فيه')}</${H1}></div>
          <${Talk} who="dev">${X('So I must learn a hundred new formulas?', 'يعني لازم أحفظ ميت قانون جديد؟')}</${Talk}>
          <${Talk} who="curve" flip=${true}>${X('None. You <b>change my clothes</b> until I look like something in your table.', 'ولا واحد. إنت بس <b>بتغيّر شكلي</b> لحد ما أبقى زي حاجة في الجدول.')}</${Talk}>
          <${P} small=${true}>${X('The four methods:', 'الطرق الأربعة هي:')}</${P}>
          <${OL} items=${A ? ['التعويض <b>substitution</b>', 'إكمال المربع <b>completing the square</b>', 'التجزئة <b>integration by parts</b>', 'الكسور الجزئية <b>partial fractions</b>'] : ['<b>Substitution</b>', '<b>Completing the square</b>', '<b>Integration by parts</b>', '<b>Partial fractions</b>']} />
          <${Hand} arrow="right">${t('Each one ends in the Lecture 7 table.', 'وكلهم آخرهم جدول محاضرة 7.')}</${Hand}>`, t('Which method?', 'أنهي طريقة؟')),

        page(html`
          <${H1}>${t('Six questions, in order', 'ست أسئلة بالترتيب')}</${H1}>
          <${TB} head=${true} cols="1.5fr 1fr" rows=${[[t('Ask, and stop at the first yes', 'اسأل، وقف عند أول أيوه'), t('Use', 'استخدم')],
            [t('In the table, or can algebra put it there? ' + tex`\frac{x^2+1}{x}`, 'موجود في الجدول، أو بالتبسيط يبقى فيه؟ ' + tex`\frac{x^2+1}{x}`), t('the table', 'الجدول')],
            [t('A table function of ' + tex`ax+b` + '?', 'دالة من الجدول بس جواها ' + tex`ax+b` + '؟'), t('table, divided by a', 'الجدول، واقسم على a')],
            [t('An inner function with its derivative beside it? (a number may be missing)', 'دالة جوه ومشتقتها جنبها؟ (عادي لو ناقص رقم)'), t('substitution', 'التعويض')],
            [t('A number over a quadratic with no real factors?', 'رقم على تربيعي مابيتحللش؟'), t('complete the square, ' + tex`\tan^{-1}`, 'إكمال المربع وبعده ' + tex`\tan^{-1}`)],
            [t('Polynomial over polynomial, and the bottom factors?', 'كثيرة حدود على كثيرة حدود والمقام بيتحلل؟'), t('partial fractions', 'الكسور الجزئية')],
            [t('A product of two kinds, or ln or an inverse function alone?', 'ضرب نوعين مختلفين، أو ln أو دالة عكسية لوحدها؟'), t('by parts', 'التجزئة')]]} />
          <${Hand}>${t('Substitution is early because it is the shortest.', 'التعويض بدري لأنه أقصر سكة.')}</${Hand}>`),

        page(html`<${Fig} name="ca-method" head=${t('Tap an integral and ask', 'اختار تكامل واسأل')} />`),

        page(html`
          <${H2}>${t('Two twins, three fractions', 'اتنين شبه بعض، وتلات كسور')}</${H2}>
          ${ex(t('The twins', 'الاتنين اللي شبه بعض'), [t('The power ' + tex`x^2` + ' has derivative ' + tex`2x` + ', and x is there: <b>substitution</b>.', 'الأس ' + tex`x^2` + ' مشتقته ' + tex`2x` + '، و x موجودة: <b>تعويض</b>.'), texd`\int xe^{x^2}dx=\tfrac12e^{x^2}+c`, t('The power is only x: <b>by parts</b>.', 'الأس هنا x بس: <b>تجزئة</b>.'), texd`\int xe^x\,dx=xe^x-e^x+c`], true)}
          <${TB} cols="1.05fr 1.5fr" rows=${[[tex`\frac{2x+4}{x^2+4x+5}`, t('top = derivative of the bottom: ' + tex`\ln(x^2+4x+5)+c`, 'البسط مشتقة المقام: ' + tex`\ln(x^2+4x+5)+c`)], [tex`\frac{1}{x^2+4x+5}`, t('no real factors: complete the square', 'مابيتحللش: كمّل المربع')], [tex`\frac{5x-3}{x^2-2x-3}`, t('bottom ' + tex`(x+1)(x-3)` + ': partial fractions', 'المقام ' + tex`(x+1)(x-3)` + ': كسور جزئية')]]} />
          <${Box} kind="watch">${S('Does ' + tex`x^2+px+q` + ' factor? Compute ' + tex`p^2-4q` + '. <b>Negative:</b> square. <b>Positive:</b> fractions. <b>Zero:</b> ' + tex`(x+\tfrac p2)^2` + ', power rule. ‡', 'هل ' + tex`x^2+px+q` + ' بيتحلل؟ احسب ' + tex`p^2-4q` + '. <b>سالب:</b> كمّل المربع. <b>موجب:</b> كسور جزئية. <b>صفر:</b> ' + tex`(x+\tfrac p2)^2` + ' وقاعدة القوة. ‡')}</${Box}>`),

        page(html`
          <${Box} kind="pencil">${S('Which path? <b>S</b> substitution, <b>Q</b> square, <b>P</b> by parts, <b>F</b> fractions. (Our own drill.)', 'أنهي سكة؟ الحرف <b>S</b> تعويض، و <b>Q</b> إكمال مربع، و <b>P</b> تجزئة، و <b>F</b> كسور جزئية. (تدريب من عندنا.)')}
          <${Sort} id="s-way" bins=${[['S', t('substitution', 'تعويض')], ['Q', t('square', 'مربع')], ['P', t('by parts', 'تجزئة')], ['F', t('fractions', 'كسور')]]} items=${[[tex`\int x\cos(x^2)\,dx`, 0], [tex`\int x\cos5x\,dx`, 2], [tex`\int\frac{\ln x}{x}\,dx`, 0], [tex`\int\frac{\ln x}{x^2}\,dx`, 2], [tex`\int\frac{2}{x^2-1}\,dx`, 3], [tex`\int\frac{1}{x^2-6x+13}\,dx`, 1]]} /></${Box}>
          <${Hand}>${t('Check: differentiate your answer.', 'للتأكد: اشتق الإجابة يرجع السؤال.')}</${Hand}>`),

        page(html`
          <${H1}>${t('A new name for the inside', 'اسم جديد للي جوه')}</${H1}>
          <${P} small=${true}>${X('Let ' + tex`\int f(x)\,dx=G(x)` + '. Differentiate: ' + tex`\frac{dG(x)}{dx}=f(x)` + '. Now put ' + tex`x=x(u)` + ' and use the chain rule:', 'لو ' + tex`\int f(x)\,dx=G(x)` + ' يبقى ' + tex`\frac{dG(x)}{dx}=f(x)` + '. حط ' + tex`x=x(u)` + ' واستخدم الـ chain rule:')}</${P}>
          ${ex(null, [texd`f(x)=\frac{dG(u)}{du}\cdot\frac{du}{dx}`, texd`\frac{dG(u)}{du}=f(u)\cdot\frac{dx}{du}`])}
          <${Def}>${X('<b>The law of substitution</b>' + texd`\int f(x)\,dx=\int f(u)\,[x'(u)]\,du`, '<b>قانون التعويض</b> <bdi dir="ltr">(law of substitution)</bdi>' + texd`\int f(x)\,dx=\int f(u)\,[x'(u)]\,du`)}</${Def}>
          <${P}>${X('Replace x by u everywhere, <b>and replace dx by</b> ' + tex`\frac{dx}{du}\,du` + '.', 'شيل كل x وحط مكانها u، <b>وشيل dx وحط مكانها</b> ' + tex`\frac{dx}{du}\,du` + '.')}</${P}>
          <${Hand} red=${true}>${t('dx is not decoration. It changes too!', 'الـ dx مش زينة، دي كمان بتتغير!')}</${Hand}>`, t('Substitution', 'التعويض')),

        page(html`
          <${H2}>${t('Five steps, every time', 'خمس خطوات كل مرة')}</${H2}>
          <${OL} items=${A ? ['اختار <b>u</b>: اللي جوه قوس، أو تحت جذر، أو في أس، أو في المقام.', 'اشتق: ' + tex`du=u'\,dx` + '.', 'بدّل <b>كل حاجة</b>. ماينفعش يفضل x.', 'كامل في u من الجدول.', 'ارجع لـ x واكتب ' + tex`+c` + '.'] : ['Choose <b>u</b>: the inside of a bracket, a root, a power, or the bottom.', 'Differentiate: ' + tex`du=u'\,dx` + '.', 'Replace <b>everything</b>. No x may stay.', 'Integrate in u with the table.', 'Go back to x and write ' + tex`+c` + '.']} />
          <${Box} kind="watch">${html`<${OL} items=${A ? ['نسيان الرقم: مع ' + tex`u=x^4+1` + ' تكتب ' + tex`du=x^3dx` + ' من غير الـ 4.', 'سايب x و u مع بعض في تكامل واحد.', 'ناسي ترجع لـ x.', 'ضيّعت السالب لما ' + tex`u'` + ' سالبة، زي ' + tex`8-3x` + ' أو ' + tex`\cos x` + '.'] : ['Losing the number: ' + tex`u=x^4+1` + ' and then ' + tex`du=x^3dx` + ' without the 4.', 'x and u together in one integral.', 'Forgetting to return to x.', 'Losing the minus when ' + tex`u'` + ' is negative, as in ' + tex`8-3x` + ' or ' + tex`\cos x` + '.']} />`}</${Box}>
          <${Talk} who="lens">${X('Those four mistakes are where the wrong options come from.', 'الأربع غلطات دي هم اللي بيعملوا الاختيارات الغلط.')}</${Talk}>`),

        page(html`
          <${H1}>${t('When the inside is a line', 'لما اللي جوه يبقى خط')}</${H1}>
          <${P} small=${true}>${X('Very often x is replaced by a <b>linear function</b> of x.', 'كتير بتلاقي مكان x <b>دالة خطية</b> في x.')}</${P}>
          ${ex(t('Lecture: ', 'المحاضرة: ') + tex`\int(5x-4)^6dx`, [t('Like ' + tex`\int x^6dx` + '. Let ' + tex`z=5x-4` + ', so ' + tex`\frac{dx}{dz}=\frac15` + '.', 'شبه ' + tex`\int x^6dx` + '. خد ' + tex`z=5x-4` + '، يبقى ' + tex`\frac{dx}{dz}=\frac15` + '.'), texd`\int z^6\left(\tfrac15\right)dz=\frac15\cdot\frac{z^7}{7}+c`, texd`=\frac{(5x-4)^7}{35}+c`], true)}
          <${Def}>${X('If F is the antiderivative of f:' + texd`\int f(ax+b)\,dx=\frac1aF(ax+b)+c` + 'Same result with ' + tex`ax+b` + ' in the place of x, <b>divided by the coefficient of x</b>.', 'لو F هي تكامل f:' + texd`\int f(ax+b)\,dx=\frac1aF(ax+b)+c` + 'نفس الناتج، وحط ' + tex`ax+b` + ' مكان x، <b>واقسم على معامل x</b>.')}</${Def}>`, t('f(ax + b)', 'شكل f(ax + b)')),

        page(html`<${Fig} name="ca-squeeze" head=${t('Where does 1/a come from?', 'القسمة على a جاية منين؟')} />`),

        page(html`
          <${H2}>${t('The whole table, with ax + b', 'الجدول كله، بس بـ ax + b')}</${H2}>
          <${TB} head=${true} cols="1fr 1.2fr" rows=${[[t('integral of', 'تكامل'), t('result (add c)', 'الناتج (وزوّد c)')], [tex`(ax+b)^n,\ n\ne-1`, tex`\frac{(ax+b)^{n+1}}{a(n+1)}`], [tex`\frac{1}{ax+b}`, tex`\frac1a\ln|ax+b|`], [tex`e^{ax+b}`, tex`\frac1ae^{ax+b}`], [tex`\sin(ax+b)`, tex`-\frac1a\cos(ax+b)`], [tex`\cos(ax+b)`, tex`\frac1a\sin(ax+b)`], [tex`\sec^2(ax+b)`, tex`\frac1a\tan(ax+b)`]]} />
          <${Box} kind="watch">${S('Only when the inside is <b>linear</b>: a is a number. ' + tex`\int(x^2+1)^6dx` + ' is <b>not</b> ' + tex`\frac{(x^2+1)^7}{7\cdot2x}` + '. You cannot divide by a variable; open the bracket.', 'ده بس لو اللي جوه <b>خطي</b>، لأن a رقم. التكامل ' + tex`\int(x^2+1)^6dx` + ' <b>مش</b> ' + tex`\frac{(x^2+1)^7}{7\cdot2x}` + '، ماينفعش تقسم على متغير. هنا فك القوس.')}</${Box}>`),

        page(html`${exam(mq('q-83x', /∫1\(8−3x\)2dx/), fromLec)}`),

        page(html`
          ${ex(t('Example 1, finished: ', 'مثال 1 كامل: ') + tex`\int\frac{1}{(8-3x)^2}\,dx`, [let_(tex`u=8-3x`, tex`dx=-\frac13\,du`), texd`=-\frac13\int u^{-2}\,du=-\frac13\cdot\frac{u^{-1}}{-1}+c`, texd`=\frac{1}{3u}+c=\frac{1}{3(8-3x)}+c`, t('The slides stop after the first line.', 'السلايدات واقفة عند أول سطر.')])}
          <${H2}>${t('Three shapes to hunt for', 'تلات أشكال دوّر عليهم')}</${H2}>
          <${P} small=${true}>${X('Look for a function whose derivative is a factor. All three come from ' + tex`u=f(x)` + ':', 'دوّر على دالة مشتقتها مضروبة جنبها. والتلاتة جايين من ' + tex`u=f(x)` + ':')}</${P}>
          <${Def}>${X(texd`\int f'f^n\,dx=\frac{f^{n+1}}{n+1}+c,\ n\ne-1` + texd`\int\frac{f'}{f}\,dx=\ln|f|+c` + texd`\int f'e^f\,dx=e^f+c`, texd`\int f'f^n\,dx=\frac{f^{n+1}}{n+1}+c,\ n\ne-1` + texd`\int\frac{f'}{f}\,dx=\ln|f|+c` + texd`\int f'e^f\,dx=e^f+c`)}</${Def}>
          <${Hand}>${t('Only a number is missing? Fix the number.', 'ناقص رقم بس؟ ظبط الرقم.')}</${Hand}>`, t('The derivative is there', 'المشتقة موجودة')),

        page(html`${exam(rq('r-sub', 2, /∫cosx2xdxis/, /∫dxxlnxis/, /∫cos3xdxis/))}`),

        page(html`<${Fig} name="ca-usub" head=${t('Five lines, four examples', 'خمس سطور وأربع أمثلة')} />`),

        page(html`
          <${H2}>${t('The course book says it like this', 'الكتاب بيقولها كده')}</${H2}>
          <${Def}>${X('If ' + tex`u=g(x)` + ' is differentiable, its range is an interval I, and f is continuous on I:' + texd`\int f(g(x))\,g'(x)\,dx=\int f(u)\,du`, 'لو ' + tex`u=g(x)` + ' قابلة للاشتقاق ومداها فترة I، و f متصلة على I:' + texd`\int f(g(x))\,g'(x)\,dx=\int f(u)\,du`)}</${Def}>
          <${P} small=${true}>${X('It is the <b>chain rule read backwards</b>.', 'يعني الـ <b>chain rule بالعكس</b>.')}</${P}>
          ${ex(t('Book Example 1: ', 'مثال الكتاب 1: ') + tex`\int\sec^2(5x+1)\cdot5\,dx`, [let_(tex`u=5x+1`, tex`du=5\,dx`), t('The 5 is already there.', 'والـ 5 موجودة أصلا.'), texd`=\int\sec^2u\,du=\tan u+c`, texd`=\tan(5x+1)+c`], true)}`),

        page(html`
          <${H2}>${t('A big power below is not ln', 'أس كبير تحت مش معناه ln')}</${H2}>
          ${ex(tex`\int\frac{x}{(x^2+9)^4}\,dx`, [let_(tex`u=x^2+9`, tex`x\,dx=\frac12\,du`), texd`=\frac12\int u^{-4}\,du=\frac12\cdot\frac{u^{-3}}{-3}+c`, texd`=-\frac{1}{6(x^2+9)^3}+c`, t('Move the bracket up as a <b>negative power</b>, then add 1. ln comes only when the power below is 1.', 'طلّع القوس فوق بأس <b>سالب</b> وزوّد واحد. الـ ln بتيجي بس لو الأس اللي تحت 1.')], true)}
`),
        page(html`
          <${Box} kind="exam">${wr('w-24', 'Exam 2025/26', texd`\int\frac{x}{(x^2+4)^5}\,dx`, [let_(tex`u=x^2+4`, tex`x\,dx=\frac12\,du`), texd`=\frac12\int u^{-5}\,du=\frac12\cdot\frac{u^{-4}}{-4}+c`, texd`=-\frac{1}{8(x^2+4)^4}+c`])}</${Box}>`),

        page(html`<${Box} kind="exam">
          ${wr('w-31', 'Exam 2024/25', texd`\int\frac{x}{3x^2+1}\,dx`, [let_(tex`u=3x^2+1`, tex`x\,dx=\frac16\,du`), texd`=\frac16\int\frac{du}{u}=\tfrac16\ln(3x^2+1)+c`, t('Always positive, so no absolute value.', 'دايما موجبة، فمن غير مقياس.')])}<${Gap} h=${10} />
          ${wr('w-m4', 'Mathematics II 2022/23', texd`\int\frac{x}{x^2+1}\,dx`, [t('Also Sheet 4 j. ', 'هي كمان المسألة j في شيت 4. ') + let_(tex`u=x^2+1`, tex`x\,dx=\frac12\,du`), texd`=\frac12\int\frac{du}{u}=\tfrac12\ln(x^2+1)+c`])}</${Box}>`),

        page(html`<${Box} kind="exam">
          ${wr('w-m3', 'Mathematics II 2022/23', texd`\int xe^{x^2+3}\,dx`, [let_(tex`u=x^2+3`, tex`x\,dx=\frac12\,du`), texd`=\frac12\int e^u\,du=\tfrac12e^{x^2+3}+c`])}<${Gap} h=${10} />
          ${wr('w-m5', 'Mathematics II 2022/23', texd`\int x^4(4-2x^5)^4\,dx`, [let_(tex`u=4-2x^5`, tex`x^4\,dx=-\frac{1}{10}\,du`), texd`=-\frac{1}{10}\int u^4\,du=-\frac{1}{10}\cdot\frac{u^5}{5}+c`, texd`=-\frac{(4-2x^5)^5}{50}+c`])}</${Box}>`),

        page(html`
          <${H2}>${t('Two tricks worth knowing', 'حيلتين مهمين')}</${H2}>
          ${ex(t('Odd power: keep one factor for du ‡', 'أس فردي: سيب واحد لـ du ‡'), [t('Use ' + tex`\sin^2x+\cos^2x=1` + ', with ' + tex`u=\cos x` + ':', 'استخدم ' + tex`\sin^2x+\cos^2x=1` + ' مع ' + tex`u=\cos x` + ':'), texd`\int\sin^3x\,dx=\int(1-\cos^2x)\sin x\,dx`, texd`=-\int(1-u^2)\,du=-\cos x+\frac{\cos^3x}{3}+c`, t('For ' + tex`\cos^3x` + ' take ' + tex`u=\sin x` + ': ' + tex`\sin x-\frac{\sin^3x}{3}+c` + '. It came in the 2023/24 final.', 'ومع ' + tex`\cos^3x` + ' خد ' + tex`u=\sin x` + ': ' + tex`\sin x-\frac{\sin^3x}{3}+c` + '. وجه في فاينل <bdi dir="ltr">2023/24</bdi>.')], true)}
          ${ex(t('An x stays: write it with u ‡', 'فضل x: اكتبها بـ u ‡'), [t(tex`\int x\sqrt{x+1}\,dx` + ', ' + tex`u=x+1` + ', so ' + tex`x=u-1` + '.', 'في ' + tex`\int x\sqrt{x+1}\,dx` + ' خد ' + tex`u=x+1` + ' يبقى ' + tex`x=u-1` + '.'), texd`\int(u-1)u^{1/2}\,du=\int(u^{3/2}-u^{1/2})\,du`, texd`=\tfrac25(x+1)^{5/2}-\tfrac23(x+1)^{3/2}+c`])}`),

        page(html`${exam(rq('tf-sub', 2, /∫x−2\(x2−4x\+3\)3dx/, /∫16\(lnx\)6xdx/, /∫4\+2x16\+x2dx/))}
          <${Hand}>${t('To test a claim, differentiate it.', 'عايز تتأكد من ناتج؟ اشتقه.')}</${Hand}>`),

        page(html`${exam(mq('q-e2x', /∫01exe2x\+1dx=/))}
          <${Box} kind="watch">${S('<b>No choice is right here.</b> The value is about 0.844. Choice A is marked only because it is the nearest number.', '<b>مفيش اختيار صح هنا.</b> القيمة حوالي 0.844. والاختيار الأول متعلّم بس لأنه أقرب رقم.')}</${Box}>`),

        page(html`${exam(rq('r-s4a', 2, /∫x\(3x2−4\)5dx/, /∫1x2cos1xdx/), from4)}`, t('Sheet 4: substitution', 'شيت 4: التعويض')),
        page(html`${exam(rq('r-s4b', 2, /∫cot\(5x\+9\)dx/, /∫1xln3x3dx/), from4)}`),

        page(html`
          <${P} small=${true}>${X('Sheet 4, solved. The letters jump: a to f, j to o, s to x. (j is on the exam page above.) Cover the lines and try first.', 'شيت 4 محلول. الحروف بتنط: من a لـ f، ومن j لـ o، ومن s لـ x. (والـ j اتحلت في صفحة الامتحان.) غطي الحل وجرب الأول.')}</${P}>
          ${ex(it('a', tex`\int\sqrt{5+2x}\,dx`), [let_(tex`u=5+2x`, tex`dx=\frac12\,du`), texd`=\frac12\cdot\frac23u^{3/2}+c=\tfrac13(5+2x)^{3/2}+c`])}
          ${ex(it('b', tex`\int x(3x^2-4)^5dx`), [let_(tex`u=3x^2-4`, tex`x\,dx=\frac16\,du`), texd`=\frac16\cdot\frac{u^6}{6}+c=\frac{(3x^2-4)^6}{36}+c`])}
          ${ex(it('c', tex`\int\frac{\ln^2x}{x}\,dx`), [let_(tex`u=\ln x`, tex`du=\frac1x\,dx`), texd`=\int u^2\,du=\frac{\ln^3x}{3}+c`])}
          ${ex(it('w', tex`\int\sin7x\,dx`), [t('Linear inside, divide by 7: ', 'اللي جوه خطي، اقسم على 7: ') + tex`-\frac17\cos7x+c`])}`),

        page(html`
          ${ex(it('d', tex`\int\frac{3}{\sqrt{(5-2x)^3}}\,dx`), [let_(tex`u=5-2x`, tex`dx=-\frac12\,du`), texd`=-\frac32\int u^{-3/2}\,du=3u^{-1/2}+c`, texd`=\frac{3}{\sqrt{5-2x}}+c`], true)}
          ${ex(it('e', tex`\int\frac{1}{x^2}\cos\frac1x\,dx`), [let_(tex`u=\frac1x`, tex`\frac{1}{x^2}\,dx=-du`), texd`=-\int\cos u\,du=-\sin\frac1x+c`])}
          ${ex(it('f', tex`\int\frac{5}{\sqrt[3]{1-6x}}\,dx`), [let_(tex`u=1-6x`, tex`dx=-\frac16\,du`), texd`=-\frac56\int u^{-1/3}\,du=-\frac56\cdot\frac32u^{2/3}+c`, texd`=-\tfrac54\sqrt[3]{(1-6x)^2}+c`], true)}`),

        page(html`
          ${ex(it('k', tex`\int\frac{3x^3}{\sqrt[3]{x^4+4}}\,dx`), [let_(tex`u=x^4+4`, tex`x^3\,dx=\frac14\,du`), texd`=\frac34\int u^{-1/3}\,du=\frac34\cdot\frac32u^{2/3}+c`, texd`=\tfrac98\sqrt[3]{(x^4+4)^2}+c`])}
          ${ex(it('l', tex`\int\cot(5x+9)\,dx`), [t('cot is cos over sin; ' + tex`u=\sin(5x+9)` + '.', 'الـ cot هي cos على sin، وخد ' + tex`u=\sin(5x+9)` + '.'), texd`=\frac15\int\frac{du}{u}=\tfrac15\ln|\sin(5x+9)|+c`])}
          ${ex(it('m', tex`\int\frac{2^x}{1+4^x}\,dx`), [t('The trick: ', 'الحيلة: ') + tex`4^x=(2^x)^2` + '. ' + let_(tex`u=2^x`, tex`2^x\,dx=\frac{du}{\ln2}`), texd`=\frac{1}{\ln2}\int\frac{du}{1+u^2}=\frac{\tan^{-1}(2^x)}{\ln2}+c`], true)}`),

        page(html`
          ${ex(it('n', tex`\int\frac{e^{1/x}}{x^2}\,dx`), [let_(tex`u=\frac1x`, tex`\frac{1}{x^2}\,dx=-du`), texd`=-\int e^u\,du=-e^{1/x}+c`])}
          ${ex(it('o', tex`\int\frac{\sqrt{1+\ln x}}{x}\,dx`), [let_(tex`u=1+\ln x`, tex`du=\frac1x\,dx`), texd`=\int u^{1/2}\,du=\tfrac23(1+\ln x)^{3/2}+c`])}
          ${ex(it('s', tex`\int\frac{x^2}{\sqrt{1-x^6}}\,dx`), [t('The trick: ', 'الحيلة: ') + tex`x^6=(x^3)^2` + '. ' + let_(tex`u=x^3`, tex`x^2\,dx=\frac13\,du`), texd`=\frac13\int\frac{du}{\sqrt{1-u^2}}=\tfrac13\sin^{-1}(x^3)+c`, t('With ' + tex`u=1-x^6` + ' you would need ' + tex`x^5` + ', and it is not there.', 'لو خدت ' + tex`u=1-x^6` + ' هتحتاج ' + tex`x^5` + '، وهي مش موجودة.')], true)}`),

        page(html`
          ${ex(it('t', tex`\int e^{\cos^2x}\sin2x\,dx`), [let_(tex`u=\cos^2x`, tex`du=-2\cos x\sin x\,dx=-\sin2x\,dx`), texd`=-\int e^u\,du=-e^{\cos^2x}+c`])}
          ${ex(it('u', tex`\int\frac{1}{x\sqrt[3]{\ln3x}}\,dx`), [t('The derivative of ' + tex`\ln3x` + ' is ' + tex`\frac{3}{3x}=\frac1x` + '.', 'مشتقة ' + tex`\ln3x` + ' هي ' + tex`\frac{3}{3x}=\frac1x` + '.'), texd`=\int u^{-1/3}\,du=\tfrac32\sqrt[3]{(\ln3x)^2}+c`])}
`),
        page(html`
          ${ex(it('v', tex`\int\frac{\cos x}{\sqrt[3]{\sin^2x}}\,dx`), [let_(tex`u=\sin x`, tex`du=\cos x\,dx`), texd`=\int u^{-2/3}\,du=3\sqrt[3]{\sin x}+c`])}
          ${ex(it('x', tex`\int3x^4e^{-x^5+2}\,dx`), [let_(tex`u=-x^5+2`, tex`x^4\,dx=-\frac15\,du`), texd`=-\tfrac35\int e^u\,du=-\tfrac35e^{-x^5+2}+c`])}`),

        page(html`
          <${H1}>${t('Build a perfect square', 'ابني مربع كامل')}</${H1}>
          <${P} small=${true}>${X('<b>The target:</b> convert the integral to the shape of an <b>inverse trigonometric</b> or <b>inverse hyperbolic</b> function. Use it when the bottom is a quadratic with an x term and no real factors.', '<b>الهدف:</b> تحوّل التكامل لشكل <b>inverse trigonometric</b> أو <b>inverse hyperbolic</b>. استخدمها لما المقام تربيعي فيه حد x ومابيتحللش.')}</${P}>
          <${Def}>${X(texd`x^2+ax+b=\left(x+\tfrac a2\right)^2+b-\left(\tfrac a2\right)^2`, texd`x^2+ax+b=\left(x+\tfrac a2\right)^2+b-\left(\tfrac a2\right)^2`)}</${Def}>
          <${P}>${X('Take <b>half</b> the number beside x, put it in the bracket, and <b>subtract its square</b>.', 'خد <b>نص</b> الرقم اللي جنب x وحطه في القوس، و<b>اطرح مربعه</b>.')}</${P}>
          ${ex(t('Ex 1: ', 'مثال 1: ') + tex`x^2+10x+3`, [t('Half of 10 is 5, and its square is 25.', 'نص 10 هو 5، ومربعها 25.'), texd`=(x+5)^2+3-25=(x+5)^2-22`, t('The number is <b>negative</b>: real roots, so no ' + tex`\tan^{-1}` + '.', 'الرقم <b>سالب</b>: فيه جذور حقيقية، ومش هيدّي ' + tex`\tan^{-1}` + '.')], true)}`, t('Completing the square', 'إكمال المربع')),

        page(html`<${Fig} name="ca-square" head=${t('The missing corner', 'الركن الناقص')} />`),

        page(html`
          <${H2}>${t('One formula for all of them', 'قانون واحد للكل')}</${H2}>
          <${Def}>${X(texd`x^2\pm2ax+c=(x\pm a)^2+w^2` + texd`\int\frac{r\,dx}{(x\pm a)^2+w^2}=\frac rw\tan^{-1}\left(\frac{x\pm a}{w}\right)+c_1` + 'Here ' + tex`w^2=c-a^2` + ' must be positive, and ' + tex`c_1` + ' is the constant of integration. (Formula 16 of Lecture 7.)', texd`x^2\pm2ax+c=(x\pm a)^2+w^2` + texd`\int\frac{r\,dx}{(x\pm a)^2+w^2}=\frac rw\tan^{-1}\left(\frac{x\pm a}{w}\right)+c_1` + 'لازم ' + tex`w^2=c-a^2` + ' تطلع موجبة، و ' + tex`c_1` + ' هو ثابت التكامل. (قانون 16 في محاضرة 7.)')}</${Def}>
          ${ex(t('Section a: ', 'السكشن a: ') + tex`\int\frac{4\,dx}{x^2+6x+25}`, [texd`(x+3)^2-9+25=(x+3)^2+16,\quad w=4`, texd`=4\cdot\tfrac14\tan^{-1}\left(\tfrac{x+3}{4}\right)+c=\tan^{-1}\left(\tfrac{x+3}{4}\right)+c`], true)}
          ${ex(t('Section b: ', 'السكشن b: ') + tex`\int\frac{dx}{x^2-4x+29}`, [texd`(x-2)^2-4+29=(x-2)^2+25,\quad w=5`, texd`=\tfrac15\tan^{-1}\left(\tfrac{x-2}{5}\right)+c`], true)}`),

        page(html`${exam(mq('q-sq', /Find∫4x2\+2x\+5dx/), fromLec)}`),

        page(html`
          ${ex(t('Ex 2, line by line: ', 'مثال 2 سطر بسطر: ') + tex`\int\frac{4}{x^2+2x+5}\,dx`, [texd`(x+1)^2+5-1=(x+1)^2+4`, texd`4\int\frac{dx}{(x+1)^2+4}=\frac44\int\frac{dx}{1+\left(\frac{x+1}{2}\right)^2}`, texd`=2\int\frac{\frac12\,dx}{1+\left(\frac{x+1}{2}\right)^2}=2\tan^{-1}\left(\tfrac{x+1}{2}\right)+c`, t('The short way: ', 'الطريق القصير: ') + tex`\frac rw=\frac42=2`], true)}
          <${Hand}>${t('The 4 above became 2: divided by w, not by w².', 'الـ 4 اللي فوق بقت 2: اتقسمت على w مش على مربعها.')}</${Hand}>`),

        page(html`
          <${Box} kind="exam">${wr('w-7q', 'Exam 2023/24', texd`\int\frac{7}{x^2+4x+5}\,dx`, [texd`x^2+4x+5=(x+2)^2-4+5=(x+2)^2+1`, texd`=7\tan^{-1}(x+2)+c`])}<${Gap} h=${10} />
          ${wr('w-1q', 'Exam 2022/23', texd`\int\frac{1}{x^2+4x+5}\,dx`, [t('The lecture’s Ex 3: ' + tex`w=1` + ', so nothing stands in front.', 'ده مثال 3 في المحاضرة: ' + tex`w=1` + '، فمفيش رقم قدام.'), texd`=\tan^{-1}(x+2)+c`])}</${Box}>`),

        page(html`
          <${H2}>${t('Two cousins of the method', 'اتنين قرايب الطريقة')}</${H2}>
          ${ex(t('Under a root, with a minus: ', 'تحت جذر ومعاها سالب: ') + tex`\int\frac{dx}{\sqrt{5+4x-x^2}}`, [t('Take the minus out first. It becomes ' + tex`\sin^{-1}` + ' (formula 14).', 'طلّع السالب بره الأول. الشكل بيبقى ' + tex`\sin^{-1}` + ' (قانون 14).'), texd`5+4x-x^2=9-(x-2)^2`, texd`=\sin^{-1}\left(\tfrac{x-2}{3}\right)+c`], true)}
          ${ex(t('An x on the top: ', 'فيه x في البسط: ') + tex`\int\frac{2x+3}{x^2+4x+5}\,dx` + ' ‡', [t('First make the derivative of the bottom:', 'اعمل مشتقة المقام الأول:'), texd`2x+3=(2x+4)-1`, t('Then ln for the first part, a square for the number left.', 'بعدها ln للجزء الأول، وإكمال مربع للرقم اللي فضل.'), texd`=\ln(x^2+4x+5)-\tan^{-1}(x+2)+c`], true)}
          <${Hand}>${t('In the arcsine form nothing stands in front.', 'في شكل الـ arcsine مفيش رقم بيطلع قدام.')}</${Hand}>`),

        page(html`${exam(rq('r-bk1', 2, /∫18x−x2dx/, /∫352x−3x2−3x\+1dx/), fromBook)}`, t('From the course book', 'من الكتاب')),

        page(html`
          ${ex(t('Book Example 3: ', 'مثال الكتاب 3: ') + tex`\int\frac{1}{\sqrt{8x-x^2}}\,dx`, [texd`8x-x^2=-(x^2-8x)`, texd`=-\left((x-4)^2-4^2\right)=4^2-(x-4)^2`, let_(tex`u=x-4`, tex`du=dx`), texd`\int\frac{du}{\sqrt{4^2-u^2}}=\sin^{-1}\left(\tfrac{x-4}{4}\right)+c`], true)}
          ${ex(t('Book Example 2: ', 'مثال الكتاب 2: ') + tex`\int_3^5\frac{2x-3}{\sqrt{x^2-3x+1}}\,dx`, [let_(tex`u=x^2-3x+1`, tex`du=(2x-3)\,dx`), t('New limits: ' + tex`x=3` + ' gives 1, ' + tex`x=5` + ' gives 11.', 'الحدود الجديدة: ' + tex`x=3` + ' تدّي 1، و ' + tex`x=5` + ' تدّي 11.'), texd`\int_1^{11}u^{-1/2}\,du=\Big[2u^{1/2}\Big]_1^{11}`, texd`=2(\sqrt{11}-1)\approx4.633`], true)}`),

        page(html`
          <${H1}>${t('A product? Share the work', 'ضرب؟ قسّموا الشغل')}</${H1}>
          <${P} small=${true}>${X('Use it for a <b>product</b> of two different kinds of function, when substitution does not work. The sheet calls it the <b>"Per Partes"</b> formula.', 'استخدمها لما يبقى فيه <b>ضرب</b> دالتين من نوعين مختلفين والتعويض مش نافع. الشيت مسميها <bdi dir="ltr"><b>"Per Partes"</b></bdi>.')}</${P}>
          <${Def}>${X('<b>Integration by parts</b>' + texd`\int u\,dv=uv-\int v\,du`, '<b>التكامل بالتجزئة</b> <bdi dir="ltr">(by parts)</bdi>' + texd`\int u\,dv=uv-\int v\,du`)}</${Def}>
          <${OL} items=${A ? ['سمّي جزء <b>u</b>، وكل الباقي ومعاه dx هو <b>dv</b>.', 'اشتق u، وكامل dv.', 'عوّض في القانون، وحل التكامل الجديد.'] : ['Call one part <b>u</b>; all the rest, with dx, is <b>dv</b>.', 'Differentiate u, integrate dv.', 'Put them in the formula and solve the new integral.']} />
          ${ex(t('Where it comes from (course book)', 'جاية منين؟ (من الكتاب)'), [t('The product rule, read backwards:', 'قاعدة الضرب بالعكس:'), texd`(uv)'=u\,v'+v\,u'`, t('Integrate both sides and move one integral over.', 'كامل الطرفين، وانقل تكامل منهم للناحية التانية.')])}
          <${Talk} who="dev">${X('So I trade one integral for another?', 'يعني ببدّل تكامل بتكامل؟')}</${Talk}>`, t('Integration by parts', 'التكامل بالتجزئة')),

        page(html`
          <${H2}>${t('Who is u? Ask ILATE', 'مين فيهم u؟ اسأل ILATE')}</${H2}>
          <${TB} head=${true} cols="34px 1.2fr 1fr" rows=${[['', t('kind', 'النوع'), t('like', 'زي')], ['<b>I</b>', t('<b>I</b>nverse functions', 'دوال عكسية Inverse'), tex`\tan^{-1}x`], ['<b>L</b>', t('<b>L</b>ogarithm', 'لوغاريتم Logarithm'), tex`\ln x`], ['<b>A</b>', t('<b>A</b>lgebraic', 'جبري Algebraic'), t(tex`1` + ' or ' + tex`x^n`, tex`1` + ' أو ' + tex`x^n`)], ['<b>T</b>', t('<b>T</b>rigonometric', 'مثلثي Trigonometric'), t('sin or cos', 'جيب sin أو cos')], ['<b>E</b>', t('<b>E</b>xponential', 'أسّي Exponential'), tex`e^x`]]} />
          <${P} small=${true}>${X('The kind that comes <b>first</b> is u. The other part is dv.', 'النوع اللي بييجي <b>الأول</b> هو u، والتاني هو dv.')}</${P}>
          <${P} small=${true}>${X('<b>The section’s drawing:</b> u and dv on one line, du and v under them. The slanted arrow from u to v is ' + tex`uv` + '. The arrow back from v to du carries ' + tex`-\int` + ': the term ' + tex`-\int v\,du` + '.', '<b>رسمة السكشن:</b> اكتب u و dv في سطر، وتحتهم du و v. السهم المايل من u لـ v هو ' + tex`uv` + '. والسهم الراجع من v لـ du عليه ' + tex`-\int` + '، يعني ' + tex`-\int v\,du` + '.')}</${P}>
          <${Hand} arrow="right">${t('See the arrows move on the next page.', 'شوف الأسهم بتتحرك في الصفحة الجاية.')}</${Hand}>`),

        page(html`<${Fig} name="ca-ilate" head=${t('Two arrows write the answer', 'سهمين بيكتبوا الناتج')} />`),

        page(html`
          <${Box} kind="exam">${wr('w-xln', 'Exam 2025/26 + 2024/25', texd`\int x\ln x\,dx`, [t('L comes before A: ', 'الـ L قبل الـ A: ') + tex`u=\ln x,\ dv=x\,dx`, texd`du=\tfrac1x\,dx,\quad v=\tfrac{x^2}{2}`, texd`=\frac{x^2}{2}\ln x-\int\frac{x^2}{2}\cdot\frac1x\,dx`, texd`=\frac{x^2}{2}\ln x-\frac12\int x\,dx`, texd`=\frac{x^2}{2}\ln x-\frac{x^2}{4}+c`, t('Check: ', 'للتأكد: ') + tex`x\ln x+\frac x2-\frac x2=x\ln x`])}</${Box}>
          <${Hand}>${t('Two finals in a row! It is also section example a.', 'فاينالين ورا بعض! وهو كمان مثال السكشن a.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Alone? Then dv is 1 dx', 'لوحدها؟ يبقى dv هي 1 dx')}</${H2}>
          ${ex(t('Section b: ', 'السكشن b: ') + tex`\int\ln x\,dx`, [uv(tex`u=\ln x`, tex`v=x`), texd`=x\ln x-\int x\cdot\tfrac1x\,dx=x\ln x-x+c`], true)}
          ${ex(t('Section: ', 'السكشن: ') + tex`\int\tan^{-1}x\,dx`, [uv(tex`u=\tan^{-1}x`, tex`v=x`), texd`=x\tan^{-1}x-\frac12\int\frac{2x}{1+x^2}\,dx`, texd`=x\tan^{-1}x-\tfrac12\ln(1+x^2)+c`], true)}
          ${ex(t('Section assignment 1: ', 'واجب السكشن 1: ') + tex`\int\sin^{-1}x\,dx`, [uv(tex`u=\sin^{-1}x`, tex`v=x`), texd`=x\sin^{-1}x-\int\frac{x}{\sqrt{1-x^2}}\,dx`, let_(tex`t=1-x^2`, tex`x\,dx=-\frac12\,dt`), texd`=x\sin^{-1}x+\sqrt{1-x^2}+c`], true)}`),

        page(html`
          <${H2}>${t('Chose the wrong u?', 'اخترت u غلط؟')}</${H2}>
          ${ex(t(tex`\int xe^x\,dx` + ' with ' + tex`u=e^x`, 'تكامل ' + tex`\int xe^x\,dx` + ' مع ' + tex`u=e^x`), [texd`=\frac{x^2}{2}e^x-\int\frac{x^2}{2}e^x\,dx`, t('The new integral is <b>harder</b>. That is the sign: go back and swap u and dv.', 'التكامل الجديد <b>أصعب</b>. دي العلامة: ارجع وبدّل u مع dv.')])}
          <${P} small=${true}>${X('The board table you need for du:', 'جدول السبورة اللي هتحتاجه لـ du:')}</${P}>
          <${TB} head=${true} cols="1fr 1.1fr 1fr 1.2fr" rows=${[['y', "y'", 'y', "y'"], [tex`x^n`, tex`nx^{n-1}`, tex`\sin ax`, tex`a\cos ax`], [tex`\ln x`, tex`\frac1x`, tex`\cos ax`, tex`-a\sin ax`], [tex`e^{ax}`, tex`ae^{ax}`, tex`\tan^{-1}x`, tex`\frac{1}{1+x^2}`], [tex`\sin^{-1}x`, tex`\frac{1}{\sqrt{1-x^2}}`, tex`\cos^{-1}x`, tex`\frac{-1}{\sqrt{1-x^2}}`]]} />
          <${Dumb} qa=${A ? [['أحط الثابت لما أجيب v؟', 'لأ، أي v تنفع. الثابت بيتكتب مرة واحدة في الآخر.']] : [['Do I add a constant when I find v?', 'No, any v works. The constant is written once, at the end.']]} />`),

        page(html`<${Box} kind="exam">
          ${wr('w-x2ln', 'Exam 2023/24', texd`\int x^2\ln x\,dx`, [t('Also Sheet 4 b. ', 'هي كمان المسألة b في شيت 4. ') + uv(tex`u=\ln x`, tex`v=\frac{x^3}{3}`), texd`=\frac{x^3}{3}\ln x-\frac13\int x^2\,dx`, texd`=\frac{x^3}{3}\ln x-\frac{x^3}{9}+c`])}<${Gap} h=${10} />
          ${wr('w-x3ln', 'Mathematics II 2022/23', texd`\int x^3\ln x\,dx`, [uv(tex`u=\ln x`, tex`v=\frac{x^4}{4}`), texd`=\frac{x^4}{4}\ln x-\frac14\int x^3\,dx`, texd`=\frac{x^4}{4}\ln x-\frac{x^4}{16}+c`])}</${Box}>`),

        page(html`<${Box} kind="exam">
          ${wr('w-2x1', 'Exam 2022/23', texd`\int(2x+1)e^x\,dx`, [t('Also Sheet 4 p. ', 'هي كمان المسألة p في شيت 4. ') + uv(tex`u=2x+1`, tex`v=e^x`), texd`=(2x+1)e^x-\int2e^x\,dx`, texd`=(2x+1)e^x-2e^x+c=(2x-1)e^x+c`])}<${Gap} h=${10} />
          ${wr('w-xcos', 'Mathematics II 2022/23', texd`\int x\cos x\,dx`, [uv(tex`u=x`, tex`v=\sin x`), texd`=x\sin x-\int\sin x\,dx`, texd`=x\sin x+\cos x+c`])}</${Box}>
          <${Hand}>${t('By parts is in every final since 2022/23.', 'التجزئة في كل فاينال من 2022/23.')}</${Hand}>`),

        page(html`
          <${Fireside} sub=${t('Tonight: Substitution and By Parts. (Our own dialogue.)', 'الليلة: التعويض والتجزئة. (حوار من عندنا.)')} />
          <${Chat} names=${[t('Substitution', 'التعويض'), t('By Parts', 'التجزئة')]} lines=${A ? [
            [0, 'أنا بتسأل الأول. أنا أقصر.'], [1, 'بس لازم تلاقي مشتقة اللي جوه. لو مش موجودة؟'], [0, 'أسيبها لك. شوف ' + tex`\frac{\ln x}{x}` + ' بتاعتي.'], [1, 'بس ' + tex`\frac{\ln x}{x^2}` + ' بتاعتي أنا، لأن المشتقة ' + tex`\frac1x` + ' مش ' + tex`\frac{1}{x^2}` + '.'], [0, 'وإنت بتسيب وراك تكامل كمان!'], [1, 'بس أسهل. ولو طلع أصعب يبقى u غلط.'], [0, 'وساعات بتحتاجني في الآخر.'], [1, 'صح، في ' + tex`\sin^{-1}x` + ' إنت اللي خلصتها.']
          ] : [
            [0, 'They ask me first. I am shorter.'], [1, 'You need the derivative of the inside. And if it is not there?'], [0, 'Then it is yours. But ' + tex`\frac{\ln x}{x}` + ' is mine.'], [1, 'And ' + tex`\frac{\ln x}{x^2}` + ' is mine: the derivative is ' + tex`\frac1x` + ', not ' + tex`\frac{1}{x^2}` + '.'], [0, 'You always leave another integral behind!'], [1, 'An easier one. If it is harder, u was wrong.'], [0, 'And sometimes you call me to finish.'], [1, 'True. For ' + tex`\sin^{-1}x` + ' you did the last step.']
          ]} />`),

        page(html`
          <${H1}>${t('By parts as a table', 'التجزئة في جدول')}</${H1}>
          <${P} small=${true}>${X('The section’s special case: ' + tex`x^n` + ' times ' + tex`\sin ax` + ', ' + tex`\cos ax` + ' or ' + tex`e^{ax}` + ', with n a positive integer. Any polynomial works too, because its derivatives reach 0.', 'حالة خاصة في السكشن: ' + tex`x^n` + ' في ' + tex`\sin ax` + ' أو ' + tex`\cos ax` + ' أو ' + tex`e^{ax}` + '، والـ n عدد صحيح موجب. وأي كثيرة حدود تنفع، لأن مشتقاتها بتوصل للصفر.')}</${P}>
          <${OL} items=${A ? ['الشمال: اشتق u لحد 0.', 'اليمين: كامل dv نفس عدد المرات.', 'اضرب كل سطر شمال في السطر <b>اللي بعده</b> يمين.', 'الإشارات بالتبادل: ' + tex`+,-,+,-` + '.', 'اجمع واكتب ' + tex`+c` + '.'] : ['Left: differentiate u down to 0.', 'Right: integrate dv the same number of times.', 'Multiply each left line with the <b>next</b> right line.', 'The signs go ' + tex`+,-,+,-` + '.', 'Add, and write ' + tex`+c` + '.']} />
          <${TB} cols="1fr 1.1fr" rows=${[[tex`\int e^{ax}dx`, tex`\frac1ae^{ax}+c`], [tex`\int\sin ax\,dx`, tex`-\frac1a\cos ax+c`], [tex`\int\cos ax\,dx`, tex`\frac1a\sin ax+c`]]} />
          <${Box} kind="watch">${S('Not for ' + tex`x^2\ln x` + ': there u is ' + tex`\ln x` + ', and its derivatives never reach 0.', 'ماتنفعش مع ' + tex`x^2\ln x` + '، لأن u هناك هي ' + tex`\ln x` + ' ومشتقاتها عمرها ما توصل للصفر.')}</${Box}>`, t('The tabular way', 'طريقة الجدول')),

        page(html`<${Fig} name="ca-tabular" head=${t('Follow the arrows', 'امشي ورا الأسهم')} />`),

        page(html`<${Fig} name="ca-loop" head=${t('VIP on the section board', 'مكتوب عليها VIP على سبورة السكشن')} />`, t('The integral comes back', 'التكامل بيرجع')),

        page(html`
          <${H2}>${t('By parts twice', 'تجزئة مرتين')}</${H2}>
          ${ex(t('Section: ', 'السكشن: ') + tex`I=\int e^x\cos x\,dx`, [texd`I=e^x\cos x+\int e^x\sin x\,dx`, texd`I=e^x\cos x+e^x\sin x-I`, texd`I=\frac{e^x\cos x+e^x\sin x}{2}+c`], true)}
          ${ex(t('Assignment 4: ', 'واجب 4: ') + tex`I=\int e^x\sin x\,dx`, [texd`I=e^x\sin x-e^x\cos x-I`, texd`I=\frac{e^x(\sin x-\cos x)}{2}+c`])}
          ${ex(t('Assignment 2: ', 'واجب 2: ') + tex`\int(\ln x)^2\,dx`, [uv(tex`u=(\ln x)^2`, tex`v=x`) + ' ' + tex`du=\frac{2\ln x}{x}\,dx`, texd`=x(\ln x)^2-2\int\ln x\,dx`, texd`=x(\ln x)^2-2x\ln x+2x+c`])}
          <${Hand} red=${true}>${t('Trig stays u both times, or you get I = I.', 'الـ trig تفضل u في المرتين، وإلا هيطلع I = I.')}</${Hand}>`),

        page(html`${exam(rq('r-bk2', [2, 1], /∫x3exdx/, /∫xtan−1xdx/), fromBook)}`, t('By parts in the course book', 'التجزئة في الكتاب')),

        page(html`
          ${ex(t('Book Example 3: ', 'مثال الكتاب 3: ') + tex`\int x^3e^x\,dx`, [t('By parts three times, and u is the power of x every time.', 'تجزئة تلات مرات، والـ u كل مرة هي أس x.'), texd`=x^3e^x-3\int x^2e^x\,dx`, texd`=x^3e^x-3x^2e^x+6\int xe^x\,dx`, texd`=x^3e^x-3x^2e^x+6(xe^x-e^x)+c`, texd`=(x^3-3x^2+6x-6)e^x+c`], true)}
          <${P} small=${true}>${X('‡ The book’s last line prints ' + tex`6[x^2e^x-e^x]` + '. It must be ' + tex`6[xe^x-e^x]` + '.', '‡ آخر سطر في الكتاب مطبوع ' + tex`6[x^2e^x-e^x]` + '، والصح ' + tex`6[xe^x-e^x]` + '.')}</${P}>`),

        page(html`
          ${ex(t('Book exercise, no solution there: ', 'تمرين الكتاب، من غير حل: ') + tex`\int x^2e^{3x}\,dx`, [t('Left: ', 'الشمال: ') + tex`x^2,\ 2x,\ 2,\ 0`, t('Right: ', 'اليمين: ') + tex`\frac13e^{3x},\ \frac19e^{3x},\ \frac{1}{27}e^{3x}`, texd`=\tfrac13x^2e^{3x}-\tfrac29xe^{3x}+\tfrac{2}{27}e^{3x}+c`], true)}
          ${ex(t('Book Example 5: ', 'مثال الكتاب 5: ') + tex`\int x^2\sin x\,dx`, [uv(tex`u=x^2`, tex`v=-\cos x`), texd`=-x^2\cos x+2\int x\cos x\,dx`, texd`=-x^2\cos x+2x\sin x+2\cos x+c`])}`),

        page(html`
          ${ex(t('Book Example 6: ', 'مثال الكتاب 6: ') + tex`\int x\tan^{-1}x\,dx`, [uv(tex`u=\tan^{-1}x`, tex`v=\frac{x^2}{2}`), texd`=\frac{x^2}{2}\tan^{-1}x-\frac12\int\frac{x^2}{1+x^2}\,dx`, t('Add and subtract 1 on the top:', 'زوّد 1 واطرح 1 في البسط:'), texd`\frac{x^2}{1+x^2}=1-\frac{1}{1+x^2}`, texd`=\tfrac12\left[x^2\tan^{-1}x-x+\tan^{-1}x\right]+c`], true)}
          <${Hand}>${t('The inverse function is always u.', 'الدالة العكسية دايما هي u.')}</${Hand}>`),

        page(html`${exam(rq('r-p', 2, /∫xsinxdx/, /∫lnxx2dx/), from4)}`, t('Sheet 4: by parts', 'شيت 4: التجزئة')),
        page(html`${exam(mq('q-2x5', /∫\(2x−5\)sin3xdx/), from4)}`),

        page(html`
          <${P} small=${true}>${X('21 items: a to g, j to p, s to y. Items b and p were exam questions, g is ' + tex`\int\ln x\,dx` + ': all three are done above.', 'الشيت فيه 21 مسألة: من a لـ g، ومن j لـ p، ومن s لـ y. المسألة b و p جم في الامتحان، والـ g هي ' + tex`\int\ln x\,dx` + '، والتلاتة اتحلوا فوق.')}</${P}>
          ${ex(it('a', tex`\int x\sin x\,dx`), [uv(tex`u=x`, tex`v=-\cos x`), texd`=-x\cos x-\int(-\cos x)\,dx`, texd`=-x\cos x+\sin x+c`])}
          ${ex(it('c', tex`\int xe^x\,dx`), [uv(tex`u=x`, tex`v=e^x`), texd`=xe^x-\int e^x\,dx=xe^x-e^x+c`])}
          ${ex(it('d', tex`\int(1-x)2^x\,dx`), [uv(tex`u=1-x`, tex`v=\frac{2^x}{\ln2}`) + ' ' + tex`du=-dx`, texd`=\frac{(1-x)2^x}{\ln2}+\frac{1}{\ln2}\int2^x\,dx`, texd`=\frac{(1-x)2^x}{\ln2}+\frac{2^x}{(\ln2)^2}+c`], true)}`),

        page(html`
          ${ex(it('f', tex`\int3^x\times5x\,dx`), [uv(tex`u=5x`, tex`v=\frac{3^x}{\ln3}`), texd`=\frac{5x\,3^x}{\ln3}-\frac{5}{\ln3}\int3^x\,dx`, texd`=\frac{5x\,3^x}{\ln3}-\frac{5\cdot3^x}{(\ln3)^2}+c`], true)}
          ${ex(it('j', tex`\int\frac{\ln x}{x^2}\,dx`), [uv(tex`u=\ln x`, tex`v=-\frac1x`), texd`=-\frac{\ln x}{x}+\int\frac{1}{x^2}\,dx=-\frac{\ln x}{x}-\frac1x+c`])}
          ${ex(it('l', tex`\int xe^{2x}\,dx`), [uv(tex`u=x`, tex`v=\frac12e^{2x}`), texd`=\tfrac12xe^{2x}-\tfrac12\int e^{2x}\,dx`, texd`=\tfrac12xe^{2x}-\tfrac14e^{2x}+c`])}`),

        page(html`
          ${ex(it('m', tex`\int\frac{3\ln x}{\sqrt x}\,dx`), [uv(tex`u=\ln x`, tex`v=6\sqrt x`), texd`=6\sqrt x\ln x-6\int x^{-1/2}\,dx`, texd`=6\sqrt x\ln x-12\sqrt x+c`], true)}
          ${ex(it('o', tex`\int\sqrt x\ln x\,dx`), [uv(tex`u=\ln x`, tex`v=\frac23x^{3/2}`), texd`=\tfrac23x^{3/2}\ln x-\tfrac23\int x^{1/2}\,dx`, texd`=\tfrac23x^{3/2}\ln x-\tfrac49x^{3/2}+c`])}
          ${ex(it('v', tex`\int(2x-5)\sin3x\,dx`), [uv(tex`u=2x-5`, tex`v=-\frac13\cos3x`), texd`=-\frac{(2x-5)\cos3x}{3}+\frac23\int\cos3x\,dx`, texd`=-\frac{(2x-5)\cos3x}{3}+\frac29\sin3x+c`], true)}`),

        page(html`
          ${ex(it('x', tex`\int(3x+5)\cos\frac x3\,dx`), [uv(tex`u=3x+5`, tex`v=3\sin\frac x3`), texd`=3(3x+5)\sin\tfrac x3-9\int\sin\tfrac x3\,dx`, texd`=3(3x+5)\sin\tfrac x3+27\cos\tfrac x3+c`, t('Dividing by ' + tex`\frac13` + ' is multiplying by 3.', 'القسمة على ' + tex`\frac13` + ' يعني ضرب في 3.')], true)}
          ${ex(it('e', tex`\int x^2e^x\,dx`), [t('Tabular: ', 'بالجدول: ') + tex`x^2,\ 2x,\ 2,\ 0`, texd`=x^2e^x-2xe^x+2e^x+c`, texd`=(x^2-2x+2)e^x+c`])}
          ${ex(it('t', tex`\int2\ln^2x\,dx`), [uv(tex`u=\ln^2x`, tex`v=2x`), texd`=2x\ln^2x-4\int\ln x\,dx`, texd`=2x\ln^2x-4x\ln x+4x+c`])}`),

        page(html`
          ${ex(it('k', tex`\int(x^2+2x-3)e^{-x}dx`), [t('Left: ', 'الشمال: ') + tex`x^2+2x-3,\ 2x+2,\ 2`, t('Right: ', 'اليمين: ') + tex`-e^{-x},\ e^{-x},\ -e^{-x}`, texd`-(x^2+2x-3)e^{-x}-(2x+2)e^{-x}-2e^{-x}`, texd`=-(x^2+4x+1)e^{-x}+c`], true)}
          ${ex(it('w', tex`\int(4x-x^2)5^x\,dx`), [t('Left: ', 'الشمال: ') + tex`4x-x^2,\ 4-2x,\ -2`, t('Each integration of ' + tex`5^x` + ' divides by ' + tex`\ln5` + ' once more.', 'كل تكامل لـ ' + tex`5^x` + ' بيقسم على ' + tex`\ln5` + ' مرة كمان.'), texd`=\frac{(4x-x^2)5^x}{\ln5}-\frac{(4-2x)5^x}{(\ln5)^2}`, texd`\quad-\frac{2\cdot5^x}{(\ln5)^3}+c`], true)}`),

        page(html`
          ${ex(it('y', tex`\int(x^2+6x-7)\cos x\,dx`), [t('Left: ', 'الشمال: ') + tex`x^2+6x-7,\ 2x+6,\ 2`, t('Right: ', 'اليمين: ') + tex`\sin x,\ -\cos x,\ -\sin x`, texd`(x^2+6x-7)\sin x+(2x+6)\cos x-2\sin x`, texd`=(x^2+6x-9)\sin x+(2x+6)\cos x+c`], true)}
          ${ex(it('u', tex`\int2x\arctan x\,dx`), [uv(tex`u=\arctan x`, tex`v=x^2`), texd`=x^2\arctan x-\int\frac{x^2}{1+x^2}\,dx`, t('Add and subtract 1 on top: ', 'زوّد 1 واطرح 1 في البسط: ') + tex`\frac{x^2}{1+x^2}=1-\frac{1}{1+x^2}`, texd`=x^2\arctan x-x+\arctan x+c`], true)}`),

        page(html`
          ${ex(it('n', tex`\int x\operatorname{arccot}x\,dx`), [uv(tex`u=\operatorname{arccot}x`, tex`v=\frac{x^2}{2}`) + ' ' + t('Here du has a <b>minus</b>.', 'وهنا du فيها <b>سالب</b>.'), texd`=\frac{x^2}{2}\operatorname{arccot}x+\frac12\int\frac{x^2}{1+x^2}\,dx`, texd`=\frac{x^2}{2}\operatorname{arccot}x+\frac x2-\frac12\arctan x+c`], true)}
          ${ex(it('s', tex`\int12x^3\arctan x\,dx`), [uv(tex`u=\arctan x`, tex`v=3x^4`), t('Divide: ', 'اقسم: ') + tex`\frac{x^4}{1+x^2}=x^2-1+\frac{1}{1+x^2}`, texd`=3x^4\arctan x-3\int\frac{x^4}{1+x^2}\,dx`, texd`=3x^4\arctan x-x^3+3x-3\arctan x+c`], true)}
          <${Hand}>${t('Pattern of n, s, u: the inverse is u, then divide first.', 'النمط في n و s و u: العكسية هي u، وبعدها اقسم الأول.')}</${Hand}>`),

        page(html`
          <${H1}>${t('Break the fraction', 'كسّر الكسر')}</${H1}>
          <${P} small=${true}>${X('A <b>rational function</b> is a quotient of polynomials. Write it as a sum of simpler fractions, the <b>partial fractions</b>, which are easily integrated.', 'الـ <b>rational function</b> هي كثيرة حدود على كثيرة حدود. اكتبها كمجموع كسور أبسط اسمها <b>partial fractions</b>، وتكاملها سهل.')}</${P}>
          <${Def}>${X(texd`\frac{5x-3}{x^2-2x-3}=\frac{2}{x+1}+\frac{3}{x-3}`, texd`\frac{5x-3}{x^2-2x-3}=\frac{2}{x+1}+\frac{3}{x-3}`)}</${Def}>
          ${ex(t('Way 1 (lecture): equate coefficients', 'طريقة 1 (المحاضرة): ساوي المعاملات'), [t('Factor, and write A and B. They are the <b>undetermined coefficients</b>.', 'حلل واكتب A و B. اسمهم <b>undetermined coefficients</b>.'), texd`5x-3=A(x-3)+B(x+1)`, texd`=(A+B)x-3A+B`, t('Like powers of x must be equal:', 'معاملات نفس الأس لازم تتساوى:'), texd`A+B=5,\quad-3A+B=-3`, t('Subtract: ', 'اطرح: ') + tex`4A=8` + t(', so ', '، يبقى ') + tex`A=2,\ B=3`], true)}
          <${Hand}>${t('Two easy ln integrals instead of one hard one.', 'تكاملين ln سهلين بدل واحد صعب.')}</${Hand}>`, t('Partial fractions', 'الكسور الجزئية')),

        page(html`
          <${H2}>${t('Way 2: put a value of x', 'طريقة 2: عوّض بقيمة x')}</${H2}>
          <${P} small=${true}>${X('The section’s way: choose the x that makes one bracket <b>zero</b>.', 'طريقة السكشن: اختار الـ x اللي <b>بتصفّر</b> قوس.')}</${P}>
          <${Box} kind="exam">${wr('w-pf', 'Exam 2022/23', texd`\int\frac{5x-3}{x^2-2x-3}\,dx`, [t('The lecture’s opening example.', 'ده أول مثال في المحاضرة.'), texd`\frac{5x-3}{(x+1)(x-3)}=\frac{A}{x+1}+\frac{B}{x-3}`, texd`5x-3=A(x-3)+B(x+1)`, t('At ', 'عند ') + tex`x=3` + ': ' + tex`12=4B` + t(', so ', ' يبقى ') + tex`B=3`, t('At ', 'عند ') + tex`x=-1` + ': ' + tex`-8=-4A` + t(', so ', ' يبقى ') + tex`A=2`, texd`\int\left(\frac{2}{x+1}+\frac{3}{x-3}\right)dx`, texd`=2\ln|x+1|+3\ln|x-3|+c`])}</${Box}>`),

        page(html`
          <${H2}>${t('Two conditions, four steps', 'شرطين وأربع خطوات')}</${H2}>
          <${Box} kind="watch">${S('(1) The degree of the top must be <b>less</b> than the degree of the bottom: a <b>proper</b> fraction. If not, <b>divide</b> and work with the remainder. (2) You must know the <b>factors</b> of the bottom. In theory every real polynomial is a product of real linear and quadratic factors; in practice they may be hard to find.', 'أول شرط: درجة البسط <b>أقل</b> من درجة المقام، يعني كسر <b>proper</b>. لو لأ، <b>اقسم</b> واشتغل على الباقي. تاني شرط: لازم تعرف <b>عوامل</b> المقام. نظريًا أي كثيرة حدود حقيقية بتتحلل لخطي وتربيعي، بس عمليًا ممكن يبقى صعب.')}</${Box}>
          <${OL} items=${A ? ['لكل عامل خطي ' + tex`(x-r)^m` + ' اكتب <b>m كسور</b> فوقهم أرقام.', 'لكل تربيعي <b>irreducible</b> (مالوش جذور حقيقية) ' + tex`(x^2+px+q)^n` + ' اكتب <b>n كسور</b> فوقهم ' + tex`Bx+C` + '.', 'ساوي الكسر الأصلي بمجموعهم، وشيل المقامات، ورتب تنازليًا حسب أس x.', 'ساوي معاملات نفس الأس وحل المعادلات.'] : ['For each linear factor ' + tex`(x-r)^m` + ' assign <b>m fractions</b> with numbers on top.', 'For each <b>irreducible</b> quadratic (no real roots) ' + tex`(x^2+px+q)^n` + ' assign <b>n fractions</b> with ' + tex`Bx+C` + ' on top.', 'Set the original fraction equal to the sum, clear the fractions, arrange in decreasing powers of x.', 'Equate the coefficients of like powers and solve.']} />
          <${Hand}>${t('These four steps are the box in the lecture.', 'الأربع خطوات دي هي مربع المحاضرة.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Linear factors, all different', 'عوامل خطية مختلفة')}</${H2}>
          ${ex(t('Section 1, book Ex 2: ', 'السكشن 1، والكتاب مثال 2: ') + tex`\int\frac{x+1}{x^2-3x+2}\,dx`, [texd`x+1=A(x-2)+B(x-1)`, t('At ', 'عند ') + tex`x=1` + ': ' + tex`A=-2` + t('. At ', '. وعند ') + tex`x=2` + ': ' + tex`B=3`, texd`=-2\ln|x-1|+3\ln|x-2|+c`])}
          ${ex(t('Section 2, book Ex 1: ', 'السكشن 2، والكتاب مثال 1: ') + tex`\int\frac{x+1}{x^3+x^2-6x}\,dx`, [t('Take x out first:', 'طلّع x عامل مشترك الأول:'), texd`x(x^2+x-6)=x(x-2)(x+3)`, texd`x+1=A(x-2)(x+3)+Bx(x+3)+Cx(x-2)`, t('At ', 'عند ') + tex`x=0` + ': ' + tex`1=-6A,\ A=-\tfrac16`, t('At ', 'عند ') + tex`x=2` + ': ' + tex`3=10B,\ B=\tfrac{3}{10}`, t('At ', 'عند ') + tex`x=-3` + ': ' + tex`-2=15C,\ C=-\tfrac{2}{15}`, texd`-\tfrac16\ln|x|+\tfrac{3}{10}\ln|x-2|-\tfrac{2}{15}\ln|x+3|+c`], true)}`),

        page(html`
          <${H2}>${t('Lecture Example 1: three equations', 'مثال المحاضرة 1: تلات معادلات')}</${H2}>
          ${ex(tex`\int\frac{x^2+4x+1}{(x-1)(x+1)(x+3)}\,dx`, [t('A over ' + tex`x-1` + ', B over ' + tex`x+1` + ', C over ' + tex`x+3` + '. Clear the fractions:', 'الـ A على ' + tex`x-1` + '، والـ B على ' + tex`x+1` + '، والـ C على ' + tex`x+3` + '. شيل المقامات:'), texd`(A+B+C)x^2+(4A+2B)x`, texd`\quad+(3A-3B-C)`, t('Equate with ' + tex`x^2+4x+1` + ':', 'ساوي بـ ' + tex`x^2+4x+1` + ':'), texd`A+B+C=1`, texd`4A+2B=4`, texd`3A-3B-C=1`, texd`A=\tfrac34,\quad B=\tfrac12,\quad C=-\tfrac14`, texd`\tfrac34\ln|x-1|+\tfrac12\ln|x+1|-\tfrac14\ln|x+3|+K`], true)}
          <${P} small=${true}>${X('The lecture writes <b>K</b> for the constant, so that nobody mixes it with the coefficient C.', 'المحاضرة كاتبة الثابت <b>K</b>، عشان مايتلخبطش مع المعامل C.')}</${P}>`),

        page(html`<${Fig} name="ca-forms" head=${t('What do I write for this factor?', 'أكتب إيه للعامل ده؟')} />`, t('Repeated and quadratic factors', 'عوامل مكررة وتربيعية')),

        page(html`
          <${H2}>${t('Keep this table', 'احفظ الجدول ده')}</${H2}>
          <${TB} head=${true} cols="1fr 1.5fr" rows=${[[t('in the bottom', 'في المقام'), t('write', 'اكتب')], [tex`x-r`, tex`\frac{A}{x-r}`], [tex`(x-r)^2`, tex`\frac{A_1}{x-r}+\frac{A_2}{(x-r)^2}`], [tex`(x-r)^m`, tex`\frac{A_1}{x-r}+\dots+\frac{A_m}{(x-r)^m}`], [tex`x^2+px+q`, tex`\frac{Bx+C}{x^2+px+q}`], [tex`(x^2+px+q)^n`, tex`\frac{B_1x+C_1}{x^2+px+q}+\dots` + '<br/>' + tex`+\frac{B_nx+C_n}{(x^2+px+q)^n}`]]} />
          <${P} small=${true}>${X('The two quadratics have <b>no real roots</b>. The number of unknown letters always equals the <b>degree of the bottom</b>.', 'التربيعي في آخر سطرين <b>مالوش جذور حقيقية</b>. وعدد الحروف المجهولة دايما بيساوي <b>درجة المقام</b>.')}</${P}>
          <${Hand}>${t('Count the letters before you solve.', 'عد الحروف قبل ما تحل.')}</${Hand}>`),

        page(html`${exam(mq('q-6x7', /∫6x\+7\(x\+2\)2dx/), fromLec)}`),

        page(html`
          ${ex(t('Example 2, a repeated factor: ', 'مثال 2، عامل مكرر: ') + tex`\int\frac{6x+7}{(x+2)^2}\,dx`, [texd`\frac{6x+7}{(x+2)^2}=\frac{A}{x+2}+\frac{B}{(x+2)^2}`, texd`6x+7=A(x+2)+B=Ax+(2A+B)`, tex`A=6` + t(', and ', '، و ') + tex`12+B=7` + t(' gives ', ' يعني ') + tex`B=-5`, texd`=6\int\frac{dx}{x+2}-5\int(x+2)^{-2}dx`, texd`=6\ln|x+2|+5(x+2)^{-1}+c`].map((x, i) => i === 2 && A ? 'يبقى ' + x : x), true)}
          <${Box} kind="watch">${S('<b>Why +5?</b> ' + tex`\int(x+2)^{-2}dx=\frac{(x+2)^{-1}}{-1}` + ', so −5 becomes +5. Only the <b>first</b> power gives ln; the second gives a fraction.', '<b>ليه موجب 5؟</b> لأن ' + tex`\int(x+2)^{-2}dx=\frac{(x+2)^{-1}}{-1}` + '، فالسالب بقى موجب. الأس <b>الأول</b> بس بيدّي ln، والتاني بيدّي كسر.')}</${Box}>`),

        page(html`${exam(rq('r-bk3', [1, 2], /∫x2\+1\(x\+2\)3dx/, /^Inx\(x−1\)\(x\+1\)2=/), fromBook)}`, t('Repeated factors in the book', 'عوامل مكررة من الكتاب')),

        page(html`
          ${ex(t('Book Example 3: ', 'مثال الكتاب 3: ') + tex`\int\frac{3x+5}{x^3-x^2-x+1}\,dx`, [t('Factor by grouping:', 'حلل بالتجميع:'), texd`x^2(x-1)-(x-1)=(x-1)^2(x+1)`, texd`\frac{A}{x+1}+\frac{B}{x-1}+\frac{C}{(x-1)^2}`, t('Clear the fractions and compare:', 'شيل المقامات وقارن المعاملات:'), texd`A+B=0,\quad-2A+C=3`, texd`A-B+C=5`, texd`A=\tfrac12,\quad B=-\tfrac12,\quad C=4`, texd`=\tfrac12\ln|x+1|-\tfrac12\ln|x-1|-\frac{4}{x-1}+c`], true)}`),

        page(html`
          ${ex(t('Book Example 4: ', 'مثال الكتاب 4: ') + tex`\int\frac{x^2+1}{(x+2)^3}\,dx`, [texd`x^2+1=A(x+2)^2+B(x+2)+C`, t('At ', 'عند ') + tex`x=-2` + ': ' + tex`C=5`, t('Compare ', 'قارن ') + tex`x^2` + ': ' + tex`A=1` + t('. Compare x: ', '. وقارن x: ') + tex`0=4A+B` + t(', so ', ' يبقى ') + tex`B=-4`, texd`\int\left(\tfrac{1}{x+2}-\tfrac{4}{(x+2)^2}+\tfrac{5}{(x+2)^3}\right)dx`, texd`=\ln|x+2|+\frac{4}{x+2}-\frac{5}{2(x+2)^2}+c`], true)}
          <${P} small=${true}>${X('‡ Some lines of the book print ' + tex`(x+1)^3` + '. The question is with ' + tex`(x+2)^3` + '.', '‡ في كام سطر الكتاب طابع ' + tex`(x+1)^3` + '، والسؤال على ' + tex`(x+2)^3` + '.')}</${P}>`),

        page(html`
          ${ex(t('Book Example 5: ', 'مثال الكتاب 5: ') + tex`\int\frac{x}{(x-1)(x+1)^2}\,dx`, [texd`\frac{A}{x-1}+\frac{B_1}{x+1}+\frac{B_2}{(x+1)^2}`, texd`x=A(x+1)^2`, texd`\quad+B_1(x-1)(x+1)+B_2(x-1)`, texd`A+B_1=0,\quad2A+B_2=1`, texd`A-B_1-B_2=0`, texd`A=\tfrac14,\quad B_1=-\tfrac14,\quad B_2=\tfrac12`, texd`\tfrac14\ln|x-1|-\tfrac14\ln|x+1|-\frac{1}{2(x+1)}+c`], true)}
          <${Hand}>${t('Two ln, then one fraction.', 'اتنين ln وبعدهم كسر واحد.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Example 5: a repeated quadratic', 'مثال 5: تربيعي مكرر')}</${H2}>
          ${ex(tex`\int\frac{dx}{x(x^2+1)^2}`, [texd`\frac Ax+\frac{Bx+C}{x^2+1}+\frac{Dx+E}{(x^2+1)^2}`, t('Multiply by ' + tex`x(x^2+1)^2` + ':', 'اضرب في ' + tex`x(x^2+1)^2` + ':'), texd`1=A(x^2+1)^2+(Bx+C)x(x^2+1)`, texd`\quad+(Dx+E)x`, texd`=(A+B)x^4+Cx^3`, texd`\quad+(2A+B+D)x^2+(C+E)x+A`, t('The left side is only the number 1:', 'الطرف الشمال هو الرقم 1 بس:'), texd`A+B=0,\quad C=0`, texd`2A+B+D=0,\quad C+E=0,\quad A=1`, t('So ', 'يبقى ') + tex`A=1,\ B=-1,\ C=0,` + ' ' + tex`D=-1,\ E=0`], true)}
          <${Hand}>${t('Next page: the integration.', 'الصفحة الجاية: التكامل نفسه.')}</${Hand}>`),

        page(html`
          ${ex(t('Example 5, the integration', 'مثال 5، التكامل'), [t('Use ' + tex`u=x^2+1` + ', ' + tex`du=2x\,dx` + ' in the last two.', 'استخدم ' + tex`u=x^2+1` + ' و ' + tex`du=2x\,dx` + ' في آخر اتنين.'), texd`\int\frac{dx}{x}-\int\frac{x\,dx}{x^2+1}-\int\frac{x\,dx}{(x^2+1)^2}`, texd`=\ln|x|-\tfrac12\ln(x^2+1)+\frac{1}{2(x^2+1)}+K`, texd`=\ln\frac{|x|}{\sqrt{x^2+1}}+\frac{1}{2(x^2+1)}+K`], true)}
          <${Box} kind="pencil">${S('Match the bottom with the right form.', 'وصّل كل مقام بالشكل الصح.')}<${Gap} h=${6} />
          <${Match} id="m-form" left=${[tex`(x+2)^2`, tex`x^2-4`, tex`x(x^2+4)`]} right=${[tex`\frac Ax+\frac{Bx+C}{x^2+4}`, tex`\frac{A}{x+2}+\frac{B}{(x+2)^2}`, tex`\frac{A}{x-2}+\frac{B}{x+2}`]} answer=${[1, 2, 0]} /></${Box}>`),

        page(html`
          <${H1}>${t('Cover it up!', 'غطّيه!')}</${H1}>
          <${Def}>${X('<b>The Heaviside "cover-up" method.</b> To find the number over ' + tex`x-r` + ': cover ' + tex`x-r` + ' in the original fraction and evaluate the rest at ' + tex`x=r` + '.', '<b>طريقة Heaviside للتغطية</b> <bdi dir="ltr">(cover-up)</bdi>. عشان تجيب الرقم اللي فوق ' + tex`x-r` + ': غطي ' + tex`x-r` + ' في الكسر الأصلي، وعوّض في الباقي بـ ' + tex`x=r` + '.')}</${Def}>
          <${Box} kind="watch">${S('Only when the fraction is <b>proper</b> and the bottom is a product of <b>distinct</b> linear factors, each to the <b>first power</b>.', 'بس لما الكسر <b>proper</b>، والمقام عوامل خطية <b>مختلفة</b>، وكل واحد <b>أس 1</b>.')}</${Box}>
          <${H2}>${t('Why it works', 'بتنفع ليه؟')}</${H2}>
          <${P} small=${true}>${X('Multiply both sides by ' + tex`x-1` + '. The left loses that factor; the right becomes', 'اضرب الطرفين في ' + tex`x-1` + '. الشمال بيروح منه العامل ده، واليمين بيبقى:')}</${P}>
          ${ex(null, [texd`A+\frac{B(x-1)}{x-2}+\frac{C(x-1)}{x-3}`, t('At ' + tex`x=1` + ' the last two are 0. Only <b>A</b> stays.', 'عند ' + tex`x=1` + ' آخر اتنين بيبقوا صفر، ومابيفضلش غير <b>A</b>.')], true)}`, t('The cover-up method', 'طريقة التغطية')),

        page(html`<${Fig} name="ca-cover" head=${t('Put your finger on a factor', 'حط صباعك على عامل')} />`),

        page(html`${exam(rq('r-cov', 4, /thevalueofBis/), fromLec)}
          ${ex(t('Example 6, all three', 'مثال 6، التلاتة'), [t('Covering ' + tex`x-1` + ':', 'لو غطيت ' + tex`x-1` + ':'), texd`A=\frac{1^2+1}{(1-2)(1-3)}=\frac22=1`, t('Covering ' + tex`x-3` + ':', 'ولو غطيت ' + tex`x-3` + ':'), texd`C=\frac{3^2+1}{(3-1)(3-2)}=\frac{10}{2}=5`, t('With B from the question above:', 'ومعاهم B من السؤال اللي فوق:'), texd`\ln|x-1|-5\ln|x-2|+5\ln|x-3|+c`], true)}`),

        page(html`
          <${H2}>${t('Top too big? Divide first ‡', 'البسط أكبر؟ اقسم الأول ‡')}</${H2}>
          <${P} small=${true}>${X('The slides mention this case but do not show its example, so this one is added.', 'السلايدات ذكرت الحالة دي من غير ما تحل مثالها، فالمثال ده إضافة.')}</${P}>
          ${ex(tex`\int\frac{2x^3-4x^2-x-3}{x^2-2x-3}\,dx`, [t('Long division gives ' + tex`2x` + ' with remainder ' + tex`5x-3` + ':', 'القسمة المطولة بتدّي ' + tex`2x` + ' والباقي ' + tex`5x-3` + ':'), texd`\int\left(2x+\frac{5x-3}{x^2-2x-3}\right)dx`, texd`=x^2+2\ln|x+1|+3\ln|x-3|+c`], true)}
          <${Dumb} qa=${A ? [['ينفع أستخدم التغطية مع ' + tex`(x-1)^2` + '؟', 'هتجيب بس الرقم اللي فوق ' + tex`(x-1)^2` + '. الباقي هاته بمساواة المعاملات.'], ['إزاي أعرف إني قسمت صح؟', 'اضرب ' + tex`2x` + ' في المقام وزوّد الباقي. لازم البسط يرجع.']] : [['Can I cover up with ' + tex`(x-1)^2` + '?', 'It gives only the number over ' + tex`(x-1)^2` + '. Get the other one by equating coefficients.'], ['How do I check the division?', 'Multiply ' + tex`2x` + ' by the bottom and add the remainder. You must get the top.']]} />`),

        page(html`
          <${H1}>${t('Now with limits', 'ودلوقتي بحدود')}</${H1}>
          <${Box} kind="watch">${S('When you change x to u, <b>change the limits too</b>: put the old limits in ' + tex`u(x)` + '. Then you never return to x. Or return to x and use the old limits. <b>Never mix the two.</b>', 'لما تحوّل x لـ u، <b>حوّل الحدود كمان</b>: عوّض بالحدود القديمة في ' + tex`u(x)` + '، ومش هتحتاج ترجع لـ x. أو ارجع لـ x واستخدم الحدود القديمة. <b>ماتخلطش الاتنين.</b>')}</${Box}>
          ${ex(it('l', tex`\int_0^2xe^{1-x^2}dx`), [let_(tex`u=1-x^2`, tex`x\,dx=-\frac12\,du`), t('Limits: ' + tex`x=0` + ' gives 1, ' + tex`x=2` + ' gives ' + tex`-3` + '.', 'الحدود: عند ' + tex`x=0` + ' تطلع 1، وعند ' + tex`x=2` + ' تطلع ' + tex`-3` + '.'), texd`-\tfrac12\int_1^{-3}e^u\,du=-\tfrac12(e^{-3}-e)`, texd`=\tfrac12(e-e^{-3})\approx1.334`], true)}
          <${P} small=${true}>${X('<b>By parts with limits:</b>', '<b>التجزئة بحدود:</b>')}${X(texd`\int_a^bu\,dv=\Big[uv\Big]_a^b-\int_a^bv\,du`, texd`\int_a^bu\,dv=\Big[uv\Big]_a^b-\int_a^bv\,du`)}</${P}>`, t('Sheet 3: definite integrals', 'شيت 3: تكامل محدود')),

        page(html`<${Fig} name="ca-newlimits" head=${t('Same area, new axis', 'نفس المساحة على محور جديد')} />`),

        page(html`${exam(rq('r-s3', [2, 4, 4], /∫−4−31x2−4dx/, /∫01xe−xdx/, /∫0πsinxcos2xdx/), from3)}`),

        page(html`
          ${ex(it('m', tex`\int_0^\pi x\cos2x\,dx`), [uv(tex`u=x`, tex`v=\frac12\sin2x`), texd`\left[\tfrac x2\sin2x+\tfrac14\cos2x\right]_0^\pi`, texd`=\left(0+\tfrac14\right)-\left(0+\tfrac14\right)=0`, t('Zero is fine: the positive and negative parts cancel.', 'الصفر إجابة سليمة: الجزء الموجب والسالب لغوا بعض.')], true)}
          ${ex(it('n', tex`\int_{-4}^{-3}\frac{1}{x^2-4}\,dx`), [t('By cover-up:', 'بالتغطية:'), texd`\frac{1}{(x-2)(x+2)}=\frac{1/4}{x-2}-\frac{1/4}{x+2}`, texd`\frac14\Big[\ln\left|\frac{x-2}{x+2}\right|\Big]_{-4}^{-3}=\tfrac14(\ln5-\ln3)`, texd`=\tfrac14\ln\tfrac53\approx0.128`, t('x is negative here, so the absolute value is necessary.', 'الـ x هنا سالبة، فالمقياس ضروري.')], true)}`),

        page(html`
          ${ex(it('o', tex`\int_0^1\frac{2\sqrt x}{1+x}\,dx`), [let_(tex`u=\sqrt x`, tex`x=u^2,\ dx=2u\,du`), texd`\int_0^1\frac{4u^2}{1+u^2}\,du=4\int_0^1\left(1-\frac{1}{1+u^2}\right)du`, texd`=4\Big[u-\tan^{-1}u\Big]_0^1=4-\pi\approx0.858`], true)}
          ${ex(it('p', tex`\int_1^2\frac{1}{x\sqrt{1-\ln^2x}}\,dx`), [t(tex`u=\ln x` + '; the limits become 0 and ' + tex`\ln2` + '.', 'خد ' + tex`u=\ln x` + '، والحدود بقت 0 و ' + tex`\ln2` + '.'), texd`\int_0^{\ln2}\frac{du}{\sqrt{1-u^2}}=\sin^{-1}(\ln2)\approx0.766`])}
          <${Box} kind="watch">${S('Calculator in <b>radians</b>! In degree mode you get 43.9, which is wrong here.', 'الآلة على <b>radian</b>! لو على degree هتطلع 43.9، وده غلط هنا.')}</${Box}>`),

        page(html`
          ${ex(it('q', tex`\int_{\pi/4}^{\pi/3}\frac{1}{\cos^2x}\,dx`), [t('In the table: it is ' + tex`\sec^2x` + '.', 'دي في الجدول: ' + tex`\sec^2x` + '.'), texd`\Big[\tan x\Big]_{\pi/4}^{\pi/3}=\sqrt3-1\approx0.732`])}
          ${ex(it('u', tex`\int_0^\pi\sin x\cos^2x\,dx`), [t(tex`u=\cos x` + '; the limits become 1 and ' + tex`-1` + '.', 'خد ' + tex`u=\cos x` + '، والحدود بقت 1 و ' + tex`-1` + '.'), texd`-\int_1^{-1}u^2\,du=\int_{-1}^1u^2\,du=\Big[\tfrac{u^3}{3}\Big]_{-1}^1=\tfrac23`, t('Swapping the limits changes the sign.', 'تبديل الحدود بيغيّر الإشارة.')], true)}
          ${ex(it('v', tex`\int_0^1xe^{-x}dx`), [uv(tex`u=x`, tex`v=-e^{-x}`), texd`\Big[-xe^{-x}-e^{-x}\Big]_0^1=\left(-\tfrac1e-\tfrac1e\right)-(0-1)`, texd`=1-\tfrac2e\approx0.264`])}`),

        page(html`
          ${ex(it('y', tex`\int_0^1\arctan x\,dx`), [t('Use the section’s result.', 'استخدم ناتج السكشن.'), texd`\Big[x\arctan x-\tfrac12\ln(1+x^2)\Big]_0^1`, texd`=\tfrac\pi4-\tfrac12\ln2\approx0.439`])}
          ${ex(it('x', tex`\int_{\pi/4}^{\pi/2}\frac{x}{\sin^2x}\,dx`), [uv(tex`u=x`, tex`v=-\cot x`), texd`\Big[-x\cot x+\ln|\sin x|\Big]_{\pi/4}^{\pi/2}`, t('At ', 'عند ') + tex`\tfrac\pi2` + ': ' + tex`0+\ln1=0`, t('At ', 'عند ') + tex`\tfrac\pi4` + ': ' + tex`-\tfrac\pi4-\tfrac12\ln2`, texd`=\tfrac\pi4+\tfrac12\ln2\approx1.132`], true)}`),

        page(html`
          <${H2}>${t('z) The integral that comes back', 'المسألة z: التكامل اللي بيرجع')}</${H2}>
          ${ex(tex`I=\int_0^{\pi/2}e^{2x}\cos x\,dx`, [t('Keep trig as u, ' + tex`v=\frac12e^{2x}` + '. No limits yet.', 'خلي الـ trig هي u، و ' + tex`v=\frac12e^{2x}` + '. ومن غير حدود لسه.'), texd`I=\tfrac12e^{2x}\cos x+\tfrac12\int e^{2x}\sin x\,dx`, texd`I=\tfrac12e^{2x}\cos x+\tfrac14e^{2x}\sin x-\tfrac14I`, texd`\tfrac54I=\tfrac14e^{2x}(2\cos x+\sin x)`, t('Now the limits:', 'ودلوقتي الحدود:'), texd`\Big[\tfrac15e^{2x}(2\cos x+\sin x)\Big]_0^{\pi/2}`, texd`=\frac{e^\pi-2}{5}\approx4.228`], true)}
          <${Hand}>${t('At 0 the bracket is 2, not 0!', 'عند الصفر القوس قيمته 2، مش صفر!')}</${Hand}>`),

        page(html`
          <${H2}>${t('w) The boss level', 'المسألة w: أصعب واحدة')}</${H2}>
          ${ex(tex`\int_0^12\sqrt{2x+x^2}\,dx`, [t('Square: ', 'كمّل المربع: ') + tex`2x+x^2=(x+1)^2-1`, t(tex`u=x+1` + ', limits 1 and 2: ', 'خد ' + tex`u=x+1` + '، والحدود 1 و 2: ') + tex`2\int_1^2\sqrt{u^2-1}\,du`, t('Call ' + tex`J=\int\sqrt{u^2-1}\,du` + '. By parts, with ' + tex`u^2=(u^2-1)+1` + ' on top:', 'سمّي ' + tex`J=\int\sqrt{u^2-1}\,du` + '. بالتجزئة، واكتب ' + tex`u^2=(u^2-1)+1` + ' في البسط:'), texd`J=u\sqrt{u^2-1}-\int\frac{u^2}{\sqrt{u^2-1}}\,du`, texd`J=u\sqrt{u^2-1}-J-\int\frac{du}{\sqrt{u^2-1}}`, t('Formula 22 of Lecture 7:', 'قانون 22 في محاضرة 7:'), texd`2J=u\sqrt{u^2-1}-\cosh^{-1}u`, t('From 1 to 2 (at 1 both terms are 0):', 'من 1 لـ 2 (وعند 1 الحدين صفر):'), texd`=2\sqrt3-\cosh^{-1}2`, texd`=2\sqrt3-\ln(2+\sqrt3)\approx2.147` + ' ‡'], true)}`),

        page(html`
          <${Bullets} items=${A ? [
            'اسأل بالترتيب: جدول، ' + tex`f(ax+b)` + '، تعويض، مربع، كسور، تجزئة.', 'مع ' + tex`f(ax+b)` + ' اقسم على a، وده للخطي بس.', 'التعويض: u اللي جوه، وبدّل <b>كل حاجة</b> حتى dx.', 'المقام أس 1 بيدّي ln، وأس أكبر بيدّي كسر.', 'إكمال المربع: نص معامل x، واطرح مربعه، وبعدها ' + tex`\frac rw\tan^{-1}` + '.', 'التجزئة: ' + tex`\int u\,dv=uv-\int v\,du` + '، والـ u بترتيب ILATE.', 'لو ' + tex`x^n` + ' مع sin أو cos أو e: الجدول.', 'لو ' + tex`e^x\cos x` + ': مرتين، وحل المعادلة في I.', 'الكسور: proper الأول، وبعدها عوامل، وبعدها A و B.', 'التغطية للعوامل الخطية المختلفة بس.', 'غيّرت المتغير؟ غيّر الحدود.', 'اشتق الإجابة، وماتنساش ' + tex`+c` + '.'
          ] : [
            'Ask in order: table, ' + tex`f(ax+b)` + ', substitution, square, fractions, by parts.', 'For ' + tex`f(ax+b)` + ' divide by a. Linear inside only.', 'Substitution: u is the inside; replace <b>everything</b>, dx too.', 'Power 1 below gives ln; a bigger power gives a fraction.', 'Square: half the x-number, subtract its square, then ' + tex`\frac rw\tan^{-1}` + '.', 'By parts: ' + tex`\int u\,dv=uv-\int v\,du` + ', u by ILATE.', tex`x^n` + ' with sin, cos or e: the table.', tex`e^x\cos x` + ': twice, then solve for I.', 'Fractions: proper first, then factors, then A and B.', 'Cover-up: only distinct linear factors.', 'New variable? New limits.', 'Differentiate your answer, and never forget ' + tex`+c` + '.'
          ]} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('You can climb back up now', 'دلوقتي تعرف ترجع طالع')}</${H1}>
            <${P}>${t('Four paths, one table at the end of all of them.', 'أربع سكك، وآخرهم كلهم جدول واحد.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [9], t: Date.now() } }}>${t('Take the Lecture 9 quiz', 'حل كويز المحاضرة 9')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 9, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 9, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
