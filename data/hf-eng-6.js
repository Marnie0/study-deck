// Head First chapter for English Language Lecture 6 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Reading Unit 1, What Is a Computer?: the passage paragraph by paragraph (switches and cores, accept / perform / supply, the three capabilities, input and output, the three decisions, what it cannot do),
// all its vocabulary, the three exercises solved, and every exam question on it. The passage stays in English on the Arabic pages; ‡ = not in the text; talks and scenes marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.eng = H.chapters.eng || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-en6')) {
    const s = document.createElement('style'); s.id = 'hf-css-en6';
    s.textContent = `
.hfb .hf-en6-qt{ border-left:4px solid var(--hf-k); background:var(--hf-grey); padding:7px 10px; }
.hfb .hf-en6-qt p{ margin:0; } .hfb .hf-en6-qt .en{ font-size:15px; line-height:1.36; color:var(--ink); direction:ltr; text-align:left; font-family:"Newsreader", Georgia, serif; }
.hfb .hf-en6-qt .ex{ margin-top:4px; font-size:14px; line-height:1.36; color:var(--graphite); } .hf-ar .hf-en6-qt .ex{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; color:var(--ink); }
.hfb .hf-en6-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-en6-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; }
.hfb .hf-en6-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-en6-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-en6-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.45; }
.hfb .hf-en6-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-en6-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); min-width:0; }
.hfb .hf-en6-two > div.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 30%, transparent); }
.hfb .hf-en6-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--ink); }
.hfb .hf-en6-two p{ margin:0; font-size:13.5px; line-height:1.34; color:var(--ink); } .hf-ar .hf-en6-two p{ line-height:1.55; }
.hfb .hf-en6-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; counter-reset:ien6; }
.hfb .hf-en6-ol li{ position:relative; padding-left:27px; font-size:14px; line-height:1.36; color:var(--ink); counter-increment:ien6; }
.hfb .hf-en6-ol li::before{ content:counter(ien6); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-en6-ol[dir="rtl"] li{ padding-left:0; padding-right:27px; line-height:1.55; } .hf-ar .hf-en6-ol[dir="rtl"] li::before{ left:auto; right:0; top:2px; }
.hfb .hf-en6-tabs{ display:flex; gap:4px; direction:ltr; }
.hfb .hf-en6-tabs button{ flex:1 1 0; min-width:0; font:800 13.5px/1.1 var(--body); min-height:32px; padding:2px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hf-ar .hf-en6-tabs button{ font-family:"IBM Plex Sans Arabic", var(--body); }
.hfb .hf-en6-tabs button.ok{ border-color:var(--ok); color:var(--ok); } .hfb .hf-en6-tabs button.no{ border-color:var(--hf-red); color:var(--hf-red); }
.hfb .hf-en6-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-en6-ws{ direction:ltr; text-align:left; border-top:1.5px solid var(--hf-line); }
.hfb .hf-en6-ws > div{ display:grid; grid-template-columns:140px minmax(0,1fr); gap:8px; align-items:center; padding:3px 0; min-height:39px; box-sizing:border-box; border-bottom:1px solid var(--hf-grey2); font:500 13.5px/1.22 var(--body); color:var(--ink); }
.hfb .hf-en6-ws b{ font-weight:800; color:var(--hf-k); } .hfb .hf-en6-ws i{ font-style:normal; font-size:12.5px; color:var(--graphite); }
.hfb .hf-en6-ws .a{ display:block; font:500 13px/1.35 "IBM Plex Sans Arabic", var(--body); unicode-bidi:isolate; }
.hfb .hf-en6-ws button{ font:600 13px/1.1 var(--body); min-height:30px; border:1.5px dashed var(--faint); border-radius:6px; background:var(--hf-grey); color:var(--graphite); cursor:pointer; width:100%; }
.hfb .hf-en6-fl{ direction:ltr; text-align:left; display:grid; gap:7px; }
.hfb .hf-en6-fl p{ margin:0; font:500 13.5px/1.7 var(--body); color:var(--ink); }
.hfb .hf-en6-fl p button{ font:700 13.5px/1.2 var(--body); min-width:54px; min-height:22px; padding:1px 6px; border:0; border-bottom:2px solid var(--hf-line); background:var(--hf-grey); color:var(--hf-hand); cursor:pointer; }
.hfb .hf-en6-fl p button.ok{ color:var(--ok); border-color:var(--ok); } .hfb .hf-en6-fl p button.no{ color:var(--hf-red); border-color:var(--hf-red); }
.hfb .hf-en6-bk{ display:flex; flex-wrap:wrap; gap:4px; direction:ltr; }
.hfb .hf-en6-bk button{ font:700 13.5px/1.1 var(--body); min-height:30px; padding:3px 8px; border-radius:99px; border:1.5px solid var(--hf-k); background:var(--paper); color:var(--ink); cursor:pointer; } .hfb .hf-en6-bk button:disabled{ opacity:.3; cursor:default; }
`;
    document.head.appendChild(s);
  }

  // the word list of one notes table: a few words a screen, with the meaning, the example, or hidden for a self-test
  function Words({ id, rows }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id, 0), [m, setM] = H.K.useSlot(id + ':m', 0), [open, setOpen] = H.K.useSlot(id + ':o', {});
    const n = Math.ceil(rows.length / 8), size = Math.ceil(rows.length / n), T = H.K.T;
    const W = rows.slice(k * size, k * size + size).map(r => /^<b>(.*?)<\/b> (\(.*?\))<br><bdi>(.*?)<\/bdi>$/.exec(r[0]).slice(1).concat(r[1], r[2]));
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '7px' }}>
      <div className="hf-en6-tabs">${(ar ? ['المعنى', 'مثال', 'اختبرني'] : ['Meaning', 'Example', 'Test me']).map((x, j) => html`<button key=${j} aria-pressed=${String(m === j)} onClick=${() => { setM(j); setOpen({}); }}>${x}</button>`)}</div>
      <div className="hf-en6-ws" dir="ltr">${W.map((w, j) => html`<div key=${k + '-' + j}><span><b>${w[0]}</b> <i>${w[1]}</i>${m < 2 && html`<span className="a" dir="rtl">${w[2]}</span>`}</span>
        <span>${m === 2 && !open[j] ? html`<button onClick=${() => setOpen(Object.assign({}, open, { [j]: 1 }))} aria-label=${'Show ' + w[0]}>?</button>` : html`<span>${T(m === 1 ? w[4] : w[3])}${m === 2 && html`<span className="a" dir="rtl">${w[2]}</span>`}</span>`}</span></div>`)}</div>
      ${n > 1 && html`<div className="hf-en6-tabs">${Array.from({ length: n }, (_, j) => html`<button key=${j} aria-label=${'Words, part ' + (j + 1)} aria-pressed=${String(k === j)} onClick=${() => { setK(j); setOpen({}); }}>${j + 1}</button>`)}</div>`}</div>`;
  }
  // several questions on one page, one at a time
  function Round({ id, qs }) {
    const [k, setK] = H.K.useSlot(id, 0), got = qs.map((q, j) => H.K.useSlot(id + ':' + j, null)[0]);
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '9px' }}><div className="hf-en6-tabs">${qs.map((q, j) => html`<button key=${j} aria-label=${'Question ' + (j + 1)} aria-pressed=${String(k === j)} className=${got[j] == null ? '' : got[j] === q[0].a ? 'ok' : 'no'} onClick=${() => setK(j)}>${j + 1}</button>`)}</div>
      <${H.K.MCQ} key=${k} id=${id + ':' + k} q=${qs[k][0]} why=${qs[k][1]} /></div>`;
  }
  // complete with the given words: tap a word and it goes to the first empty blank; tap a filled blank to empty it. ans: the accepted words of each blank
  function Fill({ id, lines, bank, ans }) {
    const ar = useAr(), [f, setF] = H.K.useSlot(id, {}), [c, setC] = H.K.useSlot(id + ':c', false), used = Object.values(f); let b = -1;
    const put = w => { const e = ans.findIndex((x, j) => f[j] == null); if (e >= 0) { setF(Object.assign({}, f, { [e]: w })); setC(false); } };
    const right = ans.filter((x, j) => x.includes(f[j])).length;
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '9px' }}><div className="hf-en6-bk">${bank.map(w => html`<button key=${w} disabled=${used.includes(w)} onClick=${() => put(w)}>${w}</button>`)}</div>
      <div className="hf-en6-fl" dir="ltr">${lines.map((l, i) => html`<p key=${i}>${l.split('___').map((x, q) => { const j = q ? ++b : -1; return q ? html`<span key=${q}><button aria-label=${'Blank ' + (j + 1)} className=${c && f[j] != null ? (ans[j].includes(f[j]) ? 'ok' : 'no') : ''} onClick=${() => { const n = Object.assign({}, f); delete n[j]; setF(n); setC(false); }}>${f[j] || '......'}</button>${x}</span>` : html`<span key=${q}>${x}</span>`; })}</p>`)}</div>
      <div className="hf-row"><button className="hf-btn solid" disabled=${!used.length} onClick=${() => setC(true)}>${ar ? 'صحّح' : 'Check'}</button><button className="hf-btn" onClick=${() => { const n = {}; ans.forEach((x, j) => { n[j] = x[0]; }); setF(n); setC(true); }}>${ar ? 'ورّيني الحل' : 'Show answers'}</button><button className="hf-btn" disabled=${!used.length} onClick=${() => { setF({}); setC(false); }}>${ar ? 'امسح' : 'Clear'}</button>${c && html`<span className="hf-score"><bdi dir="ltr">${right} / ${ans.length}</bdi></span>`}</div></div>`;
  }

  H.chapters.eng[6] = {
    title: 'What Is a Computer?', kicker: 'Chapter 6', run: 'what is a computer?',
    ar: { title: 'يعني إيه كمبيوتر؟', kicker: 'الفصل 6', run: 'يعني إيه كمبيوتر؟' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 6), arL = (window.AR && window.AR.eng && window.AR.eng.lectures && window.AR.eng.lectures[6]) || {}, arQ = arL.quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      const find = (re, src) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return [lec.quiz[i], arQ[i]]; };
      const mq = (id, re) => { const [q, w] = find(re, true); return html`<${MCQ} id=${id} q=${q} why=${w} />`; };
      const round = (id, res) => html`<${Round} id=${id} qs=${res.map(r => find(r, true)).filter(x => x[0])} />`;
      const practice = id => html`<${Round} id=${id} qs=${lec.quiz.map((q, i) => [q, arQ[i]]).filter(x => !x[0].src)} />`;
      const words = (id, sec) => html`<${Words} id=${id} rows=${lec.notes[sec].table.slice(1)} />`;
      const page = (el, sec) => ({ el, sec });
      const OL = ({ items, ltr }) => html`<ol className="hf-en6-ol hf-in" dir=${A && !ltr ? 'rtl' : 'ltr'}>${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
      const TB = ({ cols, rows, head, ltr }) => html`<div className="hf-en6-tb hf-in" dir=${ltr ? 'ltr' : null} style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-en6-two hf-in"><div className="k"><b className="t">${T(a[0])}</b><p>${T(a[1])}</p></div><div><b className="t">${T(b[0])}</b><p>${T(b[1])}</p></div></div>`;
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      // a sentence of the text, always in English, with its explanation under it
      const Q = (s, en, ar) => html`<div className="hf-en6-qt hf-in"><p className="en" dir="ltr">${T(s)}</p>${en && html`<p className="ex">${X(en, ar)}</p>`}</div>`;
      const exam = (...x) => html`<${Box} kind="exam">${x}</${Box}>`;
      const L = s => A ? '<bdi dir="ltr">' + s + '</bdi>' : s;
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('Close your eyes and describe a computer to someone who has never seen one. No brand names. What is the first sentence you say?', 'غمّض عينيك واوصف الكمبيوتر لحد عمره ما شافه. من غير أسامي شركات. أول جملة هتقولها إيه؟')}</${Box}>
          ${S('This chapter is one English text that does exactly that. It is the <b>most examined reading unit</b> of the course: the exam copies a sentence and changes <b>one word</b>.', 'الفصل ده نص إنجليزي بيعمل كده بالظبط. وهو <b>أكتر نص بييجي في الامتحان</b>: بياخد الجملة وكتير بيغيّر فيها <b>كلمة واحدة</b>.')}
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('This mark means: true, but not in the text.', 'العلامة دي معناها: معلومة صح، بس مش في النص.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('Words between "..." are the text\'s own words.', 'الكلام اللي بين علامتين تنصيص هو كلام النص نفسه.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">6</span><span className="t">${A ? html`الفصل السادس<br/>أول قطعة قراءة` : html`Chapter six<br/>Reading Unit 1`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Fast, Tireless, Not Original', 'سريع ومبيتعبش، بس معندوش ابتكار')}</${H1}></div>
          <${Talk} who="dev">${X('You are so smart!', 'إنت ذكي أوي!')}</${Talk}>
          <${Talk} who="cpu" flip=${true}>${X('I am fast. That is a different thing. Tell me what to do and you will see.', 'أنا سريع، ودي حاجة تانية خالص. قوللي أعمل إيه وهتشوف.')}</${Talk}>
          <${P}>${X('That short talk (ours) is the whole unit: a machine that does a lot, very fast, <b>if a person tells it what to do</b>.', 'الحوار الصغير ده (من عندنا) هو الوحدة كلها: آلة بتعمل كتير وبسرعة جدًا، <b>لو حد قالها تعمل إيه</b>.')}</${P}>`, t('The unit in one look', 'الوحدة في نظرة')),

        page(html`
          <${H2}>${t('Five questions, in order', 'خمس أسئلة بالترتيب')}</${H2}>
          ${S('The text answers these five questions:', 'النص بيجاوب على الأسئلة دي:')}
          <${OL} items=${A ? ['الكمبيوتر <b>معمول من إيه</b>؟ دواير ومفاتيح و cores.', 'شغلته <b>الأساسية</b> إيه؟ معالجة المعلومات.', 'قدراته <b>التلاتة</b> إيه؟ يحسب، ويتواصل مع المستخدم، وياخد قرارات.', 'بيقرر <b>إيه بالظبط</b>؟ تلات حاجات بس.', 'بيقدر على إيه <b>ومبيقدرش</b> على إيه؟ سريع ومبيتعبش، بس معندوش ابتكار.'] : ['<b>What is it made of?</b> Circuits, switches, cores.', '<b>What is its basic job?</b> Processing information.', '<b>What are its three basic capabilities?</b> Arithmetic, communicating with the user, making decisions.', '<b>Which decisions can it make?</b> Only three.', '<b>What can it do, and not do?</b> Fast and never tired, but no originality.']} />
          <${Box} kind="watch">${S('The text is old, so its devices are old: punched cards, magnetic tape, CRT screens. In the exam answer <b>from the text</b>, not from your laptop.', 'النص قديم، فأجهزته قديمة: كروت مخرّمة وشرايط مغناطيسية وشاشات CRT. جاوب في الامتحان <b>من النص</b>، مش من اللابتوب بتاعك.')}</${Box}>`),

        page(html`
          <${H1}>${t('What is it made of?', 'معمول من إيه؟')}</${H1}>
          ${Q('"A computer is a machine with an <b>intricate network</b> of electronic circuits that <b>operate switches</b> or <b>magnetize tiny metal cores</b>."', 'A machine full of joined circuits. The circuits do one of two jobs: work switches, or turn very small metal pieces (cores) into magnets.', 'آلة جواها شبكة معقدة من الدواير. والدواير بتعمل حاجة من اتنين: بتشغّل مفاتيح، أو بتمغنط حلقات معدن صغيرة اسمها cores.')}
          ${Q('"The machine is capable of <b>storing and manipulating numbers, letters and characters</b>."', 'It keeps them and works on them: three kinds of things.', 'بيخزن وبيتعامل مع تلات حاجات: أرقام وحروف ورموز.')}
          <${Box} kind="brain">${S('A <b>character</b> here is not a person in a story. Which character did you type last?', 'كلمة <b>character</b> هنا مش شخصية في قصة. معناها حرف أو رقم أو رمز بتكتبه. آخر واحد كتبته كان إيه؟')}</${Box}>`, t('Paragraph 1', 'الفقرة الأولى')),

        page(html`
          <${H2}>${t('Two possible states. Only two.', 'حالتين بس، مفيش تالتة')}</${H2}>
          ${Q('"The switches, like the cores, are capable of being in <b>one of two possible states</b>, that is, on or off; magnetized or demagnetized."')}
          <${Two} a=${[L('switch'), t('<b>on</b> or <b>off</b>', 'يا <b>on</b> (شغال) يا <b>off</b> (مطفي)')]} b=${[L('core'), t('<b>magnetized</b> or <b>demagnetized</b>', 'يا <b>magnetized</b> (ممغنط) يا <b>demagnetized</b> (مش ممغنط)')]} />
          <${P}>${X('<b>How do we make it do what we want?</b> By <b>inputting signals</b>. The signals turn certain switches on and turn others off, or they magnetize or do not magnetize the cores.', '<b>إزاي نخليه يعمل اللي عايزينه؟</b> عن طريق <b>إدخال إشارات</b> (signals). الإشارات بتفتح مفاتيح وتقفل غيرها، أو بتمغنط الـ cores أو تسيبها من غير مغنطة.')}</${P}>
          <${Grow} />
          <${Hand}>${t('Switch: on, off. Core: magnetized, demagnetized.', 'المفتاح بيشتغل ويتطفي، والـ core بتتمغنط أو لأ.')}</${Hand}>`),

        page(html`<${Fig} name="en-switch-core" head=${t('You send the signals', 'إنت اللي بتبعت الإشارات')} />`),

        page(html`
          <${Talk} who="lens">${X('The grammar of this exam sentence is strange, but its idea is the one in the text.', 'الجملة دي في الامتحان مكتوبة غريب شوية، بس فكرتها هي فكرة النص.')}</${Talk}>
          ${exam(mq('q-sw', /^Switches are like the core/))}
          <${Grow} />
          <${Hand}>${t('"The switches, like the cores" = both have two states.', 'كلمة like هنا معناها "زي": الاتنين ليهم حالتين.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Words of paragraphs 1 and 2', 'كلمات أول فقرتين')}</${H2}>
          ${words('w1', 7)}`, t('Vocabulary 1', 'كلمات 1')),

        page(html`
          <${H1}>${t('The basic job', 'الشغلانة الأساسية')}</${H1}>
          ${Q('"The basic job of computers is the <b>processing of information</b>."', 'Not storing and not printing. Processing.', 'الشغلانة هي معالجة المعلومات. مش التخزين ومش الطباعة.')}
          ${S('<b>The definition to memorise.</b> Computers are devices which:', '<b>التعريف اللي لازم تحفظه</b>. الكمبيوتر جهاز بيعمل التلاتة دول بالترتيب:')}
          <${OL} ltr=${true} items=${['<b>accept information</b> in the form of <b>instructions called a program</b> and <b>characters called data</b>;', '<b>perform</b> mathematical and/or logical <b>operations</b> on the information;', 'then <b>supply results</b> of these operations.']} />
          <${Grow} />
          <${Hand}>${t('Our trick: APS. Accept, Perform, Supply.', 'حيلة من عندنا: يستقبل، وينفذ، ويطلّع نتيجة.')}</${Hand}>`, t('Paragraph 2', 'الفقرة التانية')),

        page(html`<${Fig} name="en-machine" head=${t('Accept, perform, supply', 'يستقبل وينفذ ويطلّع')} />`),

        page(html`
          <${H2}>${t('Program or data?', 'الـ program ولا الـ data؟')}</${H2}>
          <${Two} a=${[L('Program'), t('The instructions. It <b>tells the computer what to do</b>.', 'التعليمات. <b>بتقول للكمبيوتر يعمل إيه</b>.')]} b=${[L('Data'), t('The characters. They provide <b>the information needed to solve the problem</b>.', 'الحروف والأرقام. فيها <b>المعلومات اللي محتاجها عشان يحل المسألة</b>.')]} />
          ${Q('Both "are kept inside the computer in a place called <b>memory</b>".', 'So "the information necessary for solving problems is found in the ..." has one answer: memory.', 'الاتنين محفوظين جوه الكمبيوتر في الـ memory. ودي إجابة سؤال أكمل المشهور.')}
          <${Hand}>${t('The orders are the program. The facts are the data.', 'الأوامر هي الـ program، والمعلومات هي الـ data.')}</${Hand}>`),

        page(html`
          <${Box} kind="pencil" title=${t('Program or data? (examples: ours)', 'اختار: برنامج ولا بيانات؟')}>${S('P = program, D = data.', 'حرف P يعني program وحرف D يعني data. الأمثلة من عندنا.')}</${Box}>
          <${Sort} id="s1" bins=${[['P', 'Program'], ['D', 'Data']]} items=${[[L('Print the answer'), 0], [L('5 and 7'), 1], [L('Add the two numbers'), 0], [L('The marks 60, 72 and 85'), 1], [L('If the mark is less than 50, write "fail"'), 0], [L('The names of the students'), 1]]} />
          <${Grow} />
          <${Talk} who="mem">${X('Both live in my house. I am <b>memory</b>.', 'الاتنين ساكنين عندي. أنا الـ <b>memory</b>.')}</${Talk}>`),

        page(html`
          ${exam(round('r-acc', [/^All computers accept/, /necessary for solving problems is found/]))}
          <${Grow} />
          <${Hand}>${t('Instructions + characters go in. Memory keeps them.', 'تعليمات وحروف بتدخل، والـ memory بتحفظهم.')}</${Hand}>`),

        page(html`
          <${H1}>${t('Three basic capabilities', 'التلات قدرات الأساسية')}</${H1}>
          ${S('People think computers have many <b>remarkable powers</b>. But most computers, <b>whether large or small</b>, have three basic capabilities:', 'الناس فاكرة إن الكمبيوتر عنده قدرات خارقة. بس معظم الأجهزة، <b>كبيرة أو صغيرة</b>، عندها تلات قدرات أساسية:')}
          <${OL} ltr=${true} items=${['They have <b>circuits for performing arithmetic operations</b>.', 'They have <b>a means of communicating with the user</b>.', 'They have <b>circuits which can make decisions</b>.']} />
          ${S('It came as a written question in Exam 2024/25 and in the Midterm 2021/22 (model A).', 'جت سؤال كتابي في امتحان <bdi dir="ltr">2024/25</bdi> وفي ميدتيرم <bdi dir="ltr">2021/22</bdi> نموذج A، فاحفظهم بالإنجليزي.')}
          <${Grow} />
          <${Talk} who="cpu">${X('I calculate, I communicate, I compare. That is my whole CV.', 'أنا بحسب، وبتواصل، وبقارن. دي الـ CV بتاعتي كلها.')}</${Talk}>`, t('Paragraph 3', 'الفقرة التالتة')),

        page(html`
          <${H2}>${t('Capability 1: arithmetic', 'القدرة 1: الحساب')}</${H2}>
          ${S('The text lists <b>five</b> arithmetic operations:', 'النص عدّ <b>خمس</b> عمليات حسابية:')}
          <${TB} ltr=${true} cols="1.25fr 62px 1fr" head=${true} rows=${[['Operation', 'Sign', 'Example'], ['addition', '+', 6 + ' + ' + 2 + ' = ' + (6 + 2)], ['subtraction', '-', 6 + ' - ' + 2 + ' = ' + (6 - 2)], ['division', '÷', 6 + ' ÷ ' + 2 + ' = ' + 6 / 2], ['multiplication', '×', 6 + ' × ' + 2 + ' = ' + 6 * 2], ['exponentiation', 'power', '6<sup>2</sup> = ' + 6 ** 2]]} />
          ${exam(mq('q-add', /^Addition and subtraction/))}`),

        page(html`
          <${H2}>${t('"Not all" is the trap', 'الفخ في "Not all"')}</${H2}>
          <${Box} kind="watch">${S('The text says "<b>most</b>", but the exercise says "<b>Every</b> computer has circuits" for arithmetic. So "<b>Not all</b> computers can..." is <b>False</b>.', 'النص كاتب <b>most</b>، بس التمرين بيقول إن <b>كل</b> كمبيوتر عنده دواير للحساب. يعني <b>Not all</b> هنا إجابتها <b>False</b>.')}</${Box}>
          ${exam(round('r-not', [/^Not all computers can perform arithmetic operations\.$/, /^Not all computers can perform arithmetic operations, make/]))}`),

        page(html`
          <${H1}>${t('Capability 2: in and back', 'القدرة 2: داخل وراجع')}</${H1}>
          ${Q('"If we couldn\'t feed information in and get results back, these machines <b>wouldn\'t be of much use</b>."', 'Two directions: information goes <b>in</b> (input) and results come <b>back</b> (output). Without them the machine is not very useful.', 'اتجاهين: معلومات <b>داخلة</b> (input) ونتايج <b>راجعة</b> (output). من غيرهم الآلة مش هيبقى ليها فايدة كبيرة.')}
          ${exam(mq('q-still', /^Computers can still be useful/))}`, t('Communicating with the user', 'التواصل مع المستخدم')),

        page(html`
          <${H2}>${t('Input: four methods', 'الإدخال: أربع طرق')}</${H2}>
          ${S('The most common ones are <b>punched cards, magnetic tape, disks and terminals</b>. The <b>input device</b> reads the information into the computer. Which device? It <b>depends on the medium used</b>.', 'أشهر الطرق: كروت مخرّمة، وشرايط مغناطيسية، وديسكات، والـ terminals. <b>جهاز الإدخال</b> هو اللي بيقرا المعلومات ويدخلها، ونوعه <b>على حسب الـ medium</b>.')}
          <${TB} ltr=${true} cols="1fr 1fr" head=${true} rows=${[['Medium', 'Input device'], ['punched card', 'card reader'], ['magnetic tape', 'tape drive'], ['disk', 'disk drive']]} />
          <${Two} a=${[L('medium'), t('<b>Holds</b> the information. Plural: <b>media</b>.', '<b>شايل</b> المعلومات، وجمعه <b>media</b>.')]} b=${[L('device'), t('<b>Reads</b> the information in.', '<b>بيقرا</b> المعلومات ويدخلها.')]} />
          <${Hand}>${t('The card holds. The card reader reads.', 'الكارت شايل، وقارئ الكروت بيقرا.')}</${Hand}>`),

        page(html`<${Fig} name="en-in-out" head=${t('The book\'s figure, now you choose', 'رسمة الكتاب، وإنت اللي بتختار')} />`),

        page(html`
          <${H2}>${t('Output: two devices', 'الإخراج: جهازين')}</${H2}>
          <${Two} a=${[L('Printer'), t('Prints the new information <b>on paper</b>.', 'بتطبع المعلومات الجديدة <b>على ورق</b>.')]} b=${[L('CRT display screen'), t('Shows the results on a <b>TV-like screen</b>.', 'بتعرض النتايج على <b>شاشة شبه التليفزيون</b>.')]} />
          <${P}>${X('<b>Direct control:</b> certain computers, commonly <b>minicomputers and microcomputers</b>, control things directly: <b>robots, aircraft navigation systems and medical instruments</b>.', '<b>تحكم مباشر:</b> بعض الأجهزة، وغالبًا الـ minicomputers والـ microcomputers، بتتحكم في حاجات بشكل مباشر: <b>الروبوتات، وأنظمة ملاحة الطيارات، والأجهزة الطبية</b>.')}</${P}>
          ${exam(mq('q-feed', /^There are many different devices/))}`),

        page(html`
          <${H2}>${t('Count before you answer', 'عدّ قبل ما تجاوب')}</${H2}>
          <${Two} a=${[t('Ways in: 4', 'الإدخال: 4'), t('cards, tape, disks, terminals', 'كروت، وشرايط، وديسكات، و terminals')]} b=${[t('Ways back: 2', 'الإخراج: 2'), t('printer, CRT display screen', 'الطابعة، وشاشة CRT')]} />
          ${exam(mq('q-many', /^There aren't as many/))}
          ${S('"<b>Aren\'t as many as</b>" = fewer. A student revision sheet marks this one False; the text supports <b>True</b>.', 'عبارة <b>aren\'t as many as</b> معناها "أقل من". فيه ملخص طلبة كاتبها False، بس النص بيأيد <b>True</b>.')}`),

        page(html`
          <${H2}>${t('Words of paragraph 3, input and output', 'كلمات الفقرة التالتة والإدخال والإخراج')}</${H2}>
          ${words('w2', 8)}`, t('Vocabulary 2', 'كلمات 2')),

        page(html`
          <${H1}>${t('Capability 3: it decides', 'القدرة 3: بياخد قرار')}</${H1}>
          ${Q('"The computer can <b>only decide three things</b>":', 'All three are a comparison of two numbers.', 'التلاتة كلهم مقارنة بين رقمين.')}
          <${OL} ltr=${true} items=${['Is one number <b>less than</b> another?', 'Are two numbers <b>equal</b>?', 'Is one number <b>greater than</b> another?']} />
          ${S('<b>It cannot decide</b> these two from the text:', '<b>ومبيقدرش يقرر</b> السؤالين دول من النص:')}
          ${Q('"Who would win a war between two countries?"<br>"Who is the richest person in the world?"')}
          <${Grow} />
          ${S('Example: "Did this student pass?" becomes "is 72 less than 50?" No. A person turned it into numbers first.', 'مثال: سؤال "الطالب نجح؟" بيتحول لـ "هل 72 أقل من 50؟" لأ. حد حوّله لأرقام الأول.')}`, t('Making decisions', 'اتخاذ القرارات')),

        page(html`<${Fig} name="en-decide" head=${t('Three questions, one Yes', 'تلات أسئلة، وإجابة واحدة Yes')} />`),

        page(html`
          <${Talk} who="cpu">${X('Two numbers, please. That is all I compare.', 'اديني رقمين لو سمحت. ده كل اللي بقارنه.')}</${Talk}>
          ${exam(mq('q-any', /^Computers can make any type/))}`),

        page(html`
          <${H1}>${t('Never tired, never bored', 'مبيتعبش ومبيزهقش')}</${H1}>
          ${Q('It "can solve a series of problems and make hundreds, even thousands, of logical decisions <b>without becoming tired or bored</b>".', 'So it works endlessly. Only a breakdown (a fault) stops it.', 'يعني بيشتغل على طول، ومفيش حاجة بتوقفه غير العطل (breakdown).')}
          ${Q('It finds the solution "in a <b>fraction of the time</b> it takes a human being".', 'The reason: <b>electric pulses can move at the speed of light</b>, so vast numbers of arithmetic-logical operations are carried out <b>almost instantaneously</b>.', 'السبب إن النبضات الكهربية بتتحرك <b>بسرعة الضوء</b>، فبيعمل عدد ضخم من العمليات في لحظة تقريبًا.')}
          <${Grow} />
          <${Hand}>${t('Fast because of the pulses, not because it is clever.', 'سريع بسبب النبضات، مش عشان شاطر.')}</${Hand}>`, t('The last paragraph', 'الفقرة الأخيرة')),

        page(html`
          <${H2}>${t('The "endlessly" family', 'عيلة endlessly')}</${H2}>
          ${S('<b>Unless</b> means "if not". The same idea came three times, and one of them has <b>cannot</b>.', 'كلمة <b>unless</b> معناها "إلا لو". الفكرة دي جت تلات مرات، وواحدة فيهم مكتوب فيها <b>cannot</b>.')}
          ${exam(round('r-end', [/^Computers can work endlessly without/, /^Computers can work endlessly, unless/, /^Computers cannot work endlessly/]))}`),

        page(html`
          <${H1}>${t('What it cannot do', 'مبيقدرش على إيه')}</${H1}>
          ${Q('"A computer <b>can</b> replace people in dull, routine tasks, but it has <b>no originality</b>."', 'It works according to the instructions and <b>cannot exercise any value judgments</b>: it cannot say what is good, fair or beautiful.', 'بياخد مكان الناس في الشغل الممل الروتيني، بس معندوش ابتكار. بيمشي على التعليمات و<b>مبيحكمش على القيمة</b>: ميقولش ده حلو ولا ده عادل.')}
          ${Q('Sometimes it seems like a mechanical \'brain\', but "its achievements are <b>limited by the minds of human beings</b>".', 'It can go only as far as the people who give it orders.', 'ساعات بيبان كأنه مخ ميكانيكي، بس إنجازاته محدودة بعقول البشر.')}
          <${Grow} />
          <${Talk} who="cpu">${X('Boring work? Give it to me. A new idea? Ask a person.', 'شغل ممل؟ هاته. فكرة جديدة؟ اسأل إنسان.')}</${Talk}>`),

        page(html`
          <${Box} kind="watch">${S('One exam wrote <b>can</b>, another wrote <b>cannot</b>. Read that word first.', 'امتحان كتبها <b>can</b> وامتحان تاني كتبها <b>cannot</b>. اقرا الكلمة دي الأول.')}</${Box}>
          ${exam(round('r-dull', [/^A computer can replace people/, /^A computer cannot replace people/]))}`),

        page(html`
          <${H2}>${t('The most important sentence', 'أهم جملة في الفقرة')}</${H2}>
          ${Q('"A computer cannot do anything <b>unless</b> a person tells it what to do and gives it the appropriate information."', 'So "<b>even if</b> it has no information" is the lie.', 'يعني عبارة <b>even if</b> (حتى لو) هي اللي بتخلي الجملة غلط.')}
          ${exam(round('r-store', [/any data even if it hasn't received/, /any data even if it has not received/]))}`),

        page(html`
          <${H2}>${t('The last idea: time', 'آخر فكرة: الوقت')}</${H2}>
          ${Q('A person can do everything a computer can do, but in many cases "that person would be <b>dead long before the job was finished</b>".', 'The difference is <b>speed</b>, not ability.', 'الإنسان يقدر يعمل كل ده، بس هيموت قبل ما يخلّص. الفرق في <b>السرعة</b> مش في القدرة.')}
          <${Box} kind="pencil" title=${t('Can it, or can\'t it?', 'بيقدر ولا مبيقدرش؟')}></${Box}>
          <${Sort} id="s2" bins=${[[t('Can', 'يقدر'), t('Can', 'يقدر')], [t('Can\'t', 'لأ'), t('Can\'t', 'مبيقدرش')]]} items=${[[L('solve a series of problems'), 0], [L('be original'), 1], [L('exercise value judgments'), 1], [L('replace people in routine tasks'), 0], [L('work without instructions'), 1]]} />`),

        page(html`
          <${Interview} title=${t('An interview with a computer', 'حوار مع كمبيوتر')} sub=${t('(we invented the talk, not the facts)', '(الحوار من عندنا، والمعلومات من النص)')} lines=${A ? [
            ['إحنا', 'إنت بتفكر؟'], ['هو', 'بعمل عمليات على معلومات. دي <b>شغلتي الأساسية</b>.'],
            ['إحنا', 'ولو محدش قالك تعمل إيه؟'], ['هو', '<b>مبعملش أي حاجة</b>.'],
            ['إحنا', 'مبتزهقش من الشغل الممل؟'], ['هو', 'عمري. لا بتعب <b>ولا بزهق</b>.'],
            ['إحنا', 'الأغنية دي حلوة؟'], ['هو', 'ده <b>حكم على القيمة</b>، ومش شغلتي. قوللي رقمين أقارنهم.'],
            ['إحنا', 'أومال ليه بنستخدمك؟'], ['هو', 'عشان بخلّص في <b>جزء صغير</b> من وقتكم.']
          ] : [
            ['Us', 'Do you think?'], ['Computer', 'I perform operations on information. That is my <b>basic job</b>.'],
            ['Us', 'And if nobody tells you what to do?'], ['Computer', 'Then I <b>do nothing</b>.'],
            ['Us', 'Don\'t dull tasks bore you?'], ['Computer', 'Never. I do not get <b>tired or bored</b>.'],
            ['Us', 'Is this song good?'], ['Computer', 'That is a <b>value judgment</b>. Not my job. Give me two numbers to compare.'],
            ['Us', 'So why do we use you?'], ['Computer', 'I finish in a <b>fraction of the time</b> you need.']
          ]} />`),

        page(html`
          <${H2}>${t('Words of the last paragraph', 'كلمات الفقرة الأخيرة')}</${H2}>
          ${words('w3', 9)}`, t('Vocabulary 3', 'كلمات 3')),

        page(html`<${Fig} name="en-words-6" head=${t('Exercise 2: synonyms and antonyms', 'التمرين التاني: المرادف والعكس')} />`, t('Exercise 2', 'التمرين التاني')),

        page(html`
          <${H2}>${t('Same kind of word', 'كلمة من نفس النوع')}</${H2}>
          ${S('<b>Synonym</b>: same meaning. <b>Antonym</b>: opposite. Use a word <b>from the text</b>, of the <b>same kind</b>: adjective for adjective (bored, not boredom), plural for plural (achievements), -ing for -ing (supplying, giving).', 'كلمة <b>synonym</b> يعني مرادف و <b>antonym</b> يعني عكس. الإجابة <b>من النص</b> و <b>من نفس النوع</b>: الصفة قصادها صفة زي bored، والجمع قصاده جمع زي achievements، واللي آخرها ing قصادها supplying أو giving.')}
          ${exam(round('r-syn', [/synonym of fundamental/, /synonym of a way/, /synonym of accomplishments/, /antonym of reject/, /antonym of unusual/]))}`),

        page(html`
          <${H2}>${t('Exercise 3: complete', 'التمرين التالت: أكمل')}</${H2}>
          ${S('Ten words, ten blanks: <b>each word once</b>. (Plurals are done for you.)', 'عشر كلمات وعشر فراغات: <b>كل كلمة مرة واحدة</b>. (الجمع عملناه لك.)')}
          <${Fill} id="f1" bank=${['cores', 'device', 'data', 'circuits', 'terminal', 'switches', 'programs', 'memory', 'media', 'CRT display']} lines=${['1. Every computer has ___ for performing arithmetic operations, operating ___ or magnetized ___.', '2. A ___ with a screen is normally referred to as a ___ unit.', '3. A computer is a ___ that processes information in the form of ___ and ___ and can store this information in a ___.', '4. Card readers, tape drives, or disk drives are different ___ for inputting information.']} ans=${[['circuits'], ['switches'], ['cores'], ['terminal'], ['CRT display'], ['device'], ['programs', 'data'], ['data', 'programs'], ['memory'], ['media']]} />`, t('Exercise 3', 'التمرين التالت')),

        page(html`
          <${H2}>${t('Medium or device?', 'الـ medium ولا الـ device؟')}</${H2}>
          ${S('In sentence 4 a card reader is really a <b>device</b>. But sentence 3 is the definition and needs that word, so <b>media</b> is what is left.', 'في الجملة الرابعة قارئ الكروت في الحقيقة <b>device</b>. بس الجملة التالتة هي التعريف ومحتاجة الكلمة دي، فاللي فاضل <b>media</b>.')}
          ${exam(round('r-comp', [/^Complete: Every computer has/, /^Complete: A \.+ with a screen/, /^Complete: Card readers/]))}`),

        page(html`
          <${H1}>${t('One small word', 'كلمة صغيرة واحدة')}</${H1}>
          ${S('How a true sentence becomes false:', 'إزاي الجملة الصح بتبقى غلط:')}
          <${TB} ltr=${true} cols="86px 1fr 1fr" head=${true} rows=${[['Look at', 'True', 'False'], ['can / cannot', '<b>can</b> replace people in dull, routine tasks', '<b>cannot</b> replace people'], ['all / not all', '<b>All</b> perform arithmetic operations', '<b>Not all</b> can perform them'], ['only / any', 'can <b>only</b> decide three things', '<b>any type</b> of decision'], ['unless / even if', 'nothing <b>unless</b> it gets information', 'any data <b>even if</b> it has no information'], ['wouldn\'t / still', '<b>wouldn\'t</b> be of much use', 'can <b>still</b> be useful']]} />`, t('Exam skills', 'مهارة الامتحان')),

        page(html`<${Fig} name="en-false-6" head=${t('Spot the false word', 'اصطاد الكلمة الغلط')} />`),

        page(html`
          <${H2}>${t('Exam 2024/25: complete', 'امتحان 2024/25: أكمل')}</${H2}>
          ${S('Two words are extra. Sentence 4 is from the next chapter.', 'فيه كلمتين زيادة. والجملة الرابعة من الفصل الجاي.')}
          <${Fill} id="f2" bank=${['memory', 'feeding', 'circuits', 'characteristics', 'instructions', 'characters', 'different', 'design', 'information', 'computer']} lines=${['1. All computers accept and process ___ in the form of ___ and ___.', '2. The information necessary for solving problems is found in the ___ of the computer.', '3. There are many ___ devices used for ___ information into a ___.', '4. Today\'s computers have more ___ than previous computers.']} ans=${[['information'], ['instructions', 'characters'], ['characters', 'instructions'], ['memory'], ['different'], ['feeding'], ['computer'], ['circuits']]} />`),

        page(html`
          <${Dumb} qa=${A ? [
            ['كلمة means آخرها s، يبقى جمع؟', 'لأ، هي <b>مفرد</b> هنا، ومعناها وسيلة واحدة.<span class="ltr">"a means of communicating"</span>'],
            ['كلمة exercise في النص يعني رياضة؟', 'لأ. معناها <b>يستخدم قدرة</b>، زي ما بيستخدم حكمه على حاجة.'],
            ['هو مش الكمبيوتر دلوقتي بيرسم ويألّف؟', 'السؤال من النص، والنص بيقول <b>معندوش ابتكار</b>. جاوب من النص.'],
            ['الـ terminal دي medium ولا device؟', 'النص عدّها مع <b>طرق الإدخال</b>، ومعناها شاشة وكيبورد متوصلين بكمبيوتر.']
          ] : [
            ['"Means" ends in s. Is it plural?', 'Not here. "<b>A</b> means of communicating" is one way: it is singular.'],
            ['Is "exercise" in the text about sport?', 'No. To exercise a judgment is to <b>use</b> it.'],
            ['But computers draw and write today!', 'The question is about the text, and the text says <b>no originality</b>. Answer from the text.'],
            ['Is a terminal a medium or a device?', 'The text lists it with the <b>input methods</b>. It is a screen and keyboard joined to a computer.']
          ]} />`),

        page(html`
          <${Box} kind="exam" title="Exam 2024/25 + Midterm 2021/22"><p className="hf-p small" dir="ltr"><b>What are the three basic capabilities of most computers?</b> (Explain each one.)</p></${Box}>
          <${Reveal} id="wr1">${Q('Most computers, whether large or small, have three basic capabilities. <b>First</b>, they have circuits for performing arithmetic operations, such as addition, subtraction, division, multiplication and exponentiation. <b>Second</b>, they have a means of communicating with the user: information is fed in through input devices and results come back through output devices such as a printer or a CRT display screen. <b>Third</b>, they have circuits which can make decisions: is one number less than another, are two numbers equal, and is one number greater than another.')}</${Reveal}>
          <${Grow} />
          <${Hand}>${t('Write it on paper first. Then open the answer.', 'اكتبها على ورقة الأول، وبعدين افتح الإجابة.')}</${Hand}>`, t('Written questions', 'الأسئلة الكتابية')),

        page(html`
          <${Box} kind="exam" title="Midterm 2021/22 (Model B)"><p className="hf-p small" dir="ltr"><b>Mention the decisions that a computer may decide.</b></p></${Box}>
          <${Reveal} id="wr2">${Q('A computer can only decide three things: Is one number less than another? Are two numbers equal? Is one number greater than another?')}</${Reveal}>
          <${Box} kind="pencil" title=${t('Practice (ours)', 'تدريب من عندنا')}><p className="hf-p small" dir="ltr"><b>What are the limitations of a computer in Unit 1?</b></p></${Box}>
          <${Reveal} id="wr3">${Q('It cannot do anything unless a person tells it what to do and gives it the appropriate information. It has no originality. It cannot exercise any value judgments. It can only make three kinds of decisions. Its achievements are limited by the minds of human beings.')}</${Reveal}>`),

        page(html`<${Box} kind="exam" title=${t('Practice questions', 'أسئلة تدريب')}>${practice('pr')}</${Box}>`, t('Practice', 'تدريب')),

        page(html`
          <${Bullets} items=${A ? [
            'الكمبيوتر آلة فيها شبكة دواير، بتشغّل <b>switches</b> أو بتمغنط <b>cores</b>، وكل واحد ليه حالتين بس.', 'شغلته الأساسية <b>معالجة المعلومات</b>: يستقبل، وينفذ، ويطلّع نتيجة.', 'الـ <b>program</b> بيقول يعمل إيه، والـ <b>data</b> معلومات المسألة، والاتنين في الـ <b>memory</b>.', 'قدراته تلاتة: يحسب، ويتواصل، وياخد قرارات.', 'الإدخال أربع طرق، والإخراج جهازين.', 'بيقرر تلات حاجات بس: <b>أصغر أو يساوي أو أكبر</b>.', 'مبيتعبش ومبيزهقش، وسريع جدًا، بس <b>معندوش ابتكار</b> ولا بيحكم على القيمة.', 'مبيعملش حاجة <b>إلا لو</b> حد قاله وإداله المعلومات.'
          ] : [
            'A machine with a network of circuits that operate <b>switches</b> or magnetize <b>cores</b>. Two states only.', 'Basic job: <b>processing information</b>. Accept, perform, supply.', 'The <b>program</b> tells it what to do, the <b>data</b> are the information; both are in <b>memory</b>.', 'Three capabilities: arithmetic, communicating, deciding.', 'Four input methods, two output devices.', 'It decides only three things: <b>less than, equal, greater than</b>.', 'Never tired or bored, very fast, but <b>no originality</b> and no value judgments.', 'It does nothing <b>unless</b> a person tells it what to do and gives it the information.'
          ]} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('Results supplied.', 'النتيجة طلعت.')}</${H1}>
            <${P}>${t('You accepted the information. Now perform some operations on it.', 'إنت استقبلت المعلومات. دلوقتي نفّذ عليها شوية عمليات.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [6], t: Date.now() } }}>${t('Take the Lecture 6 quiz', 'حل كويز المحاضرة 6')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 6, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 6, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
