// Head First chapter for Linear Algebra Lecture 6 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Systems of linear equations: AX = B, Cramer's rule for 2×2 and 3×3, arranging the equations, all ten systems of Sheet 7, the finals' and the midterm's systems, D = 0,
// the book's network, Gauss-Jordan and the operations count. The Cramer pages were generated with exact arithmetic from the coefficients.
(function () {
  const H = window.HF; H.chapters.la = H.chapters.la || {};
  const { html, T } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-la6')) {
    const s = document.createElement('style'); s.id = 'hf-css-la6';
    s.textContent = `
.hfb .hfp math.tml-display{ margin:.22em 0; overflow:hidden; } .hfb .hfp .mw-d{ margin:.2em 0; line-height:1.9; }
.hfb .hfp .hf-la6-ex math:has(mfrac):not(.tml-display):not(.mw-d math), .hfb .hfp .hf-p math:has(mfrac):not(.tml-display):not(.mw-d math), .hfb .hfp .hf-la6-tb math:has(mfrac):not(:has(mtable)){ font-size:1.22em; }
.hfb .hf-la6-ex{ border:1.6px solid var(--hf-line); border-radius:8px; padding:6px 10px 5px; background:var(--paper); }
.hfb .hf-la6-ex.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 26%, transparent); }
.hfb .hf-la6-ex > b.t{ display:block; font:800 13.5px/1.25 var(--body); color:var(--hf-k); margin-bottom:2px; }
.hfb .hf-la6-ex > p{ margin:0; font-size:14px; line-height:1.4; color:var(--ink); } .hf-ar .hf-la6-ex > p, .hf-ar .hf-la6-ex > b.t{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-la6-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-la6-tb > span{ padding:4px 8px; font-size:13.8px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; display:flex; align-items:center; }
.hfb .hf-la6-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-la6-tb > span.k{ background:var(--hf-grey); font-weight:600; }
.hf-ar .hf-la6-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-la6-ol{ display:grid; gap:4px; margin:0; padding:0; list-style:none; counter-reset:lac; }
.hfb .hf-la6-ol li{ position:relative; padding-left:26px; font-size:14px; line-height:1.38; color:var(--ink); counter-increment:lac; }
.hfb .hf-la6-ol li::before{ content:counter(lac); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-la6-ol li{ padding-left:0; padding-right:26px; line-height:1.55; font-family:"IBM Plex Sans Arabic", var(--body); } .hf-ar .hf-la6-ol li::before{ left:auto; right:0; top:2px; }
.hfb .hf-la6-rp{ display:grid; gap:5px; direction:ltr; }
.hfb .hf-la6-rp .q{ margin:0; font:600 13.8px/1.35 var(--body); color:var(--ink); } .hfb .hf-la6-rp .q small{ font:600 12.5px/1 var(--body); color:var(--graphite); }
.hfb .hf-la6-rp .os{ display:grid; gap:4px; margin-top:3px; }
.hfb .hf-la6-rp .tf{ display:grid; grid-template-columns:minmax(0,1fr) 112px; gap:8px; align-items:center; } .hfb .hf-la6-rp .tf .os{ margin:0; }
.hfb .hf-la6-rp .os button{ font:600 13.5px/1.2 var(--body); min-height:32px; padding:3px 4px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:center; }
.hfb .hf-la6-rp .os button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); } .hfb .hf-la6-rp .os button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 11%, var(--paper)); }
.hfb .hf-la6-rp .w{ margin:0; min-height:50px; border-left:3px solid var(--hf-k); padding-left:9px; font-size:13.5px; line-height:1.36; color:var(--ink); }
.hf-ar .hf-la6-rp .w[dir=rtl]{ border-left:0; padding-left:0; border-right:3px solid var(--hf-k); padding-right:9px; font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
`;
    document.head.appendChild(s);
  }

  const strip = s => String(s).replace(/<[^>]+>/g, '');
  const noref = s => String(s).replace(/\s*\(L\d[^()]*\)\s*$/, '');
  const Ex = ({ t, k, lines }) => html`<div className=${'hf-la6-ex hf-in' + (k ? ' k' : '')}>${t && html`<b className="t">${T(t)}</b>`}${lines.map((x, i) => html`<p key=${i}>${T(x)}</p>`)}</div>`;
  const TB = ({ cols, rows, head }) => html`<div className="hf-la6-tb hf-in" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
  const OL = ({ items }) => html`<ol className="hf-la6-ol hf-in">${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
  const shortSrc = s => strip(s).replace(/^Exam /, '').replace(/, Exam /g, ', ');
  // several short questions on one page: every one is answered on its own, and the reason of the last tap is shown below
  function Rapid({ id, qs, cols = 4 }) {
    const ar = useAr(), [p, setP] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null);
    const why = last == null ? null : ar && qs[last][1] ? qs[last][1][p[last]] : qs[last][0].o[p[last]][1];
    return html`<div className="hf-la6-rp hf-in">${qs.map(([q], i) => html`<div key=${i} className=${q.o.length === 2 ? 'tf' : ''}><p className="q">${T((i + 1) + '. ' + q.q)} <small>${!q.src ? '' : shortSrc(q.src)}</small></p>
        <div className="os" style=${{ gridTemplateColumns: `repeat(${q.o.length === 2 ? 2 : [].concat(cols)[i] || [].concat(cols)[0]}, minmax(0,1fr))` }}>${q.o.map((o, j) => html`<button key=${j} className=${p[i] == null ? '' : j === q.a ? 'ok' : j === p[i] ? 'no' : ''} aria-pressed=${String(p[i] === j)} onClick=${() => { if (p[i] == null) setP(Object.assign({}, p, { [i]: j })); setLast(i); }}>${T(o[0])}</button>`)}</div></div>`)}
      <p className="w" dir=${ar ? 'rtl' : 'ltr'}>${why ? T((ar ? 'سؤال ' : 'Question ') + (last + 1) + ': ' + noref(why)) : ar ? 'اختار إجابة، والسبب هيظهر هنا.' : 'Pick an answer and the reason appears here.'}</p></div>`;
  }

  H.chapters.la[6] = {
    title: "Systems of Linear Equations: Cramer's Rule", kicker: 'Chapter 6', run: 'one column at a time',
    ar: { title: 'أنظمة المعادلات وقانون Cramer', kicker: 'الفصل 6', run: 'عمود ورا عمود' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Grow, Gap, Go } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en), L = x => Array.isArray(x) ? x[A ? 1 : 0] : x;
      const lec = kit.course.lectures.find(l => l.n === 6), arQ = ((window.AR && window.AR.la && window.AR.la.lectures && window.AR.la.lectures[6]) || {}).quiz || [];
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
          ${box('brain', 'Two friends buy from the same shop. One pays 5, the other pays 4, and each bill mixes two things whose prices you do not know. One bill is not enough to find the prices. Are two bills enough? <b>Always?</b>', 'اتنين صحاب اشتروا من نفس المحل. واحد دفع 5 والتاني 4، وكل فاتورة فيها نوعين انت مش عارف سعرهم. فاتورة واحدة ماتكفيش. طب فاتورتين يكفوا؟ <b>دايمًا؟</b>')}
          ${S('Usually yes, sometimes no. One determinant tells you which, before you solve anything. (Our story, not the slides\u2019.)', 'غالبًا آه، وساعات لأ. محدد واحد بيقولك أنهي فيهم قبل ما تحل أي حاجة. (القصة من عندنا.)')}
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('A misprint in the slides or the book, corrected, or a small addition of ours.', 'غلطة مطبوعة في السلايدز أو الكتاب واتصلّحت، أو إضافة صغيرة من عندنا.')}</span></div>
          </div>
          <${Grow} />
          ${hand('You need Lecture 5: the 2×2 and the 3×3 determinant.', 'محتاج من محاضرة 5: محدد ' + b('2×2') + ' ومحدد ' + b('3×3') + '.')}`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">6</span><span className="t">${A ? html`الفصل السادس<br/>أنظمة المعادلات` : html`Chapter six<br/>Systems of equations`}</span></div>
            <${Gap} h=${8} />${h1('Swap a Column, Find an Unknown', 'بدّل عمود، تلاقي مجهول')}</div>
          ${talk('dev', 'Three equations, three unknowns. I always get lost in the middle of the substitution.', 'تلات معادلات وتلات مجاهيل. أنا دايمًا بتوه في نص التعويض.')}
          ${talk('table', 'Then stop substituting. Give me the coefficients, compute <b>four determinants</b>, divide three times. Done.', 'يبقى بطّل تعويض. اديني المعاملات، احسب <b>أربع محددات</b>، واقسم تلات مرات. خلاص.', true)}
          ${S('A system to solve is a <b>written question</b> in the finals 2022/2023, 2023/2024 and 2025/2026 and in the midterm 2023/2024, and the formula itself is a choice question in every final.', 'حل نظام معادلات جه <b>سؤال مقالي</b> في فاينال ' + b('2022/2023') + ' و ' + b('2023/2024') + ' و ' + b('2025/2026') + ' وفي ميدتيرم ' + b('2023/2024') + '، والقانون نفسه بييجي اختياري في كل فاينال.')}
          ${hand('You will solve all of them here.', 'هتحلهم كلهم هنا.')}`, t('The words you need', 'الكلام اللي محتاجه')),

        page(html`
          ${h1('Speak the language', 'اتكلم بلغتهم')}
          ${def('<b>Linear equation</b>: the unknowns have the first power only and are not multiplied by each other, like ' + tex`2x-y=5` + '.', 'الـ <b>linear equation</b> (معادلة خطية): المجاهيل أس واحد بس ومش مضروبة في بعض، زي ' + tex`2x-y=5` + '.')}
          ${tb('auto 1fr', [[['system', 'الـ system'], ['a group of such equations that must <b>all be true together</b>', 'مجموعة معادلات لازم <b>تتحقق كلها مع بعض</b>']], [['to solve it', 'حلها'], ['find the values of <b>all</b> the unknowns', 'تجيب قيم <b>كل</b> المجاهيل']], [['coefficients', 'الـ coefficients'], ['the numbers in front of the unknowns', 'الأرقام اللي قدام المجاهيل']], [['constants', 'الـ constants'], ['the numbers alone on the right side', 'الأرقام اللي لوحدها على اليمين']]])}
          ${ex(['In ' + tex`2x-y=5`, 'في ' + tex`2x-y=5`], [['The coefficients are 2 and ' + tex`-1` + '. The constant is 5.', 'المعاملات 2 و ' + tex`-1` + '، والثابت 5.']], true)}
          ${watch('No number in front of y? The coefficient is not 0. It is <b>1</b>, or ' + tex`-1` + ' after a minus.', 'مفيش رقم قدام y؟ المعامل مش صفر، ده <b>1</b>، أو ' + tex`-1` + ' لو قبلها سالب.')}`),

        page(html`
          ${h2('A whole system in three letters', 'نظام كامل في تلات حروف')}
          ${def(texd`AX=B`, texd`AX=B`)}
          ${ex('', [texd`2x-y=5,\quad x+y=4`, texd`\begin{bmatrix}2&-1\\1&1\end{bmatrix}\begin{bmatrix}x\\y\end{bmatrix}=\begin{bmatrix}5\\4\end{bmatrix}`, ['Each row of A with the column X gives the left side of one equation: first row ' + tex`2\cdot x+(-1)\cdot y` + '.', 'كل صف من A مع عمود X بيدي الطرف الشمال لمعادلة: الصف الأول ' + tex`2\cdot x+(-1)\cdot y` + '.']], true)}
          ${tb('auto 1fr', [['A', ['the <b>coefficient matrix</b>. It must be a square matrix.', 'مصفوفة <b>المعاملات</b>، ولازم تبقى مربعة.']], ['X', ['the column matrix with the <b>variables</b>', 'عمود <b>المجاهيل</b>']], ['B', ['the column matrix with the <b>constants</b>, from the right side', 'عمود <b>الثوابت</b> اللي على يمين المعادلات']]])}
          ${S('How matrices are multiplied in general is in Lecture 8. Here AX = B is only a short way to write the system.', 'ضرب المصفوفات بشكل عام في المحاضرة 8. هنا دي مجرد كتابة مختصرة للنظام.')}`),

        page(own('o-1', [2, 4], /^InAX=Bforasystem/, /^Inasystemwiththeunknownsx,y,zoneequationisx\+z=4/)),

        page(html`
          ${h1('Who is Cramer?', 'مين Cramer ده؟')}
          ${def('<b>Cramer\u2019s rule</b> is one of the important methods applied to solve a system of equations. The values of the variables are calculated using the <b>determinants of matrices</b>. Thus it is also known as the <b>determinant method</b>.', 'الـ <b>Cramer\u2019s rule</b> طريقة مهمة لحل أنظمة المعادلات، وفيها قيم المجاهيل بتتحسب بالـ <b>determinants</b>. وعشان كده اسمها كمان <b>determinant method</b>.')}
          ${ol([['<b>When</b>: a linear system containing <b>as many equations as unknowns</b>.', '<b>إمتى</b>: نظام خطي فيه <b>عدد المعادلات زي عدد المجاهيل</b>.'], ['It is efficient whenever the system has a <b>unique solution</b>.', 'وشغال كويس لما النظام يبقى ليه <b>حل وحيد</b>.'], ['The solution comes from the determinant of the <b>coefficient matrix</b> and of matrices obtained from it by <b>replacing one column</b> with the column of the right-hand sides.', 'الحل بيطلع من محدد <b>مصفوفة المعاملات</b> ومحددات تانية بتيجي منها لما <b>نبدّل عمود واحد</b> بعمود الثوابت.']])}
          ${ex(['The name', 'الاسم'], [['<b>Gabriel Cramer</b> (1704 to 1752) published it for an arbitrary number of unknowns in <b>1750</b>. The slide calls it the most commonly used formula for a system formed through matrices.', 'جاي من <b>Gabriel Cramer</b> (من 1704 لـ 1752)، نشرها لأي عدد مجاهيل سنة <b>1750</b>. والسلايد بتقول إنها أكتر قانون مستخدم لنظام مكتوب بالمصفوفات.']])}`, t('What Cramer\u2019s rule is', 'يعني إيه Cramer\u2019s rule')),

        page(own('o-2', [2, 1], /^Cramer'sruleisalsoknownas/, /^Cramer'srulegivesthesolution/)),

        page(html`
          ${h1('The rule itself', 'القانون نفسه')}
          ${S('n variables ' + tex`x_1,x_2,\dots,x_n` + ', written ' + tex`AX=B` + '. Find the determinants ' + tex`D=|A|,\ D_{x_1},\dots,D_{x_n}` + '.', 'عندك n مجهول ' + tex`x_1,x_2,\dots,x_n` + ' على شكل ' + tex`AX=B` + '. احسب المحددات ' + tex`D=|A|,\ D_{x_1},\dots,D_{x_n}` + '.')}
          ${def(tex`D_{x_i}` + ' is the same determinant as D, but its <b>ith column is replaced with B</b>. The other columns stay.' + texd`x_1=\frac{D_{x_1}}{D},\ \dots,\ x_n=\frac{D_{x_n}}{D}` + 'where <b>D is not equal to 0</b>.', 'الـ ' + tex`D_{x_i}` + ' هو نفس D بالظبط، بس <b>العمود رقم i مكانه عمود الثوابت B</b>، وباقي الأعمدة زي ما هي.' + texd`x_1=\frac{D_{x_1}}{D},\ \dots,\ x_n=\frac{D_{x_n}}{D}` + 'بشرط إن <b>D مش صفر</b>.')}
          ${ex(['The exams, the section and the book write Δ in place of D', 'الامتحانات والسكشن والكتاب بيكتبوا Δ بدل D'], [texd`x=\frac{\Delta x}{\Delta},\quad y=\frac{\Delta y}{\Delta},\quad z=\frac{\Delta z}{\Delta}`], true)}
          ${hand('Each unknown has its own determinant on top, always Δ below.', 'كل مجهول فوق محدده هو، وتحت دايمًا Δ.')}`, t('The formula', 'القانون')),

        page(html`
          ${h2('Where do the constants stand?', 'الثوابت تقف فين؟')}
          ${tb('auto 1fr', [[['Determinant', 'المحدد'], ['Column of the constants', 'عمود الثوابت']], [tex`D` + ', ' + tex`\Delta`, ['none, only coefficients', 'ولا عمود، معاملات بس']], [tex`D_x` + ', ' + tex`\Delta x`, ['column <b>1</b>', 'العمود <b>1</b>']], [tex`D_y` + ', ' + tex`\Delta y`, ['column <b>2</b>', 'العمود <b>2</b>']], [tex`D_z` + ', ' + tex`\Delta z`, ['column <b>3</b>', 'العمود <b>3</b>']]], true)}
          ${own('o-3', 2, /^ToformDy/)}`),

        page(html`${exam(mq('q-form', /^ThesolutionbyusingCramer'srule/))}
          ${hand('Look for one Δ below, and the same letter on both sides.', 'دوّر على Δ واحدة تحت، ونفس الحرف في الناحيتين.')}`),

page(html`
          ${h2('Two equations', 'معادلتين')}
          ${ex(['The system', 'النظام'], [texd`a_1x+b_1y=c_1`, texd`a_2x+b_2y=c_2`, texd`\begin{bmatrix}a_1&b_1\\a_2&b_2\end{bmatrix}\begin{bmatrix}x\\y\end{bmatrix}=\begin{bmatrix}c_1\\c_2\end{bmatrix}`])}
          ${ex(['Three determinants', 'تلات محددات'], [texd`D=\begin{vmatrix}a_1&b_1\\a_2&b_2\end{vmatrix}=a_1b_2-a_2b_1`, texd`D_x=\begin{vmatrix}c_1&b_1\\c_2&b_2\end{vmatrix}=c_1b_2-c_2b_1`, texd`D_y=\begin{vmatrix}a_1&c_1\\a_2&c_2\end{vmatrix}=a_1c_2-a_2c_1`], true)}
          ${ex(['Two divisions', 'قسمتين'], [texd`x=\frac{D_x}{D},\qquad y=\frac{D_y}{D}`], true)}`, t('Cramer 2×2', 'قانون Cramer لمعادلتين')),

        page(html`
          ${h2('The lecture example', 'مثال المحاضرة')}
          ${ex(['Solve ' + tex`2x-y=5` + ' and ' + tex`x+y=4`, 'حل ' + tex`2x-y=5` + ' و ' + tex`x+y=4`], [texd`D=\begin{vmatrix}2&-1\\1&1\end{vmatrix}=2(1)-(-1)(1)=3`, [tex`D\ne0` + ', so the system has a <b>unique solution</b>.', 'هنا ' + tex`D\ne0` + '، يبقى فيه <b>حل وحيد</b>.'], texd`D_x=\begin{vmatrix}5&-1\\4&1\end{vmatrix}=5(1)-(-1)(4)=9`, texd`D_y=\begin{vmatrix}2&5\\1&4\end{vmatrix}=2(4)-5(1)=3`, texd`x=\frac93=3,\qquad y=\frac33=1`], true)}
          ${ex(['Check in both equations', 'اتأكد في المعادلتين'], [texd`2(3)-1=5,\qquad 3+1=4`])}
          ${watch('The number 9 is ' + tex`D_x` + ', <b>not x</b>. Many answers stop one step early.', 'الرقم 9 ده ' + tex`D_x` + ' <b>مش x</b>. ناس كتير بتقف قبل الآخر بخطوة.')}`),

        page(fig('la-lines', 'Two lines and the point Cramer finds ‡', 'خطين والنقطة اللي Cramer بيلاقيها ‡')),

        page(html`
          ${h2('Midterm 2023/2024: your turn', 'ميدتيرم ' + b('2023/2024') + ': دورك')}
          ${ex(['Solve by using Cramer\u2019s method', 'حل بطريقة Cramer'], [texd`x_1+3x_2=5`, texd`2x_1+2x_2=6`], true)}
          <${K.Reveal} id="rv-mid" label=${t('Show the solution', 'ورّيني الحل')}>
            ${ex('', [texd`\Delta=\begin{vmatrix}1&3\\2&2\end{vmatrix}=2-6=-4\ne0`, texd`\Delta x_1=\begin{vmatrix}5&3\\6&2\end{vmatrix}=10-18=-8`, texd`\Delta x_2=\begin{vmatrix}1&5\\2&6\end{vmatrix}=6-10=-4`, texd`x_1=\frac{-8}{-4}=2,\quad x_2=\frac{-4}{-4}=1`, ['Check: ' + tex`2+3(1)=5` + ' and ' + tex`2(2)+2(1)=6` + '.', 'اتأكد: ' + tex`2+3(1)=5` + ' و ' + tex`2(2)+2(1)=6` + '.']])}
          </${K.Reveal}>
          ${hand('Minus over minus is plus.', 'سالب على سالب بموجب.')}`),

        page(html`${exam(rq('r-2', [2], /^Thesystem2x−y=5/), LEC)}
          ${own('o-4', [2], /^Solve3x\+2y=12/)}`),

        page(html`
          ${h1('Three equations', 'تلات معادلات')}
          ${ex('', [texd`a_1x+b_1y+c_1z=d_1`, texd`a_2x+b_2y+c_2z=d_2`, texd`a_3x+b_3y+c_3z=d_3`, texd`D=|A|=\begin{vmatrix}a_1&b_1&c_1\\a_2&b_2&c_2\\a_3&b_3&c_3\end{vmatrix}`], true)}
          ${S('Now the constants are the <b>d</b> column. It moves from column 1 to column 2 to column 3.', 'هنا الثوابت هي عمود <b>d</b>، وبيتنقل من العمود 1 لـ 2 لـ 3.')}
          ${ex(['For example, for y', 'مثلًا، عشان y'], [texd`D_y=\begin{vmatrix}a_1&d_1&c_1\\a_2&d_2&c_2\\a_3&d_3&c_3\end{vmatrix}`], true)}`, t('Cramer 3×3', 'قانون Cramer لتلات معادلات')),

        page(html`
          ${ex(['The other two', 'الاتنين الباقيين'], [texd`D_x=\begin{vmatrix}d_1&b_1&c_1\\d_2&b_2&c_2\\d_3&b_3&c_3\end{vmatrix}`, texd`D_z=\begin{vmatrix}a_1&b_1&d_1\\a_2&b_2&d_2\\a_3&b_3&d_3\end{vmatrix}`], true)}
          ${def(texd`x=\frac{D_x}{D},\quad y=\frac{D_y}{D},\quad z=\frac{D_z}{D}` + 'with ' + tex`D\ne0`, texd`x=\frac{D_x}{D},\quad y=\frac{D_y}{D},\quad z=\frac{D_z}{D}` + 'بشرط ' + tex`D\ne0`)}
          ${S('That is <b>four</b> 3×3 determinants. Use the first row or the diagonal rule of Lecture 5.', 'يعني <b>أربع</b> محددات ' + b('3×3') + '. احسبهم بالصف الأول أو بطريقة الأقطار من المحاضرة 5.')}`),

        page(html`
          ${tb('1fr 1fr', [[['Lecture example', 'مثال المحاضرة'], ['Arranged', 'بعد الترتيب']], [tex`x+y+z=6`, tex`x+y+z=6`], [tex`y+3z=11`, tex`y+3z=11`], [tex`x+z=2y`, tex`x-2y+z=0`]], true)}
          ${tb('auto auto 1fr', [[tex`D`, tex`\begin{vmatrix}1&1&1\\0&1&3\\1&-2&1\end{vmatrix}`, tex`7+3-1` + '<br>' + tex`=9`], [tex`D_x`, tex`\begin{vmatrix}6&1&1\\11&1&3\\0&-2&1\end{vmatrix}`, tex`42-11-22` + '<br>' + tex`=9` + '<br><b>' + tex`x=\frac{9}{9}` + tex`=1` + '</b>'], [tex`D_y`, tex`\begin{vmatrix}1&6&1\\0&11&3\\1&0&1\end{vmatrix}`, tex`11+18-11` + '<br>' + tex`=18` + '<br><b>' + tex`y=\frac{18}{9}` + tex`=2` + '</b>'], [tex`D_z`, tex`\begin{vmatrix}1&1&6\\0&1&11\\1&-2&0\end{vmatrix}`, tex`22+11-6` + '<br>' + tex`=27` + '<br><b>' + tex`z=\frac{27}{9}` + tex`=3` + '</b>']])}`),

        page(html`
          ${ex(['What happened on that page', 'إيه اللي حصل في الصفحة دي'], [[tex`x+z=2y` + ' was written ' + tex`x-2y+z=0` + '.', 'المعادلة ' + tex`x+z=2y` + ' اتكتبت ' + tex`x-2y+z=0` + '.'], ['The second equation has <b>no x</b>, so its coefficient is <b>0</b>.', 'المعادلة التانية <b>مفيهاش x</b>، يبقى معاملها <b>صفر</b>.'], texd`\begin{bmatrix}1&1&1\\0&1&3\\1&-2&1\end{bmatrix}\begin{bmatrix}x\\y\\z\end{bmatrix}=\begin{bmatrix}6\\11\\0\end{bmatrix}`, [tex`D=9\ne0` + ', so the solution is unique.', 'والـ ' + tex`D=9\ne0` + '، يبقى الحل وحيد.']], true)}
          ${ex(['Check', 'اتأكد'], [tex`1+2+3=6` + ' &nbsp; ' + tex`2+9=11` + ' &nbsp; ' + tex`1+3=2(2)`])}
          ${exam(rq('r-dy', 4, /^Forthesystemx\+y\+z=6,y\+3z=11/), LEC)}`),

        page(fig('la-swap', 'The constants walk through the columns', 'الثوابت بتتنقل من عمود لعمود')),

page(html`
          ${h1('Arrange first!', 'رتّب الأول!')}
          ${S('The sheet and the finals write the equations in a <b>mixed order</b>. The rule works only after this:', 'الشيت والفاينال بيكتبوا المعادلات <b>ملخبطة</b>. والقانون مش هيشتغل غير بعد ده:')}
          ${ol([['All unknowns on the left, in the <b>same order</b> in every equation.', 'كل المجاهيل شمال، <b>وبنفس الترتيب</b> في كل المعادلات.'], ['The constant <b>alone on the right</b>.', 'الثابت <b>لوحده يمين</b>.'], ['A missing unknown gets the coefficient <b>0</b>.', 'المجهول الناقص معامله <b>صفر</b>.'], ['A term that crosses the = sign <b>changes its sign</b>.', 'أي حد يعدّي علامة اليساوي <b>إشارته تتعكس</b>.']])}
          ${ex(['Sheet 7, system 3', 'الشيت، النظام 3'], [texd`4c=-12-a-2b`, ['becomes', 'بتبقى'], texd`a+2b+4c=-12`], true)}
          ${talk('lens', 'A wrong sign here makes all four determinants wrong. Spend the extra minute.', 'إشارة غلط هنا تبوّظ الأربع محددات. خد دقيقة زيادة.')}`, t('Arrange the equations', 'رتّب المعادلات')),

        page(fig('la-arrange', 'Three moves, then the matrix', 'تلات حركات وبعدها المصفوفة')),

        page(own('o-5', [2, 4], /^Theequation2y=7−3x\+z/, /^Thedeterminantofthecoefficientsof3a/)),

        page(html`
          ${tb('1fr 1fr', [[['Sheet 7, system 3', 'الشيت، النظام 3'], ['Arranged', 'بعد الترتيب']], [tex`3a-b-5c=22`, tex`3a-b-5c=22`], [tex`4c=-12-a-2b`, tex`a+2b+4c=-12`], [tex`2a-19=6b+3c`, tex`2a-6b-3c=19`]], true)}
          ${tb('auto auto 1fr', [[tex`\Delta`, tex`\begin{vmatrix}3&-1&-5\\1&2&4\\2&-6&-3\end{vmatrix}`, tex`54-11+50` + '<br>' + tex`=93`], [tex`\Delta a`, tex`\begin{vmatrix}22&-1&-5\\-12&2&4\\19&-6&-3\end{vmatrix}`, tex`396-40-170` + '<br>' + tex`=186` + '<br><b>' + tex`a=\frac{186}{93}` + tex`=2` + '</b>'], [tex`\Delta b`, tex`\begin{vmatrix}3&22&-5\\1&-12&4\\2&19&-3\end{vmatrix}`, tex`-120+242-215` + '<br>' + tex`=-93` + '<br><b>' + tex`b=\frac{-93}{93}` + tex`=-1` + '</b>'], [tex`\Delta c`, tex`\begin{vmatrix}3&-1&22\\1&2&-12\\2&-6&19\end{vmatrix}`, tex`-102+43-220` + '<br>' + tex`=-279` + '<br><b>' + tex`c=\frac{-279}{93}` + tex`=-3` + '</b>']])}`, t('Sheet 7, system 3', 'النظام 3 في الشيت')),

        page(html`
          ${ex(['System 3 again: also Final 2022/2023', 'النظام 3 تاني: جه كمان في فاينال ' + b('2022/2023')], [['Check in the first equation:', 'اتأكد في أول معادلة:'], texd`3(2)-(-1)-5(-3)=22`], true)}
          <${Box} kind="exam" title=${t('Order of work in the exam', 'ترتيب الحل في الامتحان')}>${ol([['Write the <b>arranged</b> system.', 'اكتب النظام <b>مترتب</b>.'], ['Compute Δ and <b>write</b> ' + tex`\Delta\ne0` + '.', 'احسب Δ و <b>اكتب</b> ' + tex`\Delta\ne0` + '.'], ['Compute the other determinants.', 'احسب باقي المحددات.'], ['Divide.', 'اقسم.'], ['Put the answer in <b>one equation</b> to check.', 'عوّض في <b>معادلة</b> واتأكد.']])}</${Box}>
          ${watch('If you use Δ or D, <b>keep the same letter</b> to the end.', 'لو بدأت بـ Δ أو D <b>كمّل بنفس الحرف</b> للآخر.')}`),

        page(html`
          ${ex(['Final 2025/2026 (10 marks)', 'فاينال ' + b('2025/2026') + ' (10 درجات)'], [texd`x+2y+3z=9`, texd`2x+3y+z=8`, texd`3x+y+2z=10`], true)}
          ${tb('auto auto 1fr', [[tex`\Delta`, tex`\begin{vmatrix}1&2&3\\2&3&1\\3&1&2\end{vmatrix}`, tex`5-2-21` + '<br>' + tex`=-18`], [tex`\Delta x`, tex`\begin{vmatrix}9&2&3\\8&3&1\\10&1&2\end{vmatrix}`, tex`45-12-66` + '<br>' + tex`=-33` + '<br><b>' + tex`x=\frac{-33}{-18}` + tex`=\frac{11}{6}` + '</b>'], [tex`\Delta y`, tex`\begin{vmatrix}1&9&3\\2&8&1\\3&10&2\end{vmatrix}`, tex`6-9-12` + '<br>' + tex`=-15` + '<br><b>' + tex`y=\frac{-15}{-18}` + tex`=\frac{5}{6}` + '</b>'], [tex`\Delta z`, tex`\begin{vmatrix}1&2&9\\2&3&8\\3&1&10\end{vmatrix}`, tex`22+8-63` + '<br>' + tex`=-33` + '<br><b>' + tex`z=\frac{-33}{-18}` + tex`=\frac{11}{6}` + '</b>']])}`, t('Systems from the finals', 'أنظمة من الفاينالات')),

        page(html`
          ${ex(['Final 2025/2026: fractions are fine', 'فاينال ' + b('2025/2026') + ': الكسور عادي'], [texd`\frac{-33}{-18}=\frac{11}{6},\quad\frac{-15}{-18}=\frac56`, ['Check in the first equation:', 'اتأكد في أول معادلة:'], texd`\frac{11}{6}+\frac{10}{6}+\frac{33}{6}=\frac{54}{6}=9`], true)}
          <${Dumb} qa=${A ? [['السؤال ما قالش أحل بأنهي طريقة. أستخدم Cramer؟', 'آه. طالما مفيش طريقة مطلوبة، Cramer كويس.'], ['الناتج طلع كسر. يبقى أنا غلطان؟', 'مش شرط. عوّض في معادلة: لو ظبطت يبقى حلك صح.'], ['لازم أقسم وأكتب رقم عشري؟', 'لأ، الكسر المختصر أدق.']] : [['The question did not name a method. May I use Cramer?', 'Yes. When no method is required, Cramer\u2019s rule is fine.'], ['My answer is a fraction. Did I make a mistake?', 'Not necessarily. Put it in one equation: if it fits, it is right.'], ['Must I write a decimal?', 'No. The simplified fraction is exact.']]} />`),

        page(html`
          ${ex(['Final 2023/2024 (5 marks)', 'فاينال ' + b('2023/2024') + ' (5 درجات)'], [texd`5x+3y+4z=-3`, texd`4x-6y-6z=6`, texd`6x+z=-3`], true)}
          ${tb('auto auto 1fr', [[tex`\Delta`, tex`\begin{vmatrix}5&3&4\\4&-6&-6\\6&0&1\end{vmatrix}`, tex`-30-120+144` + '<br>' + tex`=-6`], [tex`\Delta x`, tex`\begin{vmatrix}-3&3&4\\6&-6&-6\\-3&0&1\end{vmatrix}`, tex`18+36-72` + '<br>' + tex`=-18` + '<br><b>' + tex`x=\frac{-18}{-6}` + tex`=3` + '</b>'], [tex`\Delta y`, tex`\begin{vmatrix}5&-3&4\\4&6&-6\\6&-3&1\end{vmatrix}`, tex`-60+120-192` + '<br>' + tex`=-132` + '<br><b>' + tex`y=\frac{-132}{-6}` + tex`=22` + '</b>'], [tex`\Delta z`, tex`\begin{vmatrix}5&3&-3\\4&-6&6\\6&0&-3\end{vmatrix}`, tex`90+144-108` + '<br>' + tex`=126` + '<br><b>' + tex`z=\frac{126}{-6}` + tex`=-21` + '</b>']])}`),

        page(html`
          ${ex(['Final 2023/2024: the hidden 0', 'فاينال ' + b('2023/2024') + ': الصفر المستخبي'], [[tex`6x+z=-3` + ' has no y: its row is 6, <b>0</b>, 1.', 'المعادلة ' + tex`6x+z=-3` + ' مفيهاش y: الصف بتاعها 6 و <b>0</b> و 1.'], ['Check:', 'اتأكد:'], texd`5(3)+3(22)+4(-21)=-3`], true)}
          ${pencil('Which row does each equation give? Order x, y, z.', 'كل معادلة بتدي أنهي صف؟ الترتيب x ثم y ثم z.', html`<${Match} id="m-row" left=${[tex`x+z=2y`, tex`y+3z=11`, tex`z=4-x`, tex`2y=x+z+1`]} right=${['1, 0, 1', '1, −2, 1', '−1, 2, −1', '0, 1, 3']} answer=${[1, 3, 0, 2]} />`)}`),

page(html`
          ${h1('Sheet 7: ten systems', 'الشيت السابع: عشر أنظمة')}
          ${S('The sheet asks: <b>solve the system by using Cramer\u2019s Rule</b>. System 3 is done. Now the two small ones.', 'المطلوب: <b>حل النظام بقانون Cramer</b>. النظام 3 خلص. نبدأ بالاتنين الصغيرين.')}
          ${ex(['System 1', 'النظام 1'], [texd`5x-9y=7,\quad -3x+7y=-5`, texd`\Delta=\begin{vmatrix}5&-9\\-3&7\end{vmatrix}=35-27=8`, texd`\Delta x=\begin{vmatrix}7&-9\\-5&7\end{vmatrix}=49-45=4`, texd`\Delta y=\begin{vmatrix}5&7\\-3&-5\end{vmatrix}=-25+21=-4`, texd`x=\frac48=\frac12,\quad y=\frac{-4}{8}=-\frac12`, ['Check: ' + tex`5(\tfrac12)-9(-\tfrac12)=7`, 'اتأكد: ' + tex`5(\tfrac12)-9(-\tfrac12)=7`]], true)}`, t('Sheet 7', 'الشيت السابع')),

        page(html`
          ${ex(['System 2 (section)', 'النظام 2 (السكشن)'], [texd`2x+3y=0,\quad x+y=-1`, texd`\Delta=\begin{vmatrix}2&3\\1&1\end{vmatrix}=2-3=-1`, texd`\Delta x=\begin{vmatrix}0&3\\-1&1\end{vmatrix}=0+3=3`, texd`\Delta y=\begin{vmatrix}2&0\\1&-1\end{vmatrix}=-2+0=-2`, texd`x=\frac{3}{-1}=-3,\quad y=\frac{-2}{-1}=2`], true)}
          ${talk('dev', 'Why is there a 0 in both ' + tex`\Delta x` + ' and ' + tex`\Delta y` + '?', 'ليه فيه صفر في ' + tex`\Delta x` + ' وفي ' + tex`\Delta y` + '؟')}
          ${talk('lens', 'The constants are 0 and ' + tex`-1` + '. A constant of 0 is copied like any other number.', 'لأن الثوابت 0 و ' + tex`-1` + '. الثابت لو صفر بيتنقل زي أي رقم.', true)}`),

        page(html`${exam(rq('r-s12', 2, /^SolvethesystembyusingCramer'sRule:5x−9y/, /^SolvethesystembyusingCramer'sRule:2x\+3y/), SHEET)}`),

        page(html`
          ${tb('1fr 1fr', [[['Sheet 7, system 4', 'الشيت، النظام 4'], ['Arranged', 'بعد الترتيب']], [tex`u=10+4v-8w`, tex`u-4v+8w=10`], [tex`-4u+6v-2w=-35`, tex`-4u+6v-2w=-35`], [tex`29+4w=8u+2v`, tex`8u+2v-4w=29`]], true)}
          ${tb('auto auto 1fr', [[tex`\Delta`, tex`\begin{vmatrix}1&-4&8\\-4&6&-2\\8&2&-4\end{vmatrix}`, tex`-20+128-448` + '<br>' + tex`=-340`], [tex`\Delta u`, tex`\begin{vmatrix}10&-4&8\\-35&6&-2\\29&2&-4\end{vmatrix}`, tex`-200+792-1952` + '<br>' + tex`=-1360` + '<br><b>' + tex`u=\frac{-1360}{-340}` + tex`=4` + '</b>'], [tex`\Delta v`, tex`\begin{vmatrix}1&10&8\\-4&-35&-2\\8&29&-4\end{vmatrix}`, tex`198-320+1312` + '<br>' + tex`=1190` + '<br><b>' + tex`v=\frac{1190}{-340}` + tex`=-\frac{7}{2}` + '</b>'], [tex`\Delta w`, tex`\begin{vmatrix}1&-4&10\\-4&6&-35\\8&2&29\end{vmatrix}`, tex`244+656-560` + '<br>' + tex`=340` + '<br><b>' + tex`w=\frac{340}{-340}` + tex`=-1` + '</b>']])}`),

        page(html`
          ${ex(['System 4 on the board: the diagonal rule for Δ', 'النظام 4 على السبورة: Δ بطريقة الأقطار'], [texd`\Delta=[-24+64-64]-[-64-4+384]`, texd`=-24-316=-340`], true)}
          ${S('The board finishes only u. The page before has all of it, by the first row. Both ways give the same Δ.', 'السبورة كمّلت u بس. والصفحة اللي قبل دي فيها الحل كله بالصف الأول. والطريقتين طلعوا نفس Δ.')}
          ${talk('dev', '−7/2 for v? It looks wrong.', 'الـ v طلعت ' + b('−7/2') + '؟ شكلها غلط.')}
          ${talk('lens', 'Test it in the third equation: ' + tex`8(4)+2(-\tfrac72)-4(-1)=29` + '. It fits.', 'جرّبها في المعادلة التالتة: ' + tex`8(4)+2(-\tfrac72)-4(-1)=29` + '. ظبطت.', true)}`),

        page(html`
          ${tb('1fr 1fr', [[['Sheet 7, system 5', 'الشيت، النظام 5'], ['Arranged', 'بعد الترتيب']], [tex`3y-z=13-7x`, tex`7x+3y-z=13`], [tex`9y+x+2z=19`, tex`x+9y+2z=19`], [tex`-4x+14=5y-z`, tex`-4x-5y+z=-14`]], true)}
          ${tb('auto auto 1fr', [[tex`\Delta`, tex`\begin{vmatrix}7&3&-1\\1&9&2\\-4&-5&1\end{vmatrix}`, tex`133-27-31` + '<br>' + tex`=75`], [tex`\Delta x`, tex`\begin{vmatrix}13&3&-1\\19&9&2\\-14&-5&1\end{vmatrix}`, tex`247-141-31` + '<br>' + tex`=75` + '<br><b>' + tex`x=\frac{75}{75}` + tex`=1` + '</b>'], [tex`\Delta y`, tex`\begin{vmatrix}7&13&-1\\1&19&2\\-4&-14&1\end{vmatrix}`, tex`329-117-62` + '<br>' + tex`=150` + '<br><b>' + tex`y=\frac{150}{75}` + tex`=2` + '</b>'], [tex`\Delta z`, tex`\begin{vmatrix}7&3&13\\1&9&19\\-4&-5&-14\end{vmatrix}`, tex`-217-186+403` + '<br>' + tex`=0` + '<br><b>' + tex`z=\frac{0}{75}` + tex`=0` + '</b>']])}`),

        page(html`
          ${tb('1fr 1fr', [[['Sheet 7, system 6', 'الشيت، النظام 6'], ['Arranged', 'بعد الترتيب']], [tex`2s-3t-u=-33`, tex`2s-3t-u=-33`], [tex`s+t=16-u`, tex`s+t+u=16`], [tex`-t=47-3s-4u`, tex`3s-t+4u=47`]], true)}
          ${tb('auto auto 1fr', [[tex`\Delta`, tex`\begin{vmatrix}2&-3&-1\\1&1&1\\3&-1&4\end{vmatrix}`, tex`10+3+4` + '<br>' + tex`=17`], [tex`\Delta s`, tex`\begin{vmatrix}-33&-3&-1\\16&1&1\\47&-1&4\end{vmatrix}`, tex`-165+51+63` + '<br>' + tex`=-51` + '<br><b>' + tex`s=\frac{-51}{17}` + tex`=-3` + '</b>'], [tex`\Delta t`, tex`\begin{vmatrix}2&-33&-1\\1&16&1\\3&47&4\end{vmatrix}`, tex`34+33+1` + '<br>' + tex`=68` + '<br><b>' + tex`t=\frac{68}{17}` + tex`=4` + '</b>'], [tex`\Delta u`, tex`\begin{vmatrix}2&-3&-33\\1&1&16\\3&-1&47\end{vmatrix}`, tex`126-3+132` + '<br>' + tex`=255` + '<br><b>' + tex`u=\frac{255}{17}` + tex`=15` + '</b>']])}`),

        page(html`${exam(rq('r-s6', 1, /^SolvethesystembyusingCramer'sRule:2s−3t/), SHEET)}
          ${ex(['Checks for systems 5 and 6', 'مراجعة النظامين 5 و 6'], [texd`1+9(2)+2(0)=19`, texd`-3+4+15=16`])}`),

        page(html`
          ${tb('1fr 1fr', [[['Sheet 7, system 7', 'الشيت، النظام 7'], ['Arranged', 'بعد الترتيب']], [tex`-6p-4q+3r=11`, tex`-6p-4q+3r=11`], [tex`10q-2r+23=4p`, tex`-4p+10q-2r=-23`], [tex`r-9=3q-p`, tex`p-3q+r=9`]], true)}
          ${tb('auto auto 1fr', [[tex`\Delta`, tex`\begin{vmatrix}-6&-4&3\\-4&10&-2\\1&-3&1\end{vmatrix}`, tex`-24-8+6` + '<br>' + tex`=-26`], [tex`\Delta p`, tex`\begin{vmatrix}11&-4&3\\-23&10&-2\\9&-3&1\end{vmatrix}`, tex`44-20-63` + '<br>' + tex`=-39` + '<br><b>' + tex`p=\frac{-39}{-26}` + tex`=\frac{3}{2}` + '</b>'], [tex`\Delta q`, tex`\begin{vmatrix}-6&11&3\\-4&-23&-2\\1&9&1\end{vmatrix}`, tex`30+22-39` + '<br>' + tex`=13` + '<br><b>' + tex`q=\frac{13}{-26}` + tex`=-\frac{1}{2}` + '</b>'], [tex`\Delta r`, tex`\begin{vmatrix}-6&-4&11\\-4&10&-23\\1&-3&9\end{vmatrix}`, tex`-126-52+22` + '<br>' + tex`=-156` + '<br><b>' + tex`r=\frac{-156}{-26}` + tex`=6` + '</b>']])}`),

        page(html`
          ${tb('1fr 1fr', [[['System 8 (order w, x, y)', 'النظام 8 (الترتيب w ثم x ثم y)'], ['Arranged', 'بعد الترتيب']], [tex`2w-x+y=0`, tex`2w-x+y=0`], [tex`x-w+3y=-21`, tex`-w+x+3y=-21`], [tex`-x-y=13+w`, tex`-w-x-y=13`]], true)}
          ${tb('auto auto 1fr', [[tex`\Delta`, tex`\begin{vmatrix}2&-1&1\\-1&1&3\\-1&-1&-1\end{vmatrix}`, tex`4+4+2` + '<br>' + tex`=10`], [tex`\Delta w`, tex`\begin{vmatrix}0&-1&1\\-21&1&3\\13&-1&-1\end{vmatrix}`, tex`0-18+8` + '<br>' + tex`=-10` + '<br><b>' + tex`w=\frac{-10}{10}` + tex`=-1` + '</b>'], [tex`\Delta x`, tex`\begin{vmatrix}2&0&1\\-1&-21&3\\-1&13&-1\end{vmatrix}`, tex`-36+0-34` + '<br>' + tex`=-70` + '<br><b>' + tex`x=\frac{-70}{10}` + tex`=-7` + '</b>'], [tex`\Delta y`, tex`\begin{vmatrix}2&-1&0\\-1&1&-21\\-1&-1&13\end{vmatrix}`, tex`-16-34+0` + '<br>' + tex`=-50` + '<br><b>' + tex`y=\frac{-50}{10}` + tex`=-5` + '</b>']])}`),

        page(html`
          ${tb('1fr 1fr', [[['Sheet 7, system 9', 'الشيت، النظام 9'], ['Arranged', 'بعد الترتيب']], [tex`-19=4b-5c+9d`, tex`4b-5c+9d=-19`], [tex`d+6b=9+2c`, tex`6b-2c+d=9`], [tex`3c-2b+8d=-28`, tex`-2b+3c+8d=-28`]], true)}
          ${tb('auto auto 1fr', [[tex`\Delta`, tex`\begin{vmatrix}4&-5&9\\6&-2&1\\-2&3&8\end{vmatrix}`, tex`-76+250+126` + '<br>' + tex`=300`], [tex`\Delta b`, tex`\begin{vmatrix}-19&-5&9\\9&-2&1\\-28&3&8\end{vmatrix}`, tex`361+500-261` + '<br>' + tex`=600` + '<br><b>' + tex`b=\frac{600}{300}` + tex`=2` + '</b>'], [tex`\Delta c`, tex`\begin{vmatrix}4&-19&9\\6&9&1\\-2&-28&8\end{vmatrix}`, tex`400+950-1350` + '<br>' + tex`=0` + '<br><b>' + tex`c=\frac{0}{300}` + tex`=0` + '</b>'], [tex`\Delta d`, tex`\begin{vmatrix}4&-5&-19\\6&-2&9\\-2&3&-28\end{vmatrix}`, tex`116-750-266` + '<br>' + tex`=-900` + '<br><b>' + tex`d=\frac{-900}{300}` + tex`=-3` + '</b>']])}`),

        page(html`
          ${tb('1fr 1fr', [[['Sheet 7, system 10', 'الشيت، النظام 10'], ['Arranged', 'بعد الترتيب']], [tex`r+2s=-25+t`, tex`r+2s-t=-25`], [tex`3r-s+2t=34`, tex`3r-s+2t=34`], [tex`-2s=27+t-2r`, tex`2r-2s-t=27`]], true)}
          ${tb('auto auto 1fr', [[tex`\Delta`, tex`\begin{vmatrix}1&2&-1\\3&-1&2\\2&-2&-1\end{vmatrix}`, tex`5+14+4` + '<br>' + tex`=23`], [tex`\Delta r`, tex`\begin{vmatrix}-25&2&-1\\34&-1&2\\27&-2&-1\end{vmatrix}`, tex`-125+176+41` + '<br>' + tex`=92` + '<br><b>' + tex`r=\frac{92}{23}` + tex`=4` + '</b>'], [tex`\Delta s`, tex`\begin{vmatrix}1&-25&-1\\3&34&2\\2&27&-1\end{vmatrix}`, tex`-88-175-13` + '<br>' + tex`=-276` + '<br><b>' + tex`s=\frac{-276}{23}` + tex`=-12` + '</b>'], [tex`\Delta t`, tex`\begin{vmatrix}1&2&-25\\3&-1&34\\2&-2&27\end{vmatrix}`, tex`41-26+100` + '<br>' + tex`=115` + '<br><b>' + tex`t=\frac{115}{23}` + tex`=5` + '</b>']])}`),

        page(html`${exam(rq('r-s10', 1, /^SolvethesystembyusingCramer'sRule:r\+2s/), SHEET)}
          ${ex(['Checks for systems 7, 8, 9 and 10', 'مراجعة الأنظمة 7 و 8 و 9 و 10'], [tex`\tfrac32+\tfrac32+6=9` + ' &nbsp;&nbsp; ' + tex`1+7+5=13`, tex`6(2)-0-3=9` + ' &nbsp;&nbsp; ' + tex`3(4)+12+2(5)=34`])}`),

        page(html`
          ${h2('What if D is 0?', 'ولو D بصفر؟')}
          ${tb('auto 1fr', [[tex`D\ne0`, ['exactly <b>one</b> solution, and Cramer\u2019s rule gives it', 'فيه <b>حل واحد بس</b>، و Cramer بيجيبه']], [tex`D=0`, ['the rule <b>cannot be used</b>: we cannot divide by 0. The system has <b>no solution</b> or <b>infinitely many</b> ‡.', 'القانون <b>مينفعش</b>: مفيش قسمة على صفر. والنظام يا إما <b>مالوش حل</b> يا إما <b>حلوله لا نهائية</b> ‡.']]])}
          ${S('Two small examples ‡, both with ' + tex`D=(1)(2)-(1)(2)=0` + ':', 'مثالين صغيرين ‡، والاتنين فيهم ' + tex`D=(1)(2)-(1)(2)=0` + ':')}
          ${ex([tex`x+y=3,\ \ 2x+2y=8`, tex`x+y=3,\ \ 2x+2y=8`], [['<b>No solution</b>: the second says ' + tex`x+y=4` + '.', '<b>مالوش حل</b>: التانية معناها ' + tex`x+y=4` + '.']], true)}
          ${ex([tex`x+y=3,\ \ 2x+2y=6`, tex`x+y=3,\ \ 2x+2y=6`], [['<b>Infinitely many</b>: the same equation twice.', '<b>حلول لا نهائية</b>: نفس المعادلة مرتين.']], true)}`, t('When D is 0', 'لو D بصفر')),

        page(fig('la-dzero', 'Watch D become 0 ‡', 'شوف D وهي بتبقى صفر ‡')),

        page(html`
          ${watch(tex`D_x=0` + ' is <b>not</b> a problem. If ' + tex`D\ne0` + ' and ' + tex`D_x=0` + ', then simply ' + tex`x=0` + ', like z in system 5.', 'لو ' + tex`D_x=0` + ' <b>مفيش مشكلة</b>. طالما ' + tex`D\ne0` + ' يبقى ' + tex`x=0` + ' عادي، زي z في النظام 5.')}
          ${own('o-6', [2, 4], /^IfD=0,Cramer/, /^Solvex\+y−z=0/)}`),

page(html`
          ${h1('From the course book: circuits', 'من الكتاب: الدواير الكهربية')}
          ${S('In circuit analysis the equations come from one of <b>Kirchhoff\u2019s laws</b> (nodal or mesh analysis) and have the form ' + tex`AX=B` + '.', 'في تحليل الدواير المعادلات بتيجي من قوانين <b>Kirchhoff</b> (nodal أو mesh analysis) وشكلها ' + tex`AX=B` + '.')}
          ${tb('auto 1fr', [['A', ['may be the resistance or conductance matrix', 'ممكن تبقى مصفوفة المقاومات أو الـ conductance']], ['X', ['the unknown currents or voltages', 'التيارات أو الجهود المجهولة']], ['B', ['the constants of the sources', 'ثوابت المصادر']]])}
          ${def(texd`x_i=\frac{\Delta_i}{\Delta_A}` + tex`\Delta_i` + ': replace the ith column by the b constants.', texd`x_i=\frac{\Delta_i}{\Delta_A}` + 'الـ ' + tex`\Delta_i` + ': بدّل العمود رقم i بالثوابت b.')}
          ${ex(['Expand ' + tex`\Delta_1` + ' by its first column: the same rule with cofactors', 'لو فكيت ' + tex`\Delta_1` + ' بالعمود الأول: نفس القاعدة بالـ cofactors'], [texd`x_1=\frac{\Delta_{11}}{\Delta_A}b_1+\frac{\Delta_{21}}{\Delta_A}b_2`, texd`+\dots+\frac{\Delta_{n1}}{\Delta_A}b_n`], true)}`, t('Book: a network', 'الكتاب: دايرة كهربا')),

        page(html`
          ${ex(['Book: a three-loop network', 'الكتاب: دايرة بتلات حلقات'], [texd`5i_1-2i_2-3i_3=10`, texd`-2i_1+4i_2-i_3=4`, texd`-3i_1-i_2+6i_3=-2`], true)}
          ${tb('auto auto 1fr', [[tex`\Delta`, tex`\begin{vmatrix}5&-2&-3\\-2&4&-1\\-3&-1&6\end{vmatrix}`, tex`115-30-42` + '<br>' + tex`=43`], [tex`\Delta_1`, tex`\begin{vmatrix}10&-2&-3\\4&4&-1\\-2&-1&6\end{vmatrix}`, tex`230+44-12` + '<br>' + tex`=262` + '<br><b>' + tex`i_1=\frac{262}{43}` + '</b>'], [tex`\Delta_2`, tex`\begin{vmatrix}5&10&-3\\-2&4&-1\\-3&-2&6\end{vmatrix}`, tex`110+150-48` + '<br>' + tex`=212` + '<br><b>' + tex`i_2=\frac{212}{43}` + '</b>'], [tex`\Delta_3`, tex`\begin{vmatrix}5&-2&10\\-2&4&4\\-3&-1&-2\end{vmatrix}`, tex`-20+32+140` + '<br>' + tex`=152` + '<br><b>' + tex`i_3=\frac{152}{43}` + '</b>']])}`),

        page(html`
          ${ex(['The currents', 'التيارات'], [texd`i_1=\tfrac{262}{43}=6.09\text{ A}`, texd`i_2=\tfrac{212}{43}=4.93\text{ A}`, texd`i_3=\tfrac{152}{43}=3.53\text{ A}`], true)}
          ${S('‡ The book prints 153 for ' + tex`\Delta_3` + '. It is 152, and its answer 3.53 is right.', '‡ الكتاب طابع 153 في ' + tex`\Delta_3` + '. الصح 152، والناتج 3.53 عنده صح.')}
          ${talk('elec', 'So I am an unknown in somebody\u2019s matrix?', 'يعني أنا مجهول في مصفوفة حد؟')}
          ${talk('table', 'You are the third column, dear.', 'انت العمود التالت يا حبيبي.', true)}`),

        page(html`
          ${h1('No determinants: Gauss', 'من غير محددات: Gauss')}
          ${def('<b>Gaussian elimination</b> reduces the array of coefficients to a <b>triangular</b> form. The last equation gives the last unknown, the others follow by <b>back-substitution</b>.', 'الـ <b>Gaussian elimination</b> بتحوّل المعاملات لشكل <b>مثلث</b>. آخر معادلة بتدي آخر مجهول، والباقي بالتعويض لورا <b>(back-substitution)</b>.')}
          ${def('<b>Gauss-Jordan</b> continues until only the diagonal is left (even further, a <b>unit matrix</b>), so the unknowns are read off directly.', 'أما <b>Gauss-Jordan</b> فبتكمّل لحد ما يفضل القطر بس (أو كمان <b>unit matrix</b>)، فتقرا المجاهيل على طول.')}
          ${ex(['The book\u2019s example', 'مثال الكتاب'], [texd`2x_1-4x_2+x_3=-9`, texd`4x_1+2x_2-3x_3=17`, texd`x_1-x_2+5x_3=-11`, texd`\left[\begin{array}{ccc|c}2&-4&1&-9\\4&2&-3&17\\1&-1&5&-11\end{array}\right]`], true)}`, t('Book: Gauss-Jordan', 'الكتاب: Gauss-Jordan')),

        page(html`
          ${ex(['Steps 1 and 2: ' + tex`R_2-2R_1` + ', ' + tex`R_3-\frac12R_1`, 'الخطوة 1 و 2: ' + tex`R_2-2R_1` + ' و ' + tex`R_3-\frac12R_1`], [texd`\left[\begin{array}{ccc|c}2&-4&1&-9\\0&10&-5&35\\0&1&\frac92&-\frac{13}{2}\end{array}\right]`], true)}
          ${ex(['Step 3: ' + tex`R_3-\frac{1}{10}R_2`, 'الخطوة 3: ' + tex`R_3-\frac{1}{10}R_2`], [texd`\left[\begin{array}{ccc|c}2&-4&1&-9\\0&10&-5&35\\0&0&5&-10\end{array}\right]`], true)}
          ${ex(['Back-substitution', 'التعويض لورا'], [texd`x_3=\tfrac{-10}{5}=-2`, texd`x_2=\tfrac{1}{10}(35+5(-2))=2.5`, texd`x_1=\tfrac12(-9+4(2.5)-(-2))=1.5`], true)}
          ${S('‡ The book prints ' + tex`35-5(-2)` + ', which would give 4.5. Its result 2.5 is right.', '‡ الكتاب طابع ' + tex`35-5(-2)` + ' ودي كانت هتدي 4.5. وناتجه 2.5 هو الصح.')}`),

        page(html`
          ${ex(['Gauss-Jordan goes on: ' + tex`R_1-\frac15R_3` + ', ' + tex`R_2+R_3`, 'نكمّل Gauss-Jordan: ' + tex`R_1-\frac15R_3` + ' و ' + tex`R_2+R_3`], [texd`\left[\begin{array}{ccc|c}2&-4&0&-7\\0&10&0&25\\0&0&5&-10\end{array}\right]`], true)}
          ${ex(['Then ' + tex`R_1+\frac{4}{10}R_2`, 'وبعدها ' + tex`R_1+\frac{4}{10}R_2`], [texd`\left[\begin{array}{ccc|c}2&0&0&3\\0&10&0&25\\0&0&5&-10\end{array}\right]`], true)}
          ${ex(['Divide each row by its diagonal element', 'اقسم كل صف على عنصر القطر بتاعه'], [texd`\left[\begin{array}{ccc|c}1&0&0&1.5\\0&1&0&2.5\\0&0&1&-2\end{array}\right]`, texd`x_1=1.5,\ \ x_2=2.5,\ \ x_3=-2`], true)}`),

        page(fig('la-gauss', 'Gauss-Jordan, step by step', 'طريقة Gauss-Jordan خطوة خطوة')),

        page(html`
          ${h1('Which one is faster?', 'مين الأسرع؟')}
          ${S('The book counts multiplications and divisions for n equations. Additions and subtractions take negligible computer time.', 'الكتاب بيعد عمليات الضرب والقسمة لعدد n معادلة. الجمع والطرح وقتهم مهمل.')}
          ${tb('auto 1fr', [['Cramer', ['about ' + tex`n^2\times n!`, 'حوالي ' + tex`n^2\times n!`]], [['inverse matrix', 'المعكوس'], ['slightly fewer, about ' + tex`(n^2-2n)\times n!` + ', almost the same time', 'أقل شوية، حوالي ' + tex`(n^2-2n)\times n!` + '، ونفس الوقت تقريبًا']], ['Gauss', tex`\frac{n^3}{3}+n^2-\frac n3`]])}
          ${tb('1fr 1fr 1fr', [[['Equations', 'المعادلات'], 'Cramer', 'Gauss'], ['2', ['exactly 8', 'بالظبط 8'], '6'], ['3', '51', '17'], ['100', ['about ' + tex`10^{162}`, 'حوالي ' + tex`10^{162}`], '343 300']], true)}
          ${S('‡ The book prints ' + tex`n^2/3` + ' for the first term of Gauss. Only ' + tex`n^3/3` + ' gives its own numbers.', '‡ الكتاب طابع أول حد في Gauss كده: ' + tex`n^2/3` + '. بس أرقامه نفسها مابتطلعش غير بـ ' + tex`n^3/3` + '.')}`, t('Book: which is faster', 'الكتاب: مين الأسرع')),

        page(fig('la-count', 'How much work is it?', 'الشغل قد إيه؟')),

        page(html`
          <${Fireside} sub=${t('Tonight: Cramer meets Gauss', 'الليلة: Cramer قصاد Gauss')} />
          <${Chat} names=${['Cramer', 'Gauss']} lines=${(A ? [
            [0, 'أنا قانون واحد: محدد على محدد. أسهل حاجة تتحفظ.'], [1, 'لحد كام معادلة؟'], [0, 'اتنين أو تلاتة... تمام جدًا.'], [1, 'و 100؟'], [0, 'حوالي ' + tex`10^{162}` + ' عملية.'], [1, 'يعني كمبيوتر بيعمل ' + tex`5\times10^6` + ' عملية في الثانية هياخد حوالي ' + tex`0.6\times10^{148}` + ' سنة.'], [0, 'وانت؟'], [1, 'أنا 343300 عملية بس.']
          ] : [
            [0, 'I am one formula: a determinant over a determinant. Nothing is easier to remember.'], [1, 'For how many equations?'], [0, 'Two or three... perfect.'], [1, 'And 100?'], [0, 'About ' + tex`10^{162}` + ' operations.'], [1, 'A fast computer doing ' + tex`5\times10^6` + ' per second needs about ' + tex`0.6\times10^{148}` + ' years.'], [0, 'And you?'], [1, 'Only 343 300 operations.']
          ])} />`),

        page(html`
          ${ol([['Cramer\u2019s rule and the inverse matrix are <b>not practicable for large sets</b> of equations.', 'قانون Cramer والمعكوس <b>مش عمليين مع عدد معادلات كبير</b>.'], ['For large sets use <b>Gauss elimination or Gauss-Jordan</b>.', 'مع الأعداد الكبيرة استخدم <b>Gauss أو Gauss-Jordan</b>.'], ['If ' + tex`\det A` + ' is small compared with the other determinants, dividing by a small number gives problems of <b>ill-conditioning</b>.', 'لو ' + tex`\det A` + ' صغير بالنسبة لباقي المحددات، القسمة على رقم صغير بتعمل مشكلة اسمها <b>ill-conditioning</b>.'], ['For the 2 or 3 equations of an exam, <b>Cramer\u2019s rule is fine</b>.', 'وفي الامتحان بمعادلتين أو تلاتة <b>Cramer كويس جدًا</b>.']])}
          ${pencil('Cramer or Gauss?', 'أنهي طريقة: Cramer ولا Gauss؟', html`<${Sort} id="s-cg" bins=${[['C', 'Cramer'], ['G', 'Gauss']]} items=${[[t('replace one column with B', 'بدّل عمود بالثوابت'), 0], [t('back-substitution', 'التعويض لورا'), 1], [t('the determinant method', 'اسمها determinant method'), 0], [t('needs a triangular form', 'محتاجة شكل مثلث'), 1]]} />`)}`),

        page(html`
          <${Bullets} items=${(A ? [
            'النظام بيتكتب ' + tex`AX=B` + ': معاملات في مجاهيل بتساوي ثوابت.', 'رتّب الأول: نفس الترتيب، الثابت يمين، والناقص <b>صفر</b>.', 'احسب Δ من المعاملات بس، و <b>اكتب</b> ' + tex`\Delta\ne0` + '.', 'الـ ' + tex`\Delta x` + ': الثوابت في العمود الأول. ' + tex`\Delta y` + ': التاني. ' + tex`\Delta z` + ': التالت.', 'القانون: ' + tex`x=\frac{\Delta x}{\Delta}` + '، وتحت <b>دايمًا</b> Δ.', 'عوّض في معادلة واتأكد.', 'لو ' + tex`\Delta=0` + ' القانون مينفعش: مفيش حل أو حلول لا نهائية ‡.', 'لو ' + tex`\Delta x=0` + ' بس: يبقى ' + tex`x=0` + ' وخلاص.', 'الـ Gauss بتوصل لمثلث، و Gauss-Jordan بتكمّل لحد القطر.', 'مع 100 معادلة: Gauss طبعًا.'
          ] : [
            'A system is written ' + tex`AX=B` + ': coefficients, variables, constants.', 'Arrange first: same order, constant on the right, a missing unknown is <b>0</b>.', 'Δ comes from the coefficients only. <b>Write</b> ' + tex`\Delta\ne0` + '.', tex`\Delta x` + ': constants in column 1. ' + tex`\Delta y` + ': column 2. ' + tex`\Delta z` + ': column 3.', tex`x=\frac{\Delta x}{\Delta}` + ', with <b>always</b> Δ below.', 'Check the answer in one equation.', tex`\Delta=0` + ': the rule cannot be used. No solution, or infinitely many ‡.', tex`\Delta x=0` + ' only: then simply ' + tex`x=0` + '.', 'Gauss stops at a triangle, Gauss-Jordan goes on to the diagonal.', '100 equations: Gauss, of course.'
          ])} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            ${h1('Any system, four determinants', 'أي نظام، أربع محددات')}
            <${P}>${t('Lecture 8 solves the same systems with one inverse matrix.', 'المحاضرة 8 هتحل نفس الأنظمة بمصفوفة معكوسة واحدة.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [6], t: Date.now() } }}>${t('Take the Lecture 6 quiz', 'حل كويز المحاضرة 6')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 6, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 6, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
