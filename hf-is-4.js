// Head First chapter for Introduction to Information Systems Lecture 4 (built on hf.js), English + Egyptian Arabic, same pages in both.
// CPU, memory and processing: why hardware matters, the six components and Figure 3.1, the CPU, the machine cycle, cycle time and clock speed, main memory and storage units,
// RAM and ROM, cache, multiprocessing, coprocessors and multicore, parallel and massively parallel processing, grid and cloud computing.
// Every fact comes from the lecture's notes (‡ = added or corrected there); analogies, scenes and numbers marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.is = H.chapters.is || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-is4')) {
    const s = document.createElement('style'); s.id = 'hf-css-is4';
    s.textContent = `
.hfb .hf-is4-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-is4-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; }
.hfb .hf-is4-tb > span.hf-is4-h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-is4-tb > span.hf-is4-k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-is4-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.48; }
.hfb .hf-is4-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-is4-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); }
.hfb .hf-is4-two b.hf-is4-t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--hf-k); }
.hfb .hf-is4-two p{ margin:0; font-size:13.5px; line-height:1.32; color:var(--ink); } .hf-ar .hf-is4-two p{ line-height:1.52; font-family:"IBM Plex Sans Arabic", var(--body); }
.hfb .hf-is4-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; counter-reset:is4; }
.hfb .hf-is4-ol li{ position:relative; padding-left:26px; font-size:14px; line-height:1.34; color:var(--ink); counter-increment:is4; }
.hfb .hf-is4-ol li::before{ content:counter(is4); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 13px/19px var(--body); text-align:center; }
.hf-ar .hf-is4-ol li{ padding-left:0; padding-right:26px; line-height:1.52; font-family:"IBM Plex Sans Arabic", var(--body); } .hf-ar .hf-is4-ol li::before{ left:auto; right:0; top:2px; }
.hfb .hf-is4-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:8px; background:var(--paper); }
.hfb .hf-is4-pick{ display:grid; gap:4px; }
.hfb .hf-is4-pick button{ font:600 13.5px/1.2 var(--body); min-height:36px; padding:4px 10px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:left; }
.hfb .hf-is4-pick button.hf-is4-ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); }
.hfb .hf-is4-pick button.hf-is4-no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-is4-pick button b{ display:inline-block; width:22px; color:var(--hf-k); }
.hfb .hf-is4-fb{ margin:0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:56px; } .hf-ar .hf-is4-fb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-is4-lad{ display:grid; gap:3px; direction:ltr; }
.hfb .hf-is4-lad > div{ display:grid; grid-template-columns:34px 1fr auto; gap:8px; align-items:center; font:600 13.5px/1.25 var(--body); color:var(--ink); border-bottom:1px solid var(--hf-grey2); padding:4px 0; }
.hfb .hf-is4-lad > div b{ font-weight:800; color:var(--hf-k); }
.hfb .hf-is4-calc{ direction:ltr; text-align:left; margin:0; background:var(--hf-grey); border-left:4px solid var(--hf-k); padding:6px 10px; font:600 14px/1.5 var(--body); color:var(--ink); }
.hfb .hf-is4-spd{ display:grid; gap:4px; direction:ltr; }
.hfb .hf-is4-spd > div{ border-radius:6px; background:var(--hf-k); color:var(--paper); font:800 13.5px/1 var(--body); padding:9px 10px; white-space:nowrap; }
`;
    document.head.appendChild(s);
  }

  // Tap the four steps of the machine cycle in order
  const BOX = ['Fetch instruction', 'Decode instruction', 'Execute instruction', 'Store results'], SHOWN = [2, 0, 3, 1];
  function OrderGame() {
    const ar = useAr(), [seq, setSeq] = H.K.useSlot('ord', []), full = seq.length === 4, good = full && seq.every((x, i) => x === i);
    return html`<div className="hf-is4-game hf-in">
      <div className="hf-is4-pick" dir="ltr">${SHOWN.map(j => { const at = seq.indexOf(j); return html`<button key=${j} className=${full ? (at === j ? 'hf-is4-ok' : 'hf-is4-no') : ''} aria-pressed=${String(at >= 0)} onClick=${() => { if (full) return; setSeq(at >= 0 ? seq.filter(x => x !== j) : seq.concat(j)); }}><b>${at >= 0 ? at + 1 : '·'}</b>${BOX[j]}</button>`; })}</div>
      <p className="hf-is4-fb">${!full ? (ar ? 'اضغط على الخطوات بالترتيب الصح. لو غلطت اضغط على الخطوة تاني.' : 'Tap the steps in the right order. Tap a step again to take it back.') : good ? (ar ? 'تمام! أول اتنين هم الـ I-time، وآخر اتنين هم الـ E-time.' : 'Exactly. The first two are the I-time, the last two are the E-time.') : (ar ? 'مش مظبوط. مينفعش تفهم أمر لسه مجبتوش، ولا تنفذ أمر لسه مفهمتوش.' : 'Not quite. You cannot decode what you have not fetched, or execute what you have not decoded.')}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setSeq([0, 1, 2, 3])}>${ar ? 'ورّيني الترتيب' : 'Show the order'}</button><button className="hf-btn" disabled=${!seq.length} onClick=${() => setSeq([])}>${ar ? 'امسح' : 'Clear'}</button></div></div>`;
  }

  H.chapters.is[4] = {
    title: 'CPU, Memory and Processing', kicker: 'Chapter 4', run: 'cpu, memory and processing',
    ar: { title: 'الـ CPU والـ memory والـ processing', kicker: 'الفصل 4', run: 'الـ CPU والـ memory' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 4), arL = (window.AR && window.AR.is && window.AR.is.lectures && window.AR.is.lectures[4]) || {}, arQ = arL.quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' questions (with src; opt = a choice that must be there, for repeated wordings) and our practice questions (without)
      const find = (re, src, opt) => lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src && (!opt || x.o.some(o => strip(o[0]) === opt)));
      const ask = (id, i) => html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`;
      const mq = (id, re, opt) => ask(id, find(re, true, opt)), pq = (id, re) => ask(id, find(re, false));
      const iso = s => A && !/[\u0600-\u06ff]/.test(s) ? '<bdi dir="ltr">' + s + '</bdi>' : s;
      // the statement of a "fill the table" question, in the exam's own words
      const st = (re, opt) => iso((lec.quiz[find(re, true, opt)].q.match(/<i>([\s\S]*?)<\/i>/) || [])[1]);
      const page = (el, sec) => ({ el, sec });
      const OL = ({ items }) => html`<ol className="hf-is4-ol hf-in">${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
      const TB = ({ cols, rows, head }) => html`<div className="hf-is4-tb hf-in" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'hf-is4-h' : j === 0 ? 'hf-is4-k' : ''}>${T(iso(c))}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-is4-two hf-in">${[a, b].map((x, j) => html`<div key=${j}><b className="hf-is4-t">${T(x[0])}</b><p>${T(x[1])}</p></div>`)}</div>`;
      const S = (en, ar) => html`<p className="hf-p small">${X(en, ar)}</p>`;
      const Calc = ({ lines }) => html`<p className="hf-is4-calc hf-in">${lines.map((x, i) => html`<span key=${i} style=${{ display: 'block' }}>${T(x)}</span>`)}</p>`;
      const PRAC = t('Practice questions', 'أسئلة تدريب');
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('Two laptop ads (ours). One says "3.2 GHz, 8 GB, L1 cache". The other says "2 GHz, 16 GB, 4 cores". Which one would you buy for a shop, and why?', 'إعلانين لابتوب من عندنا. الأول مكتوب عليه:<span class="ltr">"3.2 GHz, 8 GB, L1 cache"</span>والتاني مكتوب عليه:<span class="ltr">"2 GHz, 16 GB, 4 cores"</span>تشتري أنهي لمحل، وليه؟')}</${Box}>
          <${P} small=${true}>${X('You cannot answer until you know what each word means, <b>and</b> what the shop needs. This chapter gives you both.', 'مش هتعرف تجاوب غير لما تفهم كل كلمة معناها إيه، <b>وكمان</b> المحل محتاج إيه. الفصل ده فيه الاتنين.')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="mk">‡</span><span>${t('A fact we added, or a slide slip we corrected.', 'معلومة زودناها، أو غلطة في الـ slides صلحناها.')}</span></div>
            <div className="row"><span className="hf-hand">${t('ours', 'مننا')}</span><span>${t('Examples marked "ours" are not from the slides.', 'الأمثلة المكتوب عليها "من عندنا" مش من الـ slides.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('Tap the page edges, swipe, or use the arrow keys.', 'اضغط على طرف الصفحة، أو اسحب، أو استخدم الأسهم.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">4</span><span className="t">${A ? html`الفصل الرابع<br/>Hardware` : html`Chapter four<br/>Hardware`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('What Happens Inside the Box?', 'إيه اللي بيحصل جوه الصندوق؟')}</${H1}></div>
          <${Talk} who="mgr">${X('I am a manager. Why should I care what is inside a computer?', 'أنا مدير. يهمني في إيه اللي جوه الكمبيوتر؟')}</${Talk}>
          <${Talk} who="cpu" flip=${true}>${X('Because you sign the bill. And I do billions of cycles every second for you.', 'عشان إنت اللي بتمضي الفاتورة. وأنا بعملك مليارات الـ cycles كل ثانية.')}</${Talk}>
          <${P}>${X('In this chapter: the <b>six</b> hardware components, the <b>CPU</b> and its <b>machine cycle</b>, speed, <b>RAM, ROM and cache</b>, and then many processors together: <b>multiprocessing, parallel, grid, cloud</b>.', 'في الفصل ده: مكونات الـ hardware <b>الستة</b>، والـ <b>CPU</b> والـ <b>machine cycle</b> بتاعته، والسرعة، والـ <b>RAM والـ ROM والـ cache</b>، وبعدها كذا processor مع بعض: الـ <b>multiprocessing والـ parallel والـ grid والـ cloud</b>.')}</${P}>`),

        page(html`
          <${H1}>${t('Why learn about hardware?', 'ليه ندرس الـ hardware؟')}</${H1}>
          <${P} small=${true}>${X('Because it can:', 'لأنه يقدر:')}</${P}>
          <${UL} items=${A ? ['<b>يحسّن الإنتاجية</b> (improve productivity)', '<b>يزوّد الدخل</b> (increase revenue)', '<b>يقلل التكاليف</b> (reduce costs)', '<b>يقدم خدمة أحسن</b> (provide better service)'] : ['<b>improve productivity</b>', '<b>increase revenue</b>', '<b>reduce costs</b>', '<b>provide better service</b>']} />
          <${P} small=${true}>${X('<b>Managers are expected to know about hardware</b> for two reasons:', '<b>المديرين مطلوب منهم يفهموا في الـ hardware</b> لسببين:')}</${P}>
          <${OL} items=${A ? ['يساعدوا في <b>تحديد احتياجات الشغل</b> (define business needs).', 'يعرفوا <b>يسألوا ويقارنوا بين الاختيارات</b> وهم بيشتروا أجهزة.'] : ['To help <b>define business needs</b>.', 'To <b>ask questions and evaluate options</b> when buying equipment.']} />
          <${Grow} />
          <${Talk} who="mgr" think=${true}>${X('So I do not have to build one. I have to ask the right questions.', 'يعني مش لازم أصنّعه. لازم أسأل الأسئلة الصح.')}</${Talk}>`, t('Why hardware?', 'ليه الـ hardware؟')),

        page(html`
          <${H2}>${t('So what is hardware?', 'يعني إيه hardware؟')}</${H2}>
          <${Def}>${X('<b>Hardware</b>: any machinery (most of which use digital circuits) that assists in the <b>input, processing, storage, and output</b> activities of an information system.', 'الـ <b>hardware</b>: أي أجهزة (أغلبها بيستخدم digital circuits) بتساعد في أنشطة الـ information system الأربعة:<span class="ltr"><b>input, processing, storage, output</b></span>')}</${Def}>
          <${P} small=${true}>${X('When you make a hardware decision, ask how the hardware can support:', 'وإنت بتاخد قرار في الـ hardware، اسأل هو هيدعم إيه:')}</${P}>
          <${OL} items=${A ? ['أهداف الـ <b>information system</b>.', 'أهداف <b>المؤسسة</b> كلها.'] : ['the <b>objectives of the information system</b>', 'the <b>goals of the organization</b>']} />
          <${P} small=${true}>${X('The slide calls this <b>"integrating the power of technology"</b>: choosing the right hardware requires understanding its relationship to the information system and the needs of the organization.', 'الـ slide سمّت ده:<span class="ltr"><b>"integrating the power of technology"</b></span>يعني عشان تختار الـ hardware الصح لازم تفهم علاقته بالـ information system وباحتياجات المؤسسة.')}</${P}>
          <${Grow} />
          <${Box} kind="watch">${S('Hardware objectives are <b>subordinate to, but supportive of</b>, the information system and the <b>current and future</b> needs of the organization. The need comes first, then the machine.', 'أهداف الـ hardware <b>تابعة (subordinate) وداعمة (supportive)</b> للـ information system ولاحتياجات المؤسسة <b>دلوقتي وفي المستقبل</b>. الاحتياج الأول، وبعده الجهاز.')}</${Box}>`),

        page(html`
          <${H1}>${t('Six components', 'ست مكونات')}</${H1}>
          <${OL} items=${['<b>Central processing unit (CPU)</b>', '<b>Input</b> devices', '<b>Output</b> devices', '<b>Communications</b> devices', '<b>Primary storage</b> devices', '<b>Secondary storage</b> devices'].map(iso)} />
          <${Hand}>${t('CPU, in, out, talk, and two storages (our trick)', 'معالج، داخل، خارج، تواصل، ومخزنين (حيلة من عندنا)')}</${Hand}>
          <${Box} kind="watch">${S('Sheet 2 (B1) asks something else: the <b>four fundamental components of every computer</b>. They are <b>CPU, memory, bus, and input/output devices</b>. Read the number in the question.', 'سؤال B1 في Sheet 2 بيسأل عن حاجة تانية: <b>أربع مكونات أساسية في أي كمبيوتر</b>، وهم الـ <b>CPU</b> والـ <b>memory</b> والـ <b>bus</b> وأجهزة الـ <b>input/output</b>. بص على الرقم اللي في السؤال.')}</${Box}>
          <${Grow} />
          <${Talk} who="dev">${X('Six in the lecture, four in the sheet. Got it.', 'ستة في المحاضرة، وأربعة في الشيت. تمام.')}</${Talk}>`, t('The components', 'المكونات')),

        page(html`<${Fig} name="is-fig31" head=${t('Figure 3.1: draw it as you watch', 'الرسمة Figure 3.1: ارسمها وإنت بتتفرج')} />`),

        page(html`
          <${H2}>${t('The road and the house', 'الطريق والبيت')}</${H2}>
          <${Def}>${X('<b>Computer bus</b> (Sheet 2, B2): the set of electronic circuits used to <b>route data and instructions</b> to and from the various components of a computer.', 'الـ <b>computer bus</b> (سؤال B2 في Sheet 2): مجموعة دوائر إلكترونية <b>بتنقل الـ data والـ instructions</b> من وإلى مكونات الكمبيوتر.')}</${Def}>
          <${Def}>${X('<b>System unit</b>: houses the components responsible for processing (<b>the CPU and memory</b>). All other computer system devices are linked, directly or indirectly, into the system unit housing.', 'الـ <b>system unit</b>: الصندوق اللي جواه المكونات المسؤولة عن الـ processing، يعني <b>الـ CPU والـ memory</b>. وكل الأجهزة التانية متوصلة بيه بشكل مباشر أو غير مباشر.')}</${Def}>
          <${Hand}>${t('Our picture: the bus is the road, the system unit is the house.', 'تشبيه من عندنا: الـ bus هو الطريق، والـ system unit هو البيت.')}</${Hand}>
          <${Grow} />
          <${Talk} who="mem">${X('So the CPU and I share a house, and the bus takes things between us.', 'يعني أنا والـ CPU ساكنين في بيت واحد، والـ bus بينقل الحاجة بينّا.')}</${Talk}>`),

        page(html`
          <${H1}>${t('Meet the CPU', 'اتعرف على الـ CPU')}</${H1}>
          <${Def}>${X('<b>Central processing unit (CPU)</b>: the part of the computer that <b>sequences and executes instructions</b>.', 'الـ <b>CPU</b>: الجزء اللي <b>بيرتب الـ instructions وينفذها</b>.<span class="ltr">"the part of the computer that sequences and executes instructions"</span>')}</${Def}>
          <${P} small=${true}>${X('It has <b>three</b> parts: the arithmetic/logic unit, the control unit, and the register areas.', 'جواه <b>تلات</b> حاجات: الـ ALU، والـ control unit، والـ register areas.')}</${P}>
          <${Grow} />
          <${Box} kind="exam">${mq('e-cpu', /^The -+ is the part/)}</${Box}>`, t('Inside the CPU', 'جوه الـ CPU')),

        page(html`
          <${H2}>${t('Three parts, three jobs', 'تلات أجزاء، وتلات وظايف')}</${H2}>
          <${TB} cols=${A ? '84px 1fr' : '84px 1fr'} rows=${[['ALU', t('Performs <b>mathematical calculations</b> and makes <b>logical comparisons</b>. Adds two prices, or tests if one is greater.', 'بيعمل <b>العمليات الحسابية</b> و <b>المقارنات المنطقية</b>. يجمع سعرين، أو يشوف مين أكبر.')], ['Control unit', t('<b>Sequentially accesses</b> program instructions, <b>decodes</b> them, and <b>coordinates the flow of data</b> in and out of the ALU, registers, primary storage, and even secondary storage and various output devices.', 'بيجيب الـ instructions <b>واحدة ورا التانية</b>، ويعملها <b>decode</b>، و <b>ينسق حركة الـ data</b> داخلة وخارجة من الـ ALU والـ registers والـ primary storage، وحتى الـ secondary storage وأجهزة الـ output.')], ['Registers', t('<b>High-speed storage areas</b> inside the CPU.', 'أماكن تخزين <b>سريعة جدًا</b> جوه الـ CPU.')]]} />
          <${P} small=${true}>${X('<b>Primary storage</b> (main memory) is closely associated with the CPU: it holds program instructions and data immediately <b>before or after the registers</b>.', 'الـ <b>primary storage</b> (الـ main memory) مرتبطة بالـ CPU جدًا: بتشيل الـ instructions والـ data <b>قبل الـ registers أو بعدها</b> على طول.')}</${P}>
          <${Grow} />
          <${Box} kind="watch">${S('"Decodes" or "coordinates" = <b>control unit</b>. "Calculates" or "compares" = <b>ALU</b>.', 'لو فيها decodes أو coordinates تبقى الـ <b>control unit</b>. ولو فيها calculations أو comparison تبقى الـ <b>ALU</b>.')}</${Box}>`),

        page(html`
          <${Interview} title=${t('The Control Unit, exposed', 'لقاء مع الـ control unit')} sub=${t("This week's interview: who is really the boss?", 'لقاء الأسبوع: مين المدير بجد؟')} lines=${A ? [
            ['المذيع', 'بيقولوا إنك أذكى واحد في الـ CPU. بتحسب بسرعة؟'],
            ['الـ CU', 'أنا مبحسبش خالص! الحساب والمقارنة شغل الـ <b>ALU</b>.'],
            ['المذيع', 'أمال بتعمل إيه؟'],
            ['الـ CU', 'تلات حاجات: بجيب الـ instructions <b>بالترتيب</b>، و <b>بفهمها</b> (decode)، و <b>بنسق</b> حركة الـ data.'],
            ['المذيع', 'بتنسق جوه الـ CPU بس؟'],
            ['الـ CU', 'لأ، الـ ALU والـ registers والـ primary storage، و <b>كمان</b> الـ secondary storage وأجهزة الـ output.'],
            ['المذيع', 'يعني إنت زي المدير؟'],
            ['الـ CU', 'بالظبط. المدير مبيشيلش الصناديق، بيقول كل صندوق يروح فين.']
          ] : [
            ['Head First', 'They say you are the clever one in the CPU. Do you calculate fast?'],
            ['Control unit', 'I never calculate! Calculations and comparisons are the job of the <b>ALU</b>.'],
            ['Head First', 'Then what do you do all day?'],
            ['Control unit', 'Three things. I <b>sequentially access</b> the instructions, I <b>decode</b> them, and I <b>coordinate</b> the flow of data.'],
            ['Head First', 'Only inside the CPU?'],
            ['Control unit', 'No: the ALU, the registers, primary storage, and <b>even</b> secondary storage and various output devices.'],
            ['Head First', 'So you are like a manager.'],
            ['Control unit', 'Exactly. A manager does not carry the boxes. He says where each box goes.']
          ]} />
          <${Grow} />
          <${Hand}>${t('(our interview; the facts are the lecture\'s)', '(اللقاء من عندنا، والمعلومات من المحاضرة)')}</${Hand}>`),

        page(html`
          <${H2}>${t('They ask this sentence every year', 'الجملة دي بتيجي كل سنة')}</${H2}>
          <${Box} kind="exam">
            ${mq('e-cu', /^Sequentially accesses/)}</${Box}>
          <${Grow} />
          <${Hand}>${t('access, decode, coordinate = control unit', 'لو فيها access و decode و coordinate تبقى control unit')}</${Hand}>`),

        page(html`
          <${Box} kind="exam">${mq('e-cutf', /^Control unit function/)}</${Box}>
          <${Box} kind="exam" title=${PRAC}>${pq('p-su', /houses the CPU and memory/)}</${Box}>`),

        page(html`
          <${H2}>${t('Decode or compare?', 'بيفهم ولا بيقارن؟')}</${H2}>
          <${Box} kind="exam">
            ${mq('e-dec', /^Which CPU component decodes/)}<${Gap} h=${10} />
            ${mq('e-cmp', /performs a comparison/)}</${Box}>`),
        page(html`
          <${H1}>${t('Four steps, over and over', 'أربع خطوات بتتكرر')}</${H1}>
          <${P} small=${true}>${X('Every instruction is executed in four steps, in two phases:', 'أي instruction بتتنفذ في أربع خطوات، مقسومين على مرحلتين:')}</${P}>
          <${TB} cols="92px 1fr" rows=${[['1. Fetch', t("The program's instructions and any necessary data are <b>read into the processor</b>.", 'الـ instructions وأي data محتاجينها <b>بتتقري جوه الـ processor</b>.')], ['2. Decode', t('The instruction is decoded so the central processor can <b>understand what to do</b>.', 'الـ processor <b>بيفهم المطلوب</b> منه.')], ['3. Execute', t('The <b>ALU</b> makes either an arithmetic computation or a logical comparison.', 'الـ <b>ALU</b> بيعمل حسبة أو مقارنة منطقية.')], ['4. Store', t('The results are stored in the <b>registers or in memory</b>.', 'الناتج بيتخزن في الـ <b>registers أو الـ memory</b>.')]]} />
          <${Two} a=${['I-time = 1 + 2', t('The <b>instruction phase</b>: fetch and decode.', 'الـ <b>instruction phase</b>: فيها الـ fetch والـ decode.')]} b=${['E-time = 3 + 4', t('The <b>execution phase</b>: execute and store.', 'الـ <b>execution phase</b>: فيها الـ execute والـ store.')]} />
          <${Grow} />
          <${Def}>${X('Instruction phase + execution phase = <b>one machine cycle</b>. Then the CPU repeats it for the next instruction.', 'المرحلتين مع بعض <b>machine cycle واحدة</b>. وبعدها الـ CPU يعيدها مع الـ instruction اللي بعدها.')}</${Def}>`, t('The machine cycle', 'الـ machine cycle')),

        page(html`<${Fig} name="is-cycle" head=${t('Figure 3.2 at work: total = price + tax', 'الرسمة Figure 3.2 وهي شغالة')} />`),

        page(html`
          <${H2}>${t('Put the steps in order', 'رتّب الخطوات')}</${H2}>
          <${Box} kind="pencil"><${P} small=${true}>${t('Somebody shuffled the machine cycle.', 'حد لخبط خطوات الـ machine cycle.')}</${P}><${Gap} h=${4} /><${OrderGame} /></${Box}>
          <${Grow} />
          <${Hand}>${t('Our trick: Fresh Dates Every Season (F, D, E, S)', 'حيلة من عندنا: هات، افهم، نفّذ، خزّن')}</${Hand}>`),

        page(html`
          <${H2}>${t('The written question', 'السؤال المقالي')}</${H2}>
          <${P} small=${true}>${X('"The machine instruction cycle, with the diagram" came in Exams <b>2022/23</b> and <b>2025/26</b> and in three midterms. How to draw it:', 'الـ machine instruction cycle بالرسمة جه في امتحان <bdi dir="ltr"><b>2022/23</b></bdi> و <bdi dir="ltr"><b>2025/26</b></bdi> وفي تلاتة midterms. ارسمها كده:')}</${P}>
          <${OL} items=${A ? ['صندوق كبير: <b>processing device</b>.', 'فوق على الشمال: الـ <b>control unit</b>، واكتب جواه:<span class="ltr">(2) Decode, I-time</span>', 'فوق على اليمين: الـ <b>ALU</b>، واكتب جواه:<span class="ltr">(3) Execute, E-time</span>', 'تحتهم الـ <b>registers</b>: على الشمال <bdi dir="ltr">(1) Fetch</bdi> وعلى اليمين <bdi dir="ltr">(4) Store</bdi>.', 'تحت خالص الـ <b>memory</b>: سهم <b>طالع</b> عند الـ Fetch، وسهم <b>نازل</b> عند الـ Store.'] : ['A big box: <b>processing device</b>.', 'Top left: <b>control unit</b>, with (2) Decode and I-time.', 'Top right: <b>ALU</b>, with (3) Execute and E-time.', 'Under both: <b>registers</b>, with (1) Fetch on the left and (4) Store on the right.', 'At the bottom: <b>memory</b>. Arrow <b>up</b> at Fetch, arrow <b>down</b> at Store.']} />
          <${P} small=${true}>${X('Then write the four steps, each with one sentence, and the two phases.', 'وبعدها اكتب الأربع خطوات، كل واحدة بجملة، والمرحلتين.')}</${P}>
          <${Grow} />
          <${Box} kind="relax">${S('The second figure ("Machine Cycle") says the same thing: fetch from memory, decode into commands, execute commands, store in memory.', 'الرسمة التانية (Machine Cycle) بتقول نفس الكلام: هات من الـ memory، حوّلها لأوامر، نفّذ، خزّن في الـ memory.')}</${Box}>`),

        page(html`
          <${Box} kind="exam" title=${PRAC}>
            ${pq('p-ord', /steps of the machine cycle in the right order/)}<${Gap} h=${10} />
            ${pq('p-it', /Which two steps form/)}</${Box}>`),

        page(html`
          <${H1}>${t('How long is one cycle?', 'الـ cycle بتاخد قد إيه؟')}</${H1}>
          <${P} small=${true}>${X('The lecture measures <b>machine cycle time</b> in:', 'المحاضرة بتقيس وقت الـ <b>machine cycle</b> بـ:')}</${P}>
          <${TB} cols="1fr 1.35fr" head=${true} rows=${[[t('Unit', 'الوحدة'), t('Meaning', 'المعنى')], ['Nanosecond (ns)', t('1 <b>billionth</b> of a second', 'جزء من <b>مليار</b> من الثانية')], ['Picosecond (ps)', t('1 <b>trillionth</b> of a second', 'جزء من <b>تريليون</b> من الثانية')], ['MIPS', t('<b>Millions of instructions</b> per second', '<b>ملايين الـ instructions</b> في الثانية')]]} />
          <${Box} kind="watch">${S('ns and ps are <b>times</b>: <b>smaller</b> is faster. MIPS is a <b>rate</b>: <b>larger</b> is faster ‡.', 'الـ ns والـ ps <b>وقت</b>، فالأصغر أسرع. والـ MIPS <b>معدل</b>، فالأكبر أسرع ‡.')}</${Box}>
          <${Box} kind="brain">${S('Which cycle is faster: 2 nanoseconds or 500 picoseconds?', 'أنهي cycle أسرع: <bdi dir="ltr">2 nanoseconds</bdi> ولا <bdi dir="ltr">500 picoseconds</bdi>؟')}<${Gap} h=${6} />
            <${Reveal} id="ns"><${Calc} lines=${['1 ns = 1,000 ps ‡', '500 ps = 0.5 ns', '0.5 ns &lt; 2 ns, so <b>500 ps is faster</b>']} /></${Reveal}></${Box}>`, t('Speed', 'السرعة')),

        page(html`
          <${H1}>${t('The heartbeat', 'دقات القلب')}</${H1}>
          <${Talk} who="clock">${X('Tick, tick, tick. Nobody inside the CPU moves without my beat.', 'تك تك تك. محدش جوه الـ CPU بيتحرك من غير الدقة بتاعتي.')}</${Talk}>
          <${Def}>${X('<b>Clock speed</b>: a series of <b>electronic pulses</b> produced at a <b>predetermined rate</b> that affects <b>machine cycle time</b>.', 'الـ <b>clock speed</b>: سلسلة <b>نبضات إلكترونية</b> بتطلع <b>بمعدل محدد من قبل</b>، وبتأثر على وقت الـ <b>machine cycle</b>.')}</${Def}>
          <${UL} items=${A ? ['الـ <b>MHz</b> يعني <b>ملايين</b> الـ cycles في الثانية.', 'الـ <b>GHz</b> يعني <b>مليارات</b> الـ cycles في الثانية.', 'مثال المحاضرة: <bdi dir="ltr">3.2 GHz</bdi> يعني <b>3.2 مليار cycle في الثانية</b>.'] : ['<b>Megahertz (MHz)</b>: <b>millions</b> of cycles per second.', '<b>Gigahertz (GHz)</b>: <b>billions</b> of cycles per second.', 'Lecture example: a <b>3.2 GHz</b> CPU executes <b>3.2 billion cycles per second</b>.']} />
          <${P} small=${true}>${X('The slide adds: the clock rate is the frequency at which the <b>clock generator</b> can generate pulses. The pulses <b>synchronize the operations of its components</b>, and the rate is an indicator of the processor\'s speed.', 'الـ slide بتزود: الـ clock rate هو التردد اللي الـ <b>clock generator</b> بيطلّع بيه النبضات. والنبضات <b>بتخلي المكونات تشتغل متزامنة</b>، والرقم ده مؤشر على سرعة الـ processor.')}</${P}>`),

        page(html`<${Fig} name="is-clock" head=${t('Turn the speed up', 'زوّد السرعة')} />`),

        page(html`
          <${H2}>${t('How does it govern execution?', 'بيتحكم في التنفيذ إزاي؟')}</${H2}>
          <${P} small=${true}>${X('(Sheet 2, B3) The steps of an instruction are completed <b>on these pulses</b>. The higher the clock speed, the <b>shorter the interval</b> between pulses, and the <b>faster</b> instructions can be completed.', 'سؤال B3 في Sheet 2: خطوات الـ instruction <b>بتمشي على النبضات دي</b>. كل ما الـ clock speed زاد، <b>الوقت بين النبضات قل</b>، والـ instructions خلصت <b>أسرع</b>.')}</${P}>
          <${P} small=${true}>${X('Time of one clock cycle = <b>1 / clock speed</b> ‡:', 'وقت الـ cycle الواحدة هو <b>1 على الـ clock speed</b> ‡:')}</${P}>
          <${Calc} lines=${['3.2 GHz: 1 / 3.2 = 0.3125 ns = 312.5 ps', '2 GHz: 1 / 2 = 0.5 ns = 500 ps']} />
          <${Def}>${X('<b>Microcode</b>: <b>predefined, elementary circuits and logical operations</b> that the processor performs when it executes an instruction.', 'الـ <b>microcode</b>: دوائر وعمليات منطقية <b>بسيطة ومتعرفة من قبل</b>، الـ processor بيعملها لما ينفذ instruction.')}</${Def}>
          <${Grow} />
          <${Box} kind="watch">${S('GHz counts <b>cycles</b>. MIPS counts <b>instructions</b>. The sheet puts both in the same question.', 'الـ GHz بيعد <b>cycles</b>. والـ MIPS بيعد <b>instructions</b>. والشيت حاطط الاتنين في نفس السؤال.')}</${Box}>`),

        page(html`
          <${Box} kind="exam">${mq('e-ghz', /^Clock speed which is measured/)}</${Box}>
          <${Box} kind="exam" title=${PRAC}>${pq('p-25', /runs at 2\.5 GHz/)}</${Box}>`),

        page(html`
          <${H1}>${t('Next door to the CPU', 'جار الـ CPU')}</${H1}>
          <${Def}>${X('<b>Main memory</b>: located <b>physically close to the CPU, but not on the CPU chip itself</b>. It rapidly provides data and instructions to the CPU.', 'الـ <b>main memory</b>: مكانها <b>قريب من الـ CPU، بس مش على الـ chip بتاعته</b>. وبتدّي الـ CPU الـ data والـ instructions بسرعة.')}</${Def}>
          <${Talk} who="mem">${X('I live close to the CPU, not inside it. The <b>registers</b> are the ones who live inside.', 'أنا ساكنة جنب الـ CPU، مش جواه. اللي ساكنين جواه هم الـ <b>registers</b>.')}</${Talk}>
          <${Grow} />
          <${Box} kind="exam" title=${PRAC}>${pq('p-chip', /located on the CPU chip itself/)}</${Box}>`, t('Main memory', 'الـ main memory')),

        page(html`
          <${H2}>${t('Bits, bytes, and big numbers', 'الـ bits والـ bytes والأرقام الكبيرة')}</${H2}>
          <${P} small=${true}>${X('A <b>bit</b> is a <b>binary digit</b> (Exam 2025/26): 0 or 1 ‡. <b>Eight bits together form a byte (B).</b> Then each unit is <b>1,024 times</b> the one before it:', 'الـ <b>bit</b> اختصار <b>binary digit</b> (امتحان <bdi dir="ltr">2025/26</bdi>): صفر أو واحد ‡. وكل <b><bdi dir="ltr">8 bits</bdi></b> بيعملوا <b>byte</b>. وبعدها كل وحدة <b>1,024 مرة</b> قد اللي قبلها:')}</${P}>
          <div className="hf-is4-lad hf-in">${[['B', 'Byte', '1'], ['KB', 'Kilobyte', '2<sup>10</sup> = 1,024 bytes'], ['MB', 'Megabyte', '2<sup>20</sup>, about 1 million'], ['GB', 'Gigabyte', '2<sup>30</sup>, about 1 billion'], ['TB', 'Terabyte', '2<sup>40</sup>, about 1 trillion'], ['PB', 'Petabyte', '2<sup>50</sup>, about 1 quadrillion'], ['EB', 'Exabyte', '2<sup>60</sup>, about 1 quintillion']].map((r, i) => html`<div key=${i}><b>${r[0]}</b><span>${r[1]}</span><span>${T(r[2])}</span></div>`)}</div>
          <${Box} kind="watch">${S('Slide slip ‡: Table 3.1 says a kilobyte is "approximately" 1,024 bytes. 2<sup>10</sup> is <b>exactly</b> 1,024. It is approximately 1,000.', 'غلطة في الـ slide ‡: الجدول قال إن الـ kilobyte "تقريبًا" 1,024 بايت. الصح إنه <b>بالظبط</b> 1,024، وتقريبًا 1,000.')}</${Box}>
          <${Grow} />
          <${Hand}>${t('Sheet 2, B6: the largest of GB, PB, TB is the petabyte.', 'سؤال B6 في الشيت: الأكبر هو الـ petabyte')}</${Hand}>`),

        page(html`
          <${H2}>${t('Converting without fear', 'التحويل من غير خوف')}</${H2}>
          <${P} small=${true}>${X('To a <b>smaller</b> unit, <b>multiply</b> by 1,024 for each step. To a <b>larger</b> unit, <b>divide</b>.', 'رايح لوحدة <b>أصغر</b>، <b>اضرب</b> في 1,024 مع كل خطوة. رايح لوحدة <b>أكبر</b>، <b>اقسم</b>.')}</${P}>
          <${Calc} lines=${['4 GB = 4 × 1,024 = <b>4,096 MB</b>', '6,144 MB = 6,144 / 1,024 = <b>6 GB</b>', '3 KB = 3 × 1,024 = <b>3,072 bytes</b>', '3,072 × 8 = <b>24,576 bits</b>']} />
          <${P} small=${true}>${X('The exam form: "a unit equal to 1024 MB" is <b>1 GB</b>; "a unit equal to 1024 GB" is <b>1 TB</b>.', 'صيغة الامتحان: وحدة بتساوي <bdi dir="ltr">1024 MB</bdi> تبقى <bdi dir="ltr"><b>1 GB</b></bdi>، ووحدة بتساوي <bdi dir="ltr">1024 GB</bdi> تبقى <bdi dir="ltr"><b>1 TB</b></bdi>.')}</${P}>
          <${Grow} />
          <${Box} kind="exam" title=${PRAC}>${pq('p-16', /A laptop has 16 GB/)}</${Box}>`),

        page(html`<${Fig} name="is-units" head=${t('Try your own numbers', 'جرّب أرقامك')} />`),
        page(html`
          <${H1}>${t('RAM: brilliant, but forgetful', 'الـ RAM: شاطرة بس بتنسى')}</${H1}>
          <${Def}>${X('<b>Random access memory (RAM)</b>: <b>temporary and volatile</b>. It holds the programs and data being used <b>now</b>.', 'الـ <b>RAM</b> (random access memory): <b>مؤقتة و volatile</b>. بتشيل البرامج والـ data اللي شغالين <b>دلوقتي</b>.')}</${Def}>
          <${Talk} who="mem">${X('Ask me anything! Just please, do not touch the plug.', 'اسألني في أي حاجة! بس بالله عليك متقربش من الفيشة.')}</${Talk}>
          <${P} small=${true}>${X('<b>Volatile</b> means the contents are <b>lost when the power goes off</b>.', 'كلمة <b>volatile</b> معناها إن اللي فيها <b>بيضيع لما الكهربا تفصل</b>.')}</${P}>
          <${Box} kind="brain">${S('You typed 3 pages and the power went off before you saved. Where were your 3 pages? (our example)', 'كتبت 3 صفحات والكهربا فصلت قبل ما تعمل save. الصفحات كانت فين؟ (مثال من عندنا)')}<${Gap} h=${6} />
            <${Reveal} id="ram3"><${Hand}>${t('In RAM. That is why they are gone.', 'كانت في الـ RAM، وعشان كده ضاعت')}</${Hand}></${Reveal}></${Box}>`, t('RAM and ROM', 'الـ RAM والـ ROM')),

        page(html`
          <${H2}>${t('The RAM family', 'عيلة الـ RAM')}</${H2}>
          <${TB} cols="78px 1fr" rows=${[['SRAM', t('<b>Static</b> RAM: byte-addressable storage used for high-speed <b>registers and caches</b>', 'الـ <b>static</b> RAM: للـ <b>registers والـ caches</b> السريعة')], ['DRAM', t('<b>Dynamic</b> RAM: byte-addressable storage used for the <b>main memory</b> in a computer', 'الـ <b>dynamic</b> RAM: للـ <b>main memory</b> بتاعة الكمبيوتر')], ['DDR SDRAM', t('<b>Double data rate</b> synchronous DRAM ‡: an improved form of DRAM that effectively <b>doubles the rate</b> at which data can be moved in and out of main memory', 'الـ <b>double data rate</b> synchronous DRAM ‡: شكل محسّن من الـ DRAM <b>بيضاعف معدل</b> نقل الـ data من وإلى الـ main memory')], ['SDRAM', t('<b>Synchronous</b> DRAM: works in step with the clock ‡', 'الـ <b>synchronous</b> DRAM: ماشية مع دقات الـ clock ‡')], ['EDO', t('<b>Extended Data Out</b>: an older type of DRAM ‡', 'الـ <b>Extended Data Out</b>: نوع قديم من الـ DRAM ‡')]]} />
          <${Box} kind="watch">${S('Two versions of the slides. The lecture file lists <b>EDO, DRAM, SDRAM</b>; the newer slides list <b>SRAM, DRAM, DDR SDRAM</b>, and the exams quote these. In a written answer give the newer three with their definitions, then add SDRAM and EDO.', 'فيه نسختين من الـ slides. ملف المحاضرة فيه <b>EDO و DRAM و SDRAM</b>، والأحدث فيها <b>SRAM و DRAM و DDR SDRAM</b> والامتحانات بتاخد منها. في المقالي اكتب التلاتة الجداد بتعريفاتهم وزوّد SDRAM و EDO.')}</${Box}>`),

        page(html`
          <${Box} kind="exam">${mq('e-sram', /used for high-speed registers and caches/)}</${Box}>`),

        page(html`
          <${H2}>${t('SRAM or DRAM? Look at the end', 'تفرّق بين SRAM و DRAM إزاي؟')}</${H2}>
          <${P} small=${true}>${X('Their two sentences are almost the same. Only the <b>use</b> differs: SRAM for <b>registers and caches</b>, DRAM for the <b>main memory</b>.', 'الجملتين شبه بعض جدًا. الفرق في <b>الاستخدام</b> بس: الـ SRAM للـ <b>registers والـ caches</b>، والـ DRAM للـ <b>main memory</b>.')}</${P}>
          <${P} small=${true}>${X('The newer slide writes DDR as "double rate". The full name is <b>double data rate</b> ‡.', 'الـ slide الجديدة كاتبة DDR على إنها "double rate"، والاسم الكامل <b>double data rate</b> ‡.')}</${P}>
          <${Grow} />
          <${Box} kind="exam" title=${PRAC}>${pq('p-ddr', /improved form of DRAM/)}</${Box}>`),

        page(html`
          <${H1}>${t('ROM: it never forgets', 'الـ ROM: مبتنساش')}</${H1}>
          <${Def}>${X('<b>Read-only memory (ROM)</b>: <b>permanent and nonvolatile</b>. The contents stay when the power goes off.', 'الـ <b>ROM</b> (read-only memory): <b>دايمة و nonvolatile</b>. اللي فيها بيفضل حتى لو الكهربا فصلت.')}</${Def}>
          <${P} small=${true}>${X('Three types of nonvolatile memory (what the names mean ‡):', 'أنواع الـ nonvolatile memory تلاتة (ومعنى الأسماء ‡):')}</${P}>
          <${TB} cols="72px 1fr" rows=${[['ROM', t('Read-only memory. Written when it is <b>made</b>.', 'الـ read-only memory: بتتكتب <b>في المصنع</b>.')], ['PROM', t('<b>Programmable</b> read-only memory. The user can program it <b>once</b>.', 'الـ <b>programmable</b>: المستخدم يبرمجها <b>مرة واحدة</b>.')], ['EPROM', t('<b>Erasable</b> programmable read-only memory. It can be <b>erased</b> (with ultraviolet light) and programmed again.', 'الـ <b>erasable</b> programmable: ينفع <b>تتمسح</b> (بالأشعة فوق البنفسجية) وتتبرمج تاني.')]]} />
          <${Grow} />
          <${Hand}>${t('Each name adds one word: Programmable, then Erasable.', 'كل اسم بيزوّد كلمة: programmable وبعدها erasable')}</${Hand}>`),

        page(html`<${Fig} name="is-ramrom" head=${t('Figure 3.4 with a power switch', 'الرسمة Figure 3.4 ومعاها مفتاح كهربا')} />`),

        page(html`
          <${H2}>${t('RAM versus ROM (written question)', 'مقارنة RAM و ROM (سؤال مقالي)')}</${H2}>
          <${TB} cols="86px 1fr 1fr" head=${true} rows=${[[t('Point', 'النقطة'), 'RAM', 'ROM'], [t('Name', 'الاسم'), 'Random access memory', 'Read-only memory'], [t('Nature', 'الطبيعة'), t('Temporary, <b>volatile</b>', 'مؤقتة، <b>volatile</b>'), t('Permanent, <b>nonvolatile</b>', 'دايمة، <b>nonvolatile</b>')], [t('Power off', 'لو الكهربا فصلت'), t('Contents lost', 'المحتوى بيضيع'), t('Contents stay', 'المحتوى بيفضل')], [t('Operation', 'العمليات'), t('Read and write ‡', 'قراية وكتابة ‡'), t('Read only in normal use ‡', 'قراية بس في العادي ‡')], [t('Use', 'الاستخدام'), t('Programs and data in use now', 'البرامج والـ data الشغالين دلوقتي'), t('Fixed instructions, such as start-up ‡', 'أوامر ثابتة زي أوامر بداية التشغيل ‡')], [t('Types', 'الأنواع'), 'SRAM, DRAM, DDR SDRAM (file: EDO, DRAM, SDRAM)', 'ROM, PROM, EPROM']]} />
          <${P} small=${true}>${X('Asked in Exam <b>2023/24</b> and three midterms. Draw Figure 3.4 with it. The <b>fundamental difference</b> (Sheet 2, B7) is volatility.', 'جه في امتحان <bdi dir="ltr"><b>2023/24</b></bdi> وتلاتة midterms. ارسم معاه Figure 3.4. و <b>الفرق الأساسي</b> (سؤال B7) هو الـ volatility.')}</${P}>`),

        page(html`
          <${H2}>${t('RAM or ROM?', 'دي RAM ولا ROM؟')}</${H2}>
          <${Box} kind="pencil"><${Sort} id="rr" bins=${[['RAM', 'RAM'], ['ROM', 'ROM']]} items=${A ? [['مؤقتة', 0], ['دايمة', 1], ['اللي فيها بيضيع مع فصل الكهربا', 0], ['نوع منها اسمه EPROM', 1], ['نوع منها اسمه DRAM', 0], ['صفتها nonvolatile', 1], ['شايلة البرنامج اللي فاتحه دلوقتي', 0]] : [['Temporary', 0], ['Permanent', 1], ['Contents are lost when the power goes off', 0], ['EPROM is one of its types', 1], ['DRAM is one of its types', 0], ['Nonvolatile', 1], ['Holds the program you have open now', 0]]} /></${Box}>`),

        page(html`
          <${H1}>${t('Cache: the desk, not the library', 'الـ cache: المكتب، مش المكتبة')}</${H1}>
          <${Def}>${X('<b>Cache memory</b>: high-speed memory that a processor can access <b>more rapidly than main memory</b>.', 'الـ <b>cache memory</b>: ذاكرة سريعة، الـ processor بيوصلها <b>أسرع من الـ main memory</b>.')}</${Def}>
          <${P} small=${true}>${X('<b>How is it used?</b> (Sheet 2, B8) <b>Frequently used data</b> is kept in the cache instead of slower memory such as RAM. The cache holds less data, so the CPU finds what it needs more quickly, and overall performance improves.', '<b>بنستخدمها إزاي؟</b> (سؤال B8) الـ data <b>اللي بنحتاجها كتير</b> بنحطها في الـ cache بدل الـ RAM الأبطأ. ولأنها صغيرة، الـ CPU بيلاقي المطلوب أسرع، وأداء الجهاز كله بيتحسن.')}</${P}>
          <${Two} a=${['Hit', t('The data <b>is</b> in the cache. Take it from there.', 'المطلوب <b>موجود</b> في الـ cache. خده منها.')]} b=${['Miss', t('It is <b>not</b> there. Bring it from main memory.', 'المطلوب <b>مش</b> فيها. هاته من الـ main memory.')]} />
          <${Grow} />
          <${Hand}>${t('Our picture: the book on your desk (cache) or on the library shelf (main memory).', 'تشبيه من عندنا: الكتاب على مكتبك (cache) ولا على رف المكتبة (main memory).')}</${Hand}>`, t('Cache memory', 'الـ cache')),

        page(html`<${Fig} name="is-cache" head=${t('Figure 3.5: the cache controller decides', 'الرسمة Figure 3.5: الـ cache controller هو اللي بيشوف')} />`),

        page(html`
          <${Box} kind="exam">
            ${mq('e-cache', /^high-speed memory that a processor/)}<${Gap} h=${10} />
            ${mq('e-l1', /^L1 is the fastest/)}</${Box}>`),

        page(html`
          <${H2}>${t('Who is fastest?', 'مين الأسرع؟')}</${H2}>
          <div className="hf-is4-spd hf-in">${[['Registers', 40], ['Cache memory', 58], ['Main memory (RAM)', 78], ['Secondary storage', 100]].map((r, i) => html`<div key=${i} style=${{ width: r[1] + '%' }}>${i + 1}. ${r[0]}</div>`)}</div>
          <${P} small=${true}>${X('Fastest first ‡. A longer bar = a longer wait (order only, not to scale).', 'الأسرع فوق ‡. كل ما الشريط طول، الانتظار طول (الترتيب بس، مش بمقياس).')}</${P}>
          <${Grow} />
          <${Box} kind="exam">${mq('e-fast', /provides the fastest access time/)}</${Box}>`),

        page(html`
          <${Box} kind="exam">${mq('e-need', /^A program needs data held in memory/)}</${Box}>
          <${Grow} />
          <${Talk} who="lens">${X('"More rapidly than main memory": when you read these words, the answer is <b>cache</b>.', 'لو قريت إن الـ processor بيوصلها أسرع من الـ main memory، تبقى الإجابة <b>cache</b>.')}</${Talk}>`),

        page(html`
          <${Box} kind="exam" title=${PRAC}>${pq('p-miss', /cache "miss" mean/)}</${Box}>
          <${Grow} />
          <${Box} kind="brain">${S('The CPU asked for a value and it was a miss. A moment later it asks for the same value again. Hit or miss? (our question)', 'الـ CPU طلب قيمة وطلعت miss. وبعدها على طول طلب نفس القيمة تاني. هتبقى hit ولا miss؟ (سؤال من عندنا)')}<${Gap} h=${6} />
            <${Reveal} id="again"><${Hand}>${t('Hit: the miss put a copy in the cache.', 'هتبقى hit، لأن نسخة منها دخلت الـ cache')}</${Hand}></${Reveal}></${Box}>`),

        page(html`
          <${Dumb} qa=${A ? [
            ['الـ cache تعتبر volatile ولا nonvolatile؟', 'هي <b>volatile</b> ‡، لأنها معمولة من SRAM. في نسخة من ملخص الطلبة حد كاتبها تحت الـ nonvolatile، ودي غلطة.'],
            ['الرسمة كاتبة cache حوالي <bdi dir="ltr">256 KB</bdi> و main memory حوالي <bdi dir="ltr">4 MB</bdi>. ده بجد؟', 'أرقام <b>قديمة</b>، والنهارده أكبر بكتير ‡. احفظ الفكرة: الـ cache <b>أصغر وأسرع</b> من الـ main memory.'],
            ['عندنا كام نوع memory؟', 'الـ slides الأحدث بتعد <b>تلاتة</b>: الـ RAM، والـ ROM، والـ cache memory.'],
            ['يعني إيه L1؟', 'هو <b>أسرع نوع cache</b> جوه الكمبيوتر، وأسرع كمان من ذاكرة الـ DDR4 SDRAM.']
          ] : [
            ['Is cache volatile or nonvolatile?', '<b>Volatile</b> ‡, because it is built from SRAM. One copy of the class figure has a student note that hangs it from nonvolatile. That is wrong.'],
            ['The figure says cache is "typically 256 KB or more" and main memory "typically 4 MB". Really?', 'Those sizes are <b>old</b>; today\'s are much larger ‡. Keep the idea: cache is <b>smaller and faster</b> than main memory.'],
            ['How many types of memory are there?', 'The newer slides count <b>three</b>: 1. RAM, 2. ROM, 3. cache memory.'],
            ['What is L1?', 'The <b>fastest type of cache</b> memory built into a computer, faster even than DDR4 SDRAM memory.']
          ]} />`),
        page(html`
          <${H1}>${t('One is not enough', 'واحد مش كفاية')}</${H1}>
          <${Def}>${X('<b>Multiprocessing</b>: simultaneous execution of <b>two or more instructions at the same time</b>.', 'الـ <b>multiprocessing</b>: تنفيذ <b>اتنين instructions أو أكتر في نفس الوقت</b>.')}</${Def}>
          <${P} small=${true}>${X('The newer slides add: the use of <b>two or more central processing units</b> within a single computer system.', 'الـ slides الأحدث بتزود: استخدام <b>اتنين CPU أو أكتر</b> جوه كمبيوتر واحد.')}</${P}>
          <${Def}>${X('<b>Coprocessor</b>: speeds processing by executing <b>specific types of instructions while the CPU works on another processing activity</b>.', 'الـ <b>coprocessor</b>: بيسرّع الشغل لأنه بينفذ <b>أنواع معينة من الـ instructions والـ CPU شغال في حاجة تانية</b>.')}</${Def}>
          <${UL} items=${A ? ['ممكن يكون <b>جوه الـ CPU أو براه</b>، وسرعته <b>ممكن تختلف</b> عنه.', 'الـ <b>math coprocessor</b>: بيسرّع الحسابات.', 'الـ <b>graphics coprocessor</b>: بيقلل وقت التعامل مع الرسومات.'] : ['It can be <b>internal or external</b> to the CPU, and can have a <b>different clock speed</b>.', '<b>Math coprocessor</b>: speeds mathematical calculations.', '<b>Graphics coprocessor</b>: decreases the time it takes to manipulate graphics.']} />
          <${Grow} />
          <${P} small=${true}>${X('Its operations (Sheet 2, A12): floating-point arithmetic, graphics, signal processing, string processing or cryptography.', 'عملياته (سؤال A12):<span class="ltr">floating-point arithmetic, graphics, signal processing, string processing, cryptography</span>')}</${P}>`, t('Many processors', 'أكتر من processor')),

        page(html`<${Fig} name="is-coproc" head=${t('Same work, three machines', 'نفس الشغل على تلات أجهزة')} />`),

        page(html`
          <${H2}>${t('Multicore, and a word that looks like it', 'الـ multicore، وكلمة شبهه')}</${H2}>
          <${Def}>${X('<b>Multicore microprocessor</b>: combines <b>two or more independent processors into a single computer</b>. They are called <b>cores</b>, and each can sequence and execute instructions.', 'الـ <b>multicore microprocessor</b>: بيجمع <b>اتنين processors مستقلين أو أكتر في كمبيوتر واحد</b>. اسمهم <b>cores</b>، وكل core يقدر يرتب وينفذ instructions.')}</${Def}>
          <${P} small=${true}>${X('The cores run multiple instructions at the same time, so <b>more processing</b> is completed in a given amount of time. The figure shows <b>three CPUs</b>, each with its own <b>register and cache</b>, joined to <b>one shared memory</b>.', 'الـ cores بتشتغل مع بعض، فبنخلص <b>شغل أكتر</b> في نفس الوقت. والرسمة فيها <b>تلاتة CPU</b>، كل واحد معاه الـ <b>register والـ cache</b> بتوعه، ومتوصلين بـ <b>memory واحدة مشتركة</b>.')}</${P}>
          <${Two} a=${['Multitasking', t('More than one <b>program</b> running at the same time, managed by the <b>operating system</b> (Lecture 6).', 'أكتر من <b>برنامج</b> شغال في نفس الوقت، والـ <b>operating system</b> بينظمهم (Lecture 6).')]} b=${['Multiprocessing', t('Two or more <b>instructions</b> at the same time. Needs more than one processor, core or coprocessor.', 'أكتر من <b>instruction</b> في نفس الوقت، ومحتاج أكتر من processor أو core أو coprocessor.')]} />
          <${Grow} />
          <${Hand} red=${true}>${t('Exam 2023/24 asked you to define both.', 'امتحان 2023/24 طلب تعريف الاتنين')}</${Hand}>`),

        page(html`
          <${Box} kind="exam">${mq('e-cop', /^speeds processing by executing/)}</${Box}>`),

        page(html`
          <${H1}>${t('Many hands, one task', 'إيدين كتير وشغلانة واحدة')}</${H1}>
          <${Def}>${X('<b>Parallel computing</b>: simultaneous execution of the <b>same task on multiple processors</b> to obtain results <b>faster</b>.', 'الـ <b>parallel computing</b>: تنفيذ <b>نفس الـ task على كذا processor</b> في نفس الوقت عشان النتيجة تطلع <b>أسرع</b>.')}</${Def}>
          <${P} small=${true}>${X('Large problems can often be <b>divided into smaller ones</b>, solved at the same time. The figure cuts one problem into <b>four parts</b>, each a stream of instructions for its own processor.', 'المشكلة الكبيرة <b>بتتقسم لمشاكل أصغر</b> تتحل مع بعض. الرسمة فيها problem مقسومة <b>أربع أجزاء</b>، وكل جزء رايح لـ processor لوحده.')}</${P}>
          <${P} small=${true}>${X('Most frequent uses: <b>modeling, simulation, and analyzing large amounts of data</b>.', 'أكتر استخداماته: الـ <b>modeling</b>، والـ <b>simulation</b>، و <b>تحليل كميات كبيرة من الـ data</b>.')}</${P}>
          <${Grow} />
          <${Talk} who="mgr">${X('One report, four employees, a quarter each. Done by lunch! (our picture)', 'تقرير واحد وأربع موظفين، وكل واحد عليه ربع. خلصنا قبل الغدا! (تشبيه من عندنا)')}</${Talk}>`),

        page(html`
          <${H2}>${t('Now with thousands', 'ودلوقتي بالآلاف')}</${H2}>
          <${Def}>${X('<b>Massively parallel processing</b>: speeds processing by linking <b>hundreds or thousands of processors</b> to operate at the same time, or in parallel. Each processor has <b>its own bus, memory, disks, copy of the operating system, and applications</b>.', 'الـ <b>massively parallel processing</b>: بيربط <b>مئات أو آلاف الـ processors</b> يشتغلوا مع بعض. وكل processor معاه <b>بتاعه لوحده</b>: الـ bus، والـ memory، والـ disks، ونسخة من الـ operating system، والـ applications.')}</${Def}>
          <${P} small=${true}>${X('<b>Two approaches</b> to parallel computing:', 'فيه <b>طريقتين</b> للـ parallel computing:')}</${P}>
          <${Two} a=${['SIMD', t('<b>Single</b> instruction/multiple data. All do the <b>same</b> instruction on different data ‡.', 'اختصار:<span class="ltr"><b>single</b> instruction/ multiple data</span>كلهم <b>نفس الأمر</b> على data مختلفة ‡.')]} b=${['MIMD', t('<b>Multiple</b> instruction/multiple data. <b>Different</b> instructions on different data ‡.', 'اختصار:<span class="ltr"><b>multiple</b> instruction/ multiple data</span>كل واحد <b>أمر مختلف</b> على data مختلفة ‡.')]} />
          <${Grow} />
          <${Hand}>${t('SI = Same Instruction. MI = Mixed Instructions. (our trick)', 'أول حرفين: SI أمر واحد، و MI أوامر كتير (حيلة من عندنا)')}</${Hand}>`),

        page(html`<${Fig} name="is-simd" head=${t('Press Run, then switch to MIMD', 'اضغط Run، وبعدها جرّب MIMD')} />`),

        page(html`
          <${Box} kind="exam">
            ${mq('e-mp', /^simultaneous execution of two or more/)}<${Gap} h=${10} />
            ${mq('e-par', /^simultaneous execution of the same task/)}</${Box}>`),

        page(html`
          <${Box} kind="exam">${mq('e-pp', /best describes parallel processing/)}</${Box}>
          <${Grow} />
          <${Talk} who="lens">${X('Before you pick, underline one word in the sentence: <b>instructions</b> or <b>same task</b>?', 'قبل ما تختار، حط خط تحت كلمة واحدة: مكتوب <b>instructions</b> ولا <b>same task</b>؟')}</${Talk}>`),

        page(html`
          <${Box} kind="exam" title=${PRAC}>${pq('p-mpp', /each processor has its own/)}</${Box}>
          <${Grow} />
          <${Hand}>${t('Hundreds or thousands of processors, and each one is complete by itself.', 'مئات أو آلاف الـ processors، وكل واحد كامل لوحده')}</${Hand}>`),

        page(html`
          <${H1}>${t('The grid', 'الـ grid')}</${H1}>
          <${Def}>${X('<b>Grid computing</b>: use of a <b>collection of computers, often owned by multiple individuals or organizations</b>, to work in a <b>coordinated manner</b> to solve a <b>common problem</b>.', 'الـ <b>grid computing</b>: استخدام <b>مجموعة كمبيوترات، غالبًا ملك كذا شخص أو مؤسسة</b>، يشتغلوا <b>بشكل منسق</b> عشان يحلوا <b>مشكلة مشتركة</b>.')}</${Def}>
          <${P} small=${true}>${X('In the figure "How Grid Computing Works", users\' PCs reach a <b>control node</b> through the network, and the control node <b>shares the work</b> among servers in different places.', 'في رسمة <bdi dir="ltr">"How Grid Computing Works"</bdi> أجهزة المستخدمين بتوصل لـ <b>control node</b> عن طريق الشبكة، وهو <b>بيوزع الشغل</b> على servers في أماكن مختلفة.')}</${P}>
          <${Hand} red=${true} arrow="down">${t('This definition is in all five finals!', 'التعريف ده جه في الخمس finals كلهم!')}</${Hand}>
          <${Grow} />
          <${Box} kind="brain">${S('Which words in the definition could never describe one computer in one office?', 'أنهي كلام في التعريف مينفعش يوصف كمبيوتر واحد في مكتب واحد؟')}<${Gap} h=${6} />
            <${Reveal} id="gridw"><${Hand}>${t('"collection of computers" and "multiple owners"', 'مجموعة كمبيوترات، وكذا مالك')}</${Hand}></${Reveal}></${Box}>`, t('Grid and cloud', 'الـ grid والـ cloud')),

        page(html`
          <${Box} kind="exam">${mq('e-grid', /common problem is called:/)}</${Box}>
          <${Grow} />
          <${Hand}>${t('collection of computers + multiple owners + common problem', 'مجموعة كمبيوترات + كذا مالك + مشكلة مشتركة')}</${Hand}>`),

        page(html`
          <${H1}>${t('The cloud', 'الـ cloud')}</${H1}>
          <${P} small=${true}>${X('<b>Cloud computing</b>, three points:', 'الـ <b>cloud computing</b> في تلات نقط:')}</${P}>
          <${OL} items=${A ? ['بيستخدم <b>cluster ضخم من الكمبيوترات شغال كـ host</b>، عشان يشغل applications محتاجة أداء عالي.', 'بيدعم <b>أنواع applications أكتر من الـ grid</b>.', 'بيجمع الـ resources عشان <b>الـ software هو اللي يديرها مش الناس</b>.'] : ['Uses a <b>giant cluster of computers, that serves as a host</b>, to run applications that require high-performance computing.', 'Supports a <b>wider variety of applications than grid computing</b>.', 'Pools computing resources so they can be <b>managed primarily by software rather than people</b>.']} />
          <${P} small=${true}>${X('<b>Three types of services</b> (Sheet 2, A14): <b>infrastructure</b> service, <b>platform</b> service, <b>application</b> service.', 'خدماته <b>تلات أنواع</b> (سؤال A14): الـ <b>infrastructure</b> service، والـ <b>platform</b> service، والـ <b>application</b> service.')}</${P}>
          <${P} small=${true}>${X('In the figure, the cloud (servers, virtual desktop, software platform, application, storage data) is connected by the <b>Internet</b>, through a <b>router</b> and a <b>switch</b>, to end users: mobile, laptop, printer, desktops.', 'في الرسمة، الـ cloud جواه servers و virtual desktop و software platform و application و storage data، وبيوصل من الـ <b>Internet</b> وبعده <b>router</b> و <b>switch</b> للمستخدمين: موبايل ولابتوب و printer و desktops.')}</${P}>
          <${Grow} />
          <${Hand}>${t('Example (Exam 2026/27): your files on Google Drive', 'مثال من الامتحان: ملفاتك على Google Drive')}</${Hand}>`),

        page(html`
          <${Box} kind="exam">
            ${mq('e-cl', /^the system which uses giant cluster/)}<${Gap} h=${10} />
            ${mq('e-gd', /example of cloud computing/)}</${Box}>`),

        page(html`
          <${Fireside} sub=${t("Tonight's talk: Grid and Cloud. Who is who?", 'سهرة الليلة: الـ Grid والـ Cloud. مين فيهم مين؟')} />
          <${Chat} names=${['Grid', 'Cloud']} lines=${A ? [
            [0, 'أنا كمبيوترات كتير، وغالبًا <b>لكذا مالك</b>.'],
            [1, 'وأنا <b>cluster ضخم</b> شغال كـ <b>host</b>.'],
            [0, 'إحنا بنتجمع على <b>مشكلة مشتركة</b> واحدة.'],
            [1, 'وأنا بشغّل <b>أنواع applications أكتر</b> منك بكتير.'],
            [0, 'وعندي control node بيوزع الشغل بشكل <b>منسق</b>.'],
            [1, 'والـ resources عندي بيديرها الـ <b>software</b>، مش الناس.'],
            [0, 'امتحان <bdi dir="ltr">2024/25</bdi> كتب تعريفي وسمّاه باسمك!'],
            [1, 'وعشان كده الإجابة كانت <b>False</b>.']
          ] : [
            [0, 'I am many computers, often with <b>many owners</b>.'],
            [1, 'I am a <b>giant cluster</b> that serves as a <b>host</b>.'],
            [0, 'We come together for one <b>common problem</b>.'],
            [1, 'I run a much <b>wider variety of applications</b>.'],
            [0, 'My work is <b>coordinated</b>: a control node shares it out.'],
            [1, 'My resources are managed by <b>software</b> rather than people.'],
            [0, 'Exam 2024/25 gave my definition <b>your</b> name!'],
            [1, 'And that is why the answer was <b>False</b>.']
          ]} />
          <${Grow} />
          <${Hand}>${t('(our chat; the facts are the lecture\'s)', '(الدردشة من عندنا، والمعلومات من المحاضرة)')}</${Hand}>`),

        page(html`
          <${Box} kind="exam">${mq('e-gtf', /common problem is called cloud computing/)}</${Box}>
          <${Box} kind="watch">${S('Never trust the name at the end of the sentence. Find the <b>key words</b> first: "owned by multiple" and "common problem" = <b>grid</b>.', 'متصدقش الاسم اللي في آخر الجملة. دوّر على <b>الكلمة المفتاحية</b> الأول: لو فيها owned by multiple أو common problem تبقى <b>grid</b>.')}</${Box}>`),

        page(html`<${Fig} name="is-four" head=${t('Four look-alikes, side by side', 'الأربعة الشبه بعض، جنب بعض')} />`),
        page(html`
          <${H2}>${t('Name that term', 'سمّي المصطلح')}</${H2}>
          <${Box} kind="pencil"><${P} small=${true}>${X('<b>MP</b> multiprocessing, <b>PC</b> parallel, <b>GC</b> grid, <b>CC</b> cloud. (Scenes 4 and 5 are ours.)', 'الاختصارات: <b>MP</b> هو multiprocessing، و <b>PC</b> هو parallel، و <b>GC</b> هو grid، و <b>CC</b> هو cloud. (آخر موقفين من عندنا.)')}</${P}><${Gap} h=${4} />
            <${Sort} id="terms" bins=${[['MP', 'multiprocessing'], ['PC', 'parallel'], ['GC', 'grid'], ['CC', 'cloud']]} items=${A ? [['نفس الـ task على كذا processor', 1], ['عبارة عن giant cluster شغال كـ host', 3], ['اتنين instructions في نفس الوقت', 0], ['جامعات بتشارك أجهزتها في بحث واحد', 2], ['صورة واحدة متقسمة على 4 processors', 1]] : [['Same task on multiple processors', 1], ['Giant cluster that serves as a host', 3], ['Two or more instructions at once', 0], ['Universities share their computers for one study', 2], ['One photo cut among 4 processors', 1]]} /></${Box}>`, t('Practice for the exam', 'تدريب على الامتحان')),

        page(html`
          <${H2}>${t('Fill the table: Midterm 2023/24, Model B', 'املا الجدول: midterm 2023/24 Model B')}</${H2}>
          <${P} small=${true}>${X('Tap a word, then its sentence.', 'اضغط على الكلمة، وبعدها جملتها.')}</${P}>
          <${Match} id="mB" left=${['Cache memory', '1TB', 'Parallel computing']} right=${[st(/same task on multiple/, 'SRAM'), st(/equal 1024 GB/), st(/high-speed memory that a processor/, 'TPS')]} answer=${[2, 1, 0]} />
          <${Grow} />
          <${Box} kind="watch">${S('The word list in the exam is longer than the sentences. Some words belong to other lectures: do not look for a place for every word.', 'قايمة الكلمات أطول من الجمل، وفيها كلمات من محاضرات تانية. متدوّرش على مكان لكل كلمة.')}</${Box}>`),

        page(html`
          <${H2}>${t('And Midterm 2023/24, Model A', 'ونفس السنة، Model A')}</${H2}>
          <${Match} id="mA" left=${['CPU', 'Multiprocessing', 'Grid computing', '1GB']} right=${[st(/collection of computers/, '1GB'), st(/equal 1024 MB/), st(/sequences and executes/, 'CBIS'), st(/two or more instructions/, 'CBIS')]} answer=${[2, 3, 0, 1]} />`),

        page(html`
          <${H1}>${t('Exam corner: answer, then look', 'ركن الامتحان: جاوب وبعدها بص')}</${H1}>
          <${P} small=${true}>${X('<b>2022/23 and 2025/26:</b> the machine instruction cycle, with the diagram.', 'امتحان <bdi dir="ltr">2022/23</bdi> و <bdi dir="ltr">2025/26</bdi>: الـ machine instruction cycle بالرسمة.')}</${P}>
          <${Reveal} id="w1"><${Hand}>${X('Fetch, decode (I-time). Execute, store (E-time).', 'خطوتين لكل مرحلة:<span class="ltr">fetch, decode / execute, store</span>')}</${Hand}></${Reveal}>
          <${P} small=${true}>${X('<b>2023/24:</b> RAM versus ROM, with the types.', 'امتحان <bdi dir="ltr">2023/24</bdi>: مقارنة RAM و ROM مع الأنواع.')}</${P}>
          <${Reveal} id="w2"><${Hand}>${t('Volatile and temporary; nonvolatile and permanent. Plus Figure 3.4.', 'الأولى volatile مؤقتة، والتانية nonvolatile دايمة، ومعاهم Figure 3.4')}</${Hand}></${Reveal}>
          <${P} small=${true}>${X('<b>2022/23:</b> define grid computing, parallel computing, multiprocessing.', 'امتحان <bdi dir="ltr">2022/23</bdi>: عرّف الـ grid والـ parallel والـ multiprocessing.')}</${P}>
          <${Reveal} id="w3"><${Hand}>${t('Many owners. Same task. Two or more instructions.', 'المفاتيح: كذا مالك، ونفس الـ task، واتنين instructions أو أكتر')}</${Hand}></${Reveal}>
          <${P} small=${true}>${X('<b>2023/24:</b> define multitasking and multiprocessing.', 'امتحان <bdi dir="ltr">2023/24</bdi>: عرّف الـ multitasking والـ multiprocessing.')}</${P}>
          <${Reveal} id="w4"><${Hand}>${t('Programs, managed by the OS. Instructions, on several processors.', 'الأول برامج، والتاني instructions')}</${Hand}></${Reveal}>`),

        page(html`
          <${Bullets} items=${A ? [
            'مكونات الـ hardware <b>ستة</b>، والـ hardware بيخدم الاحتياج مش العكس.', 'الـ CPU جواه الـ <b>ALU</b> (حساب ومقارنة)، والـ <b>control unit</b> (decode وتنسيق)، والـ registers.', 'الـ machine cycle أربع خطوات:<span class="ltr">fetch, decode, execute, store</span>', 'الـ GHz مليارات <b>cycles</b>، والـ MIPS ملايين <b>instructions</b>.', 'كل وحدة تخزين <b>1,024</b> مرة قد اللي قبلها، والـ byte فيه 8 bits.', 'الـ RAM مؤقتة و <b>volatile</b>، والـ ROM دايمة و <b>nonvolatile</b>.', 'الـ cache أسرع من الـ main memory: يا hit يا miss.', 'الـ multiprocessing يعني <b>instructions</b>، والـ parallel يعني <b>نفس الـ task</b>.', 'الـ grid <b>كذا مالك</b> ومشكلة مشتركة، والـ cloud <b>cluster ضخم</b> شغال كـ host.'
          ] : [
            '<b>Six</b> hardware components. Hardware serves the needs, not the other way round.', 'CPU = <b>ALU</b> (calculate, compare) + <b>control unit</b> (access, decode, coordinate) + registers.', 'Machine cycle: fetch, decode (I-time), execute, store (E-time).', 'GHz = billions of <b>cycles</b>; MIPS = millions of <b>instructions</b>, per second.', '8 bits = 1 byte; each storage unit is <b>1,024</b> times the one before.', 'RAM: temporary, <b>volatile</b>. ROM: permanent, <b>nonvolatile</b>.', 'Cache is accessed more rapidly than main memory: hit or miss.', 'Multiprocessing: <b>instructions</b>. Parallel: <b>same task</b>.', 'Grid: <b>many owners</b>, common problem. Cloud: <b>giant cluster</b> as a host.'
          ]} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('Cycle complete', 'الـ cycle خلصت')}</${H1}>
            <${P}>${t('You fetched, decoded and executed. Now store it: take the quiz.', 'جبت وفهمت ونفّذت. فاضل تخزّن: حل الكويز.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [4], t: Date.now() } }}>${t('Take the Lecture 4 quiz', 'حل كويز المحاضرة 4')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 4, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 4, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
