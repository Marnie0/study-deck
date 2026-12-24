// Head First chapter for Linear Algebra Lecture 2 (built on hf.js), English + Egyptian Arabic, same pages in both.
// First order differential equations: the three forms, separable equations, initial-value problems, factor first, the integrals, the section's examples, u = ax + by + c, homogeneous equations
// with u = y/x, Sheet 3 and the slides' practice list. Every fact, example and number comes from the lecture's notes (‡ = a corrected misprint or an addition); what is marked "ours" is ours.
(function () {
  const H = window.HF; H.chapters.la = H.chapters.la || {};
  const { html, T } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-la2')) {
    const s = document.createElement('style'); s.id = 'hf-css-la2';
    s.textContent = `
.hfb .hfp math.tml-display{ margin:.26em 0; overflow:hidden; } .hfb .hfp .mw-d{ margin:.2em 0; line-height:1.9; }
.hfb .hfp math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.32em; } .hfb .hfp .hf-mcq math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.16em; } .hfb .hfp .hf-la2-rp .w math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.1em; }
.hfb .hf-la2-ex{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 10px 6px; background:var(--paper); }
.hfb .hf-la2-ex.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 26%, transparent); }
.hfb .hf-la2-ex > b.t{ display:block; font:800 13.5px/1.25 var(--body); color:var(--hf-k); margin-bottom:2px; }
.hfb .hf-la2-ex > p{ margin:0; font-size:14px; line-height:1.4; color:var(--ink); } .hf-ar .hf-la2-ex > p, .hf-ar .hf-la2-ex > b.t{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-la2-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-la2-tb > span{ padding:4px 8px; font-size:13.8px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; display:flex; align-items:center; }
.hfb .hf-la2-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-la2-tb > span.k{ background:var(--hf-grey); font-weight:600; }
.hf-ar .hf-la2-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-la2-ol{ display:grid; gap:4px; margin:0; padding:0; list-style:none; counter-reset:cla2; }
.hfb .hf-la2-ol li{ position:relative; padding-left:26px; font-size:14px; line-height:1.38; color:var(--ink); counter-increment:cla2; }
.hfb .hf-la2-ol li::before{ content:counter(cla2); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-la2-ol li{ padding-left:0; padding-right:26px; line-height:1.58; font-family:"IBM Plex Sans Arabic", var(--body); } .hf-ar .hf-la2-ol li::before{ left:auto; right:0; top:2px; }
.hfb .hf-la2-rp{ display:grid; gap:5px; direction:ltr; }
.hfb .hf-la2-rp .q{ margin:0; font:600 13.8px/1.35 var(--body); color:var(--ink); } .hfb .hf-la2-rp .q small{ font:600 12.5px/1 var(--body); color:var(--graphite); }
.hfb .hf-la2-rp .os{ display:grid; gap:4px; margin-top:3px; }
.hfb .hf-la2-rp .tf{ display:grid; grid-template-columns:minmax(0,1fr) 112px; gap:8px; align-items:center; } .hfb .hf-la2-rp .tf .os{ margin:0; }
.hfb .hf-la2-rp .os button{ font:600 13.5px/1.2 var(--body); min-height:32px; padding:3px 4px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:center; }
.hfb .hf-la2-rp .os button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); } .hfb .hf-la2-rp .os button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 11%, var(--paper)); }
.hfb .hf-la2-rp .w{ margin:0; min-height:50px; border-left:3px solid var(--hf-k); padding-left:9px; font-size:13.5px; line-height:1.36; color:var(--ink); }
.hf-ar .hf-la2-rp .w[dir=rtl]{ border-left:0; padding-left:0; border-right:3px solid var(--hf-k); padding-right:9px; font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-la2-wk{ border:1.6px solid var(--hf-line); border-radius:8px; background:var(--paper); overflow:hidden; }
.hfb .hf-la2-wk > div{ padding:5px 10px; border-top:1px dotted var(--faint); min-height:30px; } .hfb .hf-la2-wk > div:first-child{ border-top:0; }
.hfb .hf-la2-wk p{ margin:0; font-size:13.5px; line-height:1.36; color:var(--graphite); } .hf-ar .hf-la2-wk p{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-la2-wk > div.z{ display:grid; place-items:center; color:var(--faint); font:800 15px/1 var(--body); }
`;
    document.head.appendChild(s);
  }

  const strip = s => String(s).replace(/<[^>]+>/g, '');
  const noref = s => String(s).replace(/\s*\(L\d[^()]*\)\s*$/, '');
  const Ex = ({ t, k, children }) => html`<div className=${'hf-la2-ex hf-in' + (k ? ' k' : '')}>${t && html`<b className="t">${T(t)}</b>`}${[].concat(children).filter(Boolean).map((x, i) => html`<p key=${i}>${typeof x === 'string' ? T(x) : x}</p>`)}</div>`;
  const ltr = c => typeof c === 'string' && /<math/.test(c) && !/[\u0600-\u06ff]/.test(c) ? '<bdi dir="ltr">' + c + '</bdi>' : c;   // several formulas in one cell keep their order on an Arabic page
  const TB = ({ cols, rows, head }) => html`<div className="hf-la2-tb hf-in" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(ltr(c))}</span>`))}</div>`;
  const OL = ({ items }) => html`<ol className="hf-la2-ol hf-in">${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;

  const shortSrc = s => strip(s).replace(/^Exam /, '').replace(/, Exam /g, ', ');
  // several short questions on one page: every one is answered on its own, and the reason of the last tap is shown below
  function Rapid({ id, qs, cols = 4 }) {
    const ar = useAr(), [p, setP] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null);
    const why = last == null ? null : ar && qs[last][1] ? qs[last][1][p[last]] : qs[last][0].o[p[last]][1];
    return html`<div className="hf-la2-rp hf-in">${qs.map(([q], i) => html`<div key=${i} className=${q.o.length === 2 ? 'tf' : ''}><p className="q">${T((i + 1) + '. ' + q.q)} <small>${!q.src ? '' : qs.length === 1 ? strip(q.src) : shortSrc(q.src)}</small></p>
        <div className="os" style=${{ gridTemplateColumns: `repeat(${q.o.length === 2 ? 2 : [].concat(cols)[i] || [].concat(cols)[0]}, minmax(0,1fr))` }}>${q.o.map((o, j) => html`<button key=${j} className=${p[i] == null ? '' : j === q.a ? 'ok' : j === p[i] ? 'no' : ''} aria-pressed=${String(p[i] === j)} onClick=${() => { if (p[i] == null) setP(Object.assign({}, p, { [i]: j })); setLast(i); }}>${T(o[0])}</button>`)}</div></div>`)}
      <p className="w" dir=${ar ? 'rtl' : 'ltr'}>${why ? T((ar ? 'سؤال ' : 'Question ') + (last + 1) + ': ' + noref(why)) : ar ? 'اختار إجابة، والسبب هيظهر هنا.' : 'Pick an answer and the reason appears here.'}</p></div>`;
  }
  // a written question solved one line at a time: guess the next line on paper, then tap. lines: [formula, English note, Arabic note]
  function Walk({ id, lines }) {
    const ar = useAr(), [n, setN] = H.K.useSlot(id, 0);
    return html`<div className="hf-in"><div className="hf-la2-wk">${lines.map((l, i) => i < n ? html`<div key=${i}>${l[1] && html`<p>${T(ar ? l[2] : l[1])}</p>`}${l[0] && T(l[0])}</div>` : html`<div key=${i} className="z">${i === n ? '?' : '·'}</div>`)}</div>
      <div className="hf-row" style=${{ marginTop: '7px' }}><button className="hf-btn solid" disabled=${n >= lines.length} onClick=${() => setN(n + 1)}>${ar ? 'السطر اللي بعده' : 'Next line'}</button><button className="hf-btn" disabled=${n >= lines.length} onClick=${() => setN(lines.length)}>${ar ? 'الحل كله' : 'Show all'}</button>${n > 0 && html`<button className="hf-btn" onClick=${() => setN(0)}>${ar ? 'من الأول' : 'Hide'}</button>`}</div></div>`;
  }

  H.chapters.la[2] = {
    title: 'First Order Differential Equations: Separable and Homogeneous', kicker: 'Chapter 2', run: 'y here, x there',
    ar: { title: 'معادلات الرتبة الأولى: separable و homogeneous', kicker: 'الفصل 2', run: 'الـ y هنا والـ x هناك' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, Go } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 2), arQ = ((window.AR && window.AR.la && window.AR.la.lectures && window.AR.la.lectures[2]) || {}).quiz || [];
      const norm = s => strip(s).replace(/[\s\u2061]+/g, '');
      const get = (re, own) => { const i = lec.quiz.findIndex(x => !!x.src === !own && re.test(norm(x.q))), q = lec.quiz[i]; return q ? [Object.assign({}, q, { o: q.o.map(o => [o[0], noref(o[1])]) }), arQ[i] && arQ[i].map(noref)] : null; };   // the doctors' questions have a source; the pattern sees the text without spaces and tags
      const mq = (id, re) => { const g = get(re); return g && html`<${MCQ} id=${id} q=${g[0]} why=${g[1]} />`; };
      const rq = (id, cols, ...res) => html`<${Rapid} id=${id} cols=${cols} qs=${res.map(r => get(r)).filter(Boolean)} />`;
      const own = (id, cols, ...res) => html`<${Rapid} id=${id} cols=${cols} qs=${res.map(r => get(r, true)).filter(Boolean)} />`;
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<p className="hf-p small">${X(en, ar)}</p>`;
      const ex = (tt, lines, k) => html`<${Ex} t=${tt} k=${k}>${lines}</${Ex}>`;
      const exam = (el, title) => html`<${Box} kind="exam" title=${title}>${el}</${Box}>`;
      const fig = (name, en, ar, sec) => page(html`<${Fig} name=${name} head=${t(en, ar)} />`, sec);
      const fromLec = t('From the lecture', 'من أمثلة المحاضرة'), fromSheet = t('From the sheet', 'من الشيت'), ours = t('Practice questions (ours)', 'أسئلة تدريب (من عندنا)');
      const b = s => '<bdi dir="ltr">' + s + '</bdi>';
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('Socks and shirts are mixed in one basket. Before you can fold them you must do one thing first. What is it?', 'شرابات وقمصان متلخبطين في سبت واحد. قبل ما تطبقهم لازم تعمل حاجة واحدة الأول. إيه هي؟')}</${Box}>
          <${P} small=${true}>${X('<b>Sort</b> them. This chapter does the same with x and y: put every y on one side, every x on the other, and only then integrate. (Our analogy.)', '<b>تفرزهم</b>. الفصل ده بيعمل نفس الحاجة: كل الـ y في ناحية وكل الـ x في ناحية، وبعدها بس نكامل. (تشبيه من عندنا.)')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Next line</b> buttons: write the line yourself, then tap.', 'زرار <b>السطر اللي بعده</b>: اكتب السطر بنفسك وبعدين دوس.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('A misprint of the slides, corrected, or a small addition.', 'غلطة مطبوعة في السلايدز واتصلّحت، أو إضافة صغيرة.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('You need your integrals from Calculus.', 'محتاج التكاملات بتاعة الـ Calculus.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">2</span><span className="t">${A ? html`الفصل التاني<br/>معادلات الرتبة الأولى` : html`Chapter two<br/>First order DEs`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('y Here, x There', 'الـ y هنا والـ x هناك')}</${H1}></div>
          <${Talk} who="dev">${X('Can I integrate ' + tex`2xy^2` + ' with respect to x?', 'ينفع أكامل ' + tex`2xy^2` + ' بالنسبة لـ x؟')}</${Talk}>
          <${Talk} who="curve" flip=${true}>${X('Not while I am in there! y is a function of x, and you do not know me yet. Take me to the other side first.', 'مش وأنا جواها! الـ y دالة في x وإنت لسه ماتعرفنيش. انقلني الناحية التانية الأول.')}</${Talk}>
          <${P}>${X('Three methods: <b>separable</b>, <b>reducible to separable</b> and <b>homogeneous</b>. The last two only <b>turn</b> the DE into a separable one.', 'تلات طرق: <b>separable</b>، و <b>reducible to separable</b>، و <b>homogeneous</b>. وآخر اتنين كل شغلهم إنهم <b>يحوّلوا</b> المعادلة لـ separable.')}</${P}>
          <${Hand} arrow="right">${t('"Solve by separable" is in 3 of our 5 papers.', 'سؤال "حل بالـ separable" في 3 من الـ 5 ورقات اللي معانا.')}</${Hand}>`, t('Forms and methods', 'الأشكال والطرق')),

        page(html`
          <${H1}>${t('One equation, three forms', 'معادلة واحدة وتلات أشكال')}</${H1}>
          <${Def}>${X('A first order DE may appear in one of three forms:', 'معادلة الرتبة الأولى بتيجي بواحد من تلات أشكال:')}${X(texd`\frac{dy}{dx}=f(x,y)` + texd`F\left(x,y,\frac{dy}{dx}\right)=0` + texd`M(x,y)dx+N(x,y)dy=0`, texd`\frac{dy}{dx}=f(x,y)` + texd`F\left(x,y,\frac{dy}{dx}\right)=0` + texd`M(x,y)dx+N(x,y)dy=0`)}</${Def}>
          <${P} small=${true}>${X('They are the same equation written differently. From the third form:', 'التلاتة نفس المعادلة بكتابة مختلفة. ومن الشكل التالت:')}${X(texd`\frac{dy}{dx}=-\frac{M}{N}`, texd`\frac{dy}{dx}=-\frac{M}{N}`)}</${P}>
          <${Hand} red=${true}>${t('Do not forget the minus!', 'أوعى تنسى السالب!')}</${Hand}>`),

        page(html`
          <${H2}>${t('Three methods', 'تلات طرق')}</${H2}>
          <${TB} head=${true} cols="auto 1fr 1fr" rows=${[[t('method', 'الطريقة'), t('shape of dy/dx', 'شكل المشتقة'), t('first step', 'أول خطوة')], ['Separable', tex`g(x)\,h(y)`, t('y with dy, x with dx', 'الـ y مع dy والـ x مع dx')], ['Reducible', tex`f(ax+by+c)`, tex`u=ax` + ' ' + tex`+by+c`], ['Homo-<br/>geneous', tex`f\left(\frac yx\right)`, tex`u=\frac yx,\ y=ux`]]} />
          <${H2}>${t('How to choose', 'تختار إزاي')}</${H2}>
          <${OL} items=${A ? ['جرّب <b>تحلل</b> اليمين لجزء x في جزء y.', 'منفعش؟ دوّر على <b>مجموعة واحدة متكررة</b> ' + tex`ax+by+c` + '.', 'مفيش؟ شوف هل كله يتكتب بـ ' + tex`\frac yx` + '.'] : ['Try to <b>factor</b> the right side into (x part)(y part).', 'You cannot? Look for <b>one repeated group</b> ' + tex`ax+by+c` + '.', 'No group? Test whether everything can be written with ' + tex`\frac yx` + '.']} />
          <${P} small=${true}>${X('Lecture 3 adds exact, reducible to exact, linear and Bernoulli.', 'ومحاضرة 3 بتزود exact و reducible to exact و linear و Bernoulli.')}</${P}>`),

        fig('la-method', 'Which method would you pick?', 'هتختار أنهي طريقة؟'),

        page(html`
          <${H1}>${t('Method 1: separable', 'الطريقة 1: separable')}</${H1}>
          <${Def}>${X('A <b>separable</b> DE can be expressed as the <b>product</b> of a function of x and a function of y:', 'الـ <b>separable</b> بتتكتب <b>حاصل ضرب</b> دالة في x في دالة في y:')}${X(texd`\frac{dy}{dx}=g(x)\cdot h(y),\quad h(y)\ne0`, texd`\frac{dy}{dx}=g(x)\cdot h(y),\quad h(y)\ne0`)}</${Def}>
          ${ex(t('As a quotient (first slide)', 'على شكل قسمة (أول سلايد)'), [texd`\frac{dy}{dx}=\frac{g(x)}{h(y)}`, texd`\int h(y)dy=\int g(x)dx+c`], true)}
          ${ex(t('In the M, N form', 'في شكل الـ M و N'), [texd`a(x)b(y)dx+c(x)d(y)dy=0`, t('Divide by ' + tex`b(y)c(x)` + ':', 'اقسم على ' + tex`b(y)c(x)` + ':'), texd`\frac{a(x)}{c(x)}dx+\frac{d(y)}{b(y)}dy=0`])}`, t('Separable', 'الـ separable')),

        page(html`
          <${H2}>${t('Four steps', 'أربع خطوات')}</${H2}>
          <${OL} items=${A ? ['<b>حلّل</b> عوامل.', '<b>افصل</b>: كل y مع dy وكل x مع dx، بالضرب والقسمة <b>بس</b>.', '<b>كامل</b> الطرفين. ثابت واحد c كفاية.', '<b>اعزل y</b> لو سهلة، وعوّض بالشرط لو موجود.'] : ['<b>Factor</b>.', '<b>Separate</b>: all y with dy, all x with dx, using multiplication and division <b>only</b>.', '<b>Integrate</b> both sides. One constant c is enough.', '<b>Solve for y</b> if it is easy, and use the condition if there is one.']} />
          <${Box} kind="watch">${S(tex`\frac{dy}{dx}=x+y` + ' is <b>not</b> separable: a sum cannot be written as (x part)(y part). But ' + tex`xy+x=x(y+1)` + ' <b>is</b>.', 'المعادلة ' + tex`\frac{dy}{dx}=x+y` + ' <b>مش</b> separable، لأن الجمع مش بيتكتب جزء x في جزء y. لكن ' + tex`xy+x=x(y+1)` + ' <b>تنفع</b>.')}</${Box}>
          <${P} small=${true}>${X('‡ Step 2 can lose a solution: ' + tex`y=0` + ' satisfies ' + tex`y'=2xy^2` + ', but dividing by ' + tex`y^2` + ' removes it. The course assumes ' + tex`y\ne0` + '.', '‡ الخطوة التانية ممكن تضيّع حل: ' + tex`y=0` + ' بيحقق ' + tex`y'=2xy^2` + '، بس القسمة على ' + tex`y^2` + ' شالته. والمادة بتفترض ' + tex`y\ne0` + '.')}</${P}>`),

        page(html`
          <${Box} kind="pencil">${S('<b>S</b> separable, <b>N</b> not. (Equations of this lecture.)', 'الحرف <b>S</b> يعني separable، و <b>N</b> يعني لأ. (معادلات من المحاضرة.)')}
          <${Sort} id="s-sep" bins=${[['S', 'separable'], ['N', t('not separable', 'مش separable')]]} items=${[[tex`y'+xy=y`, 0], [tex`y'=\sin(x+y+1)`, 1], [tex`y'=e^{x+y-1}`, 0], [tex`xy'=y+xe^{y/x}`, 1], [tex`y'=y^2-4`, 0]]} /></${Box}>
          <${Hand}>${t('Collect the y terms first: y − xy = y(1 − x).', 'هات حدود الـ y مع بعض الأول وبعدين حلل.')}</${Hand}>`),

        page(html`
          <${H2}>${X('Lecture example: ' + tex`\frac{dy}{dx}=2xy^2`, 'مثال المحاضرة: ' + tex`\frac{dy}{dx}=2xy^2`)}</${H2}>
          ${ex(t('Separate (assume ' + tex`y^2` + ' is never zero)', 'افصل (بفرض إن ' + tex`y^2` + ' مش صفر)'), [texd`\frac{dy}{y^2}=2x\,dx`])}
          ${ex(t('Integrate', 'كامل'), [texd`\int y^{-2}dy=\int2x\,dx`, texd`-y^{-1}+C_1=x^2+C_2`, texd`-\frac1y=x^2+C`, t('The two constants became one: ' + tex`C=C_2-C_1` + '.', 'الثابتين بقوا واحد: ' + tex`C=C_2-C_1` + '.')], true)}
          ${ex(t('Solve for y', 'اعزل y'), [texd`y=-\frac{1}{x^2+C}`], true)}
          <${P} small=${true}>${X('<b>Check:</b> ' + tex`y'=\frac{2x}{(x^2+C)^2}` + ' and ' + tex`2xy^2=\frac{2x}{(x^2+C)^2}` + '. The same.', '<b>اتأكد:</b> ' + tex`y'=\frac{2x}{(x^2+C)^2}` + ' وكمان ' + tex`2xy^2=\frac{2x}{(x^2+C)^2}` + '. نفس الحاجة.')}</${P}>`),

        fig('la-split', 'Watch the two sides', 'اتفرج على الناحيتين'),

        page(html`
          ${exam(mq('q-2xy2', /^ThesolutionoffirstorderODE/))}
          <${Box} kind="watch">${S(tex`\int y^{-2}dy=-y^{-1}` + ', not ' + tex`\ln y^2` + ' and not ' + tex`\frac{y^{-3}}{-3}` + '. And add C <b>before</b> you turn the fraction over.', 'التكامل ' + tex`\int y^{-2}dy=-y^{-1}` + '، مش ' + tex`\ln y^2` + ' ولا ' + tex`\frac{y^{-3}}{-3}` + '. وحط الـ C <b>قبل</b> ما تقلب الكسر.')}</${Box}>`),

        fig('la-cplace', 'C in its place, or at the end?', 'الـ C في مكانها ولا في الآخر؟'),

        page(html`
          <${Box} kind="exam" title=${t('Written: Final 2025/26', 'مقالي: فاينال 2025/26')}>${S('Solve ' + tex`\frac{dy}{dx}=\frac{y^2}{x}` + ' (by using separable).', 'حل ' + tex`\frac{dy}{dx}=\frac{y^2}{x}` + ' بطريقة الـ separable.')}
          <${Gap} h=${6} /><${Walk} id="w-e1" lines=${[[tex`\frac{dy}{y^2}=\frac{dx}x`, 'Separate', 'افصل'], [tex`\int y^{-2}dy=\int\frac{dx}x`, 'Integrate', 'كامل'], [tex`-\frac1y=\ln|x|+c`, '', ''], [tex`y=-\frac1{\ln|x|+c}`, 'Solve for y', 'اعزل y'], [tex`y'=\frac1{(\ln|x|+c)^2}\cdot\frac1x=\frac{y^2}x`, 'Check', 'اتأكد']]} /></${Box}>`),

        page(html`
          <${Box} kind="exam" title=${t('Written: Midterm 2023/24, Final 2022/23', 'مقالي: ميدتيرم 2023/24 وفاينال 2022/23')}>${S('Solve ' + tex`(x^2+4)y'=2xy` + '.', 'حل ' + tex`(x^2+4)y'=2xy` + '.')}
          <${Gap} h=${6} /><${Walk} id="w-e2" lines=${[[tex`\frac{dy}y=\frac{2x}{x^2+4}dx`, 'Divide by y and by ' + tex`x^2+4`, 'اقسم على y وعلى ' + tex`x^2+4`], [tex`\ln|y|=\ln(x^2+4)+c`, '2x is the derivative of ' + tex`x^2+4`, 'البسط 2x هو مشتقة ' + tex`x^2+4`], [tex`y=C(x^2+4)`, 'With ' + tex`C=\pm e^c`, 'والثابت ' + tex`C=\pm e^c`], [tex`(x^2+4)\,2Cx=2x\,C(x^2+4)`, 'Check, with ' + tex`y'=2Cx`, 'اتأكد، و ' + tex`y'=2Cx`]]} /></${Box}>
          <${Hand} red=${true}>${t('After ln, the constant multiplies: C(x² + 4).', 'بعد الـ ln الثابت بيبقى مضروب مش مجموع.')}</${Hand}>`),

        page(html`
          <${H1}>${t('One curve, please', 'منحنى واحد لو سمحت')}</${H1}>
          <${Def}>${X('In many physical problems we need the <b>particular solution</b> that satisfies a condition of the form ' + tex`y(x_0)=y_0` + '. This is an <b>initial condition</b>.<br/>Finding a solution of the DE that satisfies the initial condition is an <b>initial-value problem (IVP)</b>.', 'في مسايل كتير محتاجين <b>particular solution</b> بيحقق شرط شكله ' + tex`y(x_0)=y_0` + '. الشرط ده اسمه <b>initial condition</b>.<br/>والمسألة اللي فيها معادلة وشرط اسمها <b>initial-value problem (IVP)</b>.')}</${Def}>
          <${P} small=${true}>${X('The solution that still has c in it is the <b>general solution</b>.', 'والحل اللي لسه فيه c اسمه <b>general solution</b>.')}</${P}>
          <${Talk} who="dev">${X('So c is a question, and the condition is the answer.', 'يعني الـ c سؤال، والشرط هو الإجابة.')}</${Talk}>
          <${Talk} who="curve" flip=${true}>${X('Exactly. There are many of us. Tell me one point and I will come out alone.', 'بالظبط. إحنا كتير. قول نقطة واحدة وأنا أطلعلك لوحدي.')}</${Talk}>`, t('Initial-value problems', 'مسايل IVP')),

        page(html`
          <${H2}>${t('The lecture example', 'مثال المحاضرة')}</${H2}>
          ${ex(t('Solve ' + tex`\frac{dy}{dx}=e^{x+y-1},\ y(0)=1`, 'حل ' + tex`\frac{dy}{dx}=e^{x+y-1},\ y(0)=1`), [t('Split the power: a sum in the power is a product.', 'فك الأس: الجمع في الأس معناه ضرب.'), texd`\frac{dy}{dx}=e^x\,e^{y-1}`, texd`\int e^xdx=\int e^{1-y}dy+c`, texd`e^x=-e^{1-y}+c`], true)}
          ${ex(t('Put x = 0, y = 1', 'عوّض ' + b('x = 0, y = 1')), [texd`1=-1+c\ \Rightarrow\ c=2`, texd`e^x+e^{1-y}-2=0`], true)}
          <${Hand}>${t('Watch the sign of the integral of e to the 1 − y.', 'خد بالك من إشارة تكامل الـ e.')}</${Hand}>`),

        fig('la-ivp', 'The condition picks one curve', 'الشرط بيختار منحنى واحد'),

        page(html`
          <${H2}>${t('Book example', 'مثال الكتاب')}</${H2}>
          <${P} small=${true}>${X(tex`\sin x\,dx+y\,dy=0,\ y(0)=1` + '. This notation means ' + tex`\sin x+y\frac{dy}{dx}=0` + '.', 'المعادلة ' + tex`\sin x\,dx+y\,dy=0` + ' والشرط ' + tex`y(0)=1` + '. الكتابة دي معناها ' + tex`\sin x+y\frac{dy}{dx}=0` + '.')}</${P}>
          ${ex(t('General solution', 'الحل العام'), [texd`\int y\,dy=\int-\sin x\,dx`, texd`\frac{y^2}2=\cos x+c_1`, texd`y=\sqrt{2\cos x+c_2},\quad c_2=2c_1`], true)}
          ${ex(t('Use y(0) = 1', 'استخدم ' + b('y(0) = 1')), [texd`1=2+c_2\ \Rightarrow\ c_2=-1`, texd`y=\sqrt{2\cos x-1}`, t('It lives on ' + tex`\left(-\frac\pi3,\frac\pi3\right)` + ', since we need ' + tex`\cos x\ge\frac12` + '.', 'الحل موجود على ' + tex`\left(-\frac\pi3,\frac\pi3\right)` + ' لأن لازم ' + tex`\cos x\ge\frac12` + '.')], true)}
          <${P} small=${true}>${X('We take the + root because ' + tex`y(0)=1` + ' is positive.', 'أخدنا الجذر الموجب لأن ' + tex`y(0)=1` + ' موجبة.')}</${P}>`),

        page(html`
          <${H2}>${t('The same, with limits (book)', 'نفس المثال بحدود (الكتاب)')}</${H2}>
          <${P} small=${true}>${X('Start both integrals <b>at the condition</b>, and no c is needed:', 'ابدأ التكاملين <b>من الشرط</b>، ومش هتحتاج c:')}</${P}>
          ${ex('', [texd`\int_1^y y\,dy=\int_0^x-\sin x\,dx`, texd`\frac{y^2}2-\frac12=\cos x-1`, texd`y=\sqrt{2\cos x-1}`], true)}
          <${Dumb} qa=${A ? [['أعوض بالشرط إمتى؟', 'أول ما تكامل وتحط c، قبل ما تعزل y. الأرقام بتبقى أسهل.'], ['لازم أكتب c في الطرفين؟', 'لأ. ثابتين بيتجمعوا في ثابت واحد.']] : [['When do I use the condition?', 'Right after you integrate and write c, before you solve for y. The numbers are easier there.'], ['Do I write a c on both sides?', 'No. Two constants combine into one.']]} />`),

        page(html`${exam(rq('r-ivp', 2, /^SolvetheIVPdydx=ex\+y−1/, /^Solve\(2xy\+2x\)dx/), fromLec)}`),

        page(html`
          <${H1}>${t('From implicit to explicit', 'من implicit لـ explicit')}</${H1}>
          ${ex(t('Lecture: ' + tex`\frac{dy}{dx}=2x(1+y^2)e^{x^2}`, 'المحاضرة: ' + tex`\frac{dy}{dx}=2x(1+y^2)e^{x^2}`), [texd`\frac{1}{1+y^2}dy=2x\,e^{x^2}dx`, t('On the right let ' + tex`u=x^2,\ du=2x\,dx` + ':', 'في اليمين خد ' + tex`u=x^2,\ du=2x\,dx` + ':'), texd`\int2xe^{x^2}dx=\int e^udu=e^u`, texd`\tan^{-1}y+C_1=e^{x^2}+C_2`, texd`\tan^{-1}y=e^{x^2}+C`], true)}
          <${P} small=${true}>${X('Now y is an <b>implicit</b> function of x. Take the tangent of both sides to get it <b>explicit</b>:', 'كده y <b>implicit</b>. خد tan للطرفين تبقى <b>explicit</b>:')}${X(texd`y=\tan\left(e^{x^2}+C\right)`, texd`y=\tan\left(e^{x^2}+C\right)`)}</${P}>
          <${Hand} red=${true}>${t('C stays inside the tangent.', 'الـ C بتفضل جوه الـ tan.')}</${Hand}>`, t('Implicit to explicit', 'من implicit لـ explicit')),

        page(html`
          <${H2}>${t('The sinh example', 'مثال الـ sinh')}</${H2}>
          ${ex(t('The slide solves ' + tex`\frac{dy}{dx}=\sqrt{1+y^2}` + ', y = 0 at x = 0', 'السلايد بتحل ' + tex`\frac{dy}{dx}=\sqrt{1+y^2}` + ' والشرط ' + b('y(0) = 0')), [texd`\int\frac{dy}{\sqrt{1+y^2}}=\int dx+c`, texd`\sinh^{-1}y=x+c`, t(tex`c=0` + ', so ' + tex`y=\sinh x` + '.', 'الثابت ' + tex`c=0` + ' يبقى ' + tex`y=\sinh x` + '.')], true)}
          <${Box} kind="watch">${S('<b>The wording of that slide is wrong</b> ‡. It says "the slope m of a curve is 0 where the curve crosses the y-axis, and ' + tex`\frac{dy}{dx}=\sqrt{1+y^2}` + '; find m". That slope is never less than 1, so it cannot be 0.', '<b>كلام السلايد دي غلط</b> ‡. بتقول إن ميل المنحنى m بصفر عند محور y، و ' + tex`\frac{dy}{dx}=\sqrt{1+y^2}` + '، وعايزة m. الميل ده عمره ما يقل عن 1، فمستحيل يبقى صفر.')}</${Box}>
          <${P} small=${true}>${X('The solution fits ' + tex`\frac{dm}{dx}=\sqrt{1+m^2},\ m(0)=0` + ', which gives ' + tex`m=\sinh x` + '.', 'الحل ماشي مع ' + tex`\frac{dm}{dx}=\sqrt{1+m^2},\ m(0)=0` + '، ومنها ' + tex`m=\sinh x` + '.')}</${P}>`),

        page(html`${exam(rq('r-tan', 2, /^Solvedydx=2x\(1\+y2\)ex2/, /^Solvey′=ey−x/), fromLec)}`),

        page(html`
          <${H1}>${t('Factor first, then separate', 'حلّل الأول وبعدين افصل')}</${H1}>
          <${P} small=${true}>${X('Lecture example. The section marked it <b>VIP</b>:', 'مثال المحاضرة، والسكشن كاتب عليه <b>VIP</b>:')}${X(texd`(x^2y+2x^2)\frac{dy}{dx}=xy+2y+x+2`, texd`(x^2y+2x^2)\frac{dy}{dx}=xy+2y+x+2`)}</${P}>
          ${ex(t('Common factor left, grouping right', 'عامل مشترك شمال، وتجميع يمين'), [texd`x^2(y+2)\frac{dy}{dx}=y(x+2)+(x+2)`, texd`x^2(y+2)dy=(x+2)(y+1)dx`], true)}
          ${ex(t('Separate, and split the fractions', 'افصل وفك الكسور'), [texd`\frac{y+2}{y+1}dy=\frac{x+2}{x^2}dx`, texd`\int\left(1+\frac1{y+1}\right)dy=\int\left(\frac1x+\frac2{x^2}\right)dx+c`, texd`y+\ln|y+1|=\ln|x|-\frac2x+c`], true)}
          <${P} small=${true}>${X('Note ' + tex`\int2x^{-2}dx=-\frac2x` + '. (The slide writes ln without | |.)', 'خد بالك ' + tex`\int2x^{-2}dx=-\frac2x` + '. (السلايد كاتبة ln من غير القيمة المطلقة.)')}</${P}>`, t('Factor first', 'حلّل الأول')),

        fig('la-factor', 'Four terms, one rectangle', 'أربع حدود ومستطيل واحد'),

        page(html`
          <${Talk} who="lens">${X('Now you try one. Group in pairs before you decide.', 'جرّب إنت واحدة. جمّع كل اتنين مع بعض قبل ما تحكم.')}</${Talk}>
          <${Box} kind="pencil" title=${ours}>${own('r-sep', 1, /^WhichoftheseDEsisseparable/)}</${Box}>`),

        page(html`
          <${H2}>${X('Book Example 1', 'مثال 1 في الكتاب')}</${H2}>
          <${P} small=${true}>${X(tex`2xy+6x+(x^2-4)y'=0` + ' (the title line prints xy; the solution uses 2xy ‡).', 'المعادلة ' + tex`2xy+6x+(x^2-4)y'=0` + ' (العنوان مطبوع فيه xy والحل ماشي بـ 2xy ‡).')}</${P}>
          ${ex('', [texd`(x^2-4)y'=-2x(y+3)`, texd`\frac{y'}{y+3}=-\frac{2x}{x^2-4},\quad x\ne\pm2`, texd`\ln|y+3|=-\ln|x^2-4|+c`, texd`(y+3)(x^2-4)=A`, texd`y=\frac{A}{x^2-4}-3`], true)}
          ${ex(t('From ln to a clean form', 'من الـ ln لشكل نضيف'), [t(tex`\ln P+\ln Q=c` + ' gives ' + tex`PQ=A` + ', with the new constant ' + tex`A=\pm e^c` + '. Here ' + tex`A=0` + ' gives ' + tex`y=-3` + ', which is also a solution.', 'لو ' + tex`\ln P+\ln Q=c` + ' يبقى ' + tex`PQ=A` + ' والثابت الجديد ' + tex`A=\pm e^c` + '. وهنا ' + tex`A=0` + ' بتدي ' + tex`y=-3` + ' وده برضه حل.')])}`),

        page(html`
          <${H2}>${t('When y does not come out (book)', 'لما الـ y ماتطلعش لوحدها (الكتاب)')}</${H2}>
          ${ex(tex`y^4y'+y'+x^2+1=0`, [texd`(y^4+1)y'=-x^2-1`, texd`\frac{y^5}5+y=-\frac{x^3}3-x+c`, t('We cannot easily solve this for y, so leave it <b>implicit</b>.', 'مش سهل نعزل y هنا، فنسيبها <b>implicit</b>.')], true)}
          <${Talk} who="dev">${X('So I can stop there and still get the mark?', 'يعني أقف هنا وآخد الدرجة؟')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('Step 4 says solve for y <b>if it is easy</b>. An implicit solution is a solution.', 'الخطوة 4 بتقول اعزل y <b>لو سهلة</b>. والـ implicit solution حل برضه.')}</${Talk}>`),

        page(html`
          <${H1}>${t('The integrals you need here', 'التكاملات اللي هتحتاجها هنا')}</${H1}>
          <${TB} head=${true} cols="1fr 1fr" rows=${[[t('integral', 'التكامل'), t('result (+ c)', 'الناتج (+ c)')], [tex`\int y^n\,dy,\ n\ne-1`, tex`\frac{y^{n+1}}{n+1}`], [tex`\int\frac{dy}y`, tex`\ln|y|`], [tex`\int\frac{dy}{1+y^2}`, tex`\tan^{-1}y`], [tex`\int\frac{dy}{\sqrt{1-y^2}}`, tex`\sin^{-1}y`], [tex`\int\frac{dy}{\sqrt{1+y^2}}`, tex`\sinh^{-1}y`], [tex`\int e^{-y}\,dy`, tex`-e^{-y}`], [tex`\int\cot y\,dy`, tex`\ln|\sin y|`], [tex`\int\tan y\,dy`, tex`-\ln|\cos y|`], [tex`\int\ln x\,dx`, tex`x\ln x-x`]]} />`, t('Integrals', 'التكاملات')),

        page(html`
          <${H2}>${t('Two patterns (section hint)', 'شكلين لازم تلمحهم (السكشن)')}</${H2}>
          ${ex(t('The top is the derivative of the bottom', 'البسط مشتقة المقام'), [texd`\int\frac{f'}{f}dx=\ln|f|+c`, t('From the exam: ' + tex`\int\frac{2x}{x^2+4}dx=\ln(x^2+4)+c`, 'من الامتحان: ' + tex`\int\frac{2x}{x^2+4}dx=\ln(x^2+4)+c`)], true)}
          ${ex(t('A power, and an arctan', 'أس، و arctan'), [texd`\int u'u^ndx=\frac{u^{n+1}}{n+1}+c,\ n\ne-1`, texd`\int\frac{dx}{x^2+a^2}=\frac1a\tan^{-1}\frac xa+c`], true)}
          <${H2}>${t('By parts (section)', 'التكامل بالتجزئة (السكشن)')}</${H2}>
          ${ex('', [texd`\int u\,dv=uv-\int v\,du`, t('Choose u by the order <b>ILATE</b>: inverse, ln, algebraic (x), trigonometric, exponential.', 'اختار u بترتيب <b>ILATE</b>: الدوال العكسية، ln، الجبرية (x)، المثلثية، الأسية.')], true)}`),

        page(html`
          <${H2}>${t('Partial fractions (section)', 'الـ partial fractions (السكشن)')}</${H2}>
          ${ex('', [texd`\frac{1}{y(1-y)}=\frac Ay+\frac B{1-y}`, texd`1=A(1-y)+By`, t('Put ' + tex`y=0` + ': ' + tex`A=1` + '. Put ' + tex`y=1` + ': ' + tex`B=1` + '.', 'حط ' + tex`y=0` + ' تطلع ' + tex`A=1` + '، وحط ' + tex`y=1` + ' تطلع ' + tex`B=1` + '.')], true)}
          <${Box} kind="pencil">${S('Match every integral with its result.', 'وصّل كل تكامل بناتجه.')}
          <${Gap} h=${6} /><${Match} id="m-int" left=${[tex`\int y^{-2}dy`, tex`\int\frac{dy}{1+y^2}`, tex`\int\cot y\,dy`, tex`\int\ln x\,dx`]} right=${[tex`\ln|\sin y|`, tex`x\ln x-x`, tex`-\frac1y`, tex`\tan^{-1}y`]} answer=${[2, 3, 0, 1]} /></${Box}>`),

        page(html`
          <${H1}>${t('The section\'s examples', 'أمثلة السكشن')}</${H1}>
          ${ex(b('(a)') + ' ' + tex`y'=\frac x{y^2},\ y(0)=3`, [texd`\int y^2dy=\int x\,dx`, texd`\frac{y^3}3=\frac{x^2}2+c`, t('At x = 0, y = 3: ' + tex`c=9` + ', so ' + tex`\frac{y^3}3=\frac{x^2}2+9` + '.', 'عوّض بالشرط: ' + tex`c=9` + ' يبقى ' + tex`\frac{y^3}3=\frac{x^2}2+9` + '.')], true)}
          ${ex(b('(b)') + ' ' + tex`\frac{dy}{dx}=\frac{y^2+1}{x^2+4}`, [texd`\int\frac{dy}{y^2+1}=\int\frac{dx}{x^2+4}`, texd`\tan^{-1}y=\frac12\tan^{-1}\frac x2+c`, t('Here ' + tex`a=2` + ' because ' + tex`4=2^2` + '.', 'الـ ' + tex`a=2` + ' لأن ' + tex`4=2^2` + '.')], true)}`, t('Section examples', 'أمثلة السكشن')),

        page(html`
          ${ex(b('(c)') + ' ' + tex`x^2dy+y^2dx=0`, [texd`x^2dy=-y^2dx`, texd`\int y^{-2}dy=-\int x^{-2}dx`, texd`-\frac1y=\frac1x+c`], true)}
          ${ex(b('(d)') + ' ' + tex`y'=\frac{xy}{\sqrt{x^2-4}}`, [texd`\int\frac{dy}y=\frac12\int2x(x^2-4)^{-1/2}dx`, texd`\ln|y|=\frac12\cdot\frac{(x^2-4)^{1/2}}{1/2}+c`, texd`\ln|y|=\sqrt{x^2-4}+c`], true)}
          <${Hand}>${t('In (d): 2x is the derivative of the inside.', 'في (d): الـ 2x هي مشتقة اللي جوه.')}</${Hand}>`),

        page(html`
          ${ex(b('(e)') + ' ' + tex`x^5\cos y\,dy+x^2\sin y\,dx=0`, [texd`\int\frac{\cos y}{\sin y}dy=-\int\frac{x^2}{x^5}dx`, texd`=-\int x^{-3}dx`, texd`\ln|\sin y|=\frac1{2x^2}+c`], true)}
          ${ex(b('(1)') + ' ' + tex`(1+x)dy-y\,dx=0`, [texd`\int\frac{dy}y=\int\frac{dx}{1+x}`, texd`\ln|y|=\ln|1+x|+c`, t('which is ' + tex`y=C(1+x)` + '.', 'يعني ' + tex`y=C(1+x)` + '.')], true)}`),

        page(html`
          <${Box} kind="pencil">${S('(2) Solve ' + tex`\frac{dy}{dx}+xy=y,\ y(0)=1` + '.', 'رقم (2): حل ' + tex`\frac{dy}{dx}+xy=y,\ y(0)=1` + '.')}
          <${Gap} h=${6} /><${Walk} id="w-s2" lines=${[[tex`\frac{dy}{dx}=y-xy=y(1-x)`, 'Collect y first', 'هات الـ y مع بعض الأول'], [tex`\int\frac{dy}y=\int(1-x)dx`, 'Separate', 'افصل'], [tex`\ln|y|=x-\frac{x^2}2+c`, 'Integrate', 'كامل'], [tex`\ln1=0\ \Rightarrow\ c=0`, 'At x = 0, y = 1', 'عوّض بالشرط'], [tex`\ln|y|=x-\frac{x^2}2`, '', '']]} /></${Box}>`),

        page(html`
          <${H2}>${t('Two that need by parts', 'اتنين محتاجين تجزئة')}</${H2}>
          ${ex(b('(4)') + ' ' + tex`\frac{dy}{dx}+y=yxe^{x+2}`, [texd`\int\frac{dy}y=\int(xe^{x+2}-1)dx`, t('By parts, ' + tex`u=x,\ dv=e^{x+2}dx` + ':', 'بالتجزئة، ' + tex`u=x,\ dv=e^{x+2}dx` + ':'), texd`\int xe^{x+2}dx=xe^{x+2}-e^{x+2}`, texd`\ln|y|=xe^{x+2}-e^{x+2}-x+c`], true)}
          ${ex(b('(5)') + ' ' + tex`\frac{dy}{dx}=\frac{1+\ln x}{4y^3}`, [texd`\int4y^3dy=\int(1+\ln x)dx`, t('By parts, ' + tex`u=\ln x,\ dv=dx` + ': ' + tex`\int\ln x\,dx=x\ln x-x` + '.', 'بالتجزئة، ' + tex`u=\ln x,\ dv=dx` + ': ' + tex`\int\ln x\,dx=x\ln x-x` + '.'), texd`y^4=x+x\ln x-x+c`, texd`y^4=x\ln x+c`], true)}`),

        page(html`
          <${H2}>${t('Two with partial fractions', 'اتنين بالـ partial fractions')}</${H2}>
          ${ex(b('(6)') + ' ' + tex`\frac{dy}{dx}=y-y^2=y(1-y)`, [texd`\int\left(\frac1y+\frac1{1-y}\right)dy=x+c`, texd`\ln|y|-\ln|1-y|=x+c`, t('The minus comes from the derivative of ' + tex`1-y` + '.', 'السالب جه من مشتقة ' + tex`1-y` + '.')], true)}
          ${ex(b('(7)') + ' ' + tex`\frac{dy}{dx}=y^2-4=(y-2)(y+2)`, [texd`1=A(y+2)+B(y-2)`, t('y = 2: ' + tex`A=\frac14` + '. y = −2: ' + tex`B=-\frac14` + '.', 'عند ' + b('y = 2') + ': ' + tex`A=\frac14` + '. وعند ' + b('y = −2') + ': ' + tex`B=-\frac14` + '.'), texd`\tfrac14\ln|y-2|-\tfrac14\ln|y+2|=x+c`], true)}`),

        page(html`<${Box} kind="pencil" title=${ours}>${own('r-ig', [2, 1], /^Solvedydx=x2y3/, /^Solvedydx=1\+y2x2\+9/)}</${Box}>`),

        page(html`
          <${H1}>${t('Method 2: name the group u', 'الطريقة 2: سمّي المجموعة u')}</${H1}>
          <${Def}>${X('<b>Reducible to separable:</b>' + texd`\frac{dy}{dx}=f(ax+by+c)` + 'Put ' + tex`u=ax+by+c` + '. This transforms the DE into a <b>separable</b> one.', 'الـ <b>reducible to separable</b> شكلها:' + texd`\frac{dy}{dx}=f(ax+by+c)` + 'خد ' + tex`u=ax+by+c` + ' وهتتحول لـ <b>separable</b>.')}</${Def}>
          <${OL} items=${A ? ['سمّي u.', 'اشتق بالنسبة لـ x: ' + tex`\frac{du}{dx}=a+b\frac{dy}{dx}` + '.', 'عوّض ' + tex`\frac{dy}{dx}=f(u)` + '.', 'افصل u عن x وكامل.', 'رجّع ' + tex`ax+by+c` + ' مكان u.'] : ['Name u.', 'Differentiate with respect to x: ' + tex`\frac{du}{dx}=a+b\frac{dy}{dx}` + '.', 'Put ' + tex`\frac{dy}{dx}=f(u)` + '.', 'Separate u and x, and integrate.', 'Put ' + tex`ax+by+c` + ' back in place of u.']} />
          <${Hand} red=${true}>${t('Step 5 is the one people forget.', 'الخطوة 5 هي اللي الناس بتنساها.')}</${Hand}>`, t('Reducible: u = ax + by + c', 'الـ reducible')),

        fig('la-usub', 'Build du/dx', 'ابني مشتقة u'),

        page(html`
          <${H2}>${X('Lecture 1: ' + tex`\frac{dy}{dx}=(2x+y+7)^2`, 'مثال المحاضرة 1: ' + tex`\frac{dy}{dx}=(2x+y+7)^2`)}</${H2}>
          ${ex(t('Let ' + tex`u=2x+y+7`, 'خد ' + tex`u=2x+y+7`), [texd`\frac{du}{dx}=2+\frac{dy}{dx}=2+u^2`, texd`\int\frac{du}{2+u^2}=\int dx+c`, texd`\frac1{\sqrt2}\tan^{-1}\frac u{\sqrt2}=x+c`], true)}
          ${ex(t('Put u back', 'رجّع u لأصلها'), [texd`\frac1{\sqrt2}\tan^{-1}\left(\frac{2x+y+7}{\sqrt2}\right)=x+c`], true)}
          <${P} small=${true}>${X('It is the pattern ' + tex`\int\frac{du}{u^2+a^2}` + ' with ' + tex`a=\sqrt2` + '.', 'ده شكل ' + tex`\int\frac{du}{u^2+a^2}` + ' والـ ' + tex`a=\sqrt2` + '.')}</${P}>`),

        page(html`
          <${H2}>${X('Lecture 2: ' + tex`\frac{dy}{dx}=\sin(x+y+1)`, 'مثال المحاضرة 2: ' + tex`\frac{dy}{dx}=\sin(x+y+1)`)}</${H2}>
          ${ex(t('Let ' + tex`u=x+y+1`, 'خد ' + tex`u=x+y+1`), [texd`\frac{du}{dx}=1+\sin u`, texd`\int\frac{du}{1+\sin u}=\int dx+c`, t('Multiply top and bottom by ' + tex`1-\sin u` + ':', 'اضرب فوق وتحت في ' + tex`1-\sin u` + ':'), texd`\int\frac{1-\sin u}{1-\sin^2u}du=\int\left(\sec^2u-\frac{\sin u}{\cos^2u}\right)du`, texd`\tan u-\frac1{\cos u}=x+c`], true)}
          <${Box} kind="watch">${S('<b>The slide\'s last line has a sign error</b> ‡: it writes ' + tex`\tan u+(\cos u)^{-1}` + '. The derivative of ' + tex`\frac1{\cos u}` + ' is ' + tex`\frac{\sin u}{\cos^2u}` + ', so the sign must be <b>minus</b>.', '<b>آخر سطر في السلايد إشارته غلط</b> ‡: كاتب ' + tex`\tan u+(\cos u)^{-1}` + '. مشتقة ' + tex`\frac1{\cos u}` + ' هي ' + tex`\frac{\sin u}{\cos^2u}` + '، يبقى لازم <b>سالب</b>.')}</${Box}>`),

        page(html`${exam(rq('r-u', [2, 1], /^Fordydx=\(2x\+3y\+5\)2/, /^Solve:dydx−sin\(x\+y\)/), fromSheet)}`),

        page(html`
          <${Box} kind="pencil" title=${ours}>${own('r-u2', 2, /^Fordydx=\(x−y\+3\)2/)}</${Box}>
          ${ex(t('Another substitution (book): ' + tex`y''-2y'=5`, 'تعويض تاني (الكتاب): ' + tex`y''-2y'=5`), [t('There is no y, so let ' + tex`u=y'` + ': ' + tex`u'=5+2u` + ', separable (the book uses an integrating factor, Lecture 3).', 'مفيش y، فخد ' + tex`u=y'` + ' تبقى ' + tex`u'=5+2u` + ' وهي separable (الكتاب حلها بـ integrating factor، محاضرة 3).'), texd`\tfrac12\ln|5+2u|=x+c,\ \ u=-\tfrac52+Ce^{2x}`, t('Integrate ' + tex`y'=u` + ':', 'كامل ' + tex`y'=u` + ':'), texd`y=-\tfrac52x+C_1e^{2x}+C_2`], true)}`),

        page(html`
          <${H1}>${t('Method 3: homogeneous', 'الطريقة 3: homogeneous')}</${H1}>
          <${Def}>${X(texd`\frac{dy}{dx}=f\left(\frac yx\right)` + 'The right side is a homogeneous function of <b>degree zero</b>. Put ' + tex`u=\frac yx` + ': the DE becomes separable.', texd`\frac{dy}{dx}=f\left(\frac yx\right)` + 'اليمين homogeneous function من <b>درجة صفر</b>. خد ' + tex`u=\frac yx` + ' تبقى separable.')}</${Def}>
          ${ex(t('Homogeneous function of degree n (book)', 'دالة homogeneous من درجة n (الكتاب)'), [texd`F(\lambda x,\lambda y)=\lambda^nF(x,y)`, t('For a polynomial: all of the terms have the <b>same degree</b>.', 'في كثيرة الحدود: كل الحدود <b>نفس الدرجة</b>.')], true)}
          ${ex(t('Two rules (book)', 'قاعدتين (الكتاب)'), [t('Degree n over degree k: ' + tex`\frac FG` + ' has degree ' + tex`n-k` + '.', 'درجة n على درجة k: الناتج ' + tex`\frac FG` + ' درجته ' + tex`n-k` + '.'), t('Degree 0 means a function of ' + tex`\frac yx` + '. Proof: take ' + tex`\lambda=\frac1x` + ', then ' + tex`F(x,y)=F(1,\frac yx)` + '.', 'درجة 0 معناها دالة في ' + tex`\frac yx` + '. الإثبات: خد ' + tex`\lambda=\frac1x` + ' تلاقي ' + tex`F(x,y)=F(1,\frac yx)` + '.')])}`, t('Homogeneous: u = y/x', 'الـ homogeneous')),

        fig('la-rays', 'One ray, one slope', 'شعاع واحد وميل واحد'),

        page(html`
          <${H2}>${t('What degree is it?', 'درجتها كام؟')}</${H2}>
          <${TB} head=${true} cols="1fr auto" rows=${[[t('function (book)', 'الدالة (الكتاب)'), t('degree', 'الدرجة')], [tex`3x^6+x^4y^2`, '6'], [tex`x\sqrt{x^2+y^2}`, t('2 (positive factor)', '2 (لمعامل موجب)')], [tex`\sin\frac yx`, '0'], [tex`\frac1{x+y}`, '−1']]} />
          <${P} small=${true}>${X('<b>Quick test</b> for ' + tex`M\,dx+N\,dy=0` + ': M and N homogeneous of the <b>same degree</b>. In ' + tex`xy\,dy+(x^2+xy-y^2)dx=0` + ' every term has degree 2.', '<b>اختبار سريع</b> لـ ' + tex`M\,dx+N\,dy=0` + ': لو M و N <b>نفس الدرجة</b>. في ' + tex`xy\,dy+(x^2+xy-y^2)dx=0` + ' كل حد من الدرجة التانية.')}</${P}>
          ${ex(t('Write it with y/x: divide by the highest power of x', 'اكتبها بـ y/x: اقسم على أكبر أس لـ x'), [texd`\frac{\sqrt{5x^2+y^2}}x=\sqrt{5+\left(\frac yx\right)^2}\ (x>0)`, texd`\frac{y^3+x^2y}{x^2y+x^3}=\frac{(y/x)^3+(y/x)}{(y/x)+1}`], true)}`),

        page(html`
          <${H2}>${X('Five steps with y = ux', 'خمس خطوات مع ' + b('y = ux'))}</${H2}>
          <${OL} items=${A ? ['اكتب ' + tex`\frac{dy}{dx}=f\left(\frac yx\right)` + '.', 'خد ' + tex`y=ux` + '. بقاعدة الضرب: ' + tex`\frac{dy}{dx}=u+x\frac{du}{dx}` + '.', 'اطرح u: ' + tex`x\frac{du}{dx}=f(u)-u` + '.', 'كامل: ' + tex`\int\frac{du}{f(u)-u}=\int\frac{dx}x+c` + '.', 'رجّع ' + tex`u=\frac yx` + '.'] : ['Write ' + tex`\frac{dy}{dx}=f\left(\frac yx\right)` + '.', 'Let ' + tex`y=ux` + '. By the product rule ' + tex`\frac{dy}{dx}=u+x\frac{du}{dx}` + '.', 'Subtract u: ' + tex`x\frac{du}{dx}=f(u)-u` + '.', 'Integrate: ' + tex`\int\frac{du}{f(u)-u}=\int\frac{dx}x+c` + '.', 'Put ' + tex`u=\frac yx` + ' back.']} />
          <${Box} kind="pencil" title=${ours}>${own('r-ux', 4, /^Ify=ux,whereuisafunctionofx/)}</${Box}>`),

        page(html`
          <${H2}>${X('Lecture 1: ' + tex`x\frac{dy}{dx}=y+xe^{y/x}`, 'مثال المحاضرة 1: ' + tex`x\frac{dy}{dx}=y+xe^{y/x}`)}</${H2}>
          ${ex(t('Divide by x', 'اقسم على x'), [texd`\frac{dy}{dx}=\frac yx+e^{y/x}`])}
          ${ex(t('Let y = ux', 'خد ' + b('y = ux')), [texd`u+x\frac{du}{dx}=u+e^u`, texd`x\frac{du}{dx}=e^u`, texd`\int e^{-u}du=\int\frac1xdx+c`, texd`-e^{-u}=\ln|x|+c`, texd`-e^{-y/x}=\ln|x|+c`], true)}
          <${Hand}>${t('Here is the minus that the Lecture 1 slide forgot!', 'ده السالب اللي سلايد محاضرة 1 نسيته!')}</${Hand}>`),

        page(html`
          <${H2}>${X('Lecture 2: ' + tex`\frac{dy}{dx}=\frac{x+y}{x-y}`, 'مثال المحاضرة 2: ' + tex`\frac{dy}{dx}=\frac{x+y}{x-y}`)}</${H2}>
          <${P} small=${true}>${X('Divide top and bottom by x: ' + tex`\frac{1+u}{1-u}` + ' with ' + tex`u=\frac yx` + '.', 'اقسم فوق وتحت على x: ' + tex`\frac{1+u}{1-u}` + ' والـ ' + tex`u=\frac yx` + '.')}</${P}>
          ${ex('', [texd`x\frac{du}{dx}=\frac{1+u}{1-u}-u`, texd`=\frac{1+u-u+u^2}{1-u}=\frac{1+u^2}{1-u}`, texd`\int\frac{1-u}{1+u^2}du=\int\frac1xdx+c`], true)}
          ${ex(t('Split the integral in two', 'قسّم التكامل اتنين'), [texd`\int\frac{du}{1+u^2}=\tan^{-1}u`, texd`\int\frac{u\,du}{1+u^2}=\frac12\ln(1+u^2)`, texd`\tan^{-1}u-\frac12\ln(1+u^2)=\ln|x|+c`], true)}`),

        page(html`
          <${H2}>${X('Book Example 3: ' + tex`xy^2dy=(x^3+y^3)dx`, 'مثال 3 في الكتاب: ' + tex`xy^2dy=(x^3+y^3)dx`)}</${H2}>
          ${ex(t('With y = vx, dy = v dx + x dv', 'خد ' + b('y = vx') + ' و ' + b('dy = v dx + x dv')), [texd`xv^2x^2(v\,dx+x\,dv)=(x^3+v^3x^3)dx`, texd`x^4v^2dv=x^3dx`, texd`v^2dv=\frac{dx}x`, texd`\frac{v^3}3=\ln|x|+C=\ln(Ax)`, texd`y=x\left(3\ln(Ax)\right)^{1/3}`], true)}
          <${Box} kind="watch">${S('Slips on that book page ‡: A has the <b>same</b> sign as x (the book says opposite), because Ax must be positive. And ' + tex`y=0` + ' is <b>not</b> a solution: it would need ' + tex`0=x^3dx` + '.', 'غلطتين في صفحة الكتاب ‡: الـ A ليها <b>نفس</b> إشارة x (الكتاب بيقول العكس) لأن Ax لازم موجبة. و ' + tex`y=0` + ' <b>مش</b> حل، لأنها محتاجة ' + tex`0=x^3dx` + '.')}</${Box}>`),

        page(html`
          <${Box} kind="watch">${S('<b>Homogeneous has two meanings.</b> Lecture 1: a <b>linear</b> DE with ' + tex`f(x)=0` + '. Here: the right side depends on ' + tex`\frac yx` + ' only.', 'كلمة <b>homogeneous ليها معنيين</b>. محاضرة 1: معادلة <b>linear</b> والـ ' + tex`f(x)=0` + '. هنا: اليمين معتمد على ' + tex`\frac yx` + ' بس.')}</${Box}>
          <${Box} kind="pencil" title=${ours}>${own('r-dg', 4, /^ThefunctionF\(x,y\)=x3/)}</${Box}>
          <${Talk} who="lens">${X('Three on top, three below: degree 3 − 3. Count the powers of each term, then subtract.', 'عد أسس كل حد فوق وتحت، وبعدين اطرح الدرجتين.')}</${Talk}>`),

        page(html`
          <${Fireside} sub=${t('Tonight: the two substitutions. (Our own dialogue.)', 'الليلة: التعويضين مع بعض. (حوار من عندنا.)')} />
          <${Chat} names=${['ax + by + c', 'y/x']} lines=${A ? [
            [0, 'أنا بشوف مجموعة واحدة ماشية مع بعضها، فبسميها u.'], [1, 'وأنا بشوف كل الحدود نفس الدرجة، فبقسم على x.'],
            [0, 'مشتقتي سهلة: a زائد b في المشتقة.'], [1, 'وأنا مشتقتي بقاعدة الضرب: u زائد x في مشتقة u.'],
            [0, 'لو فيه رقم زي 7 مش بيضايقني، بيختفي.'], [1, 'أنا بيبوّظني! الـ 7 درجتها صفر.'],
            [0, 'بس في الآخر إحنا الاتنين بنوصل لـ separable.'], [1, 'ولازم نرجع لـ x و y قبل ما نمشي.']
          ] : [
            [0, 'I see one group that stays together, so I call it u.'], [1, 'I see terms of the same degree, so I divide by x.'],
            [0, 'My derivative is easy: a plus b times dy/dx.'], [1, 'Mine needs the product rule: u plus x times du/dx.'],
            [0, 'A number like 7 does not bother me. It disappears.'], [1, 'It ruins me! A 7 has degree 0.'],
            [0, 'But we both end at a separable DE.'], [1, 'And we both go back to x and y before we leave.']
          ]} />`),

        page(html`
          <${H1}>${t('Sheet 3, solved', 'شيت 3 محلول')}</${H1}>
          ${ex(b('1(i)') + ' ' + tex`(y+1)^2dy=yx\,dx,\ y(0)=\pi`, [t('Divide by y and expand:', 'اقسم على y وفك القوس:'), texd`\int\left(y+2+\frac1y\right)dy=\int x\,dx`, texd`\frac{y^2}2+2y+\ln|y|=\frac{x^2}2+c`, t('At x = 0, y = π: ' + tex`c=\frac{\pi^2}2+2\pi+\ln\pi`, 'عوّض بالشرط: ' + tex`c=\frac{\pi^2}2+2\pi+\ln\pi`)], true)}
          ${ex(b('1(ii)') + ' ' + tex`y\frac{dx}{dy}+x=\frac1{x^2},\ y(0)=0`, [texd`y\frac{dx}{dy}=\frac{1-x^3}{x^2}`, texd`\int\frac{x^2dx}{1-x^3}=\int\frac{dy}y`, texd`-\frac13\ln|1-x^3|=\ln|y|+c`, texd`y^3(1-x^3)=C`], true)}`, t('Sheet 3 solved', 'حل شيت 3')),

        page(html`
          <${Box} kind="watch">${S('In 1(ii) the printed condition gives ' + tex`C=0` + ', so only ' + tex`y=0` + ' is left. It is degenerate: ' + tex`\frac1{x^2}` + ' does not exist at x = 0 ‡. The useful part is the <b>general solution</b>, so show that.', 'في 1(ii) الشرط المطبوع بيدي ' + tex`C=0` + ' يعني ' + tex`y=0` + ' بس. الشرط مش مظبوط، لأن ' + tex`\frac1{x^2}` + ' مش موجودة عند الصفر ‡. المهم تكتب <b>الحل العام</b>.')}</${Box}>
          ${ex(b('2(i)') + ' ' + tex`(1+e^x)\frac{dy}{dx}+ye^x=0`, [texd`\int\frac{dy}y=-\int\frac{e^x}{1+e^x}dx`, texd`\ln|y|=-\ln(1+e^x)+c`, texd`y(1+e^x)=C`], true)}
          ${ex(b('2(ii)') + ' ' + tex`(1+x^2)dx+2x\sin y\,dy=0`, [texd`\int\left(\frac1x+x\right)dx=-\int2\sin y\,dy`, texd`\ln|x|+\frac{x^2}2=2\cos y+C`], true)}`),

        page(html`${exam(rq('r-s1', [2, 1], /^Solve:\(1\+ex\)dydx/, /^Solve:\(1\+x2\)dx/), fromSheet)}`),

        page(html`
          <${H2}>${t('The substitution ones', 'مسايل التعويض')}</${H2}>
          ${ex(b('2(iii)') + ' ' + tex`\frac{dy}{dx}-\sin(x+y)=0`, [t(tex`u=x+y` + ', ' + tex`\frac{du}{dx}=1+\sin u` + ', the same integral as the lecture:', 'خد ' + tex`u=x+y` + ' تبقى ' + tex`\frac{du}{dx}=1+\sin u` + '، نفس تكامل المحاضرة:'), texd`\tan u-\sec u=x+C`], true)}
          ${ex(b('2(iv)') + ' ' + tex`\frac{dy}{dx}=\tan^2(x+y+5)`, [t('Let ' + tex`u=x+y+5` + ':', 'خد ' + tex`u=x+y+5` + ':'), texd`\frac{du}{dx}=1+\tan^2u=\sec^2u`, texd`\int\cos^2u\,du=\int dx`, texd`\frac u2+\frac{\sin2u}4=x+C`, t('using ' + tex`\cos^2u=\frac{1+\cos2u}2` + '.', 'عشان ' + tex`\cos^2u=\frac{1+\cos2u}2` + '.')], true)}`),

        page(html`
          ${ex(b('2(v)') + ' ' + tex`\frac{dy}{dx}=9-\sqrt{x-2y+5}`, [t('Let ' + tex`u=x-2y+5` + ':', 'خد ' + tex`u=x-2y+5` + ':'), texd`\frac{du}{dx}=1-2(9-\sqrt u)=2\sqrt u-17`, t('Let ' + tex`s=\sqrt u,\ du=2s\,ds` + ':', 'وخد ' + tex`s=\sqrt u,\ du=2s\,ds` + ':'), texd`\int\frac{2s\,ds}{2s-17}=\int\left(1+\frac{17}{2s-17}\right)ds`, texd`\sqrt u+\frac{17}2\ln|2\sqrt u-17|=x+C`], true)}
          ${ex(b('2(vi)') + ' ' + tex`\frac{dy}{dx}=(2x+3y+5)^2`, [t('Let ' + tex`u=2x+3y+5` + '. The 3 <b>multiplies</b>:', 'خد ' + tex`u=2x+3y+5` + '. الـ 3 <b>بتضرب</b>:'), texd`\frac{du}{dx}=2+3u^2`, texd`\frac1{\sqrt6}\tan^{-1}\left(\frac{\sqrt6\,u}2\right)=x+C`], true)}`),

        page(html`
          <${H2}>${t('The homogeneous ones', 'مسايل الـ homogeneous')}</${H2}>
          ${ex(b('2(vii)') + ' ' + tex`x\,dy=\left(y+x\cot\frac yx\right)dx`, [t(tex`\frac{dy}{dx}=u+\cot u` + ', so ' + tex`x\frac{du}{dx}=\cot u` + ':', 'يعني ' + tex`\frac{dy}{dx}=u+\cot u` + ' ومنها ' + tex`x\frac{du}{dx}=\cot u` + ':'), texd`\int\tan u\,du=\int\frac{dx}x`, texd`-\ln|\cos u|=\ln|x|+c`, texd`x\cos\frac yx=C`], true)}
          ${ex(b('2(viii)') + ' ' + tex`xy\,dy+(x^2+xy-y^2)dx=0`, [texd`\frac{dy}{dx}=\frac{y^2-xy-x^2}{xy}=u-1-\frac1u`, texd`x\frac{du}{dx}=-\frac{u+1}u`, texd`\int\left(1-\frac1{u+1}\right)du=-\int\frac{dx}x`, texd`\frac yx-\ln\left|1+\frac yx\right|+\ln|x|=C`], true)}`),

        page(html`
          <${Box} kind="pencil" title=${fromSheet}>${S('2(xi) Solve ' + tex`(2xy+x^2)dy=(3y^2+2xy)dx` + '. All the terms have degree 2.', 'رقم 2(xi): حل ' + tex`(2xy+x^2)dy=(3y^2+2xy)dx` + '. كل الحدود من الدرجة التانية.')}
          <${Gap} h=${6} /><${Walk} id="w-xi" lines=${[[tex`\frac{dy}{dx}=\frac{3u^2+2u}{2u+1}`, 'Divide by ' + tex`x^2`, 'اقسم على ' + tex`x^2`], [tex`x\frac{du}{dx}=\frac{u^2+u}{2u+1}`, 'Subtract u', 'اطرح u'], [tex`\int\frac{2u+1}{u^2+u}du=\int\frac{dx}x`, 'The top is the derivative of the bottom', 'البسط مشتقة المقام'], [tex`u^2+u=Cx`, '', ''], [tex`y^2+xy=Cx^3`, 'Multiply by ' + tex`x^2`, 'اضرب في ' + tex`x^2`]]} /></${Box}>`),

        page(html`${exam(rq('r-s2', 2, /^Solve:xdy=\(y\+xcotyx\)dx/, /^Solve:\(2xy\+x2\)dy/), fromSheet)}`),

        page(html`
          <${H2}>${t('When the DE has dx/dy', 'لو المعادلة فيها dx/dy')}</${H2}>
          <${P} small=${true}>${X('1(iii) and 2(xiv), also in the section: ' + tex`y^2\frac{dx}{dy}+x^2=xy,\ y(1)=1` + '. The derivative is ' + tex`\frac{dx}{dy}` + ', so take ' + tex`u=\frac xy,\ x=uy` + '.', 'رقم 1(iii) و 2(xiv) وموجودة في السكشن: ' + tex`y^2\frac{dx}{dy}+x^2=xy,\ y(1)=1` + '. المشتقة هنا ' + tex`\frac{dx}{dy}` + '، فخد ' + tex`u=\frac xy,\ x=uy` + '.')}</${P}>
          ${ex('', [texd`\frac{dx}{dy}=\frac xy-\left(\frac xy\right)^2`, texd`u+y\frac{du}{dy}=u-u^2`, texd`-\int\frac{du}{u^2}=\int\frac{dy}y`, texd`\frac1u+c=\ln|y|,\quad \frac yx+c=\ln|y|`], true)}
          ${ex(t('At x = 1, y = 1', 'عند ' + b('x = 1, y = 1')), [texd`1+c=0\ \Rightarrow\ c=-1`, texd`y=x(\ln|y|+1)`], true)}`),

        page(html`${exam(rq('r-s3', 2, /^FindthesolutionoftheIVP:y2dxdy/), fromSheet)}
          <${Dumb} qa=${A ? [['الإجابة فيها y في الناحيتين، ده عادي؟', 'أيوه، ده implicit solution. اتأكد إن ' + b('x = 1, y = 1') + ' بتحققها: ' + tex`1=1(0+1)` + '.'], ['ليه مش ' + tex`u=\frac yx` + ' هنا؟', 'لأن اللي معاك ' + tex`\frac{dx}{dy}` + ': الـ y هي المتغير المستقل، فهي اللي تحت.']] : [['The answer has y on both sides. Is that fine?', 'Yes, it is an implicit solution. Check that x = 1, y = 1 satisfies it: ' + tex`1=1(0+1)` + '.'], ['Why not ' + tex`u=\frac yx` + ' here?', 'Because you have ' + tex`\frac{dx}{dy}` + ': y is the independent variable, so y goes below.']]} />`),

        page(html`
          <${H1}>${t('Practice list of the slides', 'تمارين آخر السلايدات')}</${H1}>
          <${P} small=${true}>${X('Printed at the end of the Lecture 3 slides under "Solve", without answers. All separable. The answers are ours, checked by substitution.', 'مطبوعة في آخر سلايدات محاضرة 3 تحت "Solve" ومن غير إجابات. كلها separable، والإجابات من عندنا ومتأكدين منها بالتعويض.')}</${P}>
          <${TB} head=${true} cols="1.12fr 1fr" rows=${[[t('equation', 'المعادلة'), t('solution', 'الحل')], [tex`2x(y+1)dx` + ' ' + tex`-\,y\,dy=0`, tex`x^2=y` + ' ' + tex`-\ln|y+1|+C`], [tex`\sin x\sin y\,dx` + ' ' + tex`+\cos x\cos y\,dy=0`, tex`\sin y=C\cos x`], [tex`ye^{2x}dx` + ' ' + tex`=(4+e^{2x})dy`, tex`y^2=C(4+e^{2x})`], [tex`x\cos y\,dx` + ' ' + tex`+\tan y\,dy=0`, tex`\frac{x^2}2+\sec y=C`], [tex`\tan^2y\,y'+\sin^3x=0`, tex`\tan y-y-\cos x` + ' ' + tex`+\frac{\cos^3x}3=C`], [tex`y'=1+y^2`, tex`y=\tan(x+C)`]]} />`, t('Practice list', 'تمارين')),

        page(html`
          <${TB} head=${true} cols="1.12fr 1fr" rows=${[[t('equation', 'المعادلة'), t('solution', 'الحل')], [tex`y'=(s+y)\cot x`, tex`s+y=C\sin x`], [tex`\frac{dx}{4(1+x^2)}-2dy=0`, tex`y=\frac18\tan^{-1}x+C`], [tex`y'=e^{y-x}`, tex`e^{-y}=e^{-x}+C`], [tex`2x(1+y^2)dx+dy=0`, tex`\tan^{-1}y=C-x^2`], [tex`\sqrt{1-y^2}dx` + ' ' + tex`-x\sqrt{x^2-1}\,dy=0`, '<span>' + tex`\sin^{-1}y=` + ' ' + tex`\sec^{-1}x+C` + ' (x &gt; 1)</span>'], [tex`(2xy+2x)dx-dy=0,` + ' ' + tex`y(0)=0`, tex`y=e^{x^2}-1`]]} />
          <${P} small=${true}>${X('‡ Two prints to read with care: the second equation (page before) has no "= 0" on the slide, and ' + tex`(s+y)\cot x` + ' has a letter <b>s</b>, a constant (it may be a misprint of 5).', '‡ حاجتين تاخد بالك منهم: المعادلة التانية (الصفحة اللي فاتت) مالهاش "= 0" في السلايد، و ' + tex`(s+y)\cot x` + ' فيها حرف <b>s</b>، ثابت (ممكن يكون 5 مطبوعة غلط).')}</${P}>`),

        page(html`
          <${H2}>${t('Three hints for that list', 'تلات مساعدات للتمارين دي')}</${H2}>
          ${ex(t('First row', 'أول صف'), [texd`2x\,dx=\frac y{y+1}dy=\left(1-\frac1{y+1}\right)dy`], true)}
          ${ex(t('The one with ' + tex`\tan^2y`, 'اللي فيها ' + tex`\tan^2y`), [t('Use these two:', 'استخدم الاتنين دول:'), texd`\tan^2y=\sec^2y-1`, texd`\sin^3x=\sin x(1-\cos^2x)`], true)}
          ${ex(t('The IVP: ' + tex`(2xy+2x)dx-dy=0,\ y(0)=0`, 'الـ IVP: ' + tex`(2xy+2x)dx-dy=0,\ y(0)=0`), [texd`\frac{dy}{y+1}=2x\,dx`, texd`\ln|y+1|=x^2+c,\quad c=0`, texd`y=e^{x^2}-1`], true)}`),

        page(html`
          <${H1}>${t('What the doctors ask', 'الدكاترة بيسألوا في إيه')}</${H1}>
          <${TB} head=${true} cols="1fr 1.1fr" rows=${[[t('question', 'السؤال'), t('answer', 'الإجابة')], ['<span>' + tex`(x^2+4)y'=2xy` + '<br/>' + t('Midterm 2023/24, Exam 2022/23', 'ميدتيرم 2023/24 وامتحان 2022/23') + '</span>', tex`y=C(x^2+4)`], ['<span>' + tex`\frac{dy}{dx}=\frac{y^2}x` + '<br/>' + t('Exam 2025/26', 'امتحان 2025/26') + '</span>', tex`y=-\frac1{\ln|x|+c}`], ['<span>' + tex`\frac{dy}{dx}=2xy^2` + '<br/>' + t('Exam 2025/26, choice', 'امتحان 2025/26، اختياري') + '</span>', tex`y=-\frac1{x^2+c}`]]} />
          <${P} small=${true}>${X('No paper we have asks a homogeneous DE or ' + tex`u=ax+by+c` + ' directly. But Sheet 3 has eight different ones, so practise both.', 'مفيش امتحان معانا سأل عن الـ homogeneous ولا ' + tex`u=ax+by+c` + ' مباشرة. بس شيت 3 فيه تمانية مختلفين، فاتدرب على الاتنين.')}</${P}>
          <${Talk} who="lens">${X('Write every line: separate, integrate, c, solve. Then check by substitution.', 'اكتب كل سطر: افصل، كامل، حط c، اعزل y. وبعدين اتأكد بالتعويض.')}</${Talk}>`, t('Exam corner', 'ركن الامتحان')),

        page(html`<${Bullets} items=${A ? [
          'الـ <b>separable</b>: اليمين حاصل ضرب ' + tex`g(x)h(y)` + '. حلّل، افصل، كامل، ثابت واحد.',
          'الـ C بتتحط ساعة <b>التكامل</b>، قبل ما تعزل y.',
          'من ' + tex`\ln|y|=\ln(x^2+4)+c` + ' لـ ' + tex`y=C(x^2+4)` + ': الثابت بيضرب.',
          'الـ <b>IVP</b> معادلة وشرط ' + tex`y(x_0)=y_0` + '. الشرط بيطلع c.',
          'مجموعة متكررة؟ خد ' + tex`u=ax+by+c` + ' والـ ' + tex`\frac{du}{dx}=a+b\frac{dy}{dx}` + '.',
          'كل الحدود نفس الدرجة؟ خد ' + tex`y=ux` + ' والـ ' + tex`\frac{dy}{dx}=u+x\frac{du}{dx}` + '.',
          'لو فيها ' + tex`\frac{dx}{dy}` + ' خد ' + tex`u=\frac xy` + '.',
          'رجّع u لأصلها في الآخر، و <b>اتأكد بالتعويض</b>.'
        ] : [
          '<b>Separable</b>: the right side is a product ' + tex`g(x)h(y)` + '. Factor, separate, integrate, one constant.',
          'C goes in at the <b>integration</b> step, before you solve for y.',
          'From ' + tex`\ln|y|=\ln(x^2+4)+c` + ' to ' + tex`y=C(x^2+4)` + ': the constant multiplies.',
          '<b>IVP</b>: a DE and a condition ' + tex`y(x_0)=y_0` + '. The condition gives c.',
          'A repeated group? ' + tex`u=ax+by+c` + ' and ' + tex`\frac{du}{dx}=a+b\frac{dy}{dx}` + '.',
          'All terms of the same degree? ' + tex`y=ux` + ' and ' + tex`\frac{dy}{dx}=u+x\frac{du}{dx}` + '.',
          'If it has ' + tex`\frac{dx}{dy}` + ', take ' + tex`u=\frac xy` + '.',
          'Put u back at the end, and <b>check by substitution</b>.'
        ]} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <${Grow} />
          <div className="hf-end">
            <${H1}>${t('y here, x there, C in its place', 'الـ y هنا والـ x هناك والـ C في مكانها')}</${H1}>
            <${P}>${X('You can solve three kinds of first order DEs. Next chapter: exact, linear and Bernoulli.', 'بقيت تحل تلات أنواع من معادلات الرتبة الأولى. الفصل الجاي: exact و linear و Bernoulli.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [2], t: Date.now() } }}>${t('Quiz me on Lecture 2', 'امتحنّي في محاضرة 2')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 2, cardFocus: null }}>${t('Flashcards', 'الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 2, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>
          <${Grow} />`)
      ];
    }
  };
})();
