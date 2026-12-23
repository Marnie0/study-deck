// Head First chapter for Calculus Lecture 4 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Rules of Differentiation: product, quotient, chain, rules together, First rev 5 to 12, trigonometric and inverse trigonometric functions, Sheets 1 and 3,
// implicit differentiation and the tangent line. Every fact, example and number comes from the lecture's notes; analogies and drills marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.calc = H.chapters.calc || {};
  const { html, T } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-calc4')) {
    const s = document.createElement('style'); s.id = 'hf-css-calc4';
    s.textContent = `
.hfb .hfp math.tml-display{ margin:.28em 0; overflow:hidden; } .hfb .hfp .mw-d{ margin:.2em 0; line-height:1.9; }
.hfb .hfp math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.32em; } .hfb .hfp .hf-mcq math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.16em; } .hfb .hfp .hf-calc4-rp .w math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.1em; } .hfb .hfp .hf-calc4-sh math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.16em; }
.hfb .hf-calc4-ex{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 10px 6px; background:var(--paper); }
.hfb .hf-calc4-ex.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 26%, transparent); }
.hfb .hf-calc4-ex > b.t{ display:block; font:800 13.5px/1.25 var(--body); color:var(--hf-k); margin-bottom:2px; }
.hfb .hf-calc4-ex > p{ margin:0; font-size:14px; line-height:1.4; color:var(--ink); } .hf-ar .hf-calc4-ex > p, .hf-ar .hf-calc4-ex > b.t{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-calc4-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-calc4-tb > span{ padding:4px 8px; font-size:13.8px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; display:flex; align-items:center; }
.hfb .hf-calc4-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-calc4-tb > span.k{ background:var(--hf-grey); font-weight:600; }
.hf-ar .hf-calc4-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-calc4-ol{ display:grid; gap:4px; margin:0; padding:0; list-style:none; counter-reset:c3; }
.hfb .hf-calc4-ol li{ position:relative; padding-left:26px; font-size:14px; line-height:1.38; color:var(--ink); counter-increment:c3; }
.hfb .hf-calc4-ol li::before{ content:counter(c3); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-calc4-ol li{ padding-left:0; padding-right:26px; line-height:1.58; font-family:"IBM Plex Sans Arabic", var(--body); } .hf-ar .hf-calc4-ol li::before{ left:auto; right:0; top:2px; }
.hfb .hf-calc4-rp{ display:grid; gap:4px; direction:ltr; }
.hfb .hf-calc4-rp .q{ margin:0; font:600 13.8px/1.35 var(--body); color:var(--ink); } .hfb .hf-calc4-rp .q small{ font:600 12.5px/1 var(--body); color:var(--graphite); }
.hfb .hf-calc4-rp .os{ display:grid; gap:4px; margin-top:3px; }
.hfb .hf-calc4-rp .tf{ display:grid; grid-template-columns:minmax(0,1fr) 112px; gap:8px; align-items:center; } .hfb .hf-calc4-rp .tf .os{ margin:0; }
.hfb .hf-calc4-rp .os button{ font:600 13.5px/1.2 var(--body); min-height:32px; padding:3px 4px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:center; }
.hfb .hf-calc4-rp .os button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); } .hfb .hf-calc4-rp .os button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 11%, var(--paper)); }
.hfb .hf-calc4-rp .w{ margin:0; min-height:50px; border-left:3px solid var(--hf-k); padding-left:9px; font-size:13.5px; line-height:1.36; color:var(--ink); }
.hf-ar .hf-calc4-rp .w[dir=rtl]{ border-left:0; padding-left:0; border-right:3px solid var(--hf-k); padding-right:9px; font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
`;
    document.head.appendChild(s);
  }

  const strip = s => String(s).replace(/<[^>]+>/g, '');
  const noref = s => String(s).replace(/\s*\(L\d[^()]*\)\s*$/, '');
  const Ex = ({ t, k, children }) => html`<div className=${'hf-calc4-ex hf-in' + (k ? ' k' : '')}>${t && html`<b className="t">${T(t)}</b>`}${[].concat(children).filter(Boolean).map((x, i) => html`<p key=${i}>${typeof x === 'string' ? T(x) : x}</p>`)}</div>`;
  const TB = ({ cols, rows, head }) => html`<div className="hf-calc4-tb hf-in" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
  const OL = ({ items }) => html`<ol className="hf-calc4-ol hf-in">${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;

  const shortSrc = s => strip(s).replace(/^Exam /, '').replace(/, Exam /g, ', ').replace(/ Model B/g, ' B');
  // several short questions of the doctors on one page: every one is answered on its own, and the reason of the last tap is shown below
  function Rapid({ id, qs, cols = 4 }) {
    const ar = useAr(), [p, setP] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null);
    const why = last == null ? null : ar && qs[last][1] ? qs[last][1][p[last]] : qs[last][0].o[p[last]][1];
    return html`<div className="hf-calc4-rp hf-in">${qs.map(([q], i) => html`<div key=${i} className=${q.o.length === 2 ? 'tf' : ''}><p className="q">${T((i + 1) + '. ' + q.q)} <small>${qs.length === 1 ? strip(q.src) : shortSrc(q.src)}</small></p>
        <div className="os" style=${{ gridTemplateColumns: `repeat(${q.o.length === 2 ? 2 : [].concat(cols)[i] || [].concat(cols)[0]}, minmax(0,1fr))` }}>${q.o.map((o, j) => html`<button key=${j} className=${p[i] == null ? '' : j === q.a ? 'ok' : j === p[i] ? 'no' : ''} aria-pressed=${String(p[i] === j)} onClick=${() => { if (p[i] == null) setP(Object.assign({}, p, { [i]: j })); setLast(i); }}>${T(o[0])}</button>`)}</div></div>`)}
      <p className="w" dir=${ar ? 'rtl' : 'ltr'}>${why ? T((ar ? 'سؤال ' : 'Question ') + (last + 1) + ': ' + noref(why)) : ar ? 'اختار إجابة، والسبب هيظهر هنا.' : 'Pick an answer and the reason appears here.'}</p></div>`;
  }

  H.chapters.calc[4] = {
    title: 'Rules of Differentiation', kicker: 'Chapter 4', run: 'product, quotient, chain',
    ar: { title: 'قواعد الاشتقاق', kicker: 'الفصل 4', run: 'الضرب والقسمة والسلسلة' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, Go } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 4), arQ = ((window.AR && window.AR.calc && window.AR.calc.lectures && window.AR.calc.lectures[4]) || {}).quiz || [];
      const norm = s => strip(s).replace(/[\s\u2061]+/g, '');
      const find = re => lec.quiz.findIndex(x => x.src && re.test(norm(x.q)));   // the doctors' questions; the pattern sees the text without spaces and tags
      const get = re => { const i = find(re), q = lec.quiz[i]; return q ? [Object.assign({}, q, { o: q.o.map(o => [o[0], noref(o[1])]) }), arQ[i] && arQ[i].map(noref)] : null; };
      const mq = (id, re) => { const g = get(re); return g && html`<${MCQ} id=${id} q=${g[0]} why=${g[1]} />`; };
      const rq = (id, cols, ...res) => html`<${Rapid} id=${id} cols=${cols} qs=${res.map(get).filter(Boolean)} />`;
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<p className="hf-p small">${X(en, ar)}</p>`;
      const ex = (tt, lines, k) => html`<${Ex} t=${tt} k=${k}>${lines}</${Ex}>`;
      const exam = (el, title) => html`<${Box} kind="exam" title=${title}>${el}</${Box}>`;
      const fromSheet3 = t('From Sheet 3', 'من شيت 3');
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('Lecture 3 gave you the power rule. Try it on ' + tex`x\cdot x` + ': the two derivatives are 1 and 1. Is the derivative of the product 1 · 1?', 'محاضرة 3 ادّتك قاعدة القوة. جرّب على ' + tex`x\cdot x` + ': مشتقة كل واحدة 1. طب مشتقة الضرب تبقى 1 في 1؟')}</${Box}>
          <${P} small=${true}>${X('No: ' + tex`x\cdot x=x^2` + ' and its derivative is ' + tex`2x` + '. Multiplying needs its own rule. So does dividing, and so does putting one function <b>inside</b> another.', 'لأ: ' + tex`x\cdot x=x^2` + ' ومشتقتها ' + tex`2x` + '. الضرب ليه قاعدة لوحده، والقسمة كمان، ودالة <b>جوه</b> دالة كمان.')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('A corrected misprint, or a true fact we added to the notes.', 'غلطة مطبوعة اتصلّحت، أو معلومة صح زودناها على الشرح.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('Paper and pencil. Every solution here is written line by line.', 'ورقة وقلم. كل حل هنا مكتوب سطر بسطر.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">4</span><span className="t">${A ? html`الفصل الرابع<br/>قواعد الاشتقاق` : html`Chapter four<br/>Rules of differentiation`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Times, Over, Inside', 'ضرب وقسمة وجوه بعض')}</${H1}></div>
          <${Talk} who="dev">${X('I can do powers and sums. Then the exam gives me ' + tex`x^2\sin x` + '.', 'أنا بعرف الأسس والجمع. وبعدين الامتحان يجيبلي ' + tex`x^2\sin x` + '.')}</${Talk}>
          <${Talk} who="curve" flip=${true}>${X('Two of us <b>multiplied</b>. You need three new rules: product, quotient, chain.', 'إحنا اتنين <b>مضروبين</b> في بعض. محتاج تلات قواعد جديدة: product و quotient و chain.')}</${Talk}>
          <${P}>${X('Then come the <b>trigonometric</b> functions, their <b>inverses</b>, and equations where y is mixed with x: <b>implicit</b>.', 'وبعدهم الدوال <b>المثلثية</b> و <b>معكوسها</b>، والمعادلات اللي فيها y متلخبطة مع x، ودي اسمها <b>implicit</b>.')}</${P}>
          <${Hand} arrow="right">${t('A "differentiate" essay question comes in the finals again and again.', 'سؤال "اشتق" المقالي بييجي في الفاينال كل شوية.')}</${Hand}>`, t('Which rule?', 'أنهي قاعدة؟')),

        page(html`
          <${H1}>${t('What happens last?', 'إيه اللي بيحصل في الآخر؟')}</${H1}>
          <${OL} items=${A ? [
            '<b>نضّف.</b> حوّل الجذور والكسور البسيطة لأسس: ' + tex`\sqrt x=x^{1/2}` + ' و ' + tex`\sqrt[3]{x^2}=x^{2/3}` + ' و ' + tex`\frac{4}{x^6}=4x^{-6}` + '.',
            '<b>اسأل: آخر عملية إيه؟</b> تخيل رقم مكان x. آخر حاجة هتحسبها هي اسم القاعدة: ضرب أو قسمة، أو أس أو جذر أو sin لحاجة (chain). والجمع كل حد لوحده.',
            '<b>اكتب الأجزاء</b> على جنب: ' + tex`f,\ f',\ g,\ g'` + '. أغلب الدرجات بتضيع لما تعدّي الخطوة دي.',
            '<b>بسّط واتأكد.</b> خد العامل المشترك.'
          ] : [
            '<b>Clean up.</b> Turn roots and simple fractions into powers: ' + tex`\sqrt x=x^{1/2}` + ', ' + tex`\sqrt[3]{x^2}=x^{2/3}` + ', ' + tex`\frac{4}{x^6}=4x^{-6}` + '.',
            '<b>Ask: what is the last operation?</b> Imagine a number for x. The last thing you calculate names the rule: a multiplication, a division, or a power, root, sine or arctan <b>of something</b> (chain). In a sum, treat each term alone.',
            '<b>Write the pieces</b> on the side: ' + tex`f,\ f',\ g,\ g'` + '. Most lost marks come from skipping this.',
            '<b>Simplify and check.</b> Take out common factors.'
          ]} />
          <${Box} kind="watch">${S('Only a <b>number</b> on the top or on the bottom? Then you do not need the quotient rule.', 'لو البسط <b>رقم بس</b> أو المقام <b>رقم بس</b>، مش محتاج الـ quotient rule.')}</${Box}>
          <${Hand}>${t('Test for choices: put an easy x in your answer and in each option.', 'للاختيارات: عوّض برقم سهل في إجابتك وفي كل اختيار.')}</${Hand}>`),

        page(html`
          <${H2}>${t('The whole lecture in one table', 'المحاضرة كلها في جدول')}</${H2}>
          <${TB} head=${true} cols="1fr 1.6fr" rows=${[['y', 'y ′'], [t('k (a number)', 'رقم ثابت k'), '0'], [tex`Ax`, tex`A`], [tex`Ax^n`, tex`nAx^{n-1}`], [tex`(h(x))^n`, tex`n(h(x))^{n-1}\,h'(x)`], [tex`f\cdot g`, tex`f'g+fg'`], [tex`\frac fg`, tex`\frac{f'g-fg'}{g^2}`], [tex`f(g(x))`, tex`f'(g(x))\cdot g'(x)`]]} />
          <${P} small=${true}>${X('The first four rows are the ones on the section board. The most used is the fourth: power down, minus 1, times the derivative of the inside. The last three are new.', 'أول 4 صفوف هم اللي على سبورة السكشن. وأكتر واحد بيستخدم هو الرابع: نزّل الأس، قلله واحد، واضرب في مشتقة اللي جوه. وآخر 3 جداد.')}</${P}>
          <${Box} kind="relax">${S('If two options agree for your test number, try another number.', 'لو اختيارين طلعوا نفس القيمة في التجربة، جرّب رقم تاني.')}</${Box}>
          <${Hand} arrow="right">${t('Next page: only choose the rule.', 'الصفحة الجاية: اختار القاعدة بس.')}</${Hand}>`),

        page(html`<${Fig} name="ca-which-rule" head=${t('What is the last operation?', 'آخر عملية إيه؟')} />`),

        page(html`
          <${H1}>${t('Rule one: the product', 'القاعدة الأولى: الضرب')}</${H1}>
          <${Def}>${X('<b>Product rule.</b> If f and g are differentiable at x:' + texd`\frac{d}{dx}[f(x)\cdot g(x)]` + texd`=f'(x)\,g(x)+f(x)\,g'(x)`, '<b>قاعدة الضرب</b> <bdi dir="ltr">(product rule)</bdi>، لو f و g قابلين للاشتقاق عند x:' + texd`\frac{d}{dx}[f(x)\cdot g(x)]` + texd`=f'(x)\,g(x)+f(x)\,g'(x)`)}</${Def}>
          <${P}>${X('Derivative of the first times the second, <b>plus</b> the first times the derivative of the second.', 'مشتقة الأولى في التانية زي ما هي، <b>زائد</b> الأولى زي ما هي في مشتقة التانية.')}</${P}>
          <${Box} kind="watch">${S(tex`(fg)'` + ' is <b>not</b> ' + tex`f'g'` + '. Test: ' + tex`x\cdot x=x^2` + ' has derivative ' + tex`2x` + ', but ' + tex`1\cdot1=1` + '.', 'مشتقة الضرب <b>مش</b> ضرب المشتقتين. جرّب: ' + tex`x\cdot x=x^2` + ' مشتقتها ' + tex`2x` + '، لكن ' + tex`1\cdot1=1` + '.')}</${Box}>
          <${Talk} who="dev">${X('Two parts, two terms. Each part gets differentiated once.', 'جزئين يعني حدين، وكل جزء بيتشتق مرة واحدة.')}</${Talk}>`, t('The product rule', 'قاعدة الضرب')),

        page(html`<${Fig} name="ca-product" head=${t('Why two terms? Two strips', 'ليه حدين؟ لأنهم شريطين')} />`),

        page(html`
          <${H2}>${t('Product rule, line by line', 'قاعدة الضرب سطر بسطر')}</${H2}>
          ${ex(t('Book: ' + tex`(2x^4-3x+5)\left(x^2-\sqrt x+\frac2x\right)`, 'الكتاب: ' + tex`(2x^4-3x+5)\left(x^2-\sqrt x+\frac2x\right)`), [t('We could multiply out, but the rule is simpler:', 'ممكن نفك الأقواس، بس القاعدة أسهل:'), texd`(8x^3-3)\left(x^2-\sqrt x+\frac2x\right)`, texd`+(2x^4-3x+5)\left(2x-\frac{1}{2\sqrt x}-\frac{2}{x^2}\right)`, t('The answer can stay in this form.', 'الإجابة ينفع تفضل كده.')], true)}
          ${ex(t('First rev (a): ' + tex`y=\sqrt[3]{x^2}\,(2x-x^2)`, 'الـ First rev مسألة a: ' + tex`y=\sqrt[3]{x^2}\,(2x-x^2)`), [t('Root as a power, then the product rule:', 'الجذر لأس، وبعدها قاعدة الضرب:'), texd`y=x^{2/3}(2x-x^2)`, texd`y'=\tfrac23x^{-1/3}(2x-x^2)`, texd`+\,x^{2/3}(2-2x)`, t('Simplified: ', 'وبعد التبسيط: ') + tex`\frac{10}{3}x^{2/3}-\frac83x^{5/3}`], true)}`),

        page(html`
          ${ex(t('First rev (b): ' + tex`(6x^3-x)(10-20x)`, 'الـ First rev مسألة b: ' + tex`(6x^3-x)(10-20x)`), [t('Product rule:', 'قاعدة الضرب:'), texd`(18x^2-1)(10-20x)+(6x^3-x)(-20)`, t('Open the brackets:', 'فك الأقواس:'), texd`180x^2-360x^3-10+20x`, texd`-120x^3+20x`, t('Add:', 'اجمع:'), texd`-480x^3+180x^2+40x-10`], true)}
          ${ex(t('Book 5.7 (4): ' + tex`k(x)=x^3(5x^2+6)` + ', twice', 'الكتاب 5.7 (4): ' + tex`k(x)=x^3(5x^2+6)` + ' مرتين'), [texd`k'=3x^2(5x^2+6)+x^3(10x)`, texd`k'=25x^4+18x^2`, t('Now the power rule again:', 'ودلوقتي قاعدة القوة تاني:'), texd`k''=100x^3+36x`], true)}`),
        page(html`${exam(rq('tf-prod', 2, /10−20x/))}
          <${Hand}>${t('quick test: put x = 0 in both sides', 'اختبار سريع: عوّض بصفر في الناحيتين')}</${Hand}>`),

        page(html`
          <${Box} kind="pencil" title=${t('Written, midterm 2022/23', 'سؤال مقالي، ميدتيرم 2022/23')}>${S('Find the derivative of ' + tex`y=\sqrt x\,(1+x)` + '. Two roads lead to the answer.', 'هات مشتقة ' + tex`y=\sqrt x\,(1+x)` + '. فيه طريقين للحل.')}
          <${Gap} h=${6} /><${Reveal} id="w-root">${ex(t('Road 1: open the bracket, power rule', 'الطريق الأول: فك القوس وقاعدة القوة'), [texd`y=x^{1/2}+x^{3/2}`, texd`y'=\tfrac12x^{-1/2}+\tfrac32x^{1/2}`, texd`y'=\frac{1}{2\sqrt x}+\frac{3\sqrt x}{2}=\frac{1+3x}{2\sqrt x}`], true)}<${Gap} h=${6} />${ex(t('Road 2: product rule', 'الطريق التاني: قاعدة الضرب'), [texd`y'=\frac{1}{2\sqrt x}(1+x)+\sqrt x\cdot1`, t('Common denominator: the same answer.', 'وحّد المقامات تطلع نفس الإجابة.')])}</${Reveal}></${Box}>
          <${Hand}>${t('A bracket with no power on it? Opening it is often shorter.', 'قوس من غير أس عليه؟ فكّه، غالبًا أسرع.')}</${Hand}>`),

        page(html`
          <${H1}>${t('Rule two: the quotient', 'القاعدة التانية: القسمة')}</${H1}>
          <${Def}>${X('<b>Quotient rule.</b> If f and g are differentiable at x and ' + tex`g(x)\ne0` + ':' + texd`\frac{d}{dx}\left[\frac{f(x)}{g(x)}\right]=\frac{f'(x)g(x)-f(x)g'(x)}{[g(x)]^2}`, '<b>قاعدة القسمة</b> <bdi dir="ltr">(quotient rule)</bdi>، بشرط المقام مش صفر:' + texd`\frac{d}{dx}\left[\frac{f(x)}{g(x)}\right]=\frac{f'(x)g(x)-f(x)g'(x)}{[g(x)]^2}`)}</${Def}>
          <${P} small=${true}>${X('Derivative of the top times the bottom, <b>minus</b> the top times the derivative of the bottom, all over the bottom squared.', 'مشتقة البسط في المقام، <b>ناقص</b> البسط في مشتقة المقام، والكل على المقام تربيع.')}</${P}>
          <${Box} kind="watch">${S('The minus makes the <b>order matter</b>. Start with the derivative of the <b>top</b>. Start with the bottom and the sign of the whole answer is wrong.', 'السالب بيخلي <b>الترتيب مهم</b>. ابدأ بمشتقة <b>البسط</b>. لو بدأت بالمقام، إشارة الإجابة كلها هتتقلب.')}</${Box}>
          <${Box} kind="relax">${S('Simplify the <b>top</b>: something often cancels. Leave the bottom as a square.', 'بسّط <b>البسط</b> لأن غالبًا فيه حاجة بتروح. وسيب المقام تربيع زي ما هو.')}</${Box}>`, t('The quotient rule', 'قاعدة القسمة')),

        page(html`<${Fig} name="ca-quotient" head=${t('Three book examples, step by step', 'تلات أمثلة من الكتاب خطوة خطوة')} />`),

        page(html`
          <${H2}>${t('As you write them in the exam', 'زي ما هتكتبهم في الامتحان')}</${H2}>
          ${ex(t('Book: ' + tex`f(x)=\frac{x^2-2}{x^2+1}`, 'الكتاب: ' + tex`f(x)=\frac{x^2-2}{x^2+1}`), [texd`\frac{(2x)(x^2+1)-(x^2-2)(2x)}{(x^2+1)^2}`, texd`=\frac{2x^3+2x-2x^3+4x}{(x^2+1)^2}=\frac{6x}{(x^2+1)^2}`], true)}
          ${ex(t('Book: ' + tex`y=\frac{4\sqrt x}{x^2-2}`, 'الكتاب: ' + tex`y=\frac{4\sqrt x}{x^2-2}`), [texd`y'=\frac{\frac{2}{\sqrt x}(x^2-2)-4\sqrt x(2x)}{(x^2-2)^2}`, t('Top and bottom times ' + tex`\sqrt x` + ':', 'اضرب فوق وتحت في ' + tex`\sqrt x` + ':'), texd`y'=\frac{-6x^2-4}{\sqrt x\,(x^2-2)^2}`])}`),

        page(html`
          ${ex(t('Section example 8: ' + tex`y=\frac{1-x}{1+x}`, 'السكشن 8: ' + tex`y=\frac{1-x}{1+x}`), [texd`y'=\frac{(-1)(1+x)-(1)(1-x)}{(1+x)^2}`, texd`=\frac{-1-x-1+x}{(1+x)^2}=\frac{-2}{(1+x)^2}`, t('The board opens the bottom: ' + tex`1+2x+x^2` + '. Same thing.', 'السبورة فاكّة المقام: ' + tex`1+2x+x^2` + '، نفس الحاجة.')], true)}
          ${ex(t('Book: ' + tex`N(x)=\frac{4}{x^6}` + ', only a number on top', 'الكتاب: ' + tex`N(x)=\frac{4}{x^6}` + '، البسط رقم بس'), [t('Use a power, not the quotient rule:', 'استخدم أس، مش قاعدة القسمة:'), texd`N=4x^{-6}`, texd`N'=-24x^{-7}=-\frac{24}{x^7}`], true)}
          <${Hand} red=${true}>${t('Never divide the two derivatives.', 'أوعى تقسم المشتقتين على بعض.')}</${Hand}>`),

        page(html`
          ${exam(mq('q-xx1', /f\(x\)=xx\+1is/))}
          <${Box} kind="pencil" title=${t('Written, final 2024/25', 'سؤال مقالي، فاينل 2024/25')}>${S('Its twin: differentiate ' + tex`y=\frac{x}{x-1}` + '.', 'أخوه التوأم: اشتق ' + tex`y=\frac{x}{x-1}` + '.')}
          <${Gap} h=${4} /><${Reveal} id="w-xx1">${ex(null, [texd`y'=\frac{(1)(x-1)-x(1)}{(x-1)^2}=\frac{-1}{(x-1)^2}`])}</${Reveal}></${Box}>`),

        page(html`${exam(rq('r-quo', 2, /w\(z\)/, /y=1\+x1−x/), t('Book and Sheets 1 and 3', 'الكتاب وشيت 1 وشيت 3'))}`),

        page(html`
          <${Fireside} sub=${t('Tonight: the product and the quotient. (Our own dialogue.)', 'الليلة: الضرب والقسمة. (حوار من عندنا.)')} />
          <${Chat} names=${[t('Product', 'الضرب'), t('Quotient', 'القسمة')]} lines=${A ? [
            [0, 'أنا سهل: حدين وبينهم زائد. ابدأ بأي واحد فيهم.'], [1, 'أنا عندي سالب، فلازم تبدأ بمشتقة البسط.'],
            [0, 'وليه شايل مربع تحت على طول؟'], [1, 'ده المقام تربيع. لو نسيته ضاعت المسألة.'],
            [0, 'الناس بتناديك حتى لو البسط رقم!'], [1, 'ودي غلطتهم. ' + tex`\frac{4}{x^6}` + ' دي أس سالب وخلاص.'],
            [0, 'وساعات أنا بحل مكانك.'], [1, 'صح: ' + tex`\frac{x}{\tan x}=x\cot x` + '، بقت ضرب.']
          ] : [
            [0, 'I am easy: two terms and a plus. Start with either one.'], [1, 'I have a minus. Start with the derivative of the top.'],
            [0, 'And that square you always carry below?'], [1, 'The bottom squared. Forget it and the answer is lost.'],
            [0, 'People call you even for a number on top!'], [1, 'Their mistake. ' + tex`\frac{4}{x^6}` + ' is only a negative power.'],
            [0, 'Sometimes I do your job.'], [1, 'True: ' + tex`\frac{x}{\tan x}=x\cot x` + ' is a product.']
          ]} />`),

        page(html`
          <${H1}>${t('Rule three: the chain', 'القاعدة التالتة: السلسلة')}</${H1}>
          <${P} small=${true}>${X('The book finds it with the product rule:', 'الكتاب بيوصلها من قاعدة الضرب:')}</${P}>
          ${ex(null, [texd`\frac{d}{dx}[(x^2+1)^2]`, texd`=(2x)(x^2+1)+(x^2+1)(2x)`, texd`=2(x^2+1)(2x)`], true)}
          <${P} small=${true}>${X('Use this result again and again:', 'استخدم الناتج ده كذا مرة:')}</${P}>
          ${ex(null, [texd`\frac{d}{dx}[(x^2+1)^3]=3(x^2+1)^2(2x)`, texd`\frac{d}{dx}[(x^2+1)^4]=4(x^2+1)^3(2x)`], true)}
          <${P} small=${true}>${X('You could write the first as ' + tex`4x(x^2+1)` + ', but the long form shows the <b>pattern</b>: outside derivative times inside derivative.', 'الأولى ممكن تتكتب ' + tex`4x(x^2+1)` + '، بس الشكل الطويل بيبيّن <b>النمط</b>: مشتقة اللي بره في مشتقة اللي جوه.')}</${P}>
          <${Hand}>${t('The factor 2x comes back every time!', 'الـ 2x بترجع كل مرة!')}</${Hand}>`, t('The chain rule', 'قاعدة السلسلة')),

        page(html`
          <${Def}>${X('<b>Chain rule.</b> If g is differentiable at x and f at ' + tex`g(x)` + ':' + texd`\frac{d}{dx}[f(g(x))]=f'(g(x))\cdot g'(x)` + 'Leibniz, with ' + tex`y=f(u)` + ' and ' + tex`u=g(x)` + ':' + texd`\frac{dy}{dx}=\frac{dy}{du}\cdot\frac{du}{dx}`, '<b>قاعدة السلسلة</b> <bdi dir="ltr">(chain rule)</bdi>، لو g قابلة للاشتقاق عند x، و f عند ' + tex`g(x)` + ':' + texd`\frac{d}{dx}[f(g(x))]=f'(g(x))\cdot g'(x)` + 'وبطريقة Leibniz، لما ' + tex`y=f(u)` + ' و ' + tex`u=g(x)` + ':' + texd`\frac{dy}{dx}=\frac{dy}{du}\cdot\frac{du}{dx}`)}</${Def}>
          <${OL} items=${A ? ['سمّي اللي جوه <b>u</b>.', 'اشتق <b>اللي بره</b> وسيب u زي ما هي.', 'اضرب في <b>مشتقة u</b>.', '<b>رجّع</b> u لأصلها.'] : ['Call the inside <b>u</b>.', 'Differentiate the <b>outside</b> with u untouched.', 'Multiply by <b>u ′</b>.', 'Put the inside <b>back</b>.']} />
          <${Hand}>${t('Like opening a gift: first the paper, then the box. (Our analogy.)', 'زي ما بتفتح هدية: الورق الأول وبعده العلبة. (تشبيه من عندنا.)')}</${Hand}>`),

        page(html`<${Fig} name="ca-chain" head=${t('Outside rate times inside rate', 'معدل اللي بره في معدل اللي جوه')} />`),

        page(html`
          <${H2}>${t('The book’s three chains', 'تلات سلاسل من الكتاب')}</${H2}>
          ${ex(t('Example 1: ' + tex`y=u^5` + ', ' + tex`u=x^3+x-1`, 'مثال 1: ' + tex`y=u^5` + ' و ' + tex`u=x^3+x-1`), [texd`y'=5(x^3+x-1)^4(3x^2+1)`])}
          ${ex(t('Example 2: ' + tex`y=\sqrt{u+1}` + ', ' + tex`u=2x^2`, 'مثال 2: ' + tex`y=\sqrt{u+1}` + ' و ' + tex`u=2x^2`), [texd`\frac{dy}{dx}=\frac{1}{2\sqrt{u+1}}\cdot4x=\frac{2x}{\sqrt{2x^2+1}}`, t('Replace u at the end: x only.', 'رجّع u في الآخر: الإجابة بـ x بس.')], true)}
          ${ex(t('Population of a city: ' + tex`P(t)=\sqrt{100+8t}`, 'سكان مدينة: ' + tex`P(t)=\sqrt{100+8t}`), [texd`P'(t)=\frac{8}{2\sqrt{100+8t}}=\frac{4}{\sqrt{100+8t}}`, texd`P'(2)=\frac{4}{\sqrt{116}}\approx0.371`, t('The rate of growth after 2 years. (The book only sets it up ‡.)', 'معدل النمو بعد سنتين. (الكتاب عرضه من غير حل ‡.)')], true)}`),

        page(html`
          <${H2}>${t('Three chains from the section', 'تلات سلاسل من السكشن')}</${H2}>
          ${ex(t('Example 4: a sum, so term by term', 'مثال 4: جمع، يبقى حد حد'), [texd`y=(2x-1)^4+\sqrt{1-x}`, texd`y'=4(2x-1)^3(2)+\tfrac12(1-x)^{-1/2}(-1)`, texd`y'=8(2x-1)^3-\frac{1}{2\sqrt{1-x}}`], true)}
          ${ex(t('Example 5: number on top', 'مثال 5: البسط رقم'), [texd`y=\frac{2}{3-x}=2(3-x)^{-1}`, texd`y'=-2(3-x)^{-2}(-1)=\frac{2}{(3-x)^2}`])}
          ${ex(t('Example 6: number over a root', 'مثال 6: رقم على جذر'), [texd`y=\frac{4}{\sqrt{6+2x^3}}=4(6+2x^3)^{-1/2}`, texd`y'=-\tfrac12(4)(6+2x^3)^{-3/2}\cdot6x^2`, texd`y'=\frac{-12x^2}{(6+2x^3)^{3/2}}`])}`),

        page(html`
          <${H2}>${t('Shortcuts worth memorising', 'اختصارات تستاهل الحفظ')}</${H2}>
          <${TB} head=${true} cols="1fr 1.3fr" rows=${[[t('function', 'الدالة'), t('derivative', 'المشتقة')], [tex`f(u)`, tex`f'(u)\cdot u'`], [tex`u^n`, tex`n\,u^{n-1}\cdot u'`], [tex`\sqrt u`, tex`\frac{u'}{2\sqrt u}`], [tex`\frac1u`, tex`-\frac{u'}{u^2}`], [t(tex`\frac ku` + ', k a number', tex`\frac ku` + ' والـ k رقم'), tex`-\frac{k\,u'}{u^2}`]]} />
          <${Dumb} qa=${A ? [
            ['أعرف منين إن فيه دالة جوه دالة؟', 'لو اللي تحت الجذر أو جوه القوس أو جوه الـ sin حاجة غير x لوحدها، يبقى فيه مشتقة لازم تضرب فيها.'],
            ['لو اللي جوه x بس؟', 'مشتقتها 1، فالضرب مش باين. القاعدة شغالة برضه.']
          ] : [
            ['How do I know there is a function inside?', 'If what is under the root, in the bracket or in the sine is more than x alone, there is an inside derivative to multiply by.'],
            ['And if the inside is just x?', 'Its derivative is 1, so nothing shows. The rule still works.']
          ]} />`),

        page(html`${exam(rq('r-chain', [1, 2], /x3\+x−1\)5/, /6x2\+4/), t('Book and First rev', 'الكتاب والـ First rev'))}`),

        page(html`
          <${Box} kind="pencil">${S('Match each function with its <b>inside derivative</b>, the factor people forget. (Our drill.)', 'وصّل كل دالة بـ <b>مشتقة اللي جوه</b>، اللي الناس بتنساها. (تدريب من عندنا.)')}
          <${Gap} h=${6} /><${Match} id="m-in" left=${[tex`(x^3+x-1)^5`, tex`\sqrt{1-x}`, tex`(2x-1)^4`, tex`\sqrt{x^2+4}`, tex`(6+2x^3)^{-1/2}`]} right=${[tex`2x`, tex`6x^2`, tex`3x^2+1`, tex`2`, tex`-1`]} answer=${[2, 4, 3, 0, 1]} /></${Box}>
          <${Hand}>${t('Write the inside derivative FIRST, before anything else.', 'اكتب مشتقة اللي جوه الأول، قبل أي حاجة.')}</${Hand}>`),

        page(html`
          <${H1}>${t('A rule inside a rule', 'قاعدة جوه قاعدة')}</${H1}>
          <${P}>${X('This is the usual shape of the <b>"differentiate" essay question</b>. The big rule comes first (product or quotient). Each bracket with a power needs the chain rule <b>inside</b> it.', 'ده الشكل المعتاد لسؤال <b>"اشتق" المقالي</b>. القاعدة الكبيرة الأول (ضرب أو قسمة)، وكل قوس عليه أس محتاج السلسلة <b>جواها</b>.')}</${P}>
          ${ex(t('Section example 7: ' + tex`y=x^2(3-x)^7`, 'السكشن 7: ' + tex`y=x^2(3-x)^7`), [texd`y'=2x(3-x)^7+x^2\cdot7(3-x)^6(-1)`, t('The board stops here: already a full answer. Common factor:', 'السبورة وقفت هنا، ودي إجابة كاملة. والعامل المشترك:'), texd`=x(3-x)^6[2(3-x)-7x]`, texd`=3x(3-x)^6(2-3x)`], true)}
          <${Box} kind="watch">${S('With a quotient, the square of ' + tex`(\ldots)^2` + ' is ' + tex`(\ldots)^4` + ', and one bracket <b>always cancels</b>.', 'في القسمة، تربيع ' + tex`(\ldots)^2` + ' هو ' + tex`(\ldots)^4` + '، وفيه قوس واحد <b>دايمًا بيتشطب</b>.')}</${Box}>`, t('Rules together', 'القواعد مع بعض')),

        page(html`<${Fig} name="ca-factor" head=${t('Then take out the smaller powers', 'وبعدين خد أصغر الأسس بره')} />`),

        page(html`
          <${H2}>${t('How to take the common factor', 'إزاي تاخد العامل المشترك')}</${H2}>
          <${OL} items=${A ? ['من كل قوس خد <b>الأس الأصغر</b>.', 'اكتب <b>الباقي</b> من كل حد بين قوسين كبار.', '<b>اجمع</b> الباقي.'] : ['From each bracket take the <b>smaller</b> power.', 'Write what is <b>left</b> of each term in square brackets.', '<b>Add</b> it up.']} />
          ${ex(t('Our example: ' + tex`y=(x+2)^4(3x-1)^2`, 'مثال من عندنا: ' + tex`y=(x+2)^4(3x-1)^2`), [texd`y'=4(x+2)^3(3x-1)^2`, texd`+\,(x+2)^4\cdot6(3x-1)`, t('Take ' + tex`2(x+2)^3(3x-1)` + ' out:', 'خد ' + tex`2(x+2)^3(3x-1)` + ' بره:'), texd`[2(3x-1)+3(x+2)]=9x+4`, texd`y'=2(x+2)^3(3x-1)(9x+4)`], true)}
          <${Hand}>${t('6 = 2 · 3: the power times the inside derivative.', 'الـ 6 هي الأس 2 في مشتقة اللي جوه 3.')}</${Hand}>`),

        page(html`
          <${Box} kind="pencil" title=${t('Written, final 2025/26', 'سؤال مقالي، فاينل 2025/26')}>${S('Find the derivative of ' + tex`y=(2x+2)^3(5x+1)` + '. Paper first.', 'هات مشتقة ' + tex`y=(2x+2)^3(5x+1)` + '. على الورق الأول.')}
          <${Gap} h=${6} /><${Reveal} id="w-26">${ex(null, [t('The pieces (chain rule for the first):', 'الأجزاء (والأول بالسلسلة):'), texd`3(2x+2)^2\cdot2=6(2x+2)^2`, texd`(5x+1)'=5`, t('Product rule:', 'قاعدة الضرب:'), texd`y'=6(2x+2)^2(5x+1)+5(2x+2)^3`, t('Take ' + tex`(2x+2)^2` + ' out:', 'خد ' + tex`(2x+2)^2` + ' عامل مشترك:'), texd`=(2x+2)^2[30x+6+10x+10]`, texd`=(2x+2)^2(40x+16)`, texd`=32(x+1)^2(5x+2)`], true)}</${Reveal}></${Box}>
          <${Hand}>${t('(2x + 2)² = 4(x + 1)² and 40x + 16 = 8(5x + 2), so 32.', 'الـ 32 جت من 4 في 8.')}</${Hand}>`),

        page(html`
          <${Box} kind="pencil" title=${t('Written, final 2024/25', 'سؤال مقالي، فاينل 2024/25')}>${S('Differentiate ' + tex`y=(2x+1)(4x+3)^2` + '.', 'اشتق ' + tex`y=(2x+1)(4x+3)^2` + '.')}
          <${Gap} h=${6} /><${Reveal} id="w-25">${ex(null, [t('The pieces (chain rule for the second):', 'الأجزاء (والتاني بالسلسلة):'), texd`(2x+1)'=2`, texd`2(4x+3)\cdot4=8(4x+3)`, t('Product rule:', 'قاعدة الضرب:'), texd`y'=2(4x+3)^2+8(2x+1)(4x+3)`, t('Take ' + tex`2(4x+3)` + ' out:', 'خد ' + tex`2(4x+3)` + ' عامل مشترك:'), texd`=2(4x+3)[4x+3+8x+4]`, texd`=2(4x+3)(12x+7)`], true)}</${Reveal}></${Box}>
          <${Talk} who="lens">${X('The first full line is already the derivative. Write it before you simplify anything.', 'أول سطر كامل هو المشتقة نفسها. اكتبه قبل ما تبسّط أي حاجة.')}</${Talk}>`),

        page(html`
          <${H1}>${t('First rev, 5 to 12', 'الـ First rev من 5 لـ 12')}</${H1}>
          <${P} small=${true}>${X('Printed there without answers. Here they are.', 'مطبوعة هناك من غير حل، والحل هنا.')}</${P}>
          ${ex(t('5. Root: ' + tex`f(x)=\sqrt{x^2+4}`, 'مسألة 5، جذر: ' + tex`f(x)=\sqrt{x^2+4}`), [texd`f'(x)=\frac{2x}{2\sqrt{x^2+4}}=\frac{x}{\sqrt{x^2+4}}`])}
          ${ex(t('6. Chain: ' + tex`f(x)=(x^3+x-1)^3`, 'مسألة 6، سلسلة: ' + tex`f(x)=(x^3+x-1)^3`), [texd`f'(x)=3(x^3+x-1)^2(3x^2+1)`])}
          ${ex(t('7. Product, chain for the root: ' + tex`x^5\sqrt{x^3+2}`, 'مسألة 7، ضرب والجذر بالسلسلة: ' + tex`x^5\sqrt{x^3+2}`), [texd`5x^4\sqrt{x^3+2}+x^5\cdot\frac{3x^2}{2\sqrt{x^3+2}}`, texd`=\frac{10x^4(x^3+2)+3x^7}{2\sqrt{x^3+2}}`, texd`=\frac{x^4(13x^3+20)}{2\sqrt{x^3+2}}`], true)}`, 'First rev'),

        page(html`
          ${ex(t('8. Open the bracket: ' + tex`(x^3+2)\sqrt{x^5}`, 'مسألة 8، فك القوس: ' + tex`(x^3+2)\sqrt{x^5}`), [texd`f(x)=x^{11/2}+2x^{5/2}`, texd`f'(x)=\tfrac{11}{2}x^{9/2}+5x^{3/2}`, t('The product rule gives the same:', 'وقاعدة الضرب بتدّي نفس الناتج:'), texd`3x^2\cdot x^{5/2}+(x^3+2)\cdot\tfrac52x^{3/2}`])}
          ${ex(t('9. Quotient, chain below: ' + tex`\frac{x^3}{(x^2+4)^2}`, 'مسألة 9، قسمة والمقام بالسلسلة: ' + tex`\frac{x^3}{(x^2+4)^2}`), [texd`[(x^2+4)^2]'=4x(x^2+4)`, texd`\frac{3x^2(x^2+4)^2-x^3\cdot4x(x^2+4)}{(x^2+4)^4}`, t('Cancel one bracket:', 'اشطب قوس:'), texd`\frac{3x^2(x^2+4)-4x^4}{(x^2+4)^3}`, texd`=\frac{x^2(12-x^2)}{(x^2+4)^3}`], true)}`),

        page(html`
          <${H2}>${t('Three quotients that are not', 'تلات كسور مش محتاجين quotient')}</${H2}>
          ${ex(t('10. Divide each term: ' + tex`\frac{x^2+4}{(x^3)^2}`, 'مسألة 10، اقسم كل حد: ' + tex`\frac{x^2+4}{(x^3)^2}`), [texd`(x^3)^2=x^6,\quad f=x^{-4}+4x^{-6}`, texd`f'=-4x^{-5}-24x^{-7}`, texd`=\frac{-4(x^2+6)}{x^7}`], true)}
          ${ex(t('11. Number on top: ' + tex`\frac{6}{\sqrt{x^2+4}}`, 'مسألة 11، البسط رقم: ' + tex`\frac{6}{\sqrt{x^2+4}}`), [texd`f=6(x^2+4)^{-1/2}`, texd`f'=6\left(-\tfrac12\right)(x^2+4)^{-3/2}(2x)`, texd`=\frac{-6x}{(x^2+4)^{3/2}}`])}
          ${ex(t('12. Number below: ' + tex`\frac{(x^3+4)^5}{8}`, 'مسألة 12، المقام رقم: ' + tex`\frac{(x^3+4)^5}{8}`), [texd`f'=\tfrac18\cdot5(x^3+4)^4(3x^2)`, texd`=\tfrac{15}{8}x^2(x^3+4)^4`])}`),

        page(html`
          <${Box} kind="pencil">${S('Quotient rule <b>Q</b>, or an easier way <b>E</b> (a power, a number outside, dividing)? Our own drill.', 'محتاجة quotient rule <b>Q</b>، ولا فيه أسهل <b>E</b> (أس، أو رقم بره، أو قسمة كل حد)؟ تدريب من عندنا.')}
          <${Sort} id="s-quo" bins=${[['Q', t('quotient rule', 'قاعدة القسمة')], ['E', t('easier way', 'طريقة أسهل')]]} items=${[
            [tex`\frac{4}{x^6}`, 1], [tex`\frac{x^2-2}{x^2+1}`, 0], [tex`\frac{(x^3+4)^5}{8}`, 1], [tex`\frac{x^2+4}{x^6}`, 1], [tex`\frac{x^3}{(x^2+4)^2}`, 0], [tex`\frac{2}{3-x}`, 1]]} /></${Box}>
          <${Hand}>${t('x² + 4 below is a sum: you cannot split a fraction there.', 'لو المقام نفسه جمع، ماينفعش توزّع الكسر عليه.')}</${Hand}>`),

        page(html`
          <${H1}>${t('Only two to learn', 'احفظ اتنين بس')}</${H1}>
          <${Def}>${X(texd`\frac{d}{dx}\sin x=\cos x` + texd`\frac{d}{dx}\cos x=-\sin x`, texd`\frac{d}{dx}\sin x=\cos x` + texd`\frac{d}{dx}\cos x=-\sin x`)}</${Def}>
          <${P}>${X('Every other trigonometric rule comes from these two. The product, quotient and chain rules still work.', 'كل باقي القواعد المثلثية بتطلع من الاتنين دول. وقواعد الضرب والقسمة والسلسلة شغالة زي ما هي.')}</${P}>
          ${ex(t('Sheet 1, second page, b): three times on ' + tex`y=\sin x`, 'شيت 1، الصفحة التانية، b: اشتق ' + tex`y=\sin x` + ' تلات مرات'), [texd`y'=\cos x`, texd`y''=-\sin x`, texd`y'''=-\cos x`], true)}
          <${Box} kind="brain">${S('Differentiate once more. Where have you seen that function?', 'اشتق مرة كمان. الدالة دي شفتها فين قبل كده؟')}</${Box}>`, t('Trigonometric functions', 'الدوال المثلثية')),

        page(html`<${Fig} name="ca-sincos" head=${t('The slope above is the height below', 'الميل فوق هو الارتفاع تحت')} />`),

        page(html`
          <${H2}>${t('Proof: tan x and cot x', 'إثبات: tan و cot')}</${H2}>
          ${ex(t('Book: ' + tex`\tan x=\frac{\sin x}{\cos x}` + ', quotient rule', 'الكتاب: ' + tex`\tan x=\frac{\sin x}{\cos x}` + '، قاعدة القسمة'), [texd`\frac{\cos x\cdot\cos x-\sin x\cdot(-\sin x)}{(\cos x)^2}`, texd`=\frac{\cos^2x+\sin^2x}{\cos^2x}=\frac{1}{\cos^2x}=\sec^2x`, t('Split the same fraction instead: ' + tex`1+\tan^2x` + '.', 'ولو وزّعت نفس الكسر: ' + tex`1+\tan^2x` + '.')], true)}
          ${ex(t('The same way: ' + tex`\cot x=\frac{\cos x}{\sin x}`, 'بنفس الطريقة: ' + tex`\cot x=\frac{\cos x}{\sin x}`), [texd`\frac{-\sin x\cdot\sin x-\cos x\cdot\cos x}{\sin^2x}`, texd`=\frac{-1}{\sin^2x}=-\csc^2x`])}
          <${P} small=${true}>${X('‡ The book prints ' + tex`\cos x` + ' under the third fraction of tan; it must be ' + tex`\cos^2x` + '.', '‡ الكتاب طابع ' + tex`\cos x` + ' تحت الكسر التالت في tan، والصح ' + tex`\cos^2x` + '.')}</${P}>`),

        page(html`
          <${H2}>${t('sec, csc, and the table', 'الـ sec والـ csc والجدول')}</${H2}>
          ${ex(t(tex`\sec x=(\cos x)^{-1}` + ', chain rule ‡', 'الدالة ' + tex`\sec x=(\cos x)^{-1}` + '، سلسلة ‡'), [texd`-(\cos x)^{-2}(-\sin x)=\frac{\sin x}{\cos^2x}`, texd`=\sec x\tan x`, t('In the same way ' + tex`(\csc x)'=-\frac{\cos x}{\sin^2x}` + '.', 'وبنفس الطريقة ' + tex`(\csc x)'=-\frac{\cos x}{\sin^2x}` + '.')], true)}
          <${TB} head=${true} cols="1fr 1.7fr" rows=${[['y', 'y ′'], [tex`\sin x`, tex`\cos x`], [tex`\cos x`, tex`-\sin x`], [tex`\tan x`, tex`\sec^2x=1+\tan^2x`], [tex`\cot x`, tex`-\csc^2x`], [tex`\sec x`, tex`\sec x\tan x` + ' ‡'], [tex`\csc x`, tex`-\csc x\cot x` + ' ‡']]} />
          <${Hand} red=${true}>${t('Starts with c (cos, cot, csc)? Then a minus!', 'بتبدأ بحرف c؟ يبقى المشتقة بالسالب!')}</${Hand}>`),

        page(html`
          <${H2}>${t('An angle with its own derivative', 'زاوية ليها مشتقة')}</${H2}>
          <${Def}>${X(texd`(\sin u)'=u'\cos u` + texd`(\cos u)'=-u'\sin u` + texd`(\tan u)'=u'\sec^2u` + 'The angle u <b>stays the same</b> inside. Its derivative comes outside as a factor.', texd`(\sin u)'=u'\cos u` + texd`(\cos u)'=-u'\sin u` + texd`(\tan u)'=u'\sec^2u` + 'الزاوية u <b>بتفضل زي ما هي</b> جوه، ومشتقتها بتطلع بره مضروبة.')}</${Def}>
          ${ex(t('Book exercise 2, a) and b)', 'تمرين 2 في الكتاب، a و b'), [texd`(\cos3x)'=-3\sin3x`, texd`(\sin(4x+5))'=4\cos(4x+5)`], true)}
          <${H2}>${t('Where is the power?', 'الأس فين؟')}</${H2}>
          <${TB} cols="1fr 1fr" rows=${[[tex`\sin^2x=(\sin x)^2`, t('the square is <b>outside</b>', 'التربيع <b>بره</b>')], [tex`\sin(x^2)`, t('the square is <b>inside</b>', 'التربيع <b>جوه</b>')]]} />`),

        page(html`<${Fig} name="ca-inout" head=${t('Same two machines, other order', 'نفس المكنتين بترتيب مختلف')} />`),

        page(html`
          <${H2}>${t('Book examples with sin and cos', 'أمثلة الكتاب على sin و cos')}</${H2}>
          ${ex(t('Example 1: ' + tex`\sin^2x=u^2` + ', ' + tex`u=\sin x`, 'مثال 1: ' + tex`\sin^2x=u^2` + ' و ' + tex`u=\sin x`), [texd`f'(x)=2u\cdot\frac{du}{dx}=2\sin x\cos x`, t('‡ The book prints ' + tex`2(\sin x)^{-1}\cos x` + '; the power must be 1.', '‡ الكتاب طابع ' + tex`2(\sin x)^{-1}\cos x` + '، والصح إن الأس 1.')], true)}
          ${ex(t('c) Power outside', 'المسألة c: الأس بره'), [texd`(\sin^3x)'=3\sin^2x\cos x`])}
          ${ex(t('d) Product rule: ' + tex`\sin x\cos x`, 'المسألة d، قاعدة الضرب: ' + tex`\sin x\cos x`), [texd`\cos x\cdot\cos x+\sin x\cdot(-\sin x)`, texd`=\cos^2x-\sin^2x`], true)}
          ${ex(t('f) Inside derivative 2x: ' + tex`\cos(x^2+1)`, 'المسألة f: ' + tex`\cos(x^2+1)`), [t('Your turn, in the exam box two pages on.', 'دورك، في صندوق الأسئلة بعد صفحتين.')])}`),

        page(html`
          <${Box} kind="pencil" title=${t('Written, midterm 2022/23 (book e)', 'سؤال مقالي، ميدتيرم 2022/23 (الكتاب e)')}>${S('Find the derivative of ' + tex`y=x^2\sin x` + '.', 'هات مشتقة ' + tex`y=x^2\sin x` + '.')}
          <${Gap} h=${6} /><${Reveal} id="w-x2s">${ex(t('Product rule', 'قاعدة الضرب'), [texd`y'=2x\cdot\sin x+x^2\cdot\cos x`], true)}</${Reveal}></${Box}>
          ${ex(t('g) Quotient rule: ' + tex`y=\frac{\sin x}{x}`, 'المسألة g، قاعدة القسمة: ' + tex`y=\frac{\sin x}{x}`), [texd`y'=\frac{\cos x\cdot x-\sin x\cdot1}{x^2}`, texd`y'=\frac{x\cos x-\sin x}{x^2}`], true)}
          <${P} small=${true}>${X('The book solves e) but forgets it in the list of questions, and it lists f) and g) without a solution.', 'الكتاب حل e ونسي يكتبها في الأسئلة، وكاتب f و g من غير حل.')}</${P}>`),

        page(html`${exam(rq('r-trig', 2, /cos\(x2\+1\)/, /2x−3sinx/), t('Book exercise f), and a final', 'تمرين f من الكتاب، وفاينل'))}`),

        page(html`
          <${H2}>${t('Slope at a point', 'الميل عند نقطة')}</${H2}>
          <${P} small=${true}>${X('A favourite choice question. <b>Differentiate first, then put the number.</b> The angle is in <b>radians</b>.', 'سؤال اختياري محبوب. <b>اشتق الأول وبعدين عوّض.</b> والزاوية بالـ <b>radian</b>.')}</${P}>
          ${ex(t('Our example: ' + tex`f(x)=5\sin x+2x` + ' at ' + tex`x=\pi`, 'مثال من عندنا: ' + tex`f(x)=5\sin x+2x` + ' عند ' + tex`x=\pi`), [texd`f'(x)=5\cos x+2`, texd`f'(\pi)=5(-1)+2=-3`], true)}
          <${TB} head=${true} cols="1fr 1fr 1fr 1fr" rows=${[['x', '0', tex`\frac{\pi}{2}`, tex`\pi`], [tex`\sin x`, '0', '1', '0'], [tex`\cos x`, '1', '0', tex`-1`]]} />
          <${Hand} arrow="up">${t('Learn these six numbers by heart.', 'احفظ الست أرقام دول.')}</${Hand}>
          <${Box} kind="watch">${S('Calculator on degrees? Then ' + tex`\cos\pi` + ' is not −1 and the answer is wrong.', 'لو الآلة على الدرجات مش هتلاقي ' + tex`\cos\pi` + ' بسالب واحد، والإجابة هتطلع غلط.')}</${Box}>`),

        page(html`${exam(rq('r-slope', 4, /3cosx\+4xatx=π2$/, /3cosx\+4xatx=π2is/))}
          <${Talk} who="lens">${X('No printing mistake: the same question came in two finals, with the same four choices.', 'مش غلطة طباعة: نفس السؤال جه في فاينالين بنفس الاختيارات.')}</${Talk}>`),

        page(html`
          <${H1}>${t('The functions that give angles', 'الدوال اللي بتطلع زاوية')}</${H1}>
          <${Interview} title=${t('This week: arcsin', 'ضيف الأسبوع: arcsin')} sub=${t('Our own interview.', 'حوار من عندنا.')} lines=${A ? [
            ['إحنا', 'اسمك إيه بالظبط؟'], ['هو', 'ليا اسمين: ' + tex`\arcsin x` + ' في الشيتات، و ' + tex`\sin^{-1}x` + ' في الـ First rev. نفس الحاجة.'],
            ['إحنا', 'يعني واحد على sin؟'], ['هو', '<b>لأ!</b> ده اسمه ' + tex`\csc x` + '. أنا <b>الزاوية</b> اللي الـ sin بتاعها x.'],
            ['إحنا', 'مثلًا؟'], ['هو', 'الـ sin بتاع ' + tex`\frac{\pi}{2}` + ' بـ 1، فأنا عند 1 بطلّع ' + tex`\frac{\pi}{2}` + '.'],
            ['إحنا', 'ومشتقتك؟'], ['هو', 'مفيهاش زوايا خالص: ' + tex`\frac{1}{\sqrt{1-x^2}}` + '.']
          ] : [
            ['HF', 'What is your real name?'], ['arcsin', 'I have two: ' + tex`\arcsin x` + ' in the sheets, ' + tex`\sin^{-1}x` + ' in the First rev. The same thing.'],
            ['HF', 'So you are one over sine?'], ['arcsin', '<b>No!</b> That is ' + tex`\csc x` + '. I am the <b>angle</b> whose sine is x.'],
            ['HF', 'For example?'], ['arcsin', 'The sine of ' + tex`\frac{\pi}{2}` + ' is 1, so at 1 I answer ' + tex`\frac{\pi}{2}` + '.'],
            ['HF', 'And your derivative?'], ['arcsin', 'No angles in it at all: ' + tex`\frac{1}{\sqrt{1-x^2}}` + '.']
          ]} />`, t('Inverse functions', 'الدوال العكسية')),

        page(html`
          <${H2}>${t('Learn three, get six', 'احفظ تلاتة تكسب ستة')}</${H2}>
          <${TB} head=${true} cols="1fr 1.7fr" rows=${[['y', 'y ′'], [tex`\sin^{-1}x`, tex`\frac{1}{\sqrt{1-x^2}}`], [tex`\cos^{-1}x`, tex`-\frac{1}{\sqrt{1-x^2}}`], [tex`\tan^{-1}x`, tex`\frac{1}{1+x^2}`], [tex`\cot^{-1}x`, tex`-\frac{1}{1+x^2}`], [tex`\sec^{-1}x`, tex`\frac{1}{|x|\sqrt{x^2-1}}` + ' &nbsp;' + tex`|x|>1`], [tex`\csc^{-1}x`, tex`-\frac{1}{|x|\sqrt{x^2-1}}` + ' &nbsp;' + tex`|x|>1`]]} />
          <${P} small=${true}>${X('The partners that start with c have the <b>same formula with a minus</b>.', 'اللي بيبدأوا بـ c ليهم <b>نفس القانون بالسالب</b>.')}</${P}>
          <${Box} kind="watch">${S('‡ The First rev prints ' + tex`\frac{d}{dx}\cot^2x=-\frac{1}{1+x^2}` + '. It means ' + tex`\cot^{-1}x` + '. The real derivative of ' + tex`\cot^2x` + ' is ' + tex`-2\cot x\csc^2x` + '.', '‡ الـ First rev طابع ' + tex`\frac{d}{dx}\cot^2x=-\frac{1}{1+x^2}` + ' والمقصود ' + tex`\cot^{-1}x` + '. أما ' + tex`\cot^2x` + ' فمشتقتها ' + tex`-2\cot x\csc^2x` + '.')}</${Box}>`),

        page(html`<${Fig} name="ca-arc" head=${t('Look at the slope at 0', 'بص على الميل عند الصفر')} />`),

        page(html`
          <${H2}>${t('Something inside', 'لو جواها حاجة')}</${H2}>
          <${Def}>${X(texd`(\sin^{-1}u)'=\frac{u'}{\sqrt{1-u^2}}\qquad(\tan^{-1}u)'=\frac{u'}{1+u^2}` + 'Square the <b>whole</b> u, and put ' + tex`u'` + ' on top.', texd`(\sin^{-1}u)'=\frac{u'}{\sqrt{1-u^2}}\qquad(\tan^{-1}u)'=\frac{u'}{1+u^2}` + 'ربّع u <b>كلها</b>، وحط ' + tex`u'` + ' في البسط.')}</${Def}>
          ${ex(t('First rev (b): ' + tex`y=(\sec^{-1}x)^2`, 'الـ First rev مسألة b: ' + tex`y=(\sec^{-1}x)^2`), [t('The outside is the square:', 'اللي بره هو التربيع:'), texd`y'=2(\sec^{-1}x)\cdot\frac{1}{|x|\sqrt{x^2-1}}`, texd`y'=\frac{2\sec^{-1}x}{|x|\sqrt{x^2-1}}`], true)}
          <${Hand} arrow="right">${t('(a) and (c) are next, as questions.', 'مسألة a و c في الصفحة الجاية كأسئلة.')}</${Hand}>`),

        page(html`${exam(rq('r-inv', 2, /cos−1\(3x2\)/, /tan−1\(x3\)/), t('First rev (a) and (c)', 'الـ First rev مسألة a و c'))}`),

        page(html`
          ${ex(t('First rev (a), written out', 'الـ First rev مسألة a بالخطوات'), [texd`y=\cos^{-1}(3x^2),\quad u=3x^2`, texd`y'=-\frac{1}{\sqrt{1-(3x^2)^2}}(6x)=-\frac{6x}{\sqrt{1-9x^4}}`], true)}
          ${ex(t('First rev (c), written out', 'الـ First rev مسألة c بالخطوات'), [texd`y=\tan^{-1}(x^3),\quad u=x^3`, texd`y'=\frac{1}{1+(x^3)^2}(3x^2)=\frac{3x^2}{1+x^6}`], true)}
          ${ex(t('Slope at 0', 'الميل عند الصفر'), [t('At x = 0 the roots become 1: the slopes are 1 for ' + tex`\sin^{-1}` + ', −1 for ' + tex`\cos^{-1}` + ', 1 for ' + tex`\tan^{-1}` + '.', 'عند الصفر الجذور بتبقى 1: ميل ' + tex`\sin^{-1}` + ' بـ 1، وميل ' + tex`\cos^{-1}` + ' بـ ' + tex`-1` + '، وميل ' + tex`\tan^{-1}` + ' بـ 1.'), t('Ours: ' + tex`2\tan^{-1}x+5x` + ' gives ' + tex`2+5=7` + '.', 'من عندنا: ' + tex`2\tan^{-1}x+5x` + ' ميلها ' + tex`2+5=7` + '.')])}`),

        page(html`${exam(rq('r-at0', 4, /3cos−1x/, /3sin−1x/))}
          <${Box} kind="watch">${S('Question 2 has <b>no right choice</b> as printed: the true slope is ' + tex`3-4=-1` + '. In the exam write the working and −1.', 'السؤال التاني <b>مفيهوش اختيار صح</b> زي ما هو مطبوع: الميل الحقيقي ' + tex`3-4=-1` + '. في الامتحان اكتب الخطوات والناتج ده.')}</${Box}>`),

        page(html`
          <${H2}>${t('Sheet 3: sums, term by term', 'شيت 3: جمع، حد حد')}</${H2}>
          ${ex('<bdi dir="ltr">s)</bdi>', [texd`y=\sin x+\cos x+\tan x`, texd`y'=\cos x-\sin x+\sec^2x`])}
          ${ex('<bdi dir="ltr">v)</bdi>', [texd`y=5\cot x+8\arccos x`, texd`y'=-5\csc^2x-\frac{8}{\sqrt{1-x^2}}`], true)}
          ${ex('<bdi dir="ltr">w)</bdi>', [texd`y=\operatorname{arccot}x-2\cot x`, texd`y'=-\frac{1}{1+x^2}+2\csc^2x`, t('−2 times ' + tex`-\csc^2x` + ' gives plus.', 'سالب في سالب بيدّي موجب.')])}
          <${P} small=${true}>${X('u) is the next question. t, x, y, z have only ln, log and powers like ' + tex`2^x` + ': Lecture 6.', 'المسألة u هي السؤال الجاي. أما t و x و y و z ففيهم ln و log وأسس زي ' + tex`2^x` + '، ودي محاضرة 6.')}</${P}>`, t('Sheets 1 and 3', 'شيت 1 وشيت 3')),

        page(html`${exam(mq('q-3u', /3arcsinx/), fromSheet3)}`),

        page(html`
          <${H2}>${t('Three loans from Lecture 6', 'تلات قواعد سلف من محاضرة 6')}</${H2}>
          <${Def}>${X(texd`(\ln x)'=\frac1x\qquad(e^x)'=e^x` + texd`(a^x)'=a^x\ln a`, texd`(\ln x)'=\frac1x\qquad(e^x)'=e^x` + texd`(a^x)'=a^x\ln a`)}</${Def}>
          ${ex(t('Sheet 1 a) product: ' + tex`y=x\ln x`, 'شيت 1 مسألة a، ضرب: ' + tex`y=x\ln x`), [texd`y'=1\cdot\ln x+x\cdot\frac1x=\ln x+1`], true)}
          ${ex(t('Sheet 1 b) product: ' + tex`y=x^5e^x`, 'شيت 1 مسألة b، ضرب: ' + tex`y=x^5e^x`), [texd`y'=5x^4e^x+x^5e^x`, texd`y'=x^4e^x(5+x)`])}
          ${ex(t('Sheets 1 and 3 s) quotient: ' + tex`y=\frac{2x-1}{x+3}`, 'شيت 1 و 3 مسألة s، قسمة: ' + tex`y=\frac{2x-1}{x+3}`), [texd`y'=\frac{2(x+3)-(2x-1)(1)}{(x+3)^2}=\frac{7}{(x+3)^2}`], true)}`),

        page(html`
          ${ex(t('Sheet 3 m) one power: ' + tex`y=\frac{3^x}{2^x}`, 'شيت 3 مسألة m، أس واحد: ' + tex`y=\frac{3^x}{2^x}`), [t('Quotient rule:', 'قاعدة القسمة:'), texd`y'=\frac{2^x\cdot3^x\ln3-3^x\cdot2^x\ln2}{(2^x)^2}`, texd`=\frac{3^x(\ln3-\ln2)}{2^x}=\left(\tfrac32\right)^x\ln\tfrac32`, t('Quicker: it is ' + tex`\left(\frac32\right)^x` + ' from the start.', 'الأسرع: هي ' + tex`\left(\frac32\right)^x` + ' من الأول.')], true)}
          ${ex(t('Sheet 3 n) quotient: ' + tex`y=\frac{e^x}{x^3}`, 'شيت 3 مسألة n، قسمة: ' + tex`y=\frac{e^x}{x^3}`), [texd`y'=\frac{e^x\cdot x^3-e^x\cdot3x^2}{x^6}`, t('Cancel ' + tex`x^2` + ':', 'اشطب ' + tex`x^2` + ':'), texd`y'=\frac{e^x(x-3)}{x^4}`])}`),

        page(html`${exam(rq('r-sh', 2, /y=xtanx/, /y=x2lnx/), t('Sheets 1 and 3: k) and l)', 'شيت 1 وشيت 3: k و l'))}`),

        page(html`
          <${H2}>${t('Other faces of the same answers', 'نفس الإجابات بشكل تاني')}</${H2}>
          ${ex(t('k) ' + tex`y=\frac{x}{\tan x}=x\cot x`, 'المسألة k: ' + tex`y=\frac{x}{\tan x}=x\cot x`), [t('Product rule:', 'قاعدة الضرب:'), texd`y'=\cot x-x\csc^2x`], true)}
          ${ex(t('l) take x out on top', 'المسألة l: خد x عامل مشترك فوق'), [texd`y'=\frac{2x\ln x-x^2\cdot\frac1x}{(\ln x)^2}=\frac{x(2\ln x-1)}{(\ln x)^2}`], true)}
          <${H2}>${t('Longer quotients: the method', 'القسمة الطويلة: الطريقة')}</${H2}>
          <${P} small=${true}>${X('Is the top itself a product? First find <b>the derivative of the top alone</b> with the product rule, on the side. Then use the quotient rule.', 'البسط نفسه ضرب؟ هات <b>مشتقة البسط لوحده</b> على جنب بقاعدة الضرب، وبعدين ادخل على قاعدة القسمة.')}</${P}>
          <${Hand}>${t('One rule at a time.', 'قاعدة واحدة في المرة.')}</${Hand}>`),

        page(html`
          ${ex(t('t) ' + tex`y=\frac{x\ln x}{1-x^2}`, 'المسألة t: ' + tex`y=\frac{x\ln x}{1-x^2}`), [t('Top ′ = ' + tex`\ln x+1` + ', bottom ′ = ' + tex`-2x` + '.', 'مشتقة البسط ' + tex`\ln x+1` + ' والمقام ' + tex`-2x` + '.'), texd`y'=\frac{(\ln x+1)(1-x^2)+2x^2\ln x}{(1-x^2)^2}`, texd`y'=\frac{1-x^2+(1+x^2)\ln x}{(1-x^2)^2}`], true)}
          ${ex(t('u) ' + tex`y=\frac{x^2\ln x}{1-\arctan x}`, 'المسألة u: ' + tex`y=\frac{x^2\ln x}{1-\arctan x}`), [t('Top ′ = ' + tex`2x\ln x+x` + ', bottom ′ = ' + tex`-\frac{1}{1+x^2}` + '.', 'مشتقة البسط ' + tex`2x\ln x+x` + ' والمقام ' + tex`-\frac{1}{1+x^2}` + '.'), texd`y'=\frac{N}{(1-\arctan x)^2}`, texd`N=(2x\ln x+x)(1-\arctan x)`, texd`+\,\frac{x^2\ln x}{1+x^2}`], true)}`),

        page(html`${exam(mq('q-v', /y=xsinxcosx/), t('Sheet 3 v)', 'شيت 3 مسألة v'))}
          <${P} small=${true}>${X('With the quotient rule you get ' + tex`\frac{\sin x\cos x+x}{\cos^2x}` + ': the same thing.', 'لو حليتها بقاعدة القسمة هتطلع ' + tex`\frac{\sin x\cos x+x}{\cos^2x}` + '، ودي نفس الإجابة.')}</${P}>`),

        page(html`
          ${ex(t('w) ' + tex`y=\frac{\sin x\cos x}{\sin x-\cos x}`, 'المسألة w: ' + tex`y=\frac{\sin x\cos x}{\sin x-\cos x}`), [t('Write s for sin x and c for cos x.', 'اكتب s بدل sin، و c بدل cos.'), t('Top ′ = ' + tex`c^2-s^2` + ', bottom ′ = ' + tex`c+s` + '.', 'مشتقة البسط ' + tex`c^2-s^2` + ' والمقام ' + tex`c+s` + '.'), texd`y'=\frac{(c^2-s^2)(s-c)-sc(c+s)}{(s-c)^2}`, t('This is a complete answer.', 'دي إجابة كاملة.')], true)}
          ${ex(t('w) simplified', 'المسألة w بعد التبسيط'), [texd`c^2-s^2=-(s-c)(s+c)`, t('so the top is', 'فالبسط يبقى'), texd`-(s+c)[(s-c)^2+sc]`, texd`=-(s+c)(s^2-sc+c^2)=-(s^3+c^3)`, texd`y'=-\frac{\sin^3x+\cos^3x}{(\sin x-\cos x)^2}`])}`),

        page(html`
          <${H1}>${t('When y will not stand alone', 'لما y مش راضية تقعد لوحدها')}</${H1}>
          <${P} small=${true}>${X('In ' + tex`x^2+y^2=25` + ' y is not alone. We do not need to solve for it: differentiate <b>both sides with respect to x</b>, and remember that <b>y is a function of x</b>.', 'في ' + tex`x^2+y^2=25` + ' الـ y مش لوحدها، ومش لازم نعزلها. اشتق <b>الطرفين بالنسبة لـ x</b>، وافتكر إن <b>y دالة في x</b>.')}</${P}>
          <${Def}>${X('<b>Every y you differentiate gives a</b> ' + tex`y'` + ' (chain rule):' + texd`(y^2)'=2y\,y'\qquad(y^3)'=3y^2\,y'` + texd`(\sin y)'=\cos y\cdot y'` + '<b>x and y multiplied</b> need the product rule:' + texd`(xy)'=y+x\,y'` + texd`(x^2y)'=2xy+x^2y'`, '<b>كل y بتشتقها بتطلّع معاها</b> ' + tex`y'` + ' (سلسلة):' + texd`(y^2)'=2y\,y'\qquad(y^3)'=3y^2\,y'` + texd`(\sin y)'=\cos y\cdot y'` + '<b>لو x و y مضروبين</b> يبقى قاعدة الضرب:' + texd`(xy)'=y+x\,y'` + texd`(x^2y)'=2xy+x^2y'`)}</${Def}>
          <${Hand} red=${true}>${t('Forgetting the second term of (xy)′ is the classic mistake.', 'نسيان الحد التاني في مشتقة xy هو أشهر غلطة.')}</${Hand}>`, t('Implicit differentiation', 'الاشتقاق الضمني')),

        page(html`
          <${H2}>${t('The method', 'الطريقة')}</${H2}>
          <${OL} items=${A ? ['اشتق <b>كل حد</b> في الطرفين. والرقم مشتقته صفر.', 'اجمع حدود ' + tex`y'` + ' في ناحية، والباقي في الناحية التانية.', 'خد ' + tex`y'` + ' عامل مشترك و <b>اقسم</b>.'] : ['Differentiate <b>every term</b> on both sides. A number gives 0.', 'Move all terms with ' + tex`y'` + ' to one side and the rest to the other.', 'Take ' + tex`y'` + ' as a common factor and <b>divide</b>.']} />
          ${ex(t('Section: ' + tex`x^2+y^2=25` + ' at (3, 4)', 'السكشن: ' + tex`x^2+y^2=25` + ' عند <bdi dir="ltr">(3, 4)</bdi>'), [texd`2x+2y\,y'=0`, texd`y'=-\frac xy`, texd`6+8y'=0\Rightarrow y'=-\tfrac68=-\tfrac34`], true)}
          <${Box} kind="relax">${S('Is a point given? Put its numbers in <b>right after step 1</b>: it is shorter.', 'السؤال مديك نقطة؟ عوّض بيها <b>بعد أول خطوة على طول</b>، أقصر بكتير.')}</${Box}>`),

        page(html`<${Fig} name="ca-implicit" head=${t('One x, two slopes', 'نفس الـ x وميلين')} />`),

        page(html`
          <${H2}>${t('With a product inside', 'لما يبقى فيها ضرب')}</${H2}>
          ${ex(t('Ours: ' + tex`x^2+xy+y^2=7` + ' at (1, 2)', 'من عندنا: ' + tex`x^2+xy+y^2=7` + ' عند <bdi dir="ltr">(1, 2)</bdi>'), [t('Check the point: ' + tex`1+2+4=7` + '.', 'اتأكد من النقطة: ' + tex`1+2+4=7` + '.'), texd`2x+(y+x\,y')+2y\,y'=0`, texd`y'(x+2y)=-(2x+y)`, texd`y'=-\frac{2x+y}{x+2y}=-\frac45`], true)}
          ${ex(t('Section, with e: ' + tex`y^2+ye^x=e^{2x}+1`, 'السكشن، ومعاه e: ' + tex`y^2+ye^x=e^{2x}+1`), [t(tex`ye^x` + ' is a product, and ' + tex`(e^{2x})'=2e^{2x}` + ' (chain).', 'الحد ' + tex`ye^x` + ' ضرب، و ' + tex`(e^{2x})'=2e^{2x}` + ' بالسلسلة.'), texd`2y\,y'+y'e^x+ye^x=2e^{2x}`, texd`y'=\frac{2e^{2x}-ye^x}{2y+e^x}`], true)}`),

        page(html`${exam(rq('tf-imp', 2, /x\+y=xy/))}
          ${ex(t('The working', 'الخطوات'), [texd`1+y'=y+x\,y'`, texd`y'=\frac{y-1}{1-x}`, t('Now put the point (2, 2) in.', 'ودلوقتي عوّض بالنقطة <bdi dir="ltr">(2, 2)</bdi>.')])}
          `),
        page(html`<${Box} kind="pencil" title=${t('Practice question', 'سؤال تدريب')}>${S('Find ' + tex`y'` + ' and the tangent for ' + tex`x^3+y^3=6xy` + ' at (3, 3).', 'هات ' + tex`y'` + ' والمماس للمنحنى ' + tex`x^3+y^3=6xy` + ' عند <bdi dir="ltr">(3, 3)</bdi>.')}
          <${Gap} h=${4} /><${Reveal} id="w-fol">${ex(null, [texd`3x^2+3y^2y'=6y+6x\,y'`, texd`y'=\frac{2y-x^2}{y^2-2x}=\frac{6-9}{9-6}=-1`, texd`y-3=-(x-3)\Rightarrow y=-x+6`])}</${Reveal}></${Box}>`),

        page(html`
          <${H1}>${t('Now write the tangent', 'ودلوقتي اكتب المماس')}</${H1}>
          <${P} small=${true}>${X('Three steps from the section board, at the point ' + tex`(x_1,y_1)` + ':', 'تلات خطوات من سبورة السكشن، عند النقطة ' + tex`(x_1,y_1)` + ':')}</${P}>
          <${OL} items=${A ? ['هات ' + tex`y'` + '.', 'الميل هو ' + tex`m=y'` + ' عند النقطة.', 'اكتب ' + tex`y-y_1=m(x-x_1)` + '.'] : ['Find ' + tex`y'` + '.', 'The slope is ' + tex`m=y'` + ' at the point.', 'Write ' + tex`y-y_1=m(x-x_1)` + '.']} />
          <${Box} kind="watch">${S('Only ' + tex`x_1` + ' is given? Put it in the <b>original</b> function to get ' + tex`y_1` + ', not in the derivative.', 'مديك ' + tex`x_1` + ' بس؟ عوّض في الدالة <b>الأصلية</b> عشان تجيب ' + tex`y_1` + '، مش في المشتقة.')}</${Box}>
          ${ex(t('Normal line ‡', 'الخط العمودي (normal) ‡'), [t('It is perpendicular to the tangent, so its slope is ' + tex`-\frac1m` + ' (Lecture 3). For the circle at (3, 4) that is ' + tex`\frac43` + '.', 'عمودي على المماس، فميله ' + tex`-\frac1m` + ' (محاضرة 3). وفي الدايرة عند <bdi dir="ltr">(3, 4)</bdi> يبقى ' + tex`\frac43` + '.')])}`, t('The tangent line', 'معادلة المماس')),

        page(html`<${Fig} name="ca-tangent-steps" head=${t('Point, slope, line', 'نقطة وميل ومعادلة')} />`),

        page(html`
          <${H2}>${t('Two section examples, written out', 'مثالين من السكشن بالخطوات')}</${H2}>
          ${ex(t('1. ' + tex`y=\sqrt{x^2+16}` + ' at x = 3', 'مثال 1: ' + tex`y=\sqrt{x^2+16}` + ' عند 3'), [texd`y_1=\sqrt{9+16}=5`, texd`y'=\frac{2x}{2\sqrt{x^2+16}}=\frac{x}{\sqrt{x^2+16}}`, texd`m=\frac{3}{\sqrt{9+16}}=\frac35`, t('The line, opened: ' + tex`y=\frac35x+\frac{16}{5}` + '.', 'والخط بعد الفك: ' + tex`y=\frac35x+\frac{16}{5}` + '.')], true)}
          ${ex(t('2. ' + tex`x^2+y^2=25` + ' at (3, 4)', 'مثال 2: ' + tex`x^2+y^2=25` + ' عند <bdi dir="ltr">(3, 4)</bdi>'), [t('We found the slope ' + tex`-\frac34` + '. The line, opened:', 'الميل طلع ' + tex`-\frac34` + '. والخط بعد الفك:'), texd`y=-\tfrac34x+\tfrac{25}{4}`], true)}
          <${Hand} arrow="right">${t('Now choose the point-slope form yourself.', 'ودلوقتي اختار إنت شكل المعادلة.')}</${Hand}>`),

        page(html`${exam(rq('r-tan', 2, /Findequationoftangentfory=/, /tangentforx2\+y2=25/), t('Section examples', 'أمثلة السكشن'))}`),

        page(html`
          <${Box} kind="pencil" title=${t('Written, finals 2017/18 and 2021/22', 'سؤال مقالي، فاينل 2017/18 و 2021/22')}>${S('Find an equation of the tangent line to ' + tex`y^2+ye^x=e^{2x}+1` + ' at P(0, 1).', 'هات معادلة المماس للمنحنى ' + tex`y^2+ye^x=e^{2x}+1` + ' عند النقطة <bdi dir="ltr">P(0, 1)</bdi>.')}
          <${Gap} h=${6} /><${Reveal} id="w-exp">${ex(null, [t('(i) Both sides, product rule for ' + tex`ye^x` + ':', 'أول خطوة: اشتق الطرفين، و ' + tex`ye^x` + ' ضرب:'), texd`2y\,y'+y'e^x+ye^x=2e^{2x}`, t('(ii) Put ' + tex`x=0,\ y=1,\ e^0=1` + ':', 'تاني خطوة: عوّض ' + tex`x=0,\ y=1,\ e^0=1` + ':'), texd`2y'+y'+1=2`, texd`3y'=1\Rightarrow m=\tfrac13`, t('(iii) The line:', 'تالت خطوة: المعادلة:'), texd`y-1=\tfrac13(x-0)`, texd`y=\tfrac13x+1`], true)}</${Reveal}></${Box}>
          <${P} small=${true}>${X('<b>Check yourself:</b> the point must satisfy the original equation: ' + tex`1+1\cdot1=1+1` + '. The board stops at m; you must write the line.', '<b>اتأكد:</b> النقطة لازم تحقق المعادلة الأصلية: ' + tex`1+1\cdot1=1+1` + '. والسبورة وقفت عند الميل، بس إنت لازم تكتب المعادلة.')}</${P}>`),

        page(html`
          <${H2}>${t('What the doctors ask', 'الدكاترة بيسألوا في إيه')}</${H2}>
          <${TB} head=${true} cols="1.15fr 1fr" rows=${[[t('It came as', 'جه إزاي'), t('Final or midterm', 'في أنهي امتحان')], [tex`\frac{x}{x+1},\ \frac{x}{x-1}`, '<bdi dir="ltr">2025/26, 2024/25</bdi>'], [t('brackets with powers, multiplied', 'أقواس عليها أسس مضروبة'), t('2025/26, 2024/25, and with ln in 2023/24', 'فاينل <bdi dir="ltr">2025/26</bdi> و <bdi dir="ltr">2024/25</bdi>، ومع ln في <bdi dir="ltr">2023/24</bdi>')], [t('sin, roots', 'الـ sin والجذور'), t('2022/23, final and midterm', 'فاينل وميدتيرم <bdi dir="ltr">2022/23</bdi>')], [t('slope at 0 or at ' + tex`\frac{\pi}{2}`, 'الميل عند 0 أو ' + tex`\frac{\pi}{2}`), '<bdi dir="ltr">2017/18, 2018/19, 2021/22</bdi>'], [t('implicit tangent', 'مماس ضمني'), '<bdi dir="ltr">2017/18, 2021/22</bdi>']]} />
          <${Box} kind="pencil" title=${t('Practice question', 'سؤال تدريب')}>${S('Differentiate ' + tex`y=x^2\tan(3x)` + ', then find the slope at x = 0.', 'اشتق ' + tex`y=x^2\tan(3x)` + ' وبعدها هات الميل عند الصفر.')}
          <${Gap} h=${4} /><${Reveal} id="w-tan3">${ex(null, [texd`y'=2x\tan(3x)+3x^2\sec^2(3x)`, t('Both terms have a factor x, so the slope is <b>0</b>.', 'الحدين فيهم x، يبقى الميل <b>صفر</b>.')])}</${Reveal}></${Box}>`, t('Exam corner', 'ركن الامتحان')),

        page(html`
          <${Bullets} items=${A ? [
            'اسأل: <b>آخر عملية إيه؟</b> هي اسم القاعدة.', 'الضرب: ' + tex`f'g+fg'` + '. وعمرها ما تبقى ضرب المشتقتين.', 'القسمة: ' + tex`\frac{f'g-fg'}{g^2}` + '. ابدأ بمشتقة البسط.', 'السلسلة: مشتقة اللي بره <b>في مشتقة اللي جوه</b>.', 'رقم لوحده فوق أو تحت؟ من غير قاعدة القسمة.', 'العامل المشترك: خد <b>أصغر أس</b>.', 'الدوال اللي بتبدأ بـ c مشتقتها <b>بالسالب</b>، العادية والعكسية.', 'الـ arcsin معاها جذر وناقص، والـ arctan معاها زائد من غير جذر.', 'الضمني: كل y بتطلّع ' + tex`y'` + '، و ' + tex`(xy)'=y+x\,y'` + '.', 'المماس: مشتقة، وبعدها الميل، وبعدها ' + tex`y-y_1=m(x-x_1)` + '.'
          ] : [
            'Ask: <b>what is the last operation?</b> It names the rule.', 'Product: ' + tex`f'g+fg'` + ', never ' + tex`f'g'` + '.', 'Quotient: ' + tex`\frac{f'g-fg'}{g^2}` + '. Start with the top.', 'Chain: outside derivative <b>times the inside derivative</b>.', 'Only a number on top or below? No quotient rule.', 'Common factor: take the <b>smaller</b> powers.', 'Functions that start with c have a <b>minus</b>, the inverse ones too.', 'arcsin: a root and a minus. arctan: a plus and no root.', 'Implicit: every y gives a ' + tex`y'` + ', and ' + tex`(xy)'=y+x\,y'` + '.', 'Tangent: y ′, then m, then ' + tex`y-y_1=m(x-x_1)` + '.'
          ]} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('You own the whole toolbox now', 'العدّة كلها بقت معاك')}</${H1}>
            <${P}>${t('Last operation, right rule, pieces first.', 'آخر عملية، القاعدة الصح، والأجزاء الأول.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [4], t: Date.now() } }}>${t('Take the Lecture 4 quiz', 'حل كويز المحاضرة 4')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 4, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 4, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
