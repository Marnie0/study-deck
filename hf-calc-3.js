// Head First chapter for Calculus Lecture 3 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Straight Lines and the Derivative: slope, the line's equations, tangent and secant, the power rule, the limit definition, the three rules, tangent and normal lines,
// rate of change, higher derivatives, motion, and Sheet 1. Every fact, example and number comes from the lecture's notes; analogies and drills marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.calc = H.chapters.calc || {};
  const { html, T } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-calc3')) {
    const s = document.createElement('style'); s.id = 'hf-css-calc3';
    s.textContent = `
.hfb .hfp math.tml-display{ margin:.28em 0; overflow:hidden; } .hfb .hfp .mw-d{ margin:.2em 0; line-height:1.9; }
.hfb .hfp math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.32em; } .hfb .hfp .hf-mcq math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.16em; } .hfb .hfp .hf-calc3-rp .w math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.1em; } .hfb .hfp .hf-calc3-sh math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.16em; }
.hfb .hf-calc3-ex{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 10px 6px; background:var(--paper); }
.hfb .hf-calc3-ex.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 26%, transparent); }
.hfb .hf-calc3-ex > b.t{ display:block; font:800 13.5px/1.25 var(--body); color:var(--hf-k); margin-bottom:2px; }
.hfb .hf-calc3-ex > p{ margin:0; font-size:14px; line-height:1.4; color:var(--ink); } .hf-ar .hf-calc3-ex > p, .hf-ar .hf-calc3-ex > b.t{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-calc3-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-calc3-tb > span{ padding:4px 8px; font-size:13.8px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; display:flex; align-items:center; }
.hfb .hf-calc3-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-calc3-tb > span.k{ background:var(--hf-grey); font-weight:600; }
.hf-ar .hf-calc3-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-calc3-ol{ display:grid; gap:4px; margin:0; padding:0; list-style:none; counter-reset:c3; }
.hfb .hf-calc3-ol li{ position:relative; padding-left:26px; font-size:14px; line-height:1.38; color:var(--ink); counter-increment:c3; }
.hfb .hf-calc3-ol li::before{ content:counter(c3); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-calc3-ol li{ padding-left:0; padding-right:26px; line-height:1.58; font-family:"IBM Plex Sans Arabic", var(--body); } .hf-ar .hf-calc3-ol li::before{ left:auto; right:0; top:2px; }
.hfb .hf-calc3-rp{ display:grid; gap:4px; direction:ltr; }
.hfb .hf-calc3-rp .q{ margin:0; font:600 13.8px/1.35 var(--body); color:var(--ink); } .hfb .hf-calc3-rp .q small{ font:600 12.5px/1 var(--body); color:var(--graphite); }
.hfb .hf-calc3-rp .os{ display:grid; gap:4px; margin-top:3px; }
.hfb .hf-calc3-rp .tf{ display:grid; grid-template-columns:minmax(0,1fr) 112px; gap:8px; align-items:center; } .hfb .hf-calc3-rp .tf .os{ margin:0; }
.hfb .hf-calc3-rp .os button{ font:600 13.5px/1.2 var(--body); min-height:32px; padding:3px 4px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:center; }
.hfb .hf-calc3-rp .os button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); } .hfb .hf-calc3-rp .os button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 11%, var(--paper)); }
.hfb .hf-calc3-rp .w{ margin:0; min-height:50px; border-left:3px solid var(--hf-k); padding-left:9px; font-size:13.5px; line-height:1.36; color:var(--ink); }
.hf-ar .hf-calc3-rp .w[dir=rtl]{ border-left:0; padding-left:0; border-right:3px solid var(--hf-k); padding-right:9px; font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-calc3-svg text{ direction:ltr; unicode-bidi:isolate; }
.hfb .hf-calc3-svg{ display:block; width:100%; height:auto; } .hfb .hf-calc3-svg text{ fill:var(--ink); font:600 14.5px var(--body); }
.hfb .hf-calc3-svg .c{ fill:none; stroke:var(--hf-k); stroke-width:3; } .hfb .hf-calc3-svg .l{ fill:none; stroke:var(--hf-red); stroke-width:2.4; } .hfb .hf-calc3-svg .g{ fill:none; stroke:var(--graphite); stroke-width:1.3; }
`;
    document.head.appendChild(s);
  }

  const strip = s => String(s).replace(/<[^>]+>/g, '');
  const noref = s => String(s).replace(/\s*\(L\d[^()]*\)\s*$/, '');
  const Ex = ({ t, k, children }) => html`<div className=${'hf-calc3-ex hf-in' + (k ? ' k' : '')}>${t && html`<b className="t">${T(t)}</b>`}${[].concat(children).filter(Boolean).map((x, i) => html`<p key=${i}>${typeof x === 'string' ? T(x) : x}</p>`)}</div>`;
  const TB = ({ cols, rows, head }) => html`<div className="hf-calc3-tb hf-in" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
  const OL = ({ items }) => html`<ol className="hf-calc3-ol hf-in">${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;

  const shortSrc = s => strip(s).replace(/^Exam /, '').replace(/, Exam /g, ', ').replace(/ Model B/g, ' B');
  // several short questions of the doctors on one page: every one is answered on its own, and the reason of the last tap is shown below
  function Rapid({ id, qs, cols = 4 }) {
    const ar = useAr(), [p, setP] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null);
    const why = last == null ? null : ar && qs[last][1] ? qs[last][1][p[last]] : qs[last][0].o[p[last]][1];
    return html`<div className="hf-calc3-rp hf-in">${qs.map(([q], i) => html`<div key=${i} className=${q.o.length === 2 ? 'tf' : ''}><p className="q">${T((i + 1) + '. ' + q.q)} <small>${qs.length === 1 ? strip(q.src) : shortSrc(q.src)}</small></p>
        <div className="os" style=${{ gridTemplateColumns: `repeat(${q.o.length === 2 ? 2 : [].concat(cols)[i] || [].concat(cols)[0]}, minmax(0,1fr))` }}>${q.o.map((o, j) => html`<button key=${j} className=${p[i] == null ? '' : j === q.a ? 'ok' : j === p[i] ? 'no' : ''} aria-pressed=${String(p[i] === j)} onClick=${() => { if (p[i] == null) setP(Object.assign({}, p, { [i]: j })); setLast(i); }}>${T(o[0])}</button>`)}</div></div>`)}
      <p className="w" dir=${ar ? 'rtl' : 'ltr'}>${why ? T((ar ? 'سؤال ' : 'Question ') + (last + 1) + ': ' + noref(why)) : ar ? 'اختار إجابة، والسبب هيظهر هنا.' : 'Pick an answer and the reason appears here.'}</p></div>`;
  }

  H.chapters.calc[3] = {
    title: 'Straight Lines and the Derivative', kicker: 'Chapter 3', run: 'slope, tangent, derivative',
    ar: { title: 'الخط المستقيم والمشتقة', kicker: 'الفصل 3', run: 'الميل والمماس والمشتقة' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, Go } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 3), arQ = ((window.AR && window.AR.calc && window.AR.calc.lectures && window.AR.calc.lectures[3]) || {}).quiz || [];
      const norm = s => strip(s).replace(/[\s\u2061]+/g, '');
      const find = re => lec.quiz.findIndex(x => x.src && re.test(norm(x.q)));   // the doctors' questions; the pattern sees the text without spaces and tags
      const get = re => { const i = find(re), q = lec.quiz[i]; return q ? [Object.assign({}, q, { o: q.o.map(o => [o[0], noref(o[1])]) }), arQ[i] && arQ[i].map(noref)] : null; };
      const mq = (id, re) => { const g = get(re); return g && html`<${MCQ} id=${id} q=${g[0]} why=${g[1]} />`; };
      const rq = (id, cols, ...res) => html`<${Rapid} id=${id} cols=${cols} qs=${res.map(get).filter(Boolean)} />`;
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<p className="hf-p small">${X(en, ar)}</p>`;
      const ex = (tt, lines, k) => html`<${Ex} t=${tt} k=${k}>${lines}</${Ex}>`;
      const exam = (el, title) => html`<${Box} kind="exam" title=${title}>${el}</${Box}>`;
      const fromLec = t('From the lecture', 'من أمثلة المحاضرة'), fromBook = t('From the book', 'من الكتاب'), fromSheet = t('From Sheet 1', 'من أسئلة الشيت الأول');
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('You stand on a hill in the fog. You see only the ground under your feet. Can you still say how <b>steep</b> the hill is, at exactly this spot?', 'إنت واقف على تل والدنيا شبورة، ومش شايف غير الأرض اللي تحت رجلك. تقدر برضه تقول التل <b>مايل قد إيه</b> عند النقطة دي بالظبط؟')}</${Box}>
          <${P} small=${true}>${X('Yes: put a straight stick on the ground and measure the slope of the <b>stick</b>. That stick is the tangent line, and this chapter is about its slope. (Our analogy.)', 'أيوه: حط عصاية مستقيمة على الأرض وقيس ميل <b>العصاية</b>. العصاية دي هي المماس، والفصل كله عن ميلها. (تشبيه من عندنا.)')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('A misprint in the slides or the book, corrected.', 'غلطة مطبوعة في السلايدز أو الكتاب، واتصلّحت.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('Keep a pencil and paper next to you. This is a chapter you do, not read.', 'خلي ورقة وقلم جنبك. الفصل ده بيتحل، مش بيتقري.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">3</span><span className="t">${A ? html`الفصل التالت<br/>المشتقة` : html`Chapter three<br/>The derivative`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('How Steep Is It, Right Here?', 'مايل قد إيه، هنا بالظبط؟')}</${H1}></div>
          <${Talk} who="dev">${X('Slope? Easy. Rise over run. We did it in school.', 'الميل؟ سهلة. فرق y على فرق x. خدناها في المدرسة.')}</${Talk}>
          <${Talk} who="curve" flip=${true}>${X('That works for straight lines. <b>I bend.</b> Which slope do you want: here, or here?', 'ده ينفع للخط المستقيم. <b>أنا بتلوّى.</b> عايز ميلي هنا ولا هنا؟')}</${Talk}>
          <${P}>${X('First we master the <b>straight line</b>. Then we use a line to measure a <b>curve</b>. The tool that gives the slope at every point is the <b>derivative</b>.', 'الأول هنتمكّن من <b>الخط المستقيم</b>. وبعدها نستخدم خط عشان نقيس <b>منحنى</b>. والأداة اللي بتدّي الميل عند كل نقطة هي <b>المشتقة</b>.')}</${P}>
          <${Hand} arrow="right">${t('About 50 exam questions came from this one lecture!', 'المحاضرة دي لوحدها جه منها حوالي 50 سؤال امتحان!')}</${Hand}>`, t('Straight lines', 'الخط المستقيم')),

        page(html`
          <${H1}>${t('m tilts, b lifts', 'الـ m بتميّل والـ b بترفع')}</${H1}>
          <${Def}>${X('A <b>nonvertical line</b> has an equation of the form ' + texd`y=mx+b` + 'm is the <b>slope</b>, the point (0, b) is the <b>y‑intercept</b>. This is the <b>slope-intercept equation</b>.', 'أي <b>خط مش رأسي</b> معادلته بالشكل ده:' + texd`y=mx+b` + 'الـ m هي <b>الميل</b>، والنقطة <bdi dir="ltr">(0, b)</bdi> هي الـ <b>y‑intercept</b>. والشكل اسمه <b>slope-intercept equation</b>.')}</${Def}>
          ${ex(t('Lecture example', 'مثال المحاضرة'), [t('In ' + tex`y=3x-4` + ', ' + tex`m=3` + ' and ' + tex`b=-4` + '. The minus belongs to b.', 'في المعادلة ' + tex`y=3x-4` + ' الميل 3، والـ b بسالب 4. خد الإشارة مع الرقم.')], true)}
          <${TB} cols="auto 1fr" rows=${[[t('m positive', 'الميل موجب'), t('rises from left to right: ' + tex`y=2x-1` + ', ' + tex`y=2x` + ', ' + tex`y=2x+1`, 'طالع وإنت ماشي يمين، زي ' + tex`y=2x-1` + ' و ' + tex`y=2x` + ' و ' + tex`y=2x+1`)], [t('m negative', 'الميل سالب'), t('falls: ' + tex`y=-2x-1` + ', ' + tex`y=-2x` + ', ' + tex`y=-2x+1`, 'نازل، زي ' + tex`y=-2x-1` + ' و ' + tex`y=-2x` + ' و ' + tex`y=-2x+1`)], [t('m = 0', 'الميل صفر'), t('horizontal, and only then', 'أفقي، ودي الحالة الوحيدة')], [t('no slope', 'مالوش ميل'), t('vertical: ' + tex`x_1=x_2` + ', the slope is <b>undefined</b>', 'رأسي، لأن ' + tex`x_1=x_2` + '، والميل <b>undefined</b>')]]} />
          <${Hand}>${t('The three rising lines are parallel: same m, only b moved.', 'الطالعين متوازيين: نفس m والـ b اتغيرت.')}</${Hand}>`),

        page(html`<${Fig} name="ca-line" head=${t('Try it: move m, move b', 'جرّب بنفسك: حرّك m وحرّك b')} />`),

        page(html`
          <${H2}>${t('The same line in disguise', 'نفس الخط بس متنكّر')}</${H2}>
          <${P} small=${true}>${X('The section also writes the <b>general form</b>, with A, B, C real numbers:', 'السكشن كمان كاتب الـ <b>general form</b>، و A و B و C أرقام حقيقية:')}</${P}>
          <${Def}>${X(texd`Ay+Bx+C=0\qquad m=-\frac{B}{A}`, texd`Ay+Bx+C=0\qquad m=-\frac{B}{A}`)}</${Def}>
          <${Box} kind="watch">${S('Here <b>A is the number with y</b> and B is the number with x. To be safe, get y alone and read m.', 'هنا <b>A اللي جنب y</b> و B اللي جنب x. والأضمن إنك تعزل y وتقرا الميل على طول.')}</${Box}>
          ${ex(t('Get y alone first', 'اعزل y الأول'), [texd`3x-4y+8=0`, texd`4y=3x+8`, texd`y=\tfrac34x+2`, t('So ' + tex`m=\frac34` + ' and b = 2.', 'يبقى الميل ' + tex`\frac34` + ' والـ b بـ 2.')], true)}
          <${P} small=${true}>${X('The <b>domain</b> of a linear function is all real numbers.', 'الـ <b>domain</b> لأي linear function هو كل الأعداد الحقيقية.')}</${P}>`),

        page(html`${exam(rq('r-slope', 4, /slopeofthefunctionf\(x\)=5x\+1/, /slopeofthefunctionf\(x\)=10x\+5/, /slopeofthefunctionf\(x\)=3x\+1/, /slopeoftheliney=x\+14/, /passingthroughthepoint\(0,4\)/))}`),

        page(html`
          <${H1}>${t('The five slope properties', 'خواص الميل الخمسة')}</${H1}>
          <${OL} items=${A ? [
            'لو واقف على الخط ومشيت <b>وحدة واحدة يمين</b>، اتحرك <b>m وحدة</b> في اتجاه y عشان ترجع على الخط. لفوق لو m موجبة، ولتحت لو سالبة.',
            'لو معاك <b>نقطتين</b> على الخط:' + texd`m=\frac{y_2-y_1}{x_2-x_1}` + 'الكتاب بيسمي اللي فوق rise واللي تحت run.',
            'لو معاك <b>الميل ونقطة واحدة</b>:' + texd`y-y_1=m(x-x_1)` + 'واسمها <b>point-slope form</b>.',
            'لو خطين مختلفين ليهم نفس الميل يبقوا <b>parallel</b>، والعكس صح:' + texd`m_1=m_2`,
            'لو الخطين <b>perpendicular</b>، حاصل ضرب الميلين سالب واحد:' + texd`m_1\cdot m_2=-1`
          ] : [
            'Start on the line and move <b>one unit to the right</b>: you must move <b>m units</b> in the y-direction to return to the line. Up if m is positive, down if negative.',
            '<b>Two points</b> on the line give the slope:' + texd`m=\frac{y_2-y_1}{x_2-x_1}` + 'The book: rise ' + tex`\Delta y` + ' over run ' + tex`\Delta x` + '.',
            '<b>The slope and one point</b> give the equation:' + texd`y-y_1=m(x-x_1)` + 'This is the <b>point-slope form</b>.',
            'Distinct lines of the same slope are <b>parallel</b>, and parallel lines have the same slope:' + texd`m_1=m_2`,
            'When two lines are <b>perpendicular</b>, the product of their slopes is −1:' + texd`m_1\cdot m_2=-1`
          ]} />
          <${P} small=${true}>${X('The book also writes 3 as ' + tex`y=m(x-x_0)+y_0` + '. Page 71 prints ' + tex`y_2-y_1=m(x_2-x_1)` + ', but the free point must stay (x, y) ‡.', 'الكتاب بيكتب التالتة كمان ' + tex`y=m(x-x_0)+y_0` + '. وصفحة 71 طابعة ' + tex`y_2-y_1=m(x_2-x_1)` + '، والصح إن النقطة الحرة تفضل <bdi dir="ltr">(x, y)</bdi> ‡.')}</${P}>`, t('Slope properties', 'خواص الميل')),

        page(html`
          <${Talk} who="dev">${X('So for a perpendicular line I just put a minus?', 'يعني عشان أجيب ميل العمودي أحط سالب وخلاص؟')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('Two things: <b>turn it over</b> and <b>change the sign</b>.' + texd`m_2=-\frac{1}{m_1}`, 'حاجتين: <b>اقلبه</b> و <b>غيّر إشارته</b>.' + texd`m_2=-\frac{1}{m_1}`)}</${Talk}>
          <${TB} head=${true} cols="1fr 1fr 1fr" rows=${[[t('slope', 'الميل'), t('parallel', 'الموازي'), t('perpendicular', 'العمودي')], ['2', '2', tex`-\frac12`], [tex`-2`, tex`-2`, tex`\frac12`], [tex`\frac12`, tex`\frac12`, tex`-2`]]} />
          <${Box} kind="watch">${S('<b>Vertical lines:</b> any two are parallel, and a vertical and a horizontal line are perpendicular. Do not multiply slopes there: a vertical line has no slope.', '<b>الخطوط الرأسية:</b> أي اتنين منهم متوازيين، والرأسي مع الأفقي متعامدين. بس ماتضربش الميول هنا، لأن الرأسي مالوش ميل.')}</${Box}>
`),

        page(html`<${Fig} name="ca-perp" head=${t('Same slope, or turned over', 'نفس الميل، ولا مقلوب؟')} />`),

        page(html`${exam(rq('r-prop', [4, 4, 2, 2], /Whenthetwolinesareperpendicular/, /Whentwolinesareparallel/, /weknowtheslopeandonepoint/, /byknowingtwopoints/))}`),

        page(html`${exam(rq('tf-line', 2, /f\(x\)=6x\+3is6/, /iftheslopeismandif/, /Whentwolinesareperpendicular,theproductoftheirslopesis1/, /slopeofyandy-intercept/, /passingthrough\(−1,1\)withslope/))}`),
        page(html`
          <${H2}>${t('Read the slope, find the intercepts', 'اقرا الميل وهات التقاطعات')}</${H2}>
          <${OL} items=${A ? ['خلي <b>y لوحدها</b>.', '<b>افصل الكسر</b> عشان x تبقى لوحدها.', 'الرقم <b>المضروب في x</b> هو الميل، والرقم <b>المجموع</b> هو الـ y‑intercept.'] : ['Leave <b>y alone</b> on one side.', '<b>Split the fraction</b> so that x stands alone.', 'The number <b>multiplied by x</b> is the slope, the number <b>added</b> is the y‑intercept.']} />
          ${ex(t('Lecture example', 'مثال المحاضرة'), [texd`y=\frac{x+1}{3}=\tfrac13x+\tfrac13`, t('Slope ' + tex`\frac13` + ', y‑intercept ' + tex`\frac13` + '. The slide says: a <b>coincidence</b>, this does not normally occur.', 'الميل ' + tex`\frac13` + ' والـ y‑intercept كمان ' + tex`\frac13` + '. السلايد بتقول إنها <b>صدفة</b> مش قاعدة.')], true)}
          ${ex(t('Section example', 'مثال السكشن'), [texd`y=\frac{x+6}{2}=\tfrac12x+3`, t('Slope ' + tex`\frac12` + '. Put x = 0: y‑intercept 3. Put y = 0 for the <b>x‑intercept</b>:', 'الميل ' + tex`\frac12` + '. حط x بصفر يطلع الـ y‑intercept وهو 3. ولـ <b>x‑intercept</b> حط y بصفر:'), texd`0=\tfrac12x+3\Rightarrow x=-6`])}`, t('Finding the slope', 'إزاي تجيب الميل')),

        page(html`
          <${H2}>${t('Only points? Subtract', 'معاك نقط بس؟ اطرح')}</${H2}>
          ${ex(t('Book, Example 1: (4, 3) and (2, 5)', 'مثال 1 في الكتاب: <bdi dir="ltr">(4, 3)</bdi> و <bdi dir="ltr">(2, 5)</bdi>'), [texd`m=\frac{5-3}{2-4}=\frac{2}{-2}=-1`, t('Same order on top and on the bottom.', 'اطرح بنفس الترتيب فوق وتحت.')], true)}
          ${ex(t('Book, Example 3: a second point', 'مثال 3 في الكتاب: هات نقطة تانية'), [t('Through (2, 1) with slope ' + tex`\frac23` + '. Choose ' + tex`x_2=5` + ':', 'الخط معدّي بـ <bdi dir="ltr">(2, 1)</bdi> وميله ' + tex`\frac23` + '. اختار ' + tex`x_2=5` + ':'), texd`\frac23=\frac{y_2-1}{5-2}\Rightarrow y_2=3`, t('The point (5, 3): 3 units right, 2 units up.', 'النقطة <bdi dir="ltr">(5, 3)</bdi>، يعني 3 خطوات يمين وخطوتين فوق.')])}
          ${exam(mq('q-col', /arecolinear/), fromBook)}`),

        page(html`
          <${H1}>${t('One method for every line', 'طريقة واحدة لأي خط')}</${H1}>
          <${OL} items=${A ? ['هات <b>الميل m</b>.', 'هات <b>نقطة</b> ' + tex`(x_1,y_1)` + '.', 'عوّض في ' + tex`y-y_1=m(x-x_1)` + '.', 'بسّط لـ ' + tex`y=mx+b` + '.', '<b>اتأكد</b>: عوّض بالنقطة تاني.'] : ['Get the <b>slope m</b>.', 'Get <b>one point</b> ' + tex`(x_1,y_1)` + '.', 'Put them in ' + tex`y-y_1=m(x-x_1)` + '.', 'Simplify to ' + tex`y=mx+b` + '.', '<b>Check</b>: put the point back in.']} />
          <${TB} head=${true} cols="1.5fr 1fr" rows=${[[t('You are given', 'معاك إيه؟'), t('The slope m is', 'يبقى الميل')], [t('The slope itself', 'الميل نفسه'), t('given', 'جاهز')], [t('Two points', 'نقطتين'), tex`\frac{y_2-y_1}{x_2-x_1}`], [t('Parallel to slope ' + tex`m_1`, 'موازي لخط ميله ' + tex`m_1`), tex`m_1`], [t('Perpendicular to slope ' + tex`m_1`, 'عمودي على خط ميله ' + tex`m_1`), tex`-\frac{1}{m_1}`], [t('Tangent to f at x = a', 'مماس لـ f عند a'), tex`f'(a)`], [t('Normal to f at x = a', 'عمودي على المماس عند a'), tex`-\frac{1}{f'(a)}`]]} />
          <${Hand}>${t('Only step 1 ever changes!', 'الخطوة الأولى بس هي اللي بتتغير!')}</${Hand}>`, t('Equation of a line', 'معادلة الخط')),

        page(html`
          <${H2}>${t('Watch it work', 'شوفها وهي شغالة')}</${H2}>
          ${ex(t('Slope and point: (−1, 1), slope ½ (book)', 'ميل ونقطة: <bdi dir="ltr">(−1, 1)</bdi> والميل نص (الكتاب)'), [texd`y-1=\tfrac12(x+1)`, texd`y=\tfrac12x+\tfrac32`])}
          ${ex(t('Two points: (−1/2, 0) and (1, 2) (lecture)', 'نقطتين: <bdi dir="ltr">(−1/2, 0)</bdi> و <bdi dir="ltr">(1, 2)</bdi> (المحاضرة)'), [texd`m=\frac{2-0}{1-(-\frac12)}=\frac{2}{\frac32}=\frac43`, texd`y-2=\tfrac43(x-1)`, texd`y=\tfrac43x-\tfrac43+2=\tfrac43x+\tfrac23`], true)}
          ${ex(t('Two points: (1, 0) and (−2, 1) (section)', 'نقطتين: <bdi dir="ltr">(1, 0)</bdi> و <bdi dir="ltr">(−2, 1)</bdi> (السكشن)'), [texd`m=\frac{1-0}{-2-1}=-\tfrac13`, texd`y-0=-\tfrac13(x-1)`, texd`y=-\tfrac13x+\tfrac13`])}`),

        page(html`
          <${H2}>${t('The favourite pair of points', 'النقطتين المفضلين عند الدكاترة')}</${H2}>
          ${ex(t('(3, 1) and (4, −1): book Example 4, First rev, and 3 finals', 'النقطتين <bdi dir="ltr">(3, 1)</bdi> و <bdi dir="ltr">(4, −1)</bdi>: الكتاب والـ First rev و 3 فاينالات'), [texd`m=\frac{-1-1}{4-3}=-2`, texd`y=-2(x-3)+1`, t('The book leaves it like this. Multiplied out: ' + tex`y=-2x+7` + '. To graph it, plot the two points and join them.', 'الكتاب بيسيبها كده. ولو فكيتها تبقى ' + tex`y=-2x+7` + '. وللرسم حط النقطتين ووصلهم.')], true)}
          <${H2}>${t('Sketch from a slope', 'ارسم من الميل')}</${H2}>
          <${P} small=${true}>${X('Lecture: through (−1, 1) with slope ½. Start at (−1, 1), go <b>up one and right two</b>, reach (1, 2), connect.', 'مثال المحاضرة: خط معدّي بـ <bdi dir="ltr">(−1, 1)</bdi> وميله نص. ابدأ من النقطة، <b>اطلع واحد وامشي اتنين يمين</b> توصل لـ <bdi dir="ltr">(1, 2)</bdi>، ووصّل.')}</${P}>
          <svg className="hf-calc3-svg hf-in" viewBox="0 0 320 138" role="img" aria-label="The line through (-1, 1) and (1, 2)" dir="ltr"><path className="g" d="M20 118H300M160 134V6" /><path className="c" d=${'M' + [[-3.2, -.1], [3.2, 3.1]].map(([x, y]) => (160 + 42 * x) + ' ' + (118 - 34 * y)).join('L')} /><path className="l" d="M118 84V50H202" /><circle cx="118" cy="84" r="5.5" fill="var(--hf-k)" /><circle cx="202" cy="50" r="5.5" fill="var(--hf-k)" /><text x="126" y="104">(−1, 1)</text><text x="212" y="68">(1, 2)</text><text x="106" y="70" textAnchor="end">1</text><text x="136" y="42">2</text></svg>
          <${Hand}>${t('Two points determine a straight line.', 'أي نقطتين بيحددوا خط مستقيم واحد.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Parallel and perpendicular', 'موازي وعمودي')}</${H2}>
          ${ex(t('Parallel to y = 3x − 2 through (−1, 3) (book)', 'موازي لـ ' + tex`y=3x-2` + ' ومعدّي بـ <bdi dir="ltr">(−1, 3)</bdi> (الكتاب)'), [texd`y=3[x-(-1)]+3=3x+6`])}
          ${ex(t('Perpendicular to y = 2x through (2, 0) (lecture)', 'عمودي على ' + tex`y=2x` + ' ومعدّي بـ <bdi dir="ltr">(2, 0)</bdi> (المحاضرة)'), [texd`2m=-1\Rightarrow m=-0.5`, texd`y-0=-0.5(x-2)`, texd`y=-0.5x+1`], true)}
          ${ex(t('Perpendicular to y = 2x + 3 through (1, −2) (section)', 'عمودي على ' + tex`y=2x+3` + ' ومعدّي بـ <bdi dir="ltr">(1, −2)</bdi> (السكشن)'), [texd`y+2=-\tfrac12(x-1)`, texd`y=-\tfrac12x-\tfrac32`])}
          ${rq('tf-pair', 2, /points\(3,1\)and\(4,−1\)isy=/)}`),

        page(html`${exam(rq('r-line', 2, /points\(3,1\)and\(4,−1\)is$/, /point\(3,1\)and\(4,-1\)/, /lineparalleltoy=3x−2/))}`),

        page(html`${exam(rq('r-line2', 2, /point\(−1,2\)withslope3/, /passesthroughthepoint\(2,−1\)/, /lineperpendiculartoy=−2x\+4/))}`),


        page(html`
          <${Box} kind="pencil">${S('How do you get the slope? <b>F</b>lip and change the sign, <b>S</b>ame slope, subtract the <b>P</b>oints, or <b>D</b>ifferentiate.', 'هتعمل إيه عشان تجيب الميل؟ الحرف <b>F</b> اقلب وغيّر الإشارة، و <b>S</b> نفس الميل، و <b>P</b> اطرح النقط، و <b>D</b> اشتق.')}
          <${Sort} id="s-slope" bins=${[['F', t('flip', 'اقلب')], ['S', t('same', 'نفسه')], ['P', t('points', 'اطرح')], ['D', t('derivative', 'اشتق')]]} items=${[
            [t('Parallel to ' + tex`y=5x+1`, 'موازي لـ ' + tex`y=5x+1`), 1], [t('Perpendicular to ' + tex`y=4x`, 'عمودي على ' + tex`y=4x`), 0], [t('Two points: (1, 0), (−2, 1)', 'معدّي بـ <bdi dir="ltr">(1, 0)</bdi> و <bdi dir="ltr">(−2, 1)</bdi>'), 2], [t('Tangent to ' + tex`y=x^2` + ' at x = 3', 'مماس لـ ' + tex`y=x^2` + ' عند 3'), 3], [t('Never meets ' + tex`y=-x`, 'عمره ما يقابل ' + tex`y=-x`), 1], [t('Makes a right angle with ' + tex`y=-3x`, 'عامل زاوية قايمة مع ' + tex`y=-3x`), 0]]} /></${Box}>
          <${Hand}>${t('Our own drill. D is the next half of the chapter.', 'التدريب ده من عندنا. والـ D هي بقية الفصل.')}</${Hand}>`),
        page(html`
          <${H1}>${t('Borrow a line', 'استلف خط')}</${H1}>
          <${P} small=${true}>${X('<b>Tangent line to a circle at P:</b> the straight line that touches the circle at just the one point P. Zoom in near P: the closer you look, the more the circle looks like its tangent line.', '<b>مماس الدايرة عند P:</b> خط مستقيم بيلمس الدايرة في النقطة P بس. كبّر حوالين P: كل ما تقرّب، الدايرة بتبان كأنها خط المماس نفسه.')}</${P}>
          <svg className="hf-calc3-svg hf-in" viewBox="0 0 320 122" role="img" aria-label="A circle and its tangent at P, then the same place enlarged" dir="ltr"><circle className="c" cx="66" cy="70" r="40" /><path className="l" d="M6 30H128" /><circle cx="66" cy="30" r="5" fill="var(--hf-red)" /><text x="60" y="20">P</text><path className="g" d="M80 38L176 58M52 38" strokeDasharray="4 4" />
            <rect x="180" y="12" width="134" height="100" rx="8" className="g" /><path className="c" d=${Array.from({ length: 61 }, (_, i) => { const x = -60 + i * 2, R = 480; return (i ? 'L' : 'M') + (247 + x) + ' ' + (60 + R - Math.sqrt(R * R - x * x)).toFixed(2); }).join('')} /><path className="l" d="M186 60H308" /><circle cx="247" cy="60" r="5" fill="var(--hf-red)" /><text x="241" y="48">P</text><text x="247" y="100" textAnchor="middle">zoom × 12</text></svg>
          <${Def}>${X('<b>The slope of a curve at a point P</b> is the slope of the <b>tangent line</b> to the curve at P.', '<b>ميل المنحنى عند نقطة P</b> هو ميل <b>المماس</b> للمنحنى عند P.')}</${Def}>
          <${P} small=${true}>${X('It measures the <b>rate of change</b> (the rate of increase or decrease) of the curve as it passes through P.', 'وبيقيس الـ <b>rate of change</b>، يعني المنحنى بيزيد أو بيقل بسرعة قد إيه وهو معدّي على P.')}</${P}>`, t('Tangent and secant', 'المماس والقاطع')),

        page(html`
          <${H2}>${t('One curve, many slopes', 'منحنى واحد وميول كتير')}</${H2}>
          <svg className="hf-calc3-svg hf-in" viewBox="0 0 320 104" role="img" aria-label="Three pieces of curves with tangents: rising, flat at the top, falling" dir="ltr">${[[0, x => .9 * x + .006 * x * x, .9, 'rising'], [108, x => -.02 * x * x, 0, 'flat'], [216, x => -.9 * x - .006 * x * x, -.9, 'falling']].map(([o, f, m, n], i) => html`<g key=${i} transform=${`translate(${o + 52} 42)`}><path className="c" d=${Array.from({ length: 41 }, (_, k) => { const x = -36 + k * 1.8; return (k ? 'L' : 'M') + x.toFixed(1) + ' ' + (-f(x)).toFixed(2); }).join('')} /><path className="l" d=${`M-34 ${34 * m}L34 ${-34 * m}`} /><circle r="4.5" fill="var(--hf-red)" /><text y="58" textAnchor="middle">${n}</text></g>`)}</svg>
          <${P} small=${true}>${X('<b>Reading a slope from a grid</b> (lecture): the tangent at P rises one unit for each unit change in x, so the slope is ' + tex`\frac11=1` + '.', '<b>قراءة الميل من الرسمة</b> (المحاضرة): المماس عند P بيطلع وحدة مع كل وحدة في x، يبقى الميل ' + tex`\frac11=1` + '.')}</${P}>
          ${ex(t('Workers and output (book; gradient = slope)', 'العمال والإنتاج (الكتاب، والـ gradient هو الميل)'), [t('Drawn as a <b>line</b>: one gradient everywhere.', 'لو مرسوم <b>خط</b>: ميل واحد في كل مكان.'), texd`\frac{\Delta Y}{\Delta L}=\frac{200}{10}=20`, t('20 more units for each extra worker: the <b>marginal product of labour</b>. Drawn as a <b>curve</b>: the gradient is higher at 10 workers than at 40.', 'كل عامل زيادة بيزود 20 وحدة، وده اسمه <b>marginal product of labour</b>. ولو مرسوم <b>منحنى</b>: الميل عند 10 عمال أكبر من عند 40.')], true)}
          <${Talk} who="curve">${X('One slope? I have one for <b>every point</b>.', 'ميل واحد؟ أنا عندي ميل لكل <b>نقطة</b>.')}</${Talk}>`),

        page(html`<${Fig} name="ca-secant" head=${t('One point is not enough, so take two and push', 'نقطة واحدة ماتكفيش: خد اتنين وقرّبهم')} />`),

        page(html`
          <${H2}>${t('What just happened?', 'إيه اللي حصل ده؟')}</${H2}>
          <${TB} head=${true} cols="1fr 1fr" rows=${[[t('Q at x =', 'مكان Q'), t('slope of PQ, P at 2', 'ميل PQ والـ P عند 2')], ['3', '1.25'], ['2.5', '1.125'], ['2.001', '1.00025'], [t('approaches', 'رايح لـ'), '<b>1</b>']]} />
          <${P} small=${true}>${X('Book Example 1.1, ' + tex`y=\frac{x^2}{4}` + '. With P at x = 3 the slopes 1.525, 1.5025, 1.50025 approach <b>1.5</b>. The gradient at P is a <b>limit</b>:', 'ده مثال 1.1 في الكتاب على ' + tex`y=\frac{x^2}{4}` + '. ولو P عند 3 الميول 1.525 وبعدها 1.5025 وبعدها 1.50025، رايحة لـ <b>1.5</b>. يعني الميل عند P هو <b>limit</b>:')}</${P}>
          <${Def}>${X(texd`\frac{dy}{dx}=\lim_{\Delta x\to 0}\frac{\Delta y}{\Delta x}` + 'Pronounced "dee y by dee x". It measures the gradient and is called the <b>derivative of y</b>.', texd`\frac{dy}{dx}=\lim_{\Delta x\to 0}\frac{\Delta y}{\Delta x}` + 'بتتنطق <bdi dir="ltr">"dee y by dee x"</bdi>، وبتقيس الـ gradient، واسمها <b>مشتقة y</b>.')}</${Def}>
          <${Box} kind="brain">${S('Why not simply put Q on top of P? Then the change in x is 0 and the change in y is 0. What is 0/0?', 'ليه مانحطش Q فوق P وخلاص؟ ساعتها فرق x صفر وفرق y صفر. طب <bdi dir="ltr">0/0</bdi> بكام؟')}</${Box}>`),

        page(html`
          <${Fireside} sub=${t('Tonight: the secant and the tangent. (Our own dialogue.)', 'الليلة: القاطع والمماس. (حوار من عندنا.)')} />
          <${Chat} names=${[t('Secant PQ', 'القاطع PQ'), t('Tangent at P', 'المماس عند P')]} lines=${A ? [
            [0, 'أنا اللي بيتحسب. عندي نقطتين، فعندي ميل.'], [1, 'بس ميلك متوسط بين P و Q، مش ميل المنحنى عند P.'],
            [0, 'طب إنت ميلك بتجيبه منين؟ معاك نقطة واحدة!'], [1, 'بستنى Q تقرّب مني، وباخد الرقم اللي ميولك رايحة له.'],
            [0, 'يعني من غيري ماكنتش هتعرف ميلك.'], [1, 'صح. إنت الـ difference quotient، وأنا الـ limit بتاعك.'],
            [0, 'ولو Q وصلت لـ P؟'], [1, 'يبقى صفر على صفر. عشان كده <b>بنشطب h الأول</b>.']
          ] : [
            [0, 'I am the one you can calculate. Two points, so I have a slope.'], [1, 'But yours is an average between P and Q, not the slope at P.'],
            [0, 'And where do you get yours? You have only one point!'], [1, 'I let Q come closer, and take the number your slopes approach.'],
            [0, 'So without me you would not know your own slope.'], [1, 'True. You are the difference quotient. I am your limit.'],
            [0, 'And if Q reaches P?'], [1, 'Then it is 0/0. That is why we <b>cancel h first</b>.']
          ]} />`),

        page(html`
          <${H1}>${t('Meet the derivative', 'أهلًا بالمشتقة')}</${H1}>
          <${Def}>${X('<b>Derivative:</b> the slope formula for a function ' + tex`y=f(x)` + ', denoted ' + tex`y'=f'(x)` + '. <b>Differentiation:</b> the process of computing a derivative.', 'الـ <b>derivative</b>: معادلة الميل للدالة ' + tex`y=f(x)` + '، ورمزها ' + tex`y'=f'(x)` + '. والـ <b>differentiation</b>: عملية حساب المشتقة.')}</${Def}>
          <${P} small=${true}>${X('Example: for ' + tex`f(x)=x^3` + ' the derivative is ' + tex`f'(x)=3x^2` + '. Put any x in it and you get the slope <b>there</b>.', 'مثلًا مشتقة ' + tex`f(x)=x^3` + ' هي ' + tex`f'(x)=3x^2` + '. حط فيها أي x تطلع لك الميل <b>عندها</b>.')}</${P}>
          <${H2}>${t('Two ways to write it', 'طريقتين للكتابة')}</${H2}>
          <${TB} cols="auto 1fr" rows=${[[t('Prime', 'طريقة الشرطة'), tex`y'=f'(x)`], ['Leibniz', t(tex`\frac{d}{dx}f(x)=f'(x)` + '<br/>read "the derivative with respect to x"', tex`\frac{d}{dx}f(x)=f'(x)` + '<br/>يعني المشتقة بالنسبة لـ x')]].map(r => [r[0], r[1]])} />
          <${P} small=${true}>${X('For ' + tex`y=x^6` + ' we may write ' + tex`\frac{dy}{dx}=6x^5` + '. The slide calls Leibniz notation better and more effective for working with derivatives.', 'لو ' + tex`y=x^6` + ' نكتب ' + tex`\frac{dy}{dx}=6x^5` + '. والسلايد بتقول إن طريقة Leibniz أحسن وأسهل في الشغل بالمشتقات.')}</${P}>
          <${Hand} arrow="up">${t('Same thing, two costumes.', 'نفس الحاجة بلبس مختلف.')}</${Hand}>`, t('The derivative and the power rule', 'المشتقة وقاعدة القوة')),

        page(html`
          <${H1}>${t('The Power Rule', 'قاعدة القوة')}</${H1}>
          <${Def}>${X('Let r be any number and ' + tex`f(x)=x^r` + '. Then' + texd`f'(x)=r\,x^{r-1}` + '<b>Bring the power down in front, then subtract 1 from the power.</b>', 'لأي رقم r، لو ' + tex`f(x)=x^r` + ' يبقى:' + texd`f'(x)=r\,x^{r-1}` + '<b>نزّل الأس قدام، وبعدين اطرح منه واحد.</b>')}</${Def}>
          <${TB} head=${true} cols="1fr 1fr" rows=${[['f(x)', 'f ′(x)'], [tex`mx+b`, tex`m`], [t('constant b', 'ثابت b'), '0'], [tex`x^2`, tex`2x`], [tex`x^3`, tex`3x^2`], [tex`x^r`, tex`r\,x^{r-1}`], [tex`\sqrt x`, tex`\frac{1}{2\sqrt x}`], [tex`\frac1x`, tex`-\frac{1}{x^2}`]]} />
          <${P} small=${true}>${X('A line has the same slope everywhere, so its derivative is <b>m</b>. A constant is a horizontal line, so its derivative is <b>0</b>. r may be negative or a fraction.', 'الخط ميله واحد في كل مكان، فمشتقته <b>m</b>. والثابت خط أفقي، فمشتقته <b>صفر</b>. والـ r ينفع تبقى سالبة أو كسر.')}</${P}>`),

        page(html`<${Fig} name="ca-twin" head=${t('The slope above is the height below', 'الميل فوق هو الارتفاع تحت')} />`),

        page(html`
          <${H2}>${t('Rewrite first, then differentiate', 'اكتبها أس الأول، وبعدها اشتق')}</${H2}>
          <${P} small=${true}>${X('The rule works only on the shape ' + tex`x^r` + '. Change roots and fractions:', 'القاعدة مابتشتغلش غير على شكل ' + tex`x^r` + '. فحوّل الجذور والكسور:')}</${P}>
          <${Def}>${X(texd`\sqrt[n]{x^m}=x^{m/n}\qquad\frac{1}{x^n}=x^{-n}`, texd`\sqrt[n]{x^m}=x^{m/n}\qquad\frac{1}{x^n}=x^{-n}`)}</${Def}>
          ${ex(t('Lecture example', 'مثال المحاضرة'), [texd`f(x)=\frac{1}{\sqrt[7]{x}}=\frac{1}{x^{1/7}}=x^{-1/7}`, texd`f'(x)=-\tfrac17x^{-\frac17-1}=-\tfrac17x^{-8/7}`], true)}
          <${Hand} red=${true}>${t('−1/7 − 1 = −8/7, not −6/7.', 'سالب سُبع ناقص واحد: سالب 8 على 7.')}</${Hand}>
          <${Dumb} qa=${A ? [['الأس يبقى سالب إمتى وكسر إمتى؟', 'الجذر بيدّي أس <b>كسر</b>، واللي في المقام بيدّي أس <b>سالب</b>. ولو جذر في المقام يبقى الاتنين.']] : [['When is the power negative and when is it a fraction?', 'A root gives a <b>fraction</b>, a denominator gives a <b>negative</b> power. A root in the denominator gives both.']]} />`),

        page(html`
          <${Box} kind="pencil">${S('Match each function with its derivative. Rewrite it as a power first.', 'وصّل كل دالة بمشتقتها. اكتبها أس الأول.')}
          <${Gap} h=${6} /><${Match} id="m-pow" left=${[tex`\frac1x`, tex`\sqrt x`, tex`\frac{1}{x^2}`, tex`x^{5/3}`, tex`x^3`]} right=${[tex`\frac53x^{2/3}`, tex`-\frac{2}{x^3}`, tex`3x^2`, tex`-\frac{1}{x^2}`, tex`\frac{1}{2\sqrt x}`]} answer=${[3, 4, 1, 0, 2]} /></${Box}>
          <${Hand}>${t('No fraction under x is safe from the rewrite!', 'أي كسر أو جذر: حوّله لأس قبل ما تلمسه!')}</${Hand}>`),

        page(html`
          <${H2}>${t('The slope at one value of x', 'الميل عند قيمة معينة')}</${H2}>
          ${ex(t('Lecture: slope of ' + tex`y=x^5` + ' at x = −2', 'المحاضرة: ميل ' + tex`y=x^5` + ' عند سالب 2'), [texd`f'(x)=5x^4`, texd`f'(-2)=5(-2)^4=5\cdot16=80`], true)}
          <${Box} kind="watch">${S('<b>First differentiate, then put the number in.</b> If you put it in first you have a plain number, and its derivative is 0.', '<b>اشتق الأول، وبعدين عوّض.</b> لو عوّضت الأول هيبقى معاك رقم، ومشتقته صفر.')}</${Box}>
          <${TB} head=${true} cols="1fr 1fr" rows=${[[t('From the book', 'من الكتاب'), t('derivative', 'المشتقة')], [tex`y=x^9`, tex`9x^8`], [tex`Y=t^{1.2}`, tex`1.2t^{0.2}`], [tex`F=L^{2/3}`, tex`\frac{2}{3L^{1/3}}`], [tex`P^{1/2}` + ' ‡', tex`\frac{1}{2P^{1/2}}`]]} />
          <${P} small=${true}>${X('For ' + tex`y=x^3` + ' the gradient is 3 at x = 1, 12 at x = −2, 300 at x = 10. ‡ The book prints ' + tex`Q(P)=Q^{1/2}` + '; it must be ' + tex`P^{1/2}` + '.', 'الدالة ' + tex`y=x^3` + ' ميلها 3 عند 1، و 12 عند سالب 2، و 300 عند 10. ‡ الكتاب طابع ' + tex`Q(P)=Q^{1/2}` + ' والصح ' + tex`P^{1/2}` + '.')}</${P}>`),


        page(html`${exam(rq('r-der', 4, /derivativeoff\(x\)=4x3is/, /derivativeoff\(x\)=7is/, /derivativeoff\(x\)=3x2\+4is/, /derivativeoff\(x\)=9x\+1is/, /derivativeoffunctionf\(x\)=2x\+1/, /slopeofthecurvey=x5/))}`),
        page(html`
          <${H1}>${t('Where the rules come from', 'القواعد دي جاية منين؟')}</${H1}>
          <${Def}>${X('<b>Difference quotient</b>, the slope of the line through ' + tex`P(x,f(x))` + ' and ' + tex`Q(x+h,f(x+h))` + ':' + texd`\frac{f(x+h)-f(x)}{h}` + '<b>Definition of the derivative:</b>' + texd`f'(x)=\lim_{h\to 0}\frac{f(x+h)-f(x)}{h}`, 'الـ <b>difference quotient</b> هو ميل الخط اللي واصل ' + tex`P(x,f(x))` + ' بـ ' + tex`Q(x+h,f(x+h))` + ':' + texd`\frac{f(x+h)-f(x)}{h}` + '<b>تعريف المشتقة:</b>' + texd`f'(x)=\lim_{h\to 0}\frac{f(x+h)-f(x)}{h}`)}</${Def}>
          <${P} small=${true}>${X('At a point x = a (book Definition 1.1), provided the limit exists:', 'وعند نقطة a (تعريف 1.1 في الكتاب)، بشرط إن الـ limit موجودة:')}${X(texd`m_{\tan}=\lim_{h\to 0}\frac{f(a+h)-f(a)}{h}`, texd`m_{\tan}=\lim_{h\to 0}\frac{f(a+h)-f(a)}{h}`)}</${P}>
          <${OL} items=${A ? ['احسب الـ quotient وبسّطه، و h <b>مش صفر</b>.', 'خلي <b>h تقرب من الصفر</b>.', 'الـ quotient هيقرب من ' + tex`f'(x)` + '.'] : ['Calculate the quotient for ' + tex`h\ne0` + '.', 'Let <b>h approach zero</b>.', 'The quotient will approach ' + tex`f'(x)` + '.']} />
          <${Hand}>${t('The three-step method', 'دي طريقة التلات خطوات')}</${Hand}>`, t('The limit definition', 'التعريف بالـ limit')),

        page(html`<${Fig} name="ca-definition" head=${t('Three functions, three tricks', 'تلات دوال وتلات حيل')} />`),

        page(html`
          <${H2}>${t('The working plan', 'خطة الشغل')}</${H2}>
          <${OL} items=${A ? ['حط ' + tex`(x+h)` + ' مكان <b>كل</b> x.', 'اطرح ' + tex`f(x)` + ' كلها.', 'بسّط لحد ما h <b>تتشطب</b>.', 'وبعدها بس حط h بصفر.'] : ['Replace <b>every</b> x with ' + tex`(x+h)` + '.', 'Subtract the whole ' + tex`f(x)` + '.', 'Simplify until an h can be <b>cancelled</b>.', 'Only then put h = 0.']} />
          ${ex(t('Section: ' + tex`y=x^2`, 'السكشن: ' + tex`y=x^2`), [texd`\lim_{h\to0}\frac{(x+h)^2-x^2}{h}=\lim_{h\to0}\frac{2xh+h^2}{h}`, texd`=\lim_{h\to0}(2x+h)=2x`], true)}
          ${ex(t('Book Exercise 5.1: ' + tex`y=\frac34x^3` + ' at x = 2', 'تمرين 5.1 في الكتاب: ' + tex`y=\frac34x^3` + ' عند 2'), [t('y(2) = 6, so', 'قيمة الدالة عند 2 هي 6، يبقى:'), texd`\frac{\frac34(2+h)^3-6}{h}=9+\tfrac92h+\tfrac34h^2`, t('As h → 0 this approaches <b>9</b>. Check: ' + tex`\frac94x^2=\frac94\cdot4=9`, 'لما h تروح لصفر يفضل <b>9</b>. واتأكد بالقاعدة: ' + tex`\frac94x^2=\frac94\cdot4=9`)])}`),

        page(html`
          <${Box} kind="pencil" title=${t('Written, final 2022/23', 'سؤال مقالي، فاينل 2022/23')}>${S('Use the <b>definition</b> of the derivative to compute ' + tex`f'(x)` + ' for ' + tex`f(x)=\frac{1}{2x+5}` + '. Do it on paper, then check.', 'استخدم <b>التعريف</b> عشان تجيب مشتقة ' + tex`f(x)=\frac{1}{2x+5}` + '. حلها على ورقة وبعدين قارن.')}
          <${Gap} h=${6} /><${Reveal} id="w-def">${ex(null, [texd`\lim_{h\to0}\frac1h\left[\frac{1}{2x+2h+5}-\frac{1}{2x+5}\right]`, texd`=\lim_{h\to0}\frac{(2x+5)-(2x+2h+5)}{h(2x+2h+5)(2x+5)}`, texd`=\lim_{h\to0}\frac{-2h}{h(2x+2h+5)(2x+5)}`, texd`=\lim_{h\to0}\frac{-2}{(2x+2h+5)(2x+5)}`, texd`=\frac{-2}{(2x+5)^2}`])}</${Reveal}></${Box}>
          <${P} small=${true}>${X('Keep "lim" on every line, and do not put h = 0 too early: you get 0/0. Write ' + tex`f(x+h)=` + ' before the expansion; the book prints "f(x) =" there on pages 86 and 87 ‡.', 'اكتب lim في كل سطر، وماتحطش h بصفر بدري عشان ماتطلعش <bdi dir="ltr">0/0</bdi>. واكتب ' + tex`f(x+h)=` + ' قبل الفك، لأن الكتاب في صفحة 86 و 87 طابع ' + tex`f(x)=` + ' ‡.')}</${P}>`),

        page(html`${exam(mq('q-def', /definitionofthederivativeforthefunctionf\(x\)atx=a/))}`),
        page(html`${exam(mq('q-l11', /Usethedefinitionofthederivative/), fromLec)}
          <${Dumb} qa=${A ? [['لازم أستخدم التعريف كل مرة؟', 'لأ، بس لما السؤال يقول <b>use the definition</b>. غير كده استخدم القواعد.'], ['ليه بنضرب في الـ conjugate مع الجذر؟', 'عشان ' + tex`(a-b)(a+b)=a^2-b^2` + ' بيشيل الجذور من فوق، فتقدر تشطب h.']] : [['Do I need the definition every time?', 'No, only when the question says <b>use the definition</b>. Otherwise use the rules.'], ['Why the conjugate for a root?', 'Because ' + tex`(a-b)(a+b)=a^2-b^2` + ' removes the roots from the top, and then h cancels.']]} />`),

        page(html`
          <${H1}>${t('Rules 1 and 2', 'القاعدة الأولى والتانية')}</${H1}>
          <${Def}>${X('<b>Constant-multiple rule</b> (k is a constant)' + texd`\frac{d}{dx}[k\cdot f(x)]=k\cdot\frac{d}{dx}[f(x)]` + '<b>Sum rule</b>' + texd`\frac{d}{dx}[f(x)+g(x)]=\frac{d}{dx}[f(x)]+\frac{d}{dx}[g(x)]`, '<b>الثابت المضروب</b> <bdi dir="ltr">(constant-multiple rule)</bdi>' + texd`\frac{d}{dx}[k\cdot f(x)]=k\cdot\frac{d}{dx}[f(x)]` + '<b>قاعدة الجمع</b> <bdi dir="ltr">(sum rule)</bdi>' + texd`\frac{d}{dx}[f(x)+g(x)]=\frac{d}{dx}[f(x)]+\frac{d}{dx}[g(x)]`)}</${Def}>
          <${P} small=${true}>${X('The constant waits outside. A sum goes term by term, and the book states it for ± too: keep the signs.', 'الثابت بيستنى بره. والجمع بيتشتق حد حد، والكتاب كاتبها للطرح كمان: سيب الإشارات زي ما هي.')}</${P}>
          <${Box} kind="watch">${S('A constant <b>alone</b> gives 0: ' + tex`\frac{d}{dx}(7)=0` + '. A constant <b>multiplied</b> stays: ' + tex`\frac{d}{dx}(7x)=7` + '.', 'الثابت <b>لوحده</b> بيروح: ' + tex`\frac{d}{dx}(7)=0` + '. والثابت <b>المضروب</b> بيفضل: ' + tex`\frac{d}{dx}(7x)=7` + '.')}</${Box}>
          ${ex(t('Book', 'الكتاب'), [t(tex`4x^2` + ' gives ' + tex`8x` + ', and ' + tex`6x^2+3x+5` + ' gives ' + tex`12x+3` + '.', 'الدالة ' + tex`4x^2` + ' بتدي ' + tex`8x` + '، والدالة ' + tex`6x^2+3x+5` + ' بتدي ' + tex`12x+3` + '.')])}`, t('The rules', 'القواعد')),

        page(html`
          <${H2}>${t('Any sum of powers, in 4 moves', 'أي مجموع قوى في 4 خطوات')}</${H2}>
          <${OL} items=${A ? ['<b>فك الأقواس</b> أو <b>اقسم</b> كل حد على المقام.', 'اكتب كل حد بالشكل ' + tex`a\,x^r` + '.', 'طبّق <b>قاعدة القوة</b> على كل حد.', 'رجّع الأسس السالبة كسور لو حابب.'] : ['<b>Multiply out</b> brackets or <b>divide</b> each term by the denominator.', 'Write every term as ' + tex`a\,x^r` + '.', 'Apply the <b>power rule</b> to each term.', 'Write it without negative powers if you like.']} />
          ${ex(t('Section', 'السكشن'), [t(tex`y=3-2x+x^2` + ' gives ' + tex`y'=-2+2x` + '.', 'الدالة ' + tex`y=3-2x+x^2` + ' بتدي ' + tex`y'=-2+2x` + '.')])}
          ${ex(t('Section, with roots', 'السكشن، بجذور'), [texd`y=\frac{1}{x^2}+\sqrt x+\sqrt[3]{x^4}`, texd`y=x^{-2}+x^{1/2}+x^{4/3}`, texd`y'=-2x^{-3}+\tfrac12x^{-1/2}+\tfrac43x^{1/3}`, texd`y'=-\frac{2}{x^3}+\frac{1}{2\sqrt x}+\frac{4\sqrt[3]{x}}{3}`], true)}`),

        page(html`
          <${H2}>${t('Divide first, multiply first', 'اقسم الأول، وفك الأول')}</${H2}>
          ${ex(t('Divide (section)', 'القسمة (السكشن)'), [texd`y=\frac{1-x^3}{x}=x^{-1}-x^2`, texd`y'=-x^{-2}-2x=-\frac{1}{x^2}-2x`], true)}
          ${ex(t('A root below', 'المقام جذر'), [texd`\frac{4x^2-x+5}{\sqrt x}=4x^{3/2}-x^{1/2}+5x^{-1/2}`, texd`y'=6\sqrt x-\frac{1}{2\sqrt x}-\frac{5}{2\sqrt{x^3}}`])}
          ${ex(t('Multiply out (book)', 'فك الأقواس (الكتاب)'), [texd`F=(2x+1)(1-x^2)=2x+1-2x^3-x^2`, texd`F'=2-6x^2-2x`], true)}
          <${Hand} red=${true}>${t('Never differentiate each bracket and multiply: 2 · (−2x) is wrong!', 'أوعى تشتق كل قوس لوحده وتضربهم، ده غلط!')}</${Hand}>`),

        page(html`
          <${H2}>${t('More from the book', 'كمان من الكتاب')}</${H2}>
          <${TB} head=${true} cols="1.25fr 1fr" rows=${[[t('function', 'الدالة'), t('derivative', 'المشتقة')], [tex`x^3-x^4`, tex`3x^2-4x^3`], [tex`\frac{7}{x^3}-5x+4x^3`, tex`-\frac{21}{x^4}-5+12x^2`], [tex`5Q^{1.2}-4Q+10`, tex`6Q^{0.2}-4`], [t(tex`k\sqrt t` + ', k a parameter', tex`k\sqrt t` + ' والـ k ثابت'), tex`\frac{k}{2\sqrt t}`]]} />
          ${ex(t('Gradient at given points', 'الميل عند نقط معينة'), [texd`f=3x^2-6x+1,\quad f'=6x-6`, texd`f'(0)=-6,\quad f'(1)=0,\quad f'(2)=6`, texd`g(y)=y-\tfrac1y,\quad g'(y)=1+\tfrac{1}{y^2}`, texd`g'(1)=2`], true)}
          <${Box} kind="brain">${S(tex`f'(1)=0` + '. What does the graph of f look like at x = 1?', 'المشتقة عند 1 بصفر. شكل المنحنى إيه عند النقطة دي؟')}</${Box}>`),

        page(html`${exam(rq('r-sum', 4, /derivativeoff\(x\)=x2\+2x/, /derivativeoffunctionf\(x\)=3\(x2\+1\)/, /3\(x2\+1\)derivativeoffunction/, /y=3x3\+5x\+2/))}`),
        page(html`${exam(mq('q-60', /−9x2\+x\+7/))}`),
        page(html`
          <${H1}>${t('Rule 3: a bracket with a power', 'القاعدة التالتة: قوس مرفوع لأس')}</${H1}>
          <${Def}>${X('<b>General power rule</b>' + texd`\frac{d}{dx}[g(x)]^r=r\,[g(x)]^{r-1}\cdot\frac{d}{dx}[g(x)]` + 'The section writes it: ' + tex`(h(x))^n\to n(h(x))^{n-1}\cdot h'`, '<b>قاعدة القوة العامة</b> <bdi dir="ltr">(general power rule)</bdi>' + texd`\frac{d}{dx}[g(x)]^r=r\,[g(x)]^{r-1}\cdot\frac{d}{dx}[g(x)]` + 'والسكشن كاتبها: ' + tex`(h(x))^n\to n(h(x))^{n-1}\cdot h'`)}</${Def}>
          <${OL} items=${A ? ['<b>نزّل</b> الأس قدام.', '<b>قلل</b> الأس واحد، واللي جوه زي ما هو.', '<b>اضرب في مشتقة اللي جوه</b>.'] : ['Bring the power <b>down</b>.', '<b>Reduce</b> the power by one and keep the inside unchanged.', '<b>Multiply by the derivative of the inside</b>.']} />
          ${ex(t('Whole power', 'أس صحيح'), [texd`y=(x^2+3)^5`, texd`y'=5(x^2+3)^4\cdot2x=10x(x^2+3)^4`], true)}
          <${Talk} who="lens">${X('Do not forget move 3. That is where the wrong options of the exam live.', 'أوعى تنسى الحركة التالتة. اختيارات الامتحان الغلط كلها ساكنة هناك.')}</${Talk}>`, t('The general power rule', 'قاعدة القوة العامة')),

        page(html`<${Fig} name="ca-power" head=${t('Down, same inside, times inside ′', 'نزّل، سيب اللي جوه، اضرب في مشتقته')} />`),

        page(html`
          <${H2}>${t('Roots and fractions are powers too', 'الجذر والكسر برضه أسس')}</${H2}>
          <${Def}>${X('<b>Square root shortcut</b>' + texd`\frac{d}{dx}\sqrt{g(x)}=\frac{g'(x)}{2\sqrt{g(x)}}`, '<b>اختصار الجذر:</b> مشتقة اللي جوه على ضعف الجذر' + texd`\frac{d}{dx}\sqrt{g(x)}=\frac{g'(x)}{2\sqrt{g(x)}}`)}</${Def}>
          ${ex(t('Example, with the slope at x = 2', 'مثال، ومعاه الميل عند 2'), [texd`y=\sqrt{3x^2+4}`, texd`y'=\frac{6x}{2\sqrt{3x^2+4}}=\frac{3x}{\sqrt{3x^2+4}}`, texd`y'(2)=\frac{6}{\sqrt{16}}=\tfrac32`], true)}
          ${ex(t('Section 5: number over a bracket', 'السكشن 5: رقم على قوس'), [texd`y=\frac{2}{3-x}=2(3-x)^{-1}`, texd`y'=-2(3-x)^{-2}(-1)=\frac{2}{(3-x)^2}`])}`),

        page(html`
          <${H2}>${t('Two harder ones from the section', 'اتنين أصعب من السكشن')}</${H2}>
          ${ex(t('Section 4', 'السكشن 4'), [texd`y=(2x-1)^4+\sqrt{1-x}`, texd`y'=4(2x-1)^3(2)+\tfrac12(1-x)^{-1/2}(-1)`, texd`y'=8(2x-1)^3-\frac{1}{2\sqrt{1-x}}`], true)}
          ${ex(t('Section 6: number over a root', 'السكشن 6: رقم على جذر'), [texd`y=\frac{4}{\sqrt{6+2x^3}}=4(6+2x^3)^{-1/2}`, texd`y'=-\tfrac12(4)(6+2x^3)^{-3/2}(6x^2)`, texd`y'=\frac{-12x^2}{(6+2x^3)^{3/2}}`], true)}
          <${Hand}>${t('The inside of 1 − x gives −1. Small, and easy to lose.', 'اللي جوه 1 − x مشتقته سالب واحد. صغيرة وبتضيع بسهولة.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Two from the lecture', 'اتنين من المحاضرة')}</${H2}>
          ${ex(t('All three rules together', 'التلات قواعد مع بعض'), [texd`f(x)=\frac{45}{1+x+\sqrt x}=45(1+x+\sqrt x)^{-1}`, texd`f'=45(-1)(1+x+\sqrt x)^{-2}\cdot\left(1+\tfrac12x^{-1/2}\right)`, texd`f'(x)=\frac{-45\left(1+\frac{0.5}{\sqrt x}\right)}{(1+x+\sqrt x)^2}`, t('The 45 waits outside, the inside goes term by term.', 'الـ 45 بتستنى بره، واللي جوه بيتشتق حد حد.')], true)}
          ${ex(t('The variable is not always x', 'المتغير مش لازم يبقى x'), [texd`T=(1+2t)^2+t^3`, texd`\frac{dT}{dt}=2(1+2t)\cdot2+3t^2`, texd`=4(1+2t)+3t^2=4+8t+3t^2`], true)}`),

        page(html`
          <${Box} kind="pencil">${S('Be the marker (our own drill). Right ✓, or did they forget move 3 ✗?', 'خليك المصحّح (تدريب من عندنا). صح ✓ ولا نسي الحركة التالتة ✗؟')}
          <${Sort} id="s-m3" bins=${[['✓', t('right', 'صح')], ['✗', t('move 3 is missing', 'ناقصة الحركة التالتة')]]} items=${[
            [tex`(3x-5)^3\to3(3x-5)^2`, 1], [tex`(1+x)^6\to6(1+x)^5`, 0], [tex`(x^2+3)^5\to10x(x^2+3)^4`, 0], [tex`\sqrt{x+2}\to\frac{1}{2\sqrt{x+2}}`, 0], [tex`\sqrt{4x^2+5}\to\frac{1}{2\sqrt{4x^2+5}}`, 1], [tex`(3x-5)^{12}\to36(3x-5)^{11}`, 0], [tex`(x-2)^2\to2(x-2)`, 0]]} /></${Box}>
          <${Hand}>${t('(1 + x)⁶ is right: the inside derivative is 1, so nothing shows.', 'القوس اللي جواه 1 + x مشتقته 1، فالضرب مش باين.')}</${Hand}>`),

        page(html`${exam(rq('r-gp', 4, /h\(x\)=4x2\+5/, /h\(t\)=32/, /f\(x\)=4x2\+5,/, /f\(x\)=\(x−2\)2/))}`),
        page(html`${exam(rq('r-gp2', [4, 4, 2], /Findthederivativeoff\(x\)=1/, /derivativeoff\(x\)=x\+2is/, /Findthederivativeofy=\(3x−5\)3/, /derivativeoffunctionxis/, /y=\(3x−5\)12/))}`),
        page(html`${exam(html`${mq('q-20', /y=\(x4−7x\+1\)30/)}<${Gap} h=${10} />${mq('q-63', /2x2\+1\+1π/)}`)}`),

        page(html`
          <${H1}>${t('The tangent, written down', 'معادلة المماس')}</${H1}>
          <${Def}>${X('Tangent line to the graph of f at the point ' + tex`(a,f(a))` + ':' + texd`y-f(a)=f'(a)(x-a)` + 'It is the point-slope form with ' + tex`m=f'(a)` + '.', 'مماس منحنى f عند النقطة ' + tex`(a,f(a))` + ':' + texd`y-f(a)=f'(a)(x-a)` + 'هي نفسها point-slope form بس الميل ' + tex`m=f'(a)` + '.')}</${Def}>
          <${OL} items=${A ? ['هات ' + tex`f(a)` + ' من <b>الدالة</b>.', 'هات ' + tex`f'(x)` + '.', 'عوّض: ' + tex`f'(a)` + ' هي <b>الميل</b>.', 'حطهم في المعادلة وبسّط.'] : [tex`f(a)` + ' from the <b>function</b>.', 'Find ' + tex`f'(x)` + '.', tex`f'(a)` + ' is the <b>slope</b>.', 'Put them in the equation and simplify.']} />
          ${ex(t('Lecture: ' + tex`y=x^2` + ' at (−0.4, 0.16)', 'المحاضرة: ' + tex`y=x^2` + ' عند <bdi dir="ltr">(−0.4, 0.16)</bdi>'), [texd`2x=2(-0.4)=-0.8`, texd`y-0.16=-0.8(x-(-0.4))`, texd`y=-0.8x-0.16`], true)}`, t('Tangent and normal lines', 'المماس والعمودي')),

        page(html`
          ${ex(t('Lecture: ' + tex`f(x)=3x` + ' at x = 4', 'المحاضرة: ' + tex`f(x)=3x` + ' عند 4'), [texd`f'(x)=3,\quad f(4)=12`, texd`y-12=3(x-4)\Rightarrow y=3x`, t('The tangent line of a straight line is the line itself.', 'مماس الخط المستقيم هو الخط نفسه.')])}
          ${ex(t('Only the values are given', 'مديك الأرقام بس'), [texd`f(2)=7,\quad f'(2)=-3`, texd`y-7=-3(x-2)\Rightarrow y=-3x+13`], true)}
          <${Box} kind="watch">${S(tex`f(a)` + ' is the <b>y of the point</b>, ' + tex`f'(a)` + ' is the <b>slope</b>. The exam swaps them in the wrong options.', 'الـ ' + tex`f(a)` + ' هي <b>y بتاعة النقطة</b>، والـ ' + tex`f'(a)` + ' هي <b>الميل</b>. والاختيارات الغلط في الامتحان بتبدّلهم.')}</${Box}>
          ${exam(rq('tf-tan', 2, /equationoftangentlineisy/))}`),

        page(html`
          <${H2}>${t('The normal line', 'الخط العمودي (normal)')}</${H2}>
          <${Def}>${X('<b>Normal line:</b> the line perpendicular to the tangent at the same point. Its slope is' + texd`-\frac{1}{f'(a)}`, '<b>الـ normal line:</b> الخط العمودي على المماس في نفس النقطة، وميله:' + texd`-\frac{1}{f'(a)}`)}</${Def}>
          ${ex(t(tex`f=2x^2-3x` + ' at x = 2', 'الدالة ' + tex`f=2x^2-3x` + ' عند 2'), [texd`f(2)=2,\quad f'(2)=4(2)-3=5`, t('Tangent:', 'المماس:') + ' ' + tex`y=5x-8`, t('Normal:', 'العمودي:'), texd`y-2=-\tfrac15(x-2)`, texd`y=-\tfrac15x+\tfrac{12}{5}`], true)}
          <${Hand} arrow="right">${t('The next page draws exactly this one.', 'الصفحة الجاية راسمة المثال ده بالظبط.')}</${Hand}>`),

        page(html`<${Fig} name="ca-tangent" head=${t('Tangent and normal', 'المماس والعمودي')} />`),

        page(html`
          <${H2}>${t('Where is the tangent horizontal?', 'المماس أفقي فين؟')}</${H2}>
          <${P} small=${true}>${X('Horizontal means slope 0, so solve ' + tex`f'(x)=0` + '.', 'أفقي يعني ميله صفر، يبقى حل ' + tex`f'(x)=0` + '.')}</${P}>
          ${ex(t('Lecture: ' + tex`f(x)=\frac{1}{x^3-12x+1}`, 'المحاضرة: ' + tex`f(x)=\frac{1}{x^3-12x+1}`), [texd`f'(x)=-(x^3-12x+1)^{-2}(3x^2-12)`, texd`f'(x)=-\frac{3x^2-12}{(x^3-12x+1)^2}=0`, texd`3x^2-12=0\Rightarrow x^2=4\Rightarrow x=\pm2`, texd`f(2)=\tfrac{1}{8-24+1}=-\tfrac{1}{15}`, texd`f(-2)=\tfrac{1}{-8+24+1}=\tfrac{1}{17}`], true)}
          <${P} small=${true}>${X('The points: ' + tex`(2,-\frac{1}{15})` + ' and ' + tex`(-2,\frac{1}{17})` + '.', 'النقطتين: ' + tex`(2,-\frac{1}{15})` + ' و ' + tex`(-2,\frac{1}{17})` + '.')}</${P}>
          <${Hand}>${t('A fraction is 0 only when its top is 0. Then go back to f for y.', 'الكسر بيبقى صفر لما البسط صفر. وبعدها ارجع للدالة تجيب y.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Tangent parallel to a given line', 'مماس موازي لخط معين')}</${H2}>
          <${OL} items=${A ? ['هات <b>ميل الخط</b>.', 'لو السؤال قال <b>perpendicular</b>، اقلبه وغيّر إشارته.', 'حل ' + tex`f'(x)=` + ' الميل ده.'] : ['Find the <b>slope of the line</b>.', 'If the question says <b>perpendicular</b>, turn it over with a minus.', 'Solve ' + tex`f'(x)=` + ' that slope.']} />
          ${ex(t(tex`f=x^3-6x^2+5x+4` + ', parallel to ' + tex`5x-y=2`, 'الدالة ' + tex`f=x^3-6x^2+5x+4` + ' والمماس موازي لـ ' + tex`5x-y=2`), [t('The line has slope 5.', 'ميل الخط 5.'), texd`3x^2-12x+5=5`, texd`3x(x-4)=0`, texd`x=0\text{ or }x=4`, t('The points are (0, 4) and (4, −8).', 'النقطتين <bdi dir="ltr">(0, 4)</bdi> و <bdi dir="ltr">(4, −8)</bdi>.')], true)}
          <${Talk} who="lens">${X('The 2018/19 papers asked this twice with the same f: once parallel, once perpendicular.', 'في <bdi dir="ltr">2018/19</bdi> السؤال ده جه مرتين بنفس الدالة: مرة موازي ومرة عمودي.')}</${Talk}>`),

        page(html`${exam(rq('r-tan', 2, /f\(4\)=10/, /tangentlinetothegraphofy=x2atthepoint/, /3x3−5x2\+x\+3/))}`),
        page(html`${exam(rq('r-tan2', [2, 4, 4], /normallinetocurve/, /paralleltotheline6x/, /perpendiculartotheline6y/))}`),
        page(html`
          <${H1}>${t('The derivative is a speedometer', 'المشتقة عداد سرعة')}</${H1}>
          <${Def}>${X(tex`f'(a)` + ' = the <b>rate of change</b> of f(x) at x = a. Also called the <b>instantaneous rate of change</b>.', 'الـ ' + tex`f'(a)` + ' هي <b>معدل تغير</b> الدالة عند a، واسمها كمان <b>instantaneous rate of change</b>.')}</${Def}>
          ${ex(t('Lecture: ' + tex`f(x)=-\frac6x` + ' at x = 1', 'المحاضرة: ' + tex`f(x)=-\frac6x` + ' عند 1'), [texd`f(x)=-6x^{-1}\qquad f'(x)=\frac{6}{x^2}`, texd`f'(1)=\frac{6}{1^2}=6`, t('6 units per unit change in x.', 'يعني 6 وحدات لكل وحدة تغير في x.')], true)}
          <${H2}>${t('Position, velocity, acceleration', 'الموضع والسرعة والعجلة')}</${H2}>
          <${TB} cols="1fr 1.1fr" rows=${[[t('position (moving in a straight line)', 'الموضع (حركة في خط مستقيم)'), tex`s(t)`], [t('velocity', 'السرعة'), tex`v(t)=s'(t)`], [t('acceleration', 'العجلة'), tex`a(t)=v'(t)=s''(t)`]]} />
          <${Hand}>${t('Our analogy: s is the odometer, v the speedometer.', 'تشبيه من عندنا: s عداد المسافة، و v عداد السرعة.')}</${Hand}>`, t('Rate of change', 'معدل التغير')),

        page(html`
          <${H2}>${t('Turn words into S and S ′', 'حوّل الكلام لـ S ومشتقتها')}</${H2}>
          <${P} small=${true}>${X('Lecture: ' + tex`S(x)` + ' is the total sales for month x.', 'المحاضرة: ' + tex`S(x)` + ' هي إجمالي مبيعات الشهر x.')}</${P}>
          ${ex(t('(a) End of January: $120,560, rising at $1500 per month', 'الجزء (a): آخر يناير 120,560 دولار وبتزيد 1500 في الشهر'), [texd`S(1)=120{,}560\qquad S'(1)=1500`], true)}
          ${ex(t('(b) End of March: dropped to $80,000, falling by about $200 a day', 'الجزء (b): آخر مارس نزلت لـ 80,000 وبتقل حوالي 200 في اليوم'), [texd`S(3)=80{,}000`, texd`S'(3)=30\times(-200)=-6000`], true)}
          <${Box} kind="watch">${S('<b>Falling</b> means a negative derivative. The units must be <b>per month</b> (1 month = 30 days).', 'كلمة <b>falling</b> معناها مشتقة سالبة. والوحدة لازم تبقى <b>في الشهر</b>، والشهر 30 يوم.')}</${Box}>
          <${P} small=${true}>${X('‡ The slide says S is in <b>thousands</b> but answers in dollars. In thousands: 120.56, 1.5, 80 and −6. Same idea.', '‡ السلايد كاتبة إن S <b>بالآلاف</b> بس حلّت بالدولار. بالآلاف تبقى 120.56 و 1.5 و 80 و <bdi dir="ltr">−6</bdi>. والفكرة واحدة.')}</${P}>`),

        page(html`
          <${H1}>${t('Differentiate again', 'اشتق تاني')}</${H1}>
          <${P} small=${true}>${X('The derivative of ' + tex`f'` + ' is the <b>second derivative</b> ' + tex`f''` + ', then the third ' + tex`f'''` + '. From order 4 the number goes in brackets.', 'مشتقة ' + tex`f'` + ' هي <b>المشتقة التانية</b> ' + tex`f''` + '، وبعدها التالتة ' + tex`f'''` + '. ومن الرابعة بنكتب الرقم بين قوسين.')}</${P}>
          <${TB} head=${true} cols="auto 1.2fr 1fr" rows=${[[t('Order', 'الرتبة'), 'Prime', 'Leibniz'], ['1', tex`y'=f'(x)`, tex`\frac{df}{dx}`], ['2', tex`y''=f''(x)`, tex`\frac{d^2f}{dx^2}`], ['3', tex`y'''=f'''(x)`, tex`\frac{d^3f}{dx^3}`], ['4', tex`y^{(4)}=f^{(4)}(x)`, tex`\frac{d^4f}{dx^4}`], ['5', tex`y^{(5)}=f^{(5)}(x)`, tex`\frac{d^5f}{dx^5}`]]} />
          ${ex(t('Lecture: ' + tex`f(P)=(3P+1)^5`, 'المحاضرة: ' + tex`f(P)=(3P+1)^5`), [texd`f'(P)=5(3P+1)^4\cdot3=15(3P+1)^4`, texd`f''(P)=15\cdot4(3P+1)^3\cdot3=180(3P+1)^3`], true)}
          <${Hand} red=${true}>${t('Times the inside derivative, 3, EACH time.', 'اضرب في 3، مشتقة اللي جوه، كل مرة!')}</${Hand}>`, t('Higher derivatives', 'المشتقات الأعلى')),

        page(html`
          <${H2}>${t('Second derivative examples', 'أمثلة على المشتقة التانية')}</${H2}>
          ${ex(t('Lecture: ' + tex`3x^4+4x^2` + ' at x = 2', 'المحاضرة: ' + tex`3x^4+4x^2` + ' عند 2'), [texd`\frac{dy}{dx}=12x^3+8x\qquad\frac{d^2y}{dx^2}=36x^2+8`, texd`36(2)^2+8=144+8=152`], true)}
          ${ex(t('Book', 'الكتاب'), [texd`f=ax^2+bx+c`, texd`f'=2ax+b,\quad f''=2a`])}
          ${ex(t('Book: ' + tex`y=\frac{5}{x^2}=5x^{-2}` + ' ‡', 'الكتاب: ' + tex`y=\frac{5}{x^2}=5x^{-2}` + ' ‡'), [texd`\frac{dy}{dx}=-10x^{-3}=-\frac{10}{x^3}`, texd`\frac{d^2y}{dx^2}=30x^{-4}=\frac{30}{x^4}`], true)}
          <${P} small=${true}>${X('‡ The book prints ' + tex`5x^2` + ' and drops the fraction bars; its answers belong to ' + tex`\frac{5}{x^2}` + '.', '‡ الكتاب طابعها ' + tex`5x^2` + ' وناسي شرطة الكسر، والحل بتاعه لـ ' + tex`\frac{5}{x^2}` + '.')}</${P}>`),

        page(html`
          <${H2}>${X('Sheet 1: first, second, third', 'من Sheet 1: الأولى والتانية والتالتة')}</${H2}>
          <${TB} cols="1fr 1.5fr" rows=${[[tex`1-2x`, '<bdi dir="ltr">−2, 0, 0</bdi>'], [tex`(1+x)^6`, tex`6(1+x)^5` + '<br/>' + tex`30(1+x)^4` + '<br/>' + tex`120(1+x)^3`], [tex`\sin x`, tex`\cos x` + '<br/>' + tex`-\sin x` + '<br/>' + tex`-\cos x`], [tex`\ln(1+2x)`, tex`\frac{2}{1+2x}` + '<br/>' + tex`-\frac{4}{(1+2x)^2}` + '<br/>' + tex`\frac{16}{(1+2x)^3}`]].map(r => [r[0], '<span style="line-height:' + (/mfrac/.test(r[1]) ? 2.7 : 1.9) + '">' + r[1] + '</span>'])} />
          <${P} small=${true}>${X('The first step of sin and ln uses Lectures 4 and 6. After it, ln is only the general power rule on ' + tex`2(1+2x)^{-1}` + '.', 'أول خطوة في sin و ln قواعدها في محاضرة 4 ومحاضرة 6. وبعدها الـ ln مجرد قاعدة القوة العامة على ' + tex`2(1+2x)^{-1}` + '.')}</${P}>`),


        page(html`${exam(rq('r-der2', [2, 4], /Findthethirdderivative/, /Compute/, /g\(x\)=−64/))}`),

        page(html`
          <${H2}>${t('Translate the question', 'ترجم السؤال')}</${H2}>
          <${TB} head=${true} cols="1.3fr 1fr" rows=${[[t('The words', 'الكلام'), t('The maths', 'الرياضة')], ['"initial"', tex`t=0`], ['"hits the ground"', tex`s=0`], [t('"stops", "at rest"', '<bdi dir="ltr">"stops", "at rest"</bdi>'), tex`v=0`], ['"how far before it stops"', t('solve ' + tex`v=0` + ', put that t in <b>s</b>', 'حل ' + tex`v=0` + ' وعوّض بـ t في <b>s</b>')]]} />
          ${ex(t('A car after braking: ' + tex`s=3t-\frac14t^2` + ' meters', 'عربية بعد الفرامل: ' + tex`s=3t-\frac14t^2` + ' متر'), [texd`v=3-\tfrac12t=0\Rightarrow t=6\text{ s}`, texd`s(6)=18-9=9\text{ m}`, t('It travels 9 m before it stops.', 'يعني مشيت 9 متر قبل ما تقف.')], true)}
          <${Talk} who="dev">${X('So "how far" is s, and "when" is t.', 'يعني "how far" معناها s، و "when" معناها t.')}</${Talk}>`, t('Motion', 'الحركة')),

        page(html`<${Fig} name="ca-rocket" head=${t('The toy rocket', 'الصاروخ اللعبة')} />`),

        page(html`
          <${H2}>${t('The rocket, as you write it', 'الصاروخ زي ما هتكتبه')}</${H2}>
          <${P} small=${true}>${X('Height ' + tex`s(t)=160t-16t^2` + ' feet after t seconds (lecture).', 'الارتفاع ' + tex`s(t)=160t-16t^2` + ' قدم بعد t ثانية (المحاضرة).')}</${P}>
          ${ex(t('(a) Initial velocity, (b) after 2 seconds', 'الجزء (a) السرعة الابتدائية، و (b) بعد ثانيتين'), [texd`v(t)=160-32t\qquad v(0)=160\text{ ft/s}`, texd`v(2)=160-64=96\text{ ft/s}`])}
          ${ex(t('(c) Acceleration when t = 3', 'الجزء (c) العجلة عند 3'), [texd`a(t)=v'(t)=-32\text{ ft/s}^2`, t('Constant: the same at any time.', 'ثابتة: نفسها في أي وقت.')])}
          ${ex(t('(d) When does it hit the ground?', 'الجزء (d) هيخبط الأرض إمتى؟'), [texd`0=16t(10-t)\Rightarrow t=0\text{ or }t=10`, t('t = 0 is the start, so <b>10 seconds</b>.', 'الصفر هو لحظة الإطلاق، يبقى <b>10 ثواني</b>.')])}
          ${ex(t('(e) Velocity as it smashes into the ground', 'الجزء (e) سرعته وهو بيخبط الأرض'), [texd`v(10)=160-320=-160\text{ ft/s}`, t('The minus: 160 ft/s <b>downward</b>.', 'السالب معناه 160 <b>لتحت</b>.')], true)}`),

        page(html`${exam(rq('r-mot', 4, /toyrocket/, /accelerationwhent=5/, /brakes/))}`),

        page(html`
          <${H1}>${t('Sheet 1, solved', 'حل Sheet 1')}</${H1}>
          <div className="hf-calc3-sh"><${TB} cols="1fr" rows=${[
            ['a) ' + tex`x^2+2x+1` + ' &nbsp;→&nbsp; ' + tex`2x+2`], ['b) ' + tex`4x^3-3x^2+2x-1` + ' → ' + tex`12x^2-6x+2`], ['c) ' + tex`\frac14x^4+\frac13x^3+\frac12x^2` + ' → ' + tex`x^3+x^2+x`],
            ['d) ' + tex`-\frac{5x^8}{9}-\frac{8x^7}{13}-\frac{9x^6}{16}` + '<br/>→ ' + tex`-\frac{40}{9}x^7-\frac{56}{13}x^6-\frac{27}{8}x^5`], ['e) ' + tex`(3x-5)^3` + ' → ' + tex`9(3x-5)^2`],
            ['f) ' + tex`(\sqrt x-1)^2-(x^2+1)^4` + '<br/>→ ' + tex`2(\sqrt x-1)\frac{1}{2\sqrt x}-4(x^2+1)^3\cdot2x` + '<br/>= ' + tex`1-\frac{1}{\sqrt x}-8x(x^2+1)^3`],
            ['g) ' + tex`x^{11}-x^9+x^7-x^5` + '<br/>→ ' + tex`11x^{10}-9x^8+7x^6-5x^4`], ['h) ' + tex`x^{-5}+x^{-7}+x^{-9}-11` + '<br/>→ ' + tex`-5x^{-6}-7x^{-8}-9x^{-10}` + ' (−5 − 1 = −6)']].map(r => ['<bdi dir="ltr" style="line-height:' + (/mfrac/.test(r[0]) ? 2.35 : 1.7) + '">' + r[0] + '</bdi>'])} /></div>`, 'Sheet 1'),

        page(html`
          <${H2}>${t('Roots become powers', 'الجذور بتبقى أسس')}</${H2}>
          ${ex('<bdi dir="ltr">j)</bdi>', [texd`y=x+\sqrt x+\sqrt[3]x+\sqrt[5]x`, texd`y'=1+\frac{1}{2\sqrt x}+\frac{1}{3\sqrt[3]{x^2}}+\frac{1}{5\sqrt[5]{x^4}}`])}
          ${ex('<bdi dir="ltr">k)</bdi>', [texd`y=\sqrt[3]{x^8}-\sqrt[4]{x^7}+\sqrt[5]{x^6}`, texd`y'=\tfrac83x^{5/3}-\tfrac74x^{3/4}+\tfrac65x^{1/5}`])}
          ${ex(t('l) the 2 is under the root too', 'المسألة l: الـ 2 جوه الجذر كمان'), [texd`y=\frac{1}{\sqrt[3]{2x^4}}-\frac{1}{\sqrt[4]{2x^3}}`, texd`y'=-\frac{4}{3\sqrt[3]2}x^{-7/3}+\frac{3}{4\sqrt[4]2}x^{-7/4}`], true)}`),

        page(html`
          ${ex('<bdi dir="ltr">m)</bdi>', [texd`y=\frac{\sqrt[5]{4x}}{5}+\sqrt[4]{\frac{1}{x^3}}=\frac{\sqrt[5]4}{5}x^{1/5}+x^{-3/4}`, texd`y'=\frac{\sqrt[5]4}{25}x^{-4/5}-\tfrac34x^{-7/4}`], true)}
          ${ex('<bdi dir="ltr">n)</bdi>', [texd`y=\sqrt{x^5}-\sqrt[4]{x^9}=x^{5/2}-x^{9/4}`, texd`y'=\tfrac52x^{3/2}-\tfrac94x^{5/4}`])}
          <${H2}>${X('o) and p): a root inside a root', 'المسألتين o و p: جذر جوه جذر')}</${H2}>
          <${P} small=${true}>${X('Work from the <b>inside out</b>. Multiplying <b>adds</b> the powers. A root <b>divides</b> the power by its number: 2 for a square root, 3 for a cube root. The next page does both.', 'اشتغل <b>من جوه لبره</b>. الضرب <b>بيجمع</b> الأسس. والجذر <b>بيقسم</b> الأس على رقمه: 2 للتربيعي و 3 للتكعيبي. الصفحة الجاية فيها الاتنين.')}</${P}>`),

        page(html`<${Fig} name="ca-roots" head=${t('From the inside out', 'من جوه لبره')} />`),

        page(html`
          <${H2}>${t('q) looks terrible, but it is only adding', 'المسألة q شكلها مرعب، بس كلها جمع')}</${H2}>
          ${ex(t('for x > 0', 'لما x أكبر من صفر'), [texd`y=\frac{5x^{-3}\cdot\sqrt{x^4}\cdot\sqrt[3]{x^5}}{8x^9\cdot\sqrt[5]{x^{-8}}\cdot\sqrt[7]{x^{11}}\cdot\sqrt[9]x}`, t('Powers on top:', 'أسس البسط:'), texd`-3+2+\tfrac53=\tfrac23`, t('Powers below:', 'أسس المقام:'), texd`9-\tfrac85+\tfrac{11}7+\tfrac19=\tfrac{2861}{315}`, t('Subtract, then the power rule:', 'اطرح، وبعدها قاعدة القوة:'), texd`y=\tfrac58x^{-\frac{2651}{315}}`, texd`y'=-\tfrac{2651}{504}\,x^{-\frac{2966}{315}}`], true)}
          <${P} small=${true}>${X('The sheet has no letter i). Its last part (' + tex`x\ln x` + ', ' + tex`x^5e^x` + ', ' + tex`\frac{1+x}{1-x}` + ' and others) needs the product and quotient rules: Lecture 4.', 'الشيت مافيهوش حرف i. وآخر جزء فيه (زي ' + tex`x\ln x` + ' و ' + tex`x^5e^x` + ' و ' + tex`\frac{1+x}{1-x}` + ') محتاج الـ product والـ quotient rules، ودي محاضرة 4.')}</${P}>`),

        page(html`${exam(rq('r-sh1', [1, 2], /−5x89/, /y=4x55/), fromSheet)}`),
        page(html`${exam(rq('r-sh2', [1, 2], /y=x−5\+x−7/, /y=xx\+x2x33/), fromSheet)}`),

        page(html`
          <${Bullets} items=${A ? [
            'الميل: ' + tex`m=\frac{y_2-y_1}{x_2-x_1}` + '، والمعادلة: ' + tex`y-y_1=m(x-x_1)` + '.', 'المتوازيين <b>نفس الميل</b>، والمتعامدين حاصل ضربهم ' + tex`-1` + '.', 'ميل المنحنى هو <b>ميل المماس</b>، وهو limit لميول القاطع.', 'التعريف: ' + tex`\lim_{h\to0}\frac{f(x+h)-f(x)}{h}` + '، واشطب h قبل ما تعوّض.', 'قاعدة القوة: نزّل الأس واطرح واحد. <b>اكتبها أس الأول</b>.', 'الثابت لوحده صفر، والمضروب بيفضل.', 'القوس: نزّل، وقلل، و<b>اضرب في مشتقة اللي جوه</b>.', 'المماس: ' + tex`y-f(a)=f'(a)(x-a)` + '. والـ normal ميله ' + tex`-\frac{1}{f'(a)}` + '.', 'المماس الأفقي: ' + tex`f'(x)=0` + '.', 'الحركة: ' + tex`v=s'` + ' و ' + tex`a=v'=s''` + '. الوقوف يعني السرعة صفر.'
          ] : [
            'Slope: ' + tex`m=\frac{y_2-y_1}{x_2-x_1}` + '. Line: ' + tex`y-y_1=m(x-x_1)`, 'Parallel: <b>same slope</b>. Perpendicular: the product is −1.', 'The slope of a curve is the <b>slope of its tangent</b>: the limit of the secant slopes.', 'Definition: ' + tex`\lim_{h\to0}\frac{f(x+h)-f(x)}{h}` + '. Cancel h before you put 0.', 'Power rule: power down, minus one. <b>Rewrite first</b>.', 'A constant alone gives 0; multiplied, it stays.', 'A bracket: down, reduce, <b>times the derivative of the inside</b>.', 'Tangent: ' + tex`y-f(a)=f'(a)(x-a)` + '. Normal slope: ' + tex`-\frac{1}{f'(a)}` + '.', 'Horizontal tangent: ' + tex`f'(x)=0` + '.', 'Motion: ' + tex`v=s'` + ', ' + tex`a=v'=s''` + '. It stops when v = 0.'
          ]} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('You can measure any curve now', 'دلوقتي تقدر تقيس أي منحنى')}</${H1}>
            <${P}>${t('One point, one tangent, one slope.', 'نقطة واحدة، ومماس واحد، وميل واحد.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [3], t: Date.now() } }}>${t('Take the Lecture 3 quiz', 'حل كويز المحاضرة 3')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 3, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 3, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
