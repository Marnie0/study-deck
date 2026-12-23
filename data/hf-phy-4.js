// Head First chapter for Physics Lecture 4 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Capacitors: what they are, how a battery charges them, C = Q/ΔV, the parallel-plate capacitor, isolated or on a battery, circuit symbols, parallel and series, Examples 3.1 to 3.7,
// the six-capacitor network, charges in a network, Sheet 3 and the book sheet solved, and the doctors' questions. Everything comes from the lecture's notes; what is marked "ours" is ours.
(function () {
  const H = window.HF; H.chapters.phy = H.chapters.phy || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';
  const TT = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;

  if (!document.getElementById('hf-css-phy4')) {
    const s = document.createElement('style'); s.id = 'hf-css-phy4';
    s.textContent = `
.hfb .hf-phy4-m{ display:grid; gap:7px; justify-items:center; padding:7px 6px; background:var(--hf-grey); border-radius:7px; font-size:16px; line-height:1.35; color:var(--ink); direction:ltr; text-align:center; }
.hfb .hf-phy4-m > div{ max-width:100%; }
.hfb .hf-phy4-s{ display:grid; gap:6px; margin:0; padding:0; list-style:none; counter-reset:p4; }
.hfb .hf-phy4-s li{ position:relative; padding-left:27px; counter-increment:p4; font-size:14px; line-height:1.34; color:var(--ink); }
.hfb .hf-phy4-s li::before{ content:counter(p4); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-phy4-s li{ padding-left:0; padding-right:27px; line-height:1.55; } .hf-ar .hf-phy4-s li::before{ left:auto; right:0; top:2px; }
.hfb .hf-phy4-s .hf-phy4-l{ display:block; direction:ltr; text-align:left; font-size:15.5px; line-height:1.35; margin-top:3px; }
.hfb .hf-phy4-svg{ direction:ltr; display:block; width:100%; height:auto; }
.hfb .hf-phy4-svg text{ font:500 15px var(--body); fill:var(--ink); } .hfb .hf-phy4-svg text.m{ text-anchor:middle; } .hfb .hf-phy4-svg text.k{ fill:var(--hf-k); font-weight:700; } .hfb .hf-phy4-svg text.r{ fill:var(--hf-red); font-weight:700; } .hfb .hf-phy4-svg text.i{ font-style:italic; }
.hfb .hf-phy4-w{ fill:none; stroke:var(--ink); stroke-width:1.8; stroke-linejoin:round; }
.hfb .hf-phy4-z{ fill:none; stroke:var(--hf-k); stroke-width:3.4; }
.hfb .hf-phy4-g{ fill:var(--paper); }
.hfb .hf-phy4-f{ fill:none; stroke:var(--hf-k); stroke-width:6; stroke-linecap:round; stroke-dasharray:0 16; animation:hf-phy4-run 1s linear infinite; }
@keyframes hf-phy4-run{ from{ stroke-dashoffset:16; } to{ stroke-dashoffset:0; } }
.hfb .hf-phy4-a{ fill:none; stroke:var(--hf-k); stroke-width:2.6; stroke-linecap:round; stroke-linejoin:round; }
@media (prefers-reduced-motion: reduce){ .hfb .hf-phy4-f{ animation:none; } }
.hfb .hf-phy4-d .hf-mcq .q{ font-size:13.5px; line-height:1.24; }
.hfb .hf-phy4-o .hf-opts{ grid-template-columns:1fr 1fr; }
.hfb .hf-phy4-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-phy4-tb > span{ padding:5px 7px; font-size:13.5px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; }
.hfb .hf-phy4-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); border-top:0; }
.hfb .hf-phy4-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-phy4-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-phy4-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:8px; background:var(--paper); }
.hfb .hf-phy4-tabs{ display:flex; gap:4px; }
.hfb .hf-phy4-tabs button{ flex:1 1 0; min-width:0; font:800 13.5px/1 var(--body); min-height:32px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-phy4-tabs button.ok{ border-color:var(--ok); color:var(--ok); } .hfb .hf-phy4-tabs button.no{ border-color:var(--hf-red); color:var(--hf-red); }
.hfb .hf-phy4-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-phy4-scn{ margin:0; min-height:62px; font:600 14.5px/1.38 var(--body); color:var(--ink); padding:7px 10px; background:var(--hf-grey); border-left:4px solid var(--hf-k); }
.hf-ar .hf-phy4-scn{ border-left:0; border-right:4px solid var(--hf-k); font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-phy4-pick{ display:grid; gap:5px; }
.hfb .hf-phy4-pick button{ font:600 15px/1.2 var(--body); min-height:38px; padding:4px 10px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:center; }
.hfb .hf-phy4-pick button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); background:color-mix(in srgb, var(--ok) 12%, var(--paper)); }
.hfb .hf-phy4-pick button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-phy4-fb{ margin:0; font-size:14px; line-height:1.4; color:var(--ink); min-height:58px; } .hf-ar .hf-phy4-fb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
`;
    document.head.appendChild(s);
  }

  /* circuit symbols, as in the book's figures: the long thin plate of a battery is + ; the moving dots are positive charge */
  const Cp = (x, y, v) => html`<g transform=${`translate(${x} ${y})${v ? ' rotate(90)' : ''}`}><rect x="-4" y="-5" width="8" height="10" className="hf-phy4-g" /><path d="M-4.6 -12V12M4.6 -12V12" className="hf-phy4-z" /></g>`;
  const Bat = (x, y, plus) => html`<g transform=${`translate(${x} ${y}) rotate(${{ r: 0, d: 90, l: 180, u: 270 }[plus]})`}><rect x="-4" y="-4" width="8" height="8" className="hf-phy4-g" /><path d="M4 -13V13" stroke="var(--hf-red)" strokeWidth="1.8" /><path d="M-4 -7V7" stroke="var(--hf-red)" strokeWidth="4.6" /></g>`;
  const Dot = (x, y) => html`<circle cx=${x} cy=${y} r="3.6" fill="var(--ink)" />`;
  const Arw = (x, y, d) => html`<path d="M-11 0H11M5 -5L11 0L5 5" className="hf-phy4-a" transform=${`translate(${x} ${y}) rotate(${{ r: 0, d: 90, l: 180, u: 270 }[d]})`} />`;
  const tx = (x, y, s, c) => html`<text x=${x} y=${y} className=${c || ''}>${s}</text>`;
  const Wire = d => html`<path d=${d} className="hf-phy4-w" />`;
  const Flow = (d, amps, k = 20) => html`<path d=${d} className="hf-phy4-f" style=${{ animationDuration: (16 / (k * amps)).toFixed(2) + 's' }} />`;
  const Svg = ({ h, label, children }) => html`<svg className="hf-phy4-svg hf-in" viewBox=${`0 0 328 ${h}`} role="img" aria-label=${label}>${children}</svg>`;

  // one situation at a time, pick the right rule. items: { a, en, ar, w, wa }
  function Pick({ id, opts, items, ask }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id + ':k', 0), [pick, setPick] = H.K.useSlot(id, {});
    const s = items[k], p = pick[k], right = items.filter((x, j) => pick[j] === x.a).length;
    return html`<div className="hf-phy4-game hf-in">
      <div className="hf-phy4-tabs" dir="ltr" role="group" aria-label="Situations">${items.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${pick[j] == null ? '' : pick[j] === x.a ? 'ok' : 'no'} onClick=${() => setK(j)} aria-label=${'Situation ' + (j + 1)}>${j + 1}</button>`)}</div>
      <p className="hf-phy4-scn">${TT(ar ? s.ar : s.en)}</p>
      <div className="hf-phy4-pick" dir="ltr">${opts.map((f, j) => html`<button key=${j} className=${p == null ? '' : j === s.a ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p == null && setPick(Object.assign({}, pick, { [k]: j }))}>${TT(f)}</button>`)}</div>
      <p className="hf-phy4-fb">${p == null ? TT(ask[ar ? 1 : 0]) : TT(ar ? (p === s.a ? 'صح! ' : 'مش دي. الإجابة اللي بالأخضر: ') + s.wa : (p === s.a ? 'Right: ' : 'Not that one. The green one: ') + s.w)}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setK((k + 1) % items.length)}>${ar ? 'اللي بعده' : 'Next one'}</button>
        <button className="hf-btn" onClick=${() => { const n = {}; items.forEach((x, j) => { n[j] = x.a; }); setPick(n); }}>${ar ? 'ورّيني الحل' : 'Show answers'}</button>
        ${Object.keys(pick).length > 0 && html`<span className="hf-score"><bdi dir="ltr">${right} / ${items.length}</bdi></span>`}</div></div>`;
  }
  // one situation at a time: which quantity keeps its value?
  const KEEP = ['Q', 'ΔV', 'C'];
  const WHAT = [
    { a: 0, en: 'A charged capacitor is <b>disconnected</b> from the battery. Then its plate area is doubled.', ar: 'مكثف مشحون <b>فصلناه</b> عن البطارية، وبعدها ضاعفنا مساحة لوحيه.', w: 'Isolated plates keep their charge. C doubles and ΔV is halved.', wa: 'المعزول شحنته محبوسة. السعة اتضاعفت والجهد بقى النص.' },
    { a: 1, en: 'The capacitor <b>stays on the battery</b>. Then the separation is doubled ‡.', ar: 'المكثف <b>لسه على البطارية</b>، وضاعفنا المسافة ‡.', w: 'The battery holds ΔV. C is halved, so Q is halved too.', wa: 'البطارية ماسكة الجهد. السعة بقت النص، فالشحنة كمان النص.' },
    { a: 2, en: 'The same plates get <b>twice the charge</b>.', ar: 'نفس اللوحين أخدوا <b>ضعف الشحنة</b>.', w: 'C depends only on A, d and the material. ΔV and E are doubled.', wa: 'السعة بتعتمد على المساحة والمسافة والمادة بس. الجهد والمجال اتضاعفوا.' },
    { a: 0, en: 'Two different capacitors in <b>series</b>. What is the same on both?', ar: 'مكثفين مختلفين <b>series</b>. إيه اللي واحد على الاتنين؟', w: 'One path: Q is the same, and the voltages add.', wa: 'طريق واحد: الشحنة واحدة، والجهود بتتجمع.' },
    { a: 1, en: 'Two different capacitors in <b>parallel</b>. What is the same on both?', ar: 'مكثفين مختلفين <b>parallel</b>. إيه اللي واحد على الاتنين؟', w: 'Both touch the same two points: ΔV is the same, and the charges add.', wa: 'الاتنين على نفس النقطتين: الجهد واحد، والشحنات بتتجمع.' }
  ];

  H.chapters.phy[4] = {
    title: 'Capacitors', kicker: 'Chapter 4', run: 'capacitors',
    ar: { title: 'المكثفات (Capacitors)', kicker: 'الفصل 4', run: 'المكثفات' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 4), arL = (window.AR && window.AR.phy && window.AR.phy.lectures && window.AR.phy.lectures[4]) || {}, arQ = arL.quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      const LONG = ['b-35', 'b-39', 'bk-11', 'e-2q', 'e-incr', 'p-most']; // choices too long for two columns
      // the doctors' questions (with src) and our practice questions (without)
      const ask = (id, re, src) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<div className=${LONG.includes(id) ? '' : 'hf-phy4-o'}><${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} /></div>`; };
      const mq = (id, re) => ask(id, re, true), pq = (id, re) => ask(id, re, false);
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const M = (...l) => html`<div className="hf-phy4-m hf-in">${l.map((x, i) => html`<div key=${i}>${TT(x)}</div>`)}</div>`;
      // solved steps: [english, arabic, ...lines of maths]
      const Sol = (...steps) => html`<ol className="hf-phy4-s hf-in">${steps.map(([en, ar, ...m], i) => html`<li key=${i}>${X(en, ar)}${m.map((x, j) => html`<span key=${j} className="hf-phy4-l">${TT(x)}</span>`)}</li>`)}</ol>`;
      const TB = (cols, rows) => html`<div className="hf-phy4-tb hf-in" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const two = (head, a, b, sec, title) => page(html`<${H2}>${head}</${H2}><${Box} kind="exam" title=${title}>${a}<${Gap} h=${10} />${b}</${Box}>`, sec);
      const three = (a, b, c, sec) => page(html`<div className="hf-phy4-d"><${Box} kind="exam">${a}<${Gap} h=${6} />${b}${c && html`<${Gap} h=${6} />`}${c}</${Box}></div>`, sec);
      const prac = t('Practice questions', 'أسئلة تدريب');
      const lecEx = t('From the lecture and the sheets', 'من المحاضرة والشيتات');
      const fig = (name, en, ar, sec) => page(html`<${Fig} name=${name} head=${t(en, ar)} />`, sec);
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('Your camera needs a flash. The battery is slow, but the flash must come out in an instant. Where can the charge wait?', 'الكاميرا محتاجة فلاش. البطارية بطيئة، بس الفلاش لازم يطلع في لحظة. الشحنة تستنى فين؟')}</${Box}>
          <${P} small=${true}>${X('On two plates that never touch. That is a <b>capacitor</b>.', 'على لوحين عمرهم ما بيلمسوا بعض. ده هو <b>المكثف</b>.')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('A correction or a sure fact that the slides do not print.', 'علامة لتصحيح، أو معلومة أكيدة مش مكتوبة في السلايدز.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('The network problem at the end is worth 6 or 10 marks.', html`مسألة الدايرة اللي في الآخر عليها 6 أو 10 درجات.`)}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">4</span><span className="t">${A ? html`الفصل الرابع<br/>المكثفات` : html`Chapter four<br/>Capacitors`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('A Parking Lot for Charge', 'جراج للشحنات')}</${H1}></div>
          <${Talk} who="elec">${X('The battery pushed us onto this plate, and there is a gap in front of us. Now what?', 'البطارية زقّتنا على اللوح ده، وقدامنا فراغ. نعمل إيه؟')}</${Talk}>
          <${Talk} who="prot" flip=${true}>${X('You wait. I am on the other plate, pulling you, and you cannot cross.', 'استنوا. أنا على اللوح التاني بشدّكم، وإنتم مش عارفين تعدّوا.')}</${Talk}>
          <${P}>${X('In this chapter: what <b>capacitance</b> is, what changes it, capacitors in <b>parallel</b> and in <b>series</b>, and how to find the charge on every capacitor of a network.', 'في الفصل ده: يعني إيه <b>سعة</b>، وإيه اللي بيغيّرها، والتوصيل <b>parallel</b> و <b>series</b>، وإزاي تجيب شحنة كل مكثف في الدايرة.')}</${P}>`, t('What is a capacitor?', 'يعني إيه مكثف؟')),

        page(html`
          <${H1}>${t('Two plates and a gap', 'لوحين وبينهم عازل')}</${H1}>
          <${Def}>${X('A <b>capacitor</b> consists of <b>two conducting plates separated by an insulator (or dielectric)</b>. It is a device that <b>stores electric charge</b>.', 'المكثف <b>لوحين موصلين بينهم عازل</b>، ووظيفته <b>يخزن شحنة كهربية</b>.<span class="ltr">"two conducting plates separated by an insulator (or dielectric)"</span>')}</${Def}>
          <${Svg} h=${124} label="Two parallel plates, plus Q on the left one and minus Q on the right one, with the field pointing from plus to minus">
            ${Wire('M30 58H128M200 58H298')}<rect x="134" y="14" width="60" height="88" fill="var(--hf-grey)" /><rect x="127" y="12" width="7" height="92" fill="var(--ink)" /><rect x="194" y="12" width="7" height="92" fill="var(--ink)" />
            ${[30, 58, 86].map(y => html`<g key=${y}>${Arw(164, y, 'r')}</g>`)}${tx(92, 38, '+Q', 'm r')}${tx(236, 38, '−Q', 'm k')}${tx(164, 120, 'dielectric', 'm')}</${Svg}>
          ${S('The two charges are <b>equal in magnitude and opposite in sign</b>. "The capacitor has a charge Q" means +Q on one plate and −Q on the other.', 'الشحنتين <b>متساويتين في المقدار ومختلفتين في الإشارة</b>. لما نقول "شحنة المكثف Q" يبقى على لوح <bdi dir="ltr">+Q</bdi> وعلى التاني <bdi dir="ltr">−Q</bdi>.')}
          ${S('Figure 3.1 of the book: the two conductors can have <b>any shape</b>. The field lines go from the positive one to the negative one.', 'شكل 3.1 في الكتاب: الموصلين ممكن يبقوا <b>بأي شكل</b>. وخطوط المجال من الموجب للسالب.')}`),

        page(html`
          <${H2}>${t('What is it made of, and what for?', 'معمول من إيه، وبيستخدم في إيه؟')}</${H2}>
          ${TB('88px 1fr', A ? [['الجزء', 'ممكن يبقى'], ['اللوحين', 'الـ aluminum foil'], ['العازل', 'هوا أو ceramic أو ورق أو mica']] : [['Part', 'May be'], ['Plates', 'aluminum foil'], ['Dielectric', 'air, ceramic, paper or mica']])}
          <${P} small=${true}>${X('<b>Uses</b> (the book\'s list):', '<b>الاستخدامات</b> (قايمة الكتاب):')}</${P}>
          <${UL} items=${A ? ['ظبط <b>التردد</b> في أجهزة الراديو.', 'فلاتر في الـ <b>power supplies</b>.', 'منع <b>الشرارة</b> في نظام إشعال العربية.', '<b>تخزين الطاقة</b> في وحدات الفلاش.'] : ['to <b>tune the frequency</b> of radio receivers', 'as <b>filters</b> in power supplies', 'to <b>eliminate sparking</b> in automobile ignition systems', 'as <b>energy-storing</b> devices in electronic flash units']} />
          <${Grow} />
          <${Hand}>${t('Capacitance depends on the geometry and on the material between the conductors.', 'السعة بتعتمد على الشكل والأبعاد، وعلى المادة اللي بين الموصلين.')}</${Hand}>`),

        fig('ph-cap-charge', 'A battery fills the plates', 'البطارية بتملا اللوحين', t('Charging', 'الشحن')),

        page(html`
          <${H2}>${t('Why do the electrons stop?', 'الـ electrons بتقف ليه؟')}</${H2}>
          <${Talk} who="elec">${X('A field in the wire was pushing me. Suddenly nothing pushes.', 'كان فيه مجال في السلك بيزقّني. فجأة مفيش حاجة بتزقّ.')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('Because the plate, the wire and the terminal are all at the <b>same potential</b>. No potential difference, no field, no movement.', 'لأن اللوح والسلك والطرف بقوا على <b>نفس الجهد</b>. مفيش فرق جهد، يبقى مفيش مجال، يبقى مفيش حركة.')}</${Talk}>
          ${S('The other plate does the opposite: electrons move <b>from</b> the plate to the wire, so it is left <b>positive</b>.', 'اللوح التاني بالعكس: الـ electrons بتخرج <b>من</b> اللوح للسلك، فبيفضل <b>موجب</b>.')}
          <${Grow} />
          <${Box} kind="bullets" title=${t('The final state', 'الوضع النهائي')}>${S('The potential difference across the capacitor plates is <b>the same as that between the terminals of the battery</b>. (Page 57 of the book prints the lines of this sentence in a mixed order ‡.)', 'فرق الجهد بين اللوحين <b>هو نفسه فرق الجهد بين طرفين البطارية</b>. (صفحة 57 في الكتاب سطور الجملة دي فيها ملخبطة ‡)')}</${Box}>`),

        page(html`
          <${H1}>${t('Capacitance', 'السعة')}</${H1}>
          ${S('The charge stored is <b>directly proportional to the applied voltage</b>. The constant is the capacitance:', 'الشحنة المتخزنة <b>بتتناسب طرديًا مع الجهد</b>، والثابت هو السعة:')}
          ${M("<math><mrow><mi>q</mi><mo>=</mo><mi>C</mi><mi>v</mi></mrow></math>", "<math><mrow><mi>C</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mi>Q</mi><mrow><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><mi>V</mi></mrow></mfrac></mstyle></mrow></math>")}
          <${Def}>${X('<b>Capacitance</b> is the <b>ratio of the charge on one plate of a capacitor to the voltage difference between the two plates</b>, measured in farads (F).', 'السعة هي <b>نسبة شحنة لوح واحد لفرق الجهد بين اللوحين</b>، ووحدتها farad.<span class="ltr">"the ratio of the charge on one plate of a capacitor to the voltage difference between the two plates"</span>')}</${Def}>
          ${S('It measures the ability to store charge: how much charge <b>per unit of potential difference</b>. We use magnitudes, so it is <b>always positive</b>.', 'هي مقياس لقدرة المكثف على التخزين: كام شحنة <b>لكل وحدة جهد</b>. وبنستخدم المقادير، فهي <b>دايمًا موجبة</b>.')}
          <${Grow} />
          <${Hand} red=${true}>${t('Q doubles? ΔV doubles too. C stays.', 'الشحنة اتضاعفت؟ الجهد كمان. والسعة ثابتة.')}</${Hand}>`, t('Capacitance', 'السعة')),

        fig('ph-cap-ratio', 'More volts, more charge, same C', 'جهد أكتر، شحنة أكتر، ونفس السعة'),

        page(html`
          <${H2}>${t('The farad is huge', 'الـ farad وحدة ضخمة')}</${H2}>
          ${M("<math><mrow><mn>1</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">F</mi><mspace></mspace></mrow><mo>=</mo><mn>1</mn><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow><mi>/</mi><mrow><mi mathvariant=\"normal\">V</mi><mspace></mspace></mrow></mrow></mrow></math>", "<math><mrow><mn>1</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">V</mi><mspace></mspace></mrow><mo>=</mo><mn>1</mn><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">J</mi><mspace></mspace></mrow><mi>/</mi><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow><mtext> </mtext><mo stretchy=\"false\">⇒</mo><mtext> </mtext><mn>1</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">F</mi><mspace></mspace></mrow><mo>=</mo><mn>1</mn><mtext> </mtext><mrow><msup><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow><mn class=\"tml-med-pad\">2</mn></msup><mi>/</mi><mrow><mi mathvariant=\"normal\">J</mi><mspace></mspace></mrow></mrow></mrow></math>")}
          ${S('So real capacitors are labelled in smaller units:', 'عشان كده المكثفات الحقيقية بوحدات أصغر:')}
          ${TB('1fr 1fr 1fr', [[t('Prefix', 'الاسم'), t('Symbol', 'الرمز'), t('In farads', 'بالـ farad')], ['micro', '<bdi dir="ltr">1 µF</bdi>', '<bdi dir="ltr">10<sup>−6</sup> F</bdi>'], ['nano', '<bdi dir="ltr">1 nF</bdi>', '<bdi dir="ltr">10<sup>−9</sup> F</bdi>'], ['pico', '<bdi dir="ltr">1 pF</bdi>', '<bdi dir="ltr">10<sup>−12</sup> F</bdi>']])}
          ${S('One law, three uses:', 'قانون واحد بتلات أشكال:')}
          ${M("<math><mrow><mi>Q</mi><mo>=</mo><mi>C</mi><mspace width=\"0.1667em\"></mspace><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><mi>V</mi></mrow></math>", "<math><mrow><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><mi>V</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mi>Q</mi><mi>C</mi></mfrac></mstyle></mrow></math>")}
          <${Grow} />
          <${Hand}>${t('Handy: µF times volts gives µC directly.', html`للسرعة: الـ <bdi dir="ltr">µF</bdi> في الـ volt بتدّي <bdi dir="ltr">µC</bdi> على طول.`)}</${Hand}>`),

        page(html`<div className="hf-phy4-d"><${H2}>${t('First questions of the bank', 'أول أسئلة في البنك')}</${H2}><${Box} kind="exam" title=${lecEx}>${mq('b-31', /actual charges/)}<${Gap} h=${8} />${mq('b-1', /units of capacitance/)}</${Box}></div>`),
        three(mq('b-30', /^A farad is the same/), mq('e-cv', /equivalent unit of Farad/), mq('e-ratio', /^Capacitance is the ratio/)),
        three(mq('e-1mc', /magnitude 1mC/), mq('e-1f', /charge a 1F/), mq('e-2f', /charge a 2-F/)),

        page(html`
          <${H2}>${t('Sheet 3, Q1 and Q2', 'شيت 3: س1 و س2')}</${H2}>
          <${P} small=${true}>${X('<b>Q1.</b> A 4.00 µF capacitor on a 12.0 V battery, then on a 1.50 V battery. The charge?', '<b>س1.</b> مكثف <bdi dir="ltr">4.00 µF</bdi> على بطارية <bdi dir="ltr">12.0 V</bdi>، وبعدها على <bdi dir="ltr">1.50 V</bdi>. الشحنة كام؟')}</${P}>
          ${M("<span class=\"mw\"><math><mi>Q</mi></math> <math><mrow><mrow></mrow><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>4.00</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>6</mn></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>12.0</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>48.0</mn><mspace width=\"0.1667em\"></mspace><mi>μ</mi><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow></math></span>", "<span class=\"mw\"><math><mi>Q</mi></math> <math><mrow><mrow></mrow><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>4.00</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>6</mn></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1.50</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>6.00</mn><mspace width=\"0.1667em\"></mspace><mi>μ</mi><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow></math></span>")}
          ${S('In the first case: +48.0 µC on one plate and −48.0 µC on the other.', 'في الحالة الأولى: على لوح <bdi dir="ltr">+48.0 µC</bdi> وعلى التاني <bdi dir="ltr">−48.0 µC</bdi>.')}
          <${P} small=${true}>${X('<b>Q2.</b> Conductors with +10.0 µC and −10.0 µC have 10.0 V between them. (a) C? (b) ΔV with ±100 µC?', '<b>س2.</b> موصلين عليهم <bdi dir="ltr">±10.0 µC</bdi> وبينهم <bdi dir="ltr">10.0 V</bdi>. هات السعة، وبعدين الجهد لو الشحنة بقت <bdi dir="ltr">±100 µC</bdi>.')}</${P}>
          ${M("<math><mrow><mi>C</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>10.0</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>6</mn></mrow></msup></mrow><mn>10.0</mn></mfrac></mstyle><mo>=</mo><mn>1.00</mn><mspace width=\"0.1667em\"></mspace><mi>μ</mi><mrow><mi mathvariant=\"normal\">F</mi><mspace></mspace></mrow></mrow></math>", "<span class=\"mw\"><math><mrow><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><mi>V</mi></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>100</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>6</mn></mrow></msup></mrow><mrow><mn>1.00</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>6</mn></mrow></msup></mrow></mfrac></mstyle></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>100</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">V</mi><mspace></mspace></mrow></mrow></math></span>")}
          <${Grow} />
          <${Hand} red=${true}>${t('Put 10.0 µC in the law, not 20.0: one plate only.', html`عوّض بـ <bdi dir="ltr">10.0 µC</bdi> مش 20: لوح واحد بس.`)}</${Hand}>`),

        page(html`<${H2}>${t('C did not move', 'السعة ما اتحركتش')}</${H2}><${Box} kind="exam" title=${t('Sheet 3', 'شيت 3')}>${mq('s-2b', /net charges of/)}</${Box}>`),
        page(html`<${Box} kind="exam" title=${prac}>${pq('p-36', /holds 36\.0/)}</${Box}>`),

        page(html`
          <${H1}>${t('The parallel-plate capacitor', 'المكثف متوازي اللوحين')}</${H1}>
          ${S('Figure 3.2: two parallel plates, each of area A, a distance d apart, joined to a battery. Four steps to its capacitance:', 'شكل 3.2: لوحين متوازيين، مساحة كل واحد A والمسافة d، ومتوصلين ببطارية. أربع خطوات للسعة:')}
          ${Sol(['Charge density on the plates:', 'كثافة الشحنة على اللوح:', "<math><mrow><mi>σ</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mi>Q</mi><mi>A</mi></mfrac></mstyle></mrow></math>"], ['We assume the field is <b>uniform between the plates and zero elsewhere</b>:', 'بنفترض إن المجال <b>منتظم بين اللوحين وصفر في أي مكان تاني</b>:', "<math><mrow><mi>E</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mi>σ</mi><msub><mi>ε</mi><mn>0</mn></msub></mfrac></mstyle><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mi>Q</mi><mrow><msub><mi>ε</mi><mn>0</mn></msub><mi>A</mi></mrow></mfrac></mstyle></mrow></math>"], ['A uniform field, so:', 'المجال منتظم، يبقى:', "<math><mrow><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><mi>V</mi><mo>=</mo><mi>E</mi><mi>d</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mi>Q</mi><mi>d</mi></mrow><mrow><msub><mi>ε</mi><mn>0</mn></msub><mi>A</mi></mrow></mfrac></mstyle></mrow></math>"], ['Put it in the definition. Q cancels:', 'عوّض في التعريف، والـ Q بتروح:', "<math><mrow><mi>C</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mi>Q</mi><mrow><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><mi>V</mi></mrow></mfrac></mstyle><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><msub><mi>ε</mi><mn>0</mn></msub><mi>A</mi></mrow><mi>d</mi></mfrac></mstyle></mrow></math>"])}
          <${Grow} />
          <${Hand}>${t('No Q in the answer: C does not depend on the charge.', 'مفيش Q في الناتج: السعة مش بتعتمد على الشحنة.')}</${Hand}>`, t('Parallel plates', 'اللوحين المتوازيين')),

        page(html`
          <${H2}>${t('Read the formula', 'اقرا القانون')}</${H2}>
          ${M("<math><mrow><mi>C</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><msub><mi>ε</mi><mn>0</mn></msub><mi>A</mi></mrow><mi>d</mi></mfrac></mstyle></mrow></math>", "<math><mrow><mi>C</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mi>ε</mi><mi>A</mi></mrow><mi>d</mi></mfrac></mstyle></mrow></math>")}
          ${S('In words: C is <b>proportional to the area</b> of the plates and <b>inversely proportional to the plate separation</b>.', 'بالكلام: السعة <b>طردية مع مساحة اللوحين</b>، و <b>عكسية مع المسافة بينهم</b>.')}
          ${S('Air: ε₀. Another dielectric: its own <b>permittivity</b> ε.', 'الهوا ε₀. وأي dielectric تاني ليه <b>permittivity</b> ε.')}
          ${M("<math><mrow><msub><mi>ε</mi><mn>0</mn></msub><mo>=</mo><mn>8.85</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>12</mn></mrow></msup><mtext> </mtext><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><msup><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow><mn class=\"tml-med-pad\">2</mn></msup><mrow><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow><mo>⋅</mo><msup><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow><mn>2</mn></msup></mrow></mfrac></mstyle></mrow></math>")}
          <${Grow} />
          <${Box} kind="watch">${S('The slide, the book, the sheet and the bank print this unit as "C² N/m²". It is a misprint: the newton belongs <b>below</b> ‡.', 'السلايد والكتاب والشيت والبنك كاتبين الوحدة <bdi dir="ltr">C² N/m²</bdi>. دي غلطة طباعة: الـ N مكانها <b>تحت</b> ‡.')}</${Box}>`),

        page(html`
          <${H2}>${t('Example 3.1', 'مثال 3.1')}</${H2}>
          ${S('Air between the plates, A = 2 × 10<sup>−4</sup> m², d = 1 mm. Find the capacitance.', 'بين اللوحين هوا، والمطلوب السعة: <span class="ltr">A = 2 × 10<sup>−4</sup> m²,  d = 1 mm</span>')}
          ${Sol(['Millimeters to meters:', 'حوّل المليمتر لمتر:', "<math><mrow><mi>d</mi><mo>=</mo><mn>1</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>3</mn></mrow></msup><mtext> </mtext><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow></mrow></math>"], ['Substitute:', 'عوّض:', "<span class=\"mw\"><math><mi>C</mi></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>8.85</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>12</mn></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>2</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>4</mn></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow><mrow><mn>1</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>3</mn></mrow></msup></mrow></mfrac></mstyle></mrow></math></span>"], ['Result:', 'الناتج:', "<math><mrow><mi>C</mi><mo>=</mo><mn>1.77</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>12</mn></mrow></msup><mtext> </mtext><mrow><mi mathvariant=\"normal\">F</mi><mspace></mspace></mrow><mo>=</mo><mn>1.77</mn><mtext> </mtext><mpadded lspace=\"0\"><mi>pF</mi></mpadded></mrow></math>"])}
          <${Grow} />
          <${Box} kind="watch">${S('The slide, the book and bank Q36 print A = 2 × 10<sup>4</sup> m². That would give 1.77 × 10<sup>−4</sup> F. Their answer needs 10<sup>−4</sup> ‡. In the exam choose <b>1.77 × 10<sup>−12</sup> F</b>.', 'السلايد والكتاب والبنك س36 كاتبين المساحة <bdi dir="ltr">2 × 10<sup>4</sup> m²</bdi>، ودي تطلّع <bdi dir="ltr">1.77 × 10<sup>−4</sup> F</bdi>. إجابتهم محتاجة <bdi dir="ltr">10<sup>−4</sup></bdi> ‡. في الامتحان اختار <bdi dir="ltr">1.77 × 10<sup>−12</sup> F</bdi>.')}</${Box}>`),

        page(html`<${H2}>${t('The formula in the exam', 'القانون في الامتحان')}</${H2}><${Box} kind="exam">${mq('e-form', /plate area A and plate separation d/)}<${Gap} h=${8} />${mq('e-area', /is proportional to the plate area/)}</${Box}>`),
        page(html`<${H2}>${t('Example 3.1, as a question', 'مثال 3.1 كسؤال')}</${H2}><${Box} kind="exam" title=${lecEx}>${mq('b-36', /with air between the plates/)}</${Box}>`),

        page(html`
          <${H2}>${t('Three things change C', 'تلات حاجات بيغيّروا السعة')}</${H2}>
          ${TB('1fr 1fr', A ? [['لو', 'السعة'], ['<b>المساحة</b> زادت', 'بتزيد'], ['<b>المسافة</b> قلّت', 'بتزيد'], ['الـ <b>permittivity</b> زادت', 'بتزيد']] : [['If you have', 'then C is'], ['a larger <b>surface area</b>', 'greater'], ['a smaller <b>spacing</b>', 'greater'], ['a higher <b>permittivity</b>', 'greater']])}
          ${S('The doubling questions:', 'أسئلة الضعف:')}
          ${TB('1fr 1fr', [[t('Doubled', 'اتضاعف'), t('New C', 'السعة الجديدة')], ['A', '2C'], ['d', 'C/2'], ['ε', '2C'], [t('A and d', 'الـ A والـ d مع بعض'), t('C, <b>unchanged</b>', '<b>زي ما هي</b>')]])}
          ${M("<math><mrow><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><msub><mi>ε</mi><mn>0</mn></msub><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>2</mn><mi>A</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow><mrow><mn>2</mn><mi>d</mi></mrow></mfrac></mstyle><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><msub><mi>ε</mi><mn>0</mn></msub><mi>A</mi></mrow><mi>d</mi></mfrac></mstyle></mrow></math>")}
          <${Grow} />
          <${Hand} red=${true}>${t('Q and ΔV are not on the list.', 'الشحنة والجهد مش في القايمة.')}</${Hand}>`, t('What changes C', 'إيه اللي بيغيّر السعة')),

        fig('ph-cap-plates', 'Pull, stretch and fill the gap', 'باعد، كبّر، واملا الفراغ'),

        three(mq('e-tA', /If the plate area of a parallel-plate capacitor is doubled, the/), mq('e-teps', /permittivity of the material/), mq('e-tdec', /increased by decreasing/)),
        page(html`<div className="hf-phy4-d"><${H2}>${t('What is C proportional to?', 'السعة طردية مع إيه؟')}</${H2}><${Box} kind="exam" title=${lecEx}>${mq('b-35', /^The capacitance of a parallel-plate capacitor is:/)}<${Gap} h=${8} />${mq('e-tboth', /doubled, the capacitance is unchanged/)}</${Box}></div>`),
        page(html`<${H2}>${t('Both doubled, or only one?', 'الاتنين ولا واحدة بس؟')}</${H2}><div className="hf-phy4-d"><${Box} kind="exam">${mq('e-both', /are doubled, the capacitance is:/)}<${Gap} h=${8} />${mq('e-incr', /can be increased by:/)}</${Box}></div>`),

        page(html`
          <${H2}>${t('More charge, same capacitor', 'شحنة أكتر، نفس المكثف')}</${H2}>
          ${S('Changing Q or ΔV <b>never</b> changes C. If the charge is doubled:', 'تغيير الشحنة أو الجهد <b>عمره</b> ما بيغيّر السعة. لو الشحنة اتضاعفت:')}
          ${M("<math><mrow><mi>E</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mi>Q</mi><mrow><msub><mi>ε</mi><mn>0</mn></msub><mi>A</mi></mrow></mfrac></mstyle><mtext> </mtext><mo stretchy=\"false\">→</mo><mtext> </mtext><mn>2</mn><mi>E</mi></mrow></math>", "<math><mrow><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><mi>V</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mi>Q</mi><mi>C</mi></mfrac></mstyle><mtext> </mtext><mo stretchy=\"false\">→</mo><mtext> </mtext><mn>2</mn><mspace width=\"0.1667em\"></mspace><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><mi>V</mi></mrow></math>")}
          <${Box} kind="exam">${mq('e-2q', /If the charge on a parallel-plate capacitor is doubled/)}</${Box}>`),

        fig('ph-cap-isolated', 'What is fixed: the charge or the voltage?', 'الثابت مين: الشحنة ولا الجهد؟'),

        page(html`
          <${H2}>${t('The whole story in one table', 'الحكاية كلها في جدول')}</${H2}>
          ${TB('1.9fr 1fr 1fr 1fr 1fr', [[t('Change', 'التغيير'), 'C', 'Q', 'ΔV', 'E'], ...[
            [t('Q doubled', 'الشحنة الضعف'), 'same', '×2', '×2', '×2'], [t('Isolated, 2A', 'معزول، 2A'), '×2', 'same', '÷2', '÷2'], [t('Isolated, 2d', 'معزول، 2d'), '÷2', 'same', '×2', 'same'], [t('Battery, 2A ‡', 'بطارية، 2A ‡'), '×2', '×2', 'same', 'same'], [t('Battery, 2d ‡', 'بطارية، 2d ‡'), '÷2', '÷2', 'same', '÷2']
          ].map(r => r.map((c, j) => j && c === 'same' ? t('same', 'ثابت') : j ? '<bdi dir="ltr">' + c + '</bdi>' : c))])}
          ${S('<b>Isolated</b> = no battery: the charge has nowhere to go, so <b>Q is fixed</b>. <b>Battery connected:</b> ΔV is fixed and Q = CΔV follows C.', 'كلمة <b>isolated</b> يعني مفيش بطارية: الشحنة ملهاش مكان تروحه، <b>فالـ Q ثابتة</b>. ولو <b>البطارية متوصلة</b>: الجهد ثابت والشحنة بتمشي مع السعة.')}
          <${Grow} />
          <${Hand} red=${true}>${t('Find the word "isolated" before you answer.', 'دوّر على كلمة isolated قبل ما تجاوب.')}</${Hand}>`),

        page(html`<${H2}>${t('Isolated, area doubled', 'معزول والمساحة الضعف')}</${H2}><${Box} kind="exam" title=${lecEx}>${mq('b-39', /plate area of an isolated/)}</${Box}>`),
        page(html`<${H2}>${t('Isolated, separation doubled', 'معزول والمسافة الضعف')}</${H2}><${Box} kind="exam" title=${lecEx}>${mq('bk-11', /plate separation of an isolated/)}</${Box}>`),

        page(html`
          <${H2}>${t('Which one stays?', 'مين اللي بيفضل ثابت؟')}</${H2}>
          <${Pick} id="keep" opts=${KEEP} items=${WHAT} ask=${['Tap the quantity that keeps its value, or is the same on both.', 'اختار الكمية اللي بتفضل ثابتة، أو اللي واحدة على الاتنين.']} />
          <${Grow} />
          <${Hand}>${t('The last two are a preview of what comes next.', 'آخر اتنين تمهيد للي جاي.')}</${Hand}>`),

        page(html`<${H2}>${t('Compare four changes', 'قارن أربع تغييرات')}</${H2}><${Box} kind="exam" title=${prac}>${pq('p-most', /greatest new capacitance/)}</${Box}>`),

        page(html`
          <${H2}>${t('Sheet 3, Q8: a memory chip', 'شيت 3 س8: شريحة ذاكرة')}</${H2}>
          ${S('Each tiny capacitor has C = 60.0 × 10<sup>−15</sup> F and A = 21.0 × 10<sup>−12</sup> m². Find d.', 'كل مكثف صغير فيها: <span class="ltr">C = 60.0 × 10<sup>−15</sup> F</span><span class="ltr">A = 21.0 × 10<sup>−12</sup> m²</span>هات المسافة d.')}
          ${Sol(['Turn the law around:', 'اقلب القانون:', "<math><mrow><mi>d</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><msub><mi>ε</mi><mn>0</mn></msub><mi>A</mi></mrow><mi>C</mi></mfrac></mstyle></mrow></math>"], ['Substitute:', 'عوّض:', "<span class=\"mw\"><math><mi>d</mi></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>8.85</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>12</mn></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>21.0</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>12</mn></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow><mrow><mn>60.0</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>15</mn></mrow></msup></mrow></mfrac></mstyle></mrow></math></span>"], ['Result:', 'الناتج:', "<math><mrow><mi>d</mi><mo>=</mo><mn>3.10</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>9</mn></mrow></msup><mtext> </mtext><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow><mo>=</mo><mn>3.10</mn><mtext> </mtext><mpadded lspace=\"0\"><mi>nm</mi></mpadded></mrow></math>"])}
          <${Box} kind="pencil">${S('Now you: 8.85 pF, air, d = 2.0 mm. What area? (ours)', 'دورك: <bdi dir="ltr">8.85 pF</bdi> وهوا و <bdi dir="ltr">d = 2.0 mm</bdi>. المساحة كام؟ (من عندنا)')}
            <${Reveal} id="area">${M("<math><mrow><mi>A</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mi>C</mi><mi>d</mi></mrow><msub><mi>ε</mi><mn>0</mn></msub></mfrac></mstyle><mo>=</mo><mn>2.0</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>3</mn></mrow></msup><mtext> </mtext><msup><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow><mn>2</mn></msup></mrow></math>")}</${Reveal}></${Box}>`, t('Plate problems', 'مسائل اللوحين')),

        page(html`<${H2}>${t('The chip, as a question', 'الشريحة كسؤال')}</${H2}><${Box} kind="exam" title=${t('Sheet 3', 'شيت 3')}>${mq('s-8', /memory chip/)}</${Box}>`),

        page(html`
          <${H2}>${t('One capacitor, two bank questions', 'مكثف واحد وسؤالين من البنك')}</${H2}>
          ${S('A = 0.2 m² and d = 0.1 mm. First its capacitance:', 'المساحة <bdi dir="ltr">0.2 m²</bdi> والمسافة <bdi dir="ltr">0.1 mm</bdi>. الأول السعة:')}
          ${M("<span class=\"mw\"><math><mi>C</mi></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>8.85</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>12</mn></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.2</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow><mrow><mn>1</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>4</mn></mrow></msup></mrow></mfrac></mstyle></mrow></math></span>", "<math><mrow><mi>C</mi><mo>=</mo><mn>1.77</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>8</mn></mrow></msup><mtext> </mtext><mrow><mi mathvariant=\"normal\">F</mi><mspace></mspace></mrow></mrow></math>")}
          ${Sol(['Q41: the charge is 4 × 10<sup>−6</sup> C. The voltage?', 'في س41 الشحنة <bdi dir="ltr">4 × 10<sup>−6</sup> C</bdi>. الجهد؟', "<span class=\"mw\"><math><mrow><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><mi>V</mi></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>4</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>6</mn></mrow></msup></mrow><mrow><mn>1.77</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>8</mn></mrow></msup></mrow></mfrac></mstyle></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>226</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">V</mi><mspace></mspace></mrow></mrow></math></span>"], ['Q42: we want 200 V. The charge?', 'في س42 عايزين <bdi dir="ltr">200 V</bdi>. الشحنة؟', "<math><mrow><mi>Q</mi><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1.77</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>8</mn></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>200</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>", "<math><mrow><mi>Q</mi><mo>=</mo><mn>3.54</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>6</mn></mrow></msup><mtext> </mtext><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow></math>"])}
          ${S('Book MCQ 14 gives the field 2.0 × 10<sup>6</sup> V/m instead. ΔV = Ed = 200 V, so it is the same answer.', 'سؤال 14 في الكتاب مدّيك المجال <bdi dir="ltr">2.0 × 10<sup>6</sup> V/m</bdi>، والجهد يطلع: <span class="ltr">ΔV = Ed = 200 V</span>يعني نفس الإجابة.')}
          <${Grow} />
          <${Hand}>${t('226 V: choose the nearest, 2 × 10² V.', html`الناتج <bdi dir="ltr">226 V</bdi>، اختار الأقرب <bdi dir="ltr">2 × 10² V</bdi>`)}</${Hand}>`),

        page(html`<div className="hf-phy4-d"><${H2}>${t('Now answer them', 'جاوبهم دلوقتي')}</${H2}><${Box} kind="exam" title=${lecEx}>${mq('b-41', /potential difference across the plates is approximately/)}<${Gap} h=${8} />${mq('b-42', /To obtain the potential difference/)}</${Box}></div>`),

        page(html`
          <${H1}>${t('Circuit symbols', 'رموز الدايرة')}</${H1}>
          ${S('A <b>circuit diagram</b> is a simplified representation of an actual circuit. Symbols are the elements, and <b>lines represent wires</b> (Figure 3.3).', 'الـ <b>circuit diagram</b> رسم مبسط للدايرة الحقيقية. الرموز هي العناصر، و <b>الخطوط هي الأسلاك</b> (شكل 3.3).')}
          <${Svg} h=${150} label="Symbols: a capacitor is two equal lines, a battery is a long and a short line with the long one positive, a switch is a break with a tilted arm">
            ${Wire('M190 26H310M190 76H310M190 128H226M274 128H310')}${Cp(250, 26)}${Bat(250, 76, 'r')}<path d="M226 128L268 110" stroke="var(--ink)" strokeWidth="2.4" />${Dot(226, 128)}${Dot(274, 128)}
            ${tx(8, 31, 'Capacitor: equal lines')}${tx(8, 81, 'Battery: long line is +')}${tx(8, 133, 'Switch: tilted arm')}${tx(232, 66, '−', 'm r')}${tx(268, 66, '+', 'm r')}</${Svg}>
          <${Box} kind="watch">${S('The battery\'s <b>positive</b> terminal is the <b>longer</b> line.', 'الطرف <b>الموجب</b> للبطارية هو الخط <b>الأطول</b>.')}</${Box}>
          <${Grow} />
          <${Hand}>${t('All points on one wire, with no element between them, have the same potential. That is how you solve strange drawings.', 'كل نقط السلك الواحد من غير عنصر بينهم ليها نفس الجهد. وده مفتاح أي رسمة غريبة.')}</${Hand}>`, t('Circuits', 'الدواير')),

        page(html`
          <${H1}>${t('Parallel: same voltage', 'الـ parallel: نفس الجهد')}</${H1}>
          <${Svg} h=${152} label="Figure 3.4: C1 and C2 one above the other, both left plates joined to the positive terminal and both right plates to the negative terminal">
            ${Wire('M40 128V30H288V128ZM40 78H288')}${Cp(164, 30)}${Cp(164, 78)}${tx(196, 22, 'C₁', 'm')}${tx(196, 70, 'C₂', 'm')}${[30, 78].map(y => html`<g key=${y}>${tx(142, y - 7, '+', 'm r')}${tx(176, y + 18, '−', 'm k')}</g>`)}${Dot(40, 78)}${Dot(288, 78)}${Bat(164, 128, 'l')}${tx(142, 149, '+', 'm r')}${tx(176, 149, 'ΔV')}</${Svg}>
          ${S('Both left plates touch the + terminal, both right plates the − terminal. Electrons go from the left plates, <b>through the battery</b>, to the right plates.', 'اللوحين الشمال على الموجب، واليمين على السالب. الـ electrons بتمشي من الشمال <b>عن طريق البطارية</b> لليمين.')}
          ${S('The flow <b>ceases when the voltage across the capacitors equals that of the battery</b>. Then the charge is maximum.', 'الحركة <b>بتقف لما جهد المكثفات يساوي جهد البطارية</b>. وساعتها الشحنة أكبر ما يمكن.')}
          ${M("<math><mrow><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><msub><mi>V</mi><mn>1</mn></msub><mo>=</mo><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><msub><mi>V</mi><mn>2</mn></msub><mo>=</mo><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><mi>V</mi></mrow></math>")}`, t('Parallel', 'الـ parallel')),

        page(html`
          <${H2}>${t('In parallel the charges add', 'في الـ parallel الشحنات بتتجمع')}</${H2}>
          ${M("<math><mrow><mi>Q</mi><mo>=</mo><msub><mi>Q</mi><mn>1</mn></msub><mo>+</mo><msub><mi>Q</mi><mn>2</mn></msub><mo>+</mo><msub><mi>Q</mi><mn>3</mn></msub></mrow></math>", "<math><mrow><mi>Q</mi><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msub><mi>C</mi><mn>1</mn></msub><mo>+</mo><msub><mi>C</mi><mn>2</mn></msub><mo>+</mo><msub><mi>C</mi><mn>3</mn></msub><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mspace width=\"0.1667em\"></mspace><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><mi>V</mi></mrow></math>")}
          ${S('One equivalent capacitor must have <b>exactly the same external effect</b>: Q = C<sub>eq</sub>ΔV. So:', 'المكثف المكافئ لازم يعمل <b>نفس التأثير بالظبط</b> على الدايرة: <span class="ltr">Q = C<sub>eq</sub> ΔV</span>يبقى:')}
          ${M("<math><mrow><msub><mi>C</mi><mrow><mi>e</mi><mi>q</mi></mrow></msub><mo>=</mo><msub><mi>C</mi><mn>1</mn></msub><mo>+</mo><msub><mi>C</mi><mn>2</mn></msub><mo>+</mo><msub><mi>C</mi><mn>3</mn></msub><mo>+</mo><mi>⋯</mi></mrow></math>")}
          <${Def}>${X('The equivalent capacitance of a parallel combination is the <b>algebraic sum of the individual capacitances and is greater than any of the individual capacitances</b>.', 'السعة المكافئة للـ parallel هي <b>مجموع السعات، وأكبر من أي واحدة فيهم</b>.<span class="ltr">"greater than any of the individual capacitances"</span>')}</${Def}>
          <${Grow} />
          <${Hand}>${t('Like one capacitor with a bigger plate area (our picture).', 'كأنه مكثف واحد مساحته أكبر (تشبيه من عندنا).')}</${Hand}>`),

        page(html`
          <${H2}>${t('Example 3.5', 'مثال 3.5')}</${H2}>
          ${S('5.00 µF and 12.0 µF in <b>parallel</b> on a 9.00 V battery.', 'مكثفين <bdi dir="ltr">5.00 µF</bdi> و <bdi dir="ltr">12.0 µF</bdi> توصيل <b>parallel</b> على <bdi dir="ltr">9.00 V</bdi>.')}
          ${Sol(['Equivalent capacitance:', 'السعة المكافئة:', "<math><mrow><msub><mi>C</mi><mrow><mi>e</mi><mi>q</mi></mrow></msub><mo>=</mo><mn>5.00</mn><mo>+</mo><mn>12.0</mn><mo>=</mo><mn>17.0</mn><mspace width=\"0.1667em\"></mspace><mi>μ</mi><mrow><mi mathvariant=\"normal\">F</mi><mspace></mspace></mrow></mrow></math>"], ['Voltage across each one:', 'الجهد على كل واحد:', "<math><mrow><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><mi>V</mi><mo>=</mo><mn>9.00</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">V</mi><mspace></mspace></mrow></mrow></math>"], ['Charge on each one:', 'شحنة كل واحد:', "<math><mrow><msub><mi>Q</mi><mn>5</mn></msub><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>5.00</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>9.00</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mn>45.0</mn><mspace width=\"0.1667em\"></mspace><mi>μ</mi><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow></math>", "<math><mrow><msub><mi>Q</mi><mn>12</mn></msub><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>12.0</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>9.00</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mn>108</mn><mspace width=\"0.1667em\"></mspace><mi>μ</mi><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow></math>"])}
          ${S('Total: 45 + 108 = <b>153 µC</b>, the same as 17 × 9.', 'المجموع: <span class="ltr">45 + 108 = 153 µC</span>وهو نفسه: <span class="ltr">17 × 9 = 153</span>')}
          <${Grow} />
          <${Hand} red=${true}>${t('Same total: January 2025/26, 2024/25.', html`الرقم ده جه في يناير <bdi dir="ltr">2025/26</bdi> ويناير <bdi dir="ltr">2024/25</bdi>`)}</${Hand}>`),

        page(html`
          <${H1}>${t('Series: same charge', 'الـ series: نفس الشحنة')}</${H1}>
          <${Svg} h=${136} label="Figure 3.5: C1 then C2 on one wire, plus on every left plate and minus on every right plate">
            ${Wire('M40 112V44H288V112Z')}<rect x="112" y="16" width="104" height="56" rx="12" fill="var(--hf-grey)" stroke="var(--hf-k)" strokeWidth="1.4" strokeDasharray="5 4" />${Wire('M108 44H220')}${Cp(108, 44)}${Cp(220, 44)}${tx(108, 24, 'C₁', 'e')}${tx(238, 24, 'C₂', 'm')}
            ${tx(88, 38, '+', 'm r')}${tx(126, 38, '−', 'm k')}${tx(202, 38, '+', 'm r')}${tx(240, 40, '−', 'm k')}${tx(164, 66, 'isolated', 'm')}${Bat(164, 112, 'l')}${tx(142, 133, '+', 'm r')}${tx(176, 133, 'ΔV')}</${Svg}>
          ${S('Electrons go from the left plate of C₁, through the battery, to the right plate of C₂. There they push an <b>equal amount</b> of negative charge off the left plate of C₂.', 'الـ electrons بتمشي من شمال C₁ عن طريق البطارية ليمين C₂. وهناك بتطرد <b>نفس الكمية</b> من اللوح الشمال بتاع C₂.')}
          ${S('So every right plate has −Q and every left plate has +Q:', 'يبقى كل لوح يمين عليه <bdi dir="ltr">−Q</bdi> وكل لوح شمال عليه <bdi dir="ltr">+Q</bdi>:')}
          ${M("<math><mrow><msub><mi>Q</mi><mn>1</mn></msub><mo>=</mo><msub><mi>Q</mi><mn>2</mn></msub><mo>=</mo><mi>Q</mi></mrow></math>")}`, t('Series', 'الـ series')),

        page(html`
          <${H2}>${t('In series the voltages add', 'في الـ series الجهود بتتجمع')}</${H2}>
          ${M("<math><mrow><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><mi>V</mi><mo>=</mo><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><msub><mi>V</mi><mn>1</mn></msub><mo>+</mo><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><msub><mi>V</mi><mn>2</mn></msub></mrow></math>", "<math><mrow><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mi>Q</mi><msub><mi>C</mi><mrow><mi>e</mi><mi>q</mi></mrow></msub></mfrac></mstyle><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mi>Q</mi><msub><mi>C</mi><mn>1</mn></msub></mfrac></mstyle><mo>+</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mi>Q</mi><msub><mi>C</mi><mn>2</mn></msub></mfrac></mstyle></mrow></math>")}
          ${S('Q cancels:', 'الـ Q بتروح من الكل:')}
          ${M("<math><mrow><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mn>1</mn><msub><mi>C</mi><mrow><mi>e</mi><mi>q</mi></mrow></msub></mfrac></mstyle><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mn>1</mn><msub><mi>C</mi><mn>1</mn></msub></mfrac></mstyle><mo>+</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mn>1</mn><msub><mi>C</mi><mn>2</mn></msub></mfrac></mstyle><mo>+</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mn>1</mn><msub><mi>C</mi><mn>3</mn></msub></mfrac></mstyle><mo>+</mo><mi>⋯</mi></mrow></math>")}
          <${Def}>${X('The inverse of the equivalent capacitance is the algebraic sum of the inverses of the individual capacitances, and it is <b>always less than any individual capacitance</b> in the combination.', 'مقلوب السعة المكافئة هو مجموع مقلوبات السعات، وهي <b>دايمًا أقل من أي سعة فيهم</b>.<span class="ltr">"always less than any individual capacitance"</span>')}</${Def}>
          <${Grow} />
          <${Hand} red=${true}>${t('Added the inverses? Now flip the result.', 'جمعت المقلوبات؟ اقلب الناتج.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Example 3.6: What if?', 'مثال 3.6: ماذا لو؟')}</${H2}>
          ${S('The same 5.00 and 12.0 µF, now in <b>series</b> on 9.00 V.', 'نفس الـ <bdi dir="ltr">5.00</bdi> والـ <bdi dir="ltr">12.0 µF</bdi>، بس <b>series</b> على <bdi dir="ltr">9.00 V</bdi>.')}
          ${Sol(['Equivalent capacitance:', 'السعة المكافئة:', "<math><mrow><msub><mi>C</mi><mrow><mi>e</mi><mi>q</mi></mrow></msub><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>5</mn><mo>×</mo><mn>12</mn></mrow><mrow><mn>5</mn><mo>+</mo><mn>12</mn></mrow></mfrac></mstyle><mo>=</mo><mn>3.53</mn><mspace width=\"0.1667em\"></mspace><mi>μ</mi><mrow><mi mathvariant=\"normal\">F</mi><mspace></mspace></mrow></mrow></math>"], ['The same charge on both:', 'شحنة واحدة على الاتنين:', "<math><mrow><mi>Q</mi><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>3.53</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>9.00</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mn>31.8</mn><mspace width=\"0.1667em\"></mspace><mi>μ</mi><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow></math>"], ['Voltage of each:', 'جهد كل واحد:', "<math><mrow><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><msub><mi>V</mi><mn>1</mn></msub><mo>=</mo><mn>31.8</mn><mi>/</mi><mn>5.00</mn><mo>=</mo><mn>6.35</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">V</mi><mspace></mspace></mrow></mrow></math>", "<math><mrow><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><msub><mi>V</mi><mn>2</mn></msub><mo>=</mo><mn>31.8</mn><mi>/</mi><mn>12.0</mn><mo>=</mo><mn>2.65</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">V</mi><mspace></mspace></mrow></mrow></math>"])}
          <${Grow} />
          <${Hand}>${t('Check: 6.35 + 2.65 = 9.00 V', html`<bdi dir="ltr">6.35 + 2.65 = 9.00 V</bdi> مظبوطة`)}</${Hand}>`),

        fig('ph-cap-two', 'Switch between Examples 3.5 and 3.6', 'بدّل بين مثال 3.5 و 3.6'),

        page(html`
          <${Fireside} sub=${t('Tonight: Series and Parallel (our chat)', 'الليلة: Series و Parallel (حوار من عندنا)')} />
          <${Chat} names=${['Series', 'Parallel']} lines=${A ? [
            [0, 'عندي الكل بياخد نفس <b>الشحنة</b>.'], [1, 'وعندي الكل عليه نفس <b>الجهد</b>.'],
            [0, 'أنا بقسّم الجهد عليهم.'], [1, 'وأنا بقسّم الشحنة.'],
            [0, 'المكافئة عندي أقل من أصغر واحد.'], [1, 'وعندي أكبر من أكبر واحد. بجمع وخلاص.'],
            [0, 'المكثف <b>الصغير</b> عندي بياخد أكبر جهد.'], [1, 'والمكثف <b>الكبير</b> عندي بياخد أكبر شحنة.'],
            [0, 'بس مع المقاومات أنا اللي بجمع!'], [1, 'أيوه، هناك بنبدّل الأدوار.']
          ] : [
            [0, 'In me everyone has the same <b>charge</b>.'], [1, 'In me everyone has the same <b>voltage</b>.'],
            [0, 'I split the voltage.'], [1, 'I split the charge.'],
            [0, 'My C<sub>eq</sub> is less than the smallest one.'], [1, 'Mine is greater than the largest. I just add.'],
            [0, 'My <b>smallest</b> capacitor takes the largest voltage.'], [1, 'My <b>largest</b> capacitor takes the largest charge.'],
            [0, 'But with resistors, I am the one who adds!'], [1, 'True. There we swap roles.']
          ]} />`),

        page(html`
          <${H2}>${t('Shortcuts for series', 'اختصارات الـ series')}</${H2}>
          ${M("<math><mrow><msub><mi>C</mi><mrow><mi>e</mi><mi>q</mi></mrow></msub><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><msub><mi>C</mi><mn>1</mn></msub><msub><mi>C</mi><mn>2</mn></msub></mrow><mrow><msub><mi>C</mi><mn>1</mn></msub><mo>+</mo><msub><mi>C</mi><mn>2</mn></msub></mrow></mfrac></mstyle></mrow></math>")}
          ${S('Product over sum works for <b>two only</b>. For three or more, add the inverses, then invert.', 'الضرب على الجمع ينفع <b>لاتنين بس</b>. لو تلاتة أو أكتر اجمع المقلوبات وبعدين اقلب.')}
          ${TB('1.2fr 1fr 1fr', [['', 'Parallel', 'Series'], [t('Same for all', 'واحد للكل'), 'ΔV', 'Q'], [t('Adds up', 'بيتجمع'), 'Q', 'ΔV'], [t('Size of C<sub>eq</sub>', 'المكافئة'), t('greater than any', 'أكبر من الكل'), t('less than any', 'أقل من الكل')], [t('n equal ones', 'عدد n متساويين'), 'nC', 'C/n'], [t('5 and 12 µF', '<bdi dir="ltr">5, 12 µF</bdi>'), '<bdi dir="ltr">17.0 µF</bdi>', '<bdi dir="ltr">3.53 µF</bdi>']])}
          <${Grow} />
          <${Box} kind="watch">${S('Resistors do the <b>opposite</b> (Lecture 5): they add in series. Capacitors add in <b>parallel</b>.', 'المقاومات <b>بالعكس</b> (المحاضرة 5): بتتجمع في الـ series. المكثفات بتتجمع في الـ <b>parallel</b>.')}</${Box}>`),

        page(html`
          <${Box} kind="pencil" title=${t('Series or parallel? (capacitors)', 'الـ series ولا parallel؟ (مكثفات)')}>
            ${S('<b>S</b> = series, <b>P</b> = parallel.', 'اختار <b>S</b> لو series، أو <b>P</b> لو parallel.')}
            <${Sort} id="sp" bins=${[['S', 'Series'], ['P', 'Parallel']]} items=${A ? [
              ['الشحنة واحدة على الكل', 0], ['الجهد واحد على الكل', 1], ['السعات بتتجمع', 1], ['المكافئة أقل من أي واحدة', 0], ['المكثف الأصغر بياخد أكبر جهد', 0], ['المكثف الأكبر بياخد أكبر شحنة', 1], ['السلك بينهم مفيش منه فرع', 0], ['أربعة متساويين: المكافئة 4C', 1]
            ] : [
              ['The charge is the same on all', 0], ['The voltage is the same on all', 1], ['The capacitances add', 1], ['C<sub>eq</sub> is less than any of them', 0], ['The smallest takes the largest voltage', 0], ['The largest takes the largest charge', 1], ['No branch on the wire between them', 0], ['Four equal ones give 4C', 1]
            ]} /></${Box}>`),

        page(html`<div className="hf-phy4-d"><${H2}>${t('What must be the same?', 'إيه اللي لازم يبقى واحد؟')}</${H2}><${Box} kind="exam">${mq('e-parV', /capacitors in parallel must have/)}<${Gap} h=${8} />${mq('e-serQ', /capacitors in series must have/)}</${Box}></div>`),
        three(mq('e-tp1', /in a parallel combination is always less/), mq('e-tp2', /parallel combination of capacitors is always less/)),
        page(html`<${H2}>${t('Greater or less? Then a number', 'أكبر ولا أقل؟ وبعدها رقم')}</${H2}><${Box} kind="exam">${mq('e-ts', /in a series combination is always greater/)}<${Gap} h=${8} />${mq('e-153', /C1=5/)}</${Box}>`),
        two(t('Pick the formula', 'اختار القانون'), mq('b-43', /connected in series. The equivalent capacitance is given/), mq('b-44', /connected in parallel. The equivalent capacitance is given/), undefined, lecEx),

        fig('ph-cap-stairs', 'Example 3.2: four in series on 18 V', 'مثال 3.2: أربعة series على 18 فولت', t('Worked circuits', 'دواير محلولة')),

        two(t('Your turn: one path', 'دورك: طريق واحد'), pq('p-236', /2\.0, 3\.0 and 6\.0/), pq('p-46', /4\.0 µF and 6\.0 µF/), undefined, prac),

        page(html`
          <${H1}>${t('Shrink the network', 'صغّر الدايرة')}</${H1}>
          <${UL} items=${A ? ['ابدأ من <b>أبعد مجموعة جوه</b>: اتنين واضح إنهم series أو parallel.', 'حط مكانهم <b>المكافئ</b>.', '<b>ارسم</b> الدايرة من جديد.', '<b>كرر</b> لحد ما يفضل مكثف واحد بين a و b.'] : ['Start from the <b>innermost group</b>: a pair that is clearly in series or clearly in parallel.', 'Replace it with its <b>equivalent</b>.', '<b>Redraw</b> the circuit.', '<b>Repeat</b> until one capacitor is left between a and b.']} />
          ${TB('82px 1fr', A ? [['النوع', 'تعرفه إزاي'], ['Series', 'السلك اللي بينهم <b>مفيش منه فرع</b>'], ['Parallel', 'طرفين الأول متوصلين بأسلاك <b>بطرفين</b> التاني']] : [['Kind', 'How to tell'], ['Series', 'the wire between them has <b>no branch</b>'], ['Parallel', '<b>both ends</b> of one are joined by wires to both ends of the other']])}
          <${Grow} />
          <${Box} kind="relax">${S('Every exam network yields to these two questions. You never need a new formula.', 'كل دواير الامتحان بتتحل بالسؤالين دول. مفيش قانون جديد.')}</${Box}>`),

        fig('ph-cap-ex33', 'Example 3.3: six become one', 'مثال 3.3: ستة بقوا واحد'),

        page(html`
          <${H2}>${t('Example 3.4: all identical', 'مثال 3.4: كلهم متساويين')}</${H2}>
          <${Svg} h=${148} label="Three parallel branches between two ends: one capacitor C, two in series, three in series">
            ${Wire('M12 74H44M284 74H316M44 26H284V122H44ZM44 74H284')}${Cp(164, 26)}${Cp(124, 74)}${Cp(204, 74)}${Cp(104, 122)}${Cp(164, 122)}${Cp(224, 122)}${tx(186, 18, 'C', 'm')}${tx(146, 66, 'C', 'm')}${tx(226, 66, 'C', 'm')}${tx(122, 114, 'C', 'm')}${tx(182, 114, 'C', 'm')}${tx(242, 114, 'C', 'm')}${Dot(12, 74)}${Dot(316, 74)}</${Svg}>
          ${Sol(['Series inside each branch:', 'الـ series جوه كل فرع:', "<math><mrow><mi>C</mi><mo separator=\"true\">,</mo><mspace width=\"1em\"></mspace><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mi>C</mi><mn>2</mn></mfrac></mstyle><mo separator=\"true\">,</mo><mspace width=\"1em\"></mspace><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mi>C</mi><mn>3</mn></mfrac></mstyle></mrow></math>"], ['Then the three branches in parallel:', 'وبعدها التلات فروع parallel:', "<math><mrow><msub><mi>C</mi><mrow><mi>e</mi><mi>q</mi></mrow></msub><mo>=</mo><mi>C</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">(</mo><mn>1</mn><mo>+</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mn>1</mn><mn>2</mn></mfrac></mstyle><mo>+</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mn>1</mn><mn>3</mn></mfrac></mstyle><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">)</mo></mrow></mrow></math>", "<math><mrow><msub><mi>C</mi><mrow><mi>e</mi><mi>q</mi></mrow></msub><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mn>11</mn><mn>6</mn></mfrac></mstyle><mspace width=\"0.1667em\"></mspace><mi>C</mi><mo>=</mo><mn>1.83</mn><mspace width=\"0.1667em\"></mspace><mi>C</mi></mrow></math>"])}
          <${Grow} />
          <${Hand}>${t('n equal ones in series: C/n. That is the whole trick.', html`عدد n متساويين series: <bdi dir="ltr">C/n</bdi>، وهي دي الفكرة كلها.`)}</${Hand}>`),

        page(html`<div className="hf-phy4-d"><${H2}>${t('Identical capacitors', 'مكثفات متساوية')}</${H2}><${Box} kind="exam" title=${lecEx}>${mq('b-46', /four 6-µF/)}<${Gap} h=${8} />${mq('b-47', /^Two identical capacitors/)}</${Box}></div>`),

        fig('ph-cap-six', 'The six-capacitor network of the slides', 'دايرة الست مكثفات اللي في السلايدز'),

        page(html`
          <${H2}>${t('Example 3.7: two unknowns', 'مثال 3.7: مجهولين')}</${H2}>
          ${S('Two capacitors give 9.00 pF in parallel and 2.00 pF in series. Find each.', 'مكثفين: الـ parallel بيدّي <bdi dir="ltr">9.00 pF</bdi> والـ series بيدّي <bdi dir="ltr">2.00 pF</bdi>. هات كل واحد.')}
          ${Sol(['Two equations:', 'معادلتين:', "<math><mrow><msub><mi>C</mi><mn>1</mn></msub><mo>+</mo><msub><mi>C</mi><mn>2</mn></msub><mo>=</mo><mn>9.00</mn></mrow></math>", "<math><mrow><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><msub><mi>C</mi><mn>1</mn></msub><msub><mi>C</mi><mn>2</mn></msub></mrow><mrow><msub><mi>C</mi><mn>1</mn></msub><mo>+</mo><msub><mi>C</mi><mn>2</mn></msub></mrow></mfrac></mstyle><mo>=</mo><mn>2.00</mn></mrow></math>"], ['Put C₁ = 9.00 − C₂ in the second:', 'عوّض بالأولى في التانية: <span class="ltr">C₁ = 9.00 − C₂</span>', "<math><mrow><msubsup><mi>C</mi><mn>2</mn><mn class=\"tml-med-pad\">2</mn></msubsup><mo>−</mo><mn>9.00</mn><mspace width=\"0.1667em\"></mspace><msub><mi>C</mi><mn>2</mn></msub><mo>+</mo><mn>18.0</mn><mo>=</mo><mn>0</mn></mrow></math>", "<math><mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msub><mi>C</mi><mn>2</mn></msub><mo>−</mo><mn>6.00</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msub><mi>C</mi><mn>2</mn></msub><mo>−</mo><mn>3.00</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mn>0</mn></mrow></math>"], ['So they are <b>3.00 pF and 6.00 pF</b>.', 'يبقى المكثفين <bdi dir="ltr"><b>3.00 pF</b></bdi> و <bdi dir="ltr"><b>6.00 pF</b></bdi>.'])}
          <${Grow} />
          <${Hand}>${t('Fast way: sum 9, product 9 × 2 = 18. So 3 and 6.', html`الأسرع: رقمين جمعهم 9 وضربهم <bdi dir="ltr">9 × 2 = 18</bdi>، يبقى 3 و 6.`)}</${Hand}>`),

        page(html`
          <${H1}>${t('The long exam question', 'السؤال الطويل')}</${H1}>
          ${S('"Find the equivalent capacitance, then <b>the charge on each capacitor</b>." Go in, then come back out:', 'المطلوب السعة المكافئة، وبعدها <b>شحنة كل مكثف</b>. ادخل، وبعدين ارجع:')}
          ${Sol(['Reduce the network to C<sub>eq</sub>.', 'بسّط الدايرة لحد المكافئة.'], ['Total charge:', 'الشحنة الكلية:', "<math><mrow><mi>Q</mi><mo>=</mo><msub><mi>C</mi><mrow><mi>e</mi><mi>q</mi></mrow></msub><mspace width=\"0.1667em\"></mspace><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><mi>V</mi></mrow></math>"], ['Go back one step at a time. A <b>series</b> group passes on the <b>same charge</b>. A <b>parallel</b> group has the <b>same voltage</b>:', 'ارجع خطوة خطوة. الـ <b>series</b> بياخد <b>نفس الشحنة</b>. والـ <b>parallel</b> عليه <b>نفس الجهد</b>:', "<math><mrow><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><msub><mi>V</mi><mi>p</mi></msub><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mi>Q</mi><msub><mi>C</mi><mi>p</mi></msub></mfrac></mstyle></mrow></math>", "<math><mrow><msub><mi>Q</mi><mi>i</mi></msub><mo>=</mo><msub><mi>C</mi><mi>i</mi></msub><mspace width=\"0.1667em\"></mspace><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><msub><mi>V</mi><mi>p</mi></msub></mrow></math>"], ['Check: charges in parallel add up to the total, voltages in series add up to the battery.', 'راجع: شحنات الـ parallel مجموعها الكلية، وجهود الـ series مجموعها البطارية.'])}
          <${Grow} />
          <${Hand} red=${true}>${t('Do not give the battery voltage to a capacitor that shares it.', 'ماتدّيش جهد البطارية كله لمكثف بيقسمه مع غيره.')}</${Hand}>`, t('Charges in a network', 'الشحنات في الدايرة')),

        fig('ph-cap-q3', 'Sheet 3, Q3, step by step', 'شيت 3 س3 خطوة خطوة'),

        page(html`
          <${H2}>${t('Sheet 3, Q3 on paper', 'شيت 3 س3 على الورق')}</${H2}>
          <${P} small=${true}>${X('(15.0 series 3.00) parallel 6.00, then 20.0 µF. ΔV<sub>ab</sub> = 15.0 V. January 2023/24.', 'المكثفين 15.0 و 3.00 series، ومعاهم 6.00 parallel، وبعدهم 20.0. والجهد <bdi dir="ltr">15.0 V</bdi>. يناير 2023/24.')}</${P}>
          ${M("<math><mrow><msub><mi>C</mi><mi>s</mi></msub><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>15.0</mn><mo>×</mo><mn>3.00</mn></mrow><mn>18.0</mn></mfrac></mstyle><mo>=</mo><mn>2.50</mn><mspace width=\"0.1667em\"></mspace><mi>μ</mi><mrow><mi mathvariant=\"normal\">F</mi><mspace></mspace></mrow></mrow></math>", "<math><mrow><msub><mi>C</mi><mi>p</mi></msub><mo>=</mo><mn>2.50</mn><mo>+</mo><mn>6.00</mn><mo>=</mo><mn>8.50</mn><mspace width=\"0.1667em\"></mspace><mi>μ</mi><mrow><mi mathvariant=\"normal\">F</mi><mspace></mspace></mrow></mrow></math>", "<span class=\"mw\"><math><msub><mi>C</mi><mrow><mi>e</mi><mi>q</mi></mrow></msub></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>8.50</mn><mo>×</mo><mn>20.0</mn></mrow><mn>28.5</mn></mfrac></mstyle></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>5.96</mn><mspace width=\"0.1667em\"></mspace><mi>μ</mi><mrow><mi mathvariant=\"normal\">F</mi><mspace></mspace></mrow></mrow></math></span>")}
          ${M("<span class=\"mw\"><math><msub><mi>Q</mi><mn>20</mn></msub></math> <math><mrow><mrow></mrow><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>5.965</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>15.0</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>89.5</mn><mspace width=\"0.1667em\"></mspace><mi>μ</mi><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow></math></span>", "<math><mrow><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><msub><mi>V</mi><mi>p</mi></msub><mo>=</mo><mn>89.5</mn><mi>/</mi><mn>8.50</mn><mo>=</mo><mn>10.53</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">V</mi><mspace></mspace></mrow></mrow></math>", "<math><mrow><msub><mi>Q</mi><mn>6</mn></msub><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>6.00</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>10.53</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mn>63.2</mn><mspace width=\"0.1667em\"></mspace><mi>μ</mi><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow></math>", "<span class=\"mw\"><math><msub><mi>Q</mi><mn>15</mn></msub></math> <math><mrow><mrow></mrow><mo>=</mo><msub><mi>Q</mi><mn>3</mn></msub></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>2.50</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>10.53</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>26.3</mn><mspace width=\"0.1667em\"></mspace><mi>μ</mi><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow></math></span>")}
          <${Grow} />
          <${Hand}>${t('Check: 63.2 + 26.3 = 89.5 µC', html`<bdi dir="ltr">63.2 + 26.3 = 89.5 µC</bdi> تمام`)}</${Hand}>`),

        fig('ph-cap-q7', 'One circuit, two exams', 'دايرة واحدة في امتحانين'),

        page(html`
          <${H2}>${t('Both papers, side by side', 'الورقتين جنب بعض')}</${H2}>
          ${S('Left, then a parallel pair on top, then right, in one loop on 9.00 V.', 'مكثف شمال، وفوق مجموعة parallel، ومكثف يمين، في لفة واحدة على <bdi dir="ltr">9.00 V</bdi>.')}
          ${TB('1fr 1fr 1fr', [['', t('Sheet 3, Q7<br>August 2022/23', 'شيت 3 س7<br>أغسطس 2022/23'), t('Book sheet, Q7<br>January 2025/26', 'شيت الكتاب س7<br>يناير 2025/26')], ...[
            [t('Circuit (µF)', 'الدايرة <bdi dir="ltr">(µF)</bdi>'), '17.40; 6.00 ∥ 11.40; 17.40', '8.00; 6.00 ∥ 2.00; 8.00'], ['C<sub>p</sub>', '17.40 µF', '8.00 µF'], ['C<sub>eq</sub>', '17.40/3 = 5.80 µF', '8.00/3 = 2.67 µF'], ['Q', '52.2 µC', '24.0 µC'], ['ΔV<sub>p</sub>', '3.00 V', '3.00 V'], ['Q<sub>6</sub>', '18.0 µC', '18.0 µC'], [t('the other one', 'التاني'), '34.2 µC', '6.00 µC']
          ].map(r => r.map((c, j) => j ? '<bdi dir="ltr">' + c + '</bdi>' : c))])}
          ${S('Q is the charge on <b>each</b> of the two outer capacitors.', 'الـ Q هي الشحنة على <b>كل واحد</b> من المكثفين اللي على الجنبين.')}
          <${Grow} />
          <${Hand}>${t('24.0 comes from (8/3) × 9, not from 2.67 × 9.', html`الـ 24.0 من <bdi dir="ltr">(8/3) × 9</bdi>. ماتقرّبش بدري.`)}</${Hand}>`),

        page(html`
          <${H2}>${t('Sheet 3, Q4: seven capacitors', 'شيت 3 س4: سبع مكثفات')}</${H2}>
          <${Svg} h=${196} label="Sheet 3 question 4: between the top and the middle, C1 then C2 on the left, C3 in the centre, C1 then C2 on the right; from the middle to b, two C2 in parallel">
            ${Wire('M164 8V112M164 26H74V112H254V26H164M164 112V136M164 136H104V172H224V136H164M164 172V190')}${Cp(74, 50, true)}${Cp(74, 88, true)}${Cp(254, 50, true)}${Cp(254, 88, true)}${Cp(164, 70, true)}${Cp(104, 154, true)}${Cp(224, 154, true)}
            ${tx(54, 55, 'C₁', 'e')}${tx(54, 93, 'C₂', 'e')}${tx(272, 55, 'C₁')}${tx(272, 93, 'C₂')}${tx(182, 75, 'C₃')}${tx(86, 159, 'C₂', 'e')}${tx(242, 159, 'C₂')}${Dot(164, 8)}${Dot(164, 26)}${Dot(164, 112)}${Dot(164, 190)}${tx(174, 14, 'a', 'i')}${tx(174, 194, 'b', 'i')}</${Svg}>
          <${P} small=${true}>${X('C₁ = 5.00, C₂ = 10.0, C₃ = 2.00 µF.', 'القيم: <span class="ltr">C₁ = 5.00, C₂ = 10.0, C₃ = 2.00 µF</span>')}</${P}>
          ${M("<math><mrow><msub><mi>C</mi><mi>s</mi></msub><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>5.00</mn><mo>×</mo><mn>10.0</mn></mrow><mn>15.0</mn></mfrac></mstyle><mo>=</mo><mn>3.33</mn><mspace width=\"0.1667em\"></mspace><mi>μ</mi><mrow><mi mathvariant=\"normal\">F</mi><mspace></mspace></mrow></mrow></math>", "<math><mrow><msub><mi>C</mi><mrow><mi>p</mi><mn>1</mn></mrow></msub><mo>=</mo><mn>2</mn><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>3.33</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>+</mo><mn>2.00</mn><mo>=</mo><mn>8.67</mn><mspace width=\"0.1667em\"></mspace><mi>μ</mi><mrow><mi mathvariant=\"normal\">F</mi><mspace></mspace></mrow></mrow></math>", "<math><mrow><msub><mi>C</mi><mrow><mi>p</mi><mn>2</mn></mrow></msub><mo>=</mo><mn>2</mn><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>10.0</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mn>20.0</mn><mspace width=\"0.1667em\"></mspace><mi>μ</mi><mrow><mi mathvariant=\"normal\">F</mi><mspace></mspace></mrow></mrow></math>", "<span class=\"mw\"><math><msub><mi>C</mi><mrow><mi>e</mi><mi>q</mi></mrow></msub></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>8.67</mn><mo>×</mo><mn>20.0</mn></mrow><mn>28.67</mn></mfrac></mstyle></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>6.05</mn><mspace width=\"0.1667em\"></mspace><mi>μ</mi><mrow><mi mathvariant=\"normal\">F</mi><mspace></mspace></mrow></mrow></math></span>")}
          ${S('The sheet prints 8.66 and 6.04: it rounded 3.33 too early ‡.', 'الشيت كاتب 8.66 و 6.04 لأنه قرّب الـ 3.33 بدري ‡.')}`, t('The rest of the sheets', 'باقي الشيتات')),

        fig('ph-cap-diamond', 'Sheet 3, Q5: the diamond trap', 'شيت 3 س5: فخ المعين'),

        page(html`<div className="hf-phy4-d"><${H2}>${t('Q5 as a question', 'س5 كسؤال')}</${H2}><${Box} kind="exam" title=${t('Sheet 3', 'شيت 3')}>${mq('s-5', /diamond/)}</${Box}></div>`),

        page(html`
          <${H2}>${t('Sheet 3, Q6: letters, no numbers', 'شيت 3 س6: حروف من غير أرقام')}</${H2}>
          <${Svg} h=${124} label="C1 on the top wire after the battery, then C2 and C3 as two vertical branches side by side">
            ${Wire('M34 108V30H290V108ZM190 30V108')}${Bat(34, 70, 'u')}${Cp(110, 30)}${Cp(190, 70, true)}${Cp(290, 70, true)}${tx(132, 20, 'C₁ = 3C', '')}${tx(172, 75, 'C₂ = C', 'e')}${tx(272, 75, 'C₃ = 5C', 'e')}${Dot(190, 30)}${Dot(190, 108)}${tx(14, 62, '+', 'm r')}</${Svg}>
          ${Sol(['C₂ and C₃ touch the same two wires:', 'المكثفين C₂ و C₃ على نفس السلكين:', "<math><mrow><msub><mi>C</mi><mn>23</mn></msub><mo>=</mo><mi>C</mi><mo>+</mo><mn>5</mn><mi>C</mi><mo>=</mo><mn>6</mn><mi>C</mi></mrow></math>"], ['In series with C₁:', 'ومعاهم C₁ على الـ series:', "<math><mrow><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mn>1</mn><msub><mi>C</mi><mrow><mi>e</mi><mi>q</mi></mrow></msub></mfrac></mstyle><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mn>1</mn><mrow><mn>3</mn><mi>C</mi></mrow></mfrac></mstyle><mo>+</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mn>1</mn><mrow><mn>6</mn><mi>C</mi></mrow></mfrac></mstyle><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mn>1</mn><mrow><mn>2</mn><mi>C</mi></mrow></mfrac></mstyle></mrow></math>", "<math><mrow><msub><mi>C</mi><mrow><mi>e</mi><mi>q</mi></mrow></msub><mo>=</mo><mn>2</mn><mi>C</mi></mrow></math>"])}
          <${Grow} />
          <${Hand}>${t('The book\'s copy writes C₁ = 5C where it means C₃ = 5C ‡.', html`نسخة الكتاب كاتبة <bdi dir="ltr">C₁ = 5C</bdi> والمقصود <bdi dir="ltr">C₃ = 5C</bdi> ‡`)}</${Hand}>`),

        page(html`<div className="hf-phy4-d"><${H2}>${t('Q6 as a question', 'س6 كسؤال')}</${H2}><${Box} kind="exam" title=${t('Sheet 3', 'شيت 3')}>${mq('s-6', /C₁ = 3C/)}</${Box}></div>`),

        page(html`
          <${H2}>${t('Book sheet, Q8: two branches on 90.0 V', html`شيت الكتاب س8: فرعين على <bdi dir="ltr">90.0 V</bdi>`)}</${H2}>
          <${Svg} h=${126} label="90 volt battery with two parallel branches: 3.00 and 6.00 in series above, 2.00 and 4.00 in series below">
            ${Wire('M34 104V26H294V104ZM34 66H294')}${Cp(110, 26)}${Cp(218, 26)}${Cp(110, 66)}${Cp(218, 66)}${tx(138, 18, '3.00', 'm')}${tx(246, 18, '6.00', 'm')}${tx(138, 58, '2.00', 'm')}${tx(246, 58, '4.00', 'm')}${Dot(34, 66)}${Dot(294, 66)}${Bat(164, 104, 'l')}${tx(142, 124, '+', 'm r')}${tx(178, 124, '90.0 V')}</${Svg}>
          ${M("<math><mrow><msub><mi>C</mi><mi>u</mi></msub><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>3</mn><mo>×</mo><mn>6</mn></mrow><mn>9</mn></mfrac></mstyle><mo>=</mo><mn>2.00</mn><mspace width=\"0.1667em\"></mspace><mi>μ</mi><mrow><mi mathvariant=\"normal\">F</mi><mspace></mspace></mrow></mrow></math>", "<math><mrow><msub><mi>C</mi><mi>l</mi></msub><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>2</mn><mo>×</mo><mn>4</mn></mrow><mn>6</mn></mfrac></mstyle><mo>=</mo><mn>1.33</mn><mspace width=\"0.1667em\"></mspace><mi>μ</mi><mrow><mi mathvariant=\"normal\">F</mi><mspace></mspace></mrow></mrow></math>", "<math><mrow><msub><mi>C</mi><mrow><mi>e</mi><mi>q</mi></mrow></msub><mo>=</mo><mn>2.00</mn><mo>+</mo><mn>1.33</mn><mo>=</mo><mn>3.33</mn><mspace width=\"0.1667em\"></mspace><mi>μ</mi><mrow><mi mathvariant=\"normal\">F</mi><mspace></mspace></mrow></mrow></math>")}
          ${TB('1.1fr 1fr 1fr 1fr 1fr', [['µF', '3.00', '6.00', '2.00', '4.00'], ['<bdi dir="ltr">Q (µC)</bdi>', '180', '180', '120', '120'], ['<bdi dir="ltr">ΔV (V)</bdi>', '60.0', '30.0', '60.0', '30.0']])}
          ${S('Each branch has the full 90.0 V. The book gives no solution, this one is worked out from the lecture\'s rules.', 'كل فرع عليه الـ <bdi dir="ltr">90.0 V</bdi> كلها. الكتاب مش حاطط حل، وده محلول بقواعد المحاضرة.')}
          <${Hand}>${t('Check: 60 + 30 = 90 V in each branch.', html`<bdi dir="ltr">60 + 30 = 90 V</bdi> في كل فرع`)}</${Hand}>`),

        page(html`
          <${Dumb} qa=${A ? [
            ['لو الشحنة زادت، السعة تزيد؟', 'لا. الجهد بيزيد بنفس النسبة، والنسبة بينهم ثابتة.'],
            ['ليه الـ parallel هو اللي بيتجمع مش الـ series؟', 'كل مكثف جديد بياخد شحنة زيادة على نفس الجهد. شحنة أكتر لنفس الجهد يعني سعة أكبر.'],
            ['في الـ series، أجمع شحنات المكثفات؟', 'لا. الشحنة الكلية هي شحنة <b>واحد</b> منهم، وكلهم زي بعض.'],
            ['أعوّض بالـ µF ولا الـ F؟', 'لو الجهد بالـ volt، الـ µF بتدّي µC على طول. لكن مع ε₀ لازم متر و farad.']
          ] : [
            ['If I add charge, does C grow?', 'No. The voltage grows in the same ratio, so Q/ΔV stays the same.'],
            ['Why do capacitors add in parallel, not in series?', 'Each new one takes extra charge at the same voltage. More charge for the same volts is more capacitance.'],
            ['In series, do I add the charges?', 'No. The total charge is the charge of <b>one</b> of them, and they are all equal.'],
            ['Do I convert µF to F?', 'With volts, µF gives µC directly. In a formula with ε₀ you need meters and farads.']
          ]} />`, t('Questions and summary', 'أسئلة وخلاصة')),

        page(html`
          <${Bullets} items=${A ? [
            'السعة: <span class="ltr">C = Q/ΔV,  1 F = 1 C/V = 1 C²/J</span>', 'على اللوحين <bdi dir="ltr">+Q</bdi> و <bdi dir="ltr">−Q</bdi>، والقانون بياخد شحنة <b>لوح واحد</b>.', 'اللوحين المتوازيين: <span class="ltr">C = ε₀A/d,  E = Q/ε₀A,  ΔV = Ed</span>', 'الشحنة والجهد <b>مش</b> بيغيّروا السعة.', 'لو isolated الشحنة ثابتة. ولو على البطارية الجهد ثابت ‡.', 'الـ parallel: نفس الجهد، والسعات بتتجمع، والمكافئة أكبر.', 'الـ series: نفس الشحنة، والمقلوبات بتتجمع، والمكافئة أقل.', 'اتنين series: الضرب على الجمع.', 'الدايرة: بسّط، هات الشحنة الكلية، وارجع خطوة خطوة.', 'الخط <b>الأطول</b> في البطارية هو الموجب.'
          ] : [
            'C = Q/ΔV. 1 F = 1 C/V = 1 C²/J.', 'The plates carry +Q and −Q. The formula takes the charge of <b>one</b> plate.', 'Parallel plates: C = ε₀A/d, E = Q/ε₀A, ΔV = Ed.', 'Q and ΔV do <b>not</b> change C.', 'Isolated: Q is fixed. On a battery: ΔV is fixed ‡.', 'Parallel: same voltage, capacitances add, C<sub>eq</sub> is greater.', 'Series: same charge, inverses add, C<sub>eq</sub> is less.', 'Two in series: product over sum.', 'Network: reduce, find the total Q, come back one step at a time.', 'The <b>longer</b> line of a battery is its positive terminal.'
          ]} />`),

        page(html`
          <div className="hf-end">
            <${H1}>${t('Fully charged', 'المكثف اتملا')}</${H1}>
            <${P}>${t('Next: give the charge a way round, and it becomes a current. See you in Lecture 5.', 'الجاي: نفتح للشحنة طريق تلف فيه، فتبقى تيار. نشوفك في المحاضرة 5.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [4], t: Date.now() } }}>${t('Take the Lecture 4 quiz', 'حل كويز المحاضرة 4')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 4, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 4, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
