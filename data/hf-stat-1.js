// Head First chapter for Statistics Lecture 1 (built on hf.js), English + Egyptian Arabic, same pages in both.
// What statistics is, descriptive and inferential, population and sample, types of data, levels of measurement, stem-and-leaf, frequency distribution,
// histogram, polygon, dot diagram, ogive, bar and pie chart. Counts, totals, angles and curve points are computed here from the lecture's own numbers.
(function () {
  const H = window.HF; H.chapters.stat = H.chapters.stat || {};
  const { html, T } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-stat1')) {
    const s = document.createElement('style'); s.id = 'hf-css-stat1';
    s.textContent = `
.hfb .hf-stat1-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-stat1-tb > span{ padding:4px 7px; font-size:14px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; }
.hfb .hf-stat1-tb > span.h{ font:800 13.5px/1.3 var(--body); background:var(--hf-line); color:var(--paper); border-top:0; }
.hfb .hf-stat1-tb > span.k{ font-weight:700; background:var(--hf-grey); } .hfb .hf-stat1-tb > span.t{ font-weight:800; border-top:2px solid var(--hf-line); }
.hfb .hf-stat1-tb.num > span{ text-align:center; padding:3px 4px; font-family:var(--mono); font-size:13.5px; font-variant-numeric:tabular-nums; } .hfb .hf-stat1-tb.num > span.h{ font-family:var(--body); font-size:13px; }
.hf-ar .hf-stat1-tb:not(.num) > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; font-size:13.5px; }
.hfb .hf-stat1-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-stat1-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); }
.hfb .hf-stat1-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--hf-k); }
.hfb .hf-stat1-two p{ margin:0; font-size:14px; line-height:1.34; color:var(--ink); } .hf-ar .hf-stat1-two p{ font-size:13.5px; line-height:1.55; font-family:"IBM Plex Sans Arabic", var(--body); }
.hfb .hf-stat1-ex{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 10px 7px; background:var(--paper); }
.hfb .hf-stat1-ex.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 30%, transparent); }
.hfb .hf-stat1-ex > b.t{ display:block; font:800 13.5px/1.25 var(--body); color:var(--hf-k); margin-bottom:3px; } .hf-ar .hf-stat1-ex > b.t{ font-family:"IBM Plex Sans Arabic", var(--body); font-size:14px; }
.hfb .hf-stat1-ex p{ margin:0 0 3px; font-size:14px; line-height:1.38; color:var(--ink); } .hfb .hf-stat1-ex p:last-child{ margin-bottom:0; } .hf-ar .hf-stat1-ex p{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-stat1-pre{ margin:0; font:600 13.5px/1.42 var(--mono); white-space:pre; direction:ltr; text-align:left; background:var(--hf-grey); border-left:3px solid var(--hf-k); padding:6px 9px; color:var(--ink); overflow:hidden; font-variant-ligatures:none; }
.hfb .hf-stat1-svg{ display:block; width:100%; height:auto; direction:ltr; } .hfb .hf-stat1-svg text{ fill:var(--ink); font:600 14.5px var(--body); } .hfb .hf-stat1-svg text.k{ fill:var(--hf-k); font-weight:800; } .hfb .hf-stat1-svg text.g{ fill:var(--graphite); }
.hfb .hf-stat1-svg .ax{ fill:none; stroke:var(--graphite); stroke-width:1.6; } .hfb .hf-stat1-svg .b{ fill:color-mix(in srgb, var(--hf-k) 32%, var(--paper)); stroke:var(--hf-k); stroke-width:1.8; } .hfb .hf-stat1-svg .c{ fill:none; stroke:var(--hf-red); stroke-width:2.8; stroke-linejoin:round; } .hfb .hf-stat1-svg .d{ fill:var(--hf-k); } .hfb .hf-stat1-svg .r{ fill:var(--hf-red); }
.hfb .hf-stat1-nu{ display:grid; gap:6px 10px; align-items:center; direction:ltr; }
.hfb .hf-stat1-nu label{ display:flex; align-items:center; justify-content:space-between; gap:6px; font:600 14px/1.2 var(--body); color:var(--ink); min-width:0; } .hf-ar .hf-stat1-nu label{ font-family:"IBM Plex Sans Arabic", var(--body); }
.hfb .hf-stat1-nu input{ width:62px; flex:none; box-sizing:border-box; height:32px; font:700 16px/1 var(--mono); text-align:center; border:1.6px solid var(--faint); border-radius:6px; background:var(--paper); color:var(--ink); padding:0 2px; }
.hfb .hf-stat1-nu input.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 12%, var(--paper)); } .hfb .hf-stat1-nu input.no{ border-color:var(--hf-red); color:var(--hf-red); }
`;
    document.head.appendChild(s);
  }

  // type the numbers, then check: items [label, right answer, tolerance]
  function Nums({ id, cols = 2, items }) {
    const ar = useAr(), [v, setV] = H.K.useSlot(id, {}), [ck, setCk] = H.K.useSlot(id + ':c', false);
    const rd = s => { const m = String(s == null ? '' : s).trim().replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[−–]/g, '-').replace(/[,٫]/g, '.').replace(/[%°]/g, ''); return /^[+-]?(\d+\.?\d*|\.\d+)$/.test(m) ? +m : null; };
    const good = i => { const x = rd(v[i]); return x != null && Math.abs(x - items[i][1]) <= (items[i][2] || 0) + 1e-9; }, right = items.filter((_, i) => good(i)).length;
    return html`<div className="hf-in"><div className="hf-stat1-nu" style=${{ gridTemplateColumns: `repeat(${cols}, minmax(0,1fr))` }}>${items.map((it, i) => html`<label key=${i}>${T(it[0])}<input style=${cols === 1 ? { width: '94px' } : null} inputMode="decimal" autoComplete="off" aria-label=${String(it[0]).replace(/<[^>]+>/g, '')} value=${v[i] == null ? '' : v[i]} className=${ck && v[i] ? (good(i) ? 'ok' : 'no') : ''} onChange=${e => { setV(Object.assign({}, v, { [i]: e.target.value })); setCk(false); }} /></label>`)}</div>
      <div className="hf-row" style=${{ marginTop: '8px' }}><button className="hf-btn solid" disabled=${!Object.keys(v).length} onClick=${() => setCk(true)}>${ar ? 'صحّح' : 'Check'}</button><button className="hf-btn" onClick=${() => { setV(Object.fromEntries(items.map((it, i) => [i, String(it[1])]))); setCk(true); }}>${ar ? 'ورّيني' : 'Show me'}</button>${ck && html`<span className="hf-score"><bdi dir="ltr">${right} / ${items.length}</bdi></span>`}</div></div>`;
  }
  const Svg = ({ h, label, children }) => html`<svg className="hf-stat1-svg hf-in" viewBox=${'0 0 320 ' + h} role="img" aria-label=${label}>${children}</svg>`;
  const TB = ({ cols, rows, head = true, num, tot }) => html`<div className=${'hf-stat1-tb hf-in' + (num ? ' num' : '')} dir=${num ? 'ltr' : null} style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : tot && i === rows.length - 1 ? 't' : j === 0 ? 'k' : ''}>${T(String(c))}</span>`))}</div>`;
  const Two = ({ a, b }) => html`<div className="hf-stat1-two hf-in"><div><b className="t">${T(a[0])}</b><p>${T(a[1])}</p></div><div><b className="t">${T(b[0])}</b><p>${T(b[1])}</p></div></div>`;
  const Ex = ({ title, k, lines }) => html`<div className=${'hf-stat1-ex hf-in' + (k ? ' k' : '')}><b className="t">${T(title)}</b>${lines.map((l, i) => html`<p key=${i}>${T(l)}</p>`)}</div>`;
  const Pre = ({ lines }) => html`<pre className="hf-stat1-pre hf-in">${lines.join('\n')}</pre>`;
  const sum = a => a.reduce((x, y) => x + y, 0), up = a => a.slice().sort((x, y) => x - y);

  /* ── the lecture's data sets ── */
  const IPODS = [8, 25, 11, 15, 29, 22, 10, 5, 17, 21, 22, 13, 26, 16, 18, 12, 9, 26, 20, 16, 23, 14, 19, 23, 20, 16, 27, 16, 21, 14];
  const BOOK30 = [13, 27, 12, 14, 17, 12, 20, 22, 18, 27, 23, 15, 21, 20, 17, 16, 14, 12, 13, 21, 20, 23, 22, 27, 26, 24, 14, 16, 17, 19];
  const EXAM12 = [12, 23, 27, 25, 15, 30, 31, 21, 33, 17, 32, 10];
  const ATM6 = [50, 38, 41, 70, 67, 29, 43, 36, 55, 43, 95, 80, 24, 57, 44, 63, 55, 58, 62, 39, 56, 67, 50, 32, 77, 68, 48, 39, 46, 29];
  const CARS = [5, 1, 1, 2, 0, 1, 1, 2, 1, 1, 1, 3, 3, 0, 2, 5, 1, 2, 3, 4, 2, 1, 2, 2, 1, 2, 2, 1, 1, 1, 4, 2, 1, 1, 2, 1, 1, 4, 1, 3];
  const count = (d, a, w, k) => Array.from({ length: k }, (_, j) => d.filter(x => x >= a + j * w && x < a + (j + 1) * w).length);
  const names = (a, w, k) => Array.from({ length: k }, (_, j) => j === k - 1 ? `${a + j * w}-${a + k * w}` : `${a + j * w}-`);
  const cum = f => [0].concat(f.map((_, j) => sum(f.slice(0, j + 1))));
  const stem = (d, sorted) => { const s = [...new Set(d.map(x => Math.floor(x / 10)))].sort((x, y) => x - y); return s.map(k => k + ' | ' + (sorted ? up(d) : d).filter(x => Math.floor(x / 10) === k).map(x => x % 10).join(' ')); };
  const F_IP = count(IPODS, 5, 5, 5), F_30 = count(BOOK30, 12, 3, 6), F_L = [5, 13, 2, 15, 7, 8], F_S = [6, 12, 13, 9, 10], F_M = [3, 5, 10, 14, 10, 5, 3], F_A = count(ATM6, 20, 13, 6);

  const LEAF50 = ['3 6 7 7 7 9 9 9', '0 3 3 5 7 8 9 9', '2 3 4 5 7 8 8', '1 4 5 6 6 7 7 8 8 9', '0 1 2 2 7 8 9', '0 1 4 5 6 7 9', '0 7', '0'].map(r => r.split(' ')), STEM50 = LEAF50.map((r, j) => (j + 1) + ' | ' + r.join(' '));
  const LEAF3 = ['2 2 6 7 8 8 9', '0 2 6 7 9', '0 3 4 5 7 8 9 9 9', '0 3 7 9 9 9', '0 3 4 5 5 7 7 8 8 9', '0 1 1 2 3 3 4 5 6 9', '0 3 7'], STEM3 = LEAF3.map((r, j) => (j + 21) + ' | ' + r);

  // histogram, with its polygon when asked
  function Hist({ a, w, f, poly, h = 150 }) {
    const n = f.length, sw = 290 / (n + 2), X = j => 24 + (j + 1) * sw, base = h - 22, Y = v => base - (base - 22) * v / Math.max(...f);
    const pts = [[-1, 0], ...f.map((v, j) => [j, v]), [n, 0]].map(([j, v]) => [X(j) + sw / 2, Y(v)]);
    return html`<${Svg} h=${h} label=${'Histogram with heights ' + f.join(', ') + (poly ? ' and its polygon' : '')}>${f.map((v, j) => html`<g key=${j}><rect className="b" x=${X(j)} y=${Y(v)} width=${sw} height=${base - Y(v)} opacity=${poly ? .55 : 1} />${!poly && html`<text x=${X(j) + sw / 2} y=${Y(v) - 5} textAnchor="middle">${v}</text>`}</g>`)}
      <path className="ax" d=${`M20 6V${base}H318`} />${poly ? pts.map((p, j) => html`<text key=${j} className="k" x=${p[0]} y=${h - 4} textAnchor="middle">${a + w * (j - .5)}</text>`) : Array.from({ length: n + 1 }, (_, j) => html`<text key=${j} className="g" x=${X(j)} y=${h - 4} textAnchor="middle">${a + w * j}</text>`)}
      ${poly && html`<g><path className="c" d=${'M' + pts.map(p => p.join(' ')).join('L')} />${pts.map((p, j) => html`<circle key=${j} className="r" cx=${p[0]} cy=${p[1]} r="4.5" />`)}</g>`}</${Svg}>`;
  }
  // dots above each value; the axis runs from the first to the last value
  function DotPlot({ xs, f }) {
    const lo = xs[0], hi = xs[xs.length - 1], X = v => 24 + 272 * (v - lo) / (hi - lo), top = Math.max(...f), base = 12 + top * 17;
    return html`<${Svg} h=${base + 24} label=${'Dot diagram: ' + xs.map((x, i) => f[i] + ' dots above ' + x).join(', ')}><path className="ax" d=${`M8 ${base}H312`} />${xs.map((x, i) => html`<g key=${x}>${Array.from({ length: f[i] }, (_, k) => html`<circle key=${k} className="d" cx=${X(x)} cy=${base - 11 - k * 17} r="6" />`)}<text x=${X(x)} y=${base + 19} textAnchor="middle">${x}</text></g>`)}</${Svg}>`;
  }

  H.chapters.stat[1] = {
    title: 'Raw Data, Tables and Graphs', kicker: 'Chapter 1', run: 'data, tables, graphs',
    ar: { title: 'البيانات والجداول والرسومات', kicker: 'الفصل 1', run: 'بيانات وجداول ورسومات' },
    pages(K, kit) {
      const { H1, H2, H3, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 1), arQ = ((window.AR && window.AR.stat && window.AR.stat.lectures && window.AR.stat.lectures[1]) || {}).quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      const mq = (id, re) => { const i = lec.quiz.findIndex(x => !!x.src && re.test(strip(x.q))); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const exam = (...els) => html`<${Box} kind="exam">${els.map((e, i) => html`<${React.Fragment} key=${i}>${i ? html`<${Gap} h=${12} />` : ''}${e}</${React.Fragment}>`)}</${Box}>`;
      const b = s => '<bdi dir="ltr">' + s + '</bdi>';
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('A shop writes how many iPods it sold on each of 30 days:', 'محل كاتب باع كام iPod كل يوم لمدة 30 يوم:')}<${Pre} lines=${[0, 1, 2].map(r => IPODS.slice(r * 10, r * 10 + 10).map(x => String(x).padStart(2)).join(' '))} />${S('Look for five seconds. Was a normal day good or bad? How many days sold 25 or more?', 'بص خمس ثواني. اليوم العادي كان حلو ولا وحش؟ وكام يوم باعوا فيه 25 أو أكتر؟')}</${Box}>
          <${P} small=${true}>${X('Hard? The numbers are not wrong. They are only <b>not organized</b>. By the end of this chapter you will turn them into a table and three graphs.', 'صعبة؟ الأرقام مش غلط، هي بس <b>مش متنظمة</b>. في آخر الفصل هتحولها لجدول وتلات رسومات.')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('A misprint we corrected, or a small addition of ours.', 'غلطة مطبوعة اتصلّحت، أو إضافة صغيرة من عندنا.')}</span></div>
          </div>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">1</span><span className="t">${A ? html`الفصل الأول<br/>البيانات والرسومات` : html`Chapter one<br/>Data and graphs`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('From Noise to Picture', 'من زحمة أرقام لصورة')}</${H1}></div>
          <${Talk} who="cust">${X('I have a thousand numbers in a notebook. I know everything!', 'أنا عندي ألف رقم في الكراسة. أنا عارف كل حاجة!')}</${Talk}>
          <${Talk} who="table" flip=${true}>${X('You have <b>data</b>. You do not have <b>information</b> yet. Give them to me.', 'إنت عندك <b>data</b>، ولسه معندكش <b>information</b>. هاتهم وأنا أرتبهم.')}</${Talk}>
          <${P}>${X('The plan: what statistics is, who we ask (<b>population</b> and <b>sample</b>), what kind of data we get, then the tables and the graphs.', 'الخطة: يعني إيه إحصاء، وبنسأل مين (<b>population</b> و <b>sample</b>)، ونوع البيانات إيه، وبعدها الجداول والرسومات.')}</${P}>
          <${Grow} />
          <${Hand}>${t('One written exam question came from here: draw a stem and leaf plot.', 'فيه سؤال مقالي جه من هنا: ارسم stem and leaf plot.')}</${Hand}>`, t('What statistics is', 'يعني إيه إحصاء')),

        page(html`
          <${H1}>${t('What is statistics?', 'يعني إيه إحصاء؟')}</${H1}>
          <${Def}>${X('<b>Statistics</b> is the science of <b>collecting, organizing, presenting, analyzing, interpreting</b> numerical data for the purpose of assisting in making a <b>more effective decision</b>.', 'علم <b>جمع</b> البيانات الرقمية و <b>تنظيمها</b> و <b>عرضها</b> و <b>تحليلها</b> و <b>تفسيرها</b>، عشان يساعدنا ناخد قرار أحسن.<span class="ltr">collecting, organizing, presenting, analyzing, interpreting</span>')}</${Def}>
          <${P} small=${true}>${X('The book says it shorter: statistics is <b>the science of data</b>. It involves collecting, classifying, summarizing, organizing, analyzing and interpreting numerical information.', 'الكتاب بيقولها أقصر: الإحصاء هو <b>علم البيانات</b>. وبيشمل جمع المعلومات الرقمية وتصنيفها وتلخيصها وتنظيمها وتحليلها وتفسيرها.')}</${P}>
          <${P} small=${true}>${X('And it is <b>two processes</b>: <b>describing</b> sets of data, and <b>drawing conclusions</b> (estimates, decisions, predictions) based on sampling.', 'وهو <b>عمليتين</b>: <b>وصف</b> البيانات، و <b>استخلاص استنتاجات</b> (تقدير وقرار وتوقع) من عينة.')}</${P}>
          <${Grow} />
          <${Hand}>${t('Our trick for the five words: Can Our Phone Always Install?', 'حيلة من عندنا: اجمع، نظّم، اعرض، حلّل، فسّر. احفظهم بالترتيب بالإنجليزي.')}</${Hand}>`),

        page(html`
          <${H2}>${t('It is a road, not one step', 'ده مشوار، مش خطوة واحدة')}</${H2}>
          <${P} small=${true}>${X('Statistics is <b>not just analyzing</b>. It is the whole process of using the <b>scientific method</b> to answer questions and make decisions:', 'الإحصاء <b>مش تحليل بس</b>. ده المشوار كله بالـ <b>scientific method</b> عشان نجاوب أسئلة وناخد قرارات:')}</${P}>
          <${Def}>${X('designing studies → collecting good data → describing the data with numbers and graphs → analyzing the data → making conclusions', 'نصمم الدراسة، وبعدها نجمع بيانات كويسة، وبعدها نوصفها بأرقام ورسومات، وبعدها نحللها، وفي الآخر نطلع باستنتاج.')}</${Def}>
          <${H2}>${t('The slide: three steps to a decision', 'السلايد: تلات خطوات للقرار')}</${H2}>
          <${TB} cols="1.3fr 1fr" rows=${[[t('Step', 'الخطوة'), t('Example', 'مثال')], ['collecting data', 'survey'], ['presenting data', 'charts, tables'], ['characterizing data', 'average']]} />
          <${Box} kind="watch">${S('One slide prints "<b>deceptive</b> statistics". The word meant is almost certainly <b>descriptive</b>. ‡', 'فيه سلايد كاتب <b>deceptive</b> statistics، والمقصود غالبًا <b>descriptive</b> ‡.')}</${Box}>`),

        page(html`
          <${H1}>${t('Why should I care?', 'وأنا مالي؟')}</${H1}>
          <${UL} items=${A ? ['<b>البيانات في كل حتة.</b>', 'قرارات كتير بتأثر على حياتنا متاخدة <b>بطرق إحصائية</b>.', 'أيًا كانت شغلانتك هتاخد <b>قرارات فيها بيانات</b>، والإحصاء هيخليها قرارات أحسن.'] : ['<b>Data are everywhere.</b>', 'Statistical techniques are used to make many <b>decisions that affect our life</b>.', 'No matter what your career, you will make <b>professional decisions that involve data</b>.']} />
          <${Svg} h=${64} label="Data goes through statistics and becomes information">${['Data', 'Statistics', 'Information'].map((w, j) => html`<g key=${w}><rect className=${j === 1 ? 'b' : 'ax'} x=${[4, 100, 212][j]} y="14" width=${[66, 82, 104][j]} height="36" rx="8" /><text x=${[37, 141, 264][j]} y="37" textAnchor="middle">${w}</text></g>`)}<path className="c" d="M74 32H92M86 26l7 6-7 6M186 32H204M198 26l7 6-7 6" /></${Svg}>
          <${Two} a=${['Data', t('<b>Facts</b>, especially numerical facts, collected together for reference or information.', '<b>حقائق</b> خام، غالبًا أرقام، متجمعة مع بعض عشان نرجعلها.')]} b=${['Information', t('<b>Knowledge</b> communicated concerning some particular fact.', '<b>معرفة</b> وصلتنا عن حاجة معينة.')]} />
          <${P} small=${true}>${X('So statistics is a <b>tool for creating new understanding</b> from a set of numbers.', 'يعني الإحصاء <b>أداة بتدينا فهم جديد</b> من شوية أرقام.')}</${P}>`, t('Why we study it', 'ليه بندرسه')),

        page(html`
          <${H2}>${t('Who uses it? Four areas', 'مين بيستخدمه؟ أربع مجالات')}</${H2}>
          <${TB} cols="1fr 1.6fr" rows=${[[t('Area', 'المجال'), t('Used for', 'بيستخدمه في')], ['Economics', t('forecasting; demographics', 'التوقعات، ودراسة السكان')], ['Engineering', t('construction; materials', 'الإنشاءات، والمواد')], ['Sports', t('individual and team performance', 'أداء اللاعب والفريق')], ['Business', t('consumer preferences; financial trends', 'تفضيلات المستهلك، والاتجاهات المالية')]]} />
          <${Box} kind="pencil">${S('Data or information?', 'دي data ولا information؟')}</${Box}>
          <${Sort} id="s-di" bins=${[['Data', 'data'], ['Info', 'information']]} items=${[[t('The list of the marks of 300 students', 'كشف درجات 300 طالب'), 0], [t('"The average mark is 14"', 'متوسط الدرجات 14'), 1], [t('30 numbers of iPods sold', 'مبيعات الـ iPods في 30 يوم'), 0]]} />`),

        page(html`
          <${H1}>${t('Type 1: descriptive', 'النوع الأول: descriptive')}</${H1}>
          <${Def}>${X('<b>Descriptive statistics</b>: methods of <b>organizing, summarizing, and presenting</b> data in a convenient and informative way.', 'الـ <b>descriptive statistics</b>: طرق <b>تنظيم وتلخيص وعرض</b> البيانات بشكل سهل ومفيد.')}</${Def}>
          <${P} small=${true}>${X('It uses <b>graphical techniques</b> (easy to extract useful information) or <b>numerical techniques</b> (to summarize data).', 'بتستخدم <b>رسومات</b> تطلع منها المعلومة بسهولة، أو <b>أرقام</b> تلخص البيانات.')}</${P}>
          <${TB} cols="auto 1fr" head=${false} rows=${[[t('involves', 'بتشمل'), 'collecting, presenting, characterizing data'], [t('purpose', 'الغرض'), 'describe data']]} />
          <${H3}>${t('The slide\'s example', 'مثال السلايد')}</${H3}>
          <${Svg} h=${104} label="Four bars for the quarters Q1 to Q4"><path className="ax" d="M30 6V82H200" />${[46, 60, 34, 52].map((v, j) => html`<g key=${j}><rect className="b" x=${40 + j * 40} y=${82 - v} width="28" height=${v} /><text x=${54 + j * 40} y="99" textAnchor="middle">${'Q' + (j + 1)}</text></g>`)}<text x="8" y="20">$</text></${Svg}>
          <${P} small=${true}>${X('A bar chart of four quarters (our sketch) with the numbers ' + "<math><mrow><mover><mi>x</mi><mo stretchy=\"false\" class=\"chr-sml wbk-sml-acc\" style=\"math-depth:0;\">‾</mo></mover><mo>=</mo><mn>30.5</mn></mrow></math>" + ' and ' + "<math><mrow><msup><mi>s</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>=</mo><mn>113</mn></mrow></math>" + '.', 'أعمدة لأربع أرباع السنة (رسم توضيحي من عندنا)، ومعاهم ' + "<math><mrow><mover><mi>x</mi><mo stretchy=\"false\" class=\"chr-sml wbk-sml-acc\" style=\"math-depth:0;\">‾</mo></mover><mo>=</mo><mn>30.5</mn></mrow></math>" + ' و ' + "<math><mrow><msup><mi>s</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>=</mo><mn>113</mn></mrow></math>" + '.')}</${P}>`, t('Two types of statistics', 'نوعين الإحصاء')),

        page(html`
          <${H1}>${t('Type 2: inferential', 'النوع التاني: inferential')}</${H1}>
          <${Def}>${X('<b>Inferential statistics</b>: the methods used to determine something about a <b>population based on a sample</b>.', 'الـ <b>inferential statistics</b>: طرق بنعرف بيها حاجة عن الـ <b>population</b> من خلال <b>sample</b>.')}</${Def}>
          <${TB} cols="auto 1fr" head=${false} rows=${[[t('involves', 'بتشمل'), 'estimation; testing of hypothesis'], [t('purpose', 'الغرض'), 'make decisions about population characteristics']]} />
          <${P} small=${true}>${X('<b>Statistical inference</b> is the <b>process</b> of making an estimate, prediction, or decision about a population based on a sample.', 'الـ <b>statistical inference</b> هي <b>العملية</b> نفسها: تقدير أو توقع أو قرار عن المجتمع كله من عينة.')}</${P}>
          <${P} small=${true}>${X('Its question: what can we infer about a population\'s <b>parameters</b> based on a sample\'s <b>statistics</b>?', 'والسؤال اللي بتجاوبه: نقدر نستنتج إيه عن الـ <b>parameters</b> بتاعة المجتمع من الـ <b>statistics</b> بتاعة العينة؟')}</${P}>
          <${Grow} />
          <${Hand}>${t('Estimation is Lecture 8, testing is Lecture 9.', 'التقدير في محاضرة 8، واختبار الفروض في محاضرة 9.')}</${Hand}>`),

        page(html`
          <${Box} kind="pencil">${S('<b>D</b> = it only describes the data we have. <b>I</b> = it goes beyond the data. (Our sentences.)', 'الحرف <b>D</b> يعني بيوصف اللي معانا بس، والحرف <b>I</b> يعني بيعدّي اللي معانا. (الجمل من عندنا.)')}</${Box}>
          <${Sort} id="s-inf" bins=${[['D', 'descriptive'], ['I', 'inferential']]} items=${[[t('The average mark of these 40 students is 14.', 'متوسط الـ 40 طالب دول 14.'), 0], [t('So the average of the whole faculty is about 14.', 'يبقى متوسط الكلية كلها حوالي 14.'), 1], [t('A bar chart of the sales of last year.', 'رسمة أعمدة لمبيعات السنة اللي فاتت.'), 0], [t('We estimate the income of all families from 200 families.', 'بنقدّر دخل كل الأسر من 200 أسرة.'), 1], [t('We test a claim about all batteries using 50.', 'بنختبر كلام عن كل البطاريات باستخدام 50 بطارية.'), 1], [t('A frequency table of 30 days.', 'جدول تكراري لـ 30 يوم.'), 0]]} />
          <${Grow} />
          <${Hand}>${t('The word "so" often jumps from sample to population.', 'كلمة "يبقى" غالبًا بتنط من العينة للمجتمع.')}</${Hand}>`),

        page(html`
          ${exam(mq('q-inf', /^Inferential statistics is a collection/))}
          <${Dumb} qa=${A ? [['يعني الـ inferential مش محتاج descriptive؟', 'لأ، محتاجه. الأول بنوصف العينة، وبعدها بنستنتج منها حاجة عن المجتمع.']] : [['So inferential statistics does not need descriptive statistics?', 'It does. First we describe the sample, then we infer something about the population.']]} />`),

        page(html`
          <${H1}>${t('Everybody, or just some?', 'الكل، ولا شوية بس؟')}</${H1}>
          <${Def}>${X('<b>Population</b>: a collection of <b>all</b> possible individuals, objects, or measurements of interest. Very large; sometimes infinite.', 'الـ <b>population</b>: <b>كل</b> الأفراد أو الأشياء أو القياسات اللي تهمنا. كبير جدًا، وساعات لا نهائي.')}</${Def}>
          <${Def}>${X('<b>Sample</b>: a <b>portion</b> of the population; a set of data drawn from it. It can be large, but it is always less than the population.', 'الـ <b>sample</b>: <b>جزء</b> من المجتمع. ممكن تبقى كبيرة، بس دايمًا أصغر من المجتمع.')}</${Def}>
          <${Ex} k=${true} title=${t('The slide\'s example', 'مثال السلايد')} lines=${A ? ['المجتمع: كل الـ 5 مليون ناخب في فلوريدا يوم الانتخابات.', 'العينة: 765 ناخب سألوهم وهم خارجين من اللجنة (exit poll).'] : ['Population: all 5 million Florida voters who can vote on election day.', 'Sample: 765 voters exit polled on election day.']} />
          <${P} small=${true}>${X('<b>Element (member)</b>: a specific subject or object included in a sample or population. One voter is an element.', 'الـ <b>element</b> أو <b>member</b>: فرد واحد أو حاجة واحدة جوه العينة أو المجتمع. ناخب واحد يبقى element.')}</${P}>`, t('Population and sample', 'المجتمع والعينة')),

        page(exam(mq('q-samp', /^The sample is a portion/), mq('q-elem', /^Element or member/))),

        page(html`
          <${H2}>${t('Two numbers, two names', 'رقمين، واسمين')}</${H2}>
          <${Two} a=${['Parameter', t('a descriptive measure of a <b>population</b>', 'مقياس بيوصف <b>population</b>')]} b=${['Statistic', t('a descriptive measure of a <b>sample</b>', 'مقياس بيوصف <b>sample</b>')]} />
          <${Hand} big=${true}>${t('P with P, S with S.', 'الـ P مع الـ P، والـ S مع الـ S.')}</${Hand}>
          <${P} small=${true}>${X('The average age of <b>all</b> the voters is a parameter. The average age of the <b>765</b> is a statistic.', 'متوسط سن <b>كل</b> الناخبين parameter. ومتوسط سن الـ <b>765</b> يبقى statistic.')}</${P}>
          <${Box} kind="brain">${S('Take another 765 voters. Which of the two averages changes, and which one stays?', 'خد 765 ناخب تانيين. أنهي متوسط هيتغير، وأنهي هيفضل زي ما هو؟')}</${Box}>
          <${Reveal} id="r-par">${S('The <b>statistic</b> changes with every sample. The <b>parameter</b> is one fixed number, and usually nobody knows it. See the next page.', 'الـ <b>statistic</b> بيتغير مع كل عينة. والـ <b>parameter</b> رقم واحد ثابت، وغالبًا محدش يعرفه. شوف الصفحة اللي جاية.')}</${Reveal}>`),

        page(html`<${Fig} name="st-pop-sample" head=${t('Draw a sample, then another', 'اسحب عينة، وبعدها واحدة تانية')} />`),

        page(html`
          ${exam(mq('q-target', /^Target population is/))}
          <${H2}>${t('Not every sample is a good one', 'مش أي عينة تنفع')}</${H2}>
          <${TB} cols="auto 1fr" head=${false} rows=${[['random sample', t('each element of the population has <b>some chance</b> of being included', 'كل عنصر في المجتمع عنده <b>فرصة</b> يدخل فيها')], ['representative sample', t('contains the <b>same characteristics</b> as the corresponding population', 'فيها <b>نفس خصائص</b> المجتمع اللي جاية منه')]]} />
`),

        page(html`
          <${Ex} title=${t('Book exercise: the viewers', 'تمرين الكتاب: المشاهدين')} lines=${[t('1000 television viewers in Cairo aged 20 to 40 are asked whether the programs developed that year.', 'سألوا 1000 مشاهد في القاهرة سنهم من 20 لـ 40: البرامج اتطورت السنة دي ولا لأ؟')]} />
          <${Reveal} id="r-tv" label=${t('Population? Sample? Variable? Inference?', 'فين الـ population والعينة والمتغير والاستدلال؟')}><${TB} cols="auto 1fr" head=${false} rows=${[['population', t('all television viewers in Cairo in this age group', 'كل المشاهدين في القاهرة في السن ده')], ['sample', t('the 1000 viewers asked', 'الـ 1000 اللي اتسألوا')], ['variable', t('the answer, developed or not (qualitative)', 'إجابة المشاهد: اتطورت ولا لأ (وصفي)')], ['inference', t('using the 1000 answers to conclude about all the viewers', 'نحكم على كل المشاهدين من الـ 1000 إجابة')]]} /></${Reveal}>`),

        page(html`
          <${Ex} title=${t('Book exercise: the professor', 'تمرين الكتاب: الأستاذ')} lines=${[t('A professor wants the average mark of the third-grade students of the Faculty of Commerce, Cairo University, who took the exam of the principles of economics in 2018-2019. He records the mark of <b>every</b> student.', 'أستاذ عايز متوسط درجات طلاب الفرقة التالتة في تجارة القاهرة في امتحان مبادئ الاقتصاد سنة ' + b('2018-2019') + '. وسجّل درجة <b>كل</b> طالب.'), t('Population? Variable? Population survey or sample survey?', 'المجتمع إيه؟ والمتغير إيه؟ ودي دراسة مجتمع ولا عينة؟')]} />
          <${Reveal} id="r-prof"><${Ex} k=${true} title=${t('Answer', 'الإجابة')} lines=${A ? ['المجتمع: كل طلاب الفرقة التالتة في الكلية اللي دخلوا الامتحان ده.', 'المتغير: درجة الطالب (كمي).', 'محدش اتساب، يبقى <b>population survey</b> (أو census ‡)، والمتوسط اللي هيطلع <b>parameter</b>.', 'كانت هتبقى sample survey لو أخد شوية طلاب بس.'] : ['Population: all the third-grade students of the faculty who took this exam.', 'Variable: the mark of the student (quantitative).', 'Nobody is left out, so it is a <b>population survey</b> (a census ‡), and the average found is a <b>parameter</b>.', 'It would be a sample survey if only some students were taken.']} /></${Reveal}>
          <${Grow} />
          <${Hand}>${t('One word decides: every, or some.', 'كلمة واحدة بتحكم: كل، ولا بعض.')}</${Hand}>`),

        page(html`
          <${H1}>${t('What kind of data is it?', 'البيانات دي نوعها إيه؟')}</${H1}>
          <${P} small=${true}>${X('A <b>variable</b> is a characteristic under study that assumes <b>different values for different elements</b>. A <b>data set</b> is a collection of observations or measurements on a variable.', 'الـ <b>variable</b> صفة بندرسها وقيمتها <b>بتختلف من فرد للتاني</b>. والـ <b>data set</b> مجموعة القراءات اللي جمعناها عن الصفة دي.')}</${P}>
          <${Two} a=${['Quantitative', t('measured on a <b>numeric scale</b>', 'بيتقاس <b>برقم</b>')]} b=${['Qualitative', t('<b>classified into categories</b>', 'بيتقسم <b>فئات</b>')]} />
          <${TB} cols="1fr 1fr" rows=${A ? [['كمي', 'وصفي'], ['عدد القطع المعيبة', 'تخصص الطالب'], ['مرتبات مديرين شركات البترول', 'نوع الموظف'], ['أعمار الموظفين', 'طريقة الدفع: كاش، شيك، credit card']] : [['Quantitative', 'Qualitative'], ['defective items in a lot', 'college major of each student'], ['salaries of CEOs of oil companies', 'gender of each employee'], ['ages of employees', 'method of payment: cash, check, credit card']]} />
          <${Hand}>${t('Test: does an average make sense? Average hair color? No!', 'اسأل نفسك: ينفع أحسب متوسط؟ متوسط لون الشعر؟ لأ!')}</${Hand}>`, t('Types of data', 'أنواع البيانات')),

        page(exam(mq('q-ql', /^Qualitative variable is/), mq('q-qn', /^Quantitative variable is/))),

        page(html`
          <${H2}>${t('Numbers have two families too', 'الأرقام كمان عيلتين')}</${H2}>
          <${Def}>${X('<b>Discrete</b>: can only assume <b>certain values</b>, and there are usually <b>"gaps" between values</b>. The values are countable.', 'الـ <b>discrete</b>: بياخد <b>قيم معينة بس</b>، وبينها غالبًا <b>gaps</b> (فجوات). يعني بيتعد.')}</${Def}>
          <${Svg} h=${46} label="Separate points on a line: 1, 2, 3, 4"><path className="ax" d="M20 18H300" />${[1, 2, 3, 4].map(v => html`<g key=${v}><circle className="d" cx=${v * 64} cy="18" r="6.5" /><text x=${v * 64} y="42" textAnchor="middle">${v}</text></g>`)}</${Svg}>
          <${P} small=${true}>${X('Number of bedrooms in a house, number of hammers sold (1, 2, 3, ...).', 'زي عدد الأوض في الشقة، وعدد الشواكيش المباعة. مفيش 2.5 أوضة.')}</${P}>
          <${Def}>${X('<b>Continuous</b>: can assume <b>any value within a specified range</b>.', 'الـ <b>continuous</b>: بياخد <b>أي قيمة جوه مدى معين</b>. يعني بيتقاس.')}</${Def}>
          <${Svg} h=${46} label="A full line from 150 to 200 cm"><path className="ax" d="M20 18H300" /><path d="M64 18H256" stroke="var(--hf-k)" strokeWidth="9" strokeLinecap="round" /><text x="64" y="42" textAnchor="middle">150</text><text x="256" y="42" textAnchor="middle">200 cm</text></${Svg}>
          <${P} small=${true}>${X('The pressure in a tire, the weight of a pork chop, the height of students in a class.', 'زي ضغط الكاوتش، ووزن حتة اللحمة، وطول الطلبة في الفصل.')}</${P}>`),

        page(html`
          <${Fireside} sub=${t('Tonight: Discrete and Continuous argue about numbers.', 'الليلة: discrete و continuous بيتخانقوا على الأرقام.')} />
          <${Chat} names=${['Discrete', 'Continuous']} lines=${A ? [[0, 'أنا بعدّ. واحد، اتنين، تلاتة. نضيف وواضح.'], [1, 'وأنا بقيس. بين 1 و 2 عندي أرقام مبتخلصش.'], [0, 'بيني وبين اللي بعدي فجوة. محدش عنده طفلين ونص.'], [1, 'بس الطالب ممكن يبقى طوله 171.3 سم عادي.'], [0, 'اتفقنا: لو بيتعد يبقى أنا.'], [1, 'ولو بيتقاس يبقى أنا.']] : [[0, 'I count. One, two, three. Clean.'], [1, 'I measure. Between 1 and 2 I have endless numbers.'], [0, 'There is a gap between me and my neighbour. Nobody has two and a half children.'], [1, 'But a student can be 171.3 cm tall.'], [0, 'Deal: if you count it, it is me.'], [1, 'If you measure it, it is me.']]} />`),

        page(html`
          ${exam(mq('q-disc', /can only assume certain values/))}
          <${P} small=${true}>${X('<b>Qualitative</b> data have two subgroups in the book. <b>Dichotomic</b>: a word with two options (gender: male or female). <b>Polynomic</b>: a word with more than two (education: primary school, secondary school, university).', 'والبيانات <b>الوصفية</b> نوعين في الكتاب. الـ <b>dichotomic</b>: اختيارين بس (ذكر أو أنثى). والـ <b>polynomic</b>: أكتر من اتنين (ابتدائي، ثانوي، جامعة).')}</${P}>`),

        page(html`
          <${Box} kind="pencil">${S('Book exercise: the inspection of a <b>bridge</b>.', 'تمرين الكتاب: الكشف على <b>كوبري</b>.')}</${Box}>
          <${Sort} id="s-br" bins=${[['Cont', 'quantitative, continuous'], ['Disc', 'quantitative, discrete'], ['Qual', 'qualitative']]} items=${[[t('Maximum width (m)', 'أقصى عرض بالمتر'), 0], [t('Number of lanes', 'عدد الحارات'), 1], [t('Condition: good, medium, bad', 'حالة الأرضية: كويسة، متوسطة، وحشة'), 2], [t('Length of side turns (m)', 'طول الملفات الجانبية'), 0]]} />
          <${P} small=${true}>${X('It also has the <b>average daily traffic density</b>: quantitative.', 'والتمرين فيه كمان <b>متوسط كثافة المرور اليومية</b>: كمي.')}</${P}>`),

        page(html`
          <${H1}>${t('Four steps of a ladder', 'سلم من أربع درجات')}</${H1}>
          <${P} small=${true}>${X('The <b>level of measurement</b> dictates which <b>calculations</b> can be done and which <b>statistical tests</b> should be performed. Each level adds one property:', 'مستوى القياس هو اللي بيقول أنهي <b>حسابات</b> وأنهي <b>اختبارات</b> تنفع. وكل مستوى بيزود خاصية:')}</${P}>
          <${TB} cols="78px 1fr" rows=${[[t('Level', 'المستوى'), t('What it means, and an example', 'معناه، ومثال')], ['Nominal', t('Categories, no particular order. Eye color, gender, religious affiliation', 'فئات من غير ترتيب: لون العين، النوع، الديانة')], ['Ordinal', t('An <b>order</b>, but the differences cannot be determined or are meaningless. Taste test: Mellow Yellow 1, Sprite 2, Seven-up 3, Orange Crush 4', '<b>ترتيب</b>، بس الفرق مالوش معنى أو مش معروف. اختبار الطعم:<span class="ltr">Mellow Yellow 1, Sprite 2, Seven-up 3, Orange Crush 4</span>')], ['Interval', t('The <b>differences</b> are meaningful too; no natural zero. Temperature in °F', 'كمان <b>الفرق ليه معنى</b>، بس مفيش صفر طبيعي: الحرارة بالفهرنهايت')], ['Ratio', t('Equal intervals and a <b>true zero</b>. Salary, weight ‡', 'مسافات متساوية و <b>صفر حقيقي</b>: المرتب، الوزن ‡')]]} />
          <${Hand}>${t('names → order → differences → true zero', 'أسماء، وبعدها ترتيب، وبعدها فرق، وبعدها صفر حقيقي')}</${Hand}>`, t('Levels of measurement', 'مستويات القياس')),

        page(html`<${Fig} name="st-levels" head=${t('Choose a variable and climb', 'اختار متغير واطلع السلم')} />`),

        page(html`
          <${Box} kind="watch">${S('Interval or ratio? Ask: <b>does 0 mean "none"?</b> 0 °F does not mean no heat: interval. A salary of 0 means no salary: ratio. ‡', 'محتار بين interval و ratio؟ اسأل: <b>الصفر معناه مفيش؟</b> صفر فهرنهايت مش معناه مفيش حرارة، يبقى interval. ومرتب صفر معناه مفيش مرتب، يبقى ratio ‡.')}</${Box}>
          <${Sort} id="s-lev" bins=${[['Nom', 'nominal'], ['Ord', 'ordinal'], ['Int', 'interval'], ['Rat', 'ratio']]} items=${[[t('Eye color', 'لون العين'), 0], [t('Taste ranks', 'مراكز الطعم'), 1], [t('Temp. in °F', 'الحرارة فهرنهايت'), 2], [t('Salary', 'المرتب'), 3], [t('Weight', 'الوزن'), 3]]} />
          <${Grow} />
          <${Talk} who="lens">${X('Nominal comes from <b>name</b>. Ordinal comes from <b>order</b>. (Our trick.)', 'كلمة nominal من <b>name</b> يعني اسم، و ordinal من <b>order</b> يعني ترتيب. (حيلة من عندنا.)')}</${Talk}>`),

        page(html`
          <${H1}>${t('Cut the number in two', 'اقطع الرقم نصين')}</${H1}>
          <${P} small=${true}>${X('In a <b>stem-and-leaf display</b> each value is divided into two portions: a <b>stem</b> and a <b>leaf</b>. It is only for <b>quantitative</b> data.', 'في الـ <b>stem-and-leaf</b> كل رقم بيتقسم جزئين: <b>stem</b> و <b>leaf</b>. وبتتعمل للبيانات <b>الكمية</b> بس.')}</${P}>
          <${TB} num=${true} cols="1fr 1fr 1fr" rows=${[[t('value', 'الرقم'), 'stem', 'leaf'], [43, 4, 3], [80, 8, 0], [218, 21, 8]]} />
          <${P} small=${true}>${X('Two digits: stem = tens, leaf = units. Three digits: the stem is the <b>first two</b> digits. The leaf is always <b>one</b> digit.', 'من خانتين: الـ stem هي العشرات والـ leaf الآحاد. من تلات خانات: الـ stem <b>أول رقمين</b>. والورقة دايمًا رقم <b>واحد</b>.')}</${P}>
          <${Box} kind="relax">${S('<b>Its advantage over a frequency distribution:</b> we do not lose information on individual observations. Every original value can be read back.', '<b>ميزته على الجدول التكراري:</b> مبنضيعش القيم الأصلية. نقدر نرجع نقرا كل رقم.')}</${Box}>`, t('Stem-and-leaf', 'الـ stem-and-leaf')),

        page(html`
          <${H2}>${t('The six steps of the lecture', 'خطوات المحاضرة الستة')}</${H2}>
          <${UL} items=${A ? ['<b>أولًا:</b> قسّم مدى البيانات لوحدات متساوية.', '<b>ثانيًا:</b> أول رقم أو أكتر من كل قيمة هو الـ stem.', '<b>ثالثًا:</b> اكتب الـ stems بالترتيب في عمود.', '<b>رابعًا:</b> ارسم خط رأسي على يمينهم، والأوراق هتتكتب على يمين الخط.', '<b>خامسًا:</b> الورقة هي الرقم اللي على يمين الـ stem، وسيب باقي الأرقام.', '<b>سادسًا:</b> رتب الأوراق من الصغير للكبير في كل صف.'] : ['<b>First</b>, divide the range of the data into equal units.', '<b>Second</b>, the first few digits in each number are the stem.', '<b>Third</b>, list the stem values in order in a vertical column.', '<b>Fourth</b>, draw a vertical line to the right of the stems; the leaves go to the right of it.', '<b>Fifth</b>, the leaf is the digit to the right of the stem; drop the rest of the digits.', '<b>Sixth</b>, order the leaves numerically on each branch.']} />
          <${Box} kind="watch">${S('In the exam draw it <b>twice</b>: data order first, then sorted. Repeat a leaf as often as its value appears, keep an empty stem ‡, and <b>count the leaves</b>.', 'في الامتحان ارسمها <b>مرتين</b>: زي ما هي وبعدين مترتبة. كرر الورقة لو الرقم متكرر، وسيب الـ stem الفاضي مكتوب ‡، و <b>عد الأوراق</b>.')}</${Box}>`),

        page(html`<${Fig} name="st-stem-leaf" head=${t('30 days of the City Stars ATM', 'ماكينة ATM سيتي ستارز في 30 يوم')} />`),

        page(html`
          <${P} small=${true}>${X('How to read it: the row <code>2 | 4 9 9</code> means 24, 29, 29. The longest row is stem 5: most days had 50 to 59 uses.', 'إزاي تقراها: الصف <code>2 | 4 9 9</code> معناه 24 و 29 و 29. وأطول صف هو 5، يعني أكتر الأيام كانت من 50 لـ 59 مرة.')}</${P}>
          ${exam(mq('q-atm', /ATM data the first row|stem and leaf plot of the ATM/))}`),

        page(html`
          <${H2}>${t('Your turn: Final 2024/2025, 5 points', 'دورك: فاينل 2024/2025 على 5 درجات')}</${H2}>
          <${Box} kind="pencil">${S('Construct a stem and leaf plot for the following data. Use paper!', 'اعمل stem and leaf plot للبيانات دي. على ورقة!')}<${Pre} lines=${[0, 1, 2, 3].map(r => EXAM12.slice(r * 3, r * 3 + 3).join('   '))} /></${Box}>
          <${Reveal} id="r-ex12"><div className="hf-stat1-two hf-in"><div><b className="t">${t('data order', 'زي ما هي')}</b><${Pre} lines=${stem(EXAM12)} /></div><div><b className="t">${t('sorted', 'مترتبة')}</b><${Pre} lines=${stem(EXAM12, true)} /></div></div>
            <${Gap} h=${8} />${S('Check: 4 + 4 + 4 = 12 leaves, 12 values. Write the key too: 1 | 0 means 10.', 'راجع: 4 في كل صف يعني 12 ورقة، و 12 رقم. واكتب المفتاح كمان: ' + b('1 | 0') + ' معناها 10.')}</${Reveal}>`),

        page(html`
          <${H2}>${t('The book: 50 values', 'مثال الكتاب: 50 رقم')}</${H2}>
          <${Pre} lines=${STEM50} />
          <${P} small=${true}>${X('Read the first row back: 13, 16, then 17 <b>three times</b>, then 19 <b>three times</b>. The stem 8 has one leaf: 80.', 'اقرا أول صف: 13 و 16، وبعدها 17 <b>تلات مرات</b>، و 19 <b>تلات مرات</b>. والـ stem رقم 8 عنده ورقة واحدة: 80.')}</${P}>
          <${H3}>${t('Answer from the plot:', 'جاوب من الرسمة نفسها:')}</${H3}>
          <${Nums} id="n-50" cols=${1} items=${[[t('How many leaves in stem 4?', 'كام ورقة قدام 4؟'), LEAF50[3].length], [t('The largest value', 'أكبر رقم'), 80], [t('How many values are 60 or more?', 'كام رقم 60 أو أكتر؟'), sum(LEAF50.slice(5).map(x => x.length))]]} />`),

        page(html`
          <${H2}>${t('Three digits: the stem has two', 'تلات خانات: الـ stem رقمين')}</${H2}>
          <${Pre} lines=${STEM3} />
          <${P} small=${true}>${X('The book\'s second example: 50 values from 212 to 277. So <code>21 | 2 2</code> means 212 and 212.', 'مثال الكتاب التاني: 50 رقم من 212 لـ 277. يعني <code>21 | 2 2</code> معناها 212 و 212.')}</${P}>
          <${Dumb} qa=${A ? [['ليه 21 مش 2؟', 'لأن الورقة رقم واحد بس. لو الـ stem كان 2 كل الأرقام هتبقى في صف واحد.']] : [['Why 21 and not 2?', 'Because a leaf is one digit only. With stem 2 all the values would fall in one row.']]} />
          <${Grow} />
          <${Hand}>${t('Count the leaves of both plots: 50 and 50.', 'عد الأوراق في الرسمتين: 50 و 50.')}</${Hand}>`),

        page(html`
          <${H1}>${t('Put them in boxes', 'حطهم في علب')}</${H1}>
          <${P} small=${true}>${X('Data collected in original form are called <b>raw data</b>.', 'البيانات زي ما اتجمعت اسمها <b>raw data</b>.')}</${P}>
          <${Def}>${X('A <b>frequency distribution</b> records data grouped into <b>classes</b> and the <b>number of observations</b> that fell into each class.', 'الـ <b>frequency distribution</b> بيسجل البيانات متجمعة في <b>classes</b> (فئات)، و <b>عدد القيم</b> اللي وقعت في كل فئة.')}</${Def}>
          <${P} small=${true}>${X('The <b>class frequency</b> is the number of observations in a class. After grouping, the data are called <b>grouped data</b>.', 'الـ <b>class frequency</b> هو عدد القيم في الفئة. وبعد التجميع البيانات اسمها <b>grouped data</b>.')}</${P}>
          ${exam(mq('q-fd', /^A frequency distribution records/))}`, t('Frequency distribution', 'الجدول التكراري')),

        page(html`
          <${H3}>${t('When can we use it? (book)', 'بينفع مع إيه؟ (الكتاب)')}</${H3}>
          <${UL} items=${A ? ['البيانات الوصفية (فئات)', 'الأرقام اللي تتجمع في فترات', 'الأرقام اللي بتتكرر'] : ['categorical data', 'numerical data that can be grouped into intervals', 'numerical data with repeated observations']} />
          <${H2}>${t('Step 1: how many classes?', 'الخطوة 1: كام فئة؟')}</${H2}>
          <${P} small=${true}>${X('Usually <b>5 to 20</b>. More data, more classes. In the end the data organizer decides (arbitrarily).', 'عادة من <b>5 لـ 20</b>. البيانات تكتر، الفئات تزيد. وفي الآخر القرار لصاحب الجدول.')}</${P}>
          <${P} small=${true}>${X('A rule that helps (book), <b>Sturge\'s formula</b>:' + "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>c</mi><mo>=</mo><mn>1</mn><mo>+</mo><mn>3.3</mn><mrow><mspace width=\"0.1667em\"></mspace><mi>log</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>n</mi></mrow></math>", 'قاعدة بتساعدك في الكتاب، <b>Sturge\'s formula</b>:' + "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>c</mi><mo>=</mo><mn>1</mn><mo>+</mo><mn>3.3</mn><mrow><mspace width=\"0.1667em\"></mspace><mi>log</mi><mo>⁡</mo><mspace width=\"0.1667em\"></mspace></mrow><mi>n</mi></mrow></math>")}</${P}>
          <${P} small=${true}>${X('c = number of classes, n = number of observations. For 30 values: ' + "<math><mrow><mn>1</mn><mo>+</mo><mn>3.3</mn><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1.477</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mn>5.87</mn></mrow></math>" + ', about 6.', 'الـ c عدد الفئات، والـ n عدد القيم. مع 30 قيمة: ' + "<math><mrow><mn>1</mn><mo>+</mo><mn>3.3</mn><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mn>1.477</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>=</mo><mn>5.87</mn></mrow></math>" + ' يعني حوالي 6.')}</${P}>
          <${H2}>${t('Step 2: how wide?', 'الخطوة 2: طول الفئة كام؟')}</${H2}>
          <${Def}>${X("<span class=\"mw mw-d\"><math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mtext>width</mtext></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>≈</mo><mfrac><mrow><mtext>largest</mtext><mrow><mspace width=\"0.222em\"></mspace><mo>−</mo><mspace width=\"0.222em\"></mspace></mrow><mtext>smallest</mtext></mrow><mtext>number of classes</mtext></mfrac></mstyle></math></span>", "<span class=\"mw mw-d\"><math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mtext>width</mtext></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>≈</mo><mfrac><mrow><mtext>largest</mtext><mrow><mspace width=\"0.222em\"></mspace><mo>−</mo><mspace width=\"0.222em\"></mspace></mrow><mtext>smallest</mtext></mrow><mtext>number of classes</mtext></mfrac></mstyle></math></span>")}</${Def}>
          <${P} small=${true}>${X('Then round to a convenient number. Round <b>up</b>, so the classes cover all the data ‡.', 'وبعدها قرّب لرقم سهل. قرّب <b>لفوق</b> عشان الفئات تغطي كل البيانات ‡.')}</${P}>`),

        page(html`
          <${H2}>${t('Steps 3, 4 and 5', 'الخطوات 3 و 4 و 5')}</${H2}>
          <${UL} items=${A ? ['<b>البداية:</b> أي رقم مناسب <b>يساوي أصغر قيمة أو أقل منها</b>. ده الحد الأدنى لأول فئة.', '<b>العد:</b> علّم tally لكل قيمة، وكل خمسة حزمة.', '<b>الجدول:</b> اكتب الأعداد أو النسب المئوية (relative frequencies).'] : ['<b>Starting point:</b> any convenient number <b>equal to or less than the smallest value</b>. It is the lower limit of the first class.', '<b>Tally</b> the values of each class, in blocks of five.', '<b>Table:</b> write actual counts and/or percentages (relative frequencies).']} />
          <${Box} kind="watch">${S('<b>5-</b> followed by <b>10-</b> means from 5 up to <b>less than 10</b>. So the value 10 belongs to 10-, not to 5-.', 'الفئة ' + b('5-') + ' وبعدها ' + b('10-') + ' معناها من 5 لحد <b>أقل من 10</b>. يعني الرقم 10 نفسه يروح لـ ' + b('10-') + '.')}</${Box}>
          <${Sort} id="s-cl" bins=${names(5, 5, 5).map(x => [x, x])} items=${[10, 14, 25].map(v => [String(v), Math.floor(v / 5) - 1])} />`),

        page(html`<${Fig} name="st-raw-table" head=${t('The lecture\'s iPods, 5 classes', 'مثال الـ iPods من المحاضرة، 5 فئات')} />`),

        page(html`
          <${TB} num=${true} tot=${true} cols="1fr 1fr 1fr" rows=${[[t('slide', 'السلايد'), t('book', 'الكتاب'), 'f'], ...names(5, 5, 5).map((x, j) => [x, `${5 + 5 * j}-${9 + 5 * j}`, F_IP[j]]), ['Total', '', sum(F_IP)]]} />
          ${exam(mq('q-ip', /^The iPods data have smallest/))}`),

        page(html`
          <${H2}>${t('Two tables from the book', 'جدولين من الكتاب')}</${H2}>
          <${Ex} title=${t('50 values from 6 to 24, 5 classes from 6', '50 رقم من 6 لـ 24، و 5 فئات من 6')} lines=${[t('Width ', 'الطول ') + "<math><mrow><mfrac><mrow><mn>24</mn><mo>−</mo><mn>6</mn></mrow><mn>5</mn></mfrac><mo>=</mo><mn>3.6</mn><mo>≈</mo><mn>4</mn></mrow></math>"]} />
          <${TB} num=${true} cols="repeat(6, 1fr)" rows=${[[...names(6, 4, 5), 'Sum'], [11, 25, 7, 5, 2, sum([11, 25, 7, 5, 2])]]} />
          <${Ex} title=${t('50 values from 20 to 88, 7 classes from 20', '50 رقم من 20 لـ 88، و 7 فئات من 20')} lines=${[t('Width ', 'الطول ') + "<math><mrow><mfrac><mrow><mn>88</mn><mo>−</mo><mn>20</mn></mrow><mn>7</mn></mfrac><mo>=</mo><mn>9.7</mn><mo>≈</mo><mn>10</mn></mrow></math>"]} />
          <${TB} num=${true} cols="repeat(6, 1fr) 1.35fr" rows=${[names(20, 10, 7), [4, 6, 12, 14, 9, 3, 2]]} />
          <${P} small=${true}>${X("<math><mrow><mo movablelimits=\"false\">∑</mo><mi>f</mi><mo>=</mo><mi>n</mi></mrow></math>" + ' for a sample (N for a population). Here ' + sum([4, 6, 12, 14, 9, 3, 2]) + '. (The book\'s summary row starts at 10- by mistake; its own tally table starts at 20-. ‡)', 'مجموع التكرارات هو n للعينة و N للمجتمع. وهنا ' + sum([4, 6, 12, 14, 9, 3, 2]) + '. (الجدول المختصر في الكتاب بادئ من 10 بالغلط، وجدول الـ tally بتاعه بادئ من 20 ‡.)')}</${P}>`),

        page(html`
          <${H2}>${t('One value, one class', 'كل رقم فئة لوحده')}</${H2}>
          <${P} small=${true}>${X('Discrete data with few different values do not need intervals. Book exercise: the vehicles owned by 40 households.', 'لو البيانات discrete وقيمها قليلة، مش محتاج فترات. تمرين الكتاب: عدد العربيات عند 40 أسرة.')}</${P}>
          <${Pre} lines=${[0, 1, 2, 3].map(r => CARS.slice(r * 10, r * 10 + 10).join('  '))} />
          <${Box} kind="pencil">${S('Fill the frequencies:', 'اكتب التكرارات:')}</${Box}>
          <${Nums} id="n-cars" cols=${2} items=${[0, 1, 2, 3, 4, 5].map(v => [t(v + ' vehicles', 'العدد ' + v), CARS.filter(x => x === v).length])} />
          <${Grow} />
          <${Hand}>${t('Your six numbers must add to 40.', 'الست أرقام لازم مجموعهم 40.')}</${Hand}>`),

        page(html`
          <${H1}>${t('The middle of a class', 'نص الفئة')}</${H1}>
          <${Def}>${X('<b>Class midpoint</b> (or mark): a point that divides a class into <b>two equal parts</b>.' + "<span class=\"mw mw-d\"><math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mi>x</mi></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mfrac><mrow><mtext>lower limit</mtext><mrow><mspace width=\"0.222em\"></mspace><mo>+</mo><mspace width=\"0.222em\"></mspace></mrow><mtext>upper limit</mtext></mrow><mn>2</mn></mfrac></mstyle></math></span>", 'الـ <b>class midpoint</b> أو mark: نقطة بتقسم الفئة <b>نصين متساويين</b>.' + "<span class=\"mw mw-d\"><math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mi>x</mi></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mfrac><mrow><mtext>lower limit</mtext><mrow><mspace width=\"0.222em\"></mspace><mo>+</mo><mspace width=\"0.222em\"></mspace></mrow><mtext>upper limit</mtext></mrow><mn>2</mn></mfrac></mstyle></math></span>")}</${Def}>
          <${P} small=${true}>${X('For the class 10- (then 20-): ' + "<math><mrow><mfrac><mrow><mn>10</mn><mo>+</mo><mn>20</mn></mrow><mn>2</mn></mfrac><mo>=</mo><mn>15</mn></mrow></math>" + '.', 'للفئة ' + b('10-') + ' وبعدها ' + b('20-') + ': ' + "<math><mrow><mfrac><mrow><mn>10</mn><mo>+</mo><mn>20</mn></mrow><mn>2</mn></mfrac><mo>=</mo><mn>15</mn></mrow></math>" + '.')}</${P}>
          <${TB} cols="auto 1fr" head=${false} rows=${[[t('class width (size)', 'class width'), t('the difference between the two <b>boundaries</b> of a class', 'الفرق بين <b>حدين</b> الفئة')], ['class boundary', t('the midpoint of the upper limit of one class and the lower limit of the next', 'نص المسافة بين نهاية فئة وبداية اللي بعدها')]]} />
          <${P} small=${true}>${X('For 5-9 and 10-14 the boundary between them is ' + "<math><mrow><mfrac><mrow><mn>9</mn><mo>+</mo><mn>10</mn></mrow><mn>2</mn></mfrac><mo>=</mo><mn>9.5</mn></mrow></math>" + '.', 'بين ' + b('5-9') + ' و ' + b('10-14') + ' الحد هو ' + "<math><mrow><mfrac><mrow><mn>9</mn><mo>+</mo><mn>10</mn></mrow><mn>2</mn></mfrac><mo>=</mo><mn>9.5</mn></mrow></math>" + '.')}</${P}>`, t('Midpoint and relative frequency', 'المركز والتكرار النسبي')),

        page(html`
          <${H2}>${t('Relative frequency and %', 'التكرار النسبي والنسبة المئوية')}</${H2}>
          <${Def}>${X("<span class=\"mw mw-d\"><math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mtext>relative</mtext></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mfrac><mi>f</mi><mrow><mo movablelimits=\"false\" lspace=\"0em\" rspace=\"0em\">∑</mo><mi>f</mi></mrow></mfrac></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mspace width=\"2em\"></mspace><mi>%</mi></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mtext>relative</mtext><mo>×</mo><mn>100</mn></mstyle></math></span>", "<span class=\"mw mw-d\"><math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mtext>relative</mtext></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mfrac><mi>f</mi><mrow><mo movablelimits=\"false\" lspace=\"0em\" rspace=\"0em\">∑</mo><mi>f</mi></mrow></mfrac></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mspace width=\"2em\"></mspace><mi>%</mi></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mtext>relative</mtext><mo>×</mo><mn>100</mn></mstyle></math></span>")}</${Def}>
          <${P} small=${true}>${X('They add to <b>1</b> and to <b>100%</b>. Book example, 30 values, 6 classes from 12: ' + "<math><mrow><mfrac><mrow><mn>27</mn><mo>−</mo><mn>12</mn></mrow><mn>6</mn></mfrac><mo>=</mo><mn>2.5</mn><mo>≈</mo><mn>3</mn></mrow></math>", 'مجموعهم <b>1</b> و <b>100%</b>. مثال الكتاب: 30 رقم و 6 فئات من 12: ' + "<math><mrow><mfrac><mrow><mn>27</mn><mo>−</mo><mn>12</mn></mrow><mn>6</mn></mfrac><mo>=</mo><mn>2.5</mn><mo>≈</mo><mn>3</mn></mrow></math>")}</${P}>
          <${Pre} lines=${[0, 1, 2].map(r => BOOK30.slice(r * 10, r * 10 + 10).join(' '))} />
          <${TB} num=${true} tot=${true} cols="1fr .7fr 1fr 1fr" rows=${[['Class', 'f', 'Relative', '%'], ...names(12, 3, 6).map((x, j) => [j === 5 ? '27-' : x, F_30[j], (F_30[j] / 30).toFixed(2), Math.round(F_30[j] / .3) + '%']), ['Total', sum(F_30), '1', '100%']]} />`),

        page(html`
          <${Box} kind="watch">${S('<b>The book miscounted</b> ‡. In this table it prints 4 and 7 for the classes 15- and 18-; the printed data give <b>6 and 5</b>. In its next example (50 values, classes 0-, 4-, 8-, 12-, 16-20) it prints 4, 8, 14, 16, 8; the data give <b>4, 8, 15, 15, 8</b>. The method is the same.', '<b>الكتاب عد غلط</b> ‡. في الجدول ده كاتب 4 و 7 للفئتين 15 و 18، والعد الصح <b>6 و 5</b>. والمثال اللي بعده (50 رقم، والفئات ' + b('0-, 4-, 8-, 12-, 16-20') + ') كاتب ' + b('4, 8, 14, 16, 8') + ' والصح <b>' + b('4, 8, 15, 15, 8') + '</b>. الطريقة نفسها سليمة.')}</${Box}>
          <${Dumb} qa=${A ? [['جمعت 27 و 20 و 17 و 20 و 7 و 10 طلعت 101. أنا غلطان؟', 'لأ. كل نسبة اتقربت لوحدها، والفرق من <b>التقريب</b> بس ‡.']] : [['I added 27 + 20 + 17 + 20 + 7 + 10 and got 101. Did I fail?', 'No. Each percentage was rounded alone. The small difference comes from <b>rounding only</b> ‡.']]} />`),

        page(html`
          ${exam(mq('q-mid', /^A point that divides a class/))}
          <${Ex} title=${t('Book exercise: a sample of 30 answers', 'تمرين الكتاب: 30 إجابة')} lines=${['A: 8, B: 8, C: 14']} />
          <${Nums} id="n-abc" cols=${2} items=${[['A %', 26.7, .1], ['B %', 26.7, .1], ['C %', 46.7, .1], [t('A or C %', 'نسبة A أو C'), 73.3, .1]]} />`),

        page(html`
          <${H1}>${t('Draw it: the histogram', 'ارسمها: الـ histogram')}</${H1}>
          <${Def}>${X('A <b>histogram</b> is a graph in which <b>classes</b> are marked on the <b>horizontal</b> axis and frequencies, relative frequencies, or percentages on the <b>vertical</b> axis.', 'الـ <b>histogram</b>: <b>الفئات</b> على المحور <b>الأفقي</b>، والتكرار أو النسبي أو المئوي على المحور <b>الرأسي</b>.')}</${Def}>
          <${P} small=${true}>${X('One bar for each class; its height is the frequency. The bars are <b>adjacent, with no gap</b>. Here are the iPods:', 'عمود لكل فئة وارتفاعه التكرار. والأعمدة <b>لازقة من غير فراغ</b>. ودي رسمة الـ iPods:')}</${P}>
          <${Hist} a=${5} w=${5} f=${F_IP} h=${170} />
          <${Grow} />
          <${Hand}>${t('Horizontal: classes. Vertical: how many.', 'الأفقي: الفئات. والرأسي: كام مرة.')}</${Hand}>`, t('Histogram and polygon', 'الـ histogram والـ polygon')),

        page(html`
          <${H2}>${t('Then connect the dots: the polygon', 'وصّل النقط: الـ polygon')}</${H2}>
          <${P} small=${true}>${X('A <b>polygon</b> is a line graph. Three steps:', 'الـ <b>polygon</b> رسمة خطوط. تلات خطوات:')}</${P}>
          <${UL} items=${A ? ['حط نقطة فوق <b>مركز</b> كل فئة عند ارتفاع التكرار (نص قمة العمود).', 'زود <b>فئتين فاضيين</b>، واحدة من كل ناحية، تكرارهم صفر، وعلّم مراكزهم.', 'وصّل النقط اللي جنب بعض بخطوط مستقيمة.'] : ['Mark a dot above the <b>midpoint</b> of each class at a height equal to its frequency (the middle of the top of the bar).', 'Mark <b>two more classes, one at each end, with zero frequency</b>, and mark their midpoints.', 'Join the adjacent dots with straight lines.']} />
          <${Box} kind="watch">${S('Most forgotten: the two empty classes. Without them the polygon hangs in the air.', 'أكتر حاجة بتتنسي: الفئتين الفاضيين. من غيرهم المضلع بيبقى متعلق في الهوا.')}</${Box}>
          <${P} small=${true}>${X('With relative frequencies on the vertical axis it is a <b>relative frequency</b> histogram or polygon; with percentages, a <b>percentage</b> histogram or polygon.', 'لو الرأسي عليه التكرار النسبي يبقى اسمها <b>relative frequency</b> histogram أو polygon، ولو نسب مئوية يبقى <b>percentage</b>.')}</${P}>`),

        page(html`<${Fig} name="st-hist-poly" head=${t('The lecture\'s example: 50 values', 'مثال المحاضرة: 50 قيمة')} />`),

        page(html`
          <${Ex} title=${t('The points of the lecture\'s polygon', 'نقط المضلع في مثال المحاضرة')} lines=${['<span class="ltr">' + [[-1, 0], ...F_L.map((f, j) => [j, f]), [6, 0]].map(([j, f]) => `(${8 + 4 * (j + .5)}, ${f})`).join(' ') + '</span>']} />
          <${Box} kind="pencil">${S('Book exercise: the marks of 50 students run from 30 to 98. Use 7 classes, starting at 30. The counts are 3, 5, 10, 14, 10, 5, 3.', 'تمرين الكتاب: درجات 50 طالب من 30 لـ 98، بـ 7 فئات من 30. والتكرارات ' + b('3, 5, 10, 14, 10, 5, 3') + '.')}</${Box}>
          <${Nums} id="n-mk" cols=${2} items=${[[t('width', 'الطول'), 10], [t('1st midpoint', 'أول مركز'), 35], [t('1st relative f', 'أول نسبي'), .06, .001], [t('4th relative f', 'رابع نسبي'), .28, .001], [t('empty class, left', 'الفاضية شمال'), 25], [t('empty class, right', 'الفاضية يمين'), 105]]} />
          <${Reveal} id="r-mk" label=${t('Show the graph', 'ورّيني الرسمة')}><${Hist} a=${30} w=${10} f=${F_M} poly=${true} h=${112} /></${Reveal}>`),

        page(html`
          <${P} small=${true}>${X('<b>That exercise in words.</b> Width ' + "<math><mrow><mfrac><mrow><mn>98</mn><mo>−</mo><mn>30</mn></mrow><mn>7</mn></mfrac><mo>=</mo><mn>9.71</mn></mrow></math>" + ', rounded to 10. The seven relative frequencies:', 'الطول ' + "<math><mrow><mfrac><mrow><mn>98</mn><mo>−</mo><mn>30</mn></mrow><mn>7</mn></mfrac><mo>=</mo><mn>9.71</mn></mrow></math>" + ' نقربه لـ 10. والنسبي:')}</${P}>
          <${TB} num=${true} cols="1.2fr 1fr 1fr" rows=${[['Class', 'f', 'Relative'], ...names(30, 10, 7).map((x, j) => [x, F_M[j], (F_M[j] / 50).toFixed(2)])]} />
          <${P} small=${true}>${X('Their sum is ' + (sum(F_M) / 50) + '. The polygon runs from (25, 0) to (105, 0).', 'مجموعهم ' + (sum(F_M) / 50) + '. والمضلع بيبدأ من ' + b('(25, 0)') + ' وبينتهي عند ' + b('(105, 0)') + '.')}</${P}>
          <${Box} kind="watch">${S('One book example is broken ‡: the classes 10- to 50-60 with frequencies 1, 2, 4, 8, 4 and "Sum 20". They add to <b>' + sum([1, 2, 4, 8, 4]) + '</b>, and its figure shows other heights (10, 20, 30, 25, 15). Practise on the lecture\'s examples.', 'فيه مثال في الكتاب غلط ‡: التكرارات ' + b('1, 2, 4, 8, 4') + ' ومكتوب مجموعها 20 وهو <b>' + sum([1, 2, 4, 8, 4]) + '</b>، والرسمة لأرقام تانية (' + b('10, 20, 30, 25, 15') + '). اتمرن على أمثلة المحاضرة.')}</${Box}>`),

        page(html`
          <${H2}>${t('Dots for small counts', 'نقط للأعداد الصغيرة')}</${H2}>
          <${P} small=${true}>${X('A <b>dot diagram</b> represents a frequency distribution, especially for <b>discrete</b> data. The horizontal axis has the data values. Above each distinct value we place a number of dots equal to its frequency.', 'الـ <b>dot diagram</b> بيعرض التوزيع التكراري، وخصوصًا للبيانات الـ <b>discrete</b>. القيم على المحور الأفقي، وفوق كل قيمة نقط بعدد تكرارها.')}</${P}>
          <${TB} num=${true} cols="auto repeat(6, 1fr)" head=${false} rows=${[['x', 1, 3, 5, 6, 7, 11], ['f', 2, 1, 3, 5, 3, 2]]} />
          <${DotPlot} xs=${[1, 3, 5, 6, 7, 11]} f=${[2, 1, 3, 5, 3, 2]} />
          <${P} small=${true}>${X(sum([2, 1, 3, 5, 3, 2]) + ' dots in all. The book\'s figure plots only <b>one point</b> at the height f for each value.', 'المجموع ' + sum([2, 1, 3, 5, 3, 2]) + ' نقطة. ورسمة الكتاب حاطة <b>نقطة واحدة</b> بس عند ارتفاع f لكل قيمة.')}</${P}>`, t('Dot diagram and ogive', 'الـ dot diagram والـ ogive')),

        page(html`
          <${H1}>${t('Keep adding: cumulative', 'فضّل اجمع: cumulative')}</${H1}>
          <${Def}>${X('<b>Cumulative frequency</b>: the number of values that fall <b>below the upper boundary</b> of a class.', 'الـ <b>cumulative frequency</b>: عدد القيم اللي <b>أقل من نهاية الفئة</b>.')}</${Def}>
          <${P} small=${true}>${X('<b>Cumulative relative frequency</b> = cumulative frequency ÷ total number. Multiply by 100: the <b>cumulative percentage</b>.', 'الـ <b>cumulative relative frequency</b>: المتجمع على العدد الكلي. اضربه في 100 يبقى <b>cumulative percentage</b>.')}</${P}>
          <${Def}>${X('An <b>ogive</b> is the graph (curve) of a <b>cumulative</b> distribution: data values on the horizontal axis, cumulative frequencies on the vertical axis.', 'الـ <b>ogive</b> هو <b>منحنى التكرار المتجمع</b>: القيم على الأفقي، والمتجمع على الرأسي.')}</${Def}>
          <${Grow} />
          <${Talk} who="curve">${X('I never go down when I count "less than". How could the total get smaller?', 'أنا في الـ "less than" عمري ما بنزل. المجموع هيقل إزاي؟')}</${Talk}>`),

        page(html`
          <${H2}>${t('Salaries of 50 workers (book)', 'مرتبات 50 عامل (الكتاب)')}</${H2}>
          <${TB} num=${true} cols="repeat(5, 1fr)" rows=${[names(10, 10, 5), F_S]} />
          <${TB} num=${true} cols="1.5fr .7fr 1.5fr .7fr" rows=${[[t('ascending', 'الصاعد'), 'C.f', t('descending', 'الهابط'), 'C.f'], ...cum(F_S).map((c, j) => ['&lt; ' + (10 + 10 * j), c, (10 + 10 * j) + ' or more', sum(F_S) - c])]} />
          <${P} small=${true}>${X('&lt; 20 is "less than 20". <b>Ascending</b>: start from 0 and add. <b>Descending</b>: start from 50 and subtract.', 'العلامة ' + b('&lt; 20') + ' يعني أقل من 20. <b>الصاعد</b>: ابدأ من صفر واجمع. <b>الهابط</b>: ابدأ من 50 واطرح.')}</${P}>
          <${Hand}>${t('In every row the two numbers add to 50.', 'في كل صف الرقمين مجموعهم 50.')}</${Hand}>`),

        page(html`<${Fig} name="st-ogive" head=${t('Watch the ogive grow', 'اتفرج على الـ ogive وهو بيطلع')} />`),

        page(html`
          <${Ex} title=${t('Book exercise: another ATM, 30 days', 'تمرين الكتاب: ATM تاني، 30 يوم')} lines=${[t('Six classes starting at 20. Smallest 24, largest 95.', 'ست فئات تبدأ من 20. أصغر رقم 24 وأكبر رقم 95.')]} />
          <${Pre} lines=${[0, 1, 2].map(r => ATM6.slice(r * 10, r * 10 + 10).join(' '))} />
          <${Box} kind="watch">${S("<math><mrow><mfrac><mrow><mn>95</mn><mo>−</mo><mn>24</mn></mrow><mn>6</mn></mfrac><mo>=</mo><mn>11.83</mn></mrow></math>" + ', about 12. But 20 + 6(12) = 92, so <b>95 falls in no class</b>. Take width <b>13</b> ‡.', 'الطول ' + "<math><mrow><mfrac><mrow><mn>95</mn><mo>−</mo><mn>24</mn></mrow><mn>6</mn></mfrac><mo>=</mo><mn>11.83</mn></mrow></math>" + ' يعني 12. بس ' + b('20 + 6(12) = 92') + '، يبقى <b>95 مالوش فئة</b>. خد الطول <b>13</b> ‡.')}</${Box}>
          <${Reveal} id="r-atm6" label=${t('Make the table, then look', 'اعمل الجدول وبعدين شوف')}><${TB} num=${true} cols="1.2fr .7fr 1fr 1.1fr" rows=${[['Class', 'f', 'Relative', t('C.f (up)', 'المتجمع')], ...names(20, 13, 6).map((x, j) => [x, F_A[j], (F_A[j] / 30).toFixed(2), cum(F_A)[j + 1]])]} /></${Reveal}>`),

        page(html`
          <${H1}>${t('Graphs for words', 'رسومات للكلام')}</${H1}>
          <${P} small=${true}>${X('<b>Qualitative</b> data use two graphs: the <b>bar graph</b> and the <b>pie chart</b>.', 'البيانات <b>الوصفية</b> ليها رسمتين: الـ <b>bar graph</b> والـ <b>pie chart</b>.')}</${P}>
          <${P} small=${true}>${X('<b>Bar chart</b>: categories on the horizontal axis (same width), frequencies on the vertical. One bar for each category; its height is its frequency. Sometimes the categories go on the vertical axis.', 'الـ <b>bar chart</b>: الفئات على الأفقي بنفس العرض، والتكرار على الرأسي، وعمود لكل فئة. وساعات الفئات بتتحط على الرأسي.')}</${P}>
          <${Svg} h=${108} label="Left: histogram bars that touch. Right: bar chart bars with small gaps">${[40, 66, 52].map((v, j) => html`<g key=${j}><rect className="b" x=${18 + j * 40} y=${82 - v} width="40" height=${v} /><rect className="b" x=${182 + j * 44} y=${82 - v} width="32" height=${v} /></g>`)}<path className="ax" d="M10 6V82H150M174 6V82H314" /><text x="78" y="102" textAnchor="middle">histogram: no gap</text><text x="244" y="102" textAnchor="middle">bar chart: a gap</text></${Svg}>
          <${Box} kind="watch">${S('Histogram: numbers in classes, bars <b>touch</b>. Bar chart: categories, a <b>small gap</b> between the bars.', 'الـ histogram أرقام في فئات والأعمدة <b>لازقة</b>. والـ bar chart كلام، وبين الأعمدة <b>فراغ صغير</b>.')}</${Box}>`, t('Bar and pie charts', 'الـ bar والـ pie')),

        page(html`
          <${H2}>${t('Cut the pie', 'قسّم الفطيرة')}</${H2}>
          <${P} small=${true}>${X('<b>Pie chart</b>: the whole circle is the total sample or population, divided into portions for the categories. It is more commonly used for <b>percentages</b>.', 'الـ <b>pie chart</b>: الدايرة كلها هي العينة أو المجتمع، وكل فئة ليها حتة. وبيتستخدم أكتر مع <b>النسب المئوية</b>.')}</${P}>
          <${Def}>${X("<span class=\"mw mw-d\"><math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mtext>angle</mtext></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><msup><mn>360</mn><mo>∘</mo></msup><mo>×</mo><mtext>relative frequency</mtext></mstyle></math></span>", "<span class=\"mw mw-d\"><math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mtext>angle</mtext></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><msup><mn>360</mn><mo>∘</mo></msup><mo>×</mo><mtext>relative frequency</mtext></mstyle></math></span>")}</${Def}>
          <${P} small=${true}>${X('Book: 30 employees say how stressful the job is.', 'مثال الكتاب: 30 موظف قالوا الشغل مرهق قد إيه.')}</${P}>
          <${TB} num=${true} tot=${true} cols="1.25fr .55fr 1fr .85fr .85fr" rows=${[['', 'f', 'Relative', '%', t('Angle', 'الزاوية')], ...[['Very', 10], ['Somewhat', 14], ['None', 6]].map(([n, f]) => [n, f, (f / 30).toFixed(3), (f / .3).toFixed(1), 12 * f + '°']), ['Sum', 30, 1, 100, '360°']]} />
          <${P} small=${true}>${X('The book rounds first (0.333, 0.467) and gets 119.88° and 168.12°. Its pie figure writes % beside the angles; they are degrees. ‡', 'الكتاب قرّب الأول (0.333 و 0.467) فطلع 119.88 و 168.12 درجة. وكاتب % جنب الزوايا على الرسمة، وهي درجات ‡.')}</${P}>`),

        page(html`<${Fig} name="st-bar-pie" head=${t('Same table, two pictures', 'نفس الجدول، ورسمتين')} />`),

        page(html`
          <${Box} kind="pencil">${S('Book exercise: 16 customers pay by check (5), cash (4), credit card (4), debit card (2), other (1). Find the angles.', 'تمرين الكتاب: 16 زبون دفعوا check (5) و cash (4) و credit card (4) و debit card (2) و other (1). هات الزوايا.')}</${Box}>
          <${Nums} id="n-pie" cols=${2} items=${[['check °', 360 * 5 / 16], ['cash °', 90], ['credit °', 90], ['debit °', 45], ['other °', 22.5]]} />
          <${P} small=${true}>${X('Check: the angles must add to 360°.', 'راجع: الزوايا لازم مجموعها 360.')}</${P}>
          <${Grow} />
          <${Ex} k=${true} title=${t('The first one', 'أول واحدة')} lines=${["<span class=\"mw\"><math><mrow><msup><mn>360</mn><mo>∘</mo></msup><mo>×</mo><mfrac><mn>5</mn><mn>16</mn></mfrac></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><msup><mn>360</mn><mo>∘</mo></msup><mo>×</mo><mn>0.3125</mn></mrow></math> <math><mrow><mrow></mrow><mo>=</mo><msup><mn>112.5</mn><mo>∘</mo></msup></mrow></math></span>"]} />`),

        page(html`
          <${H2}>${t('Two bars side by side', 'عمودين جنب بعض')}</${H2}>
          <${P} small=${true}>${X('A <b>double bar chart</b> has two bars for each category, to compare. Book: production and export in millions of units.', 'الـ <b>double bar chart</b> عمودين لكل فئة عشان نقارن. مثال الكتاب: الإنتاج والتصدير بالمليون وحدة.')}</${P}>
          <${Svg} h=${158} label="Production 70, 50, 60, 80 and export 60, 40, 20, 30 for 2012 to 2015">${[[70, 60], [50, 40], [60, 20], [80, 30]].map((p, j) => html`<g key=${j}>${p.map((v, k) => html`<g key=${k}><rect x=${26 + j * 74 + k * 27} y=${134 - v * 1.4} width="26" height=${v * 1.4} fill=${k ? 'var(--hf-red)' : 'var(--hf-k)'} /><text x=${39 + j * 74 + k * 27} y=${129 - v * 1.4} textAnchor="middle">${v}</text></g>`)}<text x=${53 + j * 74} y="152" textAnchor="middle">${2012 + j}</text></g>`)}<path className="ax" d="M14 4V134H316" /></${Svg}>
          <${P} small=${true}>${X('Left bar: production. Right bar: export. Production is higher in every year.', 'العمود الشمال: الإنتاج. واليمين: التصدير. والإنتاج أعلى في كل السنين.')}</${P}>
          <${Box} kind="brain">${S('<b>Outliers</b> (extreme values) are very small or very large relative to the majority of the values in a data set. What will one outlier do to an average? The answer is in Lecture 6.', 'الـ <b>outliers</b> أو extreme values: قيم صغيرة جدًا أو كبيرة جدًا مقارنة بأغلب البيانات. يا ترى واحد منهم هيعمل إيه في المتوسط؟ الإجابة في محاضرة 6.')}</${Box}>`),

        page(html`
          <${Box} kind="pencil">${S('Last one. Tap a picture, then what it is for.', 'آخر تمرين. دوس على الرسمة وبعدها على وظيفتها.')}</${Box}>
          <${Match} id="m-gr" left=${['histogram', 'polygon', 'ogive', 'pie chart', 'stem-and-leaf', 'dot diagram']} right=${[t('cumulative frequencies', 'التكرار المتجمع'), t('categories as angles', 'فئات على شكل زوايا'), t('bars that touch', 'أعمدة لازقة'), t('keeps every original value', 'بيحافظ على كل رقم أصلي'), t('dots above each discrete value', 'نقط فوق كل قيمة discrete'), t('dots at midpoints, joined by lines', 'نقط عند المراكز متوصلة بخطوط')]} answer=${[2, 5, 0, 1, 3, 4]} />`),

        page(html`
          <${Bullets} items=${A ? ['الإحصاء: جمع، تنظيم، عرض، تحليل، تفسير، عشان قرار أحسن.', 'الـ descriptive بيوصف البيانات، والـ inferential بيحكم على الـ population من sample.', 'الـ parameter للمجتمع، والـ statistic للعينة.', 'الـ discrete بيتعد وفيه فجوات، والـ continuous أي قيمة في مدى.', 'المستويات بالترتيب: nominal، ordinal، interval، ratio.', 'طول الفئة: الأكبر ناقص الأصغر على عدد الفئات، وقرّب لفوق.', 'الفئة ' + b('10-') + ' تبدأ من 10 نفسها.', 'الـ histogram لازق، والـ polygon عند المراكز ومعاه فئتين فاضيين.', 'الـ ogive للتكرار المتجمع.', 'زاوية الـ pie هي 360 في التكرار النسبي.'] : ['Statistics: collect, organize, present, analyze, interpret, for a better decision.', '<b>Descriptive</b> describes the data. <b>Inferential</b> decides about a population from a sample.', '<b>P</b>arameter: <b>p</b>opulation. <b>S</b>tatistic: <b>s</b>ample.', '<b>Discrete</b>: gaps, countable. <b>Continuous</b>: any value in a range.', 'Levels: nominal, ordinal, interval, ratio.', 'Width = (largest − smallest) ÷ number of classes, rounded up.', 'The class 10- starts at 10 itself.', '<b>Histogram</b>: no gaps. <b>Polygon</b>: midpoints and two empty classes.', '<b>Ogive</b> = cumulative frequency.', 'Pie angle = 360° × relative frequency.']} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('The noise is a picture now.', 'الزحمة بقت صورة.')}</${H1}>
            <${P}>${t('The two questions of page one: a normal day sold 15 to 24, and ' + F_IP[4] + ' days sold 25 or more. One look at the table!', 'إجابة سؤالين أول صفحة: اليوم العادي بين 15 و 24، و ' + F_IP[4] + ' أيام باعوا فيهم 25 أو أكتر. بصة واحدة على الجدول!')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [1], t: Date.now() } }}>${t('Take the Lecture 1 quiz', 'حل كويز المحاضرة 1')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 1, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 1, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
