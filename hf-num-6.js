// Head First chapter for Numerical Analysis Lecture 6 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Fixed point iteration: what a fixed point is, x = g(x), the two theorems with their proofs, the drawing of the steps, the algorithm, the five forms of the lecture, choosing a form, Sheet 4.
// Every iteration value on these pages is computed here from the function itself; analogies marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.num = H.chapters.num || {};
  const { html, T } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-num6')) {
    const s = document.createElement('style'); s.id = 'hf-css-num6';
    s.textContent = `
.hfb .hfp math.tml-display{ margin:.28em 0; overflow:hidden; } .hfb .hfp .mw-d{ margin:.2em 0; line-height:1.9; }
.hfb .hf-num6-ex{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 10px 6px; background:var(--paper); }
.hfb .hf-num6-ex.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 26%, transparent); }
.hfb .hf-num6-ex > b.t{ display:block; font:800 13.5px/1.25 var(--body); color:var(--hf-k); margin-bottom:2px; }
.hfb .hf-num6-ex > p{ margin:0; font-size:14px; line-height:1.4; color:var(--ink); } .hf-ar .hf-num6-ex > p, .hf-ar .hf-num6-ex > b.t{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-num6-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-num6-tb > span{ padding:4px 7px; font-size:13.6px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); font-variant-numeric:tabular-nums; }
.hfb .hf-num6-tb > span.h{ font:800 13.4px/1.25 var(--body); background:var(--hf-line); color:var(--paper); } .hfb .hf-num6-tb > span.k{ background:var(--hf-grey); font-weight:600; }
.hf-ar .hf-num6-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; } .hfb .hf-num6-tb.n{ direction:ltr; } .hfb .hf-num6-tb.n > span{ padding:2px 3px; font-size:13px; text-align:center; }
.hfb .hf-num6-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; counter-reset:n6; }
.hfb .hf-num6-ol li{ position:relative; padding-left:26px; font-size:14px; line-height:1.38; color:var(--ink); counter-increment:n6; }
.hfb .hf-num6-ol li::before{ content:counter(n6); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-num6-ol li{ padding-left:0; padding-right:26px; line-height:1.58; font-family:"IBM Plex Sans Arabic", var(--body); } .hf-ar .hf-num6-ol li::before{ left:auto; right:0; top:2px; }
.hfb .hf-num6-svg{ display:block; width:100%; height:auto; } .hfb .hf-num6-svg text{ fill:var(--ink); font:600 14.5px var(--body); direction:ltr; }
.hfb .hf-num6-svg .c{ fill:none; stroke:var(--hf-k); stroke-width:3; } .hfb .hf-num6-svg .g{ fill:none; stroke:var(--graphite); stroke-width:1.4; } .hfb .hf-num6-svg .l{ fill:none; stroke:var(--hf-red); stroke-width:2.2; } .hfb .hf-num6-svg .d{ stroke-dasharray:5 4; }
.hfb .hf-num6-ca{ direction:ltr; border:2px solid var(--hf-line); border-radius:12px; padding:9px; background:var(--hf-grey); display:grid; gap:7px; }
.hfb .hf-num6-ca .sc{ background:var(--paper); border:1.5px solid var(--hf-line); border-radius:7px; padding:5px 9px; text-align:right; font:700 23px/1.3 var(--mono); color:var(--ink); } .hfb .hf-num6-ca .sc small{ display:block; text-align:left; font:600 13px/1.3 var(--mono); color:var(--graphite); }
.hfb .hf-num6-ca .fs{ display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:5px; } .hfb .hf-num6-ca .fs button{ font:600 13.2px/1.2 var(--body); min-height:36px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; padding:2px; } .hfb .hf-num6-ca .fs button[aria-pressed="true"]{ border-color:var(--hf-line); background:var(--hf-line); color:var(--paper); }
.hfb .hf-num6-ca .h{ min-height:38px; margin:0; font:600 13px/1.45 var(--body); color:var(--ink); font-variant-numeric:tabular-nums; }
`;
    document.head.appendChild(s);
  }

  /* the mathematics of this chapter: the book computes its own numbers */
  const mn = s => String(s).replace(/-/g, '−');
  const val = (v, d) => mn((+v.toFixed(d) || 0).toFixed(d));
  const seq = (g, x0, n) => { const r = [x0]; for (let k = 0; k < n; k++) r.push(g(r[k])); return r; };
  const G = { a: x => x - x ** 3 - 4 * x * x + 10, b: x => Math.sqrt(10 / x - 4 * x), c: x => .5 * Math.sqrt(10 - x ** 3), d: x => Math.sqrt(10 / (4 + x)), e: x => x - (x ** 3 + 4 * x * x - 10) / (3 * x * x + 8 * x),
    s1: x => (x + 10) ** .25, s2: x => Math.sqrt(x + 2), s3: x => Math.sqrt(2 * x + 3), s5: x => Math.sqrt(x + 1), t1: x => Math.cbrt((2 * x + 5) / 2), t2: x => -1 / (x * x + 2), e3: x => 3 ** -x };
  const list = (g, x0, n, d = 4) => seq(g, x0, n).slice(1).map(v => val(v, d)).join(', ');

  const strip = s => String(s).replace(/<[^>]+>/g, '');
  const Ex = ({ t, k, children }) => html`<div className=${'hf-num6-ex hf-in' + (k ? ' k' : '')}>${t && html`<b className="t">${T(t)}</b>`}${[].concat(children).filter(Boolean).map((x, i) => html`<p key=${i}>${T(x)}</p>`)}</div>`;
  const TB = ({ cols, rows, head, nums }) => html`<div className=${'hf-num6-tb hf-in' + (nums ? ' n' : '')} style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
  const OL = ({ items }) => html`<ol className="hf-num6-ol hf-in">${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
  const Svg = ({ h, label, children }) => html`<svg className="hf-num6-svg hf-in" viewBox=${'0 0 320 ' + h} role="img" aria-label=${label} dir="ltr">${children}</svg>`;
  const pth = (f, a, b, X, Y) => Array.from({ length: 61 }, (_, i) => { const x = a + (b - a) * i / 60; return (i ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(f(x)).toFixed(1); }).join('');

  // a calculator with one key: type x0 once, then press = again and again (Ans goes back into g)
  const KEYS = [{ n: '√(Ans + 1)', g: G.s5, x0: 1.5 }, { n: '(Ans + 10)^¼', g: G.s1, x0: 1.5 }, { n: 'Ans² − 1', g: x => x * x - 1, x0: 1.5 }];
  function AnsKey({ id }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id, 0), [n, setN] = H.K.useSlot(id + ':n', 0), q = KEYS[k], xs = seq(q.g, q.x0, n), same = n > 0 && val(xs[n], 4) === val(xs[n - 1], 4);
    return html`<div className="hf-num6-ca hf-in"><div className="sc"><small>${n ? q.n : 'x0 ='}</small>${val(xs[n], 6)}</div>
      <div className="fs">${KEYS.map((o, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => { setK(j); setN(0); }}>${o.n}</button>`)}</div>
      <div className="hf-row"><button className="hf-btn solid" disabled=${n >= 14} onClick=${() => setN(n + 1)}>=</button><button className="hf-btn" onClick=${() => setN(0)}>AC</button><span className="hf-score">n = ${n}</span></div>
      <p className="h">${n ? xs.slice(Math.max(1, n - 4)).map(v => val(v, 4)).join(', ') : ''}</p>
      <p className="h" dir=${ar ? 'rtl' : 'ltr'}>${same ? (ar ? 'الأربع أرقام ثبتت: ده الجذر، اقف.' : '4 decimals repeat: this is the root, stop.') : n >= 14 ? (ar ? 'بعد 14 ضغطة ولسه مش ثابت: الصورة دي مش نافعة.' : '14 presses and it never settles: a bad form.') : ar ? 'اضغط = لحد ما الأربع أرقام تثبت.' : 'Press = until 4 decimals repeat.'}</p></div>`;
  }

  H.chapters.num[6] = {
    title: 'Fixed Point Iteration', kicker: 'Chapter 6', run: 'press = until it stops moving',
    ar: { title: 'التكرار بالنقطة الثابتة', kicker: 'الفصل 6', run: 'اضغط = لحد ما يثبت' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, Go, Code } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 6), arQ = ((window.AR && window.AR.num && window.AR.num.lectures && window.AR.num.lectures[6]) || {}).quiz || [];
      const norm = s => strip(s).replace(/[\s\u2061]+/g, '');   // the pattern sees the text without spaces and tags
      const get = (re, own) => { const i = lec.quiz.findIndex(x => !!x.src === !own && re.test(norm(x.q))); return i < 0 ? null : [lec.quiz[i], arQ[i]]; };
      const ask = (id, re, own) => { const g = get(re, own); return g && html`<${MCQ} id=${id} q=${g[0]} why=${g[1]} />`; };
      const mq = (id, re) => ask(id, re), oq = (id, re) => ask(id, re, true);
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<p className="hf-p small">${X(en, ar)}</p>`;
      const ex = (tt, lines, k) => html`<${Ex} t=${tt} k=${k}>${lines}</${Ex}>`;
      const b = s => '<bdi dir="ltr">' + s + '</bdi>';
      const sheet = t('From Sheet 4', 'من شيت 4'), fromLec = t('From the lecture', 'من المحاضرة'), ours = t('Practice question (ours)', 'سؤال تدريب من عندنا');
      const exam = (el, title) => html`<${Box} kind="exam" title=${title}>${el}</${Box}>`;
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('Take a calculator in <b>radians</b>. Type 1. Now press <b>cos</b> again and again. What happens to the screen?', 'هات آلة حاسبة على <b>radians</b>. اكتب 1، واضغط <b>cos</b> مرة ورا مرة. إيه اللي بيحصل للشاشة؟')}</${Box}>
          <${P} small=${true}>${X('It goes ' + seq(Math.cos, 1, 4).slice(1).map(v => val(v, 4)).join(', ') + ', … and stops moving at <b>' + val(seq(Math.cos, 1, 200)[200], 4) + '</b>. You have just solved ' + tex`x=\cos x` + ' without any algebra. That is the whole chapter. (Our example.)', 'الأرقام بتبقى ' + b(seq(Math.cos, 1, 4).slice(1).map(v => val(v, 4)).join(', ')) + ' وفي الآخر بتقف عند <b>' + val(seq(Math.cos, 1, 200)[200], 4) + '</b>. إنت كده حليت ' + tex`x=\cos x` + ' من غير جبر. وده الفصل كله. (مثال من عندنا.)')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are traps.', '<b>خلّي بالك!</b> دي الفخاخ.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('A slide or book error, corrected, or an addition of ours.', 'غلطة في السلايد أو الكتاب واتصلّحت، أو إضافة من عندنا.')}</span></div>
          </div><${Grow} />`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">6</span><span className="t">${A ? html`الفصل السادس<br/>إيجاد الجذور` : html`Chapter six<br/>Finding roots`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('The Number That Refuses to Move', 'الرقم اللي مش راضي يتحرك')}</${H1}></div>
          <${Talk} who="dev">${X('Bisection needs an interval, Newton needs a derivative. Is there something simpler?', 'طريقة bisection عايزة فترة، و Newton عايزة مشتقة. مفيش حاجة أبسط؟')}</${Talk}>
          <${Talk} who="curve" flip=${true}>${X('Yes. Write the equation as ' + tex`x=g(x)` + ' and keep putting the answer back into me.', 'فيه. اكتب المعادلة ' + tex`x=g(x)` + ' وفضل رجّع الناتج جوايا تاني.')}</${Talk}>
          <${P}>${X('Easy to do. The hard part is choosing <b>which g</b>: one equation has many, and some of them run away.', 'سهلة في التنفيذ. الصعب إنك تختار <b>أنهي g</b>: المعادلة الواحدة ليها كذا صورة، وفيه منهم اللي بيهرب.')}</${P}>`),

        page(html`
          <${H1}>${t('What is a fixed point?', 'يعني إيه fixed point؟')}</${H1}>
          <${Def}>${X('A number at which the value of the function <b>does not change</b> when the function is applied. The number ' + tex`p` + ' is a <b>fixed point</b> for a given function ' + tex`g` + ' if' + texd`g(p)=p`, 'رقم لو دخلته في الدالة <b>بيطلع هو نفسه</b> من غير تغيير. الرقم ' + tex`p` + ' هو <b>fixed point</b> للدالة ' + tex`g` + ' لو' + texd`g(p)=p`)}</${Def}>
          ${ex(t('Example: g(x) = x² − 2', 'مثال على الدالة ' + tex`x^2-2`), [texd`g(2)=2^2-2=2`, texd`g(-1)=(-1)^2-2=-1`, t('So 2 and −1 are fixed points.', 'يبقى ' + b('2') + ' و ' + b('−1') + ' هما الـ fixed points.')], true)}
          <${Box} kind="watch">${S('On a graph it is where the curve crosses the line ' + tex`y=x` + '. Where the curve crosses the <b>x-axis</b> is a root of g: something else.', 'على الرسم هو تقاطع المنحنى مع الخط ' + tex`y=x` + '. أما التقاطع مع <b>محور x</b> فده جذر g، حاجة تانية خالص.')}</${Box}>`, t('Fixed points', 'النقط الثابتة')),

        page(html`<${Fig} name="nu-6-cross" head=${t('Move x: does the same number come out?', 'حرك x: هل بيطلع نفس الرقم؟')} />`),

        page(html`
          <${Box} kind="pencil">${S('Is the number a fixed point of the function? Put it in and look at what comes out.', 'هل الرقم ده fixed point للدالة؟ دخله وشوف هيطلع إيه.')}
            <${Sort} id="s-fix" bins=${[[t('Yes', 'آه'), t('fixed', 'ثابت')], [t('No', 'لأ'), t('it moves', 'بيتحرك')]]} items=${[['x²', '1', 0], ['x²', '2', 1], ['x² − 2', '0', 1], ['x² − 2', '−1', 0], ['√(x + 2)', '2', 0], ['x² − 6', '−2', 0]].map(r => [t('', 'الدالة ') + b('g(x) = ' + r[0]) + t(', number ', ' والرقم ') + b(r[1]), r[2]])} /></${Box}>`),

        page(html`
          <${H1}>${t('Same problem, two dresses', 'نفس المسألة بلبسين')}</${H1}>
          <${P} small=${true}>${X('Root-finding problems and fixed-point problems are <b>equivalent</b>.', 'مسألة إيجاد الجذر ومسألة الـ fixed point <b>متكافئتين</b>، وكل واحدة بتتحول للتانية.')}</${P}>
          ${ex(t('From a root to a fixed point', 'من جذر لـ fixed point'), [t('Given ' + tex`f(p)=0` + ', define g in many ways, for example', 'عندك ' + tex`f(p)=0` + '، اعمل منها g بأكتر من طريقة، زي'), texd`g(x)=x-f(x)`, texd`g(x)=x+3f(x)`, t('At p the part with f is zero, so ' + tex`g(p)=p` + '.', 'عند p جزء الـ f بصفر، فبيفضل ' + tex`g(p)=p` + '.')], true)}
          ${ex(t('From a fixed point to a root', 'من fixed point لجذر'), [t('If g has a fixed point at p, then', 'لو g ليها fixed point عند p، يبقى'), texd`f(x)=x-g(x)`, t('has a zero at p.', 'بتساوي صفر عند p.')])}`, t('From f(x) = 0 to x = g(x)', 'من المعادلة للصورة')),

        page(html`
          <${H2}>${t('In exercises: isolate one x', 'في المسائل: خلي x لوحدها')}</${H2}>
          ${ex(t('One equation, three forms', 'معادلة واحدة وتلات صور'), [texd`x^2-x-2=0`, texd`x=\sqrt{x+2}`, texd`x=x^2-2`, texd`x=\frac{2}{x-1}`], true)}
          <${Box} kind="watch">${S('All three are <b>correct algebra</b>. Not all of them <b>work</b> as a method.', 'التلاتة <b>جبر صح</b>. بس مش كلهم <b>بيوصلوا</b> للجذر.')}</${Box}>
          <${Dumb} qa=${[[t('Then why bother?', 'طب وجع دماغ ليه؟'), t('The fixed-point form is easier to analyze, and certain choices of g give very powerful root-finding methods. Newton\'s method is one of them.', 'الصورة دي أسهل في التحليل، وبعض اختيارات g بتدي طرق قوية جدا لإيجاد الجذور. وطريقة Newton واحدة منهم.')]]} />`),

        page(exam(html`${oq('o-fix', /^Whichnumberisafixedpointof/)}<${Gap} h=${8} />${oq('o-tf', /^TrueorFalse:ifghasafixedpoint/)}`, ours)),

        page(html`
          <${H1}>${t('Theorem 1: is there one? Only one?', 'النظرية الأولى: فيه؟ وواحد بس؟')}</${H1}>
          <${Def}>${X('<b>(i) Existence.</b> If g is <b>continuous</b> on ' + tex`[a,b]` + ' and ' + tex`g(x)\in[a,b]` + ' for all ' + tex`x\in[a,b]` + ', then g has <b>at least one</b> fixed point in ' + tex`[a,b]` + '.', '<b>الوجود (Existence).</b> لو g <b>متصلة</b> على ' + tex`[a,b]` + ' وكل قيمها ' + tex`g(x)\in[a,b]` + '، يبقى فيه fixed point <b>واحد على الأقل</b> في ' + tex`[a,b]` + '.')}</${Def}>
          <${Def}>${X('<b>(ii) Uniqueness.</b> If, in addition, ' + tex`g'(x)` + ' exists on ' + tex`(a,b)` + ' and there is a positive constant ' + tex`k<1` + ' with' + texd`|g'(x)|\le k<1` + 'for all ' + tex`x\in(a,b)` + ', there is <b>exactly one</b>.', '<b>الوحدانية (Uniqueness).</b> لو كمان ' + tex`g'(x)` + ' موجودة على ' + tex`(a,b)` + ' وفيه ثابت موجب ' + tex`k<1` + ' بحيث' + texd`|g'(x)|\le k<1` + 'لكل ' + tex`x\in(a,b)` + '، يبقى فيه <b>واحد بالظبط</b>.')}</${Def}>
          <${Hand}>${t('Some slides say "Theorem 2.3" or "Last Theorem": it is this one.', 'لو لقيت في السلايد اسم تاني للنظرية فهي دي.')}</${Hand}>`, t('Theorem 1', 'النظرية الأولى')),

        page(html`
          <${H2}>${t('Trapped in a square', 'محبوس في مربع')}</${H2}>
          <${Svg} h=${196} label="A curve that enters a square at the left side and leaves at the right side, crossing the diagonal y = x at p"><path className="g d" d="M80 14H240V174H80Z" /><path className="g" d="M80 174L240 14" /><path className="c" d="M80 60C130 60 170 110 240 120" /><circle cx="172" cy="94" r="0" /><text x="78" y="192" textAnchor="middle">a</text><text x="240" y="192" textAnchor="middle">b</text><text x="70" y="178" textAnchor="end">a</text><text x="70" y="20" textAnchor="end">b</text><text x="246" y="30">y = x</text><text x="246" y="126">y = g(x)</text></${Svg}>
          <${P} small=${true}>${X('The figure on the slide: the curve enters at the left side and leaves at the right side <b>without leaving the square</b>. So it must cross the diagonal ' + tex`y=x` + ', at ' + tex`p=g(p)` + '.', 'رسمة السلايد: المنحنى داخل من الشمال وخارج من اليمين <b>من غير ما يطلع بره المربع</b>. فلازم يقطع القطر ' + tex`y=x` + ' عند ' + tex`p=g(p)` + '.')}</${P}>
          <${Hand}>${t('The slides show this figure and the proof. The words come from the course book.', 'السلايدز فيها الرسمة والإثبات، ونص النظرية من كتاب المادة.')}</${Hand}>`),

        page(html`<${Fig} name="nu-6-box" head=${t('Values inside? Slope below 1?', 'القيم جوه؟ والميل أقل من 1؟')} />`),
        page(exam(oq('o-cond', /^Whichconditionsguarantee/), ours)),

        page(html`
          <${H2}>${t('Proof (i): at least one', 'الإثبات الأول: واحد على الأقل')}</${H2}>
          <${OL} items=${[
            t('If ' + tex`g(a)=a` + ' or ' + tex`g(b)=b` + ', an endpoint is the fixed point: done.', 'لو ' + tex`g(a)=a` + ' أو ' + tex`g(b)=b` + ' يبقى الطرف نفسه هو الـ fixed point وخلصنا.'),
            t('If not, ' + tex`g(a)>a` + ' and ' + tex`g(b)<b` + ', because the values stay in ' + tex`[a,b]` + '.', 'لو لأ، يبقى ' + tex`g(a)>a` + ' و ' + tex`g(b)<b` + ' لأن القيم مش بتطلع بره ' + tex`[a,b]` + '.'),
            t('Let ' + tex`h(x)=g(x)-x` + '. It is continuous, and', 'اعمل دالة جديدة ' + tex`h(x)=g(x)-x` + '. متصلة، و') + texd`h(a)=g(a)-a>0` + texd`h(b)=g(b)-b<0`,
            t('By the <b>Intermediate Value Theorem</b> there is ' + tex`p\in(a,b)` + ' with ' + tex`h(p)=0` + ':', 'بنظرية الـ <b>Intermediate Value</b> فيه ' + tex`p\in(a,b)` + ' عنده ' + tex`h(p)=0` + ':') + texd`0=g(p)-p\ \Rightarrow\ g(p)=p`]} />
          <${Hand}>${t('Plus on the left, minus on the right: it must pass through 0.', 'موجب على الشمال وسالب على اليمين: لازم يعدي على الصفر.')}</${Hand}>`, t('Proof of Theorem 1', 'إثبات النظرية الأولى')),

        page(html`
          <${H2}>${t('Proof (ii): never two', 'الإثبات التاني: مستحيل اتنين')}</${H2}>
          <${OL} items=${[
            t('Suppose p and q are both fixed points and ' + tex`p\ne q` + '.', 'افرض إن p و q الاتنين fixed points و ' + tex`p\ne q` + '.'),
            t('By the <b>Mean Value Theorem</b> there is a number ' + tex`\xi` + ' between them with', 'بنظرية الـ <b>Mean Value</b> فيه رقم ' + tex`\xi` + ' بينهم عنده') + texd`\frac{g(p)-g(q)}{p-q}=g'(\xi)`,
            t('Then', 'يبقى') + texd`|p-q|=|g(p)-g(q)|` + texd`=|g'(\xi)||p-q|` + texd`\le k|p-q|<|p-q|`,
            t('A number smaller than itself: <b>contradiction</b>. So ' + tex`p=q` + '.', 'رقم أصغر من نفسه: <b>تناقض</b>. يبقى ' + tex`p=q` + '.')]} />`),

        page(html`
          <${Box} kind="pencil">${S('Who does which job in the proof? Tap a tool, then its job.', 'مين عمل إيه في الإثبات؟ دوس على الأداة وبعدين شغلتها.')}
            <${Match} id="m-proof" left=${['Intermediate Value Th.', 'Mean Value Th.', 'h(x) = g(x) − x', '|g′| ≤ k < 1']} right=${[t('gives the number ξ between p and q', 'بتجيب الرقم ' + b('ξ') + ' اللي بين p و q'), t('makes |p − q| smaller than itself', 'بيخلي ' + b('|p − q|') + ' أصغر من نفسها'), t('gives a point where h is 0', 'بتجيب نقطة عندها h بصفر'), t('is + at a and − at b', 'موجبة عند a وسالبة عند b')]} answer=${[2, 0, 3, 1]} /></${Box}>
          <${Talk} who="lens">${X('Existence uses the values of g. Uniqueness uses its <b>derivative</b>.', 'الوجود بيستخدم قيم g. والوحدانية بتستخدم <b>المشتقة</b>.')}</${Talk}>`),

        page(html`
          <${H2}>${t('Book example: (x² − 1)/3 on [−1, 1]', 'مثال الكتاب')}</${H2}>
          <${P} small=${true}>${X('Show that ' + tex`g(x)=\frac{x^2-1}{3}` + ' has a unique fixed point on ' + tex`[-1,1]` + '.', 'أثبت إن ' + tex`g(x)=\frac{x^2-1}{3}` + ' ليها fixed point وحيد على ' + tex`[-1,1]` + '.')}</${P}>
          ${ex(t('Step 1: the values stay inside', 'الخطوة 1: القيم جوه الفترة'), [t(tex`g'(x)=\frac{2x}{3}` + ' is zero at 0. Check the ends and this point:', 'المشتقة ' + tex`g'(x)=\frac{2x}{3}` + ' بصفر عند 0. جرب الطرفين والنقطة دي:'), texd`g(-1)=0,\ g(1)=0,\ g(0)=-\tfrac13`, texd`-\tfrac13\le g(x)\le0`])}
          ${ex(t('Step 2: the derivative', 'الخطوة 2: المشتقة'), [texd`|g'(x)|=\left|\tfrac{2x}{3}\right|\le\tfrac23<1`, t('Both conditions hold: it exists and is unique.', 'الشرطين اتحققوا: موجود ووحيد.')], true)}
          <${P} small=${true}>${X('Its value ‡, from ' + tex`3x=x^2-1` + ':', 'قيمته ‡ من ' + tex`3x=x^2-1` + ':')}${T(texd`x=\frac{3-\sqrt{13}}{2}\approx-0.3028`)}</${P}>`, t('Two examples', 'مثالين')),

        page(html`
          <${H2}>${t('Lecture Example 4: 3 to the −x', 'مثال المحاضرة رقم 4')}</${H2}>
          <${P} small=${true}>${X('Show that the theorem does <b>not</b> ensure a unique fixed point of ' + tex`g(x)=3^{-x}` + ' on ' + tex`[0,1]` + ', even though a unique one does exist.', 'وضح إن النظرية <b>مش بتضمن</b> وحدانية الـ fixed point للدالة ' + tex`g(x)=3^{-x}` + ' على ' + tex`[0,1]` + '، مع إنه فعلا وحيد.')}</${P}>
          ${ex(t('Existence holds', 'الوجود تمام'), [texd`g'(x)=-3^{-x}\ln3<0`, t('Strictly decreasing, so', 'الدالة بتنزل على طول، يبقى'), texd`g(1)=\tfrac13\le g(x)\le1=g(0)`, t('All values are in ' + tex`[0,1]` + ': at least one.', 'كل القيم في ' + tex`[0,1]` + ': فيه واحد على الأقل.')])}
          ${ex(t('The uniqueness test fails', 'شرط الوحدانية فشل'), [texd`g'(0)=-\ln3=-1.098612289`, t('Its size is above 1, so part (ii) cannot be used.', 'حجمها أكبر من 1، فالجزء التاني مينفعش.')], true)}`),

        page(html`
          <${H2}>${t('Still only one!', 'ومع ذلك واحد بس!')}</${H2}>
          <${Svg} h=${150} label="3 to the minus x falls from (0, 1) to (1, 1/3) and crosses the rising line y = x once"><path className="g" d="M70 8V130H250" /><path className="g" d=${pth(x => x, 0, 1, x => 70 + 150 * x, y => 130 - 115 * y)} /><path className="c" d=${pth(G.e3, 0, 1, x => 70 + 150 * x, y => 130 - 115 * y)} /><circle cx=${70 + 150 * .5478} cy=${130 - 115 * .5478} r="5.5" fill="var(--hf-red)" /><text x="60" y="20" textAnchor="end">1</text><text x="220" y="147" textAnchor="middle">1</text><text x="228" y="22">y = x</text><text x="228" y="96">(1, ⅓)</text></${Svg}>
          <${P} small=${true}>${X('g is always <b>decreasing</b> and ' + tex`y=x` + ' is <b>increasing</b>: they can cross only once.', 'الدالة g <b>نازلة</b> على طول و ' + tex`y=x` + ' <b>طالع</b>: مستحيل يتقابلوا أكتر من مرة.')}</${P}>
          <${Box} kind="watch">${S('The conditions are <b>sufficient, not necessary</b>. If they fail, the theorem says nothing; a unique fixed point may still exist.', 'الشروط <b>كافية مش ضرورية</b>. لو فشلت النظرية بتسكت، وممكن يكون فيه واحد وحيد برضه.')}</${Box}>
          <${P} small=${true}>${X('No algebra solves ' + tex`p=3^{-p}` + '. Iterate from 0.5: ' + list(G.e3, .5, 4, 5) + ', … → <b>' + val(seq(G.e3, .5, 300)[300], 4) + '</b> ‡', 'مفيش جبر بيحل ' + tex`p=3^{-p}` + '. كرر من 0.5: ' + b(list(G.e3, .5, 4, 5)) + ' ولحد <b>' + val(seq(G.e3, .5, 300)[300], 4) + '</b> ‡')}</${P}>`),

        page(exam(mq('q-3x', /^Whycanthetheoremnotprove/), fromLec)),

        page(html`
          <${H1}>${t('The method: feed it its own answer', 'الطريقة: رجّع الناتج تاني')}</${H1}>
          <${Def}>${X('Rearrange ' + tex`f(x)=0` + ' as ' + tex`x=g(x)` + ', choose an initial guess ' + tex`x_0` + ', and repeat' + texd`x_{n+1}=g(x_n),\ n=0,1,2,\ldots`, 'رتب ' + tex`f(x)=0` + ' على شكل ' + tex`x=g(x)` + '، واختار قيمة بداية ' + tex`x_0` + '، وكرر' + texd`x_{n+1}=g(x_n),\ n=0,1,2,\ldots`)}</${Def}>
          <${P} small=${true}>${X(tex`n` + ' is the number of iterative steps, ' + tex`x_0` + ' the initial guess. <b>Other names:</b> successive substitution method, functional iteration.', 'الـ ' + tex`n` + ' رقم الخطوة، و ' + tex`x_0` + ' قيمة البداية. <b>أسماء تانية:</b> <span class="ltr">successive substitution method</span><span class="ltr">functional iteration</span>')}</${P}>
          <${Talk} who="cpu">${X('One line in a loop. I love it.', 'سطر واحد جوه لفة. بحب كده.')}</${Talk}>`, t('The iteration', 'التكرار')),

        page(html`
          <${H2}>${t('Why does it land on the root?', 'ليه بيوصل للحل بالذات؟')}</${H2}>
          <${P} small=${true}>${X('The book writes ' + tex`p_n=g(p_{n-1})` + ' for ' + tex`n\ge1` + ', starting with ' + tex`p_0` + '. The same thing.', 'الكتاب بيكتبها ' + tex`p_n=g(p_{n-1})` + ' لما ' + tex`n\ge1` + ' والبداية ' + tex`p_0` + '. نفس الكلام.')}</${P}>
          ${ex(t('Why is the limit the answer? (g continuous)', 'ليه النهاية هي الحل؟ (لأن g متصلة)'), [texd`p=\lim_{n\to\infty}p_n=\lim_{n\to\infty}g(p_{n-1})`, texd`=g\left(\lim_{n\to\infty}p_{n-1}\right)=g(p)`], true)}
          <${Talk} who="dev">${X('So <b>if</b> it settles, it settles on a fixed point. And a fixed point is a root of f.', 'يعني <b>لو</b> ثبت، هيثبت على fixed point. والـ fixed point هو جذر f.')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('<b>If</b> it settles. That depends on g.', 'خد بالك من كلمة <b>لو</b>. ده على حسب g.')}</${Talk}>`),

        page(html`
          <${H2}>${t('Your calculator does it', 'الآلة بتعملها لوحدها')}</${H2}>
          <${P} small=${true}>${X('Type ' + tex`x_0` + ' and press =. Write g with <b>Ans</b> in place of x. Then only press =. Try all three.', 'اكتب ' + tex`x_0` + ' واضغط =. اكتب g وحط <b>Ans</b> مكان x. وبعدها اضغط = بس. جرب التلاتة.')}</${P}>
          <${AnsKey} id="ans" />
          <${Hand}>${t('Ans keeps all the digits: never round in the middle.', 'زرار Ans شايل كل الأرقام: ماتقربش في النص.')}</${Hand}>`),

        page(html`<${Fig} name="nu-6-walk" head=${t('To the curve, across to the line', 'للمنحنى، وبعدين أفقي للخط')} />`),

        page(html`
          <${H2}>${t('Cobweb or stairs?', 'شبكة عنكبوت ولا سلم؟')}</${H2}>
          <${TB} head=${true} cols="1fr 1.5fr" rows=${[[t('g near p', 'شكل g'), t('the steps', 'الخطوات')], [t('(a) decreasing', 'نازلة'), t('jump from side to side: a <b>cobweb</b>', 'بتنط من ناحية للتانية: <b>cobweb</b>')], [t('(b) increasing', 'طالعة'), t('climb from one side: <b>stairs</b>', 'بتطلع من ناحية واحدة: <b>سلم</b>')]]} />
          <${Box} kind="pencil">${S('Read the values only. What is the sign of ' + tex`g'` + ' near the root?', 'بص على القيم بس. إشارة ' + tex`g'` + ' قرب الجذر إيه؟')}
            <${Sort} id="s-sign" bins=${[['+', t('positive', 'موجبة')], ['−', t('negative', 'سالبة')]]} items=${[[G.s2, 1.5, 0], [G.t2, -.5, 1], [G.c, 1.5, 1], [G.t1, 1.5, 0]].map(([g, x0, a]) => [b([val(x0, 1)].concat(seq(g, x0, 3).slice(1).map(v => val(v, 3))).join(', ')), a])} /></${Box}>
          <${Hand}>${t('Up, down, up: negative. Always one way: positive.', 'لو القيم رايحة جاية تبقى سالبة. ولو ماشية في اتجاه واحد تبقى موجبة.')}</${Hand}>`),

        page(html`
          <${H1}>${t('The algorithm', 'خطوات الـ algorithm')}</${H1}>
          <${P} small=${true}>${X('<b>Input:</b> initial approximation ' + tex`p_0` + '; tolerance TOL; maximum number of iterations ' + tex`N_0` + '. <b>Output:</b> approximate solution p, or a message of failure.', '<b>المدخلات:</b> قيمة البداية ' + tex`p_0` + '، والـ tolerance واسمها TOL، وأقصى عدد خطوات ' + tex`N_0` + '. <b>المخرجات:</b> الحل التقريبي p أو رسالة فشل.')}</${P}>
          <${Code} lines=${['1 i = 1', '2 while i <= N0 do Steps 3-6', '3   p = g(p0)', '4   if |p - p0| < TOL', '      OUTPUT p; STOP', '5   i = i + 1', '6   p0 = p', '7 OUTPUT "The method failed', '    after N0 iterations"; STOP']} />
          <${Box} kind="watch">${S('Step 6 is easy to forget: the new p becomes the old ' + tex`p_0` + ' before the next round.', 'الخطوة 6 بتتنسي: القيمة الجديدة p لازم تبقى هي القديمة ' + tex`p_0` + ' قبل اللفة الجاية.')}</${Box}>`, t('The algorithm', 'الـ algorithm')),

        page(html`<${Fig} name="nu-6-algo" head=${t('Line by line', 'سطر سطر')} />`),

        page(html`
          <${Dumb} qa=${[[t('How do I know when to stop?', 'أعرف منين أقف إمتى؟'), t('The algorithm tests ' + tex`|p-p_0|<TOL` + ': the new and the old value are close enough. By hand: stop when the wanted decimals repeat.', 'الـ algorithm بيختبر ' + tex`|p-p_0|<TOL` + ': يعني الجديد والقديم قريبين كفاية. وبالإيد: اقف لما الأرقام العشرية المطلوبة تثبت.')], [t('Why do we need N0?', 'وليه محتاجين ' + tex`N_0` + '؟'), t('If g is a bad choice the values may never settle, and without a limit the loop would not end.', 'لو g اختيار وحش القيم ممكن ماتثبتش أبدا، ومن غير حد اللفة مش هتخلص.')]]} />
          <${Talk} who="cpu">${X('Without ' + tex`N_0` + ' I would still be running form (a).', 'من غير ' + tex`N_0` + ' كنت لسه بلف لحد دلوقتي.')}</${Talk}>`),
        page(exam(oq('o-stop', /^Inthefixedpointalgorithm/), ours)),

        page(html`
          <${H1}>${t('One equation, five forms', 'معادلة واحدة وخمس صور')}</${H1}>
          <${P} small=${true}>${X(tex`x^3+4x^2-10=0` + ' has a <b>unique root in ' + tex`[1,2]` + '</b>: ' + tex`p\approx1.365230013` + '. The slide writes it as ' + tex`x=g(x)` + ' in five ways:', 'المعادلة ' + tex`x^3+4x^2-10=0` + ' ليها <b>جذر وحيد في ' + tex`[1,2]` + '</b> وهو ' + tex`p\approx1.365230013` + '. السلايد كتبتها بخمس طرق:')}</${P}>
          <${TB} cols="38px 1fr" rows=${[['(a)', tex`g_1=x-x^3-4x^2+10`], ['(b)', tex`g_2=\left(\frac{10}{x}-4x\right)^{1/2}`], ['(c)', tex`g_3=\frac12(10-x^3)^{1/2}`], ['(d)', tex`g_4=\left(\frac{10}{4+x}\right)^{1/2}`], ['(e)', tex`g_5=x-\frac{x^3+4x^2-10}{3x^2+8x}`]].map(r => [b(r[0]), r[1]])} />
          <${Box} kind="brain">${S('All five start from 1.5. Who reaches the root, and who gets lost? Guess before you turn the page.', 'الخمسة هيبدأوا من 1.5. مين هيوصل ومين هيتوه؟ خمن قبل ما تقلب.')}</${Box}>`, t('Five forms', 'الصور الخمسة')),

        page(html`
          <${H2}>${t('Where do they come from?', 'جم منين؟')}</${H2}>
          ${ex('(a), (b)', [t(tex`g_1=x-f(x)` + '. For ' + tex`g_2` + ' divide by x:', 'الأولى ' + tex`g_1=x-f(x)` + '. والتانية بنقسم على x:'), texd`x^2=\tfrac{10}{x}-4x`])}
          ${ex('(c)', [texd`4x^2=10-x^3\Rightarrow x^2=\tfrac14(10-x^3)`, texd`x=\pm\tfrac12(10-x^3)^{1/2}`, t('The <b>plus</b> sign, to get the positive root.', 'خدنا <b>الموجب</b> عشان الجذر موجب.')], true)}
          ${ex('(d), (e)', [texd`x^2(x+4)=10\Rightarrow x^2=\tfrac{10}{4+x}`, t(tex`g_5=x-\frac{f(x)}{f'(x)}` + ': <b>Newton\'s formula</b>.', 'الأخيرة ' + tex`g_5=x-\frac{f(x)}{f'(x)}` + ': دي <b>قانون Newton</b>.')])}
          <${P} small=${true}>${X('You do not have to derive them all, but <b>verify</b> that the fixed point of each is a solution of the equation.', 'مش لازم تستنتجهم كلهم، بس <b>اتأكد</b> إن الـ fixed point بتاع كل صورة بيحل المعادلة.')}</${P}>`),

        page(html`<${Fig} name="nu-6-five" head=${t('The race: tap a form', 'السباق: اختار صورة')} />`),

        page(html`
          <${H2}>${t('The results on paper', 'النتايج على الورق')}</${H2}>
          <${TB} head=${true} nums=${true} cols="26px 1fr 1fr 1fr" rows=${[['n', '(c)', '(d)', '(e)']].concat([1, 2, 3, 4, 5, 10, 15, 20, 30].map(n => [String(n), val(seq(G.c, 1.5, n)[n], 9), n > 15 ? '' : val(seq(G.d, 1.5, n)[n], 9), n > 4 ? '' : val(seq(G.e, 1.5, n)[n], 9)]))} />
          ${ex(null, [t('<b>(a) diverges:</b> ' + seq(G.a, 1.5, 3).slice(1).map((v, i) => val(v, i === 2 ? 1 : 3)).join(', ') + ', then about ' + tex`1.03\times10^8` + '.', '<b>الأولى بتبعد:</b> ' + b(seq(G.a, 1.5, 3).slice(1).map((v, i) => val(v, i === 2 ? 1 : 3)).join(', ')) + ' وبعدها حوالي ' + tex`1.03\times10^8` + '.'), t('<b>(b) stops:</b> ' + list(G.b, 1.5, 2) + ', then ' + tex`\sqrt{-8.65}` + ': not a real number.', '<b>التانية بتقف:</b> ' + b(list(G.b, 1.5, 2)) + ' وبعدها ' + tex`\sqrt{-8.65}` + ' مش رقم حقيقي.')], true)}`),

        page(html`
          <${P} small=${true}>${X('(c) is slow (30 steps for 9 decimals), (d) quick (about 11 to 15), (e) very quick (<b>4</b>). <b>Bisection needs 27</b> for the same accuracy. ‡ Recomputed: a few slide cells differ by 1 in the ninth decimal.', 'التالتة بطيئة (30 خطوة لـ 9 أرقام)، والرابعة سريعة (من 11 لـ 15)، والخامسة أسرع (<b>4</b>). أما <b>bisection فمحتاجة 27</b> لنفس الدقة. ‡ محسوبة من جديد: كام خانة في السلايد آخر رقم فيها فارق واحد.')}</${P}>
          ${exam(mq('q-g3', /^Forg3\(x\)/), fromLec)}`),
        page(exam(mq('q-g2', /theformg2\(x\)/), fromLec)),

        page(html`
          <${H1}>${t('Theorem 2: the Fixed Point Theorem', 'النظرية التانية: Fixed Point Theorem')}</${H1}>
          <${Def}>${X('g is continuous on ' + tex`[a,b]` + '; ' + tex`g(x)\in[a,b]` + ' for all x in ' + tex`[a,b]` + '; ' + tex`g'` + ' exists on ' + tex`(a,b)` + '; and there is a constant ' + tex`0<k<1` + ' with' + texd`|g'(x)|\le k\ \text{ for all }x\in(a,b)` + 'Then for <b>any</b> ' + tex`p_0` + ' in ' + tex`[a,b]` + ' the sequence ' + tex`p_n=g(p_{n-1})` + ' <b>converges to the unique fixed point</b> p in ' + tex`[a,b]` + '.', 'الدالة g متصلة على ' + tex`[a,b]` + '، وقيمها ' + tex`g(x)\in[a,b]` + '، و ' + tex`g'` + ' موجودة على ' + tex`(a,b)` + '، وفيه ثابت ' + tex`0<k<1` + ' بحيث' + texd`|g'(x)|\le k\ \text{ for all }x\in(a,b)` + 'يبقى من <b>أي</b> ' + tex`p_0` + ' في ' + tex`[a,b]` + ' المتتابعة ' + tex`p_n=g(p_{n-1})` + ' <b>بتوصل للـ fixed point الوحيد</b> p.')}</${Def}>
          <${Box} kind="watch">${S('‡ The slide prints "that g exists on (a, b)". It must be ' + tex`g'` + ', the derivative.', 'غلطة في السلايد ‡: مكتوب إن g موجودة على الفترة. المقصود المشتقة ' + tex`g'` + '.')}</${Box}>`, t('Theorem 2', 'النظرية التانية')),

        page(html`
          <${H2}>${t('Proof: the error keeps shrinking', 'الإثبات: الخطأ بيصغر كل مرة')}</${H2}>
          ${ex(t('By the Mean Value Theorem (course book)', 'بنظرية الـ Mean Value (من الكتاب)'), [texd`|p_n-p|=|g'(\xi_n)||p_{n-1}-p|`, texd`\le k|p_{n-1}-p|`, t('Repeat it n times:', 'كررها n مرة:'), texd`|p_n-p|\le k^n|p_0-p|`, t('Since ' + tex`0<k<1` + ', ' + tex`k^n\to0` + ', so ' + tex`p_n\to p` + '.', 'وبما إن ' + tex`0<k<1` + ' يبقى ' + tex`k^n\to0` + ' و ' + tex`p_n\to p` + '.')], true)}
          <${TB} head=${true} nums=${true} cols="1fr 1fr 1fr 1fr" rows=${[['k', 'k⁵', 'k¹⁰', 'k²⁰']].concat([.9, .66, .5, .15].map(k => [String(k)].concat([5, 10, 20].map(n => k ** n < 1e-4 ? mn((k ** n).toExponential(0)).replace(/e(.*)/, ' × 10<sup>$1</sup>') : String(+(k ** n).toFixed(4))))))} />
          <${P} small=${true}>${X('<b>The smaller k, the faster</b> the convergence. If ' + tex`|g'|>1` + ' near the root, the error grows instead.', '<b>كل ما k أصغر الوصول أسرع</b>. ولو ' + tex`|g'|>1` + ' قرب الجذر الخطأ بيكبر.')}</${P}>`),

        page(html`<${Fig} name="nu-6-slope" head=${t('Choose the slope, watch the error', 'اختار الميل وشوف الخطأ')} />`),

        page(html`
          <${H2}>${t('Why (a) and (b) fail', 'ليه أول صورتين فشلوا')}</${H2}>
          ${ex('(a)', [texd`g_1(1)=6,\quad g_1(2)=-12`, t('It does not map ' + tex`[1,2]` + ' into itself. And', 'القيم بتطلع بره ' + tex`[1,2]` + '. وكمان'), texd`g_1'(x)=1-3x^2-8x`, t(tex`|g_1'(x)|>1` + ' on all of ' + tex`[1,2]` + ': from 10 to 27.', 'حجمها ' + tex`|g_1'(x)|>1` + ' على ' + tex`[1,2]` + ' كلها: من 10 لـ 27.')], true)}
          <${P} small=${true}>${X('The theorem does not say it <b>must</b> fail, but there is no reason to expect convergence.', 'النظرية مقالتش إنها <b>لازم</b> تفشل، بس مفيش سبب يخلينا نتوقع إنها توصل.')}</${P}>
          ${ex('(b)', [t('It does not map ' + tex`[1,2]` + ' into itself, and from 1.5 the sequence is not defined.', 'القيم بتطلع بره ' + tex`[1,2]` + '، ومن 1.5 المتتابعة بتقف.'), texd`|g_2'(p)|\approx3.4`, t('So no interval containing p has ' + tex`|g_2'(x)|<1` + '. ‡ The book prints > 1 here by mistake.', 'يبقى مفيش فترة فيها p عندها ' + tex`|g_2'(x)|<1` + '. ‡ الكتاب طابعها أكبر من 1 بالغلط.')], true)}`, t('Why they work or fail', 'ليه نجحت أو فشلت')),

        page(html`
          <${H2}>${t('(c): saved by a smaller interval', 'التالتة: أنقذتها فترة أصغر')}</${H2}>
          ${ex(t('On [1, 2]: fails', 'على الفترة الكبيرة: فشلت'), [texd`g_3'(x)=-\tfrac34x^2(10-x^3)^{-1/2}<0`, t('Strictly decreasing, and', 'الدالة نازلة على طول، و'), texd`|g_3'(2)|\approx2.12`])}
          ${ex(t('On [1, 1.5]: works', 'على الفترة الصغيرة: نجحت'), [texd`1<1.28\approx g_3(1.5)`, texd`\le g_3(x)\le g_3(1)=1.5`, texd`|g_3'(x)|\le|g_3'(1.5)|\approx0.66`], true)}
          <${Box} kind="relax">${S('The theorem failed on ' + tex`[1,2]` + ', not the form. <b>A smaller interval can save a form.</b>', 'اللي فشل هو الشرط على ' + tex`[1,2]` + ' مش الصورة. <b>فترة أصغر ممكن تنقذ الصورة.</b>')}</${Box}>`),

        page(html`
          <${H2}>${t('(d) and (e): the fast ones', 'الرابعة والخامسة: السريعتين')}</${H2}>
          ${ex('(d)', [texd`|g_4'(x)|=\left|\frac{-5}{\sqrt{10}(4+x)^{3/2}}\right|`, texd`\le\frac{5}{\sqrt{10}(5)^{3/2}}\approx0.1414<0.15`, t('for all ' + tex`x\in[1,2]` + ': much smaller than 0.66, so faster than (c). ‡ The slide keeps −5 in the bound; it must be 5.', 'لكل ' + tex`x\in[1,2]` + '، وأصغر بكتير من 0.66، فهي أسرع من التالتة. ‡ السلايد سايبة ' + b('−5') + ' في الحد، والصح 5.')], true)}
          ${ex('(e)', [t('At the root ' + tex`g_5'(p)=0` + ' ‡: the best possible value, much more rapid than all the others.', 'عند الجذر ' + tex`g_5'(p)=0` + ' ‡: أحسن رقم ممكن، وأسرع بكتير من الباقي.')])}`),

        page(html`
          <${H2}>${t('The scoreboard', 'النتيجة النهائية')}</${H2}>
          <${TB} head=${true} cols="50px 1fr 1.5fr" rows=${[[t('form', 'صورة'), '|g′(p)|', t('behaviour', 'السلوك')], ['(a)', '15.51', t('diverges', 'بتبعد')], ['(b)', '3.43', t('becomes undefined', 'بتقف')], ['(c)', '0.51', t('converges, slow', 'بتوصل ببطء')], ['(d)', '0.13', t('converges, fast', 'بتوصل بسرعة')], ['(e)', '0', t('converges, fastest', 'أسرع واحدة')]].map((r, i) => i ? [b(r[0]), r[1], r[2]] : r)} />
          <${Talk} who="lens">${X('Read the middle column first: above 1 fails, below 1 works, and <b>smaller is faster</b>.', 'بص على العمود اللي في النص الأول: أكبر من 1 فشل، وأقل من 1 نجح، و<b>الأصغر أسرع</b>.')}</${Talk}>
          <${Box} kind="brain">${S('In (c) the number is 0.51. About how many steps divide the error by 1000? (Each step halves it, and ' + tex`2^{10}=1024` + ': about 10.)', 'في التالتة الرقم 0.51. كام خطوة تقريبا تقسم الخطأ على 1000؟ (كل خطوة بتنصه، و ' + tex`2^{10}=1024` + '، يبقى حوالي 10.)')}</${Box}>`),

        page(exam(mq('q-fast', /^Amongg3,g4andg5/), fromLec)),

        page(html`
          <${Fireside} sub=${t('Tonight: g₁ and Newton (g₅) talk about slopes. (Our chat.)', 'الليلة: الصورة الأولى مع Newton عن الميل. (حوار من عندنا.)')} />
          <${Chat} names=${['g₁', 'Newton']} lines=${[[0, t('We solve the same equation. My algebra is as correct as yours!', 'إحنا بنحل نفس المعادلة، والجبر بتاعي صح زيك!')], [1, t('True. But your slope at the root is about 15.5 in size.', 'صح. بس ميلك عند الجذر حجمه حوالي 15.5.')], [0, t('So? Big is strong.', 'وماله؟ الكبير قوي.')], [1, t('It multiplies your <b>error</b>. Four steps and you were at 100 million.', 'ده بيتضرب في <b>الخطأ</b> بتاعك. بعد 4 خطوات كنت عند 100 مليون.')], [0, t('And yours?', 'وإنت؟')], [1, t('Zero at the root. Four steps, nine decimals.', 'صفر عند الجذر. أربع خطوات وتسع أرقام مظبوطة.')]]} />`),

        page(html`
          <${H1}>${t('How to solve an exercise', 'إزاي تحل المسألة')}</${H1}>
          <${P} small=${true}>${X('<b>The book\'s rule:</b> find a fixed-point form that satisfies the theorem and has a derivative <b>as small as possible near the fixed point</b>.', '<b>قاعدة الكتاب:</b> هات صورة تحقق شروط النظرية ومشتقتها <b>أصغر ما يمكن قرب الـ fixed point</b>.')}</${P}>
          <${OL} items=${[t('<b>Interval:</b> sign table of f at 0, 1, 2, …; two neighbours with opposite signs.', '<b>الفترة:</b> جدول إشارات f عند 0 و 1 و 2، وهات اتنين جنب بعض إشارتهم مختلفة.'), t('<b>Start:</b> ', '<b>البداية:</b> ') + tex`x_0=\frac{a+b}{2}`, t('<b>Forms:</b> write two or three ' + tex`x=g(x)` + '.', '<b>الصور:</b> اكتب اتنين أو تلاتة ' + tex`x=g(x)` + '.'), t('<b>Test:</b> ' + tex`|g'(x_0)|` + ' for each. Keep one <b>less than 1</b>.', '<b>الاختبار:</b> احسب ' + tex`|g'(x_0)|` + ' لكل واحدة، وخد اللي <b>أقل من 1</b>.'), t('<b>Iterate</b> ' + tex`x_{n+1}=g(x_n)` + ' until the wanted decimals repeat. Keep all digits (Ans).', '<b>كرر</b> ' + tex`x_{n+1}=g(x_n)` + ' لحد ما الأرقام المطلوبة تثبت. واستخدم Ans.')]} />
          <${Hand}>${t('Write step 4 in your answer: it shows why you chose this form.', 'اكتب الخطوة 4 في الإجابة: دي اللي بتبين ليه اخترت الصورة.')}</${Hand}>`, t('Choosing the form', 'اختيار الصورة')),

        page(html`
          <${H2}>${t('Example: 2x³ − 2x − 5 = 0', 'مثال على الاختيار')}</${H2}>
          <${P} small=${true}>${X(tex`f(1)=-5` + ', ' + tex`f(2)=7` + ', so ' + tex`x_0=1.5` + '.', 'المعادلة ' + tex`2x^3-2x-5=0` + '. عندنا ' + tex`f(1)=-5` + ' و ' + tex`f(2)=7` + ' يبقى ' + tex`x_0=1.5` + '.')}</${P}>
          <${TB} head=${true} cols="1.4fr .9fr .7fr" rows=${[[t('form', 'الصورة'), tex`|g'(1.5)|`, t('use it?', 'تنفع؟')], [tex`x=(x+2.5)^{1/3}`, '0.13', t('<b>yes</b>', '<b>آه</b>')], [tex`x=x^3-2.5`, '6.75', t('no', 'لأ')], [tex`x=\frac{5}{2x^2-2}`, '4.8', t('no', 'لأ')]]} />
          <${Box} kind="relax">${S('<b>Quick guide:</b> taking a <b>root</b> of the highest power usually works for a root larger than 1. Leaving the high power on the right usually fails there. Always confirm with ' + tex`|g'|` + '.', '<b>نصيحة سريعة:</b> لو الجذر أكبر من 1، الصورة اللي بتاخد <b>جذر</b> أعلى أس غالبا بتنجح. واللي سايبة الأس العالي على اليمين غالبا بتفشل. واتأكد دايما بـ ' + tex`|g'|` + '.')}</${Box}>`),

        page(html`<${Fig} name="nu-6-choose" head=${t('The slope predicts the result', 'الميل بيتوقع النتيجة')} />`),

        page(html`
          <${H1}>${t('Sheet 4, question 1', 'شيت 4، السؤال الأول')}</${H1}>
          ${ex(tex`x^4-x-10=0`, [t(tex`f(1)=-10` + ', ' + tex`f(2)=4` + ', so ' + tex`x_0=1.5` + '.', 'عندنا ' + tex`f(1)=-10` + ' و ' + tex`f(2)=4` + ' يبقى ' + tex`x_0=1.5` + '.'), texd`x=(x+10)^{1/4}`, texd`g'(x)=\tfrac14(x+10)^{-3/4}`, texd`|g'(1.5)|\approx0.04<1`, t('Values: ' + list(G.s1, 1.5, 4), 'القيم: ' + b(list(G.s1, 1.5, 4))), t('Root: <b>1.8556</b>', 'الجذر: <b>1.8556</b>')], true)}
          <${P} small=${true}>${X('The form ' + tex`x=x^4-10` + ' has ' + tex`|g'(1.5)|=13.5` + ' and diverges.', 'أما الصورة ' + tex`x=x^4-10` + ' فعندها ' + tex`|g'(1.5)|=13.5` + ' وبتبعد.')}</${P}>`, t('Sheet 4 solved', 'حل شيت 4')),
        page(exam(mq('q-s1', /^Tofindthepositiverootofx4/), sheet)),

        page(html`
          <${H2}>${t('Questions 2 and 3', 'السؤال التاني والتالت')}</${H2}>
          ${ex('2) ' + tex`x^2-x-2=0`, [texd`x=\sqrt{x+2},\quad|g'(1.5)|\approx0.27`, b(list(G.s2, 1.5, 7)), t('Root: <b>2</b>. Check: 4 − 2 − 2 = 0.', 'الجذر: <b>2</b>. التأكد: ' + b('4 − 2 − 2 = 0'))], true)}
          ${ex('3) ' + tex`x^2-2x-3=0`, [texd`x=\sqrt{2x+3},\quad|g'(2.5)|\approx0.35`, b(list(G.s3, 2.5, 9)), t('Root: <b>3</b>. Check: 9 − 6 − 3 = 0.', 'الجذر: <b>3</b>. التأكد: ' + b('9 − 6 − 3 = 0'))], true)}
          <${Hand}>${t('0.35 is bigger than 0.27: question 3 needs more steps.', 'المشتقة في التالت أكبر، فاحتاج خطوات أكتر.')}</${Hand}>`),
        page(exam(html`${mq('q-s2', /^Forx2−x−2=0/)}<${Gap} h=${8} />${mq('q-s3', /^Theiterationx/)}`, sheet)),

        page(html`
          <${H2}>${t('Question 4: the trap', 'السؤال الرابع: الفخ')}</${H2}>
          ${ex(tex`x^2-2x+3=0`, [t('The discriminant is', 'المميز'), texd`(-2)^2-4\cdot3=-8<0`, texd`f(x)=(x-1)^2+2\ge2`, t('f is never zero: <b>no real root</b> ‡. No form can converge.', 'الدالة f عمرها ما بتبقى صفر: <b>مفيش جذر حقيقي</b> ‡. ومفيش صورة هتوصل.')], true)}
          <${P} small=${true}>${X('Try ' + tex`x=\frac{x^2+3}{2}` + ' from 1: ' + seq(x => (x * x + 3) / 2, 1, 4).slice(1).map(v => mn(+v.toFixed(3))).join(', ') + ', … it runs away.', 'جرب ' + tex`x=\frac{x^2+3}{2}` + ' من 1: ' + b(seq(x => (x * x + 3) / 2, 1, 4).slice(1).map(v => mn(+v.toFixed(3))).join(', ')) + ' وبتهرب.')}</${P}>
          <${Hand}>${t('Probably −3 was meant: that is question 3. Write the reason in your answer.', 'غالبا كان المقصود السؤال التالت. اكتب السبب في إجابتك.')}</${Hand}>`),
        page(exam(mq('q-s4', /^Applyingfixedpointiteration/), sheet)),

        page(html`
          <${H2}>${t('Question 5: the golden one', 'السؤال الخامس')}</${H2}>
          ${ex(tex`x^2-x-1=0`, [t(tex`f(1)=-1` + ', ' + tex`f(2)=1` + ', so ' + tex`x_0=1.5` + '.', 'عندنا ' + tex`f(1)=-1` + ' و ' + tex`f(2)=1` + ' يبقى ' + tex`x_0=1.5` + '.'), texd`x=\sqrt{x+1},\quad|g'(1.5)|\approx0.32`, b(list(G.s5, 1.5, 8)), t('Root: <b>1.6180</b>, exactly', 'الجذر: <b>1.6180</b> وقيمته بالظبط'), texd`\frac{1+\sqrt5}{2}`], true)}
          ${ex(t('The other real roots need another form ‡', 'الجذور التانية محتاجة صورة تانية ‡'), [['1) ' + tex`x=-(x+10)^{1/4}`, '−1.6975'], ['2) ' + tex`x=\frac{2}{x-1}`, '−1'], ['3) ' + tex`x=\frac{3}{x-2}`, '−1'], ['5) ' + tex`x=\frac{1}{x-1}`, '−0.6180']].map(r => b(r[0] + ' → ' + r[1])))}`),
        page(exam(mq('q-s5', /^Thepositiverootofx2−x−1=0/), sheet)),
        page(html`<${Fig} name="nu-6-sheet" head=${t('Sheet 4, first group', 'شيت 4، المجموعة الأولى')} />`),

        page(html`
          <${H1}>${t('"The first approximate root"', 'أول جذر تقريبي')}</${H1}>
          <${P} small=${true}>${X('The second group asks for the first approximate root: that is ' + tex`x_1` + '. Going on until 4 decimals repeat gives you both.', 'المجموعة التانية طالبة أول جذر تقريبي: يعني ' + tex`x_1` + '. ولو كملت لحد ما 4 أرقام تثبت يبقى معاك الاتنين.')}</${P}>
          ${ex('1) ' + tex`2x^3-2x-5=0,\ x_0=1.5`, [texd`x=\left(\tfrac{2x+5}{2}\right)^{1/3}`, texd`x_1=(1.5+2.5)^{1/3}=4^{1/3}=1.5874`, b(list(G.t1, 1.5, 5)), t('Root: <b>1.6006</b>', 'الجذر: <b>1.6006</b>')], true)}
          <${Hand}>${t('g′ is positive: the values come from one side.', 'المشتقة موجبة: القيم جاية من ناحية واحدة.')}</${Hand}>`),
        page(html`
          <${H2}>${t('Second group, question 2', 'المجموعة التانية، السؤال التاني')}</${H2}>
          ${ex(tex`x^3+2x+1=0`, [t(tex`f(-1)=-2` + ', ' + tex`f(0)=1` + ', so ' + tex`x_0=-0.5` + '.', 'عندنا ' + tex`f(-1)=-2` + ' و ' + tex`f(0)=1` + ' يبقى ' + tex`x_0=-0.5` + '.'), texd`x(x^2+2)=-1\Rightarrow x=\frac{-1}{x^2+2}`, texd`|g'(-0.5)|\approx0.20`, texd`x_1=\frac{-1}{0.25+2}=-0.4444`, b(list(G.t2, -.5, 6)), t('Root: <b>−0.4534</b>', 'الجذر: <b>' + b('−0.4534') + '</b>')], true)}
          <${Box} kind="watch">${S(tex`(-0.5)^2=+0.25` + '. Put the negative number in <b>brackets</b> on the calculator.', 'تربيع السالب موجب: ' + tex`(-0.5)^2=+0.25` + '. حط الرقم السالب بين <b>قوسين</b> على الآلة.')}</${Box}>
          <${Hand}>${t('g′ is negative: the values jump from side to side.', 'المشتقة سالبة: القيم بتنط من ناحية للتانية.')}</${Hand}>`),
        page(exam(html`${mq('q-t1', /^For2x3−2x−5=0/)}<${Gap} h=${8} />${mq('q-t2', /^Forx3\+2x\+1=0/)}`, sheet)),
        page(html`<${Fig} name="nu-6-sheet2" head=${t('Sheet 4, second group', 'شيت 4، المجموعة التانية')} />`),

        page(html`
          <${H1}>${t('Exam corner', 'ركن الامتحان')}</${H1}>
          <${P} small=${true}>${X('None of the six final papers we have (2020/2021 to 2025/2026) asks this lecture directly. It is in the lecture and on Sheet 4, so know it.', 'مفيش أي ورقة من الست امتحانات اللي معانا (من 2020/2021 لـ 2025/2026) سألت في المحاضرة دي مباشرة. بس هي في المحاضرة والشيت، فذاكرها.')}</${P}>
          ${ex(t('Most likely essay', 'أقرب سؤال مقالي'), [t('Find a root by fixed point iteration, with g justified by ' + tex`|g'|<1` + '.', 'هات الجذر بالطريقة دي، وبرر اختيار g بـ ' + tex`|g'|<1` + '.')], true)}
          ${ex(t('Most likely choices', 'أقرب أسئلة اختياري'), [t('The formula ' + tex`x_{n+1}=g(x_n)` + ', the definition ' + tex`g(p)=p` + ', the condition ' + tex`|g'(x)|<1` + ', and one step ' + tex`x_1` + '.', 'القانون ' + tex`x_{n+1}=g(x_n)` + '، والتعريف ' + tex`g(p)=p` + '، والشرط ' + tex`|g'(x)|<1` + '، وأول خطوة ' + tex`x_1` + '.')])}
          <${Box} kind="brain">${S('Close the book: solve ' + tex`x^2-x-1=0` + ' with all five steps in 5 minutes.', 'اقفل الكتاب وحل ' + tex`x^2-x-1=0` + ' بالخمس خطوات في 5 دقايق.')}</${Box}>`, t('Exam corner', 'ركن الامتحان')),

        page(html`<${Bullets} items=${A ? ['الـ fixed point: ' + tex`g(p)=p` + '، تقاطع المنحنى مع ' + tex`y=x` + '.', 'كل ' + tex`f(x)=0` + ' ليها أكتر من صورة ' + tex`x=g(x)` + '.', 'القيم جوه الفترة والدالة متصلة: <b>واحد على الأقل</b>.', 'ومعاهم ' + tex`|g'|\le k<1` + ': <b>واحد بالظبط</b> والتكرار بيوصله.', 'الشروط <b>كافية مش ضرورية</b>.', 'الخطأ: ' + tex`|p_n-p|\le k^n|p_0-p|` + '.', 'المشتقة السالبة cobweb، والموجبة سلم.', 'اقف لما ' + tex`|p-p_0|<TOL` + ' أو لما الأرقام تثبت.', 'الصور الخمسة: بعدت، وقفت، بطيئة، سريعة، Newton.', 'خد الصورة اللي ' + tex`|g'(x_0)|<1` + ' والأصغر أحسن.'] : ['Fixed point: ' + tex`g(p)=p` + ', where the curve meets ' + tex`y=x` + '.', 'Every ' + tex`f(x)=0` + ' has many forms ' + tex`x=g(x)` + '.', 'Continuous, values inside: <b>at least one</b>.', 'Also ' + tex`|g'|\le k<1` + ': <b>exactly one</b>, and the iteration reaches it.', 'The conditions are <b>sufficient, not necessary</b>.', 'Error: ' + tex`|p_n-p|\le k^n|p_0-p|` + '.', 'Negative slope: cobweb. Positive: stairs.', 'Stop when ' + tex`|p-p_0|<TOL` + ' or the decimals repeat.', 'Five forms: diverges, undefined, slow, fast, Newton.', 'Keep a form with ' + tex`|g'(x_0)|<1` + ', the smaller the better.']} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('It stopped moving. So can you.', 'الرقم ثبت، وإنت كمان خلصت')}</${H1}>
            <${P}>${t('One formula, one test of the slope, one key on the calculator.', 'قانون واحد، واختبار واحد للميل، وزرار واحد على الآلة.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [6], t: Date.now() } }}>${t('Take the Lecture 6 quiz', 'حل كويز المحاضرة 6')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 6, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 6, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
