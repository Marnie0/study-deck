// Head First chapter for Introduction to Computer Science Lecture 2 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Hardware, CPU, Memory and Storage Units: components, the five units, input and output devices, the CPU and its parts, the system unit and its buses, the machine cycle, RAM and ROM,
// hard disk, optical disk and flash, system and application software, storage units, CPU speed, data representation and the future trends.
// Every fact comes from the lecture's notes (‡ = not on the slides, or a corrected slide); analogies and scenarios marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.ics = H.chapters.ics || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-ics2')) {
    const s = document.createElement('style'); s.id = 'hf-css-ics2';
    s.textContent = `
.hfb .hf-ics2-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-ics2-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; }
.hfb .hf-ics2-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-ics2-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-ics2-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-ics2-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-ics2-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); }
.hfb .hf-ics2-two > div.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 30%, transparent); }
.hfb .hf-ics2-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--ink); }
.hfb .hf-ics2-two p{ margin:0; font-size:13.5px; line-height:1.32; color:var(--ink); } .hf-ar .hf-ics2-two p{ line-height:1.52; }
.hfb .hf-ics2-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; counter-reset:i2; }
.hfb .hf-ics2-tight .hf-ics2-ol{ grid-template-columns:auto auto; gap:3px 10px; } .hfb .hf-ics2-tight li:nth-child(4){ grid-column:1 / -1; }
.hfb .hf-ics2-ol li{ position:relative; padding-left:26px; font-size:14px; line-height:1.34; color:var(--ink); counter-increment:i2; }
.hfb .hf-ics2-ol li::before{ content:counter(i2); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12.5px/19px var(--body); text-align:center; }
.hf-ar .hf-ics2-ol li{ padding-left:0; padding-right:26px; line-height:1.55; } .hf-ar .hf-ics2-ol li::before{ left:auto; right:0; top:2px; }
.hfb .hf-ics2-pills{ display:flex; flex-wrap:wrap; gap:4px; margin:0 0 9px; direction:ltr; }
.hfb .hf-ics2-pills button{ width:29px; height:29px; padding:0; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); font:800 13.5px/1 var(--body); cursor:pointer; }
.hfb .hf-ics2-pills button.ok{ border-color:var(--ok); color:var(--ok); } .hfb .hf-ics2-pills button.no{ border-color:var(--hf-red); color:var(--hf-red); }
.hfb .hf-ics2-pills button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-ics2-svg{ display:block; width:100%; height:auto; direction:ltr; } .hfb .hf-ics2-svg text{ fill:var(--ink); font:700 14.5px var(--body); text-anchor:middle; }
.hfb .hf-ics2-svg rect{ fill:var(--paper); stroke:var(--hf-line); stroke-width:1.6; } .hfb .hf-ics2-svg rect.k{ stroke:var(--hf-k); fill:color-mix(in srgb, var(--hf-k) 14%, var(--paper)); }
.hfb .hf-ics2-svg path{ fill:none; stroke:var(--hf-line); stroke-width:1.8; } .hfb .hf-ics2-svg path.r{ stroke:var(--hf-red); } .hfb .hf-ics2-svg text.r{ fill:var(--hf-red); }
.hfb .hf-ics2-ord{ display:grid; gap:5px; }
.hfb .hf-ics2-ord button.s{ display:grid; grid-template-columns:24px 1fr; gap:7px; align-items:start; text-align:start; font:500 13.5px/1.3 var(--body); padding:6px 8px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hf-ar .hf-ics2-ord button.s{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-ics2-ord button.s b{ width:22px; height:22px; border-radius:50%; border:1.5px solid var(--hf-line); font:800 12.5px/20px var(--body); text-align:center; }
.hfb .hf-ics2-ord button.s.ok{ border-color:var(--ok); } .hfb .hf-ics2-ord button.s.no{ border-color:var(--hf-red); }
.hfb .hf-ics2-ram{ display:grid; grid-template-columns:repeat(9, 1fr); gap:3px; direction:ltr; }
.hfb .hf-ics2-ram > *{ height:27px; border-radius:4px; display:grid; place-items:center; font:700 13.5px/1 var(--mono); padding:0; min-width:0; }
.hfb .hf-ics2-ram button{ border:1.5px solid var(--hf-k); color:var(--hf-k); background:var(--paper); cursor:pointer; } .hfb .hf-ics2-ram button[aria-pressed="true"]{ background:var(--hf-k); color:var(--paper); }
.hfb .hf-ics2-ram span{ border:1px solid var(--hf-grey2); color:var(--graphite); background:var(--paper); } .hfb .hf-ics2-ram span.l{ background:color-mix(in srgb, var(--hf-k) 18%, var(--paper)); color:var(--ink); } .hfb .hf-ics2-ram span.x{ background:var(--hf-red); color:var(--paper); }
.hfb .hf-ics2-lad{ display:grid; gap:5px; direction:ltr; margin:0 auto; width:100%; }
.hfb .hf-ics2-lad div{ margin:0 auto; border-radius:6px; padding:7px 4px; text-align:center; font:800 14px/1.1 var(--body); color:var(--ink); border:1.6px solid var(--hf-k); background:color-mix(in srgb, var(--hf-k) var(--m), var(--paper)); }
`;
    document.head.appendChild(s);
  }

  // the doctors' questions of one topic: one at a time, with numbered buttons
  function Pill({ id, item, j, cur, go }) {
    const [p] = H.K.useSlot(id + '-' + item.k, null), ar = useAr();
    return html`<button className=${p == null ? '' : p === item.q.a ? 'ok' : 'no'} aria-pressed=${String(cur)} aria-label=${(ar ? 'سؤال ' : 'Question ') + (j + 1)} onClick=${() => go(j)}>${j + 1}</button>`;
  }
  function Deck({ id, items }) {
    const K = H.K, ar = useAr(), [i, setI] = K.useSlot(id + ':i', 0), it = items[Math.min(i, items.length - 1)];
    if (!it) return null;
    return html`<div className="hf-ics2-deck"><div className="hf-ics2-pills">${items.map((x, j) => html`<${Pill} key=${x.k} id=${id} item=${x} j=${j} cur=${j === i} go=${setI} />`)}</div>
      <${K.MCQ} key=${it.k} id=${id + '-' + it.k} q=${it.q} why=${it.why} />
      ${i < items.length - 1 && html`<div className="hf-row" style=${{ marginTop: '8px' }}><button className="hf-btn" onClick=${() => setI(i + 1)}>${ar ? 'التالي' : 'Next question'}</button></div>`}</div>`;
  }

  // the five steps of the control unit, shown mixed: tap them in the right order
  const MIX = [3, 1, 4, 0, 2];
  const STEPS = ['Read the code for the next instruction to be executed.', 'Increment the program counter so it points to the next instruction.', 'Read whatever data the instruction requires from cells in memory.', 'Provide the necessary data to an ALU or register.', 'If the instruction requires an ALU or specialized hardware to complete, instruct the hardware to perform the requested operation.'];
  const STEPSA = ['يقرا كود التعليمة الجاية.', 'يزود الـ program counter عشان يشاور على التعليمة اللي بعدها.', 'يقرا البيانات اللي التعليمة محتاجاها من خلايا الـ memory.', 'يدّي البيانات دي للـ ALU أو لـ register.', 'لو التعليمة محتاجة ALU أو hardware متخصص، يأمره ينفذ العملية المطلوبة.'];
  function Order({ id }) {
    const K = H.K, ar = useAr(), [seq, setSeq] = K.useSlot(id, []), [chk, setChk] = K.useSlot(id + ':c', false), txt = ar ? STEPSA : STEPS;
    const tap = k => { setChk(false); setSeq(seq.includes(k) ? seq.filter(x => x !== k) : seq.concat(k)); };
    const good = seq.filter((k, j) => k === j).length, list = chk && good === 5 ? [0, 1, 2, 3, 4] : MIX;
    return html`<div className="hf-ics2-ord hf-in">${list.map(k => { const at = seq.indexOf(k); return html`<button key=${k} className=${'s' + (chk && at >= 0 ? (at === k ? ' ok' : ' no') : '')} onClick=${() => tap(k)}><b>${at < 0 ? '' : at + 1}</b><span>${txt[k]}</span></button>`; })}
      <div className="hf-row"><button className="hf-btn solid" disabled=${!seq.length} onClick=${() => setChk(true)}>${ar ? 'صحّح الترتيب' : 'Check the order'}</button><button className="hf-btn" onClick=${() => { setSeq([0, 1, 2, 3, 4]); setChk(true); }}>${ar ? 'ورّيني' : 'Show me'}</button>${chk && html`<span className="hf-score"><bdi>${good} / 5</bdi></span>`}</div></div>`;
  }

  // random access: choose a row and a column, the cell is reached directly (our own small memory)
  const MEM = ['01101001', '11010010', '00111100', '10010110', '01011010', '11100001', '00010111', '10101100'];
  function RamGrid({ id }) {
    const K = H.K, ar = useAr(), [p, setP] = K.useSlot(id, [4, 2]), [r, c] = p, cells = [html`<i key="z"></i>`];
    for (let j = 0; j < 8; j++) cells.push(html`<button key=${'c' + j} aria-pressed=${String(c === j)} aria-label=${(ar ? 'عمود ' : 'Column ') + j} onClick=${() => setP([r, j])}>${j}</button>`);
    MEM.forEach((row, i) => { cells.push(html`<button key=${'r' + i} aria-pressed=${String(r === i)} aria-label=${(ar ? 'صف ' : 'Row ') + i} onClick=${() => setP([i, c])}>${i}</button>`); [...row].forEach((b, j) => cells.push(html`<span key=${i + '-' + j} className=${i === r && j === c ? 'x' : i === r || j === c ? 'l' : ''}>${b}</span>`)); });
    return html`<div className="hf-in"><div className="hf-ics2-ram">${cells}</div><p className="hf-hand" style=${{ textAlign: 'center', marginTop: '8px' }}>${ar ? `صف ${r} مع عمود ${c}: الـ bit هو ${MEM[r][c]}` : `Row ${r} + column ${c}: the bit is ${MEM[r][c]}`}</p></div>`;
  }

  H.chapters.ics[2] = {
    title: 'What Is Inside the Box?', kicker: 'Chapter 2', run: 'hardware, cpu, memory and storage units',
    ar: { title: 'إيه اللي جوه الصندوق؟', kicker: 'الفصل 2', run: 'الـ hardware والـ CPU والـ memory والوحدات' },
    pages(K, kit) {
      const { H1, H2, P, UL, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Grow, Gap, Fig, Sort, Match, Reveal, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 2), arL = (window.AR && window.AR.ics && window.AR.ics.lectures && window.AR.ics.lectures[2]) || {}, arQ = arL.quiz || [], arE = arL.extra || [];
      // the doctors' questions, found by a unique piece of "question [source]"
      const strip = s => String(s).replace(/<[^>]+>/g, ''), keys = lec.quiz.map(x => strip(x.q) + ' [' + (x.src || '') + ']');
      const QI = list => list.filter(i => lec.quiz[i]).map(i => ({ k: keys[i].replace(/[^a-z0-9]/gi, '').slice(0, 60) + keys[i].length, q: lec.quiz[i], why: arQ[i] }));
      const Q = list => QI(list.map(s => keys.findIndex(k => k.includes(s))));
      const EX = list => list.map(s => (lec.extra || []).findIndex(x => strip(x.q).includes(s))).filter(i => i >= 0).map(i => ({ k: 'x' + strip(lec.extra[i].q).replace(/[^a-z0-9]/gi, '').slice(0, 40), q: lec.extra[i], why: arE[i] }));
      const page = (el, sec) => ({ el, sec });
      const OL = ({ items }) => html`<ol className="hf-ics2-ol hf-in">${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
      const TB = ({ cols, rows, head, plain }) => html`<div className="hf-ics2-tb hf-in" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 && !plain ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-ics2-two hf-in"><div className="k"><b className="t">${T(a[0])}</b><p>${T(a[1])}</p></div><div><b className="t">${T(b[0])}</b><p>${T(b[1])}</p></div></div>`;
      const S = (en, ar) => html`<p className="hf-p small">${X(en, ar)}</p>`;
      const Exam = (id, items, en, ar, after) => html`<${H2}>${t(en, ar)}</${H2}><${Box} kind="exam"><${Deck} id=${id} items=${items} /></${Box}>${after || null}`;
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('You open Word, type half a page, and the electricity goes off. When it comes back, Word is still there but your half page is gone. <b>Why one and not the other?</b>', 'فتحت Word وكتبت نص صفحة، والكهربا قطعت. لما رجعت، برنامج Word لسه موجود بس النص صفحة ضاعت. <b>ليه ده فضل وده ضاع؟</b>')}</${Box}>
          <${P} small=${true}>${X('By the end of this chapter you can answer in two words, and you will know every part of the box on your desk.', 'في آخر الفصل هتجاوب بكلمتين، وهتبقى عارف كل جزء في الصندوق اللي على مكتبك.')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.exam}</span><span>${X("<b>Past exams:</b> all the doctors' questions, topic by topic. Tap the numbers.", '<b>الامتحانات:</b> كل أسئلة الدكاترة موضوع موضوع. اضغط على الأرقام.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${t('This mark means: true, but not on the slides, or a slide we corrected.', 'العلامة دي معناها معلومة صح بس مش في السلايدز، أو سلايد صلّحناها.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('Tap the page edges, swipe, or use the arrow keys.', 'اضغط على طرف الصفحة، أو اسحب، أو استخدم الأسهم.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">2</span><span className="t">${A ? html`الفصل التاني<br/>الـ hardware` : html`Chapter two<br/>Hardware`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('What Is Inside the Box?', 'إيه اللي جوه الصندوق؟')}</${H1}></div>
          <${Talk} who="dev">${X('I bought a CPU yesterday. It has a monitor, a keyboard and a mouse.', 'أنا اشتريت CPU امبارح، ومعاه شاشة وكيبورد وماوس.')}</${Talk}>
          <${Talk} who="cpu" flip=${true}>${X('That box is the <b>system unit</b>. I am the small processor <b>inside</b> it!', 'الصندوق ده اسمه <b>system unit</b>. أنا الـ processor الصغير اللي <b>جواه</b>!')}</${Talk}>
          <${P}>${X('In this chapter: hardware and software, the <b>five units</b>, the CPU and its <b>machine cycle</b>, RAM, ROM and disks, and how to count in <b>bytes</b> and <b>Hertz</b>.', 'في الفصل ده: الـ hardware والـ software، و <b>الوحدات الخمسة</b>، والـ CPU والـ <b>machine cycle</b>، والـ RAM والـ ROM والـ disks، وإزاي نحسب بالـ <b>bytes</b> والـ <b>Hertz</b>.')}</${P}>`, t('Hardware and software', 'الـ hardware والـ software')),

        page(html`
          <${H1}>${t('Two components', 'مكوّنين اتنين')}</${H1}>
          <${Def}>${X('<b>Hardware</b>: the collection of <b>physical elements</b> ("tangible objects") that constitutes a computer system: the actual machinery, wires, transistors and circuits.', 'الـ <b>Hardware</b> هو مجموعة <b>العناصر المادية</b> اللي بتكوّن الكمبيوتر: الأجهزة والأسلاك والـ transistors والدواير.<span class="ltr">"physical elements (tangible objects)"</span>')}</${Def}>
          <${Def}>${X('<b>Software</b>: computer <b>programs</b>, that is <b>instructions and data</b>.', 'الـ <b>Software</b> هو <b>البرامج</b>، يعني <b>تعليمات وبيانات</b>.')}</${Def}>
          <${UL} items=${A ? ['الـ <b>program</b> مجموعة تعليمات مكتوبة بتقول للكمبيوتر يعمل إيه.', 'الـ <b>programmers</b> هم المتخصصين اللي شغلتهم يكتبوا البرامج.'] : ['A <b>program</b>: a set of instructions written to tell a computer what to do.', '<b>Programmers</b>: the computer professionals whose job it is to write the programs that computers use.']} />
          <${Grow} />
          <${Hand} red=${true}>${t('You can touch hardware. You cannot touch software. ‡', 'الـ hardware بتلمسه، والـ software لأ. ‡')}</${Hand}>
          <${P} small=${true}>${X('The hardware does the work; the software tells it what to do. ‡', 'الـ hardware بيعمل الشغل، والـ software بيقوله يعمل إيه. ‡')}</${P}>`),

        page(html`<${Fig} name="ic-desk" head=${t("The lecture's figure: seven parts", 'صورة المحاضرة: سبع أجزاء')} />`),

        page(html`
          <${H2}>${t('Two or five? Read the question', 'اتنين ولا خمسة؟ اقرا السؤال')}</${H2}>
          <${P} small=${true}>${X('"<b>Computer components</b>" = 2: hardware, software. "<b>Basic components of a computer system</b>" (LAB 1) = 5:', 'لو السؤال عن <b>computer components</b> يبقى اتنين. ولو عن <b>basic components of a computer system</b> يبقى الخمسة بتوع LAB 1:')}</${P}>
          <${TB} cols="auto 1fr" rows=${A ? [['Hardware', 'بيعالج البيانات بتنفيذ التعليمات، وبيوفر الـ input والـ output'], ['Software', 'التعليمات اللي السيستم بينفذها'], ['Data', 'التمثيل الأساسي للحقايق والملاحظات'], ['Communications', 'مشاركة البيانات والمعالجة بين أنظمة مختلفة'], ['People ware', 'الـ software engineers والمبرمجين والمستخدمين والـ system analysts وغيرهم']] : [['Hardware', 'processes data by executing instructions, provides input and output'], ['Software', 'instructions executed by the system'], ['Data', 'fundamental representation of facts and observations'], ['Communications', 'sharing data and processing among different systems'], ['People ware', 'software engineers, programmers, users, computer professionals, system analysts, etc.']]} />
          <${Grow} />
          <${Box} kind="exam" title=${t('Written, Final 2023/24', 'مقالي، فاينل 2023/24')}>${S('"What are Computer Components and Compare between them?"', 'السؤال: ما هي مكونات الكمبيوتر، وقارن بينهم.')}
            <${Reveal} id="w-comp">${S('Two: hardware and software. Compare <b>meaning</b>, <b>touch</b> ‡, <b>examples</b> (keyboard / Windows), <b>types</b> (five units / system, application), <b>role</b> ‡.', 'اتنين: hardware و software. قارن في <b>المعنى</b>، و <b>اللمس</b> ‡، و <b>الأمثلة</b>، و <b>الأنواع</b> (الوحدات الخمسة قصاد system و application)، و <b>الدور</b> ‡.')}</${Reveal}></${Box}>`),

        page(html`
          <${H2}>${t("The lab's tree", 'شجرة الـ lab')}</${H2}>
          <svg className="hf-ics2-svg hf-in" viewBox="0 0 328 268" role="img" aria-label="Computer system: hardware, software, data or information, communication, people">
            <rect className="k" x="4" y="4" width="146" height="30" rx="7" /><text x="77" y="24">Computer system</text>
            <path d="M16 34V250M16 62H30M16 156H30M16 190H30M16 220H30M16 250H30" />
            <rect x="30" y="47" width="104" height="30" rx="7" /><text x="82" y="67">Hardware</text>
            <path d="M134 62H168M168 16V112M168 16H186M168 40H186M168 64H186M168 88H186M168 112H186" />
            ${['Input', 'Output', 'Processing', 'Storage', 'Communication'].map((n, j) => html`<g key=${n}><rect className="k" x="186" y=${5 + j * 24} width="138" height="22" rx="5" /><text x="255" y=${21 + j * 24}>${n}</text></g>`)}
            <rect x="30" y="141" width="104" height="30" rx="7" /><text x="82" y="161">Software</text>
            <path d="M134 156H168M168 144V170M168 144H186M168 170H186" />
            ${['System', 'Application'].map((n, j) => html`<g key=${n}><rect className="k" x="186" y=${133 + j * 26} width="138" height="22" rx="5" /><text x="255" y=${149 + j * 26}>${n}</text></g>`)}
            ${['Data / information', 'Communication', 'People'].map((n, j) => html`<g key=${n}><rect x="30" y=${178 + j * 30} width="146" height="25" rx="7" /><text x="103" y=${195 + j * 30}>${n}</text></g>`)}
          </svg>
          <${Grow} />
          <${Talk} who="mgr">${X('Why are people in the list of a <b>computer</b> system?', 'هو ليه الناس محسوبين جوه الـ <b>computer system</b>؟')}</${Talk}>
          <${Talk} who="cust" flip=${true}>${X('Someone writes the programs, and someone uses them. The lab calls us <b>people ware</b>.', 'فيه حد بيكتب البرامج وحد بيستخدمها. الـ lab مسمّينا <b>people ware</b>.')}</${Talk}>`),

        page(Exam('dA', Q(['The physical parts of a computer are collectively known as softw', 'Software includes all the physical', 'The physical parts of a computer are ter', 'The physical parts of a computer are collectively known as hardw', '.......... is the collection of ph', 'One of the following NOT hardware ', 'A set of instructions written to t']), 'Hardware or software?', 'ده hardware ولا software؟')),

        page(html`
          <${H1}>${t('The five units', 'الوحدات الخمسة')}</${H1}>
          <${P} small=${true}>${X('Midterm 2023/24: "What is Hardware Component, write a sentence about each component?" The answer is these five, <b>not a list of devices</b>.', 'سؤال ميدترم <bdi dir="ltr">2023/24</bdi>: اكتب جملة عن كل hardware component. الإجابة الخمسة دول، <b>مش قايمة أجهزة</b>.')}</${P}>
          <${OL} items=${A ? ['وحدة الـ <b>Input</b>: بتدّي الكمبيوتر بيانات وإشارات تحكم (الـ keyboard والـ mouse).', 'وحدة الـ <b>Central processing</b> أو الـ CPU: مسؤولة عن كل الوظايف والعمليات (الـ ALU والـ CU والـ registers).', 'وحدة الـ <b>Primary memory</b>: الـ RAM مؤقتة والـ ROM دايمة.', 'وحدة الـ <b>Secondary storage</b>: بتخزن البيانات والبرامج بشكل دايم (hard disk و optical disk و flash).', 'وحدة الـ <b>Output</b>: بتحوّل النتايج لشكل الإنسان يقراه (الـ monitor والـ printer).'] : ['<b>Input unit</b>: gives data and control signals to the computer (keyboard, mouse).', '<b>Central processing unit</b>: responsible for all functions and processes (ALU, control unit, registers).', '<b>Primary memory unit</b>: RAM, which is temporary, and ROM, which is permanent.', '<b>Secondary storage unit</b>: stores data and programs permanently (hard disk, optical disk, flash memory).', '<b>Output unit</b>: converts the results into human-readable form (monitor, printer).']} />
          <${Grow} />
          <${Hand}>${t('Our trick: In, Process, Remember, Keep, Out.', 'حيلة من عندنا: دخّل، عالج، افتكر، خزّن، طلّع.')}</${Hand}>`, t('The five units', 'الوحدات الخمسة')),

        page(html`<${Fig} name="ic-units" head=${t("The lecture's block diagram", 'الـ block diagram بتاعة المحاضرة')} />`),

        page(html`
          <${H2}>${t('The lab draws it simpler', 'الـ lab راسمها أبسط')}</${H2}>
          <svg className="hf-ics2-svg hf-in" viewBox="0 0 328 142" role="img" aria-label="Input, process, output, with storage and a feedback arrow">
            <rect x="4" y="44" width="78" height="34" rx="7" /><text x="43" y="66">Input</text><rect className="k" x="122" y="44" width="84" height="34" rx="7" /><text x="164" y="66">Process</text><rect x="246" y="44" width="78" height="34" rx="7" /><text x="285" y="66">Output</text><rect x="122" y="104" width="84" height="34" rx="7" /><text x="164" y="126">Storage</text>
            <path d="M82 61H120M114 55l6 6-6 6M206 61H244M238 55l6 6-6 6M164 79V103M159 85l5-6 5 6M159 97l5 6 5-6" /><path className="r" d="M285 43V20H43V42M37 36l6 7 6-7" /><text className="r" x="164" y="14">feedback</text></svg>
          <${P} small=${true}>${X('Its <b>main hardware components</b> (the older version adds the fifth):', '<b>أجزاء الـ hardware الأساسية</b> (الخامس من النسخة الأقدم):')}</${P}>
          <div className="hf-ics2-tight"><${OL} items=${A ? ['أجهزة input/output', 'أجهزة تخزين', 'الـ CPU', 'الـ memory: تخزين قصير المدى لحسابات الـ CPU', 'أجهزة اتصال'] : ['input/output devices', 'storage devices', 'CPU', 'memory: <i>short-term storage for CPU calculations</i>', 'communication devices']} /></div>
          <${Grow} />
          <${P} small=${true}>${X('<b>A typical PC</b> in the lab figure has 16 parts:', '<b>الـ PC النموذجي</b> في رسمة الـ lab فيه 16 جزء:')}</${P}>
          <p className="hf-p small" dir="ltr" style=${{ textAlign: 'left' }}>scanner, CPU (microprocessor), memory (RAM), expansion cards (graphics cards, etc.), power supply, optical disc drive, storage (hard disk or SSD), motherboard, speakers, monitor, system software, application software, keyboard, mouse, external hard disk, printer</p>`),

        page(html`
          <${H2}>${t('Input: from you to it', 'الإدخال: منك ليه')}</${H2}>
          <${Def}>${X('<b>Input device</b>: any <b>peripheral</b> (piece of computer hardware equipment) used to <b>provide data and control signals</b> to an information processing system such as a computer.', 'الـ <b>Input device</b> أي <b>peripheral</b> (قطعة hardware) بندخّل بيها <b>بيانات وإشارات تحكم</b> لنظام معالجة معلومات زي الكمبيوتر.')}</${Def}>
          <${P} small=${true}>${X('It <b>translates</b> data from a form that <b>humans understand</b> to one that the <b>computer can work with</b>. Most common: <b>keyboard</b> and <b>mouse</b>.', 'وبتترجم البيانات من شكل <b>الإنسان بيفهمه</b> لشكل <b>الكمبيوتر يشتغل بيه</b>. وأشهرهم الـ <b>keyboard</b> والـ <b>mouse</b>.')}</${P}>
          <${TB} cols="auto 1fr" rows=${[[t('Keys', 'أزرار'), 'Keyboard, numeric keypad, MIDI keyboard'], [t('Pointing', 'تأشير'), 'Mouse, touchpads, trackballs, joystick, gamepad, remote control'], [t('Touch, pen', 'لمس وقلم'), 'Touch screen, graphics tablets, pen input, light pens, electronic whiteboard'], [t('Sound', 'صوت'), 'Microphone'], [t('Picture', 'صورة'), 'Scanner, webcam, cameras, digital camera, video capture hardware'], [t('Codes', 'أكواد'), 'Barcode reader']].map(r => [r[0], '<bdi dir="ltr">' + r[1] + '</bdi>'])} />
          <${Grow} />
          <${Hand}>${t('Most used: QWERTY, generally 104 keys.', 'الأشهر QWERTY، وعادة 104 زرار.')}</${Hand}>`, t('Input and output', 'الإدخال والإخراج')),

        page(html`
          <${H2}>${t('Talking to the computer', 'لما تكلّم الكمبيوتر')}</${H2}>
          <${TB} cols="1fr 1.35fr" rows=${A ? [['Speech recognition ‡', 'كلامك بيتحول <b>لأوامر أو نص</b>، يعني تملّي بدل ما تكتب'], ['OCR ‡', 'صفحة معمولها scan بتتحول <b>لنص</b>'], ['Speech synthesis ‡', 'العكس: <b>الكمبيوتر هو اللي بيتكلم</b>، يبقى output'], ['UPC ‡', 'نوع <b>الباركود</b> المطبوع على منتجات المحلات (Universal Product Code)']] : [['Speech recognition ‡', 'your spoken words become <b>commands or text</b>: you dictate instead of typing'], ['OCR ‡', 'a scanned page becomes <b>text</b> (optical character recognition)'], ['Speech synthesis ‡', 'the opposite: <b>the computer speaks</b>, so it is output'], ['UPC ‡', 'Universal Product Code: the type of <b>barcode</b> printed on shop products']]} />
          <${Grow} />
          <${H2}>${t('Output: from it to you', 'الإخراج: منه ليك')}</${H2}>
          <${Def}>${X('<b>Output device</b>: any piece of computer hardware equipment used to <b>communicate the results of data processing</b> carried out by an information processing system.', 'الـ <b>Output device</b> أي قطعة hardware <b>بتوصّل نتايج معالجة البيانات</b> اللي عملها نظام زي الكمبيوتر.')}</${Def}>
          <${P} small=${true}>${X('It converts the <b>electronically generated information into human-readable form</b>.', 'بيحوّل <b>المعلومات الإلكترونية لشكل الإنسان يقدر يقراه</b>.')}</${P}>`),

        page(html`
          <${H2}>${t('The output family', 'عيلة الـ output')}</${H2}>
          <p className="hf-p small" dir="ltr" style=${{ textAlign: 'left' }}>Monitor, printers (all types), plotters, projector, LCD projection panels, Computer Output Microfilm (COM), speaker(s)</p>
          <${Two} a=${['1. Monitor', t('<b>LCD</b> (liquid crystal display): the most familiar these days.<br><b>CRT</b> (cathode ray tube): the other type shown.', 'الـ <b>LCD</b> (liquid crystal display) الأشهر دلوقتي.<br>والـ <b>CRT</b> (cathode ray tube) الشاشة التخينة القديمة.')]} b=${['2. Printer', t('Transfers data <b>onto paper</b>.<br>Laser, ink jet, dot matrix.', 'بتنقل البيانات <b>للورق</b>.<br>أنواعها laser و ink jet و dot matrix.')]} />
          <${P} small=${true}>${X('The slide figure also shows a <b>TFT</b> monitor, plotters and multimedia projectors.', 'وصورة السلايد فيها كمان شاشة <b>TFT</b> و plotters و multimedia projectors.')}</${P}>
          <${Grow} />
          <${Box} kind="watch">${S('A <b>laser</b> printer normally gives a <b>better image</b> than an ink-jet and prints faster. ‡ And the <b>monitor</b> is output, never an input device. The exams wrote both the wrong way.', 'طابعة الـ <b>laser</b> في العادي <b>جودتها أحسن</b> من الـ ink-jet وأسرع. ‡ والـ <b>monitor</b> إخراج مش إدخال. الامتحانات كتبت الاتنين غلط.')}</${Box}>`),

        page(html`
          <${Box} kind="pencil" title=${t('In or out?', 'داخل ولا خارج؟')}>${S('I = input, O = output. All of them are in the lecture.', 'الحروف: I يعني input، و O يعني output. وكلهم من المحاضرة.')}</${Box}>
          <${Sort} id="io" bins=${[['I', 'Input'], ['O', 'Output']]} items=${[['Microphone', 0], ['Speakers', 1], ['Plotter', 1], ['Scanner', 0], ['Barcode reader', 0], ['Projector', 1], ['Light pen', 0], ['Dot matrix printer', 1]]} />
          <${Grow} />
          <${Hand}>${t('Ask: does the data go INTO the computer or OUT of it?', 'اسأل نفسك: البيانات داخلة الكمبيوتر ولا طالعة منه؟')}</${Hand}>`),

        page(Exam('dB', Q(['Part of a computer that allows a u', 'One of the following is NOT an out', 'Examples of output devices are: [E', 'An ink-jet printer normally produc', 'The ALU The monitor is one of the ', 'Using ......... software, the user', 'UPC is a type of barcode. [Exam 20']), 'Input and output in the exams', 'الـ input والـ output في الامتحانات')),

        page(html`
          <${H1}>${t('Meet the CPU', 'اتعرّف على الـ CPU')}</${H1}>
          <${Def}>${X('<b>CPU</b> (Central Processing Unit), known as <b>microprocessor</b> or <b>processor</b>: <b>responsible for all functions and processes</b>. It <b>interprets and carries out the basic instructions that operate a computer</b>.', 'الـ <b>CPU</b> اسمه كمان <b>microprocessor</b> أو <b>processor</b>. وهو <b>المسؤول عن كل الوظايف والعمليات</b>.<span class="ltr">"interprets and carries out the basic instructions that operate a computer"</span>')}</${Def}>
          <${P} small=${true}>${X('It is called the <b>brain</b> of the computer. ‡ Three main parts in the lecture:', 'وبنسميه <b>مخ</b> الكمبيوتر. ‡ وفي المحاضرة تلات أجزاء رئيسية:')}</${P}>
          <${TB} cols="auto 1fr" rows=${A ? [['ALU', 'الـ Arithmetic Logic Unit: كل العمليات <b>الحسابية والمنطقية</b>. جمع وطرح وضرب وقسمة، و <b>مقارنة</b> أرقام أو حروف أو رموز خاصة'], ['CU', 'الـ Control Unit: <b>بيتحكم في أجزاء الكمبيوتر وينسق بينها</b>'], ['Registers', 'بتخزن <b>البيانات اللي هتتنفذ بعد كده</b>']] : [['ALU', 'Arithmetic Logic Unit: executes <b>all arithmetic and logical operations</b>. Add, subtract, multiply, divide; <b>compare</b> numbers, letters or special characters'], ['CU', 'Control Unit: <b>controls and co-ordinates computer components</b>'], ['Registers', 'store the <b>data that is to be executed next</b>, a "very fast storage area"']]} />
          <${Grow} />
          <${Hand} red=${true}>${t('The exam copies these sentences word for word.', 'الامتحان بينقل الجمل دي بالنص.')}</${Hand}>`, t('The CPU', 'الـ CPU')),

        page(html`
          <${Fireside} sub=${t("Tonight: who is the boss inside the CPU? (roles are ours, the jobs are the lecture's)", 'الليلة: مين الكبير جوه الـ CPU؟ (الحوار من عندنا، والوظايف من المحاضرة)')} />
          <${Chat} names=${A ? ['الـ ALU', 'الـ Control Unit'] : ['ALU', 'Control Unit']} lines=${A ? [
            [0, 'أنا اللي بحسب. من غيري مفيش <bdi dir="ltr">5 + 7</bdi>.'], [1, 'وأنا اللي بقولك <b>إمتى</b> تحسب و <b>إيه</b>.'],
            [0, 'وبقارن كمان! أكبر، أصغر، يساوي: دي عمليات <b>Boolean logical</b>.'], [1, 'تمام. وأنا بتحكم في تنفيذ التعليمات و <b>حركة البيانات جوه الـ CPU</b>.'],
            [0, 'يعني لو السؤال فيه حسابات أو مقارنات؟'], [1, 'يبقى إنت. ولو فيه <b>controls and co-ordinates</b> يبقى أنا.']
          ] : [
            [0, 'I do the calculating. Without me there is no 5 + 7.'], [1, 'And I tell you <b>when</b> to calculate, and <b>what</b>.'],
            [0, 'I compare too! Bigger, smaller, equal: <b>Boolean logical</b> calculations.'], [1, 'Fine. I control the processing of instructions and the <b>movement of data within the CPU</b>.'],
            [0, 'So a question with calculations or comparisons?'], [1, 'That is you. "<b>Controls and co-ordinates</b>" is me.']
          ]} />
          <${Grow} />
          <${Box} kind="watch">${S('Sheet 1: "The processing device that performs <b>calculations and comparisons</b> is the CPU" is keyed <b>False</b>: the exact part is the <b>ALU</b>. The ALU is inside the CPU, so the sentence is loose; if ALU is offered, choose it.', 'في Sheet 1 جملة إن اللي بيعمل <b>الحسابات والمقارنات</b> هو الـ CPU حلها <b>False</b>، لأن الجزء بالظبط هو الـ <b>ALU</b>. هو جوه الـ CPU فالجملة مش محكمة، بس لو الـ ALU موجود اختاره.')}</${Box}>`),

        page(html`
          <${Box} kind="pencil" title=${t('Be the control unit', 'اشتغل control unit')}>${S('These are its five steps, mixed. Tap them in the right order.', 'دي خطواته الخمسة بس متلخبطة. اضغط عليها بالترتيب الصح.')}</${Box}>
          <${Order} id="cu" />
          <${Grow} />
          <${Hand}>${t('First it reads, then it moves the program counter.', 'بيقرا الأول، وبعدها يحرّك الـ program counter.')}</${Hand}>`),

        page(html`
          <${H2}>Registers</${H2}>
          <${P} small=${true}>${X('<b>High-speed memory built into the CPU</b>, used by the CPU. A register may hold an <b>instruction</b>, a <b>storage address</b>, or any kind of <b>data</b> (such as a bit sequence or individual characters).', 'ذاكرة <b>سريعة جدًا مبنية جوه الـ CPU</b> وهو اللي بيستخدمها. والـ register ممكن يشيل <b>تعليمة</b>، أو <b>عنوان</b>، أو أي نوع <b>بيانات</b> (زي bits أو حروف).')}</${P}>
          <${H2}>${t('Which list of CPU parts?', 'أنهي قايمة لأجزاء الـ CPU؟')}</${H2}>
          <${TB} cols="auto 1fr" rows=${[[t('Lecture', 'المحاضرة'), 'ALU, CU, registers'], [t('Newer LAB 1', 'الـ lab الجديد'), 'ALU, CU, registers, cache memory'], [t('Older LAB 1', 'الـ lab القديم'), 'ALU, CU, interface unit, bus'], [t('Sheet 1 key', 'حل Sheet 1'), 'ALU, CU, interface unit']].map(r => [r[0], '<bdi dir="ltr">' + r[1] + '</bdi>'])} />
          <${Hand}>${t("Write the lecture's three, then add the interface unit and the cache.", 'اكتب تلاتة المحاضرة، وبعدها زوّد الـ interface unit والـ cache.')}</${Hand}>
          <${Grow} />
          <${P} small=${true}><b>${t('Other units named in the exams:', 'وحدات تانية جت في الامتحانات:')}</b></${P}>
          <${UL} items=${A ? ['الـ <b>FPU</b> بيحسب الأرقام اللي فيها كسور ‡', 'الـ <b>decode unit</b> بيترجم التعليمات لشكل الـ ALU والـ FPU يفهموه ‡', 'الـ <b>pre-fetch unit</b> بيطلب التعليمات الجاية قبل ما نحتاجها ‡'] : ['<b>FPU</b> (floating point unit): numbers with fractions ‡', '<b>Decode unit</b>: translates instructions into a form the ALU and FPU understand ‡', '<b>Pre-fetch unit</b>: orders the next instructions before they are needed ‡']} />`),

        page(Exam('dC', Q(['......... interprets and carries o', 'Name the brain of the computer tha', 'Which of the following is known as', 'The processing device that perform', 'The responsible part of logical op', 'ALU: arithmetic/logic unit perform', 'RAM performs calculations and comp']), 'CPU and ALU', 'الـ CPU والـ ALU')),
        page(Exam('dD', Q(['Controls and co-ordinates computer', '......... is the unit of the CPU t', '......... moves instructions and d', 'Stores the data that is to be exec', 'Registers is a high-speed memory b', 'Registers are high-speed memory bu', 'A register is faster than a cache.']), 'Control unit and registers', 'الـ control unit والـ registers')),

        page(html`
          <${H1}>${t('Open the system unit', 'افتح الـ system unit')}</${H1}>
          <${TB} cols="auto 1fr" rows=${A ? [['Motherboard', 'لوحة الدواير الرئيسية جوه الـ system unit'], ['Chip', 'قطعة صغيرة من مادة <b>شبه موصلة</b> محفور عليها دواير متكاملة'], ['Bus', 'مجموعة أسلاك بتنقل <b>إشارات وكهربا</b> بين الأجزاء'], ['Expansion slot', 'مكان على الـ motherboard بنركب فيه الـ expansion cards (زي كارت الشاشة)'], ['Port', 'وصلة على جسم الـ system unit <b>من بره</b> بنركب فيها جهاز'], ['Cache memory', 'مجموعة memory chips سريعة جدًا <b>على الـ CPU أو قريبة منه</b>']] : [['Motherboard', 'the main circuit board inside the system unit'], ['Chip', 'a small piece of <b>semi-conducting</b> material on which integrated circuits are etched'], ['Bus', 'a bundle of wires that carry <b>signals and power</b> between different components'], ['Expansion slot', 'a location on the motherboard into which expansion cards are inserted (e.g. graphics cards)'], ['Port', 'a connector on the <b>exterior</b> of the system unit to which a device may be attached'], ['Cache memory', 'a special group of very fast memory chips <b>on or close to the CPU</b>']]} />
          <${P} small=${true}>${X('Another wording for a bus: a <b>pathway</b>, on the motherboard or inside the CPU, along which <b>bits</b> can be transferred.', 'وفيه صيغة تانية للـ bus: <b>طريق</b> على الـ motherboard أو جوه الـ CPU بتمشي عليه الـ <b>bits</b>.')}</${P}>
          <${Grow} />
          <${P} small=${true}>${X('<b>External hardware</b> is located <b>outside</b> the system unit and plugs into the <b>ports</b>.', 'الـ <b>External hardware</b> بيكون <b>بره</b> الـ system unit وبيركب في الـ <b>ports</b>.')}</${P}>`, t('Inside the system unit', 'جوه الـ system unit')),

        page(html`<${Fig} name="ic-buses" head=${t('Which bus goes where?', 'أنهي bus رايح فين؟')} />`),

        page(html`
          <${H2}>${t('Do not swap them', 'متبدّلهمش')}</${H2}>
          <${Two} a=${['System bus', t('Moves data back and forth between the <b>CPU and memory</b>.', 'بينقل البيانات رايح جاي بين <b>الـ CPU والـ memory</b>.')]} b=${['Expansion buses', t('Connect the <b>CPU to peripheral</b> (typically input and output) devices.', 'بتوصل <b>الـ CPU بالأجهزة الخارجية</b>، غالبًا إدخال وإخراج.')]} />
          <${P} small=${true}>${X('<b>Interface unit</b> (bus interface unit): moves instructions and data <b>between the CPU and other hardware</b> components. The CU moves data <b>within</b> the CPU.', 'الـ <b>Interface unit</b> بتنقل التعليمات والبيانات <b>بين الـ CPU وباقي الـ hardware</b>. لكن الـ CU بيتحكم في الحركة <b>جوه</b> الـ CPU.')}</${P}>
          <${H2}>${t('Who is faster?', 'مين أسرع؟')}</${H2}>
          <div className="hf-ics2-lad hf-in">${[['registers', 40, 34], ['cache', 58, 25], ['RAM', 78, 16], ['hard disk', 100, 7]].map(([n, w, m], j) => html`<div key=${n} style=${{ width: w + '%', '--m': m + '%' }}>${j + 1}. ${n}</div>`)}</div>
          <${Hand}>${t('Top = fastest. ‡', 'اللي فوق هو الأسرع. ‡')}</${Hand}>
          <${Grow} />
          <${P} small=${true}>${X('Lab: cache makes retrieving data from memory <b>more efficient</b>. It is volatile. ‡ The exam papers misspell it "Cash memory".', 'الـ lab بيقول إن الـ cache بيخلي جلب البيانات من الـ memory <b>أكفأ</b>. وهو volatile. ‡ وورق الامتحان بيكتبه غلط "Cash memory".')}</${P}>`),

        page(html`
          <${H2}>${t('Match each part to its meaning', 'وصّل كل جزء بمعناه')}</${H2}>
          <${Match} id="parts" left=${['Chip', 'Port', 'System bus', 'Expansion slot', 'Interface unit']} right=${A ? ['مكان على الـ motherboard بنركب فيه الكروت', 'بتنقل بين الـ CPU وباقي الـ hardware', 'قطعة شبه موصلة عليها دواير متكاملة', 'بين الـ CPU والـ memory', 'وصلة على جسم الجهاز من بره'] : ['a place on the motherboard for cards', 'moves instructions and data between the CPU and other hardware', 'semi-conducting material with integrated circuits', 'between the CPU and memory', 'a connector on the exterior of the system unit']} answer=${[2, 4, 3, 0, 1]} />
          <${Grow} />
          <${Box} kind="watch">${S("Sheet 4 Q4.1 keys the chip's definition as <b>Cache</b>. The right term is <b>chip</b> (Q3.1 of the same sheet, Final 2022/23). ‡", 'حل Sheet 4 سؤال Q4.1 كاتب <b>Cache</b> على تعريف الـ chip. والصح <b>chip</b>، زي Q3.1 في نفس الـ sheet وفاينل <bdi dir="ltr">2022/23</bdi>. ‡')}</${Box}>`),

        page(Exam('dE', Q(['......... is a location on the mot', '................ is a small piece ', 'Motherboard is the main circuit bo', 'A bus is a pathway, such as on the', 'System bus is the bus that moves d', '......... : the bus that moves dat', '......... are the buses that conne', 'External hardware is located insid', 'CD-ROM is a bundle of wires that c', '......... memory is a special grou']), 'Boards, buses and ports', 'الـ boards والـ buses والـ ports')),

        page(html`
          <${H1}>${t('The machine cycle', 'الـ machine cycle')}</${H1}>
          <${Def}>${X('The <b>series of operations</b> involved in the execution of a <b>single machine level instruction</b>.', 'سلسلة العمليات اللي بتحصل عشان ننفذ <b>تعليمة واحدة</b> من لغة الآلة.<span class="ltr">"the series of operations involved in the execution of a single machine level instruction"</span>')}</${Def}>
          <${OL} items=${A ? ['الـ <b>Fetch</b>: نجيب التعليمة.', 'الـ <b>Decode</b>: نفك شفرتها عشان الـ control unit والـ ALU والـ FPU يفهموها.', 'الـ <b>Execute</b>: ننفذها.', 'الـ <b>Store</b>: البيانات الأصلية أو ناتج الـ ALU أو الـ FPU بيتخزن في الـ <b>registers</b> أو في الـ <b>memory</b> على حسب التعليمة.'] : ['<b>Fetch</b>: the program instruction is fetched.', '<b>Decode</b>: the instructions are decoded so the control unit, ALU and FPU can understand them.', '<b>Execute</b>: the instructions are carried out.', "<b>Store</b>: the original data or the result from the ALU or FPU execution is stored either in the CPU's <b>registers</b> or in <b>memory</b>, depending on the instruction."]} />
          <${Grow} />
          <${Hand} red=${true}>${t('Sheet 4 asks you to explain it. The order came in three exams.', 'مطلوب شرحها في Sheet 4، والترتيب جه في تلات امتحانات.')}</${Hand}>
          <${Hand}>${t('Our trick: "Four Drivers Eat Sushi".', 'حيلة من عندنا: هات، افهم، نفّذ، خزّن.')}</${Hand}>`, t('The machine cycle', 'الـ machine cycle')),

        page(html`<${Fig} name="ic-cycle" head=${t('Watch one instruction go round', 'تابع تعليمة واحدة')} />`),
        page(html`<${Fig} name="ic-pipeline" head=${t('Why wait? Pipelining', 'ليه نستنى؟ الـ pipelining')} />`),
        page(Exam('dF', Q(['Machine cycle consists of the foll', 'The right sequence of the machine ', 'A machine cycle consists of fetchi', 'Pipelining allows multiple instruc']), 'The cycle in the exams', 'الـ cycle في الامتحانات')),

        page(html`
          <${H1}>${t('Primary memory', 'الـ primary memory')}</${H1}>
          <${P} small=${true}>${X('It is <b>RAM</b> and <b>ROM</b>. Also called <b>primary storage</b> or <b>working storage</b>. It consists of <b>bits</b>, each holding 0 or 1 (8 bits = 1 byte).', 'نوعين: الـ <b>RAM</b> والـ <b>ROM</b>. واسمها كمان <b>primary storage</b> أو <b>working storage</b>. وهي مكونة من <b>bits</b> كل واحد 0 أو 1، وكل 8 bits بـ byte.')}</${P}>
          <${P} small=${true}>${X('It holds both the <b>instructions and the data</b> of a program: the <b>stored program concept</b>.', 'وبتشيل <b>التعليمات والبيانات</b> بتاعة البرنامج مع بعض، وده اسمه <b>stored program concept</b>.')}</${P}>
          <${Def}>${X('<b>RAM</b> (Random Access Memory): responsible for storing data on a <b>temporary basis</b>, so that it can be <b>promptly accessed by the processor as and when needed</b>.', 'الـ <b>RAM</b> (Random Access Memory) بتخزن البيانات <b>بشكل مؤقت</b> عشان <b>الـ processor يوصل لها بسرعة وقت ما يحتاجها</b>.')}</${Def}>
          <${Def}>${X('<b>ROM</b> (Read Only Memory): a <b>permanent</b> form of storage. It stays active whether its power supply is on or off, and does <b>not allow the data stored on it to be modified</b>.', 'الـ <b>ROM</b> (Read Only Memory) تخزين <b>دايم</b>: موجودة سواء الكهربا شغالة أو لأ، و <b>مينفعش تعدل اللي عليها</b>.')}</${Def}>
          <${Grow} />
          <${Hand}>${t('Sheet 4: ROM is nonvolatile chips located on the motherboard.', 'في Sheet 4 الـ ROM عبارة عن nonvolatile chips على الـ motherboard.')}</${Hand}>`, t('RAM and ROM', 'الـ RAM والـ ROM')),

        page(html`
          <${H2}>${t('Why "random access"?', 'ليه اسمها "random access"؟')}</${H2}>
          <${P} small=${true}>${X('You can access <b>any memory cell directly</b> if you know the <b>row and column</b> that intersect at that cell. Tap a row and a column:', 'لأنك توصل <b>لأي خلية مباشرة</b> لو عرفت <b>الصف والعمود</b> اللي بيتقاطعوا عندها. اضغط على صف وعمود:')}</${P}>
          <${RamGrid} id="ramgrid" />
          <${Grow} />
          <${P} small=${true}>${X('It stores data randomly and the processor accesses it randomly: no need to pass the cells before it. (Our own small memory of 64 bits.)', 'البيانات بتتخزن عشوائي والـ processor بيوصل لها عشوائي، من غير ما يعدّي على الخلايا اللي قبلها. (memory صغيرة من عندنا فيها 64 bits.)')}</${P}>`),

        page(html`
          <${H2}>${t('RAM vs ROM', 'الـ RAM قصاد الـ ROM')}</${H2}>
          <${TB} cols="auto 1fr 1fr" head=${true} rows=${A ? [['', 'RAM', 'ROM'], ['الاسم', 'Random Access Memory', 'Read Only Memory'], ['التخزين', 'مؤقت', 'دايم'], ['لو الكهربا قطعت', '<b>Volatile</b>: البيانات بتتمسح', '<b>Non-volatile</b>: البيانات بتفضل'], ['التعديل', 'قراءة وكتابة ‡', 'مينفعش تعدل اللي عليها'], ['بتشيل', 'البيانات والبرامج اللي شغال عليها دلوقتي', 'حاجات مبتتغيرش زي الـ BIOS']] : [['', 'RAM', 'ROM'], ['Name', 'Random Access Memory', 'Read Only Memory'], ['Storage', 'Temporary', 'Permanent'], ['Power off', '<b>Volatile</b>: data is erased', '<b>Non-volatile</b>: data remains'], ['Changing', 'Read and write ‡', 'Data on it cannot be modified'], ['Holds', 'the data and programs you are working with now', 'things that do not change, like the BIOS of the motherboard']]} />
          <${Grow} />
          <${Box} kind="exam" title=${t('Written, Final and Midterm 2023/24', 'مقالي، فاينل وميدترم 2023/24')}>${S('"Compare between RAM and ROM." Cover the right columns and say the five rows from memory.', 'قارن بين الـ RAM والـ ROM. غطّي العمودين وقول الخمس صفوف من دماغك.')}</${Box}>
          <${Hand} red=${true}>${t('Volatile = lost when the power is removed.', 'كلمة volatile يعني بيضيع لما الكهربا تتشال.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Two kinds of RAM', 'نوعين من الـ RAM')}</${H2}>
          <${P} small=${true}>${X('Asked in the Final 2024/25, not on the slides. ‡ Both are <b>volatile</b>.', 'سؤال مقالي في فاينل <bdi dir="ltr">2024/25</bdi> ومش في السلايدز. ‡ والاتنين <b>volatile</b>.')}</${P}>
          <${TB} cols="auto 1fr 1fr" head=${true} rows=${A ? [['', 'SRAM', 'DRAM'], ['الاسم', 'Static', 'Dynamic'], ['الـ bit في', 'flip-flop', 'شحنة في capacitor'], ['Refresh', '<b>مش محتاجة</b>', '<b>لازم</b>'], ['السرعة', 'أسرع', 'أبطأ'], ['السعر', 'أغلى', 'أرخص'], ['المساحة', 'أكبر لكل bit', 'أكثف'], ['بنستخدمها', 'cache', 'main memory']] : [['', 'SRAM', 'DRAM'], ['Name', 'Static', 'Dynamic'], ['A bit is', 'in a flip-flop', 'a charge in a capacitor'], ['Refresh', '<b>not needed</b>', '<b>needed</b>'], ['Speed', 'faster', 'slower'], ['Price', 'more expensive', 'cheaper'], ['Space', 'more per bit', 'denser'], ['Used for', 'cache', 'main memory']]} />
          <${Grow} />
          <${Talk} who="mem">${X('I am DRAM. Refresh me or I forget, even with the power on.', 'أنا الـ DRAM. اعملّي refresh وإلا هنسى، حتى والكهربا شغالة.')}</${Talk}>
          <${P} small=${true}>${X('Non-volatile things: ROM, flash memory, hard disk, optical disk.', 'الحاجات الـ non-volatile هي الـ ROM والـ flash والـ hard disk والـ optical disk.')}</${P}>`),

        page(Exam('dG', Q(['......... is a temporary memory th', 'Computer memory is also called pri', 'Location in which data, instructio', 'Volatile memory is a memory that a', 'What term is used to describe memo', 'What is the function of RAM? [Exam', 'What is the name given to the comp', 'One Kind of primary memory It is v', 'One Kind of primary memory That is', 'One Kind of primary memory It is N', 'ROM (read-only memory) is erasable', 'Cash Memory Stores data and progra']), 'Memory in the exams', 'الـ memory في الامتحانات')),

        page(html`
          <${H1}>${t('Secondary memory', 'الـ secondary memory')}</${H1}>
          <${Def}>${X('Stores data and programs <b>permanently</b>: they are <b>retained after the power is turned off</b>.', 'بتخزن البيانات والبرامج <b>بشكل دايم</b>، و <b>بيفضلوا بعد ما الكهربا تقطع</b>.')}</${Def}>
          <${TB} cols="auto 1fr" rows=${A ? [['Hard disk', 'اسمه كمان disk drive أو HDD: وصول <b>سريع نسبيًا لكميات كبيرة من البيانات</b>، على <b>سطح مشحون كهرومغناطيسيًا</b>. مغناطيسي ومفيهوش ليزر'], ['Optical disk', 'الـ drive اسمه ODD، وبيستخدم <b>ضوء الليزر</b>. تلات أنواع: CD و DVD و Blu-ray'], ['Flash disk', 'معمول من <b>flash memory chips</b>. مفيهوش <b>أقراص ولا أذرع</b> بتتحرك']] : [['Hard disk', '(disk drive, HDD) relatively <b>quick access to large amounts of data</b>, on an <b>electromagnetically charged surface</b> or set of surfaces. Magnetic, no laser'], ['Optical disk', 'the drive (ODD) uses <b>laser light</b> to store data. Three types: CD, DVD, Blu-ray'], ['Flash disk', 'made of <b>flash memory chips</b>, with <b>no mechanical platters or access arms</b>']]} />
          <${P} small=${true}>${X('Why "disk" then? The data are accessed <b>as if</b> they were on a hard drive: the disk storage structure is <b>emulated</b>.', 'طب ليه اسمه disk؟ لأن البيانات بنوصل لها <b>كأنها</b> على hard drive، يعني شكل الـ disk <b>emulated</b>.')}</${P}>
          <${Grow} />
          <${P} small=${true}>${X('In the figure "Types of computer memory", secondary memory is:', 'في رسمة "Types of computer memory" الـ secondary فيها:')}</${P}>
          <p className="hf-p small" dir="ltr" style=${{ textAlign: 'left' }}>punching device, magnetic tape, floppy disk, optical disk, hard drive, flash disk</p>`, t('Disks and flash', 'الـ disks والـ flash')),

        page(html`<${Fig} name="ic-discs" head=${t('CD, DVD or Blu-ray?', 'تختار CD ولا DVD ولا Blu-ray؟')} />`),

        page(html`
          <${H2}>${t('Three words from the exams', 'تلات كلمات من الامتحانات')}</${H2}>
          <${TB} cols="auto 1fr" rows=${A ? [['SSD ‡', 'الـ solid state drive بيخزن <b>إلكترونيًا</b> على flash chips، ومفيهوش أجزاء بتتحرك'], ['Hybrid drive ‡', 'أقراص مغناطيسية ومعاها <b>flash memory</b>، مش optical discs'], ['Cluster ‡', 'الـ disk متقسم sectors، وكل مجموعة sectors اسمها cluster. و <b>أقل مساحة لملف هي cluster واحد</b>']] : [['SSD ‡', 'solid state drive: stores data <b>electronically</b> on flash chips, no moving parts'], ['Hybrid drive ‡', 'magnetic hard disks + <b>flash memory</b>, not optical discs'], ['Cluster ‡', 'a disk is divided into sectors, and sectors are grouped into clusters. The <b>smallest space a file can take is one cluster</b>']]} />
          <${Dumb} qa=${A ? [['سعة الـ DVD كام بالظبط؟', 'اكتب رقم السلايد <bdi dir="ltr">8.4 GB</bdi>. والقياسي <bdi dir="ltr">8.5 GB</bdi>. ‡'], ['الـ flash بتفضى لما الكهربا تقطع؟', 'لأ، هي <b>non-volatile</b>. وجملة Sheet 4 دي False.']] : [['What exactly is the capacity of a DVD?', "Write the slide's <b>8.4 GB</b>. The exact standard value for a two-layer disc is 8.5 GB. ‡"], ['Is flash memory erased when the power is removed?', 'No. It is <b>non-volatile</b>; the sentence in Sheet 4 is False.']]} />
          <${Grow} />
          <${P} small=${true}>${X('Slide capacities: <b>CD</b> (Compact Disk) up to 700 MB, <b>DVD</b> (Digital Video Disk) up to 8.4 GB, <b>Blu-ray</b> up to 50 GB.', 'سعات السلايد:<span class="ltr">CD (Compact Disk): 700 MB</span><span class="ltr">DVD (Digital Video Disk): 8.4 GB</span><span class="ltr">Blu-ray disc: 50 GB</span>')}</${P}>`),

        page(html`
          <${H2}>${t('RAM vs hard disk', 'الـ RAM قصاد الـ hard disk')}</${H2}>
          <${TB} cols="1fr 1fr" head=${true} plain=${true} rows=${A ? [['RAM', 'Hard disk'], ['<b>Memory</b>', '<b>Storage</b>'], ['كمية أصغر <bdi dir="ltr">(500 MB - 6 GB)</bdi>', 'كمية أكبر بكتير <bdi dir="ltr">(80 - 1000 GB)</bdi>'], ['تخزين مؤقت للملفات والبرامج', 'تخزين دايم للملفات والبرامج'], ['زي <b>مكتبك</b>: عليه شغل دلوقتي بس، وممكن كوباية قهوة تبوظه', 'زي <b>دولاب الملفات</b>: شغلك لمدة طويلة، وفي أمان من الدلق'], ['بيضيع لو الكهربا قطعت أو الجهاز علّق', 'بيفضل، إلا لو مسحته بنفسك'], ['من chips', 'من hard disks (platters)'], ['نسخة <b>مؤقتة</b> من البرنامج، وهي اللي بتشتغل عليها', 'النسخة <b>الأصلية</b> من البرنامج']] : [['RAM', 'Hard disk'], ['<b>Memory</b>', '<b>Storage</b>'], ['smaller amount (typically 500 MB - 6 GB)', 'much larger (typically 80 GB to 1000 GB)'], ['temporary storage of files and programs', 'permanent storage of files and programs'], ['like your <b>real desktop</b>: only your current work (a spill of coffee ruins it)', 'like a <b>file cabinet</b>: long-term storage (safe from spills)'], ['contents disappear when the power is off or the computer crashes', 'contents remain, unless you purposely delete them'], ['consists of chips', 'consists of hard disks (platters)'], ['a <b>temporary copy</b> of the program: the copy you use', 'the <b>original copy</b> of the program']]} />
          <${Grow} />
          <${Hand}>${t('Table 2 of the lecture. It asks: "What are the differences?"', 'ده جدول 2 في المحاضرة، والسؤال عليه: إيه الفروق؟')}</${Hand}>`),

        page(html`<${Fig} name="ic-power" head=${t('Now cut the power yourself', 'دلوقتي اقطع الكهربا بنفسك')} />`),

        page(html`
          <${Interview} title=${t('RAM, exposed', 'الـ RAM على المكشوف')} sub=${t("Our interview, the lecture's facts.", 'الحوار من عندنا، والمعلومات من المحاضرة.')} lines=${A ? [
            ['إحنا', 'نسيتي النص صفحة بتاعة امبارح؟'], ['الـ RAM', 'أيوه. الكهربا قطعت وإنت معملتش save. أنا <b>volatile</b>.'], ['إحنا', 'بس برنامج Word فضل موجود!'], ['الـ RAM', 'لأن <b>الأصل على الـ hard disk</b>. أنا كان عندي <b>نسخة مؤقتة</b> بس.'], ['إحنا', 'وفتح البرنامج اسمه إيه؟'], ['الـ RAM', 'اسمه <b>load</b>: ننقل من جهاز تخزين <b>للـ memory</b>.']
          ] : [
            ['Head First', "You forgot yesterday's half page?"], ['RAM', 'Yes. The power went off and you had not saved. I am <b>volatile</b>.'], ['Head First', 'But Word is still there!'], ['RAM', 'Because the <b>original stays on the hard disk</b>. I only had a <b>temporary copy</b>.'], ['Head First', 'What do we call opening it?'], ['RAM', 'You <b>load</b> it: to transfer from a <b>storage device to memory</b>.']
          ]} />
          <${Grow} />
          <${Box} kind="watch">${S("Sheet 1 Q2.9 says load is \"from a storage device to <b>hardware</b>\" and its key marks it True. By the lab's own definition the exact word is <b>memory</b>.", 'في Sheet 1 سؤال Q2.9 مكتوب إن الـ load بينقل <b>لـ hardware</b> ومتعلّم True. بس تعريف الـ lab نفسه بيقول <b>memory</b>.')}</${Box}>
          <${P} small=${true}>${X('The slide writes that RAM consists of "chips (microprocessors)". They are <b>memory chips</b>; the microprocessor is the CPU. ‡', 'السلايد كاتب إن الـ RAM من "chips (microprocessors)". والصح <b>memory chips</b>، لأن الـ microprocessor هو الـ CPU. ‡')}</${P}>`),

        page(Exam('dH', Q(['CD is a type of storage medium. [S', 'Which of these is NOT a permanent storage device for data and software? [She', 'Which of these is NOT a permanent storage device for data and software? (CPU', 'Flash memory is a memory that all ', 'Stores data and programs permanent', 'What type of storage device uses f', '................ Is a storage medi', 'Magnetic disk systems use lasers t', 'The smallest amount of space a fil', 'A hybrid hard drive contains both ']), 'Storage in the exams', 'التخزين في الامتحانات')),

        page(html`
          <${H1}>${t('Two kinds of software', 'نوعين من الـ software')}</${H1}>
          <${P} small=${true}>${X('<b>Software</b>: a generic term for <b>organized collections of computer data and instructions</b>, in two major categories.', 'الـ <b>Software</b> اسم عام <b>لمجموعات منظمة من البيانات والتعليمات</b>، وبيتقسم نوعين.')}</${P}>
          <${Def}>${X('<b>System software</b>, known as <b>operating system</b>: responsible for <b>controlling, integrating and managing the individual hardware components</b>.', 'الـ <b>System software</b> المعروف باسم <b>operating system</b>: مسؤول عن <b>التحكم في أجزاء الـ hardware وربطها وإدارتها</b>.')}</${Def}>
          <${Def}>${X('<b>Application software</b>: used to accomplish <b>specific tasks other than just running the computer system</b>.', 'الـ <b>Application software</b> بيعمل <b>مهام معينة غير مجرد تشغيل الكمبيوتر</b>.')}</${Def}>
          <${TB} cols="auto 1fr" rows=${[['System', 'Microsoft Windows, Linux, Unix, Mac OSX, DOS'], ['Application', 'Opera (web browser), Word (word processing), Excel (spreadsheet), MySQL (database), PowerPoint (presentation), Photoshop (graphics)']].map(r => [r[0], '<bdi dir="ltr">' + r[1] + '</bdi>'])} />
          <${Grow} />
          <${P} small=${true}>${X('System software <b>takes control of the PC on start up</b> and then plays a central role in all interactions with it.', 'الـ system software <b>بيمسك الجهاز أول ما يفتح</b>، وليه دور أساسي في كل تعامل معاه.')}</${P}>`, t('Software', 'الـ software')),

        page(html`
          <${H2}>${t('Compare them', 'قارن بينهم')}</${H2}>
          <${TB} cols="auto 1fr 1fr" head=${true} rows=${A ? [['', 'Application', 'System'], ['التعامل', 'المستخدم بيتعامل معاه <b>على طول</b>', 'شغال في <b>الخلفية</b>'], ['الاعتماد', '<b>مايشتغلش من غير</b> system software', '<b>بيشتغل لوحده</b> من غير application']] : [['', 'Application', 'System'], ['Interaction', 'users <b>always</b> interact with it', 'works in the <b>background</b>'], ['Dependency', '<b>cannot run without</b> system software', '<b>can run independently</b> of application software']]} />
          <${P} small=${true}>${X('Application software may consist of:', 'والـ application software ممكن يكون:')}</${P}>
          <${OL} items=${A ? ['<b>برنامج واحد</b> زي image viewer.', 'مجموعة صغيرة اسمها <b>software package</b>: برامج بتشتغل مع بعض على مهمة واحدة، زي spreadsheet أو text processing system.', 'مجموعة أكبر اسمها <b>software suite</b>: برامج مستقلة بس قرايب، وليها <b>نفس الواجهة أو شكل البيانات</b>، زي Microsoft Office.'] : ['a <b>single program</b>, such as an image viewer;', 'a <b>software package</b>: a small collection of programs that work closely together to accomplish a task, such as a spreadsheet or text processing system;', 'a <b>software suite</b>: a larger collection of related but independent programs and packages with a <b>common user interface or shared data format</b>, such as Microsoft Office.']} />
          <${Grow} />
          <${P} small=${true}>${X('Slide note: the "Introduction" cell of Table 3 for system software describes software in general, so use the definition of the page before. ‡', 'ملحوظة: خانة الـ Introduction للـ system software في جدول 3 بتوصف الـ software عمومًا، فخد التعريف اللي في الصفحة اللي فاتت. ‡')}</${P}>`),

        page(html`
          <${Box} kind="pencil" title=${t('System or application?', 'تختار system ولا application؟')}>${S('S = system software, A = application software.', 'الحروف: S يعني system، و A يعني application.')}</${Box}>
          <${Sort} id="sw" bins=${[['S', 'System'], ['A', 'Application']]} items=${A ? [['نظام Linux', 0], ['برنامج MySQL', 1], ['نظام DOS', 0], ['متصفح Opera', 1], ['شغال في الخلفية', 0], ['مايشتغلش من غير التاني', 1], ['بيدير أجزاء الـ hardware', 0], ['لمهمة معينة', 1]] : [['Linux', 0], ['MySQL', 1], ['DOS', 0], ['Opera', 1], ['Works in the background', 0], ['Cannot run without the other', 1], ['Manages the hardware components', 0], ['For a specific task', 1]]} />
          <${Grow} />
          <${Hand}>${t('Unix with an x is an operating system. Excel is not!', 'الـ Unix نظام تشغيل، لكن الـ Excel لأ!')}</${Hand}>`),

        page(Exam('dI', Q(['What type of software takes contro', 'Operating System represents [Midte', 'Which of the following is/are oper', 'Used to accomplish specific tasks ', 'System software performs specific ', 'MS Word and EXCEL are examples of ']), 'Software in the exams', 'الـ software في الامتحانات')),

        page(html`
          <${H1}>${t('Counting in bytes', 'العدّ بالـ bytes')}</${H1}>
          <${TB} cols="1.1fr .7fr 1.3fr" head=${true} rows=${[[t('Unit', 'الوحدة'), t('Symbol', 'الرمز'), t('Equals', 'بتساوي')], ['Bit', 'BIT', t('0 or 1, the smallest unit', 'أصغر وحدة: 0 أو 1')], ['Byte', 'B', '<bdi dir="ltr">8 bits</bdi>'], ['Kilobyte', 'KB', '<bdi dir="ltr">1024 bytes</bdi>'], ['Megabyte', 'MB', '<bdi dir="ltr">1024 kilobytes</bdi>'], ['Gigabyte', 'GB', '<bdi dir="ltr">1024 megabytes</bdi>'], ['Terabyte', 'TB', '<bdi dir="ltr">1024 gigabytes</bdi>']]} />
          <${P} small=${true}>${X('From the byte up, each unit is <b>1024</b> (2<sup>10</sup>) times the one before it.', 'من الـ byte وانت طالع، كل وحدة قد اللي قبلها <b>1024</b> مرة <bdi dir="ltr">(2<sup>10</sup>)</bdi>.')}</${P}>
          <${Two} a=${[t('To a smaller unit', 'لوحدة أصغر'), t('<b>Multiply</b> by 1024 each step, and by 8 from bytes to bits.', '<b>اضرب</b> في 1024 كل خطوة، وفي 8 من bytes لـ bits.')]} b=${[t('To a bigger unit', 'لوحدة أكبر'), t('<b>Divide</b> by the same numbers.', '<b>اقسم</b> على نفس الأرقام.')]} />
          <${Grow} />
          <${Box} kind="watch">${S('GB is about 1 billion <b>bytes</b>, not bits. And KB (big B) is kilo<b>byte</b>, Kb (small b) is kilo<b>bit</b>. ‡', 'الـ GB حوالي مليار <b>byte</b> مش bit. والـ KB بحرف B كبير kilo<b>byte</b>، لكن الـ Kb بحرف صغير kilo<b>bit</b>. ‡')}</${Box}>`, t('Storage units', 'وحدات التخزين')),

        page(html`<${Fig} name="ic-convert" head=${t("Try the lecture's 10 B and 3 MB", 'جرّب مثالين المحاضرة')} />`),

        page(html`
          <${H2}>${t('How big is it really?', 'طب ده قد إيه؟')}</${H2}>
          <${TB} cols="auto 1fr" rows=${A ? [['1 bit', 'إجابة سؤال نعم ولا لأ'], ['1 byte', 'رقم من 0 لـ 255'], ['90 bytes', 'سطر من كتاب'], ['4 KB', 'حوالي صفحة نص'], ['120 KB', 'نص كتاب جيب'], ['3 MB', 'أغنية تلات دقايق (128k)'], ['650-900 MB', 'أسطوانة CD-ROM'], ['1 GB', '114 دقيقة صوت بجودة CD غير مضغوط (<bdi dir="ltr">1.4 Mbit/s</bdi>)'], ['8-16 GB', 'فلاشة عادية']].map(r => ['<bdi dir="ltr">' + r[0] + '</bdi>', r[1]]) : [['1 bit', 'answer to a yes/no question'], ['1 byte', 'a number from 0 to 255'], ['90 bytes', 'a typical line of text from a book'], ['4 KB', 'about one page of text'], ['120 KB', 'the text of a typical pocket book'], ['3 MB', 'a three minute song (128k bitrate)'], ['650-900 MB', 'a CD-ROM'], ['1 GB', '114 minutes of uncompressed CD-quality audio at 1.4 Mbit/s'], ['8-16 GB', 'a normal flash drive']]} />
          <${Grow} />
          <${Box} kind="watch">${S('The slide\'s "114 minutes" does not fit its own rate: 2<sup>30</sup> × 8 / 1400000 ≈ 6136 seconds ≈ <b>102 minutes</b>. ‡ Slide question: write its number. Calculation: use the method.', 'رقم <b>114</b> في السلايد مش راكب على سرعته. ‡ الحساب بيطلع حوالي <b>102</b> دقيقة:<span class="ltr">2<sup>30</sup> × 8 / 1400000 ≈ 6136 s</span>لو سألوك عن السلايد اكتب رقمه، ولو مسألة امشي بالطريقة.')}</${Box}>`),

        page(html`
          <${H1}>${t('How fast? Hertz', 'سرعته كام؟ Hertz')}</${H1}>
          <${Def}>${X('CPU speed is measured in <b>Hertz (Hz)</b>. <b>1 Hz = 1 cycle per second</b>. The speed of the CPU is known as <b>computer speed</b>.', 'سرعة الـ CPU بنقيسها بالـ <b>Hertz (Hz)</b>، والـ 1 Hz يعني <b>دورة واحدة في الثانية</b>. وسرعة الـ CPU هي <b>computer speed</b>.')}</${Def}>
          <${TB} cols="auto 1fr 1.3fr" head=${true} rows=${[[t('Unit', 'الوحدة'), t('Cycles a second', 'دورات في الثانية'), t('Equals', 'بتساوي')], ['<bdi dir="ltr">1 Hz</bdi>', '1', t('1 cycle per second', 'دورة في الثانية')], ['<bdi dir="ltr">1 MHz</bdi>', t('1 million', 'مليون'), '<bdi dir="ltr">1000000 Hz ‡</bdi>'], ['<bdi dir="ltr">1 GHz</bdi>', t('1 billion', 'مليار'), '<bdi dir="ltr">1000 MHz</bdi>']]} />
          <${Box} kind="watch">${S('<b>Slide error:</b> it writes 1 MHz = "1 million cycles per second or <b>1000 Hz</b>". One million cycles per second is <b>1,000,000 Hz</b> (1000 kHz). The GHz line is right. ‡', '<b>غلطة في السلايد:</b> مكتوب إن الـ 1 MHz بـ <bdi dir="ltr">1000 Hz</bdi>. والصح مليون: <bdi dir="ltr">1000000 Hz</bdi> أو <bdi dir="ltr">1000 kHz</bdi>. وسطر الـ GHz صح. ‡')}</${Box}>
          <${Grow} />
          <${Hand}>${t('Speed steps: 1000. Storage steps: 1024.', 'السرعة بتمشي بـ 1000، والتخزين بـ 1024.')}</${Hand}>
          <${K.Code} lines=${['2.5 GHz = 2500 MHz', '= 2500000000 cycles per second']} />`, t('CPU speed', 'سرعة الـ CPU')),

        page(html`
          <${H2}>${t('What makes a processor fast?', 'إيه اللي بيخلي الـ processor سريع؟')}</${H2}>
          <${P} small=${true}>${X('Final 2024/25: "State the <b>factors</b> that define the performance of a microprocessor, and then explain two of them."', 'فاينل <bdi dir="ltr">2024/25</bdi>: اذكر <b>العوامل</b> اللي بتحدد أداء الـ microprocessor واشرح اتنين.')}</${P}>
          <${OL} items=${A ? ['الـ <b>Clock speed</b>: الـ system clock آلية توقيت <b>بتظبط عمليات الكمبيوتر على إيقاع واحد</b>، بالـ MHz أو الـ GHz.', 'الـ <b>Word size</b>: كمية البيانات اللي الـ CPU يتعامل معاها <b>في المرة الواحدة</b>، عادة 32 أو 64 bits.', 'الـ <b>Cache memory</b>', 'سرعة وعرض الـ <b>bus</b> ‡', 'عدد الـ <b>cores</b> ‡', 'الـ <b>pipelining</b> والـ parallel processing ‡'] : ["<b>Clock speed</b>: the system clock is a timing mechanism that <b>synchronizes the computer's operations</b> (MHz or GHz).", '<b>Word size</b>: the amount of data that a CPU can manipulate <b>at one time</b>; typically 32 or 64 bits.', '<b>Cache memory</b>', '<b>Bus</b> speed and width ‡', 'Number of <b>cores</b> ‡', '<b>Pipelining</b> and parallel processing ‡']} />
          <${Grow} />
          <${UL} items=${A ? ['<b>نحسن الأداء</b> (Sheet 4): نحسن الـ software والـ algorithms، ونزود الـ memory والـ storage.', '<b>أسرع وأحسن</b>: نعمل upgrade للـ hardware ونستخدم تقنيات جديدة زي الـ AI.', '<b>الحرارة</b>: الـ CPU الحديث بيسخن جدًا، فمحتاج heat sink ومروحة أو تبريد بالمية. ‡'] : ['<b>Improve performance</b> (Sheet 4): optimize software and algorithms, increase memory and storage.', '<b>Faster and better</b>: upgrade hardware and implement new technologies such as AI.', '<b>Heat</b>: modern CPUs get very hot, so they need a heat sink with a fan or water cooling. ‡']} />`),

        page(Exam('dJ', Q(['1 Byte =? [Exam 2021/22]', 'The computer abbreviation KB usual', 'A Gigabyte is actually equal to ..', 'Gigabyte (GB) is about 1 billion b', '3MB is equivalent to how many Bits', '......... is the amount of data th', 'System clock is a timing mechanism', 'To improving the performance of a ', 'Heat dissipation is a major concer']), 'Units and speed in the exams', 'الوحدات والسرعة في الامتحانات')),

        page(html`
          <${H1}>${t('Everything is 0s and 1s', 'كله أصفار ووحايد')}</${H1}>
          <${Def}>${X('Computers represent <b>data and programs using binary code, 0s and 1s</b>, through a variety of <b>binary-based coding schemes</b>.', 'الكمبيوتر بيمثل <b>البيانات والبرامج بالـ binary code</b>، أصفار ووحايد، بأكتر من <b>coding scheme</b>.')}</${Def}>
          <${P} small=${true}>${X('Data can be <b>text, graphics, audio or video</b>. Three codes for <b>text</b>:', 'البيانات ممكن تكون <b>نص أو صور أو صوت أو فيديو</b>. وتلات أكواد <b>للنص</b>:')}</${P}>
          <${TB} cols="auto 1fr" rows=${A ? [['ASCII', 'سبعة bits، يعني <bdi dir="ltr">2<sup>7</sup> = <b>128</b></bdi> حرف ‡'], ['EBCDIC', 'تمانية bits، معمول لأجهزة IBM mainframes ‡'], ['Unicode', 'معيار عالمي بيغطي حروف <b>كل اللغات</b>، وأغلب البرامج الحديثة بتستخدمه ‡']] : [['ASCII', '7 bits: 2<sup>7</sup> = <b>128</b> characters ‡'], ['EBCDIC', '8 bits, made for IBM mainframes ‡'], ['Unicode', 'a universal international standard for the characters of <b>all written languages</b>, used by most modern programs ‡']]} />
          <${P} small=${true}>${X('<b>Graphics</b> are often stored as a <b>bitmap</b>: a grid of hundreds of thousands of dots, called <b>pixels</b>. (AVI is a video format, MP3 is audio. ‡)', 'الـ <b>Graphics</b> غالبًا بتتخزن كـ <b>bitmap</b>: شبكة من مئات الآلاف من النقط اسمها <b>pixels</b>. (الـ avi فيديو والـ MP3 صوت. ‡)')}</${P}>
          <${Grow} />
          <${Box} kind="watch">${S('"ASCII uses <b>6</b> bits to code 128 characters" is False: 2<sup>6</sup> is only 64. ‡', 'جملة إن الـ ASCII بيستخدم <b>6</b> bits لـ 128 حرف False، لأن <bdi dir="ltr">2<sup>6</sup> = 64</bdi> بس. ‡')}</${Box}>`, t('Data and the future', 'البيانات والمستقبل')),

        page(html`<${Fig} name="ic-bitmap" head=${t('Draw with bits', 'ارسم بالـ bits')} />`),

        page(html`
          <${H2}>${t('Future trends of computers', 'الاتجاهات المستقبلية')}</${H2}>
          <${OL} items=${A ? ['الـ <b>Nanotechnology</b>: دراسة التحكم في المادة على مستوى <b>الذرات والجزيئات</b>. مواد أو أجهزة فيها بُعد واحد على الأقل من <b>1 لـ 100 nanometers</b>.', 'الـ <b>Optical computer</b>: كمبيوتر بيستخدم <b>الضوء</b> (ليزر أو أشعة تحت الحمرا) في الحسابات. والـ <b>opto-electronic</b> بيستخدم أجزاء ضوئية وإلكترونية مع بعض.', 'الـ <b>3D chips</b>: الـ transistors <b>في طبقات فوق بعض</b> عشان نقلل المساحة المطلوبة.'] : ['<b>Nanotechnology</b> ("nanotech"): the study of manipulating matter on an <b>atomic and molecular scale</b>; materials, devices or other structures with at least one dimension sized from <b>1 to 100 nanometers</b>.', '<b>Optical computer</b>: uses <b>light</b>, such as laser beams or infrared beams, to perform digital computations. <b>Opto-electronic</b> computers use both optical and electronic components.', '<b>3D chips</b>: <b>layer transistors</b> to cut down on the surface area required.']} />
          <${Hand}>${t('Written question in Sheet 4.', 'سؤال مقالي في Sheet 4.')}</${Hand}>
          <${Grow} />
          <${Match} id="fut" left=${['Nanotechnology', 'Optical computer', '3D chips']} right=${A ? ['حسابات بالضوء', 'طبقات transistors', 'مقاس الذرات'] : ['computing with light', 'layers of transistors', 'the atomic scale']} answer=${[2, 0, 1]} />`),

        page(Exam('dK', Q(['Computers represent programs and d', '......... is a coding system. [She', 'Which coding system is used to rep', 'The ASCII code uses 6 bits to code', 'Unicode stands for (universal Inte', 'Graphics data often stored as ....', '........... is represented in the ']), 'Data in the exams', 'البيانات في الامتحانات')),

        page(html`
          <${H2}>${t('Exam corner: written answers', 'ركن الامتحان: المقالي')}</${H2}>
          <${P} small=${true}>${X('Say the answer aloud, then check.', 'قول الإجابة بصوتك، وبعدها راجع.')}</${P}>
          <${P} small=${true}><b>${t('1. Explain the operations of the machine cycle (Sheet 4)', 'السؤال الأول: اشرح عمليات الـ machine cycle')}</b></${P}>
          <${Reveal} id="w1"><${Hand}>${t('Definition + Fetch, Decode, Execute, Store, a line each', 'التعريف، وبعده Fetch و Decode و Execute و Store بسطر لكل واحدة')}</${Hand}></${Reveal}>
          <${P} small=${true}><b>${t('2. Compare SRAM and DRAM (Final 2024/25)', 'السؤال التاني: قارن بين SRAM و DRAM')}</b></${P}>
          <${Reveal} id="w2"><${Hand}>${t('Flip-flop / capacitor, refresh, speed, price, cache / main memory ‡', 'المكان، والـ refresh، والسرعة، والسعر، والاستخدام ‡')}</${Hand}></${Reveal}>
          <${P} small=${true}><b>${t('3. Hardware components, a sentence each (Midterm 2023/24)', 'السؤال التالت: جملة عن كل hardware component')}</b></${P}>
          <${Reveal} id="w3"><${Hand}>${t('The five units: input, CPU, primary, secondary, output', 'الوحدات الخمسة: إدخال، ومعالجة، و primary، و secondary، وإخراج')}</${Hand}></${Reveal}>
          <${P} small=${true}><b>${t('4. How do computers represent data and programs? (Sheet 4)', 'السؤال الرابع: الكمبيوتر بيمثل البيانات والبرامج إزاي؟')}</b></${P}>
          <${Reveal} id="w4"><${Hand}>${t('Binary code; text: ASCII, EBCDIC, Unicode; graphics: bitmap', 'بالـ binary code، والنص بتلات أكواد، والصور bitmap')}</${Hand}></${Reveal}>
          <${P} small=${true}><b>${t('5. Factors of microprocessor performance (Final 2024/25)', 'السؤال الخامس: عوامل أداء الـ microprocessor')}</b></${P}>
          <${Reveal} id="w5"><${Hand}>${t('Clock speed, word size, cache (+ bus, cores, pipelining ‡)', 'سرعة الـ clock، والـ word size، والـ cache، وبعدهم اللي عليهم ‡')}</${Hand}></${Reveal}>`, t('Exam corner', 'ركن الامتحان')),

        page(html`
          <${H2}>${t('Complete the sentence', 'أكمل الجملة')}</${H2}>
          <${P} small=${true}>${X('From Sheets 1 and 4. Tap a button for each answer.', 'من Sheet 1 و Sheet 4. اضغط على الزرار تشوف الإجابة.')}</${P}>
          ${[
            ['Main units of the CPU (Sheet 1 key)', 'ALU, CU, interface unit'], ['Memory holds both the ... of a program', 'data and instructions'], ['Basic components of a computer system', 'hardware, software, data, communications, people ware'],
            ['The main circuit board inside the system unit', 'motherboard'], ['Connectors on the exterior of the system unit', 'ports'], ['Units of CPU clock speed', 'megahertz (MHz) or gigahertz (GHz)']
          ].map(([q, a], i) => html`<div key=${i} dir="ltr" style=${{ textAlign: 'left' }}><p className="hf-p small"><b>${q}</b></p><${Reveal} id=${'cp' + i}><p className="hf-hand">${a}</p></${Reveal}></div>`)}`),

        page(html`<${H2}>${t('Warm up for the quiz', 'سخّن للكويز')}</${H2}><${Box} kind="exam" title=${t('Practice questions', 'أسئلة تدريب')}><${Deck} id="dP" items=${Q(['A processor runs at 3.2 GHz', 'You open a program that is installed']).concat(EX(['How many bits are there in 5 KB', '2 GB is equal to how many KB', 'how many pages fit in 2 MB', 'has just read the code for the next', 'Why is RAM called', 'output devices only', 'Microsoft Office is a larger']))} /></${Box}>`),

        page(html`
          <${Bullets} items=${A ? [
            'المكونات اتنين: hardware و software. والوحدات خمسة: input و CPU و primary و secondary و output.', 'الـ CPU فيه ALU (حساب ومقارنة) و CU (تحكم وتنسيق) و registers (اللي هيتنفذ بعد كده).', 'الـ system bus مع الـ memory، والـ expansion buses مع الأجهزة الخارجية.', 'الدورة: هات التعليمة، وافهمها، ونفّذها، وخزّن الناتج.', 'الـ RAM مؤقتة و volatile، والـ ROM دايمة ومبتتعدلش.', 'الـ hard disk مغناطيسي، والـ optical بالليزر، والـ flash من chips.', 'الـ system software بيشتغل في الخلفية، والـ application مايشتغلش من غيره.', 'التخزين بـ 1024، والسرعة بـ 1000، والـ byte فيه 8 bits.', 'النص بـ ASCII أو EBCDIC أو Unicode، والصور bitmap من pixels.'
          ] : [
            'Components: 2 (hardware, software). Units: 5 (input, CPU, primary memory, secondary storage, output).', 'CPU = ALU (calculate, compare) + CU (control, co-ordinate) + registers (data to be executed next).', 'System bus: CPU and memory. Expansion buses: CPU and peripherals.', 'Machine cycle: Fetch, Decode, Execute, Store.', 'RAM is temporary and volatile. ROM is permanent and cannot be modified.', 'Hard disk: magnetic. Optical: laser. Flash: chips.', 'System software works in the background; an application cannot run without it.', 'Storage steps: 1024. Speed steps: 1000. 1 byte = 8 bits.', 'Text: ASCII, EBCDIC, Unicode. Graphics: a bitmap of pixels.'
          ]} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('You know the box now', 'بقيت عارف الصندوق')}</${H1}>
            <${P}>${t('Two words for the lost half page: volatile RAM.', 'النص صفحة ضاعت ليه؟ كلمتين: الـ RAM volatile.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [2], t: Date.now() } }}>${t('Take the Lecture 2 quiz', 'حل كويز المحاضرة 2')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 2, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 2, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
