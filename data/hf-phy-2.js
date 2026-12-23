// Head First chapter for Physics Lecture 2 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Electric Field and Field Lines: the test charge, F = qE, the point charge, superposition, Example 2.2, zero field, the dipole proof, field lines and how to read them,
// motion in a uniform field, Sheet 2 questions 1 to 9 solved, and the doctors' questions. Everything comes from the lecture's notes; what is marked "ours" is ours.
(function () {
  const H = window.HF; H.chapters.phy = H.chapters.phy || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';
  const TT = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;

  if (!document.getElementById('hf-css-phy2')) {
    const s = document.createElement('style'); s.id = 'hf-css-phy2';
    s.textContent = `
.hfb .hf-phy2-m{ display:grid; gap:7px; justify-items:center; padding:7px 6px; background:var(--hf-grey); border-radius:7px; font-size:16px; line-height:1.35; color:var(--ink); direction:ltr; text-align:center; }
.hfb .hf-phy2-m > div{ max-width:100%; }
.hfb .hf-phy2-s{ display:grid; gap:6px; margin:0; padding:0; list-style:none; counter-reset:p2; }
.hfb .hf-phy2-s li{ position:relative; padding-left:27px; counter-increment:p2; font-size:14px; line-height:1.34; color:var(--ink); }
.hfb .hf-phy2-s li::before{ content:counter(p2); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-phy2-s li{ padding-left:0; padding-right:27px; line-height:1.55; } .hf-ar .hf-phy2-s li::before{ left:auto; right:0; top:2px; }
.hfb .hf-phy2-s .hf-phy2-l{ display:block; direction:ltr; text-align:left; font-size:15.5px; line-height:1.35; margin-top:3px; }
.hfb .hf-phy2-svg{ direction:ltr; display:block; width:100%; height:auto; }
.hfb .hf-phy2-svg text{ font:500 15px var(--body); fill:var(--ink); } .hfb .hf-phy2-svg text.m{ text-anchor:middle; } .hfb .hf-phy2-svg text.k{ fill:var(--hf-k); font-weight:700; } .hfb .hf-phy2-svg text.r{ fill:var(--hf-red); font-weight:700; } .hfb .hf-phy2-svg text.i{ font-style:italic; }
.hfb .hf-phy2-a{ fill:none; stroke:var(--hf-k); stroke-width:2.6; stroke-linecap:round; stroke-linejoin:round; }
.hfb .hf-phy2-d .hf-mcq .q{ font-size:13.5px; line-height:1.24; }
.hfb .hf-phy2-o .hf-opts{ grid-template-columns:1fr 1fr; }
.hfb .hf-phy2-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-phy2-tb > span{ padding:5px 7px; font-size:13.5px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; }
.hfb .hf-phy2-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); border-top:0; }
.hfb .hf-phy2-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-phy2-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-phy2-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:8px; background:var(--paper); }
.hfb .hf-phy2-tabs{ display:flex; gap:4px; }
.hfb .hf-phy2-tabs button{ flex:1 1 0; min-width:0; font:800 13.5px/1 var(--body); min-height:32px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-phy2-tabs button.ok{ border-color:var(--ok); color:var(--ok); } .hfb .hf-phy2-tabs button.no{ border-color:var(--hf-red); color:var(--hf-red); }
.hfb .hf-phy2-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-phy2-scn{ margin:0; min-height:62px; font:600 14.5px/1.38 var(--body); color:var(--ink); padding:7px 10px; background:var(--hf-grey); border-left:4px solid var(--hf-k); }
.hf-ar .hf-phy2-scn{ border-left:0; border-right:4px solid var(--hf-k); font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-phy2-pick{ display:grid; gap:5px; }
.hfb .hf-phy2-pick button{ font:600 15px/1.2 var(--body); min-height:38px; padding:4px 10px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:center; }
.hfb .hf-phy2-pick button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); background:color-mix(in srgb, var(--ok) 12%, var(--paper)); }
.hfb .hf-phy2-pick button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-phy2-fb{ margin:0; font-size:14px; line-height:1.4; color:var(--ink); min-height:58px; } .hf-ar .hf-phy2-fb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-phy2-w{ fill:none; stroke:var(--ink); stroke-width:1.5; stroke-linejoin:round; }
.hfb .hf-phy2-dd{ fill:none; stroke:var(--graphite); stroke-width:1.3; stroke-dasharray:5 4; }
`;
    document.head.appendChild(s);
  }

  /* small drawings: a vector from (x, y) by (dx, dy), and a charge (s = 1 or -1) */
  const COL = { k: 'var(--hf-k)', r: 'var(--hf-red)', i: 'var(--ink)' };
  const Vec = (x, y, dx, dy, c = 'i', w = 2.4) => { const L = Math.hypot(dx, dy), u = dx / L, v = dy / L, h = Math.min(9, L * .7), bx = x + dx - u * h, by = y + dy - v * h, s = h * .48, f = n => n.toFixed(1);
    return html`<g><path d=${`M${x} ${y}L${f(bx)} ${f(by)}`} stroke=${COL[c]} strokeWidth=${w} fill="none" /><path d=${`M${f(x + dx)} ${f(y + dy)}L${f(bx - v * s)} ${f(by + u * s)}L${f(bx + v * s)} ${f(by - u * s)}Z`} fill=${COL[c]} /></g>`; };
  const Chg = (x, y, s, r = 9) => html`<g><circle cx=${x} cy=${y} r=${r} fill="var(--paper)" stroke=${s > 0 ? 'var(--hf-red)' : 'var(--hf-k)'} strokeWidth="2.2" /><path d=${`M${x - r * .5} ${y}h${r}` + (s > 0 ? `M${x} ${y - r * .5}v${r}` : '')} stroke="var(--ink)" strokeWidth="1.8" /></g>`;
  const Dot = (x, y) => html`<circle cx=${x} cy=${y} r="3.6" fill="var(--ink)" />`;
  const tx = (x, y, s, c) => html`<text x=${x} y=${y} className=${c || ''}>${s}</text>`;
  const Wire = d => html`<path d=${d} className="hf-phy2-w" />`;
  const Dash = d => html`<path d=${d} className="hf-phy2-dd" />`;
  const Svg = ({ h, label, children }) => html`<svg className="hf-phy2-svg hf-in" viewBox=${`0 0 328 ${h}`} role="img" aria-label=${label}>${children}</svg>`;

  // one situation at a time, pick the right rule. items: { a, en, ar, w, wa }
  function Pick({ id, opts, items, ask }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id + ':k', 0), [pick, setPick] = H.K.useSlot(id, {});
    const s = items[k], p = pick[k], right = items.filter((x, j) => pick[j] === x.a).length;
    return html`<div className="hf-phy2-game hf-in">
      <div className="hf-phy2-tabs" dir="ltr" role="group" aria-label="Situations">${items.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${pick[j] == null ? '' : pick[j] === x.a ? 'ok' : 'no'} onClick=${() => setK(j)} aria-label=${'Situation ' + (j + 1)}>${j + 1}</button>`)}</div>
      <p className="hf-phy2-scn">${TT(ar ? s.ar : s.en)}</p>
      <div className="hf-phy2-pick" dir="ltr">${opts.map((f, j) => html`<button key=${j} className=${p == null ? '' : j === s.a ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p == null && setPick(Object.assign({}, pick, { [k]: j }))}>${TT(f)}</button>`)}</div>
      <p className="hf-phy2-fb">${p == null ? TT(ask[ar ? 1 : 0]) : TT(ar ? (p === s.a ? 'صح! ' : 'مش دي. الإجابة اللي بالأخضر: ') + s.wa : (p === s.a ? 'Right: ' : 'Not that one. The green one: ') + s.w)}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setK((k + 1) % items.length)}>${ar ? 'اللي بعده' : 'Next one'}</button>
        <button className="hf-btn" onClick=${() => { const n = {}; items.forEach((x, j) => { n[j] = x.a; }); setPick(n); }}>${ar ? 'ورّيني الحل' : 'Show answers'}</button>
        ${Object.keys(pick).length > 0 && html`<span className="hf-score"><bdi dir="ltr">${right} / ${items.length}</bdi></span>`}</div></div>`;
  }
  const DIRS = ['←', '→', '↑', '↓'];
  const WAY = [
    { a: 1, en: 'P is to the <b>right</b> of a <b>+3 µC</b> charge. E at P?', ar: 'النقطة P على <b>يمين</b> شحنة <bdi dir="ltr">+3 µC</bdi>. اتجاه المجال؟', w: 'away from the plus, so to the right.', wa: 'بعيد عن الموجب، يعني يمين.' },
    { a: 0, en: 'P is to the <b>right</b> of a <b>−3 µC</b> charge. E at P?', ar: 'النقطة P على <b>يمين</b> شحنة <bdi dir="ltr">−3 µC</bdi>. اتجاه المجال؟', w: 'toward the minus, which is on the left.', wa: 'ناحية السالب، والسالب على الشمال.' },
    { a: 3, en: 'P is <b>above</b> a <b>−5 nC</b> charge. E at P?', ar: 'النقطة P <b>فوق</b> شحنة <bdi dir="ltr">−5 nC</bdi>. اتجاه المجال؟', w: 'toward the minus, which is below.', wa: 'ناحية السالب، والسالب تحت.' },
    { a: 0, en: 'E points to the <b>right</b>. The <b>force on an electron</b>?', ar: 'المجال <b>يمين</b>. القوة على <b>إلكترون</b>؟', w: 'the electron is negative, so F is opposite to E.', wa: 'الإلكترون سالب، فالقوة عكس المجال.' },
    { a: 2, en: 'E points <b>up</b>. The <b>force on a proton</b>?', ar: 'المجال <b>لفوق</b>. القوة على <b>بروتون</b>؟', w: 'the proton is positive, so F is along E.', wa: 'البروتون موجب، فالقوة مع المجال.' }
  ];

  H.chapters.phy[2] = {
    title: 'Electric Field and Field Lines', kicker: 'Chapter 2', run: 'electric field',
    ar: { title: 'المجال الكهربي وخطوط المجال', kicker: 'الفصل 2', run: 'المجال الكهربي' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Fig, Sort, MCQ, Reveal, Grow, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 2), arL = (window.AR && window.AR.phy && window.AR.phy.lectures && window.AR.phy.lectures[2]) || {}, arQ = arL.quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      const LONG = ['b-zero', 's-q1', 's-q2', 's-q4', 's-q5', 's-q9', 'e-test', 'e-rel', 'e-yz', 'p-2q', 'p-east']; // choices too long for two columns
      // the doctors' questions (src = a part of the source, because some questions came in more than one paper) and our practice questions (no src)
      const ask = (id, i) => html`<div className=${LONG.includes(id) ? '' : 'hf-phy2-o'}><${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} /></div>`;
      const mq = (id, re, src) => ask(id, lec.quiz.findIndex(x => x.src && x.src.includes(src) && re.test(strip(x.q)))), pq = (id, re) => ask(id, lec.quiz.findIndex(x => !x.src && re.test(strip(x.q))));
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const M = (...l) => html`<div className="hf-phy2-m hf-in">${l.map((x, i) => html`<div key=${i}>${TT(x)}</div>`)}</div>`;
      // solved steps: [english, arabic, ...lines of maths]
      const Sol = (...steps) => html`<ol className="hf-phy2-s hf-in">${steps.map(([en, ar, ...m], i) => html`<li key=${i}>${X(en, ar)}${m.map((x, j) => html`<span key=${j} className="hf-phy2-l">${TT(x)}</span>`)}</li>`)}</ol>`;
      const TB = (cols, rows) => html`<div className="hf-phy2-tb hf-in" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const two = (head, a, b, title, sec) => page(html`<${H2}>${head}</${H2}><${Box} kind="exam" title=${title}>${a}${b && html`<${Gap} h=${10} />`}${b}</${Box}>`, sec);
      const prac = t('Practice questions', 'أسئلة تدريب'), bank = t('From the question bank', 'من بنك الأسئلة'), sheet = t('Sheet 2', 'شيت 2');
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('In Lecture 1 two charges pushed each other without touching. How does the second charge <b>know</b> that the first one is there?', 'في المحاضرة الأولى شحنتين زقّوا بعض من غير ما يلمسوا بعض. طب الشحنة التانية <b>عرفت منين</b> إن الأولى موجودة؟')}</${Box}>
          <${P} small=${true}>${X('The answer is the <b>electric field</b>: the first charge changes the space around it, and the second one feels that space.', 'الإجابة هي <b>المجال الكهربي</b>: الشحنة الأولى بتغيّر المكان اللي حواليها، والتانية بتحس بالمكان ده.')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('A correction or a sure fact that the book does not print.', 'علامة لتصحيح، أو معلومة أكيدة مش مكتوبة في الكتاب.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('Keep a calculator next to you.', 'خلّي الآلة الحاسبة جنبك.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">2</span><span className="t">${A ? html`الفصل التاني<br/>المجال` : html`Chapter two<br/>The field`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('The Space Around a Charge', 'المكان اللي حوالين الشحنة')}</${H1}></div>
          <${Talk} who="prot">${X('Nobody is touching me, but something is pushing me to the right!', 'محدش لامسني، بس فيه حاجة بتزقني يمين!')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('You walked into the <b>field</b> of the big charge on your left.', 'إنت دخلت في <b>مجال</b> الشحنة الكبيرة اللي على شمالك.')}</${Talk}>
          <${P}>${X('In this chapter: what a <b>field</b> is, the field of <b>one</b> charge and of <b>several</b>, the <b>dipole</b> proof, <b>field lines</b>, and a charge <b>moving</b> in a field. Then Sheet 2, solved.', 'في الفصل ده: يعني إيه <b>مجال</b>، ومجال شحنة <b>واحدة</b> و <b>أكتر من شحنة</b>، وإثبات الـ <b>dipole</b>، و <b>خطوط المجال</b>، و <b>حركة</b> شحنة جوه مجال. وبعدهم حل شيت 2.')}</${P}>`, t('What is a field?', 'يعني إيه مجال؟')),

        page(html`
          <${H1}>${t('What an electric field is', 'يعني إيه electric field')}</${H1}>
          <${Def}>${X('The <b>electric field</b> is said to exist in the <b>region of space around a charged object</b>, the <b>source charge</b>.', 'المجال الكهربي موجود في <b>المنطقة اللي حوالين جسم مشحون</b> اسمه <b>source charge</b>.<span class="ltr">"the region of space around a charged object"</span>')}</${Def}>
          ${S('When another charged object, the <b>test charge</b>, enters this field, an <b>electric force</b> acts on it.', 'ولما تدخل المنطقة دي شحنة تانية اسمها <b>test charge</b>، بتأثر عليها <b>قوة كهربية</b>.')}
          <${Svg} h=${96} label="Figure 2.1: a large positive charge Q, a small positive test charge to its right, and the field arrow pointing away from Q">
            <ellipse cx="70" cy="46" rx="50" ry="38" fill="var(--hf-grey)" stroke="var(--hf-red)" strokeWidth="2" />${[[42, 34], [70, 22], [98, 34], [40, 58], [100, 58], [70, 74]].map(([x, y]) => html`<path key=${x + '-' + y} d=${`M${x - 5} ${y}h10M${x} ${y - 5}v10`} stroke="var(--ink)" strokeWidth="1.6" />`)}${tx(70, 51, 'Q', 'm i')}
            ${Chg(190, 46, 1, 8)}${tx(190, 30, 'q₀', 'm i')}${Vec(200, 46, 70, 0, 'k', 3)}${tx(278, 51, 'E', 'k i')}</${Svg}>
          ${S('<b>Figure 2.1.</b> Q is much larger than q₀. The arrow E at q₀ points <b>away from Q</b>, because Q repels the positive test charge.', 'شكل 2.1: الشحنة Q أكبر بكتير من q₀. وسهم المجال <b>بيبعد عن Q</b> لأنها بتتنافر مع شحنة الاختبار الموجبة.')}`),

        page(html`
          <${H2}>${t('The definition to memorize', 'التعريف اللي تحفظه')}</${H2}>
          <${Def}>${X('The electric field vector E at a point is the <b>electric force acting on a positive test charge placed at that point, divided by the test charge</b>.', 'المجال عند نقطة هو <b>القوة الكهربية على شحنة اختبار موجبة محطوطة عند النقطة، مقسومة على شحنة الاختبار</b>.<span class="ltr">"the electric force acting on a positive test charge placed at that point, divided by the test charge"</span>')}</${Def}>
          ${M("<math><mrow><mover><mi>E</mi><mo stretchy=\"false\" class=\"tml-vec chr-med wbk-med-vec\">→</mo></mover><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><msub><mover><mi>F</mi><mo stretchy=\"false\" class=\"tml-vec chr-lrg wbk-lrg-vec\">→</mo></mover><mi>e</mi></msub><msub><mi>q</mi><mn>0</mn></msub></mfrac></mstyle></mrow></math>")}
          ${S('In words: the force <b>per unit charge</b> (Eq. 2.1).', 'بالبلدي: القوة على <b>كل كولوم</b> (معادلة 2.1).')}
          <${Grow} />
          <${Box} kind="watch">${S('E is the field made by a charge <b>separate from the test charge</b>. It is <b>not</b> the field that the test charge itself produces.', 'المجال ده عاملاه شحنة <b>تانية غير شحنة الاختبار</b>. <b>مش</b> المجال اللي شحنة الاختبار نفسها بتعمله.')}</${Box}>`),

        page(html`<${Fig} name="ph-field-detector" head=${t('Change q₀. Then take it away.', 'غيّر شحنة الاختبار، وبعدين شيلها')} />`),

        page(html`
          <${H2}>${t('Only a detector', 'مجرد كاشف')}</${H2}>
          <${Talk} who="lens">${X('If I take the test charge away, does the field go away too?', 'لو شلت شحنة الاختبار، المجال بيروح معاها؟')}</${Talk}>
          <${Talk} who="prot" flip=${true}>${X('No. The field is a <b>property of its source</b>. I only <b>detect</b> it.', 'لا. المجال <b>خاصية للمصدر</b>. أنا بس <b>بكشف</b> عنه.')}</${Talk}>
          ${S('The presence of the test charge is <b>not necessary</b> for the field to exist. Double q₀ and the force doubles, but E stays the same. So E is most directly related to the <b>force acting on a test charge</b>, not to its charge, potential energy or kinetic energy.', 'وجود شحنة الاختبار <b>مش شرط</b> لوجود المجال. ضاعف q₀ القوة تتضاعف، والمجال زي ما هو. عشان كده المجال مرتبط مباشرة بـ <b>القوة على شحنة الاختبار</b>، مش بشحنتها ولا طاقة وضعها ولا طاقة حركتها.')}
          <${Grow} />
          <${Box} kind="watch">${S('The test charge has <b>no fixed size</b>: not zero, not 1 C, not 1.6 × 10<sup>−19</sup> C, not always an electron. Just small and positive, so small that it does not move the source charges ‡.', 'شحنة الاختبار <b>مالهاش قيمة محددة</b>: مش صفر، ومش <bdi dir="ltr">1 C</bdi>، ومش <bdi dir="ltr">1.6 × 10<sup>−19</sup> C</bdi>، ومش لازم إلكترون. صغيرة وموجبة بس، عشان ما تحركش المصدر ‡.')}</${Box}>`),

        two(t('Who is this test charge?', 'مين شحنة الاختبار دي؟'), mq('e-test', /As used in the definition/, '2023/24')),
        two(t('Force, not charge', 'القوة، مش الشحنة'), mq('e-rel', /most directly related to:/, '2022/23'), mq('e-relt', /most directly related to the charge/, '2025/26')),

        page(html`
          <${H1}>${t('Turn it round: F = qE', 'اقلبها: القوة من المجال')}</${H1}>
          ${M("<math><mrow><mover><mi>F</mi><mo stretchy=\"false\" class=\"tml-vec chr-lrg wbk-lrg-vec\">→</mo></mover><mo>=</mo><mi>q</mi><mover><mi>E</mi><mo stretchy=\"false\" class=\"tml-vec chr-med wbk-med-vec\">→</mo></mover></mrow></math>")}
          ${S('Eq. 2.2: the force on a point charge q placed in a field E. The unit of E is force over charge: <b>N/C</b>.', 'معادلة 2.2: القوة على أي شحنة q جوه مجال E. ووحدة المجال قوة على شحنة: <bdi dir="ltr"><b>N/C</b></bdi>.')}
          ${S('<b>Direction of E</b> at a point: the direction of the force on a <b>positive</b> test charge placed there.', '<b>اتجاه المجال</b> عند نقطة: هو اتجاه القوة على شحنة اختبار <b>موجبة</b> محطوطة هناك.')}
          ${TB('1fr 1fr', A ? [['الشحنة', 'القوة'], ['موجبة', 'في <b>نفس</b> اتجاه المجال'], ['سالبة', '<b>عكس</b> اتجاه المجال']] : [['The charge q', 'The force F'], ['positive', 'in the <b>same direction</b> as E'], ['negative', '<b>opposite</b> to E']])}
          <${Grow} />
          <${Hand}>${t('E does not change. Only the force flips.', 'المجال ثابت، القوة بس هي اللي بتتقلب.')}</${Hand}>`, t('Force on a charge', 'القوة على شحنة')),

        page(html`<${Fig} name="ph-field-force" head=${t('Flip the sign and watch the red arrow', 'اقلب الإشارة وبص على السهم الأحمر')} />`),

        page(html`
          <${Fireside} sub=${t('Tonight: Force and Field (our chat)', 'الليلة: القوة والمجال (حوار من عندنا)')} />
          <${Chat} names=${A ? ['القوة', 'المجال'] : ['Force', 'Field']} lines=${A ? [
            [0, 'أنا اللي بحرّك الحاجات.'], [1, 'وأنا موجود <b>قبل</b> ما الحاجات توصل.'],
            [0, 'من غير شحنة تانية أنا مش موجودة.'], [1, 'وأنا كفاية عليّا <b>المصدر</b>.'],
            [0, 'كبّر الشحنة وأنا أكبر.'], [1, 'وأنا زي ما أنا. إنتي مقسومة على الشحنة.'],
            [0, 'وحدتي نيوتن.'], [1, 'وحدتي نيوتن على كولوم.'],
            [0, 'أنا مع الموجب في اتجاهك.'], [1, 'ومع السالب عكسي بالظبط.']
          ] : [
            [0, 'I am the one who moves things.'], [1, 'I am there <b>before</b> the things arrive.'],
            [0, 'Without a second charge I do not exist.'], [1, 'I only need the <b>source</b>.'],
            [0, 'Make the charge bigger and I grow.'], [1, 'I stay the same. I am you, divided by the charge.'],
            [0, 'My unit is N.'], [1, 'Mine is N/C.'],
            [0, 'On a positive charge I follow you.'], [1, 'On a negative one you go exactly against me.']
          ]} />`),

        page(html`
          <${H2}>${t('Three quick ones', 'تلات مسائل سريعة')}</${H2}>
          ${Sol(['<b>Example 2.1.</b> 4 µC in a field of 5 × 10⁴ N/C:', 'مثال 2.1: شحنة <bdi dir="ltr">4 µC</bdi> في مجال <bdi dir="ltr">5 × 10⁴ N/C</bdi>:', "<math><mrow><mi>F</mi><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>4</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>6</mn></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>5</mn><mo>×</mo><msup><mn>10</mn><mn>4</mn></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>", "<math><mrow><mi>F</mi><mo>=</mo><mn>0.2</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow></mrow></math>"],
            ['<b>Bank Q20.</b> 0.02 C in 400 N/C. The charge is already in coulombs:', 'سؤال 20 في البنك: <bdi dir="ltr">0.02 C</bdi> في <bdi dir="ltr">400 N/C</bdi>. الشحنة بالكولوم جاهزة:', "<math><mrow><mi>F</mi><mo>=</mo><mn>0.02</mn><mo>×</mo><mn>400</mn><mo>=</mo><mn>8</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow></mrow></math>"],
            ['<b>Turned round.</b> 15 N on 5 C:', 'العكس: قوة <bdi dir="ltr">15 N</bdi> على <bdi dir="ltr">5 C</bdi>:', "<math><mrow><mi>E</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mi>F</mi><mi>q</mi></mfrac></mstyle><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mn>15</mn><mn>5</mn></mfrac></mstyle><mo>=</mo><mn>3</mn><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow><mi>/</mi><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow></mrow></math>"])}
          <${Grow} />
          <${Box} kind="watch">${S('Use 10<sup>−6</sup> only if the question says <b>µC</b>. If it says C, add no power of ten.', 'اضرب في <bdi dir="ltr">10<sup>−6</sup></bdi> بس لو مكتوب <bdi dir="ltr">µC</bdi>. لو مكتوب C ما تزوّدش حاجة من عندك.')}</${Box}>`),

        two(t('Multiply, that is all', 'اضرب وخلاص'), mq('b-4u', /electric force acting on a charge/, 'question bank'), mq('e-400', /400-N\/C/, '2022/23')),
        two(t('One question, two papers', 'سؤال واحد في امتحانين'), mq('e-300a', /300-N\/C/, '2025/26'), mq('e-300b', /300-N\/C/, '2023/24')),

        page(html`
          <${H2}>${t('One unit, three names', 'وحدة واحدة بتلات أسامي')}</${H2}>
          ${S('One joule is one N·m, so:', 'الجول هو نيوتن في متر، يبقى:')}
          ${M("<math><mrow><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mi mathvariant=\"normal\">J</mi><mspace></mspace></mrow><mrow><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow><mo>⋅</mo><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow></mrow></mfrac></mstyle><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow><mo>⋅</mo><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow></mrow><mrow><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow><mo>⋅</mo><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow></mrow></mfrac></mstyle><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mfrac></mstyle></mrow></math>")}
          ${S('V/m is the same unit too ‡. An exam paper used it:', 'وكمان <bdi dir="ltr">V/m</bdi> نفس الوحدة ‡، وجت في امتحان:')}
          <${Box} kind="exam">${mq('e-15', /force applied to a conductor/, '2024/25')}</${Box}>`),

        two(t('Same question, different right answer', 'نفس السؤال وإجابة شكلها مختلف'), mq('b-unit', /units of the electric field/, 'question bank'), mq('e-unit', /units of the electric field/, '2025/26')),
        two(t('Your turn', 'دورك'), pq('p-2q', /near a charged sphere/), null, prac),
        two(t('And its direction?', 'طب واتجاهها؟'), pq('p-east', /directed to the east/), null, prac),

        page(html`
          <${H1}>${t('The field of one point charge', 'مجال شحنة نقطية واحدة')}</${H1}>
          ${S('Take Coulomb\'s force between the source q and a test charge q₀, and divide by q₀. The test charge <b>cancels</b>:', 'خد قوة كولوم بين المصدر q وشحنة الاختبار q₀، واقسم على q₀. شحنة الاختبار <b>بتختفي</b>:')}
          ${M("<math><mrow><mi>E</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><msub><mi>F</mi><mi>e</mi></msub><msub><mi>q</mi><mn>0</mn></msub></mfrac></mstyle><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mn>1</mn><msub><mi>q</mi><mn>0</mn></msub></mfrac></mstyle><mspace width=\"0.1667em\"></mspace><msub><mi>k</mi><mi>e</mi></msub><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mi>|</mi><mi>q</mi><mi>|</mi><mi>|</mi><msub><mi>q</mi><mn>0</mn></msub><mi>|</mi></mrow><msup><mi>r</mi><mn class=\"tml-sml-pad\">2</mn></msup></mfrac></mstyle></mrow></math>", "<math><mrow><mi>E</mi><mo>=</mo><msub><mi>k</mi><mi>e</mi></msub><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mi>|</mi><mi>q</mi><mi>|</mi></mrow><msup><mi>r</mi><mn class=\"tml-sml-pad\">2</mn></msup></mfrac></mstyle></mrow></math>")}
          ${TB('52px 1fr', A ? [['الرمز', 'معناه (معادلة 2.3)'], ['<i>k<sub>e</sub></i>', '<bdi dir="ltr">8.99 × 10⁹ N·m²/C²</bdi>'], ['|<i>q</i>|', 'مقدار شحنة المصدر بالـ <b>كولوم</b>، من غير إشارة'], ['<i>r</i>', 'المسافة من الشحنة للنقطة بالـ <b>متر</b>']] : [['', 'Meaning (Eq. 2.3)'], ['<i>k<sub>e</sub></i>', '8.99 × 10⁹ N·m²/C²'], ['|<i>q</i>|', 'size of the source charge, in <b>coulombs</b>'], ['<i>r</i>', 'distance from the charge to the point, in <b>metres</b>']])}
          <${Grow} />
          <${Hand}>${t('No q₀ left: E belongs to the source.', 'مفيش q₀ في الآخر: المجال بتاع المصدر.')}</${Hand}>`, t('Point charge', 'شحنة نقطية')),

        page(html`
          <${H2}>${t('Direction, and how fast it falls', 'الاتجاه، وبيقل بسرعة قد إيه')}</${H2}>
          <${Svg} h=${64} label="The field points away from a positive charge and toward a negative charge">
            ${Chg(40, 34, 1)}${Vec(56, 34, 60, 0, 'k', 3)}${tx(86, 22, 'out', 'm k')}${Chg(210, 34, -1)}${Vec(290, 34, -62, 0, 'k', 3)}${tx(262, 22, 'in', 'm k')}</${Svg}>
          ${S('The sign of the source tells you the direction: <b>outward (away) from a positive</b> charge, <b>inward (toward) a negative</b> one.', 'إشارة المصدر هي اللي بتقولك الاتجاه: <b>لبره من الموجب</b>، و <b>لجوه ناحية السالب</b>.')}
          ${TB('1fr 1fr', A ? [['لو', 'المجال يبقى'], ['المسافة اتضاعفت', '<bdi dir="ltr">1/4</bdi>'], ['المسافة بقت 3 أضعاف', '<bdi dir="ltr">1/9</bdi>'], ['الشحنة اتضاعفت', 'الضعف']] : [['If you', 'then E becomes'], ['double the distance', '1/4'], ['triple the distance', '1/9'], ['double the charge', 'double']])}
          <${Grow} />
          <${Hand}>${t('Inverse square: the r carries a 2.', 'عكسي مع مربع المسافة: ما تنساش التربيع.')}</${Hand}>`),

        page(html`<${Fig} name="ph-field-distance" head=${t('Move P away from 2 nC', html`ابعد P عن شحنة <bdi dir="ltr">2 nC</bdi>`)} />`),

        page(html`
          <${H2}>${t('Bank Q17: 10 cm from 2 × 10⁻⁹ C', html`سؤال 17 في البنك: على بعد <bdi dir="ltr">10 cm</bdi>`)}</${H2}>
          ${S('Find the field 10 cm from an isolated charge of 2 × 10<sup>−9</sup> C.', 'هات المجال على بعد <bdi dir="ltr">10 cm</bdi> من شحنة معزولة <bdi dir="ltr">2 × 10<sup>−9</sup> C</bdi>.')}
          ${Sol(['Centimetres to metres:', 'حوّل السنتيمتر لمتر:', "<math><mrow><mi>r</mi><mo>=</mo><mn>10</mn><mtext> </mtext><mpadded lspace=\"0\"><mi>cm</mi></mpadded><mo>=</mo><mn>0.1</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow></mrow></math>"], ['Put the numbers in:', 'عوّض:', "<span class=\"mw\"><math><mi>E</mi></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>8.99</mn><mo>×</mo><msup><mn>10</mn><mn>9</mn></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>2</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>9</mn></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.1</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mn>2</mn></msup></mfrac></mstyle></mrow></math></span>"], ['17.98 over 0.01:', 'اقسم <bdi dir="ltr">17.98</bdi> على <bdi dir="ltr">0.01</bdi>:', "<math><mrow><mi>E</mi><mo>=</mo><mn>1798</mn><mo>≈</mo><mn>1800</mn><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow><mi>/</mi><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow></mrow></math>"])}
          <${Grow} />
          <${Box} kind="watch">${S('Forget to <b>square</b> r and you get 180. That wrong answer is waiting for you among the choices. Leaving r in centimetres is the other mistake.', 'لو نسيت <b>التربيع</b> هيطلع 180، وهي مستنياك في الاختيارات. والغلطة التانية إنك تسيب المسافة بالسنتيمتر.')}</${Box}>`),

        page(html`<${H2}>${t('Mind the square', 'خد بالك من التربيع')}</${H2}><${Box} kind="exam">${mq('e-10cm', /isolated point particle/, '2022/23')}</${Box}><${Box} kind="exam" title=${prac}>${pq('p-3r', /at a distance 3r/)}</${Box}>`),

        page(html`
          <${H2}>${t('Which way does it point?', 'السهم رايح فين؟')}</${H2}>
          <${Pick} id="way" opts=${DIRS} items=${WAY} ask=${['Tap the arrow. The first three ask for the field, the last two for a force.', 'اختار السهم. أول تلاتة عن المجال، وآخر اتنين عن القوة.']} />`),

        page(html`
          <${H1}>${t('Many charges: superposition', 'أكتر من شحنة: superposition')}</${H1}>
          ${S('The resultant field is the <b>vector sum</b> of the fields of the separate charges.', 'المجال الكلي هو <b>الجمع الاتجاهي</b> لمجالات كل الشحنات.')}
          ${M("<math><mrow><mover><mi>E</mi><mo stretchy=\"false\" class=\"tml-vec chr-med wbk-med-vec\">→</mo></mover><mo>=</mo><msub><mover><mi>E</mi><mo stretchy=\"false\" class=\"tml-vec chr-med wbk-med-vec\">→</mo></mover><mn>1</mn></msub><mo>+</mo><msub><mover><mi>E</mi><mo stretchy=\"false\" class=\"tml-vec chr-med wbk-med-vec\">→</mo></mover><mn>2</mn></msub><mo>+</mo><msub><mover><mi>E</mi><mo stretchy=\"false\" class=\"tml-vec chr-med wbk-med-vec\">→</mo></mover><mn>3</mn></msub><mo>+</mo><mi>…</mi></mrow></math>")}
          ${Sol(['Mark the point. Find r from each charge to it.', 'حدد النقطة وهات بعدها عن كل شحنة.'], ['Find each size, <b>without the sign</b>: k|q|/r².', 'احسب كل مقدار <b>من غير إشارة</b>.'], ['Draw each arrow at the point: <b>away from +, toward −</b>.', 'ارسم الأسهم عند النقطة: <b>بعيد عن الموجب وناحية السالب</b>.'], ['Split each arrow into x and y (cos and sin).', 'حلل كل سهم على x و y.'], ['Add the x parts and the y parts, with their signs.', 'اجمع مركبات x لوحدها و y لوحدها بالإشارات.'], ['Size and angle:', 'المقدار والزاوية:', "<math><mrow><mi>E</mi><mo>=</mo><msqrt><mrow><msubsup><mi>E</mi><mi>x</mi><mn class=\"tml-med-pad\">2</mn></msubsup><mo>+</mo><msubsup><mi>E</mi><mi>y</mi><mn class=\"tml-med-pad\">2</mn></msubsup></mrow></msqrt></mrow></math>", "<math><mrow><mrow><mi>tan</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><msub><mi>E</mi><mi>y</mi></msub><msub><mi>E</mi><mi>x</mi></msub></mfrac></mstyle></mrow></math>"])}
          <${Grow} />
          <${Hand}>${t('These six steps solve the whole sheet.', 'الست خطوات دول بيحلوا الشيت كله.')}</${Hand}>`, t('Superposition', 'الـ superposition')),

        page(html`
          <${H2}>${t('On one line: no angles', 'على خط واحد: من غير زوايا')}</${H2}>
          ${S('Choose right as positive, give each field a + or − sign, and add.', 'خلي اليمين موجب، وحط لكل مجال إشارة حسب سهمه، واجمع.')}
          <${Box} kind="pencil" title=${t('Bank Q19', 'سؤال 19 في البنك')}>${S('+8 × 10<sup>−9</sup> C and −2 × 10<sup>−9</sup> C are 4 m apart. Find E midway.', 'شحنتين <bdi dir="ltr">+8 nC</bdi> و <bdi dir="ltr">−2 nC</bdi> بينهم <bdi dir="ltr">4 m</bdi>. هات المجال في النص.')}</${Box}>
          ${Sol(['Midway, r = 2 m for both:', 'في النص المسافة <bdi dir="ltr">2 m</bdi> للاتنين:', "<math><mrow><msub><mi>E</mi><mn>1</mn></msub><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>8.99</mn><mo>×</mo><mn>8</mn></mrow><msup><mn>2</mn><mn>2</mn></msup></mfrac></mstyle><mo>=</mo><mn>17.98</mn></mrow></math>", "<math><mrow><msub><mi>E</mi><mn>2</mn></msub><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>8.99</mn><mo>×</mo><mn>2</mn></mrow><msup><mn>2</mn><mn>2</mn></msup></mfrac></mstyle><mo>=</mo><mn>4.495</mn></mrow></math>"], ['Both arrows go from the + toward the −, so <b>add</b>:', 'السهمين من الموجب للسالب، يبقى <b>اجمع</b>:', "<math><mrow><mi>E</mi><mo>=</mo><mn>22.475</mn><mo>≈</mo><mn>22.5</mn><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow><mi>/</mi><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow></mrow></math>"])}
          <${Grow} />
          <${Box} kind="watch">${S('Use the sign of the charge <b>once only</b>: to draw the arrow. Put it in the formula too and you reverse the direction twice.', 'إشارة الشحنة <b>مرة واحدة بس</b>: وإنت بترسم السهم. لو حطيتها في القانون كمان هتعكس الاتجاه مرتين.')}</${Box}>`),

        two(t('Add or subtract?', 'نجمع ولا نطرح؟'), mq('b-mid', /separated by 4 m/, 'question bank'), null, bank),

        page(html`
          <${H2}>${t('Final 2023/24: three on a line', html`فاينال <bdi dir="ltr">2023/24</bdi>: تلاتة على خط`)}</${H2}>
          <${Svg} h=${92} label="Three charges on a line: +6.00, +1.50 and −2.00 microcoulomb, with the point P one centimetre to the left of the middle one">
            ${Wire('M40 44H280')}${Chg(40, 44, 1)}${Chg(184, 44, 1)}${Chg(280, 44, -1)}${tx(40, 26, '+6.00 µC', 'm')}${tx(184, 26, '+1.50 µC', 'm')}${tx(282, 26, '−2.00 µC', 'm')}${Dot(136, 44)}${tx(132, 36, 'P', 'r m')}
            ${Wire('M40 62v10M136 62v10M184 62v10M280 62v10M40 67H280')}${tx(88, 86, '2 cm', 'm')}${tx(160, 86, '1 cm', 'm')}${tx(232, 86, '2 cm', 'm')}</${Svg}>
          ${S('<b>(i)</b> Find the electric field strength at a point 1.00 cm to the left of the middle charge. <b>(ii)</b> A charge of −2 µC is placed at this point. What is the magnitude of the force on it?', '<b>المطلوب الأول:</b> المجال عند نقطة على بعد <bdi dir="ltr">1.00 cm</bdi> على شمال الشحنة اللي في النص. <b>والتاني:</b> لو حطينا <bdi dir="ltr">−2 µC</bdi> عند النقطة دي، مقدار القوة عليها كام؟')}
          <${Box} kind="brain">${S('Before you calculate: draw the three arrows at P. Which way does each one point?', 'قبل ما تحسب: ارسم التلات أسهم عند P. كل واحد رايح فين؟')}
            <${Reveal} id="ex-ar"><${Hand}>${t('6.00: right. 1.50: left. −2.00: right.', html`شحنة 6 يمين، و <bdi dir="ltr">1.50</bdi> شمال، والسالبة يمين.`)}</${Hand}></${Reveal}></${Box}>`),

        page(html`
          <${H2}>${t('The solution', 'الحل')}</${H2}>
          ${Sol(['6.00 µC, at 0.02 m, pushes <b>right</b>:', 'شحنة 6 على بعد <bdi dir="ltr">0.02 m</bdi>، سهمها <b>يمين</b>:', "<span class=\"mw\"><math><msub><mi>E</mi><mn>1</mn></msub></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>8.99</mn><mo>×</mo><msup><mn>10</mn><mn>9</mn></msup><mo>×</mo><mn>6</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>6</mn></mrow></msup></mrow><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.02</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mn>2</mn></msup></mfrac></mstyle></mrow></math></span>", "<math><mrow><msub><mi>E</mi><mn>1</mn></msub><mo>=</mo><mn>1.35</mn><mo>×</mo><msup><mn>10</mn><mn>8</mn></msup><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow><mi>/</mi><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow></mrow></math>"],
            ['1.50 µC, at 0.01 m, pushes <b>left</b>:', 'شحنة <bdi dir="ltr">1.50</bdi> على بعد <bdi dir="ltr">0.01 m</bdi>، سهمها <b>شمال</b>:', "<math><mrow><msub><mi>E</mi><mn>2</mn></msub><mo>=</mo><mn>1.35</mn><mo>×</mo><msup><mn>10</mn><mn>8</mn></msup><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow><mi>/</mi><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow></mrow></math>"],
            ['−2.00 µC, at 0.03 m, pulls <b>right</b>:', 'الشحنة السالبة على بعد <bdi dir="ltr">0.03 m</bdi>، سهمها <b>يمين</b>:', "<math><mrow><msub><mi>E</mi><mn>3</mn></msub><mo>=</mo><mn>2.00</mn><mo>×</mo><msup><mn>10</mn><mn>7</mn></msup><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow><mi>/</mi><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow></mrow></math>"],
            ['The first two cancel exactly:', 'الأول والتاني بيلغوا بعض بالظبط:', "<math><mrow><mi>E</mi><mo>=</mo><mn>2.00</mn><mo>×</mo><msup><mn>10</mn><mn>7</mn></msup><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow><mi>/</mi><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow><mtext> </mtext><mtext>(right)</mtext></mrow></math>"],
            ['The force on −2 µC:', 'القوة على الشحنة السالبة:', "<math><mrow><mi>F</mi><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>2</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>6</mn></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>2.00</mn><mo>×</mo><msup><mn>10</mn><mn>7</mn></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>", "<math><mrow><mi>F</mi><mo>=</mo><mn>40.0</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow></mrow></math>"])}
          <${Grow} />
          <${Hand}>${t('That force points left: the charge is negative.', 'والقوة دي شمال، لأن الشحنة سالبة.')}</${Hand}>`),

        page(html`<${Fig} name="ph-field-two" head=${t('Example 2.2: now with angles', 'مثال 2.2: دلوقتي بالزوايا')} />`, t('Example 2.2', 'مثال 2.2')),

        page(html`
          <${H2}>${t('Example 2.2 on paper (1)', 'مثال 2.2 على الورق (1)')}</${H2}>
          ${S('q₁ = 7 µC at the origin, q₂ = −5 µC on the x axis at 0.30 m. Find E at P(0, 0.4) m.', 'الأولى <bdi dir="ltr">7 µC</bdi> عند الأصل، والتانية <bdi dir="ltr">−5 µC</bdi> على محور x عند <bdi dir="ltr">0.30 m</bdi>. هات المجال عند <bdi dir="ltr">P(0, 0.4) m</bdi>.')}
          ${Sol(['Distances: r₁ = 0.4 m, and r₂ is the hypotenuse:', 'المسافات: الأولى <bdi dir="ltr">0.4 m</bdi>، والتانية هي الوتر:', "<math><mrow><msub><mi>r</mi><mn>2</mn></msub><mo>=</mo><msqrt><mrow><msup><mn>0.3</mn><mn>2</mn></msup><mo>+</mo><msup><mn>0.4</mn><mn>2</mn></msup></mrow></msqrt><mo>=</mo><mn>0.5</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow></mrow></math>", "<math><mrow><mrow><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi><mo>=</mo><mstyle displaystyle=\"false\" scriptlevel=\"0\"><mfrac><mn>3</mn><mn>5</mn></mfrac></mstyle><mo separator=\"true\">,</mo><mspace width=\"1em\"></mspace><mrow><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi><mo>=</mo><mstyle displaystyle=\"false\" scriptlevel=\"0\"><mfrac><mn>4</mn><mn>5</mn></mfrac></mstyle></mrow></math>"],
            ['Size of the first:', 'مقدار الأول:', "<span class=\"mw\"><math><msub><mi>E</mi><mn>1</mn></msub></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>8.99</mn><mo>×</mo><msup><mn>10</mn><mn>9</mn></msup><mo>×</mo><mn>7</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>6</mn></mrow></msup></mrow><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.4</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mn>2</mn></msup></mfrac></mstyle></mrow></math></span>", "<math><mrow><msub><mi>E</mi><mn>1</mn></msub><mo>=</mo><mn>3.9</mn><mo>×</mo><msup><mn>10</mn><mn>5</mn></msup><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow><mi>/</mi><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow></mrow></math>"],
            ['Size of the second, <b>5 without the minus</b>:', 'مقدار التاني، <b>5 من غير السالب</b>:', "<span class=\"mw\"><math><msub><mi>E</mi><mn>2</mn></msub></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>8.99</mn><mo>×</mo><msup><mn>10</mn><mn>9</mn></msup><mo>×</mo><mn>5</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>6</mn></mrow></msup></mrow><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.5</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mn>2</mn></msup></mfrac></mstyle></mrow></math></span>", "<math><mrow><msub><mi>E</mi><mn>2</mn></msub><mo>=</mo><mn>1.8</mn><mo>×</mo><msup><mn>10</mn><mn>5</mn></msup><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow><mi>/</mi><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow></mrow></math>"])}
          <${Grow} />
          <${Box} kind="watch">${S('The 2022-23 book prints q₂ = 5 µC in the question. The slides and the 2023-24 book print <b>−5 µC</b>: use that.', 'كتاب <bdi dir="ltr">2022-23</bdi> كاتب في السؤال 5 موجبة. السلايد وكتاب <bdi dir="ltr">2023-24</bdi> كاتبين <b>سالب 5</b>، امشي عليها.')}</${Box}>`),

        page(html`
          <${H2}>${t('Example 2.2 on paper (2)', 'مثال 2.2 على الورق (2)')}</${H2}>
          ${Sol(['E₁ goes up, away from +7 µC: only a y part.', 'السهم الأول لفوق بعيد عن الموجبة: y بس.', "<math><mrow><msub><mover><mi>E</mi><mo stretchy=\"false\" class=\"tml-vec chr-med wbk-med-vec\">→</mo></mover><mn>1</mn></msub><mo>=</mo><mn>3.9</mn><mo>×</mo><msup><mn>10</mn><mn>5</mn></msup><mspace width=\"0.1667em\"></mspace><mover><mi>j</mi><mo stretchy=\"false\" class=\"wbk-acc\" style=\"math-depth:0;\">ˆ</mo></mover></mrow></math>"],
            ['E₂ goes toward −5 µC: x part +3/5 E₂, y part −4/5 E₂.', 'السهم التاني ناحية السالبة: <bdi dir="ltr">+3/5</bdi> منه على x، و <bdi dir="ltr">−4/5</bdi> على y.', "<math><mrow><msub><mover><mi>E</mi><mo stretchy=\"false\" class=\"tml-vec chr-med wbk-med-vec\">→</mo></mover><mn>2</mn></msub><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1.1</mn><mspace width=\"0.1667em\"></mspace><mover><mi>i</mi><mo stretchy=\"false\" class=\"wbk-acc\" style=\"math-depth:0;\">ˆ</mo></mover><mo>−</mo><mn>1.4</mn><mspace width=\"0.1667em\"></mspace><mover><mi>j</mi><mo stretchy=\"false\" class=\"wbk-acc\" style=\"math-depth:0;\">ˆ</mo></mover><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>×</mo><msup><mn>10</mn><mn>5</mn></msup></mrow></math>"],
            ['Add x with x, y with y:', 'اجمع x مع x و y مع y:', "<math><mrow><mover><mi>E</mi><mo stretchy=\"false\" class=\"tml-vec chr-med wbk-med-vec\">→</mo></mover><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1.1</mn><mspace width=\"0.1667em\"></mspace><mover><mi>i</mi><mo stretchy=\"false\" class=\"wbk-acc\" style=\"math-depth:0;\">ˆ</mo></mover><mo>+</mo><mn>2.5</mn><mspace width=\"0.1667em\"></mspace><mover><mi>j</mi><mo stretchy=\"false\" class=\"wbk-acc\" style=\"math-depth:0;\">ˆ</mo></mover><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>×</mo><msup><mn>10</mn><mn>5</mn></msup></mrow></math>"],
            ['Size:', 'المقدار:', "<math><mrow><mi>E</mi><mo>=</mo><msqrt><mrow><msup><mn>1.1</mn><mn>2</mn></msup><mo>+</mo><msup><mn>2.5</mn><mn>2</mn></msup></mrow></msqrt><mo>×</mo><msup><mn>10</mn><mn>5</mn></msup></mrow></math>", "<math><mrow><mi>E</mi><mo>=</mo><mn>2.7</mn><mo>×</mo><msup><mn>10</mn><mn>5</mn></msup><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow><mi>/</mi><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow></mrow></math>"],
            ['Angle above the positive x axis:', 'الزاوية فوق محور x الموجب:', "<math><mrow><mrow><mi>tan</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>φ</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mn>2.5</mn><mn>1.1</mn></mfrac></mstyle><mtext> </mtext><mo stretchy=\"false\">⇒</mo><mtext> </mtext><mi>φ</mi><mo>=</mo><msup><mn>66</mn><mo>∘</mo></msup></mrow></math>"])}
          <${Grow} />
          <${Hand}>${t('Without rounding on the way: 66.6° ‡.', html`من غير تقريب في النص: <bdi dir="ltr">66.6°</bdi> ‡.`)}</${Hand}>`),

        page(html`
          <${H1}>${t('Where is the field zero?', 'فين المجال بيساوي صفر؟')}</${H1}>
          <${Def}>${X('Only where the two fields are <b>equal in size and opposite in direction</b>.', 'بس في المكان اللي فيه المجالين <b>متساويين في المقدار وعكس بعض في الاتجاه</b>.')}</${Def}>
          ${TB('92px 1fr', A ? [['الإشارات', 'مكان الصفر'], ['متشابهة', '<b>بين</b> الشحنتين، أقرب للصغيرة'], ['مختلفة', '<b>بره</b>، على نفس الخط، ناحية الشحنة <b>الأصغر</b> ‡']] : [['Signs', 'The zero point is'], ['the same', '<b>between</b> the charges, closer to the smaller one'], ['opposite', '<b>outside</b>, on the line joining them, on the side of the <b>smaller</b> charge ‡']])}
          ${S('With opposite signs the fields <b>add</b> between the charges, so they can never cancel there.', 'لو الإشارتين مختلفتين، المجالين <b>بيتجمعوا</b> بين الشحنتين، فمستحيل يلغوا بعض هناك.')}
          ${S('<b>Bank Q18:</b> zero at a point <b>between</b> two charges means the <b>same sign</b>, but maybe different magnitudes. It is midway only if they are equal.', 'سؤال 18 في البنك: صفر عند نقطة <b>بين</b> الشحنتين معناه <b>نفس الإشارة</b>، بس ممكن المقدارين مختلفين. وفي النص بالظبط لو متساويين بس.')}`, t('Zero field', 'المجال صفر')),

        page(html`<${Fig} name="ph-field-zero" head=${t('Slide P and hunt for the zero', 'حرّك P ودوّر على الصفر')} />`),

        page(html`
          <${H2}>${t('Sheet 2, Q2', 'شيت 2، مسألة 2')}</${H2}>
          ${S('−2.50 µC on the left, +6.00 µC on the right, 1.00 m apart. Find the point (other than infinity) where E = 0.', 'شحنة <bdi dir="ltr">−2.50 µC</bdi> على الشمال و <bdi dir="ltr">+6.00 µC</bdi> على اليمين وبينهم متر. فين المجال صفر (غير ما لا نهاية)؟')}
          ${Sol(['Opposite signs: take P at a distance d to the <b>left of the −2.50 µC</b>. It is d + 1.00 from the other.', 'إشارتين مختلفتين: خد P على بعد d على <b>شمال السالبة</b>. وبعدها عن التانية <bdi dir="ltr">d + 1.00</bdi>.'],
            ['Equal sizes:', 'ساوي المقدارين:', "<math><mrow><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mn>2.50</mn><msup><mi>d</mi><mn class=\"tml-lrg-pad\">2</mn></msup></mfrac></mstyle><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mn>6.00</mn><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>d</mi><mo>+</mo><mn>1.00</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mn>2</mn></msup></mfrac></mstyle></mrow></math>", "<math><mrow><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>d</mi><mo>+</mo><mn>1.00</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mn>2</mn></msup><mo>=</mo><mn>2.40</mn><mspace width=\"0.1667em\"></mspace><msup><mi>d</mi><mn class=\"tml-lrg-pad\">2</mn></msup></mrow></math>"],
            ['Square root, two signs:', 'خد الجذر بإشارتين:', "<math><mrow><mi>d</mi><mo>+</mo><mn>1.00</mn><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">±</mo><mn>1.55</mn><mspace width=\"0.1667em\"></mspace><mi>d</mi></mrow></math>"],
            ['The + sign:', 'الإشارة الموجبة:', "<math><mrow><mi>d</mi><mo>=</mo><mn>1.82</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow></mrow></math>"])}
          <${Grow} />
          <${Box} kind="watch">${S('The − sign gives d = −0.392 m: a point <b>between</b> the charges, where both fields have the same direction. <b>Reject it.</b>', 'الإشارة السالبة بتدّي <bdi dir="ltr">d = −0.392 m</bdi>: نقطة <b>بين</b> الشحنتين والمجالين هناك في نفس الاتجاه. <b>ارفضها</b>.')}</${Box}>`),

        two(t('Outside, by the smaller one', 'بره، ناحية الأصغر'), mq('s-q2', /other than infinity/, 'Sheet 2'), null, sheet),
        two(t('And if P is between them?', 'ولو P بينهم؟'), mq('b-zero', /We conclude that/, 'question bank'), null, bank),

        page(html`
          <${H1}>${t('The dipole', 'الـ dipole')}</${H1}>
          <${Def}>${X('An <b>electric dipole</b> is a positive charge q and a negative charge −q separated by a distance 2a.', 'الـ <b>electric dipole</b> شحنة موجبة q وشحنة سالبة <bdi dir="ltr">−q</bdi> بينهم مسافة 2a.<span class="ltr">"a positive charge q and a negative charge −q separated by a distance 2a"</span>')}</${Def}>
          <${Box} kind="exam" title=${t('Finals 2022/23 and 2024/25', html`فاينال <bdi dir="ltr">2022/23</bdi> و <bdi dir="ltr">2024/25</bdi>`)}>${S('A positive charge +q and a negative charge −q are located on the x-axis separated by a distance 2a: +q at x = −a, −q at x = +a. Find the electric field E at point P due to the dipole, where P is a distance <b>y ≫ a</b> from the origin.', 'شحنة <bdi dir="ltr">+q</bdi> عند <bdi dir="ltr">x = −a</bdi> وشحنة <bdi dir="ltr">−q</bdi> عند <bdi dir="ltr">x = +a</bdi>. هات المجال عند P من الـ dipole، والنقطة P على بعد y من الأصل، و <bdi dir="ltr">y ≫ a</bdi>.')}</${Box}>
          ${S('It is Example 2.3 of the book, word for word. P is on the <b>y axis</b>. E₁ points up and right (away from +q), E₂ down and right (toward −q), both at the angle θ with the x direction.', 'ده مثال 2.3 في الكتاب بالنص. النقطة P على <b>محور y</b>. السهم الأول يمين وفوق (بعيد عن الموجبة)، والتاني يمين وتحت (ناحية السالبة)، والاتنين بنفس الزاوية θ مع محور x.')}
          <${Hand} red=${true}>${t('It came twice. Learn every step.', 'جه مرتين. احفظ كل خطوة.')}</${Hand}>`, t('The dipole', 'الـ dipole')),

        page(html`<${Fig} name="ph-dipole-proof" head=${t('The proof as a picture', 'الإثبات كرسمة')} />`),

        page(html`
          <${H2}>${t('The proof, as you write it', 'الإثبات زي ما هتكتبه')}</${H2}>
          ${Sol(['P is equidistant: r² = y² + a².', 'النقطة على نفس البعد: <bdi dir="ltr">r² = y² + a²</bdi>', "<math><mrow><msub><mi>E</mi><mn>1</mn></msub><mo>=</mo><msub><mi>E</mi><mn>2</mn></msub><mo>=</mo><msub><mi>k</mi><mi>e</mi></msub><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mi>q</mi><mrow><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><msup><mi>a</mi><mn>2</mn></msup></mrow></mfrac></mstyle></mrow></math>"],
            ['y parts cancel, x parts add:', 'مركبات y بتلغي بعض و x بتتجمع:', "<math><mrow><msub><mi>E</mi><mi>y</mi></msub><mo>=</mo><msub><mi>E</mi><mn>1</mn></msub><mrow><mspace width=\"0.1667em\"></mspace><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi><mo>−</mo><msub><mi>E</mi><mn>2</mn></msub><mrow><mspace width=\"0.1667em\"></mspace><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi><mo>=</mo><mn>0</mn></mrow></math>", "<math><mrow><msub><mi>E</mi><mi>x</mi></msub><mo>=</mo><mn>2</mn><msub><mi>k</mi><mi>e</mi></msub><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mi>q</mi><mrow><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><msup><mi>a</mi><mn>2</mn></msup></mrow></mfrac></mstyle><mrow><mspace width=\"0.1667em\"></mspace><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi></mrow></math>"],
            ['From the triangle:', 'من المثلث:', "<math><mrow><mrow><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mi>a</mi><mi>r</mi></mfrac></mstyle><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mi>a</mi><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><msup><mi>a</mi><mn>2</mn></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mn>1</mn><mi>/</mi><mn>2</mn></mrow></msup></mfrac></mstyle></mrow></math>"],
            ['The exact field:', 'المجال بالظبط:', "<math><mrow><mi>E</mi><mo>=</mo><msub><mi>k</mi><mi>e</mi></msub><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>2</mn><mi>q</mi><mi>a</mi></mrow><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msup><mi>y</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><msup><mi>a</mi><mn>2</mn></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mn>3</mn><mi>/</mi><mn>2</mn></mrow></msup></mfrac></mstyle></mrow></math>"],
            ['y ≫ a, so neglect a² beside y²:', 'بعيد أوي، فنهمل <bdi dir="ltr">a²</bdi> جنب <bdi dir="ltr">y²</bdi>:', "<math><mrow><mi>E</mi><mo>=</mo><msub><mi>k</mi><mi>e</mi></msub><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>2</mn><mi>q</mi><mi>a</mi></mrow><msup><mi>y</mi><mn class=\"tml-sml-pad\">3</mn></msup></mfrac></mstyle></mrow></math>"])}
          <${Grow} />
          <${Hand}>${t('Direction: +x, from the + side to the − side.', 'الاتجاه: x الموجب، من ناحية الموجبة للسالبة.')}</${Hand}>`),

        page(html`
          <${H2}>${t('What the answer tells you', 'الإجابة بتقول إيه')}</${H2}>
          <${UL} items=${A ? ['بعيد عن الـ dipole المجال بيقل مع <bdi dir="ltr">1/y³</bdi>، <b>أسرع</b> من <bdi dir="ltr">1/r²</bdi> بتاعة الشحنة الواحدة، لأن الشحنتين تقريبًا بيلغوا بعض ‡.', 'لو بدّلت الشحنتين (الموجبة على اليمين)، <b>الاتجاه بس</b> هو اللي بيتعكس ‡.', 'لو الـ dipole واقف: <bdi dir="ltr">+q</bdi> عند <bdi dir="ltr">(0, 1)</bdi> و <bdi dir="ltr">−q</bdi> عند <bdi dir="ltr">(0, −1)</bdi> والنقطة <bdi dir="ltr">(1, 0)</bdi>: مركبات x بتلغي بعض، والمجال في اتجاه <b>y السالب</b>.'] : ['Far from a dipole the field falls as 1/y³, <b>faster</b> than the 1/r² of a single charge, because the two opposite charges nearly cancel ‡.', 'Swap the charges (+q on the right) and <b>only the direction</b> is reversed ‡.', 'Stand it up: +q at (0, 1), −q at (0, −1), point (1, 0). The x parts cancel and the field is along the <b>negative y axis</b>: again from + toward −.']} />
          <${Grow} />
          <${Box} kind="pencil">${S('You are very far from a dipole and you <b>double</b> y. What happens to E?', 'إنت بعيد جدًا عن dipole و <b>ضاعفت</b> المسافة y. المجال يبقى كام؟')}
            <${Reveal} id="far8"><${Hand}>${t('1/8 of its value: 2 cubed is 8.', html`يبقى <bdi dir="ltr">1/8</bdi>، لأن مكعب 2 هو 8.`)}</${Hand}></${Reveal}></${Box}>`),

        two(t('True or false?', 'صح ولا غلط؟'), mq('e-y', /placed at \(0,1\)/, '2025/26'), mq('e-sign', /determined by the sign/, '2025/26')),

        page(html`
          <${H1}>${t('Drawing the invisible', 'نرسم اللي مش باين')}</${H1}>
          ${S('A convenient way to visualize a field: draw curved lines <b>parallel to the electric field vector at any point</b>. They are the <b>electric field lines</b>, first introduced by <b>Faraday</b>.', 'عشان نتخيل المجال بنرسم خطوط <b>موازية لاتجاه المجال عند كل نقطة</b>. اسمها <b>electric field lines</b>، وأول واحد عملها <b>Faraday</b>.')}
          <${Def}>${X('<b>Rule 1, direction.</b> E is <b>tangent</b> to the field line at each point. The line has an arrowhead: the same direction as E.', 'القاعدة الأولى، <b>الاتجاه</b>: المجال <b>مماس (tangent)</b> للخط عند كل نقطة. وسهم الخط هو نفس اتجاه المجال.')}</${Def}>
          <${Def}>${X('<b>Rule 2, strength.</b> The <b>number of lines per unit area</b> through a surface perpendicular to the lines is <b>proportional to the magnitude</b> of the field in that region.', 'القاعدة التانية، <b>القوة</b>: <b>عدد الخطوط على وحدة المساحة</b> (سطح عمودي على الخطوط) <b>بيتناسب مع مقدار</b> المجال في المنطقة دي.')}</${Def}>
          <${Grow} />
          <${Hand}>${t('Close together: strong. Far apart: weak.', 'قريبة من بعض: قوي. بعيدة: ضعيف.')}</${Hand}>`, t('Field lines', 'خطوط المجال')),

        page(html`<${Fig} name="ph-field-lines" head=${t('Figure 2.3, and a pair of charges', 'شكل 2.3، ومعاه شحنتين')} />`),

        page(html`
          <${H2}>${t('Three more things to know', 'تلات حاجات كمان')}</${H2}>
          ${S('<b>Figure 2.3.</b> (a) Positive point charge: lines directed <b>radially outward</b>. (b) Negative: <b>radially inward</b>. The figure shows only the lines that lie in the plane of the page.', 'شكل 2.3: الشحنة الموجبة خطوطها <b>لبره</b> في كل الاتجاهات، والسالبة <b>لجوه</b>. والرسمة فيها الخطوط اللي في مستوى الصفحة بس.<span class="ltr">"radially outward / radially inward"</span>')}
          <${UL} items=${A ? ['الخطوط <b>بتبدأ من الموجب وتنتهي عند السالب</b>، أو تروح لما لا نهاية لو فيه شحنة زيادة.', '<b>عدد</b> الخطوط اللي طالعة من الموجب أو داخلة على السالب <b>بيتناسب مع مقدار الشحنة</b>.', 'مستحيل خطين <b>يتقاطعوا</b>.', 'كل ما نبعد عن الشحنة <b>كثافة الخطوط بتقل</b>.'] : ['Lines <b>begin on positive charges and end on negative charges</b>, or go to infinity when there is extra charge.', 'The <b>number of lines</b> leaving a + or entering a − charge is <b>proportional to the size of the charge</b>.', 'Two field lines <b>never cross</b>.', 'Farther from the charge, the <b>density of lines decreases</b>.']} />
          <${Box} kind="brain">${S('Why can they never cross?', 'ليه مستحيل يتقاطعوا؟')}
            <${Reveal} id="cross"><${Hand}>${t('At the crossing E would have two directions. Impossible.', 'عند التقاطع المجال هيبقى له اتجاهين، وده مستحيل.')}</${Hand}></${Reveal}></${Box}>`),

        page(html`
          <${Box} kind="pencil" title=${t('True or false?', 'صح ولا غلط؟')}>
            <${Sort} id="tf" bins=${A ? [['ص', 'صح'], ['غ', 'غلط']] : [['T', 'True'], ['F', 'False']]} items=${A ? [
              ['المجال مماس لخط المجال', 0], ['الخطوط قريبة يعني المجال ضعيف', 1], ['خطوط السالبة داخلة لجوه', 0], ['خطين ممكن يتقاطعوا', 1], ['ضعف الشحنة، ضعف عدد الخطوط', 0], ['المجال محتاج شحنة اختبار عشان يبقى موجود', 1], ['القوة على السالبة عكس المجال', 0], ['ضعف المسافة، نص المجال', 1]
            ] : [
              ['E is tangent to the field line', 0], ['Lines close together: weak field', 1], ['Lines point into a − charge', 0], ['Two field lines can cross', 1], ['Twice the charge, twice the lines', 0], ['A field needs a test charge to exist', 1], ['F on a − charge is opposite to E', 0], ['Twice the distance, half the field', 1]
            ]} /></${Box}>`),

        page(html`
          <${H2}>${t('How to read a line figure', 'إزاي تقرا رسمة خطوط')}</${H2}>
          ${TB('88px 1fr 96px', A ? [['الرسمة', 'شايف إيه', 'معناه'], ['شحنة موجبة', 'خطوط مستقيمة والأسهم لبره', 'المجال بيبعد عنها'], ['شحنة سالبة', 'خطوط مستقيمة والأسهم لجوه', 'المجال رايح لها'], ['س21 في البنك', 'الأسهم طالعة من Y وداخلة Z', 'الشحنة Y موجبة و Z سالبة'], ['شيت 2 مسألة 7', 'فيه 18 خط طالعين من q₂ و 6 داخلين q₁', '<bdi dir="ltr">q₁/q₂ = −1/3</bdi>'], ['شيت 2 مسألة 6', 'خطوط 3 شحنات موجبة بتبعد عن بعض', 'صفر في المركز']] : [['Figure', 'You see', 'It means'], ['One +', 'straight lines, arrows out', 'field away from it'], ['One −', 'straight lines, arrows in', 'field toward it'], ['Y and Z (bank Q21)', 'arrows leave Y, enter Z', 'Y is +, Z is −'], ['Sheet 2 Q7', '18 lines leave q₂, 6 enter q₁', 'q₁/q₂ = −1/3'], ['Sheet 2 Q6', 'three equal +, lines bend apart', 'field zero at the centre']])}
          <${Grow} />
          <${Hand}>${t('Arrows give the sign. Counting gives the size.', 'الأسهم بتدّيك الإشارة، والعدد بيدّيك المقدار.')}</${Hand}>`),

        page(html`<${Fig} name="ph-read-lines" head=${t('The three figures, one by one', 'التلات رسومات واحدة واحدة')} />`),

        two(t('Y and Z, version 1', 'الـ Y والـ Z، نسخة 1'), mq('e-yz', /two small charged spheres/, '2022/23')),
        two(t('Y and Z, version 2', 'الـ Y والـ Z، نسخة 2'), mq('e-yzt', /two small charged spheres/, '2025/26')),

        page(html`
          <${H2}>${t('Count the lines', 'عدّ الخطوط')}</${H2}>
          <${Box} kind="exam">${mq('e-ratio', /Opposite figure shows/, '2023/24')}</${Box}>
          <${Box} kind="watch">${S('Full answer (Sheet 2, Q7): −6/18 = <b>−1/3</b>. q₁ is negative, q₂ positive. The choices print the size only; if it is written, give the minus and explain it.', 'الإجابة الكاملة (شيت 2 مسألة 7) <bdi dir="ltr">−6/18 = −1/3</bdi>: الأولى سالبة والتانية موجبة. الاختيارات فيها المقدار بس، وفي المقالي اكتب السالب ووضّحه.')}</${Box}>`),

        page(html`
          <${H1}>${t('Let the charge go', 'سيب الشحنة تتحرك')}</${H1}>
          ${S('A particle of charge q and mass m feels qE. If this is the <b>only force</b>, it is the net force, and Newton\'s second law gives:', 'جسيم شحنته q وكتلته m بيتأثر بالقوة qE. لو دي <b>القوة الوحيدة</b>، يبقى هي المحصلة، ومن قانون نيوتن التاني:')}
          ${M("<math><mrow><mover><mi>F</mi><mo stretchy=\"false\" class=\"tml-vec chr-lrg wbk-lrg-vec\">→</mo></mover><mo>=</mo><mi>m</mi><mover><mi>a</mi><mo stretchy=\"false\" class=\"tml-vec wbk-vec\">→</mo></mover></mrow></math>", "<math><mrow><mi>m</mi><mover><mi>a</mi><mo stretchy=\"false\" class=\"tml-vec wbk-vec\">→</mo></mover><mo>=</mo><mi>q</mi><mover><mi>E</mi><mo stretchy=\"false\" class=\"tml-vec chr-med wbk-med-vec\">→</mo></mover></mrow></math>", "<math><mrow><mover><mi>a</mi><mo stretchy=\"false\" class=\"tml-vec wbk-vec\">→</mo></mover><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mi>q</mi><mover><mi>E</mi><mo stretchy=\"false\" class=\"tml-vec chr-med wbk-med-vec\">→</mo></mover></mrow><mi>m</mi></mfrac></mstyle></mrow></math>")}
          ${S('A <b>uniform</b> field is constant in magnitude and direction. Then the <b>acceleration is constant</b> and the constant-acceleration equations of motion work ‡.', 'المجال الـ <b>uniform</b> ثابت في المقدار والاتجاه. فالعجلة كمان <b>ثابتة</b>، وتنفع معادلات الحركة بعجلة ثابتة ‡.')}
          ${S('<b>+q:</b> a is along E. <b>−q:</b> a is <b>opposite</b> to E.', 'الشحنة <b>الموجبة</b>: العجلة مع المجال. و <b>السالبة</b>: العجلة <b>عكسه</b>.')}
          <${Grow} />
          <${Hand}>${t('The book says "equations 2.3 and 2.4". It means 2.2 and 2.4 ‡.', html`الكتاب كاتب معادلتين <bdi dir="ltr">2.3</bdi> و <bdi dir="ltr">2.4</bdi>، ويقصد <bdi dir="ltr">2.2</bdi> و <bdi dir="ltr">2.4</bdi> ‡.`)}</${Hand}>`, t('Motion in a field', 'الحركة في مجال')),

        page(html`
          <${H2}>${t('Example 2.4: an electron enters', 'مثال 2.4: إلكترون دخل')}</${H2}>
          ${S('v<sub>i</sub> = 3 × 10⁶ m/s, E = 200 N/C, plate length L = 0.1 m. Find its acceleration while it is in the field.', 'السرعة <bdi dir="ltr">3 × 10⁶ m/s</bdi>، والمجال <bdi dir="ltr">200 N/C</bdi>، وطول اللوح <bdi dir="ltr">0.1 m</bdi>. هات العجلة جوه المجال.')}
          ${M("<span class=\"mw\"><math><mi>a</mi></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mi>q</mi><mi>E</mi></mrow><mi>m</mi></mfrac></mstyle></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>1.6</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>19</mn></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>200</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow><mrow><mn>9.11</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>31</mn></mrow></msup></mrow></mfrac></mstyle></mrow></math></span>", "<math><mrow><mi>a</mi><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>3.51</mn><mo>×</mo><msup><mn>10</mn><mn>13</mn></msup><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow><mi>/</mi><msup><mrow><mi mathvariant=\"normal\">s</mi><mspace></mspace></mrow><mn class=\"tml-sml-pad\">2</mn></msup></mrow></mrow></math>")}
          ${S('The minus sign means <b>opposite to E</b>. The speed and L are not needed for this part.', 'السالب معناه <b>عكس المجال</b>. والسرعة والطول مش محتاجينهم في المطلوب ده.')}
          ${TB('1fr 1.4fr', A ? [['الجسيم', 'الكتلة'], ['إلكترون', '<bdi dir="ltr">9.11 × 10<sup>−31</sup> kg</bdi>'], ['بروتون', '<bdi dir="ltr">1.67 × 10<sup>−27</sup> kg</bdi>']] : [['Particle', 'Mass'], ['electron', '9.11 × 10<sup>−31</sup> kg'], ['proton', '1.67 × 10<sup>−27</sup> kg']])}
          <${Grow} />
          <${Box} kind="watch">${S('<b>Choose the right mass.</b> In the same field both feel the same size of force, but the electron accelerates about 1830 times more ‡.', '<b>اختار الكتلة الصح.</b> في نفس المجال القوة على الاتنين متساوية في المقدار، بس عجلة الإلكترون أكبر حوالي 1830 مرة ‡.')}</${Box}>`),

        page(html`<${Fig} name="ph-field-plates" head=${t('Example 2.4 as a race', 'مثال 2.4 كسباق')} />`),

        page(html`
          <${H1}>${t('Sheet 2: question 1', 'شيت 2: مسألة 1')}</${H1}>
          <${Svg} h=${108} label="5 nC at the origin, 6 nC to the right, −3 nC below, with the field arrows at the origin pointing left and down">
            ${Wire('M110 28H290M160 28V92')}${Chg(160, 28, 1)}${Chg(270, 28, 1)}${Chg(160, 96, -1)}${tx(146, 14, '5.00 nC', 'm')}${tx(270, 14, '6.00 nC', 'm')}${tx(174, 101, '−3.00 nC')}${tx(214, 46, '0.300 m', 'm')}${tx(174, 74, '0.100 m')}${Vec(151, 28, -26, 0, 'k', 3)}${tx(100, 48, 'E₂', 'k')}${Vec(160, 38, 0, 34, 'k', 3)}${tx(134, 66, 'E₁', 'k')}</${Svg}>
          ${Sol(['<b>(a)</b> E at the origin. −3.00 nC pulls <b>down</b>:', 'المجال عند الأصل. السالبة بتشد <b>لتحت</b>:', "<span class=\"mw\"><math><msub><mi>E</mi><mn>1</mn></msub></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>8.99</mn><mo>×</mo><mn>3.00</mn></mrow><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.100</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mn>2</mn></msup></mfrac></mstyle></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>2.70</mn><mo>×</mo><msup><mn>10</mn><mn>3</mn></msup></mrow></math></span>"],
            ['6.00 nC pushes <b>left</b>:', 'شحنة 6 بتزق <b>شمال</b>:', "<span class=\"mw\"><math><msub><mi>E</mi><mn>2</mn></msub></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>8.99</mn><mo>×</mo><mn>6.00</mn></mrow><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.300</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mn>2</mn></msup></mfrac></mstyle></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>599</mn></mrow></math></span>"],
            ['So:', 'يبقى:', "<math><mrow><mover><mi>E</mi><mo stretchy=\"false\" class=\"tml-vec chr-med wbk-med-vec\">→</mo></mover><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>599</mn><mspace width=\"0.1667em\"></mspace><mover><mi>i</mi><mo stretchy=\"false\" class=\"wbk-acc\" style=\"math-depth:0;\">ˆ</mo></mover><mo>−</mo><mn>2700</mn><mspace width=\"0.1667em\"></mspace><mover><mi>j</mi><mo stretchy=\"false\" class=\"wbk-acc\" style=\"math-depth:0;\">ˆ</mo></mover><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow><mi>/</mi><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow></mrow></math>"],
            ['<b>(b)</b> Force on the 5.00 nC, F = qE:', 'القوة على شحنة <bdi dir="ltr">5.00 nC</bdi>: اضرب في الشحنة.', "<math><mrow><mover><mi>F</mi><mo stretchy=\"false\" class=\"tml-vec chr-lrg wbk-lrg-vec\">→</mo></mover><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>3.00</mn><mspace width=\"0.1667em\"></mspace><mover><mi>i</mi><mo stretchy=\"false\" class=\"wbk-acc\" style=\"math-depth:0;\">ˆ</mo></mover><mo>−</mo><mn>13.5</mn><mspace width=\"0.1667em\"></mspace><mover><mi>j</mi><mo stretchy=\"false\" class=\"wbk-acc\" style=\"math-depth:0;\">ˆ</mo></mover><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mtext> </mtext><mi>μ</mi><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow></mrow></math>"])}
          <${Grow} />
          <${Hand}>${t('nano × 10⁹ = 1, so write 8.99 × 3.00.', html`النانو مع <bdi dir="ltr">10⁹</bdi> بيروحوا مع بعض.`)}</${Hand}>`, t('Sheet 2 solved', 'حل شيت 2')),

        two(t('Pick the vector', 'اختار المتجه'), mq('s-q1', /5\.00 nC at the origin, 6\.00/, 'Sheet 2'), null, sheet),

        page(html`
          <${H2}>${t('Question 3: twins', 'مسألة 3: توأم')}</${H2}>
          ${S('2.00 µC at x = 1.0 m and at x = −1.0 m. Find E on the y axis at y = 0.5 m.', 'شحنتين <bdi dir="ltr">2.00 µC</bdi> عند <bdi dir="ltr">x = 1.0 m</bdi> و <bdi dir="ltr">x = −1.0 m</bdi>. هات المجال على محور y عند <bdi dir="ltr">0.5 m</bdi>.')}
          <${Svg} h=${126} label="Two equal positive charges on the x axis; at the point above the middle the two arrows point up and outward and the resultant points straight up">
            ${Wire('M30 106H298')}${Dash('M64 106L164 56L264 106')}${Chg(64, 106, 1)}${Chg(264, 106, 1)}${Vec(164, 56, 40 * .894, -40 * .447)}${Vec(164, 56, -40 * .894, -40 * .447)}${Vec(164, 56, 0, -35.8, 'k', 3.2)}${Dot(164, 56)}${tx(172, 20, 'E', 'k i')}${tx(92, 100, 'θ', 'i')}${tx(164, 122, '1.0 m each side', 'm')}</${Svg}>
          ${Sol(['Distance:', 'المسافة:', "<span class=\"mw\"><math><msup><mi>r</mi><mn class=\"tml-sml-pad\">2</mn></msup></math> <math><mrow><mrow></mrow><mo>=</mo><msup><mn>1.0</mn><mn>2</mn></msup><mo>+</mo><msup><mn>0.5</mn><mn>2</mn></msup></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>1.25</mn><mo separator=\"true\">,</mo><mtext> </mtext><mtext> </mtext><mi>r</mi></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>1.12</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow></mrow></math></span>"], ['Each field:', 'كل مجال:', "<span class=\"mw\"><math><mi>E</mi></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>8.99</mn><mo>×</mo><msup><mn>10</mn><mn>9</mn></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>2.00</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>6</mn></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow><mn>1.25</mn></mfrac></mstyle></mrow></math></span>", "<math><mrow><mi>E</mi><mo>=</mo><mn>1.44</mn><mo>×</mo><msup><mn>10</mn><mn>4</mn></msup><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow><mi>/</mi><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow></mrow></math>"],
            ['tan θ = 0.5/1.0, so θ = 26.6°. x cancels, y adds:', 'الزاوية <bdi dir="ltr">26.6°</bdi>. مركبات x بتلغي بعض و y بتتجمع:', "<math><mrow><msub><mi>E</mi><mi>y</mi></msub><mo>=</mo><mn>2</mn><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1.44</mn><mo>×</mo><msup><mn>10</mn><mn>4</mn></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mspace width=\"0.1667em\"></mspace><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><msup><mn>26.6</mn><mo>∘</mo></msup></mrow></math>", "<math><mrow><mover><mi>E</mi><mo stretchy=\"false\" class=\"tml-vec chr-med wbk-med-vec\">→</mo></mover><mo>=</mo><mn>1.29</mn><mo>×</mo><msup><mn>10</mn><mn>4</mn></msup><mspace width=\"0.1667em\"></mspace><mover><mi>j</mi><mo stretchy=\"false\" class=\"wbk-acc\" style=\"math-depth:0;\">ˆ</mo></mover><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow><mi>/</mi><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow></mrow></math>"])}
          <${Grow} />
          <${Hand}>${t('In the dipole it was y that cancelled.', 'في الـ dipole اللي كان بيتلغي هو y.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Question 6: three equal +q', 'مسألة 6: تلات شحنات متساوية')}</${H2}>
          ${S('<b>(a)</b> Sketch: the lines leave each charge and bend away from the others; none joins two charges. The field is <b>zero at the centre</b>. (The book prints "other than 4"; it means other than infinity ‡.)', 'الرسم: الخطوط بتطلع من كل شحنة وتبعد عن التانيين، ومفيش خط بيوصل شحنتين. والمجال <b>صفر في المركز</b>. (الكتاب كاتب رقم 4 ويقصد ما لا نهاية ‡.)')}
          <${Svg} h=${156} label="Equilateral triangle; at the top corner P the two arrows from the base charges make 60 degrees and the resultant points straight up">
            ${Dash('M114 142H214L164 72Z')}${Dash('M114 142L164 72')}${Chg(114, 142, 1)}${Chg(214, 142, 1)}${Vec(164, 72, 18, -31.2)}${Vec(164, 72, -18, -31.2)}${Vec(164, 72, 0, -62.4, 'k', 3.2)}${Dot(164, 72)}${tx(176, 78, 'P', 'i')}${tx(172, 18, 'E', 'k i')}${tx(122, 38, 'E₂')}${tx(188, 38, 'E₁')}${tx(164, 136, 'a', 'm i')}${tx(98, 148, 'q', 'm i')}${tx(230, 148, 'q', 'm i')}</${Svg}>
          ${Sol(['<b>(b)</b> At P from the two base charges:', 'عند P من شحنتين القاعدة:', "<math><mrow><msub><mi>E</mi><mn>1</mn></msub><mo>=</mo><msub><mi>E</mi><mn>2</mn></msub><mo>=</mo><msub><mi>k</mi><mi>e</mi></msub><mi>q</mi><mi>/</mi><msup><mi>a</mi><mn>2</mn></msup><mspace width=\"1em\"></mspace><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msup><mn>60</mn><mo>∘</mo></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>"], ['x cancels, y adds:', 'مركبات x بتلغي بعض و y بتتجمع:', "<math><mrow><mover><mi>E</mi><mo stretchy=\"false\" class=\"tml-vec chr-med wbk-med-vec\">→</mo></mover><mo>=</mo><mn>2</mn><mspace width=\"0.1667em\"></mspace><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><msub><mi>k</mi><mi>e</mi></msub><mi>q</mi></mrow><msup><mi>a</mi><mn>2</mn></msup></mfrac></mstyle><mrow><mspace width=\"0.1667em\"></mspace><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><msup><mn>60</mn><mo>∘</mo></msup><mspace width=\"0.1667em\"></mspace><mover><mi>j</mi><mo stretchy=\"false\" class=\"wbk-acc\" style=\"math-depth:0;\">ˆ</mo></mover></mrow></math>", "<math><mrow><mover><mi>E</mi><mo stretchy=\"false\" class=\"tml-vec chr-med wbk-med-vec\">→</mo></mover><mo>=</mo><mn>1.73</mn><mspace width=\"0.1667em\"></mspace><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><msub><mi>k</mi><mi>e</mi></msub><mi>q</mi></mrow><msup><mi>a</mi><mn>2</mn></msup></mfrac></mstyle><mspace width=\"0.1667em\"></mspace><mover><mi>j</mi><mo stretchy=\"false\" class=\"wbk-acc\" style=\"math-depth:0;\">ˆ</mo></mover></mrow></math>"])}
          <${Grow} />
          <${Hand}>${t('Straight up.', 'لفوق على طول.')}</${Hand}>`),

        two(t('Symmetry does the work', 'التماثل بيشتغل عنك'), mq('s-q3', /Two 2\.00/, 'Sheet 2'), mq('s-q6', /Three equal positive/, 'Sheet 2'), sheet),

        page(html`
          <${H2}>${t('Question 4: the triangle', 'مسألة 4: المثلث')}</${H2}>
          <${Svg} h=${158} label="Triangle with 2 microcoulomb at the origin, 7 at the top and minus 4 on the right; at the origin one arrow points left and down and the other points right">
            ${Dash('M110 104H200L155 26Z')}${Chg(110, 104, 1)}${Chg(155, 26, 1)}${Chg(200, 104, -1)}${tx(170, 24, '7.00 µC')}${tx(214, 100, '−4.00 µC')}${tx(98, 92, '2.00 µC', 'm')}${tx(188, 66, '0.500 m')}${Vec(110, 104, -22, 38.1, 'i')}${Vec(110, 104, 25.1, 0, 'i')}${Vec(110, 104, 3.1, 38, 'k', 3)}${tx(66, 140, 'E₁')}${tx(134, 122, 'E₂')}${tx(120, 150, 'E', 'k i')}</${Svg}>
          ${Sol(['E₁ from 7.00 µC: <b>left and down</b>, 60° to the x axis. E₂ toward −4.00 µC: <b>right</b>.', 'السهم الأول بعيد عن شحنة 7: <b>شمال وتحت</b> بزاوية <bdi dir="ltr">60°</bdi>. والتاني ناحية السالبة: <b>يمين</b>.', "<math><mrow><msub><mi>E</mi><mn>1</mn></msub><mo>=</mo><mn>2.52</mn><mo>×</mo><msup><mn>10</mn><mn>5</mn></msup><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow><mi>/</mi><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow></mrow></math>", "<math><mrow><msub><mi>E</mi><mn>2</mn></msub><mo>=</mo><mn>1.44</mn><mo>×</mo><msup><mn>10</mn><mn>5</mn></msup><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow><mi>/</mi><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow></mrow></math>"],
            ['Components:', 'المركبات:', "<span class=\"mw\"><math><msub><mi>E</mi><mi>x</mi></msub></math> <math><mrow><mrow></mrow><mo>=</mo><msub><mi>E</mi><mn>2</mn></msub><mo>−</mo><msub><mi>E</mi><mn>1</mn></msub><mrow><mspace width=\"0.1667em\"></mspace><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><msup><mn>60</mn><mo>∘</mo></msup></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>18.0</mn><mo>×</mo><msup><mn>10</mn><mn>3</mn></msup></mrow></math></span>", "<math><mrow><msub><mi>E</mi><mi>y</mi></msub><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><msub><mi>E</mi><mn>1</mn></msub><mrow><mspace width=\"0.1667em\"></mspace><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><msup><mn>60</mn><mo>∘</mo></msup><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>218</mn><mo>×</mo><msup><mn>10</mn><mn>3</mn></msup></mrow></math>"],
            ['Result:', 'الناتج:', "<math><mrow><mover><mi>E</mi><mo stretchy=\"false\" class=\"tml-vec chr-med wbk-med-vec\">→</mo></mover><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>18.0</mn><mspace width=\"0.1667em\"></mspace><mover><mi>i</mi><mo stretchy=\"false\" class=\"wbk-acc\" style=\"math-depth:0;\">ˆ</mo></mover><mo>−</mo><mn>218</mn><mspace width=\"0.1667em\"></mspace><mover><mi>j</mi><mo stretchy=\"false\" class=\"wbk-acc\" style=\"math-depth:0;\">ˆ</mo></mover><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">k</mi><mspace></mspace></mrow><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow><mi>/</mi><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow></mrow></math>"])}
          <${Grow} />
          <${Hand}>${t('r = 0.500 m for both, so r² = 0.25.', html`المسافة واحدة للاتنين، ومربعها <bdi dir="ltr">0.25</bdi>.`)}</${Hand}>`),

        two(t('Check the two signs', 'راجع الإشارتين'), mq('s-q4', /equilateral triangle of side 0\.500/, 'Sheet 2'), null, sheet),

        page(html`<${Fig} name="ph-field-square" head=${t('Question 5: the square', 'مسألة 5: المربع')} />`),

        page(html`
          <${H2}>${t('Question 5 on paper', 'مسألة 5 على الورق')}</${H2}>
          ${S('A square of side a: 2q top left, q top right, 3q bottom left, 4q bottom right. Find E at q. The solution is ours.', 'مربع ضلعه a: فوق <bdi dir="ltr">2q</bdi> شمال و q يمين، وتحت <bdi dir="ltr">3q</bdi> شمال و <bdi dir="ltr">4q</bdi> يمين. هات المجال عند q. الحل من عندنا.')}
          ${Sol(['In units of kq/a²: 2 to the right, 4 up, and from 3q (r² = 2a²) 1.5 at 45°.', 'بوحدة <bdi dir="ltr">kq/a²</bdi>: 2 يمين، و 4 لفوق، ومن <bdi dir="ltr">3q</bdi> (مربع المسافة <bdi dir="ltr">2a²</bdi>) واحد ونص بزاوية <bdi dir="ltr">45°</bdi>.'],
            ['Components:', 'المركبات:', "<math><mrow><msub><mi>E</mi><mi>x</mi></msub><mo>=</mo><mn>2</mn><mo>+</mo><mn>1.5</mn><mrow><mspace width=\"0.1667em\"></mspace><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><msup><mn>45</mn><mo>∘</mo></msup><mo>=</mo><mn>3.06</mn></mrow></math>", "<math><mrow><msub><mi>E</mi><mi>y</mi></msub><mo>=</mo><mn>4</mn><mo>+</mo><mn>1.5</mn><mrow><mspace width=\"0.1667em\"></mspace><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><msup><mn>45</mn><mo>∘</mo></msup><mo>=</mo><mn>5.06</mn></mrow></math>"],
            ['Size:', 'المقدار:', "<math><mrow><msqrt><mrow><msup><mn>3.06</mn><mn>2</mn></msup><mo>+</mo><msup><mn>5.06</mn><mn>2</mn></msup></mrow></msqrt><mo>=</mo><mn>5.91</mn></mrow></math>", "<math><mrow><mi>E</mi><mo>=</mo><mn>5.91</mn><mspace width=\"0.1667em\"></mspace><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><msub><mi>k</mi><mi>e</mi></msub><mi>q</mi></mrow><msup><mi>a</mi><mn>2</mn></msup></mfrac></mstyle></mrow></math>"],
            ['Direction, above +x:', 'الاتجاه، فوق x الموجب:', "<span class=\"mw\"><math><mrow><mrow><mi>tan</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mn>5.06</mn><mn>3.06</mn></mfrac></mstyle><mtext> </mtext></mrow></math> <math><mrow><mrow></mrow><mo stretchy=\"false\">⇒</mo><mtext> </mtext><mi>θ</mi></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><msup><mn>58.8</mn><mo>∘</mo></msup></mrow></math></span>"])}
          <${Grow} />
          <${Box} kind="watch">${S('The square of the diagonal is <b>2a²</b>, not a².', 'مربع القطر <bdi dir="ltr"><b>2a²</b></bdi>، مش <bdi dir="ltr">a²</bdi>.')}</${Box}>`),

        two(t('Size and angle', 'المقدار والزاوية'), mq('s-q5', /corners of a square/, 'Sheet 2'), null, sheet),

        page(html`<${Fig} name="ph-proton-stop" head=${t('Question 8: a proton against the field', 'مسألة 8: بروتون عكس المجال')} />`),

        page(html`
          <${H2}>${t('Question 8 on paper', 'مسألة 8 على الورق')}</${H2}>
          ${S('A proton moves along +x into E = −6 × 10⁵ N/C and travels 7 cm before coming to rest. Find a, v<sub>i</sub> and t.', 'بروتون داخل في اتجاه x الموجب على مجال <bdi dir="ltr">−6 × 10⁵ N/C</bdi>، ووقف بعد <bdi dir="ltr">7 cm</bdi>. هات العجلة والسرعة الابتدائية والزمن.')}
          ${Sol(['Acceleration, opposite to the motion:', 'العجلة، عكس الحركة:', "<span class=\"mw\"><math><mi>a</mi></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1.6</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>19</mn></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>6</mn><mo>×</mo><msup><mn>10</mn><mn>5</mn></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow><mrow><mn>1.67</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>27</mn></mrow></msup></mrow></mfrac></mstyle></mrow></math></span>", "<math><mrow><mi>a</mi><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>5.75</mn><mo>×</mo><msup><mn>10</mn><mn>13</mn></msup><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow><mi>/</mi><msup><mrow><mi mathvariant=\"normal\">s</mi><mspace></mspace></mrow><mn class=\"tml-sml-pad\">2</mn></msup></mrow></mrow></math>"],
            ['It stops: 0 = v² + 2ax, x = 0.07 m.', 'وقف: <bdi dir="ltr">0 = v² + 2ax</bdi> والمسافة <bdi dir="ltr">0.07 m</bdi>.', "<math><mrow><msub><mi>v</mi><mi>i</mi></msub><mo>=</mo><msqrt><mrow><mn>2</mn><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>5.75</mn><mo>×</mo><msup><mn>10</mn><mn>13</mn></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.07</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></msqrt></mrow></math>", "<math><mrow><msub><mi>v</mi><mi>i</mi></msub><mo>=</mo><mn>2.84</mn><mo>×</mo><msup><mn>10</mn><mn>6</mn></msup><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow><mi>/</mi><mrow><mi mathvariant=\"normal\">s</mi><mspace></mspace></mrow></mrow></mrow></math>"],
            ['Time:', 'الزمن:', "<math><mrow><mi>t</mi><mo>=</mo><msub><mi>v</mi><mi>i</mi></msub><mi>/</mi><mi>|</mi><mi>a</mi><mi>|</mi><mo>=</mo><mn>4.93</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>8</mn></mrow></msup><mtext> </mtext><mrow><mi mathvariant=\"normal\">s</mi><mspace></mspace></mrow></mrow></math>"])}
          <${Grow} />
          <${Box} kind="watch">${S('<b>Sheet errors ‡:</b> it prints 10<sup>−5</sup>, uses the <b>electron\'s</b> mass, and writes −5.67 instead of −5.75. It has no solution for v<sub>i</sub> and t; those are ours.', '<b>غلطات الشيت ‡:</b> كاتب <bdi dir="ltr">10<sup>−5</sup></bdi>، ومستخدم كتلة <b>الإلكترون</b>، وكاتب <bdi dir="ltr">−5.67</bdi> بدل <bdi dir="ltr">−5.75</bdi>. والسرعة والزمن حلّناهم إحنا.')}</${Box}>`),

        two(t('The right mass, the right sign', 'الكتلة الصح والإشارة الصح'), mq('s-q8', /proton is projected/, 'Sheet 2'), null, sheet),

        page(html`
          <${H2}>${t('Question 9 (a): the point (2, 0)', html`مسألة 9: النقطة <bdi dir="ltr">(2, 0)</bdi>`)}</${H2}>
          <${Svg} h=${66} label="−4 nC, 5 nC and 3 nC on the x axis and the point at x = 2 m">
            ${Wire('M20 34H320')}${Chg(40, 34, -1)}${Chg(90, 34, 1)}${Chg(170, 34, 1)}${Dot(290, 34)}${tx(36, 16, '−4.00', 'm')}${tx(92, 16, '5.00', 'm')}${tx(172, 16, '3.00 nC', 'm')}${tx(38, 60, '−0.5', 'm')}${tx(90, 60, '0', 'm')}${tx(170, 60, '0.8', 'm')}${tx(286, 60, '2 m', 'm')}</${Svg}>
          ${Sol(['−4.00 nC at 2.50 m, to the <b>left</b>:', 'السالبة على بعد <bdi dir="ltr">2.50 m</bdi>، <b>شمال</b>:', "<span class=\"mw\"><math><msub><mi>E</mi><mn>1</mn></msub></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>8.99</mn><mo>×</mo><mn>4.00</mn></mrow><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>2.50</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mn>2</mn></msup></mfrac></mstyle></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>5.75</mn></mrow></math></span>"],
            ['5.00 nC at 2.00 m, to the <b>right</b>:', 'شحنة 5 على بعد <bdi dir="ltr">2.00 m</bdi>، <b>يمين</b>:', "<span class=\"mw\"><math><msub><mi>E</mi><mn>2</mn></msub></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>8.99</mn><mo>×</mo><mn>5.00</mn></mrow><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>2.00</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mn>2</mn></msup></mfrac></mstyle></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>11.2</mn></mrow></math></span>"],
            ['3.00 nC at 1.20 m, to the <b>right</b>:', 'شحنة 3 على بعد <bdi dir="ltr">1.20 m</bdi>، <b>يمين</b>:', "<span class=\"mw\"><math><msub><mi>E</mi><mn>3</mn></msub></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>8.99</mn><mo>×</mo><mn>3.00</mn></mrow><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1.20</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mn>2</mn></msup></mfrac></mstyle></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>18.7</mn></mrow></math></span>"],
            ['Add with signs:', 'اجمع بالإشارات:', "<span class=\"mw\"><math><mi>E</mi></math> <math><mrow><mrow></mrow><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>5.75</mn><mo>+</mo><mn>11.2</mn><mo>+</mo><mn>18.7</mn></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>24.2</mn><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow><mi>/</mi><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow></mrow></math></span>"])}
          <${Grow} />
          <${Hand}>${t('Along +x. Same method as the 2023/24 final.', 'في اتجاه x الموجب. نفس طريقة مسألة الفاينال.')}</${Hand}>`),

        two(t('One sign can cost the mark', 'إشارة واحدة تضيّع الدرجة'), mq('s-q9', /aligned along the x axis/, 'Sheet 2'), null, sheet),

        page(html`
          <${H2}>${t('Question 9 (b): the point (0, 2)', html`مسألة 9: النقطة <bdi dir="ltr">(0, 2)</bdi>`)}</${H2}>
          <${Svg} h=${128} label="The same three charges and a point 2 m above the origin with its three field arrows and the resultant up and to the left">
            ${Dash('M144 112L164 48L196 112M164 112V48')}${Wire('M110 112H230')}${Chg(144, 112, -1, 7)}${Chg(164, 112, 1, 7)}${Chg(196, 112, 1, 7)}${Vec(164, 48, -.243 * 29, .97 * 29)}${Vec(164, 48, 0, -38.4)}${Vec(164, 48, -.371 * 20, -.928 * 20)}${Vec(164, 48, -14.4, -28.9, 'k', 3.2)}${Dot(164, 48)}${tx(132, 74, 'E₁')}${tx(172, 18, 'E₂')}${tx(124, 46, 'E₃')}${tx(128, 20, 'E', 'k i')}${tx(178, 53, '(0, 2)')}</${Svg}>
          ${Sol(['r² is 4.25, 4.00 and 4.64, so the sizes are:', 'مربعات المسافات <bdi dir="ltr">4.25</bdi> و <bdi dir="ltr">4.00</bdi> و <bdi dir="ltr">4.64</bdi>، والمقادير:', "<math><mrow><mn>8.46</mn><mo separator=\"true\">,</mo><mspace width=\"1em\"></mspace><mn>11.2</mn><mo separator=\"true\">,</mo><mspace width=\"1em\"></mspace><mn>5.81</mn><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow><mi>/</mi><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow></mrow></math>"],
            ['E₁ left and down, E₂ up, E₃ left and up:', 'الأول شمال وتحت، والتاني لفوق، والتالت شمال وفوق:', "<span class=\"mw\"><math><msub><mi>E</mi><mi>x</mi></msub></math> <math><mrow><mrow></mrow><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>8.46</mn><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.243</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>−</mo><mn>5.81</mn><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.371</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math></span>", "<math><mrow><msub><mi>E</mi><mi>x</mi></msub><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>4.21</mn></mrow></math>", "<span class=\"mw\"><math><msub><mi>E</mi><mi>y</mi></msub></math> <math><mrow><mrow></mrow><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>8.46</mn><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.970</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>+</mo><mn>11.24</mn></mrow></math> <math><mrow><mrow></mrow><mo>+</mo><mn>5.81</mn><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.928</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math></span>", "<math><mrow><msub><mi>E</mi><mi>y</mi></msub><mo>=</mo><mn>8.43</mn></mrow></math>"],
            ['Size and angle:', 'المقدار والزاوية:', "<math><mrow><mi>E</mi><mo>=</mo><msqrt><mrow><msup><mn>4.21</mn><mn>2</mn></msup><mo>+</mo><msup><mn>8.43</mn><mn>2</mn></msup></mrow></msqrt><mo>=</mo><mn>9.42</mn><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow><mi>/</mi><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow></mrow></math>", "<span class=\"mw\"><math><mi>θ</mi></math> <math><mrow><mrow></mrow><mo>=</mo><msup><mi>tan</mi><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>1</mn></mrow></msup><mo>⁡</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>8.43</mn><mi>/</mi><mn>4.21</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><msup><mn>63.4</mn><mo>∘</mo></msup></mrow></math></span>"])}
          <${Grow} />
          <${Hand} red=${true}>${t('63.4° above the negative x axis!', 'الزاوية فوق محور x السالب!')}</${Hand}>`),

        page(html`
          <${Dumb} qa=${A ? [
            ['لو مفيش شحنة اختبار، فيه مجال؟', 'أيوه. المجال خاصية <b>للمصدر</b>، وشحنة الاختبار كاشف بس.'],
            ['أحط إشارة الشحنة في القانون؟', 'لا. المقدار من غير إشارة، والإشارة تستخدمها <b>مرة واحدة</b> وإنت بترسم السهم.'],
            ['أعرف منين المجال صفر جوه ولا بره؟', 'نفس الإشارة: بينهم. مختلفين: بره ناحية الأصغر ‡.'],
            ['ليه مجال الـ dipole بيقل أسرع؟', 'لأن الشحنتين تقريبًا بيلغوا بعض من بعيد ‡.'],
            ['كتلة مين أحط في العجلة؟', 'كتلة الجسيم اللي <b>بيتحرك</b>: بروتون يبقى كتلة البروتون.']
          ] : [
            ['No test charge: is there still a field?', 'Yes. The field is a property of its <b>source</b>. The test charge only detects it.'],
            ['Do I put the minus sign in the formula?', 'No. Find the size without it, and use the sign <b>once</b>, to draw the arrow.'],
            ['Is the zero point inside or outside?', 'Same signs: between the charges. Opposite signs: outside, by the smaller one ‡.'],
            ['Why does a dipole\'s field fall faster?', 'From far away the two charges nearly cancel ‡.'],
            ['Which mass goes into a = qE/m?', 'The mass of the particle that <b>moves</b>. For a proton, the proton\'s.']
          ]} />`),

        page(html`
          <${Bullets} items=${A ? [
            'المجال هو القوة على شحنة اختبار <b>موجبة</b> مقسومة عليها: <span class="ltr">E = F / q₀   (N/C)</span>', 'القوة <bdi dir="ltr">F = qE</bdi>: مع المجال للموجبة، وعكسه للسالبة.', 'شحنة نقطية: <span class="ltr">E = k|q| / r²</span>', 'الاتجاه: <b>لبره من الموجب ولجوه للسالب</b>.', 'أكتر من شحنة: اجمع أسهم، مش أرقام.', 'المجال صفر: نفس الإشارة بينهم، ومختلفين بره ناحية الأصغر ‡.', 'الـ dipole من بعيد: <span class="ltr">E = k · 2qa / y³</span>', 'المجال <b>مماس</b> للخط، والخطوط القريبة معناها مجال قوي.', 'عدد الخطوط مع مقدار الشحنة: <bdi dir="ltr">6/18 = 1/3</bdi>.', 'العجلة <bdi dir="ltr">a = qE/m</bdi>، بكتلة الجسيم الصح.'
          ] : [
            'E is the force on a <b>positive</b> test charge divided by that charge: E = F/q₀, in N/C.', 'F = qE: along E for +q, opposite for −q.', 'Point charge: E = k|q|/r².', 'Direction: <b>out of +, into −</b>.', 'Several charges: add arrows, not numbers.', 'Zero field: same signs, between them; opposite signs, outside by the smaller ‡.', 'Dipole, far away: E = k·2qa/y³.', 'E is <b>tangent</b> to the line. Lines close together: strong field.', 'The number of lines follows the charge: 6/18 = 1/3.', 'a = qE/m, with the right mass.'
          ]} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('You can see it now', 'بقيت شايفه')}</${H1}>
            <${P}>${t('Next: count the lines that pass through a surface. That is electric flux, in Lecture 3.', 'الجاي: نعدّ الخطوط اللي بتعدّي من سطح. ده الـ electric flux في المحاضرة 3.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [2], t: Date.now() } }}>${t('Take the Lecture 2 quiz', 'حل كويز المحاضرة 2')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 2, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 2, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
