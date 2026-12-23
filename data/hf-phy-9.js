// Head First chapter for Physics Lecture 9 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Faraday's experiment and law, the flux BA cos θ, three ways to induce an emf, Example 8.1, Sheet 8 solved, Lenz's law, motional emf and the bar on rails, the book's sheet of chapter 8,
// inductance and self-inductance, L of a coil and a solenoid, Examples 9.1 to 9.3, inductors in series and in parallel, the book's inductance sheet and MCQs, and the doctors' questions.
// Everything comes from the lecture's notes; what is marked "ours" is ours.
(function () {
  const H = window.HF; H.chapters.phy = H.chapters.phy || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';
  const TT = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;

  if (!document.getElementById('hf-css-phy9')) {
    const s = document.createElement('style'); s.id = 'hf-css-phy9';
    s.textContent = `
.hfb .hf-phy9-m{ display:grid; gap:7px; justify-items:center; padding:7px 6px; background:var(--hf-grey); border-radius:7px; font-size:16px; line-height:1.35; color:var(--ink); direction:ltr; text-align:center; }
.hfb .hf-phy9-m > div{ max-width:100%; }
.hfb .hf-phy9-s{ display:grid; gap:6px; margin:0; padding:0; list-style:none; counter-reset:p9; }
.hfb .hf-phy9-s li{ position:relative; padding-left:27px; counter-increment:p9; font-size:14px; line-height:1.34; color:var(--ink); }
.hfb .hf-phy9-s li::before{ content:counter(p9); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-phy9-s li{ padding-left:0; padding-right:27px; line-height:1.55; } .hf-ar .hf-phy9-s li::before{ left:auto; right:0; top:2px; }
.hfb .hf-phy9-s .hf-phy9-l{ display:block; direction:ltr; text-align:left; font-size:15.5px; line-height:1.35; margin-top:3px; }
.hfb .hf-phy9-svg{ direction:ltr; display:block; width:100%; height:auto; }
.hfb .hf-phy9-svg text{ font:500 15px var(--body); fill:var(--ink); } .hfb .hf-phy9-svg text.m{ text-anchor:middle; } .hfb .hf-phy9-svg text.k{ fill:var(--hf-k); font-weight:700; } .hfb .hf-phy9-svg text.r{ fill:var(--hf-red); font-weight:700; } .hfb .hf-phy9-svg text.i{ font-style:italic; }
.hfb .hf-phy9-w{ fill:none; stroke:var(--ink); stroke-width:1.8; stroke-linejoin:round; }
.hfb .hf-phy9-z{ fill:none; stroke:var(--hf-red); stroke-width:2.2; stroke-linejoin:round; }
.hfb .hf-phy9-g{ fill:var(--paper); }
.hfb .hf-phy9-a{ fill:none; stroke:var(--hf-k); stroke-width:2.6; stroke-linecap:round; stroke-linejoin:round; }
.hfb .hf-phy9-d .hf-mcq .q{ font-size:13.5px; line-height:1.22; }
.hfb .hf-phy9-o .hf-opts{ grid-template-columns:1fr 1fr; }
.hfb .hf-phy9-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-phy9-tb > span{ padding:5px 7px; font-size:13.5px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; }
.hfb .hf-phy9-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); border-top:0; }
.hfb .hf-phy9-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-phy9-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-phy9-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:8px; background:var(--paper); }
.hfb .hf-phy9-tabs{ display:flex; gap:4px; }
.hfb .hf-phy9-tabs button{ flex:1 1 0; min-width:0; font:800 13.5px/1 var(--body); min-height:32px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-phy9-tabs button.ok{ border-color:var(--ok); color:var(--ok); } .hfb .hf-phy9-tabs button.no{ border-color:var(--hf-red); color:var(--hf-red); }
.hfb .hf-phy9-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-phy9-scn{ margin:0; min-height:62px; font:600 14.5px/1.38 var(--body); color:var(--ink); padding:7px 10px; background:var(--hf-grey); border-left:4px solid var(--hf-k); }
.hf-ar .hf-phy9-scn{ border-left:0; border-right:4px solid var(--hf-k); font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-phy9-pick{ display:grid; gap:5px; }
.hfb .hf-phy9-pick button{ font:600 15px/1.2 var(--body); min-height:38px; padding:4px 10px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:center; }
.hfb .hf-phy9-pick button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); background:color-mix(in srgb, var(--ok) 12%, var(--paper)); }
.hfb .hf-phy9-pick button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-phy9-fb{ margin:0; font-size:14px; line-height:1.4; color:var(--ink); min-height:58px; } .hf-ar .hf-phy9-fb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
`;
    document.head.appendChild(s);
  }

  /* circuit symbols, as in the book's figures: the long thin plate of a battery is + ; the moving dots are positive charge */
  const Ind = (x, y, v) => html`<g transform=${`translate(${x} ${y})${v ? ' rotate(90)' : ''}`}><rect x="-20" y="-4" width="40" height="8" className="hf-phy9-g" /><path d="M-21 0H-20a5 6.5 0 0 1 10 0a5 6.5 0 0 1 10 0a5 6.5 0 0 1 10 0a5 6.5 0 0 1 10 0H21" className="hf-phy9-z" /></g>`;
  const Xs = (xs, ys) => html`<path d=${ys.map(y => xs.map(x => `M${x - 4} ${y - 4}l8 8m0 -8l-8 8`).join('')).join('')} fill="none" stroke="var(--graphite)" strokeWidth="1.5" strokeLinecap="round" />`;
  const Arw = (x, y, d) => html`<path d="M-11 0H11M5 -5L11 0L5 5" className="hf-phy9-a" transform=${`translate(${x} ${y}) rotate(${{ r: 0, d: 90, l: 180, u: 270 }[d]})`} />`;
  const tx = (x, y, s, c) => html`<text x=${x} y=${y} className=${c || ''}>${s}</text>`;
  const Wire = d => html`<path d=${d} className="hf-phy9-w" />`;
  const Svg = ({ h, label, children }) => html`<svg className="hf-phy9-svg hf-in" viewBox=${`0 0 328 ${h}`} role="img" aria-label=${label}>${children}</svg>`;

  // one situation at a time, pick the right rule. items: { a, en, ar, w, wa }
  function Pick({ id, opts, items, ask }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id + ':k', 0), [pick, setPick] = H.K.useSlot(id, {});
    const s = items[k], p = pick[k], right = items.filter((x, j) => pick[j] === x.a).length;
    return html`<div className="hf-phy9-game hf-in">
      <div className="hf-phy9-tabs" dir="ltr" role="group" aria-label="Situations">${items.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${pick[j] == null ? '' : pick[j] === x.a ? 'ok' : 'no'} onClick=${() => setK(j)} aria-label=${'Situation ' + (j + 1)}>${j + 1}</button>`)}</div>
      <p className="hf-phy9-scn">${TT(ar ? s.ar : s.en)}</p>
      <div className="hf-phy9-pick" dir="ltr">${opts.map((f, j) => html`<button key=${j} className=${p == null ? '' : j === s.a ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p == null && setPick(Object.assign({}, pick, { [k]: j }))}>${TT(f)}</button>`)}</div>
      <p className="hf-phy9-fb">${p == null ? TT(ask[ar ? 1 : 0]) : TT(ar ? (p === s.a ? 'صح! ' : 'مش دي. الإجابة اللي بالأخضر: ') + s.wa : (p === s.a ? 'Right: ' : 'Not that one. The green one: ') + s.w)}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setK((k + 1) % items.length)}>${ar ? 'اللي بعده' : 'Next one'}</button>
        <button className="hf-btn" onClick=${() => { const n = {}; items.forEach((x, j) => { n[j] = x.a; }); setPick(n); }}>${ar ? 'ورّيني الحل' : 'Show answers'}</button>
        ${Object.keys(pick).length > 0 && html`<span className="hf-score"><bdi dir="ltr">${right} / ${items.length}</bdi></span>`}</div></div>`;
  }
  const EMF3 = ['B changes', 'the area changes', 'the angle changes', 'nothing changes: no emf'];
  const WAYS = [
    { a: 3, en: 'A coil rests in a very strong, constant field.', ar: 'ملف واقف في مجال قوي جدًا وثابت.', w: 'B, A and θ are all fixed. The strength does not matter.', wa: 'المجال والمساحة والزاوية ثابتين. قوة المجال مش فارقة.' },
    { a: 2, en: 'Sheet 8 Q3: a coil in the Earth\'s field is flipped by 180°.', ar: 'شيت 8 س3: ملف في مجال الأرض اتقلب 180 درجة.', w: 'cos θ goes from 1 to −1, so the flux changes by 2BA.', wa: 'الـ cos راح من 1 لسالب 1، فالفيض اتغيّر بمقدار <bdi dir="ltr">2BA</bdi>.' },
    { a: 0, en: 'Sheet 8 Q4: the field of a solenoid is reduced to zero.', ar: 'شيت 8 س4: مجال الـ solenoid نزل لصفر.', w: 'Only the magnitude of B changes with time.', wa: 'مقدار المجال بس هو اللي بيتغيّر مع الزمن.' },
    { a: 1, en: 'A bar slides on two rails and the loop gets wider.', ar: 'قضيب بيتزحلق على سكتين واللفة بتوسع.', w: 'The enclosed area lx grows. This is motional emf.', wa: 'المساحة اللي جوه اللفة بتزيد. دي الـ motional emf.' },
    { a: 1, en: 'A loop is pulled out of a uniform field.', ar: 'لفة بتتشد لبره مجال منتظم.', w: 'The part of the area that is inside the field shrinks.', wa: 'الجزء من المساحة اللي جوه المجال بيقل.' }
  ];
  const DIRS = ['clockwise', 'counterclockwise', 'no current'];
  const LENZ = [
    { a: 1, en: 'B into the page, increasing.', ar: 'المجال داخل الصفحة وبيزيد.', w: 'the induced field must be out of the page.', wa: 'المجال المستحث لازم يبقى خارج من الصفحة.' },
    { a: 0, en: 'B into the page, decreasing.', ar: 'المجال داخل الصفحة وبيقل.', w: 'the induced field must be into the page, to keep the flux.', wa: 'المجال المستحث داخل الصفحة عشان يحافظ على الفيض.' },
    { a: 0, en: 'B out of the page, increasing.', ar: 'المجال خارج من الصفحة وبيزيد.', w: 'the induced field must be into the page.', wa: 'المجال المستحث لازم يبقى داخل الصفحة.' },
    { a: 1, en: 'B out of the page, decreasing.', ar: 'المجال خارج من الصفحة وبيقل.', w: 'the induced field must be out of the page, to keep the flux.', wa: 'المجال المستحث خارج من الصفحة عشان يحافظ على الفيض.' },
    { a: 2, en: 'B into the page, very strong and constant.', ar: 'المجال داخل الصفحة، قوي جدًا وثابت.', w: 'there is no change to oppose.', wa: 'مفيش تغيّر يعارضه أصلًا.' }
  ];

  H.chapters.phy[9] = {
    title: "Faraday's Law, Lenz's Law and Inductance", kicker: 'Chapter 9', run: 'induction and inductance',
    ar: { title: 'قانون فاراداي وقانون لنز والـ Inductance', kicker: 'الفصل 9', run: 'الحث والـ inductance' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Interview, Fig, Match, MCQ, Reveal, Grow, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 9), arL = (window.AR && window.AR.phy && window.AR.phy.lectures && window.AR.phy.lectures[9]) || {}, arQ = arL.quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      const LONG = ['p-none', 'd-ind', 'e-prop']; // choices too long for two columns
      // the doctors' questions (with src) and our practice questions (without)
      const ask = (id, re, src) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<div className=${LONG.includes(id) ? '' : 'hf-phy9-o'}><${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} /></div>`; };
      const mq = (id, re) => ask(id, re, true), pq = (id, re) => ask(id, re, false);
      // practice questions of the lecture's extra set
      const xq = (id, re) => { const L = lec.extra || [], i = L.findIndex(x => re.test(strip(x.q))); return html`<div className=${LONG.includes(id) ? '' : 'hf-phy9-o'}><${MCQ} id=${id} q=${L[i]} why=${(arL.extra || [])[i]} /></div>`; };
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const M = (...l) => html`<div className="hf-phy9-m hf-in">${l.map((x, i) => html`<div key=${i}>${TT(x)}</div>`)}</div>`;
      // solved steps: [english, arabic, ...lines of maths]
      const Sol = (...steps) => html`<ol className="hf-phy9-s hf-in">${steps.map(([en, ar, ...m], i) => html`<li key=${i}>${X(en, ar)}${m.map((x, j) => html`<span key=${j} className="hf-phy9-l">${TT(x)}</span>`)}</li>`)}</ol>`;
      const TB = (cols, rows) => html`<div className="hf-phy9-tb hf-in" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const two = (head, a, b, sec, title) => page(html`<${H2}>${head}</${H2}><${Box} kind="exam" title=${title}>${a}<${Gap} h=${10} />${b}</${Box}>`, sec);
      const three = (a, b, c, sec, title) => page(html`<div className="hf-phy9-d"><${Box} kind="exam" title=${title || docs}>${a}<${Gap} h=${6} />${b}${c && html`<${Gap} h=${6} />`}${c}</${Box}></div>`, sec);
      const docs = t("The doctors' questions", 'أسئلة الدكاترة');
      const prac = t('Practice questions', 'أسئلة تدريب');
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('A current makes a magnetic field. Can a magnetic field make a current, with no battery anywhere in the circuit?', 'التيار بيعمل مجال مغناطيسي. طب المجال المغناطيسي يقدر يعمل تيار، من غير أي بطارية في الدايرة؟')}</${Box}>
          <${P} small=${true}>${X('Yes, on one condition: something has to <b>change</b>. This whole chapter is that one word.', 'أيوه، بشرط واحد: لازم حاجة <b>تتغيّر</b>. الفصل كله في الكلمة دي.')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('A correction or a sure fact that the slides do not print.', 'علامة لتصحيح، أو معلومة أكيدة مش مكتوبة في السلايدز.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('In the pictures: × is into the page, a dot is out of it.', 'في الرسومات: علامة × يعني داخل الصفحة، والنقطة يعني خارج منها.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">9</span><span className="t">${A ? html`الفصل التاسع<br/>الحث` : html`Chapter nine<br/>Induction`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Change Makes the Current', 'التغيير بيولّد تيار')}</${H1}></div>
          <${Talk} who="bulb">${X('I am on, and I cannot find the battery. Who is feeding me?', 'أنا منوّرة ومش لاقية البطارية. مين اللي بيغذّيني؟')}</${Talk}>
          <${Talk} who="elec" flip=${true}>${X('A magnet is moving next door. When it stops, so do we.', 'فيه مغناطيس بيتحرك جنبنا. أول ما يقف، إحنا كمان هنقف.')}</${Talk}>
          <${P}>${X("In this chapter: <b>Faraday's law</b>, <b>Lenz's law</b>, the emf of a <b>moving rod</b>, and <b>inductance</b>. Then Sheet 8 and the book's sheets, solved.", 'في الفصل ده: <b>قانون فاراداي</b>، و <b>قانون لنز</b>، والـ emf بتاعة <b>القضيب المتحرك</b>، والـ <b>inductance</b>. وبعدهم حل شيت 8 وشيتات الكتاب.')}</${P}>`, t("Faraday's experiment", 'تجربة فاراداي')),

        page(html`
          <${H1}>${t('England, 1831', 'إنجلترا سنة 1831')}</${H1}>
          ${S('This lecture is about magnetic fields that <b>vary in time</b>. <b>Michael Faraday</b> in England in 1831, and independently <b>Joseph Henry</b> in the United States that same year, showed that an emf can be induced in a circuit by a <b>changing</b> magnetic field.', 'المحاضرة عن المجالات اللي <b>بتتغيّر مع الزمن</b>. <b>Michael Faraday</b> في إنجلترا سنة 1831، ومعاه <b>Joseph Henry</b> في أمريكا لوحده في نفس السنة، أثبتوا إن المجال <b>المتغيّر</b> بيولّد emf في الدايرة.')}
          ${S('<b>The setup:</b> a loop of wire connected to a <b>galvanometer</b> (a sensitive ammeter). No battery.', '<b>التجربة:</b> لفة سلك متوصلة بـ <b>galvanometer</b> (أميتر حساس). ومفيش بطارية.')}
          ${TB('1.25fr 1fr', A ? [['عملنا إيه', 'المؤشر عمل إيه'], ['المغناطيس بيقرّب', 'اتحرك في اتجاه'], ['المغناطيس واقف', 'متحركش'], ['المغناطيس بيبعد', 'اتحرك في الاتجاه العكسي'], ['اللفة هي اللي بتتحرك', 'اتحرك برضه']] : [['What is done', 'The needle'], ['Magnet moved toward the loop', 'deflects in one direction'], ['Magnet held at rest', 'no deflection'], ['Magnet moved away', 'deflects in the opposite direction'], ['Loop moved, magnet fixed', 'deflects']])}`),

        page(html`<${Fig} name="ph-faraday-loop" head=${t('Figure 8.1: try all four', 'شكل 8.1: جرّب الأربعة')} />`),

        page(html`
          <${H2}>${t('Two new words', 'كلمتين جداد')}</${H2}>
          ${S('Current is set up <b>as long as there is relative motion</b> between the magnet and the loop. It does not matter which one of them moves.', 'فيه تيار <b>طول ما فيه حركة نسبية</b> بين المغناطيس واللفة. مش فارق مين فيهم اللي بيتحرك.')}
          <${Def}>${X('It is called an <b>induced current</b>, and it is produced by an <b>induced emf</b>.', 'اسمه <b>induced current</b> (تيار مستحث)، واللي بيولّده <b>induced emf</b>.<span class="ltr">"induced current, produced by an induced emf"</span>')}</${Def}>
          ${S('An emf, and therefore a current as well, can be induced in various processes that involve a <b>change in a magnetic flux</b>.', 'الـ emf، ومعاها التيار، بتتولّد في أي عملية فيها <b>تغيّر في الفيض المغناطيسي</b>.')}
          <${Grow} />
          <${Box} kind="watch">${S('A strong field that does <b>not change</b> induces <b>nothing</b>.', 'المجال القوي اللي <b>مش بيتغيّر</b> مش بيولّد <b>أي حاجة</b>.')}</${Box}>`),

        three(pq('p-rest', /magnet is left at rest/), pq('p-none', /^In which case/), null, null, prac),

        page(html`
          <${H1}>${t("Faraday's law", 'قانون فاراداي')}</${H1}>
          <${Def}>${X('The <b>emf induced</b> in a circuit is <b>directly proportional</b> to the <b>time rate of change of the magnetic flux</b> through the circuit.', 'الـ emf المستحثة في دايرة بتتناسب <b>طردي</b> مع <b>معدل تغيّر الفيض المغناطيسي</b> خلالها.<span class="ltr">"directly proportional to the time rate of change of the magnetic flux through the circuit"</span>')}</${Def}>
          ${M("<math><mrow><mi>ε</mi><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mi>d</mi><msub><mrow><mi mathvariant=\"normal\">Φ</mi><mspace></mspace></mrow><mi>B</mi></msub></mrow><mrow><mi>d</mi><mi>t</mi></mrow></mfrac></mstyle></mrow></math>", "<math><mrow><mi>ε</mi><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mi>N</mi><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mi>d</mi><msub><mrow><mi mathvariant=\"normal\">Φ</mi><mspace></mspace></mrow><mi>B</mi></msub></mrow><mrow><mi>d</mi><mi>t</mi></mrow></mfrac></mstyle></mrow></math>")}
          ${S('The first is for <b>one loop</b>. The second is for a coil of <b>N loops</b> of the same area: the loops are in series, so their emfs add.', 'الأول لـ <b>لفة واحدة</b>. والتاني لملف فيه <b>N لفة</b> بنفس المساحة: اللفات series فالـ emf بتاعتها بتتجمع.')}
          <${Grow} />
          <${Hand}>${t('Learn the statement word for word. Φ is the flux through ONE loop.', 'احفظ النص بالحرف. والفيض هنا بتاع لفة واحدة.')}</${Hand}>`, t("Faraday's law", 'قانون فاراداي')),

        page(html`
          <${H2}>${t('What is this flux?', 'يعني إيه فيض؟')}</${H2}>
          ${M("<math><mrow><msub><mrow><mi mathvariant=\"normal\">Φ</mi><mspace></mspace></mrow><mi>B</mi></msub><mo>=</mo><mo movablelimits=\"false\">∫</mo><mover><mi>B</mi><mo stretchy=\"false\" class=\"tml-vec chr-med wbk-med-vec\">→</mo></mover><mo>⋅</mo><mi>d</mi><mover><mi>A</mi><mo stretchy=\"false\" class=\"tml-vec chr-lrg wbk-lrg-vec\">→</mo></mover></mrow></math>", "<math><mrow><mn>1</mn><mtext> </mtext><mpadded lspace=\"0\"><mi>Wb</mi></mpadded><mo>=</mo><mn>1</mn><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">T</mi><mspace></mspace></mrow><mo>⋅</mo><msup><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow><mn>2</mn></msup></mrow></mrow></math>")}
          ${S('How much field passes through the loop. Its unit is the <b>weber</b> ‡.', 'هو قد إيه مجال بيعدّي من اللفة. ووحدته الـ <b>weber</b> ‡.')}
          ${S('Units check, as the lecture example uses: a flux divided by a time is a voltage.', 'راجع الوحدات زي مثال المحاضرة: فيض على زمن يدّي volt.')}
          ${M("<math><mrow><mn>1</mn><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">T</mi><mspace></mspace></mrow><mo>⋅</mo><msup><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow><mn>2</mn></msup><mi>/</mi><mrow><mi mathvariant=\"normal\">s</mi><mspace></mspace></mrow></mrow><mo>=</mo><mn>1</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">V</mi><mspace></mspace></mrow></mrow></math>")}
          ${S("The <b>minus sign</b> gives the direction (Lenz's law, soon). When a problem asks for the <b>magnitude</b>, drop it.", 'علامة <b>السالب</b> بتحدد الاتجاه (قانون لنز، جاي كمان شوية). ولو السؤال عايز <b>المقدار</b> بس، شيلها.')}
          <${Grow} />
          <${Box} kind="watch">${S('The slide and the book print a <b>closed</b> integral ∮. The surface of a loop is <b>open</b>, so it is ∫. Over a closed surface the magnetic flux is always zero ‡.', 'السلايد والكتاب كاتبين تكامل <b>مقفول</b> ∮. سطح اللفة <b>مفتوح</b>، فالصح ∫. الفيض المغناطيسي على سطح مقفول دايمًا صفر ‡.')}</${Box}>`),

        page(html`
          <${H2}>${t('Flux, not field', 'الفيض مش المجال')}</${H2}>
          <${Talk} who="dev">${X('Flux, field... it is one letter in my notes. Same thing?', 'فيض، مجال... عندي في الكشكول نفس الحاجة تقريبًا. مش كده؟')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('One word, one mark. The flux also contains the <b>area</b> and the <b>angle</b>.', 'كلمة بدرجة. الفيض جواه كمان <b>المساحة</b> و <b>الزاوية</b>.')}</${Talk}>
          <${Box} kind="watch">${S('"Proportional to the rate of change of the magnetic <b>field</b>" is <b>False</b>. A loop that <b>turns</b> in a constant field has an emf although the field never changes.', 'جملة "معدل تغيّر الـ magnetic <b>field</b>" تبقى <b>False</b>. لفة <b>بتلف</b> في مجال ثابت فيها emf مع إن المجال متغيّرش خالص.')}
            ${S('The slides and the book print <b>flux</b>, and the question bank counts "magnetic field" as a wrong choice. Some student copies mark the sentence True.', 'السلايدز والكتاب كاتبين <b>flux</b>، وبنك الأسئلة حاطط الاختيار ده غلط. وفيه نسخ طلبة معلّمة على الجملة True.')}</${Box}>
          <${Grow} />
          <${Hand} red=${true}>${t('Circle the last word of the sentence before you answer.', 'حط دايرة على آخر كلمة في الجملة قبل ما تجاوب.')}</${Hand}>`),

        two(t('Find the one word', 'دوّر على الكلمة'), mq('e-flux', /rate of change of the magnetic flux\./)),
        page(html`<${Box} kind="exam">${mq('e-field', /rate of change of the magnetic field\./)}</${Box}>`),
        page(html`
          <${H2}>${t('Four times faster', 'أسرع 4 مرات')}</${H2}>
          ${S('A coil of fixed area, with the field along its normal:', 'ملف مساحته ثابتة والمجال مع العمودي عليه:')}
          ${M("<math><mrow><mi>|</mi><mi>ε</mi><mi>|</mi><mo>=</mo><mi>N</mi><mi>A</mi><mspace width=\"0.1667em\"></mspace><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mi>d</mi><mi>B</mi></mrow><mrow><mi>d</mi><mi>t</mi></mrow></mfrac></mstyle></mrow></math>")}
          ${S('The emf is <b>directly proportional</b> to the rate. Rate × 4 means emf × 4: not 2, and not 16.', 'الـ emf <b>طردي</b> مع المعدل. المعدل في 4 يبقى الـ emf في 4: مش 2 ولا 16.')}
          <${Box} kind="exam">${mq('e-dbl', /is doubles/)}</${Box}>`),
        three(mq('e-prop', /proportional to:$/), mq('e-quad', /What happens to the induced emf/)),

        page(html`
          <${H1}>${t('Flux = B A cos θ', 'الفيض')}</${H1}>
          ${S('For a loop of area A in a <b>uniform</b> field:', 'للفة مساحتها A في مجال <b>منتظم</b>:')}
          ${M("<math><mrow><msub><mrow><mi mathvariant=\"normal\">Φ</mi><mspace></mspace></mrow><mi>B</mi></msub><mo>=</mo><mi>B</mi><mi>A</mi><mrow><mspace width=\"0.1667em\"></mspace><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi></mrow></math>")}
          <${Box} kind="watch">${S('θ is between B and the <b>normal</b> (the perpendicular) to the loop, <b>not</b> between B and its plane.', 'الزاوية θ بين المجال و <b>العمودي</b> على اللفة، <b>مش</b> بينه وبين سطحها.')}</${Box}>
          ${TB('1.2fr .8fr .8fr', A ? [['المجال بالنسبة للسطح', 'الزاوية', 'الفيض'], ['عمودي عليه', '0°', 'BA (أكبر حاجة)'], ['موازي ليه', '90°', 'صفر']] : [['Field and the plane', 'θ', 'Flux'], ['Perpendicular to it', '0°', 'BA, the largest'], ['Parallel to it', '90°', 'zero']])}
          <${Grow} />
          <${Hand}>${t('"Perpendicular to the plane" means θ = 0, so cos θ = 1.', html`لو قالك عمودي على السطح يبقى الزاوية صفر والـ cos بواحد.`)}</${Hand}>`, t('Flux and three ways', 'الفيض والتلات طرق')),

        page(html`<${Fig} name="ph-flux-angle" head=${t('Figure 8.2 from the side: turn the loop', 'شكل 8.2 من الجنب: لفّ اللفة')} />`),

        page(html`
          <${H2}>${t('Three ways to induce an emf', 'تلات طرق تولّد emf')}</${H2}>
          ${M("<math><mrow><mi>ε</mi><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mi>N</mi><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mi>d</mi><mrow><mi>d</mi><mi>t</mi></mrow></mfrac></mstyle><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>B</mi><mi>A</mi><mrow><mspace width=\"0.1667em\"></mspace><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>")}
          <${UL} items=${A ? ['<b>مقدار</b> المجال B يتغيّر مع الزمن.', '<b>المساحة</b> اللي جوه اللفة تتغيّر مع الزمن.', '<b>الزاوية θ</b> بين المجال والعمودي تتغيّر مع الزمن.'] : ['The magnitude of <b>B</b> can change with time.', 'The <b>area</b> enclosed by the loop can change with time.', 'The <b>angle θ</b> between B and the normal to the loop can change with time.']} />
          ${S('Any combination of these also works ‡.', 'وممكن أكتر من واحدة مع بعض ‡.')}
          ${TB('62px 1fr', [[t('Changes', 'اتغيّر'), t('Size of the emf', 'مقدار الـ emf')], ['B', "<math><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mi>N</mi><mi>A</mi><mrow><mspace width=\"0.1667em\"></mspace><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi><mspace width=\"0.1667em\"></mspace><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><mi>B</mi></mrow><mrow><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><mi>t</mi></mrow></mfrac></mstyle></math>"], [t('Area', 'المساحة'), "<math><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mi>N</mi><mi>B</mi><mrow><mspace width=\"0.1667em\"></mspace><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi><mspace width=\"0.1667em\"></mspace><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><mi>A</mi></mrow><mrow><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><mi>t</mi></mrow></mfrac></mstyle></math>"], [t('Angle', 'الزاوية'), "<math><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mi>N</mi><mi>B</mi><mi>A</mi><mspace width=\"0.1667em\"></mspace><mi>|</mi><mrow><mspace width=\"0.1667em\"></mspace><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><msub><mi>θ</mi><mi>f</mi></msub><mo>−</mo><mrow><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><msub><mi>θ</mi><mi>i</mi></msub><mi>|</mi></mrow><mrow><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><mi>t</mi></mrow></mfrac></mstyle></math>"]])}`),

        page(html`<${Fig} name="ph-three-ways" head=${t('B, area, angle... or nothing', 'المجال أو المساحة أو الزاوية... أو ولا حاجة')} />`),

        page(html`
          <${H2}>${t('What is changing here?', 'إيه اللي بيتغيّر هنا؟')}</${H2}>
          <${Pick} id="ways" opts=${EMF3} items=${WAYS} ask=${['Before any formula, ask: what changes?', 'قبل أي قانون اسأل نفسك: إيه اللي بيتغيّر؟']} />`),

        page(html`
          <${H2}>${t('Example 8.1: the square coil', 'مثال 8.1: الملف المربع')}</${H2}>
          ${S('200 turns, each a square of side 18 cm. A uniform field perpendicular to the plane changes linearly from 0 to 0.50 T in 0.80 s. Find the magnitude of the induced emf.', 'ملف <b>200</b> لفة، كل لفة مربع ضلعه <bdi dir="ltr">18 cm</bdi>. مجال عمودي على السطح زاد بانتظام من صفر لـ <bdi dir="ltr">0.50 T</bdi> في <bdi dir="ltr">0.80 s</bdi>. هات مقدار الـ emf.')}
          ${Sol(['Area of one turn:', 'مساحة اللفة:', "<math><mrow><mi>A</mi><mo>=</mo><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.18</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mn>2</mn></msup><mo>=</mo><mn>0.0324</mn><mtext> </mtext><msup><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow><mn>2</mn></msup></mrow></math>"], ['Flux: zero at the start (B = 0), and at 0.8 s:', 'الفيض في الأول صفر، وعند <bdi dir="ltr">0.8 s</bdi>:', "<math><mrow><msub><mrow><mi mathvariant=\"normal\">Φ</mi><mspace></mspace></mrow><mi>B</mi></msub><mo>=</mo><mn>0.50</mn><mo>×</mo><mn>0.0324</mn></mrow></math>", "<math><mrow><msub><mrow><mi mathvariant=\"normal\">Φ</mi><mspace></mspace></mrow><mi>B</mi></msub><mo>=</mo><mn>0.0162</mn><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">T</mi><mspace></mspace></mrow><mo>⋅</mo><msup><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow><mn>2</mn></msup></mrow></mrow></math>"], ["Faraday's law:", 'قانون فاراداي:', "<math><mrow><mi>ε</mi><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>200</mn><mo>×</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>0.0162</mn><mo>−</mo><mn>0</mn></mrow><mn>0.8</mn></mfrac></mstyle></mrow></math>", "<math><mrow><mi>ε</mi><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>4.05</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">V</mi><mspace></mspace></mrow></mrow></math>"])}
          <${Grow} />
          <${Hand}>${t('The slide rounds it: |ε| = 4.1 V', html`السلايد مقرّبها: <bdi dir="ltr">|ε| = 4.1 V</bdi>`)}</${Hand}>`, t('Problems', 'المسائل')),

        page(html`<${Fig} name="ph-flux-rate" head=${t('The same example as a graph', 'نفس المثال كرسمة')} />`),

        page(html`
          <${H2}>${t('Five steps for every problem', 'خمس خطوات لأي مسألة')}</${H2}>
          ${Sol(['Change cm², mT and ms to <b>m², T and s</b>.', 'حوّل الـ cm² والـ mT والـ ms إلى <b>m² و T و s</b>.'], ['Find the <b>area of one turn</b>.', 'هات <b>مساحة لفة واحدة</b>.'], ['See <b>what changes</b> (B, A or θ) and write the change of flux.', 'شوف <b>إيه اللي بيتغيّر</b> (المجال أو المساحة أو الزاوية) واكتب تغيّر الفيض.'], ['Multiply by <b>N</b> and divide by the <b>time</b>.', 'اضرب في <b>N</b> واقسم على <b>الزمن</b>.'], ['If the <b>current</b> is asked, divide the emf by R.', 'لو عايز <b>التيار</b>، اقسم الـ emf على R.'])}
          <${Box} kind="watch">${S('1 cm² is 10<sup>−4</sup> m², not 10<sup>−2</sup>. And a <b>diameter</b> must be halved before πr².', 'السنتي المربع بـ <bdi dir="ltr">10<sup>−4</sup> m²</bdi>، مش <bdi dir="ltr">10<sup>−2</sup></bdi>. ولو مدّيك <b>القطر</b> اقسمه على 2 قبل المساحة.')}</${Box}>
          <${Grow} />
          <${Hand}>${t('Keep this page open for Sheet 8.', 'سيب الصفحة دي مفتوحة وإنت بتحل شيت 8.')}</${Hand}>`),

        page(html`
          <${H2}>${t('The same example in an exam', 'نفس المثال في الامتحان')}</${H2}>
          <${Box} kind="exam" title=${t('Final, August 2022/2023', 'فاينال أغسطس 2022/2023')}>${S('A coil of <b>300</b> turns, each a square of side <b>12 cm</b>. The perpendicular field changes linearly from 0 to <b>0.6 T</b> in <b>0.9 s</b>. Find the magnitude of the induced emf.', 'ملف <b>300</b> لفة، كل لفة مربع ضلعه <bdi dir="ltr">12 cm</bdi>. المجال العمودي زاد من صفر لـ <bdi dir="ltr">0.6 T</bdi> في <bdi dir="ltr">0.9 s</bdi>. هات مقدار الـ emf.')}</${Box}>
          <${Reveal} id="e300" label=${t('I tried it. Show the solution', 'حاولت. ورّيني الحل')}>${Sol(['Area:', 'المساحة:', "<math><mrow><mi>A</mi><mo>=</mo><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.12</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mn>2</mn></msup><mo>=</mo><mn>0.0144</mn><mtext> </mtext><msup><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow><mn>2</mn></msup></mrow></math>"], ['Change of flux:', 'تغيّر الفيض:', "<math><mrow><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><msub><mrow><mi mathvariant=\"normal\">Φ</mi><mspace></mspace></mrow><mi>B</mi></msub><mo>=</mo><mn>0.0144</mn><mo>×</mo><mn>0.6</mn></mrow></math>", "<math><mrow><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><msub><mrow><mi mathvariant=\"normal\">Φ</mi><mspace></mspace></mrow><mi>B</mi></msub><mo>=</mo><mn>8.64</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>3</mn></mrow></msup><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">T</mi><mspace></mspace></mrow><mo>⋅</mo><msup><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow><mn>2</mn></msup></mrow></mrow></math>"], ["Faraday's law:", 'قانون فاراداي:', "<math><mrow><mi>|</mi><mi>ε</mi><mi>|</mi><mo>=</mo><mn>300</mn><mo>×</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>8.64</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>3</mn></mrow></msup></mrow><mn>0.9</mn></mfrac></mstyle></mrow></math>", "<math><mrow><mi>|</mi><mi>ε</mi><mi>|</mi><mo>=</mo><mn>2.88</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">V</mi><mspace></mspace></mrow></mrow></math>"])}</${Reveal}>`),

        page(html`
          <${H2}>${t('Sheet 8, Q1 and Q2', 'شيت 8: س1 و س2')}</${H2}>
          ${S('<b>Q1.</b> 50 turns, 5 cm × 10 cm, falls from B = 0 to B = 0.5 T in 0.25 s, field perpendicular to its plane. Average emf?', '<b>س1.</b> ملف 50 لفة <bdi dir="ltr">5 cm × 10 cm</bdi> وقع من مجال صفر لمجال <bdi dir="ltr">0.5 T</bdi> عمودي عليه في <bdi dir="ltr">0.25 s</bdi>. متوسط الـ emf؟')}
          ${M("<math><mrow><mi>A</mi><mo>=</mo><mn>0.05</mn><mo>×</mo><mn>0.10</mn><mo>=</mo><mn>0.005</mn><mtext> </mtext><msup><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow><mn>2</mn></msup></mrow></math>", "<math><mrow><mi>|</mi><mi>ε</mi><mi>|</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>50</mn><mo>×</mo><mn>0.005</mn><mo>×</mo><mn>0.5</mn></mrow><mn>0.25</mn></mfrac></mstyle></mrow></math>", "<math><mrow><mi>|</mi><mi>ε</mi><mi>|</mi><mo>=</mo><mn>0.5</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">V</mi><mspace></mspace></mrow><mo>=</mo><mn>500</mn><mtext> </mtext><mpadded lspace=\"0\"><mi>mV</mi></mpadded></mrow></math>")}
          ${S('<b>Q2.</b> One turn of 8 cm², perpendicular to a field that grows from 0.5 T to 2.5 T in 1 s. R = 2 Ω. Induced current?', '<b>س2.</b> لفة واحدة <bdi dir="ltr">8 cm²</bdi> عمودية على مجال زاد من <bdi dir="ltr">0.5 T</bdi> لـ <bdi dir="ltr">2.5 T</bdi> في ثانية، ومقاومتها <bdi dir="ltr">2 Ω</bdi>. التيار؟')}
          ${M("<math><mrow><mi>|</mi><mi>ε</mi><mi>|</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>8</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>4</mn></mrow></msup><mo>×</mo><mn>2</mn></mrow><mn>1</mn></mfrac></mstyle><mo>=</mo><mn>1.6</mn><mtext> </mtext><mpadded lspace=\"0\"><mi>mV</mi></mpadded></mrow></math>", "<math><mrow><mi>I</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>1.6</mn><mtext> </mtext><mpadded lspace=\"0\"><mi>mV</mi></mpadded></mrow><mrow><mn>2</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">Ω</mi><mspace></mspace></mrow></mrow></mfrac></mstyle><mo>=</mo><mn>0.8</mn><mtext> </mtext><mpadded lspace=\"0\"><mi>mA</mi></mpadded></mrow></math>")}
          <${Grow} />
          <${Hand} red=${true}>${t('In Q2, 1.6 is the emf. They ask for the current.', 'في س2 الرقم 1.6 هو الـ emf. المطلوب التيار.')}</${Hand}>`, t('Sheet 8', 'شيت 8')),
        three(mq('s-fall', /^A 50-turn rectangular/), mq('e-8cm', /single turn of crosss/)),
        page(html`
          <${H2}>${t('Sheet 8, Q3: flip it', 'شيت 8 س3: اقلبه')}</${H2}>
          <${Box} kind="exam" title=${docs}>${mq('s-flip', /^A 25-turn/)}</${Box}>
          <${Reveal} id="r-flip" label=${t('Show the steps', 'ورّيني الخطوات')}>          ${M("<math><mrow><mi>A</mi><mo>=</mo><mi>π</mi><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.5</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mn>2</mn></msup><mo>=</mo><mn>0.785</mn><mtext> </mtext><msup><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow><mn>2</mn></msup></mrow></math>", "<math><mrow><mrow><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><msup><mn>180</mn><mo>∘</mo></msup><mo>−</mo><mrow><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><msup><mn>0</mn><mo form=\"prefix\" stretchy=\"false\">∘</mo></msup><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>2</mn></mrow></math>", "<span class=\"mw\"><math><mrow><mi>|</mi><mi>ε</mi><mi>|</mi></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>2</mn><mi>N</mi><mi>B</mi><mi>A</mi></mrow><mrow><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><mi>t</mi></mrow></mfrac></mstyle></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>2</mn><mo>×</mo><mn>25</mn><mo>×</mo><mn>50</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>6</mn></mrow></msup><mo>×</mo><mn>0.785</mn></mrow><mn>0.2</mn></mfrac></mstyle></mrow></math></span>", "<math><mrow><mi>|</mi><mi>ε</mi><mi>|</mi><mo>=</mo><mn>9.82</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>3</mn></mrow></msup><mtext> </mtext><mrow><mi mathvariant=\"normal\">V</mi><mspace></mspace></mrow><mo>=</mo><mn>9.82</mn><mtext> </mtext><mpadded lspace=\"0\"><mi>mV</mi></mpadded></mrow></math>")}</${Reveal}>`),

        page(html`
          <${H2}>${t('Sheet 8, Q4: how fast?', 'شيت 8 س4: في قد إيه؟')}</${H2}>
          <${Box} kind="exam" title=${t('Also in the final, January 2025/2026', 'جت كمان في فاينال يناير 2025/2026')}>${S('A solenoid of 500 turns and diameter 10 cm has a field of 0.2 T. Within what time must the field be reduced to zero for an average emf of 10 kV?', 'ملف solenoid فيه 500 لفة وقطره <bdi dir="ltr">10 cm</bdi> ومجاله <bdi dir="ltr">0.2 T</bdi>. المجال لازم ينزل لصفر في قد إيه عشان متوسط الـ emf يبقى <bdi dir="ltr">10 kV</bdi>؟')}</${Box}>
          ${Sol(['Radius 0.05 m:', 'نص القطر <bdi dir="ltr">0.05 m</bdi>:', "<math><mrow><mi>A</mi><mo>=</mo><mi>π</mi><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.05</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mn>2</mn></msup><mo>=</mo><mn>7.85</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>3</mn></mrow></msup><mtext> </mtext><msup><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow><mn>2</mn></msup></mrow></math>"], ['Solve for the time:', 'خلّي الزمن لوحده:', "<math><mrow><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><mi>t</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mi>N</mi><mi>A</mi><mspace width=\"0.1667em\"></mspace><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><mi>B</mi></mrow><mrow><mi>|</mi><mi>ε</mi><mi>|</mi></mrow></mfrac></mstyle></mrow></math>", "<math><mrow><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><mi>t</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>500</mn><mo>×</mo><mn>7.85</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>3</mn></mrow></msup><mo>×</mo><mn>0.2</mn></mrow><msup><mn>10</mn><mn>4</mn></msup></mfrac></mstyle></mrow></math>"], ['Answer:', 'الناتج:', "<math><mrow><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><mi>t</mi><mo>=</mo><mn>7.85</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>5</mn></mrow></msup><mtext> </mtext><mrow><mi mathvariant=\"normal\">s</mi><mspace></mspace></mrow><mo>=</mo><mn>78.5</mn><mtext> </mtext><mpadded lspace=\"0\"><mi>μs</mi></mpadded></mrow></math>"])}`),

        page(html`
          <${H2}>${t('Sheet 8, Q5: B is a formula', 'شيت 8 س5: المجال معادلة')}</${H2}>
          ${S('30 turns, radius 4.0 cm. B = 0.01t + 0.04t² (T), perpendicular to the coil. Find the emf at t = 5.0 s.', 'ملف 30 لفة نص قطره <bdi dir="ltr">4.0 cm</bdi>. والمجال عمودي عليه: <span class="ltr">B = 0.01t + 0.04t² (T)</span>هات الـ emf عند <bdi dir="ltr">5.0 s</bdi>.')}
          ${Sol(['Area:', 'المساحة:', "<math><mrow><mi>A</mi><mo>=</mo><mi>π</mi><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.04</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mn>2</mn></msup><mo>=</mo><mn>5.03</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>3</mn></mrow></msup><mtext> </mtext><msup><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow><mn>2</mn></msup></mrow></math>"], ['Differentiate <b>first</b>, then put t = 5:', 'فاضِل <b>الأول</b>، وبعدها عوّض بالزمن:', "<span class=\"mw\"><math><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mi>d</mi><mi>B</mi></mrow><mrow><mi>d</mi><mi>t</mi></mrow></mfrac></mstyle></math> <math><mrow><mrow></mrow><mo>=</mo><mn>0.01</mn><mo>+</mo><mn>0.08</mn><mi>t</mi></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>0.41</mn><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">T</mi><mspace></mspace></mrow><mi>/</mi><mrow><mi mathvariant=\"normal\">s</mi><mspace></mspace></mrow></mrow></mrow></math></span>"], ["Faraday's law:", 'قانون فاراداي:', "<math><mrow><mi>|</mi><mi>ε</mi><mi>|</mi><mo>=</mo><mn>30</mn><mo>×</mo><mn>5.03</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>3</mn></mrow></msup><mo>×</mo><mn>0.41</mn></mrow></math>", "<math><mrow><mi>|</mi><mi>ε</mi><mi>|</mi><mo>=</mo><mn>0.0618</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">V</mi><mspace></mspace></mrow><mo>=</mo><mn>61.8</mn><mtext> </mtext><mpadded lspace=\"0\"><mi>mV</mi></mpadded></mrow></math>"])}
          <${Grow} />
          <${Box} kind="watch">${S("The sheet's solution prints dB/dt = <b>410</b>. The right rate is <b>0.41</b> T/s; its final answer, 61.8 mV, is right ‡. The 1.0 Ω is not needed.", 'الحل المطبوع كاتب المعدل <b>410</b>. الصح <bdi dir="ltr"><b>0.41</b> T/s</bdi>، والناتج النهائي <bdi dir="ltr">61.8 mV</bdi> صح ‡. والمقاومة <bdi dir="ltr">1.0 Ω</bdi> مش محتاجينها.')}</${Box}>`),
        three(mq('s-bt', /^A 30-turn/)),

        page(html`
          <${H2}>${t('Sheet 8, Q6: the length of the wire', 'شيت 8 س6: طول السلك')}</${H2}>
          ${S('Also in the final, January 2022/2023. A square coil of 50 turns; its <b>normal</b> makes 30° with B. The field goes from 200 µT to 600 µT in 0.4 s and |ε| = 80 mV. Total length of the wire?', 'جت كمان في فاينال يناير 2022/2023. ملف مربع 50 لفة، و<b>العمودي</b> عليه بيعمل 30 درجة مع المجال. المجال زاد من <bdi dir="ltr">200 µT</bdi> لـ <bdi dir="ltr">600 µT</bdi> في <bdi dir="ltr">0.4 s</bdi>، والـ emf <bdi dir="ltr">80 mV</bdi>. طول السلك كله كام؟')}
          ${Sol(['Side ℓ, so the area is ℓ²:', 'الضلع ℓ، فالمساحة مربعه:', "<math><mrow><mi>|</mi><mi>ε</mi><mi>|</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mi>N</mi><msup><mi>ℓ</mi><mn>2</mn></msup><mspace width=\"0.1667em\"></mspace><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><mi>B</mi><mrow><mspace width=\"0.1667em\"></mspace><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>θ</mi></mrow><mrow><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><mi>t</mi></mrow></mfrac></mstyle></mrow></math>"], ['Solve for the area:', 'هات المساحة:', "<span class=\"mw\"><math><msup><mi>ℓ</mi><mn>2</mn></msup></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>80</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>3</mn></mrow></msup><mo>×</mo><mn>0.4</mn></mrow><mrow><mn>50</mn><mo>×</mo><mn>400</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>6</mn></mrow></msup><mrow><mspace width=\"0.1667em\"></mspace><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><msup><mn>30</mn><mo>∘</mo></msup></mrow></mfrac></mstyle></mrow></math></span>", "<math><mrow><msup><mi>ℓ</mi><mn>2</mn></msup><mo>=</mo><mn>1.85</mn><mtext> </mtext><msup><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow><mn>2</mn></msup><mo separator=\"true\">,</mo><mtext> </mtext><mtext> </mtext><mi>ℓ</mi><mo>=</mo><mn>1.36</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow></mrow></math>"], ['4 sides in each of the 50 turns:', 'أربع أضلاع في كل لفة من الـ 50:', "<math><mrow><mn>4</mn><mi>ℓ</mi><mi>N</mi><mo>=</mo><mn>4</mn><mo>×</mo><mn>1.36</mn><mo>×</mo><mn>50</mn><mo>=</mo><mn>272</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow></mrow></math>"])}
          <${Grow} />
          <${Hand}>${t('30° is already with the normal: use cos 30°.', html`الزاوية مع العمودي أصلًا: استخدم <bdi dir="ltr">cos 30°</bdi> على طول.`)}</${Hand}>`),

        page(html`
          <${H2}>${t('Book Q4: the electromagnet', 'الكتاب س4: المغناطيس الكهربي')}</${H2}>
          <${Box} kind="exam" title=${docs}>${mq('b-mag', /strong electromagnet/)}</${Box}>
          <${Reveal} id="r-mag" label=${t('Show the steps', 'ورّيني الخطوات')}>${M("<span class=\"mw\"><math><mrow><mi>|</mi><mi>ε</mi><mi>|</mi></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>200</mn><mo>×</mo><mn>0.2</mn><mo>×</mo><mn>1.6</mn></mrow><mn>0.02</mn></mfrac></mstyle></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>3200</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">V</mi><mspace></mspace></mrow></mrow></math></span>", "<math><mrow><mi>I</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mn>3200</mn><mn>20</mn></mfrac></mstyle><mo>=</mo><mn>160</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">A</mi><mspace></mspace></mrow></mrow></math>")}</${Reveal}>`),
        page(html`
          <${H1}>${t("Lenz's law", 'قانون لنز')}</${H1}>
          <${Def}>${X('The <b>induced current</b> in a loop is in the direction that creates a magnetic field that <b>opposes the change in magnetic flux</b> through the area enclosed by the loop.', 'التيار المستحث بيمشي في الاتجاه اللي يعمل مجال <b>يعارض التغيّر في الفيض</b> خلال مساحة اللفة.<span class="ltr">"in the direction that creates a magnetic field that opposes the change in magnetic flux through the area enclosed by the loop"</span>')}</${Def}>
          <${UL} items=${A ? ['علامة <b>السالب</b> في قانون فاراداي جاية منه: إشارة الـ emf عكس إشارة تغيّر الفيض.', 'التيار المستحث بيحاول <b>يمنع الفيض الأصلي من التغيّر</b>.', 'القانون نتيجة لقانون <b>حفظ الطاقة</b>.'] : ["The <b>negative sign</b> in Faraday's law is its consequence: the induced emf and the change in flux have opposite algebraic signs.", 'The induced current <b>tends to keep the original flux from changing</b>.', 'It is a consequence of the <b>law of conservation of energy</b>.']} />
          <${Grow} />
          <${Hand}>${t('It opposes the CHANGE, not the flux. Learn it word for word.', 'بيعارض التغيّر، مش الفيض. واحفظ النص بالحرف.')}</${Hand}>`, t("Lenz's law", 'قانون لنز')),

        three(mq('e-lenz', /^Lenz's law states/), mq('e-this', /This is:$/)),

        page(html`
          <${Interview} title=${t('Meet the Induced Current', 'حوار مع التيار المستحث')} sub=${t("Our interview. The facts are the lecture's.", 'الحوار من عندنا، والمعلومات من المحاضرة.')} lines=${A ? [
            ['إحنا', 'سمعنا إنك بتعارض كل حاجة.'], ['هو', 'إشاعة. أنا بعارض <b>التغيّر</b> بس، مش الفيض نفسه.'],
            ['إحنا', 'يعني لو الفيض بيزيد؟'], ['هو', 'بعمل مجال <b>عكس</b> الأصلي.'],
            ['إحنا', 'ولو بيقل؟'], ['هو', 'بعمل مجال في <b>نفس</b> اتجاه الأصلي، عشان أعوّض اللي راح.'],
            ['إحنا', 'ولو ثابت؟'], ['هو', 'مبكونش موجود أصلًا.'], ['إحنا', 'وليه متساعدش التغيّر؟'], ['هو', 'كانت الطاقة هتيجي من ولا حاجة. قانون <b>حفظ الطاقة</b> ميسمحش.']
          ] : [
            ['Us', 'We hear you are against everything.'], ['Him', 'A rumour. I oppose the <b>change</b>, not the flux itself.'],
            ['Us', 'So when the flux is growing?'], ['Him', 'I make a field <b>opposite</b> to the original one.'],
            ['Us', 'And when it is shrinking?'], ['Him', 'A field in the <b>same</b> direction, to replace what is lost.'],
            ['Us', 'And when it is constant?'], ['Him', 'Then I do not exist.'], ['Us', 'Why not help the change for once?'], ['Him', 'Energy would come from nothing. <b>Conservation of energy</b> does not allow it.']
          ]} />`),

        page(html`
          <${H2}>${t('Which way? Four questions ‡', 'في أنهي اتجاه؟ أربع أسئلة ‡')}</${H2}>
          ${Sol(['Which way does the <b>original</b> field pass through the loop?', 'المجال <b>الأصلي</b> معدّي من اللفة في أنهي اتجاه؟'], ['Is the flux <b>increasing or decreasing</b>?', 'الفيض <b>بيزيد ولا بيقل</b>؟'], ['Choose the <b>induced</b> field against that change.', 'اختار المجال <b>المستحث</b> ضد التغيّر ده.'], ['Right hand: <b>thumb</b> along the induced field, the <b>fingers</b> curl along the current.', 'إيدك اليمين: <b>الإبهام</b> مع المجال المستحث، و<b>الصوابع</b> بتلف مع التيار.'])}
          ${TB('1.3fr .8fr 1.35fr', A ? [['المجال والفيض', 'المستحث', 'التيار'], ['داخل، بيزيد', 'خارج', 'عكس عقارب الساعة'], ['داخل، بيقل', 'داخل', 'مع عقارب الساعة'], ['خارج، بيزيد', 'داخل', 'مع عقارب الساعة'], ['خارج، بيقل', 'خارج', 'عكس عقارب الساعة']] : [['Field, flux', 'Induced', 'Current'], ['into, increasing', 'out', 'counterclockwise'], ['into, decreasing', 'into', 'clockwise'], ['out, increasing', 'into', 'clockwise'], ['out, decreasing', 'out', 'counterclockwise']])}`),

        page(html`<${Fig} name="ph-lenz" head=${t('The four cases', 'الأربع حالات')} />`),

        page(html`
          <${H2}>${t('Be the loop', 'خليك إنت اللفة')}</${H2}>
          <${Pick} id="lz" opts=${DIRS} items=${LENZ} ask=${['The loop lies in the page. Which way is your current?', 'اللفة في مستوى الصفحة. تيارك هيمشي إزاي؟']} />`),


        page(html`
          <${H1}>${t('Motional emf', 'الـ emf الحركية')}</${H1}>
          ${S('This part is in the <b>book</b> only. A straight conductor of length l moves with <b>constant velocity</b> v, perpendicular to a uniform field, pushed by an external agent.', 'الجزء ده في <b>الكتاب</b> بس. موصل مستقيم طوله l ماشي بـ <b>سرعة ثابتة</b> v عمودي على مجال منتظم، وفيه حد بيزقه من بره.')}
          <${Talk} who="elec">${X('The rod moves right, and something pushes me <b>down</b> along it!', 'القضيب ماشي يمين، وفيه حاجة بتزقني <b>لتحت</b> جواه!')}</${Talk}>
          ${M("<math><mrow><msub><mover><mi>F</mi><mo stretchy=\"false\" class=\"tml-vec chr-lrg wbk-lrg-vec\">→</mo></mover><mi>B</mi></msub><mo>=</mo><mi>q</mi><mspace width=\"0.1667em\"></mspace><mover><mi>v</mi><mo stretchy=\"false\" class=\"tml-vec chr-sml wbk-sml-vec\">→</mo></mover><mo>×</mo><mover><mi>B</mi><mo stretchy=\"false\" class=\"tml-vec chr-med wbk-med-vec\">→</mo></mover></mrow></math>")}
          ${S('The electrons move to the <b>lower</b> end and leave a net <b>positive</b> charge at the <b>upper</b> end. This charge separation makes an <b>electric field E</b> inside the conductor.', 'الـ electrons بتروح <b>تحت</b> وبتسيب شحنة <b>موجبة فوق</b>. وفصل الشحنات ده بيعمل <b>مجال كهربي E</b> جوه الموصل.')}
          <${Grow} />
          <${Hand}>${t('v right, B into the page: + goes up, − goes down.', 'السرعة يمين والمجال داخل الصفحة: الموجب فوق والسالب تحت.')}</${Hand}>`, t('Motional emf', 'الـ emf الحركية')),

        page(html`<${Fig} name="ph-motional-rod" head=${t('Figure 8.3, step by step', 'شكل 8.3 خطوة خطوة')} />`),

        page(html`
          <${H2}>${t('How many volts?', 'كام volt؟')}</${H2}>
          ${Sol(['Charge collects until the two forces balance:', 'الشحنات بتتجمع لحد ما القوتين يتساووا:', "<math><mrow><mi>q</mi><mi>E</mi><mo>=</mo><mi>q</mi><mi>v</mi><mi>B</mi><mtext> </mtext><mo stretchy=\"false\">⇒</mo><mtext> </mtext><mi>E</mi><mo>=</mo><mi>v</mi><mi>B</mi></mrow></math>"], ['Field times length:', 'المجال في الطول:', "<math><mrow><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><mi>V</mi><mo>=</mo><mi>E</mi><mi>ℓ</mi><mo>=</mo><mi>B</mi><mi>ℓ</mi><mi>v</mi></mrow></math>"])}
          ${S('The <b>upper</b> end is at the higher potential. It lasts as long as the conductor keeps moving through the field. Reverse the motion and the <b>polarity is reversed</b>.', 'الطرف اللي <b>فوق</b> جهده أعلى. وده مستمر طول ما الموصل بيتحرك في المجال. اعكس الحركة <b>القطبية تتعكس</b>.')}
          <${Box} kind="exam" title=${prac}>${xq('x-rod', /^A rod 0\.5 m/)}</${Box}>`),
        page(html`
          <${H2}>${t("The same answer from Faraday's law", 'نفس الناتج من قانون فاراداي')}</${H2}>
          ${S('A bar slides on two rails joined by a resistor R. If x is the position of the bar, the enclosed area is lx.', 'قضيب بيتزحلق على سكتين بينهم مقاومة R. لو مكان القضيب x، المساحة المقفولة <bdi dir="ltr">l x</bdi>.')}
          ${M("<math><mrow><msub><mrow><mi mathvariant=\"normal\">Φ</mi><mspace></mspace></mrow><mi>B</mi></msub><mo>=</mo><mi>B</mi><mi>ℓ</mi><mi>x</mi></mrow></math>", "<math><mrow><mi>ε</mi><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mi>d</mi><mrow><mi>d</mi><mi>t</mi></mrow></mfrac></mstyle><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>B</mi><mi>ℓ</mi><mi>x</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mi>B</mi><mi>ℓ</mi><mi>v</mi></mrow></math>", "<math><mrow><mi>I</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mi>|</mi><mi>ε</mi><mi>|</mi></mrow><mi>R</mi></mfrac></mstyle><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mi>B</mi><mi>ℓ</mi><mi>v</mi></mrow><mi>R</mi></mfrac></mstyle></mrow></math>")}
          ${S('Here dx/dt = v. The bar now carries a current in a field, so a force <b>F = BIl</b> acts on it <b>against</b> its motion. For a constant speed the applied force must equal it, and its power Fv all goes to the resistor as I²R ‡.', 'معدل تغيّر x هو السرعة. والقضيب دلوقتي فيه تيار جوه مجال، فعليه قوة <bdi dir="ltr"><b>F = BIl</b></bdi> <b>عكس</b> حركته. عشان السرعة تثبت لازم قوة الشد تساويها، وقدرتها كلها رايحة للمقاومة ‡.')}
          <${Grow} />
          <${Box} kind="watch">${S('The book prints the area as "=x". It is <b>lx</b> ‡.', 'الكتاب كاتب المساحة <bdi dir="ltr">"=x"</bdi>. الصح <bdi dir="ltr"><b>lx</b></bdi> ‡.')}</${Box}>`),

        page(html`<${Fig} name="ph-sliding-bar" head=${t('Pull the bar', 'شدّ القضيب')} />`),

        page(html`
          <${H2}>${t('Book Q9: how fast?', 'الكتاب س9: بسرعة كام؟')}</${H2}>
          <${Box} kind="exam" title=${docs}>${mq('b-speed', /arrangement shown/)}</${Box}>
          <${Reveal} id="r-speed" label=${t('Show the steps', 'ورّيني الخطوات')}>${M("<math><mrow><mi>I</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mi>B</mi><mi>ℓ</mi><mi>v</mi></mrow><mi>R</mi></mfrac></mstyle><mtext> </mtext><mo stretchy=\"false\">⇒</mo><mtext> </mtext><mi>v</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mi>I</mi><mi>R</mi></mrow><mrow><mi>B</mi><mi>ℓ</mi></mrow></mfrac></mstyle></mrow></math>", "<math><mrow><mi>v</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>0.5</mn><mo>×</mo><mn>6</mn></mrow><mrow><mn>2.5</mn><mo>×</mo><mn>1.2</mn></mrow></mfrac></mstyle><mo>=</mo><mn>1.00</mn><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow><mi>/</mi><mrow><mi mathvariant=\"normal\">s</mi><mspace></mspace></mrow></mrow></mrow></math>")}</${Reveal}>`),

        page(html`
          <${H2}>${t('Book Q10: force and power', 'الكتاب س10: قوة وقدرة')}</${H2}>
          ${S('A constant force of 1.0 N moves the bar at 2.00 m/s; B is into the page, R = 8 Ω, no friction. Find the current and the rate at which energy is delivered to R.', 'قوة ثابتة <bdi dir="ltr">1.0 N</bdi> بتحرّك القضيب بسرعة <bdi dir="ltr">2.00 m/s</bdi>، والمجال داخل الصفحة، والمقاومة <bdi dir="ltr">8 Ω</bdi> ومفيش احتكاك. هات التيار ومعدل الطاقة للمقاومة.')}
          ${Sol(['Constant speed: all the power of the force goes to R.', 'السرعة ثابتة: كل قدرة القوة رايحة للمقاومة.', "<math><mrow><mi>P</mi><mo>=</mo><mi>F</mi><mi>v</mi><mo>=</mo><mn>1.0</mn><mo>×</mo><mn>2.00</mn><mo>=</mo><mn>2.00</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">W</mi><mspace></mspace></mrow></mrow></math>"], ['Current from the power:', 'التيار من القدرة:', "<math><mrow><mi>I</mi><mo>=</mo><msqrt><mrow><mi>P</mi><mi>/</mi><mi>R</mi></mrow></msqrt><mo>=</mo><msqrt><mrow><mn>2</mn><mi>/</mi><mn>8</mn></mrow></msqrt><mo>=</mo><mn>0.500</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">A</mi><mspace></mspace></mrow></mrow></math>"])}
          <${Box} kind="relax">${S("The book's Sheet 8 has 11 problems. Six of them are Sheet 8. The other five (Q4, 8, 9, 10, 11) have no solution in the course files, so these solutions are ours.", 'شيت الكتاب فيه 11 مسألة، ستة منهم هما شيت 8. والخمسة الباقيين (4 و 8 و 9 و 10 و 11) ملهمش حل في ملفات المادة، فالحل من عندنا.')}</${Box}>
          <${Grow} />
          <${Hand}>${t('Q10 gives no B and no l. You do not need them.', 'س10 مفيهاش مجال ولا طول. ومش محتاجهم.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Book Q11: how hard do you pull?', 'الكتاب س11: تشد بقوة كام؟')}</${H2}>
          ${S('R = 6.00 Ω, B = 2.50 T into the paper, l = 1.20 m, no friction. (a) The force for a constant 2.00 m/s to the right? (b) The rate of energy delivered to R?', 'المعطيات <bdi dir="ltr">R = 6.00 Ω, B = 2.50 T, l = 1.20 m</bdi> ومفيش احتكاك. (أ) القوة لسرعة ثابتة <bdi dir="ltr">2.00 m/s</bdi>؟ (ب) معدل الطاقة للمقاومة؟')}
          ${Sol(['Motional emf:', 'الـ emf الحركية:', "<math><mrow><mi>|</mi><mi>ε</mi><mi>|</mi><mo>=</mo><mn>2.5</mn><mo>×</mo><mn>1.2</mn><mo>×</mo><mn>2</mn><mo>=</mo><mn>6</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">V</mi><mspace></mspace></mrow></mrow></math>"], ['Current:', 'التيار:', "<math><mrow><mi>I</mi><mo>=</mo><mn>6</mn><mi>/</mi><mn>6</mn><mo>=</mo><mn>1</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">A</mi><mspace></mspace></mrow></mrow></math>"], ['(a) Equal to the magnetic force:', 'المطلوب الأول: تساوي القوة المغناطيسية:', "<math><mrow><mi>F</mi><mo>=</mo><mi>B</mi><mi>I</mi><mi>ℓ</mi><mo>=</mo><mn>2.5</mn><mo>×</mo><mn>1</mn><mo>×</mo><mn>1.2</mn><mo>=</mo><mn>3.00</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">N</mi><mspace></mspace></mrow></mrow></math>"], ['(b) Power:', 'المطلوب التاني: القدرة:', "<math><mrow><mi>P</mi><mo>=</mo><msup><mi>I</mi><mn class=\"tml-med-pad\">2</mn></msup><mi>R</mi><mo>=</mo><msup><mn>1</mn><mn>2</mn></msup><mo>×</mo><mn>6</mn><mo>=</mo><mn>6.00</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">W</mi><mspace></mspace></mrow></mrow></math>"])}
          <${Grow} />
          <${Hand}>${t('Check: Fv = 3 × 2 = 6 W', html`للتأكد: <bdi dir="ltr">Fv = 3 × 2 = 6 W</bdi>`)}</${Hand}>`),

        page(html`
          <${H2}>${t('Book Q8: the car antenna', 'الكتاب س8: إريال العربية')}</${H2}>
          ${S("Vertical antenna, 1.20 m, at 65.0 km/h. The Earth's field is 50.0 µT, toward the north and 65.0° below the horizontal. Which way must the car move so that the top is positive, with the maximum emf? How much is it?", 'إريال رأسي <bdi dir="ltr">1.20 m</bdi> وسرعة العربية <bdi dir="ltr">65.0 km/h</bdi>. مجال الأرض <bdi dir="ltr">50.0 µT</bdi> ناحية الشمال ومايل 65 درجة تحت الأفقي. العربية تمشي فين عشان الطرف اللي فوق يبقى موجب والـ emf أكبر حاجة؟ وقيمتها كام؟')}
          <${Svg} h=${104} label="Looking north: the horizontal field goes into the page, the antenna is vertical with its top positive, and the car moves to the right, east">
            ${Xs([24, 60, 96, 200, 236, 272, 308], [20, 52, 84])}<rect x="141" y="8" width="16" height="84" rx="4" fill="var(--paper)" stroke="var(--ink)" strokeWidth="2" />${tx(149, 26, '+', 'm r')}${tx(149, 86, '−', 'm k')}
            <path d="M162 52H212M203 46l9 6l-9 6" fill="none" stroke="var(--hf-red)" strokeWidth="3" strokeLinecap="round" /><rect x="216" y="36" width="82" height="30" fill="var(--paper)" />${tx(220, 57, 'v: east', 'r')}</${Svg}>
          ${S('Stand looking <b>north</b>: the horizontal part of B goes <b>into the page</b>. It is Figure 8.3 again, so the car must move <b>east</b>.', 'اقف وبص ناحية <b>الشمال</b>: الجزء الأفقي من المجال <b>داخل الصفحة</b>. يعني شكل 8.3 تاني، فالعربية لازم تمشي <b>شرق</b>.')}`),

        page(html`
          <${H2}>${t('Book Q8: the number', 'الكتاب س8: الرقم')}</${H2}>
          ${S('Only the <b>horizontal</b> part of B is perpendicular to the antenna.', 'الجزء <b>الأفقي</b> بس من المجال هو اللي عمودي على الإريال.')}
          ${Sol(['Speed in m/s:', 'السرعة بالمتر على ثانية:', "<math><mrow><mi>v</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mn>65</mn><mn>3.6</mn></mfrac></mstyle><mo>=</mo><mn>18.06</mn><mtext> </mtext><mrow><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow><mi>/</mi><mrow><mi mathvariant=\"normal\">s</mi><mspace></mspace></mrow></mrow></mrow></math>"], ['Horizontal field:', 'المجال الأفقي:', "<math><mrow><msub><mi>B</mi><mi>h</mi></msub><mo>=</mo><mn>50</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>6</mn></mrow></msup><mrow><mspace width=\"0.1667em\"></mspace><mi>cos</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><msup><mn>65</mn><mo>∘</mo></msup></mrow></math>", "<math><mrow><msub><mi>B</mi><mi>h</mi></msub><mo>=</mo><mn>2.11</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>5</mn></mrow></msup><mtext> </mtext><mrow><mi mathvariant=\"normal\">T</mi><mspace></mspace></mrow></mrow></math>"], ['Motional emf:', 'الـ emf الحركية:', "<math><mrow><mi>ε</mi><mo>=</mo><mn>2.11</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>5</mn></mrow></msup><mo>×</mo><mn>1.2</mn><mo>×</mo><mn>18.06</mn></mrow></math>", "<math><mrow><mi>ε</mi><mo>=</mo><mn>4.58</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>4</mn></mrow></msup><mtext> </mtext><mrow><mi mathvariant=\"normal\">V</mi><mspace></mspace></mrow><mo>=</mo><mn>0.458</mn><mtext> </mtext><mpadded lspace=\"0\"><mi>mV</mi></mpadded></mrow></math>"])}
          <${Grow} />
          <${Box} kind="watch">${S('km/h to m/s: divide by <b>3.6</b>. And 65° is measured from the <b>horizontal</b>, so the horizontal part takes the cosine.', 'من <bdi dir="ltr">km/h</bdi> لـ <bdi dir="ltr">m/s</bdi> اقسم على <b>3.6</b>. والزاوية متقاسة من <b>الأفقي</b>، فالجزء الأفقي بياخد الـ cos.')}</${Box}>`),

        page(html`
          <${H1}>${t('Inductance', 'الـ Inductance')}</${H1}>
          <${Def}>${X('<b>Inductance</b> is the electrical property that <b>opposes any change in the magnitude of current</b> in a circuit. Symbol: <b>L</b>.', 'الـ <b>inductance</b> خاصية كهربية <b>بتعارض أي تغيّر في مقدار التيار</b> في الدايرة، ورمزها L.<span class="ltr">"opposes any change in the magnitude of current in a circuit"</span>')}</${Def}>
          ${S('Devices that provide it are <b>inductors</b>, also known as <b>chokes, reactors, and coils</b>.', 'الأجهزة اللي بتعملها اسمها <b>inductors</b>، وليها أسماء تانية:<span class="ltr">chokes, reactors, and coils</span>')}
          ${S('A time-varying current produces an induced emf opposing the emf that initially set up that current. That is the basis of the inductor, and <b>energy is stored in its magnetic field</b>.', 'التيار المتغيّر بيولّد emf بتعارض الـ emf اللي شغّلته من الأول. ده أساس الـ inductor، و <b>الطاقة بتتخزن في مجاله المغناطيسي</b>.')}
          <${Grow} />
          ${TB('1fr 1.1fr', A ? [['السبب', 'نقول'], ['بطارية أو مصدر', '"emf" و "current"'], ['مجال مغناطيسي متغيّر', '"induced emf" و "induced current"']] : [['Caused by', 'Say'], ['a battery or other source', '"emf" and "current"'], ['a changing magnetic field', '"induced emf" and "induced current"']])}`, t('Inductance', 'الـ Inductance')),

        page(html`
          <${H2}>${t('You close the switch', 'قفلت المفتاح')}</${H2}>
          ${Sol(['The current does <b>not immediately</b> reach its maximum value.', 'التيار <b>مش</b> بيوصل لأقصى قيمة على طول.'], ["Faraday's law can be used to describe the effect.", 'قانون فاراداي هو اللي بيفسّر ده.'], ['As the current increases, the flux through the loop due to it increases too.', 'التيار بيزيد، فالفيض بتاعه بيزيد معاه.'], ['This increasing flux creates an <b>induced emf</b>.', 'الفيض اللي بيزيد بيولّد <b>induced emf</b>.'], ['It would cause a current whose field opposes the change in the original field.', 'الـ emf دي عايزة تمشّي تيار مجاله يعارض التغيّر في المجال الأصلي.'], ['So it is <b>opposite</b> to the emf of the battery, and the current increases <b>gradually</b> to its final value.', 'يعني اتجاهها <b>عكس</b> البطارية، والتيار بيزيد <b>واحدة واحدة</b> لحد قيمته النهائية.'])}
          <${Grow} />
          <${Def}>${X('This effect is called <b>self-inductance</b>.', 'الظاهرة دي اسمها <b>self-inductance</b>.')}</${Def}>`),

        page(html`<${Fig} name="ph-self-induction" head=${t('Watch the current grow', 'اتفرج على التيار وهو بيزيد')} />`),
        page(html`
          <${H2}>${t('The self-induced emf', 'الـ self-induced emf')}</${H2}>
          ${S('The changing flux and the emf arise from the circuit <b>itself</b>. The emf is always proportional to the <b>time rate of change of the current</b>:', 'الفيض المتغيّر والـ emf جايين من الدايرة <b>نفسها</b>. والـ emf دايمًا طردي مع <b>معدل تغيّر التيار</b>:')}
          ${M("<math><mrow><msub><mi>ε</mi><mi>L</mi></msub><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mi>L</mi><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mi>d</mi><mi>I</mi></mrow><mrow><mi>d</mi><mi>t</mi></mrow></mfrac></mstyle></mrow></math>", "<math><mrow><msub><mi>V</mi><mi>L</mi></msub><mo>=</mo><mi>L</mi><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><mi>I</mi></mrow><mrow><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><mi>t</mi></mrow></mfrac></mstyle></mrow></math>")}
          ${S('L is the constant of proportionality, the <b>inductance of the coil</b>. It depends on the <b>geometry</b> of the coil and other physical characteristics. The second line is the voltage drop across the inductor.', 'الـ L هي ثابت التناسب، يعني <b>inductance الملف</b>. وبتعتمد على <b>شكل وأبعاد</b> الملف وخواصه. والسطر التاني هو الجهد على الـ inductor.')}
          <${Box} kind="watch">${S('A <b>steady</b> current gives <b>zero</b> induced emf, however large it is.', 'التيار <b>الثابت</b> بيدّي emf <b>صفر</b>، مهما كان كبير.')}
            ${S('The book writes "the emf is proportional to the flux". It should say the <b>rate of change</b> of the flux ‡.', 'الكتاب كاتب إن الـ emf متناسبة مع الفيض. الصح مع <b>معدل تغيّر</b> الفيض ‡.')}</${Box}>`),

        page(html`
          <${Box} kind="exam" title=${docs}>
            <${Svg} h=${54} label="An inductor on a wire; the arrow of its induced emf points to the right">${html`<path d="M20 40H134M194 40H308" className="hf-phy9-w" />`}<path d="M134 40a7.5 10 0 0 1 15 0a7.5 10 0 0 1 15 0a7.5 10 0 0 1 15 0a7.5 10 0 0 1 15 0" className="hf-phy9-z" />${tx(132, 19, 'ε', 'k')}${Arw(164, 14, 'r')}</${Svg}>
            ${mq('d-ind', /diagram shows an inductor/)}</${Box}>`),

        page(html`
          <${H2}>${t('L from the flux', 'الـ L من الفيض')}</${H2}>
          ${S('A closely spaced coil of N turns carrying current I:', 'ملف لفاته قريبة من بعض، عددها N وتياره I:')}
          ${M("<math><mrow><mi>L</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mi>N</mi><msub><mrow><mi mathvariant=\"normal\">Φ</mi><mspace></mspace></mrow><mi>B</mi></msub></mrow><mi>I</mi></mfrac></mstyle><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><msub><mi>ε</mi><mi>L</mi></msub><mrow><mi>d</mi><mi>I</mi><mi>/</mi><mi>d</mi><mi>t</mi></mrow></mfrac></mstyle></mrow></math>")}
          ${S('Inductance is a measure of the <b>opposition to a change in current</b>. The SI unit is the <b>henry (H)</b>, named for Joseph Henry:', 'الـ inductance مقياس لـ <b>معارضة تغيّر التيار</b>. ووحدتها الـ <b>henry</b>، على اسم Joseph Henry:')}
          ${M("<math><mrow><mn>1</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">H</mi><mspace></mspace></mrow><mo>=</mo><mn>1</mn><mtext> </mtext><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mrow><mi mathvariant=\"normal\">V</mi><mspace></mspace></mrow><mo>⋅</mo><mrow><mi mathvariant=\"normal\">s</mi><mspace></mspace></mrow></mrow><mrow><mi mathvariant=\"normal\">A</mi><mspace></mspace></mrow></mfrac></mstyle></mrow></math>")}
          <${Svg} h=${34} label="Symbol of an inductor: a small row of coil loops on a wire">${Wire('M90 20H238')}${Ind(164, 20)}</${Svg}>
          <${Hand}>${t('The symbol: a small row of coil loops on a wire.', 'الرمز: صف لفات صغيرة على السلك.')}</${Hand}>
          <${Grow} />
          <${Box} kind="watch">${S('Φ here is the flux of <b>one</b> turn, BA. Do not multiply by N twice ‡.', 'الفيض هنا بتاع <b>لفة واحدة</b>. متضربش في N مرتين ‡.')}</${Box}>`),

        page(html`
          <${H2}>${t('Inside a solenoid', 'جوه الـ solenoid')}</${H2}>
          ${S("The book's five figures tell one story:", 'رسومات الكتاب الخمسة قصة واحدة:')}
          ${TB('30px 1fr', A ? [['', 'اللي بيحصل'], ['A', 'المفتاح مفتوح والتيار صفر.'], ['B', 'المفتاح اتقفل: تيار، ومعاه مجال جوه الملف.'], ['C', 'المجال غيّر الفيض، فاتولّد تيار مستحث عكس الأصلي.'], ['D', 'الـ induced emf مرسومة كأنها بطارية بتزق عكس.'], ['E', 'الفيض خلال اللفات كلها.']] : [['', 'What happens'], ['A', 'The switch is open and I = 0.'], ['B', 'It is closed: a current, and a field inside the coil.'], ['C', 'The field changes the flux; an induced current against the original one.'], ['D', 'The induced emf acts like a battery pushing the opposite way.'], ['E', 'The flux through all the loops.']])}
          ${S('The changing current induces a current <b>in the same coil</b>: that is why it is called <b>self</b>-inductance.', 'التيار المتغيّر بيولّد تيار <b>في نفس الملف</b>، وعشان كده اسمها <b>self</b>.')}
          <${Grow} />
          <${Box} kind="watch">${S('The induced current opposes the original one only while it is <b>growing</b>. When it is falling, the induced current <b>helps</b> it ‡. Figure E shows the <b>total</b> flux NBA ‡.', 'التيار المستحث عكس الأصلي بس وهو <b>بيزيد</b>. ولو بيقل <b>بيساعده</b> ‡. وشكل E كاتب الفيض <b>الكلي</b> <bdi dir="ltr">NBA</bdi> ‡.')}</${Box}>`),

        page(html`
          <${H2}>${t('L of a solenoid', 'الـ L بتاعة الـ solenoid')}</${H2}>
          ${S('The length is much greater than the radius. Flux through each turn:', 'الطول أكبر بكتير من نص القطر. الفيض في كل لفة:')}
          ${M("<math><mrow><msub><mrow><mi mathvariant=\"normal\">Φ</mi><mspace></mspace></mrow><mi>B</mi></msub><mo>=</mo><mi>B</mi><mi>A</mi><mo>=</mo><msub><mi>μ</mi><mn>0</mn></msub><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mi>N</mi><mi>ℓ</mi></mfrac></mstyle><mi>I</mi><mi>A</mi></mrow></math>")}
          ${S('Put it in L = NΦ/I. The current <b>cancels</b>:', 'عوّض في <bdi dir="ltr">L = NΦ/I</bdi>. التيار <b>بيتشطب</b>:')}
          ${M("<math><mrow><mi>L</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><msub><mi>μ</mi><mn>0</mn></msub><msup><mi>N</mi><mn class=\"tml-med-pad\">2</mn></msup><mi>A</mi></mrow><mi>ℓ</mi></mfrac></mstyle><mo>=</mo><msub><mi>μ</mi><mn>0</mn></msub><msup><mi>n</mi><mn>2</mn></msup><mi>V</mi></mrow></math>")}
          ${S('n = N/ℓ is the turns per metre, and V = Aℓ is the <b>volume</b> inside, not a voltage.', 'الـ n عدد اللفات في المتر، والـ V هنا <b>حجم</b> الملف من جوه، مش جهد.')}
          ${TB('1.4fr 1fr', A ? [['غيّر', 'الـ L تبقى'], ['ضعف اللفات', '4 مرات'], ['ضعف المساحة', 'مرتين'], ['ضعف الطول', 'النص'], ['ضعف التيار', 'زي ما هي']] : [['Double the...', 'L becomes'], ['turns N', '4 times'], ['area A', '2 times'], ['length ℓ', 'half'], ['current I', 'the same']])}`, t('L of a solenoid', 'الـ L بتاعة الـ solenoid')),

        page(html`<${Fig} name="ph-solenoid-inductance" head=${t('Double one thing at a time', 'ضاعف حاجة واحدة كل مرة')} />`),
        three(mq('b-sol', /long narrow solenoid/), pq('p-2n', /number of turns of a solenoid/)),

        page(html`
          <${H2}>${t('Example 9.1 and sheet Q7', 'مثال 9.1 والشيت س7')}</${H2}>
          ${S('An air-core solenoid: 300 turns, length 25.0 cm, area 4.00 cm². (A) Find L. (B) Find the self-induced emf if the current is <b>decreasing</b> at 50.0 A/s.', 'ملف solenoid هوا: 300 لفة وطوله <bdi dir="ltr">25.0 cm</bdi> ومساحته <bdi dir="ltr">4.00 cm²</bdi>. هات L، وبعدها الـ emf لو التيار <b>بيقل</b> بمعدل <bdi dir="ltr">50.0 A/s</bdi>.')}
          ${Sol(['Everything in metres:', 'كله بالمتر:', "<span class=\"mw\"><math><mi>L</mi></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>4</mn><mi>π</mi><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>7</mn></mrow></msup><mo>×</mo><msup><mn>300</mn><mn>2</mn></msup><mo>×</mo><mn>4</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>4</mn></mrow></msup></mrow><mn>0.25</mn></mfrac></mstyle></mrow></math></span>", "<math><mrow><mi>L</mi><mo>=</mo><mn>1.81</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>4</mn></mrow></msup><mtext> </mtext><mrow><mi mathvariant=\"normal\">H</mi><mspace></mspace></mrow><mo>=</mo><mn>0.181</mn><mtext> </mtext><mpadded lspace=\"0\"><mi>mH</mi></mpadded></mrow></math>"], ['Decreasing means dI/dt = −50:', 'بيقل يعني المعدل سالب:', "<math><mrow><msub><mi>ε</mi><mi>L</mi></msub><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1.81</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>4</mn></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>50</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>", "<math><mrow><msub><mi>ε</mi><mi>L</mi></msub><mo>=</mo><mn>9.05</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>3</mn></mrow></msup><mtext> </mtext><mrow><mi mathvariant=\"normal\">V</mi><mspace></mspace></mrow><mo>=</mo><mn>9.05</mn><mtext> </mtext><mpadded lspace=\"0\"><mi>mV</mi></mpadded></mrow></math>"])}
          ${S('It came out positive: it helps the falling current. <b>Sheet Q7</b> is the same: 120 turns on a wooden core, diameter 10.0 mm, length 9.00 cm. Wood is not magnetic, so use µ₀ ‡.', 'طلعت موجبة: بتساعد التيار اللي بيقل. و <b>الشيت س7</b> زيها: 120 لفة على قلب خشب قطره <bdi dir="ltr">10.0 mm</bdi> وطوله <bdi dir="ltr">9.00 cm</bdi>. الخشب مش مغناطيسي، فاستخدم قيمة الهوا ‡.')}
          ${M("<span class=\"mw\"><math><mi>A</mi></math> <math><mrow><mrow></mrow><mo>=</mo><mi>π</mi><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>5</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>3</mn></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mn>2</mn></msup></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>7.85</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>5</mn></mrow></msup><mtext> </mtext><msup><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow><mn>2</mn></msup></mrow></math></span>", "<span class=\"mw\"><math><mi>L</mi></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>4</mn><mi>π</mi><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>7</mn></mrow></msup><mo>×</mo><msup><mn>120</mn><mn>2</mn></msup><mo>×</mo><mn>7.85</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>5</mn></mrow></msup></mrow><mn>0.09</mn></mfrac></mstyle></mrow></math></span>", "<math><mrow><mi>L</mi><mo>=</mo><mn>1.58</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>5</mn></mrow></msup><mtext> </mtext><mrow><mi mathvariant=\"normal\">H</mi><mspace></mspace></mrow><mo>=</mo><mn>15.8</mn><mtext> </mtext><mpadded lspace=\"0\"><mi>μH</mi></mpadded></mrow></math>")}`, t('Examples and sheet', 'الأمثلة والشيت')),

        page(html`
          <${H2}>${t('Example 9.2 and sheet Q1', 'مثال 9.2 والشيت س1')}</${H2}>
          ${S('<b>Example 9.2.</b> L = 3.00 mH; the current changes from 0.200 A to 1.50 A in 0.200 s.', '<b>مثال 9.2.</b> ملف <bdi dir="ltr">3.00 mH</bdi> تياره اتغيّر من <bdi dir="ltr">0.200 A</bdi> لـ <bdi dir="ltr">1.50 A</bdi> في <bdi dir="ltr">0.200 s</bdi>.')}
          ${M("<span class=\"mw\"><math><mrow><mi>|</mi><mi>ε</mi><mi>|</mi></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>3</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>3</mn></mrow></msup><mo>×</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>1.50</mn><mo>−</mo><mn>0.200</mn></mrow><mn>0.200</mn></mfrac></mstyle></mrow></math></span>", "<math><mrow><mi>|</mi><mi>ε</mi><mi>|</mi><mo>=</mo><mn>1.95</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>2</mn></mrow></msup><mtext> </mtext><mrow><mi mathvariant=\"normal\">V</mi><mspace></mspace></mrow><mo>=</mo><mn>19.5</mn><mtext> </mtext><mpadded lspace=\"0\"><mi>mV</mi></mpadded></mrow></math>")}
          ${S('<b>Q1.</b> A 2.00 H inductor carries 0.500 A. The switch is opened and the current is zero after 10.0 ms.', '<b>س1.</b> ملف <bdi dir="ltr">2.00 H</bdi> تياره <bdi dir="ltr">0.500 A</bdi>. فتحنا المفتاح والتيار بقى صفر بعد <bdi dir="ltr">10.0 ms</bdi>.')}
          ${M("<math><mrow><msub><mi>ε</mi><mi>L</mi></msub><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>2</mn><mo>×</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>0.5</mn></mrow><mrow><mn>10</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>3</mn></mrow></msup></mrow></mfrac></mstyle><mo>=</mo><mn>100</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">V</mi><mspace></mspace></mrow></mrow></math>")}
          <${Grow} />
          <${Box} kind="relax">${S("These are the problems of <b>Sheet 9</b>, printed in the book without solutions: the solutions are ours. Q3 and Q4 are printed copies of Q1 and Q2.", 'دي مسائل <b>شيت 9</b>، وهو مطبوع في الكتاب من غير حل، فالحل من عندنا. و س3 و س4 فيه نسخة من س1 و س2.')}</${Box}>`),
        page(html`
          <${H2}>${t('Sheet Q2: the flux of one turn', 'الشيت س2: فيض لفة واحدة')}</${H2}>
          ${S('300 turns, 7.20 mH, 10.0 mA. The flux through the area enclosed by the coil?', 'ملف 300 لفة و <bdi dir="ltr">7.20 mH</bdi> وتياره <bdi dir="ltr">10.0 mA</bdi>. الفيض خلال مساحته كام؟')}
          ${M("<math><mrow><mi>L</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mi>N</mi><msub><mrow><mi mathvariant=\"normal\">Φ</mi><mspace></mspace></mrow><mi>B</mi></msub></mrow><mi>I</mi></mfrac></mstyle><mtext> </mtext><mo stretchy=\"false\">⇒</mo><mtext> </mtext><msub><mrow><mi mathvariant=\"normal\">Φ</mi><mspace></mspace></mrow><mi>B</mi></msub><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mi>L</mi><mi>I</mi></mrow><mi>N</mi></mfrac></mstyle></mrow></math>", "<math><mrow><msub><mrow><mi mathvariant=\"normal\">Φ</mi><mspace></mspace></mrow><mi>B</mi></msub><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>7.2</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>3</mn></mrow></msup><mo>×</mo><mn>10</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>3</mn></mrow></msup></mrow><mn>300</mn></mfrac></mstyle></mrow></math>", "<math><mrow><msub><mrow><mi mathvariant=\"normal\">Φ</mi><mspace></mspace></mrow><mi>B</mi></msub><mo>=</mo><mn>2.40</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>7</mn></mrow></msup><mtext> </mtext><mpadded lspace=\"0\"><mi>Wb</mi></mpadded></mrow></math>")}
          <${Grow} />
          <${Box} kind="watch">${S('LI alone is the flux of <b>all</b> the turns together. Divide by N.', 'حاصل ضرب L في I هو فيض <b>كل</b> اللفات مع بعض. اقسم على N.')}</${Box}>`),
        three(mq('i-open', /^A 2\.00-H/), mq('i-flux', /^Calculate the magnetic flux/)),
        three(mq('h-unit', /^The unit .henry/), mq('b-10t', /^A 10-turn/)),

        page(html`
          <${H2}>${t('Sheet Q5: the full solenoid', 'الشيت س5: solenoid كامل')}</${H2}>
          ${S('40.0 mA, 450 turns, diameter 15.0 mm, length 12.0 cm. Find B, the flux of each turn, and L. If the current were different, which would change?', 'تيار <bdi dir="ltr">40.0 mA</bdi> و 450 لفة، قطره <bdi dir="ltr">15.0 mm</bdi> وطوله <bdi dir="ltr">12.0 cm</bdi>. هات المجال وفيض كل لفة والـ L. ولو التيار اتغيّر، مين يتغيّر؟')}
          ${Sol(['Field:', 'المجال:', "<span class=\"mw\"><math><mi>B</mi></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>4</mn><mi>π</mi><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>7</mn></mrow></msup><mo>×</mo><mn>450</mn><mo>×</mo><mn>0.04</mn></mrow><mn>0.12</mn></mfrac></mstyle></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>188</mn><mtext> </mtext><mpadded lspace=\"0\"><mi>μT</mi></mpadded></mrow></math></span>"], ['Radius 7.5 mm, then the flux:', 'نص القطر <bdi dir="ltr">7.5 mm</bdi> وبعدها الفيض:', "<math><mrow><mi>A</mi><mo>=</mo><mn>1.77</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>4</mn></mrow></msup><mtext> </mtext><msup><mrow><mi mathvariant=\"normal\">m</mi><mspace></mspace></mrow><mn>2</mn></msup></mrow></math>", "<math><mrow><msub><mrow><mi mathvariant=\"normal\">Φ</mi><mspace></mspace></mrow><mi>B</mi></msub><mo>=</mo><mi>B</mi><mi>A</mi><mo>=</mo><mn>3.33</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>8</mn></mrow></msup><mtext> </mtext><mpadded lspace=\"0\"><mi>Wb</mi></mpadded></mrow></math>"], ['Inductance:', 'الـ inductance:', "<span class=\"mw\"><math><mi>L</mi></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>450</mn><mo>×</mo><mn>3.33</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>8</mn></mrow></msup></mrow><mn>0.04</mn></mfrac></mstyle></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>0.375</mn><mtext> </mtext><mpadded lspace=\"0\"><mi>mH</mi></mpadded></mrow></math></span>"])}
          <${Grow} />
          <${Hand}>${t('New current: B and Φ change. L does not: geometry only.', 'لو التيار اتغيّر: المجال والفيض يتغيّروا، والـ L لأ. شكل وأبعاد بس.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Sheet Q6: the current is a formula', 'الشيت س6: التيار معادلة')}</${H2}>
          ${S('L = 90.0 mH and I = 1.00t² − 6.00t. Find |ε| at 1.00 s and at 4.00 s. When is the emf zero?', 'ملف <bdi dir="ltr">90.0 mH</bdi> وتياره: <span class="ltr">I = 1.00t² − 6.00t</span>هات مقدار الـ emf عند ثانية وعند 4 ثواني. وإمتى تبقى صفر؟')}
          ${Sol(['Differentiate first:', 'فاضِل الأول:', "<math><mrow><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mi>d</mi><mi>I</mi></mrow><mrow><mi>d</mi><mi>t</mi></mrow></mfrac></mstyle><mo>=</mo><mn>2</mn><mi>t</mi><mo>−</mo><mn>6</mn></mrow></math>"], ['At 1 s:', 'عند ثانية:', "<math><mrow><mi>|</mi><msub><mi>ε</mi><mi>L</mi></msub><mi>|</mi><mo>=</mo><mn>0.09</mn><mo>×</mo><mn>4</mn><mo>=</mo><mn>360</mn><mtext> </mtext><mpadded lspace=\"0\"><mi>mV</mi></mpadded></mrow></math>"], ['At 4 s:', 'عند 4 ثواني:', "<math><mrow><mi>|</mi><msub><mi>ε</mi><mi>L</mi></msub><mi>|</mi><mo>=</mo><mn>0.09</mn><mo>×</mo><mn>2</mn><mo>=</mo><mn>180</mn><mtext> </mtext><mpadded lspace=\"0\"><mi>mV</mi></mpadded></mrow></math>"], ['Zero when the current stops changing:', 'صفر لما التيار يقف عن التغيّر:', "<math><mrow><mn>2</mn><mi>t</mi><mo>−</mo><mn>6</mn><mo>=</mo><mn>0</mn><mtext> </mtext><mo stretchy=\"false\">⇒</mo><mtext> </mtext><mi>t</mi><mo>=</mo><mn>3.00</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">s</mi><mspace></mspace></mrow></mrow></math>"])}
          <${Grow} />
          <${Hand} red=${true}>${t('Zero emf does not mean zero current: at 3 s, I = −9 A.', html`الـ emf صفر مش معناها التيار صفر: عند 3 ثواني التيار <bdi dir="ltr">−9 A</bdi>.`)}</${Hand}>`),

        page(html`<${Fig} name="ph-inductor-emf" head=${t('Q6 as a graph: follow the slope', 'س6 كرسمة: امشي ورا الميل')} />`),

        page(html`
          <${H1}>${t('Series and parallel', 'الـ series والـ parallel')}</${H1}>
          ${S('<b>Series:</b> the <b>same current</b> through them, and the voltages add.', '<b>الـ series:</b> <b>نفس التيار</b> في الكل، والجهود بتتجمع.')}
          ${M("<math><mrow><msub><mi>v</mi><mi>L</mi></msub><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msub><mi>L</mi><mn>1</mn></msub><mo>+</mo><msub><mi>L</mi><mn>2</mn></msub><mo>+</mo><msub><mi>L</mi><mn>3</mn></msub><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mi>d</mi><msub><mi>i</mi><mi>L</mi></msub></mrow><mrow><mi>d</mi><mi>t</mi></mrow></mfrac></mstyle></mrow></math>", "<math><mrow><msub><mi>L</mi><mrow><mi>e</mi><mi>q</mi></mrow></msub><mo>=</mo><msub><mi>L</mi><mn>1</mn></msub><mo>+</mo><msub><mi>L</mi><mn>2</mn></msub><mo>+</mo><msub><mi>L</mi><mn>3</mn></msub><mo>+</mo><mi>⋯</mi></mrow></math>")}
          ${S("<b>Parallel:</b> the <b>same voltage</b> across them. Kirchhoff's rule gives i = i₁ + i₂ + i₃, and each current is (1/L)∫v dt.", '<b>الـ parallel:</b> <b>نفس الجهد</b> على الكل. من كيرشوف: <span class="ltr">i = i₁ + i₂ + i₃</span>وكل تيار منهم: <span class="ltr">i = (1/L) ∫ v dt</span>')}
          ${M("<math><mrow><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mn>1</mn><msub><mi>L</mi><mrow><mi>e</mi><mi>q</mi></mrow></msub></mfrac></mstyle><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mn>1</mn><msub><mi>L</mi><mn>1</mn></msub></mfrac></mstyle><mo>+</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mn>1</mn><msub><mi>L</mi><mn>2</mn></msub></mfrac></mstyle><mo>+</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mn>1</mn><msub><mi>L</mi><mn>3</mn></msub></mfrac></mstyle><mo>+</mo><mi>⋯</mi></mrow></math>", "<math><mrow><msub><mi>L</mi><mrow><mi>e</mi><mi>q</mi></mrow></msub><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><msub><mi>L</mi><mn>1</mn></msub><msub><mi>L</mi><mn>2</mn></msub></mrow><mrow><msub><mi>L</mi><mn>1</mn></msub><mo>+</mo><msub><mi>L</mi><mn>2</mn></msub></mrow></mfrac></mstyle></mrow></math>")}
          <${Grow} />
          <${Hand}>${t('The last one is for two only. Same rules as resistors, opposite of capacitors ‡.', 'آخر قانون لاتنين بس. ونفس قواعد المقاومات، وعكس المكثفات ‡.')}</${Hand}>`, t('Series and parallel', 'الـ series والـ parallel')),

        page(html`<${Fig} name="ph-inductor-reduce" head=${t('Example 9.3: start from the far end', 'مثال 9.3: ابدأ من الطرف البعيد')} />`),
        two(t('The same two inductors', 'نفس الملفين'), mq('b-ser', /connected in series\. The equi/), mq('b-par', /connected in parallel\. The equi/)),

        page(html`
          <${H2}>${t('Sharing the volts, and Q8, Q9', 'تقسيم الجهد، و س8 و س9')}</${H2}>
          ${S('In series dI/dt is the same, so the emf divides <b>like L</b>: the larger inductor takes the larger share.', 'في الـ series معدل تغيّر التيار واحد، فالـ emf بتتقسم <b>بنسبة L</b>: الملف الأكبر بياخد أكتر.')}
          ${S('<b>Q8 and Q9.</b> 1.5 mH with 680 µH, in series and then in parallel. Same unit first: 680 µH = 0.68 mH.', '<b>س8 و س9.</b> ملف <bdi dir="ltr">1.5 mH</bdi> مع <bdi dir="ltr">680 µH</bdi>، مرة series ومرة parallel. وحّد الوحدة الأول: <span class="ltr">680 µH = 0.68 mH</span>')}
          ${M("<math><mrow><msub><mi>L</mi><mrow><mi>e</mi><mi>q</mi></mrow></msub><mo>=</mo><mn>1.5</mn><mo>+</mo><mn>0.68</mn><mo>=</mo><mn>2.18</mn><mtext> </mtext><mpadded lspace=\"0\"><mi>mH</mi></mpadded></mrow></math>", "<span class=\"mw\"><math><msub><mi>L</mi><mrow><mi>e</mi><mi>q</mi></mrow></msub></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>1.5</mn><mo>×</mo><mn>0.68</mn></mrow><mrow><mn>1.5</mn><mo>+</mo><mn>0.68</mn></mrow></mfrac></mstyle></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mn>1.02</mn><mn>2.18</mn></mfrac></mstyle></mrow></math></span>", "<math><mrow><msub><mi>L</mi><mrow><mi>e</mi><mi>q</mi></mrow></msub><mo>=</mo><mn>0.468</mn><mtext> </mtext><mpadded lspace=\"0\"><mi>mH</mi></mpadded><mo>=</mo><mn>468</mn><mtext> </mtext><mpadded lspace=\"0\"><mi>μH</mi></mpadded></mrow></math>")}
          <${Grow} />
          <${Hand}>${t('Parallel must be smaller than the smaller one: 0.468 < 0.68', html`الـ parallel لازم يطلع أصغر من الأصغر: <bdi dir="ltr">${'0.468 < 0.68'}</bdi>`)}</${Hand}>`),
        three(mq('b-16v', /time varying current/), mq('i-par', /^If a 1\.5/)),

        page(html`
          <${Box} kind="pencil" title=${t('Which quantity is it?', 'دي وحدة إيه؟')}>
            <${Match} id="un" left=${['T·m²', 'V·s/A', 'Blv', 'NΦ/I', 'BA cos θ', 'Blv/R']} right=${A ? ['الـ emf الحركية', 'الـ weber', 'التيار في القضيب', 'الـ henry', 'الفيض', 'الـ inductance'] : ['motional emf', 'the weber', 'current in the bar circuit', 'the henry', 'flux', 'inductance']} answer=${[1, 3, 0, 5, 4, 2]} /></${Box}>
          <${Grow} />
          <${Hand}>${t('l is the length of the rod, and N counts the turns.', 'الـ l طول القضيب، والـ N عدد اللفات.')}</${Hand}>`),

        page(html`
          <${Dumb} qa=${A ? [
            ['لو المغناطيس قوي جدًا بس واقف، فيه تيار؟', 'لا. لازم الفيض <b>يتغيّر</b>.'],
            ['المجال المستحث دايمًا عكس الأصلي؟', 'لا. عكسه لو الفيض بيزيد، و <b>معاه</b> لو بيقل.'],
            ['ليه مضربتش في N لما حسبت الفيض؟', 'الفيض بتاع لفة واحدة، والـ N جاية بعدين في القانون.'],
            ['زوّدت التيار في الـ solenoid، الـ L زادت؟', 'لا. المجال والفيض زادوا، والـ L شكل وأبعاد بس.']
          ] : [
            ['A very strong magnet at rest: is there a current?', 'No. The flux has to <b>change</b>.'],
            ['Is the induced field always opposite to the original one?', 'No. Opposite when the flux grows, the <b>same</b> direction when it shrinks.'],
            ['Why did we not multiply by N in the flux?', 'Φ is the flux of one turn. N comes later, in the law.'],
            ['More current in the solenoid: is L larger?', 'No. B and Φ grow; L depends on the geometry only.']
          ]} />`),

        page(html`
          <${Bullets} items=${A ? [
            'قانون فاراداي: <span class="ltr">ε = −N dΦ/dt,  Φ = BA cos θ</span>', 'المعدل بتاع <b>الفيض</b>، مش المجال.', 'لازم يتغيّر: المجال أو المساحة أو الزاوية.', 'قلب الملف 180 درجة: <bdi dir="ltr">2NBA / Δt</bdi>', 'قانون لنز: بيعارض <b>التغيّر</b>، وأصله حفظ الطاقة.', 'القضيب المتحرك: <span class="ltr">ε = Blv,  I = Blv/R,  F = BIl</span>', 'الـ self-induced emf: <span class="ltr">ε = −L dI/dt,  1 H = 1 V·s/A</span>', 'الـ solenoid: <span class="ltr">L = NΦ/I = µ₀N²A/l</span>', 'الـ inductors في الـ series والـ parallel زي المقاومات.'
          ] : [
            'Faraday: ε = −N dΦ/dt, with Φ = BA cos θ.', 'The rate of change of the <b>flux</b>, not of the field.', 'B, the area or the angle must change.', 'Flip by 180°: |ε| = 2NBA/Δt.', 'Lenz: the induced current opposes the <b>change</b>. It comes from conservation of energy.', 'Moving rod: ε = Blv, I = Blv/R, F = BIl.', 'Self-induced emf: ε = −L dI/dt. 1 H = 1 V·s/A.', 'Solenoid: L = NΦ/I = µ₀N²A/l. No current in it.', 'Inductors in series and parallel: the same rules as resistors.'
          ]} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('Something changed', 'فيه حاجة اتغيّرت')}</${H1}>
            <${P}>${t('Before this chapter a magnet was just a magnet. Now move it and you have a current.', 'قبل الفصل ده المغناطيس كان مغناطيس وبس. دلوقتي حرّكه يبقى معاك تيار.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [9], t: Date.now() } }}>${t('Take the Lecture 9 quiz', 'حل كويز المحاضرة 9')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 9, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 9, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
