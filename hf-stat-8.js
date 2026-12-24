// Head First chapter for Statistics and Probability Lecture 8 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Sampling and confidence intervals: random samples, population and sampling distributions, all samples of a size, central limit theorem, standard error, estimation, intervals for a mean,
// their width, the t distribution, a proportion. Facts, examples and questions come from the lecture's notes; lines marked "ours" are ours. Samples and table numbers are computed here.
(function () {
  const H = window.HF; H.chapters.stat = H.chapters.stat || {};
  const { html, T } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-stat8')) {
    const s = document.createElement('style'); s.id = 'hf-css-stat8';
    s.textContent = `
.hfb .hf-stat8-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-stat8-tb > span{ padding:4px 7px; font-size:14px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; }
.hfb .hf-stat8-tb > span.h{ font:800 13.5px/1.3 var(--body); background:var(--hf-line); color:var(--paper); border-top:0; }
.hfb .hf-stat8-tb > span.k{ font-weight:700; background:var(--hf-grey); } .hfb .hf-stat8-tb > span.t{ font-weight:800; border-top:2px solid var(--hf-line); }
.hfb .hf-stat8-tb.num > span{ text-align:center; padding:3px 4px; font-family:var(--mono); font-size:13.5px; font-variant-numeric:tabular-nums; } .hfb .hf-stat8-tb.num > span.h{ font-family:var(--body); font-size:13px; }
.hf-ar .hf-stat8-tb:not(.num) > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; font-size:13.5px; }
.hfb .hf-stat8-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-stat8-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); }
.hfb .hf-stat8-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--hf-k); }
.hfb .hf-stat8-two p{ margin:0; font-size:14px; line-height:1.34; color:var(--ink); } .hf-ar .hf-stat8-two p{ font-size:13.5px; line-height:1.55; font-family:"IBM Plex Sans Arabic", var(--body); }
.hfb .hf-stat8-ex{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 10px 7px; background:var(--paper); }
.hfb .hf-stat8-ex.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 30%, transparent); }
.hfb .hf-stat8-ex > b.t{ display:block; font:800 13.5px/1.25 var(--body); color:var(--hf-k); margin-bottom:3px; } .hf-ar .hf-stat8-ex > b.t{ font-family:"IBM Plex Sans Arabic", var(--body); font-size:14px; }
.hfb .hf-stat8-ex p{ margin:0 0 3px; font-size:14px; line-height:1.38; color:var(--ink); } .hfb .hf-stat8-ex p:last-child{ margin-bottom:0; } .hf-ar .hf-stat8-ex p{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-stat8-pre{ margin:0; font:600 13.5px/1.42 var(--mono); white-space:pre; direction:ltr; text-align:left; background:var(--hf-grey); border-left:3px solid var(--hf-k); padding:6px 9px; color:var(--ink); overflow:hidden; font-variant-ligatures:none; }
.hfb .hf-stat8-svg{ display:block; width:100%; height:auto; direction:ltr; } .hfb .hf-stat8-svg text{ fill:var(--ink); font:600 14.5px var(--body); } .hfb .hf-stat8-svg text.k{ fill:var(--hf-k); font-weight:800; } .hfb .hf-stat8-svg text.g{ fill:var(--graphite); }
.hfb .hf-stat8-svg .ax{ fill:none; stroke:var(--graphite); stroke-width:1.6; } .hfb .hf-stat8-svg .b{ fill:color-mix(in srgb, var(--hf-k) 32%, var(--paper)); stroke:var(--hf-k); stroke-width:1.8; } .hfb .hf-stat8-svg .c{ fill:none; stroke:var(--hf-red); stroke-width:2.8; stroke-linejoin:round; } .hfb .hf-stat8-svg .d{ fill:var(--hf-k); } .hfb .hf-stat8-svg .r{ fill:var(--hf-red); }
.hfb .hf-stat8-nu{ display:grid; gap:6px 10px; align-items:center; direction:ltr; }
.hfb .hf-stat8-nu label{ display:flex; align-items:center; justify-content:space-between; gap:6px; font:600 14px/1.2 var(--body); color:var(--ink); min-width:0; } .hf-ar .hf-stat8-nu label{ font-family:"IBM Plex Sans Arabic", var(--body); }
.hfb .hf-stat8-nu input{ width:62px; flex:none; box-sizing:border-box; height:32px; font:700 16px/1 var(--mono); text-align:center; border:1.6px solid var(--faint); border-radius:6px; background:var(--paper); color:var(--ink); padding:0 2px; }
.hfb .hf-stat8-nu input.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 12%, var(--paper)); } .hfb .hf-stat8-nu input.no{ border-color:var(--hf-red); color:var(--hf-red); }
`;
    document.head.appendChild(s);
  }

  // type the numbers, then check: items [label, right answer, tolerance]
  function Nums({ id, cols = 2, items }) {
    const ar = useAr(), [v, setV] = H.K.useSlot(id, {}), [ck, setCk] = H.K.useSlot(id + ':c', false);
    const rd = s => { const m = String(s == null ? '' : s).trim().replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[−–]/g, '-').replace(/[,٫]/g, '.').replace(/[%°]/g, ''); return /^[+-]?(\d+\.?\d*|\.\d+)$/.test(m) ? +m : null; };
    const good = i => { const x = rd(v[i]); return x != null && Math.abs(x - items[i][1]) <= (items[i][2] || 0) + 1e-9; }, right = items.filter((_, i) => good(i)).length;
    return html`<div className="hf-in"><div className="hf-stat8-nu" style=${{ gridTemplateColumns: `repeat(${cols}, minmax(0,1fr))` }}>${items.map((it, i) => html`<label key=${i}>${T(it[0])}<input inputMode="decimal" autoComplete="off" aria-label=${String(it[0]).replace(/<[^>]+>/g, '')} value=${v[i] == null ? '' : v[i]} className=${ck && v[i] ? (good(i) ? 'ok' : 'no') : ''} onChange=${e => { setV(Object.assign({}, v, { [i]: e.target.value })); setCk(false); }} /></label>`)}</div>
      <div className="hf-row" style=${{ marginTop: '8px' }}><button className="hf-btn solid" disabled=${!Object.keys(v).length} onClick=${() => setCk(true)}>${ar ? 'صحّح' : 'Check'}</button><button className="hf-btn" onClick=${() => { setV(Object.fromEntries(items.map((it, i) => [i, String(it[1])]))); setCk(true); }}>${ar ? 'ورّيني' : 'Show me'}</button>${ck && html`<span className="hf-score"><bdi dir="ltr">${right} / ${items.length}</bdi></span>`}</div></div>`;
  }
  const Svg = ({ h, label, children }) => html`<svg className="hf-stat8-svg hf-in" viewBox=${'0 0 320 ' + h} role="img" aria-label=${label}>${children}</svg>`;
  const TB = ({ cols, rows, head = true, num, tot }) => html`<div className=${'hf-stat8-tb hf-in' + (num ? ' num' : '')} dir=${num ? 'ltr' : null} style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : tot && i === rows.length - 1 ? 't' : j === 0 ? 'k' : ''}>${T(String(c))}</span>`))}</div>`;
  const Two = ({ a, b }) => html`<div className="hf-stat8-two hf-in"><div><b className="t">${T(a[0])}</b><p>${T(a[1])}</p></div><div><b className="t">${T(b[0])}</b><p>${T(b[1])}</p></div></div>`;
  const Ex = ({ title, k, lines }) => html`<div className=${'hf-stat8-ex hf-in' + (k ? ' k' : '')}><b className="t">${T(title)}</b>${lines.map((l, i) => html`<p key=${i}>${T(l)}</p>`)}</div>`;
  const Pre = ({ lines }) => html`<pre className="hf-stat8-pre hf-in">${lines.join('\n')}</pre>`;
  const sum = a => a.reduce((x, y) => x + y, 0), up = a => a.slice().sort((x, y) => x - y);

  // the bell with a shaded part; the area function gives the numbers of the course table
  const area = z => { const x = Math.abs(z) / Math.SQRT2; let s = 0, u = x; for (let n = 0; n < 300 && Math.abs(u) > 1e-17;) { s += u / (2 * n + 1); n++; u *= -x * x / n; } return s / Math.sqrt(Math.PI); };
  const tab = z => area(z).toFixed(4).slice(1), mn = v => String(v).replace('-', '−');
  const ZX = z => 160 + 41 * Math.max(-3.6, Math.min(3.6, z));
  function Bell({ lo, hi, marks = [], mid = '0', h = 84, all, children, label }) {
    const Y = z => h - (h - 8) * Math.exp(-z * z / 2), ln = (a, c) => Array.from({ length: 61 }, (_, i) => { const z = a + (c - a) * i / 60; return ZX(z).toFixed(1) + ' ' + Y(z).toFixed(1); }).join('L');
    const a = lo == null ? -3.6 : lo, c = hi == null ? 3.6 : hi;
    return html`<${Svg} h=${h + 20} label=${label || 'The normal curve with a shaded part'}>${(all || lo != null || hi != null) && html`<path className="b" style=${{ stroke: 'none' }} d=${`M${ZX(a)} ${h}L${ln(a, c)}L${ZX(c)} ${h}Z`} />`}<path className="ax" d=${`M6 ${h}H314M160 ${h}V${h - 6}`} /><path className="c" d=${'M' + ln(-3.6, 3.6)} />
      ${mid && html`<text className="g" x="160" y=${h + 17} textAnchor="middle">${mid}</text>`}${marks.map(([z, s]) => html`<text key=${s} className="k" x=${ZX(z)} y=${h + 17} textAnchor="middle">${s}</text>`)}${children}</${Svg}>`;
  }

  const nCr = (n, r) => r === 0 ? 1 : nCr(n - 1, r - 1) * n / r, pick = (a, r) => r === 0 ? [[]] : a.flatMap((x, i) => pick(a.slice(i + 1), r - 1).map(c => [x, ...c]));
  const r2 = x => String(+x.toFixed(2));
  // one interval drawn on a line: the two limits and the middle
  const Line = ({ lo, mid, hi, h = 52 }) => html`<${Svg} h=${h} label=${`Interval from ${lo} to ${hi}, centre ${mid}`}><path className="ax" d="M8 28H312" /><path d="M66 28H254M66 17V39M254 17V39" stroke="var(--hf-k)" strokeWidth="4" fill="none" /><circle className="r" cx="160" cy="28" r="5" /><text x="160" y="15" textAnchor="middle">${mid}</text><text className="k" x="66" y="52" textAnchor="middle">${lo}</text><text className="k" x="254" y="52" textAnchor="middle">${hi}</text></${Svg}>`;

  H.chapters.stat[8] = {
    title: 'Sampling Distribution and Confidence Intervals', kicker: 'Chapter 8', run: 'catching the mean',
    ar: { title: 'الـ sampling distribution والـ confidence interval', kicker: 'الفصل 8', run: 'اصطياد المتوسط' },
    pages(K, kit) {
      const { H1, H2, H3, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 8), arQ = ((window.AR && window.AR.stat && window.AR.stat.lectures && window.AR.stat.lectures[8]) || {}).quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      const mq = (id, re) => { const i = lec.quiz.findIndex(x => !!x.src && re.test(strip(x.q))); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const oq = (id, re) => { const i = lec.quiz.findIndex(x => !x.src && re.test(strip(x.q))); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const exam = (...els) => html`<${Box} kind="exam">${els.map((e, i) => html`<${React.Fragment} key=${i}>${i ? html`<${Gap} h=${12} />` : ''}${e}</${React.Fragment}>`)}</${Box}>`;
      const b = s => '<bdi dir="ltr">' + s + '</bdi>';
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('You taste <b>one spoon</b> of a big pot of soup, and you say: it needs salt. Why do you trust one spoon? And when should you not?', 'بتدوق <b>معلقة واحدة</b> من حلة شوربة كبيرة، وتقول: ناقصة ملح. ليه بتثق في معلقة واحدة؟ وإمتى متثقش؟')}</${Box}>
          <${P} small=${true}>${X('You trust it if the pot was <b>stirred</b>, so that every drop had the same chance to be in the spoon. That spoon is a random sample. (Our analogy, not the slides\'.)', 'بتثق لو الشوربة <b>متقلبة</b>، يعني كل نقطة ليها نفس الفرصة تيجي في المعلقة. والمعلقة دي هي الـ random sample. (تشبيه من عندنا.)')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('A mistake in the material, corrected, or a small addition of ours.', 'غلطة في المادة واتصلّحت، أو إضافة صغيرة من عندنا.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('You need Lecture 7: z and the table from 0 to z.', 'محتاج من محاضرة 7: الـ z والجدول من 0 لـ z.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">8</span><span className="t">${A ? html`الفصل الثامن<br/>العينات وفترات الثقة` : html`Chapter eight<br/>Samples and intervals`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Catch the Mean', 'امسك المتوسط')}</${H1}></div>
          <${Line} lo="lower" mid="x̄" hi="upper" />
          <${Talk} who="mgr">${X('I cannot ask all our customers. Can 100 of them tell me the mean?', 'مش هقدر أسأل كل العملاء. ممكن 100 منهم يقولولي المتوسط؟')}</${Talk}>
          <${Talk} who="dice" flip=${true}>${X('Not exactly. But they can give you an <b>interval</b>, and say how sure you may be.', 'مش بالظبط. بس يقدروا يدوك <b>فترة</b>، ويقولولك تبقى متأكد قد إيه.')}</${Talk}>
          <${Hand} arrow="right">${t('A confidence interval is in every final we have!', 'الـ confidence interval جه في كل فاينال عندنا!')}</${Hand}>`, t('Samples', 'العينات')),

        page(html`
          <${H1}>${t('Ask a few, learn about all', 'اسأل شوية، واعرف عن الكل')}</${H1}>
          <${Def}>${X('<b>Sample survey:</b> the technique of collecting information from a <b>portion</b> of the population.', 'الـ <b>sample survey</b>: طريقة جمع المعلومات من <b>جزء</b> من الـ population.')}</${Def}>
          <${Def}>${X('<b>Simple random sample:</b> a sample that is selected in such a way that each member of the population has the same <b>chance</b> of being included in the sample.', 'الـ <b>simple random sample</b>: عينة كل فرد في الـ population ليه نفس <b>الفرصة</b> إنه يدخلها.')}</${Def}>
          <${Def}>${X('<b>Population distribution:</b> the probability distribution of the <b>population data</b>.', 'الـ <b>population distribution</b>: التوزيع الاحتمالي لـ <b>بيانات الـ population</b> نفسها.')}</${Def}>
          <${Box} kind="watch">${S('The slide forgot the word "chance": "has the same being included". Exams copied it as it is, and it counts as <b>True</b> ‡.', 'السلايد ناسي كلمة chance، والامتحانات نقلت الجملة زي ما هي، وبتتحسب <b>True</b> ‡.')}</${Box}>`),

        page(html`${exam(mq('q-srs', /^A simple random sample is a sample/), mq('q-pop', /^The population distribution is the technique/))}`),
        page(html`${exam(mq('q-samp', /^A sampling distribution is the probability distribution/))}`),

        page(html`
          <${H2}>${t('Two names for the same number', 'اسمين لنفس الرقم')}</${H2}>
          <${P} small=${true}>${X('A number that describes the population is a <b>parameter</b>. The same number calculated from a sample is a <b>statistic</b>.', 'الرقم اللي بيوصف الـ population اسمه <b>parameter</b>، ومن عينة اسمه <b>statistic</b>.')}</${P}>
          <${TB} cols="1.3fr 1fr 1fr" rows=${[[t('Measure', 'المقياس'), 'Population', 'Sample'], [t('mean', 'المتوسط'), 'μ', 'x̄'], [t('standard deviation', 'الـ standard deviation'), 'σ', 's'], [t('size', 'العدد'), 'N', 'n']]} />
          <${Box} kind="pencil">${S('Parameter (P) or statistic (S)? (Our items.)', 'هي parameter (P) ولا statistic (S)؟ (من عندنا.)')}
            <${Gap} h=${4} /><${Sort} id="s-ps" bins=${[['P', 'parameter'], ['S', 'statistic']]} items=${[['μ', 0], ['s', 1], [t('mean of all the men', 'متوسط كل الرجالة'), 0]]} /></${Box}>`),

        page(html`
          <${H2}>${t('Five salaries: the population distribution', 'خمس مرتبات: الـ population distribution')}</${H2}>
          <${P} small=${true}>${X('A small company has only five employees. Their salaries in thousands of dollars: <b>17, 24, 35, 35, 43</b>. Count each value, then divide by N = 5:', 'شركة صغيرة فيها 5 موظفين بس. مرتباتهم بالألف دولار: ' + b('<b>17, 24, 35, 35, 43</b>') + '. عد كل قيمة، واقسم على العدد 5:')}${X(texd`P(x)=\frac{f}{N}`, texd`P(x)=\frac{f}{N}`)}</${P}>
          <${TB} num=${true} tot=${true} cols="1fr 1fr 1fr" rows=${[['x', 'f', 'P(x)'], ['17', '1', '1/5'], ['24', '1', '1/5'], ['35', '2', '<b>2/5</b>'], ['43', '1', '1/5'], [t('Total', 'المجموع'), 'N = 5', '1']]} />
          <${Hand}>${t('The two 35s share one row.', 'الاتنين 35 في صف واحد.')}</${Hand}>`, t('Population distribution', 'الـ population distribution')),

        page(html`
          <${Ex} title=${t('Board, 8 values: 12, 17, 18, 6, 17, 17, 5, 6', 'السبورة، 8 قيم: ' + b('12, 17, 18, 6, 17, 17, 5, 6'))} lines=${[t('Arrange them, then count:', 'رتبهم وبعدين عد:'), texd`P(5)=\tfrac18,\quad P(6)=\tfrac28,\quad P(12)=\tfrac18`, texd`P(17)=\tfrac38,\quad P(18)=\tfrac18`, t('The sum is 1.', 'والمجموع 1.')]} />
          <${Gap} h=${8} />${exam(mq('q-35k', /^A company has five employees with salaries/))}`),

        page(html`
          <${H1}>${t('Every sample has its own mean', 'كل عينة ليها متوسطها')}</${H1}>
          <${Def}>${X('The probability distribution of x̄ is called its <b>sampling distribution</b>. It lists the values x̄ can assume and the probability of each.', 'التوزيع الاحتمالي لـ x̄ اسمه <b>sampling distribution</b>: كل القيم اللي ممكن تاخدها واحتمال كل قيمة.')}</${Def}>
          <${P} small=${true}>${X('In general, the probability distribution of <b>a sample statistic</b> is called its sampling distribution.', 'وبشكل عام، التوزيع الاحتمالي لأي <b>sample statistic</b> اسمه الـ sampling distribution بتاعها.')}</${P}>
          <${Box} kind="brain">${S('The population is 2, 2, 4, 6. We take samples of size 2. Why is (2, 4) in the list <b>twice</b>?', 'الـ population هو ' + b('2, 2, 4, 6') + '. وبناخد عينات حجمها 2. ليه العينة ' + b('(2, 4)') + ' بتظهر <b>مرتين</b>؟')}
            <${Reveal} id="rv-22">${S('The two 2s are <b>two different members</b>. Each of them can stand beside the 4.', 'الـ 2 المتكررة دي <b>فردين مختلفين</b>، وكل واحد فيهم ممكن ييجي مع الـ 4.')}</${Reveal}></${Box}>
          <${Hand}>${t('Do not miss any: first value with all after it, then the second...', 'عشان متنساش: أول قيمة مع كل اللي بعدها، وبعدين التانية...')}</${Hand}>`, t('Sampling distribution', 'الـ sampling distribution')),

        page(html`
          <${H2}>${t('Example 2: all samples of size 2', 'مثال 2: كل العينات بحجم 2')}</${H2}>
          <${TB} num=${true} cols=".8fr 1fr 1.7fr" rows=${[[t('no.', 'رقم'), t('values', 'القيم'), t('mean', 'المتوسط')]].concat(pick([2, 2, 4, 6], 2).map((s, i) => [i + 1, s.join(', '), `(${s.join(' + ')})/2 = <b>${sum(s) / 2}</b>`]))} />
          <${Ex} title=${t('Mean of the sample means', 'متوسط متوسطات العينات')} lines=${[texd`\bar{\bar X}=\frac{2+3+4+3+4+5}{6}=\frac{21}{6}=3.5`]} />
          <${Ex} k=${true} title=${t('Population mean', 'متوسط الـ population')} lines=${[texd`\mu=\frac{2+2+4+6}{4}=3.5`]} />
          <${P} small=${true}>${X('<b>Conclusion:</b> ' + tex`\bar{\bar X}=\mu` + ', the two values are equal. Write this sentence in the exam.', '<b>النتيجة:</b> ' + tex`\bar{\bar X}=\mu` + '، القيمتين متساويين. اكتب الجملة دي في الامتحان.')}</${P}>`),

        page(html`<${Fig} name="st-all-samples" head=${t('Watch the six means land', 'شوف الست متوسطات بيقعوا فين')} />`),

        page(html`
          <${H2}>${t('How many samples are there?', 'عندنا كام عينة؟')}</${H2}>
          <${P} small=${true}>${X('From that table, the sampling distribution of x̄ is ' + tex`P(2)=\frac16,\ P(3)=\frac26` + ', ' + tex`P(4)=\frac26,\ P(5)=\frac16` + '. The sum is 1.', 'من الجدول اللي فات، الـ sampling distribution هو: ' + tex`P(2)=\frac16,\ P(3)=\frac26` + ' و ' + tex`P(4)=\frac26,\ P(5)=\frac16` + '، والمجموع 1.')}</${P}>
          <${Def}>${X('The number of samples of size n from N values:' + texd`{}_NC_n=\frac{N!}{n!\,(N-n)!}`, 'عدد العينات اللي حجمها n من N قيمة:' + texd`{}_NC_n=\frac{N!}{n!\,(N-n)!}`)}</${Def}>
          <${P} small=${true}>${X('On the calculator: 4 nCr 2 = 6. Find it <b>first</b>; then you know when your list is complete.', 'على الآلة: ' + b('4 nCr 2 = 6') + '. احسبه <b>الأول</b>، عشان تعرف إن قايمتك كملت.')}</${P}>
          <${Box} kind="pencil">${S('How many samples?', 'كام عينة؟')}
            <${Gap} h=${6} /><${Nums} id="n-ncr" cols=${2} items=${[[4, 2], [5, 2], [5, 3], [6, 2]].map(([n, r]) => [b(`N = ${n}, n = ${r}`), nCr(n, r)])} /></${Box}>`, t('How many samples?', 'كام عينة؟')),

        page(html`
          <${H2}>${t('Samples of size 3', 'عينات حجمها 3')}</${H2}>
          <${P} small=${true}>${X('Population 12, 12, 14, 15, 20, so ' + tex`{}_5C_3=10` + ' samples.', 'القيم ' + b('12, 12, 14, 15, 20') + '، وعدد العينات ' + tex`{}_5C_3=10` + '.')}</${P}>
          <${TB} num=${true} cols="1.5fr 1fr" rows=${[[t('values', 'القيم'), t('mean', 'المتوسط')]].concat(pick([12, 12, 14, 15, 20], 3).map(s => [s.join(', '), r2(sum(s) / 3)]))} />
          <${P} small=${true}>${X(texd`\bar{\bar X}=\frac{146}{10}=14.6\qquad\mu=\frac{73}{5}=14.6`, texd`\bar{\bar X}=\frac{146}{10}=14.6\qquad\mu=\frac{73}{5}=14.6`)}</${P}>
          <${P} small=${true}>${X('The slide says "four values" but lists five, and it cuts the means (12.66 for 12.67) ‡.', 'السلايد كاتب four values وهما خمسة، وقاطع المتوسطات من غير تقريب (12.66 بدل 12.67) ‡.')}</${P}>`),

        page(html`
          <${Ex} title=${t('Revision sheet: 3, 5, 7, 9, size 2', 'شيت المراجعة: ' + b('3, 5, 7, 9') + ' وحجم العينة 2')} lines=${[t('Means: 4, 5, 6, 6, 7, 8.', 'المتوسطات: ' + b('4, 5, 6, 6, 7, 8') + '.'), texd`\bar{\bar X}=\frac{36}{6}=6\qquad\mu=\frac{24}{4}=6`]} />
          <${Box} kind="pencil">${S('The board left this one to you: population <b>2, 4, 8, 10, 5</b>, size 2.', 'السبورة سابت دي ليك: القيم ' + b('<b>2, 4, 8, 10, 5</b>') + ' وحجم العينة 2.')}
            <${Gap} h=${6} /><${Nums} id="n-bd" cols=${1} items=${[[t('number of samples', 'عدد العينات'), 10], [t('sum of the sample means', 'مجموع متوسطات العينات'), 58], [t('mean of the sample means', 'متوسط المتوسطات'), 5.8], [t('population mean', 'متوسط الـ population'), 5.8]]} />
            <${Gap} h=${6} /><${Reveal} id="rv-bd" label=${t('Show the ten means', 'ورّيني العشر متوسطات')}>${S('3, 5, 6, 3.5, 6, 7, 4.5, 9, 6.5, 7.5', 'بالترتيب: ' + b('3, 5, 6, 3.5, 6, 7, 4.5, 9, 6.5, 7.5'))}</${Reveal}></${Box}>`),

        page(html`
          <${Box} kind="exam">
            <${P} small=${true}>${X('<b>Final 2024/25 (10 points).</b> A population consists of 4, 6, 10 and 12. (1) List all samples of size 2 and compute the mean of each. (2) Compute the mean of the sample means and the population mean, and compare them.', '<b>فاينال 2024/25 (10 درجات).</b> القيم 4 و 6 و 10 و 12. (1) اكتب كل العينات بحجم 2 ومتوسط كل واحدة. (2) احسب متوسط المتوسطات ومتوسط الـ population وقارن.')}</${P}>
            <${Reveal} id="w-4s"><${TB} num=${true} cols="1fr 1.6fr" rows=${[[t('values', 'القيم'), t('mean', 'المتوسط')]].concat(pick([4, 6, 10, 12], 2).map(s => [s.join(', '), `(${s.join(' + ')})/2 = <b>${sum(s) / 2}</b>`]))} /><${Gap} h=${6} />
              <${Ex} k=${true} title=${t('Compare: equal, both 8', 'المقارنة: متساويين، الاتنين 8')} lines=${[texd`\frac{48}{6}=8\qquad\mu=\frac{32}{4}=8`]} /></${Reveal}></${Box}>`),

        page(html`
          <${Box} kind="exam">
            <${P} small=${true}>${X('<b>Final 2022/23 BS212 (10 points).</b> The same question with 2, 6, 8, 10.', '<b>فاينال 2022/23 كود BS212 (10 درجات).</b> نفس السؤال مع 2 و 6 و 8 و 10.')}</${P}>
            <${Reveal} id="w-2s"><${TB} num=${true} cols="1fr 1.6fr" rows=${[[t('values', 'القيم'), t('mean', 'المتوسط')]].concat(pick([2, 6, 8, 10], 2).map(s => [s.join(', '), `(${s.join(' + ')})/2 = <b>${sum(s) / 2}</b>`]))} /><${Gap} h=${6} />
              <${Ex} k=${true} title=${t('Compare: equal, both 6.5', 'المقارنة: متساويين، الاتنين 6.5')} lines=${[texd`\frac{39}{6}=6.5\qquad\mu=\frac{26}{4}=6.5`]} /></${Reveal}></${Box}>
          <${Talk} who="cust">${X('Ten points for six small averages. I will take that!', '10 درجات على ست متوسطات صغيرين. موافق!')}</${Talk}>`),

        page(html`
          <${H1}>${t('The central limit theorem', 'الـ central limit theorem')}</${H1}>
          <${Def}>${X('The sampling distribution of the sample means approaches a <b>normal distribution</b> as the sample size gets larger, <b>no matter what the shape of the population distribution</b>. This holds especially for sample sizes over 30.', 'توزيع متوسطات العينات بيقرب من الـ <b>normal distribution</b> كل ما حجم العينة يكبر، <b>مهما كان شكل توزيع الـ population</b>. وده بيبان خصوصاً لما الحجم يعدي 30.')}</${Def}>
          <${P} small=${true}>${X('In simple words: take more and larger samples, and the graph of their means looks more and more like a bell.', 'ببساطة: خد عينات أكتر وأكبر، ورسمة المتوسطات هتقرب أكتر وأكتر من شكل الجرس.')}</${P}>
          <${Talk} who="curve">${X('The population can be flat, skewed, ugly... its means still come to me.', 'الـ population ممكن يبقى مسطح أو مايل أو وحش، والمتوسطات بتيجيلي برضه.')}</${Talk}>`, t('Central limit theorem', 'الـ central limit theorem')),

        page(html`
          <${Dumb} qa=${[[t('Does the population itself become normal?', 'هل الـ population نفسه بيبقى normal؟'), t('No. The population never changes. Only the distribution of the <b>means</b> gets close to a bell.', 'لأ. الـ population مابيتغيرش. توزيع <b>المتوسطات</b> بس هو اللي بيقرب من الجرس.')], [t('And if the population is already normal?', 'ولو الـ population أصلاً normal؟'), t('Then x̄ is normal for <b>any</b> sample size, even 15 or 16 ‡.', 'يبقى المتوسط كمان normal <b>لأي</b> حجم عينة، حتى 15 أو 16 ‡.')]]} />
          <${Hand}>${t('Many means, one bell.', 'متوسطات كتير، وجرس واحد.')}</${Hand}>`),

        page(html`<${Fig} name="st-clt" head=${t('Pile up the sample means', 'كوّم متوسطات العينات')} />`),

        page(html`
          <${H1}>${t('A z for the mean', 'الـ z بتاعة المتوسط')}</${H1}>
          <${P} small=${true}>${X('x̄ is the mean of a sample of size n, from a population with mean μ and finite variance σ²:', 'المتوسط x̄ بتاع عينة حجمها n، من population متوسطه μ والـ variance بتاعه σ² رقم محدود:')}${X(texd`Z=\frac{\bar X-\mu}{\sigma/\sqrt n}`, texd`Z=\frac{\bar X-\mu}{\sigma/\sqrt n}`)}</${P}>
          <${Def}>${X('The standard deviation of the sample mean is called the <b>standard error</b>:' + texd`\sigma_{\bar x}=\frac{\sigma}{\sqrt n}`, 'الـ standard deviation بتاع متوسط العينة اسمه <b>standard error</b>:' + texd`\sigma_{\bar x}=\frac{\sigma}{\sqrt n}`)}</${Def}>
          <${P} small=${true}>${X('It gets <b>smaller</b> as n grows, so the means of large samples stay close to μ.', 'بيصغر كل ما n تكبر، فمتوسطات العينات الكبيرة بتفضل قريبة من μ.')}</${P}>
          <${Hand} arrow="up">${t('Lecture 7 with one change: the bottom.', 'نفس محاضرة 7 بتغيير واحد: المقام.')}</${Hand}>`, t('z for a sample mean', 'الـ z لمتوسط العينة')),

        page(html`
          <${H2}>${t('Which bottom?', 'أنهي مقام؟')}</${H2}>
          <${TB} cols="1.5fr 1fr" rows=${[[t('The question is about', 'السؤال عن'), t('Divide by', 'اقسم على')], [t('<b>one item</b>', '<b>حاجة واحدة</b>'), 'σ'], [t('the <b>mean (average)</b> of n items', '<b>متوسط</b> n حاجة'), 'σ/√n']]} />
          <${Box} kind="pencil">${S('One item (1) or the mean of a sample (M)? (Our items.)', 'حاجة واحدة (1) ولا متوسط عينة (M)؟ (من عندنا.)')}
            <${Gap} h=${4} /><${Sort} id="s-bot" bins=${[['1', 'σ'], ['M', 'σ/√n']]} items=${[[t('A bulb lives under 775 h', 'لمبة تعيش أقل من 775 ساعة'), 0], [t('16 bulbs average under 775 h', 'متوسط 16 لمبة أقل من 775 ساعة'), 1], [t('A worker earns over $480', 'عامل يكسب أكتر من 480 دولار'), 0], [t('The mean wage of 36 workers', 'متوسط أجر 36 عامل'), 1]]} /></${Box}>`),

        page(html`<${Fig} name="st-std-error" head=${t('The same 775, two different questions', 'نفس الـ 775، وسؤالين مختلفين')} />`),

        page(html`
          <${H2}>${t('The slides\' bulbs', 'لمبات السلايد')}</${H2}>
          <${P} small=${true}>${X('Bulb life is approximately normal, mean 800 hours, standard deviation 40. What is the probability that a random sample of 16 bulbs has an average life of less than 775 hours?', 'عمر اللمبة تقريباً normal، متوسطه 800 ساعة والـ standard deviation بتاعه 40. احتمال متوسط عينة 16 لمبة يبقى أقل من 775 ساعة؟')}</${P}>
          <${Ex} k=${true} title=${t('Error, z, table', 'الـ error وبعدين z وبعدين الجدول')} lines=${[texd`\frac{\sigma}{\sqrt n}=\frac{40}{\sqrt{16}}=10`, texd`z=\frac{775-800}{10}=-2.5`, texd`P(Z<-2.5)=0.5-0.4938=0.0062`]} />
          <${Box} kind="pencil">${S('Find the standard error.', 'احسب الـ standard error.')}
            <${Gap} h=${6} /><${Nums} id="n-se" cols=${2} items=${[['60/√36', 10], ['45/√36', 7.5], ['6/√16', 1.5], ['5/√81', 0.556, 0.005]].map(([s, v, e]) => [b(s), v, e])} /></${Box}>`, t('Examples with a mean', 'أمثلة على المتوسط')),

        page(html`
          <${H2}>${t('Read the words', 'افهم الكلام')}</${H2}>
          <${TB} cols="1.4fr 1fr" rows=${[[t('Words', 'الكلام'), t('Meaning', 'المعنى')], [t('within k of the mean', b('within k of the mean')), t('from μ − k to μ + k', 'من ' + b('μ − k') + ' لـ ' + b('μ + k'))], [t('more than the mean by at least k', b('more than the mean by at least k')), b('x̄ ≥ μ + k')], [t('lower by k or more', b('lower by k or more')), b('x̄ ≤ μ − k')]]} />
          <${P} small=${true}>${X('<b>Weekly wages:</b> normal, mean $455, σ = $60, a sample of 36 workers. Standard error ' + tex`\frac{60}{\sqrt{36}}=10` + '.', '<b>أجور أسبوعية:</b> متوزعة normal، متوسطها 455 دولار والـ σ بتساوي 60، وعينة 36 عامل. الـ standard error هو ' + tex`\frac{60}{\sqrt{36}}=10` + '.')}</${P}>
          <${Ex} title=${t('(a) Between $469 and $480', 'أ) بين 469 و 480 دولار')} lines=${[texd`z_1=\tfrac{469-455}{10}=1.4,\quad z_2=\tfrac{480-455}{10}=2.5`, texd`0.4938-0.4192=0.0746`]} />
          <${Hand}>${t('Same side of 0: subtract.', 'نفس الناحية من الصفر: اطرح.')}</${Hand}>`),

        page(html`
          <${Ex} title=${t('(b) Within $15 of the population mean', 'ب) في حدود 15 دولار من المتوسط')} lines=${[t('From 440 to 470, so ' + tex`z=\pm1.5` + ':', 'يعني من 440 لـ 470، والـ z هي ' + tex`\pm1.5` + ':'), texd`0.4332+0.4332=0.8664`]} />
          <${Ex} k=${true} title=${t('(c) Lower than the mean by $20 or more', 'ج) أقل من المتوسط بـ 20 دولار أو أكتر')} lines=${[texd`\bar x\le435,\quad z=\tfrac{435-455}{10}=-2`, texd`0.5-0.4772=0.0228`]} />
          <${Talk} who="cust">${X('So one worker can easily earn $435, but the average of 36 workers is hardly ever that low?', 'يعني عامل واحد عادي يكسب 435، بس متوسط 36 عامل صعب ينزل كده؟')}</${Talk}>
          <${Talk} who="curve" flip=${true}>${X('Exactly. High and low wages cancel each other inside a sample.', 'بالظبط. العالي والواطي بيعدلوا بعض جوه العينة.')}</${Talk}>`),

        page(html`<${Fig} name="st-mean-z" head=${t('Six problems, the same four lines', 'ست مسايل، ونفس الأربع سطور')} />`),

        page(html`${exam(mq('q-w15', /within \$15 of the population mean/))}
          <${Hand} arrow="up">${t('One of the wrong choices divides by σ.', 'فيه اختيار غلط بيقسم على σ.')}</${Hand}>`),

        page(html`${exam(mq('q-j76', /between 76 and 78 hours/))}`),
        page(html`${exam(mq('q-j4', /within 4 hours of the population mean/))}`),
        page(html`${exam(mq('q-j35', /by at least 3\.5 hours/))}`),

        page(html`
          <${Box} kind="exam">
            <${P} small=${true}>${X('<b>Final 2022/23 Summer (10 points).</b> An auditor takes a random sample of 36 accounts. The population mean is 260 and the population standard deviation is 45. What is the probability that the sample mean will be less than $250? (Table: 1.33 gives .4082.)', '<b>فاينال سمر 2022/23 (10 درجات).</b> مراجع حسابات خد عينة 36 حساب. متوسط الـ population هو 260 والـ standard deviation بتاعه 45. احتمال متوسط العينة يبقى أقل من 250 دولار؟ (الجدول: 1.33 بتدي .4082.)')}</${P}>
            <${Reveal} id="w-aud"><${Ex} k=${true} title=${t('Answer: 0.0918', 'الإجابة: 0.0918')} lines=${[t('n = 36 is over 30, so x̄ is approximately normal.', 'العينة 36 أكبر من 30، فالمتوسط تقريباً normal.'), texd`\frac{45}{\sqrt{36}}=7.5`, texd`z=\frac{250-260}{7.5}=-1.33`, texd`P(Z<-1.33)=0.5-0.4082=0.0918`]} /></${Reveal}></${Box}>`),

        page(html`
          <${H1}>${t('Estimation: from few to all', 'الـ estimation: من الشوية للكل')}</${H1}>
          <${Def}>${X('<b>Estimation:</b> the assignment of value(s) to a population parameter based on a value of the corresponding sample statistic.', 'الـ <b>estimation</b>: إننا ندي قيمة (أو قيم) لـ population parameter بناءً على قيمة الـ sample statistic المقابل ليه.')}</${Def}>
          <${UL} items=${A ? ['<b>1.</b> اختار عينة.', '<b>2.</b> اجمع المعلومات المطلوبة من أفرادها.', '<b>3.</b> احسب قيمة الـ sample statistic.', '<b>4.</b> ادي القيمة للـ population parameter المقابل.'] : ['<b>1.</b> Select a sample.', '<b>2.</b> Collect the required information from its members.', '<b>3.</b> Calculate the value of the sample statistic.', '<b>4.</b> Assign value(s) to the corresponding population parameter.']} />
          <${Box} kind="brain">${S('In which step do we stop being completely sure?', 'في أنهي خطوة بنبطل نبقى متأكدين تماماً؟')}
            <${Reveal} id="rv-st">${S('Step 4. Steps 1 to 3 are facts about the sample. Step 4 is about people we did not ask.', 'الخطوة 4. أول تلاتة حقايق عن العينة، والرابعة عن ناس مسألناهمش.')}</${Reveal}></${Box}>`, t('Estimation', 'الـ estimation')),

        page(html`
          <${H2}>${t('Estimate or estimator?', 'هي estimate ولا estimator؟')}</${H2}>
          <${Def}>${X('<b>Estimate:</b> the <b>value(s)</b> assigned to a population parameter based on the value of a sample statistic.', 'الـ <b>estimate</b>: <b>القيمة</b> (أو القيم) اللي بنديها للـ parameter بناءً على الـ sample statistic.')}</${Def}>
          <${Def}>${X('<b>Estimator:</b> the <b>sample statistic</b> used to estimate a population parameter.', 'الـ <b>estimator</b>: الـ <b>sample statistic</b> اللي بنستخدمه عشان نقدر الـ parameter.')}</${Def}>
          <${Box} kind="pencil">${S('A sample of textbooks has mean price $48.40. Match.', 'عينة كتب متوسط سعرها 48.40 دولار. وصّل.')}
            <${Gap} h=${6} /><${Match} id="m-est" left=${['estimator', 'estimate', 'parameter']} right=${['48.40', 'μ', 'x̄']} answer=${[2, 0, 1]} /></${Box}>`),

        page(html`${exam(mq('q-19', /^The assignment of value\(s\) to a population parameter/), mq('q-20', /is called an estimator/))}`),

        page(html`
          <${H1}>${t('One number, or a range?', 'رقم واحد ولا فترة؟')}</${H1}>
          <${Def}>${X('<b>Point estimate:</b> the value of a sample statistic that is used to estimate a population parameter. <b>One number.</b>', 'الـ <b>point estimate</b>: قيمة الـ sample statistic اللي بنقدر بيها الـ parameter. <b>رقم واحد.</b>')}</${Def}>
          <${P} small=${true}>${X('The point estimate of μ is x̄; the point estimate of σ is s.', 'الـ point estimate بتاع μ هو x̄، وبتاع σ هو s.')}</${P}>
          <${Def}>${X('<b>Interval estimate:</b> an <b>interval</b> is constructed around the point estimate, and it is stated that this interval is likely to contain the corresponding population parameter.', 'الـ <b>interval estimate</b>: بنبني <b>فترة</b> حوالين الـ point estimate، وبنقول إنها غالباً جواها الـ population parameter.')}</${Def}>
          <${Talk} who="cust">${X('A point is a spear. An interval is a net. (Our picture.)', 'النقطة زي الحربة، والفترة زي الشبكة. (تشبيه من عندنا.)')}</${Talk}>`, t('Point and interval', 'نقطة وفترة')),

        page(html`${exam(mq('q-22', /is called a point estimate/), mq('q-23', /^Estimation is a statement about/))}`),

        page(html`
          <${H2}>${t('How confident?', 'واثقين قد إيه؟')}</${H2}>
          <${Def}>${X('<b>Confidence interval</b> (book): a range of <b>values</b>, defined by the confidence level, within which the population parameter is estimated to fall.', 'الـ <b>confidence interval</b> (الكتاب): مدى من <b>القيم</b>، بيحدده الـ confidence level، ومتوقع إن الـ parameter يقع جواه.')}</${Def}>
          <${Def}>${X('<b>Confidence level</b> (book): the <b>likelihood</b>, as a percentage or a probability, that a specified interval will contain the population parameter. Written ' + tex`(1-\alpha)100\%` + '.', 'الـ <b>confidence level</b> (الكتاب): <b>احتمال</b> إن فترة معينة يبقى جواها الـ parameter، كنسبة أو كاحتمال. وبيتكتب ' + tex`(1-\alpha)100\%` + '.')}</${Def}>
          <${TB} cols=".7fr 1.6fr" rows=${[[t('Level', 'الـ level'), t('Chance to miss μ', 'احتمال تفوّت المتوسط')], ['95%', t('5 out of 100 (1 out of 20)', '5 من 100 (1 من 20)')], ['99%', t('1 out of 100', '1 من 100')]]} />`),

        page(html`<${Fig} name="st-ci-catch" head=${t('Throw the net 20 times', 'ارمي الشبكة 20 مرة')} />`),

        page(html`
          <${P} small=${true}>${X('<b>What 95% really says (book):</b> take many samples and build an interval from each one; about 95% of these intervals will contain the population mean.', '<b>معنى 95% (الكتاب):</b> لو خدنا عينات كتير وبنينا فترة من كل عينة، حوالي 95% من الفترات دي هيبقى جواها متوسط الـ population.')}</${P}>
          <${Dumb} qa=${[[t('Does μ move between samples?', 'هو μ بيتحرك من عينة للتانية؟'), t('Never. μ is one fixed number that we do not know. The <b>interval</b> moves.', 'أبداً. μ رقم ثابت إحنا مش عارفينه. <b>الفترة</b> هي اللي بتتحرك.')], [t('Does 95% mean that 95% of the workers are inside?', 'يعني 95% من العمال جوه الفترة؟'), t('No. The interval is about the <b>mean</b>, not about single workers.', 'لأ. الفترة بتتكلم عن <b>المتوسط</b>، مش عن كل عامل.')], [t('Can I ask for 100%?', 'ينفع أطلب 100%؟'), t('Only with an interval that never ends, and that tells you nothing.', 'بس بفترة ملهاش آخر، ودي مش بتقولك حاجة.')]]} />`),

        page(html`${exam(mq('q-prob', /^A confidence interval gives the probability/))}
          <${Box} kind="watch">${S('A <b>doubtful</b> sentence. By our definitions the interval gives <b>values</b> and the <b>level</b> is the probability, so we mark it False. There is no official key, and many question banks count it True.', 'جملة <b>عليها خلاف</b>. حسب التعريفات عندنا الفترة بتدي <b>قيم</b>، والـ <b>level</b> هو الاحتمال، فاعتبرناها False. مفيش إجابة رسمية، وبنوك أسئلة كتير بتحسبها True.')}</${Box}>`),

        page(html`
          <${H1}>${t('Build the interval', 'ابني الفترة')}</${H1}>
          <${Def}>${X('<b>σ known:</b>' + texd`\bar x\pm z\,\sigma_{\bar x},\quad\sigma_{\bar x}=\frac{\sigma}{\sqrt n}`, '<b>لو σ معروفة:</b>' + texd`\bar x\pm z\,\sigma_{\bar x},\quad\sigma_{\bar x}=\frac{\sigma}{\sqrt n}`)}</${Def}>
          <${Def}>${X('<b>σ not known:</b> use s from the sample.' + texd`\bar x\pm z\,s_{\bar x},\quad s_{\bar x}=\frac{s}{\sqrt n}`, '<b>لو σ مش معروفة:</b> استخدم s من العينة.' + texd`\bar x\pm z\,s_{\bar x},\quad s_{\bar x}=\frac{s}{\sqrt n}`)}</${Def}>
          <${UL} items=${A ? ['<b>1.</b> اكتب n و x̄ و σ (أو s) و z.', '<b>2.</b> احسب الخطأ ' + tex`E=z\frac{\sigma}{\sqrt n}` + '.', '<b>3.</b> الحد الأدنى: ' + tex`\bar x-E` + '.', '<b>4.</b> الحد الأعلى: ' + tex`\bar x+E` + '.', '<b>5.</b> اكتب الأدنى ≤ μ ≤ الأعلى.'] : ['<b>1.</b> Write n, x̄, σ (or s) and z.', '<b>2.</b> The error ' + tex`E=z\frac{\sigma}{\sqrt n}` + '.', '<b>3.</b> Lower limit ' + tex`\bar x-E` + '.', '<b>4.</b> Upper limit ' + tex`\bar x+E` + '.', '<b>5.</b> Write lower ≤ μ ≤ upper.']} />`, t('Large samples', 'العينات الكبيرة')),

        page(html`
          <${H2}>${t('Where does 1.96 come from?', 'الـ 1.96 جت منين؟')}</${H2}>
          <${P} small=${true}>${X('The level is the middle area. Half of it is on each side of 0: ' + tex`0.95/2=0.4750` + '. The table has .4750 at row 1.9, column .06.', 'الـ level هو المساحة اللي في النص، ونصها على كل ناحية من الصفر: ' + tex`0.95/2=0.4750` + '. والجدول فيه .4750 عند صف 1.9 وعمود .06.')}</${P}>
          <${TB} cols=".7fr 1fr 1.5fr" rows=${[[t('Level', 'الـ level'), t('0 to z', 'من 0 لـ z'), 'z'], ['90%', '0.4500', t('1.64, 1.645 or 1.65', '1.64 أو 1.645 أو 1.65')], ['95%', '0.4750', '<b>1.96</b>'], ['98%', '0.4900', '2.33'], ['99%', '0.4950', '2.58']]} />
          <${P} small=${true}>${X('0.4500 lies between .4495 (1.64) and .4505 (1.65). 0.4950 lies between .4949 (2.57) and .4951 (2.58).', 'الـ 0.4500 بين .4495 (عند 1.64) و .4505 (عند 1.65). والـ 0.4950 بين .4949 (عند 2.57) و .4951 (عند 2.58).')}</${P}>
          <${Box} kind="watch">${S('<b>Always use the z printed in the question.</b>', '<b>دايماً استخدم الـ z المكتوبة في السؤال.</b>')}</${Box}>`),

        page(html`
          <${H2}>${t('Example 3 of the slides', 'مثال 3 في السلايدات')}</${H2}>
          <${P} small=${true}>${X('A sample of 81 observations from a normal population has mean 40 and standard deviation 5. Find the 95% interval.', 'عينة 81 قيمة من population توزيعه normal، متوسطها 40 والـ standard deviation بتاعها 5. هات فترة 95%.')}</${P}>
          <${Ex} k=${true} title=${t('Error, then the limits', 'الخطأ وبعدين الحدين')} lines=${[texd`E=1.96\times\frac{5}{\sqrt{81}}=1.089`, texd`40-1.089=38.911`, texd`40+1.089=41.089`]} />
          <${Line} lo="38.911" mid="40" hi="41.089" />
          <${P} small=${true}>${X('The slide writes 38.91 and 41.08: it cuts the last digit. Rounded, the upper limit is 41.09 ‡.', 'السلايد كاتب 38.91 و 41.08 لأنه قاطع آخر رقم. بالتقريب الحد الأعلى 41.09 ‡.')}</${P}>`, t('Solved intervals', 'فترات محلولة')),

        page(html`
          <${H2}>${t('Managers\' income', 'دخل المديرين')}</${H2}>
          <${P} small=${true}>${X('A random sample of 256 managers has mean $45420. The population standard deviation is $2050.', 'عينة عشوائية 256 مدير متوسط دخلهم 45420 دولار. والـ population standard deviation بتساوي 2050 دولار.')}</${P}>
          <${Ex} title=${t('What is the population mean?', 'متوسط الـ population كام؟')} lines=${[t('It is unknown. Its point estimate is $45420.', 'مش معروف. والـ point estimate بتاعه 45420 دولار.')]} />
          <${Ex} k=${true} title=${t('A reasonable range at 95%', 'فترة معقولة عند 95%')} lines=${[texd`E=1.96\times\frac{2050}{\sqrt{256}}=251.125`, texd`45168.875\le\mu\le45671.125`]} />
          <${Hand}>${t('Check: the middle of the interval is x̄ ‡', 'راجع: نص الفترة هو x̄ ‡')}</${Hand}>
          <${P} small=${true}>${X(texd`\bar x=\frac{\text{lower}+\text{upper}}{2}`, texd`\bar x=\frac{\text{lower}+\text{upper}}{2}`)}</${P}>`),

        page(html`<${Fig} name="st-ci-build" head=${t('Six intervals, limit by limit', 'ست فترات، حد حد')} />`),

        page(html`${exam(mq('q-26', /for large samples is\s*$/))}`),
        page(html`${exam(mq('q-36', /^The standard deviation of a population is 3\./))}
          <${Hand} arrow="up">${t('Its middle must be 26.9.', 'نصها لازم يبقى 26.9.')}</${Hand}>`),
        page(html`${exam(mq('q-24', /The point estimation for the population mean is$/))}`),
        page(html`${exam(mq('q-25', /standard deviation is 35\. The 95%/))}`),
        page(html`${exam(mq('q-bk', /^A sample of 36 textbooks has a mean price/))}`),
        page(html`${exam(mq('q-46a', /^Out of hundreds of people\. You/))}`),
        page(html`${exam(mq('q-46b', /^Out of hundreds of people, you/))}`),
        page(html`${exam(mq('q-apt', /^You want to rent an unfurnished/))}`),
        page(html`${exam(mq('q-tv95', /the 95% \(z=1\.96\) confidence intervals for the estimating/))}
          <${Hand} arrow="up">${t('A sample of 15 with z? Yes: σ is known and the population is normal.', 'عينة 15 ومعاها z؟ أيوه: σ معروفة والـ population normal.')}</${Hand}>`),
        page(html`${exam(mq('q-tv90', /the 90% \(z=1\.645\) confidence intervals for the estimating/))}`),
        page(html`${exam(mq('q-law1', /the point estimate of the mean hourly charged/))}`),
        page(html`${exam(mq('q-law2', /a 90% \(z=1\.65\) confidence interval for the mean hourly charges/))}
          <${P} small=${true}>${X('The right limits are 192.15 and 213.85: the same digits in another order, so it may be a printing mistake ‡.', 'الحدين الصح 192.15 و 213.85، ونفس الأرقام بترتيب تاني، فممكن تبقى غلطة طباعة ‡.')}</${P}>`),

        page(html`
          <${Box} kind="exam">
            <${P} small=${true}>${X('<b>Final 2022/23 BS110 (10 points).</b> 100 customers who bought a "coupon special" spent an average of $24.7 with a standard deviation of $6.6. Using a 95% confidence interval (z = 1.96), estimate the mean purchased amount for all customers.', '<b>فاينال 2022/23 كود BS110 (10 درجات).</b> عينة 100 عميل اشتروا بالكوبون، صرفوا في المتوسط 24.7 دولار والـ standard deviation بتساوي 6.6. قدر متوسط صرف كل العملاء بفترة 95% (والـ z بتساوي 1.96).')}</${P}>
            <${Reveal} id="w-cou"><${Ex} k=${true} title=${t('Between $23.41 and $25.99', 'من 23.41 لـ 25.99 دولار')} lines=${[t('n is large and σ is unknown: z with s.', 'العينة كبيرة و σ مش معروفة: z مع s.'), texd`E=1.96\times\frac{6.6}{\sqrt{100}}=1.29`, texd`24.7-1.29=23.41`, texd`24.7+1.29=25.99`]} /></${Reveal}></${Box}>`),

        page(html`
          <${Box} kind="pencil">${S('<b>Book:</b> n = 100, x̄ = 30, σ = 4, z = 1.96. Three decimals.', '<b>الكتاب:</b> العينة 100، ومتوسطها 30، و σ بتساوي 4، و z بتساوي 1.96. تلات أرقام بعد العلامة.')}
            <${Gap} h=${6} /><${Nums} id="n-b1" cols=${1} items=${[['E', 0.784, 0.001], [t('lower limit', 'الحد الأدنى'), 29.216, 0.001], [t('upper limit', 'الحد الأعلى'), 30.784, 0.001]]} /></${Box}>
          <${Box} kind="pencil">${S('<b>Book exercise 2:</b> 500 men watch sports 9.75 hours a week on average, s = 2.2. The 90% interval, z = 1.65:', '<b>تمرين 2 في الكتاب:</b> 500 راجل، المتوسط 9.75 ساعة، و s بتساوي 2.2. فترة 90% مع z بتساوي 1.65:')}
            <${Gap} h=${6} /><${Nums} id="n-b2" cols=${1} items=${[[t('lower limit', 'الحد الأدنى'), 9.59, 0.005], [t('upper limit', 'الحد الأعلى'), 9.91, 0.005]]} /></${Box}>`),

        page(html`
          <${H1}>${t('Wide or narrow?', 'واسعة ولا ضيقة؟')}</${H1}>
          <${P} small=${true}>${X('Three things decide the width: the <b>sample size</b> n, the <b>variability</b> in the population (σ, usually estimated by s), and the <b>level of confidence</b>.', 'تلات حاجات بتحدد العرض: <b>حجم العينة</b> n، و<b>تشتت</b> الـ population (σ، وغالباً بنقدرها بـ s)، والـ <b>confidence level</b>.')}</${P}>
          <${TB} cols="1.5fr 1fr" rows=${[[t('Change', 'التغيير'), t('Width', 'العرض')], [t('n increases', 'لو n زادت'), t('<b>narrower</b>', '<b>أضيق</b>')], [t('σ (or s) increases', 'لو σ (أو s) زادت'), t('wider', 'أوسع')], [t('confidence level increases', 'لو الـ confidence level زاد'), t('wider', 'أوسع')]]} />
          <${P} small=${true}>${X('To be more sure, we must accept a wider range. And because of the square root, <b>four times</b> the sample gives <b>half</b> the width ‡.', 'عشان تبقى متأكد أكتر لازم تقبل فترة أوسع. وبسبب الجذر، <b>أربع أضعاف</b> العينة بتدي <b>نص</b> العرض ‡.')}</${P}>
          <${Ex} k=${true} title=${t('Ours: x̄ = 150, s = 16, n = 64', 'من عندنا: ' + b('x̄ = 150, s = 16, n = 64'))} lines=${[t('Standard error 2.', 'الـ standard error بيساوي 2.'), texd`95\%:\ 150\pm3.92`, texd`99\%:\ 150\pm5.16`]} />`, t('Width', 'عرض الفترة')),

        page(html`<${Fig} name="st-ci-width" head=${t('Turn one knob at a time', 'لف مفتاح واحد كل مرة')} />`),

        page(html`
          <${Fireside} sub=${t('Tonight: Point and Interval. (Our own dialogue.)', 'الليلة: النقطة والفترة. (حوار من عندنا.)')} />
          <${Chat} names=${[t('Point', 'النقطة'), t('Interval', 'الفترة')]} lines=${[
            [0, t('I am short and clear: the mean is $48.40.', 'أنا مختصرة وواضحة: المتوسط 48.40 دولار.')],
            [1, t('And how far are you from μ?', 'وإنتي بعيدة عن μ قد إيه؟')],
            [0, t('I cannot say.', 'مش عارفة.')],
            [1, t('I can: from 47.16 to 49.64, at 90%.', 'أنا عارفة: من 47.16 لـ 49.64، عند 90%.')],
            [0, t('But you need me. I am your centre.', 'بس إنتي محتاجاني. أنا نصك بالظبط.')],
            [1, t('True. You plus and minus the error: that is me.', 'صح. إنتي زائد وناقص الخطأ، دي أنا.')]]} />`),

        page(html`
          <${H1}>${t('Book: small samples meet t', 'الكتاب: العينات الصغيرة والـ t')}</${H1}>
          <${P} small=${true}>${X('σ unknown, a small sample (n &lt; 30) and a normal population: use t.', 'لو σ مش معروفة، والعينة صغيرة (أقل من 30)، والـ population توزيعه normal: استخدم t.')}${X(texd`\bar x\pm t\,\frac{s}{\sqrt n},\quad df=n-1`, texd`\bar x\pm t\,\frac{s}{\sqrt n},\quad df=n-1`)}</${P}>
          <${TB} cols=".9fr 1.3fr 1.1fr" rows=${[['σ', t('Sample', 'العينة'), t('Use', 'استخدم')], [t('known', 'معروفة'), t('n ≥ 30', '30 أو أكتر'), t('z with σ', 'الـ z مع σ')], [t('known', 'معروفة'), t('n &lt; 30, normal', 'أقل من 30 و normal'), t('z with σ', 'الـ z مع σ')], [t('unknown', 'مش معروفة'), t('n ≥ 30', '30 أو أكتر'), t('z with s', 'الـ z مع s')], [t('unknown', 'مش معروفة'), t('n &lt; 30, normal', 'أقل من 30 و normal'), t('<b>t</b> with s', 'الـ <b>t</b> مع s')]]} />
          <${P} small=${true}>${X('Small and <b>not normal</b>: a nonparametric method, not in this course.', 'صغيرة و<b>مش normal</b>: طريقة nonparametric، ودي بره المادة.')}</${P}>
          <${P} small=${true}>${X('<b>n = 30 exactly:</b> the slides say z above 30 and t below 30; the board, the book and the revision sheet write z for n ≥ 30.', '<b>العينة 30 بالظبط:</b> السلايدات: z فوق 30 و t تحتها. السبورة والكتاب وشيت المراجعة: z من أول 30.')}</${P}>`, t('The t distribution (book)', 'توزيع t (الكتاب)')),

        page(html`<${Fig} name="st-z-or-t" head=${t('Three questions, one letter', 'تلات أسئلة، وحرف واحد')} />`),

        page(html`
          <${H2}>${t('Who is t?', 'مين هو t؟')}</${H2}>
          <${UL} items=${A ? ['زي z: متصل، وشكل جرس، ومتماثل، ومتوسطه 0.', 'هو <b>عيلة</b>، والـ parameter الوحيد هو الـ <b>degrees of freedom</b>: ' + tex`df=n-1` + '.', 'أوطى وأعرض من z، وبيقرب منه كل ما n تكبر.'] : ['Like z: continuous, bell shaped, symmetrical, mean 0.', 'It is a <b>family</b> with only one parameter, the <b>degrees of freedom</b> ' + tex`df=n-1` + '.', 'Flatter and more spread out than z, and it approaches z as n increases.']} />
          <${Ex} title=${t('Its standard deviation, for df = 9', 'الـ standard deviation بتاعه لما df بتساوي 9')} lines=${[texd`\sqrt{\frac{df}{df-2}}=\sqrt{\frac97}=1.134`]} />
          <${TB} num=${true} cols="1fr 1fr 1fr 1fr" rows=${[['df', '0.05', '0.025', '0.005'], ['9', '1.833', '2.262', '3.250'], ['16', '<b>1.746</b>', '2.120', '2.921'], ['24', '1.711', '2.064', '<b>2.797</b>'], ['∞', '1.645', '1.960', '2.576']]} />
          <${P} small=${true}>${X('Row = df, column = area in the <b>right tail</b>. For an interval each tail has ' + tex`\frac{\alpha}{2}` + ': 99% gives 0.005. The last row is z.', 'الصف هو df، والعمود هو مساحة <b>الطرف اليمين</b>. وفي الفترة كل طرف فيه ' + tex`\frac{\alpha}{2}` + '، يعني 99% بتدي 0.005. وآخر صف هو z.')}</${P}>`),

        page(html`
          <${Ex} k=${true} title=${t('Book exercise 1: 25 policyholders', 'تمرين 1 في الكتاب: 25 عميل تأمين')} lines=${[t('Mean $685, s = 74, normal population, 99%. So df = 24 and t = 2.797.', 'المتوسط 685 دولار، و s بتساوي 74، والـ population توزيعه normal، والـ level هو 99%. يبقى df بتساوي 24 و t بتساوي 2.797.'), texd`E=2.797\times\frac{74}{\sqrt{25}}=41.40`, texd`643.60\le\mu\le726.40`]} />
          <${Box} kind="pencil">${S('z or t? Each population is normal. (Ours.)', 'هي z ولا t؟ وكل population توزيعه normal. (من عندنا.)')}
            <${Gap} h=${4} /><${Sort} id="s-zt" bins=${[['z', 'z'], ['t', 't']]} items=${[[t('σ known, n = 15', 'الـ σ معروفة والعينة 15'), 0], [t('only s, n = 100', 'معانا s بس والعينة 100'), 0], [t('only s, n = 12', 'معانا s بس والعينة 12'), 1]]} /></${Box}>`),

        page(html`
          <${H1}>${t('Book: a proportion', 'الكتاب: النسبة')}</${H1}>
          <${P} small=${true}>${X('A <b>population proportion</b> p is the part of the population that has some attribute (pays cash, is defective). Its point estimate is the sample proportion ' + tex`\bar p=\frac xn` + '.', 'الـ <b>population proportion</b> p هو جزء الـ population اللي عنده صفة معينة (بيدفع كاش، أو فيه عيب). والـ point estimate بتاعه نسبة العينة ' + tex`\bar p=\frac xn` + '.')}</${P}>
          <${Def}>${X('Large samples:' + texd`\bar p\pm z\sqrt{\frac{\bar p(1-\bar p)}{n}}`, 'للعينات الكبيرة:' + texd`\bar p\pm z\sqrt{\frac{\bar p(1-\bar p)}{n}}`)}</${Def}>
          <${Ex} k=${true} title=${t('16 of 50 students were bitten by a dog (95%)', 'من 50 طالب، 16 عضهم كلب (95%)')} lines=${[texd`\bar p=\frac{16}{50}=0.32`, texd`1.96\sqrt{\frac{0.32\times0.68}{50}}=0.13`, texd`0.19\le p\le0.45`]} />`, t('A proportion (book)', 'النسبة (الكتاب)')),

        page(html`
          <${Ex} title=${t('Will the merger pass?', 'الاندماج هيعدي؟')} lines=${[t('1600 of 2000 members plan to vote yes; at least 0.75 are needed.', 'من 2000 عضو، 1600 ناويين يوافقوا، والمطلوب 0.75 على الأقل.'), texd`\bar p=0.80,\quad1.96\sqrt{\tfrac{0.80\times0.20}{2000}}=0.018`, texd`0.782\le p\le0.818`, t('The whole interval is above 0.75: it will likely pass.', 'الفترة كلها فوق 0.75، فغالباً هيعدي.')]} />
          <${Box} kind="pencil">${S('<b>Book exercise 3:</b> 12% of 50 auto claims were fraudulent. The 99% interval, z = 2.58, as decimals:', '<b>تمرين 3 في الكتاب:</b> من 50 مطالبة تأمين عربيات، 12% كانوا نصب. فترة 99% مع z بتساوي 2.58، بالأرقام العشرية:')}
            <${Gap} h=${6} /><${Nums} id="n-pr" cols=${1} items=${[['E', 0.119, 0.001], [t('lower limit', 'الحد الأدنى'), 0.001, 0.0006], [t('upper limit', 'الحد الأعلى'), 0.239, 0.001]]} /></${Box}>`),

        page(html`
          <${Bullets} items=${A ? ['الـ random sample: كل فرد ليه نفس <b>الفرصة</b>.', 'الـ sampling distribution: توزيع الـ <b>statistic</b>. ومتوسط متوسطات العينات بيساوي <b>μ</b>.', 'عدد العينات: ' + b('N nCr n') + '، احسبه الأول.', 'الـ CLT: عينات أكبر، والمتوسطات بتقرب من <b>الجرس</b>.', 'حاجة واحدة: اقسم على σ. متوسط: اقسم على ' + tex`\frac{\sigma}{\sqrt n}` + '.', 'الـ estimator هو الـ statistic، والـ estimate هو <b>الرقم</b>.', 'الفترة: ' + tex`\bar x\pm z\frac{\sigma}{\sqrt n}` + '، ونصها x̄.', 'لو n كبرت تضيق، ولو σ أو الـ level زادوا توسع.', 'معاك s بس وعينة أقل من 30: <b>t</b> والـ df هي n ناقص 1.'] : ['Random sample: every member has the same <b>chance</b>.', 'Sampling distribution: the distribution of a <b>statistic</b>. The mean of the sample means is <b>μ</b>.', 'Number of samples: N nCr n. Find it first.', 'CLT: larger samples, and the means come close to a <b>bell</b>.', 'One item: divide by σ. A mean: divide by ' + tex`\frac{\sigma}{\sqrt n}` + '.', 'The estimator is the statistic, the estimate is <b>the number</b>.', 'Interval: ' + tex`\bar x\pm z\frac{\sigma}{\sqrt n}` + ', centred on x̄.', 'n up: narrower. σ or the level up: wider.', 'Only s and n under 30: <b>t</b> with df = n − 1.']} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('The mean is in your net', 'المتوسط بقى في الشبكة')}</${H1}>
            <${P}>${t('Error, minus, plus, and the interval is done. Next chapter: someone makes a claim, and we test it.', 'الخطأ، ناقص، زائد، والفترة خلصت. والفصل الجاي: حد بيدّعي حاجة، وإحنا هنختبرها.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [8], t: Date.now() } }}>${t('Take the Lecture 8 quiz', 'حل كويز المحاضرة 8')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 8, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 8, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
