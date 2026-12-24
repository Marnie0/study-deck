// Head First chapter for Statistics and Probability Lecture 7 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Continuous variables and the normal distribution: shape, parameters, density, z, the course table, the six cases, problems from x to z, number of students, backwards,
// density functions, uniform and exponential. Facts, examples and questions come from the lecture's notes; lines marked "ours" are ours. Bells and table numbers are computed here.
(function () {
  const H = window.HF; H.chapters.stat = H.chapters.stat || {};
  const { html, T } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-stat7')) {
    const s = document.createElement('style'); s.id = 'hf-css-stat7';
    s.textContent = `
.hfb .hf-stat7-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-stat7-tb > span{ padding:4px 7px; font-size:14px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; }
.hfb .hf-stat7-tb > span.h{ font:800 13.5px/1.3 var(--body); background:var(--hf-line); color:var(--paper); border-top:0; }
.hfb .hf-stat7-tb > span.k{ font-weight:700; background:var(--hf-grey); } .hfb .hf-stat7-tb > span.t{ font-weight:800; border-top:2px solid var(--hf-line); }
.hfb .hf-stat7-tb.num > span{ text-align:center; padding:3px 4px; font-family:var(--mono); font-size:13.5px; font-variant-numeric:tabular-nums; } .hfb .hf-stat7-tb.num > span.h{ font-family:var(--body); font-size:13px; }
.hf-ar .hf-stat7-tb:not(.num) > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; font-size:13.5px; }
.hfb .hf-stat7-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-stat7-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); }
.hfb .hf-stat7-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--hf-k); }
.hfb .hf-stat7-two p{ margin:0; font-size:14px; line-height:1.34; color:var(--ink); } .hf-ar .hf-stat7-two p{ font-size:13.5px; line-height:1.55; font-family:"IBM Plex Sans Arabic", var(--body); }
.hfb .hf-stat7-ex{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 10px 7px; background:var(--paper); }
.hfb .hf-stat7-ex.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 30%, transparent); }
.hfb .hf-stat7-ex > b.t{ display:block; font:800 13.5px/1.25 var(--body); color:var(--hf-k); margin-bottom:3px; } .hf-ar .hf-stat7-ex > b.t{ font-family:"IBM Plex Sans Arabic", var(--body); font-size:14px; }
.hfb .hf-stat7-ex p{ margin:0 0 3px; font-size:14px; line-height:1.38; color:var(--ink); } .hfb .hf-stat7-ex p:last-child{ margin-bottom:0; } .hf-ar .hf-stat7-ex p{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-stat7-pre{ margin:0; font:600 13.5px/1.42 var(--mono); white-space:pre; direction:ltr; text-align:left; background:var(--hf-grey); border-left:3px solid var(--hf-k); padding:6px 9px; color:var(--ink); overflow:hidden; font-variant-ligatures:none; }
.hfb .hf-stat7-svg{ display:block; width:100%; height:auto; direction:ltr; } .hfb .hf-stat7-svg text{ fill:var(--ink); font:600 14.5px var(--body); } .hfb .hf-stat7-svg text.k{ fill:var(--hf-k); font-weight:800; } .hfb .hf-stat7-svg text.g{ fill:var(--graphite); }
.hfb .hf-stat7-svg .ax{ fill:none; stroke:var(--graphite); stroke-width:1.6; } .hfb .hf-stat7-svg .b{ fill:color-mix(in srgb, var(--hf-k) 32%, var(--paper)); stroke:var(--hf-k); stroke-width:1.8; } .hfb .hf-stat7-svg .c{ fill:none; stroke:var(--hf-red); stroke-width:2.8; stroke-linejoin:round; } .hfb .hf-stat7-svg .d{ fill:var(--hf-k); } .hfb .hf-stat7-svg .r{ fill:var(--hf-red); }
.hfb .hf-stat7-nu{ display:grid; gap:6px 10px; align-items:center; direction:ltr; }
.hfb .hf-stat7-nu label{ display:flex; align-items:center; justify-content:space-between; gap:6px; font:600 14px/1.2 var(--body); color:var(--ink); min-width:0; } .hf-ar .hf-stat7-nu label{ font-family:"IBM Plex Sans Arabic", var(--body); }
.hfb .hf-stat7-nu input{ width:62px; flex:none; box-sizing:border-box; height:32px; font:700 16px/1 var(--mono); text-align:center; border:1.6px solid var(--faint); border-radius:6px; background:var(--paper); color:var(--ink); padding:0 2px; }
.hfb .hf-stat7-nu input.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 12%, var(--paper)); } .hfb .hf-stat7-nu input.no{ border-color:var(--hf-red); color:var(--hf-red); }
`;
    document.head.appendChild(s);
  }

  // type the numbers, then check: items [label, right answer, tolerance]
  function Nums({ id, cols = 2, items }) {
    const ar = useAr(), [v, setV] = H.K.useSlot(id, {}), [ck, setCk] = H.K.useSlot(id + ':c', false);
    const rd = s => { const m = String(s == null ? '' : s).trim().replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[−–]/g, '-').replace(/[,٫]/g, '.').replace(/[%°]/g, ''); return /^[+-]?(\d+\.?\d*|\.\d+)$/.test(m) ? +m : null; };
    const good = i => { const x = rd(v[i]); return x != null && Math.abs(x - items[i][1]) <= (items[i][2] || 0) + 1e-9; }, right = items.filter((_, i) => good(i)).length;
    return html`<div className="hf-in"><div className="hf-stat7-nu" style=${{ gridTemplateColumns: `repeat(${cols}, minmax(0,1fr))` }}>${items.map((it, i) => html`<label key=${i}>${T(it[0])}<input inputMode="decimal" autoComplete="off" aria-label=${String(it[0]).replace(/<[^>]+>/g, '')} value=${v[i] == null ? '' : v[i]} className=${ck && v[i] ? (good(i) ? 'ok' : 'no') : ''} onChange=${e => { setV(Object.assign({}, v, { [i]: e.target.value })); setCk(false); }} /></label>`)}</div>
      <div className="hf-row" style=${{ marginTop: '8px' }}><button className="hf-btn solid" disabled=${!Object.keys(v).length} onClick=${() => setCk(true)}>${ar ? 'صحّح' : 'Check'}</button><button className="hf-btn" onClick=${() => { setV(Object.fromEntries(items.map((it, i) => [i, String(it[1])]))); setCk(true); }}>${ar ? 'ورّيني' : 'Show me'}</button>${ck && html`<span className="hf-score"><bdi dir="ltr">${right} / ${items.length}</bdi></span>`}</div></div>`;
  }
  const Svg = ({ h, label, children }) => html`<svg className="hf-stat7-svg hf-in" viewBox=${'0 0 320 ' + h} role="img" aria-label=${label}>${children}</svg>`;
  const TB = ({ cols, rows, head = true, num, tot }) => html`<div className=${'hf-stat7-tb hf-in' + (num ? ' num' : '')} dir=${num ? 'ltr' : null} style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : tot && i === rows.length - 1 ? 't' : j === 0 ? 'k' : ''}>${T(String(c))}</span>`))}</div>`;
  const Two = ({ a, b }) => html`<div className="hf-stat7-two hf-in"><div><b className="t">${T(a[0])}</b><p>${T(a[1])}</p></div><div><b className="t">${T(b[0])}</b><p>${T(b[1])}</p></div></div>`;
  const Ex = ({ title, k, lines }) => html`<div className=${'hf-stat7-ex hf-in' + (k ? ' k' : '')}><b className="t">${T(title)}</b>${lines.map((l, i) => html`<p key=${i}>${T(l)}</p>`)}</div>`;
  const Pre = ({ lines }) => html`<pre className="hf-stat7-pre hf-in">${lines.join('\n')}</pre>`;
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

  H.chapters.stat[7] = {
    title: 'Continuous Variables and the Normal Distribution', kicker: 'Chapter 7', run: 'under the bell',
    ar: { title: 'المتغير المتصل والـ normal distribution', kicker: 'الفصل 7', run: 'تحت الجرس' },
    pages(K, kit) {
      const { H1, H2, H3, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 7), arQ = ((window.AR && window.AR.stat && window.AR.stat.lectures && window.AR.stat.lectures[7]) || {}).quiz || [];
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
          <${Box} kind="brain">${S('The bus comes "in about 10 minutes". What is the probability that it comes after <b>exactly</b> 10.000000 minutes, not a millionth more or less?', 'الأتوبيس جاي "كمان حوالي 10 دقايق". إيه احتمال ييجي بعد 10 دقايق <b>بالظبط</b>، من غير ولا جزء من المليون زيادة أو نقص؟')}</${Box}>
          <${P} small=${true}>${X('Practically never. But "between 9 and 11 minutes" is a good question. Today we ask only about <b>ranges</b>. (Our example.)', 'عملياً مستحيل. لكن "بين 9 و 11 دقيقة" سؤال منطقي. النهارده كل أسئلتنا عن <b>مدى</b> من القيم. (مثال من عندنا.)')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('A mistake in the material, corrected, or a small addition of ours.', 'غلطة في المادة واتصلّحت، أو إضافة صغيرة من عندنا.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('From Lectures 4 to 6: mean μ and standard deviation σ.', 'محتاج من محاضرات 4 لـ 6: المتوسط والـ standard deviation.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">7</span><span className="t">${A ? html`الفصل السابع<br/>المنحنى الـ normal` : html`Chapter seven<br/>The normal curve`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Life Under the Bell', 'الحياة تحت الجرس')}</${H1}></div>
          <${Bell} lo=${-0.5} hi=${1} marks=${[[-0.5, '45'], [1, '60']]} mid="50" label="A bell with the part from 45 to 60 shaded" />
          <${Talk} who="mgr">${X('How many of our computers are built in 45 to 60 minutes?', 'كام كمبيوتر عندنا بيتجمع في وقت بين 45 و 60 دقيقة؟')}</${Talk}>
          <${Talk} who="curve" flip=${true}>${X('Give me the mean and the standard deviation. The answer is an <b>area</b> under me.', 'هات المتوسط والـ standard deviation. والإجابة <b>مساحة</b> تحتي.')}</${Talk}>
          <${Hand} arrow="right">${t('This question keeps coming back in the exams, with other numbers!', 'السؤال ده بيتكرر في الامتحانات بأرقام مختلفة!')}</${Hand}>`, t('Continuous variables', 'المتغير المتصل')),

        page(html`
          <${H1}>${t('Do you count it or measure it?', 'بتعدّها ولا بتقيسها؟')}</${H1}>
          <${Def}>${X('<b>Continuous random variable:</b> it can assume <b>any value over an interval</b>. The number of values in any interval is infinite, so its possible values are <b>infinite</b>.', 'الـ <b>continuous random variable</b>: متغير ممكن ياخد <b>أي قيمة جوه فترة</b>. وعدد القيم في أي فترة لا نهائي، فقيمه الممكنة <b>لا نهائية</b>.')}</${Def}>
          <${TB} cols="1fr 1fr" rows=${[[t('Discrete', 'الـ discrete'), t('Continuous', 'الـ continuous')], [t('values are countable', 'قيمه بتتعد'), t('any value over an interval', 'أي قيمة جوه فترة')], [t('cars, number of heads', 'عربيات، عدد مرات الـ head'), t('time, height, income, weight', 'وقت، طول، دخل، وزن')], [t('P(X = a) can be more than 0', 'احتمال قيمة واحدة ممكن يزيد عن صفر'), t('<b>P(X = a) = 0</b>', 'احتمال قيمة واحدة <b>صفر</b>')], [t('add probabilities', 'اجمع احتمالات'), t('find the <b>area</b> under a curve', 'هات <b>المساحة</b> تحت منحنى')], [t('binomial, Poisson', 'زي binomial و Poisson'), t('normal (uniform and exponential in the book)', 'زي normal (وفي الكتاب uniform و exponential)')]]} />
          <${Hand}>${t('Count it: discrete. Measure it: continuous.', 'لو بتعد يبقى discrete، ولو بتقيس يبقى continuous.')}</${Hand}>`),

        page(html`
          <${H2}>${t('One single value: probability 0', 'قيمة واحدة: احتمالها صفر')}</${H2}>
          <${P} small=${true}>${X('There are infinitely many values, so' + texd`P(X=a)=0` + 'We can find the probability of a <b>range of values</b> only (course book 6.5).', 'القيم لا نهائية، يبقى' + texd`P(X=a)=0` + 'وبنحسب احتمال <b>مدى من القيم</b> بس (كتاب المادة 6.5).')}</${P}>
          <${Def}>${X('So the equal sign changes nothing:' + texd`P(X<a)=P(X\le a)`, 'وعشان كده علامة اليساوي مش بتفرق:' + texd`P(X<a)=P(X\le a)`)}</${Def}>
          <${Box} kind="watch">${S('Only for continuous variables. With <b>binomial and Poisson</b> the equal sign <b>does</b> change the answer.', 'ده في المتصل بس. في الـ <b>binomial والـ Poisson</b> علامة اليساوي <b>بتغير</b> الإجابة.')}</${Box}>
          <${Dumb} qa=${[[t('X is normal with mean 50. Is P(X = 50) equal to 0.5?', 'لو المتوسط 50، هل احتمال X تساوي 50 هو 0.5؟'), t('No, it is <b>0</b>. The 0.5 belongs to a whole side: P(X &lt; 50) = 0.5.', 'لأ، ده <b>صفر</b>. الـ 0.5 بتاعة ناحية كاملة، يعني احتمال X أقل من 50.')]]} />`),

        page(html`
          <${Box} kind="pencil">${S('Count it (D) or measure it (C)?', 'بتتعد (D) ولا بتتقاس (C)؟')}
            <${Gap} h=${4} /><${Sort} id="s-dc" bins=${[['D', 'discrete'], ['C', 'continuous']]} items=${[[t('number of students in a hall', 'عدد الطلبة في مدرج'), 0], [t('battery life', 'عمر البطارية'), 1], [t('calls received in one hour', 'المكالمات في ساعة'), 0], [t('height of a student', 'طول طالب'), 1], [t('time to finish an exam', 'وقت حل الامتحان'), 1], [t('defective pens in a box', 'الأقلام البايظة في علبة'), 0], [t('weekly income', 'الدخل الأسبوعي'), 1]]} /></${Box}>
          <${Talk} who="clock">${X('I can say 10, 10.5, 10.51, 10.513... you never finish my list.', 'أنا أقول 10 أو 10.5 أو 10.51 أو 10.513... قايمتي مابتخلصش.')}</${Talk}>`),

        page(html`
          <${H1}>${t('Meet the bell', 'اتعرف على الجرس')}</${H1}>
          <${P} small=${true}>${X('The <b>normal distribution</b> is the most important of all continuous probability distributions.', 'الـ <b>normal distribution</b> هو أهم توزيع في كل التوزيعات المتصلة.')}</${P}>
          <${Bell} mid="μ" h=${90}><path className="ax" strokeDasharray="4 3" d="M160 90V8" /><text className="k" x="138" y="70" textAnchor="middle">0.5</text><text className="k" x="182" y="70" textAnchor="middle">0.5</text><text className="g" x="14" y="80">−∞</text><text className="g" x="306" y="80" textAnchor="end">+∞</text></${Bell}>
          <${UL} items=${A ? ['شكله زي <b>الجرس</b> (bell shaped).', '<b>متماثل</b> (symmetrical) حوالين المتوسط: النصين زي بعض.', 'بيمتد من <b>سالب ما لا نهاية لموجب ما لا نهاية</b>. الـ tails بتقرب من المحور ونظرياً مش بتنتهي.', 'المتوسط والـ median والـ mode <b>متساويين</b>، تحت القمة.', 'المساحة الكلية <b>1</b>، وكل نص <b>0.5</b>.'] : ['It is <b>bell shaped</b>.', 'It is <b>symmetrical around the mean</b>: two identical halves.', 'It ranges from <b>minus infinity to plus infinity</b>. The tails get closer to the axis but, in theory, never end.', '<b>Mean, median and mode are equal</b>, under the top.', 'The <b>total area is 1</b>, so each half is <b>0.5</b>.']} />
          <${Hand}>${t('Remember this 0.5. It is in almost every problem.', 'احفظ الـ 0.5 دي، هتقابلك في كل مسألة تقريباً.')}</${Hand}>`, t('The normal curve', 'المنحنى الـ normal')),

        page(html`<${Fig} name="st-normal-facts" head=${t('The bell, one fact at a time', 'الجرس، صفة صفة')} />`),

        page(html`
          ${exam(mq('q-bell', /^The shape of the normal distribution curve/))}
          <${Dumb} qa=${[[t('Do the tails ever touch the axis?', 'الـ tails بتلمس المحور في الآخر؟'), t('In theory, never. In practice almost nothing is left after 3.59, the last row of the course table ‡.', 'نظرياً لأ. وعملياً بعد 3.59، آخر صف في جدول المادة، مابيفضلش حاجة تقريباً ‡.')], [t('Why are mean, median and mode equal?', 'ليه المتوسط والـ median والـ mode متساويين؟'), t('The top (mode) is in the middle, and the middle cuts the area in two equal halves (median). Because the halves match, the mean is there too ‡.', 'القمة (mode) في النص، والنص بيقسم المساحة نصين (median)، ولأن الناحيتين متماثلتين المتوسط هناك برضه ‡.')]]} />`),
        page(html`
          <${H1}>${t('Two knobs: μ and σ', 'مفتاحين بس: μ و σ')}</${H1}>
          <${P} small=${true}>${X('The mean μ and the standard deviation σ are the <b>parameters</b> of the normal distribution. Given these two values, we can find the area under the curve for any interval.', 'المتوسط μ والـ standard deviation هما الـ <b>parameters</b> بتوع التوزيع. لو عندك القيمتين دول تقدر تجيب المساحة لأي فترة.')}</${P}>
          <${P} small=${true}>${X('There is not just one normal curve but a <b>family</b>: each pair of values gives a different curve.', 'مفيش منحنى واحد، دي <b>عيلة</b> منحنيات: كل قيمتين بيدوا منحنى مختلف.')}</${P}>
          <${TB} cols="1.15fr 1fr" rows=${[[t('Change', 'التغيير'), t('The curve', 'المنحنى')], [t('μ larger, σ the same', 'المتوسط كبر و σ ثابتة'), t('moves <b>right</b>, same shape', 'يتحرك <b>يمين</b> بنفس الشكل')], [t('σ larger, μ the same', 'الـ σ كبرت والمتوسط ثابت'), t('<b>lower and wider</b>', '<b>يوطى ويعرض</b>')], [t('σ smaller, μ the same', 'الـ σ صغرت والمتوسط ثابت'), t('<b>higher and narrower</b>', '<b>يعلى ويضيق</b>')]]} />
          <${Talk} who="curve">${X('The area under me stays 1. If you squeeze me, I grow taller.', 'مساحتي دايماً 1. لو ضغطت عليّا من الجنبين هطول.')}</${Talk}>
          <${Hand}>${t('μ says where. σ says how wide.', 'المتوسط بيقول فين، و σ بتقول عريض قد إيه.')}</${Hand}>`, t('Mean and standard deviation', 'الـ parameters')),

        page(html`<${Fig} name="st-mu-sigma" head=${t('The two figures of the slide', 'رسمتين السلايد')} />`),

        page(html`
          <${Fireside} sub=${t('Tonight: who runs the bell? (Our own dialogue.)', 'الليلة: مين اللي بيحكم الجرس؟ (حوار من عندنا.)')} />
          <${Chat} names=${[t('Mean μ', 'المتوسط'), t('Sigma σ', 'سيجما')]} lines=${[
            [0, t('I decide where the bell stands. 20, 30, 40: it follows me.', 'أنا بقول الجرس يقف فين. 20 أو 30 أو 40، بييجي ورايا.')],
            [1, t('And I decide its shape. With 5 it is tall, with 16 it lies down.', 'وأنا بقول شكله. مع 5 طويل، ومع 16 نايم.')],
            [0, t('So you change the area?', 'يعني إنت بتغير المساحة؟')],
            [1, t('Never. Lower means wider. The area is always 1.', 'أبداً. لما يوطى بيعرض، والمساحة دايماً 1.')],
            [0, t('In the standard normal I am 0.', 'في الـ standard normal أنا بصفر.')],
            [1, t('And I am 1. Together we are the parameters.', 'وأنا بواحد. وإحنا الاتنين الـ parameters.')]
          ]} />`),

        page(html`
          <${H2}>${t('The formula behind the curve', 'المعادلة اللي ورا المنحنى')}</${H2}>
          <${P} small=${true}>${X('The density of the normal random variable X with mean μ and variance σ²:', 'معادلة الكثافة لمتغير X متوسطه μ والـ variance بتاعه σ²:')}${X(texd`n(x;\mu,\sigma)=\frac{1}{\sqrt{2\pi}\,\sigma}\,e^{-\frac{1}{2\sigma^2}(x-\mu)^2}`, texd`n(x;\mu,\sigma)=\frac{1}{\sqrt{2\pi}\,\sigma}\,e^{-\frac{1}{2\sigma^2}(x-\mu)^2}`)}</${P}>
          <${UL} items=${A ? ['قيم x من ' + tex`-\infty` + ' لـ ' + tex`\infty` + '، و ' + b('π = 3.14159...') + ' و ' + b('e = 2.71828...'), 'متوسط الدالة دي μ والـ variance بتاعها σ²، يبقى الـ standard deviation هو σ.'] : ['x goes from ' + tex`-\infty` + ' to ' + tex`\infty` + '; π = 3.14159... and e = 2.71828...', 'Its mean is μ and its variance is σ², so its standard deviation is σ.']} />
          <${Def}>${X('<b>Probability is an area.</b> P(a &lt; X &lt; b) is the area under the curve between a and b.', '<b>الاحتمال هنا مساحة.</b> احتمال X بين a و b هو المساحة تحت المنحنى بينهم.')}</${Def}>
          <${Box} kind="relax">${S('We do <b>not</b> integrate this by hand. We change to z and use a <b>table</b>.', 'مش هنعمل تكامل للدالة دي بإيدينا. هنحول لـ z ونستخدم <b>جدول</b>.')}</${Box}>`, t('The density function', 'دالة الكثافة')),

        page(html`
          <${H1}>${t('One table for all the bells', 'جدول واحد لكل الأجراس')}</${H1}>
          <${Def}>${X('A normal distribution whose <b>mean is zero</b> and <b>standard deviation is one</b> is called the <b>standard normal distribution</b>.', 'الـ normal distribution اللي <b>متوسطه صفر</b> والـ <b>standard deviation بتاعه 1</b> اسمه <b>standard normal distribution</b>.')}</${Def}>
          <${P} small=${true}>${X('Its variance is also 1, and its mean, median and mode are all 0. Any normal distribution can be converted to it:', 'الـ variance بتاعه برضه 1، والمتوسط والـ median والـ mode كلهم صفر. وأي normal distribution بنحوله ليه:')}${X(texd`Z=\frac{X-\mu}{\sigma}`, texd`Z=\frac{X-\mu}{\sigma}`)}</${P}>
          <${P} small=${true}>${X('The units on the horizontal axis are called <b>z values</b> or z scores: <b>positive to the right</b> of the mean, <b>negative to the left</b>.', 'الوحدات على المحور اسمها <b>z values</b> أو z scores: <b>موجبة على يمين</b> المتوسط و<b>سالبة على شماله</b>.')}</${P}>
          <${Talk} who="dev">${X('Endless bells, but only one table to carry. Nice.', 'أجراس مالهاش آخر، وجدول واحد بس. حلو.')}</${Talk}>`, t('Standard normal and z', 'الـ standard normal و z')),

        page(html`
          <${H2}>${t('What does z = 2 mean?', 'يعني إيه z بتساوي 2؟')}</${H2}>
          <${Def}>${X('The z value of a point gives the <b>distance between the mean and that point in terms of the standard deviation</b>.', 'قيمة z بتقول النقطة <b>بعيدة عن المتوسط كام standard deviation</b>.')}</${Def}>
          <${UL} items=${A ? ['لو z بتساوي 2: على <b>يمين</b> المتوسط بـ 2 standard deviations.', 'لو z بتساوي ' + b('−2') + ': نفس البعد بس على <b>الشمال</b>.'] : ['z = 2: two standard deviations to the <b>right</b> of the mean.', 'z = −2: two standard deviations to the <b>left</b>.']} />
          <${Ex} k=${true} title=${t('Example: μ = 50, σ = 10', 'مثال: المتوسط 50 والـ σ بتساوي 10')} lines=${[texd`x=60:\quad z=\frac{60-50}{10}=1`, texd`x=45:\quad z=\frac{45-50}{10}=-0.5`, texd`x=50:\quad z=0`]} />
          <${Bell} marks=${[[-0.5, '−0.5'], [1, '1']]} mid="" h=${64}><path className="ax" d=${`M${ZX(-0.5)} 64V18M${ZX(1)} 64V34`} /></${Bell}>`),

        page(html`<${Fig} name="st-z-ruler" head=${t('Slide x, read z', 'حرك x واقرا z')} />`),

        page(html`
          <${Box} kind="watch"><${UL} items=${A ? ['الترتيب <b>x ناقص μ</b>: أي قيمة تحت المتوسط لازم تدي z <b>سالبة</b>.', 'اقسم على الـ <b>standard deviation</b>. لو المسألة مديالك الـ <b>variance</b> خد الجذر الأول.'] : ['Subtract in the order <b>x − μ</b>: a value below the mean gives a <b>negative</b> z.', 'Divide by the <b>standard deviation</b>. If the problem gives the <b>variance</b>, take its square root first.']} /></${Box}>
          <${Box} kind="pencil">${S('Find z (our numbers). The last one gives the variance!', 'احسب z (أرقام من عندنا). والأخيرة مديالك الـ variance!')}
            <${Gap} h=${6} /><${Nums} id="n-z" cols=${1} items=${[[b('x = 70, μ = 60, σ = 5'), 2], [b('x = 52, μ = 60, σ = 8'), -1], [b('x = 33, μ = 30, σ = 2'), 1.5], [b('x = 46, μ = 40, σ² = 16'), 1.5]]} /></${Box}>`),

        page(html`${exam(mq('q-inf', /^The mean and variance of the standard normal/), mq('q-mode', /^In Standard normal distribution, the value of mode/))}`),

        page(html`
          <${H1}>${t('How to read the course table', 'إزاي تقرا جدول المادة')}</${H1}>
          <${Def}>${X('The table gives one thing only: the <b>area from 0 to z</b>, that is ' + tex`P(0<Z<z)` + '. It starts at .0000 and gets close to .5000.', 'الجدول بيدي حاجة واحدة: <b>المساحة من 0 لحد z</b>، يعني ' + tex`P(0<Z<z)` + '. بيبدأ من .0000 وبيقرب من .5000.')}</${Def}>
          <${P} small=${true}>${X('Find the area for <b>2.23</b>:', 'هات المساحة عند <b>2.23</b>:')}</${P}>
          <${UL} items=${A ? ['اكتب z <b>برقمين</b> بعد العلامة (1.5 تبقى 1.50)، وسيب السالب دلوقتي.', '<b>العمود الأول:</b> الرقم الصحيح وأول رقم عشري. انزل لصف <b>2.2</b>.', '<b>السطر اللي فوق:</b> تاني رقم عشري. امشي لعمود <b>.03</b>.', 'اقرا الخانة: <b>.4871</b>.'] : ['Write z with <b>two decimals</b> (1.5 is 1.50). Ignore a minus sign for now.', '<b>First column</b> = integer + first decimal: go down to row <b>2.2</b>.', '<b>Top row</b> = second decimal place: go across to column <b>.03</b>.', 'Read the cell where they meet: <b>.4871</b>.']} />
          <${TB} num=${true} cols="1fr 1fr 1fr 1fr 1fr" rows=${[['z', '.01', '.02', '.03', '.04']].concat([2.1, 2.2].map(r => [r.toFixed(1)].concat([1, 2, 3, 4].map(c => r === 2.2 && c === 3 ? '<b>' + tab(r + c / 100) + ' ◄</b>' : tab(r + c / 100)))))} />
          <${P} small=${true}>${X(texd`P(0<Z<2.23)=0.4871`, texd`P(0<Z<2.23)=0.4871`)}</${P}>`, t('The z table', 'جدول z')),

        page(html`<${Fig} name="st-z-table" head=${t('Row, column, cell', 'صف، عمود، خانة')} />`),

        page(html`
          <${H2}>${t('Negative z, and two small traps', 'لما z تبقى سالبة، وفخين صغيرين')}</${H2}>
          <${Def}>${X('The table has no negative values. The curve is symmetrical, so the area from −2.23 to 0 equals the area from 0 to 2.23: also <b>0.4871</b>. <b>An area is never negative.</b>', 'الجدول مفيهوش سالب. المنحنى متماثل، فالمساحة من ' + b('−2.23') + ' لـ 0 هي نفسها من 0 لـ 2.23، يعني <b>0.4871</b> برضه. <b>والمساحة عمرها ما تبقى سالبة.</b>')}</${Def}>
          <${Box} kind="watch">${S('Do not mix <b>0.5</b> and <b>0.05</b>. 0.5 is row 0.5, column .00: <b>.1915</b>. But 0.05 is row 0.0, column .05: <b>.0199</b>.', 'متلخبطش بين <b>0.5</b> و <b>0.05</b>. الأولى صف 0.5 وعمود .00، يعني <b>.1915</b>. والتانية صف 0.0 وعمود .05، يعني <b>.0199</b>.')}</${Box}>
          <${P} small=${true}>${X('<b>Past the last row</b> (3.59) the area is practically 0.5, so the tail is practically 0 ‡.', '<b>بعد آخر صف</b> (3.59) المساحة عملياً 0.5، يبقى الطرف عملياً صفر ‡.')}</${P}>
          <${P} small=${true}>${X('<b>Printing mistakes</b> in the small table of the 2023 revision sheet ‡:', '<b>أخطاء طباعة</b> في الجدول الصغير في مراجعة 2023 ‡:')}</${P}>
          <${TB} num=${true} cols="1fr 1fr 1fr" rows=${[['z', t('printed', 'المطبوع'), t('right', 'الصح')], ['0.18', '.0417', tab(0.18)], ['2.31', '.4869', tab(2.31)], ['2.51', '.4949', tab(2.51)]]} />`),

        page(html`
          <${Box} kind="pencil">${S('Read the area from 0 to each z.', 'اقرا المساحة من 0 لكل z.')}
            <${Gap} h=${4} /><${TB} num=${true} cols="repeat(6, 1fr)" rows=${[['z', '.00', '.02', '.05', '.06', '.07']].concat([0, 0.6, 1.5, 1.9].map(r => [r.toFixed(1)].concat([0, 2, 5, 6, 7].map(c => tab(r + c / 100)))))} />
            <${Gap} h=${8} /><${Nums} id="n-tab" cols=${2} items=${[1.5, 1.52, 0.67, 1.96, 0.05, -1.52].map(z => ['z = ' + mn(z.toFixed(2)), +area(z).toFixed(4)])} /></${Box}>
          <${P} small=${true}>${X('<b>In the exam</b> the few rows you need are printed in the paper, always as areas from 0 to z. Other books print the area from −∞ to z; there, z = 0 gives .5000 ‡.', '<b>في الامتحان</b> الصفوف المطلوبة بتبقى مطبوعة في الورقة، وكلها من 0 لـ z. فيه كتب تانية جدولها بيبدأ من سالب ما لا نهاية، وساعتها الصفر بيدي .5000 ‡.')}</${P}>`),

        page(html`
          <${H1}>${t('From the table to any answer', 'من الجدول لأي إجابة')}</${H1}>
          <${P} small=${true}>${X('Always <b>draw the bell, mark 0 and z, and shade</b> what the question wants. Then decide: add, or subtract. A is the table number.', 'دايماً <b>ارسم الجرس، وحط 0 و z، وظلل</b> المطلوب. وبعدها قرر: هتجمع ولا هتطرح. و A هو رقم الجدول.')}</${P}>
          <${Bell} lo=${1.6} marks=${[[1.6, '1.6']]} h=${62} />
          <${Def}>${X('<b>A tail</b>: the shaded part does <b>not</b> contain 0. The answer is <b>0.5 − A</b>, always less than 0.5.', '<b>طرف (tail)</b>: الجزء المظلل <b>مش جواه</b> الصفر. الإجابة ' + b('<b>0.5 − A</b>') + '، ودايماً أقل من 0.5.')}</${Def}>
          <${Bell} hi=${1.52} marks=${[[1.52, '1.52']]} h=${62} />
          <${Def}>${X('<b>More than half</b>: one side that contains 0. The answer is <b>0.5 + A</b>, always more than 0.5.', '<b>أكبر من النص</b>: ناحية واحدة وجواها الصفر. الإجابة ' + b('<b>0.5 + A</b>') + '، ودايماً أكبر من 0.5.')}</${Def}>`, t('The six cases', 'الست حالات')),

        page(html`
          <${H2}>${t('Between two values', 'بين قيمتين')}</${H2}>
          <${Bell} lo=${-0.5} hi=${1} marks=${[[-0.5, '−0.5'], [1, '1']]} mid="" h=${58} />
          <${P} small=${true}>${X('<b>Opposite</b> sides of 0: <b>add</b> the two areas.', 'كل قيمة في <b>ناحية</b> من الصفر: <b>اجمع</b> المساحتين.')}</${P}>
          <${Bell} lo=${1} hi=${1.6} marks=${[[1, '1'], [1.6, '1.6']]} h=${58} />
          <${P} small=${true}>${X('The <b>same</b> side: <b>subtract</b> the smaller area from the larger.', 'الاتنين في <b>نفس</b> الناحية: <b>اطرح</b> الصغيرة من الكبيرة.')}</${P}>
          <${Box} kind="watch">${S('Quick check: the answer is between 0 and 1, and it must <b>fit the drawing</b>. A small shaded part cannot give 0.95.', 'راجع بسرعة: الناتج بين 0 و 1، ولازم يبقى <b>ماشي مع الرسمة</b>. جزء مظلل صغير مينفعش يطلع 0.95.')}</${Box}>
          <${Talk} who="table">${X('I only know the piece from 0 to z. The rest is your job.', 'أنا أعرف الحتة من 0 لـ z بس. والباقي عليك.')}</${Talk}>`),

        page(html`
          <${H2}>${t('The six cases on one page', 'الست حالات في صفحة')}</${H2}>
          <${TB} num=${true} cols="1.15fr .95fr 1.35fr" rows=${[[t('a, b positive', 'لما a و b موجبين'), t('rule', 'القاعدة'), t('example', 'مثال')],
            ['P(Z &gt; a)', '0.5 − A(a)', 'P(Z &gt; 1.6)<br/>= .0548'], ['P(Z &lt; −a)', '0.5 − A(a)', 'P(Z &lt; −2.23)<br/>= .0129'], ['P(Z &lt; a)', '0.5 + A(a)', 'P(Z &lt; 1.52)<br/>= .9357'], ['P(Z &gt; −a)', '0.5 + A(a)', 'P(Z &gt; −2.26)<br/>= .9881'], ['P(−a&lt;Z&lt;b)', 'A(a) + A(b)', 'P(−0.5&lt;Z&lt;1)<br/>= .5328'], ['P(a&lt;Z&lt;b)', 'A(b) − A(a)', 'P(1&lt;Z&lt;1.6)<br/>= .1039']]} />
          <${P} small=${true}>${X('Book exercises 5 and 7: P(Z &lt; 1) = 0.5 + .3413 = <b>.8413</b>, and P(0 &lt; Z &lt; 1.6) = <b>.4452</b>, straight from the table.', 'تمرين 5 و 7 في الكتاب: ' + b('P(Z &lt; 1) = 0.5 + .3413 = <b>.8413</b>') + ' و ' + b('P(0 &lt; Z &lt; 1.6) = <b>.4452</b>') + '، والأخيرة من الجدول على طول.')}</${P}>
          <${Hand}>${t('Zero inside: add. Zero outside: subtract.', 'الصفر جوه المظلل: اجمع. الصفر بره: اطرح.')}</${Hand}>`),

        page(html`<${Fig} name="st-six-cases" head=${t('Shade, read, then add or subtract', 'ظلل واقرا، وبعدين اجمع أو اطرح')} />`),

        page(html`
          <${H2}>${t('The three slide examples', 'أمثلة السلايدات التلاتة')}</${H2}>
          <${Ex} k=${true} title=${t('P(Z &gt; 1.6): right tail', 'طرف يمين: ' + b('P(Z &gt; 1.6)'))} lines=${[t('Row 1.6, column .00: .4452.', 'صف 1.6 وعمود .00 فيهم .4452.'), texd`0.5-0.4452=0.0548`]} />
          <${Ex} title=${t('P(Z &lt; −2.23): left tail', 'طرف شمال: ' + b('P(Z &lt; −2.23)'))} lines=${[t('Row 2.2, column .03: .4871.', 'صف 2.2 وعمود .03 فيهم .4871.'), texd`0.5-0.4871=0.0129`]} />
          <${Ex} title=${t('P(Z &lt; 1.52): the left half and a piece of the right', 'النص الشمال وحتة من اليمين: ' + b('P(Z &lt; 1.52)'))} lines=${[t('Row 1.5, column .02: .4357.', 'صف 1.5 وعمود .02 فيهم .4357.'), texd`0.5+0.4357=0.9357`]} />
          <${P} small=${true}>${X('In the second one the slide writes P(0 &lt; Z &lt; −2.23). No number is above 0 and below −2.23 at once: it means ' + tex`P(-2.23<Z<0)` + '. The answer is right ‡.', 'في المثال التاني السلايد كاتب ' + b('P(0 &lt; Z &lt; −2.23)') + '، ومفيش رقم أكبر من صفر وأقل من سالب 2.23. المقصود ' + tex`P(-2.23<Z<0)` + '، والناتج صح ‡.')}</${P}>`, t('Examples with Z', 'أمثلة على Z')),

        page(html`
          <${H2}>${t('Three more from the board', 'تلاتة كمان من السبورة')}</${H2}>
          <${Ex} title=${b('P(Z &lt; 2.21)')} lines=${[texd`0.5+0.4864=0.9864`]} />
          <${Ex} title=${b('P(Z &gt; −2.26)')} lines=${[t('Row 2.2, column .06.', 'صف 2.2 وعمود .06.'), texd`0.5+0.4881=0.9881`]} />
          <${Ex} title=${b('P(1 &lt; Z &lt; 1.6)')} lines=${[t('Both on the right, so subtract.', 'الاتنين على اليمين، فبنطرح.'), texd`0.4452-0.3413=0.1039`]} />
          <${Box} kind="brain">${S('P(Z &gt; −2.26) has a minus sign, but the answer is almost 1. Why?', 'السؤال التاني فيه سالب والناتج قرب من 1. ليه؟')}
            <${Reveal} id="rv-neg">${S('The shaded part starts far on the left and takes everything after it: the 0 is inside, so it is more than half.', 'المظلل بيبدأ من بعيد على الشمال وبياخد كل اللي بعده: الصفر جواه، يبقى أكبر من النص.')}</${Reveal}></${Box}>`),

        page(html`
          <${Box} kind="pencil">${S('Do not calculate. Only choose: subtract from 0.5, add to 0.5, add two areas, or subtract two areas?', 'متحسبش. اختار بس: تطرح من 0.5، ولا تزود 0.5، ولا تجمع مساحتين، ولا تطرح مساحتين؟')}
            <${Gap} h=${4} /><${Sort} id="s-six" bins=${[['.5−', '0.5 − A'], ['.5+', '0.5 + A'], ['A+A', 'A + A'], ['A−A', 'A − A']]} items=${[['P(Z &gt; 2)', 0], ['P(Z &lt; 0.7)', 1], ['P(−1 &lt; Z &lt; 2)', 2], ['P(1 &lt; Z &lt; 2)', 3], ['P(Z &lt; −1.4)', 0], ['P(Z &gt; −0.3)', 1], ['P(−2 &lt; Z &lt; −1)', 3]]} /></${Box}>
          <${Hand}>${t('Draw each one first. It takes three seconds.', 'ارسم كل واحدة الأول، مش هتاخد تلات ثواني.')}</${Hand}>`),

        page(html`${exam(mq('q-62', /^Using the standard normal table \(area from 0 to 0\.62/), mq('q-105', /^Using the standard normal table \(area from 0 to 1\.00/))}`),

        page(html`${exam(mq('q-b3', /^What is P\([−-]1\.6/), mq('q-b4', /^What is P\(Z(&lt;|<)[−-]0\.5/))}`),

        page(html`
          <${H1}>${t('From X to Z: six steps', 'من X لـ Z: ست خطوات')}</${H1}>
          <${UL} items=${A ? ['اكتب μ و σ والمطلوب على شكل ' + b('P(...)') + '.', 'ارسم الجرس.', 'حول <b>كل</b> x لـ z: ' + tex`z=\frac{x-\mu}{\sigma}`, 'اقرا الجدول.', 'اجمع أو اطرح.', 'اكتب الإجابة <b>في جملة</b>.'].map((x, i) => '<b>' + (['أولاً', 'ثانياً', 'ثالثاً', 'رابعاً', 'خامساً', 'سادساً'][i]) + ':</b> ' + x) : ['Write μ, σ and what is wanted as P(...).', 'Draw the bell.', 'Change <b>every</b> x to ' + tex`z=\frac{x-\mu}{\sigma}`, 'Read the table.', 'Add or subtract.', 'Write the answer <b>in words</b>.'].map((x, i) => '<b>Step ' + (i + 1) + '.</b> ' + x)} />
          <${H3}>${t('Words to signs', 'الكلام بالرموز')}</${H3}>
          <${TB} cols="1.6fr 1fr" rows=${[[t('the question says', 'السؤال بيقول'), t('write', 'اكتب')], [b('less than, below, under'), '&lt;'], [b('more than, exceeds, greater than'), '&gt;'], [b('at least'), '≥'], [b('at most'), '≤']]} />
          <${Hand}>${t('"At least 20" includes 20 and everything above it.', 'كلمة at least 20 معناها 20 وكل اللي فوقها.')}</${Hand}>`, t('From X to Z', 'من X لـ Z')),

        page(html`
          <${H2}>${t('The computer example', 'مثال الكمبيوتر')}</${H2}>
          <${P} small=${true}>${X('The time required to build a computer is normally distributed with mean 50 minutes and standard deviation 10. Find the probability that a computer is assembled in between 45 and 60 minutes.', 'وقت تجميع الكمبيوتر normal بمتوسط 50 دقيقة و standard deviation يساوي 10. عايزين احتمال إن الكمبيوتر يتجمع في وقت بين 45 و 60 دقيقة.')}</${P}>
          <${Bell} lo=${-0.5} hi=${1} marks=${[[-0.5, '45'], [1, '60']]} mid="" h=${58} />
          <${Ex} k=${true} title=${t('Change both limits', 'حول الحدين')} lines=${[texd`z_1=\frac{45-50}{10}=-0.5`, texd`z_2=\frac{60-50}{10}=1`]} />
          <${Ex} title=${t('Opposite sides of 0: add', 'كل واحد في ناحية: اجمع')} lines=${[texd`0.1915+0.3413=0.5328`, t('About 53% of the computers are built in 45 to 60 minutes.', 'يعني حوالي 53% من الأجهزة بتتجمع في 45 لـ 60 دقيقة.')]} />`),

        page(html`
          <${H2}>${t('Weekly income in the glass industry', 'الدخل الأسبوعي في مصانع الزجاج')}</${H2}>
          <${P} small=${true}>${X('The weekly income of shift foremen is normal with mean 1000 and standard deviation 100.', 'دخل مشرفي الوردية في الأسبوع normal بمتوسط 1000 و standard deviation يساوي 100.')}</${P}>
          <${Ex} k=${true} title=${t('Less than 790? (slides, Example 3)', 'أقل من 790؟ (السلايدات، مثال 3)')} lines=${[texd`z=\frac{790-1000}{100}=-2.10`, texd`P(Z<-2.10)=0.5-0.4821=0.0179`]} />
          <${Ex} title=${t('Between 840 and 1200? (book exercise 2)', 'بين 840 و 1200؟ (تمرين 2 في الكتاب)')} lines=${[texd`z_1=\frac{840-1000}{100}=-1.6`, texd`z_2=\frac{1200-1000}{100}=2`, texd`0.4452+0.4772=0.9224`]} />
          <${P} small=${true}>${X('<b>The computer again</b> (board), 45 to 70 minutes: ' + tex`z_2=2` + ', so .1915 + .4772 = <b>0.6687</b>.', '<b>ونرجع للكمبيوتر</b> (السبورة)، من 45 لـ 70 دقيقة: ' + tex`z_2=2` + '، يبقى ' + b('.1915 + .4772 = <b>0.6687</b>') + '.')}</${P}>`),

        page(html`<${Fig} name="st-x-to-z" head=${t('Six full problems, line by line', 'ست مسايل كاملة، سطر سطر')} />`),

        page(html`
          <${H2}>${t('Revision sheet: three quick ones', 'شيت المراجعة: تلاتة سريعة')}</${H2}>
          <${Ex} k=${true} title=${t('P(X &gt; 44), μ = 32, σ = 5', 'احتمال أكبر من 44: ' + b('μ = 32, σ = 5'))} lines=${[texd`z=\frac{44-32}{5}=2.4`, texd`0.5-0.4918=0.0082`, t('The printed solution writes X &gt; 45 in its first line; the numbers use 44 ‡.', 'الحل المطبوع كاتب 45 في أول سطر، بس الأرقام ماشية على 44 ‡.')]} />
          <${Ex} title=${t('P(X &lt; 35), μ = 25, σ = 4', 'احتمال أقل من 35: ' + b('μ = 25, σ = 4'))} lines=${[texd`z=\frac{35-25}{4}=2.5`, texd`0.5+0.4938=0.9938`]} />
          <${Ex} title=${t('P(X &gt; 22), μ = 20, σ = 3', 'احتمال أكبر من 22: ' + b('μ = 20, σ = 3'))} lines=${[t(tex`z=\frac23=0.67` + ', rounded to two decimals.', 'هنا ' + tex`z=\frac23=0.67` + ' بعد التقريب لرقمين.'), texd`0.5-0.2486=0.2514`]} />`, t('Revision sheet problems', 'مسايل شيت المراجعة')),

        page(html`${exam(mq('q-35', /^Let X be a random variable that is normally distributed with a mean of 25/))}`),
        page(html`${exam(mq('q-22', /^If the random variable X is normally distributed with a mean of 20/))}
          <${Talk} who="lens">${X('All the wrong choices are real numbers from the table. The drawing tells you which one fits.', 'كل الاختيارات الغلط أرقام حقيقية من الجدول. والرسمة هي اللي بتقولك أنهي المناسب.')}</${Talk}>`),

        page(html`
          <${H2}>${t('Forest fires: both on the same side', 'حرائق الغابات: الاتنين في نفس الناحية')}</${H2}>
          <${P} small=${true}>${X('Acres burned per year: normal, mean 4300, standard deviation 750. Find P(2500 &lt; X &lt; 4200).', 'المساحة المحروقة في السنة normal بمتوسط 4300 و standard deviation يساوي 750. هات احتمال تبقى بين 2500 و 4200.')}</${P}>
          <${Bell} lo=${-2.4} hi=${-0.13} marks=${[[-2.4, '2500'], [-0.13, '4200']]} mid="" h=${50} />
          <${Ex} k=${true} title=${t('Both are left of 0: subtract', 'الاتنين على شمال الصفر: اطرح')} lines=${[texd`z_1=\frac{2500-4300}{750}=-2.40`, texd`z_2=\frac{4200-4300}{750}=-0.13`, texd`0.4918-0.0517=0.4401`]} />
          <${Box} kind="watch">${S('Adding gives 0.5435, which is <b>wrong</b>: the piece from −0.13 to 0 is not wanted at all.', 'لو جمعت هتطلع 0.5435 وده <b>غلط</b>: الحتة من ' + b('−0.13') + ' لـ 0 مش مطلوبة أصلاً.')}</${Box}>`),

        page(html`
          <${H1}>${t('How many students?', 'كام طالب؟')}</${H1}>
          <${Def}>${X('Multiply the total by the probability, then <b>round to a whole number</b>:' + texd`\text{number}=N\times P`, 'اضرب العدد الكلي في الاحتمال، و<b>قرب لرقم صحيح</b>:' + texd`\text{number}=N\times P`)}</${Def}>
          <${P} small=${true}>${X('<b>Revision 1:</b> the heights of 300 students are normal with mean 68 inches and standard deviation 3.', '<b>من Revision 1:</b> أطوال 300 طالب normal بمتوسط 68 بوصة و standard deviation يساوي 3.')}</${P}>
          <${Ex} k=${true} title=${t('A. Greater than 72', 'السؤال A: أكبر من 72')} lines=${[texd`z=\frac{72-68}{3}=1.33`, texd`P=0.5-0.4082=0.0918`, texd`300\times0.0918=27.54\approx28`]} />
          <${Ex} title=${t('B. Less than or equal to 64', 'السؤال B: أقل من أو يساوي 64')} lines=${[t(tex`z=-1.33` + ': the same tail on the left, so again about <b>28</b>. (The printed steps say "greater than", but the question and 0.0918 are for "less than or equal to 64" ‡.)', 'هنا ' + tex`z=-1.33` + '، نفس الطرف بس على الشمال، يبقى <b>28</b> برضه. (الخطوات المطبوعة كاتبة greater than، بس السؤال والرقم 0.0918 على أقل من أو يساوي 64 ‡.)')]} />`, t('How many?', 'كام واحد؟')),

        page(html`
          <${Ex} title=${t('C. Between 65 and 71', 'السؤال C: بين 65 و 71')} lines=${[t(tex`z_1=-1` + ' and ' + tex`z_2=1` + ':', 'القيمتين ' + tex`z_1=-1` + ' و ' + tex`z_2=1` + ':'), texd`P=0.3413+0.3413=0.6826`, texd`300\times0.6826=204.78\approx205`]} />
          <${H2}>${t('Three numbers worth knowing ‡', 'تلات أرقام تستاهل تتحفظ ‡')}</${H2}>
          <${Bell} mid="" h=${70} lo=${-1} hi=${1} marks=${[-3, -2, -1, 0, 1, 2, 3].map(z => [z, mn(z)])} />
          <${TB} num=${true} cols="1.5fr 1.2fr 1fr" rows=${[[t('within', 'في حدود'), t('table', 'الجدول'), t('part', 'النسبة')], ['1 σ', '2 × .3413', '.6826'], ['2 σ', '2 × .4772', '.9544'], ['3 σ', '2 × .4987', '.9974']]} />
          <${Hand}>${t('Almost everybody lives within 3 σ of the mean.', 'تقريباً كل الناس في حدود 3 σ من المتوسط.')}</${Hand}>`),

        page(html`${exam(mq('q-300', /^If the heights of 300 students/))}`),

        page(html`
          <${H1}>${t('Backwards: I know the area', 'بالعكس: المساحة معايا')}</${H1}>
          <${P} small=${true}>${X('Sometimes the <b>area is known</b> and we want the boundary x. Use the table <b>from the inside to the edge</b>.', 'ساعات <b>المساحة هي المعلومة</b> وعايزين قيمة x. ساعتها استخدم الجدول <b>من جوه لبره</b>.')}</${P}>
          <${UL} items=${A ? ['هات المساحة بين 0 والحد.', 'دور عليها <b>جوه</b> الجدول، واقرا z من الصف والعمود.', 'حط <b>سالب</b> لو الحد على شمال المتوسط.', 'ارجع لـ x: ' + tex`x=\mu+z\sigma`] : ['Find the area between 0 and the boundary.', 'Look for it <b>inside</b> the table; read z from the row and the column.', 'Give z a <b>minus sign</b> if the boundary is left of the mean.', 'Turn it back: ' + tex`x=\mu+z\sigma`]} />
          <${Ex} k=${true} title=${t('Ours: μ = 100, σ = 15. Which x has 2.5% above it?', 'من عندنا: المتوسط 100 و σ بتساوي 15. أنهي x فوقها 2.5%؟')} lines=${[texd`0.5-0.025=0.4750`, t('Row 1.9, column .06: ' + tex`z=1.96`, 'صف 1.9 وعمود .06: ' + tex`z=1.96`), texd`x=100+1.96(15)=129.4`]} />
          <${Hand}>${t('This is the famous 1.96 of the 95% interval in Lecture 8: 2.5% in each tail.', 'دي الـ 1.96 المشهورة بتاعة الـ 95% في محاضرة 8: في كل طرف 2.5%.')}</${Hand}>`, t('From area to x', 'من المساحة لـ x')),

        page(html`<${Fig} name="st-area-to-x" head=${t('From the area to x', 'من المساحة لـ x')} />`),

        page(html`${exam(mq('q-136', /between 136 hours and 174 hours is$/))}`, t('Exam corner', 'ركن الامتحان')),
        page(html`${exam(mq('q-117', /randomly chosen tube less than 117 is$/))}`),

        page(html`
          <${Box} kind="exam">
            <${P} small=${true}>${X('<b>Final 2024/25 (5 points).</b> The mean score of a test is 75 and the standard deviation is 5; the scores are normal. What is the probability of a score between 65 and 85? (Table: 2.0 gives .4772)', '<b>فاينال 2024/25 (5 درجات).</b> متوسط درجات اختبار 75 والـ standard deviation يساوي 5 والدرجات normal. إيه احتمال درجة بين 65 و 85؟ (الجدول: 2.0 بتدي .4772)')}</${P}>
            <${Reveal} id="w-75"><${Ex} k=${true} title=${t('Model answer', 'الإجابة')} lines=${[texd`z_1=\frac{65-75}{5}=-2`, texd`z_2=\frac{85-75}{5}=2`, texd`0.4772+0.4772=0.9544`, t('About 95.44% of the students.', 'يعني حوالي 95.44% من الطلبة.')]} /></${Reveal}></${Box}>
          <${Talk} who="dev">${X('65 and 85 are both 10 away from 75. So I read the table only once.', 'الـ 65 والـ 85 الاتنين بعاد 10 عن 75، فقريت الجدول مرة واحدة.')}</${Talk}>`),

        page(html`
          <${Box} kind="exam">
            <${P} small=${true}>${X('<b>Final 2022/23 BS110 (10 points).</b> An average of 13 OZ of cereal is placed in each package; the standard deviation is 0.1 OZ and the weights are normal. Find the probability that the weight will <b>exceed</b> 13.24 OZ. (Table: 2.40 gives .4918)', '<b>فاينال 2022/23 كود BS110 (10 درجات).</b> متوسط وزن علبة الـ cereal هو 13 أونصة والـ standard deviation يساوي 0.1 والأوزان normal. هات احتمال إن الوزن <b>يزيد</b> (exceed) عن 13.24. (الجدول: 2.40 بتدي .4918)')}</${P}>
            <${Reveal} id="w-oz"><${Ex} k=${true} title=${t('Model answer', 'الإجابة')} lines=${[texd`z=\frac{13.24-13}{0.1}=2.4`, texd`P(Z>2.4)=0.5-0.4918=0.0082`, t('Less than 1% of the packages.', 'يعني أقل من 1% من العلب.')]} /></${Reveal}></${Box}>
          <${Box} kind="watch">${S('The marks are for the change to z and for choosing <b>add or subtract</b>. Writing .4918 as the answer is the most common mistake.', 'الدرجات على التحويل لـ z وعلى إنك تختار <b>تجمع ولا تطرح</b>. وأشهر غلطة إنك تكتب .4918 كأنها الإجابة.')}</${Box}>`),

        page(html`
          <${Box} kind="exam">
            <${P} small=${true}>${X('<b>Midterm 2022/23 (5 points).</b> A battery lasts 3.0 years on average with a standard deviation of 0.5 year, normal. Find the probability that it lasts...', '<b>ميدترم 2022/23 (5 درجات).</b> بطارية بتعيش 3 سنين في المتوسط والـ standard deviation نص سنة، والعمر normal. هات احتمال إنها تعيش...')}</${P}>
            <${P} small=${true}>${X('<b>Model A:</b> less than <b>2.3</b> years (1.40 gives .4192).', '<b>نموذج A:</b> أقل من <b>2.3</b> سنة (1.40 بتدي .4192).')}</${P}>
            <${Reveal} id="w-bat1"><${Ex} k=${true} title=${t('Below the mean: a tail', 'تحت المتوسط: طرف')} lines=${[texd`z=\frac{2.3-3}{0.5}=-1.4`, texd`0.5-0.4192=0.0808`]} /></${Reveal}>
            <${Gap} h=${6} /><${P} small=${true}>${X('<b>Model B:</b> less than <b>3.6</b> years (1.20 gives .3849).', '<b>نموذج B:</b> أقل من <b>3.6</b> سنة (1.20 بتدي .3849).')}</${P}>
            <${Reveal} id="w-bat2"><${Ex} k=${true} title=${t('Above the mean: more than half', 'فوق المتوسط: أكبر من النص')} lines=${[texd`z=\frac{3.6-3}{0.5}=1.2`, texd`0.5+0.3849=0.8849`]} /></${Reveal}></${Box}>
          <${Hand}>${t('The same words "less than", two different rules!', 'نفس الكلمة less than، وقاعدتين مختلفتين!')}</${Hand}>`),

        page(html`
          <${Box} kind="exam" title=${t('Practice questions (ours)', 'أسئلة تدريب من عندنا')}>${oq('o-125', /^For the standard normal distribution, P\(Z/)}<${Gap} h=${12} />${oq('o-187', /^Areas from 0 to z: 0\.70/)}</${Box}>`),

        page(html`
          <${H1}>${t('Book only: density functions', 'من الكتاب بس: دوال الكثافة')}</${H1}>
          <${P} small=${true}>${X('The slides and the papers we have do not ask this part; it is in the course book (6.5 to 6.6).', 'الجزء ده مش في السلايدات ولا جه في الامتحانات اللي عندنا، بس موجود في كتاب المادة (6.5 و 6.6).')}</${P}>
          <${Def}>${X('Every continuous X has a <b>probability density function (p.d.f.)</b> f with:', 'أي متغير متصل ليه <b>probability density function (p.d.f.)</b> اسمها f وشروطها:')}${X(texd`\text{(i)}\ f(x)\ge0` + texd`\text{(ii)}\ \int_{-\infty}^{\infty}f(x)\,dx=1` + texd`\text{(iii)}\ P(a\le X\le b)=\int_a^b f(x)\,dx`, texd`\text{(i)}\ f(x)\ge0` + texd`\text{(ii)}\ \int_{-\infty}^{\infty}f(x)\,dx=1` + texd`\text{(iii)}\ P(a\le X\le b)=\int_a^b f(x)\,dx`)}</${Def}>
          <${Ex} k=${true} title=${t('Is ' + tex`f(x)=\frac19x^2` + ' on 0 &lt; x &lt; 3 a p.d.f.?', 'هل ' + tex`f(x)=\frac19x^2` + ' من 0 لـ 3 تبقى p.d.f.؟')} lines=${[t('It is never negative, and its area is 1:', 'عمرها ما بتبقى سالبة، ومساحتها 1:'), texd`\int_0^3\tfrac19x^2\,dx=\Big[\tfrac{x^3}{27}\Big]_0^3=1`]} />
          <${Hand}>${t('It is 0 everywhere else.', 'وبصفر في أي مكان تاني.')}</${Hand}>`, t('Density functions (book)', 'دوال الكثافة (الكتاب)')),

        page(html`
          <${Ex} title=${t('The same f: probabilities', 'نفس الدالة: احتمالات')} lines=${[texd`P(X\le2)=\tfrac{8}{27}`, texd`P(X>1)=\tfrac{27-1}{27}=\tfrac{26}{27}`, texd`P(2\le X\le3)=\tfrac{27-8}{27}=\tfrac{19}{27}`]} />
          <${Ex} k=${true} title=${t('Unknown constant: ' + tex`f(x)=k\sqrt x` + ' on 0 &lt; x &lt; 1', 'ثابت مجهول: ' + tex`f(x)=k\sqrt x` + ' من 0 لـ 1')} lines=${[t('The total area is 1:', 'المساحة الكلية 1:'), texd`\int_0^1k\sqrt x\,dx=\tfrac23k=1`, texd`k=\tfrac32`, texd`P\left(X<\tfrac14\right)=\Big[x^{3/2}\Big]_0^{1/4}=\tfrac18`]} />
          <${Hand}>${t('Total area 1: that rule finds every missing constant.', 'المساحة الكلية 1: القاعدة دي بتجيب أي ثابت ناقص.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Mean and variance: sums become integrals', 'المتوسط والـ variance: الجمع بقى تكامل')}</${H2}>
          <${Def}>${X(texd`E(X)=\int_a^b x\,f(x)\,dx` + texd`V(X)=E(X^2)-\mu^2`, texd`E(X)=\int_a^b x\,f(x)\,dx` + texd`V(X)=E(X^2)-\mu^2`)}</${Def}>
          <${P} small=${true}>${X('The book forgets the x inside the first integral ‡.', 'الكتاب ناسي الـ x جوه التكامل في القانون، بس مستخدمها في المثال ‡.')}</${P}>
          <${Ex} k=${true} title=${t(tex`f(x)=\frac38x^2` + ' on [0, 2]', 'الدالة ' + tex`f(x)=\frac38x^2` + ' من 0 لـ 2')} lines=${[texd`E(X)=\int_0^2\tfrac38x^3\,dx=\Big[\tfrac{3x^4}{32}\Big]_0^2=\tfrac32`]} />
          <${Ex} title=${t('Properties', 'الخواص')} lines=${[texd`E(X+Y)=E(X)+E(Y)`, texd`E(aX+b)=aE(X)+b`, texd`\mathrm{Var}(aX+b)=a^2\,\mathrm{Var}(X)`, t('If X and Y are <b>independent</b>:', 'ولو X و Y <b>مستقلين</b>:'), texd`\mathrm{Var}(X+Y)=\mathrm{Var}(X)+\mathrm{Var}(Y)`]} />`),

        page(html`
          <${H1}>${t('Book only: the rectangle', 'من الكتاب بس: المستطيل')}</${H1}>
          <${Def}>${X('<b>Uniform</b> (also called rectangular): ' + tex`f(x)=\frac{1}{b-a}` + ' for a ≤ x ≤ b. Probability = <b>base × height</b>:', 'الـ <b>uniform</b> (واسمه كمان rectangular): ' + tex`f(x)=\frac{1}{b-a}` + ' لما x بين a و b. والاحتمال هو <b>القاعدة في الارتفاع</b>:')}${X(texd`P(x_1\le X\le x_2)=(x_2-x_1)\cdot\frac{1}{b-a}`, texd`P(x_1\le X\le x_2)=(x_2-x_1)\cdot\frac{1}{b-a}`)}</${Def}>
          <${P} small=${true}>${X('<b>Example:</b> the gasoline sold daily is uniform from 2000 to 5000 gallons, so the height is ' + tex`\frac{1}{3000}` + '.', '<b>مثال:</b> البنزين المباع في اليوم uniform من 2000 لـ 5000 جالون، فالارتفاع ' + tex`\frac{1}{3000}` + '.')}</${P}>
          <${Svg} h=${74} label="A rectangle from 2000 to 5000 with the part from 2500 to 3000 shaded"><path className="b" d="M80 54V14H120V54Z" /><path className="c" d="M40 54V14H280V54" /><path className="ax" d="M8 54H312" />${[[40, '2000'], [80, '2500'], [120, '3000'], [280, '5000']].map(([x, s]) => html`<text key=${s} className=${x === 80 || x === 120 ? 'k' : 'g'} x=${x} y="71" textAnchor="middle">${s}</text>`)}</${Svg}>
          <${Ex} k=${true} title=${t('Three answers', 'تلات إجابات')} lines=${[texd`P(2500\le X\le3000)=\tfrac{500}{3000}=0.1667`, texd`P(X\ge4000)=\tfrac{1000}{3000}=0.3333`, texd`P(X=2500)=0`]} />`, t('Uniform and exponential (book)', 'الـ uniform والـ exponential (الكتاب)')),

        page(html`
          <${H1}>${t('Book only: the falling curve', 'من الكتاب بس: المنحنى النازل')}</${H1}>
          <${Def}>${X('<b>Exponential:</b> ' + tex`f(x)=\lambda e^{-\lambda x}` + ' for x ≥ 0. λ is its parameter. Its mean and standard deviation are equal:', 'الـ <b>exponential</b>: ' + tex`f(x)=\lambda e^{-\lambda x}` + ' لما x أكبر من أو تساوي صفر، والـ parameter بتاعه λ. والمتوسط بيساوي الـ standard deviation:')}${X(texd`\mu=\sigma=\frac1\lambda`, texd`\mu=\sigma=\frac1\lambda`)}</${Def}>
          <${Svg} h=${70} label="An exponential curve falling from lambda toward 0"><path className="c" d=${'M' + Array.from({ length: 61 }, (_, i) => (20 + i * 4.8).toFixed(1) + ' ' + (62 - 54 * Math.exp(-i / 13)).toFixed(1)).join('L')} /><path className="ax" d="M20 4V62H314" /><text className="k" x="8" y="14" textAnchor="middle">λ</text></${Svg}>
          <${Ex} k=${true} title=${t('Its three rules', 'قوانينه التلاتة')} lines=${[texd`P(X>x)=e^{-\lambda x}`, texd`P(X<x)=1-e^{-\lambda x}`, texd`P(x_1<X<x_2)=e^{-\lambda x_1}-e^{-\lambda x_2}`]} />
          <${Hand}>${t('No table here: only the e key on your calculator.', 'هنا مفيش جدول: زرار e على الآلة وبس.')}</${Hand}>`),

        page(html`
          <${Ex} k=${true} title=${t('A battery, λ = 0.05 per hour', 'بطارية: λ بتساوي 0.05 في الساعة')} lines=${[texd`\mu=\sigma=\frac{1}{0.05}=20\text{ hours}`, texd`P(10<X<15)=e^{-0.5}-e^{-0.75}`, texd`=0.6065-0.4724=0.1341`, texd`P(X>20)=e^{-1}=0.3679`, t('(The book prints 0.0665 for 0.6065 ‡)', 'الكتاب طابع 0.0665 بدل 0.6065 ‡')]} />
          <${Ex} title=${t('A checkout counter, 6 services per hour', 'كاشير بيخلص 6 عملاء في الساعة')} lines=${[t('Work in minutes: ' + tex`\lambda=\frac{6}{60}=0.1` + '.', 'اشتغل بالدقايق: ' + tex`\lambda=\frac{6}{60}=0.1` + '.'), texd`P(X<5)=1-e^{-0.5}=0.3935`, texd`P(X>10)=e^{-1}=0.3679`, texd`P(5<X<8)=e^{-0.5}-e^{-0.8}=0.1572`]} />
          <${Box} kind="watch">${S('λ and x must use the <b>same time unit</b>.', 'لازم λ و x يبقوا <b>بنفس وحدة الوقت</b>.')}</${Box}>`),

        page(html`<${Fig} name="st-flat-fall" head=${t('Areas you can calculate', 'مساحات تتحسب من غير جدول')} />`),

        page(html`
          <${Box} kind="pencil">${S('Book exercises 8 and 9. Use e on your calculator, four decimals.', 'تمرين 8 و 9 في الكتاب. استخدم e على الآلة، وأربع أرقام بعد العلامة.')}
            <${Gap} h=${6} /><${Nums} id="n-exp" cols=${1} items=${[['λ = 0.5: P(X &gt; 1)', 0.6065], ['λ = 0.5: P(X &gt; 0.4)', 0.8187], ['λ = 0.5: P(X &lt; 0.5)', 0.2212], ['λ = 0.5: P(X &lt; 2)', 0.6321], ['λ = 0.3: P(X &gt; 2)', 0.5488], ['λ = 0.3: P(X &lt; 4)', 0.6988], ['λ = 0.3: P(1 &lt; X &lt; 2)', 0.192], ['λ = 0.3: P(X = 3)', 0]].map(([s, v]) => [b(s), v, 0.0001])} /></${Box}>`),

        page(html`
          <${H2}>${t('Three distributions side by side', 'التلات توزيعات جنب بعض')}</${H2}>
          <${TB} cols="1fr 1.3fr .8fr" rows=${[[t('name', 'الاسم'), t('shape', 'الشكل'), 'parameters'], ['Normal', t('bell, symmetrical', 'جرس متماثل'), 'μ, σ'], ['Uniform', t('rectangle', 'مستطيل'), 'a, b'], ['Exponential', t('falls from λ toward 0', 'نازل من λ لحد الصفر'), 'λ']]} />
          <${Box} kind="pencil">${S('Match the words with the numbers.', 'وصّل الكلام بالأرقام.')}
            <${Gap} h=${6} /><${Match} id="m-end" left=${[t('one side of the bell', 'ناحية من الجرس'), t('P(X = a)', 'احتمال قيمة واحدة'), t('z for 2.5% on the right', 'الـ z اللي على يمينها 2.5%')]} right=${['1.96', '0', '0.5']} answer=${[2, 1, 0]} /></${Box}>`),

        page(html`
          <${Bullets} items=${A ? ['المتصل: أي قيمة جوه فترة، واحتمال قيمة واحدة <b>صفر</b>.', 'الجرس متماثل، ومساحته 1، وكل نص <b>0.5</b>، والمتوسط والـ median والـ mode متساويين.', 'الـ μ بتحركه، والـ σ الكبيرة بتوطيه وتعرضه.', 'الـ standard normal: متوسطه <b>0</b> والـ σ بتاعته <b>1</b>.', 'القانون ' + tex`z=\frac{x-\mu}{\sigma}` + '، واقسم على σ مش على الـ variance.', 'الجدول بيدي المساحة من <b>0 لـ z</b>، ولو z سالبة اقرا الموجبة.', 'طرف: <b>اطرح من 0.5</b>. الصفر جوه: <b>زود 0.5</b>.', 'بين قيمتين: ناحيتين <b>اجمع</b>، نفس الناحية <b>اطرح</b>.', 'كام واحد؟ اضرب العدد في الاحتمال وقرب.', 'بالعكس: ' + tex`x=\mu+z\sigma`] : ['Continuous: any value over an interval; one single value has probability <b>0</b>.', 'The bell is symmetrical, area 1, <b>0.5</b> each side, mean = median = mode.', 'μ moves it; a larger σ makes it lower and wider.', 'Standard normal: mean <b>0</b>, σ = <b>1</b>.', tex`z=\frac{x-\mu}{\sigma}` + '. Divide by σ, never by the variance.', 'The table gives the area from <b>0 to z</b>. Negative z: read the positive one.', 'A tail: <b>0.5 − A</b>. Zero inside: <b>0.5 + A</b>.', 'Between: opposite sides <b>add</b>, same side <b>subtract</b>.', 'How many? Total × probability, then round.', 'Backwards: ' + tex`x=\mu+z\sigma` + '.']} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('You own the bell now', 'الجرس بقى بتاعك')}</${H1}>
            <${P}>${t('Draw, change to z, read, add or subtract. Next chapter: a whole sample under the bell.', 'ارسم، وحول لـ z، واقرا، واجمع أو اطرح. والفصل الجاي: عينة كاملة تحت الجرس.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [7], t: Date.now() } }}>${t('Take the Lecture 7 quiz', 'حل كويز المحاضرة 7')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 7, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 7, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
