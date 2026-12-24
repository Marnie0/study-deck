// Head First chapter for Linear Algebra Lecture 3 (built on hf.js), English + Egyptian Arabic, same pages in both.
// First order differential equations, types 4 to 7: exact, integrating factors (both cases), linear, Bernoulli; the slide exercises, the book examples, Sheets 2 and 3 and the exam questions.
// Every equation, solution and number comes from the lecture's notes (‡ = a corrected misprint or a small addition of ours); every solution was checked by substitution.
(function () {
  const H = window.HF; H.chapters.la = H.chapters.la || {};
  const { html, T } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-la3')) {
    const s = document.createElement('style'); s.id = 'hf-css-la3';
    s.textContent = `
.hfb .hfp math.tml-display{ margin:.28em 0; overflow:hidden; } .hfb .hfp .mw-d{ margin:.2em 0; line-height:1.9; }
.hfb .hfp math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.28em; } .hfb .hfp .hf-mcq math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.16em; } .hfb .hfp .hf-la3-rp math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.16em; } .hfb .hfp .hf-la3-tb.sm math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.12em; }
.hfb .hf-la3-ex{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 10px 6px; background:var(--paper); }
.hfb .hf-la3-ex.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 26%, transparent); }
.hfb .hf-la3-ex > b.t{ display:block; font:800 13.5px/1.25 var(--body); color:var(--hf-k); margin-bottom:2px; }
.hfb .hf-la3-ex > p{ margin:0; font-size:14px; line-height:1.4; color:var(--ink); } .hf-ar .hf-la3-ex > p, .hf-ar .hf-la3-ex > b.t{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-la3-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-la3-tb > span{ padding:4px 7px; font-size:13.8px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; display:flex; align-items:center; }
.hfb .hf-la3-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-la3-tb > span.k{ background:var(--hf-grey); font-weight:600; }
.hf-ar .hf-la3-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-la3-ol{ display:grid; gap:4px; margin:0; padding:0; list-style:none; counter-reset:la3; }
.hfb .hf-la3-ol li{ position:relative; padding-left:26px; font-size:14px; line-height:1.38; color:var(--ink); counter-increment:la3; }
.hfb .hf-la3-ol li::before{ content:counter(la3); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-la3-ol li{ padding-left:0; padding-right:26px; line-height:1.58; font-family:"IBM Plex Sans Arabic", var(--body); } .hf-ar .hf-la3-ol li::before{ left:auto; right:0; top:2px; }
.hfb .hf-la3-rp{ display:grid; gap:6px; direction:ltr; }
.hfb .hf-la3-rp .q{ margin:0; font:600 13.8px/1.4 var(--body); color:var(--ink); } .hfb .hf-la3-rp .q small{ font:600 12.5px/1 var(--body); color:var(--graphite); }
.hfb .hf-la3-rp .os{ display:grid; gap:4px; margin-top:3px; }
.hfb .hf-la3-rp .tf{ display:grid; grid-template-columns:minmax(0,1fr) 112px; gap:8px; align-items:center; } .hfb .hf-la3-rp .tf .os{ margin:0; }
.hfb .hf-la3-rp .os button{ font:600 13.5px/1.2 var(--body); min-height:32px; padding:3px 4px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:center; }
.hfb .hf-la3-rp .os button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); } .hfb .hf-la3-rp .os button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 11%, var(--paper)); }
.hfb .hf-la3-rp .w{ margin:0; min-height:50px; border-left:3px solid var(--hf-k); padding-left:9px; font-size:13.5px; line-height:1.36; color:var(--ink); }
.hf-ar .hf-la3-rp .w[dir=rtl]{ border-left:0; padding-left:0; border-right:3px solid var(--hf-k); padding-right:9px; font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
`;
    document.head.appendChild(s);
  }

  const strip = s => String(s).replace(/<[^>]+>/g, '');
  const noref = s => String(s).replace(/\s*\(L\d[^()]*(?:\([^()]*\)[^()]*)*\)\s*$/, '');
  const Ex = ({ t, k, children }) => html`<div className=${'hf-la3-ex hf-in' + (k ? ' k' : '')}>${t && html`<b className="t">${T(t)}</b>`}${[].concat(children).filter(Boolean).map((x, i) => html`<p key=${i}>${typeof x === 'string' ? T(x) : x}</p>`)}</div>`;
  const TB = ({ cols, rows, head, sm }) => html`<div className=${'hf-la3-tb hf-in' + (sm ? ' sm' : '')} style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
  const OL = ({ items }) => html`<ol className="hf-la3-ol hf-in">${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
  const shortSrc = s => strip(s).replace(/^Exam /, '').replace(/, Exam /g, ', ');
  // several short questions on one page: every one is answered on its own, and the reason of the last tap is shown below
  function Rapid({ id, qs, cols = 2 }) {
    const ar = useAr(), [p, setP] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null);
    const why = last == null ? null : ar && qs[last][1] ? qs[last][1][p[last]] : qs[last][0].o[p[last]][1];
    return html`<div className="hf-la3-rp hf-in">${qs.map(([q], i) => html`<div key=${i} className=${q.o.length === 2 ? 'tf' : ''}><p className="q">${T((i + 1) + '. ' + q.q)} <small>${!q.src ? '' : shortSrc(q.src)}</small></p>
        <div className="os" style=${{ gridTemplateColumns: `repeat(${q.o.length === 2 ? 2 : [].concat(cols)[i] || [].concat(cols)[0]}, minmax(0,1fr))` }}>${q.o.map((o, j) => html`<button key=${j} className=${p[i] == null ? '' : j === q.a ? 'ok' : j === p[i] ? 'no' : ''} aria-pressed=${String(p[i] === j)} onClick=${() => { if (p[i] == null) setP(Object.assign({}, p, { [i]: j })); setLast(i); }}>${T(o[0])}</button>`)}</div></div>`)}
      <p className="w" dir=${ar ? 'rtl' : 'ltr'}>${why ? T((ar ? 'سؤال ' : 'Question ') + (last + 1) + ': ' + noref(why)) : ar ? 'اختار إجابة، والسبب هيظهر هنا.' : 'Pick an answer and the reason appears here.'}</p></div>`;
  }
  // the book's figure 2.1: from (x0, y0) up to (x0, y), then across to (x, y)
  const PathPic = () => html`<svg viewBox="0 0 320 128" style=${{ display: 'block', width: '100%' }} role="img" aria-label="Up from (x0, y0) to (x0, y), then across to (x, y)" dir="ltr">
    <path d="M30 118H306M44 126V6" fill="none" stroke="var(--graphite)" strokeWidth="1.3" /><path d="M96 98V34" fill="none" stroke="var(--hf-red)" strokeWidth="3" /><path d="M96 34H232" fill="none" stroke="var(--hf-k)" strokeWidth="3" />
    <path d="M91 72l5 -9l5 9M158 29l9 5l-9 5" fill="none" stroke="var(--ink)" strokeWidth="2" />${[[96, 98], [96, 34], [232, 34]].map(([x, y], i) => html`<circle key=${i} cx=${x} cy=${y} r="4.5" fill="var(--ink)" />`)}
    ${[[106, 104, '(x₀, y₀)'], [72, 22, '(x₀, y)'], [240, 38, '(x, y)'], [106, 72, '1'], [172, 54, '2']].map(([x, y, s]) => html`<text key=${s} x=${x} y=${y} style=${{ fill: 'var(--ink)', font: '600 14.5px var(--body)' }}>${s}</text>`)}</svg>`;
  const END = [['Four keys on your ring', 'أربع مفاتيح في جيبك'], ['Look at the form, pick the key, then check by differentiating.', 'بص على الشكل، واختار المفتاح، واتأكد بالاشتقاق.']];

  H.chapters.la[3] = {
    title: 'Exact, Linear and Bernoulli Equations', kicker: 'Chapter 3', run: 'which method fits?',
    ar: { title: 'معادلات exact و linear و Bernoulli', kicker: 'الفصل 3', run: 'أنهي طريقة تنفع؟' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, Go } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en), pick = x => Array.isArray(x) ? A ? x[1] : x[0] : x;   // [english, arabic] or one text for both
      const lec = kit.course.lectures.find(l => l.n === 3), arQ = ((window.AR && window.AR.la && window.AR.la.lectures && window.AR.la.lectures[3]) || {}).quiz || [];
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
          ${brain('You have a ring of keys and a locked door. Do you try every key, or look at the lock first?', 'معاك ميدالية مفاتيح وباب مقفول. هتجرب كل المفاتيح ولا هتبص على الكالون الأول؟')}
          ${p('In a first order DE the lock is the <b>form</b> of the equation. This chapter gives you four new keys and teaches you to look first. (Our analogy.)', 'في الـ first order DE، الكالون هو <b>شكل</b> المعادلة. الفصل ده بيديك أربع مفاتيح جديدة، وبيعلمك تبص الأول. (تشبيه من عندنا.)')}
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('A misprint in the slides or the book, corrected, or a small addition of ours.', 'غلطة مطبوعة في السلايدز أو الكتاب واتصلّحت، أو إضافة صغيرة من عندنا.')}</span></div>
          </div>
          <${Grow} />
          ${hand('You need Lecture 2: separating the variables and integrating.', 'محتاج من محاضرة 2: فصل المتغيرات والتكامل.')}`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">3</span><span className="t">${A ? html`الفصل التالت<br/>باقي أنواع الـ first order` : html`Chapter three<br/>First order DEs, part two`}</span></div>
            <${Gap} h=${8} />${h1('Which Method Fits?', 'أنهي طريقة تنفع؟')}</div>
          ${say('dev', 'I tried to separate x from y and I am stuck.', 'حاولت أفصل الـ x عن الـ y ووقفت.')}
          ${say('lens', 'Then it is one of my four: <b>exact</b>, <b>reducible to exact</b>, <b>linear</b> or <b>Bernoulli</b>.', 'يبقى هي واحدة من الأربعة بتوعي: <b>exact</b> أو <b>reducible to exact</b> أو <b>linear</b> أو <b>Bernoulli</b>.', true)}
          ${p('Lecture 2 gave types (1) separable, (2) reducible to separable and (3) homogeneous. Here come (4), (5), (6) and (7), the last of the seven.', 'محاضرة 2 كان فيها (1) separable و (2) reducible to separable و (3) homogeneous. وهنا (4) و (5) و (6) و (7)، وكده السبعة كملوا.')}
          ${hand('One equation from here came in a midterm and two finals!', 'فيه معادلة من هنا جت في ميدتيرم وفاينالين!')}`, t('Which method?', 'أنهي طريقة؟')),

        page(html`
          ${h1('Look at the form first', 'بص على الشكل الأول')}
          ${tb('1fr 1.75fr', [[['Type', 'النوع'], ['Form, and what to do', 'الشكل، وتعمل إيه']],
            ['(4) exact', [tex`M\,dx+N\,dy=0` + ' with ' + tex`M_y=N_x` + '<br/>find ' + tex`f` + '; answer ' + tex`f=c`, 'شكلها ' + tex`M\,dx+N\,dy=0` + ' و ' + tex`M_y=N_x` + '<br/>هات ' + tex`f` + ' والإجابة ' + tex`f=c`]],
            ['(5) reducible to exact', ['the same form, but ' + tex`M_y\ne N_x` + '<br/>multiply by ' + tex`\mu` + ', then as (4)', 'نفس الشكل بس ' + tex`M_y\ne N_x` + '<br/>اضرب في ' + tex`\mu` + ' وكمل زي (4)']],
            ['(6) linear', [tex`y'+p(x)y=q(x)` + '<br/>' + tex`\mu=e^{\int p\,dx}` + ', ' + tex`\mu y=\int\mu q\,dx+c`, 'شكلها ' + tex`y'+p(x)y=q(x)` + '<br/>هات ' + tex`\mu=e^{\int p\,dx}` + ' وبعدين ' + tex`\mu y=\int\mu q\,dx+c`]],
            ['(7) Bernoulli', [tex`y'+p(x)y=q(x)y^n` + '<br/>' + tex`u=y^{1-n}` + ' makes it linear', 'شكلها ' + tex`y'+p(x)y=q(x)y^n` + '<br/>التعويض ' + tex`u=y^{1-n}` + ' بيخليها linear']]])}
          ${p('Short names: ' + tex`M_y` + ' is ' + tex`\frac{\partial M}{\partial y}` + ' and ' + tex`N_x` + ' is ' + tex`\frac{\partial N}{\partial x}` + '.', 'اختصار: ' + tex`M_y` + ' هي ' + tex`\frac{\partial M}{\partial y}` + ' و ' + tex`N_x` + ' هي ' + tex`\frac{\partial N}{\partial x}` + '.')}
          ${watch('<b>M</b> is always the part multiplied by <b>dx</b> and <b>N</b> the part multiplied by <b>dy</b>, whichever is written first.', 'الـ <b>M</b> دايمًا المضروبة في <b>dx</b>، والـ <b>N</b> المضروبة في <b>dy</b>، مهما كان مين مكتوب الأول.')}`),

        page(html`<${Fig} name="la-which" head=${t('Tap the first "yes"', 'دوس على أول "أيوه"')} />`),

        page(html`
          ${pencil(html`<p className="hf-p small">${X('Name the type. Tap <b>E</b> exact, <b>L</b> linear, <b>B</b> Bernoulli.', 'سمّي النوع: <b>E</b> يعني exact و <b>L</b> يعني linear و <b>B</b> يعني Bernoulli.')}</p>`,
            html`<${Sort} id="s-type" bins=${[['E', 'exact'], ['L', 'linear'], ['B', 'Bernoulli']]} items=${[[tex`y'+xy=xy^3`, 2], ['<span style="font-size:.84em">' + tex`(x^4+3y^2-x)dy` + '<br>' + tex`+(4x^3y-15x^2-y)dx=0` + '</span>', 0], [tex`xy'+2y=4x^2`, 1], [tex`xy'=4y+x^2\sqrt y`, 2], ['<span style="font-size:.84em">' + tex`(3x^2y^2+x^2)dx` + '<br>' + tex`+(2x^3y+y^2)dy=0` + '</span>', 0], [tex`y'+2xy=-2x^3`, 1]]} />`)}`),

        page(html`
          <${Dumb} qa=${[[t('Can one equation have two types?', 'ينفع معادلة يبقى ليها نوعين؟'), t('Yes. ' + tex`\frac{dy}{dx}-\frac yx=1` + ' is linear and also homogeneous. Any correct method gives the same solution.', 'أيوه. المعادلة ' + tex`\frac{dy}{dx}-\frac yx=1` + ' هي linear وكمان homogeneous. وأي طريقة صح بتدي نفس الحل.')]]} />`),

        page(html`
          ${h1('Why does the test work?', 'الاختبار شغال ليه؟')}
          ${p('Let ' + tex`u(x,y)=c` + ' be a solution. u never changes, so its total differential is zero:', 'خلي ' + tex`u(x,y)=c` + ' هو الحل. الـ u ثابتة، يبقى الـ total differential بتاعها صفر:')}
          ${ex(['Compare with M dx + N dy = 0', 'قارن بـ <bdi dir="ltr">M dx + N dy = 0</bdi>'], [texd`du=\frac{\partial u}{\partial x}dx+\frac{\partial u}{\partial y}dy=0`, texd`\frac{\partial u}{\partial x}=M,\qquad\frac{\partial u}{\partial y}=N`])}
          ${ex(['Differentiate once more', 'اشتق كمان مرة'], [texd`\frac{\partial M}{\partial y}=\frac{\partial^2u}{\partial y\,\partial x},\qquad\frac{\partial N}{\partial x}=\frac{\partial^2u}{\partial x\,\partial y}`, ['The two mixed derivatives are equal, so', 'المشتقتين المختلطتين متساويين، يبقى'], texd`\frac{\partial M}{\partial y}=\frac{\partial N}{\partial x}`], true)}
          ${watch('Exams swap the letters: ' + tex`\frac{\partial M}{\partial x}=\frac{\partial N}{\partial y}` + ' is <b>false</b>.', 'الامتحان بيبدّل الحروف: ' + tex`\frac{\partial M}{\partial x}=\frac{\partial N}{\partial y}` + ' <b>غلط</b>.')}`, t('Why the exactness test works', 'اختبار الـ exact شغال ليه')),

        page(html`${exam(rq('r-cond', 2, /^TheexactdifferentialequationM/, /issuchthat∂M∂x=∂N∂y/, /^If∂M∂y≠∂N∂x/))}`),

        page(html`
          ${h2('The same thing in the book’s words', 'نفس الكلام بلغة الكتاب')}
          ${def('An expression ' + tex`F(x,y)dx+G(x,y)dy` + ' is a (first-order) <b>differential form</b>. It is <b>exact</b> if there is a function ' + tex`g(x,y)` + ' with ' + texd`dg=F\,dx+G\,dy` + ' The solution of the exact DE is then ' + tex`g=C` + '.', 'التعبير ' + tex`F(x,y)dx+G(x,y)dy` + ' اسمه <b>differential form</b> (من الرتبة الأولى). ويبقى <b>exact</b> لو فيه دالة ' + tex`g(x,y)` + ' بحيث ' + texd`dg=F\,dx+G\,dy` + ' وساعتها حل المعادلة هو ' + tex`g=C` + '.')}
          ${def('<b>Theorem:</b> if F and G are continuously differentiable throughout a simply connected region, the form is exact <b>if and only if</b> ' + texd`\frac{\partial G}{\partial x}=\frac{\partial F}{\partial y}`, '<b>النظرية:</b> لو F و G مشتقاتهم متصلة في منطقة simply connected، يبقى الـ form تكون exact <b>إذا وفقط إذا</b> ' + texd`\frac{\partial G}{\partial x}=\frac{\partial F}{\partial y}`)}
          ${p('"If and only if": the test works both ways. <b>Equal</b> means exact, <b>different</b> means not exact.', 'يعني الاختبار شغال في الاتجاهين: <b>متساويين</b> يبقى exact، و <b>مختلفين</b> يبقى مش exact.')}`),

        page(html`<${Fig} name="la-exact" head=${t('Watch the letters cross over', 'شوف الحروف وهي بتبدّل')} />`),

        page(html`
          ${pencil(html`<p className="hf-p small">${X('<b>Midterm 2023/2024, Question 3:</b> check whether the DE is exact or not. Do it on paper first.', '<b>ميدتيرم 2023/2024، السؤال التالت:</b> اتأكد المعادلة exact ولا لأ. حل على ورقة الأول.')}</p>`,
            html`<p className="hf-p small">${T('1) ' + tex`(\cos^2x\sin x)dy+(y\cos^3x-1)dx=0`)}</p>`, show('w-m1', ex(null, [tex`M=y\cos^3x-1` + ', ' + tex`N=\cos^2x\sin x`, tex`M_y=\cos^3x`, tex`N_x=\cos^3x-2\cos x\sin^2x`, ['Different: <b>not exact</b>.', 'مختلفين: <b>مش exact</b>.']])), gap,
            html`<p className="hf-p small">${T('2) ' + tex`(y^2+xy+y)dx+(x^2+3xy+2x)dy=0`)}</p>`, show('w-m2', ex(null, [tex`M_y=2y+x+1`, tex`N_x=2x+3y+2`, ['Different: <b>not exact</b>.', 'مختلفين: <b>مش exact</b>.']])))}
          ${hand('Only the check was asked. We solve both later.', 'المطلوب التأكد بس. وهنحل الاتنين بعدين.')}`),

        page(html`
          ${h1('Exact: the four steps', 'الـ exact: الأربع خطوات')}
          ${ol([['<b>Test</b>: for ' + tex`M_y` + ' treat x as a constant; for ' + tex`N_x` + ' treat y as a constant. Equal? It is exact.', '<b>اختبر</b>: في ' + tex`M_y` + ' الـ x ثابت، وفي ' + tex`N_x` + ' الـ y ثابت. متساويين؟ يبقى exact.'],
            ['<b>Integrate M</b> with respect to x. The "constant" may contain y: ' + texd`f(x,y)=\int M\,dx+h(y)`, '<b>كامل M</b> بالنسبة لـ x. و"الثابت" ممكن يكون جواه y: ' + texd`f(x,y)=\int M\,dx+h(y)`],
            ['<b>Compare</b>: differentiate this f by y and put ' + tex`f_y=N` + '. You get ' + tex`h'(y)` + '; integrate it.', '<b>قارن</b>: اشتق f دي بالنسبة لـ y وساوي ' + tex`f_y=N` + '. هيطلعلك ' + tex`h'(y)` + '، كاملها.'],
            ['Write the solution ' + tex`f(x,y)=c` + '.', 'اكتب الحل ' + tex`f(x,y)=c` + '.']])}
          ${watch(tex`h'(y)` + ' must have <b>no x</b> in it. If an x is left, go back: the test or the integral is wrong.', 'الـ ' + tex`h'(y)` + ' لازم ما يكونش فيها <b>أي x</b>. لو فضل x، ارجع: فيه غلطة في الاختبار أو التكامل.')}
          ${watch('‡ The slides box the answer as ' + tex`f=\dots+c` + '. That is the function f. The <b>solution</b> is the equation ' + tex`f(x,y)=c` + '.', '‡ السلايدز بتحط الإجابة في برواز ' + tex`f=\dots+c` + '. دي الدالة f. لكن <b>الحل</b> هو المعادلة ' + tex`f(x,y)=c` + '.')}`, t('Exact DEs: the steps', 'الـ exact: خطوات الحل')),

        page(html`
          ${h2('Two other ways, both right', 'طريقتين كمان، والاتنين صح')}
          ${ex(['Start from N', 'ابدأ من N'], [['Integrate N with respect to y, add ' + tex`g(x)` + ', then use ' + tex`f_x=M` + ':', 'كامل N بالنسبة لـ y وزود ' + tex`g(x)` + ' وبعدين ساوي ' + tex`f_x=M` + ':'], texd`f(x,y)=\int N\,dy+g(x)`, ['Choose the <b>easier</b> integral.', 'اختار التكامل <b>الأسهل</b>.']])}
          ${ex(['The section’s short way', 'اختصار السكشن'], [texd`u_1=\int M\,dx,\qquad u_2=\int N\,dy`, texd`u_1\cup u_2=c`, ['Write every term that appears. A term that appears in both is written <b>only once</b>.', 'اكتب كل حد ظهر. والحد اللي ظهر في الاتنين بيتكتب <b>مرة واحدة بس</b>.']], true)}
          ${say('dev', 'So ∪ is a union, not a plus?', 'يعني العلامة دي اتحاد مش جمع؟')}
          ${say('lens', 'Yes. If you add them, the common term is doubled and the answer is wrong.', 'أيوه. لو جمعتهم الحد المشترك هيتكرر والإجابة تبقى غلط.', true)}`),

        page(html`
          ${h1('The exam favourite', 'المفضلة في الامتحانات')}
          ${p('Midterm 2023/2024, Finals 2022/2023 and 2023/2024: ' + texd`(2y^2x-3)dx+(2yx^2+7)dy=0`, 'ميدتيرم 2023/2024 وفاينال 2022/2023 و 2023/2024: ' + texd`(2y^2x-3)dx+(2yx^2+7)dy=0`)}
          ${ex(['Test', 'الاختبار'], [texd`\frac{\partial M}{\partial y}=4yx=\frac{\partial N}{\partial x}\quad\text{exact}`])}
          ${ex(['Integrate M, then compare', 'كامل M وبعدين قارن'], [texd`f=\int(2y^2x-3)dx+h(y)`, texd`f=y^2x^2-3x+h(y)`, texd`2yx^2+h'(y)=2yx^2+7`, texd`h'(y)=7,\qquad h(y)=7y`])}
          ${ex(['Solution', 'الحل'], [texd`x^2y^2-3x+7y=c`, ['Check: ' + tex`f_x=2xy^2-3=M` + ', ' + tex`f_y=2x^2y+7=N` + '.', 'اتأكد: ' + tex`f_x=2xy^2-3=M` + ' و ' + tex`f_y=2x^2y+7=N` + '.']], true)}`, t('The exam favourite', 'المفضلة في الامتحانات')),

        page(html`<${Fig} name="la-buildf" head=${t('Build f piece by piece', 'ابني f حتة حتة')} />`),

        page(html`${exam(mq('q-ex', /^TheDE\(2y2x−3\)dx/))}
          ${practice(mq('o-k', /^Forwhichvalueofkis/, true))}`),

        page(html`
          ${h2('When N is easier', 'لما N تكون أسهل')}
          ${p('Lecture example 2: ' + texd`(y^3-y^2\sin x-x)dx+{}` + ' ' + texd`(3xy^2+2y\cos x)dy=0`, 'مثال المحاضرة 2: ' + texd`(y^3-y^2\sin x-x)dx+{}` + ' ' + texd`(3xy^2+2y\cos x)dy=0`)}
          ${ex(['Test: exact', 'الاختبار: exact'], [texd`M_y=3y^2-2y\sin x=N_x`])}
          ${ex(['Integrate N with respect to y', 'كامل N بالنسبة لـ y'], [texd`f=xy^3+y^2\cos x+g(x)`, ['Now ' + tex`f_x=M` + ':', 'دلوقتي ' + tex`f_x=M` + ':'], texd`y^3-y^2\sin x+g'(x)=y^3-y^2\sin x-x`, texd`g'(x)=-x,\qquad g(x)=-\tfrac12x^2`])}
          ${ex(['Solution', 'الحل'], [texd`xy^3+y^2\cos x-\tfrac12x^2=c`], true)}`, t('More exact examples', 'أمثلة exact كمان')),

        page(html`
          ${h2('Three from the section', 'تلاتة من السكشن')}
          ${ex('<bdi dir="ltr">1)</bdi> ' + tex`(4x^3y-15x^2-y)dx+(x^4+3y^2-x)dy=0`, [['Both derivatives are ' + tex`4x^3-1` + '.', 'المشتقتين ' + tex`4x^3-1` + '.'], texd`u_1=x^4y-5x^3-xy`, texd`u_2=x^4y+y^3-xy`, [tex`x^4y` + ' and ' + tex`-xy` + ' are in both: once only.', 'الحدين ' + tex`x^4y` + ' و ' + tex`-xy` + ' متكررين: مرة واحدة.'], texd`x^4y-xy-5x^3+y^3=c`], true)}
          ${ex('<bdi dir="ltr">2)</bdi> ' + tex`e^ydx+(2y+xe^y)dy=0`, [['Both are ' + tex`e^y` + '; ' + tex`u_1=xe^y` + ', ' + tex`u_2=y^2+xe^y` + ':', 'المشتقتين ' + tex`e^y` + ' و ' + tex`u_1=xe^y` + ' و ' + tex`u_2=y^2+xe^y` + ':'], texd`y^2+xe^y=c`], true)}`),

        page(html`
          ${ex('<bdi dir="ltr">3)</bdi> ' + tex`(x+y^2\sin x-y^3)dx+(-3xy^2-2y\cos x)dy=0`, [['Both derivatives are ' + tex`2y\sin x-3y^2` + '.', 'المشتقتين ' + tex`2y\sin x-3y^2` + '.'], texd`\frac{x^2}2-y^2\cos x-xy^3=c`, ['It is lecture example 2 with every sign changed: the same solution.', 'دي مثال المحاضرة 2 بس كل الإشارات معكوسة: نفس الحل.']], true)}
          ${ex(['Book: ' + tex`(3x^2y^2+x^2)dx+(2x^3y+y^2)dy=0`, 'الكتاب: ' + tex`(3x^2y^2+x^2)dx+(2x^3y+y^2)dy=0`], [['Both derivatives are ' + tex`6x^2y` + '.', 'المشتقتين ' + tex`6x^2y` + '.'], texd`g=x^3y^2+\frac{x^3}3+h(y)`, texd`h'(y)=y^2`, texd`x^3y^2+\frac{x^3}3+\frac{y^3}3=D`], true)}
          ${p('<b>Book remark:</b> separable equations are a special case of exact ones. ' + tex`-g(x)dx+f(y)dy=0` + ' has ' + texd`\frac{\partial}{\partial x}f(y)=0=\frac{\partial}{\partial y}(-g(x))`, '<b>ملاحظة الكتاب:</b> الـ separable حالة خاصة من الـ exact. المعادلة ' + tex`-g(x)dx+f(y)dy=0` + ' فيها ' + texd`\frac{\partial}{\partial x}f(y)=0=\frac{\partial}{\partial y}(-g(x))`)}`),

        page(html`
          ${h2('With a condition (book)', 'ومعاها شرط (الكتاب)')}
          ${p(tex`(3x^2+2xy^2)dx+2x^2y\,dy=0` + ', with ' + tex`y(2)=-3` + '.', 'المعادلة ' + tex`(3x^2+2xy^2)dx+2x^2y\,dy=0` + ' والشرط ' + tex`y(2)=-3` + '.')}
          ${ex(['Solve, then use the condition', 'حل، وبعدين استخدم الشرط'], [texd`x^3+x^2y^2=C`, ['Put ' + tex`x=2` + ', ' + tex`y=-3` + ':', 'عوّض ' + tex`x=2` + ' و ' + tex`y=-3` + ':'], texd`8+4\cdot9=44`, texd`x^3+x^2y^2=44`], true)}
          ${ex(['Solve for y', 'هات y لوحدها'], [['y is negative at x = 2, so keep the minus:', 'الـ y سالبة عند <bdi dir="ltr">x = 2</bdi>، يبقى خد السالب:'], texd`y=-\frac{\sqrt{44-x^3}}x`, ['Check at 2: ' + tex`-\frac62=-3` + '.', 'اتأكد عند 2: ' + tex`-\frac62=-3` + '.']], true)}
          ${p('‡ The book prints ' + tex`x^2` + ' in the denominator; it must be x.', '‡ الكتاب كاتب ' + tex`x^2` + ' في المقام، والصح x.')}`),

        page(html`<${Fig} name="la-excurves" head=${t('One condition, one curve', 'شرط واحد، منحنى واحد')} />`),

        page(html`
          ${h2('The book’s path trick', 'حيلة المسار في الكتاب')}
          ${p('Another way to find g (figure 2.1): integrate along two straight pieces.', 'طريقة تانية تجيب بيها g (شكل 2.1): كامل على خطين مستقيمين.')}
          <${PathPic} />
          ${ex(['For the last example', 'في المثال اللي فات'], [['Up: x stays 2. Across: y stays y.', 'لفوق: الـ x ثابتة 2. وبالعرض: الـ y ثابتة.'], texd`\int_{-3}^{y}2\cdot2^2y\,dy+{}` + ' ' + texd`\int_2^x(3x^2+2xy^2)dx=0`, ['It gives again ' + tex`x^3+x^2y^2=44` + '.', 'الناتج تاني ' + tex`x^3+x^2y^2=44` + '.']], true)}
          ${p('‡ The book prints 4 as the upper limit of the first integral; it is y.', '‡ الكتاب كاتب 4 فوق أول تكامل، والصح y.')}`),

        page(html`
          ${h2('The seven slide exercises', 'السبع تمارين بتوع السلايد')}
          ${tb('1.5fr .8fr 1.25fr', [[['Equation', 'المعادلة'], tex`M_y=N_x`, ['Solution', 'الحل']],
            [tex`\ln y\,dx+xy^{-1}dy=0`, tex`\frac1y`, tex`x\ln y=c`], [tex`3x^2\sin y\,dx+{}` + ' ' + tex`x^3\cos y\,dy=0`, tex`3x^2\cos y`, tex`x^3\sin y=c`], [tex`e^ydx+xe^ydy=0`, tex`e^y`, tex`xe^y=c`], [tex`e^x\ln y\,dx+{}` + ' ' + tex`e^xy^{-1}dy=0`, tex`\frac{e^x}y`, tex`e^x\ln y=c`],
            [tex`2xy\,dx+{}` + ' ' + tex`(x^2+3y^2)dy=0`, tex`2x`, tex`x^2y+y^3=c`], [tex`2xy\,dx+{}` + ' ' + tex`(x^2+\cos y)dy=0`, tex`2x`, tex`x^2y+\sin y=c`], [tex`2xy^3dx+{}` + ' ' + tex`(3x^2y^2+\cos y)dy=0`, tex`6xy^2`, tex`x^2y^3+\sin y=c`]], true)}
          ${hand('All seven are exact. Cover the last column and try.', 'السبعة كلهم exact. غطي آخر عمود وجرب.')}`, t('The seven slide exercises', 'السبع تمارين بتوع السلايد')),

        page(html`
          ${ex(['One in full: ' + tex`2xy\,dx+(x^2+3y^2)dy=0`, 'واحدة بالكامل: ' + tex`2xy\,dx+(x^2+3y^2)dy=0`], [texd`f=\int2xy\,dx=x^2y+h(y)`, texd`x^2+h'(y)=x^2+3y^2`, texd`h(y)=y^3`, texd`x^2y+y^3=c`], true)}
          ${p('In the first and the fourth, ' + tex`xy^{-1}` + ' means ' + tex`\frac xy` + ', and ' + tex`\int\frac xy\,dy=x\ln y` + '.', 'في الأولى والرابعة، ' + tex`xy^{-1}` + ' معناها ' + tex`\frac xy` + '، و ' + tex`\int\frac xy\,dy=x\ln y` + '.')}
          ${exam(mq('q-lx', /^Solvelnydx/))}`),

        page(html`${exam(mq('q-xy', /^Solve2xydx\+\(x2\+3y2\)/))}${practice(mq('o-2x', /^Solve\(2x\+y\)dx/, true))}`),

        page(html`
          ${h1('Not exact? Fix it', 'مش exact؟ صلّحها')}
          ${say('dev', tex`M_y\ne N_x` + '. So I give up?', 'المشتقتين مختلفين. أستسلم؟')}
          ${say('lens', 'No. Multiply the whole equation by the right function and it may become exact.', 'لأ. اضرب المعادلة كلها في الدالة المناسبة وممكن تبقى exact.', true)}
          ${def('<b>Reducible to exact:</b> ' + tex`M\,dx+N\,dy=0` + ' with ' + tex`M_y\ne N_x` + '. Sometimes there exists a suitable function ' + tex`\mu` + ', called an <b>integrating factor</b>, such that ' + texd`\mu M\,dx+\mu N\,dy=0` + ' is an exact DE.', 'الـ <b>reducible to exact:</b> المعادلة ' + tex`M\,dx+N\,dy=0` + ' و ' + tex`M_y\ne N_x` + '. ساعات بيبقى فيه دالة مناسبة ' + tex`\mu` + ' اسمها <b>integrating factor</b> بتخلي ' + texd`\mu M\,dx+\mu N\,dy=0` + ' معادلة exact.')}
          ${p('Multiplying by ' + tex`\mu` + ' (not zero) does not change the solutions: 0 is still 0. It only changes the form.', 'الضرب في ' + tex`\mu` + ' (مش صفر) مش بيغير الحلول: الصفر هيفضل صفر. بيغير الشكل بس.')}
          ${hand('Finding μ: two cases, next page.', 'إزاي تجيب μ؟ حالتين في الصفحة الجاية.')}`, t('The integrating factor', 'الـ integrating factor')),

        page(html`
          ${h2('The two cases of μ', 'حالتين الـ μ')}
          ${ex(['Case (I): divide by N, x only', 'الحالة (I): اقسم على N، وتفضل x بس'], [texd`\frac1N\left(\frac{\partial M}{\partial y}-\frac{\partial N}{\partial x}\right)=A(x)`, texd`\mu(x)=e^{\int A(x)dx}`], true)}
          ${ex(['Case (II): divide by M, y only', 'الحالة (II): اقسم على M، وتفضل y بس'], [texd`\frac1M\left(\frac{\partial M}{\partial y}-\frac{\partial N}{\partial x}\right)=B(y)`, texd`\mu(y)=e^{-\int B(y)dy}`], true)}
          ${watch('Case (II) has a <b>minus</b> in the exponent. Do not lose it.', 'الحالة (II) فيها <b>سالب</b> في الأس. أوعى يضيع منك.')}
          ${hand('Divide by N, get x. Divide by M, get y.', 'اقسم على N تطلع x، واقسم على M تطلع y.')}`),

        page(html`
          ${h2('Where does the minus come from?', 'السالب ده جه منين؟')}
          ${p('The book’s reason: ' + tex`\mu M\,dx+\mu N\,dy=0` + ' is exact if', 'سبب الكتاب: المعادلة ' + tex`\mu M\,dx+\mu N\,dy=0` + ' تبقى exact لو')}
          ${ex(null, [texd`\frac{\partial(\mu N)}{\partial x}=\frac{\partial(\mu M)}{\partial y}`, texd`\mu_xN+\mu N_x=\mu_yM+\mu M_y`])}
          ${ex(['μ has x only: ' + tex`\mu_y=0`, 'الـ μ فيها x بس: ' + tex`\mu_y=0`], [texd`\frac{\mu'}\mu=\frac{M_y-N_x}N`], true)}
          ${ex(['μ has y only: ' + tex`\mu_x=0`, 'الـ μ فيها y بس: ' + tex`\mu_x=0`], [texd`\mu N_x=\mu'M+\mu M_y`, texd`\frac{\mu'}\mu=-\frac{M_y-N_x}M`, ['There is the minus.', 'وده السالب.']], true)}`),

        page(html`
          ${h2('Order of work', 'ترتيب الشغل')}
          ${ol([['Test: not exact.', 'اختبر: مش exact.'], ['Compute the difference ' + tex`M_y-N_x` + '.', 'احسب الفرق ' + tex`M_y-N_x` + '.'], ['Try dividing by N, then by M, until <b>one variable</b> is left.', 'جرب القسمة على N وبعدين على M، لحد ما يفضل <b>متغير واحد</b>.'], ['Find ' + tex`\mu` + '.', 'هات ' + tex`\mu` + '.'], ['Multiply the <b>whole</b> equation by ' + tex`\mu` + '.', 'اضرب المعادلة <b>كلها</b> في ' + tex`\mu` + '.'], ['Test again, then solve as an exact DE.', 'اختبر تاني، وحل زي الـ exact.']])}
          ${ex(['You need this every time', 'محتاج ده كل مرة'], [texd`e^{\ln a}=a,\qquad e^{k\ln a}=a^k`], true)}
          ${watch(tex`e^{-2\ln x}=x^{-2}` + ', <b>never</b> ' + tex`-2x` + '. And ' + tex`\mu` + ' needs no constant of integration.', 'الناتج ' + tex`e^{-2\ln x}=x^{-2}` + ' و <b>مش</b> ' + tex`-2x` + '. والـ ' + tex`\mu` + ' مش محتاجة ثابت تكامل.')}`),

        page(html`
          ${h1('Lecture example A', 'مثال المحاضرة A')}
          ${p(texd`(y^2+xy+y)dx+(x^2+3xy+2x)dy=0`, texd`(y^2+xy+y)dx+(x^2+3xy+2x)dy=0`)}
          ${ex(['Not exact', 'مش exact'], [texd`M_y=2y+x+1`, texd`N_x=2x+3y+2`, texd`M_y-N_x=-(x+y+1)`])}
          ${ex(['M = y(y + x + 1), so divide by M', 'عندنا <bdi dir="ltr">M = y(y + x + 1)</bdi> يبقى اقسم على M'], [texd`\frac{-(x+y+1)}{y(x+y+1)}=-\frac1y=B(y)`, texd`\mu=e^{\int\frac1ydy}=e^{\ln y}=y`], true)}
          ${hand('The minus of case (II) met the minus of B.', 'سالب الحالة التانية قابل سالب الـ B.')}`, t('Integrating factor: the lecture examples', 'الـ integrating factor: أمثلة المحاضرة')),

        page(html`
          ${ex(['Multiply by y', 'اضرب في y'], [texd`(y^3+xy^2+y^2)dx+{}` + ' ' + texd`(x^2y+3xy^2+2xy)dy=0`, texd`M_y=3y^2+2xy+2y=N_x`])}
          ${ex(['Now it is exact', 'دلوقتي exact'], [texd`f=xy^3+\tfrac12x^2y^2+xy^2+h(y)`, [tex`f_y` + ' already equals ' + tex`\mu N` + ', so ' + tex`h'(y)=0` + ':', 'الـ ' + tex`f_y` + ' بتساوي ' + tex`\mu N` + ' من غير زيادة، يبقى ' + tex`h'(y)=0` + ':'], texd`xy^3+\tfrac12x^2y^2+xy^2=c`], true)}
          <${Dumb} qa=${[[t('h(y) = 0? Did I lose something?', 'طلعت ' + tex`h(y)=0` + '؟ ضاع مني حاجة؟'), t('No. Every term of N already came from integrating M. A constant h just joins c.', 'لأ. كل حدود N طلعت من تكامل M. ولو h ثابت بيدخل مع c.')]]} />`),

        page(html`
          ${h1('Lecture example B', 'مثال المحاضرة B')}
          ${p(texd`(\cos^2x\sin x)dy+(y\cos^3x-1)dx=0`, texd`(\cos^2x\sin x)dy+(y\cos^3x-1)dx=0`)}
          ${watch('dy is written first: ' + tex`M=y\cos^3x-1` + ' and ' + tex`N=\cos^2x\sin x` + '.', 'الـ dy مكتوبة الأول: ' + tex`M=y\cos^3x-1` + ' و ' + tex`N=\cos^2x\sin x` + '.')}
          ${ex(['Difference, then divide by N', 'الفرق، وبعدين اقسم على N'], [texd`M_y=\cos^3x`, texd`N_x=\cos^3x-2\cos x\sin^2x`, texd`\frac{2\cos x\sin^2x}{\cos^2x\sin x}=\frac{2\sin x}{\cos x}=A(x)`])}
          ${ex(['The factor', 'الـ factor'], [texd`\mu=e^{2\int\frac{\sin x}{\cos x}dx}=e^{-2\ln|\cos x|}`, texd`\mu=\frac1{\cos^2x}=\sec^2x`], true)}`),

        page(html`
          ${ex(['Multiply by sec²x', 'اضرب في <bdi dir="ltr">sec²x</bdi>'], [texd`\sin x\,dy+(y\cos x-\sec^2x)dx=0`])}
          ${ex(['Integrate N by y: it is easier', 'كامل N بالنسبة لـ y: أسهل'], [texd`f=\int\sin x\,dy+g(x)=y\sin x+g(x)`, texd`y\cos x+g'(x)=y\cos x-\sec^2x`, texd`g'(x)=-\sec^2x`, texd`g(x)=-\tan x`, texd`y\sin x-\tan x=c`], true)}`),

        page(html`<${Fig} name="la-intfactor" head=${t('Not exact, then exact', 'مش exact، وبعدين exact')} />`),

        page(html`
          ${h2('Two from Sheet 3', 'اتنين من شيت 3')}
          ${ex('<bdi dir="ltr">2(x)</bdi> ' + tex`(3x+2y^2)dx+2yx\,dy=0`, [texd`M_y=4y,\quad N_x=2y`, texd`\frac{4y-2y}{2xy}=\frac1x,\qquad\mu=x`, texd`(3x^2+2xy^2)dx+2x^2y\,dy=0`, texd`x^3+x^2y^2=C`], true)}
          ${ex('<bdi dir="ltr">2(xii)</bdi> ' + tex`y(y+x+1)dx+(2y+x)dy=0`, [texd`M_y=2y+x+1,\quad N_x=1`, texd`\frac{2y+x}{2y+x}=1=A(x),\qquad\mu=e^x`, texd`f=e^x(y^2+xy)+g(x)`, [tex`f_x` + ' already equals ' + tex`\mu M` + ', so ' + tex`g'=0` + ':', 'الـ ' + tex`f_x` + ' بتساوي ' + tex`\mu M` + '، يبقى ' + tex`g'=0` + ':'], texd`e^x(y^2+xy)=C`], true)}`),

        page(html`${exam(html`${mq('q-mu', /^Whichintegratingfactormakes/)}${mq('q-ey', /^Solvey\(y\+x\+1\)/)}`)}`),

        page(html`
          ${h1('Spot the ready-made form', 'اعرف الشكل الجاهز')}
          ${p('The book: there is in general <b>no algorithm</b> for finding integrating factors, but it helps to recognise these.', 'الكتاب: مفيش <b>طريقة عامة</b> تجيب بيها أي integrating factor، بس مفيد تعرف الأشكال دي.')}
          ${tb('1.35fr 1fr', [[['Expression', 'التعبير'], ['Exact differential', 'التفاضل التام']], [tex`x\,dy+y\,dx`, tex`d(xy)`], [tex`\frac{x\,dy-y\,dx}{x^2}`, tex`d\left(\frac yx\right)`], [tex`\frac{x\,dx+y\,dy}{x^2+y^2}`, tex`d\left(\frac{\ln(x^2+y^2)}2\right)`], [tex`\frac{x\,dy-y\,dx}{x^2+y^2}`, tex`d\left(\tan^{-1}\frac yx\right)`], [tex`x^{a-1}y^{b-1}(ay\,dx+bx\,dy)`, tex`d(x^ay^b)`]])}
          ${def('<b>Proposition:</b> if ' + tex`\omega=dg` + ' is exact, then ' + tex`P(g)\,\omega` + ' is exact for any function P.', '<b>قاعدة:</b> لو ' + tex`\omega=dg` + ' تكون exact، يبقى ' + tex`P(g)\,\omega` + ' كمان exact لأي دالة P.')}
          ${p('So ' + tex`d(xy)` + ' may be multiplied by any function of xy.', 'يعني ' + tex`d(xy)` + ' ينفع تتضرب في أي دالة في xy.')}`, t('Recognise a common exact form', 'أشكال exact مشهورة')),

        page(html`
          ${pencil(html`<p className="hf-p small">${X('Without looking back: match each one with its function.', 'من غير ما ترجع: وصّل كل واحد بالدالة بتاعته.')}</p>`,
            html`<${Match} id="m-forms" left=${[tex`x\,dy+y\,dx`, tex`\frac{x\,dy-y\,dx}{x^2}`, tex`\frac{x\,dx+y\,dy}{x^2+y^2}`, tex`\frac{x\,dy-y\,dx}{x^2+y^2}`]} right=${[tex`d\left(\tan^{-1}\frac yx\right)`, tex`d(xy)`, tex`d\left(\frac yx\right)`, tex`d\left(\frac{\ln(x^2+y^2)}2\right)`]} answer=${[1, 2, 3, 0]} />`)}
          ${brain('What if the sign is the other way round, ' + tex`y\,dx-x\,dy` + '? Then the answer gets a minus: ' + tex`-d\left(\frac yx\right)` + ' or ' + tex`-d\left(\tan^{-1}\frac yx\right)` + '.', 'ولو الإشارة معكوسة، ' + tex`y\,dx-x\,dy` + '؟ الناتج بياخد سالب: ' + tex`-d\left(\frac yx\right)` + ' أو ' + tex`-d\left(\tan^{-1}\frac yx\right)` + '.')}`),

        page(html`
          ${ex(['Book Example 1: ' + tex`\frac y{x^2}+1+\frac{y'}x=0`, 'مثال الكتاب 1: ' + tex`\frac y{x^2}+1+\frac{y'}x=0`], [texd`\left(\frac y{x^2}+1\right)dx+\frac1xdy=0`, [tex`M_y=\frac1{x^2}` + ', ' + tex`N_x=-\frac1{x^2}` + ': not exact. Multiply by ' + tex`x^2` + ':', 'عندنا ' + tex`M_y=\frac1{x^2}` + ' و ' + tex`N_x=-\frac1{x^2}` + ': مش exact. اضرب في ' + tex`x^2` + ':'], texd`(y+x^2)dx+x\,dy=0`, texd`d\left(xy+\tfrac{x^3}3\right)=0`, texd`xy+\frac{x^3}3=c`, texd`y=\frac cx-\frac{x^2}3`], true)}
          ${p('‡ The book prints ' + tex`\frac{x^3}3` + ' in the last line; dividing by x leaves ' + tex`\frac{x^2}3` + '.', '‡ الكتاب كاتب ' + tex`\frac{x^3}3` + ' في آخر سطر، والقسمة على x بتسيب ' + tex`\frac{x^2}3` + '.')}`),

        page(html`
          ${ex(['Book Example 2', 'مثال الكتاب 2'], [texd`(x^2y^2+y)dx+(2x^3y-x)dy=0`, ['Group, then divide by ' + tex`x^2` + ':', 'جمّع، وبعدين اقسم على ' + tex`x^2` + ':'], texd`y^2dx+2xy\,dy+\frac{y\,dx-x\,dy}{x^2}=0`, texd`d(xy^2)-d\left(\frac yx\right)=0`, texd`xy^2-\frac yx=c,\quad x\ne0`], true)}
          ${p('‡ The book prints a plus before ' + tex`\frac yx` + '; the minus is right. ' + tex`y=0` + ' is also a solution.', '‡ الكتاب كاتب موجب قبل ' + tex`\frac yx` + '، والسالب هو الصح. وكمان ' + tex`y=0` + ' حل.')}
          ${ex(['Book Example 3: divide by ' + tex`x^2+y^2`, 'مثال الكتاب 3: اقسم على ' + tex`x^2+y^2`], [texd`y\,dx-x\,dy-(x^2+y^2)dx=0`, texd`\frac{y\,dx-x\,dy}{x^2+y^2}-dx=0`, texd`-\tan^{-1}\frac yx-x=c`, texd`y=x\tan(D-x),\quad D=-c`], true)}`),

        page(html`
          ${ex(['Book Example 4: ' + tex`(x-yx^2)dy+y\,dx=0`, 'مثال الكتاب 4: ' + tex`(x-yx^2)dy+y\,dx=0`], [['Here ' + tex`y\,dx+x\,dy=d(xy)` + '. Divide by ' + tex`(xy)^2` + ', so the last term has y only:', 'هنا ' + tex`y\,dx+x\,dy=d(xy)` + '. اقسم على ' + tex`(xy)^2` + ' عشان آخر حد يفضل فيه y بس:'], texd`\frac{y\,dx+x\,dy}{x^2y^2}-\frac1ydy=0`, texd`-\frac1{xy}-\ln|y|=c`, [tex`y=0` + ' is also a solution.', 'وكمان ' + tex`y=0` + ' حل.']], true)}
          ${say('dev', 'Why may we divide ' + tex`d(xy)` + ' by ' + tex`(xy)^2` + '?', 'ليه ينفع نقسم ' + tex`d(xy)` + ' على ' + tex`(xy)^2` + '؟')}
          ${say('lens', 'That is the proposition: ' + tex`\frac1{(xy)^2}` + ' is a function of xy, so it stays exact.', 'دي القاعدة: ' + tex`\frac1{(xy)^2}` + ' دالة في xy، فهتفضل exact.', true)}
          ${hand('Dividing by y may lose y = 0. Always check it.', 'القسمة على y ممكن تضيّع الحل <bdi dir="ltr">y = 0</bdi>. بص عليه دايمًا.')}`),

        page(html`
          ${h1('Linear: the five steps', 'الـ linear: الخمس خطوات')}
          ${def('<b>Linear first order DE:</b> ' + texd`\frac{dy}{dx}+p(x)y=q(x)` + ' The coefficient of ' + tex`\frac{dy}{dx}` + ' must be <b>1</b>.', 'الـ <b>linear first order DE:</b> ' + texd`\frac{dy}{dx}+p(x)y=q(x)` + ' ومعامل ' + tex`\frac{dy}{dx}` + ' لازم يبقى <b>1</b>.')}
          ${ol([['Divide by the coefficient of ' + tex`y'` + ' if it is not 1.', 'اقسم على معامل ' + tex`y'` + ' لو مش 1.'], ['Read p and q <b>with their signs</b>.', 'اقرا p و q <b>بإشاراتهم</b>.'], [tex`\mu(x)=e^{\int p(x)dx}`, 'هات ' + tex`\mu(x)=e^{\int p(x)dx}`], ['Multiply: ' + tex`(\mu y)'=\mu q`, 'اضرب: ' + tex`(\mu y)'=\mu q`], ['Integrate: ' + tex`\mu y=\int\mu q\,dx+c` + ', then divide by ' + tex`\mu` + '.', 'كامل: ' + tex`\mu y=\int\mu q\,dx+c` + ' وبعدين اقسم على ' + tex`\mu` + '.']])}
          ${ex(['The slide’s formula', 'قانون السلايد'], [texd`y=\frac1\mu\left(\int\mu q\,dx+c\right)`], true)}
          ${hand('c is inside the bracket: μ divides it too.', 'الـ c جوه القوس: بتتقسم على μ هي كمان.')}`, t('Linear first order DEs', 'الـ linear first order DEs')),

        page(html`
          ${h2('It is case (I) in disguise', 'دي الحالة (I) متنكرة')}
          ${p('The book writes the linear DE as ' + tex`M\,dx+N\,dy=0` + ':', 'الكتاب بيكتب الـ linear على شكل ' + tex`M\,dx+N\,dy=0` + ':')}
          ${ex(null, [texd`(p\,y-q)dx+dy=0`, texd`M=py-q,\qquad N=1`, texd`\frac{M_y-N_x}N=p(x)`, texd`\mu=e^{\int p\,dx}`], true)}
          ${p('After multiplying, the left side is ' + tex`\frac d{dx}(\mu y)` + '. That is why one integral is enough.', 'بعد الضرب، الشمال بيبقى ' + tex`\frac d{dx}(\mu y)` + '. عشان كده تكامل واحد كفاية.')}
          <${Dumb} qa=${[[t('And the c in the last integral?', 'والـ c في آخر تكامل؟'), t('Never skip that one. Without it you have one solution, not the general one.', 'دي أوعى تسيبها. من غيرها معاك حل واحد مش الحل العام.')]]} />`),

        page(html`
          ${h2('The lecture example', 'مثال المحاضرة')}
          ${p(texd`\cos x\frac{dy}{dx}+y\sin x=1`, texd`\cos x\frac{dy}{dx}+y\sin x=1`)}
          ${ex(['Divide by cos x', 'اقسم على <bdi dir="ltr">cos x</bdi>'], [texd`\frac{dy}{dx}+y\frac{\sin x}{\cos x}=\frac1{\cos x}`, texd`p=\frac{\sin x}{\cos x},\qquad q=\frac1{\cos x}`])}
          ${ex(['μ, then y', 'الـ μ وبعدين y'], [texd`\mu=e^{-\ln\cos x}=\frac1{\cos x}=\sec x`, texd`y=\frac1{\sec x}\left(\int\sec x\,\frac1{\cos x}dx+c\right)`, ['because ' + tex`\int\sec^2x\,dx=\tan x` + ':', 'لأن ' + tex`\int\sec^2x\,dx=\tan x` + ':'], texd`y\sec x=\tan x+c`], true)}`),

        page(html`<${Fig} name="la-linode" head=${t('Five steps, three equations', 'خمس خطوات وتلات معادلات')} />`),

        page(html`${exam(mq('q-cos', /^Thesolutionofcosxdydx/))}${practice(mq('o-cot', /^Whatistheintegratingfactorofy′\+ycotx/, true))}`),

        page(html`
          ${ex(['Book Example 1: ' + tex`y'-\frac1xy=x^3` + ', ' + tex`x>0`, 'مثال الكتاب 1: ' + tex`y'-\frac1xy=x^3` + ' و ' + tex`x>0`], [texd`p=-\frac1x,\qquad\mu=e^{-\ln x}=\frac1x`, texd`\frac yx=\int x^2dx=\frac{x^3}3+C`, texd`y=\frac{x^4}3+Cx`], true)}
          ${p('‡ The book’s last line prints ' + tex`\frac{x^3}3+Cx` + '; multiplying ' + tex`\frac{x^3}3` + ' by x gives ' + tex`\frac{x^4}3` + '.', '‡ الكتاب كاتب في الآخر ' + tex`\frac{x^3}3+Cx` + '، وضرب ' + tex`\frac{x^3}3` + ' في x بيدي ' + tex`\frac{x^4}3` + '.')}
          ${ex(['Book Example 2: ' + tex`xy'+2y=4x^2`, 'مثال الكتاب 2: ' + tex`xy'+2y=4x^2`], [texd`y'+\frac2xy=4x,\qquad\mu=e^{2\ln x}=x^2`, texd`x^2y=\int4x^3dx=x^4+C`, texd`y=x^2+\frac C{x^2},\quad x\ne0`], true)}`, t('Linear DEs: the book examples', 'الـ linear: أمثلة الكتاب')),

        page(html`
          ${h2('Turn it round: linear in x', 'اقلبها: linear في x')}
          ${p(tex`e^{-y}dy+dx+2x\,dy=0` + ' is not linear in y at all. But look at x: first degree. So let <b>x</b> be the function.', 'المعادلة ' + tex`e^{-y}dy+dx+2x\,dy=0` + ' مش linear في y خالص. بس بص على x: درجة أولى. يبقى خلي <b>x</b> هي الدالة.')}
          ${ex(['Book Example 3: divide by dy', 'مثال الكتاب 3: اقسم على dy'], [texd`\frac{dx}{dy}+2x=-e^{-y}`, texd`\mu=e^{\int2\,dy}=e^{2y}`, texd`xe^{2y}=\int-e^{y}dy=-e^y+C`], true)}
          ${box('relax', '<b>Tip:</b> not linear in y (y inside ' + tex`e^{-y}` + ', ' + tex`y^2` + ' ...)? Check whether it is linear in <b>x</b>: ' + tex`\frac{dx}{dy}+p(y)x=q(y)` + '.', '<b>نصيحة:</b> مش linear في y (الـ y جوه ' + tex`e^{-y}` + ' أو ' + tex`y^2` + ')؟ شوف يمكن linear في <b>x</b>: ' + tex`\frac{dx}{dy}+p(y)x=q(y)` + '.')}`),

        page(html`
          ${h2('A substitution that makes it linear', 'تعويض بيخليها linear')}
          ${p('Book: ' + tex`y''-2y'=5` + '. There is no y, so let ' + tex`u=y'` + '.', 'الكتاب: ' + tex`y''-2y'=5` + '. مفيش y، يبقى خلي ' + tex`u=y'` + '.')}
          ${ex(['Linear in u', 'بقت linear في u'], [texd`u'-2u=5,\qquad\mu=e^{-2x}`, texd`ue^{-2x}=-\tfrac52e^{-2x}+C`, texd`u=-\tfrac52+Ce^{2x}`])}
          ${ex(['Integrate once more', 'كامل مرة كمان'], [texd`y=-\tfrac52x+C_1e^{2x}+C_2`], true)}
          <${Dumb} qa=${[[t('Where did ' + tex`\frac C2` + ' go?', 'الـ ' + tex`\frac C2` + ' راحت فين؟'), t(tex`\int Ce^{2x}dx=\frac C2e^{2x}` + '. Half of any constant is just another constant, so we call it ' + tex`C_1` + '.', 'التكامل ' + tex`\int Ce^{2x}dx=\frac C2e^{2x}` + '. ونص أي ثابت هو ثابت برضه، فسميناه ' + tex`C_1` + '.')]]} />`),

        page(html`
          ${h1('Sheet 2, solved', 'شيت 2 محلول')}
          ${ex('<bdi dir="ltr">1)</bdi> ' + tex`\frac{dy}{dx}-\frac yx=1`, [texd`\mu=\frac1x,\qquad\frac yx=\int\frac1xdx=\ln|x|+C`, texd`y=x(\ln|x|+C)`], true)}
          ${ex('<bdi dir="ltr">2)</bdi> ' + tex`\frac{dy}{dx}-\frac{3y}x=x`, [texd`\mu=e^{-3\ln x}=x^{-3}`, texd`x^{-3}y=\int x^{-2}dx=-\frac1x+C`, texd`y=-x^2+Cx^3`], true)}
          ${hand('C is multiplied by x and by x³. Never alone here!', 'الـ C مضروبة في x وفي <bdi dir="ltr">x³</bdi>. مش لوحدها هنا!')}`, t('Sheets 2 and 3 solved', 'شيت 2 و 3 محلولين')),

        page(html`${exam(html`${mq('q-s21', /^SolvetheDEdydx−yx=1/)}${mq('q-s22', /^SolvetheDEdydx−3yx=x/)}`)}`),

        page(html`
          ${ex('<bdi dir="ltr">3)</bdi> ' + tex`\frac{dy}{dx}+2xy=-2x^3`, [[tex`\mu=e^{x^2}` + '. Put ' + tex`t=x^2` + ' and integrate by parts:', 'هات ' + tex`\mu=e^{x^2}` + '. وخلي ' + tex`t=x^2` + ' وكامل by parts:'], texd`e^{x^2}y=-\int2x^3e^{x^2}dx=-\int te^tdt`, texd`=-(te^t-e^t)+C`, texd`=e^{x^2}(1-x^2)+C`, texd`y=1-x^2+Ce^{-x^2}`], true)}
          ${watch('A solved copy that goes around loses the 1. Check with C = 0: ' + tex`y=1-x^2` + ' gives ' + tex`-2x+2x-2x^3=-2x^3` + ', correct.', 'فيه حل منتشر ناسي الـ 1. اتأكد لما <bdi dir="ltr">C = 0</bdi>: الـ ' + tex`y=1-x^2` + ' بتدي ' + tex`-2x+2x-2x^3=-2x^3` + '، مظبوط.')}
          ${p('<b>4 and 5:</b> ' + tex`\frac{dy}{dx}+y^2=5x` + ' and ' + tex`\frac{d^2y}{dx^2}+xy=\sin x` + ' cannot be solved by the methods of this course. Use them to practise classification. Questions 6 to 14: Lecture 7.', '<b>رقم 4 و 5:</b> ' + tex`\frac{dy}{dx}+y^2=5x` + ' و ' + tex`\frac{d^2y}{dx^2}+xy=\sin x` + ' مالهومش حل بطرق المادة دي. استخدمهم في التصنيف. ومن 6 لـ 14 في محاضرة 7.')}`),

        page(html`
          ${ex('<bdi dir="ltr">Sheet 3, 2(ix)</bdi> ' + tex`x\frac{dy}{dx}=2xe^x-y+6x^2`, [texd`y'+\frac1xy=2e^x+6x,\qquad\mu=x`, texd`xy=\int(2xe^x+6x^2)dx`, texd`xy=2(x-1)e^x+2x^3+C`], true)}
          ${ex('<bdi dir="ltr">Sheet 3, 2(xiii)</bdi> ' + tex`x\frac{dy}{dx}+y=e^{-3x}`, [['The left side is already ' + tex`\frac d{dx}(xy)` + ':', 'الشمال جاهز، هو ' + tex`\frac d{dx}(xy)` + ':'], texd`xy=\int e^{-3x}dx=-\tfrac13e^{-3x}+C`], true)}
          ${brain('Why no ' + tex`\mu` + ' in the last one? Because the equation, before dividing by x, is the one already multiplied by ' + tex`\mu=x` + '.', 'ليه مفيش ' + tex`\mu` + ' في الأخيرة؟ لأن المعادلة قبل القسمة على x هي أصلًا المضروبة في ' + tex`\mu=x` + '.')}`),

        page(html`${exam(html`${mq('q-s23', /^SolvetheDEdydx\+2xy=−2x3/)}${mq('q-e3', /^Solvexdydx\+y=e−3x/)}`)}`),

        page(html`
          ${ex('<bdi dir="ltr">Sheet 3, 1(iv)</bdi> ' + tex`(xy^2-3y)dx+(-3x+yx^2)dy=0`, [texd`M_y=2xy-3=N_x\quad\text{exact}`, texd`\frac{x^2y^2}2-3xy=C`], true)}
          ${p('The heading says IVP, but no condition is printed, so C stays. ‡ M and N share ' + tex`(xy-3)` + ': the DE is ' + tex`(xy-3)(y\,dx+x\,dy)=0` + ', so ' + tex`xy=C` + ' says the same thing.', 'مكتوب IVP من غير شرط، فالـ C بتفضل. ‡ فيه عامل مشترك ' + tex`(xy-3)` + '، فالإجابة ' + tex`xy=C` + ' بتقول نفس الكلام.')}
          ${exam(mq('q-iv', /^TheDE\(xy2−3y\)dx/))}`),

        page(html`
          ${exam(mq('q-ix', /^Solvexdydx=2xex−y/))}
          ${hand('By parts: ' + tex`\int2xe^x\,dx=2xe^x-2e^x`, 'بالـ by parts: ' + tex`\int2xe^x\,dx=2xe^x-2e^x`)}`),

        page(html`
          ${h1('Bernoulli: linear with a twist', 'الـ Bernoulli: linear بس فيها لفة')}
          ${def('<b>Bernoulli DE:</b> ' + texd`\frac{dy}{dx}+p(x)y=q(x)y^n` + ' The linear form with an extra ' + tex`y^n` + ' on the right. For n = 0 or n = 1 it is already linear ‡.', 'معادلة <b>Bernoulli:</b> ' + texd`\frac{dy}{dx}+p(x)y=q(x)y^n` + ' شكل الـ linear بس زيادة ' + tex`y^n` + ' على اليمين. ولو <bdi dir="ltr">n = 0</bdi> أو <bdi dir="ltr">n = 1</bdi> تبقى linear أصلًا ‡.')}
          ${ex(['The substitution ' + tex`u=y^{1-n}`, 'التعويض ' + tex`u=y^{1-n}`], [texd`\frac{du}{dx}+(1-n)p(x)u=(1-n)q(x)`, ['A linear DE in u. Solve it with the five steps, then go <b>back to y</b>.', 'بقت linear في u. حلها بالخمس خطوات، وبعدين <b>ارجع لـ y</b>.']], true)}
          ${watch('Both p <b>and</b> q are multiplied by ' + tex`(1-n)` + '.', 'الـ p <b>والـ</b> q الاتنين بيتضربوا في ' + tex`(1-n)` + '.')}`, t('Bernoulli DEs', 'معادلات Bernoulli')),

        page(html`
          ${h2('Why does it work? (book)', 'شغالة ليه؟ (الكتاب)')}
          ${ex(['Differentiate u', 'اشتق u'], [texd`\frac{du}{dx}=(1-n)y^{-n}\frac{dy}{dx}`])}
          ${ex(['Divide the DE by ' + tex`y^n`, 'اقسم المعادلة على ' + tex`y^n`], [texd`y^{-n}\frac{dy}{dx}+p\,y^{1-n}=q`, texd`\frac1{1-n}\frac{du}{dx}+p\,u=q`, ['Multiply by ' + tex`(1-n)` + ' and you have the rule.', 'اضرب في ' + tex`(1-n)` + ' وتطلع القاعدة.']], true)}
          ${watch('Dividing by ' + tex`y^n` + ' assumes ' + tex`y\ne0` + '. The book adds that ' + tex`y=0` + ' is one more solution of ' + tex`y'+xy=xy^3` + '.', 'القسمة على ' + tex`y^n` + ' معناها إن ' + tex`y\ne0` + '. والكتاب بيزود إن ' + tex`y=0` + ' حل كمان للمعادلة ' + tex`y'+xy=xy^3` + '.')}`),

        page(html`
          ${h2('The lecture example', 'مثال المحاضرة')}
          ${p(texd`x\frac{dy}{dx}=4y+x^2\sqrt y`, texd`x\frac{dy}{dx}=4y+x^2\sqrt y`)}
          ${ex(['Arrange and read', 'رتب واقرا'], [texd`\frac{dy}{dx}-\frac4xy=x\,y^{1/2}`, texd`p=-\tfrac4x,\quad q=x,\quad n=\tfrac12`, texd`u=y^{1/2},\qquad1-n=\tfrac12`, texd`\frac{du}{dx}-\frac2xu=\frac12x`])}
          ${ex(['Solve the linear DE', 'حل الـ linear'], [texd`\mu=e^{-2\ln x}=\frac1{x^2}`, texd`u=x^2\left(\int\frac1{x^2}\cdot\frac12x\,dx+c\right)`, texd`u=x^2\left(\tfrac12\ln x+c\right)`], true)}`),

        page(html`
          ${ex(['Back to y', 'ارجع لـ y'], [['The slide stops at u. But the question asked for y:', 'السلايد وقفت عند u. بس السؤال عايز y:'], texd`\sqrt y=x^2\left(\tfrac12\ln x+c\right)`, texd`y=x^4\left(\tfrac12\ln x+c\right)^2`], true)}
          ${exam(mq('q-bsub', /^Tosolvexdydx=4y/))}`),

        page(html`<${Fig} name="la-bernoulli" head=${t('The power of y disappears', 'أس الـ y بيختفي')} />`),

        page(html`
          ${ex(['Book example: ' + tex`y'+xy=xy^3`, 'مثال الكتاب: ' + tex`y'+xy=xy^3`], [[tex`n=3` + ', ' + tex`z=y^{-2}` + ', ' + tex`1-n=-2` + ':', 'عندنا ' + tex`n=3` + ' و ' + tex`z=y^{-2}` + ' و ' + tex`1-n=-2` + ':'], texd`z'-2xz=-2x`, texd`\mu=e^{-\int2x\,dx}=e^{-x^2}`, texd`e^{-x^2}z=e^{-x^2}+C`, texd`z=1+Ce^{x^2}`, texd`y=\pm\frac1{\sqrt{1+Ce^{x^2}}}`], true)}
          ${p('‡ The book prints ' + tex`z'-2xy` + '; it is ' + tex`2xz` + '.', '‡ الكتاب كاتب ' + tex`z'-2xy` + '، والصح ' + tex`2xz` + '.')}`),

        page(html`
          <${Fireside} sub=${t('Tonight: Linear and Bernoulli. (Our own dialogue.)', 'الليلة: الـ linear والـ Bernoulli. (حوار من عندنا.)')} />
          <${Chat} names=${['Linear', 'Bernoulli']} lines=${A ? [[0, 'إنت شبهي بالظبط، بس فيه ' + tex`y^n` + ' لازقة فيك.'], [1, 'ادّيني ' + tex`u=y^{1-n}` + ' وهبقى إنت.'], [0, 'والـ p والـ q؟'], [1, 'الاتنين بيتضربوا في ' + tex`1-n` + '. وفي الآخر ارجع لـ y!']] : [[0, 'You look just like me, with a ' + tex`y^n` + ' stuck to you.'], [1, 'Give me ' + tex`u=y^{1-n}` + ' and I become you.'], [0, 'And p and q?'], [1, 'Both are multiplied by ' + tex`1-n` + '. And at the end, go back to y!']]} />`),

        page(html`${practice(own('o-mix', 2, /^Incase\(II\)oftheintegratingfactor/, /^Everyseparableequation/, /^Thesubstitutionfory′\+2y=6y2/))}
          ${hand('Three traps of this chapter in one box.', 'تلات فخاخ من الفصل في صندوق واحد.')}`),

        page(html`
          ${h1('Before any key: try the handle', 'قبل أي مفتاح: جرب الأوكرة')}
          ${p('The last two slides, "Solve", are twelve DEs that all <b>separate</b> (Lecture 2). A reminder to try the simple method first.', 'آخر سلايدين "Solve" فيهم 12 معادلة كلهم <b>separable</b> (محاضرة 2). تذكير تجرب الطريقة السهلة الأول.')}
          ${tb('1.3fr 1fr', [[['Exercise', 'التمرين'], ['Solution', 'الحل']], [tex`2x(y+1)dx-y\,dy=0`, tex`x^2=y-{}` + ' ' + tex`\ln|y+1|+C`], [tex`\sin x\sin y\,dx+{}` + ' ' + tex`\cos x\cos y\,dy=0`, tex`\sin y=C\cos x`], [tex`ye^{2x}dx=(4+e^{2x})dy`, tex`y^2=C(4+e^{2x})`], [tex`x\cos y\,dx+\tan y\,dy=0`, tex`\frac{x^2}2+\sec y=C`], [tex`\tan^2y\cdot y'+\sin^3x=0`, tex`\tan y-y-\cos x` + ' ' + tex`{}+\frac{\cos^3x}3=C`], [tex`y'=1+y^2`, tex`y=\tan(x+C)`]], true)}`, t('The twelve "Solve" exercises', 'الـ 12 تمرين بتوع "Solve"')),

        page(html`
          ${tb('1.3fr 1fr', [[['Exercise', 'التمرين'], ['Solution', 'الحل']], [tex`y'=(s+y)\cot x`, tex`s+y=C\sin x`], [tex`\frac{dx}{4(1+x^2)}-2\,dy=0`, tex`y=\frac18\tan^{-1}x+C`], [tex`y'=e^{y-x}`, tex`e^{-y}=e^{-x}+C`], [tex`2x(1+y^2)dx+dy=0`, tex`\tan^{-1}y=C-x^2`], [tex`\sqrt{1-y^2}\,dx-{}` + ' ' + tex`x\sqrt{x^2-1}\,dy=0`, tex`\sin^{-1}y=` + ' ' + tex`\sec^{-1}x+C`], [tex`(2xy+2x)dx-dy=0` + ', ' + tex`y(0)=0`, tex`y=e^{x^2}-1`]], true)}
          ${p('The one with ' + tex`\sec^{-1}x` + ' is for ' + tex`x>1` + '.', 'اللي فيها ' + tex`\sec^{-1}x` + ' دي لما ' + tex`x>1` + '.')}
          ${p('‡ Two misprints: exercise 2 has no "= 0", and the letter s is probably the number 5. For any constant s the solution is the one in the table.', '‡ غلطتين طباعة: تمرين 2 ناقصه <bdi dir="ltr">"= 0"</bdi>، والحرف s غالبًا الرقم 5. ولأي ثابت s الحل هو اللي في الجدول.')}`),

        page(html`
          ${h2('The last one, twice', 'الأخيرة بطريقتين')}
          ${ex(['Separate', 'افصل'], [texd`(2xy+2x)dx-dy=0`, texd`2x\,dx=\frac{dy}{y+1}`, texd`x^2+C=\ln|y+1|`, [tex`y(0)=0` + ' gives ' + tex`C=0` + ':', 'الشرط ' + tex`y(0)=0` + ' بيدي ' + tex`C=0` + ':'], texd`y=e^{x^2}-1`])}
          ${ex(['Or as a linear DE', 'أو على إنها linear'], [texd`y'-2xy=2x,\qquad\mu=e^{-x^2}`, texd`ye^{-x^2}=-e^{-x^2}+C`, [tex`y(0)=0` + ' gives ' + tex`C=1` + ':', 'الشرط ' + tex`y(0)=0` + ' بيدي ' + tex`C=1` + ':'], texd`y=e^{x^2}-1`], true)}
          ${hand('Two keys, one door, the same answer.', 'مفتاحين لباب واحد، ونفس الإجابة.')}`),

        page(html`
          <${Bullets} items=${A ? ['الـ exact: ' + tex`M_y=N_x` + '، والـ M مع dx والـ N مع dy.', 'هات ' + tex`f=\int M\,dx+h(y)` + ' وبعدين ' + tex`f_y=N` + '. والحل ' + tex`f=c` + '.', 'أو كامل الاتنين وخد كل حد مرة واحدة: ' + tex`u_1\cup u_2=c` + '.', 'مش exact؟ الفرق ' + tex`M_y-N_x` + ': على N يطلع x، أو على M يطلع y.', 'الحالة (II) فيها <b>سالب</b> في الأس.', 'الـ linear: معامل ' + tex`y'` + ' واحد، و ' + tex`\mu=e^{\int p\,dx}` + '، و ' + tex`\mu y=\int\mu q\,dx+c` + '.', 'الرقم قدام ln بيبقى أس: ' + tex`e^{k\ln x}=x^k` + '.', 'الـ Bernoulli: ' + tex`u=y^{1-n}` + '، واضرب p و q في ' + tex`1-n` + '، وارجع لـ y.', 'الـ separable أسهل، جربها الأول.'] : ['Exact: ' + tex`M_y=N_x` + '. M goes with dx, N with dy.', tex`f=\int M\,dx+h(y)` + ', then ' + tex`f_y=N` + '. The solution is ' + tex`f=c` + '.', 'Or do both integrals and take each term once: ' + tex`u_1\cup u_2=c` + '.', 'Not exact? ' + tex`M_y-N_x` + ' over N must leave x, or over M must leave y.', 'Case (II) has a <b>minus</b> in the exponent.', 'Linear: coefficient of ' + tex`y'` + ' is 1, ' + tex`\mu=e^{\int p\,dx}` + ', ' + tex`\mu y=\int\mu q\,dx+c` + '.', 'A number in front of ln becomes a power: ' + tex`e^{k\ln x}=x^k` + '.', 'Bernoulli: ' + tex`u=y^{1-n}` + ', multiply p and q by ' + tex`1-n` + ', go back to y.', 'Separable is easier. Try it first.']} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t(END[0][0], END[0][1])}</${H1}>
            <${P}>${t(END[1][0], END[1][1])}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [3], t: Date.now() } }}>${t('Take the Lecture 3 quiz', 'حل كويز المحاضرة 3')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 3, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 3, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((x, i, all) => i === all.length - 1 ? Object.assign(x, { center: true }) : x);
    }
  };
})();
