// Head First chapter for Statistics Lecture 10 (built on hf.js), English + Egyptian Arabic, same pages in both.
// One-way ANOVA: H0 and H1, between and within, the F distribution, assumptions, notation, the sums of squares, the ANOVA table, the three machines, different sample sizes,
// partial tables of the revision sheet, Sheet 2 and the exams. Every fact, example and number comes from the lecture's notes; analogies and drills marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.stat = H.chapters.stat || {};
  const { html, T } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-stat10')) {
    const s = document.createElement('style'); s.id = 'hf-css-stat10';
    s.textContent = `
.hfb .hfp math.tml-display{ margin:.28em 0; overflow:hidden; } .hfb .hfp .mw-d{ margin:.2em 0; line-height:1.9; }
.hfb .hfp math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.22em; }
.hfb .hf-stat10-ex{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 10px 6px; background:var(--paper); }
.hfb .hf-stat10-ex.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 26%, transparent); }
.hfb .hf-stat10-ex > b.t{ display:block; font:800 13.5px/1.25 var(--body); color:var(--hf-k); margin-bottom:2px; }
.hfb .hf-stat10-ex > p{ margin:0; font-size:14px; line-height:1.4; color:var(--ink); } .hf-ar .hf-stat10-ex > p, .hf-ar .hf-stat10-ex > b.t{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-stat10-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-stat10-tb > span{ padding:4px 7px; font-size:13.8px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; display:flex; align-items:center; }
.hfb .hf-stat10-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); border-top:0; }
.hfb .hf-stat10-tb > span.k{ background:var(--hf-grey); font-weight:600; }
.hfb .hf-stat10-tb.num > span{ justify-content:center; text-align:center; padding:4px 2px; }
.hf-ar .hf-stat10-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-stat10-ol{ display:grid; gap:4px; margin:0; padding:0; list-style:none; counter-reset:s10; }
.hfb .hf-stat10-ol li{ position:relative; padding-left:26px; font-size:14px; line-height:1.38; color:var(--ink); counter-increment:s10; min-width:0; }
.hfb .hf-stat10-ol li::before{ content:counter(s10); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-stat10-ol li{ padding-left:0; padding-right:26px; line-height:1.58; font-family:"IBM Plex Sans Arabic", var(--body); } .hf-ar .hf-stat10-ol li::before{ left:auto; right:0; top:2px; }
.hfb .hf-stat10-rp{ display:grid; gap:5px; direction:ltr; }
.hfb .hf-stat10-rp .st{ margin:0 0 2px; font:500 13.5px/1.36 var(--body); color:var(--ink); background:var(--hf-grey); border-left:3px solid var(--hf-line); padding:5px 8px; } .hfb .hf-stat10-rp .st small, .hfb .hf-stat10-rp .q small{ font:600 12.5px/1 var(--body); color:var(--graphite); }
.hfb .hf-stat10-rp .q{ margin:0; font:600 13.8px/1.35 var(--body); color:var(--ink); }
.hfb .hf-stat10-rp .os{ display:grid; gap:4px; margin-top:3px; }
.hfb .hf-stat10-rp .tf{ display:grid; grid-template-columns:minmax(0,1fr) 112px; gap:8px; align-items:center; } .hfb .hf-stat10-rp .tf .os{ margin:0; }
.hfb .hf-stat10-rp .os button{ font:600 13.5px/1.2 var(--body); min-height:32px; padding:3px 4px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:center; min-width:0; }
.hfb .hf-stat10-rp .os button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); } .hfb .hf-stat10-rp .os button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 11%, var(--paper)); }
.hfb .hf-stat10-rp .w{ margin:0; min-height:56px; border-left:3px solid var(--hf-k); padding-left:9px; font-size:13.5px; line-height:1.36; color:var(--ink); }
.hf-ar .hf-stat10-rp .w[dir=rtl]{ border-left:0; padding-left:0; border-right:3px solid var(--hf-k); padding-right:9px; font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-stat10-rp pre{ margin:3px 0 0; font:600 12.6px/1.4 var(--mono); white-space:pre; overflow:hidden; }
.hfb .hf-stat10-svg{ display:block; width:100%; height:auto; direction:ltr; } .hfb .hf-stat10-svg text{ fill:var(--ink); font:600 14.5px var(--body); direction:ltr; unicode-bidi:isolate; } .hfb .hf-stat10-svg text.r{ fill:var(--hf-red); font-weight:800; } .hfb .hf-stat10-svg text.g{ fill:var(--graphite); }
.hfb .hf-stat10-svg .in{ fill:color-mix(in srgb, var(--hf-k) 15%, var(--paper)); } .hfb .hf-stat10-svg .rj{ fill:color-mix(in srgb, var(--hf-red) 55%, var(--paper)); } .hfb .hf-stat10-svg .cv{ fill:none; stroke:var(--hf-k); stroke-width:2.6; } .hfb .hf-stat10-svg .ax{ fill:none; stroke:var(--graphite); stroke-width:1.4; } .hfb .hf-stat10-svg .ct{ fill:none; stroke:var(--hf-red); stroke-width:2; }
.hfb .hf-stat10-game{ border:2px solid var(--hf-line); border-radius:8px; padding:9px 10px; display:grid; gap:7px; background:var(--paper); }
.hfb .hf-stat10-dots{ display:flex; gap:5px; direction:ltr; } .hfb .hf-stat10-dots button{ flex:1 1 0; min-width:0; min-height:30px; padding:0; font:700 13px/1 var(--body); border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; } .hfb .hf-stat10-dots button.ok{ border-color:var(--ok); color:var(--ok); } .hfb .hf-stat10-dots button.no{ border-color:var(--hf-red); color:var(--hf-red); } .hfb .hf-stat10-dots button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-stat10-big{ margin:0; text-align:center; font:700 16px/1.45 var(--body); color:var(--ink); direction:ltr; }
.hfb .hf-stat10-fb{ margin:0; min-height:42px; font-size:14px; line-height:1.4; color:var(--ink); } .hf-ar .hf-stat10-fb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; font-size:13.5px; }
`;
    document.head.appendChild(s);
  }

  const strip = s => String(s).replace(/<[^>]+>/g, '');
  const noref = s => String(s).replace(/\s*\(L\d[^()]*\)\s*/g, ' ').trim();
  const Ex = ({ t, k, children }) => html`<div className=${'hf-stat10-ex hf-in' + (k ? ' k' : '')}>${t && html`<b className="t">${T(t)}</b>`}${[].concat(children).filter(Boolean).map((x, i) => html`<p key=${i}>${typeof x === 'string' ? T(x) : x}</p>`)}</div>`;
  const TB = ({ cols, rows, head = true, num }) => html`<div className=${'hf-stat10-tb hf-in' + (num ? ' num' : '')} dir=${num ? 'ltr' : null} style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(String(c))}</span>`))}</div>`;
  const OL = ({ items }) => html`<ol className="hf-stat10-ol hf-in">${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;

  // the doctors' questions, several on a page: a story is printed once, every question is answered on its own, and the reason of the last tap is shown below
  const shortSrc = s => strip(s).replace(/^Exam /, '').replace(' BS', ' · BS');
  function Rapid({ id, qs, cols = 3, story }) {
    const ar = useAr(), [p, setP] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null);
    const why = last == null ? null : ar && qs[last][1] ? qs[last][1][p[last]] : qs[last][0].o[p[last]][1];
    return html`<div className="hf-stat10-rp hf-in">${story && html`<p className="st">${T(story)} <small>${shortSrc(qs[0][0].src)}</small></p>`}
      ${qs.map(([q], i) => html`<div key=${i} className=${q.o.length === 2 ? 'tf' : ''}><p className="q">${T((i + 1) + '. ' + q.q)} ${!story && q.src && html`<small>${shortSrc(q.src)}</small>`}</p>
        <div className="os" style=${{ gridTemplateColumns: `repeat(${q.o.length === 2 ? 2 : [].concat(cols)[i] || [].concat(cols)[0]}, minmax(0,1fr))` }}>${q.o.map((o, j) => html`<button key=${j} className=${p[i] == null ? '' : j === q.a ? 'ok' : j === p[i] ? 'no' : ''} aria-pressed=${String(p[i] === j)} onClick=${() => { if (p[i] == null) setP(Object.assign({}, p, { [i]: j })); setLast(i); }}>${T(o[0])}</button>`)}</div></div>`)}
      <p className="w" dir=${ar ? 'rtl' : 'ltr'}>${why ? T((ar ? 'سؤال ' : 'Question ') + (last + 1) + ': ' + noref(why)) : ar ? 'اختار إجابة، والسبب هيظهر هنا.' : 'Pick an answer and the reason appears here.'}</p></div>`;
  }

  if (!document.getElementById('hf-css-stat10x')) { const s = document.createElement('style'); s.id = 'hf-css-stat10x'; s.textContent = `
.hfb .hf-stat10-an{ display:grid; grid-template-columns:62px 1fr 1fr 1.25fr 1.1fr; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; direction:ltr; } .hfb .hf-stat10-an > *{ border:0; border-top:1px solid var(--hf-grey2); border-left:1px solid var(--hf-grey2); min-height:38px; padding:2px; display:grid; place-items:center; text-align:center; font:600 13px/1.2 var(--body); color:var(--ink); background:var(--paper); min-width:0; border-radius:0; } .hfb .hf-stat10-an > .h{ background:var(--hf-line); color:var(--paper); min-height:26px; } .hfb .hf-stat10-an > .x{ background:var(--hf-grey); }
.hfb .hf-stat10-an > button{ cursor:pointer; } .hfb .hf-stat10-an > button.ok{ background:color-mix(in srgb, var(--ok) 14%, var(--paper)); } .hfb .hf-stat10-an > button.no{ background:color-mix(in srgb, var(--hf-red) 13%, var(--paper)); }
.hfb .hf-stat10-bk{ display:flex; flex-wrap:wrap; gap:5px; direction:ltr; } .hfb .hf-stat10-bk button{ font:600 13.5px/1.1 var(--body); min-height:32px; padding:4px 9px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; } .hfb .hf-stat10-bk button[aria-pressed="true"]{ border-color:var(--hf-hand); box-shadow:0 0 0 2px var(--hf-hand); } .hfb .hf-stat10-bk button:disabled{ opacity:.3; cursor:default; }
`; document.head.appendChild(s); }

  // rows of values with their means: the data of the drawing decides the picture
  function Dots({ groups, lo, hi, h = 96, label }) {
    const X = v => 14 + (v - lo) / (hi - lo) * 292, all = groups.flat(), gm = all.reduce((a, b) => a + b, 0) / all.length, st = (h - 8) / groups.length, C = ['var(--hf-k)', 'var(--ok)', 'var(--ink)'];
    return html`<svg className="hf-stat10-svg hf-in" viewBox=${'0 0 320 ' + h} role="img" aria-label=${label}><path d=${`M${X(gm)} 2V${h - 2}`} stroke="var(--graphite)" strokeWidth="1.4" strokeDasharray="4 4" />${groups.map((g, i) => { const m = g.reduce((a, b) => a + b, 0) / g.length, y = 4 + st * (i + .5); return html`<g key=${i}><path d=${`M${X(gm)} ${y}H${X(m)}`} stroke="var(--hf-red)" strokeWidth="3" />${g.map((v, j) => html`<circle key=${j} cx=${X(v)} cy=${y} r="5.5" fill=${C[i % 3]} fillOpacity=".5" />`)}<path d=${`M${X(m)} ${y - st * .36}V${y + st * .36}`} stroke=${C[i % 3]} strokeWidth="4" /></g>`; })}</svg>`;
  }
  // the shape of the F curve with 4 and 20 degrees of freedom (only the shape matters here), its right tail in red
  function FShape({ c, F, h = 100 }) {
    const f = x => x * Math.pow(1 + .2 * x, -12), top = Math.max(...Array.from({ length: 60 }, (_, i) => f(i * .05))), S = c ? 2.9 / c : 1, X = v => 16 + v / 5.4 * 294, B = h - 20, Y = v => B - (B - 20) * f(v) / top, ln = (a, b) => Array.from({ length: 61 }, (_, i) => { const v = a + (b - a) * i / 60; return X(v).toFixed(1) + ' ' + Y(v).toFixed(1); }).join('L');
    return html`<svg className="hf-stat10-svg hf-in" viewBox=${'0 0 320 ' + h} role="img" aria-label=${`F curve, starts at 0, long right tail${c ? ', critical value ' + c + ', F = ' + F : ''}`}><path className="in" d=${`M${X(0)} ${B}L${ln(0, 5.4)}L${X(5.4)} ${B}Z`} /><path className="rj" d=${`M${X(2.9)} ${B}L${ln(2.9, 5.4)}L${X(5.4)} ${B}Z`} /><path className="cv" d=${'M' + ln(0, 5.4)} /><path className="ax" d=${`M${X(0)} 6V${B}H314`} /><text className="g" x=${X(0)} y=${h - 4} textAnchor="middle">0</text><path className="ct" d=${`M${X(2.9)} ${B + 4}V${B - 34}`} /><text className="r" x=${X(2.9)} y=${h - 4} textAnchor="middle">${c || 'critical F'}</text>
      ${F != null && html`<g><path d=${`M${X(F * S)} 18V${B}`} stroke="var(--ink)" strokeWidth="1.3" strokeDasharray="3 3" /><circle cx=${X(F * S)} cy=${B} r="5.5" fill="var(--ink)" /><text x=${Math.min(284, X(F * S))} y="13" textAnchor="middle">F = ${F}</text></g>`}</svg>`;
  }

  // the ANOVA table from memory: pick a tile, tap its cell
  const CELL = [['b', 'SSB'], ['bd', 'k − 1'], ['bm', 'SSB / (k − 1)'], ['f', 'MSB / MSW'], ['w', 'SSW'], ['wd', 'n − k'], ['wm', 'SSW / (n − k)'], ['t', 'SST'], ['td', 'n − 1']], BANK = [5, 2, 7, 3, 0, 8, 6, 1, 4];
  function Memory() {
    const ar = useAr(), [put, setPut] = H.K.useSlot('mem', {}), [sel, setSel] = H.K.useSlot('mem:s', null), [chk, setChk] = H.K.useSlot('mem:c', false), used = Object.values(put), n = CELL.filter(([c], i) => put[c] === i).length;
    const cell = (c, i) => html`<button key=${c} aria-label=${'Cell ' + (i + 1)} className=${chk && put[c] != null ? CELL[put[c]][1] === CELL[i][1] ? 'ok' : 'no' : ''} onClick=${() => { const p = Object.assign({}, put); if (sel != null) p[c] = sel; else delete p[c]; setPut(p); setSel(null); setChk(false); }}>${put[c] != null ? CELL[put[c]][1] : '?'}</button>`, X0 = k => html`<span key=${k} className="x"></span>`, hd = x => html`<span key=${x} className="h">${x}</span>`;
    return html`<div className="hf-stat10-game hf-in"><div className="hf-stat10-an">${['', 'SS', 'df', 'MS', 'F'].map(hd)}${hd('Between')}${[0, 1, 2, 3].map(i => cell(CELL[i][0], i))}${hd('Within')}${[4, 5, 6].map(i => cell(CELL[i][0], i))}${X0('x1')}${hd('Total')}${[7, 8].map(i => cell(CELL[i][0], i))}${X0('x2')}${X0('x3')}</div>
      <div className="hf-stat10-bk">${BANK.map(i => html`<button key=${i} aria-pressed=${String(sel === i)} disabled=${used.includes(i)} onClick=${() => setSel(sel === i ? null : i)}>${CELL[i][1]}</button>`)}</div>
      <div className="hf-row"><button className="hf-btn solid" disabled=${!used.length} onClick=${() => setChk(true)}>${ar ? 'صحّح' : 'Check'}</button><button className="hf-btn" onClick=${() => { setPut(Object.fromEntries(CELL.map(([c], i) => [c, i]))); setChk(true); setSel(null); }}>${ar ? 'ورّيني' : 'Show me'}</button><button className="hf-btn" onClick=${() => { setPut({}); setChk(false); setSel(null); }}>${ar ? 'امسح' : 'Clear'}</button>${chk && html`<span className="hf-score"><bdi dir="ltr">${n} / 9</bdi></span>`}</div></div>`;
  }

  H.chapters.stat[10] = {
    title: 'One-Way Analysis of Variance (ANOVA)', kicker: 'Chapter 10', run: 'between and within',
    ar: { title: 'تحليل التباين ANOVA', kicker: 'الفصل 10', run: 'بين وجوه' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, Reveal, Grow, Gap, UL, Go } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 10), arQ = ((window.AR && window.AR.stat && window.AR.stat.lectures && window.AR.stat.lectures[10]) || {}).quiz || [];
      const norm = s => strip(s).replace(/[\s\u2061]+/g, '');   // the pattern sees a question without spaces and tags
      const find = (re, own) => { const hit = lec.quiz.map((x, i) => i).filter(i => !lec.quiz[i].src === !!own && re.test(norm(lec.quiz[i].q))); if (window.HFLOG) window.HFLOG.push([String(re), hit]); return hit.length ? hit[0] : -1; };
      const get = (re, from, own) => { const i = find(re, own), q = lec.quiz[i]; if (!q) return null; const c = from ? q.q.search(from) : 0; if (c < 0) throw new Error('no such part: ' + from); return [c ? Object.assign({}, q, { q: q.q.slice(c) }) : q, arQ[i]]; };
      const rq = (id, cols, ...res) => html`<${Rapid} id=${id} cols=${cols} qs=${res.map(r => get(r)).filter(Boolean)} />`;
      const own = (id, cols, ...res) => html`<${Rapid} id=${id} cols=${cols} qs=${res.map(r => get(r, null, true)).filter(Boolean)} />`;
      const sq = (id, cols, story, ...res) => html`<${Rapid} id=${id} cols=${cols} story=${story} qs=${res.map(([r, from]) => get(r, from)).filter(Boolean)} />`;
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<p className="hf-p small hf-in">${X(en, ar)}</p>`;
      const ex = (tt, lines, k) => html`<${Ex} t=${tt} k=${k}>${lines}</${Ex}>`;
      const exam = (el, title) => html`<${Box} kind="exam" title=${title}>${el}</${Box}>`;
      const watch = (en, ar) => html`<${Box} kind="watch">${S(en, ar)}</${Box}>`;
      const b = s => '<bdi dir="ltr">' + s + '</bdi>';

      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('Three machines fill jugs. Averages per hour: <b>51.6, 55.2 and 50.6</b>. The second one looks best. Would you pay for it?', 'تلات ماكينات بتعبي عبوات. المتوسط في الساعة: <b>51.6 و 55.2 و 50.6</b>. التانية شكلها الأحسن. تدفع فلوسك فيها؟')}</${Box}>
          <${P} small=${true}>${X('Wait. You also need to know how much <b>one machine</b> changes from hour to hour. If it jumps by 10 every hour, a difference of 4 means nothing. That is the whole chapter.', 'استنى. لازم تعرف كمان <b>الماكينة الواحدة</b> بتتغير قد إيه من ساعة لساعة. لو بتنط 10 كل ساعة، يبقى فرق 4 مالوش معنى. وده الفصل كله.')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('A misprint in the slides or the sheet, corrected, or a small addition of ours.', 'غلطة مطبوعة في السلايدز أو الشيت واتصلّحت، أو إضافة صغيرة من عندنا.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('You need Lecture 9: H₀, H₁, α and the five steps.', 'محتاج محاضرة 9: الفرضين و α والخمس خطوات.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">10</span><span className="t">${A ? html`الفصل العاشر<br/>تحليل التباين` : html`Chapter ten<br/>One-way ANOVA`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Is the Difference Real?', 'الفرق ده بجد؟')}</${H1}></div>
          <${Talk} who="dev">${X('One mean: z or t. But I have <b>three</b> means now!', 'متوسط واحد: z أو t. بس أنا معايا <b>تلاتة</b> دلوقتي!')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('Then compare all of them <b>in a single test</b>. It is called ANOVA.', 'يبقى قارنهم كلهم <b>في اختبار واحد</b>. اسمه ANOVA.')}</${Talk}>
          <${Talk} who="dev">${X('Analysis of <b>variance</b>? I asked about <b>means</b>.', 'تحليل <b>التباين</b>؟ أنا بسأل عن <b>المتوسطات</b>.')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('We test means <b>by comparing two variances</b>. Turn the page.', 'بنختبر المتوسطات <b>عن طريق مقارنة تباينين</b>. اقلب الصفحة.')}</${Talk}>`, t('What ANOVA tests', 'الـ ANOVA بيختبر إيه')),

        page(html`
          <${H1}>${t('What is ANOVA?', 'يعني إيه ANOVA؟')}</${H1}>
          <${Def}>${X('<b>ANOVA</b> (analysis of variance) is a procedure used to test the null hypothesis that the <b>means of three or more populations are equal</b>.', 'الـ <b>ANOVA</b> <bdi dir="ltr">(analysis of variance)</bdi>: طريقة بنختبر بيها الفرض إن <b>متوسطات 3 populations أو أكتر متساوية</b>.<span class="ltr">"A procedure used to test the null hypothesis that the means of three or more populations are equal."</span>')}</${Def}>
          <${TB} cols="1fr 1fr" rows=${[[t('How many means?', 'كام متوسط؟'), t('Use', 'استخدم')], [t('one', 'واحد'), t('z or t (Lecture 9)', 'إما z أو t (محاضرة 9)')], [t('three or more', '3 أو أكتر'), t('<b>ANOVA</b>, all in one test', 'الـ <b>ANOVA</b>، كلهم في اختبار واحد')]]} />
          ${S('<b>One-way</b> means that we analyze <b>only one factor or variable</b>. In the lecture example the factor is the type of machine. The groups are called <b>samples</b> or <b>treatments</b>.', 'كلمة <b>one-way</b> معناها إننا بندرس <b>عامل (variable) واحد بس</b>. في مثال المحاضرة العامل هو نوع الماكينة. والمجموعات اسمها <b>samples</b> أو <b>treatments</b>.')}`),

        page(html`
          <${H2}>${t('The two hypotheses', 'الفرضين')}</${H2}>
          ${ex(t('H₀: all the same', 'الفرض الأول: كلهم زي بعض'), [texd`H_0:\mu_1=\mu_2=\mu_3`, t('Four groups? Then four ' + tex`\mu` + '.', 'أربع مجموعات؟ يبقى أربعة ' + tex`\mu` + '.')], true)}
          ${ex(t('H₁, in the slides\' words', 'البديل بكلام السلايدز'), ['<bdi dir="ltr">"All three means are not equal"</bdi>', t('The book is clearer: "<b>Not all</b> three population means are equal".', 'والكتاب أوضح: <bdi dir="ltr">"<b>Not all</b> three population means are equal"</bdi>.')])}
          ${watch('Both mean that <b>at least one</b> mean is different. Not that every mean differs from every other ‡.', 'الجملتين معناهم إن <b>واحد على الأقل</b> مختلف. مش شرط كلهم مختلفين عن بعض ‡.')}
          <${Talk} who="dev">${X('So 50, 50 and 57 already make ' + tex`H_0` + ' false.', 'يعني 50 و 50 و 57 كفاية عشان ' + tex`H_0` + ' يبقى غلط.')}</${Talk}>`),

        page(html`${exam(rq('r-what', [3, 1, 3, 2], /^Theone-wayANOVAtestanalysesonlyone$/, /^TheANOVAtestcanbeappliedtocompare$/, /isaprocedureusedtotestthenullhypothesisthatthemeans/, /^Theone-wayANOVAtestanalysesonlyonevariable\.$/))}`),

        page(html`
          <${H1}>${t('Two kinds of spread', 'نوعين من التشتت')}</${H1}>
          ${S('ANOVA calculates <b>two estimates of the variance</b> ' + tex`\sigma^2` + ' of the populations:', 'الـ ANOVA بيحسب <b>تقديرين للتباين</b> ' + tex`\sigma^2` + ':')}
          <${TB} head=${false} cols="auto 1fr" rows=${[['<b>MSB</b>', t('<b>Between</b> samples, the mean square between: how far the sample means are from each other ‡.', '<b>بين</b> العينات: متوسطات المجموعات بعيدة عن بعض قد إيه ‡.')], ['<b>MSW</b>', t('<b>Within</b> samples, the mean square within: how spread the values are inside each sample, the ordinary random variation ‡.', '<b>جوه</b> العينات: القيم متشتتة قد إيه جوه المجموعة الواحدة، العشوائية العادية ‡.')]]} />
          <${Dots} groups=${[[54, 49, 52, 55, 48], [53, 56, 57, 51, 59], [49, 53, 47, 50, 54]]} lo=${45} hi=${61} label="The lecture's three machines: values as dots, means as thick lines" />
          <${Hand}>${t('Red = between. The cloud of dots = within. (The lecture\'s real data.)', 'الأحمر هو «بين»، وسحابة النقط هي «جوه». (بيانات المحاضرة الحقيقية.)')}</${Hand}>`, t('Between and within', 'بين وجوه')),

        page(html`
          <${H2}>${t('Divide them: F', 'اقسمهم على بعض: F')}</${H2}>
          ${ex(null, [texd`F=\frac{\text{Variance between samples}}{\text{Variance within samples}}`, texd`F=\frac{MSB}{MSW}`], true)}
          <${TB} head=${false} cols="auto 1fr" rows=${[[t('F near 1', 'الـ F قريبة من 1'), t('what we expect if the means are equal ‡', 'ده المتوقع لو المتوسطات متساوية ‡')], [t('F large', 'الـ F كبيرة'), t('the differences between groups are too large to be random: reject ' + tex`H_0` + ' ‡', 'الفرق بين المجموعات أكبر من الصدفة: ارفض ' + tex`H_0` + ' ‡')]]} />
          <${Box} kind="brain">${S('Two shops, the same three means. In shop 1 every machine is very steady; in shop 2 they jump around. In which one is F larger?', 'محلين فيهم نفس المتوسطات التلاتة. في الأول كل ماكينة ثابتة جدًا، وفي التاني بتنط. الـ F أكبر فين؟')}<${Reveal} id="b-shop">${S('Shop 1: the within variance is small, and we divide by it.', 'الأول: التباين اللي جوه صغير، وإحنا بنقسم عليه.')}</${Reveal}></${Box}>`),

        page(html`<${Fig} name="st-between-within" head=${t('Drag a machine and watch F', 'اسحب ماكينة وراقب F')} />`),

        page(html`
          <${Fireside} sub=${t('Tonight: Between and Within (our own talk)', 'الليلة: «بين» و «جوه» (حوار من عندنا)')} />
          <${Chat} names=${['MSB', 'MSW']} lines=${A ? [[0, 'أنا نجم الفصل. من غيري مفيش فرق بين المجموعات.'], [1, 'ومن غيري محدش يعرف الفرق ده كبير ولا لأ.'], [0, 'أنا دايمًا <b>فوق</b> في الكسر.'], [1, 'وأنا تحت. وأوعى حد يقلبنا.'], [0, 'أنا بقسم على ' + tex`k-1` + '.'], [1, 'وأنا على ' + tex`n-k` + '. كل واحد على الـ df بتاعته.'], [0, 'لو المتوسطات متساوية بنبقى قريبين من بعض، والـ F حوالي 1 ‡.']] : [[0, 'I am the star. Without me the groups do not differ.'], [1, 'Without me nobody knows if that is a lot.'], [0, 'I am always <b>on top</b> of the fraction.'], [1, 'And I am below. Never turn us over.'], [0, 'I divide by ' + tex`k-1` + '.'], [1, 'I divide by ' + tex`n-k` + '. Each one by his own df.'], [0, 'If the means are equal we are close, and F is about 1 ‡.']]} />`),

        page(html`
          <${H1}>${t('Meet the F distribution', 'اتعرف على توزيع F')}</${H1}>
          <${OL} items=${A ? ['توزيع F <b>continuous</b> و <b>skewed to the right</b>. مش discrete ومش متماثل.', 'ليه <b>رقمين درجات حرية</b>: df للبسط و df للمقام. الرقمين دول هما الـ <b>parameters</b> بتوعه وبيحددوا شكل المنحنى (الكتاب).', 'قيم F <b>nonnegative</b>: صفر أو موجب، عمرها ما تبقى سالبة. لأنها قسمة تباين على تباين ‡.'] : ['It is <b>continuous</b> and <b>skewed to the right</b>. Not discrete, not symmetric.', 'It has <b>two numbers of degrees of freedom</b>: df for the numerator and df for the denominator. These two are its <b>parameters</b> and decide the shape of the curve (book).', 'The units, denoted by F, are <b>nonnegative</b>: zero or positive, never negative. F is a ratio of two variances ‡.']} />
          <${FShape} />
          ${watch('<b>Nonnegative</b>, not "positive": zero is allowed. The revision sheet puts both words in the choices.', 'الكلمة <b>nonnegative</b> مش positive، لأن الصفر مسموح. وورقة المراجعة حاطة الكلمتين في الاختيارات.')}`, t('The F distribution', 'توزيع F')),

        page(html`${exam(rq('r-f1', [3, 3, 3], /^TheFdistributionis$/, /^TheFdistributionisalways$/, /^TheunitsoftheFdistribution,denotedbyF,arealways$/))}`),

        page(html`${exam(rq('r-f2', [2], /^TheunitsoftheFdistribution,denotedbyF,arealwaysnegative$/, /^TheFdistributionisadiscrete/, /^TheFdistributionisalwayssymmetric/))}
          <${Talk} who="curve">${X('I start at 0, climb fast, and then I have a long tail to the <b>right</b>. That is all.', 'ببدأ من صفر، وأطلع بسرعة، وبعدين ديل طويل ناحية <b>اليمين</b>. بس كده.')}</${Talk}>`),

        page(html`
          <${H1}>${t('Always right-tailed', 'دايمًا ناحية اليمين')}</${H1}>
          ${S('The rejection region of the one-way ANOVA test is <b>always in the right tail</b>. So ' + tex`\alpha` + ' is <b>never divided by 2</b>.', 'منطقة الرفض في الـ one-way ANOVA <b>دايمًا في اليمين</b>. يعني ' + tex`\alpha` + ' <b>عمرها ما تتقسم على 2</b>.')}
          <${FShape} c=${6.93} F=${3.16} />
          <${TB} cols="1fr 1fr" rows=${[[t('If', 'لو'), t('then', 'يبقى')], [tex`F_{cal}>F_{tab}`, t('reject ' + tex`H_0`, 'ارفض ' + tex`H_0`)], [tex`F_{cal}<F_{tab}`, t('do not reject ' + tex`H_0`, 'ما ترفضش ' + tex`H_0`)]]} />
          ${ex(t('How the critical value is written', 'القيمة الحرجة بتتكتب إزاي'), [texd`F_{(\alpha,\,v_1,\,v_2)}\qquad v_1=k-1,\ v_2=n-k`, t('Example: ' + tex`F_{(0.01,2,12)}=6.93` + '. The course has <b>no F table</b>: the question gives the value.', 'مثال: ' + tex`F_{(0.01,2,12)}=6.93` + '. والمنهج <b>مفيهوش جدول F</b>: السؤال بيديك القيمة.')], true)}`),

        page(html`<${Fig} name="st-f-curve" head=${t('Slide F into the red', 'حرّك F لحد الأحمر')} />`),

        page(html`${exam(rq('r-tail', [3, 2], /^Theone-wayANOVAtestisalways$/, /^Theone-wayANOVAtestisalwaysrighttailed/))}
          <${Dumb} qa=${A ? [['مش ممكن F تطلع صغيرة أوي ونرفض؟', 'لأ. الـ F الصغيرة معناها إن المتوسطات قريبة من بعض، وده اللي ' + tex`H_0` + ' بيقوله. الكبيرة بس هي الدليل ضده.'], ['وليه مفيش ناحية شمال زي z؟', 'لأن F ما بتبقاش سالبة، وكل الاختلافات (لفوق أو لتحت) بتكبّر MSB ‡.']] : [['Can a very small F reject H₀?', 'No. A small F means the means are close, which is what H₀ says. Only a large F is evidence against it.'], ['Why is there no left tail, as with z?', 'F is never negative, and any difference, up or down, makes MSB bigger ‡.']]} />`),

        page(html`
          <${H1}>${t('Three assumptions (book)', 'تلات شروط (الكتاب)')}</${H1}>
          <${OL} items=${A ? ['المجموعات طالعة من populations توزيعها (تقريبًا) <b>normal</b>.', 'الـ populations دي ليها <b>نفس الـ variance</b> (أو نفس الـ standard deviation).', 'العينات <b>random and independent</b>: عشوائية ومستقلة عن بعض.'] : ['The populations from which the samples are drawn are (approximately) <b>normally distributed</b>.', 'The populations from which the samples are drawn have the <b>same variance</b> (or standard deviation).', 'The samples drawn from different populations are <b>random and independent</b>.']} />
          ${watch('Do not mix number 2 with ' + tex`H_0` + ': the <b>variances</b> are assumed equal; the <b>means</b> are what we test.', 'ما تلخبطش الشرط التاني مع ' + tex`H_0` + ': الـ <b>variances</b> بنفترض إنها متساوية، أما الـ <b>means</b> فدي اللي بنختبرها.')}
          <${Talk} who="dev">${X('Assumed: normal, same variance, independent. <b>Tested</b>: the means. Got it.', 'اللي بنفترضه: normal ونفس الـ variance ومستقلة. واللي <b>بنختبره</b>: المتوسطات. تمام.')}</${Talk}>`, t('Assumptions', 'الشروط')),

        page(html`
          <${H1}>${t('The alphabet of ANOVA', 'حروف الـ ANOVA')}</${H1}>
          <${TB} cols="58px 1fr" rows=${[[t('Symbol', 'الرمز'), t('Meaning (in the lecture example)', 'معناه (في مثال المحاضرة)')], [tex`x`, t('one observed value (jugs filled in one hour)', 'قيمة واحدة (العبوات في ساعة)')], [tex`k`, t('number of samples or treatments (machines)', 'عدد المجموعات (الماكينات)')], [tex`n_i`, t('size of sample i (hours for machine i)', 'حجم العينة رقم i (ساعات الماكينة)')], [tex`T_i`, t('sum of the values in sample i', 'مجموع قيم العينة رقم i')], [tex`n`, t('number of values in all samples, ' + tex`n_1+n_2+n_3+\dots`, 'عدد القيم كلها، ' + tex`n_1+n_2+n_3+\dots`)], [tex`\sum x`, t('sum of all values, ' + tex`T_1+T_2+T_3+\dots`, 'مجموع القيم كلها، ' + tex`T_1+T_2+T_3+\dots`)], [tex`\sum x^2`, t('sum of the squares of all values', 'مجموع مربعات القيم كلها')]]} />
          <${Hand}>${t('k counts groups. n counts everybody. Here k = 3 and n = 15.', 'الـ k عدد المجموعات، والـ n عدد القيم كلها. هنا 3 و 15.')}</${Hand}>`, t('Notation', 'الرموز')),

        page(html`
          <${H2}>${t('Two sums that look alike', 'مجموعين شبه بعض')}</${H2}>
          <${TB} cols="1fr 1fr" rows=${[[tex`\sum x^2`, tex`(\sum x)^2`], [t('square <b>each value</b>, then add', 'ربّع <b>كل رقم</b>، وبعدين اجمع'), t('add first, then square', 'اجمع الأول، وبعدين ربّع')]]} />
          <${Box} kind="pencil">${S('For the values 1, 2, 3 (ours), find both.', 'للأرقام 1 و 2 و 3 (من عندنا) هات الاتنين.')}<${Reveal} id="b-sq">${ex(null, [texd`\sum x^2=1+4+9=14`, texd`(\sum x)^2=(1+2+3)^2=36`], true)}</${Reveal}></${Box}>
          ${watch('The slide calls ' + tex`\sum x^2` + ' "the <b>number</b> of the squares of the values". It must be "the <b>sum</b> of the squares", as in the book ‡.', 'السلايد كاتبة على ' + tex`\sum x^2` + ' كلمة <b>number</b>. الصح <b>sum</b>، يعني مجموع المربعات، زي الكتاب ‡.')}`),

        page(html`
          <${H1}>${t('Sums of squares', 'مجاميع المربعات')}</${H1}>
          ${ex(t('Between samples', 'بين العينات'), [texd`SSB=\left(\frac{T_1^2}{n_1}+\frac{T_2^2}{n_2}+\frac{T_3^2}{n_3}+\dots\right)-\frac{(\sum x)^2}{n}`], true)}
          ${ex(t('Within samples', 'جوه العينات'), [texd`SSW=\sum x^2-\left(\frac{T_1^2}{n_1}+\frac{T_2^2}{n_2}+\frac{T_3^2}{n_3}+\dots\right)`], true)}
          ${ex(t('Total', 'الإجمالي'), [texd`SST=SSB+SSW`, t('The book adds a direct form, good for checking:', 'والكتاب بيزود قانون مباشر، حلو للمراجعة:'), texd`SST=\sum x^2-\frac{(\sum x)^2}{n}`])}
          ${watch('<b>None of the three can be negative</b> ‡. A negative one means a mistake, usually ' + tex`(\sum x)^2` + ' in place of ' + tex`\sum x^2` + '.', '<b>ولا واحد في التلاتة ينفع يطلع بالسالب</b> ‡. لو طلع سالب يبقى فيه غلطة، غالبًا حطيت ' + tex`(\sum x)^2` + ' مكان ' + tex`\sum x^2` + '.')}`, t('Sums of squares', 'مجاميع المربعات')),

        page(html`
          <${H2}>${t('Who is who?', 'مين فيهم مين؟')}</${H2}>
          <${Box} kind="pencil">${S('Match each quantity with its calculation.', 'وصّل كل كمية بحسابها.')}<${Match} id="m-ss" left=${['SSB', 'SSW', 'SST', tex`MSB`]} right=${[tex`\sum x^2-\text{bracket}`, tex`SSB/(k-1)`, tex`\text{bracket}-(\sum x)^2/n`, tex`\sum x^2-(\sum x)^2/n`]} answer=${[2, 0, 3, 1]} /></${Box}>
          <${Talk} who="lens">${X('"Bracket" is our short name for ' + tex`T_1^2/n_1+T_2^2/n_2+\dots`, 'كلمة bracket اسم مختصر من عندنا لـ ' + tex`T_1^2/n_1+T_2^2/n_2+\dots`)}</${Talk}>`),

        page(html`
          <${H1}>${t('The table to learn by heart', 'الجدول اللي يتحفظ')}</${H1}>
          <${TB} num=${true} cols="1.1fr .8fr .8fr 1.35fr 1.2fr" rows=${[['Source', 'SS', 'df', 'Mean square', 'F'], ['Between', 'SSB', tex`k-1`, tex`\frac{SSB}{k-1}`, tex`\frac{MSB}{MSW}`], ['Within', 'SSW', tex`n-k`, tex`\frac{SSW}{n-k}`, ''], ['Total', 'SST', tex`n-1`, '', '']]} />
          ${S('Each mean square is the sum of squares divided by the df <b>in the same row</b>.', 'كل mean square هي الـ SS على الـ df بتاعة <b>نفس الصف</b>.')}
          ${ex(t('Degrees of freedom', 'درجات الحرية'), [t('Numerator (between) ' + tex`k-1` + ', denominator (within) ' + tex`n-k` + ', total ' + tex`n-1` + '. They add up:', 'البسط (between) ' + tex`k-1` + '، والمقام (within) ' + tex`n-k` + '، والإجمالي ' + tex`n-1` + '. وبيتجمعوا:'), texd`(k-1)+(n-k)=n-1`], true)}
          ${watch('SS adds, df adds, but <b>MSB + MSW is not a total</b>: that cell stays empty. And F is MSB over MSW, never SSB over SSW, never upside down.', 'عمود SS بيتجمع وعمود df بيتجمع، لكن <b>الـ mean squares ما بتتجمعش</b>، والخانة دي بتفضل فاضية. والـ F هي MSB على MSW، مش SSB على SSW، ومش بالمقلوب.')}`, t('The ANOVA table', 'جدول الـ ANOVA')),

        page(html`<${H2}>${t('Build it from memory', 'اكتبه من دماغك')}</${H2}>${S('Pick a tile, then tap its cell.', 'اختار قطعة، وبعدين دوس على مكانها.')}<${Memory} />
          <${Hand}>${t('If you can fill this empty, half of the exam question is done.', 'لو مليته وهو فاضي يبقى حليت نص سؤال الامتحان.')}</${Hand}>`),

        page(html`${exam(rq('r-df', [3, 3, 2], /thenumberofdegreesoffreedomforthenumeratoris$/, /thenumberofdegreesoffreedomforthedenominatoris$/, /thenumberofdegreesoffreedomforthenumeratorarek-1/))}`),

        page(html`
          <${H1}>${t('Which machine should we buy?', 'نشتري أنهي ماكينة؟')}</${H1}>
          ${S('<b>Abe Chemicals Company</b> wants to buy new machines that fill 64-ounce detergent jugs. It considers three types but will buy only one. Each type was used for five hours, and the jugs filled in each hour were recorded.', 'شركة <b>Abe Chemicals</b> عايزة تشتري ماكينات بتعبي عبوات منظف 64 أونصة. قدامها 3 أنواع وهتختار واحد. جربوا كل نوع 5 ساعات وسجلوا عدد العبوات في كل ساعة.')}
          <${TB} num=${true} cols="1fr 1fr 1fr 1fr" rows=${[['', 'Machine 1', 'Machine 2', 'Machine 3'], ['hour 1', 54, 53, 49], ['hour 2', 49, 56, 53], ['hour 3', 52, 57, 47], ['hour 4', 55, 51, 50], ['hour 5', 48, 59, 54], [tex`T_i`, '<b>258</b>', '<b>276</b>', '<b>253</b>'], [tex`n_i`, 5, 5, 5]]} />
          ${S('At the 0.01 significance level, is there a difference between the mean numbers of jugs? (The slide says "mean <b>scores</b>"; it means jugs per hour ‡.)', 'عند مستوى 0.01، فيه فرق بين متوسطات عدد العبوات؟ (السلايد كاتبة كلمة <b>scores</b>، والمقصود العبوات في الساعة ‡.)')}`, t('The lecture example', 'مثال المحاضرة')),

        page(html`
          <${H2}>${t('First: the sums', 'الأول: المجاميع')}</${H2}>
          ${ex(null, [tex`k=3` + t(', ', '، ') + tex`n=5+5+5=15`, texd`\sum x=258+276+253=787`].map((x, i) => i ? x : t('', 'عندنا ') + x), true)}
          ${ex(t('Square each value, machine by machine', 'ربّع كل رقم، ماكينة ماكينة'), [texd`54^2+49^2+52^2+55^2+48^2=13350`, texd`53^2+56^2+57^2+51^2+59^2=15276`, texd`49^2+53^2+47^2+50^2+54^2=12835`, texd`\sum x^2=13350+15276+12835=41461`])}
          <${Hand}>${t('Do each column alone: a mistake is easier to find.', 'احسب كل عمود لوحده: الغلطة بتبان أسرع.')}</${Hand}>`),

        page(html`<${Fig} name="st-jugs" head=${t('From 15 numbers to SSB and SSW', 'من 15 رقم لـ SSB و SSW')} />`),

        page(html`
          <${H2}>${t('SSB, SSW, SST', 'التلات مجاميع')}</${H2}>
          ${ex('SSB', [texd`\frac{258^2}{5}+\frac{276^2}{5}+\frac{253^2}{5}=41349.8`, texd`\frac{787^2}{15}=41291.2667`, texd`SSB=41349.8-41291.2667=58.5333`], true)}
          ${ex('SSW', [texd`SSW=41461-41349.8=111.2000`], true)}
          ${ex('SST', [texd`SST=58.5333+111.2000=169.7333`, t('Check with the direct form: ' + tex`41461-41291.2667=169.7333`, 'والمراجعة بالقانون المباشر: ' + tex`41461-41291.2667=169.7333`)])}
          ${S('One copy of the slides in the class Drive prints 85.5333 for SSB in one place; <b>58.5333</b> is right ‡.', 'فيه نسخة من السلايدز في الـ Drive كاتبة 85.5333 للـ SSB في مكان، والصح <b>58.5333</b> ‡.')}`),

        page(html`
          <${H2}>${t('Down to one number', 'لحد ما يبقى رقم واحد')}</${H2}>
          ${ex(t('Degrees of freedom', 'درجات الحرية'), [texd`k-1=3-1=2`, texd`n-k=15-3=12`, texd`n-1=14`])}
          ${ex(t('Mean squares and F', 'الـ mean squares و F'), [texd`MSB=\frac{58.5333}{2}=29.2667`, texd`MSW=\frac{111.2000}{12}=9.2667`, texd`F=\frac{29.2667}{9.2667}=3.16`], true)}
          <${TB} num=${true} cols="1.1fr 1.25fr .6fr 1.1fr .7fr" rows=${[['Source', 'SS', 'df', 'MS', 'F'], ['Between', '58.5333', 2, '29.2667', '3.16'], ['Within', '111.2000', 12, '9.2667', ''], ['Total', '169.7333', 14, '', '']]} />`),

        page(html`<${Fig} name="st-anova-fill" head=${t('Watch the table fill', 'شوف الجدول وهو بيتملي')} />`),

        page(html`
          <${H2}>${t('The answer in five steps', 'الإجابة في خمس خطوات')}</${H2}>
          <${OL} items=${A ? ['الفرضين: ' + tex`H_0:\mu_1=\mu_2=\mu_3` + ' (متوسطات التلات ماكينات متساوية). و ' + tex`H_1` + ': <bdi dir="ltr">all three means are not equal</bdi>.', 'التوزيع: بنقارن 3 متوسطات لـ 3 populations توزيعها normal، يبقى <b>توزيع F</b>.', 'المناطق: ' + tex`\alpha=0.01` + ' و ' + tex`v_1=2` + ' و ' + tex`v_2=12` + '، والحرجة ' + tex`F_{(0.01,2,12)}=6.93` + '. الرفض على يمينها.', 'المحسوبة: ' + tex`F_{cal}=3.16` + '.', 'القرار: ' + tex`3.16<6.93` + '، في منطقة عدم الرفض: <b>مش هنرفض ' + tex`H_0` + '</b>. مفيش دليل كفاية إن متوسط العبوات في الساعة مختلف بين الماكينات.'] : ['Hypotheses: ' + tex`H_0:\mu_1=\mu_2=\mu_3` + ' (the means of the three machines are equal). ' + tex`H_1` + ': all three means are not equal.', 'Distribution: three means of three normally distributed populations, so the <b>F distribution</b>.', 'Regions: ' + tex`\alpha=0.01` + ', ' + tex`v_1=2` + ', ' + tex`v_2=12` + ', ' + tex`F_{tab(0.01,2,12)}=6.93` + '. Reject to the right of it.', 'Test statistic: ' + tex`F_{cal}=3.16` + '.', 'Decision: ' + tex`3.16<6.93` + ', in the non-rejection region: <b>do not reject ' + tex`H_0` + '</b>. There is not enough evidence that the mean numbers of jugs per hour differ.']} />
          <${FShape} c=${6.93} F=${3.16} h=${76} />
          <${Hand}>${t('51.6, 55.2, 50.6 look different, but the spread inside each machine is big ‡.', 'شكل 51.6 و 55.2 و 50.6 مختلف، بس التشتت جوه كل ماكينة كبير ‡.')}</${Hand}>`),

        page(html`
          <${H1}>${t('Groups of different sizes', 'مجموعات بأحجام مختلفة')}</${H1}>
          ${S('Our own example ‡: scores of students taught by three methods. Test at 0.05 that the means are equal, with ' + tex`F_{(0.05,2,6)}=5.14` + '.', 'مثال من عندنا ‡: درجات طلبة اتعلموا بـ 3 طرق. اختبر عند 0.05 إن المتوسطات متساوية، والحرجة ' + tex`F_{(0.05,2,6)}=5.14` + '.')}
          <${TB} num=${true} cols=".6fr 1fr 1.15fr 1fr" rows=${[['', 'Method A', 'Method B', 'Method C'], ['x', '4, 6, 8', '7, 9, 8, 8', '10, 12'], [tex`T_i`, 18, 32, 22], [tex`n_i`, 3, 4, 2]]} />
          ${watch('Each ' + tex`T_i^2` + ' is divided by <b>its own</b> ' + tex`n_i` + '. That is the only difference.', 'كل ' + tex`T_i^2` + ' بتتقسم على <b>العدد بتاعها هي</b> ' + tex`n_i` + '. وده الفرق الوحيد.')}
          ${ex(null, [texd`k=3,\quad n=3+4+2=9`, texd`\sum x=18+32+22=72`, texd`\sum x^2=116+258+244=618`], true)}`, t('Different sample sizes', 'أحجام مختلفة')),

        page(html`
          ${ex(t('Sums of squares', 'مجاميع المربعات'), [texd`\frac{18^2}{3}+\frac{32^2}{4}+\frac{22^2}{2}`, texd`=108+256+242=606`, texd`SSB=606-\frac{72^2}{9}=606-576=30`, texd`SSW=618-606=12`, texd`SST=30+12=42`], true)}
          ${ex(t('Mean squares and F', 'الـ mean squares و F'), [texd`MSB=\frac{30}{3-1}=15,\quad MSW=\frac{12}{9-3}=2`, texd`F=\frac{15}{2}=7.5`], true)}
          ${S(tex`7.5>5.14` + ': F is in the rejection region, so <b>reject ' + tex`H_0` + '</b>. Not all three methods have the same mean.', 'عندنا ' + tex`7.5>5.14` + ' يبقى F في منطقة الرفض: <b>نرفض ' + tex`H_0` + '</b>. المتوسطات مش كلها متساوية.')}
          ${watch('ANOVA does not say <b>which</b> mean is different ‡.', 'الـ ANOVA ما بيقولش <b>مين</b> فيهم المختلف ‡.')}`),

        page(html`<${Fig} name="st-methods" head=${t('The same example, step by step', 'نفس المثال خطوة خطوة')} />`),

        page(html`
          <${H1}>${t('The exam puzzle', 'لغز الامتحان')}</${H1}>
          ${S('The papers give a table with holes and <b>no data</b>. Find a row or a column with <b>one missing number</b>, fill it, look again.', 'الامتحان بيديك جدول فيه خانات فاضية و <b>من غير بيانات</b>. دوّر على صف أو عمود <b>ناقصه رقم واحد</b>، كمّله، وبص تاني.')}
          <${TB} cols="1.1fr .72fr 1.35fr" rows=${[[t('You have', 'معاك'), t('You get', 'تجيب'), t('How', 'إزاي')], [t('SST and one of SSB, SSW', 'الـ SST وواحدة من SSB و SSW'), t('the other', 'التانية'), tex`SST=SSB+SSW`], [t('two df', 'اتنين df'), t('the third', 'التالتة'), t('they add', 'جمع أو طرح')], [t('SS and df of a row', 'الـ SS والـ df في صف'), t('mean square', 'الـ MS'), t('SS / df', 'اقسم ' + b('SS / df'))], [t('SS and MS of a row', 'الـ SS والـ MS في صف'), 'df', t('SS / MS', 'اقسم ' + b('SS / MS'))], [t('df and MS of a row', 'الـ df والـ MS في صف'), 'SS', t('df × MS', 'اضرب ' + b('df × MS'))], [t('F and MSB', 'الـ F والـ MSB'), 'MSW', tex`MSB/F`], [t('F and MSW', 'الـ F والـ MSW'), 'MSB', tex`F\times MSW`], [t('df between', 'الـ df بتاعة between'), tex`k`, t('add 1', 'زود 1')], [t('df total', 'الـ df بتاعة total'), tex`n`, t('add 1', 'زود 1')]]} />`, t('Partial tables', 'الجداول الناقصة')),

        page(html`
          <${H2}>${t('The revision sheet table', 'جدول ورقة المراجعة')}</${H2}>
          <${TB} num=${true} cols="1.1fr 1.25fr .6fr 1.1fr .7fr" rows=${[['Source', 'SS', 'df', 'MS', 'F'], ['Between', '?', 3, '?', '?'], ['Within', '158.2000', 18, '?', ''], ['Total', '413.8182', 21, '', '']]} />
          ${ex(null, [texd`SSB=413.8182-158.2000=255.6182`, texd`MSB=\frac{255.6182}{3}=85.2061`, texd`MSW=\frac{158.2000}{18}=8.7889`, texd`F=\frac{85.2061}{8.7889}=9.69`], true)}
          ${S('Also: treatments ' + tex`k=3+1=4` + ', sample size ' + tex`n=21+1=22` + ', and ' + tex`H_0:\mu_1=\mu_2=\mu_3=\mu_4` + '. With critical ' + tex`F=3.16` + ': ' + tex`9.69>3.16` + ', <b>reject ' + tex`H_0` + '</b>.', 'وكمان: عدد المجموعات ' + tex`k=3+1=4` + '، وحجم العينة ' + tex`n=21+1=22` + '، و ' + tex`H_0:\mu_1=\mu_2=\mu_3=\mu_4` + '. والحرجة ' + tex`3.16` + '، و ' + tex`9.69>3.16` + ' يبقى <b>نرفض ' + tex`H_0` + '</b>.')}`),

        page(html`
          <${Box} kind="watch">${S('<b>The trap that keeps coming back:</b> the number of treatments is <b>not</b> the between df. It is <b>one more</b>.', '<b>الفخ اللي بيتكرر:</b> عدد الـ treatments <b>مش</b> هو الـ df بتاعة between. ده <b>أكبر منه بواحد</b>.')}<${TB} num=${true} cols="1fr 1fr" rows=${[[tex`k=df_{between}+1`, tex`n=df_{total}+1`]]} /><${Gap} h=${5} />${S('And ' + tex`H_0` + ' must have <b>k</b> means in it: df 3 means four ' + tex`\mu` + '.', 'و ' + tex`H_0` + ' لازم يبقى فيه <b>k</b> متوسطات: df بـ 3 يعني أربعة ' + tex`\mu` + '.')}</${Box}>
          <${Box} kind="pencil" title=${t('Quick: find k and n (ours)', 'بسرعة: هات k و n (من عندنا)')}><${Match} id="m-kn" left=${[t('df 2 and 27', 'الـ df: 2 و 27'), t('df 3 and 27', 'الـ df: 3 و 27'), t('df 2 and 29', 'الـ df: 2 و 29')]} right=${[tex`k=4,\ n=28`, tex`k=3,\ n=30`, tex`k=3,\ n=28`]} answer=${[2, 0, 1]} />${S('(between df, then total df)', '(الأول between، والتاني total)')}</${Box}>`),

        page(html`${exam(sq('r-rev1', [3], 'Following is a partial ANOVA table<pre>Source    SS         df   MS   F\nBetween   ..         3    ..   ..\nWithin    158.2000   18   ..\nTotal     413.8182   21</pre>', [/^Followingis.*413.*TheSumofSquaresbetweensamples/, /The Sum of Squares between/], [/^Followingis.*413.*ThemeanSquaresbetweensamples/, /The mean Squares between/], [/^Followingis.*413.*ThevalueoftheteststatisticFisequalto$/, /The value of the test/]))}`),

        page(html`${exam(sq('r-rev2', [3, 3, 1], 'The same table: df 3, 18 and 21; F = 9.69.', [/^Followingis.*413.*Thenumberoftreatmentsis$/, /The number of treatments/], [/^Followingis.*413.*Thetotalsamplesizeis$/, /The total sample size/], [/^Followingis.*413.*conclusionregardingthenullhypothesisis$/, /If the critical value/]))}`),

        page(html`${exam(sq('r-rev3', [1], 'The same table: df between = 3.', [/^Followingis.*413.*arerespectively$/, /The null hypothesis/]))}
          <${Talk} who="lens">${X('Count the ' + tex`\mu` + ' first, then read the <b>last words</b> of ' + tex`H_1` + '.', 'عد الـ ' + tex`\mu` + ' الأول، وبعدين اقرا <b>آخر كلمتين</b> في ' + tex`H_1` + '.')}</${Talk}>`),

        page(html`<${Fig} name="st-anova-puzzle" head=${t('Four papers, four puzzles', 'أربع ورقات وأربع ألغاز')} />`),

        page(html`${exam(sq('r-24a', [2], 'Following is a partial ANOVA table:<pre>Source    SS    df   MS    F\nBetween   266   ..   133   ..\nWithin    ..    ..   ..\nTotal     926   35</pre>', [/^Followingis.*926.*thentheSumofSquareswithin/, /then the Sum/], [/^Followingis.*926.*themeanSquareswithin/, /the mean Squares within/], [/^Followingis.*926.*thevalueoftheteststatistic/, /the value of the test/], [/^Followingis.*926.*thenumberoftreatmentsis2/, /the number of treatments/]))}`),

        page(html`${exam(sq('r-24b', [2], 'The same table: SSB = 266, MSB = 133, SST = 926, total df = 35.', [/^Followingis.*926.*thetotalsamplesize/, /the total sample size/], [/^Followingis.*926.*thenullhypothesis.*respectively/, /the null hypothesis/], [/^Followingis.*926.*ifthecriticalvalue/, /if the critical value/]))}
          <${Reveal} id="b-24" label=${t('Show the whole solution', 'ورّيني الحل كله')}>${ex(null, [texd`k-1=\frac{266}{133}=2,\quad n-k=35-2=33`, texd`SSW=926-266=660`, texd`MSW=\frac{660}{33}=20,\quad F=\frac{133}{20}=6.65`], true)}</${Reveal}>`),

        page(html`${exam(sq('r-22', [2], 'Following is a partial ANOVA table<pre>Source    SS    df   MS    F\nBetween   250   ..   125   3.35\nWithin    ..    12   ..\nTotal     ..    14</pre>', [/^Followingis.*250.*TheSumofSquareswithin/, /The Sum of Squares within/], [/^Followingis.*250.*ThemeanSquareswithin/, /The mean Squares within/], [/^Followingis.*250.*Ifthecriticalvalue/, /If the critical value/]))}
          <${Reveal} id="b-22" label=${t('Hint: start from F', 'تلميح: ابدأ من F')}>${ex(null, [texd`MSW=\frac{MSB}{F}=\frac{125}{3.35}=37.3`, texd`SSW=37.3\times12\approx448`])}</${Reveal}>`),

        page(html`
          <${H2}>${t('Sheet 2, Question 3 (14 points)', 'شيت 2، سؤال 3 (14 درجة)')}</${H2}>
          ${S('<b>Given:</b> between df = 3, MSW = 0.243, SST = 12.965, total df = 31. Critical value 3.28 at 0.05.', '<b>المعطى:</b> الـ df بتاعة between بـ 3، و MSW بـ 0.243، و SST بـ 12.965، والـ df الإجمالي 31. والحرجة 3.28 عند 0.05.')}
          ${ex(t('In this order', 'بالترتيب ده'), [texd`n-k=31-3=28`, texd`SSW=0.243\times28=6.804`, texd`SSB=12.965-6.804=6.161`, texd`MSB=\frac{6.161}{3}=2.0537`, texd`F=\frac{2.0537}{0.243}=8.45`], true)}
          <${TB} num=${true} cols="1.1fr 1.25fr .6fr 1.1fr .7fr" rows=${[['Source', 'SS', 'df', 'MS', 'F'], ['Between', '6.161', 3, '2.0537', '8.45'], ['Within', '6.804', 28, '0.243', ''], ['Total', '12.965', 31, '', '']]} />
          <${Hand}>${t('Here you multiply before you can subtract.', 'هنا لازم تضرب قبل ما تعرف تطرح.')}</${Hand}>`, t('Sheet 2 Question 3', 'شيت 2 سؤال 3')),

        page(html`
          <${H2}>${t('Now write the answers', 'دلوقتي اكتب الإجابات')}</${H2}>
          ${ex(t('A. Hypotheses', 'أ. الفرضين'), [t(tex`k=3+1=4` + ', so', 'عندنا ' + tex`k=3+1=4` + ' يبقى:'), texd`H_0:\mu_1=\mu_2=\mu_3=\mu_4`, t(tex`H_1` + ': all four population means are not equal.', 'والبديل ' + tex`H_1` + ': <bdi dir="ltr">all four population means are not equal</bdi>.')], true)}
          ${ex(t('B. Conclusion', 'ب. القرار'), [t(tex`8.45>3.28` + ': F falls in the rejection region, <b>reject ' + tex`H_0` + '</b>.', 'عندنا ' + tex`8.45>3.28` + ' يبقى F في منطقة الرفض: <b>نرفض ' + tex`H_0` + '</b>.')], true)}
          ${watch('<b>About 3.28:</b> the sheet gives it, so use it. The exact F table value for df 3 and 28 at 0.05 is <b>2.95</b>. Same decision: 8.45 is greater than both ‡.', '<b>عن الـ 3.28:</b> الشيت مديها، فاستخدمها. لكن قيمة الجدول بالظبط عند 3 و 28 ومستوى 0.05 هي <b>2.95</b>. القرار واحد، لأن 8.45 أكبر من الاتنين ‡.')}`),

        page(html`
          <${H2}>${t('Backwards from F', 'بالعكس من F')}</${H2}>
          ${ex(t('Our example ‡: MSB = 60, F = 4, within df = 15', 'مثال من عندنا ‡'), [t('Find SSW.', 'المعطى MSB بـ 60 و F بـ 4 و df بتاعة within بـ 15. هات SSW.'), texd`MSW=\frac{MSB}{F}=\frac{60}{4}=15`, texd`SSW=15\times15=225`], true)}
          <${Box} kind="exam" title=${t('Practice questions (ours)', 'أسئلة تدريب من عندنا')}>${own('o-1', [4, 4], /^InapartialANOVAtable,MSB=60/, /^AnANOVAhas4treatments/)}</${Box}>`),

        page(html`<${Box} kind="exam" title=${t('Practice questions (ours)', 'أسئلة تدريب من عندنا')}>${own('o-2', [4, 2], /^Threesamplesof5valueseach/, /^Fivegroupsof6students/)}</${Box}>
          <${Talk} who="lens">${X('Write k and n on the paper <b>first</b>. Every df comes from these two.', 'اكتب k و n على الورقة <b>الأول</b>. كل الـ df بتطلع منهم.')}</${Talk}>`),

        page(html`
          <${H1}>${t('Four ways to lose the marks', 'أربع طرق تضيّع بيها الدرجة')}</${H1}>
          <${Box} kind="watch"><${UL} items=${A ? ['<b>تكتب k بتساوي الـ df بتاعة between.</b> لو الـ df بـ 2 يبقى فيه <b>3</b> treatments.', '<b>تقسم SSW على ' + tex`n-1` + ' أو على k.</b> صف within بتاعه ' + tex`n-k` + '.', '<b>تقلب الكسر</b> وتكتب ' + tex`MSW/MSB` + '. اللي «بين» دايمًا فوق.', '<b>تعكس القرار.</b> الـ F <b>الكبيرة</b> بترفض ' + tex`H_0` + '، والصغيرة لأ.'] : ['<b>Writing k = the between df.</b> If the between df is 2, there are <b>3</b> treatments.', '<b>Dividing SSW by ' + tex`n-1` + ' or by k.</b> The within row uses ' + tex`n-k` + '.', '<b>Turning the fraction over</b>, ' + tex`MSW/MSB` + '. Between is always on top.', '<b>Reversing the decision.</b> A <b>large</b> F rejects ' + tex`H_0` + '; a small F does not.']} /></${Box}>
          <${Box} kind="pencil">${S('A student writes: ' + tex`F=\frac{9.2667}{29.2667}=0.32` + '. Which mistake is it?', 'طالب كتب: ' + tex`F=\frac{9.2667}{29.2667}=0.32` + '. دي أنهي غلطة؟')}<${Reveal} id="b-inv">${S('Number 3: the fraction is upside down. The right F is 3.16.', 'التالتة: الكسر مقلوب. والصح 3.16.')}</${Reveal}></${Box}>`, t('Common mistakes', 'الغلطات المشهورة')),

        page(html`
          <${H2}>${t('Lecture 9 beside Lecture 10', 'محاضرة 9 جنب محاضرة 10')}</${H2}>
          <${TB} cols=".95fr 1fr 1fr" rows=${[['', t('z or t', 'اختبار z أو t'), 'ANOVA'], [t('Tests', 'بيختبر'), t('one mean (or one proportion)', 'متوسط واحد (أو نسبة)'), t('three or more means', '3 متوسطات أو أكتر')], [t('Statistic', 'القانون'), tex`\frac{\bar{x}-\mu}{s/\sqrt{n}}`, tex`\frac{MSB}{MSW}`], [t('Negative?', 'ينفع سالب؟'), t('yes', 'أيوه'), t('no', 'لأ')], [t('Tails', 'الناحية'), t('left, right or two', 'شمال أو يمين أو الاتنين'), t('always right', 'دايمًا يمين')], ['df', t('t: ' + tex`n-1`, 'في t: ' + tex`n-1`), t(tex`k-1` + ' and ' + tex`n-k`, 'رقمين: ' + tex`k-1` + ' و ' + tex`n-k`)]]} />
          ${S('<b>The five steps are the same.</b> Only the distribution, the statistic and the table change.', '<b>الخمس خطوات هي هي.</b> اللي بيتغير هو التوزيع والقانون والجدول بس.')}`),

        page(html`<${Box} kind="pencil" title=${t('Lecture 9 or ANOVA?', 'محاضرة 9 ولا ANOVA؟')}><${Sort} id="s-910" bins=${[['z / t', t('Lecture 9', 'محاضرة 9')], ['F', 'ANOVA']]} items=${A ? [['البطاريات بتعيش 65 شهر على الأقل؟', 0], ['3 ماكينات متوسطهم واحد؟', 1], ['المحسوبة ممكن تطلع سالبة', 0], ['فيه رقمين درجات حرية', 1], ['الـ ' + tex`\alpha` + ' ممكن تتقسم على 2', 0], ['دايمًا right-tailed', 1], ['نسبة الشرايح التالفة أكتر من 4%؟', 0]] : [['Do the batteries live at least 65 months?', 0], ['Do 3 machines have the same mean?', 1], ['The statistic can be negative', 0], ['There are two numbers of df', 1], [tex`\alpha` + ' may be divided by 2', 0], ['Always right-tailed', 1], ['Are more than 4% of the chips defective?', 0]]} /></${Box}>
          <${Hand}>${t('One sample: Lecture 9. Three or more: here.', 'عينة واحدة: محاضرة 9. تلاتة أو أكتر: هنا.')}</${Hand}>`),

        page(html`
          <${Bullets} items=${A ? ['الـ ANOVA بيختبر تساوي <b>3 متوسطات أو أكتر</b> في اختبار واحد، و one-way يعني عامل واحد.', 'البديل: <b>واحد على الأقل</b> مختلف ‡.', 'الـ ' + tex`F=MSB/MSW` + ': بين على جوه.', 'توزيع F: continuous، skewed to the right، nonnegative، ورقمين df.', 'الاختبار <b>دايمًا يمين</b>، و ' + tex`\alpha` + ' ما بتتقسمش.', 'الشروط: normal، ونفس الـ variance، وعينات عشوائية مستقلة.', 'القوس نفسه في SSB و SSW: احسبه مرة.', 'الـ df: ' + tex`k-1` + ' و ' + tex`n-k` + ' و ' + tex`n-1` + '.', 'الـ SS والـ df بيتجمعوا، والـ MS لأ.', 'عدد المجموعات هو df بتاعة between <b>زائد 1</b>، و n هي الإجمالي <b>زائد 1</b>.'] : ['ANOVA tests that <b>three or more means</b> are equal, in one test. One-way = one factor.', tex`H_1` + ': <b>at least one</b> mean is different ‡.', tex`F=MSB/MSW` + ': between over within.', 'The F distribution: continuous, skewed to the right, nonnegative, two numbers of df.', 'The test is <b>always right-tailed</b>; ' + tex`\alpha` + ' is not divided.', 'Assumptions: normal, same variance, random and independent samples.', 'The bracket is the same in SSB and SSW: calculate it once.', 'df: ' + tex`k-1` + ', ' + tex`n-k` + ', ' + tex`n-1` + '.', 'SS and df add up. Mean squares do not.', 'Treatments = between df <b>+ 1</b>; n = total df <b>+ 1</b>.']} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('You can fill any ANOVA table', 'أي جدول ANOVA بقى لعبة')}</${H1}>
            <${P}>${t('And the machines? Do not pay more for number 2 yet.', 'والماكينات؟ ما تدفعش زيادة في التانية لسه.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [10], t: Date.now() } }}>${t('Take the Lecture 10 quiz', 'حل كويز المحاضرة 10')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 10, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 10, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
