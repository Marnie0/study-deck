// Head First chapter for Computer Architecture Lecture 5 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Every fact comes from the lecture's notes (‡ = not written like this on the slides); analogies and scenes marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.arch = H.chapters.arch || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-arch5')) {
    const s = document.createElement('style'); s.id = 'hf-css-arch5';
    s.textContent = `
.hfb .hf-arch5-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-arch5-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); overflow-wrap:break-word; }
.hfb .hf-arch5-tb > span.h{ font:800 13px/1.25 var(--body); background:var(--hf-line); color:var(--paper); border-top:0; }
.hfb .hf-arch5-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-arch5-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-arch5-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-arch5-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); }
.hfb .hf-arch5-two > div.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 30%, transparent); }
.hfb .hf-arch5-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--ink); }
.hfb .hf-arch5-two p{ margin:0; font-size:13.5px; line-height:1.34; color:var(--ink); } .hf-ar .hf-arch5-two p{ line-height:1.55; }
.hfb .hf-arch5-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; counter-reset:acx; }
.hfb .hf-arch5-ol li{ position:relative; padding-left:27px; font-size:14px; line-height:1.36; color:var(--ink); counter-increment:acx; }
.hfb .hf-arch5-ol li::before{ content:counter(acx); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-arch5-ol[dir="rtl"] li{ padding-left:0; padding-right:27px; line-height:1.55; } .hf-ar .hf-arch5-ol[dir="rtl"] li::before{ left:auto; right:0; top:2px; }
.hfb .hf-arch5-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:6px; background:var(--paper); }
.hfb .hf-arch5-tabs{ display:flex; gap:4px; }
.hfb .hf-arch5-tabs button{ flex:1 1 0; min-width:0; font:800 13.5px/1 var(--body); min-height:32px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-arch5-tabs button.ok{ border-color:var(--ok); color:var(--ok); } .hfb .hf-arch5-tabs button.no{ border-color:var(--hf-red); color:var(--hf-red); }
.hfb .hf-arch5-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-arch5-scn{ margin:0; min-height:58px; font:600 14.5px/1.38 var(--body); color:var(--ink); padding:7px 10px; background:var(--hf-grey); border-left:4px solid var(--hf-k); }
.hf-ar .hf-arch5-scn{ border-left:0; border-right:4px solid var(--hf-k); font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-arch5-pick{ display:grid; gap:3px; }
.hfb .hf-arch5-pick button{ font:600 13.5px/1.2 var(--body); min-height:30px; padding:3px 10px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:left; }
.hfb .hf-arch5-pick button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); background:color-mix(in srgb, var(--ok) 12%, var(--paper)); }
.hfb .hf-arch5-pick button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-arch5-fb{ margin:0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:38px; } .hf-ar .hf-arch5-fb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-arch5-pre{ margin:0; font:600 13px/1.45 var(--mono); white-space:pre; color:var(--ink); background:var(--hf-grey); padding:7px 9px; border-radius:6px; overflow:hidden; text-align:left; direction:ltr; }
`;
    document.head.appendChild(s);
  }

  // a short game: read a scene, pick the right name; every answer explains itself
  function Game({ id, choices, scenes, ask }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id + ':k', 0), [pick, setPick] = H.K.useSlot(id, {});
    const s = scenes[k], p = pick[k], right = scenes.filter((x, j) => pick[j] === x.a).length;
    return html`<div className="hf-arch5-game hf-in">
      <div className="hf-arch5-tabs" dir="ltr" role="group" aria-label="Scenes">${scenes.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${pick[j] == null ? '' : pick[j] === x.a ? 'ok' : 'no'} onClick=${() => setK(j)} aria-label=${'Scene ' + (j + 1)}>${j + 1}</button>`)}</div>
      <p className="hf-arch5-scn">${H.K.T(ar ? s.ar : s.en)}</p>
      <div className="hf-arch5-pick" dir="ltr">${choices.map((f, j) => html`<button key=${j} className=${p == null ? '' : j === s.a ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p == null && setPick(Object.assign({}, pick, { [k]: j }))}>${f}</button>`)}</div>
      <p className="hf-arch5-fb">${H.K.T(p == null ? ask[ar ? 1 : 0] : ar ? (p === s.a ? 'صح! ' : 'مش ده. بص على الأخضر: ') + s.wa : (p === s.a ? 'Right: ' : 'Not that one. The green one: ') + s.w)}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setK((k + 1) % scenes.length)}>${ar ? 'اللي بعده' : 'Next one'}</button>
        <button className="hf-btn" onClick=${() => { const n = {}; scenes.forEach((x, j) => { n[j] = x.a; }); setPick(n); }}>${ar ? 'ورّيني الحل' : 'Show answers'}</button>
        ${Object.keys(pick).length > 0 && html`<span className="hf-score"><bdi dir="ltr">${right} / ${scenes.length}</bdi></span>`}</div></div>`;
  }

  // the page helpers: every text is a pair, English then Egyptian Arabic
  function tools(K, kit, N) {
    const { Box, Reveal, MCQ, T } = K, A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
    const lec = kit.course.lectures.find(l => l.n === N), arL = (window.AR && window.AR.arch && window.AR.arch.lectures && window.AR.arch.lectures[N]) || {}, arQ = arL.quiz || [];
    const strip = s => String(s).replace(/<[^>]+>/g, '');
    const ask = (id, re, src) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
    const small = (en, ar) => html`<${K.P} small=${true}>${X(en, ar)}</${K.P}>`;
    const box = (kind, en, ar, title) => html`<${Box} kind=${kind} title=${title}>${small(en, ar)}</${Box}>`;
    const OL = ({ items, ltr }) => html`<ol className="hf-arch5-ol hf-in" dir=${A && !ltr ? 'rtl' : 'ltr'}>${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
    return {
      A, t, X, small,
      pg: (sec, ...el) => ({ el: React.createElement(React.Fragment, null, ...el), sec }),
      h1: (en, ar) => html`<${K.H1}>${t(en, ar)}</${K.H1}>`, h2: (en, ar) => html`<${K.H2}>${t(en, ar)}</${K.H2}>`,
      p: (en, ar) => html`<${K.P}>${X(en, ar)}</${K.P}>`, def: (en, ar) => html`<${K.Def}>${X(en, ar)}</${K.Def}>`,
      hand: (en, ar, red) => html`<${K.Hand} red=${red}>${t(en, ar)}</${K.Hand}>`, grow: () => html`<${K.Grow} />`, gap: h => html`<${K.Gap} h=${h} />`,
      brain: (en, ar) => box('brain', en, ar), watch: (en, ar) => box('watch', en, ar), relax: (en, ar) => box('relax', en, ar), pencil: (title, en, ar) => box('pencil', en, ar, title),
      say: (who, en, ar, flip) => html`<${K.Talk} who=${who} flip=${!!flip}>${X(en, ar)}</${K.Talk}>`,
      ol: (en, ar) => html`<${OL} items=${A && ar ? ar : en} ltr=${!ar} />`, ul: (en, ar) => html`<${K.UL} items=${A ? ar : en} />`,
      tb: (cols, rows, o = {}) => html`<div className="hf-arch5-tb hf-in" dir=${o.ltr ? 'ltr' : null} style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${!o.nohead && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(Array.isArray(c) ? t(c[0], c[1]) : c)}</span>`))}</div>`,
      two: (a, b) => html`<div className="hf-arch5-two hf-in"><div className="k"><b className="t">${T(a[0])}</b><p>${X(a[1], a[2])}</p></div><div><b className="t">${T(b[0])}</b><p>${X(b[1], b[2])}</p></div></div>`,
      fig: (name, en, ar) => html`<${K.Fig} name=${name} head=${t(en, ar)} />`, pre: lines => html`<pre className="hf-arch5-pre hf-in" dir="ltr">${lines.join('\n')}</pre>`,
      mq: (id, re) => html`<${Box} kind="exam">${ask(id, re, true)}</${Box}>`, pq: (id, re) => html`<${Box} kind="exam" title=${t('Practice question', 'سؤال تدريب')}>${ask(id, re, false)}</${Box}>`,
      // a written exam question: papers, the question, then a model answer to compare with (English, as in the exam)
      wq: (id, src, q, ans, hintAr) => html`<${Box} kind="exam"><div className="hf-mcq"><p className="src" dir="ltr">${src}</p><p className="q" dir="ltr">${T(q)}</p></div>
        <${Reveal} id=${id} label=${t('I wrote mine. Show a model answer', 'كتبت إجابتي. ورّيني إجابة نموذجية')}><${OL} items=${ans} ltr=${true} />${A && hintAr ? html`<${K.Gap} h=${5} />` : null}${A && hintAr ? html`<${K.P} small=${true}>${T(hintAr)}</${K.P}>` : null}</${Reveal}></${Box}>`,
      check: (id, q, en, ar) => html`<div><p className="hf-p small" dir="ltr"><b>${q}</b></p><${Reveal} id=${id}>${small(en, ar)}</${Reveal}></div>`,
      D: s => '<bdi dir="ltr">' + s + '</bdi>'
    };
  }

  H.chapters.arch[5] = {
    title: 'Internal Memory', kicker: 'Chapter 5', run: 'internal memory',
    ar: { title: 'الذاكرة الداخلية', kicker: 'الفصل 5', run: 'الذاكرة الداخلية' },
    pages(K, kit) {
      const { A, t, X, small, pg, h1, h2, p, def, hand, grow, gap, brain, watch, relax, pencil, say, ol, ul, tb, two, fig, pre, mq, pq, wq, check, D } = tools(K, kit, 5);
      const { Gap, H1, Sort, Match, Dumb, Bullets, Fireside, Chat, Interview, Go, P, Reveal } = K;
      const rev = (id, en, ar) => html`<${Reveal} id=${id}>${small(en, ar)}</${Reveal}>`;
      return [
        pg(t('Before we start', 'قبل ما نبدأ'),
          h2('Where we stopped', 'وقفنا فين؟'),
          small('The CPU fetches instructions and data from memory, again and again. But what <b>is</b> this memory? This chapter opens the box.', 'الـ CPU بيجيب الـ instructions والبيانات من الذاكرة كل شوية. بس الذاكرة دي <b>إيه أصلًا</b>؟ الفصل ده بيفتح الصندوق.'),
          small('<b>The road:</b>', '<b>خريطة الفصل:</b>'),
          ol(['Eight characteristics of any memory', 'The memory hierarchy', 'RAM: the cell, dynamic, static', 'ROM and its family', 'Memory banks and memory errors', 'Faster DRAM: SDRAM and DDR'], ['تمن خصايص لأي ذاكرة', 'هرم الذاكرة', 'الـ RAM: الخلية والـ dynamic والـ static', 'الـ ROM وعيلته', 'الـ memory banks وأخطاء الذاكرة', 'الـ DRAM الأسرع: SDRAM و DDR']),
          brain('Your phone battery dies. The photos are still there tomorrow, but the unsent message you were typing may be gone. Why?', 'بطارية الموبايل فصلت. الصور بكرة موجودة، بس الرسالة اللي كنت بتكتبها ممكن تكون ضاعت. ليه؟'),
          grow(), hand('"Ours" = our example. ‡ = the slide differs or does not say it.', 'كلمة "من عندنا" يعني مثال بتاعنا، وعلامة ‡ يعني السلايد مختلف أو مقالش كده.')),

        pg(t('Internal memory', 'الذاكرة الداخلية'),
          html`<div className="hf-open hf-in"><div className="hf-chap"><span className="n">5</span><span className="t">${A ? html`الفصل الخامس<br/>الذاكرة الداخلية` : html`Chapter five<br/>Internal memory`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('The Bucket That Leaks', 'الجردل اللي بيسرّب')}</${H1}></div>`,
          say('mem', 'I remember everything! Just remind me what it was, many times a second.', 'أنا فاكرة كل حاجة! بس فكّروني بيها كل شوية.'),
          say('cpu', 'And while they remind you, I wait.', 'وطول ما هم بيفكّروكي أنا مستني.', true),
          p('That is <b>dynamic RAM</b>: cheap, small, and leaking. Its rival, <b>static RAM</b>, never leaks, but it costs more. Almost every exam asks you to compare them.', 'دي الـ <b>dynamic RAM</b>: رخيصة وصغيرة وبتسرب. ومنافستها الـ <b>static RAM</b> مبتسربش بس أغلى. والمقارنة بينهم بتيجي في معظم الامتحانات.'),
          grow(), hand('Two tables win this chapter: DRAM against SRAM, and the ROM family.', 'جدولين بيكسبوك الفصل ده: الـ DRAM ضد الـ SRAM، وعيلة الـ ROM.')),

        pg(t('Eight characteristics', 'التمن خصايص'),
          h1('Eight questions for any memory', 'تمن أسئلة لأي ذاكرة'),
          small('From a register to a tape, every memory is described by these eight, <b>in this order</b>:', 'من الـ register لحد الـ tape، أي ذاكرة بنوصفها بالتمانية دول <b>وبالترتيب ده</b>:'),
          tb('128px 1fr', [['1. Location', ['CPU, internal (main), external (secondary)', 'جوه الـ CPU أو internal أو external']], ['2. Capacity', ['word size, number of words', 'حجم الـ word وعدد الـ words']], ['3. Unit of transfer', ['word, block, addressable unit', 'الـ word والـ block والـ addressable unit']], ['4. Access method', ['sequential, direct, random, associative', 'أربع طرق: sequential و direct و random و associative']], ['5. Performance', ['access time, memory cycle time, transfer rate', 'تلات مقاييس: access time و cycle time و transfer rate']], ['6. Physical type', ['semiconductor, magnetic, optical', 'تلات أنواع: semiconductor و magnetic و optical']], ['7. Physical characteristics', ['volatile, non-volatile, non-erasable, power consumption', 'صفات زي volatile و non-volatile و non-erasable واستهلاك الكهربا']], ['8. Organization', ['physical arrangement of bits to form words', 'ترتيب الـ bits عشان تكوّن words']]], { nohead: true })),

        pg(null,
          h2('Three of them are quick', 'تلاتة منهم سريعين'),
          small('<b>1. Location</b>, three places:', 'رقم 1، <b>المكان</b> (location)، وهو واحد من تلاتة:'),
          ul(['the <b>CPU</b>: registers and L1 cache', '<b>internal memory</b>: main', '<b>external memory</b>: secondary'], ['جوه الـ <b>CPU</b>: الـ registers والـ L1 cache', 'الـ <b>internal memory</b>: الـ main memory', 'الـ <b>external memory</b>: التخزين الثانوي']),
          small('<b>6. Physical type</b>, three materials:', 'رقم 6، <b>النوع المادي</b> (physical type):'),
          tb('1fr 1fr', [['Semiconductor', 'RAM'], ['Magnetic', 'disk and tape'], ['Optical', 'CD and DVD']], { nohead: true, ltr: true }),
          small('<b>8. Organization:</b> the <b>physical arrangement of bits to form words</b>. Characters, integers and floating-point numbers use the bits of a word differently.', 'رقم 8، <b>التنظيم</b> (organization): <b>ترتيب الـ bits عشان تكوّن words</b>. الحروف والأعداد الصحيحة والـ floating point كل واحد بيستخدم الـ bits بشكل مختلف.')),
        pg(t('Capacity', 'السعة'),
          h1('How big is it?', 'حجمها قد إيه؟'),
          def('<b>Word size:</b> typically equal to the number of bits used to <b>represent a number</b> and to the <b>instruction length</b>.', 'الـ <b>word size</b>: غالبًا بيساوي عدد الـ bits اللي <b>بنكتب بيها الرقم</b>، وبيساوي كمان <b>طول الـ instruction</b>.'),
          def('<b>Number of words:</b> has to do with the number of <b>addressable units</b>. For addresses of length A bits, it is <b>2<sup>A</sup></b>.', 'عدد الـ <b>words</b>: مربوط بعدد <b>الأماكن اللي ليها عنوان</b>. لو طول العنوان A من الـ bits، يبقى العدد <b>2 أس A</b>.'),
          pre(['units = 2^A', '24 bits -> 2^24 = 16,777,216', '        = 16 M units', '1 byte each -> 16 MB']),
          small('<b>Backwards:</b> 64 K units = 2<sup>6</sup> × 2<sup>10</sup> = 2<sup>16</sup>, so the address needs <b>16 bits</b>.', '<b>بالعكس</b>: عندنا <bdi dir="ltr">64 K = 2<sup>6</sup> × 2<sup>10</sup> = 2<sup>16</sup></bdi>، يبقى العنوان محتاج <b>16 bit</b>.'),
          grow(), hand('Lecture 6 uses exactly this 16 MB memory. Keep it.', 'محاضرة 6 بتستخدم نفس الذاكرة دي بالظبط. افتكرها.')),

        pg(null, fig('ac-5-capacity', 'Add one bit and watch', 'زوّد bit واحدة واتفرج')),
        pg(t('Unit of transfer', 'وحدة النقل'),
          h1('How much moves at once?', 'بننقل قد إيه في المرة؟'),
          two(['Internal', 'Usually a <b>word</b>. Governed by the <b>data bus width</b>.', 'غالبًا <b>word</b>. وبيحكمها <b>عرض الـ data bus</b>.'], ['External', 'Usually a <b>block</b>, which is <b>much larger</b> than a word.', 'غالبًا <b>block</b>، وده <b>أكبر بكتير</b> من الـ word.']),
          def('<b>Addressable unit:</b> the <b>smallest location which can be uniquely addressed</b>. It is a <b>word</b> internally, and a <b>cluster or sector</b> on disks.', 'الـ <b>addressable unit</b>: <b>أصغر مكان له عنوان لوحده</b>. جوه الجهاز بتبقى <b>word</b>، وعلى الـ disk بتبقى <b>cluster أو sector</b>.'),
          say('disk', 'You came all this way for one word? Take the whole block.', 'جاي المشوار ده كله عشان word واحدة؟ خد الـ block كله.'),
          say('mem', 'I hand out words. My bus is only that wide.', 'أنا بدّي words. الـ bus بتاعي عرضه كده.', true)),
        pg(t('Access methods', 'طرق الوصول'),
          h1('Four ways to reach the data', 'أربع طرق توصل بيهم للبيانات'),
          tb('94px 1fr 56px', [[['Method', 'الطريقة'], ['How', 'إزاي'], ['e.g.', 'مثال']], ['Sequential', ['start at the beginning and <b>read through in order</b>', 'من الأول <b>وبالترتيب</b>'], 'tape'], ['Direct', ['individual <b>blocks</b> have a unique address; <b>jump to the vicinity, then sequential search</b>', 'كل <b>block</b> له عنوان: <b>ننط قريب، وبعدها ندور بالترتيب</b>'], 'disk'], ['Random', ['individual <b>addresses identify locations exactly</b>', '<b>العنوان بيحدد المكان بالظبط</b>'], 'RAM'], ['Associative', ['data is located by a <b>comparison with contents of a portion of the store</b>', '<b>مقارنة بجزء من المحتوى</b> المتخزن'], 'cache']]),
          small('<b>Two groups:</b> in sequential and direct access the time <b>depends on the location</b> of the data and the previous location. In random and associative access it is <b>independent</b> of location or previous access.', '<b>مجموعتين</b>: في الـ sequential والـ direct الوقت <b>بيعتمد على المكان</b> والمكان اللي قبله. وفي الـ random والـ associative الوقت <b>مش بيعتمد</b> على المكان.'),
          grow(), hand('Song 9 on a cassette: pass the first 8. In RAM: go straight to 9.', 'الأغنية التاسعة على الكاسيت: عدّي على 8 قبلها. في الـ RAM: روح لها على طول.')),

        pg(null, fig('ac-5-access', 'Go to location 11', 'روح للمكان 11')),

        pg(null, wq('w-acc', 'Lecture 5 review question 1', 'What are the differences among sequential access, direct access, and random access?', ['<b>Sequential:</b> start at the beginning and read through in order. Time depends on the location of the data and the previous location. Example: tape.', '<b>Direct:</b> individual blocks have a unique address; jump to the vicinity plus a sequential search. Time depends on location and previous location. Example: disk.', '<b>Random:</b> individual addresses identify locations exactly. Time is independent of location or previous access. Example: RAM.'], 'لكل طريقة اكتب تلات حاجات: بتوصل إزاي، والوقت بيعتمد على المكان ولا لأ، ومثال.')),

        pg(null,
          html`<${Dumb} qa=${A ? [['الـ direct ده sequential ولا random؟', 'في النص بينهم. بينط قريب من البيانات بعنوان الـ block، وبعدها بيدور بالترتيب جوه المنطقة دي.'], ['والـ associative بيدور بالعنوان؟', 'لأ. بيقارن اللي عايزه بجزء من المحتوى المتخزن. في الـ cache الجزء ده اسمه tags.']] : [['Is direct access sequential or random?', 'Between the two. It jumps near the data using the block address, then searches sequentially inside that area.'], ['Does associative access search by address?', 'No. It compares what it wants with a part of the stored contents. In a cache, that part is the tags.']]} />`,
          small('<b>Does the time depend on location?</b> Y = depends, N = independent.', '<b>الوقت بيعتمد على المكان؟</b> اختار Y لو بيعتمد، و N لو لأ.'),
          html`<${Sort} id="s-loc" bins=${[['Y', t('depends', 'بيعتمد')], ['N', t('independent', 'مش بيعتمد')]]} items=${[['Disk', 0], ['Cache', 1], ['Tape', 0], ['RAM', 1]].map(([s, b]) => [D(s), b])} />`),
        pg(t('Performance', 'الأداء'),
          h1('Three performance parameters', 'تلات مقاييس للأداء'),
          def('<b>Access time:</b> the time between <b>presenting the address</b> and <b>getting the valid data</b>.', 'الـ <b>access time</b>: الوقت من ساعة ما <b>نقدم العنوان</b> لحد ما <b>ناخد البيانات الصحيحة</b>.'),
          def('<b>Memory cycle time</b> (primarily for random-access memory): access time + the <b>additional time required before a second access can begin</b>.', 'الـ <b>memory cycle time</b> (أساسًا للـ random-access memory): الـ access time ومعاه <b>وقت زيادة قبل ما نقدر نبدأ وصول تاني</b>.'),
          small('The extra time is <b>refresh time</b>: the memory may need to "recover" (regenerate data).', 'الوقت الزيادة ده <b>refresh time</b>، عشان الذاكرة تسترجع نفسها وتجدد البيانات.'),
          def('<b>Transfer rate:</b> the rate at which data can be moved, generally measured in <b>bits/second</b>.', 'الـ <b>transfer rate</b>: سرعة نقل البيانات، وبنقيسه غالبًا <b>بالـ bits في الثانية</b>.'),
          pre(['cycle time = access + recovery', 'transfer rate = bits / seconds'])),

        pg(null, fig('ac-5-cycle', 'When can the second access start?', 'الوصول التاني يبدأ إمتى؟')),

        pg(null,
          pencil(t('Your turn', 'دورك'), 'Our numbers: each memory cycle moves 64 bits. Access time 30 ns, recovery time 20 ns. Find the cycle time, then the transfer rate.', 'أرقام من عندنا: كل cycle بينقل 64 bit. الـ access time يساوي 30 نانو ثانية، والـ recovery يساوي 20. احسب الـ cycle time وبعده الـ transfer rate.'),
          html`<${Reveal} id="r-cyc">${pre(['cycle = 30 + 20 = 50 ns', 'rate  = 64 / (50 × 10^-9)', '      = 1,280,000,000 bits/s', '      = 1.28 Gbit/s'])}</${Reveal}>`,
          watch('Do not divide by the access time alone. The next access must wait for the recovery too.', 'متقسمش على الـ access time لوحده. الوصول اللي بعده لازم يستنى الـ recovery كمان.'),
          small('<b>The notes\' example:</b> 60 ns + 40 ns = 100 ns. Ten accesses one after another start 100 ns apart, not 60. With 32 bits per cycle: 32 / (100 × 10<sup>−9</sup>) = 320,000,000 bits/second.', '<b>مثال الشرح</b>: لو <bdi dir="ltr">60 + 40 = 100 ns</bdi> يبقى كل وصول بيبدأ بعد اللي قبله بـ 100 مش 60. ومع 32 bit في الـ cycle:<span class="ltr">32 / (100 × 10<sup>−9</sup>) = 320,000,000 bits/s</span>')),
        pg(null, wq('w-perf', 'Lecture 5 review question 2', 'What are the Performance parameters?', ['<b>Access time:</b> the time between presenting the address and getting the valid data.', '<b>Memory cycle time</b> (primarily for random-access memory): access time + the additional time required before a second access can begin. Cycle time = access + recovery.', '<b>Transfer rate:</b> the rate at which data can be moved, generally measured in bits/second.'], 'تلات تعريفات، ومع التاني اكتب المعادلة.')),

        pg(t('Physical characteristics', 'الخصايص الفيزيائية'),
          h1('Does it survive a power cut?', 'بتعيش لو الكهربا قطعت؟'),
          tb('106px 1fr', [['Volatile', ['data <b>decays or is lost when power is lost</b>. Example: RAM', 'البيانات <b>بتضيع لما الكهربا تقطع</b>. مثال: الـ RAM']], ['Non-volatile', ['data <b>remains without deterioration until changed</b>; no electrical power needed. Example: ROM and its types', 'البيانات <b>بتفضل سليمة لحد ما حد يغيرها</b> ومش محتاجة كهربا. مثال: الـ ROM وأنواعه']], ['Non-erasable', ['data <b>cannot be altered with a normal memory access cycle</b>', '<b>مينفعش نغير البيانات</b> بـ memory cycle عادي']], ['Power consumption', ['the last point of the list', 'استهلاك الكهربا، آخر نقطة في القايمة']]], { nohead: true }),
          small('As a practical matter, <b>non-erasable memory must be non-volatile</b>.', 'وعمليًا الـ <b>non-erasable لازم تبقى non-volatile</b>.'),
          brain('Why must it? Think about the morning after a power cut.', 'ليه لازم؟ فكّر في تاني يوم بعد ما الكهربا قطعت.'),
          rev('r-ne', 'If the data were lost with the power, we could not write it again in the normal way.', 'لو البيانات ضاعت مع الكهربا مش هنعرف نكتبها تاني بالطريقة العادية.')),
        pg(t('Memory hierarchy', 'هرم الذاكرة'),
          h1('The hierarchy, top to bottom', 'الهرم من فوق لتحت'),
          tb('1.25fr 1fr', [[['Level', 'المستوى'], ['Part', 'الجزء']], ['Registers', ['in the CPU', 'جوه الـ CPU']], ['L1 cache', ['cache level', 'مستوى cache']], ['L2 cache', ['cache level', 'مستوى cache']], ['L3 cache', ['cache level', 'مستوى cache']], ['Main memory', ['internal, "RAM"', 'داخلية، وهي الـ RAM']], ['Disk cache', ['external', 'خارجية (external)']], ['Disk', ['external', 'خارجية (external)']], ['Optical', ['external', 'خارجية (external)']], ['Tape', ['external', 'خارجية (external)']]]),
          small('Three parts: <b>registers</b>; <b>internal or main memory</b> (may include one or more levels of cache); <b>external memory</b>, the <b>backing store</b>.', 'تلات أجزاء: الـ <b>registers</b>، والـ <b>internal أو main memory</b> وممكن يبقى معاها مستوى cache أو أكتر، والـ <b>external memory</b> واسمها <b>backing store</b>.'),
          grow(), hand('The end of the list: disk, optical, tape. In that order.', 'آخر القايمة بالترتيب: disk وبعده optical وبعده tape.')),

        pg(null,
          h2('The bottom line: three questions', 'الخلاصة: تلات أسئلة'),
          tb('1fr 1.2fr', [['How much?', ['<b>capacity</b>', 'السعة (<b>capacity</b>)']], ['How fast?', ['<b>time is money</b>', 'الوقت فلوس (<b>time is money</b>)']], ['How expensive?', ['<b>cost</b>', 'التكلفة (<b>cost</b>)']]], { nohead: true }),
          say('dev', 'I want it fast. Build all of it from static RAM!', 'أنا عايزه سريع. اعملوه كله static RAM!'),
          say('mgr', 'Possible. Very fast, too. Now look at the bill.', 'ممكن. وهيبقى سريع جدًا. بص بقى على الفاتورة.', true),
          p('A computer which uses <b>only static RAM</b> would be <b>very fast</b>, but it would <b>cost a very large amount</b>. That is why we use a <b>hierarchy</b>.', 'لو عملنا كمبيوتر <b>كله static RAM</b> هيبقى <b>سريع جدًا</b>، بس <b>هيكلف مبلغ ضخم</b>. عشان كده بنستخدم <b>هرم</b> من أنواع مختلفة.')),
        pg(t('RAM and the memory cell', 'الـ RAM والخلية'),
          h1('RAM in five facts', 'الـ RAM في خمس حقايق'),
          small('<b>RAM</b> = Random Access Memory. It is <b>semiconductor</b> memory.', 'الـ <b>RAM</b> يعني Random Access Memory، ونوعها <b>semiconductor</b>.'),
          ol(['<b>Random access</b>', '<b>Read/write</b>', '<b>Volatile</b>', '<b>Temporary</b> storage', '<b>Static or dynamic</b>'], ['الوصول <b>random</b>', 'بنقرا <b>ونكتب</b> فيها', 'هي <b>volatile</b>', 'تخزينها <b>مؤقت</b>', 'نوعين: <b>static و dynamic</b>']),
          mq('q-vol', /nature of RAM/)),

        pg(null,
          h2('One cell, one bit, three terminals', 'خلية واحدة، bit واحدة، تلات أطراف'),
          pre(['(a) Write      Control', '                  v', '              +------+', '   Select --> | Cell | <-- Data in', '              +------+', '', '(b) Read       Control', '                  v', '              +------+', '   Select --> | Cell | --> Sense', '              +------+']),
          tb('74px 1fr', [['Select', ['chooses the cell', 'بيختار الخلية']], ['Control', ['says whether it is a write or a read ‡', 'بيقول كتابة ولا قراية ‡']], ['Third one', ['the data: <b>Data in</b> goes into the cell; <b>Sense</b> comes out of it', 'طرف البيانات: في الكتابة <b>Data in</b> داخل، وفي القراية <b>Sense</b> خارج']]], { nohead: true }),
          grow(), hand('Only the third terminal changes its name.', 'الطرف التالت بس هو اللي اسمه بيتغير.')),

        pg(t('Dynamic RAM', 'الـ Dynamic RAM'),
          h1('Dynamic RAM: charge that leaks', 'الـ Dynamic RAM: شحنة بتسرب'),
          def('Bits are stored as <b>charge in capacitors</b>. The <b>charges leak</b>, so it needs <b>refresh circuits</b>.', 'الـ bits متخزنة <b>كشحنة في capacitors</b>. و<b>الشحنة بتسرب</b>، فمحتاجة <b>refresh circuits</b>.'),
          ul(['<b>Lower</b> power consumption', '<b>Simpler</b> construction, <b>smaller</b> per bit, <b>less expensive</b>', '<b>Slower</b>. Used for <b>main memory</b>', 'During refreshing the data <b>cannot be accessed</b>'], ['استهلاك الكهربا <b>أقل</b>', 'تركيبها <b>أبسط</b>، و<b>أصغر</b> لكل bit، و<b>أرخص</b>', '<b>أبطأ</b>، وبنستخدمها في الـ <b>main memory</b>', 'وقت الـ refresh <b>مينفعش نوصل للبيانات</b>']),
          small('<b>Essentially analogue:</b> the <b>level of charge determines the value</b>, and a <b>sense amplifier</b> decides.', 'هي في الأصل <b>analogue</b>: <b>مستوى الشحنة هو اللي بيحدد القيمة</b>، والـ <b>sense amplifier</b> هو اللي بيقرر.')),

        pg(null,
          h2('The cell: one transistor, one capacitor', 'الخلية: transistor واحد و capacitor واحد'),
          pre(['    address line', '------+------------', '      | (opens the gate)', '  +-[transistor]-+', '  |              |', 'bit line    storage capacitor', '  B              |', '               ground']),
          ul(['The <b>address line</b> controls the transistor.', 'The transistor joins the <b>bit line B</b> to the <b>storage capacitor</b>.', 'The other side of the capacitor goes to <b>ground</b>.'], ['الـ <b>address line</b> بيتحكم في الـ transistor.', 'الـ transistor بيوصل الـ <b>bit line B</b> بالـ <b>storage capacitor</b>.', 'الناحية التانية من الـ capacitor على الـ <b>ground</b>.']),
          def('The address line is <b>active when a bit is read or written</b>. The transistor switch is then <b>closed</b>, so current flows.', 'الـ address line <b>بيشتغل لما نقرا أو نكتب bit</b>. ساعتها مفتاح الـ transistor <b>بيقفل</b> والتيار بيعدي.')),

        pg(null,
          h2('Write in two steps, read in three', 'الكتابة خطوتين والقراية تلاتة'),
          small('<b>Write:</b>', '<b>الكتابة</b>:'),
          ol(['Put a <b>voltage on the bit line</b>: high for 1, low for 0.', 'Then <b>signal the address line</b>: this transfers the charge to the capacitor.'], ['نحط <b>جهد على الـ bit line</b>: عالي للـ 1 وواطي للـ 0.', 'بعدها <b>ندي إشارة للـ address line</b>، فالشحنة تتنقل للـ capacitor.']),
          small('<b>Read:</b>', '<b>القراية</b>:'),
          ol(['The <b>address line is selected</b> and the transistor turns on.', 'The charge is fed via the bit line to the <b>sense amplifier</b>, which <b>compares it with a reference value</b> to determine 0 or 1.', 'The capacitor charge <b>must be restored</b>.'], ['<b>نختار الـ address line</b> فالـ transistor يشتغل.', 'الشحنة تمشي على الـ bit line للـ <b>sense amplifier</b>، و<b>يقارنها بقيمة مرجعية</b> ويقول 0 ولا 1.', '<b>لازم نرجّع الشحنة</b> للـ capacitor.']),
          grow(), hand('Reading drains the bucket ‡. Fill it again!', 'القراية بتفضّي الجردل ‡. املاه تاني!')),

        pg(null, fig('ac-5-dram-cell', 'Write 1, write 0, read 1', 'اكتب 1، اكتب 0، اقرا 1')),
        pg(t('Static RAM', 'الـ Static RAM'),
          html`<${Interview} title=${t('Static RAM', 'الـ Static RAM')} sub=${t('The fast one speaks (our interview)', 'السريعة بتتكلم (المقابلة من عندنا)')} lines=${A ? [['إحنا', 'بتخزني الـ bit إزاي؟'], ['هي', '<b>زي مفتاح on أو off</b>. جوايا <b>flip-flops</b>، يعني أنا <b>digital</b>.'], ['إحنا', 'ومفيش تسريب؟'], ['هي', '<b>مفيش شحنة تسرب</b>. طول ما الكهربا موجودة <b>مش محتاجة refresh</b> ولا refresh circuits.'], ['إحنا', 'طب ليه مش في كل حتة؟'], ['هي', 'تركيبي <b>أعقد</b>، و<b>أكبر</b> لكل bit، و<b>أغلى</b>. بس أنا <b>أسرع</b>، فبشتغل في الـ <b>cache</b>.'], ['إحنا', 'ولو الكهربا قطعت؟'], ['هي', 'بنسى كل حاجة. أنا <b>volatile</b> زي الـ DRAM.']] : [['We', 'How do you store a bit?'], ['It', 'As an <b>on/off switch</b>. I use <b>flip-flops</b>, so I am <b>digital</b>.'], ['We', 'No leaks?'], ['It', '<b>No charges to leak</b>. While there is power, <b>no refreshing</b> and no refresh circuits.'], ['We', 'Then why are you not everywhere?'], ['It', 'My construction is <b>more complex</b>, I am <b>larger per bit</b> and <b>more expensive</b>. But I am <b>faster</b>, so I work in the <b>cache</b>.'], ['We', 'And when the power is lost?'], ['It', 'I forget everything. I am <b>volatile</b>, like DRAM.']]} />`),

        pg(null,
          h2('The table to know by heart', 'الجدول اللي لازم تحفظه'),
          tb('1fr 1fr', [['Dynamic RAM', 'Static RAM'], ['Bits stored as <b>charge in capacitors</b>', 'Bits stored as <b>on/off switches</b>'], ['Charges <b>leak</b>', '<b>No</b> charges to leak'], ['Needs <b>refreshing</b> even when powered', '<b>No refreshing</b> needed when powered'], ['<b>Simpler</b> construction', '<b>More complex</b> construction'], ['<b>Smaller</b> per bit', '<b>Larger</b> per bit'], ['<b>Less</b> expensive', '<b>More</b> expensive'], ['Needs <b>refresh circuits</b>', 'Does not need refresh circuits'], ['<b>Slower</b>', '<b>Faster</b>'], ['<b>Main memory</b>', '<b>Cache</b>'], ['Essentially <b>analogue</b>: level of charge determines value', '<b>Digital</b>: uses flip-flops']], { ltr: true }),
          grow(), hand('Ten differences. But both are volatile.', 'عشر فروق، والمشترك إنهم volatile.')),

        pg(null, fig('ac-5-leak', 'Both store a 1. Now wait.', 'الاتنين فيهم 1. استنى بقى.')),

        pg(null, wq('w-ds', 'Finals 2023/2024 (first term), 2024/2025 (first term), Summer 2024/2025', 'Differentiate between DRAM and SRAM. (5 Marks)', ['<b>Storage:</b> DRAM: charge in capacitors. SRAM: on/off switches (flip-flops).', '<b>Leak and refresh:</b> DRAM charges leak, so it needs refresh circuits. SRAM: no leak, no refresh.', '<b>Construction:</b> DRAM simpler and smaller per bit. SRAM more complex and larger.', '<b>Cost and speed:</b> DRAM less expensive, slower. SRAM more expensive, faster.', '<b>Use:</b> DRAM main memory. SRAM cache.', '<b>Nature:</b> DRAM essentially analogue. SRAM digital.', '<b>Common:</b> both are volatile.'], 'جه في <b>تلات امتحانات</b>. اعمله جدول.')),

        pg(null,
          html`<${Fireside} sub=${t('Tonight: Dynamic RAM and Static RAM', 'الليلة: الـ Dynamic RAM والـ Static RAM')} />`,
          html`<${Chat} names=${['Dynamic', 'Static']} lines=${A ? [[0, 'أنا أصغر وأكثف (more dense). في نفس المساحة بخزن أكتر.'], [1, 'وبتسربي. أنا مبسربش.'], [0, 'عشان كده عندي refresh circuits.'], [1, 'ووقت الـ refresh محدش يعرف يوصل لبياناتك.'], [0, 'بس أنا أرخص، وبعمل <b>الذاكرات الكبيرة</b>.'], [1, 'وأنا أسرع، والـ <b>cache</b> بتاعي.'], [0, 'والكهربا لو قطعت؟'], [1, 'ساعتها إحنا الاتنين زي بعض.']] : [[0, 'I am smaller and more dense. More bits in the same space.'], [1, 'And you leak. I do not.'], [0, 'That is why I have refresh circuits.'], [1, 'And during a refresh nobody can access your data.'], [0, 'But I am less expensive. I make the <b>larger memory units</b>.'], [1, 'I am faster. The <b>cache</b> is mine.'], [0, 'And when the power is lost?'], [1, 'Then we are equal.']]} />`),

        pg(null, pencil(t('Dynamic, static or both?', 'الـ dynamic ولا الـ static ولا الاتنين؟'), 'D = dynamic, S = static, B = both.', 'اختار D للـ dynamic و S للـ static و B للاتنين.'),
          html`<${Sort} id="s-ds" bins=${[['D', 'Dynamic'], ['S', 'Static'], ['B', t('Both', 'الاتنين')]]} items=${[[t('Uses flip-flops', 'فيها flip-flops'), 1], [t('Volatile', 'صفتها volatile'), 2], [t('More dense', 'أكثف'), 0], [t('Used for cache', 'بنعمل بيها الـ cache'), 1], [t('Needs a sense amplifier', 'محتاجة sense amplifier'), 0], [t('More expensive', 'أغلى'), 1], [t('Main memory', 'الـ main memory'), 0]]} />`),

        pg(null, mq('q-ref', /In Static RAM need/),
          hand('Dynamic keeps changing, so refresh it. Static stays.', 'كلمة dynamic يعني بتتغير فمحتاجة refresh. وكلمة static يعني ثابتة.')),

        pg(null, wq('w-ad', 'Lecture 5 review question 4', 'Explain why one type of RAM is considered to be analog and the other digital.', ['<b>DRAM is essentially analog:</b> a bit is stored as charge in a capacitor, which can hold any charge level in a range. The level determines the value, so a sense amplifier compares it with a reference value to decide 0 or 1.', '<b>SRAM is digital:</b> a bit is stored in a flip-flop, which has only two states, on or off. No reference value is needed.'], 'الـ capacitor ممكن يبقى فيه أي مستوى شحنة، والـ flip-flop ليه حالتين بس.')),
        pg(t('ROM and its types', 'الـ ROM وأنواعه'),
          h1('Memory that does not forget', 'الذاكرة اللي مبتنساش'),
          def('<b>Read Only Memory (ROM):</b> <b>permanent</b>, <b>nonvolatile</b> storage.', 'الـ <b>ROM</b> (Read Only Memory): تخزين <b>دايم</b> و <b>nonvolatile</b>.'),
          small('<b>Uses:</b>', '<b>استخداماته</b>:'),
          ol(['<b>Microprogramming</b>', '<b>Library subroutines</b> for frequently wanted functions', '<b>Systems programs (BIOS)</b>'], ['الـ <b>microprogramming</b>', 'الـ <b>library subroutines</b> للـ functions اللي بنحتاجها كتير', 'الـ <b>systems programs</b> زي الـ BIOS']),
          brain('The BIOS runs when you press the power button. Why can it not live in RAM only?', 'الـ BIOS بيشتغل أول ما تدوس زرار التشغيل. ليه مينفعش يبقى في الـ RAM بس؟'),
          rev('r-bios', 'RAM is volatile: at power-on it holds nothing of what was there before. ROM keeps its contents without power.', 'الـ RAM هي volatile، فأول ما الجهاز يفتح مفيهاش حاجة من اللي كان فيها. والـ ROM بيحتفظ بمحتواه من غير كهربا.')),

        pg(null,
          h2('Five members of the family', 'خمس أفراد في العيلة'),
          tb('78px 1fr', [['ROM', ['<b>written during manufacture</b>; very expensive for small runs', '<b>بيتكتب وقت التصنيع</b>، وغالي جدًا للكميات الصغيرة']], ['PROM', ['<b>programmable (once)</b>; needs <b>special equipment</b> to program', '<b>بيتبرمج مرة واحدة</b>، ومحتاج <b>جهاز خاص</b>']], ['EPROM', ['<b>erasable</b> programmable; erased by <b>UV</b> (ultraviolet radiation)', 'بيتبرمج <b>وبيتمسح</b> بالـ <b>UV</b>']], ['EEPROM', ['<b>electrically</b> erasable; takes <b>much longer to write than read</b>; can be written <b>at any time without erasing prior contents</b>; more expensive than EPROM', 'بيتمسح <b>بالكهربا</b>. <b>كتابته أبطأ بكتير من قرايته</b>. ونكتب فيه <b>في أي وقت من غير ما نمسح القديم</b>. وأغلى من الـ EPROM']], ['Flash', ['erased <b>electrically</b>, <b>block-level</b> ‡', 'بتتمسح <b>بالكهربا</b> و<b>block block</b> ‡']]], { nohead: true }),
          small('An EEPROM write changes <b>only the bytes you address</b>.', 'الكتابة في الـ EEPROM بتغير <b>الـ bytes اللي انت محددها بس</b>.')),

        pg(null,
          watch('‡ Two slides disagree about <b>flash</b>. The list says "erase whole memory electrically"; the table on the next slide says "electrically, <b>block-level</b>". The table is right: flash is erased <b>block by block</b>.', '‡ فيه سلايدين مختلفين في الـ <b>flash</b>. القايمة بتقول بتتمسح كلها، والجدول اللي بعدها بيقول <b>block-level</b>. الصح هو الجدول: المسح <b>block block</b>.'),
          html`<${Dumb} qa=${A ? [['إيه الفرق بين PROM و EPROM؟', 'الـ PROM بتكتبه بنفسك مرة واحدة. والـ EPROM ممكن تمسحه بالـ UV وتكتبه تاني.'], ['يعني إيه read-mostly؟', 'بنقرا منه أكتر بكتير ما بنكتب فيه ‡. دول الـ EPROM والـ EEPROM والـ flash.']] : [['PROM or EPROM: what is the difference?', 'You write a PROM yourself, but only once. An EPROM can be erased with UV light and programmed again.'], ['What does "read-mostly" mean?', 'Read far more often than it is written ‡. These are EPROM, EEPROM and flash.']]} />`,
          grow(), hand('Erase size: EEPROM byte < flash block < EPROM whole chip.', 'حجم المسح بيكبر: الـ EEPROM يمسح byte، والـ flash تمسح block، والـ EPROM يمسح الـ chip كلها.'), hand('The extra E in EEPROM = Electrically.', 'حرف الـ E الزيادة في EEPROM معناه Electrically.')),

        pg(t('Semiconductor memory types', 'أنواع الـ semiconductor memory'),
          h2('The big table', 'الجدول الكبير'),
          tb('68px 80px 1fr 88px', [['Type', 'Category', 'Erasure', 'Write'], ['RAM', 'Read-write', 'Electrically, <b>byte-level</b>', 'Electrically'], ['ROM', 'Read-only', '<b>Not possible</b>', '<b>Masks</b>'], ['PROM', 'Read-only', '<b>Not possible</b>', 'Electrically'], ['EPROM', 'Read-mostly', '<b>UV light, chip-level</b>', 'Electrically'], ['EEPROM', 'Read-mostly', 'Electrically, <b>byte-level</b>', 'Electrically'], ['Flash', 'Read-mostly', 'Electrically, <b>block-level</b>', 'Electrically']], { ltr: true }),
          small('<b>Volatility:</b> RAM is <b>volatile</b>. All the others are <b>nonvolatile</b>.', 'أما الـ <b>volatility</b>: الـ RAM بس <b>volatile</b>، وكل الباقي <b>nonvolatile</b>.'),
          small('<b>Odd ones out:</b> only RAM is volatile; only ROM is written by masks; only EPROM is erased by UV light.', '<b>المختلفين</b>: الـ RAM الوحيدة الـ volatile، والـ ROM الوحيد اللي بالـ masks، والـ EPROM الوحيد اللي بالـ UV.')),

        pg(null, fig('ac-5-erase', 'We only want to change byte 6', 'عايزين نغير الـ byte رقم 6 بس')),

        pg(null, wq('w-rom3', 'Final 2023/2024 (second term)', 'What are the differences among ROM, PROM, and EPROM?', ['<b>Common:</b> all are nonvolatile.', '<b>ROM:</b> written during manufacture (masks); very expensive for small runs; read-only, erasure not possible.', '<b>PROM:</b> programmable once, electrically, with special equipment; read-only, erasure not possible.', '<b>EPROM:</b> erasable programmable; erased by UV light, the whole chip, then written electrically again; read-mostly.'], 'لكل نوع: بيتكتب إزاي، وبيتمسح إزاي.')),

        pg(null, wq('w-rom4', 'Final 2023/2024 (first term)', 'What are the differences among ROM, PROM, EPROM, and flash memory? (5 Marks)', ['<b>ROM, PROM, EPROM:</b> as on the page before.', '<b>Flash memory:</b> erased electrically, at block level; written electrically; read-mostly; nonvolatile.'], 'نفس الإجابة اللي فاتت، وزوّد عليها الـ flash بكلام الجدول.'),
          wq('w-rom5', 'Lecture 5 review question 5', 'What are the differences among ROM, EPROM, EEPROM, and flash memory?', ['ROM, EPROM, flash: as above.', '<b>EEPROM:</b> erased electrically, byte-level; written at any time without erasing prior contents; much longer to write than read; more expensive than EPROM.'])),

        pg(null, h2('Who am I?', 'أنا مين؟'),
          html`<${Game} id="g-rom" ask=${['Our scenes. Pick the memory that fits.', 'المواقف من عندنا. اختار الذاكرة المناسبة.']} choices=${['ROM', 'PROM', 'EPROM', 'EEPROM', 'Flash memory']} scenes=${[
            { en: 'The factory writes me with masks. You can never change me.', ar: 'المصنع بيكتبني بالـ masks، ومحدش يعرف يغيرني.', a: 0, w: 'ROM is written during manufacture.', wa: 'الـ ROM بيتكتب وقت التصنيع.' },
            { en: 'Change one byte of me electrically. The rest stays as it is.', ar: 'غيّر byte واحد فيّ بالكهربا، والباقي زي ما هو.', a: 3, w: 'EEPROM works at byte level.', wa: 'الـ EEPROM شغال على مستوى الـ byte.' },
            { en: 'Put me under UV light and everything goes at once.', ar: 'حطني تحت ضوء UV وكل حاجة تتمسح مرة واحدة.', a: 2, w: 'EPROM is erased by UV, chip-level.', wa: 'الـ EPROM بيتمسح بالـ UV، الـ chip كلها.' },
            { en: 'You write me yourself with special equipment. Once.', ar: 'بتكتبني بنفسك بجهاز خاص. مرة واحدة.', a: 1, w: 'PROM is programmable once.', wa: 'الـ PROM بيتبرمج مرة واحدة.' },
            { en: 'I am erased electrically, block by block.', ar: 'بتمسح بالكهربا، block ورا block.', a: 4, w: 'Flash is erased at block level.', wa: 'الـ flash بتتمسح على مستوى الـ block.' }]} />`),
        pg(t('Memory banks', 'الـ memory banks'),
          h1('Many hands: memory banks', 'إيدين كتير: الـ memory banks'),
          small('Main memory is composed of a <b>collection of DRAM memory chips</b>.', 'الـ main memory <b>مجموعة من الـ DRAM chips</b>.'),
          def('<b>Memory bank:</b> a number of chips <b>grouped together</b>. Banks <b>independently</b> service read or write requests.', 'الـ <b>memory bank</b>: كام chip <b>متجمعين مع بعض</b>. وكل bank بيخدم طلبات القراية والكتابة <b>لوحده</b>.'),
          p('<b>K banks</b> can service <b>k requests simultaneously</b>, increasing memory read or write rates by a <b>factor of K</b>.', 'لو عندنا <b>K من الـ banks</b> هنخدم <b>نفس العدد من الطلبات في نفس الوقت</b>، والسرعة <b>تتضرب في K</b>.'),
          p('If <b>consecutive words</b> are stored in <b>different banks</b>, the transfer of a <b>block</b> of memory is speeded up.', 'لو الـ <b>words اللي ورا بعض</b> متخزنة في <b>banks مختلفة</b>، نقل الـ <b>block</b> كله بيبقى أسرع.'),
          brain('Our numbers: 4 banks, words 0 to 7, word n in bank n mod 4. How many rounds?', 'أرقام من عندنا: 4 banks والـ words من 0 لـ 7، وكل word في الـ bank رقم <bdi dir="ltr">n mod 4</bdi>. كام دورة؟'),
          rev('r-bk', '8 / 4 = <b>2 rounds</b> instead of 8: words 0, 1, 2, 3 together, then 4, 5, 6, 7.', '<b>دورتين</b> بدل 8. أول أربعة مع بعض، وبعدها التانيين.')),

        pg(null, fig('ac-5-banks', 'Eight words, more banks', 'تمن words و banks أكتر')),
        pg(t('Memory errors', 'أخطاء الذاكرة'),
          h1('When a bit flips', 'لما bit تتقلب'),
          small('<b>Bit flips</b> are a problem in <b>memory and data communications</b>.', 'الـ <b>bit flips</b> مشكلة في <b>الذاكرة وفي نقل البيانات</b>.'),
          tb('62px 1fr 1fr', [['', 'Hard failure', 'Soft error'], [['What', 'إيه'], ['<b>permanent physical defect</b>', '<b>عيب مادي دايم</b>'], ['<b>random, nondestructive</b> event', 'حدث <b>عشوائي ومش بيتلف</b>']], [['Effect', 'التأثير'], ['cells cannot reliably store data: <b>stuck at 0 or 1</b>, or switch erratically between them', 'الخلايا متنفعش تخزن: <b>لازقة على 0 أو 1</b>، أو بتتقلب بينهم عشوائي'], ['alters the contents of one or more cells <b>without damaging the memory</b>', 'بيغير محتوى خلية أو أكتر <b>من غير ما يتلف الذاكرة</b>']], [['Causes', 'الأسباب'], ['harsh environmental abuse, manufacturing defects (older slides add: <b>wear</b>)', 'ظروف بيئية قاسية وعيوب تصنيع (والسلايدات القديمة بتزود <b>wear</b> يعني التآكل)'], ['<b>power supply problems</b>', '<b>مشاكل الـ power supply</b>']]]),
          small('Both are undesirable. Most modern main memory systems include logic for both <b>detecting and correcting</b> errors.', 'الاتنين مش مرغوب فيهم. ومعظم الأنظمة الحديثة فيها logic <b>بيكتشف الأخطاء ويصلحها</b>.'),
          hand('Hard: the hardware is broken. Soft: only the data changed.', 'الـ hard: الهاردوير عطلان. والـ soft: البيانات بس اتغيرت.')),

        pg(null, fig('ac-5-errors', 'Write 1011 again', 'اكتب 1011 تاني')),
        pg(t('DRAM must improve', 'الـ DRAM لازم تتحسن'),
          h1('Everybody waits for DRAM', 'كله مستني الـ DRAM'),
          small('One of the most critical <b>system bottlenecks</b> with high-performance processors is the <b>interface to main internal memory</b>.', 'من أكبر <b>نقط الاختناق</b> مع الـ processors السريعة هي <b>الوصلة مع الـ main memory</b>.'),
          ul(['The <b>basic building block</b> of main memory remains the <b>DRAM chip</b>.', 'One help: insert one or more levels of high-speed <b>SRAM cache</b>. But SRAM is <b>much more costly</b> than DRAM.', 'Ordinary DRAM is <b>asynchronous</b>: the microprocessor <b>must wait</b> for the DRAM to complete its internal operations.', '<b>Faster DRAMs</b> are needed to keep up with the ever-increasing speed of microprocessors.'], ['<b>الوحدة الأساسية</b> في الـ main memory لسه هي الـ <b>DRAM chip</b>.', 'حل بيساعد: مستوى أو أكتر من <b>SRAM cache</b>. بس الـ SRAM <b>أغلى بكتير</b>.', 'الـ DRAM العادية <b>asynchronous</b>: الـ processor <b>لازم يستنى</b> لحد ما تخلص شغلها الداخلي.', 'محتاجين <b>DRAM أسرع</b> عشان تلاحق سرعة الـ processors.']),
          def('<b>Improvements:</b> Synchronous DRAM (<b>SDRAM</b>) and Double Data Rate SDRAM (<b>DDR-SDRAM</b>).', '<b>التحسينات</b>: الـ <b>SDRAM</b> (Synchronous DRAM) والـ <b>DDR-SDRAM</b> (Double Data Rate SDRAM).'),
          small('The older slides also name <b>Cache DRAM (CDRAM)</b>, with no details.', 'والسلايدات القديمة بتذكر كمان <b>Cache DRAM (CDRAM)</b> من غير تفاصيل.')),

        pg(t('SDRAM', 'الـ SDRAM'),
          h1('SDRAM: dance to the clock', 'الـ SDRAM: كله على دقة الـ clock'),
          def('Access is <b>synchronized with an external clock</b>. The DRAM <b>latches addresses, data and control information</b> from the processor under control of the <b>system clock</b>.', 'الوصول <b>متزامن مع clock خارجي</b>. الـ DRAM <b>بتمسك العناوين والبيانات وإشارات التحكم</b> من الـ processor على دقات الـ <b>system clock</b>.'),
          say('cpu', 'So I do not have to wait? I can do something else!', 'يعني مش لازم أستنى؟ أقدر أعمل حاجة تانية!'),
          ul(['<b>Burst mode:</b> eliminates the <b>address setup time</b> and the <b>row and column line pre-charge time after the first access</b>. SDRAM sets up a <b>stream of data</b> and fires it out in a block.', '<b>Multiple-bank</b> internal architecture: improves opportunities for <b>on-chip parallelism</b>.'], ['الـ <b>burst mode</b>: بيلغي <b>وقت تجهيز العنوان</b> و<b>وقت الـ pre-charge للـ row والـ column بعد أول وصول</b>. فبتجهز <b>سيل بيانات</b> وتطلعه block مرة واحدة.', 'جواها <b>أكتر من bank</b>، وده بيدي فرصة أكبر <b>للشغل على التوازي جوه الـ chip</b>.'])),

        pg(null,
          h2('Two more points from the older slides', 'نقطتين كمان من السلايدات القديمة'),
          def('<b>Mode register</b> (with its control logic): another key feature. It specifies the <b>burst length</b>: the number of separate units of data <b>synchronously fed onto the bus</b>.', 'الـ <b>mode register</b> (ومعاه الـ control logic): ميزة أساسية تانية. بيحدد الـ <b>burst length</b>، يعني كام وحدة بيانات <b>هتطلع على الـ bus ورا بعض</b>.'),
          p('It also lets the programmer adjust the <b>latency</b> between receipt of a read request and the beginning of data transfer.', 'وكمان بيخلي المبرمج يظبط الـ <b>latency</b> بين وصول طلب القراية وبداية نقل البيانات.'),
          p('SDRAM performs best when it is transferring <b>large blocks of data serially</b>.', 'أحسن أداء للـ SDRAM لما بتنقل <b>blocks كبيرة من البيانات ورا بعض</b>.'),
          brain('Why does burst mode love large blocks?', 'ليه الـ burst mode بيحب الـ blocks الكبيرة؟'),
          rev('r-burst', 'The setup is paid for once, at the first access. A longer stream shares that cost among more data.', 'وقت التجهيز بيتدفع مرة واحدة في أول وصول. وكل ما البيانات تزيد، الوقت ده بيتوزع عليها.')),

        pg(null, wq('w-sd', 'Lecture 5 review question 6', 'How does SDRAM differ from ordinary DRAM?', ['<b>Ordinary DRAM is asynchronous:</b> the processor must wait for the DRAM to complete its internal operations.', '<b>SDRAM is synchronized with an external clock:</b> it latches addresses, data and control information under control of the system clock, so the CPU can do something else.', '<b>Burst mode:</b> no address setup and no row and column pre-charge time after the first access.', '<b>Multiple-bank</b> internal architecture for on-chip parallelism.'], 'ابدأ بـ asynchronous ضد synchronized، وبعدها الـ burst والـ banks.')),

        pg(t('DDR', 'الـ DDR'),
          h1('DDR: use both edges', 'الـ DDR: استخدم الحافتين'),
          def('SDRAM can only send data <b>once per clock</b>. DDR-SDRAM sends data <b>twice per clock cycle</b>: on the <b>rising edge</b> and the <b>falling edge</b>. So it is <b>theoretically twice as fast</b>.', 'الـ SDRAM بتبعت بيانات <b>مرة في كل clock</b>. والـ DDR-SDRAM بتبعت <b>مرتين</b>: على الـ <b>rising edge</b> وعلى الـ <b>falling edge</b>. يعني <b>نظريًا ضعف السرعة</b>.'),
          tb('46px 107px 1fr 95px', [['', 'DRAM', 'SDRAM', 'DDR'], [['Clock', 'الـ clock'], 'asynchronous', 'external clock', 'synchronized'], [['CPU', 'الـ CPU'], ['must wait', 'لازم يستنى'], ['can do something else', 'بيعمل حاجة تانية'], ['can do something else', 'بيعمل حاجة تانية']], [['Data per clock', 'في كل clock'], ['not clocked', 'مفيش clock'], ['once', 'مرة'], ['twice', 'مرتين']]]),
          ul(['Widely used in <b>desktop computers and servers</b>.', 'SDRAM is sometimes called <b>SDR-SDRAM</b> (single data rate).', 'Two generations of improvement: <b>DDR2</b> and <b>DDR3</b>.'], ['منتشرة في <b>الأجهزة المكتبية والسيرفرات</b>.', 'الـ SDRAM ساعات اسمها <b>SDR-SDRAM</b> (single data rate).', 'جيلين تحسين: <b>DDR2</b> و <b>DDR3</b>.'])),

        pg(null, fig('ac-5-ddr', 'Same clock, twice the data', 'نفس الـ clock وضعف البيانات')),

        pg(null, wq('w-ddr', 'Lecture 5 review question 7', 'Describe the Double Data Rate (DDR) SDRAM.', ['SDRAM can only send data once per clock.', 'DDR-SDRAM sends data twice per clock cycle: on the rising edge and the falling edge.', 'Because of the double clocking it is theoretically twice as fast as SDRAM.', 'Widely used in desktop computers and servers. Generations: DDR2, DDR3.'], 'الفكرة كلها في الحافتين، وبعدها النتيجة والاستخدام.'),
          pencil(t('Our numbers', 'أرقام من عندنا'), 'Clock 100 MHz, 64 bits per transfer. SDRAM? DDR?', 'الـ clock يساوي <bdi dir="ltr">100 MHz</bdi> وكل نقلة 64 bit. احسب للـ SDRAM وللـ DDR.'),
          html`<${Reveal} id="r-ddr">${pre(['SDRAM 100M × 64     =  6400 Mbit/s', 'DDR   100M × 2 × 64 = 12800 Mbit/s'])}</${Reveal}>`),
        pg(t('Exam corner', 'ركن الامتحان'),
          h2('Quick answers', 'إجابات سريعة'),
          html`${[['y1', 'Erasure of EPROM, EEPROM, flash?', 'UV light, chip-level. Electrically, byte-level. Electrically, block-level.', 'الـ EPROM بالـ UV والـ chip كلها. والـ EEPROM بالكهربا byte byte. والـ flash بالكهربا block block.'], ['y2', 'Which RAM is used for cache, and why?', '<b>Static RAM</b>: it is faster.', 'الـ <b>static RAM</b> لأنها أسرع.'], ['y3', 'Cycle time in one line?', 'Access time + recovery time.', 'الـ access time ومعاه الـ recovery time.'], ['y4', 'What do K banks give?', 'k requests simultaneously: rate × K.', 'بيخدموا K طلب في نفس الوقت، فالسرعة تتضرب في K.'], ['y5', 'Is static RAM volatile?', '<b>Yes.</b> "Static" means no refresh, not "permanent".', '<b>أيوه</b>. كلمة static معناها من غير refresh، مش معناها دايمة.']].map(([id, q, e, a]) => html`<div key=${id}>${check(id, q, e, a)}</div>`)}`,
          small('‡ The DDR slide title prints "Double <b>Date</b> Rate". It is <b>Data</b>.', '‡ عنوان سلايد الـ DDR مكتوب فيه Date، والصح <b>Data</b>.')),
        pg(t('Bullet points', 'الخلاصة'), html`<${Bullets} items=${A ? ['تمن خصايص لأي ذاكرة، وعدد الأماكن بيساوي 2 أس A.', 'الـ sequential والـ direct وقتهم بيعتمد على المكان، والـ random والـ associative لأ.', 'الـ cycle time هو الـ access ومعاه الـ recovery.', 'الـ <b>DRAM</b>: شحنة في capacitor، و refresh، وأبطأ وأرخص، للـ main memory.', 'الـ <b>SRAM</b>: الـ flip-flops، من غير refresh، وأسرع وأغلى، للـ cache.', 'الاتنين <b>volatile</b>، والـ ROM وعيلته لأ.', 'المسح: الـ EEPROM يمسح byte، والـ flash تمسح block، والـ EPROM الـ chip كلها.', 'الـ hard failure عيب دايم، والـ soft error بيغير البيانات بس.', 'الـ SDRAM ماشية مع الـ clock، والـ DDR بتبعت مرتين في كل clock.'] : ['Eight characteristics; an address of A bits reaches 2<sup>A</sup> units.', 'Sequential and direct: time depends on location. Random and associative: it does not.', 'Cycle time = access time + recovery time.', '<b>DRAM:</b> charge in capacitors, refresh, slower, less expensive, main memory.', '<b>SRAM:</b> flip-flops, no refresh, faster, more expensive, cache.', 'Both are <b>volatile</b>. ROM and its family are not.', 'Erasure: EEPROM byte, flash block, EPROM whole chip.', 'Hard failure: permanent defect. Soft error: only the data changes.', 'SDRAM follows the clock. DDR sends twice per clock.']} />`),

        pg(null, html`<div className="hf-end">
            <${H1}>${t('Stored. Now refresh it.', 'اتخزنت. اعملها refresh بقى.')}</${H1}>
            <${P}>${t('What you read today leaks too. A quiz is the best refresh circuit.', 'اللي قريته النهارده بيسرب برضه. والكويز أحسن refresh.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [5], t: Date.now() } }}>${t('Take the Lecture 5 quiz', 'حل كويز المحاضرة 5')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 5, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 5, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}></div>`)
      ].map((x, i, all) => i === all.length - 1 ? Object.assign(x, { center: true }) : x);
    }
  };
})();
