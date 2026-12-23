// Head First chapter for Physics Lecture 1 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Electric Charge and Coulomb's Law: two kinds of charge, conservation, quantization, charge and current, Coulomb's law and its constants, the inverse square, the vector form,
// the resultant of several forces, Examples 1.1 to 1.3, the zero point, Sheet 1 solved, and the doctors' questions. Everything comes from the lecture's notes; what is marked "ours" is ours.
(function () {
  const H = window.HF; H.chapters.phy = H.chapters.phy || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';
  const TT = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;

  if (!document.getElementById('hf-css-phy1')) {
    const s = document.createElement('style'); s.id = 'hf-css-phy1';
    s.textContent = `
.hfb .hf-phy1-m{ display:grid; gap:7px; justify-items:center; padding:7px 6px; background:var(--hf-grey); border-radius:7px; font-size:16px; line-height:1.35; color:var(--ink); direction:ltr; text-align:center; }
.hfb .hf-phy1-m > div{ max-width:100%; }
.hfb .hf-phy1-s{ display:grid; gap:6px; margin:0; padding:0; list-style:none; counter-reset:p1; }
.hfb .hf-phy1-s li{ position:relative; padding-left:27px; counter-increment:p1; font-size:14px; line-height:1.34; color:var(--ink); }
.hfb .hf-phy1-s li::before{ content:counter(p1); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-phy1-s li{ padding-left:0; padding-right:27px; line-height:1.55; } .hf-ar .hf-phy1-s li::before{ left:auto; right:0; top:2px; }
.hfb .hf-phy1-s .hf-phy1-l{ display:block; direction:ltr; text-align:left; font-size:15.5px; line-height:1.35; margin-top:3px; }
.hfb .hf-phy1-svg{ direction:ltr; display:block; width:100%; height:auto; }
.hfb .hf-phy1-svg text{ font:500 15px var(--body); fill:var(--ink); } .hfb .hf-phy1-svg text.m{ text-anchor:middle; } .hfb .hf-phy1-svg text.k{ fill:var(--hf-k); font-weight:700; } .hfb .hf-phy1-svg text.r{ fill:var(--hf-red); font-weight:700; } .hfb .hf-phy1-svg text.i{ font-style:italic; }
.hfb .hf-phy1-d .hf-mcq .q{ font-size:13.5px; line-height:1.24; }
.hfb .hf-phy1-o .hf-opts{ grid-template-columns:1fr 1fr; }
.hfb .hf-phy1-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-phy1-tb > span{ padding:5px 7px; font-size:13.5px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; }
.hfb .hf-phy1-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); border-top:0; }
.hfb .hf-phy1-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-phy1-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-phy1-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:8px; background:var(--paper); }
.hfb .hf-phy1-tabs{ display:flex; gap:4px; }
.hfb .hf-phy1-tabs button{ flex:1 1 0; min-width:0; font:800 13.5px/1 var(--body); min-height:32px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-phy1-tabs button.ok{ border-color:var(--ok); color:var(--ok); } .hfb .hf-phy1-tabs button.no{ border-color:var(--hf-red); color:var(--hf-red); }
.hfb .hf-phy1-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-phy1-scn{ margin:0; min-height:62px; font:600 14.5px/1.38 var(--body); color:var(--ink); padding:7px 10px; background:var(--hf-grey); border-left:4px solid var(--hf-k); }
.hf-ar .hf-phy1-scn{ border-left:0; border-right:4px solid var(--hf-k); font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-phy1-pick{ display:grid; gap:5px; }
.hfb .hf-phy1-pick button{ font:600 15px/1.2 var(--body); min-height:38px; padding:4px 10px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:center; }
.hfb .hf-phy1-pick button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); background:color-mix(in srgb, var(--ok) 12%, var(--paper)); }
.hfb .hf-phy1-pick button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-phy1-fb{ margin:0; font-size:14px; line-height:1.4; color:var(--ink); min-height:58px; } .hf-ar .hf-phy1-fb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-phy1-w{ fill:none; stroke:var(--ink); stroke-width:1.6; stroke-linejoin:round; }
.hfb .hf-phy1-dd{ fill:none; stroke:var(--graphite); stroke-width:1.5; stroke-dasharray:5 4; }
.hfb .hf-phy1-v{ fill:none; stroke:var(--hf-k); stroke-width:3; stroke-linecap:round; stroke-linejoin:round; } .hfb .hf-phy1-v.r{ stroke:var(--hf-red); stroke-width:4; }
`;
    document.head.appendChild(s);
  }

  /* charges and arrows, as in the book's figures: + in red, − in the course colour */
  const tx = (x, y, s, c) => html`<text x=${x} y=${y} className=${c || ''}>${s}</text>`;
  const Wire = d => html`<path d=${d} className="hf-phy1-w" />`;
  const Dash = d => html`<path d=${d} className="hf-phy1-dd" />`;
  const Vec = (x, y, dx, dy, c) => { const a = Math.atan2(dy, dx), h = Math.min(10, Math.hypot(dx, dy) * .55), X = x + dx, Y = y + dy, p = b => `${(X - h * Math.cos(a + b)).toFixed(1)} ${(Y - h * Math.sin(a + b)).toFixed(1)}`; return html`<path d=${`M${x} ${y}L${X} ${Y}M${p(.5)}L${X} ${Y}L${p(-.5)}`} className=${'hf-phy1-v ' + (c || '')} />`; };
  const Ball = (x, y, s, r = 12) => { const c = s > 0 ? 'var(--hf-red)' : 'var(--hf-k)', h = r / 2; return html`<g><circle cx=${x} cy=${y} r=${r} fill="var(--paper)" /><circle cx=${x} cy=${y} r=${r} fill=${`color-mix(in srgb, ${c} 26%, var(--paper))`} stroke=${c} strokeWidth="1.7" /><path d=${`M${x - h} ${y}h${2 * h}` + (s > 0 ? `M${x} ${y - h}v${2 * h}` : '')} stroke="var(--ink)" strokeWidth="2" /></g>`; };
  const Svg = ({ h, label, children }) => html`<svg className="hf-phy1-svg hf-in" viewBox=${`0 0 328 ${h}`} role="img" aria-label=${label}>${children}</svg>`;

  // one situation at a time, pick the right rule. items: { a, en, ar, w, wa }
  function Pick({ id, opts, items, ask }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id + ':k', 0), [pick, setPick] = H.K.useSlot(id, {});
    const s = items[k], p = pick[k], right = items.filter((x, j) => pick[j] === x.a).length;
    return html`<div className="hf-phy1-game hf-in">
      <div className="hf-phy1-tabs" dir="ltr" role="group" aria-label="Situations">${items.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${pick[j] == null ? '' : pick[j] === x.a ? 'ok' : 'no'} onClick=${() => setK(j)} aria-label=${'Situation ' + (j + 1)}>${j + 1}</button>`)}</div>
      <p className="hf-phy1-scn">${TT(ar ? s.ar : s.en)}</p>
      <div className="hf-phy1-pick" dir="ltr">${opts.map((f, j) => html`<button key=${j} className=${p == null ? '' : j === s.a ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p == null && setPick(Object.assign({}, pick, { [k]: j }))}>${TT(f)}</button>`)}</div>
      <p className="hf-phy1-fb">${p == null ? TT(ask[ar ? 1 : 0]) : TT(ar ? (p === s.a ? 'صح! ' : 'مش دي. الإجابة اللي بالأخضر: ') + s.wa : (p === s.a ? 'Right: ' : 'Not that one. The green one: ') + s.w)}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setK((k + 1) % items.length)}>${ar ? 'اللي بعده' : 'Next one'}</button>
        <button className="hf-btn" onClick=${() => { const n = {}; items.forEach((x, j) => { n[j] = x.a; }); setPick(n); }}>${ar ? 'ورّيني الحل' : 'Show answers'}</button>
        ${Object.keys(pick).length > 0 && html`<span className="hf-score"><bdi dir="ltr">${right} / ${items.length}</bdi></span>`}</div></div>`;
  }
  const TIMES = ['× 4', '× 1', '× 1/4', '× 1/9'];
  const RATIO = [
    { a: 2, en: 'The distance is <b>doubled</b>.', ar: 'المسافة بقت <b>الضعف</b>.', w: '1/2² = 1/4.', wa: '<span class="ltr">1/2² = 1/4</span>' },
    { a: 3, en: 'The distance is <b>tripled</b> (bank Q9).', ar: 'المسافة بقت <b>3 أضعاف</b> (سؤال 9 في البنك).', w: '1/3² = 1/9.', wa: '<span class="ltr">1/3² = 1/9</span>' },
    { a: 0, en: 'The distance is <b>halved</b>.', ar: 'المسافة بقت <b>النص</b>.', w: '1/(1/2)² = 4.', wa: '<span class="ltr">1/(1/2)² = 4</span>' },
    { a: 0, en: '<b>Both charges</b> are doubled, same distance.', ar: '<b>الشحنتين</b> بقوا الضعف والمسافة زي ما هي.', w: 'the product becomes 2 × 2 = 4 times.', wa: 'حاصل الضرب: <span class="ltr">2 × 2 = 4</span>' },
    { a: 1, en: 'Both charges <b>and</b> the distance are doubled.', ar: 'الشحنتين <b>والمسافة</b> بقوا الضعف.', w: '4 on top, 4 below: nothing changes.', wa: 'أربعة فوق وأربعة تحت: مفيش تغيير.' }
  ];

  H.chapters.phy[1] = {
    title: "Electric Charge and Coulomb's Law", kicker: 'Chapter 1', run: 'charge and force',
    ar: { title: 'الشحنة الكهربية وقانون كولوم', kicker: 'الفصل 1', run: 'الشحنة والقوة' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 1), arL = (window.AR && window.AR.phy && window.AR.phy.lectures && window.AR.phy.lectures[1]) || {}, arQ = arL.quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      const LONG = ['e-mid', 'p-rub', 'p-neg', 'e-inv1', 'e-dir']; // choices too long for two columns
      // the doctors' questions (with src) and our practice questions (without)
      const ask = (id, re, src) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<div className=${LONG.includes(id) ? '' : 'hf-phy1-o'}><${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} /></div>`; };
      const mq = (id, re) => ask(id, re, true), pq = (id, re) => ask(id, re, false);
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const M = (...l) => html`<div className="hf-phy1-m hf-in">${l.map((x, i) => html`<div key=${i}>${TT(x)}</div>`)}</div>`;
      // solved steps: [english, arabic, ...lines of maths]
      const Sol = (...steps) => html`<ol className="hf-phy1-s hf-in">${steps.map(([en, ar, ...m], i) => html`<li key=${i}>${X(en, ar)}${m.map((x, j) => html`<span key=${j} className="hf-phy1-l">${TT(x)}</span>`)}</li>`)}</ol>`;
      const TB = (cols, rows) => html`<div className="hf-phy1-tb hf-in" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const two = (head, a, b, sec, title) => page(html`<${H2}>${head}</${H2}><${Box} kind="exam" title=${title}>${a}<${Gap} h=${10} />${b}</${Box}>`, sec);
      const prac = t('Practice questions', 'أسئلة تدريب');
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('Run a comb through dry hair and it lifts bits of paper. Nothing touches the paper at first. So what pulls it?', 'سرّح شعرك في يوم جاف والمشط هيشد حتت الورق. مفيش حاجة لمست الورق في الأول. طب إيه اللي شدّه؟')}</${Box}>
          <${P} small=${true}>${X('An <b>electric force</b>. This chapter finds out where it comes from and how to calculate it.', 'دي <b>قوة كهربية</b>. والفصل ده بيشوف جاية منين وبتتحسب إزاي.')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('A correction or a sure fact that the slides do not print.', 'علامة لتصحيح، أو معلومة أكيدة مش مكتوبة في السلايدز.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('Keep a calculator next to you.', 'خلّي الآلة الحاسبة جنبك.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">1</span><span className="t">${A ? html`الفصل الأول<br/>الشحنة` : html`Chapter one<br/>Charge`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Opposites Attract', 'المختلفين بيتجاذبوا')}</${H1}></div>
          <${Talk} who="elec">${X('I am negative. Always have been.', 'أنا سالب. طول عمري كده.')}</${Talk}>
          <${Talk} who="prot" flip=${true}>${X('And I am positive. That is why I cannot stay away from you.', 'وأنا موجب. عشان كده مش قادر أبعد عنك.')}</${Talk}>
          <${P}>${X('In this chapter: the two kinds of <b>charge</b>, why charge is <b>conserved</b> and <b>quantized</b>, <b>Coulomb\'s law</b>, and how to add the forces of several charges. Then Sheet 1, solved.', 'في الفصل ده: نوعين <b>الشحنة</b>، وليه الشحنة <b>محفوظة</b> و <b>مكممة</b>، و <b>قانون كولوم</b>، وإزاي تجمع قوى كذا شحنة. وبعدهم حل شيت 1.')}</${P}>`, t('Two kinds of charge', 'نوعين الشحنة')),

        page(html`
          <${H1}>${t('Get electrified', 'اتشحن')}</${H1}>
          ${S('Simple experiments show that electric forces and charges exist:', 'تجارب بسيطة بتثبت إن فيه قوى وشحنات كهربية:')}
          <${UL} items=${A ? ['<b>المشط</b>: سرّح شعرك في يوم جاف، هيشد حتت الورق. وساعات القوة بتكفي إنها ترفع الورقة خالص.', '<b>البالونة</b>: ادعكها في صوف، هتلزق في الحيطة وممكن تقعد بالساعات.', '<b>إنت نفسك</b>: ادعك جزمتك في سجادة صوف والمس صاحبك بالراحة. ممكن تشوفوا <b>شرارة</b> وتحسوا بلسعة خفيفة.'] : ['<b>The comb.</b> On a dry day it attracts bits of paper after you run it through your hair. The force is often strong enough to suspend the paper.', '<b>The balloon.</b> Rub it with wool: it adheres to a wall, often for hours.', '<b>You.</b> Rub your shoes on a wool rug and lightly touch a friend. Under the right conditions you see a <b>spark</b> and both feel a slight tingle.']} />
          <${Def}>${X('Materials that behave this way are said to be <b>electrified</b>, or to have become <b>electrically charged</b>.', 'المادة اللي بتتصرف كده بنقول عليها:<span class="ltr">"electrified" / "electrically charged"</span>')}</${Def}>
          <${Grow} />
          <${Hand}>${t('The spark is how you detect the charge on your body.', 'الشرارة هي اللي بتكشف الشحنة اللي على جسمك.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Two kinds, one rule', 'نوعين وقاعدة واحدة')}</${H2}>
          ${TB('74px 1fr 1fr', A ? [['', 'موجبة', 'سالبة'], ['عند مين', 'الـ protons', 'الـ electrons'], ['مع زيها', 'تنافر', 'تنافر'], ['مع التانية', 'تجاذب', 'تجاذب']] : [['', 'Positive', 'Negative'], ['Who has it', 'protons', 'electrons'], ['With the same', 'repel', 'repel'], ['With the other', 'attract', 'attract']])}
          ${S('The names <b>positive</b> and <b>negative</b> were given by <b>Benjamin Franklin</b> (1706 to 1790).', 'اللي سمّاهم موجب وسالب هو <b>Benjamin Franklin</b> (من 1706 إلى 1790).')}
          <${Def}>${X('Charges of the <b>same sign repel</b> one another and charges with <b>opposite signs attract</b> one another.', 'المتشابه <b>بيتنافر</b> والمختلف <b>بيتجاذب</b>.<span class="ltr">"same sign repel, opposite signs attract"</span>')}</${Def}>
          <${Grow} />
          <${Hand} red=${true}>${t('Look at the signs first, then calculate.', 'بص على الإشارات الأول، وبعدين احسب.')}</${Hand}>`),

        page(html`<${Fig} name="ph-rods" head=${t('Figure 1.1: rods of rubber and glass', 'شكل 1.1: ساق مطاط وساق زجاج')} />`),

        page(html`
          <${H2}>${t('Attract or repel?', 'تجاذب ولا تنافر؟')}</${H2}>
          ${S('Rubber is rubbed with fur, glass with silk. <b>A</b> = attract, <b>R</b> = repel.', 'المطاط اتدعك بفرو والزجاج بحرير. اختار <b>A</b> لو تجاذب، أو <b>R</b> لو تنافر.')}
          <${Box} kind="pencil">
            <${Sort} id="ar" bins=${A ? [['A', 'تجاذب'], ['R', 'تنافر']] : [['A', 'attract'], ['R', 'repel']]} items=${A ? [['زجاج ومطاط', 0], ['مطاط ومطاط', 1], ['زجاج وزجاج', 1], ['إلكترون وإلكترون', 1], ['إلكترون وبروتون', 0], ['زجاج والحرير بتاعه', 0]] : [['Glass and rubber', 0], ['Rubber and rubber', 1], ['Glass and glass', 1], ['Electron and electron', 1], ['Electron and proton', 0], ['Glass and its silk', 0]]} /></${Box}>
          <${Grow} />
          <${Hand}>${t('Two rods, two behaviours: so there are two types of charge.', 'سلوكين مختلفين، يبقى فيه نوعين شحنة.')}</${Hand}>`),

        page(html`
          <${H1}>${t('Nothing is created', 'مفيش حاجة اتخلقت')}</${H1}>
          <${Def}>${X('Electric charge is always <b>conserved</b> in an <b>isolated system</b>.', 'الشحنة دايمًا <b>محفوظة</b> في النظام المعزول.<span class="ltr">"Electric charge is always conserved in an isolated system"</span>')}</${Def}>
          ${S('Rubbing does not create charge. The electrification is a <b>transfer of charge from one object to another</b>: one gains some negative charge, the other an <b>equal amount of positive charge</b>.', 'الدعك مش بيخلق شحنة، ده <b>بينقلها</b> من جسم لجسم: واحد بياخد سالب، والتاني بيبقى عليه موجب <b>بنفس المقدار</b>.')}
          ${TB('88px 1fr 62px 62px', A ? [['الاتنين', 'الـ electrons راحت', 'سالب', 'موجب'], ['زجاج وحرير', 'من الزجاج للحرير', 'الحرير', 'الزجاج'], ['مطاط وفرو', 'من الفرو للمطاط', 'المطاط', 'الفرو']] : [['Pair', 'Electrons go', 'Neg.', 'Pos.'], ['Glass, silk', 'from glass to silk', 'silk', 'glass'], ['Rubber, fur', 'from fur to rubber', 'rubber', 'fur']])}
          <${Grow} />
          <${Hand}>${t('Neutral matter has as many protons as electrons.', 'المادة المتعادلة: الـ protons فيها قد الـ electrons.')}</${Hand}>`, t('Conserved', 'محفوظة')),

        page(html`<${Fig} name="ph-rubbing" head=${t('Move the electrons yourself', 'انقل الإلكترونات بنفسك')} />`),

        page(html`
          <${H2}>${t('Who really moved?', 'مين اللي اتحرك فعلًا؟')}</${H2}>
          <${Talk} who="prot">${X('The glass became positive. So some of us protons came to it, right?', 'الزجاج بقى موجب. يبقى فيه مننا protons راحت له، صح؟')}</${Talk}>
          <${Talk} who="elec" flip=${true}>${X('No! You are stuck inside the nuclei. <b>We left</b>, and what remained is positive.', 'لأ! إنتو محبوسين جوه الأنوية. <b>إحنا اللي مشينا</b>، واللي فاضل بقى موجب.')}</${Talk}>
          <${Box} kind="watch">${S('A body becomes positive because it <b>lost electrons</b>, not because it gained protons.', 'الجسم بيبقى موجب عشان <b>فقد electrons</b>، مش عشان كسب protons.')}</${Box}>
          <${Box} kind="brain">${S('Glass gives 5 electrons to silk. What is the charge of the two together?', 'الزجاج ادّى الحرير 5 electrons. الاتنين مع بعض عليهم كام؟')}
            <${Reveal} id="sum5"><${Hand}>${t('Glass +5e, silk −5e. Together: zero, as before.', html`الزجاج <bdi dir="ltr">+5e</bdi> والحرير <bdi dir="ltr">−5e</bdi>، والمجموع صفر`)}</${Hand}></${Reveal}></${Box}>`),

        page(html`<${H2}>${t('Your turn: rubber and fur', 'دورك: المطاط والفرو')}</${H2}><${Box} kind="exam" title=${prac}>${pq('p-rub', /^A rubber rod/)}</${Box}>`),

        page(html`
          <${H1}>${t('Charge comes in packets', 'الشحنة بتيجي باكتات')}</${H1}>
          ${S('In <b>1909 Robert Millikan</b> (1868 to 1953) discovered that charge always occurs as some <b>integral multiple of a fundamental amount of charge e</b>. We say charge is <b>quantized</b>.', 'سنة <b>1909</b> العالم <b>Robert Millikan</b> (من 1868 إلى 1953) اكتشف إن أي شحنة عدد صحيح مضروب في شحنة أساسية e. عشان كده بنقول إنها <b>quantized</b>.')}
          ${M(tex`q = \pm N e`, tex`|e| = 1.6\times10^{-19}\ \mathrm{C}`)}
          ${S('q is the standard symbol for charge as a variable, N is an <b>integer</b>, and e is the <b>fundamental unit of charge</b>.', 'الرمز q هو الشحنة كمتغير، و N <b>عدد صحيح</b>، و e هي <b>الوحدة الأساسية للشحنة</b>.')}
          ${TB('1fr 1fr 1fr', A ? [['الـ electron', 'الـ proton', 'الـ neutron'], ['<bdi dir="ltr">q = −e</bdi>', '<bdi dir="ltr">q = +e</bdi>', 'مفيش شحنة']] : [['Electron', 'Proton', 'Neutron'], ['q = −e', 'q = +e', 'no charge']])}
          <${Grow} />
          <${Hand}>${t('Same size, opposite sign: electron and proton.', 'الإلكترون والبروتون: نفس المقدار وعكس الإشارة.')}</${Hand}>`, t('Quantized', 'مكممة')),

        page(html`<${Fig} name="ph-quantized" head=${t('Whole packets only', 'باكتات كاملة بس')} />`),

        page(html`
          <${H2}>${t('How many electrons is that?', 'دول كام إلكترون؟')}</${H2}>
          ${M(tex`n = \dfrac{Q}{e}`)}
          <${Box} kind="pencil" title=${t('Example (ours)', 'مثال (من عندنا)')}>${S('An object carries −3.2 × 10<sup>−6</sup> C. How many extra electrons?', 'جسم شحنته <bdi dir="ltr">−3.2 × 10<sup>−6</sup> C</bdi>. عليه كام إلكترون زيادة؟')}</${Box}>
          ${M(tex`n = \dfrac{3.2\times10^{-6}}{1.6\times10^{-19}}`, tex`n = 2.0\times10^{13}`)}
          ${S('<b>Is a charge possible?</b> Divide by e and look at the result:', '<b>الشحنة دي ممكنة؟</b> اقسم على e وبص على الناتج:')}
          ${TB('1fr 64px 1fr', A ? [['الشحنة', 'الناتج', 'الحكم'], ['<bdi dir="ltr">4.8 × 10⁻¹⁹ C</bdi>', '3', 'ممكنة'], ['<bdi dir="ltr">4.0 × 10⁻¹⁹ C</bdi>', '2.5', 'مستحيلة']] : [['Charge', 'q / e', 'Verdict'], ['4.8 × 10⁻¹⁹ C', '3', 'allowed'], ['4.0 × 10⁻¹⁹ C', '2.5', 'impossible']])}`),

        page(html`<${Box} kind="exam" title=${t('From the book', 'من الكتاب')}>${mq('b-e', /charge on an electron/)}</${Box}><${Box} kind="exam" title=${prac}>${pq('p-not', /net charge of a free object/)}</${Box}>`),

        page(html`
          <${H2}>${t('Charge that passes: Q = I t', 'الشحنة اللي بتعدّي')}</${H2}>
          ${S('The question bank opens with <b>current</b>, which comes in Lecture 5. You need one line: the charge that passes a cross section in time t.', 'بنك الأسئلة بيبدأ بـ <b>التيار</b>، وده شرحه في المحاضرة 5. يكفيك سطر واحد: الشحنة اللي بتعدّي من مقطع في زمن t.')}
          ${M(tex`Q = I\,t`, tex`1\ \mathrm{C} = 1\ \mathrm{A\cdot s}`)}
          ${Sol(['Q2: a kiloampere·hour is current × time, so it is <b>charge</b>:', 'سؤال 2: الـ kiloampere·hour تيار في زمن، يبقى <b>شحنة</b>:', tex`1000\times3600 = 3.6\times10^{6}\ \mathrm{C}`], ['Q4: 2 A for 2 s:', 'سؤال 4: تيار <bdi dir="ltr">2 A</bdi> لمدة ثانيتين:', tex`Q = 2\times2 = 4\ \mathrm{C}`], ['Q5: electrons in those 4 C:', 'سؤال 5: عدد الـ electrons في الشحنة دي:', tex`n = \dfrac{4}{1.6\times10^{-19}} = 2.5\times10^{19}`])}
          <${Grow} />
          <${Hand} red=${true}>${t('Ampere TIMES second. Never ampere per second.', 'أمبير في ثانية (ضرب)، مش على ثانية.')}</${Hand}>`),

        two(t('Units of charge', 'وحدات الشحنة'), mq('b-coul', /^A coulomb is/), mq('b-kah', /kiloampere/), null, t('Question bank', 'بنك الأسئلة')),
        two(t('Same wire, two questions', 'نفس السلك وسؤالين'), mq('b-4c', /The charge that passes/), mq('b-n', /number of electrons that pass/), null, t('Question bank', 'بنك الأسئلة')),

        page(html`
          <${Interview} title=${t('An electron speaks', 'الإلكترون بيتكلم')} sub=${t('Our interview. The facts are the lecture\'s.', 'الحوار من عندنا، والمعلومات من المحاضرة.')} lines=${A ? [
            ['إحنا', 'ممكن ناخد نص إلكترون؟'], ['هو', 'مستحيل. يا آخدني كلي يا بلاش. الشحنة <b>quantized</b>.'],
            ['إحنا', 'شحنتك كام؟'], ['هو', 'سالب واحد وستة من عشرة في عشرة أس سالب 19: <span class="ltr">−1.6 × 10⁻¹⁹ C</span>'],
            ['إحنا', 'والدعك بيعمل منك نسخ جديدة؟'], ['هو', 'لأ، بينقلني بس. الشحنة <b>محفوظة</b>.'],
            ['إحنا', 'والـ proton أقوى منك؟'], ['هو', 'شحنته قد شحنتي بالظبط، بس موجبة.']
          ] : [
            ['Us', 'Can we have half an electron?'], ['Him', 'Never. All of me or nothing: charge is <b>quantized</b>.'],
            ['Us', 'Your charge?'], ['Him', '−1.6 × 10⁻¹⁹ C. Learn the <b>negative</b> power.'],
            ['Us', 'Does rubbing make new copies of you?'], ['Him', 'No, it only moves me. Charge is <b>conserved</b>.'],
            ['Us', 'Is the proton stronger than you?'], ['Him', 'His charge has exactly my size. Only the sign is different.']
          ]} />
          <${Grow} />
          <${Hand}>${t('Conserved = not created. Quantized = whole packets.', 'محفوظة يعني مش بتتخلق. ومكممة يعني باكتات كاملة.')}</${Hand}>`),

        page(html`
          <${H1}>${t("Coulomb's law", 'قانون كولوم')}</${H1}>
          ${S('The attraction or repulsion between any two charged objects is an <b>electric force</b>, also called the <b>Coulomb force</b>. Its magnitude between two <b>point charges</b>:', 'التجاذب أو التنافر بين أي جسمين مشحونين <b>قوة كهربية</b>، واسمها كمان <b>Coulomb force</b>. ومقدارها بين <b>شحنتين نقطيتين</b>:')}
          ${M(tex`F_e = k_e\,\dfrac{|q_1||q_2|}{r^2}`)}
          <${Def}>${X('The electric force is <b>proportional to the product of the charges</b>, q₁ and q₂, on the two particles and <b>inversely proportional to the square of the separation r</b> between the charges and <b>directed along the line joining them</b>.', 'طردي مع <b>حاصل ضرب</b> الشحنتين، وعكسي مع <b>مربع المسافة</b>، وعلى الخط الواصل بينهم.<span class="ltr">"proportional to the product of the charges ... and inversely proportional to the square of the separation r between the charges and directed along the line joining them"</span>')}</${Def}>
          <${Grow} />
          <${Hand} red=${true}>${t('Learn this statement word for word.', 'احفظ النص ده بالإنجليزي كلمة كلمة.')}</${Hand}>`, t("Coulomb's law", 'قانون كولوم')),

        page(html`
          <${H2}>${t('The constants and the units', 'الثوابت والوحدات')}</${H2}>
          ${M(tex`k_e = 8.99\times10^{9}\ \mathrm{N\cdot m^2/C^2}`, tex`k_e = \dfrac{1}{4\pi\varepsilon_0}`, tex`\varepsilon_0 = 8.8542\times10^{-12}\ \dfrac{\mathrm{C^2}}{\mathrm{N\cdot m^2}}`)}
          ${S('k<sub>e</sub> is the <b>Coulomb constant</b>; its value depends on the choice of units. ε₀ (Greek epsilon) is the <b>permittivity of free space</b>. The SI unit of charge is the <b>coulomb (C)</b>.', 'الأول هو <b>ثابت كولوم</b>، وقيمته بتعتمد على الوحدات. والرمز ε₀ (إبسلون) اسمه <b>permittivity of free space</b>. ووحدة الشحنة هي الـ <b>coulomb</b>.')}
          ${TB('1fr 1fr 1fr', [['1 µC', '1 nC', '1 cm'], ['10⁻⁶ C', '10⁻⁹ C', '10⁻² m']].map(r => r.map(c => `<bdi dir="ltr">${c}</bdi>`)))}
          <${Grow} />
          <${Hand} red=${true}>${t('Convert to C and m before you substitute.', 'حوّل لكولوم ومتر قبل ما تعوّض.')}</${Hand}>`),

        page(html`<${Fig} name="ph-coulomb" head=${t('Play with q₁, q₂ and r', 'العب في الشحنات والمسافة')} />`),

        page(html`
          <${H2}>${t('Three traps in one law', 'تلات فخاخ في قانون واحد')}</${H2}>
          <${UL} items=${A ? ['<b>الإشارات</b>: عوّض بالمقدار من غير إشارة. الإشارة بتقول تجاذب ولا تنافر بس.', 'القانون فيه <b>حاصل ضرب</b> الشحنتين، مش <b>مجموعهم</b> أبدًا.', 'المسافة عليها <b>تربيع</b>. اختيار من غير square غلط.'] : ['<b>Signs.</b> Use the sizes |q|. Signs only decide attraction or repulsion.', 'The law has the <b>product</b> of the charges, never their <b>sum</b>.', 'r is <b>squared</b>. A choice without "square" is wrong.']} />
          <${Box} kind="exam" title=${t('Question bank', 'بنك الأسئلة')}>${mq('b-prod', /force of attraction or repulsion between two point charges is directly proportional to:/)}</${Box}>`),

        page(html`<${H2}>${t('Inversely to what?', 'عكسي مع إيه؟')}</${H2}><${Box} kind="exam">${mq('e-inv1', /two-point charges on each other is inversely/)}</${Box}>
          <${Hand}>${t('Read one word first: inversely, or directly?', 'اقرا كلمة واحدة الأول: inversely ولا directly؟')}</${Hand}>`),
        page(html`<${H2}>${t('Directly to what?', 'طردي مع إيه؟')}</${H2}><${Box} kind="exam">${mq('e-dir', /two point charges on each other is directly/)}</${Box}>
          <${Hand}>${t('Same four choices, another word, another answer.', 'نفس الاختيارات، كلمة اتغيّرت، والإجابة اتغيّرت.')}</${Hand}>`),
        page(html`<${H2}>${t('It came again and again', 'اتكرر كتير')}</${H2}><${Box} kind="exam">${mq('e-inv2', /two point charges on each other is inversely/)}</${Box}>
          <${Hand}>${t('The places changed, the answer did not.', 'أماكن الاختيارات اتغيّرت، والإجابة هي هي.')}</${Hand}>`),

        page(html`<${H2}>${t('The word they change: sum', 'الكلمة اللي بيغيّروها: sum')}</${H2}><${Box} kind="exam">${mq('e-sum', /directly proportional to the sum/)}</${Box}>`),
        page(html`<${H2}>${t('And the full statement', 'والنص الكامل')}</${H2}><${Box} kind="exam">${mq('e-law', /^Coulomb's Law state/)}</${Box}>
          <${Hand}>${t('Product and square: both words are there.', 'فيها product وفيها square: الاتنين موجودين.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Example 1.1: the hydrogen atom', 'مثال 1.1: ذرة الهيدروجين')}</${H2}>
          ${S('The electron and proton are about 5.3 × 10<sup>−11</sup> m apart. Find the magnitude of the electric force.', 'بين الإلكترون والبروتون <bdi dir="ltr">5.3 × 10<sup>−11</sup> m</bdi>. هات مقدار القوة الكهربية.')}
          <${Svg} h=${76} label="A proton and an electron attract each other, 5.3 times ten to the minus 11 metres apart">
            ${Dash('M64 28H264')}${Vec(78, 28, 48, 0)}${Vec(250, 28, -48, 0)}${Ball(64, 28, 1)}${Ball(264, 28, -1)}${tx(38, 33, '+e', 'm')}${tx(292, 33, '−e', 'm')}${tx(164, 66, 'r = 5.3 × 10⁻¹¹ m', 'm')}</${Svg}>
          ${Sol(['Both charges have the size e:', 'الشحنتين مقدارهم e:', tex`F_e = k_e\,\dfrac{e^2}{r^2}`], ['Substitute:', 'عوّض:', tex`F_e = 8.99\times10^9\,\dfrac{(1.6\times10^{-19})^2}{(5.3\times10^{-11})^2}`], ['Result, an attraction:', 'الناتج، وهي تجاذب:', tex`F_e = 8.2\times10^{-8}\ \mathrm{N}`])}
          <${Grow} />
          <${Hand} red=${true}>${t('Forget the square of r and the power comes out wrong.', 'لو نسيت تربّع المسافة، الأس هيطلع غلط.')}</${Hand}>`, t('With numbers', 'بالأرقام')),

        page(html`<${H2}>${t('The bank asks it too', 'البنك سأل نفس السؤال')}</${H2}><${Box} kind="exam" title=${t('Question bank Q3', 'بنك الأسئلة س3')}>${mq('b-hyd', /hydrogen atom/)}</${Box}>`),

        page(html`<${H2}>${t('Centimeters first', 'السنتيمتر الأول')}</${H2}><${Box} kind="exam" title=${t('Question bank Q11', 'بنك الأسئلة س11')}>${mq('b-150', /150 cm/)}</${Box}>
          <${Reveal} id="q11" label=${t('Show the solution', 'ورّيني الحل')}>${M(tex`r = 150\ \mathrm{cm} = 1.5\ \mathrm{m}`, tex`F = \dfrac{8.99\times10^9(10\times10^{-6})(5\times10^{-6})}{(1.5)^2}`, tex`F = 0.2\ \mathrm{N}`)}</${Reveal}>`),

        page(html`
          <${H2}>${t('Two equal charges, but how big?', 'شحنتين متساويتين، قيمتهم كام؟')}</${H2}>
          ${M(tex`F = \dfrac{k_e q^2}{r^2}`, tex`q = r\,\sqrt{\dfrac{F}{k_e}}`)}
          ${Sol(['<b>Bank Q12.</b> 0.1 N at 50 cm = 0.5 m:', '<b>سؤال 12.</b> القوة <bdi dir="ltr">0.1 N</bdi> والمسافة <bdi dir="ltr">0.5 m</bdi>:', tex`q = 0.5\,\sqrt{\dfrac{0.1}{8.99\times10^9}}`, tex`q = 1.7\times10^{-6}\ \mathrm{C}`], ['<b>Bank Q6.</b> 4.0 N at 2.0 m:', '<b>سؤال 6.</b> القوة <bdi dir="ltr">4.0 N</bdi> والمسافة <bdi dir="ltr">2.0 m</bdi>:', tex`q = 2.0\,\sqrt{\dfrac{4.0}{8.99\times10^9}}`, tex`q = 4.2\times10^{-5}\ \mathrm{C}`])}
          <${Grow} />
          <${Box} kind="watch">${S('Under Q6 the printed key says "A", but the choice highlighted in the same file is C, and <b>C is right</b> ‡.', 'تحت سؤال 6 مطبوع إن الإجابة A، لكن المتعلّم عليه في نفس الملف هو C، و <b>C هو الصح</b> ‡.')}</${Box}>`),

        two(t('Find the charge', 'هات الشحنة'), mq('b-01', /force of 0\.1 N/), mq('b-4n', /magnitude 4\.0 N/), null, t('Question bank Q12 and Q6', 'بنك الأسئلة س12 و س6')),

        page(html`<${Fig} name="ph-inverse-square" head=${t('Farther means much weaker', 'أبعد يعني أضعف بكتير')} />`, t('Inverse square', 'التربيع العكسي')),

        page(html`
          <${H2}>${t('No numbers? Use ratios', 'مفيش أرقام؟ استخدم النسب')}</${H2}>
          ${S('New force = old force × (change of q₁q₂) ÷ (change of r)<b>²</b>.', 'القوة الجديدة = القديمة × تغيّر حاصل الضرب ÷ <b>مربع</b> تغيّر المسافة.')}
          <${Pick} id="rt" opts=${TIMES} items=${RATIO} ask=${['The force becomes...', 'القوة بقت كام؟']} />`),

        page(html`<${H2}>${t('Now without help', 'دلوقتي لوحدك')}</${H2}><${Box} kind="exam" title=${t('Question bank Q9', 'بنك الأسئلة س9')}>${mq('b-trip', /is tripled/)}</${Box}>
          <${Box} kind="brain">${S('Turn it round: at what distance is the force 16 times as large?', 'اقلبها: على أنهي مسافة القوة تبقى 16 ضعف؟')}
            <${Reveal} id="r16"><${Hand}>${t('At r/4, because 4² = 16.', html`على ربع المسافة، لأن <bdi dir="ltr">4² = 16</bdi>`)}</${Hand}></${Reveal}></${Box}>`),
        two(t('Two more', 'اتنين كمان'), pq('p-half', /distance between them is halved/), pq('p-38', /3 µC and 8 µC/), null, prac),

        page(html`
          <${H1}>${t('Force is a vector', 'القوة متجه')}</${H1}>
          ${S('It has a size and a direction. The force exerted <b>by q₁ on q₂</b> is written:', 'ليها مقدار واتجاه. القوة من q₁ <b>على</b> q₂ بتتكتب كده:')}
          ${M(tex`\vec F_{12} = k_e\,\dfrac{q_1q_2}{r^2}\,\hat r_{12}`)}
          ${S('r̂₁₂ is a <b>unit vector directed from q₁ to q₂</b>. In this form the charges <b>keep their signs</b>.', 'الرمز r̂₁₂ <b>متجه وحدة من q₁ لـ q₂</b>. وفي الصيغة دي بس الشحنات بتتحط <b>بإشاراتها</b>.')}
          ${S('<b>Reading the subscripts:</b> the second number is the charge that <b>feels</b> the force. So F₂₁ is the force by q₂ <b>on</b> q₁, and:', '<b>قراءة الأرقام:</b> الرقم التاني هو الشحنة اللي <b>بتتأثر</b>. يبقى F₂₁ هي القوة من q₂ <b>على</b> q₁، و:')}
          ${M(tex`\vec F_{21} = -\vec F_{12}`)}
          ${S('Equal in magnitude, opposite in direction, <b>even when the two charges have different sizes</b>.', 'نفس المقدار وعكس الاتجاه، <b>حتى لو الشحنتين مش قد بعض</b>.')}`, t('Vector form', 'القوة كمتجه')),

        page(html`<${Fig} name="ph-force-pair" head=${t('Figure 1.2: like and unlike charges', 'شكل 1.2: متشابهين ومختلفين')} />`),

        page(html`
          <${H2}>${t('What the sign of q₁q₂ tells you', 'إشارة حاصل الضرب بتقول إيه')}</${H2}>
          ${TB('1fr 1fr 1fr', A ? [['حاصل الضرب', 'القوة', 'كل سهم'], ['موجب', 'تنافر', 'بعيد عن التانية'], ['سالب', 'تجاذب', 'ناحية التانية']] : [['q₁q₂', 'Force', 'Each arrow'], ['positive', 'repulsive', 'away from the other'], ['negative', 'attractive', 'toward the other']])}
          ${S('This is only the <b>relative</b> direction. The <b>absolute</b> direction depends on where the other charge is.', 'ده الاتجاه <b>النسبي</b> بس. الاتجاه <b>الحقيقي</b> يمين ولا شمال بيتحدد من مكان الشحنة التانية.')}
          <${Svg} h=${74} label="Two positive charges on the x axis: the force on q1 points to minus x and the force on q2 to plus x">
            ${Dash('M100 30H228')}${Vec(87, 30, -46, 0)}${Vec(241, 30, 46, 0)}${Ball(100, 30, 1)}${Ball(228, 30, 1)}${tx(100, 64, 'q₁', 'm')}${tx(228, 64, 'q₂', 'm')}${tx(48, 64, 'F₂₁: −x', 'm k')}${tx(282, 64, 'F₁₂: +x', 'm k')}</${Svg}>
          ${S('Here q₁q₂ is positive for <b>both</b> forces, yet one points in +x and the other in −x.', 'هنا حاصل الضرب موجب <b>للقوتين</b>، ومع ذلك واحدة ناحية x الموجب والتانية ناحية السالب.')}
          <${Grow} />
          <${Hand}>${t('So draw the arrows. Do not trust the sign alone.', 'ارسم الأسهم دايمًا، ومتعتمدش على الإشارة لوحدها.')}</${Hand}>`),

        page(html`<${H2}>${t('Big charge, small charge', 'شحنة كبيرة وشحنة صغيرة')}</${H2}><${Box} kind="exam" title=${prac}>${pq('p-110', /1 µC charge and a 10/)}</${Box}>
          <${Talk} who="elec">${X('That one is ten times bigger. It must push me harder!', 'دي أكبر مني عشر مرات. أكيد بتزقني أجمد!')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('One product, one distance: one size for both forces.', 'حاصل ضرب واحد ومسافة واحدة: مقدار واحد للقوتين.')}</${Talk}>`),
        page(html`<${H2}>${t('Read the vector form', 'اقرا صيغة المتجه')}</${H2}><${Box} kind="exam" title=${prac}>${pq('p-neg', /is negative\. This means/)}</${Box}>`),

        page(html`
          <${H1}>${t('Many charges, one resultant', 'شحنات كتير ومحصلة واحدة')}</${H1}>
          <${Def}>${X('The <b>resultant force</b> on q₁ is the <b>vector sum of all the forces exerted on it by the other charges</b>.', 'المحصلة على q₁ هي <b>الجمع الاتجاهي</b> لكل القوى اللي عليها من باقي الشحنات.<span class="ltr">"the vector sum of all the forces exerted on it by other charges"</span>')}</${Def}>
          ${S('With four charges:', 'لو معانا 4 شحنات:')}
          ${M(tex`\vec F_1 = \vec F_{21} + \vec F_{31} + \vec F_{41}`)}
          ${S('Each pair still follows Coulomb\'s law. Size and angle:', 'كل اتنين لسه بقانون كولوم. والمقدار والزاوية:')}
          ${M(tex`F = \sqrt{F_x^2 + F_y^2}`, tex`\tan\theta = \dfrac{F_y}{F_x}`)}
          <${Grow} />
          <${Box} kind="watch">${S('Never add the sizes directly, unless the forces are on <b>one line in the same direction</b>.', 'أوعى تجمع المقادير على طول، إلا لو القوى على <b>خط واحد وفي نفس الاتجاه</b>.')}</${Box}>`, t('Resultant force', 'محصلة القوى')),

        page(html`
          <${H2}>${t('Seven steps for every problem', 'سبع خطوات لأي مسألة')}</${H2}>
          ${Sol(['Mark the charge that <b>feels</b> the force.', 'حدد الشحنة <b>اللي عليها</b> القوة.'], ['Find each distance and convert the units.', 'هات كل مسافة وحوّل الوحدات.'], ['Find the size of each force with |q|, no signs.', 'احسب مقدار كل قوة من غير إشارات.'], ['Draw each arrow: <b>away</b> from a like charge, <b>toward</b> an unlike one.', 'ارسم كل سهم: <b>بعيد</b> عن الشبيهة، و <b>ناحية</b> المختلفة.'], ['Split into x and y, with their signs.', 'حلّل على x و y بالإشارات.'], ['Add the x parts, then the y parts.', 'اجمع الـ x لوحدها، والـ y لوحدها.'], ['Write the answer as a vector:', 'اكتب الناتج كمتجه:', tex`\vec F = F_x\,\hat i + F_y\,\hat j`])}
          <${Grow} />
          <${Hand}>${t('Angle from the x axis: x takes cos, y takes sin.', 'الزاوية من محور x: الـ x تاخد cos والـ y تاخد sin.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Bank Q8: two pushes at 90°', 'سؤال 8 في البنك: زقتين على 90 درجة')}</${H2}>
          <${Svg} h=${168} label="Three equal positive charges: at the origin, on the x axis and on the y axis. The one at the origin is pushed left and down">
            ${Wire('M110 160V12M104 22L110 12L116 22M30 104H306M296 98l10 6l-10 6')}${Vec(97, 104, -48, 0)}${Vec(110, 117, 0, 40)}${Vec(101, 113, -44, 40, 'r')}
            ${Ball(110, 104, 1)}${Ball(260, 104, 1)}${Ball(110, 34, 1)}${tx(260, 134, '2 µC', 'm')}${tx(128, 39, '2 µC')}${tx(126, 134, '2 µC')}${tx(186, 96, '2 m', 'm')}${tx(72, 72, '2 m')}${tx(56, 92, 'F', 'm k')}${tx(28, 162, 'F√2', 'r')}</${Svg}>
          ${Sol(['Each push on the one at the origin:', 'كل زقة على اللي في الأصل:', tex`F = \dfrac{8.99\times10^9(2\times10^{-6})^2}{2^2}`, tex`F = 9.0\times10^{-3}\ \mathrm{N}`], ['One is along −x and one along −y, so they are perpendicular:', 'واحدة شمال وواحدة تحت، يعني متعامدتين:', tex`\sqrt2\,(9.0\times10^{-3}) = 1.3\times10^{-2}\ \mathrm{N}`])}
          <${Grow} />
          <${Hand} red=${true}>${t('Times √2, not times 2.', 'اضرب في جذر 2، مش في 2.')}</${Hand}>`),

        page(html`<${H2}>${t('The question itself', 'السؤال نفسه')}</${H2}><${Box} kind="exam" title=${t('Question bank Q8', 'بنك الأسئلة س8')}>${mq('b-3p', /charge of 2 µC is placed at the origin/)}</${Box}>`),

        page(html`
          <${H1}>${t('Where is the force zero?', 'فين القوة تبقى صفر؟')}</${H1}>
          ${S('Two fixed charges of the <b>same sign</b>, and a third one somewhere. For zero net force the two forces on it must be <b>equal</b> and <b>opposite</b>.', 'شحنتين ثابتين <b>نفس الإشارة</b>، وتالتة في أي مكان. عشان المحصلة عليها تبقى صفر، لازم القوتين يبقوا <b>متساويتين</b> و <b>عكس بعض</b>.')}
          ${TB('1fr 1fr', A ? [['الشحنتين', 'نقطة الصفر'], ['متساويتين تمامًا', '<b>في النص</b> بالظبط: المسافتين متساويتين فالقوتين متساويتين'], ['مش متساويتين', 'برضه بينهم، بس <b>أقرب للأصغر</b>']] : [['The two charges', 'Zero point'], ['identical', '<b>midway</b> between them: equal distances, equal forces'], ['unequal', 'still between them, but <b>closer to the smaller</b>']])}
          <${Box} kind="brain">${S('Why closer to the smaller one?', 'ليه أقرب للأصغر؟')}
            <${Reveal} id="why"><${Hand}>${t('It is weaker, so it needs a shorter distance to match the big one.', 'لأنها أضعف، فمحتاجة مسافة أقل عشان تساوي الكبيرة.')}</${Hand}></${Reveal}></${Box}>
          <${Grow} />
          <${Hand}>${t('The third charge can have any size and any sign.', 'الشحنة التالتة أي قيمة وأي إشارة.')}</${Hand}>`, t('Zero point', 'نقطة الصفر')),

        page(html`<${H2}>${t('Long choices, short answer', 'اختيارات طويلة وإجابة قصيرة')}</${H2}><${Box} kind="exam">${mq('e-mid', /it must be placed:/)}</${Box}>`),
        page(html`<${H2}>${t('The same idea as True or False', 'نفس الفكرة صح وغلط')}</${H2}><${Box} kind="exam">${mq('e-midtf', /must be placed midway/)}</${Box}>
          <${Hand}>${t('The word "identical" makes it true.', 'كلمة identical هي اللي بتخليها صح.')}</${Hand}>`),

        page(html`<${Fig} name="ph-right-triangle" head=${t('Example 1.2: watch the arrows', 'مثال 1.2: تابع الأسهم')} />`, t('Worked problems', 'مسائل محلولة')),

        page(html`
          <${H2}>${t('Example 1.2 on paper: the two forces', 'مثال 1.2 على الورق: القوتين')}</${H2}>
          ${S('q₁ = q₃ = 5 µC, q₂ = −2 µC, a = 0.1 m. Find the resultant force on q₃. (Exam January 2022/23.)', 'المعطيات: <span class="ltr">q₁ = q₃ = 5 µC, q₂ = −2 µC, a = 0.1 m</span>هات المحصلة على q₃. (جت في امتحان يناير 2022/23.)')}
          ${Sol(['q₂ on q₃: attraction, toward −x:', 'من q₂ على q₃: تجاذب ناحية x السالب:', tex`F_{23} = \dfrac{8.99\times10^9(2\times10^{-6})(5\times10^{-6})}{(0.1)^2}`, tex`F_{23} = 9\ \mathrm{N}`], ['q₁ on q₃: repulsion at 45°, distance √2 a:', 'من q₁ على q₃: تنافر بزاوية 45، والمسافة <bdi dir="ltr">√2 a</bdi>:', tex`F_{13} = \dfrac{8.99\times10^9(5\times10^{-6})(5\times10^{-6})}{(\sqrt2\times0.1)^2}`, tex`F_{13} = 11\ \mathrm{N}`])}
          <${Grow} />
          <${Box} kind="watch">${S('The slide and the book print q₂ = 2 µC <b>without the minus sign</b>, and the book prints a² under F₁₃. The figure shows −2 µC, and the distance is √2 a ‡.', 'السلايد والكتاب كاتبين q₂ <b>من غير السالب</b>، والكتاب كاتب a² تحت القوة التانية. الرسمة فيها <bdi dir="ltr">−2 µC</bdi>، والمسافة <bdi dir="ltr">√2 a</bdi> ‡.')}</${Box}>`),

        page(html`
          <${H2}>${t('Example 1.2 on paper: add them', 'مثال 1.2 على الورق: اجمع')}</${H2}>
          ${Sol(['Components of F₁₃ (from 11.24 N):', 'مركبات F₁₃ (من <bdi dir="ltr">11.24 N</bdi>):', tex`F_{13x} = F_{13}\cos45^\circ = 7.9\ \mathrm{N}`, tex`F_{13y} = F_{13}\sin45^\circ = 7.9\ \mathrm{N}`], ['Add the x parts:', 'اجمع الـ x:', tex`F_{3x} = 7.9 + (-9) = -1.1\ \mathrm{N}`], ['Add the y parts:', 'اجمع الـ y:', tex`F_{3y} = 7.9 + 0 = 7.9\ \mathrm{N}`], ['Write the vector:', 'اكتب المتجه:', tex`\vec F_3 = (-1.1\,\hat i + 7.9\,\hat j)\ \mathrm{N}`])}
          <${Grow} />
          <${Box} kind="relax">${S('Got (−1.04 î + 7.95 ĵ) N, size 8.0 N? That is the same answer without rounding in the middle.', 'طلع معاك <bdi dir="ltr">(−1.04 î + 7.95 ĵ) N</bdi> ومقدارها <bdi dir="ltr">8.0 N</bdi>؟ دي نفس الإجابة من غير تقريب في النص.')}</${Box}>`),

        page(html`<${Fig} name="ph-axes-5nc" head=${t('Which charge do they ask about?', 'بيسألوا على أنهي شحنة؟')} />`),

        page(html`
          <${H2}>${t('Sheet 1 Q5: the force on 5 nC', html`شيت 1 س5: القوة على <bdi dir="ltr">5 nC</bdi>`)}</${H2}>
          ${S('5 nC at the origin, 6 nC on +x at 0.300 m, −3 nC on −y at 0.100 m.', 'عندنا <bdi dir="ltr">5 nC</bdi> في الأصل، و <bdi dir="ltr">6 nC</bdi> على x على بعد <bdi dir="ltr">0.300 m</bdi>، و <bdi dir="ltr">−3 nC</bdi> تحت على بعد <bdi dir="ltr">0.100 m</bdi>.')}
          ${Sol(['From 6 nC: repulsion, to the left:', 'من الـ <bdi dir="ltr">6 nC</bdi>: تنافر، ناحية الشمال:', tex`F_{21} = \dfrac{8.99\times10^9(5\times10^{-9})(6\times10^{-9})}{(0.3)^2}`, tex`F_{21} = 2.99\times10^{-6}\ \mathrm{N}`], ['From −3 nC: attraction, down:', 'من الـ <bdi dir="ltr">−3 nC</bdi>: تجاذب، لتحت:', tex`F_{31} = \dfrac{8.99\times10^9(5\times10^{-9})(3\times10^{-9})}{(0.1)^2}`, tex`F_{31} = 1.35\times10^{-5}\ \mathrm{N}`], ['Nothing to split. Size 1.38 × 10⁻⁵ N:', 'مفيش تحليل. والمقدار <bdi dir="ltr">1.38 × 10⁻⁵ N</bdi>:', tex`F_{x} = -2.99\times10^{-6}\ \mathrm{N}`, tex`F_{y} = -1.35\times10^{-5}\ \mathrm{N}`])}
          <${Grow} />
          <${Hand} red=${true}>${t('The slide cuts it to 1.34. Exact: 1.3485 ‡', html`السلايد كاتبها 1.34، والدقيقة <bdi dir="ltr">1.3485</bdi> ‡`)}</${Hand}>`),

        page(html`
          <${H2}>${t('Same figure, exam question: on −3 nC', html`نفس الرسمة في الامتحان: على <bdi dir="ltr">−3 nC</bdi>`)}</${H2}>
          ${S('Exam January 2024/25.', 'امتحان يناير 2024/25.')}
          ${Sol(['From 5 nC: attraction, straight up:', 'من الـ <bdi dir="ltr">5 nC</bdi>: تجاذب، لفوق على طول:', tex`F_1 = 1.35\times10^{-5}\ \mathrm{N}`], ['The 6 nC is on the hypotenuse:', 'الـ <bdi dir="ltr">6 nC</bdi> على الوتر:', tex`r = \sqrt{0.3^2+0.1^2} = 0.316\ \mathrm{m}`], ['It attracts, right and up (r² = 0.100):', 'بتشدها لفوق ويمين (مربع المسافة 0.100):', tex`F_2 = \dfrac{8.99\times10^9(6\times10^{-9})(3\times10^{-9})}{0.100}`, tex`F_2 = 1.62\times10^{-6}\ \mathrm{N}`], ['Split it:', 'حلّلها:', tex`F_{2x} = F_2\,\dfrac{0.300}{0.316} = 1.54\times10^{-6}`, tex`F_{2y} = F_2\,\dfrac{0.100}{0.316} = 0.51\times10^{-6}`], ['Add, in newtons:', 'اجمع بالنيوتن:', tex`F_x = 1.54\times10^{-6}`, tex`F_y = 1.40\times10^{-5}`])}`),

        page(html`<${Fig} name="ph-zero-point" head=${t('Example 1.3: find the zero point', 'مثال 1.3: دوّر على نقطة الصفر')} />`),

        page(html`
          <${H2}>${t('Example 1.3 on paper', 'مثال 1.3 على الورق')}</${H2}>
          ${S('15 µC at x = 2.00 m and 6 µC at the origin. The resultant on the negative q₃ is zero. Where is it?', 'عندنا <bdi dir="ltr">15 µC</bdi> عند <bdi dir="ltr">x = 2.00 m</bdi>، و <bdi dir="ltr">6 µC</bdi> في الأصل، و q₃ سالبة والمحصلة عليها صفر. هي فين؟')}
          ${Sol(['Both attract q₃, in opposite directions between them:', 'الاتنين بيشدوها، وفي النص الشدتين عكس بعض:', tex`k_e\,\dfrac{|q_2||q_3|}{x^2} = k_e\,\dfrac{|q_1||q_3|}{(2-x)^2}`], ['k<sub>e</sub> and q₃ cancel:', 'الثابت و q₃ بيروحوا:', tex`\dfrac{6}{x^2} = \dfrac{15}{(2-x)^2}`], ['Square root of both sides:', 'خد الجذر للطرفين:', tex`\dfrac{2-x}{x} = \sqrt{\dfrac{15}{6}} = 1.581`], ['Solve:', 'حل:', tex`x = \dfrac{2}{2.581} = 0.775\ \mathrm{m}`])}
          <${Grow} />
          <${Hand}>${t('The book writes 0.77 m.', html`الكتاب كاتبها <bdi dir="ltr">0.77 m</bdi>`)}</${Hand}>`),

        page(html`
          <${H2}>${t('After the answer', 'بعد ما طلع الناتج')}</${H2}>
          <${UL} items=${A ? ['المعادلة ليها حل تاني <bdi dir="ltr">x = −3.44 m</bdi> و <b>مرفوض</b>: هناك القوتين في نفس الاتجاه فبيتجمعوا.', 'المكان <b>أقرب للأصغر</b>، و q₃ بمقدارها وإشارتها مش بتغيّره.', 'أخطاء مطبعية في الكتاب ‡: مسمّي الـ <bdi dir="ltr">6 µC</bdi> باسم q₁ وهي q₂، وفي آخر سطر كاتب <bdi dir="ltr">|q₃|/a²</bdi> والمقصود <bdi dir="ltr">|q₂|/x²</bdi>.'] : ['The other root, x = −3.44 m, is <b>rejected</b>: there both forces point the same way (+x) and cannot cancel.', 'The point is <b>closer to the smaller charge</b>, and the size and sign of q₃ do not move it.', 'Misprints in the book ‡: it calls the 6 µC charge q₁ again (it is q₂), and the last line prints |q₃|/a² where |q₂|/x² is meant.']} />
          <${Talk} who="elec">${X('Two roots, and I can only sit at one of them?', 'حلّين، وأنا أقعد في واحد بس؟')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('Yes. Always ask: are the forces opposite there?', 'أيوه. اسأل دايمًا: هناك القوتين عكس بعض؟')}</${Talk}>`),

        page(html`
          <${H1}>${t('Sheet 1, solved', 'شيت 1 محلول')}</${H1}>
          ${S('<b>Q1.</b> Two protons, 3.80 × 10<sup>−10</sup> m apart. (a) The electric force? (b) Compare it with gravity.', '<b>س1.</b> بروتونين بينهم <bdi dir="ltr">3.80 × 10<sup>−10</sup> m</bdi>. (a) القوة الكهربية؟ (b) قارنها بالجاذبية.')}
          ${Sol(['Electric, a repulsion:', 'الكهربية، وهي تنافر:', tex`F_e = \dfrac{8.99\times10^9(1.60\times10^{-19})^2}{(3.80\times10^{-10})^2}`, tex`F_e = 1.59\times10^{-9}\ \mathrm{N}`], ['Gravitational, m = 1.67 × 10⁻²⁷ kg:', 'الجاذبية، والكتلة <bdi dir="ltr">1.67 × 10⁻²⁷ kg</bdi>:', tex`F_g = \dfrac{G m_1 m_2}{r^2}`, tex`F_g = \dfrac{6.67\times10^{-11}(1.67\times10^{-27})^2}{(3.80\times10^{-10})^2}`, tex`F_g = 1.29\times10^{-45}\ \mathrm{N}`], ['Ratio:', 'النسبة:', tex`F_e/F_g = 1.24\times10^{36}`])}
          <${Grow} />
          <${Hand}>${t('Gravity between particles: forget it.', 'الجاذبية بين الجسيمات ولا حاجة.')}</${Hand}>`, t('Sheet 1', 'شيت 1')),

        page(html`
          <${H2}>${t('Q1 (c): when would they be equal?', 'س1 (c): إمتى يتساووا؟')}</${H2}>
          ${S('What charge-to-mass ratio makes the electric and gravitational forces between two such particles equal?', 'نسبة الشحنة للكتلة تبقى كام عشان القوة الكهربية تساوي الجاذبية بين جسيمين زي بعض؟')}
          ${Sol(['Set them equal; r² cancels:', 'ساويهم، ومربع المسافة بيروح:', tex`k_e q^2 = G m^2`], ['Divide and take the root:', 'اقسم وخد الجذر:', tex`\dfrac{q}{m} = \sqrt{\dfrac{G}{k_e}} = \sqrt{\dfrac{6.67\times10^{-11}}{8.99\times10^9}}`], ['Result:', 'الناتج:', tex`\dfrac{q}{m} = 8.61\times10^{-11}\ \mathrm{C/kg}`])}
          <${Grow} />
          <${Box} kind="watch">${S('In part (b) the solved sheet prints the unit of G with C². It is <b>N·m²/kg²</b> ‡, as part (c) has it.', 'في الجزء (b) حل الشيت كاتب وحدة G بالكولوم. الصح <bdi dir="ltr">N·m²/kg²</bdi> ‡ زي ما هو كاتبها في (c).')}</${Box}>`),

        page(html`
          <${H2}>${t('Q2: two spheres and a wire', 'س2: كورتين وسلك')}</${H2}>
          <${Svg} h=${70} label="Two identical spheres with 12.0 nC and minus 18.0 nC, centres 0.300 m apart">
            ${Dash('M70 26H258')}${Ball(70, 26, 1, 18)}${Ball(258, 26, -1, 18)}${tx(70, 64, '12.0 nC', 'm')}${tx(258, 64, '−18.0 nC', 'm')}${tx(164, 18, '0.300 m', 'm')}</${Svg}>
          ${S('Identical conducting spheres. r is the distance between the <b>centers</b>.', 'كورتين موصلتين متماثلتين. والمسافة بين <b>المركزين</b>.')}
          ${Sol(['(a) Opposite signs, <b>attraction</b>:', 'الجزء (a) إشارتين مختلفتين، <b>تجاذب</b>:', tex`F = \dfrac{8.99\times10^9(12.0\times10^{-9})(18.0\times10^{-9})}{(0.300)^2}`, tex`F = 2.16\times10^{-5}\ \mathrm{N}`], ['(b) After the wire they share the total equally:', 'الجزء (b) بعد السلك الشحنة الكلية بتتقسم بالنص:', tex`q = \dfrac{12.0+(-18.0)}{2} = -3.00\ \mathrm{nC}`], ['Same signs now, <b>repulsion</b>:', 'بقوا نفس الإشارة، <b>تنافر</b>:', tex`F = \dfrac{8.99\times10^9(3.00\times10^{-9})^2}{(0.300)^2}`, tex`F = 8.99\times10^{-7}\ \mathrm{N}`])}`),

        page(html`
          <${H2}>${t('Q3: the bead on the rod', 'س3: الخرزة على القضيب')}</${H2}>
          ${S('Beads 3q at x = 0 and q at x = d are fixed, both positive. A third bead Q slides between them. Where is it in equilibrium? Is it stable?', 'خرزة <bdi dir="ltr">3q</bdi> ثابتة عند الصفر، و q عند d، والاتنين موجبين. خرزة تالتة Q بتتحرك بينهم. فين الاتزان؟ وهل هو مستقر؟')}
          ${Sol(['Equal forces; k<sub>e</sub>, q and Q cancel:', 'ساوي القوتين، والمشترك بيروح:', tex`\dfrac{3}{x^2} = \dfrac{1}{(d-x)^2}`], ['Square root:', 'خد الجذر:', tex`d - x = \dfrac{x}{\sqrt3}`], ['Solve:', 'حل:', tex`x = \dfrac{\sqrt3}{1+\sqrt3}\,d = 0.634\,d`], ['<b>Stable if the third bead is positive</b>: the end it approaches repels it more and pushes it back.', '<b>مستقر لو الخرزة التالتة موجبة</b>: الطرف اللي بتقرّب منه بينافرها أكتر فيرجّعها.'])}
          <${Grow} />
          <${Hand}>${t('0.634 d is nearer q, the smaller one. Good.', 'المكان أقرب لـ q الأصغر. منطقي.')}</${Hand}>`),

        page(html`<${Fig} name="ph-bead" head=${t('Q3: push it and see', 'س3: حرّكها وشوف')} />`),
        page(html`<${Fig} name="ph-equilateral" head=${t('Q4 and Q6: one triangle, two questions', 'س4 و س6: مثلث واحد وسؤالين')} />`),

        page(html`
          <${H2}>${t('Q4 on paper: the force on 7 µC', html`س4 على الورق: القوة على <bdi dir="ltr">7 µC</bdi>`)}</${H2}>
          ${S('Side 0.50 m: 2 µC at the origin, −4 µC on +x, 7 µC at the top.', 'الضلع <bdi dir="ltr">0.50 m</bdi>: في الأصل <bdi dir="ltr">2 µC</bdi>، وعلى x <bdi dir="ltr">−4 µC</bdi>، وفوق <bdi dir="ltr">7 µC</bdi>.')}
          ${Sol(['From 2 µC, up and right:', 'من الـ <bdi dir="ltr">2 µC</bdi>، لفوق ويمين:', tex`F_1 = \dfrac{8.99\times10^9(7\times10^{-6})(2\times10^{-6})}{(0.5)^2}`, tex`F_1 = 0.503\ \mathrm{N}`], ['From −4 µC, twice as strong, down and right:', 'من الـ <bdi dir="ltr">−4 µC</bdi>، الضعف، لتحت ويمين:', tex`F_2 = 1.01\ \mathrm{N}`], ['Components:', 'المركبات:', tex`F_x = 0.503\cos60^\circ + 1.01\cos60^\circ`, tex`F_x = 0.755\ \mathrm{N}`, tex`F_y = 0.503\sin60^\circ - 1.01\sin60^\circ`, tex`F_y = -0.436\ \mathrm{N}`], ['Size, at 330° (30° below +x):', 'المقدار، بزاوية 330 (30 تحت محور x):', tex`F = \sqrt{0.755^2+0.436^2} = 0.872\ \mathrm{N}`])}`),

        page(html`
          <${H2}>${t('Q4 again: the 2023-24 book asks for −4 µC', html`س4 تاني: كتاب <bdi dir="ltr">2023-24</bdi> عايز <bdi dir="ltr">−4 µC</bdi>`)}</${H2}>
          ${S('The same triangle, but now the force on the <b>−4 µC</b> charge. The other two are positive: both <b>attract</b> it.', 'نفس المثلث، بس المطلوب القوة على <bdi dir="ltr">−4 µC</bdi>. التانيين موجبين: الاتنين <b>بيشدوها</b>.')}
          ${Sol(['From 2 µC, to the left:', 'من الـ <bdi dir="ltr">2 µC</bdi>، شمال:', tex`F_1 = \dfrac{8.99\times10^9(4\times10^{-6})(2\times10^{-6})}{(0.5)^2}`, tex`F_1 = 0.288\ \mathrm{N}`], ['From 7 µC, up and left:', 'من الـ <bdi dir="ltr">7 µC</bdi>، لفوق وشمال:', tex`F_2 = 1.01\ \mathrm{N}`], ['Components:', 'المركبات:', tex`F_x = -0.288 - 1.01\cos60^\circ = -0.791\ \mathrm{N}`, tex`F_y = 1.01\sin60^\circ = 0.872\ \mathrm{N}`], ['Size, at 132° from +x:', 'المقدار، بزاوية 132 من محور x الموجب:', tex`F = 1.18\ \mathrm{N}`])}
          <${Grow} />
          <${Hand}>${t('The book prints no solution. This one is ours.', 'الكتاب مش حاطط حل. ده حلنا.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Q6 on paper: the force on 2 µC', html`س6 على الورق: القوة على <bdi dir="ltr">2 µC</bdi>`)}</${H2}>
          ${S('The same triangle. It came in the exam of August 2022/23.', 'نفس المثلث. وجت في امتحان أغسطس 2022/23.')}
          ${Sol(['From 7 µC, down and left:', 'من الـ <bdi dir="ltr">7 µC</bdi>، لتحت وشمال:', tex`F_{21} = 0.503\ \mathrm{N}`], ['From −4 µC, to the right:', 'من الـ <bdi dir="ltr">−4 µC</bdi>، يمين:', tex`F_{31} = \dfrac{8.99\times10^9(2\times10^{-6})(4\times10^{-6})}{(0.5)^2}`, tex`F_{31} = 0.288\ \mathrm{N}`], ['Components:', 'المركبات:', tex`F_x = 0.288 - 0.503\cos60^\circ = 0.036\ \mathrm{N}`, tex`F_y = -0.503\sin60^\circ = -0.436\ \mathrm{N}`], ['Size, 85° below +x:', 'المقدار، بزاوية 85 تحت محور x:', tex`F = 0.437\ \mathrm{N}`])}
          <${Grow} />
          <${Box} kind="watch">${S('The solved sheet puts <b>cos 60°</b> in F<sub>y</sub> and gets −0.2515 N. Wrong ‡: y takes <b>sin 60°</b>, so −0.436 N.', 'حل الشيت حاطط <b>cos</b> في الـ y وطالع <bdi dir="ltr">−0.2515 N</bdi>. ده غلط ‡: الـ y بتاخد <b>sin</b>، يبقى <bdi dir="ltr">−0.436 N</bdi>.')}</${Box}>`),

        page(html`
          <${H2}>${t('Q7: the symmetric pair', 'س7: شحنتين متماثلتين')}</${H2}>
          ${S('2.00 µC at x = 1.0 m and at x = −1.0 m. At y = 0.5 m: (a) the field E, (b) the force on 3.00 µC.', 'شحنتين <bdi dir="ltr">2.00 µC</bdi> عند <bdi dir="ltr">x = ±1.0 m</bdi>. وعند <bdi dir="ltr">y = 0.5 m</bdi> هات: (a) المجال E، و (b) القوة على <bdi dir="ltr">3.00 µC</bdi>.')}
          <${Svg} h=${150} label="Two equal positive charges on the x axis push a positive charge on the y axis up and outwards; the resultant is straight up">
            ${Wire('M14 118H314M164 138V8')}${Dash('M54 118L164 63L274 118')}${Vec(176, 57, 36, -18)}${Vec(152, 57, -36, -18)}${Vec(164, 50, 0, -40, 'r')}${Ball(54, 118, 1)}${Ball(274, 118, 1)}${Ball(164, 63, 1)}
            ${tx(54, 146, '2.00 µC', 'm')}${tx(274, 146, '2.00 µC', 'm')}${tx(182, 82, '3.00 µC')}${tx(84, 114, 'θ')}</${Svg}>
          ${Sol(['Geometry:', 'المسافة والزاوية:', tex`r^2 = 1.0^2+0.5^2 = 1.25\ \mathrm{m^2}`, tex`\sin\theta = 0.5/1.118 = 0.447`, tex`\theta = 26.6^\circ`], ['The x parts cancel by symmetry; the y parts add.', 'الـ x بيلغي بعضه بالتماثل، والـ y بيتجمع.'])}
          <${Grow} />
          <${Hand}>${t('The field itself is explained in Lecture 2.', 'المجال نفسه شرحه في المحاضرة 2.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Q7: two ways, one answer', 'س7: طريقتين وناتج واحد')}</${H2}>
          ${Sol(['(a) Field of each charge:', 'الجزء (a) مجال كل شحنة:', tex`E = \dfrac{8.99\times10^9(2.00\times10^{-6})}{1.25}`, tex`E = 14\,400\ \mathrm{N/C}`], ['Add the two y parts:', 'اجمع الـ y من الاتنين:', tex`E_y = 2(14\,400)\sin26.6^\circ`, tex`E_y = 1.29\times10^4\ \mathrm{N/C}`], ['(b) Force:', 'الجزء (b) القوة:', tex`F = qE = (3.00\times10^{-6})(1.29\times10^4)`, tex`\vec F = 3.86\times10^{-2}\,\hat j\ \mathrm{N}`], ['Check with Coulomb only, each force:', 'راجع بكولوم بس، كل قوة:', tex`\dfrac{8.99\times10^9(2\times10^{-6})(3\times10^{-6})}{1.25} = 0.0432\ \mathrm{N}`, tex`F_y = 2(0.0432)(0.447) = 3.86\times10^{-2}\ \mathrm{N}`])}
          <${Grow} />
          <${Hand}>${t('Straight up: a positive charge pushed by both.', 'لفوق على طول: الاتنين بيزقوها.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Q8: four charges on a square', 'س8: أربع شحنات على مربع')}</${H2}>
          <${Svg} h=${188} label="Square of side a: 2q top left, q top right, 3q bottom left, 4q bottom right, and the three forces on q">
            ${Wire('M70 74H170V174H70Z')}${Dash('M70 174L170 74')}${Vec(183, 74, 40, 0)}${Vec(170, 61, 0, -52)}${Vec(179, 65, 26, -26, 'r')}${Ball(70, 74, 1)}${Ball(170, 74, 1)}${Ball(70, 174, 1)}${Ball(170, 174, 1)}
            ${tx(48, 79, '2q', 'm')}${tx(48, 179, '3q', 'm')}${tx(190, 179, '4q')}${tx(182, 98, 'q')}${tx(120, 68, 'a', 'm')}${tx(180, 130, 'a')}${tx(230, 79, 'from 2q: 2')}${tx(84, 24, 'from 4q: 4')}${tx(212, 40, 'from 3q: 1.5', 'r')}</${Svg}>
          ${S('The sheet has no solution; this one is ours. All repel. Forces on q in units of k<sub>e</sub>q²/a²: 2 right, 4 up, and 3/2 = 1.5 at 45° (distance √2 a).', 'الشيت مفيهوش حل، فده حلنا. كله تنافر. القوى على q بوحدة <bdi dir="ltr">k<sub>e</sub>q²/a²</bdi>: قيمة 2 يمين، و 4 لفوق، و 1.5 بزاوية 45 لأن المسافة <bdi dir="ltr">√2 a</bdi>.')}
          ${M(tex`F_x = 2 + 1.5\cos45^\circ = 3.06`, tex`F_y = 4 + 1.5\sin45^\circ = 5.06`, tex`F = 5.91\,\dfrac{k_e q^2}{a^2}`)}
          ${S('Direction: 58.8° above the +x axis.', 'الاتجاه: <bdi dir="ltr">58.8°</bdi> فوق محور x الموجب.')}`),

        page(html`
          <${Box} kind="pencil" title=${t('Match the value', 'وصّل القيمة')}>
            <${Match} id="vals" left=${['8.99 × 10⁹', '8.8542 × 10⁻¹²', '1.6 × 10⁻¹⁹ C', '10⁻⁶', '10⁻⁹', 'A·s'].map(x => `<bdi dir="ltr">${x}</bdi>`)} right=${A ? ['الـ nano', 'شحنة الـ proton', 'الـ coulomb', 'ثابت كولوم', 'الـ micro', 'الـ permittivity'] : ['nano', 'charge of a proton', 'coulomb', 'Coulomb constant', 'micro', 'permittivity ε₀']} answer=${[3, 5, 1, 4, 0, 2]} /></${Box}>`, t('Review', 'مراجعة')),

        page(html`
          <${Dumb} qa=${A ? [
            ['ليه منحطش الإشارات في قانون كولوم؟', 'لأنه بيحسب <b>المقدار</b>. الإشارات بتقولك ترسم السهم إزاي.'],
            ['الشحنة الأكبر بتأثر بقوة أكبر؟', 'لأ. القوتين متساويتين دايمًا وعكس بعض.'],
            ['نقطة الصفر بتتغير لو غيّرت الشحنة التالتة؟', 'لأ، لأنها بتروح من طرفي المعادلة.'],
            ['إمتى أضرب في <bdi dir="ltr">√2</bdi>؟', 'لو القوتين <b>متساويتين ومتعامدتين</b> بس.']
          ] : [
            ["Why no signs in Coulomb's law?", 'It gives the <b>magnitude</b>. The signs tell you how to draw the arrow.'],
            ['Does the larger charge exert the larger force?', 'No. The two forces are always equal and opposite.'],
            ['Does the zero point move if I change the third charge?', 'No: that charge cancels from both sides.'],
            ['When do I multiply by √2?', 'Only when the two forces are <b>equal and perpendicular</b>.']
          ]} />`),

        page(html`
          <${Bullets} items=${A ? [
            'المتشابه بيتنافر والمختلف بيتجاذب.', 'الشحنة <b>محفوظة</b>: الدعك بينقل electrons بس.', 'الشحنة <b>مكممة</b>: <span class="ltr">q = ±Ne,  e = 1.6 × 10⁻¹⁹ C</span>', 'عدد الـ electrons: <bdi dir="ltr">n = Q/e</bdi>.', 'قانون كولوم: <span class="ltr">F = kₑ|q₁||q₂|/r²</span>', 'طردي مع <b>الضرب</b>، وعكسي مع <b>مربع</b> المسافة.', 'القوتين على الشحنتين متساويتين وعكس بعض.', 'المحصلة جمع <b>متجهات</b>: حلّل واجمع كل محور.', 'نقطة الصفر: في النص لو متساويتين، وأقرب للأصغر لو لأ.'
          ] : [
            'Same signs repel, opposite signs attract.', 'Charge is <b>conserved</b>: rubbing only moves electrons.', 'Charge is <b>quantized</b>: q = ±Ne, e = 1.6 × 10⁻¹⁹ C.', 'Number of electrons: n = Q/e.', "Coulomb's law: F = kₑ|q₁||q₂|/r².", 'Directly with the <b>product</b>, inversely with the <b>square</b> of the distance.', 'The forces on the two charges are equal and opposite.', 'The resultant is a <b>vector</b> sum: split, then add each axis.', 'Zero point: midway for equal charges, nearer the smaller for unequal ones.'
          ]} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('You can feel the force', 'القوة بقت معاك')}</${H1}>
            <${P}>${t('Next: a charge changes the space around it even when it is alone. The electric field, in Lecture 2.', 'الجاي: الشحنة بتغيّر المكان اللي حواليها حتى وهي لوحدها. المجال الكهربي في المحاضرة 2.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [1], t: Date.now() } }}>${t('Take the Lecture 1 quiz', 'حل كويز المحاضرة 1')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 1, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 1, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
