// Head First chapter for Logic Design Lecture 1 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Analog and digital signals, sampling and the size of an audio file, logic levels, pulses, period, frequency and duty cycle, the clock and timing diagrams, serial and parallel transfer,
// programmable logic, fixed-function ICs and test instruments. Facts and examples come from the lecture's notes (‡ = not in the material); analogies and drills marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.logic = H.chapters.logic || {};
  const { html, T } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-logic1')) {
    const s = document.createElement('style'); s.id = 'hf-css-logic1';
    s.textContent = `
.hfb .hf-logic1-ex{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 10px 7px; background:var(--paper); }
.hfb .hf-logic1-ex.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 26%, transparent); }
.hfb .hf-logic1-ex > b.t{ display:block; font:800 14px/1.3 var(--body); color:var(--hf-k); margin-bottom:3px; }
.hfb .hf-logic1-ex > p{ margin:0; font-size:14.2px; line-height:1.42; color:var(--ink); } .hf-ar .hf-logic1-ex > p, .hf-ar .hf-logic1-ex > b.t{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-logic1-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; direction:ltr; }
.hfb .hf-logic1-tb > span{ padding:3px 8px; font-size:13.8px; line-height:1.35; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; display:flex; align-items:center; }
.hfb .hf-logic1-tb > span.h{ font:800 13.2px/1.25 var(--body); background:var(--hf-line); color:var(--paper); border-top:0; }
.hfb .hf-logic1-tb > span.k{ background:var(--hf-grey); font-weight:700; } .hfb .hf-logic1-tb.m > span:not(.h){ font-family:var(--mono); justify-content:center; padding:2px 4px; } .hfb .hf-logic1-tb.m > span.h{ justify-content:center; text-align:center; padding:3px 3px; }
.hf-ar .hf-logic1-tb:not(.m) > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-logic1-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; counter-reset:c1; }
.hfb .hf-logic1-ol li{ position:relative; padding-left:27px; font-size:14.4px; line-height:1.4; color:var(--ink); counter-increment:c1; }
.hfb .hf-logic1-ol li::before{ content:counter(c1); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-logic1-ol li{ padding-left:0; padding-right:27px; line-height:1.58; font-family:"IBM Plex Sans Arabic", var(--body); } .hf-ar .hf-logic1-ol li::before{ left:auto; right:0; top:2px; }
.hfb .hf-logic1-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-logic1-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); min-width:0; }
.hfb .hf-logic1-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--hf-k); } .hfb .hf-logic1-two p{ margin:0; font-size:14px; line-height:1.36; color:var(--ink); } .hf-ar .hf-logic1-two p{ font-size:13.6px; line-height:1.55; }
.hfb .hf-logic1-big{ margin:0; text-align:center; direction:ltr; font:700 17px/1.45 var(--mono); color:var(--ink); background:var(--hf-grey); border-radius:7px; padding:6px 6px; } .hfb .hf-logic1-big small{ font:500 13px var(--body); color:var(--graphite); }
.hfb .hf-logic1-dr{ border:2px solid var(--hf-line); border-radius:8px; padding:9px; display:grid; gap:9px; background:var(--paper); }
.hfb .hf-logic1-tabs{ display:flex; gap:4px; direction:ltr; } .hfb .hf-logic1-tabs button{ flex:1 1 0; font:700 13.5px/1 var(--body); min-width:0; padding:0; min-height:30px; border-radius:5px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-logic1-tabs button.ok{ border-color:var(--ok); color:var(--ok); } .hfb .hf-logic1-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-logic1-dr p{ margin:0; font:600 14.5px/1.4 var(--body); color:var(--ink); min-height:40px; } .hf-ar .hf-logic1-dr p{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; min-height:45px; } .hfb .hf-logic1-dr p.f{ font-weight:500; padding:0 9px; border-inline-start:3px solid var(--hf-k); }
.hfb .hf-logic1-bits{ display:grid; justify-content:center; gap:5px; direction:ltr; } .hfb .hf-logic1-bits button{ height:38px; padding:0; font:700 18px/1 var(--mono); border-radius:6px; border:1.6px solid var(--hf-line); background:var(--paper); color:var(--ink); cursor:pointer; } .hfb .hf-logic1-bits button.on{ background:color-mix(in srgb, var(--hf-k) 22%, var(--paper)); border-color:var(--hf-k); }
.hfb .hf-logic1-fl{ display:flex; flex-wrap:wrap; align-items:center; justify-content:center; gap:5px 4px; direction:ltr; } .hfb .hf-logic1-fl > span{ border:1.6px solid var(--hf-line); border-radius:7px; padding:5px 8px; font:700 13.5px/1.2 var(--body); background:var(--paper); color:var(--ink); text-align:center; } .hfb .hf-logic1-fl > span.k{ border-color:var(--hf-k); background:color-mix(in srgb, var(--hf-k) 14%, var(--paper)); } .hfb .hf-logic1-fl > i{ font:800 16px/1 var(--body); color:var(--hf-k); font-style:normal; }
.hfb .hf-logic1-wv{ display:block; width:100%; height:auto; direction:ltr; } .hfb .hf-logic1-wv text{ font:600 14px var(--body); fill:var(--ink); } .hfb .hf-logic1-wv text.g{ fill:var(--graphite); font-weight:500; } .hfb .hf-logic1-wv text.r{ fill:var(--hf-red); }
.hfb .hf-logic1-wv path{ fill:none; } .hfb .hf-logic1-wv .w{ stroke:var(--hf-k); stroke-width:2.8; stroke-linejoin:round; } .hfb .hf-logic1-wv .a{ stroke:var(--graphite); stroke-width:1.3; } .hfb .hf-logic1-wv .d{ stroke:var(--hf-grey2); stroke-width:1.2; stroke-dasharray:3 3; } .hfb .hf-logic1-wv .e{ stroke:var(--hf-red); stroke-width:2; }
.hfb .hf-logic1-tr{ display:grid; gap:6px; direction:ltr; } .hfb .hf-logic1-tr > div{ display:flex; gap:6px; justify-content:center; } .hfb .hf-logic1-tr span{ flex:1 1 0; border:1.6px solid var(--hf-line); border-radius:7px; padding:5px 6px; font:700 14px/1.25 var(--body); text-align:center; background:var(--paper); color:var(--ink); } .hfb .hf-logic1-tr span small{ display:block; font:500 13px/1.25 var(--body); color:var(--graphite); } .hfb .hf-logic1-tr span.k{ border-color:var(--hf-k); }`;
    document.head.appendChild(s);
  }

  // small helpers: every bit pattern in this chapter is made from its number
  const L = s => `<bdi dir="ltr" style="white-space:nowrap">${s}</bdi>`;
  const B = (v, n) => (n ? ((v % 2 ** n) + 2 ** n) % 2 ** n : v).toString(2).padStart(n || 1, '0');
  const g4 = s => s.replace(/(.)(?=(.{4})+$)/g, '$1 ');

  const TB = ({ cols, rows, head = true, m }) => html`<div className=${'hf-logic1-tb hf-in' + (m ? ' m' : '')} style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(String(c))}</span>`))}</div>`;
  const OL = ({ items }) => html`<ol className="hf-logic1-ol hf-in">${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
  const Ex = ({ t, k, children }) => html`<div className=${'hf-logic1-ex hf-in' + (k ? ' k' : '')}>${t && html`<b className="t">${T(t)}</b>`}${children}</div>`;
  const Two = ({ a, b }) => html`<div className="hf-logic1-two hf-in">${[a, b].map((x, i) => html`<div key=${i}><b className="t">${T(x[0])}</b><p>${T(x[1])}</p></div>`)}</div>`;
  const Big = ({ children }) => html`<p className="hf-logic1-big hf-in">${T([].concat(children).join(''))}</p>`;

  // a waveform drawing. rows: [name, bits] or [name, [[time, level], ...]]; n = intervals; ticks under the intervals, tl = [[time, text]]
  function Wave({ rows, n, ticks, tl, lab = 30, rh = 40, label }) {
    const W = 328, X = t => lab + t / n * (W - lab - 8), H = rows.length * rh, seq = r => typeof r[1] === 'string' ? [...r[1]].map((b, i) => [i, +b]) : r[1];
    const path = (r, j) => { const y = v => j * rh + (v ? 8 : rh - 7); let d = ''; seq(r).forEach(([x, v], i) => { d += i ? `H${X(x)}V${y(v)}` : `M${X(x)} ${y(v)}`; }); return d + `H${X(n)}`; };
    return html`<svg className="hf-logic1-wv hf-in" viewBox=${`0 0 ${W} ${H + (ticks || tl ? 19 : 2)}`} role="img" aria-label=${label || 'Waveform'}>${Array.from({ length: n + 1 }, (_, k) => html`<path key=${'g' + k} className="d" d=${`M${X(k)} 2V${H}`} />`)}
      ${rows.map((r, j) => html`<g key=${j}><text x="2" y=${j * rh + rh / 2 + 5}>${r[0]}</text><path className="w" d=${path(r, j)} /></g>`)}
      ${ticks && ticks.map((s, k) => html`<text key=${k} x=${(X(k) + X(k + 1)) / 2} y=${H + 14} textAnchor="middle" className="g">${s}</text>`)}${tl && tl.map(([x, s], k) => html`<text key=${k} x=${X(x)} y=${H + 14} textAnchor=${x === n ? 'end' : 'middle'} className="g">${s}</text>`)}</svg>`;
  }
  // boxes joined by arrows; a name that starts with * is coloured
  const Flow = ({ items }) => html`<div className="hf-logic1-fl hf-in">${items.map((x, i) => html`<${React.Fragment} key=${i}>${i > 0 && html`<i aria-hidden="true">→</i>`}<span className=${x[0] === '*' ? 'k' : ''}>${x.replace('*', '')}</span></${React.Fragment}>`)}</div>`;
  const Tree = ({ rows }) => html`<div className="hf-logic1-tr hf-in">${rows.map((r, i) => html`<div key=${i}>${r.map(([a, b, k]) => html`<span key=${a} className=${k ? 'k' : ''}>${a}<small>${b}</small></span>`)}</div>`)}</div>`;

  // set the bits yourself. items: { q:[en, ar], n: bits, a: right pattern, why:[en, ar] }
  function Drill({ id, items }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id + ':k', 0), [st, setSt] = H.K.useSlot(id, {}), it = items[k], n = it.a.length, cur = st[k] || { b: '0'.repeat(n), c: 0 }, ok = cur.b === it.a;
    const put = o => setSt(Object.assign({}, st, { [k]: Object.assign({}, cur, o) })), per = n > 8 ? n / 2 : n;
    return html`<div className="hf-logic1-dr hf-in"><div className="hf-logic1-tabs" role="group" aria-label="Questions">${items.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${st[j] && st[j].c && st[j].b === x.a ? 'ok' : ''} onClick=${() => setK(j)}>${j + 1}</button>`)}</div>
      <p>${T(it.q[ar ? 1 : 0])}</p>
      ${it.wave && html`<${Wave} rows=${[['', it.wave]]} n=${it.wave.length} lab=${6} label="The waveform of the question" />`}
      <div className="hf-logic1-bits" style=${{ gridTemplateColumns: `repeat(${per}, ${per > 6 ? 31 : 38}px)` }}>${[...cur.b].map((x, j) => html`<button key=${j} className=${x === '1' ? 'on' : ''} aria-label=${'Bit ' + (j + 1) + ': ' + x} onClick=${() => put({ b: cur.b.slice(0, j) + (1 - x) + cur.b.slice(j + 1), c: 0 })}>${x}</button>`)}</div>
      <div className="hf-row"><button className="hf-btn solid" onClick=${() => put({ c: 1 })}>${ar ? 'صحّح' : 'Check'}</button><button className="hf-btn" onClick=${() => put({ b: it.a, c: 1 })}>${ar ? 'ورّيني' : 'Show me'}</button><button className="hf-btn" onClick=${() => setK((k + 1) % items.length)}>${ar ? 'اللي بعده' : 'Next'}</button></div>
      <p className="f">${cur.c ? html`${ok ? (ar ? 'صح! ' : 'Right! ') : (ar ? 'لسه. جرب تاني، أو دوس ورّيني.' : 'Not yet. Try again, or tap Show me.')}${ok && T(it.why[ar ? 1 : 0])}` : ar ? 'دوس على كل bit عشان تغيّره.' : 'Tap a bit to change it.'}</p></div>`;
  }

  H.chapters.logic[1] = {
    title: 'Digital Signals, Waveforms and Data Transfer', kicker: 'Chapter 1', run: 'signals and waveforms',
    ar: { title: 'الإشارات والموجات ونقل البيانات', kicker: 'الفصل 1', run: 'الإشارات والموجات' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Interview, Fireside, Chat, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, Code } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 1), arL = (window.AR && window.AR.logic && window.AR.logic.lectures && window.AR.logic.lectures[1]) || {}, arQ = arL.quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      const mq = (id, re) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const exam = (...q) => page(html`<${Box} kind="exam">${q.map((x, i) => html`<${React.Fragment} key=${i}>${i > 0 && html`<${Gap} h=${10} />`}${mq(...x)}</${React.Fragment}>`)}</${Box}>`);
      const fig = (name, en, ar, sec) => page(html`<${Fig} name=${name} head=${t(en, ar)} />`, sec);
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('Your voice is a smooth wave in the air. A phone sends only 0s and 1s. How can a smooth wave become a list of 0s and 1s, and still sound like <b>you</b>?', 'صوتك موجة ناعمة في الهوا. والموبايل مبيبعتش غير 0 و 1. إزاي موجة ناعمة تتحول لأصفار ووحايد، ويفضل الصوت صوتك <b>إنت</b>؟')}</${Box}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('True, but not in the course material (or a mistake in it put right).', 'معلومة صح بس مش في المادة، أو غلطة فيها متصلحة.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('Many short true/false questions come from this chapter.', 'الفصل ده بييجي منه صح وغلط كتير.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">1</span><span className="t">${A ? html`الفصل الأول<br/>الإشارات` : html`Chapter one<br/>Signals`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Smooth Hills and Sharp Stairs', 'تلال ناعمة وسلالم حادة')}</${H1}></div>
          <${Talk} who="curve">${X('I take every value on my way up.', 'أنا بعدي على كل القيم وأنا طالع.')}</${Talk}>
          <${Talk} who="cpu" flip=${true}>${X('I know two values. High, low. That is enough.', 'أنا أعرف قيمتين بس: عالي وواطي. وكفاية.')}</${Talk}>
          <${Def}>${X('A <b>signal</b> is an electric current or electromagnetic field used to <b>convey data from one place to another</b>.', 'الـ <b>signal</b> تيار كهربي أو مجال كهرومغناطيسي بنستخدمه عشان <b>ننقل بيانات من مكان لمكان</b>.')}</${Def}>
          <${P}>${X('Circuits are divided into two broad categories, <b>digital</b> and <b>analog</b>. So are the signals that carry information.', 'الدوائر نوعين كبار: <b>digital</b> و <b>analog</b>. والإشارات اللي شايلة المعلومات برضه نوعين.')}</${P}>`, t('Analog and digital', 'الـ analog والـ digital')),

        page(html`
          <${H2}>${t('Where this course is going', 'المادة رايحة على فين')}</${H2}>
          <${OL} items=${A ? ['تعرف الفرق بين النظام الـ digital والـ analog وتطبيقات الـ digital.', 'أنظمة الأرقام، وخصوصًا الـ <b>binary</b>.', 'العمليات المنطقية NOT و AND و OR و NAND و NOR و XOR، والتصميم بالبوابات.', 'التبسيط بالـ <b>Boolean algebra</b> والـ <b>K-map</b>.', 'الدوائر الـ <b>combinational</b>: multiplexer و demultiplexer و encoder و decoder.', 'الدوائر الـ <b>sequential</b>: الـ registers والـ counters.'] : ['The basic differences between a digital and an analog system, and applications of digital systems.', 'Number systems, especially <b>binary</b>.', 'The basic operations NOT, AND, OR, NAND, NOR, XOR, and design with basic gates.', 'Simplifying with <b>Boolean algebra</b> rules and <b>K-maps</b>.', '<b>Combinational</b> circuits: multiplexers, demultiplexers, encoders, decoders.', '<b>Sequential</b> circuits: registers and counters.']} />
          ${S('Today is Chapter 1 of the course book, "Introductory Concepts". The older slides and the book add programmable logic, ICs and test instruments. The exams ask from those too, so they are here.', 'النهارده الشابتر الأول من كتاب المادة. النسخة الأقدم من السلايدات والكتاب فيهم زيادة: الـ programmable logic والـ ICs وأجهزة القياس. والامتحانات بتسأل فيهم، فهتلاقيهم هنا.')}
          <${Grow} />
          <${Hand}>${t('A map, not a list to memorise.', 'دي خريطة، مش حاجة تتحفظ.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Analog: every value in between', 'الـ analog: كل القيم اللي في النص')}</${H2}>
          <${Def}>${X('An <b>analog quantity</b> is one having <b>continuous values</b>.', 'الكمية الـ <b>analog</b> قيمها <b>متصلة</b> (continuous).')}</${Def}>
          <svg className="hf-logic1-wv hf-in" viewBox="0 0 328 126" role="img" aria-label="Air temperature of a day, a smooth curve"><path className="a" d="M44 6V104H322" /><path className="d" d="M44 84H322M44 24H322" /><text x="2" y="89" className="g">70 °F</text><text x="2" y="29" className="g">95 °F</text><path className="w" d="M44 74C70 84 88 84 104 84C150 84 170 24 214 24C260 24 280 60 318 68" /><text x="104" y="121" textAnchor="middle" className="g">5 a.m.</text><text x="216" y="121" textAnchor="middle" className="g">early afternoon</text></svg>
          ${S('The temperature of one day (drawn after the slide). It does not jump from 70 to 71: it takes all the infinite values in between.', 'حرارة يوم كامل (رسم شبه السلايد). الحرارة مبتنطش من 70 لـ 71، دي بتعدي على كل القيم اللي بينهم.')}
          ${S('Most things in nature are analog: <b>time, pressure, distance, sound, air temperature</b>.', 'أغلب الحاجات في الطبيعة كده: <b>الوقت والضغط والمسافة والصوت ودرجة الحرارة</b>.')}
          <${Grow} />
          <${Hand}>${t('Continuous = no gaps.', 'متصلة يعني مفيهاش فراغات.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Digital: only the steps', 'الـ digital: السلالم بس')}</${H2}>
          <${Def}>${X('A <b>digital quantity</b> has a <b>discrete</b> set of values. A <b>digital signal</b> represents data as a <b>sequence of discrete values</b>.', 'الكمية الـ <b>digital</b> قيمها <b>منفصلة</b> (discrete). والـ <b>digital signal</b> بيمثل البيانات كـ <b>سلسلة قيم منفصلة</b>.')}</${Def}>
          <${Wave} rows=${[['±1 V', '10010110']]} n=${8} lab=${40} ticks=${[...'10010110']} label="Two levels carrying 1 0 0 1 0 1 1 0" />
          ${S('Two levels: +1 V is 1, −1 V is 0. Here 8 bits pass in one second.', 'مستويين: <bdi dir="ltr">+1 V</bdi> يعني 1، و <bdi dir="ltr">−1 V</bdi> يعني 0. وهنا 8 bits في الثانية.')}
          <${TB} m=${true} cols="repeat(5, 1fr)" rows=${[['level', '+1 V', '+0.5 V', '−0.5 V', '−1 V'], ['bits', '11', '10', '01', '00']]} />
          ${S('The older slides draw <b>four</b> levels, two bits in each. Four levels are still <b>discrete</b>, so it is still digital.', 'السلايدات الأقدم راسمة <b>أربع</b> مستويات، كل واحد شايل 2 bits. ولسه <b>منفصلة</b>، يبقى لسه digital.')}
          <${Grow} />
          <${Hand} red=${true}>${t('Digital does not have to mean two levels.', 'مش شرط الـ digital يبقى مستويين.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Why everybody went digital', 'ليه كله بقى digital')}</${H2}>
          <${TB} cols=".8fr 1.2fr 1.2fr" rows=${[['', 'Analog', 'Digital'], ['Values', 'Continuous', 'Discrete'], ['Shape', 'Smooth curve', 'Steps between levels'], ['Example', 'Temperature, sound, pressure', 'Sequence of 1s and 0s'], ['Noise', 'Affected more', 'Affected much less']]} />
          <${OL} items=${A ? ['البيانات الـ digital بتتعالج وتتنقل <b>بكفاءة واعتمادية أعلى</b>.', 'ميزة كبيرة في <b>التخزين</b>: المزيكا بتاخد مكان أقل، وبترجع أدق وأنقى.', 'الـ <b>noise</b> (تغيرات جهد مش عايزينها) مبيأثرش عليها زي ما بيأثر على الـ analog.'] : ['Digital data can be <b>processed and transmitted more efficiently and reliably</b>.', 'Great advantage in <b>storage</b>: music is stored more compactly and reproduced with greater accuracy and clarity.', '<b>Noise</b> (unwanted voltage fluctuations) does not affect it nearly as much as an analog signal.']} />
          <${Grow} />
          <${Talk} who="mic">${X('Real sound is analog, so many systems need <b>both</b>. Someone must translate!', 'الصوت الحقيقي analog، فأنظمة كتير محتاجة <b>الاتنين</b>. لازم حد يترجم!')}</${Talk}>`),

        exam(['q28', /^An analog signal is a signal/], ['q38', /^An analog quantity is one/]),
        exam(['q0', /^A digital quantity has no/], ['q3', /^A quantity having discrete/]),

        page(html`
          <${H1}>${t('How a hill becomes stairs', 'إزاي التل بيبقى سلم')}</${H1}>
          ${S('The slide answers with a <b>PCM encoder</b>: three blocks, always in this order.', 'السلايد بتجاوب بـ <b>PCM encoder</b>: تلات مراحل بالترتيب ده دايمًا.')}
          <${Flow} items=${['*Sampling', '*Quantizing', '*Encoding']} />
          <${TB} cols="1fr 1.7fr" rows=${[['After', 'You have'], ['Sampling', t('PAM signal: separate bars of any height', 'إشارة PAM: أعمدة منفصلة بأي ارتفاع')], ['Quantizing', t('Quantized signal: the bars sit on fixed levels', 'الأعمدة واقفة على مستويات ثابتة')], ['Encoding', t('Digital data, like 11...1100', 'بيانات digital زي <bdi dir="ltr">11...1100</bdi>')]]} />
          <${Box} kind="watch">${S('The bars after sampling are <b>not digital yet</b>. Their heights can still be anything.', 'الأعمدة بعد الـ sampling <b>لسه مش digital</b>، لأن ارتفاعها ممكن يبقى أي قيمة.')}</${Box}>
          <${Grow} />
          <${Hand}>${t('Our memory line: Sam Quickly Eats. S, Q, E.', 'للحفظ من عندنا: قيس، قرّب، كوّد.')}</${Hand}>`, t('Analog to digital', 'من analog لـ digital')),

        page(html`
          <${H2}>${t('Three terms the exam loves to swap', 'تلات كلمات الامتحان بيبدلهم')}</${H2}>
          <${Def}>${X('<b>Sampling:</b> the process of determining the <b>amplitude</b> of the analog signal at <b>set time intervals</b>.', 'الـ <b>sampling</b>: نقيس <b>قيمة (amplitude)</b> الإشارة الـ analog كل <b>فترة زمنية محددة</b>.')}</${Def}>
          <${Def}>${X('<b>Sampling rate:</b> the <b>number of samples</b> taken from an analog signal <b>per second</b>.', 'الـ <b>sampling rate</b>: <b>عدد العينات</b> من الإشارة الـ analog <b>في الثانية</b>.')}</${Def}>
          <${Def}>${X('<b>Sampling resolution:</b> the <b>number of bits</b> representing <b>each sample</b>.', 'الـ <b>sampling resolution</b>: <b>عدد الـ bits</b> اللي بيمثلوا <b>كل عينة</b>.')}</${Def}>
          ${S('The <b>quality</b> depends on the rate <b>and</b> the resolution. The higher the sampling rate, the higher the quality.', '<b>الجودة</b> بتعتمد على الـ rate <b>و</b> الـ resolution. وكل ما الـ rate يزيد الجودة تزيد.')}
          <${Grow} />
          <${Hand}>${t('Rate: how often. Resolution: how finely.', 'الـ rate كام مرة، والـ resolution بأي دقة.')}</${Hand}>`),

        fig('lo-sampler', 'You are the encoder now', 'إنت الـ encoder دلوقتي'),

        page(html`
          <${H2}>${t('Read the thermometer every hour', 'اقرا الترمومتر كل ساعة')}</${H2}>
          ${S('Take the temperature curve and read it once an hour. Now you have <b>24 sampled values</b> at discrete points in time over a 24-hour period.', 'خد منحنى الحرارة واقراه مرة كل ساعة. بقى معاك <b>24 قيمة</b> في لحظات منفصلة على مدار 24 ساعة.')}
          ${S('Still not the digital form! Each value must be represented by a <b>digital code</b> of 1s and 0s. In the book\'s second figure each level of a sine wave gets a 3-bit code, 000 to 111.', 'ولسه مش digital! كل قيمة لازم تتحول لـ <b>كود</b> من 0 و 1. في الرسمة التانية في الكتاب كل مستوى له كود 3 bits من <bdi dir="ltr">000</bdi> لـ <bdi dir="ltr">111</bdi>.')}
          <${Def}>${X('The two important aspects of an <b>ADC</b> (analog-to-digital converter): its <b>sampling rate</b> and its <b>resolution</b>.', 'أهم حاجتين في الـ <b>ADC</b>: الـ <b>sampling rate</b> والـ <b>resolution</b>.')}</${Def}>
          <${TB} m=${true} cols="1fr 1fr 1fr 1fr" rows=${[['bits', 1, 3, 10], ['levels ‡'].concat([1, 3, 10].map(n => 2 ** n))]} />
          ${S('With 10 sample points the joined line looks like the original wave. With 6 it is rough. With 2 it is only a zigzag.', 'بـ 10 نقط الخط شبه الموجة الأصلية، وبـ 6 بقى خشن، وبنقطتين بقى خطوط مكسرة وبس.')}`),

        exam(['q21', /^Sampling Rate is the number/], ['q34', /^Sampling is the process/]),

        page(html`
          <${Box} kind="exam">${mq('q27', /^The quality of an analog file/)}</${Box}>
          <${Box} kind="pencil" title=${t('Who says it?', 'مين بيقول إيه؟')}>
            <${Match} id="m1" left=${['Sampling', 'Sampling rate', 'Resolution']} right=${[t('bits for each sample', 'عدد الـ bits للعينة'), t('measure at set times', 'قيس في أوقات محددة'), t('samples per second', 'عدد العينات في الثانية')]} answer=${[1, 2, 0]} />
          </${Box}>`),

        page(html`
          <${H1}>${t('How big is the sound?', 'الصوت ده حجمه كام؟')}</${H1}>
          <${Big}>bits = rate × seconds × resolution</${Big}>
          ${S('Then divide by <b>8</b> for bytes, and by <b>1024</b> for kilobytes.', 'وبعدين اقسم على <b>8</b> يبقى bytes، وعلى <b>1024</b> يبقى kilobytes.')}
          <${Ex} k=${true} t=${t('Lecture, midterm form A, final 2023/24', 'المحاضرة، وميدتيرم A، وفاينل 2023/24')}><p>${X('2 minutes, 100 samples/sec, 10 bits per sample. Size in KB?', 'ملف دقيقتين، و 100 عينة في الثانية، و 10 bits للعينة. الحجم بالـ KB؟')}</p></${Ex}>
          <${Code} lines=${(() => { const s = 2 * 60, n = s * 100, b = n * 10, y = b / 8, f = v => v.toLocaleString('en-US'); return [`2 × 60 = ${s} seconds`, `${s} × 100 = ${f(n)} samples`, `${f(n)} × 10 = ${f(b)} bits`, `${f(b)} / 8 = ${f(y)} bytes`, `${f(y)} / 1024 = ${(y / 1024).toFixed(2)} ≈ 15 KB`]; })()} />
          <${Box} kind="watch">${S('Three classic mistakes: leaving the length in <b>minutes</b>, forgetting to divide by <b>8</b>, giving the number of <b>samples</b> as the size.', 'أشهر تلات غلطات: تسيب الطول بـ <b>الدقايق</b>، أو تنسى القسمة على <b>8</b>، أو تكتب عدد <b>العينات</b> على إنه الحجم.')}</${Box}>`, t('Size of an audio file', 'حجم ملف الصوت')),

        fig('lo-audio', 'Change the three numbers', 'غيّر التلات أرقام'),

        page(html`
          <${Box} kind="exam" title=${t('Midterm 2022/23, form B', 'ميدتيرم 2022/23، نموذج B')}>${S('Length 3 minutes, 120 samples/sec, 10 bits per sample. The size in kilobytes?', 'الطول 3 دقايق، و 120 عينة في الثانية، و 10 bits للعينة. الحجم بالـ kilobytes؟')}
            <${Reveal} id="fB"><${Code} lines=${(() => { const n = 180 * 120, y = n * 10 / 8, f = v => v.toLocaleString('en-US'); return ['3 × 60 = 180 seconds', `180 × 120 = ${f(n)} samples`, `${f(n)} × 10 = ${f(n * 10)} bits`, `/ 8 = ${f(y)} bytes`, `/ 1024 = ${(y / 1024).toFixed(2)} KB`]; })()} /></${Reveal}></${Box}>
          <${Box} kind="watch">${S('<b>1024 or 1000?</b> The printed solution of form B divides by 1000 and writes 27 KB. The lecture and form A divide by 1024. Follow the lecture: write the 1024 step, then the rounded answer.', '<b>1024 ولا 1000؟</b> حل نموذج B المطبوع قسم على 1000 وكتب <bdi dir="ltr">27 KB</bdi>. والمحاضرة ونموذج A على 1024. امشي مع المحاضرة: اكتب خطوة الـ 1024 وبعدين الناتج المقرب.')}</${Box}>`),

        page(html`
          <${H1}>${t('The translators: ADC and DAC', 'المترجمين: ADC و DAC')}</${H1}>
          ${S('<b>Computers do not operate on analog quantities directly.</b> Convert to digital <b>before</b> processing (ADC). The output is digital too: convert it if you need analog (DAC).', '<b>الكمبيوتر مبيشتغلش على الـ analog مباشرة.</b> الداخل يتحول digital <b>الأول</b> (ADC). والخارج digital برضه، ولو عايزه analog حوّله بـ DAC.')}
          <${Ex} t=${t('CD player', 'مشغل الـ CD')}><${Flow} items=${['CD drive', '*DAC', 'Linear amplifier', 'Speaker']} /></${Ex}>
          ${S('A laser diode optical system reads the digital data from the disk. When the music was recorded, an <b>ADC</b> did the reverse.', 'نظام ضوئي بالليزر بيقرا البيانات الـ digital من الأسطوانة. ووقت التسجيل حصل العكس بـ <b>ADC</b>.')}
          <${Grow} />
          <${Hand}>${t('The first letter is where you start: ADC = Analog to Digital.', 'أول حرف هو اللي بتبدأ منه: ADC من analog لـ digital.')}</${Hand}>`, t('Mixed systems', 'أنظمة فيها الاتنين')),

        page(html`
          <${H2}>${t('With a translator, and without', 'بمترجم ومن غير مترجم')}</${H2}>
          <${Ex} t=${t('Sound from a computer', 'الصوت من الكمبيوتر')}><${OL} items=${A ? ['الـ <b>DAC</b> في كارت الصوت بيحول الإشارة لجهد analog.', 'الجهد <b>بيتكبر</b> ويروح للسماعة.', 'تغيرات الجهد بتهز <b>cone</b> جوه السماعة فيطلع الصوت.'] : ['The <b>DAC</b> in the sound card converts the digital signal to an analog voltage.', 'The voltage is <b>amplified</b> and fed to a loudspeaker.', 'The voltage changes make a <b>cone</b> vibrate, producing sound.']} /></${Ex}>
          <${Ex} k=${true} t=${t('Public address system: purely analog', 'إذاعة الميكروفون: analog بالكامل')}><${Flow} items=${['Sound waves', '*Microphone', '*Linear amplifier', '*Speaker', 'Louder sound']} /></${Ex}>
          ${S('The microphone gives a small analog voltage, the <b>audio signal</b>. The amplifier makes it bigger. Nothing here is digital.', 'الـ microphone بيطلع جهد analog صغير اسمه <b>audio signal</b>، والـ amplifier بيكبره. مفيش أي حاجة digital هنا.')}
`),

        page(html`
          <${H1}>${t('Two states, two voltages', 'حالتين وجهدين')}</${H1}>
          ${S('Digital circuits have only <b>two possible states</b>, shown by two voltage levels: a <b>HIGH</b> and a <b>LOW</b>. The two-digit number system is <b>binary</b>.', 'الدوائر الـ digital فيها <b>حالتين بس</b>، كل واحدة بجهد: <b>HIGH</b> و <b>LOW</b>. ونظام الأرقام اللي فيه رقمين اسمه <b>binary</b>.')}
          <${TB} cols="1fr 2fr" rows=${[['bit', t('a contraction of <b>binary digit</b>: a 0 or a 1', 'اختصار <b>binary digit</b>: يعني 0 أو 1')], ['byte', t('a group of 8 bits', 'مجموعة 8 bits')], ['code', t('combinations of the two states: they represent numbers, symbols and letters', 'تركيبات من الحالتين بتمثل أرقام ورموز وحروف')]]} head=${false} />
          <${Two} a=${[t('Positive logic', 'الـ positive logic'), t('Used in this course.', 'اللي شغالين بيه في المادة.') + '<br/><bdi dir="ltr"><b>HIGH = 1</b></bdi><br/><bdi dir="ltr"><b>LOW = 0</b></bdi>']} b=${[t('Negative logic', 'الـ negative logic'), t('The other way round.', 'العكس بالظبط.') + '<br/><bdi dir="ltr"><b>LOW = 1</b></bdi><br/><bdi dir="ltr"><b>HIGH = 0</b></bdi>']} />
          <${Grow} />
          <${Talk} who="lens">${X('"Positive logic, LOW is 1"? Three exams tried it. False.', 'جملة "في الـ positive logic الـ LOW يمثل 1" جت في تلات امتحانات. غلط.')}</${Talk}>`, t('Bits and logic levels', 'الـ bits ومستويات الجهد')),

        exam(['q31', /^In positive logic, a LOW/], ['q1', /^The term bit is short/]),

        page(html`
          <${H2}>${t('A HIGH is a range, not a number', 'الـ HIGH مدى، مش رقم واحد')}</${H2}>
          ${S('<b>Logic levels</b> are the voltages that represent a 1 and a 0. Ideally each is one voltage. In a practical circuit each is any voltage between a specified <b>minimum and maximum</b>, with <b>no overlap</b>.', 'الـ <b>logic levels</b> هي الجهود اللي بتمثل الـ 1 والـ 0. نظريًا كل واحد قيمة واحدة. وعمليًا كل واحد أي جهد بين <b>أقل وأكبر قيمة</b>، و<b>ممنوع يتداخلوا</b>.')}
          <${TB} cols="1fr .9fr 1.5fr" rows=${[['Name', 'Example', 'Meaning'], ['V<sub>H(max)</sub>', '3.3 V', t('top of HIGH (1)', 'أعلى الـ HIGH (1)')], ['V<sub>H(min)</sub>', '2 V', t('bottom of HIGH', 'أقل HIGH')], [t('between', 'بينهم'), '0.8 to 2 V', t('unacceptable', 'منطقة ممنوعة')], ['V<sub>L(max)</sub>', '0.8 V', t('top of LOW (0)', 'أعلى LOW (0)')], ['V<sub>L(min)</sub>', '0 V', t('bottom of LOW', 'أقل LOW')]]} />
          ${S('The example technology in the book is CMOS. Apply <b>0.5 V</b>: a LOW, binary 0. Apply <b>1.5 V</b>: unacceptable, it can appear as either a HIGH or a LOW.', 'المثال في الكتاب عن CMOS. لو دخلنا <b><bdi dir="ltr">0.5 V</bdi></b> يبقى LOW يعني 0. ولو <b><bdi dir="ltr">1.5 V</bdi></b> يبقى ممنوع، لأنه ممكن يتقرا HIGH أو LOW.')}
          <${Grow} />
          <${Hand}>${t('Between the two stairs there is no floor.', 'بين السلمتين مفيش أرض تقف عليها.')}</${Hand}>`),

        fig('lo-levels', 'Move the voltage', 'حرّك الجهد'),

        page(html`
          <${H1}>${t('The pulse', 'الـ pulse')}</${H1}>
          ${S('A <b>digital waveform</b> goes back and forth between HIGH and LOW: a <b>series of pulses</b>. A <b>pulse</b> is a sudden change from one level to another, and after a time (the pulse width) a sudden change back.', 'الـ <b>digital waveform</b> رايحة جاية بين HIGH و LOW، يعني <b>سلسلة pulses</b>. والـ <b>pulse</b> تغيّر مفاجئ من مستوى لمستوى، وبعد مدة (الـ pulse width) يرجع فجأة.')}
          <${Wave} rows=${[['', [[0, 0], [1, 1], [2, 0]]]]} n=${3} lab=${8} label="Positive-going pulse" />
          ${S('<b>Positive-going:</b> normally LOW, goes HIGH, then <b>back to LOW</b>. First edge: rising.', 'الـ <b>positive-going</b>: الطبيعي LOW، يطلع HIGH، وبعدين <b>يرجع LOW</b>. أول حافة rising.')}
          <${Wave} rows=${[['', [[0, 1], [1, 0], [2, 1]]]]} n=${3} lab=${8} label="Negative-going pulse" />
          ${S('<b>Negative-going:</b> normally HIGH, goes LOW, then <b>back to HIGH</b>. First edge: falling.', 'الـ <b>negative-going</b>: الطبيعي HIGH، ينزل LOW، وبعدين <b>يرجع HIGH</b>. أول حافة falling.')}`, t('Pulses', 'الـ pulses')),

        page(html`
          <${H2}>${t('Real pulses lean', 'الـ pulse الحقيقية مايلة')}</${H2}>
          <${TB} cols="1fr 1.9fr" rows=${[['Measure', 'What it is'], ['Amplitude ‡', t('height from the baseline', 'الارتفاع من الخط الأساسي')], ['Rise time ‡', t('from 10% to 90% of the amplitude', 'من <bdi dir="ltr">10%</bdi> لـ <bdi dir="ltr">90%</bdi> من الارتفاع')], ['Fall time ‡', t('from 90% down to 10%', 'من <bdi dir="ltr">90%</bdi> لـ <bdi dir="ltr">10%</bdi>')], ['Pulse width t<sub>w</sub>', t('between the <b>50% points</b> on the rising and falling edges', 'بين نقطتين الـ <b><bdi dir="ltr">50%</bdi></b> على الطلوع والنزول')]]} />
          <${Ex} k=${true} t=${t('Book problem 5: read the graph (0 to 10 V)', 'مسألة 5 في الكتاب: اقرا من الرسمة')}><p><bdi dir="ltr">rise: 0.8 − 0.2 ≈ <b>${(0.8 - 0.2).toFixed(1)} µs</b></bdi><br/><bdi dir="ltr">fall: 3.5 − 2.9 ≈ <b>${(3.5 - 2.9).toFixed(1)} µs</b></bdi><br/><bdi dir="ltr">width at 5 V: 3.2 − 0.5 ≈ <b>${(3.2 - 0.5).toFixed(1)} µs</b></bdi><br/><bdi dir="ltr">amplitude = <b>10 V</b></bdi></p></${Ex}>
          ${S('The values are read from a drawing, so they are approximate.', 'القيم مقرية من رسمة، يعني تقريبية.')}
          <${Grow} />
          <${Hand}>${t('10, 90 for the slopes. 50 for the width.', 'الـ 10 والـ 90 للميل، والـ 50 للعرض.')}</${Hand}>`),

        fig('lo-pulse', 'Measure it, one step at a time', 'قيسها خطوة خطوة'),

        exam(['q36', /^The positive-going pulse/], ['q5', /^The time interval between the 50%/]),

        page(html`
          <${H1}>${t('Does it repeat?', 'بتكرر نفسها؟')}</${H1}>
          ${S('Waveforms in digital systems are series of pulses, sometimes called <b>pulse trains</b>.', 'الموجات في الأنظمة الـ digital سلاسل pulses، اسمها أحيانًا <b>pulse train</b>.')}
          <${Wave} rows=${[['', '10100000'.slice(0, 2).repeat(4)]]} n=${8} lab=${8} label="Periodic waveform" />
          ${S('<b>Periodic:</b> repeats itself at a <b>fixed interval</b>, the <b>period T</b>. T1 = T2 = T3 = ... = Tn.', 'الـ <b>periodic</b> بتكرر نفسها كل <b>فترة ثابتة</b> اسمها الـ <b>period T</b>، وكل الفترات متساوية.')}
          <${Wave} rows=${[['', '10011101']]} n=${8} lab=${8} label="Nonperiodic waveform" />
          ${S('<b>Nonperiodic:</b> does <b>not</b> repeat itself at fixed intervals. Its pulse widths, the time intervals between pulses, or both differ randomly.', 'الـ <b>nonperiodic</b> <b>مبتتكررش</b> على فترات ثابتة: عرض الـ pulses مختلف، أو المسافات بينها، أو الاتنين.')}
          <${Def}>${X('<b>Frequency f:</b> the rate at which it repeats itself, in <b>hertz (Hz)</b>.', 'الـ <b>frequency f</b>: معدل التكرار، ووحدته الـ <b>hertz (Hz)</b>.')}</${Def}>
          <${Big}>${'f = 1 / T \u00a0\u00a0 T = 1 / f'}</${Big}>`, t('Period and frequency', 'الـ period والتردد')),

        exam(['q18', /^A periodic wave repeats/], ['q22', /^A nonperiodic pulse waveform/]),

        page(html`
          <${H2}>${t('Duty cycle: how long is it awake?', 'الـ duty cycle: صاحية قد إيه؟')}</${H2}>
          <${Def}>${X('<b>Duty cycle:</b> the ratio of the <b>pulse width t<sub>w</sub></b> to the <b>period T</b>, as a percentage.', 'الـ <b>duty cycle</b>: نسبة <b>عرض الـ pulse</b> إلى <b>الـ period</b> كنسبة مئوية.')}</${Def}>
          <${Big}>${'(t<sub>w</sub> / T) × 100%'}</${Big}>
          <${Ex} k=${true} t=${t('Lecture example 1', 'مثال المحاضرة 1')}><${Wave} rows=${[['', [[0, 1], [1, 0], [10, 1]]]]} n=${11} lab=${8} tl=${[[0, '0'], [1, '1'], [10, '10 ms']]} label="HIGH from 0 to 1 ms, next pulse at 10 ms" />
            <p><bdi dir="ltr">(a) T = 10 ms</bdi><br/><bdi dir="ltr">(b) f = 1 / (10 ms) = <b>${1000 / 10} Hz</b></bdi><br/><bdi dir="ltr">(c) (1 / 10) × 100% = <b>${100 / 10}%</b></bdi></p></${Ex}>
          ${S('T goes from one leading edge to the next leading edge. The book prints 1/(100 ms) inside step (b); it must be 10 ms ‡.', 'الـ T من حافة طلوع للي بعدها. والكتاب كاتب <bdi dir="ltr">1/(100 ms)</bdi> في خطوة التردد، والصح <bdi dir="ltr">10 ms</bdi> ‡.')}
          <${Hand}>${t('Units go in pairs: s with Hz, ms with kHz, µs with MHz.', 'الوحدات أزواج: ms مع kHz، و µs مع MHz.')}</${Hand}>`, t('Duty cycle', 'الـ duty cycle')),

        page(html`
          <${Box} kind="exam" title=${t('Exam 2023/24, Question 3', 'امتحان 2023/24، السؤال 3')}>${S('A periodic digital waveform has a pulse width of 25 µs and a period of 150 µs. Find (a) the frequency, (b) the duty cycle.', 'موجة periodic عرض الـ pulse فيها <bdi dir="ltr">25 µs</bdi> والـ period بـ <bdi dir="ltr">150 µs</bdi>. هات التردد والـ duty cycle.')}
            <${Reveal} id="e3"><${Code} lines=${['f = 1 / (150 × 10⁻⁶)', `  = ${(1e6 / 150).toFixed(1)} Hz ≈ ${(1e3 / 150).toFixed(2)} kHz`, 'duty = (25 / 150) × 100%', `     = ${(2500 / 150).toFixed(2)}%`]} /></${Reveal}></${Box}>
          <${Box} kind="watch">${S('The frequency uses the <b>period</b>, never the pulse width. The printed solution of this exam did 1/(25 µs) by mistake.', 'التردد من الـ <b>period</b>، عمره ما بييجي من عرض الـ pulse. حل الامتحان المطبوع حسب <bdi dir="ltr">1/(25 µs)</bdi> بالغلط.')}</${Box}>
          <${Box} kind="brain">${S('Period = 4 times the pulse width. Duty cycle? And 5 times?', 'لو الـ period أربع أضعاف العرض، الـ duty cycle كام؟ ولو خمس أضعاف؟')}<${Reveal} id="d45">${S('1/4 = <b>25%</b>, 1/5 = <b>20%</b>.', 'الأولى <b><bdi dir="ltr">1/4 = 25%</bdi></b>، والتانية <b><bdi dir="ltr">1/5 = 20%</bdi></b>.')}</${Reveal}></${Box}>`),

        fig('lo-duty', 'Drag T and the pulse width', 'حرّك الـ period وعرض الـ pulse'),

        exam(['q25', /period is five times/], ['q30', /period is four times/]),
        exam(['q35', /frequency of 50 Hz/], ['q10', /^What is the period if the clock/]),

        page(html`
          <${Box} kind="exam" title=${t('Midterm 2022/23, Question 1', 'ميدتيرم 2022/23، السؤال 1')}>
            <${Wave} rows=${[['', '10101010']]} n=${8} lab=${8} tl=${[[1, '2'], [2, '4'], [3, '6'], [4, '8'], [6, '12'], [8, '16 ms']]} label="HIGH 2 ms, LOW 2 ms, repeated" />
            ${S('(i) The frequency? (ii) Periodic or nonperiodic? (iii) The duty cycle?', 'المطلوب: التردد، وهل هي periodic ولا nonperiodic، والـ duty cycle.')}
            <${Reveal} id="mw"><${Code} lines=${['T = 4 ms (0 to 4)', `f = 1 / (4 ms) = ${1000 / 4} Hz`, 'periodic: repeats every 4 ms', `duty = (2 / 4) × 100% = ${200 / 4}%`]} /></${Reveal}></${Box}>
          ${S('Also book problems 8 to 11. One <b>full</b> cycle is HIGH plus LOW: do not take 2 ms as the period.', 'وهي كمان مسائل 8 لـ 11 في الكتاب. الدورة <b>الكاملة</b> هي HIGH وبعدها LOW، فمتاخدش <bdi dir="ltr">2 ms</bdi> على إنها الـ period.')}`),

        page(html`
          <${H1}>${t('The clock: everybody\'s heartbeat', 'الـ clock: نبض الدايرة')}</${H1}>
          ${S('A waveform carries bits: HIGH is a 1, LOW is a 0. Each bit occupies a defined time, the <b>bit time</b>.', 'الموجة شايلة bits: الـ HIGH يعني 1 والـ LOW يعني 0. وكل bit له مدة ثابتة اسمها <b>bit time</b>.')}
          <${Def}>${X('<b>Clock:</b> a basic timing waveform; all waveforms are <b>synchronized</b> with it. It is <b>periodic</b>, and its period equals <b>one bit time</b>.', 'الـ <b>clock</b>: موجة توقيت أساسية كل الموجات <b>ماشية معاها</b>. هي <b>periodic</b>، والـ period بتاعها بيساوي <b>bit time واحد</b>.')}</${Def}>
          <${Box} kind="watch">${S('The clock itself <b>does not carry information</b>.', 'الـ clock نفسه <b>مش شايل معلومات</b>.')}</${Box}>
          <${TB} cols="1fr 1.6fr" rows=${[['Edge', 'Its names'], ['LOW → HIGH', 'leading = rising = positive'], ['HIGH → LOW', 'trailing = falling = negative']]} />
          ${S('One cycle runs from a leading edge to the next leading edge = pulse width high + pulse width low.', 'الدورة من leading edge للي بعدها، يعني مدة الـ HIGH زائد مدة الـ LOW.')}`, t('Clock and timing diagrams', 'الـ clock والـ timing diagram')),

        page(html`
          <${H2}>${t('Reading a waveform', 'اقرا الموجة')}</${H2}>
          <${Wave} rows=${[['Clk', Array.from({ length: 12 }, (_, k) => [k / 2, 1 - k % 2])], ['A', '101001']]} n=${6} lab=${32} ticks=${[...'101001']} label="Clock and waveform A" />
          ${S('Waveform A changes at the <b>leading edge</b> of the clock (in other cases at the trailing edge). One bit time at a time you read <b>1 0 1 0 0 1</b>. A group of bits can be a number or a letter.', 'الموجة A بتتغير عند الـ <b>leading edge</b> للـ clock (وفي حالات تانية عند الـ trailing). اقراها bit time ورا التاني: <b><bdi dir="ltr">1 0 1 0 0 1</bdi></b>. ومجموعة bits ممكن تبقى رقم أو حرف.')}
          <${Ex} k=${true} t=${t('Book problem 4: bits to levels', 'مسألة 4 في الكتاب: من bits لمستويات')}><p><bdi dir="ltr"><b>10000101</b></bdi><br/><bdi dir="ltr">${[...'10000101'].map(b => b === '1' ? 'HIGH' : 'LOW').join(', ')}</bdi><br/><bdi dir="ltr"><b>11110011</b></bdi><br/><bdi dir="ltr">${[...'11110011'].map(b => b === '1' ? 'HIGH' : 'LOW').join(', ')}</bdi></p></${Ex}>
          <${Grow} />
          <${Hand}>${t('Two equal bits in a row: the line stays, no edge.', 'لو bitين زي بعض ورا بعض، الخط يفضل مكانه من غير حافة.')}</${Hand}>`),

        page(html`
          <${Box} kind="pencil" title=${t('Your turn: levels to bits', 'دورك: من مستويات لـ bits')}>${S('Positive logic. Set the eight bits.', 'الـ positive logic. ظبّط الـ 8 bits.')}</${Box}>
          <${Drill} id="lv" items=${[
            { q: ['Book problem 3: HIGH, HIGH, LOW, LOW, LOW, LOW, HIGH, HIGH', 'مسألة 3 في الكتاب:<br/><bdi dir="ltr">HIGH, HIGH, LOW, LOW, LOW, LOW, HIGH, HIGH</bdi>'], a: '11000011', why: ['HIGH = 1, LOW = 0.', 'الـ HIGH واحد والـ LOW صفر.'] },
            { q: ['Book problem 3: HIGH, LOW, repeated four times', 'مسألة 3 في الكتاب: <bdi dir="ltr">HIGH, LOW</bdi> وتتكرر أربع مرات'], a: '10'.repeat(4), why: ['It looks like a clock.', 'شكلها زي الـ clock.'] },
            { q: ['Midterm 2022/23: read the wave.', 'ميدتيرم 2022/23: اقرا الموجة.'], wave: '10101110', a: '10101110', why: ['HIGH for three bit times gives 1 1 1.', 'تلات فترات HIGH ورا بعض يعني <bdi dir="ltr">1 1 1</bdi>.'] },
            { q: ['Lecture example: read the wave.', 'مثال المحاضرة: اقرا الموجة.'], wave: '11010100', a: '11010100', why: ['The leftmost bit goes first.', 'أول bit على الشمال بيتبعت الأول.'] }
          ]} />`),

        page(html`
          <${H2}>${t('Timing diagram: waves on one page', 'الـ timing diagram: موجات فوق بعض')}</${H2}>
          <${Def}>${X('<b>Timing diagram:</b> a graph of digital waveforms showing the <b>actual time relationship of two or more waveforms</b>, and how each one changes in relation to the others.', 'الـ <b>timing diagram</b>: رسمة بتوضح <b>علاقة موجتين أو أكتر في الزمن</b>، وكل واحدة بتتغير إمتى بالنسبة للتانية.')}</${Def}>
          ${S('From it you read the state of every waveform at any point in time, and the exact time a waveform changes.', 'منها تعرف حالة كل موجة في أي لحظة، والوقت المظبوط اللي بتتغير فيه.')}
          <${Wave} rows=${[['A', '1010101'], ['B', '0110011'], ['C', '0001111']]} n=${7} lab=${26} rh=${36} ticks=${['1', '2', '3', '4', '5', '6', '7']} label="Waveforms A, B and C" />
          <${Box} kind="brain">${S('In which bit time are A, B and C all HIGH?', 'في أنهي bit time الـ A والـ B والـ C كلهم HIGH؟')}<${Reveal} id="td">${S('Only in bit time <b>7</b>. They all change back LOW at its end.', 'في الـ bit time رقم <b>7</b> بس، وكلهم بينزلوا LOW في آخره.')}</${Reveal}></${Box}>`),

        fig('lo-timing', 'Slide along the time axis', 'امشي على محور الزمن'),

        exam(['q2', /^A timing diagram shows/], ['q11', /^A digital waveform is HIGH from 0 to 1/]),

        page(html`
          <${H1}>${t('One door or eight doors', 'باب واحد ولا تمن أبواب')}</${H1}>
          ${S('<b>Data</b> = groups of bits that convey information. They must move: from memory to the CPU to be added, then the sum to a monitor or back to memory.', 'الـ <b>data</b> مجموعات bits بتوصل معلومة. ولازم تتنقل: من الـ memory للـ CPU يجمعها، وبعدين الناتج للشاشة أو يرجع الـ memory.')}
          <${Two} a=${['Serial', t('<b>Bit by bit</b>, one bit at a time, along a <b>single line</b>.', 'البيانات بتمشي <b>bit ورا bit</b> على <b>خط واحد</b>.')]} b=${['Parallel', t('A <b>group of bits</b> (8 or more) on <b>separate lines at the same time</b>, one line for each bit.', '<b>مجموعة bits</b> (8 أو أكتر) على <b>خطوط منفصلة في نفس اللحظة</b>، خط لكل bit.')]} />
          <${TB} cols=".8fr 1.2fr 1.2fr" rows=${[['', 'Serial', 'Parallel'], ['Lines', 'One', 'Greater number'], ['Speed', 'Slow: one bit at any one instant', 'Faster'], ['Distance', '<b>Long</b>', '<b>Short</b>'], ['Port', 'USB port', 'LPT port'], ['Used in', 'Fax, modem, computer networks', 'Printer']]} />
          ${S('In the figures serial has one data line and a CLK line. Parallel has eight lines, from the MSB to the LSB.', 'في الرسم: الـ serial خط بيانات واحد وخط CLK. والـ parallel 8 خطوط من الـ MSB للـ LSB.')}`, t('Serial and parallel', 'الـ serial والـ parallel')),

        page(html`
          <${Fireside} sub=${t('Tonight: Serial and Parallel argue about the road.', 'الليلة: Serial و Parallel بيتخانقوا على الطريق.')} />
          <${Chat} names=${['Serial', 'Parallel']} lines=${A ? [[1, 'أنا ببعت 8 bits وإنت لسه في أول واحد!'], [0, 'صح. بس أنا محتاج خط واحد، وإنت تمانية.'], [1, 'السلك رخيص.'], [0, 'للطابعة ماشي. ومن مدينة لمدينة؟'], [1, 'غالي أوي... خد الطويلة وأنا القصيرة.'], [0, 'وخلّي بالك، الامتحان بيبدّلنا!']] : [[1, 'I deliver 8 bits while you send one!'], [0, 'True. But I need one line. You need eight.'], [1, 'Wire is cheap.'], [0, 'To the printer, yes. From city to city?'], [1, 'Too expensive... Take the long roads, I keep the short.'], [0, 'Careful: the exam swaps us!']]} />`),

        exam(['q19', /^Parallel transmission requires/], ['q23', /^Parallel transmission is used/]),

        page(html`
          <${H1}>${t('How long does it take?', 'هياخد وقت قد إيه؟')}</${H1}>
          <${TB} cols="1fr 1.6fr" head=${false} rows=${[['bit time', 'T = 1 / f (clock)'], ['serial', '<b>number of bits × T</b>'], ['parallel', '<b>1 × T</b> (one line per bit)']]} />
          <${Ex} k=${true} t=${t('Lecture example: 8 bits, clock 100 kHz', 'مثال المحاضرة: 8 bits والـ clock بـ <bdi dir="ltr">100 kHz</bdi>')}><${Wave} rows=${[['', '11010100']]} n=${8} lab=${8} ticks=${[...'11010100']} label="Serial waveform A" /><p><bdi dir="ltr">T = 1 / (100 kHz) = <b>${1e6 / 1e5} µs</b></bdi><br/><bdi dir="ltr">(a) serial: 8 × 10 µs = <b>${8 * 10} µs</b></bdi><br/><bdi dir="ltr">(b) parallel: <b>10 µs</b></bdi></p></${Ex}>
          <${Box} kind="watch">${S('Both answers, 80 µs and 10 µs, are always among the choices. Underline the word <b>serial</b> or <b>parallel</b> first.', 'الإجابتين <bdi dir="ltr">80 µs</bdi> و <bdi dir="ltr">10 µs</bdi> بيبقوا مع بعض في الاختيارات. حط خط تحت كلمة <b>serial</b> أو <b>parallel</b> الأول.')}</${Box}>`, t('Transfer time', 'وقت النقل')),

        fig('lo-race', 'Ready, steady, clock!', 'استعد، ابدأ، clock!'),

        exam(['q24', /contained in the parallel transmission/], ['q20', /^Serial transmission uses/]),
        exam(['q29', /contained in the serial transmission/], ['q4', /^The term bit means/]),

        page(html`
          <${Box} kind="exam" title=${t('Midterm 2022/23: serial and parallel time', 'ميدتيرم 2022/23: وقت الـ serial والـ parallel')}><${Wave} rows=${[['', '10101110']]} n=${8} lab=${8} tl=${[[1, '1'], [2, '2'], [3, '3'], [4, '4'], [5, '5'], [6, '6'], [7, '7'], [8, '8 µs']]} label="Eight bits, one microsecond each" />
            <${Reveal} id="ms"><${Code} lines=${['bits: 1 0 1 0 1 1 1 0', 'serial:   8 × 1 µs = 8 µs', 'parallel: 1 µs']} /></${Reveal}></${Box}>
          ${S('Also book problems 12 and 13. The text of problem 12 says 1 ms, but the figure is marked in µs ‡.', 'وهي مسألتين 12 و 13 في الكتاب. نص مسألة 12 كاتب <bdi dir="ltr">1 ms</bdi>، بس الرسمة بالـ <bdi dir="ltr">µs</bdi> ‡.')}
          <${Box} kind="pencil">${S('USB at 480 Mbps: how long for 16 bits in series?', 'الـ USB سرعته <bdi dir="ltr">480 Mbps</bdi>: 16 bits ورا بعض ياخدوا كام؟')}<${Reveal} id="usb"><${Code} lines=${['t = 16 / (480 × 10⁶)', `  = ${(16 / 480 * 1000).toFixed(1)} × 10⁻⁹ s = ${(16 / 480 * 1000).toFixed(1)} ns`]} /></${Reveal}></${Box}>`),


        page(html`
          <${H1}>${t('Hardware you can rewrite', 'دايرة بتتكتب من جديد')}</${H1}>
          ${S('<b>Programmable logic</b> requires both <b>hardware and software</b>. The devices can be programmed to perform <b>specified logic functions</b>, by the <b>manufacturer or by the user</b>.', 'الـ <b>programmable logic</b> محتاج <b>hardware و software</b>. الأجهزة دي بتتبرمج عشان تنفذ <b>وظيفة منطقية محددة</b>، والبرمجة من <b>المصنع أو من المستخدم</b>.')}
          <${Ex} k=${true} t=${t('Better than fixed-function logic, because:', 'أحسن من الـ fixed-function في إيه؟')}><${OL} items=${A ? ['مساحة <b>أقل بكتير</b> على البوردة لنفس كمية المنطق.', 'تعدّل التصميم <b>من غير ما تغير أسلاك أو قطع</b>.', 'التنفيذ في الغالب <b>أسرع وأرخص</b>.'] : ['It uses <b>much less board space</b> for the same amount of logic.', 'Designs can be <b>readily changed without rewiring</b> or replacing components.', 'A design is generally implemented <b>faster and with less cost</b>.']} /></${Ex}>
          ${S('For small segments of logic, fixed-function logic may be more efficient.', 'لو الدايرة صغيرة ممكن الـ fixed-function يبقى أنسب.')}
          <${Grow} />
          <${Hand}>${t('Two families: PLD and FPGA.', 'عيلتين: الـ PLD والـ FPGA.')}</${Hand}>`, t('Programmable logic', 'الـ programmable logic')),

        page(html`
          <${H2}>${t('SPLD: the small original', 'الـ SPLD: الأصل الصغير')}</${H2}>
          ${S('The original PLD, for small-scale applications. It replaces up to <b>ten</b> fixed-function ICs; packages of 24 to 28 pins.', 'هو الأصل، وللتطبيقات الصغيرة. بيحل محل لحد <b>10</b> ICs، وعدد رجوله من 24 لـ 28.')}
          <${Two} a=${['PAL', t('Programmable array logic. Programmed <b>one time</b>. Programmable AND array, fixed OR array.', 'اختصار programmable array logic. بيتبرمج <b>مرة واحدة</b>. الـ AND بتتبرمج والـ OR ثابتة.')]} b=${['GAL', t('Generic array logic. <b>Reprogrammed many times</b>. Reprogrammable AND array, fixed OR array, programmable outputs.', 'اختصار generic array logic. بيتبرمج <b>مرات كتير</b>. الـ AND بتتبرمج من تاني، والـ OR ثابتة، والمخارج بتتبرمج.')]} />
          <${H2}>${t('CPLD: many SPLDs on one chip', 'الـ CPLD: كذا SPLD على chip واحدة')}</${H2}>
          ${S('From 2 to 64 <b>logic array blocks (LABs)</b>, each roughly one SPLD, joined by a <b>programmable interconnection array (PIA)</b>. Packages of 44 to 160 pins. It can make decoders, encoders, multiplexers, demultiplexers, adders.', 'فيه من 2 لـ 64 بلوك اسمهم <b>LAB</b> (logic array block)، كل واحد تقريبًا SPLD، وبيوصلهم الـ <b>PIA</b> (programmable interconnection array). ورجوله من 44 لـ 160. وبينفذ decoders و encoders و multiplexers و demultiplexers و adders.')}
          <${Grow} />
          <${Hand}>${t('GAL = again and again.', 'الـ PAL مرة، والـ GAL مرات.')}</${Hand}>`),

        page(html`
          <${H2}>${t('FPGA: the city', 'الـ FPGA: المدينة')}</${H2}>
          ${S('Generally more complex, with a <b>much higher density</b> than a CPLD and a different architecture. Three basic elements:', 'أعقد من الـ CPLD في الغالب، و<b>كثافته أعلى بكتير</b>، وتركيبه مختلف. فيه 3 عناصر أساسية:')}
          <${Tree} rows=${[[['Logic blocks', '', 1], ['I/O blocks', '', 1]], [['Programmable interconnections', '', 1]]]} />
          <${Two} a=${['Fine-grained', t('Simple logic blocks.', 'الـ logic blocks بسيطة.')]} b=${['Coarse-grained', t('Larger logic blocks.', 'الـ logic blocks أكبر.')]} />
          ${S('It can have tens of thousands of logic blocks and packages (BGA) with over 1000 pins.', 'ممكن يبقى فيه عشرات الآلاف من الـ logic blocks، وأغلفة (BGA) فيها أكتر من 1000 رجل.')}
          <${Grow} />
          <${Hand}>${t('Fine sand, coarse gravel: small or large blocks.', 'الـ fine زي الرمل، والـ coarse زي الزلط.')}</${Hand}>`),

        page(html`
          <${H2}>${t('The whole family', 'العيلة كلها')}</${H2}>
          <${Tree} rows=${[[['Programmable logic', '', 1]], [['PLD', 'programmable logic device', 1], ['FPGA', 'field-programmable gate array', 1]], [['SPLD', 'simple PLD'], ['CPLD', 'complex PLD']]]} />
          <${Box} kind="pencil" title=${t('Unpack the letters', 'فك الاختصار')}><${Match} id="ac" left=${['PAL', 'GAL', 'LAB', 'PIA']} right=${['generic array logic', 'programmable interconnection array', 'programmable array logic', 'logic array block']} answer=${[2, 0, 3, 1]} /></${Box}>`),

        exam(['q26', /^Programmable logic devices can/], ['q33', /^The FPGA is a/]),
        exam(['q7', /^A CPLD is a/], ['q6', /^VHDL is a/]),

        page(html`
          <${H2}>${t('Design flow: from idea to chip', 'الـ design flow: من الفكرة للشريحة')}</${H2}>
          <${OL} items=${A ? ['خطوة <b>design entry</b>: تدخل التصميم بلغة <b>HDL</b> (hardware description language) زي VHDL و Verilog و AHDL، أو بالرسم، أو بـ state diagram. مش مربوطة بشريحة.', 'خطوة <b>functional simulation</b>: نتأكد إن الدايرة شغالة صح. فيه غلط؟ ارجع لأول خطوة.', 'خطوة <b>synthesis</b>: التصميم يبقى <b>netlist</b> بشكل قياسي مش مربوط بشريحة.', 'خطوة <b>implementation</b>: يتوزع على الشريحة المحددة ويطلع الـ bitstream ‡.', 'خطوة <b>timing simulation</b>: نتأكد إن مفيش مشاكل من الـ <b>propagation delays</b>.', 'خطوة <b>download</b>: الـ <b>bitstream</b> ينزل على الشريحة.'] : ['<b>Design entry</b>: by text (an <b>HDL</b>, hardware description language: VHDL, Verilog, AHDL), graphically (schematic), or a state diagram. Device independent.', '<b>Functional simulation</b>: confirms the circuit works as expected. Flaws send you back to step 1.', '<b>Synthesis</b>: translated into a <b>netlist</b>, a standard form, device independent.', '<b>Implementation</b>: mapped into the specific device; a bitstream is generated ‡.', '<b>Timing simulation</b>: no timing problems due to <b>propagation delays</b>.', '<b>Download</b>: the <b>bitstream</b> goes to the device.']} />
          ${S('You need a computer with a <b>software development package</b>, and a development board or programming fixture that holds the device.', 'محتاج كمبيوتر عليه <b>برنامج التطوير</b>، وبوردة أو جهاز برمجة فيه الشريحة.')}`, t('Programming process', 'خطوات البرمجة')),

        page(html`
          <${H2}>${t('Three loose ends', 'تلات حاجات فاضلين')}</${H2}>
          <${Ex} t=${t('Download, two ways', 'التنزيل بطريقتين')}><p>${X('In a device programmer, or in the system itself: <b>ISP</b> (in-system programming) with a JTAG interface.', 'في جهاز برمجة، أو جوه النظام نفسه: <b>ISP</b> (in-system programming) عن طريق JTAG.')}</p></${Ex}>
          <${Ex} t=${t('Volatile devices', 'الأجهزة الـ volatile')}><p>${X('They lose their contents at reset or power off, so the bitstream is reloaded from a memory.', 'بتفقد محتواها لما الكهربا تقطع أو مع reset، فالـ bitstream بيتحمل تاني من memory.')}</p></${Ex}>
          <${Ex} t=${t('The compiler', 'الـ compiler')} k=${true}><p>${X('Controls the design flow and translates <b>source code</b> into <b>object code</b> that can be logically tested or downloaded to a target device.', 'بيتحكم في الـ design flow، وبيحول الـ <b>source code</b> لـ <b>object code</b> يتجرب أو ينزل على الشريحة.')}</p></${Ex}>
          <${Grow} />
          <${Hand}>${t('Functional simulation: before synthesis. Timing simulation: after mapping.', 'الـ functional قبل الـ synthesis، والـ timing بعد التوزيع على الشريحة.')}</${Hand}>`),

        page(html`
          <${Interview} title=${t('Tonight: the Microcontroller', 'ضيف الليلة: الـ microcontroller')} sub=${t('A small computer on a chip', 'كمبيوتر صغير على شريحة')} lines=${A ? [
            ['المذيع', 'الناس بتلخبط بينك وبين الـ PLD.'], ['هو', 'أنا دوايري الداخلية <b>ثابتة</b>. <b>البرنامج</b> (تعليمات) بيقولي أعمل إيه.'], ['المذيع', 'والـ PLD؟'], ['هو', 'البرنامج عنده بيحدد <b>الوظيفة المنطقية نفسها</b>، يعني بيغيّر الدايرة.'], ['المذيع', 'بيبرمجوك بإيه؟'], ['هو', 'في الغالب بـ C أو BASIC.'], ['المذيع', 'وبتشتغل فين؟'], ['هو', 'في الـ <b>embedded systems</b>: أنظمة لوظيفة واحدة أو كام وظيفة جوه نظام أكبر. تلفزيون، موتور عربية، أجهزة البيت، ترموستات، موبايل، لعب أطفال.']
          ] : [
            ['Host', 'People mix you up with a PLD.'], ['MCU', 'My internal circuits are <b>fixed</b>. A <b>program</b> (instructions) directs my operation.'], ['Host', 'And the PLD?'], ['MCU', 'There the program determines the <b>logic function</b> itself. It changes the circuit.'], ['Host', 'How are you programmed?'], ['MCU', 'Generally in C or BASIC.'], ['Host', 'And where do you work?'], ['MCU', 'In <b>embedded systems</b>: designed for one or a few dedicated functions inside a larger system. Televisions, car engines, home appliances, thermostats, cell phones, toys.']
          ]} />
          <${Grow} />
          <${Hand}>${t('MCU: a program runs. PLD: a program builds.', 'هنا البرنامج بيشتغل، وفي الـ PLD البرنامج بيبني.')}</${Hand}>`),

        page(html`
          <${H1}>${t('The ready-made chips', 'الـ ICs الجاهزة')}</${H1}>
          <${Def}>${X('<b>Monolithic IC:</b> an electronic circuit constructed entirely on a <b>single small chip of silicon</b>: transistors, diodes, resistors, capacitors.', 'الـ <b>monolithic IC</b>: دايرة كاملة على <b>شريحة سيليكون واحدة</b> فيها الترانزستورات والدايودات والمقاومات والمكثفات.')}</${Def}>
          ${S('Why? <b>Small size, high reliability, low cost, low power consumption.</b>', 'مميزاتها: <b>حجم صغير، واعتمادية عالية، وسعر قليل، واستهلاك طاقة قليل.</b>')}
          ${S('Digital ICs are <b>fixed-function</b> or <b>programmable</b>. In fixed-function devices the manufacturer sets the functions and they <b>cannot be altered</b>.', 'الـ ICs الرقمية <b>fixed-function</b> أو <b>programmable</b>. والـ fixed-function وظيفتها من المصنع و<b>مبتتغيرش</b>.')}
          <${Two} a=${[t('Through-hole', 'الـ through-hole'), t('Pins go through holes in the PCB. Most common: <b>DIP</b> (dual in-line package).', 'رجولها في خروم البوردة. أشهرها <b>DIP</b> (dual in-line package).')]} b=${[t('Surface-mount', 'الـ surface-mount'), t('Soldered on one side, no holes, much smaller. Example: <b>SOIC</b> (small-outline IC).', 'بتتلحم على السطح من غير خروم وأصغر بكتير. مثال: <b>SOIC</b> (small-outline IC).')]} />
          ${S('Others: SSOP, PLCC, LCC, LQFP, CSP, FBGA.', 'وأنواع تانية: <bdi dir="ltr">SSOP, PLCC, LCC, LQFP, CSP, FBGA</bdi>.')}`, t('Fixed-function ICs', 'الـ ICs الجاهزة')),

        page(html`
          <${H2}>${t('Where is pin 1?', 'رجل 1 فين؟')}</${H2}>
          ${S('Look from the <b>top</b>. Pin 1 is marked by a <b>dot</b>, a <b>notch</b> or a <b>beveled edge</b>.', 'بص من <b>فوق</b>. رجل 1 معلّم عليها بـ <b>نقطة</b> أو <b>notch</b> أو <b>حافة مشطوفة</b>.')}
          <${Two} a=${['DIP', t('Notch upward: pin 1 is the <b>top left</b>. Numbers go down, across, then up. 16 pins: pin 16 is the top right.', 'الـ notch لفوق: رجل 1 <b>فوق على الشمال</b>. الترقيم لتحت، ويعدي، ويطلع. في 16 رجل، رقم 16 فوق على اليمين.')]} b=${['PLCC, LCC', t('Pin 1 is at the <b>centre of one side</b>. Numbers go <b>counterclockwise</b>.', 'رجل 1 في <b>نص ضلع</b>، والترقيم <b>عكس عقارب الساعة</b>.')]} />
          <${Box} kind="brain">${S('A 14-pin DIP. Which pin is opposite pin 1? And opposite pin 7?', 'عندك DIP فيها 14 رجل. مين قصاد رجل 1؟ ومين قصاد رجل 7؟')}<${Reveal} id="p14">${S('Pin <b>14</b>, and pin <b>8</b>. Opposite pins always add up to 15 (our trick: number of pins + 1).', 'رجل <b>14</b>، ورجل <b>8</b>. المتقابلين مجموعهم دايمًا 15 (حيلة من عندنا: عدد الرجول زائد 1).')}</${Reveal}></${Box}>`),

        fig('lo-dip', 'Count around the chip', 'عد حوالين الشريحة'),

        page(html`
          <${H2}>${t('How many gates inside?', 'جواها كام gate؟')}</${H2}>
          <${TB} cols=".62fr 1.35fr 1.4fr" rows=${[['Class', 'Scale', 'Gates per chip'], ['SSI', 'small', 'up to 10'], ['MSI', 'medium', '10 to 100'], ['LSI', 'large', 'more than 100 to 10,000'], ['VLSI', 'very large', 'more than 10,000 to 100,000'], ['ULSI', 'ultra large', 'more than 100,000']]} />
          ${S('The last two letters are always <b>scale integration</b>.', 'آخر حرفين دايمًا <b>scale integration</b>.')}
          <${UL} items=${A ? ['في الـ <b>SSI</b>: البوابات الأساسية والـ flip-flops.', 'في الـ <b>MSI</b>: الـ encoders والـ decoders والـ counters والـ registers والـ multiplexers ودوائر الحساب وmemories صغيرة.', 'في الـ <b>LSI</b>: الـ memories.', 'في الـ <b>ULSI</b>: memories و microprocessors أكبر.'] : ['<b>SSI</b>: basic gates and flip-flops.', '<b>MSI</b>: encoders, decoders, counters, registers, multiplexers, arithmetic circuits, small memories.', '<b>LSI</b>: includes memories.', '<b>ULSI</b>: very large memories and larger microprocessors.']} />
          <${Grow} />
          <${Hand}>${t('S, M, L, VL, UL: like T-shirt sizes.', 'زي مقاسات التيشيرتات: S ثم M ثم L.')}</${Hand}>`),

        exam(['q8', /^A fixed-function IC package/], ['q9', /^An LSI device/]),

        page(html`
          <${H1}>${t('Two screens on the lab table', 'شاشتين على ترابيزة المعمل')}</${H1}>
          <${Ex} t=${t('Oscilloscope', 'الـ oscilloscope')} k=${true}><p>${X('One of the most widely used instruments for testing and troubleshooting. Draws a graph: <b>vertical = voltage, horizontal = time</b>. Measures amplitude, period, frequency, pulse width, duty cycle, rise and fall time. Many have <b>two</b> channels, some four. A digital scope samples with an <b>ADC</b>.', 'بيرسم الإشارة: <b>الرأسي جهد والأفقي زمن</b>. بيقيس الـ amplitude والـ period والتردد والـ pulse width والـ duty cycle والـ rise time والـ fall time. غالبًا <b>قناتين</b> وأحيانًا 4. والنوع الـ digital بيعمل sampling بـ <b>ADC</b>.')}</p></${Ex}>
          <${Ex} t=${t('Logic analyzer', 'الـ logic analyzer')} k=${true}><p>${X('Measures <b>multiple digital signals</b>, with <b>16 to 136</b> input channels.', 'بيقيس <b>إشارات digital كتير مع بعض</b>، من <b>16 لـ 136</b> قناة.')}</p></${Ex}>
          <${Def}>${X('<b>Many</b> signals, only their levels: logic analyzer. A <b>few</b> signals, timing and amplitude: oscilloscope.', 'إشارات <b>كتير</b> وعايز مستوياتها: logic analyzer. إشارات <b>قليلة</b> وعايز التوقيت والارتفاع: oscilloscope.')}</${Def}>
`, t('Test instruments', 'أجهزة القياس')),

        page(html`
          <${H2}>${t('A maker and a meter', 'واحد بيولد وواحد بيقيس')}</${H2}>
          <${Ex} t=${t('Signal generators', 'الـ signal generators')}><p>${X('Specifically designed to <b>generate digital signals</b> with precise edges and amplitudes: streams of 1s and 0s that test buses and microprocessors. Function and arbitrary waveform generators also give sine and triangular waves.', 'متصممة مخصوص عشان <b>تولد إشارات digital</b> دقيقة: سلاسل 0 و 1 نختبر بيها الـ buses والـ microprocessors. وفيه أنواع بتطلع كمان sine و triangular.')}</p></${Ex}>
          <${Ex} t=${t('Digital multimeter (DMM)', 'الـ digital multimeter (DMM)')}><p>${X('ac and dc <b>voltage, current, resistance</b>. For current: in <b>series</b>. Best for the dc supply and <b>continuity</b>; <b>not used for digital signals</b>. Never measure resistance with the power on ‡.', 'بيقيس <b>الجهد والتيار والمقاومة</b>. للتيار يتوصل <b>على التوالي</b>. ممتاز لمصدر الجهد والـ <b>continuity</b>، و<b>مش للإشارات الـ digital</b>. ومتقيسش مقاومة والكهربا واصلة ‡.')}</p></${Ex}>
          <${Grow} />
          <${Hand}>${t('For digital signals use the oscilloscope: they are not sine waves.', 'للإشارات الـ digital استخدم الـ oscilloscope، لأنها مش sine.')}</${Hand}>`),

        exam(['q32', /^Logic analyzers are used/], ['q37', /^Signal Generators are/]),

        page(html`
          <${Ex} t=${t('DC power supply', 'الـ dc power supply')} k=${true}><p>${X('Converts <b>ac</b> power from the standard wall outlet into <b>regulated dc</b> voltage. All digital circuits require dc; most logic circuits need <b>1.2 V to 5 V</b>. Used in design, development and troubleshooting when in-system power is not available.', 'بيحول الـ <b>ac</b> من الفيشة لـ <b>dc منتظم</b>. كل الدوائر الـ digital محتاجة dc، وأغلبها من <bdi dir="ltr">1.2 V</bdi> لـ <bdi dir="ltr">5 V</bdi>. بنستخدمه في التصميم والأعطال لما مصدر النظام مش متاح.')}</p></${Ex}>
          <${Hand} red=${true}>${t('ac to dc. The exam writes it backwards.', 'من ac لـ dc. والامتحان بيعكسها.')}</${Hand}>
          <${Box} kind="exam">${mq('q39', /^The power supply converts/)}</${Box}>`),

        page(html`
          <${Dumb} qa=${A ? [
            ['الـ bit time والـ period بتاع الـ clock نفس الحاجة؟', 'قيمتهم واحدة، لأن الـ period بتاع الـ clock بيساوي bit time واحد.'],
            ['لو الـ duty cycle زاد، التردد بيزيد؟', 'لأ. التردد من الـ period بس، والـ duty cycle بيغيّر عرض الـ pulse جوه نفس الـ period.'],
            ['الأعمدة بعد الـ sampling مش digital؟', 'لسه لأ. ارتفاعها أي قيمة. لازم quantizing وبعدين encoding.'],
            ['ليه الـ parallel مش دايمًا أحسن؟', 'أسرع فعلًا، بس محتاج خط لكل bit، وده غالي في المسافات الطويلة.']
          ] : [
            ['Are the bit time and the clock period the same thing?', 'They have the same value: the clock period equals one bit time.'],
            ['If the duty cycle grows, does the frequency grow?', 'No. The frequency comes from the period only. The duty cycle changes the pulse width inside the same period.'],
            ['Are the bars after sampling digital?', 'Not yet. They can have any height. Quantizing and encoding must follow.'],
            ['Why is parallel not always better?', 'It is faster, but it needs one line for each bit, and that is too expensive over long distances.']
          ]} />`, t('Questions and summary', 'أسئلة وخلاصة')),

        page(html`
          <${Bullets} items=${A ? [
            'الـ analog قيم متصلة، والـ digital قيم منفصلة.', 'الترتيب: <bdi dir="ltr">Sampling → Quantizing → Encoding</bdi>.', 'الحجم بالـ bits: الـ rate في الثواني في الـ resolution. اقسم على 8 وبعدين 1024.', 'في الـ positive logic الـ HIGH واحد والـ LOW صفر.', 'الـ pulse width بين نقطتين الـ <bdi dir="ltr">50%</bdi>.', 'التردد مقلوب الـ period، والـ duty cycle عرض الـ pulse على الـ period.', 'الـ clock periodic ومش شايل معلومات.', 'الـ serial خط واحد ومسافات طويلة، والـ parallel خط لكل bit ومسافات قصيرة.', 'الـ PAL مرة، والـ GAL مرات، والـ FPGA أعلى كثافة.', 'الـ logic analyzer لإشارات كتير، والـ power supply من ac لـ dc.'
          ] : [
            'Analog = continuous values. Digital = discrete values.', 'Sampling → Quantizing → Encoding.', 'bits = rate × seconds × resolution; / 8, then / 1024.', 'Positive logic: HIGH = 1, LOW = 0.', 'Pulse width: between the 50% points.', 'f = 1/T. Duty cycle = (t<sub>w</sub> / T) × 100%.', 'The clock is periodic and carries no information.', 'Serial: one line, long distance, n × T. Parallel: a line per bit, short distance, 1 × T.', 'PAL: one time. GAL: many times. FPGA: highest density.', 'Logic analyzer: many digital signals. Power supply: ac to dc.'
          ]} />`),

        page(html`
          <div className="hf-end">
            <${H1}>${t('You can hear the stairs now.', 'بقيت شايف السلم جوه الصوت.')}</${H1}>
            <${P}>${t('Next chapter: what those 0s and 1s are worth.', 'الفصل الجاي: الأصفار والوحايد دي بكام.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [1], t: Date.now() } }}>${t('Take the Lecture 1 quiz', 'حل كويز المحاضرة 1')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 1, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 1, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
