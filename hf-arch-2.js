// Head First chapter for Computer Architecture Lecture 2 (built on hf.js), English + Egyptian Arabic, same pages in both.
// ENIAC and its switches, the stored program, the 40-bit word, the inside of the IAS, the flowchart, a full trace, the 21 instructions, transistors to ULSI, pipelining, balance, x86, RISC and ARM.
(function () {
  const H = window.HF; H.chapters.arch = H.chapters.arch || {};
  const { html, T } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-arch2')) {
    const s = document.createElement('style'); s.id = 'hf-css-arch2';
    s.textContent = `
.hfb .hf-arch2-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:7px; overflow:hidden; }
.hfb .hf-arch2-tb > span{ padding:4px 7px; font:500 13.5px/1.3 var(--body); border-top:1px solid var(--hf-grey2); color:var(--ink); overflow-wrap:break-word; }
.hfb .hf-arch2-tb > span.h{ font-weight:800; background:var(--hf-line); color:var(--paper); border-top:0; } .hfb .hf-arch2-tb > span.k{ font-weight:700; background:var(--hf-grey); }
.hf-ar .hf-arch2-tb:not([dir="ltr"]) > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-arch2-tb.mono > span{ font-family:var(--mono); font-size:13px; white-space:nowrap; }
.hfb .hf-arch2-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-arch2-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); min-width:0; } .hfb .hf-arch2-two > div:first-child{ border-color:var(--hf-k); }
.hfb .hf-arch2-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:3px; color:var(--ink); } .hfb .hf-arch2-two p{ margin:0; font-size:13.5px; line-height:1.32; color:var(--ink); } .hf-ar .hf-arch2-two p{ line-height:1.52; }
.hfb .hf-arch2-u{ margin:0; direction:ltr; text-align:left; font:700 13.5px/1.5 var(--mono); color:var(--ink); padding:6px 10px; background:var(--hf-grey); border-left:3px solid var(--hf-k); font-variant-ligatures:none; } .hfb .hf-arch2-u b{ color:var(--hf-k); }
.hfb .hf-arch2-ans{ margin:0 0 4px; font-size:13.5px; line-height:1.34; color:var(--ink); direction:ltr; text-align:left; }
.hfb .hf-arch2-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:7px; background:var(--paper); }
.hfb .hf-arch2-ch{ display:grid; gap:5px; direction:ltr; } .hfb .hf-arch2-ch button{ min-width:0; font:700 13.5px/1.1 var(--body); min-height:34px; padding:3px 4px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-arch2-ch button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); } .hfb .hf-arch2-ch button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); } .hfb .hf-arch2-ch button.on{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-arch2-cap{ margin:0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:38px; } .hf-ar .hf-arch2-cap{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; direction:rtl; text-align:right; }
.hfb .hf-arch2-ask{ margin:0; min-height:56px; font:600 15px/1.35 var(--body); color:var(--ink); } .hf-ar .hf-arch2-ask{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; } .hfb .hf-arch2-ask.m{ font:700 14px/1.5 var(--mono); min-height:24px; direction:ltr; text-align:center; }
`;
    document.head.appendChild(s);
  }

  /* ── a small IAS: the slide's opcodes, a 20-bit encoder and decoder, and a machine that follows the flowchart ── */
  const OPC = { 'LOAD MQ': '00001010', 'LOAD MQ,M(X)': '00001001', 'STOR M(X)': '00100001', 'LOAD M(X)': '00000001', 'LOAD -M(X)': '00000010', 'LOAD |M(X)|': '00000011', 'LOAD -|M(X)|': '00000100', 'JUMP M(X,0:19)': '00001101', 'JUMP M(X,20:39)': '00001110', 'JUMP +M(X,0:19)': '00001111', 'JUMP +M(X,20:39)': '00010000', 'ADD M(X)': '00000101', 'ADD |M(X)|': '00000111', 'SUB M(X)': '00000110', 'SUB |M(X)|': '00001000', 'MUL M(X)': '00001011', 'DIV M(X)': '00001100', 'LSH': '00010100', 'RSH': '00010101', 'STOR M(X,8:19)': '00010010', 'STOR M(X,28:39)': '00010011' };
  const bin = (n, w) => n.toString(2).padStart(w, '0'), nm = (o, x) => o.replace('X', x), enc = (o, x) => OPC[o] + ' ' + bin(x, 12);
  function trace(words, data, pc, n) {
    let ibr = null, ac = null, fetches = 0, uses = 0; const m = { ...data }, rows = [];
    for (let i = 0; i < n; i++) {
      let ins, from; if (ibr) { ins = ibr; ibr = null; pc++; from = 'IBR'; } else { [ins, ibr] = words[pc]; fetches++; from = 'word ' + pc; }
      const [o, x] = ins; let p = String(pc);
      if (o === 'LOAD M(X)') { ac = m[x]; uses++; } else if (o === 'ADD M(X)') { ac += m[x]; uses++; } else if (o === 'SUB M(X)') { ac -= m[x]; uses++; } else if (o === 'STOR M(X)') { m[x] = ac; uses++; } else if (o === 'JUMP M(X,0:19)') { pc = x; ibr = null; p += ', ' + pc; }
      rows.push([nm(o, x), from, p, ibr ? ibr[0].split(' ')[0] : '-', String(ac)]);
    }
    return { rows, m, ac, fetches, uses };
  }
  const T1 = trace({ 8: [['LOAD M(X)', 100], ['ADD M(X)', 101]], 9: [['STOR M(X)', 102], ['JUMP M(X,0:19)', 8]] }, { 100: 5, 101: 7 }, 8, 4);

  const Chips = ({ items, on, pick, cols }) => html`<div className="hf-arch2-ch" style=${{ gridTemplateColumns: `repeat(${cols || items.length}, minmax(0,1fr))` }}>${items.map((x, j) => html`<button key=${j} className=${on === j ? 'on' : ''} aria-pressed=${String(on === j)} onClick=${() => pick(j)}>${x}</button>`)}</div>`;
  // a small quiz with numbered items: a clue, choices, and the reason
  function Game({ id, items, choices, cols, mono }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id + ':k', 0), [pick, setPick] = H.K.useSlot(id, {}), s = items[k], p = pick[k], right = items.filter((x, j) => pick[j] === x.a).length;
    return html`<div className="hf-arch2-game hf-in"><${Chips} items=${items.map((x, j) => (j + 1) + (pick[j] == null ? '' : pick[j] === x.a ? ' ✓' : ' ✗'))} on=${k} pick=${setK} />
      <p className=${'hf-arch2-ask' + (mono ? ' m' : '')}>${T(ar ? s.qa || s.q : s.q)}</p>
      <div className="hf-arch2-ch" style=${{ gridTemplateColumns: `repeat(${cols}, minmax(0,1fr))` }}>${choices.map((f, j) => html`<button key=${j} className=${p == null ? '' : j === s.a ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p == null && setPick(Object.assign({}, pick, { [k]: j }))}>${f}</button>`)}</div>
      <p className="hf-arch2-cap">${p == null ? (ar ? 'اختار إجابة.' : 'Pick an answer.') : T((p === s.a ? (ar ? 'صح! ' : 'Right. ') : (ar ? 'مش دي. ' : 'Not that one. ')) + (ar ? s.wa : s.w))}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setK((k + 1) % items.length)}>${ar ? 'اللي بعده' : 'Next one'}</button>${Object.keys(pick).length > 0 && html`<span className="hf-score"><bdi dir="ltr">${right} / ${items.length}</bdi></span>`}${Object.keys(pick).length > 0 && html`<button className="hf-btn" onClick=${() => { setPick({}); setK(0); }}>${ar ? 'امسح' : 'Clear'}</button>`}</div></div>`;
  }
  const RN = ['MBR', 'MAR', 'IR', 'IBR', 'PC', 'AC, MQ'];
  const RG = [
    { a: 1, q: 'I tell memory <b>where</b>: the address of the word to be written or read.', qa: 'أنا اللي بقول للـ memory <b>فين</b>: عنوان الكلمة اللي هتتكتب أو تتقري.', w: 'MAR is the door for addresses, 12 bits.', wa: 'الـ MAR باب العناوين، 12 bits.' },
    { a: 3, q: 'The right-hand instruction sits in me and waits.', qa: 'التعليمة اليمين بتقعد عندي وتستنى.', w: 'IBR, 20 bits: one whole instruction.', wa: 'الـ IBR طوله 20 bits: تعليمة كاملة.' },
    { a: 0, q: 'Every word between memory or I/O and the CPU passes through me.', qa: 'أي كلمة بين الـ memory أو الـ I/O والـ CPU لازم تعدي عليّا.', w: 'MBR holds the word itself, 40 bits.', wa: 'الـ MBR بيشيل الكلمة نفسها، 40 bits.' },
    { a: 4, q: 'I hold the address of the next instruction <b>pair</b>.', qa: 'أنا شايل عنوان <b>جوز</b> التعليمات الجاي.', w: 'PC: one address is enough for two instructions.', wa: 'الـ PC: عنوان واحد كفاية لتعليمتين.' },
    { a: 2, q: 'I hold only 8 bits: the opcode being executed now.', qa: 'أنا شايل 8 bits بس: الـ opcode اللي بيتنفذ دلوقتي.', w: 'IR feeds the control circuits.', wa: 'الـ IR بيغذي الـ control circuits.' },
    { a: 5, q: 'We keep the operands and results of ALU operations.', qa: 'إحنا بنشيل أرقام ونتايج عمليات الـ ALU.', w: 'AC and MQ. An 80-bit product needs both.', wa: 'هم AC و MQ، والضرب نتيجته 80 bits فمحتاج الاتنين.' }];
  const DC = ['LOAD M(X)', 'ADD M(X)', 'STOR M(X)', 'SUB M(X)', 'JUMP M(X,0:19)', 'DIV M(X)'];
  const DG = [['ADD M(X)', 101], ['STOR M(X)', 102], ['LOAD M(X)', 500], ['JUMP M(X,0:19)', 8], ['SUB M(X)', 201]].map(([o, x]) => ({ a: DC.indexOf(o), q: enc(o, x), w: `opcode ${OPC[o]}, address ${bin(x, 12)} = ${x}: <b>${nm(o, x)}</b>`, wa: `الـ opcode والعنوان ${x} مع بعض: <span class="ltr"><b>${nm(o, x)}</b></span>` }));

  H.chapters.arch[2] = {
    title: 'Computer Evolution, the IAS and Performance', kicker: 'Chapter 2', run: 'evolution, the IAS, performance',
    ar: { title: 'تطور الكمبيوتر والـ IAS والأداء', kicker: 'الفصل 2', run: 'تطور الكمبيوتر والـ IAS والأداء' },
    pages(K, kit) {
      const { H1, H2, H3, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, Code } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(t(en, ar));
      const lec = kit.course.lectures.find(l => l.n === 2), arQ = ((window.AR && window.AR.arch && window.AR.arch.lectures && window.AR.arch.lectures[2]) || {}).quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' questions (with src) and our practice questions (without), found by a piece of their text
      const ask = (id, re, src) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const mq = (id, re) => ask(id, re, true), pq = (id, re) => ask(id, re, false);
      const page = (el, sec) => ({ el, sec }), S = (en, ar) => html`<p className="hf-p small hf-in">${X(en, ar)}</p>`, l2 = s => `<bdi dir="ltr">${s}</bdi>`;
      const TB = ({ cols, rows, head, ltr, mono }) => html`<div className=${'hf-arch2-tb hf-in' + (mono ? ' mono' : '')} dir=${ltr ? 'ltr' : null} style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-arch2-two hf-in">${[a, b].map((x, i) => html`<div key=${i}><b className="t">${T(x[0])}</b><p>${T(x[1])}</p></div>`)}</div>`;
      const U = (...s) => html`<p className="hf-arch2-u hf-in">${T(s.join('<br>'))}</p>`;
      const Ans = ({ lines }) => html`<div>${lines.map((l, i) => html`<p key=${i} className="hf-arch2-ans">${T(l)}</p>`)}</div>`;
      const fig = (name, en, ar) => html`<${Fig} name=${name} head=${t(en, ar)} />`;
      const Q = (...m) => m.map((x, i) => html`<${Box} key=${i} kind="exam">${x}</${Box}>`);
      const PQ = (...m) => html`<${Box} kind="exam" title=${t('Practice questions', 'أسئلة تدريب')}>${m.map((x, i) => html`<div key=${i} style=${{ marginTop: i ? '10px' : 0 }}>${x}</div>`)}</${Box}>`;
      const WR = (id, src, q, lines) => html`<${Box} kind="exam" title=${t('Written question', 'سؤال مقالي')}><p className="hf-arch2-ans"><b>${src}</b></p><p className="hf-arch2-ans">${T(q)}</p><${Reveal} id=${id}><${Ans} lines=${lines} /></${Reveal}></${Box}>`;
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('Imagine that opening a new app on your phone meant pulling out hundreds of cables and setting thousands of switches by hand. What would you change in the <b>design</b> so that it never happens again?', 'تخيل إنك عشان تفتح app جديد على موبايلك لازم تظبط آلاف المفاتيح بإيدك. إيه اللي هتغيره في <b>التصميم</b> عشان ده ميحصلش تاني؟')}</${Box}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Step through the machine.</b> The IAS pages really run.', '<b>امشي مع الجهاز خطوة خطوة.</b> صفحات الـ IAS شغالة بجد.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="mk">‡</span><span>${X('is not on the slides, or corrects them.', 'معناها إن الكلام مش في الـ slides، أو تصحيح ليها.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('A ← B means: A takes the value of B', 'السهم معناه: اللي على الشمال ياخد قيمة اللي على اليمين')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">2</span><span className="t">${A ? html`الفصل التاني<br/>التطور والـ IAS` : html`Chapter two<br/>Evolution and the IAS`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('From 30 Tons to Your Pocket', 'من 30 طن لحد جيبك')}</${H1}></div>
          <${Talk} who="cpu">${X('My grandfather had 18,000 glass tubes and could not remember his own program.', 'جدي كان عنده 18,000 لمبة زجاج ومكنش بيفتكر برنامجه.')}</${Talk}>
          <${Talk} who="mem" flip=${true}>${X('Then somebody had a very good idea: put the program in <b>me</b>.', 'وبعدين حد جاتله فكرة حلوة: نحط البرنامج عندي <b>أنا</b>.')}</${Talk}>
          <${P}>${X('You will take the first stored program computer apart, run a program on it register by register, then race through transistors, chips, pipelines and ARM.', 'هتفك أول stored program computer، وتشغل عليه برنامج register register، وبعدين تجري على الـ transistors والـ chips والـ pipeline والـ ARM.')}</${P}>`),

        page(html`
          <${H1}>${t('Meet ENIAC', 'اتعرف على الـ ENIAC')}</${H1}>
          <${Def}>${X('<b>Electronic Numerical Integrator And Computer</b>, designed by <b>Mauchly and Eckert</b> at the University of Pennsylvania. Purpose: <b>range and trajectory tables for weapons</b>.', 'اسمه بالكامل: <span class="ltr"><b>Electronic Numerical Integrator And Computer</b></span>صممه <b>Mauchly و Eckert</b> في جامعة بنسلفانيا، عشان يحسب <b>جداول المدى والمسار للأسلحة</b>.')}</${Def}>
          <${TB} cols="auto 1fr" rows=${A ? [['المدة', '1943 لحد 1946، بعد الحرب'], ['استخدامه', 'لحد 1955'], ['الـ memory', '20 accumulators، كل واحد رقم عشري من 10 خانات'], ['الـ tubes', '18,000'], ['الوزن', '30 طن'], ['المساحة', '15,000 قدم مربع'], ['الكهربا', l2('140 KW')], ['السرعة', '5,000 عملية جمع في الثانية']] : [['Dates', '1943 to 1946: too late for the war effort'], ['Used until', '1955'], ['Memory', '20 accumulators, each a 10-digit decimal number'], ['Tubes', '18,000 vacuum tubes'], ['Weight', '30 tons'], ['Area', '15,000 square feet'], ['Power', '140 KW'], ['Speed', '5,000 additions per second']]} />
          ${S('It was <b>decimal</b>, not binary, and <b>programmed manually by switches</b>.', 'كان بيشتغل <b>عشري</b> مش binary، و<b>بيتبرمج يدوي بالـ switches</b>.')}`, t('ENIAC', 'الـ ENIAC')),

        page(fig('ac-2-tube', 'What is inside one of the 18,000?', 'إيه اللي جوه واحدة من الـ 18,000؟'), t('The vacuum tube', 'الـ vacuum tube')),

        page(html`
          <${Box} kind="watch">${S('<b>18,000 or 19,000?</b> The photo of a man replacing a tube says "checking among ENIAC\'s 19,000 possibilities". The list says 18,000. Write <b>18,000</b> ‡.', '<b>رقم 18,000 ولا 19,000؟</b> صورة الراجل اللي بيغير tube مكتوب تحتها 19,000، بس القايمة فيها 18,000. اكتب <b>18,000</b> ‡.')}
            ${S('<b>1943 to 1946</b> is the ENIAC project. The vacuum tube <b>generation</b> is <b>1946 to 1957</b>.', `<b>الفترة ${l2('1943-1946')}</b> دي مشروع الـ ENIAC. أما <b>جيل</b> الـ vacuum tubes فهو <b>${l2('1946-1957')}</b>.`)}</${Box}>
          ${PQ(pq('p-prog', /^How was the ENIAC programmed/))}`),
        page(html`${PQ(pq('p-speed', /^ENIAC does 5,000 additions/))}${Q(mq('e-tube', /^Vacuum Tubes characteristics/))}`, t('Questions: ENIAC and tubes', 'أسئلة: الـ ENIAC والـ tubes')),

        page(html`
          <${H1}>${t('The idea: keep the program in memory', 'الفكرة: البرنامج يتخزن في الـ memory')}</${H1}>
          ${S('<b>Von Neumann</b>, a consultant on ENIAC, began the design of a new <b>stored program computer</b>: the <b>IAS</b> (Institute for Advanced Studies), completed in <b>1952</b>.', 'الـ <b>Von Neumann</b> كان مستشار في مشروع الـ ENIAC، وبدأ تصميم <b>stored program computer</b> جديد اسمه <b>IAS</b> (Institute for Advanced Studies)، وخلص سنة <b>1952</b>.')}
          <${Def}>${X('<b>Stored program computer:</b> the program is kept in <b>main memory together with the data</b>, and the machine gets its instructions by reading them from memory ‡.', 'الـ <b>stored program computer</b>: البرنامج متخزن في <b>الـ main memory مع الداتا</b>، والجهاز بيقرا التعليمات منها ‡.')}</${Def}>
          <${Two} a=${['ENIAC', t('New program = set the switches again, by hand.', 'برنامج جديد يعني تظبط المفاتيح من الأول بإيدك.')]} b=${['IAS', t('New program = new contents in memory.', 'برنامج جديد يعني محتوى جديد في الـ memory وبس.')]} />
          <${Grow} />
          <${Talk} who="mem" flip=${true}>${X('I store both, as 40-bit words.', 'أنا بخزن الاتنين، كلمات من 40 bit.')}</${Talk}>`, t('The stored program computer', 'الـ stored program computer')),

        page(html`
          <${H2}>${t('Four components. Learn them by heart.', 'أربع مكونات. احفظهم.')}</${H2}>
          <${TB} cols="auto 1fr" rows=${A ? [['Main memory (M)', 'بتخزن التعليمات والداتا'], ['ALU (CA)', 'بيقدر يشتغل على binary data'], ['Control unit (CC)', 'بيفهم التعليمات اللي في الـ memory وينفذها'], ['I/O equipment (I, O)', 'أجهزة الإدخال والإخراج، بيشغلها الـ control unit']] : [['Main memory (M)', 'Stores instructions and data'], ['Arithmetic-logic unit (CA)', 'Capable of operating on binary data'], ['Program control unit (CC)', 'Interprets and executes instructions from memory'], ['I/O equipment (I, O)', 'Input and output equipment operated by the control unit']]} />
          ${U('CPU = ALU + program control unit')}
          ${S('In the slide\'s figure memory is on the left, I/O on the right, the CPU between them. Arrows go both ways between memory and both units, between the ALU and I/O, and between the ALU and the control unit.', 'في رسمة الـ slide: الـ memory شمال، والـ I/O يمين، والـ CPU في النص. والأسهم رايحة جاية بين الـ memory والوحدتين، وبين الـ ALU والـ I/O، وبين الـ ALU والـ control unit.')}
          <${Grow} />
          <${Hand}>${t('asked in Final 2023/2024. (Chapter 1 cuts it differently: CPU, memory, I/O, interconnection.)', 'شابتر 1 بيقسمها غير كده، خلّي بالك')}</${Hand}>`, t('The four components', 'الأربع مكونات')),

        page(html`
          <${H1}>${t('One word, 40 bits, two lives', 'كلمة واحدة، 40 bit، وحياتين')}</${H1}>
          ${S('Memory has <b>1000 storage locations, called words, each of 40 bits</b>, numbered 0 to 39 from the left. A word is one number, or two instructions.', 'الـ memory فيها <b>1000 مكان اسمهم words، وكل واحدة 40 bit</b>، مترقمين من 0 لحد 39 من الشمال. الكلمة يا إما رقم، يا إما تعليمتين.')}
          <${TB} head=${true} cols="auto 1fr" rows=${A ? [['Bits', 'لو تعليمتين'], ['0 to 7', 'الـ opcode الشمال، 8 bits'], ['8 to 19', 'العنوان الشمال، 12 bits'], ['20 to 27', 'الـ opcode اليمين، 8 bits'], ['28 to 39', 'العنوان اليمين، 12 bits']] : [['Bits', 'As two instructions'], ['0 to 7', 'Left opcode, 8 bits'], ['8 to 19', 'Left address, 12 bits'], ['20 to 27', 'Right opcode, 8 bits'], ['28 to 39', 'Right address, 12 bits']]} />
          ${S('As a <b>number</b>: bit 0 is the <b>sign bit</b>, bits 1 to 39 hold the binary number.', 'لو <b>رقم</b>: الـ bit رقم 0 هي <b>الإشارة</b>، ومن 1 لحد 39 قيمة الرقم بالـ binary.')}
          ${U(`1000 x 40 = ${1000 * 40} bits in all`, `1000 x 2 = ${1000 * 2} instructions at most`, `2^12 = ${2 ** 12} addresses, 1000 needed`)}`, t('The 40-bit word', 'الكلمة الـ 40 bit')),
        page(fig('ac-2-word', 'Build a word', 'ابني كلمة بنفسك')),
        page(html`
          <${H2}>${t('Read the bits back', 'اقرا الـ bits بالعكس')}</${H2}>
          ${S('The first 8 bits are the opcode. Which instruction is it?', 'أول 8 bits هم الـ opcode. دي أنهي تعليمة؟')}
          <${TB} ltr=${true} mono=${true} cols="1fr 1fr" rows=${DC.map(o => [o, OPC[o]])} />
          <${Game} id="decode" items=${DG} choices=${DC.map(o => o === 'JUMP M(X,0:19)' ? 'JUMP' : o.split(' ')[0])} cols=${3} mono=${true} />`),
        page(Q(mq('q-four', /^What are the four main components/), mq('e-40', /^The memory format of the IAS/)), t('Questions: components and word', 'أسئلة: المكونات والكلمة')),
        page(html`
          <${H1}>${t('Take the CPU apart', 'فُك الـ CPU')}</${H1}>
          <${TB} cols="auto 1fr" rows=${A ? [['ALU', 'الـ AC والـ MQ والـ MBR ودواير الحساب والمنطق'], ['Program control unit', 'الـ IBR والـ IR والـ PC والـ MAR والـ control circuits']] : [['ALU', 'AC, MQ, MBR, arithmetic and logic circuits'], ['Program control unit', 'IBR, IR, PC, MAR, control circuits']]} />
          <${Two} a=${[t('MBR: contents', 'الـ MBR: المحتوى'), t('<b>All</b> instructions and data between memory and the CPU, and all data to and from I/O, pass through it.', '<b>كل</b> التعليمات والداتا بين الـ memory والـ CPU، وكل داتا الـ I/O، بتعدي عليه.')]} b=${[t('MAR: addresses', 'الـ MAR: العناوين'), t('<b>Only</b> the MAR sends the address to main memory.', 'هو <b>بس</b> اللي بيبعت العنوان للـ memory.')]} />
          ${S('From the MBR an instruction goes down to the control unit: right instruction to the <b>IBR</b>, opcode to the <b>IR</b>, address to the <b>MAR</b>. PC and MAR exchange values both ways. The <b>IR feeds the control circuits</b>, which send the <b>control signals</b>.', 'من الـ MBR التعليمة بتنزل للـ control unit: التعليمة اليمين للـ <b>IBR</b>، والـ opcode للـ <b>IR</b>، والعنوان للـ <b>MAR</b>. والـ PC والـ MAR بيبدلوا القيم في الاتجاهين. والـ <b>IR بيغذي الـ control circuits</b> وهي بتبعت الـ <b>control signals</b>.')}
          <${Grow} />
          <${Hand} arrow="right">${t('two doors: What and Where', 'بابين: إيه؟ وفين؟')}</${Hand}>`, t('Structure of the IAS', 'تركيب الـ IAS')),
        page(fig('ac-2-ias', 'The IAS: tap any part', 'الـ IAS: دوس على أي جزء')),

        page(html`
          <${H2}>${t('Seven registers, slide wording', 'سبع registers بنص الـ slide')}</${H2}>
          <${TB} cols="50px 1fr" rows=${A ? [['MBR', 'كلمة رايحة للـ memory أو الـ I/O، أو جاية منهم. 40 bits'], ['MAR', 'عنوان الكلمة اللي هتتكتب من الـ MBR أو تتقري فيه. 12 bits'], ['IR', 'الـ opcode بتاع التعليمة اللي بتتنفذ. 8 bits'], ['IBR', 'التعليمة اليمين من الكلمة، مؤقتًا. 20 bits'], ['PC', 'عنوان جوز التعليمات الجاي من الـ memory. 12 bits'], ['AC MQ', 'أرقام ونتايج عمليات الـ ALU، مؤقتًا. 40 bits لكل واحد']] : [['MBR', 'Contains a word to be stored in memory or sent to the I/O unit, or is used to receive a word from memory or from the I/O unit. <b>40</b>'], ['MAR', 'Specifies the address in memory of the word to be written from or read into the MBR. <b>12</b>'], ['IR', 'Contains the 8-bit opcode instruction being executed. <b>8</b>'], ['IBR', 'Employed to hold temporarily the right-hand instruction from a word in memory. <b>20</b>'], ['PC', 'Contains the address of the next instruction pair to be fetched from memory. <b>12</b>'], ['AC MQ', 'Employed to hold temporarily operands and results of ALU operations. <b>40</b> each']]} />
          ${S('The sizes follow from the word format; the slide prints only the 8 of the IR ‡.', 'الأحجام جاية من شكل الكلمة، والـ slide كاتبة بس الـ 8 بتاعة الـ IR ‡.')}
          ${S('Multiply two 40-bit numbers: the result has <b>80 bits</b>, so AC and MQ share it.', 'لو ضربت رقمين كل واحد 40 bit، الناتج <b>80 bit</b>، فالـ AC والـ MQ بيقسموه.')}
          ${U('AC = most significant 40 bits', 'MQ = least significant 40 bits')}`, t('The registers', 'الـ registers')),
        page(html`
          <${H2}>${t('Who am I?', 'أنا مين؟')}</${H2}>
          ${S('Six clues. No peeking at the last page.', 'ست ألغاز، ومن غير ما تبص على الصفحة اللي فاتت.')}
          <${Game} id="who" items=${RG} choices=${RN} cols=${3} />
          ${S('<b>Midterm 2023/2024</b> asked two pairs as written questions: "IR and AC" (Model A), "MBR and PC" (Model B). The slide wording is the answer.', 'في <b>Midterm 2023/2024</b> جم كأسئلة مقالي: الـ IR والـ AC في Model A، والـ MBR والـ PC في Model B. والإجابة هي نص الـ slide.')}`),
        page(Q(mq('e-mbr', /^Memory buffer register \(MBR\)/), mq('e-ibr', /^Instruction buffer register \(IBR\)/))),

        page(html`
          <${Fireside} sub=${t("Tonight: the IR and the IBR on who works harder", 'الليلة: الـ IR والـ IBR، مين بيتعب أكتر')} />
          <${Chat} names=${A ? ['الـ IR', 'الـ IBR'] : ['IR', 'IBR']} lines=${A ? [
            [0, 'أنا شايل الـ opcode اللي بيتنفذ <b>دلوقتي</b>. 8 bits بس، لكن مهمين.'], [1, 'وأنا شايل تعليمة كاملة: 20 bit. الـ opcode <b>والعنوان</b>.'], [0, 'بس إنت قاعد مستني.'], [1, 'مستني بفايدة. بسببي التعليمة التانية <b>مش محتاجة تروح للـ memory</b>.'], [0, 'وبتيجي منين؟'], [1, 'من النص اليمين في الكلمة. لما الشمال يخلص، بديك الـ opcode وبدي الـ MAR العنوان.'], [0, 'وأنا أبلغ الـ control circuits.']] : [
            [0, 'I hold the opcode being executed <b>now</b>. Only 8 bits, but the important ones.'], [1, 'I hold a whole instruction: 20 bits, opcode <b>and address</b>.'], [0, 'You just sit and wait.'], [1, 'Usefully. Because of me the second instruction needs <b>no memory access</b>.'], [0, 'Where do you get it?'], [1, 'The right half of the word. When the left is done, I give you the opcode and the MAR the address.'], [0, 'And I tell the control circuits.']]} />`, t('Fireside chat: IR and IBR', 'دردشة: الـ IR والـ IBR')),

        page(html`
          <${H1}>${t('Fetch. Execute. Repeat.', 'هات. نفّذ. كرر.')}</${H1}>
          ${S('The IAS <b>repetitively performs the instruction cycle</b>, which has two parts.', 'الـ IAS <b>بيكرر الـ instruction cycle طول الوقت</b>، وهي جزئين.')}
          <${Two} a=${['1. Fetch', t('The <b>opcode</b> of the next instruction is loaded into the <b>IR</b> and the <b>address</b> into the <b>MAR</b>.', 'الـ <b>opcode</b> بتاع التعليمة الجاية بيروح للـ <b>IR</b>، و<b>العنوان</b> بيروح للـ <b>MAR</b>.')]} b=${['2. Execute', t('The circuitry <b>interprets the opcode</b> and executes: moving data, an ALU operation, etc.', 'الدواير <b>بتفهم الـ opcode</b> وتنفذه: نقل داتا أو عملية في الـ ALU وهكذا.')]} />
          ${S('The instruction is taken <b>from the IBR</b>, or obtained <b>from memory</b>:', 'التعليمة يا إما <b>من الـ IBR</b>، يا إما <b>من الـ memory</b>:')}
          ${U('PC -> MAR', 'M(MAR) -> MBR', 'MBR -> IBR and IR')}
          <${Box} kind="watch">${S('To simplify the electronics there is <b>only one data path from MBR to IR</b>.', 'عشان الإلكترونيات تبقى أبسط، فيه <b>طريق واحد بس للداتا من الـ MBR للـ IR</b>.')}</${Box}>`, t('The instruction cycle', 'الـ instruction cycle')),
        page(html`
          <${H2}>${t('The microprocessor counts three', 'الـ microprocessor بيعد تلاتة')}</${H2}>
          ${S('The slides give the basic operation of a microprocessor (MP) in three steps, repeated:', 'الـ slides بتقسم شغل الـ microprocessor (MP) لتلات خطوات بتتكرر:')}
          <${TB} cols="auto 1fr" rows=${A ? [['1. Fetch', 'هات التعليمة من الـ memory وحطها في الـ CPU'], ['2. Decode', 'افهمها. لو محتاجة معلومات تانية هاتها كمان. وهنا الـ <b>program counter بيتحدث</b> عشان يشاور على اللي بعدها'], ['3. Execute', 'نفّذ اللي التعليمة قالته. <b>النتايج بترجع للـ registers والـ memory</b>']] : [['1. Fetch', 'an instruction from memory and place it in the CPU'], ['2. Decode', 'it. If other information is required, fetch it too. Here the <b>program counter is updated</b> to point to the next instruction'], ['3. Execute', 'do what the instruction says. <b>Results are returned to registers and memory</b>']]} />
          <${Grow} />
          <${Talk} who="lens">${X('"IAS cycle" means two parts. "MP basic operation" means three steps. Read the question.', 'لو السؤال عن الـ IAS cycle يبقى جزئين. ولو عن الـ MP basic operation يبقى تلات خطوات. اقرا السؤال كويس.')}</${Talk}>`, t('MP basic operation', 'شغل الـ MP الأساسي')),
        page(WR('w-cycle', 'Final Summer 2024/2025, 5 marks', 'Describe the IAS Instruction Cycle.', ['The IAS repetitively performs the instruction cycle, which has two parts.', '<b>1. Fetch.</b> The opcode of the next instruction is loaded into the IR and the address portion into the MAR. The instruction is either taken from the IBR, or obtained from memory by loading the PC into the MAR, memory to the MBR, then the MBR to the IBR and the IR.', 'To simplify the electronics there is only one data path from MBR to IR.', '<b>2. Execute.</b> The circuitry interprets the opcode and executes the instruction: moving data, performing an operation in the ALU, etc.', 'The IAS had 21 instructions: data transfer, unconditional branch, conditional branch, arithmetic, address modification.'])),

        page(html`
          <${H1}>${t('Two questions run the fetch', 'سؤالين بيمشّوا الـ fetch')}</${H1}>
          ${S('Notation: <b>M(X)</b> = contents of the memory location whose address is X. <b>(i:j)</b> = bits i through j.', `الرموز: <b>${l2('M(X)')}</b> يعني محتوى المكان اللي عنوانه X. و <b>${l2('(i:j)')}</b> يعني الـ bits من i لحد j.`)}
          <${H3}>${t('Question 1: is the next instruction in the IBR?', 'السؤال الأول: التعليمة الجاية في الـ IBR؟')}</${H3}>
          ${S('Yes: <b>no memory access required</b>. IBR gives the opcode to the IR and the address to the MAR. No: PC goes to the MAR, and the whole 40-bit word comes to the MBR.', 'لو آه: <b>مش محتاجين الـ memory</b>. الـ IBR بيدي الـ opcode للـ IR والعنوان للـ MAR. لو لأ: الـ PC يروح للـ MAR، والكلمة كلها (40 bit) تيجي في الـ MBR.')}
          <${H3}>${t('Question 2: is the left instruction required?', 'السؤال التاني: محتاجين الشمال؟')}</${H3}>
          ${S('Yes: right one to the IBR, left one to IR and MAR. No (for example after a jump to a right half): take bits 20:27 and 28:39.', `لو آه: اليمين يتشال في الـ IBR، والشمال يروح للـ IR والـ MAR. لو لأ (زي بعد jump لنص يمين): خد ${l2('20:27')} و ${l2('28:39')}.`)}
          <${Box} kind="watch">${S('<b>PC ← PC + 1</b> only when the word is finished: on the IBR path and on the "left not required" path. Never when the left is taken.', 'الـ <b>PC بيزيد واحد</b> بس لما الكلمة تخلص: في طريق الـ IBR، وفي طريق الشمال مش مطلوب. وعمره ما بيزيد لما ناخد الشمال.')}</${Box}>`, t('Flowchart of IAS operation', 'الـ flowchart بتاعة الـ IAS')),
        page(fig('ac-2-flow', 'Walk the flowchart', 'امشي على الـ flowchart')),
        page(html`
          <${H2}>${t('Draw it: the fetch cycle', 'ارسمها: الـ fetch cycle')}</${H2}>
          <${Code} lines=${['Next instruction in IBR?', '+-Yes: (no memory access)', '|  IR  ← IBR(0:7)', '|  MAR ← IBR(8:19)', '|  PC  ← PC + 1', '+-No:', '   MAR ← PC', '   MBR ← M(MAR)', '   Left instruction required?', '   +-No:', '   |  IR  ← MBR(20:27)', '   |  MAR ← MBR(28:39)', '   |  PC  ← PC + 1', '   +-Yes:', '      IBR ← MBR(20:39)', '      IR  ← MBR(0:7)', '      MAR ← MBR(8:19)']} />
          <${Grow} />
          <${Hand} red=${true}>${t('cover it, then draw it from memory', 'غطيها وارسمها من دماغك')}</${Hand}>`),
        page(html`
          <${H2}>${t('Draw it: the execution cycle', 'ارسمها: الـ execution cycle')}</${H2}>
          <${Code} lines=${['Decode instruction in IR', '+-AC ← M(X):', '|  MBR ← M(MAR)', '|  AC  ← MBR', '+-Go to M(X, 0:19):', '|  PC  ← MAR', '+-If AC > 0 then go to M(X, 0:19):', '|  Is AC > 0?  Yes: PC ← MAR', '|              No: nothing', '+-AC ← AC + M(X):', '   MBR ← M(MAR)', '   AC  ← AC + MBR', 'Back to the first question']} />
          <${Box} kind="watch">${S('Slide 10 lost three arrows: "PC PC + 1", "MBR M(MAR)" and "AC - AC + M(X)" should each have ←. Draw the arrows ‡.', `سلايد 10 ضايع منها تلات أسهم: <span class="ltr">PC PC + 1<br>MBR M(MAR)<br>AC - AC + M(X)</span>كل واحدة المفروض فيها سهم. ارسم الأسهم ‡.`)}</${Box}>`),
        page(html`
          <${Box} kind="exam" title=${t('Asked in finals', 'جت في الـ finals')}>${S('"<b>Draw the flowchart of IAS operations</b>" (Final 2024/2025) and "<b>Draw and Describe the Flowchart of IAS Operation</b>", 5 marks (Final 2023/2024). Draw the last two pages, then describe them:', 'السؤال جه في Final 2024/2025 وفي Final 2023/2024 (5 درجات): <span class="ltr">"Draw and Describe the Flowchart of IAS Operation"</span>ارسم الصفحتين اللي فاتوا وبعدين اوصفهم:')}
            <${Reveal} id="w-flow"><${Ans} lines=${['• One 40-bit word holds two instructions; each is an 8-bit opcode and a 12-bit address.', '• <b>Fetch:</b> if the next instruction is in the IBR, no memory access is needed. Otherwise PC goes to MAR and the word is read into MBR.', '• If the left one is required, the right one is kept in the IBR and PC does not change. Otherwise the right one is taken and PC is incremented.', '• <b>Execute:</b> the opcode in IR is decoded and performed: load, jump, conditional jump, add. Then back to the start.']} /></${Reveal}></${Box}>
`),
        page(PQ(pq('p-ibr', /^In the IAS fetch cycle, the next instruction is found/))),
        
        page(html`
          <${H1}>${t('Four instructions, live', 'أربع تعليمات على الهوا')}</${H1}>
          ${S('Our example. PC = 8, M(100) = 5, M(101) = 7, IBR empty.', `المثال بتاعنا: <span class="ltr">PC = 8, M(100) = 5, M(101) = 7</span>والـ IBR فاضي.`)}
          ${U('8: LOAD M(100) | ADD M(101)', '9: STOR M(102) | JUMP M(8,0:19)')}
          <${TB} ltr=${true} head=${true} cols="1.6fr .9fr .7fr .8fr .5fr" rows=${[['Instruction', 'From', 'PC', 'IBR', 'AC'], ...T1.rows]} />
          ${S(`At the end M(102) = ${T1.m[102]}. The jump first makes PC 10 (IBR path), then executing it makes PC 8.`, `في الآخر المكان 102 فيه ${T1.m[102]}. والـ jump الأول الـ PC بقى 10 (طريق الـ IBR)، وبعد التنفيذ بقى 8.`)}
          <${Grow} />
          <${Hand}>${t(`4 instructions, only ${T1.fetches} instruction fetches from memory`, `أربع تعليمات، و ${T1.fetches} fetch بس من الـ memory`)}</${Hand}>`, t('A worked trace', 'trace محلول')),
        page(fig('ac-2-run', 'Now run it yourself', 'شغّله بنفسك')),
        page(html`${PQ(pq('p-sub', /^In the IAS, M\(200\) = 30/))}
          <${Dumb} qa=${A ? [['ليه الـ PC مش بيزيد مع التعليمة الشمال؟', 'لأن النص اليمين من نفس الكلمة لسه متنفذش. والـ PC بيشاور على الجوز كله.']] : [['Why does PC not move after the left instruction?', 'The right half of the same word is still to be done, and PC points to the pair.']]} />`),

        page(html`
          <${H1}>${t('21 words of a language', 'لغة من 21 كلمة')}</${H1}>
          <${TB} cols="1fr auto" rows=${A ? [['نقل داتا (data transfer)', '7'], ['قفز غير مشروط (unconditional branch)', '2'], ['قفز مشروط (conditional branch)', '2'], ['حساب (arithmetic)', '8'], ['تعديل عنوان (address modify)', '2'], ['المجموع', String(7 + 2 + 2 + 8 + 2)]] : [['Data transfer', '7'], ['Unconditional branch', '2'], ['Conditional branch', '2'], ['Arithmetic', '8'], ['Address modify', '2'], ['Total', String(7 + 2 + 2 + 8 + 2)]]} />
          <${H3}>${t('Data transfer', 'نقل الداتا')}</${H3}>
          <${TB} ltr=${true} mono=${true} cols="auto 1fr" rows=${[['LOAD MQ', 'AC ← MQ'], ['LOAD MQ,M(X)', 'MQ ← M(X)'], ['STOR M(X)', 'M(X) ← AC'], ['LOAD M(X)', 'AC ← M(X)'], ['LOAD -M(X)', 'AC ← -M(X)'], ['LOAD |M(X)|', 'AC ← |M(X)|'], ['LOAD -|M(X)|', 'AC ← -|M(X)|']].map(([o, r]) => [o, OPC[o] + '  ' + r])} />
          ${S('M(X) = -9: |M(X)| is 9, -|M(X)| is -9, -M(X) is 9.', `لو X فيه ${l2('-9')}: القيمة المطلقة 9، وسالب المطلقة ${l2('-9')}، والـ ${l2('-M(X)')} بـ 9.`)}`, t('The IAS instruction set', 'تعليمات الـ IAS')),
        page(html`
          <${H2}>${t('Arithmetic: eight', 'الحساب: تمانية')}</${H2}>
          <${TB} ltr=${true} mono=${true} cols="auto auto 1fr" rows=${[['ADD M(X)', 'AC + M(X)'], ['ADD |M(X)|', 'AC + |M(X)|'], ['SUB M(X)', 'AC - M(X)'], ['SUB |M(X)|', 'AC - |M(X)|'], ['MUL M(X)', 'MQ x M(X)'], ['DIV M(X)', 'AC / M(X)'], ['LSH', 'AC x 2'], ['RSH', 'AC / 2']].map(([o, r]) => [o, OPC[o], r])} />
          <${UL} items=${A ? ['الـ <b>ADD والـ SUB</b> نتيجتهم في الـ AC.', 'الـ <b>MUL</b>: الـ bits الأعلى في الـ AC والأقل في الـ MQ.', 'الـ <b>DIV</b>: الناتج في الـ <b>MQ</b> والباقي في الـ <b>AC</b>.', `الـ <b>LSH</b> زحلقة شمال خانة، والـ <b>RSH</b> يمين خانة.`] : ['<b>ADD, SUB:</b> the result goes in AC.', '<b>MUL:</b> most significant bits in AC, least significant in MQ.', '<b>DIV:</b> quotient in <b>MQ</b>, remainder in <b>AC</b>.', '<b>LSH</b> shifts left one bit position, <b>RSH</b> right one.']} />
          ${U(`AC = 17, M(X) = 5: DIV gives MQ = ${Math.floor(17 / 5)}, AC = ${17 % 5}`, `AC = 6: LSH gives ${6 * 2}, RSH gives ${6 / 2}`)}`),
        page(html`
          <${H2}>${t('Jumps and address surgery', 'الـ jumps وتعديل العناوين')}</${H2}>
          <${TB} ltr=${true} mono=${true} cols="auto 1fr" rows=${['JUMP M(X,0:19)', 'JUMP M(X,20:39)', 'JUMP +M(X,0:19)', 'JUMP +M(X,20:39)', 'STOR M(X,8:19)', 'STOR M(X,28:39)'].map(o => [o, OPC[o]])} />
          <${UL} items=${A ? [`الـ <b>JUMP</b>: التعليمة الجاية من النص الشمال ${l2('(0:19)')} أو اليمين ${l2('(20:39)')} في الكلمة X.`, 'علامة الـ <b>+</b> معناها: نط بس لو الـ AC <b>مش سالب</b>.', 'الـ <b>address modify</b>: بيغير حقل العنوان الشمال أو اليمين في X بآخر 12 bit يمين من الـ AC.'] : ['<b>JUMP:</b> take the next instruction from the left (0:19) or right (20:39) half of M(X).', '<b>+</b> means: only if the number in the accumulator is <b>nonnegative</b>.', '<b>Address modify:</b> replace the left or right address field at M(X) by the 12 rightmost bits of AC.']} />
          <${Box} kind="watch">${S('<b>AC = 0?</b> The table says nonnegative, so 0 jumps. The flowchart asks "AC &gt; 0?". Draw the flowchart with AC &gt; 0 as on the slide; for the instruction, 0 also jumps.', `<b>لو الـ AC بصفر؟</b> الجدول بيقول nonnegative، يعني الصفر بينط. والـ flowchart مكتوب فيها ${l2('AC &gt; 0?')}. ارسمها زي الـ slide، بس في التعليمة نفسها الصفر بينط.`)}</${Box}>`),
        page(fig('ac-2-isa', 'Try all 21', 'جرّب الـ 21 كلهم')),
        page(html`${PQ(pq('p-div', /^AC = 23 and M\(X\) = 4/))}
          <${Box} kind="relax">${S('<b>Instruction set, in general:</b> the set of commands understood by the microprocessor, given by the manufacturer. Classes: data transfer, arithmetic and logic, bit manipulation, loops and jumps, strings, subroutines and interrupts, control.', 'الـ <b>instruction set</b> عمومًا: الأوامر اللي الـ microprocessor بيفهمها، والشركة المصنعة هي اللي بتحددها. أنواعها: <span class="ltr">data transfer, arithmetic and logic, bit manipulation, loops and jumps, strings, subroutines and interrupts, control</span>')}</${Box}>`),
        page(html`
          <${H1}>${t('Computers for sale', 'كمبيوترات للبيع')}</${H1}>
          <${TB} cols="auto 1fr" rows=${A ? [['1947', 'شركة Eckert-Mauchly Computer Corporation'], ['UNIVAC I', 'اختصار Universal Automatic Computer، لحسابات تعداد أمريكا سنة 1950 (US Bureau of Census)'], ['بعدها', 'الشركة بقت جزء من Sperry-Rand Corporation'], ['UNIVAC II', 'آخر الخمسينات: أسرع و memory أكبر'], ['1953', 'الـ IBM 701: أول stored program computer من IBM، للحسابات العلمية'], ['1955', 'الـ IBM 702: للشغل التجاري']] : [['1947', 'Eckert-Mauchly Computer Corporation'], ['UNIVAC I', 'Universal Automatic Computer, for the US Bureau of Census 1950 calculations'], ['Then', 'the company became part of Sperry-Rand Corporation'], ['UNIVAC II', 'late 1950s: faster, more memory'], ['1953', 'IBM 701: IBM\'s first stored program computer, for scientific calculations'], ['1955', 'IBM 702: business applications']]} />
          ${S('Before computers IBM made <b>punched-card processing equipment</b>. The long <b>700/7000</b> series established IBM.', 'قبل الكمبيوتر، الـ IBM كانت بتعمل <b>أجهزة الكروت المثقبة</b>. وسلسلة <b>700/7000</b> الطويلة هي اللي ثبتت اسمها.')}
          <${Grow} />
          <${Hand}>${t('701 = science, 702 = business', 'الـ 701 للعلوم، والـ 702 للتجارة')}</${Hand}>`, t('Commercial computers', 'الكمبيوترات التجارية')),
        page(html`
          <${H1}>${t('Sand beats glass', 'الرمل كسب الزجاج')}</${H1}>
          ${S('The <b>transistor</b>, invented <b>1947 at Bell Labs</b>, replaced vacuum tubes: a <b>solid state device made from silicon (sand)</b>. Older slides draw two types, PNP and NPN, with emitter, base and collector.', 'الـ <b>transistor</b> اتخترع <b>1947 في Bell Labs</b> وخد مكان الـ vacuum tubes. هو <b>solid state device معمول من السيليكون (الرمل)</b>. السلايدات القديمة راسمة نوعين PNP و NPN، بأطراف emitter و base و collector.')}
          <${TB} head=${true} cols="auto 1fr 1fr" rows=${A ? [['', 'Vacuum tubes', 'Transistors'], ['الجيل', 'الأول ' + l2('1946-1957'), 'التاني ' + l2('1958-1964')], ['الحجم', 'كبير', 'أصغر'], ['التكلفة', 'أغلى', 'أرخص'], ['الحرارة', 'عالية', 'أقل'], ['معمول من', 'زجاج فيه plate و grid و cathode', 'سيليكون'], ['مثال', 'الـ ENIAC', 'الـ IBM 7000']] : [['', 'Vacuum tubes', 'Transistors'], ['Generation', 'First, 1946 to 1957', 'Second, 1958 to 1964'], ['Size', 'Large', 'Smaller'], ['Cost', 'More expensive', 'Cheaper'], ['Heat', 'High', 'Less heat'], ['Made as', 'Glass tube: plate, grid, cathode', 'Solid state, silicon'], ['Example', 'ENIAC', 'IBM 7000']]} />
          ${S('<b>Final 2023/2024, 5 marks:</b> "Differentiate between Vacuum tubes and transistors." This table is the answer.', 'السؤال جه في Final 2023/2024 بـ 5 درجات: <span class="ltr">"Differentiate between Vacuum tubes and transistors."</span>والجدول ده هو الإجابة.')}`, t('Transistors', 'الـ transistors')),
        page(html`
          <${H2}>${t('What the second generation added', 'الجيل التاني زوّد إيه؟')}</${H2}>
          <${UL} items=${A ? ['الـ <b>ALU والـ control unit</b> بقوا أعقد.', 'لغات برمجة عالية المستوى (<b>high-level languages</b>).', 'الـ <b>system software</b> بقى بييجي مع الكمبيوتر.'] : ['More complex <b>ALU and control units</b>.', '<b>High-level programming languages</b>.', '<b>System software</b> provided with computers.']} />
          <${Two} a=${['Data channel', t('An independent I/O module with its <b>own processor and instruction set</b>.', 'وحدة I/O مستقلة ليها <b>processor و instruction set بتوعها</b>.')]} b=${['Multiplexor', t('A <b>central termination point</b> for data channels, CPU and memory. The start of the idea of a data bus.', '<b>نقطة تجمع مركزية</b> للـ data channels والـ CPU والـ memory. وبداية فكرة الـ data bus.')]} />
          ${S('Example machine: the IBM 7000.', 'مثال: الـ IBM 7000.')}
          <${Grow} />
          <${Talk} who="cpu">${X('Before the data channel I carried every byte of I/O myself. (Our joke, not the slides\'.)', 'قبل الـ data channel كنت بشيل كل byte بنفسي. (هزار من عندنا مش من الـ slides.)')}</${Talk}>`, t('The second generation', 'الجيل التاني')),

        page(html`
          <${H1}>${t('A family of computers', 'عيلة كمبيوترات')}</${H1}>
          ${S('<b>1958:</b> the integrated circuit (IC) was developed. <b>1964:</b> IBM System/360, the <b>first planned family of computers</b>. Its six characteristics:', '<b>سنة 1958</b> اتعمل الـ integrated circuit (IC). <b>وسنة 1964</b> نزل الـ IBM System/360، <b>أول عيلة كمبيوترات متخططة</b>. الست صفات بتوعها:')}
          <${UL} items=${A ? ['نفس الـ <b>instruction set</b> أو شبهه: برنامج شغال على واحد يشتغل على الباقي.', 'نفس الـ <b>operating system</b> أو شبهه لكل العيلة.', '<b>السرعة</b> بتزيد (معدل تنفيذ التعليمات).', 'عدد الـ <b>I/O ports</b> بيزيد.', 'حجم الـ <b>memory</b> بيزيد.', '<b>التكلفة</b> بتزيد.'] : ['<b>Similar or identical instruction set</b>: a program that executes on one also executes on any other.', '<b>Similar or identical operating system</b> for all members.', '<b>Increasing speed</b> (rate of instruction execution).', '<b>Increasing number of I/O ports</b>.', '<b>Increasing memory size</b>.', '<b>Increasing cost</b>.']} />
          <${Grow} />
          <${Hand}>${t('2 stay the same, 4 grow (from lower to higher members ‡)', 'اتنين ثابتين، وأربعة بيزيدوا من الصغير للكبير ‡')}</${Hand}>`, t('Third generation: families', 'الجيل التالت: العيلة')),
        page(html`${Q(mq('e-trans', /^Transistors characteristics/))}${PQ(pq('p-360', /^All models of the IBM System\/360/))}`, t('Questions: transistors and families', 'أسئلة: الـ transistors والعيلة')),
        page(html`
          <${H2}>${t('Two stars of 1964', 'نجمين سنة 1964')}</${H2}>
          <${TB} head=${true} cols="1fr 1fr" rows=${A ? [['IBM System/360', 'DEC PDP-8'], ['أول عيلة متخططة', 'أول minicomputer'], ['خد مكان سلسلة 7000 و<b>مش متوافق</b> معاها', 'بدأ سوق الـ <b>OEM</b> واستخدامات الـ embedded'], ['موديلات كتير، نفس الـ software، وسعر/أداء مختلف', 'صغير يتحط على ترابيزة معمل، من غير أوضة مكيفة، بـ ' + l2('$16,000')], ['توصيل: multiplexed switch', 'توصيل: bus اسمه Omnibus']] : [['IBM System/360', 'DEC PDP-8'], ['First planned family of computers', 'First minicomputer'], ['Replaced, and <b>not compatible</b> with, the 7000 series', 'Started the <b>OEM</b> (Original Equipment Manufacturers) market; embedded applications'], ['Many models, same software, different price/performance', 'Sits on a lab bench, no air conditioned room, $16,000'], ['Multiplexed switch structure', 'Bus structure (Omnibus)']]} />
          <${Box} kind="exam" title=${t('Lecture review question', 'سؤال مراجعة من المحاضرة')}>${S('At the IC level, the three principal constituents of a computer system: <b>gates, memory cells, and the interconnections among gates and memory cells</b> (the book\'s answer ‡).', 'على مستوى الـ IC، المكونات التلاتة الأساسية لأي computer system: <span class="ltr"><b>1. gates<br>2. memory cells<br>3. interconnections among them</b></span>دي إجابة الكتاب ‡.')}</${Box}>`),
        page(fig('ac-2-bus', 'Who is connected to whom?', 'مين متوصل بمين؟'), t('Bus structure', 'الـ bus structure')),

        page(html`
          <${H1}>${t('How many on one chip?', 'كام واحد على chip واحدة؟')}</${H1}>
          <${TB} ltr=${true} head=${true} cols="auto 1fr 1fr" rows=${[['', 'Devices (slide 19)', 'Equivalent gates (slide 20)'], ['SSI', 'Up to 100', 'Up to 10'], ['MSI', '100 to 3,000', '10 to 100'], ['LSI', '3,000 to 100,000', 'Over 100 to 10,000'], ['VLSI', '100,000 to 100,000,000', 'Over 10,000 to 100,000'], ['ULSI', 'Over 100,000,000', 'More than 100,000']]} />
          <${Box} kind="watch">${S('<b>Two different scales.</b> Slide 19 counts devices (transistors ‡), slide 20 counts equivalent gates. 50 gates is MSI, 50 devices is SSI.', '<b>مقياسين مختلفين.</b> سلايد 19 بتعد devices (يعني transistors ‡)، وسلايد 20 بتعد equivalent gates. يعني 50 gates تبقى MSI، و 50 devices تبقى SSI.')}</${Box}>`, t('Generations and IC complexity', 'الأجيال وتعقيد الـ IC')),
        page(html`
          <${H2}>${t('What lives on each chip (slide 20)', 'كل نوع فيه إيه؟ (سلايد 20)')}</${H2}>
          <${TB} cols="auto 1fr" rows=${A ? [['SSI', 'وظيفة ثابتة: <b>gates أساسية و flip-flops</b>'], ['MSI', 'حاجات زي encoders و decoders و counters و registers و multiplexers ودواير حسابية و memories صغيرة'], ['LSI', 'فيها <b>memories</b>'], ['ULSI', 'فيها <b>memories ضخمة جدًا</b> و microprocessors أكبر وكمبيوتر كامل على chip']] : [['SSI', 'fixed-function ICs: <b>basic gates and flip-flops</b>'], ['MSI', 'encoders, decoders, counters, registers, multiplexers, arithmetic circuits, small memories'], ['LSI', 'includes <b>memories</b>'], ['ULSI', '<b>very large memories</b>, larger microprocessors, larger single-chip computers']]} />
          <${H3}>${t('Years (slide 19)', 'السنين (سلايد 19)')}</${H3}>
          <${TB} ltr=${true} cols="auto 1fr" rows=${[['Vacuum tube', '1946 to 1957'], ['Transistor', '1958 to 1964'], ['SSI', '1965 on'], ['MSI', 'to 1971'], ['LSI', '1971 to 1977'], ['VLSI', '1978 to 1991'], ['ULSI', '1991 on']]} />`),
        page(fig('ac-2-scale', 'Slide the count', 'حرّك العدد')),
        page(html`
          <${H1}>${t('Goodbye, core memory', 'مع السلامة يا core memory')}</${H1}>
          ${S('<b>Fourth generation:</b> semiconductor memory, microprocessors and personal computers, distributed computing, larger and larger scales of integration.', '<b>الجيل الرابع:</b> semiconductor memory، وبعدها microprocessors وكمبيوترات شخصية، و distributed computing، وتجميع أكبر وأكبر على الـ chip.')}
          <${Def}>${X('<b>The 1970 chip</b> (Fairchild, in older slides): the size of a <b>single core</b>, which stored 1 bit, but it <b>holds 256 bits</b>. <b>Non-destructive read</b>, <b>much faster than core</b>.', '<b>الـ chip بتاعة 1970</b> (من Fairchild في السلايدات القديمة): بحجم <b>core واحدة</b> كانت بتشيل bit واحد، بس دي <b>بتشيل 256 bits</b>. و<b>القراية مش بتمسح</b>، و<b>أسرع بكتير من الـ core</b>.')}</${Def}>
          ${S('Capacity approximately doubles each year. The generations grow <b>by a factor of 4</b>, with <b>declining cost and access time</b>:', 'السعة تقريبًا بتتضاعف كل سنة. والأجيال بتكبر <b>4 مرات كل مرة</b>، مع <b>تكلفة و access time أقل</b>:')}
          ${U([0, 1, 2, 3, 4].map(i => 4 ** i + 'K').join(', ') + ',', [0, 1, 2].map(i => 4 ** i + 'M').join(', ') + ' on a single chip')}
          <${Grow} />
          <${Talk} who="mem">${X('Reading me does not erase me. Finally.', 'اقراني زي ما تحب، مش بتمسح. أخيرًا.')}</${Talk}>`, t('Semiconductor memory', 'الـ semiconductor memory')),
        page(html`
          <${H1}>${t('A CPU on one chip', 'الـ CPU كله على chip واحدة')}</${H1}>
          <${Def}>${X('A <b>microprocessor</b> is a <b>single VLSI chip</b> that contains programmable electronic components that perform <b>arithmetic, logic, communication and control</b> functions.', 'الـ <b>microprocessor</b> عبارة عن <b>VLSI chip واحدة</b> فيها مكونات إلكترونية بتتبرمج، بتعمل وظايف <b>الحساب والمنطق والاتصال والتحكم</b>.')}</${Def}>
          <${TB} head=${true} cols="auto auto auto 1fr" rows=${A ? [['السنة', 'الـ chip', 'Bits', ''], ['1971', '4004', '4', 'أول microprocessor'], ['1972', '8008', '8', 'زي الـ 4004، لاستخدامات محددة'], ['1974', '8080', '8', 'أول general purpose من Intel']] : [['Year', 'Intel', 'Bits', ''], ['1971', '4004', '4', 'First microprocessor'], ['1972', '8008', '8', 'Like the 4004, for specific applications'], ['1974', '8080', '8', "Intel's first general purpose microprocessor"]]} />
          <${Box} kind="watch">${S('An MP is named by the number of bits its <b>ALU</b> can work on at a time, <b>regardless of the number of address lines or data bus lines</b>.', 'الـ MP بيتسمى بعدد الـ bits اللي الـ <b>ALU</b> بتاعه بيشتغل عليها في المرة، <b>مهما كان عدد خطوط العنوان أو الـ data bus</b>.')}</${Box}>`, t('Microprocessors', 'الـ microprocessors')),
        page(html`${Q(mq('q-mp', /^What is the key distinguishing feature of a microprocessor/))}${PQ(pq('p-alu', /^A microprocessor with a 16-bit ALU/))}`),

        page(html`
          <${H1}>${t('Do not wait: overlap', 'متستناش: داخل الشغل في بعضه')}</${H1}>
          <${Def}>${X('<b>Pipelining:</b> a processor can <b>simultaneously work on multiple instructions</b>. It overlaps operations by moving data or instructions into a conceptual pipe with <b>all stages of the pipe processing simultaneously</b>.', 'الـ <b>pipelining</b>: الـ processor <b>بيشتغل على كذا تعليمة في نفس الوقت</b>. بيدخل الداتا أو التعليمات في ماسورة تخيلية، و<b>كل مراحل الماسورة شغالة مع بعض</b>.')}</${Def}>
          ${S('While one instruction is being <b>executed</b>, the computer is <b>fetching/decoding</b> the next.', 'وتعليمة بتتنفذ (<b>execute</b>)، الكمبيوتر بيعمل <b>fetch/decode</b> للي بعدها.')}
          ${U('2 equal stages, n instructions ‡:', 'without: 2n slots', 'with:    n + 1 slots', `n = 10:  ${2 * 10} against ${10 + 1}`)}
          ${S('Two more speed-ups on the slide: <b>on board cache</b>, and <b>on board L1 and L2 cache</b>.', 'كمان حاجتين للسرعة في الـ slide: <span class="ltr"><b>on board cache<br>on board L1 and L2 cache</b></span>')}
          <${Grow} />
          <${Hand}>${t('our picture: wash one load while the other dries', 'تشبيه من عندنا: غسلة بتتغسل والتانية بتنشف')}</${Hand}>`, t('Pipelining', 'الـ pipelining')),
        page(fig('ac-2-pipe', 'Count the slots', 'عد الـ slots')),
        page(html`${Q(mq('e-pipe', /^Which concept is essential in modern CPU/))}
          <${Grow} />
          <${Talk} who="lens">${X('"Executing multiple instructions" is the key phrase. Cache speeds up the access to data; it does not overlap instructions.', 'الجملة المهمة هي <span class="ltr">"executing multiple instructions"</span>الـ cache بيسرع الوصول للداتا، بس مش بيداخل التعليمات في بعضها.')}</${Talk}>`),

        page(html`
          <${H1}>${t('The fast one waits for the slow one', 'السريع مستني البطيء')}</${H1}>
          <${Def}>${X('<b>Performance balance:</b> processor speed increased, memory capacity increased, but <b>memory speed lags behind processor speed</b>.', 'الـ <b>performance balance</b>: سرعة الـ processor زادت، وسعة الـ memory زادت، بس <b>سرعة الـ memory متأخرة عن سرعة الـ processor</b>.')}</${Def}>
          <${TB} head=${true} cols="1.1fr 1fr" rows=${A ? [['الحل', 'إزاي'], ['نجيب bits أكتر في المرة', 'الـ DRAM تبقى "wider" مش "deeper"'], ['نغير الـ DRAM interface', 'الـ cache'], ['نقلل مرات الوصول للـ memory', 'الـ cache أعقد، وعلى الـ chip'], ['نزود الـ interconnection bandwidth', 'الـ buses سريعة، و hierarchy من الـ buses']] : [['Four solutions', 'How'], ['Increase number of bits retrieved at one time', 'DRAM "wider" rather than "deeper"'], ['Change DRAM interface', 'Cache'], ['Reduce frequency of memory access', 'More complex cache, cache on chip'], ['Increase interconnection bandwidth', 'High speed buses, hierarchy of buses']]} />
          <${Grow} />
          <${Talk} who="cpu">${X('I am ready. I have been ready for a while.', 'أنا جاهز. جاهز من بدري.')}</${Talk}>`, t('Performance balance', 'الـ performance balance')),
        page(html`
          <${H2}>${t('And the I/O devices?', 'طب والـ I/O؟')}</${H2}>
          ${S('Busy peripherals need large data throughput. Processors can handle this; the <b>problem is moving the data</b>. Five solutions:', 'أجهزة الـ I/O الكتيرة الشغل محتاجة نقل داتا ضخم. الـ processor قادر، بس <b>المشكلة في نقل الداتا</b>. خمس حلول:')}
          ${U('1. caching', '2. buffering', '3. higher-speed interconnection buses', '4. more elaborate bus structures', '5. multiple-processor configurations')}
          ${PQ(pq('p-bal', /^Which problem is meant by/))}`),

        page(html`
          <${H1}>${t('One family, forty years', 'عيلة واحدة من الـ 8080 للـ Core')}</${H1}>
          <${TB} cols="auto 1fr" rows=${A ? [['8080', 'أول general purpose microprocessor. مسار داتا 8 bit. كان في أول personal computer'], ['8086', 'سرعته ' + l2('5 MHz') + ' وفيه 29,000 transistor. أقوى بكتير، 16 bit، و instruction cache بيجيب شوية تعليمات بدري. والـ 8088 (external bus بـ 8 bit) كان في أول IBM PC'], ['80286', 'بيوصل لـ 16 Mbyte بدل 1 Mbyte'], ['80386', '32 bit و multitasking'], ['80486', 'الـ cache قوي ومتطور و instruction pipelining و maths co-processor جواه']] : [['8080', 'First general purpose microprocessor. 8-bit data path. Used in the first personal computer'], ['8086', '5 MHz, 29,000 transistors. Much more powerful, 16 bit, instruction cache that prefetches a few instructions. The 8088 (8-bit external bus) was in the first IBM PC'], ['80286', '16 Mbyte memory addressable, up from 1 Mbyte'], ['80386', '32 bit, support for multitasking'], ['80486', 'Sophisticated powerful cache and instruction pipelining. Built-in maths co-processor']]} />
          <${Grow} />
          ${S(`The slide writes "1Mb"; it means 1 M<b>byte</b>: 20 address lines, 2<sup>20</sup> = ${(2 ** 20).toLocaleString('en-US')} bytes ‡.`, `الـ slide كاتبة ${l2('1Mb')} وتقصد 1 M<b>byte</b>، لأن فيه 20 address lines: <span class="ltr">2<sup>20</sup> = ${(2 ** 20).toLocaleString('en-US')} bytes ‡</span>`)}`, t('x86 evolution', 'تطور الـ x86')),
        page(html`
          <${H2}>${t('From Pentium on', 'من الـ Pentium وانت طالع')}</${H2}>
          <${TB} cols="auto 1fr" rows=${A ? [['Pentium', 'الـ <b>superscalar</b>: كذا تعليمة بتتنفذ على التوازي'], ['Pentium Pro', 'الـ superscalar أكبر، و register renaming و branch prediction و data flow analysis و speculative execution'], ['Pentium II', 'الـ <b>MMX</b>: رسومات وفيديو وصوت'], ['Pentium III', 'تعليمات floating point زيادة للـ 3D'], ['Pentium 4', 'تحسينات floating point و multimedia، والرقم بقى عربي مش روماني'], ['Core', 'أول x86 بـ <b>dual core</b>'], ['Core 2', 'الـ <b>64-bit</b> architecture'], ['Core 2 Quad', 'أربع processors على chip، ' + l2('3 GHz') + ' و 820 مليون transistor']] : [['Pentium', '<b>Superscalar</b>: multiple instructions executed in parallel'], ['Pentium Pro', 'Increased superscalar organization, aggressive register renaming, branch prediction, data flow analysis, speculative execution'], ['Pentium II', '<b>MMX</b> technology: graphics, video, audio'], ['Pentium III', 'Additional floating point instructions for 3D graphics'], ['Pentium 4', 'Further floating point and multimedia enhancements; Arabic, not Roman, numeral'], ['Core', 'First x86 with <b>dual core</b>'], ['Core 2', '<b>64-bit</b> architecture'], ['Core 2 Quad', 'Four processors on chip, 3 GHz, 820 million transistors']]} />`),
        page(html`
          <${H2}>${t('One architecture, many organizations', 'الـ architecture واحدة والـ organization كتير')}</${H2}>
          <${UL} items=${A ? ['الـ x86 <b>مسيطر بره الـ embedded systems</b>.', 'الـ organization والتكنولوجيا اتغيروا جامد.', 'الـ instruction set اتطور مع <b>backwards compatibility</b>.', 'تقريبًا تعليمة جديدة كل شهر، و 500 تعليمة متاحة.'] : ['x86 is <b>dominant outside embedded systems</b>.', 'Organization and technology changed dramatically.', 'The instruction set architecture evolved with <b>backwards compatibility</b>.', 'About 1 instruction added per month, 500 instructions available.']} />
          <${H3}>${t('Match the new idea', 'وصّل كل واحد بفكرته الجديدة')}</${H3}>
          <${Match} id="x86" left=${['8086', '80386', '80486', 'Pentium', 'Core']} right=${['Superscalar', '16 bit', 'Dual core', '32 bit, multitasking', 'Pipelining, co-processor']} answer=${[1, 3, 4, 0, 2]} />`),
        page(html`
          <${H1}>${t('Many clever words, or few simple ones?', 'كلام كتير معقد، ولا قليل وبسيط؟')}</${H1}>
          <${TB} head=${true} cols="auto 1fr 1fr" rows=${A ? [['', 'CISC', 'RISC'], ['الاسم', 'Complex Instruction Set Computer', 'Reduced Instruction Set Computer'], ['التعليمات', 'أكبر عدد ممكن، وكتير منها معقد', 'عدد محدود'], ['الحجم', 'متغير: في الـ 8051 من 1 لحد 3 bytes', 'ثابت'], ['الـ decode', 'صعب جدًا: الحجم مش معروف', 'سريع'], ['الـ registers', '-', 'عدد كبير'], ['المشكلة', 'تكلفة ضخمة، والـ decoder واخد transistors كتير', 'شغل مبرمج الـ assembly أصعب بكتير']] : [['', 'CISC', 'RISC'], ['Name', 'Complex Instruction Set Computer', 'Reduced Instruction Set Computer'], ['Instructions', 'As many as they could think of, many highly complex', 'Limited number'], ['Size', 'Variable: 1, 2 or 3 bytes in the 8051', 'Fixed'], ['Decoding', 'Very difficult: size never known', 'Quick'], ['Registers', '-', 'A large number'], ['Problem', 'Huge cost; the decoder uses many transistors', "Assembly programmer's job is much more difficult"]]} />
          ${S('Studies in the 1970s: <b>many complex instructions were never used by programmers and compilers</b>.', 'دراسات السبعينات: <b>تعليمات معقدة كتير مكنش حد بيستخدمها، لا المبرمجين ولا الـ compilers</b>.')}`, t('CISC against RISC', 'الـ CISC قصاد الـ RISC')),
        page(html`
          <${Interview} title=${t('RISC exposed', 'مواجهة مع الـ RISC')} sub=${t('This week: why less is more', 'الأسبوع ده: ليه القليل أحسن')} lines=${A ? [
            ['المذيع', 'ليه الـ CISC بقى كبير كده؟'], ['الـ RISC', 'من الستينات، مصممين الـ mainframes والـ minicomputers كانوا بيحطوا <b>كل تعليمة تخطر على بالهم</b>، ومصممين الـ microprocessors مشيوا وراهم.'],
            ['المذيع', 'وإنت عملت إيه؟'], ['الـ RISC', 'خليت <b>حجم التعليمة ثابت</b> عشان الـ decode يبقى سريع، و registers كتير، وعدد تعليمات محدود.'],
            ['المذيع', 'مفيش عيوب؟'], ['الـ RISC', 'فيه. مبرمج الـ assembly بيتعب معايا <b>أكتر بكتير من الـ CISC</b>.']] : [
            ['Head First', 'How did CISC get so big?'], ['RISC', 'Since the 1960s designers of mainframes and minicomputers put in <b>as many instructions as they could think of</b>. Microprocessor designers followed them.'],
            ['Head First', 'And you?'], ['RISC', 'A <b>fixed instruction size</b>, so the CPU decodes quickly, a large number of registers, and a limited number of instructions.'],
            ['Head First', 'No weak side?'], ['RISC', 'One. The assembly programmer works <b>much harder with me than with CISC</b>.']]} />`),

        page(html`
          <${H1}>${t('Computers that hide', 'كمبيوترات مستخبية')}</${H1}>
          <${Def}>${X('<b>Embedded system:</b> controlled by its <b>own internal microprocessor (or microcontroller)</b>, as opposed to an external controller.', 'الـ <b>embedded system</b>: متحكم فيه <b>microprocessor أو microcontroller جواه</b>، مش controller من بره.')}</${Def}>
          <${UL} items=${A ? ['الـ <b>ROM متحروق عليها غرض محدد</b> للوظايف المطلوبة.', 'كمبيوتر <b>special-purpose</b>: الـ software والـ hardware مدمجين مع بعض لـ <b>مهمة محددة</b>.', 'في الغالب بيشغل <b>برنامج ثابت</b> وفيه microcontroller.'] : ["The microcontroller's <b>ROM is burned with a purpose</b> for the specific functions needed.", '<b>Special-purpose computers</b>: software and hardware embedded together, designed for a <b>specific task</b>.', 'In most cases they run a <b>fixed program</b> and contain a microcontroller.']} />
          <${Two} a=${[t('Different sizes', 'أحجام مختلفة'), t('different constraints, optimization, reuse', 'قيود مختلفة، و optimization، وإعادة استخدام')]} b=${[t('Different needs', 'احتياجات مختلفة'), t('safety, reliability, real-time, flexibility (older slides add legislation)', 'أمان، واعتمادية، و real-time، ومرونة (والسلايدات القديمة زودت القوانين)')]} />`, t('Embedded systems', 'الـ embedded systems')),
        page(html`
          <${H2}>${t('More requirements', 'باقي المتطلبات')}</${H2}>
          <${TB} cols="1fr" rows=${(A ? ['عمر قصير لحد عمر طويل', 'ظروف البيئة: إشعاع واهتزازات ورطوبة', 'حمل ثابت قصاد متغير (static v dynamic loads)', 'سرعات من بطيئة لسريعة', 'حسابات كتير قصاد I/O كتير', 'الـ discrete event قصاد الـ continuous time dynamics (الـ hybrid systems)'] : ['short to long life times', 'environmental conditions: radiation, vibrations, humidity', 'static v dynamic loads', 'slow to fast speeds', 'computation v I/O intensive', 'discrete event v continuous time dynamics (hybrid systems)']).map(x => [x])} />
          <${Grow} />
          <${Box} kind="brain">${S('A pacemaker and a washing machine are both embedded. Which requirements on this page are very different for them? (Our example.)', 'منظم ضربات القلب والغسالة الاتنين embedded. أنهي متطلبات هنا مختلفة جدًا بينهم؟ (مثال من عندنا.)')}</${Box}>`),
        page(html`
          <${H1}>${t('ARM: the RISC in your pocket', 'الـ ARM: الـ RISC اللي في جيبك')}</${H1}>
          <${Def}>${X('<b>Advanced RISC Machines:</b> a family of <b>RISC-based microprocessors and microcontrollers</b> designed by ARM Inc., Cambridge, England, and <b>licensed to manufacturers</b>.', 'الـ <b>Advanced RISC Machines</b>: عيلة <b>microprocessors و microcontrollers مبنية على RISC</b>، صممتها ARM Inc. في كامبريدج بإنجلترا، و<b>بتترخص للمصنعين</b>.')}</${Def}>
          <${UL} items=${A ? ['المميزات: <b>سرعة عالية و die صغير واستهلاك كهربا قليل</b>.', 'أغلب استخدامه embedded: جوه منتج، وظيفة محددة، مش general purpose.', 'موجود في الـ PDAs وألعاب الإيد والموبايلات، زي iPod و iPhone.'] : ['<b>High speed, small die, low power consumption.</b>', 'Mainly in embedded systems: within a product, dedicated function, not a general purpose computer.', 'Found in PDAs, hand held games and phones, e.g. iPod, iPhone.']} />
          <${Grow} />
          <${Hand}>${t('ARM draws the plan, others make the chip', 'الـ ARM بترسم، والمصنعين بينفذوا')}</${Hand}>`, t('ARM', 'الـ ARM')),
        page(html`
          <${H3}>${t('A short history', 'التاريخ باختصار')}</${H3}>
          ${S('<b>Acorn</b> produced ARM1 and ARM2 in <b>1985</b>, ARM3 in <b>1989</b>. <b>Acorn, VLSI and Apple Computer</b> founded ARM Ltd.', 'شركة <b>Acorn</b> عملت ARM1 و ARM2 سنة <b>1985</b>، و ARM3 سنة <b>1989</b>. والـ <b>Acorn و VLSI و Apple Computer</b> أسسوا ARM Ltd.')}
          <${H3}>${t('Three system categories', 'تلات فئات')}</${H3}>
          ${S('<b>Embedded real time</b>; <b>application platform</b> (Linux, Palm OS, Symbian OS, Windows mobile); <b>secure applications</b>.', 'الفئات: <span class="ltr">1. Embedded real time<br>2. Application platform (Linux, Palm OS, Symbian OS, Windows mobile)<br>3. Secure applications</span>')}
          ${PQ(pq('p-risc', /^Which feature belongs to RISC/))}`),


        page(html`
          <${Bullets} items=${A ? [
            'الـ ENIAC بالـ switches، والـ IAS برنامجه في الـ memory.', 'الكلمة 40 bit: رقم، أو تعليمتين كل واحدة 8 opcode و 12 عنوان.', 'الـ MBR للمحتوى، والـ MAR للعنوان.', 'الـ PC بيزيد لما الكلمة تخلص، مش مع التعليمة الشمال.', 'الـ 21 تعليمة: 7 و 2 و 2 و 8 و 2.', 'العيلة: اتنين ثابتين وأربعة بيزيدوا.', 'الـ microprocessor: كل الـ CPU على chip واحدة.', 'الـ pipeline بمرحلتين: ' + l2('n + 1') + ' بدل ' + l2('2n') + '.', 'الـ memory أبطأ من الـ processor: دي مشكلة الـ balance.', 'الـ RISC: حجم ثابت، و registers كتير، وتعليمات قليلة. والـ ARM منه.'
          ] : [
            'ENIAC: programmed by switches. IAS: the program sits in memory with the data.', 'A word is 40 bits: a number, or two instructions of 8 + 12.', 'MBR holds the word, MAR its address.', 'PC moves when the word is finished, not after the left instruction.', '21 instructions: 7 + 2 + 2 + 8 + 2.', 'Family: two things stay the same, four grow.', 'Microprocessor: all CPU components on a single chip.', 'Two-stage pipeline: n + 1 slots instead of 2n.', 'Performance balance: memory lags behind the processor.', 'RISC: fixed size, many registers, few instructions. ARM is RISC.'
          ]} />`, t('Bullet points', 'الخلاصة')),
        page(html`
          <div className="hf-end">
            <${H1}>${t('PC ← Lecture 3', 'الـ PC رايح على المحاضرة 3')}</${H1}>
            <${P}>${t('Execute the quiz before you fetch the next chapter.', 'نفّذ الكويز قبل ما تعمل fetch للفصل الجاي.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [2], t: Date.now() } }}>${t('Take the Lecture 2 quiz', 'حل كويز المحاضرة 2')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 2, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 2, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
