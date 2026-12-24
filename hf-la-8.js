// Head First chapter for Linear Algebra Lecture 8 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Matrices: types, sum and scalar, the product (row times column), AB and BA, transpose, symmetric and skew symmetric, the inverse by row operations, by the 2×2 rule and by the adjugate,
// X = A⁻¹B, the homogeneous system, partitioned matrices, the book's exercises and the written matrix questions of three finals.
(function () {
  const H = window.HF; H.chapters.la = H.chapters.la || {};
  const { html, T } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-la8')) {
    const s = document.createElement('style'); s.id = 'hf-css-la8';
    s.textContent = `
.hfb .hfp math.tml-display{ margin:.22em 0; overflow:hidden; } .hfb .hfp .mw-d{ margin:.2em 0; line-height:1.9; }
.hfb .hfp .hf-la8-ex math:has(mfrac):not(.tml-display):not(.mw-d math), .hfb .hfp .hf-p math:has(mfrac):not(.tml-display):not(.mw-d math), .hfb .hfp .hf-la8-tb math:has(mfrac):not(:has(mtable)){ font-size:1.22em; }
.hfb .hf-la8-ex{ border:1.6px solid var(--hf-line); border-radius:8px; padding:6px 10px 5px; background:var(--paper); }
.hfb .hf-la8-ex.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 26%, transparent); }
.hfb .hf-la8-ex > b.t{ display:block; font:800 13.5px/1.25 var(--body); color:var(--hf-k); margin-bottom:2px; }
.hfb .hf-la8-ex > p{ margin:0; font-size:14px; line-height:1.4; color:var(--ink); } .hf-ar .hf-la8-ex > p, .hf-ar .hf-la8-ex > b.t{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-la8-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-la8-tb > span{ padding:4px 8px; font-size:13.8px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; display:flex; align-items:center; }
.hfb .hf-la8-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-la8-tb > span.k{ background:var(--hf-grey); font-weight:600; }
.hf-ar .hf-la8-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-la8-ol{ display:grid; gap:4px; margin:0; padding:0; list-style:none; counter-reset:lac; }
.hfb .hf-la8-ol li{ position:relative; padding-left:26px; font-size:14px; line-height:1.38; color:var(--ink); counter-increment:lac; }
.hfb .hf-la8-ol li::before{ content:counter(lac); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-la8-ol li{ padding-left:0; padding-right:26px; line-height:1.55; font-family:"IBM Plex Sans Arabic", var(--body); } .hf-ar .hf-la8-ol li::before{ left:auto; right:0; top:2px; }
.hfb .hf-la8-rp{ display:grid; gap:5px; direction:ltr; }
.hfb .hf-la8-rp .q{ margin:0; font:600 13.8px/1.35 var(--body); color:var(--ink); } .hfb .hf-la8-rp .q small{ font:600 12.5px/1 var(--body); color:var(--graphite); }
.hfb .hf-la8-rp .os{ display:grid; gap:4px; margin-top:3px; }
.hfb .hf-la8-rp .tf{ display:grid; grid-template-columns:minmax(0,1fr) 112px; gap:8px; align-items:center; } .hfb .hf-la8-rp .tf .os{ margin:0; }
.hfb .hf-la8-rp .os button{ font:600 13.5px/1.2 var(--body); min-height:32px; padding:3px 4px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:center; }
.hfb .hf-la8-rp .os button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); } .hfb .hf-la8-rp .os button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 11%, var(--paper)); }
.hfb .hf-la8-rp .w{ margin:0; min-height:50px; border-left:3px solid var(--hf-k); padding-left:9px; font-size:13.5px; line-height:1.36; color:var(--ink); }
.hf-ar .hf-la8-rp .w[dir=rtl]{ border-left:0; padding-left:0; border-right:3px solid var(--hf-k); padding-right:9px; font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
`;
    document.head.appendChild(s);
  }

  const strip = s => String(s).replace(/<[^>]+>/g, '');
  const noref = s => String(s).replace(/\s*\(L\d[^()]*\)\s*$/, '');
  const Ex = ({ t, k, lines }) => html`<div className=${'hf-la8-ex hf-in' + (k ? ' k' : '')}>${t && html`<b className="t">${T(t)}</b>`}${lines.map((x, i) => html`<p key=${i}>${T(x)}</p>`)}</div>`;
  const TB = ({ cols, rows, head }) => html`<div className="hf-la8-tb hf-in" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
  const OL = ({ items }) => html`<ol className="hf-la8-ol hf-in">${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
  const shortSrc = s => strip(s).replace(/^Exam /, '').replace(/, Exam /g, ', ');
  // several short questions on one page: every one is answered on its own, and the reason of the last tap is shown below
  function Rapid({ id, qs, cols = 4 }) {
    const ar = useAr(), [p, setP] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null);
    const why = last == null ? null : ar && qs[last][1] ? qs[last][1][p[last]] : qs[last][0].o[p[last]][1];
    return html`<div className="hf-la8-rp hf-in">${qs.map(([q], i) => html`<div key=${i} className=${q.o.length === 2 ? 'tf' : ''}><p className="q">${T((i + 1) + '. ' + q.q)} <small>${!q.src ? '' : shortSrc(q.src)}</small></p>
        <div className="os" style=${{ gridTemplateColumns: `repeat(${q.o.length === 2 ? 2 : [].concat(cols)[i] || [].concat(cols)[0]}, minmax(0,1fr))` }}>${q.o.map((o, j) => html`<button key=${j} className=${p[i] == null ? '' : j === q.a ? 'ok' : j === p[i] ? 'no' : ''} aria-pressed=${String(p[i] === j)} onClick=${() => { if (p[i] == null) setP(Object.assign({}, p, { [i]: j })); setLast(i); }}>${T(o[0])}</button>`)}</div></div>`)}
      <p className="w" dir=${ar ? 'rtl' : 'ltr'}>${why ? T((ar ? 'سؤال ' : 'Question ') + (last + 1) + ': ' + noref(why)) : ar ? 'اختار إجابة، والسبب هيظهر هنا.' : 'Pick an answer and the reason appears here.'}</p></div>`;
  }

  H.chapters.la[8] = {
    title: 'Matrices: Operations and the Inverse', kicker: 'Chapter 8', run: 'row times column',
    ar: { title: 'المصفوفات: العمليات والمعكوس', kicker: 'الفصل 8', run: 'صف في عمود' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Grow, Gap, Go } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en), L = x => Array.isArray(x) ? x[A ? 1 : 0] : x;
      const lec = kit.course.lectures.find(l => l.n === 8), arQ = ((window.AR && window.AR.la && window.AR.la.lectures && window.AR.la.lectures[8]) || {}).quiz || [];
      const norm = s => strip(s).replace(/[\s\u2061]+/g, '');
      const get = (re, own) => { const i = lec.quiz.findIndex(x => !!x.src === !own && re.test(norm(x.q))), q = lec.quiz[i]; return q ? [Object.assign({}, q, { o: q.o.map(o => [o[0], noref(o[1])]) }), arQ[i] && arQ[i].map(noref)] : null; };   // the doctors' questions have a source; the pattern sees the text without spaces and tags
      const mq = (id, re) => { const g = get(re); return g && html`<${MCQ} id=${id} q=${g[0]} why=${g[1]} />`; };
      const rq = (id, cols, ...res) => html`<${Rapid} id=${id} cols=${cols} qs=${res.map(r => get(r)).filter(Boolean)} />`;
      const own = (id, cols, ...res) => html`<${Box} kind="exam" title=${t('Practice questions', 'أسئلة تدريب')}><${Rapid} id=${id} cols=${cols} qs=${res.map(r => get(r, true)).filter(Boolean)} /></${Box}>`;
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<p className="hf-p small">${X(en, ar)}</p>`, h1 = (en, ar) => html`<${H1}>${X(en, ar)}</${H1}>`, h2 = (en, ar) => html`<${H2}>${X(en, ar)}</${H2}>`;
      const def = (en, ar) => html`<${Def}>${X(en, ar)}</${Def}>`, hand = (en, ar) => html`<${Hand}>${X(en, ar)}</${Hand}>`, talk = (who, en, ar, flip) => html`<${Talk} who=${who} flip=${flip}>${X(en, ar)}</${Talk}>`;
      const box = (kind, en, ar) => html`<${Box} kind=${kind}>${S(en, ar)}</${Box}>`, watch = (en, ar) => box('watch', en, ar);
      const ex = (tt, lines, k) => html`<${Ex} t=${L(tt)} k=${k} lines=${lines.map(L)} />`, tb = (cols, rows, head) => html`<${TB} cols=${cols} head=${head} rows=${rows.map(r => r.map(L))} />`, ol = items => html`<${OL} items=${items.map(L)} />`;
      const exam = (el, title) => html`<${Box} kind="exam" title=${title && L(title)}>${el}</${Box}>`, fig = (name, en, ar) => html`<${Fig} name=${name} head=${t(en, ar)} />`;
      const pencil = (en, ar, el) => html`<${Box} kind="pencil">${S(en, ar)}<${Gap} h=${6} />${el}</${Box}>`;
      const b = s => '<bdi dir="ltr">' + s + '</bdi>';
      const LEC = ['From the lecture', 'من أمثلة المحاضرة'], SHEET = ['From the sheet', 'من الشيت'];
      return [
page(html`
          ${h2('Before we start', 'قبل ما نبدأ')}
          ${box('brain', 'A caf\u00e9 has a table: each row is a customer, each column is a drink. Another table has the price of each drink in two branches. How do you get, in <b>one</b> step, what every customer pays in every branch?', 'كافيه عنده جدول: كل صف زبون وكل عمود مشروب. وجدول تاني فيه سعر كل مشروب في فرعين. إزاي تجيب في خطوة <b>واحدة</b> كل زبون هيدفع كام في كل فرع؟')}
          ${S('Go along a row, go down a column, multiply and add. That is the whole secret of this chapter. (Our story, not the slides\u2019.)', 'امشي على الصف، وانزل مع العمود، اضرب واجمع. ده سر الفصل كله. (القصة من عندنا.)')}
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('A misprint in the slides or the book, corrected, or a small addition of ours.', 'غلطة مطبوعة في السلايدز أو الكتاب واتصلّحت، أو إضافة صغيرة من عندنا.')}</span></div>
          </div>
          <${Grow} />
          ${hand('You need the determinant of Lecture 5.', 'محتاج المحدد من محاضرة 5.')}`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">8</span><span className="t">${A ? html`الفصل التامن<br/>المصفوفات` : html`Chapter eight<br/>Matrices`}</span></div>
            <${Gap} h=${8} />${h1('Row Times Column, and Back Again', 'صف في عمود، وبعدين نرجع')}</div>
          ${talk('dev', 'I multiplied the elements in the same places. Quick and clean!', 'أنا ضربت العناصر اللي في نفس الأماكن. سريعة ونضيفة!')}
          ${talk('table', 'That works for <b>adding</b>. My product is a <b>row times a column</b>, and the order matters.', 'ده ينفع في <b>الجمع</b>. الضرب عندي <b>صف في عمود</b>، والترتيب بيفرق.', true)}
          ${S('In the finals 2022/2023, 2023/2024 and 2025/2026 there is a <b>written question</b> on this lecture: 2A+4B, the product AB and the inverse. All of them are solved here.', 'في فاينال ' + b('2022/2023') + ' و ' + b('2023/2024') + ' و ' + b('2025/2026') + ' جه <b>سؤال مقالي</b> على المحاضرة دي: جمع وطرح، وضرب AB، والمعكوس. وكلهم محلولين هنا.')}
          ${hand('Three skills: add, multiply, invert.', 'تلات مهارات: اجمع، اضرب، واقلب.')}`, t('What a matrix is', 'يعني إيه مصفوفة')),

        page(html`
          ${h1('Rows first, then columns', 'الصفوف الأول وبعدها الأعمدة')}
          ${def('An <b>m×n matrix</b> A is a rectangular array of mn real numbers arranged in <b>m horizontal rows</b> and <b>n vertical columns</b>. A has <b>size m×n</b>.', 'الـ <b>m×n matrix</b> هي جدول مستطيل من الأرقام الحقيقية، فيه <b>m صف أفقي</b> و <b>n عمود رأسي</b>. ومقاسها ' + b('m×n') + '.')}
          ${ex(['Slide example, a 4×4 matrix', 'مثال السلايد، مصفوفة ' + b('4×4')], [texd`A=\begin{bmatrix}2&5&3&7\\2&3&1&0\\6&1&9&4\\6&4&0&7\end{bmatrix}`, [tex`a_{13}=3` + ': row 1, column 3', 'العنصر ' + tex`a_{13}=3` + ': صف 1 وعمود 3']], true)}
          ${S('In ' + tex`a_{ij}` + ' the first number i is the <b>row</b>, the second j is the <b>column</b>. The book says <b>order</b> instead of size.', 'في ' + tex`a_{ij}` + ' الرقم الأول i هو <b>الصف</b> والتاني j هو <b>العمود</b>. والكتاب بيقول <b>order</b> بدل size.')}`),

        page(html`
          ${h2('Say the size', 'قول المقاس')}
          ${tb('1fr 1fr', [[['Matrix (book)', 'المصفوفة (الكتاب)'], ['Size', 'المقاس']], [tex`\begin{bmatrix}2&-1&1\\-1&0&3\end{bmatrix}`, '2×3'], [tex`\begin{bmatrix}2\\-1\\1\end{bmatrix}`, '3×1'], [['one element', 'عنصر واحد'], ['1×1, simply a <b>scalar</b>', 'مقاسها ' + b('1×1') + '، يعني <b>scalar</b>']]], true)}
          ${S('The elements may be numbers, functions or symbols.', 'العناصر ممكن تبقى أرقام أو دوال أو رموز.')}
          ${tb('auto 1fr', [[['Row matrix', 'الـ row matrix'], ['one row: ' + tex`\begin{bmatrix}1&7&-3\end{bmatrix}`, 'صف واحد: ' + tex`\begin{bmatrix}1&7&-3\end{bmatrix}`]], [['Column matrix', 'الـ column matrix'], ['one column: ' + tex`\begin{bmatrix}3\\-2\\4\end{bmatrix}`, 'عمود واحد: ' + tex`\begin{bmatrix}3\\-2\\4\end{bmatrix}`]]])}
          ${S('With n elements each of them is called an <b>n-vector</b>. Both here are 3-vectors.', 'لو فيها n عنصر اسمها <b>n-vector</b>. والاتنين هنا 3-vectors.')}`, t('Types of matrices', 'أنواع المصفوفات')),

        page(html`
          ${h2('Types you must recognise', 'أنواع لازم تعرفها من شكلها')}
          ${tb('auto 1fr', [[['Square', 'مربعة (square)'], ['number of rows = number of columns', 'عدد الصفوف = عدد الأعمدة']], ['Upper triangular', ['all elements <b>below</b> the main diagonal are 0', 'كل اللي <b>تحت</b> القطر أصفار']], ['Lower triangular', ['all elements <b>above</b> it are 0', 'كل اللي <b>فوق</b> القطر أصفار']], ['Diagonal', ['all elements outside it are 0', 'كل اللي برّه القطر أصفار']], ['Identity ' + tex`I_n`, ['diagonal, with every diagonal element 1', 'قطرية وكل عناصر القطر 1']], ['Zero O', ['every element is 0, any size', 'كلها أصفار، بأي مقاس']]])}
          ${ex(['', ''], [texd`I_2=\begin{bmatrix}1&0\\0&1\end{bmatrix},\quad O_{2\times3}=\begin{bmatrix}0&0&0\\0&0&0\end{bmatrix}`], true)}
          ${S('The <b>main diagonal</b> ' + tex`a_{11},a_{22},\dots,a_{nn}` + ' goes from the top left to the bottom right. ' + tex`I_n` + ' is square, diagonal and symmetric. The book calls it the unit matrix, U or 1.', 'الـ <b>main diagonal</b> ' + tex`a_{11},a_{22},\dots,a_{nn}` + ' من فوق شمال لتحت يمين. و ' + tex`I_n` + ' مربعة وقطرية و symmetric. والكتاب بيسميها unit matrix.')}`),

        page(fig('la-types', 'Which elements must be 0?', 'أنهي عناصر لازم تبقى صفر؟')),

        page(html`${exam(rq('r-id', [4, 4, 2, 2], /^IfA=\[2537231061946407\]/, /^Theidentitymatrixis$/, /^Theidentitymatrixis\[/, /^Inthesquarematrix/), t('The doctors\u2019 questions', 'أسئلة الدكاترة'))}`),

        page(html`
          ${pencil('Give each matrix its type.', 'كل مصفوفة نوعها إيه؟', html`<${Match} id="m-ty" left=${[tex`\begin{bmatrix}3&-1\\0&4\end{bmatrix}`, tex`\begin{bmatrix}3&0\\-2&4\end{bmatrix}`, tex`\begin{bmatrix}3&0\\0&-4\end{bmatrix}`]} right=${['Diagonal', 'Lower triangular', 'Upper triangular']} answer=${[2, 1, 0]} />`)}
          ${def('<b>Equal matrices</b>: (1) the same order, and (2) each element of one equals the element in the same place of the other.', 'الـ <b>equal matrices</b>: نفس المقاس، وكل عنصر بيساوي اللي في نفس مكانه في التانية.')}
          ${talk('lens', 'A 3×2 and a 2×3 matrix can never be equal, whatever is inside.', 'مصفوفة ' + b('3×2') + ' ومصفوفة ' + b('2×3') + ' عمرهم ما يبقوا متساويين، مهما كان جواهم.')}`, t('Sum and scalar', 'الجمع والضرب في رقم')),

        page(html`
          ${h1('Adding: same size, same place', 'الجمع: نفس المقاس ونفس المكان')}
          ${def('<b>Sum</b> of two m×n matrices: ' + tex`c_{ij}=a_{ij}+b_{ij}` + '. If the sizes differ, the sum is <b>not defined</b>.', 'الـ <b>sum</b> لمصفوفتين ' + b('m×n') + ': ' + tex`c_{ij}=a_{ij}+b_{ij}` + '. لو المقاسات مختلفة الجمع <b>مش معرّف</b>.')}
          ${ex(['Slide example', 'مثال السلايد'], [texd`A=\begin{bmatrix}1&2&3\\0&5&3\\4&7&2\end{bmatrix},\ B=\begin{bmatrix}-2&1&3\\3&2&6\\3&2&5\end{bmatrix}`, texd`A+B=\begin{bmatrix}-1&3&6\\3&7&9\\7&9&7\end{bmatrix}`, texd`A-B=\begin{bmatrix}3&1&0\\-3&3&-3\\1&5&-3\end{bmatrix}`], true)}
          ${S(tex`B-A` + ' is the same with all the signs changed.', 'أما ' + tex`B-A` + ' فهي نفسها بس كل الإشارات معكوسة.')}`),

        page(html`${exam(rq('r-nd', 4, /^IfwehaveA=\[6933\]/, /^IfwehaveA=\[4237\]/), t('The doctors\u2019 questions', 'أسئلة الدكاترة'))}
          ${hand('B is 2×1. Look at the sizes before you calculate!', 'مقاس B هو ' + b('2×1') + '. بص على المقاس قبل ما تحسب!')}`),

        page(html`
          ${exam(rq('r-amb', [4, 2], /^IfwehaveA=\[1283\]/, /^IfA=\[123053472\]/), t('The doctors\u2019 questions', 'أسئلة الدكاترة'))}`),

        page(html`
          ${h2('A number times a matrix', 'رقم في مصفوفة')}
          ${def('<b>Scalar multiplication</b>: the number r multiplies <b>every</b> element, ' + tex`b_{ij}=r\,a_{ij}` + '.', 'الـ <b>scalar multiplication</b>: الرقم r بيتضرب في <b>كل</b> العناصر، ' + tex`b_{ij}=r\,a_{ij}` + '.')}
          ${ex(['Slide examples', 'أمثلة السلايد'], [texd`-3\begin{bmatrix}-1&2&0\\0&-2&3\\3&1&-3\end{bmatrix}=\begin{bmatrix}3&-6&0\\0&6&-9\\-9&-3&9\end{bmatrix}`, texd`\tfrac12\begin{bmatrix}4&3\\1&8\end{bmatrix}=\begin{bmatrix}2&\frac32\\\frac12&4\end{bmatrix}`], true)}
          ${S('‡ The slide prints 9 as the first element. ' + tex`(-3)(-1)=3` + '.', '‡ السلايد طابعة أول عنصر 9. والصح ' + tex`(-3)(-1)=3` + '.')}
          ${ex(['Rules for real numbers r and s', 'قواعد لأي رقمين r و s'], [texd`(r+s)A=rA+sA,\quad r(A+B)=rA+rB`, texd`r(sA)=(rs)A,\quad 1A=A`])}`),

        page(html`
          ${h2('The exam form: 2A + 4B', 'شكل الامتحان: 2A + 4B')}
          ${S('Multiply first, then add. Our example:', 'اضرب الأول وبعدها اجمع. مثال من عندنا:')}
          ${ex('', [texd`A=\begin{bmatrix}1&2\\0&3\end{bmatrix},\quad B=\begin{bmatrix}2&-1\\1&4\end{bmatrix}`, texd`2A+4B=\begin{bmatrix}2&4\\0&6\end{bmatrix}+\begin{bmatrix}8&-4\\4&16\end{bmatrix}=\begin{bmatrix}10&0\\4&22\end{bmatrix}`, texd`5A-B=\begin{bmatrix}5&10\\0&15\end{bmatrix}-\begin{bmatrix}2&-1\\1&4\end{bmatrix}=\begin{bmatrix}3&11\\-1&11\end{bmatrix}`], true)}
          ${watch(tex`5A-B` + ' subtracts <b>every</b> element, so ' + tex`10-(-1)=11` + '.', 'في ' + tex`5A-B` + ' بنطرح <b>كل</b> عنصر، يبقى ' + tex`10-(-1)=11` + '.')}`),

        page(html`
          ${ex(['Rules of the sum', 'قواعد الجمع'], [texd`A+B=B+A`, texd`A+(B+C)=(A+B)+C`, texd`A+O=O+A=A`, texd`A-A=-A+A=O`], true)}
          ${own('o-23', 2, /^IfA=\[14−20\]/)}`),

page(html`
          ${h2('First a row, a column, one number', 'صف وعمود ورقم واحد')}
          ${def('<b>Dot (scalar or inner) product</b> of two n-vectors, a row U and a column V:' + texd`U\cdot V=u_1v_1+u_2v_2+\dots+u_nv_n` + 'The result is <b>one number</b>.', 'الـ <b>dot product</b> (أو scalar أو inner) لصف U وعمود V:' + texd`U\cdot V=u_1v_1+u_2v_2+\dots+u_nv_n` + 'والناتج <b>رقم واحد</b>.')}
          ${ex(['Slide example', 'مثال السلايد'], [texd`\begin{bmatrix}2&-3&4&3\end{bmatrix}\begin{bmatrix}4\\3\\-1\\5\end{bmatrix}`, texd`=(2)(4)+(-3)(3)+(4)(-1)+(3)(5)`, texd`=8-9-4+15=10`], true)}
          ${ex(['Book', 'الكتاب'], [texd`\begin{bmatrix}1&2&3\end{bmatrix}\begin{bmatrix}4\\5\\6\end{bmatrix}=4+10+18=32`])}`, t('The product', 'ضرب المصفوفات')),

        page(html`
          ${h2('May I multiply them?', 'ينفع أضربهم؟')}
          ${def('A and B can be multiplied only if <b>the number of columns of A equals the number of rows of B</b>.' + texd`A_{m\times p}\,B_{p\times n}=C_{m\times n}`, 'ينفع نضرب A في B بس لو <b>عدد أعمدة A زي عدد صفوف B</b>.' + texd`A_{m\times p}\,B_{p\times n}=C_{m\times n}`)}
          ${S('Inner numbers: equal. Outer numbers: the size of AB. The book says <b>conformable</b>.', 'الرقمين اللي جوه لازم يبقوا زي بعض وبيختفوا. واللي برّه هم مقاس الناتج. والكتاب: <b>conformable</b>.')}
          ${def('<b>How</b>: ' + tex`c_{ij}` + ' is the dot product of the <b>ith row of A</b> and the <b>jth column of B</b>.' + texd`c_{ij}=a_{i1}b_{1j}+a_{i2}b_{2j}+\dots+a_{ip}b_{pj}`, '<b>إزاي</b>: العنصر اللي في صف i وعمود j هو ضرب <b>الصف i من A</b> في <b>العمود j من B</b>.' + texd`c_{ij}=a_{i1}b_{1j}+a_{i2}b_{2j}+\dots+a_{ip}b_{pj}`)}
          ${own('o-sz', 4, /^IfAis2×3andBis3×4/)}`),

        page(html`
          ${ex(['Example 1', 'المثال الأول'], [texd`\begin{bmatrix}2&1\\3&0\end{bmatrix}\begin{bmatrix}4&6\\2&-1\end{bmatrix}`, texd`=\begin{bmatrix}8+2&12-1\\12+0&18+0\end{bmatrix}=\begin{bmatrix}10&11\\12&18\end{bmatrix}`], true)}
          ${ex(['Example 3: 2×3 times 3×2 gives 2×2', 'المثال التالت: ' + b('2×3') + ' في ' + b('3×2') + ' بيدي ' + b('2×2')], [texd`\begin{bmatrix}3&-1&-2\\-8&1&6\end{bmatrix}\begin{bmatrix}-1&2\\4&0\\6&-2\end{bmatrix}`, texd`=\begin{bmatrix}-3-4-12&6+0+4\\8+4+36&-16+0-12\end{bmatrix}`, texd`=\begin{bmatrix}-19&10\\48&-28\end{bmatrix}`], true)}
          ${talk('table', 'Exactly. Point with two fingers: one goes right, the other goes down.', 'بالظبط. امشي بصباعين: واحد يمين والتاني لتحت.', true)}`),

        page(fig('la-rowcol', 'Row times column, element by element', 'صف في عمود، عنصر عنصر')),

        page(html`${exam(rq('r-p1', [2, 2], /^IfA=\[2130\]andB/, /^IfA=\[3217\],B/), t('The doctors\u2019 questions', 'أسئلة الدكاترة'))}
          ${hand('The first element is often enough: ' + tex`(3)(8)+(2)(1)=26`, 'احسب أول عنصر بس: ' + tex`(3)(8)+(2)(1)=26`)}`),

        page(html`
          ${h2('Example 2 = Final 2023/2024, part ii', 'المثال التاني = فاينال ' + b('2023/2024'))}
          ${ex('', [texd`A=\begin{bmatrix}-1&3&2\\1&4&2\\0&-2&3\end{bmatrix},\ B=\begin{bmatrix}-2&4&1\\3&2&-1\\3&0&2\end{bmatrix}`], true)}
          ${tb('auto 1fr', [[['Row 1', 'الصف 1'], tex`2+9+6` + ', &nbsp;' + tex`-4+6+0` + ', &nbsp;' + tex`-1-3+4`], [['Row 2', 'الصف 2'], tex`-2+12+6` + ', &nbsp;' + tex`4+8+0` + ', &nbsp;' + tex`1-4+4`], [['Row 3', 'الصف 3'], tex`0-6+9` + ', &nbsp;' + tex`0-4+0` + ', &nbsp;' + tex`0+2+6`]])}
          ${ex('', [texd`AB=\begin{bmatrix}17&2&0\\16&12&1\\3&-4&8\end{bmatrix}`], true)}
          ${S('‡ The slide writes 4 for the last element. The correct value is ' + tex`(0)(1)+(-2)(-1)+(3)(2)=8` + '.', '‡ السلايد كاتبة آخر عنصر 4. والصح ' + tex`(0)(1)+(-2)(-1)+(3)(2)=8` + '.')}`),

        page(html`${exam(rq('r-p2', [4, 2], /^IfA=\[−1321420−23\]/, /^IfA=\[3−1−2−816\]/), LEC)}`),

        page(html`
          ${ex(['Section: 2×3 times 3×3 gives 2×3', 'السكشن: ' + b('2×3') + ' في ' + b('3×3') + ' بيدي ' + b('2×3')], [texd`\begin{bmatrix}2&4&3\\1&0&-2\end{bmatrix}\begin{bmatrix}5&3&4\\7&1&-1\\-2&0&5\end{bmatrix}`, texd`=\begin{bmatrix}10+28-6&6+4+0&8-4+15\\5+0+4&3+0+0&4+0-10\end{bmatrix}`, texd`=\begin{bmatrix}32&10&19\\9&3&-6\end{bmatrix}`], true)}
          ${S('Here BA does not exist at all: B has 3 columns and A has 2 rows.', 'هنا BA مش موجودة أصلًا: B فيها 3 أعمدة و A فيها صفين.')}
          ${ex(['Two misprints in the book ‡', 'غلطتين في الكتاب ‡'], [texd`\begin{bmatrix}1&0&2\\3&-1&-1\end{bmatrix}\begin{bmatrix}1&0&2\\-1&2&1\\1&3&0\end{bmatrix}\to\begin{bmatrix}3&6&2\\5&1&5\end{bmatrix}`, ['This answer is right only if the last element of the first matrix is ' + tex`+1` + '.', 'الناتج ده صح بس لو آخر عنصر في المصفوفة الأولى ' + tex`+1` + '.'], ['It also says a column times a row is not defined. In fact n×1 times 1×n exists and is n×n.', 'وبيقول كمان إن عمود في صف مش معرّف. والحقيقة إن ' + b('n×1') + ' في ' + b('1×n') + ' موجود ومقاسه ' + b('n×n') + '.']])}`),

page(html`
          ${h1('The order matters', 'الترتيب بيفرق')}
          ${ex(['Rules on the slide', 'قواعد السلايد'], [texd`A(BC)=(AB)C`, texd`A(B+C)=AB+AC`, texd`(A+B)C=AC+BC`, texd`AI_n=A,\quad I_mA=A`], true)}
          ${watch('<b>Not commutative in general</b>: ' + tex`AB\ne BA` + ', even when both products exist.', 'الضرب <b>مش commutative</b> في العموم: ' + tex`AB\ne BA` + ' حتى لو الاتنين موجودين.')}
          ${S('In AB we say B is <b>pre-multiplied</b> by A, or A is <b>post-multiplied</b> by B. Keep the order of the factors in every step.', 'في AB بنقول إن B اتعملها <b>pre-multiplied</b> بـ A، أو A اتعملها <b>post-multiplied</b> بـ B. حافظ على الترتيب في كل خطوة.')}
          ${ex(['So the book gives', 'وعشان كده الكتاب بيقول'], [texd`(A+B)^2=A^2+AB+BA+B^2`], true)}`, t('Rules and powers', 'القواعد والأسس')),

        page(html`${own('o-sq', 2, /^Forsquarematrices,\(A\+B\)2/)}
          ${S('<b>Powers</b>: ' + tex`A^n=AA\cdots A` + ' (n times), only for a <b>square</b> matrix.', '<b>الأسس</b>: ' + tex`A^n=AA\cdots A` + ' عدد n مرة، وللمصفوفة <b>المربعة</b> بس.')}
          ${ex(['Problem 1: find ' + tex`A^2` + ' and ' + tex`A^4` + ' (left unsolved on the slide)', 'المسألة الأولى: هات ' + tex`A^2` + ' و ' + tex`A^4` + ' (السلايد سايباها من غير حل)'], [texd`A=\begin{bmatrix}2&1&4\\0&1&2\\1&3&0\end{bmatrix}`, texd`A^2=\begin{bmatrix}4+0+4&2+1+12&8+2+0\\0+0+2&0+1+6&0+2+0\\2+0+0&1+3+0&4+6+0\end{bmatrix}`, texd`=\begin{bmatrix}8&15&10\\2&7&2\\2&4&10\end{bmatrix}`], true)}`),

        page(html`
          ${ex([tex`A^4=A^2A^2` + ': one product, not three', tex`A^4=A^2A^2` + ': ضربة واحدة مش تلاتة'], [texd`A^4=\begin{bmatrix}8&15&10\\2&7&2\\2&4&10\end{bmatrix}\begin{bmatrix}8&15&10\\2&7&2\\2&4&10\end{bmatrix}`, texd`=\begin{bmatrix}114&265&210\\34&87&54\\44&98&128\end{bmatrix}`], true)}
          ${tb('auto 1fr', [[['Row 1', 'الصف 1'], tex`64+30+20` + '<br>' + tex`120+105+40` + '<br>' + tex`80+30+100`], [['Row 2', 'الصف 2'], tex`16+14+4` + '<br>' + tex`30+49+8` + '<br>' + tex`20+14+20`], [['Row 3', 'الصف 3'], tex`16+8+20` + '<br>' + tex`30+28+40` + '<br>' + tex`20+8+100`]])}
          ${hand('Square it, then square the square.', 'ربّع، وبعدين ربّع اللي طلع.')}`),

        page(html`
          ${h2('When is AB = BA?', 'إمتى ' + b('AB = BA') + '؟')}
          ${ex(['Problem 2: ' + tex`A=\begin{bmatrix}1&1\\0&1\end{bmatrix}` + '. Find all B with ' + tex`AB=BA` + '.', 'المسألة التانية: ' + tex`A=\begin{bmatrix}1&1\\0&1\end{bmatrix}` + '. هات كل B فيها ' + tex`AB=BA` + '.'], [['Let ' + tex`B=\begin{bmatrix}x&y\\z&w\end{bmatrix}` + '.', 'افرض ' + tex`B=\begin{bmatrix}x&y\\z&w\end{bmatrix}` + '.'], texd`AB=\begin{bmatrix}x+z&y+w\\z&w\end{bmatrix}`, texd`BA=\begin{bmatrix}x&x+y\\z&z+w\end{bmatrix}`, ['Equal matrices have equal elements:', 'المصفوفتين متساويين يبقى العناصر متساوية:'], [tex`x+z=x` + ' gives ' + tex`z=0`, 'من ' + tex`x+z=x` + ' يبقى ' + tex`z=0`], [tex`y+w=x+y` + ' gives ' + tex`x=w`, 'من ' + tex`y+w=x+y` + ' يبقى ' + tex`x=w`], texd`B=\begin{bmatrix}t&r\\0&t\end{bmatrix},\quad t,r\in\mathbb R`], true)}
          ${S('The other two equations add nothing new.', 'والمعادلتين التانيين مفيهمش جديد.')}`),

        page(fig('la-abba', 'AB against BA', 'الفرق بين AB و BA')),

        page(html`${exam(rq('r-abba', 2, /^LetA=\[1101\]\.Allmatrices/), LEC)}
          <${Dumb} qa=${A ? [['يعني AB عمرها ما بتساوي BA؟', 'لأ، ساعات بتساوي، زي I مع أي مصفوفة مربعة. بس ماتعتمدش عليها.'], ['ينفع A' + tex`^2` + ' لمصفوفة ' + b('2×3') + '؟', 'لأ. عدد الأعمدة 3 مش زي عدد الصفوف 2.']] : [['Is AB never equal to BA?', 'Sometimes it is, like I with any square matrix.'], ['Can I square a 2×3 matrix?', 'No. It has 3 columns but 2 rows.']]} />`),

        page(html`
          ${h1('Rows become columns', 'الصفوف بتبقى أعمدة')}
          ${def('The <b>transpose</b> of an m×n matrix A is the n×m matrix ' + tex`A^T` + ' obtained by <b>interchanging the rows and the columns</b> of A: ' + tex`A^T=[a_{ji}]` + '.', 'الـ <b>transpose</b> لمصفوفة ' + b('m×n') + ' هي المصفوفة ' + tex`A^T` + ' ومقاسها ' + b('n×m') + '، بتيجي لما <b>نبدّل الصفوف والأعمدة</b>: ' + tex`A^T=[a_{ji}]` + '.')}
          ${ex(['Slide examples', 'أمثلة السلايد'], [texd`\begin{bmatrix}3&4\\-2&5\end{bmatrix}^T=\begin{bmatrix}3&-2\\4&5\end{bmatrix}`, texd`\begin{bmatrix}3&-2&5\end{bmatrix}^T=\begin{bmatrix}3\\-2\\5\end{bmatrix}`], true)}
          ${ex(['Rules', 'القواعد'], [texd`(A^T)^T=A`, texd`(A+B)^T=A^T+B^T`, texd`(rA)^T=rA^T`, texd`(AB)^T=B^TA^T`, texd`(ABCD)^T=D^TC^TB^TA^T`], true)}`, t('Transpose', 'الـ transpose')),

        page(fig('la-transpose', 'Every row becomes a column', 'كل صف بيبقى عمود')),

        page(html`
          ${watch('In a product <b>the order turns round</b>: ' + tex`(AB)^T=B^TA^T` + '.', 'في الضرب <b>الترتيب بيتقلب</b>: ' + tex`(AB)^T=B^TA^T` + '.')}
          ${exam(rq('r-tr', 2, /^IfA=\[34−25\],thenAT/), t('The doctors\u2019 questions', 'أسئلة الدكاترة'))}
          ${own('o-tr', 4, /^\(AB\)T=/)}`),

        page(html`
          ${h1('Mirror matrices', 'مصفوفات المراية')}
          ${def('A square matrix is <b>symmetric</b> if ' + tex`A^T=A` + ', that is ' + tex`a_{ij}=a_{ji}` + '.', 'المصفوفة المربعة تبقى <b>symmetric</b> لو ' + tex`A^T=A` + '، يعني ' + tex`a_{ij}=a_{ji}` + '.')}
          ${ex('', [texd`\begin{bmatrix}1&-1&3&4\\-1&8&5&6\\3&5&9&-2\\4&6&-2&0\end{bmatrix}`], true)}
          ${def('It is <b>skew symmetric</b> if ' + tex`A^T=-A` + ', that is ' + tex`a_{ij}=-a_{ji}` + '. Its main diagonal is all <b>0</b>, because ' + tex`a_{ii}=-a_{ii}` + '.', 'وتبقى <b>skew symmetric</b> لو ' + tex`A^T=-A` + '، يعني ' + tex`a_{ij}=-a_{ji}` + '. والقطر كله <b>أصفار</b> لأن ' + tex`a_{ii}=-a_{ii}` + '.')}
          ${ex('', [texd`\begin{bmatrix}0&-1&-3&4\\1&0&5&-6\\3&-5&0&-2\\-4&6&2&0\end{bmatrix}`], true)}`, t('Symmetric and skew', 'symmetric و skew')),

        page(html`
          ${h2('Five results with short proofs', 'خمس نتايج بإثباتات قصيرة')}
          ${ex(['For any n×n matrix, ' + tex`A+A^T` + ' and ' + tex`AA^T` + ' are symmetric', 'لأي مصفوفة مربعة: ' + tex`A+A^T` + ' و ' + tex`AA^T` + ' symmetric'], [texd`(A+A^T)^T=A^T+A=A+A^T`, texd`(AA^T)^T=(A^T)^TA^T=AA^T`], true)}
          ${ex([tex`A-A^T` + ' is skew symmetric', 'الفرق ' + tex`A-A^T` + ' skew symmetric'], [texd`(A-A^T)^T=A^T-A=-(A-A^T)`], true)}
          ${ex(['A and B symmetric: ' + tex`AB+BA` + ' is symmetric', 'لو A و B symmetric: ' + tex`AB+BA` + ' symmetric'], [texd`(AB+BA)^T=B^TA^T+A^TB^T`, texd`=BA+AB=AB+BA`], true)}
          ${ex(['A and B skew: ' + tex`AB+BA` + ' is <b>symmetric</b>, not skew', 'لو A و B skew: ' + tex`AB+BA` + ' برضه <b>symmetric</b> مش skew'], [texd`=(-B)(-A)+(-A)(-B)=BA+AB`], true)}`),

        page(fig('la-symm', 'Make a symmetric or a skew matrix ‡', 'اعمل مصفوفة symmetric أو skew ‡')),

        page(html`${exam(rq('r-sk', 2, /^IfAandBareskewsymmetric/), LEC)}
          ${own('o-sk', 2, /^Whichmatrixisskewsymmetric/)}`),

page(html`
          ${h1('The way back', 'طريق الرجوع')}
          ${def('An n×n matrix A is <b>invertible</b> if there exists an n×n matrix B such that' + texd`AB=BA=I_n` + 'B is called the <b>inverse</b> of A, written ' + tex`A^{-1}` + '.', 'المصفوفة A المربعة تبقى <b>invertible</b> لو فيه مصفوفة B بنفس المقاس بحيث' + texd`AB=BA=I_n` + 'وساعتها B اسمها <b>inverse</b> (المعكوس) وبتتكتب ' + tex`A^{-1}` + '.')}
          ${tb('auto 1fr', [['Singular', ['there is <b>no</b> such B; ' + tex`|A|=0`, '<b>مفيش</b> B كده، و ' + tex`|A|=0`]], ['Nonsingular', ['the inverse exists; ' + tex`|A|\ne0`, 'المعكوس موجود، و ' + tex`|A|\ne0`]]])}
          ${S('For numbers ' + tex`aa^{-1}=1` + ', and dividing by a is multiplying by ' + tex`a^{-1}` + '. For matrices there is <b>no division</b>: we multiply by ' + tex`A^{-1}` + ', and I plays the part of 1.', 'في الأرقام ' + tex`aa^{-1}=1` + '، والقسمة على a هي الضرب في ' + tex`a^{-1}` + '. في المصفوفات <b>مفيش قسمة</b>: بنضرب في ' + tex`A^{-1}` + '، و I بتلعب دور الـ 1.')}
          ${talk('lens', 'The inverse is unique. Two people with two different correct inverses do not exist.', 'المعكوس وحيد. مفيش اتنين معاهم معكوسين مختلفين والاتنين صح.')}`, t('The inverse', 'المعكوس')),

        page(html`
          ${ex(['Rules: if A and B are nonsingular, these are too', 'القواعد: لو A و B nonsingular يبقى دول كمان'], [texd`(A^{-1})^{-1}=A`, texd`(A^T)^{-1}=(A^{-1})^T`, texd`(AB)^{-1}=B^{-1}A^{-1}`, texd`(A^n)^{-1}=(A^{-1})^n`], true)}
          ${S('Again <b>the order turns round</b>. The book: ' + tex`(ABC)^{-1}=C^{-1}B^{-1}A^{-1}` + '. ‡ In the last rule the slide says "A is nonsingular"; it means ' + tex`A^n` + '.', 'برضه <b>الترتيب بيتقلب</b>. وفي الكتاب: ' + tex`(ABC)^{-1}=C^{-1}B^{-1}A^{-1}` + '. ‡ في آخر قاعدة السلايد كاتبة إن A هي الـ nonsingular، والمقصود ' + tex`A^n` + '.')}
          ${own('o-abi', 4, /^IfAandBarenonsingular/)}`),

        page(html`
          ${h1('Method 1: [A | I]', 'الطريقة الأولى: [A | I]')}
          ${ol([['Form the n×2n matrix ' + tex`[A\,|\,I_n]` + '.', 'اكتب المصفوفة ' + tex`[A\,|\,I_n]` + ' ومقاسها ' + b('n×2n') + '.'], ['Transform it to the <b>reduced row echelon form</b>, with row operations on the whole row.', 'حوّلها لـ <b>reduced row echelon form</b> بعمليات على الصف كله.'], ['If you get ' + tex`[I_n\,|\,A^{-1}]` + ', the job is done. If the left part has a <b>zero row</b>, A is <b>singular</b>.', 'لو طلع ' + tex`[I_n\,|\,A^{-1}]` + ' خلصنا. ولو الشمال فيه <b>صف أصفار</b> يبقى A <b>singular</b>.']])}
          ${ex(['Allowed row operations', 'العمليات المسموحة'], [['interchange two rows', 'تبدّل صفين'], ['multiply a row by a number that is not 0', 'تضرب صف في رقم مش صفر'], ['add a multiple of one row to another', 'تجمع مضاعف صف على صف تاني']], true)}
          ${S('<b>Order of work</b>: the 1 of column 1, zeros under it, the 1 of column 2, and so on. Then the zeros above the diagonal.', '<b>ترتيب الشغل</b>: الـ 1 في العمود الأول، أصفار تحته، الـ 1 في العمود التاني وهكذا. وبعدها الأصفار اللي فوق القطر.')}`, t('Inverse by row operations', 'المعكوس بعمليات الصفوف')),

        page(html`
          ${ex(['Lecture example', 'مثال المحاضرة'], [texd`\left[\begin{array}{ccc|ccc}1&0&-2&1&0&0\\2&1&3&0&1&0\\4&2&5&0&0&1\end{array}\right]`])}
          ${ex([tex`R_2-2R_1` + ' and ' + tex`R_3-4R_1`, tex`R_2-2R_1` + ' و ' + tex`R_3-4R_1`], [texd`\left[\begin{array}{ccc|ccc}1&0&-2&1&0&0\\0&1&7&-2&1&0\\0&2&13&-4&0&1\end{array}\right]`], true)}
          ${ex([tex`R_3-2R_2`, tex`R_3-2R_2`], [texd`\left[\begin{array}{ccc|ccc}1&0&-2&1&0&0\\0&1&7&-2&1&0\\0&0&-1&0&-2&1\end{array}\right]`], true)}
          ${ex([tex`-1\cdot R_3`, tex`-1\cdot R_3`], [texd`\left[\begin{array}{ccc|ccc}1&0&-2&1&0&0\\0&1&7&-2&1&0\\0&0&1&0&2&-1\end{array}\right]`], true)}`),

        page(html`
          ${ex([tex`R_1+2R_3` + ' and ' + tex`R_2-7R_3`, tex`R_1+2R_3` + ' و ' + tex`R_2-7R_3`], [texd`\left[\begin{array}{ccc|ccc}1&0&0&1&4&-2\\0&1&0&-2&-13&7\\0&0&1&0&2&-1\end{array}\right]`, texd`A^{-1}=\begin{bmatrix}1&4&-2\\-2&-13&7\\0&2&-1\end{bmatrix}`], true)}
          ${ex(['Check the first row of ' + tex`AA^{-1}`, 'اتأكد من أول صف في ' + tex`AA^{-1}`], [texd`(1)(1)+0+(-2)(0)=1`, texd`(1)(4)+0+(-2)(2)=0`])}
          ${hand('Left side I? Copy the right side.', 'الشمال بقى I؟ انقل اليمين.')}`),

        page(fig('la-inverse', 'From [A | I] to [I | A⁻¹]', 'من [A | I] لحد [I | A⁻¹]')),

        page(html`
          ${ex(['Final 2025/2026, part b (i): find the inverse', 'فاينال ' + b('2025/2026') + ': هات المعكوس'], [texd`\left[\begin{array}{ccc|ccc}1&2&3&1&0&0\\0&1&4&0&1&0\\5&6&0&0&0&1\end{array}\right]`])}
          ${ex([tex`R_3-5R_1`, tex`R_3-5R_1`], [texd`\left[\begin{array}{ccc|ccc}1&2&3&1&0&0\\0&1&4&0&1&0\\0&-4&-15&-5&0&1\end{array}\right]`], true)}
          ${ex([tex`R_1-2R_2` + ' and ' + tex`R_3+4R_2`, tex`R_1-2R_2` + ' و ' + tex`R_3+4R_2`], [texd`\left[\begin{array}{ccc|ccc}1&0&-5&1&-2&0\\0&1&4&0&1&0\\0&0&1&-5&4&1\end{array}\right]`], true)}
          ${ex([tex`R_1+5R_3` + ' and ' + tex`R_2-4R_3`, tex`R_1+5R_3` + ' و ' + tex`R_2-4R_3`], [texd`A^{-1}=\begin{bmatrix}-24&18&5\\20&-15&-4\\-5&4&1\end{bmatrix}`], true)}
          ${S('Check: ' + tex`-24+40-15=1` + '.', 'اتأكد: ' + tex`-24+40-15=1` + '.')}`),

        page(html`
          ${h1('Method 2: the 2×2 rule', 'الطريقة التانية: قاعدة ' + b('2×2'))}
          ${def(texd`\begin{bmatrix}a&b\\c&d\end{bmatrix}^{-1}=\frac{1}{ad-bc}\begin{bmatrix}d&-b\\-c&a\end{bmatrix}`, texd`\begin{bmatrix}a&b\\c&d\end{bmatrix}^{-1}=\frac{1}{ad-bc}\begin{bmatrix}d&-b\\-c&a\end{bmatrix}`)}
          ${ol([['<b>Exchange</b> the two elements of the main diagonal.', '<b>بدّل</b> عنصرين القطر الرئيسي.'], ['<b>Change the signs</b> of the other two.', '<b>غيّر إشارة</b> الاتنين التانيين.'], ['<b>Divide</b> by the determinant. It must not be 0.', '<b>اقسم</b> على المحدد، ولازم مايبقاش صفر.']])}
          ${ex(['Slide example', 'مثال السلايد'], [texd`A=\begin{bmatrix}2&1\\6&4\end{bmatrix},\quad |A|=8-6=2`, texd`A^{-1}=\frac12\begin{bmatrix}4&-1\\-6&2\end{bmatrix}=\begin{bmatrix}2&-0.5\\-3&1\end{bmatrix}`, ['Check:', 'اتأكد:'], texd`\begin{bmatrix}2&1\\6&4\end{bmatrix}\begin{bmatrix}2&-0.5\\-3&1\end{bmatrix}=\begin{bmatrix}1&0\\0&1\end{bmatrix}`], true)}`, t('Inverse 2×2', 'معكوس 2×2')),

        page(fig('la-inv2', 'The 2×2 inverse in four steps', 'معكوس ' + b('2×2') + ' في أربع خطوات')),

        page(html`
          ${ex(['Section', 'السكشن'], [texd`B=\begin{bmatrix}7&2\\-3&1\end{bmatrix},\quad|B|=7-(-6)=13`, texd`B^{-1}=\frac1{13}\begin{bmatrix}1&-2\\3&7\end{bmatrix}`, ['You may leave ' + tex`\frac1{13}\,` + ' outside.', 'عادي تسيب ' + tex`\frac1{13}\,` + ' بره.']], true)}
          ${ex(['Final 2025/2026, b (ii)', 'فاينال ' + b('2025/2026')], [texd`\begin{bmatrix}5&3\\6&4\end{bmatrix}^{-1}=\frac12\begin{bmatrix}4&-3\\-6&5\end{bmatrix}=\begin{bmatrix}2&-1.5\\-3&2.5\end{bmatrix}`], true)}
          ${ex(['Final 2023/2024, b (ii)', 'فاينال ' + b('2023/2024')], [texd`\begin{bmatrix}3&4\\-2&5\end{bmatrix}^{-1}=\frac1{23}\begin{bmatrix}5&-4\\2&3\end{bmatrix}`], true)}
          ${watch('The board names the matrix by columns, a, b then c, d, so its formula shows −c and −b exchanged. The rule is the same.', 'السبورة مسمّية المصفوفة بالأعمدة، فالقانون عندها باين فيه ' + b('−c') + ' و ' + b('−b') + ' مكان بعض. القاعدة هي هي.')}`),

        page(html`${exam(rq('r-22', [4, 2, 2], /^Theinverseofa2×2matrix/, /^TheinverseofA=\[2314\]/, /^IfA=\[2164\],thenA−1/), t('The doctors\u2019 questions', 'أسئلة الدكاترة'))}`),

        page(html`${own('o-22', [2, 2], /^Theinverseof\[3512\]/, /^Whichmatrixissingular/)}
          ${hand('Determinant 1? Then nothing to divide.', 'المحدد 1؟ يبقى مفيش قسمة.')}`),

        page(html`
          ${h2('Method 3: the adjugate (book)', 'الطريقة التالتة: الـ adjugate (الكتاب)')}
          ${def('The <b>adjugate matrix</b>: replace each element by its cofactor ' + tex`A_{ij}` + ', then <b>transpose</b> the result.' + texd`A^{-1}=\frac{\mathrm{adj}\,A}{|A|},\qquad|A|\ne0`, 'الـ <b>adjugate matrix</b>: حط مكان كل عنصر الـ cofactor بتاعه ' + tex`A_{ij}` + '، وبعدها اعمل <b>transpose</b>.' + texd`A^{-1}=\frac{\mathrm{adj}\,A}{|A|},\qquad|A|\ne0`)}
          ${ex(['Cofactor (Lecture 5)', 'الـ cofactor (محاضرة 5)'], [texd`A_{ij}=(-1)^{i+j}M_{ij},\quad\begin{bmatrix}+&-&+\\-&+&-\\+&-&+\end{bmatrix}`], true)}
          ${ex(['Book example, row 1', 'مثال الكتاب، الصف 1'], [texd`A=\begin{bmatrix}3&1&2\\5&-4&1\\-1&2&1\end{bmatrix}`, texd`A_{11}=\begin{vmatrix}-4&1\\2&1\end{vmatrix}=-6,\,A_{12}=-\begin{vmatrix}5&1\\-1&1\end{vmatrix}=-6`, texd`A_{13}=\begin{vmatrix}5&-4\\-1&2\end{vmatrix}=6`], true)}`, t('Book: the adjugate', 'الكتاب: الـ adjugate')),

        page(html`
          ${ex(['Row 2', 'الصف 2'], [texd`A_{21}=-\begin{vmatrix}1&2\\2&1\end{vmatrix}=3,\ \ A_{22}=\begin{vmatrix}3&2\\-1&1\end{vmatrix}=5`, texd`A_{23}=-\begin{vmatrix}3&1\\-1&2\end{vmatrix}=-7`], true)}
          ${ex(['Row 3', 'الصف 3'], [texd`A_{31}=\begin{vmatrix}1&2\\-4&1\end{vmatrix}=9,\ \ A_{32}=-\begin{vmatrix}3&2\\5&1\end{vmatrix}=7`, texd`A_{33}=\begin{vmatrix}3&1\\5&-4\end{vmatrix}=-17`], true)}
          ${ex(['Each row of cofactors becomes a column', 'كل صف cofactors بيبقى عمود'], [texd`\mathrm{adj}\,A=\begin{bmatrix}-6&3&9\\-6&5&7\\6&-7&-17\end{bmatrix}`, texd`|A|=3(-6)+1(-6)+2(6)=-12`], true)}`),

        page(html`
          ${ex(['The inverse', 'المعكوس'], [texd`A^{-1}=-\frac1{12}\begin{bmatrix}-6&3&9\\-6&5&7\\6&-7&-17\end{bmatrix}`, texd`\approx\begin{bmatrix}0.5&-0.25&-0.75\\0.5&-0.42&-0.58\\-0.5&0.58&1.42\end{bmatrix}`], true)}
          ${S('‡ The book prints 17 for the last cofactor. It is ' + tex`-12-5=-17` + ', and the book\u2019s own inverse, 1.42, agrees with −17.', '‡ الكتاب طابع آخر cofactor 17. والصح ' + tex`-12-5=-17` + '، والـ 1.42 اللي في معكوس الكتاب نفسه ماشية مع ' + b('−17') + '.')}
          <${Box} kind="exam" title=${t('Which method in the exam?', 'أنهي طريقة في الامتحان؟')}><${P}>${X('If the question does not name one, both are right for a 3×3. The slides teach ' + tex`[A|I]` + '. The adjugate has more small determinants but no fractions until the end.', 'لو السؤال ماحددش، الاتنين صح مع ' + b('3×3') + '. السلايدز بتشرح ' + tex`[A|I]` + '. والـ adjugate فيها محددات صغيرة أكتر بس من غير كسور لحد الآخر.')}</${P}></${Box}>`),

        page(fig('la-adj', 'Every cofactor finds its place', 'كل cofactor بيروح مكانه')),

        page(html`
          ${h2('Final 2023/2024, part b (i)', 'فاينال ' + b('2023/2024') + '، الجزء b')}
          ${ex(['Find the inverse', 'هات المعكوس'], [texd`A=\begin{bmatrix}7&2&1\\0&3&-1\\-3&4&-2\end{bmatrix}`, texd`|A|=7(-6+4)-2(0-3)+1(0+9)`, texd`=-14+6+9=1\ne0`], true)}
          ${tb('auto 1fr', [[['Cofactors', 'الـ cofactors'], ['', '']], [['Row 1', 'الصف 1'], tex`-2,\ \ 3,\ \ 9`], [['Row 2', 'الصف 2'], tex`8,\ \ -11,\ \ -34`], [['Row 3', 'الصف 3'], tex`-5,\ \ 7,\ \ 21`]], true)}
          ${ex(['Transpose them and divide by 1', 'اعمل transpose واقسم على 1'], [texd`A^{-1}=\begin{bmatrix}-2&8&-5\\3&-11&7\\9&-34&21\end{bmatrix}`], true)}
          ${S('Check: row 1 of A times column 1: ' + tex`-14+6+9=1` + '. Times column 2: ' + tex`56-22-34=0` + '.', 'اتأكد: الصف 1 في العمود 1: ' + tex`-14+6+9=1` + '. وفي العمود 2: ' + tex`56-22-34=0` + '.')}`),

page(html`
          ${h1('Three finals, solved', 'تلات فاينالات محلولة')}
          ${ex(['Final 2022/2023 (12 marks)', 'فاينال ' + b('2022/2023') + ' (12 درجة)'], [texd`A=\begin{bmatrix}2&4\\3&5\end{bmatrix},\quad B=\begin{bmatrix}4&3\\1&4\end{bmatrix}`, texd`2A+4B=\begin{bmatrix}4&8\\6&10\end{bmatrix}+\begin{bmatrix}16&12\\4&16\end{bmatrix}=\begin{bmatrix}20&20\\10&26\end{bmatrix}`, texd`5A-B=\begin{bmatrix}10&20\\15&25\end{bmatrix}-\begin{bmatrix}4&3\\1&4\end{bmatrix}=\begin{bmatrix}6&17\\14&21\end{bmatrix}`, texd`AB=\begin{bmatrix}8+4&6+16\\12+5&9+20\end{bmatrix}=\begin{bmatrix}12&22\\17&29\end{bmatrix}`, texd`A^{-1}=\frac{1}{-2}\begin{bmatrix}5&-4\\-3&2\end{bmatrix}=\begin{bmatrix}-2.5&2\\1.5&-1\end{bmatrix}`], true)}
          ${S('Check: ' + tex`2(-2.5)+4(1.5)=1` + '.', 'اتأكد: ' + tex`2(-2.5)+4(1.5)=1` + '.')}`, t('Written questions of the finals', 'أسئلة الفاينال المقالية')),

        page(html`
          ${ex(['Final 2023/2024, a (15 marks)', 'فاينال ' + b('2023/2024') + ' (15 درجة)'], [['with A and B of Example 2 (AB is there)', 'بنفس A و B بتوع المثال التاني (و AB محلولة هناك)'], texd`2A+4B=\begin{bmatrix}-2&6&4\\2&8&4\\0&-4&6\end{bmatrix}+\begin{bmatrix}-8&16&4\\12&8&-4\\12&0&8\end{bmatrix}`, texd`=\begin{bmatrix}-10&22&8\\14&16&0\\12&-4&14\end{bmatrix}`, texd`5A-B=\begin{bmatrix}-5&15&10\\5&20&10\\0&-10&15\end{bmatrix}-\begin{bmatrix}-2&4&1\\3&2&-1\\3&0&2\end{bmatrix}`, texd`=\begin{bmatrix}-3&11&9\\2&18&11\\-3&-10&13\end{bmatrix}`], true)}
          ${hand('Write 2A and 4B first. Marks live there.', 'اكتب 2A و 4B الأول. الدرجات هناك.')}`),

        page(html`
          ${ex(['Final 2025/2026, a (10 marks)', 'فاينال ' + b('2025/2026') + ' (10 درجات)'], [texd`A=\begin{bmatrix}2&1&3\\4&2&1\\3&1&2\end{bmatrix},\ B=\begin{bmatrix}1&3&2\\2&1&4\\3&0&2\end{bmatrix}`, texd`2A+B=\begin{bmatrix}4&2&6\\8&4&2\\6&2&4\end{bmatrix}+B=\begin{bmatrix}5&5&8\\10&5&6\\9&2&6\end{bmatrix}`, texd`A-5B=A-\begin{bmatrix}5&15&10\\10&5&20\\15&0&10\end{bmatrix}`, texd`=\begin{bmatrix}-3&-14&-7\\-6&-3&-19\\-12&1&-8\end{bmatrix}`, texd`AB=\begin{bmatrix}4+0+9&6+1+0&4+4+6\\4+4+3&12+2+0&8+8+2\\3+2+6&9+1+0&6+4+4\end{bmatrix}`, texd`=\begin{bmatrix}13&7&14\\11&14&18\\11&10&14\end{bmatrix}`], true)}`),

        page(html`
          ${ex([tex`A^{-1}` + ': ' + tex`\frac12R_1` + ', then ' + tex`R_2-4R_1` + ', ' + tex`R_3-3R_1`, 'المعكوس: ' + tex`\frac12R_1` + ' وبعدها ' + tex`R_2-4R_1` + ' و ' + tex`R_3-3R_1`], [texd`\left[\begin{array}{ccc|ccc}1&\frac12&\frac32&\frac12&0&0\\0&0&-5&-2&1&0\\0&-\frac12&-\frac52&-\frac32&0&1\end{array}\right]`], true)}
          ${ex(['Exchange ' + tex`R_2,R_3` + ', then ' + tex`-2R_2` + ' and ' + tex`-\frac15R_3`, 'بدّل ' + tex`R_2,R_3` + ' وبعدها ' + tex`-2R_2` + ' و ' + tex`-\frac15R_3`], [texd`\left[\begin{array}{ccc|ccc}1&\frac12&\frac32&\frac12&0&0\\0&1&5&3&0&-2\\0&0&1&\frac25&-\frac15&0\end{array}\right]`], true)}
          ${ex([tex`R_2-5R_3` + ', ' + tex`R_1-\frac32R_3` + ', ' + tex`R_1-\frac12R_2`, tex`R_2-5R_3` + ' و ' + tex`R_1-\frac32R_3` + ' و ' + tex`R_1-\frac12R_2`], [texd`A^{-1}=\begin{bmatrix}-\frac35&-\frac15&1\\1&1&-2\\\frac25&-\frac15&0\end{bmatrix}`], true)}
          ${S(tex`|A|=6-5-6=-5\ne0` + ', so the inverse exists.', 'المحدد ' + tex`|A|=6-5-6=-5\ne0` + '، يبقى المعكوس موجود.')}`),

        page(html`
          ${h1('Solve a system with one product', 'حل نظام بضربة واحدة')}
          ${def('If ' + tex`AX=B` + ' has <b>n equations in n unknowns</b> and A is <b>nonsingular</b>, the system has a <b>unique solution</b>' + texd`X=A^{-1}B`, 'لو ' + tex`AX=B` + ' فيه <b>n معادلة في n مجهول</b> و A <b>nonsingular</b>، يبقى فيه <b>حل وحيد</b>' + texd`X=A^{-1}B`)}
          ${ex(['Why: multiply on the left', 'ليه: اضرب من الشمال'], [texd`A^{-1}(AX)=A^{-1}B`, texd`(A^{-1}A)X=IX=A^{-1}B`], true)}
          ${watch(tex`BA^{-1}` + ' is <b>wrong</b> here. For ' + tex`YA=C` + ' multiply on the right: ' + tex`Y=CA^{-1}` + '.', 'هنا ' + tex`BA^{-1}` + ' <b>غلط</b>. أما لو ' + tex`YA=C` + ' فاضرب من اليمين: ' + tex`Y=CA^{-1}` + '.')}`, t('X = A⁻¹B', 'الحل بالمعكوس')),

        page(html`
          ${ex(['Slide example: the inverse is ready from before', 'مثال السلايد: المعكوس جاهز من قبل كده'], [texd`A=\begin{bmatrix}1&0&-2\\2&1&3\\4&2&5\end{bmatrix},\quad B=\begin{bmatrix}-3\\7\\12\end{bmatrix}`, texd`X=\begin{bmatrix}1&4&-2\\-2&-13&7\\0&2&-1\end{bmatrix}\begin{bmatrix}-3\\7\\12\end{bmatrix}`, texd`=\begin{bmatrix}-3+28-24\\6-91+84\\0+14-12\end{bmatrix}=\begin{bmatrix}1\\-1\\2\end{bmatrix}`], true)}`),

        page(html`${exam(rq('r-inv', [2, 4, 4], /^FindtheinverseofA=\[10−2/, /^IfAisinvertible,then/, /^IfAX=B,thenX=/), t('The doctors\u2019 questions', 'أسئلة الدكاترة'))}`),

        page(html`
          ${ex(['Book: a circuit with two nodes and two meshes', 'الكتاب: دايرة فيها two nodes و two meshes'], [texd`i_1+i_2+i_3=0`, texd`3i_1+i_2+2i_3=2`, texd`2i_1+2i_2+i_3=6`, texd`A^{-1}=\frac12\begin{bmatrix}-3&1&1\\1&-1&1\\4&0&-2\end{bmatrix}`, texd`X=\frac12\begin{bmatrix}-3&1&1\\1&-1&1\\4&0&-2\end{bmatrix}\begin{bmatrix}0\\2\\6\end{bmatrix}=\begin{bmatrix}4\\2\\-6\end{bmatrix}`], true)}
          ${ex(['Check', 'اتأكد'], [texd`4+2-6=0`, texd`3(4)+2+2(-6)=2`, texd`2(4)+2(2)-6=6`])}
          ${talk('elec', 'Minus 6? So I flow the other way.', 'طلعت ' + b('−6') + '؟ يبقى أنا ماشي بالعكس.')}`),

        page(html`
          ${h2('Example with ' + tex`A^T`, 'مثال فيه ' + tex`A^T`)}
          ${ex('', [texd`A=\begin{bmatrix}1&1&0\\1&0&0\\1&2&1\end{bmatrix},\quad B=\begin{bmatrix}2&3\\1&0\\0&2\end{bmatrix}`, texd`A^{-1}=\begin{bmatrix}0&1&0\\1&-1&0\\-2&1&1\end{bmatrix}`])}
          ${ex(['Part i', 'الجزء الأول'], [texd`(A^2)^{-1}=(A^{-1})^2=\begin{bmatrix}1&-1&0\\-1&2&0\\-1&-2&1\end{bmatrix}`], true)}
          ${ex(['Part ii: ' + tex`A^TX=B`, 'الجزء التاني: ' + tex`A^TX=B`], [texd`X=(A^T)^{-1}B=(A^{-1})^TB`, texd`=\begin{bmatrix}0&1&-2\\1&-1&1\\0&0&1\end{bmatrix}\begin{bmatrix}2&3\\1&0\\0&2\end{bmatrix}=\begin{bmatrix}1&-4\\1&5\\0&2\end{bmatrix}`], true)}`),

        page(html`
          ${ex(['Part iii: ' + tex`YA=B^T`, 'الجزء التالت: ' + tex`YA=B^T`], [texd`Y=B^TA^{-1}`, texd`=\begin{bmatrix}2&1&0\\3&0&2\end{bmatrix}\begin{bmatrix}0&1&0\\1&-1&0\\-2&1&1\end{bmatrix}`, texd`=\begin{bmatrix}1&1&0\\-4&5&2\end{bmatrix}`], true)}
          ${S('Y is the <b>transpose</b> of X, because (iii) is the transpose of (ii).', 'هنا Y هي الـ <b>transpose</b> بتاعة X، لأن المعادلة التالتة هي transpose التانية.')}
          ${pencil('From which side do you multiply?', 'هتضرب من أنهي ناحية؟', html`<${Sort} id="s-lr" bins=${[['L', t('left', 'شمال')], ['R', t('right', 'يمين')]]} items=${[[tex`YA=C`, 1], [tex`A^TX=B`, 0], [tex`YA=B^T`, 1]]} />`)}`),

        page(html`
          ${h1('All constants 0', 'كل الثوابت أصفار')}
          ${def(tex`AX=O` + ' is called <b>homogeneous</b>. ' + tex`X=O` + ' always solves it: the <b>trivial solution</b>.', 'النظام ' + tex`AX=O` + ' اسمه <b>homogeneous</b>. و ' + tex`X=O` + ' دايمًا حل ليه: الـ <b>trivial solution</b>.')}
          ${tb('auto 1fr', [[['A nonsingular', 'لو A nonsingular'], ['<b>only</b> the trivial solution', 'الـ trivial solution <b>بس</b>']], [['A singular', 'لو A singular'], ['a <b>nontrivial</b> solution, infinitely many solutions', 'فيه <b>nontrivial</b> solution، حلول لا نهائية']]])}
          ${ex(['Example (i): is A nonsingular?', 'مثال: هل A nonsingular؟'], [texd`\left[\begin{array}{ccc|ccc}1&2&1&1&0&0\\1&3&0&0&1&0\\1&1&2&0&0&1\end{array}\right]`, [tex`R_2-R_1` + ', ' + tex`R_3-R_1` + ', then ' + tex`R_1-2R_2` + ', ' + tex`R_3+R_2` + ':', 'العمليات: ' + tex`R_2-R_1` + ' و ' + tex`R_3-R_1` + ' وبعدها ' + tex`R_1-2R_2` + ' و ' + tex`R_3+R_2` + ':'], texd`\left[\begin{array}{ccc|ccc}1&0&3&3&-2&0\\0&1&-1&-1&1&0\\0&0&0&-2&1&1\end{array}\right]`, ['A zero row on the left: <b>A is singular</b>.', 'صف أصفار في الشمال: <b>A singular</b>.']], true)}`, t('AX = O', 'النظام AX = O')),

        page(html`
          ${ex(['Example (ii): solve ' + tex`AX=O`, 'الجزء التاني: حل ' + tex`AX=O`], [texd`\left[\begin{array}{ccc|c}1&0&3&0\\0&1&-1&0\\0&0&0&0\end{array}\right]`, texd`x+3z=0,\quad y-z=0`, ['Put ' + tex`z=t` + ': ' + tex`x=-3t` + ' and ' + tex`y=t` + '.', 'حط ' + tex`z=t` + ': يبقى ' + tex`x=-3t` + ' و ' + tex`y=t` + '.'], texd`X=\begin{bmatrix}-3t\\t\\t\end{bmatrix},\quad t\in\mathbb R`, ['Check: ' + tex`-3t+2t+t=0` + '. Quick test: ' + tex`|A|=6-4-2=0` + '.', 'اتأكد: ' + tex`-3t+2t+t=0` + '. واختبار سريع: ' + tex`|A|=6-4-2=0` + '.']], true)}`),

        page(html`${exam(rq('r-hom', [4, 4], /^AisnonsingularwithA−1/, /^ThesolutionsetofAX=O/), LEC)}`),

        page(html`
          ${h1('Book: cutting a big matrix', 'الكتاب: تقطيع مصفوفة كبيرة')}
          ${def('<b>Sub-matrix</b>: what remains after deleting some rows and some columns. <b>Partitioning</b>: broken lines cut a matrix into sub-matrices.', 'الـ <b>sub-matrix</b>: اللي يفضل بعد ما تشيل صفوف وأعمدة. والـ <b>partitioning</b>: خطوط متقطعة بتقسم المصفوفة لـ sub-matrices.')}
          ${ex(['4×4 without row 3 and columns 2, 4', 'مصفوفة ' + b('4×4') + ' من غير صف 3 وعمود 2 و 4'], [texd`\begin{bmatrix}z_{11}&z_{13}\\z_{21}&z_{23}\\z_{41}&z_{43}\end{bmatrix}`])}
          ${ex(['The same rule, row into column', 'نفس القاعدة، صف في عمود'], [texd`\begin{bmatrix}A_1\\A_2\end{bmatrix}\begin{bmatrix}B_1&B_2\end{bmatrix}=\begin{bmatrix}A_1B_1&A_1B_2\\A_2B_1&A_2B_2\end{bmatrix}`], true)}
          ${ex(['A transform: ' + tex`I=CI^{\prime}` + ' and ' + tex`V=CV^{\prime}` + ' turn ' + tex`ZI=V` + ' into', 'الـ transform: لو ' + tex`I=CI^{\prime}` + ' و ' + tex`V=CV^{\prime}` + ' المعادلة ' + tex`ZI=V` + ' بتبقى'], [texd`C^{-1}ZC\,I^{\prime}=V^{\prime}`, texd`I^{\prime}=C^{-1}Z^{-1}C\,V^{\prime}`], true)}`, t('Book: parts and exercises', 'الكتاب: التقسيم والتمارين')),

        page(html`
          ${ex(['Use: only some unknowns are of interest', 'الفايدة: لما تكون مهتم ببعض المجاهيل بس'], [texd`z_aI_1+z_bI_2=V_1`, texd`z_cI_1+z_dI_2=V_2`, ['From the second:', 'من التانية:'], texd`I_2=z_d^{-1}V_2-z_d^{-1}z_cI_1`, ['Put it in the first:', 'عوّض في الأولى:'], texd`(z_a-z_bz_d^{-1}z_c)I_1=V_1-z_bz_d^{-1}V_2`, ['With ' + tex`z_1=z_a-z_bz_d^{-1}z_c` + ':', 'لو سمينا ' + tex`z_1=z_a-z_bz_d^{-1}z_c` + ':'], texd`I_1=z_1^{-1}(V_1-z_bz_d^{-1}V_2)`], true)}
          ${S(tex`I_1` + ' and ' + tex`I_2` + ' are columns of currents. It breaks a large product into smaller, more manageable portions.', 'هنا ' + tex`I_1` + ' و ' + tex`I_2` + ' أعمدة تيارات. والتقسيم بيخلّي الضرب الكبير حتت أصغر وأسهل.')}
          ${watch(tex`z_d^{-1}` + ' stays on the <b>left</b> of ' + tex`V_2` + '. The order never changes.', 'الـ ' + tex`z_d^{-1}` + ' بتفضل على <b>شمال</b> ' + tex`V_2` + '. الترتيب مابيتغيرش.')}`),

        page(html`
          ${h2('Book exercises: AB and BA', 'تمارين الكتاب: AB و BA')}
          ${tb('auto 1fr', [['c', tex`\begin{bmatrix}2&8\\0&11\end{bmatrix}\begin{bmatrix}3&2\\-1&2\end{bmatrix}=\begin{bmatrix}-2&20\\-11&22\end{bmatrix}` + '<br>' + tex`\begin{bmatrix}3&2\\-1&2\end{bmatrix}\begin{bmatrix}2&8\\0&11\end{bmatrix}=\begin{bmatrix}6&46\\-2&14\end{bmatrix}`], ['d', tex`\begin{bmatrix}4&8\\-2&0\end{bmatrix}\begin{bmatrix}1&-3\\5&-2\end{bmatrix}=\begin{bmatrix}44&-28\\-2&6\end{bmatrix}` + '<br>' + tex`\begin{bmatrix}1&-3\\5&-2\end{bmatrix}\begin{bmatrix}4&8\\-2&0\end{bmatrix}=\begin{bmatrix}10&8\\24&40\end{bmatrix}`]])}
          ${ex(['Exercise h', 'تمرين h'], [texd`A=\begin{bmatrix}1&5\\-1&2\\0&-3\end{bmatrix},\ B=\begin{bmatrix}-1&-4&-1\\1&-2&0\end{bmatrix}`, texd`AB=\begin{bmatrix}4&-14&-1\\3&0&1\\-3&6&0\end{bmatrix},\ BA=\begin{bmatrix}3&-10\\3&1\end{bmatrix}`], true)}
          ${S('The rest of the exercises are in the notes, in the Q&A.', 'باقي التمارين محلولة في الشرح، في الـ Q&A.')}`),

        page(html`
          ${h2('Book: solve the system', 'الكتاب: حل النظام')}
          ${tb('auto 1.6fr 1fr', [['', ['System', 'النظام'], '(x, y, z)'], ['a', tex`x+2y=5` + '<br>' + tex`y-3z=5` + '<br>' + tex`3x-z=4`, '(1, 2, −1)'], ['b', tex`x+y=13` + '<br>' + tex`y-z=5` + '<br>' + tex`x-z=2`, '(5, 8, 3)'], ['c', tex`4x+3y=4` + '<br>' + tex`2x+2y-2z=0` + '<br>' + tex`5x+3y+z=-2`, '(−11, 16, 5)'], ['d', tex`x-2y-3z=0` + '<br>' + tex`3x+2y-z=0` + '<br>' + tex`3y+z=0`, '(0, 0, 0)'], ['e', tex`6x-2z=8` + '<br>' + tex`x+2y=5` + '<br>' + tex`-y+3z=-5`, '(1, 2, −1)'], ['f', tex`2x-y+z=0` + '<br>' + tex`x+2y-2z=0` + '<br>' + tex`3x+y-z=0`, '(0, t, t)']], true)}`),

        page(html`
          ${tb('auto 1.6fr 1fr', [['', ['System', 'النظام'], '(x, y, z)'], ['g', tex`-x+3y=-72` + '<br>' + tex`3x+4y-4z=-4` + '<br>' + tex`-20x-12y+5z=-50`, '(12, −20, −10)'], ['h', tex`16x+16y+17z=10` + '<br>' + tex`-14x+17y-3z=75` + '<br>' + tex`-5x-11y-18z=43`, '(2, 5, −6)'], ['i', tex`x+2y-z=1` + '<br>' + tex`2x+3y+z=2` + '<br>' + tex`x+3y-2z=1`, '(1, 0, 0)'], ['j', tex`x+y+2z=4` + '<br>' + tex`x-2y+z=0` + '<br>' + tex`x-5y=-4`, tex`\left(\frac{8-5t}{3},\frac{4-t}{3},t\right)`], ['k', tex`x+2y+3z=14` + '<br>' + tex`3x+2y+z=10` + '<br>' + tex`3x+y+2z=11`, '(1, 2, 3)'], ['l', tex`x+y+z=4` + '<br>' + tex`x+2y+4z=12` + '<br>' + tex`2x-3y-z=4`, '(2, −1, 3)']], true)}
          ${S('In f and j the coefficient matrix is <b>singular</b>: infinitely many solutions, with ' + tex`z=t` + '.', 'في f و j مصفوفة المعاملات <b>singular</b>: حلول لا نهائية، و ' + tex`z=t` + '.')}`),

        page(html`
          <${Interview} title=${t('Tonight: the identity matrix', 'الليلة: الـ identity matrix')} sub=${t('Our own interview.', 'حوار من عندنا.')} lines=${(A ? [
            ['المذيع', 'بيقولوا إنك مابتعمليش حاجة.'], ['I', 'صح. ' + tex`AI=A` + '. وده بالظبط شغلي.'], ['المذيع', 'طب ليه مشهورة؟'], ['I', 'لأن كل معكوس بيدوّر عليّا: ' + tex`AA^{-1}=I` + '.'], ['المذيع', 'وكلهم بيوصلوا؟'], ['I', 'لأ. اللي محدده صفر عمره ما يوصل، وبيطلعله صف أصفار.'], ['المذيع', 'نصيحة للطلبة؟'], ['I', 'اضربوا A في المعكوس. لو ماشوفتونيش يبقى فيه غلطة.']
          ] : [
            ['Host', 'People say you do nothing.'], ['I', 'Right: ' + tex`AI=A` + '. That is exactly my job.'], ['Host', 'So why are you famous?'], ['I', 'Every inverse is looking for me: ' + tex`AA^{-1}=I` + '.'], ['Host', 'Do they all arrive?'], ['I', 'No. A matrix with determinant 0 never does. It meets a zero row.'], ['Host', 'Advice for the students?'], ['I', 'Multiply A by your inverse. If you do not see me, look for the mistake.']
          ])} />`, t('Interview', 'مقابلة')),

        page(html`
          <${Bullets} items=${(A ? [
            'العنصر ' + tex`a_{ij}` + ': الصف الأول وبعده العمود.', 'الجمع والطرح لنفس المقاس <b>بس</b>. غير كده: can not do.', 'الرقم بره المصفوفة بيتضرب في <b>كل</b> العناصر.', 'الضرب <b>صف في عمود</b>، وأعمدة A لازم تبقى زي صفوف B.', 'في العموم ' + tex`AB\ne BA` + '.', 'الترتيب بيتقلب: ' + tex`(AB)^T=B^TA^T` + ' و ' + tex`(AB)^{-1}=B^{-1}A^{-1}` + '.', 'الـ symmetric: ' + tex`A^T=A` + '. والـ skew: ' + tex`A^T=-A` + ' والقطر أصفار.', 'المعكوس موجود لو ' + tex`|A|\ne0` + '. لمصفوفة ' + b('2×2') + ': بدّل، غيّر الإشارة، اقسم.', 'لمصفوفة ' + b('3×3') + ': من ' + tex`[A|I]` + ' لحد ' + tex`[I|A^{-1}]` + '، أو الـ adjugate.', 'الحل ' + tex`X=A^{-1}B` + '، والمعكوس على <b>الشمال</b>.'
          ] : [
            tex`a_{ij}` + ': first the row, then the column.', 'Add and subtract <b>only</b> matrices of the same size. Otherwise: can not do.', 'A number outside multiplies <b>every</b> element.', 'Product: <b>row times column</b>. Columns of A = rows of B.', 'In general ' + tex`AB\ne BA` + '.', 'The order turns round: ' + tex`(AB)^T=B^TA^T` + ' and ' + tex`(AB)^{-1}=B^{-1}A^{-1}` + '.', 'Symmetric: ' + tex`A^T=A` + '. Skew: ' + tex`A^T=-A` + ', with a diagonal of 0.', 'The inverse exists if ' + tex`|A|\ne0` + '. For 2×2: exchange, change signs, divide.', 'For 3×3: from ' + tex`[A|I]` + ' to ' + tex`[I|A^{-1}]` + ', or the adjugate.', tex`X=A^{-1}B` + ', with the inverse on the <b>left</b>.'
          ])} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            ${h1('You can multiply, and go back', 'بقيت تضرب وترجع كمان')}
            <${P}>${t('Three written finals solved. Now test yourself.', 'تلات فاينالات مقالي اتحلوا. اختبر نفسك بقى.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [8], t: Date.now() } }}>${t('Take the Lecture 8 quiz', 'حل كويز المحاضرة 8')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 8, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 8, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
