// Head First chapter for Calculus Lecture 8 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Applications of Integration: area (dx and dy), curves that cross, distance and velocity, cross-sections, disks, washers, other lines of rotation, shells,
// the 8 book exercises, arc length, surface of revolution ‡. Every fact, example and number comes from the lecture's notes; analogies and drills marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.calc = H.chapters.calc || {};
  const { html, T } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-calc8')) {
    const s = document.createElement('style'); s.id = 'hf-css-calc8';
    s.textContent = `
.hfb .hfp math.tml-display{ margin:.28em 0; overflow:hidden; } .hfb .hfp .mw-d{ margin:.2em 0; line-height:1.9; }
.hfb .hfp math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.32em; } .hfb .hfp .hf-mcq math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.16em; } .hfb .hfp .hf-calc8-rp .w math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.1em; }
.hfb .hf-calc8-ex{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 10px 6px; background:var(--paper); }
.hfb .hf-calc8-ex.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 26%, transparent); }
.hfb .hf-calc8-ex > b.t{ display:block; font:800 13.5px/1.25 var(--body); color:var(--hf-k); margin-bottom:2px; }
.hfb .hf-calc8-ex > p{ margin:0; font-size:14px; line-height:1.4; color:var(--ink); } .hf-ar .hf-calc8-ex > p, .hf-ar .hf-calc8-ex > b.t{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-calc8-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-calc8-tb > span{ padding:4px 8px; font-size:13.8px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; display:flex; align-items:center; }
.hfb .hf-calc8-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-calc8-tb > span.k{ background:var(--hf-grey); font-weight:600; }
.hf-ar .hf-calc8-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-calc8-ol{ display:grid; gap:4px; margin:0; padding:0; list-style:none; counter-reset:c8; }
.hfb .hf-calc8-ol li{ position:relative; padding-left:26px; font-size:14px; line-height:1.38; color:var(--ink); counter-increment:c8; }
.hfb .hf-calc8-ol li::before{ content:counter(c8); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-calc8-ol li{ padding-left:0; padding-right:26px; line-height:1.58; font-family:"IBM Plex Sans Arabic", var(--body); } .hf-ar .hf-calc8-ol li::before{ left:auto; right:0; top:2px; }
.hfb .hf-calc8-rp{ display:grid; gap:4px; direction:ltr; }
.hfb .hf-calc8-rp .q{ margin:0; font:600 13.8px/1.35 var(--body); color:var(--ink); } .hfb .hf-calc8-rp .q small{ font:600 12.5px/1 var(--body); color:var(--graphite); }
.hfb .hf-calc8-rp .os{ display:grid; gap:4px; margin-top:3px; }
.hfb .hf-calc8-rp .tf{ display:grid; grid-template-columns:minmax(0,1fr) 112px; gap:8px; align-items:center; } .hfb .hf-calc8-rp .tf .os{ margin:0; }
.hfb .hf-calc8-rp .os button{ font:600 13.5px/1.2 var(--body); min-height:32px; padding:3px 4px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:center; }
.hfb .hf-calc8-rp .os button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); } .hfb .hf-calc8-rp .os button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 11%, var(--paper)); }
.hfb .hf-calc8-rp .w{ margin:0; min-height:50px; border-left:3px solid var(--hf-k); padding-left:9px; font-size:13.5px; line-height:1.36; color:var(--ink); }
.hf-ar .hf-calc8-rp .w[dir=rtl]{ border-left:0; padding-left:0; border-right:3px solid var(--hf-k); padding-right:9px; font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-calc8-svg text{ direction:ltr; unicode-bidi:isolate; }
.hfb .hf-calc8-svg{ display:block; width:100%; height:auto; } .hfb .hf-calc8-svg text{ fill:var(--ink); font:600 14.5px var(--body); }
.hfb .hf-calc8-svg .c{ fill:none; stroke:var(--hf-k); stroke-width:3; } .hfb .hf-calc8-svg .l{ fill:none; stroke:var(--hf-red); stroke-width:2.4; } .hfb .hf-calc8-svg .g{ fill:none; stroke:var(--graphite); stroke-width:1.3; }
`;
    document.head.appendChild(s);
  }

  const strip = s => String(s).replace(/<[^>]+>/g, '');
  const noref = s => String(s).replace(/\s*\(L\d[^()]*\)\s*$/, '');
  const Ex = ({ t, k, children }) => html`<div className=${'hf-calc8-ex hf-in' + (k ? ' k' : '')}>${t && html`<b className="t">${T(t)}</b>`}${[].concat(children).filter(Boolean).map((x, i) => html`<p key=${i}>${typeof x === 'string' ? T(x) : x}</p>`)}</div>`;
  const TB = ({ cols, rows, head }) => html`<div className="hf-calc8-tb hf-in" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
  const OL = ({ items }) => html`<ol className="hf-calc8-ol hf-in">${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;

  const shortSrc = s => strip(s).replace(/^Exam /, '').replace(/, Exam /g, ', ').replace(/ Model B/g, ' B');
  // several short questions of the doctors on one page: every one is answered on its own, and the reason of the last tap is shown below
  function Rapid({ id, qs, cols = 4 }) {
    const ar = useAr(), [p, setP] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null);
    const why = last == null ? null : ar && qs[last][1] ? qs[last][1][p[last]] : qs[last][0].o[p[last]][1];
    return html`<div className="hf-calc8-rp hf-in">${qs.map(([q], i) => html`<div key=${i} className=${q.o.length === 2 ? 'tf' : ''}><p className="q">${T((i + 1) + '. ' + q.q)} <small>${qs.length === 1 ? strip(q.src) : shortSrc(q.src)}</small></p>
        <div className="os" style=${{ gridTemplateColumns: `repeat(${q.o.length === 2 ? 2 : [].concat(cols)[i] || [].concat(cols)[0]}, minmax(0,1fr))` }}>${q.o.map((o, j) => html`<button key=${j} className=${p[i] == null ? '' : j === q.a ? 'ok' : j === p[i] ? 'no' : ''} aria-pressed=${String(p[i] === j)} onClick=${() => { if (p[i] == null) setP(Object.assign({}, p, { [i]: j })); setLast(i); }}>${T(o[0])}</button>`)}</div></div>`)}
      <p className="w" dir=${ar ? 'rtl' : 'ltr'}>${why ? T((ar ? 'سؤال ' : 'Question ') + (last + 1) + ': ' + noref(why)) : ar ? 'اختار إجابة، والسبب هيظهر هنا.' : 'Pick an answer and the reason appears here.'}</p></div>`;
  }

  H.chapters.calc[8] = {
    title: 'Applications of Integration', kicker: 'Chapter 8', run: 'area, volume, length, motion',
    ar: { title: 'تطبيقات التكامل', kicker: 'الفصل 8', run: 'المساحة والحجم والطول والحركة' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, Go } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 8), arQ = ((window.AR && window.AR.calc && window.AR.calc.lectures && window.AR.calc.lectures[8]) || {}).quiz || [];
      const norm = s => strip(s).replace(/[\s\u2061]+/g, '');
      const find = re => lec.quiz.findIndex(x => x.src && re.test(norm(x.q)));   // the doctors' questions; the pattern sees the text without spaces and tags
      const get = re => { const i = find(re), q = lec.quiz[i]; return q ? [Object.assign({}, q, { o: q.o.map(o => [o[0], noref(o[1])]) }), arQ[i] && arQ[i].map(noref)] : null; };
      const mq = (id, re) => { const g = get(re); return g && html`<${MCQ} id=${id} q=${g[0]} why=${g[1]} />`; };
      const rq = (id, cols, ...res) => html`<${Rapid} id=${id} cols=${cols} qs=${res.map(get).filter(Boolean)} />`;
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<p className="hf-p small">${X(en, ar)}</p>`;
      const ex = (tt, lines, k) => html`<${Ex} t=${tt} k=${k}>${lines}</${Ex}>`;
      const exam = (el, title) => html`<${Box} kind="exam" title=${title}>${el}</${Box}>`;
      // a written exam question: the question, then the full solution on a tap
      const written = (id, src, en, ar, lines) => html`<${Box} kind="pencil" title=${src}>${S(en, ar)}<${Gap} h=${6} /><${Reveal} id=${id}>${ex(null, lines)}</${Reveal}></${Box}>`;
      const fromLec = t('From the lecture', 'من أمثلة المحاضرة');
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('You have a knife, a loaf of bread and a scale that can weigh only <b>one thin slice</b>. How do you find the weight of the whole loaf, without a bigger scale?', 'معاك سكينة ورغيف توست وميزان مايقدرش يوزن غير <b>شريحة واحدة رفيعة</b>. تعرف وزن الرغيف كله إزاي من غير ميزان أكبر؟')}</${Box}>
          <${P} small=${true}>${X('Cut it into thin slices, weigh each one, <b>add</b>. That is this whole chapter. The adding is the integral. (Our analogy.)', 'قطعه شرايح رفيعة، اوزن كل واحدة، و<b>اجمع</b>. الفصل كله كده، والجمع هو التكامل. (تشبيه من عندنا.)')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('A corrected misprint, or a standard fact that is not in the slides.', 'غلطة مطبوعة واتصلّحت، أو معلومة ثابتة مش موجودة في السلايدز.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('You only need the integrals of Lecture 7. The new part is choosing WHAT to integrate.', 'محتاج بس تكاملات محاضرة 7. الجديد هو إنك تختار هتكامل إيه.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">8</span><span className="t">${A ? html`الفصل التامن<br/>تطبيقات التكامل` : html`Chapter eight<br/>Applications`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Slice It, Then Add It Up', 'قطّعها شرايح، وبعدين اجمعها')}</${H1}></div>
          <${Talk} who="dev">${X('Area, volume, the length of a cable, how far a ball went. Four different subjects?', 'مساحة، وحجم، وطول كابل، والكورة مشيت قد إيه. دول أربع مواضيع مختلفة؟')}</${Talk}>
          <${Talk} who="curve" flip=${true}>${X('One subject. Tell me the size of <b>one thin slice</b> and I will add them all.', 'موضوع واحد. قولي قيمة <b>شريحة واحدة رفيعة</b> وأنا أجمعهم كلهم.')}</${Talk}>
          <${P}>${X('The slice is a thin <b>rectangle</b> for an area, a <b>disk</b>, <b>washer</b> or <b>shell</b> for a volume, and a tiny <b>piece of the curve</b> for a length.', 'الشريحة في المساحة <b>مستطيل</b> رفيع، وفي الحجم <b>disk</b> أو <b>washer</b> أو <b>shell</b>، وفي الطول <b>حتة صغيرة من المنحنى</b>.')}</${P}>`, t('Slice and add', 'قطّع واجمع')),

        page(html`
          <${H1}>${t('Four steps for every question', 'أربع خطوات لأي سؤال')}</${H1}>
          <${OL} items=${A ? ['<b>ارسم</b> المنحنيات، حتى لو بسرعة.', '<b>الحدود</b>: من السؤال، أو ساوي المعادلتين ببعض.', '<b>اللي جوه التكامل</b>: قيمة شريحة واحدة.', '<b>كامل</b>، عوّض بالحد اللي فوق، واطرح التعويض باللي تحت.'] : ['<b>Sketch</b> the curves, even roughly.', '<b>Limits</b>: from the question, or put the two equations equal.', '<b>Integrand</b>: the size of one slice.', '<b>Integral</b>: integrate, put the upper limit, subtract the lower limit.']} />
          <${Box} kind="relax">${S('<b>No time to sketch?</b> Find the meeting points, choose one test number between them, and put it in both functions. The bigger value is the upper curve on that whole piece.', '<b>مفيش وقت للرسم؟</b> هات نقط التقاطع، وخد رقم بينهم وعوّض بيه في الدالتين. اللي قيمتها أكبر هي اللي فوق في الحتة دي كلها.')}</${Box}>
          <${Talk} who="lens">${X('Most lost marks are in steps 2 and 3, not in the integration.', 'أغلب الدرجات بتضيع في الخطوة 2 و 3، مش في التكامل نفسه.')}</${Talk}>`),

        page(html`
          <${H2}>${t('Read the question, find the row', 'اقرا السؤال وهات الصف بتاعه')}</${H2}>
          <${TB} head=${true} cols="1fr 1.15fr" rows=${[[t('The question says', 'السؤال بيقول'), t('The integral', 'التكامل')],
            [t('Area, y = …', 'مساحة والمنحنيات y'), tex`\int_a^b(\text{upper}-\text{lower})\,dx`], [t('Area, x = …', 'مساحة والمنحنيات x'), tex`\int_c^d(\text{right}-\text{left})\,dy`],
            [t('Volume, touches the axis: disk', 'حجم ولازق في المحور: disk'), tex`\pi\int r^2`], [t('Volume with a hole: washer', 'حجم فيه فتحة: washer'), tex`\pi\int(R^2-r^2)`],
            [t('Strip parallel to the axis: shell', 'شريحة موازية للمحور: shell'), tex`2\pi\int(\text{radius})(\text{height})`], [t('Length of a curve or cable', 'طول منحنى أو كابل'), tex`\int_a^b\sqrt{1+(f')^2}\,dx`], [t('Distance travelled', 'المسافة المقطوعة'), tex`\int|v|\,dt`]]} />
          <${Hand}>${t('This table is the map of the chapter.', 'الجدول ده خريطة الفصل كله.')}</${Hand}>`),

        page(html`<${Fig} name="ca-gallery" head=${t('The 11 graphs of the section', 'الـ 11 رسمة بتوع السكشن')} />`, t('The graphs', 'الرسومات')),

        page(html`
          <${H2}>${t('Who looks like what?', 'مين شكله إيه؟')}</${H2}>
          <${Box} kind="pencil"><${Match} id="m-gr" left=${[tex`y=-x^2`, tex`y=x^2+a`, tex`y=x^3`, tex`y=-\sqrt x`, tex`y^2=x`]} right=${[t('both halves, not a function', 'النصين مع بعض، مش function'), t('rises, bottom left to top right', 'طالع من تحت شمال لفوق يمين'), t('a cup upside down', 'كوباية مقلوبة'), t('lower half of a sideways parabola', 'النص اللي تحت من parabola نايمة'), t('a cup shifted up', 'كوباية مرفوعة')]} answer=${[2, 4, 1, 3, 0]} /></${Box}>
          <${P} small=${true}>${X('Why is ' + tex`y^2=x` + ' not a function? Because ' + tex`y=\pm\sqrt x` + ': one x gives two values of y.', 'ليه ' + tex`y^2=x` + ' مش function؟ عشان ' + tex`y=\pm\sqrt x` + '، يعني x واحدة بتدّي قيمتين y.')}</${P}>`),

        page(html`
          <${H1}>${t('Area against the x-axis', 'المساحة مع محور x')}</${H1}>
          <${Def}>${X('<b>Above the axis</b>, ' + tex`f(x)\ge0` + ':' + texd`A=\int_a^bf(x)\,dx` + '<b>Below the axis</b>, y = 0 is the upper curve:' + texd`A=\int_a^b(0-f(x))\,dx`, '<b>فوق المحور</b>، ' + tex`f(x)\ge0` + ':' + texd`A=\int_a^bf(x)\,dx` + '<b>تحت المحور</b>، اللي فوق هو محور x نفسه:' + texd`A=\int_a^b(0-f(x))\,dx`)}</${Def}>
          <${P} small=${true}>${X('The book reads it as an area between two curves: the second one is y = 0. Lecture 7 did two this way: Examples 2.5 and 2.7, ' + tex`\frac{38}3` + ' and ' + tex`\frac{124}3` + '.', 'الكتاب بيعتبرها مساحة بين منحنيين والتاني هو محور x. ومحاضرة 7 حلت كده مثال 2.5 ومثال 2.7، والناتج ' + tex`\frac{38}3` + ' و ' + tex`\frac{124}3` + '.')}</${P}>
          <${OL} items=${A ? ['حل ' + tex`f(x)=0` + '.', 'خد الجذور اللي <b>جوه</b> الفترة بس، وقسّم عندها.', 'شوف إشارة f في كل جزء.', 'اجمع الأجزاء، وكل واحد بالموجب.'] : ['Solve ' + tex`f(x)=0` + '.', 'Keep only the roots <b>inside</b> the interval, and cut there.', 'Test the sign of f in each part.', 'Add the parts, each as a positive number.']} />`, t('Area and the axis', 'المساحة والمحور')),

        page(html`${exam(rq('r-under', 4, /y=x\+1andthex-axis/, /y=x2fromx=0tox=1/, /f\(x\)=3x2/, /y=x2\+xbetween/))}`),

        page(html`<${Fig} name="ca-below" head=${t('Example 2.9: a part below the axis', 'مثال 2.9: جزء تحت المحور')} />`),

        page(html`
          ${written('w-29', t('Written, final 2023/24', 'مقالي، فاينل 2023/24'), 'Example 2.9: the area between ' + tex`y=x^2-3x` + ' and the x-axis, from 0 to 4.', 'مثال 2.9: هات المساحة بين ' + tex`y=x^2-3x` + ' ومحور x من 0 لـ 4.', [
            t(tex`x(x-3)=0` + ': cut at x = 3. First below, then above.', 'القطع عند 3 لأن ' + tex`x(x-3)=0` + '. الأول تحت وبعدها فوق.'),
            texd`A_1=\int_0^3(3x-x^2)\,dx`, texd`=\left[\frac{3x^2}2-\frac{x^3}3\right]_0^3=\frac{27}2-9=\frac92`, texd`A_2=\int_3^4(x^2-3x)\,dx=\left[\frac{x^3}3-\frac{3x^2}2\right]_3^4`, texd`=\left(\frac{64}3-24\right)-\left(9-\frac{27}2\right)=\frac{11}6`, texd`A=\frac92+\frac{11}6=\frac{19}3\approx6.33`])}
          <${Box} kind="watch">${S('One integral from 0 to 4 gives ' + tex`-\frac83` + ': only the <b>signed</b> area.', 'تكامل واحد من 0 لـ 4 بيدّي ' + tex`-\frac83` + '، وده <b>signed area</b> بس.')}</${Box}>`),

        page(html`
          <${H1}>${t('Upper minus lower', 'اللي فوق ناقص اللي تحت')}</${H1}>
          <${Def}>${X('<b>First case</b>, curves given as y, for ' + tex`a\le x\le b` + ':' + texd`A=\int_a^b(\text{upper}-\text{lower})\,dx`, '<b>الحالة الأولى</b>، المنحنيات مكتوبة y، لما ' + tex`a\le x\le b` + ':' + texd`A=\int_a^b(\text{upper}-\text{lower})\,dx`)}</${Def}>
          <${P}>${X('<b>Why?</b> Cut the region into thin vertical rectangles. One has height ' + tex`f(x_i)-g(x_i)` + ' and width ' + tex`\Delta x` + '. Add them:', '<b>ليه؟</b> قطّع المنطقة مستطيلات رأسية رفيعة. الواحد ارتفاعه ' + tex`f(x_i)-g(x_i)` + ' وعرضه ' + tex`\Delta x` + '. اجمعهم:')}${X(texd`A\approx\sum(f(x_i)-g(x_i))\,\Delta x`, texd`A\approx\sum(f(x_i)-g(x_i))\,\Delta x`)}</${P}>
          <${P} small=${true}>${X('In the limit the sum becomes the integral.', 'ومع النهاية المجموع بيبقى تكامل.')}</${P}>
          <${Dumb} qa=${A ? [['ولو المنطقة تحت محور x؟', 'نفس القانون. اللي فوق ناقص اللي تحت <b>دايما موجب</b>، مهما كان مكان المحور.']] : [['What if the region is below the x-axis?', 'The same formula. Upper minus lower is <b>always positive</b>, wherever the axis is.']]} />`, t('Area between curves', 'المساحة بين منحنيين')),

        page(html`<${Fig} name="ca-strips" head=${t('Add more and more strips', 'زوّد الشرايح')} />`),

        page(html`
          <${H2}>${t('The method, and Example 2.8', 'الطريقة، ومعاها مثال 2.8')}</${H2}>
          <${OL} items=${A ? ['ساوي ' + tex`f(x)=g(x)` + '. دي الحدود لو السؤال مداكش حدود.', 'جرّب رقم بينهم: مين فوق؟', 'اكتب فوق ناقص تحت <b>بأقواس</b> وبسّط.', 'كامل.'] : ['Solve ' + tex`f(x)=g(x)` + ': the limits, when the question gives none.', 'Test one number between them: who is on top?', 'Write upper minus lower <b>in brackets</b>, simplify.', 'Integrate.']} />
          ${ex(t(tex`f=x^2+5x-7` + ', ' + tex`g=-x^2+5x+1`, 'الدالتين ' + tex`f=x^2+5x-7` + ' و ' + tex`g=-x^2+5x+1`), [texd`2x^2=8\Rightarrow x=\pm2`, t('At x = 0: f = −7, g = 1. So g is on top.', 'عند الصفر الـ f بـ <bdi dir="ltr">−7</bdi> والـ g بـ 1، يبقى g فوق.'), texd`A=\int_{-2}^{2}(8-2x^2)\,dx=\left[8x-\frac23x^3\right]_{-2}^{2}`, texd`=\left(16-\frac{16}3\right)-\left(-16+\frac{16}3\right)=\frac{64}3`], true)}
          <${Hand}>${t('"Enclosed by" = find the limits yourself.', 'كلمة enclosed by معناها: هات الحدود بنفسك.')}</${Hand}>`),

        page(html`
          <${H2}>${t('The root against the others', 'الجذر قدام الباقيين')}</${H2}>
          ${ex(t('Revision 2, Ex 1: ' + tex`y=x^2` + ' and ' + tex`y=\sqrt x`, 'المراجعة التانية مثال 1: ' + tex`y=x^2` + ' و ' + tex`y=\sqrt x`), [t('Meet at 0 and 1. At ' + tex`x=\frac14` + ': ' + tex`\frac12` + ' against ' + tex`\frac1{16}` + ', the root is on top.', 'التقاطع عند 0 و 1. وعند ' + tex`x=\frac14` + ' الجذر ' + tex`\frac12` + ' والتربيع ' + tex`\frac1{16}` + '، يبقى الجذر فوق.'), texd`A=\int_0^1(\sqrt x-x^2)\,dx`, texd`=\left[\frac23x^{3/2}-\frac13x^3\right]_0^1=\frac23-\frac13=\frac13`], true)}
          ${ex(t('Section a: ' + tex`y=x` + ' and ' + tex`y=\sqrt x`, 'السكشن a: ' + tex`y=x` + ' و ' + tex`y=\sqrt x`), [texd`x=\sqrt x\Rightarrow x^2-x=0\Rightarrow x=0,1`, texd`A=\int_0^1(\sqrt x-x)\,dx`, texd`=\left[\frac{2x^{3/2}}3-\frac{x^2}2\right]_0^1=\frac23-\frac12=\frac16`])}`),

        page(html`
          <${H2}>${t('A parabola under a line', 'منحنى تحت خط')}</${H2}>
          ${ex(t('Revision 2, Ex 3: ' + tex`y=2x^2+10` + ', ' + tex`y=4x+16`, 'المراجعة التانية مثال 3: ' + tex`y=2x^2+10` + ' و ' + tex`y=4x+16`), [texd`2x^2-4x-6=2(x+1)(x-3)=0`, t('They meet at (−1, 12) and (3, 28). The line is on top.', 'التقاطع عند <bdi dir="ltr">(−1, 12)</bdi> و <bdi dir="ltr">(3, 28)</bdi>، والخط هو اللي فوق.'), texd`A=\int_{-1}^{3}(-2x^2+4x+6)\,dx`, texd`=\left[-\frac23x^3+2x^2+6x\right]_{-1}^{3}`, texd`=18-\left(-\frac{10}3\right)=\frac{64}3`], true)}
          <${Box} kind="brain">${S('At x = 0 the line gives 16 and the parabola gives 10. Was that one test enough for the whole piece from −1 to 3? Why?', 'عند الصفر الخط بـ 16 والـ parabola بـ 10. الاختبار ده لوحده كفاية للحتة كلها؟ وليه؟')}</${Box}>
          <${P} small=${true}>${X('Yes: to change places they would have to meet, and they meet only at the ends.', 'أيوه، عشان يبدّلوا أماكنهم لازم يتقابلوا، وهما بيتقابلوا في الطرفين بس.')}</${P}>`),

        page(html`
          <${H2}>${t('Mind the brackets', 'خلي بالك من الأقواس')}</${H2}>
          ${ex(t('Section b: ' + tex`y=2-x^2` + ' and ' + tex`y=-x`, 'السكشن b: ' + tex`y=2-x^2` + ' و ' + tex`y=-x`), [texd`x^2-x-2=(x+1)(x-2)=0`, t('Limits −1 and 2. At x = 0: 2 against 0, the parabola is on top.', 'الحدود <bdi dir="ltr">−1</bdi> و 2. وعند الصفر 2 قدام 0، يبقى الـ parabola فوق.'), texd`A=\int_{-1}^{2}\big(2-x^2-(-x)\big)dx`, texd`=\left[2x-\frac{x^3}3+\frac{x^2}2\right]_{-1}^{2}`, texd`=\frac{10}3-\left(-\frac76\right)=\frac92`], true)}
          <${Box} kind="watch">${S('Two minus signs hide here: ' + tex`-(-x)=+x` + ', and subtracting ' + tex`-\frac76` + ' <b>adds</b> it. The next questions wait for both.', 'فيه إشارتين مستخبيين: ' + tex`-(-x)=+x` + '، وطرح ' + tex`-\frac76` + ' <b>بيجمعه</b>. الأسئلة الجاية مستنياك في الاتنين.')}</${Box}>`),

        page(html`${exam(mq('q-between', /^Theareabetweencurvesis/))}`),
        page(html`${exam(rq('r-betw', 4, /enclosedbythegraphsoff\(x\)=x2\+5x/, /boundedbetweeny=2/, /^Theareabetweeny=x2andy=xis$/, /Theareaenclosedthecurves/), t('Lecture examples and past exams', 'أمثلة المحاضرة وامتحانات فاتت'))}`),
        page(html`
          ${written('w-18b', t('Written, final 2018/19', 'سؤال مقالي، فاينل 2018/19'), 'Let R be the region enclosed by the graphs of ' + tex`f(x)=2x-x^2` + ' and ' + tex`g(x)=x^2-2x` + '. Find the area of the region R.', 'المنطقة R محصورة بين ' + tex`f(x)=2x-x^2` + ' و ' + tex`g(x)=x^2-2x` + '. هات مساحتها.', [
            texd`2x-x^2=x^2-2x`, texd`2x^2-4x=2x(x-2)=0`, t('x = 0 and x = 2. Between them ' + tex`f(1)=1` + ' and ' + tex`g(1)=-1` + ': f is on top.', 'الحدود 0 و 2. وبينهم ' + tex`f(1)=1` + ' و ' + tex`g(1)=-1` + '، يبقى f فوق.'), texd`A=\int_0^2(4x-2x^2)\,dx`, texd`=\left[2x^2-\frac23x^3\right]_0^2=8-\frac{16}3=\frac83`])}
          <${Hand}>${t('Half of this region is under the x-axis. Nobody cares!', 'نص المنطقة دي تحت محور x، ومش فارقة خالص!')}</${Hand}>`),
        page(html`
          <${H1}>${t('When the curves swap places', 'لما المنحنيات تبدّل أماكنها')}</${H1}>
          <${Def}>${X('If the two curves cross <b>inside</b> the interval, the upper curve changes. <b>Cut at the crossing point</b>, take upper minus lower on each piece, and add.', 'لو المنحنيين اتقاطعوا <b>جوه</b> الفترة، اللي فوق بيتبدّل. <b>قسّم عند نقطة التقاطع</b>، وخد فوق ناقص تحت في كل جزء، واجمع.')}</${Def}>
          <${H2}>${t('No crossing inside: one integral', 'مفيش تقاطع جوه: تكامل واحد')}</${H2}>
          ${ex(t('Book Ex 1: below ' + tex`f=-x^2+4x+3` + ', above ' + tex`g=-x^3+7x^2-10x+5` + ', ' + tex`1\le x\le2`, 'الكتاب مثال 1: تحت ' + tex`f=-x^2+4x+3` + ' وفوق ' + tex`g=-x^3+7x^2-10x+5` + ' لما ' + tex`1\le x\le2`), [texd`A=\int_1^2(x^3-8x^2+14x-2)\,dx`, texd`=\left[\frac{x^4}4-\frac{8x^3}3+7x^2-2x\right]_1^2`, texd`=\frac{20}3-\frac{31}{12}=\frac{49}{12}`], true)}
          <${P} small=${true}>${X('‡ The book prints ' + tex`\frac{10}4` + ' in the working; it must be ' + tex`\frac{16}4` + '.', '‡ الكتاب كاتب ' + tex`\frac{10}4` + ' في الخطوات والصح ' + tex`\frac{16}4` + '.')}</${P}>`, t('Curves that cross', 'منحنيات بتتقاطع')),

        page(html`
          ${written('w-210', t('Written, final 2022/23 (Example 2.10)', 'سؤال مقالي، فاينل 2022/23 (مثال 2.10)'), 'Find the area bounded by the graphs of ' + tex`y=x^2` + ' and ' + tex`y=2-x^2` + ' for ' + tex`0\le x\le2` + '.', 'هات المساحة بين ' + tex`y=x^2` + ' و ' + tex`y=2-x^2` + ' لما ' + tex`0\le x\le2` + '.', [
            texd`x^2=2-x^2\Rightarrow x^2=1\Rightarrow x=1`, t('(x = −1 is outside.) Until 1, ' + tex`2-x^2` + ' is on top. After 1, ' + tex`x^2` + ' is.', 'السالب واحد بره الفترة. لحد 1 اللي فوق ' + tex`2-x^2` + '، وبعدها ' + tex`x^2` + '.'), texd`A_1=\int_0^1(2-2x^2)\,dx`, texd`=\left[2x-\frac{2x^3}3\right]_0^1=\frac43`, texd`A_2=\int_1^2(2x^2-2)\,dx`, texd`=\left[\frac{2x^3}3-2x\right]_1^2=\frac43+\frac43=\frac83`, texd`A=\frac43+\frac83=4`])}`),

        page(html`
          <${H2}>${t('A crossing point with a root', 'نقطة تقاطع فيها جذر')}</${H2}>
          <${P} small=${true}>${X('Book Example 2: between ' + tex`f=-x^2+4x` + ' and ' + tex`g=x^2-6x+5` + ' for ' + tex`0\le x\le1` + '.', 'الكتاب مثال 2: بين ' + tex`f=-x^2+4x` + ' و ' + tex`g=x^2-6x+5` + ' لما ' + tex`0\le x\le1` + '.')}</${P}>
          ${ex(t('1. Where do they cross?', 'الخطوة 1: بيتقاطعوا فين؟'), [texd`2x^2-10x+5=0`, texd`x=\frac{10\pm\sqrt{100-40}}4=\frac{5\pm\sqrt{15}}2`, texd`a=\frac{5-\sqrt{15}}2\approx0.564`, t('The other root, about 4.44, is outside.', 'الجذر التاني حوالي 4.44، وده بره الفترة.')])}
          ${ex(t('2. Who is on top?', 'الخطوة 2: مين فوق؟'), [t('At 0: g = 5, f = 0. At 1: f = 3, g = 0. First g, then f.', 'عند 0 الـ g بـ 5 والـ f بـ 0. وعند 1 الـ f بـ 3 والـ g بـ 0. يعني g الأول وبعدها f.'), texd`A=\int_0^a(2x^2-10x+5)\,dx`, texd`\quad+\int_a^1(-2x^2+10x-5)\,dx`, texd`=-\frac{52}3+5\sqrt{15}\approx2.03`], true)}`),

        page(html`
          <${H2}>${t('The same curves, no interval', 'نفس المنحنيين من غير فترة')}</${H2}>
          <${P} small=${true}>${X('Book Example 3 gives <b>no interval</b>: take the region between the two meeting points. There f is on top.', 'الكتاب مثال 3 <b>مداش فترة</b>: خد المنطقة بين نقطتي التقاطع، والـ f هي اللي فوق.')}</${P}>
          ${ex(null, [texd`a=\frac{5-\sqrt{15}}2,\quad b=\frac{5+\sqrt{15}}2`, texd`A=\int_a^b(-2x^2+10x-5)\,dx`, texd`=\left[-\frac{2x^3}3+5x^2-5x\right]_a^b`, texd`=5\sqrt{15}\approx19.36`], true)}
          <${Dumb} qa=${A ? [['ينفع أكامل f ناقص g مرة واحدة وأشيل السالب من الآخر؟', 'لأ، لو بيتقاطعوا جوه. الأجزاء بتاكل من بعض قبل ما توصل للآخر.'], ['وإزاي أعرف إن فيه تقاطع جوه؟', 'ساوي الدالتين <b>دايما</b>، حتى لو السؤال مديك الحدود.']] : [['Can I integrate f − g once and drop the minus at the end?', 'Not if they cross inside. The parts cancel each other before you reach the end.'], ['How do I know there is a crossing inside?', '<b>Always</b> put the functions equal, even when the limits are given.']]} />`),

        page(html`
          <${H1}>${t('Turn your head: right minus left', 'ميّل راسك: اليمين ناقص الشمال')}</${H1}>
          <${Def}>${X('<b>Second case</b>, curves given as x, for ' + tex`c\le y\le d` + ':' + texd`A=\int_c^d(\text{right}-\text{left})\,dy`, '<b>الحالة التانية</b>، المنحنيات مكتوبة x، لما ' + tex`c\le y\le d` + ':' + texd`A=\int_c^d(\text{right}-\text{left})\,dy`)}</${Def}>
          <${P} small=${true}>${X('<b>Use it when</b> the equations are x = …, or when vertical strips need two integrals and horizontal strips need one.', '<b>استخدمها لما</b> المعادلات تبقى x بدلالة y، أو لما الشرايح الرأسية تحتاج تكاملين والأفقية واحد.')}</${P}>
          <${OL} items=${A ? ['اكتب كل منحنى <b>x بدلالة y</b>.', 'الحدود قيم <b>y</b>.', 'اليمين ناقص الشمال.', 'كامل مع dy.'] : ['Write each curve as <b>x in terms of y</b>.', 'The limits are values of <b>y</b>.', 'Right minus left.', 'Integrate with dy.']} />
          <${P} small=${true}>${X('The section writes ' + tex`\int_a^b(F(y)-g(y))\,dy` + ' between y = a and y = b. ‡ The lecture prints "first case" again here, with limits a and b; Revision 2 has it right.', 'السكشن كاتبها ' + tex`\int_a^b(F(y)-g(y))\,dy` + ' بين الخطين a و b. ‡ المحاضرة مكررة هنا first case وحدود a و b، والمراجعة التانية كاتباها صح.')}</${P}>`, t('Area with dy', 'المساحة مع dy')),

        page(html`<${Fig} name="ca-dxdy" head=${t('Section example c, both ways', 'مثال c من السكشن بالطريقتين')} />`),

        page(html`
          <${H2}>${t('One integral instead of two', 'تكامل واحد بدل اتنين')}</${H2}>
          ${ex(t('Section c: ' + tex`y=x^2` + ', ' + tex`y=2-x` + ' and the x-axis', 'السكشن c: ' + tex`y=x^2` + ' و ' + tex`y=2-x` + ' ومحور x'), [texd`x^2+x-2=(x-1)(x+2)=0`, t('They meet at (1, 1); x = −2 is refused. Left ' + tex`x=\sqrt y` + ', right ' + tex`x=2-y` + ', y from 0 to 1.', 'التقاطع عند <bdi dir="ltr">(1, 1)</bdi> والسالب 2 مرفوض. الشمال ' + tex`x=\sqrt y` + ' واليمين ' + tex`x=2-y` + '، والـ y من 0 لـ 1.'), texd`A=\int_0^1(2-y-\sqrt y)\,dy`, texd`=\left[2y-\frac{y^2}2-\frac{y^{3/2}}{3/2}\right]_0^1`, texd`=2-\frac12-\frac23=\frac56`], true)}
          ${ex(t('Check with vertical strips: more work', 'نتأكد بالشرايح الرأسية: شغل أكتر'), [texd`\int_0^1x^2\,dx+\int_1^2(2-x)\,dx`, texd`=\frac13+\frac12=\frac56`])}`),

        page(html`
          <${H2}>${t('The lecture exercise', 'تمرين المحاضرة')}</${H2}>
          <${P} small=${true}>${X('Bounded by ' + tex`x=8+2y-y^2` + ', the <b>y-axis</b>, and the lines y = −1 and y = 3.', 'المساحة بين ' + tex`x=8+2y-y^2` + ' و<b>محور y</b> والخطين ' + tex`y=-1` + ' و ' + tex`y=3` + '.')}</${P}>
          ${ex(t('Know the curve', 'اعرف المنحنى'), [texd`(y-1)^2=-(x-9)`, t('A parabola that opens to the <b>left</b>, vertex (9, 1). It is on the right; x = 0 is on the left.', 'الـ parabola دي مفتوحة <b>شمال</b> ورأسها <bdi dir="ltr">(9, 1)</bdi>. هي اليمين، ومحور y هو الشمال.')])}
          ${ex(t('Right minus left', 'اليمين ناقص الشمال'), [texd`A=\int_{-1}^{3}(8+2y-y^2)\,dy`, texd`=\left[8y+y^2-\frac{y^3}3\right]_{-1}^{3}`, texd`=24-\left(-\frac{20}3\right)=\frac{92}3`], true)}
          <${P} small=${true}>${X('‡ The lecture prints "x-axis" and vertex (9, 2). Its own figure and answer need the y-axis and (9, 1).', '‡ المحاضرة كاتبة محور x والرأس <bdi dir="ltr">(9, 2)</bdi>، بس رسمتها وناتجها ماشيين مع محور y و <bdi dir="ltr">(9, 1)</bdi>.')}</${P}>`),

        page(html`${exam(rq('r-dy', [4, 1], /boundedbythecurvex=8\+2y/, /singleintegral/), fromLec)}`),
        page(html`
          ${written('w-17b', t('Written, final 2017/18', 'سؤال مقالي، فاينل 2017/18'), 'Find the area bounded by the graphs of ' + tex`x=y^2` + ' and ' + tex`x=2-y^2` + '.', 'هات المساحة بين ' + tex`x=y^2` + ' و ' + tex`x=2-y^2` + '.', [
            t('x is given in terms of y: use dy, right minus left.', 'هنا x بدلالة y، يبقى dy واليمين ناقص الشمال.'), texd`y^2=2-y^2\Rightarrow y=\pm1`, t('At y = 0: x = 0 and x = 2. So ' + tex`2-y^2` + ' is on the right.', 'عند ' + tex`y=0` + ' القيمتين 0 و 2، يبقى ' + tex`2-y^2` + ' هو اليمين.'), texd`A=\int_{-1}^{1}(2-2y^2)\,dy`, texd`=\left[2y-\frac23y^3\right]_{-1}^{1}=\frac43+\frac43=\frac83`])}
          <${Talk} who="curve">${X('With vertical strips you would meet two different tops. Sideways, I am easy.', 'بالشرايح الرأسية هتقابل اتنين فوق مختلفين. بالجنب أنا سهل.')}</${Talk}>`),
        page(html`
          <${H1}>${t('Going back up: a, v, s', 'الرجوع لفوق: a ثم v ثم s')}</${H1}>
          <${P} small=${true}>${X('If F is an antiderivative of f, let the upper limit move:', 'لو F هي antiderivative للـ f، خلي الحد اللي فوق يتحرك:')}</${P}>
          <${Def}>${X(texd`F(x)=F(x_0)+\int_{x_0}^xf(u)\,du` + '<b>New value = starting value + the integral of the rate.</b>', texd`F(x)=F(x_0)+\int_{x_0}^xf(u)\,du` + '<b>القيمة الجديدة = قيمة البداية + تكامل المعدل.</b>')}</${Def}>
          <${P} small=${true}>${X('s is an antiderivative of v, and v is an antiderivative of a. Differentiate to go down (s, v, a), integrate to come back up:', 'الـ s هي antiderivative للـ v، والـ v للـ a. التفاضل بينزلك من s لـ v لـ a، والتكامل بيرجّعك:')}</${P}>
          ${ex(null, [texd`v(t)=v(t_0)+\int_{t_0}^{t}a(u)\,du`, texd`s(t)=s(t_0)+\int_{t_0}^{t}v(u)\,du`], true)}
          <${P} small=${true}>${X('‡ The book prints ' + tex`f(b)-f(a)` + ' for the integral; it must be capital: ' + tex`F(b)-F(a)` + '.', '‡ الكتاب كاتب ناتج التكامل ' + tex`f(b)-f(a)` + '، والصح F كبيرة: ' + tex`F(b)-F(a)` + '.')}</${P}>`, t('Motion', 'الحركة')),

        page(html`
          <${H2}>${t('The method, and two exam models', 'الطريقة، ونموذجين امتحان')}</${H2}>
          <${OL} items=${A ? ['كامل a تاخد v، وزوّد c.', 'هات c من سرعة البداية. وكلمة <b>from rest</b> يعني ' + tex`v(0)=0` + '.', 'كامل v تاخد s، والثابت التاني من موضع البداية.', 'عوّض بالزمن. وعند <b>أعلى نقطة</b> ' + tex`v=0` + '.'] : ['Integrate a to get v and add c.', 'Find c from the starting velocity. <b>"From rest"</b> means ' + tex`v(0)=0` + '.', 'Integrate v to get s; the second constant comes from the starting position.', 'Put the time in. At the <b>highest point</b> ' + tex`v=0` + '.']} />
          ${ex(t('From rest with ' + tex`a=6t-2` + ': find v(3)', 'من السكون مع ' + tex`a=6t-2` + ': هات السرعة عند 3'), [texd`v=3t^2-2t+c,\quad c=0`, texd`v(3)=27-6=21`], true)}
          ${ex(t('Thrown up at 96 ft/sec, ' + tex`a=-32`, 'اترمى لفوق بسرعة <bdi dir="ltr">96 ft/sec</bdi> مع ' + tex`a=-32`), [texd`v=96-32t=0\Rightarrow t=3\text{ sec}`, t('That is the time of maximum height.', 'ده زمن أقصى ارتفاع.')])}`),

        page(html`
          <${H2}>${t('A constant force (book Example 1)', 'قوة ثابتة (الكتاب مثال 1)')}</${H2}>
          <${P} small=${true}>${X('Newton: ' + tex`F=ma` + ', so ' + tex`a=\frac Fm` + ' is constant. Write ' + tex`v_0=v(t_0)` + ' and ' + tex`s_0=s(t_0)` + '.', 'قانون نيوتن ' + tex`F=ma` + ' بيدّي ' + tex`a=\frac Fm` + ' وده ثابت. وهنكتب ' + tex`v_0=v(t_0)` + ' و ' + tex`s_0=s(t_0)` + '.')}</${P}>
          ${ex(null, [texd`v(t)=v_0+\int_{t_0}^{t}\frac Fm\,du=v_0+\frac Fm(t-t_0)`, texd`s(t)=s_0+\int_{t_0}^{t}\Big(v_0+\frac Fm(u-t_0)\Big)du`, texd`=s_0+v_0(t-t_0)+\frac{F}{2m}(t-t_0)^2`], true)}
          ${ex(t('Falling body: ' + tex`\frac Fm=-g` + ', no air resistance', 'الجسم الساقط: ' + tex`\frac Fm=-g` + ' من غير مقاومة هوا'), [texd`s=s_0+v_0(t-t_0)-\frac g2(t-t_0)^2`, t('And in the common case ' + tex`t_0=0` + ':', 'والحالة المشهورة ' + tex`t_0=0` + ':'), texd`s=s_0+v_0t-\frac g2t^2`])}
          <${P} small=${true}>${X('‡ One line in the book prints ' + tex`\frac92` + ' where ' + tex`\frac g2` + ' is meant.', '‡ فيه سطر في الكتاب كاتب ' + tex`\frac92` + ' والمقصود ' + tex`\frac g2` + '.')}</${P}>`),

        page(html`
          <${H1}>${t('How far, or how much walking?', 'بعدت قد إيه، ولا مشيت قد إيه؟')}</${H1}>
          <${Def}>${X('<b>Net distance</b> (displacement): how far the end is from the start.' + texd`\text{net}=\int_a^bv(t)\,dt` + '<b>Total distance</b>: every metre, forward and back.' + texd`\text{total}=\int_a^b|v(t)|\,dt`, 'الـ <b>net distance</b> (الإزاحة): النهاية بعيدة قد إيه عن البداية.' + texd`\text{net}=\int_a^bv(t)\,dt` + 'الـ <b>total distance</b>: كل متر اتمشى، رايح وراجع.' + texd`\text{total}=\int_a^b|v(t)|\,dt`)}</${Def}>
          <${OL} items=${A ? ['حل ' + tex`v(t)=0` + ': الأوقات اللي الجسم بيلف فيها.', 'كامل v على كل جزء لوحده.', 'اجمع <b>القيم المطلقة</b>.'] : ['Solve ' + tex`v(t)=0` + ': the times when the object turns.', 'Integrate v separately on each piece.', 'Add the <b>absolute values</b>.']} />
          <${Hand}>${t('The same idea as an area with a part below the axis!', 'نفس فكرة المساحة اللي جزء منها تحت المحور!')}</${Hand}>`, t('Net and total distance', 'المسافة الصافية والكلية')),

        page(html`<${Fig} name="ca-ball" head=${t('Up 19.6 m, and back to your hand', 'طلعت 19.6 متر ورجعت لإيدك')} />`),

        page(html`
          <${H2}>${t('The ball, as you write it', 'الكورة زي ما هتكتبها')}</${H2}>
          <${P} small=${true}>${X('Thrown straight up at 19.6 m/sec, ' + tex`g=9.8` + '. Net and total distance in the first 4 seconds?', 'اترمت لفوق بسرعة <bdi dir="ltr">19.6 m/sec</bdi> و ' + tex`g=9.8` + '. هات الـ net والـ total في أول 4 ثواني.')}</${P}>
          ${ex(null, [texd`v(t)=-9.8t+19.6=0\Rightarrow t=2`, texd`\text{net}=\int_0^4(-9.8t+19.6)\,dt`, texd`=\big[-4.9t^2+19.6t\big]_0^4=0`, texd`\text{total}=\int_0^2v\,dt+\left|\int_2^4v\,dt\right|`, texd`=19.6+|-19.6|=39.2\text{ m}`], true)}
          <${Talk} who="dev">${X('Net zero? But I got tired throwing it!', 'صافي صفر؟ ده أنا تعبت وأنا برميها!')}</${Talk}>
          <${Talk} who="clock" flip=${true}>${X('Net 0 means it is back in your hand. It still travelled 39.2 m.', 'الصفر يعني رجعت لإيدك. بس هي مشيت 39.2 متر فعلا.')}</${Talk}>`),

        page(html`${exam(rq('r-mot', [4, 3, 2], /movingfromrest/, /initialvelocity160/, /thrownstraightupward/), t('Past exams and a book example', 'امتحانات فاتت ومثال من الكتاب'))}`),

        page(html`
          <${H2}>${t('Book Example 2: a velocity that swings', 'الكتاب مثال 2: سرعة بتروح وتيجي')}</${H2}>
          <${P} small=${true}>${X(tex`a(t)=\cos(\pi t)` + ', ' + tex`v(0)=\frac1{2\pi}` + '. Net and total distance in the first 1.5 seconds. (‡ The 1.5 is missing in print; the solution gives it.)', 'عندك ' + tex`a(t)=\cos(\pi t)` + ' و ' + tex`v(0)=\frac1{2\pi}` + '. هات الـ net والـ total في أول ثانية ونص. (‡ الرقم ناقص في المطبوع، وعرفناه من الحل.)')}</${P}>
          ${ex(t('Velocity first', 'السرعة الأول'), [texd`v(t)=\frac1{2\pi}+\int_0^t\cos(\pi u)\,du`, texd`=\frac1{2\pi}+\frac1\pi\sin(\pi t)`, texd`=\frac1\pi\left(\frac12+\sin(\pi t)\right)`])}
          ${ex(t('Net distance', 'المسافة الصافية'), [texd`\int_0^{3/2}\frac1\pi\left(\frac12+\sin(\pi t)\right)dt`, texd`=\frac1\pi\left[\frac t2-\frac1\pi\cos(\pi t)\right]_0^{3/2}`, texd`=\frac3{4\pi}+\frac1{\pi^2}\approx0.340\text{ m}`], true)}`),

        page(html`
          <${H2}>${t('Now the total distance', 'ودلوقتي المسافة الكلية')}</${H2}>
          ${ex(t('When does it turn?', 'بيلف إمتى؟'), [texd`\sin(\pi t)=-\frac12\Rightarrow\pi t=\frac{7\pi}6\Rightarrow t=\frac76`, t('Before it v is positive, after it negative.', 'قبلها السرعة موجبة، وبعدها سالبة.')])}
          ${ex(t('Two pieces', 'جزئين'), [texd`D_1=\frac1\pi\left(\frac7{12}+\frac{\sqrt3}{2\pi}+\frac1\pi\right)\approx0.375`, texd`D_2=\frac1\pi\left|\frac34-\frac7{12}-\frac{\sqrt3}{2\pi}\right|\approx0.035`, texd`D_1+D_2\approx0.409\text{ m}`], true)}
          <${P} small=${true}>${X('‡ Two printed signs are wrong, since ' + tex`\cos\frac{7\pi}6=-\frac{\sqrt3}2` + ': the first bracket needs ' + tex`-\frac1\pi\cos\frac{7\pi}6` + ', and in the last line the term ' + tex`\frac1\pi\frac{\sqrt3}2` + ' inside the absolute value needs a minus. The answer 0.409 is right.', '‡ فيه إشارتين مطبوعين غلط، لأن ' + tex`\cos\frac{7\pi}6=-\frac{\sqrt3}2` + ': القوس الأول محتاج ' + tex`-\frac1\pi\cos\frac{7\pi}6` + '، وفي آخر سطر الحد ' + tex`\frac1\pi\frac{\sqrt3}2` + ' جوه القيمة المطلقة محتاج سالب. والناتج 0.409 مظبوط.')}</${P}>`),

        page(html`
          <${H1}>${t('From area to volume', 'من المساحة للحجم')}</${H1}>
          <${Def}>${X('If A is the <b>cross-sectional area</b> of the solid:' + texd`V=\int_a^bA(x)\,dx` + texd`V=\int_c^dA(y)\,dy`, 'لو A هي <b>مساحة المقطع</b> بتاع المجسم:' + texd`V=\int_a^bA(x)\,dx` + texd`V=\int_c^dA(y)\,dy`)}</${Def}>
          <${P} small=${true}>${X('Use A(x) or A(y) according to the method and the axis of rotation. Disks and washers are special cases of this rule.', 'تختار <bdi dir="ltr">A(x)</bdi> ولا <bdi dir="ltr">A(y)</bdi> على حسب الطريقة ومحور الدوران. والـ disks والـ washers حالات خاصة من القاعدة دي.')}</${P}>
          <${OL} items=${A ? ['شكل الشريحة إيه؟ مربع، مثلث، دايرة.', 'اكتب ضلعها أو نصف قطرها بدلالة x أو y.', 'اكتب <b>مساحتها</b>.', 'كامل من أول شريحة لآخر شريحة.'] : ['What shape is one slice? Square, triangle, circle.', 'Write its side or radius in terms of x (or y).', 'Write its <b>area</b>.', 'Integrate from the first slice to the last one.']} />
          <${Hand}>${t('Slices of bread again!', 'رجعنا لشرايح التوست!')}</${Hand}>`, t('Cross-sections', 'المقاطع')),

        page(html`
          <${H2}>${t('Book Example 1: a pyramid', 'الكتاب مثال 1: هرم')}</${H2}>
          <${P} small=${true}>${X('Square base 20 m on a side, 20 m tall. Replace it by thin boxes.', 'قاعدته مربع ضلعه 20 متر وارتفاعه 20 متر. نبدّله بصناديق رفيعة.')}</${P}>
          <svg className="hf-calc8-svg hf-in" viewBox="0 0 320 122" role="img" aria-label="The pyramid from the front, made of thin boxes" dir="ltr">${Array.from({ length: 10 }, (_, i) => html`<rect key=${i} x=${100 - 5 * (10 - i - .5)} y=${108 - 10 * (i + 1)} width=${10 * (10 - i - .5)} height="10" fill="var(--hf-k)" fillOpacity=${i === 4 ? .7 : .2} stroke="var(--hf-k)" />`)}<path className="l" d="M50 108L100 8L150 108Z" /><path className="g" d="M129 63H178M30 108V8M26 108h8M26 8h8" /><text x="184" y="60">box at height y:</text><text x="184" y="78">2x by 2x by Δy</text><text x="6" y="62">20</text><text x="100" y="121" textAnchor="middle">20</text></svg>
          ${ex(t('The side of the triangle: ' + tex`x=10-\frac y2`, 'من ضلع المثلث: ' + tex`x=10-\frac y2`), [t('(10 at the bottom, 0 at the top.)', 'يعني 10 تحت و 0 فوق.'), texd`V=\int_0^{20}4\left(10-\frac y2\right)^2dy`, texd`=\int_0^{20}(20-y)^2\,dy=\left[-\frac{(20-y)^3}3\right]_0^{20}`, texd`=0+\frac{20^3}3=\frac{8000}3\text{ m}^3`], true)}
          <${P} small=${true}>${X('School rule, a third of height times base: ' + tex`\frac13(20)(400)=\frac{8000}3` + '.', 'وقانون المدرسة، تلت الارتفاع في القاعدة: ' + tex`\frac13(20)(400)=\frac{8000}3` + '.')}</${P}>`),

        page(html`
          <${H2}>${t('Book Example 2: triangles', 'الكتاب مثال 2: مثلثات')}</${H2}>
          <${P} small=${true}>${X('The base is the region between ' + tex`f=x^2-1` + ' and ' + tex`g=-x^2+1` + '. Cross-sections perpendicular to the x-axis are <b>equilateral triangles</b>.', 'القاعدة هي المنطقة بين ' + tex`f=x^2-1` + ' و ' + tex`g=-x^2+1` + '. والمقاطع العمودية على محور x <b>مثلثات متساوية الأضلاع</b>.')}</${P}>
          ${ex(t('One slice', 'شريحة واحدة'), [t('Side:', 'الضلع:'), texd`(1-x^2)-(x^2-1)=2(1-x^2)`, t('Height, ' + tex`\frac{\sqrt3}2` + ' times the side: ' + tex`\sqrt3(1-x^2)`, 'الارتفاع ' + tex`\frac{\sqrt3}2` + ' من الضلع: ' + tex`\sqrt3(1-x^2)`), texd`A(x)=\frac12\cdot2(1-x^2)\cdot\sqrt3(1-x^2)`])}
          ${ex(t('Add them', 'اجمعهم'), [texd`V=\int_{-1}^1\sqrt3(1-x^2)^2\,dx`, texd`=\sqrt3\int_{-1}^1(1-2x^2+x^4)\,dx`, texd`=\sqrt3\cdot2\left(1-\frac23+\frac15\right)=\frac{16}{15}\sqrt3`], true)}`),
        page(html`
          <${H1}>${t('Spin it: the method of disks', 'لفّها: طريقة الـ disks')}</${H1}>
          <${P} small=${true}>${X('Take the region under ' + tex`y=f(x)\ge0` + ', f continuous, and revolve it about the x-axis: a <b>solid of revolution</b>. Cut perpendicular to the axis: every cross-section is a <b>circular disk</b> with ' + tex`r=f(x)` + ' and area ' + tex`\pi r^2` + '.', 'خد المنطقة تحت ' + tex`y=f(x)\ge0` + ' (والـ f متصلة) ولفها حوالين محور x: الناتج اسمه <b>solid of revolution</b>. اقطعه عمودي على المحور: كل مقطع <b>قرص</b> نصف قطره ' + tex`r=f(x)` + ' ومساحته ' + tex`\pi r^2` + '.')}</${P}>
          <${Def}>${X('<b>About the x-axis</b>, ' + tex`a\le x\le b` + ':' + texd`V=\int_a^b\pi[f(x)]^2\,dx` + '<b>About the y-axis</b>: the region between the y-axis and ' + tex`x=g(y)` + ', ' + tex`c\le y\le d` + ':' + texd`V=\int_c^d\pi[g(y)]^2\,dy`, '<b>حوالين محور x</b> لما ' + tex`a\le x\le b` + ':' + texd`V=\int_a^b\pi[f(x)]^2\,dx` + '<b>حوالين محور y</b>: المنطقة بين محور y و ' + tex`x=g(y)` + ' لما ' + tex`c\le y\le d` + ':' + texd`V=\int_c^d\pi[g(y)]^2\,dy`)}</${Def}>`, t('Disks', 'الـ disks')),

        page(html`<${Fig} name="ca-disk" head=${t('Three solids made of disks', 'تلات مجسمات من أقراص')} />`),

        page(html`
          <${H2}>${t('The method, and Example 2.11', 'الطريقة، ومثال 2.11')}</${H2}>
          <${OL} items=${A ? ['ارسم، واتأكد إن المنطقة <b>لازقة في المحور</b> كلها من غير فراغ.', 'الحدود على طول المحور.', 'نصف القطر = المسافة من المحور للمنحنى.', '<b>ربّع نصف القطر الأول</b> وبعدين كامل، وسيب ' + tex`\pi` + ' بره.'] : ['Sketch, and check that the region <b>touches the axis</b> everywhere (no gap).', 'Limits along the axis.', 'Radius = distance from the axis to the curve.', '<b>Square the radius first</b>, then integrate. Keep ' + tex`\pi` + ' outside.']} />
          ${ex(t('Under ' + tex`y=\sqrt x` + ' on [0, 4], about the x-axis', 'تحت ' + tex`y=\sqrt x` + ' على <bdi dir="ltr">[0, 4]</bdi> حوالين محور x'), [texd`V=\int_0^4\pi(\sqrt x)^2\,dx=\pi\int_0^4x\,dx`, texd`=\pi\left[\frac{x^2}2\right]_0^4=8\pi`], true)}
          <${Talk} who="lens">${X('Wrong options love two slips: the radius not squared, and a lost ' + tex`\pi` + '.', 'الاختيارات الغلط بتحب غلطتين: نصف قطر مش متربّع، و ' + tex`\pi` + ' ضايعة.')}</${Talk}>`),

        page(html`
          <${H2}>${t('Where the cone formula comes from', 'قانون المخروط جاي منين؟')}</${H2}>
          ${ex(t('Book Ex 3: base radius 10, height 20', 'الكتاب مثال 3: نصف قطر القاعدة 10 والارتفاع 20'), [t('Rotate the line ' + tex`y=\frac x2` + ', ' + tex`0\le x\le20` + ', about the x-axis.', 'لف الخط ' + tex`y=\frac x2` + ' لما ' + tex`0\le x\le20` + ' حوالين محور x.'), texd`V=\int_0^{20}\pi\frac{x^2}4\,dx`, texd`=\frac\pi4\cdot\frac{20^3}3=\frac{2000\pi}3`], true)}
          ${ex(t('Any cone, radius r and height h: rotate ' + tex`y=\frac rhx`, 'أي مخروط نصف قطره r وارتفاعه h: لف ' + tex`y=\frac rhx`), [texd`V=\int_0^h\pi\frac{r^2}{h^2}x^2\,dx`, texd`=\frac{\pi r^2}{h^2}\cdot\frac{h^3}3=\frac{\pi r^2h}3`])}
          <${Hand}>${t('The school formula, and now you can prove it.', 'قانون المدرسة، ودلوقتي تقدر تثبته.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Open the square carefully', 'افتح التربيع بالراحة')}</${H2}>
          <${P} small=${true}>${X('Revision 2: rotate the region bounded by ' + tex`y=x^2-4x+5` + ', x = 1, x = 4 and the x-axis about the x-axis.', 'المراجعة التانية: لف المنطقة بين ' + tex`y=x^2-4x+5` + ' و ' + tex`x=1` + ' و ' + tex`x=4` + ' ومحور x حوالين محور x.')}</${P}>
          ${ex(t('The square: ' + tex`(x^2-4x+5)^2`, 'التربيع: ' + tex`(x^2-4x+5)^2`), [t('Squares: ' + tex`x^4+16x^2+25`, 'المربعات: ' + tex`x^4+16x^2+25`), t('Double products: ' + tex`-8x^3+10x^2-40x`, 'ضعف حواصل الضرب: ' + tex`-8x^3+10x^2-40x`), texd`x^4-8x^3+26x^2-40x+25`])}
          ${ex(t('The volume', 'الحجم'), [texd`F=\frac{x^5}5-2x^4+\frac{26x^3}3-20x^2+25x`, texd`V=\pi\big(F(4)-F(1)\big)`, texd`=\pi\left(\frac{412}{15}-\frac{178}{15}\right)=\frac{78\pi}5`], true)}`),

        page(html`
          ${written('w-vol', t('Written, final 2017/18', 'سؤال مقالي، فاينل 2017/18'), 'Find the volume of the solid of revolution obtained by revolving the region bounded by ' + tex`y=x^2+1` + ' and the lines x = 1, x = 5 about the x axis.', 'هات حجم المجسم الناتج من دوران المنطقة بين ' + tex`y=x^2+1` + ' والخطين ' + tex`x=1` + ' و ' + tex`x=5` + ' حوالين محور x.', [
            t('Disks: the radius is y.', 'طريقة الـ disks، ونصف القطر هو y.'), texd`V=\pi\int_1^5(x^2+1)^2\,dx`, texd`=\pi\int_1^5(x^4+2x^2+1)\,dx`, texd`=\pi\left[\frac{x^5}5+\frac{2x^3}3+x\right]_1^5`, texd`=\pi\left(\frac{3124}5+\frac{248}3+4\right)`, texd`=\frac{10672}{15}\pi\approx2235.1`])}
          <${Hand}>${t('Square first: x⁴ + 2x² + 1, not x⁴ + 1.', 'ربّع صح: الحد اللي في النص مهم!')}</${Hand}>`),

        page(html`
          <${H1}>${t('A gap makes a hole', 'الفراغ بيعمل فتحة')}</${H1}>
          <${P} small=${true}>${X('If the region does <b>not</b> touch the axis, the solid has a <b>cavity</b>. A cross-section is a ring (a <b>washer</b>). Revision 2 calls it the <b>Method of Rings</b>.', 'لو المنطقة <b>مش</b> لازقة في المحور، المجسم هيبقى فيه <b>فتحة</b> (cavity). المقطع حلقة، يعني <b>washer</b>. والمراجعة التانية مسمياها <b>Method of Rings</b>.')}</${P}>
          <${Def}>${X('F is the far curve, h the near one. <b>About the x-axis</b>:' + texd`V=\pi\int_a^b\Big([F(x)]^2-[h(x)]^2\Big)dx` + '<b>About the y-axis</b>:' + texd`V=\pi\int_a^b\Big([F(y)]^2-[h(y)]^2\Big)dy`, 'الـ F المنحنى البعيد والـ h القريب. <b>حوالين محور x</b>:' + texd`V=\pi\int_a^b\Big([F(x)]^2-[h(x)]^2\Big)dx` + '<b>حوالين محور y</b>:' + texd`V=\pi\int_a^b\Big([F(y)]^2-[h(y)]^2\Big)dy`)}</${Def}>
          <${P} small=${true}>${X('The first uses vertical slices, the second horizontal ones. In words: (outer radius)² − (inner radius)².', 'الأولى شرايح رأسية، والتانية أفقية. وبالكلام: مربع الكبير ناقص مربع الصغير.')}</${P}>`, t('Washers', 'الـ washers')),

        page(html`<${Fig} name="ca-washer" head=${t('Slide the slice and watch the ring', 'حرّك الشريحة وشوف الحلقة')} />`),

        page(html`
          <${H2}>${t('The method, and Example 2.12', 'الطريقة، ومثال 2.12')}</${H2}>
          <${OL} items=${A ? ['ارسم.', 'الحدود هي طرفين المنطقة على طول المحور.', 'الكبير: المسافة للمنحنى <b>البعيد</b>. الصغير: <b>للقريب</b>.', 'ربّع كل واحد <b>لوحده</b>، اطرح، كامل.'] : ['Sketch.', 'Limits: the ends of the region along the axis.', 'Outer radius: to the <b>far</b> curve. Inner radius: to the <b>near</b> curve.', 'Square each one <b>separately</b>, subtract, integrate.']} />
          ${ex(t(tex`y=\frac14x^2` + ', x = 0, y = 1, about the x-axis', 'المنطقة ' + tex`y=\frac14x^2` + ' و ' + tex`x=0` + ' و ' + tex`y=1` + ' حوالين محور x'), [t('The curve reaches y = 1 at x = 2. Outer 1, inner ' + tex`\frac{x^2}4` + '.', 'المنحنى بيوصل لـ 1 عند 2. الكبير 1 والصغير ' + tex`\frac{x^2}4` + '.'), texd`V=\pi\int_0^2\left(1^2-\Big(\frac{x^2}4\Big)^2\right)dx`, texd`=\pi\int_0^2\left(1-\frac{x^4}{16}\right)dx=\pi\left[x-\frac{x^5}{80}\right]_0^2`, texd`=\pi\left(2-\frac{32}{80}\right)=\frac85\pi`], true)}
          <${Hand} red=${true}>${X(tex`(R-r)^2` + ' is not ' + tex`R^2-r^2` + '!', 'أوعى تكتب ' + tex`(R-r)^2` + '!')}</${Hand}>`),

        page(html`
          <${H2}>${t('A cone with a horn inside', 'مخروط جواه بوق')}</${H2}>
          ${ex(t('Book Ex 4: between ' + tex`y=x^2` + ' and ' + tex`y=x` + ', about the x-axis', 'الكتاب مثال 4: بين ' + tex`y=x^2` + ' و ' + tex`y=x` + ' حوالين محور x'), [t('They meet at 0 and 1. Outside: a cone, radius x. The hole: a horn, radius ' + tex`x^2` + '.', 'التقاطع عند 0 و 1. بره مخروط نصف قطره x، والفتحة بوق نصف قطرها ' + tex`x^2` + '.'), texd`V=\int_0^1(\pi x^2-\pi x^4)\,dx`, texd`=\pi\left[\frac{x^3}3-\frac{x^5}5\right]_0^1=\frac{2\pi}{15}`], true)}
          ${ex(t('The same by subtracting two solids', 'نفسها بطرح مجسمين'), [t('Cone ' + tex`\frac\pi3` + ', horn ' + tex`\int_0^1\pi x^4\,dx=\frac\pi5` + ':', 'المخروط ' + tex`\frac\pi3` + ' والبوق ' + tex`\int_0^1\pi x^4\,dx=\frac\pi5` + ':'), texd`\frac\pi3-\frac\pi5=\frac{2\pi}{15}`])}
          <${Box} kind="brain">${S('Why are the disks of the cone and the disks of the horn subtracted, not multiplied or divided?', 'ليه بنطرح أقراص البوق من أقراص المخروط؟')} ${S('Because the horn is material that was taken away, slice by slice.', 'عشان البوق حتة اتشالت من المخروط، شريحة بشريحة.')}</${Box}>`),

        page(html`${exam(rq('r-vol', 4, /ontheinterval\[0,4\]/, /y=14x2,x=0/, /xisrotatedaround/), t('Lecture and book examples', 'أمثلة المحاضرة والكتاب'))}`),
        page(html`
          <${H1}>${t('What if the axis moves?', 'ولو المحور اتحرك؟')}</${H1}>
          <${Def}>${X('Only the <b>radii</b> change. Measure them from the <b>line of rotation</b>, not from the axis.', 'اللي بيتغير <b>أنصاف الأقطار</b> بس. وبتتقاس من <b>خط الدوران</b>، مش من المحور.')}</${Def}>
          <${TB} head=${true} cols="1.2fr 1fr .8fr" rows=${[[t('about', 'حوالين'), t('radius', 'نصف القطر'), t('washers', 'التكامل')], [t('horizontal ' + tex`y=k`, 'خط أفقي ' + tex`y=k`), tex`|y-k|`, 'dx'], [t('vertical ' + tex`x=k`, 'خط رأسي ' + tex`x=k`), tex`|x-k|`, 'dy']]} />
          <${P} small=${true}>${X('<b>Example 2.13.</b> R is bounded by ' + tex`y=4-x^2` + ' and y = 0. Revolve R about the line <b>x = 3</b>.', '<b>مثال 2.13:</b> المنطقة R بين ' + tex`y=4-x^2` + ' و ' + tex`y=0` + '. لفها حوالين الخط ' + tex`x=3` + '.')}</${P}>
          <${P} small=${true}>${X('<b>Sketch:</b> a hill from x = −2 to x = 2, height 4. The line stands to its right, so the solid is a <b>ring-shaped cake</b> with a hole. The slices are horizontal, y from 0 to 4.', '<b>الرسمة:</b> تل من <bdi dir="ltr">−2</bdi> لـ 2 ارتفاعه 4، والخط واقف على يمينه، فالمجسم زي <b>كيكة مخرومة من النص</b>. الشرايح أفقية والـ y من 0 لـ 4.')}</${P}>`, t('Other lines of rotation', 'خطوط دوران تانية')),

        page(html`<${Fig} name="ca-axis" head=${t('Two radii from one line', 'نصفين قطر من خط واحد')} />`),

        page(html`
          <${H2}>${t('Example 2.13, every step', 'مثال 2.13 بكل الخطوات')}</${H2}>
          ${ex(t('Radii, from ' + tex`x=\pm\sqrt{4-y}`, 'أنصاف الأقطار من ' + tex`x=\pm\sqrt{4-y}`), [t('Outer: to the <b>left</b> half. Inner: to the <b>right</b> half.', 'الكبير للنص <b>الشمال</b>، والصغير للنص <b>اليمين</b>.'), texd`r_O=3-(-\sqrt{4-y})=3+\sqrt{4-y}`, texd`r_I=3-\sqrt{4-y}`])}
          ${ex(t('With ' + tex`q=\sqrt{4-y}` + ': ' + tex`(3+q)^2-(3-q)^2=12q`, 'لو ' + tex`q=\sqrt{4-y}` + ' يبقى ' + tex`(3+q)^2-(3-q)^2=12q`), [texd`V=\pi\int_0^4\left(r_O^2-r_I^2\right)dy`, texd`=12\pi\int_0^4\sqrt{4-y}\,dy`, texd`=12\pi\left[-\frac23(4-y)^{3/2}\right]_0^4`, texd`=12\pi\cdot\frac{16}3=64\pi`], true)}
          <${P} small=${true}>${X('The lecture gives only the answer ' + tex`64\pi` + '.', 'المحاضرة كاتبة الناتج ' + tex`64\pi` + ' بس.')}</${P}>`),

        page(html`
          ${exam(rq('r-ax', 2, /revolvedabouttheline/), fromLec)}
          ${ex(t('Our model ‡: the same region about ' + tex`y=-1`, 'نموذج من عندنا ‡: نفس المنطقة حوالين ' + tex`y=-1`), [t('The radii are vertical: outer ' + tex`(4-x^2)-(-1)=5-x^2` + ', inner ' + tex`0-(-1)=1` + '.', 'أنصاف الأقطار رأسية: الكبير ' + tex`(4-x^2)-(-1)=5-x^2` + ' والصغير ' + tex`0-(-1)=1` + '.'), texd`V=\pi\int_{-2}^{2}\big((5-x^2)^2-1\big)dx`, texd`=\frac{832}{15}\pi`], true)}`),

        page(html`
          <${H1}>${t('Peel it like an onion: shells', 'قشّرها زي البصلة: الـ shells')}</${H1}>
          <${P} small=${true}>${X('Rotate a <b>vertical</b> strip about the <b>y-axis</b>: you get a thin tube, a <b>shell</b>. Cut it and unroll it into a flat sheet: ' + tex`\Delta x` + ' thick, ' + tex`f(x_i)-g(x_i)` + ' tall, ' + tex`2\pi x_i` + ' wide (the circumference).', 'لف شريحة <b>رأسية</b> حوالين <b>محور y</b>: هتطلع أنبوبة رفيعة اسمها <b>shell</b>. قصها وافردها تبقى ورقة: سمكها ' + tex`\Delta x` + ' وارتفاعها ' + tex`f(x_i)-g(x_i)` + ' وعرضها ' + tex`2\pi x_i` + '، وهو المحيط.')}</${P}>
          <${Def}>${X(texd`V=\int_a^b2\pi x\big(f(x)-g(x)\big)dx`, texd`V=\int_a^b2\pi x\big(f(x)-g(x)\big)dx`)}</${Def}>
          <${OL} items=${A ? ['ارسم شريحة <b>موازية</b> لمحور الدوران.', 'نصف القطر: المسافة من الشريحة للمحور.', 'الارتفاع: فوق ناقص تحت.', 'كامل ' + tex`2\pi(\text{radius})(\text{height})` + '. <b>مفيش تربيع هنا.</b>'] : ['Draw a strip <b>parallel</b> to the axis of rotation.', 'Radius: distance from the strip to the axis.', 'Height: upper minus lower.', 'Integrate ' + tex`2\pi(\text{radius})(\text{height})` + '. <b>No square here.</b>']} />
          <${Hand}>${t('The onion is our picture, not the slides\'.', 'البصلة تشبيه من عندنا، مش من السلايدز.')}</${Hand}>`, t('Shells', 'الـ shells')),

        page(html`<${Fig} name="ca-shell" head=${t('A tube, then a flat sheet', 'أنبوبة، وبعدين ورقة مفرودة')} />`),

        page(html`
          <${H2}>${t('Shells: one integral', 'بالـ shells: تكامل واحد')}</${H2}>
          <${P} small=${true}>${X('Book: the region between ' + tex`f=x+1` + ' and ' + tex`g=(x-1)^2` + ' is rotated about the <b>y-axis</b>. They meet at 0 and 3.', 'الكتاب: المنطقة بين ' + tex`f=x+1` + ' و ' + tex`g=(x-1)^2` + ' بتلف حوالين <b>محور y</b>. والتقاطع عند 0 و 3.')}</${P}>
          ${ex(t('This is also book exercise 2', 'وده كمان تمرين 2 في الكتاب'), [t('The height:', 'الارتفاع:'), texd`x+1-(x^2-2x+1)=3x-x^2`, texd`V=\int_0^32\pi x\big(x+1-(x-1)^2\big)dx`, texd`=2\pi\int_0^3(3x^2-x^3)\,dx`, texd`=2\pi\left[x^3-\frac{x^4}4\right]_0^3`, texd`=2\pi\left(27-\frac{81}4\right)=\frac{27}2\pi`], true)}
          <${Talk} who="lens">${X('The book does it with washers too. Turn the page to see the pain.', 'الكتاب حلها بالـ washers كمان. اقلب الصفحة وشوف العذاب.')}</${Talk}>`),

        page(html`
          <${H2}>${t('Washers: two integrals (exercise 1)', 'بالـ washers: تكاملين (تمرين 1)')}</${H2}>
          <${P} small=${true}>${X('Two kinds of horizontal strips. ' + tex`0\le y\le1` + ': both ends on the parabola. ' + tex`1\le y\le4` + ': from the line to the parabola.', 'فيه نوعين من الشرايح الأفقية. لما ' + tex`0\le y\le1` + ' الطرفين على الـ parabola. ولما ' + tex`1\le y\le4` + ' من الخط للـ parabola.')}</${P}>
          ${ex(null, [texd`V_1=\pi\int_0^1\!\big((1+\sqrt y)^2-(1-\sqrt y)^2\big)dy`, texd`=\pi\int_0^14\sqrt y\,dy=\pi\left[\frac83y^{3/2}\right]_0^1=\frac83\pi`])}
          ${ex(null, [texd`V_2=\pi\int_1^4\big((1+\sqrt y)^2-(y-1)^2\big)dy`, texd`=\pi\int_1^4(2\sqrt y+3y-y^2)\,dy`, texd`=\pi\left[\frac43y^{3/2}+\frac{3y^2}2-\frac{y^3}3\right]_1^4`, texd`=\pi\left(\frac{40}3-\frac52\right)=\frac{65}6\pi`, t('Add them:', 'اجمعهم:'), texd`\frac{16}6\pi+\frac{65}6\pi=\frac{81}6\pi=\frac{27}2\pi`], true)}`),

        page(html`
          <${H2}>${t('Both methods, same solid', 'الطريقتين على نفس المجسم')}</${H2}>
          <${P} small=${true}>${X('Book Example 5, exercises 3 and 4: under ' + tex`y=1-x^2` + ', ' + tex`0\le x\le1` + ', about the <b>x-axis</b>.', 'الكتاب مثال 5 وتمرين 3 و 4: تحت ' + tex`y=1-x^2` + ' لما ' + tex`0\le x\le1` + ' حوالين <b>محور x</b>.')}</${P}>
          ${ex(t('Disks: vertical strips, radius ' + tex`1-x^2`, 'الـ disks: شرايح رأسية، نصف القطر ' + tex`1-x^2`), [texd`\int_0^1\pi(1-x^2)^2\,dx=\pi\left[x-\frac{2x^3}3+\frac{x^5}5\right]_0^1`, texd`=\pi\left(1-\frac23+\frac15\right)=\frac8{15}\pi`], true)}
          ${ex(t('Shells: horizontal strips, radius y, length ' + tex`\sqrt{1-y}`, 'الـ shells: شرايح أفقية، نصف القطر y والطول ' + tex`\sqrt{1-y}`), [texd`\int_0^12\pi y\sqrt{1-y}\,dy`, t('Put ' + tex`u=1-y` + ', ' + tex`dy=-du` + ' (Lecture 9):', 'حط ' + tex`u=1-y` + ' و ' + tex`dy=-du` + ' (محاضرة 9):'), texd`=2\pi\int_0^1(1-u)\sqrt u\,du`, texd`=2\pi\left[\frac23u^{3/2}-\frac25u^{5/2}\right]_0^1`, texd`=2\pi\cdot\frac4{15}=\frac8{15}\pi`])}`),

        page(html`
          <${H1}>${t('Disk or shell?', 'تختار disk ولا shell؟')}</${H1}>
          <${TB} head=${true} cols="1fr 1fr 1fr" rows=${[['', t('Disk, washer', 'الـ disk والـ washer'), t('Shell', 'الـ shell')], [t('The strip is', 'الشريحة'), t('perpendicular to the axis', 'عمودية على المحور'), t('parallel to the axis', 'موازية للمحور')], [t('About the x-axis', 'حوالين محور x'), 'dx', 'dy'], [t('About the y-axis', 'حوالين محور y'), 'dy', 'dx'], [t('Inside', 'جوه التكامل'), tex`\pi(R^2-r^2)`, tex`2\pi\,r\,h`]]} />
          <${P} small=${true}>${X('Both always give the <b>same volume</b>. Think about both before you start, and take the one with one easy integral.', 'الاتنين دايما بيدّوا <b>نفس الحجم</b>. فكّر فيهم الاتنين قبل ما تبدأ، وخد اللي بتكامل واحد سهل.')}</${P}>
          <${Dumb} qa=${A ? [['ليه الـ shell مافيهوش تربيع؟', 'عشان بتجمع <b>ورق مفرود</b>: عرض في ارتفاع. التربيع بييجي من مساحة الدايرة بس.']] : [['Why is there no square in a shell?', 'You add <b>flat sheets</b>: width times height. The square belongs to the area of a circle.']]} />`),

        page(html`
          <${H2}>${t('Pick the tool', 'اختار الأداة')}</${H2}>
          <${Box} kind="pencil"><${Sort} id="s-tool" bins=${[['D', 'disk'], ['W', 'washer'], ['S', 'shell']]} items=${[
            [t('Region touches the axis, slice perpendicular to it', 'المنطقة لازقة في المحور والشريحة عمودية عليه'), 0], [t('Region has a gap from the axis, slice perpendicular', 'فيه فراغ عند المحور والشريحة عمودية'), 1], [t('Strip parallel to the axis', 'الشريحة موازية للمحور'), 2],
            [t('Under ' + tex`y=\sqrt x` + ', about the x-axis, dx', 'تحت ' + tex`y=\sqrt x` + ' حوالين محور x مع dx'), 0], [t('Between ' + tex`y=x^2` + ' and ' + tex`y=x` + ', about the x-axis, dx', 'بين ' + tex`y=x^2` + ' و ' + tex`y=x` + ' حوالين محور x مع dx'), 1], [t('About the y-axis, but integrating dx', 'حوالين محور y بس التكامل dx'), 2]]} /></${Box}>
          <${Hand}>${t('Our own drill.', 'التدريب ده من عندنا.')}</${Hand}>`),

        page(html`
          <${H1}>${t('The book exercise: 5 and 6', 'تمرين الكتاب: 5 و 6')}</${H1}>
          ${ex(t('5. ' + tex`x+y=2` + ' and the two axes, about the x-axis', 'تمرين 5: ' + tex`x+y=2` + ' مع المحورين، حوالين محور x'), [t('A triangle, radius ' + tex`y=2-x` + ', x from 0 to 2: disks.', 'مثلث نصف قطره ' + tex`y=2-x` + ' والـ x من 0 لـ 2، يعني disks.'), texd`V=\pi\int_0^2(2-x)^2\,dx=\pi\left[-\frac{(2-x)^3}3\right]_0^2`, texd`=\frac83\pi`, t('Check: a cone with r = h = 2, ' + tex`\frac{\pi r^2h}3=\frac{8\pi}3` + '.', 'اتأكد: مخروط نصف قطره 2 وارتفاعه 2، ' + tex`\frac{\pi r^2h}3=\frac{8\pi}3` + '.')], true)}
          ${ex(t('6. ' + tex`y=x-x^2` + ' and the x-axis, about the x-axis', 'تمرين 6: ' + tex`y=x-x^2` + ' ومحور x، حوالين محور x'), [t(tex`x(1-x)=0` + ': limits 0 and 1. Disks, radius ' + tex`x-x^2` + '.', 'الحدود 0 و 1 من ' + tex`x(1-x)=0` + '. ونصف القطر ' + tex`x-x^2` + '.'), texd`V=\pi\int_0^1(x^2-2x^3+x^4)\,dx`, texd`=\pi\left(\frac13-\frac12+\frac15\right)=\frac\pi{30}`])}`, t('The book exercise', 'تمرين الكتاب')),

        page(html`
          <${H2}>${t('7: which side of the curve?', 'تمرين 7: أنهي ناحية من المنحنى؟')}</${H2}>
          <${P} small=${true}>${X('Bounded by ' + tex`y=\sqrt{\sin x}` + ' between x = 0 and ' + tex`x=\frac\pi2` + ', the y-axis and the line y = 1, about the x-axis.', 'المنطقة بين ' + tex`y=\sqrt{\sin x}` + ' من 0 لـ ' + tex`\frac\pi2` + ' ومحور y والخط ' + tex`y=1` + '، حوالين محور x.')}</${P}>
          <svg className="hf-calc8-svg hf-in" viewBox="0 0 320 112" role="img" aria-label="The region above the curve and under the line y = 1" dir="ltr"><path d=${'M60 14' + Array.from({ length: 61 }, (_, i) => 'L' + (60 + i / 60 * 157).toFixed(1) + ' ' + (92 - 78 * Math.sqrt(Math.sin(i / 60 * Math.PI / 2))).toFixed(1)).join('') + 'Z'} fill="var(--hf-k)" fillOpacity=".28" /><path className="g" d="M44 92H262M60 106V4" /><path className="l" d="M60 14H217" /><path className="c" d=${Array.from({ length: 61 }, (_, i) => (i ? 'L' : 'M') + (60 + i / 60 * 157).toFixed(1) + ' ' + (92 - 78 * Math.sqrt(Math.sin(i / 60 * Math.PI / 2))).toFixed(1)).join('')} /><text x="226" y="20">y = 1</text><text x="217" y="109" textAnchor="middle">π/2</text><text x="66" y="34">R</text></svg>
          ${ex(t('Washers: outer 1, inner ' + tex`\sqrt{\sin x}`, 'الـ washers: الكبير 1 والصغير ' + tex`\sqrt{\sin x}`), [texd`V=\pi\int_0^{\pi/2}(1-\sin x)\,dx`, texd`=\pi\big[x+\cos x\big]_0^{\pi/2}=\pi\left(\frac\pi2-1\right)`, texd`=\frac{\pi^2}2-\pi\approx1.793`], true)}
          <${Hand}>${t('The y-axis and y = 1 close the region ABOVE the curve.', 'محور y والخط 1 بيقفلوا المنطقة اللي فوق المنحنى.')}</${Hand}>`),

        page(html`${exam(rq('r-bex', 4, /boundedbyx\+y=2/, /sinx/), t('Book exercises 5 and 7', 'تمرين 5 و 7 في الكتاب'))}`),

        page(html`
          <${H2}>${t('8: one region, four axes', 'تمرين 8: منطقة واحدة وأربع محاور')}</${H2}>
          <${P} small=${true}>${X('S: above ' + tex`x^3y=64` + ', below y = 1, left x = 2, right x = 4. So ' + tex`y=\frac{64}{x^3}` + ', from 8 down to 1.', 'المنطقة S: من فوق ' + tex`x^3y=64` + ' ومن تحت ' + tex`y=1` + ' وشمال ' + tex`x=2` + ' ويمين ' + tex`x=4` + '. يبقى ' + tex`y=\frac{64}{x^3}` + '، نازلة من 8 لـ 1.')}</${P}>
          ${ex(t('(a) about the x-axis: washers, inner 1', 'الجزء (a) حوالين محور x بالـ washers، والصغير 1'), [texd`V=\pi\int_2^4\left(\frac{4096}{x^6}-1\right)dx`, texd`=\pi\left[-\frac{4096}{5x^5}-x\right]_2^4`, texd`=\pi\left(\frac{124}5-2\right)=\frac{114}5\pi`], true)}
          ${ex(t('(b) about y = 1: it touches the line, disks', 'الجزء (b) حوالين ' + tex`y=1` + ': لازقة فيه، يعني disks'), [texd`V=\pi\int_2^4\left(\frac{64}{x^3}-1\right)^2dx`, texd`=\pi\int_2^4\left(\frac{4096}{x^6}-\frac{128}{x^3}+1\right)dx`, texd`=\pi\left(\frac{124}5-12+2\right)=\frac{74}5\pi`])}`),

        page(html`
          <${H2}>${t('8, now with shells', 'تمرين 8، والباقي بالـ shells')}</${H2}>
          ${ex(t('(c) about the y-axis: radius x', 'الجزء (c) حوالين محور y: نصف القطر x'), [texd`V=2\pi\int_2^4x\left(\frac{64}{x^3}-1\right)dx`, texd`=2\pi\left[-\frac{64}x-\frac{x^2}2\right]_2^4`, texd`=2\pi(16-6)=20\pi`], true)}
          ${ex(t('(d) about x = 2: the radius is now ' + tex`x-2`, 'الجزء (d) حوالين ' + tex`x=2` + ': نصف القطر بقى ' + tex`x-2`), [t('From (c), the x part gives 10. And ' + tex`\int_2^4\left(\frac{64}{x^3}-1\right)dx=6-2=4` + '.', 'من (c) جزء الـ x بـ 10. وكمان ' + tex`\int_2^4\left(\frac{64}{x^3}-1\right)dx=6-2=4` + '.'), texd`V=2\pi\int_2^4(x-2)\left(\frac{64}{x^3}-1\right)dx`, texd`=2\pi(10-2\cdot4)=4\pi`])}
          <${Hand}>${t('The closer the axis, the smaller the solid: 20π, then 4π.', 'كل ما المحور يقرّب، المجسم بيصغر.')}</${Hand}>`),
        page(html`
          <${H1}>${t('How long is a curve?', 'المنحنى طوله قد إيه؟')}</${H1}>
          <${Def}>${X('The length of ' + tex`y=f(x)` + ' from x = a to x = b is exactly:' + texd`s=\int_a^b\sqrt{1+[f'(x)]^2}\,dx`, 'طول المنحنى ' + tex`y=f(x)` + ' من a لـ b بالظبط:' + texd`s=\int_a^b\sqrt{1+[f'(x)]^2}\,dx`)}</${Def}>
          <${OL} items=${A ? ['هات ' + tex`y'` + '.', 'ربّعها.', 'زوّد 1 وحاول تكتبها <b>مربع كامل</b> عشان الجذر يختفي.', 'كامل من a لـ b.', '<b>اتأكد</b>: مايقلّش عن المسافة المستقيمة بين الطرفين.'] : ['Find ' + tex`y'` + '.', 'Square it.', 'Add 1 and try to write a <b>perfect square</b>, so the root disappears.', 'Integrate from a to b.', '<b>Check</b>: at least the straight distance between the ends.']} />
          <${Box} kind="watch">${S('The lecture warns: <b>very few</b> functions give an integral you can do exactly. For most curves you use a numerical method on a calculator or computer.', 'المحاضرة بتحذّر: <b>دوال قليلة جدا</b> تكاملها بيتحل بالظبط. والباقي بطريقة عددية على الآلة أو الكمبيوتر.')}</${Box}>`, t('Arc length', 'طول المنحنى')),

        page(html`<${Fig} name="ca-cable" head=${t('Measure it with straight pieces', 'قيسه بحتت مستقيمة')} />`),

        page(html`
          <${H2}>${t('Example 2.14: the hanging cable', 'مثال 2.14: الكابل المتعلّق')}</${H2}>
          <${P} small=${true}>${X('Two poles of equal height, 20 feet apart. The shape is a <b>catenary</b>, ' + tex`y=a\cosh\frac xa=\frac a2(e^{x/a}+e^{-x/a})` + '. Here ' + tex`y=5(e^{x/10}+e^{-x/10})` + ', ' + tex`-10\le x\le10` + '.', 'عمودين نفس الارتفاع وبينهم 20 قدم. الشكل اسمه <b>catenary</b>: ' + tex`y=a\cosh\frac xa=\frac a2(e^{x/a}+e^{-x/a})` + '. وهنا ' + tex`y=5(e^{x/10}+e^{-x/10})` + ' لما ' + tex`-10\le x\le10` + '.')}</${P}>
          ${ex(null, [texd`y'=\frac12\left(e^{x/10}-e^{-x/10}\right)`, texd`1+(y')^2=1+\frac14\left(e^{x/5}-2+e^{-x/5}\right)`, texd`=\frac14\left(e^{x/5}+2+e^{-x/5}\right)`, texd`=\left[\frac12\left(e^{x/10}+e^{-x/10}\right)\right]^2`])}
          ${ex(null, [texd`s=\int_{-10}^{10}\frac12\left(e^{x/10}+e^{-x/10}\right)dx`, texd`=\left[5\left(e^{x/10}-e^{-x/10}\right)\right]_{-10}^{10}`, texd`=10(e-e^{-1})\approx23.504\text{ feet}`], true)}`),

        page(html`
          <${H2}>${t('The short way, with cosh', 'الطريق القصير بالـ cosh')}</${H2}>
          <${P} small=${true}>${X('For every catenary the steps are the same:', 'مع أي catenary الخطوات واحدة:')}</${P}>
          ${ex(null, [texd`y=a\cosh\frac xa,\quad y'=\sinh\frac xa`, texd`1+\sinh^2\frac xa=\cosh^2\frac xa`, texd`s=\int_{-b}^{b}\cosh\frac xa\,dx=2a\sinh\frac ba`], true)}
          <${P} small=${true}>${X('With a = 10 and b = 10 it gives ' + tex`20\sinh1` + ', which equals ' + tex`10(e-e^{-1})` + '.', 'لو a بـ 10 و b بـ 10 يطلع ' + tex`20\sinh1` + '، وده هو ' + tex`10(e-e^{-1})` + '.')}</${P}>
          <${Talk} who="dev">${X('How do I know at once that 20 feet is a wrong answer?', 'أعرف من غير حساب إن 20 قدم إجابة غلط إزاي؟')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('20 is the straight distance. A cable that hangs down must be a little longer.', 'الـ 20 هي المسافة المستقيمة. والكابل المتعلّق لازم يكون أطول منها شوية.')}</${Talk}>`),

        page(html`${exam(rq('r-arc', 2, /Acabletakes/, /arclength/), t('Lecture example, and final 2017/18', 'مثال المحاضرة، وفاينل 2017/18'))}`),

        page(html`
          <${H1}>${t('The skin of a solid ‡', 'جلد المجسم ‡')}</${H1}>
          <${P} small=${true}>${X('‡ No lecture file teaches this, but Final 2017/18 asked for it. These are standard facts, not from the slides.', '‡ مفيش ملف محاضرة بيشرح ده، بس فاينل 2017/18 سأل فيه. دي معلومات ثابتة، مش من السلايدز.')}</${P}>
          <${P} small=${true}>${X('Rotate only the <b>curve</b>, not the region. A tiny piece of length ' + tex`\sqrt{1+(y')^2}\,dx` + ' goes round a circle of circumference ' + tex`2\pi y` + ':', 'لف <b>المنحنى</b> بس، مش المنطقة. حتة صغيرة طولها ' + tex`\sqrt{1+(y')^2}\,dx` + ' بتلف على دايرة محيطها ' + tex`2\pi y` + ':')}</${P}>
          <${Def}>${X(texd`S=2\pi\int_a^by\sqrt{1+(y')^2}\,dx`, texd`S=2\pi\int_a^by\sqrt{1+(y')^2}\,dx`)}</${Def}>
          <${OL} items=${A ? ['هات ' + tex`y'` + '.', 'بسّط ' + tex`\sqrt{1+(y')^2}` + '.', 'اضرب في y وبسّط <b>قبل</b> التكامل، لأن غالبا كله بيتشطب.', 'كامل واضرب في ' + tex`2\pi` + '.'] : ['Find ' + tex`y'` + '.', 'Simplify ' + tex`\sqrt{1+(y')^2}` + '.', 'Multiply by y and simplify <b>before</b> integrating; often almost everything cancels.', 'Integrate, times ' + tex`2\pi` + '.']} />`, t('Surface of revolution ‡', 'سطح الدوران ‡')),

        page(html`
          ${written('w-sph', t('Written, final 2017/18', 'سؤال مقالي، فاينل 2017/18'), 'Use integration to find the surface of the sphere.', 'استخدم التكامل وهات مساحة سطح الكرة.', [
            t('Rotate the half circle, ' + tex`-r\le x\le r` + ', about the x-axis: ‡', 'لف نص الدايرة حوالين محور x لما ' + tex`-r\le x\le r` + ': ‡'), texd`y=\sqrt{r^2-x^2},\quad y'=\frac{-x}{\sqrt{r^2-x^2}}`, texd`1+(y')^2=\frac{r^2}{r^2-x^2}`, texd`y\sqrt{1+(y')^2}=r`, texd`S=2\pi\int_{-r}^{r}r\,dx=2\pi r\cdot2r`, texd`S=4\pi r^2`])}
          <${Hand}>${t('The ugly root cancels completely.', 'الجذر الوحش بيتشطب كله.')}</${Hand}>`),

        page(html`
          <${H2}>${t('The side of a cone ‡', 'جنب المخروط ‡')}</${H2}>
          ${ex(t('Rotate ' + tex`y=\frac{3x}4` + ', ' + tex`0\le x\le4` + ': ' + tex`\sqrt{1+\frac9{16}}=\frac54`, 'لف ' + tex`y=\frac{3x}4` + ' لما ' + tex`0\le x\le4` + ': ' + tex`\sqrt{1+\frac9{16}}=\frac54`), [texd`S=2\pi\int_0^4\frac{3x}4\cdot\frac54\,dx`, texd`=\frac{15\pi}8\left[\frac{x^2}2\right]_0^4=15\pi`, t('School rule: ' + tex`\pi r\ell=\pi(3)(5)=15\pi` + '.', 'قانون المدرسة: ' + tex`\pi r\ell=\pi(3)(5)=15\pi` + '.')], true)}
          <${H2}>${t('Do not mix them', 'ماتلخبطش بينهم')}</${H2}>
          <${TB} head=${true} cols=".8fr 1.5fr .8fr" rows=${[['', t('integral', 'التكامل'), t('sphere', 'الكرة')], [t('Volume', 'الحجم'), tex`\pi\int y^2\,dx`, tex`\frac43\pi r^3`], [t('Surface ‡', 'السطح ‡'), tex`2\pi\int y\sqrt{1+(y')^2}\,dx`, tex`4\pi r^2`]]} />`),

        page(html`
          <${H2}>${t('One guest from Lecture 7 ‡', 'ضيف من محاضرة 7 ‡')}</${H2}>
          <${P} small=${true}>${X('The <b>average value</b> of a function is in no lecture file either, but Finals 2017/18 and 2018/19 asked it: the integral divided by the length of the interval. The Lecture 7 notes explain it, at the end of the area section.', 'الـ <b>average value</b> كمان مش في ملفات المحاضرات، بس جه في فاينل 2017/18 و 2018/19: التكامل على طول الفترة. وشرحه في آخر جزء المساحة في محاضرة 7.')}</${P}>
          ${exam(rq('r-avg', 3, /averagevalue/))}`),

        page(html`
          <${Bullets} items=${A ? [
            'كل سؤال: ارسم، حدود، شريحة، كامل.', 'المساحة: فوق ناقص تحت مع dx، ويمين ناقص شمال مع dy.', 'جزء تحت المحور أو تقاطع جوه الفترة: <b>قسّم</b>، واجمع بالموجب.', 'الحركة: ' + tex`\int a` + ' بتدّي v، و ' + tex`\int v` + ' بتدّي s، وزوّد قيمة البداية.', 'الـ net هو ' + tex`\int v\,dt` + '، والـ total هو ' + tex`\int|v|\,dt` + '.', 'الـ disk: ' + tex`\pi\int r^2` + '. والـ washer: ' + tex`\pi\int(R^2-r^2)` + '، وربّع كل واحد لوحده.', 'نصف القطر بيتقاس من <b>خط الدوران</b>.', 'الـ shell: شريحة موازية، ' + tex`2\pi\int(\text{radius})(\text{height})` + '.', 'الطول: ' + tex`\int\sqrt{1+(y')^2}\,dx` + '.', 'السطح ‡: ' + tex`2\pi\int y\sqrt{1+(y')^2}\,dx` + '.'
          ] : [
            'Every question: sketch, limits, one slice, integrate.', 'Area: upper minus lower with dx, right minus left with dy.', 'A part below the axis, or a crossing inside: <b>cut</b>, and add positive parts.', 'Motion: ' + tex`\int a` + ' gives v, ' + tex`\int v` + ' gives s. Add the starting value.', 'Net is ' + tex`\int v\,dt` + '. Total is ' + tex`\int|v|\,dt` + '.', 'Disk: ' + tex`\pi\int r^2` + '. Washer: ' + tex`\pi\int(R^2-r^2)` + ', square each radius alone.', 'Measure the radius from the <b>line of rotation</b>.', 'Shell: parallel strip, ' + tex`2\pi\int(\text{radius})(\text{height})` + '.', 'Length: ' + tex`\int\sqrt{1+(y')^2}\,dx` + '.', 'Surface ‡: ' + tex`2\pi\int y\sqrt{1+(y')^2}\,dx` + '.'
          ]} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('Slice, size, sum', 'قطّع، قيس، اجمع')}</${H1}>
            <${P}>${t('Areas, volumes, lengths and distances: one idea did them all.', 'مساحات وأحجام وأطوال ومسافات: فكرة واحدة حلّتهم كلهم.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [8], t: Date.now() } }}>${t('Take the Lecture 8 quiz', 'حل كويز المحاضرة 8')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 8, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 8, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
