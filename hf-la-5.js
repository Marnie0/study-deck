// Head First chapter for Linear Algebra Lecture 5 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Determinants: 2×2, the first row, the diagonal rule, minors and cofactors, the properties, triangular form, the lecture's five examples, all of Sheet 6, equations given by a determinant.
// Every fact, example and number comes from the lecture's notes; analogies marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.la = H.chapters.la || {};
  const { html, T } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-la5')) {
    const s = document.createElement('style'); s.id = 'hf-css-la5';
    s.textContent = `
.hfb .hfp math.tml-display{ margin:.22em 0; overflow:hidden; } .hfb .hfp .mw-d{ margin:.2em 0; line-height:1.9; }
.hfb .hfp .hf-la5-ex math:has(mfrac):not(.tml-display):not(.mw-d math), .hfb .hfp .hf-p math:has(mfrac):not(.tml-display):not(.mw-d math), .hfb .hfp .hf-la5-tb math:has(mfrac):not(:has(mtable)){ font-size:1.22em; }
.hfb .hf-la5-ex{ border:1.6px solid var(--hf-line); border-radius:8px; padding:6px 10px 5px; background:var(--paper); }
.hfb .hf-la5-ex.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 26%, transparent); }
.hfb .hf-la5-ex > b.t{ display:block; font:800 13.5px/1.25 var(--body); color:var(--hf-k); margin-bottom:2px; }
.hfb .hf-la5-ex > p{ margin:0; font-size:14px; line-height:1.4; color:var(--ink); } .hf-ar .hf-la5-ex > p, .hf-ar .hf-la5-ex > b.t{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-la5-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-la5-tb > span{ padding:4px 8px; font-size:13.8px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; display:flex; align-items:center; }
.hfb .hf-la5-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-la5-tb > span.k{ background:var(--hf-grey); font-weight:600; }
.hf-ar .hf-la5-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-la5-ol{ display:grid; gap:4px; margin:0; padding:0; list-style:none; counter-reset:lac; }
.hfb .hf-la5-ol li{ position:relative; padding-left:26px; font-size:14px; line-height:1.38; color:var(--ink); counter-increment:lac; }
.hfb .hf-la5-ol li::before{ content:counter(lac); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-la5-ol li{ padding-left:0; padding-right:26px; line-height:1.55; font-family:"IBM Plex Sans Arabic", var(--body); } .hf-ar .hf-la5-ol li::before{ left:auto; right:0; top:2px; }
.hfb .hf-la5-rp{ display:grid; gap:5px; direction:ltr; }
.hfb .hf-la5-rp .q{ margin:0; font:600 13.8px/1.35 var(--body); color:var(--ink); } .hfb .hf-la5-rp .q small{ font:600 12.5px/1 var(--body); color:var(--graphite); }
.hfb .hf-la5-rp .os{ display:grid; gap:4px; margin-top:3px; }
.hfb .hf-la5-rp .tf{ display:grid; grid-template-columns:minmax(0,1fr) 112px; gap:8px; align-items:center; } .hfb .hf-la5-rp .tf .os{ margin:0; }
.hfb .hf-la5-rp .os button{ font:600 13.5px/1.2 var(--body); min-height:32px; padding:3px 4px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:center; }
.hfb .hf-la5-rp .os button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); } .hfb .hf-la5-rp .os button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 11%, var(--paper)); }
.hfb .hf-la5-rp .w{ margin:0; min-height:50px; border-left:3px solid var(--hf-k); padding-left:9px; font-size:13.5px; line-height:1.36; color:var(--ink); }
.hf-ar .hf-la5-rp .w[dir=rtl]{ border-left:0; padding-left:0; border-right:3px solid var(--hf-k); padding-right:9px; font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
`;
    document.head.appendChild(s);
  }

  const strip = s => String(s).replace(/<[^>]+>/g, '');
  const noref = s => String(s).replace(/\s*\(L\d[^()]*\)\s*$/, '');
  const Ex = ({ t, k, lines }) => html`<div className=${'hf-la5-ex hf-in' + (k ? ' k' : '')}>${t && html`<b className="t">${T(t)}</b>`}${lines.map((x, i) => html`<p key=${i}>${T(x)}</p>`)}</div>`;
  const TB = ({ cols, rows, head }) => html`<div className="hf-la5-tb hf-in" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
  const OL = ({ items }) => html`<ol className="hf-la5-ol hf-in">${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
  const shortSrc = s => strip(s).replace(/^Exam /, '').replace(/, Exam /g, ', ');
  // several short questions on one page: every one is answered on its own, and the reason of the last tap is shown below
  function Rapid({ id, qs, cols = 4 }) {
    const ar = useAr(), [p, setP] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null);
    const why = last == null ? null : ar && qs[last][1] ? qs[last][1][p[last]] : qs[last][0].o[p[last]][1];
    return html`<div className="hf-la5-rp hf-in">${qs.map(([q], i) => html`<div key=${i} className=${q.o.length === 2 ? 'tf' : ''}><p className="q">${T((i + 1) + '. ' + q.q)} <small>${!q.src ? '' : shortSrc(q.src)}</small></p>
        <div className="os" style=${{ gridTemplateColumns: `repeat(${q.o.length === 2 ? 2 : [].concat(cols)[i] || [].concat(cols)[0]}, minmax(0,1fr))` }}>${q.o.map((o, j) => html`<button key=${j} className=${p[i] == null ? '' : j === q.a ? 'ok' : j === p[i] ? 'no' : ''} aria-pressed=${String(p[i] === j)} onClick=${() => { if (p[i] == null) setP(Object.assign({}, p, { [i]: j })); setLast(i); }}>${T(o[0])}</button>`)}</div></div>`)}
      <p className="w" dir=${ar ? 'rtl' : 'ltr'}>${why ? T((ar ? 'سؤال ' : 'Question ') + (last + 1) + ': ' + noref(why)) : ar ? 'اختار إجابة، والسبب هيظهر هنا.' : 'Pick an answer and the reason appears here.'}</p></div>`;
  }

  H.chapters.la[5] = {
    title: 'Determinants', kicker: 'Chapter 5', run: 'one number from a square',
    ar: { title: 'المحددات', kicker: 'الفصل 5', run: 'رقم واحد من مربع أرقام' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Grow, Gap, Go } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en), L = x => Array.isArray(x) ? x[A ? 1 : 0] : x;
      const lec = kit.course.lectures.find(l => l.n === 5), arQ = ((window.AR && window.AR.la && window.AR.la.lectures && window.AR.la.lectures[5]) || {}).quiz || [];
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
          ${box('brain', 'Four numbers stand in a square: 3 and 4 on top, −1 and 2 below. You may use each number <b>once</b> and you must end with <b>one number</b> that says something about the whole square. What would you do?', 'عندك 4 أرقام في مربع: فوق 3 و 4، وتحت <bdi dir="ltr">−1</bdi> و 2. تستخدم كل رقم <b>مرة واحدة</b> وتطلع في الآخر بـ <b>رقم واحد</b> يوصف المربع كله. هتعمل إيه؟')}
          ${S('This chapter has one answer to that question, called the <b>determinant</b>, and many fast ways to get it.', 'الفصل ده فيه إجابة واحدة للسؤال ده، اسمها الـ <b>determinant</b> (المحدد)، وطرق كتير سريعة تجيبه بيها.')}
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('A misprint in the slides or the book, corrected, or a small addition of ours.', 'غلطة مطبوعة في السلايدز أو الكتاب واتصلّحت، أو إضافة صغيرة من عندنا.')}</span></div>
          </div>
          <${Grow} />
          ${hand('No matrices yet? Good. This chapter starts from zero.', 'لسه ما أخدتش مصفوفات؟ تمام، هنبدأ من الصفر.')}`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">5</span><span className="t">${A ? html`الفصل الخامس<br/>المحددات` : html`Chapter five<br/>Determinants`}</span></div>
            <${Gap} h=${8} />${h1('A Whole Square in One Number', 'مربع كامل في رقم واحد')}</div>
          ${talk('dev', 'So a determinant is a kind of table?', 'يعني الـ determinant ده نوع من الجداول؟')}
          ${talk('table', 'No, <b>I</b> am the table: a matrix. The determinant is the <b>one number</b> you squeeze out of me.', 'لأ، الجدول ده <b>أنا</b>: المصفوفة. أما المحدد فهو <b>الرقم الوحيد</b> اللي بتطلعه مني.', true)}
          ${S('Why care? That number tells you if a matrix has an inverse, it solves systems of equations in Lecture 6, and it is asked in <b>every final we have</b>.', 'يهمك في إيه؟ الرقم ده بيقولك المصفوفة ليها معكوس ولا لأ، وبيحل المعادلات في المحاضرة 6، وبييجي في <b>كل الفاينالات اللي عندنا</b>.')}
          ${ex(['The road', 'الطريق'], [['2×2, then 3×3 in two ways, then any size, then the <b>properties</b> that save the work, and equations with x inside.', 'هنبدأ بـ ' + b('2×2') + '، وبعدها ' + b('3×3') + ' بطريقتين، وبعدها أي مقاس، وبعدها <b>الخواص</b> اللي بتوفر الشغل، ومعادلات فيها x جوه المحدد.']], true)}`, t('What a matrix is', 'يعني إيه مصفوفة')),

        page(html`
          ${h1('Meet the table first', 'اتعرف على الجدول الأول')}
          ${def('A <b>matrix</b> is a table of numbers between square brackets. A horizontal line of numbers is a <b>row</b>, a vertical one is a <b>column</b>.' + texd`A=\begin{bmatrix}9&8&7\\6&5&4\\3&2&2\end{bmatrix}`, 'الـ <b>matrix</b> (مصفوفة) جدول أرقام بين قوسين مربعين. السطر الأفقي اسمه <b>row</b> (صف)، والرأسي اسمه <b>column</b> (عمود).' + texd`A=\begin{bmatrix}9&8&7\\6&5&4\\3&2&2\end{bmatrix}`)}
          ${tb('auto 1fr', [[['element ' + tex`a_{ij}`, 'العنصر ' + tex`a_{ij}`], ['row i, column j. <b>Row number first.</b> Here ' + tex`a_{12}=8` + ' and ' + tex`a_{31}=3` + '.', 'الصف i والعمود j، و <b>رقم الصف الأول</b>. هنا ' + tex`a_{12}=8` + ' و ' + tex`a_{31}=3` + '.']],
            [['size ' + tex`m\times n`, 'المقاس ' + tex`m\times n`], ['m rows and n columns', 'عدد m صفوف و n أعمدة']],
            [['square', 'مربعة'], ['as many rows as columns: 2×2, 3×3, n×n', 'عدد الصفوف زي عدد الأعمدة: ' + b('2×2') + ' و ' + b('3×3')]],
            [['main diagonal', 'القطر الرئيسي'], ['top left to bottom right: ' + tex`a_{11},a_{22},a_{33}` + '. Here 9, 5, 2.', 'من فوق شمال لتحت يمين: ' + tex`a_{11},a_{22},a_{33}` + '. هنا 9 و 5 و 2.']]])}
          ${watch('<b>Only a square matrix has a determinant.</b>', '<b>المصفوفة المربعة بس هي اللي ليها determinant.</b>')}`),

        page(html`
          ${h2('Two signs, two meanings', 'علامتين ومعنيين')}
          ${tb('1fr 1fr', [[['square brackets', 'قوسين مربعين'], ['straight bars', 'خطين مستقيمين']], [tex`\begin{bmatrix}1&2\\3&4\end{bmatrix}`, tex`\begin{vmatrix}1&2\\3&4\end{vmatrix}`], [['a <b>matrix</b>: a table', 'دي <b>matrix</b>: جدول'], ['its <b>determinant</b>: one number', 'ده <b>المحدد</b>: رقم واحد']]], true)}
          ${S('One more word: the <b>transpose</b> ' + tex`A^T` + ' is the matrix after its rows become columns.', 'كلمة كمان: الـ <b>transpose</b> أو ' + tex`A^T` + ' هي المصفوفة لما صفوفها تبقى أعمدة.')}
          ${ex('', [texd`A=\begin{bmatrix}1&2\\3&4\end{bmatrix}\ \Rightarrow\ A^T=\begin{bmatrix}1&3\\2&4\end{bmatrix}`], true)}
          ${talk('dev', 'Brackets: the whole table. Bars: one number.', 'القوسين يعني الجدول كله، والخطين يعني رقم واحد.')}`),

        page(html`
          ${h1('2×2: down minus up', 'محدد ' + b('2×2') + ': قطر ناقص قطر')}
          ${def('The determinant of ' + tex`A=\begin{bmatrix}a&b\\c&d\end{bmatrix}` + ', denoted by ' + tex`|A|` + ' or ' + tex`\det(A)` + ', is given by' + texd`|A|=\begin{vmatrix}a&b\\c&d\end{vmatrix}=ad-bc`, 'محدد المصفوفة ' + tex`A=\begin{bmatrix}a&b\\c&d\end{bmatrix}` + ' بنكتبه ' + tex`|A|` + ' أو ' + tex`\det(A)` + '، وقانونه:' + texd`|A|=\begin{vmatrix}a&b\\c&d\end{vmatrix}=ad-bc`)}
          ${S('The product on the <b>main diagonal minus</b> the product on the <b>other diagonal</b>.', 'حاصل ضرب <b>القطر الرئيسي ناقص</b> حاصل ضرب <b>القطر التاني</b>.')}
          ${ex(['Lecture example', 'مثال المحاضرة'], [texd`\begin{vmatrix}3&4\\-1&2\end{vmatrix}=(3)(2)-(4)(-1)`, texd`=6+4=10`], true)}
          ${watch('The order matters: ' + tex`bc-ad` + ' gives the wrong sign. And put every number <b>in brackets</b>, so that minus times minus is not lost.', 'الترتيب مهم: ' + tex`bc-ad` + ' بتطلع الإشارة غلط. وحط كل رقم <b>بين قوسين</b> عشان سالب في سالب مايضيعش منك.')}`, t('Determinant 2×2', 'محدد 2×2')),

        page(fig('la-cross', 'Your own numbers in ad − bc', 'جرّب أرقامك في قانون القطرين')),

        page(html`
          ${h2('Sheet 6: all six 2×2', 'مسائل Sheet 6: الستة كلهم')}
          ${tb('auto auto 1fr auto', [['', 'M', 'ad − bc', '|M|'], ['a', tex`\begin{bmatrix}1&-1\\-2&1\end{bmatrix}`, tex`1-2`, tex`-1`], ['b', tex`\begin{bmatrix}15&10\\3&2\end{bmatrix}`, tex`30-30`, tex`0`], ['g', tex`\begin{bmatrix}3&4\\2&-5\end{bmatrix}`, tex`-15-8`, tex`-23`], ['h', tex`\begin{bmatrix}17&-11\\6&-3\end{bmatrix}`, tex`-51+66`, tex`15`], ['m', tex`\begin{bmatrix}0&-2\\6&30\end{bmatrix}`, tex`0+12`, tex`12`], ['n', tex`\begin{bmatrix}-27&54\\24&-13\end{bmatrix}`, tex`351-1296`, tex`-945`]], true)}
          ${S('The book also writes the determinant as ' + tex`\Delta_A` + ' and calls this one a determinant of order 2.', 'الكتاب بيكتب المحدد كمان ' + tex`\Delta_A` + '، وبيسمي ده محدد من الدرجة التانية.')}
          ${hand('In n) both products are big: (−27)(−13) = 351 and (54)(24) = 1296.', 'في n الضربتين كبار: ' + b('351') + ' و ' + b('1296') + '.')}`),

        page(html`${exam(rq('r-22a', 4, /^ThedeterminantofthematrixA=\[abcd\]is/, /^FindthedeterminantofthematrixA=\[2345\]/, /^ThedeterminantofA=\[01−10\]/, /^Thevalueof\|34−12\|is10/))}`),

        page(html`${exam(rq('r-22b', 4, /^ThedeterminantofmatrixA=\[−63−11\]/, /^IfA=\[4005\]/, /M=\[342−5\]/, /M=\[−275424−13\]/), ['The doctors\u2019 questions', 'أسئلة الدكاترة'])}`),

page(html`
          ${h1('3×3: cover and multiply', 'محدد ' + b('3×3') + ': غطّي واضرب')}
          ${def('Along the <b>first row</b>:' + texd`|A|=a_{11}\begin{vmatrix}a_{22}&a_{23}\\a_{32}&a_{33}\end{vmatrix}-a_{12}\begin{vmatrix}a_{21}&a_{23}\\a_{31}&a_{33}\end{vmatrix}` + texd`+\,a_{13}\begin{vmatrix}a_{21}&a_{22}\\a_{31}&a_{32}\end{vmatrix}`, 'الفك <b>بالصف الأول</b>:' + texd`|A|=a_{11}\begin{vmatrix}a_{22}&a_{23}\\a_{32}&a_{33}\end{vmatrix}-a_{12}\begin{vmatrix}a_{21}&a_{23}\\a_{31}&a_{33}\end{vmatrix}` + texd`+\,a_{13}\begin{vmatrix}a_{21}&a_{22}\\a_{31}&a_{32}\end{vmatrix}`)}
          ${ol([['Take the first element of row 1, <b>cover its row and its column</b>, multiply it by the 2×2 determinant that is left.', 'خد أول عنصر في الصف الأول، <b>غطي صفه وعموده</b>، واضربه في المحدد الصغير اللي فاضل.'], ['The same with the second element, but with a <b>minus</b>.', 'نفس الكلام مع العنصر التاني، بس بإشارة <b>سالب</b>.'], ['The same with the third, with a plus. Then add.', 'والتالت كمان بإشارة موجب، وبعدها اجمع.']])}
          ${watch('Signs: <b>plus, minus, plus</b>. This minus belongs to the <b>place</b>. If the second element is itself negative, two minuses make a plus: ' + tex`-(-6)(7)=+42` + '.', 'الإشارات: <b>موجب، سالب، موجب</b>. السالب ده بتاع <b>المكان</b>. فلو العنصر التاني نفسه سالب، السالبين يبقوا موجب: ' + tex`-(-6)(7)=+42` + '.')}`, t('Determinant 3×3', 'محدد 3×3')),

        page(html`
          ${h2('The lecture example', 'مثال المحاضرة')}
          ${ex('', [texd`\begin{vmatrix}9&8&7\\6&5&4\\3&2&2\end{vmatrix}`, texd`=9\begin{vmatrix}5&4\\2&2\end{vmatrix}-8\begin{vmatrix}6&4\\3&2\end{vmatrix}+7\begin{vmatrix}6&5\\3&2\end{vmatrix}`, texd`=(9)(2)-(8)(0)+(7)(-3)`, texd`=18-0-21=-3`], true)}
          ${talk('dev', 'The middle one gave 0. Is something wrong?', 'اللي في النص طلع صفر، كده فيه حاجة غلط؟')}
          ${talk('lens', 'No. ' + tex`(6)(2)-(4)(3)=0` + ' is a normal number. That term simply disappears.', 'لأ. ' + tex`(6)(2)-(4)(3)=0` + ' رقم عادي جدًا، والحد ده بيختفي وخلاص.', true)}`),

        page(fig('la-expand', 'Cross out, multiply, add', 'اشطب واضرب واجمع')),

        page(html`
          ${h2('Two from Sheet 6', 'مسألتين من الشيت')}
          ${ex(['i) (also a final question)', 'مسألة i (وجت في الفاينال)'], [texd`\begin{vmatrix}1&1&2\\2&3&1\\3&4&-5\end{vmatrix}`, texd`=1(-15-4)-1(-10-3)+2(8-9)`, texd`=-19+13-2=-8`], true)}
          ${ex(['d) with negative elements', 'مسألة d وفيها أرقام سالبة'], [texd`\begin{vmatrix}1&-6&5\\2&2&5\\-1&-4&1\end{vmatrix}`, texd`=1(2+20)-(-6)(2+5)+5(-8+2)`, texd`=22+42-30=34`], true)}
          ${hand('Write every small product before you add. Signs get lost in your head.', 'اكتب كل ضربة صغيرة قبل ما تجمع، الإشارات بتضيع في الدماغ.')}`),

        page(html`${exam(rq('r-33a', 4, /^Thevalueof\|11223134−5\|is/, /^Thevalueof\|121034314\|is/, /M=\[1−65225−1−41\]/), ['The doctors\u2019 questions', 'أسئلة الدكاترة'])}`),

        page(html`
          ${h1('The diagonal rule', 'طريقة الأقطار')}
          ${S('The course book and the section use a second way for a third order determinant.', 'الكتاب والسكشن بيستخدموا طريقة تانية للمحدد ' + b('3×3') + '.')}
          ${ol([['<b>Repeat the first and second columns at the right</b> of the array.', '<b>كرر العمود الأول والتاني على اليمين</b>.'], ['Three diagonals <b>down to the right</b>: multiply three elements each time, with <b>plus</b>.', 'التلات أقطار اللي <b>نازلين يمين</b>: اضرب 3 عناصر كل مرة، بـ <b>الموجب</b>.'], ['Three diagonals <b>down to the left</b>: with <b>minus</b>.', 'والتلات أقطار اللي <b>نازلين شمال</b>: بـ <b>السالب</b>.']])}
          ${def(texd`\det A=a_{11}a_{22}a_{33}+a_{12}a_{23}a_{31}` + texd`+\,a_{13}a_{21}a_{32}-a_{13}a_{22}a_{31}` + texd`-\,a_{11}a_{23}a_{32}-a_{12}a_{21}a_{33}`, texd`\det A=a_{11}a_{22}a_{33}+a_{12}a_{23}a_{31}` + texd`+\,a_{13}a_{21}a_{32}-a_{13}a_{22}a_{31}` + texd`-\,a_{11}a_{23}a_{32}-a_{12}a_{21}a_{33}`)}
          ${watch('<b>Only for 3×3.</b> For a 4×4 expand by a row, or reduce to triangular form ‡.', 'دي للـ <b>' + b('3×3') + ' بس</b>. لو ' + b('4×4') + ' فك بصف أو حوّله لشكل مثلث ‡.')}`, t('Diagonal rule', 'طريقة الأقطار')),

        page(fig('la-diagrule', 'The six diagonals, one by one', 'الست أقطار واحد واحد')),

        page(html`
          ${ex(['Book example', 'مثال الكتاب'], [texd`\begin{vmatrix}-1&-2&3\\2&3&4\\-3&2&-1\end{vmatrix}`, texd`\begin{array}{ccc|cc}-1&-2&3&-1&-2\\2&3&4&2&3\\-3&2&-1&-3&2\end{array}`, texd`=(3+24+12)-(-27-8+4)`, texd`=39-(-31)=70`], true)}
          ${ex(['Check with the first row', 'اتأكد بالصف الأول'], [texd`-1(-3-8)+2(-2+12)+3(4+9)`, texd`=11+20+39=70`])}
          ${talk('lens', 'Both ways <b>always</b> give the same number. In the exam use one to check the other.', 'الطريقتين <b>دايمًا</b> بيطلعوا نفس الرقم. في الامتحان حل بواحدة وراجع بالتانية.')}`),

        page(html`
          ${h1('Minor and cofactor', 'الـ minor والـ cofactor')}
          ${def('<b>Minor</b> ' + tex`M_{ik}` + ': the determinant that remains after deleting the ith row and the kth column. Its order is one less than the order of ' + tex`|A|` + '.', 'الـ <b>minor</b> أو ' + tex`M_{ik}` + ': المحدد اللي بيفضل بعد ما تشيل الصف i والعمود k. ودرجته أقل من ' + tex`|A|` + ' بواحد.')}
          ${def('<b>Cofactor</b> ' + tex`A_{ik}` + ': the minor <b>with its sign</b>.' + texd`A_{ik}=(-1)^{i+k}M_{ik}` + tex`i+k` + ' even: plus. ' + tex`i+k` + ' odd: minus.', 'الـ <b>cofactor</b> أو ' + tex`A_{ik}` + ': هو الـ minor <b>بإشارته</b>.' + texd`A_{ik}=(-1)^{i+k}M_{ik}` + 'لو ' + tex`i+k` + ' زوجي موجب، ولو فردي سالب.')}
          ${ex(['The signs make a chessboard that starts with plus', 'الإشارات زي رقعة الشطرنج وبتبدأ بموجب'], [texd`\begin{bmatrix}+&-&+\\-&+&-\\+&-&+\end{bmatrix}`], true)}
          ${ex(['Book: a 4×4 array, i = 2, k = 3', 'الكتاب: محدد ' + b('4×4') + ' والصف 2 والعمود 3'], [texd`A_{23}=(-1)^5M_{23}=-M_{23}`, [tex`M_{23}` + ' is the 3×3 determinant left after deleting row 2 and column 3.', 'والـ ' + tex`M_{23}` + ' هو المحدد ' + b('3×3') + ' اللي فاضل بعد ما شلنا الصف 2 والعمود 3.']])}`, t('Minors and cofactors', 'الـ minors والـ cofactors')),

        page(fig('la-cofactor', 'Tap an element: minor and cofactor', 'دوس على عنصر وشوف الاتنين')),

        page(html`
          ${h2('Expand along any row', 'فك بأي صف تحبه')}
          ${def('<b>Laplace\u2019s expansion</b>: a determinant of any order can be expanded along any row (or column):' + texd`|A|=\sum_{k=1}^{n}a_{ik}A_{ik}`, 'فك <b>Laplace</b>: أي محدد من أي درجة تقدر تفكه بأي صف أو أي عمود:' + texd`|A|=\sum_{k=1}^{n}a_{ik}A_{ik}`)}
          ${ex(['Order 4, second row', 'محدد رابع، بالصف التاني'], [texd`|A|=a_{21}A_{21}+a_{22}A_{22}`, texd`+\,a_{23}A_{23}+a_{24}A_{24}`], true)}
          ${S('So order n becomes order ' + tex`n-1` + ', then order ' + tex`n-2` + ', and the process is continued until the value is obtained. The first row formula of the slides is the case ' + tex`i=1` + '.', 'يعني درجة n بتتحول لدرجة ' + tex`n-1` + ' وبعدها ' + tex`n-2` + ' وتكمل لحد ما توصل للرقم. وقانون الصف الأول في السلايد هو نفس الكلام لما ' + tex`i=1` + '.')}
          ${hand('Every row and every column gives the same number.', 'أي صف وأي عمود هيطلعوا نفس الرقم.')}`),

        page(html`
          ${h2('Go where the zeros are', 'روح للأصفار')}
          ${S('<b>Save time</b>: choose the row or column with the <b>most zeros</b>. Every 0 is a small determinant you do not compute.', '<b>وفّر وقتك</b>: اختار الصف أو العمود اللي فيه <b>أصفار أكتر</b>. كل صفر يعني محدد صغير مش هتحسبه.')}
          ${ex(['Sheet 6 j), by the first column', 'مسألة j في الشيت، بالعمود الأول'], [texd`\begin{vmatrix}15&4&8\\-12&-7&5\\0&-5&15\end{vmatrix}`, texd`=15\begin{vmatrix}-7&5\\-5&15\end{vmatrix}-(-12)\begin{vmatrix}4&8\\-5&15\end{vmatrix}`, texd`=15(-80)+12(100)=0`], true)}
          ${talk('dev', 'So I never compute the third one?', 'يعني التالت مش هحسبه خالص؟')}
          ${talk('lens', 'Never. Zero times anything is 0.', 'خالص. صفر في أي حاجة بصفر.', true)}`),

page(html`
          ${h1('What changes it, what does not', 'إيه اللي بيغيره وإيه اللي لأ')}
          ${ex(['1. Transpose: equal', '1. الـ transpose: زي بعض'], [texd`|A^T|=|A|`, texd`\begin{vmatrix}1&2\\3&4\end{vmatrix}=\begin{vmatrix}1&3\\2&4\end{vmatrix}=-2`, ['So every rule about rows is true for <b>columns</b> too.', 'عشان كده أي قاعدة على الصفوف تنفع على <b>الأعمدة</b>.']], true)}
          ${ex(['2. Interchange two rows (columns): the sign changes', '2. بدّل صفين (أو عمودين): الإشارة بتتعكس'], [['If B results from A by interchanging two rows (columns) of A, then ' + tex`|B|=-|A|` + '.', 'لو B هي A بعد ما بدّلنا صفين (أو عمودين) فيها، يبقى ' + tex`|B|=-|A|` + '.'], texd`\begin{vmatrix}1&2\\3&4\end{vmatrix}=-\begin{vmatrix}3&4\\1&2\end{vmatrix}`], true)}
          ${hand('Two interchanges? The sign changes twice and comes back.', 'بدّلت مرتين؟ الإشارة بتتعكس مرتين وترجع زي ما كانت.')}`, t('Properties', 'الخواص')),

        page(html`
          ${h2('When it is 0 without any work', 'إمتى يبقى صفر من غير حساب')}
          ${ex(['3. Two equal rows (columns)', '3. صفين (أو عمودين) متساويين'], [texd`\begin{vmatrix}1&3\\1&3\end{vmatrix}=0`], true)}
          ${ex(['Proportional rows work too', 'والمتناسبين كمان'], [texd`\begin{vmatrix}1&2&3\\0&1&4\\3&6&9\end{vmatrix}=0`, ['Row 3 is 3 times row 1. Take the 3 out (rule 5) and two equal rows are left ‡.', 'الصف التالت 3 أضعاف الأول. طلّع الـ 3 بره بالقاعدة الخامسة يفضل صفين متساويين ‡.']])}
          ${ex(['4. A row (column) consists entirely of zeros', '4. صف (أو عمود) كله أصفار'], [texd`\begin{vmatrix}1&3&4\\0&0&0\\2&4&1\end{vmatrix}=0`], true)}`),

        page(html`
          ${ex(['5. Multiply one row (column) by a number r', '5. ضرب صف واحد (أو عمود واحد) في رقم r'], [texd`|B|=r|A|`, texd`\begin{vmatrix}10&20\\3&4\end{vmatrix}=10\begin{vmatrix}1&2\\3&4\end{vmatrix}`, texd`=(10)(-2)=-20`, ['Read from right to left: a <b>common factor of one row can be taken out</b>.', 'وبالعكس: <b>العامل المشترك في صف تقدر تطلعه بره</b>.']], true)}
          ${ex(['6. Add a multiple of one row (column) to another row (column)', '6. اجمع مضاعف صف (أو عمود) على صف تاني (أو عمود)'], [texd`|B|=|A|`, ['With ' + tex`R_1+10R_2` + ':', 'هنا عملنا ' + tex`R_1+10R_2` + ':'], texd`\begin{vmatrix}1&2\\3&4\end{vmatrix}=\begin{vmatrix}31&42\\3&4\end{vmatrix}=-2`], true)}
          ${talk('dev', 'So rule 6 is the free one!', 'يعني القاعدة السادسة دي ببلاش!')}`),

        page(fig('la-area', 'Why the rules work: an area ‡', 'ليه القواعد صح: مساحة ‡')),

        page(html`
          ${h2('Triangles are a gift', 'المثلثة هدية')}
          ${def('The determinant of an n×n <b>upper (lower) triangular</b> matrix is the <b>product of its main diagonal entries</b>.', 'محدد أي مصفوفة <b>upper أو lower triangular</b> هو <b>حاصل ضرب القطر الرئيسي</b>.')}
          ${ex(['Upper: zeros below. Lower: zeros above.', 'كلمة upper: الأصفار تحت القطر. و lower: الأصفار فوقه.'], [texd`\begin{vmatrix}1&3&6\\0&2&5\\0&0&4\end{vmatrix}=(1)(2)(4)=8`], true)}
          ${S('<b>Diagonal matrix</b> (zeros everywhere outside the main diagonal): also the product of the diagonal. So the identity I, with only ones on the diagonal, has ' + tex`|I|=1` + '.', 'الـ <b>diagonal matrix</b> (كله أصفار ما عدا القطر): برضه حاصل ضرب القطر. وعشان كده الـ identity اللي قطرها وحايد ' + tex`|I|=1` + '.')}
          ${ex(['Products and powers', 'الضرب والأس'], [texd`|AB|=|A|\,|B|\qquad |A^n|=|A|^n`, ['How to multiply matrices is in Lecture 8. Here you need only the numbers.', 'ضرب المصفوفات نفسه في المحاضرة 8. هنا محتاج الأرقام بس.']], true)}`, t('Triangular, products, inverses', 'المثلثة والضرب والمعكوس')),

        page(html`
          ${ex(['Inverse', 'المعكوس'], [texd`|A^{-1}|=\frac{1}{|A|}`, [tex`A^{-1}` + ' is the matrix with ' + tex`AA^{-1}=I` + ' (Lecture 8), so ' + tex`|A|\,|A^{-1}|=|I|=1` + '.', 'الـ ' + tex`A^{-1}` + ' هي المصفوفة اللي ' + tex`AA^{-1}=I` + ' (المحاضرة 8)، يعني ' + tex`|A|\,|A^{-1}|=|I|=1` + '.']], true)}
          ${ex(['The whole n×n matrix times r', 'المصفوفة كلها في رقم r'], [texd`|rA|=r^n|A|`, ['r multiplies <b>all</b> n rows, and each row gives one r.', 'الـ r اتضربت في <b>كل</b> الصفوف، وكل صف بيطلّع r.']], true)}
          ${def('<b>The most important one (red on the slide):</b> A is <b>nonsingular</b> if and only if ' + tex`|A|\ne0` + '.', '<b>أهم خاصية (بالأحمر في السلايد):</b> المصفوفة A تبقى <b>nonsingular</b> لو وفقط لو ' + tex`|A|\ne0` + '.')}
          ${S('Nonsingular: A has an inverse. If ' + tex`|A|=0` + ', A is <b>singular</b>.', 'كلمة nonsingular يعني ليها معكوس. ولو ' + tex`|A|=0` + ' تبقى <b>singular</b>.')}
          ${watch('<b>There is no rule for a sum</b>: ' + tex`|A+B|` + ' is not ' + tex`|A|+|B|` + ' in general.', '<b>مفيش قاعدة للجمع</b>: المحدد ' + tex`|A+B|` + ' مش بيساوي ' + tex`|A|+|B|` + ' بشكل عام.')}`),

        page(fig('la-ops', 'Do something to A: what happens to |A|?', 'اعمل حاجة في المصفوفة وشوف المحدد')),

        page(html`
          ${h2('The whole list on one page', 'القايمة كلها في صفحة')}
          ${tb('1.7fr 1fr', [[['What you do to A', 'هتعمل إيه في A'], ['New determinant', 'المحدد الجديد']], [['take the transpose', 'تاخد الـ transpose'], tex`|A|`], [['interchange two rows or two columns', 'تبدّل صفين أو عمودين'], tex`-|A|`], [['multiply <b>one</b> row or column by r', 'تضرب صف أو عمود <b>واحد</b> في r'], tex`r|A|`], [['multiply the <b>whole</b> n×n matrix by r', 'تضرب المصفوفة <b>كلها</b> في r'], tex`r^n|A|`], [['add a multiple of one row to another row', 'تجمع مضاعف صف على صف تاني'], tex`|A|`], [['raise A to the power n', 'ترفع A لأس n'], tex`|A|^n`], [['take the inverse', 'تاخد المعكوس'], tex`\frac{1}{|A|}`]], true)}
          ${watch(tex`|2A|=2|A|` + ' is wrong. For a 3×3 matrix it is ' + tex`2^3|A|=8|A|` + '.', 'كتابة ' + tex`|2A|=2|A|` + ' غلط. في ' + b('3×3') + ' الصح ' + tex`2^3|A|=8|A|` + '.')}`),

        page(html`
          <${Fireside} sub=${t('Tonight: Times One Row meets Times The Whole Matrix', 'الليلة: ضرب صف واحد قصاد ضرب المصفوفة كلها')} />
          <${Chat} names=${A ? ['صف واحد', 'المصفوفة كلها'] : ['One row', 'Whole matrix']} lines=${(A ? [
            [0, 'أنا بضرب صف واحد في r، والمحدد بيتضرب في r. بس كده.'], [1, 'وأنا بضرب كل الصفوف، فكل صف بيطلّع r لوحده.'], [0, 'يعني في ' + b('5×5') + ' بتطلّع كام؟'], [1, 'خمس مرات: ' + tex`r^5` + '. والأس هو عدد الصفوف.'], [0, 'ولو r بسالب واحد؟'], [1, 'يبقى ' + tex`(-1)^n` + ': في ' + b('5×5') + ' الإشارة بتتعكس، وفي ' + b('2×2') + ' لأ.']
          ] : [
            [0, 'I multiply one row by r. The determinant is multiplied by r. Done.'], [1, 'I multiply every row, and each row gives its own r.'], [0, 'So in a 5×5 you give...'], [1, 'Five of them: ' + tex`r^5` + '. The power is the number of rows.'], [0, 'And if r is −1?'], [1, 'Then ' + tex`(-1)^n` + ': in a 5×5 the sign changes, in a 2×2 it does not.']
          ])} />
          ${own('o-2a', 4, /^IfAisa3×3matrixand\|A\|=5/)}`),

        page(html`
          ${pencil(tex`|A|=6` + ' and A is 2×2. Match each new matrix with its determinant.', 'عندك ' + tex`|A|=6` + ' والمصفوفة ' + b('2×2') + '. وصّل كل مصفوفة بمحددها.', html`<${Match} id="m-prop" left=${[tex`A^{-1}`, tex`3A`, t('rows interchanged', 'صفين اتبدّلوا'), tex`A^2`, tex`A^T`]} right=${['36', '6', '1/6', '54', '−6']} answer=${[2, 3, 4, 0, 1]} />`)}
          ${hand('3A of a 2×2: 3² times 6.', 'الـ 3A هنا يعني 9 في 6.')}`),

page(html`
          ${h1('Make it a triangle', 'حوّلها لمثلث')}
          ${S('<b>The idea</b>: use the row rules until all elements below the main diagonal are 0, then multiply the diagonal. <b>Keep a list</b> of the changes:', '<b>الفكرة</b>: استخدم قواعد الصفوف لحد ما كل اللي تحت القطر يبقى أصفار، وبعدين اضرب القطر. و <b>سجّل</b> اللي عملته:')}
          ${tb('1.4fr 1fr', [[['interchange', 'تبديل صفين'], ['a factor ' + tex`-1`, 'معامل ' + tex`-1`]], [['a factor taken out', 'عامل مشترك طلع'], ['stays in front', 'بيفضل بره']], [['adding a multiple', 'جمع مضاعف صف'], ['changes nothing', 'مابيغيرش حاجة']]])}
          ${ex(['Lecture Example 1: ' + tex`R_2\leftrightarrow R_3`, 'المثال الأول: بدّل ' + tex`R_2\leftrightarrow R_3`], [texd`\begin{vmatrix}2&3&5&7\\0&0&3&4\\0&4&1&0\\0&0&0&-1\end{vmatrix}`, texd`=-\begin{vmatrix}2&3&5&7\\0&4&1&0\\0&0&3&4\\0&0&0&-1\end{vmatrix}`, texd`=-(2)(4)(3)(-1)=24`], true)}`, t('Reduction to triangular form', 'التحويل لشكل مثلث')),

        page(html`
          ${h2('Lecture Example 4', 'المثال الرابع')}
          ${S('Evaluate by reduction to triangular form:', 'احسب بالتحويل لشكل مثلث:')}
          ${ex('', [texd`\begin{vmatrix}1&-3&-4&-2\\-1&4&3&4\\2&-5&1&8\\0&1&0&-1\end{vmatrix}`])}
          ${ex(['Step 1, column 1: ' + tex`R_2+R_1` + ' and ' + tex`R_3-2R_1`, 'الخطوة الأولى، العمود الأول: ' + tex`R_2+R_1` + ' و ' + tex`R_3-2R_1`], [texd`=\begin{vmatrix}1&-3&-4&-2\\0&1&-1&2\\0&1&9&12\\0&1&0&-1\end{vmatrix}`], true)}
          ${ex(['Step 2, column 2: ' + tex`R_3-R_2` + ' and ' + tex`R_4-R_2`, 'الخطوة التانية، العمود التاني: ' + tex`R_3-R_2` + ' و ' + tex`R_4-R_2`], [texd`=\begin{vmatrix}1&-3&-4&-2\\0&1&-1&2\\0&0&10&10\\0&0&1&-3\end{vmatrix}`], true)}`),

        page(html`
          ${ex(['Take the factor 10 out of row 3', 'طلّع 10 عامل مشترك من الصف التالت'], [texd`=10\begin{vmatrix}1&-3&-4&-2\\0&1&-1&2\\0&0&1&1\\0&0&1&-3\end{vmatrix}`], true)}
          ${ex(['Step 3, column 3: ' + tex`R_4-R_3`, 'الخطوة التالتة، العمود التالت: ' + tex`R_4-R_3`], [texd`=10\begin{vmatrix}1&-3&-4&-2\\0&1&-1&2\\0&0&1&1\\0&0&0&-4\end{vmatrix}`, texd`=10(1)(1)(1)(-4)=-40`], true)}
          ${watch('Write the 10 in front of <b>every</b> next line. Forgetting it is the classic way to lose this question.', 'اكتب الـ 10 بره في <b>كل</b> سطر بعد كده. نسيانها أشهر طريقة تضيّع السؤال.')}`),

        page(fig('la-triangle', 'Down to a triangle', 'لحد ما تبقى مثلث')),

        page(html`${exam(rq('r-tri', 4, /^Evaluate\|2357003404/), LEC)}
          ${own('o-ops', 4, /^\|A\|=7\.TworowsofA/)}`),

        page(html`
          ${h1('Letters, not numbers', 'حروف من غير أرقام')}
          ${S('<b>Lecture Example 2</b>: A and B are <b>5×5</b> matrices with ' + tex`|A|=8` + ' and ' + tex`|B|=2` + '.', '<b>المثال التاني في المحاضرة</b>: A و B مصفوفتين ' + b('5×5') + '، و ' + tex`|A|=8` + ' و ' + tex`|B|=2` + '.')}
          ${ex('(i)', [texd`|A^2|=|A|^2=8^2=64`], true)}
          ${ex('(ii)', [texd`|-A|=(-1)^5|A|=-8`, ['because ' + tex`-A` + ' is ' + tex`(-1)A`, 'لأن ' + tex`-A` + ' هي نفسها ' + tex`(-1)A`]], true)}
          ${ex('(iii)', [texd`|A^TB^{-1}|=|A^T|\,|B^{-1}|`, texd`=|A|\cdot\frac{1}{|B|}=\frac82=4`], true)}
          ${ex('(iv)', [texd`|2A^{-1}B^4A|=2^5\,|A^{-1}|\,|B^4|\,|A|`, texd`=32\cdot\frac{1}{|A|}\cdot|B|^4\cdot|A|=32\,|B|^4`, texd`=32\cdot16=512`], true)}`, t('Using the properties', 'استخدام الخواص')),

        page(html`
          ${h2('Example 3: true or false, with a reason', 'المثال التالت: صح ولا غلط وليه')}
          ${ex(['(i) ' + tex`|AB|=|BA|` + ' : TRUE', 'الجملة الأولى ' + tex`|AB|=|BA|` + ' : صح'], [texd`|AB|=|A||B|=|B||A|=|BA|`], true)}
          ${ex(['(ii) ' + tex`|A+B|=|A|+|B|` + ' : FALSE, by a counterexample', 'الجملة التانية ' + tex`|A+B|=|A|+|B|` + ' : غلط، بمثال عكسي'], [texd`A=\begin{bmatrix}1&0\\0&2\end{bmatrix},\quad B=\begin{bmatrix}3&0\\0&4\end{bmatrix}`, texd`|A+B|=\begin{vmatrix}4&0\\0&6\end{vmatrix}=24`, ['but ' + tex`|A|+|B|=2+12=14` + '.', 'لكن ' + tex`|A|+|B|=2+12=14` + '.']], true)}
          ${ex(['(iii) If ' + tex`AB^2=I_n` + ', then A is nonsingular: TRUE', 'الجملة التالتة: لو ' + tex`AB^2=I_n` + ' يبقى A nonsingular: صح'], [texd`|A|\,|B|^2=|I_n|=1\ \Rightarrow\ |A|\ne0`, ['‡ The slide starts with ' + tex`|AB^2|=I_n` + ': the bars are missing on the right. A number cannot equal a matrix.', '‡ السلايد كاتبة ' + tex`|AB^2|=I_n` + ' وناسية الخطين على اليمين. رقم مايساويش مصفوفة.']], true)}`),

        page(html`${exam(rq('r-e3', 2, /^IfAandBaren×nmatrices,then\|AB\|=\|BA\|/, /^IfAandBaren×nmatrices,then\|A\+B\|/), LEC)}
          <${Dumb} qa=${A ? [['ليه مثال واحد كفاية عشان أقول غلط؟', 'لأن الجملة بتقول "دايمًا". مثال واحد مايمشيش يبقى كسرها.'], ['ومثال واحد كفاية عشان أقول صح؟', 'لأ. الصح محتاج إثبات بالخواص، زي الجملة الأولى والتالتة.']] : [['Why is one example enough to say FALSE?', 'The statement says "always". One example that fails breaks it.'], ['Is one example enough to say TRUE?', 'No. TRUE needs a proof with the properties, as in (i) and (iii).']]} />`),

        page(html`
          ${h2('Example 5: follow the letters', 'المثال الخامس: امشي ورا الحروف')}
          ${ex('', [texd`\begin{vmatrix}a&b&c\\d&e&f\\g&h&i\end{vmatrix}=2,\quad\begin{vmatrix}2g&a&3d\\2h&b&3e\\2i&c&3f\end{vmatrix}=\,?`])}
          ${ex(['Step 1, transpose: the value stays', 'الخطوة الأولى، transpose: القيمة زي ما هي'], [texd`\begin{vmatrix}a&d&g\\b&e&h\\c&f&i\end{vmatrix}=2`], true)}
          ${ex(['Step 2, two interchanges of columns', 'الخطوة التانية، تبديلين في الأعمدة'], [texd`\begin{vmatrix}d&a&g\\e&b&h\\f&c&i\end{vmatrix}=-2,\quad\begin{vmatrix}g&a&d\\h&b&e\\i&c&f\end{vmatrix}=2`], true)}
          ${ex(['Step 3, column 1 times 2, column 3 times 3', 'الخطوة التالتة، العمود الأول في 2 والتالت في 3'], [texd`2\cdot2\cdot3=12`], true)}`),

        page(html`${exam(rq('q-e5', 4, /2A−1B4A/, /^If\|abcdefghi\|=2/), LEC)}
          ${hand('First pull the number out, with the power 5. Then split the product.', 'طلّع الرقم الأول بأس 5، وبعدها فرّق الضرب.')}`),

        page(html`
          ${h2('Sheet 6: c) and o)', 'باقي الشيت: c و o')}
          ${S('The sheet asks: <b>find the determinant of the matrix M</b>. You have already solved i, d and j.', 'المطلوب في الشيت: <b>هات محدد المصفوفة M</b>. انت حليت i و d و j خلاص.')}
          ${ex('c)', [texd`\begin{vmatrix}2&3&1\\-1&2&3\\3&2&-1\end{vmatrix}`, texd`=2(-2-6)-3(1-9)+1(-2-6)`, texd`=-16+24-8=0`, ['M is <b>singular</b>.', 'يعني M مصفوفة <b>singular</b>.']], true)}
          ${ex('o)', [texd`\begin{vmatrix}1&2&4\\2&7&3\\3&1&-5\end{vmatrix}`, texd`=1(-35-3)-2(-10-9)+4(2-21)`, texd`=-38+38-76=-76`], true)}`, t('Sheet 6', 'الشيت السادس')),

        page(html`
          ${ex('p)', [texd`\begin{vmatrix}-2&5&8\\-7&1&12\\-6&5&17\end{vmatrix}`, texd`=-2(17-60)-5(-119+72)`, texd`+\,8(-35+6)`, texd`=86+235-232=89`], true)}
          ${S('The letters in the sheet jump (there is no e, f, k, l in this part); nothing is missing from our solution.', 'الحروف في الشيت بتنط (مفيش e و f و k و l في الجزء ده)، يعني مفيش مسألة ناقصة.')}
          ${exam(rq('r-j', 4, /M=\[1548−12−750−515\]/), SHEET)}`),

page(html`
          ${h1('There is an x inside!', 'فيه x جوه المحدد!')}
          ${S('One of these is in <b>each of the four finals we have</b>.', 'السؤال ده جه في <b>الأربع فاينالات اللي عندنا</b>.')}
          ${ol([['<b>Expand</b> the determinant, now with x inside.', '<b>فك</b> المحدد عادي والـ x جواه.'], ['Put it <b>equal</b> to the right side.', '<b>ساويه</b> بالطرف اليمين.'], ['Collect everything on one side.', 'انقل كله في طرف واحد.'], ['<b>Solve</b> the equation in x.', '<b>حل</b> المعادلة في x.'], ['Put each root back to check.', 'عوّض بكل حل واتأكد.']])}
          ${ex(['Sheet 6 a), the exam favourite', 'مسألة a، بتاعة الامتحانات'], [texd`\begin{vmatrix}6&2\\3&x\end{vmatrix}=0\ \Rightarrow\ 6x-6=0`, texd`x=1`], true)}
          ${ex(['Sheet 6 f), also solved in the section', 'مسألة f، واتحلت في السكشن'], [texd`\begin{vmatrix}x-1&4\\1&x+2\end{vmatrix}=0`, texd`(x-1)(x+2)-4=0`, texd`x^2+x-6=(x-2)(x+3)=0`, [tex`x=2` + ' or ' + tex`x=-3`, 'يعني ' + tex`x=2` + ' أو ' + tex`x=-3`]], true)}`, t('Equations with a determinant', 'معادلات فيها محدد')),

        page(fig('la-detx', 'Move x until it is 0', 'حرّك x لحد ما يبقى صفر')),

        page(html`${exam(rq('r-x1', 4, /^Theequationgiven\|623x\|=0/, /^If\|2x58x\|=\|6583\|/, /^IfA=\[K234\]/, /^If\|x−1212\|=0/))}`),

        page(html`
          ${ex(['Sheet 6 k)', 'مسألة k'], [texd`\begin{vmatrix}x^2+1&x\\x(x-3)&x-2\end{vmatrix}=0`, texd`(x^2+1)(x-2)-x^2(x-3)=0`, texd`x^3-2x^2+x-2-x^3+3x^2=0`, texd`x^2+x-2=(x-1)(x+2)=0`, [tex`x=1` + ' or ' + tex`x=-2` + '. The ' + tex`x^3` + ' terms cancel.', 'يعني ' + tex`x=1` + ' أو ' + tex`x=-2` + '. والـ ' + tex`x^3` + ' راحت مع بعضها.']], true)}
          ${ex(['Sheet 6 b)', 'مسألة b'], [texd`\begin{vmatrix}x-1&x&x+2\\1&2&1\\1&x&2\end{vmatrix}=0`, texd`(x-1)(4-x)-x(2-1)`, texd`+\,(x+2)(x-2)=0`, texd`-x^2+5x-4-x+x^2-4=0`, texd`4x-8=0,\quad x=2`], true)}`),

        page(html`
          ${ex(['Sheet 6 c)', 'مسألة c'], [texd`\begin{vmatrix}8&6&4\\x&5&5\\7&x&x-2\end{vmatrix}=0`, texd`8(-10)-6(x^2-2x-35)+4(x^2-35)=0`, texd`-2x^2+12x-10=0`, texd`x^2-6x+5=(x-1)(x-5)=0`, [tex`x=1` + ' or ' + tex`x=5`, 'يعني ' + tex`x=1` + ' أو ' + tex`x=5`]], true)}
          ${ex(['Sheet 6 g): take the 7 out of row 2 first', 'مسألة g: طلّع الـ 7 من الصف التاني الأول'], [texd`\begin{vmatrix}3&4&5\\7&7&7\\x&x+1&9\end{vmatrix}=0`, texd`3(8-x)-4(9-x)+5(1)=0`, texd`24-3x-36+4x+5=0`, texd`x-7=0,\quad x=7`], true)}`),

        page(html`
          ${ex(['Sheet 6 h)', 'مسألة h'], [texd`\begin{vmatrix}7&7&x+2\\4&x&x-3\\5&5&7\end{vmatrix}=0`, texd`7(2x+15)-7(43-5x)`, texd`+\,(x+2)(20-5x)=0`, texd`-5x^2+59x-156=0`, texd`(x-4)(5x-39)=0`, [tex`x=4` + ' or ' + tex`x=\frac{39}{5}`, 'يعني ' + tex`x=4` + ' أو ' + tex`x=\frac{39}{5}`]], true)}
          ${ex(['Sheet 6 l): the right side is not 0', 'مسألة l: الطرف اليمين مش صفر'], [texd`\begin{vmatrix}x&1&x+1\\2&x&3\\x+1&4&x\end{vmatrix}=-2x^2+11`, texd`x(x^2-12)-(-x-3)`, texd`+\,(x+1)(8-x-x^2)=-2x^2-4x+11`, texd`-2x^2-4x+11=-2x^2+11`, texd`-4x=0,\quad x=0`], true)}`),

        page(html`
          ${ex(['Sheet 6 m): a cubic', 'مسألة m: معادلة تكعيبية'], [texd`\begin{vmatrix}x&4&5\\3&-1&x\\3&x&-1\end{vmatrix}=0`, texd`x(1-x^2)-4(-3-3x)+5(3x+3)=0`, texd`x^3-28x-27=0`, ['Try ' + tex`x=-1` + ': ' + tex`-1+28-27=0` + '. It is a root, so divide by ' + tex`x+1` + '.', 'جرّب ' + tex`x=-1` + ': ' + tex`-1+28-27=0` + ' يبقى حل، فاقسم على ' + tex`x+1` + '.'], texd`(x+1)(x^2-x-27)=0`, texd`x=-1,\quad x=\frac{1\pm\sqrt{109}}{2}`], true)}
          ${ex(['Two determinants equal to each other (our example)', 'محدد بيساوي محدد (مثال من عندنا)'], [texd`\begin{vmatrix}x&3\\2&x\end{vmatrix}=\begin{vmatrix}5&1\\2&2\end{vmatrix}`, texd`x^2-6=8,\quad x^2=14`, texd`x=\pm\sqrt{14}`], true)}
          ${hand('Do not forget ± when x² equals a number.', 'متنساش الـ ± لما ' + b('x²') + ' تساوي رقم.')}`),

        page(html`${exam(rq('r-x2', [2, 2], /^Solvetheequationgivenbythedeterminant:\|x−141x\+2\|/, /^Solvetheequationgivenbythedeterminant:\|864x55/), SHEET)}`),

        page(html`${exam(mq('q-xl', /^Solvetheequationgivenbythedeterminant:\|x1x\+1/), SHEET)}
          ${talk('lens', 'The ' + tex`-2x^2` + ' is on both sides. Collect first, solve after.', 'الـ ' + tex`-2x^2` + ' موجودة في الطرفين. اجمع الأول، وبعدها حل.')}`),

        page(html`
          ${h2('Which way is shortest?', 'أنهي طريق أقصر؟')}
          ${tb('1.1fr 1.2fr', [[['The determinant', 'المحدد'], ['Best way', 'أحسن طريقة']], ['2×2', tex`ad-bc`], ['3×3', ['first row, or the diagonal rule', 'الصف الأول أو طريقة الأقطار']], [['a row or column has zeros', 'صف أو عمود فيه أصفار'], ['expand along it (with the sign of the place)', 'فك بيه (بإشارة المكان)']], [['two rows equal or proportional, or a zero row', 'صفين متساويين أو متناسبين، أو صف أصفار'], ['the answer is 0, no work', 'الإجابة صفر من غير شغل']], [['triangular or diagonal', 'مثلثة أو قطرية'], ['multiply the main diagonal', 'اضرب القطر الرئيسي']], [['4×4 or larger', 'مقاس ' + b('4×4') + ' أو أكبر'], ['reduce to triangular form', 'حوّل لشكل مثلث']], [['letters, or |A| given as a number', 'حروف، أو المحدد معطى كرقم'], ['use the properties', 'استخدم الخواص']]], true)}
          ${hand('All ways give the same number.', 'كل الطرق بتوصل لنفس الرقم.')}`, t('Which method, and mistakes', 'أنهي طريقة، والأخطاء')),

        page(html`
          <${Box} kind="watch" title=${t('Six mistakes that cost marks', 'ست غلطات بيضيعوا درجات')}>
            ${ol([[tex`ad+bc` + ' in place of ' + tex`ad-bc` + '.', 'تكتب ' + tex`ad+bc` + ' بدل ' + tex`ad-bc` + '.'], ['Forgetting the <b>minus of the second term</b> of a 3×3.', 'تنسى <b>سالب الحد التاني</b> في الـ ' + b('3×3') + '.'], ['In the diagonal rule, <b>adding</b> the last three products and not subtracting them.', 'في طريقة الأقطار <b>تجمع</b> آخر تلات نواتج بدل ما تطرحهم.'], [tex`|2A|=2|A|` + '. For 3×3 it is ' + tex`8|A|` + '.', 'تكتب ' + tex`|2A|=2|A|` + '. في ' + b('3×3') + ' الصح ' + tex`8|A|` + '.'], ['Interchanging rows and not changing the sign.', 'تبدّل صفين وتنسى تعكس الإشارة.'], ['Thinking that a 0 on the main diagonal makes the determinant 0. That is true only for triangular and diagonal matrices.', 'تفتكر إن صفر على القطر الرئيسي بيخلي المحدد صفر. ده في المثلثة والقطرية بس.']])}
          </${Box}>
          ${ex(['For number 6, look at', 'وللغلطة السادسة، بص على'], [texd`\begin{vmatrix}0&1\\-1&0\end{vmatrix}=0-(-1)=1`], true)}`),

        page(own('o-end', 4, /^Findthevalueof\|37−20−29004\|/, /^Ina4×4matrix,thecofactorA23/)),

        page(html`
          <${Bullets} items=${(A ? [
            'المحدد <b>رقم واحد</b>، وللمصفوفة <b>المربعة</b> بس.', 'محدد ' + b('2×2') + ' هو ' + tex`ad-bc` + '.', 'محدد ' + b('3×3') + ' بالصف الأول: موجب، سالب، موجب. أو بطريقة الأقطار.', 'الـ cofactor: ' + tex`A_{ik}=(-1)^{i+k}M_{ik}` + '، وتقدر تفك بأي صف أو عمود.', 'تبديل صفين <b>يعكس الإشارة</b>. ضرب صف واحد يضرب في r. جمع مضاعف صف <b>مابيغيرش حاجة</b>.', 'صفين متساويين أو متناسبين أو صف أصفار: <b>صفر</b>.', 'المثلثة: اضرب القطر. والـ ' + b('4×4') + ' حوّلها لمثلثة.', 'القوانين: ' + tex`|AB|=|A||B|` + ' و ' + tex`|A^{-1}|=\frac{1}{|A|}` + ' و ' + tex`|rA|=r^n|A|` + '.', 'مفيش قانون لـ ' + tex`|A+B|` + '.', 'المصفوفة nonsingular لو وفقط لو ' + tex`|A|\ne0` + '.', 'لو فيه x: فك، ساوي، حل، واتأكد. وخد بالك من الـ ±.'
          ] : [
            'A determinant is <b>one number</b>, and only a <b>square</b> matrix has it.', '2×2: ' + tex`ad-bc` + '.', '3×3 by the first row: plus, minus, plus. Or the diagonal rule.', 'Cofactor: ' + tex`A_{ik}=(-1)^{i+k}M_{ik}` + '. Expand along any row or column.', 'Interchange <b>changes the sign</b>. One row times r: times r. Adding a multiple of a row: <b>no change</b>.', 'Equal or proportional rows, or a zero row: <b>0</b>.', 'Triangular: multiply the diagonal. A 4×4: make it triangular.', tex`|AB|=|A||B|` + ', ' + tex`|A^{-1}|=\frac{1}{|A|}` + ', ' + tex`|rA|=r^n|A|` + '.', 'There is no rule for ' + tex`|A+B|` + '.', 'Nonsingular if and only if ' + tex`|A|\ne0` + '.', 'x inside? Expand, make equal, solve, check. Remember ±.'
          ])} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            ${h1('One number, and you know the matrix', 'رقم واحد وعرفت المصفوفة')}
            <${P}>${t('Next chapter: four of these numbers solve a whole system of equations.', 'الفصل الجاي: أربع أرقام من دول هيحلوا نظام معادلات كامل.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [5], t: Date.now() } }}>${t('Take the Lecture 5 quiz', 'حل كويز المحاضرة 5')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 5, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 5, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
