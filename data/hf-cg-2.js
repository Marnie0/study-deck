// Head First chapter for Computer Graphics Lecture 2 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Every fact comes from the lecture's notes (‡ = not written like this on the slides); analogies and scenes marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.cg = H.chapters.cg || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';
  const big = v => String(v).replace(/\B(?=(\d{3})+$)/g, ',');

  if (!document.getElementById('hf-css-cg2')) {
    const s = document.createElement('style'); s.id = 'hf-css-cg2';
    s.textContent = `
.hfb .hf-cg2-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-cg2-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); overflow-wrap:break-word; }
.hfb .hf-cg2-tb > span.h{ font:800 13px/1.25 var(--body); background:var(--hf-line); color:var(--paper); border-top:0; }
.hfb .hf-cg2-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-cg2-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-cg2-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; counter-reset:cgx; }
.hfb .hf-cg2-ol li{ position:relative; padding-left:27px; font-size:14px; line-height:1.36; color:var(--ink); counter-increment:cgx; }
.hfb .hf-cg2-ol li::before{ content:counter(cgx); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-cg2-ol[dir="rtl"] li{ padding-left:0; padding-right:27px; line-height:1.55; } .hf-ar .hf-cg2-ol[dir="rtl"] li::before{ left:auto; right:0; top:2px; }
.hfb .hf-cg2-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:7px; background:var(--paper); }
.hfb .hf-cg2-tabs{ display:flex; gap:4px; margin:0 0 7px; }
.hfb .hf-cg2-tabs button{ flex:1 1 0; min-width:0; padding:0; font:800 13.5px/1 var(--body); min-height:32px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-cg2-tabs button.ok{ border-color:var(--ok); color:var(--ok); } .hfb .hf-cg2-tabs button.no{ border-color:var(--hf-red); color:var(--hf-red); }
.hfb .hf-cg2-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-cg2-pick{ display:grid; grid-template-columns:1fr 1fr; gap:4px; }
.hfb .hf-cg2-pick button{ font:600 13.5px/1.2 var(--mono); min-height:34px; padding:3px 6px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-cg2-pick button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); } .hfb .hf-cg2-pick button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-cg2-fb{ margin:0; font-size:13.5px; line-height:1.38; color:var(--ink); } .hf-ar .hf-cg2-fb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-cg2-sw{ display:grid; grid-template-columns:repeat(3, 1fr); gap:6px; } .hfb .hf-cg2-sw > div{ text-align:center; font:700 13px/1.3 var(--body); color:var(--ink); } .hfb .hf-cg2-sw i{ display:block; height:34px; border-radius:6px; border:1.5px solid var(--hf-line); margin-bottom:3px; }
.hfb .hf-cg2-pre{ margin:0; font:600 13px/1.5 var(--mono); white-space:pre; color:var(--ink); background:var(--hf-grey); padding:7px 9px; border-radius:6px; overflow:hidden; text-align:left; direction:ltr; }
`;
    document.head.appendChild(s);
  }

  const strip = s => String(s).replace(/<[^>]+>/g, '');
  // several short questions of the doctors on one page: a numbered button for each
  function Drill({ id, qs }) {
    const [k, setK] = H.K.useSlot(id + ':k', 0), got = qs.map(x => H.K.useSlot(x.id, null)[0]);
    return html`<div><div className="hf-cg2-tabs" dir="ltr" role="group" aria-label="Questions">${qs.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${got[j] == null ? '' : got[j] === x.q.a ? 'ok' : 'no'} aria-label=${'Question ' + (j + 1)} onClick=${() => setK(j)}>${j + 1}</button>`)}</div>
      <${H.K.MCQ} key=${qs[k].id} id=${qs[k].id} q=${qs[k].q} why=${qs[k].why} /></div>`;
  }

  // the memory of a frame buffer: every choice is computed from the numbers, each wrong one by its own mistake
  const GYM = [[640, 480, 8], [800, 600, 24], [1280, 1024, 24], [1024, 768, 12]];
  function Gym() {
    const ar = useAr(), [k, setK] = H.K.useSlot('gym:k', 0), [pick, setPick] = H.K.useSlot('gym', {}), [w, h, b] = GYM[k], px = w * h, right = px * b / 8;
    const all = [[right, '', ''], [px * b, 'These are <b>bits</b>. Divide by 8 to get bytes.', 'دي <b>bits</b>. اقسم على 8 عشان تبقى bytes.'], [b === 8 ? px / 8 : px, b === 8 ? 'You divided by 8 but did not multiply by the 8 bits first.' : 'This is only the number of <b>pixels</b>. The depth is missing.', b === 8 ? 'قسمت على 8 من غير ما تضرب في الـ 8 bits الأول.' : 'ده عدد الـ <b>pixels</b> بس. ناقص الـ depth.'], [(w + h) * b, 'Width and height are <b>multiplied</b>, not added.', 'العرض والارتفاع <b>بنضربهم</b> مش بنجمعهم.']];
    const opts = [0, 1, 2, 3].map(j => all[(j + k + 1) % 4]), p = pick[k];
    return html`<div className="hf-cg2-game hf-in"><div className="hf-cg2-tabs" dir="ltr" style=${{ margin: 0 }} role="group" aria-label="Problems">${GYM.map((_, j) => html`<button key=${j} aria-pressed=${String(j === k)} aria-label=${'Problem ' + (j + 1)} onClick=${() => setK(j)}>${j + 1}</button>`)}</div>
      <p className="hf-cg2-fb">${H.K.T(ar ? `شاشة <bdi dir="ltr"><b>${w} x ${h}</b></bdi> وكل pixel ليه <b>${b}</b> bits. الـ frame buffer محتاج كام <b>byte</b>؟` : `A screen of <b>${w} x ${h}</b> with <b>${b}</b> bits per pixel. How many <b>bytes</b> does the frame buffer need?`)}</p>
      <div className="hf-cg2-pick" dir="ltr">${opts.map((o, j) => html`<button key=${j} className=${p == null ? '' : o[0] === right ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p == null && setPick(Object.assign({}, pick, { [k]: j }))}>${big(o[0])}</button>`)}</div>
      ${p == null ? null : html`<p className="hf-cg2-fb">${H.K.T(opts[p][0] === right ? (ar ? 'صح!' : 'Right!') : opts[p][ar ? 2 : 1])}</p><pre className="hf-cg2-pre">${[`${w} x ${h} = ${big(px)} pixels`, `x ${b} bits = ${big(px * b)} bits`, `/ 8 = ${big(right)} bytes`].join('\n')}</pre>`}</div>`;
  }

  // gamma and alpha: tap a value and read the result
  function Mixer() {
    const ar = useAr(), [a, setA] = H.K.useSlot('mx:a', 1), [g, setG] = H.K.useSlot('mx:g', 2), V = [0, .25, .5, .75, 1], F = 200, K0 = 100, al = V[a], c = al * F + (1 - al) * K0, v = V[g], out = v * v, gr = x => `rgb(${Math.round(x)}, ${Math.round(x)}, ${Math.round(x)})`;
    const row = (cur, set, nm) => html`<div className="hf-cg2-tabs" dir="ltr" style=${{ margin: 0 }} role="group" aria-label=${nm}>${V.map((x, j) => html`<button key=${j} aria-pressed=${String(cur === j)} aria-label=${nm + ' ' + x} onClick=${() => set(j)}>${x}</button>`)}</div>`;
    return html`<div className="hf-cg2-game hf-in"><p className="hf-cg2-fb">${H.K.T(ar ? 'اختار الـ <b>α</b> (الأمام 200 والخلفية 100):' : 'Choose <b>α</b> (foreground 200, background 100):')}</p>${row(a, setA, 'alpha')}
      <div className="hf-cg2-sw" dir="ltr"><div><i style=${{ background: gr(F) }}></i>cf = ${F}</div><div><i style=${{ background: gr(K0) }}></i>cb = ${K0}</div><div><i style=${{ background: gr(c) }}></i>c = ${c}</div></div>
      <pre className="hf-cg2-pre">${`${al} x ${F} + ${1 - al} x ${K0} = ${c}`}</pre>
      <p className="hf-cg2-fb">${H.K.T(ar ? 'اختار قيمة الـ pixel <b>a</b>، والـ gamma هنا 2:' : 'Choose the pixel value <b>a</b>, with gamma 2:')}</p>${row(g, setG, 'pixel value')}
      <pre className="hf-cg2-pre">${`${v} ^ 2 = ${out} of the maximum`}</pre></div>`;
  }

  // the page helpers: every text is a pair, English then Egyptian Arabic
  function tools(K, kit, N) {
    const { Box, Reveal, MCQ, T } = K, A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
    const lec = kit.course.lectures.find(l => l.n === N), arL = (window.AR && window.AR.cg && window.AR.cg.lectures && window.AR.cg.lectures[N]) || {}, arQ = arL.quiz || [];
    const find = (id, re) => { const i = lec.quiz.findIndex(x => !!x.src && re.test(strip(x.q))); return { id, q: lec.quiz[i], why: arQ[i] }; };
    const small = (en, ar) => html`<${K.P} small=${true}>${X(en, ar)}</${K.P}>`;
    const box = (kind, en, ar, title) => html`<${Box} kind=${kind} title=${title}>${small(en, ar)}</${Box}>`;
    const OL = ({ items, ltr }) => html`<ol className="hf-cg2-ol hf-in" dir=${A && !ltr ? 'rtl' : 'ltr'}>${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
    return {
      A, t, X, small,
      pg: (sec, ...el) => ({ el: React.createElement(React.Fragment, null, ...el), sec }),
      h1: (en, ar) => html`<${K.H1}>${t(en, ar)}</${K.H1}>`, h2: (en, ar) => html`<${K.H2}>${t(en, ar)}</${K.H2}>`,
      p: (en, ar) => html`<${K.P}>${X(en, ar)}</${K.P}>`, def: (en, ar) => html`<${K.Def}>${X(en, ar)}</${K.Def}>`,
      hand: (en, ar, red) => html`<${K.Hand} red=${red}>${t(en, ar)}</${K.Hand}>`, grow: () => html`<${K.Grow} />`,
      brain: (en, ar) => box('brain', en, ar), watch: (en, ar) => box('watch', en, ar), relax: (en, ar) => box('relax', en, ar), pencil: (title, en, ar) => box('pencil', en, ar, title),
      say: (who, en, ar, flip) => html`<${K.Talk} who=${who} flip=${!!flip}>${X(en, ar)}</${K.Talk}>`,
      ol: (en, ar) => html`<${OL} items=${A && ar ? ar : en} ltr=${!ar} />`, ul: (en, ar) => html`<${K.UL} items=${A ? ar : en} />`,
      tb: (cols, rows, o = {}) => html`<div className="hf-cg2-tb hf-in" dir=${o.ltr ? 'ltr' : null} style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${!o.nohead && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(Array.isArray(c) ? t(c[0], c[1]) : c)}</span>`))}</div>`,
      fig: (name, en, ar) => html`<${K.Fig} name=${name} head=${t(en, ar)} />`, pre: lines => html`<pre className="hf-cg2-pre hf-in" dir="ltr">${lines.join('\n')}</pre>`,
      mq: (id, re) => { const x = find(id, re); return html`<${Box} kind="exam"><${MCQ} id=${id} q=${x.q} why=${x.why} /></${Box}>`; },
      drill: (id, list) => html`<${Box} kind="exam"><${Drill} id=${id} qs=${list.map(([i, re]) => find(i, re))} /></${Box}>`,
      // a written exam question: papers, the question, then a model answer to compare with (English, as in the exam)
      wq: (id, src, q, ans, hintAr) => html`<${Box} kind="exam"><div className="hf-mcq"><p className="src" dir="ltr">${src}</p><p className="q" dir="ltr">${T(q)}</p></div>
        <${Reveal} id=${id} label=${t('I wrote mine. Show a model answer', 'كتبت إجابتي. ورّيني إجابة نموذجية')}><${OL} items=${ans} ltr=${true} />${A && hintAr ? html`<${K.Gap} h=${5} />` : null}${A && hintAr ? html`<${K.P} small=${true}>${T(hintAr)}</${K.P}>` : null}</${Reveal}></${Box}>`,
      ans: (id, en, ar) => html`<${Reveal} id=${id}>${small(en, ar)}</${Reveal}>`
    };
  }

  H.chapters.cg[2] = {
    title: 'Graphics Input and Output Devices', kicker: 'Chapter 2', run: 'input and output devices',
    ar: { title: 'أجهزة الإدخال والإخراج في الـ Graphics', kicker: 'الفصل 2', run: 'أجهزة الإدخال والإخراج' },
    pages(K, kit) {
      const { A, t, X, small, pg, h1, h2, p, def, hand, grow, brain, watch, relax, pencil, say, ol, ul, tb, fig, pre, mq, drill, wq, ans } = tools(K, kit, 2);
      const { Gap, H1, Sort, Match, Dumb, Bullets, Fireside, Chat, Interview, Go } = K;
      return [
        pg(t('Before we start', 'قبل ما نبدأ'),
          h2('The road of this chapter', 'خريطة الفصل'),
          ol(['Input devices, and the tree of output devices', 'The CRT: raster scan, random scan, refresh, colour', 'The frame buffer: pixels, bytes, colours', 'The terms of the midterm', 'Flat panels: LCD, LED, plasma, OLED', 'From the book: printers, cameras, pixel values, files'],
            ['أجهزة الإدخال، وشجرة أجهزة الإخراج', 'شاشة الـ CRT: الـ raster والـ random والـ refresh والألوان', 'الـ frame buffer: الـ pixels والـ bytes والألوان', 'مصطلحات الميدترم', 'الـ flat panels: الـ LCD والـ LED والـ plasma والـ OLED', 'من الكتاب: طابعات وكاميرات وقيم الـ pixels والملفات']),
          brain('Look at your screen very closely. What is it made of? Guess before you turn the page.', 'قرّب من الشاشة قوي. هي معمولة من إيه؟ خمّن قبل ما تقلب الصفحة.'),
          grow(), hand('"Ours" = our example. ‡ = the slide differs or does not say it.', 'كلمة "من عندنا" يعني مثال بتاعنا، وعلامة ‡ يعني السلايد مختلف أو مقالش كده.')),

        pg(t('Graphics devices', 'أجهزة الـ graphics'),
          html`<div className="hf-open hf-in"><div className="hf-chap"><span className="n">2</span><span className="t">${A ? html`الفصل التاني<br/>الأجهزة` : html`Chapter two<br/>Input and output devices`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Sixty Pictures a Second', 'ستين صورة في الثانية')}</${H1}></div>`,
          say('elec', 'I fly, I hit the glass, it glows. Then the glow dies and they send me again!', 'بطير وأخبط في الزجاج فينوّر. والنور يموت فيبعتوني تاني!'),
          say('dev', 'So the picture on my screen is never finished?', 'يعني الصورة اللي قدامي عمرها ما بتخلص؟', true),
          p('Never, on a CRT. It is <b>redrawn 30 to 60 times per second</b>. This chapter follows the picture from the memory to your eye.', 'بالظبط، في الـ CRT <b>بتترسم من جديد من 30 لـ 60 مرة في الثانية</b>. والفصل ده بيمشي مع الصورة من الذاكرة لحد عينك.'),
          grow(), hand('"How does an LED (or LCD) monitor display pictures?" came in four finals.', 'سؤال الـ LED أو الـ LCD بتعرض الصورة إزاي جه في أربع فاينالات.')),

        pg(t('Input devices', 'أجهزة الإدخال'),
          h1('Getting information in', 'إدخال المعلومات'),
          def('<b>Graphics input devices</b> allow the <b>information from outside the computer to be communicated with the computer</b>.', 'أجهزة الإدخال <b>بتوصل المعلومات من بره الكمبيوتر لجوه الكمبيوتر</b>.'),
          small('They are divided mainly into <b>2 groups</b>:', 'وبتتقسم أساسًا <b>مجموعتين</b>:'),
          tb('66px 1fr 82px', [[['Group', 'المجموعة'], ['Examples', 'أمثلة'], 'A/D'], ['Analog', 'Track ball, joystick, mouse, image scanner', ['needed', 'محتاج']], ['Digital', 'Keyboard, digitized camera, data glove, touch panel, light pen', ['not needed', 'مش محتاج']]]),
          small('<b>The difference:</b> analog devices <b>need an analog to digital converter (A/D)</b> to change the signals to a digital form understandable by the processor. Digital devices give digital signals directly.', '<b>الفرق</b>: الـ analog <b>محتاج محول A/D</b> يحول الإشارة لشكل رقمي يفهمه المعالج. والـ digital بيطلّع إشارة رقمية على طول.'),
          grow(), hand('Sheet 2 asks all of this page: types, difference, examples.', 'شيت 2 بيسأل عن الصفحة دي كلها: الأنواع والفرق والأمثلة.')),

        pg(null,
          h2('Device by device', 'جهاز جهاز'),
          tb('92px 1fr', [['Data glove', ['<b>sensors (18 - 22) embedded at the finger joints to measure the bending of the fingers</b>. It controls a <b>virtual hand</b> for grasping, dropping and moving an object in a virtual environment', 'جوانتي فيه <b>من 18 لـ 22 حساس عند مفاصل الصوابع بيقيسوا الثني</b>. وبيحرك <b>إيد افتراضية</b> تمسك وتسيب وتنقل أجسام']],
            ['Touch panel', ['<b>highly transparent</b>, embedded over a display surface', '<b>شفاف جدًا</b> ومركب فوق سطح الشاشة']],
            ['Image scanner', ['inputs a still picture, photo or slides as images', 'بيدخل صورة ثابتة أو فوتوغرافيا أو slides']],
            ['Track ball', ['rolling it moves a position in <b>two dimensions</b> (x and y)', 'بتلفها فتحرك مكان في <b>بعدين</b> (x و y)']],
            ['Space ball', ['its <b>three-dimensional</b> relative ‡', 'أختها في <b>تلات أبعاد</b> ‡']]], { nohead: true }),
          grow(),
          watch('An <b>impact printer</b> hits the paper through a ribbon ‡. It is an <b>output</b> device, so it answers "which is <b>not</b> an input device?".', 'الـ <b>impact printer</b> بتخبط الورقة من خلال شريط ‡. دي جهاز <b>إخراج</b>، فهي إجابة سؤال "مين <b>مش</b> جهاز إدخال؟".')),

        pg(null, pencil(t('Analog or digital?', 'الـ analog ولا الـ digital؟'), 'Does the device need an A/D converter? A = analog, D = digital.', 'الجهاز محتاج محول A/D؟ اختار A للـ analog و D للـ digital.'),
          html`<${Sort} id="s-in" bins=${[['A', 'Analog'], ['D', 'Digital']]} items=${[['Joystick', 0], ['Data glove', 1], ['Image scanner', 0], ['Light pen', 1], ['Mouse', 0], ['Touch panel', 1], ['Track ball', 0], ['Keyboard', 1]]} />`),

        pg(null, drill('d-in', [['q-glove', /series of sensors that detects hand/], ['q-notin', /device is not the input device/]])),

        pg(t('Output devices', 'أجهزة الإخراج'),
          h1('Getting the picture out', 'إخراج الصورة'),
          small('<b>Hardcopy devices</b> produce <b>permanent pictures that can be documented</b>: plotters, printers, ink-jet printers.', 'الـ <b>hardcopy</b> بتطلع <b>صورة دايمة نقدر نحتفظ بيها</b>: الـ plotters والطابعات والـ ink-jet.'),
          small('<b>Softcopy devices</b> produce a <b>volatile copy of the image</b>: monitors (screens).', 'الـ <b>softcopy</b> بتطلع <b>نسخة مؤقتة من الصورة</b>: الشاشات.'),
          mq('q-prim', /primary output device in a graphics system/)),

        pg(null,
          h2('The display family tree', 'شجرة عيلة الشاشات'),
          tb('74px 92px 1fr', [[['Family', 'العيلة'], ['Type', 'النوع'], ['Members', 'مين فيها']], ['CRT', 'Raster scan', ['black and white, coloured', 'أبيض وأسود، وملونة']], ['CRT', 'Random scan', 'vector display'], ['Flat panel', 'Non-emissive', 'LCD, LED'], ['Flat panel', 'Emissive', 'Plasma, OLED']]),
          watch('The slides put <b>LED</b> under <b>non-emissive</b>, because it is the back light of an LCD. The book gives the LED display (each pixel made of LEDs) as <b>emissive</b>. It depends on which LED screen is meant ‡.', 'السلايدز حاطة الـ <b>LED</b> مع الـ <b>non-emissive</b> لأنه back light للـ LCD. والكتاب شايف شاشة الـ LED (كل pixel من LEDs) <b>emissive</b>. الفرق في نوع الشاشة المقصودة ‡.'),
          small('<b>Older slides</b> name the common displays as: raster scan CRT, plasma display, liquid crystal display, OLED displays.', '<b>السلايدز القديمة</b> بتعدد المشهور: raster scan CRT و plasma و LCD و OLED.')),

        pg(t('The CRT', 'شاشة الـ CRT'),
          h1('A gun aimed at your face', 'مدفع متوجه ناحية وشك'),
          def('A beam of electrons emitted by an <b>electron gun</b> passes through <b>focusing and deflection systems</b> that direct it toward specified positions on the <b>phosphor coated screen</b>.', 'شعاع إلكترونات بيطلع من الـ <b>electron gun</b>، ويعدي على الـ <b>focusing والـ deflection</b> اللي بيوجهوه لمكان محدد على <b>شاشة مدهونة phosphor</b>.'),
          ol(['<b>Heating element (filament):</b> works as the electron gun.', '<b>Control grid:</b> controls the beam by its voltage level. A <b>high negative voltage turns the beam off</b>; a <b>small negative voltage only decreases the brightness</b>.', '<b>Focusing system:</b> keeps the beam narrow. <b>Electrostatic</b> by metal cylinders, or <b>magnetic</b> by coils around the CRT envelope.', '<b>Deflection system:</b> moves the beam in x and y. <b>Electrostatic</b> by deflection plates, or <b>magnetic</b> by coils around the envelope.'],
            ['الـ <b>heating element (filament)</b>: بيشتغل كـ electron gun.', 'الـ <b>control grid</b>: بيتحكم في الشعاع بالجهد. <b>سالب عالي بيقفله</b>، و<b>سالب صغير بيقلل الإضاءة بس</b>.', 'الـ <b>focusing system</b>: بيخلي الشعاع رفيع. <b>كهربي</b> بأسطوانات معدن، أو <b>مغناطيسي</b> بملفات حوالين الأنبوبة.', 'الـ <b>deflection system</b>: بيحرك الشعاع في x و y. <b>كهربي</b> بألواح، أو <b>مغناطيسي</b> بملفات حوالين الأنبوبة.'])),

        pg(null, fig('cg-2-crt', 'Follow the beam, then drive it', 'امشي مع الشعاع، وبعدها حركه إنت')),

        pg(null,
          small('<b>Order in the drawing:</b> connector pins, base, electron gun, control grid, focusing system, y and x deflection, phosphor screen.', '<b>الترتيب في الرسمة</b>: الأطراف، والقاعدة، والـ electron gun، والـ control grid، والـ focusing، والـ deflection في y و x، وشاشة الـ phosphor.'),
          wq('w-crt', 'Sheet 2', 'What are the components of the CRT?', ['<b>Heating element (filament):</b> works as the electron gun.', '<b>Control grid:</b> controls the beam by its voltage: high negative turns it off, small negative decreases the brightness.', '<b>Focusing system:</b> electrostatic by metal cylinders, or magnetic by coils around the envelope.', '<b>Deflection system:</b> electrostatic by deflection plates, or magnetic by coils around the envelope.', 'The beam then hits the <b>phosphor coated screen</b>.'], 'أربع مكونات وبعدهم الشاشة. ولو فيه وقت ارسم الأنبوبة.')),

        pg(t('Raster scan', 'الـ raster scan'),
          h1('Paint everything, line by line', 'ارسم كله، صف ورا صف'),
          small('The beam is shot <b>over all parts of the screen, line by line</b>: <b>top to bottom, left to right</b>. The picture is a <b>set of points</b>.', 'الشعاع بيعدي <b>على الشاشة كلها صف ورا صف</b>: <b>من فوق لتحت ومن الشمال لليمين</b>. والصورة <b>مجموعة نقط</b>.'),
          def('<b>Pixel</b> (picture element): the <b>smallest addressable unit</b> on the display surface. The screen is a <b>matrix of pixels</b>.', 'الـ <b>pixel</b>: <b>أصغر وحدة ليها عنوان</b> على سطح الشاشة. والشاشة <b>matrix من الـ pixels</b>.'),
          ul(['A row of pixels = <b>scan line</b> or <b>raster line</b>.', 'The colour values of all pixels are stored in the <b>frame buffer (refresh buffer)</b>.', 'Intensity is stored for <b>each point</b>, so it suits <b>complex shapes, coloured and shaded areas</b>.', 'Raster devices: computer monitor, laser-jet printer, ink-jet printer.'],
            ['صف الـ pixels اسمه <b>scan line أو raster line</b>.', 'ألوان كل الـ pixels متخزنة في الـ <b>frame buffer (refresh buffer)</b>.', 'الشدة متخزنة <b>لكل نقطة</b>، فمناسب <b>للأشكال المعقدة والمساحات الملونة والمظللة</b>.', 'أجهزة raster: شاشة الكمبيوتر، والـ laser-jet، والـ ink-jet.']),
          grow(), small('<b>Size:</b> 1280 x 1024 = <b>1,310,720</b> pixels. The slide writes 1.2M; it is about 1.3 million ‡.', '<b>الحجم</b>: شاشة <bdi dir="ltr">1280 x 1024</bdi> فيها <b>1,310,720</b> pixel. السلايد كاتب 1.2 مليون، والصح حوالي 1.3 ‡.')),

        pg(t('Random scan', 'الـ random scan'),
          h1('Draw only the lines', 'ارسم الخطوط بس'),
          small('Other names: random scan, <b>vector</b>, <b>stroke</b>, <b>calligraphic</b> displays.', 'أسماء تانية ليها: random scan و <b>vector</b> و <b>stroke</b> و <b>calligraphic</b>.'),
          ul(['The beam goes <b>only to the parts of the screen where the picture is to be drawn</b>, one line at a time, <b>in any order</b>.', '<b>Faster line drawing</b> and <b>less memory</b>: <b>only the end points of the lines are stored</b>.', '<b>Restricted to line drawing applications.</b>'],
            ['الشعاع بيروح <b>للأماكن اللي فيها رسم بس</b>، خط خط، و<b>بأي ترتيب</b>.', '<b>أسرع في رسم الخطوط وذاكرته أقل</b>، لأنه <b>بيخزن بداية ونهاية كل خط بس</b>.', '<b>مخصوص لرسم الخطوط بس.</b>']),
          small('<b>Oscilloscopes</b> were some of the first computer displays, used by both analog and digital computers. The <b>display list had to be constantly updated</b> (except for storage tubes).', 'الـ <b>oscilloscopes</b> كانت من أوائل شاشات الكمبيوتر، الـ analog والـ digital. والـ <b>display list لازم تتحدث باستمرار</b> (ما عدا الـ storage tubes).'),
          small('<b>The two primary problems:</b>', '<b>المشكلتين الأساسيتين</b>:'),
          ol(['Constant updates to avoid fading, which <b>limits the complexity of the drawn scene</b>.', 'They only drew <b>wire frames</b>.'], ['محتاجة تحديث مستمر عشان الرسم ميبهتش، وده <b>بيحد من تعقيد المشهد</b>.', 'بترسم <b>wire frames</b> بس.'])),

        pg(null, fig('cg-2-scan', 'One house, two beams', 'بيت واحد وشعاعين')),

        pg(null,
          h2('Side by side', 'جنب بعض'),
          tb('78px 1fr 1fr', [['', 'Raster scan', 'Random scan'], [['Beam', 'الشعاع'], ['over the entire screen', 'على الشاشة كلها'], ['only where the picture is', 'مكان الرسم بس']], [['Order', 'الترتيب'], ['top to bottom, left to right', 'من فوق لتحت ومن الشمال لليمين'], ['any order', 'أي ترتيب']], [['Made of', 'مكونة من'], 'pixels', 'lines'], [['Stored', 'المتخزن'], ['colour of every pixel', 'لون كل pixel'], ['end points of the lines', 'بداية ونهاية الخطوط']], [['Memory', 'الذاكرة'], ['more', 'أكتر'], ['less', 'أقل']], [['Good for', 'مناسب لـ'], ['complex, coloured, shaded pictures', 'صور معقدة وملونة ومظللة'], ['line drawing only', 'رسم الخطوط بس']], [['Slanted lines', 'الخط المايل'], ['stair steps (aliasing)', 'سلالم (aliasing)'], ['smooth ‡', 'ناعم ‡']], [['Refresh', 'التحديث'], ['30-60 times per second', 'من 30 لـ 60 مرة في الثانية'], ['30-60 times per second', 'من 30 لـ 60 مرة في الثانية']]]),
          grow(), hand('Assignment 2: a report on these two and on CRT, LCD, plasma, LED/OLED.', 'الـ Assignment التاني: تقرير عن النوعين دول وعن أنواع الشاشات.')),

        pg(null,
          html`<${Fireside} sub=${t('Tonight: Raster and Random (our scene)', 'الليلة: الـ Raster والـ Random (من عندنا)')} />
            <${Chat} names=${['Raster', 'Random']} lines=${A ? [[0, 'أنا بعدي على كل pixel، حتى الفاضي.'], [1, 'ليه التعب ده؟ أنا بروح للخط على طول.'], [0, 'طب لوّن لي السما كلها أزرق.'], [1, 'آه... أنا بتاع خطوط بس.'], [0, 'وعشان كده الألعاب والأفلام عندي.'], [1, 'بس خطي المايل ناعم. إنت خطك سلالم.']] : [[0, 'I visit every pixel, even the empty ones.'], [1, 'Why so much work? I go straight to the line.'], [0, 'Then fill the whole sky with blue.'], [1, 'Ah... I only do lines.'], [0, 'That is why shaded pictures live with me.'], [1, 'But my slanted line is smooth. Yours is a staircase.']]} />`),

        pg(t('Refresh', 'الـ refresh'),
          h1('The light is always dying', 'الضوء دايمًا بيموت'),
          def('<b>Refresh CRT:</b> the light of the phosphor fades, so to maintain the picture we <b>redraw it repeatedly</b>.', 'الـ <b>refresh CRT</b>: ضوء الـ phosphor بيبهت، فعشان الصورة تفضل <b>بنعيد رسمها باستمرار</b>.'),
          small('The screen is refreshed <b>30-60 times per second</b>. Higher refresh rates are usually needed, and <b>interlacing</b> is the technique used to solve this problem.', 'الشاشة بتتحدث <b>من 30 لـ 60 مرة في الثانية</b>. وغالبًا محتاجين أكتر، والحل اسمه <b>interlacing</b>.'),
          def('<b>Interlacing:</b> the refresh cycle is broken into <b>2 sweep patterns</b>. The beam sweeps the <b>even frame from top to bottom, then the odd frame</b>. Each one has <b>half the number of raster lines</b>.', 'الـ <b>interlacing</b>: الدورة بتتقسم <b>مسحتين</b>. الشعاع بيمسح الـ <b>even frame من فوق لتحت، وبعده الـ odd frame</b>. وكل واحد فيه <b>نص عدد الصفوف</b>.'),
          grow(), small('<b>Why it helps:</b> each part takes half the time, so light comes back to every region twice in a cycle, and the eye sees less flicker ‡.', '<b>بيفيد ليه؟</b> كل نص بياخد نص الوقت، فكل منطقة بتنور مرتين في الدورة، والعين بتشوف رعشة أقل ‡.')),

        pg(null, fig('cg-2-refresh', 'Lower the persistence. What happens?', 'قلّل الـ persistence. إيه اللي هيحصل؟')),

        pg(null,
          h2('Three factors of picture quality', 'تلات عوامل لجودة الصورة'),
          ol(['<b>Phosphor colours:</b> besides white there are blue, green, yellow, orange and red.', '<b>Phosphor persistence:</b> the <b>time it takes the emitted light to decay to one-tenth of the original intensity</b>. <b>Low persistence requires higher refresh rates.</b>', '<b>Resolution:</b> the number of points on the screen. Higher: more sharpness and clearness, but <b>more memory</b>.'],
            ['<b>ألوان الـ phosphor</b>: غير الأبيض فيه أزرق وأخضر وأصفر وبرتقالي وأحمر.', 'الـ <b>persistence</b>: <b>الزمن اللي الضوء بياخده لحد ما يوصل لعُشر شدته الأصلية</b>. ولو <b>قليل محتاجين refresh أعلى</b>.', 'الـ <b>resolution</b>: عدد النقط على الشاشة. لو زاد الصورة أوضح بس <b>الذاكرة أكتر</b>.']),
          grow(),
          brain('Our numbers: a phosphor has persistence 20 ms, and the picture is redrawn 40 times per second. Does it flicker?', 'أرقام من عندنا: phosphor الـ persistence بتاعه 20 ms، والصورة بتترسم 40 مرة في الثانية. هترعش؟'),
          ans('r-flk', 'One redraw every 1000 / 40 = <b>25 ms</b>. After 20 ms the light is already at one-tenth, so yes: use a higher refresh rate (or a slower phosphor).', 'الرسمة كل <bdi dir="ltr">1000 / 40 = 25 ms</bdi>. وبعد 20 ms الضوء وصل للعُشر، يعني أيوه هترعش. نعلّي الـ refresh rate أو نستخدم phosphor أبطأ.')),

        pg(null, drill('d-ref', [['q-pers', /Phosphor persistence is defined as/], ['q-ref1', /^Refresh rate is$/], ['q-ref2', /^Refresh rate is:$/]]),
          small('Questions 2 and 3 are the same idea with different choices.', 'السؤال التاني والتالت نفس الفكرة بس الاختيارات مختلفة.')),

        pg(t('Colour CRT', 'الـ CRT الملون'),
          h1('Two ways to make colour', 'طريقتين للألوان'),
          small('<b>Beam penetration:</b> <b>two layers of phosphor (red, green)</b> are coated inside the screen. The colour depends on <b>how far the beam penetrates</b>. Only <b>4 colours</b> (red, orange, yellow, green ‡).', 'الـ <b>beam penetration</b>: <b>طبقتين phosphor (أحمر وأخضر)</b> جوه الشاشة. واللون حسب <b>الشعاع دخل لحد فين</b>. وبيدي <b>4 ألوان بس</b> (أحمر وبرتقالي وأصفر وأخضر ‡).'),
          small('<b>Shadow mask:</b> <b>3 phosphor colour dots at each pixel</b> and <b>3 guns (R, G, B)</b>. The holes of the mask are aligned with the phosphor pattern. Beams that pass through a hole activate a <b>dot triangle</b>.', 'الـ <b>shadow mask</b>: <b>3 نقط phosphor عند كل pixel</b> و <b>3 guns</b> (R و G و B). خروم الـ mask مظبوطة على النقط، والأشعة اللي بتعدي من خرم بتنور <b>مثلث نقط</b>.'),
          tb('74px 1fr 1fr', [['', 'Penetration', 'Shadow mask'], ['Phosphor', ['2 layers', 'طبقتين'], ['3 dots per pixel', 'تلات نقط لكل pixel']], ['Guns', ['one ‡', 'واحد ‡'], ['three', 'تلاتة']], [['Colour from', 'اللون من'], ['depth of the beam', 'عمق الشعاع'], ['strength of the 3 beams', 'قوة الأشعة التلاتة']], [['Colours', 'الألوان'], '4', ['millions', 'ملايين']], [['Used in', 'مع'], 'random scan ‡', '<b>raster scan</b>']])),

        pg(null, fig('cg-2-mask', 'Turn the guns up and down', 'علّي ووطّي الـ guns')),

        pg(null,
          small('<b>Colour CRTs compared with monochrome</b> are much more complicated: precision geometry, patterned phosphors on the CRT face, an aligned metal shadow mask and three electron guns. And they are <b>less bright</b>.', '<b>الـ CRT الملون بالنسبة للأبيض وأسود</b> أعقد بكتير: دقة في الأبعاد، و phosphor منقوش على الشاشة، و shadow mask معدن مظبوط، و 3 electron guns. وكمان <b>إضاءته أقل</b>.'),
          drill('d-scan', [['q-mask', /Shadow mask methods are commonly used/], ['q-rand', /Random-scan system mainly designed/], ['q-lines', /On raster system, lines are plotted/]])),

        pg(t('The frame buffer', 'الـ frame buffer'),
          h1('The picture before the picture', 'الصورة قبل ما تبقى صورة'),
          pre(['input devices', '  → processor + memory', '    → frame buffer', '      → output display']),
          def('The <b>frame buffer</b> holds the <b>array of pixels</b>. <b>Resolution</b> = number of pixels. <b>Depth</b> = number of <b>bits per pixel</b>.', 'الـ <b>frame buffer</b> فيه <b>مصفوفة الـ pixels</b>. الـ <b>resolution</b> هو عدد الـ pixels، والـ <b>depth</b> هو <b>عدد الـ bits لكل pixel</b>.'),
          def('<b>True-colour (full-colour) system:</b> an RGB system with <b>24 bits per pixel</b>: at least 3 bytes, one byte for each primary colour.', 'الـ <b>true-colour أو full-colour</b>: نظام RGB فيه <b>24 bits لكل pixel</b>، يعني 3 bytes على الأقل، واحد لكل لون أساسي.'),
          grow(), pre(['colours = 2^(bits per pixel)', 'bits  = width x height x depth', 'bytes = bits / 8'])),

        pg(null, fig('cg-2-buffer', 'Choose a screen and a depth', 'اختار شاشة و depth')),

        pg(null,
          h2('Slide example: how many colours?', 'مثال السلايد: كام لون؟'),
          pre(['24 / 3 = 8 bits for each gun', '2^8 = 256 voltage settings', '256 x 256 x 256 = 2^24', '                = 16,777,216']),
          small('<b>Nearly 17 million colours.</b> Now the memory (our numbers):', '<b>حوالي 17 مليون لون.</b> ودلوقتي الذاكرة، بأرقام من عندنا:'),
          html`<${Gym} />`),

        pg(t('Look-up table and GPU', 'الـ look-up table والـ GPU'),
          h2('An index instead of a colour', 'رقم بدل اللون'),
          small('<b>Look-up table (colour map):</b> the frame buffer stores an <b>index</b>, the table gives the R, G and B values, and <b>D/A converters</b> send them to the guns. In true colour, a table per primary colour is sometimes added.', 'الـ <b>look-up table أو colour map</b>: الـ frame buffer بيخزن <b>index</b>، والجدول بيدي قيم R و G و B، ومحولات <b>D/A</b> بتبعتهم للـ guns. وفي الـ true colour ساعات بيبقى فيه جدول لكل لون أساسي.'),
          say('cpu', 'Millions of pixels, 60 times a second? I also have other work!', 'ملايين pixels، و 60 مرة في الثانية؟ أنا ورايا شغل تاني!'),
          def('<b>GPU:</b> video card, <b>graphical processor unit</b>. Similar to the CPU but designed specifically to perform the <b>complex mathematical and geometric calculations necessary for graphics rendering</b>.', 'الـ <b>GPU</b>: كارت الشاشة، <b>graphical processor unit</b>. شبه الـ CPU بس معمول مخصوص <b>للحسابات الرياضية والهندسية المعقدة اللي الـ rendering محتاجها</b>.'),
          grow(), small('It gives <b>less congestion on the system bus</b> and a <b>reduction in the workload of the CPU</b>. (Answer of the doctors.)', 'وفايدته <b>زحمة أقل على الـ system bus</b> و<b>شغل أقل على الـ CPU</b>. (دي إجابة الدكاترة.)')),

        pg(null, drill('d-fb', [['q-fb1', /number of pixels stored in the frame buffer/], ['q-fb2', /array of pixels in the picture are stored/], ['q-fb3', /maximum number of points that can be displayed/], ['q-fb4', /^Frame buffer is$/]])),

        pg(t('The terms of the exam', 'مصطلحات الامتحان'),
          h2('Write these word for word', 'دول يتكتبوا بالنص'),
          tb('88px 1fr', [['Resolution', ['The number of points on the screen. Higher: more sharpness and clearness, but more memory. Example: 800 (horizontal) x 600 (vertical).', 'عدد النقط على الشاشة. لو زاد الصورة أوضح والذاكرة أكتر. مثال: 800 بالعرض في 600 بالطول.']],
            ['Image', ['Represented by a <b>2D array of pixels with color coding</b>.', 'متمثلة بـ <b>2D array من الـ pixels وكل واحد ليه كود لون</b>.']],
            ['Pixel (picture cell)', ['The <b>smallest addressable unit</b> on the display surface.', '<b>أصغر وحدة ليها عنوان</b> على سطح الشاشة.']],
            ['Refresh rate', ['The <b>number of times per second the picture is redrawn</b>.', '<b>عدد مرات إعادة رسم الصورة في الثانية</b>.']],
            ['Raster system', ['Scan system in which the beam is swept across the screen <b>one row at a time from top to bottom</b>. Each row is a scan line.', 'نظام الشعاع فيه بيمسح الشاشة <b>صف ورا صف من فوق لتحت</b>. وكل صف اسمه scan line.']],
            ['Frame buffer', ['The <b>memory area</b> in which the image being displayed is stored.', '<b>مكان في الذاكرة</b> متخزن فيه الصورة المعروضة.']]], { nohead: true }),
          grow(), hand('They came in the midterms of 2022/23 and summer 2023/24.', 'جُم في ميدترم 2022/23 وصيف 2023/24.')),

        pg(null,
          tb('88px 1fr', [['Phosphor persistence', ['Time for the emitted light to decay to <b>one-tenth</b> of the original intensity.', 'الزمن لحد ما الضوء يوصل <b>لعُشر</b> شدته الأصلية.']],
            ['Flicker ‡', ['Visible <b>blinking</b> when the refresh rate is too low: the light fades before the next redraw.', '<b>رعشة</b> بتتشاف لما الـ refresh rate قليل: الضوء بيبهت قبل الرسمة الجاية.']],
            ['Aspect ratio ‡', ['The ratio of the <b>width</b> of the picture to its <b>height</b>. 800 x 600 is 4:3; 1920 x 1200 is 16:10 ‡.', 'نسبة <b>عرض</b> الصورة <b>لارتفاعها</b>. شاشة 800 في 600 نسبتها <bdi dir="ltr">4:3</bdi>، و 1920 في 1200 نسبتها <bdi dir="ltr">16:10</bdi> ‡.']]], { nohead: true }),
          small('Sheet 2 asks for flicker and aspect ratio, but the slides do not define them: this is the standard meaning ‡.', 'شيت 2 بيسأل عن الـ flicker والـ aspect ratio، والسلايدز معرفتهمش، فده المعنى المعروف ‡.'),
          watch('<b>Refresh rate has two wordings.</b> The slide: "the amount of raster lines the beam sweeps per second". The official midterm key: <b>the rate at which the picture is redrawn</b>. Give the second; lines per second is really the line rate ‡.', '<b>الـ refresh rate ليها صيغتين.</b> السلايد بيقول عدد الصفوف اللي الشعاع بيمسحها في الثانية. وإجابة الميدترم الرسمية: <b>معدل إعادة رسم الصورة</b>. اكتب التانية، لأن الأولى هي الـ line rate ‡.')),

        pg(null, wq('w-def', 'Midterm 2022/2023 · Midterm summer 2023/2024 (forms A and B)', 'Define: Refresh Rate - Pixel - Resolution - Image - Phosphor persistence - Frame buffer.',
          ['<b>Refresh rate:</b> the number of times per second the picture is redrawn, usually 30 to 60.', '<b>Pixel:</b> the smallest addressable unit on the display surface.', '<b>Resolution:</b> the number of points on the screen, e.g. 800 x 600. Higher is sharper but needs more memory.', '<b>Image:</b> a 2D array of pixels with colour coding.', '<b>Phosphor persistence:</b> the time the emitted light takes to decay to one-tenth of its original intensity.', '<b>Frame buffer:</b> the memory area that stores the image being displayed.'], 'كل form كان فيه جزء من دول. احفظ الستة.')),

        pg(t('Pixels as samples', 'الـ pixels كعينات'),
          h1('Where do pixels come from?', 'الـ pixels جاية منين؟'),
          def('<b>The result of sampling an image is pixels.</b> A grid is laid over the picture and one value is taken at each grid point.', '<b>ناتج الـ sampling للصورة هو الـ pixels.</b> بنحط شبكة على الصورة وناخد قيمة عند كل نقطة.'),
          small('Applying the same sampling grid to a <b>geometric object</b> (a triangle, a circle) is called <b>rasterization</b>.', 'ولو حطينا نفس الشبكة على <b>شكل هندسي</b> (مثلث أو دايرة) ده اسمه <b>rasterization</b>.'),
          pre(['camera → digitizer → numbers', '         (samples)   in a 2D grid']),
          small('The <b>digitizer samples the analog data and digitizes it</b>. The slide shows a 10 x 10 block of numbers such as 99, 71, 61: grey levels.', 'الـ <b>digitizer بياخد عينات من البيانات الـ analog ويحولها لأرقام</b>. والسلايد فيها مربع <bdi dir="ltr">10 x 10</bdi> أرقام زي 99 و 71 و 61، ودي درجات رمادي.'),
          small('<b>Book:</b> a pixel value is a <b>local average</b> of the colour around that point, called a <b>point sample</b>. Pixel (i, j) = column i, row j, from the <b>bottom left</b>: first (0, 0), top right (n<sub>x</sub> - 1, n<sub>y</sub> - 1).', '<b>الكتاب</b>: قيمة الـ pixel <b>متوسط</b> اللون حوالين النقطة، واسمها <b>point sample</b>. والـ pixel <bdi dir="ltr">(i, j)</bdi> يعني العمود i والصف j، والعد من <b>تحت على الشمال</b>: الأول <bdi dir="ltr">(0, 0)</bdi> واللي فوق يمين <bdi dir="ltr">(n<sub>x</sub> - 1, n<sub>y</sub> - 1)</bdi>.')),

        pg(t('Flat panels', 'الـ flat panels'),
          h1('The tube goes on a diet', 'الشاشة خست'),
          def('<b>Flat panel displays:</b> a class of video devices that have <b>reduced volume, weight and power requirement</b> compared with a CRT.', 'الـ <b>flat panel displays</b>: شاشات <b>حجمها ووزنها واستهلاكها أقل</b> من الـ CRT.'),
          tb('100px 1fr', [['Emissive (emitters)', ['<b>convert electrical energy into light</b>: plasma panels, thin film electroluminescent displays, OLED', '<b>بتحول الكهربا لضوء</b>: الـ plasma والـ thin film electroluminescent والـ OLED']],
            ['Non-emissive', ['make no light of their own: optical effects turn light from another source into a picture ‡, e.g. LCD', 'مش بتطلع ضوء: بتستخدم ضوء من مصدر تاني وتعمل منه صورة ‡، زي الـ LCD']],
            ['Transmissive (back light)', ['need an <b>external light source</b> behind the panel (LCD, LED). <b>Difficult to see when overwhelmed by external light</b>, like strong sun', 'محتاجة <b>مصدر ضوء</b> ورا الشاشة (LCD و LED). <b>صعب تتشاف في إضاءة خارجية قوية</b> زي الشمس']],
            ['Reflective', ['use the <b>ambient light</b>. <b>Cannot be seen in the dark</b>: a digital watch', 'بتعتمد على <b>ضوء المكان</b>. و<b>متتشافش في الضلمة</b>، زي الساعة الرقمية']]], { nohead: true })),

        pg(null, pencil(t('Where does the light come from?', 'الضوء جاي منين؟'), 'P = the pixel itself, B = a back light, R = the room.', 'اختار P لو من الـ pixel نفسه، و B لو من back light، و R لو من المكان.'),
          html`<${Sort} id="s-fl" bins=${[['P', 'Emissive'], ['B', 'Transmissive'], ['R', 'Reflective']]} items=${[['OLED', 0], [t('LCD monitor', 'شاشة LCD'), 1], [t('Digital watch', 'ساعة رقمية'), 2], ['Plasma', 0], [t('Invisible in the dark', 'متتشافش في الضلمة'), 2], [t('Hard to see in strong sun', 'صعب تتشاف في الشمس'), 1]]} />`,
          grow(), hand('First question for any screen: who makes the light?', 'أول سؤال لأي شاشة: مين بيطلع الضوء؟')),

        pg(t('LCD', 'الـ LCD'),
          h1('Two gates and a twist', 'بوابتين ولفة'),
          def('An LCD produces a picture by <b>passing polarized light through a liquid crystal material that can be aligned to either block or transmit the light</b>.', 'الـ LCD بتعمل الصورة لما <b>نعدي polarized light في liquid crystal ممكن تتظبط يا تمنع الضوء يا تعديه</b>.'),
          ol(['<b>Two glass plates</b>, each with a <b>light polarizer at right angle to each other</b>; the <b>liquid crystal</b> is between them.', '<b>Rows and columns of conductors</b>: <b>their intersections define the pixel positions</b>.', '<b>Apply a voltage at the pixel position</b> to determine the "on-off" states of light.'],
            ['<b>لوحين زجاج</b>، على كل واحد <b>polarizer والاتنين متعامدين</b>، وبينهم الـ <b>liquid crystal</b>.', '<b>موصلات صفوف وأعمدة</b>، و<b>كل تقاطع هو مكان pixel</b>.', '<b>بنحط جهد عند مكان الـ pixel</b> فيتحدد الضوء on ولا off.']),
          grow(), pre(['no field → twisted 90 → ON', 'field on → no twist   → OFF']),
          small('Voltages in between give <b>intermediate intensities</b>.', 'والجهد المتوسط بيدي <b>إضاءة متوسطة</b>.')),

        pg(null, fig('cg-2-lcd', 'Send the light through one pixel', 'ابعت الضوء جوه pixel واحد')),

        pg(null,
          h2('Layers, matrix and power', 'الطبقات والـ matrix والطاقة'),
          small('<b>Backlit LCD layers:</b> back light, polarizer, glass, transparent electrodes and colour filters, liquid crystal, then glass and polarizer again. <b>Red, green and blue filters</b> over three subpixels give the colour.', '<b>طبقات الـ LCD</b>: الـ back light، وبعده polarizer، وزجاج، و electrodes شفافة وفلاتر ألوان، والـ liquid crystal، وبعدهم زجاج و polarizer تاني. و<b>فلاتر أحمر وأخضر وأزرق</b> فوق 3 subpixels بتدي اللون.'),
          small('<b>Active matrix LCD:</b> each pixel has a <b>transistor (FET) and a capacitor</b>, driven by a <b>scan circuit</b> (gate lines) and a <b>hold circuit</b> (drain lines, the data).', 'الـ <b>active matrix</b>: كل pixel ليه <b>transistor (FET) و capacitor</b>، والـ <b>scan circuit</b> بتشغل الـ gate lines، والـ <b>hold circuit</b> بتدخل البيانات على الـ drain lines.'),
          small('<b>Power:</b> LCDs have <b>extremely low power requirements</b> and need a very small electric field. <b>Most of the energy is due to the back lighting.</b>', '<b>الطاقة</b>: الـ LCD نفسها <b>استهلاكها قليل جدًا</b> ومحتاجة مجال كهربي صغير. و<b>معظم الطاقة رايحة للـ back light</b>.'),
          grow(),
          watch('The slide says the field excites the crystals "into their liquid state". It really only <b>changes their direction</b> ‡.', 'السلايد بيقول إن المجال بيخلي الـ crystals سايلة. الحقيقة إنه <b>بيغير اتجاهها بس</b> ‡.')),

        pg(null, wq('w-lcd', 'Final 2023/2024 · Sheet 2', 'Explain how does LCD monitor display pictures?', ['It passes <b>polarized light through a liquid crystal</b> that can be aligned to <b>block or transmit</b> it.', '<b>Two glass plates</b> with polarizers at right angles, the crystal between them. Row and column conductors cross at the <b>pixels</b>.', '<b>ON:</b> no field, the crystal twists the light 90 degrees, so it passes the second polarizer.', '<b>OFF:</b> the voltage straightens the crystals, the light is not twisted, the second polarizer blocks it.', 'The light comes from a <b>back light</b>; <b>red, green and blue filters</b> give the colours.'], 'أول جملة أهم جملة. وبعدها التركيب، وبعده ON و OFF.')),

        pg(t('LED', 'الـ LED'),
          h1('Three small lamps per pixel', 'تلات لمبات صغيرة لكل pixel'),
          def('<b>The doctors\' answer:</b> it depends on an <b>array of light emitting diodes with colours red, green and blue lights</b>.', '<b>إجابة الدكاترة</b>: بتعتمد على <b>array من الـ light emitting diodes ألوانها أحمر وأخضر وأزرق</b>.'),
          ol(['LEDs are <b>semiconductor devices</b>. Their light depends on the <b>electrical current</b> passing through them.', 'Each pixel has <b>three subpixels</b> (red, green, blue), each with its own LED.', 'From a distance the eye cannot separate the subpixels, so it sees a <b>mixture of red, green and blue</b>.'],
            ['الـ LED <b>شبه موصل</b>، وضوءه على حسب <b>التيار</b> اللي بيعدي فيه.', 'كل pixel فيه <b>3 subpixels</b> (أحمر وأخضر وأزرق)، وكل واحد ليه LED.', 'من بعيد العين مش بتفصل بينهم، فبتشوف <b>خليط من التلات ألوان</b>.']),
          grow(), say('bulb', 'More current, more light. That is my whole secret.', 'تيار أكتر يعني نور أكتر. ده كل السر.')),

        pg(null, fig('cg-2-led', 'Mix a colour, then step back', 'اخلط لون وبعدها ارجع لورا')),

        pg(null,
          h2('Big screens and back lights', 'الشاشات الكبيرة والـ back light'),
          small('<b>LED pixel modules (slide figure):</b> on big street screens one pixel is a module of several red, green and blue LEDs. The drawing marks a module as 4 cm.', '<b>الـ LED pixel modules</b>: في شاشات الشوارع الكبيرة الـ pixel وحدة فيها كذا LED أحمر وأخضر وأزرق. والرسمة كاتبة 4 سم.'),
          small('<b>LED as a back light:</b> the slide "full array LED backlight" shows a plate of LEDs behind an LCD panel; "LCD backlight" shows long lamps. There the LEDs give the light and the <b>liquid crystal makes the picture</b>.', '<b>الـ LED كـ back light</b>: فيه سلايد فيها لوحة LEDs ورا شاشة LCD، وسلايد تانية فيها لمبات طويلة بدلها. ساعتها الـ LED بيدي الضوء والـ <b>liquid crystal هو اللي بيعمل الصورة</b>.'),
          small('<b>Properties on the slide:</b>', '<b>الخصائص في السلايد</b>:'),
          ul(['Transparent, flexible, can be vertically stacked', 'Excellent brightness, large viewing angle', 'Efficient: low power / low voltage', 'Fast: &lt; 1 microsecond', 'Can be made large or small', '<b>Tend to breakdown</b> (the only disadvantage)'],
            ['شفاف ومرن وممكن يتركب فوق بعضه', 'إضاءة ممتازة وزاوية رؤية كبيرة', 'موفر: طاقة وجهد قليل', 'سريع: أقل من 1 ميكروثانية', 'ممكن يتعمل كبير أو صغير', '<b>بيتعطل</b> (العيب الوحيد)'])),

        pg(null, wq('w-led', 'Finals 2025/2026, summer 2023/2024, 2022/2023', 'Explain how does LED monitor display pictures?', ['An LED monitor depends on an <b>array of light emitting diodes</b> that give <b>red, green and blue</b> light.', 'Each pixel has three subpixels: one red, one green and one blue LED.', 'An LED is a semiconductor device: more <b>current</b> gives stronger light.', 'The R, G and B values in the <b>frame buffer</b> control how strong each LED shines.', 'From a distance the eye sees <b>one mixed colour</b>. All the pixels together form the picture.', 'LEDs can also be the <b>back light</b> of an LCD panel.'], 'جه 3 مرات في الفاينال. ابدأ بجملة الـ array.')),

        pg(null, drill('d-led', [['q-l1', /What does LCD stand for/], ['q-l2', /characteristic of LCDs/], ['q-l3', /purpose of the polarizer/], ['q-l4', /responsible for generating the images displayed on an LCD/], ['q-l5', /common application of LCDs/], ['q-l6', /Which industry uses LCDs/], ['q-e1', /What does LED stand for/], ['q-e2', /advantage of LED displays/], ['q-e3', /benefits do LED displays provide/], ['q-e4', /Which industry uses LED displays/]])),

        pg(t('Plasma', 'الـ plasma'),
          h1('A million tiny tubes', 'مليون لمبة صغيرة'),
          small('Plasma panels are <b>basically fluorescent tubes</b>, <b>promising for large format displays</b>. How it works, in order:', 'شاشات الـ plasma <b>تقريبًا لمبات فلورسنت</b> صغيرة، و<b>مناسبة للشاشات الكبيرة</b>. وبتشتغل بالترتيب ده:'),
          ol(['A <b>high-voltage discharge excites a gas mixture (He, Xe)</b>.', 'Upon relaxation <b>UV light is emitted</b>.', 'The <b>UV light excites the phosphors</b>, which give visible light.'], ['<b>جهد عالي بيثير خليط غاز (He و Xe)</b>.', 'الغاز لما يهدى <b>بيطلع UV</b>.', 'الـ <b>UV بيثير الـ phosphors</b> فيطلع ضوء بنشوفه.']),
          small('Making light by UV that hits a phosphor is called <b>photoluminescence</b> ‡.', 'الضوء اللي بيطلع من UV بيخبط phosphor اسمه <b>photoluminescence</b> ‡.'),
          grow(),
          small('<b>Parts on the slides:</b> front and rear plate glass, <b>display electrodes</b> inside a dielectric layer, <b>address electrodes</b>, pixel barriers, magnesium oxide coating, and cells coated with <b>red, green or blue phosphor</b>.', '<b>المكونات في السلايدز</b>: زجاج أمامي وخلفي، و <b>display electrodes</b> جوه طبقة dielectric، و <b>address electrodes</b>، وحواجز بين الـ pixels، وطبقة magnesium oxide، وخلايا مدهونة <b>phosphor أحمر أو أخضر أو أزرق</b>.')),

        pg(null, fig('cg-2-plasma', 'Inside one cell', 'جوه خلية واحدة')),

        pg(null,
          html`<${Interview} title=${t('A Plasma Cell', 'خلية Plasma')} sub=${t('Honest answers (our interview)', 'إجابات صريحة (المقابلة من عندنا)')} lines=${A ? [['إحنا', 'إيه اللي حلو فيك؟'], ['هي', '<b>زاوية رؤية كبيرة</b>، و<b>مش محتاجة refresh</b>.'], ['إحنا', 'والعيوب؟'], ['هي', 'كفاءتي أقل من الـ CRT و<b>باخد طاقة أكتر</b>. والـ pixel بتاعي كبير، <b>حوالي 1 مم</b> والـ CRT 0.2 مم. و<b>الأيونات بتضعف الـ phosphors</b>.'], ['إحنا', 'وجواكي أنهي غاز؟'], ['هي', 'غاز خامل. السلايد كاتب helium و xenon.']] : [['We', 'What is good about you?'], ['It', 'A <b>large viewing angle</b>, and <b>no refresh required</b>.'], ['We', 'And the bad points?'], ['It', 'I am less efficient than CRTs and use <b>more power</b>. My pixels are large, <b>about 1 mm</b> compared to 0.2 mm for a CRT. And <b>the ion flood reduces the phosphors</b>.'], ['We', 'Which gas is inside you?'], ['It', 'A noble gas. The slide names helium and xenon.']]} />`,
          grow(),
          watch('The MCQ sheet offers neon, xenon and argon with "All of the above". All three are noble gases used in plasma panels ‡, so <b>that</b> is the answer.', 'شيت الـ MCQ فيه neon و xenon و argon مع "All of the above". التلاتة غازات خاملة بتستخدم في الـ plasma ‡، فالإجابة <b>الكل</b>.')),

        pg(null, drill('d-pl', [['q-p1', /primary technology used in plasma/], ['q-p2', /characteristic of plasma displays/], ['q-p3', /an advantage of plasma displays/], ['q-p4', /Which industry uses plasma/], ['q-p5', /process by which plasma displays/], ['q-p6', /gases is commonly used in plasma/], ['q-p7', /disadvantage of plasma/]])),

        pg(null,
          html`<${Dumb} qa=${A ? [['سؤال في الشيت: مين من مكونات الـ plasma panel؟ وفيه phosphor coating و address electrodes مع بعض!', 'السلايدز فيها الاتنين، والشيت مفيهوش إجابة مطبوعة. الأضمن <b>address electrodes</b>، لأن الـ CRT كمان فيه phosphor.'], ['وسؤال الـ characteristic فيه high power consumption و wide viewing angles!', 'الاتنين برضه في السلايدز. الأحسن <b>wide viewing angles</b>، لأن الطاقة ليها سؤال لوحدها عن العيوب. ولو جالك في الامتحان اسأل الدكاترة.']] : [['The sheet asks for a component of a plasma panel, with both "phosphor coating" and "address electrodes" as choices!', 'The slides show both, and the sheet has no printed key. <b>Address electrodes</b> is the safer choice, because a CRT also has phosphor.'], ['And the "characteristic" question has both "high power consumption" and "wide viewing angles"!', 'The slides support both again. <b>Wide viewing angles</b> is better, because the sheet asks for high power separately, as the disadvantage. In an exam, ask the doctors.']]} />`),

        pg(t('OLED', 'الـ OLED'),
          h1('Plastic that glows', 'بلاستيك بينور'),
          def('<b>OLED = Organic Light Emitting Diode.</b> Its <b>function is similar to a semiconductor LED</b>, with a <b>thin-film polymer construction</b> and potentially simpler processing.', 'الـ <b>OLED</b>: اختصار <bdi dir="ltr"><b>Organic Light Emitting Diode</b></bdi>. <b>شغلها زي الـ LED العادي</b>، بس <b>طبقات رقيقة من polymer</b>، وتصنيعها ممكن يبقى أبسط.'),
          small('<b>Layers, top to bottom:</b> cathode, <b>emissive layer</b>, <b>conductive layer</b> (both organic molecules or polymers), anode, substrate.', '<b>الطبقات من فوق لتحت</b>: الـ cathode، والـ <b>emissive layer</b>، والـ <b>conductive layer</b> (الاتنين organic molecules أو polymers)، والـ anode، والـ substrate.'),
          ol(['Current flows from the cathode to the anode through the organic layers: it <b>gives electrons to the emissive layer</b> and removes electrons from the conductive layer.', 'This leaves <b>holes</b> in the conductive layer.', 'The holes jump to the emissive layer and <b>recombine with the electrons</b>, which release their extra energy as <b>light</b>.'],
            ['التيار بيمشي من الـ cathode للـ anode في الطبقات: <b>بيدي إلكترونات للـ emissive layer</b> وبياخد إلكترونات من الـ conductive layer.', 'فبيتكون <b>holes</b> في الـ conductive layer.', 'الـ holes بتنط للـ emissive layer و<b>تتحد مع الإلكترونات</b>، والطاقة الزيادة بتطلع <b>ضوء</b>.']),
          grow(), hand('Sheet 2: "Explain how OLED displays pictures." This page is the answer.', 'شيت 2 بيسأل الـ OLED بتعرض الصورة إزاي. والصفحة دي هي الإجابة.')),

        pg(null, fig('cg-2-oled', 'Electron meets hole', 'إلكترون بيقابل hole')),

        pg(null,
          h2('More about OLED', 'كمان عن الـ OLED'),
          small('<b>The doctors\' answer also says:</b> "the display of the future"; organic light-emitting molecules are laid as a <b>thin film through vapor sublimation in a vacuum</b>; the emissive layers are <b>doped with fluorescent molecules to create color</b>.', '<b>إجابة الدكاترة فيها كمان</b>: شاشة المستقبل، والمواد الـ organic بتتحط <b>غشاء رقيق بالـ vapor sublimation في vacuum</b>، والـ emissive layers <b>بيضيفوا لها جزيئات فلورية عشان الألوان</b>.'),
          small('<b>The other drawing on the slides:</b> metal cathode, electron transport layer, organic emitters (red, green, blue), hole injection layer, ITO anode, cover glass. The light leaves through the transparent anode and the glass.', '<b>الرسمة التانية في السلايدز</b>: الـ metal cathode، والـ electron transport layer، والـ organic emitters بتلات ألوان، والـ hole injection layer، والـ ITO anode، والـ cover glass. والضوء بيخرج من الـ anode الشفاف والزجاج.'),
          small('<b>Against LCD:</b> it <b>emits its own light</b>, no back light. MCQ sheet: faster response time, improved colour accuracy, increased brightness, reduced power consumption ‡.', '<b>الفرق عن الـ LCD</b>: <b>بتنور بنفسها</b> من غير back light. وشيت الـ MCQ بيقول: استجابة أسرع، وألوان أدق، وإضاءة أعلى، وطاقة أقل ‡.'),
          grow(),
          watch('TN (Twisted Nematic), IPS (In-Plane Switching) and VA (Vertical Alignment) are all <b>LCD</b> types: liquid crystal, not organic ‡.', 'الـ TN والـ IPS والـ VA كلهم أنواع <b>LCD</b>: يعني liquid crystal مش organic ‡.')),

        pg(null, drill('d-ol', [['q-o1', /What does OLED stand for/], ['q-o2', /uses a layer of organic material/], ['q-o3', /characteristic of OLED displays/], ['q-o4', /advantage of OLED displays over LCDs/], ['q-o5', /benefits do OLED displays provide/], ['q-o6', /Which industry uses OLED displays/]])),

        pg(t('The four side by side', 'الأربعة جنب بعض'),
          h2('Four panels, one table', 'أربع شاشات في جدول'),
          tb('58px 1fr 84px 1fr', [['', ['Light', 'الضوء'], ['Slide class', 'في السلايد'], ['Remember', 'افتكر']], ['LCD', ['back light', 'من الـ back light'], 'non-emissive', ['polarizers, most energy in the back light', 'الـ polarizers، ومعظم الطاقة للـ back light']], ['LED', ['diodes', 'من الـ diodes'], 'non-emissive', ['bright, fast, low power', 'منور وسريع وموفر']], ['Plasma', ['UV on phosphor', 'الـ UV على phosphor'], 'emissive', ['wide angle, more power', 'زاوية واسعة وطاقة أكتر']], ['OLED', ['organic layer', 'من طبقة organic'], 'emissive', ['thin film, no back light', 'غشاء رقيق من غير back light']]]),
          pre(['LCD  Liquid Crystal Display', 'LED  Light Emitting Diode', 'PDP  Plasma Display Panel', 'OLED Organic Light Emitting Diode'])),


        pg(null, pencil(t('Who makes the picture?', 'مين بيعمل الصورة؟'), 'Match each display with its mechanism.', 'وصّل كل شاشة بطريقة شغلها.'),
          html`<${Match} id="m-pan" left=${['LCD', 'LED', 'Plasma', 'OLED', 'CRT']} right=${A ? ['الـ UV بيخبط phosphor', 'شعاع إلكترونات بيخبط phosphor', 'الـ holes بتتحد مع الإلكترونات', 'الـ crystals بتلف الضوء أو تسيبه', 'تيار في 3 diodes لكل pixel'] : ['UV light hits a phosphor', 'An electron beam hits a phosphor', 'Holes recombine with electrons', 'Crystals twist the light, or do not', 'Current in 3 diodes per pixel']} answer=${[3, 4, 0, 2, 1]} />`,
          grow(),
          small('<b>Uses in the MCQ sheet:</b> TVs, monitors, phones, smartwatches = <b>consumer electronics</b>. Medical imaging equipment and patient monitors = <b>medical devices</b>.', '<b>الاستخدامات في الشيت</b>: التلفزيونات والشاشات والموبايلات والساعات تبع <b>consumer electronics</b>. وأجهزة الأشعة ومتابعة المرضى تبع <b>medical devices</b>.')),

        pg(t('Book: printers and cameras', 'الكتاب: طابعات وكاميرات'),
          h1('Rasters on paper, rasters from light', 'الـ raster على الورق ومن الضوء'),
          tb('66px 1fr', [['Output', ['<b>transmissive</b> display (LCD), <b>emissive</b> display (LED), <b>binary</b> hardcopy (ink-jet), <b>continuous tone</b> hardcopy (dye sublimation)', 'شاشة <b>transmissive</b> (LCD) و <b>emissive</b> (LED)، وطابعة <b>binary</b> (ink-jet) و <b>continuous tone</b> (dye sublimation)']], ['Input', ['<b>2D array sensor</b> (digital camera), <b>1D array sensor</b> (flatbed scanner)', 'حساس <b>2D</b> (كاميرا رقمية)، وحساس <b>1D</b> (flatbed scanner)']]], { nohead: true }),
          small('<b>Ink-jet = binary:</b> at each grid point there is a drop or no drop, no shades between. A <b>thermal dye transfer</b> printer is a continuous tone device.', 'الـ <b>ink-jet طابعة binary</b>: يا فيه نقطة حبر يا مفيش. والـ <b>thermal dye transfer</b> بتدي درجات مستمرة.'),
          small('<b>Printer resolution is a density:</b> <b>ppi</b> = pixels per inch (continuous tone), <b>dpi</b> = dots per inch (binary). Ink-jets need a much finer grid, for sharp edges and for <b>halftones</b> (dot patterns that look like shades).', '<b>دقة الطابعة كثافة</b>: الـ <b>ppi</b> يعني pixels في البوصة (continuous tone)، والـ <b>dpi</b> يعني dots في البوصة (binary). والـ ink-jet محتاج شبكة أدق عشان الحواف والـ <b>halftones</b> (نقط بتبان كأنها درجات).')),

        pg(null,
          h2('Cameras and scanners', 'الكاميرات والـ scanners'),
          small('<b>Digital camera:</b> the sensor is a <b>CCD</b> (charge-coupled device) or <b>CMOS</b>. A <b>mosaic</b> of colour filters lets each pixel see only red, green or blue; <b>demosaicking</b> fills in the missing values.', '<b>الكاميرا الرقمية</b>: الحساس <b>CCD</b> أو <b>CMOS</b>. وعليه <b>mosaic</b> فلاتر، فكل pixel بيشوف أحمر أو أخضر أو أزرق بس. والـ <b>demosaicking</b> بيكمل القيم الناقصة.'),
          pre(['3000 x 2000 = 6,000,000', '            = 6 megapixels']),
          small('<b>Flatbed scanner:</b> a <b>1D array sweeps across the page</b>. A colour scanner has a 3 x n<sub>x</sub> array, with rows covered by red, green and blue filters.', 'الـ <b>flatbed scanner</b>: <b>صف حساسات 1D بيمشي على الورقة</b>. والملون فيه <bdi dir="ltr">3 x n<sub>x</sub></bdi> حساس، والصفوف عليها فلاتر أحمر وأخضر وأزرق.'),
          small('<b>Display resolution (book):</b> 1920 x 1200 = <b>2,304,000</b> pixels in 1920 columns and 1200 rows.', '<b>مثال الكتاب</b>: شاشة <bdi dir="ltr">1920 x 1200</bdi> فيها <b>2,304,000</b> pixel في 1920 عمود و 1200 صف.'),
          grow(), say('cam', 'I guess two of my three colours. Nobody notices.', 'أنا بخمن لونين من كل تلاتة. ومحدش بياخد باله.')),

        pg(t('Book: pixel values', 'الكتاب: قيم الـ pixels'),
          h1('How many bits for a colour?', 'كام bit للون؟'),
          tb('1fr 1.2fr', [[['Format', 'الشكل'], ['Used for', 'بيستخدم في']], ['1-bit grayscale', ['text', 'النصوص']], [['8-bit RGB (24 per pixel)', '<bdi dir="ltr">8-bit RGB (24)</bdi>'], ['web, photos', 'الويب والصور']], [['16-bit RGB (48 per pixel)', '<bdi dir="ltr">16-bit RGB (48)</bdi>'], ['professional work', 'شغل المحترفين']], ['16-bit grayscale', ['medical imaging', 'الأشعة الطبية']], ['32-bit floating point RGB', ['HDR work', 'شغل الـ HDR']]]),
          small('<b>HDR</b> images use floating point; <b>LDR</b> images use integers. An 8-bit channel stores 0 to 255, meaning 0, 1/255, 2/255 ... 1.', 'صور الـ <b>HDR</b> بـ floating point، والـ <b>LDR</b> بـ integers. والقناة الـ 8 bit بتخزن من 0 لـ 255، ومعناها <bdi dir="ltr">0, 1/255, 2/255 ... 1</bdi>.'),
          small('<b>Also used:</b> 8 or 10 bits per colour (24 - 30 per pixel) for display interfaces; 12 to 14 bits (36 - 42) for raw camera images; 16-bit "half precision" for HDR and real-time rendering.', '<b>وفيه كمان</b>: من 8 لـ 10 bits للون (من 24 لـ 30 للـ pixel) في توصيل الشاشات، ومن 12 لـ 14 (من 36 لـ 42) لصور الكاميرا الخام، و 16-bit half precision للـ HDR والـ real-time rendering.')),

        pg(null,
          h2('Too few bits, too many bytes', 'لما الـ bits تقل والـ bytes تزيد'),
          small('<b>Two artifacts of using fewer bits:</b>', '<b>عيبين بيظهروا لما نقلل الـ bits</b>:'),
          ul(['<b>Clipping:</b> values brighter than the maximum are cut to the maximum.', '<b>Quantization artifacts or banding:</b> rounding makes visible jumps in intensity or colour.'], ['الـ <b>clipping</b>: أي قيمة أفتح من الأقصى بتتقص للأقصى.', 'الـ <b>quantization artifacts أو banding</b>: التقريب بيعمل قفزات باينة في الإضاءة أو اللون.']),
          small('<b>Storage:</b> one million pixels with 8 bits for each of R, G and B: about <b>3 megabytes</b> raw. Ten megapixels in 32-bit floating point RGB: about <b>115 MB</b>. That is why files are compressed.', '<b>الحجم</b>: مليون pixel بـ 8 bits لكل لون حوالي <b>3 ميجابايت</b>. و 10 ميجابكسل بـ 32-bit floating point حوالي <b>115 ميجا</b>. عشان كده بنضغط الملفات.'),
          tb('54px 1fr', [['jpeg', ['<b>lossy</b>, good for natural images', '<b>lossy</b>، مناسب للصور الطبيعية']], ['tiff', ['binary images, or losslessly compressed', 'صور binary أو مضغوطة lossless']], ['ppm', ['very simple, lossless, <b>uncompressed</b>', 'بسيط جدًا و lossless و<b>من غير ضغط</b>']], ['png', ['a set of <b>lossless</b> formats', 'مجموعة أشكال <b>lossless</b>']]], { nohead: true }),
          grow(), small('<b>Lossless</b> keeps everything; <b>lossy</b> loses some information for good.', 'الـ <b>lossless</b> مبيضيعش حاجة، والـ <b>lossy</b> بيضيع جزء ومش بيرجع.')),

        pg(t('Book: gamma and alpha', 'الكتاب: الـ gamma والـ alpha'),
          h2('Gamma, RGB and alpha', 'الـ gamma والـ RGB والـ alpha'),
          small('<b>Gamma:</b> monitors are <b>non-linear</b> with respect to input. a = pixel value from 0 to 1. The values 0 and 1 never change.', 'الـ <b>gamma</b>: الشاشة <b>مش خطية</b> مع القيمة الداخلة. الـ a قيمة الـ pixel من صفر لواحد. والصفر والواحد مش بيتغيروا.'),
          pre(['shown = max x a^gamma', '0.5^2 = 0.25 of the maximum']),
          small('<b>RGB additive mixing:</b> red + green = yellow, green + blue = cyan, blue + red = magenta, all three = white. Black is (0,0,0), white is (1,1,1).', '<b>خلط الضوء</b>: أحمر مع أخضر أصفر، وأخضر مع أزرق cyan، وأزرق مع أحمر magenta، والتلاتة أبيض. الأسود <bdi dir="ltr">(0,0,0)</bdi> والأبيض <bdi dir="ltr">(1,1,1)</bdi>.'),
          small('<b>Alpha compositing:</b> α is the <b>fraction of the pixel covered by the foreground</b>.', 'الـ <b>alpha compositing</b>: الـ α <b>نسبة الـ pixel اللي الـ foreground مغطيها</b>.'),
          pre(['c = α cf + (1 - α) cb']),
          small('α = 1 is <b>opaque</b>, α = 0 is <b>fully transparent</b>. Stored as a separate <b>alpha mask</b>, or as a fourth channel (<b>RGBA</b>): 4 x 8 = 32 bits per pixel.', 'لو α بواحد يبقى <b>opaque</b>، ولو بصفر <b>شفاف خالص</b>. وبتتخزن <b>alpha mask</b> لوحدها، أو قناة رابعة (<b>RGBA</b>): يعني <bdi dir="ltr">4 x 8 = 32</bdi> bits لكل pixel.')),

        pg(null,
          h2('Try the two formulas', 'جرّب المعادلتين'),
          html`<${Mixer} />`,
          grow(),
          watch('The foreground blocks the fraction <b>α</b> of the background light and lets 1 - α through ‡. The book prints (1 - α) here, against its own formula ‡.', 'الـ foreground بيمنع نسبة <b>α</b> من ضوء الخلفية ويعدي الباقي ‡. الكتاب كاتب إنه بيمنع الباقي، وده مش ماشي مع معادلته ‡.')),

        pg(t('Bullet points', 'الخلاصة'),
          html`<${Bullets} items=${A ? ['الـ analog محتاج A/D، والـ digital لأ.', 'الـ <b>video monitor</b> هو جهاز الإخراج الأساسي.', 'ترتيب الـ CRT: الـ gun، والـ grid، والـ focusing، والـ deflection، والـ phosphor.', 'الـ raster بيخزن كل pixel. والـ random بيخزن أطراف الخطوط، وللخطوط بس.', 'الـ persistence: الزمن لحد <b>العُشر</b>. لو قليل محتاج refresh أعلى.', 'الـ shadow mask مع الـ raster scan.', 'الـ bytes: العرض في الارتفاع في الـ depth على 8.', 'الـ LCD: لفة 90 يبقى ON، ومن غير لفة OFF.', 'الـ LED: مصفوفة diodes أحمر وأخضر وأزرق.', 'الـ plasma: جهد، وبعده UV، وبعده phosphor.', 'الـ OLED: الـ holes بتتحد مع الإلكترونات فيطلع ضوء.'] : ['Analog devices need an A/D converter; digital ones do not.', 'The <b>video monitor</b> is the primary output device.', 'CRT order: gun, control grid, focusing, deflection, phosphor.', 'Raster stores every pixel. Random stores only end points, and only draws lines.', 'Persistence: time to fall to <b>one-tenth</b>. Low persistence needs a higher refresh rate.', 'Shadow mask goes with raster scan.', 'Bytes = width x height x depth / 8.', 'LCD: twisted 90 = ON, not twisted = OFF.', 'LED: an array of red, green and blue diodes.', 'Plasma: voltage, UV, phosphor, visible light.', 'OLED: holes recombine with electrons and give light.']} />`),

        pg(null, grow(),
          html`<div className="hf-end hf-in"><${H1}>${t('End of Chapter 2', 'نهاية الفصل 2')}</${H1}>
            <p className="hf-p">${X('Write the LCD and LED answers once from memory. Then test yourself:', 'اكتب إجابة الـ LCD والـ LED مرة من دماغك. وبعدها اختبر نفسك:')}</p>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [2], t: Date.now() } }}>${t('Quiz on this lecture', 'كويز على المحاضرة')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 2, cardFocus: null }}>${t('Flashcards', 'الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 2, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}></div>`,
          grow())
      ];
    }
  };
})();
