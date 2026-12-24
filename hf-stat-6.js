// Head First chapter for Statistics Lecture 6 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Mean, median, mode, the same three from a frequency table, range, variance and standard deviation, quartiles, coefficient of variation, skewness.
// Every mean, median, variance and coefficient shown is computed here from the lecture's own numbers.
(function () {
  const H = window.HF; H.chapters.stat = H.chapters.stat || {};
  const { html, T } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-stat6')) {
    const s = document.createElement('style'); s.id = 'hf-css-stat6';
    s.textContent = `
.hfb .hf-stat6-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-stat6-tb > span{ padding:4px 7px; font-size:14px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; }
.hfb .hf-stat6-tb > span.h{ font:800 13.5px/1.3 var(--body); background:var(--hf-line); color:var(--paper); border-top:0; }
.hfb .hf-stat6-tb > span.k{ font-weight:700; background:var(--hf-grey); } .hfb .hf-stat6-tb > span.t{ font-weight:800; border-top:2px solid var(--hf-line); }
.hfb .hf-stat6-tb.num > span{ text-align:center; padding:3px 4px; font-family:var(--mono); font-size:13.5px; font-variant-numeric:tabular-nums; } .hfb .hf-stat6-tb.num > span.h{ font-family:var(--body); font-size:13px; }
.hf-ar .hf-stat6-tb:not(.num) > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; font-size:13.5px; }
.hfb .hf-stat6-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-stat6-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); }
.hfb .hf-stat6-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--hf-k); }
.hfb .hf-stat6-two p{ margin:0; font-size:14px; line-height:1.34; color:var(--ink); } .hf-ar .hf-stat6-two p{ font-size:13.5px; line-height:1.55; font-family:"IBM Plex Sans Arabic", var(--body); }
.hfb .hf-stat6-ex{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 10px 7px; background:var(--paper); }
.hfb .hf-stat6-ex.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 30%, transparent); }
.hfb .hf-stat6-ex > b.t{ display:block; font:800 13.5px/1.25 var(--body); color:var(--hf-k); margin-bottom:3px; } .hf-ar .hf-stat6-ex > b.t{ font-family:"IBM Plex Sans Arabic", var(--body); font-size:14px; }
.hfb .hf-stat6-ex p{ margin:0 0 3px; font-size:14px; line-height:1.38; color:var(--ink); } .hfb .hf-stat6-ex p:last-child{ margin-bottom:0; } .hf-ar .hf-stat6-ex p{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-stat6-pre{ margin:0; font:600 13.5px/1.42 var(--mono); white-space:pre; direction:ltr; text-align:left; background:var(--hf-grey); border-left:3px solid var(--hf-k); padding:6px 9px; color:var(--ink); overflow:hidden; font-variant-ligatures:none; }
.hfb .hf-stat6-svg{ display:block; width:100%; height:auto; direction:ltr; } .hfb .hf-stat6-svg text{ fill:var(--ink); font:600 14.5px var(--body); } .hfb .hf-stat6-svg text.k{ fill:var(--hf-k); font-weight:800; } .hfb .hf-stat6-svg text.g{ fill:var(--graphite); }
.hfb .hf-stat6-svg .ax{ fill:none; stroke:var(--graphite); stroke-width:1.6; } .hfb .hf-stat6-svg .b{ fill:color-mix(in srgb, var(--hf-k) 32%, var(--paper)); stroke:var(--hf-k); stroke-width:1.8; } .hfb .hf-stat6-svg .c{ fill:none; stroke:var(--hf-red); stroke-width:2.8; stroke-linejoin:round; } .hfb .hf-stat6-svg .d{ fill:var(--hf-k); } .hfb .hf-stat6-svg .r{ fill:var(--hf-red); }
.hfb .hf-stat6-nu{ display:grid; gap:6px 10px; align-items:center; direction:ltr; }
.hfb .hf-stat6-nu label{ display:flex; align-items:center; justify-content:space-between; gap:6px; font:600 14px/1.2 var(--body); color:var(--ink); min-width:0; } .hf-ar .hf-stat6-nu label{ font-family:"IBM Plex Sans Arabic", var(--body); }
.hfb .hf-stat6-nu input{ width:62px; flex:none; box-sizing:border-box; height:32px; font:700 16px/1 var(--mono); text-align:center; border:1.6px solid var(--faint); border-radius:6px; background:var(--paper); color:var(--ink); padding:0 2px; }
.hfb .hf-stat6-nu input.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 12%, var(--paper)); } .hfb .hf-stat6-nu input.no{ border-color:var(--hf-red); color:var(--hf-red); }
`;
    document.head.appendChild(s);
  }

  // type the numbers, then check: items [label, right answer, tolerance]
  function Nums({ id, cols = 2, items }) {
    const ar = useAr(), [v, setV] = H.K.useSlot(id, {}), [ck, setCk] = H.K.useSlot(id + ':c', false);
    const rd = s => { const m = String(s == null ? '' : s).trim().replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[−–]/g, '-').replace(/[,٫]/g, '.').replace(/[%°]/g, ''); return /^[+-]?(\d+\.?\d*|\.\d+)$/.test(m) ? +m : null; };
    const good = i => { const x = rd(v[i]); return x != null && Math.abs(x - items[i][1]) <= (items[i][2] || 0) + 1e-9; }, right = items.filter((_, i) => good(i)).length;
    return html`<div className="hf-in"><div className="hf-stat6-nu" style=${{ gridTemplateColumns: `repeat(${cols}, minmax(0,1fr))` }}>${items.map((it, i) => html`<label key=${i}>${T(it[0])}<input style=${cols === 1 ? { width: '94px' } : null} inputMode="decimal" autoComplete="off" aria-label=${String(it[0]).replace(/<[^>]+>/g, '')} value=${v[i] == null ? '' : v[i]} className=${ck && v[i] ? (good(i) ? 'ok' : 'no') : ''} onChange=${e => { setV(Object.assign({}, v, { [i]: e.target.value })); setCk(false); }} /></label>`)}</div>
      <div className="hf-row" style=${{ marginTop: '8px' }}><button className="hf-btn solid" disabled=${!Object.keys(v).length} onClick=${() => setCk(true)}>${ar ? 'صحّح' : 'Check'}</button><button className="hf-btn" onClick=${() => { setV(Object.fromEntries(items.map((it, i) => [i, String(it[1])]))); setCk(true); }}>${ar ? 'ورّيني' : 'Show me'}</button>${ck && html`<span className="hf-score"><bdi dir="ltr">${right} / ${items.length}</bdi></span>`}</div></div>`;
  }
  const Svg = ({ h, label, children }) => html`<svg className="hf-stat6-svg hf-in" viewBox=${'0 0 320 ' + h} role="img" aria-label=${label}>${children}</svg>`;
  const TB = ({ cols, rows, head = true, num, tot }) => html`<div className=${'hf-stat6-tb hf-in' + (num ? ' num' : '')} dir=${num ? 'ltr' : null} style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : tot && i === rows.length - 1 ? 't' : j === 0 ? 'k' : ''}>${T(String(c))}</span>`))}</div>`;
  const Two = ({ a, b }) => html`<div className="hf-stat6-two hf-in"><div><b className="t">${T(a[0])}</b><p>${T(a[1])}</p></div><div><b className="t">${T(b[0])}</b><p>${T(b[1])}</p></div></div>`;
  const Ex = ({ title, k, lines }) => html`<div className=${'hf-stat6-ex hf-in' + (k ? ' k' : '')}><b className="t">${T(title)}</b>${lines.map((l, i) => html`<p key=${i}>${T(l)}</p>`)}</div>`;
  const Pre = ({ lines }) => html`<pre className="hf-stat6-pre hf-in">${lines.join('\n')}</pre>`;
  const sum = a => a.reduce((x, y) => x + y, 0), up = a => a.slice().sort((x, y) => x - y);

  if (!document.getElementById('hf-css-stat6r')) {
    const s = document.createElement('style'); s.id = 'hf-css-stat6r';
    s.textContent = `
.hfb .hf-stat6-rp{ display:grid; gap:5px; direction:ltr; }
.hfb .hf-stat6-rp .r{ border-bottom:1px dotted var(--faint); padding-bottom:5px; }
.hfb .hf-stat6-rp .qq{ display:block; width:100%; margin:0; padding:0; border:0; background:none; cursor:pointer; font:600 14px/1.32 var(--body); color:var(--ink); text-align:left; } .hfb .hf-stat6-rp small{ display:block; font:600 12px/1.25 var(--body); color:var(--graphite); }
.hfb .hf-stat6-rp .qq > b{ display:inline-block; margin-left:7px; font:700 12.5px/1.2 var(--body); color:var(--hf-k); text-decoration:underline; } .hfb .hf-stat6-rp .qq > b.ok, .hfb .hf-stat6-rp .qq > b.no{ color:var(--ok); text-decoration:none; } .hfb .hf-stat6-rp .qq > b.no{ color:var(--hf-red); }
.hfb .hf-stat6-rp .end{ font:700 13.5px/1.3 var(--body); color:var(--hf-k); } .hfb .hf-stat6-rp .end button{ border:0; background:none; padding:3px 8px; font:inherit; color:var(--hf-k); text-decoration:underline; cursor:pointer; }
.hfb .hf-stat6-rp .o{ display:flex; margin-top:5px; gap:5px; flex-wrap:wrap; } .hfb .hf-stat6-rp .o button{ font:700 13.5px/1.1 var(--body); min-height:31px; min-width:52px; padding:4px 9px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-stat6-rp .o button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 14%, var(--paper)); } .hfb .hf-stat6-rp .o button.no{ border-color:var(--hf-red); color:var(--hf-red); }
.hfb .hf-stat6-rp .fb{ margin-top:6px; font-size:13.5px; line-height:1.34; color:var(--ink); padding-left:9px; border-left:3px solid var(--hf-k); }
.hf-ar .hf-stat6-rp .fb{ font-family:"IBM Plex Sans Arabic", var(--body); font-size:13px; line-height:1.55; padding:0 9px 0 0; border-left:0; border-right:3px solid var(--hf-k); text-align:right; }
`;
    document.head.appendChild(s);
  }

  /* ── the statistics of this chapter, as functions ── */
  const mean = a => sum(a) / a.length, med = a => { const s = up(a), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
  const ss = a => { const m = mean(a); return sum(a.map(x => (x - m) ** 2)); }, sd = a => Math.sqrt(ss(a) / (a.length - 1));
  const qu = (a, k) => { const s = up(a), p = (s.length + 1) * k / 4; return Number.isInteger(p) ? s[p - 1] : (s[Math.floor(p) - 1] + s[Math.floor(p)]) / 2; };
  const fx = (x, d = 2) => String(+x.toFixed(d)).replace('-', '−');
  const MID = [82, 95, 67, 92], AGES = [47, 28, 39, 51, 33, 37, 59, 24, 33], BK11 = [15, 8, 29, 33, 26, 17, 18, 11, 21, 41, 12], COMP = [75, 107, 271, 138, 71], EMP = [88.50, 108.40, 65.50, 52.50, 79.80, 54.60];
  const TIME = { a: 0, w: 10, f: [4, 9, 6, 4, 2] }, SKT = { a: 20, w: 10, f: [36, 43, 26, 16, 7] };
  const cls = g => g.f.map((f, j) => { const a = g.a + j * g.w, x = a + g.w / 2; return [j === g.f.length - 1 ? `${a}-${a + g.w}` : a + '-', f, x, x * f, x * x * f, sum(g.f.slice(0, j + 1))]; });

  // points on a number line; marks: [value, label, class]
  function Line({ d, marks = [], lo, hi, h = 74 }) {
    const a = lo == null ? Math.min(...d) : lo, b = hi == null ? Math.max(...d) : hi, X = v => 20 + 280 * (v - a) / (b - a), seen = {};
    return html`<${Svg} h=${h} label=${'Number line with ' + d.join(', ')}><path className="ax" d=${`M8 ${h - 26}H312`} />${d.map((v, j) => { const k = seen[v] = (seen[v] || 0) + 1; return html`<circle key=${j} className="d" cx=${X(v)} cy=${h - 34 - (k - 1) * 13} r="5.5" />`; })}
      ${marks.map(([v, l, c]) => html`<g key=${l}><path d=${`M${X(v)} ${h - 26}V20`} stroke=${c || 'var(--hf-red)'} strokeWidth="2.4" strokeDasharray="4 3" /><text x=${Math.min(276, Math.max(44, X(v)))} y="14" textAnchor="middle" style=${{ fill: c || 'var(--hf-red)' }}>${l}</text></g>`)}
      <text className="g" x=${X(a)} y=${h - 6} textAnchor="middle">${a}</text><text className="g" x=${X(b)} y=${h - 6} textAnchor="middle">${b}</text></${Svg}>`;
  }
  // three small curves with the three averages in order
  const Shapes = () => { const one = (cx, s) => { const a = 4 - s, b = 4 + s, F = x => x ** (a - 1) * (1 - x) ** (b - 1), top = F((a - 1) / (a + b - 2)); return 'M' + Array.from({ length: 41 }, (_, j) => j / 40).map(x => (cx - 46 + 92 * x).toFixed(1) + ' ' + (84 - 68 * F(x) / top).toFixed(1)).join('L'); };
    return html`<${Svg} h=${108} label="Left-skewed, symmetric and right-skewed curves">${[[54, -2.2, 'negative'], [160, 0, 'zero'], [266, 2.2, 'positive']].map(([x, s, l]) => html`<g key=${l}><path className="c" d=${one(x, s)} /><path className="ax" d=${`M${x - 50} 84H${x + 50}`} /><text x=${x} y="103" textAnchor="middle">${l}</text></g>`)}</${Svg}>`; };

  // several of the doctors' questions on one page: one question is open with its choices and its reason, a tap on another one opens it.
  // short: what the page already shows is left out of the question
  function Rapid({ id, qs, short }) {
    const ar = useAr(), [st, setSt] = H.K.useSlot(id, { p: {}, l: 0 }), n = Object.keys(st.p).length;
    return html`<div className="hf-stat6-rp hf-in">${qs.map(([q, w], i) => { const p = st.p[i], open = st.l === i, plain = s => String(s).replace(/<[^>]+>/g, ''); return html`<div key=${i} className="r">
      <button className="qq" aria-expanded=${String(open)} onClick=${() => setSt({ p: st.p, l: i })}><small>${q.src}</small>${T(i + 1 + '. ' + (short ? String(q.q).replace(short, '').trim().replace(/^[a-z]/, c => c.toUpperCase()) : q.q))}${!open && html`<b className=${p == null ? '' : p === q.a ? 'ok' : 'no'}>${p == null ? (ar ? 'افتح' : 'open') : plain(q.o[q.a][0]) + (p === q.a ? ' ✓' : ' ✗')}</b>`}</button>
      ${open && html`<div className="o">${q.o.map((o, j) => html`<button key=${j} aria-pressed=${String(p === j)} className=${p == null ? '' : j === q.a ? 'ok' : j === p ? 'no' : ''} onClick=${() => p == null && setSt({ p: Object.assign({}, st.p, { [i]: j }), l: i })}>${T(o[0])}</button>`)}</div>`}
      ${open && p != null && html`<div className="fb" dir=${ar ? 'rtl' : 'ltr'}>${T(ar && w && w[p] ? w[p] : q.o[p][1])}</div>`}</div>`; })}
      ${n === qs.length && html`<div className="end"><b><bdi dir="ltr">${qs.filter(([q], i) => st.p[i] === q.a).length} / ${qs.length}</bdi></b> <button onClick=${() => setSt({ p: {}, l: 0 })}>${ar ? 'من الأول' : 'Start again'}</button></div>`}</div>`;
  }

  H.chapters.stat[6] = {
    title: 'Center, Spread and Skewness', kicker: 'Chapter 6', run: 'center, spread, skewness',
    ar: { title: 'المركز والتشتت والالتواء', kicker: 'الفصل 6', run: 'المركز والتشتت' },
    pages(K, kit) {
      const { H1, H2, H3, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 6), arQ = ((window.AR && window.AR.stat && window.AR.stat.lectures && window.AR.stat.lectures[6]) || {}).quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      const mq = (id, re) => { const i = lec.quiz.findIndex(x => !!x.src && re.test(strip(x.q))); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const rq = (id, short, ...res) => html`<${Rapid} id=${id} short=${short} qs=${res.map(re => { const i = lec.quiz.findIndex(x => !!x.src && re.test(strip(x.q))); return [lec.quiz[i], arQ[i]]; })} />`;
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const exam = (...els) => html`<${Box} kind="exam">${els.map((e, i) => html`<${React.Fragment} key=${i}>${i ? html`<${Gap} h=${12} />` : ''}${e}</${React.Fragment}>`)}</${Box}>`;
      const b = s => '<bdi dir="ltr">' + s + '</bdi>';
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('Four friends sit in a cafe. They earn 6, 7, 8 and 9 thousand pounds. The one with 9 leaves, and a football star with <b>2000</b> thousand sits down. (Our story, the board\'s numbers.)', 'أربع صحاب على القهوة، دخلهم 6 و 7 و 8 و 9 آلاف جنيه. صاحب الـ 9 مشي، وقعد مكانه نجم كورة دخله <b>2000</b> ألف. (القصة من عندنا والأرقام من السبورة.)')}${S('The "average" of the table is now ' + fx(mean([6, 7, 8, 2000])) + ' thousand. Did anyone get richer?', 'متوسط الترابيزة بقى ' + fx(mean([6, 7, 8, 2000])) + ' ألف. فيه حد فيهم بقى أغنى؟')}</${Box}>
          <${P} small=${true}>${X('One number can represent a whole group, or lie about it. This chapter gives you <b>three centers</b> and teaches you to ask: how far are the others from it?', 'رقم واحد ممكن يمثل المجموعة كلها، أو يخدعك. الفصل ده بيديك <b>تلات مراكز</b>، وبيعلمك تسأل: والباقيين بعيد عنه قد إيه؟')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Keep paper and a calculator.</b> This lecture is all exam questions.', '<b>هات ورقة وآلة حاسبة.</b> المحاضرة دي كلها أسئلة امتحان.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('A misprint we corrected, or a small addition of ours.', 'غلطة مطبوعة اتصلّحت، أو إضافة صغيرة من عندنا.')}</span></div>
          </div>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">6</span><span className="t">${A ? html`الفصل السادس<br/>المركز والتشتت` : html`Chapter six<br/>Center and spread`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Where Is the Middle?', 'النص فين؟')}</${H1}></div>
          <${Talk} who="scales">${X('I am the <b>mean</b>. I listen to every value.', 'أنا الـ <b>mean</b>. بسمع كل القيم.')}</${Talk}>
          <${Talk} who="mgr" flip=${true}>${X('I am the <b>median</b>. I stand in the middle of the line.', 'أنا الـ <b>median</b>. بقف في نص الطابور.')}</${Talk}>
          <${Talk} who="cust">${X('I am the <b>mode</b>. I follow the crowd.', 'أنا الـ <b>mode</b>. بمشي ورا الزحمة.')}</${Talk}>
          <${P} small=${true}>${X('Then come the measures of <b>spread</b>: range, variance, standard deviation, quartiles, C.V. And at the end, <b>skewness</b>.', 'وبعدهم مقاييس <b>التشتت</b>: range و variance و standard deviation و quartiles و C.V. وفي الآخر <b>skewness</b>.')}</${P}>`, t('Central tendency', 'النزعة المركزية')),

        page(html`
          <${H1}>${t('One value for all', 'رقم واحد للكل')}</${H1}>
          <${Def}>${X('A <b>measure of central tendency</b> gives the <b>center</b> of a histogram or a frequency distribution curve. It is a <b>single value</b> that represents a set of data.', 'الـ <b>measure of central tendency</b> بيقول <b>المركز</b> فين في الـ histogram أو المنحنى. وهو <b>رقم واحد</b> بيمثل البيانات كلها.')}</${Def}>
          <${P} small=${true}>${X('There are three: <b>mean, median, mode</b>.', 'وهم تلاتة: <b>mean</b> و <b>median</b> و <b>mode</b>.')}</${P}>
          ${exam(mq('q-ct', /^Measure of central tendency is/))}
          <${Grow} />
          <${Hand}>${t('Central = center. Dispersion = spread.', 'كلمة central من center، و dispersion يعني تشتت.')}</${Hand}>`),

        page(html`
          <${H1}>${t('The mean', 'الـ mean')}</${H1}>
          <${Def}>${X('<b>Mean</b> (arithmetic mean): the <b>sum of all the observations divided by the number</b> of observations.' + texd`\bar{x}=\frac{\sum x}{n}\qquad\mu=\frac{\sum x}{N}`, 'الـ <b>mean</b>: <b>مجموع القيم على عددها</b>.' + texd`\bar{x}=\frac{\sum x}{n}\qquad\mu=\frac{\sum x}{N}`)}</${Def}>
          <${TB} cols="64px 1fr" head=${false} rows=${[[tex`\bar{x}`, t('"x bar": mean of a <b>sample</b> of n values', 'بيتقري x bar: متوسط <b>عينة</b> فيها n قيمة')], [tex`\mu`, t('"mu": mean of a <b>population</b> of N values', 'بيتقري ميو: متوسط <b>مجتمع</b> فيه N قيمة')], [tex`\sum`, t('capital sigma: <b>add</b>', 'سيجما: <b>اجمع</b>')]]} />
          <${Ex} k=${true} title=${t('Lecture example: 92, 96, 61, 86, 79, 84', 'مثال المحاضرة: ' + b('92, 96, 61, 86, 79, 84'))} lines=${[tex`\bar{x}=\frac{498}{6}=83`]} />
          <${Hand}>${t('No ordering needed. Just add and divide.', 'مش محتاج ترتب. اجمع واقسم وبس.')}</${Hand}>`, t('The mean', 'الـ mean')),

        page(html`
          <${Box} kind="pencil">${S('The mean of each data set. The first three are the book\'s.', 'هات الـ mean لكل مجموعة. أول تلاتة من الكتاب.')}</${Box}>
          <${Nums} id="n-mean" cols=${1} items=${[['1, 2, 2, 4, 5, 10', 4], ['90, 62, 92, 83, 78, 83, 81', 81.29, .01], ['2, 7, 8, 14, 15', 9.2], ['24, 32, 27, 23, 35, 33, 29, 40, 23, 28', 29.4]].map(([a, m, e]) => [b(a), m, e])} />
          <${P} small=${true}>${X('The second is ' + tex`\frac{569}{7}=81.29` + '; the book cuts it to 81.285. The last is the monitors made in a sample of 10 days: ' + tex`\frac{294}{10}` + '.', 'التانية ' + tex`\frac{569}{7}=81.29` + '، والكتاب قاطعها 81.285. والأخيرة عدد الشاشات في عينة 10 أيام: ' + tex`\frac{294}{10}` + '.')}</${P}>
          <${Box} kind="watch">${S('A zero is a value too. It adds nothing to the sum, but it <b>counts in n</b>.', 'الصفر قيمة برضه. مش بيزود المجموع، بس <b>بيتعد في الـ n</b>.')}</${Box}>`),

        page(exam(mq('q-m4', /^The mean of the following data 4, 2, 6, 3, 5/), mq('q-m50', /^The mean for the follow values/))),
        page(html`<${Box} kind="exam">${rq('rq-mean', null, /^The mean of the following data 21, 18, 9, 12/, /^The mean for the following data 2, 4, 6, 10, 15/, /^To calculate the mean, you first need/)}</${Box}>`),

        page(html`
          <${H2}>${t('One stranger moves everybody', 'غريب واحد يحرّك الكل')}</${H2}>
          <${TB} cols="1.4fr 1fr" rows=${[[t('Data', 'البيانات'), t('Mean', 'المتوسط')], ['1, 1, 1, 1, 51', tex`\frac{55}{5}=11`], ['6, 7, 8, 2000', tex`\frac{2021}{4}=505.25`]]} />
          <${P} small=${true}>${X('Four of the five values are 1, but the mean is 11. And 505.25 is close to <b>none</b> of its values. <b>The mean is affected by extreme values (outliers).</b>', 'أربعة من الخمسة قيمتهم 1، والمتوسط 11! و 505.25 مش قريب من <b>ولا واحد</b> فيهم. <b>الـ mean بيتأثر بالـ outliers.</b>')}</${P}>
          ${exam(mq('q-ext', /^Which of the following summary measures is influenced/))}`),

        page(html`<${Fig} name="st-balance6" head=${t('The mean is a balance point', 'الـ mean نقطة اتزان')} />`),

        page(html`
          <${H2}>${t('Go backwards', 'ارجع لورا')}</${H2}>
          <${Def}>${X(texd`\sum x=n\,\bar{x}` + 'Know the mean and the number? You know the <b>sum</b>.', texd`\sum x=n\,\bar{x}` + 'معاك المتوسط والعدد؟ يبقى معاك <b>المجموع</b>.')}</${Def}>
          <${Ex} title=${t('Book: the sixth person', 'الكتاب: الشخص السادس')} lines=${[t('Six persons have mean age 46. Five of them are 57, 39, 44, 51, 37. How old is the sixth?', 'ستة متوسط سنهم 46. خمسة منهم ' + b('57, 39, 44, 51, 37') + '. السادس عنده كام سنة؟')]} />
          <${Reveal} id="r-six"><${Ex} k=${true} title=${t('Answer', 'الإجابة')} lines=${[tex`6\times46=276`, tex`57+39+44+51+37=228`, tex`276-228=48`]} /></${Reveal}>
          <${Ex} title=${t('Book: five families', 'الكتاب: خمس أسر')} lines=${[t('Their mean income is 699,520. What is the total income?', 'متوسط دخلهم 699,520. مجموع الدخل كام؟')]} />
          <${Nums} id="n-fam" cols=${1} items=${[[t('total', 'المجموع'), 5 * 699520]]} />`),

        page(html`
          <${H2}>${t('Six properties of the mean (book)', 'ست خواص للـ mean (الكتاب)')}</${H2}>
          <${UL} items=${A ? ['مجموع <b>مربعات</b> الانحرافات عن المتوسط <b>أقل</b> ما يمكن: ' + tex`\sum(x-\bar{x})^2`, 'مجموع الانحرافات <b>صفر</b>: ' + tex`\sum(x-\bar{x})=0`, 'أي بيانات ليها <b>متوسط واحد بس</b>.', 'مفيد جدًا في <b>المقارنة</b> بين مجتمعين أو أكتر.', '<b>بيتأثر</b> بالـ outliers.', '<b>كل القيم</b> داخلة في حسابه.'] : ['The sum of the <b>squares</b> of the deviations, ' + tex`\sum(x-\bar{x})^2` + ', is <b>least</b>: from any other number it is larger.', 'The sum of the deviations is <b>zero</b>: ' + tex`\sum(x-\bar{x})=0` + '.', 'A data set has <b>only one mean</b>.', 'It is very useful for <b>comparing</b> two or more populations.', 'It is <b>affected</b> by extreme values.', '<b>All the values</b> are included in computing it.']} />
          <${TB} num=${true} cols="1.5fr 1fr 1fr 1fr" rows=${[[t('from', 'حوالين'), '3', '4', '5'], ['Σ squares', ...[3, 4, 5].map(c => sum([1, 2, 2, 4, 5, 10].map(x => (x - c) ** 2)))]]} />
          <${P} small=${true}>${X('Test of property 1 with 1, 2, 2, 4, 5, 10 (our check): around the mean 4 the sum is the smallest.', 'تجربة للخاصية الأولى مع ' + b('1, 2, 2, 4, 5, 10') + ' (من عندنا): حوالين المتوسط 4 المجموع أصغر حاجة.')}</${P}>`),

        page(html`
          <${H1}>${t('The median', 'الـ median')}</${H1}>
          <${Def}>${X('<b>Median</b>: the <b>middle of the data after the data are arranged</b> in ascending or descending order. Half the observations are less than it and half are more.', 'الـ <b>median</b>: <b>القيمة اللي في النص بعد ما ترتب</b> البيانات تصاعدي أو تنازلي. نص القيم أقل منه ونصها أكبر.')}</${Def}>
          <${UL} items=${A ? ['<b>رتب</b> البيانات.', 'المكان: ' + tex`\frac{n+1}{2}`, 'اقرا القيمة اللي في المكان ده.'] : ['<b>Arrange</b> the data.', 'Position: ' + tex`\frac{n+1}{2}`, 'Read the value at this position.']} />
          <${Two} a=${[t('n odd', 'العدد فردي'), t('the middle value', 'القيمة اللي في النص')]} b=${[t('n even', 'العدد زوجي'), t('the <b>average</b> of the two middle values', '<b>متوسط</b> القيمتين اللي في النص')]} />
          <${Box} kind="watch">${S('<b>The position is not the median.</b> 6.5 is a place in the list, not the answer.', '<b>المكان مش هو الـ median.</b> الرقم 6.5 مكان في القايمة، مش الإجابة.')}</${Box}>`, t('The median', 'الـ median')),

        page(html`<${Fig} name="st-median-cross" head=${t('The lecture\'s two examples', 'مثالين المحاضرة')} />`),

        page(html`
          <${Box} kind="pencil">${S('Book data. Arrange first, then find the median.', 'بيانات الكتاب. رتب الأول وبعدين هات الـ median.')}</${Box}>
          <${Nums} id="n-med" cols=${1} items=${[[30, 10, 20, 50, 40, 60], [7, 5, 14, 10, 3], [5, 6, 0, 100, 20, 99, 3], [312, 257, 421, 289, 526, 374, 497]].map(d => [b(d.join(', ')), med(d)])} />
          <${Box} kind="watch">${S('<b>Two book slips</b> ‡. For 5, 6, 0, 100, 20, 99, 3 the book writes a 2 instead of the 6 while ordering and answers 5; the median is <b>6</b>. For its 13 values 51, 20, 12, ..., 31 the 7th value is <b>30</b>; the book prints 3.', '<b>غلطتين في الكتاب</b> ‡. في ' + b('5, 6, 0, 100, 20, 99, 3') + ' كتب 2 مكان 6 وهو بيرتب وطلع 5، والصح <b>6</b>. وفي الـ 13 رقم ' + b('51, 20, 12, ..., 31') + ' القيمة السابعة <b>30</b>، ومطبوع 3.')}</${Box}>`),

        page(html`
          ${exam(mq('q-mid', /^The value of the middle term/))}
          <${P} small=${true}>${X('<b>Properties.</b> The median is <b>not influenced by outliers</b>, so it is preferred over the mean when there are outliers. It tells whether a value falls into the <b>upper half or the lower half</b>. In 6, 7, 8, 2000 the median is ' + med([6, 7, 8, 2000]) + '.', '<b>الخواص.</b> الـ median <b>مش بيتأثر بالـ outliers</b>، عشان كده بنفضله عن الـ mean لو فيه قيم شاذة. وبيقول القيمة في <b>النص الأعلى ولا الأقل</b>. في ' + b('6, 7, 8, 2000') + ' الـ median هو ' + med([6, 7, 8, 2000]) + '.')}</${P}>`),

        page(exam(mq('q-m19', /^The median of the following data 7, 15, 23, 25/), mq('q-m55', /^The median of \{9, 4, 6, 7, 5, 2\}/))),
        page(html`<${Box} kind="exam">${rq('rq-med', null, /^The median of the following data 2, 2, 4, 7, 5, 4, 2/, /^The median for the following data 7, 10, 12, 20/, /^The mean and median for the following data 10, 7, 2/)}</${Box}>`),
        page(html`<${Box} kind="exam">${rq('rq-msg', null, /messages received on 7 consecutive days 12, 11, 3/, /messages received on 7 consecutive days 11, 9, 13/)}</${Box}>`),

        page(html`
          <${H1}>${t('The mode', 'الـ mode')}</${H1}>
          <${Def}>${X('<b>Mode</b>: the value of the observation that <b>appears most frequently</b>.', 'الـ <b>mode</b>: القيمة اللي <b>بتتكرر أكتر حاجة</b>.')}</${Def}>
          <${P} small=${true}>${X('One mode, more than one mode, or no mode. If every value appears the same number of times (or once each, like 1, 2, 3, 4), there is <b>no mode</b>.', 'ممكن واحد، أو أكتر من واحد، أو مفيش. لو كل القيم متكررة نفس العدد، أو كل واحدة مرة زي ' + b('1, 2, 3, 4') + '، يبقى <b>مفيش mode</b>.')}</${P}>
          <${TB} cols="1.6fr 1fr" rows=${[[t('Book examples', 'أمثلة الكتاب'), 'Mode'], [t('speeds 77, 82, 74, 81, 79, 84, 74, 78', 'السرعات:<span class="ltr">77, 82, 74, 81, 79, 84, 74, 78</span>'), '74'], [t('ages 21, 19, 27, 22, 29, 19, 25, 21, 22, 30', 'الأعمار:<span class="ltr">21, 19, 27, 22, 29, 19, 25, 21, 22, 30</span>'), '19, 21, 22'], [t('senior, sophomore, senior, junior, senior', 'حالة الطالب:<span class="ltr">senior, sophomore, senior, junior, senior</span>'), 'senior']]} />
          <${Hand}>${t('Even words can have a mode!', 'حتى الكلام ممكن يبقاله mode!')}</${Hand}>`, t('The mode', 'الـ mode')),

        page(html`<${Fig} name="st-mode-stacks" head=${t('The three lecture examples', 'التلات أمثلة بتوع المحاضرة')} />`),

        page(html`
          <${H2}>${t('Four properties of the mode', 'أربع خواص للـ mode')}</${H2}>
          <${UL} items=${A ? ['<b>مش دايمًا وحيد</b>، وممكن ميبقاش موجود.', 'ينفع مع <b>كل مستويات البيانات</b> (nominal و ordinal و ratio)، وهو <b>الوحيد</b> اللي ينفع مع الوصفي.', '<b>أسهل</b> متوسط تحسبه.', '<b>مش بيتأثر</b> بالقيم المتطرفة.'] : ['It is <b>not always unique</b>, and it may not exist.', 'It works for <b>all levels of data</b>: nominal, ordinal, ratio. It is the <b>only one</b> for qualitative data.', 'It is the <b>easiest</b> average to compute.', 'It is <b>not affected</b> by extreme values.']} />
          ${exam(mq('q-mode', /^Mode of a data set is/))}`),

        page(html`<${Box} kind="exam">${rq('rq-mode', null, /^The mode for the values \(77/, /^The mode for the following data 12, 20, 21/, /^The mean and mode for the following data 7, 3, 6/)}</${Box}>`),
        page(html`
          <${Box} kind="exam"><p className="hf-p small" dir="ltr">The number of cars sold by each of the 10 salespeople in an automobile dealership during a particular month, arranged in ascending order is: <b>2, 4, 7, 10, 10, 10, 12, 12, 14, 15</b></p><${Gap} h=${8} />
          ${rq('rq-cars', /^[\s\S]*<br\s*\/?>/, /mean of the number of cars is 9\.6/, /median of the number of cars is 10/, /mode of the number of cars is 10 and 12/)}</${Box}>`),

        page(html`
          <${H2}>${t('All three at once (book)', 'التلاتة مرة واحدة (الكتاب)')}</${H2}>
          <${Pre} lines=${['a) 5, -7, 2, 0, -9, 16, 10, 7', 'b) 14, 18, -10, 8, 8, -16', 'c) 952, 1129, 231, 668, 49, 149', 'd) 11, 8, 12, 15, 11, 21, 16,', '   11, 6, 10, 11', 'e) 8, 2, 4, 3, 10, 8, 4, 9, 8,', '   11, 10, 12']} />
          <${Reveal} id="r-all"><${TB} num=${true} cols=".4fr 1fr 1fr 1fr" rows=${[['', 'Mean', 'Median', 'Mode'], ...[['a', [5, -7, 2, 0, -9, 16, 10, 7], '–'], ['b', [14, 18, -10, 8, 8, -16], 8], ['c', [952, 1129, 231, 668, 49, 149], '–'], ['d', [11, 8, 12, 15, 11, 21, 16, 11, 6, 10, 11], 11], ['e', [8, 2, 4, 3, 10, 8, 4, 9, 8, 11, 10, 12], 8]].map(([n, d, m]) => [n, fx(mean(d)), fx(med(d)), m])]} /></${Reveal}>
          <${P} small=${true}>${X('– means no mode. (a) is a population. In (b) the book prints "- 1 08"; we read −10, 8 ‡.', 'العلامة – معناها مفيش mode. والمجموعة a مجتمع. وفي b مطبوع ' + b('"- 1 08"') + ' وقريناها ' + b('−10, 8') + ' ‡.')}</${P}>`),

        page(html`
          <${H1}>${t('Which one should I use?', 'أستخدم أنهي واحد؟')}</${H1}>
          <${TB} cols="1.35fr .9fr .9fr 1fr" rows=${[['', 'Mean', 'Median', 'Mode'], [t('ordering?', 'محتاج ترتيب؟'), t('No', 'لأ'), t('Yes', 'أيوه'), t('No', 'لأ')], [t('outliers?', 'بيتأثر بالـ outliers؟'), t('Yes', 'أيوه'), t('No', 'لأ'), t('No', 'لأ')], [t('how many?', 'كام واحد؟'), t('one', 'واحد'), t('one', 'واحد'), t('0, 1, more', 'صفر أو أكتر')], [t('qualitative?', 'ينفع مع الوصفي؟'), t('No', 'لأ'), t('No', 'لأ'), t('Yes', 'أيوه')]]} />
          <${P} small=${true}>${X('We cannot say for sure which is best. The <b>mean</b> is the most used and includes each value. The <b>median</b> is better with outliers. The <b>mode</b> is simple to locate but not of much use in practical applications.', 'مفيش واحد أحسن دايمًا. الـ <b>mean</b> الأكتر استخدامًا وبيدخل كل القيم. والـ <b>median</b> أحسن مع الـ outliers. والـ <b>mode</b> سهل بس استخدامه العملي قليل.')}</${P}>
          <${P} small=${true}>${X('Mean and median: quantitative data only. Mode: quantitative or qualitative.', 'الـ mean والـ median للكمي بس. والـ mode للكمي والوصفي.')}</${P}>`, t('Which measure?', 'أختار أنهي؟')),

        page(html`
          <${Fireside} sub=${t('Tonight: Mean and Median, about the football star.', 'الليلة: mean و median، وموضوعهم نجم الكورة.')} />
          <${Chat} names=${['Mean', 'Median']} lines=${A ? [[0, 'أنا أشهر واحد، وبحترم كل قيمة.'], [1, 'حتى الـ 2000؟ شدّك لـ 505!'], [0, 'قيمة موجودة، لازم تتحسب.'], [1, 'أنا فضلت عند 7.5، زي أغلب الناس اللي قاعدة.'], [0, 'وإنت لازم تترتب، وأنا من غير ترتيب.'], [1, 'ماشي. من غير outliers إنت، ومعاهم أنا.']] : [[0, 'I am the famous one. I respect every value.'], [1, 'Even the 2000? It pulled you to 505!'], [0, 'It is in the data. It must count.'], [1, 'I stayed at 7.5, like most people at the table.'], [0, 'And you must be arranged. I need no ordering.'], [1, 'Deal: no outliers, you. Outliers, me.']]} />`),

        page(html`
          <${Box} kind="pencil">${S('Mean, median or mode?', 'دي mean ولا median ولا mode؟')}</${Box}>
          <${Sort} id="s-mmm" bins=${[['Mean', 'mean'], ['Med', 'median'], ['Mode', 'mode']]} items=${[[t('Uses every value', 'بيستخدم كل القيم'), 0], [t('Arrange first', 'لازم ترتب الأول'), 1], [t('Works for eye color', 'ينفع مع لون العين'), 2], [t('Pulled by outliers', 'الـ outliers بتشده'), 0], [t('May not exist', 'ممكن ميبقاش موجود'), 2], [t('Half below, half above', 'نص تحته ونص فوقه'), 1]]} />
          <${Grow} />
          <${Hand}>${t('A, B, C, D have no average. Letters are not numbers.', 'الحروف A و B و C و D مالهاش متوسط، دي مش أرقام.')}</${Hand}>`),

        page(html`
          <${H1}>${t('Only a table? No values?', 'معاك جدول بس؟')}</${H1}>
          <${P} small=${true}>${X('In a frequency table we do not know the exact values, so each class is represented by its <b>midpoint x</b>.', 'في الجدول التكراري القيم الأصلية مش معانا، فكل فئة بيمثلها <b>مركزها x</b>.')}</${P}>
          <${Def}>${X(texd`\bar{x}=\frac{\sum xf}{\sum f}`, texd`\bar{x}=\frac{\sum xf}{\sum f}`)}</${Def}>
          <${TB} num=${true} tot=${true} cols="1.2fr .7fr .8fr 1fr" rows=${[['Class', 'f', 'x', 'xf'], ...cls({ a: 10, w: 10, f: [2, 5, 3] }).map(r => r.slice(0, 4)), ['Total', 10, '', 260]]} />
          <${P} small=${true}>${X('<b>Sheet 2:</b> ' + tex`\bar{x}=\frac{260}{10}=26` + '. Divide by Σf = 10, <b>not</b> by the 3 classes.', '<b>شيت 2:</b> ' + tex`\bar{x}=\frac{260}{10}=26` + '. اقسم على مجموع التكرارات 10، <b>مش</b> على 3 فئات.')}</${P}>`, t('From a frequency table', 'من جدول تكراري')),

        page(html`
          <${H2}>${t('Mode of a table', 'الـ mode من جدول')}</${H2}>
          <${Def}>${X(texd`\text{mode}=L.L.+\frac{f_3}{f_1+f_3}\times i`, texd`\text{mode}=L.L.+\frac{f_3}{f_1+f_3}\times i`)}</${Def}>
          <${P} small=${true}>${X('Take the class with the <b>largest frequency</b>. L.L. is its lower limit, i its width, ' + tex`f_1` + ' the frequency <b>before</b> it and ' + tex`f_3` + ' the one <b>after</b> it.', 'خد الفئة صاحبة <b>أكبر تكرار</b>. الـ L.L. بدايتها، والـ i طولها، و ' + tex`f_1` + ' التكرار <b>اللي قبلها</b>، و ' + tex`f_3` + ' <b>اللي بعدها</b>.')}</${P}>
          <${H2}>${t('Median of a table', 'الـ median من جدول')}</${H2}>
          <${Def}>${X(texd`\text{median}=L.L.+\frac{\text{position}-C.F.P.}{F}\times i`, texd`\text{median}=L.L.+\frac{\text{position}-C.F.P.}{F}\times i`)}</${Def}>
          <${P} small=${true}>${X('Position ' + tex`=\frac{\sum f}{2}` + ' (<b>not</b> n + 1). Take the first class whose cumulative frequency reaches it. C.F.P. is the cumulative frequency before it, F its own frequency.', 'المكان ' + tex`\frac{\sum f}{2}` + ' <b>من غير زائد واحد</b>. خد أول فئة المتجمع عندها وصل للمكان ده. الـ C.F.P. هو المتجمع قبلها، والـ F تكرارها هي.')}</${P}>`),

        page(html`<${Fig} name="st-grouped" head=${t('All three from one table', 'التلاتة من جدول واحد')} />`),

        page(html`
          <${H2}>${t('Practise the mean of a table', 'اتدرب على المتوسط من جدول')}</${H2}>
          <${Ex} title=${t('Book', 'الكتاب')} lines=${[t('10- to 50-60, f = 2, 3, 3, 2, 5: ', 'الفئات ' + b('10-') + ' لحد ' + b('50-60') + ' وتكراراتها ' + b('2, 3, 3, 2, 5') + ': ') + tex`\frac{575}{15}=38.3`, t('8- to 24-28, f = 3, 5, 8, 12, 8: ', 'الفئات ' + b('8-') + ' لحد ' + b('24-28') + ' وتكراراتها ' + b('3, 5, 8, 12, 8') + ': ') + tex`\frac{716}{36}=19.889`]} />
          <${P} small=${true}>${X('The same with 200 values: 12- (18), 15- (24), 18- (35), 21- (48), 24- (65), 27-30 (10): mean ' + tex`\frac{4344}{200}=21.72` + '.', 'ونفس الكلام مع 200 قيمة: الفئات من ' + b('12-') + ' لحد ' + b('27-30') + ' وتكراراتها ' + b('18, 24, 35, 48, 65, 10') + ': المتوسط ' + tex`\frac{4344}{200}=21.72` + '.')}</${P}>
          <${Box} kind="watch">${S('The table gives an <b>estimate</b>: inside a class we pretend that every value sits at the midpoint ‡.', 'الناتج من الجدول <b>تقريبي</b>: كأن كل القيم جوه الفئة واقفة عند المركز ‡.')}</${Box}>
          <${Grow} />
          <${Hand}>${t('Midpoint, multiply, add, divide by Σf.', 'مركز، اضرب، اجمع، اقسم على مجموع التكرارات.')}</${Hand}>`),

        page(html`
          <${Box} kind="pencil">${S('Book exercise. Use the three formulas on paper.', 'تمرين الكتاب. استخدم التلات قوانين على ورقة.')}</${Box}>
          <${TB} num=${true} cols="repeat(5, 1fr)" rows=${[['10-', '20-', '30-', '40-', '50-60'], [20, 15, 30, 10, 25]]} />
          <${Nums} id="n-gr" cols=${2} items=${[['Σf', 100], ['Σxf', 3550], [t('mean', 'الـ mean'), 35.5], [t('mode', 'الـ mode'), 34], [t('position', 'المكان'), 50], [t('median', 'الـ median'), 35]]} />
          <${Reveal} id="r-gr" label=${t('Show the steps', 'ورّيني الخطوات')}><${Ex} k=${true} title=${t('Steps', 'الخطوات')} lines=${[tex`\bar{x}=\frac{3550}{100}=35.5`, tex`30+\frac{10}{15+10}\times10=34`, tex`30+\frac{50-35}{30}\times10=35`]} /></${Reveal}>`),

        page(html`
          <${H1}>${t('Same mean, different story', 'نفس المتوسط، وقصة تانية')}</${H1}>
          <${Line} d=${[9, 10, 11]} lo=${0} hi=${20} marks=${[[10, 'mean 10']]} />
          <${Line} d=${[0, 10, 20]} lo=${0} hi=${20} marks=${[[10, 'mean 10']]} />
          <${Def}>${X('<b>Measures of dispersion</b> give the <b>spread</b> of a distribution. Three of them: the <b>range, variance, and standard deviation</b>.', 'الـ <b>measures of dispersion</b> بتقول البيانات <b>متبعترة</b> قد إيه. منهم تلاتة: <b>range</b> و <b>variance</b> و <b>standard deviation</b>.')}</${Def}>
          <${P} small=${true}>${X('Dispersion, spread and variation have the <b>same meaning</b>.', 'كلمات dispersion و spread و variation <b>نفس المعنى</b>.')}</${P}>`, t('Dispersion and range', 'التشتت والـ range')),

        page(html`
          <${H2}>${t('The simplest one: the range', 'أسهل واحد: الـ range')}</${H2}>
          <${Def}>${X(texd`\text{Range}=\text{Largest}-\text{Smallest}`, texd`\text{Range}=\text{Largest}-\text{Smallest}`)}</${Def}>
          <${Ex} title=${t('Lecture: 3, 9, 8, 20, 15, 10, 12', 'المحاضرة: ' + b('3, 9, 8, 20, 15, 10, 12'))} lines=${[tex`20-3=17`]} />
          <${P} small=${true}>${X('<b>Grouped data</b> (book): upper limit of the last class − lower limit of the first class. The frequencies do not matter.', '<b>في الجدول</b> (الكتاب): نهاية آخر فئة ناقص بداية أول فئة. والتكرارات مالهاش دخل.')}</${P}>
          <${TB} num=${true} cols="1.5fr 1fr" rows=${[['Classes', 'Range'], ['10- ... 18-20', '20 − 10 = 10'], ['40- ... 80-90', '90 − 40 = 50'], ['10- ... 30-40', '40 − 10 = 30']]} />
          <${Box} kind="watch">${S('The range is <b>influenced by outliers</b>, like the mean: it uses only two of the values.', 'الـ range <b>بيتأثر بالـ outliers</b> زي الـ mean، لأنه شايف قيمتين بس.')}</${Box}>`),

        page(html`<${Box} kind="exam">${rq('rq-range', null, /^Measures of dispersion are the measures/, /^Which of the following is given by the difference/, /^The difference between the largest and the smallest values in a data set is called quartile/, /^The range for the following data \(201/)}</${Box}>`),
        page(html`
          <${Box} kind="exam"><p className="hf-p small" dir="ltr">For the frequency table</p><${Pre} lines=${['Class      10-  20-  30-40', 'Frequency   2    5    3']} /><${Gap} h=${8} />
          ${rq('rq-tab', /^[\s\S]*<\/pre>/, /30-40\s+Frequency\s+2\s+5\s+3\s*the mean/, /30-40\s+Frequency\s+2\s+5\s+3\s*the mode/, /30-40\s+Frequency\s+2\s+5\s+3\s*the range/)}</${Box}>`),

        page(html`
          <${H1}>${t('How far from the mean?', 'بعيد عن المتوسط قد إيه؟')}</${H1}>
          <${P} small=${true}>${X('The quantity ' + tex`x-\bar{x}` + ' (or ' + tex`x-\mu` + ') is the <b>deviation</b> of the x value from the mean.', 'الكمية ' + tex`x-\bar{x}` + ' أو ' + tex`x-\mu` + ' اسمها <b>deviation</b>، يعني بُعد القيمة عن المتوسط.')}</${P}>
          <${Box} kind="brain">${S('Data 82, 95, 67, 92, mean 84. The deviations are −2, 11, −17, 8. Add them. Why is their sum useless as a measure of spread?', 'البيانات ' + b('82, 95, 67, 92') + ' والمتوسط 84. الانحرافات ' + b('−2, 11, −17, 8') + '. اجمعهم. ليه المجموع ده مش هينفع مقياس تشتت؟')}</${Box}>
          <${Reveal} id="r-dev">${S('It is <b>always zero</b>, for any data: ' + tex`\sum(x-\bar{x})=0` + '. The plus and the minus cancel. <b>That is why we square them.</b>', 'لأنه <b>دايمًا صفر</b> مع أي بيانات: ' + tex`\sum(x-\bar{x})=0` + '. الموجب بيلغي السالب. <b>عشان كده بنربعهم.</b>')}</${Reveal}>
          <${Grow} />
          <${Talk} who="scales">${X('I am the balance point. Left and right always cancel.', 'أنا نقطة الاتزان. الشمال واليمين دايمًا بيلغوا بعض.')}</${Talk}>`, t('Variance and s', 'الـ variance والـ s')),

        page(html`
          <${H2}>${t('Variance, then its root', 'الـ variance وبعده الجذر')}</${H2}>
          <${Def}>${X('<b>Variance</b>' + texd`\sigma^2=\frac{\sum(x-\mu)^2}{N}` + texd`s^2=\frac{\sum(x-\bar{x})^2}{n-1}`, 'الـ <b>variance</b>' + texd`\sigma^2=\frac{\sum(x-\mu)^2}{N}` + texd`s^2=\frac{\sum(x-\bar{x})^2}{n-1}`)}</${Def}>
          <${Two} a=${[tex`\sigma^2`, t('"sigma squared": a <b>population</b>. "All" the items. Divide by <b>N</b>.', 'لـ <b>المجتمع</b>. لو قال all يعني الكل. اقسم على <b>N</b>.')]} b=${[tex`s^2`, t('a <b>sample</b>: some of the items. Divide by <b>n − 1</b>.', 'لـ <b>العينة</b>، يعني جزء من الكل. اقسم على <b><bdi dir="ltr">n − 1</bdi></b>.')]} />
          <${P} small=${true}>${X('<b>Standard deviation</b>: the <b>positive square root of the variance</b>: ' + tex`\sigma=\sqrt{\sigma^2}` + ', ' + tex`s=\sqrt{s^2}` + '. It is the most-used measure of dispersion.', 'الـ <b>standard deviation</b>: <b>الجذر الموجب للـ variance</b>: ' + tex`\sigma=\sqrt{\sigma^2}` + ' و ' + tex`s=\sqrt{s^2}` + '. وهو أكتر مقياس تشتت مستخدم.')}</${P}>
          <${Hand}>${t('In the exams we have, the data are a sample.', 'في الامتحانات اللي معانا البيانات دايمًا sample.')}</${Hand}>`),

        page(html`
          <${H2}>${t('What does s tell me?', 'الـ s بيقولي إيه؟')}</${H2}>
          <${P} small=${true}>${X('How closely the values are <b>clustered around the mean</b>. A <b>lower</b> value: they are spread over a relatively smaller range around the mean. A <b>larger</b> value: a relatively larger range.', 'القيم <b>متلمّة حوالين المتوسط</b> قد إيه. رقم <b>صغير</b>: القيم في مدى أصغر حوالين المتوسط. رقم <b>كبير</b>: في مدى أكبر.')}</${P}>
          <${P} small=${true}>${X('The mean and s are in the <b>units of the data</b> (pounds). The variance is in <b>squared</b> units ‡.', 'الـ mean والـ s <b>بنفس وحدة البيانات</b> (جنيه). والـ variance بوحدة <b>مربعة</b> ‡.')}</${P}>
          ${exam(mq('q-root', /^Standard deviation is the square root/))}`),

        page(html`
          ${exam(mq('q-pos', /^The value of the variance and standard deviation are always/))}
          <${Box} kind="watch">${S('Never negative, but they can be <b>zero</b>: in 9, 9, 9, 9 there is no variation. The word "always" makes the statement False.', 'عمرهم ما يبقوا سالب، بس ممكن يبقوا <b>صفر</b>: في ' + b('9, 9, 9, 9') + ' مفيش أي اختلاف. كلمة always هي اللي خلت الجملة غلط.')}</${Box}>`),

        page(html`<${Fig} name="st-spread6" head=${t('Pull the values apart', 'ابعد القيم عن بعض')} />`),

        page(html`<${Fig} name="st-var-table" head=${t('The midterm scores, row by row', 'درجات الميدترم، صف صف')} />`),

        page(html`
          <${H2}>${t('Write it like this in the exam', 'اكتبها كده في الامتحان')}</${H2}>
          <${TB} num=${true} tot=${true} cols="1fr 1.1fr 1.2fr" rows=${[['x', 'x − 84', 'square'], ...MID.map(x => [x, fx(x - 84), (x - 84) ** 2]), ['336', 0, ss(MID)]]} />
          <${Ex} k=${true} title=${t('Lecture example, a sample of four students', 'مثال المحاضرة، عينة من أربع طلاب')} lines=${[tex`\bar{x}=\frac{336}{4}=84`, tex`s^2=\frac{478}{4-1}=159.33`, tex`s=\sqrt{159.33}=12.62`]} />
          <${P} small=${true}>${X('On the calculator, sx (or ' + tex`\sigma_{n-1}` + ') gives s; ' + tex`\sigma x` + ' (or ' + tex`\sigma_n` + ') gives ' + tex`\sigma` + ' ‡.', 'على الآلة: الزرار sx أو ' + tex`\sigma_{n-1}` + ' بيدي s، والزرار ' + tex`\sigma x` + ' أو ' + tex`\sigma_n` + ' بيدي ' + tex`\sigma` + ' ‡.')}</${P}>`),

        page(html`
          <${Box} kind="exam"><p className="hf-p small" dir="ltr">Suppose the midterm scores of a sample of four students are <b>82, 95, 67, and 92</b>.</p><${Gap} h=${8} />
          ${rq('rq-f23', /^[\s\S]*?92(, then|\.)\s*/, /82, 95, 67, and 92, then the mean/, /82, 95, 67, and 92\. The median/, /82, 95, 67, and 92\. The standard deviation/)}</${Box}>`),
        page(html`
          <${Box} kind="exam"><p className="hf-p small" dir="ltr">The sample: <b>18, 25, 42, 44, 47, 49, 22 and 49</b></p><${Gap} h=${8} />
          ${rq('rq-f24', /( for the following sample| *For the sample) 18, 25, 42, 44, 47, 49, 22 and 49,?/, /^The mean for the following sample 18, 25/, /22 and 49, the median/, /22 and 49, the mode/, /22 and 49, the standard deviation/)}</${Box}>`),
        page(html`<${Box} kind="exam">${rq('rq-sd', null, /^The standard deviation for the following sample 6, 8, 1, 5, 10/, /^The standard deviation for the following sample 9, 6, 3, 7, 5/)}</${Box}>`),

        page(html`
          <${H2}>${t('Sample or population? Look at the words', 'عينة ولا مجتمع؟ بص على الكلام')}</${H2}>
          <${Ex} title=${t('Book: a <b>sample</b> of 5 companies', 'الكتاب: <b>عينة</b> من 5 شركات')} lines=${[b(COMP.join(', ')), tex`\bar{x}=132.4,\quad \sum(x-\bar{x})^2=26951.2`, tex`s^2=\frac{26951.2}{4}=6737.8`, tex`s=82.084`]} />
          <${Ex} title=${t('Book: <b>all</b> 6 employees', 'الكتاب: <b>كل</b> الـ 6 موظفين')} lines=${[b(EMP.map(x => x.toFixed(2)).join(', ')), tex`\mu=74.883,\quad \sum(x-\mu)^2=2333.43`, tex`\sigma^2=\frac{2333.43}{6}=388.90,\quad \sigma=19.72`]} />
          <${P} small=${true}>${X('The book has 2334.789 and 389.131: it wrote the first deviation as 13.667 instead of 13.617 ‡.', 'الكتاب كاتب 2334.789 و 389.131، لأنه كتب أول انحراف 13.667 والصح 13.617 ‡.')}</${P}>`),

        page(html`
          <${Box} kind="pencil">${S('Section board: 1, 2, 4, 7, 9, 12 is a sample.', 'سبورة السكشن: ' + b('1, 2, 4, 7, 9, 12') + ' عينة.')}</${Box}>
          <${Nums} id="n-bd" cols=${2} items=${[['range', 11], ['mean', 5.83, .01], ['s²', 18.17, .02], ['s', 4.26, .01]]} />
          <${Reveal} id="r-bd" label=${t('Show the steps', 'ورّيني الخطوات')}><${Ex} k=${true} title=${t('Steps', 'الخطوات')} lines=${[tex`\bar{x}=\frac{35}{6}=5.83`, tex`\sum(x-\bar{x})^2=90.83`, tex`s^2=\frac{90.83}{5}=18.17,\quad s=4.26`]} /></${Reveal}>
          <${Dumb} qa=${A ? [['قسمت على 6 وطلع 15.14. أنا كده غلط؟', 'آه، لأنها عينة. الـ 6 تنفع لو دي كل البيانات.']] : [['I divided by 6 and got 15.14. Wrong?', 'Yes, because it is a sample. Dividing by 6 is for a whole population.']]} />`),

        page(html`
          <${H1}>${t('Variance of a table', 'الـ variance من جدول')}</${H1}>
          <${P} small=${true}>${X('x is the midpoint of a class, and every square is multiplied by its frequency:', 'الـ x مركز الفئة، وكل مربع بنضربه في تكراره:')}</${P}>
          <${Def}>${X(texd`\sigma^2=\frac{\sum f(x-\mu)^2}{N}` + texd`s^2=\frac{\sum f(x-\bar{x})^2}{n-1}`, texd`\sigma^2=\frac{\sum f(x-\mu)^2}{N}` + texd`s^2=\frac{\sum f(x-\bar{x})^2}{n-1}`)}</${Def}>
          <${H3}>${t('Short-cut formulas', 'القوانين المختصرة')}</${H3}>
          <${Def}>${X(texd`\sigma^2=\frac{\sum x^2f-\frac{(\sum xf)^2}{N}}{N}` + texd`s^2=\frac{\sum x^2f-\frac{(\sum xf)^2}{n}}{n-1}`, texd`\sigma^2=\frac{\sum x^2f-\frac{(\sum xf)^2}{N}}{N}` + texd`s^2=\frac{\sum x^2f-\frac{(\sum xf)^2}{n}}{n-1}`)}</${Def}>
          <${Hand}>${t('x²f: square x only, then multiply by f.', 'في x²f: ربّع الـ x بس، وبعدين اضرب في f.')}</${Hand}>`, t('Variance of a table', 'الـ variance من جدول')),

        page(html`
          <${P} small=${true}>${X('Book example: daily commuting times of <b>all</b> 25 employees. It is a population.', 'مثال الكتاب: وقت المواصلات اليومي <b>لكل</b> الـ 25 موظف. يبقى مجتمع.')}</${P}>
          <${TB} num=${true} tot=${true} cols="1.2fr .7fr .8fr 1fr 1.2fr" rows=${[['Time', 'f', 'x', 'xf', 'x²f'], ...cls(TIME).map(r => r.slice(0, 5)), ['Σ', sum(TIME.f), '', sum(cls(TIME).map(r => r[3])), sum(cls(TIME).map(r => r[4]))]]} />
          <${Ex} k=${true} title=${t('Short-cut', 'القانون المختصر')} lines=${[tex`\sigma^2=\frac{14825-\frac{535^2}{25}}{25}`, tex`=\frac{3376}{25}=135.04`, tex`\sigma=\sqrt{135.04}=11.62`]} />
          <${P} small=${true}>${X('The answer is in minutes; the variance is in minutes squared.', 'الـ standard deviation بالدقايق، والـ variance بالدقايق المربعة.')}</${P}>`),

        page(html`
          <${H1}>${t('Cut the line into four', 'قسّم الطابور أربعة')}</${H1}>
          <${P} small=${true}>${X('A <b>measure of position</b> determines the position of a single value in relation to the other values. (Percentiles and the percentile rank are others; the median is the 50th percentile.)', 'الـ <b>measure of position</b> بيقول مكان القيمة بين باقي القيم. (منهم الـ percentiles والـ percentile rank، والـ median هو الـ 50th percentile.)')}</${P}>
          <${Def}>${X('<b>Quartiles</b>: the summary measures that divide a <b>ranked</b> data set into <b>four equal parts</b>.', 'الـ <b>quartiles</b>: مقاييس بتقسم البيانات <b>المترتبة</b> لـ <b>أربع أجزاء متساوية</b>.')}</${Def}>
          <${Svg} h=${62} label="Four parts of 25 percent, separated by Q1, Q2 and Q3">${[0, 1, 2, 3].map(j => html`<g key=${j}><rect className="b" x=${10 + j * 75} y="6" width="75" height="28" opacity=${j % 2 ? 1 : .6} /><text x=${47 + j * 75} y="25" textAnchor="middle">25%</text>${j > 0 && html`<text className="k" x=${10 + j * 75} y="54" textAnchor="middle">${'Q' + j}</text>`}</g>`)}</${Svg}>
          <${P} small=${true}>${X('About 25% of the values are less than ' + tex`Q_1` + ' and 75% greater. ' + tex`Q_2` + ' is the <b>median</b>. About 75% are less than ' + tex`Q_3` + ' and 25% greater.', 'حوالي 25% من القيم أقل من ' + tex`Q_1` + ' و 75% أكبر. والـ ' + tex`Q_2` + ' هو <b>الـ median</b>. وحوالي 75% أقل من ' + tex`Q_3` + ' و 25% أكبر.')}</${P}>`, t('Quartiles', 'الـ quartiles')),

        page(html`
          <${H2}>${t('Find the place, then the value', 'هات المكان وبعده القيمة')}</${H2}>
          <${Def}>${X(texd`Q_1:\ (n+1)\times\frac14` + texd`Q_3:\ (n+1)\times\frac34`, texd`Q_1:\ (n+1)\times\frac14` + texd`Q_3:\ (n+1)\times\frac34`)}</${Def}>
          <${P} small=${true}>${X('If the position falls <b>between two values</b>, the course takes their <b>average</b>.', 'لو المكان وقع <b>بين قيمتين</b>، المحاضرة بتاخد <b>متوسطهم</b>.')}</${P}>
          <${Def}>${X('<b>Interquartile range</b>' + texd`IQR=Q_3-Q_1`, 'الـ <b>interquartile range</b>' + texd`IQR=Q_3-Q_1`)}</${Def}>
          <${P} small=${true}>${X('It is the spread of the <b>middle 50%</b> of the data, so outliers do not affect it ‡.', 'يعني مدى الـ <b>50% اللي في النص</b>، عشان كده الـ outliers مش بتأثر عليه ‡.')}</${P}>
          <${Box} kind="watch">${S('Rank the data <b>first</b>. And 2.5 is a place, not ' + tex`Q_1` + '.', '<b>رتب الأول</b>. والرقم 2.5 مكان، مش هو الـ ' + tex`Q_1` + '.')}</${Box}>`),

        page(html`<${Fig} name="st-quartiles" head=${t('Nine ages, and the book\'s 11 values', 'تسع أعمار، و 11 رقم من الكتاب')} />`),

        page(html`
          <${Ex} k=${true} title=${t('Lecture: the nine ages, ranked', 'المحاضرة: التسع أعمار بعد الترتيب')} lines=${[b(up(AGES).join(', ')), tex`Q_1:\ 10\times\frac14=2.5\ \Rightarrow\ \frac{28+33}{2}=30.5`, tex`Q_3:\ 10\times\frac34=7.5\ \Rightarrow\ \frac{47+51}{2}=49`, tex`IQR=49-30.5=18.5`]} />
          <${P} small=${true}>${X('The slide writes the position of ' + tex`Q_1` + ' as 2.25; 10 ÷ 4 is <b>2.5</b>. Its answer 30.5 is right ‡. ' + tex`Q_2` + ' is the 5th value, 37. The age 28 falls in the <b>lowest 25%</b>.', 'السلايد كاتب مكان ' + tex`Q_1` + ' رقم 2.25 والصح <b>2.5</b>، بس الناتج 30.5 سليم ‡. والـ ' + tex`Q_2` + ' القيمة الخامسة 37. والسن 28 واقع في <b>أقل 25%</b>.')}</${P}>
          <${Box} kind="pencil">${S('Your turn, the book\'s marks: 5, 8, 7, 4, 10, 6, 9.', 'دورك، درجات من الكتاب: ' + b('5, 8, 7, 4, 10, 6, 9') + '.')}</${Box}>
          <${Nums} id="n-q7" cols=${2} items=${[['Q1', 5], ['Q3', 9], ['IQR', 4], ['range', 6]]} />`),

        page(html`
          <${H1}>${t('Pounds against tons', 'جنيه قصاد طن')}</${H1}>
          <${P} small=${true}>${X('s is in the original units. So it is difficult to compare two data sets in <b>different units</b>, or with very different magnitudes (a stock of $300 and a stock of $0.25).', 'الـ s بوحدة البيانات. فصعب تقارن مجموعتين <b>بوحدات مختلفة</b>، أو أرقامهم بعيدة جدًا عن بعض (سهم بـ 300 دولار وسهم بـ 0.25 دولار).')}</${P}>
          <${Def}>${X('<b>Coefficient of variation</b>: no units.' + texd`C.V=\frac{s}{\bar{x}}\times100`, 'الـ <b>coefficient of variation</b>: من غير وحدات.' + texd`C.V=\frac{s}{\bar{x}}\times100`)}</${Def}>
          <${TB} num=${true} cols="1.5fr .7fr .8fr .9fr" rows=${[['Data (book)', 'mean', 's', 'C.V'], ...[[1, 2, 3, 4, 5], [0, 0, 0, 5, 10]].map(d => [d.join(' '), mean(d), sd(d).toFixed(2), (sd(d) / mean(d) * 100).toFixed(1).replace('.1', '') + '%'])]} />
          <${P} small=${true}>${X('Same mean, but the second set has the larger C.V: it is <b>relatively more spread</b>.', 'نفس المتوسط، بس التانية الـ C.V بتاعها أكبر، يبقى <b>متبعترة أكتر</b> بالنسبة لمتوسطها.')}</${P}>`, t('Coefficient of variation', 'معامل الاختلاف')),

        page(html`
          <${H1}>${t('Which way does it lean?', 'مايل على فين؟')}</${H1}>
          <${Def}>${X('<b>Skewness</b> is a measure of the <b>asymmetry</b> of the probability distribution of a real-valued random variable about its mean.', 'الـ <b>skewness</b> بيقيس <b>عدم التماثل</b> في التوزيع حوالين المتوسط.')}</${Def}>
          <${Shapes} />
          <${TB} cols="1.1fr 1fr 1fr" rows=${[['mean, median', t('skewness', 'الالتواء'), t('long tail', 'الديل الطويل')], [b('mean &gt; median'), t('positive', 'موجب'), t('<b>right</b>', '<b>يمين</b>')], [b('mean = median'), t('zero', 'صفر'), t('symmetry', 'متماثل')], [b('mean &lt; median'), t('negative', 'سالب'), t('<b>left</b>', '<b>شمال</b>')]]} />
          <${Hand}>${t('Name it after the tail, not after the peak.', 'سمّيه باسم الديل، مش باسم القمة.')}</${Hand}>`, t('Skewness', 'الـ skewness')),

        page(html`<${Fig} name="st-skew" head=${t('Bend it and watch the three', 'اتني المنحنى وراقب التلاتة')} />`),

        page(html`
          <${TB} cols="auto 1fr" head=${false} rows=${[[t('symmetric', 'متماثل'), b('mean = median = mode')], [t('skewed right', 'ملتوي يمين'), b('mode &lt; median &lt; mean')], [t('skewed left', 'ملتوي شمال'), b('mean &lt; median &lt; mode')]]} />
          <${P} small=${true}>${X('The <b>mode is always at the peak</b>, the median is between, and the outliers pull the mean toward the <b>long tail</b>.', 'الـ <b>mode دايمًا عند القمة</b>، والـ median في النص، والـ outliers بتشد الـ mean ناحية <b>الديل</b>.')}</${P}>
          ${exam(mq('q-pos2', /^A positive skewness indicates/))}`),

        page(html`
          <${H2}>${t('Put a number on it: Pearson', 'حطلها رقم: Pearson')}</${H2}>
          <${Def}>${X('<b>First</b> coefficient, with the <b>mode</b>' + texd`SK=\frac{\text{mean}-\text{mode}}{\sigma}`, 'المعامل <b>الأول</b> بالـ <b>mode</b>' + texd`SK=\frac{\text{mean}-\text{mode}}{\sigma}`)}</${Def}>
          <${Def}>${X('<b>Second</b> coefficient, with the <b>median</b>' + texd`SK=\frac{3(\text{mean}-\text{median})}{\sigma}`, 'المعامل <b>التاني</b> بالـ <b>median</b>' + texd`SK=\frac{3(\text{mean}-\text{median})}{\sigma}`)}</${Def}>
          <${P} small=${true}>${X('For a sample, use <b>s</b> in place of σ.', 'لو عينة، حط <b>s</b> مكان الـ σ.')}</${P}>
          <${Ex} k=${true} title=${t('The midterm scores: mean 84, median 87', 'درجات الميدترم: المتوسط 84 والوسيط 87')} lines=${[tex`SK=\frac{3(84-87)}{12.62}=\frac{-9}{12.62}=-0.713`, t('Negative: skewed to the <b>left</b>.', 'سالب، يبقى ملتوي <b>شمال</b>.')]} />`),

        page(exam(mq('q-pe', /second Pearson/))),

        page(html`
          <${H2}>${t('The book: skewness of a table', 'الكتاب: الالتواء من جدول')}</${H2}>
          <${TB} num=${true} tot=${true} cols="1.15fr .65fr .6fr .9fr 1.25fr .75fr" rows=${[['Class', 'f', 'x', 'xf', 'x²f', 'C.f'], ...cls(SKT), ['Σ', sum(SKT.f), '', sum(cls(SKT).map(r => r[3])), sum(cls(SKT).map(r => r[4])), '']]} />
          <${Ex} title=${t('Three averages', 'التلات مقاييس')} lines=${['mean ' + tex`=\frac{4910}{128}=38.36`, 'mode ' + tex`=30+\frac{26}{36+26}\times10=34.19`, 'median ' + tex`=30+\frac{64-36}{43}\times10=36.51`].map(b)} />
          <${P} small=${true}>${X('mode &lt; median &lt; mean. Can you already guess the sign?', 'الترتيب ' + b('mode &lt; median &lt; mean') + '. تقدر تتوقع الإشارة؟')}</${P}>`),

        page(html`
          <${Ex} title=${t('Then σ', 'وبعدها σ')} lines=${[tex`\sigma=\sqrt{\frac{205800}{128}-\left(\frac{4910}{128}\right)^2}`, tex`=\sqrt{136.37}=11.68`]} />
          <${Ex} k=${true} title=${t('And both coefficients', 'والمعاملين')} lines=${[tex`SK=\frac{38.36-34.19}{11.68}=+0.357`, tex`SK=\frac{3(38.36-36.51)}{11.68}=+0.475`]} />
          <${P} small=${true}>${X('The two <b>differ in value</b>, but both are <b>positive</b>: skewed to the right.', 'الاتنين <b>قيمتهم مختلفة</b>، بس الاتنين <b>موجب</b>: ملتوي يمين.')}</${P}>
          <${Dumb} qa=${A ? [['أكتب أنهي واحد في الامتحان؟', 'اللي السؤال طلبه. كلمة first يعني بالـ mode، و second يعني بالـ median ومضروب في 3.']] : [['Which one do I write in the exam?', 'The one the question names. "First" uses the mode; "second" uses the median and the 3.']]} />`),

        page(html`
          <${H2}>${t('A third way: with quartiles (book)', 'طريقة تالتة: بالـ quartiles (الكتاب)')}</${H2}>
          <${Def}>${X('<b>Quartile coefficient of skewness</b>' + texd`SK=\frac{Q_1+Q_3-2Q_2}{Q_3-Q_1}`, 'الـ <b>quartile coefficient of skewness</b>' + texd`SK=\frac{Q_1+Q_3-2Q_2}{Q_3-Q_1}`)}</${Def}>
          <${P} small=${true}>${X('In a table the positions are ' + tex`\frac{\sum f}{4},\ \frac{2\sum f}{4},\ \frac{3\sum f}{4}` + ', then the median formula.', 'في الجدول الأماكن هي ' + tex`\frac{\sum f}{4},\ \frac{2\sum f}{4},\ \frac{3\sum f}{4}` + ' وبعدها قانون الـ median.')}</${P}>
          <${TB} num=${true} cols="repeat(5, 1fr)" rows=${[['10-', '20-', '30-', '40-', '50-60'], [8, 12, 16, 14, 10]]} />
          <${Ex} k=${true} title=${t('Answer', 'الإجابة')} lines=${[tex`Q_1=25.8,\quad Q_2=36.25,\quad Q_3=46.4`, tex`SK=\frac{-0.3}{20.6}=-0.015`, t('Almost symmetric. (Without rounding the quartiles: −0.012 ‡.)', 'شبه متماثل. (من غير تقريب الـ quartiles: ' + b('−0.012') + ' ‡.)')]} />`),

        page(html`
          <${H2}>${t('The big book exercise', 'تمرين الكتاب الكبير')}</${H2}>
          <${Box} kind="pencil">${S('8, 2, 4, 3, 12, 7, 5, 9, 11, 10, 6 (a sample). Find everything.', 'العينة ' + b('8, 2, 4, 3, 12, 7, 5, 9, 11, 10, 6') + '. هات كل حاجة.')}</${Box}>
          <${Nums} id="n-big" cols=${2} items=${[['range', 10], ['mean', 7], ['Q1', 4], ['Q3', 10], ['IQR', 6], ['s', 3.32, .01], ['C.V %', 47.4, .1], ['SK', 0]]} />
          <${P} small=${true}>${X('It also asks for the <b>mean deviation</b>, the average distance from the mean ‡: ' + tex`\frac{\sum|x-\bar{x}|}{n}=\frac{30}{11}=2.73` + '.', 'وطالب كمان <b>mean deviation</b>، يعني متوسط البُعد عن المتوسط ‡: ' + tex`\frac{\sum|x-\bar{x}|}{n}=\frac{30}{11}=2.73` + '.')}</${P}>
          <${Hand}>${t('The median is 7 and the mean is 7, so SK = 0.', 'الـ median هو 7 والـ mean هو 7، يبقى الالتواء صفر.')}</${Hand}>`),

        page(html`
          <${Box} kind="pencil">${S('Match the measure with its idea.', 'وصّل المقياس بفكرته.')}</${Box}>
          <${Match} id="m-ms" left=${['range', 'variance', 's', 'IQR', 'C.V', 'SK']} right=${[t('compares data in different units', 'بيقارن بيانات بوحدات مختلفة'), t('largest minus smallest', 'الأكبر ناقص الأصغر'), t('which side has the long tail', 'الديل الطويل ناحية فين'), t('squared deviations, divided by n − 1', 'مربعات الانحرافات على <bdi dir="ltr">n − 1</bdi>'), t('the spread of the middle 50%', 'مدى الـ 50% اللي في النص'), t('root of the variance', 'جذر الـ variance')]} answer=${[1, 3, 5, 4, 0, 2]} />`),

        page(html`
          <${Bullets} items=${A ? ['الـ mean: المجموع على العدد. بيتأثر بالـ outliers.', 'الـ median: رتب، والمكان ' + b('(n + 1) / 2') + '. مش بيتأثر.', 'الـ mode: الأكتر تكرارًا. واحد أو أكتر أو مفيش.', 'في الجدول: استخدم المراكز، واقسم على مجموع التكرارات.', 'الـ range: الأكبر ناقص الأصغر.', 'العينة اقسم على ' + b('n − 1') + '، والمجتمع على N.', 'الـ s هو جذر الـ variance، وعمره ما يبقى سالب.', 'مكان الـ Q1 هو ' + b('(n + 1) / 4') + '، والـ IQR هو ' + b('Q3 − Q1') + '.', 'الـ C.V من غير وحدات.', 'المتوسط أكبر من الوسيط: موجب، والديل يمين.'] : ['<b>Mean</b>: sum ÷ number. Pulled by outliers.', '<b>Median</b>: arrange; position (n + 1) / 2. Not pulled.', '<b>Mode</b>: most frequent. One, more, or none.', 'Table: use midpoints, divide by Σf.', '<b>Range</b> = largest − smallest.', 'Sample: divide by <b>n − 1</b>. Population: by <b>N</b>.', '<b>s</b> = root of the variance; never negative.', 'Q1 at (n + 1) / 4, Q3 at 3(n + 1) / 4. IQR = Q3 − Q1.', '<b>C.V</b> = s ÷ mean × 100, no units.', 'mean &gt; median: positive, tail on the right.']} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('You found the middle.', 'لقيت النص.')}</${H1}>
            <${P}>${t('And you know how far the others are from it. Now the quiz: it is full of real exam questions.', 'وعرفت الباقيين بعيد عنه قد إيه. دلوقتي الكويز: مليان أسئلة امتحانات حقيقية.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [6], t: Date.now() } }}>${t('Take the Lecture 6 quiz', 'حل كويز المحاضرة 6')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 6, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 6, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
