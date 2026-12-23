// Head First chapter for Physics Lecture 5 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Current, Resistance, Power and EMF: current and ampere-hour, direction, DC and AC, charge from current, R = ρl/A, Ohm's law and the sign of ΔV, power, series and parallel,
// Examples 4.1 to 4.6, emf and internal resistance, Sheet 4 solved, and the doctors' questions. Everything comes from the lecture's notes; what is marked "ours" is ours.
(function () {
  const H = window.HF; H.chapters.phy = H.chapters.phy || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';
  const TT = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;

  if (!document.getElementById('hf-css-phy5')) {
    const s = document.createElement('style'); s.id = 'hf-css-phy5';
    s.textContent = `
.hfb .hf-phy5-m{ display:grid; gap:7px; justify-items:center; padding:7px 6px; background:var(--hf-grey); border-radius:7px; font-size:16px; line-height:1.35; color:var(--ink); direction:ltr; text-align:center; }
.hfb .hf-phy5-m > div{ max-width:100%; }
.hfb .hf-phy5-s{ display:grid; gap:6px; margin:0; padding:0; list-style:none; counter-reset:p5; }
.hfb .hf-phy5-s li{ position:relative; padding-left:27px; counter-increment:p5; font-size:14px; line-height:1.34; color:var(--ink); }
.hfb .hf-phy5-s li::before{ content:counter(p5); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-phy5-s li{ padding-left:0; padding-right:27px; line-height:1.55; } .hf-ar .hf-phy5-s li::before{ left:auto; right:0; top:2px; }
.hfb .hf-phy5-s .hf-phy5-l{ display:block; direction:ltr; text-align:left; font-size:15.5px; line-height:1.35; margin-top:3px; }
.hfb .hf-phy5-svg{ direction:ltr; display:block; width:100%; height:auto; }
.hfb .hf-phy5-svg text{ font:500 15px var(--body); fill:var(--ink); } .hfb .hf-phy5-svg text.m{ text-anchor:middle; } .hfb .hf-phy5-svg text.k{ fill:var(--hf-k); font-weight:700; } .hfb .hf-phy5-svg text.r{ fill:var(--hf-red); font-weight:700; } .hfb .hf-phy5-svg text.i{ font-style:italic; }
.hfb .hf-phy5-w{ fill:none; stroke:var(--ink); stroke-width:1.8; stroke-linejoin:round; }
.hfb .hf-phy5-z{ fill:none; stroke:var(--hf-red); stroke-width:2.2; stroke-linejoin:round; }
.hfb .hf-phy5-g{ fill:var(--paper); }
.hfb .hf-phy5-f{ fill:none; stroke:var(--hf-k); stroke-width:6; stroke-linecap:round; stroke-dasharray:0 16; animation:hf-phy5-run 1s linear infinite; }
@keyframes hf-phy5-run{ from{ stroke-dashoffset:16; } to{ stroke-dashoffset:0; } }
.hfb .hf-phy5-a{ fill:none; stroke:var(--hf-k); stroke-width:2.6; stroke-linecap:round; stroke-linejoin:round; }
@media (prefers-reduced-motion: reduce){ .hfb .hf-phy5-f{ animation:none; } }
.hfb .hf-phy5-d .hf-mcq .q{ font-size:13.5px; line-height:1.24; }
.hfb .hf-phy5-o .hf-opts{ grid-template-columns:1fr 1fr; }
.hfb .hf-phy5-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-phy5-tb > span{ padding:5px 7px; font-size:13.5px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; }
.hfb .hf-phy5-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); border-top:0; }
.hfb .hf-phy5-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-phy5-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-phy5-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:8px; background:var(--paper); }
.hfb .hf-phy5-tabs{ display:flex; gap:4px; }
.hfb .hf-phy5-tabs button{ flex:1 1 0; min-width:0; font:800 13.5px/1 var(--body); min-height:32px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-phy5-tabs button.ok{ border-color:var(--ok); color:var(--ok); } .hfb .hf-phy5-tabs button.no{ border-color:var(--hf-red); color:var(--hf-red); }
.hfb .hf-phy5-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-phy5-scn{ margin:0; min-height:62px; font:600 14.5px/1.38 var(--body); color:var(--ink); padding:7px 10px; background:var(--hf-grey); border-left:4px solid var(--hf-k); }
.hf-ar .hf-phy5-scn{ border-left:0; border-right:4px solid var(--hf-k); font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-phy5-pick{ display:grid; gap:5px; }
.hfb .hf-phy5-pick button{ font:600 15px/1.2 var(--body); min-height:38px; padding:4px 10px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:center; }
.hfb .hf-phy5-pick button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); background:color-mix(in srgb, var(--ok) 12%, var(--paper)); }
.hfb .hf-phy5-pick button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-phy5-fb{ margin:0; font-size:14px; line-height:1.4; color:var(--ink); min-height:58px; } .hf-ar .hf-phy5-fb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
`;
    document.head.appendChild(s);
  }

  /* circuit symbols, as in the book's figures: the long thin plate of a battery is + ; the moving dots are positive charge */
  const Res = (x, y, v) => html`<g transform=${`translate(${x} ${y})${v ? ' rotate(90)' : ''}`}><rect x="-20" y="-4" width="40" height="8" className="hf-phy5-g" /><path d="M-21 0H-20L-16.7 -7L-10 7L-3.3 -7L3.3 7L10 -7L16.7 7L20 0H21" className="hf-phy5-z" /></g>`;
  const Bat = (x, y, plus) => html`<g transform=${`translate(${x} ${y}) rotate(${{ r: 0, d: 90, l: 180, u: 270 }[plus]})`}><rect x="-4" y="-4" width="8" height="8" className="hf-phy5-g" /><path d="M4 -13V13" stroke="var(--hf-red)" strokeWidth="1.8" /><path d="M-4 -7V7" stroke="var(--hf-red)" strokeWidth="4.6" /></g>`;
  const Dot = (x, y) => html`<circle cx=${x} cy=${y} r="3.6" fill="var(--ink)" />`;
  const Arw = (x, y, d) => html`<path d="M-11 0H11M5 -5L11 0L5 5" className="hf-phy5-a" transform=${`translate(${x} ${y}) rotate(${{ r: 0, d: 90, l: 180, u: 270 }[d]})`} />`;
  const tx = (x, y, s, c) => html`<text x=${x} y=${y} className=${c || ''}>${s}</text>`;
  const Wire = d => html`<path d=${d} className="hf-phy5-w" />`;
  const Flow = (d, amps, k = 20) => html`<path d=${d} className="hf-phy5-f" style=${{ animationDuration: (16 / (k * amps)).toFixed(2) + 's' }} />`;
  const Svg = ({ h, label, children }) => html`<svg className="hf-phy5-svg hf-in" viewBox=${`0 0 328 ${h}`} role="img" aria-label=${label}>${children}</svg>`;

  // one situation at a time, pick the right rule. items: { a, en, ar, w, wa }
  function Pick({ id, opts, items, ask }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id + ':k', 0), [pick, setPick] = H.K.useSlot(id, {});
    const s = items[k], p = pick[k], right = items.filter((x, j) => pick[j] === x.a).length;
    return html`<div className="hf-phy5-game hf-in">
      <div className="hf-phy5-tabs" dir="ltr" role="group" aria-label="Situations">${items.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${pick[j] == null ? '' : pick[j] === x.a ? 'ok' : 'no'} onClick=${() => setK(j)} aria-label=${'Situation ' + (j + 1)}>${j + 1}</button>`)}</div>
      <p className="hf-phy5-scn">${TT(ar ? s.ar : s.en)}</p>
      <div className="hf-phy5-pick" dir="ltr">${opts.map((f, j) => html`<button key=${j} className=${p == null ? '' : j === s.a ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p == null && setPick(Object.assign({}, pick, { [k]: j }))}>${TT(f)}</button>`)}</div>
      <p className="hf-phy5-fb">${p == null ? TT(ask[ar ? 1 : 0]) : TT(ar ? (p === s.a ? 'صح! ' : 'مش دي. الإجابة اللي بالأخضر: ') + s.wa : (p === s.a ? 'Right: ' : 'Not that one. The green one: ') + s.w)}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setK((k + 1) % items.length)}>${ar ? 'اللي بعده' : 'Next one'}</button>
        <button className="hf-btn" onClick=${() => { const n = {}; items.forEach((x, j) => { n[j] = x.a; }); setPick(n); }}>${ar ? 'ورّيني الحل' : 'Show answers'}</button>
        ${Object.keys(pick).length > 0 && html`<span className="hf-score"><bdi dir="ltr">${right} / ${items.length}</bdi></span>`}</div></div>`;
  }
  const FORMS = ["<math><mrow><mi>P</mi><mo>=</mo><mi>i</mi><mspace width=\"0.1667em\"></mspace><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><mi>V</mi></mrow></math>", "<math><mrow><mi>P</mi><mo>=</mo><msup><mi>i</mi><mn>2</mn></msup><mi>R</mi></mrow></math>", "<math><mrow><mi>P</mi><mo>=</mo><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><msup><mi>V</mi><mn>2</mn></msup><mi>/</mi><mi>R</mi></mrow></math>"];
  const POW = [
    { a: 0, en: 'A 500 W heater carries 4 A. Find the voltage.', ar: 'سخان <bdi dir="ltr">500 W</bdi> تياره <bdi dir="ltr">4 A</bdi>. هات الجهد.', w: 'P and i are given, ΔV is wanted: 500 / 4 = 125 V.', wa: 'معاك P و i وعايز الجهد: <span class="ltr">500 / 4 = 125 V</span>' },
    { a: 1, en: 'A 500 W heater carries 4 A. Find the resistance.', ar: 'نفس السخان: <bdi dir="ltr">500 W</bdi> و <bdi dir="ltr">4 A</bdi>. هات المقاومة.', w: 'P and i are given, R is wanted: 500 / 16 = 31.3 Ω.', wa: 'معاك P و i وعايز R: <span class="ltr">500 / 16 = 31.3 Ω</span>' },
    { a: 2, en: 'A toaster needs 1100 W at 110 V. Find the resistance.', ar: 'توستر <bdi dir="ltr">1100 W</bdi> على <bdi dir="ltr">110 V</bdi>. هات المقاومة.', w: 'P and ΔV are given, R is wanted: 110² / 1100 = 11.0 Ω.', wa: 'معاك P والجهد وعايز R: <span class="ltr">110² / 1100 = 11.0 Ω</span>' },
    { a: 2, en: 'A lamp has 120 Ω at 100 W. Find the voltage.', ar: 'لمبة مقاومتها <bdi dir="ltr">120 Ω</bdi> وقدرتها <bdi dir="ltr">100 W</bdi>. هات الجهد.', w: 'P and R are given, ΔV is wanted: √(100 × 120) = √12000 = 110 V.', wa: 'معاك P و R وعايز الجهد: <span class="ltr">√(100 × 120) = √12000 = 110 V</span>' },
    { a: 1, en: 'The same lamp: 120 Ω at 100 W. Find the current.', ar: 'نفس اللمبة: <bdi dir="ltr">120 Ω</bdi> و <bdi dir="ltr">100 W</bdi>. هات التيار.', w: 'P and R are given, i is wanted: √(100 / 120) = 0.91 A.', wa: 'معاك P و R وعايز التيار: <span class="ltr">√(100 / 120) = 0.91 A</span>' }
  ];

  H.chapters.phy[5] = {
    title: 'Current, Resistance, Power and EMF', kicker: 'Chapter 5', run: 'current and circuits',
    ar: { title: 'التيار والمقاومة والقدرة والـ EMF', kicker: 'الفصل 5', run: 'التيار والدواير' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 5), arL = (window.AR && window.AR.phy && window.AR.phy.lectures && window.AR.phy.lectures[5]) || {}, arQ = arL.quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      const LONG = ['b-meas', 'b-sig']; // choices too long for two columns
      // the doctors' questions (with src) and our practice questions (without)
      const ask = (id, re, src) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<div className=${LONG.includes(id) ? '' : 'hf-phy5-o'}><${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} /></div>`; };
      const mq = (id, re) => ask(id, re, true), pq = (id, re) => ask(id, re, false);
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const M = (...l) => html`<div className="hf-phy5-m hf-in">${l.map((x, i) => html`<div key=${i}>${TT(x)}</div>`)}</div>`;
      // solved steps: [english, arabic, ...lines of maths]
      const Sol = (...steps) => html`<ol className="hf-phy5-s hf-in">${steps.map(([en, ar, ...m], i) => html`<li key=${i}>${X(en, ar)}${m.map((x, j) => html`<span key=${j} className="hf-phy5-l">${TT(x)}</span>`)}</li>`)}</ol>`;
      const TB = (cols, rows) => html`<div className="hf-phy5-tb hf-in" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const two = (head, a, b, sec, title) => page(html`<${H2}>${head}</${H2}><${Box} kind="exam" title=${title}>${a}<${Gap} h=${10} />${b}</${Box}>`, sec);
      const three = (a, b, c, sec) => page(html`<div className="hf-phy5-d"><${Box} kind="exam">${a}<${Gap} h=${6} />${b}${c && html`<${Gap} h=${6} />`}${c}</${Box}></div>`, sec);
      const prac = t('Practice questions', 'أسئلة تدريب');
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('In Lecture 4 a battery filled a capacitor and then the charge just sat there. What if you give the charge a way round, back to the battery?', 'في المحاضرة الرابعة البطارية ملت المكثف والشحنة وقفت مكانها. طب لو فتحنا للشحنة طريق تلف فيه وترجع للبطارية؟')}</${Box}>
          <${P} small=${true}>${X('It keeps moving. That is a <b>current</b>, and this chapter follows it round the circuit.', 'هتفضل ماشية. ده هو <b>التيار</b>، والفصل ده ماشي وراه لفة كاملة في الدايرة.')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('A correction or a sure fact that the slides do not print.', 'علامة لتصحيح، أو معلومة أكيدة مش مكتوبة في السلايدز.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('Keep a calculator next to you.', 'خلّي الآلة الحاسبة جنبك.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">5</span><span className="t">${A ? html`الفصل الخامس<br/>التيار` : html`Chapter five<br/>Current`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Charge on the Move', 'الشحنة اتحركت')}</${H1}></div>
          <${Talk} who="bulb">${X('Someone closed the switch and I lit up. What just came through me?', 'حد قفل المفتاح وأنا نوّرت. إيه اللي عدّى فيّا ده؟')}</${Talk}>
          <${Talk} who="elec" flip=${true}>${X('Us! Billions of us. And we never stay: we only pass by.', 'إحنا! مليارات مننا. ومش بنقعد، إحنا بس بنعدّي.')}</${Talk}>
          <${P}>${X('In this chapter: <b>current</b>, <b>resistance</b>, <b>Ohm\'s law</b>, <b>power</b>, resistors in <b>series</b> and <b>parallel</b>, and what a real <b>battery</b> gives. Then Sheet 4, solved.', 'في الفصل ده: <b>التيار</b>، و <b>المقاومة</b>، و <b>قانون أوم</b>، و <b>القدرة</b>، والتوصيل <b>series</b> و <b>parallel</b>، والـ <b>battery</b> الحقيقية بتدّي كام. وبعدهم حل شيت 4.')}</${P}>
          ${S('From the book: the battery in a flashlight produces a current in the filament of the bulb when the switch is turned on.', 'من الكتاب: بطارية الكشاف بتمشّي تيار في فتيلة اللمبة أول ما تقفل المفتاح.')}`, t('What is current?', 'يعني إيه تيار؟')),

        page(html`
          <${H1}>${t('Current is a rate', 'التيار معدل')}</${H1}>
          <${Def}>${X('<b>Electric current</b> describes the <b>rate of flow of charge</b> through some region of space.', 'التيار الكهربي هو <b>معدل مرور الشحنة</b> في منطقة معينة.<span class="ltr">"the rate of flow of charge through some region of space"</span>')}</${Def}>
          ${S('Whenever there is a <b>net</b> flow of charge through a region, a current exists. How much flows depends on two things: <b>the material</b>, and <b>the potential difference</b> across it.', 'طول ما فيه <b>صافي</b> شحنات بيعدّي، يبقى فيه تيار. والكمية بتعتمد على حاجتين: <b>المادة</b>، و <b>فرق الجهد</b> على طرفيها.')}
          ${M("<math><mrow><msub><mi>I</mi><mrow><mi>a</mi><mi>v</mi></mrow></msub><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><mi>q</mi></mrow><mrow><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><mi>t</mi></mrow></mfrac></mstyle></mrow></math>", "<math><mrow><mi>i</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mi>d</mi><mi>q</mi></mrow><mrow><mi>d</mi><mi>t</mi></mrow></mfrac></mstyle></mrow></math>")}
          ${S('The first is the <b>average</b> current. If the rate changes with time, take the limit: the <b>instantaneous</b> current.', 'الأول هو <b>متوسط</b> التيار. ولو المعدل بيتغيّر مع الزمن ناخد النهاية، ويبقى التيار <b>اللحظي</b>.')}
          <${Grow} />
          <${Box} kind="watch">${S('The slide and the book print <i>I</i><sub>av</sub> on the left of the second line too. It should be the instantaneous current ‡.', 'السلايد والكتاب كاتبين رمز المتوسط في السطر التاني كمان. الصح إنه التيار اللحظي ‡.')}</${Box}>`),

        page(html`<${Fig} name="ph-current" head=${t('Charges move perpendicular to the area A', 'الشحنات ماشية عمودي على المساحة A')} />`),

        page(html`
          <${H2}>${t('One letter apart: A and A·h', 'فرق بسيط: A و A·h')}</${H2}>
          ${M("<math><mrow><mn>1</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">A</mi><mspace></mspace></mrow><mo>=</mo><mn>1</mn><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow><mi>/</mi><mrow><mi mathvariant=\"normal\">s</mi><mspace></mspace></mrow></mrow></mrow></math>", "<math><mrow><mn>1</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow><mo>=</mo><mn>1</mn><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">A</mi><mspace></mspace></mrow><mo>⋅</mo><mrow><mi mathvariant=\"normal\">s</mi><mspace></mspace></mrow></mrow></mrow></math>", "<math><mrow><mn>1</mn><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">A</mi><mspace></mspace></mrow><mo>⋅</mo><mrow><mi mathvariant=\"normal\">h</mi><mspace></mspace></mrow></mrow><mo>=</mo><mn>1</mn><mo>×</mo><mn>3600</mn><mo>=</mo><mn>3600</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow></math>")}
          ${S('The ampere is the SI unit of current: coulomb <b>per</b> second. Turn it round and a coulomb is an ampere <b>times</b> a second.', 'الأمبير هو وحدة التيار: كولوم <b>على</b> ثانية. اقلبها تلاقي الكولوم أمبير <b>في</b> ثانية.')}
          ${S('A car battery rated at 80 A·h can move:', 'بطارية عربية مكتوب عليها <bdi dir="ltr">80 A·h</bdi> تقدر تحرّك شحنة:')}
          ${M("<math><mrow><mn>80</mn><mo>×</mo><mn>3600</mn><mo>=</mo><mn>2.88</mn><mo>×</mo><msup><mn>10</mn><mn>5</mn></msup><mtext> </mtext><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow></math>")}
          <${Grow} />
          <${Box} kind="watch">${S('<b>Ampere-hour is a unit of charge</b>, not of current and not of energy. A kiloampere-hour is a unit of charge too.', 'وحدة الـ <b>ampere-hour وحدة شحنة</b>، مش تيار ولا طاقة. والـ kiloampere-hour برضه وحدة شحنة.')}</${Box}>`),

        three(mq('e-amp', /^An ampere/), mq('e-coul', /^A coulomb is/), mq('b-units', /^Current has units/)),
        three(mq('e-car', /car battery/), mq('e-kah', /kiloampere/), mq('e-2a', /steady current of 2 A/)),
        two(t('The hour trap, and the definition', 'فخ الساعة، والتعريف'), mq('e-60w', /60-watt/), mq('b-meas', /^Current is a measure/)),

        page(html`
          <${H2}>${t('Which way?', 'في أنهي اتجاه؟')}</${H2}>
          <${Talk} who="prot">${X('The rule is clear: the current goes the way <b>positive</b> charge moves.', 'القاعدة واضحة: التيار في اتجاه حركة الشحنة <b>الموجبة</b>.')}</${Talk}>
          <${Talk} who="elec" flip=${true}>${X('But in copper and aluminum you sit still. I am the one who moves, and I go the other way!', 'بس في النحاس والألومنيوم إنت واقف مكانك. أنا اللي بتحرك، وبمشي بالعكس!')}</${Talk}>
          ${S('Both are right. The direction is a <b>convention</b>. Moving charges can be positive, negative, or both. In a metal they are electrons, so the current is <b>opposite</b> to them.', 'الاتنين صح. الاتجاه <b>اتفاق</b>. الشحنات اللي بتتحرك ممكن تبقى موجبة أو سالبة أو الاتنين، وفي المعادن هي electrons، فالتيار <b>عكس</b> حركتها.')}
          <div className="hf-phy5-d"><${Box} kind="exam" title=${prac}>${pq('p-cu', /copper wire the free/)}</${Box}></div>`),

        page(html`<${Fig} name="ph-direction" head=${t('Figure 4.2, DC, AC and the minus sign', 'شكل 4.2 و DC و AC والإشارة السالبة')} />`),

        page(html`
          <${H2}>${t('DC, AC, and steady circuits', 'الـ DC والـ AC والدواير الثابتة')}</${H2}>
          ${TB('62px 1fr', A ? [['', 'المعنى'], ['DC', 'ثابت مع الزمن: خط أفقي. الكتاب بيزوّد: اتجاهه ثابت، والبطارية بتدّيه لأن فرق الجهد بين طرفيها ثابت.'], ['AC', 'بيتغيّر مع الزمن على شكل sine، وبيعكس اتجاهه.']] : [['', 'What it means'], ['DC', 'Remains constant with time: a horizontal line. The book adds: constant direction. A battery gives it, because the potential difference between its terminals is constant.'], ['AC', 'Varies sinusoidally with time (it reverses direction).']])}
          ${S('Simple circuits may contain batteries, resistors and capacitors. Some need only the <b>combining of resistors</b>: that is this lecture.', 'الدايرة البسيطة ممكن يبقى فيها بطاريات ومقاومات ومكثفات. وساعات يكفي إننا <b>نجمّع المقاومات</b>، وده شغل المحاضرة دي.')}
          ${S('More complex ones need <b>Kirchhoff\'s rules</b> (Lecture 6), based on the <b>conservation of energy</b> and the <b>conservation of electric charge</b> for isolated systems.', 'الأعقد محتاجة <b>قواعد كيرشوف</b> (المحاضرة 6)، وهي مبنية على <b>حفظ الطاقة</b> و <b>حفظ الشحنة</b> للأنظمة المعزولة.')}
          <${Grow} />
          <${Hand}>${t('Steady state: constant magnitude and direction. Most circuits here.', 'معنى steady state: المقدار والاتجاه ثابتين. ودي معظم الدواير هنا.')}</${Hand}>`),

        page(html`
          <${H2}>${t('From charge to current: differentiate', 'من الشحنة للتيار: فاضِل')}</${H2}>
          <${Box} kind="pencil" title=${t('Lecture example 1', 'مثال 1 من المحاضرة')}>${S('The total charge entering a terminal is q = 5t sin 4πt (mC). Find the current at t = 0.5 s.', 'الشحنة الكلية اللي داخلة طرف: <span class="ltr">q = 5t sin 4πt (mC)</span>هات التيار عند <bdi dir="ltr">t = 0.5 s</bdi>.')}</${Box}>
          ${Sol(['Product rule on i = dq/dt:', 'قاعدة الضرب على تفاضل الشحنة:', "<math><mrow><mi>i</mi><mo>=</mo><mn>5</mn><mrow><mspace width=\"0.1667em\"></mspace><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mn>4</mn><mi>π</mi><mi>t</mi><mo>+</mo><mn>20</mn><mi>π</mi><mi>t</mi><mrow><mspace width=\"0.1667em\"></mspace><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mn>4</mn><mi>π</mi><mi>t</mi></mrow></math>"], ['Put t = 0.5:', 'عوّض بـ <bdi dir="ltr">t = 0.5</bdi>:', "<math><mrow><mi>i</mi><mo>=</mo><mn>5</mn><mrow><mspace width=\"0.1667em\"></mspace><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mn>2</mn><mi>π</mi><mo>+</mo><mn>10</mn><mi>π</mi><mrow><mspace width=\"0.1667em\"></mspace><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mn>2</mn><mi>π</mi></mrow></math>"], ['sin 2π = 0 and cos 2π = 1:', 'الـ sin بصفر والـ cos بواحد:', "<math><mrow><mi>i</mi><mo>=</mo><mn>0</mn><mo>+</mo><mn>10</mn><mi>π</mi><mo>=</mo><mn>31.42</mn><mtext> </mtext><mpadded lspace=\"0\"><mi>mA</mi></mpadded></mrow></math>"])}
          <${Grow} />
          <${Box} kind="watch">${S('Calculator in <b>radians</b>. And the answer is in <b>mA</b> because q is in mC.', 'الآلة الحاسبة على <b>radians</b>. والإجابة بالـ <b>mA</b> لأن الشحنة بالـ mC.')}</${Box}>`),

        page(html`
          <${H2}>${t('From current to charge: integrate', 'من التيار للشحنة: كامِل')}</${H2}>
          ${M("<math><mrow><mi>d</mi><mi>q</mi><mo>=</mo><mi>i</mi><mspace width=\"0.1667em\"></mspace><mi>d</mi><mi>t</mi></mrow></math>", "<math><mrow><mi>Q</mi><mo>=</mo><msubsup><mo movablelimits=\"false\">∫</mo><msub><mi>t</mi><mn>0</mn></msub><mi>t</mi></msubsup><mi>i</mi><mspace width=\"0.1667em\"></mspace><mi>d</mi><mi>t</mi></mrow></math>")}
          <${Box} kind="pencil" title=${t('Lecture example 2', 'مثال 2 من المحاضرة')}>${S('i = (3t² − t) A. Find the charge between t = 1 s and t = 2 s.', 'التيار <bdi dir="ltr">i = (3t² − t) A</bdi>. هات الشحنة من ثانية لثانيتين.')}</${Box}>
          ${M("<math><mrow><mi>Q</mi><mo>=</mo><msubsup><mo movablelimits=\"false\">∫</mo><mn>1</mn><mn>2</mn></msubsup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>3</mn><msup><mi>t</mi><mn class=\"tml-med-pad\">2</mn></msup><mo>−</mo><mi>t</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mspace width=\"0.1667em\"></mspace><mi>d</mi><mi>t</mi></mrow></math>", "<math><mrow><mi>Q</mi><mo>=</mo><msubsup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">[</mo><msup><mi>t</mi><mn class=\"tml-med-pad\">3</mn></msup><mo>−</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><msup><mi>t</mi><mn class=\"tml-med-pad\">2</mn></msup><mn>2</mn></mfrac></mstyle><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">]</mo></mrow><mn>1</mn><mn>2</mn></msubsup></mrow></math>", "<math><mrow><mi>Q</mi><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>8</mn><mo>−</mo><mn>2</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>−</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1</mn><mo>−</mo><mn>0.5</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mn>5.5</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow></math>")}
          <${Grow} />
          <${Hand} red=${true}>${t('Q = I t only when the current is constant.', 'التيار في الزمن ينفع بس لو التيار ثابت.')}</${Hand}>`),

        page(html`<${Fig} name="ph-charge-area" head=${t('The same example as an area', 'نفس المثال كمساحة')} />`),

        page(html`<${H2}>${t('They really ask these', 'دول بييجوا فعلًا')}</${H2}><${Box} kind="exam" title=${t('From the lecture and past exams', 'من المحاضرة والامتحانات')}>${mq('l-sin', /total charge entering a terminal is given/)}<${Gap} h=${10} />${mq('e-55', /total charge entering a terminal between/)}</${Box}>`),

        page(html`
          <${H1}>${t('Resistance', 'المقاومة')}</${H1}>
          <${Def}>${X('The <b>ability to resist the flow of current</b> is known as <b>resistance</b>, symbol <b>R</b>.', 'القدرة على <b>مقاومة مرور التيار</b> اسمها <b>resistance</b> ورمزها R.<span class="ltr">"the ability to resist the flow of current"</span>')}</${Def}>
          ${S('For a material with a <b>uniform</b> cross-section A and length l (Figure 4.4):', 'لمادة مقطعها A <b>منتظم</b> وطولها l (شكل 4.4):')}
          ${M("<math><mrow><mi>R</mi><mo>=</mo><mi>ρ</mi><mspace width=\"0.1667em\"></mspace><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mi>l</mi><mi>A</mi></mfrac></mstyle></mrow></math>", "<math><mrow><mi>ρ</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mn>1</mn><mi>σ</mi></mfrac></mstyle></mrow></math>")}
          ${S('ρ is the <b>resistivity</b> of the material, in Ω·m (ohm <b>times</b> meter). σ is the <b>conductivity</b>, in (Ω·m)<sup>−1</sup>. Each is the inverse of the other.', 'الرمز ρ هو الـ <b>resistivity</b> بتاعة المادة، ووحدتها <bdi dir="ltr">Ω·m</bdi> (أوم <b>في</b> متر). والرمز σ هو الـ <b>conductivity</b> ووحدتها <bdi dir="ltr">(Ω·m)<sup>−1</sup></bdi>. وكل واحدة مقلوب التانية.')}
          <${Grow} />
          ${TB('1fr 1fr 1fr', A ? [['النوع', 'الـ resistivity', 'أمثلة'], ['موصل جيد', 'قليلة', 'copper و aluminum'], ['عازل', 'كبيرة', 'mica و paper']] : [['Kind', 'Resistivity', 'Such as'], ['Good conductor', 'low', 'copper, aluminum'], ['Insulator', 'high', 'mica, paper']])}`, t('Resistance', 'المقاومة')),

        page(html`<${Fig} name="ph-cylinder" head=${t('Stretch it, fatten it, make it glass', 'طوّلها، تخّنها، خليها زجاج')} />`),

        page(html`
          <${H2}>${t('Example 4.3: aluminum against glass', 'مثال 4.3: ألومنيوم ولا زجاج')}</${H2}>
          ${S('Two cylinders of the same size: l = 10 cm = 0.1 m and A = 2 × 10<sup>−4</sup> m². ρ is 2.82 × 10<sup>−8</sup> Ω·m for aluminum and 3 × 10<sup>10</sup> Ω·m for glass.', 'أسطوانتين نفس المقاس: <span class="ltr">l = 10 cm = 0.1 m,  A = 2 × 10<sup>−4</sup> m²</span><span class="ltr">aluminum: ρ = 2.82 × 10<sup>−8</sup> Ω·m</span><span class="ltr">glass: ρ = 3 × 10<sup>10</sup> Ω·m</span>')}
          ${Sol(['Aluminum:', 'الألومنيوم:', "<math><mrow><mi>R</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>2.82</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>8</mn></mrow></msup><mo>×</mo><mn>0.1</mn></mrow><mrow><mn>2</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>4</mn></mrow></msup></mrow></mfrac></mstyle></mrow></math>", "<math><mrow><mi>R</mi><mo>=</mo><mn>1.41</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>5</mn></mrow></msup><mtext> </mtext><mrow><mi mathvariant=\"normal\">Ω</mi><mspace></mspace></mrow></mrow></math>"], ['Glass:', 'الزجاج:', "<math><mrow><mi>R</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>3</mn><mo>×</mo><msup><mn>10</mn><mn>10</mn></msup><mo>×</mo><mn>0.1</mn></mrow><mrow><mn>2</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>4</mn></mrow></msup></mrow></mfrac></mstyle></mrow></math>", "<math><mrow><mi>R</mi><mo>=</mo><mn>1.5</mn><mo>×</mo><msup><mn>10</mn><mn>13</mn></msup><mtext> </mtext><mrow><mi mathvariant=\"normal\">Ω</mi><mspace></mspace></mrow></mrow></math>"])}
          ${S('Comment: identically shaped cylinders differ widely. The glass one is <b>18 orders of magnitude</b> greater.', 'التعليق: نفس الشكل والفرق ضخم. مقاومة الزجاج أكبر بـ <b>18 orders of magnitude</b>.')}
          <${Grow} />
          <${Hand} red=${true}>${t('Centimeters to meters first!', 'حوّل السنتيمتر لمتر الأول!')}</${Hand}>`),

        two(t('Same example, exam numbers', 'نفس المثال بأرقام الامتحان'), mq('e-al10', /length of 10cm/), mq('e-al20', /length of 20cm/)),

        page(html`
          <${Interview} title=${t('Meet Conductivity', 'حوار مع Conductivity')} sub=${t('Our interview. The facts are the lecture\'s.', 'الحوار من عندنا، والمعلومات من المحاضرة.')} lines=${A ? [
            ['إحنا', 'بيقولوا إنك إنتي والـ resistivity نفس الحاجة.'], ['هي', 'لا، أنا <b>مقلوبها</b>. لما هي تكبر أنا أصغر.'],
            ['إحنا', 'طيب إنتي مقلوب الـ resistance؟'], ['هي', 'ولا دي! أنا مقلوب الـ <b>resistivity</b>. الـ resistance بتعتمد على الطول والمساحة، وأنا بتاعة المادة نفسها.'],
            ['إحنا', 'وحدتك إيه؟'], ['هي', 'أوم في متر، والكل أس سالب واحد: <span class="ltr">(Ω·m)<sup>−1</sup></span>'], ['إحنا', 'والموصل الكويس؟'], ['هي', 'عنده resistivity قليلة، يعني أنا عنده كبيرة.']
          ] : [
            ['Us', 'People say you and resistivity are the same.'], ['Her', 'No. I am its <b>inverse</b>. When she grows, I shrink.'],
            ['Us', 'So you are 1/resistance?'], ['Her', 'Not that either! I am 1/<b>resistivity</b>. Resistance depends on the length and the area. I belong to the material.'],
            ['Us', 'Your unit?'], ['Her', 'Ohm times meter, all to the power minus one: (Ω·m)<sup>−1</sup>.'], ['Us', 'And a good conductor?'], ['Her', 'It has a low resistivity, so it has a lot of me.']
          ]} />`),

        two(t('Two False sentences they repeat', 'جملتين غلط بيتكرروا'), mq('e-csame', /Conductivity is the same/), mq('e-c1r', /Conductivity is equal/)),
        two(t('Units of the pair', 'وحدات الاتنين'), mq('b-rho', /units of resistivity/), mq('b-sig', /^Conductivity is:/)),

        page(html`
          <${H1}>${t("Ohm's law", 'قانون أوم')}</${H1}>
          <${Def}>${X('The potential difference ΔV across a resistor is <b>directly proportional</b> to the current i flowing through the resistor.', 'فرق الجهد على المقاومة <b>بيتناسب طرديًا</b> مع التيار اللي ماشي فيها.<span class="ltr">"directly proportional to the current i flowing through the resistor"</span>')}</${Def}>
          ${M("<math><mrow><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><mi>V</mi><mo>∝</mo><mi>i</mi></mrow></math>", "<math><mrow><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><mi>V</mi><mo>=</mo><mi>i</mi><mi>R</mi></mrow></math>", "<math><mrow><mn>1</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">Ω</mi><mspace></mspace></mrow><mo>=</mo><mn>1</mn><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">V</mi><mspace></mspace></mrow><mi>/</mi><mrow><mi mathvariant=\"normal\">A</mi><mspace></mspace></mrow></mrow></mrow></math>")}
          ${S('To <b>measure</b> R between two points of a conductor: apply a potential difference between them, measure the current that results, and divide: R = ΔV / i.', 'عشان <b>تقيس</b> المقاومة بين نقطتين: حط فرق جهد بينهم، وقيس التيار اللي طلع، واقسم: <span class="ltr">R = ΔV / i</span>')}
          <${Box} kind="pencil" title=${t('Lecture example', 'مثال المحاضرة')}>${S('An electric iron has 2 A at 120 V. So R = 120 / 2 = <b>60 Ω</b>.<br>Bank Q69: 3.0 Ω on a 9.0-V battery carries 9.0 / 3.0 = <b>3.0 A</b>.', 'مكواة بتسحب <bdi dir="ltr">2 A</bdi> على <bdi dir="ltr">120 V</bdi>. يبقى: <span class="ltr">R = 120 / 2 = 60 Ω</span>وفي البنك س69: مقاومة <bdi dir="ltr">3.0 Ω</bdi> على <bdi dir="ltr">9.0 V</bdi> تيارها <bdi dir="ltr">3.0 A</bdi>.')}</${Box}>`, t("Ohm's law", 'قانون أوم')),

        page(html`<${Fig} name="ph-ohm" head=${t('The law as a straight line', 'القانون كخط مستقيم')} />`),

        two(t('One word changes the answer', 'كلمة واحدة بتقلب الإجابة'), mq('e-dir', /directly proportional/), mq('e-inv', /inversely proportional/)),

        page(html`<${H2}>${t('Multiply, or read the slope', 'اضرب، أو اقرا الميل')}</${H2}><${Box} kind="exam">${mq('e-lamp', /60-ohm lamp/)}</${Box}><${Box} kind="exam" title=${prac}>${pq('p-slope', /graph of I/)}</${Box}>`),

        page(html`<${Fig} name="ph-sign" head=${t('Walk across the resistor', 'امشي على المقاومة')} />`),

        page(html`
          <${H2}>${t('Plus or minus?', 'موجب ولا سالب؟')}</${H2}>
          ${TB('1fr 92px', A ? [['التيار ماشي', 'اكتب'], ['من جهد عالي لواطي (في اتجاه الـ voltage <b>drop</b>)', '<bdi dir="ltr">ΔV = −iR</bdi>'], ['من جهد واطي لعالي (في اتجاه الـ voltage <b>rise</b>)', '<bdi dir="ltr">ΔV = +iR</bdi>']] : [['The current flows', 'Write'], ['from a higher to a lower potential (direction of voltage <b>drop</b>)', 'ΔV = −iR'], ['from a lower to a higher potential (direction of voltage <b>rise</b>)', 'ΔV = +iR']])}
          ${S('How to use it: the real current in a resistor always goes from high to low. So the sign depends on the way <b>you</b> cross it: with the current −iR, against it +iR ‡. You need this for Kirchhoff in Lecture 6.', 'الاستخدام: التيار الحقيقي جوه المقاومة دايمًا نازل من العالي للواطي. فالإشارة على حسب <b>إنت</b> بتعدّيها إزاي: مع التيار سالب، وعكسه موجب ‡. هتحتاج ده في كيرشوف في المحاضرة 6.')}
          <${Box} kind="pencil" title=${t('Your turn (ours)', 'دورك (من عندنا)')}>${S('You cross a 5.0 Ω resistor <b>with</b> its 2.0 A current. What do you write?', 'عدّيت مقاومة <bdi dir="ltr">5.0 Ω</bdi> <b>مع</b> تيارها <bdi dir="ltr">2.0 A</bdi>. تكتب إيه؟')}
            <${Reveal} id="sg"><${Hand}>${t('ΔV = −2.0 × 5.0 = −10 V. Against it: +10 V.', html`<bdi dir="ltr">−2.0 × 5.0 = −10 V</bdi> ولو عكسه <bdi dir="ltr">+10 V</bdi>`)}</${Hand}></${Reveal}></${Box}>`),

        page(html`
          <${H1}>${t('Power', 'القدرة')}</${H1}>
          <${Def}>${X('<b>Electric power</b> is the <b>rate at which electrical energy is used</b> (or supplied to a circuit element).', 'القدرة هي <b>معدل استخدام الطاقة الكهربية</b> (أو معدل وصولها لعنصر في الدايرة).<span class="ltr">"the rate at which electrical energy is used"</span>')}</${Def}>
          ${M("<math><mrow><mi>P</mi><mo>=</mo><mi>i</mi><mspace width=\"0.1667em\"></mspace><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><mi>V</mi></mrow></math>", "<math><mrow><mi>P</mi><mo>=</mo><msup><mi>i</mi><mn>2</mn></msup><mi>R</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><msup><mi>V</mi><mn>2</mn></msup></mrow><mi>R</mi></mfrac></mstyle></mrow></math>")}
          ${S('The second line comes from putting ΔV = iR, so it is <b>for a resistor</b>. Unit: the <b>watt</b>, 1 W = 1 J/s.', 'السطر التاني جه من التعويض بقانون أوم، فهو <b>للمقاومة</b>. والوحدة هي الـ <b>watt</b>: <span class="ltr">1 W = 1 J/s</span>')}
          ${S('Where the energy goes: <b>chemical</b> energy in the battery → <b>kinetic</b> energy of the electrons → <b>internal</b> energy in the conductor, so its temperature rises.', 'الطاقة بتروح فين: طاقة <b>كيميائية</b> في البطارية، بعدها طاقة <b>حركة</b> للـ electrons، بعدها طاقة <b>داخلية</b> في الموصل، فحرارته بتزيد.')}
          <${Grow} />
          <${Box} kind="watch">${S('Watt·second and kilowatt·hour are units of <b>energy</b>, not power.', 'وحدات watt·second و kilowatt·hour وحدات <b>طاقة</b>، مش قدرة.')}</${Box}>`, t('Power', 'القدرة')),

        page(html`
          <${H2}>${t('Which form? Look at what you were given', 'أنهي شكل؟ بص على المعطيات')}</${H2}>
          <${Pick} id="pw" opts=${FORMS} items=${POW} ask=${['Pick the form that has exactly what is given and what is wanted.', 'اختار الشكل اللي فيه المعطى والمطلوب بس.']} />
          <${Grow} />
          <${Hand}>${t('All five are from the doctors\' question bank.', 'الخمسة من بنك أسئلة الدكاترة.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Example 4.4: the heater', 'مثال 4.4: السخان')}</${H2}>
          ${S('120 V is applied to a Nichrome wire of total resistance 8 Ω. Find the current and the power rating.', 'سلك Nichrome مقاومته <bdi dir="ltr">8 Ω</bdi> وعليه <bdi dir="ltr">120 V</bdi>. هات التيار والقدرة.')}
          ${M("<math><mrow><mi>i</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mn>120</mn><mn>8</mn></mfrac></mstyle><mo>=</mo><mn>15</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">A</mi><mspace></mspace></mrow></mrow></math>", "<math><mrow><mi>P</mi><mo>=</mo><msup><mi>i</mi><mn>2</mn></msup><mi>R</mi><mo>=</mo><msup><mn>15</mn><mn>2</mn></msup><mo>×</mo><mn>8</mn><mo>=</mo><mn>1.8</mn><mo>×</mo><msup><mn>10</mn><mn>3</mn></msup><mtext> </mtext><mrow><mi mathvariant=\"normal\">W</mi><mspace></mspace></mrow></mrow></math>")}
          ${S('Check with the other form: 15 × 120 = 1800 W.', 'راجع بالشكل التاني: <span class="ltr">15 × 120 = 1800 W</span>')}
          <${Box} kind="pencil">${S('A 60-watt bulb carries 0.5 A. What charge passes in one hour, and what do you do with the 60 W?', 'لمبة <bdi dir="ltr">60 W</bdi> تيارها <bdi dir="ltr">0.5 A</bdi>. الشحنة في ساعة كام؟ والـ 60 دي هتعمل بيها إيه؟')}
            <${Reveal} id="bulb"><${Hand}>${t('0.5 × 3600 = 1800 C. The 60 W is not needed!', html`<bdi dir="ltr">0.5 × 3600 = 1800 C</bdi> والـ 60 زيادة للتمويه!`)}</${Hand}></${Reveal}></${Box}>`),

        three(mq('e-rate', /rate at which electrical energy/), mq('e-500', /500 W heater/), mq('e-600', /600-W heater/)),
        three(mq('e-lv', /applied voltage if a lamp/), mq('e-li', /what current does it carry/), mq('b-toast', /toaster/)),
        two(t('A battery and a heater', 'بطارية وسخان'), mq('b-27', /two ends of a 3\.0/), mq('b-heat', /electric heater is constructed/)),

        page(html`
          <${H1}>${t('Series: one path', 'الـ series: طريق واحد')}</${H1}>
          <${Svg} h=${140} label="Figure 4.5: battery at the bottom, the current goes up to a, through R1 to b, through R2 to c, and back">
            ${Wire('M40 116V40H288V116Z')}${Flow('M160 116H40V40H288V116H170', 1.6)}${Res(110, 40)}${Res(220, 40)}${tx(110, 25, 'R₁', 'm')}${tx(220, 25, 'R₂', 'm')}
            ${Dot(40, 40)}${Dot(165, 40)}${Dot(288, 40)}${tx(34, 28, 'a', 'i')}${tx(161, 28, 'b', 'i')}${tx(286, 28, 'c', 'i')}${Bat(165, 116, 'l')}${tx(142, 137, '+', 'r')}${tx(176, 137, 'ΔV')}${Arw(22, 82, 'u')}${tx(4, 86, 'I', 'k i')}${Arw(306, 82, 'd')}${tx(316, 86, 'I', 'k i')}</${Svg}>
          ${S('Resistors connected <b>end-to-end</b> (Figure 4.5).', 'مقاومات متوصلة <b>ورا بعض</b> (شكل 4.5).<span class="ltr">"end-to-end"</span>')}
          ${M("<math><mrow><mi>i</mi><mo>=</mo><msub><mi>i</mi><mn>1</mn></msub><mo>=</mo><msub><mi>i</mi><mn>2</mn></msub></mrow></math>", "<math><mrow><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><mi>V</mi><mo>=</mo><msub><mi>V</mi><mn>1</mn></msub><mo>+</mo><msub><mi>V</mi><mn>2</mn></msub><mo>=</mo><mi>i</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msub><mi>R</mi><mn>1</mn></msub><mo>+</mo><msub><mi>R</mi><mn>2</mn></msub><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>", "<math><mrow><msub><mi>R</mi><mrow><mi>e</mi><mi>q</mi></mrow></msub><mo>=</mo><msub><mi>R</mi><mn>1</mn></msub><mo>+</mo><msub><mi>R</mi><mn>2</mn></msub><mo>+</mo><msub><mi>R</mi><mn>3</mn></msub><mo>+</mo><mi>⋯</mi></mrow></math>")}
          ${S('Same <b>current</b>: the charge that passes through one must pass through the others in the same time. The <b>voltage</b> divides: conservation of energy.', 'التيار <b>واحد</b>: الشحنة اللي عدّت في واحدة لازم تعدّي في الباقي في نفس الوقت. و <b>الجهد</b> بيتقسم: حفظ الطاقة.')}`, t('Series', 'الـ series')),

        page(html`
          <${H2}>${t('What series does to you', 'الـ series بيعمل إيه')}</${H2}>
          <${UL} items=${A ? ['المقاومة المكافئة <b>أكبر من أي واحدة</b> فيهم، وبتعمل نفس تأثير المجموعة على الدايرة.', 'لو <b>زوّدت</b> مقاومة: المكافئة تزيد و <b>التيار يقل</b>.', 'المقاومة الأكبر بتاخد الجهد الأكبر: <span class="ltr">R₁ = 2R₂ → V₁ = 2V₂</span>', 'لو جهاز واحد عمل <b>open circuit</b>، <b>كل</b> الأجهزة بتقف.'] : ['R<sub>eq</sub> is <b>greater than any individual resistance</b>. It has the same effect on the circuit as the original combination.', '<b>Add</b> a resistor: R<sub>eq</sub> increases and the <b>current decreases</b>.', 'The larger resistor takes the larger voltage: if R₁ = 2R₂ then V₁ = 2V₂.', 'If one device creates an <b>open circuit, all devices are inoperative</b>.']} />
          <${Talk} who="bulb">${X('My neighbour burned out, and now I am dark too. We are in series, right?', 'جاري اتحرق وأنا كمان طفيت. إحنا series صح؟')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('Right. One path, one break, no current anywhere.', 'أيوه. طريق واحد، اتقطع في حتة، فمفيش تيار في أي حتة.')}</${Talk}>
          <${Grow} />
          <${Hand}>${t('Three 8.0 Ω in series: 24.0 Ω. Just add.', 'تلات مقاومات 8 أوم series: المجموع 24.0 أوم.')}</${Hand}>`),

        page(html`
          <${H1}>${t('Parallel: a fork at junction a', 'الـ parallel: مفترق عند a')}</${H1}>
          <${Svg} h=${166} label="Figure 4.6: the current I reaches a and splits, I1 through R1 on top and I2 through R2, and they join at b">
            ${Wire('M50 142V26H278V142ZM50 84H278')}${Flow('M160 142H50V84', 2.4)}${Flow('M50 84V26H278V84', 1)}${Flow('M50 84H278', 1.4)}${Flow('M278 84V142H170', 2.4)}${Res(164, 26)}${Res(164, 84)}${tx(196, 18, 'R₁', 'm')}${tx(196, 76, 'R₂', 'm')}
            ${Dot(50, 84)}${Dot(278, 84)}${tx(58, 102, 'a', 'i')}${tx(262, 102, 'b', 'i')}${Bat(165, 142, 'l')}${tx(142, 163, '+', 'r')}${tx(176, 163, 'ΔV')}${Arw(34, 56, 'u')}${tx(8, 61, 'I₁', 'k')}${Arw(34, 114, 'u')}${tx(12, 119, 'I', 'k i')}${Arw(92, 68, 'r')}${tx(110, 72, 'I₂', 'k')}</${Svg}>
          ${S('Both resistors have both ends at the <b>same two points</b> a and b (Figure 4.6). A <b>junction</b> is any point in a circuit where a current can split.', 'المقاومتين أطرافهم على <b>نفس النقطتين</b> a و b (شكل 4.6). والـ <b>junction</b> هي أي نقطة في الدايرة التيار ممكن يتقسم عندها.')}
          ${M("<math><mrow><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><msub><mi>V</mi><mn>1</mn></msub><mo>=</mo><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><msub><mi>V</mi><mn>2</mn></msub><mo>=</mo><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><mi>V</mi></mrow></math>", "<math><mrow><mi>i</mi><mo>=</mo><msub><mi>i</mi><mn>1</mn></msub><mo>+</mo><msub><mi>i</mi><mn>2</mn></msub></mrow></math>")}
          ${S('Same <b>voltage</b>. The <b>current</b> divides: charge is conserved, so what enters a must leave it.', 'الجهد <b>واحد</b>. و <b>التيار</b> بيتقسم: الشحنة محفوظة، فاللي داخل a لازم يخرج منها.')}`, t('Parallel', 'الـ parallel')),

        page(html`
          <${H2}>${t('Where 1/R comes from', 'المقلوب جه منين')}</${H2}>
          ${M("<math><mrow><mi>i</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><mi>V</mi></mrow><msub><mi>R</mi><mn>1</mn></msub></mfrac></mstyle><mo>+</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><mi>V</mi></mrow><msub><mi>R</mi><mn>2</mn></msub></mfrac></mstyle><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><mi>V</mi></mrow><msub><mi>R</mi><mrow><mi>e</mi><mi>q</mi></mrow></msub></mfrac></mstyle></mrow></math>")}
          ${S('Divide by ΔV:', 'اقسم على الجهد:')}
          ${M("<math><mrow><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mn>1</mn><msub><mi>R</mi><mrow><mi>e</mi><mi>q</mi></mrow></msub></mfrac></mstyle><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mn>1</mn><msub><mi>R</mi><mn>1</mn></msub></mfrac></mstyle><mo>+</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mn>1</mn><msub><mi>R</mi><mn>2</mn></msub></mfrac></mstyle><mo>+</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mn>1</mn><msub><mi>R</mi><mn>3</mn></msub></mfrac></mstyle><mo>+</mo><mi>⋯</mi></mrow></math>")}
          ${S('For <b>two resistors only</b>:', 'لو <b>مقاومتين بس</b>:')}
          ${M("<math><mrow><msub><mi>R</mi><mrow><mi>e</mi><mi>q</mi></mrow></msub><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><msub><mi>R</mi><mn>1</mn></msub><msub><mi>R</mi><mn>2</mn></msub></mrow><mrow><msub><mi>R</mi><mn>1</mn></msub><mo>+</mo><msub><mi>R</mi><mn>2</mn></msub></mrow></mfrac></mstyle></mrow></math>")}
          ${S('R<sub>eq</sub> is <b>always less than the smallest</b> resistance in the group. For n equal resistors it is R/n ‡.', 'المكافئة <b>دايمًا أصغر من أصغر مقاومة</b>. ولو n مقاومات متساوية، اقسم الواحدة على n ‡.')}
          <${Grow} />
          <${Box} kind="watch">${S('You added the inverses? Then <b>flip</b> the result. For three 8.0 Ω: 3/8 = 0.38 is not the answer, 8/3 = <b>2.7 Ω</b> is.', 'جمعت المقلوبات؟ يبقى <b>اقلب</b> الناتج في الآخر. لتلات مقاومات 8 أوم: الـ <bdi dir="ltr">3/8 = 0.38</bdi> مش الإجابة. الصح <bdi dir="ltr">8/3 = 2.7 Ω</bdi>.')}</${Box}>`),

        page(html`<${Fig} name="ph-add-resistor" head=${t('Add a resistor and watch the current', 'زوّد مقاومة وراقب التيار')} />`),

        page(html`
          <${Fireside} sub=${t('Tonight: Series and Parallel (our chat)', 'الليلة: Series و Parallel (حوار من عندنا)')} />
          <${Chat} names=${['Series', 'Parallel']} lines=${A ? [
            [0, 'عندي كله بيتعامل زي بعض: نفس <b>التيار</b> للكل.'], [1, 'وعندي نفس <b>الجهد</b> للكل. كل واحد ياخد التيار اللي يناسبه.'],
            [0, 'أنا بجمع المقاومات وخلاص.'], [1, 'وأنا بجمع <b>المقلوبات</b>، وبقلب في الآخر.'],
            [0, 'كل ما تزوّدني، التيار <b>يقل</b>.'], [1, 'وأنا كل ما تزوّدني، التيار الكلي <b>يزيد</b>.'],
            [0, 'المكافئة عندي أكبر من الكل.'], [1, 'وعندي أصغر من أصغر واحدة.'],
            [0, 'المقاومة الكبيرة عندي بتاخد جهد أكبر.'], [1, 'وعندي بتاخد تيار <b>أقل</b>: <span class="ltr">R₁ = 2R₂ → I₁ = ½ I₂</span>']
          ] : [
            [0, 'I treat everyone the same: one <b>current</b> for all.'], [1, 'I give everyone the same <b>voltage</b>. Each takes the current that suits it.'],
            [0, 'I just add the resistances.'], [1, 'I add the <b>inverses</b>, then flip.'],
            [0, 'Add more to me and the current <b>decreases</b>.'], [1, 'Add more to me and the total current <b>increases</b>.'],
            [0, 'My R<sub>eq</sub> is greater than any of them.'], [1, 'Mine is less than the smallest.'],
            [0, 'The bigger resistor takes more voltage.'], [1, 'In me it takes <b>less</b> current: if R₁ = 2R₂ then I₁ = ½ I₂.']
          ]} />`),

        page(html`
          <${Box} kind="pencil" title=${t('Series or parallel?', 'الـ series ولا parallel؟')}>
            ${S('<b>S</b> = series, <b>P</b> = parallel.', 'اختار <b>S</b> لو series، أو <b>P</b> لو parallel.')}
            <${Sort} id="sp" bins=${[['S', 'Series'], ['P', 'Parallel']]} items=${A ? [
              ['التيار واحد في الكل', 0], ['الجهد واحد على الكل', 1], ['المكافئة أصغر من أصغر مقاومة', 1], ['متوصلين ورا بعض', 0], ['مقاومة زيادة تقلل التيار', 0], ['التيار بيتقسم عند junction', 1], ['جهاز اتقطع، الكل وقف', 0], ['الجهد بيتقسم', 0]
            ] : [
              ['The current is the same in all', 0], ['The voltage is the same on all', 1], ['R<sub>eq</sub> is less than the smallest', 1], ['Connected end-to-end', 0], ['One more resistor: less current', 0], ['The current splits at a junction', 1], ['One open circuit stops them all', 0], ['The voltage divides', 0]
            ]} /></${Box}>`),

        three(mq('e-addp', /resistors to a parallel/), mq('e-adds', /to a series circuit/), mq('b-888', /^Three 8\.0/)),
        three(mq('e-2s', /twice[\s\S]*in series/), mq('e-2p', /twice[\s\S]*in parallel/)),
        three(mq('e-248', /2\.0, 4\.0 and 8\.0/), mq('e-4p', /^Four 20[\s\S]*in parallel/)),

        page(html`
          <${Box} kind="watch">${S('Same circuit, another question: the current <b>in the device</b> is the <b>total</b>, 20/5 = <b>4.0 A</b>. The current <b>in any one resistor</b> is 20/20 = <b>1.0 A</b>. Read which one they want.', 'نفس الدايرة وسؤال تاني: تيار الـ <b>device</b> هو <b>الكلي</b>: <span class="ltr">20 / 5 = 4.0 A</span>لكن تيار <b>أي مقاومة</b> لوحدها: <span class="ltr">20 / 20 = 1.0 A</span>اقرا السؤال عايز أنهي.')}</${Box}>
          <${Box} kind="exam">${mq('b-3ohm', /total resistance of 3\.0/)}</${Box}>
          ${S('Method: 3.0 is <b>less</b> than 12, so it must be parallel. Then 1/R = 1/3 − 1/12 = 1/4.', 'الطريقة: الـ 3 <b>أقل</b> من الـ 12 يبقى أكيد parallel. وبعدها: <span class="ltr">1/R = 1/3 − 1/12 = 1/4</span>')}`),

        page(html`<${Fig} name="ph-reduce" head=${t('Example 4.5: shrink the circuit step by step', 'مثال 4.5: صغّر الدايرة خطوة خطوة')} />`, t('Worked circuits', 'دواير محلولة')),

        page(html`<${H2}>${t('Now you reduce', 'دورك تبسّط')}</${H2}><${Box} kind="exam">${mq('b-4s', /^Four 20[\s\S]*in series/)}</${Box}><${Box} kind="exam" title=${prac}>${pq('p-1015', /10 Ω and 15/)}</${Box}>`),

        page(html`<${Fig} name="ph-three-parallel" head=${t('Example 4.6: three in parallel', 'مثال 4.6: تلاتة parallel')} />`),

        page(html`
          <${H2}>${t('Example 4.6 on paper', 'مثال 4.6 على الورق')}</${H2}>
          ${Sol(['Each resistor has the full 18.0 V:', 'كل مقاومة عليها الـ <bdi dir="ltr">18.0 V</bdi> كلها:', "<math><mrow><msub><mi>I</mi><mn>1</mn></msub><mo>=</mo><mn>18.0</mn><mi>/</mi><mn>3.00</mn><mo>=</mo><mn>6.00</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">A</mi><mspace></mspace></mrow></mrow></math>", "<math><mrow><msub><mi>I</mi><mn>2</mn></msub><mo>=</mo><mn>18.0</mn><mi>/</mi><mn>6.00</mn><mo>=</mo><mn>3.00</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">A</mi><mspace></mspace></mrow></mrow></math>", "<math><mrow><msub><mi>I</mi><mn>3</mn></msub><mo>=</mo><mn>18.0</mn><mi>/</mi><mn>9.00</mn><mo>=</mo><mn>2.00</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">A</mi><mspace></mspace></mrow></mrow></math>"],
            ['Power, with P = I²R:', 'القدرة بالشكل <bdi dir="ltr">P = I²R</bdi>:', "<math><mrow><msub><mi>P</mi><mn>1</mn></msub><mo>=</mo><msup><mn>6.00</mn><mn>2</mn></msup><mo>×</mo><mn>3.00</mn><mo>=</mo><mn>108</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">W</mi><mspace></mspace></mrow></mrow></math>", "<math><mrow><msub><mi>P</mi><mn>2</mn></msub><mo>=</mo><msup><mn>3.00</mn><mn>2</mn></msup><mo>×</mo><mn>6.00</mn><mo>=</mo><mn>54.0</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">W</mi><mspace></mspace></mrow></mrow></math>", "<math><mrow><msub><mi>P</mi><mn>3</mn></msub><mo>=</mo><msup><mn>2.00</mn><mn>2</mn></msup><mo>×</mo><mn>9.00</mn><mo>=</mo><mn>36.0</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">W</mi><mspace></mspace></mrow></mrow></math>"],
            ['Total 198 W. Check: 18.0 × 11.0 = 198 W.', 'المجموع <bdi dir="ltr">198 W</bdi>. وللمراجعة: <span class="ltr">18.0 × 11.0 = 198 W</span>'],
            ['Equivalent resistance:', 'المقاومة المكافئة:', "<math><mrow><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mn>1</mn><msub><mi>R</mi><mrow><mi>e</mi><mi>q</mi></mrow></msub></mfrac></mstyle><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mn>1</mn><mn>3</mn></mfrac></mstyle><mo>+</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mn>1</mn><mn>6</mn></mfrac></mstyle><mo>+</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mn>1</mn><mn>9</mn></mfrac></mstyle><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mn>11</mn><mn>18</mn></mfrac></mstyle></mrow></math>", "<math><mrow><msub><mi>R</mi><mrow><mi>e</mi><mi>q</mi></mrow></msub><mo>=</mo><mn>18.0</mn><mi>/</mi><mn>11.0</mn><mo>=</mo><mn>1.64</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">Ω</mi><mspace></mspace></mrow></mrow></math>"])}
          <${Grow} />
          <${Hand}>${t('In parallel the smallest resistor gets the most power.', 'في الـ parallel أصغر مقاومة بتاخد أكبر power.')}</${Hand}>`),

        page(html`
          <${H1}>${t('What does a battery really give?', 'البطارية بتدّي إيه فعلًا؟')}</${H1}>
          <${Def}>${X('The <b>emf ε</b> of a battery is the <b>maximum possible voltage that the battery can provide between its terminals</b>.', 'الـ <b>emf</b> ورمزها ε هي <b>أقصى جهد ممكن البطارية تدّيه بين طرفيها</b>.<span class="ltr">"the maximum possible voltage that the battery can provide between its terminals"</span>')}</${Def}>
          <${UL} items=${A ? ['الـ emf <b>بتدّي طاقة ومش بتأثر بقوة</b>، رغم إن اسمها electromotive force.', 'البطارية عادةً هي مصدر الطاقة في الدايرة، وطرفها الموجب جهده أعلى من السالب.', 'البطارية الحقيقية جواها <b>internal resistance r</b>، فالجهد على طرفيها وهي شغالة أقل من الـ emf.', 'المقاومة اللي بره اسمها <b>load R</b>: أي جهاز كهربي. البطارية هي اللي بتدّيه الطاقة.'] : ['The emf <b>supplies energy; it does not apply a force</b>, in spite of its name (electromotive force).', 'The battery is normally the source of energy in the circuit. Its + terminal is at a higher potential than its − terminal.', 'A real battery has an <b>internal resistance r</b>, so its terminal voltage under load is less than the emf.', 'The external resistor is the <b>load R</b>: any electrical device. The battery supplies the energy to operate it.']} />
          <${Grow} />
          <${Hand}>${t('We consider the wires to have no resistance.', 'الأسلاك بنعتبرها من غير مقاومة.')}</${Hand}>`, t('EMF', 'الـ EMF')),

        page(html`<${Fig} name="ph-emf" head=${t('Figure 4.3: walk round and read the volts', 'شكل 4.3: لفّ واقرا الـ volts')} />`),

        page(html`
          <${H2}>${t('The three lines to know', 'التلات سطور المهمين')}</${H2}>
          ${M("<math><mrow><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><mi>V</mi><mo>=</mo><mi>ε</mi><mo>−</mo><mi>I</mi><mi>r</mi><mo>=</mo><mi>I</mi><mi>R</mi></mrow></math>", "<math><mrow><mi>ε</mi><mo>=</mo><mi>I</mi><mi>R</mi><mo>+</mo><mi>I</mi><mi>r</mi></mrow></math>", "<math><mrow><mi>I</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mi>ε</mi><mrow><mi>R</mi><mo>+</mo><mi>r</mi></mrow></mfrac></mstyle></mrow></math>")}
          ${S('<b>When is the terminal voltage equal to the emf?</b> When r = 0, or when there is <b>no current</b>. So the emf is the <b>open-circuit voltage</b>, the voltage labeled on the battery.', '<b>إمتى الـ terminal voltage يساوي الـ emf؟</b> لو r بصفر، أو لو <b>مفيش تيار</b>. عشان كده الـ emf هي الـ <b>open-circuit voltage</b>، الرقم المكتوب على البطارية.')}
          ${S('<b>Power:</b> multiply the second line by I.', 'القدرة: اضرب السطر التاني في التيار.')}
          ${M("<math><mrow><mi>P</mi><mo>=</mo><mi>I</mi><mi>ε</mi><mo>=</mo><msup><mi>I</mi><mn class=\"tml-med-pad\">2</mn></msup><mi>R</mi><mo>+</mo><msup><mi>I</mi><mn class=\"tml-med-pad\">2</mn></msup><mi>r</mi></mrow></math>")}
          ${S('I²R goes to the load, I²r is lost inside the battery.', 'الجزء الأول بيروح للـ load، والتاني بيضيع جوه البطارية.')}
          <${Grow} />
          <${Box} kind="watch">${S('Two misprints in the book ‡: page 84 prints ε − IR once (it must be the <b>small r</b>), and P = IΔV = Iε is exact only if r = 0. IΔV is the part that reaches the load.', 'غلطتين طباعة في الكتاب ‡. صفحة 84 كاتبة R الكبيرة مرة، والصح <b>r الصغيرة</b>. والمساواة <bdi dir="ltr">IΔV = Iε</bdi> صح بس لو r بصفر، لأن <bdi dir="ltr">IΔV</bdi> هي الجزء اللي بيوصل للـ load.')}</${Box}>`),

        page(html`
          <${Interview} title=${t('A battery speaks', 'البطارية بتتكلم')} sub=${t('Our interview. The facts are the lecture\'s.', 'الحوار من عندنا، والمعلومات من المحاضرة.')} lines=${A ? [
            ['إحنا', 'إنتي بتدّي تيار ثابت، صح؟'], ['هي', 'لا! أنا بدّي <b>emf ثابت</b>. التيار بيعتمد على المقاومة اللي وصّلتوها.'],
            ['إحنا', 'يبقى على الأقل الـ terminal voltage ثابت؟'], ['هي', 'برضه لا. كل ما التيار يزيد، بيضيع جوايا أكتر: <span class="ltr">I r</span>'],
            ['إحنا', 'طب لو مش متوصل بيكي حاجة؟'], ['هي', 'ساعتها مفيش تيار، فالقراية هي الـ <b>emf</b> بالظبط.'],
            ['إحنا', 'واسمك فيه كلمة force...'], ['هي', 'اسم قديم. أنا بدّي طاقة، مش قوة.']
          ] : [
            ['Us', 'So you supply a constant current?'], ['Her', 'No! I supply a <b>constant emf</b>. The current depends on the resistance you connect to me.'],
            ['Us', 'Then at least a constant terminal voltage?'], ['Her', 'No again. The more current I give, the more I lose inside: Ir.'],
            ['Us', 'And with nothing connected?'], ['Her', 'Then there is no current, and you read exactly my <b>emf</b>.'],
            ['Us', 'Your name has the word force in it...'], ['Her', 'Just a name. I supply energy, I do not apply a force.']
          ]} />
          <${Grow} />
          <${Hand} red=${true}>${t('Constant emf. Not constant current, not constant terminal voltage.', 'الثابت هو الـ emf بس. لا التيار ولا الـ terminal voltage.')}</${Hand}>`),

        page(html`<${H2}>${t('Battery questions', 'أسئلة البطارية')}</${H2}><${Box} kind="exam">${mq('e-emf', /maximum possible voltage/)}</${Box}><${Box} kind="exam" title=${prac}>${pq('p-9v', /reads 9\.0 V/)}</${Box}>`),

        page(html`
          <${H2}>${t('Examples 4.1 and 4.2: which one were you given?', 'مثال 4.1 و 4.2: معاك أنهي جهد؟')}</${H2}>
          <${P} small=${true}>${X('<b>4.1</b> ε = 12.0 V, r = 0.05 Ω, R = 3.00 Ω. The <b>emf</b> is given, so divide by R + r:', '<b>مثال 4.1</b> معاك الـ <b>emf</b>، فاقسم على المقاومتين مع بعض: <span class="ltr">ε = 12.0 V, r = 0.05 Ω, R = 3.00 Ω</span>')}</${P}>
          ${M("<math><mrow><mi>I</mi><mo>=</mo><mn>12.0</mn><mi>/</mi><mn>3.05</mn><mo>=</mo><mn>3.93</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">A</mi><mspace></mspace></mrow></mrow></math>", "<span class=\"mw\"><math><mrow><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><mi>V</mi></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>12.0</mn><mo>−</mo><mn>3.93</mn><mo>×</mo><mn>0.05</mn></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>11.8</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">V</mi><mspace></mspace></mrow></mrow></math></span>")}
          ${S('Check on the load: 3.93 × 3.00 = 11.8 V.', 'راجع على الـ load: <span class="ltr">3.93 × 3.00 = 11.8 V</span>')}
          <${P} small=${true}>${X('<b>4.2</b> R = 5.60 Ω, r = 0.20 Ω, terminal voltage 10.0 V. The <b>terminal voltage</b> is given, so divide by R only:', '<b>مثال 4.2</b> معاك الـ <b>terminal voltage</b>، فاقسم على R بس: <span class="ltr">ΔV = 10.0 V, R = 5.60 Ω, r = 0.20 Ω</span>')}</${P}>
          ${M("<math><mrow><mi>I</mi><mo>=</mo><mn>10.0</mn><mi>/</mi><mn>5.60</mn><mo>=</mo><mn>1.79</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">A</mi><mspace></mspace></mrow></mrow></math>", "<math><mrow><mi>ε</mi><mo>=</mo><mn>10.0</mn><mo>+</mo><mn>1.79</mn><mo>×</mo><mn>0.20</mn><mo>=</mo><mn>10.4</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">V</mi><mspace></mspace></mrow></mrow></math>")}
          <${Grow} />
          <${Hand} red=${true}>${t('The emf is the larger one when the battery delivers current.', 'طول ما البطارية بتدّي تيار، الـ emf هي الأكبر.')}</${Hand}>`),

        page(html`
          <${H1}>${t('Sheet 4, solved', 'شيت 4 محلول')}</${H1}>
          <${P} small=${true}>${X('<b>Q1.</b> A lightbulb has 240 Ω with 120 V across it. Current?', '<b>س1.</b> لمبة مقاومتها <bdi dir="ltr">240 Ω</bdi> وعليها <bdi dir="ltr">120 V</bdi>. التيار؟')}</${P}>
          ${M("<math><mrow><mi>I</mi><mo>=</mo><mn>120</mn><mi>/</mi><mn>240</mn><mo>=</mo><mn>0.5</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">A</mi><mspace></mspace></mrow></mrow></math>")}
          <${P} small=${true}>${X('<b>Q2.</b> A carbon rod of cross-section 5.00 mm² carries 4 × 10<sup>−3</sup> A with 15.0 V across it. Find R and the length. ρ = 3.5 × 10<sup>−5</sup> Ω·m.', '<b>س2.</b> قضيب كربون مساحة مقطعه <bdi dir="ltr">5.00 mm²</bdi>، عليه <bdi dir="ltr">15.0 V</bdi> وتياره <bdi dir="ltr">4 × 10<sup>−3</sup> A</bdi>. هات المقاومة والطول. <span class="ltr">ρ = 3.5 × 10<sup>−5</sup> Ω·m</span>')}</${P}>
          ${M("<span class=\"mw\"><math><mi>R</mi></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mn>15.0</mn><mrow><mn>4</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>3</mn></mrow></msup></mrow></mfrac></mstyle></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>3750</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">Ω</mi><mspace></mspace></mrow></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>3.75</mn><mtext> </mtext><mpadded lspace=\"0\"><mi>kΩ</mi></mpadded></mrow></math></span>", "<math><mrow><mi>A</mi><mo>=</mo><mn>5.00</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>6</mn></mrow></msup><mtext> </mtext><msup><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow><mn>2</mn></msup></mrow></math>", "<span class=\"mw\"><math><mi>l</mi></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mi>R</mi><mi>A</mi></mrow><mi>ρ</mi></mfrac></mstyle></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>3750</mn><mo>×</mo><mn>5</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>6</mn></mrow></msup></mrow><mrow><mn>3.5</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>5</mn></mrow></msup></mrow></mfrac></mstyle></mrow></math></span>", "<math><mrow><mi>l</mi><mo>=</mo><mn>536</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow></mrow></math>")}
          <${Grow} />
          <${Hand} red=${true}>${t('mm² to m²: times 10⁻⁶, not 10⁻³.', html`من <bdi dir="ltr">mm²</bdi> لـ <bdi dir="ltr">m²</bdi> اضرب في <bdi dir="ltr">10⁻⁶</bdi>`)}</${Hand}>`, t('Sheet 4', 'شيت 4')),

        page(html`<${H2}>${t('Q3: the tungsten wire', 'س3: سلك التنجستن')}</${H2}>
          <${Box} kind="exam" title=${t('Sheet 4', 'شيت 4')}>${mq('s-tung', /tungsten/)}</${Box}>
          <${Reveal} id="q3" label=${t('Show the two steps', 'ورّيني الخطوتين')}>${M("<span class=\"mw\"><math><mi>R</mi></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>5.6</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>8</mn></mrow></msup><mo>×</mo><mn>1.5</mn></mrow><mrow><mn>6</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>7</mn></mrow></msup></mrow></mfrac></mstyle></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>0.14</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">Ω</mi><mspace></mspace></mrow></mrow></math></span>", "<math><mrow><mi>I</mi><mo>=</mo><mn>0.9</mn><mi>/</mi><mn>0.14</mn><mo>=</mo><mn>6.43</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">A</mi><mspace></mspace></mrow></mrow></math>")}</${Reveal}>`),

        page(html`
          <${H2}>${t('Q4: one gram of gold, 2.40 km long', 'س4: جرام دهب طوله 2.40 كيلو')}</${H2}>
          ${S('Its resistance at 20 °C? Resistivity 2.44 × 10<sup>−8</sup> Ω·m, density 19.3 × 10³ kg/m³.', 'مقاومته عند <bdi dir="ltr">20 °C</bdi>؟ <span class="ltr">resistivity = 2.44 × 10<sup>−8</sup> Ω·m</span><span class="ltr">density = 19.3 × 10³ kg/m³</span>')}
          ${Sol(['Volume = mass / density:', 'الحجم = الكتلة على الكثافة:', "<span class=\"mw\"><math><mi>V</mi></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>3</mn></mrow></msup><mrow><mn>19.3</mn><mo>×</mo><msup><mn>10</mn><mn>3</mn></msup></mrow></mfrac></mstyle></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>5.18</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>8</mn></mrow></msup><mtext> </mtext><msup><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow><mn>3</mn></msup></mrow></math></span>"], ['V = A l, so:', 'الحجم مساحة في طول، يبقى:', "<span class=\"mw\"><math><mi>A</mi></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>5.18</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>8</mn></mrow></msup></mrow><mn>2400</mn></mfrac></mstyle></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>2.16</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>11</mn></mrow></msup><mtext> </mtext><msup><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow><mn>2</mn></msup></mrow></math></span>"], ['Resistance:', 'المقاومة:', "<span class=\"mw\"><math><mi>R</mi></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>2.44</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>8</mn></mrow></msup><mo>×</mo><mn>2400</mn></mrow><mrow><mn>2.16</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>11</mn></mrow></msup></mrow></mfrac></mstyle></mrow></math></span>", "<math><mrow><mi>R</mi><mo>=</mo><mn>2.71</mn><mo>×</mo><msup><mn>10</mn><mn>6</mn></msup><mtext> </mtext><mrow><mi mathvariant=\"normal\">Ω</mi><mspace></mspace></mrow></mrow></math>"])}
          <${Grow} />
          <${Box} kind="watch">${S('The sheet uses the symbol ρ <b>twice</b>: first for the density, then for the resistivity.', 'الشيت مستخدم الرمز ρ <b>مرتين</b>: الأول للكثافة، وبعدين للـ resistivity.')}</${Box}>`),

        page(html`
          <${H2}>${t('Q5 and Q6: power again', 'س5 و س6: القدرة تاني')}</${H2}>
          <${P} small=${true}>${X('<b>Q5.</b> A Nichrome coil: 25.0 m long, diameter 0.4 mm, 0.5 A. Power? ρ = 1.5 × 10<sup>−6</sup> Ω·m.', '<b>س5.</b> ملف Nichrome طوله <bdi dir="ltr">25.0 m</bdi> وقطره <bdi dir="ltr">0.4 mm</bdi> وتياره <bdi dir="ltr">0.5 A</bdi>. القدرة؟ <span class="ltr">ρ = 1.5 × 10<sup>−6</sup> Ω·m</span>')}</${P}>
          ${M("<span class=\"mw\"><math><mi>A</mi></math> <math><mrow><mrow></mrow><mo>=</mo><mi>π</mi><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.2</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>3</mn></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mn>2</mn></msup></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>1.257</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>7</mn></mrow></msup><mtext> </mtext><msup><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow><mn>2</mn></msup></mrow></math></span>", "<span class=\"mw\"><math><mi>R</mi></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>1.5</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>6</mn></mrow></msup><mo>×</mo><mn>25</mn></mrow><mrow><mn>1.257</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>7</mn></mrow></msup></mrow></mfrac></mstyle></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>298</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">Ω</mi><mspace></mspace></mrow></mrow></math></span>", "<math><mrow><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><mi>V</mi><mo>=</mo><mn>0.5</mn><mo>×</mo><mn>298</mn><mo>=</mo><mn>149</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">V</mi><mspace></mspace></mrow></mrow></math>", "<math><mrow><mi>P</mi><mo>=</mo><mi>I</mi><mspace width=\"0.1667em\"></mspace><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><mi>V</mi><mo>=</mo><mn>74.6</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">W</mi><mspace></mspace></mrow></mrow></math>")}
          <${Hand} red=${true}>${t('Diameter given? Halve it first: r = 0.2 mm.', 'معاك القطر؟ خد نصه الأول.')}</${Hand}>
          <${P} small=${true}>${X('<b>Q6.</b> A 10.0 V battery on a 120 Ω resistor, no internal resistance. Power?', '<b>س6.</b> بطارية <bdi dir="ltr">10.0 V</bdi> على مقاومة <bdi dir="ltr">120 Ω</bdi> من غير مقاومة داخلية. القدرة؟')}</${P}>
          ${M("<math><mrow><mi>P</mi><mo>=</mo><msup><mn>10.0</mn><mn>2</mn></msup><mi>/</mi><mn>120</mn><mo>=</mo><mn>0.833</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">W</mi><mspace></mspace></mrow></mrow></math>")}`),

        page(html`
          <${H2}>${t('Q7: 15.0 V inside, 11.6 V outside', 'س7: 15.0 جوه و 11.6 بره')}</${H2}>
          <${Svg} h=${126} label="A battery with emf 15.0 V and internal resistance r connected to a load R that has 11.6 V across it">
            <rect x="70" y="14" width="160" height="42" fill="var(--hf-grey)" stroke="var(--ink)" strokeWidth="1.3" strokeDasharray="6 4" />${Wire('M30 40H298V104H30Z')}${Flow('M160 104H30V40H298V104H160', 1.72)}
            <rect x="96" y="36" width="8" height="8" fill="var(--hf-grey)" /><path d="M104 27V53" stroke="var(--hf-red)" strokeWidth="1.8" /><path d="M96 33V47" stroke="var(--hf-red)" strokeWidth="4.6" />${tx(114, 32, '15.0 V')}
            ${Res(200, 40)}${tx(200, 28, 'r', 'm i')}${Res(164, 104)}${tx(164, 92, 'R', 'm i')}${tx(190, 124, '11.6 V, 20.0 W', 'k')}${Arw(314, 74, 'd')}${tx(284, 78, 'I', 'k i')}</${Svg}>
          ${S('A battery of emf 15.0 V has a terminal voltage of 11.6 V when it delivers 20.0 W to a load R. Find R and r.', 'بطارية الـ emf بتاعتها <bdi dir="ltr">15.0 V</bdi>، وجهد طرفيها <bdi dir="ltr">11.6 V</bdi> وهي بتدّي <bdi dir="ltr">20.0 W</bdi> للـ load. هات R و r.')}
          ${Sol(['The load has the terminal voltage:', 'الـ load عليه الـ terminal voltage:', "<span class=\"mw\"><math><mi>R</mi></math> <math><mrow><mrow></mrow><mo>=</mo><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><msup><mi>V</mi><mn>2</mn></msup><mi>/</mi><mi>P</mi></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><msup><mn>11.6</mn><mn>2</mn></msup><mi>/</mi><mn>20.0</mn></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>6.73</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">Ω</mi><mspace></mspace></mrow></mrow></math></span>"], ['Current:', 'التيار:', "<math><mrow><mi>I</mi><mo>=</mo><mi>P</mi><mi>/</mi><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><mi>V</mi><mo>=</mo><mn>20.0</mn><mi>/</mi><mn>11.6</mn><mo>=</mo><mn>1.72</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">A</mi><mspace></mspace></mrow></mrow></math>"], ['The missing volts are lost in r:', 'الـ volts الناقصة ضاعت في r:', "<math><mrow><mi>r</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>15.0</mn><mo>−</mo><mn>11.6</mn></mrow><mn>1.72</mn></mfrac></mstyle><mo>=</mo><mn>1.97</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">Ω</mi><mspace></mspace></mrow></mrow></math>"])}`),

        page(html`
          <${H2}>${t('Q8: the flashlight', 'س8: الكشاف')}</${H2}>
          <${Svg} h=${118} label="Two 1.5 V batteries in series with internal resistances 0.255 and 0.153 ohm and a lamp R in one loop">
            ${Wire('M24 40H304V98H24Z')}${Flow('M160 98H24V40H304V98H160', 1)}${Bat(56, 40, 'r')}${tx(56, 20, '1.5 V', 'm')}${Res(118, 40)}${tx(118, 24, '0.255 Ω', 'm')}${Bat(192, 40, 'r')}${tx(192, 20, '1.5 V', 'm')}${Res(256, 40)}${tx(256, 24, '0.153 Ω', 'm')}${Res(164, 98)}${tx(164, 84, 'lamp R', 'm')}${Arw(284, 70, 'd')}${tx(208, 75, '600 mA', 'k')}</${Svg}>
          ${S('Two 1.5 V batteries, positive terminals in the same direction, in series. The current is 600 mA. The lamp\'s resistance?', 'بطاريتين <bdi dir="ltr">1.5 V</bdi> في نفس الاتجاه series، والتيار <bdi dir="ltr">600 mA</bdi>. مقاومة اللمبة؟')}
          ${Sol(['Same direction, so the emfs add:', 'نفس الاتجاه، فالـ emf بتتجمع:', "<math><mrow><msub><mi>ε</mi><mrow><mi>t</mi><mi>o</mi><mi>t</mi></mrow></msub><mo>=</mo><mn>1.5</mn><mo>+</mo><mn>1.5</mn><mo>=</mo><mn>3.0</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">V</mi><mspace></mspace></mrow></mrow></math>"], ['One loop, everything in series:', 'دايرة واحدة وكله series:', "<span class=\"mw\"><math><mrow><mi>R</mi><mo>+</mo><mn>0.408</mn></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>3.0</mn><mi>/</mi><mn>0.600</mn></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>5.00</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">Ω</mi><mspace></mspace></mrow></mrow></math></span>"], ['Take away the two internal ones:', 'اطرح المقاومتين الداخليتين:', "<math><mrow><mi>R</mi><mo>=</mo><mn>5.00</mn><mo>−</mo><mn>0.408</mn><mo>=</mo><mn>4.59</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">Ω</mi><mspace></mspace></mrow></mrow></math>"])}
          <${Grow} />
          <${Box} kind="watch">${S('The solution printed in Sheet 4 under Q8 (1.79 A, 10.4 V) belongs to <b>another problem</b>, Example 4.2. The answer here is <b>4.59 Ω</b> ‡.', 'الحل المطبوع في الشيت تحت س8 (<bdi dir="ltr">1.79 A</bdi> و <bdi dir="ltr">10.4 V</bdi>) بتاع <b>مسألة تانية</b>: مثال 4.2. الإجابة هنا <bdi dir="ltr">4.59 Ω</bdi> ‡.')}</${Box}>`),

        page(html`
          <${H2}>${t('Q9: add a resistor, lose some current', 'س9: زوّد مقاومة، التيار قل')}</${H2}>
          ${S('A loop with resistance R₁ has 2.00 A. Adding R₂ = 2.00 Ω in series reduces it to 1.60 A. Find R₁.', 'دايرة مقاومتها R₁ وتيارها <bdi dir="ltr">2.00 A</bdi>. زوّدنا <bdi dir="ltr">R₂ = 2.00 Ω</bdi> series، فبقى <bdi dir="ltr">1.60 A</bdi>. هات R₁.')}
          ${Sol(['The battery voltage is the same both times:', 'جهد البطارية واحد في المرتين:', "<math><mrow><mn>2.00</mn><msub><mi>R</mi><mn>1</mn></msub><mo>=</mo><mn>1.60</mn><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msub><mi>R</mi><mn>1</mn></msub><mo>+</mo><mn>2.00</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>"], ['Collect:', 'جمّع الحدود:', "<math><mrow><mn>0.40</mn><msub><mi>R</mi><mn>1</mn></msub><mo>=</mo><mn>3.20</mn></mrow></math>", "<math><mrow><msub><mi>R</mi><mn>1</mn></msub><mo>=</mo><mn>8.00</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">Ω</mi><mspace></mspace></mrow></mrow></math>"], ['Check both:', 'راجع الاتنين:', "<math><mrow><mn>2.00</mn><mo>×</mo><mn>8.00</mn><mo>=</mo><mn>16</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">V</mi><mspace></mspace></mrow></mrow></math>", "<math><mrow><mn>1.60</mn><mo>×</mo><mn>10.00</mn><mo>=</mo><mn>16</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">V</mi><mspace></mspace></mrow></mrow></math>"])}
          <${Grow} />
          <${Box} kind="watch">${S('The sheet\'s printed solution uses <b>3.00 Ω</b> and gets 12.0 Ω. The question says 2.00 Ω, so the answer is <b>8.00 Ω</b> ‡. (With 3.00 Ω it would indeed be 12.0 Ω.) The book\'s text also misprints the first current as "2.00 Ω".', 'الحل المطبوع معوّض بـ <bdi dir="ltr">3.00 Ω</bdi> فطلع <bdi dir="ltr">12.0 Ω</bdi>. السؤال نفسه مدّيك <bdi dir="ltr">2.00 Ω</bdi>، فالصح <bdi dir="ltr">8.00 Ω</bdi> ‡. وكمان الكتاب كاتب التيار الأول بالأوم بالغلط. عوّض دايمًا بالرقم اللي في ورقتك.')}</${Box}>`),

        page(html`<div className="hf-phy5-d"><${Box} kind="exam" title=${t('Sheet 4', 'شيت 4')}>${mq('s-flash', /lamp's resistance/)}<${Gap} h=${10} />${mq('s-loop', /value of R₁/)}</${Box}></div>`),

        page(html`
          <${H2}>${t('Q10: four resistors, 34.0 V', html`س10: أربع مقاومات و <bdi dir="ltr">34.0 V</bdi>`)}</${H2}>
          <${Svg} h=${112} label="4 ohm in series, then 7 ohm and 10 ohm in parallel, then 9 ohm, between terminals a and b">
            ${Wire('M14 98V52H100L124 28H204L228 52H314V98M100 52L124 76H204L228 52')}${Flow('M14 98V52H100', 1.99)}${Flow('M100 52L124 28H204L228 52', 1.17)}${Flow('M100 52L124 76H204L228 52', .818)}${Flow('M228 52H314V96', 1.99)}
            ${Res(58, 52)}${tx(56, 36, '4.00 Ω', 'm')}${Res(164, 28)}${tx(164, 15, '7.00 Ω', 'm')}${Res(164, 76)}${tx(164, 99, '10.0 Ω', 'm')}${Res(272, 52)}${tx(272, 36, '9.00 Ω', 'm')}${Dot(14, 98)}${Dot(314, 98)}${tx(24, 104, 'a', 'i')}${tx(298, 104, 'b', 'i')}</${Svg}>
          ${Sol(['The middle pair is parallel, then all in series:', 'الاتنين اللي في النص parallel، وبعدها الكل series:', "<math><mrow><msub><mi>R</mi><mi>p</mi></msub><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>7.00</mn><mo>×</mo><mn>10.0</mn></mrow><mn>17.0</mn></mfrac></mstyle><mo>=</mo><mn>4.12</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">Ω</mi><mspace></mspace></mrow></mrow></math>", "<span class=\"mw\"><math><msub><mi>R</mi><mrow><mi>e</mi><mi>q</mi></mrow></msub></math> <math><mrow><mrow></mrow><mo>=</mo><mn>4.00</mn><mo>+</mo><mn>4.12</mn><mo>+</mo><mn>9.00</mn></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>17.1</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">Ω</mi><mspace></mspace></mrow></mrow></math></span>"], ['Total current, in the 4.00 Ω and the 9.00 Ω:', 'التيار الكلي، في الـ 4 وفي الـ 9:', "<math><mrow><mi>I</mi><mo>=</mo><mn>34.0</mn><mi>/</mi><mn>17.1</mn><mo>=</mo><mn>1.99</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">A</mi><mspace></mspace></mrow></mrow></math>"], ['Voltage on the pair, then each branch:', 'الجهد على الاتنين، وبعدها كل فرع:', "<math><mrow><msub><mi>V</mi><mi>p</mi></msub><mo>=</mo><mn>1.99</mn><mo>×</mo><mn>4.12</mn><mo>=</mo><mn>8.18</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">V</mi><mspace></mspace></mrow></mrow></math>", "<math><mrow><msub><mi>I</mi><mn>7</mn></msub><mo>=</mo><mn>8.18</mn><mi>/</mi><mn>7.00</mn><mo>=</mo><mn>1.17</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">A</mi><mspace></mspace></mrow></mrow></math>", "<math><mrow><msub><mi>I</mi><mn>10</mn></msub><mo>=</mo><mn>8.18</mn><mi>/</mi><mn>10.0</mn><mo>=</mo><mn>0.818</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">A</mi><mspace></mspace></mrow></mrow></math>"])}
          <${Grow} />
          <${Hand}>${t('Check: 1.17 + 0.818 = 1.99 A', html`<bdi dir="ltr">1.17 + 0.818 = 1.99 A</bdi> تمام`)}</${Hand}>`),

        page(html`<${Fig} name="ph-sheet4-q11" head=${t('Q11: a battery in the top branch', 'س11: البطارية في الفرع اللي فوق')} />`),

        page(html`<${Fig} name="ph-sheet4-q12" head=${t('Q12: raise the voltage until one resistor is at 25.0 W', 'س12: علّي الجهد لحد ما واحدة توصل 25.0 وات')} />`),

        page(html`
          <${H2}>${t('Q12 on paper', 'س12 على الورق')}</${H2}>
          ${S('Three 100 Ω resistors: one in series, then two in parallel. No resistor may take more than 25.0 W.', 'تلات مقاومات <bdi dir="ltr">100 Ω</bdi>: واحدة series وبعدها اتنين parallel. ومفيش واحدة تعدّي <bdi dir="ltr">25.0 W</bdi>.')}
          ${Sol(['All the current passes through the first one, so it reaches the limit first:', 'كل التيار بيعدّي في الأولى، فهي اللي بتوصل للحد الأول:', "<math><mrow><msub><mi>I</mi><mrow><mi>m</mi><mi>a</mi><mi>x</mi></mrow></msub><mo>=</mo><msqrt><mrow><mn>25.0</mn><mi>/</mi><mn>100</mn></mrow></msqrt><mo>=</mo><mn>0.500</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">A</mi><mspace></mspace></mrow></mrow></math>"], ['Maximum voltage:', 'أقصى جهد:', "<math><mrow><msub><mi>R</mi><mrow><mi>e</mi><mi>q</mi></mrow></msub><mo>=</mo><mn>100</mn><mo>+</mo><mn>50</mn><mo>=</mo><mn>150</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">Ω</mi><mspace></mspace></mrow></mrow></math>", "<math><mrow><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><msub><mi>V</mi><mrow><mi>m</mi><mi>a</mi><mi>x</mi></mrow></msub><mo>=</mo><mn>0.500</mn><mo>×</mo><mn>150</mn><mo>=</mo><mn>75.0</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">V</mi><mspace></mspace></mrow></mrow></math>"], ['The current splits equally, 0.250 A each:', 'التيار بيتقسم بالتساوي، <bdi dir="ltr">0.250 A</bdi> لكل واحدة:', "<math><mrow><msub><mi>P</mi><mn>2</mn></msub><mo>=</mo><msub><mi>P</mi><mn>3</mn></msub><mo>=</mo><msup><mn>0.250</mn><mn>2</mn></msup><mo>×</mo><mn>100</mn><mo>=</mo><mn>6.25</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">W</mi><mspace></mspace></mrow></mrow></math>"], ['Total power:', 'القدرة الكلية:', "<math><mrow><mn>25.0</mn><mo>+</mo><mn>6.25</mn><mo>+</mo><mn>6.25</mn><mo>=</mo><mn>37.5</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">W</mi><mspace></mspace></mrow></mrow></math>"])}
          <${Grow} />
          <${Hand}>${t('Check: 0.500 × 75.0 = 37.5 W', html`<bdi dir="ltr">0.500 × 75.0 = 37.5 W</bdi> مظبوطة`)}</${Hand}>`),

        page(html`<${H2}>${t('The most repeated circuit', 'أشهر دايرة')}</${H2}><${Box} kind="exam">${mq('e-12v', /emf of 12\.0 V/)}</${Box}>
          <${Box} kind="watch">${S('In the question bank (Q64 and Q68 to Q73) and in some exam papers, resistances are printed with <b>W</b> where they mean <b>Ω</b> ‡. If they ask for a resistance, read W as Ω.', 'في بنك الأسئلة (س64 و س68 لحد س73) وفي بعض الامتحانات مطبوع حرف <b>W</b> مكان <b>Ω</b> ‡. لو المطلوب مقاومة، اقرا الـ W على إنها أوم.')}</${Box}>`),

        page(html`
          <${Box} kind="pencil" title=${t('Match the unit', 'وصّل الوحدة')}>
            <${Match} id="un" left=${['A', 'A·h', 'Ω·m', '<bdi dir="ltr">(Ω·m)<sup>−1</sup></bdi>', 'V/A', 'J/s', 'kW·h']} right=${A ? ['المقاومة', 'الطاقة', 'التيار', 'الـ resistivity', 'القدرة', 'الشحنة', 'الـ conductivity'] : ['resistance', 'energy', 'current', 'resistivity', 'power', 'charge', 'conductivity']} answer=${[2, 5, 3, 6, 0, 4, 1]} /></${Box}>`),

        page(html`
          <${Dumb} qa=${A ? [
            ['لو الـ electrons ماشية شمال، ليه نرسم التيار يمين؟', 'لأن الاتجاه اتفاق: اتجاه الشحنة <b>الموجبة</b>.'],
            ['ليه لما أزوّد مقاومة parallel التيار الكلي يزيد؟', 'كل فرع طريق جديد، والجهد عليه هو نفس الجهد. تياره بيتضاف على الباقي.'],
            ['مكان البطارية في الرسمة بيفرق؟', 'لا، طول ما هي بين نفس النقطتين. الدايرتين في مثال 4.6 زي بعض كهربيًا.'],
            ['إمتى أجمع r على R؟', 'لو معاك الـ emf. لو معاك الـ terminal voltage اقسم على R بس.']
          ] : [
            ['If the electrons go left, why do we draw the current to the right?', 'The direction is a convention: that of <b>positive</b> charge.'],
            ['Why does one more parallel resistor <i>increase</i> the total current?', 'It is a new branch with the same voltage across it. Its current is added to the others.'],
            ['Does it matter where the battery is drawn?', 'No, as long as it is between the same two points. The two circuits of Example 4.6 are electrically identical.'],
            ['When do I add r to R?', 'When the emf is given. When the terminal voltage is given, divide by R only.']
          ]} />`),

        page(html`
          <${Bullets} items=${A ? [
            'التيار معدل مرور الشحنة: <span class="ltr">i = dq/dt,  Q = ∫ i dt</span>', 'الـ ampere-hour وحدة <b>شحنة</b>: <bdi dir="ltr">3600 C</bdi>.', 'اتجاه التيار مع <b>الموجب</b>، وعكس الـ electrons.', 'المقاومة: <span class="ltr">R = ρ l / A,  ρ = 1/σ</span>', 'قانون أوم: طردي، والميل على رسمة I مع الجهد هو <bdi dir="ltr">1/R</bdi>.', 'القدرة: <span class="ltr">P = iΔV = i²R = ΔV²/R</span>', 'الـ series: نفس التيار، والمكافئة أكبر من أي واحدة.', 'الـ parallel: نفس الجهد، والمكافئة أصغر من أصغر واحدة.', 'البطارية: <span class="ltr">ΔV = ε − Ir,  I = ε/(R + r)</span>', 'البطارية بتدّي <b>emf ثابت</b>، مش تيار ثابت.'
          ] : [
            'Current is the rate of flow of charge: i = dq/dt, and Q = ∫ i dt.', 'An ampere-hour is a unit of <b>charge</b>: 3600 C.', 'Current goes with <b>positive</b> charge, opposite to electrons.', 'R = ρl/A, and ρ = 1/σ.', "Ohm's law: ΔV = iR, <b>directly</b> proportional. The slope of I against ΔV is 1/R.", 'P = iΔV = i²R = ΔV²/R.', 'Series: same current, R<sub>eq</sub> greater than any of them.', 'Parallel: same voltage, R<sub>eq</sub> less than the smallest.', 'Real battery: ΔV = ε − Ir, and I = ε/(R + r).', 'A battery supplies a <b>constant emf</b>, not a constant current.'
          ]} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('The circuit is closed', 'الدايرة اتقفلت')}</${H1}>
            <${P}>${t('Next: circuits that no series or parallel can simplify. Kirchhoff is waiting in Lecture 6.', 'الجاي: دواير مينفعش تتبسّط بـ series ولا parallel. كيرشوف مستنيك في المحاضرة 6.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [5], t: Date.now() } }}>${t('Take the Lecture 5 quiz', 'حل كويز المحاضرة 5')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 5, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 5, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
