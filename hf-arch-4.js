// Head First chapter for Computer Architecture Lecture 4 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Elements of an instruction, formats, 3/2/1/0 addresses, operand and operation types, shifts and rotates, ISZ, the seven addressing modes on one set of numbers, preindex and postindex, and the drawings the exams ask for.
(function () {
  const H = window.HF; H.chapters.arch = H.chapters.arch || {};
  const { html, T, useState, useEffect } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-arch4')) {
    const s = document.createElement('style'); s.id = 'hf-css-arch4';
    s.textContent = `
.hfb .hf-arch4-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:7px; overflow:hidden; }
.hfb .hf-arch4-tb > span{ padding:4px 7px; font:500 13.5px/1.3 var(--body); border-top:1px solid var(--hf-grey2); color:var(--ink); overflow-wrap:break-word; }
.hfb .hf-arch4-tb > span.h{ font-weight:800; background:var(--hf-line); color:var(--paper); border-top:0; } .hfb .hf-arch4-tb > span.k{ font-weight:700; background:var(--hf-grey); }
.hf-ar .hf-arch4-tb:not([dir="ltr"]) > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-arch4-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-arch4-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); min-width:0; } .hfb .hf-arch4-two > div:first-child{ border-color:var(--hf-k); }
.hfb .hf-arch4-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:3px; color:var(--ink); } .hfb .hf-arch4-two p{ margin:0; font-size:13.5px; line-height:1.32; color:var(--ink); } .hf-ar .hf-arch4-two p{ line-height:1.52; }
.hfb .hf-arch4-u{ margin:0; white-space:pre-wrap; direction:ltr; text-align:left; font:700 14px/1.5 var(--mono); color:var(--ink); padding:6px 10px; background:var(--hf-grey); border-left:3px solid var(--hf-k); } .hfb .hf-arch4-u b{ color:var(--hf-k); }
.hfb .hf-arch4-ans{ margin:0 0 4px; font-size:13.5px; line-height:1.34; color:var(--ink); direction:ltr; text-align:left; }
.hfb .hf-arch4-pic svg{ display:block; width:100%; max-width:290px; height:auto; margin:0 auto; } .hfb .hf-arch4-ans + .hf-arch4-pic{ margin-top:4px; }
.hfb .hf-arch4-cap{ margin:0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:36px; } .hf-ar .hf-arch4-cap{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; direction:rtl; text-align:right; }
.hfb .hf-arch4-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:7px; background:var(--paper); }
.hfb .hf-arch4-ch{ display:grid; gap:5px; direction:ltr; } .hfb .hf-arch4-ch button{ min-width:0; font:700 13.5px/1.1 var(--body); min-height:34px; padding:3px 4px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-arch4-ch button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); } .hfb .hf-arch4-ch button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); } .hfb .hf-arch4-ch button.on{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-arch4-mem{ display:grid; grid-template-columns:repeat(6, 1fr); gap:3px; direction:ltr; text-align:center; font:600 13px/1.2 var(--mono); color:var(--graphite); } .hfb .hf-arch4-mem b{ display:block; border:1.5px solid var(--hf-line); border-radius:5px; padding:5px 0; color:var(--ink); font-size:14.5px; }
.hfb .hf-arch4-big{ margin:0; text-align:center; direction:ltr; font:800 19px/1.3 var(--mono); color:var(--hf-k); }
`;
    document.head.appendChild(s);
  }

  // the finished exam drawings live in this lecture's visuals: wait for them, and ask for them when no visual has been opened yet
  function Pic({ k }) { const kit = H.K.useKit(), [, tick] = useState(0);
    useEffect(() => { if (window.ACK4) return; const id = setInterval(() => { if (window.ACK4) { clearInterval(id); tick(1); } }, 120); return () => clearInterval(id); }, []);
    const P = window.ACK4 && window.ACK4.Picture;
    return html`<div className="hf-arch4-pic hf-in" dir="ltr">${P ? html`<${P} k=${k} />` : html`<div style=${{ display: 'none' }}><${kit.FigBlock} name="ac-4-draw" nosave=${true} /></div>`}</div>`; }

  // practice: one machine, eight modes. The operand of each mode is worked out here from A, R and the memory
  const G = { A: 40, R: 50, AC: 10, M: { 25: 64, 40: 70, 50: 8, 70: 12, 90: 25, 120: 31 } };
  const GM = (({ A, R, M }) => [
    ['Direct', M[A], `cell ${A}`], ['Register', R, 'R itself'], ['Indirect', M[M[A]], `cell ${A} holds ${M[A]}, cell ${M[A]}`], ['Register indirect', M[R], `cell (R) = ${R}`],
    ['Immediate', A, 'the field itself'], ['Displacement', M[A + R], `${A} + ${R} = ${A + R}, cell ${A + R}`], ['Preindex', M[M[A + R]], `${A} + ${R} = ${A + R}, cell ${A + R} holds ${M[A + R]}, cell ${M[A + R]}`], ['Postindex', M[M[A] + R], `cell ${A} holds ${M[A]}, ${M[A]} + ${R} = ${M[A] + R}, cell ${M[A] + R}`]
  ])(G);
  const GC = GM.map(m => G.AC + m[1]).sort((a, b) => a - b);
  function ModeGame() {
    const ar = useAr(), [k, setK] = H.K.useSlot('mg:k', 0), [pick, setPick] = H.K.useSlot('mg', {}), m = GM[k], a = GC.indexOf(G.AC + m[1]), p = pick[k], right = GM.filter((x, j) => pick[j] != null && GC[pick[j]] === G.AC + x[1]).length;
    const sol = `${m[2]}: operand ${m[1]}<br>AC = ${G.AC} + ${m[1]} = <b>${G.AC + m[1]}</b>`;
    return html`<div className="hf-arch4-game hf-in">
      <div className="hf-arch4-mem">${Object.entries(G.M).map(([c, v]) => html`<span key=${c}><b>${v}</b>${c}</span>`)}</div>
      <p className="hf-arch4-big">A = ${G.A}, R = ${G.R}, AC = ${G.AC}</p>
      <div className="hf-arch4-ch" style=${{ gridTemplateColumns: 'repeat(4, minmax(0,1fr))' }}>${GM.map((x, j) => html`<button key=${j} className=${k === j ? 'on' : ''} aria-pressed=${String(k === j)} onClick=${() => setK(j)}>${j + 1}${pick[j] == null ? '' : GC[pick[j]] === G.AC + x[1] ? ' ✓' : ' ✗'}</button>`)}</div>
      <p className="hf-arch4-cap">${T(ar ? `الـ ADD بطريقة <b>${m[0]}</b>. الـ AC هيبقى كام؟` : `ADD with <b>${m[0]}</b> addressing. What is AC after it?`)}</p>
      <div className="hf-arch4-ch" style=${{ gridTemplateColumns: 'repeat(4, minmax(0,1fr))' }}>${GC.map((v, j) => html`<button key=${j} className=${p == null ? '' : j === a ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p == null && setPick(Object.assign({}, pick, { [k]: j }))}>${v}</button>`)}</div>
      <p className="hf-arch4-cap" style=${{ minHeight: '60px' }}>${p == null ? (ar ? 'اختار إجابة.' : 'Pick an answer.') : T(ar ? (p === a ? 'صح!' : 'مش دي.') + ` <span class="ltr">${sol}</span>` : (p === a ? 'Right. ' : 'Not that one. ') + sol)}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setK((k + 1) % GM.length)}>${ar ? 'اللي بعده' : 'Next one'}</button>${Object.keys(pick).length > 0 && html`<span className="hf-score"><bdi dir="ltr">${right} / ${GM.length}</bdi></span>`}${Object.keys(pick).length > 0 && html`<button className="hf-btn" onClick=${() => { setPick({}); setK(0); }}>${ar ? 'امسح' : 'Clear'}</button>`}</div></div>`;
  }

  H.chapters.arch[4] = {
    title: 'Instruction Sets and Addressing Modes', kicker: 'Chapter 4', run: 'instruction sets and addressing',
    ar: { title: 'الـ Instruction Sets والـ Addressing Modes', kicker: 'الفصل 4', run: 'الـ instructions والـ addressing' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, Code } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(t(en, ar));
      const lec = kit.course.lectures.find(l => l.n === 4), arQ = ((window.AR && window.AR.arch && window.AR.arch.lectures && window.AR.arch.lectures[4]) || {}).quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' questions (with src) and our practice questions (without), found by a piece of their text
      const ask = (id, re, src) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const mq = (id, re) => ask(id, re, true), pq = (id, re) => ask(id, re, false);
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<p className="hf-p small hf-in">${X(en, ar)}</p>`;
      const L2 = s => `<bdi dir="ltr">${s}</bdi>`;
      const TB = ({ cols, rows, head, ltr }) => html`<div className="hf-arch4-tb hf-in" dir=${ltr ? 'ltr' : null} style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-arch4-two hf-in">${[a, b].map((x, i) => html`<div key=${i}><b className="t">${T(x[0])}</b><p>${T(x[1])}</p></div>`)}</div>`;
      const U = (...s) => html`<p className="hf-arch4-u hf-in">${T(s.join('<br>'))}</p>`;
      const Ans = ({ lines }) => html`<div>${lines.map((l, i) => html`<p key=${i} className="hf-arch4-ans">${T(l)}</p>`)}</div>`;
      const fig = (name, en, ar) => html`<${Fig} name=${name} head=${t(en, ar)} />`;
      const Q = (...m) => html`<${Box} kind="exam">${m}</${Box}>`;
      const PQ = (...m) => html`<${Box} kind="exam" title=${t('Practice questions', 'أسئلة تدريب')}>${m}</${Box}>`;
      const W = (title, q, body) => html`<${Box} kind="exam" title=${title}><p className="hf-arch4-ans"><b>${q}</b></p>${body}</${Box}>`;
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('A friend hands you a note. It says <b>300</b>. Is that the money? The number of the locker with the money? Or the number of a locker that holds <b>another</b> locker number?', 'صاحبك اداك ورقة مكتوب فيها <b>300</b>. دي الفلوس نفسها؟ ولا رقم الدولاب اللي فيه الفلوس؟ ولا رقم دولاب جواه رقم دولاب <b>تاني</b>؟')}</${Box}>
          ${S('That is the whole idea of addressing modes: the same number, read in different ways. It is in <b>all six papers</b> we have. (Our story, not the slides\'.)', 'هي دي فكرة الـ addressing modes كلها: نفس الرقم بيتقري بطرق مختلفة. وموجودة في <b>الست امتحانات</b> اللي معانا. (القصة من عندنا مش من السلايدات.)')}
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Draw</b> every mode on paper. The exam says "draw and describe".', '<b>ارسم</b> كل mode على ورقة. الامتحان بيقول ارسم واشرح.')}</span></div>
            <div className="row"><span className="mk">‡</span><span>${X('is not on the slides, or corrects them.', 'معناها إن الكلام مش في السلايدات، أو تصحيح ليها.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('(X) means: what is INSIDE X', 'القوسين معناهم: اللي جوه')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">4</span><span className="t">${A ? html`الفصل الرابع<br/>الـ Instruction Sets` : html`Chapter four<br/>Instruction sets`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Where Is My Number?', 'الرقم بتاعي فين؟')}</${H1}></div>
          <${Talk} who="cpu">${X('"ADD 300". Fine. Add <b>what</b>, exactly?', 'مكتوب اجمع 300. ماشي، بس أجمع <b>إيه</b> بالظبط؟')}</${Talk}>
          <${Talk} who="mem" flip=${true}>${X('Maybe my cell 300? Or the address I keep in there?', 'يمكن المكان رقم 300 عندي؟ ولا العنوان اللي أنا شايلاه جواه؟')}</${Talk}>
          <${P}>${X('You will take an instruction apart, build c = a + b four ways, shift bits, run a skipping loop, and then find one operand in nine different ways.', 'هتفك التعليمة حتة حتة، وتجمع رقمين بأربع طرق، وتزق bits، وتشغّل loop بتنط، وفي الآخر تلاقي الـ operand بتسع طرق.')}</${P}>`),

        page(html`
          <${H1}>${t('The CPU\'s vocabulary', 'قاموس الـ CPU')}</${H1}>
          <${Def}>${X('<b>Instruction set:</b> the complete collection of instructions that are understood by a CPU. It is <b>machine code</b>, in <b>binary</b>, usually represented by <b>assembly codes</b>.', 'الـ <b>instruction set</b>: كل التعليمات اللي الـ CPU بيفهمها. هي <b>machine code</b> بالـ <b>binary</b>، وبنكتبها غالبًا بالـ <b>assembly</b>.')}</${Def}>
          <${H2}>${t('Four elements of an instruction', 'أربع عناصر لكل تعليمة')}</${H2}>
          <${TB} cols="auto 1fr" rows=${A ? [['Opcode', '<b>اعمل كذا</b>: كود binary بيحدد العملية، زي ADD أو I/O'], ['Source operand reference', '<b>على كذا</b>: المدخلات، واحد أو أكتر'], ['Result operand reference', '<b>حط الناتج هنا</b>'], ['Next instruction reference', '<b>لما تخلص اعمل كذا</b>: نجيب التعليمة الجاية منين']] : [['Operation code (opcode)', '<b>Do this.</b> A binary code for the operation (ADD, I/O)'], ['Source operand reference', '<b>To this.</b> One or more inputs of the operation'], ['Result operand reference', '<b>Put the answer here.</b>'], ['Next instruction reference', '<b>When you have done that, do this...</b> Where to fetch the next instruction']]} />
          ${S('<b>Where are the operands?</b> Main memory (or cache), a CPU register, or an I/O device.', 'الـ <b>operands بتبقى فين؟</b> في الـ main memory أو الـ cache، أو CPU register، أو I/O device.')}
          <${Grow} />
          <${Hand}>${t('review question 1: all four, in this order', 'سؤال المراجعة 1: الأربعة بالترتيب')}</${Hand}>`, t('Elements of an instruction', 'عناصر التعليمة')),

        page(html`
          <${H1}>${t('Short names for bit patterns', 'أسامي قصيرة للـ bits')}</${H1}>
          ${S('In machine code each instruction has a <b>unique bit pattern</b>. We write opcodes as abbreviations (the older slides call them <b>mnemonics</b>), and operands too: ADD A,B.', 'في الـ machine code كل تعليمة ليها <b>شكل bits مميز</b>. إحنا بنكتب الـ opcodes اختصارات (السلايدات القديمة بتسميها <b>mnemonics</b>)، والـ operands كمان: <code>ADD A,B</code>.')}
          <${TB} ltr=${true} cols="auto 1fr auto 1fr" rows=${[['ADD', 'Add', '<b>SUB</b>', 'Subtract'], ['MUL', 'Multiply', '<b>DIV</b>', 'Divide'], ['LOAD', 'Load data from memory', '<b>STOR</b>', 'Store data to memory']]} />
          <${H2}>${t('Simple instruction format', 'الـ simple instruction format')}</${H2}>
          ${U('16 bits =', '4 opcode + 6 operand ref.', '         + 6 operand ref.')}
          ${S('So there is room for 2<sup>4</sup> = 16 opcodes, and each reference can name 2<sup>6</sup> = 64 places. ‡', `يعني فيه مكان لعدد ${L2('2<sup>4</sup> = 16')} من الـ opcodes، وكل reference يحدد ${L2('2<sup>6</sup> = 64')} مكان. ‡`)}
          <${Grow} />
          <${Hand}>${t('only 64 places? hold that thought', '64 مكان بس؟ افتكر النقطة دي')}</${Hand}>`, t('How an instruction looks', 'شكل التعليمة')),
        page(fig('ac-4-format', 'Share out the bits', 'وزّع الـ bits')),

        page(html`
          <${H2}>${t('Four instruction types', 'أربع أنواع تعليمات')}</${H2}>
          <${TB} cols="auto 1fr" rows=${A ? [['Data processing', 'تعليمات الحساب والمنطق'], ['Data storage<br>(main memory)', 'نقل البيانات من وإلى الـ registers أو أماكن الـ memory'], ['Data movement<br>(I/O)', 'تعليمات الـ I/O'], ['Program flow control', 'تعليمات الـ test والـ branch']] : [['Data processing', 'arithmetic and logic instructions'], ['Data storage<br>(main memory)', 'movement of data into or out of register and/or memory locations'], ['Data movement<br>(I/O)', 'I/O instructions'], ['Program flow control', 'test and branch instructions']]} />
          <${Talk} who="cpu">${X('Storage is about main memory. Movement is about I/O. Do not swap them.', 'الـ storage يعني الـ main memory. والـ movement يعني الـ I/O. متلخبطش بينهم.')}</${Talk}>
          <${Grow} />
          <${Hand}>${t('review question 2: name each type and what is in it', 'سؤال المراجعة 2: اسم كل نوع وجواه إيه')}</${Hand}>`, t('Instruction types', 'أنواع التعليمات')),
        page(Q(mq('q-next', /"when you have done that, do this/), mq('q-flow', /^Which instruction type contains test and branch/))),

        page(html`
          <${H1}>${t('How many addresses?', 'كام عنوان؟')}</${H1}>
          <${TB} cols="auto 1fr" rows=${A ? [['3', `${L2('<b>a = b + c</b>')}<br>اتنين operands ومكان للناتج. مش منتشر، لأنه محتاج words طويلة جدًا.`], ['2', `${L2('<b>a = a + b</b>')}<br>عنوان واحد operand وناتج مع بعض. التعليمة أقصر، بس محتاجين شغل زيادة وتخزين مؤقت لبعض النتايج.`], ['1', `${L2('<b>AC = AC OP a</b>')}<br>العنوان التاني <b>ضمني</b>، غالبًا الـ <b>accumulator</b>. كان منتشر في الأجهزة القديمة.`], ['0', 'كله ضمني، وبيستخدم <b>stack</b>.']] : [['3', '<b>OP a, b, c: a = b + c</b><br>Two operands and a result. Not common: it needs very long words to hold everything.'], ['2', '<b>OP a, b: a = a + b</b><br>One address doubles as operand and result. Shorter, but some extra work: temporary storage for some results.'], ['1', '<b>OP a: AC = AC OP a</b><br>The second address is <b>implicit</b>, usually a register, the <b>accumulator</b>. Common on early machines.'], ['0', '<b>OP</b><br>All addresses implicit; uses a <b>stack</b>.']]} />
          <${Grow} />
          <${Hand}>${t('implicit = nobody writes it, everybody knows it', 'ضمني = محدش بيكتبه وكله عارفه')}</${Hand}>`, t('3, 2, 1, 0 addresses', 'عدد العناوين')),
        page(fig('ac-4-addr', 'Run c = a + b on each machine', 'شغّل نفس الجمع على كل جهاز')),
        page(html`
          <${H2}>${t('The four programs, on paper', 'الأربع برامج على الورق')}</${H2}>
          <${Code} lines=${[['ADD  c, a, b', '  3 addresses'], ['MOVE c, a', '     2 addresses'], 'ADD  c, b', ['LOAD a', '        1 address'], 'ADD  b', 'STOR c', ['push a', '        0 addresses'], 'push b', 'add', 'pop  c']} />
          ${S('From 3 addresses down to 0, the program grows from <b>1 to 4 instructions</b>. MOVE copies its second operand to the first.', 'من 3 عناوين لصفر، البرنامج كبر من <b>تعليمة واحدة لأربعة</b>. والـ MOVE بتنسخ الـ operand التاني في الأول.')}
          <${Box} kind="watch">${S('push a does name an address. "Zero-address" describes the operation itself, <b>add</b>. ‡', 'الـ <code>push a</code> فيها عنوان فعلًا. كلمة zero-address وصف لتعليمة العملية نفسها: <code>add</code>. ‡')}</${Box}>`),

        page(html`
          <${H1}>${t('More, or fewer?', 'أكتر ولا أقل؟')}</${H1}>
          <${TB} head=${true} cols="84px 1fr 1fr" rows=${A ? [['', 'عناوين أكتر', 'عناوين أقل'], ['التعليمة', 'أعقد', 'أبسط'], ['البرنامج', 'تعليمات <b>أقل</b>', 'تعليمات أكتر'], ['السرعة', 'الـ registers أكتر، والعمليات بينهم أسرع', 'الـ fetch والـ execute لكل تعليمة <b>أسرع</b>']] : [['', 'More addresses', 'Fewer addresses'], ['Each instruction', 'more complex', 'less complex'], ['Program', '<b>fewer</b> instructions', 'more instructions'], ['Speed', 'more registers: inter-register operations are quicker', '<b>faster</b> fetch and execution of instructions']]} />
          <${Grow} />
          <${Hand}>${t('review question 3: each advantage of one is the cost of the other', 'سؤال المراجعة 3: ميزة ده هي عيب التاني')}</${Hand}>`, t('More or fewer addresses', 'عناوين أكتر ولا أقل')),
        page(html`${Q(mq('q-more', /^Which is an advantage of using more addresses/))}${PQ(pq('p-one', /^Which program computes c = a \+ b on a one-address/))}`),

        page(html`
          <${H2}>${t('Four types of operand', 'أربع أنواع operands')}</${H2}>
          <${UL} items=${A ? ['الـ <b>addresses</b>', 'الـ <b>numbers</b>: binary integer أو binary floating point أو decimal', 'الـ <b>characters</b>: نصوص، زي ASCII', 'الـ <b>logical data</b>: يعني bits أو flags'] : ['<b>Addresses</b>', '<b>Numbers:</b> binary integer, binary floating point, decimal', '<b>Characters:</b> text or character strings, ASCII etc.', '<b>Logical data:</b> bits or flags']} />
          ${Q(mq('q-log', /^Which operand type covers bits or flags/))}`, t('Types of operand', 'أنواع الـ operands')),

        page(html`
          <${H1}>${t('Seven kinds of work', 'سبع أنواع شغل')}</${H1}>
          ${S('The number of <b>opcodes</b> varies widely from machine to machine, but the same general <b>types of operations</b> are found on all of them:', 'عدد الـ <b>opcodes</b> بيختلف من جهاز للتاني، بس <b>أنواع العمليات</b> العامة واحدة في كل الأجهزة:')}
          ${U('1 data transfer', '2 arithmetic', '3 logical', '4 conversion', '5 I/O', '6 system control', '7 transfer of control')}
          <${Box} kind="watch">${S('<b>Data transfer</b> moves data. <b>Transfer of control</b> moves the program somewhere else. First and last in the list.', 'الـ <b>data transfer</b> بينقل بيانات. والـ <b>transfer of control</b> بينقل البرنامج نفسه لمكان تاني. واحد أول القايمة والتاني آخرها.')}</${Box}>
          <${Grow} />
          <${Hand}>${t('review question 5', 'سؤال المراجعة 5')}</${Hand}>`, t('Types of operation', 'أنواع العمليات')),
        page(html`
          <${H2}>${t('1. Data transfer', 'النوع الأول: data transfer')}</${H2}>
          ${S('Must specify the <b>source</b>, the <b>destination</b> and the <b>amount of data</b>.', 'لازم يحدد <b>المصدر</b>، و<b>المكان اللي رايحله</b>، و<b>كمية البيانات</b>.')}
          <${Two} a=${[t('IBM 370', 'جهاز IBM 370'), t('<b>Different instructions</b> for different movements.', '<b>تعليمة لكل نوع نقل</b>.')]} b=${[t('VAX', 'جهاز VAX'), t('<b>One instruction</b>, different addresses: the operand itself says register or memory.', '<b>تعليمة واحدة</b>، والـ operand نفسه بيقول register ولا memory.')]} />
          ${S('The movements are four:', 'أنواع النقل أربعة:')}
          ${U('register to register', 'register to memory', 'memory to register', 'memory to memory')}
          <${Box} kind="brain">${S('Which of the two machines needs fewer different opcodes for moving data?', 'أنهي جهاز محتاج opcodes أقل عشان ينقل البيانات؟')}
            <${Reveal} id="r-vax">${S('The VAX: one move instruction, and the operands say where the data is.', 'الـ VAX: تعليمة نقل واحدة، والـ operands بتقول البيانات فين.')}</${Reveal}></${Box}>`, t('Data transfer', 'الـ data transfer')),
        page(html`
          <${H2}>${t('2. Arithmetic', 'النوع التاني: arithmetic')}</${H2}>
          ${S('Add, subtract, multiply, divide, for <b>signed integer (fixed-point)</b> and <b>floating-point</b> numbers. And four with a <b>single operand</b>:', 'جمع وطرح وضرب وقسمة، للـ <b>signed integers (fixed-point)</b> والـ <b>floating-point</b>. وأربعة بـ <b>operand واحد</b>:')}
          <${Match} id="m-ar" left=${['Absolute', 'Negate', 'Increment', 'Decrement']} right=${A ? ['زود 1', 'اعكس الإشارة', 'نقص 1', 'القيمة المطلقة']: ['Add 1', 'Change the sign', 'Subtract 1', 'Drop the sign']} answer=${[3, 1, 0, 2]} />
          <${Grow} />
          <${Hand}>${t('one operand is enough for these four', 'رقم واحد كفاية للأربعة دول')}</${Hand}>`, t('Arithmetic', 'العمليات الحسابية')),

        page(html`
          <${H1}>${t('3. Logical: push the bits', 'النوع التالت: زق الـ bits')}</${H1}>
          ${S('Bitwise operations: <b>AND, OR, NOT</b>. And then three ways to move a word sideways:', 'عمليات على الـ bits: <b>AND و OR و NOT</b>. وبعدين تلات طرق نزق بيها الـ word:')}
          <${TB} cols="auto 1fr" rows=${A ? [['Logical shift', 'الـ bit اللي بيخرج <b>بيضيع</b>، ومن الناحية التانية بيدخل <b>صفر</b>. مفيد لعزل جزء من الـ word.'], ['Arithmetic shift', 'البيانات رقم <b>بإشارة</b>، والـ <b>sign bit مش بيتحرك</b>.'], ['Rotate (cyclic)', 'بيحافظ على <b>كل</b> الـ bits: اللي يخرج من ناحية يدخل من التانية.']] : [['Logical shift', 'The bit shifted out is <b>lost</b>; a <b>0 is shifted in</b> at the other end. Useful for isolating fields within a word.'], ['Arithmetic shift', 'The data is a <b>signed integer</b>. The <b>sign bit is not shifted</b>.'], ['Rotate (cyclic)', 'Preserves <b>all</b> of the bits: the one that leaves one end enters at the other.']]} />
          ${S('One use of rotate: bring each bit in turn to the leftmost place, and identify it by testing the sign.', 'من استخدامات الـ rotate: نجيب كل bit بالدور لأقصى الشمال، ونعرفه من اختبار الإشارة.')}
          <${Grow} />
          <${Hand}>${t('rotate: nobody gets lost', 'في الـ rotate محدش بيضيع')}</${Hand}>`, t('Shift and rotate', 'الـ shift والـ rotate')),
        page(html`
          <${H2}>${t('The arithmetic shift does maths', 'الـ arithmetic shift بيحسب')}</${H2}>
          <${Two} a=${[t('Right: ÷ 2', 'يمين: قسمة على 2'), t('The sign bit is <b>replicated</b> to its right. Truncation for odd numbers.', 'الـ sign bit <b>بيتكرر</b> على يمينه. والرقم الفردي بيتقص كسره.')]} b=${[t('Left: × 2', 'شمال: ضرب في 2'), t('All bits <b>but the sign bit</b> shift left. True when there is <b>no overflow</b>.', 'كل الـ bits بتتزق <b>ما عدا الـ sign bit</b>. وده صح لو <b>مفيش overflow</b>.')]} />
          ${U('11110100 = -12', 'right 1: 11111010 = -6', 'left 1:  11101000 = -24')}
          <${Box} kind="watch">${S('<b>Review question 6, the difference:</b> logical moves every bit and fills with 0. Arithmetic keeps the sign bit, and on a right shift fills with copies of it, so the sign stays correct.', '<b>سؤال المراجعة 6، الفرق:</b> الـ logical بيحرك كل الـ bits ويملا أصفار. الـ arithmetic بيثبت الـ sign bit، وفي اليمين بيملا بنسخ منه، فالإشارة بتفضل صح.')}</${Box}>`, t('Arithmetic shift', 'الـ arithmetic shift')),
        page(fig('ac-4-shift', 'The shift bench', 'جرّب الـ shift بإيدك')),
        page(html`
          <${H2}>${t('The slide example: 10100110 by 3', 'مثال السلايد بـ 3 bits')}</${H2}>
          <${TB} ltr=${true} head=${true} cols="1fr auto auto" rows=${[['10100110', 'right 3', 'left 3'], ['Logical', '<code>00010100</code>', '<code>00110000</code>'], ['Arithmetic', '<code>11110100</code>', '<code>10110000</code>'], ['Rotate', '<code>11010100</code>', '<code>00110101</code>']]} />
          <${Box} kind="pencil">${S('Now you: <b>10010110</b> by <b>2</b> bits, all six results. (Our example.)', `دورك: ${L2('<b>10010110</b>')} بـ <b>2</b> bits، والست نتايج كلها. (مثال من عندنا.)`)}
            <${Reveal} id="r-sh"><${TB} ltr=${true} head=${true} cols="1fr auto auto" rows=${[['10010110', 'right 2', 'left 2'], ['Logical', '<code>00100101</code>', '<code>01011000</code>'], ['Arithmetic', '<code>11100101</code>', '<code>11011000</code>'], ['Rotate', '<code>10100101</code>', '<code>01011010</code>']]} /></${Reveal}></${Box}>
          <${Grow} />
          <${Hand}>${t('count your bits: always 8', 'عد الـ bits: دايمًا 8')}</${Hand}>`),
        page(Q(mq('q-lr', /^10100110 is shifted with a logical right/), mq('q-al', /^10100110 is shifted with an arithmetic left/))),

        page(html`
          <${H1}>${t('4, 5 and 6', 'الأنواع 4 و5 و6')}</${H1}>
          <${TB} cols="auto 1fr" rows=${A ? [['Conversion', 'بيغير شكل البيانات أو بيشتغل عليه. مثال: من decimal لـ binary.'], ['Input / output', 'تلات طرق: تعليمات <b>مخصوصة</b>، أو تعليمات نقل البيانات العادية (<b>memory mapped</b>)، أو controller منفصل (<b>DMA</b>).'], ['System control', 'مبتتنفذش غير والـ processor في <b>privileged state</b>، أو برنامج في منطقة مميزة من الـ memory. <b>محجوزة للـ operating system</b>.']] : [['Conversion', 'Changes the format of data, or operates on it. Example: decimal to binary.'], ['Input / output', '<b>Specific instructions</b>, or data movement instructions (<b>memory mapped</b>), or a separate controller (<b>DMA</b>).'], ['System control', 'Executed only while the processor is in a <b>privileged state</b>, or running a program in a special privileged area of memory. <b>Reserved for the operating system</b>.']]} />
          <${Talk} who="os">${X('Privileged instructions? Those are mine. Users, hands off.', 'تعليمات privileged؟ دي بتاعتي أنا. المستخدمين ميقربوش.')}</${Talk}>`, t('Conversion, I/O, control', 'الـ conversion والـ I/O')),
        page(html`${PQ(pq('p-map', /memory mapped I\/O/), pq('p-priv', /^Which instructions can be executed only while the processor/))}`),
        page(html`
          <${H1}>${t('7. Transfer of control', 'النوع السابع: transfer of control')}</${H1}>
          <${UL} items=${A ? ['الـ <b>branch</b>: روح لـ x لو الناتج صفر', 'الـ <b>skip</b>: زود 1 ونط لو صفر', 'الـ <b>subroutine (procedure) call</b>', 'الـ <b>interrupt call</b>'] : ['<b>Branch:</b> branch to x if result is zero', '<b>Skip:</b> increment and skip if zero', '<b>Subroutine (procedure) call</b>', '<b>Interrupt call</b>']} />
          <${Code} lines=${['xxxx  ...', '      ISZ    Register1', '      Branch xxxx', '      ADD    A']} />
          ${S('ISZ adds 1 to Register1. <b>Not zero:</b> Branch is executed, back to the loop. <b>Zero:</b> the branch is skipped and ADD A runs.', 'الـ <code>ISZ</code> بتزود 1 على Register1. لو الناتج <b>مش صفر</b>: الـ Branch بيتنفذ ونرجع للـ loop. لو <b>صفر</b>: بننط الـ Branch وننفذ <code>ADD A</code>.')}
          ${S('Start at -3: it becomes -2, -1, 0. The branch is taken <b>twice</b> and skipped the third time. ‡', `لو بدأ بـ ${L2('-3')} هيبقى ${L2('-2')} وبعدين ${L2('-1')} وبعدين 0. الـ branch بيتنفذ <b>مرتين</b> ويتنط في التالتة. ‡`)}`, t('Transfer of control', 'الـ transfer of control')),
        page(fig('ac-4-isz', 'Run the skipping loop', 'شغّل الـ loop اللي بتنط')),

        page(html`
          <${H1}>${t('A small field, a big memory', 'خانة صغيرة و memory كبيرة')}</${H1}>
          ${S('The address field in an instruction is <b>relatively small</b>, but we want to reference a <b>large range of locations</b> in main memory. So a variety of addressing techniques is used:', 'الـ address field في التعليمة <b>صغير</b>، وإحنا عايزين نوصل لأماكن <b>كتير</b> في الـ main memory. عشان كده فيه كذا طريقة:')}
          ${U('1 immediate    2 direct', '3 indirect     4 register', '5 register indirect', '6 displacement (indexed)', '7 stack')}
          <${TB} cols="auto 1fr" rows=${A ? [['A', 'اللي مكتوب في الـ address field'], ['R', 'الـ register المكتوب في التعليمة'], ['EA', 'الـ <b>effective address</b>: المكان الحقيقي للـ operand'], ['(X)', '<b>اللي جوه</b> X']] : [['A', 'content of the address field'], ['R', 'the register named in the instruction'], ['EA', '<b>effective address</b>: the real place of the operand'], ['(X)', '<b>the contents of</b> X']]} />
          <${Grow} />
          <${Hand}>${t('each pair of ( ) = go and look inside', 'كل قوسين = روح بص جوه')}</${Hand}>`, t('Why addressing modes', 'ليه addressing modes')),

        page(html`
          <${H1}>${t('1. Immediate: it is right here', 'الـ immediate: الرقم قدامك')}</${H1}>
          <${Def}>${X('The operand is <b>part of the instruction</b>: operand = address field.', 'الـ operand نفسه <b>جزء من التعليمة</b>: مكتوب في الـ address field.')}</${Def}>
          <${Pic} k=${0} />
          ${S('<b>ADD 5</b> adds 5 to the contents of the accumulator. 5 is the operand.', 'تعليمة <code>ADD 5</code> بتجمع 5 على اللي في الـ accumulator. والـ 5 هي الـ operand.')}
          <${Two} a=${[t('Advantages', 'المميزات'), t('<b>No memory reference</b> to fetch data; <b>fast</b>.', '<b>مفيش memory reference</b> عشان البيانات، و<b>سريع</b>.')]} b=${[t('Disadvantage', 'العيب'), t('<b>Limited range</b>: the number must fit in the address field.', '<b>مدى محدود</b>: الرقم لازم يدخل في الـ address field.')]} />
          <${Grow} />
          <${Hand}>${t('the note IS the money', 'الورقة هي الفلوس نفسها')}</${Hand}>`, t('Immediate', 'الـ immediate')),

        page(html`
          <${H1}>${t('2. Direct: one arrow', 'الـ direct: سهم واحد')}</${H1}>
          <${Def}>${X('The address field contains the <b>address of the operand</b>: EA = A.', `الـ address field فيه <b>عنوان الـ operand</b>: ${L2('EA = A')}.`)}</${Def}>
          <${Pic} k=${1} />
          ${S('<b>ADD A</b> adds the contents of cell A to the accumulator: look in memory at address A.', 'تعليمة <code>ADD A</code> بتروح للمكان A في الـ memory وتجمع اللي فيه على الـ accumulator.')}
          <${Two} a=${[t('Advantages', 'المميزات'), t('<b>Single memory reference</b>; no additional calculations to work out the EA.', '<b>زيارة واحدة</b> للـ memory، ومفيش حسابات عشان نطلع الـ EA.')]} b=${[t('Disadvantage', 'العيب'), t('<b>Limited address space.</b>', '<b>الـ address space محدود.</b>')]} />`, t('Direct', 'الـ direct')),
        page(html`
          <${H1}>${t('3. Indirect: ask, then go', 'الـ indirect: اسأل وبعدين روح')}</${H1}>
          <${Def}>${X('Cell A contains the <b>address of (pointer to) the operand</b>: EA = (A). Look in A, find an address, look there.', `المكان A جواه <b>عنوان الـ operand</b> (pointer): ${L2('EA = (A)')}. بص في A هتلاقي عنوان، روح له.`)}</${Def}>
          <${Pic} k=${2} />
          <${Two} a=${[t('Advantages', 'المميزات'), t('<b>Large address space</b>, 2<sup>n</sup>, n = word length. May be nested, multilevel, cascaded.', `<b>الـ address space كبير</b>: ${L2('2<sup>n</sup>')} والـ n طول الـ word. وممكن يبقى nested أو multilevel.`)]} b=${[t('Disadvantage', 'العيب'), t('<b>Multiple memory accesses</b> to find the operand, hence <b>slower</b>.', '<b>كذا زيارة للـ memory</b> عشان نلاقي الـ operand، فهو <b>أبطأ</b>.')]} />`, t('Indirect', 'الـ indirect')),
        page(html`
          <${H2}>${t('Pointers to pointers', 'عنوان جواه عنوان')}</${H2}>
          ${S('<b>ADD (A)</b> adds the contents of the cell pointed to by the contents of A to the accumulator. Nested, it can go on:', 'تعليمة <code>ADD (A)</code> بتجمع اللي في المكان اللي A بيشاور عليه. وممكن تكمل كده:')}
          ${U('EA = (((A)))')}
          <${Box} kind="brain">${S('How many memory accesses to get the operand with EA = (((A)))?', `كام زيارة للـ memory عشان نجيب الـ operand مع ${L2('EA = (((A)))')}؟`)}
            <${Reveal} id="r-nest">${S('<b>4.</b> Three reads give the EA, one for each pair of brackets. The fourth reads the operand.', '<b>أربعة.</b> تلات زيارات عشان نطلع الـ EA، واحدة لكل قوسين. والرابعة تجيب الـ operand.')}</${Reveal}></${Box}>
          <${Box} kind="watch">${S('Drawing indirect: the second arrow stays in the <b>same memory</b>. Do not draw a second memory.', 'في رسمة الـ indirect: السهم التاني في <b>نفس الـ memory</b>. متترسمش memory تانية.')}</${Box}>`),
        page(Q(mq('q-imm', /no memory reference to fetch data in\s*$/), mq('q-ind', /single memory reference to access data in Indirect/))),

        page(html`
          <${H1}>${t('4. Register: like direct, but closer', 'الـ register: زي الـ direct بس أقرب')}</${H1}>
          <${Def}>${X('The operand is held <b>in the register</b> named in the address field: EA = R.', `الـ operand موجود <b>جوه الـ register</b> المكتوب في الـ address field: ${L2('EA = R')}.`)}</${Def}>
          <${Pic} k=${3} />
          <${Two} a=${[t('Advantages', 'المميزات'), t('<b>No memory access</b>, very fast execution, very small address field.', '<b>مفيش memory access</b>، تنفيذ سريع جدًا، و address field صغير جدًا.')]} b=${[t('Disadvantage', 'العيب'), t('<b>Very limited</b> address space.', '<b>الـ address space محدود جدًا.</b>')]} />
          ${S('Few registers, so a small field: shorter instructions and faster fetch.', 'عدد الـ registers قليل، فالخانة صغيرة: تعليمة أقصر و fetch أسرع.')}`, t('Register', 'الـ register')),
        page(html`
          <${H2}>${t('Help the compiler', 'ساعد الـ compiler')}</${H2}>
          ${S('Multiple registers help performance, but this requires <b>good assembly programming or compiler writing</b>. In C you can ask for one:', 'كترة الـ registers بتحسن الأداء، بس محتاجة <b>برمجة assembly شاطرة أو compiler مكتوب كويس</b>. وفي C تقدر تطلب واحد:')}
          <${Code} lines=${['register int a;']} />
          ${PQ(pq('p-reg', /^In register addressing the operand is in the memory cell/))}`),
        page(html`
          <${H1}>${t('5. Register indirect', 'الـ register indirect')}</${H1}>
          <${Def}>${X('The operand is in the <b>memory cell pointed to by the contents of register R</b>: EA = (R).', `الـ operand في <b>مكان الـ memory اللي الـ register بيشاور عليه</b>: ${L2('EA = (R)')}.`)}</${Def}>
          <${Pic} k=${4} />
          <${Two} a=${[t('Advantages', 'المميزات'), t('<b>Large address space</b> (2<sup>n</sup>). <b>One fewer memory access</b> than indirect.', `<b>الـ address space كبير</b> ${L2('(2<sup>n</sup>)')}. و<b>أقل من الـ indirect بزيارة</b>.`)]} b=${[t('Disadvantage', 'العيب'), t('Still <b>one memory reference</b> for the operand.', 'لسه محتاج <b>زيارة واحدة</b> للـ memory.')]} />`, t('Register indirect', 'الـ register indirect')),

        page(html`
          <${Fireside} sub=${t("Tonight's talk: Indirect and Register Indirect", 'كلام الليلة: الـ Indirect والـ Register Indirect')} />
          <${Chat} names=${['(A)', '(R)']} lines=${A ? [
            [0, 'إحنا الاتنين شايلين pointer. إيه الفرق؟'], [1, 'مكان الـ pointer. إنت شايله في الـ memory، وأنا في register.'], [0, 'وده يفرق؟'], [1, 'إنت بتزور الـ memory مرتين. أنا مرة واحدة بس.'], [0, 'بس أنا ممكن أبقى nested.'], [1, 'وكل مستوى زيادة بزيارة زيادة.']
          ] : [
            [0, 'We both keep a pointer. What is the difference?'], [1, 'Where we keep it. Yours is in memory, mine in a register.'], [0, 'Does it matter?'], [1, 'You visit memory twice. I go once.'], [0, 'But I can be nested.'], [1, 'And every level costs you one more visit.']
          ]} />
          <${Grow} />
          <${Hand}>${t('in the drawing: (R) needs two boxes, registers AND memory', 'في الرسم: الـ register indirect محتاج registers وكمان memory')}</${Hand}>`),

        page(html`
          <${H1}>${t('6. Displacement: add first', 'الـ displacement: اجمع الأول')}</${H1}>
          <${Def}>${X('EA = A + (R). The address field holds <b>two values</b>: A = base value and R = register that holds the displacement, <b>or vice versa</b>.', `العنوان ${L2('EA = A + (R)')}. الـ address field فيه <b>قيمتين</b>: A هي الـ base و R فيه الـ displacement، <b>أو العكس</b>.`)}</${Def}>
          <${Pic} k=${5} />
          ${S('Three fields: opcode, R, A. The contents of R and the value A enter an <b>adder</b>; its output points to the operand. (The slide labels the register cell "pointer to operand".)', 'تلات خانات: opcode و R و A. اللي جوه R مع قيمة A يدخلوا على <b>جمع</b>، والناتج بيشاور على الـ operand. (السلايد كاتبة على خانة الـ register: pointer to operand.)')}
          ${S('<b>+</b> flexible: change R and the same instruction reaches another place. <b>−</b> an addition is needed. ‡', 'الميزة: <b>مرن</b>، غيّر R ونفس التعليمة توصل لمكان تاني. العيب: محتاج <b>عملية جمع</b>. ‡')}`, t('Displacement', 'الـ displacement')),
        page(html`
          <${H2}>${t('One formula, three uses', 'معادلة واحدة وتلات استخدامات')}</${H2}>
          <${TB} head=${true} cols="auto 1fr 1fr" rows=${A ? [['الاستخدام', 'الـ A فيها', 'الـ register فيه'], ['Relative', 'الـ displacement', 'الـ PC: المكان الحالي'], ['Base-register', 'الـ displacement', 'الـ base address'], ['Indexing', 'الـ base address', 'الـ displacement (index)']] : [['Use', 'A holds', 'Register holds'], ['Relative', 'displacement', 'PC: current location'], ['Base-register', 'displacement', 'base address'], ['Indexing', 'base address', 'displacement (index)']]} />
          ${S('<b>Relative, EA = A + (PC):</b> get the operand from A cells away from the current location.', `الـ <b>relative</b> ${L2('EA = A + (PC)')}: الـ operand بعيد A خانات عن المكان الحالي.`)}
          ${S('<b>Indexing</b> is good for accessing arrays: EA = A + R, then R++. Array at 500: R = 0, 1, 2 gives 500, 501, 502 (our numbers).', `الـ <b>indexing</b> ممتاز للـ arrays: نحسب العنوان وبعدين ${L2('R++')}. لو الـ array بدايته 500: مع R بـ 0 ثم 1 ثم 2 العنوان 500 ثم 501 ثم 502 (أرقام من عندنا).`)}
          <${Box} kind="watch">${S('The slide writes A + R. It means the <b>contents</b> of R: A + (R).', `السلايد كاتبة ${L2('A + R')} وتقصد <b>اللي جوه</b> R: ${L2('A + (R)')}.`)}</${Box}>`, t('Three uses of A + (R)', 'تلات استخدامات')),
        page(fig('ac-4-disp', 'Walk over the cells', 'امشي على الخانات')),
        page(Q(mq('q-rel', /^In relative addressing, a form of displacement/))),
        page(html`${PQ(pq('p-base', /^In base-register addressing, what do A and R hold/))}`),

        page(html`
          <${H1}>${t('7. Stack: no address at all', 'الـ stack: من غير عنوان خالص')}</${H1}>
          <${Def}>${X('The operand is <b>(implicitly) on top of the stack</b>.', 'الـ operand <b>ضمنيًا على قمة الـ stack</b>.')}</${Def}>
          <${Pic} k=${6} />
          ${S('<b>ADD</b> pops the top two items from the stack and adds them. The result is pushed back, so it is the new top. ‡', 'تعليمة <code>ADD</code> بتاخد أول اتنين من فوق وتجمعهم. والناتج بيرجع على القمة. ‡')}
          <${Two} a=${[t('Advantage ‡', 'الميزة ‡'), t('No address in the instruction: it is short.', 'مفيش عنوان في التعليمة، فهي قصيرة.')]} b=${[t('Disadvantage ‡', 'العيب ‡'), t('Only the top of the stack can be used.', 'مبنوصلش غير لقمة الـ stack.')]} />`, t('Stack', 'الـ stack')),

        page(html`
          <${H1}>${t('Add, then follow', 'اجمع وبعدين امشي وراه')}</${H1}>
          ${S('<b>Review question 8:</b> draw the diagram for EA = (A + (R)). The older slides call it <b>preindex</b>: the index is added <b>before</b> the indirection.', `<b>سؤال المراجعة 8:</b> ارسم ${L2('EA = (A + (R))')}. السلايدات القديمة بتسميه <b>preindex</b>: الجمع بيحصل <b>قبل</b> ما نروح للـ pointer.`)}
          <${Pic} k=${7} />
          ${S('The sum is the address of a cell that holds a <b>pointer</b>. Follow it to the operand. Two memory accesses.', 'الناتج عنوان مكان جواه <b>pointer</b>. امشي وراه للـ operand. يعني زيارتين للـ memory.')}`, t('Preindex', 'الـ preindex')),
        page(html`
          <${H1}>${t('Follow, then add', 'امشي وراه وبعدين اجمع')}</${H1}>
          ${S('<b>Older slides only: postindex</b>, EA = (A) + (R). First read the pointer in cell A, <b>then</b> add the contents of R to it. Both drawings were given as homework.', `<b>في السلايدات القديمة بس: الـ postindex</b> ${L2('EA = (A) + (R)')}. اقرا الـ pointer من A الأول، <b>وبعدين</b> اجمع عليه اللي في R. الرسمتين كانوا homework.`)}
          <${Pic} k=${8} />
          ${S('Two memory accesses here too: one for the pointer, one for the operand.', 'هنا برضه زيارتين: واحدة للـ pointer وواحدة للـ operand.')}
          <${Grow} />
          <${Hand}>${t('pre = add before the pointer, post = add after it', 'كلمة pre: الجمع قبل الـ pointer. و post: بعده')}</${Hand}>`, t('Postindex', 'الـ postindex')),

        page(html`
          <${H1}>${t('One set of numbers', 'نفس الأرقام للكل')}</${H1}>
          ${S('Our numbers, decimal. The instruction holds A, register R and the PC are given:', 'أرقام من عندنا بالعشري. الـ A في التعليمة، والـ R والـ PC معطيين:')}
          ${U('A = 300   R = 120   PC = 205')}
          <${TB} ltr=${true} cols="1fr 1fr 1fr 1fr" rows=${[['120', '88', '<b>300</b>', '450'], ['420', '640', '<b>450</b>', '17'], ['505', '33', '<b>570</b>', '61'], ['640', '75', '', '']]} />
          <${Box} kind="brain">${S('Direct and indirect both start at cell 300. Which operand does each one take?', 'الـ direct والـ indirect الاتنين بيبدأوا من المكان 300. كل واحد هياخد أنهي operand؟')}
            <${Reveal} id="r-di">${S('Direct stops there and takes <b>450</b> as the number. Indirect treats 450 as an address and takes <b>17</b>.', 'الـ direct بيقف هناك وياخد <b>450</b> كرقم. الـ indirect بيعتبر 450 عنوان وياخد <b>17</b>.')}</${Reveal}></${Box}>
          <${Grow} />
          <${Hand}>${t('left: the address. right: what is inside', 'على الشمال العنوان، وجنبه اللي جواه')}</${Hand}>`, t('All modes, one example', 'كل الـ modes بمثال واحد')),
        page(fig('ac-4-modes', 'Follow the arrows', 'امشي مع الأسهم')),
        page(html`
          <${H2}>${t('What each mode found', 'كل mode لقى إيه')}</${H2}>
          <${TB} ltr=${true} head=${true} cols="auto 1fr auto" rows=${[['Mode', 'EA', 'Operand'], ['Immediate', 'none', '300'], ['Direct', 'A = 300', '450'], ['Indirect', '(A) = 450', '17'], ['Register', 'R', '120'], ['Register indirect', '(R) = 120', '88'], ['Displacement', 'A + (R) = 420', '640'], ['Relative', 'A + (PC) = 505', '33'], ['Preindex', '(A + (R)) = 640', '75'], ['Postindex', '(A) + (R) = 570', '61']]} />
          ${S('Relative: we take PC = 205 as given. In a real machine the PC has already been incremented when the EA is computed. ‡', 'في الـ relative خدنا الـ PC زي ما هو معطى. في الجهاز الحقيقي بيكون زاد قبل حساب الـ EA. ‡')}`),
        page(html`
          <${H2}>${t('How many memory references?', 'كام زيارة للـ memory؟')}</${H2}>
          ${S('Only the ones needed to get the operand. 0, 1 or 2?', 'بنعد الزيارات اللي عشان الـ operand بس. صفر ولا 1 ولا 2؟')}
          <${Sort} id="s-ref" bins=${[['0', '0'], ['1', '1'], ['2', '2']]} items=${[['Direct', 1], ['Immediate', 0], ['Indirect', 2], ['Register', 0], ['Register indirect', 1], ['Displacement', 1], ['Preindex', 2]]} />
          <${Grow} />
          <${Hand}>${t('nested indirect: more than 2', 'الـ indirect لو nested: أكتر من 2')}</${Hand}>`),
        page(html`
          <${H2}>${t('Your turn: ADD, eight ways', 'دورك: نفس الـ ADD بتمن طرق')}</${H2}>
          <${ModeGame} />`),
        page(html`${Q(mq('q-ri', /fetch data in Register Indirect Addressing/))}
          <${Box} kind="brain">${S('Opcode 4 bits, address field 12 bits, words of 16 bits. How many cells can direct and indirect reach?', 'الـ opcode 4 bits، والـ address field 12 bits، والـ word 16 bits. الـ direct والـ indirect يوصلوا لكام مكان؟')}
            <${Reveal} id="r-reach">${U('direct:   2<sup>12</sup> = 4096', 'indirect: 2<sup>16</sup> = 65,536')}${S('Direct is limited by the field, indirect by the word length.', 'الـ direct محكوم بحجم الخانة، والـ indirect بطول الـ word.')}</${Reveal}></${Box}>`),

        page(html`
          <${H1}>${t('"Draw and describe"', 'سؤال: ارسم واشرح')}</${H1}>
          <${UL} items=${A ? ['مربع <b>التعليمة</b> بخاناته', 'الـ <b>memory</b> أو الـ <b>registers</b> ومعاهم الأسهم', 'معادلة الـ <b>EA</b>', '<b>مثال</b>', '<b>المميزات والعيوب</b>'] : ['the <b>instruction box</b> with its fields', 'the <b>memory and/or the registers</b> with the arrows', '<b>EA = ...</b>', 'an <b>example</b>', '<b>advantages and disadvantages</b>']} />
          <${H2}>${t('What each paper asked', 'كل امتحان سأل في إيه')}</${H2}>
          <${TB} ltr=${true} cols="auto 1fr" rows=${[['Final Summer 2024/25', 'immediate, direct, indirect'], ['Final 2024/25', 'direct, indirect'], ['Final 2023/24, 2nd term', 'direct, register indirect'], ['Final 2023/24, 1st term', 'immediate, indirect, register'], ['Midterm 2023/24 A', 'direct, register indirect'], ['Midterm 2023/24 B', 'immediate, indirect']]} />
          <${Grow} />
          <${Hand}>${t('five modes cover all six papers', 'خمس modes غطوا الست امتحانات')}</${Hand}>`, t('Exam corner', 'ركن الامتحان')),
        page(fig('ac-4-draw', 'Draw it part by part', 'ارسمها حتة حتة')),
        page(html`
          <${H2}>${t('The table to memorise', 'الجدول اللي يتحفظ')}</${H2}>
          <${TB} head=${true} cols="auto 1fr 1fr" rows=${A ? [['Mode', 'المميزات', 'العيوب'], ['Immediate', 'مفيش memory reference، سريع', 'مدى محدود'], ['Direct', 'زيارة واحدة، مفيش حساب للـ EA', 'مساحة محدودة'], ['Indirect', 'مساحة كبيرة، ممكن nested', 'كذا زيارة، أبطأ'], ['Register', 'مفيش memory access، سريع جدًا', 'مساحة محدودة جدًا'], ['Register indirect', 'مساحة كبيرة، أقل من الـ indirect بزيارة', 'لسه زيارة واحدة'], ['Displacement', 'مرن ‡، كويس للـ arrays', 'محتاج جمع ‡'], ['Stack', 'مفيش address field ‡', 'القمة بس ‡']] : [['Mode', 'Pros', 'Cons'], ['Immediate', 'No memory reference; fast', 'Limited range'], ['Direct', 'Single memory reference; no calculation', 'Limited address space'], ['Indirect', 'Large address space (2<sup>n</sup>); nested', 'Multiple memory accesses, slower'], ['Register', 'No memory access; very fast', 'Very limited address space'], ['Register indirect', 'Large address space; one access less than indirect', 'Still one memory access'], ['Displacement', 'Flexible ‡; good for arrays', 'An addition is needed ‡'], ['Stack', 'No address field ‡', 'Only the top of the stack ‡']]} />`, t('Advantages and disadvantages', 'المميزات والعيوب')),
        page(W(t('Written, Final Summer 2024/25, 10 marks', 'مقالي، فاينل صيف 2024/25، 10 درجات'), 'Describe the advantages and disadvantages of the immediate, direct, and indirect addressing modes.', html`
            <${Reveal} id="w-adv"><${Ans} lines=${['<b>1. Immediate</b> (operand = address field, ADD 5)<br>+ no memory reference to fetch data; fast<br>− limited range: the operand must fit in the address field', '<b>2. Direct</b> (EA = A, ADD A)<br>+ a single memory reference to access data; no additional calculations to work out the effective address<br>− limited address space: the address field is small', '<b>3. Indirect</b> (EA = (A), ADD (A))<br>+ large address space, 2<sup>n</sup>, n = word length; may be nested, multilevel or cascaded<br>− multiple memory accesses to find the operand, hence slower']} /></${Reveal}>`)),
        page(html`${W(t('Written, Final 2024/25', 'مقالي، فاينل 2024/25'), 'Draw and describe: a. Direct. b. Indirect.', html`
            <${Reveal} id="w-di"><${Ans} lines=${['<b>a. Direct:</b> EA = A. The address field contains the address of the operand. ADD A. Single memory reference, no calculations; limited address space. (Drawing: one arrow, on the direct page.)', '<b>b. Indirect:</b> EA = (A). Cell A contains a pointer to the operand. ADD (A). Large address space 2<sup>n</sup>, may be nested; multiple accesses, slower.']} /><${Pic} k=${2} /></${Reveal}>`)}`),
        page(html`${W(t('Written, Final 2023/24 (2nd term) and Midterm A', 'مقالي، فاينل 2023/24 (الترم التاني) وميدتيرم A'), 'Direct and register indirect addressing modes.', html`
            <${Reveal} id="w-dr"><${Ans} lines=${['<b>Direct:</b> EA = A. One arrow from A to the operand in memory. Single memory reference; limited address space.', '<b>Register indirect:</b> EA = (R). The operand is in the memory cell pointed to by the contents of R. Large address space 2<sup>n</sup>; one fewer memory access than indirect.']} /><${Pic} k=${4} /></${Reveal}>`)}`),
        page(html`${W(t('Written, Final 2023/24 (1st term), 10 marks', 'مقالي، فاينل 2023/24 (الترم الأول)، 10 درجات'), 'Describe and draw: Immediate, Indirect, Register addressing.', html`
            <${Reveal} id="w-iir"><${Ans} lines=${['<b>Immediate:</b> the operand is part of the instruction. ADD 5. No memory reference, fast; limited range.', '<b>Indirect:</b> EA = (A). A pointer in cell A, then the operand. Large address space; slower.', '<b>Register:</b> EA = R. The operand is in the register. No memory access, very fast; very limited address space.']} /><${Pic} k=${3} /></${Reveal}>`)}
          ${S('Midterm B asked two of these: immediate and indirect.', 'ميدتيرم B سأل في اتنين منهم: الـ immediate والـ indirect.')}`),

        page(html`<${Dumb} qa=${A ? [
            ['ليه الـ register مش memory reference؟', 'عشان الـ registers جوه الـ CPU نفسه، مش في الـ main memory.'],
            ['الـ direct والـ register شبه بعض؟', 'أيوه، سهم واحد في الاتنين. بس الخانة بتشاور على register بدل مكان في الـ memory.'],
            ['الـ relative mode تامن؟', 'لأ، ده displacement والـ register فيه هو الـ PC.'],
            ['لازم أحفظ الـ postindex؟', 'موجود في السلايدات القديمة بس. إنما رسمة الـ preindex هي سؤال المراجعة 8.']
          ] : [
            ['Why is a register not a memory reference?', 'The registers are inside the CPU, not in main memory.'],
            ['Is register addressing just direct addressing?', 'It is similar: one arrow. But the field refers to a register instead of a memory cell.'],
            ['Is relative an eighth mode?', 'No. It is displacement with the PC as the register.'],
            ['Do I need postindex?', 'It is in the older slides only. The preindex drawing is review question 8.']
          ]} />`),
        page(html`
          <${Bullets} items=${A ? [
            'عناصر التعليمة: opcode ومصدر ومكان الناتج والتعليمة الجاية.', 'عناوين أكتر = تعليمات أقل بس أعقد. والصفر بيستخدم stack.', 'الـ logical بيملا أصفار، والـ arithmetic بيحافظ على الـ sign bit، والـ rotate مبيضيعش حاجة.', 'الـ immediate والـ register: <b>صفر</b> زيارات.', 'الـ direct والـ register indirect والـ displacement: <b>زيارة</b>.', 'الـ indirect: <b>زيارتين</b> أو أكتر، بس مساحة كبيرة.', `الـ displacement ${L2('EA = A + (R)')}: relative و base-register و indexing.`, 'في الرسم: تعليمة، أسهم، معادلة، مثال، مميزات وعيوب.'
          ] : [
            'Elements: opcode, source, result, next instruction.', 'More addresses: fewer but more complex instructions. Zero addresses: a stack.', 'Logical fills with 0, arithmetic keeps the sign bit, rotate loses nothing.', 'Immediate and register: <b>0</b> memory references.', 'Direct, register indirect, displacement: <b>1</b>.', 'Indirect: <b>2</b> or more, but a large address space.', 'Displacement, EA = A + (R): relative, base-register, indexing.', 'Draw: instruction, arrows, EA, example, advantages and disadvantages.'
          ]} />`, t('Bullet points', 'الخلاصة')),
        page(html`
          <div className="hf-end">
            <${H1}>${t('Operand found', 'لقينا الـ operand')}</${H1}>
            <${P}>${t('EA = the quiz. One reference, no calculation.', 'العنوان: الكويز. زيارة واحدة ومن غير حسابات.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [4], t: Date.now() } }}>${t('Take the Lecture 4 quiz', 'حل كويز المحاضرة 4')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 4, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 4, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
