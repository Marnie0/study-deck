// Head First chapter for Linear Algebra Lecture 4 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Mathematical induction: the conjecture, why cases are not a proof, the principle, k to k + 1, the four lecture examples, Sheet 5, the lecture exercises,
// the exam proof whose first term moves, and the book's results. Every fact, example and number comes from the lecture's notes; analogies and drills marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.la = H.chapters.la || {};
  const { html, T } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-la4')) {
    const s = document.createElement('style'); s.id = 'hf-css-la4';
    s.textContent = `
.hfb .hfp math.tml-display{ margin:.28em 0; overflow:hidden; } .hfb .hfp .mw-d{ margin:.2em 0; line-height:1.9; }
.hfb .hfp math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.32em; } .hfb .hfp .hf-mcq math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.16em; } .hfb .hfp .hf-la4-rp .w math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.1em; } .hfb .hfp .hf-la4-sh math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.16em; }
.hfb .hf-la4-ex{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 10px 6px; background:var(--paper); }
.hfb .hf-la4-ex.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 26%, transparent); }
.hfb .hf-la4-ex > b.t{ display:block; font:800 13.5px/1.25 var(--body); color:var(--hf-k); margin-bottom:2px; }
.hfb .hf-la4-ex > p{ margin:0; font-size:14px; line-height:1.4; color:var(--ink); } .hf-ar .hf-la4-ex > p, .hf-ar .hf-la4-ex > b.t{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-la4-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-la4-tb > span{ padding:4px 8px; font-size:13.8px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; display:flex; align-items:center; }
.hfb .hf-la4-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-la4-tb > span.k{ background:var(--hf-grey); font-weight:600; }
.hf-ar .hf-la4-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-la4-ol{ display:grid; gap:4px; margin:0; padding:0; list-style:none; counter-reset:la; }
.hfb .hf-la4-ol li{ position:relative; padding-left:26px; font-size:14px; line-height:1.38; color:var(--ink); counter-increment:la; }
.hfb .hf-la4-ol li::before{ content:counter(la); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-la4-ol li{ padding-left:0; padding-right:26px; line-height:1.58; font-family:"IBM Plex Sans Arabic", var(--body); } .hf-ar .hf-la4-ol li::before{ left:auto; right:0; top:2px; }
.hfb .hf-la4-rp{ display:grid; gap:4px; direction:ltr; }
.hfb .hf-la4-rp .q{ margin:0; font:600 13.8px/1.35 var(--body); color:var(--ink); } .hfb .hf-la4-rp .q small{ font:600 12.5px/1 var(--body); color:var(--graphite); }
.hfb .hf-la4-rp .os{ display:grid; gap:4px; margin-top:3px; }
.hfb .hf-la4-rp .tf{ display:grid; grid-template-columns:minmax(0,1fr) 112px; gap:8px; align-items:center; } .hfb .hf-la4-rp .tf .os{ margin:0; }
.hfb .hf-la4-rp .os button{ font:600 13.5px/1.2 var(--body); min-height:32px; padding:3px 4px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:center; }
.hfb .hf-la4-rp .os button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); } .hfb .hf-la4-rp .os button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 11%, var(--paper)); }
.hfb .hf-la4-rp .w{ margin:0; min-height:50px; border-left:3px solid var(--hf-k); padding-left:9px; font-size:13.5px; line-height:1.36; color:var(--ink); }
.hf-ar .hf-la4-rp .w[dir=rtl]{ border-left:0; padding-left:0; border-right:3px solid var(--hf-k); padding-right:9px; font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-la4-wq{ margin:0 0 6px; font-size:14px; line-height:1.4; color:var(--ink); } .hf-ar .hf-la4-wq{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; } .hfb .hf-la4-wq small{ color:var(--graphite); font-weight:600; }
.hfb .hf-la4-svg text{ direction:ltr; unicode-bidi:isolate; }
.hfb .hf-la4-svg{ display:block; width:100%; height:auto; } .hfb .hf-la4-svg text{ fill:var(--ink); font:600 14.5px var(--body); }
.hfb .hf-la4-svg .c{ fill:none; stroke:var(--hf-k); stroke-width:3; } .hfb .hf-la4-svg .l{ fill:none; stroke:var(--hf-red); stroke-width:2.4; } .hfb .hf-la4-svg .g{ fill:none; stroke:var(--graphite); stroke-width:1.3; } .hfb .hf-la4-svg .k{ fill:none; stroke:var(--ok); stroke-width:2.4; } .hfb .hf-la4-svg .d{ stroke-dasharray:5 4; } .hfb .hf-la4-svg text.r{ fill:var(--hf-red); } .hfb .hf-la4-svg text.b{ fill:var(--hf-k); }
`;
    document.head.appendChild(s);
  }

  const strip = s => String(s).replace(/<[^>]+>/g, '');
  const noref = s => String(s).replace(/\s*\(L\d[^()]*\)\s*$/, '');
  const Ex = ({ t, k, children }) => html`<div className=${'hf-la4-ex hf-in' + (k ? ' k' : '')}>${t && html`<b className="t">${T(t)}</b>`}${[].concat(children).filter(Boolean).map((x, i) => html`<p key=${i}>${typeof x === 'string' ? T(x) : x}</p>`)}</div>`;
  const TB = ({ cols, rows, head }) => html`<div className="hf-la4-tb hf-in" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
  const OL = ({ items }) => html`<ol className="hf-la4-ol hf-in">${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;

  const shortSrc = s => strip(s).replace(/^Exam /, '').replace(/, Exam /g, ', ').replace(/ Model B/g, ' B');
  // several short questions of the doctors on one page: every one is answered on its own, and the reason of the last tap is shown below
  function Rapid({ id, qs, cols = 4 }) {
    const ar = useAr(), [p, setP] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null);
    const why = last == null ? null : ar && qs[last][1] ? qs[last][1][p[last]] : qs[last][0].o[p[last]][1];
    return html`<div className="hf-la4-rp hf-in">${qs.map(([q], i) => html`<div key=${i} className=${q.o.length === 2 ? 'tf' : ''}><p className="q">${T((i + 1) + '. ' + q.q)} <small>${!q.src ? '' : qs.length === 1 ? strip(q.src) : shortSrc(q.src)}</small></p>
        <div className="os" style=${{ gridTemplateColumns: `repeat(${q.o.length === 2 ? 2 : [].concat(cols)[i] || [].concat(cols)[0]}, minmax(0,1fr))` }}>${q.o.map((o, j) => html`<button key=${j} className=${p[i] == null ? '' : j === q.a ? 'ok' : j === p[i] ? 'no' : ''} aria-pressed=${String(p[i] === j)} onClick=${() => { if (p[i] == null) setP(Object.assign({}, p, { [i]: j })); setLast(i); }}>${T(o[0])}</button>`)}</div></div>`)}
      <p className="w" dir=${ar ? 'rtl' : 'ltr'}>${why ? T((ar ? 'سؤال ' : 'Question ') + (last + 1) + ': ' + noref(why)) : ar ? 'اختار إجابة، والسبب هيظهر هنا.' : 'Pick an answer and the reason appears here.'}</p></div>`;
  }

  // the graph of a function: sampled from the function itself, X and Y turn maths into pixels
  const pth = (f, a, b, X, Y) => Array.from({ length: 81 }, (_, i) => { const x = a + (b - a) * i / 80; return (i ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(f(x)).toFixed(1); }).join('');
  const Pt = ({ x, y, red }) => html`<circle cx=${x} cy=${y} r="5" fill=${red ? 'var(--hf-red)' : 'var(--hf-k)'} />`;
  const Svg = ({ h, label, children }) => html`<svg className="hf-la4-svg hf-in" viewBox=${'0 0 320 ' + h} role="img" aria-label=${label} dir="ltr">${children}</svg>`;

  H.chapters.la[4] = {
    title: 'Mathematical Induction', kicker: 'Chapter 4', run: 'push the first domino',
    ar: { title: 'الاستقراء الرياضي', kicker: 'الفصل 4', run: 'زق أول دومينو' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, Go } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 4), arQ = ((window.AR && window.AR.la && window.AR.la.lectures && window.AR.la.lectures[4]) || {}).quiz || [];
      const norm = s => strip(s).replace(/[\s\u2061]+/g, '');
      const get = (re, own) => { const i = lec.quiz.findIndex(x => !!x.src === !own && re.test(norm(x.q))), q = lec.quiz[i]; return q ? [Object.assign({}, q, { o: q.o.map(o => [o[0], noref(o[1])]) }), arQ[i] && arQ[i].map(noref)] : null; };   // the doctors' questions have a source; the pattern sees the text without spaces and tags
      const mq = (id, re) => { const g = get(re); return g && html`<${MCQ} id=${id} q=${g[0]} why=${g[1]} />`; };
      const rq = (id, cols, ...res) => html`<${Rapid} id=${id} cols=${cols} qs=${res.map(r => get(r)).filter(Boolean)} />`;
      const own = (id, cols, ...res) => html`<${Rapid} id=${id} cols=${cols} qs=${res.map(r => get(r, true)).filter(Boolean)} />`;
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<p className="hf-p small">${X(en, ar)}</p>`;
      const ex = (tt, lines, k) => html`<${Ex} t=${tt} k=${k}>${lines}</${Ex}>`;
      const box = (kind, el, title) => html`<${Box} kind=${kind} title=${title}>${el}</${Box}>`;
      const exam = (el, title) => box('exam', el, title), watch = (en, ar) => box('watch', S(en, ar)), brain = (en, ar) => box('brain', S(en, ar));
      const talk = (who, en, ar, flip) => html`<${Talk} who=${who} flip=${!!flip}>${X(en, ar)}</${Talk}>`;
      const p = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const h1 = (en, ar) => html`<${H1}>${X(en, ar)}</${H1}>`, h2 = (en, ar) => html`<${H2}>${X(en, ar)}</${H2}>`, hand = (en, ar, red) => html`<${Hand} red=${!!red}>${t(en, ar)}</${Hand}>`, def = (en, ar) => html`<${Def}>${X(en, ar)}</${Def}>`;
      // a written question of a past paper: try it first, then open the solution
      const wq = (id, src, q, lines) => html`<div><p className="hf-la4-wq">${T(q)} <small>${T(src)}</small></p><${Reveal} id=${id} label=${t('Solve it on paper, then tap here', 'حلها على ورقة وبعدين دوس هنا')}>${ex(t('Solution', 'الحل'), lines, true)}</${Reveal}></div>`;
      const fromLec = t('From the lecture', 'من أمثلة المحاضرة'), fromBook = t('From the book', 'من الكتاب'), ours = t('Practice questions (ours)', 'أسئلة تدريب من عندنا');
      const b = s => '<bdi dir="ltr">' + s + '</bdi>';
      return [
        page(html`
          ${h2('Before we start', 'قبل ما نبدأ')}
          ${box('watch', S('This chapter comes from the <b>older slides</b> of the class Drive. The finals of 2023/24 and 2025/26 do not ask it. Check with your doctors if it is included this year.', 'الفصل ده من <b>السلايدات الأقدم</b> اللي على درايف الدفعة. وفاينل ' + b('2023/24') + ' و ' + b('2025/26') + ' مسألوش فيه. اتأكد من الدكاترة هو داخل السنة دي ولا لأ.'))}
          ${brain('A very long row of dominoes. You cannot touch every piece. What two things must be true so that <b>all</b> of them fall?', 'صف دومينو مالوش آخر، ومش هتقدر تلمس كل قطعة. إيه الحاجتين اللي لازم يحصلوا عشان <b>كله</b> يقع؟')}
          ${p('Someone pushes the first, and every piece that falls pushes the next. That is the whole chapter. (Our analogy.)', 'حد يزق أول واحدة، وكل قطعة تقع تزق اللي بعدها. وده الفصل كله. (تشبيه من عندنا.)')}
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the proofs on paper</b> first, then open ours.', '<b>اعمل الإثبات على ورقة</b> الأول، وبعدين افتح حلنا.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('A misprint corrected, or a small addition of ours.', 'غلطة مطبوعة واتصلّحت، أو إضافة صغيرة من عندنا.')}</span></div>
          </div>
          <${Grow} />
          ${hand('You need: expanding brackets and common factors.', 'محتاج معاك: فك الأقواس والعامل المشترك.')}`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">4</span><span className="t">${A ? html`الفصل الرابع<br/>الاستقراء الرياضي` : html`Chapter four<br/>Mathematical induction`}</span></div>
            <${Gap} h=${8} />${h1('Push the First Domino', 'زق أول دومينو')}</div>
          ${talk('dev', '2 = 1·2. 2 + 4 = 2·3. 2 + 4 + 6 = 3·4. So it is always true!', 'جمعت 2 و 4 و 6 وطلعت 12، يعني 3 في 4. كل مرة بتظبط! يبقى صح على طول.')}
          ${talk('scales', 'You showed me three cases. I asked about <b>all</b> of them.', 'إنت ورّيتني تلات حالات. وأنا سألتك عن <b>كل</b> الحالات.', true)}
          ${def('<b>Mathematical induction</b> is a technique for proving general statements which say that something is true for <b>all positive integers</b>, or for all positive integers from some point on.', 'الـ <b>mathematical induction</b> طريقة بنثبت بيها جملة عامة بتقول إن حاجة صح لـ <b>كل الأعداد الصحيحة الموجبة</b>، أو لكلهم من أول رقم معين.')}
          ${hand('One written proof from here is worth 5 marks.', 'إثبات واحد من هنا بـ 5 درجات.')}`, t('The conjecture Pn', 'التخمين Pn')),

        page(html`
          ${h2('Give the statement a name', 'سمّي الجملة')}
          ${def('The statement we want to prove is a <b>conjecture</b>, and its name is ' + tex`P_n` + '. The small n says that it <b>depends on n</b>: one statement for every n.', 'الجملة اللي عايزين نثبتها اسمها <b>conjecture</b> (تخمين)، وبنسميها ' + tex`P_n` + '. الـ n الصغيرة معناها إنها <b>بتعتمد على n</b>: لكل n جملة.')}
          ${p('To write it for a special value, replace <b>every</b> n:', 'عشان تكتبها عند قيمة معينة، شيل <b>كل</b> n وحط القيمة:')}
          <${TB} head=${true} cols="auto 1fr" rows=${[[t('name', 'الاسم'), t('the sum of the first ... even integers is', 'مجموع أول كام عدد زوجي')], [tex`P_n`, t('first n: ', 'أول n: ') + tex`n(n+1)`], [tex`P_8`, t('first 8: ', 'أول 8: ') + tex`8\cdot9=72`], [tex`P_{12}`, t('first 12: ', 'أول 12: ') + tex`12\cdot13=156`], [tex`P_k`, t('first k: ', 'أول k: ') + tex`k(k+1)`], [tex`P_{k+1}`, t('first k + 1: ', 'أول ' + b('k + 1') + ': ') + tex`(k+1)(k+2)`]]} />
          ${watch('In ' + tex`P_{k+1}` + ' the n becomes the <b>whole</b> k + 1. So n + 1 becomes k + 2.', 'في ' + tex`P_{k+1}` + ' الـ n بتبقى ' + tex`k+1` + ' <b>كلها</b>. يعني ' + tex`n+1` + ' بتبقى ' + tex`k+2` + '.')}`),

        page(html`${exam(rq('r-pk', [2, 1], /^Thesumofthefirstkevenintegersis$/, /WhatdoesP8say/))}`),

        page(html`
          ${h1('Checking is not proving', 'التجربة مش إثبات')}
          ${p('A natural start (book): look at a few simple cases. For ' + tex`1+2+\dots+n=\frac12n(n+1)` + ', n = 1, 2, 3, 4 give 1, 3, 6, 10 on both sides. This helps us <b>understand</b> what is claimed, and may give an idea for a proof.', 'بداية طبيعية (الكتاب): جرّب كام حالة بسيطة. في ' + tex`1+2+\dots+n=\frac12n(n+1)` + ' لو n بـ 1 و 2 و 3 و 4، الطرفين 1 و 3 و 6 و 10. ده بيخليك <b>تفهم</b> المطلوب، وممكن يديك فكرة للإثبات.')}
          ${talk('lens', 'But the book has a warning: "if p is a prime number, ' + tex`2^p-1` + ' is also a prime". Try it.', 'بس الكتاب بيحذرك بمثال: لو p عدد أولي، يبقى ' + tex`2^p-1` + ' كمان أولي. جرّبها.')}
          ${ex(t('p = 2, 3, 5, 7: all fine', 'لو p بـ 2 و 3 و 5 و 7: كله تمام'), [t('3, 7, 31, 127. Four primes.', 'النواتج 3 و 7 و 31 و 127، وكلهم أوليين.')])}
          ${ex(t('p = 11: it breaks', 'لو p بـ 11: وقعت'), [texd`2^{11}-1=2047=23\times89`, t('Not a prime. The general statement is <b>false</b>.', 'مش أولي. يبقى الجملة العامة <b>غلط</b>.')], true)}`, t('Cases are not a proof', 'الحالات مش إثبات')),

        page(html`<${Fig} name="la-ind-prime" head=${t('Four true cases, and then...', 'أربع حالات صح، وبعدين...')} />`),

        page(html`
          <${TB} head=${true} cols="1fr 1fr" rows=${[[t('to show it is false', 'عشان تثبت إنها غلط'), t('to show it is true for all n', 'عشان تثبت إنها صح لكل n')], [t('<b>one</b> case that fails: a <b>counterexample</b>', 'حالة <b>واحدة</b> تفشل: <b>counterexample</b>'), t('no number of cases is enough, not even by computer: a <b>general proof</b>', 'مهما جربت مش كفاية، حتى بالكمبيوتر: لازم <b>إثبات عام</b>')]]} />
          ${box('exam', own('o-2047', 1, /Whatdoesthecasep=11show\?$/), ours)}`),

        page(html`
          ${h1('The principle', 'المبدأ')}
          ${def('Let n be a natural number and ' + tex`P_n` + ' a statement that depends on n. If<br/><b>(1)</b> ' + tex`P_1` + ' is true, and<br/><b>(2)</b> for all positive integers k, ' + tex`P_{k+1}` + ' can be shown to be true if ' + tex`P_k` + ' is assumed to be true,<br/>then ' + tex`P_n` + ' is true for all natural numbers n.', 'عندك n عدد طبيعي، و ' + tex`P_n` + ' جملة بتعتمد عليه. لو<br/><b>أولًا:</b> ' + tex`P_1` + ' صح،<br/><b>ثانيًا:</b> لكل k موجب نقدر نثبت ' + tex`P_{k+1}` + ' لما <b>نفرض</b> إن ' + tex`P_k` + ' صح،<br/>يبقى ' + tex`P_n` + ' صح لكل الأعداد الطبيعية.')}
          ${ex(t('Piece 1: proof of the base case', 'الحتة الأولى: إثبات الـ base case'), [t('Prove that ' + tex`P_1` + ' is true. The book calls it the <b>initial step</b>.', 'أثبت إن ' + tex`P_1` + ' صح. الكتاب بيسميها <b>initial step</b>.')], true)}
          ${ex(t('Piece 2: use of the induction hypothesis', 'الحتة التانية: استخدام الـ induction hypothesis'), [t('Assume ' + tex`P_k` + ' for a general k, and show ' + tex`P_{k+1}` + '. The book calls it the <b>inductive step</b>.', 'افرض ' + tex`P_k` + ' عند k عام، وأثبت ' + tex`P_{k+1}` + '. الكتاب بيسميها <b>inductive step</b>.')], true)}
          ${hand('One piece alone proves nothing for all n.', 'حتة لوحدها ماتثبتش حاجة لكل n.')}`, t('The principle', 'المبدأ')),

        page(html`<${Fig} name="la-ind-domino" head=${t('Dominoes', 'الدومينو')} />`),

        page(html`
          ${h2('The inductive step in three stages (book)', 'الـ inductive step على تلات مراحل (الكتاب)')}
          <${OL} items=${A ? ['اكتب الجملة عند ' + tex`n=k` + '. دي اللي <b>بتفرضها</b>.', 'اكتب الجملة عند ' + tex`n=k+1` + '. دي اللي <b>لازم تثبتها</b>.', 'أثبت المرحلة التانية <b>باستخدام الأولى</b>.'] : ['Write what the statement says for n = k. This is what you <b>assume</b>.', 'Write what it says for n = k + 1. This is what you <b>must prove</b>.', 'Prove Stage 2 <b>using Stage 1</b>.']} />
          ${p('<b>Why does it work?</b> ' + tex`P_1` + ' is true, so ' + tex`P_2` + ' is true; ' + tex`P_2` + ' is true, so ' + tex`P_3` + ' is true, and so on without end.', '<b>شغال ليه؟</b> لأن ' + tex`P_1` + ' صح يبقى ' + tex`P_2` + ' صح، و ' + tex`P_2` + ' صح يبقى ' + tex`P_3` + ' صح، وهكذا من غير نهاية.')}
          ${talk('cpu', 'Like my loop: the initial value is the initial step, each pass is the inductive step. But here there is <b>no stop condition</b>. (The book\'s comparison.)', 'زي الـ loop بتاعتي: القيمة الابتدائية هي أول خطوة، وكل لفة هي الـ inductive step. بس هنا <b>مفيش شرط توقف</b>. (تشبيه الكتاب.)')}
          ${watch('If the statement is for all n ≥ a, the initial step is at <b>n = a</b>, not at 1.', 'لو الجملة لكل ' + tex`n\ge a` + '، أول خطوة تبقى عند <b>' + b('n = a') + '</b> مش عند 1.')}`),

        page(html`
          ${h2('Two cousins of the idea', 'فكرتين قرايب')}
          ${ex(t('The same idea by contradiction', 'نفس الفكرة بالتناقض'), [t('Let N be the <b>first</b> number for which the statement is false. Then it is true for N − 1 and false for N. That contradicts the inductive step, so there is no such N.', 'اعتبر N <b>أول</b> رقم الجملة غلط عنده. يبقى هي صح عند ' + tex`N-1` + ' وغلط عند N. وده بيناقض الـ inductive step، يبقى مفيش N كده.'), t('This is the idea behind "proof by smallest counterexample", named in Sheet 5.', 'ودي فكرة الـ smallest counterexample المذكورة في شيت 5.')], true)}
          ${ex(t('Strong induction ‡', 'الـ strong induction ‡'), [t('Assume that <b>all</b> of ' + tex`P_1,P_2,\dots,P_k` + ' are true, then prove ' + tex`P_{k+1}` + '. Sheet 5 names it too, but ordinary induction is enough for all its six questions.', 'نفرض إن ' + tex`P_1` + ' لحد ' + tex`P_k` + ' <b>كلهم</b> صح، وبعدين نثبت ' + tex`P_{k+1}` + '. شيت 5 ذاكرها كمان، بس الاستقراء العادي يكفي لأسئلته الستة.')])}`),

        page(html`${box('exam', own('o-hyp', [1, 2], /^Whichstatementistheinductionhypothesis/, /^TrueorFalse:iftheinductivestep/), ours)}
          ${talk('dev', 'Assume it? Is that not cheating?', 'نفرض إنها صح؟ مش ده غش؟')}
          ${talk('scales', 'No: "<b>if</b> it falls, the next falls".', 'لأ: "<b>لو</b> وقعت، اللي بعدها تقع".', true)}`),

        page(html`
          ${h1('Replace k with k + 1', 'حط k + 1 مكان k')}
          ${p('Put (k + 1) <b>in brackets</b> in every place where k appears, then simplify.', 'حط ' + tex`(k+1)` + ' <b>بين قوسين</b> في كل مكان فيه k، وبعدين بسّط.')}
          ${ex(t('Example 1 (a): only the power changes', 'مثال 1 (a): الأس بس اللي بيتغير'), [texd`3^k-1\ \to\ 3^{k+1}-1`], true)}
          ${ex(t('Example 1 (b)', 'مثال 1 (b)'), [texd`\frac{k(k+1)(2k+1)}6`, texd`\to\frac{(k+1)((k+1)+1)(2(k+1)+1)}6`, texd`=\frac{(k+1)(k+2)(2k+3)}6`], true)}
          ${watch(tex`2(k+1)+1` + ' is <b>2k + 3</b>, not 2k + 2.', 'التعبير ' + tex`2(k+1)+1` + ' هو <b>' + b('2k + 3') + '</b> مش ' + b('2k + 2') + '.')}`, t('k becomes k + 1', 'من k لـ k + 1')),

        page(html`${exam(rq('r-kk', [4, 2, 2], /^Inthemathematicalinductionwereplacekwith$/, /^Replacekbyk\+1in2k\(k\+2\)/, /^Replacekwithk\+1ink\(k\+1\)/))}`),

        page(html`
          ${h2('The new last term', 'الحد الجديد')}
          ${p('The same move on the <b>last term</b> of a sum tells you what to add. Match each last term with the new one.', 'نفس الحركة على <b>آخر حد</b> في المجموع بتقولك هتزود إيه. وصّل كل آخر حد بالحد الجديد.')}
          ${box('pencil', html`<${Match} id="m-new" left=${[tex`2n`, tex`3n-2`, tex`2^{n-1}`, tex`6-n`, tex`8n-5`]} right=${[tex`2^k`, tex`8k+3`, tex`2(k+1)`, tex`5-k`, tex`3k+1`]} answer=${[2, 4, 0, 3, 1]} />`)}
          ${p('Check one: ' + tex`3(k+1)-2=3k+3-2=3k+1` + '.', 'راجع واحد: ' + tex`3(k+1)-2=3k+3-2=3k+1` + '.')}
          ${hand('Wrong new term = the whole proof is lost.', 'حد جديد غلط = الإثبات كله راح.', true)}`),

        page(html`
          ${h1('Example 2: even numbers', 'مثال 2: الأعداد الزوجية')}
          ${p('Prove: ' + tex`2+4+\dots+2n=n(n+1)` + '.', 'أثبت: ' + tex`2+4+\dots+2n=n(n+1)` + '.')}
          ${ex(t('Base case: replace every n by 1', 'الـ base case: حط 1 مكان كل n'), [texd`2(1)=1(1+1)`, t('Both sides are 2, so ' + tex`P_1` + ' is true.', 'الطرفين 2، يبقى ' + tex`P_1` + ' صح.')], true)}
          ${ex(t('State ' + tex`P_k` + ' and assume it (the hypothesis)', 'اكتب ' + tex`P_k` + ' وافرضها (الـ hypothesis)'), [texd`2+4+\dots+2k=k(k+1)`])}
          ${ex(t('State ' + tex`P_{k+1}` + ', the goal', 'اكتب ' + tex`P_{k+1}` + '، المطلوب'), [texd`2+4+\dots+2k+2(k+1)`, texd`=(k+1)(k+2)`])}
          ${hand('Nothing is proved yet. Turn the page.', 'لسه ماثبتناش حاجة. اقلب الصفحة.')}`, t('Example 2', 'مثال 2')),

        page(html`
          ${ex(t('The step: start with the left side of ' + tex`P_{k+1}`, 'الخطوة: ابدأ من الطرف الشمال بتاع ' + tex`P_{k+1}`), [texd`(2+4+\dots+2k)+2(k+1)`, t('<b>Hypothesis:</b> the bracket is k(k + 1).', '<b>الـ hypothesis:</b> القوس كله هو ' + tex`k(k+1)` + '.'), texd`=k(k+1)+2(k+1)`, t('<b>Expand</b>, then <b>combine</b>:', '<b>فك</b>، وبعدين <b>اجمع</b>:'), texd`=k^2+k+2k+2=k^2+3k+2`, t('<b>Factor:</b>', '<b>حلل:</b>'), texd`=(k+1)(k+2)`], true)}
          ${ex(t('Conclusion: always write it', 'الختام: لازم يتكتب'), [t('"This is the right side of ' + tex`P_{k+1}` + '. Thus, by mathematical induction, ' + tex`P_n` + ' is true for all natural numbers n."', 'ده الطرف اليمين بتاع ' + tex`P_{k+1}` + '. يبقى بالاستقراء الرياضي ' + tex`P_n` + ' صح لكل الأعداد الطبيعية.')], true)}
          ${talk('dev', 'Quicker: (k + 1) is common at once: (k + 1)(k + 2). (Our shortcut.)', 'أسرع: ' + tex`(k+1)` + ' عامل مشترك على طول، يطلع ' + tex`(k+1)(k+2)` + '. (اختصار من عندنا.)')}`),

        page(html`<${Fig} name="la-ind-lines" head=${t('Four sums, line by line', 'أربع مجاميع سطر سطر')} />`),

        page(html`
          ${h2('Example 3: 1 + 2 + ... + n', 'مثال 3: مجموع أول n أعداد')}
          ${ex(t('Base case, ' + tex`P_k` + ' and ' + tex`P_{k+1}`, 'الـ base case و ' + tex`P_k` + ' و ' + tex`P_{k+1}`), [texd`P_1:\ 1=\frac{1(1+1)}2`, texd`P_k:\ 1+2+\dots+k=\frac{k(k+1)}2`, texd`P_{k+1}:\ 1+\dots+(k+1)=\frac{(k+1)(k+2)}2`])}
          ${ex(t('The step', 'الخطوة'), [texd`\frac{k(k+1)}2+(k+1)=\frac{k(k+1)+2(k+1)}2`, texd`=\frac{k^2+3k+2}2=\frac{(k+1)(k+2)}2`], true)}
          ${ex(t('Shorter (book and section): a common factor', 'أقصر (الكتاب والسكشن): عامل مشترك'), [texd`(k+1)\left(\frac k2+1\right)=\frac{(k+1)(k+2)}2`])}
          ${hand('The section also tests n = 3: 6 and 6. Useful, not needed.', 'السكشن جرّب كمان 3 وطلع 6 و 6. مفيد بس مش لازم.')}`, t('Example 3', 'مثال 3')),

        page(html`<${Fig} name="la-ind-dots" head=${t('See the sum', 'شوف المجموع')} />`),

        page(html`${exam(mq('q-s5a', /^Toprove1\+2\+3\+4/), 'Sheet 5')}`),

        page(html`
          ${h1('Example 4: powers of 2', 'مثال 4: قوى 2')}
          ${p('The slides call it a formula for partial sums. The older finals asked it <b>twice</b>.', 'السلايدات بتسميه قانون للمجاميع الجزئية. والامتحانات الأقدم سألته <b>مرتين</b>.')}
          ${exam(wq('w-1', 'Final 2021/22, Final 2022/23', t('Prove by mathematical induction that ' + tex`1+2+2^2+\dots+2^{n-1}=2^n-1` + '. (5 marks)', 'أثبت بالاستقراء الرياضي إن ' + tex`1+2+2^2+\dots+2^{n-1}=2^n-1` + '. (5 درجات)'), [t('<b>Base, n = 1:</b> left 1, right ' + tex`2^1-1=1` + '. True.', '<b>عند 1:</b> الشمال 1 واليمين ' + tex`2^1-1=1` + '. صح.'), t('<b>Assume</b> ' + tex`P_k` + ':', '<b>افرض</b> ' + tex`P_k` + ':'), texd`1+2+\dots+2^{k-1}=2^k-1`, t('<b>Show</b> ' + tex`P_{k+1}` + ', new term ' + tex`2^k` + ':', '<b>أثبت</b> ' + tex`P_{k+1}` + '، والحد الجديد ' + tex`2^k` + ':'), texd`(2^k-1)+2^k=2\cdot2^k-1`, texd`=2^{k+1}-1`, t('This is the right side of ' + tex`P_{k+1}` + '. By mathematical induction ' + tex`P_n` + ' is true for all natural numbers n.', 'ده اليمين بتاع ' + tex`P_{k+1}` + '. يبقى بالاستقراء ' + tex`P_n` + ' صح لكل الأعداد الطبيعية.')]))}`, t('Example 4', 'مثال 4')),

        page(html`
          ${watch(tex`2^k+2^k=2\cdot2^k=2^{k+1}` + '. It is <b>not</b> ' + tex`4^k` + ' and not ' + tex`2^{2k}` + '.', 'الجمع ' + tex`2^k+2^k=2\cdot2^k=2^{k+1}` + '. <b>مش</b> ' + tex`4^k` + ' ولا ' + tex`2^{2k}` + '.')}
          ${box('exam', own('o-pow', [2, 4], /^Inthestepfor1\+2\+22/, /^Calculate1\+2\+22/), ours)}`),

        page(html`
          ${h1('Five lines, every time', 'خمس سطور كل مرة')}
          <${OL} items=${A ? ['سمّي القانون المعطى ' + tex`P_n` + '.', 'الـ base case، و <b>احسب كل طرف لوحده</b>.', 'افرض ' + tex`P_k` + ' صح، <b>واكتبها كاملة</b>.', 'اكتب ' + tex`P_{k+1}` + '، ووصّل طرفها الشمال لليمين.', 'اكتب جملة الختام.'] : [tex`P_n` + ' is the given formula.', 'Base case, both sides <b>calculated separately</b>.', 'Assume ' + tex`P_k` + ' is true, <b>written out</b>.', 'State ' + tex`P_{k+1}` + ' and get from its left side to its right side.', '"By mathematical induction, ' + tex`P_n` + ' is true for all natural numbers n."']} />`),

        page(html`${box('pencil', html`${S('Which line of the proof is it? (Ours.)', 'الجملة دي أنهي سطر في الإثبات؟ (من عندنا.)')}<${Sort} id="s-line" bins=${[['1', t('base case', 'الـ base case')], ['k', t('hypothesis', 'الـ hypothesis')], ['k+1', t('the step', 'الخطوة')]]} items=${[[tex`2(1)=1(1+1)`, 0], [tex`2+4+\dots+2k=k(k+1)`, 1], [tex`k(k+1)+2(k+1)`, 2], [tex`2^0=1,\ 2^1-1=1`, 0], [tex`=2\cdot2^k-1`, 2]]} />`)}`, t('How to write it', 'إزاي تكتبه')),

        page(html`
          ${h1('Sheet 5: six proofs', 'شيت 5: ستة إثباتات')}
          ${p('Write the base case, ' + tex`P_k` + ', ' + tex`P_{k+1}` + ' and the last sentence every time. Here we show the base and the step. <b>Question 1</b> is Example 3, since ' + tex`\frac{n^2+n}2=\frac{n(n+1)}2` + '.', 'كل مرة اكتب الـ base case و ' + tex`P_k` + ' و ' + tex`P_{k+1}` + ' والختام. هنا بنوري أول خطوة والـ step بس. <b>سؤال 1</b> هو مثال 3، لأن ' + tex`\frac{n^2+n}2=\frac{n(n+1)}2` + '.')}
          ${ex(t('Question 2: ' + tex`1^2+2^2+\dots+n^2=\frac{n(n+1)(2n+1)}6`, 'سؤال 2: ' + tex`1^2+2^2+\dots+n^2=\frac{n(n+1)(2n+1)}6`), [t('Base: ' + tex`1=\frac{1\cdot2\cdot3}6` + '. Add ' + tex`(k+1)^2` + ':', 'عند 1: ' + tex`1=\frac{1\cdot2\cdot3}6` + '. زوّد ' + tex`(k+1)^2` + ':'), texd`\frac{k(k+1)(2k+1)}6+(k+1)^2`, texd`=(k+1)\,\frac{k(2k+1)+6(k+1)}6`, texd`=(k+1)\,\frac{2k^2+7k+6}6`, texd`=\frac{(k+1)(k+2)(2k+3)}6`], true)}`, t('Sheet 5', 'شيت 5')),

        page(html`${exam(wq('w-2', 'Final 2022/23, Sheet 5 Q3', t('Prove by mathematical induction that ' + tex`1^3+2^3+\dots+n^3=\frac{n^2(n+1)^2}4` + '. (5 marks)', 'أثبت بالاستقراء إن ' + tex`1^3+2^3+\dots+n^3=\frac{n^2(n+1)^2}4` + '. (5 درجات)'), [t('<b>Base, n = 1:</b> left 1, right ' + tex`\frac{1\cdot4}4=1` + '. True.', '<b>عند 1:</b> الشمال 1 واليمين ' + tex`\frac{1\cdot4}4=1` + '. صح.'), t('<b>Assume</b> ' + tex`P_k` + '. For ' + tex`P_{k+1}` + ' add ' + tex`(k+1)^3` + ':', '<b>افرض</b> ' + tex`P_k` + '. وفي ' + tex`P_{k+1}` + ' زوّد ' + tex`(k+1)^3` + ':'), texd`\frac{k^2(k+1)^2}4+(k+1)^3`, texd`=\frac{(k+1)^2\left[k^2+4(k+1)\right]}4`, texd`=\frac{(k+1)^2(k+2)^2}4`, t('because ' + tex`k^2+4k+4=(k+2)^2` + '. By mathematical induction it is true for all n.', 'لأن ' + tex`k^2+4k+4=(k+2)^2` + '. وبالاستقراء القانون صح لكل n.')]))}
          ${hand('In the exam write the hypothesis out in full.', 'في الامتحان اكتب الـ hypothesis كاملة.')}`),

        page(html`
          ${ex(t('Question 4 (slides exercise 13): ' + tex`1\cdot2+2\cdot3+\dots+n(n+1)=\frac{n(n+1)(n+2)}3`, 'سؤال 4 (تمرين 13 في السلايدات): ' + tex`1\cdot2+2\cdot3+\dots+n(n+1)=\frac{n(n+1)(n+2)}3`), [t('Base: ' + tex`2=\frac{1\cdot2\cdot3}3` + '. Add ' + tex`(k+1)(k+2)` + ':', 'عند 1: ' + tex`2=\frac{1\cdot2\cdot3}3` + '. زوّد ' + tex`(k+1)(k+2)` + ':'), texd`\frac{k(k+1)(k+2)}3+(k+1)(k+2)`, texd`=(k+1)(k+2)\left(\frac k3+1\right)`, texd`=\frac{(k+1)(k+2)(k+3)}3`], true)}
          ${ex(t('Question 5: ' + tex`2^1+2^2+\dots+2^n=2^{n+1}-2`, 'سؤال 5: ' + tex`2^1+2^2+\dots+2^n=2^{n+1}-2`), [t('Base: ' + tex`2=2^2-2` + '. Add ' + tex`2^{k+1}` + ':', 'عند 1: ' + tex`2=2^2-2` + '. زوّد ' + tex`2^{k+1}` + ':'), texd`(2^{k+1}-2)+2^{k+1}`, texd`=2\cdot2^{k+1}-2=2^{k+2}-2`], true)}
          ${hand('Example 4 starts at 1; this one starts at 2. Look before you copy.', 'مثال 4 بيبدأ من 1 وده من 2. بص قبل ما تنقل.')}`),

        page(html`
          ${ex(t('Question 6: ' + tex`\sum_{i=1}^{n}(8i-5)=4n^2-n`, 'سؤال 6: ' + tex`\sum_{i=1}^{n}(8i-5)=4n^2-n`), [t('That is 3 + 11 + 19 + ... Base: ' + tex`8-5=3` + ' and ' + tex`4-1=3` + '.', 'يعني نجمع 3 و 11 و 19 وهكذا. عند 1: ' + tex`8-5=3` + ' و ' + tex`4-1=3` + '.'), t('New term:', 'الحد الجديد:'), texd`8(k+1)-5=8k+3`, t('Left side:', 'الشمال:'), texd`(4k^2-k)+(8k+3)=4k^2+7k+3`, t('Right side for k + 1:', 'اليمين عند ' + b('k + 1') + ':'), texd`4(k+1)^2-(k+1)=4k^2+7k+3`], true)}
          ${p('<b>No factor in sight?</b> Expand both sides and show that they are the same.', '<b>مش شايف عامل مشترك؟</b> فك الطرفين وبيّن إنهم زي بعض.')}
          ${exam(rq('r-s6', 4, /^Intheproofof∑/), 'Sheet 5')}`),

        page(html`${exam(rq('r-s5b', 2, /^Whatisthebasecase\(n=1\)/), 'Sheet 5')}
          ${brain('Why is "2 + 4 = 2³ − 2" not the base case?', 'ليه ' + tex`2+4=2^3-2` + ' مش هي الـ base case؟')}
          ${p('It is true, but it is n = 2. The base case is the <b>first</b> n of the statement.', 'هي صح، بس دي عند 2. الـ base case هي <b>أول</b> n في الجملة.')}`),

        page(html`
          ${h1('Exercises 5 to 13', 'التمارين من 5 لـ 13')}
          ${ex(t('5. ' + tex`3+5+\dots+(2n+1)=n(n+2)`, 'تمرين 5: ' + tex`3+5+\dots+(2n+1)=n(n+2)`), [t('Base: 3 = 1·3. New term ' + tex`2k+3` + ':', 'عند 1 الطرفين 3. الحد الجديد ' + tex`2k+3` + ':'), texd`k(k+2)+2k+3=k^2+4k+3`, texd`=(k+1)(k+3)`], true)}
          ${ex(t('6. ' + tex`2+6+10+\dots+(4n-2)=2n^2`, 'تمرين 6: ' + tex`2+6+10+\dots+(4n-2)=2n^2`), [t('Base: 2 = 2·1. New term ' + tex`4k+2` + ':', 'عند 1 الطرفين 2. الحد الجديد ' + tex`4k+2` + ':'), texd`2k^2+4k+2=2(k+1)^2`], true)}
          ${ex(t('9. ' + tex`7+5+3+\dots+(9-2n)=-n^2+8n`, 'تمرين 9: ' + tex`7+5+3+\dots+(9-2n)=-n^2+8n`), [t('Base: 7 = −1 + 8. New term ' + tex`7-2k` + ':', 'عند 1 الطرفين 7. الحد الجديد ' + tex`7-2k` + ':'), texd`-k^2+8k+7-2k=-k^2+6k+7`, texd`-(k+1)^2+8(k+1)=-k^2+6k+7`], true)}`, t('Lecture exercises', 'تمارين المحاضرة')),

        page(html`
          ${ex(t('7. ' + tex`1+4+7+\dots+(3n-2)=\frac{n(3n-1)}2`, 'تمرين 7: ' + tex`1+4+7+\dots+(3n-2)=\frac{n(3n-1)}2`), [t('Base: ' + tex`1=\frac{1\cdot2}2` + '. New term ' + tex`3k+1` + ':', 'عند 1: ' + tex`1=\frac{1\cdot2}2` + '. الحد الجديد ' + tex`3k+1` + ':'), texd`\frac{k(3k-1)}2+(3k+1)`, texd`=\frac{3k^2+5k+2}2=\frac{(k+1)(3k+2)}2`], true)}
          ${ex(t('8. ' + tex`5+4+3+\dots+(6-n)=\frac12n(11-n)`, 'تمرين 8: ' + tex`5+4+3+\dots+(6-n)=\frac12n(11-n)`), [t('Base: ' + tex`5=\frac12\cdot10` + '. New term ' + tex`5-k` + ':', 'عند 1: ' + tex`5=\frac12\cdot10` + '. الحد الجديد ' + tex`5-k` + ':'), texd`\frac{k(11-k)}2+(5-k)=\frac{-k^2+9k+10}2`, texd`=\frac{(k+1)(10-k)}2`, t('and ' + tex`11-(k+1)=10-k` + '.', 'وده المطلوب لأن ' + tex`11-(k+1)=10-k` + '.')], true)}`),

        page(html`
          ${ex(t('12. ' + tex`\frac1{1\cdot2}+\frac1{2\cdot3}+\dots+\frac1{n(n+1)}=\frac n{n+1}`, 'تمرين 12: ' + tex`\frac1{1\cdot2}+\frac1{2\cdot3}+\dots+\frac1{n(n+1)}=\frac n{n+1}`), [t('Base: ' + tex`\frac12=\frac12` + '. New term ' + tex`\frac1{(k+1)(k+2)}` + ':', 'عند 1 الطرفين نص. الحد الجديد ' + tex`\frac1{(k+1)(k+2)}` + ':'), texd`\frac k{k+1}+\frac1{(k+1)(k+2)}`, texd`=\frac{k(k+2)+1}{(k+1)(k+2)}`, texd`=\frac{(k+1)^2}{(k+1)(k+2)}=\frac{k+1}{k+2}`], true)}
          ${p('‡ The slide prints ' + tex`\frac1{2\cdot3}` + ' twice; the third term is ' + tex`\frac1{3\cdot4}` + '.', '‡ السلايد كاتبة ' + tex`\frac1{2\cdot3}` + ' مرتين، والحد التالت الصح ' + tex`\frac1{3\cdot4}` + '.')}
          ${p('<b>10, 11 and 13</b> are Questions 2, 3 and 4 of Sheet 5: squares, cubes, and ' + tex`n(n+1)` + '.', '<b>تمارين 10 و 11 و 13</b> هما أسئلة 2 و 3 و 4 في شيت 5: المربعات والمكعبات و ' + tex`n(n+1)` + '.')}`),

        page(html`${exam(rq('r-lx', [2, 4], /^Inexercise7,/, /^Inexercise8,/), t('Lecture exercises', 'تمارين المحاضرة'))}`),

        page(html`
          ${h1('When the first term moves too', 'لما أول حد كمان يتحرك')}
          ${p('Final 2021/22 had n in the <b>first</b> term:', 'فاينل ' + b('2021/22') + ' كان فيه n في <b>أول</b> حد كمان:')}
          ${ex(null, [texd`(n+1)^2+(n+2)^2+\dots+(2n)^2`, texd`=\frac{n(2n+1)(7n+1)}6`], true)}
          ${p('For n = 1 the sum is only ' + tex`2^2=4` + ', and the right side is ' + tex`\frac{1\cdot3\cdot8}6=4` + '. For n = 2 it is ' + tex`3^2+4^2=25` + '.', 'عند 1 المجموع حد واحد ' + tex`2^2=4` + '، واليمين ' + tex`\frac{1\cdot3\cdot8}6=4` + '. وعند 2 المجموع ' + tex`3^2+4^2=25` + '.')}
          ${brain('P for k + 1 goes from ' + tex`(k+2)^2` + ' to ' + tex`(2k+2)^2` + '. Which square left? Which came in?', 'الجملة عند ' + b('k + 1') + ' من ' + tex`(k+2)^2` + ' لحد ' + tex`(2k+2)^2` + '. مين خرج؟ ومين دخل؟')}
          ${watch('Do not just add one term. <b>Write the first and last term</b> of ' + tex`P_{k+1}` + ' and compare.', 'ماتزودش حد وخلاص. <b>اكتب أول وآخر حد</b> في ' + tex`P_{k+1}` + ' وقارن.')}`, t('The first term moves', 'أول حد بيتحرك')),

        page(html`<${Fig} name="la-ind-swap" head=${t('What leaves, what enters', 'مين خرج ومين دخل')} />`),

        page(html`${exam(wq('w-3', 'Final 2021/22', t('Prove by induction that ' + tex`(n+1)^2+\dots+(2n)^2=\frac{n(2n+1)(7n+1)}6` + '. (5 marks)', 'أثبت بالاستقراء إن ' + tex`(n+1)^2+\dots+(2n)^2=\frac{n(2n+1)(7n+1)}6` + '. (5 درجات)'), [t('<b>Base, n = 1:</b> 4 = 4. <b>Assume</b> ' + tex`P_k` + '.', '<b>عند 1:</b> الطرفين 4. <b>افرض</b> ' + tex`P_k` + '.'), t('<b>Step:</b> ' + tex`(k+1)^2` + ' leaves, two terms enter:', '<b>الخطوة:</b> ' + tex`(k+1)^2` + ' خرج، وحدين دخلوا:'), texd`\frac{k(2k+1)(7k+1)}6-(k+1)^2`, texd`+(2k+1)^2+(2k+2)^2`, texd`=\frac{14k^3+51k^2+61k+24}6`, texd`=\frac{(k+1)(2k+3)(7k+8)}6`, t('The right side for k + 1, since ' + tex`7(k+1)+1=7k+8` + '. By induction it is true for all n.', 'ده اليمين عند ' + b('k + 1') + ' لأن ' + tex`7(k+1)+1=7k+8` + '. وبالاستقراء القانون صح لكل n.')]))}`),

        page(html`
          ${ex(t('The calculation in full, everything over 6', 'الحساب بالتفصيل، وكله على 6'), [t('First ' + tex`(2k+2)^2-(k+1)^2=3(k+1)^2` + '. Then:', 'الأول ' + tex`(2k+2)^2-(k+1)^2=3(k+1)^2` + '. وبعدين:'), texd`k(2k+1)(7k+1)=14k^3+9k^2+k`, texd`6(2k+1)^2=24k^2+24k+6`, texd`18(k+1)^2=18k^2+36k+18`, t('Sum:', 'المجموع:'), texd`14k^3+51k^2+61k+24`], true)}
          ${ex(t('And the right side', 'والطرف اليمين'), [texd`(k+1)(2k+3)=2k^2+5k+3`, texd`(2k^2+5k+3)(7k+8)`, texd`=14k^3+51k^2+61k+24`], true)}
          ${hand('The same. Expanding both sides is easier than factoring a cubic.', 'زي بعض. فك الطرفين أسهل من تحليل تكعيبية.')}`),

        page(html`
          ${h1('Not only sums (book)', 'مش مجاميع بس (الكتاب)')}
          ${ex(t('The nth odd number is 2n − 1', 'العدد الفردي رقم n هو ' + b('2n − 1')), [t('Base: 2(1) − 1 = 1. The next odd number is 2 more:', 'عند 1 يطلع 1. والفردي اللي بعده أكبر بـ 2:'), texd`(2k-1)+2=2k+1=2(k+1)-1`], true)}
          ${ex(t('The sum of the first n odd numbers is n²', 'مجموع أول n أعداد فردية هو ' + b('n²')), [t('Base: 1 = 1².', 'عند 1 الطرفين 1.'), texd`k^2+(2k+1)=(k+1)^2`], true)}
          ${ex(t('n(n + 1) is even', 'المقدار ' + b('n(n + 1)') + ' زوجي'), [t('Base: 1·2 = 2. Hypothesis: ' + tex`k^2+k=2m` + '.', 'عند 1 يطلع 2. الفرض: ' + tex`k^2+k=2m` + '.'), texd`(k+1)(k+2)=k^2+k+2k+2`, texd`=2m+2k+2=2(m+k+1)`], true)}`, t('Odd numbers, divisibility, inequalities', 'الفردي والقسمة والمتباينات')),

        page(html`
          ${ex(t('For n ≥ 2, n³ − n is a multiple of 6', 'لما ' + tex`n\ge2` + '، المقدار ' + tex`n^3-n` + ' من مضاعفات 6'), [t('Base, <b>n = 2</b>: 8 − 2 = 6. Hypothesis: ' + tex`k^3-k=6m` + '.', 'أول خطوة <b>عند 2</b>: الناتج 6. الفرض: ' + tex`k^3-k=6m` + '.'), texd`(k+1)^3-(k+1)`, texd`=(k^3-k)+3k(k+1)`, texd`=6m+3\cdot2l=6(m+l)`, t('because ' + tex`k(k+1)=2l` + ' is even: the result of the page before.', 'لأن ' + tex`k(k+1)=2l` + ' زوجي، من الصفحة اللي فاتت.')], true)}
          ${p('"Multiple of 6" becomes an equation: "= 6m for some whole number m". That is how you put a word into the proof.', 'كلمة "من مضاعفات 6" بتتحول لمعادلة: بتساوي ' + tex`6m` + ' و m عدد صحيح. كده بتدخّل الكلمة جوه الإثبات.')}
          ${talk('dev', 'So one proof can use another proof.', 'يعني إثبات ممكن يستخدم إثبات تاني.')}`),

        page(html`
          ${h2('Inequalities', 'المتباينات')}
          ${ex(t('For n ≥ 3: ' + tex`n^2\ge2n+1`, 'لما ' + tex`n\ge3` + ': ' + tex`n^2\ge2n+1`), [t('Base, n = 3: 9 ≥ 7.', 'أول خطوة عند 3: ' + tex`9\ge7` + '.'), texd`(k+1)^2=k^2+2k+1`, texd`\ge(2k+1)+2k+1=2(k+1)+2k`, texd`\ge2(k+1)+1`], true)}
          ${ex(t('For n ≥ 4: ' + tex`2^n\ge n^2`, 'لما ' + tex`n\ge4` + ': ' + tex`2^n\ge n^2`), [t('Base, n = 4: 16 ≥ 16.', 'أول خطوة عند 4: ' + tex`16\ge16` + '.'), texd`2^{k+1}=2\cdot2^k\ge2k^2=k^2+k^2`, texd`\ge k^2+2k+1=(k+1)^2`, t('using the result above.', 'باستخدام النتيجة اللي فوق.')], true)}
          ${watch('It is <b>false for n = 3</b>: 8 and 9. So the base must be 4.', 'عند 3 الجملة <b>غلط</b>: 8 أصغر من 9. عشان كده لازم نبدأ من 4.')}`),

        page(html`
          ${ex(t('For n ≥ 1 and x &gt; −1: ' + tex`(1+x)^n\ge1+nx`, 'لما ' + tex`n\ge1` + ' و ' + tex`x>-1` + ': ' + tex`(1+x)^n\ge1+nx`), [t('Base: both sides are ' + tex`1+x` + '.', 'عند 1 الطرفين ' + tex`1+x` + '.'), texd`(1+x)^{k+1}=(1+x)(1+x)^k`, texd`\ge(1+x)(1+kx)`, texd`=1+(k+1)x+kx^2`, texd`\ge1+(k+1)x`], true)}
          ${p('We need ' + tex`1+x>0` + ' so that multiplying does not turn the inequality around, and ' + tex`kx^2\ge0` + '.', 'محتاجين ' + tex`1+x>0` + ' عشان الضرب مايقلبش علامة المتباينة، و ' + tex`kx^2\ge0` + '.')}
          ${box('exam', own('o-ineq', 2, /theinitialstepisdoneat$/), ours)}`),

        page(html`
          ${h1('Polygons (book)', 'المضلعات (الكتاب)')}
          ${def('A polygon is <b>convex</b> if any line joining two vertices lies within the polygon or on its boundary. A <b>diagonal</b> joins two non-adjacent vertices.', 'المضلع <b>convex</b> لو أي خط بين رأسين بيفضل جواه أو على حدوده. والـ <b>diagonal</b> (القطر) خط بين رأسين مش جنب بعض.')}
          ${ex(t('n vertices (n ≥ 4) have ½ n(n − 3) diagonals', 'مضلع فيه n رؤوس (من أول 4) عنده ' + tex`\frac12n(n-3)` + ' قطر'), [t('Base, n = 4: 2 diagonals, ' + tex`\frac12\cdot4\cdot1=2` + '.', 'أول خطوة عند 4: قطرين، و ' + tex`\frac12\cdot4\cdot1=2` + '.'), t('A new vertex gives k − 2 diagonals, and one old side becomes a diagonal:', 'الرأس الجديد بيدّي ' + tex`k-2` + ' قطر، وضلع قديم بيبقى قطر:'), texd`\frac{k(k-3)}2+(k-2)+1`, texd`=\frac{k^2-k-2}2=\frac{(k+1)(k-2)}2`], true)}
          ${p('‡ The book prints (k + 1)(k + 2) here. The right factor is (k − 2), because (k + 1) − 3 = k − 2.', '‡ الكتاب طابع هنا ' + b('(k + 1)(k + 2)') + '. والصح ' + b('(k − 2)') + ' لأن ' + b('(k + 1) − 3 = k − 2') + '.')}`, t('Polygons, subsets, regions', 'المضلعات والمجموعات والمناطق')),

        page(html`<${Fig} name="la-ind-poly" head=${t('Add a vertex', 'زوّد رأس')} />`),

        page(html`
          ${ex(t('Interior angles: 180(n − 2) degrees, n ≥ 3', 'الزوايا الداخلية: ' + b('180(n − 2)') + ' درجة، من أول المثلث'), [t('Base: a triangle has 180. Joining ' + tex`P_1` + ' and ' + tex`P_k` + ' cuts off one triangle:', 'المثلث 180. ولو وصلنا ' + tex`P_1` + ' بـ ' + tex`P_k` + ' بنقطع مثلث واحد:'), texd`180(k-2)+180=180(k-1)`], true)}
          ${ex(t('Non-empty subsets of n elements: ' + tex`2^n-1`, 'المجموعات الجزئية غير الخالية: ' + tex`2^n-1`), [t('Base: one element gives 1. Add a new element p: the old ones without p, the old ones with p, and {p}:', 'عنصر واحد يدّي 1. زوّد عنصر p: القدام من غير p، ونفسهم ومعاهم p، ومجموعة p لوحده:'), texd`(2^k-1)+(2^k-1)+1=2^{k+1}-1`], true)}
          ${box('exam', own('o-poly', 4, /Howmanynewdiagonalsappear/), ours)}`),

        page(html`
          ${h2('Find the formula first: regions', 'هات القانون الأول: المناطق')}
          ${p('n straight lines, no two parallel, no three through one point. The maximum number of regions is 2, 4, 7, 11 for n = 1, 2, 3, 4.', 'عندك n خطوط، مفيش اتنين متوازيين ولا تلاتة في نقطة واحدة. أكبر عدد مناطق: 2 وبعدين 4 وبعدين 7 وبعدين 11.')}
          ${ex(t('The formula', 'القانون'), [t('The nth line crosses the other n − 1 lines and adds <b>n regions</b>:', 'الخط رقم n بيقطع كل اللي قبله وبيزود <b>n منطقة</b>:'), texd`1+(1+2+\dots+n)=\frac{n^2+n+2}2`], true)}
          ${ex(t('The proof', 'الإثبات'), [t('Base: ' + tex`\frac{1+1+2}2=2` + '. One more line adds k + 1:', 'عند 1: ' + tex`\frac{1+1+2}2=2` + '. وخط زيادة بيزود ' + b('k + 1') + ':'), texd`\frac{k^2+k+2}2+(k+1)`, texd`=\frac{(k+1)^2+(k+1)+2}2`], true)}`),

        page(html`
          ${h2('Handshakes', 'السلامات')}
          ${p('n scientists (n ≥ 2) all shake hands with each other. Two make 1 handshake, three make 3.', 'عندنا n علماء (من أول 2)، وكل واحد بيسلم على الباقي. اتنين يعني سلام واحد، وتلاتة يعني 3.')}
          ${brain('k people have finished. One more walks in. How many new handshakes?', 'فيه k أشخاص خلصوا سلام. دخل واحد جديد. كام سلام زيادة؟')}
          ${ex(t('k new ones, so the number is ' + tex`\frac{n(n-1)}2` + ' ‡', 'هيزيدوا k، يبقى القانون ' + tex`\frac{n(n-1)}2` + ' ‡'), [texd`\frac{k(k-1)}2+k=\frac{(k+1)k}2`], true)}
          ${talk('dev', 'Is that not 1 + 2 + ... again?', 'مش ده نفس مجموع 1 و 2 و 3؟')}
          ${talk('scales', 'Yes: 1 + 2 + ... + (n − 1). Example 3 with one term less.', 'بالظبط: ' + tex`1+2+\dots+(n-1)` + '. مثال 3 ناقص حد.', true)}`),

        page(html`
          ${h1('The geometric sum (book)', 'المجموع الهندسي (الكتاب)')}
          ${def('For x ≠ 1:' + texd`1+x+x^2+\dots+x^n=\frac{x^{n+1}-1}{x-1}`, 'لما ' + tex`x\ne1` + ':' + texd`1+x+x^2+\dots+x^n=\frac{x^{n+1}-1}{x-1}`)}
          ${p('x ≠ 1 is only there to avoid dividing by zero. Base, n = 1: ' + tex`\frac{x^2-1}{x-1}=x+1` + '.', 'الشرط ده بس عشان مانقسمش على صفر. عند 1: ' + tex`\frac{x^2-1}{x-1}=x+1` + '.')}
          ${ex(t('Step: add ' + tex`x^{k+1}`, 'الخطوة: زوّد ' + tex`x^{k+1}`), [texd`\frac{x^{k+1}-1}{x-1}+x^{k+1}`, texd`=\frac{x^{k+1}-1+x^{k+2}-x^{k+1}}{x-1}`, texd`=\frac{x^{k+2}-1}{x-1}`], true)}
          ${hand('Put x = 2 and last power n − 1: it is Example 4.', 'حط 2 مكان x وآخر أس ناقص واحد: ده مثال 4.')}`, t('Geometric sum and binomial', 'المجموع الهندسي وذات الحدين')),

        page(html`
          ${h2('The binomial theorem (book)', 'نظرية ذات الحدين (الكتاب)')}
          ${def('For an integer n &gt; 0:' + texd`(x+a)^n=x^n+nx^{n-1}a` + texd`+\frac{n(n-1)}{2!}x^{n-2}a^2+\dots+nxa^{n-1}+a^n` + 'In short:' + texd`(x+a)^n=\sum_{r=0}^{n}{}^nC_r\,x^ra^{n-r}`, 'لأي عدد صحيح ' + tex`n>0` + ':' + texd`(x+a)^n=x^n+nx^{n-1}a` + texd`+\frac{n(n-1)}{2!}x^{n-2}a^2+\dots+nxa^{n-1}+a^n` + 'وباختصار:' + texd`(x+a)^n=\sum_{r=0}^{n}{}^nC_r\,x^ra^{n-r}`)}
          ${ex(t('Example', 'مثال'), [texd`(x+a)^3=x^3+3x^2a+3xa^2+a^3`])}
          ${ex(t('Proof', 'الإثبات'), [t('Base: both sides are x + a. Step: ' + tex`(x+a)^{k+1}=(x+a)(x+a)^k` + ', use the hypothesis, multiply by x and by a, add the like terms. The coefficient of ' + tex`x^{k-1}a^2` + ':', 'عند 1 الطرفين ' + tex`x+a` + '. الخطوة: ' + tex`(x+a)^{k+1}=(x+a)(x+a)^k` + '، استخدم الفرض، واضرب في x وفي a، واجمع المتشابه. معامل ' + tex`x^{k-1}a^2` + ':'), texd`\frac{k(k-1)}2+k=\frac{(k+1)k}2`], true)}`),

        page(html`
          ${h1('Three ways to lose marks', 'تلات طرق تضيّع الدرجات')}
          ${ex(t('Mistake 1: the wrong new term', 'الغلطة 1: الحد الجديد غلط'), [t('Put k + 1 in place of n in the last term: for ' + tex`3n-2` + ' it is ' + tex`3k+1` + ', not ' + tex`3k-1` + '.', 'حط ' + tex`k+1` + ' مكان n في آخر حد: مع ' + tex`3n-2` + ' يبقى ' + tex`3k+1` + ' مش ' + tex`3k-1` + '.')], true)}
          ${ex(t('Mistake 2: starting from ' + tex`P_{k+1}`, 'الغلطة 2: تبدأ من ' + tex`P_{k+1}`), [t('You assume only ' + tex`P_k` + '. ' + tex`P_{k+1}` + ' is the goal, not a gift.', 'إنت بتفرض ' + tex`P_k` + ' بس. أما ' + tex`P_{k+1}` + ' فهي المطلوب، مش هدية.')], true)}
          ${ex(t('Mistake 3: no base case ‡', 'الغلطة 3: من غير base case ‡'), [t('If ' + tex`2+4+\dots+2k=k(k+1)+5` + ' were true, adding ' + tex`2(k+1)` + ' gives ' + tex`(k+1)(k+2)+5` + ': the step works! But at n = 1 it says 2 = 7.', 'لو ' + tex`2+4+\dots+2k=k(k+1)+5` + ' صح، وزودت ' + tex`2(k+1)` + '، يطلع ' + tex`(k+1)(k+2)+5` + ': الخطوة ماشية! بس عند 1 بتقول إن 2 بتساوي 7.')], true)}
          ${hand('Tip: look for a common factor such as (k + 1) before you expand.', 'نصيحة: دوّر على عامل مشترك قبل ما تفك.')}`, t('The usual mistakes', 'الأخطاء المشهورة')),

        page(html`<${Fig} name="la-ind-broken" head=${t('Find the broken line', 'دوّر على السطر البايظ')} />`),

        page(html`
          <${Fireside} sub=${t('Tonight: Base Case and Inductive Step. (Our own dialogue.)', 'الليلة: الـ base case والـ inductive step. (حوار من عندنا.)')} />
          <${Chat} names=${[t('Base case', 'أول خطوة'), t('Inductive step', 'الخطوة التانية')]} lines=${A ? [
            [0, 'أنا سطر واحد، بس من غيري مفيش حاجة تبدأ.'], [1, 'وأنا كل الجبر. من غيري هتقف عند 1.'],
            [0, 'الناس بتنساني لأني سهلة.'], [1, 'وفيه قانون غلط عدّى مني علشان محدش سألك.'],
            [0, 'قانون الـ 5 الزيادة! عند 1 كنت هكشفه.'], [1, 'وفي الأسس بتاعة 2 والمربعات بدأتي من 4.'],
            [0, 'لأن عند 3 الجملة غلط. أنا ببدأ من أول رقم في الجملة.'], [1, 'يبقى اتفقنا: إنتي تزقي، وأنا أكمّل.']
          ] : [
            [0, 'I am one line, but without me nothing starts.'], [1, 'And I am all the algebra. Without me you stop at 1.'],
            [0, 'People forget me because I am easy.'], [1, 'A false formula once passed through me, because nobody asked you.'],
            [0, 'The one with the extra 5! At n = 1 I would have caught it.'], [1, 'For ' + tex`2^n\ge n^2` + ' you started at 4.'],
            [0, 'Because it is false at 3. I start at the first n of the statement.'], [1, 'Agreed then: you push, I carry on.']
          ]} />`),

        page(html`
          <${Dumb} qa=${A ? [['لازم أبدأ من الطرف الشمال؟', 'لأ، بس ده الأسهل. المهم توصل طرف بالتاني، أو تفك الاتنين ويطلعوا زي بعض.'], ['الـ k هي n؟', 'الـ k رقم عام واحد بنفرض الجملة عنده. والـ n اسم المتغير في الجملة كلها.'], ['أنهي قانون فيهم أحفظه؟', 'القوانين بتتكتبلك في السؤال. اللي بتحفظه هو <b>الخمس سطور</b>.']] : [['Must I start from the left side?', 'No, but it is the easiest. You must connect one side to the other, or expand both and get the same.'], ['Is k the same as n?', 'k is one general number at which we assume the statement. n is the variable of the whole statement.'], ['Which formulas do I memorize?', 'The formula is given in the question. What you memorize is the <b>five lines</b>.']]} />
          ${ex(t('What the doctors asked', 'الدكاترة سألوا في إيه'), [t('<b>Written, 5 marks each:</b> powers of 2 (2021/22 and 2022/23), the sum of cubes (2022/23), ' + tex`(n+1)^2+\dots+(2n)^2` + ' (2021/22).', '<b>مقالي، كل واحد بـ 5:</b> قوى 2 (في السنتين)، والمكعبات (' + b('2022/23') + ')، و ' + tex`(n+1)^2+\dots+(2n)^2` + ' (' + b('2021/22') + ').'), t('<b>Choice:</b> "we replace k with k + 1", and the first k even integers.', '<b>اختياري:</b> بنحط ' + b('k + 1') + ' مكان k، ومجموع أول k أعداد زوجية.'), t('Finals 2023/24 and 2025/26: nothing.', 'فاينل ' + b('2023/24') + ' و ' + b('2025/26') + ': ولا سؤال.')], true)}`, t('Exam corner', 'ركن الامتحان')),

        page(html`
          <${Bullets} items=${A ? [
            'الجملة اسمها ' + tex`P_n` + '، ولكل n نسخة.', 'حالات كتير صح <b>مش إثبات</b>. وحالة واحدة غلط تكفي للرفض.', 'الـ <b>base case</b>: أول n في الجملة، مش دايمًا 1.', 'الـ <b>hypothesis</b>: افرض ' + tex`P_k` + ' واكتبها.', 'حط ' + tex`(k+1)` + ' <b>بين قوسين</b> مكان كل k.', 'الحد الجديد هو آخر حد عند ' + tex`k+1` + '.', 'قوى 2: ' + tex`2^k+2^k=2^{k+1}` + '.', 'لو أول حد فيه n، شوف مين <b>خرج</b> ومين دخل.', 'عامل مشترك الأول. مش شايفه؟ فك الطرفين.', 'جملة الختام <b>جزء من الإثبات</b>.'
          ] : [
            'The statement is ' + tex`P_n` + ': one for every n.', 'Many true cases are <b>not a proof</b>. One false case is enough to reject.', '<b>Base case:</b> the first n of the statement, not always 1.', '<b>Hypothesis:</b> assume ' + tex`P_k` + ' and write it out.', 'Put (k + 1) <b>in brackets</b> for every k.', 'The new term is the last term with k + 1.', 'Powers of 2: ' + tex`2^k+2^k=2^{k+1}` + '.', 'n in the first term? See what <b>left</b> and what entered.', 'Common factor first. Not visible? Expand both sides.', 'The last sentence is <b>part of the proof</b>.'
          ]} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            ${h1('They all fall', 'كله وقع')}
            <${P}>${t('One push, one step, every natural number.', 'زقة واحدة، وخطوة واحدة، وكل الأعداد الطبيعية.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [4], t: Date.now() } }}>${t('Take the Lecture 4 quiz', 'حل كويز المحاضرة 4')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 4, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 4, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((q, i, all) => i === all.length - 1 ? Object.assign(q, { center: true }) : q);
    }
  };
})();
