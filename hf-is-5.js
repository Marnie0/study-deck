// Head First chapter for Introduction to Information Systems Lecture 5 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Chapter 3 part 2: secondary storage, access methods, magnetic / optical / solid state, enterprise storage, data entry / data input / source data automation, the 14 input devices, output and
// special-purpose devices, the eight computer types, selecting and upgrading. Every fact comes from the lecture's notes; analogies and scenarios marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.is = H.chapters.is || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-is5')) {
    const s = document.createElement('style'); s.id = 'hf-css-is5';
    s.textContent = `
.hfb .hf-is5-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-is5-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; }
.hfb .hf-is5-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-is5-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-is5-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.48; }
.hfb .hf-is5-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-is5-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); }
.hfb .hf-is5-two > div.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 30%, transparent); }
.hfb .hf-is5-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--ink); }
.hfb .hf-is5-two p{ margin:0; font-size:13.5px; line-height:1.34; color:var(--ink); } .hf-ar .hf-is5-two p{ line-height:1.52; }
.hfb .hf-is5-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; counter-reset:i5; }
.hfb .hf-is5-ol.c2{ grid-template-columns:1fr 1fr; gap:6px 10px; }
.hfb .hf-is5-ol li{ position:relative; padding-left:26px; font-size:14px; line-height:1.34; color:var(--ink); counter-increment:i5; }
.hfb .hf-is5-ol li::before{ content:counter(i5); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-is5-ol li{ padding-left:0; padding-right:26px; line-height:1.52; } .hf-ar .hf-is5-ol li::before{ left:auto; right:0; top:2px; }
.hfb .hf-is5-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:8px; background:var(--paper); }
.hfb .hf-is5-tabs{ display:flex; gap:4px; }
.hfb .hf-is5-tabs button{ flex:1 1 0; min-width:0; font:800 13.5px/1 var(--body); min-height:32px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-is5-tabs button.ok{ border-color:var(--ok); color:var(--ok); } .hfb .hf-is5-tabs button.no{ border-color:var(--hf-red); color:var(--hf-red); }
.hfb .hf-is5-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-is5-scn{ margin:0; min-height:76px; font:600 14.5px/1.38 var(--body); color:var(--ink); padding:7px 10px; background:var(--hf-grey); border-left:4px solid var(--hf-k); }
.hf-ar .hf-is5-scn{ border-left:0; border-right:4px solid var(--hf-k); font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-is5-pick{ display:grid; gap:5px; } .hfb .hf-is5-pick.c2{ grid-template-columns:1fr 1fr; }
.hfb .hf-is5-pick button{ font:600 13.5px/1.2 var(--body); min-height:36px; padding:4px 10px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:left; }
.hfb .hf-is5-pick button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); background:color-mix(in srgb, var(--ok) 12%, var(--paper)); }
.hfb .hf-is5-pick button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-is5-pick button b{ display:inline-block; width:22px; color:var(--hf-k); }
.hfb .hf-is5-fb{ margin:0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:42px; } .hf-ar .hf-is5-fb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-is5-calc{ display:grid; gap:3px; direction:ltr; padding:7px 10px; border-radius:6px; background:var(--hf-grey); font:600 14px/1.5 var(--mono); color:var(--ink); }
`;
    document.head.appendChild(s);
  }

  // one scenario at a time, one tap to answer; used for the storage options, the three data words and the input devices
  function Pick({ id, opts, scn, c2 }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id + ':k', 0), [pick, setPick] = H.K.useSlot(id, {});
    const s = scn[k], p = pick[k], n = scn.length, right = scn.filter((x, j) => pick[j] === x.a).length;
    return html`<div className="hf-is5-game hf-in">
      <div className="hf-is5-tabs" dir="ltr" role="group" aria-label="Situations">${scn.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${pick[j] == null ? '' : pick[j] === x.a ? 'ok' : 'no'} onClick=${() => setK(j)} aria-label=${'Situation ' + (j + 1)}>${j + 1}</button>`)}</div>
      <p className="hf-is5-scn">${ar ? s.ar : s.en}</p>
      <div className=${'hf-is5-pick' + (c2 ? ' c2' : '')} dir="ltr">${opts.map((f, j) => html`<button key=${j} className=${p == null ? '' : j === s.a ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p == null && setPick(Object.assign({}, pick, { [k]: j }))}>${f}</button>`)}</div>
      <p className="hf-is5-fb">${p == null ? (ar ? 'اختار إجابة واحدة.' : 'Tap one answer.') : ar ? (p === s.a ? 'صح! ' : 'مش دي. الإجابة اللي بالأخضر: ') + s.wa : (p === s.a ? 'Right: ' : 'Not that one. The green one: ') + s.w}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setK((k + 1) % n)}>${ar ? 'اللي بعده' : 'Next one'}</button>
        <button className="hf-btn" onClick=${() => { const o = {}; scn.forEach((x, j) => { o[j] = x.a; }); setPick(o); }}>${ar ? 'ورّيني الحل' : 'Show answers'}</button>
        ${Object.keys(pick).length > 0 && html`<span className="hf-score"><bdi dir="ltr">${right} / ${n}</bdi></span>`}</div></div>`;
  }

  // tap the eight computer types in the slides' order
  const TYPES = ['Handheld computers', 'Portable computers', 'Thin client', 'Desktop computers', 'Workstations', 'Servers', 'Mainframe computers', 'Supercomputers'], SHOWN = [5, 1, 7, 3, 0, 6, 2, 4];
  function OrderGame() {
    const ar = useAr(), [seq, setSeq] = H.K.useSlot('ord', []), full = seq.length === 8, good = full && seq.every((x, i) => x === i);
    return html`<div className="hf-is5-game hf-in">
      <div className="hf-is5-pick" dir="ltr">${SHOWN.map(j => { const at = seq.indexOf(j); return html`<button key=${j} className=${full ? (at === j ? 'ok' : 'no') : ''} aria-pressed=${String(at >= 0)} onClick=${() => { if (full) return; setSeq(at >= 0 ? seq.filter(x => x !== j) : seq.concat(j)); }}><b>${at >= 0 ? at + 1 : '·'}</b>${TYPES[j]}</button>`; })}</div>
      <p className="hf-is5-fb">${!full ? (ar ? 'اضغط عليهم بترتيب السلايدات. لو غلطت اضغط تاني على نفس الاختيار.' : "Tap them in the slides' order. Tap one again to take it back.") : good ? (ar ? 'تمام! من الإيد لحد القاعة.' : 'Exactly: from the hand to the hall.') : (ar ? 'مش مظبوط. الأحمر مكانه غلط. اضغط امسح وجرّب تاني.' : 'Not quite. The red ones are in the wrong place. Clear and try again.')}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setSeq([0, 1, 2, 3, 4, 5, 6, 7])}>${ar ? 'ورّيني الترتيب' : 'Show the order'}</button><button className="hf-btn" disabled=${!seq.length} onClick=${() => setSeq([])}>${ar ? 'امسح' : 'Clear'}</button></div></div>`;
  }

  H.chapters.is[5] = {
    title: 'Storage, Input and Output Devices, Computer Types', kicker: 'Chapter 5', run: 'storage and devices',
    ar: { title: 'التخزين وأجهزة الـ input والـ output وأنواع الكمبيوترات', kicker: 'الفصل 5', run: 'التخزين والأجهزة' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 5), arL = (window.AR && window.AR.is && window.AR.is.lectures && window.AR.is.lectures[5]) || {};
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' questions (with src); our own practice questions come from the quiz or the extra set
      const mq = (id, re) => { const i = lec.quiz.findIndex(x => x.src && re.test(strip(x.q))); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${(arL.quiz || [])[i]} />`; };
      const pq = (id, re) => { const k = lec.quiz.some(x => !x.src && re.test(strip(x.q))) ? 'quiz' : 'extra', i = lec[k].findIndex(x => !x.src && re.test(strip(x.q))); return html`<${MCQ} id=${id} q=${lec[k][i]} why=${(arL[k] || [])[i]} />`; };
      const page = (el, sec) => ({ el, sec });
      const OL = ({ items, c2 }) => html`<ol className=${'hf-is5-ol hf-in' + (c2 ? ' c2' : '')}>${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
      const TB = ({ cols, rows, head }) => html`<div className="hf-is5-tb hf-in" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-is5-two hf-in"><div className="k"><b className="t">${T(a[0])}</b><p>${T(a[1])}</p></div><div><b className="t">${T(b[0])}</b><p>${T(b[1])}</p></div></div>`;
      const S = (en, ar) => html`<p className="hf-p small">${X(en, ar)}</p>`;
      const PX = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('You typed two pages of a report. The power goes off. You press the button again and one page is still there. Where was each page?', 'كتبت صفحتين من تقرير، والكهربا قطعت. شغّلت الجهاز تاني ولقيت صفحة واحدة بس. كل صفحة كانت متخزنة فين؟')}</${Box}>
          ${PX('Last lecture was about the CPU and <b>primary storage</b>. This one is about everything around them: where data is kept, how it gets in, and how it comes out.', 'المحاضرة اللي فاتت كانت عن الـ CPU والـ <b>primary storage</b>. ودي عن اللي حواليهم: الداتا بتتحفظ فين، وبتدخل إزاي، وبتطلع إزاي.')}
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${t('This mark means: true, but not written in the slides.', 'العلامة دي معناها: معلومة صح، بس مش مكتوبة في السلايدات.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('Tap the page edges, swipe, or use the arrow keys.', 'اضغط على طرف الصفحة، أو اسحب، أو استخدم الأسهم.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">5</span><span className="t">${A ? html`الفصل الخامس<br/>التخزين والأجهزة` : html`Chapter five<br/>Storage and devices`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Keep It, Feed It, Show It', 'احفظها، دخّلها، اعرضها')}</${H1}></div>
          <${Talk} who="mem">${X('I am RAM. I am fast. But when the power goes, I forget everything.', 'أنا الـ RAM. سريع جدًا. بس لما الكهربا تقطع بنسى كل حاجة.')}</${Talk}>
          <${Talk} who="disk" flip=${true}>${X('I am the hard disk. I am slower, and I <b>remember</b>.', 'وأنا الـ hard disk. أبطأ منك، بس <b>بفتكر</b>.')}</${Talk}>
          ${PX('In this chapter: <b>2</b> access methods, <b>3</b> storage technologies, <b>4</b> enterprise storage options, <b>14</b> input devices, <b>6</b> output devices and <b>8</b> computer types.', 'في الفصل ده: طريقتين للوصول للداتا، و <b>3</b> تكنولوجيات تخزين، و <b>4</b> اختيارات تخزين للشركات، و <b>14</b> جهاز input، و <b>6</b> أجهزة output، و <b>8</b> أنواع كمبيوترات.')}`, t('Secondary storage', 'الـ secondary storage')),

        page(html`
          <${H1}>${t('What is secondary storage?', 'يعني إيه secondary storage؟')}</${H1}>
          <${Def}>${X('<b>Secondary storage</b> keeps programs and data for a <b>long time</b>, outside main memory, until they are needed.', 'الـ <b>secondary storage</b> بيحفظ البرامج والداتا <b>لمدة طويلة</b>، بره الـ main memory، لحد ما نحتاجهم.')}</${Def}>
          ${PX('The slide sentence to memorise:', 'جملة السلايد اللي تتحفظ:')}
          <${Def}><span className="ltr" dir="ltr">${T('"Compared with memory, offers the advantages of <b>nonvolatility</b>, <b>greater capacity</b>, and <b>greater economy</b>"')}</span></${Def}>
          <${OL} items=${A ? ['الـ <b>nonvolatility</b>: الداتا بتفضل لما الكهربا تقطع.', 'الـ <b>greater capacity</b>: بيشيل أكتر بكتير من الـ main memory.', 'الـ <b>greater economy</b>: الميجا الواحدة أرخص بكتير.'] : ['<b>Nonvolatility</b>: the data stays when the power goes off.', '<b>Greater capacity</b>: it stores much more than main memory.', '<b>Greater economy</b>: each megabyte costs much less.']} />
          <${Grow} />
          <${Hand} red=${true}>${t('three advantages. Speed is not one of them!', 'تلات مميزات. والسرعة مش واحدة منهم!')}</${Hand}>`),

        page(html`
          <${H2}>${t('How do we choose it?', 'نختاره إزاي؟')}</${H2}>
          <${Def}>${X("The <b>access methods</b>, <b>storage capacities</b> and <b>portability</b> required are determined by the <b>information system's objectives</b>.", '<b>أهداف الـ information system</b> هي اللي بتحدد 3 حاجات: <b>طريقة الوصول</b>، و <b>السعة</b>، و <b>سهولة النقل</b> (portability).')}</${Def}>
          <${Two} a=${[t('Yearly backup', 'نسخة كل سنة'), t('Nobody is waiting for it. Slow, cheap <b>tape</b> is enough ‡.', 'محدش مستنيها. <b>شريط</b> رخيص وبطيء يكفي ‡.')]} b=${[t('An ATM system', 'نظام ATM'), t("It needs any customer's record <b>at once</b>. It needs <b>disks</b> ‡.", 'محتاج بيانات أي عميل <b>فورًا</b>. لازم <b>disks</b> ‡.')]} />
          <${Grow} />
          <${Talk} who="mgr">${X('So I should not ask "what is the best storage?"', 'يعني ماسألش "إيه أحسن تخزين؟"')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('Ask: "What does my <b>system</b> need to do?"', 'اسأل: "<b>السيستم</b> بتاعي محتاج يعمل إيه؟"')}</${Talk}>`),

        page(html`
          <${H2}>${t('Primary vs secondary', 'الـ primary قصاد الـ secondary')}</${H2}>
          <${TB} cols=${A ? '66px 1fr 1fr' : '74px 1fr 1fr'} head=${true} rows=${A ? [['', 'الـ primary', 'الـ secondary'], ['الوظيفة', 'فيه اللي شغالين عليه <b>دلوقتي</b>، وبيديه للـ CPU بسرعة', 'بيحفظ البرامج والداتا مدة طويلة <b>لحد ما نحتاجهم</b>'], ['السرعة', 'سريع جدًا: nanoseconds ‡', 'أبطأ: milliseconds للـ hard disk، والفلاش أسرع منه، والشريط أبطأ واحد ‡'], ['قطع الكهربا', 'الـ RAM بيتمسح، والـ ROM بيفضل', 'بيفضل (nonvolatile)'], ['السعة', 'أصغر', 'أكبر'], ['سعر الميجا', 'أغلى', 'أرخص'], ['المكان', 'جنب الـ CPU', 'بره الـ main memory'], ['أمثلة', 'الـ RAM والـ ROM والـ cache', 'الشريط والـ disk والـ RAID والـ CD والـ DVD والفلاش']]
            : [['Point', 'Primary', 'Secondary'], ['Function', 'Holds what is in use <b>now</b>; gives it to the CPU rapidly', 'Keeps programs and data for a long time, <b>until needed</b>'], ['Speed', 'Very fast: nanoseconds ‡', 'Slower: milliseconds for a hard disk; flash is faster; tape is the slowest ‡'], ['Power loss', 'RAM is lost. ROM stays', 'Nonvolatile: contents stay'], ['Capacity', 'Smaller', 'Greater'], ['Cost per MB', 'Higher', 'Lower'], ['Place', 'Closely associated with the CPU', 'Outside main memory'], ['Examples', 'RAM, ROM, cache memory', 'Tapes, disks, RAID, CD, DVD, flash memory, memory cards']]} />
          <${Grow} />
          <${Hand} red=${true}>${t('5 marks in the Summer Exam 2026/2027', 'جت بـ 5 درجات في امتحان الصيف 2026/2027')}</${Hand}>`, t('Primary vs secondary', 'الـ primary والـ secondary')),

        page(html`<${Fig} name="is-power" head=${t('Try it: type, save, cut the power', 'جرّب: اكتب، واحفظ، واقطع الكهربا')} />`),

        page(html`
          <${Box} kind="watch">${S('Do not write "all primary storage loses its data". Only <b>RAM</b> (and cache) is volatile. <b>ROM</b> is primary storage too, and it is <b>nonvolatile</b>.', 'ماتكتبش إن كل الـ primary storage بيمسح. اللي volatile هو الـ <b>RAM</b> (ومعاه الـ cache). والـ <b>ROM</b> من الـ primary برضه، بس <b>nonvolatile</b>.')}</${Box}>
          <${Box} kind="exam" title=${t('Written question, Sheet 2', 'سؤال مقالي، شيت 2')}>${S('<span class="ltr">"How does the role of main memory differ from the role of secondary storage?"</span>', 'السؤال:<span class="ltr">"How does the role of main memory differ from the role of secondary storage?"</span>')}
            <${Reveal} id="w-role">${S('<b>Main memory</b>: close to the CPU, holds what is used now, gives it to the CPU rapidly; RAM is volatile.<br><b>Secondary storage</b>: keeps programs and data for a long time; nonvolatile, greater capacity, greater economy, but slower.<br>Then give examples of each.', 'الـ <b>main memory</b>: جنب الـ CPU، وفيه اللي شغالين عليه دلوقتي، وبيديه للـ CPU بسرعة، والـ RAM نوعه volatile.<br>الـ <b>secondary storage</b>: للحفظ الطويل، و nonvolatile، ومساحته أكبر وأرخص، بس أبطأ.<br>وبعدين اكتب أمثلة على كل نوع.')}</${Reveal}></${Box}>
          <${Grow} />
          <${Talk} who="mem">${X('Remember: I am the one who forgets. My brother ROM never does.', 'افتكر: أنا اللي بنسى. أخويا الـ ROM مابينساش.')}</${Talk}>`),

        page(html`
          <${H1}>${t('Two ways to reach a record', 'طريقتين توصل بيهم للـ record')}</${H1}>
          <${Def}>${X('<b>Sequential access</b>: records must be retrieved <b>in order</b>. Devices: <b>sequential access storage devices (SASDs)</b>, such as <b>magnetic tape</b>.', 'الـ <b>sequential access</b>: الـ records لازم تتجاب <b>بالترتيب</b>. أجهزته اسمها <b>SASDs</b>، زي الـ <b>magnetic tape</b>.<span class="ltr">sequential access storage devices</span>')}</${Def}>
          <${Def}>${X('<b>Direct access</b>: records can be retrieved <b>in any order</b>. Devices: <b>direct access storage devices (DASDs)</b>, such as the <b>hard disk drive (HDD)</b>.', 'الـ <b>direct access</b>: الـ records تتجاب <b>بأي ترتيب</b>. أجهزته اسمها <b>DASDs</b>، زي الـ <b>hard disk drive (HDD)</b>.<span class="ltr">direct access storage devices</span>')}</${Def}>
          <${Grow} />
          ${PX('<b>Which one when?</b> Sequential suits reading everything from start to end, such as a backup. Direct suits asking for one record at any moment, such as one student\'s result ‡.', 'إمتى ده وإمتى ده؟ الـ sequential لما تقرا كل حاجة من الأول للآخر زي الـ backup. والـ direct لما تطلب record واحد في أي وقت، زي نتيجة طالب ‡.')}
          <${Hand}>${t('ours: a cassette, or a book with page numbers', 'تشبيه من عندنا: شريط كاسيت، قصاد كتاب صفحاته مترقمة')}</${Hand}>`, t('Access methods', 'طرق الوصول')),

        page(html`<${Fig} name="is-access" head=${t('A file of 100 records', 'ملف فيه 100 record')} />`),

        page(html`
          <${Box} kind="pencil" title=${t('In order, or in any order?', 'بالترتيب ولا بأي ترتيب؟')}>${S('S = sequential, D = direct.', 'الحروف: S يعني sequential، و D يعني direct.')}</${Box}>
          <${Sort} id="acc" bins=${[['S', 'Sequential'], ['D', 'Direct']]} items=${A ? [['الـ magnetic tape', 0], ['الـ hard disk drive', 1], ['الـ SASD', 0], ['الـ DASD', 1], ['الـ CD والـ DVD ‡', 1], ['الفلاشة ‡', 1], ['عشان توصل لرقم 50 بتعدّي على 49', 0]] : [['Magnetic tape', 0], ['Hard disk drive', 1], ['SASD', 0], ['DASD', 1], ['CD and DVD ‡', 1], ['USB flash drive ‡', 1], ['To reach record 50 it passes 49 records', 0]]} />
          <${Grow} />
          <${Hand}>${t('In this lecture the only sequential medium is tape.', 'الوحيد اللي sequential في المحاضرة دي هو الشريط.')}</${Hand}>`),

        page(html`
          <${Box} kind="exam">${mq('e-any', /retrieve records in any order/)}</${Box}>
          <${Box} kind="exam" title=${t('Practice question', 'سؤال تدريب')}>${pq('p-fast', /Secondary storage is faster than main memory/)}</${Box}>`),

        page(html`
          <${H1}>${t('Three technologies', 'تلات تكنولوجيات')}</${H1}>
          ${PX('The newer class slides sort the devices <b>by technology</b>:', 'السلايدات الأحدث بتقسم الأجهزة <b>حسب التكنولوجيا</b>:')}
          <${TB} cols="88px 1fr 1fr" head=${true} rows=${A ? [['النوع', 'بيخزن إزاي؟', 'أمثلة'], ['1. Magnetic', 'مادة مغناطيسية', 'الشريط، والـ HDD، والـ RAID، والـ virtual tape'], ['2. Optical', 'بالليزر', 'الـ CD-ROM والـ CD-R والـ CD-RW والـ DVD والـ HVD'], ['3. Solid state', 'في memory chips', 'الفلاشة والـ memory cards']] : [['Type', 'How it stores', 'Examples'], ['1. Magnetic', 'magnetic material', 'tape, HDD, RAID, virtual tape'], ['2. Optical', 'lasers', 'CD-ROM, CD-R, CD-RW, DVD, HVD'], ['3. Solid state', 'memory chips', 'USB flash drive, memory cards']]} />
          <${Grow} />
          <${Box} kind="exam" title=${t('Final 2024/2025, 5 marks', 'امتحان final 2024/2025، 5 درجات')}>${S('Mention and explain the accessing methods of records in secondary storage devices, and state its types with regard to technology used.', 'السؤال:<span class="ltr">"Mention and explain the accessing methods of records in secondary storage devices and state its types with regard to technology used."</span>')}
            <${Reveal} id="w-acc"><${Hand}>${t('sequential (SASD, tape) + direct (DASD, HDD), then magnetic, optical, solid state', 'اكتب: sequential و direct بأجهزتهم، وبعدهم magnetic و optical و solid state')}</${Hand}></${Reveal}></${Box}>`, t('Storage devices', 'أجهزة التخزين')),

        page(html`
          <${H2}>${t('1. Magnetic: tape and hard disk', 'الأول: الـ magnetic')}</${H2}>
          <${Def}>${X('<b>Magnetic tape</b>: a <b>sequential</b> secondary storage medium, now used primarily for storing <b>backups</b> of critical organizational data in the event of a disaster.', 'الـ <b>magnetic tape</b>: وسيط تخزين <b>sequential</b>، بيستخدم دلوقتي أساسًا لحفظ <b>backup</b> من داتا المؤسسة المهمة لو حصلت كارثة.')}</${Def}>
          <${Def}>${X('<b>Hard disk drive (HDD)</b>: a <b>direct access</b> storage device used to store and retrieve data from <b>rapidly rotating disks coated with magnetic material</b>.', 'الـ <b>HDD</b>: جهاز <b>direct access</b> بيخزن الداتا ويجيبها من <b>أقراص بتلف بسرعة ومتغطية بمادة مغناطيسية</b>.')}</${Def}>
          ${PX('<b>Virtual tape</b>: named on the slide without a definition. For data needed less often: it <b>appears</b> to be on tape cartridges, although some of it is really on faster hard disks.', 'الـ <b>virtual tape</b> مكتوب في السلايد من غير تعريف. للداتا اللي مش بنحتاجها كتير: <b>شكلها</b> على شرايط، بس جزء منها في الحقيقة على hard disks أسرع ‡.')}
          <${Grow} />
          <${Talk} who="disk">${X('Tape is not dead. It sleeps in a safe until the disaster comes.', 'الشريط ماماتش. ده نايم في الخزنة لحد ما تحصل كارثة.')}</${Talk}>`),

        page(html`<${Box} kind="exam">${mq('e-tape', /nonvolatile medium for backups/)}</${Box}>
          <${Grow} />
          <${Talk} who="lens">${X('Underline the clue words before you choose: <b>nonvolatile</b>, <b>backups</b>, <b>in sequence</b>.', 'حط خط تحت الكلمات المهمة قبل ما تختار: <b>nonvolatile</b>، و <b>backups</b>، و <b>in sequence</b>.')}</${Talk}>`),

        page(html`
          <${H1}>${t('RAID: disks that cover for each other', 'الـ RAID: أقراص بتسند بعض')}</${H1}>
          <${Def}><span className="ltr" dir="ltr">${T('<b>RAID</b> = <b>R</b>edundant <b>A</b>rray of <b>I</b>ndependent (or <b>I</b>nexpensive) <b>D</b>isks')}</span></${Def}>
          ${PX('The two versions of the slides describe it in two ways:', 'نسختين السلايدات واصفينه بطريقتين:')}
          <${OL} items=${A ? ['بنخزن <b>نفس الداتا في أماكن مختلفة</b> على كذا hard disk أو SSD، عشان <b>نحمي الداتا لو drive عطل</b>.', 'بنولّد <b>extra bits</b> من الداتا الموجودة، والسيستم يعمل منها <b>reconstruction map</b>. فلو hard drive عطل، يقدر <b>يرجّع الداتا اللي ضاعت</b>.'] : ['It stores the <b>same data in different places</b> on multiple hard disks or solid-state drives (SSDs), to <b>protect data in the case of a drive failure</b>.', 'It generates <b>extra bits</b> of data from existing data, so the system can create a <b>"reconstruction map"</b>. If a hard drive fails, the system can <b>rebuild lost data</b>.']} />
          <${Grow} />
          <${Hand} red=${true}>${t('one drive fails, the data survives', 'لو drive عطل، الداتا عايشة')}</${Hand}>`),

        page(html`<${Fig} name="is-raid" head=${t('Break a disk, then rebuild it', 'اكسر قرص وبعدين رجّعه')} />`),

        page(html`
          <${Box} kind="exam" title=${t('Practice question', 'سؤال تدريب')}>${pq('p-raid', /Take a simplified RAID/)}</${Box}>
          <${Grow} />
          <${Talk} who="disk">${X('Write the sum first: A + B = extra disk. Then ask which number is missing.', 'اكتب الجمع الأول، وبعدين شوف أنهي رقم ناقص:<span class="ltr">A + B = extra disk</span>')}</${Talk}>`),

        page(html`
          <${H1}>${t('2. Optical: read by light', 'التاني: الـ optical، بالليزر')}</${H1}>
          <${Def}>${X('<b>Optical secondary storage devices</b>: a form of data storage that uses <b>lasers</b> to read and write data.', 'الـ <b>optical secondary storage</b>: تخزين بيستخدم <b>الليزر</b> عشان يقرا ويكتب الداتا.')}</${Def}>
          <${UL} items=${A ? ['الـ <b>CD-ROM</b> (compact disc read-only memory): الداتا <b>ماينفعش تتعدل بعد ما تتسجل</b>.', 'الـ <b>CD-R</b> (recordable): بتكتب عليه <b>مرة واحدة</b>.', 'الـ <b>CD-RW</b> (rewritable): بتكتب عليه <b>كذا مرة</b>. الـ CD-R والـ CD-RW أشهر نوعين drives بيكتبوا CDs.', 'الـ <b>DVD</b> (digital video disc): <b>شكله زي الـ CD</b>، بس <b>بيشيل أكتر وبيوصل للداتا أسرع</b>.', 'الـ <b>HVD</b> (holographic versatile disc): سعته لحد <bdi dir="ltr">200 GB</bdi> في السلايد. فضل تكنولوجيا أبحاث ومابقاش منتج منتشر ‡.'] : ['<b>CD-ROM</b> (compact disc read-only memory): data <b>cannot be modified once it has been recorded</b>.', '<b>CD-R</b> (recordable): written <b>once</b>.', '<b>CD-RW</b> (rewritable): written <b>repeatedly</b>. CD-R and CD-RW are the two most common types of drives that can write CDs.', '<b>DVD</b> (digital video disc): <b>looks like a CD</b> but can <b>store more data and access it more quickly</b>.', '<b>HVD</b> (holographic versatile disc): up to 200 GB on the slide. It stayed a research technology and never became a common product ‡.']} />
          <${Grow} />
          <${Hand}>${t('the W in RW: ReWritable', 'حرف الـ W يعني تكتب تاني')}</${Hand}>`, t('Optical storage', 'الـ optical')),

        page(html`<${Fig} name="is-discs" head=${t('Write, write again, compare', 'اكتب، واكتب تاني، وقارن')} />`),

        page(html`
          <${H2}>${t('Do the numbers', 'احسبها')}</${H2}>
          <${TB} cols="80px 1.1fr 1fr" head=${true} rows=${[[t('Disc', 'القرص'), t('Written', 'بيتكتب عليه'), t('On the slide', 'في السلايد')], ['CD-ROM', t('already recorded', 'متسجل خلاص'), t('not given', 'مش مكتوب')], ['CD-R', t('once', 'مرة واحدة'), '<bdi dir="ltr">740 MB</bdi>'], ['CD-RW', t('repeatedly', 'كذا مرة'), '<bdi dir="ltr">740 MB</bdi>'], ['DVD', t('depends on the disc type ‡', 'حسب نوع القرص ‡'), '<bdi dir="ltr">4.7 GB</bdi>'], ['HVD', t('not given', 'مش مكتوب'), t('up to 200 GB', 'لحد <bdi dir="ltr">200 GB</bdi>')]]} />
          <div className="hf-is5-calc hf-in"><span>4,700 MB ‡ / 740 MB = 6.35</span><span>200 GB / 4.7 GB = 42.6</span></div>
          ${PX('One DVD holds more than <b>6</b> CDs. One HVD holds more than <b>42</b> DVDs.', 'الـ DVD الواحد بيشيل أكتر من <b>6</b> CDs. والـ HVD الواحد أكتر من <b>42</b> DVDs.')}
          <${Grow} />
          <${Box} kind="watch">${S('The slide writes 740 MB, but a standard CD holds about 700 MB ‡. If a question quotes the slide, its number is <b>740 MB</b>.', 'السلايد كاتب <bdi dir="ltr">740 MB</bdi>، والقرص العادي في الحقيقة حوالي <bdi dir="ltr">700 MB</bdi> ‡. لو السؤال من السلايد يبقى قصده <b><bdi dir="ltr">740 MB</bdi></b>.')}</${Box}>`),

        page(html`
          <${Box} kind="exam">${mq('e-laser', /uses laser technology/)}</${Box}>
          <${Grow} />
          <${Talk} who="lens">${X('One clue word is enough here: <b>laser</b>.', 'كلمة واحدة تكفي هنا: <b>laser</b>.')}</${Talk}>`),

        page(html`
          <${Box} kind="exam" title=${t('Practice question', 'سؤال تدريب')}>${pq('p-dvd', /backup of 37 GB/)}</${Box}>
          <${Grow} />
          <${Talk} who="disk">${X('A part of a disc still needs a whole disc. So always round <b>up</b>.', 'جزء من القرص محتاج قرص كامل. فقرّب دايمًا <b>لفوق</b>.')}</${Talk}>`),

        page(html`
          <${H1}>${t('3. Solid state: chips, no motion', 'التالت: الـ solid state، من غير حركة')}</${H1}>
          <${Def}>${X('<b>Solid state secondary storage device (SSD)</b>: stores data in <b>memory chips</b> rather than on hard disk drives or optical media.', 'الـ <b>solid state secondary storage device (SSD)</b>: بيخزن الداتا في <b>memory chips</b>، مش على hard disk ولا أقراص optical.')}</${Def}>
          ${PX('A <b>USB flash drive</b> (universal serial bus) is a commonly used SSD. It is <b>external</b> to the computer, <b>removable</b> and <b>rewritable</b>.', 'الـ <b>USB flash drive</b> (الفلاشة) مثال منتشر. ومواصفاتها: <b>external</b> بره الجهاز، و <b>removable</b> تتشال، و <b>rewritable</b> تتكتب تاني.')}
          ${PX('The slide also lists <b>memory cards</b> and <b>flash memory</b>. Memory cards are the small cards in cameras and phones ‡. Its pictures show flash drives inside a pocket knife, a watch, pens and small sticks: the message is <b>portability</b>.', 'السلايد فيه كمان <b>memory cards</b> و <b>flash memory</b>. والـ memory card هو كارت الكاميرا والموبايل الصغير ‡. والصور فيها فلاشات جوه مطواة وساعة وأقلام: الفكرة هي <b>portability</b>.')}
          <${Grow} />
          <${Box} kind="relax">${S('No moving parts: faster than a hard disk and better with shocks, but each gigabyte usually costs more ‡.', 'مفيش أجزاء بتتحرك: أسرع من الـ hard disk وبتستحمل الخبط، بس الجيجا غالبًا أغلى ‡.')}</${Box}>`, t('Solid state', 'الـ solid state')),

        page(html`
          <${Dumb} qa=${A ? [['الفلاش من chips والـ RAM من chips. يبقوا نفس الحاجة؟', 'لأ. الـ flash memory نوعه <b>nonvolatile</b> وبيحفظ الداتا من غير كهربا. والـ RAM نوعه volatile.'], ['ينفع أكتب إن الـ CD-RW magnetic عشان بيتكتب كذا مرة؟', 'لأ. النوع بيتحدد بالتكنولوجيا. الـ CD-RW بالليزر، يعني <b>optical</b>.'], ['الـ RAID ده نوع قرص جديد؟', 'لأ. ده <b>طريقة تخزين</b> على كذا قرص مع بعض.']] : [['Flash is made of chips and RAM is made of chips. Are they the same?', 'No. Flash memory is <b>nonvolatile</b>: it keeps data without power. RAM is volatile.'], ['CD-RW is rewritable like a hard disk. So is it magnetic?', 'No. The type depends on the technology. A CD-RW uses a laser, so it is <b>optical</b>.'], ['Is RAID a new kind of disk?', 'No. It is a <b>way of storing data</b> on several disks together.']]} />
          <${Grow} />
          <${Talk} who="lens">${X('A box in the exam says "laser"? Optical. "Rotating"? Magnetic. "Chips"? Solid state.', 'السؤال فيه "laser"؟ يبقى optical. فيه "rotating"؟ يبقى magnetic. فيه "chips"؟ يبقى solid state.')}</${Talk}>`),

        page(html`
          <${H2}>${t('Match the device', 'وصّل الجهاز')}</${H2}>
          <${Match} id="dev" left=${['Magnetic tape', 'HDD', 'RAID', 'CD-ROM', 'USB flash drive']} right=${A ? ['داتا في chips، وتتشال من الجهاز', 'بيرجّع الداتا لو drive عطل', 'نسخ backup، بالترتيب', 'ماينفعش يتعدل بعد التسجيل', 'أقراص بتلف بسرعة، وصول مباشر'] : ['data in chips, removable', 'rebuilds lost data if a drive fails', 'backups, read in order', 'cannot be modified once recorded', 'rapidly rotating disks, direct access']} answer=${[2, 4, 1, 3, 0]} />`),

        page(html`
          <${H1}>${t('Storage for a whole company', 'تخزين لشركة كاملة')}</${H1}>
          <${TB} cols="84px 1fr" head=${true} rows=${A ? [['الاختيار', 'يعني إيه؟'], ['Attached storage', 'أجهزة زي الشرايط والـ hard disks <b>متوصلة على طول بكمبيوتر واحد</b>.'], ['NAS', 'الـ network-attached storage: أجهزة تخزين متوصلة <b>بالـ network بدل كمبيوتر واحد</b>. منتشر في الإنترنت والـ <span style="white-space:nowrap">e-commerce</span>.'], ['SAN', 'الـ storage area network: <b>اتصال سريع</b> بين أجهزة التخزين والكمبيوترات على الشبكة.'], ['Storage as a service', 'شركة <b>بتأجر مساحة</b> للناس والمؤسسات، وبيوصلولها <b>من الإنترنت</b>. زي Google Drive (مكتوبة بخط طالب).']] : [['Option', 'What it is'], ['Attached storage', 'Devices like tapes and hard disks are <b>connected directly to a single computer</b>.'], ['NAS', 'Network-attached storage: devices connected to a <b>network instead of a single computer</b>. Common for Internet and e-commerce.'], ['SAN', 'Storage area network: <b>high-speed connections</b> between data storage devices and computers over the network.'], ['Storage as a service', "A provider <b>rents space</b> to people and organizations. Users reach it <b>via the Internet</b>. Example: Google Drive (a student's note on the slide)."]]} />
          <${Grow} />
          <${Hand}>${t('Older slides list three. The newer ones add storage as a service.', 'السلايدات القديمة فيها تلاتة، والجديدة زودت storage as a service.')}</${Hand}>`, t('Enterprise storage', 'تخزين الشركات')),

        page(html`<${Fig} name="is-enterprise" head=${t('Who is connected to what?', 'مين متوصل بإيه؟')} />`),

        page(html`
          <${Fireside} sub=${t('Tonight: NAS and SAN, always confused. (The dialogue is ours.)', 'الليلة: الـ NAS والـ SAN، دايمًا متلخبطين. (الحوار من عندنا.)')} />
          <${Chat} names=${['NAS', 'SAN']} lines=${A ? [[0, 'أنا <b>أجهزة</b> تخزين راكبة على الشبكة.'], [1, 'وأنا نفسي <b>شبكة</b>، مخصوصة للتخزين.'], [0, 'بيستخدموني كتير في الإنترنت والـ <span style="white-space:nowrap">e-commerce</span>.'], [1, 'أنا بجمع <b>أنواع مختلفة</b> من الأجهزة في <b>نظام واحد</b>.'], [0, 'المهم إننا إحنا الاتنين مش على كمبيوتر واحد.'], [1, 'صح. ده الـ <b>attached</b>.']] : [[0, 'I am storage <b>devices</b> plugged into the network.'], [1, 'I am a <b>network</b> myself, made only for storage.'], [0, 'You meet me in Internet and e-commerce applications.'], [1, 'I join <b>different types</b> of devices into a <b>single storage system</b>.'], [0, 'At least neither of us belongs to one computer.'], [1, 'Right. That one is <b>attached</b> storage.']]} />
          <${Grow} />
          <${Def}>${X('<b>SAN in full:</b> a high-speed, special-purpose network that integrates different types of data storage devices into a <b>single storage system</b> and connects them to computing resources across an <b>entire organization</b>.', 'تعريف الـ <b>SAN</b> كامل: شبكة سريعة مخصوصة، بتجمع أنواع مختلفة من أجهزة التخزين في <b>نظام تخزين واحد</b>، وبتوصله بأجهزة <b>المؤسسة كلها</b>.')}</${Def}>
          <${Hand} red=${true}>${t('the last letter: S = Storage, N = Network', 'بص على آخر حرف: S يعني Storage، و N يعني Network')}</${Hand}>`),

        page(html`
          <${H2}>${t('Draw Figure 3.9', 'ارسم الرسمة 3.9')}</${H2}>
          <${OL} items=${A ? ['على الشمال: <b>تلات كمبيوترات</b>.', 'في النص: مربع مكتوب فيه <bdi dir="ltr">Storage area network</bdi>.', 'على اليمين: <b>تلات أجهزة تخزين</b> مختلفة.', '<b>أسهم رايحة جاية</b> من كل كمبيوتر وكل جهاز للمربع.'] : ['Left: <b>three computers</b>.', 'Middle: a box, <b>"Storage area network"</b>.', 'Right: <b>three different storage devices</b>.', '<b>Two-way arrows</b> join every computer and every device to the box.']} />
          <${Box} kind="exam">${mq('e-san', /high-speed, special-purpose network/)}</${Box}>`),

        page(html`
          <${H2}>${t('Which storage option?', 'أنهي اختيار تخزين؟')}</${H2}>
          ${PX('Our own situations.', 'المواقف من عندنا.')}
          <${Pick} id="ent" c2=${true} opts=${['Attached storage', 'NAS', 'SAN', 'Storage as a service']} scn=${[
            { a: 0, en: 'A clinic has one computer, with a hard disk plugged into it.', ar: 'عيادة عندها كمبيوتر واحد، ومتوصل بيه hard disk.', w: 'connected directly to a single computer.', wa: 'متوصل على طول بكمبيوتر واحد.' },
            { a: 3, en: 'A photographer pays a provider every month and reaches her files via the Internet.', ar: 'مصورة بتدفع لشركة كل شهر، وبتوصل لملفاتها من الإنترنت.', w: 'rented space, reached via the Internet.', wa: 'مساحة متأجرة وبتوصلها من الإنترنت.' },
            { a: 2, en: 'A bank builds a high-speed network only for storage. It joins tapes and disks of all types into one system.', ar: 'بنك عمل شبكة سريعة للتخزين بس، بتجمع شرايط وأقراص من كل الأنواع في نظام واحد.', w: 'a special-purpose network, one single storage system.', wa: 'شبكة مخصوصة، ونظام تخزين واحد.' },
            { a: 1, en: 'An online shop connects storage devices to its network, not to one computer.', ar: 'متجر أونلاين وصّل أجهزة تخزين بالشبكة بتاعته، مش بكمبيوتر واحد.', w: 'devices on a network instead of a single computer.', wa: 'أجهزة على الشبكة بدل كمبيوتر واحد.' }]} />`),

        page(html`
          <${H1}>${t('The gateway to computer systems', 'بوابة الكمبيوتر')}</${H1}>
          <${Def}>${X('Input and output devices are "<b>the gateway to computer systems</b>": people <b>provide data and instructions</b> through them, and <b>receive results</b>.', 'أجهزة الـ input والـ output هي <b>بوابة الكمبيوتر</b>: منها الناس <b>بتدّي داتا وتعليمات</b>، ومنها <b>بتستلم النتايج</b>.<span class="ltr">"the gateway to computer systems"</span>')}</${Def}>
          ${PX('Their selection depends on <b>organizational goals</b> and <b>IS objectives</b>.', 'واختيارهم بيعتمد على <b>أهداف المؤسسة</b> وأهداف الـ <b>IS</b>.')}
          <${Two} a=${['Human-readable', t('<b>People</b> can read it, such as a handwritten form.', '<b>الناس</b> تقدر تقراها، زي استمارة مكتوبة بالإيد.')]} b=${['Machine-readable', t('<b>A device</b> can read it, such as a bar code.', '<b>الجهاز</b> يقدر يقراها، زي الـ bar code.')]} />
          <${Grow} />
          <${Talk} who="cust">${X('My handwriting is not even human-readable.', 'خطي أنا أصلًا مش human-readable.')}</${Talk}>`, t('Input and output', 'الـ input والـ output')),

        page(html`
          <${H2}>${t('Three terms that look alike', 'تلات مصطلحات شبه بعض')}</${H2}>
          <${Def}>${X('<b>Data entry</b>: converts <b>human-readable data into machine-readable form</b> (from manual form to digital form). It helps to compile raw data into useful information.', 'الـ <b>data entry</b>: تحويل الداتا <b>من شكل يقراه الإنسان لشكل يقراه الجهاز</b> (من الورق للـ digital). وبيساعد نجمّع الـ raw data لمعلومات مفيدة.')}</${Def}>
          <${Def}>${X('<b>Data input</b>: <b>transfers machine-readable data into the system</b>. Anyone who wants an output provides it. It could be automated or outsourced.', 'الـ <b>data input</b>: <b>نقل الداتا الـ machine-readable لجوه السيستم</b>. بيديها أي حد عايز output. وممكن تتعمل أوتوماتيك أو شركة بره تعملها.')}</${Def}>
          <${Def}>${X('<b>Source data automation</b>: capturing and editing data <b>where it is originally created</b> and in a form that can be <b>directly entered into a computer</b>, to ensure <b>accuracy and timeliness</b>.', 'الـ <b>source data automation</b>: ناخد الداتا ونعدلها <b>في المكان اللي اتعملت فيه</b>، وبشكل <b>يدخل الكمبيوتر على طول</b>، عشان تبقى <b>صح وفي وقتها</b>.')}</${Def}>
          <${Grow} />
          <${Hand} red=${true}>${t('the third one came in 3 midterms. Memorise it.', 'التالت جه في 3 midterms. احفظه.')}</${Hand}>`),

        page(html`<${Fig} name="is-entry" head=${t('The long way and the short way', 'الطريق الطويل والطريق القصير')} />`),

        page(html`
          <${H2}>${t("The slides' example", 'مثال السلايدات')}</${H2}>
          ${PX('Salespeople enter sales orders into the computer <b>at the time and place they take the orders</b>. Nothing is typed again later: fewer mistakes, no delay.', 'مندوبين المبيعات بيدخلوا الـ orders على الكمبيوتر <b>في نفس الوقت والمكان</b> اللي بياخدوها فيه. مفيش كتابة تاني: غلط أقل ومفيش تأخير.')}
          <${Pick} id="sda" opts=${['Data entry', 'Data input', 'Source data automation']} scn=${[
            { a: 0, en: 'A clerk types paper application forms into the computer. (ours)', ar: 'موظف بيكتب استمارات ورق على الكمبيوتر. (من عندنا)', w: 'human-readable becomes machine-readable.', wa: 'من شكل يقراه الإنسان لشكل يقراه الجهاز.' },
            { a: 2, en: 'A waiter records your order on a device at the table, and it goes straight to the system. (ours)', ar: 'الجرسون بيسجل طلبك على جهاز عند الترابيزة، وبيوصل السيستم على طول. (من عندنا)', w: 'captured where it is originally created.', wa: 'اتاخدت في المكان اللي اتعملت فيه.' },
            { a: 1, en: 'A file that is already digital is transferred into the payroll system. (ours)', ar: 'ملف digital جاهز بيتنقل لجوه سيستم المرتبات. (من عندنا)', w: 'machine-readable data is transferred into the system.', wa: 'داتا machine-readable بتتنقل لجوه السيستم.' }]} />`),

        page(html`
          <${Box} kind="exam">${mq('e-sda', /^the operation that involves capturing/)}</${Box}>
          <${Box} kind="watch">${S('The slide says "<b>initially</b> created". Sheet 2 and the midterms say "<b>originally</b> created". It is the same definition.', 'السلايد كاتب كلمة <b>initially</b>، وشيت 2 والـ midterms كاتبين <b>originally</b>. هو نفس التعريف.')}</${Box}>`),

        page(html`<${Box} kind="exam">${mq('e-sda2', /^Fill the table with the correct term/)}</${Box}>`),

        page(html`
          <${H1}>${t('Fourteen input devices', 'أربعتاشر جهاز input')}</${H1}>
          ${PX("The slides' list, in order:", 'القايمة بترتيب السلايدات:')}
          <${OL} c2=${true} items=${['PC input devices: keyboard, mouse', 'Speech-recognition technology', 'Digital cameras', 'Terminals', 'Scanning devices', 'Optical data readers', 'Magnetic ink character recognition (MICR) devices', 'Magnetic stripe card', 'Point-of-sale (POS) devices', 'Automated teller machine (ATM) devices', 'Pen input devices', 'Touch-sensitive screens', 'Bar-code scanners', 'Radio Frequency Identification (RFID)'].map(x => A ? `<span class="ltr">${x}</span>` : x)} />
          <${Grow} />
          <${Hand}>${t('Our trick: groups. PC, voice and picture, paper and cards, money, hand, tags.', 'حيلة من عندنا، احفظهم مجموعات: الـ PC، صوت وصورة، ورق وكروت، فلوس، إيد، وملصقات.')}</${Hand}>`, t('Input devices', 'أجهزة الـ input')),

        page(html`
          <${H2}>${t('1 to 4: type, talk, shoot', 'من 1 لـ 4: اكتب، اتكلم، صوّر')}</${H2}>
          <${UL} items=${A ? ['أجهزة الـ <b>PC</b>: الكيبورد والماوس.', 'الـ <b>speech-recognition technology</b>: أجهزة <b>بتتعرف على كلام الإنسان</b>. بتتكلم في الميكروفون.', 'الـ <b>digital camera</b>: جهاز input بيتستخدم مع الـ PC عشان <b>يسجل ويخزن صور أو فيديو بشكل digital</b>.', 'الـ <b>terminal</b>: جهاز إدخال وعرض، بيعمل <b>الـ data entry والـ data input في نفس الوقت</b>. تكتب وتشوف النتيجة على الشاشة.'] : ['<b>Personal computer input devices</b>: the keyboard and the mouse.', '<b>Speech-recognition technology</b>: input devices that <b>recognize human speech</b>. You talk into a microphone.', '<b>Digital cameras</b>: used with a PC to <b>record and store images or video in digital form</b>.', '<b>Terminals</b>: input and display devices that perform <b>data entry and data input at the same time</b>. You type, and you see the result on the screen.']} />
          ${PX('The class picture also shows: graphic tablet, joystick, scanner and microphone.', 'وصورة السلايد فيها كمان: graphic tablet و joystick و scanner و microphone.')}
          <${Grow} />
          <${Talk} who="table">${X('Keyboard on one side, screen on the other: a terminal does both jobs.', 'كيبورد من ناحية وشاشة من ناحية: الـ terminal بيعمل الشغلانتين.')}</${Talk}>`),

        page(html`
          <${H2}>${t('5 to 7: reading paper', 'من 5 لـ 7: قراية الورق')}</${H2}>
          <${UL} items=${A ? ['الـ <b>scanning devices</b>: بتاخد النص المطبوع والصور وتحولهم لداتا digital.', 'الـ <b>optical data reader</b>: جهاز موجود جوه معظم الـ scanners، <b>بيلقط المعلومات المرئية ويترجم الصورة لمعلومات digital</b> الكمبيوتر يفهمها ويعرضها.', 'الـ <b>MICR</b>: طريقة بتخلي <b>حروف مخصوصة مطبوعة بحبر مغناطيسي</b> تتقرا وتدخل الكمبيوتر بسرعة. مثالها الأرقام اللي تحت <b>الشيك</b>: رقم البنك، ورقم الحساب، ورقم الشيك.'] : ['<b>Scanning devices</b> capture printed text and images and turn them into digital data.', '<b>Optical data reader</b>: found within most computer scanners. It <b>captures visual information and translates the image into digital information</b> the computer can understand and display.', '<b>MICR</b>: a technique that enables <b>special characters printed in magnetic ink</b> to be read and input rapidly to a computer. Example: the numbers on the bottom of a <b>check</b>: bank ID, account number and check number.']} />
          <${Grow} />
          <${Talk} who="lens">${X('MICR: think of the <b>check</b>. Three numbers: <b>bank, account, check</b>.', 'كلمة MICR تفكّرك <b>بالشيك</b>. تلات أرقام: <b>البنك، والحساب، والشيك</b>.')}</${Talk}>`),

        page(html`<${Fig} name="is-check" head=${t('Read by magnetism', 'بيتقري بالمغناطيس')} />`),

        page(html`
          <${H2}>${t('8 and 9: cards and shops', 'رقم 8 و 9: كروت ومحلات')}</${H2}>
          <${Def}>${X('<b>Magnetic stripe card</b>: a card embedded with magnetic technology that allows <b>personal information to be read when swept through a card reader</b>: name, address, account number, account balances.', 'الـ <b>magnetic stripe card</b>: كارت عليه شريط مغناطيسي، <b>بيانات صاحبه بتتقرا لما تمرره في القارئ</b>: الاسم، والعنوان، ورقم الحساب، والأرصدة.')}</${Def}>
          <${Def}>${X('<b>Point-of-sale (POS) device</b>: a <b>terminal used in retail operations</b> to enter <b>sale information</b> into computer systems.', 'الـ <b>point-of-sale (POS) device</b>: <b>terminal بيتستخدم في المحلات</b> عشان يدخل <b>بيانات البيع</b> للسيستم.')}</${Def}>
          <${Grow} />
          ${PX('<b>And chip cards?</b> Stripe data is easy to copy; the chip makes a new code for each payment ‡. So in the United States ‡ a rule started on <b>October 1, 2015</b>. Turn the page.', 'طب والكروت اللي عليها <b>chip</b>؟ الشريط سهل يتنسخ، لكن الـ chip بيعمل كود جديد لكل عملية ‡. عشان كده بدأت قاعدة في أمريكا ‡ يوم <b>1 أكتوبر 2015</b>. اقلب الصفحة.')}`),

        page(html`<${Box} kind="exam">${mq('e-chip', /After October 1, 2015/)}</${Box}>
          <${Box} kind="watch">${S('Two points in one sentence: the merchant <b>may continue</b>, but he <b>accepts responsibility</b> for fraudulent purchases.', 'الجملة فيها نقطتين: التاجر <b>مسموحله يكمل</b>، بس هو اللي <b>بيتحمل</b> أي عملية نصب.')}</${Box}>`),

        page(html`
          <${H2}>${t('10 to 13: touch, draw, point', 'من 10 لـ 13: المس، وارسم، ووجّه')}</${H2}>
          <${UL} items=${A ? ['الـ <b>ATM</b>: منفذ بنكي إلكتروني، العميل بيخلص عليه <b>العمليات الأساسية من غير موظف</b>.', 'الـ <b>pen input</b>: إنك <b>تتعامل مع الكمبيوتر بالقلم على طول</b>. السلايد ذاكر Windows، وفيه أنظمة تانية كده برضه ‡.', 'الـ <b>touch-sensitive screen</b>: <b>طبقة زجاج</b> (digitizer) <b>بتحول اللمس لإشارات digital</b>.', 'الـ <b>bar-code scanner</b>: جهاز input <b>في الإيد أو ثابت</b>، بيقرا المعلومات اللي في الـ bar code، زي كاشير السوبر ماركت.'] : ['<b>Automated teller machine (ATM)</b>: an electronic banking outlet for <b>basic transactions without the aid of a branch representative or teller</b>.', '<b>Pen input</b>: the way Windows lets you <b>interact directly with a computer using a pen</b> (other systems have it too ‡).', '<b>Touch-sensitive screen</b>: a <b>glass layer</b> (digitizer) designed to <b>convert physical interactions into digital signals</b>.', '<b>Bar-code scanner</b>: a <b>hand-held or stationary</b> device used to <b>capture and read information contained in a bar code</b>, as at a supermarket checkout.']} />
          <${Grow} />
          <${Talk} who="cust">${X('So the ATM, the POS and the checkout are all doors into a computer system.', 'يعني الـ ATM والـ POS والكاشير كلهم أبواب لسيستم كمبيوتر.')}</${Talk}>`),

        page(html`
          <${Box} kind="exam">${mq('e-print', /primarily used to enter printed text/)}<${Gap} h=${10} />${mq('e-bar', /supermarket checkout counters/)}</${Box}>`),

        page(html`
          <${H1}>${t('14. RFID: read from a distance', 'رقم 14: الـ RFID، قراية من بعيد')}</${H1}>
          <${Def}>${X('<b>Radio Frequency Identification (RFID)</b>: reads information contained in a <b>"tag" from a distance without making any physical contact or requiring a line of sight</b>. It employs a <b>microchip with an antenna</b> that broadcasts its unique identifier and location to a receiver.', 'الـ <b>RFID</b> (Radio Frequency Identification): بيقرا المعلومات اللي في <b>tag من بعيد، من غير لمس ومن غير ما يكون شايفه</b>. وبيستخدم <b>microchip مع antenna</b> بيبعت رقمه المميز ومكانه للـ receiver.')}</${Def}>
          ${PX('<b>Three practical uses</b> (Sheet 2; from the solved sheet ‡):', '<b>تلات استخدامات</b> (شيت 2، والإجابة من حل الشيت ‡):')}
          <${OL} items=${A ? ['<b>المخزون</b>: chips على البضاعة وقارئ على الرف يقولك إمتى تزود.', '<b>تتبع الحيوانات</b>: chips على الغنم من المزرعة لحد الأكل.', '<b>الـ asset tracking</b>: تعرف أجهزة الشركة فين.'] : ['<b>Inventory</b>: chips on retail items and readers on the shelves show when to restock.', '<b>Tracing animals</b>: chips on sheep give a "farm to fork" traceability system.', "<b>Asset tracking</b>: knowing where a company's equipment is."]} />
          ${PX('Figure 3.12: an RFID tag is <b>small compared to current bar-code labels</b> used to identify items.', 'الرسمة 3.12: الـ RFID tag <b>صغير مقارنة بملصقات الـ bar code</b> الحالية.')}
          <${Grow} />
          <${Hand}>${t('one more: door access cards ‡', 'وكمان: كروت فتح الأبواب ‡')}</${Hand}>`, t('RFID', 'الـ RFID')),

        page(html`<${Fig} name="is-rfid" head=${t('Turn the item. Close the box.', 'لف المنتج. واقفل الكرتونة.')} />`),

        page(html`<${Box} kind="exam">${mq('e-radio', /identify objects using radio waves/)}<${Gap} h=${10} />${mq('e-ware', /warehouse must read tags/)}</${Box}>`),

        page(html`
          <${H2}>${t('Who am I?', 'أنا مين؟')}</${H2}>
          <${Pick} id="who" c2=${true} opts=${['MICR', 'Magnetic stripe', 'Bar-code scanner', 'RFID', 'POS device', 'Terminal']} scn=${[
            { a: 0, en: 'I read magnetic ink on the bottom of a check.', ar: 'بقرا الحبر المغناطيسي اللي تحت الشيك.', w: 'magnetic ink character recognition.', wa: 'الحبر المغناطيسي والشيك.' },
            { a: 3, en: 'I need no contact and no line of sight.', ar: 'مش محتاج لمس، ولا محتاج أشوف قدامي.', w: 'it reads a tag from a distance.', wa: 'بيقرا الـ tag من بعيد.' },
            { a: 4, en: 'I live in a shop and enter sale information.', ar: 'عايش في المحل، وبدخّل بيانات البيع.', w: 'a terminal used in retail operations.', wa: 'ده terminal المحلات.' },
            { a: 1, en: 'Sweep me through a reader and it knows your name.', ar: 'مررني في القارئ وهيعرف اسمك.', w: 'personal information, read when the card is swept.', wa: 'بيانات بتتقرا لما الكارت يتمرر.' },
            { a: 5, en: 'I do data entry and data input at the same time.', ar: 'بعمل الـ data entry والـ data input في نفس الوقت.', w: 'an input and display device.', wa: 'جهاز إدخال وعرض.' },
            { a: 2, en: 'I can be hand-held or stationary, but I must see the code.', ar: 'ممكن أبقى في الإيد أو ثابت، بس لازم أشوف الكود.', w: 'it captures the information in a bar code.', wa: 'بيقرا المعلومات اللي في الـ bar code.' }]} />`),

        page(html`
          <${H1}>${t('Output devices', 'أجهزة الـ output')}</${H1}>
          ${PX("The slide's list gives six names. The short explanations come from the class lecture notes book:", 'السلايد فيه ست أسماء بس. والشرح القصير من كتاب المحاضرات:')}
          <${OL} items=${A ? ['الـ <b>display monitors</b>: شاشات العرض.', 'الـ <b>plasma displays</b>: خلايا غاز صغيرة بتنور.', 'الـ <b>LCDs</b> (liquid crystal displays): كريستال سائل بيتحكم في نور لمبة ورا الشاشة.', 'الـ <b>OLEDs</b> (organic light-emitting diodes): كل نقطة بتنور لوحدها، فالشاشة أرفع.', 'الـ <b>printers and plotters</b>: والـ plotter بيرسم حاجات كبيرة زي الخرايط ورسومات المباني.', 'الـ <b>digital audio player</b>: بيخزن ويشغل ملفات الموسيقى.'] : ['<b>Display monitors</b>', '<b>Plasma displays</b>: tiny cells of gas light up.', '<b>Liquid crystal displays (LCDs)</b>: liquid crystals control the light of a lamp behind the screen.', '<b>Organic light-emitting diodes (OLEDs)</b>: each point gives its own light, so the screen is thinner.', '<b>Printers and plotters</b>: a plotter draws large designs such as maps and building plans.', '<b>Digital audio player</b>: stores and plays music files.']} />
          <${Grow} />
          ${PX('The newer class picture shows: monitor, printer, speakers, headphones, projector, touchscreen, plotter, GPS.', 'صورة السلايد الأحدث فيها: monitor و printer و speakers و headphones و projector و touchscreen و plotter و GPS.')}`, t('Output devices', 'أجهزة الـ output')),

        page(html`
          <${Box} kind="watch">${S('A <b>touch screen</b> is in <b>both</b> lists: it takes your touch (input) and shows the picture (output). A <b>printer</b> is output only.', 'الـ <b>touch screen</b> في <b>القايمتين</b>: بتاخد لمستك (input) وبتعرض الصورة (output). لكن الـ <b>printer</b> بتطلع بس (output).')}</${Box}>
          <${Box} kind="exam">${mq('e-exc', /Input devices include all of the following/)}</${Box}>`),

        page(html`
          <${Box} kind="pencil" title=${t('In, out, or both?', 'داخل ولا خارج ولا الاتنين؟')}>${S('I = input, O = output, B = both.', 'الحروف: I يعني input، و O يعني output، و B يعني الاتنين.')}</${Box}>
          <${Sort} id="io" bins=${[['I', 'Input'], ['O', 'Output'], ['B', 'Both']]} items=${(A ? [['الـ plotter', 1], ['الـ bar-code scanner', 0], ['الـ touch screen', 2], ['الـ digital audio player', 1], ['الـ digital camera', 0], ['الـ LCD', 1], ['الماوس', 0], ['الـ projector', 1]] : [['Plotter', 1], ['Bar-code scanner', 0], ['Touch screen', 2], ['Digital audio player', 1], ['Digital camera', 0], ['LCD', 1], ['Mouse', 0], ['Projector', 1]])} />`),

        page(html`
          <${H2}>${t('Special-purpose devices', 'أجهزة مخصوصة')}</${H2}>
          <${OL} items=${A ? ['الـ <b>multiple function printers</b>: جهاز واحد بيطبع ويصور ويعمل scan وفاكس.', 'الـ <b>e-books</b>: <b>النسخة الـ digital من الكتاب المطبوع العادي</b>.', 'الـ <b>computer-based navigation systems</b>: زي الـ GPS في العربية.', 'الـ <b>eyebud screens</b>: أجهزة media محمولة <b>بتعرض الفيديو قدام عين واحدة</b>.'] : ['<b>Multiple function printers</b>: one machine that prints, copies, scans and faxes.', '<b>E-books</b>: the <b>digital media equivalent of a conventional printed book</b>.', '<b>Computer-based navigation systems</b>, such as GPS in a car.', '<b>Eyebud screens</b>: portable media devices that <b>display video in front of one eye</b>.']} />
          <${Box} kind="watch">${S('The slide prints "E-books - Computer-based navigation systems" on one line. They are <b>two different things</b>. The definition under the line belongs to <b>e-books</b> ‡.', 'السلايد كاتب الـ e-books وأنظمة الملاحة في سطر واحد. هما <b>حاجتين مختلفتين</b>، والتعريف اللي تحت السطر بتاع الـ <b>e-books</b> ‡.')}</${Box}>
          <${Grow} />
          <${Hand}>${t('eyebud: one eye. e-book: a book.', 'كلمة eyebud: عين واحدة. وكلمة e-book: كتاب.')}</${Hand}>`, t('Special-purpose devices', 'الأجهزة المخصوصة')),

        page(html`
          <${H1}>${t('Computers, by purpose', 'الكمبيوترات حسب الغرض')}</${H1}>
          <${Two} a=${['Special-purpose', t('Used for <b>limited applications</b> by <b>military and scientific research groups</b>, e.g. NASA.', 'لاستخدامات <b>محدودة</b> عند <b>الجيش ومجموعات البحث العلمي</b>، زي NASA.')]} b=${['General-purpose', t('Used for a <b>wide variety of applications</b>.', 'لاستخدامات <b>كتير ومتنوعة</b>.')]} />
          <${H2}>${t('Two types with exam sentences', 'نوعين ليهم جمل في الامتحان')}</${H2}>
          ${PX('<b>Thin client</b>: a <b>low-cost, centrally managed</b> computer with <b>no internal or external attached drives</b> for data storage. It depends on a server for programs and storage. Example: a Chromebook.', 'الـ <b>thin client</b>: كمبيوتر <b>رخيص، وبيتدار مركزيًا، ومفيهوش أي drives</b> للتخزين لا جوه ولا بره. فبيعتمد على server في البرامج والتخزين. مثال: الـ Chromebook.')}
          ${PX('<b>Smartphones</b>: the <b>primary device type</b> used by people around the world to communicate, go online, and access and share information. They are handheld computers.', 'الـ <b>smartphones</b>: <b>الجهاز الأساسي</b> اللي الناس في العالم بتتواصل وتدخل النت وتشارك المعلومات بيه. وهي من الـ handheld computers.')}
          <${Grow} />
          <${Talk} who="cpu">${X('No drives at all? Then where do I keep my things? On the server!', 'مفيش drives خالص؟ أمال أشيل حاجتي فين؟ على الـ server!')}</${Talk}>`, t('Computer types', 'أنواع الكمبيوترات')),

        page(html`<${Fig} name="is-comptypes" head=${t('Eight types, small to huge', 'تمن أنواع، من الصغير للضخم')} />`),

        page(html`
          <${H2}>${t('Put the eight in order', 'رتّب التمانية')}</${H2}>
          <${OrderGame} />`),

        page(html`<${Box} kind="exam">${mq('e-thin', /low-cost, centrally managed/)}<${Gap} h=${10} />${mq('e-phone', /are the primary device type/)}</${Box}>`),

        page(html`
          <${H1}>${t('Time to upgrade?', 'وقت الـ upgrade؟')}</${H1}>
          <${UL} items=${A ? ['<b>اتخلص من الأجهزة القديمة بطريقة صح</b>: امسح الداتا الأول، وبعدين ابعتها لإعادة التدوير، عشان فيها مواد مضرة ‡.', 'بص على عوامل زي <b>السرعة والتكلفة والأداء</b> وإنت بتعمل upgrade لـ: الـ <b>hard drive</b> والـ <b>main memory</b> والـ <b>printer</b> والـ <b>DVD burners</b>.'] : ['<b>Dispose of old equipment properly</b>: erase your data first, then recycle, because old equipment contains harmful materials ‡.', '<b>Consider factors such as speed, cost, and performance</b> when upgrading the <b>hard drive</b>, <b>main memory</b>, <b>printer</b> and <b>DVD burners</b>.']} />
          <${H2}>${t('The whole chapter in two sentences', 'الشابتر كله في جملتين')}</${H2}>
          ${PX('<b>Hardware</b>: machinery that assists in the <b>input, processing, storage, and output</b> activities of an information system.', 'الـ <b>hardware</b>: الأجهزة اللي بتساعد في <b>الـ input والـ processing والـ storage والـ output</b> بتوع الـ information system.')}
          ${PX('<b>Its components</b>: CPU, input and output devices, communications devices, primary storage devices, and secondary storage devices.', '<b>مكوناته</b>: الـ CPU، وأجهزة الـ input والـ output، وأجهزة الاتصالات، والـ primary storage، والـ secondary storage.')}
          <${Grow} />
          <${Box} kind="relax">${S('From Lecture 4: RAM is temporary and volatile, ROM is nonvolatile, and <b>multiprocessing</b> is the simultaneous execution of two or more instructions.', 'من المحاضرة 4: الـ RAM مؤقت و volatile، والـ ROM نوعه nonvolatile، والـ <b>multiprocessing</b> تنفيذ تعليمتين أو أكتر في نفس الوقت.')}</${Box}>`, t('Upgrading and summary', 'الـ upgrading والملخص')),

        page(html`
          <${H2}>${t('Written questions', 'أسئلة مقالي')}</${H2}>
          ${PX('Say the answer aloud first, then look.', 'قول الإجابة بصوت عالي الأول، وبعدين بص.')}
          ${PX('<b>Summer Exam 2026/2027 (5 marks):</b> compare primary and secondary storage: function, typical speed, effect of power loss, examples.', 'امتحان الصيف <bdi dir="ltr">2026/2027</bdi> (5 درجات): قارن بين الـ primary والـ secondary: الوظيفة، والسرعة، وقطع الكهربا، وأمثلة.')}
          <${Reveal} id="w1"><${Hand}>${t('now / later. nanoseconds / milliseconds ‡. RAM lost, ROM stays / stays. RAM, ROM, cache / tape, disk, CD, flash', 'دلوقتي ولبعدين. nanoseconds و milliseconds ‡. الـ RAM بيتمسح، والـ ROM والـ secondary بيفضلوا. وأمثلة لكل نوع')}</${Hand}></${Reveal}>
          ${PX('<b>Sheet 2:</b> mention and explain the accessing of records in secondary storage devices.', 'شيت 2: اذكر واشرح طرق الوصول للـ records في الـ secondary storage.')}
          <${Reveal} id="w2"><${Hand}>${t('sequential: in order, SASD, tape. direct: any order, DASD, HDD', 'الـ sequential: بالترتيب، SASD، شريط. والـ direct: أي ترتيب، DASD، HDD')}</${Hand}></${Reveal}>
          ${PX('<b>Sheet 2:</b> what is RFID technology? Identify three practical uses.', 'شيت 2: يعني إيه RFID؟ واذكر تلات استخدامات.')}
          <${Reveal} id="w3"><${Hand}>${t('tag, distance, no contact, no line of sight. Inventory, animals, assets ‡', 'اكتب: tag من بعيد، من غير لمس ولا رؤية. مخزون، وحيوانات، وأجهزة الشركة ‡')}</${Hand}></${Reveal}>`, t('Exam corner', 'ركن الامتحان')),

        page(html`
          <${Bullets} items=${A ? ['مميزات الـ secondary storage: <b>nonvolatility</b>، ومساحة أكبر، وأرخص.', 'الوصول: <b>sequential</b> (SASD، شريط) و <b>direct</b> (DASD، HDD).', 'التكنولوجيا: magnetic، و optical (ليزر)، و solid state (chips).', 'الـ CD-R مرة واحدة، والـ CD-RW كذا مرة، والـ RAID بيرجّع الداتا.', 'الشركات: attached، و NAS (أجهزة)، و SAN (شبكة)، و storage as a service.', 'الـ <b>source data automation</b>: في مكانها الأصلي، وتدخل على طول، صح وفي وقتها.', 'الـ MICR للشيك، والـ POS للمحل، والـ RFID من غير لمس ولا رؤية.', 'الـ printer تعتبر output، والـ touch screen الاتنين.', 'الأنواع تمانية: من الـ handheld للـ supercomputer. والـ thin client من غير drives.'] : ['Secondary storage: <b>nonvolatility</b>, greater capacity, greater economy.', 'Access: <b>sequential</b> (SASD, tape) and <b>direct</b> (DASD, HDD).', 'Technology: magnetic, optical (lasers), solid state (chips).', 'CD-R once, CD-RW repeatedly. RAID rebuilds lost data.', 'Enterprise: attached, NAS (devices), SAN (a network), storage as a service.', '<b>Source data automation</b>: where it is originally created, directly entered, accurate and timely.', 'MICR for checks, POS for shops, RFID with no contact and no line of sight.', 'A printer is output. A touch screen is both.', 'Eight types, from handheld to supercomputer. A thin client has no drives.']} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('Saved. Nonvolatile.', 'اتحفظت. ومش هتتمسح.')}</${H1}>
            <${P}>${t('Now check what you really stored.', 'دلوقتي شوف إيه اللي اتخزن في دماغك فعلًا.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [5], t: Date.now() } }}>${t('Take the Lecture 5 quiz', 'حل كويز المحاضرة 5')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 5, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 5, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
