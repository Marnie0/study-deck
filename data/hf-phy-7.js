// Head First chapter for Physics Lecture 7 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Magnetic Field, Force and Torque: magnets and field lines, F = qv x B, the right-hand rule, tesla and gauss, electric against magnetic force, the force on a wire, circular motion,
// torque on a loop, the magnetic moment, Sheet 6 solved, and the doctors' questions. Everything comes from the lecture's notes; what is marked "ours" is ours.
(function () {
  const H = window.HF; H.chapters.phy = H.chapters.phy || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';
  const TT = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;

  if (!document.getElementById('hf-css-phy7')) {
    const s = document.createElement('style'); s.id = 'hf-css-phy7';
    s.textContent = `
.hfb .hf-phy7-m{ display:grid; gap:7px; justify-items:center; padding:7px 6px; background:var(--hf-grey); border-radius:7px; font-size:16px; line-height:1.35; color:var(--ink); direction:ltr; text-align:center; }
.hfb .hf-phy7-m > div{ max-width:100%; }
.hfb .hf-phy7-s{ display:grid; gap:6px; margin:0; padding:0; list-style:none; counter-reset:p7; }
.hfb .hf-phy7-s li{ position:relative; padding-left:27px; counter-increment:p7; font-size:14px; line-height:1.34; color:var(--ink); }
.hfb .hf-phy7-s li::before{ content:counter(p7); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-phy7-s li{ padding-left:0; padding-right:27px; line-height:1.55; } .hf-ar .hf-phy7-s li::before{ left:auto; right:0; top:2px; }
.hfb .hf-phy7-s .hf-phy7-l{ display:block; direction:ltr; text-align:left; font-size:15.5px; line-height:1.35; margin-top:3px; }
.hfb .hf-phy7-svg{ direction:ltr; display:block; width:100%; height:auto; }
.hfb .hf-phy7-svg text{ font:500 15px var(--body); fill:var(--ink); } .hfb .hf-phy7-svg text.m{ text-anchor:middle; } .hfb .hf-phy7-svg text.k{ fill:var(--hf-k); font-weight:700; } .hfb .hf-phy7-svg text.r{ fill:var(--hf-red); font-weight:700; } .hfb .hf-phy7-svg text.i{ font-style:italic; }
.hfb .hf-phy7-w{ fill:none; stroke:var(--ink); stroke-width:1.8; stroke-linejoin:round; }
.hfb .hf-phy7-f{ fill:none; stroke:var(--hf-k); stroke-width:6; stroke-linecap:round; stroke-dasharray:0 16; animation:hf-phy7-run 1s linear infinite; }
@keyframes hf-phy7-run{ from{ stroke-dashoffset:16; } to{ stroke-dashoffset:0; } }
.hfb .hf-phy7-ln{ fill:none; stroke-linecap:round; stroke-linejoin:round; } .hfb .hf-phy7-cv{ stroke:var(--hf-red); } .hfb .hf-phy7-cb{ stroke:var(--hf-k); } .hfb .hf-phy7-cf{ stroke:var(--ink); }
.hfb .hf-phy7-six .hf-phy7-pick{ grid-template-columns:repeat(3, 1fr); }
@media (prefers-reduced-motion: reduce){ .hfb .hf-phy7-f{ animation:none; } }
.hfb .hf-phy7-d .hf-mcq .q{ font-size:13.5px; line-height:1.24; }
.hfb .hf-phy7-o .hf-opts{ grid-template-columns:1fr 1fr; }
.hfb .hf-phy7-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-phy7-tb > span{ padding:5px 7px; font-size:13.5px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; }
.hfb .hf-phy7-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); border-top:0; }
.hfb .hf-phy7-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-phy7-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-phy7-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:8px; background:var(--paper); }
.hfb .hf-phy7-tabs{ display:flex; gap:4px; }
.hfb .hf-phy7-tabs button{ flex:1 1 0; min-width:0; font:800 13.5px/1 var(--body); min-height:32px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-phy7-tabs button.ok{ border-color:var(--ok); color:var(--ok); } .hfb .hf-phy7-tabs button.no{ border-color:var(--hf-red); color:var(--hf-red); }
.hfb .hf-phy7-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-phy7-scn{ margin:0; min-height:62px; font:600 14.5px/1.38 var(--body); color:var(--ink); padding:7px 10px; background:var(--hf-grey); border-left:4px solid var(--hf-k); }
.hf-ar .hf-phy7-scn{ border-left:0; border-right:4px solid var(--hf-k); font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-phy7-pick{ display:grid; gap:5px; }
.hfb .hf-phy7-pick button{ font:600 15px/1.2 var(--body); min-height:38px; padding:4px 10px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:center; }
.hfb .hf-phy7-pick button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); background:color-mix(in srgb, var(--ok) 12%, var(--paper)); }
.hfb .hf-phy7-pick button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-phy7-fb{ margin:0; font-size:14px; line-height:1.4; color:var(--ink); min-height:58px; } .hf-ar .hf-phy7-fb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
`;
    document.head.appendChild(s);
  }

  /* drawing: v red, B in the course colour, F in ink; a dot is out of the page, a cross is into the page */
  const tx = (x, y, s, c) => html`<text x=${x} y=${y} className=${c || ''}>${s}</text>`;
  const Wire = d => html`<path d=${d} className="hf-phy7-w" />`;
  const Flow = (d, sec) => html`<path d=${d} className="hf-phy7-f" style=${{ animationDuration: sec + 's' }} />`;
  const Vec = (x, y, dx, dy, c, w = 3) => { const L = Math.hypot(dx, dy), a = (Math.atan2(dy, dx) * 180 / Math.PI).toFixed(1); return html`<path d=${`M0 0H${L.toFixed(1)}M${(L - 8).toFixed(1)} -6L${L.toFixed(1)} 0L${(L - 8).toFixed(1)} 6`} className=${'hf-phy7-ln hf-phy7-c' + c} strokeWidth=${w} transform=${`translate(${x} ${y}) rotate(${a})`} />`; };
  const Out = (x, y, c, r = 9) => html`<g><circle cx=${x} cy=${y} r=${r} fill="var(--paper)" className=${'hf-phy7-c' + c} strokeWidth="2" /><circle cx=${x} cy=${y} r="3" fill="var(--ink)" /></g>`;
  const In = (x, y, c, r = 9) => html`<g><circle cx=${x} cy=${y} r=${r} fill="var(--paper)" className=${'hf-phy7-c' + c} strokeWidth="2" /><path d="M-5 -5L5 5M-5 5L5 -5" className=${'hf-phy7-ln hf-phy7-c' + c} strokeWidth="2" transform=${`translate(${x} ${y})`} /></g>`;
  const Q = (x, y) => html`<g><circle cx=${x} cy=${y} r="10" fill="var(--paper)" stroke="var(--hf-red)" strokeWidth="1.8" /><path d=${`M${x - 5} ${y}h10M${x} ${y - 5}v10`} stroke="var(--ink)" strokeWidth="2" /></g>`;
  const Svg = ({ h, label, children }) => html`<svg className="hf-phy7-svg hf-in" viewBox=${`0 0 328 ${h}`} role="img" aria-label=${label}>${children}</svg>`;

  // one situation at a time, pick the right rule. items: { a, en, ar, w, wa }
  function Pick({ id, opts, items, ask }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id + ':k', 0), [pick, setPick] = H.K.useSlot(id, {});
    const s = items[k], p = pick[k], right = items.filter((x, j) => pick[j] === x.a).length;
    return html`<div className="hf-phy7-game hf-in">
      <div className="hf-phy7-tabs" dir="ltr" role="group" aria-label="Situations">${items.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${pick[j] == null ? '' : pick[j] === x.a ? 'ok' : 'no'} onClick=${() => setK(j)} aria-label=${'Situation ' + (j + 1)}>${j + 1}</button>`)}</div>
      <p className="hf-phy7-scn">${TT(ar ? s.ar : s.en)}</p>
      <div className="hf-phy7-pick" dir="ltr">${opts.map((f, j) => html`<button key=${j} className=${p == null ? '' : j === s.a ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p == null && setPick(Object.assign({}, pick, { [k]: j }))}>${TT(f)}</button>`)}</div>
      <p className="hf-phy7-fb">${p == null ? TT(ask[ar ? 1 : 0]) : TT(ar ? (p === s.a ? 'صح! ' : 'مش دي. الإجابة اللي بالأخضر: ') + s.wa : (p === s.a ? 'Right: ' : 'Not that one. The green one: ') + s.w)}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setK((k + 1) % items.length)}>${ar ? 'اللي بعده' : 'Next one'}</button>
        <button className="hf-btn" onClick=${() => { const n = {}; items.forEach((x, j) => { n[j] = x.a; }); setPick(n); }}>${ar ? 'ورّيني الحل' : 'Show answers'}</button>
        ${Object.keys(pick).length > 0 && html`<span className="hf-score"><bdi dir="ltr">${right} / ${items.length}</bdi></span>`}</div></div>`;
  }
  const AX = ['+x', '−x', '+y', '−y', '+z', '−z'], b = s => `<bdi dir="ltr">${s}</bdi>`;
  const DIRS = [
    { a: 3, en: 'A <b>proton</b>: v along +x, B along +z.', ar: `شحنة <b>proton</b>: السرعة ${b('+x')} والمجال ${b('+z')}.`, w: 'fingers right, curl out of the page, thumb down.', wa: 'الصوابع يمين وتتني ناحيتك، والإبهام لتحت.' },
    { a: 1, en: 'A <b>proton</b>: v along +y, B along −z.', ar: `شحنة <b>proton</b>: السرعة ${b('+y')} والمجال ${b('−z')}.`, w: 'fingers up, curl into the page, thumb left.', wa: 'الصوابع لفوق وتتني جوه الورقة، والإبهام شمال.' },
    { a: 1, en: 'An <b>electron</b>: v along +z, B along −y.', ar: `شحنة <b>electron</b>: السرعة ${b('+z')} والمجال ${b('−y')}.`, w: 'a proton would feel +x, so reverse it.', wa: `الـ proton كان هيروح ${b('+x')}، فاعكس.` },
    { a: 4, en: 'A <b>proton</b>: v along +y, B along −x.', ar: `شحنة <b>proton</b>: السرعة ${b('+y')} والمجال ${b('−x')}.`, w: 'fingers up, curl to the left, thumb toward you.', wa: 'الصوابع لفوق وتتني شمال، والإبهام خارج ناحيتك.' },
    { a: 0, en: 'A <b>wire</b>: the current goes down (−y), B into the page (−z).', ar: `سلك تياره لتحت ${b('(−y)')} والمجال داخل جوه الورقة ${b('(−z)')}.`, w: 'the wire between the poles, figure (d): it goes right.', wa: 'ده السلك اللي بين القطبين، رسمة (d): بيميل يمين.' }
  ];

  H.chapters.phy[7] = {
    title: 'Magnetic Field, Force and Torque', kicker: 'Chapter 7', run: 'magnetic field and force',
    ar: { title: 'المجال المغناطيسي والقوة والـ Torque', kicker: 'الفصل 7', run: 'المجال المغناطيسي' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 7), arL = (window.AR && window.AR.phy && window.AR.phy.lectures && window.AR.phy.lectures[7]) || {}, arQ = arL.quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      const LONG = ['b82', 'b85', 'b87', 'e-strong', 'l-dir', 'p-rT', 's9']; // choices too long for two columns
      // the doctors' questions (with src) and our practice questions (without)
      const ask = (id, re, src) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<div className=${LONG.includes(id) ? '' : 'hf-phy7-o'}><${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} /></div>`; };
      const mq = (id, re) => ask(id, re, true), pq = (id, re) => ask(id, re, false);
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const M = (...l) => html`<div className="hf-phy7-m hf-in">${l.map((x, i) => html`<div key=${i}>${TT(x)}</div>`)}</div>`;
      // solved steps: [english, arabic, ...lines of maths]
      const Sol = (...steps) => html`<ol className="hf-phy7-s hf-in">${steps.map(([en, ar, ...m], i) => html`<li key=${i}>${X(en, ar)}${m.map((x, j) => html`<span key=${j} className="hf-phy7-l">${TT(x)}</span>`)}</li>`)}</ol>`;
      const TB = (cols, rows) => html`<div className="hf-phy7-tb hf-in" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const two = (head, a, b, sec, title) => page(html`<${H2}>${head}</${H2}><${Box} kind="exam" title=${title}>${a}<${Gap} h=${10} />${b}</${Box}>`, sec);
      const three = (a, b, c, sec) => page(html`<div className="hf-phy7-d"><${Box} kind="exam">${a}<${Gap} h=${6} />${b}${c && html`<${Gap} h=${6} />`}${c}</${Box}></div>`, sec);
      const prac = t('Practice questions', 'أسئلة تدريب');
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('A proton sits next to a strong magnet. Nothing happens. You push it, and suddenly it bends to the side. What changed?', 'عندنا proton واقف جنب مغناطيس قوي ومفيش حاجة بتحصل. زقّيته، فجأة مال على جنب. إيه اللي اتغيّر؟')}</${Box}>
          <${P} small=${true}>${X('It is <b>moving</b>. That one word is the key to this chapter, and it comes in almost every exam.', 'بقى <b>بيتحرك</b>. الكلمة دي مفتاح الفصل كله، وبتيجي تقريبًا في كل امتحان.')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('A correction or a sure fact that the slides do not print.', 'علامة لتصحيح، أو معلومة أكيدة مش مكتوبة في السلايدز.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('Keep your right hand free. You need it.', 'سيب إيدك اليمين فاضية، هتحتاجها.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">7</span><span className="t">${A ? html`الفصل السابع<br/>المجال المغناطيسي` : html`Chapter seven<br/>Magnetic field`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('The Sideways Force', 'القوة اللي بتزق بالجنب')}</${H1}></div>
          <${Talk} who="prot">${X('I ran straight into the field, and it pushed me sideways!', 'دخلت المجال على طول، راح زقّني بالجنب!')}</${Talk}>
          <${Talk} who="elec" flip=${true}>${X('Me too. But to the other side.', 'وأنا كمان. بس على الناحية التانية.')}</${Talk}>
          <${P}>${X('In this chapter: the <b>force on a charge</b>, its <b>direction</b>, the force on a <b>wire</b>, motion in a <b>circle</b>, and the <b>torque</b> that turns a loop. Then Sheet 6, solved.', 'في الفصل ده: <b>القوة على شحنة</b> و <b>اتجاهها</b>، والقوة على <b>سلك</b>، والحركة في <b>دايرة</b>، والـ <b>torque</b> اللي بيلف الـ loop. ومعاهم حل شيت 6.')}</${P}>`, t('Magnets', 'المغناطيس')),

        page(html`
          <${H1}>${t('Two poles, always', 'دايمًا قطبين')}</${H1}>
          ${S('<b>History (book):</b> the compass, with its magnetic needle, was used in China as early as the 13th century B.C. (its invention being of Arabic or Indian origin). The Greeks knew magnetism as early as 800 B.C.: the stone <b>magnetite</b> (Fe<sub>3</sub>O<sub>4</sub>) attracts iron.', '<b>من تاريخ الكتاب:</b> البوصلة بإبرتها المغناطيسية اتستخدمت في الصين من القرن الـ 13 قبل الميلاد، وأصل اختراعها عربي أو هندي. واليونانيين عرفوا المغناطيسية من سنة 800 قبل الميلاد: حجر الـ <b>magnetite</b> بيشد الحديد. <span class="ltr">Fe<sub>3</sub>O<sub>4</sub></span>')}
          ${S('In <b>1269</b> Pierre de Maricourt followed a needle around a spherical natural magnet. The directions formed lines through two opposite points: he called them the <b>poles</b>.', 'سنة <b>1269</b> العالم Pierre de Maricourt مشي بإبرة حوالين مغناطيس طبيعي كروي. الاتجاهات عملت خطوط بتعدّي بنقطتين متقابلتين، وسماهم <b>poles</b>.')}
          <${UL} items=${A ? ['أي مغناطيس، مهما كان شكله، ليه قطبين: <b>north (N)</b> و <b>south (S)</b>.', 'المتشابهين <b>بيتنافروا</b>، والمختلفين <b>بيتجاذبوا</b>، زي الشحنات.'] : ['Every magnet, whatever its shape, has two poles: <b>north (N)</b> and <b>south (S)</b>.', '<b>Like poles repel, opposite poles attract</b>, in a way similar to electric charges.']} />`),

        page(html`<${Fig} name="ph-bar-magnet" head=${t('Walk a compass around it', 'لفّ بالبوصلة حواليه')} />`),

        page(html`
          <${H2}>${t('Who has a magnetic field?', 'مين عنده magnetic field؟')}</${H2}>
          <${UL} items=${A ? ['أي شحنة حواليها <b>electric field</b>.', 'لو الشحنة <b>بتتحرك</b> يبقى حواليها كمان <b>magnetic field</b>.', 'والمادة بتاعة المغناطيس الدائم حواليها magnetic field برضه.'] : ['Any electric charge is surrounded by an <b>electric field</b>.', 'Any <b>moving</b> charge has, in addition, a <b>magnetic field</b> around it.', 'A magnetic field also surrounds the material of a permanent magnet.']} />
          <${Def}>${X('The magnetic field <b>B</b> is a <b>vector</b>. Its direction at any place is the direction in which a <b>compass needle</b> points at that place.', 'الـ magnetic field <b>B</b> كمية <b>متجهة</b>. واتجاهه في أي مكان هو الاتجاه اللي <b>إبرة البوصلة</b> بتشاور عليه هناك.')}</${Def}>
          <${Box} kind="watch">${S('Lines leave <b>N</b> and enter <b>S</b>: that is the picture <b>outside</b> the magnet.', 'الخطوط بتخرج من <b>N</b> وتدخل في <b>S</b>: ده الكلام <b>بره</b> المغناطيس.')}</${Box}>
          <${Grow} />
          <${Hand}>${t('The needle lies along the line that passes through it.', 'الإبرة بتنام على الخط اللي معدّي بيها.')}</${Hand}>`),

        page(html`
          <${H1}>${t('The force on a moving charge', 'القوة على شحنة بتتحرك')}</${H1}>
          ${S('We define <b>B</b> by the force it exerts on a charge q that moves with velocity <b>v</b>:', 'بنعرّف المجال <b>B</b> بالقوة اللي بيأثر بيها على شحنة q ماشية بسرعة <b>v</b>:')}
          ${M("<math><mrow><msub><mover><mi>F</mi><mo stretchy=\"false\" class=\"tml-vec chr-lrg wbk-lrg-vec\">→</mo></mover><mi>B</mi></msub><mo>=</mo><mi>q</mi><mspace width=\"0.1667em\"></mspace><mover><mi>v</mi><mo stretchy=\"false\" class=\"tml-vec chr-sml wbk-sml-vec\">→</mo></mover><mo>×</mo><mover><mi>B</mi><mo stretchy=\"false\" class=\"tml-vec chr-med wbk-med-vec\">→</mo></mover></mrow></math>", "<math><mrow><msub><mi>F</mi><mi>B</mi></msub><mo>=</mo><mi>q</mi><mi>v</mi><mi>B</mi><mrow><mspace width=\"0.1667em\"></mspace><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi></mrow></math>")}
          ${S('θ is the angle between v and B. For a negative charge put its size |q| here. The sign only matters for the direction.', 'الزاوية θ هي اللي بين السرعة والمجال. ولو الشحنة سالبة عوّض بمقدارها، والإشارة بتأثر على الاتجاه بس.')}
          <${Svg} h=${128} label="v and B lie in one plane with the angle theta between them, and F stands straight up from that plane">
            <path d="M24 116L92 62H306L238 116Z" fill="var(--hf-grey)" stroke="var(--hf-line)" />${Vec(150, 92, 0, -76, 'f', 3.4)}${Vec(150, 92, 96, -18, 'b', 3.4)}${Vec(150, 92, 78, 16, 'v', 3.4)}${Q(150, 92)}
            ${tx(160, 24, 'F', 'k')}${tx(252, 80, 'B', 'k')}${tx(232, 112, 'v', 'r')}${tx(202, 97, 'θ', 'i')}</${Svg}>
          <${Hand}>${t('F is perpendicular to both v and B.', 'القوة عمودية على الاتنين: السرعة والمجال.')}</${Hand}>`, t('Force on a charge', 'القوة على شحنة')),

        page(html`<${Fig} name="ph-force-angle" head=${t('Turn v, watch F', 'لفّ السرعة وراقب القوة')} />`),

        page(html`
          <${H2}>${t('Zero, maximum, and in between', 'صفر، وأكبر حاجة، واللي بينهم')}</${H2}>
          ${TB('1fr 1fr', A ? [['الحالة', 'القوة'], ['مع المجال أو عكسه: <bdi dir="ltr">θ = 0 , 180°</bdi>', '<b>صفر</b>'], ['الشحنة واقفة: <bdi dir="ltr">v = 0</bdi>', '<b>صفر</b>'], ['عمودي: <bdi dir="ltr">θ = 90°</bdi>', '<b>أكبر حاجة</b>: <bdi dir="ltr">qvB</bdi>'], ['أي زاوية تانية', '<bdi dir="ltr">qvB sin θ</bdi>']] : [['Case', 'Force'], ['v parallel or antiparallel to B (θ = 0 or 180°)', '<b>zero</b>'], ['charge at rest (v = 0)', '<b>zero</b>'], ['v perpendicular to B (θ = 90°)', '<b>maximum</b>: qvB'], ['any other angle', 'qvB sin θ']])}
          ${S('Only the part of v that is perpendicular to B makes the force:', 'الجزء من السرعة العمودي على المجال هو بس اللي بيعمل القوة:')}
          ${M("<math><mrow><msub><mi>v</mi><mo>⟂</mo></msub><mo>=</mo><mi>v</mi><mrow><mspace width=\"0.1667em\"></mspace><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi></mrow></math>")}
          <${Grow} />
          <${Box} kind="watch">${S('<b>F</b> must be perpendicular to v and to B. But <b>v and B</b> may make <b>any angle</b> with each other.', '<b>القوة</b> لازم تبقى عمودية على السرعة وعلى المجال. لكن <b>السرعة والمجال</b> بينهم <b>أي زاوية</b>.')}</${Box}>`),

        two(t('True or false?', 'صح ولا غلط؟'), mq('e-par', /^Magnetic force is zero when velocity/), mq('e-mot', /^Magnetic force acts on a charged particle only/)),

        page(html`<${Box} kind="exam">${mq('b82', /^In the formula/)}</${Box}>
          <${Box} kind="watch">${S('The question bank (Q82) left E out and its key is D. That is <b>not right</b> ‡. If E is printed, choose it. With only four choices, D is what the key wants.', 'بنك الأسئلة (س82) شال E ومفتاحه D، وده <b>مش صح</b> ‡. لو E مكتوبة اختارها. ولو الأربعة بس، يبقى المفتاح عايز D.')}</${Box}>`),

        page(html`
          <${H1}>${t('The right-hand rule', 'قاعدة اليد اليمنى')}</${H1}>
          ${Sol(['Point the straight fingers of your <b>right</b> hand along <b>v</b>.', 'افرد صوابع إيدك <b>اليمين</b> في اتجاه <b>السرعة</b>.'], ['Turn the hand until the fingers can curl toward <b>B</b>.', 'لف إيدك لحد ما الصوابع تقدر تتني ناحية <b>المجال</b>.'], ['Your <b>thumb</b> points along <b>F</b>, for a <b>positive</b> charge.', '<b>الإبهام</b> بيشاور على <b>القوة</b>، لو الشحنة <b>موجبة</b>.'])}
          <${Svg} h=${132} label="The slide's hand: v to the left, B out of the page, F up">
            ${Vec(180, 92, -110, 0, 'v', 3.6)}${Vec(180, 92, 0, -74, 'f', 3.6)}${Q(180, 92)}${Out(222, 62, 'b', 11)}${tx(62, 80, 'v', 'r')}${tx(190, 26, 'F (thumb)', 'k')}${tx(240, 67, 'B out', 'k')}${tx(60, 116, 'fingers', '')}</${Svg}>
          ${S("The slide's hand: v to the left, B out of the paper, F up.", 'مثال السلايد: السرعة شمال، والمجال خارج من الورقة، فالقوة لفوق.')}
          <${Grow} />
          <${Hand} red=${true}>${t('Right hand. Even if you write with the left!', 'الإيد اليمين، حتى لو بتكتب بالشمال!')}</${Hand}>`, t('Direction', 'الاتجاه')),

        page(html`
          <${H2}>${t('Dots, crosses, and the electron', 'النقط والـ crosses والـ electron')}</${H2}>
          <${Svg} h=${54} label="A dot in a circle means out of the page, a cross means into the page">${Out(30, 27, 'b', 13)}${tx(52, 32, 'out of the page')}${In(190, 27, 'b', 13)}${tx(212, 32, 'into the page')}</${Svg}>
          ${S('A <b>dot</b>: you see the <b>tip</b> of the arrow. A <b>cross</b>: you see its <b>tail</b>. On paper, +x is right, +y is up the page, +z is out toward you.', '<b>النقطة</b>: شايف <b>سن</b> السهم. والـ <b>cross</b>: شايف <b>ديله</b>. وعلى الورقة: <span class="ltr">+x right, +y up, +z out</span>')}
          <${Talk} who="elec">${X('And me? My charge is negative.', 'طب وأنا؟ شحنتي سالبة.')}</${Talk}>
          <${Talk} who="prot" flip=${true}>${X('Use the same right hand as for me, then <b>reverse</b> the answer.', 'استخدم نفس الإيد اليمين زيي، وبعدين <b>اعكس</b> الإجابة.')}</${Talk}>
          ${S('The magnetic force on a positive charge is <b>opposite</b> to the force on a negative charge moving in the same direction.', 'القوة على الشحنة الموجبة <b>عكس</b> القوة على شحنة سالبة ماشية في نفس الاتجاه.')}`),

        page(html`<${Fig} name="ph-vb-directions" head=${t("The lecture's drawings", 'رسومات المحاضرة')} />`),

        page(html`
          <${H2}>${t('No free hand? Use the cycle', 'إيدك مشغولة؟ استخدم الدورة')}</${H2}>
          ${M("<math><mrow><mover><mi>i</mi><mo stretchy=\"false\" class=\"wbk-acc\" style=\"math-depth:0;\">ˆ</mo></mover><mo>×</mo><mover><mi>j</mi><mo stretchy=\"false\" class=\"wbk-acc\" style=\"math-depth:0;\">ˆ</mo></mover><mo>=</mo><mover><mi>k</mi><mo stretchy=\"false\" class=\"wbk-acc\" style=\"math-depth:0;\">ˆ</mo></mover></mrow></math>", "<math><mrow><mover><mi>j</mi><mo stretchy=\"false\" class=\"wbk-acc\" style=\"math-depth:0;\">ˆ</mo></mover><mo>×</mo><mover><mi>k</mi><mo stretchy=\"false\" class=\"wbk-acc\" style=\"math-depth:0;\">ˆ</mo></mover><mo>=</mo><mover><mi>i</mi><mo stretchy=\"false\" class=\"wbk-acc\" style=\"math-depth:0;\">ˆ</mo></mover></mrow></math>", "<math><mrow><mover><mi>k</mi><mo stretchy=\"false\" class=\"wbk-acc\" style=\"math-depth:0;\">ˆ</mo></mover><mo>×</mo><mover><mi>i</mi><mo stretchy=\"false\" class=\"wbk-acc\" style=\"math-depth:0;\">ˆ</mo></mover><mo>=</mo><mover><mi>j</mi><mo stretchy=\"false\" class=\"wbk-acc\" style=\"math-depth:0;\">ˆ</mo></mover></mrow></math>")}
          ${S('Reverse the order and the sign changes ‡. Drawing 2: v along +x, B along +z:', 'لو عكست الترتيب الإشارة بتتعكس ‡. الرسمة التانية: السرعة <bdi dir="ltr">+x</bdi> والمجال <bdi dir="ltr">+z</bdi>:')}
          ${M("<math><mrow><mover><mi>i</mi><mo stretchy=\"false\" class=\"wbk-acc\" style=\"math-depth:0;\">ˆ</mo></mover><mo>×</mo><mover><mi>k</mi><mo stretchy=\"false\" class=\"wbk-acc\" style=\"math-depth:0;\">ˆ</mo></mover><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mover><mi>j</mi><mo stretchy=\"false\" class=\"wbk-acc\" style=\"math-depth:0;\">ˆ</mo></mover></mrow></math>")}
          ${S('So F is along −y: down the page. The same as your hand.', 'يبقى القوة ناحية <bdi dir="ltr">−y</bdi>: لتحت. زي إيدك بالظبط.')}
          ${TB('28px 1fr 1fr 1fr', A ? [['', 'v', 'B', 'القوة على proton'], ['1', '+y', '−x', '+z'], ['2', '+x', '+z', '−y'], ['3', '+y', '−z', '−x'], ['4', '+z', '−y', '+x']].map((r, i) => i ? r.map(b) : r) : [['', 'v', 'B', 'F on a proton'], ['1', '+y', '−x', '+z'], ['2', '+x', '+z', '−y'], ['3', '+y', '−z', '−x'], ['4', '+z', '−y', '+x']])}
          <${Grow} />
          <${Hand}>${t('For an electron, reverse the last column.', 'للـ electron اعكس العمود الأخير.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Your hand, five times', 'إيدك، خمس مرات')}</${H2}>
          <div className="hf-phy7-six"><${Pick} id="dir" opts=${AX} items=${DIRS} ask=${['Which way is the force?', 'القوة في أنهي اتجاه؟']} /></div>`),

        page(html`<${H2}>${t('Direction questions', 'أسئلة الاتجاه')}</${H2}><${Box} kind="exam" title=${t('Lecture example', 'مثال المحاضرة')}>${mq('l-dir', /^A proton moves up the page/)}</${Box}>`),

        page(html`<${Box} kind="exam">${mq('b85', /^An electron \(charge/)}</${Box}>
          <${Reveal} id="b85s" label=${t('Show the size', 'ورّيني حساب المقدار')}>${M("<span class=\"mw\"><math><mi>F</mi></math> <math><mrow><mrow></mrow><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1.6</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>19</mn></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>3</mn><mo>×</mo><msup><mn>10</mn><mn>5</mn></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.8</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math></span>", "<math><mrow><mi>F</mi><mo>=</mo><mn>3.84</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>14</mn></mrow></msup><mtext> </mtext><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow></mrow></math>")}</${Reveal}>`),

        page(html`<${H2}>${t('North, south, nothing', 'شمال وجنوب ومفيش قوة')}</${H2}><${Box} kind="exam">${mq('e-ns', /exerted on the electron is zero/)}<${Gap} h=${10} />${mq('e-nsm', /exerted on the electron is:/)}</${Box}>
          <${Hand} red=${true}>${t('Opposite directions: θ = 180°, sin θ = 0.', html`اتجاهين عكس بعض: <bdi dir="ltr">sin 180° = 0</bdi>`)}</${Hand}>`),

        page(html`
          <${H1}>${t('The tesla, in three costumes', 'الـ tesla بتلات أشكال')}</${H1}>
          ${S('From B = F/(qv), the SI unit is the newton per coulomb-meter per second: the <b>tesla (T)</b>.', 'من <bdi dir="ltr">B = F/(qv)</bdi> الوحدة نيوتن على (كولوم في متر على ثانية)، واسمها <b>tesla (T)</b>.')}
          ${M("<math><mrow><mn>1</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">T</mi><mspace></mspace></mrow><mo>=</mo><mn>1</mn><mtext> </mtext><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow><mrow><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow><mo>⋅</mo><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow><mi>/</mi><mrow><mi mathvariant=\"normal\">s</mi><mspace></mspace></mrow></mrow></mfrac></mstyle></mrow></math>")}
          ${S('A coulomb per second is an ampere:', 'الكولوم على ثانية هو الأمبير:')}
          ${M("<math><mrow><mn>1</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">T</mi><mspace></mspace></mrow><mo>=</mo><mn>1</mn><mtext> </mtext><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow><mrow><mrow><mi mathvariant=\"normal\">A</mi><mspace></mspace></mrow><mo>⋅</mo><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow></mrow></mfrac></mstyle></mrow></math>")}
          ${S('Put 1 N = 1 kg·m/s² in the first form and cancel (bank Q81):', 'عوّض عن النيوتن بـ <bdi dir="ltr">kg·m/s²</bdi> واختصر (بنك س81):')}
          ${M("<math><mrow><mn>1</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">T</mi><mspace></mspace></mrow><mo>=</mo><mn>1</mn><mtext> </mtext><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mpadded lspace=\"0\"><mi>kg</mi></mpadded><mrow><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow><mo>⋅</mo><mrow><mi mathvariant=\"normal\">s</mi><mspace></mspace></mrow></mrow></mfrac></mstyle></mrow></math>")}
          ${S('A non-SI unit in common use is the <b>gauss (G)</b>:', 'وفيه وحدة مشهورة مش SI اسمها <b>gauss (G)</b>:')}
          ${M("<math><mrow><mn>1</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">T</mi><mspace></mspace></mrow><mo>=</mo><msup><mn>10</mn><mn>4</mn></msup><mtext> </mtext><mrow><mi mathvariant=\"normal\">G</mi><mspace></mspace></mrow></mrow></math>", "<math><mrow><mn>0.5</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">G</mi><mspace></mspace></mrow><mo>=</mo><mn>5</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>5</mn></mrow></msup><mtext> </mtext><mrow><mi mathvariant=\"normal\">T</mi><mspace></mspace></mrow></mrow></math>")}`, t('Units', 'الوحدات')),

        two(t('The unit question', 'سؤال الوحدة'), mq('b81', /^Unit of magnetic field$/), mq('e-unit', /^Unit of magnetic field is/)),
        three(mq('e-unit2', /^The unit of magnetic field is/), mq('e-tes', /^A Tesla is the same/), null),

        page(html`
          <${H1}>${t('Electric force, magnetic force', 'القوة الكهربية والمغناطيسية')}</${H1}>
          ${TB('66px 1fr 1fr', A ? [['', 'Electric', 'Magnetic'], ['القانون', '<bdi dir="ltr">F = qE</bdi>', '<bdi dir="ltr">F = qvB sin θ</bdi>'], ['الاتجاه', 'مع اتجاه المجال الكهربي', '<b>عمودية</b> على المجال المغناطيسي'], ['بتأثر على', 'الشحنة سواء بتتحرك أو لا', 'الشحنة <b>لو بتتحرك بس</b>'], ['الشغل', 'بتعمل شغل لما الشحنة تتحرك', 'المجال الثابت <b>مش بيعمل شغل</b>']] : [['', 'Electric', 'Magnetic'], ['Law', 'F = qE', 'F = qvB sin θ'], ['Direction', 'along the direction of the electric field', '<b>perpendicular</b> to the magnetic field'], ['Acts on', 'a charged particle regardless of whether it is moving', 'a charged particle <b>only when it is in motion</b>'], ['Work', 'does work in displacing a charged particle', 'a steady magnetic field does <b>no work</b>']])}
          ${S('Why no work? The force is perpendicular to the displacement:', 'ليه مفيش شغل؟ القوة عمودية على الإزاحة:')}
          ${M("<math><mrow><mi>W</mi><mo>=</mo><mi>F</mi><mi>x</mi><mrow><mspace width=\"0.1667em\"></mspace><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi></mrow></math>", "<math><mrow><mi>W</mi><mo>=</mo><mi>F</mi><mi>x</mi><mrow><mspace width=\"0.1667em\"></mspace><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><msup><mn>90</mn><mo>∘</mo></msup><mo>=</mo><mn>0</mn></mrow></math>")}
          <${Grow} />
          <${Hand}>${t('Here θ is between the force and the displacement.', 'الزاوية هنا بين القوة والإزاحة.')}</${Hand}>`, t('Electric or magnetic', 'كهربي ولا مغناطيسي')),

        page(html`<${Fig} name="ph-electric-magnetic" head=${t('Same charge, two fields', 'نفس الشحنة، مجالين')} />`),

        page(html`
          <${Fireside} sub=${t('Tonight: Electric Force and Magnetic Force (our chat)', 'الليلة: القوة الكهربية والمغناطيسية (حوار من عندنا)')} />
          <${Chat} names=${A ? ['كهربية', 'مغناطيسية'] : ['Electric', 'Magnetic']} lines=${A ? [
            [0, 'أنا بشد الشحنة <b>مع</b> المجال بتاعي.'], [1, 'وأنا بزقها <b>بالجنب</b>، عمودي على المجال.'],
            [0, 'بشتغل على أي شحنة، حتى لو نايمة.'], [1, 'أنا مبلمسش حد غير لو <b>بيتحرك</b>.'],
            [0, 'بعمل شغل، وبزوّد السرعة.'], [1, 'شغلي <b>صفر</b>. مقدار السرعة والـ kinetic energy ثابتين.'],
            [0, 'يعني مالكيش لازمة؟'], [1, 'إزاي! أنا بغيّر <b>الاتجاه</b> ‡. وبخلي الـ protons تلف في دايرة.']
          ] : [
            [0, 'I pull a charge <b>along</b> my field.'], [1, 'I push it <b>sideways</b>, perpendicular to mine.'],
            [0, 'I act on any charge, even one at rest.'], [1, 'I only touch the ones <b>in motion</b>.'],
            [0, 'I do work. I speed things up.'], [1, 'My work is <b>zero</b>. The kinetic energy and the speed stay constant.'],
            [0, 'So you are useless?'], [1, 'Hardly! I change the <b>direction</b> ‡. I keep protons running in circles.']
          ]} />`),

        page(html`
          <${Box} kind="pencil" title=${t('Electric or magnetic?', 'كهربية ولا مغناطيسية؟')}>
            ${S('<b>E</b> = electric force, <b>M</b> = magnetic force.', 'اختار <b>E</b> للكهربية أو <b>M</b> للمغناطيسية.')}
            <${Sort} id="em" bins=${[['E', 'Electric'], ['M', 'Magnetic']]} items=${A ? [
              ['مع اتجاه المجال', 0], ['عمودية على المجال', 1], ['بتأثر على شحنة واقفة', 0], ['صفر لو السرعة موازية للمجال', 1], ['بتعمل شغل', 0], ['مقدار السرعة بيفضل ثابت', 1], ['اتجاهها عمودي على السرعة', 1]
            ] : [
              ['Along the field', 0], ['Perpendicular to the field', 1], ['Acts on a charge at rest', 0], ['Zero when v is parallel to the field', 1], ['Does work', 0], ['Leaves the speed constant', 1], ['Always perpendicular to v', 1]
            ]} /></${Box}>`),


        page(html`
          <${H1}>${t('Sheet 6 opens: Q1', 'شيت 6: س1')}</${H1}>
          ${M("<math><mrow><mi>e</mi><mo>=</mo><mn>1.60</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>19</mn></mrow></msup><mtext> </mtext><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow></math>", "<math><mrow><msub><mi>m</mi><mi>p</mi></msub><mo>=</mo><mn>1.67</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>27</mn></mrow></msup><mtext> </mtext><mpadded lspace=\"0\"><mi>kg</mi></mpadded></mrow></math>", "<math><mrow><msub><mi>m</mi><mi>e</mi></msub><mo>=</mo><mn>9.11</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>31</mn></mrow></msup><mtext> </mtext><mpadded lspace=\"0\"><mi>kg</mi></mpadded></mrow></math>")}
          ${S('A proton travels at 3 × 10<sup>6</sup> m/s at 37.0° with a field of 0.300 T in the +y direction. Find the force and the acceleration.', 'عندنا proton سرعته <bdi dir="ltr">3 × 10<sup>6</sup> m/s</bdi> بزاوية <bdi dir="ltr">37.0°</bdi> مع مجال <bdi dir="ltr">0.300 T</bdi> ناحية <bdi dir="ltr">+y</bdi>. هات القوة والعجلة.')}
          ${Sol(['The force, F = qvB sin θ:', 'القوة:', "<math><mrow><mi>F</mi><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1.60</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>19</mn></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>3</mn><mo>×</mo><msup><mn>10</mn><mn>6</mn></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>", "<math><mrow><mo form=\"prefix\" stretchy=\"false\">×</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.300</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mspace width=\"0.1667em\"></mspace><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><msup><mn>37.0</mn><mo>∘</mo></msup></mrow></math>", "<math><mrow><mi>F</mi><mo>=</mo><mn>8.67</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>14</mn></mrow></msup><mtext> </mtext><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow></mrow></math>"], ["Newton's second law:", 'قانون نيوتن التاني:', "<span class=\"mw\"><math><mi>a</mi></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mi>F</mi><mi>m</mi></mfrac></mstyle></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>8.67</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>14</mn></mrow></msup></mrow><mrow><mn>1.67</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>27</mn></mrow></msup></mrow></mfrac></mstyle></mrow></math></span>", "<math><mrow><mi>a</mi><mo>=</mo><mn>5.19</mn><mo>×</mo><msup><mn>10</mn><mn>13</mn></msup><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow><mi>/</mi><msup><mrow><mi mathvariant=\"normal\">s</mi><mspace></mspace></mrow><mn class=\"tml-sml-pad\">2</mn></msup></mrow></mrow></math>"])}`, t('Sheet 6: charges', 'شيت 6: الشحنات')),

        page(html`<${Box} kind="exam" title=${t('Sheet 6', 'شيت 6')}>${mq('s1', /at an angle of 37\.0/)}</${Box}>
          <${Hand}>${t('Each wrong choice here is a real slip. Read why.', 'كل اختيار غلط هنا غلطة بتحصل فعلًا. اقرا السبب.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Q2: the one that came in the final', 'س2: اللي جت في الفاينال')}</${H2}>
          <${Box} kind="exam" title=${t('Exam January 2024/25', 'امتحان يناير 2024/25')}>${S('A proton moves perpendicular to a uniform field at 1.00 × 10<sup>7</sup> m/s and experiences an acceleration of 2.00 × 10<sup>13</sup> m/s² in the +x direction when its velocity is in the +z direction. Determine the magnitude and direction of the field.', 'عندنا proton ماشي عمودي على مجال منتظم، وعجلته ناحية <bdi dir="ltr">+x</bdi> لما سرعته ناحية <bdi dir="ltr">+z</bdi>. هات مقدار المجال واتجاهه. <span class="ltr">v = 1.00 × 10<sup>7</sup> m/s</span><span class="ltr">a = 2.00 × 10<sup>13</sup> m/s²</span>')}</${Box}>
          ${Sol(['The force from the acceleration:', 'القوة من العجلة:', "<math><mrow><mi>F</mi><mo>=</mo><mi>m</mi><mi>a</mi></mrow></math>", "<math><mrow><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1.67</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>27</mn></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>2.00</mn><mo>×</mo><msup><mn>10</mn><mn>13</mn></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>", "<math><mrow><mi>F</mi><mo>=</mo><mn>3.34</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>14</mn></mrow></msup><mtext> </mtext><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow></mrow></math>"], ['Perpendicular, so sin 90° = 1:', 'عمودي، يبقى الـ sin بواحد:', "<math><mrow><mi>B</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mi>F</mi><mrow><mi>q</mi><mi>v</mi></mrow></mfrac></mstyle></mrow></math>", "<math><mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>3.34</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>14</mn></mrow></msup></mrow><mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1.60</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>19</mn></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1.00</mn><mo>×</mo><msup><mn>10</mn><mn>7</mn></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></mfrac></mstyle></mrow></math>", "<math><mrow><mi>B</mi><mo>=</mo><mn>2.09</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>2</mn></mrow></msup><mtext> </mtext><mrow><mi mathvariant=\"normal\">T</mi><mspace></mspace></mrow></mrow></math>"])}
          <${Grow} />
          <${Hand} red=${true}>${t('Half the marks: the direction is still missing!', 'لسه الاتجاه ناقص! اقلب الصفحة.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Q2, the direction', 'س2: الاتجاه')}</${H2}>
          <${Svg} h=${150} label="v out of the page, F to the right, B down the page">${Vec(130, 58, 110, 0, 'f', 3.8)}${Vec(130, 58, 0, 80, 'b', 3.8)}${Out(130, 58, 'v', 13)}${tx(94, 44, 'v = +z', 'r')}${tx(196, 44, 'F = +x', 'k')}${tx(142, 134, 'B = −y', 'k')}</${Svg}>
          ${Sol(['F has the direction of the acceleration: <b>+x</b> (right).', 'القوة في اتجاه العجلة: <bdi dir="ltr">+x</bdi> (يمين).'], ['Fingers out of the page (v), thumb to the right (F).', 'الصوابع خارجة من الورقة (السرعة)، والإبهام يمين (القوة).'], ['The fingers can then curl only <b>down the page</b>: B is along <b>−y</b>.', 'ساعتها الصوابع بتتني <b>لتحت</b> بس: المجال ناحية <bdi dir="ltr">−y</bdi>.'], ['Check with the cycle:', 'راجع بالدورة:', "<math><mrow><mover><mi>k</mi><mo stretchy=\"false\" class=\"wbk-acc\" style=\"math-depth:0;\">ˆ</mo></mover><mo>×</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mover><mi>j</mi><mo stretchy=\"false\" class=\"wbk-acc\" style=\"math-depth:0;\">ˆ</mo></mover><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">+</mo><mover><mi>i</mi><mo stretchy=\"false\" class=\"wbk-acc\" style=\"math-depth:0;\">ˆ</mo></mover></mrow></math>"])}
          <${Grow} />
          <${Hand}>${t('Answer: 2.09 × 10⁻² T, in the −y direction.', html`الإجابة: <bdi dir="ltr">2.09 × 10⁻² T</bdi> ناحية <bdi dir="ltr">−y</bdi>`)}</${Hand}>`),

        page(html`
          <${H2}>${t('Q3: 2400 volts, then the field', html`س3: <bdi dir="ltr">2400 V</bdi> وبعدها المجال`)}</${H2}>
          ${S('An electron is accelerated through 2400 V from rest and then enters a uniform 1.70 T field. Find the maximum and the minimum magnetic force.', 'عندنا electron اتسارع من السكون بفرق جهد <bdi dir="ltr">2400 V</bdi> ودخل مجال <bdi dir="ltr">1.70 T</bdi>. هات أكبر وأقل قوة.')}
          ${Sol(['Speed first, from the energy:', 'السرعة الأول من الطاقة:', "<math><mrow><mstyle displaystyle=\"false\" scriptlevel=\"0\"><mfrac><mn>1</mn><mn>2</mn></mfrac></mstyle><mi>m</mi><msup><mi>v</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>=</mo><mi>q</mi><mspace width=\"0.1667em\"></mspace><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><mi>V</mi></mrow></math>", "<span class=\"mw\"><math><mi>v</mi></math> <math><mrow><mrow></mrow><mo>=</mo><msqrt><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>2</mn><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1.6</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>19</mn></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>2400</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow><mrow><mn>9.11</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>31</mn></mrow></msup></mrow></mfrac></mstyle></msqrt></mrow></math></span>", "<math><mrow><mi>v</mi><mo>=</mo><mn>2.90</mn><mo>×</mo><msup><mn>10</mn><mn>7</mn></msup><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow><mi>/</mi><mrow><mi mathvariant=\"normal\">s</mi><mspace></mspace></mrow></mrow></mrow></math>"], ['Maximum, at 90°:', 'أكبر قوة عند 90:', "<span class=\"mw\"><math><mi>F</mi></math> <math><mrow><mrow></mrow><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1.6</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>19</mn></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>2.90</mn><mo>×</mo><msup><mn>10</mn><mn>7</mn></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1.70</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math></span>", "<math><mrow><msub><mi>F</mi><mrow><mi>m</mi><mi>a</mi><mi>x</mi></mrow></msub><mo>=</mo><mn>7.90</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>12</mn></mrow></msup><mtext> </mtext><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow></mrow></math>"], ['Minimum: <b>zero</b>, when v is parallel or antiparallel to B.', 'أقل قوة: <b>صفر</b>، لو السرعة مع المجال أو عكسه.'])}
          <${Grow} />
          <${Hand}>${t('"From rest through a voltage" means: find v first.', 'لو قال اتسارع بفرق جهد، هات السرعة الأول.')}</${Hand}>`),

        page(html`<${H2}>${t('Same electron, new field', 'نفس الـ electron ومجال جديد')}</${H2}><${Box} kind="exam">${mq('e-24', /accelerated through 2400 V/)}</${Box}>
          <${Box} kind="watch">${S('The answer of the sheet, 7.9 × 10<sup>−12</sup> N, is one of the choices. It belongs to <b>1.70 T</b>. Read the number on your paper.', 'إجابة الشيت <bdi dir="ltr">7.9 × 10<sup>−12</sup> N</bdi> موجودة في الاختيارات، ودي بتاعة <bdi dir="ltr">1.70 T</bdi>. اقرا الرقم اللي في ورقتك.')}</${Box}>`),

        page(html`<${H2}>${t('Q4: find the angle', 'س4: هات الزاوية')}</${H2}><${Box} kind="exam" title=${t('Sheet 6 (Example 6.1)', 'شيت 6 (مثال 6.1)')}>${mq('s4', /^A proton moving at/)}</${Box}>
          <${Reveal} id="s4s" label=${t('Show the steps', 'ورّيني الخطوات')}>${M("<span class=\"mw\"><math><mrow><mrow><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mi>F</mi><mrow><mi>q</mi><mi>v</mi><mi>B</mi></mrow></mfrac></mstyle></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>8.20</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>13</mn></mrow></msup></mrow><mrow><mn>1.088</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>12</mn></mrow></msup></mrow></mfrac></mstyle></mrow></math></span>", "<math><mrow><mrow><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi><mo>=</mo><mn>0.754</mn></mrow></math>")}
            <${Hand}>${t('The book gives only 48.9°. 131° is right too.', html`الكتاب كاتب <bdi dir="ltr">48.9°</bdi> بس، و <bdi dir="ltr">131°</bdi> صح كمان.`)}</${Hand}></${Reveal}>`),

        page(html`<${Box} kind="exam">${mq('b88', /^A proton travels at a speed of/)}</${Box}>
          ${M("<math><mrow><mi>F</mi><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1.6</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>19</mn></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>5</mn><mo>×</mo><msup><mn>10</mn><mn>7</mn></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>", "<math><mrow><mo form=\"prefix\" stretchy=\"false\">×</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1.0</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mspace width=\"0.1667em\"></mspace><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><msup><mn>30</mn><mo>∘</mo></msup></mrow></math>")}
          <${Hand} red=${true}>${t('Do not forget the sine: it is ½ here.', html`متنساش الـ sin: هنا بـ <bdi dir="ltr">½</bdi>`)}</${Hand}>`),

        page(html`
          <${H1}>${t('A wire is a crowd of charges', 'السلك زحمة شحنات')}</${H1}>
          ${S('A current is a <b>collection of many charged particles in motion</b>. So a wire with a current in a magnetic field feels a force: the <b>vector sum</b> of the forces on all the particles.', 'التيار <b>شحنات كتير بتتحرك</b>. فالسلك اللي فيه تيار جوه مجال بتأثر عليه قوة: <b>مجموع</b> القوى على كل الشحنات.')}
          ${S('It passes to the wire when the particles <b>collide with the atoms</b> of the wire.', 'والقوة بتوصل للسلك لما الشحنات <b>تخبط في ذراته</b>.')}
          ${TB('1fr 1fr', A ? [['السلك رأسي، والمجال داخل', 'بيحصل إيه'], ['مفيش تيار', 'بيفضل <b>رأسي</b>'], ['التيار <b>لفوق</b>', 'بيميل <b>شمال</b>'], ['التيار <b>لتحت</b>', 'بيميل <b>يمين</b>']] : [['Vertical wire, B into the page', 'What happens'], ['current zero', 'remains <b>vertical</b>'], ['current <b>upward</b>', 'deflects to the <b>left</b>'], ['current <b>downward</b>', 'deflects to the <b>right</b>']])}
          <${Grow} />
          <${Box} kind="pencil">${S('Same hand: fingers along the <b>current</b>, curl toward B, thumb is the force.', 'نفس الإيد: الصوابع مع <b>التيار</b>، وتتني ناحية المجال، والإبهام هو القوة.')}</${Box}>`, t('Force on a wire', 'القوة على سلك')),

        page(html`<${Fig} name="ph-wire-deflects" head=${t('Switch the current on', 'شغّل التيار')} />`),

        page(html`
          <${H2}>${t('Where F = ILB comes from', 'القانون جه منين')}</${H2}>
          ${S('A straight piece: length L, cross-section A, n charges per unit volume.', 'حتة سلك مستقيمة طولها L ومقطعها A، وفيها n شحنة في وحدة الحجم.')}
          ${Sol(['Force on one charge (drift velocity):', 'القوة على شحنة واحدة:', "<math><mrow><mi>q</mi><mspace width=\"0.1667em\"></mspace><msub><mover><mi>v</mi><mo stretchy=\"false\" class=\"tml-vec chr-sml wbk-sml-vec\">→</mo></mover><mi>d</mi></msub><mo>×</mo><mover><mi>B</mi><mo stretchy=\"false\" class=\"tml-vec chr-med wbk-med-vec\">→</mo></mover></mrow></math>"], ['The volume is AL, so there are nAL charges:', 'الحجم <bdi dir="ltr">AL</bdi>، يبقى عدد الشحنات <bdi dir="ltr">nAL</bdi>:', "<math><mrow><msub><mover><mi>F</mi><mo stretchy=\"false\" class=\"tml-vec chr-lrg wbk-lrg-vec\">→</mo></mover><mi>B</mi></msub><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>q</mi><mspace width=\"0.1667em\"></mspace><msub><mover><mi>v</mi><mo stretchy=\"false\" class=\"tml-vec chr-sml wbk-sml-vec\">→</mo></mover><mi>d</mi></msub><mo>×</mo><mover><mi>B</mi><mo stretchy=\"false\" class=\"tml-vec chr-med wbk-med-vec\">→</mo></mover><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mspace width=\"0.1667em\"></mspace><mi>n</mi><mi>A</mi><mi>L</mi></mrow></math>"], ['The current is I = nqv<sub>d</sub>A, so:', 'التيار <bdi dir="ltr">I = nqv<sub>d</sub>A</bdi>، يبقى:', "<math><mrow><msub><mover><mi>F</mi><mo stretchy=\"false\" class=\"tml-vec chr-lrg wbk-lrg-vec\">→</mo></mover><mi>B</mi></msub><mo>=</mo><mi>I</mi><mover><mi>L</mi><mo stretchy=\"false\" class=\"tml-vec chr-sml wbk-sml-vec\">→</mo></mover><mo>×</mo><mover><mi>B</mi><mo stretchy=\"false\" class=\"tml-vec chr-med wbk-med-vec\">→</mo></mover></mrow></math>", "<math><mrow><msub><mi>F</mi><mi>B</mi></msub><mo>=</mo><mi>I</mi><mi>L</mi><mi>B</mi><mrow><mspace width=\"0.1667em\"></mspace><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi></mrow></math>"])}
          ${S('<b>L</b> is a vector in the direction of the <b>current</b>. Its size is the length of the piece.', 'المتجه <b>L</b> في اتجاه <b>التيار</b>، ومقداره طول الحتة.')}
          <${Grow} />
          <${Box} kind="watch">${S('Only for a <b>straight</b> piece of wire in a <b>uniform</b> field.', 'القانون لسلك <b>مستقيم</b> في مجال <b>منتظم</b> بس.')}</${Box}>`),

        page(html`
          <${Interview} title=${t('A wire speaks', 'السلك بيتكلم')} sub=${t("Our interview. The facts are the lecture's.", 'الحوار من عندنا، والمعلومات من المحاضرة.')} lines=${A ? [
            ['إحنا', 'إمتى القوة عليك تبقى صفر؟'], ['هو', 'لما أنام <b>موازي</b> للمجال، معاه أو عكسه.'],
            ['إحنا', 'وإمتى تبقى أكبر حاجة؟'], ['هو', 'لما أقف <b>عمودي</b> عليه: <span class="ltr">F = ILB</span>'],
            ['إحنا', 'وعند 30 درجة؟'], ['هو', '<b>نص</b> الأكبر. وعند 60 حوالي <bdi dir="ltr">87%</bdi> منها.'],
            ['إحنا', 'والامتحان بيعمل إيه؟'], ['هو', 'بيقلب الكلمتين: parallel مكان perpendicular. اقرا الجملة لآخرها!']
          ] : [
            ['Us', 'When is the force on you zero?'], ['Him', 'When I lie <b>parallel</b> or antiparallel to the field.'],
            ['Us', 'And when is it maximum?'], ['Him', 'When I stand <b>perpendicular</b> to it: F = ILB.'],
            ['Us', 'What about 30°?'], ['Him', '<b>Half</b> the maximum. At 60° it is 87% of it.'],
            ['Us', 'And what does the exam do?'], ['Him', 'It swaps the two words, parallel and perpendicular. Read the sentence to the end!']
          ]} />
          <${Grow} />
          <${Hand} red=${true}>${t('Parallel: zero. Perpendicular: maximum.', 'موازي: صفر. عمودي: أكبر حاجة.')}</${Hand}>`),

        two(t('The swapped words', 'الكلمتين المقلوبين'), mq('e-stp', /strongest when the current is parallel/), mq('e-zpp', /zero when the current is perpendicular/)),
        page(html`<${Box} kind="exam">${mq('b87', /is equal to zero when$/)}</${Box}>`),
        page(html`<${Box} kind="exam">${mq('e-strong', /is the strongest when:/)}</${Box}>`),

        page(html`
          <${H2}>${t('Numbers in: 6 cm of wire', html`بالأرقام: <bdi dir="ltr">6 cm</bdi> سلك`)}</${H2}>
          ${S('<b>Lecture example (6.2).</b> A straight wire, 6 cm, carries 40 A in a uniform field of 0.5 T perpendicular to it. Find the force.', '<b>مثال المحاضرة (6.2).</b> سلك مستقيم <bdi dir="ltr">6 cm</bdi> وتياره <bdi dir="ltr">40 A</bdi> في مجال <bdi dir="ltr">0.5 T</bdi> عمودي عليه. هات القوة.')}
          ${M("<math><mrow><mi>F</mi><mo>=</mo><mi>I</mi><mi>L</mi><mi>B</mi><mrow><mspace width=\"0.1667em\"></mspace><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi></mrow></math>", "<span class=\"mw\"><math><mi>F</mi></math> <math><mrow><mrow></mrow><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>40</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>6</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>2</mn></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.5</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mspace width=\"0.1667em\"></mspace><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><msup><mn>90</mn><mo>∘</mo></msup></mrow></math></span>", "<math><mrow><mi>F</mi><mo>=</mo><mn>1.2</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow></mrow></math>")}
          <${Hand} red=${true}>${t('Change cm to m first.', 'حوّل السنتيمتر لمتر الأول.')}</${Hand}>
          <${Box} kind="exam" title=${prac}>${pq('p-w', /^A straight wire 0\.60 m/)}</${Box}>`),

        page(html`
          <${H2}>${t('Q5: a wire that floats', 'س5: سلك طاير')}</${H2}>
          <${Svg} h=${118} label="A horizontal wire with the magnetic force up and the weight down">
            <path d="M54 60H274" stroke="var(--ink)" strokeWidth="7" strokeLinecap="round" />${Vec(164, 56, 0, -46, 'f', 3.6)}${Vec(164, 64, 0, 46, 'v', 3.6)}${tx(176, 24, 'F = ILB', 'k')}${tx(176, 106, 'mg', 'r')}${Vec(70, 84, 44, 0, 'b', 2.6)}${tx(60, 106, 'I, south')}</${Svg}>
          ${S('A wire of 0.5 g/cm carries 2.00 A horizontally to the south. The minimum field that lifts it?', 'سلك كل سنتيمتر منه <bdi dir="ltr">0.5 g</bdi>، وتياره <bdi dir="ltr">2.00 A</bdi> أفقي ناحية الجنوب. أقل مجال يرفعه؟')}
          ${Sol(['Units first:', 'الوحدات الأول:', "<span class=\"mw\"><math><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mi>m</mi><mi>L</mi></mfrac></mstyle></math> <math><mrow><mrow></mrow><mo>=</mo><mn>0.5</mn><mo>×</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mn>100</mn><mn>1000</mn></mfrac></mstyle></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>0.05</mn><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">k</mi><mspace></mspace></mrow><mrow><mi mathvariant=\"normal\">g</mi><mspace></mspace></mrow><mi>/</mi><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow></mrow></mrow></math></span>"], ['The force carries the weight (90°):', 'القوة بتشيل الوزن:', "<math><mrow><mi>I</mi><mi>L</mi><mi>B</mi><mo>=</mo><mi>m</mi><mi>g</mi></mrow></math>", "<math><mrow><mi>B</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>m</mi><mi>/</mi><mi>L</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mi>g</mi></mrow><mi>I</mi></mfrac></mstyle></mrow></math>", "<math><mrow><mi>B</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>0.05</mn><mo>×</mo><mn>9.80</mn></mrow><mn>2.00</mn></mfrac></mstyle><mo>=</mo><mn>0.245</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">T</mi><mspace></mspace></mrow></mrow></math>"])}
          <${Grow} />
          <${Hand}>${t('Direction (not asked): B to the east ‡.', 'الاتجاه (مش مطلوب): المجال ناحية الشرق ‡.')}</${Hand}>`, t('Sheet 6: wires', 'شيت 6: الأسلاك')),

        page(html`<${Box} kind="exam" title=${t('Sheet 6', 'شيت 6')}>${mq('s5', /^A wire having a mass per unit length/)}</${Box}>
          <${Box} kind="brain">${S('We never needed the length of the wire. Why?', 'محتاجناش طول السلك خالص. ليه؟')}<${Reveal} id="len"><${Hand}>${t('A longer wire is heavier, but F grows with L too. L cancels.', 'الأطول أتقل، بس القوة كمان بتزيد مع الطول، فالطول بيروح.')}</${Hand}></${Reveal}></${Box}>`),

        page(html`<${H2}>${t('Q6: now with unit vectors', 'س6: بالمتجهات')}</${H2}><${Box} kind="exam" title=${t('Sheet 6', 'شيت 6')}>${mq('s6', /steady current of 2\.40 A/)}</${Box}>
          <${Reveal} id="s6s" label=${t('Show the steps', 'ورّيني الخطوات')}>${M("<math><mrow><mover><mi>F</mi><mo stretchy=\"false\" class=\"tml-vec chr-lrg wbk-lrg-vec\">→</mo></mover><mo>=</mo><mi>I</mi><mover><mi>L</mi><mo stretchy=\"false\" class=\"tml-vec chr-sml wbk-sml-vec\">→</mo></mover><mo>×</mo><mover><mi>B</mi><mo stretchy=\"false\" class=\"tml-vec chr-med wbk-med-vec\">→</mo></mover></mrow></math>", "<math><mrow><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>2.40</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.750</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1.60</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mspace width=\"0.1667em\"></mspace><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mover><mi>i</mi><mo stretchy=\"false\" class=\"wbk-acc\" style=\"math-depth:0;\">ˆ</mo></mover><mo>×</mo><mover><mi>k</mi><mo stretchy=\"false\" class=\"wbk-acc\" style=\"math-depth:0;\">ˆ</mo></mover><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>", "<math><mrow><mover><mi>F</mi><mo stretchy=\"false\" class=\"tml-vec chr-lrg wbk-lrg-vec\">→</mo></mover><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>2.88</mn><mspace width=\"0.1667em\"></mspace><mover><mi>j</mi><mo stretchy=\"false\" class=\"wbk-acc\" style=\"math-depth:0;\">ˆ</mo></mover><mtext> </mtext><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow></mrow></math>")}</${Reveal}>`),

        page(html`<${Fig} name="ph-wire-angle" head=${t('Q7: 60°, 90° and 120°', html`س7: عند <bdi dir="ltr">60° , 90° , 120°</bdi>`)} />`),

        page(html`
          <${H2}>${t('Q7 on paper', 'س7 على الورق')}</${H2}>
          ${S('A 2.80 m wire carries 5.0 A in a field of 0.39 T. Force at (a) 60.0°, (b) 90.0°, (c) 120°?', 'سلك <bdi dir="ltr">2.80 m</bdi> تياره <bdi dir="ltr">5.0 A</bdi> في مجال <bdi dir="ltr">0.39 T</bdi>. القوة عند <bdi dir="ltr">60° , 90° , 120°</bdi>؟')}
          ${Sol(['Work out ILB once:', 'احسب <bdi dir="ltr">ILB</bdi> مرة واحدة:', "<span class=\"mw\"><math><mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>5.0</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>2.80</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.39</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>5.46</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow></mrow></math></span>"], ['Then multiply by each sine:', 'وبعدها اضرب في كل sin:', "<math><mrow><mn>5.46</mn><mrow><mspace width=\"0.1667em\"></mspace><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><msup><mn>60</mn><mo>∘</mo></msup><mo>=</mo><mn>4.73</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow></mrow></math>", "<math><mrow><mn>5.46</mn><mrow><mspace width=\"0.1667em\"></mspace><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><msup><mn>90</mn><mo>∘</mo></msup><mo>=</mo><mn>5.46</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow></mrow></math>", "<math><mrow><mn>5.46</mn><mrow><mspace width=\"0.1667em\"></mspace><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><msup><mn>120</mn><mo>∘</mo></msup><mo>=</mo><mn>4.73</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow></mrow></math>"])}
          ${S('(a) and (c) are equal, because sin 120° = sin 60°.', 'الأولى والتالتة زي بعض، لأن: <span class="ltr">sin 120° = sin 60°</span>')}
          <${Grow} />
          <${Hand}>${t('sin(180° − θ) = sin θ. Again.', html`نفس الحكاية تاني: <bdi dir="ltr">sin(180° − θ) = sin θ</bdi>`)}</${Hand}>`),

        page(html`<${H2}>${t('The triangle trap', 'فخ المثلث')}</${H2}><${Box} kind="exam" title=${t('Book, Chapter 6', 'الكتاب، الفصل 6')}>${mq('k4', /shape of a right triangle/)}</${Box}>`),

        page(html`
          <${H2}>${t('Why the triangle gives zero', 'ليه المثلث طلع صفر')}</${H2}>
          <${Svg} h=${142} label="A right triangle with the field parallel to the hypotenuse: the force on one side is out of the page and on the other into the page">
            ${[26, 72, 130].map(y => html`<g key=${y} opacity=".5">${Vec(8, y, 300, 0, 'b', 1.8)}</g>`)}${Wire('M70 116H258L164 22Z')}${Flow('M70 116H258L164 22Z', 1)}${In(212, 70, 'f', 10)}${Out(116, 70, 'f', 10)}${tx(230, 62, 'F into', 'k')}${tx(56, 62, 'F out', 'k')}${tx(292, 20, 'B', 'k')}</${Svg}>
          ${S('Each equal side makes 45° with the field, so both forces have the same size:', 'كل ضلع عامل <bdi dir="ltr">45°</bdi> مع المجال، فالقوتين نفس المقدار:')}
          ${M("<span class=\"mw\"><math><mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>2.0</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.15</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.7</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mspace width=\"0.1667em\"></mspace><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><msup><mn>45</mn><mo>∘</mo></msup></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>0.148</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow></mrow></math></span>")}
          ${S('Use your hand on each: the current goes <b>up</b> along one side and <b>down</b> along the other. One force is <b>out</b> of the page, the other <b>into</b> it. They cancel.', 'جرّب إيدك: التيار <b>طالع</b> في ضلع و <b>نازل</b> في التاني. قوة <b>خارجة</b> من الورقة والتانية <b>داخلة</b>. فبيلغوا بعض.')}
          <${Grow} />
          <${Hand}>${t('The hypotenuse is parallel to B: zero too.', 'والوتر موازي للمجال: برضه صفر.')}</${Hand}>`),

        page(html`
          <${H1}>${t('Round and round', 'لف ودوران')}</${H1}>
          ${S('A magnetic force can move charged particles in <b>circular or spiral paths</b>. Particle accelerators keep <b>protons</b> on circular paths. <b>Cosmic rays</b> follow spiral paths in the field of planets and astrophysical objects.', 'القوة المغناطيسية ممكن تمشّي الشحنات في <b>دايرة أو مسار حلزوني</b>. الـ particle accelerators بتخلي الـ <b>protons</b> تلف في دايرة، والـ <b>cosmic rays</b> بتلف حلزوني في مجال الكواكب والأجرام.')}
          ${S('<b>Special case:</b> a positive particle with v <b>perpendicular</b> to a uniform B.', '<b>الحالة المهمة:</b> شحنة موجبة سرعتها <b>عمودية</b> على مجال منتظم.')}
          <${UL} items=${A ? ['المسار <b>دايرة</b> في مستوى عمودي على المجال.', 'القوة دايمًا <b>ناحية المركز</b>، وبتعمل centripetal acceleration بتغيّر اتجاه السرعة.', 'المجال داخل جوه الورقة: الموجبة بتلف <b>عكس عقارب الساعة</b>، والسالبة معاها.'] : ['The path is a <b>circle</b> in a plane perpendicular to B.', 'The force is always directed <b>toward the center</b>. It causes a centripetal acceleration that changes the direction of the velocity.', 'Field into the page: a positive charge goes <b>counterclockwise</b>, a negative one clockwise.']} />
          <${Grow} />
          <${Hand}>${t('Check: at the right side v is up, so F is left.', 'راجع: على اليمين السرعة لفوق، فالقوة شمال.')}</${Hand}>`, t('Circular motion', 'الحركة في دايرة')),

        page(html`<${Fig} name="ph-orbit" head=${t('Faster, but not sooner', 'أسرع، بس نفس الوقت')} />`),

        page(html`
          <${H2}>${t('Four formulas from one line', 'أربع قوانين من سطر واحد')}</${H2}>
          ${Sol(['The magnetic force is the centripetal force:', 'القوة المغناطيسية هي القوة المركزية:', "<math><mrow><mi>q</mi><mi>v</mi><mi>B</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mi>m</mi><msup><mi>v</mi><mn class=\"tml-sml-pad\">2</mn></msup></mrow><mi>r</mi></mfrac></mstyle></mrow></math>", "<math><mrow><mi>r</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mi>m</mi><mi>v</mi></mrow><mrow><mi>q</mi><mi>B</mi></mrow></mfrac></mstyle></mrow></math>"], ['Angular speed:', 'السرعة الزاوية:', "<math><mrow><mi>ω</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mi>v</mi><mi>r</mi></mfrac></mstyle><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mi>q</mi><mi>B</mi></mrow><mi>m</mi></mfrac></mstyle></mrow></math>"], ['Period, circumference over speed:', 'زمن الدورة، المحيط على السرعة:', "<math><mrow><mi>T</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>2</mn><mi>π</mi><mi>r</mi></mrow><mi>v</mi></mfrac></mstyle><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>2</mn><mi>π</mi></mrow><mi>ω</mi></mfrac></mstyle><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>2</mn><mi>π</mi><mi>m</mi></mrow><mrow><mi>q</mi><mi>B</mi></mrow></mfrac></mstyle></mrow></math>"], ['Frequency:', 'التردد:', "<math><mrow><mi>f</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mn>1</mn><mi>T</mi></mfrac></mstyle><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mi>v</mi><mrow><mn>2</mn><mi>π</mi><mi>r</mi></mrow></mfrac></mstyle><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mi>q</mi><mi>B</mi></mrow><mrow><mn>2</mn><mi>π</mi><mi>m</mi></mrow></mfrac></mstyle></mrow></math>"])}
          <${Grow} />
          <${Box} kind="watch">${S('Book Eq. 6.10 prints 2<b>μ</b>m. It must be 2<b>π</b>m, as on the slide ‡.', 'معادلة 6.10 في الكتاب مكتوبة <bdi dir="ltr">2μm</bdi>، والصح <bdi dir="ltr">2πm</bdi> زي السلايد ‡.')}</${Box}>`),

        page(html`
          <${H2}>${t('What depends on what', 'مين بيعتمد على مين')}</${H2}>
          <${UL} items=${A ? ['نصف القطر <b>طردي</b> مع الـ linear momentum <bdi dir="ltr">(mv)</bdi>.', 'و <b>عكسي</b> مع الشحنة q ومع المجال B.', 'لكن ω و T <b>مش بيعتمدوا على السرعة ولا على نصف القطر</b>.'] : ['The radius is <b>proportional</b> to the linear momentum mv,', 'and <b>inversely proportional</b> to the charge q and to the field B.', 'But ω and T <b>do not depend on the linear speed or on the radius</b> of the orbit.']} />
          <${Box} kind="exam" title=${prac}>${pq('p-rT', /Its speed is doubled/)}</${Box}>`),

        page(html`
          <${H2}>${t('Lecture example: a 14 cm orbit', html`مثال المحاضرة: دايرة <bdi dir="ltr">14 cm</bdi>`)}</${H2}>
          ${S('A proton moves in a circle of radius 14 cm in a uniform 0.35 T field perpendicular to its velocity. Find its linear speed.', 'عندنا proton بيلف في دايرة نصف قطرها <bdi dir="ltr">14 cm</bdi> في مجال <bdi dir="ltr">0.35 T</bdi> عمودي على سرعته. هات السرعة.')}
          ${M("<math><mrow><mi>v</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mi>q</mi><mi>B</mi><mi>r</mi></mrow><mi>m</mi></mfrac></mstyle></mrow></math>", "<math><mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1.6</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>19</mn></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.35</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.14</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow><mrow><mn>1.67</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>27</mn></mrow></msup></mrow></mfrac></mstyle></mrow></math>", "<math><mrow><mi>v</mi><mo>=</mo><mn>4.7</mn><mo>×</mo><msup><mn>10</mn><mn>6</mn></msup><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow><mi>/</mi><mrow><mi mathvariant=\"normal\">s</mi><mspace></mspace></mrow></mrow></mrow></math>")}
          ${S('Going further with the same numbers:', 'ولو كملنا بنفس الأرقام:')}
          ${M("<math><mrow><mi>ω</mi><mo>=</mo><mi>q</mi><mi>B</mi><mi>/</mi><mi>m</mi><mo>=</mo><mn>3.35</mn><mo>×</mo><msup><mn>10</mn><mn>7</mn></msup><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">r</mi><mspace></mspace></mrow><mrow><mi mathvariant=\"normal\">a</mi><mspace></mspace></mrow><mrow><mi mathvariant=\"normal\">d</mi><mspace></mspace></mrow><mi>/</mi><mrow><mi mathvariant=\"normal\">s</mi><mspace></mspace></mrow></mrow></mrow></math>", "<math><mrow><mi>T</mi><mo>=</mo><mn>2</mn><mi>π</mi><mi>/</mi><mi>ω</mi><mo>=</mo><mn>1.87</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>7</mn></mrow></msup><mtext> </mtext><mrow><mi mathvariant=\"normal\">s</mi><mspace></mspace></mrow></mrow></math>", "<math><mrow><mi>f</mi><mo>=</mo><mn>1</mn><mi>/</mi><mi>T</mi><mo>=</mo><mn>5.34</mn><mo>×</mo><msup><mn>10</mn><mn>6</mn></msup><mtext> </mtext><mpadded lspace=\"0\"><mi>Hz</mi></mpadded></mrow></math>")}
          <${Grow} />
          <${Hand}>${t('Five million turns in one second!', 'خمسة مليون لفة في الثانية!')}</${Hand}>`),


        page(html`
          <${H1}>${t('Torque: the turning effect', 'الـ torque: تأثير اللف')}</${H1}>
          <${Def}>${X('"Torque (τ) is the force to rotate an object about some axis."', 'تعريف السلايد:<span class="ltr">"Torque (τ) is the force to rotate an object about some axis."</span>')}</${Def}>
          ${M("<math><mrow><mi>τ</mi><mo>=</mo><mi>F</mi><mi>r</mi></mrow></math>")}
          ${S('r is the distance between the axis of rotation and the line of action of the force. Unit: N·m.', 'المسافة r بين محور الدوران وخط عمل القوة. والوحدة <bdi dir="ltr">N·m</bdi>.')}
          <${Box} kind="exam">${mq('e-tau', /^Torque/)}</${Box}>
          <${Grow} />
          ${S("‡ Strictly, a torque is not a force but the <b>turning effect</b> of a force. The exam used the slide's sentence, so know it as it is written.", '‡ بالدقة الـ torque مش قوة، ده <b>تأثير القوة في اللف</b>. بس الامتحان جاب جملة السلايد، فاحفظها زي ما هي.')}`, t('Torque on a loop', 'الـ torque على loop')),

        page(html`<${Fig} name="ph-loop-forces" head=${t('B parallel to the plane of the loop', 'المجال موازي لمستوى الـ loop')} />`),

        page(html`
          <${H2}>${t('The same on paper', 'نفس الكلام على الورق')}</${H2}>
          ${S('A rectangular loop: sides a (vertical) and b (horizontal), current I, B parallel to its plane.', 'الـ loop مستطيل: ضلعه الرأسي a والأفقي b، وتياره I، والمجال موازي لمستواه.')}
          ${Sol(['Sides 1 and 3 are parallel to B:', 'الضلعين 1 و 3 موازيين للمجال:', "<math><mrow><msub><mi>F</mi><mn>1</mn></msub><mo>=</mo><msub><mi>F</mi><mn>3</mn></msub><mo>=</mo><mn>0</mn></mrow></math>"], ['Sides 2 and 4 are perpendicular to B:', 'الضلعين 2 و 4 عموديين عليه:', "<math><mrow><msub><mi>F</mi><mn>2</mn></msub><mo>=</mo><msub><mi>F</mi><mn>4</mn></msub><mo>=</mo><mi>I</mi><mi>a</mi><mi>B</mi></mrow></math>"], ['Each acts at b/2 from the axis O, and both turn the loop the same way:', 'كل واحدة على بعد <bdi dir="ltr">b/2</bdi> من المحور، والاتنين بيلفوا نفس اللفة:', "<math><mrow><msub><mi>τ</mi><mrow><mi>m</mi><mi>a</mi><mi>x</mi></mrow></msub><mo>=</mo><msub><mi>F</mi><mn>2</mn></msub><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mi>b</mi><mn>2</mn></mfrac></mstyle><mo>+</mo><msub><mi>F</mi><mn>4</mn></msub><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mi>b</mi><mn>2</mn></mfrac></mstyle></mrow></math>", "<math><mrow><mo>=</mo><mi>I</mi><mi>a</mi><mi>b</mi><mi>B</mi></mrow></math>"], ['The area is A = ab:', 'المساحة <bdi dir="ltr">A = ab</bdi>:', "<math><mrow><msub><mi>τ</mi><mrow><mi>m</mi><mi>a</mi><mi>x</mi></mrow></msub><mo>=</mo><mi>I</mi><mi>A</mi><mi>B</mi></mrow></math>"])}
          <${Grow} />
          <${Box} kind="watch">${S('This maximum is valid <b>only when B is parallel to the plane</b> of the loop.', 'القيمة العظمى دي صح <b>بس لما المجال يبقى موازي لمستوى</b> الـ loop.')}</${Box}>`),

        page(html`<${Fig} name="ph-loop-angle" head=${t('Now tilt the loop', 'دلوقتي ميّل الـ loop')} />`),

        page(html`
          <${H2}>${t('Torque at any angle', 'الـ torque عند أي زاوية')}</${H2}>
          ${S('The vector <b>A</b> is perpendicular to the plane of the loop, and its size is the area. θ is the angle between <b>A</b> and <b>B</b>.', 'المتجه <b>A</b> عمودي على مستوى الـ loop ومقداره المساحة. والزاوية θ بين <b>A</b> و <b>B</b>.')}
          ${S('F₁ and F₃ <b>cancel</b> and give no torque: they pass through the axis O. F₂ and F₄ act at (b/2) sin θ:', 'القوتين F₁ و F₃ <b>بيلغوا بعض</b> ومفيش منهم torque، لأنهم معدّيين بالمحور O. أما F₂ و F₄ فبعدهم <bdi dir="ltr">(b/2) sin θ</bdi>:')}
          ${M("<math><mrow><mi>τ</mi><mo>=</mo><mn>2</mn><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>I</mi><mi>a</mi><mi>B</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mi>b</mi><mn>2</mn></mfrac></mstyle><mrow><mspace width=\"0.1667em\"></mspace><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi></mrow></math>", "<math><mrow><mi>τ</mi><mo>=</mo><mi>I</mi><mi>A</mi><mi>B</mi><mrow><mspace width=\"0.1667em\"></mspace><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi></mrow></math>", "<math><mrow><mover><mi>τ</mi><mo stretchy=\"false\">→</mo></mover><mo>=</mo><mi>I</mi><mover><mi>A</mi><mo stretchy=\"false\" class=\"tml-vec chr-lrg wbk-lrg-vec\">→</mo></mover><mo>×</mo><mover><mi>B</mi><mo stretchy=\"false\" class=\"tml-vec chr-med wbk-med-vec\">→</mo></mover></mrow></math>")}
          ${TB('1fr 74px 96px', A ? [['المجال', 'θ', 'الـ torque'], ['موازي للمستوى', '<bdi dir="ltr">90°</bdi>', 'أكبر حاجة <bdi dir="ltr">IAB</bdi>'], ['مايل', 'بينهم', '<bdi dir="ltr">IAB sin θ</bdi>'], ['عمودي على المستوى', '<bdi dir="ltr">0°</bdi>', 'صفر']] : [['Field', 'θ', 'Torque'], ['parallel to the plane', '90°', 'maximum, IAB'], ['at some angle', 'between', 'IAB sin θ'], ['perpendicular to the plane', '0°', 'zero']])}`),

        page(html`
          <${Box} kind="watch">${S('θ is measured from the <b>normal</b>, not from the plane. "The field makes 30° with the <b>plane</b>" means θ = <b>60°</b>.', 'الزاوية من <b>العمودي</b> على الـ loop مش من المستوى. لو قال المجال عامل <bdi dir="ltr">30°</bdi> مع <b>المستوى</b>، يبقى <bdi dir="ltr">θ = 60°</bdi>.')}</${Box}>
          <${Box} kind="exam" title=${prac}>${pq('p-coil', /^A coil of 50 turns/)}</${Box}>`),

        page(html`
          <${H2}>${t('Repairs in the book and slides ‡', 'تصليحات للكتاب والسلايدز ‡')}</${H2}>
          <${UL} items=${A ? ['صفحة 144 كاتبة إن F₂ و F₄ على الضلعين <bdi dir="ltr">(1), (3)</bdi>. الصح <bdi dir="ltr">(2), (4)</bdi> زي السلايد.', 'كاتبين <bdi dir="ltr">τ<sub>max</sub></bdi> قدام <bdi dir="ltr">IAB sin θ</bdi>. ده الـ torque عند <b>أي</b> زاوية، والأكبر هو <bdi dir="ltr">IAB</bdi> بس.', 'مكتوب <bdi dir="ltr">sin θ = 90°</bdi> والمقصود <bdi dir="ltr">θ = 90°</bdi>.', 'في مثال 6.4 (a) الكتاب حاطط <bdi dir="ltr">0.35</bdi> مكان المساحة. الناتج المطبوع صح، بس بييجي من <bdi dir="ltr">4.59 × 10<sup>−3</sup> m²</bdi>.'] : ['Page 144 says F₂ and F₄ act on "sides (1) and (3)". It must be sides <b>(2) and (4)</b>, as on the slide.', 'They write τ<sub>max</sub> in front of IAB sin θ. That is the torque at <b>any</b> angle. Only IAB is the maximum.', '"sin θ = 90°" means <b>θ = 90°</b>.', 'Example 6.4 (a) prints 0.35 in the place of the area. The printed result is right, but it comes from A = 4.59 × 10<sup>−3</sup> m².']} />
          <${Talk} who="lens">${X('So when the paper gives you an angle, first ask: the angle with <b>what</b>?', 'يعني لما الورقة تدّيك زاوية، اسأل الأول: زاوية مع <b>إيه</b>؟')}</${Talk}>`),

        page(html`
          <${H1}>${t('The magnetic dipole moment', 'الـ magnetic dipole moment')}</${H1}>
          <${Def}>${X('The product <b>IA</b> is defined to be the <b>magnetic dipole moment</b> μ of the loop (often simply the "magnetic moment").', 'حاصل ضرب التيار في المساحة <b>IA</b> اسمه <b>magnetic dipole moment</b> ورمزه μ، أو magnetic moment على طول.')}</${Def}>
          ${M("<math><mrow><mover><mi>μ</mi><mo stretchy=\"false\">→</mo></mover><mo>=</mo><mi>I</mi><mover><mi>A</mi><mo stretchy=\"false\" class=\"tml-vec chr-lrg wbk-lrg-vec\">→</mo></mover></mrow></math>", "<math><mrow><mover><mi>μ</mi><mo stretchy=\"false\">→</mo></mover><mo>=</mo><mi>N</mi><mi>I</mi><mover><mi>A</mi><mo stretchy=\"false\" class=\"tml-vec chr-lrg wbk-lrg-vec\">→</mo></mover><mspace width=\"1em\"></mspace><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>N</mi><mtext> </mtext><mtext>loops</mtext><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>")}
          ${S('SI unit: <b>A·m²</b>. The torque becomes:', 'الوحدة: <bdi dir="ltr">A·m²</bdi>. والـ torque يبقى:')}
          ${M("<math><mrow><mover><mi>τ</mi><mo stretchy=\"false\">→</mo></mover><mo>=</mo><mover><mi>μ</mi><mo stretchy=\"false\">→</mo></mover><mo>×</mo><mover><mi>B</mi><mo stretchy=\"false\" class=\"tml-vec chr-med wbk-med-vec\">→</mo></mover></mrow></math>", "<math><mrow><mi>τ</mi><mo>=</mo><mi>μ</mi><mi>B</mi><mrow><mspace width=\"0.1667em\"></mspace><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi><mo>=</mo><mi>N</mi><mi>I</mi><mi>A</mi><mi>B</mi><mrow><mspace width=\"0.1667em\"></mspace><mi>sin</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi></mrow></math>")}
          ${S('It is valid for a loop of <b>any shape</b>, not only a rectangle.', 'والقانون صح لأي <b>شكل</b> loop، مش المستطيل بس.')}
          <${Grow} />
          <${Hand}>${t('Curl the right hand with the current: the thumb is μ ‡.', 'لف إيدك اليمين مع التيار: الإبهام هو μ ‡.')}</${Hand}>`, t('Magnetic moment', 'الـ magnetic moment')),

        page(html`<${Fig} name="ph-coil-moment" head=${t('Example 6.4, live', 'مثال 6.4 شغّال')} />`),

        page(html`
          <${H2}>${t('Example 6.4 on paper', 'مثال 6.4 على الورق')}</${H2}>
          ${S('A coil, 5.40 cm × 8.50 cm, 25 turns, 15.0 mA. A 0.350 T field is parallel to its plane. Find μ and the torque.', 'عندنا coil فيه 25 لفة وتياره <bdi dir="ltr">15.0 mA</bdi>، والمجال <bdi dir="ltr">0.350 T</bdi> موازي لمستواه. هات μ والـ torque. <span class="ltr">5.40 cm × 8.50 cm</span>')}
          ${Sol(['Area in m²:', 'المساحة بالمتر المربع:', "<math><mrow><mi>A</mi><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.0540</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.0850</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>", "<math><mrow><mi>A</mi><mo>=</mo><mn>4.59</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>3</mn></mrow></msup><mtext> </mtext><msup><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow><mn>2</mn></msup></mrow></math>"], ['Magnetic moment:', 'الـ magnetic moment:', "<math><mrow><mi>μ</mi><mo>=</mo><mi>N</mi><mi>I</mi><mi>A</mi></mrow></math>", "<math><mrow><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>25</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>15.0</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>3</mn></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>4.59</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>3</mn></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>", "<math><mrow><mi>μ</mi><mo>=</mo><mn>1.72</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>3</mn></mrow></msup><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">A</mi><mspace></mspace></mrow><mo>⋅</mo><msup><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow><mn>2</mn></msup></mrow></mrow></math>"], ['Parallel to the plane, so θ = 90°:', 'موازي للمستوى، يبقى <bdi dir="ltr">θ = 90°</bdi>:', "<math><mrow><mi>τ</mi><mo>=</mo><mi>μ</mi><mi>B</mi><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1.72</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>3</mn></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.350</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>", "<math><mrow><mi>τ</mi><mo>=</mo><mn>6.02</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>4</mn></mrow></msup><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow><mo>⋅</mo><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow></mrow></mrow></math>"])}`),

        page(html`<${H2}>${t('Moment questions', 'أسئلة الـ moment')}</${H2}><${Box} kind="exam">${mq('e-mu', /units of magnetic dipole moment/)}<${Gap} h=${10} />${mq('e-120', /120 turns/)}</${Box}>
          <${Hand} red=${true}>${t('cm × cm: multiply by 10⁻⁴ to get m².', html`من <bdi dir="ltr">cm²</bdi> لـ <bdi dir="ltr">m²</bdi> اضرب في <bdi dir="ltr">10⁻⁴</bdi>`)}</${Hand}>`),

        page(html`<${H2}>${t('Q8: a small bar magnet', 'س8: مغناطيس صغير')}</${H2}><${Box} kind="exam" title=${t('Sheet 6', 'شيت 6')}>${mq('s8', /^A small bar magnet/)}</${Box}>
          <${Reveal} id="s8s" label=${t('Show the steps', 'ورّيني الخطوات')}>${M("<math><mrow><mi>μ</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><msub><mi>τ</mi><mrow><mi>m</mi><mi>a</mi><mi>x</mi></mrow></msub><mi>B</mi></mfrac></mstyle><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>4.6</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>3</mn></mrow></msup></mrow><mn>0.250</mn></mfrac></mstyle></mrow></math>", "<math><mrow><mi>μ</mi><mo>=</mo><mn>1.84</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>2</mn></mrow></msup><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">A</mi><mspace></mspace></mrow><mo>⋅</mo><msup><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow><mn>2</mn></msup></mrow></mrow></math>")}
            <${Hand}>${t('Maximum torque, so sin θ = 1.', html`أكبر torque يعني <bdi dir="ltr">sin θ = 1</bdi>`)}</${Hand}></${Reveal}>`, t('Sheet 6: loops', 'شيت 6: الـ loops')),

        page(html`
          <${H2}>${t('Q9: a circle, and its diameter', 'س9: دايرة، والمعطى القطر')}</${H2}>
          ${S('A wire circle of <b>diameter</b> 10.0 cm in a 3.0 mT field carries 5.0 A. Find the maximum torque.', 'سلك دايرة <b>قطرها</b> <bdi dir="ltr">10.0 cm</bdi> في مجال <bdi dir="ltr">3.0 mT</bdi> وتياره <bdi dir="ltr">5.0 A</bdi>. هات أكبر torque.')}
          ${Sol(['Radius = half the diameter = 0.050 m:', 'نصف القطر <bdi dir="ltr">0.050 m</bdi>:', "<span class=\"mw\"><math><mi>A</mi></math> <math><mrow><mrow></mrow><mo>=</mo><mi>π</mi><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.050</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mn>2</mn></msup></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>7.85</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>3</mn></mrow></msup><mtext> </mtext><msup><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow><mn>2</mn></msup></mrow></math></span>"], ['One loop, N = 1:', 'لفة واحدة:', "<math><mrow><msub><mi>τ</mi><mrow><mi>m</mi><mi>a</mi><mi>x</mi></mrow></msub><mo>=</mo><mi>N</mi><mi>I</mi><mi>A</mi><mi>B</mi></mrow></math>", "<math><mrow><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>5.0</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>7.85</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>3</mn></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>3.0</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>3</mn></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>", "<math><mrow><msub><mi>τ</mi><mrow><mi>m</mi><mi>a</mi><mi>x</mi></mrow></msub><mo>=</mo><mn>1.18</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>4</mn></mrow></msup><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow><mo>⋅</mo><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow></mrow></mrow></math>"])}
          ${S('That is 118 μN·m.', 'يعني <bdi dir="ltr">118 μN·m</bdi>.')}
          <${Grow} />
          <${Box} kind="watch">${S("The sheet's hint line prints π(0.5)². It is <b>π(0.05)²</b>, as its next line uses ‡.", 'سطر المساحة في الشيت مطبوع <bdi dir="ltr">π(0.5)²</bdi>. الصح <bdi dir="ltr">π(0.05)²</bdi> زي السطر اللي بعده ‡.')}</${Box}>`),

        page(html`<${Box} kind="exam" title=${t('Sheet 6', 'شيت 6')}>${mq('s9', /formed into a circle/)}</${Box}>`),

        page(html`
          <${H2}>${t('Q10: this time the circumference', 'س10: المرة دي المحيط')}</${H2}>
          ${S('17.0 mA in a single circular loop of 2.0 m <b>circumference</b>. A 0.8 T field is parallel to its plane. Find μ and the torque.', 'تيار <bdi dir="ltr">17.0 mA</bdi> في loop دايري واحد <b>محيطه</b> <bdi dir="ltr">2.0 m</bdi>، والمجال <bdi dir="ltr">0.8 T</bdi> موازي لمستواه. هات μ والـ torque.')}
          ${Sol(['Radius, then area:', 'نصف القطر وبعدها المساحة:', "<math><mrow><mi>r</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mn>2.0</mn><mrow><mn>2</mn><mi>π</mi></mrow></mfrac></mstyle><mo>=</mo><mn>0.318</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow></mrow></math>", "<math><mrow><mi>A</mi><mo>=</mo><mi>π</mi><msup><mi>r</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>=</mo><mn>0.318</mn><mtext> </mtext><msup><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow><mn>2</mn></msup></mrow></math>"], ['Magnetic moment:', 'الـ magnetic moment:', "<math><mrow><mi>μ</mi><mo>=</mo><mi>I</mi><mi>A</mi><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>17.0</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>3</mn></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.318</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>", "<math><mrow><mi>μ</mi><mo>=</mo><mn>5.41</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>3</mn></mrow></msup><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">A</mi><mspace></mspace></mrow><mo>⋅</mo><msup><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow><mn>2</mn></msup></mrow></mrow></math>"], ['Torque at θ = 90°:', 'الـ torque عند 90:', "<math><mrow><mi>τ</mi><mo>=</mo><mi>μ</mi><mi>B</mi><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>5.41</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>3</mn></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.8</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>", "<math><mrow><mi>τ</mi><mo>=</mo><mn>4.33</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>3</mn></mrow></msup><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow><mo>⋅</mo><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow></mrow></mrow></math>"])}
          <${Grow} />
          <${Hand}>${t('r and A look equal only because πr = 1 here.', html`تساوي r و A صدفة، لأن <bdi dir="ltr">πr = 1</bdi> هنا.`)}</${Hand}>`),

        page(html`
          <${Box} kind="pencil" title=${t('Match the formula', 'وصّل القانون')}>
            <${Match} id="fm" left=${['qvB sin θ', 'ILB sin θ', 'mv / qB', '2πm / qB', 'qB / m', 'NIA', 'μB sin θ']} right=${A ? ['زمن الدورة', 'الـ torque', 'القوة على شحنة', 'الـ magnetic moment', 'نصف القطر', 'القوة على سلك', 'السرعة الزاوية'] : ['period', 'torque', 'force on a charge', 'magnetic moment', 'radius', 'force on a wire', 'angular speed']} answer=${[2, 5, 4, 0, 6, 3, 1]} /></${Box}>`, t('Review', 'مراجعة')),

        page(html`
          <${Dumb} qa=${A ? [
            ['لو الشحنة سالبة، أحط السالب في القانون؟', 'لا. احسب المقدار من غير إشارة، وبعدين اعكس <b>الاتجاه</b>.'],
            ['ليه الـ period مش بيتغيّر لما السرعة تزيد؟', 'الدايرة بتكبر بنفس النسبة، فالطريق الأطول بيتمشي بسرعة أكبر في نفس الوقت.'],
            ['الـ θ في كل القوانين واحدة؟', 'لا. في الشحنة مع السرعة، وفي السلك مع التيار، وفي الـ loop مع <b>العمودي</b>. وكلهم مع المجال.'],
            ['الـ loop في مجال موازي لمستواه: صفر ولا أكبر حاجة؟', '<b>أكبر</b> torque. متلخبطش مع السلك: السلك الموازي قوته صفر.']
          ] : [
            ['For a negative charge, do I put the minus sign in the formula?', 'No. Work out the size without it, then reverse the <b>direction</b>.'],
            ['Why does the period not change when the speed grows?', 'The circle grows in the same ratio. A longer way at a higher speed takes the same time.'],
            ['Is θ the same angle in all the formulas?', 'No. It is always measured to B, but from v for a charge, from the current for a wire, and from the <b>normal</b> for a loop.'],
            ['Field parallel to the plane of a loop: zero or maximum?', '<b>Maximum</b> torque. Do not mix it with the wire: a wire parallel to B feels no force.']
          ]} />`),

        page(html`
          <${Bullets} items=${A ? [
            'الخطوط بره المغناطيس بتخرج من N وتدخل في S.', 'القوة على شحنة: <span class="ltr">F = qvB sin θ</span>وبس لو الشحنة <b>بتتحرك</b>.', 'الإيد اليمين للموجبة، و <b>اعكس</b> للـ electron.', 'الوحدة: <span class="ltr">1 T = 1 N/(A·m) = 10⁴ G</span>', 'القوة المغناطيسية <b>مش بتعمل شغل</b>، ومقدار السرعة ثابت.', 'السلك: <span class="ltr">F = ILB sin θ</span>موازي صفر، وعمودي أكبر حاجة.', 'الدايرة: <span class="ltr">r = mv/qB,  T = 2πm/qB</span>والـ T مش بيعتمد على السرعة.', 'الـ loop: <span class="ltr">μ = NIA,  τ = μB sin θ</span>والزاوية من <b>العمودي</b>.'
          ] : [
            'Outside a magnet the lines leave N and enter S.', 'Force on a charge: F = qvB sin θ, only when it is <b>moving</b>.', 'Right hand for a positive charge. <b>Reverse</b> for an electron.', '1 T = 1 N/(A·m) = 1 kg/(C·s) = 10⁴ G.', 'A steady magnetic field does <b>no work</b>: the speed stays constant.', 'Wire: F = ILB sin θ. Parallel is zero, perpendicular is maximum.', 'Circle: r = mv/qB and T = 2πm/qB. T does not depend on the speed.', 'Loop: μ = NIA and τ = μB sin θ, with θ from the <b>normal</b>.', 'B parallel to the plane of a loop: maximum torque, IAB.'
          ]} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('You can put your hand down now', 'نزّل إيدك بقى')}</${H1}>
            <${P}>${t('Next: a current makes its own magnetic field. Lecture 8.', 'الجاي: التيار نفسه بيعمل مجال مغناطيسي. المحاضرة 8.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [7], t: Date.now() } }}>${t('Take the Lecture 7 quiz', 'حل كويز المحاضرة 7')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 7, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 7, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
