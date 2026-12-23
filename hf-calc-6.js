// Head First chapter for Calculus Lecture 6 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Exponential and Logarithm Functions: laws of powers, graphs, the number e, chain rule, tangents, ln and its laws, logarithmic differentiation, maximum and minimum,
// y' = ky with growth and decay, Sheets 1 and 3, L'Hospital's rule. Every fact, example and number comes from the lecture's notes; analogies and drills marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.calc = H.chapters.calc || {};
  const { html, T } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-calc6')) {
    const s = document.createElement('style'); s.id = 'hf-css-calc6';
    s.textContent = `
.hfb .hfp math.tml-display{ margin:.28em 0; overflow:hidden; } .hfb .hfp .mw-d{ margin:.2em 0; line-height:1.9; }
.hfb .hfp math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.32em; } .hfb .hfp .hf-mcq math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.16em; } .hfb .hfp .hf-calc6-rp .w math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.1em; } .hfb .hfp .hf-calc6-sh math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.16em; }
.hfb .hf-calc6-ex{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 10px 6px; background:var(--paper); }
.hfb .hf-calc6-ex.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 26%, transparent); }
.hfb .hf-calc6-ex > b.t{ display:block; font:800 13.5px/1.25 var(--body); color:var(--hf-k); margin-bottom:2px; }
.hfb .hf-calc6-ex > p{ margin:0; font-size:14px; line-height:1.4; color:var(--ink); } .hf-ar .hf-calc6-ex > p, .hf-ar .hf-calc6-ex > b.t{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-calc6-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-calc6-tb > span{ padding:4px 8px; font-size:13.8px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; display:flex; align-items:center; }
.hfb .hf-calc6-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-calc6-tb > span.k{ background:var(--hf-grey); font-weight:600; }
.hf-ar .hf-calc6-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-calc6-ol{ display:grid; gap:4px; margin:0; padding:0; list-style:none; counter-reset:c6; }
.hfb .hf-calc6-ol li{ position:relative; padding-left:26px; font-size:14px; line-height:1.38; color:var(--ink); counter-increment:c6; }
.hfb .hf-calc6-ol li::before{ content:counter(c6); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-calc6-ol li{ padding-left:0; padding-right:26px; line-height:1.58; font-family:"IBM Plex Sans Arabic", var(--body); } .hf-ar .hf-calc6-ol li::before{ left:auto; right:0; top:2px; }
.hfb .hf-calc6-rp{ display:grid; gap:4px; direction:ltr; }
.hfb .hf-calc6-rp .q{ margin:0; font:600 13.8px/1.35 var(--body); color:var(--ink); } .hfb .hf-calc6-rp .q small{ font:600 12.5px/1 var(--body); color:var(--graphite); }
.hfb .hf-calc6-rp .os{ display:grid; gap:4px; margin-top:3px; }
.hfb .hf-calc6-rp .tf{ display:grid; grid-template-columns:minmax(0,1fr) 112px; gap:8px; align-items:center; } .hfb .hf-calc6-rp .tf .os{ margin:0; }
.hfb .hf-calc6-rp .os button{ font:600 13.5px/1.2 var(--body); min-height:32px; padding:3px 4px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:center; }
.hfb .hf-calc6-rp .os button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); } .hfb .hf-calc6-rp .os button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 11%, var(--paper)); }
.hfb .hf-calc6-rp .w{ margin:0; min-height:50px; border-left:3px solid var(--hf-k); padding-left:9px; font-size:13.5px; line-height:1.36; color:var(--ink); }
.hf-ar .hf-calc6-rp .w[dir=rtl]{ border-left:0; padding-left:0; border-right:3px solid var(--hf-k); padding-right:9px; font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-calc6-svg text{ direction:ltr; unicode-bidi:isolate; }
.hfb .hf-calc6-svg{ display:block; width:100%; height:auto; } .hfb .hf-calc6-svg text{ fill:var(--ink); font:600 14.5px var(--body); }
.hfb .hf-calc6-svg .c{ fill:none; stroke:var(--hf-k); stroke-width:3; } .hfb .hf-calc6-svg .l{ fill:none; stroke:var(--hf-red); stroke-width:2.4; } .hfb .hf-calc6-svg .g{ fill:none; stroke:var(--graphite); stroke-width:1.3; }
`;
    document.head.appendChild(s);
  }

  const strip = s => String(s).replace(/<[^>]+>/g, '');
  const noref = s => String(s).replace(/\s*\(L\d[^()]*\)\s*$/, '');
  const Ex = ({ t, k, children }) => html`<div className=${'hf-calc6-ex hf-in' + (k ? ' k' : '')}>${t && html`<b className="t">${T(t)}</b>`}${[].concat(children).filter(Boolean).map((x, i) => html`<p key=${i}>${typeof x === 'string' ? T(x) : x}</p>`)}</div>`;
  const TB = ({ cols, rows, head }) => html`<div className="hf-calc6-tb hf-in" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
  const OL = ({ items }) => html`<ol className="hf-calc6-ol hf-in">${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;

  const shortSrc = s => strip(s).replace(/^Exam /, '').replace(/, Exam /g, ', ').replace(/ Model B/g, ' B');
  // several short questions of the doctors on one page: every one is answered on its own, and the reason of the last tap is shown below
  function Rapid({ id, qs, cols = 4 }) {
    const ar = useAr(), [p, setP] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null);
    const why = last == null ? null : ar && qs[last][1] ? qs[last][1][p[last]] : qs[last][0].o[p[last]][1];
    return html`<div className="hf-calc6-rp hf-in">${qs.map(([q], i) => html`<div key=${i} className=${q.o.length === 2 ? 'tf' : ''}><p className="q">${T((i + 1) + '. ' + q.q)} <small>${qs.length === 1 ? strip(q.src) : shortSrc(q.src)}</small></p>
        <div className="os" style=${{ gridTemplateColumns: `repeat(${q.o.length === 2 ? 2 : [].concat(cols)[i] || [].concat(cols)[0]}, minmax(0,1fr))` }}>${q.o.map((o, j) => html`<button key=${j} className=${p[i] == null ? '' : j === q.a ? 'ok' : j === p[i] ? 'no' : ''} aria-pressed=${String(p[i] === j)} onClick=${() => { if (p[i] == null) setP(Object.assign({}, p, { [i]: j })); setLast(i); }}>${T(o[0])}</button>`)}</div></div>`)}
      <p className="w" dir=${ar ? 'rtl' : 'ltr'}>${why ? T((ar ? 'سؤال ' : 'Question ') + (last + 1) + ': ' + noref(why)) : ar ? 'اختار إجابة، والسبب هيظهر هنا.' : 'Pick an answer and the reason appears here.'}</p></div>`;
  }

  H.chapters.calc[6] = {
    title: 'Exponential and Logarithm Functions', kicker: 'Chapter 6', run: 'e, ln, growth and decay',
    ar: { title: 'الدوال الأسية واللوغاريتمات', kicker: 'الفصل 6', run: 'الـ e والـ ln والنمو والاضمحلال' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, Go } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 6), arQ = ((window.AR && window.AR.calc && window.AR.calc.lectures && window.AR.calc.lectures[6]) || {}).quiz || [];
      const norm = s => strip(s).replace(/[\s\u2061]+/g, '');
      const find = re => lec.quiz.findIndex(x => x.src && re.test(norm(x.q)));   // the doctors' questions; the pattern sees the text without spaces and tags
      const get = re => { const i = find(re), q = lec.quiz[i]; return q ? [Object.assign({}, q, { o: q.o.map(o => [o[0], noref(o[1])]) }), arQ[i] && arQ[i].map(noref)] : null; };
      const mq = (id, re) => { const g = get(re); return g && html`<${MCQ} id=${id} q=${g[0]} why=${g[1]} />`; };
      const rq = (id, cols, ...res) => html`<${Rapid} id=${id} cols=${cols} qs=${res.map(get).filter(Boolean)} />`;
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<p className="hf-p small">${X(en, ar)}</p>`;
      const ex = (tt, lines, k) => html`<${Ex} t=${tt} k=${k}>${lines}</${Ex}>`;
      const exam = (el, title) => html`<${Box} kind="exam" title=${title}>${el}</${Box}>`;
      const fromSheet3 = t('From Sheet 3', 'من أسئلة شيت 3'), fromLec = t('From the lecture', 'من أمثلة المحاضرة'), ours = t('Practice questions', 'أسئلة تدريب');
      const getP = re => { const i = lec.quiz.findIndex(x => !x.src && re.test(norm(x.q))), q = lec.quiz[i]; return q ? [Object.assign({}, q, { src: '' }), arQ[i]] : null; };   // our own practice questions
      const pq = (id, cols, ...res) => exam(html`<${Rapid} id=${id} cols=${cols} qs=${res.map(getP).filter(Boolean)} />`, ours);
      const pencil = (title, q, el) => html`<${Box} kind="pencil" title=${title}>${q}<${Gap} h=${6} />${el}</${Box}>`;
      const wr = (id, title, q, lines) => pencil(title, S(q[0], q[1]), html`<${Reveal} id=${id}>${ex(null, lines)}</${Reveal}>`);   // a written exam question with its full solution
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('A plant on a pond <b>doubles</b> every day. On day 30 it covers the whole pond. On which day did it cover <b>half</b> of it? (Our own puzzle.)', 'نبات على بركة ميه <b>بيتضاعف</b> كل يوم. في اليوم الـ 30 غطّى البركة كلها. غطّى <b>نصها</b> في أنهي يوم؟ (لغز من عندنا.)')}</${Box}>
          <${P} small=${true}>${X('Day 29. The more there is, the faster it grows. That is an <b>exponential</b>, and its question "when?" is answered by a <b>logarithm</b>. This chapter is about the two of them.', 'اليوم الـ 29. كل ما الكمية كبرت، الزيادة بقت أسرع. ده اسمه <b>exponential</b>، وسؤال "إمتى؟" بيجاوبه الـ <b>logarithm</b>. والفصل كله عن الاتنين دول.')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Solve on paper first</b>, then tap to see the full solution.', '<b>حل على ورقة الأول</b>، وبعدين دوس تشوف الحل كامل.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('A corrected misprint, or a fact that is not in the lectures.', 'غلطة مطبوعة واتصلّحت، أو معلومة مش في المحاضرات.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('You need the product, quotient and chain rules of Lecture 4 here.', 'هتحتاج هنا قواعد الضرب والقسمة والسلسلة من محاضرة 4.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">6</span><span className="t">${A ? html`الفصل السادس<br/>الـ e والـ ln` : html`Chapter six<br/>e and ln`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('When x Goes Upstairs', 'لما x تطلع فوق')}</${H1}></div>
          <${Talk} who="dev">${X('The derivative of ' + tex`3^x` + '? Power rule: ' + tex`x\,3^{x-1}` + '. Next!', 'مشتقة ' + tex`3^x` + '؟ قاعدة القوة: ' + tex`x\,3^{x-1}` + '. اللي بعده!')}</${Talk}>
          <${Talk} who="curve" flip=${true}>${X('<b>Wrong.</b> That rule is for x <b>downstairs</b>, in the base. My x lives upstairs, in the exponent.', '<b>غلط.</b> القاعدة دي لما x تبقى <b>تحت</b>، في الأساس. أنا الـ x عندي ساكنة فوق، في الأس.')}</${Talk}>
          <${P}>${X('New address, new rules. The good news: they are short, and since 2023/24 <b>every final</b> has asked one written ' + tex`e^{(\ldots)}` + ' and one written ' + tex`\ln(\ldots)^n` + '.', 'عنوان جديد يعني قواعد جديدة. الخبر الحلو إنها قصيرة، ومن <bdi dir="ltr">2023/24</bdi> <b>كل فاينل</b> جه فيه سؤال مقالي ' + tex`e^{(\ldots)}` + ' وسؤال ' + tex`\ln(\ldots)^n` + '.')}</${P}>`, t('Exponential functions', 'الدوال الأسية')),

        page(html`
          <${H1}>${t('Six laws of powers', 'قوانين الأسس الستة')}</${H1}>
          <${Def}>${X('<b>Exponential function:</b> a function whose <b>exponent is the independent variable</b>, such as ' + tex`y=3^x` + '. In a power function such as ' + tex`x^3` + ' the variable is the base.', 'الـ <b>exponential function</b>: دالة <b>المتغير فيها في الأس</b>، زي ' + tex`y=3^x` + '. أما الـ power function زي ' + tex`x^3` + ' فالمتغير فيها هو الأساس.')}</${Def}>
          <${TB} cols="auto 1fr" rows=${[['(i)', tex`b^x\cdot b^y=b^{x+y}`], ['(ii)', tex`b^{-x}=\frac{1}{b^x}`], ['(iii)', tex`\frac{b^x}{b^y}=b^{x-y}`], ['(iv)', tex`(b^y)^x=b^{xy}`], ['(v)', tex`a^x\cdot b^x=(ab)^x`], ['(vi)', tex`\frac{a^x}{b^x}=\left(\frac ab\right)^x`]].map(r => ['<bdi dir="ltr">' + r[0] + '</bdi>', r[1]])} />
          <${Hand}>${t('For any positive bases a and b.', 'مع أي أساس موجب a أو b.')}</${Hand}>`),

        page(html`
          <${H2}>${X('Write it in the form ' + tex`b^{kx}`, 'اكتبها على شكل ' + tex`b^{kx}`)}</${H2}>
          <${OL} items=${A ? ['اكتب كل الأرقام بـ <b>نفس الأساس</b>.', 'أس على أس: <b>اضربهم</b>.', 'في الضرب <b>اجمع</b> الأسس، وفي القسمة <b>اطرحهم</b>.'] : ['Write every number as a power of the <b>same base</b>.', '<b>Multiply</b> powers of powers.', '<b>Add</b> the exponents of a product, <b>subtract</b> those of a quotient.']} />
          ${ex(t('Lecture (a): the form ' + tex`3^{kx}`, 'المحاضرة (a): على شكل ' + tex`3^{kx}`), [texd`\left(\tfrac{1}{81}\right)^{x/2}=(3^{-4})^{x/2}`, texd`=3^{-4(x/2)}=3^{-2x}`, t('So k = −2.', 'يبقى الـ k بـ <bdi dir="ltr">−2</bdi>.')], true)}
          ${ex(t('Lecture (b): the form ' + tex`2^{kx}`, 'المحاضرة (b): على شكل ' + tex`2^{kx}`), [texd`\frac{2^{5x+1}}{2\cdot2^{-x}}=\frac{2^{5x+1}}{2^{1-x}}`, texd`=2^{5x+1-(1-x)}=2^{6x}`, t('So k = 6.', 'يبقى الـ k بـ 6.')], true)}
          <${Hand} red=${true}>${t('Keep the bracket: −(1 − x) = −1 + x', 'سيب القوس، عشان السالب يدخل على الحدين!')}</${Hand}>`),

        page(html`
          <${H2}>${t('An equation with the same power', 'معادلة فيها نفس القوة')}</${H2}>
          <${OL} items=${A ? ['خلي <b>طرف بصفر</b>.', 'خد ' + tex`b^x` + ' <b>عامل مشترك</b>.', 'ساوي كل عامل بالصفر.', 'ارمي العامل ' + tex`b^x` + '، لأنه <b>عمره ما يبقى صفر</b>.'] : ['Move everything to <b>one side</b>.', 'Take ' + tex`b^x` + ' out as a <b>common factor</b>.', 'Set each factor equal to zero.', 'Drop the factor ' + tex`b^x` + ': it is <b>never zero</b>.']} />
          ${ex(t('Lecture example', 'مثال المحاضرة'), [texd`(2-3x)5^x+4\cdot5^x=0`, texd`5^x[(2-3x)+4]=0`, texd`5^x[6-3x]=0`, texd`6-3x=0\Rightarrow x=2`, t('Check: ' + tex`(2-6)\cdot25+4\cdot25=0` + '.', 'اتأكد: ' + tex`(2-6)\cdot25+4\cdot25=0`)], true)}
          <${Talk} who="lens">${X('"x = 0 or x = 2" is a favourite wrong option. ' + tex`5^0` + ' is 1, not 0.', 'اختيار <bdi dir="ltr">"x = 0 or x = 2"</bdi> فخ مشهور. لأن ' + tex`5^0` + ' بواحد، مش بصفر.')}</${Talk}>`),

        page(html`<${Fig} name="ca-powerlaws" head=${t('The three examples, step by step', 'التلات أمثلة خطوة بخطوة')} />`),

        page(html`
          <${H1}>${t('One point they all share', 'نقطة واحدة بتجمعهم')}</${H1}>
          <${P} small=${true}>${X('The lecture draws ' + tex`5^x` + ', ' + tex`(1.8)^x` + ', ' + tex`(1.1)^x` + ' (rising) and ' + tex`(0.5)^x` + ' (falling). All four cross at <b>(0, 1)</b>. The bigger the base, the steeper the rise.', 'المحاضرة راسمة ' + tex`5^x` + ' و ' + tex`(1.8)^x` + ' و ' + tex`(1.1)^x` + ' طالعين، و ' + tex`(0.5)^x` + ' نازلة. الأربعة بيتقابلوا عند <b><bdi dir="ltr">(0, 1)</bdi></b>. وكل ما الأساس كبر الطلوع بقى أسرع.')}</${P}>
          <${Def}>${X('For any base b except 1, ' + tex`y=b^x` + ' has the <b>y‑intercept 1</b>. It is <b>decreasing</b> if ' + tex`0<b<1` + ' and <b>increasing</b> if ' + tex`b>1` + '.', 'مع أي أساس غير 1، الدالة ' + tex`y=b^x` + ' بتقطع محور y عند <b>1</b>. وهي <b>decreasing</b> لو ' + tex`0<b<1` + '، و <b>increasing</b> لو ' + tex`b>1` + '.')}</${Def}>
          <${TB} head=${true} cols="auto 1fr 1fr" rows=${[[tex`e^{kx}`, t('k positive', 'الـ k موجبة'), t('k negative', 'الـ k سالبة')], [t('point', 'نقطة'), '(0, 1)', '(0, 1)'], [t('place', 'المكان'), t('strictly above the x-axis', 'فوق محور x دايمًا'), t('strictly above the x-axis', 'فوق محور x دايمًا')], [t('asymptote', 'خط التقارب'), t('the x-axis, as x becomes large negatively', 'محور x لما x تروح للسالب الكبير'), t('the x-axis, as x becomes large positively', 'محور x لما x تروح للموجب الكبير')], [t('shape', 'الشكل'), t('increasing, concave up', 'طالع، وتقعره لأعلى'), t('decreasing, concave up', 'نازل، وتقعره لأعلى')]].map((r, i) => i === 1 ? [r[0], '<bdi dir="ltr">(0, 1)</bdi>', '<bdi dir="ltr">(0, 1)</bdi>'] : r)} />
          <${P} small=${true}>${X('Concave up both times, because ' + tex`y''=k^2e^{kx}>0` + '.', 'التقعر لأعلى في الحالتين لأن ' + tex`y''=k^2e^{kx}>0`)}</${P}>`, t('The graphs', 'الرسم')),

        page(html`<${Fig} name="ca-basefamily" head=${t('Slide the base and watch', 'حرّك الأساس واتفرج')} />`),

        page(html`
          <${H1}>${t('The base that nature likes', 'الأساس المميز')}</${H1}>
          <${Def}>${X('<b>e</b> is an <b>irrational number</b>, approximately <b>2.718281828</b>, such that ' + tex`f(x)=b^x` + ' has a <b>slope of 1 at x = 0</b> when b = e.', 'الـ <b>e</b> رقم <b>غير نسبي</b> (irrational)، حوالي <b>2.718281828</b>، ولما الأساس يبقى e الدالة ' + tex`f(x)=b^x` + ' <b>ميلها عند الصفر بيبقى 1</b>.')}</${Def}>
          ${ex(t('Any base b', 'أي أساس b'), [texd`\frac{d}{dx}(b^x)=m\,b^x,\qquad m=\ln b`, t('m is the slope of ' + tex`b^x` + ' at x = 0. Example:', 'الـ m هي ميل ' + tex`b^x` + ' عند الصفر. مثلًا:'), texd`\frac{d}{dx}(5^x)=5^x\ln5`], true)}
          ${ex(t('The base e', 'الأساس e'), [t('Here ' + tex`m=\ln e=1` + ', so', 'هنا ' + tex`m=\ln e=1` + '، يبقى:'), texd`\frac{d}{dx}(e^x)=1\cdot e^x=e^x`], true)}
          <${Hand}>${t('The function that is its own derivative!', 'الدالة اللي مشتقتها هي نفسها!')}</${Hand}>`, t('The number e', 'الرقم e')),

        page(html`<${Fig} name="ca-slope-e" head=${t('Find the base with slope 1', 'دوّر على الأساس اللي ميله 1')} />`),

        page(html`
          <${H2}>${t('Where does x live?', 'الـ x ساكنة فين؟')}</${H2}>
          <${TB} head=${true} cols="1fr 1fr 1fr" rows=${[[t('x is in', 'مكان x'), t('function', 'الدالة'), t('derivative', 'المشتقة')], [t('the base', 'الأساس'), tex`x^3`, tex`3x^2`], [t('the exponent', 'الأس'), tex`3^x`, tex`3^x\ln3`], [t('the exponent', 'الأس'), tex`e^x`, tex`e^x`]]} />
          <${Box} kind="watch">${S('The power rule needs a <b>variable base and a constant exponent</b>. So ' + tex`xe^{x-1}` + ' and ' + tex`x3^{x-1}` + ' are both wrong.', 'قاعدة القوة محتاجة <b>أساس متغير وأس ثابت</b>. يبقى ' + tex`xe^{x-1}` + ' و ' + tex`x3^{x-1}` + ' الاتنين غلط.')}</${Box}>
          ${ex(t('Product with e: section example ' + tex`y=x^2e^{-x}`, 'ضرب فيه e: مثال السكشن ' + tex`y=x^2e^{-x}`), [texd`y'=2xe^{-x}+x^2(-e^{-x})`, texd`=e^{-x}(2x-x^2)`, t('Finish by taking the exponential out as a common factor.', 'في الآخر خد الـ exponential عامل مشترك.')], true)}
          <${Hand}>${t('First look where x lives. Then choose the rule.', 'شوف x فين الأول، وبعدها اختار القاعدة.')}</${Hand}>`),

        page(html`
          <${H1}>${t('Copy, then multiply', 'انقل واضرب')}</${H1}>
          <${Def}>${X('<b>Chain rule for exponentials</b>, for any differentiable g(x):' + texd`\frac{d}{dx}(e^{g(x)})=e^{g(x)}\,g'(x)` + 'With ' + tex`u=g(x)` + ': ' + tex`\frac{d}{dx}(e^u)=e^u\frac{du}{dx}` + '.', '<b>قاعدة السلسلة للـ exponential</b>، مع أي دالة g قابلة للاشتقاق:' + texd`\frac{d}{dx}(e^{g(x)})=e^{g(x)}\,g'(x)` + 'ولو سمّينا ' + tex`u=g(x)` + ' تبقى ' + tex`\frac{d}{dx}(e^u)=e^u\frac{du}{dx}`)}</${Def}>
          <${OL} items=${A ? ['<b>انقل</b> الـ exponential من غير أي تغيير.', 'اشتق <b>الأس لوحده</b>.', '<b>اضرب</b>. ولو الأساس مش e، اضرب كمان في ' + tex`\ln b` + '.'] : ['<b>Copy</b> the exponential without any change.', 'Differentiate <b>the exponent alone</b>.', '<b>Multiply</b>. If the base is not e, multiply also by ' + tex`\ln b` + '.']} />
          ${ex(t('Exam type: ' + tex`y=e^{(2x+5)^3}`, 'شكل الامتحان: ' + tex`y=e^{(2x+5)^3}`), [texd`g'=3(2x+5)^2\cdot2=6(2x+5)^2`, texd`y'=6(2x+5)^2\,e^{(2x+5)^3}`], true)}
          <${Hand}>${t('The exponent needed its own chain rule.', 'الأس نفسه احتاج سلسلة لوحده.')}</${Hand}>`, t('The chain rule', 'قاعدة السلسلة')),

        page(html`<${Fig} name="ca-exp-chain" head=${t('Three factors, every time', 'تلات عوامل كل مرة')} />`),

        page(html`
          <${H2}>${t('When e is inside', 'لما الـ e تبقى جوه')}</${H2}>
          ${ex(t('Lecture: ' + tex`g(x)=(e^{-2x}-2x)^3`, 'المحاضرة: ' + tex`g(x)=(e^{-2x}-2x)^3`), [t('Outside is a power: start with the general power rule.', 'من بره قوس مرفوع لأس، فابدأ بقاعدة القوة العامة.'), texd`g'=3(e^{-2x}-2x)^2\cdot(e^{-2x}-2x)'`, texd`g'=3(e^{-2x}-2x)^2(-2e^{-2x}-2)`], true)}
          <${H2}>${t('Any base a (section)', 'أي أساس a (السكشن)')}</${H2}>
          <${Def}>${X('For a positive, ' + tex`a\ne1` + ':' + texd`y=a^{F(x)}\Rightarrow y'=a^{F(x)}\cdot F'(x)\cdot\ln a`, 'لما a موجبة و ' + tex`a\ne1` + ':' + texd`y=a^{F(x)}\Rightarrow y'=a^{F(x)}\cdot F'(x)\cdot\ln a`)}</${Def}>
          ${ex(t('Section 1: ' + tex`y=e^{x^2+2x+1}-2^{3x}`, 'السكشن 1: ' + tex`y=e^{x^2+2x+1}-2^{3x}`), [texd`y'=(2x+2)e^{x^2+2x+1}`, texd`\quad-3\ln2\cdot2^{3x}`], true)}
          <${P} small=${true}>${X('If a = e then ' + tex`\ln e=1` + ' and the last factor disappears.', 'لو الأساس e يبقى ' + tex`\ln e=1` + '، وآخر عامل بيختفي.')}</${P}>`),

        page(html`
          <${H2}>${t('A root and a quotient', 'جذر وقسمة')}</${H2}>
          ${ex(t('Section 3: ' + tex`y=\sqrt{e^{2x}-1}=(e^{2x}-1)^{1/2}`, 'السكشن 3: ' + tex`y=\sqrt{e^{2x}-1}=(e^{2x}-1)^{1/2}`), [texd`y'=\tfrac12(e^{2x}-1)^{-1/2}\cdot2e^{2x}`, texd`=\frac{e^{2x}}{\sqrt{e^{2x}-1}}`], true)}
          ${ex(t('Book: ' + tex`h(x)=\frac{3^x}{3^x+2}`, 'الكتاب: ' + tex`h(x)=\frac{3^x}{3^x+2}`), [t('Quotient rule with ' + tex`(3^x)'=3^x\ln3` + ':', 'قاعدة القسمة، ومعاها ' + tex`(3^x)'=3^x\ln3`), texd`h'=\frac{3^x\ln3(3^x+2)-3^x\ln3\cdot3^x}{(3^x+2)^2}`, texd`=\frac{2\cdot3^x\ln3}{(3^x+2)^2}`], true)}
          <${P} small=${true}>${X('‡ Two misprints on page 105 of the book: ' + tex`g''(x)` + ' in the rule for ' + tex`b^{g(x)}` + ' (it is ' + tex`g'(x)` + '), and ' + tex`(3x+2)^2` + ' here (it is ' + tex`(3^x+2)^2` + ').', '‡ غلطتين مطبعيتين في صفحة 105 في الكتاب: كاتب ' + tex`g''(x)` + ' في قاعدة ' + tex`b^{g(x)}` + ' والصح ' + tex`g'(x)` + '، وكاتب هنا ' + tex`(3x+2)^2` + ' والصح ' + tex`(3^x+2)^2` + '.')}</${P}>`),

        page(html`${exam(rq('r-exp', [4, 2, 4], /^Thederivativeoff\(x\)=exis$/, /^Thederivativeoff\(x\)=x2exis$/, /^Thederivativeoff\(x\)=e2x\+1is$/))}`),

        page(html`
          ${wr('w-25a', t('Written, final 2025/26', 'سؤال مقالي، فاينل 2025/26'), ['Differentiate ' + tex`y=e^{(3x+1)^2}` + '.', 'هات مشتقة ' + tex`y=e^{(3x+1)^2}` + '.'], [t('The exponent first:', 'الأس الأول:'), texd`g=(3x+1)^2`, texd`g'=2(3x+1)\cdot3=6(3x+1)`, t('Copy and multiply:', 'انقل واضرب:'), texd`y'=6(3x+1)\,e^{(3x+1)^2}`])}
          ${wr('w-24c', t('Written, final 2024/25', 'سؤال مقالي، فاينل 2024/25'), ['Differentiate ' + tex`y=e^{5x+1}` + '.', 'هات مشتقة ' + tex`y=e^{5x+1}` + '.'], [t('The derivative of the exponent is 5:', 'مشتقة الأس 5:'), texd`y'=5e^{5x+1}`])}
          <${Hand}>${t('Two finals, one rule.', 'فاينالين وقاعدة واحدة.')}</${Hand}>`),

        page(html`
          ${wr('w-23a', t('Written, final 2023/24', 'سؤال مقالي، فاينل 2023/24'), ['Calculate the derivative of ' + tex`y=e^{(x^2+3)^4}+\frac{x}{x+1}` + '.', 'احسب مشتقة ' + tex`y=e^{(x^2+3)^4}+\frac{x}{x+1}` + '.'], [t('<b>First term</b>, the derivative of the power:', '<b>الحد الأول</b>، مشتقة الأس:'), texd`4(x^2+3)^3\cdot2x=8x(x^2+3)^3`, t('<b>Second term</b>, quotient rule:', '<b>الحد التاني</b>، قاعدة القسمة:'), texd`\frac{(x+1)-x}{(x+1)^2}=\frac{1}{(x+1)^2}`, t('<b>Together:</b>', '<b>الاتنين مع بعض:</b>'), texd`y'=8x(x^2+3)^3e^{(x^2+3)^4}`, texd`\quad+\frac{1}{(x+1)^2}`])}`),

        page(html`
          ${wr('w-18b', t('Written, final 2018/19', 'سؤال مقالي، فاينل 2018/19'), ['Find ' + tex`y'` + ' for ' + tex`y=e^{x^2}(x^2+2x)+\frac{1-x}{1+x}` + '.', 'هات ' + tex`y'` + ' للدالة ' + tex`y=e^{x^2}(x^2+2x)+\frac{1-x}{1+x}` + '.'], [t('<b>First term</b>, product rule with the chain rule:', '<b>الحد الأول</b>، قاعدة الضرب ومعاها السلسلة:'), texd`2xe^{x^2}(x^2+2x)+e^{x^2}(2x+2)`, texd`=e^{x^2}(2x^3+4x^2+2x+2)`, t('<b>Second term</b>, quotient rule:', '<b>الحد التاني</b>، قاعدة القسمة:'), texd`\frac{-(1+x)-(1-x)}{(1+x)^2}=\frac{-2}{(1+x)^2}`, t('<b>Together:</b>', '<b>الاتنين مع بعض:</b>'), texd`y'=e^{x^2}(2x^3+4x^2+2x+2)`, texd`\quad-\frac{2}{(1+x)^2}`])}`),

        page(html`${pq('p-exp', 2, /^Thederivativeofy=ex3−4xis$/, /^Thederivativeofy=52xis$/, /^Thederivativeofy=x2e−3xis$/)}`),

        page(html`
          <${H1}>${t('Tangents with e', 'المماس مع الـ e')}</${H1}>
          <${OL} items=${A ? ['اشتق.', 'عوّض بـ x بتاعة النقطة (وبالـ y كمان لو المنحنى implicit): يطلع <b>الميل m</b>.', 'اكتب ' + tex`y-y_1=m(x-x_1)` + '.', 'بسّط لـ ' + tex`y=mx+b` + '.'] : ['Differentiate.', 'Put the x of the point (and the y, if the curve is implicit): that is the <b>slope m</b>.', 'Use ' + tex`y-y_1=m(x-x_1)` + '.', 'Simplify to ' + tex`y=mx+b` + '.']} />
          ${ex(t('Lecture: ' + tex`y=\frac{e^x}{x+e^x}` + ' at (0, 1)', 'المحاضرة: ' + tex`y=\frac{e^x}{x+e^x}` + ' عند <bdi dir="ltr">(0, 1)</bdi>'), [texd`y'=\frac{(x+e^x)e^x-e^x(1+e^x)}{(x+e^x)^2}`, texd`=\frac{e^x[(x+e^x)-(1+e^x)]}{(x+e^x)^2}`, texd`=\frac{e^x(x-1)}{(x+e^x)^2}`, texd`y'(0)=\frac{e^0(0-1)}{(0+e^0)^2}=\frac{-1}{1}=-1`, texd`y-1=-1(x-0)\Rightarrow y=-x+1`], true)}`, t('Tangent lines', 'معادلة المماس')),

        page(html`
          ${wr('w-imp', t('Written, finals 2021/22 and 2017/18', 'سؤال مقالي، فاينل 2021/22 و 2017/18'), ['Find an equation of the tangent line to the curve ' + tex`y^2+ye^x=e^{2x}+1` + ' at P(0, 1). (Also solved in the section.)', 'هات معادلة المماس للمنحنى ' + tex`y^2+ye^x=e^{2x}+1` + ' عند <bdi dir="ltr">P(0, 1)</bdi>. (ومحلولة في السكشن كمان.)'], [t('<b>1.</b> Differentiate both sides; ' + tex`ye^x` + ' is a product:', '<b>أولًا:</b> اشتق الطرفين، والحد ' + tex`ye^x` + ' ضرب:'), texd`2yy'+y'e^x+ye^x=2e^{2x}`, t('<b>2.</b> Put x = 0 and y = 1:', '<b>ثانيًا:</b> عوّض بـ x صفر و y واحد:'), texd`2y'+y'+1=2`, texd`3y'=1\Rightarrow y'=\tfrac13`, t('<b>3.</b> The line:', '<b>ثالثًا:</b> المعادلة:'), texd`y-1=\tfrac13(x-0)`, texd`y=\tfrac13x+1`])}
          <${Hand}>${t('Check the point first: 1 + 1 = 2 and 1 + 1 = 2.', 'اتأكد إن النقطة على المنحنى: الطرفين بـ 2.')}</${Hand}>`),

        page(html`
          <${H1}>${t('The question "which exponent?"', 'سؤال: أس كام؟')}</${H1}>
          <${Def}>${X('<b>Meaning:</b> for each positive x, ' + tex`\ln x` + ' is that <b>exponent to which we must raise e</b> to get x:' + texd`\ln x=y\iff e^y=x`, '<b>المعنى:</b> لأي x موجبة، ' + tex`\ln x` + ' هي <b>الأس اللي نرفع له e</b> عشان يطلع x:' + texd`\ln x=y\iff e^y=x`)}</${Def}>
          <${Def}>${X('<b>By its graph:</b> the <b>reflection</b> of the graph of ' + tex`y=e^x` + ' about the line ' + tex`y=x` + ' is the <b>natural logarithm</b> of x, ' + tex`y=\ln x` + '.', '<b>بالرسم:</b> <b>انعكاس</b> منحنى ' + tex`y=e^x` + ' حوالين الخط ' + tex`y=x` + ' هو الـ <b>natural logarithm</b>، يعني ' + tex`y=\ln x` + '.')}</${Def}>
          <${Talk} who="dev">${X('So ' + tex`\ln` + ' undoes e?', 'يعني الـ ' + tex`\ln` + ' بتلغي الـ e؟')}</${Talk}>
          <${Talk} who="curve" flip=${true}>${X('Exactly. ' + tex`e^{\ln x}=x` + ' for x > 0, and ' + tex`\ln(e^x)=x` + ' for any x.', 'بالظبط. ' + tex`e^{\ln x}=x` + ' لما x موجبة، و ' + tex`\ln(e^x)=x` + ' لأي x.')}</${Talk}>
          <${P} small=${true}>${X('Two values to know by heart: ' + tex`\ln1=0` + ' and ' + tex`\ln e=1` + '.', 'قيمتين احفظهم: ' + tex`\ln1=0` + ' و ' + tex`\ln e=1` + '.')}</${P}>`, t('The natural logarithm', 'اللوغاريتم الطبيعي')),

        page(html`<${Fig} name="ca-ln-mirror" head=${t('e to the x, in the mirror', 'الـ e في المراية')} />`),

        page(html`
          <${H2}>${t('Read the graph of ln x', 'اقرا رسمة ln x')}</${H2}>
          <${OL} items=${A ? ['النقطة <bdi dir="ltr">(1, 0)</bdi> عليه، لأن <bdi dir="ltr">(0, 1)</bdi> على ' + tex`y=e^x` + '.', 'متعرّفة <b>للـ x الموجبة بس</b>.', '<b>سالبة</b> لما x بين 0 و 1.', '<b>موجبة</b> لما x أكبر من 1.', 'دايمًا <b>increasing</b> وتقعرها لأسفل <bdi dir="ltr">(concave down)</bdi>.'] : ['The point (1, 0) is on it, because (0, 1) is on ' + tex`y=e^x` + '.', 'It is defined <b>only for positive x</b>.', 'It is <b>negative</b> for x between 0 and 1.', 'It is <b>positive</b> for x greater than 1.', 'It is <b>increasing and concave down</b>.']} />
          ${ex(t('Any base is e in disguise', 'أي أساس هو e متنكّر'), [texd`b^x=e^{kx},\qquad k=\ln b`, t('Example: ' + tex`2^x=e^{x\ln2}` + '. That is why ' + tex`\ln b` + ' appears in the derivative of ' + tex`b^x` + '.', 'مثلًا ' + tex`2^x=e^{x\ln2}` + '. وعشان كده ' + tex`\ln b` + ' بتظهر في مشتقة ' + tex`b^x` + '.')], true)}
          <${Def}>${X('<b>Common logarithm:</b> a logarithm to the <b>base 10</b>. ' + tex`\log_{10}100=2` + ', ' + tex`\log_{10}1000=3` + ', ' + tex`\log_{10}10{,}000=4` + '.', 'الـ <b>common logarithm</b>: لوغاريتم <b>أساسه 10</b>. ' + tex`\log_{10}100=2` + ' و ' + tex`\log_{10}1000=3` + ' و ' + tex`\log_{10}10{,}000=4` + '.')}</${Def}>
          <${Hand}>${t('log x with no base on a sheet means base 10.', 'لو الشيت كاتب log من غير أساس، يبقى 10.')}</${Hand}>`),

        page(html`
          <${H2}>${t('x is stuck in the exponent', 'الـ x محبوسة في الأس')}</${H2}>
          <${OL} items=${A ? ['لِم كل الـ exponentials في <b>واحدة</b>.', 'خليها <b>لوحدها</b> في طرف.', 'خد ' + tex`\ln` + ' <b>للطرفين</b>.', 'حل المعادلة البسيطة اللي فضلت.'] : ['Join all exponentials into <b>one</b>.', '<b>Isolate</b> it.', 'Take ' + tex`\ln` + ' of <b>both sides</b>.', 'Solve the simple equation that is left.']} />
          ${ex(t('Lecture example', 'مثال المحاضرة'), [texd`(e^x)^2\cdot e^{2-3x}=4`, texd`e^{2x}\cdot e^{2-3x}=4`, texd`e^{2-x}=4`, texd`2-x=\ln4`, texd`x=2-\ln4\approx0.614`], true)}
          ${ex(t('Lecture example: simplify', 'مثال المحاضرة: بسّط'), [texd`e^{\ln3-2\ln x}=\frac{e^{\ln3}}{e^{2\ln x}}`, texd`=\frac{3}{e^{\ln x^2}}=\frac{3}{x^2}`, t('First move the 2 up as a power, then e and ln cancel.', 'ارفع الـ 2 أس الأول، وبعدها e و ln بيلغوا بعض.')], true)}`, t('Solving equations', 'حل المعادلات')),

        page(html`
          <${H2}>${t('x is stuck inside ln', 'الـ x محبوسة جوه ln')}</${H2}>
          <${OL} items=${A ? ['خلي اللوغاريتم <b>لوحده</b>.', 'اكتبها بـ <b>شكل الـ e</b>.', 'حل.', 'اتأكد إن اللي جوه الـ ln <b>موجب</b>.'] : ['<b>Isolate</b> the logarithm.', 'Rewrite in <b>exponential form</b>.', 'Solve.', 'Check that the inside is <b>positive</b>.']} />
          ${ex(t('Lecture example', 'مثال المحاضرة'), [texd`5\ln2x=8`, texd`\ln2x=1.6`, texd`2x=e^{1.6}`, texd`x=\frac{e^{1.6}}{2}\approx2.477`], true)}
          <${Box} kind="watch">${S('Divide by 5 <b>before</b> you go to e. And the 2 stays inside: ' + tex`\ln2x` + ' here means ' + tex`\ln(2x)` + '.', 'اقسم على 5 <b>قبل</b> ما تروح لشكل e. والـ 2 جوه الـ ln: ' + tex`\ln2x` + ' هنا معناها ' + tex`\ln(2x)` + '.')}</${Box}>
          <${Hand}>${t('Stuck upstairs? Use ln. Stuck inside ln? Use e.', 'محبوسة فوق؟ خد ln. محبوسة جوه ln؟ روح لـ e.')}</${Hand}>`),

        page(html`${exam(rq('r-lec', [2, 4, 2], /^Solvetheequation\(2−3x\)5x/, /^Simplifyeln3/, /^Solvetheequation\(ex\)2/), fromLec)}`),

        page(html`
          <${Fireside} sub=${t('Tonight: e to the x and ln x. (Our own dialogue.)', 'الليلة: الـ e والـ ln. (حوار من عندنا.)')} />
          <${Chat} names=${[tex`e^x`, tex`\ln x`].map(T)} lines=${A ? [
            [0, 'أنا بقبل أي x، موجبة أو سالبة.'], [1, 'وأنا بقبل الموجب بس. عندي معايير.'],
            [0, 'وعمري ما بنزل لصفر ولا تحته.'], [1, 'عادي، أنا بطلّع سالب وصفر وموجب.'],
            [0, 'مشتقتي هي أنا!'], [1, 'ومشتقتي ' + tex`\frac1x` + '. كسر بسيط ومريح.'],
            [0, 'لو x محبوسة في الأس بينادوا مين؟'], [1, 'بينادوني أنا. ولو محبوسة جوايا بينادوك إنت.'],
            [0, 'يعني كل واحد فينا <b>بيلغي التاني</b>.'], [1, 'عشان إحنا <b>صورة بعض</b> في المراية.']
          ] : [
            [0, 'I accept any x, positive or negative.'], [1, 'I accept only positive ones. I have standards.'],
            [0, 'And I never touch zero or go below it.'], [1, 'Fine. I can be negative, zero or positive.'],
            [0, 'My derivative is me!'], [1, 'Mine is ' + tex`\frac1x` + '. A simple, quiet fraction.'],
            [0, 'When x is stuck in an exponent, whom do they call?'], [1, 'Me. And when it is stuck inside me, they call you.'],
            [0, 'So each of us <b>undoes the other</b>.'], [1, 'Because we are <b>mirror images</b>.']
          ]} />`),

        page(html`
          <${Box} kind="pencil">${S('Match each expression with its value. (Our own drill.)', 'وصّل كل تعبير بقيمته. (تدريب من عندنا.)')}
          <${Gap} h=${6} /><${Match} id="m-ln" left=${[tex`\ln1`, tex`\ln e`, tex`\log_{10}1000`, tex`e^{\ln5}`, tex`\ln(e^7)`]} right=${['7', '0', '5', '3', '1']} answer=${[1, 4, 3, 2, 0]} /></${Box}>
          <${Dumb} qa=${A ? [['ينفع أحسب ' + tex`\ln(-3)` + '؟', 'لأ. مفيش أس يخلي e تطلع رقم سالب، فالـ ln متعرّفة للموجب بس.']] : [['Can I calculate ' + tex`\ln(-3)` + '?', 'No. No exponent makes e negative, so ln is defined only for positive numbers.']]} />`),

        page(html`
          <${H1}>${t('Bottom: inside. Top: its derivative', 'تحت اللي جوه، وفوق مشتقته')}</${H1}>
          <${Def}>${X('For x > 0:' + texd`\frac{d}{dx}\ln x=\frac1x\qquad\frac{d}{dx}\ln g(x)=\frac{g'(x)}{g(x)}`, 'لما x موجبة:' + texd`\frac{d}{dx}\ln x=\frac1x\qquad\frac{d}{dx}\ln g(x)=\frac{g'(x)}{g(x)}`)}</${Def}>
          ${ex(t('Proof (course book)', 'الإثبات (الكتاب)'), [t('With ' + tex`y=\ln x` + ', ' + tex`e^y=x` + '. Differentiate both sides:', 'لو ' + tex`y=\ln x` + ' يبقى ' + tex`e^y=x` + '. اشتق الطرفين:'), texd`e^y\frac{dy}{dx}=1`, texd`\frac{dy}{dx}=\frac{1}{e^y}=\frac1x`], true)}
          <svg className="hf-calc6-svg hf-in" viewBox="0 0 320 112" role="img" aria-label="The graphs of ln x and of its derivative 1 over x" dir="ltr"><path className="g" d="M14 62H306M30 108V6" /><path className="c" d=${Array.from({ length: 80 }, (_, i) => { const v = .19 + i * .075; return (i ? 'L' : 'M') + (30 + 43 * v).toFixed(1) + ' ' + (62 - 26 * Math.log(v)).toFixed(1); }).join('')} /><path className="l" d=${Array.from({ length: 78 }, (_, i) => { const v = .48 + i * .072; return (i ? 'L' : 'M') + (30 + 43 * v).toFixed(1) + ' ' + (62 - 26 / v).toFixed(1); }).join('')} /><text x="226" y="14">ln x</text><text x="250" y="80">1/x</text></svg>
          <${P} small=${true}>${X('The slope ' + tex`\frac1x` + ' is large near 0, then smaller, but <b>always positive</b>: ln x always increases.', 'الميل ' + tex`\frac1x` + ' كبير جنب الصفر وبيقل، بس <b>دايمًا موجب</b>: عشان كده ln x دايمًا طالعة.')}</${P}>`, t('Derivatives of logarithms', 'مشتقة اللوغاريتم')),

        page(html`
          <${H2}>${t('Straight from the rule', 'تطبيق مباشر')}</${H2}>
          <${TB} head=${true} cols="1.2fr 1fr" rows=${[[t('function', 'الدالة'), t('derivative', 'المشتقة')], [tex`\ln(x^2+1)` + t(' (section)', ' (السكشن)'), tex`\frac{2x}{x^2+1}`], [tex`\ln(x^3+3x-4)` + t(' (book)', ' (الكتاب)'), tex`\frac{3x^2+3}{x^3+3x-4}`]].map(r => r.map(c => '<span>' + c + '</span>'))} />
          <${H2}>${t('More members of the family', 'بقية العيلة')}</${H2}>
          <${Def}>${X(texd`\frac{d}{dx}\ln|x|=\frac1x\quad(x\ne0)` + texd`\frac{d}{dx}\log_bx=\frac{1}{x\ln b}` + texd`\frac{d}{dx}\log_bg(x)=\frac{g'(x)}{g(x)\ln b}`, texd`\frac{d}{dx}\ln|x|=\frac1x\quad(x\ne0)` + texd`\frac{d}{dx}\log_bx=\frac{1}{x\ln b}` + texd`\frac{d}{dx}\log_bg(x)=\frac{g'(x)}{g(x)\ln b}`)}</${Def}>
          <${Box} kind="watch">${S('In ' + tex`(b^x)'` + ' you <b>multiply</b> by ' + tex`\ln b` + '. In ' + tex`(\log_bx)'` + ' it goes to the <b>bottom</b>.', 'في مشتقة ' + tex`b^x` + ' بتضرب <b>في</b> ' + tex`\ln b` + '. وفي مشتقة ' + tex`\log_bx` + ' بتقسم <b>عليها</b>.')}</${Box}>`),

        page(html`
          <${H1}>${t('Where is the power?', 'الأس فين؟')}</${H1}>
          <${P} small=${true}>${X('<b>On the inside:</b> bring it down first, then differentiate.', '<b>لو على اللي جوه:</b> نزّله الأول، وبعدها اشتق.')}</${P}>
          ${ex(t('Section', 'السكشن'), [texd`y=\ln(3-x)^4=4\ln(3-x)`, texd`y'=\frac{4(-1)}{3-x}=\frac{-4}{3-x}`])}
          ${ex(t('Book (the type of the last finals)', 'الكتاب (نفس شكل آخر الفاينالات)'), [texd`f=\ln(3x+2)^5=5\ln(3x+2)`, texd`f'=5\cdot\frac{3}{3x+2}=\frac{15}{3x+2}`])}
          <${P} small=${true}>${X('<b>On the whole logarithm:</b> use the general power rule.', '<b>لو على الـ ln كلها:</b> استخدم قاعدة القوة العامة.')}</${P}>
          ${ex(t('Lecture: ' + tex`y=[\ln(e^{2x}+1)]^2`, 'المحاضرة: ' + tex`y=[\ln(e^{2x}+1)]^2`), [texd`y'=2\ln(e^{2x}+1)\cdot\frac{1}{e^{2x}+1}\cdot2e^{2x}`, texd`=\frac{4e^{2x}\ln(e^{2x}+1)}{e^{2x}+1}`], true)}`),

        page(html`<${Fig} name="ca-ln-power" head=${t('Inside, or on the whole ln?', 'جوه، ولا على الـ ln كلها؟')} />`),

        page(html`
          <${Box} kind="pencil">${S('What is your first move? <b>D</b>: bring the power down (law IV). <b>P</b>: use the power rule. (Our own drill.)', 'أول حركة إيه؟ الحرف <b>D</b>: نزّل الأس بقانون LIV. والحرف <b>P</b>: استخدم قاعدة القوة. (تدريب من عندنا.)')}
          <${Sort} id="s-pow" bins=${[['D', t('bring it down', 'نزّله')], ['P', t('power rule', 'قاعدة القوة')]]} items=${[[tex`\ln x^3`, 0], [tex`(\ln x)^3`, 1], [tex`\ln(5x+2)^7`, 0], [tex`[\ln(x+4)]^2`, 1], [tex`\ln\sqrt{x+1}`, 0], [tex`\sqrt{\ln x}`, 1]]} /></${Box}>
          <${TB} cols="1fr 1fr" rows=${[[tex`\ln x^3=3\ln x`, tex`y'=\frac3x`], [tex`(\ln x)^3`, tex`y'=\frac{3(\ln x)^2}{x}`]]} />`),

        page(html`${exam(rq('r-ln', [4, 4, 2], /^Thederivativeoff\(x\)=ln\(x\+1\)is$/, /^Thederivativeoff\(x\)=ln\(6x\+1\)is$/, /^Thederivativeoffunctionf\(x\)=lnxis/))}`),

        page(html`
          ${wr('w-25b', t('Written, final 2025/26', 'سؤال مقالي، فاينل 2025/26'), ['Differentiate ' + tex`y=\ln(4x+3)^4` + '.', 'هات مشتقة ' + tex`y=\ln(4x+3)^4` + '.'], [texd`y=4\ln(4x+3)`, texd`y'=4\cdot\frac{4}{4x+3}=\frac{16}{4x+3}`])}
          ${wr('w-24b', t('Written, final 2024/25', 'سؤال مقالي، فاينل 2024/25'), ['Differentiate ' + tex`y=\ln(3x+1)^4` + '.', 'هات مشتقة ' + tex`y=\ln(3x+1)^4` + '.'], [texd`y=4\ln(3x+1)`, texd`y'=4\cdot\frac{3}{3x+1}=\frac{12}{3x+1}`])}
`),
        page(html`
          ${wr('w-mid', t('Written, midterm 2022/23', 'سؤال مقالي، ميدتيرم 2022/23'), ['Differentiate ' + tex`y=\ln x^2` + '.', 'هات مشتقة ' + tex`y=\ln x^2` + '.'], [texd`y=2\ln x\Rightarrow y'=\tfrac2x\quad(x>0)`])}`),

        page(html`
          ${wr('w-23b', t('Written, final 2023/24', 'سؤال مقالي، فاينل 2023/24'), ['Calculate the derivative of ' + texd`y=(3x+1)^2(5x+3)+\ln(2x^3+1)^5`, 'احسب مشتقة الدالة ' + texd`y=(3x+1)^2(5x+3)+\ln(2x^3+1)^5`], [t('<b>First term</b>, product rule:', '<b>الحد الأول</b>، قاعدة الضرب:'), texd`2(3x+1)(3)(5x+3)+5(3x+1)^2`, texd`=(3x+1)[30x+18+15x+5]`, texd`=(3x+1)(45x+23)`, t('<b>Second term</b>, the 5 comes down:', '<b>الحد التاني</b>، الـ 5 بتنزل:'), texd`5\cdot\frac{6x^2}{2x^3+1}=\frac{30x^2}{2x^3+1}`, t('<b>Together:</b>', '<b>الاتنين مع بعض:</b>'), texd`y'=(3x+1)(45x+23)+\frac{30x^2}{2x^3+1}`])}`),

        page(html`
          <${H1}>${t('Four laws that save you work', 'أربع قوانين بيوفّروا عليك')}</${H1}>
          <${P} small=${true}>${X('For positive x and y, and any number b:', 'لما x و y موجبين، و b أي رقم:')}</${P}>
          <${TB} cols="auto 1.8fr 1fr" rows=${[['LI', tex`\ln(xy)=\ln x+\ln y`, t('product: plus', 'الضرب جمع')], ['LII', tex`\ln\frac1x=-\ln x`, t('turned over: minus', 'المقلوب بالسالب')], ['LIII', tex`\ln\frac xy=\ln x-\ln y`, t('quotient: minus', 'القسمة طرح')], ['LIV', tex`\ln x^b=b\ln x`, t('power: comes down', 'الأس بينزل')]]} />
          <${Box} kind="watch">${S('There is <b>no law</b> for ' + tex`\ln(x+y)` + ' and none for ' + tex`(\ln x)(\ln y)` + '. Leave them alone.', '<b>مفيش قانون</b> لـ ' + tex`\ln(x+y)` + ' ولا لـ ' + tex`(\ln x)(\ln y)` + '. سيبهم زي ما هم.')}</${Box}>`, t('Laws of logarithms', 'قوانين اللوغاريتمات')),

        page(html`
          <${H2}>${t('Pack it into one logarithm', 'لِمّها في لوغاريتم واحد')}</${H2}>
          <${OL} items=${A ? ['ابدأ بـ <b>LIV</b> على كل حد: الأرقام تطلع أسس.', 'اللي بـ <b>السالب</b> ينزل المقام <bdi dir="ltr">(LIII)</bdi>.', 'اللي بـ <b>الموجب</b> يطلع البسط <bdi dir="ltr">(LI)</bdi>.'] : ['Use <b>LIV</b> on every term first: the numbers go up as powers.', '<b>Minus</b> terms go to the bottom (LIII).', '<b>Plus</b> terms go to the top (LI).']} />
          ${ex(t('Lecture: ' + tex`5\ln x-\frac12\ln y+3\ln z`, 'المحاضرة: ' + tex`5\ln x-\frac12\ln y+3\ln z`), [texd`\ln x^5-\ln y^{1/2}+\ln z^3`, texd`=\ln\frac{x^5}{y^{1/2}}+\ln z^3`, texd`=\ln\frac{x^5z^3}{y^{1/2}}`], true)}
          <${Talk} who="dev">${X('And why would I want one logarithm?', 'وأنا محتاج لوغاريتم واحد ليه؟')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('To solve an equation. To <b>differentiate</b> you go the other way: unpack it. Next page.', 'عشان تحل معادلة. إنما عشان <b>تشتق</b> هتمشي بالعكس: تفكّها. الصفحة الجاية.')}</${Talk}>`),

        page(html`
          <${H2}>${t('Unpack, then differentiate', 'فكّ، وبعدها اشتق')}</${H2}>
          <${OL} items=${A ? ['فكّ بالقوانين لحد ما كل ln يبقى جواها <b>قوس واحد بسيط</b>.', 'اشتق حد حد بـ ' + tex`\frac{g'}{g}` + '.'] : ['Expand with the laws until each ln has <b>one simple bracket</b>.', 'Differentiate term by term with ' + tex`\frac{g'}{g}` + '.']} />
          ${ex(t('Lecture example', 'مثال المحاضرة'), [texd`y=\ln\frac{\sqrt x(x+1)^2(x+2)^3}{4x+1}`, texd`y=\tfrac12\ln x+2\ln(x+1)`, texd`\quad+3\ln(x+2)-\ln(4x+1)`, texd`y'=\frac{1}{2x}+\frac{2}{x+1}`, texd`\quad+\frac{3}{x+2}-\frac{4}{4x+1}`], true)}
          <${Hand}>${t('No product rule, no quotient rule!', 'لا قاعدة ضرب ولا قاعدة قسمة!')}</${Hand}>`),

        page(html`<${Fig} name="ca-ln-unpack" head=${t('One factor at a time', 'عامل عامل')} />`),

        page(html`
          ${ex(t('Book: ' + tex`f(x)=\ln\frac{x^2\sin x}{2x+1}`, 'الكتاب: ' + tex`f(x)=\ln\frac{x^2\sin x}{2x+1}`), [texd`f=2\ln x+\ln(\sin x)-\ln(2x+1)`, texd`f'=\frac2x+\cot x-\frac{2}{2x+1}`, t('because ' + tex`\frac{\cos x}{\sin x}=\cot x` + '.', 'لأن ' + tex`\frac{\cos x}{\sin x}=\cot x`)], true)}
          ${ex(t('Section 6: ' + tex`y=\ln(x^2e^{-3x})`, 'السكشن 6: ' + tex`y=\ln(x^2e^{-3x})`), [texd`y=2\ln x-3x`, texd`y'=\frac2x-3`])}
          ${ex(t('Section 7: ' + tex`y=\ln\sqrt{\frac{1-x}{1+x}}`, 'السكشن 7: ' + tex`y=\ln\sqrt{\frac{1-x}{1+x}}`), [texd`y=\tfrac12[\ln(1-x)-\ln(1+x)]`, texd`y'=\tfrac12\left(\frac{-1}{1-x}-\frac{1}{1+x}\right)`, texd`=\frac{-1}{1-x^2}`], true)}`),

        page(html`
          ${pq('p-ln', 4, /^Trueorfalse:forallpositivexandy/, /^Thederivativeofy=\(lnx\)4is$/)}
          <${Dumb} qa=${A ? [['في السكشن 7 السبورة وقفت قبل السطر الأخير. ده غلط؟', 'لأ. السطر الأخير مجرد توحيد مقامات للكسرين.'], ['ينفع أستخدم قاعدة القسمة بدل ما أفك؟', 'ينفع وهتوصل لنفس الإجابة، بس هتكتب أكتر وفرصة الغلط أكبر.']] : [['In Section 7 the board stops before the last line. Is that wrong?', 'No. The last line only joins the two fractions into one.'], ['May I use the quotient rule instead of unpacking?', 'Yes, and you get the same answer, but with more writing and more chances for a mistake.']]} />`),

        page(html`
          <${H1}>${t('Logarithmic differentiation', 'التفاضل اللوغاريتمي')}</${H1}>
          <${Def}>${X('Given ' + tex`y=f(x)` + ', take the natural logarithm of both sides, use the logarithmic rules to <b>break up</b> the right side into factors, differentiate each factor, and solve for the derivative.', 'معاك ' + tex`y=f(x)` + '؟ خد ln للطرفين، و<b>فكّ</b> الطرف اليمين بقوانين اللوغاريتمات، واشتق كل جزء، وبعدها هات المشتقة.')}</${Def}>
          <${P} small=${true}>${X('<b>Use it for:</b> a complicated product or quotient, or a <b>variable in the base and in the exponent</b>, such as ' + tex`x^x` + '. There neither the power rule nor the ' + tex`b^x` + ' rule works.', '<b>استخدمه لما:</b> يبقى فيه ضرب وقسمة كتير، أو <b>المتغير في الأساس وفي الأس مع بعض</b> زي ' + tex`x^x` + '. هنا لا قاعدة القوة تنفع ولا قاعدة ' + tex`b^x` + '.')}</${P}>
          <${OL} items=${A ? ['خد ' + tex`\ln` + ' للطرفين.', 'فكّ بالقوانين.', 'اشتق الطرفين. الشمال بيبقى ' + tex`\frac{y'}{y}` + '.', 'اضرب الطرفين في y.', 'حط <b>الدالة الأصلية</b> مكان y.'] : ['Take ' + tex`\ln` + ' of both sides.', 'Expand with the laws.', 'Differentiate both sides. The left side is ' + tex`\frac{y'}{y}` + '.', 'Multiply both sides by y.', 'Replace y by the <b>original function</b>.']} />
          <${Hand} red=${true}>${t('Step 5 is the one people forget.', 'الخطوة الخامسة هي اللي بتتنسي.')}</${Hand}>`, t('Logarithmic differentiation', 'التفاضل اللوغاريتمي')),

        page(html`<${Fig} name="ca-logdiff" head=${t('The five steps at work', 'الخمس خطوات وهي شغالة')} />`),

        page(html`
          ${ex(t('Section 8: ' + tex`y=x^x`, 'السكشن 8: ' + tex`y=x^x`), [texd`\ln y=x\ln x`, texd`\frac{y'}{y}=1\cdot\ln x+x\cdot\frac1x=\ln x+1`, texd`y'=x^x(\ln x+1)`], true)}
          ${ex(t('Lecture: ' + tex`f(x)=\frac{(x-2)^3(x-3)^4}{(x+4)^5}`, 'المحاضرة: ' + tex`f(x)=\frac{(x-2)^3(x-3)^4}{(x+4)^5}`), [texd`\ln f=3\ln(x-2)+4\ln(x-3)`, texd`\quad-5\ln(x+4)`, texd`\frac{f'}{f}=\frac{3}{x-2}+\frac{4}{x-3}-\frac{5}{x+4}`, texd`f'=\frac{(x-2)^3(x-3)^4}{(x+4)^5}\,\cdot`, texd`\left[\frac{3}{x-2}+\frac{4}{x-3}-\frac{5}{x+4}\right]`], true)}`),

        page(html`
          ${ex(t('Section 9: ' + tex`y=\frac{(x+1)^4\sqrt x}{(x-1)^3e^{x^2}}`, 'السكشن 9: ' + tex`y=\frac{(x+1)^4\sqrt x}{(x-1)^3e^{x^2}}`), [texd`\ln y=4\ln(x+1)+\tfrac12\ln x`, texd`\quad-3\ln(x-1)-x^2`, texd`y'=y\left(\frac{4}{x+1}+\frac{1}{2x}\right.`, texd`\quad\left.-\frac{3}{x-1}-2x\right)`, t('and y is the function above.', 'والـ y هي الدالة اللي فوق.')], true)}
          ${ex(t(tex`x^x` + ' in the bottom (2017/18 and 2018/19)', 'لو ' + tex`x^x` + ' في المقام (2017/18 و 2018/19)'), [texd`\ln\frac{1}{x^x}=-x\ln x`, texd`(-x\ln x)'=-(\ln x+1)=-\ln x-1`], true)}
          <${Hand} red=${true}>${t('Both terms take the minus sign!', 'السالب بيدخل على الحدين!')}</${Hand}>`),

        page(html`
          ${ex(t('Book: ' + tex`y=(2x^4+1)^{\tan x}`, 'الكتاب: ' + tex`y=(2x^4+1)^{\tan x}`), [texd`\ln y=\tan x\cdot\ln(2x^4+1)`, texd`\frac{y'}{y}=\sec^2x\,\ln(2x^4+1)`, texd`\quad+\frac{8x^3}{2x^4+1}\tan x`, texd`y'=(2x^4+1)^{\tan x}\,\cdot`, texd`\left[\sec^2x\ln(2x^4+1)+\frac{8x^3\tan x}{2x^4+1}\right]`], true)}
          <${H2}>${X('Why ' + tex`\frac{f'}{f}` + ' is interesting', 'ليه ' + tex`\frac{f'}{f}` + ' مهمة؟')}</${H2}>
          <${P} small=${true}>${X('It is the rate of change <b>as a portion of the current value</b>, and it equals ' + tex`\frac{d}{dt}\ln f(t)` + '. If it is 0.01, a price rises by about <b>1 percent per day</b>.', 'دي معدل التغير <b>كنسبة من القيمة الحالية</b>، وهي نفسها ' + tex`\frac{d}{dt}\ln f(t)` + '. لو طلعت 0.01 يبقى السعر بيزيد حوالي <b>1 في المية في اليوم</b>.')}</${P}>
          <${P} small=${true}>${X('On a logarithmic plot, 50 to 100 and 100 to 200 take the same space: both differences are ' + tex`\ln2` + '.', 'وعلى الرسم اللوغاريتمي، المسافة من 50 لـ 100 قد المسافة من 100 لـ 200، لأن الفرقين ' + tex`\ln2` + '.')}</${P}>`),

        page(html`
          ${wr('w-18a', t('Written, final 2018/19', 'سؤال مقالي، فاينل 2018/19'), ['Use logarithmic differentiation: ' + texd`f(x)=\frac{x^7(x^2+4)^5}{x^x}`, 'استخدم التفاضل اللوغاريتمي:' + texd`f(x)=\frac{x^7(x^2+4)^5}{x^x}`], [t('<b>1.</b> Take ln and expand:', '<b>أولًا:</b> خد ln وفكّ:'), texd`\ln f=7\ln x+5\ln(x^2+4)-x\ln x`, t('<b>2.</b> Differentiate:', '<b>ثانيًا:</b> اشتق:'), texd`\frac{f'}{f}=\frac7x+\frac{10x}{x^2+4}-(\ln x+1)`, t('<b>3.</b> Multiply by f:', '<b>ثالثًا:</b> اضرب في الدالة:'), texd`f'=\frac{x^7(x^2+4)^5}{x^x}\,\cdot`, texd`\left[\frac7x+\frac{10x}{x^2+4}-\ln x-1\right]`])}`),

        page(html`
          ${wr('w-18c', t('Written, final 2018/19', 'سؤال مقالي، فاينل 2018/19'), ['Find ' + tex`y'` + ': ' + texd`y=\frac{x^{10}(x+1)^5}{\sin(x)}`, 'هات ' + tex`y'` + ':' + texd`y=\frac{x^{10}(x+1)^5}{\sin(x)}`], [texd`\ln y=10\ln x+5\ln(x+1)-\ln(\sin x)`, t('The last term gives ' + tex`\frac{\cos x}{\sin x}=\cot x` + ':', 'آخر حد بيدّي ' + tex`\frac{\cos x}{\sin x}=\cot x`), texd`\frac{y'}{y}=\frac{10}{x}+\frac{5}{x+1}-\cot x`, texd`y'=\frac{x^{10}(x+1)^5}{\sin x}\,\cdot`, texd`\left[\frac{10}{x}+\frac{5}{x+1}-\cot x\right]`])}
          <${Hand}>${t('The quotient rule gives the same result, more slowly.', 'قاعدة القسمة بتدّي نفس الناتج، بس أبطأ.')}</${Hand}>`),

        page(html`
          ${wr('w-17a', t('Written, final 2017/18', 'سؤال مقالي، فاينل 2017/18'), ['Differentiate ' + texd`y=\frac{x^3(x^2+4)^2}{x^x}`, 'هات مشتقة الدالة' + texd`y=\frac{x^3(x^2+4)^2}{x^x}`], [texd`\ln y=3\ln x+2\ln(x^2+4)-x\ln x`, texd`\frac{y'}{y}=\frac3x+\frac{4x}{x^2+4}-(\ln x+1)`, texd`y'=\frac{x^3(x^2+4)^2}{x^x}\,\cdot`, texd`\left[\frac3x+\frac{4x}{x^2+4}-\ln x-1\right]`])}
          <${Hand}>${t('The same question as 2018/19, with new numbers.', 'نفس سؤال 2018/19 بأرقام تانية.')}</${Hand}>`),

        page(html`
          ${wr('w-17b', t('Written, final 2017/18', 'سؤال مقالي، فاينل 2017/18'), ['Differentiate ' + texd`f(x)=x^x+e^{x-x^3}-\ln(\ln(3x))`, 'هات مشتقة الدالة' + texd`f(x)=x^x+e^{x-x^3}-\ln(\ln(3x))`], [t('<b>First:</b> logarithmic differentiation.', '<b>الحد الأول:</b> تفاضل لوغاريتمي.'), texd`(x^x)'=x^x(\ln x+1)`, t('<b>Second:</b> chain rule.', '<b>الحد التاني:</b> قاعدة السلسلة.'), texd`(e^{x-x^3})'=(1-3x^2)e^{x-x^3}`, t('<b>Third:</b> ' + tex`\frac{g'}{g}` + ' with ' + tex`g=\ln(3x)` + ', ' + tex`g'=\frac{3}{3x}=\frac1x` + '.', '<b>الحد التالت:</b> ' + tex`\frac{g'}{g}` + ' والـ ' + tex`g=\ln(3x)` + ' مشتقتها ' + tex`\frac{3}{3x}=\frac1x`), texd`(\ln(\ln 3x))'=\frac{1}{x\ln(3x)}`, t('<b>Together:</b>', '<b>مع بعض:</b>'), texd`f'=x^x(\ln x+1)+(1-3x^2)e^{x-x^3}`, texd`\quad-\frac{1}{x\ln(3x)}`])}`),

        page(html`
          <${H1}>${t('Peaks and valleys', 'القمم والقيعان')}</${H1}>
          <${OL} items=${A ? ['هات ' + tex`f'` + ' و<b>خد ' + tex`e^x` + ' عامل مشترك</b>.', 'حل ' + tex`f'=0` + '، وافتكر إن ' + tex`e^x\ne0` + '.', 'عظمى ولا صغرى؟ من إشارة ' + tex`f'` + ' أو من ' + tex`f''` + ': سالبة يعني <b>عظمى</b>، وموجبة يعني <b>صغرى</b>.', 'عوّض بـ x في الدالة <b>الأصلية</b> عشان تجيب y.'] : ['Find ' + tex`f'` + ' and <b>factor out ' + tex`e^x` + '</b>.', 'Set ' + tex`f'=0` + '; remember ' + tex`e^x\ne0` + '.', 'Max or min? Use the sign of ' + tex`f'` + ', or ' + tex`f''` + ': negative = <b>maximum</b>, positive = <b>minimum</b>.', 'Put x in the <b>original</b> f to get y.']} />
          ${ex(t('Lecture 1 (also First rev, Example 1.4)', 'المحاضرة 1 (وكمان First rev، مثال 1.4)'), [texd`f(x)=-1+(x-1)^2e^x`, texd`f'=e^x\cdot2(x-1)+(x-1)^2e^x`, texd`=e^x(x-1)[2+(x-1)]`, texd`=e^x(x-1)(x+1)`, t('So ' + tex`f'=0` + ' at x = 1 and x = −1.', 'يبقى ' + tex`f'=0` + ' عند 1 وعند <bdi dir="ltr">−1</bdi>.')], true)}`, t('Maximum and minimum', 'العظمى والصغرى')),

        page(html`
          <${H2}>${t('Now the points', 'دلوقتي النقط')}</${H2}>
          ${ex(t('y from the original f', 'الـ y من الدالة الأصلية'), [texd`f(-1)=-1+(-2)^2e^{-1}`, texd`=-1+\tfrac4e\approx0.472`, texd`f(1)=-1+0\cdot e=-1`], true)}
          <${TB} head=${true} cols="1.2fr 1fr 1fr 1fr" rows=${[['x', tex`x<-1`, tex`-1<x<1`, tex`x>1`], [tex`f'`, '+', '−', '+'], ['f', t('rises', 'طالعة'), t('falls', 'نازلة'), t('rises', 'طالعة')]]} />
          <${P} small=${true}>${X('+ to − is a peak, − to + is a valley: <b>relative maximum (−1, 0.472)</b>, <b>relative minimum (1, −1)</b>.', 'من موجب لسالب قمة، ومن سالب لموجب قاع: <b>عظمى محلية <bdi dir="ltr">(−1, 0.472)</bdi></b> و <b>صغرى محلية <bdi dir="ltr">(1, −1)</bdi></b>.')}</${P}>
          <${P} small=${true}>${X('The lecture\'s figure: the curve comes from near y = −1 on the left, rises to the maximum, passes through (0, 0), falls to the minimum, then rises fast.', 'رسمة المحاضرة: المنحنى جاي من الشمال من عند <bdi dir="ltr">y = −1</bdi> تقريبًا، بيطلع للعظمى، ويعدّي على <bdi dir="ltr">(0, 0)</bdi>، وينزل للصغرى، وبعدها يطلع بسرعة.')}</${P}>
          <${Box} kind="watch">${S('Put x back in <b>f</b>, not in ' + tex`f'` + '. In ' + tex`f'` + ' you always get 0.', 'عوّض في <b>الدالة الأصلية</b> مش في المشتقة. في المشتقة هيطلع لك صفر دايمًا.')}</${Box}>`),

        page(html`<${Fig} name="ca-hilltop" head=${t('Walk over the hill', 'امشي على المنحنى')} />`),

        page(html`
          <${H2}>${t('The same method with ln', 'نفس الطريقة مع ln')}</${H2}>
          ${ex(t('Lecture 2: ' + tex`f(x)=\frac{\ln x+1}{x}` + ', x > 0', 'المحاضرة 2: ' + tex`f(x)=\frac{\ln x+1}{x}` + ' لما x موجبة'), [texd`f'=\frac{x\cdot\frac1x-(\ln x+1)}{x^2}=-\frac{\ln x}{x^2}`, texd`\ln x=0\Rightarrow x=e^0=1`], true)}
          ${ex(t('Second derivative test', 'اختبار المشتقة التانية'), [texd`f''=\frac{-x+2x\ln x}{x^4}=\frac{-1+2\ln x}{x^3}`, texd`f''(1)=\frac{-1+0}{1}=-1`, t('Negative, so concave down: a <b>relative maximum</b>.', 'سالبة، يعني التقعر لأسفل: <b>عظمى محلية</b>.'), texd`f(1)=\frac{0+1}{1}=1`, t('The point is <b>(1, 1)</b>.', 'النقطة هي <b><bdi dir="ltr">(1, 1)</bdi></b>.')], true)}`),

        page(html`
          <${H1}>${t('An equation with a derivative in it', 'معادلة جواها مشتقة')}</${H1}>
          <${Def}>${X('<b>Differential equation:</b> generally speaking, an equation that contains a derivative. The one to know, in <b>both directions</b>:' + texd`y'=ky\iff y=Ce^{kx}` + 'for some constant C.', 'الـ <b>differential equation</b>: معادلة جواها مشتقة. وأهم واحدة شغالة <b>في الاتجاهين</b>:' + texd`y'=ky\iff y=Ce^{kx}` + 'والـ C رقم ثابت.')}</${Def}>
          ${ex(t('Lecture 1: all solutions of ' + tex`y'=\frac13y`, 'المحاضرة 1: كل حلول ' + tex`y'=\frac13y`), [texd`k=\tfrac13\Rightarrow y=Ce^{\frac13x}`, t('C is any constant.', 'والـ C أي ثابت.')])}
          ${ex(t('Lecture 2: ' + tex`y'=3y` + ' and ' + tex`f(0)=\frac12`, 'المحاضرة 2: ' + tex`y'=3y` + ' و ' + tex`f(0)=\frac12`), [texd`f(x)=Ce^{3x}`, texd`\tfrac12=f(0)=Ce^0=C`, texd`f(x)=\tfrac12e^{3x}`], true)}`, t('The equation y′ = ky', 'المعادلة y′ = ky')),

        page(html`${exam(mq('q-ivp', /^Determinethefunctiony=f\(x\)/), fromLec)}
          <${Hand}>${t('C is the value at 0, because e⁰ = 1.', 'الـ C هي القيمة عند الصفر، لأن e أس صفر بـ 1.')}</${Hand}>`),

        page(html`
          <${H1}>${t('Growth and decay', 'النمو والاضمحلال')}</${H1}>
          <${Def}>${X('<b>Exponential growth:</b> at every instant the <b>rate of increase</b> is <b>proportional to the amount</b> at that instant. Example: ' + tex`P(t)=3e^{4t}` + '.', 'الـ <b>exponential growth</b>: في كل لحظة <b>معدل الزيادة</b> بيتناسب مع <b>الكمية الموجودة</b> في اللحظة دي. زي ' + tex`P(t)=3e^{4t}` + '.')}</${Def}>
          <${Def}>${X('<b>Exponential decay:</b> the same with the <b>rate of decrease</b>. Example: ' + tex`P(t)=3e^{-4t}` + '. Growth: k > 0. Decay: k < 0.', 'الـ <b>exponential decay</b>: نفس الكلام بس <b>معدل النقصان</b>. زي ' + tex`P(t)=3e^{-4t}` + '. النمو الـ k موجبة، والاضمحلال الـ k سالبة.')}</${Def}>
          <${OL} items=${A ? ['اكتب ' + tex`P(t)=P_0e^{kt}` + '، وأول تاريخ هو ' + tex`t=0` + '.', 'لو <b>k مجهولة</b>: المعلومة التانية و ' + tex`\ln` + '.', '<b>كام؟</b> عوّض بـ t.', '<b>إمتى؟</b> عوّض بـ P، واقسم على ' + tex`P_0` + '، وخد ' + tex`\ln` + '.', '<b>بسرعة قد إيه؟</b> استخدم ' + tex`P'=kP` + '.'] : ['Write ' + tex`P(t)=P_0e^{kt}` + ', with ' + tex`t=0` + ' at the first date.', '<b>k unknown?</b> Use the second piece of data and ' + tex`\ln` + '.', '<b>How much?</b> Put t.', '<b>When?</b> Put P, divide by ' + tex`P_0` + ', take ' + tex`\ln` + '.', '<b>How fast?</b> Use ' + tex`P'=kP` + '.']} />
          <${TB} cols="1fr 1fr" rows=${[[t('time to double (growth)', 'وقت التضاعف (نمو)'), tex`\frac{\ln2}{k}`], [t('half-life (decay, k < 0)', 'الـ half-life (اضمحلال)'), tex`\frac{\ln0.5}{k}`]]} />`, t('Growth and decay', 'النمو والاضمحلال')),

        page(html`
          <${H2}>${t('The quinine dose (lecture)', 'جرعة الـ quinine (المحاضرة)')}</${H2}>
          <${P} small=${true}>${X('50 mg are given; ' + tex`Q'(t)=-0.06\,Q(t)` + ', t in hours.', 'المريض أخد 50 مللي، و ' + tex`Q'(t)=-0.06\,Q(t)` + ' والوقت بالساعات.')}</${P}>
          ${ex(t('(a) Formula, (b) after 24 hours', 'المطلوب (a) المعادلة، و (b) بعد 24 ساعة'), [texd`Q(t)=50e^{-0.06t}`, texd`Q(24)=50e^{-1.44}\approx11.8\text{ mg}`], true)}
          ${ex(t('(c) When does it reach 10 mg?', 'المطلوب (c) هتوصل 10 مللي إمتى؟'), [texd`10=50e^{-0.06t}\Rightarrow0.2=e^{-0.06t}`, texd`t=\frac{\ln0.2}{-0.06}\approx26.8\text{ hours}`], true)}
          ${ex(t('(d) Half-life: the time to reach 25 mg', 'المطلوب (d) الـ half-life: وقت الوصول لـ 25'), [texd`25=50e^{-0.06t}`, texd`t=\frac{\ln0.5}{-0.06}\approx11.55\text{ hours}`], true)}
          <${P} small=${true}>${X('‡ The slide writes 11.5; to one decimal it is 11.6.', '‡ السلايد كاتبة 11.5، والتقريب الأدق 11.6.')}</${P}>`),

        page(html`<${Fig} name="ca-halflife" head=${t('One fades, one grows', 'واحدة بتقل وواحدة بتزيد')} />`),

        page(html`
          ${wr('w-pop', t('Written, final 2017/18 (and lecture)', 'سؤال مقالي، فاينل 2017/18 (والمحاضرة)'), ['The world\'s population was 5.51 billion on January 1, 1993 and 5.88 billion on January 1, 1998. It grows at a rate proportional to the population. In what year will it reach 7 billion?', 'سكان العالم كانوا 5.51 مليار في أول يناير 1993، و 5.88 مليار في أول يناير 1998. معدل الزيادة متناسب مع عدد السكان. هيوصلوا 7 مليار سنة كام؟'], [t('Take t = 0 in 1993, so t = 5 in 1998.', 'خد 1993 هي الصفر، يبقى 1998 هي 5.'), texd`5.88=5.51e^{5k}`, texd`k=\tfrac15\ln\frac{5.88}{5.51}\approx0.013`, texd`7=5.51e^{0.013t}`, texd`t=\frac{1}{0.013}\ln\frac{7}{5.51}\approx18.4`, t('18.4 years after 1993: during <b>2011</b>.', 'يعني بعد 1993 بـ 18.4 سنة: خلال سنة <b>2011</b>.')])}
          <${P} small=${true}>${X('‡ The slide rounds in the middle and writes 18.36. Same year.', '‡ السلايد قرّبت في النص وكتبت 18.36. ونفس السنة.')}</${P}>`),

        page(html`
          <${H2}>${t('Radium (lecture)', 'الراديوم (المحاضرة)')}</${H2}>
          <${P} small=${true}>${X(tex`P'(t)=-0.00043\,P(t)` + '. Its weight when it disintegrates at 0.004 grams per year:', 'المعادلة ' + tex`P'(t)=-0.00043\,P(t)` + '. وزنه كام لما يبقى بيتحلل بمعدل 0.004 جرام في السنة؟')}</${P}>
          ${ex(null, [texd`-0.004=-0.00043\,P(t)`, texd`P(t)\approx9.3\text{ grams}`], true)}
          <${P} small=${true}>${X('<b>Half-lives:</b> start with 12 grams, one half-life is 1612 years.', '<b>الـ half-life:</b> بدأنا بـ 12 جرام، والنص بيروح كل 1612 سنة.')}</${P}>
          <${TB} head=${true} cols="1fr 1fr" rows=${[[t('years', 'السنين'), t('grams left', 'الباقي بالجرام')], ['0', '12'], ['1612', tex`\frac{12}{2}=6`], ['3224', tex`\frac62=3`]]} />
          <${Box} kind="watch">${S('After two half-lives a <b>quarter</b> remains, not zero. And a question about the <b>rate</b> needs only ' + tex`P'=kP` + ', no e.', 'بعد فترتين بيفضل <b>الربع</b>، مش صفر. وسؤال <b>المعدل</b> محتاج ' + tex`P'=kP` + ' بس، من غير e.')}</${Box}>
          <${P} small=${true}>${X('Only the last page of this example is in the file.', 'الملف فيه آخر صفحة من المثال ده بس.')}</${P}>`),

        page(html`
          ${wr('w-ins1', t('Written, final 2018/19', 'سؤال مقالي، فاينل 2018/19'), ['An insect population: ' + tex`P'(t)=0.01P(t)` + ', ' + tex`P(0)=300` + ', t in days. a) Find P in terms of t. b) When is it 1200? c) When does it double?', 'عدد حشرات: ' + tex`P'(t)=0.01P(t)` + ' و ' + tex`P(0)=300` + ' والوقت بالأيام. هات (a) المعادلة، و (b) إمتى يبقى 1200، و (c) إمتى يتضاعف.'], [t('<b>a)</b> The form ' + tex`P_0e^{kt}` + ':', '<b>المطلوب (a)</b> على شكل ' + tex`P_0e^{kt}`), texd`P(t)=300e^{0.01t}`, t('<b>b)</b> Put P = 1200:', '<b>المطلوب (b)</b> عوّض بـ 1200:'), texd`300e^{0.01t}=1200\Rightarrow e^{0.01t}=4`, texd`t=100\ln4\approx138.6\text{ days}`, t('<b>c)</b> Double is 600:', '<b>المطلوب (c)</b> الضعف 600:'), texd`e^{0.01t}=2`, texd`t=100\ln2\approx69.3\text{ days}`])}`),

        page(html`
          ${wr('w-ins2', t('Written, final 2018/19', 'سؤال مقالي، فاينل 2018/19'), ['The same insects: d) How fast is the population growing when it reaches 600? e) What is the average population on [0, 4]?', 'نفس الحشرات: (d) بتزيد بسرعة قد إيه لما توصل 600؟ و (e) متوسط العدد في الفترة <bdi dir="ltr">[0, 4]</bdi> كام؟'], [t('<b>d)</b> Straight from the equation:', '<b>المطلوب (d)</b> من المعادلة على طول:'), texd`P'=0.01\cdot600=6\text{ per day}`, t('<b>e)</b> Average = ' + tex`\frac{1}{b-a}\int_a^bP\,dt` + ' ‡', '<b>المطلوب (e)</b> المتوسط هو ' + tex`\frac{1}{b-a}\int_a^bP\,dt` + ' ‡'), texd`\frac14\int_0^4300e^{0.01t}\,dt`, texd`=\frac14\cdot\frac{300}{0.01}\left[e^{0.01t}\right]_0^4`, texd`=7500(e^{0.04}-1)\approx306.1`])}
          <${P} small=${true}>${X('Another one like d): ' + tex`P'=0.02P` + ' at P = 800 gives ' + tex`0.02\cdot800=16` + '. The integral of e is in Lecture 7.', 'مثال زي (d): لو ' + tex`P'=0.02P` + ' والعدد 800 يبقى ' + tex`0.02\cdot800=16` + '. وتكامل الـ e في محاضرة 7.')}</${P}>`),

        page(html`${exam(rq('r-s3a', [2, 1], /^Findthederivativeofy=x−lnx\+1\.$/, /^Findthederivativeofy=logx−lnx/), fromSheet3)}`, t('Sheets 3 and 1', 'شيت 3 وشيت 1')),
        page(html`${exam(rq('r-s3b', [1, 4], /^Findthederivativeofy=2x−3ex−4x\.$/, /^Findthederivativeofy=xlnx\.$/), t('From Sheets 3 and 1', 'من شيت 3 وشيت 1'))}`),
        page(html`${exam(rq('r-s3c', [2, 4, 2], /^Findthederivativeofy=3x2x\.$/, /^Findthederivativeofy=exx3\.$/, /^Findthederivativeofy=x2lnx\.$/), fromSheet3)}`),

        page(html`
          <${H1}>${t('Sheet 3, solved', 'حل شيت 3')}</${H1}>
          ${ex('<bdi dir="ltr">t) </bdi>' + tex`y=\log x-\ln x+\log_5x`, [texd`y'=\frac{1}{x\ln10}-\frac1x+\frac{1}{x\ln5}`, t('Three bases: 10, e and 5.', 'تلات أساسات: 10 و e و 5.')], true)}
          ${ex('<bdi dir="ltr">x) </bdi>' + tex`y=x-\ln x+1`, [texd`y'=1-\frac1x`])}
          ${ex('<bdi dir="ltr">y) </bdi>' + tex`y=2^x-3e^x-4^x`, [texd`y'=2^x\ln2-3e^x-4^x\ln4`])}
          ${ex('<bdi dir="ltr">z) </bdi>' + tex`y=5\times9^x-4\times5^x+\frac{7^x}{\ln7}`, [texd`y'=5\cdot9^x\ln9-4\cdot5^x\ln5+7^x`, t('In the last term ln 7 cancels.', 'في آخر حد الـ ln 7 بتتشطب.')], true)}`),

        page(html`
          <${H2}>${t('Sheet 3: quotients', 'شيت 3: القسمة')}</${H2}>
          ${ex('<bdi dir="ltr">l) </bdi>' + tex`y=\frac{x^2}{\ln x}`, [texd`y'=\frac{2x\ln x-x^2\cdot\frac1x}{(\ln x)^2}=\frac{x(2\ln x-1)}{(\ln x)^2}`], true)}
          ${ex('<bdi dir="ltr">m) </bdi>' + tex`y=\frac{3^x}{2^x}=\left(\frac32\right)^x`, [texd`y'=\left(\tfrac32\right)^x\ln\tfrac32`, t('Law (vi) first. The quotient rule gives the same: ' + tex`\frac{3^x(\ln3-\ln2)}{2^x}`, 'القانون السادس الأول. وقاعدة القسمة بتدّي نفس الناتج: ' + tex`\frac{3^x(\ln3-\ln2)}{2^x}`)], true)}
          ${ex('<bdi dir="ltr">n) </bdi>' + tex`y=\frac{e^x}{x^3}`, [texd`y'=\frac{e^xx^3-e^x\cdot3x^2}{x^6}`, texd`=\frac{x^2e^x(x-3)}{x^6}=\frac{e^x(x-3)}{x^4}`], true)}`),

        page(html`
          <${H2}>${t('Sheet 3: products inside quotients', 'شيت 3: ضرب جوه قسمة')}</${H2}>
          ${ex('<bdi dir="ltr">t) </bdi>' + tex`y=\frac{x\ln x}{1-x^2}` + t(' (also Sheet 1)', ' (وكمان شيت 1)'), [t('Top: ' + tex`(x\ln x)'=\ln x+1` + '.', 'مشتقة البسط: ' + tex`(x\ln x)'=\ln x+1`), texd`y'=\frac{(\ln x+1)(1-x^2)+2x^2\ln x}{(1-x^2)^2}`, texd`=\frac{(1+x^2)\ln x+1-x^2}{(1-x^2)^2}`], true)}
          ${ex('<bdi dir="ltr">u) </bdi>' + tex`y=\frac{x^2\ln x}{1-\arctan x}`, [t('Top: ' + tex`2x\ln x+x` + '. Bottom: ' + tex`-\frac{1}{1+x^2}` + '.', 'مشتقة البسط ' + tex`2x\ln x+x` + '، والمقام ' + tex`-\frac{1}{1+x^2}`), texd`y'=\frac{(2x\ln x+x)(1-\arctan x)}{(1-\arctan x)^2}`, texd`\quad+\frac{x^2\ln x}{(1+x^2)(1-\arctan x)^2}`], true)}`),

        page(html`
          <${H2}>${t('Sheet 1, solved', 'حل شيت 1')}</${H2}>
          ${ex('<bdi dir="ltr">a) </bdi>' + tex`y=x\ln x`, [texd`y'=1\cdot\ln x+x\cdot\frac1x=\ln x+1`], true)}
          ${ex('<bdi dir="ltr">b) </bdi>' + tex`y=x^5e^x`, [texd`y'=5x^4e^x+x^5e^x`, texd`=x^4e^x(x+5)`])}
          ${ex('<bdi dir="ltr">j) </bdi>' + tex`y=\ln(1+2x)` + t(', three derivatives', '، تلات مشتقات'), [texd`y'=\frac{2}{1+2x}=2(1+2x)^{-1}`, texd`y''=-4(1+2x)^{-2}=\frac{-4}{(1+2x)^2}`, texd`y'''=16(1+2x)^{-3}=\frac{16}{(1+2x)^3}`], true)}
          <${Hand}>${t('Each time: times the power, times 2.', 'كل مرة: اضرب في الأس، وفي 2.')}</${Hand}>`),

        page(html`
          <${H1}>${t('The safety net ‡', 'احتياطي ‡')}</${H1}>
          <${P} small=${true}>${X('<b>L\'Hospital\'s rule</b> is in no lecture file. It came once, in the 2017/18 final. ‡', 'قاعدة <b>L\'Hospital</b> مش في أي محاضرة. جت مرة واحدة في فاينل <bdi dir="ltr">2017/18</bdi>. ‡')}</${P}>
          <${Def}>${X('If ' + tex`\frac{f(x)}{g(x)}` + ' gives ' + tex`\frac00` + ' or ' + tex`\frac{\infty}{\infty}` + ' at a, then' + texd`\lim_{x\to a}\frac{f(x)}{g(x)}=\lim_{x\to a}\frac{f'(x)}{g'(x)}` + 'when the second limit exists. ‡', 'لو ' + tex`\frac{f(x)}{g(x)}` + ' طلعت ' + tex`\frac00` + ' أو ' + tex`\frac{\infty}{\infty}` + ' عند a، يبقى:' + texd`\lim_{x\to a}\frac{f(x)}{g(x)}=\lim_{x\to a}\frac{f'(x)}{g'(x)}` + 'بشرط إن الـ limit التانية موجودة. ‡')}</${Def}>
          ${ex(t('Used twice, ' + tex`\frac00` + ' both times ‡', 'استخدمناها مرتين، والاتنين ' + tex`\frac00` + ' ‡'), [texd`\lim_{x\to0}\frac{e^x-1-x}{x^2}=\lim_{x\to0}\frac{e^x-1}{2x}`, texd`=\lim_{x\to0}\frac{e^x}{2}=\frac12`], true)}
          <${Box} kind="watch">${S('Differentiate top and bottom <b>separately</b>. It is not the quotient rule. For ' + tex`\infty-\infty` + ', join the fractions first. ‡', 'اشتق البسط <b>لوحده</b> والمقام <b>لوحده</b>. دي مش قاعدة القسمة. ولو الشكل ' + tex`\infty-\infty` + ' وحّد المقامات الأول. ‡')}</${Box}>`, t('L\'Hospital\'s rule ‡', 'قاعدة L\'Hospital ‡')),

        page(html`
          ${wr('w-lh', t('Written, final 2017/18', 'سؤال مقالي، فاينل 2017/18'), ['By using L\'Hospital\'s Rule find ' + texd`\lim_{x\to0}\left(\frac1x-\frac{1}{e^x-1}\right)`, 'استخدم قاعدة L\'Hospital وهات:' + texd`\lim_{x\to0}\left(\frac1x-\frac{1}{e^x-1}\right)`], [t('The form is ' + tex`\infty-\infty` + ': make one fraction.', 'الشكل ' + tex`\infty-\infty` + '، فخليها كسر واحد:'), texd`\frac{e^x-1-x}{x(e^x-1)}`, t('Now ' + tex`\frac00` + '. Top and bottom separately: ‡', 'بقت ' + tex`\frac00` + '. اشتق فوق لوحده وتحت لوحده: ‡'), texd`\lim_{x\to0}\frac{e^x-1}{(e^x-1)+xe^x}`, t('Still ' + tex`\frac00` + ', once more:', 'لسه ' + tex`\frac00` + '، مرة كمان:'), texd`\lim_{x\to0}\frac{e^x}{e^x+e^x+xe^x}`, texd`=\frac{1}{1+1+0}=\frac12`])}`),

        page(html`
          <${Bullets} items=${A ? [
            'الـ x في الأس؟ <b>مفيش قاعدة قوة</b>.', 'مشتقات الـ e: ' + tex`(e^g)'=e^g\,g'` + '، ومع أساس تاني اضرب في ' + tex`\ln b` + '.', 'مشتقة الـ ln: ' + tex`(\ln g)'=\frac{g'}{g}` + '، ومع أساس تاني اقسم على ' + tex`\ln b` + '.', 'الأس جوه الـ ln <b>بينزل</b>. ولو على الـ ln كلها <b>قاعدة القوة</b>.', 'الضرب جمع والقسمة طرح، ومفيش قانون لـ ' + tex`\ln(x+y)` + '.', 'لو ' + tex`x^x` + ' أو كسر كبير: خد ln، فكّ، اشتق، اضرب في y. ' + tex`(x^x)'=x^x(\ln x+1)` + '.', 'الـ ' + tex`e^x` + ' <b>عمرها ما تبقى صفر</b>: ارمي العامل ده.', 'المعادلة ' + tex`P'=kP` + ' حلها ' + tex`P=P_0e^{kt}` + '.', 'سؤال إمتى؟ ' + tex`t=\frac1k\ln\frac{P}{P_0}` + '. وسؤال بسرعة قد إيه؟ عوّض في ' + tex`P'=kP` + '.'
          ] : [
            'x in the exponent? <b>No power rule.</b>', tex`(e^g)'=e^g\,g'` + '; another base: times ' + tex`\ln b` + '.', tex`(\ln g)'=\frac{g'}{g}` + '; another base: ' + tex`\ln b` + ' in the bottom.', 'A power inside ln <b>comes down</b>. On the whole ln: <b>power rule</b>.', 'Product: plus. Quotient: minus. Nothing for ' + tex`\ln(x+y)` + '.', tex`x^x` + ' or a big fraction: ln, expand, differentiate, times y. ' + tex`(x^x)'=x^x(\ln x+1)` + '.', tex`e^x` + ' is <b>never zero</b>: drop that factor.', tex`P'=kP` + ' gives ' + tex`P=P_0e^{kt}` + '.', 'When? ' + tex`t=\frac1k\ln\frac{P}{P_0}` + '. How fast? Put P in ' + tex`P'=kP` + '.'
          ]} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('e and ln work for you now', 'الـ e والـ ln بقوا في صفك')}</${H1}>
            <${P}>${t('Copy and multiply for e. Derivative over inside for ln.', 'انقل واضرب. واللي جوه تحت، ومشتقته فوق.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [6], t: Date.now() } }}>${t('Take the Lecture 6 quiz', 'حل كويز المحاضرة 6')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 6, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 6, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
