// Head First chapter for Introduction to Computer Science Lecture 6 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Networks and the Internet: data communications, data flow, network criteria, connections, the four topologies, PAN to WAN, devices and architecture, ISPs, protocols, guided media, HTTP, URI/URL/URN.
(function () {
  const H = window.HF; H.chapters.ics = H.chapters.ics || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-ics6')) {
    const s = document.createElement('style'); s.id = 'hf-css-ics6';
    s.textContent = `
.hfb .hf-ics6-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:7px; overflow:hidden; }
.hfb .hf-ics6-tb > span{ padding:4px 7px; font:500 13.5px/1.3 var(--body); border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; overflow-wrap:anywhere; }
.hfb .hf-ics6-tb > span.h{ font-weight:800; background:var(--hf-line); color:var(--paper); border-top:0; } .hfb .hf-ics6-tb > span.k{ font-weight:700; background:var(--hf-grey); }
.hf-ar .hf-ics6-tb:not([dir="ltr"]) > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-ics6-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-ics6-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); min-width:0; } .hfb .hf-ics6-two > div:first-child{ border-color:var(--hf-k); }
.hfb .hf-ics6-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:3px; color:var(--ink); } .hfb .hf-ics6-two p{ margin:0; font-size:13.5px; line-height:1.32; color:var(--ink); } .hf-ar .hf-ics6-two p{ line-height:1.52; }
.hfb .hf-ics6-svg{ display:block; width:100%; height:auto; direction:ltr; } .hfb .hf-ics6-svg text{ font:600 14px var(--body); fill:var(--ink); } .hfb .hf-ics6-svg text.k{ fill:var(--hf-k); font-weight:800; } .hfb .hf-ics6-svg text.g{ fill:var(--graphite); font-weight:500; }
.hfb .hf-ics6-svg .l{ fill:none; stroke:var(--hf-line); stroke-width:2; } .hfb .hf-ics6-svg .lk{ fill:none; stroke:var(--hf-k); stroke-width:3; } .hfb .hf-ics6-svg .b{ fill:var(--paper); stroke:var(--hf-line); stroke-width:1.8; } .hfb .hf-ics6-svg .bk{ fill:color-mix(in srgb, var(--hf-k) 20%, var(--paper)); stroke:var(--hf-k); stroke-width:2; }
.hfb .hf-ics6-bits{ display:grid; grid-template-columns:8fr 8fr 7fr; direction:ltr; border:2px solid var(--hf-line); border-radius:7px; overflow:hidden; } .hfb .hf-ics6-bits > span{ text-align:center; padding:6px 2px; font:700 14px/1.3 var(--mono); color:var(--ink); border-right:2px solid var(--hf-line); } .hfb .hf-ics6-bits > span:last-child{ border-right:0; } .hfb .hf-ics6-bits > span:first-child{ background:color-mix(in srgb, var(--hf-k) 20%, var(--paper)); } .hfb .hf-ics6-bits small{ display:block; font:600 13px/1.25 var(--body); color:var(--graphite); }
.hfb .hf-ics6-u{ margin:0; direction:ltr; text-align:left; font:700 14px/1.55 var(--mono); color:var(--ink); word-break:break-all; padding:6px 9px; background:var(--hf-grey); border-left:3px solid var(--hf-k); } .hfb .hf-ics6-u b{ color:var(--hf-k); }
.hfb .hf-ics6-ans{ margin:0 0 4px; font-size:13.5px; line-height:1.34; color:var(--ink); direction:ltr; text-align:left; }
.hfb .hf-ics6-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:7px; background:var(--paper); }
.hfb .hf-ics6-nums{ display:flex; gap:4px; direction:ltr; } .hfb .hf-ics6-nums button{ flex:1 1 0; min-width:0; font:800 13.5px/1 var(--body); min-height:32px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-ics6-nums button.ok{ border-color:var(--ok); color:var(--ok); } .hfb .hf-ics6-nums button.no{ border-color:var(--hf-red); color:var(--hf-red); } .hfb .hf-ics6-nums button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-ics6-scn{ margin:0; min-height:62px; font:600 14.5px/1.38 var(--body); color:var(--ink); padding:7px 10px; background:var(--hf-grey); border-left:4px solid var(--hf-k); } .hf-ar .hf-ics6-scn{ border-left:0; border-right:4px solid var(--hf-k); font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-ics6-pick{ display:grid; grid-template-columns:1fr 1fr; gap:5px; direction:ltr; } .hfb .hf-ics6-pick button{ font:700 14px/1.2 var(--body); min-height:38px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-ics6-pick button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); } .hfb .hf-ics6-pick button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-ics6-fb{ margin:0; min-height:56px; font-size:13.5px; line-height:1.35; color:var(--ink); } .hf-ar .hf-ics6-fb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
`;
    document.head.appendChild(s);
  }

  // Name the topology from one sentence (our own situations, every rule from the lecture)
  const TN = ['Mesh', 'Star', 'Bus', 'Ring'];
  const SCN = [
    { a: 2, en: 'One cable runs through the lab. It breaks in one place, and nobody can send anything.', ar: 'كابل واحد معدّي في المعمل كله. اتقطع في مكان واحد، ومحدش عارف يبعت حاجة.', w: 'a fault or break in the bus cable stops all transmission.', wa: 'أي قطع في الكابل الرئيسي بيوقف الإرسال كله.' },
    { a: 1, en: "One student's cable fails. He is offline, and everyone else keeps working.", ar: 'كابل طالب واحد وقع. هو لوحده فصل، وكل الباقي شغال.', w: 'each station has its own link to the hub, so only that link is affected.', wa: 'كل محطة ليها link لوحدها للـ hub، فهو بس اللي اتأثر.' },
    { a: 3, en: 'The data passes from repeater to repeater, always in the same direction, and comes back to the start.', ar: 'الـ data بتعدّي من repeater للي بعده، دايمًا في نفس الاتجاه، وترجع لأول الطريق.', w: 'a closed loop with unidirectional traffic.', wa: 'دايرة مقفولة والحركة فيها اتجاه واحد.' },
    { a: 0, en: 'There are 6 devices, and each one needs 5 I/O ports.', ar: 'فيه 6 أجهزة، وكل جهاز محتاج 5 من الـ I/O ports.', w: 'n − 1 ports each: a link to every other device ‡.', wa: 'كل جهاز ليه link مع الخمسة التانيين ‡.' },
    { a: 1, en: 'One box in a closet loses its power, and the whole system is dead.', ar: 'صندوق واحد في الدولاب الكهربا فصلت عنه، فالنظام كله مات.', w: 'the box is the hub, the single point that everything depends on.', wa: 'الصندوق ده هو الـ hub، النقطة اللي كله معتمد عليها.' }
  ];
  function TopologyGame() {
    const ar = useAr(), [k, setK] = H.K.useSlot('tg:k', 0), [pick, setPick] = H.K.useSlot('tg', {}), s = SCN[k], p = pick[k], right = SCN.filter((x, j) => pick[j] === x.a).length;
    return html`<div className="hf-ics6-game hf-in">
      <div className="hf-ics6-nums" role="group" aria-label="Situations">${SCN.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${pick[j] == null ? '' : pick[j] === x.a ? 'ok' : 'no'} onClick=${() => setK(j)} aria-label=${'Situation ' + (j + 1)}>${j + 1}</button>`)}</div>
      <p className="hf-ics6-scn">${ar ? s.ar : s.en}</p>
      <div className="hf-ics6-pick">${TN.map((f, j) => html`<button key=${j} className=${p == null ? '' : j === s.a ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p == null && setPick(Object.assign({}, pick, { [k]: j }))}>${f}</button>`)}</div>
      <p className="hf-ics6-fb">${p == null ? (ar ? 'اختار الـ topology.' : 'Pick the topology.') : ar ? (p === s.a ? 'صح! ' : 'مش دي. الإجابة اللي بالأخضر: ') + s.wa : (p === s.a ? 'Right: ' : 'Not that one. The green one: ') + s.w}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setK((k + 1) % SCN.length)}>${ar ? 'اللي بعده' : 'Next one'}</button>
        <button className="hf-btn" onClick=${() => { const n = {}; SCN.forEach((x, j) => { n[j] = x.a; }); setPick(n); }}>${ar ? 'ورّيني الحل' : 'Show answers'}</button>
        ${Object.keys(pick).length > 0 && html`<span className="hf-score"><bdi dir="ltr">${right} / 5</bdi></span>`}</div></div>`;
  }

  H.chapters.ics[6] = {
    title: 'Networks and the Internet', kicker: 'Chapter 6', run: 'networks and the internet',
    ar: { title: 'الشبكات والـ Internet', kicker: 'الفصل 6', run: 'الشبكات والـ Internet' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 6), arQ = ((window.AR && window.AR.ics && window.AR.ics.lectures && window.AR.ics.lectures[6]) || {}).quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' questions (with src) and our practice questions (without), found by a piece of their text
      const ask = (id, re, src) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const mq = (id, re) => ask(id, re, true), pq = (id, re) => ask(id, re, false);
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<p className="hf-p small hf-in">${X(en, ar)}</p>`;
      const PT = t('Practice questions', 'أسئلة تدريب');
      // rows of cells; the first row is the head when head is set, the first column is the key; ltr = the exam's English table
      const TB = ({ cols, rows, head, ltr }) => html`<div className="hf-ics6-tb hf-in" dir=${ltr ? 'ltr' : null} style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-ics6-two hf-in">${[a, b].map((x, i) => html`<div key=${i}><b className="t">${T(x[0])}</b><p>${T(x[1])}</p></div>`)}</div>`;
      const U = s => html`<p className="hf-ics6-u hf-in">${T(s)}</p>`;
      const Ans = ({ lines }) => html`<div>${lines.map((l, i) => html`<p key=${i} className="hf-ics6-ans">${T(l)}</p>`)}</div>`;
      const fig = (name, en, ar) => html`<${Fig} name=${name} head=${t(en, ar)} />`;
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('You send "good morning" to a friend in another city. What had to exist between your phone and his before that could work? Write down three things.', 'بعتّ "صباح الخير" لصاحبك في محافظة تانية. إيه اللي لازم يكون موجود بين تليفونك وتليفونه عشان ده يحصل؟ اكتب 3 حاجات.')}</${Box}>
          ${S('You probably wrote a device, some connection, and an app that both of you have. In this chapter each of them gets its exam name.', 'غالبًا كتبت جهاز، وتوصيلة، وبرنامج عندكم إنتم الاتنين. في الفصل ده كل واحدة هتاخد اسمها بتاع الامتحان.')}
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises.</b> Your answers are saved.', '<b>حل التمارين.</b> إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="mk">‡</span><span>${X('is not in the slides, or corrects them.', 'معناها إن الكلام مش في الـ slides، أو تصحيح ليها.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('Topologies came in all five finals. Slow down there.', 'الـ topologies جت في الخمس finals. ركّز هناك.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">6</span><span className="t">${A ? html`الفصل السادس<br/>الشبكات` : html`Chapter six<br/>Networks`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Nobody Computes Alone', 'مفيش كمبيوتر لوحده')}</${H1}></div>
          <${Talk} who="cpu">${X('I can do millions of sums. But I have nobody to tell.', 'أنا بعمل ملايين العمليات. بس معنديش حد أقوله.')}</${Talk}>
          <${Talk} who="dev" flip=${true}>${X('Then let me give you a <b>cable</b>, a <b>neighbour</b>, and some <b>rules</b>.', 'طب خد <b>كابل</b>، و <b>جار</b>، وشوية <b>قواعد</b>.')}</${Talk}>
          <${P}>${X('In this chapter: how data moves between two devices, how many devices are joined (<b>topology</b>), how far a network reaches (<b>PAN, LAN, MAN, WAN</b>), and how the <b>Internet</b> finds one page for you.', 'في الفصل ده: الـ data بتتنقل إزاي بين جهازين، والأجهزة بتتوصل بأنهي شكل (<b>topology</b>)، والشبكة بتغطي قد إيه، والـ <b>Internet</b> بيلاقي لك الصفحة إزاي.')}</${P}>`),

        page(html`
          <${H1}>${t('Three definitions', '3 تعريفات')}</${H1}>
          <${Def}>${X('<b>Telecommunication</b> means communication <b>at a distance</b>.', 'كلمة <b>telecommunication</b> معناها اتصال <b>عن بُعد</b>.')}</${Def}>
          ${S('It needs <b>hardware</b> (the devices and the medium) and <b>software</b> (the programs that carry out the protocol) ‡.', 'محتاج <b>hardware</b> (الأجهزة والوسط) و <b>software</b> (البرامج اللي بتنفّذ الـ protocol) ‡.')}
          <${Def}>${X('<b>Data</b> refers to information presented in <b>whatever form is agreed upon</b> by the parties creating and using the data.', 'الـ <b>data</b> معلومات مكتوبة <b>بأي شكل متفق عليه</b> بين اللي بيعملها واللي بيستخدمها.')}</${Def}>
          <${Def}>${X('<b>Data communications</b> are the <b>exchange of data between two devices</b> via some form of <b>transmission medium</b> such as a wire cable.', 'الـ <b>data communications</b> هي <b>تبادل data بين جهازين</b> عن طريق <b>transmission medium</b> زي السلك.')}</${Def}>
          <${Grow} />
          <${Box} kind="brain">${S('"Agreed upon by the parties". Which part of a network holds that agreement? You will meet it soon.', 'شكل "متفق عليه". مين في الشبكة اللي ماسك الاتفاق ده؟ هتقابله كمان شوية.')}</${Box}>`, t('Data communications', 'الـ data communications')),

        page(fig('ic-five', 'Five components: Figure 1.1', 'المكونات الخمسة')),

        page(html`
          <${H2}>${t('What the exam wants', 'المطلوب في الامتحان')}</${H2}>
          <${TB} cols="auto 1fr" rows=${A ? [['Message', 'الـ data اللي هنبعتها ‡'], ['Sender', 'الجهاز اللي بيبعت ‡'], ['Receiver', 'الجهاز اللي بيستقبل ‡'], ['Medium', 'الطريق المادي بينهم ‡'], ['Protocol', 'القواعد اللي الطرفين ماشيين عليها ‡']] : [['Message', 'the data to be sent ‡'], ['Sender', 'the device that sends it ‡'], ['Receiver', 'the device that gets it ‡'], ['Medium', 'the physical path between them ‡'], ['Protocol', 'the set of rules both sides follow ‡']]} />
          <${Box} kind="exam">${mq('e-tel', /Telecommunication system/)}</${Box}>`),

        page(html`
          <${H1}>${t('Which way does the data go?', 'الـ data ماشية في أنهي اتجاه؟')}</${H1}>
          <${TB} head=${true} cols="1fr 1.1fr .9fr" rows=${A ? [['النوع', 'مين يبعت؟', 'في نفس الوقت؟'], ['Simplex', 'طرف واحد بس', 'لأ'], ['Half-duplex', 'الطرفين، بالدور', 'لأ'], ['Full-duplex', 'الطرفين', 'أيوه']] : [['Mode', 'Who can send', 'Same time?'], ['Simplex', 'One side only', 'No'], ['Half-duplex', 'Both, in turns', 'No'], ['Full-duplex', 'Both sides', 'Yes']]} />
          ${S('In Figure 1.2: simplex is a mainframe and a monitor, half-duplex has "time 1" and "time 2", full-duplex says "all the time".', 'في رسمة المحاضرة: الـ simplex هو mainframe و monitor، والـ half-duplex فيه وقت أول ووقت تاني، والـ full-duplex طول الوقت.')}
          <${Grow} />
          <${Talk} who="mic">${X('Walkie-talkie ‡: "Over!" Now it is your turn.', 'أنا اللاسلكي ‡: خلصت كلامي، حوّل! دلوقتي دورك.')}</${Talk}>
          <${Talk} who="spk" flip=${true}>${X('Telephone ‡: we can both talk at once. We should not, but we can.', 'أنا التليفون ‡: ممكن نتكلم إحنا الاتنين مع بعض. مش ذوق، بس ممكن.')}</${Talk}>`, t('Data flow', 'اتجاه الـ data')),

        page(fig('ic-duplex', 'Simplex, half, full', 'اتجاه واحد، وبالدور، ومع بعض')),

        page(html`
          <${Box} kind="exam">${mq('e-half', /Half-duplex/)}</${Box}>
          <${Box} kind="exam" title=${PT}>${pq('p-simp', /mainframe sends data/)}</${Box}>`),

        page(html`
          <${H1}>${t('So what is a network?', 'يعني إيه network؟')}</${H1}>
          <${Def}>${X('A <b>network</b> is a set of devices (often referred to as <b>nodes</b>) connected by communication <b>links</b>.', 'الـ <b>network</b> مجموعة أجهزة (اسمها <b>nodes</b>) متوصلة ببعض عن طريق <b>links</b>.')}</${Def}>
          <${Two} a=${['Node', t('a computer, printer, or any other device capable of <b>sending and/or receiving</b> data generated by other nodes', 'كمبيوتر أو طابعة أو أي جهاز يقدر <b>يبعت أو يستقبل</b> data من الـ nodes التانية')]} b=${['Link', t('a cable, <b>air</b>, optical fiber, or any medium which can transport a signal carrying information', 'كابل أو <b>هوا</b> أو optical fiber، أو أي وسط ينقل إشارة فيها معلومات')]} />
          <${Grow} />
          <${Talk} who="disk">${X('I only print. Am I a node?', 'أنا طابعة، بطبع بس. أنا node؟')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('You <b>receive</b> data. So yes. And the air that your Wi-Fi uses is a link.', 'إنتي <b>بتستقبلي</b> data، يبقى أيوه. والهوا اللي الـ Wi-Fi ماشي فيه link كمان.')}</${Talk}>`, t('What a network is', 'يعني إيه network')),

        page(html`
          <${H2}>${t('Is it a good network? 3 criteria', 'شبكة كويسة؟ 3 معايير')}</${H2}>
          <${TB} cols="auto 1fr" rows=${A ? [['Performance', 'بتعتمد على عناصر الشبكة، وبتتقاس بالـ <b>delay</b> والـ <b>throughput</b>'], ['Reliability', 'معدل أعطال مكونات الشبكة، وبتتقاس بالـ <b>availability/robustness</b>'], ['Security', 'حماية الـ data من التلف أو الضياع بسبب <b>errors</b> أو <b>malicious users</b>']] : [['Performance', 'depends on the network elements; measured in terms of <b>delay</b> and <b>throughput</b>'], ['Reliability', 'the failure rate of network components; measured in terms of <b>availability/robustness</b>'], ['Security', 'data protection against corruption/loss of data due to <b>errors</b> and <b>malicious users</b>']]} />
          <${UL} items=${A ? ['الـ <b>delay</b> ‡: الـ data بتاخد وقت قد إيه لحد ما توصل.', 'الـ <b>throughput</b> ‡: كمية الـ data اللي بتعدّي في الثانية.'] : ['<b>Delay</b> ‡: how long the data takes to arrive.', '<b>Throughput</b> ‡: how much data gets through per second.']} />
          <${Grow} />
          <${Hand}>${t('Our picture: delay = how long one bus trip takes. Throughput = how many passengers arrive per hour.', 'تشبيه من عندنا: الـ delay هو مشوار الأتوبيس بياخد قد إيه، والـ throughput هو كام راكب بيوصل في الساعة.')}</${Hand}>`),

        page(html`
          <${Box} kind="pencil" title=${t('Which criterion?', 'أنهي معيار؟')}>${S('P = performance, R = reliability, S = security.', 'الحروف: P يعني performance، و R يعني reliability، و S يعني security.')}</${Box}>
          <${Sort} id="crit" bins=${[['P', 'Performance'], ['R', 'Reliability'], ['S', 'Security']]} items=${A ? [
            ['الملف بياخد وقت طويل لحد ما يوصل', 0], ['الشبكة بتقع ساعتين في الشهر عشان مكوناتها بتعطل', 1], ['حد قاصد الأذى غيّر الـ data وهي في الطريق', 2], ['كمية الـ data اللي بتعدّي في الثانية قليلة', 0], ['خطأ في الإرسال بوّظ جزء من الـ data', 2], ['الـ availability بتاعتها عالية', 1]
          ] : [
            ['A file takes a long time to arrive', 0], ['The network is down two hours a month because its parts fail', 1], ['A malicious user changes the data on the way', 2], ['Little data gets through per second', 0], ['An error corrupts part of the data', 2], ['Its availability is high', 1]
          ]} />
          <${Grow} />
          <${Hand} red=${true}>${t('errors belong to security too, not only hackers', 'الـ errors تبع الـ security كمان، مش الهاكر بس')}</${Hand}>`),
        page(html`
          <${H1}>${t('How are they joined?', 'متوصلين إزاي؟')}</${H1}>
          ${S('The lecture splits the <b>physical structure</b> into two things: the <b>type of connection</b> and the <b>physical topology</b>.', 'المحاضرة قسمت الـ <b>physical structure</b> لحاجتين: <b>نوع التوصيل</b>، والـ <b>physical topology</b>.')}
          <${Two} a=${['Point-to-point', t('<b>single</b> transmitter and receiver', 'مرسل <b>واحد</b> ومستقبل <b>واحد</b>')]} b=${['Multipoint', t('<b>multiple recipients</b> of a single transmission', 'إرسال واحد <b>وكذا مستقبل</b>')]} />
          ${S('<b>Physical topology</b>: the connection of devices, and the <b>type of transmission</b>:', 'الـ <b>physical topology</b>: الأجهزة متوصلة إزاي، ومعاها <b>نوع الإرسال</b>:')}
          <${TB} cols="auto 1fr" rows=${A ? [['Unicast', 'من واحد لواحد ‡'], ['Multicast', 'من واحد لمجموعة مختارة ‡'], ['Broadcast', 'من واحد لكل الأجهزة ‡']] : [['Unicast', 'one sender to one receiver ‡'], ['Multicast', 'one sender to a chosen group ‡'], ['Broadcast', 'one sender to all the devices ‡']]} />
          <${Grow} />
          <${Hand}>${t('Our picture: a private message, a study group, a loudspeaker.', 'تشبيه من عندنا: رسالة خاصة، وجروب مذاكرة، وميكروفون المدرج.')}</${Hand}>`, t('Connection and transmission', 'التوصيل والإرسال')),

        page(fig('ic-cast', 'Who receives it?', 'مين اللي بيستقبل؟')),

        page(html`
          <${H1}>${t('Four shapes. Learn them cold.', '4 أشكال. احفظهم صم.')}</${H1}>
          ${S('<b>Four categories of topology: mesh, star, bus, ring.</b> A mix of them is a hybrid.', 'أنواع الـ topology <b>أربعة: mesh و star و bus و ring</b>. ولو خلطت بينهم يبقى hybrid.')}
          <${H2}>Mesh</${H2}>
          <${Def}>${X('<b>Every</b> device has a link to <b>every other</b> device.', '<b>كل</b> جهاز ليه link مع <b>كل</b> جهاز تاني.')}</${Def}>
          <${Two} a=${[t('Good', 'الميزة'), t('It is <b>robust</b>: if one link fails, the data can go another way ‡.', 'إنها <b>robust</b>: لو link وقع، الـ data تروح من طريق تاني ‡.')]} b=${[t('Bad', 'العيب'), t('A <b>great amount of cabling</b> and a number of <b>I/O ports</b>.', '<b>كابلات كتير جدًا</b>، وعدد كبير من الـ <b>I/O ports</b>.')]} />
          <${Grow} />
          <${Def}>${X('<b>n devices</b> ‡: n(n − 1)/2 links, and n − 1 ports in each device.', 'لو عندك <b>n جهاز</b> ‡:<span class="ltr">links = n(n − 1)/2</span><span class="ltr">ports in each device = n − 1</span>')}</${Def}>
          <${Hand} arrow="up">${t('why divide by 2? turn the page', 'بنقسم على 2 ليه؟ اقلب الصفحة')}</${Hand}>`, t('Mesh', 'الـ mesh')),

        page(fig('ic-mesh-count', 'Count the cables', 'عدّ الكابلات')),

        page(html`
          <${Box} kind="pencil" title=${t('Your turn', 'دورك')}>${S('A fully connected mesh has <b>7 devices</b>. How many links? How many ports in each device? And what does a star of 7 need instead? ‡', 'شبكة mesh كاملة فيها <b>7 أجهزة</b>. محتاجة كام link؟ وكل جهاز كام port؟ ولو star فيها 7 محطات؟ ‡')}
            <${Reveal} id="r-7"><${TB} ltr=${true} head=${true} cols="1fr 1.3fr 1fr" rows=${[['7 devices', 'Mesh', 'Star'], ['Links', '7 × 6 / 2 = <b>21</b>', '<b>7</b>'], ['Ports each', '7 − 1 = <b>6</b>', '<b>1</b>']]} /></${Reveal}></${Box}>
          <${Box} kind="pencil" title=${t('One more', 'كمان واحدة')}>${S('With <b>8</b> devices, how many more links does the mesh need than the star? ‡', 'مع <b>8</b> أجهزة، الـ mesh محتاجة كام link زيادة عن الـ star؟ ‡')}
            <${Reveal} id="r-8">${S('Mesh 8 × 7 / 2 = 28. Star 8. The difference is 28 − 8 = <b>20</b>.', 'الفرق 20:<span class="ltr">mesh: 8 × 7 / 2 = 28</span><span class="ltr">star: 8</span><span class="ltr">28 − 8 = <b>20</b></span>')}</${Reveal}></${Box}>`),

        page(html`
          <${H1}>Star</${H1}>
          <${Def}>${X('Every station has <b>its own link</b> to a central <b>hub</b>.', 'كل محطة ليها <b>link لوحدها</b> رايح لـ <b>hub</b> في النص.')}</${Def}>
          <${Two} a=${[t('Good', 'الميزة'), t('If one link fails, <b>only that link</b> is affected.', 'لو link واحد وقع، <b>هو بس</b> اللي بيتأثر.')]} b=${[t('Bad', 'العيب'), t('Everything depends on one point: if the hub goes down, <b>the whole system is dead</b>.', 'كله على نقطة واحدة: لو الـ hub وقع، <b>النظام كله مات</b>.')]} />
          <${Grow} />
          <${Box} kind="exam">${mq('e-star', /central hub\?/)}</${Box}>`, t('Star', 'الـ star')),

        page(html`
          <${Box} kind="exam">${mq('e-startf', /Star networks mean/)}</${Box}>
          <${Box} kind="exam" title=${PT}>${pq('p-12', /star of 12 computers/)}</${Box}>`),

        page(html`
          <${H1}>Bus</${H1}>
          <svg className="hf-ics6-svg hf-in" viewBox="0 0 330 104" role="img" aria-label="Three stations on one main cable, each with a drop line and a tap; a cable end at both sides"><path className="lk" d="M16 78H314" /><path className="l" d="M16 68V88M314 68V88M70 34V72M165 34V72M260 34V72" />${[70, 165, 260].map(x => html`<g key=${x}><rect className="b" x=${x - 34} y="6" width="68" height="28" rx="5" /><text x=${x} y="25" textAnchor="middle">Station</text><rect className="bk" x=${x - 7} y="72" width="14" height="12" rx="2" /></g>`)}<text className="g" x="78" y="57">Drop line</text><text className="g" x="165" y="101" textAnchor="middle">Tap</text><text className="g" x="4" y="101">Cable end</text><text className="g" x="326" y="101" textAnchor="end">Cable end</text></svg>
          <${Def}>${X('All stations share <b>one main cable</b>. Each is joined to it by a <b>drop line</b> and a <b>tap</b>; the cable has a <b>cable end</b> on each side.', 'كل المحطات على <b>كابل رئيسي واحد</b>. كل محطة ليها <b>drop line</b> و <b>tap</b>، وفي كل ناحية من الكابل <b>cable end</b>.')}</${Def}>
          <${Two} a=${[t('Good', 'الميزة'), t('<b>Ease of installation</b>', '<b>سهولة التركيب</b>')]} b=${[t('Bad', 'العيب'), t('A fault or break in the cable <b>stops all transmission</b>.', 'أي عطل أو قطع في الكابل <b>بيوقف الإرسال كله</b>.')]} />
          <${Grow} />
          <${Hand}>${t('Our picture: one washing line, and every shirt hangs on it.', 'تشبيه من عندنا: حبل غسيل واحد، وكل الهدوم متعلقة عليه.')}</${Hand}>`, t('Bus', 'الـ bus')),

        page(html`
          <${H1}>Ring</${H1}>
          <${Def}>${X('The stations form a <b>closed loop</b>. Each station is joined to the ring through a <b>repeater</b>.', 'المحطات عاملة <b>دايرة مقفولة</b>، وكل محطة داخلة على الدايرة عن طريق <b>repeater</b>.')}</${Def}>
          <${Two} a=${[t('Good', 'الميزة'), t('Relatively easy to <b>install and reconfigure</b>', 'سهلة نسبيًا في <b>التركيب والتعديل</b>')]} b=${[t('Bad', 'العيب'), t('<b>Unidirectional</b> traffic; a break <b>can disable the entire network</b>', 'الحركة <b>اتجاه واحد</b>، وأي قطع <b>ممكن يوقف الشبكة كلها</b>')]} />
          ${S('In many rings a small message, the <b>token</b>, goes round. Only the station holding it may send ‡.', 'في شبكات ring كتير فيه رسالة صغيرة اسمها <b>token</b> بتلف. اللي معاه الـ token هو بس اللي يبعت ‡.')}
          <${Grow} />
          <${Talk} who="proc">${X('I am the token. I never turn back.', 'أنا الـ token. عمري ما برجع لورا.')}</${Talk}>`, t('Ring', 'الـ ring')),

        page(html`
          <${Box} kind="exam">${mq('e-bus', /central cable/)}</${Box}>
          <${Box} kind="exam">${mq('e-tok', /token circulates/)}</${Box}>`),

        page(fig('ic-cut', 'Break all four', 'خرّب الأربعة بنفسك')),
        page(html`
          <${H2}>${t('All four on one page', 'الأربعة في صفحة واحدة')}</${H2}>
          <${TB} head=${true} cols="auto 1fr 1.15fr" rows=${A ? [['', 'الميزة', 'العيب'], ['Mesh', 'قوية (robust)', 'كابلات كتير و I/O ports كتير'], ['Star', 'لو link وقع، هو بس اللي بيتأثر', 'لو الـ hub وقع، النظام كله مات'], ['Bus', 'سهولة التركيب', 'قطع الكابل بيوقف الإرسال كله'], ['Ring', 'سهلة نسبيًا في التركيب والتعديل', 'اتجاه واحد، والقطع ممكن يوقف الشبكة كلها']] : [['', 'Advantage', 'Disadvantage'], ['Mesh', 'Robust', 'Great amount of cabling and many I/O ports'], ['Star', 'If one link fails, only that link is affected', 'If the hub goes down, the whole system is dead'], ['Bus', 'Ease of installation', 'A fault or break in the cable stops all transmission'], ['Ring', 'Relatively easy to install and reconfigure', 'Unidirectional traffic; a break can disable the entire network']]} />
          ${S('<b>Keywords in a question:</b>', '<b>الكلمة المفتاح في السؤال:</b>')}
          <${UL} items=${A ? ['كابل في النص <bdi dir="ltr">(central cable)</bdi> يبقى <b>bus</b>', 'جهاز أو hub في النص يبقى <b>star</b>', 'كل جهاز بكل جهاز يبقى <b>mesh</b>', 'دايرة مقفولة <bdi dir="ltr">(closed loop)</bdi> يبقى <b>ring</b>'] : ['central <b>cable</b>: bus', 'central <b>hub</b> or device: star', '<b>every other</b> device: mesh', '<b>closed loop</b>: ring']} />`, t('Four compared', 'مقارنة الأربعة')),

        page(html`
          <${H2}>${t('Name that topology (ours)', 'سمّي الـ topology (من عندنا)')}</${H2}>
          <${TopologyGame} />
          <${Grow} />
          <${Box} kind="watch">${S('"Central" alone proves nothing. Read the <b>next word</b>: cable or hub?', 'كلمة central لوحدها متكفيش. اقرا <b>الكلمة اللي بعدها</b>: كابل ولا hub؟')}</${Box}>`),

        page(html`
          <${Fireside} sub=${t("Tonight's talk: Bus and Star. Who breaks first?", 'كلام الليلة: الـ bus والـ star. مين هيقع الأول؟')} />
          <${Chat} names=${['Bus', 'Star']} lines=${A ? [
            [0, 'أنا <b>كابل واحد</b> وكله ماسك فيه. بتتركب بسرعة.'], [1, 'وأنا كل محطة عندي ليها <b>كابل لوحدها</b> للـ hub. آه، بستهلك كابلات أكتر ‡.'],
            [0, 'عندي لو الكابل اتقطع، الإرسال <b>كله</b> بيقف.'], [1, 'عندي لو link وقع، <b>هو بس</b> اللي بيتأثر.'],
            [0, 'ولو الـ <b>hub</b> بتاعك وقع؟'], [1, 'النظام كله بيموت. دي نقطة ضعفي.']
          ] : [
            [0, 'I am <b>one main cable</b>. Everyone taps into me. Easy to install.'], [1, 'Each of my stations has <b>its own cable</b> to the hub. Yes, usually more cable ‡.'],
            [0, 'If my cable breaks, <b>all</b> transmission stops.'], [1, 'If one of my links fails, <b>only that link</b> is affected.'],
            [0, 'And if your <b>hub</b> goes down?'], [1, 'The whole system is dead. That is my weak point.']
          ]} />
          <${Grow} />
          <${Hand}>${t('this chat is a written exam question', 'الدردشة دي سؤال مقالي في الامتحان')}</${Hand}>`),

        page(html`
          <${Box} kind="exam" title=${t('Written, Exam 2023/24', 'مقالي، امتحان 2023/24')}>
            <p className="hf-ics6-ans"><b>Compare between bus and star topologies.</b></p>
            <${Reveal} id="x-bs"><${TB} ltr=${true} head=${true} cols="auto 1fr 1fr" rows=${[['', 'Bus', 'Star'], ['Connection', 'One main cable', 'A link from each station to a hub'], ['If a part breaks', 'A break in the cable stops all transmission', 'If one link fails, only that link is affected'], ['Weak point', 'The main cable', 'The hub: if it goes down, the whole system is dead'], ['Advantage', 'Easy to install', 'Keeps working when one link fails']]} /></${Reveal}></${Box}>
          <${Grow} />
          <${Hand}>${t('4 rows are enough', 'كفاية 4 صفوف')}</${Hand}>`),

        page(html`
          <${H2}>${t('Mix them: hybrid', 'اخلطهم: hybrid')}</${H2}>
          <svg className="hf-ics6-svg hf-in" viewBox="0 0 330 168" role="img" aria-label="A star network; a line goes from its hub down to a computer on a bus network"><path className="l" d="M96 52L30 22M96 52L96 14M96 52L162 22M96 52L30 82M96 52L162 82" /><path className="lk" d="M96 52V118" />${[[30, 22], [96, 14], [162, 22], [30, 82], [162, 82]].map(([x, y], i) => html`<rect key=${i} className="b" x=${x - 13} y=${y - 9} width="26" height="18" rx="3" />`)}<rect className="bk" x="72" y="40" width="48" height="24" rx="5" /><text x="96" y="57" textAnchor="middle">Hub</text>
            <path className="l" d="M70 152H314M70 144V160M314 144V160M96 132V152M146 132V152M196 132V152M246 132V152M292 132V152" />${[96, 146, 196, 246, 292].map(x => html`<rect key=${x} className="b" x=${x - 13} y="116" width="26" height="18" rx="3" />`)}<text className="k" x="190" y="48">star backbone</text><text className="k" x="190" y="100">bus network</text></svg>
          <${Def}>${X('<b>Hybrid</b>: two or more topologies joined together. Figure 1.9: a <b>star backbone network with a bus network</b>.', 'الـ <b>hybrid</b>: نوعين أو أكتر مع بعض. مثال المحاضرة: <b>star هي الأساس</b> (backbone)، ومعاها <b>شبكة bus</b>.')}</${Def}>
          <${Grow} />
          <${Talk} who="table">${X('Find the star. Find the bus. Where do they meet?', 'فين الـ star؟ وفين الـ bus؟ وبيتقابلوا فين؟')}</${Talk}>
          <${Reveal} id="r-hy">${S('At one computer of the bus: the line from the hub goes down to it.', 'عند كمبيوتر من بتوع الـ bus: الخط النازل من الـ hub واصل له.')}</${Reveal}>`, t('Hybrid', 'الـ hybrid')),

        page(html`
          <${H1}>${t('How far does it reach?', 'بتغطي قد إيه؟')}</${H1}>
          <${Def}>${X('<b>LAN</b>, Local Area Network: <b>short</b> distances; designed to provide <b>local interconnectivity</b>.', 'الـ <b>LAN</b> (اختصار Local Area Network): مسافات <b>قصيرة</b>، بتوصل الأجهزة اللي في <b>نفس المكان</b>.')}</${Def}>
          <${Def}>${X('<b>WAN</b>, Wide Area Network: <b>long</b> distances; connectivity over <b>large areas</b>.', 'الـ <b>WAN</b> (اختصار Wide Area Network): مسافات <b>طويلة</b>، بتوصل <b>مناطق كبيرة</b>.')}</${Def}>
          <${Def}>${X('<b>MAN</b>, Metropolitan Area Network: connectivity over areas such as <b>a city, a campus</b>.', 'الـ <b>MAN</b> (اختصار Metropolitan Area Network): مساحة زي <b>مدينة أو campus</b>.')}</${Def}>
          ${S('Figure 1.10, an <b>isolated LAN</b>: 12 computers connected to a <b>hub in a closet</b>. Isolated = not joined to any other network ‡. Each computer has its own cable to the hub.', 'مثال المحاضرة على <b>LAN معزولة</b>: 12 كمبيوتر متوصلين بـ <b>hub في دولاب</b>، ومش متوصلين بأي شبكة تانية ‡. وكل كمبيوتر ليه كابل لوحده للـ hub.')}
          <${Grow} />
          <${Box} kind="brain">${S('Size: LAN. And its shape?', 'مساحتها LAN. طب وشكلها؟')}<${Reveal} id="r-shape">${S('A <b>star</b>. Size and shape are two different questions.', 'شكلها <b>star</b>. المساحة سؤال، والشكل سؤال تاني.')}</${Reveal}></${Box}>`, t('LAN, MAN, WAN', 'الـ LAN والـ MAN والـ WAN')),

        page(html`
          <${H2}>${t('Two kinds of WAN', 'الـ WAN نوعين')}</${H2}>
          <svg className="hf-ics6-svg hf-in" viewBox="0 0 330 190" role="img" aria-label="Switched WAN: end systems A, B and C around a group of switches. Point-to-point WAN: computer, modem, line, modem, ISP"><ellipse className="b" cx="165" cy="72" rx="104" ry="42" /><path className="l" d="M36 72H78M252 72H294M130 24V50" /><path className="lk" d="M80 72L130 52H200L250 72L200 92H130Z" />${[[80, 72], [130, 52], [200, 52], [250, 72], [200, 92], [130, 92]].map(([x, y], i) => html`<rect key=${i} className="bk" x=${x - 8} y=${y - 7} width="16" height="14" rx="3" />`)}${[[22, 72, 'A'], [308, 72, 'B'], [130, 14, 'C']].map(([x, y, l]) => html`<g key=${l}><rect className="b" x=${x - 14} y=${y - 12} width="28" height="24" rx="4" /><text x=${x} y=${y + 5} textAnchor="middle">${l}</text></g>`)}<text className="k" x="165" y="77" textAnchor="middle">Switched WAN</text>
            <path className="l" d="M80 160H90M240 160H262" /><path className="lk" d="M146 160H184" strokeDasharray="4 5" /><rect className="b" x="2" y="146" width="78" height="28" rx="5" /><text x="41" y="165" textAnchor="middle">Computer</text><rect className="bk" x="90" y="146" width="56" height="28" rx="5" /><text x="118" y="165" textAnchor="middle">Modem</text><rect className="bk" x="184" y="146" width="56" height="28" rx="5" /><text x="212" y="165" textAnchor="middle">Modem</text><rect className="b" x="262" y="146" width="60" height="28" rx="5" /><text x="292" y="165" textAnchor="middle">ISP</text><text className="k" x="165" y="138" textAnchor="middle">Point-to-point WAN</text></svg>
          <${UL} items=${A ? ['الـ <b>switched WAN</b>: الأجهزة A و B و C متوصلة عن طريق مجموعة <b>switches</b> في النص.', 'الـ <b>point-to-point WAN</b>: خط واحد بين طرفين، زي كمبيوتر والـ <b>ISP</b>، وعند كل طرف <b>modem</b>.'] : ['<b>Switched WAN</b>: the end systems A, B and C are connected through a group of <b>switches</b> in the middle.', '<b>Point-to-point WAN</b>: one line joins two sides, for example a computer to the <b>ISP</b>, with a <b>modem</b> at each end.']} />
          <${Grow} />
          <${Hand} arrow="right">${t('now put WANs and LANs together', 'ودلوقتي نجمع الـ WANs والـ LANs مع بعض')}</${Hand}>`),

        page(fig('ic-hetero', 'Count the networks', 'عدّ الشبكات')),

        page(html`
          <${Box} kind="exam">${mq('e-wan', /WAN stands for/)}</${Box}>
          <${Box} kind="exam">${mq('e-lan', /Internet is an example of a LAN/)}</${Box}>`),

        page(html`
          <${Box} kind="exam">${mq('e-which', /Which of the following is a network topology/)}</${Box}>
          <${Grow} />
          <${Hand} red=${true}>${t('W = Wide. Not Wireless!', 'حرف W يعني Wide، مش Wireless!')}</${Hand}>
          <${Box} kind="watch">${S('LAN, MAN and WAN are <b>sizes</b>. Mesh, star, bus and ring are <b>shapes</b>. The exam puts them in one list to see if you know the difference.', 'الـ LAN والـ MAN والـ WAN <b>مساحات</b>. والـ mesh والـ star والـ bus والـ ring <b>أشكال</b>. الامتحان بيحطهم في قايمة واحدة عشان يشوفك هتفرّق ولا لأ.')}</${Box}>`),
        page(html`
          <${H1}>${t('The table from class (1)', 'جدول المحاضرة (الجزء الأول)')}</${H1}>
          ${S('A written question in Exam 2024/25: <b>compare between PAN, LAN, WAN, and MAN</b>. Smallest first:', 'سؤال مقالي في امتحان <bdi dir="ltr">2024/25</bdi>: قارن بين الأربعة. ومترتبين هنا من الأصغر للأكبر.')}
          <${TB} ltr=${true} head=${true} cols="auto 1.5fr 1fr" rows=${[['', 'Definition', 'Coverage area'], ['PAN', '<b>Personal Area Network</b>: personal devices within a very small area', 'Very small (a few meters)'], ['LAN', 'Devices in a limited area, such as a home, office, or campus', 'Small (building or campus)'], ['MAN', 'Spans a city or metropolitan area', 'Medium (city or town)'], ['WAN', 'Large geographical areas, often interconnecting multiple LANs and MANs', 'Very large (country, continent, or global)']]} />
          <${Grow} />
          <${Box} kind="watch">${S('<b>Campus</b> appears twice: LAN in this table, MAN on the lecture slide. Follow the table.', 'كلمة <b>campus</b> جت مرتين: مع الـ LAN في الجدول، ومع الـ MAN في الـ slide. امشي على الجدول.')}</${Box}>`, t('PAN, LAN, MAN, WAN', 'جدول الأربع شبكات')),

        page(html`
          <${H2}>${t('The table from class (2)', 'جدول المحاضرة (الجزء التاني)')}</${H2}>
          <${TB} ltr=${true} head=${true} cols="auto 1.1fr 1.1fr" rows=${[['', 'Examples', 'Transmission media'], ['PAN', 'Bluetooth devices, smartwatches, personal hotspots', 'Wireless (Bluetooth, Infrared, Zigbee)'], ['LAN', 'Office network, school network', 'Wired (Ethernet) or wireless (Wi-Fi)'], ['MAN', 'Citywide Wi-Fi, ISP backbone for a city', 'Fiber optics, coaxial cable, or wireless'], ['WAN', 'Internet, multinational corporate networks', 'Fiber optics, satellite links, leased lines']]} />
          <${TB} ltr=${true} head=${true} cols="auto 1fr" rows=${[['', 'Speed'], ['PAN', 'Limited (1 Mbps - 10 Mbps)'], ['LAN', 'High speed (100 Mbps - 10 Gbps)'], ['MAN', 'Moderate speed (100 Mbps - 1 Gbps)'], ['WAN', 'Variable, depends on technologies used (1 Mbps to 100 Gbps)']]} />`),

        page(fig('ic-areas', 'One inside the other', 'واحدة جوه التانية')),

        page(html`
          <${Box} kind="pencil" title=${t('Without looking back', 'من غير ما ترجع')}>${S('Put each clue with its network.', 'وصّل كل معلومة بالشبكة بتاعتها.')}</${Box}>
          <${Sort} id="area" bins=${[['P', 'PAN'], ['L', 'LAN'], ['M', 'MAN'], ['W', 'WAN']]} items=${A ? [
            ['خطوط مؤجرة وأقمار صناعية', 3], ['ساعة ذكية وتليفون', 0], ['شبكة مدرسة', 1], ['الـ backbone بتاع ISP لمدينة', 2], ['السرعة محدودة', 0], ['السرعة متغيرة', 3], ['السرعة عالية', 1]
          ] : [
            ['Leased lines and satellite links', 3], ['A smartwatch and a phone', 0], ['A school network', 1], ['ISP backbone for a city', 2], ['Limited speed', 0], ['Variable speed', 3], ['High speed', 1]
          ]} />`),

        page(html`
          <${H1}>${t('The boxes between us', 'الصناديق اللي بينا')}</${H1}>
          ${S('The lecture <b>draws</b> some of these but never defines them. The finals of 2022/23 and 2025/26 ask ‡.', 'المحاضرة <b>راسمة</b> بعضهم من غير تعريف، وفاينال <bdi dir="ltr">2022/23</bdi> و <bdi dir="ltr">2025/26</bdi> سألوا عنهم ‡.')}
          <${TB} cols="auto 1fr" rows=${A ? [['<bdi dir="ltr">NIC</bdi>', 'كارت في الكمبيوتر بيوصله بالشبكة'], ['Hub', 'نص الـ star، بيكرر اللي وصله لكل الأجهزة'], ['Switch', 'بيبعت الـ data للجهاز المقصود بس'], ['Repeater', 'بيقوّي الإشارة الضعيفة ويعدّيها'], ['Bridge', 'بيوصل شبكات <b>متشابهة</b>'], ['Router', 'بيوصل شبكات مختلفة (زي LAN بـ WAN) وبيختار الطريق'], ['Gateway', 'بيوصل شبكات <b>مختلفة في الـ protocol</b> وبيترجم بينهم'], ['Modem', 'بيحوّل بين إشارات الكمبيوتر الـ digital وإشارات الخط']] : [['NIC', 'Network interface card: the adapter that connects a computer to a network'], ['Hub', 'Center of a star; repeats to all connected devices'], ['Switch', 'Sends the data only to the appropriate device'], ['Repeater', 'Regenerates a weak signal and passes it on'], ['Bridge', 'Connects <b>similar</b> networks'], ['Router', 'Connects different networks (a LAN to a WAN) and chooses the path'], ['Gateway', 'Connects <b>dissimilar</b> networks, converts between their protocols'], ['Modem', 'Converts between the digital signals of the computer and the signals of the line']]} />`, t('Connecting devices ‡', 'أجهزة التوصيل ‡')),

        page(fig('ic-hub-switch', 'Same star, different box', 'نفس الـ star، وصندوق مختلف')),

        page(html`
          <${Box} kind="exam">${mq('e-sw', /just the appropriate device/)}</${Box}>
          <${Box} kind="exam">${mq('e-nic', /connect computer to a network/)}</${Box}>`),

        page(html`
          <${Interview} title=${t('The Gateway, exposed', 'الـ Gateway على المكشوف')} sub=${t("This week's interview: two boxes that everyone mixes up ‡.", 'حوار الأسبوع: صندوقين كل الناس بتلخبطهم ‡.')} lines=${A ? [
            ['المذيع', 'إنت والـ bridge نفس الشغلانة؟'], ['الـ Gateway', 'لأ. الـ <b>bridge</b> بيوصل شبكات <b>متشابهة</b>، بتتكلم نفس الـ protocol.'],
            ['المذيع', 'وإنت؟'], ['الـ Gateway', 'أنا بوصل شبكات <b>مختلفة</b>، وبترجم بين الـ protocols بتاعتهم.'],
            ['المذيع', 'يعني إنت مترجم؟'], ['الـ Gateway', 'بالظبط. والـ bridge مجرد كوبري: لو الناحيتين بيتكلموا نفس اللغة، مش محتاجين مترجم.']
          ] : [
            ['Head First', 'You and the bridge do the same job, right?'], ['Gateway', 'No. The <b>bridge</b> joins <b>similar</b> networks: they already use the same protocol.'],
            ['Head First', 'And you?'], ['Gateway', 'I join <b>dissimilar</b> networks, and I convert between their protocols.'],
            ['Head First', 'So you are an interpreter?'], ['Gateway', 'Exactly. If both sides speak the same language, a bridge is enough.']
          ]} />
          <${Grow} />
          <${Hand}>${t('Our memory trick: a Bridge joins two Banks of the same river.', 'حيلة من عندنا: الكوبري بيوصل ضفتين لنفس النهر، يعني متشابهين.')}</${Hand}>`),

        page(html`
          <${Box} kind="exam">${mq('e-br', /Bridge is used to connect/)}</${Box}>
          <${Box} kind="exam">${mq('e-gw', /Gateway is a device/)}</${Box}>`),

        page(html`
          <${Box} kind="pencil" title=${t('Who does what? ‡', 'مين بيعمل إيه؟ ‡')}>${S('Tap a device, then its job.', 'اضغط على الجهاز، وبعدين على شغلته.')}</${Box}>
          <${Match} id="dev" left=${['Repeater', 'Router', 'Modem', 'Switch', 'NIC', 'Gateway']} right=${A ? ['بيبعت للجهاز المقصود بس', 'بيترجم بين protocols مختلفة', 'بيقوّي الإشارة الضعيفة', 'كارت بيوصل الكمبيوتر بالشبكة', 'بيختار الطريق بين الشبكات', 'بيحوّل الإشارة بين الكمبيوتر والخط'] : ['Sends only to the right device', 'Converts between different protocols', 'Regenerates a weak signal', 'The adapter inside the computer', 'Chooses the path between networks', 'Converts signals: computer and line']} answer=${[2, 4, 5, 0, 3, 1]} />`),

        page(html`
          <${H2}>${t('Who is in charge?', 'مين الكبير هنا؟')}</${H2}>
          ${S('Networks are classed by <b>architecture</b> into two kinds ‡:', 'حسب الـ <b>architecture</b> الشبكات نوعين ‡:')}
          <${Two} a=${['Client-server ‡', t('A central computer (the <b>server</b>) gives files and services. The <b>clients</b> ask for them.', 'كمبيوتر مركزي (الـ <b>server</b>) بيقدّم الملفات والخدمات، والـ <b>clients</b> بتطلب منه.')]} b=${['Peer-to-peer ‡', t('All the computers are <b>equal</b>. Each one can share with the others directly.', 'كل الأجهزة <b>متساوية</b>، وكل واحد يقدر يشارك التانيين مباشرة.')]} />
          ${S('<b>Four ways to class a network</b> ‡. Do not mix them:', '<b>أربع طرق تقسيم</b> ‡. متخلطش بينهم:')}
          <${TB} cols="auto 1fr" rows=${A ? [['بالمساحة', '<bdi dir="ltr">PAN, LAN, MAN, WAN</bdi>'], ['بالـ topology', '<bdi dir="ltr">mesh, star, bus, ring</bdi>'], ['بالـ architecture', '<bdi dir="ltr">client-server, peer-to-peer</bdi>'], ['بالوسط', '<bdi dir="ltr">wired, wireless</bdi>']] : [['by size', 'PAN, LAN, MAN, WAN'], ['by topology', 'mesh, star, bus, ring'], ['by architecture', 'client-server, peer-to-peer'], ['by medium', 'wired, wireless']]} />
          <${Grow} />
          <${Hand}>${t('Our picture: a restaurant kitchen, or friends sharing sandwiches.', 'تشبيه من عندنا: مطبخ مطعم، ولا أصحاب بيتقاسموا السندوتشات.')}</${Hand}>`, t('Architecture ‡', 'الـ architecture ‡')),

        page(html`
          <${Box} kind="exam">${mq('e-arch', /Client-server and peer to peer/)}</${Box}>
          <${Box} kind="exam" title=${PT}>${pq('p-peer', /In a peer-to-peer network/)}</${Box}>`),
        page(html`
          <${H1}>${t('The Internet', 'الـ Internet')}</${H1}>
          <${Def}>${X('The <b>Internet</b> is a <b>communication system</b> that has brought a <b>wealth of information to our fingertips</b> and <b>organized it for our use</b>.', 'الـ <b>Internet</b> هو <b>نظام اتصال</b> جاب لنا <b>كمية معلومات كبيرة تحت إيدينا</b>، و <b>نظّمها</b> عشان نستخدمها.')}</${Def}>
          ${S('It has revolutionized many aspects of our daily lives: the way we <b>do business</b> and the way we spend our <b>leisure time</b>.', 'وغيّر حاجات كتير في حياتنا اليومية: <b>طريقة الشغل</b>، وكمان <b>وقت الفراغ</b>.')}
          <${Def}>${X('<b>ISP</b> = Internet Service Provider: the company that gives people and organizations access to the Internet ‡.', 'الـ <b>ISP</b> اختصار Internet Service Provider: الشركة اللي بتوصّل الناس والمؤسسات بالإنترنت ‡.')}</${Def}>
          <${UL} items=${A ? ['الـ <b>national ISP</b> متوصل بكذا <b>regional ISP</b>.', 'كل regional متوصل بكذا <b>ISP</b> أصغر (محلي). والتوصيل بـ routers.', 'الـ national ISPs بيتقابلوا عند <b>NAP</b> (اختصار Network Access Point ‡)، وفيه منهم متوصلين مباشرة.'] : ['A <b>national ISP</b> is connected to several <b>regional ISPs</b>.', 'Each regional ISP is connected to several (local) <b>ISPs</b>. The connections go through routers.', 'National ISPs meet at a <b>NAP</b> (Network Access Point ‡); some are also connected directly.']} />
          <${Grow} />
          <${Hand}>${t('and by size it is a WAN', 'وبالمساحة هو WAN')}</${Hand}>`, t('The Internet and ISPs', 'الـ Internet والـ ISPs')),

        page(fig('ic-isp', 'Who connects whom?', 'مين متوصل بمين؟')),

        page(html`
          <${H1}>${t('Protocol = rule', 'الـ protocol يعني قاعدة')}</${H1}>
          <${Def}>${X('A <b>protocol</b> is synonymous with <b>rule</b>. It consists of a <b>set of rules that govern data communications</b>.', 'الـ <b>protocol</b> معناه <b>قاعدة</b>. وهو <b>مجموعة قواعد بتحكم الـ data communications</b>.')}</${Def}>
          ${S('It determines <b>what</b> is communicated, <b>how</b> it is communicated and <b>when</b> it is communicated.', 'بيحدد <b>إيه</b> اللي بيتبعت، و <b>إزاي</b>، و <b>إمتى</b>.')}
          <${Talk} who="dev">${X('Nǐ hǎo!', 'أهلًا بالصيني:<span class="ltr">Nǐ hǎo!</span>')}</${Talk}>
          <${Talk} who="cust" flip=${true}>${X('I heard you perfectly. I understood nothing.', 'سمعتك كويس جدًا. ومفهمتش ولا كلمة.')}</${Talk}>
          <${Grow} />
          ${S("That is the slide's cartoon. The message <b>arrived</b>, but without a <b>shared protocol</b> it means nothing.", 'دي رسمة الـ slide. الرسالة <b>وصلت</b>، بس من غير <b>protocol مشترك</b> ملهاش معنى.')}
          <${Hand}>${t('this is the agreement from the start of the chapter', 'هو ده الاتفاق اللي سألناك عليه في أول الفصل')}</${Hand}>`, t('Protocols', 'الـ protocols')),

        page(html`
          <${H2}>${t('Syntax, semantics, timing', 'العناصر التلاتة للـ protocol')}</${H2}>
          <${TB} cols="auto 1fr" rows=${A ? [['Syntax', '<b>شكل</b> الـ data وترتيبها: إزاي تقرا الـ bits، وكل field يبدأ وينتهي فين'], ['Semantics', '<b>معنى</b> الـ bits: أنهي field بيحدد أنهي action'], ['Timing', '<b>إمتى</b> الـ data تتبعت وإيه اللي يتبعت، و <b>سرعة</b> الإرسال أو الاستقبال']] : [['Syntax', 'the <b>structure or format</b> of the data; indicates how to read the bits (field delineation)'], ['Semantics', 'interprets the <b>meaning</b> of the bits; knows which fields define what action'], ['Timing', '<b>when</b> data should be sent and what, and the <b>speed</b> at which it should be sent or is being received']]} />
          ${S('A rule ‡: "the first 8 bits are the sender\'s address" (the bits below are ours).', 'قاعدة كمثال ‡: أول 8 bits هم عنوان المرسل (والـ bits اللي تحت من عندنا).')}
          <div className="hf-ics6-bits hf-in"><span>10110010<small>8 bits: address</small></span><span>01001101<small>data</small></span><span>...</span></div>
          <${UL} items=${A ? ['العنوان من فين لفين؟ ده <b>syntax</b>.', 'الـ bits دي معناها عنوان؟ ده <b>semantics</b>.', 'المرسل ميبعتش أسرع من اللي المستقبل يقدر يقراه؟ ده <b>timing</b>.'] : ['Where the address starts and ends: <b>syntax</b>.', 'That these bits mean an address: <b>semantics</b>.', 'Not sending faster than the receiver can read: <b>timing</b>.']} />`),

        page(html`
          <${Box} kind="pencil" title=${t('Which element?', 'أنهي عنصر؟')}>${S('Sy = syntax, Se = semantics, T = timing.', 'الحروف: Sy يعني syntax، و Se يعني semantics، و T يعني timing.')}</${Box}>
          <${Sort} id="prot" bins=${[['Sy', 'Syntax'], ['Se', 'Semantics'], ['T', 'Timing']]} items=${A ? [
            ['الـ field التاني طوله 16 bits', 0], ['متبعتش أسرع من 1 Mbps', 2], ['الرقم ده معناه: ابعت الرسالة تاني', 1], ['استنى لحد ما المستقبل يجهز', 2], ['العنوان بييجي قبل الـ data', 0], ['الـ bits دي عنوان المرسل', 1]
          ] : [
            ['The second field is 16 bits long', 0], ['Do not send faster than 1 Mbps', 2], ['This number means: send the message again', 1], ['Wait until the receiver is ready', 2], ['The address comes before the data', 0], ['These bits are the address of the sender', 1]
          ]} />
          <${Grow} />
          <${Hand}>${t('(the rules are ours)', '(القواعد دي من عندنا)')}</${Hand}>`),

        page(html`
          <${H2}>${t('Two ways to time it ‡', 'طريقتين للتوقيت ‡')}</${H2}>
          <${Two} a=${['Synchronous ‡', t('Data in <b>blocks</b>, <b>timed</b> so the receiver knows when they arrive.', 'الـ data في <b>blocks</b> <b>بتوقيت معروف</b>، فالمستقبل عارف هتوصل إمتى.')]} b=${['Asynchronous ‡', t('Each piece <b>when it is ready</b>, marked with <b>start and stop bits</b>.', 'كل حتة <b>لما تجهز</b>، ومعاها <b>start bit و stop bit</b>.')]} />
          <${Box} kind="exam">${mq('e-syn', /synchronous transmission/)}</${Box}>
          <${Grow} />
          <${Hand}>${t('Our picture: a bus with a timetable, or a taxi.', 'تشبيه من عندنا: قطر بمواعيد، ولا تاكسي.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Three cables', 'تلات كابلات')}</${H2}>
          <${Def}>${X('<b>Guided media</b> are those that provide a <b>conduit</b> from one device to another. They include <b>twisted-pair, coaxial, and fiber-optic</b> cable.', 'الـ <b>guided media</b> هي اللي بتوفّر <b>مسار مادي</b> (conduit) من جهاز لجهاز. وهي تلاتة: <b>twisted-pair و coaxial و fiber-optic</b>.')}</${Def}>
          <svg className="hf-ics6-svg hf-in" viewBox="0 0 330 156" role="img" aria-label="Twisted-pair: two copper wires around each other. Coaxial: a core, an insulator and a metal shield. Fiber-optic: a thin glass fiber with light in it"><path className="l" d="M10 24C24 6 38 6 52 24S80 42 94 24S122 6 136 24" /><path className="lk" d="M10 24C24 42 38 42 52 24S80 6 94 24S122 42 136 24" /><text x="150" y="29">Twisted-pair ‡</text>
            <circle className="b" cx="73" cy="78" r="26" strokeDasharray="3 2" /><circle className="b" cx="73" cy="78" r="18" /><circle cx="73" cy="78" r="6" fill="var(--hf-k)" /><text x="150" y="74">Coaxial ‡</text><text className="g" x="150" y="92">core, insulator, shield</text>
            <path className="l" d="M10 122H136M10 142H136" /><path d="M12 138L34 126L56 138L78 126L100 138L122 126" fill="none" stroke="var(--hf-red)" strokeWidth="2" /><text x="150" y="129">Fiber-optic ‡</text><text className="g" x="150" y="147">data as light</text></svg>
          <${UL} items=${A ? ['الـ <b>twisted-pair</b> ‡: أسلاك نحاس معزولة ملفوفة. تليفون البيت و LANs.', 'الـ <b>coaxial</b> ‡: قلب نحاس واحد. مشهور في cable TV.', 'الـ <b>fiber-optic</b> ‡: زجاج أو بلاستيك بينقل <b>ضوء</b>. للسرعات العالية.'] : ['<b>Twisted-pair</b> ‡: insulated copper wires. Home telephones and many LANs.', '<b>Coaxial</b> ‡: one copper core. Known from cable television.', '<b>Fiber-optic</b> ‡: thin glass or plastic fibers. High-speed communications.']} />`, t('Guided media', 'الـ guided media')),

        page(html`
          <${Box} kind="exam">${mq('e-tp', /telephone service/)}</${Box}>
          <${Box} kind="exam">${mq('e-fib', /Fiber-optic cable used/)}</${Box}>`),

        page(html`
          <${H2}>${t('Wired or wireless?', 'سلكي ولا لاسلكي؟')}</${H2}>
          <${Two} a=${['Wired', t('uses <b>guided media</b>: a cable', 'بتستخدم <b>guided media</b>، يعني كابل')]} b=${['Wireless ‡', t('sends <b>radio waves</b> through the air (Wi-Fi, Bluetooth): <b>unguided</b> media', 'بتبعت <b>radio waves</b> في الهوا (زي الـ Wi-Fi والـ Bluetooth): وسط <b>unguided</b>')]} />
          <${Box} kind="exam">${mq('e-wired', /Wired networks typically/)}</${Box}>
          <${Grow} />
          <${Box} kind="watch">${S('One changed word makes it False: <b>wired</b>.', 'كلمة واحدة متغيرة خلّتها غلط: كلمة <b>wired</b>.')}</${Box}>`),
        page(html`
          <${H1}>${t('HTTP: the language of the Web', 'الـ HTTP: لغة الـ Web')}</${H1}>
          <${Def}>${X('The protocol for the <b>transfer of various data formats between server and client</b>: plaintext, hypertext, images, video, sound. <b>Meta-information</b> is also transferred.', 'هو protocol <b>بينقل أشكال data مختلفة بين الـ server والـ client</b>: نص عادي، و hypertext، وصور، وفيديو، وصوت. وبينقل كمان <b>meta-information</b>.')}</${Def}>
          <${UL} items=${A ? ['بيشتغل بين الـ <b>web browser</b> والـ <b>web server</b>.', 'على <b>TCP port 80</b>، والنسخة الآمنة على <b>443</b>.', 'الـ meta-information معلومات عن الـ data، زي نوعها وحجمها ‡.'] : ['Used for communication between <b>web browsers and web servers</b>.', '<b>TCP port 80</b>, and <b>443</b> for the secure version.', 'Meta-information: information about the data, such as its type and size ‡.']} />
          <${Box} kind="watch">${S('The slide writes "Hypertext <b>Transport</b> Protocol". The official name is Hypertext <b>Transfer</b> Protocol ‡.', 'الـ slide كاتبها Transport، والاسم الرسمي فيه كلمة <b>Transfer</b> ‡:<span class="ltr">Hypertext <b>Transfer</b> Protocol</span>')}</${Box}>
          <${Grow} />
          <${Hand}>${t('browser asks, server answers', 'الـ browser يطلب، والـ server يرد')}</${Hand}>`, t('HTTP', 'الـ HTTP')),

        page(html`
          <${H2}>${t('Three names that look the same', '3 أسماء شبه بعض')}</${H2}>
          <${TB} cols="auto 1fr" rows=${A ? [['URL', 'اختصار Uniform Resource <b>Locator</b>. بيشاور على document على server معين، يعني بيقولك <b>المكان</b>'], ['URN', 'اختصار Uniform Resource <b>Name</b>. اسم فريد على مستوى العالم وثابت، و <b>مش مربوط بمكان</b>'], ['URI', 'اختصار Uniform Resource <b>Identifier</b>. <b>المجموعة</b> اللي فيها الـ URLs والـ URNs']] : [['URL', 'Uniform Resource <b>Locator</b>. Refers to an existing protocol and points to a document on a specific server: it gives the <b>location</b>'], ['URN', 'Uniform Resource <b>Name</b>. A globally unique, persistent identifier, <b>independent of location</b>'], ['URI', 'Uniform Resource <b>Identifier</b>. The <b>collection</b> of URLs and URNs']]} />
          ${S('The protocols on the slide: http, wais, ftp, mailto, gopher, news.', 'الـ protocols اللي في الـ slide:<span class="ltr">http:, wais:, ftp:, mailto:, gopher:, news:</span>')}
          ${S('Think of a book ‡: its <b>ISBN</b> names it wherever it is (URN). <b>"Library, shelf 4"</b> tells you where to find it (URL).', 'فكّر في كتاب ‡: رقم الـ <b>ISBN</b> اسمه في أي مكان (زي الـ URN). و <b>"المكتبة، الرف الرابع"</b> بيقولك تلاقيه فين (زي الـ URL).')}
          <${Grow} />
          <${Hand}>${t('L = Location, N = Name', 'حرف L للمكان، وحرف N للاسم')}</${Hand}>`, t('URL, URN, URI', 'الـ URL والـ URN والـ URI')),

        page(html`
          <${Dumb} qa=${A ? [
            ['هو كل URL يبقى URI؟', 'أيوه. الـ URI هو المجموعة، والـ URL جواها.'],
            ['طب كل URI يبقى URL؟', 'لأ. ممكن يبقى URN، والـ URN مبيقولش المكان.'],
            ['ليه الـ URN مفيهوش port؟', 'الـ port جزء من المكان، والـ URN اسم بس.']
          ] : [
            ['Is every URL a URI?', 'Yes. The URI is the collection, and the URLs are inside it.'],
            ['Is every URI a URL?', 'No. It can be a URN, and a URN does not give a location.'],
            ['Why does a URN have no port?', 'The port is part of an address. A URN is only a name.']
          ]} />
          <${Box} kind="exam" title=${PT}>${pq('p-uri', /Every URL is a URI/)}</${Box}>`),

        page(html`
          <${H2}>${t('A URL, piece by piece', 'الـ URL حتة حتة')}</${H2}>
          ${U('<b>resource_type</b>://<b>domain</b>:<b>port</b>/<b>filepathname</b>?<b>querystring</b>#<b>anchor</b>')}
          <${TB} cols="auto 1fr" rows=${A ? [['resource_type', 'اسم الـ protocol (الـ scheme)، وبيحدد شكل باقي الـ URL'], ['domain', 'الاسم المسجل أو الـ IP address. <b>مش بيفرق</b> فيه capital من small'], ['port', 'اختياري. في http غالبًا 80، وكتير على 8080'], ['filepathname', 'مسار الملف على الـ server. غالبًا <b>بيفرق</b> فيه capital من small'], ['querystring', 'بعد علامة <code>?</code> بيانات من forms للـ server، وبين القيم علامة <code>&amp;</code>'], ['anchor', 'بعد علامة <code>#</code> مكان معين جوه نفس الـ document']] : [['resource_type', 'the scheme name (protocol); defines the namespace, syntax and remaining part'], ['domain', 'registered domain name or IP address (case-<b>in</b>sensitive)'], ['port', 'optional, the scheme has a default. http: usually 80, many on 8080'], ['filepathname', 'path to the file on the server (usually case-<b>sensitive</b>)'], ['querystring', 'after <b>?</b>: data submitted to the server through forms; <b>&amp;</b> joins the values'], ['anchor', 'after <b>#</b>: a specific location inside that document']]} />`, t('Parts of a URL', 'أجزاء الـ URL')),

        page(html`
          ${S('The HTTP slide lists <b>five parts</b>: protocol, host name, port, directory path to the resource, resource name. So <b>filepathname</b> = directory path + resource name.', 'الـ slide بتاعة الـ HTTP كاتبة <b>5 أجزاء</b>: الـ protocol، والـ host name، والـ port، ومسار الفولدر، واسم الملف. يعني الـ <b>filepathname</b> هو المسار ومعاه اسم الملف.')}
          <${Box} kind="pencil" title=${t('Name the parts. The host is given', 'سمّي الأجزاء. الـ host عليّا')}>${U('http://<b>xxx.myplace.com</b>:8080/shop/list.php?item=5&amp;color=red#top')}</${Box}>
          <${Match} id="parts" left=${['http', '8080', '/shop', 'list.php', 'color=red', 'top']} right=${['resource name', 'anchor', 'protocol', 'port', 'a query value', 'directory path']} answer=${[2, 3, 5, 0, 4, 1]} />`),

        page(fig('ic-url', 'Now take apart your own', 'فكك أي URL من عندك')),

        page(html`
          <${H2}>${t("The lecture's own URLs", 'عناوين المحاضرة')}</${H2}>
          ${U('http://<b>www.google.com</b>')}
          ${S('Only a scheme and a domain. Port: the default, 80.', 'فيه scheme و domain بس. والـ port مش مكتوب، يبقى 80.')}
          ${U('http://www.google.com<b>/firefox</b>?<b>client=firefox-a</b>&amp;<b>rls=org.mozilla:en-US:official</b>')}
          ${S('Path /firefox and two query values, client and rls.', 'المسار <code>/firefox</code>، وقيمتين في الـ query هما <code>client</code> و <code>rls</code>.')}
          ${U('https://www.cs.ubbcluj.ro<b>/~forest/HtmlFolder/ac/index.html</b>')}
          ${S('A path only: no query, no anchor. Default ports: http 80, https 443, ftp 21 ‡.', 'مسار بس، من غير query ولا anchor. والـ default port: للـ http بـ 80، وللـ https بـ 443، وللـ ftp بـ 21 ‡.')}
          ${U('http://www.java.sun.com/index.html#<b>j2me</b>')}
          ${S('Page index.html, opened at the anchor j2me.', 'صفحة <code>index.html</code>، وبتفتح عند الـ anchor اللي اسمه <code>j2me</code>.')}`),

        page(html`
          <${H2}>${t('The last figure: a full URI', 'آخر رسمة: URI كامل')}</${H2}>
          ${U('<b>foo</b>://<b>username:password</b>@<b>example.com</b>:<b>8042</b><b>/over/there/index.dtb;type=animal</b>?<b>name=ferret</b>#<b>nose</b>')}
          <${TB} ltr=${true} cols="auto 1fr" rows=${[['scheme', 'foo (scheme = resource_type)'], ['userinfo', 'username:password'], ['hostname', 'example.com'], ['port', '8042'], ['path', '/over/there/index.dtb;type=animal'], ['query', 'name=ferret'], ['fragment', 'nose (fragment = anchor)']]} />
          <${UL} items=${A ? ['الـ <b>authority</b> هو الـ userinfo والـ hostname والـ port مع بعض.', 'جوه الـ path فيه filename وهو <code>index</code>، وامتداد وهو <code>dtb</code>، و parameter وهو <code>type=animal</code>.'] : ['<b>Authority</b> = userinfo + hostname + port.', 'In the path: filename index, extension dtb, parameter type=animal.']} />
          ${U('<b>urn</b>:<b>example:animal:ferret:nose</b>')}
          ${S('A URN: only a <b>scheme</b> and a <b>path</b>. No host, no port.', 'ده URN: فيه <b>scheme</b> و <b>path</b> بس. مفيش host ولا port.')}`),

        page(html`
          <${H1}>${t('Exam corner', 'ركن الامتحان')}</${H1}>
          <${Box} kind="exam" title=${t('Written, Exam 2021/22', 'مقالي، امتحان 2021/22')}>
            <p className="hf-ics6-ans"><b>Describe the types of the network topology.</b></p>
            <${Reveal} id="x-top"><${Ans} lines=${['<b>Mesh:</b> every device is linked to every other device. Robust, but needs a great amount of cabling and a number of I/O ports.', '<b>Star:</b> every station is linked to a central hub. If one link fails, only that link is affected; if the hub goes down, the whole system is dead.', '<b>Bus:</b> all stations share one main cable. Easy to install, but a fault or break in the cable stops all transmission.', '<b>Ring:</b> a closed loop through repeaters. Relatively easy to install and reconfigure, but traffic is unidirectional and a break can disable the entire network.', '<b>Hybrid:</b> two or more joined, such as a star backbone with a bus network.']} /></${Reveal}></${Box}>
          <${Grow} />
          <${Hand}>${t('draw a small sketch beside each one', 'ارسم رسمة صغيرة جنب كل واحدة')}</${Hand}>`, t('Exam corner', 'ركن الامتحان')),

        page(html`
          <${Box} kind="exam" title=${t('Written, Exam 2024/25', 'مقالي، امتحان 2024/25')}>
            <p className="hf-ics6-ans"><b>Compare between PAN, LAN, WAN, and MAN.</b></p>
            <${Reveal} id="x-pan"><${Ans} lines=${['<b>PAN</b> (Personal): a few meters; Bluetooth devices, smartwatches; wireless (Bluetooth, Infrared, Zigbee); limited, 1 to 10 Mbps.', '<b>LAN</b> (Local): building or campus; office or school network; Ethernet or Wi-Fi; high, 100 Mbps to 10 Gbps.', '<b>MAN</b> (Metropolitan): city or town; citywide Wi-Fi, ISP backbone for a city; fiber, coaxial, or wireless; moderate, 100 Mbps to 1 Gbps.', '<b>WAN</b> (Wide): country, continent, or global; the Internet; fiber, satellite links, leased lines; variable, 1 Mbps to 100 Gbps.']} /></${Reveal}></${Box}>
          <${Grow} />
          <${Talk} who="lens">${X('Not asked yet, but taught: network criteria, protocol elements, HTTP and URLs. Do not skip them.', 'حاجات لسه مجتش بس اتشرحت: معايير الشبكة، وعناصر الـ protocol، والـ HTTP والـ URLs. متفوّتهاش.')}</${Talk}>`),

        page(html`
          <${Bullets} items=${A ? [
            'المكونات خمسة: message و sender و receiver و medium و protocol.', 'الـ simplex اتجاه واحد، والـ half بالدور، والـ full مع بعض.', 'الـ mesh قوية وكابلاتها كتير. الـ star كله على الـ hub. الـ bus كابل واحد. الـ ring دايرة في اتجاه واحد.', 'بالمساحة من الأصغر: PAN وبعدها LAN وبعدها MAN وبعدها WAN. والـ Internet من نوع WAN.', 'الـ hub للكل، والـ switch للمقصود. الـ bridge للمتشابه، والـ gateway للمختلف ‡.', 'الـ client-server والـ peer-to-peer تقسيم بالـ architecture ‡.', 'الـ syntax شكل، والـ semantics معنى، والـ timing وقت وسرعة.', 'الـ URL مكان، والـ URN اسم، والـ URI بيجمعهم.'
          ] : [
            'Five components: message, sender, receiver, medium, protocol.', 'Simplex: one way. Half-duplex: in turns. Full-duplex: at the same time.', 'Mesh: robust, much cabling. Star: depends on the hub. Bus: one cable. Ring: a loop, one direction.', 'By size: PAN, LAN, MAN, WAN. The Internet is a WAN.', 'Hub to all, switch to one. Bridge: similar, gateway: dissimilar ‡.', 'Client-server and peer-to-peer: classes by architecture ‡.', 'Syntax = format, semantics = meaning, timing = when and how fast.', 'URL = location, URN = name, URI = both together.'
          ]} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('You are connected', 'إنت كده متوصل')}</${H1}>
            <${P}>${t('No break in the cable. Now test the link.', 'مفيش قطع في الكابل. جرّب الـ link بقى.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [6], t: Date.now() } }}>${t('Take the Lecture 6 quiz', 'حل كويز المحاضرة 6')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 6, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 6, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
