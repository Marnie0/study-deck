// Head First chapter for Physics Lecture 3 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Electric flux and Gauss's law: flux as counted lines, tilted and closed surfaces, the sign, Examples 2.5 to 2.9, Gauss's law with its proof, the solid insulating sphere, the infinite rod,
// sheet and plates, Sheet 2 (Q10 to Q19) solved, and the doctors' questions. Everything comes from the lecture's notes; what is marked "ours" is ours.
(function () {
  const H = window.HF; H.chapters.phy = H.chapters.phy || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';
  const TT = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;

  if (!document.getElementById('hf-css-phy3')) {
    const s = document.createElement('style'); s.id = 'hf-css-phy3';
    s.textContent = `
.hfb .hf-phy3-m{ display:grid; gap:7px; justify-items:center; padding:7px 6px; background:var(--hf-grey); border-radius:7px; font-size:16px; line-height:1.35; color:var(--ink); direction:ltr; text-align:center; }
.hfb .hf-phy3-m > div{ max-width:100%; }
.hfb .hf-phy3-s{ display:grid; gap:6px; margin:0; padding:0; list-style:none; counter-reset:p3; }
.hfb .hf-phy3-s li{ position:relative; padding-left:27px; counter-increment:p3; font-size:14px; line-height:1.34; color:var(--ink); }
.hfb .hf-phy3-s li::before{ content:counter(p3); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-phy3-s li{ padding-left:0; padding-right:27px; line-height:1.55; } .hf-ar .hf-phy3-s li::before{ left:auto; right:0; top:2px; }
.hfb .hf-phy3-s .hf-phy3-l{ display:block; direction:ltr; text-align:left; font-size:15.5px; line-height:1.35; margin-top:3px; }
.hfb .hf-phy3-svg{ direction:ltr; display:block; width:100%; height:auto; }
.hfb .hf-phy3-svg text{ font:500 15px var(--body); fill:var(--ink); } .hfb .hf-phy3-svg text.m{ text-anchor:middle; } .hfb .hf-phy3-svg text.k{ fill:var(--hf-k); font-weight:700; } .hfb .hf-phy3-svg text.r{ fill:var(--hf-red); font-weight:700; } .hfb .hf-phy3-svg text.i{ font-style:italic; }
.hfb .hf-phy3-w{ fill:none; stroke:var(--ink); stroke-width:1.8; stroke-linejoin:round; }
.hfb .hf-phy3-gs{ fill:none; stroke:var(--ink); stroke-width:1.7; stroke-dasharray:6 4; }
.hfb .hf-phy3-a{ fill:none; stroke:var(--hf-k); stroke-width:2.3; stroke-linecap:round; stroke-linejoin:round; } .hfb .hf-phy3-a.r{ stroke:var(--hf-red); stroke-width:2.8; }
.hfb .hf-phy3-c{ fill:color-mix(in srgb, var(--hf-red) 20%, var(--paper)); stroke:var(--hf-red); stroke-width:1.7; }
.hfb .hf-phy3-d .hf-mcq .q{ font-size:13.5px; line-height:1.24; }
.hfb .hf-phy3-o .hf-opts{ grid-template-columns:1fr 1fr; }
.hfb .hf-phy3-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-phy3-tb > span{ padding:5px 7px; font-size:13.5px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; }
.hfb .hf-phy3-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); border-top:0; }
.hfb .hf-phy3-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-phy3-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-phy3-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:8px; background:var(--paper); }
.hfb .hf-phy3-tabs{ display:flex; gap:4px; }
.hfb .hf-phy3-tabs button{ flex:1 1 0; min-width:0; font:800 13.5px/1 var(--body); min-height:32px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-phy3-tabs button.ok{ border-color:var(--ok); color:var(--ok); } .hfb .hf-phy3-tabs button.no{ border-color:var(--hf-red); color:var(--hf-red); }
.hfb .hf-phy3-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-phy3-scn{ margin:0; min-height:62px; font:600 14.5px/1.38 var(--body); color:var(--ink); padding:7px 10px; background:var(--hf-grey); border-left:4px solid var(--hf-k); }
.hf-ar .hf-phy3-scn{ border-left:0; border-right:4px solid var(--hf-k); font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-phy3-pick{ display:grid; grid-template-columns:1fr 1fr; gap:5px; }
.hfb .hf-phy3-pick button{ font:600 15px/1.2 var(--body); min-height:38px; padding:4px 6px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:center; }
.hfb .hf-phy3-pick button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); background:color-mix(in srgb, var(--ok) 12%, var(--paper)); }
.hfb .hf-phy3-pick button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-phy3-fb{ margin:0; font-size:14px; line-height:1.4; color:var(--ink); min-height:58px; } .hf-ar .hf-phy3-fb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
`;
    document.head.appendChild(s);
  }

  /* small drawings: field in the accent colour, charge in red, gaussian surfaces dashed */
  const tx = (x, y, s, c) => html`<text x=${x} y=${y} className=${c || ''}>${s}</text>`;
  const f1 = v => v.toFixed(1);
  const Arw = (x1, y1, x2, y2, c = '', h = 8) => { const a = Math.atan2(y2 - y1, x2 - x1), p = d => `${f1(x2 - h * Math.cos(a + d))} ${f1(y2 - h * Math.sin(a + d))}`; return html`<path d=${`M${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}M${p(.5)}L${f1(x2)} ${f1(y2)}L${p(-.5)}`} className=${'hf-phy3-a ' + c} />`; };
  const Chg = (x, y, neg, r = 9) => html`<g><circle cx=${x} cy=${y} r=${r} className="hf-phy3-c" /><path d=${`M${x - r / 2} ${y}h${r}` + (neg ? '' : `M${x} ${y - r / 2}v${r}`)} stroke="var(--hf-red)" strokeWidth="1.7" /></g>`;
  const Sg = (x, y, neg) => html`<path d=${`M${x - 3.5} ${y}h7` + (neg ? '' : `M${x} ${y - 3.5}v7`)} stroke="var(--hf-red)" strokeWidth="1.7" />`;
  const Svg = ({ h, label, children }) => html`<svg className="hf-phy3-svg hf-in" viewBox=${`0 0 328 ${h}`} role="img" aria-label=${label}>${children}</svg>`;

  // one situation at a time, pick the right law. items: { a, en, ar, w, wa }
  function Pick({ id, opts, items, ask }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id + ':k', 0), [pick, setPick] = H.K.useSlot(id, {});
    const s = items[k], p = pick[k], right = items.filter((x, j) => pick[j] === x.a).length;
    return html`<div className="hf-phy3-game hf-in">
      <div className="hf-phy3-tabs" dir="ltr" role="group" aria-label="Situations">${items.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${pick[j] == null ? '' : pick[j] === x.a ? 'ok' : 'no'} onClick=${() => setK(j)} aria-label=${'Situation ' + (j + 1)}>${j + 1}</button>`)}</div>
      <p className="hf-phy3-scn">${TT(ar ? s.ar : s.en)}</p>
      <div className="hf-phy3-pick" dir="ltr">${opts.map((f, j) => html`<button key=${j} className=${p == null ? '' : j === s.a ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p == null && setPick(Object.assign({}, pick, { [k]: j }))}>${TT(f)}</button>`)}</div>
      <p className="hf-phy3-fb">${p == null ? TT(ask[ar ? 1 : 0]) : TT(ar ? (p === s.a ? 'صح! ' : 'مش دي. الإجابة اللي بالأخضر: ') + s.wa : (p === s.a ? 'Right: ' : 'Not that one. The green one: ') + s.w)}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setK((k + 1) % items.length)}>${ar ? 'اللي بعده' : 'Next one'}</button>
        <button className="hf-btn" onClick=${() => { const n = {}; items.forEach((x, j) => { n[j] = x.a; }); setPick(n); }}>${ar ? 'ورّيني الحل' : 'Show answers'}</button>
        ${Object.keys(pick).length > 0 && html`<span className="hf-score"><bdi dir="ltr">${right} / ${items.length}</bdi></span>`}</div></div>`;
  }
  const LAWS = ["<math><mrow><msub><mi>k</mi><mi>e</mi></msub><mi>Q</mi><mi>/</mi><msup><mi>r</mi><mn class=\"tml-sml-pad\">2</mn></msup></mrow></math>", "<math><mrow><msub><mi>k</mi><mi>e</mi></msub><mi>Q</mi><mi>r</mi><mi>/</mi><msup><mi>a</mi><mn>3</mn></msup></mrow></math>", "<math><mrow><mn>2</mn><msub><mi>k</mi><mi>e</mi></msub><mi>λ</mi><mi>/</mi><mi>r</mi></mrow></math>", "<math><mrow><mi>σ</mi><mi>/</mi><mn>2</mn><msub><mi>ε</mi><mn>0</mn></msub></mrow></math>", "<math><mrow><mi>σ</mi><mi>/</mi><msub><mi>ε</mi><mn>0</mn></msub></mrow></math>", '0'];
  const SIT = [
    { a: 1, en: 'Insulating solid sphere, a = 20 cm, Q = 8.0 µC. The point is 5.0 cm from the centre.', ar: 'كرة مصمتة عازلة <bdi dir="ltr">a = 20 cm</bdi> وشحنتها <bdi dir="ltr">8.0 µC</bdi>. النقطة على بعد <bdi dir="ltr">5.0 cm</bdi> من المركز.', w: '5 < 20, inside. E = 4.5 × 10⁵ N/C.', wa: 'الـ 5 أقل من 20، يعني جوه: <span class="ltr">E = 4.5 × 10⁵ N/C</span>' },
    { a: 0, en: 'The same sphere. The point is 40 cm from the centre.', ar: 'نفس الكرة. النقطة على بعد <bdi dir="ltr">40 cm</bdi> من المركز.', w: '40 > 20, outside. E = 4.5 × 10⁵ N/C: the same value as at 5 cm!', wa: 'الـ 40 أكبر من 20، يعني بره: <span class="ltr">E = 4.5 × 10⁵ N/C</span>نفس الرقم اللي عند 5 سم!' },
    { a: 2, en: 'A very long rod with 5.0 nC/m. The point is 0.50 m away.', ar: 'قضيب طويل جدًا عليه <bdi dir="ltr">5.0 nC/m</bdi>. النقطة على بعد <bdi dir="ltr">0.50 m</bdi>.', w: 'A line of charge. E = 180 N/C.', wa: 'ده خط شحنة: <span class="ltr">E = 180 N/C</span>' },
    { a: 3, en: 'A thin infinite insulating sheet with σ = 1.77 × 10⁻⁸ C/m².', ar: 'لوح رفيع عازل لا نهائي عليه: <span class="ltr">σ = 1.77 × 10⁻⁸ C/m²</span>', w: 'The flux leaves through two ends. E = 1000 N/C.', wa: 'الفيض خارج من قاعدتين: <span class="ltr">E = 1000 N/C</span>' },
    { a: 4, en: 'Between two conducting plates, 200 cm² each, with +3.54 nC and −3.54 nC.', ar: 'بين لوحين موصلين، مساحة كل واحد <bdi dir="ltr">200 cm²</bdi>، وعليهم <bdi dir="ltr">+3.54 nC</bdi> و <bdi dir="ltr">−3.54 nC</bdi>.', w: 'σ = 1.77 × 10⁻⁷ C/m², one end. E = 2 × 10⁴ N/C.', wa: 'قاعدة واحدة بس: <span class="ltr">σ = 1.77 × 10⁻⁷ C/m²</span><span class="ltr">E = 2 × 10⁴ N/C</span>' },
    { a: 5, en: 'A long cylindrical shell, radius 7 cm, charged on its curved surface. The point is 4 cm from the axis.', ar: 'قشرة أسطوانية طويلة نصف قطرها <bdi dir="ltr">7 cm</bdi> والشحنة على سطحها. النقطة على بعد <bdi dir="ltr">4 cm</bdi> من المحور.', w: 'No charge is enclosed, so E = 0.', wa: 'مفيش شحنة جوه سطح جاوس، فالمجال صفر.' }
  ];

  H.chapters.phy[3] = {
    title: "Electric Flux and Gauss's Law", kicker: 'Chapter 3', run: "flux and gauss's law",
    ar: { title: 'الفيض الكهربي وقانون جاوس', kicker: 'الفصل 3', run: 'الفيض وقانون جاوس' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 3), arL = (window.AR && window.AR.phy && window.AR.phy.lectures && window.AR.phy.lectures[3]) || {}, arQ = arL.quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' questions (with src) and our practice questions (without)
      const ask = (id, re, src) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<div className="hf-phy3-o"><${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} /></div>`; };
      const mq = (id, re) => ask(id, re, true), pq = (id, re) => ask(id, re, false);
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const M = (...l) => html`<div className="hf-phy3-m hf-in">${l.map((x, i) => html`<div key=${i}>${TT(x)}</div>`)}</div>`;
      // solved steps: [english, arabic, ...lines of maths]
      const Sol = (...steps) => html`<ol className="hf-phy3-s hf-in">${steps.map(([en, ar, ...m], i) => html`<li key=${i}>${X(en, ar)}${m.map((x, j) => html`<span key=${j} className="hf-phy3-l">${TT(x)}</span>`)}</li>`)}</ol>`;
      const TB = (cols, rows) => html`<div className="hf-phy3-tb hf-in" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const one = (head, q, sec, title) => page(html`<${H2}>${head}</${H2}><div className="hf-phy3-d"><${Box} kind="exam" title=${title}>${q}</${Box}></div>`, sec);
      const two = (head, a, b, sec, title) => page(html`<${H2}>${head}</${H2}><div className="hf-phy3-d"><${Box} kind="exam" title=${title}>${a}<${Gap} h=${10} />${b}</${Box}></div>`, sec);
      const prac = t('Practice questions', 'أسئلة تدريب'), sh = t('Sheet 2', 'شيت 2');
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('In Lecture 2 we drew field lines: close together where the field is strong. Now put a closed bag around a charge you cannot see. Could you find the charge just by counting the lines that come out?', 'في المحاضرة التانية رسمنا خطوط المجال: قريبة من بعض مكان ما المجال قوي. دلوقتي حط كيس مقفول حوالين شحنة مش شايفها. تقدر تعرف الشحنة لو عدّيت الخطوط اللي خارجة بس؟')}</${Box}>
          <${P} small=${true}>${X('Yes. That is <b>Gauss\'s law</b>, and this chapter gets you there.', 'أيوه. ده هو <b>قانون جاوس</b>، والفصل ده هيوصّلك له.')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('A correction or a sure fact that the book does not print.', 'علامة لتصحيح، أو معلومة أكيدة مش مكتوبة في الكتاب.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('Keep a calculator next to you.', 'خلّي الآلة الحاسبة جنبك.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">3</span><span className="t">${A ? html`الفصل التالت<br/>قانون جاوس` : html`Chapter three<br/>Gauss's law`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Count the Lines', 'عِدّ الخطوط')}</${H1}></div>
          <${Talk} who="prot">${X('I am hiding inside this sphere. Nobody knows I am here.', 'أنا مستخبي جوه الكرة دي. ومحدش يعرف إني هنا.')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('Your field lines come out through it. I count them, and I know exactly how much charge you have.', 'خطوط المجال بتاعتك خارجة منها. أنا بعدّها، وبعرف شحنتك كام بالظبط.')}</${Talk}>
          <${P}>${X('In this chapter: <b>electric flux</b>, its <b>sign</b>, <b>Gauss\'s law</b> and its proof, then the field of a <b>solid sphere</b>, a <b>rod</b>, a <b>sheet</b> and two <b>plates</b>. Sheet 2 (Q10 to Q19) is solved on the way.', 'في الفصل ده: <b>الفيض الكهربي</b> و <b>إشارته</b>، و <b>قانون جاوس</b> وإثباته، وبعدها مجال <b>كرة مصمتة</b> و <b>قضيب</b> و <b>لوح</b> و <b>لوحين</b>. وفي السكة حل شيت 2 من سؤال 10 لحد 19.')}</${P}>`, t('Electric flux', 'الفيض الكهربي')),

        page(html`
          <${H1}>${t('Flux: field times area', 'الفيض: مجال في مساحة')}</${H1}>
          <${Def}>${X('The product of the magnitude of the electric field E and the surface area A <b>perpendicular to the field</b> is called the <b>electric flux</b> Φ<sub>E</sub>.', 'حاصل ضرب مقدار المجال في مساحة السطح <b>العمودي على المجال</b> اسمه <b>الفيض الكهربي</b>.<span class="ltr">"the product of the magnitude of the electric field E and the surface area A perpendicular to the field"</span>')}</${Def}>
          ${M("<math><mrow><msub><mrow><mi mathvariant=\"normal\">Φ</mi><mspace></mspace></mrow><mi>E</mi></msub><mo>=</mo><mi>E</mi><mi>A</mi></mrow></math>", "<math><mrow><mtext>unit: </mtext><mrow><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow><mo>⋅</mo><msup><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow><mn>2</mn></msup><mi>/</mi><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow></mrow></math>")}
          ${S('Why the product? In a <b>uniform</b> field (same magnitude and direction everywhere) the number of lines <b>per unit area</b> goes with E. Multiply by the area and you have the <b>total number</b> of lines.', 'ليه ضرب؟ في المجال <b>المنتظم</b> (مقداره واتجاهه ثابتين) عدد الخطوط في <b>وحدة المساحة</b> بيتناسب مع المجال. اضرب في المساحة يطلع <b>العدد الكلي</b> للخطوط.')}
          <${Grow} />
          <${Hand}>${t('The book prints this in bold: electric flux is proportional to the number of electric field lines penetrating some surface.', html`دي مكتوبة bold في الكتاب: الفيض بيتناسب مع عدد خطوط المجال اللي بتخترق السطح.`)}</${Hand}>`),

        page(html`<${Fig} name="ph-flux-lines" head=${t('Figure 2.4: more field, more area, more lines', 'شكل 2.4: مجال أكبر ومساحة أكبر يعني خطوط أكتر')} />`),

        page(html`
          <${H2}>${t('Now tilt the surface', 'دلوقتي ميّل السطح')}</${H2}>
          ${S('If the surface is not perpendicular to the field, the flux must be <b>less</b> than EA. Let the <b>normal</b> (the line perpendicular to the surface) make an angle θ with the field.', 'لو السطح مش عمودي على المجال، الفيض لازم يبقى <b>أقل</b> من <bdi dir="ltr">EA</bdi>. الزاوية θ بين المجال و <b>العمودي على السطح</b> (اسمه normal).')}
          ${S('The lines that cross A are the same lines that cross its <b>projection</b> A<sub>⊥</sub>, the part that faces the field:', 'الخطوط اللي بتعدّي من A هي نفسها اللي بتعدّي من <b>مسقطها</b> <bdi dir="ltr">A<sub>⊥</sub></bdi>، الجزء اللي في وش المجال:')}
          ${M("<math><mrow><msub><mi>A</mi><mo>⟂</mo></msub><mo>=</mo><mi>A</mi><mrow><mspace width=\"0.1667em\"></mspace><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi></mrow></math>", "<math><mrow><msub><mrow><mi mathvariant=\"normal\">Φ</mi><mspace></mspace></mrow><mi>E</mi></msub><mo>=</mo><mi>E</mi><mi>A</mi><mrow><mspace width=\"0.1667em\"></mspace><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi></mrow></math>")}
          <${Grow} />
          <${Box} kind="watch">${S('θ is measured from the <b>normal</b>, not from the surface. If a problem gives the angle with the <b>surface</b>, use 90° minus that angle ‡.', 'الزاوية من <b>العمودي</b>، مش من السطح. لو المسألة مدّياك الزاوية مع <b>السطح</b> نفسه، اطرحها من 90 درجة ‡.')}</${Box}>`),

        page(html`<${Fig} name="ph-flux-tilt" head=${t('Turn the surface through half a circle', 'لف السطح نص لفة')} />`),

        page(html`<${H2}>${t('Normal or surface?', 'من العمودي ولا من السطح؟')}</${H2}><${Box} kind="exam" title=${prac}>${pq('p-30', /angle of 30/)}<${Gap} h=${10} />${pq('p-neg', /For which value of the angle/)}</${Box}>`),

        page(html`
          <${H2}>${t('The general definition', 'التعريف العام')}</${H2}>
          ${S('A curved surface, or a field that changes? Cut the surface into small elements dA:', 'سطح منحني، أو مجال بيتغيّر؟ قطّع السطح لأجزاء صغيرة dA:')}
          ${M("<math><mrow><mi>d</mi><msub><mrow><mi mathvariant=\"normal\">Φ</mi><mspace></mspace></mrow><mi>E</mi></msub><mo>=</mo><mi>E</mi><mspace width=\"0.1667em\"></mspace><mi>d</mi><mi>A</mi><mrow><mspace width=\"0.1667em\"></mspace><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi></mrow></math>")}
          ${S('For a <b>closed surface</b> the number of elements approaches infinity, and the sum becomes an integral:', 'في <b>السطح المقفول</b> عدد الأجزاء بيقرب من ما لا نهاية، فالجمع بيبقى تكامل:')}
          ${M("<math><mrow><msub><mrow><mi mathvariant=\"normal\">Φ</mi><mspace></mspace></mrow><mi>E</mi></msub><mo>=</mo><mo movablelimits=\"false\">∮</mo><mi>E</mi><mspace width=\"0.1667em\"></mspace><mi>d</mi><mi>A</mi><mrow><mspace width=\"0.1667em\"></mspace><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi></mrow></math>")}
          ${S('Since the scalar product is AB cos θ, write it shorter:', 'والضرب القياسي لمتجهين هو <bdi dir="ltr">AB cos θ</bdi>، فنكتبها أقصر:')}
          ${M("<math><mrow><msub><mrow><mi mathvariant=\"normal\">Φ</mi><mspace></mspace></mrow><mi>E</mi></msub><mo>=</mo><mo movablelimits=\"false\">∮</mo><mover><mi>E</mi><mo stretchy=\"false\" class=\"tml-vec chr-med wbk-med-vec\">→</mo></mover><mo>⋅</mo><mi>d</mi><mover><mi>A</mi><mo stretchy=\"false\" class=\"tml-vec chr-lrg wbk-lrg-vec\">→</mo></mover></mrow></math>")}
          <${Grow} />
          <${Box} kind="watch">${S('The vector dA is perpendicular to the surface. On a closed surface it points <b>outward</b>.', 'المتجه dA عمودي على السطح. وفي السطح المقفول بيشاور <b>لبره</b> دايمًا.')}</${Box}>`),

        page(html`
          <${H2}>${t('The sign tells you the direction', 'الإشارة بتقولك الاتجاه')}</${H2}>
          ${TB('58px 82px 1fr', A ? [['الزاوية', 'الفيض', 'الخطوط'], ['<bdi dir="ltr">0°</bdi>', '<b>موجب</b>', 'خارجة من السطح المقفول'], ['<bdi dir="ltr">90°</bdi>', '<b>صفر</b>', 'ماشية بمحاذاة السطح'], ['<bdi dir="ltr">180°</bdi>', '<b>سالب</b>', 'داخلة السطح المقفول']] : [['θ', 'Flux', 'The lines'], ['0°', '<b>positive</b>', 'leave the closed surface'], ['90°', '<b>zero</b>', 'slide along the surface'], ['180°', '<b>negative</b>', 'enter the closed surface']])}
          <${Talk} who="dev">${X('Can a number of lines be negative?', 'هو ينفع عدد خطوط يبقى سالب؟')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('Think of a door: +1 for each person who leaves, −1 for each one who enters. The net flux is my final count. (Our analogy.)', 'تخيّل باب: <bdi dir="ltr">+1</bdi> لكل واحد خارج، و <bdi dir="ltr">−1</bdi> لكل واحد داخل. الفيض الكلي هو العدد النهائي عندي. (تشبيه من عندنا.)')}</${Talk}>
          <${Grow} />
          <${Hand}>${t('Out is plus, in is minus.', 'الخارج موجب، والداخل سالب.')}</${Hand}>`),

        page(html`
          <${Box} kind="pencil" title=${t('Plus, zero or minus?', 'موجب ولا صفر ولا سالب؟')}>
            ${S('Give the sign of the flux.', 'اختار إشارة الفيض.')}
            <${Sort} id="sgn" bins=${A ? [['+', 'موجب'], ['0', 'صفر'], ['−', 'سالب']] : [['+', 'Positive'], ['0', 'Zero'], ['−', 'Negative']]} items=${A ? [
              ['الخطوط خارجة من سطح مقفول', 0], ['المجال عكس dA', 2], ['المجال بمحاذاة السطح', 1], ['كرة جواها شحنة سالبة', 2], ['وش المكعب اللي المجال داخل منه', 2], ['كرة والشحنة بره منها', 1], ['زاوية <bdi dir="ltr">60°</bdi> مع العمودي', 0]
            ] : [
              ['Lines leave a closed surface', 0], ['E is opposite to dA', 2], ['E runs along the surface', 1], ['A sphere around a negative charge', 2], ['The cube face where E enters', 2], ['A sphere, the charge is outside it', 1], ['θ = 60° from the normal', 0]
            ]} /></${Box}>`),

        page(html`
          <${H2}>${t('Sheet 2, Q10: the car in the storm', 'شيت 2 س10: العربية والعاصفة')}</${H2}>
          <${Svg} h=${120} label="A car on a road sloping down at 10 degrees in a vertical field; the normal to its bottom is 10 degrees from the vertical">
            ${[34, 82, 246, 294].map(x => html`<g key=${x}>${Arw(x, 8, x, 60)}</g>`)}${tx(302, 30, 'E', 'k i')}
            <path d="M20 62L308 112.8H20Z" fill="var(--hf-grey)" stroke="var(--ink)" strokeWidth="1.6" />
            <g transform="translate(152 74) rotate(10)"><path d="M-46 0V-16H-26L-14 -32H18L30 -16H48V0Z" fill="var(--paper)" stroke="var(--ink)" strokeWidth="1.8" strokeLinejoin="round" /><circle cx="-26" cy="4" r="7" fill="var(--ink)" /><circle cx="28" cy="4" r="7" fill="var(--ink)" /></g>${tx(30, 106, 'slope 10°', '')}</${Svg}>
          ${S('A vertical field of 2 × 10<sup>4</sup> N/C. A car of 6.0 m by 3.0 m travels on a road sloping down at 10.0°. Flux through its bottom?', 'مجال رأسي <bdi dir="ltr">2 × 10<sup>4</sup> N/C</bdi>. عربية <bdi dir="ltr">6.0 m × 3.0 m</bdi> على طريق نازل بميل <bdi dir="ltr">10.0°</bdi>. الفيض من قاعها؟')}
          ${Sol(['Area:', 'المساحة:', "<math><mrow><mi>A</mi><mo>=</mo><mn>6.0</mn><mo>×</mo><mn>3.0</mn><mo>=</mo><mn>18.0</mn><mtext> </mtext><msup><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow><mn>2</mn></msup></mrow></math>"], ['The road tilts by 10°, so the normal tilts by 10° from the vertical field: θ = 10°.', 'الطريق مايل 10 درجات، فالعمودي مايل 10 درجات عن المجال الرأسي: <span class="ltr">θ = 10°</span>'], ['Flux:', 'الفيض:', "<math><mrow><msub><mrow><mi mathvariant=\"normal\">Φ</mi><mspace></mspace></mrow><mi>E</mi></msub><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>2</mn><mo>×</mo><msup><mn>10</mn><mn>4</mn></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>18.0</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mspace width=\"0.1667em\"></mspace><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><msup><mn>10</mn><mo>∘</mo></msup></mrow></math>", "<math><mrow><msub><mrow><mi mathvariant=\"normal\">Φ</mi><mspace></mspace></mrow><mi>E</mi></msub><mo>=</mo><mn>3.55</mn><mo>×</mo><msup><mn>10</mn><mn>5</mn></msup><mo>=</mo><mn>355</mn><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">k</mi><mspace></mspace></mrow><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow><mo>⋅</mo><msup><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow><mn>2</mn></msup><mi>/</mi><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow></mrow></math>"])}`, t('Flux problems', 'مسائل الفيض')),

        one(t('The same car, as a question', 'نفس العربية كسؤال'), mq('s-car', /thunderstorm/), undefined, sh),

        page(html`
          <${H2}>${t('Q11: the loop at maximum flux', 'س11: الحلقة عند أكبر فيض')}</${H2}>
          ${S('A 40.0-cm-<b>diameter</b> loop is rotated in a uniform field until the flux is maximum: 5.2 × 10<sup>5</sup> N·m²/C. Find E.', 'حلقة <b>قطرها</b> <bdi dir="ltr">40.0 cm</bdi> لفّيناها في مجال منتظم لحد أكبر فيض: <span class="ltr">Φ = 5.2 × 10<sup>5</sup> N·m²/C</span>هات المجال.')}
          ${Sol(['Maximum flux means θ = 0, so cos θ = 1.', 'أكبر فيض يعني الزاوية صفر والـ cos بواحد.'], ['Half the diameter is the radius, 0.200 m:', 'نصف القطر هو نص القطر، <bdi dir="ltr">0.200 m</bdi>:', "<math><mrow><mi>A</mi><mo>=</mo><mi>π</mi><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.200</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mn>2</mn></msup><mo>=</mo><mn>0.126</mn><mtext> </mtext><msup><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow><mn>2</mn></msup></mrow></math>"], ['Solve for E:', 'هات المجال:', "<math><mrow><mi>E</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><msub><mrow><mi mathvariant=\"normal\">Φ</mi><mspace></mspace></mrow><mi>E</mi></msub><mi>A</mi></mfrac></mstyle><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>5.2</mn><mo>×</mo><msup><mn>10</mn><mn>5</mn></msup></mrow><mn>0.1257</mn></mfrac></mstyle></mrow></math>", "<math><mrow><mi>E</mi><mo>=</mo><mn>4.14</mn><mo>×</mo><msup><mn>10</mn><mn>6</mn></msup><mo>=</mo><mn>4.14</mn><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">M</mi><mspace></mspace></mrow><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow><mi>/</mi><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow></mrow></math>"])}
          <${Grow} />
          <${Hand} red=${true}>${t('Diameter given? Halve it before you square it.', 'معاك القطر؟ خد نصه قبل ما تربّع.')}</${Hand}>`),

        one(t('Which slip gives which answer?', 'كل غلطة بتطلّع إجابة'), mq('s-loop', /40\.0-cm-diameter/), undefined, sh),

        page(html`
          <${H2}>${t('Example 2.5: a cube in a uniform field', 'مثال 2.5: مكعب في مجال منتظم')}</${H2}>
          ${S('E is uniform, along x. Find the <b>net</b> flux through a cube of edge ℓ (Figure 2.5). Add the fluxes of the six faces. E is constant, so it comes out of each integral, and A = ℓ².', 'المجال منتظم في اتجاه x. هات الفيض <b>الكلي</b> لمكعب ضلعه ℓ (شكل 2.5). اجمع فيض الست وشوش. المجال ثابت فبيطلع بره التكامل، ومساحة الوش <bdi dir="ltr">A = ℓ²</bdi>.')}
          ${TB('66px 58px 1fr', A ? [['الوش', 'الزاوية', 'الفيض'], ['1', '<bdi dir="ltr">180°</bdi>', 'المجال داخل: <bdi dir="ltr">−EA</bdi>'], ['2', '<bdi dir="ltr">0°</bdi>', 'المجال خارج: <bdi dir="ltr">+EA</bdi>'], ['<bdi dir="ltr">3, 4, 5, 6</bdi>', '<bdi dir="ltr">90°</bdi>', 'المجال عمودي على dA: <b>صفر</b> لكل وش']] : [['Face', 'θ', 'Flux'], ['1', '180°', 'the field enters: −EA'], ['2', '0°', 'the field leaves: +EA'], ['3, 4, 5, 6', '90°', 'E is perpendicular to dA: 0 each']])}
          ${M("<math><mrow><msub><mrow><mi mathvariant=\"normal\">Φ</mi><mspace></mspace></mrow><mi>E</mi></msub><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mi>E</mi><mi>A</mi><mo>+</mo><mi>E</mi><mi>A</mi><mo>+</mo><mn>0</mn><mo>+</mo><mn>0</mn><mo>+</mo><mn>0</mn><mo>+</mo><mn>0</mn><mo>=</mo><mn>0</mn></mrow></math>")}
          <${Grow} />
          <${Hand}>${t('Every line that enters also leaves: there is no charge inside.', 'كل خط بيدخل بيخرج: مفيش شحنة جوه.')}</${Hand}>`, t('The cube', 'المكعب')),

        page(html`<${Fig} name="ph-flux-cube" head=${t('Figure 2.5, face by face', 'شكل 2.5 وش وش')} />`),

        page(html`
          <${H2}>${t('Slide example: a closed cylinder', 'مثال السلايد: أسطوانة مقفولة')}</${H2}>
          ${S('A closed cylinder of radius R is immersed in a uniform field parallel to its axis. The flux? Add three parts, with A = πR² for each end.', 'أسطوانة مقفولة نصف قطرها R جوه مجال منتظم موازي لمحورها. الفيض كام؟ اجمع 3 أجزاء، ومساحة كل قاعدة <bdi dir="ltr">A = πR²</bdi>.')}
          ${TB('1fr 58px 76px', A ? [['الجزء', 'الزاوية', 'الفيض'], ['قاعدة المجال داخل منها', '<bdi dir="ltr">180°</bdi>', '<bdi dir="ltr">−EA</bdi>'], ['الجنب المنحني', '<bdi dir="ltr">90°</bdi>', '<b>صفر</b>'], ['قاعدة المجال خارج منها', '<bdi dir="ltr">0°</bdi>', '<bdi dir="ltr">+EA</bdi>']] : [['Part', 'θ', 'Flux'], ['the end where E enters', '180°', '−EA'], ['the curved side', '90°', '0'], ['the end where E leaves', '0°', '+EA']])}
          ${M("<math><mrow><msub><mrow><mi mathvariant=\"normal\">Φ</mi><mspace></mspace></mrow><mi>E</mi></msub><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mi>E</mi><mi>A</mi><mo>+</mo><mn>0</mn><mo>+</mo><mi>E</mi><mi>A</mi><mo>=</mo><mn>0</mn></mrow></math>")}
          <${Grow} />
          <${Hand}>${t('Cube or cylinder: closed surface, uniform field, no charge inside, zero net flux.', 'مكعب أو أسطوانة: سطح مقفول ومجال منتظم ومفيش شحنة جوه، يبقى الفيض الكلي صفر.')}</${Hand}>`),

        page(html`<${H2}>${t('Zero flux, zero field?', 'فيض صفر يعني مجال صفر؟')}</${H2}><${Box} kind="exam">${mq('x-cube', /oriented in the x direction/)}</${Box}><${Box} kind="exam" title=${prac}>${pq('p-zero', /must be zero at every point/)}</${Box}>`),

        page(html`
          <${H1}>${t("Gauss's law", 'قانون جاوس')}</${H1}>
          <${Def}>${X('The <b>total electric flux through any closed surface</b> is equal to the <b>net charge inside</b> the surface <b>divided by the permittivity</b>.', 'الفيض الكلي خلال أي سطح مقفول يساوي <b>الشحنة المحصلة جوه</b> السطح على <b>السماحية</b>.<span class="ltr">"The total electric flux through any closed surface is equal to the net charge inside the surface divided by the permittivity"</span>')}</${Def}>
          ${M("<math><mrow><msub><mrow><mi mathvariant=\"normal\">Φ</mi><mspace></mspace></mrow><mi>E</mi></msub><mo>=</mo><mo movablelimits=\"false\">∮</mo><mover><mi>E</mi><mo stretchy=\"false\" class=\"tml-vec chr-med wbk-med-vec\">→</mo></mover><mo>⋅</mo><mi>d</mi><mover><mi>A</mi><mo stretchy=\"false\" class=\"tml-vec chr-lrg wbk-lrg-vec\">→</mo></mover><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mo movablelimits=\"false\" lspace=\"0em\" rspace=\"0em\">∑</mo><msub><mi>q</mi><mrow><mi>i</mi><mi>n</mi></mrow></msub></mrow><msub><mi>ε</mi><mn>0</mn></msub></mfrac></mstyle></mrow></math>")}
          <${UL} items=${A ? ['الرمز <bdi dir="ltr">q<sub>in</sub></bdi>: <b>محصلة</b> الشحنات <b>جوه</b> السطح.', 'الرمز E: المجال عند أي نقطة <b>على</b> السطح.', 'السماحية: <span class="ltr">ε₀ = 8.85 × 10<sup>−12</sup> C²/N·m²</span>', 'السطح المقفول اللي بنختاره اسمه <b>gaussian surface</b>.'] : ['q<sub>in</sub> is the <b>net</b> charge <b>inside</b> the surface.', 'E is the electric field at any point <b>on</b> the surface.', 'ε₀ = 8.85 × 10<sup>−12</sup> C²/N·m².', 'The closed surface we choose is a <b>gaussian surface</b>.']} />
          <${Grow} />
          <${Hand}>${t('For one point charge: q/ε₀, whatever the shape of the surface.', html`لشحنة نقطية واحدة: <bdi dir="ltr">q/ε₀</bdi> مهما كان شكل السطح.`)}</${Hand}>`, t("Gauss's law", 'قانون جاوس')),

        two(t('Whose law is it?', 'ده قانون مين؟'), mq('e-law', /equal to the charge inside the surface divided by permittivity/), mq('e-law2', /charge enclosed by that surface/)),

        page(html`
          <${H2}>${t('The proof, in three steps', 'الإثبات في تلات خطوات')}</${H2}>
          ${S('Put a positive charge q at the <b>centre</b> of a sphere of radius r (Figure 2.6).', 'حط شحنة موجبة q في <b>مركز</b> كرة نصف قطرها r (شكل 2.6).')}
          ${Sol(['Everywhere on the sphere the field has the same size:', 'المجال على سطح الكرة كله واحد:', "<math><mrow><mi>E</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><msub><mi>k</mi><mi>e</mi></msub><mi>q</mi></mrow><msup><mi>r</mi><mn class=\"tml-sml-pad\">2</mn></msup></mfrac></mstyle></mrow></math>"], ['The lines go radially outward, so E is parallel to dA at every point, and cos θ = 1.', 'الخطوط خارجة في اتجاه نصف القطر، فالمجال موازي للمتجه dA في كل نقطة، والـ cos بواحد.'], ['Multiply by the area 4πr², with k<sub>e</sub> = 1/4πε₀:', 'اضرب في المساحة <bdi dir="ltr">4πr²</bdi>، وعوّض <bdi dir="ltr">k<sub>e</sub> = 1/4πε₀</bdi>:', "<math><mrow><msub><mrow><mi mathvariant=\"normal\">Φ</mi><mspace></mspace></mrow><mi>E</mi></msub><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mi>q</mi><mrow><mn>4</mn><mi>π</mi><msub><mi>ε</mi><mn>0</mn></msub><msup><mi>r</mi><mn class=\"tml-sml-pad\">2</mn></msup></mrow></mfrac></mstyle><mspace width=\"0.1667em\"></mspace><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>4</mn><mi>π</mi><msup><mi>r</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>", "<math><mrow><msub><mrow><mi mathvariant=\"normal\">Φ</mi><mspace></mspace></mrow><mi>E</mi></msub><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mi>q</mi><msub><mi>ε</mi><mn>0</mn></msub></mfrac></mstyle></mrow></math>"])}
          <${Grow} />
          <${Hand}>${t('r² cancels. The size of the sphere does not matter.', html`الـ <bdi dir="ltr">r²</bdi> راحت. حجم الكرة مش فارق.`)}</${Hand}>`),

        page(html`<${Fig} name="ph-gauss-radius" head=${t('Weaker field, larger area, same flux', 'مجال أضعف ومساحة أكبر ونفس الفيض')} />`),

        page(html`
          <${H2}>${t('Many charges, and one outside', 'شحنات كتير، وواحدة بره')}</${H2}>
          ${S('The field is the <b>vector sum</b> of the fields of all the charges, so the fluxes simply add:', 'المجال هو <b>الجمع الاتجاهي</b> لمجالات كل الشحنات، فالفيض بيتجمع عادي:')}
          ${M("<math><mrow><msub><mrow><mi mathvariant=\"normal\">Φ</mi><mspace></mspace></mrow><mi>E</mi></msub><mo>=</mo><mo movablelimits=\"false\">∮</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msub><mover><mi>E</mi><mo stretchy=\"false\" class=\"tml-vec chr-med wbk-med-vec\">→</mo></mover><mn>1</mn></msub><mo>+</mo><msub><mover><mi>E</mi><mo stretchy=\"false\" class=\"tml-vec chr-med wbk-med-vec\">→</mo></mover><mn>2</mn></msub><mo>+</mo><mi>⋯</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>⋅</mo><mi>d</mi><mover><mi>A</mi><mo stretchy=\"false\" class=\"tml-vec chr-lrg wbk-lrg-vec\">→</mo></mover></mrow></math>", "<math><mrow><msub><mrow><mi mathvariant=\"normal\">Φ</mi><mspace></mspace></mrow><mi>E</mi></msub><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><msub><mi>q</mi><mn>1</mn></msub><msub><mi>ε</mi><mn>0</mn></msub></mfrac></mstyle><mo>+</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><msub><mi>q</mi><mn>2</mn></msub><msub><mi>ε</mi><mn>0</mn></msub></mfrac></mstyle><mo>+</mo><mi>⋯</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mo movablelimits=\"false\" lspace=\"0em\" rspace=\"0em\">∑</mo><msub><mi>q</mi><mrow><mi>i</mi><mi>n</mi></mrow></msub></mrow><msub><mi>ε</mi><mn>0</mn></msub></mfrac></mstyle></mrow></math>")}
          <${UL} items=${A ? ['اجمع الشحنات <b>بإشاراتها</b>.', 'الشحنة اللي <b>بره</b> فيضها الكلي <b>صفر</b>: كل خط منها بيدخل بيخرج تاني.', 'بس هي لسه بتغيّر <b>المجال</b> عند نقط السطح ‡.'] : ['Add the charges <b>with their signs</b>.', 'A charge <b>outside</b> gives <b>zero</b> net flux: each of its lines that enters also leaves.', 'It still changes the <b>field</b> at points on the surface ‡.']} />
          <${Grow} />
          <${Hand} red=${true}>${t('E comes from all charges. The net flux comes only from those inside.', 'المجال جاي من كل الشحنات. الفيض الكلي من اللي جوه بس.')}</${Hand}>`),

        two(t('Divided by what?', 'مقسوم على إيه؟'), mq('e-tot', /^Gauss's law states that the total/), mq('e-4pi', /divided by 4πε/)),
        two(t('Read to the last word', 'اقرا لآخر كلمة'), mq('e-swap', /depends on the shape or size/), mq('e-ins', /net charge inside the surface and is independent/)),

        page(html`
          <${Fireside} sub=${t('Tonight: a charge inside and a charge outside (our chat)', 'الليلة: شحنة جوه وشحنة بره (حوار من عندنا)')} />
          <${Chat} names=${A ? ['اللي جوه', 'اللي بره'] : ['Inside', 'Outside']} lines=${A ? [
            [0, 'كل خطوطي بتخرج من السطح. الفيض كله بتاعي.'], [1, 'وأنا كمان خطوطي بتعدّي من السطح!'],
            [0, 'بتعدّي أيوه، بس كل خط بيدخل من ناحية <b>بيخرج</b> من التانية.'], [1, 'يعني مجموعي صفر؟'],
            [0, 'بالظبط: <bdi dir="ltr">q<sub>in</sub></bdi> مش بتعدّك.'], [1, 'بس أنا بغيّر المجال على السطح.'],
            [0, 'ده صح. المجال بييجي منّنا إحنا الاتنين.'], [1, 'طب لو كبّروا السطح لحد ما أبقى جواه؟'],
            [0, 'ساعتها تتحسب، وبإشارتك كمان.']
          ] : [
            [0, 'All my lines leave through the surface. The flux is all mine.'], [1, 'My lines pass through the surface too!'],
            [0, 'They do, but each one that enters on one side <b>leaves</b> on the other.'], [1, 'So my total is zero?'],
            [0, 'Exactly. q<sub>in</sub> does not count you.'], [1, 'But I do change the field on the surface.'],
            [0, 'True. The field comes from both of us.'], [1, 'And if they enlarge the surface until I am in it?'],
            [0, 'Then you count, with your sign.']
          ]} />`),

        page(html`<${Fig} name="ph-gauss-change" head=${t('Example 2.6: what changes the flux?', 'مثال 2.6: إيه اللي بيغيّر الفيض؟')} />`, t('What changes the flux', 'إيه اللي بيغيّر الفيض')),

        page(html`
          <${H2}>${t('The 10-mark question', 'السؤال اللي عليه 10 درجات')}</${H2}>
          <${Box} kind="exam" title=${t('Exam January 2025/26 · Example 2.6', 'امتحان يناير 2025/26 · مثال 2.6')}>${S('A spherical Gaussian surface surrounds a point charge q. Describe what happens to the total flux through the surface <b>and why</b> if: (a) the charge is tripled, (b) the radius is doubled, (c) the surface is changed to a cube, (d) the charge is moved to another location inside, (e) the charge is moved outside.', 'سطح جاوس كرة حوالين شحنة q. إيه اللي بيحصل للفيض الكلي <b>وليه</b> لو: الشحنة بقت 3 أضعاف (a)، نصف القطر اتضاعف (b)، السطح بقى مكعب (c)، الشحنة اتنقلت لمكان تاني جوه (d)، الشحنة طلعت بره (e).')}</${Box}>
          <${Box} kind="pencil">${S('Write your five answers on paper, each with a reason. The model answer is on the next page.', 'اكتب الخمس إجابات على ورقة، وكل واحدة بسببها. الحل النموذجي في الصفحة الجاية.')}</${Box}>
          <${Grow} />
          <${Hand} red=${true}>${t('Write the law first. Then one reason for each part.', 'اكتب القانون الأول. وبعدها سبب لكل فقرة.')}</${Hand}>`),

        page(html`
          <${H2}>${t('The answer to write', 'الإجابة اللي تكتبها')}</${H2}>
          ${M("<math><mrow><msub><mrow><mi mathvariant=\"normal\">Φ</mi><mspace></mspace></mrow><mi>E</mi></msub><mo>=</mo><mo movablelimits=\"false\">∮</mo><mover><mi>E</mi><mo stretchy=\"false\" class=\"tml-vec chr-med wbk-med-vec\">→</mo></mover><mo>⋅</mo><mi>d</mi><mover><mi>A</mi><mo stretchy=\"false\" class=\"tml-vec chr-lrg wbk-lrg-vec\">→</mo></mover><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><msub><mi>q</mi><mrow><mi>i</mi><mi>n</mi></mrow></msub><msub><mi>ε</mi><mn>0</mn></msub></mfrac></mstyle></mrow></math>")}
          ${TB('34px 88px 1fr', A ? [['', 'الفيض', 'ليه'], ['a', '<b>3 أضعاف</b>', 'بيتناسب مع كمية الشحنة جوه السطح'], ['b', 'مش بيتغيّر', 'كل الخطوط بتعدّي من الكرة مهما كان نصف قطرها'], ['c', 'مش بيتغيّر', 'كل الخطوط بتعدّي من السطح مهما كان شكله'], ['d', 'مش بيتغيّر', 'القانون بيهمه الشحنة الكلية جوه، مش مكانها'], ['e', '<b>صفر</b>', 'مفيش شحنة جوه السطح']] : [['', 'The flux', 'Why'], ['a', '<b>is tripled</b>', 'it is proportional to the amount of charge inside'], ['b', 'no change', 'all the lines pass through the sphere, regardless of its radius'], ['c', 'no change', 'all the lines pass through the surface, regardless of its shape'], ['d', 'no change', 'the law refers to the total charge enclosed, regardless of where it is'], ['e', '<b>zero</b>', 'q<sub>in</sub> = 0']])}
          <${Grow} />
          <${Hand}>${t('Parts a to d are Example 2.6. The exam added part e.', html`الفقرات من a لـ d هي مثال 2.6. والامتحان زوّد e.`)}</${Hand}>`),

        page(html`
          <${H2}>${t('One idea, four exams', 'فكرة واحدة في أربع امتحانات')}</${H2}>
          <${Talk} who="lens">${X('I asked it three times as a True sentence. In January 2025/26 I <b>swapped the two halves</b>.', 'سألتها تلات مرات كجملة صح. وفي يناير 2025/26 <b>بدّلت النصّين</b> مع بعض.')}</${Talk}>
          <${Talk} who="dev" flip=${true}>${X('So I look for one thing: does the flux depend on the <b>charge inside</b>? Then it is True.', 'يبقى أدوّر على حاجة واحدة: الفيض بيعتمد على <b>الشحنة اللي جوه</b>؟ تبقى صح.')}</${Talk}>
          <div className="hf-phy3-d"><${Box} kind="exam">${mq('e-enc', /net charge enclosed by the surface/)}</${Box}></div>`),

        page(html`
          <${H2}>${t('Example 2.7: the extra number', 'مثال 2.7: رقم زيادة')}</${H2}>
          ${S('Flux through a sphere of radius 2 m with +1 µC at its centre?', 'الفيض من كرة نصف قطرها <bdi dir="ltr">2 m</bdi> وفي مركزها <bdi dir="ltr">+1 µC</bdi>؟')}
          ${M("<span class=\"mw\"><math><msub><mrow><mi mathvariant=\"normal\">Φ</mi><mspace></mspace></mrow><mi>E</mi></msub></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>1</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>6</mn></mrow></msup></mrow><mrow><mn>8.85</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>12</mn></mrow></msup></mrow></mfrac></mstyle></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>1.13</mn><mo>×</mo><msup><mn>10</mn><mn>5</mn></msup><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow><mo>⋅</mo><msup><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow><mn>2</mn></msup><mi>/</mi><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow></mrow></math></span>")}
          ${S('The radius is <b>not used</b>. (The book prints 113.4 × 10³; the division gives 113.0 × 10³ ‡.)', 'نصف القطر <b>مش بنستخدمه</b>. (الكتاب كاتب <bdi dir="ltr">113.4 × 10³</bdi> والقسمة بتطلع <bdi dir="ltr">113.0 × 10³</bdi> ‡.)')}
          <div className="hf-phy3-d"><${Box} kind="exam">${mq('x-27', /radius of 2 m/)}</${Box}></div>`),

        page(html`
          <${H2}>${t('Sheet 2, Q12: a shell and half a shell', 'شيت 2 س12: قشرة ونص قشرة')}</${H2}>
          <${Svg} h=${128} label="A charge at the centre of a shell; half of the lines pass through the upper half">
            <path d="M118 64A46 46 0 0 1 210 64Z" fill="var(--hf-grey)" /><circle cx="164" cy="64" r="46" className="hf-phy3-w" /><path d="M96 64H232" stroke="var(--ink)" strokeWidth="1.2" strokeDasharray="4 4" />
            ${[22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5].map(d => { const a = d * Math.PI / 180; return html`<g key=${d}>${Arw(164 + 11 * Math.cos(a), 64 - 11 * Math.sin(a), 164 + 62 * Math.cos(a), 64 - 62 * Math.sin(a), '', 7)}</g>`; })}${Chg(164, 64)}${tx(8, 34, '12 µC', 'r')}${tx(240, 34, 'half: Φ/2', 'k')}</${Svg}>
          ${S('A charge of 12 µC at the centre of a spherical shell of radius 22 cm. Flux through (a) the shell, (b) any hemisphere of it?', 'شحنة <bdi dir="ltr">12 µC</bdi> في مركز قشرة كروية نصف قطرها <bdi dir="ltr">22 cm</bdi>. الفيض من القشرة كلها؟ ومن أي نص كرة منها؟')}
          ${Sol(['The whole shell. The radius is not needed:', 'القشرة كلها، ومن غير نصف القطر:', "<math><mrow><msub><mrow><mi mathvariant=\"normal\">Φ</mi><mspace></mspace></mrow><mi>E</mi></msub><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>12</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>6</mn></mrow></msup></mrow><mrow><mn>8.85</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>12</mn></mrow></msup></mrow></mfrac></mstyle></mrow></math>", "<math><mrow><mo>=</mo><mn>1.36</mn><mo>×</mo><msup><mn>10</mn><mn>6</mn></msup><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow><mo>⋅</mo><msup><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow><mn>2</mn></msup><mi>/</mi><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow></mrow></math>"], ['The charge is at the centre, so half of the lines go through each half:', 'الشحنة في المركز، فنص الخطوط بيعدّي من كل نص:', "<math><mrow><msub><mrow><mi mathvariant=\"normal\">Φ</mi><mspace></mspace></mrow><mrow><mi>h</mi><mi>a</mi><mi>l</mi><mi>f</mi></mrow></msub><mo>=</mo><mn>6.78</mn><mo>×</mo><msup><mn>10</mn><mn>5</mn></msup><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow><mo>⋅</mo><msup><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow><mn>2</mn></msup><mi>/</mi><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow></mrow></math>"])}`, t('Sheet 2: Gauss', 'شيت 2: جاوس')),

        two(t('All of it, or half?', 'كله ولا نصه؟'), mq('s-shell', /through the surface of the shell/), mq('s-hemi', /hemispherical/), undefined, sh),

        page(html`<${Fig} name="ph-four-surfaces" head=${t('Q13: tap each surface', 'س13: اضغط على كل سطح')} />`),

        page(html`<${H2}>${t('Q13 on paper', 'س13 على الورق')}</${H2}><div className="hf-phy3-d"><${Box} kind="exam" title=${sh}>${mq('s-four', /Four closed/)}</${Box}></div>
          <${Box} kind="watch">${S('S₂ and S₄ are both zero, for <b>different reasons</b>: in S₂ the charges cancel, in S₄ there is no charge. And zero net flux does not mean E = 0 on the surface ‡.', 'السطحين <bdi dir="ltr">S₂</bdi> و <bdi dir="ltr">S₄</bdi> الاتنين صفر <b>لسببين مختلفين</b>: في الأول الشحنات لاشت بعض، وفي التاني مفيش شحنة أصلًا. والفيض الصفر مش معناه إن المجال صفر على السطح ‡.')}</${Box}>`),

        page(html`
          <${H2}>${t('Q14: one face of a cube', 'س14: وش واحد من مكعب')}</${H2}>
          <${Svg} h=${122} label="A cube with plus 5 microcoulomb at its centre and six charges of minus 1 microcoulomb around it">
            <path d="M112 34H190V112H112ZM112 34L140 10H218L190 34M218 10V88L190 112" className="hf-phy3-w" /><path d="M140 10V88H218M140 88L112 112" fill="none" stroke="var(--graphite)" strokeWidth="1.1" strokeDasharray="4 4" />
            ${[[165, 61, 0], [137, 61, 1], [193, 61, 1], [165, 33, 1], [165, 89, 1], [153, 72, 1], [177, 50, 1]].map(([x, y, n], j) => html`<g key=${j}>${Chg(x, y, !!n, n ? 6 : 9)}</g>`)}${tx(228, 50, 'Q = +5 µC', 'r')}${tx(228, 72, '6 × (−1 µC)', 'r')}</${Svg}>
          ${S('Q = 5 µC at the centre of a cube of edge 0.1 m. Six charges of −1.00 µC sit symmetrically around it, inside the cube. Flux through <b>one face</b>?', 'شحنة <bdi dir="ltr">5 µC</bdi> في مركز مكعب ضلعه <bdi dir="ltr">0.1 m</bdi>، وحواليها جوه المكعب ست شحنات <bdi dir="ltr">−1.00 µC</bdi> بتماثل. الفيض من <b>وش واحد</b>؟')}
          ${Sol(['Net charge inside:', 'محصلة الشحنة جوه:', "<math><mrow><msub><mi>q</mi><mrow><mi>i</mi><mi>n</mi></mrow></msub><mo>=</mo><mn>5</mn><mo>+</mo><mn>6</mn><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>1.00</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>1.00</mn><mtext> </mtext><mpadded lspace=\"0\"><mi>μC</mi></mpadded></mrow></math>"], ['The whole cube:', 'المكعب كله:', "<span class=\"mw\"><math><msub><mrow><mi mathvariant=\"normal\">Φ</mi><mspace></mspace></mrow><mi>E</mi></msub></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>1.00</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>6</mn></mrow></msup></mrow><mrow><mn>8.85</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>12</mn></mrow></msup></mrow></mfrac></mstyle></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>1.13</mn><mo>×</mo><msup><mn>10</mn><mn>5</mn></msup></mrow></math></span>"], ['One face takes one-sixth, by symmetry:', 'الوش الواحد بياخد السدس بالتماثل:', "<math><mrow><msub><mrow><mi mathvariant=\"normal\">Φ</mi><mspace></mspace></mrow><mrow><mi>f</mi><mi>a</mi><mi>c</mi><mi>e</mi></mrow></msub><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>1.88</mn><mo>×</mo><msup><mn>10</mn><mn>4</mn></msup><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow><mo>⋅</mo><msup><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow><mn>2</mn></msup><mi>/</mi><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow></mrow></math>"])}`),

        page(html`<${H2}>${t('Your turn on the cube', 'دورك في المكعب')}</${H2}><div className="hf-phy3-d"><${Box} kind="exam" title=${sh}>${mq('s-face', /six other identical/)}</${Box}></div>
          <${Hand}>${t('The minus sign: the net flux goes into the cube. The edge 0.1 m is not used.', 'السالب معناه إن الفيض داخل المكعب. وطول الضلع مش بنستخدمه.')}</${Hand}>`),

        page(html`
          <${H1}>${t('Now use it to find E', 'استخدمه بقى وهات المجال')}</${H1}>
          ${S('Gauss\'s law gives the <b>flux</b> for any closed surface. With symmetry it also gives the <b>field</b>. The method has four steps:', 'قانون جاوس بيدّي <b>الفيض</b> لأي سطح مقفول. ومع التماثل بيدّي <b>المجال</b> كمان. الطريقة أربع خطوات:')}
          ${Sol(['<b>Choose</b> a gaussian surface with the symmetry of the charge, so that E is constant on it.', '<b>اختار</b> سطح جاوس له نفس تماثل الشحنة، عشان المجال يبقى ثابت عليه.'], ['<b>Write the flux</b> as E times the area where θ = 0.', '<b>اكتب الفيض</b>: المجال في المساحة اللي الزاوية عندها صفر.'], ['<b>Find the charge inside</b>, q<sub>in</sub>.', '<b>هات الشحنة اللي جوه</b> السطح.'], ['<b>Put</b> flux = q<sub>in</sub>/ε₀ and solve for E.', '<b>ساوي</b> الفيض بـ <bdi dir="ltr">q<sub>in</sub>/ε₀</bdi> وهات المجال.'])}
          ${TB('1fr 1fr', A ? [['الشحنة', 'سطح جاوس'], ['كرة', 'كرة'], ['قضيب طويل', 'أسطوانة'], ['لوح', 'أسطوانة بتعدّي من اللوح']] : [['Charge', 'Gaussian surface'], ['sphere', 'sphere'], ['long rod', 'cylinder'], ['sheet or plate', 'cylinder through it']])}`, t('Finding E', 'إيجاد المجال')),

        page(html`
          <${H2}>${t('Solid sphere, outside: r > a', html`كرة مصمتة، من بره <bdi dir="ltr">${'r > a'}</bdi>`)}</${H2}>
          <${Svg} h=${126} label="Figure 2.6a: a charged solid sphere of radius a inside a gaussian sphere of radius r">
            <circle cx="150" cy="63" r="34" className="hf-phy3-c" /><circle cx="150" cy="63" r="58" className="hf-phy3-gs" /><circle cx="150" cy="63" r="2.6" fill="var(--ink)" /><path d="M150 63L174 39M150 63L98 37" className="hf-phy3-w" />${tx(166, 62, 'a', 'i')}${tx(106, 58, 'r', 'i')}${tx(216, 30, 'gaussian', '')}${tx(216, 48, 'sphere', '')}${Arw(208, 63, 262, 63)}${tx(268, 68, 'E', 'k i')}</${Svg}>
          ${S('An <b>insulating</b> solid sphere of radius a has a charge Q spread uniformly in its volume. On a sphere of radius r around it E is constant, and <b>all</b> of Q is inside:', 'كرة مصمتة <b>عازلة</b> نصف قطرها a وشحنتها Q متوزعة بانتظام في حجمها. على كرة نصف قطرها r حواليها المجال ثابت، و <b>كل</b> الشحنة جوه:')}
          ${M("<math><mrow><mi>E</mi><mspace width=\"0.1667em\"></mspace><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>4</mn><mi>π</mi><msup><mi>r</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mi>Q</mi><msub><mi>ε</mi><mn>0</mn></msub></mfrac></mstyle></mrow></math>", "<math><mrow><mi>E</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mi>Q</mi><mrow><mn>4</mn><mi>π</mi><msub><mi>ε</mi><mn>0</mn></msub><msup><mi>r</mi><mn class=\"tml-sml-pad\">2</mn></msup></mrow></mfrac></mstyle><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><msub><mi>k</mi><mi>e</mi></msub><mi>Q</mi></mrow><msup><mi>r</mi><mn class=\"tml-sml-pad\">2</mn></msup></mfrac></mstyle></mrow></math>")}
          <${Grow} />
          <${Hand}>${t('Same as a point charge Q at the centre.', 'زي شحنة نقطية Q في المركز بالظبط.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Inside: r < a', html`من جوه <bdi dir="ltr">${'r < a'}</bdi>`)}</${H2}>
          <${Svg} h=${112} label="Figure 2.6b: a gaussian sphere of radius r inside the charged sphere of radius a">
            <circle cx="150" cy="56" r="51" className="hf-phy3-c" /><circle cx="150" cy="56" r="29" fill="color-mix(in srgb, var(--hf-red) 26%, var(--paper))" /><circle cx="150" cy="56" r="29" className="hf-phy3-gs" /><circle cx="150" cy="56" r="2.6" fill="var(--ink)" /><path d="M150 56L171 36M150 56L186 92" className="hf-phy3-w" />${tx(150, 45, 'r', 'i')}${tx(180, 80, 'a', 'i')}${tx(212, 36, 'gaussian', '')}${tx(212, 54, 'sphere', '')}</${Svg}>
          ${S('Now the gaussian sphere holds <b>less than Q</b>. With ρ the charge per unit volume:', 'دلوقتي سطح جاوس جواه <b>أقل من Q</b>. والرمز ρ هو الشحنة في وحدة الحجم:')}
          ${M("<math><mrow><msub><mi>q</mi><mrow><mi>i</mi><mi>n</mi></mrow></msub><mo>=</mo><mi>ρ</mi><mspace width=\"0.1667em\"></mspace><mstyle displaystyle=\"false\" scriptlevel=\"0\"><mfrac><mn>4</mn><mn>3</mn></mfrac></mstyle><mi>π</mi><msup><mi>r</mi><mn class=\"tml-sml-pad\">3</mn></msup></mrow></math>", "<math><mrow><mi>E</mi><mspace width=\"0.1667em\"></mspace><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>4</mn><mi>π</mi><msup><mi>r</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mi>ρ</mi><mspace width=\"0.1667em\"></mspace><mfrac><mn>4</mn><mn>3</mn></mfrac><mi>π</mi><msup><mi>r</mi><mn class=\"tml-sml-pad\">3</mn></msup></mrow><msub><mi>ε</mi><mn>0</mn></msub></mfrac></mstyle></mrow></math>", "<math><mrow><mi>E</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mi>ρ</mi><mi>r</mi></mrow><mrow><mn>3</mn><msub><mi>ε</mi><mn>0</mn></msub></mrow></mfrac></mstyle></mrow></math>")}
          <${Grow} />
          <${Box} kind="watch">${S('The book prints 4ρr/3ε₀ in the middle line. The 4 cancels: the slides print ρr/3ε₀, and the final equation is the same.', 'الكتاب كاتب في السطر اللي في النص <bdi dir="ltr">4ρr/3ε₀</bdi>. الـ 4 بتروح: السلايد كاتب <bdi dir="ltr">ρr/3ε₀</bdi>، والمعادلة الأخيرة واحدة.')}</${Box}>`),

        page(html`
          <${H2}>${t('Put Q back', 'رجّع الـ Q')}</${H2}>
          ${S('ρ is the total charge over the total volume. Substitute:', 'الرمز ρ هو الشحنة كلها على الحجم كله. عوّض:')}
          ${M("<math><mrow><mi>ρ</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mi>Q</mi><mrow><mfrac><mn>4</mn><mn>3</mn></mfrac><mi>π</mi><msup><mi>a</mi><mn>3</mn></msup></mrow></mfrac></mstyle></mrow></math>", "<math><mrow><mi>E</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mi>Q</mi><mi>r</mi></mrow><mrow><mn>4</mn><mi>π</mi><msub><mi>ε</mi><mn>0</mn></msub><msup><mi>a</mi><mn>3</mn></msup></mrow></mfrac></mstyle><mo>=</mo><msub><mi>k</mi><mi>e</mi></msub><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mi>Q</mi><msup><mi>a</mi><mn>3</mn></msup></mfrac></mstyle><mspace width=\"0.1667em\"></mspace><mi>r</mi></mrow></math>")}
          ${S('Inside, the field is <b>proportional to r</b>, and it goes to 0 at the centre. At the <b>surface</b> both laws agree:', 'جوه الكرة المجال <b>بيتناسب طرديًا مع r</b>، وبيوصل لصفر في المركز. وعلى <b>السطح</b> القانونين بيتفقوا:')}
          ${M("<math><mrow><mi>E</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><msub><mi>k</mi><mi>e</mi></msub><mi>Q</mi></mrow><msup><mi>a</mi><mn>2</mn></msup></mfrac></mstyle><mspace width=\"1em\"></mspace><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>r</mi><mo>=</mo><mi>a</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>")}
          <${Grow} />
          <${Box} kind="watch">${S('The section title in the book says "spherical <b>conductors</b>". The text, the figures and the results are for an <b>insulating</b> sphere ‡.', 'عنوان الجزء ده في الكتاب كاتب <bdi dir="ltr">"spherical conductors"</bdi>. لكن الكلام والرسومات والنتايج لكرة <b>عازلة</b> ‡.')}</${Box}>`),

        page(html`<${Fig} name="ph-gauss-sphere" head=${t('From the centre to 80 cm', 'من المركز لحد 80 سم')} />`),

        page(html`
          <${H2}>${t('Example 2.8: compare r with a first', 'مثال 2.8: قارن r بـ a الأول')}</${H2}>
          ${S('Solid sphere, a = 40.0 cm, Q = 26.0 µC (also Sheet 2, Q15). Find E at (a) 0, (b) 10.0, (c) 40.0 and (d) 60.0 cm from the centre.', 'كرة مصمتة (وهي كمان س15 في شيت 2): <span class="ltr">a = 40.0 cm,  Q = 26.0 µC</span>هات المجال على بعد 0 و 10 و 40 و 60 سم من المركز.')}
          ${Sol(['<b>r = 0:</b> no charge inside, so E = 0.', '<b>في المركز:</b> مفيش شحنة جوه، فالمجال صفر.'], ['<b>r = 0.1 &lt; 0.4:</b> inside.', '<b>عند 0.1:</b> أقل من 0.4، يعني جوه.', "<math><mrow><mi>E</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><msub><mi>k</mi><mi>e</mi></msub><mi>Q</mi><mspace width=\"0.1667em\"></mspace><mi>r</mi></mrow><msup><mi>a</mi><mn>3</mn></msup></mfrac></mstyle></mrow></math>", "<math><mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>8.99</mn><mo>×</mo><msup><mn>10</mn><mn>9</mn></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>26</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>6</mn></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.1</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.4</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mn>3</mn></msup></mfrac></mstyle></mrow></math>", "<math><mrow><mi>E</mi><mo>=</mo><mn>3.65</mn><mo>×</mo><msup><mn>10</mn><mn>5</mn></msup><mo>=</mo><mn>365</mn><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">k</mi><mspace></mspace></mrow><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow><mi>/</mi><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow></mrow></math>"])}
          <${Grow} />
          <${Box} kind="watch">${S('The book prints (0.1)² in this line. It must be 0.1, as in the slides: only then is the result 365.', 'الكتاب كاتب <bdi dir="ltr">(0.1)²</bdi> في السطر ده. الصح 0.1 بس زي السلايد، وبيها بس الناتج يطلع 365.')}</${Box}>`, t('Example 2.8', 'مثال 2.8')),

        page(html`
          <${H2}>${t('Example 2.8, the other two', 'مثال 2.8: الاتنين الباقيين')}</${H2}>
          ${Sol(['<b>r = 0.4 = a:</b> at the surface.', '<b>عند 0.4:</b> على السطح بالظبط.', "<span class=\"mw\"><math><mi>E</mi></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>8.99</mn><mo>×</mo><msup><mn>10</mn><mn>9</mn></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>26</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>6</mn></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.4</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mn>2</mn></msup></mfrac></mstyle></mrow></math></span>", "<math><mrow><mi>E</mi><mo>=</mo><mn>1.46</mn><mo>×</mo><msup><mn>10</mn><mn>6</mn></msup><mo>=</mo><mn>1.46</mn><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">M</mi><mspace></mspace></mrow><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow><mi>/</mi><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow></mrow></math>"], ['<b>r = 0.6 &gt; 0.4:</b> outside.', '<b>عند 0.6:</b> أكبر من 0.4، يعني بره.', "<span class=\"mw\"><math><mi>E</mi></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>8.99</mn><mo>×</mo><msup><mn>10</mn><mn>9</mn></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>26</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>6</mn></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.6</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mn>2</mn></msup></mfrac></mstyle></mrow></math></span>", "<math><mrow><mi>E</mi><mo>=</mo><mn>6.49</mn><mo>×</mo><msup><mn>10</mn><mn>5</mn></msup><mo>=</mo><mn>649</mn><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">k</mi><mspace></mspace></mrow><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow><mi>/</mi><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow></mrow></math>"])}
          ${S('Direction: <b>radially outward</b>, because Q is positive.', 'الاتجاه: <b>لبره في اتجاه نصف القطر</b>، لأن الشحنة موجبة.')}
          <${Grow} />
          <${Box} kind="watch">${S('<b>649, not 469.</b> The book and the question bank (Q27, key C) print 469: two digits are swapped. The slides, the solved sheet and the exam papers print 649. If a paper shows only 469, that is the choice they mean.', '<b>الصح 649 مش 469.</b> الكتاب والبنك (س27، المفتاح C) كاتبين 469: رقمين اتبدلوا. السلايد والشيت المحلول والامتحانات كاتبين 649. لو ورقتك فيها 469 بس، يبقى هي اللي يقصدوها.')}</${Box}>`),

        two(t('Question bank: inside and surface', 'البنك: جوه وعلى السطح'), mq('b-10', /at 10 cm/), mq('b-40', /at 40 cm/)),
        two(t('Past exams: outside, twice', 'الامتحانات: بره، مرتين'), mq('e-06', /radius 0\.4 m/), mq('e-60', /at 60 cm/)),
        page(html`<${H2}>${t('New numbers, same sphere', 'أرقام جديدة ونفس الفكرة')}</${H2}><div className="hf-phy3-d"><${Box} kind="exam">${mq('e-03', /radius 0\.3m/)}</${Box}></div><${Box} kind="exam" title=${prac}>${pq('p-lin', /directly proportional to the distance/)}</${Box}>`),

        page(html`
          <${H2}>${t('Q15 in the book: a = 50 cm', html`س15 في الكتاب: <bdi dir="ltr">a = 50 cm</bdi>`)}</${H2}>
          ${S('The book\'s own sheet has the same Q = 26 µC with a = 50 cm, at 0, 20, 50 and 60 cm.', 'الشيت اللي جوه الكتاب فيه نفس الشحنة <bdi dir="ltr">26 µC</bdi> بس <bdi dir="ltr">a = 50 cm</bdi>، والمسافات 0 و 20 و 50 و 60 سم.')}
          ${Sol(['Centre: E = 0.', 'المركز: المجال صفر.'], ['20 cm, inside:', 'عند 20 سم، جوه:', "<span class=\"mw\"><math><mi>E</mi></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>8.99</mn><mo>×</mo><msup><mn>10</mn><mn>9</mn></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>26</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>6</mn></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.2</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.5</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mn>3</mn></msup></mfrac></mstyle></mrow></math></span>", "<math><mrow><mi>E</mi><mo>=</mo><mn>374</mn><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">k</mi><mspace></mspace></mrow><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow><mi>/</mi><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow></mrow></math>"], ['50 cm, surface:', 'عند 50 سم، على السطح:', "<span class=\"mw\"><math><mi>E</mi></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>8.99</mn><mo>×</mo><msup><mn>10</mn><mn>9</mn></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>26</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>6</mn></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.5</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mn>2</mn></msup></mfrac></mstyle></mrow></math></span>", "<math><mrow><mi>E</mi><mo>=</mo><mn>935</mn><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">k</mi><mspace></mspace></mrow><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow><mi>/</mi><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow></mrow></math>"], ['60 cm, outside: 649 kN/C again.', 'عند 60 سم، بره: <bdi dir="ltr">649 kN/C</bdi> تاني.'])}
          <${Grow} />
          <${Hand}>${t('Outside, only Q and r matter, not a.', 'بره الكرة اللي بيفرق الشحنة و r بس، مش a.')}</${Hand}>`),

        page(html`
          <${Interview} title=${t('A gaussian surface speaks', 'حوار مع سطح جاوس')} sub=${t('Our interview. The facts are the lecture\'s.', 'الحوار من عندنا، والمعلومات من المحاضرة.')} lines=${A ? [
            ['إحنا', 'إنت معمول من إيه؟'], ['هو', 'ولا حاجة. أنا سطح مقفول <b>إنتو اللي بتختاروه</b>.'],
            ['إحنا', 'وبتختار شكلك إزاي؟'], ['هو', 'على <b>تماثل الشحنة</b>، عشان المجال يبقى ثابت عليّا وأعرف أطلّعه بره التكامل.'],
            ['إحنا', 'ولو شكلك غلط، القانون يبطل؟'], ['هو', 'لا، الفيض برضه <bdi dir="ltr">q<sub>in</sub>/ε₀</bdi>. بس مش هتعرف تجيب المجال مني بسهولة.'],
            ['إحنا', 'والمجال بنحسبه فين؟'], ['هو', '<b>عليّا أنا</b>. عشان كده بعدّي من النقطة اللي عايزينها.']
          ] : [
            ['Us', 'What are you made of?'], ['Him', 'Nothing. I am a closed surface that <b>you choose</b>.'],
            ['Us', 'How do we choose your shape?'], ['Him', 'By the <b>symmetry of the charge</b>, so that E is constant on me and comes out of the integral.'],
            ['Us', 'And with a bad shape the law fails?'], ['Him', 'No, the flux is still q<sub>in</sub>/ε₀. You just cannot get E from me easily.'],
            ['Us', 'Where is the E that we find?'], ['Him', '<b>On me.</b> That is why I pass through the point you ask about.']
          ]} />`),

        page(html`
          <${H1}>${t('The infinite rod', 'القضيب اللا نهائي')}</${H1}>
          ${S('A rod of infinite length, charge per unit length λ (C/m). Find E at distance r. Gaussian surface: a <b>cylinder</b> of radius r and length ℓ (Figure 2.7).', 'قضيب طوله لا نهائي وشحنة وحدة الطول λ (وحدتها <bdi dir="ltr">C/m</bdi>). هات المجال على بعد r. سطح جاوس: <b>أسطوانة</b> نصف قطرها r وطولها ℓ (شكل 2.7).')}
          ${Sol(['Charge inside:', 'الشحنة جوه:', "<math><mrow><mo movablelimits=\"false\">∑</mo><msub><mi>q</mi><mrow><mi>i</mi><mi>n</mi></mrow></msub><mo>=</mo><mi>λ</mi><mi>ℓ</mi></mrow></math>"], ['Curved surface only: E is along dA and constant, area 2πrℓ. The two ends give no flux: E is parallel to them.', 'السطح الجانبي بس: المجال مع dA وثابت، والمساحة <bdi dir="ltr">2πrℓ</bdi>. القاعدتين فيضهم صفر: المجال موازي لسطحهم.'], ['Gauss:', 'قانون جاوس:', "<math><mrow><mi>E</mi><mspace width=\"0.1667em\"></mspace><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>2</mn><mi>π</mi><mi>r</mi><mi>ℓ</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mi>λ</mi><mi>ℓ</mi></mrow><msub><mi>ε</mi><mn>0</mn></msub></mfrac></mstyle></mrow></math>", "<math><mrow><mi>E</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mi>λ</mi><mrow><mn>2</mn><mi>π</mi><msub><mi>ε</mi><mn>0</mn></msub><mi>r</mi></mrow></mfrac></mstyle><mo>=</mo><mn>2</mn><msub><mi>k</mi><mi>e</mi></msub><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mi>λ</mi><mi>r</mi></mfrac></mstyle></mrow></math>"])}
          <${Grow} />
          <${Hand} red=${true}>${t('It falls as 1/r, not 1/r².', html`المجال بيقل مع <bdi dir="ltr">1/r</bdi> مش <bdi dir="ltr">1/r²</bdi>.`)}</${Hand}>`, t('The rod', 'القضيب')),

        page(html`<${Fig} name="ph-gauss-rod" head=${t('Figure 2.7: which part of the cylinder counts?', 'شكل 2.7: أنهي جزء من الأسطوانة بيتحسب؟')} />`),

        page(html`
          <${H2}>${t('Slide example: the filament', 'مثال السلايد: الفتيلة')}</${H2}>
          ${S('A long, straight filament has 90 µC/m. Find E at (a) 10.0 cm, (b) 20.0 cm and (c) 100 cm from it, measured perpendicular to its length.', 'فتيلة طويلة مستقيمة عليها <bdi dir="ltr">90 µC/m</bdi>. هات المجال على بعد <bdi dir="ltr">10.0 cm</bdi> و <bdi dir="ltr">20.0 cm</bdi> و <bdi dir="ltr">100 cm</bdi>، والمسافة عمودي على طولها.')}
          ${Sol(['Rod law, r in metres. At 10.0 cm:', 'قانون القضيب والمسافة بالمتر. عند <bdi dir="ltr">10.0 cm</bdi>:', "<span class=\"mw\"><math><mi>E</mi></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>2</mn><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>8.99</mn><mo>×</mo><msup><mn>10</mn><mn>9</mn></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>90</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>6</mn></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow><mn>0.100</mn></mfrac></mstyle></mrow></math></span>", "<span class=\"mw\"><math><mi>E</mi></math> <math><mrow><mrow></mrow><mo>=</mo><mn>1.62</mn><mo>×</mo><msup><mn>10</mn><mn>7</mn></msup><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow><mi>/</mi><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>16.2</mn><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">M</mi><mspace></mspace></mrow><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow><mi>/</mi><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow></mrow></math></span>"], ['At 20.0 cm, twice as far, half the field:', 'عند <bdi dir="ltr">20.0 cm</bdi>، ضعف المسافة ونص المجال:', "<math><mrow><mi>E</mi><mo>=</mo><mn>8.09</mn><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">M</mi><mspace></mspace></mrow><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow><mi>/</mi><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow></mrow></math>"], ['At 100 cm, ten times as far, one tenth:', 'عند <bdi dir="ltr">100 cm</bdi>، عشر أضعاف المسافة وعُشر المجال:', "<math><mrow><mi>E</mi><mo>=</mo><mn>1.62</mn><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">M</mi><mspace></mspace></mrow><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow><mi>/</mi><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow></mrow></math>"])}
          <${Grow} />
          <${Hand}>${t('Compute once, then use 1/r.', html`احسب مرة، وبعدها استخدم <bdi dir="ltr">1/r</bdi>.`)}</${Hand}>`),

        one(t('The filament as a choice question', 'الفتيلة كسؤال اختياري'), mq('l-fil', /long, straight filament/), undefined, t('Lecture example', 'مثال المحاضرة')),

        page(html`
          <${H2}>${t('Sheet 2, Q16: a cylindrical shell', 'شيت 2 س16: قشرة أسطوانية')}</${H2}>
          ${S('Radius 7.0 cm, length 240 cm, charge uniform on the curved surface. The field 19.0 cm from the axis is 36 kN/C. Find (a) the net charge, (b) E at 4.0 cm from the axis.', 'نصف القطر <bdi dir="ltr">7.0 cm</bdi> والطول <bdi dir="ltr">240 cm</bdi> والشحنة منتظمة على السطح الجانبي. المجال على بعد <bdi dir="ltr">19.0 cm</bdi> من المحور <bdi dir="ltr">36 kN/C</bdi>. هات الشحنة، والمجال على بعد <bdi dir="ltr">4.0 cm</bdi>.')}
          ${Sol(['The point is outside, and the shell is long: use the rod law.', 'النقطة بره والقشرة طويلة: استخدم قانون القضيب.', "<span class=\"mw\"><math><mi>λ</mi></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mi>E</mi><mspace width=\"0.1667em\"></mspace><mi>r</mi></mrow><mrow><mn>2</mn><msub><mi>k</mi><mi>e</mi></msub></mrow></mfrac></mstyle></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>3.6</mn><mo>×</mo><msup><mn>10</mn><mn>4</mn></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.190</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow><mrow><mn>2</mn><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>8.99</mn><mo>×</mo><msup><mn>10</mn><mn>9</mn></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></mfrac></mstyle></mrow></math></span>", "<math><mrow><mi>λ</mi><mo>=</mo><mn>3.80</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>7</mn></mrow></msup><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow><mi>/</mi><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow></mrow></mrow></math>"], ['Times the length 2.40 m:', 'اضرب في الطول <bdi dir="ltr">2.40 m</bdi>:', "<math><mrow><mi>Q</mi><mo>=</mo><mi>λ</mi><mi>L</mi><mo>=</mo><mn>9.13</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>7</mn></mrow></msup><mtext> </mtext><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow><mo>=</mo><mn>913</mn><mtext> </mtext><mpadded lspace=\"0\"><mi>nC</mi></mpadded></mrow></math>"], ['4.0 &lt; 7.0, inside the shell: q<sub>in</sub> = 0, so <b>E = 0</b>.', 'الـ 4 أقل من 7، يعني جوه القشرة. مفيش شحنة جوه السطح، فالمجال <b>صفر</b>.'])}
          <${Grow} />
          <${Hand}>${t('All the charge is on the wall. A smaller cylinder holds none.', 'الشحنة كلها على الجدار. الأسطوانة الأصغر فاضية.')}</${Hand}>`),

        one(t('Q16 (a)', html`س16 <bdi dir="ltr">(a)</bdi>`), mq('s-cyl', /Find the net charge on the shell/), undefined, sh),
        page(html`<${H2}>${t('Q16 (b), and one of ours', html`س16 <bdi dir="ltr">(b)</bdi> وواحدة من عندنا`)}</${H2}><div className="hf-phy3-d"><${Box} kind="exam" title=${sh}>${mq('s-cyl2', /4\.0 cm from the axis/)}</${Box}></div>
          <${Box} kind="pencil" title=${t('Your turn (ours)', 'دورك (من عندنا)')}>${S('A long rod with λ = 6 × 10<sup>−9</sup> C/m. E at 0.3 m?', 'قضيب طويل <bdi dir="ltr">λ = 6 × 10<sup>−9</sup> C/m</bdi>. المجال على بعد <bdi dir="ltr">0.3 m</bdi>؟')}
            <${Reveal} id="rod">${M("<span class=\"mw\"><math><mi>E</mi></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>2</mn><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>8.99</mn><mo>×</mo><msup><mn>10</mn><mn>9</mn></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>6</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>9</mn></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow><mn>0.3</mn></mfrac></mstyle></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>360</mn><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow><mi>/</mi><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow></mrow></math></span>")}</${Reveal}></${Box}>`),

        page(html`
          <${H1}>${t('The insulating sheet', 'اللوح العازل')}</${H1}>
          ${S('A thin infinite <b>insulating</b> sheet, charge per unit area σ (C/m²). Gaussian surface: a <b>cylinder</b> of base area A that passes through the sheet (Figure 2.8).', 'لوح رفيع <b>عازل</b> لا نهائي، وشحنة وحدة المساحة σ (وحدتها <bdi dir="ltr">C/m²</bdi>). سطح جاوس: <b>أسطوانة</b> مساحة قاعدتها A بتعدّي من اللوح (شكل 2.8).')}
          ${Sol(['Curved side: E runs along it. Flux <b>zero</b>.', 'الجنب: المجال ماشي بمحاذاته. الفيض <b>صفر</b>.'], ['Two ends: E is parallel to dA, so each gives EA.', 'القاعدتين: المجال موازي للمتجه dA، فكل واحدة بتدّي <bdi dir="ltr">EA</bdi>.', "<math><mrow><msub><mrow><mi mathvariant=\"normal\">Φ</mi><mspace></mspace></mrow><mi>E</mi></msub><mo>=</mo><mn>2</mn><mi>E</mi><mi>A</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mi>σ</mi><mi>A</mi></mrow><msub><mi>ε</mi><mn>0</mn></msub></mfrac></mstyle></mrow></math>"], ['So:', 'يبقى:', "<math><mrow><mi>E</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mi>σ</mi><mrow><mn>2</mn><msub><mi>ε</mi><mn>0</mn></msub></mrow></mfrac></mstyle></mrow></math>"])}
          <${Grow} />
          <${Hand}>${t('No r in the formula: the field of an infinite sheet is the same at every distance ‡.', html`مفيش r في القانون: مجال اللوح اللا نهائي واحد على أي بعد ‡.`)}</${Hand}>`, t('Sheet and plates', 'اللوح واللوحين')),

        page(html`
          <${H2}>${t('Conducting plate, and two plates', 'لوح موصل، ولوحين')}</${H2}>
          ${S('<b>Conducting plate</b> (Figure 2.9). One end of the cylinder lies inside the metal, where the field is <b>zero</b>. Only the other end counts:', '<b>لوح موصل</b> (شكل 2.9). قاعدة من الأسطوانة جوه المعدن والمجال هناك <b>صفر</b>. فالقاعدة التانية بس بتتحسب:')}
          ${M("<math><mrow><msub><mrow><mi mathvariant=\"normal\">Φ</mi><mspace></mspace></mrow><mi>E</mi></msub><mo>=</mo><mi>E</mi><mi>A</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mi>σ</mi><mi>A</mi></mrow><msub><mi>ε</mi><mn>0</mn></msub></mfrac></mstyle></mrow></math>", "<math><mrow><mi>E</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mi>σ</mi><msub><mi>ε</mi><mn>0</mn></msub></mfrac></mstyle></mrow></math>")}
          ${S('Here σ is the charge per unit area of <b>one face</b> ‡.', 'والـ σ هنا شحنة وحدة المساحة من <b>وش واحد</b> ‡.')}
          ${S('<b>Two conducting plates, opposite charges</b> (Figure 2.10). They attract, so the charges sit on the two <b>inner faces</b>. Same steps, same result: <b>E = σ/ε₀</b>, from the positive plate to the negative plate.', '<b>لوحين موصلين بشحنتين عكس بعض</b> (شكل 2.10). بيشدّوا بعض، فالشحنات بتقعد على <b>الوشين الداخليين</b>. نفس الخطوات ونفس الناتج: <span class="ltr">E = σ/ε₀</span>والاتجاه من اللوح الموجب للسالب.')}
          <${Grow} />
          <${Hand} red=${true}>${t('Insulating sheet: two ends, 2ε₀. Conductor: one end, ε₀.', html`العازل قاعدتين: <bdi dir="ltr">2ε₀</bdi>. الموصل قاعدة واحدة: <bdi dir="ltr">ε₀</bdi>.`)}</${Hand}>`),

        page(html`<${Fig} name="ph-gauss-sheets" head=${t('Figures 2.8, 2.9 and 2.10 from the edge', 'أشكال 2.8 و 2.9 و 2.10 من الجنب')} />`),

        page(html`
          <${H2}>${t('Example 2.9: watch the area', 'مثال 2.9: خلّي بالك من المساحة')}</${H2}>
          ${S('Two parallel plates of 100 cm² each, with equal and opposite charges of 8.85 × 10<sup>−10</sup> C. Field between them?', 'لوحين متوازيين مساحة كل واحد <bdi dir="ltr">100 cm²</bdi> وعليهم شحنتين متساويتين وعكس بعض <bdi dir="ltr">8.85 × 10<sup>−10</sup> C</bdi>. المجال بينهم؟')}
          ${Sol(['Area in m²:', 'المساحة بالمتر المربع:', "<math><mrow><mi>A</mi><mo>=</mo><mn>100</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>4</mn></mrow></msup><mo>=</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>2</mn></mrow></msup><mtext> </mtext><msup><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow><mn>2</mn></msup></mrow></math>"], ['Charge per unit area:', 'شحنة وحدة المساحة:', "<math><mrow><mi>σ</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mi>q</mi><mi>A</mi></mfrac></mstyle><mo>=</mo><mn>8.85</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>8</mn></mrow></msup><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow><mi>/</mi><msup><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow><mn>2</mn></msup></mrow></mrow></math>"], ['Field:', 'المجال:', "<span class=\"mw\"><math><mi>E</mi></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mi>σ</mi><msub><mi>ε</mi><mn>0</mn></msub></mfrac></mstyle></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>8.85</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>8</mn></mrow></msup></mrow><mrow><mn>8.85</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>12</mn></mrow></msup></mrow></mfrac></mstyle></mrow></math></span>", "<math><mrow><mi>E</mi><mo>=</mo><msup><mn>10</mn><mn>4</mn></msup><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow><mi>/</mi><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow></mrow></math>"])}
          <${Grow} />
          <${Box} kind="watch">${S('1 cm² = 10<sup>−4</sup> m², <b>not</b> 10<sup>−2</sup>.', 'التحويل: <span class="ltr">1 cm² = 10<sup>−4</sup> m²</span><b>مش</b> <bdi dir="ltr">10<sup>−2</sup></bdi>.')}</${Box}>`),

        one(t('Plates in the book', 'اللوحين في الكتاب'), mq('x-29', /Two parallel plates/)),

        page(html`
          <${H2}>${t('Q17: a large flat sheet', 'س17: لوح كبير')}</${H2}>
          ${S('Q17, Q18 and Q19 are printed only in the book\'s sheet, with no solution. The solutions are ours. Here: a <b>sheet</b> of charge, σ/2ε₀.', 'أسئلة 17 و 18 و 19 مكتوبين في شيت الكتاب بس ومن غير حل، والحل من عندنا. هنا <b>لوح</b> شحنة، يبقى <bdi dir="ltr">σ/2ε₀</bdi>.')}
          ${M("<span class=\"mw\"><math><mi>E</mi></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>9.00</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>6</mn></mrow></msup></mrow><mrow><mn>2</mn><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>8.85</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>12</mn></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></mfrac></mstyle></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>508</mn><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">k</mi><mspace></mspace></mrow><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow><mi>/</mi><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow></mrow></math></span>")}
          ${S('Direction: <b>upward</b>, away from the positive sheet.', 'الاتجاه: <b>لفوق</b>، بعيد عن اللوح الموجب.')}
          <div className="hf-phy3-d"><${Box} kind="exam" title=${sh}>${mq('s-flat', /flat horizontal sheet/)}</${Box}></div>`, t('Sheet 2: the rest', 'شيت 2: الباقي')),

        page(html`
          <${H2}>${t('Q18: floating Styrofoam', 'س18: الفوم الطاير')}</${H2}>
          <${Svg} h=${116} label="A negative piece of Styrofoam floats above a negative sheet: the electric force up balances the weight">
            <rect x="30" y="94" width="270" height="12" fill="var(--hf-grey)" stroke="var(--ink)" strokeWidth="1.4" />${[50, 80, 110, 140, 165, 190, 220, 250, 280].map(x => html`<g key=${x}>${Sg(x, 100, true)}</g>`)}
            <rect x="143" y="44" width="44" height="22" rx="5" className="hf-phy3-c" />${Sg(165, 55, true)}${Arw(165, 42, 165, 8, 'r')}${Arw(165, 68, 165, 90, 'r')}${tx(176, 22, '|q| E', 'r')}${tx(176, 86, 'mg', 'r')}${[60, 270].map(x => html`<g key=${x}>${Arw(x, 34, x, 86)}</g>`)}${tx(280, 58, 'E', 'k i')}</${Svg}>
          ${S('10.0 g with −0.700 µC floats above a large plastic sheet. Its charge per unit area?', 'قطعة <bdi dir="ltr">10.0 g</bdi> شحنتها <bdi dir="ltr">−0.700 µC</bdi> طايرة فوق لوح بلاستيك كبير. شحنة وحدة المساحة على اللوح؟')}
          ${Sol(['It floats, so |q|E = mg:', 'طايرة، يعني القوة لفوق بتساوي الوزن:', "<span class=\"mw\"><math><mi>E</mi></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.010</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>9.8</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow><mrow><mn>0.700</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>6</mn></mrow></msup></mrow></mfrac></mstyle></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>1.40</mn><mo>×</mo><msup><mn>10</mn><mn>5</mn></msup><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow><mi>/</mi><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow></mrow></math></span>"], ['Plastic is an insulator, E = |σ|/2ε₀:', 'البلاستيك عازل، فالمجال <bdi dir="ltr">|σ|/2ε₀</bdi>:', "<math><mrow><mi>|</mi><mi>σ</mi><mi>|</mi><mo>=</mo><mn>2</mn><msub><mi>ε</mi><mn>0</mn></msub><mi>E</mi><mo>=</mo><mn>2.48</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>6</mn></mrow></msup><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow><mi>/</mi><msup><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow><mn>2</mn></msup></mrow></mrow></math>"], ['The sheet must <b>repel</b> it, so it is negative: σ = −2.48 µC/m².', 'اللوح لازم <b>يتنافر</b> معاها، فهو سالب: <span class="ltr">σ = −2.48 µC/m²</span>'])}`),

        one(t('The sign is half the question', 'الإشارة نص السؤال'), mq('s-foam', /Styrofoam/), undefined, sh),

        page(html`
          <${H2}>${t('Q19: the lead-208 nucleus', 'س19: نواة الرصاص 208')}</${H2}>
          ${S('82 protons and 126 neutrons. The nucleus has 208 times the volume of one proton, and a proton is a sphere of radius 1.2 × 10<sup>−15</sup> m (the book prints 10<sup>15</sup> ‡). Find E at the surface.', 'فيها 82 بروتون و 126 نيوترون. حجم النواة قد حجم البروتون 208 مرة، والبروتون كرة نصف قطرها <bdi dir="ltr">1.2 × 10<sup>−15</sup> m</bdi> (الكتاب كاتب <bdi dir="ltr">10<sup>15</sup></bdi> ‡). هات المجال على السطح.')}
          ${Sol(['Volume goes with the cube of the radius:', 'الحجم ماشي مع مكعب نصف القطر:', "<math><mrow><mi>a</mi><mo>=</mo><mroot><mn>208</mn><mn>3</mn></mroot><mspace width=\"0.1667em\"></mspace><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1.2</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>15</mn></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>", "<math><mrow><mi>a</mi><mo>=</mo><mn>7.11</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>15</mn></mrow></msup><mtext> </mtext><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow></mrow></math>"], ['Only the protons are charged:', 'البروتونات بس هي المشحونة:', "<span class=\"mw\"><math><mi>Q</mi></math> <math><mrow><mrow></mrow><mo>=</mo><mn>82</mn><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1.6</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>19</mn></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>1.31</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>17</mn></mrow></msup><mtext> </mtext><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow></math></span>"], ['Surface of a sphere:', 'على سطح كرة:', "<span class=\"mw\"><math><mi>E</mi></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><msub><mi>k</mi><mi>e</mi></msub><mi>Q</mi></mrow><msup><mi>a</mi><mn>2</mn></msup></mfrac></mstyle></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>8.99</mn><mo>×</mo><msup><mn>10</mn><mn>9</mn></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1.312</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>17</mn></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>7.11</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>15</mn></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mn>2</mn></msup></mfrac></mstyle></mrow></math></span>", "<math><mrow><mi>E</mi><mo>=</mo><mn>2.33</mn><mo>×</mo><msup><mn>10</mn><mn>21</mn></msup><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow><mi>/</mi><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow></mrow></math>"])}
          <${Grow} />
          <${Hand}>${t('It points away from the nucleus.', 'الاتجاه بعيد عن النواة.')}</${Hand}>`),

        one(t('Cube root, not square root', 'جذر تكعيبي مش تربيعي'), mq('s-lead', /lead-208/), undefined, sh),

        page(html`
          <${H1}>${t('All of it in one table', 'كله في جدول واحد')}</${H1}>
          ${S('Choose the row by the <b>shape of the charge</b>. Then ask: inside or outside?', 'اختار السطر على حسب <b>شكل الشحنة</b>. وبعدها اسأل: جوه ولا بره؟')}
          ${TB('1.35fr .9fr .75fr .85fr', A ? [['الشحنة', 'المساحة', 'جوه', 'المجال'], ['كرة، بره', "<math><mrow><mn>4</mn><mi>π</mi><msup><mi>r</mi><mn class=\"tml-sml-pad\">2</mn></msup></mrow></math>", "<math><mi>Q</mi></math>", "<math><mrow><msub><mi>k</mi><mi>e</mi></msub><mi>Q</mi><mi>/</mi><msup><mi>r</mi><mn class=\"tml-sml-pad\">2</mn></msup></mrow></math>"], ['كرة، السطح', "<math><mrow><mn>4</mn><mi>π</mi><msup><mi>a</mi><mn>2</mn></msup></mrow></math>", "<math><mi>Q</mi></math>", "<math><mrow><msub><mi>k</mi><mi>e</mi></msub><mi>Q</mi><mi>/</mi><msup><mi>a</mi><mn>2</mn></msup></mrow></math>"], ['كرة، جوه', "<math><mrow><mn>4</mn><mi>π</mi><msup><mi>r</mi><mn class=\"tml-sml-pad\">2</mn></msup></mrow></math>", "<math><mrow><mi>Q</mi><msup><mi>r</mi><mn class=\"tml-sml-pad\">3</mn></msup><mi>/</mi><msup><mi>a</mi><mn>3</mn></msup></mrow></math>", "<math><mrow><msub><mi>k</mi><mi>e</mi></msub><mi>Q</mi><mi>r</mi><mi>/</mi><msup><mi>a</mi><mn>3</mn></msup></mrow></math>"], ['قضيب', "<math><mrow><mn>2</mn><mi>π</mi><mi>r</mi><mi>ℓ</mi></mrow></math>", "<math><mrow><mi>λ</mi><mi>ℓ</mi></mrow></math>", "<math><mrow><mn>2</mn><msub><mi>k</mi><mi>e</mi></msub><mi>λ</mi><mi>/</mi><mi>r</mi></mrow></math>"], ['لوح عازل', "<math><mrow><mn>2</mn><mi>A</mi></mrow></math>", "<math><mrow><mi>σ</mi><mi>A</mi></mrow></math>", "<math><mrow><mi>σ</mi><mi>/</mi><mn>2</mn><msub><mi>ε</mi><mn>0</mn></msub></mrow></math>"], ['لوح موصل', "<math><mi>A</mi></math>", "<math><mrow><mi>σ</mi><mi>A</mi></mrow></math>", "<math><mrow><mi>σ</mi><mi>/</mi><msub><mi>ε</mi><mn>0</mn></msub></mrow></math>"], ['بين لوحين', "<math><mi>A</mi></math>", "<math><mrow><mi>σ</mi><mi>A</mi></mrow></math>", "<math><mrow><mi>σ</mi><mi>/</mi><msub><mi>ε</mi><mn>0</mn></msub></mrow></math>"]] : [['Charge', 'Area', 'Inside', 'E'], ['Sphere, outside', "<math><mrow><mn>4</mn><mi>π</mi><msup><mi>r</mi><mn class=\"tml-sml-pad\">2</mn></msup></mrow></math>", "<math><mi>Q</mi></math>", "<math><mrow><msub><mi>k</mi><mi>e</mi></msub><mi>Q</mi><mi>/</mi><msup><mi>r</mi><mn class=\"tml-sml-pad\">2</mn></msup></mrow></math>"], ['Sphere, surface', "<math><mrow><mn>4</mn><mi>π</mi><msup><mi>a</mi><mn>2</mn></msup></mrow></math>", "<math><mi>Q</mi></math>", "<math><mrow><msub><mi>k</mi><mi>e</mi></msub><mi>Q</mi><mi>/</mi><msup><mi>a</mi><mn>2</mn></msup></mrow></math>"], ['Sphere, inside', "<math><mrow><mn>4</mn><mi>π</mi><msup><mi>r</mi><mn class=\"tml-sml-pad\">2</mn></msup></mrow></math>", "<math><mrow><mi>Q</mi><msup><mi>r</mi><mn class=\"tml-sml-pad\">3</mn></msup><mi>/</mi><msup><mi>a</mi><mn>3</mn></msup></mrow></math>", "<math><mrow><msub><mi>k</mi><mi>e</mi></msub><mi>Q</mi><mi>r</mi><mi>/</mi><msup><mi>a</mi><mn>3</mn></msup></mrow></math>"], ['Infinite rod', "<math><mrow><mn>2</mn><mi>π</mi><mi>r</mi><mi>ℓ</mi></mrow></math>", "<math><mrow><mi>λ</mi><mi>ℓ</mi></mrow></math>", "<math><mrow><mn>2</mn><msub><mi>k</mi><mi>e</mi></msub><mi>λ</mi><mi>/</mi><mi>r</mi></mrow></math>"], ['Insulating sheet', "<math><mrow><mn>2</mn><mi>A</mi></mrow></math>", "<math><mrow><mi>σ</mi><mi>A</mi></mrow></math>", "<math><mrow><mi>σ</mi><mi>/</mi><mn>2</mn><msub><mi>ε</mi><mn>0</mn></msub></mrow></math>"], ['Conducting plate', "<math><mi>A</mi></math>", "<math><mrow><mi>σ</mi><mi>A</mi></mrow></math>", "<math><mrow><mi>σ</mi><mi>/</mi><msub><mi>ε</mi><mn>0</mn></msub></mrow></math>"], ['Between two plates', "<math><mi>A</mi></math>", "<math><mrow><mi>σ</mi><mi>A</mi></mrow></math>", "<math><mrow><mi>σ</mi><mi>/</mi><msub><mi>ε</mi><mn>0</mn></msub></mrow></math>"]])}
          <${Grow} />
          <${Hand}>${t('"Sphere" is the solid insulating one.', 'الكرة هنا هي المصمتة العازلة.')}</${Hand}>`, t('The summary table', 'جدول النتايج')),

        page(html`<${Fig} name="ph-gauss-distance" head=${t('Three fields, one distance', 'تلات مجالات ومسافة واحدة')} />`),

        page(html`
          <${H2}>${t('Which law?', 'أنهي قانون؟')}</${H2}>
          <${Pick} id="law" opts=${LAWS} items=${SIT} ask=${['Shape first, then inside or outside. (Practice, ours.)', 'الشكل الأول، وبعدها جوه ولا بره. (تدريب من عندنا.)']} />`),

        page(html`
          <${Box} kind="pencil" title=${t('Match the unit or the value', 'وصّل الوحدة أو القيمة')}>
            <${Match} id="un" left=${['Φ', 'E', 'λ', 'σ', 'ρ', 'ε₀']} right=${['<bdi dir="ltr">C/m³</bdi>', '<bdi dir="ltr">N·m²/C</bdi>', '<bdi dir="ltr">8.85 × 10⁻¹²</bdi>', '<bdi dir="ltr">C/m</bdi>', '<bdi dir="ltr">N/C</bdi>', '<bdi dir="ltr">C/m²</bdi>']} answer=${[1, 4, 3, 5, 0, 2]} /></${Box}>
          ${S('And k<sub>e</sub> = 8.99 × 10<sup>9</sup> N·m²/C².', 'والثابت: <span class="ltr">k<sub>e</sub> = 8.99 × 10<sup>9</sup> N·m²/C²</span>')}`),

        page(html`
          <${Dumb} qa=${A ? [
            ['ليه مفيش <bdi dir="ltr">4π</bdi> في قانون جاوس؟', 'لأنها جوه الثابت <bdi dir="ltr">k<sub>e</sub> = 1/4πε₀</bdi>، وراحت مع مساحة الكرة <bdi dir="ltr">4πr²</bdi>.'],
            ['ليه r في البسط جوه الكرة؟', 'الشحنة اللي جوه بتزيد مع <bdi dir="ltr">r³</bdi>، والمساحة مع <bdi dir="ltr">r²</bdi>. يفضل r واحدة فوق.'],
            ['اللوح العازل ليه نص الموصل؟', 'الفيض خارج من قاعدتين، فالشحنة متقسمة على <bdi dir="ltr">2A</bdi> بدل A.'],
            ['البنك بيسأل على الفصل ده في إيه؟', 'سؤال 23 اسم قانون جاوس. وأسئلة 25 و 26 و 27 هي كرة مثال 2.8 عند 10 و 40 و 60 سم.']
          ] : [
            ['Why is there no 4π in Gauss\'s law?', 'It is hidden in k<sub>e</sub> = 1/4πε₀, and it cancels with the area 4πr² of the sphere.'],
            ['Why is r on top inside the sphere?', 'The charge inside grows as r³ and the area as r². One r is left on top.'],
            ['Why is the insulating sheet half of the conductor?', 'The flux leaves through two ends, so the charge is shared by 2A, not A.'],
            ['What does the question bank ask here?', 'Q23 names Gauss\'s law. Q25, Q26 and Q27 are the sphere of Example 2.8 at 10, 40 and 60 cm.']
          ]} />`),

        page(html`
          <${Bullets} items=${A ? [
            'الفيض بيعدّ الخطوط: <span class="ltr">Φ = EA cos θ</span>', 'الزاوية من <b>العمودي</b>، مش من السطح.', 'الخارج موجب، والداخل سالب، والمحاذي صفر.', 'قانون جاوس: <span class="ltr">Φ = q<sub>in</sub>/ε₀</span>', 'الفيض مش بيعتمد على <b>الشكل ولا الحجم</b> ولا مكان الشحنة جوه.', 'الشحنة اللي بره فيضها الكلي <b>صفر</b>.', 'الكرة: بره <bdi dir="ltr">kQ/r²</bdi>، وجوه <bdi dir="ltr">kQr/a³</bdi>، والأكبر على السطح.', 'القضيب: <bdi dir="ltr">2kλ/r</bdi>.', 'العازل <bdi dir="ltr">σ/2ε₀</bdi>، والموصل وبين لوحين <bdi dir="ltr">σ/ε₀</bdi>.'
          ] : [
            'Flux counts lines: Φ = EA cos θ.', 'θ is measured from the <b>normal</b>, not from the surface.', 'Leaving is +, entering is −, sliding along is 0.', 'Gauss\'s law: Φ = q<sub>in</sub>/ε₀.', 'The flux does not depend on the <b>shape or size</b> of the surface, nor on where the charge is inside.', 'A charge outside gives <b>zero</b> net flux.', 'Solid sphere: kQ/r² outside, kQr/a³ inside, greatest at the surface.', 'Rod: 2kλ/r.', 'Insulating sheet: σ/2ε₀. Conducting plate, or between two plates: σ/ε₀.'
          ]} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('Every line is counted', 'كل الخطوط اتعدّت')}</${H1}>
            <${P}>${t('Next: put two of those charged plates to work. Lecture 4 stores charge in a capacitor.', 'الجاي: هنشغّل اللوحين المشحونين دول. المحاضرة 4 بتخزّن الشحنة في مكثف.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [3], t: Date.now() } }}>${t('Take the Lecture 3 quiz', 'حل كويز المحاضرة 3')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 3, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 3, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
