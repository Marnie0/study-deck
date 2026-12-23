// Head First chapter for Calculus Lecture 7 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Integration: antiderivatives and + c, the table of formulas, the method, Example 1.1 and 2, the section's rules with f and f', trig squares, inverse trig,
// the Fundamental Theorem, signed and total area, Sheets 2 and 3. Every fact, example and number comes from the lecture's notes; analogies and drills marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.calc = H.chapters.calc || {};
  const { html, T } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-calc7')) {
    const s = document.createElement('style'); s.id = 'hf-css-calc7';
    s.textContent = `
.hfb .hfp math.tml-display{ margin:.28em 0; overflow:hidden; } .hfb .hfp .mw-d{ margin:.2em 0; line-height:1.9; }
.hfb .hfp math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.32em; } .hfb .hfp .hf-mcq math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.16em; } .hfb .hfp .hf-calc7-rp .w math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.1em; } .hfb .hfp .hf-calc7-sh math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.16em; }
.hfb .hf-calc7-ex{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 10px 6px; background:var(--paper); }
.hfb .hf-calc7-ex.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 26%, transparent); }
.hfb .hf-calc7-ex > b.t{ display:block; font:800 13.5px/1.25 var(--body); color:var(--hf-k); margin-bottom:2px; }
.hfb .hf-calc7-ex > p{ margin:0; font-size:14px; line-height:1.4; color:var(--ink); } .hf-ar .hf-calc7-ex > p, .hf-ar .hf-calc7-ex > b.t{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-calc7-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-calc7-tb > span{ padding:4px 8px; font-size:13.8px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; display:flex; align-items:center; }
.hfb .hf-calc7-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-calc7-tb > span.k{ background:var(--hf-grey); font-weight:600; }
.hf-ar .hf-calc7-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-calc7-ol{ display:grid; gap:4px; margin:0; padding:0; list-style:none; counter-reset:c7; }
.hfb .hf-calc7-ol li{ position:relative; padding-left:26px; font-size:14px; line-height:1.38; color:var(--ink); counter-increment:c7; }
.hfb .hf-calc7-ol li::before{ content:counter(c7); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-calc7-ol li{ padding-left:0; padding-right:26px; line-height:1.58; font-family:"IBM Plex Sans Arabic", var(--body); } .hf-ar .hf-calc7-ol li::before{ left:auto; right:0; top:2px; }
.hfb .hf-calc7-rp{ display:grid; gap:4px; direction:ltr; }
.hfb .hf-calc7-rp .q{ margin:0; font:600 13.8px/1.35 var(--body); color:var(--ink); } .hfb .hf-calc7-rp .q small{ font:600 12.5px/1 var(--body); color:var(--graphite); }
.hfb .hf-calc7-rp .os{ display:grid; gap:4px; margin-top:3px; }
.hfb .hf-calc7-rp .tf{ display:grid; grid-template-columns:minmax(0,1fr) 112px; gap:8px; align-items:center; } .hfb .hf-calc7-rp .tf .os{ margin:0; }
.hfb .hf-calc7-rp .os button{ font:600 13.5px/1.2 var(--body); min-height:32px; padding:3px 4px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:center; }
.hfb .hf-calc7-rp .os button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); } .hfb .hf-calc7-rp .os button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 11%, var(--paper)); }
.hfb .hf-calc7-rp .w{ margin:0; min-height:50px; border-left:3px solid var(--hf-k); padding-left:9px; font-size:13.5px; line-height:1.36; color:var(--ink); }
.hf-ar .hf-calc7-rp .w[dir=rtl]{ border-left:0; padding-left:0; border-right:3px solid var(--hf-k); padding-right:9px; font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-calc7-svg text{ direction:ltr; unicode-bidi:isolate; }
.hfb .hf-calc7-svg{ display:block; width:100%; height:auto; } .hfb .hf-calc7-svg text{ fill:var(--ink); font:600 14.5px var(--body); }
.hfb .hf-calc7-svg .c{ fill:none; stroke:var(--hf-k); stroke-width:3; } .hfb .hf-calc7-svg .l{ fill:none; stroke:var(--hf-red); stroke-width:2.4; } .hfb .hf-calc7-svg .g{ fill:none; stroke:var(--graphite); stroke-width:1.3; }
`;
    document.head.appendChild(s);
  }

  const strip = s => String(s).replace(/<[^>]+>/g, '');
  const noref = s => String(s).replace(/\s*\(L\d[^()]*\)\s*$/, '');
  const Ex = ({ t, k, children }) => html`<div className=${'hf-calc7-ex hf-in' + (k ? ' k' : '')}>${t && html`<b className="t">${T(t)}</b>`}${[].concat(children).filter(Boolean).map((x, i) => html`<p key=${i}>${typeof x === 'string' ? T(x) : x}</p>`)}</div>`;
  const TB = ({ cols, rows, head }) => html`<div className="hf-calc7-tb hf-in" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
  const OL = ({ items }) => html`<ol className="hf-calc7-ol hf-in">${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;

  const shortSrc = s => strip(s).replace(/^Exam /, '').replace(/, Exam /g, ', ').replace(/ Model B/g, ' B');
  // several short questions of the doctors on one page: every one is answered on its own, and the reason of the last tap is shown below
  function Rapid({ id, qs, cols = 4 }) {
    const ar = useAr(), [p, setP] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null);
    const why = last == null ? null : ar && qs[last][1] ? qs[last][1][p[last]] : qs[last][0].o[p[last]][1];
    return html`<div className="hf-calc7-rp hf-in">${qs.map(([q], i) => html`<div key=${i} className=${q.o.length === 2 ? 'tf' : ''}><p className="q">${T((i + 1) + '. ' + q.q)} <small>${qs.length === 1 ? strip(q.src) : shortSrc(q.src)}</small></p>
        <div className="os" style=${{ gridTemplateColumns: `repeat(${q.o.length === 2 ? 2 : [].concat(cols)[i] || [].concat(cols)[0]}, minmax(0,1fr))` }}>${q.o.map((o, j) => html`<button key=${j} className=${p[i] == null ? '' : j === q.a ? 'ok' : j === p[i] ? 'no' : ''} aria-pressed=${String(p[i] === j)} onClick=${() => { if (p[i] == null) setP(Object.assign({}, p, { [i]: j })); setLast(i); }}>${T(o[0])}</button>`)}</div></div>`)}
      <p className="w" dir=${ar ? 'rtl' : 'ltr'}>${why ? T((ar ? 'سؤال ' : 'Question ') + (last + 1) + ': ' + noref(why)) : ar ? 'اختار إجابة، والسبب هيظهر هنا.' : 'Pick an answer and the reason appears here.'}</p></div>`;
  }

  H.chapters.calc[7] = {
    title: 'Integration', kicker: 'Chapter 7', run: 'antiderivatives, definite integral',
    ar: { title: 'التكامل', kicker: 'الفصل 7', run: 'عكس المشتقة والتكامل المحدد' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, Go } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 7), arQ = ((window.AR && window.AR.calc && window.AR.calc.lectures && window.AR.calc.lectures[7]) || {}).quiz || [];
      const norm = s => strip(s).replace(/[\s\u2061]+/g, '');
      const find = re => lec.quiz.findIndex(x => x.src && re.test(norm(x.q) + '|' + norm(x.src)));   // the doctors' questions; the pattern sees the text without spaces and tags, then | and the source
      const get = re => { const i = find(re), q = lec.quiz[i]; return q ? [Object.assign({}, q, { o: q.o.map(o => [o[0], noref(o[1])]) }), arQ[i] && arQ[i].map(noref)] : null; };
      const mq = (id, re) => { const g = get(re); return g && html`<${MCQ} id=${id} q=${g[0]} why=${g[1]} />`; };
      const rq = (id, cols, ...res) => html`<${Rapid} id=${id} cols=${cols} qs=${res.map(get).filter(Boolean)} />`;
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<p className="hf-p small">${X(en, ar)}</p>`;
      const ex = (tt, lines, k) => html`<${Ex} t=${tt} k=${k}>${lines}</${Ex}>`;
      const exam = (el, title) => html`<${Box} kind="exam" title=${title}>${el}</${Box}>`;
      const L = (a, x) => '<bdi dir="ltr">' + a + ') ' + x + '</bdi>';
      const wr = (id, tt, q, lines) => html`<${Box} kind="pencil" title=${tt}>${S(q[0], q[1])}<${Gap} h=${5} /><${Reveal} id=${id}>${ex(null, lines)}</${Reveal}></${Box}>`;
      const fromLec = t('From the lecture', 'من أمثلة المحاضرة'), fromSheet = t('From Sheets 2 and 3', 'من الشيت التاني والتالت');
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('I took a function and differentiated it. I got ' + tex`2x` + '. What did I start with? Is there only one answer?', 'أنا أخدت دالة واشتقيتها وطلعت ' + tex`2x` + '. كنت بادئ بإيه؟ وهل فيه إجابة واحدة بس؟')}</${Box}>
          <${P} small=${true}>${X('Think of a film played <b>backwards</b>. Differentiation plays it forwards, integration runs it back to the first scene. (Our analogy.)', 'تخيّل فيلم شغال <b>بالعكس</b>. التفاضل بيمشيه لقدام، والتكامل بيرجّعه لأول مشهد. (تشبيه من عندنا.)')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Solve on paper</b> before you tap an answer.', '<b>حل على ورقة</b> قبل ما تدوس على الإجابة.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('A misprint in the slides or the book, corrected, or a fact that is not in the files.', 'غلطة مطبوعة واتصلّحت، أو معلومة مش موجودة في الملفات.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('You can always check yourself here: differentiate the answer!', 'هنا تقدر تراجع نفسك دايمًا: اشتق الإجابة!')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">7</span><span className="t">${A ? html`الفصل السابع<br/>التكامل` : html`Chapter seven<br/>Integration`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Run the Derivative Backwards', 'شغّل المشتقة بالعكس')}</${H1}></div>
          <${Talk} who="dev">${X('I know how fast it moves. I want to know <b>where it is</b>.', 'أنا عارف سرعته قد إيه. عايز أعرف <b>هو فين</b>.')}</${Talk}>
          <${Talk} who="curve" flip=${true}>${X('Then you need to <b>undo</b> the derivative. That is integration.', 'يبقى محتاج <b>ترجع</b> من المشتقة للدالة. وده هو التكامل.')}</${Talk}>
          <${P} small=${true}>${X('The lecture starts with a <b>space shuttle</b>. It comes back as a glider, with one choice of landing site, so the flight must be computed exactly. Height ' + tex`s(t)` + ', velocity ' + tex`v=s'` + ', acceleration ' + tex`a=v'` + '. We know ' + tex`s''(t)=-32` + ' and we want ' + tex`s(t)` + '.', 'المحاضرة بادئة بـ <b>مكوك فضاء</b>. بيرجع زي الطيارة الشراعية ومعاه فرصة هبوط واحدة، فلازم الحساب يبقى دقيق. الارتفاع ' + tex`s(t)` + ' والسرعة ' + tex`v=s'` + ' والعجلة ' + tex`a=v'` + '. إحنا عارفين ' + tex`s''(t)=-32` + ' وعايزين ' + tex`s(t)` + '.')}</${P}>
          <${Hand} arrow="right">${t('We solve the shuttle in a few pages.', 'هنحل المكوك بعد كام صفحة.')}</${Hand}>`, t('Antiderivatives', 'عكس المشتقة')),

        page(html`
          <${H1}>${t('The antiderivative', 'الـ antiderivative')}</${H1}>
          <${Def}>${X('Any function F such that ' + tex`F'(x)=f(x)` + ' is called an <b>antiderivative</b> (or primitive, or indefinite integral) of f.', 'أي دالة F مشتقتها هي f، يعني ' + tex`F'(x)=f(x)` + '، اسمها <b>antiderivative</b> للدالة f، وليها اسم تاني primitive.')}</${Def}>
          ${ex(t('Example 1.1: an antiderivative of ' + tex`x^2`, 'مثال 1.1: عايزين antiderivative لـ ' + tex`x^2`), [t(tex`\frac13x^3` + ' works. So does ' + tex`\frac13x^3+5` + '. So does any ' + tex`\frac13x^3+c` + ':', 'تنفع ' + tex`\frac13x^3` + '، وتنفع ' + tex`\frac13x^3+5` + '، وتنفع أي ' + tex`\frac13x^3+c` + ':'), texd`\frac{d}{dx}\left[\frac13x^3+c\right]=x^2`], true)}
          <${P} small=${true}>${X('Why? The derivative of a constant is 0. So an antiderivative is <b>not unique</b>: for ' + tex`2x` + ', both ' + tex`x^2` + ' and ' + tex`x^2+1` + ' work.', 'ليه؟ لأن مشتقة الثابت صفر. يعني الـ antiderivative <b>مش وحيدة</b>: لـ ' + tex`2x` + ' تنفع ' + tex`x^2` + ' وتنفع ' + tex`x^2+1` + '.')}</${P}>
          <${Hand}>${t('That answers the first question of the chapter.', 'وده جواب أول سؤال في الفصل.')}</${Hand}>`),

        page(html`<${Fig} name="ca-antifam" head=${t('Same slope, different height', 'نفس الميل بس الارتفاع مختلف')} />`),

        page(html`
          <${H2}>${t('The symbol and its words', 'الرمز وأسامي أجزائه')}</${H2}>
          <${Def}>${X('<b>Definition 1.1.</b> Let F be any antiderivative of f. The <b>indefinite integral</b> of f(x) with respect to x is' + texd`\int f(x)\,dx=F(x)+c` + 'where c is an arbitrary constant, the <b>constant of integration</b>.', '<b>تعريف 1.1:</b> لو F أي antiderivative للدالة f، يبقى الـ <b>indefinite integral</b> هو:' + texd`\int f(x)\,dx=F(x)+c` + 'والـ c ثابت اختياري اسمه <b>constant of integration</b>.')}</${Def}>
          <${TB} cols="auto 1fr" rows=${[[tex`\int`, t('the <b>integral sign</b>', 'اسمها <b>integral sign</b>')], [tex`f(x)`, t('the <b>integrand</b>', 'اسمها <b>integrand</b>')], [tex`x`, t('the <b>variable of integration</b>', 'اسمه <b>variable of integration</b>')]]} />
          <${P} small=${true}>${X('Read it "the integral of f with respect to x". It means the <b>set of all antiderivatives</b> of f. The process is called <b>integration</b>.', 'الرمز كله معناه <b>مجموعة كل الـ antiderivatives</b> للدالة، والعملية نفسها اسمها <b>integration</b>.')}</${P}>
          <${P} small=${true}>${X('<b>General antiderivative</b> (book, Definition 1.28): on an interval I the most general one is ' + tex`F(x)+C` + ', C any real constant.', 'الـ <b>general antiderivative</b> (الكتاب، تعريف 1.28): أعم شكل على فترة I هو ' + tex`F(x)+C` + '، والـ C أي رقم حقيقي.')}</${P}>`),

        page(html`
          <${H2}>${t('Land the shuttle', 'نزّل المكوك')}</${H2}>
          <${P} small=${true}>${X('Know ' + tex`s''=-32` + ', velocity ' + tex`v_0` + ' and height ' + tex`s_0` + ' at t = 0. Find ' + tex`s(t)` + '.', 'معانا ' + tex`s''=-32` + '، والسرعة ' + tex`v_0` + ' والارتفاع ' + tex`s_0` + ' عند الزمن صفر. هات ' + tex`s(t)` + '.')}</${P}>
          ${ex(t('Integrate once: velocity', 'كامل مرة: السرعة'), [texd`v(t)=\int-32\,dt=-32t+c_1`, t(tex`v(0)=v_0` + ' gives ' + tex`c_1=v_0` + '.', 'من ' + tex`v(0)=v_0` + ' يبقى ' + tex`c_1=v_0` + '.')], true)}
          ${ex(t('Integrate again: height', 'كامل تاني: الارتفاع'), [texd`s(t)=\int(-32t+v_0)\,dt`, texd`=-16t^2+v_0t+c_2`, t(tex`s(0)=s_0` + ' gives ' + tex`c_2=s_0` + '.', 'من ' + tex`s(0)=s_0` + ' يبقى ' + tex`c_2=s_0` + '.')], true)}
          <${Def}>${X(texd`s(t)=-16t^2+v_0t+s_0`, texd`s(t)=-16t^2+v_0t+s_0`)}</${Def}>
          <${Hand}>${t('Each integration gives one constant, each condition finds one.', 'كل تكامل بيدّي ثابت، وكل شرط بيجيب ثابت.')}</${Hand}>`),

        page(html`
          <${H2}>${t('A function or a number?', 'الناتج دالة ولا رقم؟')}</${H2}>
          <${TB} head=${true} cols="1fr 1fr" rows=${[[t('Indefinite', 'غير محدد'), t('Definite', 'محدد')], [t('no limits', 'من غير حدود'), t('has limits', 'ليه حدود')], [tex`\int x^2\,dx=\frac{x^3}{3}+c`, tex`\int_1^2x^2\,dx=\frac73`], [t('a <b>function</b> with + c', '<b>دالة</b> ومعاها c'), t('a <b>number</b>, no c', '<b>رقم</b> من غير c')]]} />
          <${Box} kind="pencil">${S('What will the answer be: a function (F) or a number (N)? Our own drill.', 'الناتج هيبقى دالة (F) ولا رقم (N)؟ التدريب ده من عندنا.')}
          <${Sort} id="s-fn" bins=${[['F', t('function', 'دالة')], ['N', t('number', 'رقم')]]} items=${[[tex`\int\cos x\,dx`, 0], [tex`\int_0^{\pi}\sin x\,dx`, 1], [tex`\int dy`, 0], [tex`\int_1^5x^2\,dx`, 1]]} /></${Box}>`),

        page(html`
          <${H1}>${t('The table, part 1', 'الجدول، الجزء الأول')}</${H1}>
          <${P} small=${true}>${X('Reverse any derivative formula and you get an integral. This table is the base of the whole lecture: <b>memorise it</b>. Add + c to every result.', 'أي قانون تفاضل لو عكسته يديك قانون تكامل. الجدول ده أساس المحاضرة كلها، <b>فاحفظه</b>. وكل ناتج زوّد عليه c.')}</${P}>
          <${TB} head=${true} cols="auto 1.1fr 1fr" rows=${[['', t('Integral', 'التكامل'), t('Result', 'الناتج')], ['1', tex`\int a\,dx`, tex`ax`], ['2', tex`\int x^n\,dx,\ n\ne-1`, tex`\frac{x^{n+1}}{n+1}`], ['3', tex`\int\frac1x\,dx`, tex`\ln|x|`], ['4', tex`\int\sin x\,dx`, tex`-\cos x`], ['5', tex`\int\cos x\,dx`, tex`\sin x`], ['6', tex`\int\sec^2x\,dx`, tex`\tan x`], ['7', tex`\int\csc^2x\,dx`, tex`-\cot x`]]} />`, t('The table', 'الجدول')),

        page(html`
          <${H2}>${t('Part 2: hyperbolic, exponential', 'الجزء التاني: hyperbolic والأسية')}</${H2}>
          <${TB} head=${true} cols="auto 1.2fr 1fr" rows=${[['', t('Integral', 'التكامل'), t('Result', 'الناتج')], ['8', tex`\int\sinh x\,dx`, tex`\cosh x`], ['9', tex`\int\cosh x\,dx`, tex`\sinh x`], ['10', tex`\int\operatorname{sech}^2x\,dx`, tex`\tanh x`], ['11', tex`\int\operatorname{csch}^2x\,dx`, tex`-\coth x`], ['12', tex`\int e^{kx}\,dx`, tex`\frac1ke^{kx}`], ['13', tex`\int a^x\,dx`, tex`\frac{a^x}{\ln a}`], ['', tex`\int\sec x\tan x\,dx`, tex`\sec x`], ['', tex`\int\csc x\cot x\,dx`, tex`-\csc x`]]} />
          <${P} small=${true}>${X('In 13: ' + tex`a>0` + ' and ' + tex`a\ne1` + ', because ' + tex`\ln1=0` + ' cannot be in the bottom. The last two have no number: they are in Revision 2 and in the section.', 'في رقم 13 لازم ' + tex`a>0` + ' و ' + tex`a\ne1` + '، لأن ' + tex`\ln1=0` + ' ومينفعش نقسم على صفر. وآخر اتنين مش مترقمين، موجودين في مراجعة 2 والسكشن.')}</${P}>`),

        page(html`
          <${H2}>${t('Part 3: the inverse functions', 'الجزء التالت: الدوال العكسية')}</${H2}>
          <${TB} cols="auto 1.1fr 1fr" rows=${[['14', tex`\int\frac{dx}{\sqrt{a^2-x^2}}`, tex`\sin^{-1}\frac xa`], ['15', tex`\int\frac{-dx}{\sqrt{a^2-x^2}}`, tex`\cos^{-1}\frac xa`], ['16', tex`\int\frac{dx}{x^2+a^2}`, tex`\frac1a\tan^{-1}\frac xa`], ['17', tex`\int\frac{-dx}{x^2+a^2}`, tex`\frac1a\cot^{-1}\frac xa`], ['18', tex`\int\frac{dx}{x\sqrt{x^2-a^2}}`, tex`\frac1a\sec^{-1}\frac xa`], ['19', tex`\int\frac{dx}{x^2-a^2}`, tex`-\frac1a\coth^{-1}\frac xa` + ' ‡'], ['20', tex`\int\frac{dx}{a^2-x^2}`, tex`\frac1a\tanh^{-1}\frac xa`], ['21', tex`\int\frac{dx}{\sqrt{x^2+a^2}}`, tex`\sinh^{-1}\frac xa`], ['22', tex`\int\frac{dx}{\sqrt{x^2-a^2}}`, tex`\cosh^{-1}\frac xa`]]} />`),

        page(html`
          <${H2}>${t('Three things people mix up', 'تلات حاجات بتتلخبط')}</${H2}>
          <${Box} kind="watch">${S('<b>The minus.</b> ' + tex`\sin` + ', ' + tex`\csc^2` + ', ' + tex`\csc\cot` + ' and ' + tex`\operatorname{csch}^2` + ' give a minus. ' + tex`\sinh` + ' does <b>not</b>: it gives ' + tex`+\cosh x` + '.', '<b>السالب:</b> بييجي مع ' + tex`\sin` + ' و ' + tex`\csc^2` + ' و ' + tex`\csc\cot` + ' و ' + tex`\operatorname{csch}^2` + '. إنما ' + tex`\sinh` + ' <b>لأ</b>، بتدّي ' + tex`+\cosh x` + '.')}</${Box}>
          <${P} small=${true}>${X('<b>The 1/a.</b> The forms with <b>no root</b> (16, 17, 19, 20) and formula 18 have 1/a in front. The other root forms (14, 15, 21, 22) have nothing.', '<b>الواحد على a:</b> الأشكال اللي <b>من غير جذر</b> (16 و 17 و 19 و 20) ومعاهم 18 قدامهم واحد على a. وباقي أشكال الجذر (14 و 15 و 21 و 22) مفيش قدامهم حاجة.')}</${P}>
          ${ex(t('‡ Slide error in formula 19', '‡ غلطة في قانون 19'), [t('The lecture and the book write a plus. The right result has a <b>minus</b>:', 'المحاضرة والكتاب كاتبينه بالموجب، والصح <b>بالسالب</b>:'), texd`\frac{d}{dx}\coth^{-1}x=\frac{1}{1-x^2}=\frac{-1}{x^2-1}`], true)}
          <${P} small=${true}>${X('The book numbers its table differently and writes ' + tex`\log|x|` + ' for ' + tex`\int\frac1x\,dx` + '. It means ' + tex`\ln|x|` + ' ‡.', 'الكتاب ترقيم جدوله مختلف، وكاتب ' + tex`\log|x|` + ' مكان ' + tex`\ln|x|` + ' وهو يقصد اللوغاريتم الطبيعي ‡.')}</${P}>`),

        page(html`
          <${H2}>${t('The course book’s second table', 'جدول الكتاب التاني')}</${H2}>
          <${P} small=${true}>${X('The 2023/2024 book adds four trig integrals, and writes the hyperbolic answers with <b>ln</b>. Add + c.', 'كتاب <bdi dir="ltr">2023/2024</bdi> زوّد أربع تكاملات مثلثية، وكتب نواتج الـ hyperbolic بـ <b>ln</b>. وزوّد c على كل ناتج.')}</${P}>
          <${TB} cols="1fr 1.5fr" rows=${[[tex`\int\tan x\,dx`, tex`-\ln|\cos x|`], [tex`\int\cot x\,dx`, tex`\ln|\sin x|`], [tex`\int\sec x\,dx`, tex`\ln\left|\tan\left(\frac x2+\frac\pi4\right)\right|`], [tex`\int\csc x\,dx`, tex`\ln\left|\tan\frac x2\right|`], [tex`\int\frac{dx}{a^2-x^2}`, tex`\frac{1}{2a}\ln\left|\frac{a+x}{a-x}\right|`], [tex`\int\frac{dx}{\sqrt{x^2\pm a^2}}`, tex`\ln\left|x+\sqrt{x^2\pm a^2}\right|`]]} />
          <${Hand}>${t('Same answers as 20 to 22, in another form.', 'نفس نواتج 20 لـ 22 بس بشكل تاني.')}</${Hand}>`),

        page(html`<${Fig} name="ca-formcards" head=${t('Cover the answer, say it, look', 'قولها الأول وبعدين بص')} />`),

        page(html`${exam(rq('r-t1', [4, 4, 2, 4], /Thevalueof∫1xdxis/, /∫dxis/, /∫exdxis/, /∫e2xdx/))}`),
        page(html`${exam(rq('r-t2', [4, 2, 2], /sec2xdx/, /Thevalueof∫11−x2dxis/, /Thevalueof∫11\+x2dxis\|/))}
          <${Hand}>${t('1/(1 + x²) came in every final from 2021/22 to 2025/26!', 'تكامل الـ inverse tangent جه في كل فاينال من 2021 لحد 2026!')}</${Hand}>`),

        page(html`
          <${H1}>${t('Five steps for any integral', 'خمس خطوات لأي تكامل')}</${H1}>
          <${OL} items=${A ? ['<b>بص على الشكل.</b> مفيش قاعدة ضرب ولا قاعدة قسمة في التكامل. افتح الأقواس، أو اقسم كل حد فوق على اللي تحت.', '<b>اكتب</b> كل جذر وكسر على شكل أس.', '<b>كامل حد حد.</b> والثابت المضروب بيستنى بره.', 'اكتب <b>c مرة واحدة</b> في الآخر.', '<b>اتأكد:</b> اشتق إجابتك، لازم ترجع للأصل.'] : ['<b>Look at the form.</b> There is no product rule and no quotient rule for integrals. Open the brackets, or divide every term of the top by the bottom.', '<b>Write</b> every root and fraction as a power.', '<b>Integrate term by term.</b> A constant multiplier stays outside.', 'Write <b>one + c</b> at the end.', '<b>Self-check:</b> differentiate the answer back.']} />
          <${Def}>${X(texd`\int[k f\pm m g]\,dx` + texd`=k\int f\,dx\pm m\int g\,dx`, texd`\int[k f\pm m g]\,dx` + texd`=k\int f\,dx\pm m\int g\,dx`)}</${Def}>
          <${Hand}>${t('One constant is enough for the whole answer.', 'ثابت واحد يكفي الإجابة كلها.')}</${Hand}>`, t('The method', 'الطريقة')),

        page(html`
          <${H2}>${t('Powers: add 1, divide', 'الأسس: زوّد 1 واقسم')}</${H2}>
          <${Def}>${X(texd`\sqrt[n]{x^m}=x^{m/n}\quad\frac{1}{x^m}=x^{-m}` + texd`\frac{1}{\sqrt x}=x^{-1/2}`, texd`\sqrt[n]{x^m}=x^{m/n}\quad\frac{1}{x^m}=x^{-m}` + texd`\frac{1}{\sqrt x}=x^{-1/2}`)}</${Def}>
          <${P} small=${true}>${X('<b>The one exception:</b> for ' + tex`n=-1` + ' the rule would divide by 0. Use ' + tex`\int x^{-1}\,dx=\ln|x|+c` + '.', '<b>الاستثناء الوحيد:</b> لما ' + tex`n=-1` + ' القاعدة هتقسم على صفر. ساعتها ' + tex`\int x^{-1}\,dx=\ln|x|+c` + '.')}</${P}>
          <${Box} kind="watch">${S('<b>Common mistakes:</b><br/>• forgetting + c<br/>• ' + tex`-6+1=-5` + ', not −7<br/>• dividing by the old power<br/>• integrating top and bottom separately<br/>• treating ' + tex`\pi^2` + ' or ' + tex`e^e` + ' as a power of x: the integral of ' + tex`\pi^2` + ' is ' + tex`\pi^2x`, '<b>أشهر الغلطات:</b><br/>• تنسى c<br/>• الصح ' + tex`-6+1=-5` + ' مش <bdi dir="ltr">−7</bdi><br/>• تقسم على الأس القديم<br/>• تكامل البسط لوحده والمقام لوحده<br/>• تعامل ' + tex`\pi^2` + ' أو ' + tex`e^e` + ' كأنهم أس لـ x، وتكامل ' + tex`\pi^2` + ' هو ' + tex`\pi^2x`)}</${Box}>`),

        page(html`<${Fig} name="ca-powerup" head=${t('Three moves and a check', 'تلات حركات ومراجعة')} />`),

        page(html`
          <${H2}>${t('Warm-up: the book\'s Example 3', 'تسخين: مثال 3 في الكتاب')}</${H2}>
          <${TB} cols="1fr 1fr" rows=${[[tex`\int5\,dx`, tex`5x+c`], [tex`\int-7\,dx`, tex`-7x+c`], [tex`\int\frac{-5}{3}\,dx`, tex`\frac{-5}{3}x+c`], [tex`\int x^3\,dx`, tex`\frac14x^4+c`], [tex`\int\frac{1}{x^4}\,dx`, tex`\frac{x^{-3}}{-3}+c`]]} />
          ${ex(t('Check the last one: differentiate back', 'نتأكد من آخر واحدة: اشتق'), [texd`\frac{d}{dx}\left(\frac{x^{-3}}{-3}\right)=\frac{-3x^{-4}}{-3}`, texd`=x^{-4}`], true)}
          <${Talk} who="lens">${X('The derivative of your answer must be the function you started with. Every time.', 'مشتقة إجابتك لازم تطلع الدالة اللي بدأت بيها. كل مرة.')}</${Talk}>`),

        page(html`${exam(rq('r-p1', 2, /∫1x4dx/, /\(2x\+4\)dxis\|Exam2022/, /∫\(x\+1\)dx/))}`),

        page(html`
          <${H1}>${t('Example 1.1', 'مثال 1.1')}</${H1}>
          ${ex(L('a', tex`\int(5t^3-10t^{-6}+4)\,dt`), [texd`=5\cdot\frac{t^4}{4}-10\cdot\frac{t^{-5}}{-5}+4t+c`, texd`=\tfrac54t^4+2t^{-5}+4t+c`, t('Three terms. Note ' + tex`-6+1=-5` + '.', 'تلات حدود. وركّز إن ' + tex`-6+1=-5` + '.')], true)}
          ${ex(L('b', tex`\int(x^8+x^{-8})\,dx`), [texd`=\tfrac19x^9-\tfrac17x^{-7}+c`, t('Negative exponent: ' + tex`-8+1=-7` + '.', 'أس سالب: ' + tex`-8+1=-7` + '.')])}
          ${ex(L('d', tex`\int dy`), [texd`=\int1\,dy=y+c`, t('Do not make it harder than it is.', 'ماتصعبهاش على نفسك.')])}`, t('Example 1.1', 'مثال 1.1')),

        page(html`
          <${H2}>${t('e) A product: open the brackets', 'المسألة e: ضرب، يبقى افتح الأقواس')}</${H2}>
          ${ex(tex`\int(w+\sqrt[3]w)(4-w^2)\,dw`, [t('Here ' + tex`w^{1/3}\cdot w^2=w^{7/3}` + '.', 'هنا ' + tex`w^{1/3}\cdot w^2=w^{7/3}` + '.'), texd`=\int(4w-w^3+4w^{1/3}-w^{7/3})\,dw`, texd`=2w^2-\tfrac14w^4+3w^{4/3}-\tfrac{3}{10}w^{10/3}+c`], true)}
          ${exam(rq('r-open', 2, /\(1\+x\)\(1\+2x\)/))}`),

        page(html`
          <${H2}>${t('f) A quotient: divide every term', 'المسألة f: قسمة، يبقى اقسم كل حد')}</${H2}>
          ${ex(tex`\int\frac{4x^{10}-2x^4+15x^2}{x^3}\,dx`, [texd`=\int\left(4x^7-2x+\frac{15}{x}\right)dx`, texd`=\tfrac12x^8-x^2+15\ln|x|+c`], true)}
          ${ex(t('Differentiate it back', 'اشتق عشان تتأكد'), [texd`\frac{d}{dx}\left(\tfrac12x^8-x^2+15\ln|x|\right)`, texd`=4x^7-2x+\frac{15}{x}`, t('The same function.', 'نفس الدالة بالظبط.')])}
          <${Box} kind="exam" title=${t('Exam note', 'ملحوظة امتحان')}>${S('Parts c, e and f came back <b>word for word</b> in finals. Solve them without looking.', 'المسائل c و e و f جم في الفاينالات <b>بالنص</b>. حلهم من غير ما تبص.')}</${Box}>`),

        page(html`<${Fig} name="ca-rewrite" head=${t('c, e and f, line by line', 'التلاتة سطر بسطر')} />`),

        page(html`
          <${Box} kind="pencil">${S('Be the marker (our own drill). Right ✓ or wrong ✗? Differentiate each one back.', 'خليك المصحّح (تدريب من عندنا). صح ✓ ولا غلط ✗؟ اشتق كل واحدة وشوف.')}
          <${Sort} id="s-mark" bins=${[['✓', t('right', 'صح')], ['✗', t('wrong', 'غلط')]]} items=${[[tex`\int x^{-6}\,dx=\frac{x^{-7}}{-7}+c`, 1], [tex`\int x^4\,dx=\frac{x^5}{5}+c`, 0], [tex`\int\pi^2\,dx=\frac{\pi^3}{3}+c`, 1], [tex`\int\sinh x\,dx=\cosh x+c`, 0], [tex`\int x^{-1}\,dx=\ln|x|+c`, 0], [tex`\int\csc^2x\,dx=\cot x+c`, 1]]} /></${Box}>
          <${Hand} red=${true}>${t('−6 + 1 = −5, π² is a number, and csc² brings a minus.', 'ركّز في الأس السالب، والثابت، والسالب بتاع تربيع الـ csc.')}</${Hand}>`),

        page(html`
          ${wr('w-24e', t('Written, final 2024/25', 'سؤال مقالي، فاينل 2024/25'), ['ii) ' + tex`\int(w+\sqrt[3]{w})(4-w^2)\,dw` + '<br/>You have seen it. Write it alone.', 'المسألة ii، هات ' + tex`\int(w+\sqrt[3]{w})(4-w^2)\,dw` + '<br/>شفتها قبل كده. اكتبها لوحدك.'], [texd`=\int(4w-w^3+4w^{1/3}-w^{7/3})\,dw`, texd`=4\cdot\tfrac{w^2}{2}-\tfrac{w^4}{4}+4\cdot\tfrac{w^{4/3}}{4/3}`, texd`\quad-\tfrac{w^{10/3}}{10/3}+c`, texd`=2w^2-\tfrac14w^4+3w^{4/3}`, texd`\quad-\tfrac{3}{10}w^{10/3}+c`])}`, t('Written exam questions', 'أسئلة مقالية')),

        page(html`
          ${wr('w-24p', t('Written, final 2024/25', 'سؤال مقالي، فاينل 2024/25'), ['iii) ' + tex`\int(3x^2+5x+1)\,dx`, 'المسألة iii، هات ' + tex`\int(3x^2+5x+1)\,dx`], [texd`=3\cdot\tfrac{x^3}{3}+5\cdot\tfrac{x^2}{2}+x+c`, texd`=x^3+\tfrac52x^2+x+c`])}
          ${wr('w-23f', t('Written, final 2023/24', 'سؤال مقالي، فاينل 2023/24'), ['i) ' + tex`\int\frac{4x^{10}-2x^4+15x^2}{x^3}\,dx`, 'المسألة i، هات ' + tex`\int\frac{4x^{10}-2x^4+15x^2}{x^3}\,dx`], [texd`=\int\left(4x^7-2x+\frac{15}{x}\right)dx`, texd`=\tfrac12x^8-x^2+15\ln|x|+c`])}`),
        page(html`
          ${wr('w-23r', t('Written, final 2023/24', 'سؤال مقالي، فاينل 2023/24'), ['iii) ' + tex`\int\left(3\sqrt x+\frac{7}{x^5}+\frac{1}{6\sqrt x}\right)dx`, 'المسألة iii، هات ' + tex`\int\left(3\sqrt x+\frac{7}{x^5}+\frac{1}{6\sqrt x}\right)dx`], [texd`=\int(3x^{1/2}+7x^{-5}+\tfrac16x^{-1/2})\,dx`, texd`=3\cdot\tfrac{x^{3/2}}{3/2}+7\cdot\tfrac{x^{-4}}{-4}+\tfrac16\cdot\tfrac{x^{1/2}}{1/2}+c`, texd`=2x^{3/2}-\frac{7}{4x^4}+\tfrac13\sqrt x+c`])}
          <${P} small=${true}>${X('Like Example 1.1 c, but the first root is ' + tex`\sqrt x` + ', not ' + tex`\sqrt[4]{x^3}` + '.', 'شبه المسألة c، بس أول جذر هنا ' + tex`\sqrt x` + ' مش ' + tex`\sqrt[4]{x^3}` + '.')}</${P}>`),

        page(html`
          <${P} small=${true}>${X('<b>Mathematics II, final 2022/23</b>', '<b>امتحان Mathematics II، فاينل <bdi dir="ltr">2022/23</bdi></b>')}</${P}>
          ${wr('w-m1', t('Question 1', 'المسألة الأولى'), [tex`\int(w+\sqrt{w^3})(w-\sqrt{w^3})\,dw` + '<br/>Hint: ' + tex`(a+b)(a-b)=a^2-b^2`, 'هات ' + tex`\int(w+\sqrt{w^3})(w-\sqrt{w^3})\,dw` + '<br/>تلميح: ' + tex`(a+b)(a-b)=a^2-b^2`], [texd`=\int(w^2-w^3)\,dw=\frac{w^3}{3}-\frac{w^4}{4}+c`])}
          ${wr('w-m2', t('Question 2: Example 1.1 c', 'المسألة التانية: هي مثال 1.1 c'), [tex`\int\left(3\sqrt[4]{x^3}+\frac{7}{x^5}+\frac{1}{6\sqrt x}\right)dx`, 'هات ' + tex`\int\left(3\sqrt[4]{x^3}+\frac{7}{x^5}+\frac{1}{6\sqrt x}\right)dx`], [texd`=\int(3x^{3/4}+7x^{-5}+\tfrac16x^{-1/2})\,dx`, texd`=3\cdot\tfrac{x^{7/4}}{7/4}+7\cdot\tfrac{x^{-4}}{-4}+\tfrac16\cdot\tfrac{x^{1/2}}{1/2}+c`, texd`=\tfrac{12}{7}x^{7/4}-\tfrac74x^{-4}+\tfrac13x^{1/2}+c`])}`),

        page(html`${exam(rq('r-p2', 2, /\(2x\+4\)dxis\|Exam2021/, /3x2−6x\+2cosx/))}
          ${wr('w-m6', t('Mathematics II 2022/23, question 6', 'امتحان Mathematics II، المسألة 6'), [tex`\int\frac{1}{1+x^2}\,dx`, 'هات ' + tex`\int\frac{1}{1+x^2}\,dx`], [texd`=\tan^{-1}x+c`])}`),

        page(html`
          <${H1}>${t('The section\'s ten, part 1', 'العشرة بتوع السكشن')}</${H1}>
          <${P} small=${true}>${X('<b>Constants:</b> ' + tex`\sqrt2` + ' and e are just numbers.', '<b>الثوابت:</b> الـ ' + tex`\sqrt2` + ' والـ e مجرد أرقام.')}</${P}>
          ${ex(null, [texd`\int3\,dx=3x+c`, texd`\int(\sqrt2-e)\,dx=(\sqrt2-e)x+c`], true)}
          <${P} small=${true}>${X('<b>Powers</b>, then one with a root:', '<b>الأسس</b>، وبعدها واحدة بجذر:')}</${P}>
          ${ex(null, [texd`\int(3x^2+1)\,dx=x^3+x+c`])}
          ${ex(tex`\int\left(\sqrt[3]{x^2}-\frac3x\right)dx`, [texd`=\int\left(x^{2/3}-\frac3x\right)dx`, texd`=\tfrac35x^{5/3}-3\ln|x|+c`], true)}`, t('Section examples', 'أمثلة السكشن')),

        page(html`
          <${H2}>${t('Constants in disguise, brackets', 'ثابت متنكّر وأقواس')}</${H2}>
          ${ex(tex`\int\left(\frac{1}{\sqrt[4]{x^3}}+\pi^2\right)dx`, [texd`=\int(x^{-3/4}+\pi^2)\,dx=\tfrac{x^{1/4}}{1/4}+\pi^2x+c`, texd`=4\sqrt[4]x+\pi^2x+c`], true)}
          ${ex(t(tex`\int(x-2)^2dx` + ': open it first', 'المسألة ' + tex`\int(x-2)^2dx` + ' افتح القوس'), [texd`=\int(x^2-4x+4)\,dx`, texd`=\tfrac{x^3}{3}-2x^2+4x+c`])}
          ${ex(t(tex`\int\frac{(x+3)^2}{x}\,dx` + ': open, then divide', 'المسألة ' + tex`\int\frac{(x+3)^2}{x}\,dx` + ' افتح واقسم'), [texd`=\int\left(x+6+\frac9x\right)dx`, texd`=\tfrac{x^2}{2}+6x+9\ln|x|+c`], true)}`),

        page(html`
          <${H2}>${t('Two clever fractions', 'كسرين محتاجين حركة')}</${H2}>
          ${ex(t('The top is the derivative of the bottom', 'البسط هو مشتقة المقام'), [texd`\int\frac{2x}{x^2+1}\,dx=\ln(x^2+1)+c`, t('A number is missing? Put it, and divide by it:', 'ناقص رقم؟ حطه واقسم عليه:'), texd`\int\frac{x}{x^2+1}\,dx=\tfrac12\int\frac{2x}{x^2+1}\,dx`, texd`=\tfrac12\ln(x^2+1)+c`], true)}
          ${ex(t('Add and subtract: ' + tex`\int\frac{x}{x+1}\,dx`, 'زوّد واطرح: ' + tex`\int\frac{x}{x+1}\,dx`), [t('Write the top as (bottom) minus 1.', 'اكتب البسط كأنه المقام ناقص 1.'), texd`=\int\frac{(x+1)-1}{x+1}\,dx`, texd`=\int\left(1-\frac{1}{x+1}\right)dx`, texd`=x-\ln|x+1|+c`], true)}`),

        page(html`
          <${H1}>${t('Example 2: straight from the table', 'مثال 2: من الجدول على طول')}</${H1}>
          ${ex(L('a', tex`\int(3e^x+5\cos x-10\sec^2x)\,dx`), [texd`=3e^x+5\sin x-10\tan x+c`], true)}
          ${ex(L('b', tex`\int\left(2\sec w\tan w+\frac{1}{6w}\right)dw`), [t('Careful: ' + tex`\frac{1}{6w}=\frac16\cdot\frac1w` + '.', 'خد بالك: ' + tex`\frac{1}{6w}=\frac16\cdot\frac1w` + '.'), texd`=2\sec w+\tfrac16\ln|w|+c`])}
          ${ex(L('c', tex`\int\left(\frac{23}{y^2+1}+6\csc y\cot y+\frac9y\right)dy`), [texd`=23\tan^{-1}y-6\csc y+9\ln|y|+c`], true)}`, t('Example 2', 'مثال 2')),

        page(html`
          ${ex(L('d', tex`\int\left(\frac{3}{\sqrt{1-x^2}}+6\sin x+10\sinh x\right)dx`), [texd`=3\sin^{-1}x-6\cos x+10\cosh x+c`, t('Compare: sin brings a minus, sinh does not.', 'قارن: الـ sin جابت سالب، والـ sinh لأ.')], true)}
          ${ex(L('e', tex`\int\frac{7-6\sin^2\theta}{\sin^2\theta}\,d\theta`), [t('Break up the quotient, ' + tex`\frac{1}{\sin^2\theta}=\csc^2\theta` + ':', 'قسّم الكسر، و ' + tex`\frac{1}{\sin^2\theta}=\csc^2\theta` + ':'), texd`=\int(7\csc^2\theta-6)\,d\theta`, texd`=-7\cot\theta-6\theta+c`], true)}
          ${ex(t('Differentiate e back', 'اشتق e عشان تتأكد'), [texd`\frac{d}{d\theta}(-7\cot\theta-6\theta)=7\csc^2\theta-6`, texd`=\frac{7-6\sin^2\theta}{\sin^2\theta}`])}`),

        page(html`
          ${wr('w-22a', t('Written, final 2022/23', 'سؤال مقالي، فاينل 2022/23'), ['2) ' + tex`\int(3e^x+5\cos x-10\sec^2x)\,dx`, 'المسألة 2، هات ' + tex`\int(3e^x+5\cos x-10\sec^2x)\,dx`], [texd`=3e^x+5\sin x-10\tan x+c`, t('Example 2 a, the same integral.', 'هي مثال 2 فقرة a بالنص.')])}
          ${wr('w-18t', t('Written, final 2018/19', 'سؤال مقالي، فاينل 2018/19'), ['i) ' + tex`\int(\sqrt[3]{t}+2\sin t)\,dt`, 'المسألة i، هات ' + tex`\int(\sqrt[3]{t}+2\sin t)\,dt`], [texd`=\int(t^{1/3}+2\sin t)\,dt`, texd`=\tfrac{t^{4/3}}{4/3}-2\cos t+c=\tfrac34t^{4/3}-2\cos t+c`])}`),
        page(html`
          ${wr('w-17c', t('Written, final 2017/18', 'سؤال مقالي، فاينل 2017/18'), ['i) ' + tex`\int(3e^{3x}+5\cosh5x-10\sec^2x)\,dx`, 'المسألة i، هات ' + tex`\int(3e^{3x}+5\cosh5x-10\sec^2x)\,dx`], [t('Divide by the number beside x:', 'اقسم على الرقم اللي جنب x:'), texd`=3\cdot\tfrac{e^{3x}}{3}+5\cdot\tfrac{\sinh5x}{5}-10\tan x+c`, texd`=e^{3x}+\sinh5x-10\tan x+c`])}`),

        page(html`
          <${H1}>${t('Something is inside', 'فيه حاجة جوه')}</${H1}>
          <${P} small=${true}>${X('Now f(x) sits where x used to be. Look for its <b>derivative</b>.', 'دلوقتي f واقفة مكان x. دوّر على <b>مشتقتها</b>.')}</${P}>
          <${TB} cols="1.05fr 1fr" rows=${[[tex`\int\frac{f'}{f}\,dx`, tex`\ln|f|+c`], [tex`\int e^{rx}\,dx`, tex`\frac{e^{rx}}{r}+c`], [tex`\int f'e^f\,dx`, tex`e^f+c`], [tex`\int a^{rx}\,dx`, tex`\frac{a^{rx}}{r\ln a}+c`], [tex`\int f'f^n\,dx,\ n\ne-1`, tex`\frac{f^{n+1}}{n+1}+c`]]} />
          <${OL} items=${A ? ['حدد الدالة اللي جوه، f.', 'هات ' + tex`f'` + '.', 'لو واقفة جنبها، استخدم القانون.', 'لو ناقص <b>رقم</b>، اضرب جوه واقسم بره.', 'لو ناقص <b>x</b>، الطريقة دي ماتنفعش.'] : ['Find the inner function f.', 'Compute ' + tex`f'` + '.', 'It stands beside f? Use the rule.', 'Only a <b>number</b> is missing? Multiply inside, divide outside.', 'An <b>x</b> is missing? This method does not work.']} />`, t('f and its derivative', 'الدالة ومشتقتها')),

        page(html`<${Fig} name="ca-inside" head=${t('Find f, find f ′, repair', 'هات الدالة ومشتقتها وظبّط الرقم')} />`),

        page(html`
          <${H2}>${t('Logarithms and exponentials', 'لوغاريتم وأسية')}</${H2}>
          ${ex(t('f ′ over f', 'المشتقة على الدالة'), [texd`\int\frac{e^{3x}}{e^{3x}+1}\,dx=\tfrac13\int\frac{3e^{3x}}{e^{3x}+1}\,dx`, texd`=\tfrac13\ln(e^{3x}+1)+c`], true)}
          ${ex(t('f ′ beside e to the f', 'المشتقة جنب e أس الدالة'), [texd`\int e^{4x}\,dx=\tfrac{e^{4x}}{4}+c`, texd`\int x^2e^{x^3}dx=\tfrac13\int3x^2e^{x^3}dx`, texd`=\tfrac13e^{x^3}+c`])}
          ${ex(t('Differentiate it back', 'اشتق عشان تتأكد'), [texd`\frac{d}{dx}\left(\tfrac13e^{x^3}\right)=\tfrac13\cdot3x^2e^{x^3}=x^2e^{x^3}`])}
          <${Hand}>${t('Lecture 9 gives the general method: substitution.', 'محاضرة 9 فيها الطريقة العامة: substitution.')}</${Hand}>`),

        page(html`
          ${ex(t('A root inside e', 'جذر جوه الـ e'), [texd`\int\frac{e^{\sqrt x}}{\sqrt x}\,dx=2\int\frac{e^{\sqrt x}}{2\sqrt x}\,dx`, texd`=2e^{\sqrt x}+c`], true)}
          ${ex(t('A trick', 'حركة ظريفة'), [texd`\int\frac{e^{\ln x}}{x}\,dx=e^{\ln x}+c=x+c`, t('Clear at once: ' + tex`e^{\ln x}=x` + ', so the integrand is 1.', 'وباينة على طول: ' + tex`e^{\ln x}=x` + '، فالدالة كلها بـ 1.')])}
          ${ex(t('Another base: divide by ln a and by r', 'أساس تاني: اقسم على ln a وعلى r'), [texd`\int7^{4x}\,dx=\frac{7^{4x}}{4\ln7}+c`, texd`\int(2^x+2^{-x})^2dx`, texd`=\int(2^{2x}+2+2^{-2x})\,dx`, texd`=\frac{2^{2x}}{2\ln2}+2x-\frac{2^{-2x}}{2\ln2}+c`], true)}`),

        page(html`
          <${H2}>${t('f ′ beside a power of f', 'المشتقة جنب الدالة أس رقم')}</${H2}>
          ${ex(tex`\int\frac{x}{\sqrt[3]{x^2+1}}\,dx`, [texd`=\tfrac12\int2x(x^2+1)^{-1/3}dx`, texd`=\tfrac12\cdot\frac{(x^2+1)^{2/3}}{2/3}+c`, texd`=\tfrac34\sqrt[3]{(x^2+1)^2}+c`], true)}
          ${ex(t('Two integrals with ln x: do not mix them', 'تكاملين فيهم ln x: ماتلخبطش بينهم'), [t('ln x on the top:', 'الـ ln فوق:'), texd`\int\frac{\ln x}{x}\,dx=\frac{(\ln x)^2}{2}+c`, t('ln x in the bottom:', 'الـ ln تحت:'), texd`\int\frac{1}{x\ln x}\,dx=\int\frac{1/x}{\ln x}\,dx`, texd`=\ln|\ln x|+c`], true)}`),

        page(html`${exam(rq('r-in', [4, 2, 2, 2], /e5xdx/, /∫1x\+1dxis/, /∫11\+xdx/, /cos2xdx/))}`),

        page(html`
          <${H1}>${t('Trig with something inside', 'الـ trig وفيه حاجة جوه')}</${H1}>
          <${TB} cols="1.2fr 1fr" rows=${[[tex`\int f'\sin f\,dx`, tex`-\cos f+c`], [tex`\int f'\cos f\,dx`, tex`\sin f+c`], [tex`\int f'\sec^2f\,dx`, tex`\tan f+c`], [tex`\int f'\csc^2f\,dx`, tex`-\cot f+c`], [tex`\int f'\sec f\tan f\,dx`, tex`\sec f+c`], [tex`\int f'\csc f\cot f\,dx`, tex`-\csc f+c`]]} />
          <${P} small=${true}>${X('The table again, with f in place of x. If ' + tex`f=kx` + ', just <b>divide by k</b>:', 'نفس الجدول بس f مكان x. ولو ' + tex`f=kx` + ' <b>اقسم على k</b> وخلاص:')}</${P}>
          ${ex(null, [texd`\int\sin3x\,dx=-\tfrac13\cos3x+c`, texd`\int\sec^24x\,dx=\tfrac14\tan4x+c`], true)}`, t('Trigonometric integrals', 'تكاملات الـ trig')),

        page(html`
          <${H2}>${t('f ′ beside it, or rewrite first', 'المشتقة جنبها، أو غيّر الشكل الأول')}</${H2}>
          ${ex(null, [texd`\int x\cos(x^2)\,dx=\tfrac12\sin(x^2)+c`, texd`\int\frac{\cos\sqrt x}{\sqrt x}\,dx=2\sin\sqrt x+c`, texd`\int\frac{\csc^2(\ln x)}{x}\,dx=-\cot(\ln x)+c`], true)}
          <${P} small=${true}>${X('Reciprocals: ' + tex`\sec x=\frac{1}{\cos x}` + ', ' + tex`\csc x=\frac{1}{\sin x}` + ', ' + tex`\tan x=\frac{\sin x}{\cos x}` + ', ' + tex`\cot x=\frac{\cos x}{\sin x}` + '.', 'المقلوبات: ' + tex`\sec x=\frac{1}{\cos x}` + ' و ' + tex`\csc x=\frac{1}{\sin x}` + ' و ' + tex`\tan x=\frac{\sin x}{\cos x}` + ' و ' + tex`\cot x=\frac{\cos x}{\sin x}` + '.')}</${P}>
          ${ex(tex`\int\left(\frac{1}{\sin^22x}+\frac{1}{\cos^24x}\right)dx`, [texd`=\int(\csc^22x+\sec^24x)\,dx`, texd`=-\tfrac12\cot2x+\tfrac14\tan4x+c`], true)}`),

        page(html`
          <${H2}>${t('One integral, two ways', 'تكامل واحد وطريقتين')}</${H2}>
          ${ex(tex`\int\frac{\cos x}{\sin^2x}\,dx`, [t('First: it is ' + tex`\csc x\cot x` + ' from the table.', 'الأولى: هي ' + tex`\csc x\cot x` + ' من الجدول.'), texd`=-\csc x+c`, t('Second: ' + tex`f'f^n` + ' with ' + tex`f=\sin x` + '.', 'التانية: ' + tex`f'f^n` + ' والـ f هي ' + tex`\sin x` + '.'), texd`\int\cos x(\sin x)^{-2}dx=\frac{(\sin x)^{-1}}{-1}+c`, texd`=-\frac{1}{\sin x}+c=-\csc x+c`], true)}
          ${ex(t('tan and cot: where they come from', 'الـ tan والـ cot جايين منين؟'), [texd`\int\tan x\,dx=-\int\frac{-\sin x}{\cos x}\,dx`, texd`=-\ln|\cos x|+c`, texd`\int\cot x\,dx=\int\frac{\cos x}{\sin x}\,dx=\ln|\sin x|+c`], true)}`),

        page(html`
          <${H1}>${t('Remove the square first', 'شيل التربيع الأول')}</${H1}>
          <${P} small=${true}>${X(tex`\sin^2x` + ', ' + tex`\cos^2x` + ' and ' + tex`\tan^2x` + ' are not in the table. An identity turns each one into something that is.', 'مفيش في الجدول ' + tex`\sin^2x` + ' ولا ' + tex`\cos^2x` + ' ولا ' + tex`\tan^2x` + '. المتطابقة بتحوّل كل واحدة لحاجة موجودة فيه.')}</${P}>
          <${TB} cols="1fr" rows=${[[tex`\sin^2x+\cos^2x=1`], [tex`\tan^2x=\sec^2x-1`], [tex`\sin^2x=\frac12(1-\cos2x)`], [tex`\cos^2x=\frac12(1+\cos2x)`], [tex`\sin2x=2\sin x\cos x`]]} />
          ${ex(t('tan squared', 'تربيع الـ tan'), [texd`\int\tan^2x\,dx=\int(\sec^2x-1)\,dx`, texd`=\tan x-x+c`], true)}`, t('Trig squares', 'تربيع الـ trig')),

        page(html`<${Fig} name="ca-squares" head=${t('A wave around one half', 'موجة حوالين النص')} />`),

        page(html`
          <${H2}>${t('The angle doubles', 'الزاوية بتتضاعف')}</${H2}>
          ${ex(t(tex`\int\sin^23x\,dx` + ', the angle becomes 6x', 'التكامل ' + tex`\int\sin^23x\,dx` + ' والزاوية بقت 6x'), [texd`=\tfrac12\int(1-\cos6x)\,dx`, texd`=\tfrac12\left(x-\frac{\sin6x}{6}\right)+c`], true)}
          ${ex(t(tex`\int\cos^24x\,dx` + ', the same with a plus', 'التكامل ' + tex`\int\cos^24x\,dx` + ' نفسها بس بالموجب'), [texd`=\tfrac12\int(1+\cos8x)\,dx`, texd`=\tfrac12\left(x+\frac{\sin8x}{8}\right)+c`])}
          ${ex(t('Double angle in a fraction, then cancel', 'ضعف الزاوية في كسر، وبعدها اشطب'), [texd`\int\frac{\sin2x}{\sin x}\,dx=\int2\cos x\,dx`, texd`=2\sin x+c`], true)}`),

        page(html`
          ${ex(t('Check the sin squared answer', 'نتأكد من تربيع الـ sin'), [texd`\frac{d}{dx}\left(\tfrac12x-\tfrac{1}{12}\sin6x\right)`, texd`=\tfrac12-\tfrac12\cos6x=\sin^23x`])}
          <${Box} kind="watch">${S(tex`\int\sin^2x\,dx` + ' is <b>not</b> ' + tex`\frac{\sin^3x}{3}` + '. Differentiate that and you get an extra ' + tex`\cos x` + '.', 'التكامل ' + tex`\int\sin^2x\,dx` + ' <b>مش</b> ' + tex`\frac{\sin^3x}{3}` + '. لو اشتقيتها هيطلع لك ' + tex`\cos x` + ' زيادة.')}</${Box}>
          ${wr('w-22s', t('Written, final 2022/23', 'سؤال مقالي، فاينل 2022/23'), ['1) ' + tex`\int\sin^2x\,dx`, 'المسألة 1، هات ' + tex`\int\sin^2x\,dx`], [texd`\sin^2x=\tfrac12(1-\cos2x)`, texd`\int\sin^2x\,dx=\tfrac12\int(1-\cos2x)\,dx`, texd`=\tfrac12x-\tfrac14\sin2x+c`])}`),

        page(html`
          <${H1}>${t('Plus or minus? Root or not?', 'زائد ولا ناقص؟ جذر ولا لأ؟')}</${H1}>
          <${TB} cols="1.2fr 1fr" rows=${[[t('number² <b>plus</b> x², no root', 'رقم تربيع <b>زائد</b> x تربيع، من غير جذر'), tex`\frac1a\tan^{-1}\frac xa`], [t('number² <b>minus</b> x², under a root', 'رقم تربيع <b>ناقص</b> x تربيع، تحت جذر'), tex`\sin^{-1}\frac xa`]]} />
          <${P} small=${true}>${X('Always find a first: it is the <b>square root</b> of the number.', 'هات a الأول دايمًا: هي <b>جذر</b> الرقم.')}</${P}>
          ${ex(t(tex`a^2=36` + ', so a = 6', 'الـ ' + tex`a^2=36` + ' يبقى a بـ 6'), [texd`\int\frac{4}{x^2+36}\,dx=4\cdot\tfrac16\tan^{-1}\frac x6+c`, texd`=\tfrac23\tan^{-1}\frac x6+c`], true)}
          ${ex(t(tex`a^2=4` + ', so a = 2', 'الـ ' + tex`a^2=4` + ' يبقى a بـ 2'), [texd`\int\frac{1}{\sqrt{4-x^2}}\,dx=\sin^{-1}\frac x2+c`])}
          <${P} small=${true}>${X(tex`\tan^{-1}x\ne\frac{1}{\tan x}` + '. It is the inverse function, the "shift tan" key.', 'خد بالك: ' + tex`\tan^{-1}x\ne\frac{1}{\tan x}` + '. دي الدالة العكسية، زرار <bdi dir="ltr">shift tan</bdi> في الآلة.')}</${P}>`, t('Inverse trig', 'الدوال العكسية')),

        page(html`<${Fig} name="ca-topbottom" head=${t('The top decides', 'البسط هو اللي بيقرر')} />`),

        page(html`
          <${H2}>${t('Split the top', 'قسّم البسط')}</${H2}>
          ${ex(t(tex`\int\frac{1+2x}{x^2+1}\,dx` + ' (section, "Final 2021")', 'التكامل ' + tex`\int\frac{1+2x}{x^2+1}\,dx` + ' (السكشن كاتب عليه <bdi dir="ltr">Final 2021</bdi>)'), [texd`=\int\frac{1}{x^2+1}\,dx+\int\frac{2x}{x^2+1}\,dx`, texd`=\tan^{-1}x+\ln(x^2+1)+c`, t('The board left it without a solution.', 'السبورة سابته من غير حل.')], true)}
          ${ex(t(tex`\int\frac{1-2x}{\sqrt{1-x^2}}\,dx` + ': the same with a root', 'التكامل ' + tex`\int\frac{1-2x}{\sqrt{1-x^2}}\,dx` + ' نفس الفكرة بجذر'), [t('Second part: ' + tex`f'f^n` + ', ' + tex`f=1-x^2` + ', ' + tex`n=-\frac12` + '.', 'الجزء التاني: ' + tex`f'f^n` + '، والـ f هي ' + tex`1-x^2` + ' والأس ' + tex`-\frac12` + '.'), texd`=\sin^{-1}x+\int-2x(1-x^2)^{-1/2}dx`, texd`=\sin^{-1}x+\frac{(1-x^2)^{1/2}}{1/2}+c`, texd`=\sin^{-1}x+2\sqrt{1-x^2}+c`], true)}`),

        page(html`
          <${H2}>${t('Which one is it?', 'دي أنهي واحدة؟')}</${H2}>
          <${TB} cols="1fr 1.35fr" rows=${[[tex`\frac{1}{x^2+1}`, tex`\tan^{-1}x`], [tex`\frac{x}{x^2+1}`, tex`\frac12\ln(x^2+1)`], [tex`\frac{x^2+1}{x}`, t('divide term by term', 'اقسم حد حد')]]} />`),
        page(html`
          ${wr('w-17s', t('Written, final 2017/18', 'سؤال مقالي، فاينل 2017/18'), ['ii) ' + tex`\int\left(\frac{1-x}{\sqrt{1-x^2}}+6\sec x\tan x+\frac{1}{3x}\right)dx`, 'المسألة ii، هات ' + tex`\int\left(\frac{1-x}{\sqrt{1-x^2}}+6\sec x\tan x+\frac{1}{3x}\right)dx`], [t('Split the first fraction:', 'قسّم أول كسر:'), texd`\int\frac{1}{\sqrt{1-x^2}}\,dx=\sin^{-1}x`, texd`\int\frac{-x}{\sqrt{1-x^2}}\,dx=\sqrt{1-x^2}`, t('The rest is in the table:', 'والباقي من الجدول:'), texd`=\sin^{-1}x+\sqrt{1-x^2}`, texd`\quad+6\sec x+\tfrac13\ln|x|+c`])}`),

        page(html`${exam(rq('r-inv', [4, 2, 4, 2], /∫1x2\+1dxis/, /1a2−x2/, /f\(x\)=1\(1\+x2\)is/, /iscos−1x/))}`),

        page(html`
          <${Fireside} sub=${t('Tonight: the indefinite and the definite integral. (Our own dialogue.)', 'الليلة: غير المحدد والمحدد. (حوار من عندنا.)')} />
          <${Chat} names=${[t('Indefinite', 'غير المحدد'), t('Definite', 'المحدد')]} lines=${A ? [
            [0, 'أنا بدّي عيلة كاملة من الدوال.'], [1, 'وأنا بدّي رقم واحد وخلاص.'],
            [0, 'وفين الـ c بتاعتك؟'], [1, 'بتروح لوحدها: واحدة موجبة وواحدة سالبة.'],
            [0, 'بس إنت محتاجني عشان تجيب F.'], [1, 'صح. وبعدها بعوّض فوق <b>ناقص</b> تحت.'],
            [0, 'والرقم ده معناه إيه؟'], [1, 'مساحة <b>بإشارتها</b>: فوق المحور موجب، وتحته سالب.']
          ] : [
            [0, 'I give a whole family of functions.'], [1, 'I give one number. Done.'],
            [0, 'And where is your c?'], [1, 'It cancels: one with plus, one with minus.'],
            [0, 'But you need me to find F.'], [1, 'True. Then I put in upper <b>minus</b> lower.'],
            [0, 'And what does your number mean?'], [1, 'An area <b>with a sign</b>: plus above the axis, minus below.']
          ]} />`, t('The definite integral', 'التكامل المحدد')),

        page(html`
          <${H1}>${t('The Fundamental Theorem', 'النظرية الأساسية')}</${H1}>
          <${Def}>${X('<b>Theorem 2.1 (Fundamental Theorem of Calculus, Part I).</b> If f is <b>continuous</b> on ' + tex`[a,b]` + ' and F is <b>any</b> antiderivative of f, then' + texd`\int_a^bf(x)\,dx=F(b)-F(a)`, '<b>نظرية 2.1</b> <bdi dir="ltr">(Fundamental Theorem of Calculus, Part I)</bdi>: لو f <b>متصلة</b> على ' + tex`[a,b]` + ' والـ F <b>أي</b> antiderivative ليها، يبقى:' + texd`\int_a^bf(x)\,dx=F(b)-F(a)`)}</${Def}>
          <${OL} items=${A ? ['اتأكد إن f <b>متصلة</b> على الفترة.', 'هات F <b>من غير c</b>.', 'حطها بين قوسين مربعين ومعاها الحدود.', 'اللي فوق <b>ناقص</b> اللي تحت، وكل واحد في قوس لوحده.'] : ['Check that f is <b>continuous</b> on the interval.', 'Find F, <b>without c</b>.', 'Put it in square brackets with the limits.', 'Upper limit <b>minus</b> lower limit, each in its own bracket.']} />
          ${ex(t('Why no c? It cancels.', 'ليه مفيش c؟ لأنها بتروح.'), [texd`(F(b)+c)-(F(a)+c)`, texd`=F(b)-F(a)`])}`),

        page(html`<${Fig} name="ca-ftc" head=${t('Only the two ends matter', 'الطرفين بس هم المهمين')} />`),

        page(html`
          ${ex(t('Example 2.1: ' + tex`\int_0^2(x^2-2x)\,dx`, 'مثال 2.1: ' + tex`\int_0^2(x^2-2x)\,dx`), [texd`=\left[\tfrac13x^3-x^2\right]_0^2`, texd`=\left(\tfrac83-4\right)-(0-0)=-\tfrac43`, t('Negative: the curve is <b>below</b> the x-axis on ' + tex`[0,2]` + '.', 'سالب لأن المنحنى <b>تحت</b> محور x في ' + tex`[0,2]` + '.')], true)}
          ${ex(t('Example 2.2: ' + tex`\int_1^4\left(\sqrt x-\frac{1}{x^2}\right)dx`, 'مثال 2.2: ' + tex`\int_1^4\left(\sqrt x-\frac{1}{x^2}\right)dx`), [texd`=\int_1^4(x^{1/2}-x^{-2})\,dx`, texd`=\left[\tfrac23x^{3/2}+x^{-1}\right]_1^4`, texd`=\left(\tfrac{16}{3}+\tfrac14\right)-\left(\tfrac23+1\right)=\tfrac{47}{12}`, t('Note ' + tex`-\int x^{-2}\,dx=+x^{-1}` + ' and ' + tex`4^{3/2}=8` + '.', 'ركّز إن ' + tex`-\int x^{-2}\,dx=+x^{-1}` + ' وإن ' + tex`4^{3/2}=8` + '.')], true)}`),

        page(html`
          ${ex(t('Example 2.6, with a slide error ‡', 'مثال 2.6 وفيه غلطة ‡'), [t('The slide asks for ' + tex`\int_1^3(x^2+x)\,dx` + ' (that is ' + tex`\frac{38}{3}` + ') but solves another one. Its solution is right:', 'السلايد طالبة ' + tex`\int_1^3(x^2+x)\,dx` + ' (وده بـ ' + tex`\frac{38}{3}` + ') وبتحل تكامل تاني. والحل نفسه مظبوط:'), texd`\int_1^8\sqrt{1+3x}\,dx=\left[\frac{(1+3x)^{3/2}}{3\times\frac32}\right]_1^8`, texd`=\tfrac29\left[25^{3/2}-4^{3/2}\right]`, texd`=\tfrac29(125-8)=26`], true)}
          ${ex(t('Sheet 3, definite q)', 'الشيت التالت، المسألة q المحددة'), [texd`\int_{\pi/4}^{\pi/3}\frac{1}{\cos^2x}\,dx=\left[\tan x\right]_{\pi/4}^{\pi/3}`, texd`=\sqrt3-1`, t('The other definite ones there need Lecture 9.', 'باقي المحدد في الشيت محتاج محاضرة 9.')])}
          <${Hand} red=${true}>${t('Positive function, positive answer. If not, look for a lost minus in −F(a).', 'دالة موجبة يبقى ناتج موجب. لو لأ، دوّر على سالب ضايع.')}</${Hand}>`),

        page(html`${exam(rq('r-def', [4, 4, 2], /∫01x3−3x2/, /∫14\(/, /isπ\|/))}
          <${Hand}>${t('An answer with x in it? Impossible here.', 'إجابة فيها x؟ مستحيل هنا.')}</${Hand}>`),

        page(html`
          ${exam(rq('r-lec', 4, /∫02/, /areaunder/), fromLec)}
          ${wr('w-18o', t('Written, final 2018/19', 'سؤال مقالي، فاينل 2018/19'), ['ii) ' + tex`\int_{-1}^{1}x^3(x^2-1)\,dx`, 'المسألة ii، هات ' + tex`\int_{-1}^{1}x^3(x^2-1)\,dx`], [texd`=\int_{-1}^{1}(x^5-x^3)\,dx=\left[\tfrac{x^6}{6}-\tfrac{x^4}{4}\right]_{-1}^{1}`, texd`=\left(\tfrac16-\tfrac14\right)-\left(\tfrac16-\tfrac14\right)=0`, t('An odd function on a symmetric interval.', 'دالة فردية على فترة متماثلة.')])}`),

        page(html`
          <${H1}>${t('Signed area, total area', 'مساحة بإشارة ومساحة كلية')}</${H1}>
          <${Def}>${X('<b>Definition 2.1.</b> Suppose ' + tex`f\ge0` + ' on ' + tex`[a,b]` + ' with area ' + tex`A_1` + ' between the curve and the x-axis, and ' + tex`f\le0` + ' on ' + tex`[b,c]` + ' with area ' + tex`A_2` + '. For ' + tex`a\le x\le c` + ':<br/><b>signed area</b> ' + tex`=A_1-A_2` + '<br/><b>total area</b> ' + tex`=A_1+A_2`, '<b>تعريف 2.1:</b> لو ' + tex`f\ge0` + ' على ' + tex`[a,b]` + ' والمساحة بينها وبين محور x هي ' + tex`A_1` + '، و ' + tex`f\le0` + ' على ' + tex`[b,c]` + ' والمساحة ' + tex`A_2` + '، يبقى:<br/>الـ <b>signed area</b> هي ' + tex`A_1-A_2` + '<br/>والـ <b>total area</b> هي ' + tex`A_1+A_2`)}</${Def}>
          <${P} small=${true}>${X('The slide draws a wave: pink ' + tex`A_1` + ' above the axis, blue ' + tex`A_2` + ' below it. The integral gives the <b>signed</b> area. A real area is never negative.', 'السلايد راسمة موجة: البمبي ' + tex`A_1` + ' فوق المحور والأزرق ' + tex`A_2` + ' تحته. التكامل بيدّي الـ <b>signed</b>، والمساحة الحقيقية عمرها ما تبقى سالبة.')}</${P}>
          <${OL} items=${A ? ['شوف <b>إشارة</b> f على الفترة.', 'لو ' + tex`f\ge0` + ' يبقى المساحة ' + tex`\int_a^bf(x)\,dx` + '.', 'لو الإشارة بتتغير، <b>اقطع عند الصفر</b> واجمع القيم بالموجب (محاضرة 8 فيها أكتر).'] : ['Check the <b>sign</b> of f on the interval.', 'If ' + tex`f\ge0` + ', the area is ' + tex`\int_a^bf(x)\,dx` + '.', 'If the sign changes, <b>cut at the zero</b> and add the positive sizes (more in Lecture 8).']} />`, t('Areas', 'المساحات')),

        page(html`<${Fig} name="ca-signed" head=${t('Subtract, or add?', 'تطرح ولا تجمع؟')} />`),

        page(html`
          <${H2}>${t('Areas under one curve', 'المساحة تحت منحنى واحد')}</${H2}>
          ${ex(t('Example 2.3: ' + tex`\sin x` + ' on ' + tex`[0,\pi]`, 'مثال 2.3: ' + tex`\sin x` + ' على ' + tex`[0,\pi]`), [texd`\int_0^\pi\sin x\,dx=\left[-\cos x\right]_0^\pi`, texd`=(-\cos\pi)-(-\cos0)=1+1=2`], true)}
          ${ex(t('Example 2.4: ' + tex`x^2+2x+1` + ', from 1 to 2', 'مثال 2.4: ' + tex`x^2+2x+1` + ' من 1 لـ 2'), [texd`\left[\tfrac{x^3}{3}+x^2+x\right]_1^2`, texd`=\left(\tfrac83+4+2\right)-\left(\tfrac13+1+1\right)=6\tfrac13`])}
          ${ex(t('Example 2.5: ' + tex`x^2+x` + ', from 1 to 3', 'مثال 2.5: ' + tex`x^2+x` + ' من 1 لـ 3'), [texd`\left[\tfrac{x^3}{3}+\tfrac{x^2}{2}\right]_1^3`, texd`=\left(9+\tfrac92\right)-\left(\tfrac13+\tfrac12\right)=\tfrac{38}{3}`, t('‡ The slide prints ' + tex`\frac{3^2}{3}` + '; it must be ' + tex`\frac{3^3}{3}=9` + '. Its final answer is right.', '‡ السلايد كاتبة ' + tex`\frac{3^2}{3}` + ' والصح ' + tex`\frac{3^3}{3}=9` + '. والناتج النهائي مظبوط.')], true)}`),

        page(html`
          ${ex(t('Example 2.7: ' + tex`y=x^2` + ', the x-axis, x = 1 and x = 5', 'مثال 2.7: ' + tex`y=x^2` + ' ومحور x من 1 لـ 5'), [texd`\left[\tfrac{x^3}{3}\right]_1^5=\tfrac13(125-1)=\tfrac{124}{3}\approx41.33`])}
          ${ex(t(tex`x^2-2x` + ' on ' + tex`[0,3]` + ': both areas', 'الدالة ' + tex`x^2-2x` + ' على ' + tex`[0,3]` + ': المساحتين'), [t('It crosses the axis at x = 2.', 'بتقطع المحور عند 2.'), texd`\int_0^2f\,dx=-\tfrac43\qquad\int_2^3f\,dx=\tfrac43`, t('Signed: ' + tex`\frac43-\frac43=0` + '. Total: ' + tex`\frac43+\frac43=\frac83` + '.', 'الـ signed: ' + tex`\frac43-\frac43=0` + '. والـ total: ' + tex`\frac43+\frac43=\frac83` + '.')], true)}
          <${H2}>${t('Average value ‡', 'متوسط قيمة الدالة ‡')}</${H2}>
          <${P} small=${true}>${X('Not in any lecture file, but the finals of 2017/18 and 2018/19 asked for it: the integral divided by the length.', 'مش موجود في ملفات المحاضرات، بس اتسأل عليه في فاينال <bdi dir="ltr">2017/18</bdi> و <bdi dir="ltr">2018/19</bdi>: التكامل على طول الفترة.')}</${P}>
          ${ex(null, [texd`\text{average}=\frac{1}{b-a}\int_a^bf(x)\,dx`, t(tex`x^2` + ' on ' + tex`[0,3]` + ':', 'مثلًا ' + tex`x^2` + ' على ' + tex`[0,3]` + ':'), texd`\tfrac13\left[\tfrac{x^3}{3}\right]_0^3=\tfrac13\cdot9=3`], true)}`),

        page(html`
          <${H1}>${t('Sheet 2, solved', 'حل الشيت التاني')}</${H1}>
          <${P} small=${true}>${X('Term by term, + c every time. The sheet prints no i and no r.', 'حد حد، ومع كل ناتج c. والشيت مافيهوش i ولا r.')}</${P}>
          ${ex(L('a', tex`3x^2-6x+3`), [texd`x^3-3x^2+3x+c`])}
          ${ex(L('b', tex`8x^3-x^2+5x-1`), [texd`2x^4-\tfrac{x^3}{3}+\tfrac52x^2-x+c`])}
          ${ex(L('c', tex`x^5+\frac14x^4+\frac13x^3`), [texd`\tfrac{x^6}{6}+\tfrac{x^5}{20}+\tfrac{x^4}{12}+c`])}
          ${ex(L('d', tex`-\frac{x^4}{2}-\frac{x^3}{3}-\frac{x^2}{6}`), [texd`-\tfrac{x^5}{10}-\tfrac{x^4}{12}-\tfrac{x^3}{18}+c`])}`, t('Sheet 2', 'الشيت التاني')),

        page(html`${exam(rq('r-sh1', [2, 1], /\(2x−6\)3/, /−5\)2−x\)2/), fromSheet)}`),

        page(html`
          ${ex(t('e) the number 2 is missing', 'المسألة e: ناقص الرقم 2'), [texd`\int(2x-6)^3dx=\tfrac12\int2(2x-6)^3dx`, texd`=\tfrac12\cdot\tfrac{(2x-6)^4}{4}+c=\tfrac{(2x-6)^4}{8}+c`, t('Opening the bracket gives the same, up to a constant:', 'لو فتحت القوس يطلع نفس الناتج بفرق ثابت:'), texd`2x^4-24x^3+108x^2-216x+c`], true)}
          ${ex(t('f) from the inside out', 'المسألة f: من جوه لبره'), [texd`(\sqrt x-5)^2-x=x-10\sqrt x+25-x`, texd`=25-10\sqrt x`, texd`(25-10\sqrt x)^2=625-500x^{1/2}+100x`, texd`\int=625x-\tfrac{1000}{3}x^{3/2}+50x^2+c`], true)}`),

        page(html`
          ${ex(L('g', tex`x^{10}-x^8+x^6-x^4`), [texd`\tfrac{x^{11}}{11}-\tfrac{x^9}{9}+\tfrac{x^7}{7}-\tfrac{x^5}{5}+c`])}
          ${ex(t('j) powers 1/2, 1/5, 1/9', 'المسألة j: الأسس <bdi dir="ltr">1/2, 1/5, 1/9</bdi>'), [texd`\int(\sqrt x+\sqrt[5]x+\sqrt[9]x)\,dx`, texd`=\tfrac23x^{3/2}+\tfrac56x^{6/5}+\tfrac{9}{10}x^{10/9}+c`])}
          ${ex(t('l) the 3 is under the root too', 'المسألة l: الـ 3 جوه الجذر كمان'), [texd`\int\left(\frac{1}{\sqrt[3]{3x^8}}-\frac{1}{\sqrt[7]{3x^5}}\right)dx`, texd`=\int\left(\frac{x^{-8/3}}{\sqrt[3]3}-\frac{x^{-5/7}}{\sqrt[7]3}\right)dx`, texd`=-\frac{3}{5\sqrt[3]3}x^{-5/3}-\frac{7}{2\sqrt[7]3}x^{2/7}+c`], true)}`),

        page(html`
          ${ex(L('m', tex`\int\left(\frac{\sqrt[3]{4x}}{6}+\sqrt{\frac{1}{x^4}}\right)dx`), [t('Here ' + tex`\sqrt{\frac1{x^4}}=x^{-2}` + '.', 'هنا ' + tex`\sqrt{\frac1{x^4}}=x^{-2}` + '.'), texd`=\frac{\sqrt[3]4}{6}\cdot\tfrac34x^{4/3}-\frac1x+c`, texd`=\frac{\sqrt[3]4}{8}x^{4/3}-\frac1x+c`], true)}
          ${ex(t('n) powers 5/2 and 2/5', 'المسألة n: الأسس <bdi dir="ltr">5/2, 2/5</bdi>'), [texd`\int(\sqrt{x^5}-\sqrt[5]{x^2})\,dx`, texd`=\tfrac27x^{7/2}-\tfrac57x^{7/5}+c`])}`),
        page(html`
          ${ex(t('q) add 1/3 to each power', 'المسألة q: زوّد تلت على كل أس'), [texd`\int(1-3x+x^3)\sqrt[3]x\,dx`, texd`=\int(x^{1/3}-3x^{4/3}+x^{10/3})\,dx`, texd`=\tfrac34x^{4/3}-\tfrac97x^{7/3}+\tfrac{3}{13}x^{13/3}+c`], true)}
          <${P} small=${true}>${X('<b>p)</b> next page, a shortcut: x is under one root, ' + tex`x^3` + ' under two, ' + tex`x^5` + ' under three, ' + tex`x^7` + ' under four: ' + tex`\frac12+\frac34+\frac58+\frac{7}{16}=\frac{37}{16}` + '.', 'اختصار للمسألة p في الصفحة الجاية: x تحت جذر واحد، و ' + tex`x^3` + ' تحت اتنين، و ' + tex`x^5` + ' تحت تلاتة، و ' + tex`x^7` + ' تحت أربعة: ' + tex`\frac12+\frac34+\frac58+\frac{7}{16}=\frac{37}{16}` + '.')}</${P}>`),

        page(html`<${Fig} name="ca-rootsum" head=${t('p) and o): from the inside out', 'المسألتين p و o: من جوه لبره')} />`),

        page(html`${exam(rq('r-sh2', [1, 2], /x75−x84/, /xx3x5x7/), fromSheet)}`),

        page(html`${exam(rq('r-sh3', [1, 2], /x−5\+x−3/, /1xlnx/), fromSheet)}`),

        page(html`
          <${H2}>${t('Number, power, exponential', 'رقم وأس ودالة أسية')}</${H2}>
          ${ex(t('s) no x inside', 'المسألة s: مفيش x خالص'), [texd`\int(\pi^2+e-\sqrt2)\,dx=(\pi^2+e-\sqrt2)x+c`])}
          <${TB} head=${true} cols="auto 1.1fr 1fr" rows=${[['', t('what is it?', 'دي إيه؟'), t('integral', 'التكامل')], [tex`x^e`, t('a <b>power</b> of x', '<b>أس</b> لـ x'), tex`\frac{x^{e+1}}{e+1}`], [tex`e^x`, t('an <b>exponential</b>', '<b>دالة أسية</b>'), tex`e^x`], [tex`e^e`, t('a <b>constant</b>', '<b>ثابت</b>'), tex`e^ex`], [tex`8^x`, t('an exponential, base 8', 'أسية وأساسها 8'), tex`\frac{8^x}{\ln8}`]]} />
          <${Box} kind="brain">${S('Put these together for the next two sheet questions, t) and u). In u) one ' + tex`\ln6` + ' will cancel. Why?', 'جمّع دول عشان تحل المسألتين t و u الجايين. وفي u فيه ' + tex`\ln6` + ' هتتشطب. ليه؟')}</${Box}>`),

        page(html`${exam(mq('q-t', /xe\+ex−ee/), fromSheet)}`),
        page(html`${exam(mq('q-u', /6xln6/), fromSheet)}`),
        page(html`${exam(rq('r-sh4', 1, /21\+x2−5/, /1sin2x/), fromSheet)}`),

        page(html`
          <${H2}>${t('v to z (in Sheet 3 too)', 'من v لـ z (وموجودين في الشيت التالت كمان)')}</${H2}>
          ${ex(L('v', tex`\int\left(\sin x+\frac1x+\cos x\right)dx`), [texd`=-\cos x+\ln|x|+\sin x+c`])}
          ${ex(L('w', tex`\int(\sec^2x-\csc^2x)\,dx`), [texd`=\tan x+\cot x+c`, t('Check: ' + tex`\frac{d}{dx}(\tan x+\cot x)=\sec^2x-\csc^2x`, 'اتأكد: ' + tex`\frac{d}{dx}(\tan x+\cot x)=\sec^2x-\csc^2x`)])}
          ${ex(t('y) f ′ over f with ' + tex`f=\ln x`, 'المسألة y: المشتقة على الدالة، والـ f هي ' + tex`\ln x`), [texd`\frac{d}{dx}\ln|\ln x|=\frac{1/x}{\ln x}`])}
          ${ex(L('z', tex`\int(\tan x+\cot x)\,dx`), [texd`=-\ln|\cos x|+\ln|\sin x|+c`, texd`=\ln|\tan x|+c`], true)}`),

        page(html`${exam(mq('q-z3', /x2−2xx3/), fromSheet)}
          <${Hand}>${t('The derivative of the bottom is 3 times the top.', 'مشتقة المقام هي 3 أضعاف البسط.')}</${Hand}>`),

        page(html`
          <${Bullets} items=${A ? [
            'الـ antiderivative: ' + tex`F'=f` + '، والعيلة كلها ' + tex`F(x)+c` + '.', 'قاعدة القوة: زوّد 1 واقسم على <b>الأس الجديد</b>. ولو الأس ' + tex`-1` + ' يبقى ' + tex`\ln|x|` + '.', 'مفيش قاعدة ضرب ولا قسمة: <b>افتح أو اقسم الأول</b>.', 'السالب مع ' + tex`\sin` + ' و ' + tex`\csc^2` + ' و ' + tex`\csc\cot` + '، ومش مع ' + tex`\sinh` + '.', 'المشتقة على الدالة لوغاريتم: ' + tex`\ln|f|+c` + '.', 'تربيع الـ sin والـ cos: <b>المتطابقة الأول</b>.', 'من غير جذر ' + tex`\frac1a\tan^{-1}\frac xa` + '، وبالجذر ' + tex`\sin^{-1}\frac xa` + '.', 'المحدد: ' + tex`F(b)-F(a)` + '، رقم من غير c.', 'الـ signed بالطرح، والـ total بالجمع.', 'شاكك؟ <b>اشتق</b> الاختيارات.'
          ] : [
            'Antiderivative: ' + tex`F'=f` + '. The whole family is ' + tex`F(x)+c` + '.', 'Power rule: add 1, divide by the <b>new</b> power. For ' + tex`x^{-1}` + ' it is ' + tex`\ln|x|` + '.', 'No product or quotient rule: <b>open or divide first</b>.', 'A minus with ' + tex`\sin` + ', ' + tex`\csc^2` + ', ' + tex`\csc\cot` + ', but not with ' + tex`\sinh` + '.', 'f ′ over f gives ' + tex`\ln|f|+c` + '.', 'Squares of sin and cos: <b>identity first</b>.', 'No root: ' + tex`\frac1a\tan^{-1}\frac xa` + '. Root: ' + tex`\sin^{-1}\frac xa` + '.', 'Definite: ' + tex`F(b)-F(a)` + ', a number, no c.', 'Signed area subtracts, total area adds.', 'Not sure? <b>Differentiate</b> the choices back.'
          ]} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('You can run the film backwards', 'دلوقتي تقدر ترجّع الفيلم')}</${H1}>
            <${P}>${t('And you can always check: differentiate.', 'وتقدر تراجع نفسك دايمًا: اشتق.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [7], t: Date.now() } }}>${t('Take the Lecture 7 quiz', 'حل كويز المحاضرة 7')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 7, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 7, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
