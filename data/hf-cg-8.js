// Head First chapter for Computer Graphics Lecture 8, Colour Models (built on hf.js), English + Egyptian Arabic, same pages in both.
// Every fact comes from the lecture's notes (‡ = added or corrected by us, as in the notes); analogies and scenes marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.cg = H.chapters.cg || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-cg8')) {
    const s = document.createElement('style'); s.id = 'hf-css-cg8';
    s.textContent = `
.hfb .hf-cg8-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-cg8-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); overflow-wrap:break-word; }
.hfb .hf-cg8-tb > span.h{ font:800 13px/1.25 var(--body); background:var(--hf-line); color:var(--paper); border-top:0; }
.hfb .hf-cg8-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-cg8-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-cg8-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-cg8-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); }
.hfb .hf-cg8-two > div.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 30%, transparent); }
.hfb .hf-cg8-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--ink); }
.hfb .hf-cg8-two p{ margin:0; font-size:13.5px; line-height:1.34; color:var(--ink); } .hf-ar .hf-cg8-two p{ line-height:1.55; }
.hfb .hf-cg8-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; counter-reset:cgx; }
.hfb .hf-cg8-ol li{ position:relative; padding-left:27px; font-size:14px; line-height:1.36; color:var(--ink); counter-increment:cgx; }
.hfb .hf-cg8-ol li::before{ content:counter(cgx); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-cg8-ol[dir="rtl"] li{ padding-left:0; padding-right:27px; line-height:1.55; } .hf-ar .hf-cg8-ol[dir="rtl"] li::before{ left:auto; right:0; top:2px; }
.hfb .hf-cg8-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:6px; background:var(--paper); }
.hfb .hf-cg8-fb{ margin:0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:38px; } .hf-ar .hf-cg8-fb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-cg8-pre{ margin:0; font:600 13px/1.45 var(--mono); white-space:pre; color:var(--ink); background:var(--hf-grey); padding:7px 9px; border-radius:6px; overflow:hidden; text-align:left; direction:ltr; }
.hfb .hf-cg8-sw{ border:1.5px solid var(--hf-line); border-radius:7px; display:grid; place-items:center; text-align:center; font:700 13px/1.3 var(--mono); min-height:34px; padding:3px 5px; }
.hfb .hf-cg8-row{ display:grid; gap:6px; }
.hfb .hf-cg8-rg{ display:grid; grid-template-columns:20px minmax(0,1fr) 34px; gap:8px; align-items:center; min-height:30px; font:700 14px/1 var(--mono); color:var(--ink); }
.hfb .hf-cg8-rg input{ width:100%; margin:0; accent-color:var(--hf-k); min-height:28px; }
.hfb .hf-cg8-px{ display:grid; grid-template-columns:repeat(4,1fr); gap:3px; }
.hfb .hf-cg8-px button{ height:32px; border:1.5px solid var(--hf-line); border-radius:4px; font:700 14px/1 var(--mono); cursor:pointer; padding:0; background:var(--paper); color:var(--ink); }
.hfb .hf-cg8-px button[aria-pressed="true"]{ outline:3px solid var(--hf-k); outline-offset:-1px; }
.hfb .hf-cg8-map{ display:grid; gap:3px; } .hfb .hf-cg8-map > div{ display:grid; grid-template-columns:22px 1fr 26px; gap:5px; align-items:center; font:600 13px/1.2 var(--mono); padding:3px 5px; border-radius:5px; color:var(--ink); }
.hfb .hf-cg8-map > div.sel{ background:color-mix(in srgb, var(--hf-k) 22%, var(--paper)); font-weight:800; } .hfb .hf-cg8-map i{ display:block; height:18px; border:1px solid var(--hf-line); border-radius:3px; }
`;
    document.head.appendChild(s);
  }

  // colours are computed here, so the book needs nothing from the visuals file
  const css = c => 'rgb(' + c.map(v => Math.round(v * 255)).join(',') + ')', on = c => 0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2] > 0.5 ? '#111' : '#fff';
  const r2 = v => String(Math.round(v * 100) / 100), tri = c => '(' + c.map(r2).join(', ') + ')';
  const Sw = ({ c, children, h }) => html`<div className="hf-cg8-sw" dir="ltr" style=${{ background: css(c), color: on(c), minHeight: h ? h + 'px' : null }}>${children}</div>`;
  const Swatches = ({ items, h }) => html`<div className="hf-cg8-row hf-in" dir="ltr" style=${{ gridTemplateColumns: `repeat(${items.length}, minmax(0,1fr))` }}>${items.map(([n, c], i) => html`<${Sw} key=${i} c=${c} h=${h}><span>${n}</span></${Sw}>`)}</div>`;
  const Slide = ({ l, v, max, set, aria }) => html`<label className="hf-cg8-rg" dir="ltr"><span>${l}</span><input type="range" min="0" max=${max} value=${v} aria-label=${aria} onInput=${e => set(+e.target.value)} onChange=${() => {}} /><b>${v}</b></label>`;

  // from the tri-stimulus values to the point (x, y)
  function Xyz() {
    const [v, setV] = H.K.useSlot('xyz', [2, 3, 5]), s = v[0] + v[1] + v[2], n = v.map(x => r2(x / s));
    return html`<div className="hf-cg8-game hf-in">${['X', 'Y', 'Z'].map((l, k) => html`<${Slide} key=${l} l=${l} v=${v[k]} max="10" aria=${l + ' value'} set=${x => { const w = v.map((o, j) => j === k ? x : o); if (w[0] + w[1] + w[2]) setV(w); }} />`)}
      <pre className="hf-cg8-pre" dir="ltr">${`X + Y + Z = ${s}\nx = ${v[0]}/${s} = ${n[0]}\ny = ${v[1]}/${s} = ${n[1]}\nz = ${v[2]}/${s} = ${n[2]}\npoint (x, y) = (${n[0]}, ${n[1]})`}</pre></div>`;
  }

  // an indexed image: the number in the data matrix points to a row of the colour map (our tiny image)
  const DATA = [1, 1, 2, 2, 1, 3, 3, 2, 4, 3, 3, 4, 4, 4, 1, 1], MAP = [[0, 0, 1], [1, 1, 0], [1, 0, 0], [0, 0.5, 0]];
  function Indexed() {
    const ar = useAr(), [p, setP] = H.K.useSlot('idx', 5), [pic, setPic] = H.K.useSlot('idx:pic', false), k = DATA[p];
    return html`<div className="hf-cg8-game hf-in"><div className="hf-cg8-two" style=${{ gridTemplateColumns: '1.1fr 1fr' }} dir="ltr">
        <div><b className="t">Data matrix</b><div className="hf-cg8-px">${DATA.map((d, i) => html`<button key=${i} aria-pressed=${String(i === p)} aria-label=${'Pixel ' + (i + 1) + ', value ' + d} style=${pic ? { background: css(MAP[d - 1]), color: on(MAP[d - 1]) } : null} onClick=${() => setP(i)}>${d}</button>`)}</div></div>
        <div><b className="t">Colour map</b><div className="hf-cg8-map">${MAP.map((c, i) => html`<div key=${i} className=${i === k - 1 ? 'sel' : ''}><span>${i + 1}</span><span>${c.map(r2).join(' ')}</span><i style=${{ background: css(c) }}></i></div>`)}</div></div></div>
      <p className="hf-cg8-fb" style=${{ minHeight: '40px' }}>${H.K.T(ar ? 'القيمة <bdi dir="ltr">' + k + '</bdi> معناها: روح للصف رقم <bdi dir="ltr">' + k + '</bdi> في الـ map. اللون هناك <bdi dir="ltr">' + tri(MAP[k - 1]) + '</bdi>.' : 'The value ' + k + ' means: go to row ' + k + ' of the map. The colour there is ' + tri(MAP[k - 1]) + '.')}</p>
      <div className="hf-row"><button className="hf-btn solid" onClick=${() => setPic(!pic)}>${pic ? (ar ? 'ورّيني الأرقام بس' : 'Only the numbers') : (ar ? 'لوّن الصورة' : 'Colour the image')}</button></div></div>`;
  }

  // three RGB colours, find the inks (our numbers; the answers are computed)
  const ASKS = [[0.3, 1, 0.6], [1, 0.25, 0], [0.5, 0.5, 0.5]];
  function Inks() {
    const ar = useAr(), [open, setOpen] = H.K.useSlot('inks', []);
    return html`<div className="hf-cg8-row hf-in">${ASKS.map((c, i) => html`<div key=${i} className="hf-cg8-row" dir="ltr" style=${{ gridTemplateColumns: '1fr 1fr' }}><${Sw} c=${c} h=${46}><span>RGB<br />${tri(c)}</span></${Sw}>
      ${open.includes(i) ? html`<${Sw} c=${c} h=${46}><span>CMY<br />${tri(c.map(v => 1 - v))}</span></${Sw}>` : html`<button className="hf-btn" onClick=${() => setOpen(open.concat(i))}>${ar ? 'ورّيني الـ CMY' : 'Show the CMY'}</button>`}</div>`)}</div>`;
  }

  // the page helpers: every text is a pair, English then Egyptian Arabic
  function tools(K, kit) {
    const { Box, Reveal, T } = K, A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
    const small = (en, ar) => html`<${K.P} small=${true}>${X(en, ar)}</${K.P}>`;
    const box = (kind, en, ar, title) => html`<${Box} kind=${kind} title=${title}>${small(en, ar)}</${Box}>`;
    const OL = ({ items, ltr }) => html`<ol className="hf-cg8-ol hf-in" dir=${A && !ltr ? 'rtl' : 'ltr'}>${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
    return {
      A, t, X, small,
      pg: (sec, ...el) => ({ el: React.createElement(React.Fragment, null, ...el), sec }),
      h1: (en, ar) => html`<${K.H1}>${t(en, ar)}</${K.H1}>`, h2: (en, ar) => html`<${K.H2}>${t(en, ar)}</${K.H2}>`,
      p: (en, ar) => html`<${K.P}>${X(en, ar)}</${K.P}>`, def: (en, ar) => html`<${K.Def}>${X(en, ar)}</${K.Def}>`,
      hand: (en, ar, red) => html`<${K.Hand} red=${red}>${t(en, ar)}</${K.Hand}>`, grow: () => html`<${K.Grow} />`, gap: h => html`<${K.Gap} h=${h} />`,
      brain: (en, ar) => box('brain', en, ar), watch: (en, ar) => box('watch', en, ar), relax: (en, ar) => box('relax', en, ar), pencil: (title, en, ar) => box('pencil', en, ar, title),
      say: (who, en, ar, flip) => html`<${K.Talk} who=${who} flip=${!!flip}>${X(en, ar)}</${K.Talk}>`,
      ol: (en, ar) => html`<${OL} items=${A && ar ? ar : en} ltr=${!ar} />`, ul: (en, ar) => html`<${K.UL} items=${A ? ar : en} />`,
      tb: (cols, rows, o = {}) => html`<div className="hf-cg8-tb hf-in" dir=${o.ltr ? 'ltr' : null} style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${!o.nohead && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(Array.isArray(c) ? t(c[0], c[1]) : c)}</span>`))}</div>`,
      two: (a, b) => html`<div className="hf-cg8-two hf-in"><div className="k"><b className="t">${T(a[0])}</b><p>${X(a[1], a[2])}</p></div><div><b className="t">${T(b[0])}</b><p>${X(b[1], b[2])}</p></div></div>`,
      fig: (name, en, ar) => html`<${K.Fig} name=${name} head=${t(en, ar)} />`, pre: lines => html`<pre className="hf-cg8-pre hf-in" dir="ltr">${lines.join('\n')}</pre>`,
      // a written exam question: papers, the question, then a model answer to compare with (English, as in the exam)
      wq: (id, src, q, ans, hintAr) => html`<${Box} kind="exam"><div className="hf-mcq"><p className="src" dir="ltr">${src}</p><p className="q" dir="ltr">${T(q)}</p></div>
        <${Reveal} id=${id} label=${t('I wrote mine. Show a model answer', 'كتبت إجابتي. ورّيني إجابة نموذجية')}><${OL} items=${ans} ltr=${true} />${A && hintAr ? html`<${K.Gap} h=${5} />` : null}${A && hintAr ? html`<${K.P} small=${true}>${T(hintAr)}</${K.P}>` : null}</${Reveal}></${Box}>`,
      check: (id, q, en, ar) => html`<div><p className="hf-p small" dir="ltr"><b>${q}</b></p><${Reveal} id=${id}>${small(en, ar)}</${Reveal}></div>`,
      D: s => '<bdi dir="ltr">' + s + '</bdi>'
    };
  }

  H.chapters.cg[8] = {
    title: 'Colour Models', kicker: 'Chapter 8', run: 'colour models',
    ar: { title: 'الـ Colour Models', kicker: 'الفصل 8', run: 'موديلات الألوان' },
    pages(K, kit) {
      const { A, t, X, small, pg, h1, h2, p, def, hand, grow, gap, brain, watch, relax, pencil, say, ol, ul, tb, two, fig, pre, wq, check, D } = tools(K, kit);
      const { Gap, H1, Sort, Match, Bullets, Fireside, Chat, Go, P, Reveal } = K;
      const sw = (items, h) => html`<${Swatches} items=${items} h=${h} />`, ltr = s => '<span class="ltr">' + s + '</span>';
      const Rd = [1, 0, 0], Gn = [0, 1, 0], Bl = [0, 0, 1], Cy = [0, 1, 1], Mg = [1, 0, 1], Yl = [1, 1, 0], Wh = [1, 1, 1], Bk = [0, 0, 0];
      return [
        pg(t('Before we start', 'قبل ما نبدأ'),
          h2('Pixels need colours', 'البكسل محتاج لون'),
          small('We know how to choose pixels for lines, circles and windows. This chapter answers a new question: <b>which numbers do we write in a pixel</b> to get orange?', 'عرفنا نختار البكسلات بتاعة الخطوط والدواير والـ windows. الفصل ده بيجاوب سؤال جديد: <b>نكتب أنهي أرقام في البكسل</b> عشان يطلع برتقاني؟'),
          small('<b>The road:</b>', '<b>خريطة الفصل:</b>'),
          ol(['What a colour model is, and its two types', 'RGB, its cube and its 16.7 million colours', 'CMYK, the reflection of light, and why there is a K', 'Gamut, HSV and the colour pickers', 'RGB against CMYK', 'The extra topics of the course book'], ['يعني إيه color model، ونوعيه', 'الـ RGB والمكعب بتاعه و16.7 مليون لون', 'الـ CMYK وانعكاس الضوء، وليه فيه K', 'الـ gamut والـ HSV والـ color pickers', 'مقارنة RGB مع CMYK', 'الإضافات اللي في كتاب المادة']),
          grow(), hand('"Ours" = our example. ‡ = added or corrected by us.', 'كلمة "من عندنا" يعني مثال بتاعنا، وعلامة ‡ يعني إضافة أو تصحيح مننا.')),

        pg(t('What is a colour model?', 'يعني إيه color model؟'),
          html`<div className="hf-open hf-in"><div className="hf-chap"><span className="n">8</span><span className="t">${A ? html`الفصل التامن<br/>الألوان` : html`Chapter eight<br/>Colour models`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Is It Light, or Is It Ink?', 'ده ضوء ولا حبر؟')}</${H1}></div>`,
          say('cust', 'The poster was bright on my screen. Why is the print so dull?', 'البوستر كان فاقع على الشاشة. ليه المطبوع باهت كده؟'),
          say('bulb', 'I make colours by adding light. The printer has only ink.', 'أنا بعمل الألوان بإني أزوّد ضوء. والطابعة معندهاش غير حبر.', true),
          p('Two machines, two ways to make a colour. That is the whole chapter in one line.', 'جهازين، وطريقتين لعمل اللون. ده الفصل كله في سطر.'),
          grow(), hand('One written question in every final we have: 4 or 5 marks.', 'سؤال مقالي في كل فاينال عندنا، عليه 4 أو 5 درجات.')),

        pg(null,
          h1('The sentence to memorize', 'الجملة اللي تتحفظ'),
          def('<b>Colour model:</b> an <b>orderly system for creating a whole range of colours from a small set of primary colours</b>.', 'الـ <b>color model</b>: <b>نظام مرتب بنعمل بيه مجموعة كبيرة من الألوان من عدد صغير من الألوان الأساسية</b>.'),
          small('Three of the four exam questions begin with "What is the color model?". Then come the <b>two types</b>:', 'تلاتة من أربع أسئلة امتحان بيبدأوا بـ <bdi dir="ltr">"What is the color model?"</bdi>. وبعدها <b>النوعين</b>:'),
          two(['Additive', 'Uses <b>light</b> to display colour. What we perceive is the result of <b>transmitted light</b>.', 'بيستخدم <b>الضوء</b>. واللون اللي بنشوفه جاي من <b>ضوء نافذ</b> (transmitted).'], ['Subtractive', 'Uses <b>printing inks</b>. What we perceive is the result of <b>reflected light</b>.', 'بيستخدم <b>أحبار الطباعة</b>. واللون جاي من <b>ضوء منعكس</b> (reflected).']),
          grow(), brain('A red traffic light and a red book cover. Which red is transmitted, and which is reflected?', 'إشارة مرور حمرا وغلاف كتاب أحمر. أنهي أحمر نافذ وأنهي منعكس؟'),
          html`<${Reveal} id="r-tr">${small('The lamp sends light out: <b>transmitted</b>. The cover only sends back a part of the light that falls on it: <b>reflected</b>. (Our example)', 'اللمبة بتطلّع ضوء، يبقى <b>transmitted</b>. والغلاف بيرجّع جزء من الضوء اللي وقع عليه، يبقى <b>reflected</b>. (مثال من عندنا)')}</${Reveal}>`),

        pg(null,
          h2('The two most common models', 'أشهر اتنين'),
          small('There are several established models in computer graphics. Two are the most common: <b>RGB</b> and <b>CMYK</b>.', 'فيه كذا model معروف في الـ computer graphics، وأشهرهم اتنين: <b>RGB</b> و <b>CMYK</b>.'),
          tb('96px 1fr 1fr', [['', 'Additive', 'Subtractive'], [['Uses', 'بيستخدم'], ['light', 'الضوء'], ['printing inks', 'أحبار الطباعة']], [['Colours come from', 'اللون جاي من'], ['transmitted light', 'ضوء نافذ'], ['reflected light', 'ضوء منعكس']], [['Example', 'المثال'], 'RGB', 'CMYK'], [['Letters', 'الحروف'], 'Red, Green, Blue', 'Cyan, Magenta, Yellow, Black'], [['Used for', 'لإيه'], ['computer display', 'شاشات الكمبيوتر'], ['printing', 'الطباعة']]]),
          small('<b>The figure of the slide</b> has two sets of three overlapping circles. The centre is <b>white</b> in the additive set and <b>dark, ideally black</b>, in the subtractive set.', '<b>رسمة الـ slide</b> فيها مجموعتين، كل واحدة تلات دواير متداخلة. النص <b>أبيض</b> في الـ additive، و<b>غامق والمفروض أسود</b> في الـ subtractive.'),
          grow(), hand('Turn the page and build both figures.', 'اقلب الصفحة وابني الرسمتين بنفسك.')),

        pg(null, fig('cg-8-mix', 'Three lamps, or three inks', 'تلات لمبات ولا تلات أحبار')),

        pg(null, pencil(t('Light or ink?', 'ضوء ولا حبر؟'), 'L = additive (light), I = subtractive (ink).', 'اختار L لو additive (ضوء) و I لو subtractive (حبر).'),
          html`<${Sort} id="s-li" bins=${[['L', 'Additive'], ['I', 'Subtractive']]} items=${[[t('Computer display', 'شاشة كمبيوتر'), 0], [t('Reflected light', 'ضوء منعكس'), 1], [t('Offset printing', 'طباعة offset'), 1], [t('All primaries give white', 'كل الألوان الأساسية تدي أبيض'), 0], [t('The start is a white paper', 'البداية ورقة بيضا'), 1], [t('Transmitted light', 'ضوء نافذ'), 0], [t('All primaries give black', 'كل الألوان الأساسية تدي أسود'), 1]]} />`),

        pg(t('RGB', 'الـ RGB'),
          h1('Meet RGB', 'اتعرف على الـ RGB'),
          def('<b>RGB</b> is an <b>additive</b> colour model for <b>computer displays</b>. It uses <b>light</b> to display colour, and its colours result from <b>transmitted light</b>. The primary colours are <b>red, green and blue</b>.', 'الـ <b>RGB</b> موديل <b>additive</b> لـ <b>شاشات الكمبيوتر</b>. بيستخدم <b>الضوء</b>، وألوانه جاية من <b>ضوء نافذ</b>. وألوانه الأساسية <b>أحمر وأخضر وأزرق</b>.'),
          sw([['R', Rd], ['G', Gn], ['B', Bl]], 40),
          small('<b>Red + Green + Blue = White.</b> No light at all gives <b>black</b>.', 'التلاتة مع بعض بيدوا <b>أبيض</b>، ومن غير ضوء خالص بيطلع <b>أسود</b>.'),
          small('Each light can be <b>dimmed</b>, from fully off (0) to fully on (1). The mixtures give all the colours the monitor can show (course book).', 'وكل ضوء ممكن <b>نخفته</b> من مطفي (0) لكامل (1). ومن الخلط بتطلع كل الألوان اللي الشاشة تقدر تعرضها (من كتاب المادة).'),
          grow(), say('bulb', 'Dim my green to half and red + green becomes orange.', 'خفّت الأخضر للنص، والأحمر معاه هيبقى برتقاني.')),

        pg(null,
          h2('Where two lights meet', 'لما ضوئين يتقابلوا'),
          small('Two primaries overlap, and we see a <b>new colour</b>:', 'لونين أساسيين بيتداخلوا فيطلع <b>لون جديد</b>:'),
          sw([['G + B', Cy], ['R + B', Mg], ['R + G', Yl]], 40),
          tb('86px 78px 1fr', [[['Lights', 'الضوء'], ['Colour', 'اللون'], ['On the slide', 'وصف الـ slide']], ['G + B', 'cyan', 'a greenish blue'], ['R + B', 'magenta', 'a bluish red'], ['R + G', 'yellow', 'a bright yellow']], { ltr: true }),
          watch('The slide prints "<b>blushed</b> red" for magenta. It means <b>bluish</b> red: red with blue in it.', 'الـ slide كاتب على الـ magenta كلمة <b>blushed</b> red. وقصده <b>bluish</b>، يعني أحمر داخل فيه أزرق.'),
          grow(), hand('These three are the primaries of the printer. Remember them.', 'التلاتة دول هما الألوان الأساسية للطابعة. افتكرهم.')),

        pg(null,
          h2('Inside the monitor, and inside the camera', 'جوه الشاشة وجوه الكاميرا'),
          small('From the course book:', 'من كتاب المادة:'),
          two(['Showing', 'An RGB image consists of <b>3 component images</b>, one for each primary colour. They combine on the <b>phosphor screen</b> into one composite colour image.', 'صورة الـ RGB عبارة عن <b>3 صور</b>، واحدة لكل لون أساسي. وبيتجمعوا على <b>شاشة الفوسفور</b> فتطلع صورة ملونة واحدة.'], ['Acquiring', 'The reverse: <b>3 filters</b>, sensitive to red, green and blue.', 'التصوير هو العكس: <b>3 filters</b>، حساسين للأحمر والأخضر والأزرق.']),
          say('cam', 'I take one scene through three filters and get three grey pictures.', 'بصوّر المشهد من تلات فلاتر، فيطلعلي تلات صور رمادي.'),
          say('dev', 'And the screen adds them again. Same numbers, other direction.', 'والشاشة بتجمعهم تاني. نفس الأرقام بس بالعكس.', true)),

        pg(t('The RGB cube', 'مكعب الـ RGB'),
          h1('Every colour has an address', 'كل لون ليه عنوان'),
          small('R, G and B are <b>three axes</b>, each from 0 to 1. Any RGB colour is a <b>point in the cube</b>. The 8 corners:', 'الـ R والـ G والـ B <b>تلات محاور</b>، كل واحد من 0 لـ 1. وأي لون هو <b>نقطة جوه المكعب</b>. والأركان الـ 8:'),
          tb('1fr 1fr 1fr 1fr', [['Colour', '(R,G,B)', 'Colour', '(R,G,B)'], ['black', '(0,0,0)', 'white', '(1,1,1)'], ['red', '(1,0,0)', 'cyan', '(0,1,1)'], ['green', '(0,1,0)', 'magenta', '(1,0,1)'], ['blue', '(0,0,1)', 'yellow', '(1,1,0)']], { ltr: true }),
          small('<b>Each row is a pair of opposite corners</b>: complementary colours. Their coordinates add up to (1,1,1): red and cyan, green and magenta, blue and yellow.', '<b>كل صف فيه ركنين متقابلين</b>، يعني لونين مكملين لبعض. ومجموع إحداثياتهم أبيض <bdi dir="ltr">(1,1,1)</bdi>: الأحمر مع الـ cyan، والأخضر مع الـ magenta، والأزرق مع الأصفر.'),
          small('<b>Grey scale:</b> the dotted diagonal from black to white. On it <b>R = G = B</b>.', 'الـ <b>grey scale</b>: القطر المنقط من الأسود للأبيض، وعليه <bdi dir="ltr"><b>R = G = B</b></bdi>.')),

        pg(null, fig('cg-8-cube', 'Walk from black to white', 'امشي من الأسود للأبيض')),

        pg(null,
          h1('How many colours?', 'كام لون؟'),
          small('Usually <b>one byte for each component</b>: an integer from 0 to 255, so <b>256 levels</b> each.', 'المعتاد <b>byte لكل مكون</b>: رقم صحيح من 0 لـ 255، يعني <b>256 درجة</b> لكل لون.'),
          html`<${K.Def}>${X("<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msup><mn>2</mn><mn>8</mn></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mn>3</mn></msup><mo>=</mo><msup><mn>2</mn><mn>24</mn></msup></mrow></math>", "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><msup><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msup><mn>2</mn><mn>8</mn></msup><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mn>3</mn></msup><mo>=</mo><msup><mn>2</mn><mn>24</mn></msup></mrow></math>")}${X("<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mo>=</mo><mn>16,777,216</mn></mrow></math>", "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mo>=</mo><mn>16,777,216</mn></mrow></math>")}</${K.Def}>`,
          def('<b>Pixel depth:</b> the <b>number of bits used to represent each pixel</b> in RGB space.', 'الـ <b>pixel depth</b>: <b>عدد الـ bits اللي بتمثل كل بكسل</b> في الـ RGB.'),
          small('Three bytes give 24 bits: "<b>24-bit colour</b>".', 'تلاتة bytes يعني 24 bits، واسمه <b>24-bit color</b>.'),
          grow(), watch('Multiply the levels, do not add them. 256 + 256 + 256 = 768 is the classic wrong answer.', 'اضرب الدرجات ومتجمعهاش. الرقم 768 (جمع التلاتة) هو الغلطة المشهورة.')),

        pg(null, fig('cg-8-levels', 'Where does 16,777,216 come from?', 'الرقم ده جه منين؟')),

        pg(t('Exam: RGB', 'امتحان: الـ RGB'), wq('w-rgb', 'Final 2025/2026, 5 marks', 'What is the color model? State the main properties of the RGB color model.', ['<b>Colour model:</b> an orderly system for creating a whole range of colours from a small set of primary colours.', '<b>Additive:</b> uses light; colours come from transmitted light. For computer displays.', 'Primaries: red, green, blue. All three = white; no light = black.', 'G + B = cyan, R + B = magenta, R + G = yellow.', 'A cube: black (0,0,0), white (1,1,1), greys on the diagonal between them.', '8 bits each: 2<sup>24</sup> = 16,777,216 colours, 24 bits per pixel.'], 'التعريف الأول، وبعده الخصائص نقط. ارسم المكعب لو فيه وقت.')),

        pg(null, wq('w-typ', 'Final 2023/2024, 5 marks', 'What is the color model? State its types and explain RGB model.', ['<b>Definition</b>, the same sentence.', '<b>Additive:</b> light, transmitted light. Example: RGB.', '<b>Subtractive:</b> printing inks, reflected light. Example: CMYK.', '<b>RGB:</b> additive, primaries red, green and blue, for computer displays.', 'R + G + B = white, no light = black; two primaries give cyan, magenta or yellow.', 'Cube with the grey diagonal; 256 levels each, 16,777,216 colours.'], 'السؤال فيه تلات أجزاء: تعريف، ونوعين، وشرح. اكتب التلاتة.')),

        pg(t('CMYK', 'الـ CMYK'),
          h1('Now the printer speaks', 'دور الطابعة'),
          def('<b>CMYK</b> is a <b>subtractive</b> colour model, the <b>standard colour model used in offset printing</b> for full-colour documents.', 'الـ <b>CMYK</b> موديل <b>subtractive</b>، وهو <b>الأساسي في طباعة الـ offset</b> للمطبوعات الملونة.'),
          small('Such printing uses inks of these four basic colours, so it is often called <b>four-color printing</b>.', 'الطباعة دي بتستخدم أربع أحبار، عشان كده اسمها كمان <b>four-color printing</b>.'),
          sw([['C', Cy], ['M', Mg], ['Y', Yl], ['K', Bk]], 40),
          tb('44px 1fr', [['C', 'cyan'], ['M', 'magenta'], ['Y', 'yellow'], ['K', ['the <b>key</b> colour, black', 'لون الـ <b>key</b>، يعني الأسود']]], { nohead: true }),
          grow(), hand('K is for key. The letter B already means blue.', 'الـ K من كلمة key. وحرف الـ B محجوز للأزرق.')),

        pg(null,
          h2('Three equations', 'تلات معادلات'),
          pre(['C (cyan)    = G + B = W - R', 'M (magenta) = R + B = W - G', 'Y (yellow)  = R + G = W - B']),
          small('<b>+</b> means additive mixing of light, <b>-</b> means subtraction of light, <b>W</b> is white. Cyan is what remains of white light when red is taken away.', 'علامة <b>الجمع</b> يعني خلط ضوء، و<b>الطرح</b> يعني شيلنا ضوء، والـ <b>W</b> هو الأبيض. يعني الـ cyan هو اللي فاضل من الأبيض لما نشيل الأحمر.'),
          def('<b>Complementary colour:</b> in each equation, the colour on the left is the complement of the one at the extreme right.', 'الـ <b>complementary colour</b>: في كل معادلة، اللون اللي على الشمال مكمل للون اللي في آخرها على اليمين.'),
          tb('1fr 1fr', [[['Ink', 'الحبر'], ['Its complement', 'المكمل له']], ['cyan', 'red'], ['magenta', 'green'], ['yellow', 'blue']], { ltr: true }),
          grow(), hand('Each ink has one enemy: its complement.', 'كل حبر ليه عدو واحد: اللون المكمل له.')),

        pg(null,
          h2('The same with numbers', 'نفس الكلام بالأرقام'),
          small('With values from 0 to 1, white is 1. So:', 'لو القيم من 0 لـ 1، الأبيض بواحد. يبقى:'),
          html`<${K.Def}>${X("<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>C</mi><mo>=</mo><mn>1</mn><mo>−</mo><mi>R</mi></mrow></math>", "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>C</mi><mo>=</mo><mn>1</mn><mo>−</mo><mi>R</mi></mrow></math>")}${X("<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>M</mi><mo>=</mo><mn>1</mn><mo>−</mo><mi>G</mi></mrow></math>", "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>M</mi><mo>=</mo><mn>1</mn><mo>−</mo><mi>G</mi></mrow></math>")}${X("<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>Y</mi><mo>=</mo><mn>1</mn><mo>−</mo><mi>B</mi></mrow></math>", "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>Y</mi><mo>=</mo><mn>1</mn><mo>−</mo><mi>B</mi></mrow></math>")}</${K.Def}>`,
          small('<b>Example:</b> RGB (0.2, 0.5, 0.9) is CMY (0.8, 0.5, 0.1).', '<b>مثال</b>: اللون <bdi dir="ltr">(0.2, 0.5, 0.9)</bdi> في الـ RGB هو <bdi dir="ltr">(0.8, 0.5, 0.1)</bdi> في الـ CMY.'),
          pre(['C = 1 - 0.2 = 0.8', 'M = 1 - 0.5 = 0.5', 'Y = 1 - 0.9 = 0.1']),
          grow(), hand('‡ The book leaves this equation blank. It follows from the slide.', '‡ المعادلة دي مكانها فاضي في الكتاب، وجايبينها من الـ slide.')),

        pg(null, fig('cg-8-to-cmy', 'The ink is what is missing', 'الحبر هو اللي ناقص')),

        pg(null, pencil(t('Find the inks', 'طلّع الأحبار'), 'Write C, M and Y for each colour, then check. (Our numbers)', 'اكتب الـ C والـ M والـ Y لكل لون، وبعدين راجع. (الأرقام من عندنا)'),
          html`<${Inks} />`, grow(), small('Look at the last one: a grey needs <b>equal</b> amounts of the three inks.', 'بص على الأخير: الرمادي محتاج كميات <b>متساوية</b> من التلات أحبار.')),

        pg(t('Reflection', 'الانعكاس'),
          h1('Why does cyan ink look cyan?', 'ليه حبر الـ cyan شكله cyan؟'),
          def('On <b>white paper</b> under <b>white light</b>, cyan ink <b>absorbs the red component</b>. Green and blue are <b>reflected back</b>: together, cyan.', 'حبر الـ cyan على <b>ورق أبيض</b> وتحت <b>ضوء أبيض</b> <b>بيمتص الأحمر</b>. والأخضر والأزرق <b>بينعكسوا</b>، ومع بعض هما cyan.'),
          tb('1fr 1fr 1.3fr', [[['Dye colour', 'لون الصبغة'], ['Absorbs', 'بتمتص'], ['Reflects', 'بتعكس']], ['cyan', 'red', 'blue and green'], ['magenta', 'green', 'blue and red'], ['yellow', 'blue', 'red and green'], ['black', 'all', 'none']], { ltr: true }),
          grow(), brain('Now print <b>yellow over the cyan</b>. What still comes back?', 'دلوقتي اطبع <b>أصفر فوق الـ cyan</b>. إيه اللي لسه بيرجع؟'),
          html`<${Reveal} id="r-gr">${small('Yellow absorbs blue, cyan absorbs red. Only <b>green</b> comes back.', 'الأصفر بيمتص الأزرق والـ cyan بيمتص الأحمر، فيرجع <b>الأخضر</b> بس.')}</${Reveal}>`),

        pg(null, fig('cg-8-ink', 'Follow the light down and back', 'امشي مع الضوء نازل وراجع')),

        pg(null,
          h2('Pairs of inks', 'كل حبرين مع بعض'),
          sw([['C + Y', Gn], ['C + M', Bl], ['M + Y', Rd], ['C+M+Y', Bk]], 40),
          small('Cyan + yellow = <b>green</b>, cyan + magenta = <b>blue</b>, magenta + yellow = <b>red</b>. All three absorb <b>all the incident light</b>, producing <b>black</b>.', 'الـ cyan مع الأصفر = <b>أخضر</b>، ومع الـ magenta = <b>أزرق</b>، والـ magenta مع الأصفر = <b>أحمر</b>. والتلاتة بيمتصوا <b>كل الضوء اللي واقع</b> فيطلع <b>أسود</b>.'),
          small('An <b>artist working in conventional media</b> must use these subtractive primaries: a range of colours is produced by mixing primary coloured paint. The slide shows magenta, yellow and cyan crayons and the <b>colour wheel</b> they give.', '<b>الرسام اللي بيشتغل بالألوان العادية</b> لازم يستخدم الألوان دي، وبخلطها بيطلع باقي الألوان. الـ slide فيها أقلام magenta و yellow و cyan و<b>عجلة الألوان</b> اللي بتطلع منهم.'),
          grow(), brain('How do you find a pair fast?', 'تجيب ناتج أي حبرين بسرعة إزاي؟'),
          html`<${Reveal} id="r-pr">${small('Cross out what each ink absorbs from R, G, B. C + M: cross out R and G, <b>B</b> is left.', 'اكتب R و G و B واشطب اللي كل حبر بيمتصه. مثلًا C مع M: اشطب R و G، يفضل <b>B</b>.')}</${Reveal}>`),

        pg(null, pencil(t('What comes back?', 'إيه اللي بيرجع؟'), 'Match the ink on white paper with the light it reflects.', 'وصّل الحبر على الورق الأبيض بالضوء اللي بيعكسه.'),
          html`<${Match} id="m-ink" left=${['Yellow', 'Cyan + magenta', 'Magenta', 'Black', 'Cyan + yellow']} right=${['Red and blue', 'Green only', 'Red and green', 'Nothing', 'Blue only']} answer=${[2, 4, 0, 3, 1]} />`),

        pg(t('Why K?', 'ليه الـ K؟'),
          h1('Three inks give black. So why buy a fourth?', 'التلاتة بيدوا أسود، ليه نشتري الرابع؟'),
          small('In theory C + M + Y = black. In practice there are <b>three problems</b>:', 'نظريًا التلاتة يدوا أسود. عمليًا فيه <b>3 مشاكل</b>:'),
          ol(['Combining actual inks of all three colours <b>does not produce a very good black</b>.', 'Applying three different inks is <b>not very good for the paper</b>.', 'It leads to <b>longer drying times</b>.'], ['خلط التلات أحبار الحقيقية <b>مش بيدي أسود كويس</b>.', 'التلات أحبار فوق بعض <b>مش كويسين للورق</b>.', 'بياخدوا <b>وقت أطول علشان ينشفوا</b>.']),
          small('So in <b>magazine and book printing</b> the three subtractive primaries are <b>augmented with black</b>: CMY becomes CMYK.', 'عشان كده في <b>طباعة المجلات والكتب</b> <b>بنزوّد حبر أسود</b>، والـ CMY بيبقى CMYK.'),
          small('<b>The course book, in short:</b> equal amounts of the three produce black, but black is a <b>dominant colour in printing</b>, so it is added.', '<b>كتاب المادة باختصار</b>: كميات متساوية من التلاتة تدي أسود، بس الأسود <b>لون غالب في الطباعة</b> فبنزوده.')),

        pg(t('Exam: CMY', 'امتحان: الـ CMY'), wq('w-cmy', 'Final, summer 2023/2024, 5 marks', 'Explain what is meant by CMY color model.', ['A <b>subtractive</b> model. Primaries: cyan, magenta, yellow.', 'Uses printing inks; colours come from <b>reflected light</b>.', 'C = W - R, M = W - G, Y = W - B: cyan absorbs red, magenta absorbs green, yellow absorbs blue.', 'C + Y = green, C + M = blue, M + Y = red.', 'All three absorb all the light: black, in theory.', 'Real inks: not a very good black, bad for the paper, longer drying. So K is added: <b>CMYK</b>, the standard of offset printing.'], 'المعادلات التلاتة وسبب الـ K هما قلب الإجابة.')),

        pg(t('Gamut', 'الـ gamut'),
          h1('Colours the printer cannot print', 'ألوان الطابعة متعرفش تطبعها'),
          def('<b>Gamut:</b> the <b>range of colours</b> that a model or device can produce.', 'الـ <b>gamut</b>: <b>مدى الألوان</b> اللي الـ model أو الجهاز يقدر يطلعها.'),
          ul(['The CMYK gamut is <b>smaller</b> than RGB, but it is <b>not a strict subset</b>: some CMYK colours fall outside the RGB gamut, <b>and vice versa</b>.', 'The CMYK gamut is <b>not triangular</b>: a different colour mixing method, and the presence of the black. RGB is a triangle; CMYK has more sides.'], ['الـ gamut بتاع CMYK <b>أصغر</b> من RGB، بس <b>مش جزء كامل منه</b>: فيه ألوان CMYK بره الـ RGB، <b>والعكس</b>.', 'شكل الـ CMYK <b>مش مثلث</b>، بسبب طريقة الخلط المختلفة ووجود الأسود. الـ RGB مثلث والـ CMYK أضلاعه أكتر.']),
          small('<b>Practical meaning:</b> a bright colour on the screen may have <b>no exact ink mixture</b>. In the figure of the slide the same green traffic light looks <b>duller in CMYK</b>.', '<b>يعني عمليًا</b>: لون فاقع على الشاشة ممكن <b>ميبقاش ليه خلطة حبر مضبوطة</b>. وفي رسمة الـ slide نفس إشارة المرور الخضرا <b>باهتة أكتر في الـ CMYK</b>.'),
          grow(), hand('That is the dull poster from the first page.', 'وده البوستر الباهت بتاع أول الفصل.')),

        pg(null, fig('cg-8-gamut', 'Three colours, two gamuts', 'تلات ألوان وشكلين')),

        pg(t('HSV', 'الـ HSV'),
          h1('Talk like a person: HSV', 'اتكلم زي الناس: الـ HSV'),
          say('mgr', 'A bit less green, please. And darker!', 'الأخضر ده خفّفه شوية، وغمّقه!'),
          say('dev', 'Which of R, G and B do I change now?', 'أغيّر أنهي رقم في الـ R والـ G والـ B دلوقتي؟', true),
          def('<b>Hue, Saturation, Value</b> describes colours (<b>hue</b> or tint) in terms of their shade (<b>saturation</b>) and their brightness (<b>value</b>). <b>HSV and HSB are the same</b> (B = brightness).', 'الـ <b>HSV</b> بيوصف اللون بنوعه (<b>hue</b>) ونقاؤه (<b>saturation</b>) وسطوعه (<b>value</b>). والـ <b>HSV هو نفسه HSB</b>، لأن B يعني brightness.'),
          small('It is based on <b>polar coordinates</b>, developed in the <b>1970s</b> for computer graphics. Today: <b>colour pickers</b>, <b>image editing software</b>, and less commonly image analysis and computer vision.', 'مبني على <b>polar coordinates</b>، واتعمل في <b>السبعينات</b> للـ computer graphics. بيستخدم دلوقتي في <b>الـ color pickers</b> و<b>برامج تعديل الصور</b>، وأقل في الـ image analysis والـ computer vision.')),

        pg(null,
          h2('Three dials', 'تلات مفاتيح'),
          tb('86px 1fr', [['Hue', ['the colour type, an angle from <b>0 to 360 degrees</b>', 'نوع اللون، زاوية من <b>0 لـ 360 درجة</b>']], ['Saturation', ['<b>0 to 100%</b>, also called <b>purity</b>. Lower = more <b>greyness</b>, more <b>faded</b>', 'من <b>0 لـ <bdi dir="ltr">100%</bdi></b> واسمها كمان <b>purity</b>. لما تقل اللون بيبقى <b>رمادي وباهت</b>']], ['Value', ['the brightness, <b>0 to 100%</b>. At 0 every colour is black ‡', 'السطوع من <b>0 لـ <bdi dir="ltr">100%</bdi></b>. وعند الصفر أي لون أسود ‡']]], { nohead: true }),
          sw([['0°', Rd], ['60°', Yl], ['120°', Gn], ['180°', Cy], ['240°', Bl], ['300°', Mg]], 36),
          small('<b>The figure is a cylinder:</b> hue goes around it, saturation from the axis outwards, value from bottom to top.', '<b>الرسمة أسطوانة</b>: الـ hue بيلف حواليها، والـ saturation من النص لبره، والـ value من تحت لفوق.'),
          small('HSV is a <b>nonlinear transformation of RGB</b>. It rearranges the geometry of RGB to be more <b>intuitive and perceptually relevant</b>, based on the colour wheel.', 'الـ HSV <b>تحويل غير خطي من الـ RGB</b>، بيرتب نفس الألوان على أساس عجلة الألوان، بشكل <b>أسهل وأقرب لإحساسنا</b>.')),

        pg(null, fig('cg-8-hsv', 'Turn it, fade it, darken it', 'لفّه وبهّته وغمّقه')),

        pg(null,
          h2('Three colour pickers', 'تلات color pickers'),
          tb('84px 1fr', [['HSV', ['We control V. The slice through the cylinder is shown as a <b>disk</b>; <b>click on a point in the disk</b>: its angle is the hue, its distance from the centre the saturation', 'بنتحكم في الـ V، فيظهر قطاع من الأسطوانة على شكل <b>قرص</b>، و<b>ندوس على نقطة فيه</b>: الزاوية هي الـ hue والبعد عن النص هو الـ saturation']], ['RGB', ['simply <b>sliders</b> for the three components', 'مجرد <b>sliders</b> للتلات مكونات']], ['Spectrum', ['pick the colour <b>directly by clicking</b> on the spectrum', 'بتختار اللون <b>بالضغط على الطيف مباشرة</b>']]], { nohead: true }),
          pencil(t('Which number changes?', 'أنهي رقم بيتغير؟'), 'H, S or V?', 'اختار H أو S أو V.'),
          html`<${Sort} id="s-hsv" bins=${[['H', 'Hue'], ['S', 'Saturation'], ['V', 'Value']]} items=${[[t('Red becomes yellow', 'الأحمر بقى أصفر'), 0], [t('Blue becomes a faded blue', 'الأزرق بقى باهت'), 1], [t('Green becomes darker', 'الأخضر بقى أغمق'), 2]]} />`),

        pg(t('RGB against CMYK', 'الـ RGB قصاد الـ CMYK'),
          html`<${Fireside} sub=${t('Tonight: RGB and CMYK (our chat)', 'الليلة: RGB مع CMYK (الدردشة من عندنا)')} />`,
          html`<${Chat} names=${['RGB', 'CMYK']} lines=${A ? [[0, 'ببدأ من الضلمة وبزوّد ضوء.'], [1, 'وأنا ببدأ من ورقة بيضا وبشيل ضوء.'], [0, 'لما أشغّل كله بيطلع أبيض.'], [1, 'ولما أطبع كله بيطلع أسود، نظريًا.'], [0, 'عشان كده جبت الـ K؟'], [1, 'أيوه. أسود أحسن، وورق سليم، ونشفان أسرع.'], [1, 'وعندي ألوان <b>مش عندك</b>.']] : [[0, 'I start in the dark and add light.'], [1, 'I start from white paper and take light away.'], [0, 'With everything on, I am white.'], [1, 'With everything printed, I am black. In theory.'], [0, 'So you hired K?'], [1, 'Yes. Better black, happier paper, faster drying.'], [1, 'And I have colours <b>you do not have</b>.']]} />`),

        pg(null,
          h2('The comparison table', 'جدول المقارنة'),
          tb('90px 1fr 1fr', [['', 'RGB', 'CMYK'], ['Primaries', 'red, green, blue', 'cyan, magenta, yellow + black (key)'], ['Type', 'additive', 'subtractive'], ['Uses', 'light', 'printing inks'], ['Colours from', 'transmitted light', 'reflected light'], ['Used for', 'computer displays', 'offset (four-color) printing'], ['All primaries', 'white', 'black'], ['Nothing added', 'black (no light)', 'white (the paper)'], ['Gamut', 'larger, a triangle', 'smaller, not a triangle, not a strict subset']], { ltr: true })),

        pg(null, fig('cg-8-compare', 'One colour, made twice', 'لون واحد اتعمل بطريقتين')),

        pg(null,
          h2('The link between them', 'العلاقة بينهم'),
          def('The <b>secondary</b> colours of one are the <b>primary</b> colours of the other.', 'الألوان <b>الثانوية</b> في واحد هي <b>الأساسية</b> في التاني.'),
          small('Two <b>lights</b> of RGB give cyan, magenta or yellow. Two <b>inks</b> of CMY give red, green or blue.', 'كل <b>ضوئين</b> من RGB بيدوا cyan أو magenta أو أصفر. وكل <b>حبرين</b> من CMY بيدوا أحمر أو أخضر أو أزرق.'),
          watch('Green + blue <b>light</b> gives cyan, but cyan + yellow <b>ink</b> gives green. Always ask: <b>light or ink?</b>', '<b>ضوء</b> أخضر مع أزرق بيدي cyan، لكن <b>حبر</b> cyan مع أصفر بيدي أخضر. اسأل دايمًا: <b>ضوء ولا حبر؟</b>'),
          brain('Red light and cyan light, both full, meet on a white wall. What do you see?', 'ضوء أحمر وضوء cyan كاملين اتقابلوا على حيطة بيضا. هتشوف إيه؟'),
          html`<${Reveal} id="r-rc">${small('<b>White.</b> Cyan light is G + B, so R + (G + B) = white. Complementary lights add up to white.', '<b>أبيض</b>. ضوء الـ cyan هو أخضر مع أزرق، ومعاهم الأحمر يبقوا التلاتة. الأضواء المكملة لبعض مجموعها أبيض.')}</${Reveal}>`),

        pg(null, wq('w-cmp', 'Final 2022/2023 (IT403), 4 marks', 'What is the color model? Compare between RGB and CMYK color models.', ['<b>Definition</b> first: an orderly system for creating a whole range of colours from a small set of primary colours.', '<b>RGB:</b> red, green, blue; additive; light; transmitted; displays; all = white; starts from black.', '<b>CMYK:</b> cyan, magenta, yellow, key; subtractive; inks; reflected; offset printing; C + M + Y = black in theory; starts from white paper.', '<b>Relation:</b> C = W - R, M = W - G, Y = W - B.', '<b>Gamut:</b> CMYK is smaller, but not a strict subset of RGB.'], 'اكتب التعريف وبعده المقارنة في جدول.')),

        pg(t('Book: coloured light', 'الكتاب: الضوء الملون'),
          h1('Three words for "bright"', 'تلات كلمات عن النور'),
          small('The rest of the chapter is from the <b>course book</b>. It is in no paper we have. <b>Three basic quantities describe a chromatic light source:</b>', 'باقي الفصل من <b>كتاب المادة</b>، ومجاش في أي امتحان عندنا. <b>فيه 3 كميات بتوصف مصدر الضوء الملون</b>:'),
          tb('92px 1fr', [['Radiance', ['the <b>total amount of energy that flows from the source</b>, in watt', '<b>كل الطاقة اللي خارجة من المصدر</b>، بالـ watt']], ['Luminance', ['the energy an observer <b>perceives</b>, in lumens (lm); varies with distance, wavelength, etc.', 'الطاقة اللي الشخص <b>بيحس بيها</b>، بالـ lumen. بتتغير مع البعد عن المصدر والطول الموجي وغيرهم']], ['Brightness', ['a <b>subjective</b> descriptor of the colour sensation', '<b>إحساس شخصي</b> باللون']]], { nohead: true }),
          grow(), brain('An X-ray source is very strong. What is its luminance?', 'مصدر أشعة X قوي جدًا. الـ luminance بتاعته كام؟'),
          html`<${Reveal} id="r-xr">${small('Almost <b>zero</b> ‡. The radiance is large, but the eye sees nothing.', 'تقريبًا <b>صفر</b> ‡. الـ radiance كبيرة، بس العين مش شايفة حاجة.')}</${Reveal}>`),

        pg(null,
          h2('The eye and the three lights', 'العين والتلات أضواء'),
          tb('1fr 1fr 1fr', [[['Primary', 'اللون'], ['Wavelength', 'الطول الموجي'], ['Cones', 'خلايا الـ cones']], ['red', '700 nm', '65%'], ['green', '546.1 nm', '33%'], ['blue', '435.8 nm', '2%']], { ltr: true }),
          small('Mixing R, G and B may <b>not</b> generate all visible colours.', 'وخلط التلاتة <b>مش بيطلع</b> كل الألوان اللي بنشوفها.'),
          small('Colours are distinguished by <b>brightness, hue and saturation</b>:', 'بنفرق بين الألوان بـ <b>الـ brightness والـ hue والـ saturation</b>:'),
          tb('86px 1fr', [['Hue', ['the <b>dominant wavelength</b>, the dominant colour as perceived by an observer. "The object is red" gives its hue', '<b>الطول الموجي السائد</b>، يعني اللون الغالب زي ما بنشوفه. لما تقول "الحاجة دي حمرا" إنت بتقول الـ hue']], ['Saturation', ['the relative purity, or the amount of <b>white light</b> mixed with a hue', 'النقاء، يعني قد إيه <b>ضوء أبيض</b> مخلوط باللون']]], { nohead: true }),
          def('<b>Chromaticity</b> = hue and saturation together.', 'الـ <b>chromaticity</b> = الـ hue والـ saturation مع بعض.')),

        pg(t('Book: chromaticity', 'الكتاب: الـ chromaticity'),
          h2('Tri-stimulus values', 'الـ tri-stimulus values'),
          small('<b>X, Y, Z</b> are the amounts of red, green and blue needed to form a particular colour. The <b>trichromatic coefficients</b>:', 'القيم <bdi dir="ltr"><b>X, Y, Z</b></bdi> هي كميات الأحمر والأخضر والأزرق اللي بتعمل لون معين. ومنها الـ <b>trichromatic coefficients</b>:'),
          html`<${K.P}>${X("<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>x</mi><mo>=</mo><mfrac><mi>X</mi><mrow><mi>X</mi><mo>+</mo><mi>Y</mi><mo>+</mo><mi>Z</mi></mrow></mfrac></mrow></math>", "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>x</mi><mo>=</mo><mfrac><mi>X</mi><mrow><mi>X</mi><mo>+</mo><mi>Y</mi><mo>+</mo><mi>Z</mi></mrow></mfrac></mrow></math>")}</${K.P}>`,
          small('y and z: the same with Y and Z on top. <b>x + y + z = 1</b>, so x and y alone are enough for the diagram.', 'والـ y والـ z زيها، بس فوق Y أو Z. <b>ومجموعهم 1</b>، فكفاية x و y عشان نرسم.'),
          html`<${Xyz} />`),

        pg(null,
          h2('The tongue: CIE chromaticity diagram', 'اللسان: الـ CIE diagram'),
          small('A tongue shape: <b>x axis = red, y axis = green</b>.', 'شكله زي اللسان: <b>محور x للأحمر ومحور y للأخضر</b>.'),
          ul(['Colours on the <b>boundary</b> are <b>completely saturated</b>.', 'Leave the boundary and approach the <b>point of equal energy</b>: more white is added, less saturated. At that point the <b>saturation is zero</b>.', '<b>Colour gamut:</b> any 3 points can produce all the colours <b>within their triangle</b>.'], ['الألوان اللي على <b>الحد</b> <b>نقية بالكامل</b>.', 'لما نسيب الحد ونقرب من <b>نقطة تساوي الطاقة</b> بيزيد الأبيض ويقل النقاء. وعندها الـ <b>saturation بصفر</b>.', 'الـ <b>gamut</b>: أي 3 نقط يقدروا يطلعوا كل الألوان اللي <b>جوه المثلث بتاعهم</b>.']),
          grow(), brain('Can we choose three points whose triangle covers the whole tongue?', 'نقدر نختار 3 نقط المثلث بتاعهم يغطي اللسان كله؟'),
          html`<${Reveal} id="r-tg">${small('No. Because of the tongue shape, <b>no mixing of three primary colours can produce all possible colours</b>.', 'لأ. بسبب شكل اللسان <b>مفيش 3 ألوان أساسية يقدروا يطلعوا كل الألوان</b>.')}</${Reveal}>`),

        pg(t('Book: RYB, HSI, NTSC', 'الكتاب: RYB و HSI و NTSC'),
          h2('Paint, people and television', 'الدهانات والناس والتليفزيون'),
          small('<b>RYB</b> (red, yellow, blue): a <b>subtractive</b> model for mixing <b>painting pigments</b>. So: RGB for displays, CMYK for printing, RYB for paints.', 'الـ <b>RYB</b> (أحمر وأصفر وأزرق): موديل <b>subtractive</b> لخلط <b>ألوان الرسم</b>. يعني RGB للشاشات و CMYK للطباعة و RYB للدهانات.'),
          small('<b>HSI</b> corresponds to the way <b>humans describe and interpret colour</b>. Nobody describes a car by percentages of the primary colours.', 'الـ <b>HSI</b> قريب من طريقة <b>الناس في وصف اللون</b>. محدش بيوصف عربية بنسب الألوان الأساسية.'),
          tb('86px 1fr', [['Hue', ['the pure colour', 'اللون النقي']], ['Saturation', ['how much the pure colour is <b>diluted by white light</b>', 'اللون النقي <b>مخفف بالأبيض</b> قد إيه']], ['Intensity', ['a key factor in describing the colour sensation', 'شدة الإضاءة، عامل أساسي في إحساسنا باللون']]], { nohead: true }),
          small('Built by looking at the RGB cube <b>from the top</b> (along the grey diagonal, which gives a hexagon ‡). Hue and saturation lie in a plane <b>perpendicular to the intensity axis</b>.', 'بنعمله لما نبص لمكعب الـ RGB <b>من فوق</b> (على امتداد قطر الرمادي فيظهر شكل سداسي ‡). والـ hue والـ saturation في مستوى <b>عمودي على محور الـ intensity</b>.')),

        pg(null,
          h2('NTSC colour space (YIQ)', 'الـ NTSC أو YIQ'),
          small('Used in <b>television in the USA</b>. Its advantage: the <b>grey-scale information is separated from the colour data</b>, so the <b>same signal</b> is used for monochrome and colour TV.', 'بيستخدم في <b>التليفزيون في أمريكا</b>. ميزته إن <b>معلومات الرمادي مفصولة عن الألوان</b>، فـ <b>نفس الإشارة</b> تنفع للتليفزيون الأبيض وأسود والملون.'),
          tb('44px 1fr', [['Y', ['<b>luminance</b>: the grey scale', 'الـ <b>luminance</b>، يعني الرمادي']], ['I', ['<b>hue</b> (as the book names it)', 'الـ <b>hue</b> (زي ما الكتاب مسميه)']], ['Q', ['<b>saturation</b> (as the book names it)', 'الـ <b>saturation</b> (زي ما الكتاب مسميه)']]], { nohead: true }),
          small('The book leaves the NTSC equation blank. The usual luminance formula ‡:', 'مكان المعادلة فاضي في الكتاب. والقانون المعروف للـ luminance ‡:'),
          pre(['Y = 0.299R + 0.587G + 0.114B']),
          grow(), watch('Two different Y: in <b>CMY</b> it is <b>yellow</b>, in <b>YIQ</b> it is <b>luminance</b>.', 'حرف الـ Y ليه معنيين: في الـ <b>CMY</b> هو <b>الأصفر</b>، وفي الـ <b>YIQ</b> هو <b>الـ luminance</b>.')),

        pg(t('Book: indexed images', 'الكتاب: الـ indexed images'),
          h2('An image full of pointers', 'صورة كلها مؤشرات'),
          small('An <b>indexed image</b> has 2 components: a <b>data matrix</b> and a <b>colour map matrix</b>. The value in the data matrix is a <b>pointer into the map</b>. Tap a pixel (our tiny image):', 'الـ <b>indexed image</b> فيها حاجتين: <b>data matrix</b> و <b>color map matrix</b>. والقيمة اللي في الـ data matrix <b>مؤشر على صف في الـ map</b>. دوس على بكسل (الصورة من عندنا):'),
          html`<${Indexed} />`),

        pg(null,
          h2('Ten ready colour maps', 'عشر color maps جاهزة'),
          tb('74px 1fr', [['autumn', 'red, orange, yellow'], ['cool', 'cyan to magenta'], ['copper', 'black to bright copper'], ['gray', 'linear grey scale'], ['hot', 'black, red, orange, yellow, white'], ['jet', 'blue to red through cyan, yellow, orange'], ['pink', 'pastel shades of pink'], ['spring', 'magenta and yellow'], ['summer', 'green and yellow'], ['winter', 'blue and green']], { nohead: true, ltr: true }),
          grow(), small('‡ For jet the book also prints "shade of gray". The jet map contains <b>no grey</b>.', '‡ الكتاب كاتب كمان إن الـ jet فيها رمادي. والصح إن الـ jet <b>مفيهاش رمادي</b>.')),

        pg(t('Book: MATLAB', 'الكتاب: الـ MATLAB'),
          h2('The MATLAB lines, part 1', 'سطور الـ MATLAB، الجزء الأول'),
          pre(["i = imread('peppers.png');", 'i = im2double(i);', 'ir = i(:,:,1);   % red', 'ig = i(:,:,2);   % green', 'ib = i(:,:,3);   % blue', 'figure, imshow(ir);', 'rgb_image = cat(3, ir, ig, ib);', '', 'cmy  = imcomplement(rgb_image);', 'back = imcomplement(cmy);']),
          tb('112px 1fr', [['i(:,:,1)', ['takes the <b>red</b> component', 'بيجيب مكون <b>الأحمر</b>']], ['cat(3, ...)', ['<b>joins</b> three components into one image', '<b>بيجمع</b> التلاتة في صورة واحدة']], ['imcomplement', ['RGB to CMY <b>and back</b>: 1 minus each value', 'من RGB لـ CMY <b>والعكس</b>: بيطرح كل قيمة من 1']]], { nohead: true })),

        pg(null,
          h2('The MATLAB lines, part 2', 'سطور الـ MATLAB، الجزء التاني'),
          pre(["x = imread('trees.tif');", 'figure, imshow(x, copper);', "j = imread('cameraman.tif');", 'g = gray2ind(j, 255);', 'figure, imshow(g, jet(255));', 'rgb2 = ind2rgb(g, jet(255));', 'yiq = rgb2ntsc(rgb_image);', 'Y = yiq(:,:,1);  % luminance', 'I = yiq(:,:,2);  % hue', 'Q = yiq(:,:,3);  % saturation']),
          tb('92px 1fr', [['gray2ind', ['grey-scale image to indexed image', 'من صورة رمادي لـ indexed image']], ['ind2rgb', ['indexed image to RGB', 'من indexed image لـ RGB']], ['rgb2ntsc', ['RGB to YIQ', 'من RGB لـ YIQ']]], { nohead: true }),
          small('<b>Spatial filtering of colour images:</b> use the filters described for grey-scale images <b>without any changes</b>.', '<b>فلترة الصور الملونة</b>: نفس فلاتر الصور الرمادي <b>من غير أي تغيير</b>.')),

        pg(t('Exam corner', 'ركن الامتحان'),
          h2('Sixty-second check', 'مراجعة في دقيقة'),
          small('Answer aloud, then open. (Our questions)', 'جاوب بصوت عالي وبعدين افتح. (الأسئلة من عندنا)'),
          K.html`${[['y1', 'Which light does magenta ink absorb?', '<b>Green</b>: M = W - G.', 'بيمتص <b>الأخضر</b>، لأنه الأبيض من غير الأخضر.'], ['y2', 'Which corner of the cube is opposite to blue?', '<b>Yellow</b> (1,1,0).', 'ركن <b>الأصفر</b>، واللونين مجموعهم أبيض.'], ['y3', 'Which model is the standard of offset printing?', '<b>CMYK</b>, also called four-color printing.', 'هو الـ <b>CMYK</b>، والطباعة دي اسمها كمان four-color printing.'], ['y4', 'Name the three problems of black from C + M + Y.', 'Not a very good black, not good for the paper, longer drying times.', 'أسود مش كويس، ومش كويس للورق، ووقت نشفان أطول.'], ['y5', 'HSV: which one is an angle?', 'The <b>hue</b>, from 0 to 360 degrees.', 'الـ <b>hue</b>، من 0 لـ 360 درجة.']].map(([id, q, e, a]) => html`<div key=${id}>${check(id, q, e, a)}</div>`)}`),

        pg(t('Bullet points', 'الخلاصة'), html`<${Bullets} items=${A ? ['الـ color model: نظام مرتب بيعمل ألوان كتير من عدد صغير من الألوان الأساسية.', 'الـ <b>additive</b>: ضوء نافذ، RGB، شاشات. والـ <b>subtractive</b>: حبر وضوء منعكس، CMYK، طباعة.', 'الـ RGB مكعب، والرمادي على القطر، وعدد الألوان <bdi dir="ltr">2<sup>24</sup></bdi>.', 'كل حبر بيمتص <b>المكمل له</b>: الـ cyan للأحمر، والـ magenta للأخضر، والأصفر للأزرق.', 'الـ <b>K</b> اتزود عشان الأسود والورق والنشفان.', 'الـ gamut بتاع CMYK أصغر، ومش مثلث، ومش جزء كامل من RGB.', 'الـ HSV: الـ hue زاوية، والـ saturation نقاء، والـ value سطوع.', 'الكتاب: radiance خارجة، و luminance محسوسة، والـ YIQ بيفصل الرمادي عن الألوان.'] : ['Colour model: an orderly system for a whole range of colours from a small set of primaries.', '<b>Additive:</b> transmitted light, RGB, displays. <b>Subtractive:</b> inks, reflected light, CMYK, printing.', 'RGB is a cube with the greys on its diagonal: 2<sup>24</sup> colours.', 'Each ink absorbs its <b>complement</b>: cyan red, magenta green, yellow blue.', '<b>K</b> is added for the black, the paper and the drying.', 'The CMYK gamut is smaller, not triangular, not a strict subset.', 'HSV: hue is an angle, saturation is purity, value is brightness.', 'Book: radiance goes out, luminance is perceived; YIQ separates grey from colour.']} />`),

        pg(null, html`<div className="hf-end">
            <${H1}>${t('Light or ink? Now you know.', 'ضوء ولا حبر؟ دلوقتي عارف.')}</${H1}>
            <${P}>${t('Write the definition once from memory, then take the quiz.', 'اكتب التعريف مرة من دماغك، وبعدين ادخل الكويز.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [8], t: Date.now() } }}>${t('Take the Lecture 8 quiz', 'حل كويز المحاضرة 8')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 8, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 8, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}></div>`)
      ].map((x, i, all) => i === all.length - 1 ? Object.assign(x, { center: true }) : x);
    }
  };
})();
