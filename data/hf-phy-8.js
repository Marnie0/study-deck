// Head First chapter for Physics Lecture 8 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Sources of the magnetic field and the solenoid: the solenoid and every exam question on it, then the book's Chapter 7: moving charge, Biot-Savart, straight wire, parallel wires and the ampere,
// circular loop, Examples 7.1 to 7.7 and the book's Sheet 7 solved. Everything comes from the lecture's notes; what is marked "ours" is ours.
(function () {
  const H = window.HF; H.chapters.phy = H.chapters.phy || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';
  const TT = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;

  if (!document.getElementById('hf-css-phy8')) {
    const s = document.createElement('style'); s.id = 'hf-css-phy8';
    s.textContent = `
.hfb .hf-phy8-m{ display:grid; gap:7px; justify-items:center; padding:7px 6px; background:var(--hf-grey); border-radius:7px; font-size:16px; line-height:1.35; color:var(--ink); direction:ltr; text-align:center; }
.hfb .hf-phy8-m > div{ max-width:100%; }
.hfb .hf-phy8-s{ display:grid; gap:6px; margin:0; padding:0; list-style:none; counter-reset:p8; }
.hfb .hf-phy8-s li{ position:relative; padding-left:27px; counter-increment:p8; font-size:14px; line-height:1.34; color:var(--ink); }
.hfb .hf-phy8-s li::before{ content:counter(p8); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-phy8-s li{ padding-left:0; padding-right:27px; line-height:1.55; } .hf-ar .hf-phy8-s li::before{ left:auto; right:0; top:2px; }
.hfb .hf-phy8-s .hf-phy8-l{ display:block; direction:ltr; text-align:left; font-size:15.5px; line-height:1.35; margin-top:3px; }
.hfb .hf-phy8-svg{ direction:ltr; display:block; width:100%; height:auto; }
.hfb .hf-phy8-svg text{ font:500 15px var(--body); fill:var(--ink); } .hfb .hf-phy8-svg text.m{ text-anchor:middle; } .hfb .hf-phy8-svg text.k{ fill:var(--hf-k); font-weight:700; } .hfb .hf-phy8-svg text.r{ fill:var(--hf-red); font-weight:700; } .hfb .hf-phy8-svg text.i{ font-style:italic; }
.hfb .hf-phy8-w{ fill:none; stroke:var(--ink); stroke-width:1.8; stroke-linejoin:round; } .hfb .hf-phy8-n{ fill:none; stroke:var(--graphite); stroke-width:1.4; }
.hfb .hf-phy8-f{ fill:none; stroke:var(--hf-red); stroke-width:5; stroke-linecap:round; stroke-dasharray:0 16; animation:hf-phy8-run 1s linear infinite; }
@keyframes hf-phy8-run{ from{ stroke-dashoffset:16; } to{ stroke-dashoffset:0; } }
@media (prefers-reduced-motion: reduce){ .hfb .hf-phy8-f{ animation:none; } }
.hfb .hf-phy8-d .hf-mcq .q{ font-size:13.5px; line-height:1.24; }
.hfb .hf-phy8-o .hf-opts{ grid-template-columns:1fr 1fr; }
.hfb .hf-phy8-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-phy8-tb > span{ padding:5px 7px; font-size:13.5px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; }
.hfb .hf-phy8-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); border-top:0; }
.hfb .hf-phy8-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-phy8-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-phy8-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:8px; background:var(--paper); }
.hfb .hf-phy8-tabs{ display:flex; gap:4px; }
.hfb .hf-phy8-tabs button{ flex:1 1 0; min-width:0; font:800 13.5px/1 var(--body); min-height:32px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-phy8-tabs button.ok{ border-color:var(--ok); color:var(--ok); } .hfb .hf-phy8-tabs button.no{ border-color:var(--hf-red); color:var(--hf-red); }
.hfb .hf-phy8-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-phy8-scn{ margin:0; min-height:62px; font:600 14.5px/1.38 var(--body); color:var(--ink); padding:7px 10px; background:var(--hf-grey); border-left:4px solid var(--hf-k); }
.hf-ar .hf-phy8-scn{ border-left:0; border-right:4px solid var(--hf-k); font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-phy8-pick{ display:grid; gap:5px; }
.hfb .hf-phy8-pick button{ font:600 15px/1.2 var(--body); min-height:38px; padding:4px 10px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:center; }
.hfb .hf-phy8-pick button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); background:color-mix(in srgb, var(--ok) 12%, var(--paper)); }
.hfb .hf-phy8-pick button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-phy8-fb{ margin:0; font-size:14px; line-height:1.4; color:var(--ink); min-height:58px; } .hf-ar .hf-phy8-fb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
`;
    document.head.appendChild(s);
  }

  /* a dot comes out of the page, a cross goes into it; the moving dots are positive charge */
  const COL = { k: 'var(--hf-k)', r: 'var(--hf-red)', i: 'var(--ink)' };
  const tx = (x, y, s, c) => html`<text x=${x} y=${y} className=${c || ''}>${s}</text>`;
  const Vec = (x, y, dx, dy, c = 'k', w = 3) => { const L = Math.hypot(dx, dy), h = Math.min(9, L * .6);
    return html`<g transform=${`translate(${x} ${y}) rotate(${(Math.atan2(dy, dx) * 180 / Math.PI).toFixed(1)})`} fill="none" stroke=${COL[c]} strokeWidth=${w} strokeLinecap="round" strokeLinejoin="round"><path d=${`M0 0H${L.toFixed(1)}M${(L - h).toFixed(1)} ${(-h * .62).toFixed(1)}L${L.toFixed(1)} 0L${(L - h).toFixed(1)} ${(h * .62).toFixed(1)}`} /></g>`; };
  const Sym = (x, y, out, c = 'r', r = 9) => html`<g><circle cx=${x} cy=${y} r=${r} fill="var(--paper)" stroke=${COL[c]} strokeWidth="2" />${out ? html`<circle cx=${x} cy=${y} r=${r * .36} fill=${COL[c]} />` : html`<path d=${`M${x - r * .5} ${y - r * .5}l${r} ${r}M${x + r * .5} ${y - r * .5}l${-r} ${r}`} stroke=${COL[c]} strokeWidth="2" strokeLinecap="round" />`}</g>`;
  const Dot = (x, y) => html`<circle cx=${x} cy=${y} r="3.6" fill="var(--ink)" />`;
  const Wire = d => html`<path d=${d} fill="none" stroke="var(--graphite)" strokeWidth="7" strokeLinecap="round" />`;
  const Flow = (d, k = 1) => html`<path d=${d} className="hf-phy8-f" style=${{ animationDuration: (1 / k).toFixed(2) + 's' }} />`;
  const Svg = ({ h, label, children }) => html`<svg className="hf-phy8-svg hf-in" viewBox=${`0 0 328 ${h}`} role="img" aria-label=${label}>${children}</svg>`;

  // one situation at a time, pick the right rule. items: { a, en, ar, w, wa }
  function Pick({ id, opts, items, ask }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id + ':k', 0), [pick, setPick] = H.K.useSlot(id, {});
    const s = items[k], p = pick[k], right = items.filter((x, j) => pick[j] === x.a).length;
    return html`<div className="hf-phy8-game hf-in">
      <div className="hf-phy8-tabs" dir="ltr" role="group" aria-label="Situations">${items.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${pick[j] == null ? '' : pick[j] === x.a ? 'ok' : 'no'} onClick=${() => setK(j)} aria-label=${'Situation ' + (j + 1)}>${j + 1}</button>`)}</div>
      <p className="hf-phy8-scn">${TT(ar ? s.ar : s.en)}</p>
      <div className="hf-phy8-pick" dir="ltr">${opts.map((f, j) => html`<button key=${j} className=${p == null ? '' : j === s.a ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p == null && setPick(Object.assign({}, pick, { [k]: j }))}>${TT(f)}</button>`)}</div>
      <p className="hf-phy8-fb">${p == null ? TT(ask[ar ? 1 : 0]) : TT(ar ? (p === s.a ? 'صح! ' : 'مش دي. الإجابة اللي بالأخضر: ') + s.wa : (p === s.a ? 'Right: ' : 'Not that one. The green one: ') + s.w)}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setK((k + 1) % items.length)}>${ar ? 'اللي بعده' : 'Next one'}</button>
        <button className="hf-btn" onClick=${() => { const n = {}; items.forEach((x, j) => { n[j] = x.a; }); setPick(n); }}>${ar ? 'ورّيني الحل' : 'Show answers'}</button>
        ${Object.keys(pick).length > 0 && html`<span className="hf-score"><bdi dir="ltr">${right} / ${items.length}</bdi></span>`}</div></div>`;
  }
  const LAWS = ["<math><mrow><msub><mi>μ</mi><mn>0</mn></msub><mfrac><mi>N</mi><mi>L</mi></mfrac><mi>I</mi></mrow></math>", "<math><mfrac><mrow><msub><mi>μ</mi><mn>0</mn></msub><mi>I</mi></mrow><mrow><mn>2</mn><mi>π</mi><mi>r</mi></mrow></mfrac></math>", "<math><mfrac><mrow><msub><mi>μ</mi><mn>0</mn></msub><mi>N</mi><mi>I</mi></mrow><mrow><mn>2</mn><mi>a</mi></mrow></mfrac></math>", "<math><mrow><mfrac><msub><mi>μ</mi><mn>0</mn></msub><mrow><mn>4</mn><mi>π</mi></mrow></mfrac><mfrac><mrow><mi>q</mi><mi>v</mi><mrow><mspace width=\"0.1667em\"></mspace><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>φ</mi></mrow><msup><mi>r</mi><mn class=\"tml-sml-pad\">2</mn></msup></mfrac></mrow></math>"];
  const SRC = [
    { a: 1, en: 'A lightning bolt that extends far above and below you. Field 100 m away.', ar: 'صاعقة برق ممتدة بعيد فوقك وتحتك. المجال على بعد <bdi dir="ltr">100 m</bdi>.', w: 'it is a long straight current: 2πr.', wa: 'ده تيار مستقيم وطويل، فتحته 2πr.' },
    { a: 3, en: 'The electron of the hydrogen atom. Field at the proton.', ar: 'إلكترون ذرة الهيدروجين. المجال عند البروتون.', w: 'one moving particle, and φ = 90°.', wa: 'جسيم واحد بيتحرك، والزاوية 90.' },
    { a: 0, en: '1000 turns spread over 0.400 m. Field at the center.', ar: 'عندنا 1000 لفة متوزعين على <bdi dir="ltr">0.400 m</bdi>. المجال في المنتصف.', w: 'a long coil is a solenoid: only L below, no 2 and no π.', wa: 'ملف طويل يبقى solenoid: تحت فيه L بس، من غير 2 ومن غير π.' },
    { a: 2, en: 'A flat circular coil of radius 0.1 m. Field at its center.', ar: 'ملف دائري مفرود نصف قطره <bdi dir="ltr">0.1 m</bdi>. المجال في مركزه.', w: 'turns on one circle: 2a below, no π.', wa: 'لفات على دايرة واحدة: تحت 2a من غير π.' },
    { a: 1, en: 'A point 100 cm from a long, thin conductor.', ar: 'نقطة على بعد <bdi dir="ltr">100 cm</bdi> من سلك رفيع وطويل.', w: 'a long straight wire again, with r = 1.00 m.', wa: 'سلك طويل مستقيم تاني، والمسافة <bdi dir="ltr">1.00 m</bdi>.' }
  ];

  H.chapters.phy[8] = {
    title: 'Sources of the Magnetic Field and the Solenoid', kicker: 'Chapter 8', run: 'who makes the field?',
    ar: { title: 'مصادر المجال المغناطيسي والـ solenoid', kicker: 'الفصل 8', run: 'مين بيعمل المجال؟' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 8), arL = (window.AR && window.AR.phy && window.AR.phy.lectures && window.AR.phy.lectures[8]) || {}, arQ = arL.quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      const LONG = ['s-q4', 'l-77', 'l-74', 'p-n', 'p-rest']; // choices too long for two columns
      // the doctors' questions (with src) and our practice questions (without)
      const ask = (id, re, src) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<div className=${LONG.includes(id) ? '' : 'hf-phy8-o'}><${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} /></div>`; };
      const mq = (id, re) => ask(id, re, true), pq = (id, re) => ask(id, re, false);
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const M = (...l) => html`<div className="hf-phy8-m hf-in">${l.map((x, i) => html`<div key=${i}>${TT(x)}</div>`)}</div>`;
      // solved steps: [english, arabic, ...lines of maths]
      const Sol = (...steps) => html`<ol className="hf-phy8-s hf-in">${steps.map(([en, ar, ...m], i) => html`<li key=${i}>${X(en, ar)}${m.map((x, j) => html`<span key=${j} className="hf-phy8-l">${TT(x)}</span>`)}</li>`)}</ol>`;
      const TB = (cols, rows) => html`<div className="hf-phy8-tb hf-in" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const fig = (name, en, ar, sec) => page(html`<${Fig} name=${name} head=${t(en, ar)} />`, sec);
      const exam = (en, ar, ...q) => page(html`<${H2}>${t(en, ar)}</${H2}><div className="hf-phy8-d"><${Box} kind="exam">${q.map((x, i) => html`<div key=${i}>${i > 0 && html`<${Gap} h=${9} />`}${x}</div>`)}</${Box}></div>`);
      const prac = t('Practice questions', 'أسئلة تدريب');
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('Lecture 7 put a charge and a wire inside a magnetic field and watched the force. But who made that field in the first place?', 'في المحاضرة السابعة حطينا شحنة وسلك جوه مجال مغناطيسي وشفنا القوة. طب مين عمل المجال ده أصلًا؟')}</${Box}>
          <${P} small=${true}>${X('This chapter answers that. The answer is short: <b>moving charges</b>.', 'الفصل ده بيجاوب. والإجابة قصيرة: <b>شحنات بتتحرك</b>.')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('A correction or a sure fact that the slides do not print.', 'علامة لتصحيح، أو معلومة أكيدة مش مكتوبة في السلايدز.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('You need a calculator and your right hand.', 'هتحتاج آلة حاسبة وإيدك اليمين.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">8</span><span className="t">${A ? html`الفصل الثامن<br/>مصدر المجال` : html`Chapter eight<br/>Sources of B`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Who Made This Field?', 'مين عمل المجال ده؟')}</${H1}></div>
          <${Talk} who="lens">${X('There is a magnetic field in this room. Which one of you did it?', 'فيه مجال مغناطيسي في الأوضة دي. مين فيكم اللي عمله؟')}</${Talk}>
          <${Talk} who="elec" flip=${true}>${X('Me. I was only moving!', 'أنا. كنت بتحرك بس والله!')}</${Talk}>
          <${P}>${X('First the <b>solenoid</b>: one exam question on it in every final. Then the book\'s chapter: one <b>charge</b>, a piece of <b>wire</b>, a long <b>wire</b>, <b>two wires</b> and a <b>loop</b>.', 'الأول الـ <b>solenoid</b>: عليه سؤال في كل فاينل. وبعده فصل الكتاب: <b>شحنة</b> واحدة، وجزء من <b>سلك</b>، و <b>سلك</b> طويل، و <b>سلكين</b>، و <b>حلقة</b>.')}</${P}>`, t('Who makes the field?', 'مين بيعمل المجال؟')),

        page(html`
          <${H2}>${t('The plan, and what the exam takes', 'الخطة، والامتحان بياخد إيه')}</${H2}>
          ${TB('86px 1fr', A ? [['الجزء', 'فيه إيه'], ['الأساسي', 'الـ solenoid. سؤال اختياري واحد على القانون في كل ورقة من الخمس ورق.'], ['الكتاب', 'باقي Chapter 7. مش في السلايدز الجديدة، ومجاش في الخمس ورق. ذاكره بعد الـ solenoid.']] : [['Part', 'What is in it'], ['Core', 'The solenoid. Exactly one choose question on its formula in each of the five final papers.'], ['Book', 'The rest of Chapter 7. Not in the newer slides, not asked in the five papers. Learn it second.']])}
          ${S('The book\'s road: the law of <b>Biot and Savart</b> gives the field of a small current element. <b>Add</b> the elements to get the total field. Then the <b>force</b> between two conductors, and from it the <b>definition of the ampere</b>.', 'طريق الكتاب: قانون <b>Biot and Savart</b> بيدّي مجال جزء صغير من التيار. <b>اجمع</b> الأجزاء يطلع المجال الكلي. وبعدها <b>القوة</b> بين سلكين، ومنها <b>تعريف الأمبير</b>.')}
          ${S('It also names <b>Ampère\'s law</b>, useful for a highly symmetric configuration carrying a steady current. It never writes the equation ‡:', 'وكمان ذكر <b>Ampère\'s law</b>، المفيد لما شكل التيار متماثل جدًا والتيار ثابت. ومكتبش المعادلة ‡:')}
          ${M("<math><mrow><mo movablelimits=\"false\">∮</mo><mover><mi>B</mi><mo stretchy=\"false\" class=\"tml-vec chr-med wbk-med-vec\">→</mo></mover><mo>⋅</mo><mi>d</mi><mover><mi>l</mi><mo stretchy=\"false\" class=\"tml-vec chr-med wbk-med-vec\">→</mo></mover><mo>=</mo><msub><mi>μ</mi><mn>0</mn></msub><mi>I</mi></mrow></math>")}`),

        page(html`
          <${H2}>${t('One constant in every formula', 'ثابت واحد في كل القوانين')}</${H2}>
          <${Def}>${X('<b>μ₀</b> is the <b>permeability of free space</b>.', 'الرمز <b>μ₀</b> اسمه:<span class="ltr"><b>permeability of free space</b></span>')}</${Def}>
          ${M("<math><mrow><msub><mi>μ</mi><mn>0</mn></msub><mo>=</mo><mn>4</mn><mi>π</mi><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>7</mn></mrow></msup><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">T</mi><mspace></mspace></mrow><mspace width=\"0.1667em\"></mspace><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow><mi>/</mi><mrow><mi mathvariant=\"normal\">A</mi><mspace></mspace></mrow></mrow></mrow></math>")}
          ${S('You may also see the unit <b>Wb/(A m)</b>. The two are the same.', 'ممكن تشوف الوحدة مكتوبة <bdi dir="ltr">Wb/(A m)</bdi>. الاتنين نفس الحاجة.')}
          ${S('Two handy values for quick work:', 'قيمتين بيسهّلوا الحساب:')}
          ${M("<math><mrow><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><msub><mi>μ</mi><mn>0</mn></msub><mrow><mn>4</mn><mi>π</mi></mrow></mfrac></mstyle><mo>=</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>7</mn></mrow></msup></mrow></math>", "<math><mrow><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><msub><mi>μ</mi><mn>0</mn></msub><mrow><mn>2</mn><mi>π</mi></mrow></mfrac></mstyle><mo>=</mo><mn>2</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>7</mn></mrow></msup></mrow></math>")}
          <${Grow} />
          <${Hand}>${t('The first is for a charge, the second for a long wire.', 'الأولى للشحنة، والتانية للسلك الطويل.')}</${Hand}>`),

        page(html`
          <${H1}>${t('The solenoid', 'الـ solenoid')}</${H1}>
          <${Def}>${X('A <b>coil of wire that acts as a magnet when an electric current flows through it</b>. It is a cylindrical coil of wire.', 'ملف سلك <b>بيشتغل كمغناطيس لما يمر فيه تيار كهربي</b>، وشكله أسطواني.<span class="ltr">"a coil of wire that acts as a magnet when an electric current flows through it"</span>')}</${Def}>
          ${S('<b>Inside</b>, near the center:', '<b>جوه</b>، قريب من المنتصف:')}
          ${M("<math><mrow><msub><mi>B</mi><mi>s</mi></msub><mo>=</mo><msub><mi>μ</mi><mn>0</mn></msub><mi>n</mi><mi>I</mi><mo>=</mo><msub><mi>μ</mi><mn>0</mn></msub><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mi>N</mi><mi>L</mi></mfrac></mstyle><mi>I</mi></mrow></math>")}
          ${S('<b>Outside</b> the solenoid:', '<b>بره</b> الـ solenoid:')}
          ${M("<math><mrow><msub><mi>B</mi><mi>s</mi></msub><mo>=</mo><mn>0</mn></mrow></math>")}
          <${Grow} />
          <${Box} kind="relax">${S('Zero is for the ideal long solenoid. A real one has a very weak field outside ‡.', 'الصفر ده للـ solenoid المثالي الطويل. الحقيقي بره منه مجال ضعيف جدًا ‡.')}</${Box}>`, t('The solenoid', 'الـ solenoid')),

        fig('ph-solenoid-field', 'Coil, field lines, cut view, right hand', 'الملف وخطوط المجال والقطاع واليد اليمين'),

        page(html`
          <${H2}>${t('Every letter, with its unit', 'كل حرف بوحدته')}</${H2}>
          ${TB('44px 1fr', A ? [['الرمز', 'معناه'], ['<bdi dir="ltr">B<sub>s</sub></bdi>', 'المجال المغناطيسي في أي مكان جوه الـ solenoid، بالـ tesla'], ['μ₀', 'الـ permeability of free space'], ['n', 'عدد اللفات <b>في المتر</b>'], ['N', 'عدد اللفات <b>الكلي</b>'], ['L', 'طول الـ solenoid بالمتر'], ['I', 'التيار اللي ماشي فيه بالأمبير']] : [['', 'Meaning'], ['B<sub>s</sub>', 'the magnetic field anywhere within the solenoid, in tesla (T)'], ['μ₀', 'the permeability of free space'], ['n', 'the number of coils (turns) <b>per meter</b>'], ['N', 'the <b>total</b> number of turns'], ['L', 'the length of the solenoid in meters'], ['I', 'the current passing through it in amperes']])}
          ${M("<math><mrow><mi>n</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mi>N</mi><mi>L</mi></mfrac></mstyle></mrow></math>")}
          <${Grow} />
          <${Hand} red=${true}>${t('Small n is per meter. Big N is all of them.', html`حرف n الصغير في المتر، و N الكبير للكل.`)}</${Hand}>`),

        fig('ph-solenoid-calc', 'Change one thing at a time', 'غيّر حاجة واحدة كل مرة'),

        page(html`
          <${Interview} title=${t('The solenoid speaks', 'الـ solenoid بيتكلم')} sub=${t('Our interview. The facts are the lecture\'s.', 'الحوار من عندنا، والمعلومات من المحاضرة.')} lines=${A ? [
            ['إحنا', 'إزاي نخلّيك أقوى؟'], ['هو', 'زوّدوا <b>اللفات</b> أو زوّدوا <b>التيار</b>.'],
            ['إحنا', 'ولو طوّلناك بنفس اللفات؟'], ['هو', 'هضعف. اللفات اتفرّقت، فالـ n قلّت.'],
            ['إحنا', 'ولو وسّعنا نصف القطر؟'], ['هو', 'ولا أي فرق. دوّروا عليه في القانون، <b>مش موجود</b>.'],
            ['إحنا', 'وخطوط المجال؟'], ['هو', 'جوايا مستقيمة ومتوازية وقريبة: مجال قوي ومنتظم. وعند الطرفين بتتفرد وترجع من بره، زي المغناطيس.']
          ] : [
            ['Us', 'How do we make you stronger?'], ['Him', 'More <b>turns</b> or more <b>current</b>.'],
            ['Us', 'And if we stretch you, with the same turns?'], ['Him', 'I get weaker. The turns are spread out, so n is smaller.'],
            ['Us', 'What if we make your radius bigger?'], ['Him', 'Nothing changes. Look for it in the formula: it is <b>not there</b>.'],
            ['Us', 'And your field lines?'], ['Him', 'Straight, parallel and close together inside: strong and uniform. They spread at my ends and return around the outside, like the lines of a bar magnet.']
          ]} />
          <${Grow} />
          <${Hand}>${t('Fingers with the current, thumb along B inside.', 'الصوابع مع التيار، والإبهام مع المجال جوه.')}</${Hand}>`),

        page(html`<${H2}>${t('Two quick checks', 'سؤالين على السريع')}</${H2}><div className="hf-phy8-d"><${Box} kind="exam" title=${prac}>${pq('p-n', /the symbol n is/)}<${Gap} h=${10} />${pq('p-out', /magnetic field outside a long/)}</${Box}></div>`),

        exam('The star of the finals', 'نجم الامتحانات', mq('e-26', /0\.1 m long and carries a current of 4 A/), mq('e-23a', /0\.1 m long and carries a current of 4\.0 A/)),

        page(html`
          <${H2}>${t('The same one again', 'هو نفسه تاني')}</${H2}>
          <div className="hf-phy8-d"><${Box} kind="exam">${mq('e-23b', /0\.10 m long/)}</${Box}></div>
          ${S('Three papers, one question. The numbers did not even change: 500 turns, 0.1 m, 4 A. The way to the answer is on the next page.', 'تلات امتحانات وسؤال واحد، والأرقام حتى متغيّرتش: 500 لفة و <bdi dir="ltr">0.1 m</bdi> و <bdi dir="ltr">4 A</bdi>. وطريقة الحل في الصفحة الجاية.')}`),

        page(html`
          <${H2}>${t('Why 25 mT? Bank Q90 on paper', html`ليه <bdi dir="ltr">25 mT</bdi>؟ سؤال 90 في البنك`)}</${H2}>
          ${S('500 turns, 0.10 m long, 4.0 A. Field at the center?', 'عندنا 500 لفة على <bdi dir="ltr">0.10 m</bdi> والتيار <bdi dir="ltr">4.0 A</bdi>. المجال في المنتصف؟')}
          ${Sol(['Turns per meter:', 'اللفات في المتر:', "<math><mrow><mi>n</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mn>500</mn><mn>0.10</mn></mfrac></mstyle><mo>=</mo><mn>5000</mn></mrow></math>"], ['Put it in the law:', 'عوّض في القانون:', "<math><mrow><mi>B</mi><mo>=</mo><mn>4</mn><mi>π</mi><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>7</mn></mrow></msup><mo>×</mo><mn>5000</mn><mo>×</mo><mn>4.0</mn></mrow></math>"], ['Tesla to millitesla:', 'من tesla لـ millitesla:', "<math><mrow><mi>B</mi><mo>=</mo><mn>0.0251</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">T</mi><mspace></mspace></mrow><mo>≈</mo><mn>25</mn><mtext> </mtext><mpadded lspace=\"0\"><mi>mT</mi></mpadded></mrow></math>"])}
          <${Grow} />
          <${Box} kind="watch">${S('It came in January 2025/2026, August 2022/2023 and January 2022/2023. <b>13 mT</b> is there for those who add a factor ½. There is no ½ here.', 'جه في يناير 2025/2026 وأغسطس 2022/2023 ويناير 2022/2023. اختيار <bdi dir="ltr">13 mT</bdi> مستني اللي يضرب في نص، والقانون مفيهوش نص.')}</${Box}>`),

        page(html`<${H2}>${t('Now without help', 'دلوقتي لوحدك')}</${H2}>
          ${S('Watch the length: it is in centimeters.', 'خد بالك من الطول: مكتوب بالسنتيمتر.')}
          <${Box} kind="exam" title=${prac}>${pq('p-800', /800 turns/)}</${Box}>`),

        page(html`
          <${H2}>${t('Example 7.1: as strong as the earth', 'مثال 7.1: قد مجال الأرض')}</${H2}>
          ${S('What current in a solenoid 15 cm long wound with 100 turns would produce a magnetic field equal to that of the earth, 5.1 × 10<sup>−5</sup> T?', 'محتاجين تيار كام في solenoid طوله <bdi dir="ltr">15 cm</bdi> وفيه 100 لفة، عشان يعمل مجال زي مجال الأرض: <span class="ltr">B = 5.1 × 10<sup>−5</sup> T</span>')}
          ${Sol(['Length in meters:', 'الطول بالمتر:', "<math><mrow><mi>L</mi><mo>=</mo><mn>0.15</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow></mrow></math>"], ['Isolate the current:', 'طلّع التيار لوحده:', "<math><mrow><mi>I</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mi>B</mi><mi>L</mi></mrow><mrow><msub><mi>μ</mi><mn>0</mn></msub><mi>N</mi></mrow></mfrac></mstyle></mrow></math>"], ['Substitute:', 'عوّض:', "<span class=\"mw\"><math><mi>I</mi></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>5.1</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>5</mn></mrow></msup><mo>×</mo><mn>0.15</mn></mrow><mrow><mn>4</mn><mi>π</mi><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>7</mn></mrow></msup><mo>×</mo><mn>100</mn></mrow></mfrac></mstyle></mrow></math></span>", "<math><mrow><mi>I</mi><mo>=</mo><mn>6.1</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>2</mn></mrow></msup><mtext> </mtext><mrow><mi mathvariant=\"normal\">A</mi><mspace></mspace></mrow></mrow></math>"])}
          <${Grow} />
          <${Hand}>${t('That is about 61 mA.', html`يعني حوالي <bdi dir="ltr">61 mA</bdi>.`)}</${Hand}>`),

        page(html`<${H2}>${t('And there it is in the exam', 'وأهو جه في الامتحان')}</${H2}><${Box} kind="exam">${mq('e-24', /^A solenoid 15-cm/)}</${Box}>
          <${Box} kind="watch">${S('The question bank (Q91) highlights D but prints "ans A" under it ‡. The letter A is a misprint: A is 3.6 × 10<sup>−2</sup> A. The answer is <b>D</b>.', 'بنك الأسئلة (سؤال 91) مظلل D لكن كاتب تحته حرف A ‡. الحرف ده غلطة طباعة، والإجابة <b>D</b>.')}</${Box}>`),

        page(html`
          <${H2}>${t('Example 7.2: no N, no L!', html`مثال 7.2: مفيش <bdi dir="ltr">N</bdi> ولا <bdi dir="ltr">L</bdi>!`)}</${H2}>
          ${S('A single layer of tightly wound wire, 1.0 mm in diameter, carries 0.081 A. The field inside?', 'طبقة واحدة من سلك ملفوف لازق في بعضه، قطره <bdi dir="ltr">1.0 mm</bdi> وتياره <bdi dir="ltr">0.081 A</bdi>. المجال جوه؟')}
          <${Svg} h=${74} label="Turns that touch: each one takes a length equal to the wire diameter d">
            ${[0, 1, 2, 3, 4, 5, 6, 7].map(j => html`<circle key=${j} cx=${66 + j * 28} cy="24" r="14" fill="var(--hf-grey)" stroke="var(--ink)" strokeWidth="1.8" />`)}
            <path d="M80 42v14M108 42v14M80 50H108" className="hf-phy8-n" />${tx(94, 70, 'd', 'm k')}${tx(140, 62, 'one turn takes d')}</${Svg}>
          ${Sol(['The turns touch, so each takes a length d:', 'اللفات لازقة، فكل لفة واخدة طول d:', "<math><mrow><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mi>N</mi><mi>L</mi></mfrac></mstyle><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mn>1</mn><mi>d</mi></mfrac></mstyle><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mn>1</mn><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>3</mn></mrow></msup></mfrac></mstyle><mo>=</mo><mn>1000</mn></mrow></math>"], ['Put it in the law:', 'عوّض في القانون:', "<math><mrow><mi>B</mi><mo>=</mo><mn>4</mn><mi>π</mi><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>7</mn></mrow></msup><mo>×</mo><mn>1000</mn><mo>×</mo><mn>0.081</mn></mrow></math>", "<math><mrow><mi>B</mi><mo>=</mo><mn>1.02</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>4</mn></mrow></msup><mtext> </mtext><mrow><mi mathvariant=\"normal\">T</mi><mspace></mspace></mrow></mrow></math>"])}
          <${Grow} />
          <${Hand}>${t('Tight winding: n = 1/d, with d in meters.', html`لفات لازقة: <bdi dir="ltr">n = 1/d</bdi> والقطر بالمتر.`)}</${Hand}>`),

        page(html`
          <${Box} kind="watch">${S('The slide and the book print <b>10<sup>−2</sup></b> here ‡, but their numbers give <b>10<sup>−4</sup></b>. The January 2024/2025 choices had only 10<sup>−2</sup>: mark it. If you write the solution, or 10<sup>−4</sup> is a choice, use 10<sup>−4</sup>.', 'السلايد والكتاب كاتبين هنا <bdi dir="ltr">10<sup>−2</sup></bdi> ‡، وأرقامهم نفسها بتدّي <bdi dir="ltr">10<sup>−4</sup></bdi>. في يناير 2024/2025 الاختيار الوحيد اللي بيبدأ بـ 1.02 كان <bdi dir="ltr">1.02 × 10<sup>−2</sup> T</bdi>، فعلّم عليه. لكن لو بتكتب الحل، أو لقيت <bdi dir="ltr">10<sup>−4</sup></bdi> في الاختيارات، فهي الصح.')}</${Box}>
          <div className="hf-phy8-d"><${Box} kind="exam">${mq('e-25', /tightly winding/)}</${Box}></div>`),

        page(html`
          <${H2}>${t('Sheet 7: the 1000-turn solenoid', 'شيت 7: الـ solenoid أبو 1000 لفة')}</${H2}>
          ${S('A long solenoid has 1000 turns uniformly distributed over 0.400 m. What current gives 1.00 × 10<sup>−4</sup> T at its center?', 'عندنا 1000 لفة متوزعين بانتظام على <bdi dir="ltr">0.400 m</bdi>. تيار كام يدّي في المنتصف: <span class="ltr">B = 1.00 × 10<sup>−4</sup> T</span>')}
          ${Sol(['Same law, same unknown as 7.1:', 'نفس القانون ونفس المجهول زي 7.1:', "<math><mrow><mi>I</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mi>B</mi><mi>L</mi></mrow><mrow><msub><mi>μ</mi><mn>0</mn></msub><mi>N</mi></mrow></mfrac></mstyle></mrow></math>"], ['Substitute:', 'عوّض:', "<span class=\"mw\"><math><mi>I</mi></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>1.00</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>4</mn></mrow></msup><mo>×</mo><mn>0.400</mn></mrow><mrow><mn>4</mn><mi>π</mi><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>7</mn></mrow></msup><mo>×</mo><mn>1000</mn></mrow></mfrac></mstyle></mrow></math></span>", "<math><mrow><mi>I</mi><mo>=</mo><mn>0.0318</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">A</mi><mspace></mspace></mrow><mo>=</mo><mn>31.8</mn><mtext> </mtext><mpadded lspace=\"0\"><mi>mA</mi></mpadded></mrow></math>"])}
          <${Grow} />
          <${Box} kind="watch">${S('The question prints 10<sup>4</sup> T ‡: the minus sign was lost. The sheet\'s own solution uses 10<sup>−4</sup>. As printed it would need over 3 million amperes. It is also in Sheet 6, and it is Q6 of the book\'s Sheet 7.', 'السؤال مطبوع <bdi dir="ltr">10<sup>4</sup> T</bdi> والسالب واقع ‡. حل الشيت نفسه مستخدم <bdi dir="ltr">10<sup>−4</sup></bdi>. لو المطبوع صح كنا هنحتاج أكتر من 3 مليون أمبير. وهو كمان في شيت 6، وسؤال 6 في شيت الكتاب.')}</${Box}>`),

        page(html`
          <${H2}>${t('Three steps, every time', 'تلات خطوات، كل مرة')}</${H2}>
          ${Sol(['Lengths to meters, mT to T.', 'حوّل الأطوال لمتر، والـ mT لـ T.'], ['Write the law and isolate the unknown.', 'اكتب القانون وطلّع المجهول لوحده.', "<math><mrow><mi>I</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mi>B</mi><mi>L</mi></mrow><mrow><msub><mi>μ</mi><mn>0</mn></msub><mi>N</mi></mrow></mfrac></mstyle><mspace width=\"2em\"></mspace><mi>N</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mi>B</mi><mi>L</mi></mrow><mrow><msub><mi>μ</mi><mn>0</mn></msub><mi>I</mi></mrow></mfrac></mstyle></mrow></math>"], ['Substitute, and check the power of ten.', 'عوّض، وراجع أس العشرة.'])}
          <div className="hf-phy8-d"><${Box} kind="exam">${mq('s-1000', /1 000 turns/)}</${Box}></div>`),

        page(html`
          <${H1}>${t('One moving charge', 'شحنة واحدة بتتحرك')}</${H1}>
          <${Talk} who="prot">${X('I am sitting still. Why does your compass not move?', 'أنا واقف مكاني. ليه البوصلة مش بتتحرك؟')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('Because a charge creates a magnetic field <b>only when it is moving</b>.', 'عشان الشحنة بتعمل مجال مغناطيسي <b>لما تكون بتتحرك بس</b>.')}</${Talk}>
          ${TB('104px 1fr', A ? [['النقطة', 'معناها'], ['Source point', 'مكان الشحنة المتحركة'], ['Field point', 'النقطة P اللي عايزين المجال عندها']] : [['Name', 'What it is'], ['Source point', 'location of the moving charge'], ['Field point', 'the point P where we want to find the field']])}
          <${Grow} />
          <${Hand}>${t('From here on it is the book\'s Chapter 7.', 'من هنا ورايح إحنا في الفصل السابع من الكتاب.')}</${Hand}>`, t('Moving charge', 'الشحنة المتحركة')),

        page(html`
          <${H2}>${t('How strong?', 'قوي قد إيه؟')}</${H2}>
          ${S('For a point charge moving with <b>constant speed</b>:', 'لشحنة نقطية بتتحرك <b>بسرعة ثابتة</b>:')}
          ${M("<math><mrow><mi>B</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><msub><mi>μ</mi><mn>0</mn></msub><mrow><mn>4</mn><mi>π</mi></mrow></mfrac></mstyle><mspace width=\"0.1667em\"></mspace><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mi>q</mi><mspace width=\"0.1667em\"></mspace><mi>v</mi><mrow><mspace width=\"0.1667em\"></mspace><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>φ</mi></mrow><msup><mi>r</mi><mn class=\"tml-sml-pad\">2</mn></msup></mfrac></mstyle></mrow></math>")}
          ${S('φ is the angle between v and r. r is the distance from the charge to P.', 'الزاوية φ بين v و r. والحرف r هو المسافة من الشحنة لـ P.')}
          ${S('The same thing with vectors:', 'نفس الكلام بالمتجهات:')}
          ${M("<math><mrow><mover><mi>B</mi><mo stretchy=\"false\" class=\"tml-vec chr-med wbk-med-vec\">→</mo></mover><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><msub><mi>μ</mi><mn>0</mn></msub><mrow><mn>4</mn><mi>π</mi></mrow></mfrac></mstyle><mspace width=\"0.1667em\"></mspace><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mi>q</mi><mspace width=\"0.1667em\"></mspace><mover><mi>v</mi><mo stretchy=\"false\" class=\"tml-vec chr-sml wbk-sml-vec\">→</mo></mover><mo>×</mo><mover><mi>r</mi><mo stretchy=\"false\" class=\"chr-sml wbk-sml-acc\" style=\"math-depth:0;\">ˆ</mo></mover></mrow><msup><mi>r</mi><mn class=\"tml-sml-pad\">2</mn></msup></mfrac></mstyle></mrow></math>", "<math><mrow><mover><mi>r</mi><mo stretchy=\"false\" class=\"chr-sml wbk-sml-acc\" style=\"math-depth:0;\">ˆ</mo></mover><mo>=</mo><mover><mi>r</mi><mo stretchy=\"false\" class=\"tml-vec chr-sml wbk-sml-vec\">→</mo></mover><mi>/</mi><mi>r</mi></mrow></math>")}
          ${S('r̂ is the <b>unit</b> vector from the source point to the field point: it gives only the direction.', 'المتجه r̂ هو <b>متجه وحدة</b> من المصدر للنقطة: بيقول الاتجاه بس.')}
          <${Grow} />
          <${Hand} red=${true}>${t('r is squared here. Do not forget it.', 'المسافة هنا تربيع. متنساش.')}</${Hand}>`),

        fig('ph-charge-field', 'Move P around the charge', 'لفّ بالنقطة P حوالين الشحنة'),

        page(html`
          <${H2}>${t('The direction, in three sentences', 'الاتجاه في تلات جمل')}</${H2}>
          <${UL} items=${A ? ['المجال <b>عمودي</b> على المستوى اللي فيه r و v.', 'خطوط المجال <b>دواير</b> مركزها على خط السرعة، وفي مستويات عمودية على الخط ده.', '<b>اليد اليمين للشحنة الموجبة:</b> الإبهام مع v، والصوابع بتلف مع خطوط المجال. والسالبة بالعكس ‡.'] : ['B is <b>perpendicular</b> to the plane that holds r and v.', 'The field lines are <b>circles</b> centered on the line of v, lying in planes perpendicular to that line.', '<b>Right hand, + charge:</b> point the thumb in the direction of v. Your fingers curl around the charge in the direction of the field lines. For a − charge it is opposite ‡.']} />
          ${TB('1fr 84px', A ? [['مكان P', 'المجال'], ['على خط الحركة، قدام أو ورا', 'صفر'], ['من الجنب، الزاوية 90', 'أكبر قيمة']] : [['Where is P?', 'B'], ['on the line of motion, ahead or behind', 'zero'], ['at the side, φ = 90°', 'the largest']])}`),

        page(html`
          <${H2}>${t('Moving or not?', 'بتتحرك ولا لأ؟')}</${H2}>
          <${Box} kind="brain">${S('A proton flies straight at you. What is its magnetic field exactly where you stand?', 'بروتون جاي عليك على طول. مجاله المغناطيسي عندك بالظبط كام؟')}<${Reveal} id="pro"><${Hand}>${t('Zero: you are on its line of motion.', 'صفر: إنت على خط حركته.')}</${Hand}></${Reveal}></${Box}>
          <div className="hf-phy8-d"><${Box} kind="exam" title=${prac}>${pq('p-rest', /at rest in the laboratory/)}</${Box}></div>`),

        page(html`
          <${H2}>${t('Book Sheet 7, Q1: Bohr\'s hydrogen atom', 'شيت الكتاب 7، س1: ذرة Bohr')}</${H2}>
          <${Svg} h=${112} label="An electron on a circle around the proton: the velocity is perpendicular to the radius">
            <circle cx="104" cy="58" r="44" className="hf-phy8-n" strokeDasharray="5 4" /><path d="M104 58H148" className="hf-phy8-w" />
            <circle cx="104" cy="58" r="9" fill="var(--hf-red)" /><path d="M99 58h10M104 53v10" stroke="var(--paper)" strokeWidth="2" /><circle cx="148" cy="58" r="8" fill="var(--hf-k)" /><path d="M144 58h8" stroke="var(--paper)" strokeWidth="2" />
            ${Vec(148, 48, 0, -36, 'i')}${tx(158, 26, 'v', 'i')}${tx(124, 52, 'r', 'i')}${tx(184, 50, 'v is along the')}${tx(184, 69, 'circle: φ = 90°')}</${Svg}>
          ${S('Distance 5.29 × 10<sup>−11</sup> m, speed 2.19 × 10<sup>6</sup> m/s. Field at the proton?', 'المسافة <bdi dir="ltr">5.29 × 10<sup>−11</sup> m</bdi> والسرعة <bdi dir="ltr">2.19 × 10<sup>6</sup> m/s</bdi>. المجال عند البروتون؟')}
          ${Sol(['sin 90° = 1, so:', 'الـ sin بتاع 90 بواحد، يبقى:', "<math><mrow><mi>B</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><msub><mi>μ</mi><mn>0</mn></msub><mrow><mn>4</mn><mi>π</mi></mrow></mfrac></mstyle><mspace width=\"0.1667em\"></mspace><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mi>q</mi><mi>v</mi></mrow><msup><mi>r</mi><mn class=\"tml-sml-pad\">2</mn></msup></mfrac></mstyle></mrow></math>"], ['Substitute:', 'عوّض:', "<span class=\"mw\"><math><mi>B</mi></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>7</mn></mrow></msup><mo>×</mo><mn>1.6</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>19</mn></mrow></msup><mo>×</mo><mn>2.19</mn><mo>×</mo><msup><mn>10</mn><mn>6</mn></msup></mrow><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>5.29</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>11</mn></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mn>2</mn></msup></mfrac></mstyle></mrow></math></span>", "<math><mrow><mi>B</mi><mo>=</mo><mn>12.5</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">T</mi><mspace></mspace></mrow></mrow></math>"])}`),

        page(html`<${H2}>${t('Your turn with Bohr', 'دورك مع Bohr')}</${H2}><${Box} kind="exam">${mq('s-bohr', /Bohr/)}</${Box}>`),

        page(html`
          <${H1}>${t('From a charge to a wire', 'من شحنة لسلك')}</${H1}>
          ${S('The total field of several moving charges is the <b>vector sum</b> of the fields of the individual charges. In a piece of wire of length dl and area A:', 'المجال الكلي لكذا شحنة بتتحرك هو <b>الجمع الاتجاهي</b> لمجال كل واحدة. وفي جزء سلك طوله dl ومساحته A:')}
          ${Sol(['All the moving charge in it:', 'كل الشحنة المتحركة اللي فيه:', "<math><mrow><mi>d</mi><mi>Q</mi><mo>=</mo><mi>n</mi><mi>q</mi><mi>A</mi><mspace width=\"0.1667em\"></mspace><mi>d</mi><mi>l</mi></mrow></math>"], ['It is as if dQ moves with the drift velocity:', 'كأن dQ كلها ماشية بسرعة الانجراف:', "<math><mrow><mi>d</mi><mi>B</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><msub><mi>μ</mi><mn>0</mn></msub><mrow><mn>4</mn><mi>π</mi></mrow></mfrac></mstyle><mspace width=\"0.1667em\"></mspace><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mi>|</mi><mi>d</mi><mi>Q</mi><mi>|</mi><mspace width=\"0.1667em\"></mspace><msub><mi>v</mi><mi>d</mi></msub><mrow><mspace width=\"0.1667em\"></mspace><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>φ</mi></mrow><msup><mi>r</mi><mn class=\"tml-sml-pad\">2</mn></msup></mfrac></mstyle></mrow></math>", "<math><mrow><mi>d</mi><mi>B</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><msub><mi>μ</mi><mn>0</mn></msub><mrow><mn>4</mn><mi>π</mi></mrow></mfrac></mstyle><mspace width=\"0.1667em\"></mspace><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mi>n</mi><mi>|</mi><mi>q</mi><mi>|</mi><msub><mi>v</mi><mi>d</mi></msub><mi>A</mi><mspace width=\"0.1667em\"></mspace><mi>d</mi><mi>l</mi><mrow><mspace width=\"0.1667em\"></mspace><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>φ</mi></mrow><msup><mi>r</mi><mn class=\"tml-sml-pad\">2</mn></msup></mfrac></mstyle></mrow></math>"], ['And I = nqv<sub>d</sub>A:', 'والتيار <bdi dir="ltr">I = nqv<sub>d</sub>A</bdi>:', "<math><mrow><mi>d</mi><mi>B</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><msub><mi>μ</mi><mn>0</mn></msub><mrow><mn>4</mn><mi>π</mi></mrow></mfrac></mstyle><mspace width=\"0.1667em\"></mspace><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mi>I</mi><mspace width=\"0.1667em\"></mspace><mi>d</mi><mi>l</mi><mrow><mspace width=\"0.1667em\"></mspace><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>φ</mi></mrow><msup><mi>r</mi><mn class=\"tml-sml-pad\">2</mn></msup></mfrac></mstyle></mrow></math>"])}
          <${Grow} />
          <${Box} kind="watch">${S('Here n is the number of charges per unit <b>volume</b>, not turns per meter.', 'حرف n هنا عدد الشحنات في وحدة <b>الحجم</b>، مش اللفات في المتر.')}</${Box}>`, t('Biot-Savart', 'قانون Biot-Savart')),

        page(html`
          <${H2}>${t('The Biot-Savart law', 'قانون Biot-Savart')}</${H2}>
          ${S('Add all the elements of the wire:', 'اجمع كل أجزاء السلك:')}
          ${M("<math><mrow><mover><mi>B</mi><mo stretchy=\"false\" class=\"tml-vec chr-med wbk-med-vec\">→</mo></mover><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><msub><mi>μ</mi><mn>0</mn></msub><mrow><mn>4</mn><mi>π</mi></mrow></mfrac></mstyle><mo movablelimits=\"false\">∫</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mi>I</mi><mspace width=\"0.1667em\"></mspace><mi>d</mi><mover><mi>l</mi><mo stretchy=\"false\" class=\"tml-vec chr-med wbk-med-vec\">→</mo></mover><mo>×</mo><mover><mi>r</mi><mo stretchy=\"false\" class=\"chr-sml wbk-sml-acc\" style=\"math-depth:0;\">ˆ</mo></mover></mrow><msup><mi>r</mi><mn class=\"tml-sml-pad\">2</mn></msup></mfrac></mstyle></mrow></math>")}
          <${Svg} h=${112} label="A horizontal wire with the current to the right: dB comes out of the page above the wire and goes into the page below it">
            ${Wire('M14 56H200')}${Flow('M14 56H200', 1)}<path d="M92 56h26" stroke="var(--hf-k)" strokeWidth="9" />${tx(105, 40, 'dl', 'm k')}${Vec(24, 38, 36, 0, 'r')}${tx(36, 28, 'I', 'r')}
            ${Sym(150, 18, true, 'k')}${Sym(150, 94, false, 'k')}${tx(170, 23, 'dB out of the page', 'k')}${tx(170, 99, 'dB into the page', 'k')}</${Svg}>
          ${S('The lines of one element are like those of a + charge dQ moving with the drift velocity: <b>circles</b> in planes perpendicular to dl, centered on the line of dl. So on one side of the wire dB comes <b>out</b> of the page, on the other side it goes <b>in</b>.', 'خطوط الجزء الواحد زي خطوط شحنة موجبة dQ ماشية بسرعة الانجراف: <b>دواير</b> في مستويات عمودية على dl ومركزها على خطه. فعلى ناحية من السلك dB <b>طالع</b> من الصفحة، وعلى التانية <b>داخل</b>.')}
          <${Grow} />
          <${Hand}>${t('Thumb along I, fingers curl with B. Try it on the drawing.', 'الإبهام مع التيار والصوابع مع المجال. جرّبها على الرسمة.')}</${Hand}>`),

        page(html`
          <${H1}>${t('A straight wire', 'سلك مستقيم')}</${H1}>
          ${S('The wire lies on the y axis from −a to a, with I upward. P is on the x axis at the distance x. Take an element dy at the height y:', 'السلك على محور y من <bdi dir="ltr">−a</bdi> لـ <bdi dir="ltr">a</bdi> والتيار لفوق. والنقطة P على محور x على بعد x. خد جزء dy على ارتفاع y:')}
          ${Sol(['Its distance from P:', 'بعده عن P:', "<math><mrow><mi>r</mi><mo>=</mo><msqrt><mrow><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup></mrow></msqrt></mrow></math>"], ['The sine:', 'الـ sin:', "<math><mrow><mrow><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>φ</mi><mo>=</mo><mrow><mi>sin</mi><mo>⁡</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>π</mi><mo>−</mo><mi>φ</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mi>x</mi><msqrt><mrow><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup></mrow></msqrt></mfrac></mstyle></mrow></math>"], ['So the cross product has the size:', 'يبقى مقدار الـ cross product:', "<math><mrow><mi>|</mi><mi>d</mi><mover><mi>l</mi><mo stretchy=\"false\" class=\"tml-vec chr-med wbk-med-vec\">→</mo></mover><mo>×</mo><mover><mi>r</mi><mo stretchy=\"false\" class=\"chr-sml wbk-sml-acc\" style=\"math-depth:0;\">ˆ</mo></mover><mi>|</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mi>x</mi><mspace width=\"0.1667em\"></mspace><mi>d</mi><mi>l</mi></mrow><msqrt><mrow><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup></mrow></msqrt></mfrac></mstyle></mrow></math>"])}
          <${Grow} />
          <${Hand}>${t('Every dB at P goes into the page, so we just add sizes.', 'كل dB عند P داخلة الصفحة، فبنجمع المقادير على طول.')}</${Hand}>`, t('Straight wire', 'السلك المستقيم')),

        fig('ph-wire-element', 'Slide the element, then stretch the wire', 'حرّك الجزء، وبعدين طوّل السلك'),

        page(html`
          <${H2}>${t('Add them up', 'اجمعهم')}</${H2}>
          ${M("<span class=\"mw\"><math><mi>B</mi></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><msub><mi>μ</mi><mn>0</mn></msub><mi>I</mi></mrow><mrow><mn>4</mn><mi>π</mi></mrow></mfrac></mstyle><msubsup><mo movablelimits=\"false\">∫</mo><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mi>a</mi></mrow><mi>a</mi></msubsup><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mi>x</mi><mspace width=\"0.1667em\"></mspace><mi>d</mi><mi>y</mi></mrow><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mn>3</mn><mi>/</mi><mn>2</mn></mrow></msup></mfrac></mstyle></mrow></math></span>", "<math><mrow><mi>B</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><msub><mi>μ</mi><mn>0</mn></msub><mi>I</mi></mrow><mrow><mn>4</mn><mi>π</mi></mrow></mfrac></mstyle><mspace width=\"0.1667em\"></mspace><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>2</mn><mi>a</mi></mrow><mrow><mi>x</mi><msqrt><mrow><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><msup><mi>a</mi><mn>2</mn></msup></mrow></msqrt></mrow></mfrac></mstyle></mrow></math>")}
          ${S('<b>Long wire</b>, 2a ≫ x: the root is about a, and a cancels.', 'لو <b>السلك طويل</b> <bdi dir="ltr">(2a ≫ x)</bdi>: الجذر تقريبًا a، والـ a بتروح.')}
          ${M("<math><mrow><mi>B</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><msub><mi>μ</mi><mn>0</mn></msub><mi>I</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>2</mn><mi>a</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow><mrow><mn>4</mn><mi>π</mi><mi>x</mi><mi>a</mi></mrow></mfrac></mstyle><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><msub><mi>μ</mi><mn>0</mn></msub><mi>I</mi></mrow><mrow><mn>2</mn><mi>π</mi><mi>x</mi></mrow></mfrac></mstyle></mrow></math>")}
          <${Def}>${X('<b>Field near a long, straight current-carrying conductor</b>, at the distance r:', 'المجال قريب من <b>سلك طويل مستقيم</b> فيه تيار، على بعد r:')}</${Def}>
          ${M("<math><mrow><mi>B</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><msub><mi>μ</mi><mn>0</mn></msub><mi>I</mi></mrow><mrow><mn>2</mn><mi>π</mi><mi>r</mi></mrow></mfrac></mstyle></mrow></math>")}
          <${Grow} />
          <${Hand} red=${true}>${t('It falls as 1/r, not 1/r².', html`بيقل مع <bdi dir="ltr">1/r</bdi> مش <bdi dir="ltr">1/r²</bdi>`)}</${Hand}>`),

        fig('ph-long-wire', 'The long wire, seen from its end', 'السلك الطويل من ناحية طرفه'),

        page(html`
          <${H2}>${t('Book Sheet 7, Q2 and Q3', 'شيت الكتاب 7: س2 و س3')}</${H2}>
          <${P} small=${true}>${X('<b>Q2.</b> A lightning bolt carries 1.00 × 10<sup>4</sup> A. Field 100 m from it?', '<b>س2.</b> صاعقة تيارها <bdi dir="ltr">1.00 × 10<sup>4</sup> A</bdi>. المجال على بعد <bdi dir="ltr">100 m</bdi>؟')}</${P}>
          ${M("<math><mrow><mi>B</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>4</mn><mi>π</mi><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>7</mn></mrow></msup><mo>×</mo><msup><mn>10</mn><mn>4</mn></msup></mrow><mrow><mn>2</mn><mi>π</mi><mo>×</mo><mn>100</mn></mrow></mfrac></mstyle></mrow></math>", "<math><mrow><mi>B</mi><mo>=</mo><mn>2.00</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>5</mn></mrow></msup><mtext> </mtext><mrow><mi mathvariant=\"normal\">T</mi><mspace></mspace></mrow><mo>=</mo><mn>20.0</mn><mtext> </mtext><mi>μ</mi><mrow><mi mathvariant=\"normal\">T</mi><mspace></mspace></mrow></mrow></math>")}
          ${S('It extends far above and below you, so it is a <b>long straight wire</b>.', 'ممتدة بعيد فوقك وتحتك، يبقى <b>سلك طويل مستقيم</b>.')}
          <${P} small=${true}>${X('<b>Q3.</b> 1.00 A in a long, thin conductor. Field at 100 cm?', '<b>س3.</b> سلك رفيع طويل تياره <bdi dir="ltr">1.00 A</bdi>. المجال على بعد <bdi dir="ltr">100 cm</bdi>؟')}</${P}>
          ${M("<math><mrow><mi>B</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>4</mn><mi>π</mi><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>7</mn></mrow></msup><mo>×</mo><mn>1.00</mn></mrow><mrow><mn>2</mn><mi>π</mi><mo>×</mo><mn>1.00</mn></mrow></mfrac></mstyle></mrow></math>", "<math><mrow><mi>B</mi><mo>=</mo><mn>2.00</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>7</mn></mrow></msup><mtext> </mtext><mrow><mi mathvariant=\"normal\">T</mi><mspace></mspace></mrow></mrow></math>")}
          <${Grow} />
          <${Hand} red=${true}>${t('100 cm is 1.00 m. Convert first!', html`الـ <bdi dir="ltr">100 cm</bdi> متر واحد. حوّل الأول!`)}</${Hand}>`),

        exam('The bolt and the thin wire', 'الصاعقة والسلك الرفيع', mq('s-bolt', /lightning/), mq('s-thin', /long, thin conductor/)),

        page(html`
          <${Fireside} sub=${t('Tonight: an electric and a magnetic field line (our chat)', 'الليلة: خط مجال كهربي وخط مغناطيسي (حوار من عندنا)')} />
          <${Chat} names=${['Electric', 'Magnetic']} lines=${A ? [
            [0, 'أنا بخرج <b>لبره</b> من خط شحنات موجب.'], [1, 'وأنا بلف <b>حوالين</b> التيار اللي عملني.'],
            [0, 'ببدأ عند شحنة وبنتهي عند شحنة.'], [1, 'أنا حلقة <b>مقفولة</b>. مليش بداية ولا نهاية.'],
            [0, 'يعني مفيش شحنة مغناطيسية تبدأ منها؟'], [1, 'مفيش. ولا <b>monopole</b> لوحده.'],
            [0, 'ولو قفلنا عليك صندوق؟'], [1, 'أي خط يدخله لازم يطلع منه. فالـ <b>flux</b> الكلي صفر.']
          ] : [
            [0, 'I <b>radiate outward</b> from a + line charge.'], [1, 'I <b>encircle</b> the current that is my source.'],
            [0, 'I begin and end at electric charges.'], [1, 'I am a <b>closed loop</b>. I never have end points.'],
            [0, 'So there is no magnetic charge to start from?'], [1, 'No isolated one. No magnetic <b>monopoles</b>.'],
            [0, 'And if we close a box around part of you?'], [1, 'Any line that enters must also emerge. The total <b>flux</b> is zero.']
          ]} />`),

        page(html`<${H2}>${t('True or false?', 'صح ولا غلط؟')}</${H2}>${S('In the book: the total magnetic flux through any closed surface is <b>zero</b>.', 'في الكتاب: الفيض المغناطيسي الكلي خلال أي سطح مقفول <b>يساوي صفر</b>.')}<div className="hf-phy8-d"><${Box} kind="exam" title=${prac}>${pq('p-lines', /begin at one end and stop/)}<${Gap} h=${10} />${pq('p-flux', /flux through any closed surface/)}</${Box}></div>`),

        page(html`
          <${H1}>${t('Two parallel wires', 'سلكين متوازيين')}</${H1}>
          ${S('Two long, straight, parallel wires carry I₁ and I₂ in the same direction. Call wire 2 the <b>source wire</b> and wire 1 the <b>test wire</b>.', 'سلكين طوال متوازيين فيهم I₁ و I₂ في نفس الاتجاه. سلك 2 هو المصدر <b>(source wire)</b>، وسلك 1 اللي بنختبر عليه <b>(test wire)</b>.')}
          ${Sol(['Wire 2 makes a field at wire 1, perpendicular to it:', 'سلك 2 بيعمل مجال عند سلك 1، عمودي عليه:', "<math><mrow><msub><mi>B</mi><mn>2</mn></msub><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><msub><mi>μ</mi><mn>0</mn></msub><msub><mi>I</mi><mn>2</mn></msub></mrow><mrow><mn>2</mn><mi>π</mi><mi>r</mi></mrow></mfrac></mstyle></mrow></math>"], ['That field pushes a length l of wire 1:', 'المجال ده بيأثر على طول l من سلك 1:', "<math><mrow><msub><mi>F</mi><mn>1</mn></msub><mo>=</mo><msub><mi>I</mi><mn>1</mn></msub><mi>l</mi><msub><mi>B</mi><mn>2</mn></msub><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><msub><mi>μ</mi><mn>0</mn></msub><msub><mi>I</mi><mn>1</mn></msub><msub><mi>I</mi><mn>2</mn></msub></mrow><mrow><mn>2</mn><mi>π</mi><mi>r</mi></mrow></mfrac></mstyle><mspace width=\"0.1667em\"></mspace><mi>l</mi></mrow></math>"], ['<b>Force per unit length:</b>', '<b>القوة على وحدة الطول:</b>', "<math><mrow><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><msub><mi>F</mi><mi>B</mi></msub><mi>l</mi></mfrac></mstyle><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><msub><mi>μ</mi><mn>0</mn></msub><msub><mi>I</mi><mn>1</mn></msub><msub><mi>I</mi><mn>2</mn></msub></mrow><mrow><mn>2</mn><mi>π</mi><mi>r</mi></mrow></mfrac></mstyle></mrow></math>"])}
          <${Grow} />
          <${Hand}>${t('Same size on both wires, even when I₁ ≠ I₂: the product is the same.', 'نفس المقدار على السلكين حتى لو التيارين مختلفين، لأن حاصل الضرب واحد.')}</${Hand}>`, t('Two wires', 'سلكين')),

        fig('ph-two-wires', 'Flip one current and watch the forces', 'اقلب تيار واحد وراقب القوى'),

        page(html`
          <${Box} kind="watch">${S('Currents in the <b>same direction attract</b>. Currents in <b>opposite directions repel</b>. It is the reverse of what you know from charges.', 'التيارين في <b>نفس الاتجاه بيتجاذبوا</b>، و <b>عكس بعض بيتنافروا</b>. وده عكس اللي تعرفه عن الشحنات.')}</${Box}>
          <${H2}>${t('What is one ampere?', 'يعني إيه أمبير واحد؟')}</${H2}>
          <${Def}>${X('The <b>unvarying</b> current that, if present in each of the two parallel conductors of <b>infinite length</b> and <b>one meter apart in empty space</b>, causes each conductor to experience a force of exactly <b>2 × 10<sup>−7</sup> N per meter</b> of length.', 'التيار <b>الثابت</b> اللي لو مشي في كل سلك من سلكين متوازيين <b>طولهم لا نهائي</b> وبينهم <b>متر واحد في الفراغ</b>، يخلي على كل سلك قوة بالظبط: <span class="ltr"><b>2 × 10<sup>−7</sup> N per meter of length</b></span>')}</${Def}>
          ${S('Where does the number come from? Put 1 A, 1 A and 1 m in the law:', 'الرقم جه منين؟ حط أمبير وأمبير ومتر في القانون:')}
          ${M("<math><mrow><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mi>F</mi><mi>l</mi></mfrac></mstyle><mo>=</mo><mn>2</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>7</mn></mrow></msup><mo>×</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>1</mn><mo>×</mo><mn>1</mn></mrow><mn>1</mn></mfrac></mstyle></mrow></math>")}`),

        page(html`
          <${H2}>${t('Example 7.7', 'مثال 7.7')}</${H2}>
          ${S('Two long parallel conductors, 10 cm apart, carry 5.0 A and 8.0 A in the same direction. Force per unit length on each?', 'سلكين طوال متوازيين بينهم <bdi dir="ltr">10 cm</bdi>، فيهم <bdi dir="ltr">5.0 A</bdi> و <bdi dir="ltr">8.0 A</bdi> في نفس الاتجاه. القوة على وحدة الطول لكل واحد؟')}
          ${M("<math><mrow><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mi>F</mi><mi>L</mi></mfrac></mstyle><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><msub><mi>μ</mi><mn>0</mn></msub><msub><mi>I</mi><mn>1</mn></msub><msub><mi>I</mi><mn>2</mn></msub></mrow><mrow><mn>2</mn><mi>π</mi><mi>a</mi></mrow></mfrac></mstyle></mrow></math>", "<math><mrow><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mi>F</mi><mi>L</mi></mfrac></mstyle><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>4</mn><mi>π</mi><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>7</mn></mrow></msup><mo>×</mo><mn>5</mn><mo>×</mo><mn>8</mn></mrow><mrow><mn>2</mn><mi>π</mi><mo>×</mo><mn>0.1</mn></mrow></mfrac></mstyle></mrow></math>", "<math><mrow><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mi>F</mi><mi>L</mi></mfrac></mstyle><mo>=</mo><mn>8.0</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>5</mn></mrow></msup><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow><mi>/</mi><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow></mrow></mrow></math>")}
          ${S('Same direction, so it is an <b>attractive</b> force.', 'نفس الاتجاه، يبقى قوة <b>تجاذب</b>.')}
          <${Grow} />
          <${Hand}>${t('Two answers in one: the size and the word attractive.', 'الإجابة حاجتين: الرقم، وكلمة تجاذب.')}</${Hand}>`),

        page(html`<${H2}>${t('Size and direction', 'المقدار والاتجاه')}</${H2}><${Box} kind="exam">${mq('l-77', /separated by a distance/)}</${Box}>`),

        page(html`
          <${H2}>${t('Book Sheet 7, Q5: the same two wires, slowly', 'شيت الكتاب 7، س5: نفس السلكين بالراحة')}</${H2}>
          ${Sol(['<b>(a)</b> Field of I₁ at I₂:', 'المطلوب <b>(a)</b>: مجال I₁ عند I₂:', "<math><mrow><msub><mi>B</mi><mn>1</mn></msub><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>2</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>7</mn></mrow></msup><mo>×</mo><mn>5.00</mn></mrow><mn>0.100</mn></mfrac></mstyle></mrow></math>", "<math><mrow><msub><mi>B</mi><mn>1</mn></msub><mo>=</mo><mn>1.00</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>5</mn></mrow></msup><mtext> </mtext><mrow><mi mathvariant=\"normal\">T</mi><mspace></mspace></mrow></mrow></math>"], ['<b>(b)</b> Force per length by I₁ on I₂, toward I₁:', 'المطلوب <b>(b)</b>: قوة I₁ على I₂، ناحية I₁:', "<math><mrow><msub><mi>B</mi><mn>1</mn></msub><msub><mi>I</mi><mn>2</mn></msub><mo>=</mo><mn>8.00</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>5</mn></mrow></msup><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow><mi>/</mi><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow></mrow></mrow></math>"], ['<b>(c)</b> Field of I₂ at I₁:', 'المطلوب <b>(c)</b>: مجال I₂ عند I₁:', "<math><mrow><msub><mi>B</mi><mn>2</mn></msub><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>2</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>7</mn></mrow></msup><mo>×</mo><mn>8.00</mn></mrow><mn>0.100</mn></mfrac></mstyle></mrow></math>", "<math><mrow><msub><mi>B</mi><mn>2</mn></msub><mo>=</mo><mn>1.60</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>5</mn></mrow></msup><mtext> </mtext><mrow><mi mathvariant=\"normal\">T</mi><mspace></mspace></mrow></mrow></math>"], ['<b>(d)</b> Force per length by I₂ on I₁, toward I₂:', 'المطلوب <b>(d)</b>: قوة I₂ على I₁، ناحية I₂:', "<math><mrow><msub><mi>B</mi><mn>2</mn></msub><msub><mi>I</mi><mn>1</mn></msub><mo>=</mo><mn>8.00</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>5</mn></mrow></msup><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow><mi>/</mi><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow></mrow></mrow></math>"])}
          <${Grow} />
          <${Hand} red=${true}>${t('The fields differ. The forces are equal and opposite.', 'المجالين مختلفين، والقوتين متساويتين وعكس بعض.')}</${Hand}>`),

        page(html`<${H2}>${t('Part (a) as a question', 'المطلوب الأول كسؤال')}</${H2}><${Box} kind="exam">${mq('s-q5', /separated by 10\.0 cm/)}</${Box}>`),

        fig('ph-three-wires', 'Example 7.3: into or out of the page?', 'مثال 7.3: داخل ولا طالع؟', t('Many wires', 'أكتر من سلك')),

        page(html`
          <${H2}>${t('Example 7.3 on paper', 'مثال 7.3 على الورق')}</${H2}>
          ${TB('46px 1fr 74px', A ? [['سلك', 'مكانه وتياره وبعده', 'المجال'], ['<bdi dir="ltr">4I</bdi>', 'فوقه، يمين، <bdi dir="ltr">2 m</bdi>', 'داخل'], ['<bdi dir="ltr">2I</bdi>', 'تحته، شمال، <bdi dir="ltr">1 m</bdi>', 'داخل'], ['<bdi dir="ltr">3I</bdi>', 'تحته، يمين، <bdi dir="ltr">3 m</bdi>', '<b>طالع</b>']] : [['Wire', 'Seen from the origin', 'Field'], ['1', 'above, 4I right, 2 m', 'into'], ['2', 'below, 2I left, 1 m', 'into'], ['3', 'below, 3I right, 3 m', '<b>out of</b>']])}
          ${M("<math><mrow><mi>B</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><msub><mi>μ</mi><mn>0</mn></msub><mrow><mn>2</mn><mi>π</mi></mrow></mfrac></mstyle><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">[</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>4</mn><mi>I</mi></mrow><mn>2</mn></mfrac></mstyle><mo>+</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>2</mn><mi>I</mi></mrow><mn>1</mn></mfrac></mstyle><mo>−</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>3</mn><mi>I</mi></mrow><mn>3</mn></mfrac></mstyle><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">]</mo></mrow></mrow></math>", "<math><mrow><mi>B</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>3</mn><msub><mi>μ</mi><mn>0</mn></msub><mi>I</mi></mrow><mrow><mn>2</mn><mi>π</mi></mrow></mfrac></mstyle></mrow></math>", "<math><mrow><mi>B</mi><mo>=</mo><mn>2</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>7</mn></mrow></msup><mo>×</mo><mn>3</mn><mo>×</mo><mn>20</mn></mrow></math>", "<math><mrow><mi>B</mi><mo>=</mo><mn>1.2</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>5</mn></mrow></msup><mtext> </mtext><mrow><mi mathvariant=\"normal\">T</mi><mspace></mspace></mrow></mrow></math>")}
          ${S('Into the page.', 'لجوه الصفحة.')}
          <${Grow} />
          <${Box} kind="watch">${S('The book writes the bracket with three plus signs ‡. That would give 5. Its result, 3, is right: the third term is negative.', 'الكتاب كاتب القوس كله بعلامة + ‡، وده يدّي 5. الناتج 3 صح، والتالت بالسالب.')}</${Box}>`),

        page(html`<${H2}>${t('Three wires, one origin', 'تلات أسلاك ونقطة واحدة')}</${H2}><${Box} kind="exam">${mq('l-73', /^Three long wires/)}</${Box}>`),

        fig('ph-cancel-point', 'Example 7.6: hunt for the quiet point', 'مثال 7.6: دوّر على النقطة الهادية'),

        page(html`
          <${H2}>${t('Example 7.6 on paper', 'مثال 7.6 على الورق')}</${H2}>
          ${S('Two long parallel wires, d apart, carry I and 5I in the same direction. At which point r, from I, do their fields cancel?', 'سلكين طوال متوازيين بينهم d، فيهم I و 5I في نفس الاتجاه. على بعد كام من I المجالين بيلغوا بعض؟')}
          ${Sol(['Same direction: the fields are opposite <b>between</b> the wires. The point is there.', 'نفس الاتجاه: المجالين عكس بعض <b>بين</b> السلكين. يبقى النقطة هناك.'], ['Equal sizes:', 'ساوي المقدارين:', "<math><mrow><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><msub><mi>μ</mi><mn>0</mn></msub><mi>I</mi></mrow><mrow><mn>2</mn><mi>π</mi><mi>r</mi></mrow></mfrac></mstyle><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><msub><mi>μ</mi><mn>0</mn></msub><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>5</mn><mi>I</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow><mrow><mn>2</mn><mi>π</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>d</mi><mo>−</mo><mi>r</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></mfrac></mstyle></mrow></math>"], ['Cancel what is common:', 'اختصر المشترك:', "<math><mrow><mi>d</mi><mo>−</mo><mi>r</mi><mo>=</mo><mn>5</mn><mi>r</mi></mrow></math>", "<math><mrow><mi>r</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mi>d</mi><mn>6</mn></mfrac></mstyle></mrow></math>"])}
          <${Hand}>${t('Near the smaller current.', 'أقرب للتيار الأصغر.')}</${Hand}>
          <${Grow} />
          <${Box} kind="watch">${S('The book writes |F₁| = |F₂| here and leaves an extra letter a in the first fraction ‡. It means equal <b>fields</b>. The answer d/6 is right.', 'الكتاب كاتب هنا <bdi dir="ltr">|F₁| = |F₂|</bdi> وفيه حرف a زيادة في أول كسر ‡. المقصود <b>المجالين</b> متساويين، والناتج <bdi dir="ltr">d/6</bdi> صح.')}</${Box}>`),

        page(html`<${H2}>${t('Where do they cancel?', 'بيلغوا بعض فين؟')}</${H2}><${Box} kind="exam">${mq('l-76', /magnetic fields cancel/)}</${Box}>`),

        fig('ph-sheet7-q4', 'Book Sheet 7, Q4: a 5, 12, 13 triangle', 'شيت الكتاب 7، س4: مثلث 5 و 12 و 13'),

        page(html`
          <${H2}>${t('Q4 on paper', 'س4 على الورق')}</${H2}>
          ${S('I₁ = I₂ = 3.00 A, both into the page, 13.0 cm apart, I₁ above I₂. P is 5.00 cm from I₁ and 12.0 cm from I₂.', 'التيارين <bdi dir="ltr">3.00 A</bdi> وداخلين الصفحة، بينهم <bdi dir="ltr">13.0 cm</bdi> و I₁ فوق. النقطة P على بعد <bdi dir="ltr">5.00 cm</bdi> من I₁ و <bdi dir="ltr">12.0 cm</bdi> من I₂.')}
          ${Sol(['Each field alone:', 'كل مجال لوحده:', "<span class=\"mw\"><math><msub><mi>B</mi><mn>1</mn></msub></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>2</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>7</mn></mrow></msup><mo>×</mo><mn>3.00</mn></mrow><mn>0.0500</mn></mfrac></mstyle></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>12.0</mn><mtext> </mtext><mi>μ</mi><mrow><mi mathvariant=\"normal\">T</mi><mspace></mspace></mrow></mrow></math></span>", "<span class=\"mw\"><math><msub><mi>B</mi><mn>2</mn></msub></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>2</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>7</mn></mrow></msup><mo>×</mo><mn>3.00</mn></mrow><mn>0.120</mn></mfrac></mstyle></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>5.00</mn><mtext> </mtext><mi>μ</mi><mrow><mi mathvariant=\"normal\">T</mi><mspace></mspace></mrow></mrow></math></span>"], ['5² + 12² = 13²: right angle at P, so the fields are perpendicular:', 'المثلث قايم عند P، فالمجالين عموديين على بعض:', "<math><mrow><mi>B</mi><mo>=</mo><msqrt><mrow><msup><mn>12.0</mn><mn>2</mn></msup><mo>+</mo><msup><mn>5.00</mn><mn>2</mn></msup></mrow></msqrt><mo>=</mo><mn>13.0</mn><mtext> </mtext><mi>μ</mi><mrow><mi mathvariant=\"normal\">T</mi><mspace></mspace></mrow></mrow></math>"], ['Direction: sideways 4.62 left and 4.62 right cancel. Down: 11.08 + 1.92 = 13.0.', 'الاتجاه: <bdi dir="ltr">4.62</bdi> شمال و <bdi dir="ltr">4.62</bdi> يمين بيتلغوا. ولتحت: <span class="ltr">11.08 + 1.92 = 13.0</span>'])}
          <${Grow} />
          <${Hand}>${t('1.30 × 10⁻⁵ T, toward the bottom of the page.', html`<bdi dir="ltr">1.30 × 10⁻⁵ T</bdi> لأسفل الصفحة.`)}</${Hand}>`),

        page(html`<div className="hf-phy8-d"><${Box} kind="exam">${mq('s-q4', /both directed into the page/)}</${Box}></div>`),

        page(html`
          <${H1}>${t('Bend it into a loop', 'اتنيه وخلّيه حلقة')}</${H1}>
          ${S('A loop of radius a. P is on its axis, at the distance x from the center. Every element is at the same distance from P and perpendicular to r̂:', 'حلقة نصف قطرها a، والنقطة P على محورها على بعد x من المركز. كل جزء على نفس البعد من P وعمودي على r̂:')}
          ${M("<math><mrow><msup><mi>r</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>=</mo><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><msup><mi>a</mi><mn>2</mn></msup></mrow></math>", "<math><mrow><mi>d</mi><mi>B</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><msub><mi>μ</mi><mn>0</mn></msub><mi>I</mi></mrow><mrow><mn>4</mn><mi>π</mi></mrow></mfrac></mstyle><mspace width=\"0.1667em\"></mspace><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mi>d</mi><mi>l</mi></mrow><mrow><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><msup><mi>a</mi><mn>2</mn></msup></mrow></mfrac></mstyle></mrow></math>")}
          ${S('Split dB in two:', 'قسّم dB لمركبتين:')}
          ${M("<math><mrow><mi>d</mi><msub><mi>B</mi><mi>x</mi></msub><mo>=</mo><mi>d</mi><mi>B</mi><mrow><mspace width=\"0.1667em\"></mspace><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi></mrow></math>", "<math><mrow><mrow><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mi>a</mi><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><msup><mi>a</mi><mn>2</mn></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mn>1</mn><mi>/</mi><mn>2</mn></mrow></msup></mfrac></mstyle></mrow></math>", "<math><mrow><mi>d</mi><msub><mi>B</mi><mi>y</mi></msub><mo>=</mo><mi>d</mi><mi>B</mi><mrow><mspace width=\"0.1667em\"></mspace><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi></mrow></math>", "<math><mrow><mrow><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mi>x</mi><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><msup><mi>a</mi><mn>2</mn></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mn>1</mn><mi>/</mi><mn>2</mn></mrow></msup></mfrac></mstyle></mrow></math>")}
          <${Grow} />
          <${Box} kind="brain">${S('One of these two will disappear. Which one?', 'واحدة من الاتنين هتختفي. أنهي؟')}</${Box}>`, t('The loop', 'الحلقة')),

        fig('ph-loop-axis', 'Two opposite elements of the loop', 'جزئين قصاد بعض في الحلقة'),

        page(html`
          <${H2}>${t('Add what is left', 'اجمع اللي فضل')}</${H2}>
          ${S('<b>Rotational symmetry</b> about the x axis: no component perpendicular to x. Add the dB<sub>x</sub> around the loop, ∫dl = 2πa:', '<b>التماثل</b> حوالين محور x: مفيش مركبة عمودية عليه. اجمع dB<sub>x</sub> على محيط الحلقة: <span class="ltr">∫dl = 2πa</span>')}
          ${M("<span class=\"mw\"><math><msub><mi>B</mi><mi>x</mi></msub></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><msub><mi>μ</mi><mn>0</mn></msub><mi>I</mi></mrow><mrow><mn>4</mn><mi>π</mi></mrow></mfrac></mstyle><mspace width=\"0.1667em\"></mspace><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mi>a</mi><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><msup><mi>a</mi><mn>2</mn></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mn>3</mn><mi>/</mi><mn>2</mn></mrow></msup></mfrac></mstyle><mspace width=\"0.1667em\"></mspace><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>2</mn><mi>π</mi><mi>a</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math></span>", "<math><mrow><msub><mi>B</mi><mi>x</mi></msub><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><msub><mi>μ</mi><mn>0</mn></msub><mi>I</mi><msup><mi>a</mi><mn>2</mn></msup></mrow><mrow><mn>2</mn><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><msup><mi>a</mi><mn>2</mn></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mn>3</mn><mi>/</mi><mn>2</mn></mrow></msup></mrow></mfrac></mstyle></mrow></math>")}
          ${S('A coil of <b>N loops</b>, on the axis:', 'ملف فيه <b>N لفة</b>، على المحور:')}
          ${M("<math><mrow><mi>B</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><msub><mi>μ</mi><mn>0</mn></msub><mi>N</mi><mi>I</mi><msup><mi>a</mi><mn>2</mn></msup></mrow><mrow><mn>2</mn><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><msup><mi>a</mi><mn>2</mn></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mn>3</mn><mi>/</mi><mn>2</mn></mrow></msup></mrow></mfrac></mstyle></mrow></math>")}
          ${S('<b>At the center</b>, x = 0:', '<b>عند المركز</b>، يعني <bdi dir="ltr">x = 0</bdi>:')}
          ${M("<math><mrow><mi>B</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><msub><mi>μ</mi><mn>0</mn></msub><mi>N</mi><mi>I</mi></mrow><mrow><mn>2</mn><mi>a</mi></mrow></mfrac></mstyle></mrow></math>")}`),

        page(html`
          <${H2}>${t('With the magnetic moment', 'بدلالة العزم المغناطيسي')}</${H2}>
          ${S('The magnetic moment of the coil is μ (no zero below it):', 'العزم المغناطيسي للملف رمزه μ (من غير صفر تحته):')}
          ${M("<math><mrow><mi>μ</mi><mo>=</mo><mi>N</mi><mi>I</mi><mi>A</mi><mo>=</mo><mi>N</mi><mi>I</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>π</mi><msup><mi>a</mi><mn>2</mn></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>", "<math><mrow><msub><mi>B</mi><mi>x</mi></msub><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><msub><mi>μ</mi><mn>0</mn></msub><mspace width=\"0.1667em\"></mspace><mi>μ</mi></mrow><mrow><mn>2</mn><mi>π</mi><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msup><mi>x</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><msup><mi>a</mi><mn>2</mn></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mn>3</mn><mi>/</mi><mn>2</mn></mrow></msup></mrow></mfrac></mstyle></mrow></math>")}
          ${S('It holds on the axis of any number of circular loops.', 'صالح على محور أي عدد من اللفات الدائرية.')}
          <${H2}>${t('Right hand: swap the jobs', 'اليد اليمين: بدّل الأدوار')}</${H2}>
          ${TB('1fr 1fr 1fr', A ? [['الشكل', 'الإبهام', 'الصوابع'], ['سلك مستقيم', 'التيار', 'المجال'], ['حلقة أو solenoid', 'المجال', 'التيار']] : [['Shape', 'Thumb', 'Fingers'], ['Straight wire', 'I', 'B'], ['Loop, solenoid', 'B', 'I']])}
          <${Grow} />
          <${Hand}>${t('The straight thing always gets the straight thumb.', 'الحاجة المستقيمة دايمًا للإبهام المستقيم.')}</${Hand}>`),

        fig('ph-arc-wire', 'Example 7.4: three parts, one field', 'مثال 7.4: تلات أجزاء ومجال واحد'),

        page(html`
          <${H2}>${t('Example 7.4 on paper', 'مثال 7.4 على الورق')}</${H2}>
          ${Sol(['Parts 1 and 3 are on lines through P, so sin φ = 0:', 'الجزئين 1 و 3 على خطوط بتعدي على P، فالـ sin بصفر:', "<math><mrow><mi>B</mi><mo>=</mo><mn>0</mn><mo>+</mo><msub><mi>B</mi><mn>2</mn></msub><mo>+</mo><mn>0</mn></mrow></math>"], ['An arc of angle θ, <b>in radians</b>:', 'قوس زاويته θ <b>بالـ radians</b>:', "<math><mrow><mi>B</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><msub><mi>μ</mi><mn>0</mn></msub><mi>I</mi></mrow><mrow><mn>4</mn><mi>π</mi><mi>R</mi></mrow></mfrac></mstyle><mspace width=\"0.1667em\"></mspace><mi>θ</mi></mrow></math>"], ['Three quarters of a circle:', 'تلات أرباع دايرة:', "<math><mrow><mi>B</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><msub><mi>μ</mi><mn>0</mn></msub><mi>I</mi></mrow><mrow><mn>4</mn><mi>π</mi><mi>R</mi></mrow></mfrac></mstyle><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">(</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>3</mn><mi>π</mi></mrow><mn>2</mn></mfrac></mstyle><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">)</mo></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>3</mn><msub><mi>μ</mi><mn>0</mn></msub><mi>I</mi></mrow><mrow><mn>8</mn><mi>R</mi></mrow></mfrac></mstyle></mrow></math>"], ['Clockwise current: <b>into the page</b>.', 'التيار مع عقارب الساعة: <b>داخل الصفحة</b>.'])}
          ${S('Check: a full circle gives μ₀I/2R, and three quarters of it is:', 'مراجعة: خد تلات أرباع مجال الدايرة الكاملة:')}
          ${M("<math><mrow><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mn>3</mn><mn>4</mn></mfrac></mstyle><mo>×</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><msub><mi>μ</mi><mn>0</mn></msub><mi>I</mi></mrow><mrow><mn>2</mn><mi>R</mi></mrow></mfrac></mstyle><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>3</mn><msub><mi>μ</mi><mn>0</mn></msub><mi>I</mi></mrow><mrow><mn>8</mn><mi>R</mi></mrow></mfrac></mstyle></mrow></math>")}`),

        page(html`<${H2}>${t('Three quarters of a circle', 'تلات أرباع دايرة')}</${H2}><div className="hf-phy8-d"><${Box} kind="exam">${mq('l-74', /three quarters of a circle/)}</${Box}></div>`),

        page(html`
          <${H2}>${t('Example 7.5: how many turns?', 'مثال 7.5: كام لفة؟')}</${H2}>
          ${S('A flat circular coil of radius 0.1 m, a current of 10 A, and 3 × 10<sup>−3</sup> T wanted at its center.', 'ملف دائري مفرود نصف قطره <bdi dir="ltr">0.1 m</bdi> وتياره <bdi dir="ltr">10 A</bdi>، وعايزين في مركزه: <span class="ltr">B = 3 × 10<sup>−3</sup> T</span>')}
          ${Sol(['Isolate N in the center formula:', 'طلّع N من قانون المركز:', "<math><mrow><mi>N</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>2</mn><mi>B</mi><mi>R</mi></mrow><mrow><msub><mi>μ</mi><mn>0</mn></msub><mi>I</mi></mrow></mfrac></mstyle></mrow></math>"], ['Substitute:', 'عوّض:', "<span class=\"mw\"><math><mi>N</mi></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>2</mn><mo>×</mo><mn>3</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>3</mn></mrow></msup><mo>×</mo><mn>0.1</mn></mrow><mrow><mn>4</mn><mi>π</mi><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>7</mn></mrow></msup><mo>×</mo><mn>10</mn></mrow></mfrac></mstyle></mrow></math></span>", "<math><mrow><mi>N</mi><mo>=</mo><mn>47.7</mn><mo>≈</mo><mn>48</mn><mtext> </mtext><mtext>turns</mtext></mrow></math>"])}
          <${Grow} />
          <${Box} kind="watch">${S('The book writes μ₀NI / 2πR for this example ‡. That is the shape of the straight wire, and it would give <b>150</b> turns. Only μ₀NI / 2R gives the book\'s own 48.', 'الكتاب كاتب في المثال ده <bdi dir="ltr">μ₀NI / 2πR</bdi> ‡. ده شكل السلك المستقيم، وكان هيدّي <b>150</b> لفة. القانون <bdi dir="ltr">μ₀NI / 2R</bdi> هو بس اللي بيدّي 48 بتاعة الكتاب.')}</${Box}>`),

        page(html`<${H2}>${t('Count the turns', 'عدّ اللفات')}</${H2}><${Box} kind="exam">${mq('l-75', /flat circular coil/)}</${Box}>`),

        page(html`
          <${H2}>${t('Book Sheet 7, Q7: the student\'s solenoid', 'شيت الكتاب 7، س7: الـ solenoid بتاع الطالبة')}</${H2}>
          ${S('Wanted: 0.0300 T inside with 1.00 A. Wire 0.500 mm in diameter, wound in <b>layers</b> on a form 1.00 cm in diameter and 10.0 cm long. How many layers?', 'المطلوب <bdi dir="ltr">0.0300 T</bdi> بتيار <bdi dir="ltr">1.00 A</bdi>. السلك قطره <bdi dir="ltr">0.500 mm</bdi>، ملفوف <b>طبقات</b> على أسطوانة قطرها <bdi dir="ltr">1.00 cm</bdi> وطولها <bdi dir="ltr">10.0 cm</bdi>. كام طبقة؟')}
          ${Sol(['Turns needed:', 'اللفات المطلوبة:', "<span class=\"mw\"><math><mi>N</mi></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mi>B</mi><mi>L</mi></mrow><mrow><msub><mi>μ</mi><mn>0</mn></msub><mi>I</mi></mrow></mfrac></mstyle></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>0.0300</mn><mo>×</mo><mn>0.100</mn></mrow><mrow><mn>4</mn><mi>π</mi><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>7</mn></mrow></msup><mo>×</mo><mn>1.00</mn></mrow></mfrac></mstyle></mrow></math></span>", "<math><mrow><mi>N</mi><mo>=</mo><mn>2387</mn></mrow></math>"], ['Turns in one layer:', 'لفات الطبقة الواحدة:', "<math><mrow><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mn>0.100</mn><mrow><mn>0.500</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>3</mn></mrow></msup></mrow></mfrac></mstyle><mo>=</mo><mn>200</mn></mrow></math>"], ['Layers:', 'الطبقات:', "<math><mrow><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mn>2387</mn><mn>200</mn></mfrac></mstyle><mo>=</mo><mn>11.9</mn></mrow></math>"])}
          <${Grow} />
          <${Hand}>${t('You cannot wind 11.9 layers: 12 layers.', 'مينفعش تلف 11.9 طبقة: يبقى 12 طبقة.')}</${Hand}>`, t('Sheet 7, Q7', 'شيت 7 س7')),

        page(html`
          <${H2}>${t('Q7, part two: how much wire?', 'س7، الجزء التاني: سلك طوله كام؟')}</${H2}>
          <${Svg} h=${96} label="Cut through the form and the first layers: each layer adds 1.0 mm to the mean diameter">
            <rect x="16" y="66" width="190" height="24" fill="var(--hf-grey2)" stroke="var(--ink)" strokeWidth="1.4" />${tx(111, 83, 'form, 10.0 mm', 'm')}
            ${[0, 1, 2].map(l => Array.from({ length: 11 }, (_, j) => html`<circle key=${l + '-' + j} cx=${25 + j * 17.2} cy=${57 - l * 17} r="8" fill="var(--paper)" stroke=${l === 0 ? 'var(--hf-k)' : 'var(--ink)'} strokeWidth="1.6" />`))}
            ${tx(214, 62, '1st: 10.5 mm', 'k')}${tx(214, 45, '2nd: 11.5 mm')}${tx(214, 28, '3rd: 12.5 mm')}</${Svg}>
          ${Sol(['Mean diameter of the first and the twelfth layer:', 'القطر المتوسط لأول طبقة وللطبقة 12:', "<math><mrow><mn>10.5</mn><mtext> </mtext><mpadded lspace=\"0\"><mi>mm</mi></mpadded><mtext> </mtext><mo separator=\"true\">,</mo><mspace width=\"1em\"></mspace><mn>21.5</mn><mtext> </mtext><mpadded lspace=\"0\"><mi>mm</mi></mpadded></mrow></math>"], ['Average:', 'المتوسط:', "<math><mrow><msub><mi>d</mi><mrow><mi>a</mi><mi>v</mi></mrow></msub><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>10.5</mn><mo>+</mo><mn>21.5</mn></mrow><mn>2</mn></mfrac></mstyle><mo>=</mo><mn>16.0</mn><mtext> </mtext><mpadded lspace=\"0\"><mi>mm</mi></mpadded></mrow></math>"], ['Each turn is one circumference:', 'كل لفة محيط دايرة:', "<math><mrow><mi>ℓ</mi><mo>=</mo><mi>N</mi><mi>π</mi><msub><mi>d</mi><mrow><mi>a</mi><mi>v</mi></mrow></msub><mo>=</mo><mn>2387</mn><mo>×</mo><mi>π</mi><mo>×</mo><mn>0.0160</mn></mrow></math>", "<math><mrow><mi>ℓ</mi><mo>≈</mo><mn>120</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow></mrow></math>"])}
          <${Grow} />
          <${Hand}>${t('All 12 layers full, 2400 turns: 121 m.', html`لو الـ 12 طبقة مليانين، 2400 لفة: <bdi dir="ltr">121 m</bdi>.`)}</${Hand}>`),

        page(html`<div className="hf-phy8-d"><${Box} kind="exam">${mq('s-q7', /research project/)}</${Box}></div>
          ${S('And <b>Q6</b> of that sheet? It is the 1000-turn solenoid you solved before: 31.8 mA.', 'طب و <b>س6</b> في الشيت ده؟ هو الـ solenoid أبو 1000 لفة اللي حليته قبل كده: <bdi dir="ltr">31.8 mA</bdi>.')}`),

        page(html`
          <${H2}>${t('First ask: what is the source?', 'اسأل الأول: المصدر إيه؟')}</${H2}>
          <${Pick} id="src" opts=${LAWS} items=${SRC} ask=${['Pick the formula for this source.', 'اختار قانون المصدر ده.']} />
          <${Grow} />`, t('Choose the formula', 'اختار القانون')),

        page(html`
          <${H2}>${t('All the formulas in one place', 'كل القوانين في مكان واحد')}</${H2}>
          ${TB('1fr 108px 70px', A ? [['المصدر', 'القانون', 'مثال'], ['الـ solenoid من جوه (وبره صفر)', "<math><mrow><msub><mi>μ</mi><mn>0</mn></msub><mfrac><mi>N</mi><mi>L</mi></mfrac><mi>I</mi></mrow></math>", '7.1, 7.2'], ['شحنة بتتحرك', "<math><mrow><mfrac><msub><mi>μ</mi><mn>0</mn></msub><mrow><mn>4</mn><mi>π</mi></mrow></mfrac><mfrac><mrow><mi>q</mi><mi>v</mi><mrow><mspace width=\"0.1667em\"></mspace><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>φ</mi></mrow><msup><mi>r</mi><mn class=\"tml-sml-pad\">2</mn></msup></mfrac></mrow></math>", 'س1'], ['سلك طويل مستقيم', "<math><mfrac><mrow><msub><mi>μ</mi><mn>0</mn></msub><mi>I</mi></mrow><mrow><mn>2</mn><mi>π</mi><mi>r</mi></mrow></mfrac></math>", '7.3, 7.6'], ['عدد N حلقات، في المركز', "<math><mfrac><mrow><msub><mi>μ</mi><mn>0</mn></msub><mi>N</mi><mi>I</mi></mrow><mrow><mn>2</mn><mi>a</mi></mrow></mfrac></math>", '7.5'], ['قوس زاويته θ، في مركزه', "<math><mfrac><mrow><msub><mi>μ</mi><mn>0</mn></msub><mi>I</mi><mi>θ</mi></mrow><mrow><mn>4</mn><mi>π</mi><mi>R</mi></mrow></mfrac></math>", '7.4'], ['سلكين متوازيين (قوة)', "<math><mrow><mfrac><mi>F</mi><mi>l</mi></mfrac><mo>=</mo><mfrac><mrow><msub><mi>μ</mi><mn>0</mn></msub><msub><mi>I</mi><mn>1</mn></msub><msub><mi>I</mi><mn>2</mn></msub></mrow><mrow><mn>2</mn><mi>π</mi><mi>r</mi></mrow></mfrac></mrow></math>", '7.7']]
            : [['Source', 'Field', 'Example'], ['Solenoid, inside (outside: 0)', "<math><mrow><msub><mi>μ</mi><mn>0</mn></msub><mfrac><mi>N</mi><mi>L</mi></mfrac><mi>I</mi></mrow></math>", '7.1, 7.2'], ['Moving charge', "<math><mrow><mfrac><msub><mi>μ</mi><mn>0</mn></msub><mrow><mn>4</mn><mi>π</mi></mrow></mfrac><mfrac><mrow><mi>q</mi><mi>v</mi><mrow><mspace width=\"0.1667em\"></mspace><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>φ</mi></mrow><msup><mi>r</mi><mn class=\"tml-sml-pad\">2</mn></msup></mfrac></mrow></math>", 'Sheet Q1'], ['Long straight wire', "<math><mfrac><mrow><msub><mi>μ</mi><mn>0</mn></msub><mi>I</mi></mrow><mrow><mn>2</mn><mi>π</mi><mi>r</mi></mrow></mfrac></math>", '7.3, 7.6'], ['N loops, at the center', "<math><mfrac><mrow><msub><mi>μ</mi><mn>0</mn></msub><mi>N</mi><mi>I</mi></mrow><mrow><mn>2</mn><mi>a</mi></mrow></mfrac></math>", '7.5'], ['Arc of angle θ, at its center', "<math><mfrac><mrow><msub><mi>μ</mi><mn>0</mn></msub><mi>I</mi><mi>θ</mi></mrow><mrow><mn>4</mn><mi>π</mi><mi>R</mi></mrow></mfrac></math>", '7.4'], ['Two parallel wires (force)', "<math><mrow><mfrac><mi>F</mi><mi>l</mi></mfrac><mo>=</mo><mfrac><mrow><msub><mi>μ</mi><mn>0</mn></msub><msub><mi>I</mi><mn>1</mn></msub><msub><mi>I</mi><mn>2</mn></msub></mrow><mrow><mn>2</mn><mi>π</mi><mi>r</mi></mrow></mfrac></mrow></math>", '7.7']])}
          <${Grow} />
          <${Box} kind="watch">${S('<b>2πr</b> belongs to the wire, <b>2a</b> (no π) to the circle, only <b>L</b> to the solenoid. More than one source? Find each field <b>with its direction</b>, then add them as vectors.', 'المقام <bdi dir="ltr"><b>2πr</b></bdi> للسلك، و <bdi dir="ltr"><b>2a</b></bdi> من غير π للدايرة، و <b>L</b> بس للـ solenoid. أكتر من مصدر؟ هات كل مجال <b>باتجاهه</b> واجمعهم كمتجهات.')}</${Box}>`),

        page(html`
          <${Box} kind="pencil" title=${t('B up, B down, or no change?', 'المجال يزيد ولا يقل ولا زي ما هو؟')}>
            ${S('For each change, everything else stays the same.', 'كل مرة غيّر حاجة واحدة والباقي زي ما هو.')}
            <${Sort} id="chg" bins=${A ? [['+', 'يزيد'], ['−', 'يقل'], ['=', 'زي ما هو']] : [['+', 'up'], ['−', 'down'], ['=', 'no change']]} items=${A ? [
              ['الـ solenoid: لفات أكتر على نفس الطول', 0], ['الـ solenoid: نفس اللفات على طول أكبر', 1], ['الـ solenoid: نصف قطر أكبر', 2], ['السلك المستقيم: تيار أكبر', 0], ['السلك المستقيم: P أبعد', 1], ['مركز الحلقة: نصف قطر أكبر', 1]
            ] : [
              ['Solenoid: more turns on the same length', 0], ['Solenoid: same turns, longer', 1], ['Solenoid: bigger radius', 2], ['Straight wire: more current', 0], ['Straight wire: P farther away', 1], ['Center of a loop: bigger radius', 1]
            ]} /></${Box}>`),

        page(html`
          <${Dumb} qa=${A ? [
            ['ليه المجال بره الـ solenoid صفر وخطوطه بترجع من بره؟', 'الصفر للـ solenoid المثالي الطويل. الحقيقي مجاله بره ضعيف جدًا ‡، والخطوط هناك متفرّقة.'],
            ['مديني قطر السلك بس. أعمل إيه؟', 'لو اللفات لازقة وطبقة واحدة: <span class="ltr">n = 1/d</span>'],
            ['التيارين مختلفين. مين عليه قوة أكبر؟', 'ولا واحد. القوتين متساويتين، لأن فيهم نفس حاصل الضرب <bdi dir="ltr">I₁I₂</bdi>.'],
            ['أذاكر الـ solenoid بس؟', 'ابدأ بيه، عليه سؤال كل فاينل. لكن الباقي في الكتاب وشيت 7 بتاعه، فراجعه بعده.']
          ] : [
            ['Why is B zero outside the solenoid if the lines return there?', 'Zero is for the ideal long solenoid. A real one has a very weak field outside ‡: the lines are spread out there.'],
            ['Only the wire diameter is given. What now?', 'Tight winding, one layer: n = 1/d.'],
            ['The two currents are different. Which wire feels more force?', 'Neither. Both forces contain the same product I₁I₂.'],
            ['Can I study only the solenoid?', 'Start with it: one question in every final. The rest is in the book and its Sheet 7, so revise it second.']
          ]} />`),

        page(html`
          <${Bullets} items=${A ? [
            'المجال المغناطيسي أصله <b>شحنات بتتحرك</b>.', 'جوه الـ solenoid: <span class="ltr">B = μ₀ n I = μ₀ (N/L) I</span>وبره صفر.', 'لفات لازقة: <bdi dir="ltr">n = 1/d</bdi>.', 'الشحنة المتحركة: مجالها صفر على خط الحركة وأكبر ما يمكن من الجنب.', 'قانون Biot-Savart بيجمع مجال أجزاء السلك.', 'السلك الطويل: <span class="ltr">B = μ₀I / (2πr)</span>', 'خطوط المجال <b>مقفولة</b>، والـ flux خلال أي سطح مقفول صفر.', 'سلكين نفس الاتجاه <b>تجاذب</b>، وعكس بعض <b>تنافر</b>.', 'مركز الملف الدائري: <span class="ltr">B = μ₀NI / (2a)</span>'
          ] : [
            'The origin of the magnetic field is <b>moving charges</b>.', 'Inside a solenoid B = μ₀nI = μ₀(N/L)I. Outside, 0.', 'Tight winding: n = 1/d.', 'Moving charge: B = 0 on the line of motion, largest at the side.', 'Biot-Savart adds the fields of the current elements.', 'Long straight wire: B = μ₀I / (2πr).', 'Magnetic field lines are <b>closed</b>. The flux through any closed surface is zero.', 'Same direction <b>attract</b>, opposite directions <b>repel</b>: F/l = μ₀I₁I₂ / (2πr).', 'Center of a circular coil: B = μ₀NI / (2a).'
          ]} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('Culprit found', 'عرفنا مين عملها')}</${H1}>
            <${P}>${t('A moving charge makes a magnetic field. Lecture 9 turns the question round.', 'الشحنة المتحركة بتعمل مجال مغناطيسي. والمحاضرة 9 بتقلب السؤال.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [8], t: Date.now() } }}>${t('Take the Lecture 8 quiz', 'حل كويز المحاضرة 8')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 8, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 8, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
