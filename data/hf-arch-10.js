// Head First chapter for Computer Architecture Lecture 10, the labs (built on hf.js), English + Egyptian Arabic, same pages in both.
// Lab 1 instruction formats and cycle, Lab 2 SISD to MIMD and gates, Lab 3 signed magnitude and simplification, Lab 4 Emu8086, Lab 5 adders, Lab 7 seven-segment display.
(function () {
  const H = window.HF; H.chapters.arch = H.chapters.arch || {};
  const { html, T, useState, useEffect } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-arch10')) {
    const s = document.createElement('style'); s.id = 'hf-css-arch10';
    s.textContent = `
.hfb .hf-arch10-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:7px; overflow:hidden; }
.hfb .hf-arch10-tb > span{ padding:3px 7px; font:500 13.5px/1.28 var(--body); border-top:1px solid var(--hf-grey2); color:var(--ink); overflow-wrap:break-word; }
.hfb .hf-arch10-tb > span.h{ font-weight:800; background:var(--hf-line); color:var(--paper); border-top:0; } .hfb .hf-arch10-tb > span.k{ font-weight:700; background:var(--hf-grey); }
.hf-ar .hf-arch10-tb:not([dir="ltr"]) > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.45; }
.hfb .hf-arch10-tb.m > span{ font-family:var(--mono); text-align:center; }
.hfb .hf-arch10-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-arch10-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); min-width:0; } .hfb .hf-arch10-two > div:first-child{ border-color:var(--hf-k); }
.hfb .hf-arch10-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:3px; color:var(--ink); } .hfb .hf-arch10-two p{ margin:0; font-size:13.5px; line-height:1.32; color:var(--ink); } .hf-ar .hf-arch10-two p{ line-height:1.52; }
.hfb .hf-arch10-u{ margin:0; direction:ltr; text-align:left; font:700 13.5px/1.5 var(--mono); color:var(--ink); padding:6px 9px; background:var(--hf-grey); border-left:3px solid var(--hf-k); } .hfb .hf-arch10-u b{ color:var(--hf-k); }
.hfb .hf-arch10-dr{ direction:ltr; }
.hfb .hf-arch10-cap{ margin:0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:36px; } .hf-ar .hf-arch10-cap{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; direction:rtl; text-align:right; }
.hfb .hf-arch10-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:7px; background:var(--paper); }
.hfb .hf-arch10-ch{ display:grid; gap:5px; direction:ltr; } .hfb .hf-arch10-ch button{ min-width:0; font:700 13.5px/1.1 var(--body); min-height:34px; padding:3px 4px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-arch10-ch button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); } .hfb .hf-arch10-ch button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); } .hfb .hf-arch10-ch button.on{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-arch10-big{ margin:0; text-align:center; direction:ltr; font:800 18px/1.4 var(--mono); color:var(--ink); }
.hfb .hf-arch10-mem{ display:grid; grid-template-columns:auto 1fr; border:1.5px solid var(--hf-line); border-radius:7px; overflow:hidden; direction:ltr; font:600 14px/1.3 var(--mono); color:var(--ink); } .hfb .hf-arch10-mem span{ padding:4px 9px; border-top:1px solid var(--hf-grey2); } .hfb .hf-arch10-mem span.a{ background:var(--hf-grey); } .hfb .hf-arch10-mem span.on{ background:color-mix(in srgb, var(--hl) var(--hlp), transparent); font-weight:800; }
.hfb .hf-arch10-ax{ display:grid; grid-template-columns:1fr 1fr; gap:4px; direction:ltr; text-align:center; font:800 16px/1 var(--mono); color:var(--ink); } .hfb .hf-arch10-ax span{ border:1.6px solid var(--hf-line); border-radius:6px; padding:9px 2px; background:var(--paper); } .hfb .hf-arch10-ax span.on{ border-color:var(--hf-red); color:var(--hf-red); } .hfb .hf-arch10-ax small{ font:700 13px/1 var(--body); color:var(--graphite); }
`;
    document.head.appendChild(s);
  }

  // the drawing kit comes with the visuals (figs-arch): wait for it, and ask for it when no visual has been opened yet
  function Kit({ draw }) { const kit = H.K.useKit(), [, tick] = useState(0);
    useEffect(() => { if (window.ACKIT10) return; const id = setInterval(() => { if (window.ACKIT10) { clearInterval(id); tick(1); } }, 120); return () => clearInterval(id); }, []);
    return html`<div className="hf-arch10-dr hf-in">${window.ACKIT10 ? draw(window.ACKIT10) : html`<div style=${{ display: 'none' }}><${kit.FigBlock} name="ac-10-adder" nosave=${true} /></div>`}</div>`; }
  const Chips = ({ items, on, pick, cols }) => html`<div className="hf-arch10-ch" style=${{ gridTemplateColumns: `repeat(${cols || items.length}, minmax(0,1fr))` }}>${items.map((x, j) => html`<button key=${j} className=${on === j ? 'on' : ''} aria-pressed=${String(on === j)} onClick=${() => pick(j)}>${x}</button>`)}</div>`;

  // which type is this code? The answer and the reason come from the bits
  const CODES = [0xA064, 0x7200, 0x3015, 0xF400, 0x6001, 0xE00A], KIND = ['Memory, direct', 'Memory, indirect', 'Register', 'Input/output'];
  function Types() {
    const ar = useAr(), [k, setK] = H.K.useSlot('types:k', 0), [pick, setPick] = H.K.useSlot('types', {}), b = c => c.toString(2).padStart(16, '0'), ans = c => { const op = (c >> 12) & 7, I = c >> 15; return op === 7 ? 2 + I : I; };
    const s = b(CODES[k]), a = ans(CODES[k]), p = pick[k], op = s.slice(1, 4), n = Object.keys(pick).length;
    const why = ar ? `الـ bits من 14 لـ 12 هي ${op}، والـ bit رقم 15 بـ ${s[0]}. يعني <bdi dir="ltr"><b>${KIND[a]}</b></bdi>.` : `Bits 14-12 are ${op} and bit 15 is ${s[0]}: <b>${KIND[a]}</b>.`;
    return html`<div className="hf-arch10-game hf-in"><${Chips} items=${CODES.map((c, j) => (j + 1) + (pick[j] == null ? '' : pick[j] === ans(c) ? ' ✓' : ' ✗'))} on=${k} pick=${setK} />
      <p className="hf-arch10-big">${s.replace(/(....)(?=.)/g, '$1 ')}</p>
      <div className="hf-arch10-ch" style=${{ gridTemplateColumns: '1fr 1fr' }}>${KIND.map((f, j) => html`<button key=${j} className=${p == null ? '' : j === a ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p == null && setPick(Object.assign({}, pick, { [k]: j }))}>${f}</button>`)}</div>
      <p className="hf-arch10-cap">${p == null ? (ar ? 'بص على الـ bits من 14 لـ 12 الأول.' : 'Look at bits 14-12 first.') : T((p === a ? (ar ? 'صح! ' : 'Right. ') : (ar ? 'مش دي. ' : 'Not that one. ')) + why)}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setK((k + 1) % CODES.length)}>${ar ? 'اللي بعده' : 'Next one'}</button>${n > 0 && html`<button className="hf-btn" onClick=${() => { setPick({}); setK(0); }}>${ar ? 'امسح' : 'Clear'}</button>`}</div></div>`;
  }

  // direct and indirect: the numbers are ours
  function Addr() {
    const ar = useAr(), [k, setK] = H.K.useSlot('addr', 0), mem = { 100: 300, 300: 7 }, ea = k ? mem[100] : 100;
    return html`<div className="hf-arch10-game hf-in"><${Chips} items=${['I = 0, direct', 'I = 1, indirect']} on=${k} pick=${setK} />
      <p className="hf-arch10-big">address field = 100</p>
      <div className="hf-arch10-mem">${Object.keys(mem).map(a => [html`<span key=${a} className=${'a' + (+a === ea ? ' on' : '')}>${a}</span>`, html`<span key=${a + 'v'} className=${+a === ea ? 'on' : ''}>${mem[a]}</span>`])}</div>
      <p className="hf-arch10-cap" style=${{ minHeight: '56px' }}>${T(k ? (ar ? `المكان 100 جواه <b>عنوان</b>: 300. نروح للمكان 300 نلاقي الـ operand: <b>${mem[ea]}</b>. الـ effective address هو <b>${ea}</b>.` : `Location 100 holds an <b>address</b>, 300. We go to location 300 and find the operand <b>${mem[ea]}</b>. Effective address = <b>${ea}</b>.`) : (ar ? `الـ operand موجود في المكان 100 نفسه: <b>${mem[ea]}</b>. الـ effective address هو <b>${ea}</b>.` : `The operand is in location 100 itself: <b>${mem[ea]}</b>. Effective address = <b>${ea}</b>.`))}</p></div>`;
  }

  // the two halves of AX, with the lab's value
  function Halves() {
    const ar = useAr(), [v, setV] = H.K.useSlot('halves', ['00110000', '00111001', -1]), A0 = ['00110000', '00111001'], Z = '00000000';
    return html`<div className="hf-arch10-game hf-in"><div className="hf-arch10-ax">${['AH', 'AL'].map((n, i) => html`<div key=${n}><small>${n}</small><div style=${{ height: '4px' }}></div><span style=${{ display: 'block' }} className=${v[2] === i ? 'on' : ''}>${v[i]}</span></div>`)}</div>
      <p className="hf-arch10-big" style=${{ fontSize: '15px' }}>AX = ${v[0] + v[1]}b</p>
      <${Chips} items=${['MOV AH,0', 'MOV AL,0', ar ? 'من الأول' : 'Start again']} on=${v[2]} pick=${j => setV(j === 0 ? [Z, v[1], 0] : j === 1 ? [v[0], Z, 1] : [...A0, -1])} /></div>`;
  }

  // a program and its trace, computed by the tracer of the visuals
  const Trace = ({ lines, regs }) => html`<${Kit} draw=${L => { const S = L.run(lines).slice(1), f = v => v === undefined ? '?' : v; return html`<div className="hf-arch10-tb m" dir="ltr" style=${{ gridTemplateColumns: `1.7fr repeat(${regs.length}, 1fr)` }}>${['Line', ...regs].map(h => html`<span key=${h} className="h">${h}</span>`)}${S.map((x, i) => [html`<span key=${i} className="k" style=${{ textAlign: 'left' }}>${lines[i]}</span>`, ...regs.map(r => html`<span key=${i + r} style=${x.ch.includes(r) ? { fontWeight: 800, color: 'var(--hf-k)' } : null}>${f(x.s[r])}</span>`)])}</div>`; }} />`;

  // live circuits: tap an input
  function Ckt({ id, vars, k0, d, upto }) { const [k, setK] = H.K.useSlot('ckt:' + id, k0);
    return html`<${Kit} draw=${L => { const c = typeof d === 'function' ? d(L) : d; return html`<${L.Circuit} ...${c} label=${id} env=${L.envOf(vars, k)} onInput=${n => setK(k ^ (1 << (vars.length - 1 - vars.indexOf(n))))} />`; }} />`; }
  const full = k => ({ ...k.FULL, max: 290 });
  const EXTRACT = { max: 285, w: 312, h: 118, inputs: { A: [30, 22], B: [30, 92] }, outs: [['F', 'F']], lab: { P: [12, -8], Q: [12, 19] }, gates: [{ id: 'NB', type: 'NOT', x: 74, y: 27, w: 22, h: 22, in: [['B', 58]] }, { id: 'NA', type: 'NOT', x: 74, y: 63, w: 22, h: 22, in: [['A', 48]] }, { id: 'P', type: 'AND', x: 126, y: 10, w: 46, h: 38, in: [['A', 110], ['NB', 114]] }, { id: 'Q', type: 'AND', x: 126, y: 64, w: 46, h: 38, in: [['NA', 114], ['B', 58]] }, { id: 'F', type: 'OR', x: 206, y: 37, w: 46, h: 38, in: ['P', 'Q'] }] };
  const DRAW = { max: 270, w: 300, h: 106, inputs: { X: [30, 16], Y: [30, 48], Z: [30, 86] }, outs: ['Q'], gates: [{ id: 'P', type: 'OR', x: 86, y: 12, w: 46, h: 38, in: [['X', 66], ['Y', 58]] }, { id: 'N', type: 'NOT', x: 94, y: 73, w: 26, h: 26, in: ['Z'] }, { id: 'Q', type: 'AND', x: 182, y: 34, w: 46, h: 38, in: ['P', ['N', 156]] }] };
  const ASSIGN1 = { max: 270, w: 300, h: 106, inputs: { A: [30, 16], C: [30, 48], B: [30, 86] }, outs: ['Q'], gates: [{ id: 'P', type: 'OR', x: 86, y: 12, w: 46, h: 38, in: [['A', 66], ['C', 58]] }, { id: 'Q', type: 'AND', x: 182, y: 34, w: 46, h: 38, in: ['P', ['B', 156]] }] };
  H.chapters.arch[10] = {
    title: 'The Labs: Codes, Circuits and Emu8086', kicker: 'Chapter 10', run: 'the labs, for the practical',
    ar: { title: 'اللابات: أكواد ودواير و Emu8086', kicker: 'الفصل 10', run: 'اللابات، عشان العملي' },
    pages(K, kit) {
      const { H1, H2, H3, P, Hand, Def, Box, Bullets, Talk, Fireside, Chat, Fig, Match, MCQ, Reveal, Grow, Gap, UL, Go, Code, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(t(en, ar));
      const lec = kit.course.lectures.find(l => l.n === 10), arQ = ((window.AR && window.AR.arch && window.AR.arch.lectures && window.AR.arch.lectures[10]) || {}).quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' questions, found by a piece of their text
      const ask = (id, re) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const mq = (id, re) => html`<${Box} kind="exam">${ask(id, re)}</${Box}>`;
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<p className="hf-p small hf-in">${X(en, ar)}</p>`;
      const L = s => `<bdi dir="ltr">${s}</bdi>`, LN = s => `<span class="ltr">${s}</span>`;
      // rows of cells; the first row is the head when head is set, the first column is the key; ltr = symbols and codes in both languages
      const TB = ({ cols, rows, head, ltr, mono }) => html`<div className=${'hf-arch10-tb hf-in' + (mono ? ' m' : '')} dir=${ltr ? 'ltr' : null} style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-arch10-two hf-in">${[a, b].map((x, i) => html`<div key=${i}><b className="t">${T(x[0])}</b><p>${T(x[1])}</p></div>`)}</div>`;
      const U = (...s) => html`<p className="hf-arch10-u hf-in">${T(s.join('<br>'))}</p>`;
      const fig = (name, en, ar, sec) => page(html`<${Fig} name=${name} head=${t(en, ar)} />`, sec);
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('Nine chapters of theory. Now somebody puts you in front of a computer and says: "Show me 122 with a minus sign, add 5 and 3 in a register, and light a 2." Where do you start?', 'تسع فصول نظري. ودلوقتي حد قعّدك قدام كمبيوتر وقالك: "اكتب 122 بالسالب، واجمع 5 و 3 في register، ونوّر رقم 2". هتبدأ منين؟')}</${Box}>
          ${S('This chapter is the labs: 1, 2, 3, 4, 5 and 7. Everything here is something you <b>do</b>.', 'الفصل ده هو اللابات: 1 و 2 و 3 و 4 و 5 و 7. كل حاجة هنا <b>بتتعمل بالإيد</b>.')}
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Tap the inputs.</b> A 0 or 1 in a circuit is a real switch.', '<b>دوس على المداخل.</b> أي 0 أو 1 في دايرة مفتاح شغال.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are the usual mistakes.', '<b>خلّي بالك!</b> دي الغلطات المشهورة.')}</span></div>
            <div className="row"><span className="mk">‡</span><span>${X('is not on the slides, or corrects them.', 'معناها إن الكلام مش في الـ slides، أو تصحيح ليها.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t("A' means NOT A", "العلامة ' بعد الحرف يعني NOT")}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">10</span><span className="t">${A ? html`الفصل العاشر<br/>اللابات` : html`Chapter ten<br/>The labs`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Hands on the Machine', 'إيدك على الجهاز')}</${H1}></div>
          <${Talk} who="dev">${X('I know the definitions. Will that be enough for the lab?', 'أنا حافظ التعريفات. ده يكفي للاب؟')}</${Talk}>
          <${Talk} who="cpu" flip=${true}>${X('I do not run definitions. I run <b>instructions</b>. Give me one.', 'أنا مش بنفذ تعريفات. أنا بنفذ <b>instructions</b>. هات واحدة.')}</${Talk}>
          <${P}>${X('You will read a 16-bit instruction, break a parallel computer, write negative numbers, program an 8086, build an adder and light a display.', 'هتقرا instruction من 16 bits، وتعطّل كمبيوتر متوازي، وتكتب أرقام سالبة، وتبرمج 8086، وتبني adder، وتنوّر شاشة أرقام.')}</${P}>`),

        page(html`
          <${H1}>${t('Lab 1: what is in the box?', 'اللاب 1: إيه اللي جوه العلبة؟')}</${H1}>
          <${TB} cols="auto 1fr" rows=${A ? [['CPU', 'بيتحكم في تشغيل الكمبيوتر وبيعمل معالجة البيانات'], ['Main memory', 'بتخزن البيانات'], ['I/O devices', 'بتنقل البيانات بين الكمبيوتر والعالم اللي برا'], ['System interconnection', 'وسيلة بتوصل الـ CPU والـ main memory والـ I/O ببعض']] : [['CPU', 'controls the operation of the computer and performs its data processing functions'], ['Main memory', 'stores data'], ['I/O devices', 'move data between the computer and its external environment'], ['System interconnection', 'some mechanism that provides communication among CPU, main memory, and I/O devices']]} />
          ${S('Outside, the computer is connected to <b>peripherals</b> and <b>communication lines</b>. The figure of the lab, as arrows:', 'من برا، الكمبيوتر متوصل بـ <b>peripherals</b> و <b>communication lines</b>. رسمة اللاب على شكل أسهم:')}
          ${U('Keyboard -> CPU -> Monitor', 'Memory &lt;-> CPU, hard and floppy disk')}
          ${S('Parts listed: CPU, memory (primary and secondary storage), input devices, output devices.', 'الأجزاء المكتوبة: الـ CPU، والـ memory (primary و secondary storage)، والـ input devices، والـ output devices.')}`, t('Lab 1: the computer', 'اللاب 1: الكمبيوتر')),

        page(html`
          <${H2}>${t('Program, instruction, micro-operation', 'برنامج، instruction، micro-operation')}</${H2}>
          <${Code} lines=${['Program', '  Instruction 1, 2, ... n', '     Micro-operation 1, 2, ... n']} />
          <${TB} cols="auto 1fr" rows=${A ? [['Program', 'مجموعة instructions بتحدد ترتيب المعالجة'], ['Instruction', 'كود binary بيحدد تسلسل micro-operations للكمبيوتر'], ['Micro-operation', 'عملية بسيطة على بيانات متخزنة في registers']] : [['Program', 'set of instructions that specify the sequence by which processing must occur'], ['Instruction', 'binary code that specifies a sequence of micro-operations for the computer'], ['Micro-operation', 'elementary operation done on data stored in registers']]} />
          ${S('An instruction has two parts:', 'والـ instruction نفسها جزئين:')}
          <${Two} a=${[t('Op-code', 'الـ op-code'), t('a group of bits that specify the operation to be performed on operands, such as addition', 'مجموعة bits بتحدد العملية اللي هتتعمل، زي الجمع')]} b=${[t('Operand address', 'الـ operand address'), t('contains the location of the operand: a register or a memory location', 'فيه مكان الـ operand: في register أو في الـ memory')]} />`, t('Program and instruction', 'البرنامج والـ instruction')),

        page(html`
          <${H1}>${t('Read a 16-bit instruction', 'اقرا instruction من 16 bits')}</${H1}>
          ${S('The basic computer has a <b>16-bit instruction register (IR)</b>, bits 15 to 0. Three types:', 'الكمبيوتر الأساسي عنده <b>IR بـ 16 bits</b>، مترقمين من 15 لـ 0. والأنواع تلاتة:')}
          <${TB} ltr=${true} head=${true} cols="1.25fr .7fr .8fr 1.1fr" rows=${[['Type', 'Bit 15', '14-12', '11-0'], ['Memory-reference', 'I', '000 to 110', 'Memory address'], ['Register-reference', '0', '111', 'Register operation'], ['Input/output', '1', '111', 'I/O operation']]} />
          <${UL} items=${A ? ['الـ <b>I</b> اسمه mode bit: 0 يعني direct و 1 يعني indirect.', 'النوع الأول: الـ operand عنوان في الـ memory (12 bits)، والـ op-code من 0 لـ 6.', 'التاني شغله على registers، والتالت للتواصل مع العالم اللي برا.'] : ['<b>I</b> is the mode bit: 0 = direct address, 1 = indirect address.', 'Memory-reference: a 12-bit memory address, op-code 0 to 6.', 'Register-reference works on registers rather than memory addresses. Input/output talks to the outside environment.']} />`, t('Instruction formats', 'أشكال الـ instruction')),

        fig('ac-10-classify', 'Flip a bit, change the type', 'غيّر bit يتغير النوع'),

        page(html`
          <${H2}>${t('Be the decoder', 'إنت الـ decoder')}</${H2}>
          ${S('<b>Bits 14-12 first.</b> Not 111: memory reference, and bit 15 says direct or indirect. 111: bit 15 = 0 is register, 1 is I/O.', '<b>الـ bits من 14 لـ 12 الأول.</b> مش 111: يبقى memory، والـ bit رقم 15 يقول direct ولا indirect. ولو 111: يبقى 0 معناها register و 1 معناها I/O.')}
          <${Types} />
          <${Grow} />
          <${Hand}>${t('code 1 is the example of the slide', 'الكود الأول هو مثال الـ slide')}</${Hand}>`),

        page(html`
          <${H1}>${t('Direct or indirect?', 'الـ direct ولا الـ indirect؟')}</${H1}>
          <${Two} a=${['Direct', t('the address field contains the <b>effective address</b> of the operand', 'العنوان اللي في الـ instruction هو <b>الـ effective address</b> بتاع الـ operand')]} b=${['Indirect', t('the address field contains the memory location or register <b>where the effective address is present</b>', 'العنوان بيوديك لمكان في الـ memory أو register، <b>وهناك تلاقي الـ effective address</b>')]} />
          <${Addr} />
          ${S('Our numbers. The lab picture keeps the pointer in a <b>register</b>: register indirect in Lecture 4. ‡', 'الأرقام من عندنا. ورسمة اللاب حاطة الـ pointer في <b>register</b>: ده register indirect في المحاضرة 4. ‡')}`, t('Direct and indirect', 'الـ direct والـ indirect')),

        page(html`
          <${H1}>${t('The instruction cycle', 'دورة الـ instruction')}</${H1}>
          <${TB} cols="auto 1fr" rows=${A ? [['1. Fetch', 'الـ instruction الجاية بتتجاب من العنوان اللي في الـ <b>PC</b> وتتخزن في الـ <b>IR</b>'], ['2. Decode', 'بنفسر الـ instruction اللي جوه الـ IR'], ['3. Execute', 'الـ <b>control unit</b> بيبعت المعلومات للوحدات المطلوبة: قراءة registers، أو تشغيل الـ <b>ALU</b> للحساب والـ logic'], ['4. Store', 'الناتج بيتخزن في الـ main memory أو يروح لـ output device']] : [['1. Fetch', 'the next instruction is fetched from the memory address currently stored in the <b>PC</b> and stored in the <b>IR</b>'], ['2. Decode', 'the instruction inside the IR gets decoded'], ['3. Execute', 'the <b>control unit</b> passes the decoded information to the relevant function units: reading registers, or the <b>ALU</b> for mathematical or logic functions'], ['4. Store', 'the result is stored in the main memory or sent to an output device']]} />
          ${S('The figure draws the short version:', 'والرسمة فيها النسخة المختصرة:')}
          ${U('START', '-> Fetch Next Instruction', '-> Execute Instruction', '-> back to fetch, or HALT')}`, t('The instruction cycle', 'دورة الـ instruction')),
        fig('ac-10-cycle', 'Two instructions go around', 'اتنين instructions في الدورة'),
        page(html`
          <${H1}>${t('Lab 2: four kinds of computer', 'اللاب 2: أربع أنواع كمبيوتر')}</${H1}>
          ${S('Classified by the number of <b>instruction streams</b> and <b>data streams</b>. Read the name in pairs: first pair = Instruction, second pair = Data. S = single, M = multiple.', 'متقسمين حسب عدد الـ <b>instruction streams</b> والـ <b>data streams</b>. اقرا الاسم حرفين حرفين: أول اتنين Instruction وتاني اتنين Data. والـ S يعني single والـ M يعني multiple.')}
          <${TB} cols="auto 1fr" rows=${A ? [['SISD', 'جهاز <b>uniprocessor</b> بينفذ instruction واحدة على data stream واحد'], ['SIMD', 'جهاز multiprocessor بينفذ <b>نفس الـ instruction على كل الـ CPUs</b>، وكل واحد له data stream'], ['MISD', 'جهاز multiprocessor بينفذ <b>instructions مختلفة</b> على PEs مختلفة، بس كلهم على <b>نفس الـ dataset</b>'], ['MIMD', 'جهاز multiprocessor بينفذ <b>كذا instruction على كذا data set</b>']] : [['SISD', 'a <b>uniprocessor</b> machine capable of executing a single instruction which operates on a single data stream'], ['SIMD', 'a multiprocessor machine capable of executing the <b>same instruction on all the CPUs</b>, each with its own data stream'], ['MISD', 'a multiprocessor machine capable of executing <b>different instructions</b> on different PEs, all operating on the <b>same dataset</b>'], ['MIMD', 'a multiprocessor machine capable of executing <b>multiple instructions on multiple data sets</b>']]} />
          <${Grow} />
          <${Hand}>${t('SISD is the only uniprocessor', 'الـ SISD هو الوحيد اللي بـ processor واحد')}</${Hand}>`, t('Lab 2: SISD to MIMD', 'اللاب 2: من SISD لـ MIMD')),
        fig('ac-10-flynn', 'Count the streams', 'عد الـ streams'),

        page(html`
          <${H2}>${t('Two ways to build MIMD (assignment 3)', 'طريقتين نبني بيهم MIMD (سؤال 3)')}</${H2}>
          ${S('<b>Shared memory:</b> all PEs (processing elements) have access to one <b>global memory</b>, each over its memory bus.', 'الـ <b>shared memory</b>: كل الـ PEs (الـ processing elements) بتوصل لـ <b>global memory</b> واحدة، كل واحد من الـ memory bus بتاعه.')}
          ${S('<b>Distributed memory:</b> all PEs have <b>their own local memory</b>, and communicate through the <b>interconnection network</b>.', 'الـ <b>distributed memory</b>: كل PE له <b>local memory بتاعته</b>، والكلام بينهم من خلال الـ <b>interconnection network</b>.')}
          <${TB} head=${true} cols="1.45fr 1.1fr 1.2fr" rows=${A ? [['النقطة', 'Shared', 'Distributed'], ['Manufacturability', 'سهل', 'سهل'], ['Programmability', 'سهلة', 'أصعب شوية من الـ shared'], ['Reliability', 'عطل جزء من الـ memory أو أي PE بيأثر على السيستم كله', 'عطل أي جزء مش بيأثر على السيستم كله'], ['Extensibility and scalability', 'إضافة PEs صعبة جدًا', 'إضافة PEs أسهل بكتير']] : [['Point', 'Shared', 'Distributed'], ['Manufacturability', 'Easy to build', 'Easy to build'], ['Programmability', 'Easy to program', 'Slightly difficult compared to shared'], ['Reliability', 'Failure of a memory component or any PE affects the whole system', 'Failure of any component will not affect the entire system'], ['Extensibility and scalability', 'Adding more PEs is very difficult', 'Adding more PEs is much easier']]} />
`, t('Shared and distributed memory', 'الـ shared والـ distributed')),
        fig('ac-10-mimd', 'Break it, then make it bigger', 'عطّله، وبعدين كبّره'),
        page(html`
          <${Fireside} sub=${t("Tonight's talk: Shared Memory and Distributed Memory", 'كلام الليلة: الـ Shared Memory والـ Distributed Memory')} />
          <${Chat} names=${['Shared', 'Distributed']} lines=${A ? [[0, 'كله عندي في مكان واحد. المبرمج بيحبني.'], [1, 'والمكان ده لو عطل؟'], [0, 'السيستم كله بيقع.'], [1, 'أنا لو PE وقع، الباقي مكمل.'], [0, 'بس لازم يبعتوا لبعض على الـ network. ده أصعب في البرمجة.'], [1, 'شوية بس. وأقدر أزوّد PEs بسهولة. إنت تقدر؟'], [0, 'صعب جدًا.']] : [[0, 'Everything is in one place. Programmers love me.'], [1, 'And if that place fails?'], [0, 'The whole system is affected.'], [1, 'When one of my PEs fails, the others go on.'], [0, 'But they must talk over the network. That is harder to program.'], [1, 'Slightly. And I can add PEs easily. Can you?'], [0, 'Very difficult.']]} />`),
        page(mq('q-dist', /true for distributed memory MIMD/)),

        page(html`
          <${H1}>${t('Gates, the short version', 'الـ gates باختصار')}</${H1}>
          ${S('<b>Buffer</b> F = A. <b>Inverter</b> F = A\'. The rest, with two inputs:', `الـ <b>buffer</b> بيطلع ${L('F = A')} والـ <b>inverter</b> بيطلع ${L("F = A'")}. والباقي بمدخلين:`)}
          <${Kit} draw=${k => html`<${k.TruthTable} small=${true} vars=${['A', 'B']} cols=${['AND', 'OR', 'XOR', 'NAND', 'NOR', 'XNOR'].map(g => ({ h: g, f: e => k.GATE[g]([e.A, e.B]) }))} />`} />
          <${UL} items=${A ? ['الـ <b>AND</b> بـ 1 بس لو الاتنين 1.', 'الـ <b>OR</b> بـ 1 لو واحد على الأقل 1.', 'الـ <b>XOR</b> بـ 1 لو المدخلين مختلفين.', 'الـ <b>NAND و NOR و XNOR</b> عكسهم، وعلامتهم دايرة صغيرة على المخرج.'] : ['<b>AND</b> is 1 only if both inputs are 1.', '<b>OR</b> is 1 if at least one is 1.', '<b>XOR</b> is 1 if the inputs differ.', '<b>NAND, NOR, XNOR</b> are their inverses: a small circle at the output.']} />
          <${Grow} />
          <${Talk} who="bulb">${X('The full story of these gates is in Level 1 Logic Design.', 'الحكاية الكاملة بتاعة الـ gates في مادة Logic Design في سنة أولى.')}</${Talk}>`, t('Lab 2: logic gates', 'اللاب 2: الـ gates')),

        page(html`
          <${H2}>${t('Extract: from drawing to expression', 'استخرج: من الرسمة للمعادلة')}</${H2}>
          ${S('Start at the inputs, write the output of <b>each</b> gate, end at the last one.', 'ابدأ من المداخل، واكتب مخرج <b>كل</b> gate، لحد آخر واحدة.')}
          <${Ckt} id="extract" vars=${['A', 'B']} k0=${2} d=${EXTRACT} />
          ${U("P = AB'   Q = A'B", "F = <b>AB' + A'B</b> = A XOR B")}
          <${H2}>${t('Assignment 2: extract this one', 'الـ assignment التاني: استخرج دي')}</${H2}>
          <${Ckt} id="assign2" vars=${['A', 'B', 'Ci']} k0=${5} d=${full} />`, t('Extract an expression', 'استخرج المعادلة')),
        page(html`${mq('q-co', /assignment circuit of Lab 2/)}
          <${Grow} />
          ${S('Two XOR, two AND and one OR: together S and Co are a <b>full adder</b>. You will meet it again in Lab 5.', 'اتنين XOR واتنين AND و OR واحدة: الـ S والـ Co مع بعض <b>full adder</b>. هتقابله تاني في اللاب 5.')}`),
        page(html`
          <${H2}>${t('Draw: from expression to drawing', 'ارسم: من المعادلة للرسمة')}</${H2}>
          ${S("<b>Brackets first.</b> Q = (X + Y).Z': an OR for X and Y, an inverter for Z, then an AND.", `ابدأ <b>بالأقواس</b>. المعادلة ${L("Q = (X + Y).Z'")}: بوابة OR للـ X والـ Y، و inverter للـ Z، وبعدهم AND.`)}
          <${Ckt} id="draw" vars=${['X', 'Y', 'Z']} k0=${4} d=${DRAW} />
          <${Hand} red=${true}>${t('the bar over Z is a thin line on the slide, easy to miss', 'الـ bar اللي فوق Z خط رفيع في السلايد وسهل ما تشوفوش')}</${Hand}>
          <${H2}>${t('Assignment 1: Q = B(A + C)', html`الـ assignment الأول: <bdi dir="ltr">Q = B(A + C)</bdi>`)}</${H2}>
          <${Reveal} id="as1" label=${t('I drew it, show me', 'رسمتها، ورّيني')}><div><${Ckt} id="assign1" vars=${['A', 'B', 'C']} k0=${6} d=${ASSIGN1} />${S('A and C enter an OR gate; its output and B enter an AND gate.', 'الـ A والـ C على OR، والناتج مع B على AND.')}</div></${Reveal}>`, t('Draw an expression', 'ارسم المعادلة')),
        page(html`
          <${H1}>${t('Lab 3: write a negative number', 'اللاب 3: اكتب رقم سالب')}</${H1}>
          ${S('<b>Signed magnitude</b>, with m = the number of bits (given). Three steps:', 'اسمها <b>signed magnitude</b>، والـ m هو عدد الـ bits (معطى). تلات خطوات:')}
          <${TB} cols="auto 1fr" rows=${A ? [['1', 'اتأكد إن الرقم جوه المدى'], ['2', 'حوّل القيمة لـ binary بالقسمة على 2. البواقي بتتقري <b>من الآخر للأول</b>. كمّل أصفار لحد m ناقص 1 bits'], ['3', 'حط الإشارة في أول bit من الشمال: 0 للموجب و 1 للسالب']] : [['1', 'check the range'], ['2', 'convert the magnitude to binary by dividing by 2. Read the remainders <b>from the last to the first</b>. Fill with zeros up to m - 1 bits'], ['3', 'put the sign in the left most bit: 0 positive, 1 negative']]} />
          ${U('from -(2<sup>m-1</sup> - 1)', 'to   +(2<sup>m-1</sup> - 1)', 'm = 8: -127 to +127')}
          <${UL} items=${A ? [`الرقم ${L('+66')} ينفع: ${L('<b>+66 = 01000010</b>')}`, `الرقم ${L('-201')} <b>برا المدى، مش بيتمثل</b>.`] : ['+66 fits: <b>+66 = 01000010</b>', '<b>-201 is out of range, it can\'t be represented.</b>']} />
          <${Grow} />
          <${Hand} red=${true}>${t('range first, always', 'المدى الأول، دايمًا')}</${Hand}>`, t('Lab 3: signed magnitude', 'اللاب 3: الـ signed magnitude')),
        page(html`
          <${H2}>${t('-122, step by step', html`الرقم <bdi dir="ltr">-122</bdi> خطوة خطوة`)}</${H2}>
          <${Kit} draw=${k => { const r = k.signed(-122, 8); return html`<div className="hf-arch10-tb m" dir="ltr" style=${{ gridTemplateColumns: '1fr 1fr 1fr' }}>${['Number', 'Quotient', 'Remainder'].map(h => html`<span key=${h} className="h">${h}</span>`)}${r.div.map((x, i) => x.map((c, j) => html`<span key=${i + '-' + j} className=${j ? '' : 'k'}>${c}</span>`))}</div>`; }} />
          ${S('Remainders from the bottom up: <b>1111010</b>. That is already 7 bits. Now the sign:', 'البواقي من تحت لفوق: <b>1111010</b>. دول 7 bits جاهزين. دلوقتي الإشارة:')}
          ${U('-122 = <b>1</b> 1111010 = 11111010')}
          <${Grow} />
          <${Talk} who="bug">${X('Read them from the top and you get 0101111 = 47. I love it when they do that.', 'اقراهم من فوق وهيطلعلك 0101111 يعني 47. بحبهم لما يعملوا كده.')}</${Talk}>`),
        fig('ac-10-signed', 'Try any number', 'جرّب أي رقم'),
        page(html`${mq('q-122', /^What is -122 in signed/)}
          <${Grow} />
          <${Talk} who="lens">${X('Do the three steps on paper before you look at the choices.', 'اعمل التلات خطوات على ورقة قبل ما تبص على الاختيارات.')}</${Talk}>`),
        page(html`
          <${H2}>${t('Assignment: m = 6', html`الـ assignment: <bdi dir="ltr">m = 6</bdi>`)}</${H2}>
          ${S('Represent -116, +20, -360 and -50. The range is now -31 to +31, so before any division:', `مثّل ${L('-116, +20, -360, -50')}. المدى بقى من ${L('-31')} لـ ${L('+31')}، فقبل أي قسمة:`)}
          ${mq('q-20', /which value of the Lab 3 assignment/)}`, t('The Lab 3 assignment', 'الـ assignment بتاع اللاب 3')),

        page(html`
          <${H1}>${t('Make it shorter', 'قصّرها')}</${H1}>
          <${TB} ltr=${true} head=${true} mono=${true} cols="1fr 1fr" rows=${[['AND', 'OR'], ['X.X = X', 'X + X = X'], ['X.0 = 0', 'X + 0 = X'], ['X.1 = X', 'X + 1 = 1'], ["X.X' = 0", "X + X' = 1"]]} />
          ${S('Rule 5 of the slide, a repeated term is written once:', 'القاعدة الخامسة في السلايد، الحد المتكرر بيتكتب مرة واحدة:')}
          ${U('X.Y + X.Y = X.Y')}
          <${Grow} />
          <${Match} id="rules" left=${["D'D", 'BD + BD', 'X + 1']} right=${['1', '0', 'BD']} answer=${[1, 2, 0]} />`, t('Simplification rules', 'قواعد التبسيط')),
        page(html`
          <${H2}>${t('Examples 1 and 3', 'المثال الأول والتالت')}</${H2}>
          ${U("XYZ + XY'Z + YZ", "= YZ(X + 1) + XY'Z", "= YZ + XY'Z", "= <b>Z(Y + XY')</b>")}
          ${S("The slide stops here. One more step: Y + XY' = Y + X, so the shortest form is <b>Z(X + Y)</b>. ‡", `السلايد وقفت هنا. ولو كملنا خطوة: ${L("Y + XY' = Y + X")} يبقى أقصر شكل ${L('<b>Z(X + Y)</b>')}. ‡`)}
          ${U("BD + B(D + E) + D'(D + F)", "= BD + BD + BE + D'D + D'F", "= BD + BE + D'F", "= <b>B(D + E) + D'F</b>")}
          ${S("Two rules did the work: BD + BD = BD, and D'D = 0.", `قاعدتين عملوا الشغل: ${L('BD + BD = BD')} و ${L("D'D = 0")}.`)}
          <${Grow} />
          <${Hand}>${t('cover the lines and do it again', 'غطي السطور وحلها تاني')}</${Hand}>`),
        page(html`
          <${H3}>${t('Example 2', 'المثال التاني')}</${H3}>
          ${U('A(A + B) = AA + AB', '= A + AB = A(1 + B) = <b>A</b>')}
          ${mq('q-bd', /^BD \+ B\(D \+ E\)/)}`),
        page(html`
          <${H2}>${t('The simplification assignment', 'الـ assignment بتاع التبسيط')}</${H2}>
          ${S('Simplify 2 and 3 first, as printed.', 'حل رقم 2 و 3 الأول، زي ما هم مطبوعين.')}
            ${U('2) ABC + (A + B + C) + ABCD', '3) A(A + AB)')}
          <${Reveal} id="simp"><div>${U('2) = <b>A + B + C</b>', '3) = A + AB = <b>A</b>')}
            ${S('In 2, ABC and ABCD are already covered by the single A.', 'في رقم 2، الـ ABC والـ ABCD متغطيين بالـ A اللي لوحدها.')}</div></${Reveal}>
          <${Box} kind="watch">${S('Number 1 is printed ABC(AB + C(BC + AC)), but its bars moved, so we cannot know which letters are complemented. <b>Without bars</b> it is ABC(AB + BC + AC) = <b>ABC</b>. Check your lab\'s own file. ‡', `رقم 1 مطبوع ${L('ABC(AB + C(BC + AC))')} والـ bars اتحركت، فمش عارفين أنهي حروف عليها NOT. <b>من غير bars</b>: ${LN('ABC(AB + BC + AC) = <b>ABC</b>')}راجع ملف اللاب عندك. ‡`)}</${Box}>`),
        page(html`
          <${H1}>${t('Lab 4: a computer inside a computer', 'اللاب 4: كمبيوتر جوه كمبيوتر')}</${H1}>
          <${Def}>${X('<b>Emulator:</b> a simulation of the processor. The actual system hardware is <b>never touched directly</b> by the user. Ours is <b>Emu8086</b>, a model of the <b>Intel 8086</b>.', 'الـ <b>emulator</b>: محاكاة للـ processor. المستخدم <b>مش بيلمس الهاردوير الحقيقي</b> خالص. بتاعنا اسمه <b>Emu8086</b>، موديل للـ <b>Intel 8086</b>.')}</${Def}>
          <${Def}>${X('<b>Register:</b> a high speed memory with a specific length that keeps a number (variable). It is inside the CPU, so it is <b>much faster than memory</b>, which needs the system bus.', 'الـ <b>register</b>: ذاكرة سريعة جدًا بطول محدد بتشيل رقم. موجود جوه الـ CPU، فهو <b>أسرع بكتير من الـ memory</b> اللي محتاجة الـ system bus.')}</${Def}>
          ${S('Three types: <b>general purpose, special purpose, segment</b>.', 'الأنواع تلاتة: <b>general purpose و special purpose و segment</b>.')}
          <${Grow} />
          <${Hand}>${t('crash it as often as you like', 'وقّعه براحتك، مفيش حاجة هتتحرق')}</${Hand}>`, t('Lab 4: the emulator', 'اللاب 4: الـ emulator')),
        page(html`
          <${H2}>${t('One register, two halves', 'الـ register الواحد نصين')}</${H2}>
          ${S('AX, BX, CX and DX are 16 bits, each made of two 8-bit registers: <b>H</b> high and <b>L</b> low.', 'الـ AX والـ BX والـ CX والـ DX كل واحد 16 bits، وكل واحد نصين 8 bits: <b>H</b> فوق و <b>L</b> تحت.')}
          <${Halves} />
          ${S('<b>Changing an 8-bit half also changes the 16-bit register.</b>', '<b>لو غيرت نص منهم، الـ register الكبير بيتغير.</b>')}
          <${Box} kind="watch">${S('The lab says you can use EAX, EBX, ECX, EDX for more bits. These 32-bit registers belong to later processors (80386 and up), <b>not</b> the 8086. ‡', 'اللاب بيقول لو محتاج bits أكتر استخدم EAX و EBX و ECX و EDX. دول 32 bits وموجودين في معالجات أحدث (من الـ 80386)، <b>مش</b> في الـ 8086. ‡')}</${Box}>`),
        page(html`
          <${H2}>${t('General purpose registers', 'الـ general purpose registers')}</${H2}>
          <${TB} cols="auto 1fr" rows=${A ? [['AX', 'الـ accumulator: أوامر الحساب والـ logic، وغالبًا فيه الناتج'], ['BX', 'الـ base index: فيه الـ offset، عنوان مكان في الـ memory'], ['CX', 'الـ counter: العدد لأوامر زي rotate و loop'], ['DX', 'الـ data: امتداد للـ AX في الضرب والقسمة'], ['DI', 'الـ destination index: عنوان البيانات اللي رايحين لها في الـ string instructions'], ['SI', 'الـ source index: عنوان البيانات اللي جايين منها'], ['SP', 'الـ stack pointer: العنوان جوه الـ stack segment'], ['BP', 'الـ base pointer: عنوان array في الـ stack']] : [['AX', '<b>accumulator</b>: mathematical and logical instructions; often holds the result'], ['BX', '<b>base index</b>: holds the base (offset), the address of a memory location'], ['CX', '<b>counter</b>: the count for instructions such as rotate and loop'], ['DX', '<b>data</b>: extension to AX for multiplication and division'], ['DI', '<b>destination index</b>: addresses destination data for string instructions'], ['SI', '<b>source index</b>: addresses source data for string instructions'], ['SP', '<b>stack pointer</b>: the address within the stack segment'], ['BP', '<b>base pointer</b>: addresses an array of data in the stack']]} />`, t('The registers', 'الـ registers')),
        page(html`
          <${H2}>${t('Special and segment registers', 'الـ special والـ segment registers')}</${H2}>
          <${TB} cols="auto 1fr" rows=${A ? [['IP', 'مع الـ CS بيشاور على الـ byte الجاية من الـ instructions'], ['Flags', 'الـ bits بتاعته بتوضح حالة الـ microprocessor وبتتحكم في شغله'], ['CS', 'الـ code segment: مكان البرنامج'], ['DS', 'الـ data segment: مكان البيانات'], ['ES', 'الـ extra segment: data segment تاني'], ['SS', 'الـ stack segment: بداية الـ stack الشغال']] : [['IP', 'with CS (CS:IP) points to the next instruction byte to fetch'], ['Flags', 'its bits show the status of the microprocessor and control its operation'], ['CS', 'code segment: where the executable program is stored'], ['DS', 'data segment: where the data is stored'], ['ES', 'extra segment: another data segment'], ['SS', 'stack segment: starting address of the active stack segment']]} />
          <${Def}>${X('<b>Segmentation:</b> the main memory is logically divided into segments, each with its own <b>base address</b>, to enhance the speed of execution: the processor can fetch and execute data easily and fast.', 'الـ <b>segmentation</b>: الـ main memory متقسمة منطقيًا لـ segments، وكل واحد له <b>base address</b>. الهدف زيادة سرعة التنفيذ: الـ processor يجيب البيانات وينفذ بسهولة وبسرعة.')}</${Def}>
          <${Grow} />
          <${Hand}>${t('the full story: Level 2 Micro and Assembly', 'الحكاية الكاملة في الـ Micro والـ Assembly')}</${Hand}>`),
        page(html`
          <${H2}>${t('Who does what?', 'مين بيعمل إيه؟')}</${H2}>
          <${Match} id="regs" left=${['AX', 'BX', 'CX', 'DX', 'SP', 'IP', 'CS', 'ES']} right=${A ? ['العداد بتاع الـ loop', 'العنوان جوه الـ stack', 'الـ accumulator', 'مكان البرنامج', 'امتداد AX في الضرب', 'الـ offset لمكان في الـ memory', 'الـ data segment التاني', 'الـ instruction الجاية'] : ['the count of a loop', 'the address within the stack', 'the accumulator', 'where the program is stored', 'extends AX in multiplication', 'the offset of a memory location', 'another data segment', 'the next instruction to fetch']} answer=${[2, 5, 0, 4, 1, 7, 3, 6]} />`),

        page(html`
          <${H1}>${t('Talk to the 8086', 'كلّم الـ 8086')}</${H1}>
          <${TB} cols="auto 1fr" rows=${A ? [['MOV AX,5', 'بيحط قيمة'], ['ADD AX,3', 'بيجمع على AX'], ['SUB AX,2', 'بيطرح من AX'], ['XCHG AX,BX', 'بيبدل قيم اتنين registers']] : [['MOV AX,5', 'assigns a value'], ['ADD AX,3', 'adds to AX'], ['SUB AX,2', 'subtracts from AX'], ['XCHG AX,BX', 'exchanges the values of two registers']]} />
          <${Def}>${X('<b>The result goes to the first operand.</b>', '<b>الناتج دايمًا بيروح لأول operand.</b>')}</${Def}>
          ${S('Lab example: the result of (5 + 3 - 2) in CX.', `مثال اللاب: ناتج ${L('(5 + 3 - 2)')} في CX.`)}
          <${Trace} lines=${['MOV AX,5', 'ADD AX,3', 'SUB AX,2', 'MOV CX,AX']} regs=${['AX', 'CX', 'ZF', 'SF', 'CF']} />
          ${S('<b>Flags:</b> MOV and XCHG do not change them. ADD and SUB set ZF (result is zero), SF (sign bit is 1), CF (carry or borrow). ‡', 'الـ <b>flags</b>: الـ MOV والـ XCHG مش بيغيروهم. الـ ADD والـ SUB بيأثروا على ZF (الناتج صفر) و SF (الـ sign bit بـ 1) و CF (carry أو borrow). ‡')}`, t('MOV, ADD, SUB, XCHG', 'الـ MOV والـ ADD والـ SUB والـ XCHG')),
        fig('ac-10-emu', 'Run the lab programs', 'شغّل برامج اللاب'),
        page(html`${mq('q-xchg', /What are AX and BX after/)}
          <${Grow} />
          <${Talk} who="cpu">${X('Be me: run it line by line, one register at a time.', 'اعمل إنك أنا: نفذ سطر سطر، و register ورا register.')}</${Talk}>`),

        page(html`
          <${H1}>${t('MUL and DIV need DX', 'الـ MUL والـ DIV محتاجين DX')}</${H1}>
          <${Two} a=${['MUL BX', t('AX × BX. The full 32-bit result is in <b>DX:AX</b>. ‡', `بيضرب ${L('AX × BX')}. والناتج الكامل 32 bits في ${L('<b>DX:AX</b>')}. ‡`)]} b=${['DIV BX', t('divides <b>DX:AX</b> by BX. Quotient in AX, remainder in DX. ‡', `بيقسم ${L('<b>DX:AX</b>')} على BX. الناتج في AX والباقي في DX. ‡`)]} />
          <${H3}>${t('2 * 5', html`الضرب <bdi dir="ltr">2 * 5</bdi>`)}</${H3}>
          <${Trace} lines=${['MOV AX,5', 'MOV BX,2', 'MUL BX']} regs=${['AX', 'BX', 'DX']} />
          <${H3}>${t('10 / 2', html`القسمة <bdi dir="ltr">10 / 2</bdi>`)}</${H3}>
          <${Trace} lines=${['MOV AX,10', 'MOV DX,0', 'MOV BX,2', 'DIV BX']} regs=${['AX', 'BX', 'DX']} />`, t('MUL and DIV', 'الـ MUL والـ DIV')),
        page(html`
          <${Box} kind="watch">${S('The slide does <b>not</b> write <code>MOV DX,0</code>. DIV BX divides DX:AX, so an old value in DX becomes part of the number. ‡', `السلايد <b>مش كاتبة</b> <code>MOV DX,0</code>. الأمر بيقسم ${L('DX:AX')} كله، فأي قيمة قديمة في DX هتدخل في الرقم. ‡`)}</${Box}>
          ${S('Our example: something left DX = 1 before 10 / 2.', `مثال من عندنا: حاجة قديمة سابت ${L('DX = 1')} قبل ${L('10 / 2')}.`)}
          <${Trace} lines=${['MOV AX,10', 'MOV DX,1', 'MOV BX,2', 'DIV BX']} regs=${['AX', 'BX', 'DX']} />
          ${S('DX:AX was 1 × 65536 + 10 = 65546, and half of that is 32773. Not 5!', `الـ ${L('DX:AX')} كان فيه ${L('1 × 65536 + 10 = 65546')} ونصهم 32773. مش 5!`)}
          <${Grow} />
          <${Talk} who="cpu">${X('You said divide. I divided. Nobody told me DX was garbage.', 'قلتلي اقسم وقسمت. محدش قالي إن الـ DX فيه زبالة.')}</${Talk}>`),

        page(html`
          <${H1}>${t('AND, OR, XOR on registers', 'الـ AND والـ OR والـ XOR على registers')}</${H1}>
          ${S('They work <b>bit by bit</b>, and the result goes to the first register.', 'بيشتغلوا <b>bit مع bit</b>، والناتج في أول register.')}
          <${Kit} draw=${k => html`<div className="hf-arch10-tb m" dir="ltr" style=${{ gridTemplateColumns: '.7fr .7fr 1.5fr .7fr .7fr' }}>${['AX', 'BX', 'Line', 'AX', 'ZF'].map((h, i) => html`<span key=${i} className="h">${h}</span>`)}${[[0, 1, 'AND'], [1, 0, 'OR'], [1, 1, 'XOR']].map(([a, b, o]) => { const s = k.run(['MOV AX,' + a, 'MOV BX,' + b, o + ' AX,BX']).pop().s; return [a, b, o + ' AX,BX', s.AX, s.ZF].map((c, j) => html`<span key=${o + j} className=${j === 2 ? 'k' : ''}>${c}</span>`); })}</div>`} />
          ${S('A result of 0 makes ZF = 1. After any of the three, CF = 0. ‡', `لو الناتج صفر الـ ZF بيبقى 1. وبعد أي واحد من التلاتة ${L('CF = 0')}. ‡`)}
          <${H2}>${t('Lab questions', 'أسئلة اللاب')}</${H2}>
          ${S('"ADD 5,6" and "SUB 11,7": we cannot use two constants directly. The first goes into a register.', `السؤالين ${L('ADD 5,6')} و ${L('SUB 11,7')}: مينفعش رقمين ثابتين على طول. الأول لازم يدخل register.`)}
          <${Trace} lines=${['MOV AX,5', 'ADD AX,6', 'MOV AX,11', 'SUB AX,7']} regs=${['AX']} />`, t('Logic instructions', 'أوامر الـ logic')),
        page(html`
          <${H1}>${t('Try this', 'جرّب دي')}</${H1}>
          ${U('(A * 35 + B) / C - D')}
          ${S('Our numbers: A = 2, B = 10, C = 4, D = 3. Write it, then check.', `بأرقام من عندنا: ${L('A = 2, B = 10, C = 4, D = 3')}. اكتبها وبعدين راجع.`)}
          <${Reveal} id="formula"><div><${Trace} lines=${['MOV AX,2', 'MOV BX,35', 'MUL BX', 'ADD AX,10', 'MOV BX,4', 'DIV BX', 'SUB AX,3']} regs=${['AX', 'BX', 'DX']} />
            <${Gap} h=${8} />${S('AX goes 2, 70, 80, 20, <b>17</b>. MUL already made DX = 0, so this DIV is safe as long as the product fits in AX. ‡', `الـ AX بيمشي كده: ${L('2, 70, 80, 20, <b>17</b>')}. والـ MUL خلى ${L('DX = 0')}، فالقسمة سليمة طول ما ناتج الضرب سايع في AX. ‡`)}</div></${Reveal}>
          <${Grow} />
          <${Hand}>${t('multiply, add, divide, subtract', 'اضرب، اجمع، اقسم، اطرح')}</${Hand}>`, t('The formula program', 'برنامج المعادلة')),
        page(html`
          <${H1}>${t('Lab 5: the half adder', 'اللاب 5: الـ half adder')}</${H1}>
          <${Def}>${X('<b>Adds two single binary digits.</b> Inputs A and B. Outputs: a bit for the <b>Sum</b> and a bit that says whether a <b>carry</b> occurred (Carry Out).', '<b>بيجمع رقمين كل واحد bit</b>. المداخل A و B. والمخارج: bit للـ <b>Sum</b> و bit بيقول حصل <b>carry</b> ولا لأ (Carry Out).')}</${Def}>
          <${Kit} draw=${k => html`<${k.TruthTable} small=${true} vars=${['A', 'B']} cols=${[{ h: 'Sum', f: "A'B + AB'" }, { h: 'Carry', f: 'AB' }]} />`} />
          ${U("S = A'B + AB' = A XOR B,  C = AB")}
          <${Ckt} id="half" vars=${['A', 'B']} k0=${3} d=${k => ({ ...k.HALF, max: 225 })} />
          ${S('XOR for Sum, AND for Carry. A and B enter both gates.', 'بوابة XOR للـ Sum و AND للـ Carry. والـ A والـ B داخلين على الاتنين.')}`, t('Lab 5: half adder', 'اللاب 5: الـ half adder')),
        page(html`
          <${H1}>${t('The full adder', 'الـ full adder')}</${H1}>
          <${Def}>${X('<b>Adds three inputs and produces two outputs.</b> A, B and an input carry, C-in. Outputs: Sum and Carry out.', '<b>بيجمع 3 مداخل وبيطلع مخرجين.</b> الـ A والـ B و carry داخل اسمه C-in. والمخارج: Sum و Carry out.')}</${Def}>
          <${Kit} draw=${k => html`<${k.TruthTable} small=${true} vars=${['A', 'B', 'Cin']} cols=${[{ h: 'Decimal', f: e => String(e.A + e.B + e.Cin) }, { h: 'Sum', f: e => (e.A + e.B + e.Cin) & 1 }, { h: 'Carry out', f: e => (e.A + e.B + e.Cin) >> 1 }]} />`} />
          ${S('The decimal result is just the <b>count of ones</b>, 0 to 3. In binary it reads <b>Carry out, Sum</b>: three ones give 11.', 'الناتج هو <b>عدد الوحايد</b>، من 0 لـ 3. ولو كتبته binary يبقى <b>الـ Carry out وبعده الـ Sum</b>: تلاتة وحايد يدوا 11.')}
          <${Grow} />
          <${Hand}>${t('count the ones, write it in binary, done', 'عد الوحايد، اكتبهم binary، خلاص')}</${Hand}>`, t('The full adder', 'الـ full adder')),
        page(html`
          <${H2}>${t('Two maps, two stories', 'خريطتين وحكايتين')}</${H2}>
          <div className="hf-arch10-two hf-in" dir="ltr">${[['Sum', [1, 2, 4, 7], []], ['Carry out', [3, 5, 6, 7], [[3, 7], [6, 7], [5, 7]]]].map(([n, f, g]) => html`<div key=${n}><b className="t">${n}</b><${Kit} draw=${k => html`<${k.KMap} side="AB" top="C" topName="Cin" cellW=${40} f=${f} groups=${g} label=${n + ' map'} />`} /></div>`)}</div>
          ${S('<b>Sum:</b> the four 1s sit on diagonal positions, none can be grouped. <b>Carry:</b> three rectangles of two.', 'الـ <b>Sum</b>: الأربع وحايد على أماكن قطرية ومفيش أي تجميع. الـ <b>Carry</b>: تلات مجموعات كل واحدة اتنين.')}
          <${TB} ltr=${true} head=${true} cols="1fr 1fr 1fr" rows=${[['B.Cin', 'A.B', 'A.Cin'], ['A changes', 'Cin changes', 'B changes']]} />
          ${U("Sum = A'B'Cin + A'BCin'", "    + ABCin + AB'Cin'", 'Carry out = B.Cin + A.B + A.Cin')}`),
        page(html`
          <${H2}>${t('Two circuits, one table', 'دايرتين وجدول واحد')}</${H2}>
          <${Two} a=${[t('The Lab 5 slide', 'سلايد اللاب 5'), t('Carry out: three 2-input AND gates into an OR. Sum: four 3-input AND gates (inverted inputs) into an OR.', 'الـ Carry out: 3 بوابات AND بمدخلين على OR. الـ Sum: 4 بوابات AND بـ 3 مداخل (فيهم مداخل مقلوبة) على OR.')]} b=${[t('The Lab 2 assignment', 'الـ assignment بتاع اللاب 2'), t('The shorter form: two XOR, two AND, one OR.', 'الشكل الأقصر: اتنين XOR واتنين AND و OR واحدة.')]} />
          ${U('S  = (A XOR B) XOR Ci', 'Co = Ci(A XOR B) + AB')}
          <${Ckt} id="full" vars=${['A', 'B', 'Ci']} k0=${7} d=${full} />
          ${S('Both give the same table, checked for all 8 rows.', 'الشكلين بيدوا نفس الجدول، متراجعين على الـ 8 صفوف كلهم.')}`),

        page(html`
          <${H1}>${t('Lab 7: light a number', 'اللاب 7: نوّر رقم')}</${H1}>
          <${Def}>${X('A seven-segment display <b>consists of seven long, thin LEDs arranged in the pattern of an eight</b>.', 'الـ seven-segment display <b>عبارة عن 7 LEDs طويلة ورفيعة مترتبة على شكل رقم 8</b>.')}</${Def}>
          <div className="hf-arch10-two hf-in"><div dir="ltr"><${Kit} draw=${k => html`<${k.Seven} on="0000000" w=${104} />`} /></div><div><p>${X('<b>a</b> top<br><b>b</b> top right<br><b>c</b> bottom right<br><b>d</b> bottom<br><b>e</b> bottom left<br><b>f</b> top left<br><b>g</b> middle', 'الـ <b>a</b> فوق<br>الـ <b>b</b> يمين فوق<br>الـ <b>c</b> يمين تحت<br>الـ <b>d</b> تحت<br>الـ <b>e</b> شمال تحت<br>الـ <b>f</b> شمال فوق<br>الـ <b>g</b> في النص')}</p></div></div>
          ${S('It is the most common way to display time on a clock radio, and one of the easiest ways to get a numeric output from a digital circuit.', 'أشهر طريقة لعرض الوقت في الـ clock radio، ومن أسهل الطرق إننا نطلع رقم من دايرة digital.')}
          <${Grow} />
          <${Hand}>${t('clockwise from the top: a to f, then g', 'مع عقارب الساعة من فوق: من a لـ f وبعدين g')}</${Hand}>`, t('Lab 7: seven-segment', 'اللاب 7: الـ seven-segment')),
        page(html`
          <${H2}>${t('Seven outputs, seven circuits', 'سبع مخارج، سبع دواير')}</${H2}>
          <${TB} cols="auto 1fr" rows=${A ? [['Input', 'الـ nibble الواحد: A و B و C و D (4 bits، والـ A على الشمال)'], ['Inside', 'سبع دواير منطقية، واحدة لكل مخرج'], ['Output', 'خط لكل segment، من a لـ g']] : [['Input', 'one binary nibble A, B, C, D (4 bits, A is the left bit)'], ['Inside', 'seven digital logic circuits, one for each output'], ['Output', 'one line for each segment, a to g']]} />
          ${S('You must know which segments to turn on and which to leave off:', 'لازم تعرف تنوّر إيه وتسيب إيه مطفي:')}
          <${Kit} draw=${k => html`<div style=${{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '6px' }}>${[1, 2, 11, 13].map(d => html`<div key=${d}><${k.Seven} on=${k.SEG[d]} names=${false} w=${66} /><p className="hf-arch10-big" style=${{ fontSize: '14px' }}>${k.HEX[d]}</p></div>`)}</div>`} />
          ${U('1 = b, c', '2 = a, b, d, e, g')}
          ${S('B and D are drawn as small b and d. Otherwise B would look like 8, and D like 0. ‡', 'الـ B والـ D بيترسموا small. لو كبار، الـ B هيبقى شبه 8 والـ D شبه 0. ‡')}`),
        fig('ac-10-seven', 'All sixteen digits', 'الـ 16 رقم كلهم'),
        page(html`
          <${H1}>${t('Build segment e', 'ابني الـ segment e')}</${H1}>
          <${Kit} draw=${k => html`<${k.KMap} side="AB" top="CD" f=${k.segOnes('e')} groups=${k.TERMS.e.map(k.cellsOf)} max=${236} label="Karnaugh map of segment e" />`} />
          <${TB} cols="1fr auto" rows=${A ? [['المجموعة 1: الأربع أركان', L("B'.D'")], ['المجموعة 2: الصف 11', L('A.B')], ['المجموعة 3: الصفوف 11 و 10 مع الأعمدة 11 و 10', L('A.C')], ['المجموعة 4: العمود 10', L("C.D'")]] : [['Rectangle 1: four corners', "B'.D'"], ['Rectangle 2: row 11', 'A.B'], ['Rectangle 3: rows 11 and 10, columns 11 and 10', 'A.C'], ['Rectangle 4: column 10', "C.D'"]]} />
          ${U("e = <b>B'D' + AB + AC + CD'</b>")}
          ${S('<b>Circuit:</b> four 2-input AND gates (bubbles on the inverted inputs) into one 4-input OR gate.', 'الـ <b>circuit</b>: 4 بوابات AND بمدخلين (والمداخل المقلوبة عليها bubble) على OR واحدة بـ 4 مداخل.')}`, t('Segment e', 'الـ segment e')),
        fig('ac-10-segmap', 'Then do c, f and g', 'وبعدها c و f و g'),
        page(html`
          <${H2}>${t('Assignment: c, f and g ‡', 'الـ assignment: الـ c والـ f والـ g ‡')}</${H2}>
          ${S('Same steps: take the column, fill the map, group.', 'نفس الخطوات: خد العمود، املا الـ map، واعمل المجموعات.')}
          ${U("c = A'B + AB' + A'D", "    + C'D + A'C'")}
          ${S("0 only for 2, C, E, F. Other groupings of the same length are also right, for example B'C' in place of A'C'.", `بصفر مع ${L('2, C, E, F')} بس. وفيه تجميعات تانية بنفس الطول صح، مثلًا ${L("B'C'")} بدل ${L("A'C'")}.`)}
          ${U("f = C'D' + BD' + AB'", "    + AC + A'BC'")}
          ${S('0 only for 1, 2, 3, 7, D.', `بصفر مع ${L('1, 2, 3, 7, D')} بس.`)}
          ${U("g = B'C + CD' + AB'", "    + AD + A'BC'")}
          ${S('0 only for 0, 1, 7, C. All three were checked against the 16 rows.', `بصفر مع ${L('0, 1, 7, C')} بس. والتلاتة متراجعين على الـ 16 صف.`)}
          <${Grow} />
          <${Hand}>${t('one AND per term, one OR at the end', 'لكل حد AND، وفي الآخر OR')}</${Hand}>`, t('Segments c, f, g', 'الـ segments c و f و g')),

        page(html`
          <${Bullets} items=${A ? [
            'نوع الـ instruction: الـ bits من 14 لـ 12 الأول، وبعدين الـ bit رقم 15.', 'الدورة: fetch وبعدها decode وبعدها execute وبعدها store.', 'الـ MISD: أوامر مختلفة على نفس الـ dataset.', 'الـ distributed: عطل جزء مش بيوقع السيستم، والتوسع أسهل.', 'الـ signed magnitude: المدى، وبعدين القيمة، وبعدين الإشارة.', 'الناتج بيروح لأول operand.', `الـ MUL ناتجه في ${L('DX:AX')}. وصفّر الـ DX قبل الـ DIV. ‡`, 'الـ half adder: بوابة XOR وبوابة AND. والـ full adder بيعد الوحايد.', `الـ segment e: ${L("B'D' + AB + AC + CD'")}`] : [
            'Instruction type: bits 14-12 first, then bit 15.', 'Cycle: fetch, decode, execute, store.', 'MISD: different instructions, same dataset.', 'Distributed memory: one failure does not stop the system, and it grows easily.', 'Signed magnitude: range, magnitude, sign.', 'The result goes to the first operand.', 'MUL answers in DX:AX. Clear DX before DIV. ‡', 'Half adder: XOR and AND. Full adder: count the ones.', "Segment e = B'D' + AB + AC + CD'."]} />`, t('Bullet points', 'الخلاصة')),
        page(html`
          <div className="hf-end">
            <${H1}>${t('HALT', 'اللاب خلص')}</${H1}>
            <${P}>${t('You fetched, decoded and executed a whole chapter. Now store the result.', 'عملت fetch و decode و execute لفصل كامل. فاضل الـ store.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [10], t: Date.now() } }}>${t('Take the Lecture 10 quiz', 'حل كويز المحاضرة 10')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 10, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 10, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
