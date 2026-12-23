// Head First chapter for Physics Lecture 6 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Kirchhoff's Rules and RC Circuits: node, branch and loop, the junction rule and the loop rule, the four signs, Examples 5.1 to 5.5, charging and discharging a capacitor,
// the time constant, Examples 5.6 and 5.7, Sheet 5 solved, and the doctors' questions. Everything comes from the lecture's notes; what is marked "ours" is ours.
(function () {
  const H = window.HF; H.chapters.phy = H.chapters.phy || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';
  const TT = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;

  if (!document.getElementById('hf-css-phy6')) {
    const s = document.createElement('style'); s.id = 'hf-css-phy6';
    s.textContent = `
.hfb .hf-phy6-m{ display:grid; gap:7px; justify-items:center; padding:7px 6px; background:var(--hf-grey); border-radius:7px; font-size:16px; line-height:1.35; color:var(--ink); direction:ltr; text-align:center; }
.hfb .hf-phy6-m > div{ max-width:100%; }
.hfb .hf-phy6-s{ display:grid; gap:6px; margin:0; padding:0; list-style:none; counter-reset:p6; }
.hfb .hf-phy6-s li{ position:relative; padding-left:27px; counter-increment:p6; font-size:14px; line-height:1.34; color:var(--ink); }
.hfb .hf-phy6-s li::before{ content:counter(p6); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-phy6-s li{ padding-left:0; padding-right:27px; line-height:1.55; } .hf-ar .hf-phy6-s li::before{ left:auto; right:0; top:2px; }
.hfb .hf-phy6-s .hf-phy6-l{ display:block; direction:ltr; text-align:left; font-size:15.5px; line-height:1.35; margin-top:3px; }
.hfb .hf-phy6-svg{ direction:ltr; display:block; width:100%; height:auto; }
.hfb .hf-phy6-svg text{ font:500 15px var(--body); fill:var(--ink); } .hfb .hf-phy6-svg text.m{ text-anchor:middle; } .hfb .hf-phy6-svg text.e{ text-anchor:end; } .hfb .hf-phy6-svg text.k{ fill:var(--hf-k); font-weight:700; } .hfb .hf-phy6-svg text.r{ fill:var(--hf-red); font-weight:700; } .hfb .hf-phy6-svg text.i{ font-style:italic; }
.hfb .hf-phy6-w{ fill:none; stroke:var(--ink); stroke-width:1.8; stroke-linejoin:round; }
.hfb .hf-phy6-z{ fill:none; stroke:var(--hf-red); stroke-width:2.2; stroke-linejoin:round; }
.hfb .hf-phy6-g{ fill:var(--paper); }
.hfb .hf-phy6-f{ fill:none; stroke:var(--hf-k); stroke-width:6; stroke-linecap:round; stroke-dasharray:0 16; animation:hf-phy6-run 1s linear infinite; }
@keyframes hf-phy6-run{ from{ stroke-dashoffset:16; } to{ stroke-dashoffset:0; } }
.hfb .hf-phy6-a{ fill:none; stroke:var(--hf-k); stroke-width:2.6; stroke-linecap:round; stroke-linejoin:round; }
@media (prefers-reduced-motion: reduce){ .hfb .hf-phy6-f{ animation:none; } }
.hfb .hf-phy6-d .hf-mcq .q{ font-size:13.5px; line-height:1.24; }
.hfb .hf-phy6-1 .hf-mcq .hf-opts{ grid-template-columns:1fr !important; }
.hfb .hf-phy6-o .hf-opts{ grid-template-columns:1fr 1fr; }
.hfb .hf-phy6-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-phy6-tb > span{ padding:5px 7px; font-size:13.5px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; }
.hfb .hf-phy6-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); border-top:0; }
.hfb .hf-phy6-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-phy6-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-phy6-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:8px; background:var(--paper); }
.hfb .hf-phy6-tabs{ display:flex; gap:4px; }
.hfb .hf-phy6-tabs button{ flex:1 1 0; min-width:0; font:800 13.5px/1 var(--body); min-height:32px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-phy6-tabs button.ok{ border-color:var(--ok); color:var(--ok); } .hfb .hf-phy6-tabs button.no{ border-color:var(--hf-red); color:var(--hf-red); }
.hfb .hf-phy6-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-phy6-scn{ margin:0; min-height:62px; font:600 14.5px/1.38 var(--body); color:var(--ink); padding:7px 10px; background:var(--hf-grey); border-left:4px solid var(--hf-k); }
.hf-ar .hf-phy6-scn{ border-left:0; border-right:4px solid var(--hf-k); font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-phy6-pick{ display:grid; gap:5px; }
.hfb .hf-phy6-pick button{ font:600 15px/1.2 var(--body); min-height:38px; padding:4px 10px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:center; }
.hfb .hf-phy6-pick button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); background:color-mix(in srgb, var(--ok) 12%, var(--paper)); }
.hfb .hf-phy6-pick button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-phy6-fb{ margin:0; font-size:14px; line-height:1.4; color:var(--ink); min-height:58px; } .hf-ar .hf-phy6-fb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
`;
    document.head.appendChild(s);
  }

  /* circuit symbols, as in the book's figures: the long thin plate of a battery is + ; the moving dots are positive charge */
  const Res = (x, y, v) => html`<g transform=${`translate(${x} ${y})${v ? ' rotate(90)' : ''}`}><rect x="-20" y="-4" width="40" height="8" className="hf-phy6-g" /><path d="M-21 0H-20L-16.7 -7L-10 7L-3.3 -7L3.3 7L10 -7L16.7 7L20 0H21" className="hf-phy6-z" /></g>`;
  const Bat = (x, y, plus) => html`<g transform=${`translate(${x} ${y}) rotate(${{ r: 0, d: 90, l: 180, u: 270 }[plus]})`}><rect x="-4" y="-4" width="8" height="8" className="hf-phy6-g" /><path d="M4 -13V13" stroke="var(--hf-red)" strokeWidth="1.8" /><path d="M-4 -7V7" stroke="var(--hf-red)" strokeWidth="4.6" /></g>`;
  const Dot = (x, y) => html`<circle cx=${x} cy=${y} r="3.6" fill="var(--ink)" />`;
  const Arw = (x, y, d) => html`<path d="M-11 0H11M5 -5L11 0L5 5" className="hf-phy6-a" transform=${`translate(${x} ${y}) rotate(${{ r: 0, d: 90, l: 180, u: 270 }[d]})`} />`;
  const tx = (x, y, s, c) => html`<text x=${x} y=${y} className=${c || ''}>${s}</text>`;
  const Wire = d => html`<path d=${d} className="hf-phy6-w" />`;
  const Flow = (d, amps, k = 20) => html`<path d=${d} className="hf-phy6-f" style=${{ animationDuration: (16 / (k * amps)).toFixed(2) + 's' }} />`;
  const Svg = ({ h, label, children }) => html`<svg className="hf-phy6-svg hf-in" viewBox=${`0 0 328 ${h}`} role="img" aria-label=${label}>${children}</svg>`;

  // one situation at a time, pick the right rule. items: { a, en, ar, w, wa }
  function Pick({ id, opts, items, ask }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id + ':k', 0), [pick, setPick] = H.K.useSlot(id, {});
    const s = items[k], p = pick[k], right = items.filter((x, j) => pick[j] === x.a).length;
    return html`<div className="hf-phy6-game hf-in">
      <div className="hf-phy6-tabs" dir="ltr" role="group" aria-label="Situations">${items.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${pick[j] == null ? '' : pick[j] === x.a ? 'ok' : 'no'} onClick=${() => setK(j)} aria-label=${'Situation ' + (j + 1)}>${j + 1}</button>`)}</div>
      <p className="hf-phy6-scn">${TT(ar ? s.ar : s.en)}</p>
      <div className="hf-phy6-pick" dir="ltr">${opts.map((f, j) => html`<button key=${j} className=${p == null ? '' : j === s.a ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p == null && setPick(Object.assign({}, pick, { [k]: j }))}>${TT(f)}</button>`)}</div>
      <p className="hf-phy6-fb">${p == null ? TT(ask[ar ? 1 : 0]) : TT(ar ? (p === s.a ? 'صح! ' : 'مش دي. الإجابة اللي بالأخضر: ') + s.wa : (p === s.a ? 'Right: ' : 'Not that one. The green one: ') + s.w)}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setK((k + 1) % items.length)}>${ar ? 'اللي بعده' : 'Next one'}</button>
        <button className="hf-btn" onClick=${() => { const n = {}; items.forEach((x, j) => { n[j] = x.a; }); setPick(n); }}>${ar ? 'ورّيني الحل' : 'Show answers'}</button>
        ${Object.keys(pick).length > 0 && html`<span className="hf-score"><bdi dir="ltr">${right} / ${items.length}</bdi></span>`}</div></div>`;
  }
  const Cpc = (x, y, v) => html`<g transform=${`translate(${x} ${y})${v ? ' rotate(90)' : ''}`}><rect x="-5" y="-4" width="10" height="8" className="hf-phy6-g" /><path d="M-5 -13V13M5 -13V13" stroke="var(--hf-k)" strokeWidth="2.6" /></g>`;
  const Sw = (x, y) => html`<g transform=${`translate(${x} ${y})`}><rect x="-14" y="-4" width="28" height="8" className="hf-phy6-g" /><path d="M-14 0L12 -12" stroke="var(--hf-red)" strokeWidth="2.2" /><circle cx="-14" r="3" fill="var(--hf-red)" /><circle cx="14" r="3" fill="var(--hf-red)" /></g>`;
  const Rnd = (x, y, inner) => html`<g transform=${`translate(${x} ${y})`}><circle r="14" fill="var(--paper)" stroke="var(--hf-red)" strokeWidth="1.8" />${inner}</g>`;
  const Vs = (x, y) => Rnd(x, y, html`<path d="M-4 -6H4M0 -10V-2M-4 7H4" stroke="var(--hf-red)" strokeWidth="1.8" />`);
  const Is = (x, y) => Rnd(x, y, html`<path d="M0 9V-9M-5 -3L0 -9L5 -3" fill="none" stroke="var(--hf-red)" strokeWidth="2" />`);
  const Am = (x, y) => Rnd(x, y, html`<text x="0" y="5" className="m r">A</text>`);
  const pm = (x, y, x2, y2) => html`<g>${tx(x, y, '+', 'm r')}${tx(x2, y2, '−', 'm r')}</g>`;
  const LR = s => `<bdi dir="ltr">${s}</bdi>`, LL = s => `<span class="ltr">${s}</span>`;
  // three horizontal branches between a left node and a right node (Sheet 5 Q1 and the August 2022/23 exam)
  const Ammeter = (r1, r2, r3) => html`<${Svg} h=${156} label="Three horizontal branches: a resistor and 15.0 volt on top, a resistor and an ammeter in the middle, a resistor and the unknown emf at the bottom">
    ${Wire('M50 30H296V126H50ZM50 78H296')}${Res(116, 30)}${tx(116, 16, r1, 'm')}${Bat(216, 30, 'l')}${pm(202, 20, 232, 20)}${tx(242, 20, '15.0 V')}
    ${Res(116, 78)}${tx(116, 64, r2, 'm')}${Am(216, 78)}${Res(116, 126)}${tx(116, 112, r3, 'm')}${Bat(216, 126, 'l')}${pm(202, 116, 232, 116)}${tx(216, 149, 'ε', 'm i')}
    ${Arw(34, 52, 'd')}${tx(8, 57, 'I₁', 'k')}${Arw(34, 104, 'u')}${tx(8, 109, 'I₂', 'k')}${Arw(170, 92, 'r')}${Dot(50, 78)}${Dot(296, 78)}</${Svg}>`;

  // which sign do you write?
  const SGN = ['−IR', '+IR', '+ε', '−ε'].map(s => `<bdi dir="ltr">${s}</bdi>`);
  const SG = [
    { a: 0, en: 'You cross a resistor going right. Its current also goes right.', ar: 'بتعدّي مقاومة ناحية اليمين، وتيارها برضه ناحية اليمين.', w: 'with the current you go down in potential.', wa: 'إنت مع التيار، يبقى نازل في الجهد.' },
    { a: 3, en: 'You enter a battery at its long thin plate.', ar: 'داخل على بطارية من ناحية اللوح الطويل الرفيع.', w: 'long and thin is +, so you go from + to −.', wa: 'الطويل الرفيع موجب، يبقى ماشي من الموجب للسالب.' },
    { a: 1, en: 'You go up through a resistor. Its current arrow points down.', ar: 'طالع في مقاومة، وسهم تيارها نازل.', w: 'against the current you climb.', wa: 'إنت عكس التيار، يبقى طالع في الجهد.' },
    { a: 2, en: 'You cross a battery from − to +. The current arrow points against you.', ar: 'بتعدّي بطارية من السالب للموجب، وسهم التيار جاي عكسك.', w: 'for a battery only the plates count, not the current.', wa: 'في البطارية بص على اللوحين بس، ومتبصش على التيار.' },
    { a: 1, en: 'You go from c to f through 3 Ω. The arrow of I₂ is drawn from f to c.', ar: 'إنت ماشي من c لـ f في مقاومة 3 أوم، وسهم I₂ مرسوم من f لـ c.', w: 'you walk against the arrow, so +3I₂. You will meet this one in Example 5.5.', wa: 'إنت عكس السهم، فتكتب ' + LR('+3I₂') + '. وهتقابلها في مثال 5.5.' }
  ];

  H.chapters.phy[6] = {
    title: "Kirchhoff's Rules and RC Circuits", kicker: 'Chapter 6', run: 'kirchhoff and rc',
    ar: { title: 'قواعد كيرشوف ودواير RC', kicker: 'الفصل 6', run: 'كيرشوف و RC' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 6), arL = (window.AR && window.AR.phy && window.AR.phy.lectures && window.AR.phy.lectures[6]) || {}, arQ = arL.quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      const LONG = ['s-cf']; // choices too long for two columns
      // the doctors' questions (with src) and our practice questions (without)
      const ask = (id, re, src) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<div className=${LONG.includes(id) ? '' : 'hf-phy6-o'}><${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} /></div>`; };
      const mq = (id, re) => ask(id, re, true), pq = (id, re) => ask(id, re, false);
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const M = (...l) => html`<div className="hf-phy6-m hf-in">${l.map((x, i) => html`<div key=${i}>${TT(x)}</div>`)}</div>`;
      // solved steps: [english, arabic, ...lines of maths]
      const Sol = (...steps) => html`<ol className="hf-phy6-s hf-in">${steps.map(([en, ar, ...m], i) => html`<li key=${i}>${X(en, ar)}${m.map((x, j) => html`<span key=${j} className="hf-phy6-l">${TT(x)}</span>`)}</li>`)}</ol>`;
      const TB = (cols, rows) => html`<div className="hf-phy6-tb hf-in" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const two = (head, a, b, sec, title) => page(html`<${H2}>${head}</${H2}><${Box} kind="exam" title=${title}>${a}<${Gap} h=${10} />${b}</${Box}>`, sec);
      const three = (a, b, c, sec) => page(html`<div className="hf-phy6-d"><${Box} kind="exam">${a}<${Gap} h=${6} />${b}${c && html`<${Gap} h=${6} />`}${c}</${Box}></div>`, sec);
      const prac = t('Practice questions', 'أسئلة تدريب');
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('In Lecture 5 you squeezed every circuit into one resistor. Now put a <b>second battery</b> in another branch. Which resistors are in series now? Which are in parallel?', 'في المحاضرة 5 كنت بتختصر أي دايرة لمقاومة واحدة. دلوقتي حط <b>بطارية تانية</b> في فرع تاني. مين فيهم series ومين parallel؟')}</${Box}>
          <${P} small=${true}>${X('Often: none of them. This chapter gives you two rules that work on <b>any</b> circuit.', 'ساعات كتير: ولا واحدة. الفصل ده فيه قاعدتين بيشتغلوا على <b>أي</b> دايرة.')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Solve on paper</b> next to the page. This chapter is about practice.', '<b>حل على ورقة</b> جنب الصفحة. الفصل ده كله تدريب.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('A correction or a sure fact that the slides do not print.', 'علامة لتصحيح، أو معلومة أكيدة مش مكتوبة في السلايدز.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('All five exam papers we have ask one Kirchhoff problem.', 'الخمس امتحانات اللي معانا، كل واحد فيه مسألة كيرشوف.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">6</span><span className="t">${A ? html`الفصل السادس<br/>كيرشوف` : html`Chapter six<br/>Kirchhoff`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Two Rules for Every Circuit', 'قاعدتين لكل الدواير')}</${H1}></div>
          <${Talk} who="bulb">${X('Two batteries are pushing at me from two sides. Who decides my current?', 'فيه بطاريتين بيزقّوا عليّا من ناحيتين. مين اللي بيحدد تياري؟')}</${Talk}>
          <${Talk} who="elec" flip=${true}>${X('Nobody decides. We just obey two laws: we never pile up, and we never get free energy.', 'محدش بيحدد. إحنا بنمشي على قانونين: مش بنتكدّس، ومحدش بيدّينا طاقة ببلاش.')}</${Talk}>
          <${P}>${X('In this chapter: <b>node, branch, loop</b>, then <b>Kirchhoff\'s two rules</b>, then what happens in time when a <b>capacitor</b> meets a <b>resistor</b>. At the end, Sheet 5 solved.', 'في الفصل ده: الـ <b>node والـ branch والـ loop</b>، وبعدهم <b>قاعدتين كيرشوف</b>، وبعدهم إيه اللي بيحصل مع الزمن لما <b>مكثف</b> يقابل <b>مقاومة</b>. وفي الآخر حل شيت 5.')}</${P}>`, t('Circuit words', 'كلمات الدايرة')),

        page(html`
          <${H1}>${t('Node: where things meet', 'الـ node: نقطة المقابلة')}</${H1}>
          ${S('An electric circuit is based on three concepts: <b>node, branch and loop</b>.', 'الدايرة الكهربية مبنية على تلات حاجات: <b>node و branch و loop</b>.')}
          <${Def}>${X('A <b>node</b> is a point of connection between two or more circuit elements.', 'الـ <b>node</b> نقطة توصيل بين عنصرين أو أكتر من عناصر الدايرة.<span class="ltr">"a point of connection between two or more circuit elements"</span>')}</${Def}>
          ${S('The book\'s better wording: a point where the <b>terminals</b> of two or more elements are connected together. It is a <b>junction point</b> in the circuit.', 'صيغة الكتاب الأدق: نقطة متوصل فيها <b>أطراف</b> عنصرين أو أكتر. يعني نقطة تجمّع، <b>junction point</b>.')}
          <${Grow} />
          <${Box} kind="watch">${S('<b>NB:</b> if there is <b>no element</b> between adjacent connected nodes, recombine them as a <b>single node</b>. Count wires, not dots.', 'ملحوظة مهمة: لو <b>مفيش عنصر</b> بين نقط جنب بعض ومتوصلة، ادمجهم في <b>node واحدة</b>. متعدّش النقط المرسومة وخلاص.')}</${Box}>`),

        page(html`<${Fig} name="ph-nodes" head=${t('8 dots on paper, 3 nodes in reality', 'على الورق 8 نقط، وفي الحقيقة 3 nodes')} />`),

        page(html`
          <${H1}>${t('Branch and loop', 'الـ branch والـ loop')}</${H1}>
          <${Def}>${X('A <b>branch</b> is a circuit element such as a voltage source or a current source, or a resistor, capacitor or inductor.', 'الـ <b>branch</b> هو عنصر في الدايرة: مصدر جهد أو مصدر تيار، أو مقاومة أو مكثف أو ملف.')}</${Def}>
          <${Box} kind="watch">${S('A <b>short circuit</b> (plain wire) between two nodes is <b>not</b> a branch.', 'السلك الفاضي بين نقطتين (<b>short circuit</b>) <b>مش</b> branch.')}</${Box}>
          <${Def}>${X('A <b>loop</b> is a closed path inside an electric circuit. An <b>independent loop</b> contains a branch that is not in any other loop.', 'الـ <b>loop</b> مسار مقفول جوه الدايرة. والـ <b>independent loop</b> فيها branch مش موجود في أي loop تانية.')}</${Def}>
          ${S('Learn the slide\'s wording. The book\'s sentence for the independent loop is garbled ‡.', 'احفظ صيغة السلايد. جملة الكتاب عن الـ independent loop ملخبطة ‡.')}
          <${Grow} />
          <${Hand}>${t('One element, one branch. Just count them.', 'كل عنصر branch. عدّ العناصر وبس.')}</${Hand}>`),

        page(html`<${Fig} name="ph-loops" head=${t('Press 1 to 6: every closed path of the circuit', 'اضغط من 1 لـ 6: كل المسارات المقفولة')} />`),

        page(html`
          <${H2}>${t('Example 5.1: count and name', 'مثال 5.1: عدّ وسمّي')}</${H2}>
          <${Svg} h=${146} label="10 volt source on the left, 5 ohm in the top wire, then 6 ohm and a 2 ampere current source between the top and the bottom wire">
            ${Wire('M50 34H282V122H50ZM180 34V122')}${Vs(50, 78)}${Res(115, 34)}${Res(180, 78, true)}${Is(282, 78)}${tx(72, 83, '10 V')}${tx(115, 20, '5 Ω', 'm')}${tx(194, 83, '6 Ω')}${tx(238, 83, '2 A', 'k')}
            ${Dot(50, 34)}${Dot(230, 34)}${Dot(160, 122)}${tx(34, 30, '1', 'k')}${tx(226, 22, '2', 'k')}${tx(156, 140, '3', 'k')}</${Svg}>
          ${Sol(['Four elements, so <b>four branches</b>: 10 V source, 5 Ω, 6 Ω, 2 A source.', 'أربع عناصر، يبقى <b>أربع branches</b>: مصدر الجهد، والـ 5 أوم، والـ 6 أوم، ومصدر التيار.'],
            ['<b>Three nodes</b>: (1) between the source and the 5 Ω, (2) the top wire after the 5 Ω, (3) the whole bottom wire.', 'عندنا <b>تلاتة nodes</b>: بين المصدر والـ 5 أوم، والسلك اللي فوق بعد الـ 5 أوم، والسلك اللي تحت كله.'],
            ['<b>Series:</b> the 10 V source and the 5 Ω.', 'الـ <b>series</b>: مصدر الـ 10 فولت مع الـ 5 أوم.'],
            ['<b>Parallel:</b> the 6 Ω and the 2 A source. Both are connected to nodes 2 and 3.', 'الـ <b>parallel</b>: الـ 6 أوم مع مصدر الـ 2 أمبير، لأن الاتنين بين 2 و 3.'])}
          <${Grow} />
          <${Hand}>${t('A wire is one node, however long it is.', 'السلك كله node واحدة مهما كان طويل.')}</${Hand}>`),

        page(html`<${H2}>${t('Now you count', 'دورك تعدّ')}</${H2}><${Box} kind="exam">${mq('b-51', /Count the branches/)}</${Box}><${Box} kind="exam" title=${prac}>${pq('p-ind', /independent loop contains/)}</${Box}>`),

        page(html`
          <${Box} kind="pencil" title=${t('Who is who?', 'مين فيهم مين؟')}>
            <${Match} id="wd" left=${['node', 'branch', 'loop', 'independent loop', 'short circuit']} right=${A ? ['مسار مقفول', 'سلك فاضي، مش branch', 'نقطة توصيل عناصر', 'فيها branch مش في غيرها', 'عنصر واحد في الدايرة'] : ['a closed path', 'plain wire, not a branch', 'where elements connect', 'has a branch no other loop has', 'one circuit element']} answer=${[2, 4, 0, 3, 1]} /></${Box}>
`),
        page(html`
          <${Box} kind="brain">${S('Check with the numbers ‡: branches = independent loops + nodes − 1. For the 5-branch circuit, 5 = 3 + 3 − 1. How many independent loops has Example 5.1?', 'راجع بالأرقام ‡: <span class="ltr">branches = independent loops + nodes − 1</span>في دايرة الخمس فروع: <span class="ltr">5 = 3 + 3 − 1</span>طب مثال 5.1 فيه كام loop مستقلة؟')}
            <${Reveal} id="il"><${Hand}>${t('4 = L + 3 − 1, so L = 2.', html`<bdi dir="ltr">4 = L + 3 − 1</bdi> يبقى اتنين.`)}</${Hand}></${Reveal}></${Box}>`),

        page(html`
          <${H1}>${t('Rule 1: the junction rule', 'القاعدة 1: الـ junction')}</${H1}>
          ${S('Some circuits <b>cannot be reduced to a single equivalent resistor</b>. For them: two <b>Kirchhoff\'s rules</b>.', 'فيه دواير <b>مينفعش تتختصر لمقاومة مكافئة واحدة</b>. ليها قاعدتين اسمهم <b>Kirchhoff\'s rules</b>.')}
          <${Def}>${X('The sum of the currents <b>entering</b> any junction (node) in a circuit must equal the sum of the currents <b>leaving</b> that junction.', 'مجموع التيارات <b>الداخلة</b> لأي junction يساوي مجموع التيارات <b>الخارجة</b> منها.<span class="ltr">"currents entering any junction must equal the sum of the currents leaving that junction"</span>')}</${Def}>
          ${M("<math><mrow><mo movablelimits=\"false\">∑</mo><mi>I</mi><mo>=</mo><mn>0</mn></mrow></math>", "<math><mrow><mo movablelimits=\"false\">∑</mo><msub><mi>I</mi><mrow><mi>i</mi><mi>n</mi></mrow></msub><mo>=</mo><mo movablelimits=\"false\">∑</mo><msub><mi>I</mi><mrow><mi>o</mi><mi>u</mi><mi>t</mi></mrow></msub></mrow></math>")}
          ${S('It is a statement of <b>conservation of electric charge</b>. All charge that enters a point must leave it: it cannot build up there.', 'دي معناها <b>حفظ الشحنة</b>. كل شحنة تدخل النقطة لازم تخرج منها، لأن الشحنة مش بتتجمع عند نقطة.')}
          <${Grow} />
          <${Box} kind="watch">${S('The slide and the book print "at any <b>loop</b>" for ΣI = 0. It must be any <b>junction</b> ‡.', 'السلايد والكتاب كاتبين إن مجموع التيارات بصفر عند أي <b>loop</b>. الصح عند أي <b>junction</b> ‡.')}</${Box}>`, t("Kirchhoff's rules", 'قواعد كيرشوف')),

        page(html`<${Fig} name="ph-junction" head=${t('Figure 5.1, with currents you can change', 'شكل 5.1، وغيّر التيارات بنفسك')} />`),

        page(html`
          <${H2}>${t('All three arrows leave?', 'التلات أسهم خارجين؟')}</${H2}>
          <${Svg} h=${104} label="A junction with three wires, and the arrows of I1, I2 and I3 all point away from it">
            ${Wire('M164 54H40M164 54L204 20H290M164 54L204 88H290')}<circle cx="164" cy="54" r="6" fill="var(--ink)" />${Arw(94, 54, 'l')}${Arw(250, 20, 'r')}${Arw(250, 88, 'r')}${tx(94, 38, 'I₁', 'm k')}${tx(296, 25, 'I₂', 'k')}${tx(296, 93, 'I₃', 'k')}</${Svg}>
          ${S('Nothing enters, so the sum is zero. At least one value comes out <b>negative</b>: that current really flows in.', 'مفيش حاجة داخلة، فالمجموع صفر. ولازم واحد على الأقل يطلع <b>سالب</b>: ده اللي داخل فعلًا.')}
`),
        page(html`
          <${Box} kind="exam">${mq('e-junc', /1st equation for this junction/)}</${Box}>`),

        page(html`
          <${H1}>${t('Rule 2: the loop rule', 'القاعدة 2: الـ loop')}</${H1}>
          <${Def}>${X('The sum of the potential differences across <b>all elements</b> around any <b>closed</b> circuit loop must be zero.', 'مجموع فروق الجهد على <b>كل العناصر</b> حوالين أي loop <b>مقفولة</b> بيساوي صفر.<span class="ltr">"across all elements around any closed circuit loop must be zero"</span>')}</${Def}>
          ${M("<math><mrow><msub><mo movablelimits=\"false\">∑</mo><mrow><mi>c</mi><mi>l</mi><mi>o</mi><mi>s</mi><mi>e</mi><mi>d</mi><mtext> </mtext><mi>l</mi><mi>o</mi><mi>o</mi><mi>p</mi></mrow></msub><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><mi>V</mi><mo>=</mo><mn>0</mn></mrow></math>")}
          ${S('It comes from the <b>conservation of energy</b>.', 'القاعدة دي جاية من <b>حفظ الطاقة</b>.')}
          <${Box} kind="brain">${S('Our analogy: walk round a hill and come back to your door. However you went up and down, you finish at the <b>same height</b>. Potential is the height.', 'تشبيه من عندنا: لفّيت حوالين تل ورجعت لباب بيتك. مهما طلعت ونزلت، إنت رجعت <b>لنفس الارتفاع</b>. والجهد هو الارتفاع.')}</${Box}>
          <${Grow} />
          <${Hand}>${t('Junction: charge. Loop: energy.', 'الـ junction شحنة، والـ loop طاقة.')}</${Hand}>`),

        page(html`
          <${H2}>${t('The four signs', 'الإشارات الأربعة')}</${H2}>
          ${TB('1fr 1.1fr 56px', A ? [['بتعدّي على', 'اتجاهك', 'اكتب'], ['مقاومة (a)', 'مع التيار', '<bdi dir="ltr">−IR</bdi>'], ['مقاومة (b)', 'عكس التيار', '<bdi dir="ltr">+IR</bdi>'], ['بطارية (c)', 'من السالب للموجب', '<bdi dir="ltr">+ε</bdi>'], ['بطارية (d)', 'من الموجب للسالب', '<bdi dir="ltr">−ε</bdi>']] : [['You cross', 'Your direction', 'ΔV'], ['Resistor (a)', 'in the direction of the current', '−IR'], ['Resistor (b)', 'opposite the current', '+IR'], ['Source (c)', 'from − to +', '+ε'], ['Source (d)', 'from + to −', '−ε']])}
          ${S('<b>Why −IR?</b> Charges move from the <b>high</b>-potential end of a resistor to the <b>low</b> one. Walk with them and you walk down.', '<b>ليه سالب؟</b> الشحنات جوه المقاومة ماشية من الجهد <b>العالي</b> <b>للواطي</b>. تمشي معاها، يبقى إنت نازل.')}
          ${S('<b>For a battery, forget the current.</b> Look at the plates: long and thin is +, short and thick is −.', '<b>في البطارية انسى التيار.</b> بص على اللوحين: الطويل الرفيع موجب، والقصير التخين سالب.')}
          <${Grow} />
          <${Hand}>${t('The sources here have zero internal resistance.', 'المصادر هنا من غير مقاومة داخلية.')}</${Hand}>`),

        page(html`<${Fig} name="ph-kvl-signs" head=${t('Going from a to b: up or down?', 'من a لـ b: طالع ولا نازل؟')} />`),

        page(html`
          <${H2}>${t('Which sign do you write?', 'تكتب أنهي إشارة؟')}</${H2}>
          <${Pick} id="sg" opts=${SGN} items=${SG} ask=${['Pick the term you would write in the loop equation.', 'اختار الحد اللي هتكتبه في معادلة الـ loop.']} />`),

        two(t('Two quick ones', 'اتنين على السريع'), pq('p-cons', /junction rule is a statement/), pq('p-opp', /direction opposite the current/), null, prac),

        page(html`
          <${H1}>${t('The method, every time', 'الطريقة، كل مرة')}</${H1}>
          ${Sol(['<b>Name a current</b> in every branch and draw an arrow. A guess is fine.', '<b>سمّي تيار</b> في كل فرع وارسم سهم. حتى لو بالتخمين.'], ['Write the <b>junction rule</b>.', 'اكتب <b>قاعدة الـ junction</b>.'], ['Choose loops, <b>one direction each</b>, and write the loop rule. You need as many equations as unknown currents.', 'اختار loops، <b>كل واحدة في اتجاه واحد</b>، واكتب معادلتها. لازم المعادلات تبقى قد التيارات المجهولة.'], ['<b>Solve</b>, then check at the junction.', '<b>حل</b>، وبعدين راجع عند الـ junction.'])}
          <${Box} kind="watch">${S('A <b>negative current</b> is not a mistake. The size is right and the real direction is <b>opposite</b> to your arrow. <b>Keep the minus</b> when you put the value in the other equations.', 'التيار <b>السالب</b> مش غلطة. المقدار صح والاتجاه الحقيقي <b>عكس</b> سهمك. و <b>سيب السالب</b> وإنت بتعوّض في باقي المعادلات.')}</${Box}>
          <${Grow} />
          <${Hand}>${t('Capacitor in a steady state: it is full, current zero.', 'المكثف في الحالة steady مليان، وتياره صفر.')}</${Hand}>`),

        page(html`
          <${Interview} title=${t('Meet the Minus Sign', 'حوار مع إشارة السالب')} sub=${t('Our interview. The facts are the lecture\'s.', 'الحوار من عندنا، والمعلومات من المحاضرة.')} lines=${A ? [
            ['إحنا', 'الطلبة بيخافوا لما تطلعي في آخر الحل.'], ['هي', 'ليه؟ أنا بس بقول إن السهم كان <b>معكوس</b>.'],
            ['إحنا', 'يعني نرجع نحل من الأول؟'], ['هي', 'لا خالص. <b>المقدار صح</b>. الناقص 3 أمبير يعني 3 أمبير في الاتجاه التاني.'],
            ['إحنا', 'طب نشيلك ونعوّض؟'], ['هي', 'أوعى! المعادلات مكتوبة على سهمك إنت، فأنا لازم أفضل فيها.'],
            ['إحنا', 'وإمتى نتوقعك؟'], ['هي', 'لما بطارية قوية تزق تيار جوه بطارية أضعف.']
          ] : [
            ['Us', 'Students panic when you show up at the end.'], ['Her', 'Why? I only say that the arrow was the <b>wrong way round</b>.'],
            ['Us', 'So we start again?'], ['Her', 'Not at all. The <b>size is right</b>. −3 A is 3 A the other way.'],
            ['Us', 'Then we drop you and substitute?'], ['Her', 'Never! The equations were written for <b>your</b> arrow. I stay in them.'],
            ['Us', 'When should we expect you?'], ['Her', 'When a strong battery pushes current back through a weaker one.']
          ]} />`),

        page(html`
          <${H2}>${t('Example 5.2: one loop', 'مثال 5.2: loop واحدة')}</${H2}>
          ${S('ε₁ = 6.0 V and R₁ = 8.0 Ω, ε₂ = 12 V and R₂ = 10 Ω, all in one rectangle. The two batteries push in <b>opposite</b> directions. Neglect the internal resistances.', 'كل حاجة في مستطيل واحد، والبطاريتين بيزقّوا <b>عكس بعض</b>، ومن غير مقاومة داخلية: <span class="ltr">ε₁ = 6.0 V,  R₁ = 8.0 Ω</span><span class="ltr">ε₂ = 12 V,  R₂ = 10 Ω</span>')}
          ${Sol(['No junction, so the current is the same everywhere. Go clockwise from a:', 'مفيش junction، فالتيار واحد في الكل. لفّ مع عقارب الساعة من a:', "<math><mrow><msub><mi>ε</mi><mn>1</mn></msub><mo>−</mo><mi>I</mi><msub><mi>R</mi><mn>1</mn></msub><mo>−</mo><msub><mi>ε</mi><mn>2</mn></msub><mo>−</mo><mi>I</mi><msub><mi>R</mi><mn>2</mn></msub><mo>=</mo><mn>0</mn></mrow></math>"], ['Solve for I:', 'هات التيار:', "<math><mrow><mi>I</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><msub><mi>ε</mi><mn>1</mn></msub><mo>−</mo><msub><mi>ε</mi><mn>2</mn></msub></mrow><mrow><msub><mi>R</mi><mn>1</mn></msub><mo>+</mo><msub><mi>R</mi><mn>2</mn></msub></mrow></mfrac></mstyle><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>6</mn><mo>−</mo><mn>12</mn></mrow><mrow><mn>8</mn><mo>+</mo><mn>10</mn></mrow></mfrac></mstyle></mrow></math>", "<math><mrow><mi>I</mi><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>0.33</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">A</mi><mspace></mspace></mrow></mrow></math>"], ['Negative: it really flows <b>anticlockwise</b>.', 'سالب: يعني في الحقيقة ماشي <b>عكس عقارب الساعة</b>.'])}
          <${Grow} />
          <${Hand}>${t('One loop does not really need Kirchhoff. It is a warm-up.', 'الـ loop الواحدة مش محتاجة كيرشوف أوي. ده تسخين.')}</${Hand}>`, t('Worked circuits', 'دواير محلولة')),

        page(html`<${Fig} name="ph-one-loop" head=${t('Collect the terms, then see the potential', 'اجمع الحدود، وبعدين شوف الجهد')} />`),

        page(html`
          <${H2}>${t('5.2 (B): where does the power go?', 'مثال 5.2 (B): القدرة راحت فين؟')}</${H2}>
          ${M("<span class=\"mw\"><math><msub><mi>P</mi><mn>1</mn></msub></math> <math><mrow><mrow></mrow><mo>=</mo><msup><mi>I</mi><mn class=\"tml-med-pad\">2</mn></msup><msub><mi>R</mi><mn>1</mn></msub></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.333</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mn>2</mn></msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>8.0</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>0.89</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">W</mi><mspace></mspace></mrow></mrow></math></span>", "<span class=\"mw\"><math><msub><mi>P</mi><mn>2</mn></msub></math> <math><mrow><mrow></mrow><mo>=</mo><msup><mi>I</mi><mn class=\"tml-med-pad\">2</mn></msup><msub><mi>R</mi><mn>2</mn></msub></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.333</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mn>2</mn></msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>10</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>1.1</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">W</mi><mspace></mspace></mrow></mrow></math></span>")}
          ${S('The 12 V battery delivers:', 'بطارية الـ 12 فولت بتدّي:')}
          ${M("<math><mrow><mi>P</mi><mo>=</mo><mi>I</mi><msub><mi>ε</mi><mn>2</mn></msub><mo>=</mo><mn>0.333</mn><mo>×</mo><mn>12</mn><mo>=</mo><mn>4</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">W</mi><mspace></mspace></mrow></mrow></math>")}
          ${S('Energy check ‡: the resistors take 0.89 + 1.11 = 2 W. The other 2 W go into the 6 V battery (0.333 × 6). It is being <b>charged</b>: the current is pushed through it from + to −.', 'مراجعة الطاقة ‡: المقاومتين بياخدوا 2 وات. والـ 2 وات التانيين رايحين لبطارية الـ 6 فولت. دي <b>بتتشحن</b>، لأن التيار داخلها من الموجب.')}
          <${Grow} />
          <${Box} kind="watch">${S('The book prints 0.87 W for P₁ because it rounds I to 0.33 first ‡. Keep 0.333 in the calculator.', 'الكتاب كاتب <bdi dir="ltr">0.87 W</bdi> لأنه قرّب التيار الأول ‡. خلّي <bdi dir="ltr">0.333</bdi> على الآلة.')}</${Box}>`),

        page(html`<${H2}>${t('One loop, two batteries', 'دايرة واحدة وبطاريتين')}</${H2}><${Box} kind="exam">${mq('b-52', /^Two batteries in one loop/)}</${Box}><${Box} kind="exam" title=${prac}>${pq('p-18', /both pushing the current clockwise/)}</${Box}>`),

        page(html`
          <${H2}>${t('Example 5.3: two batteries, one resistor', 'مثال 5.3: بطاريتين ومقاومة')}</${H2}>
          <${Svg} h=${146} label="12 volt and 2 ohm on the left, 6 volt and 2 ohm on the right, both feeding a 4 ohm resistor in the middle">
            ${Wire('M40 34H290V122H40ZM165 34V122')}${Bat(40, 84, 'u')}${tx(58, 89, '12 V')}${tx(22, 76, '+', 'm r')}${Bat(290, 84, 'u')}${tx(236, 89, '6 V')}${tx(308, 76, '+', 'm r')}${Res(84, 34)}${tx(84, 20, '2 Ω', 'm')}${Res(246, 34)}${tx(246, 20, '2 Ω', 'm')}${Res(165, 88, true)}${tx(179, 108, '4 Ω')}
            ${Dot(165, 34)}${Dot(165, 122)}${tx(165, 20, '(1)', 'm')}${tx(165, 140, '(2)', 'm')}${Arw(130, 50, 'r')}${tx(102, 55, 'I₁', 'k')}${Arw(200, 50, 'l')}${tx(216, 55, 'I₂', 'k')}${Arw(151, 74, 'd')}${tx(128, 79, 'I₃', 'k')}</${Svg}>
          ${Sol(['Node 1:', 'النقطة 1:', "<math><mrow><msub><mi>I</mi><mn>1</mn></msub><mo>+</mo><msub><mi>I</mi><mn>2</mn></msub><mo>=</mo><msub><mi>I</mi><mn>3</mn></msub><mspace width=\"1em\"></mspace><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>"], ['Loop 1, the right one, anticlockwise:', 'الـ loop اليمين، عكس عقارب الساعة:', "<math><mrow><mn>6</mn><mo>−</mo><mn>2</mn><msub><mi>I</mi><mn>2</mn></msub><mo>−</mo><mn>4</mn><msub><mi>I</mi><mn>3</mn></msub><mo>=</mo><mn>0</mn><mspace width=\"1em\"></mspace><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>2</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>"], ['Loop 2, the left one, clockwise:', 'الـ loop الشمال، مع عقارب الساعة:', "<math><mrow><mn>12</mn><mo>−</mo><mn>2</mn><msub><mi>I</mi><mn>1</mn></msub><mo>−</mo><mn>4</mn><msub><mi>I</mi><mn>3</mn></msub><mo>=</mo><mn>0</mn><mspace width=\"1em\"></mspace><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>3</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>"])}
          <${Grow} />
          <${Hand}>${t('Three unknowns, three equations.', 'تلات مجاهيل، تلات معادلات.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Example 5.3: solve', 'مثال 5.3: الحل')}</${H2}>
          ${Sol(['Put I₁ = I₃ − I₂ in (3):', 'عوّض بـ <bdi dir="ltr">I₁ = I₃ − I₂</bdi> في (3):', "<math><mrow><mn>12</mn><mo>−</mo><mn>2</mn><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msub><mi>I</mi><mn>3</mn></msub><mo>−</mo><msub><mi>I</mi><mn>2</mn></msub><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>−</mo><mn>4</mn><msub><mi>I</mi><mn>3</mn></msub><mo>=</mo><mn>0</mn></mrow></math>", "<math><mrow><mn>12</mn><mo>+</mo><mn>2</mn><msub><mi>I</mi><mn>2</mn></msub><mo>−</mo><mn>6</mn><msub><mi>I</mi><mn>3</mn></msub><mo>=</mo><mn>0</mn><mspace width=\"1em\"></mspace><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>4</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>"], ['Add (2) and (4). I₂ goes away:', 'اجمع (2) و (4)، هيروح I₂:', "<math><mrow><mn>18</mn><mo>−</mo><mn>10</mn><msub><mi>I</mi><mn>3</mn></msub><mo>=</mo><mn>0</mn></mrow></math>", "<math><mrow><msub><mi>I</mi><mn>3</mn></msub><mo>=</mo><mn>18</mn><mi>/</mi><mn>10</mn><mo>=</mo><mn>1.8</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">A</mi><mspace></mspace></mrow></mrow></math>"], ['Back in (2):', 'ارجع لـ (2):', "<math><mrow><msub><mi>I</mi><mn>2</mn></msub><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>6</mn><mo>−</mo><mn>4</mn><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1.8</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow><mn>2</mn></mfrac></mstyle><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>0.6</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">A</mi><mspace></mspace></mrow></mrow></math>"], ['Back in (3):', 'ارجع لـ (3):', "<math><mrow><msub><mi>I</mi><mn>1</mn></msub><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>12</mn><mo>−</mo><mn>4</mn><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1.8</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow><mn>2</mn></mfrac></mstyle><mo>=</mo><mn>2.4</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">A</mi><mspace></mspace></mrow></mrow></math>"], ['Check: 2.4 − 0.6 = 1.8.', 'راجع: <bdi dir="ltr">2.4 − 0.6 = 1.8</bdi>'])}
          <${Grow} />
          <${Box} kind="watch">${S('I₂ is negative: its real direction is opposite to the one chosen. The 12 V battery is charging the 6 V one ‡.', 'التيار I₂ سالب: اتجاهه الحقيقي عكس اللي اخترناه. بطارية الـ 12 بتشحن الـ 6 ‡.')}</${Box}>`),

        page(html`<${Fig} name="ph-two-batteries" head=${t('When does the second battery start to help?', 'إمتى البطارية التانية تبدأ تساعد؟')} />`),

        page(html`
          <${H2}>${t('Example 5.4: 14 V, 10 V, three resistors', 'مثال 5.4: 14 و 10 فولت وتلات مقاومات')}</${H2}>
          <${Svg} h=${174} label="Top branch e to f 14.0 volt with 4.0 ohm on the left side, middle branch b to c 10.0 volt and 6.0 ohm, bottom branch a to d 2.0 ohm">
            ${Wire('M46 30H284V146H46ZM46 88H284')}${Bat(165, 30, 'l')}${pm(149, 18, 181, 18)}${tx(194, 20, '14.0 V')}${Res(46, 59, true)}${tx(60, 64, '4.0 Ω')}${Bat(98, 88, 'r')}${pm(114, 78, 82, 78)}${tx(98, 116, '10.0 V', 'm')}${Res(172, 88)}${tx(172, 111, '6.0 Ω', 'm')}${Res(165, 146)}${tx(165, 167, '2.0 Ω', 'm')}
            ${[[46, 30, 'e', 28, 34], [284, 30, 'f', 292, 27], [46, 88, 'b', 28, 93], [284, 88, 'c', 292, 93], [46, 146, 'a', 28, 151], [284, 146, 'd', 292, 156]].map(([x, y, s, u, v]) => html`<g key=${s}>${Dot(x, y)}${tx(u, v, s, 'i')}</g>`)}
            ${Arw(228, 76, 'r')}${tx(228, 66, 'I₁', 'm k')}${Arw(300, 58, 'd')}${tx(308, 63, 'I₂', 'k')}${Arw(300, 118, 'd')}${tx(308, 123, 'I₃', 'k')}</${Svg}>
          ${Sol(['Junction c:', 'النقطة c:', "<math><mrow><msub><mi>I</mi><mn>1</mn></msub><mo>+</mo><msub><mi>I</mi><mn>2</mn></msub><mo>=</mo><msub><mi>I</mi><mn>3</mn></msub><mspace width=\"1em\"></mspace><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>"], ['Loop abcda:', 'لفّة abcda:', "<math><mrow><mn>10</mn><mo>−</mo><mn>6</mn><msub><mi>I</mi><mn>1</mn></msub><mo>−</mo><mn>2</mn><msub><mi>I</mi><mn>3</mn></msub><mo>=</mo><mn>0</mn><mspace width=\"1em\"></mspace><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>2</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>"], ['Loop efcbe (the book writes befcb, the same loop):', 'لفّة efcbe (الكتاب كاتبها befcb، وهي نفسها):', "<math><mrow><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>14</mn><mo>+</mo><mn>6</mn><msub><mi>I</mi><mn>1</mn></msub><mo>−</mo><mn>10</mn><mo>−</mo><mn>4</mn><msub><mi>I</mi><mn>2</mn></msub><mo>=</mo><mn>0</mn><mspace width=\"1em\"></mspace><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>3</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>"])}
          <${Grow} />
          <${Hand}>${t('Three loops here. Two are enough.', 'هنا تلاتة loops، واتنين كفاية.')}</${Hand}>`),

        page(html`<${Fig} name="ph-multiloop" head=${t('Where each sign came from', 'كل إشارة جت منين')} />`),

        page(html`
          <${H2}>${t('Example 5.4: solve', 'مثال 5.4: الحل')}</${H2}>
          ${Sol(['Put (1) in (2):', 'عوّض بـ (1) في (2):', "<math><mrow><mn>10</mn><mo>−</mo><mn>6</mn><msub><mi>I</mi><mn>1</mn></msub><mo>−</mo><mn>2</mn><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msub><mi>I</mi><mn>1</mn></msub><mo>+</mo><msub><mi>I</mi><mn>2</mn></msub><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mn>0</mn></mrow></math>", "<math><mrow><mn>10</mn><mo>−</mo><mn>8</mn><msub><mi>I</mi><mn>1</mn></msub><mo>−</mo><mn>2</mn><msub><mi>I</mi><mn>2</mn></msub><mo>=</mo><mn>0</mn><mspace width=\"1em\"></mspace><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>4</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>"], ['Divide (3) by 2:', 'اقسم (3) على 2:', "<math><mrow><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>12</mn><mo>+</mo><mn>3</mn><msub><mi>I</mi><mn>1</mn></msub><mo>−</mo><mn>2</mn><msub><mi>I</mi><mn>2</mn></msub><mo>=</mo><mn>0</mn><mspace width=\"1em\"></mspace><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>5</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>"], ['(4) minus (5):', 'اطرح (5) من (4):', "<math><mrow><mn>22</mn><mo>−</mo><mn>11</mn><msub><mi>I</mi><mn>1</mn></msub><mo>=</mo><mn>0</mn></mrow></math>", "<math><mrow><msub><mi>I</mi><mn>1</mn></msub><mo>=</mo><mn>2</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">A</mi><mspace></mspace></mrow></mrow></math>"], ['From (5), then (1):', 'من (5)، وبعدين (1):', "<math><mrow><mn>2</mn><msub><mi>I</mi><mn>2</mn></msub><mo>=</mo><mn>3</mn><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>2</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>−</mo><mn>12</mn><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>6</mn></mrow></math>", "<math><mrow><msub><mi>I</mi><mn>2</mn></msub><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>3</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">A</mi><mspace></mspace></mrow></mrow></math>", "<math><mrow><msub><mi>I</mi><mn>3</mn></msub><mo>=</mo><mn>2</mn><mo>−</mo><mn>3</mn><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>1</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">A</mi><mspace></mspace></mrow></mrow></math>"])}
          <${Grow} />
          <${Box} kind="watch">${S('Two negatives. This indicates <b>only</b> that I₂ and I₃ are opposite to the directions we chose. The sizes, 3 A and 1 A, are right.', 'اتنين سالب. ده معناه <b>بس</b> إن I₂ و I₃ عكس الاتجاه اللي اخترناه. المقدار 3 أمبير و 1 أمبير صح.')}</${Box}>`),

        page(html`
          <${Dumb} qa=${A ? [
            ['أبدأ اللفّة منين؟ وفي أنهي اتجاه؟', 'من أي نقطة وفي أي اتجاه. لو عكست الاتجاه كل الإشارات بتتقلب، والمعادلة هي هي.'],
            ['لو خمّنت السهم غلط؟', 'التيار هيطلع سالب وبس. متغيّرش حاجة في نص الحل.'],
            ['ليه مكتبتش الـ loop التالتة؟', 'لأن معادلتها بتيجي من جمع أو طرح الاتنين التانيين. مفيهاش معلومة جديدة ‡.'],
            ['البطارية ممكن ياخد منها التيار ولا يدخلها؟', 'ممكن يدخلها من الموجب، وساعتها <b>بتتشحن</b>. زي الـ 6 فولت في 5.2 و 5.3.']
          ] : [
            ['Where do I start a loop, and which way do I go?', 'Anywhere, either way. The other direction flips every sign, and that is the same equation.'],
            ['What if I guess an arrow wrong?', 'That current comes out negative, nothing more. Do not change anything in the middle of the solution.'],
            ['Why not write the third loop too?', 'Its equation is just the other two added or subtracted. It brings nothing new ‡.'],
            ['Can current go <i>into</i> a battery?', 'Yes, into its + plate. Then it is being <b>charged</b>, like the 6 V one in Examples 5.2 and 5.3.']
          ]} />`),

        page(html`
          <${H1}>${t('Now add a capacitor', 'دلوقتي زوّد مكثف')}</${H1}>
          <${Box} kind="exam" title=${t('Example 5.5: in two finals (January 2024/25 and January 2022/23)', 'مثال 5.5: جه في فاينل يناير 2024/25 ويناير 2022/23')}>${S('Under steady-state conditions, (a) find I₁, I₂ and I₃; (b) what is the charge on the capacitor?', 'في الحالة <b>steady</b>: (a) هات I₁ و I₂ و I₃. (b) الشحنة على المكثف كام؟')}</${Box}>
          <${Talk} who="table">${X('Four horizontal branches: 4.00 V on top, 3.00 Ω, 8.00 V, and at the bottom 3.00 V with 6.00 µF. A 5.00 Ω on the left side and one on the right. Looks horrible.', 'أربع فروع أفقية: 4 فولت فوق، وبعدها 3 أوم، وبعدها 8 فولت، وتحت 3 فولت مع مكثف 6 ميكرو. و 5 أوم على كل جنب. شكلها يخض.')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('Read "steady state". The capacitor is <b>full</b>, so I = 0 in its branch. Cover the bottom branch with your hand. What is left?', 'اقرا كلمة steady state. المكثف <b>مليان</b>، فتيار فرعه صفر. غطّي الفرع اللي تحت بإيدك. فاضل إيه؟')}</${Talk}>
          <${Talk} who="table">${X('Two loops and one junction rule. Like Example 5.4!', 'فاضل loop اتنين ومعادلة junction. زي مثال 5.4!')}</${Talk}>`),

        page(html`<${Fig} name="ph-steady-cap" head=${t('Currents first, the capacitor last', 'التيارات الأول، والمكثف في الآخر')} />`),

        page(html`
          <${H2}>${t('5.5 (a) on paper', 'مثال 5.5 (a) على الورق')}</${H2}>
          ${Sol(['Junction c, loop defcd, loop cfgbc:', 'النقطة c، وبعدها لفّة defcd ولفّة cfgbc:', "<math><mrow><msub><mi>I</mi><mn>1</mn></msub><mo>+</mo><msub><mi>I</mi><mn>2</mn></msub><mo>=</mo><msub><mi>I</mi><mn>3</mn></msub><mspace width=\"1em\"></mspace><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>", "<math><mrow><mn>4</mn><mo>−</mo><mn>3</mn><msub><mi>I</mi><mn>2</mn></msub><mo>−</mo><mn>5</mn><msub><mi>I</mi><mn>3</mn></msub><mo>=</mo><mn>0</mn><mspace width=\"1em\"></mspace><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>2</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>", "<math><mrow><mn>3</mn><msub><mi>I</mi><mn>2</mn></msub><mo>−</mo><mn>5</mn><msub><mi>I</mi><mn>1</mn></msub><mo>+</mo><mn>8</mn><mo>=</mo><mn>0</mn><mspace width=\"1em\"></mspace><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>3</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>"], ['Put I₁ = I₃ − I₂ in (3):', 'عوّض بـ <bdi dir="ltr">I₁ = I₃ − I₂</bdi> في (3):', "<math><mrow><mn>8</mn><msub><mi>I</mi><mn>2</mn></msub><mo>−</mo><mn>5</mn><msub><mi>I</mi><mn>3</mn></msub><mo>+</mo><mn>8</mn><mo>=</mo><mn>0</mn><mspace width=\"1em\"></mspace><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>4</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>"], ['(2) minus (4):', 'اطرح (4) من (2):', "<math><mrow><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>4</mn><mo>−</mo><mn>11</mn><msub><mi>I</mi><mn>2</mn></msub><mo>=</mo><mn>0</mn></mrow></math>", "<math><mrow><msub><mi>I</mi><mn>2</mn></msub><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>4</mn><mi>/</mi><mn>11</mn><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>0.364</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">A</mi><mspace></mspace></mrow></mrow></math>"], ['From (3), then (1):', 'من (3)، وبعدين (1):', "<math><mrow><msub><mi>I</mi><mn>1</mn></msub><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>8</mn><mo>+</mo><mn>3</mn><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>0.364</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow><mn>5</mn></mfrac></mstyle><mo>=</mo><mn>1.38</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">A</mi><mspace></mspace></mrow></mrow></math>", "<math><mrow><msub><mi>I</mi><mn>3</mn></msub><mo>=</mo><mn>1.38</mn><mo>−</mo><mn>0.364</mn><mo>=</mo><mn>1.02</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">A</mi><mspace></mspace></mrow></mrow></math>"])}
          <${Grow} />
          <${Box} kind="watch">${S('The slide loses the minus in 4/11 and writes "using I₂ = 0.364". These answers need <b>−0.364</b> ‡.', 'السلايد ناسي السالب في الكسر، وكاتب إنه عوّض بـ <bdi dir="ltr">0.364</bdi>. الأرقام دي محتاجة <bdi dir="ltr"><b>−0.364</b></bdi> ‡.')}</${Box}>`),

        page(html`
          <${H2}>${t('5.5 (b): the charge', 'مثال 5.5 (b): الشحنة')}</${H2}>
          ${S('First read the sign: I₂ is negative, so the real current in the 3.00 Ω flows <b>from c to f</b>.', 'الأول اقرا الإشارة: I₂ سالب، يعني التيار الحقيقي في الـ 3 أوم ماشي <b>من c لـ f</b>.')}
          ${S('Now walk the loop with the capacitor, bghab, clockwise. No current there, so only batteries and the capacitor count.', 'دلوقتي لفّ في اللفّة اللي فيها المكثف، bghab، مع عقارب الساعة. مفيش تيار، يبقى البطاريات والمكثف بس.')}
          ${M("<math><mrow><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>8.00</mn><mo>+</mo><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><msub><mi>V</mi><mrow><mi>c</mi><mi>a</mi><mi>p</mi></mrow></msub><mo>−</mo><mn>3.00</mn><mo>=</mo><mn>0</mn></mrow></math>", "<math><mrow><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><msub><mi>V</mi><mrow><mi>c</mi><mi>a</mi><mi>p</mi></mrow></msub><mo>=</mo><mn>11.0</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">V</mi><mspace></mspace></mrow></mrow></math>", "<math><mrow><mi>Q</mi><mo>=</mo><mi>C</mi><mspace width=\"0.1667em\"></mspace><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><msub><mi>V</mi><mrow><mi>c</mi><mi>a</mi><mi>p</mi></mrow></msub><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>6.00</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>11.0</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>", "<math><mrow><mi>Q</mi><mo>=</mo><mn>66.0</mn><mtext> </mtext><mi>μ</mi><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow></math>")}
          ${S('Any other loop with the capacitor gives the same. We need no sign convention for ΔV<sub>cap</sub>: the charge depends only on its <b>magnitude</b>.', 'أي لفّة تانية فيها المكثف هتدّي نفس الرقم. ومش محتاجين إشارة لجهد المكثف، لأن الشحنة بتعتمد على <b>المقدار</b> بس.')}
          <${Grow} />
          <${Hand} red=${true}>${t('Zero current does not mean zero voltage!', 'التيار صفر مش معناه إن الجهد صفر!')}</${Hand}>`),

        page(html`
          <${Svg} h=${140} label="Three branches between b on the left and a on the right: 8.0 volt and R1, 9.0 volt and R2, and R3 alone; all currents go to the right">
            ${Wire('M50 24H286V116H50ZM50 70H286')}${Bat(110, 24, 'r')}${tx(72, 17, '8.0 V', 'm')}${Res(190, 24)}${tx(190, 10, 'R₁', 'm')}${Bat(110, 70, 'r')}${tx(72, 63, '9.0 V', 'm')}${Res(190, 70)}${tx(190, 56, 'R₂', 'm')}${Res(190, 116)}${tx(190, 102, 'R₃', 'm')}
            ${Arw(244, 38, 'r')}${tx(260, 46, 'I₁', 'k')}${Arw(244, 84, 'r')}${tx(260, 92, 'I₂', 'k')}${Arw(244, 130, 'r')}${tx(260, 138, 'I₃', 'k')}${Dot(50, 70)}${Dot(286, 70)}${tx(34, 75, 'b', 'i')}${tx(294, 75, 'a', 'i')}${tx(124, 15, '+', 'm r')}${tx(124, 61, '+', 'm r')}</${Svg}>
          <div className="hf-phy6-d"><${Box} kind="exam">${mq('b-79', /junction rule at point b/)}</${Box}></div>`),

        page(html`
          <div className="hf-phy6-d hf-phy6-1"><${Box} kind="exam">${mq('b-80', /clockwise loop around the perimeter/)}</${Box}></div>
          ${S('Top, going right: − to +, then R₁ with its current. Bottom, going left: R₃ <b>against</b> its current.', 'فوق وإنت رايح يمين: من السالب للموجب، و R₁ مع تيارها. وتحت وإنت راجع: R₃ <b>عكس</b> تيارها.')}`),

        page(html`
          <${H1}>${t('RC: a circuit with a clock', 'دايرة RC: دايرة فيها زمن')}</${H1}>
          <${Svg} h=${128} label="A battery on the left, a capacitor on top, a resistor on the right and a switch at the bottom, all in series">
            ${Wire('M60 32H268V104H60Z')}${Bat(60, 72, 'u')}${tx(30, 77, 'ε', 'm i')}${tx(44, 62, '+', 'm r')}${Cpc(164, 32)}${tx(186, 22, 'C', 'i')}${Res(268, 68, true)}${tx(284, 73, 'R', 'i')}${Sw(164, 104)}${tx(164, 126, 'S', 'm i')}${Arw(108, 48, 'r')}${tx(124, 53, 'I', 'k i')}</${Svg}>
          ${S('Battery, capacitor, resistor and switch S, all in <b>series</b>. Closing S starts the charging. At every moment:', 'بطارية ومكثف ومقاومة ومفتاح S، كلهم <b>series</b>. تقفل S يبدأ الشحن. وفي أي لحظة:')}
          ${M("<math><mrow><msub><mi>V</mi><mi>R</mi></msub><mo>=</mo><mi>I</mi><mi>R</mi><mo separator=\"true\">,</mo><mspace width=\"2em\"></mspace><msub><mi>V</mi><mi>C</mi></msub><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mi>q</mi><mi>C</mi></mfrac></mstyle></mrow></math>", "<math><mrow><mi>ε</mi><mo>=</mo><msub><mi>V</mi><mi>C</mi></msub><mo>+</mo><msub><mi>V</mi><mi>R</mi></msub></mrow></math>")}
          <${Talk} who="elec">${X('At first the plates are empty and we run in. Then we crowd, and it gets harder to push one more in.', 'في الأول الألواح فاضية وبنجري عليها. وبعدين بنزحم، ويبقى صعب ندخّل واحد كمان.')}</${Talk}>`, t('Charging', 'الشحن')),

        page(html`
          <${H2}>${t('Start, middle, end', 'البداية والنص والنهاية')}</${H2}>
          ${TB('44px 1fr 1fr 1fr', A ? [['', '<bdi dir="ltr">t = 0</bdi>', 'مع الوقت', '<bdi dir="ltr">t = ∞</bdi>'], ['q', '0', 'بتزيد', '<bdi dir="ltr">Cε (max)</bdi>'], ['V<sub>C</sub>', '0', 'بيزيد', 'ε'], ['V<sub>R</sub>', 'ε', 'بيقل', '0'], ['I', '<bdi dir="ltr">ε/R (max)</bdi>', 'بيقل', '0']] : [['', 't = 0', 'as t increases', 't = ∞'], ['q', '0', 'goes up', 'Cε (max)'], ['V<sub>C</sub>', '0', 'goes up', 'ε'], ['V<sub>R</sub>', 'ε', 'goes down', '0'], ['I', 'ε/R (max)', 'goes down', '0']])}
          ${S('At t = 0 the empty capacitor has no voltage, so <b>all the emf is on the resistor</b>. At the end the capacitor has all of it, and nothing flows.', 'في البداية المكثف فاضي وجهده صفر، فالـ <b>emf كلها على المقاومة</b>. وفي الآخر المكثف واخدها كلها، ومفيش تيار.')}
          ${M("<math><mrow><msub><mi>Q</mi><mrow><mi>m</mi><mi>a</mi><mi>x</mi></mrow></msub><mo>=</mo><mi>C</mi><mi>ε</mi></mrow></math>")}
`),
        page(html`
          <${Box} kind="exam" title=${prac}>${pq('p-tf0', /moment the switch is closed/)}</${Box}>`),

        page(html`
          <${H2}>${t('Where the formula comes from', 'القانون جه منين')}</${H2}>
          ${Sol(['Put I = dq/dt in ε = V<sub>C</sub> + V<sub>R</sub>:', 'عوّض عن التيار بـ <bdi dir="ltr">dq/dt</bdi>:', "<math><mrow><mi>ε</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mi>q</mi><mi>C</mi></mfrac></mstyle><mo>+</mo><mi>R</mi><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mi>d</mi><mi>q</mi></mrow><mrow><mi>d</mi><mi>t</mi></mrow></mfrac></mstyle></mrow></math>"], ['Move everything to one side:', 'انقل كله في ناحية:', "<math><mrow><mi>R</mi><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mi>d</mi><mi>q</mi></mrow><mrow><mi>d</mi><mi>t</mi></mrow></mfrac></mstyle><mo>+</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mn>1</mn><mi>C</mi></mfrac></mstyle><mi>q</mi><mo>−</mo><mi>ε</mi><mo>=</mo><mn>0</mn></mrow></math>"], ['Its solution:', 'وحلها:', "<math><mrow><mi>q</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>t</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mi>C</mi><mi>ε</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">(</mo><mn>1</mn><mo>−</mo><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mi>t</mi><mi>/</mi><mi>R</mi><mi>C</mi></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">)</mo></mrow></mrow></math>", "<math><mrow><mi>q</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>t</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><msub><mi>Q</mi><mrow><mi>m</mi><mi>a</mi><mi>x</mi></mrow></msub><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">(</mo><mn>1</mn><mo>−</mo><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mi>t</mi><mi>/</mi><mi>R</mi><mi>C</mi></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">)</mo></mrow></mrow></math>"])}
          <${Grow} />
          <${Hand}>${t('Test it: t = 0 gives 0, t = ∞ gives Cε.', html`جرّبه: <bdi dir="ltr">t = 0</bdi> يدّي صفر، و <bdi dir="ltr">t = ∞</bdi> يدّي <bdi dir="ltr">Cε</bdi>`)}</${Hand}>`),

        page(html`
          <${H2}>${t('Voltages and current while charging', 'الجهود والتيار وقت الشحن')}</${H2}>
          ${M("<math><mrow><msub><mi>V</mi><mi>C</mi></msub><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mi>q</mi><mi>C</mi></mfrac></mstyle><mo>=</mo><mi>ε</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">(</mo><mn>1</mn><mo>−</mo><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mi>t</mi><mi>/</mi><mi>R</mi><mi>C</mi></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">)</mo></mrow></mrow></math>", "<math><mrow><msub><mi>V</mi><mi>R</mi></msub><mo>=</mo><mi>ε</mi><mo>−</mo><msub><mi>V</mi><mi>C</mi></msub><mo>=</mo><mi>ε</mi><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mi>t</mi><mi>/</mi><mi>R</mi><mi>C</mi></mrow></msup></mrow></math>", "<math><mrow><mi>I</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><msub><mi>V</mi><mi>R</mi></msub><mi>R</mi></mfrac></mstyle><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mi>ε</mi><mi>R</mi></mfrac></mstyle><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mi>t</mi><mi>/</mi><mi>R</mi><mi>C</mi></mrow></msup></mrow></math>")}
          ${S('Two families only. What <b>grows</b> (q, V<sub>C</sub>) has <b>1 − e</b>. What <b>dies away</b> (V<sub>R</sub>, I) has <b>e alone</b>.', 'عندك عيلتين بس. اللي <b>بيزيد</b> (الشحنة وجهد المكثف) فيه <bdi dir="ltr"><b>1 − e</b></bdi>. واللي <b>بيقل</b> (جهد المقاومة والتيار) فيه <b>الـ e لوحدها</b>.')}
          <${Grow} />
          <${Box} kind="watch">${S('"Find the <b>current</b> after 10 s" while charging needs e<sup>−t/RC</sup>, not 1 − e<sup>−t/RC</sup>.', 'لو السؤال عايز <b>التيار</b> وقت الشحن، استخدم <bdi dir="ltr">e<sup>−t/RC</sup></bdi> لوحدها، من غير الواحد.')}</${Box}>`),

        page(html`
          <${H1}>${t('The time constant τ', 'ثابت الزمن τ')}</${H1}>
          ${M("<math><mrow><mi>τ</mi><mo>=</mo><mi>R</mi><mi>C</mi></mrow></math>")}
          <${Def}>${X('τ is the time required for the charge to increase from zero to <b>63.2%</b> of its maximum.', 'الـ τ هو الزمن اللازم عشان الشحنة تزيد من صفر لـ <b>63.2%</b> من أقصى قيمة.')}</${Def}>
          ${M("<math><mrow><mi>q</mi><mo>=</mo><msub><mi>Q</mi><mrow><mi>m</mi><mi>a</mi><mi>x</mi></mrow></msub><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1</mn><mo>−</mo><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>1</mn></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mn>0.632</mn><mspace width=\"0.1667em\"></mspace><msub><mi>Q</mi><mrow><mi>m</mi><mi>a</mi><mi>x</mi></mrow></msub></mrow></math>")}
          ${S('The unit of RC is the <b>second</b>:', 'ووحدة RC هي <b>الثانية</b>:')}
          ${M("<math><mrow><mrow><mi mathvariant=\"normal\">Ω</mi><mspace></mspace></mrow><mo>⋅</mo><mrow><mi mathvariant=\"normal\">F</mi><mspace></mspace></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mi mathvariant=\"normal\">V</mi><mspace></mspace></mrow><mrow><mi mathvariant=\"normal\">A</mi><mspace></mspace></mrow></mfrac></mstyle><mo>⋅</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow><mrow><mi mathvariant=\"normal\">V</mi><mspace></mspace></mrow></mfrac></mstyle><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow><mrow><mi mathvariant=\"normal\">A</mi><mspace></mspace></mrow></mfrac></mstyle><mo>=</mo><mrow><mi mathvariant=\"normal\">s</mi><mspace></mspace></mrow></mrow></math>")}
          <${Grow} />
          <${Box} kind="watch">${S('The emf is <b>not</b> in τ: another battery, the same time constant. And MΩ × µF gives seconds directly.', 'الـ emf <b>مش</b> داخلة في τ: غيّر البطارية وثابت الزمن زي ما هو. والميجا أوم في الميكرو فاراد بيدّي ثواني على طول.')}</${Box}>`),

        page(html`<${Fig} name="ph-rc-charge" head=${t('Move the time. Then change R, then ε', 'حرّك الزمن. وبعدين غيّر R، وبعدها ε')} />`),

        two(t('Multiply, and ignore the volts', 'اضرب، وسيب الفولت'), mq('e-24', /6\.00 MΩ resistor/), mq('e-12', /^A 4 MΩ resistor/)),

        page(html`<div className="hf-phy6-d"><${Box} kind="exam">${mq('e-unit', /time constant RC has units/)}</${Box}></div>
          <${Box} kind="pencil" title=${t('Up or down while charging?', 'وقت الشحن: بيزيد ولا بيقل؟')}><${Sort} id="ud" bins=${A ? [['+', 'بيزيد'], ['−', 'بيقل'], ['=', 'ثابت']] : [['+', 'goes up'], ['−', 'goes down'], ['=', 'stays']]} items=${A ? [['الشحنة q', 0], ['التيار I', 1], ['جهد المكثف', 0], ['جهد المقاومة', 1], ['مجموع الجهدين', 2]] : [['The charge q', 0], ['The current I', 1], ['V<sub>C</sub>', 0], ['V<sub>R</sub>', 1], ['V<sub>C</sub> + V<sub>R</sub>', 2]]} /></${Box}>`),

        page(html`
          <${Svg} h=${118} label="A battery, five resistors in one line in series, and five capacitors side by side in parallel">
            ${Wire('M20 26H308V52M20 26V98H308V80M196 52H308M196 80H308')}${Bat(20, 64, 'u')}${[56, 104, 152, 200, 248].map(x => html`<g key=${x}>${Res(x, 26)}${tx(x, 12, 'R', 'm')}</g>`)}
            ${[196, 224, 252, 280, 308].map(x => html`<g key=${x}><path d=${`M${x} 52V80`} className="hf-phy6-w" /><rect x=${x - 4} y="63" width="8" height="6" className="hf-phy6-g" /><path d=${`M${x - 10} 63H${x + 10}M${x - 10} 69H${x + 10}`} stroke="var(--hf-k)" strokeWidth="2.4" /></g>`)}${tx(150, 71, 'five C', 'k')}</${Svg}>
          <div className="hf-phy6-d"><${Box} kind="exam">${mq('b-75', /five resistors has resistance R/)}</${Box}></div>
          ${S('Series resistors add: 5R. Parallel capacitors add: 5C. The bank\'s key says RC, and that is wrong ‡.', 'المقاومات series بتتجمع، والمكثفات parallel بتتجمع: <span class="ltr">τ = 5R × 5C = 25RC</span>مفتاح البنك كاتب RC، وده غلط ‡.')}`),

        page(html`
          <${H1}>${t('Discharging: no battery', 'التفريغ: من غير بطارية')}</${H1}>
          <${Svg} h=${112} label="A charged capacitor on top with its plus and minus plates marked, a resistor on the right and a switch at the bottom, with no battery">
            ${Wire('M70 34H258V94H70Z')}${Cpc(164, 34)}${pm(144, 26, 184, 26)}${tx(204, 24, 'C', 'i')}${Res(258, 64, true)}${tx(274, 69, 'R', 'i')}${Sw(164, 94)}${tx(190, 86, 'S', 'i')}${Arw(108, 50, 'l')}${tx(126, 55, 'I', 'k i')}</${Svg}>
          ${S('A charged capacitor, a resistor and a switch. The charge <b>decreases exponentially</b>:', 'مكثف مشحون ومقاومة ومفتاح. والشحنة <b>بتقل بشكل exponential</b>:')}
          ${M("<math><mrow><mi>q</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>t</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mi>C</mi><mi>ε</mi><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mi>t</mi><mi>/</mi><mi>R</mi><mi>C</mi></mrow></msup></mrow></math>", "<math><mrow><mi>q</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>t</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><msub><mi>Q</mi><mrow><mi>m</mi><mi>a</mi><mi>x</mi></mrow></msub><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mi>t</mi><mi>/</mi><mi>R</mi><mi>C</mi></mrow></msup></mrow></math>")}
          <${Grow} />
          <${Hand}>${t('No 1 − here. It starts full and empties.', html`مفيش <bdi dir="ltr">1 −</bdi> هنا. بيبدأ مليان ويفضى.`)}</${Hand}>`, t('Discharging', 'التفريغ')),

        page(html`
          <${H2}>${t('Voltages and current while discharging', 'الجهود والتيار وقت التفريغ')}</${H2}>
          ${M("<math><mrow><msub><mi>V</mi><mi>C</mi></msub><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mi>q</mi><mi>C</mi></mfrac></mstyle><mo>=</mo><mi>ε</mi><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mi>t</mi><mi>/</mi><mi>R</mi><mi>C</mi></mrow></msup></mrow></math>", "<math><mrow><msub><mi>V</mi><mi>R</mi></msub><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><msub><mi>V</mi><mi>C</mi></msub><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mi>ε</mi><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mi>t</mi><mi>/</mi><mi>R</mi><mi>C</mi></mrow></msup></mrow></math>", "<math><mrow><mi>I</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><msub><mi>V</mi><mi>R</mi></msub><mi>R</mi></mfrac></mstyle><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mi>ε</mi><mi>R</mi></mfrac></mstyle><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mi>t</mi><mi>/</mi><mi>R</mi><mi>C</mi></mrow></msup></mrow></math>")}
          ${S('No battery, so V<sub>C</sub> + V<sub>R</sub> = 0. The minus says: <b>opposite</b> to the charging current.', 'مفيش بطارية، فمجموع الجهدين صفر. والسالب معناه إن التيار <b>عكس</b> تيار الشحن.')}
          ${S('At t = τ the charge has decreased to 0.368 Q<sub>max</sub>. In one time constant the capacitor <b>loses 63.2%</b> of its initial charge. The size of the current starts at ε/R and is also at 36.8% after one τ.', 'بعد τ واحدة الشحنة بتبقى <bdi dir="ltr">0.368 Q<sub>max</sub></bdi>. يعني المكثف <b>بيخسر 63.2%</b> من شحنته الأولى. والتيار بيبدأ من <bdi dir="ltr">ε/R</bdi> وبعد τ بيبقى برضه 36.8% منها.')}
          <${Grow} />
          <${Box} kind="watch">${S('Read the verb. "How much is <b>left</b>?" is 36.8%. "How much is <b>lost</b>?" is 63.2%.', 'اقرا السؤال كويس. لو <b>الباقي</b> يبقى 36.8%. ولو <b>اللي راح</b> يبقى 63.2%.')}</${Box}>`),

        page(html`<${Fig} name="ph-rc-discharge" head=${t('What is left, what is lost', 'فاضل كام، وراح كام')} />`),

        page(html`
          <${Fireside} sub=${t('Tonight: Charging and Discharging (our chat)', 'الليلة: الشحن والتفريغ (حوار من عندنا)')} />
          <${Chat} names=${[t('Charging', 'الشحن'), t('Discharging', 'التفريغ')]} lines=${A ? [
            [0, 'بعد τ واحدة عندي <b>63.2%</b> من الشحنة.'], [1, 'وعندي بعد τ واحدة <b>فاضل 36.8%</b>.'],
            [0, 'يعني إنت خسرت كام؟'], [1, 'خسرت 63.2%. نفس رقمك، بس ده <b>اللي راح</b>.'],
            [0, 'قانوني فيه 1 ناقص الـ e.'], [1, 'وأنا الـ e لوحدها. أبسط منك.'],
            [0, 'بس التيار عندنا إحنا الاتنين بيقل.'], [1, 'أيوه، وبعد τ بيبقى 36.8% من أوله عند الاتنين. بس اتجاهي أنا بالعكس.'],
            [0, 'وأنا عندي بطارية.'], [1, 'وأنا عايش على اللي إنت خزّنته.']
          ] : [
            [0, 'After one τ I <b>have 63.2%</b> of the charge.'], [1, 'After one τ I <b>have 36.8% left</b>.'],
            [0, 'So how much did you lose?'], [1, '63.2%. Your number, but for me it is what is <b>gone</b>.'],
            [0, 'My formula has 1 − e.'], [1, 'Mine has e alone. Simpler.'],
            [0, 'The current dies away in both of us.'], [1, 'Yes, to 36.8% of its first value after one τ. But mine runs the other way.'],
            [0, 'And I have a battery.'], [1, 'I live on what you stored.']
          ]} />`),

        page(html`
          <${H2}>${t('The table worth memorizing', 'الجدول اللي يتحفظ')}</${H2}>
          ${TB('64px 1fr 1fr 1fr', [[t('At', 'عند'), t('Charging: q', 'شحن: q'), t('Charging: I', 'شحن: I'), t('Discharging: q', 'تفريغ: q')], ['<bdi dir="ltr">t = 0</bdi>', '0', '<bdi dir="ltr">ε/R</bdi>', '<bdi dir="ltr">Q</bdi>'], ['<bdi dir="ltr">t = RC</bdi>', '<bdi dir="ltr">0.632 Q</bdi>', '<bdi dir="ltr">0.368 ε/R</bdi>', '<bdi dir="ltr">0.368 Q</bdi>'], ['<bdi dir="ltr">t = 2RC</bdi>', '<bdi dir="ltr">0.865 Q</bdi>', '<bdi dir="ltr">0.135 ε/R</bdi>', '<bdi dir="ltr">0.135 Q</bdi>'], ['<bdi dir="ltr">t = ∞</bdi>', '<bdi dir="ltr">Q = Cε</bdi>', '0', '0']])}
          ${S('Q here means Q<sub>max</sub>.', 'حرف الـ Q هنا معناه أقصى شحنة.')}
          <${Box} kind="exam" title=${prac}>${pq('p-2rc', /80 µC discharges/)}</${Box}>`),

        page(html`
          <${H2}>${t('Time wanted? Use ln', 'عايز الزمن؟ استخدم ln')}</${H2}>
          ${S('Charging to a fraction f, then discharging to a fraction f:', 'الشحن لحد نسبة f، وتحته التفريغ لحد نسبة f:')}
          ${M("<math><mrow><mi>t</mi><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mi>R</mi><mi>C</mi><mrow><mspace width=\"0.1667em\"></mspace><mi>ln</mi><mo>⁡</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1</mn><mo>−</mo><mi>f</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>", "<math><mrow><mi>t</mi><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mi>R</mi><mi>C</mi><mrow><mspace width=\"0.1667em\"></mspace><mi>ln</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>f</mi></mrow></math>")}
          <${Box} kind="pencil" title=${t('Sheet 5, Q7', 'شيت 5 س7')}>${S('A capacitor is charged to 60.0% of its maximum value in 0.9 s. Time constant?', 'مكثف وصل <bdi dir="ltr">60.0%</bdi> من أقصى شحنة في <bdi dir="ltr">0.9 s</bdi>. ثابت الزمن؟')}</${Box}>
          ${M("<math><mrow><mn>0.600</mn><mo>=</mo><mn>1</mn><mo>−</mo><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>0.900</mn><mi>/</mi><mi>R</mi><mi>C</mi></mrow></msup></mrow></math>", "<math><mrow><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>0.900</mn><mi>/</mi><mi>R</mi><mi>C</mi></mrow></msup><mo>=</mo><mn>0.400</mn></mrow></math>", "<span class=\"mw\"><math><mrow><mi>R</mi><mi>C</mi></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>0.900</mn></mrow><mrow><mrow><mi>ln</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mn>0.400</mn></mrow></mfrac></mstyle></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>0.982</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">s</mi><mspace></mspace></mrow></mrow></math></span>")}
          <${Grow} />
          <${Box} kind="brain">${S('The book\'s sheet says 50.0% in 0.800 s. RC?', 'شيت الكتاب فيه <bdi dir="ltr">50.0%</bdi> في <bdi dir="ltr">0.800 s</bdi>. ثابت الزمن؟')}<${Reveal} id="ln5"><${Hand}><bdi dir="ltr">0.800 / ln 2 = 1.15 s</bdi></${Hand}></${Reveal}></${Box}>`),

        page(html`<${H2}>${t('Charge for a while', 'شحن لمدة')}</${H2}><${Box} kind="exam">${mq('b-60', /charged to 60 %/)}</${Box}><${Box} kind="exam" title=${prac}>${pq('p-155', /uncharged 40 µF/)}</${Box}>`),

        page(html`
          <${H2}>${t('Example 5.6: the three standard questions', 'مثال 5.6: التلات أسئلة المعتادة')}</${H2}>
          ${S('An uncharged capacitor and a resistor in series with ε = 9 V. C = 20 µF, R = 100 Ω. Find (a) the time constant, (b) the maximum charge, (c) the charge one time constant after the battery is connected.', 'مكثف فاضي ومقاومة series مع بطارية: <span class="ltr">ε = 9 V,  C = 20 µF,  R = 100 Ω</span>هات (a) ثابت الزمن، (b) أقصى شحنة، (c) الشحنة بعد ثابت زمن واحد.')}
          ${Sol(['Time constant:', 'ثابت الزمن:', "<math><mrow><mi>τ</mi><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>100</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>20</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>6</mn></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>", "<math><mrow><mi>τ</mi><mo>=</mo><mn>2.00</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>3</mn></mrow></msup><mtext> </mtext><mrow><mi mathvariant=\"normal\">s</mi><mspace></mspace></mrow><mo>=</mo><mn>2.00</mn><mtext> </mtext><mpadded lspace=\"0\"><mi>ms</mi></mpadded></mrow></math>"], ['Maximum charge:', 'أقصى شحنة:', "<math><mrow><msub><mi>Q</mi><mrow><mi>m</mi><mi>a</mi><mi>x</mi></mrow></msub><mo>=</mo><mi>C</mi><mi>ε</mi><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>20</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>6</mn></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>9</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>", "<math><mrow><msub><mi>Q</mi><mrow><mi>m</mi><mi>a</mi><mi>x</mi></mrow></msub><mo>=</mo><mn>1.8</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>4</mn></mrow></msup><mtext> </mtext><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow></math>"], ['At t = RC:', 'عند <bdi dir="ltr">t = RC</bdi>:', "<math><mrow><mi>q</mi><mo>=</mo><msub><mi>Q</mi><mrow><mi>m</mi><mi>a</mi><mi>x</mi></mrow></msub><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1</mn><mo>−</mo><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>1</mn></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>", "<math><mrow><mi>q</mi><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1.8</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>4</mn></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.632</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>", "<math><mrow><mi>q</mi><mo>=</mo><mn>1.14</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>4</mn></mrow></msup><mtext> </mtext><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow></math>"])}`, t('Worked RC circuits', 'دواير RC محلولة')),

        page(html`
          <${H2}>${t('The last slide = Sheet 5, Q6', 'آخر سلايد = شيت 5 س6')}</${H2}>
          <${Svg} h=${112} label="One loop: R in the top wire, C on the left side, the battery and the switch in the bottom wire">
            ${Wire('M60 28H268V84H60Z')}${Res(164, 28)}${tx(164, 14, 'R = 1.00 MΩ', 'm')}${Cpc(60, 56, true)}${tx(80, 61, '5.00 µF')}${Bat(124, 84, 'r')}${tx(124, 109, '30.0 V', 'm')}${Sw(212, 84)}${tx(212, 105, 'S', 'm i')}</${Svg}>
          ${Sol(['Time constant:', 'ثابت الزمن:', "<span class=\"mw\"><math><mrow><mi>R</mi><mi>C</mi></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1.00</mn><mo>×</mo><msup><mn>10</mn><mn>6</mn></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>5.00</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>6</mn></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>5.00</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">s</mi><mspace></mspace></mrow></mrow></math></span>"], ['Maximum charge after S is closed:', 'أقصى شحنة بعد قفل S:', "<span class=\"mw\"><math><mi>Q</mi></math> <math><mrow><mrow></mrow><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>5.00</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>6</mn></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>30.0</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>150</mn><mtext> </mtext><mi>μ</mi><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow></math></span>"], ['Current in the resistor at 10.0 s:', 'تيار المقاومة عند <bdi dir="ltr">10.0 s</bdi>:', "<span class=\"mw\"><math><mi>I</mi></math> <math><mrow><mrow></mrow><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mn>30.0</mn><mrow><mn>1.00</mn><mo>×</mo><msup><mn>10</mn><mn>6</mn></msup></mrow></mfrac></mstyle><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>10.0</mn><mi>/</mi><mn>5.00</mn></mrow></msup></mrow></math></span>", "<span class=\"mw\"><math><mi>I</mi></math> <math><mrow><mrow></mrow><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>30.0</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.1353</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>4.06</mn><mtext> </mtext><mi>μ</mi><mrow><mi mathvariant=\"normal\">A</mi><mspace></mspace></mrow></mrow></math></span>"])}
          <${Grow} />
          <${Box} kind="watch">${S('The exponent is −2, without a unit. And the slide writes the unit of C in (b) as C; it is <b>F</b> ‡.', 'الأس هنا <bdi dir="ltr">−2</bdi> ومن غير وحدة. والسلايد كاتب وحدة السعة C، والصح <b>F</b> ‡.')}</${Box}>`),

        page(html`<${H2}>${t('Your turn with that circuit', 'دورك على نفس الدايرة')}</${H2}><${Box} kind="exam">${mq('s-406', /10\.0 s after the switch/)}</${Box}>
          <${Box} kind="brain">${S('Two more, with 1.00 MΩ, 5.00 µF, 30.0 V: (1) the current at 5.00 s; (2) the charge at 10.0 s.', 'اتنين كمان على نفس الأرقام: التيار عند <bdi dir="ltr">5.00 s</bdi>، والشحنة عند <bdi dir="ltr">10.0 s</bdi>.')}
            <${Reveal} id="more">${M("<math><mrow><mn>30.0</mn><mspace width=\"0.1667em\"></mspace><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>1</mn></mrow></msup><mo>=</mo><mn>11.0</mn><mtext> </mtext><mi>μ</mi><mrow><mi mathvariant=\"normal\">A</mi><mspace></mspace></mrow></mrow></math>", "<math><mrow><mn>150</mn><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1</mn><mo>−</mo><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>2</mn></mrow></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mn>130</mn><mtext> </mtext><mi>μ</mi><mrow><mi mathvariant=\"normal\">C</mi><mspace></mspace></mrow></mrow></math>")}</${Reveal}></${Box}>`),

        page(html`<${Fig} name="ph-bridge" head=${t('Example 5.7: a capacitor in a bridge', 'مثال 5.7: مكثف في نص قنطرة')} />`),

        page(html`
          <${H2}>${t('5.7 (a): the voltage on the capacitor', 'مثال 5.7 (a): جهد المكثف')}</${H2}>
          ${S('10.0 V feeds two arms: 1.00 Ω then 4.00 Ω through a, and 8.00 Ω then 2.00 Ω through b. 1.00 µF joins a and b, connected for a <b>long time</b>.', 'بطارية 10 فولت على دراعين: 1 أوم وبعدها 4 أوم والنقطة a بينهم، و 8 أوم وبعدها 2 أوم والنقطة b بينهم. ومكثف 1 ميكرو بين a و b من <b>وقت طويل</b>.')}
          ${Sol(['No current in the full capacitor. Two arms in parallel:', 'المكثف مليان ومفيهوش تيار. الدراعين parallel:', "<math><mrow><msub><mi>R</mi><mrow><mi>e</mi><mi>q</mi></mrow></msub><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>10</mn><mo>×</mo><mn>5</mn></mrow><mrow><mn>10</mn><mo>+</mo><mn>5</mn></mrow></mfrac></mstyle><mo>=</mo><mn>3.33</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">Ω</mi><mspace></mspace></mrow></mrow></math>", "<math><mrow><mi>I</mi><mo>=</mo><mn>10</mn><mi>/</mi><mn>3.33</mn><mo>=</mo><mn>3</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">A</mi><mspace></mspace></mrow></mrow></math>"], ['Current in each arm:', 'تيار كل دراع:', "<math><mrow><msub><mi>I</mi><mrow><mi>l</mi><mi>e</mi><mi>f</mi><mi>t</mi></mrow></msub><mo>=</mo><mn>10</mn><mi>/</mi><mn>5</mn><mo>=</mo><mn>2</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">A</mi><mspace></mspace></mrow></mrow></math>", "<math><mrow><msub><mi>I</mi><mrow><mi>r</mi><mi>i</mi><mi>g</mi><mi>h</mi><mi>t</mi></mrow></msub><mo>=</mo><mn>10</mn><mi>/</mi><mn>10</mn><mo>=</mo><mn>1</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">A</mi><mspace></mspace></mrow></mrow></math>"], ['Voltages: 1 Ω 2 V, 4 Ω 8 V, 8 Ω 8 V, 2 Ω 2 V.', 'الجهود: الـ 1 أوم عليها 2، والـ 4 عليها 8، والـ 8 عليها 8، والـ 2 عليها 2 فولت.'], ['From a up to the top, then down to b:', 'من a اطلع لفوق، وانزل لـ b:', "<math><mrow><msub><mi>V</mi><mi>a</mi></msub><mo>+</mo><mn>2</mn><mo>−</mo><mn>8</mn><mo>−</mo><msub><mi>V</mi><mi>b</mi></msub><mo>=</mo><mn>0</mn></mrow></math>", "<math><mrow><msub><mi>V</mi><mi>a</mi></msub><mo>−</mo><msub><mi>V</mi><mi>b</mi></msub><mo>=</mo><mn>6</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">V</mi><mspace></mspace></mrow></mrow></math>"])}
`),

        page(html`
          <${H2}>${t('5.7 (b): discharge to one tenth', 'مثال 5.7 (b): التفريغ للعُشر')}</${H2}>
          ${S('The battery is disconnected. How long until the voltage is <b>one tenth</b> of its initial value?', 'فصلنا البطارية. ياخد قد إيه لحد ما الجهد يبقى <b>عُشر</b> قيمته الأولى؟')}
          ${Sol(['The capacitor sees two paths from a to b, in parallel ‡:', 'المكثف شايف طريقين parallel من a لـ b ‡:', "<math><mrow><mn>1</mn><mo>+</mo><mn>8</mn><mo>=</mo><mn>9</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">Ω</mi><mspace></mspace></mrow></mrow></math>", "<math><mrow><mn>4</mn><mo>+</mo><mn>2</mn><mo>=</mo><mn>6</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">Ω</mi><mspace></mspace></mrow></mrow></math>", "<math><mrow><mi>R</mi><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mrow><mn>9</mn><mo>×</mo><mn>6</mn></mrow><mrow><mn>9</mn><mo>+</mo><mn>6</mn></mrow></mfrac></mstyle><mo>=</mo><mn>3.6</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">Ω</mi><mspace></mspace></mrow></mrow></math>"], ['Time constant:', 'ثابت الزمن:', "<math><mrow><mi>R</mi><mi>C</mi><mo>=</mo><mn>3.6</mn><mo>×</mo><mn>1.00</mn><mo>×</mo><msup><mn>10</mn><mrow><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mn>6</mn></mrow></msup><mo>=</mo><mn>3.6</mn><mtext> </mtext><mi>μ</mi><mrow><mi mathvariant=\"normal\">s</mi><mspace></mspace></mrow></mrow></math>"], ['One tenth left:', 'فاضل العُشر:', "<math><mrow><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mn>1</mn><mn>10</mn></mfrac></mstyle><mo>=</mo><msup><mi>e</mi><mrow class=\"tml-sml-pad\"><mo form=\"prefix\" stretchy=\"false\" lspace=\"0em\" rspace=\"0em\">−</mo><mi>t</mi><mi>/</mi><mi>R</mi><mi>C</mi></mrow></msup></mrow></math>", "<math><mrow><mi>t</mi><mo>=</mo><mi>R</mi><mi>C</mi><mrow><mspace width=\"0.1667em\"></mspace><mi>ln</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mn>10</mn><mo>=</mo><mn>3.6</mn><mo>×</mo><mn>2.303</mn></mrow></math>", "<math><mrow><mi>t</mi><mo>=</mo><mn>8.29</mn><mtext> </mtext><mi>μ</mi><mrow><mi mathvariant=\"normal\">s</mi><mspace></mspace></mrow></mrow></math>"])}
          <${Grow} />
          <${Box} kind="watch">${S('The 3.33 Ω of part (a) is what the <b>battery</b> sees. The discharge needs what the <b>capacitor</b> sees: 3.6 Ω. The book uses it without showing it ‡.', 'الـ 3.33 أوم دي اللي <b>البطارية</b> شايفاها. التفريغ عايز اللي <b>المكثف</b> شايفه: 3.6 أوم. والكتاب استخدمها من غير ما يوضح ‡.')}</${Box}>`),

        page(html`
          <${H1}>${t('Sheet 5, solved', 'شيت 5 محلول')}</${H1}>
          ${S('<b>Q1</b> (also the final of January 2025/26). The ammeter reads 2.00 A. Find I₁, I₂ and ε.', '<b>س1</b> (وجه كمان في فاينل يناير 2025/26). الأميتر بيقرا <bdi dir="ltr">2.00 A</bdi>. هات I₁ و I₂ و ε.')}
          ${Ammeter('7.00 Ω', '5.00 Ω', '2.00 Ω')}
          ${Sol(['Upper loop, one unknown only:', 'الـ loop اللي فوق، فيها مجهول واحد:', "<span class=\"mw\"><math><mrow><mn>15.0</mn><mo>−</mo><mn>7.00</mn><msub><mi>I</mi><mn>1</mn></msub><mo>−</mo><mn>5.00</mn><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>2.00</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>0</mn></mrow></math></span>", "<math><mrow><msub><mi>I</mi><mn>1</mn></msub><mo>=</mo><mn>5.00</mn><mi>/</mi><mn>7.00</mn><mo>=</mo><mn>0.714</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">A</mi><mspace></mspace></mrow></mrow></math>"], ['Junction on the left:', 'النقطة الشمال:', "<math><mrow><msub><mi>I</mi><mn>2</mn></msub><mo>=</mo><mn>2.00</mn><mo>−</mo><mn>0.714</mn><mo>=</mo><mn>1.29</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">A</mi><mspace></mspace></mrow></mrow></math>"], ['Lower loop:', 'الـ loop اللي تحت:', "<span class=\"mw\"><math><mrow><mi>ε</mi><mo>−</mo><mn>2.00</mn><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1.29</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>−</mo><mn>5.00</mn><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>2.00</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>0</mn></mrow></math></span>", "<math><mrow><mi>ε</mi><mo>=</mo><mn>12.6</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">V</mi><mspace></mspace></mrow></mrow></math>"])}`, t('Sheet 5', 'شيت 5')),

        page(html`
          <${H2}>${t('Same circuit, other numbers', 'نفس الدايرة بأرقام تانية')}</${H2}>
          <${Box} kind="exam" title=${t('Final, August 2022/23', 'فاينل أغسطس 2022/23')}>${S('The ammeter reads <b>3.00 A</b>. Find I₁, I₂ and ε.', 'الأميتر بيقرا <bdi dir="ltr"><b>3.00 A</b></bdi>. هات I₁ و I₂ و ε.')}</${Box}>
          ${Ammeter('5.00 Ω', '4.00 Ω', '1.00 Ω')}
          <${Reveal} id="am3" label=${t('Solved it? Compare', 'حليتها؟ قارن')}>${M("<span class=\"mw\"><math><mrow><mn>15.0</mn><mo>−</mo><mn>5.00</mn><msub><mi>I</mi><mn>1</mn></msub><mo>−</mo><mn>4.00</mn><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>3.00</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>0</mn></mrow></math></span>", "<math><mrow><msub><mi>I</mi><mn>1</mn></msub><mo>=</mo><mn>0.600</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">A</mi><mspace></mspace></mrow></mrow></math>", "<math><mrow><msub><mi>I</mi><mn>2</mn></msub><mo>=</mo><mn>3.00</mn><mo>−</mo><mn>0.600</mn><mo>=</mo><mn>2.40</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">A</mi><mspace></mspace></mrow></mrow></math>", "<span class=\"mw\"><math><mi>ε</mi></math> <math><mrow><mrow></mrow><mo>=</mo><mn>1.00</mn><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>2.40</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>+</mo><mn>12.0</mn></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>14.4</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">V</mi><mspace></mspace></mrow></mrow></math></span>")}</${Reveal}>
          <${Grow} />
          <${Hand} red=${true}>${t('An ammeter gives you a current. Start with its loop.', 'الأميتر مدّيك تيار جاهز. ابدأ باللفّة بتاعته.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Q2: three vertical branches', 'س2: تلات فروع رأسية')}</${H2}>
          <${Svg} h=${196} label="Left branch 8.00 ohm, middle branch 5.00 ohm, 1.00 ohm and 4.00 volt, right branch 1.00 ohm and 12.0 volt, with 3.00 ohm in the top wire">
            ${Wire('M50 30H284V182H50ZM156 30V182')}${Res(50, 110, true)}${tx(64, 115, '8.00 Ω')}${Res(156, 68, true)}${tx(170, 73, '5.00 Ω')}${Res(156, 114, true)}${tx(170, 119, '1.00 Ω')}${Bat(156, 156, 'u')}${tx(174, 161, '4.00 V')}${tx(136, 147, '+', 'm r')}
            ${Res(222, 30)}${tx(222, 16, '3.00 Ω', 'm')}${Res(284, 80, true)}${tx(270, 98, '1.00 Ω', 'e')}${Bat(284, 142, 'u')}${tx(266, 139, '12.0 V', 'e')}${tx(300, 134, '+', 'm r')}
            ${Arw(34, 66, 'd')}${tx(12, 71, 'I₁', 'k')}${Arw(140, 52, 'd')}${tx(116, 57, 'I₂', 'k')}${Arw(300, 60, 'u')}${tx(308, 65, 'I₃', 'k')}</${Svg}>
          ${Sol(['Junction:', 'الـ junction:', "<math><mrow><msub><mi>I</mi><mn>3</mn></msub><mo>=</mo><msub><mi>I</mi><mn>1</mn></msub><mo>+</mo><msub><mi>I</mi><mn>2</mn></msub></mrow></math>"], ['Right loop. Add up what is in one branch: 3 + 1 = 4 and 5 + 1 = 6.', 'الـ loop اليمين. اجمع مقاومات كل فرع: 4 و 6 أوم.', "<span class=\"mw\"><math><mrow><mn>12.0</mn><mo>−</mo><mn>4.00</mn><msub><mi>I</mi><mn>3</mn></msub><mo>−</mo><mn>6.00</mn><msub><mi>I</mi><mn>2</mn></msub><mo>−</mo><mn>4.00</mn></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>0</mn></mrow></math></span>"], ['Left loop:', 'الـ loop الشمال:', "<math><mrow><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>6.00</mn><msub><mi>I</mi><mn>2</mn></msub><mo>−</mo><mn>4.00</mn><mo>+</mo><mn>8.00</mn><msub><mi>I</mi><mn>1</mn></msub><mo>=</mo><mn>0</mn></mrow></math>"])}`),

        page(html`
          <${H2}>${t('Q2: solve', 'س2: الحل')}</${H2}>
          ${Sol(['Put I₃ = I₁ + I₂ in the right loop:', 'عوّض عن I₃ في الـ loop اليمين:', "<math><mrow><mn>8</mn><mo>=</mo><mn>4</mn><msub><mi>I</mi><mn>1</mn></msub><mo>+</mo><mn>10</mn><msub><mi>I</mi><mn>2</mn></msub></mrow></math>"], ['The left loop gives:', 'الـ loop الشمال بتدّي:', "<math><mrow><msub><mi>I</mi><mn>2</mn></msub><mo>=</mo><mn>1.33</mn><msub><mi>I</mi><mn>1</mn></msub><mo>−</mo><mn>0.667</mn></mrow></math>"], ['Together:', 'الاتنين مع بعض:', "<math><mrow><mn>8</mn><mo>=</mo><mn>4</mn><msub><mi>I</mi><mn>1</mn></msub><mo>+</mo><mn>13.3</mn><msub><mi>I</mi><mn>1</mn></msub><mo>−</mo><mn>6.67</mn></mrow></math>", "<math><mrow><msub><mi>I</mi><mn>1</mn></msub><mo>=</mo><mstyle displaystyle=\"true\" scriptlevel=\"0\"><mfrac><mn>14.7</mn><mn>17.3</mn></mfrac></mstyle><mo>=</mo><mn>0.846</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">A</mi><mspace></mspace></mrow></mrow></math>"], ['The others:', 'الباقي:', "<math><mrow><msub><mi>I</mi><mn>2</mn></msub><mo>=</mo><mn>0.462</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">A</mi><mspace></mspace></mrow></mrow></math>", "<math><mrow><msub><mi>I</mi><mn>3</mn></msub><mo>=</mo><mn>1.31</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">A</mi><mspace></mspace></mrow></mrow></math>"])}
          ${S('All positive: I₁ and I₂ really go down, and I₃ goes up.', 'كلهم موجب: I₁ و I₂ نازلين فعلًا، و I₃ طالع.')}
          <${Grow} />
          <${Hand}>${t('Check: 0.846 + 0.462 = 1.31', html`<bdi dir="ltr">0.846 + 0.462 = 1.31</bdi> تمام`)}</${Hand}>`),

        page(html`
          <${H2}>${t('Q3: volts, kilohms, milliamps', 'س3: فولت وكيلو أوم ومللي أمبير')}</${H2}>
          <${Svg} h=${172} label="Three batteries 70.0, 60.0 and 80.0 volt with their plus plates up, R1 in the bottom wire, R2 under the 60 volt battery and R3 in the top wire">
            ${Wire('M46 34H284V142H46ZM160 34V142')}${Bat(46, 84, 'u')}${tx(62, 89, '70.0 V')}${Bat(160, 62, 'u')}${tx(176, 67, '60.0 V')}${Res(160, 110, true)}${tx(174, 115, '3.00 kΩ')}${Bat(284, 84, 'u')}${tx(268, 89, '80.0 V', 'e')}${Res(222, 34)}${tx(222, 20, '4.00 kΩ', 'm')}${Res(103, 142)}${tx(103, 166, '2.00 kΩ', 'm')}
            ${[[46, 34, 'b', 34, 28], [160, 34, 'c', 156, 24], [284, 34, 'd', 290, 28], [46, 142, 'a', 32, 158], [160, 142, 'f', 158, 162], [284, 142, 'e', 288, 160]].map(([x, y, s, u, v]) => html`<g key=${s}>${Dot(x, y)}${tx(u, v, s, 'i')}</g>`)}
            ${Arw(30, 62, 'u')}${tx(6, 67, 'I₁', 'k')}${Arw(144, 96, 'd')}${tx(120, 101, 'I₂', 'k')}${Arw(300, 62, 'u')}${tx(308, 67, 'I₃', 'k')}</${Svg}>
          ${Sol(['Junction c, then the left and the right loop:', 'النقطة c، وبعدها الـ loop الشمال واليمين:', "<math><mrow><msub><mi>I</mi><mn>2</mn></msub><mo>=</mo><msub><mi>I</mi><mn>1</mn></msub><mo>+</mo><msub><mi>I</mi><mn>3</mn></msub></mrow></math>", "<math><mrow><mn>70</mn><mo>−</mo><mn>60</mn><mo>−</mo><mn>3</mn><msub><mi>I</mi><mn>2</mn></msub><mo>−</mo><mn>2</mn><msub><mi>I</mi><mn>1</mn></msub><mo>=</mo><mn>0</mn></mrow></math>", "<math><mrow><mn>80</mn><mo>−</mo><mn>4</mn><msub><mi>I</mi><mn>3</mn></msub><mo>−</mo><mn>60</mn><mo>−</mo><mn>3</mn><msub><mi>I</mi><mn>2</mn></msub><mo>=</mo><mn>0</mn></mrow></math>"])}
          <${Grow} />
          <${Hand}>${t('V and kΩ give mA. No powers of ten.', 'فولت مع كيلو أوم يدّوا مللي أمبير على طول.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Q3: the answers', 'س3: الإجابات')}</${H2}>
          ${Sol(['Write I₁ and I₃ with I₂:', 'اكتب I₁ و I₃ بدلالة I₂:', "<math><mrow><msub><mi>I</mi><mn>1</mn></msub><mo>=</mo><mn>5</mn><mo>−</mo><mn>1.5</mn><msub><mi>I</mi><mn>2</mn></msub></mrow></math>", "<math><mrow><msub><mi>I</mi><mn>3</mn></msub><mo>=</mo><mn>5</mn><mo>−</mo><mn>0.75</mn><msub><mi>I</mi><mn>2</mn></msub></mrow></math>"], ['Add them:', 'اجمعهم:', "<math><mrow><msub><mi>I</mi><mn>2</mn></msub><mo>=</mo><mn>10</mn><mo>−</mo><mn>2.25</mn><msub><mi>I</mi><mn>2</mn></msub></mrow></math>", "<math><mrow><msub><mi>I</mi><mn>2</mn></msub><mo>=</mo><mn>10</mn><mi>/</mi><mn>3.25</mn><mo>=</mo><mn>3.08</mn><mtext> </mtext><mpadded lspace=\"0\"><mi>mA</mi></mpadded></mrow></math>"], ['Then:', 'وبعدين:', "<math><mrow><msub><mi>I</mi><mn>1</mn></msub><mo>=</mo><mn>0.385</mn><mtext> </mtext><mpadded lspace=\"0\"><mi>mA</mi></mpadded></mrow></math>", "<math><mrow><msub><mi>I</mi><mn>3</mn></msub><mo>=</mo><mn>2.69</mn><mtext> </mtext><mpadded lspace=\"0\"><mi>mA</mi></mpadded></mrow></math>"], ['(b) Go down from c to f: + to − in the battery, then with the current in R₂.', 'الجزء (b): انزل من c لـ f. البطارية من الموجب للسالب، والمقاومة مع التيار:', "<math><mrow><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><msub><mi>V</mi><mrow><mi>c</mi><mi>f</mi></mrow></msub><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>60.0</mn><mo>−</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>3.08</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>3.00</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math>", "<math><mrow><mrow><mi mathvariant=\"normal\">Δ</mi><mspace></mspace></mrow><msub><mi>V</mi><mrow><mi>c</mi><mi>f</mi></mrow></msub><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>69.2</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">V</mi><mspace></mspace></mrow></mrow></math>"])}
          ${S('The potential difference is 69.2 V, and <b>c is at the higher potential</b>.', 'فرق الجهد <bdi dir="ltr">69.2 V</bdi>، والنقطة <b>c هي الأعلى</b>.')}
          <${Grow} />
          <${Box} kind="watch">${S('In the sheet\'s <b>solution</b> figure the letters e and f are exchanged. Follow the question\'s figure ‡.', 'رسمة <b>الحل</b> في الشيت مبدّلة الحرفين e و f. امشي على رسمة السؤال ‡.')}</${Box}>`),

        page(html`<${H2}>${t('Q2 as a choice', 'س2 اختياري')}</${H2}><${Box} kind="exam">${mq('s-846', /current in the 8\.00 Ω branch/)}</${Box}>
          ${S('Learn the three together: 0.846 A down, 0.462 A down, 1.31 A up. Read which <b>branch</b> they want.', 'خد بالك من التلات أرقام: <span class="ltr">I₁ = 0.846,  I₂ = 0.462,  I₃ = 1.31 A</span>واقرا السؤال عايز أنهي <b>فرع</b>.')}`),

        page(html`<${H2}>${t('Q3 as a choice', 'س3 اختياري')}</${H2}><${Box} kind="exam">${mq('s-cf', /3\.08 mA flows down/)}</${Box}>`),

        page(html`
          <${H2}>${t('Q4: between a and b', 'س4: بين a و b')}</${H2}>
          <${Svg} h=${148} label="Three branches between a and b: 12.0 volt and 4.00 ohm on top, 2.00 ohm in the middle, 8.00 volt and 6.00 ohm at the bottom">
            ${Wire('M50 32H284V124H50ZM50 78H284')}${Bat(112, 32, 'l')}${pm(98, 22, 126, 22)}${tx(68, 22, '12.0 V', 'm')}${Res(200, 32)}${tx(200, 18, '4.00 Ω', 'm')}${Res(165, 78)}${tx(165, 64, '2.00 Ω', 'm')}${Bat(112, 124, 'r')}${pm(126, 114, 98, 114)}${tx(68, 146, '8.00 V', 'm')}${Res(200, 124)}${tx(200, 146, '6.00 Ω', 'm')}
            ${Dot(50, 78)}${Dot(284, 78)}${tx(34, 83, 'a', 'i')}${tx(292, 83, 'b', 'i')}${Arw(252, 46, 'l')}${tx(268, 51, 'I₁', 'k')}${Arw(228, 92, 'r')}${tx(244, 97, 'I₃', 'k')}${Arw(34, 108, 'd')}${tx(10, 113, 'I₂', 'k')}</${Svg}>
          ${Sol(['At a, I₁ comes in; I₂ and I₃ go out:', 'عند a: داخل I₁ وخارج I₂ و I₃:', "<math><mrow><msub><mi>I</mi><mn>1</mn></msub><mo>=</mo><msub><mi>I</mi><mn>2</mn></msub><mo>+</mo><msub><mi>I</mi><mn>3</mn></msub></mrow></math>", "<math><mrow><mn>12.0</mn><mo>−</mo><mn>2.00</mn><msub><mi>I</mi><mn>3</mn></msub><mo>−</mo><mn>4.00</mn><msub><mi>I</mi><mn>1</mn></msub><mo>=</mo><mn>0</mn></mrow></math>", "<math><mrow><mn>8.00</mn><mo>−</mo><mn>6.00</mn><msub><mi>I</mi><mn>2</mn></msub><mo>+</mo><mn>2.00</mn><msub><mi>I</mi><mn>3</mn></msub><mo>=</mo><mn>0</mn></mrow></math>"], ['Put I₁ and I₂ in the junction rule:', 'عوّض عن I₁ و I₂:', "<math><mrow><mn>3</mn><mo>−</mo><mstyle displaystyle=\"false\" scriptlevel=\"0\"><mfrac><mn>1</mn><mn>2</mn></mfrac></mstyle><msub><mi>I</mi><mn>3</mn></msub><mo>=</mo><mstyle displaystyle=\"false\" scriptlevel=\"0\"><mfrac><mn>4</mn><mn>3</mn></mfrac></mstyle><mo>+</mo><mstyle displaystyle=\"false\" scriptlevel=\"0\"><mfrac><mn>4</mn><mn>3</mn></mfrac></mstyle><msub><mi>I</mi><mn>3</mn></msub></mrow></math>", "<math><mrow><msub><mi>I</mi><mn>3</mn></msub><mo>=</mo><mn>10</mn><mi>/</mi><mn>11</mn><mo>=</mo><mn>0.909</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">A</mi><mspace></mspace></mrow></mrow></math>"], ['(b) From a to b with the current:', 'الجزء (b): من a لـ b مع التيار:', "<span class=\"mw\"><math><mrow><msub><mi>V</mi><mi>b</mi></msub><mo>−</mo><msub><mi>V</mi><mi>a</mi></msub></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>0.909</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>2.00</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mo form=\"prefix\" stretchy=\"false\">−</mo><mn>1.82</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">V</mi><mspace></mspace></mrow></mrow></math></span>"])}
          <${Grow} />
          <${Hand}>${t('So a is higher than b by 1.82 V.', html`يعني a أعلى من b بـ <bdi dir="ltr">1.82 V</bdi>`)}</${Hand}>`),

        page(html`
          <${H2}>${t('Q5: power in each resistor', 'س5: القدرة في كل مقاومة')}</${H2}>
          <${Svg} h=${154} label="50 volt on the left with plus up, 2.0 ohm in the top wire, two 4.0 ohm resistors in parallel, 20 volt on the right with minus up, 2.0 ohm in the bottom wire">
            ${Wire('M40 30H294V126H40ZM142 30V126M208 30V126')}${Bat(40, 78, 'u')}${tx(56, 83, '50 V')}${tx(24, 70, '+', 'm r')}${Res(90, 30)}${tx(90, 16, '2.0 Ω', 'm')}${Res(142, 78, true)}${tx(154, 72, '4.0 Ω')}${Res(208, 78, true)}${tx(220, 72, '4.0 Ω')}${Bat(294, 78, 'd')}${tx(278, 104, '20 V', 'e')}${tx(310, 70, '−', 'm r')}${tx(310, 96, '+', 'm r')}${Res(251, 126)}${tx(251, 147, '2.0 Ω', 'm')}
            ${Arw(24, 104, 'u')}${tx(2, 109, 'I₁', 'k')}${Arw(172, 104, 'd')}${tx(180, 109, 'I₂', 'k')}${Arw(310, 42, 'd')}${tx(300, 22, 'I₃', 'k')}</${Svg}>
          ${S('The two 4.0 Ω in parallel make 2.0 Ω. I₂ is the current of the <b>pair</b>.', 'الاتنين <bdi dir="ltr">4.0 Ω</bdi> parallel يعملوا <bdi dir="ltr">2.0 Ω</bdi>. و I₂ هو تيار <b>الاتنين مع بعض</b>.')}
          ${M("<math><mrow><mn>50</mn><mo>−</mo><mn>2</mn><msub><mi>I</mi><mn>1</mn></msub><mo>−</mo><mn>2</mn><msub><mi>I</mi><mn>2</mn></msub><mo>=</mo><mn>0</mn></mrow></math>", "<math><mrow><mn>20</mn><mo>−</mo><mn>2</mn><msub><mi>I</mi><mn>3</mn></msub><mo>+</mo><mn>2</mn><msub><mi>I</mi><mn>2</mn></msub><mo>=</mo><mn>0</mn></mrow></math>", "<math><mrow><msub><mi>I</mi><mn>1</mn></msub><mo>=</mo><msub><mi>I</mi><mn>2</mn></msub><mo>+</mo><msub><mi>I</mi><mn>3</mn></msub></mrow></math>", "<math><mrow><msub><mi>I</mi><mn>1</mn></msub><mo>=</mo><mn>20</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">A</mi><mspace></mspace></mrow><mo separator=\"true\">,</mo><mspace width=\"1em\"></mspace><msub><mi>I</mi><mn>2</mn></msub><mo>=</mo><mn>5</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">A</mi><mspace></mspace></mrow></mrow></math>", "<math><mrow><msub><mi>I</mi><mn>3</mn></msub><mo>=</mo><mn>15</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">A</mi><mspace></mspace></mrow></mrow></math>")}
          <${Grow} />
          <${Hand} red=${true}>${t('Going down through the 20 V: − to +, so +20.', html`وإنت نازل في الـ 20: من السالب للموجب، يبقى <bdi dir="ltr">+20</bdi>`)}</${Hand}>`),

        page(html`
          <${H2}>${t('Q5: the powers, and the exam version', 'س5: القدرات، ونسخة الامتحان')}</${H2}>
          ${M("<math><mrow><msub><mi>P</mi><mrow><mi>t</mi><mi>o</mi><mi>p</mi></mrow></msub><mo>=</mo><msup><mn>20</mn><mn>2</mn></msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>2.0</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mn>800</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">W</mi><mspace></mspace></mrow></mrow></math>", "<span class=\"mw\"><math><msub><mi>P</mi><mrow><mi>e</mi><mi>a</mi><mi>c</mi><mi>h</mi><mtext> </mtext><mn>4</mn><mspace width=\"0.1667em\"></mspace><mrow><mi mathvariant=\"normal\">Ω</mi><mspace></mspace></mrow></mrow></msub></math> <math><mrow><mrow></mrow><mo>=</mo><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>2.5</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mn>2</mn></msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>4.0</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><mn>25</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">W</mi><mspace></mspace></mrow></mrow></math></span>", "<math><mrow><msub><mi>P</mi><mrow><mi>b</mi><mi>o</mi><mi>t</mi><mi>t</mi><mi>o</mi><mi>m</mi></mrow></msub><mo>=</mo><msup><mn>15</mn><mn>2</mn></msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>2.0</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mn>450</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">W</mi><mspace></mspace></mrow></mrow></math>")}
          ${S('Half of I₂ goes through each 4.0 Ω. Check ‡: the batteries give 50(20) + 20(15) = 1300 W = 800 + 25 + 25 + 450.', 'نص I₂ بيعدّي في كل <bdi dir="ltr">4.0 Ω</bdi>. مراجعة ‡: <span class="ltr">50(20) + 20(15) = 1300 W</span><span class="ltr">800 + 25 + 25 + 450 = 1300 W</span>')}
          <${Box} kind="exam" title=${t('Final, January 2023/24', 'فاينل يناير 2023/24')}>${S('The same circuit with <b>one 2.0 Ω</b> in the middle. The power in each resistor?', 'نفس الدايرة بس <bdi dir="ltr"><b>2.0 Ω</b></bdi> واحدة في النص. القدرة في كل مقاومة؟')}
            <${Reveal} id="p23">${M("<math><mrow><mn>800</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">W</mi><mspace></mspace></mrow><mo separator=\"true\">,</mo><mspace width=\"1em\"></mspace><msup><mn>5.0</mn><mn>2</mn></msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>2.0</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mn>50</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">W</mi><mspace></mspace></mrow></mrow></math>", "<math><mrow><mn>450</mn><mtext> </mtext><mrow><mi mathvariant=\"normal\">W</mi><mspace></mspace></mrow></mrow></math>")}${S('Same currents, and the sum is 1300 W again.', 'نفس التيارات، والمجموع برضه <bdi dir="ltr">1300 W</bdi>.')}</${Reveal}></${Box}>`),

        page(html`<${H2}>${t('Q4 and Q5 as choices', 'س4 و س5 اختياري')}</${H2}><div className="hf-phy6-d"><${Box} kind="exam">${mq('s-909', /current in the 2\.0 Ω resistor/)}<${Gap} h=${8} />${mq('s-25w', /each of the two 4\.0 Ω/)}</${Box}></div>`),

        page(html`
          <${Bullets} items=${A ? [
            'قاعدة الـ junction (حفظ الشحنة): الداخل يساوي الخارج.', 'قاعدة الـ loop (حفظ الطاقة): مجموع فروق الجهد صفر.', 'المقاومة مع التيار سالب وعكسه موجب. والبطارية من السالب للموجب موجبة.', 'التيار السالب: الاتجاه عكس السهم، والمقدار صح.', 'المكثف في الـ steady state: تياره صفر، وجهده من الـ loop.', 'الشحن: <span class="ltr">q = Cε(1 − e<sup>−t/RC</sup>),  I = (ε/R)e<sup>−t/RC</sup></span>', 'التفريغ: <span class="ltr">q = Q<sub>max</sub> e<sup>−t/RC</sup></span>', 'ثابت الزمن <bdi dir="ltr">τ = RC</bdi> بالثانية، والـ emf مش فيه.', 'بعد τ: الشحن وصل 63.2%، والتفريغ فاضل فيه 36.8%.'
          ] : [
            'Junction rule (conservation of <b>charge</b>): in = out.', 'Loop rule (conservation of <b>energy</b>): the ΔV add up to zero.', 'Resistor: with the current −IR, against it +IR.', 'Battery: − to + is +ε, + to − is −ε.', 'A negative current: opposite to your arrow, right size.', 'Capacitor in a steady state: no current. Get its voltage from a loop.', 'Charging: q = Cε(1 − e<sup>−t/RC</sup>), I = (ε/R)e<sup>−t/RC</sup>.', 'Discharging: q = Q<sub>max</sub>e<sup>−t/RC</sup>.', 'τ = RC in seconds. The emf is not in it.', 'After one τ: charging has 63.2%, discharging has 36.8% left.'
          ]} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('Everything adds up to zero', 'كله في الآخر بيساوي صفر')}</${H1}>
            <${P}>${t('Solve the ammeter circuit and Example 5.5 once more without looking. They are the ones that came back in the finals.', 'حل دايرة الأميتر ومثال 5.5 مرة كمان من غير ما تبص. دول اللي اتكرروا في الفاينل.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [6], t: Date.now() } }}>${t('Take the Lecture 6 quiz', 'حل كويز المحاضرة 6')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 6, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 6, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
