// Head First chapter for Physics Lecture 10 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Electromagnetic Waves: mechanical against electromagnetic, the travelling wave, k, ω, T and λ, the speed c, the ratio E/B, the direction of E × B, frequency units, Example 10.1, Sheet 10 solved,
// the Poynting vector and the intensity, momentum and radiation pressure, Examples 10.2 and 10.3, the book's problems 5 to 14, and the doctors' questions.
// Everything comes from the lecture's notes; what is marked "ours" is ours.
(function () {
  const H = window.HF; H.chapters.phy = H.chapters.phy || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';
  const TT = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;

  if (!document.getElementById('hf-css-phy10')) {
    const s = document.createElement('style'); s.id = 'hf-css-phy10';
    s.textContent = `
.hfb .hf-phy10-m{ display:grid; gap:7px; justify-items:center; padding:7px 6px; background:var(--hf-grey); border-radius:7px; font-size:16px; line-height:1.35; color:var(--ink); direction:ltr; text-align:center; }
.hfb .hf-phy10-m > div{ max-width:100%; }
.hfb .hf-phy10-s{ display:grid; gap:6px; margin:0; padding:0; list-style:none; counter-reset:p10; }
.hfb .hf-phy10-s li{ position:relative; padding-left:27px; counter-increment:p10; font-size:14px; line-height:1.34; color:var(--ink); }
.hfb .hf-phy10-s li::before{ content:counter(p10); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-phy10-s li{ padding-left:0; padding-right:27px; line-height:1.55; } .hf-ar .hf-phy10-s li::before{ left:auto; right:0; top:2px; }
.hfb .hf-phy10-s .hf-phy10-l{ display:block; direction:ltr; text-align:left; font-size:15.5px; line-height:1.35; margin-top:3px; }
.hfb .hf-phy10-svg{ direction:ltr; display:block; width:100%; height:auto; }
.hfb .hf-phy10-svg text{ font:500 15px var(--body); fill:var(--ink); } .hfb .hf-phy10-svg text.m{ text-anchor:middle; } .hfb .hf-phy10-svg text.k{ fill:var(--hf-k); font-weight:700; } .hfb .hf-phy10-svg text.r{ fill:var(--hf-red); font-weight:700; } .hfb .hf-phy10-svg text.i{ font-style:italic; }
.hfb .hf-phy10-w{ fill:none; stroke:var(--ink); stroke-width:1.8; stroke-linejoin:round; }
.hfb .hf-phy10-d .hf-mcq .q{ font-size:13.5px; line-height:1.24; }
.hfb .hf-phy10-o .hf-opts{ grid-template-columns:1fr 1fr; }
.hfb .hf-phy10-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-phy10-tb > span{ padding:5px 7px; font-size:13.5px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; }
.hfb .hf-phy10-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); border-top:0; }
.hfb .hf-phy10-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-phy10-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-phy10-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:8px; background:var(--paper); }
.hfb .hf-phy10-tabs{ display:flex; gap:4px; }
.hfb .hf-phy10-tabs button{ flex:1 1 0; min-width:0; font:800 13.5px/1 var(--body); min-height:32px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-phy10-tabs button.ok{ border-color:var(--ok); color:var(--ok); } .hfb .hf-phy10-tabs button.no{ border-color:var(--hf-red); color:var(--hf-red); }
.hfb .hf-phy10-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-phy10-scn{ margin:0; min-height:62px; font:600 14.5px/1.38 var(--body); color:var(--ink); padding:7px 10px; background:var(--hf-grey); border-left:4px solid var(--hf-k); }
.hf-ar .hf-phy10-scn{ border-left:0; border-right:4px solid var(--hf-k); font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-phy10-pick{ display:grid; gap:5px; }
.hfb .hf-phy10-pick button{ font:600 15px/1.2 var(--body); min-height:38px; padding:4px 10px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:center; }
.hfb .hf-phy10-pick button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); background:color-mix(in srgb, var(--ok) 12%, var(--paper)); }
.hfb .hf-phy10-pick button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-phy10-fb{ margin:0; font-size:14px; line-height:1.4; color:var(--ink); min-height:58px; } .hf-ar .hf-phy10-fb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
`;
    document.head.appendChild(s);
  }

  /* the book's axes: x to the lower right, y up, z to the lower left (towards you) */
  const tx = (x, y, s, c) => html`<text x=${x} y=${y} className=${c || ''}>${s}</text>`;
  const Vec = (x, y, u, v, col, w = 2.6) => { const a = Math.atan2(v - y, u - x), h = 4 + w * 1.7, p = s => `${(u - h * Math.cos(a + s * .5)).toFixed(1)} ${(v - h * Math.sin(a + s * .5)).toFixed(1)}`;
    return html`<path d=${`M${x} ${y}L${u} ${v}M${p(1)}L${u} ${v}L${p(-1)}`} stroke=${col} strokeWidth=${w} strokeLinecap="round" strokeLinejoin="round" fill="none" />`; };
  const Svg = ({ h, label, children }) => html`<svg className="hf-phy10-svg hf-in" viewBox=${`0 0 328 ${h}`} role="img" aria-label=${label}>${children}</svg>`;

  // one situation at a time, pick the right rule. items: { a, en, ar, w, wa }
  function Pick({ id, opts, items, ask }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id + ':k', 0), [pick, setPick] = H.K.useSlot(id, {});
    const s = items[k], p = pick[k], right = items.filter((x, j) => pick[j] === x.a).length;
    return html`<div className="hf-phy10-game hf-in">
      <div className="hf-phy10-tabs" dir="ltr" role="group" aria-label="Situations">${items.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${pick[j] == null ? '' : pick[j] === x.a ? 'ok' : 'no'} onClick=${() => setK(j)} aria-label=${'Situation ' + (j + 1)}>${j + 1}</button>`)}</div>
      <p className="hf-phy10-scn">${TT(ar ? s.ar : s.en)}</p>
      <div className="hf-phy10-pick" dir="ltr">${opts.map((f, j) => html`<button key=${j} className=${p == null ? '' : j === s.a ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p == null && setPick(Object.assign({}, pick, { [k]: j }))}>${TT(f)}</button>`)}</div>
      <p className="hf-phy10-fb">${p == null ? TT(ask[ar ? 1 : 0]) : TT(ar ? (p === s.a ? 'صح! ' : 'مش دي. الإجابة اللي بالأخضر: ') + s.wa : (p === s.a ? 'Right: ' : 'Not that one. The green one: ') + s.w)}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setK((k + 1) % items.length)}>${ar ? 'اللي بعده' : 'Next one'}</button>
        <button className="hf-btn" onClick=${() => { const n = {}; items.forEach((x, j) => { n[j] = x.a; }); setPick(n); }}>${ar ? 'ورّيني الحل' : 'Show answers'}</button>
        ${Object.keys(pick).length > 0 && html`<span className="hf-score"><bdi dir="ltr">${right} / ${items.length}</bdi></span>`}</div></div>`;
  }
  const WAY = ['+x', '−x', '+z', '<span>not a wave</span>'];
  const WAYS = [
    { a: 0, en: 'E points along <b>+y</b> and B along <b>+z</b>. The wave moves along:', ar: 'المجال الكهربي ناحية <bdi dir="ltr">+y</bdi> والمغناطيسي ناحية <bdi dir="ltr">+z</bdi>. الموجة ماشية ناحية:', w: 'y × z = x. This is the lecture\'s wave.', wa: 'دي موجة المحاضرة: <span class="ltr">y × z = +x</span>' },
    { a: 1, en: 'E points along <b>−y</b> and B along <b>+z</b>.', ar: 'الكهربي ناحية <bdi dir="ltr">−y</bdi> والمغناطيسي ناحية <bdi dir="ltr">+z</bdi>.', w: 'one field flipped, so the motion flips: −x.', wa: 'واحد بس اتقلب، فالحركة اتقلبت: <span class="ltr">(−y) × z = −x</span>' },
    { a: 0, en: 'E points along <b>−y</b> and B along <b>−z</b>.', ar: 'الكهربي ناحية <bdi dir="ltr">−y</bdi> والمغناطيسي ناحية <bdi dir="ltr">−z</bdi>.', w: 'both flipped: minus times minus is plus, so +x again.', wa: 'الاتنين اتقلبوا، فالحركة زي ما هي: <span class="ltr">(−y) × (−z) = +x</span>' },
    { a: 2, en: 'E points along <b>+x</b> and B along <b>+y</b>.', ar: 'الكهربي ناحية <bdi dir="ltr">+x</bdi> والمغناطيسي ناحية <bdi dir="ltr">+y</bdi>.', w: 'x × y = z.', wa: 'أول قاعدة في الدورة: <span class="ltr">x × y = +z</span>' },
    { a: 3, en: 'E points along <b>+y</b> and B along <b>−y</b>.', ar: 'الكهربي ناحية <bdi dir="ltr">+y</bdi> والمغناطيسي ناحية <bdi dir="ltr">−y</bdi>.', w: 'E and B must be perpendicular to each other. These two are on one axis.', wa: 'لازم المجالين يبقوا عموديين على بعض، ودول على نفس المحور.' }
  ];
  const INT = [tex`I = \dfrac{E_{max}^2}{2\mu_0 c}`, tex`I = \dfrac{c}{2\mu_0}B_{max}^2`, tex`I = \dfrac{power}{4\pi r^2}`, tex`I = \dfrac{power}{\pi r^2}`];
  const INTS = [
    { a: 2, en: 'A 100 W source radiates in all directions. The intensity 10 m away?', ar: 'مصدر <bdi dir="ltr">100 W</bdi> بيشع في كل الاتجاهات. الشدة على بعد <bdi dir="ltr">10 m</bdi>؟', w: 'all directions means a sphere: 100 / (4π × 100) = 0.080 W/m².', wa: 'كل الاتجاهات يعني كرة: <span class="ltr">100 / (4π × 100) = 0.080 W/m²</span>' },
    { a: 1, en: 'A light wave has a magnetic amplitude of 3.3 × 10⁻⁷ T.', ar: 'موجة ضوء، القيمة العظمى لمجالها المغناطيسي <bdi dir="ltr">3.3 × 10⁻⁷ T</bdi>.', w: 'B is given, so use the form with B: 13 W/m².', wa: 'المعطى B، يبقى الشكل اللي فيه B: <span class="ltr">I = 13 W/m²</span>' },
    { a: 0, en: 'Air breaks down at 3.0 MV/m. What laser intensity gives this field?', ar: 'الهوا بينهار عند <bdi dir="ltr">3.0 MV/m</bdi>. شدة الليزر اللي تعمل المجال ده؟', w: 'E is given: 1.19 × 10¹⁰ W/m².', wa: 'المعطى E: <span class="ltr">I = 1.19 × 10¹⁰ W/m²</span>' },
    { a: 3, en: 'A 15 mW laser has a circular beam of diameter 2 mm.', ar: 'ليزر <bdi dir="ltr">15 mW</bdi> شعاعه دايرة قطرها <bdi dir="ltr">2 mm</bdi>.', w: 'a beam has a circular cross-section, r = 1 mm: 4.77 × 10³ W/m².', wa: 'الشعاع مقطعه دايرة نصف قطرها <bdi dir="ltr">1 mm</bdi>: <span class="ltr">I = 4.77 × 10³ W/m²</span>' }
  ];

  H.chapters.phy[10] = {
    title: 'Electromagnetic Waves', kicker: 'Chapter 10', run: 'electromagnetic waves',
    ar: { title: 'الموجات الكهرومغناطيسية', kicker: 'الفصل 10', run: 'الموجات الكهرومغناطيسية' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 10), arL = (window.AR && window.AR.phy && window.AR.phy.lectures && window.AR.phy.lectures[10]) || {};
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      const LONG = ['e-ratio', 'b-98', 's-q3b', 'p-empty', 'x-double']; // choices too long for two columns
      // the doctors' questions (with src), our practice questions (without), and practice from the extra bank
      const ask = (id, re, set, src) => { const i = lec[set].findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<div className=${LONG.includes(id) ? '' : 'hf-phy10-o'}><${MCQ} id=${id} q=${lec[set][i]} why=${(arL[set] || [])[i]} /></div>`; };
      const mq = (id, re) => ask(id, re, 'quiz', true), pq = (id, re) => ask(id, re, 'quiz', false), xq = (id, re) => ask(id, re, 'extra', false);
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const M = (...l) => html`<div className="hf-phy10-m hf-in">${l.map((x, i) => html`<div key=${i}>${TT(x)}</div>`)}</div>`;
      // solved steps: [english, arabic, ...lines of maths]
      const Sol = (...steps) => html`<ol className="hf-phy10-s hf-in">${steps.map(([en, ar, ...m], i) => html`<li key=${i}>${X(en, ar)}${m.map((x, j) => html`<span key=${j} className="hf-phy10-l">${TT(x)}</span>`)}</li>`)}</ol>`;
      const TB = (cols, rows) => html`<div className="hf-phy10-tb hf-in" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const pair = (a, b, title, sec) => page(html`<div className="hf-phy10-d"><${Box} kind="exam" title=${title}>${a}${b && html`<${Gap} h=${8} />`}${b}</${Box}></div>`, sec);
      const prac = t('Practice questions', 'أسئلة تدريب');
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('Between the Sun and the Earth there is nothing: no air, no water, no wire. So how does the sunlight arrive?', 'بين الشمس والأرض مفيش حاجة: لا هوا ولا مية ولا سلك. طب ضوء الشمس بيوصل لنا إزاي؟')}</${Box}>
          <${P} small=${true}>${X('Keep your guess: the answer is two pages away. This is the last lecture of the course.', 'سيب تخمينك في دماغك، الإجابة كمان صفحتين. ودي آخر محاضرة في المادة.')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('A correction or a sure fact that the slides and the book do not print.', 'علامة لتصحيح، أو معلومة أكيدة مش مكتوبة في السلايدز ولا الكتاب.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('One number to remember: c = 3 × 10⁸ m/s.', html`رقم واحد تحفظه: <bdi dir="ltr">c = 3 × 10⁸ m/s</bdi>`)}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">10</span><span className="t">${A ? html`الفصل العاشر<br/>الموجات` : html`Chapter ten<br/>Waves`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Shake a Charge, Light the Sky', 'هزّ شحنة تنوّر الدنيا')}</${H1}></div>
          <${Talk} who="elec">${X('I was only shaking up and down. Then someone very far away said: I can see you!', 'أنا كنت بتهزّ فوق وتحت بس. لقيت حد بعيد جدا بيقول: أنا شايفك!')}</${Talk}>
          <${Talk} who="bulb" flip=${true}>${X('Of course. You vibrate, so you make a wave. That is my whole job.', 'طبعًا. إنت بتتهزّ يعني بتعمل موجة. دي شغلتي كلها.')}</${Talk}>
          <${P}>${X('In this chapter: the <b>wave</b> and its equations, the speed <b>c</b>, the ratio <b>E/B</b>, the direction <b>E × B</b>, then the <b>energy</b> and the <b>pressure</b> of light. And Sheet 10, solved.', 'في الفصل ده: <b>الموجة</b> ومعادلاتها، والسرعة <b>c</b>، والنسبة بين المجالين، واتجاه الحركة، وبعدهم <b>طاقة</b> الضوء و <b>ضغطه</b>. وشيت 10 محلول.')}</${P}>`, t('Two kinds of waves', 'نوعين من الموجات')),

        page(html`
          <${H1}>${t('With a medium, or without', 'بوسط أو من غيره')}</${H1}>
          <${Def}>${X('<b>Mechanical waves</b> are the propagation of mechanical disturbances. They <b>require the presence of a medium</b>.', 'الموجات الميكانيكية هي انتشار اضطراب ميكانيكي، ولازم لها <b>وسط</b>.<span class="ltr">"require the presence of a medium"</span>')}</${Def}>
          <${Def}>${X('<b>Electromagnetic waves</b>, unlike mechanical waves, <b>can propagate through empty space</b>.', 'الموجات الكهرومغناطيسية بالعكس، بتمشي في <b>الفراغ</b>.<span class="ltr">"can propagate through empty space"</span>')}</${Def}>
          ${TB('82px 1fr 1fr', A ? [['', 'ميكانيكية', 'كهرومغناطيسية'], ['محتاجة وسط؟', 'أيوه', 'لا، بتمشي في الفراغ'], ['إيه اللي بيتذبذب', 'الوسط نفسه (اضطراب ميكانيكي)', 'المجال الكهربي والمجال المغناطيسي'], ['أمثلة', 'الصوت، موجات المية، موجات على حبل', 'الضوء، موجات الراديو']] : [['', 'Mechanical', 'Electromagnetic'], ['Needs a medium?', 'Yes', 'No, travels through empty space'], ['What oscillates', 'The medium (a mechanical disturbance)', 'Electric and magnetic fields'], ['Examples', 'Sound, water waves, waves on a string', 'Light, radio waves']])}`),

        page(html`<${Fig} name="ph-em-medium" head=${t('Take the air away', 'شيل الهوا')} />`),

        page(html`
          <${H2}>${t('What an electromagnetic wave is', 'الموجة الكهرومغناطيسية إيه؟')}</${H2}>
          <${UL} items=${A ? ['بتتولد من <b>اهتزاز شحنة كهربية</b> (oscillating electric charges).', 'فيها <b>مجال كهربي ومجال مغناطيسي</b> بيتذبذبوا، عموديين على بعض <b>وعلى اتجاه الانتشار</b>. عشان كده اسمها <b>transverse</b>.', 'التغيّر في المجالين <b>مرتبط ببعض</b> (coupled together)، وبينتشروا كموجة واحدة.', 'ممكن <b>نلقطها على مسافات بعيدة جدا</b>.', 'شايلة <b>طاقة وكمية حركة</b>، فتقدر <b>تضغط على سطح</b>.'] : ['It is <b>created by the vibration of an electric charge</b> (oscillating charges).', 'It consists of <b>oscillating electric and magnetic fields at right angles to each other and to the direction of wave propagation</b>. So it is a <b>transverse wave</b>.', 'The changes in the two fields, <b>coupled together</b>, propagate through space.', 'It can be <b>detected at great distances</b>.', 'It <b>carries energy and momentum</b>, and hence can <b>exert pressure on a surface</b>.']} />
          <${Talk} who="lens">${X('And if they ask: transverse, why?', 'ولو سألوك: ليه transverse؟')}</${Talk}>
          <${Talk} who="dev" flip=${true}>${X('Because both fields are <b>perpendicular</b> to the motion.', 'لأن المجالين <b>عموديين</b> على اتجاه الحركة.')}</${Talk}>`, t('The wave', 'الموجة')),

        pair(pq('p-empty', /can travel through empty space/), pq('p-trans', /are transverse waves/), prac),

        page(html`<${Fig} name="ph-em-wave" head=${t('Figure 10.1: drag the time', 'شكل 10.1: حرّك الزمن')} />`),

        page(html`
          <${H2}>${t('The lecture\'s wave, frozen', 'موجة المحاضرة وهي واقفة')}</${H2}>
          <${Svg} h=${176} label="At two points of the x axis E points up along y, B points along z and c points along x">
            <path d="M60 86L318 158" stroke="var(--graphite)" strokeWidth="1.4" />${Vec(60, 86, 60, 10, 'var(--graphite)', 1.4)}${Vec(60, 86, 4, 124, 'var(--graphite)', 1.4)}${tx(46, 18, 'y', 'i')}${tx(8, 142, 'z', 'i')}${tx(308, 174, 'x', 'i')}
            ${[[60, 86], [196, 124]].map(([x, y]) => html`<g key=${x}>${Vec(x, y, x, y - 58, 'var(--hf-red)', 4)}${Vec(x, y, x - 38, y + 26, 'var(--hf-k)', 4)}${Vec(x, y, x + 50, y + 14, 'var(--ok)', 4)}${tx(x + 9, y - 46, 'E', 'r')}${tx(x - 28, y + 40, 'B', 'k')}${tx(x + 50, y + 4, 'c')}</g>`)}</${Svg}>
          ${TB('96px 1fr', A ? [['مين', 'الاتجاه'], ['الكهربي E', 'على محور y'], ['المغناطيسي B', 'على محور z'], ['الحركة c', 'على محور x الموجب']] : [['Who', 'Direction'], ['E', 'along the y direction'], ['B', 'along the z direction'], ['velocity c', 'the positive x direction']])}
          ${S('At every point the three are perpendicular to each other. The fields depend only on <b>x</b> and <b>t</b>.', 'عند أي نقطة التلاتة عموديين على بعض. والمجالين بيعتمدوا على <b>x</b> و <b>t</b> بس.')}
          <${Grow} />
          <${Hand}>${t('Both are maximum together and zero together.', 'الاتنين بيوصلوا للقمة مع بعض، وللصفر مع بعض.')}</${Hand}>`),

        page(html`
          <${H1}>${t('Two equations, one cosine', 'معادلتين و cos واحد')}</${H1}>
          ${M(tex`E = E_{max}\cos(kx-\omega t)`, tex`B = B_{max}\cos(kx-\omega t)`)}
          ${S('E<sub>max</sub> and B<sub>max</sub> are the <b>maximum values</b> of the fields (the amplitudes).', 'الرمزين E<sub>max</sub> و B<sub>max</sub> هما <b>أقصى قيمة</b> للمجالين (amplitude).')}
          ${TB('1fr 92px 66px', A ? [['الاسم', 'القانون', 'الوحدة'], ['الـ angular wave number', tex`k=\dfrac{2\pi}{\lambda}`, 'rad/m'], ['الـ angular frequency', tex`\omega=2\pi f`, 'rad/s'], ['الـ period', tex`T=\dfrac1f`, 's']] : [['Name', 'Relation', 'Unit'], ['Angular wave number', tex`k=\dfrac{2\pi}{\lambda}`, 'rad/m'], ['Angular frequency', tex`\omega=2\pi f`, 'rad/s'], ['Period', tex`T=\dfrac1f`, 's']])}
          ${S('λ is the <b>wavelength</b> and f is the <b>frequency</b>. The sheet writes the unit of k as m<sup>−1</sup>: the same thing. E is in V/m, which is the same as N/C, and B is in T.', 'الرمز λ هو <b>الطول الموجي</b> و f هو <b>التردد</b>. والشيت بيكتب وحدة k كده <bdi dir="ltr">m<sup>−1</sup></bdi>، ونفس المعنى. والكهربي بالـ <bdi dir="ltr">V/m</bdi> وهي نفسها <bdi dir="ltr">N/C</bdi>، والمغناطيسي بالتسلا.')}`, t('The equations', 'المعادلات')),

        page(html`<${Fig} name="ph-em-two-graphs" head=${t('λ on the x axis, T on the t axis', 'الطول الموجي على x والزمن الدوري على t')} />`),

        page(html`
          <${H2}>${t('How to read an equation', 'إزاي تقرا المعادلة')}</${H2}>
          <${UL} items=${A ? ['الرقم اللي <b>قبل الـ cos</b> هو القيمة العظمى.', 'الرقم المضروب في <b>x</b> هو k.', 'الرقم المضروب في <b>t</b> هو ω.', 'لو مكتوبة بـ <b>sin</b> (زي بنك الأسئلة) بتتقري بنفس الطريقة.'] : ['The number <b>before cos</b> is the amplitude.', 'The number multiplied by <b>x</b> is k.', 'The number multiplied by <b>t</b> is ω.', 'Written with <b>sin</b> (as in the question bank)? Read it in the same way.']} />
          <${Box} kind="pencil" title=${t('Match the numbers', 'وصّل الأرقام')}>
            ${M(tex`E = 750\cos(0.838x-2.51\times10^8t)`)}
            <${Gap} h=${6} />
            <${Match} id="rd" left=${['750', '0.838', '2.51 × 10⁸', '7.5']} right=${['k (rad/m)', 'λ (m)', 'E<sub>max</sub> (N/C)', 'ω (rad/s)'].map(x => '<bdi dir="ltr">' + x + '</bdi>')} answer=${[2, 0, 3, 1]} /></${Box}>`),

        pair(pq('p-k', /wavelength of 0\.25/), xq('x-w', /electric field of a wave in vacuum is/), prac),

        page(html`
          <${H1}>${t('How fast?', 'سرعتها كام؟')}</${H1}>
          ${S('The ratio ω/k is the <b>speed of the electromagnetic wave</b>. Put in the two definitions and the 2π cancels:', 'النسبة بين ω و k هي <b>سرعة الموجة الكهرومغناطيسية</b>. عوّض بالتعريفين والـ 2π هتروح:')}
          ${M(tex`c=\dfrac{\omega}{k}`, tex`c=\dfrac{2\pi f}{2\pi/\lambda}`, tex`c=\lambda f`)}
          ${S('So you can go between all four: λ = c / f, f = c / λ, ω = ck, k = ω / c.', 'يعني تقدر تتنقل بين الأربعة: <span class="ltr">λ = c / f,  f = c / λ</span><span class="ltr">ω = c k,  k = ω / c</span>')}
          <${Box} kind="brain">${S('You double the frequency. What happens to λ, and what happens to c?', 'ضاعفت التردد. الطول الموجي يحصل له إيه؟ والسرعة؟')}
            <${Reveal} id="dbl"><${Hand}>${t('λ becomes half. c does not change.', 'الطول الموجي يبقى النص، والسرعة زي ما هي.')}</${Hand}></${Reveal}></${Box}>`, t('The speed c', 'السرعة c')),

        page(html`
          <${H2}>${t('c from two constants', 'السرعة من ثابتين')}</${H2}>
          ${S('The <b>permittivity</b> ε₀ and the <b>permeability</b> μ₀ of free space also give the speed:', 'ثوابت الفراغ كمان بتدّي السرعة: الـ <b>permittivity</b> ورمزها ε₀ والـ <b>permeability</b> ورمزها μ₀.')}
          ${M(tex`c=\dfrac{1}{\sqrt{\varepsilon_0\mu_0}}`, tex`\varepsilon_0=8.85\times10^{-12}\ \mathrm{C^2/N\cdot m^2}`, tex`\mu_0=4\pi\times10^{-7}\ \mathrm{T\cdot m/A}`)}
          ${S('Check it:', 'اتأكد بنفسك:')}
          ${M(tex`\varepsilon_0\mu_0=1.112\times10^{-17}`, tex`c=\dfrac{1}{\sqrt{1.112\times10^{-17}}}`, tex`c\approx3\times10^8\ \mathrm{m/s}`)}
          <${Grow} />
          <${Box} kind="watch">${S('The book prints μ₀ = 4π × with the 10<sup>−7</sup> missing ‡. The slide has it right.', 'الكتاب ناسي الـ <bdi dir="ltr">10<sup>−7</sup></bdi> في قيمة μ₀ ‡. السلايد كاتبها صح.')}</${Box}>`),

        page(html`
          <${H2}>${t('The number that gave light away', 'الرقم اللي كشف الضوء')}</${H2}>
          <${Talk} who="curve">${X('I only used electricity and magnetism, and I got 3 × 10⁸ m/s.', 'أنا استخدمت الكهربا والمغناطيس بس، وطلع لي <bdi dir="ltr">3 × 10⁸ m/s</bdi>.')}</${Talk}>
          <${Talk} who="bulb" flip=${true}>${X('Funny. That is exactly <b>my</b> speed in empty space.', 'غريبة. دي بالظبط سرعتي <b>أنا</b> في الفراغ.')}</${Talk}>
          <${Talk} who="lens">${X('Then you, light, are one of these waves.', 'يبقى إنت يا ضوء واحد من الموجات دي.')}</${Talk}>
          <${Def}>${X('Because this speed is the same as the speed of light in empty space, we are led to believe (correctly) that <b>light is an electromagnetic wave</b>.', 'السرعة دي هي نفس سرعة الضوء في الفراغ، فاستنتجنا (وصح) إن:<span class="ltr">"light is an electromagnetic wave"</span>')}</${Def}>
          <${Grow} />
          <${Hand}>${t('So c is the same for every electromagnetic wave in vacuum.', 'يعني السرعة واحدة لكل الموجات الكهرومغناطيسية في الفراغ.')}</${Hand}>`),

        page(html`<div className="hf-phy10-d"><${H2}>${t('Read the unit, then the number', 'اقرا الوحدة قبل الرقم')}</${H2}><${Box} kind="exam">${mq('b-c', /speed of light in a vacuum/)}</${Box}></div>
          ${S('The number 186,000 would be right in miles per <b>second</b> ‡.', 'الرقم <bdi dir="ltr">186,000</bdi> كان يبقى صح لو بالميل في <b>الثانية</b> ‡.')}`),

        page(html`
          <${H2}>${t('Hertz and its big brothers', 'الهرتز وإخواته الكبار')}</${H2}>
          ${S('"Cycles per second", 1/s, is called the <b>hertz</b>, abbreviated Hz.', 'وحدة "دورة في الثانية" اسمها <b>هرتز</b> ورمزها Hz.')}
          ${TB('1fr 1fr', A ? [['الوحدة', 'كام دورة في الثانية'], ['هرتز <bdi dir="ltr">Hz</bdi>', '1'], ['كيلوهرتز <bdi dir="ltr">kHz</bdi>', '<bdi dir="ltr">10³</bdi>'], ['ميجاهرتز <bdi dir="ltr">MHz</bdi>', '<bdi dir="ltr">10⁶</bdi>'], ['جيجاهرتز <bdi dir="ltr">GHz</bdi>', '<bdi dir="ltr">10⁹</bdi>']] : [['Unit', 'Frequency (cycles/sec)'], ['Hertz, Hz', '1'], ['Kilohertz, kHz', '10³'], ['Megahertz, MHz', '10⁶'], ['Gigahertz, GHz', '10⁹']])}
          ${S('Radio waves of 300 m:', 'موجات راديو طولها <bdi dir="ltr">300 m</bdi>:')}
          ${M(tex`f=\dfrac{c}{\lambda}=\dfrac{3\times10^8}{300}`, tex`f=1\times10^6\ \mathrm{Hz}=1\ \mathrm{MHz}`)}
          <${Grow} />
          <${Box} kind="watch">${S('Change kHz, MHz and GHz to <b>Hz</b>, and cm to <b>m</b>, before you substitute.', 'حوّل الـ kHz والـ MHz والـ GHz إلى <b>Hz</b>، والسنتيمتر إلى <b>متر</b>، قبل ما تعوّض.')}</${Box}>`, t('Units', 'الوحدات')),

        pair(mq('e-300', /wavelength 300 m/), mq('b-3cm', /wavelength 3 cm/)),
        pair(pq('p-fm', /FM station/), xq('x-double', /wave in vacuum is doubled/), prac),

        page(html`
          <${H1}>${t('E and B: always the same ratio', 'النسبة ثابتة دايمًا')}</${H1}>
          ${M(tex`\dfrac{E_{max}}{B_{max}}=\dfrac{\omega}{k}=c`, tex`c=\dfrac{E}{B}`)}
          ${S('<b>At any point</b> in the wave and <b>at every instant</b>, the magnitude of E divided by the magnitude of B has a constant value: the <b>speed of light</b>.', '<b>عند أي نقطة</b> في الموجة و <b>في كل لحظة</b>، مقدار الكهربي على مقدار المغناطيسي ثابت وبيساوي <b>سرعة الضوء</b>.')}
          ${M(tex`B_{max}=\dfrac{E_{max}}{c}`, tex`E_{max}=c\,B_{max}`)}
          <${Grow} />
          <${Box} kind="watch">${S('The ratio does <b>not</b> depend on the frequency. And B is always a very <b>small</b> number: if you get 10<sup>9</sup> T, you multiplied instead of dividing.', 'النسبة <b>مالهاش دعوة</b> بالتردد. والمغناطيسي دايمًا رقم <b>صغير جدا</b>: لو طلع لك <bdi dir="ltr">10<sup>9</sup> T</bdi> يبقى ضربت بدل ما تقسم.')}</${Box}>`, t('The ratio E/B', 'النسبة بين المجالين')),

        page(html`<${Fig} name="ph-em-ratio" head=${t('Walk along the wave and divide', 'امشي مع الموجة واقسم')} />`),

        pair(mq('e-ratio', /ratio E\/B/), mq('b-97', /^If the amplitude of the electric field/)),
        pair(pq('p-e120', /magnetic amplitude of a wave/), xq('x-zero', /lecture's wave is zero/), prac),

        page(html`
          <${H1}>${t('Which way does it go?', 'الموجة رايحة فين؟')}</${H1}>
          <${Def}>${X('The vector <b>E × B</b> points along the <b>direction of wave propagation</b>.', 'المتجه <b><bdi dir="ltr">E × B</bdi></b> بيشاور على <b>اتجاه انتشار الموجة</b>.')}</${Def}>
          ${S('The three rules of the cross product:', 'تلات قواعد للـ cross product:')}
          ${M(tex`\hat i\times\hat j=\hat k`, tex`\hat j\times\hat k=\hat i`, tex`\hat k\times\hat i=\hat j`)}
          ${S('Reverse the order and the sign changes. The lecture\'s wave uses the second one: E along +y (ĵ), B along +z, motion along <b>+x</b>.', 'لو عكست الترتيب الإشارة بتتعكس. وموجة المحاضرة هي القاعدة التانية: الكهربي على y والمغناطيسي على z، فالحركة على <b><bdi dir="ltr">+x</bdi></b>.')}
          <${Grow} />
          <${Box} kind="watch">${S('Two different k\'s: <b>with a hat</b> it is the unit vector along z. <b>Without a hat</b> it is the angular wave number.', 'فيه حرفين k مختلفين: <b>اللي فوقه علامة</b> متجه الوحدة على محور z، و <b>اللي من غير علامة</b> هو الـ angular wave number.')}</${Box}>`, t('The direction E × B', 'اتجاه الموجة')),

        page(html`<${Fig} name="ph-em-cross" head=${t('Point the two fields', 'وجّه المجالين')} />`),

        page(html`
          <${H2}>${t('Where does the wave go?', 'الموجة رايحة فين؟')}</${H2}>
          <${Pick} id="way" opts=${WAY} items=${WAYS} ask=${['Multiply E × B, in this order.', 'اضرب E في B بالترتيب ده.']} />
          <${Grow} />
          <${Hand}>${t('Flip one: the motion flips. Flip both: it stays.', 'قلبت واحد؟ الحركة تتقلب. قلبت الاتنين؟ زي ما هي.')}</${Hand}>`),

        pair(mq('e-exb', /gives the direction of wave propagation/), mq('b-98', /direction of the vector[\s\S]*gives:$/)),

        page(html`<div className="hf-phy10-d"><${Box} kind="exam" title=${prac}>${pq('p-zj', /At one instant its electric field points/)}</${Box}></div>
          <${Talk} who="dev">${X('How do I solve it fast?', 'أحلها بسرعة إزاي؟')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('Two directions are left for B: + and −. Try one. If the product goes backwards, take the other.', 'فاضل للمغناطيسي اتجاهين بس: موجب وسالب. جرّب واحد، ولو الموجة رجعت لورا خد التاني.')}</${Talk}>`),

        page(html`
          <${Fireside} sub=${t('Tonight: E and B (our chat)', 'الليلة: E و B (حوار من عندنا)')} />
          <${Chat} names=${['E', 'B']} lines=${A ? [
            [0, 'أنا رقمي كبير: <bdi dir="ltr">750 N/C</bdi>. وإنت؟'], [1, 'أنا <bdi dir="ltr">2.5 × 10⁻⁶ T</bdi>. بس من غيري مفيش موجة.'],
            [0, 'وأنا بوصل للقمة الأول.'], [1, 'لا! بنوصل <b>مع بعض</b>، وبنبقى صفر مع بعض.'],
            [0, 'طب أنا ماشي في اتجاه الموجة.'], [1, 'ولا دي. إحنا الاتنين <b>عموديين</b> عليها.'],
            [0, 'لو زوّدوا التردد هسبقك؟'], [1, 'النسبة بيننا <b>c</b> مهما كان التردد.'],
            [0, 'ولو اتقلبت أنا؟'], [1, 'هتقلب معاك، عشان نفضل ماشيين في نفس الاتجاه.']
          ] : [
            [0, 'I am the big number: 750 N/C. And you?'], [1, '2.5 × 10⁻⁶ T. But without me there is no wave.'],
            [0, 'I reach the maximum first.'], [1, 'No! We reach it <b>together</b>, and we are zero together.'],
            [0, 'At least I point along the motion.'], [1, 'Not that either. We are both <b>perpendicular</b> to it.'],
            [0, 'If they raise the frequency, I win?'], [1, 'Our ratio is <b>c</b> at any frequency.'],
            [0, 'And if I flip?'], [1, 'Then I flip too, so that we keep going the same way.']
          ]} />`),

        page(html`
          <${H1}>${t('Example 10.1: the full problem', 'مثال 10.1: المسألة الكاملة')}</${H1}>
          ${S('A wave of frequency <b>40.0 MHz</b> travels in free space in the x direction. (a) Find the wavelength and the period. (b) At some point and instant E has its maximum, <b>750 N/C</b>, along the y axis: find the magnitude and direction of B. (c) Write the expressions of E and B.', 'موجة ترددها <bdi dir="ltr">40.0 MHz</bdi> ماشية في الفراغ على محور x. المطلوب: الطول الموجي والزمن الدوري (a). بعدها، لما الكهربي يبقى في أقصى قيمة <bdi dir="ltr">750 N/C</bdi> على محور y، هات مقدار واتجاه المغناطيسي (b). وفي الآخر اكتب المعادلتين (c).')}
          ${Sol(['<b>(a)</b> Wavelength:', 'الجزء <b>(a)</b> الطول الموجي:', tex`\lambda=\dfrac cf=\dfrac{3\times10^8}{40\times10^6}`, tex`\lambda=7.5\ \mathrm{m}`], ['Period, the inverse of the frequency:', 'الزمن الدوري، مقلوب التردد:', tex`T=\dfrac{1}{40\times10^6}=2.5\times10^{-8}\ \mathrm{s}`], ['<b>(b)</b> Magnitude of B:', 'الجزء <b>(b)</b> مقدار المغناطيسي:', tex`B_{max}=\dfrac{750}{3\times10^8}=2.5\times10^{-6}\ \mathrm{T}`])}
          <${Grow} />
          <${Hand}>${t('MHz became 10⁶ Hz first.', 'أول حاجة: الميجا بقت 10 أس 6.')}</${Hand}>`, t('Worked problems', 'مسائل محلولة')),

        page(html`
          <${H2}>${t('Example 10.1: direction and expressions', 'مثال 10.1: الاتجاه والمعادلتين')}</${H2}>
          ${Sol(['Direction: E and B are perpendicular to each other and to the propagation (x), so B is in the <b>z direction</b>.', 'الاتجاه: المجالين عموديين على بعض وعلى الحركة (محور x)، يبقى المغناطيسي على <b>محور z</b>.'], ['<b>(c)</b> First ω and k:', 'الجزء <b>(c)</b> الأول هات ω و k:', tex`\omega=2\pi(40\times10^6)`, tex`\omega=2.51\times10^8\ \mathrm{rad/s}`, tex`k=\dfrac{2\pi}{7.5}=0.838\ \mathrm{rad/m}`], ['Then write them, E in N/C and B in tesla:', 'بعدها اكتبهم، الكهربي بالـ <bdi dir="ltr">N/C</bdi> والمغناطيسي بالتسلا:', tex`E=750\cos(0.838x-2.51\times10^8t)`, tex`B=2.5\times10^{-6}\cos(0.838x-2.51\times10^8t)`])}
          <${Grow} />
          <${Box} kind="relax">${S('Quick check of any answer: ω/k must give c. Here 2.51 × 10⁸ / 0.838 = 3.0 × 10⁸ m/s.', 'مراجعة سريعة لأي حل: اقسم ω على k لازم يطلع c. هنا: <span class="ltr">2.51 × 10⁸ / 0.838 = 3.0 × 10⁸ m/s</span>')}</${Box}>`),

        page(html`
          <${Box} kind="exam" title=${t('Exam 2022/23 (August)', 'امتحان 2022/23 (أغسطس)')}>${S('A wave of frequency 30 × 10⁶ Hz travels in free space in the x direction. (i) Wavelength and period? (ii) E has its maximum value, 550 N/C, along the y axis: magnitude of B? (iii) Write E and B.', 'موجة ترددها <bdi dir="ltr">30 × 10⁶ Hz</bdi> ماشية في الفراغ على محور x. هات الطول الموجي والزمن الدوري (i)، ومقدار المغناطيسي لما الكهربي يبقى في أقصى قيمة <bdi dir="ltr">550 N/C</bdi> على محور y (ii)، واكتب المعادلتين (iii).')}</${Box}>
          <${Reveal} id="e30" label=${t('I tried it. Show the solution', 'حاولت. ورّيني الحل')}>${Sol(['Wavelength and period:', 'الطول الموجي والزمن الدوري:', tex`\lambda=\dfrac{3\times10^8}{30\times10^6}=10\ \mathrm{m}`, tex`T=\dfrac{1}{30\times10^6}=3.33\times10^{-8}\ \mathrm{s}`], ['Magnetic field, along z:', 'المغناطيسي، على محور z:', tex`B_{max}=\dfrac{550}{3\times10^8}=1.83\times10^{-6}\ \mathrm{T}`], ['Constants, then the expressions:', 'الثوابت وبعدها المعادلتين:', tex`k=\dfrac{2\pi}{10}=0.628\ \mathrm{rad/m}`, tex`\omega=2\pi f=1.88\times10^8\ \mathrm{rad/s}`, tex`E=550\cos(0.628x-1.88\times10^8t)`, tex`B=1.83\times10^{-6}\cos(0.628x-1.88\times10^8t)`])}</${Reveal}>`),

        page(html`
          <${H1}>${t('Sheet 10, solved', 'شيت 10 محلول')}</${H1}>
          <${P} small=${true}>${X('<b>Q1</b> (also the last example of the lecture). The electric field amplitude is 220 V/m. The amplitude of the magnetic field?', '<b>س1</b> (وهو آخر مثال في المحاضرة). القيمة العظمى للكهربي <bdi dir="ltr">220 V/m</bdi>. هات القيمة العظمى للمغناطيسي.')}</${P}>
          ${M(tex`B=\dfrac{E}{c}=\dfrac{220}{3\times10^8}`, tex`B=7.33\times10^{-7}\ \mathrm{T}=733\ \mathrm{nT}`)}
          <${P} small=${true}>${X('<b>Q2.</b> f = 3.00 GHz, traveling in the positive x direction, electric amplitude 300 V/m. Write E and B.', '<b>س2.</b> تردد <bdi dir="ltr">3.00 GHz</bdi> والحركة على x الموجب، والقيمة العظمى للكهربي <bdi dir="ltr">300 V/m</bdi>. اكتب المعادلتين.')}</${P}>
          ${M(tex`\omega=2\pi(3\times10^9)=1.88\times10^{10}\ \mathrm{rad/s}`, tex`k=\dfrac{\omega}{c}=20\pi=62.8\ \mathrm{rad/m}`, tex`B_{max}=\dfrac{300}{3\times10^8}=1.00\times10^{-6}\ \mathrm{T}`)}
          ${S('Answer, E in V/m and B in μT:', 'الإجابة، الكهربي بالـ <bdi dir="ltr">V/m</bdi> والمغناطيسي بالـ <bdi dir="ltr">μT</bdi>:')}
          ${M(tex`E=300\cos(62.8x-1.88\times10^{10}t)`, tex`B=1.00\cos(62.8x-1.88\times10^{10}t)`)}`, t('Sheet 10', 'شيت 10')),

        page(html`
          <${Box} kind="exam" title=${t('Exam 2022/23 (January)', 'امتحان 2022/23 (يناير)')}>${S('Write down expressions for E and B of a sinusoidal plane wave of frequency 6 GHz traveling in the positive x direction. The electric amplitude is 500 V/m.', 'اكتب معادلتي المجالين لموجة ترددها <bdi dir="ltr">6 GHz</bdi> ماشية على x الموجب، والقيمة العظمى للكهربي <bdi dir="ltr">500 V/m</bdi>.')}</${Box}>
          ${Sol(['Giga is 10⁹, <b>not</b> 10⁶ (a student\'s slip that made k and ω 1000 times too small):', 'الجيجا 10 أس 9 <b>مش</b> 6 (طالب غلط فيها وطلعوا أصغر 1000 مرة):', tex`\omega=2\pi(6\times10^9)=3.77\times10^{10}\ \mathrm{rad/s}`], ['Wavelength, then k:', 'الطول الموجي وبعده k:', tex`\lambda=\dfrac{3\times10^8}{6\times10^9}=0.05\ \mathrm{m}`, tex`k=\dfrac{2\pi}{0.05}=126\ \mathrm{rad/m}`], ['Magnetic amplitude:', 'القيمة العظمى للمغناطيسي:', tex`B_{max}=\dfrac{500}{3\times10^8}=1.67\times10^{-6}\ \mathrm{T}`], ['E along y (V/m), B along z (T):', 'الكهربي على y بالـ <bdi dir="ltr">V/m</bdi> والمغناطيسي على z بالتسلا:', tex`E_y=500\cos(126x-3.77\times10^{10}t)`, tex`B_z=1.67\times10^{-6}\cos(126x-3.77\times10^{10}t)`])}`),

        page(html`<${Fig} name="ph-em-sheet10-q3" head=${t('Q3: E points down. Where is B?', 'س3: الكهربي لتحت. المغناطيسي فين؟')} />`),

        page(html`
          <${H2}>${t('Q3 on paper', 'س3 على الورق')}</${H2}>
          ${S('A wave propagates in the x direction, λ = 50.0 m. E vibrates in the xy plane with amplitude 22.0 V/m. (a) f? (b) B when E is maximum in the negative y direction? (c) An expression for B.', 'موجة ماشية على x وطولها <bdi dir="ltr">50.0 m</bdi>، والكهربي بيهتز في المستوى xy بقيمة عظمى <bdi dir="ltr">22.0 V/m</bdi>. هات التردد (a)، والمغناطيسي لما الكهربي يبقى أقصى قيمة ناحية y السالب (b)، ومعادلة B (c).')}
          ${Sol(['<b>(a)</b> Frequency:', 'الجزء <b>(a)</b> التردد:', tex`f=\dfrac{3\times10^8}{50}=6.00\times10^6\ \mathrm{Hz}`], ['<b>(b)</b> Size, then direction:', 'الجزء <b>(b)</b> المقدار وبعده الاتجاه:', tex`B_{max}=\dfrac{22.0}{3\times10^8}=7.33\times10^{-8}\ \mathrm{T}`, tex`(-\hat j)\times(-\hat k)=+\hat i`, tex`\vec B=-73.3\,\hat k\ \mathrm{nT}`], ['<b>(c)</b> k, ω, then B in nT, along the z unit vector:', 'الجزء <b>(c)</b> هات k و ω وبعدها B بالـ nT على متجه الوحدة بتاع z:', tex`k=\dfrac{2\pi}{50}=0.126\ \mathrm{rad/m}`, tex`\omega=2\pi(6\times10^6)=3.77\times10^7\ \mathrm{rad/s}`, tex`B=-73.3\cos(0.126x-3.77\times10^7t)`])}`),

        page(html`<div className="hf-phy10-d"><${Box} kind="exam" title=${t('Sheet 10', 'شيت 10')}>${mq('s-q3b', /magnitude and direction of B/)}</${Box}></div>
          <${Grow} />
          <${Hand}>${t('E flipped and the motion did not: B must flip too.', 'الكهربي اتقلب والحركة لأ: يبقى المغناطيسي لازم يتقلب.')}</${Hand}>`),

        page(html`<${Fig} name="ph-em-sheet10-q4" head=${t('Q4: read it, do not fear it', 'س4: اقراها ومتخافش')} />`),

        page(html`
          <${Box} kind="exam" title=${t('Exam 2024/25 and Exam 2023/24', 'امتحان 2024/25 وامتحان 2023/24')}>${M(tex`E_y=100\cos(1\times10^7x-\omega t)`)}${S('SI units. Find B<sub>max</sub>, λ and f. The 2023/24 paper adds: write an expression for B.', 'بوحدات SI. هات B<sub>max</sub> والطول الموجي والتردد. وامتحان 2023/24 زوّد: اكتب معادلة B.')}</${Box}>
          ${Sol(['Read: amplitude 100 V/m, k = 10⁷ rad/m.', 'اقرا: القيمة العظمى <bdi dir="ltr">100 V/m</bdi>، والـ k قيمتها <bdi dir="ltr">10⁷ rad/m</bdi>.', tex`B_{max}=\dfrac{100}{3\times10^8}=3.33\times10^{-7}\ \mathrm{T}`], ['Wavelength from k:', 'الطول الموجي من k:', tex`\lambda=\dfrac{2\pi}{10^7}=6.28\times10^{-7}\ \mathrm{m}`], ['Frequency:', 'التردد:', tex`f=\dfrac{3\times10^8}{6.28\times10^{-7}}=4.77\times10^{14}\ \mathrm{Hz}`], ['Expression for B, in tesla:', 'معادلة B بالتسلا:', tex`\omega=ck=3\times10^{15}\ \mathrm{rad/s}`, tex`B=3.33\times10^{-7}\cos(10^7x-3\times10^{15}t)`])}`),

        page(html`<div className="hf-phy10-d"><${Box} kind="exam">${mq('b-96', /electric field in a plane electromagnetic wave is given/)}</${Box}></div>`),

        page(html`
          <${H2}>${t('Q96 and Q97: two misprints', 'س96 و س97: غلطتين طباعة')}</${H2}>
          ${S('<b>Q96</b> is printed with k = 3 × 10<sup>−3</sup> m<sup>−1</sup>. With that number:', '<b>س96</b> مطبوع فيه <bdi dir="ltr">k = 3 × 10<sup>−3</sup> m<sup>−1</sup></bdi>. بالرقم ده:')}
          ${M(tex`\omega=ck=3\times10^8\times3\times10^{-3}`, tex`\omega=9\times10^5\ \mathrm{rad/s}`)}
          ${S('This is <b>not in the choices</b> ‡. The key is D, 9 × 10<sup>14</sup>, and it is right only for k = 3 × 10<sup>6</sup> m<sup>−1</sup>.', 'والناتج ده <b>مش في الاختيارات</b> ‡. إجابة البنك D، يعني <bdi dir="ltr">9 × 10<sup>14</sup></bdi>، ودي صح بس لو <bdi dir="ltr">k = 3 × 10<sup>6</sup> m<sup>−1</sup></bdi>.')}
          <${Box} kind="exam" title=${t('If it comes as printed', 'لو جه زي ما هو مطبوع')}>${S('Show ω = ck and choose <b>D</b>, the choice of the doctors\' key.', 'اكتب القانون <bdi dir="ltr">ω = ck</bdi> واختار <b>D</b>، لأنها إجابة الدكاترة.')}</${Box}>
          <${Grow} />
          <${Box} kind="watch">${S('<b>Q97</b>: the key A, 3.3 × 10<sup>−7</sup> T, is right. In the book choice A is printed 3.3 × 10<sup>7</sup> T: the minus sign is missing ‡.', '<b>س97</b>: إجابة البنك A صح، <bdi dir="ltr">3.3 × 10<sup>−7</sup> T</bdi>. الكتاب كاتب نفس الاختيار <bdi dir="ltr">3.3 × 10<sup>7</sup> T</bdi>، وعلامة السالب ناقصة ‡.')}</${Box}>`),

        page(html`
          <${H1}>${t('The wave carries energy', 'الموجة شايلة طاقة')}</${H1}>
          ${S('As the waves propagate through space they can <b>transfer energy</b> to objects placed in their path. (Sections 10.3 and 10.4: in the <b>book only</b>.)', 'الموجات وهي ماشية بتقدر <b>تنقل طاقة</b> لأي جسم في طريقها. (الجزء 10.3 والجزء 10.4 في <b>الكتاب بس</b>.)')}
          <${Def}>${X('The <b>Poynting vector S</b> describes the <b>rate of flow of energy</b> in the wave.', 'الـ <b>Poynting vector</b> ورمزه S بيوصف <b>معدل سريان الطاقة</b> في الموجة.')}</${Def}>
          ${M(tex`\vec S=\dfrac{1}{\mu_0}\,\vec E\times\vec B`)}
          ${S('It gives two things: the <b>direction of the energy flow</b>, and its <b>magnitude per unit area</b>. Unit: W/m².', 'بيقول حاجتين: <b>اتجاه سريان الطاقة</b>، و <b>مقدارها لكل وحدة مساحة</b>. والوحدة <bdi dir="ltr">W/m²</bdi>.')}
          ${S('E and B are at 90° to each other, and B = E/c, so its magnitude is:', 'المجالين بينهم <bdi dir="ltr">90°</bdi>، و <bdi dir="ltr">B = E/c</bdi>، يبقى المقدار:')}
          ${M(tex`S=\dfrac{EB}{\mu_0}`, tex`S=\dfrac{E^2}{\mu_0c}=\dfrac{c}{\mu_0}B^2`)}`, t('Energy', 'الطاقة')),

        page(html`<${Fig} name="ph-em-average" head=${t('S goes up and down. What do we feel?', 'المقدار S طالع نازل. إحنا بنحس بإيه؟')} />`),

        page(html`
          <${H2}>${t('Intensity: the average of S', 'الشدة: متوسط S')}</${H2}>
          <${Def}>${X('The <b>intensity I</b> of the wave is the <b>average value of S</b>.', 'شدة الموجة <b>intensity</b> ورمزها I هي <b>متوسط قيمة S</b>.')}</${Def}>
          ${M(tex`I=\bar S=\dfrac{E_{max}B_{max}}{2\mu_0}`, tex`I=\dfrac{E_{max}^2}{2\mu_0c}`, tex`I=\dfrac{c}{2\mu_0}B_{max}^2`)}
          ${S('Use the form that has what is given. From the intensity back to the field:', 'استخدم الشكل اللي فيه المعطى. ولو معاك الشدة وعايز المجال:')}
          ${M(tex`E_{max}=\sqrt{2\mu_0cI}`, tex`\mu_0c=377`)}
          <${Grow} />
          <${Box} kind="watch">${S('Given <b>amplitudes</b>, asked for the intensity? The <b>2</b> must be there. The average of cos² over a full cycle is ½ ‡.', 'معاك <b>القيمة العظمى</b> والمطلوب الشدة؟ لازم الـ <b>2</b> تبقى موجودة، لأن متوسط <bdi dir="ltr">cos²</bdi> على دورة كاملة نص ‡.')}</${Box}>`),

        page(html`
          <${H2}>${t('Intensity is power per area', 'الشدة هي القدرة على المساحة')}</${H2}>
          ${M(tex`I=\bar S=\dfrac{power}{area}`)}
          ${TB('1fr 1fr', A ? [['المصدر', 'المساحة'], ['بيشع <b>isotropically</b>: بالتساوي في كل الاتجاهات', 'سطح كرة: <bdi dir="ltr">4πr²</bdi>'], ['شعاع (beam) زي الليزر', 'مقطع دايرة: <bdi dir="ltr">πr²</bdi>']] : [['The source', 'The area'], ['Broadcasts <b>isotropically</b>: the same in all directions', 'a sphere: 4πr²'], ['A beam, such as a laser', 'the circular cross-section: πr²']])}
          <${Talk} who="bulb">${X('I shine to everybody around me. Which area is mine?', 'أنا بنوّر لكل اللي حواليّ. أنهي مساحة بتاعتي؟')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('The sphere. And if they walk away to twice the distance, they get a <b>quarter</b>.', 'الكرة. ولو بعدوا عنك للضعف، هياخدوا <b>الربع</b>.')}</${Talk}>
          <${Grow} />
          <${Hand} red=${true}>${t('Diameter given? Halve it before you square it.', 'معاك القطر؟ خد نصه قبل ما تربّع.')}</${Hand}>`),

        page(html`<${Fig} name="ph-em-sphere" head=${t('Walk away from the source', 'ابعد عن المصدر')} />`),

        page(html`
          <${H2}>${t('Which intensity rule?', 'أنهي قانون للشدة؟')}</${H2}>
          <${Pick} id="int" opts=${INT} items=${INTS} ask=${['Look at what is given: E, B, or a power?', 'بص على المعطى: E ولا B ولا قدرة؟']} />`),

        page(html`<div className="hf-phy10-d"><${H2}>${t('A sphere, not a circle', 'كرة مش دايرة')}</${H2}><${Box} kind="exam">${mq('b-pt', /point source emits/)}</${Box}></div>`),
        page(html`<div className="hf-phy10-d"><${H2}>${t('B is given', 'المعطى B')}</${H2}><${Box} kind="exam">${mq('b-13', /magnetic field in a sinusoidal light wave/)}</${Box}></div>`),
        page(html`<div className="hf-phy10-d"><${H2}>${t('Then energy = I × A × t', html`بعدها الطاقة: <bdi dir="ltr">I × A × t</bdi>`)}</${H2}><${Box} kind="exam">${mq('b-mj', /completely absorbed/)}</${Box}></div>
          <${Hand} red=${true}>${t('1 cm² = 10⁻⁴ m²', html`<bdi dir="ltr">1 cm² = 10⁻⁴ m²</bdi>`)}</${Hand}>`),
        pair(pq('p-unit', /unit of the Poynting vector/), xq('x-far', /small lamp radiates/), prac),

        page(html`
          <${H2}>${t('Example 10.2: TV on the moon', 'مثال 10.2: تلفزيون على القمر')}</${H2}>
          ${S('A television station on Earth has a power of 1.0 MW and broadcasts isotropically. The moon is 3.82 × 10⁸ m away. (a) The intensity there? (b) The power received by a dish of radius 20 cm? (c) The maximum electric field?', 'محطة تلفزيون على الأرض قدرتها <bdi dir="ltr">1.0 MW</bdi> وبتشع بالتساوي في كل الاتجاهات، والقمر على بعد <bdi dir="ltr">3.82 × 10⁸ m</bdi>. هات الشدة هناك (a)، والقدرة اللي يستقبلها طبق نصف قطره <bdi dir="ltr">20 cm</bdi> (b)، وأقصى مجال كهربي (c).')}
          ${Sol(['<b>(a)</b> The signal is spread over a sphere:', 'الجزء <b>(a)</b> الإشارة متوزعة على كرة:', tex`I=\dfrac{1\times10^6}{4\pi(3.82\times10^8)^2}`, tex`I=5.5\times10^{-13}\ \mathrm{W/m^2}`], ['<b>(b)</b> Power = intensity × area of the dish:', 'الجزء <b>(b)</b> القدرة هي الشدة في مساحة الطبق:', tex`A=\pi(20\times10^{-2})^2=0.126\ \mathrm{m^2}`, tex`power=5.5\times10^{-13}\times0.126`, tex`power=6.9\times10^{-14}\ \mathrm{W}`], ['<b>(c)</b> From the intensity to the field:', 'الجزء <b>(c)</b> من الشدة للمجال:', tex`E_{max}=\sqrt{2\bar S\mu_0c}`, tex`E_{max}=2\times10^{-5}\ \mathrm{V/m}`])}`, t('Energy problems', 'مسائل الطاقة')),

        page(html`
          <${H2}>${t('Two slips in that solution', 'غلطتين في الحل ده')}</${H2}>
          <${Box} kind="watch">${S('In part (c) the book first writes the formula <b>without the 2</b> ‡:', 'في الجزء (c) الكتاب كاتب القانون الأول <b>من غير الـ 2</b> ‡:')}
            ${M(tex`\bar S=\dfrac{E_{max}^2}{\mu_0c}`)}
            ${S('Its next line does have the 2, and that is the right one. It also gives the unit as N/m: it must be <b>V/m</b> (or N/C).', 'السطر اللي بعده فيه الـ 2، وهو الصح. وكمان كاتب الوحدة <bdi dir="ltr">N/m</bdi>، والصح <b><bdi dir="ltr">V/m</bdi></b> أو <bdi dir="ltr">N/C</bdi>.')}</${Box}>
          <${Dumb} qa=${A ? [
            ['ليه مساحة الطبق دايرة، ومساحة الإشارة كرة؟', 'الإشارة طالعة في كل الاتجاهات فبتغطي <b>كرة</b>. لكن الطبق بيلقط الجزء اللي واقع على <b>فتحته</b> بس.'],
            ['الرقم صغير جدا. طبيعي؟', 'أيوه. القدرة اتوزعت على كرة نصف قطرها المسافة للقمر.']
          ] : [
            ['Why is the dish a circle and the signal a sphere?', 'The signal leaves in all directions, so it covers a <b>sphere</b>. The dish catches only what falls on its <b>opening</b>.'],
            ['The answer is tiny. Is that normal?', 'Yes. The power is spread over a sphere as big as the distance to the moon.']
          ]} />`),

        page(html`
          <${H2}>${t('Problems 5 and 6: radio stations', 'مسألة 5 و 6: محطات راديو')}</${H2}>
          ${S('Problems 1 to 4 of the book are the four of Sheet 10. The book gives no solutions for 5 to 14: these are <b>ours</b>, with c = 3 × 10⁸ and μ₀ = 4π × 10⁻⁷.', 'أول 4 مسائل في الكتاب هي بتاعة شيت 10. والكتاب مش حالل من 5 لـ 14، فالحلول دي <b>من عندنا</b>.')}
          <${P} small=${true}>${X('<b>5.</b> An AM station broadcasts isotropically, 4.00 kW. An antenna 65.0 cm long is 4.00 miles away (1 mi = 1609 m). E<sub>max</sub>?', '<b>المسألة 5.</b> محطة AM قدرتها <bdi dir="ltr">4.00 kW</bdi> بتشع بالتساوي، وهوائي طوله <bdi dir="ltr">65.0 cm</bdi> على بعد 4 ميل (الميل 1609 متر). هات E<sub>max</sub>.')}</${P}>
          ${M(tex`r=4\times1609=6436\ \mathrm{m}`, tex`I=\dfrac{4000}{4\pi(6436)^2}=7.68\times10^{-6}\ \mathrm{W/m^2}`, tex`E_{max}=\sqrt{2\mu_0cI}=0.0761\ \mathrm{V/m}`)}
          <${P} small=${true}>${X('<b>6.</b> The average Poynting vector 5 miles from a 250 kW isotropic transmitter?', '<b>المسألة 6.</b> متوسط الـ Poynting vector على بعد 5 ميل من محطة <bdi dir="ltr">250 kW</bdi>؟')}</${P}>
          ${M(tex`r=5\times1609=8045\ \mathrm{m}`, tex`\bar S=\dfrac{250\times10^3}{4\pi(8045)^2}`, tex`\bar S=3.07\times10^{-4}\ \mathrm{W/m^2}`)}
          <${Grow} />
          <${Hand}>${t('The antenna length is not needed.', 'طول الهوائي زيادة، مش محتاجينه.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Problem 7: light that breaks the air', 'مسألة 7: ضوء بيكسر الهوا')}</${H2}>
          ${S('Electric breakdown of dry air occurs for amplitudes above about 3.0 MV/m. (a) What laser intensity produces such a field? (b) What power can be delivered in a cylindrical beam of diameter 5.0 mm?', 'الهوا الجاف بينهار كهربيًا لو المجال عدّى حوالي <bdi dir="ltr">3.0 MV/m</bdi>. هات شدة الليزر اللي تعمل المجال ده (a)، والقدرة في شعاع أسطواني قطره <bdi dir="ltr">5.0 mm</bdi> (b).')}
          ${Sol(['<b>(a)</b> E is given:', 'الجزء <b>(a)</b> المعطى E:', tex`I=\dfrac{(3\times10^6)^2}{2(377)}`, tex`I=1.19\times10^{10}\ \mathrm{W/m^2}`], ['<b>(b)</b> The radius is 2.5 mm:', 'الجزء <b>(b)</b> نصف القطر <bdi dir="ltr">2.5 mm</bdi>:', tex`A=\pi(2.5\times10^{-3})^2=1.96\times10^{-5}\ \mathrm{m^2}`], ['Power = I A:', 'القدرة هي الشدة في المساحة:', tex`power=2.34\times10^5\ \mathrm{W}`])}
          <${Grow} />
          <${Hand} red=${true}>${t('Mega is 10⁶, and it gets squared: 10¹².', html`الميجا <bdi dir="ltr">10⁶</bdi> وبتتربّع: <bdi dir="ltr">10¹²</bdi>`)}</${Hand}>`),

        page(html`
          <${H2}>${t('Problem 8: the microwave oven', 'مسألة 8: الميكروويف')}</${H2}>
          ${S('A magnetron gives 700 W of microwaves for an input of 1.40 kW, through a waveguide 6.83 cm by 3.81 cm. (a) Efficiency? (b) The average Poynting vector in the waveguide? (c) The maximum electric field?', 'الـ magnetron بيطلّع <bdi dir="ltr">700 W</bdi> وبياخد <bdi dir="ltr">1.40 kW</bdi>، والموجات بتعدّي في waveguide مقطعه <bdi dir="ltr">6.83 cm</bdi> في <bdi dir="ltr">3.81 cm</bdi>. هات الكفاءة (a)، ومتوسط الـ Poynting vector (b)، وأقصى مجال كهربي (c).')}
          ${Sol(['<b>(a)</b> Output over input:', 'الجزء <b>(a)</b> الخارج على الداخل:', tex`\dfrac{700}{1400}=0.50=50\%`], ['<b>(b)</b> The area is a <b>rectangle</b>:', 'الجزء <b>(b)</b> المساحة <b>مستطيل</b>:', tex`A=0.0683\times0.0381=2.60\times10^{-3}\ \mathrm{m^2}`, tex`\bar S=\dfrac{700}{2.60\times10^{-3}}`, tex`\bar S=2.69\times10^5\ \mathrm{W/m^2}`], ['Direction: along the waveguide, <b>toward the oven chamber</b>.', 'الاتجاه: على طول الـ waveguide <b>ناحية غرفة الفرن</b>.'], ['<b>(c)</b> Maximum field:', 'الجزء <b>(c)</b> أقصى مجال:', tex`E_{max}=\sqrt{2\mu_0c\bar S}=1.42\times10^4\ \mathrm{V/m}`])}`),

        page(html`
          <${H2}>${t('Problem 9: the cutting laser', 'مسألة 9: ليزر القطع')}</${H2}>
          ${S('A laser that cuts through cloth and metal has a beam diameter of 1 mm and an electric amplitude of 0.7 MV/m. Find (a) the magnetic amplitude, (b) the intensity, (c) the power.', 'ليزر بيقطع القماش والمعدن، قطر شعاعه <bdi dir="ltr">1 mm</bdi> والقيمة العظمى للكهربي <bdi dir="ltr">0.7 MV/m</bdi>. هات القيمة العظمى للمغناطيسي (a)، والشدة (b)، والقدرة (c).')}
          ${Sol(['<b>(a)</b> Divide by c:', 'الجزء <b>(a)</b> اقسم على c:', tex`B_{max}=\dfrac{0.7\times10^6}{3\times10^8}=2.33\times10^{-3}\ \mathrm{T}`], ['<b>(b)</b> Intensity:', 'الجزء <b>(b)</b> الشدة:', tex`I=\dfrac{(0.7\times10^6)^2}{2(377)}`, tex`I=6.50\times10^8\ \mathrm{W/m^2}`], ['<b>(c)</b> Radius 0.5 mm:', 'الجزء <b>(c)</b> نصف القطر <bdi dir="ltr">0.5 mm</bdi>:', tex`A=\pi(0.5\times10^{-3})^2=7.85\times10^{-7}\ \mathrm{m^2}`, tex`power=IA=510\ \mathrm{W}`])}
          <${Grow} />
          <${Hand}>${t('E, then B, then I, then the power: the usual order.', 'الترتيب المعتاد: E وبعده B وبعده I وبعدهم القدرة.')}</${Hand}>`),

        page(html`
          <${H1}>${t('Light pushes', 'الضوء بيزق')}</${H1}>
          ${S('Electromagnetic waves transport <b>linear momentum p</b> as well as <b>energy U</b>. As this momentum is absorbed by some surface, a <b>pressure P</b> is exerted on the surface.', 'الموجات بتنقل <b>كمية حركة p</b> زي ما بتنقل <b>طاقة U</b>. ولما سطح يمتص كمية الحركة دي بيتأثر بـ <b>ضغط P</b>.')}
          ${TB('1fr 1fr', A ? [['السطح', 'كمية الحركة اللي بتوصله'], ['امتصاص كامل', tex`p=\dfrac{U}{c}`], ['انعكاس كامل', tex`p=\dfrac{2U}{c}`]] : [['The surface', 'Total momentum transported to it'], ['complete absorption', tex`p=\dfrac{U}{c}`], ['complete reflection', tex`p=\dfrac{2U}{c}`]])}
          <${Talk} who="dev">${X('Why double for a mirror?', 'ليه الضعف مع المراية؟')}</${Talk}>
          <${Talk} who="bulb" flip=${true}>${X('She stops me, and then she sends me back. Two pushes, not one. (Our picture of it.)', 'بتوقّفني، وبعدين بترجّعني. زقّتين مش واحدة. (التشبيه من عندنا.)')}</${Talk}>
          <${Grow} />
          <${Hand} red=${true}>${t('Small p is momentum. Capital P is pressure.', html`الـ <bdi dir="ltr">p</bdi> الصغيرة كمية حركة، والـ <bdi dir="ltr">P</bdi> الكبيرة ضغط.`)}</${Hand}>`, t('Pressure', 'الضغط')),

        page(html`
          <${H2}>${t('Where P = S/c comes from', html`القانون <bdi dir="ltr">P = S/c</bdi> جه منين`)}</${H2}>
          ${Sol(['Pressure is force per unit area, and force is the rate of change of momentum:', 'الضغط قوة على مساحة، والقوة معدل تغيّر كمية الحركة:', tex`P=\dfrac FA=\dfrac1A\,\dfrac{dp}{dt}`], ['Complete absorption: p = U/c.', 'امتصاص كامل: <bdi dir="ltr">p = U/c</bdi>', tex`P=\dfrac1A\,\dfrac{d}{dt}\left(\dfrac Uc\right)`, tex`P=\dfrac1c\,\dfrac{dU/dt}{A}`], ['(dU/dt)/A is the rate at which energy arrives at the surface per unit area: the magnitude of the Poynting vector.', 'المقدار <bdi dir="ltr">(dU/dt)/A</bdi> هو معدل وصول الطاقة لكل وحدة مساحة، يعني مقدار الـ Poynting vector.', tex`P=\dfrac Sc`])}
          <${Def}>${X('<b>Radiation pressure</b> is the <b>force per unit area</b> that the wave exerts on the object during the collision.', 'ضغط الإشعاع هو <b>القوة لكل وحدة مساحة</b> اللي الموجة بتأثر بيها على الجسم وقت التصادم.<span class="ltr">"radiation pressure"</span>')}</${Def}>`),

        page(html`
          <${H2}>${t('The general rule: α', html`القاعدة العامة: <bdi dir="ltr">α</bdi>`)}</${H2}>
          ${M(tex`P=\alpha\,\dfrac{\bar S}{c}`, tex`F=PA`)}
          ${S('α is a number <b>between 1 and 2</b> that depends on the portion of the wave absorbed during the collision.', 'الرقم α <b>بين 1 و 2</b>، وبيعتمد على الجزء اللي اتمص من الموجة وقت التصادم.')}
          ${TB('1fr 60px', A ? [['الموجة', '<bdi dir="ltr">α</bdi>'], ['اتمصت كلها (fully absorbed)', '1'], ['انعكست كلها (perfectly reflected)', '2'], ['جزء وجزء', '<bdi dir="ltr">1 &lt; α &lt; 2</bdi>']] : [['The wave is', 'α'], ['fully absorbed', '1'], ['perfectly reflected', '2'], ['partly both', '1 to 2']])}
          <${Grow} />
          <${Box} kind="watch">${S('The unit of radiation pressure is <b>N/m²</b> (Pa). Not W, and not W/m²: that is the intensity.', 'وحدة ضغط الإشعاع <b><bdi dir="ltr">N/m²</bdi></b> (باسكال). مش W، ومش <bdi dir="ltr">W/m²</bdi> لأن دي وحدة الشدة.')}</${Box}>`),

        page(html`<${Fig} name="ph-em-pressure" head=${t('Slide from black to mirror', 'حرّك من الأسود للمراية')} />`),

        pair(pq('p-half', /perfectly reflecting surface feels half/), xq('x-mirror', /falls normally on a perfect mirror/), prac),

        page(html`
          <${H2}>${t('Example 10.3: squeeze a pellet with light', 'مثال 10.3: اعصر كرة بالضوء')}</${H2}>
          ${S('A laser generating pulses of power 1.5 GW is focused isotropically onto a hydrogen pellet of radius 0.5 mm. What is the pressure on the pellet if it absorbs the incident light?', 'ليزر قدرة نبضاته <bdi dir="ltr">1.5 GW</bdi> متركز من كل الاتجاهات على كرة هيدروجين نصف قطرها <bdi dir="ltr">0.5 mm</bdi>. هات الضغط عليها لو بتمتص الضوء.')}
          ${Sol(['Absorbed: α = 1. The light falls on the whole <b>sphere</b>:', 'امتصاص يعني α بواحد. والضوء واقع على سطح <b>الكرة</b> كله:', tex`\bar S=\dfrac{1.5\times10^9}{4\pi(0.0005)^2}`, tex`\bar S=4.77\times10^{14}\ \mathrm{W/m^2}`], ['The pressure:', 'الضغط:', tex`P_{rad}=\alpha\dfrac{\bar S}{c}=\dfrac{4.77\times10^{14}}{3\times10^8}`, tex`P_{rad}=1.59\times10^6\ \mathrm{N/m^2}`])}
          <${Grow} />
          <${Box} kind="watch">${S('The book prints the unit of this answer as W ‡. A pressure is in <b>N/m²</b>.', 'الكتاب كاتب وحدة الناتج ده W ‡. الضغط وحدته <b><bdi dir="ltr">N/m²</bdi></b>.')}</${Box}>`, t('Pressure problems', 'مسائل الضغط')),

        page(html`
          <${H2}>${t('Problems 10 and 11: mirror and absorber', 'مسألة 10 و 11: مراية وسطح ماص')}</${H2}>
          <${P} small=${true}>${X('<b>10.</b> A 100 mW laser beam is reflected back upon itself by a mirror. The force on the mirror?', '<b>المسألة 10.</b> ليزر <bdi dir="ltr">100 mW</bdi> بينعكس على مراية ويرجع على نفسه. هات القوة على المراية.')}</${P}>
          ${S('Reflected, so α = 2. S × A is the power, so the area cancels:', 'انعكاس يعني α باتنين. والشدة في المساحة هي القدرة، فالمساحة بتروح:')}
          ${M(tex`F=PA=\dfrac{2\bar SA}{c}=\dfrac{2(power)}{c}`, tex`F=\dfrac{2(0.100)}{3\times10^8}`, tex`F=6.67\times10^{-10}\ \mathrm{N}`)}
          <${P} small=${true}>${X('<b>11.</b> A radio wave transmits 25.0 W/m² onto a flat perpendicular surface, a perfect absorber. The radiation pressure?', '<b>المسألة 11.</b> موجة راديو شدتها <bdi dir="ltr">25.0 W/m²</bdi> واقعة عمودي على سطح مستوي بيمتص كل حاجة. هات ضغط الإشعاع.')}</${P}>
          ${M(tex`P=\dfrac{\bar S}{c}=\dfrac{25.0}{3\times10^8}`, tex`P=8.33\times10^{-8}\ \mathrm{N/m^2}`)}`),

        page(html`
          <${H2}>${t('Problem 12: the solar sail', 'مسألة 12: الشراع الشمسي')}</${H2}>
          ${S('A perfectly reflecting sail of area 6 × 10⁵ m² and mass 6000 kg faces the Sun. Find the force on it and its acceleration.', 'شراع بيعكس الضوء كله، مساحته <bdi dir="ltr">6 × 10⁵ m²</bdi> وكتلته <bdi dir="ltr">6000 kg</bdi> ووشه للشمس. هات القوة عليه والعجلة.')}
          ${S('The book does not give the intensity of sunlight. Near the Earth it is about <b>1370 W/m²</b> ‡.', 'الكتاب مش مدّي شدة ضوء الشمس. وهي عند الأرض حوالي <b><bdi dir="ltr">1370 W/m²</bdi></b> ‡.')}
          ${Sol(['Force, with α = 2:', 'القوة، والـ α باتنين:', tex`F=\dfrac{2\bar SA}{c}=\dfrac{2(1370)(6\times10^5)}{3\times10^8}`, tex`F=5.48\ \mathrm{N}`], ['Acceleration:', 'العجلة:', tex`a=\dfrac Fm=\dfrac{5.48}{6000}`, tex`a=9.13\times10^{-4}\ \mathrm{m/s^2}`])}
          <${Grow} />
          <${Hand}>${t('A push of 5.48 N on 600,000 m². Small, but it never stops.', html`زقّة <bdi dir="ltr">5.48 N</bdi> بس. صغيرة، لكنها مش بتقف.`)}</${Hand}>`),

        page(html`
          <${H2}>${t('Problem 13: inside one meter of light', 'مسألة 13: جوه متر من الضوء')}</${H2}>
          ${S('A 15 mW helium-neon laser (λ = 632.8 nm) has a circular beam of diameter 2 mm. Find (a) the maximum electric field, (b) the energy in a 1 m length, (c) the momentum of this length.', 'ليزر helium-neon قدرته <bdi dir="ltr">15 mW</bdi> (طوله الموجي <bdi dir="ltr">632.8 nm</bdi>) وشعاعه دايرة قطرها <bdi dir="ltr">2 mm</bdi>. هات أقصى مجال كهربي (a)، والطاقة في متر واحد (b)، وكمية حركة المتر ده (c).')}
          ${Sol(['<b>(a)</b> Radius 1 mm:', 'الجزء <b>(a)</b> نصف القطر <bdi dir="ltr">1 mm</bdi>:', tex`I=\dfrac{15\times10^{-3}}{\pi(1\times10^{-3})^2}`, tex`I=4.77\times10^3\ \mathrm{W/m^2}`, tex`E_{max}=\sqrt{2\mu_0cI}=1.90\times10^3\ \mathrm{V/m}`], ['<b>(b)</b> Light covers L in t = L/c:', 'الجزء <b>(b)</b> الضوء بيقطع المسافة L في زمن <bdi dir="ltr">t = L/c</bdi>:', tex`U=power\times\dfrac Lc=\dfrac{15\times10^{-3}\times1}{3\times10^8}`, tex`U=5.0\times10^{-11}\ \mathrm{J}`], ['<b>(c)</b> Momentum:', 'الجزء <b>(c)</b> كمية الحركة:', tex`p=\dfrac Uc=1.67\times10^{-19}\ \mathrm{kg\cdot m/s}`])}
          <${Grow} />
          <${Hand}>${t('The 632.8 nm is not needed.', html`الـ <bdi dir="ltr">632.8 nm</bdi> رقم زيادة.`)}</${Hand}>`),

        page(html`
          <${H2}>${t('Problem 14: the power line', 'مسألة 14: خط الكهربا')}</${H2}>
          ${S('A 50.0 Hz AC power line radiates a wave of maximum electric field 13.0 kV/m. (a) Wavelength? (b) Maximum magnetic field?', 'خط كهربا AC تردده <bdi dir="ltr">50.0 Hz</bdi> بيشع موجة أقصى مجال كهربي ليها <bdi dir="ltr">13.0 kV/m</bdi>. هات الطول الموجي (a)، وأقصى مجال مغناطيسي (b).')}
          ${M(tex`\lambda=\dfrac cf=\dfrac{3\times10^8}{50}`, tex`\lambda=6.00\times10^6\ \mathrm{m}`, tex`B_{max}=\dfrac{13.0\times10^3}{3\times10^8}`, tex`B_{max}=4.33\times10^{-5}\ \mathrm{T}`)}
          <${Box} kind="brain">${S('6.00 × 10⁶ m is 6000 km. Does it surprise you that such a long wave has the same speed as light?', 'الطول الموجي ده <bdi dir="ltr">6000 km</bdi>. مستغرب إن موجة طويلة كده سرعتها نفس سرعة الضوء؟')}
            <${Reveal} id="km"><${Hand}>${t('It should not: c does not depend on f. Only λ does.', 'عادي: السرعة مالهاش دعوة بالتردد. الطول الموجي بس هو اللي بيتغيّر.')}</${Hand}></${Reveal}></${Box}>`),

        page(html`
          <${Box} kind="pencil" title=${t('Match the unit', 'وصّل الوحدة')}>
            <${Match} id="un" left=${['V/m', 'T', 'rad/m', 'rad/s', 'W/m²', 'N/m²', 'kg·m/s'].map(x => '<bdi dir="ltr">' + x + '</bdi>')} right=${A ? ['الـ intensity', 'الـ B', 'الـ momentum', 'الـ E', 'الـ ω', 'الـ radiation pressure', 'الـ k'] : ['intensity', 'B', 'momentum', 'E', 'ω', 'radiation pressure', 'k']} answer=${[3, 1, 6, 4, 0, 5, 2]} /></${Box}>`, t('Revision', 'مراجعة')),

        page(html`
          <${Box} kind="pencil" title=${t('If f is doubled (vacuum, same amplitude)', 'لو التردد اتضاعف (فراغ ونفس المجال)')}>
            ${S('<b>S</b> = stays the same, <b>C</b> = changes.', 'اختار <b>S</b> لو ثابت، أو <b>C</b> لو اتغيّر.')}
            <${Sort} id="ch" bins=${[['S', t('the same', 'ثابت')], ['C', t('changes', 'بيتغيّر')]]} items=${A ? [
              ['السرعة c', 0], ['الطول الموجي λ', 1], ['الزمن الدوري T', 1], ['الـ angular wave number (k)', 1], ['النسبة <bdi dir="ltr">E/B</bdi>', 0], ['القيمة العظمى B<sub>max</sub>', 0], ['الشدة I', 0], ['الـ angular frequency (ω)', 1]
            ] : [
              ['The speed c', 0], ['The wavelength λ', 1], ['The period T', 1], ['The angular wave number k', 1], ['The ratio E/B', 0], ['The amplitude B<sub>max</sub>', 0], ['The intensity I', 0], ['The angular frequency ω', 1]
            ]} /></${Box}>`),

        page(html`
          <${Dumb} qa=${A ? [
            ['الـ k هو الطول الموجي؟', 'لا. الـ k هو <bdi dir="ltr">2π/λ</bdi>. كل ما الطول الموجي يكبر، k يصغر.'],
            ['إمتى أحط الـ 2 في الشدة؟', 'لو معاك <b>القيمة العظمى</b> لـ E أو B. لو معاك القدرة والمساحة اقسم بس.'],
            ['أستخدم <bdi dir="ltr">4πr²</bdi> ولا <bdi dir="ltr">πr²</bdi>؟', 'لو بيشع في كل الاتجاهات يبقى كرة. لو شعاع يبقى دايرة.'],
            ['والمراية ولا السطح الأسود عليه ضغط أكتر؟', 'المراية: الضعف، لأن <bdi dir="ltr">α = 2</bdi>.']
          ] : [
            ['Is k the wavelength?', 'No. k = 2π/λ. When the wavelength gets longer, k gets smaller.'],
            ['When do I write the 2 in the intensity?', 'When you are given an <b>amplitude</b>, E<sub>max</sub> or B<sub>max</sub>. With a power and an area you just divide.'],
            ['4πr² or πr²?', 'All directions: a sphere. A beam: a circle.'],
            ['Mirror or black surface: which feels more pressure?', 'The mirror: double, because α = 2.']
          ]} />`),

        page(html`
          <${Bullets} items=${A ? [
            'الموجة بتتولد من <b>اهتزاز شحنة</b>، ومستعرضة، ومش محتاجة وسط.', 'المعادلتين بنفس الـ cos: <span class="ltr">E = E<sub>max</sub> cos(kx − ωt)</span>', 'الأساسيات: <span class="ltr">k = 2π/λ,  ω = 2πf,  T = 1/f</span>', 'السرعة: <span class="ltr">c = ω/k = λf = 1/√(ε₀μ₀)</span>', 'النسبة: <span class="ltr">E/B = c,  B = E/c</span>', 'اتجاه الحركة هو اتجاه <bdi dir="ltr">E × B</bdi>.', 'الشدة: <span class="ltr">I = E<sub>max</sub>² / (2μ₀c) = power / area</span>', 'كمية الحركة: <bdi dir="ltr">U/c</bdi> امتصاص، و <bdi dir="ltr">2U/c</bdi> انعكاس.', 'ضغط الإشعاع: <span class="ltr">P = α S/c,  α: 1 to 2</span>'
          ] : [
            'Created by a <b>vibrating charge</b>. Transverse. Needs no medium.', 'E = E<sub>max</sub> cos(kx − ωt), and B has the same cos.', 'k = 2π/λ, ω = 2πf, T = 1/f.', 'c = ω/k = λf = 1/√(ε₀μ₀) = 3 × 10⁸ m/s. Light is one of these waves.', 'E/B = c at every point and instant, so B<sub>max</sub> = E<sub>max</sub>/c.', '<b>E × B</b> points along the propagation.', 'Intensity = average of S = E<sub>max</sub>²/(2μ₀c) = power/area.', 'Momentum: U/c absorbed, 2U/c reflected.', 'Radiation pressure: P = α S/c, with α from 1 to 2, in N/m².'
          ]} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('The wave has arrived', 'الموجة وصلت')}</${H1}>
            <${P}>${t('This was the last lecture. From one charge at rest in Lecture 1 to a shaking charge that lights the sky.', 'دي كانت آخر محاضرة. من شحنة واقفة مكانها في المحاضرة الأولى، لشحنة بتتهزّ وتنوّر الدنيا.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [10], t: Date.now() } }}>${t('Take the Lecture 10 quiz', 'حل كويز المحاضرة 10')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 10, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 10, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
