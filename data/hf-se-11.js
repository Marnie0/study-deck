// Head First chapter for Software Engineering Lecture 11 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Metrics, function points, estimation, Putnam, COCOMO, SEL and Walston-Felix, program complexity, planning. The exam problems are solved together with the reader, step by step (Work).
// Every result on these pages is computed here from the given numbers; examples marked "ours" and the analogies are ours, the rest comes from the lecture's notes.
(function () {
  const H = window.HF; H.chapters.se = H.chapters.se || {};
  const { html, T } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-se11')) {
    const s = document.createElement('style'); s.id = 'hf-css-se11';
    s.textContent = `
.hfb .hf-se11-ex{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 10px 6px; background:var(--paper); } .hfb .hf-se11-ex.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 26%, transparent); }
.hfb .hf-se11-ex > b.t{ display:block; font:800 13.5px/1.25 var(--body); color:var(--hf-k); margin-bottom:2px; }
.hfb .hf-se11-ex > p{ margin:0; font-size:14px; line-height:1.4; color:var(--ink); } .hf-ar .hf-se11-ex > p, .hf-ar .hf-se11-ex > b.t{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-se11-ln{ direction:ltr; text-align:left; font:600 13px/1.5 var(--mono); color:var(--ink); font-variant-ligatures:none; } .hfb .hf-se11-ln > div{ white-space:nowrap; } .hfb .hf-se11-ln sup, .hfb .hf-se11-wk sup{ font-size:.76em; line-height:0; }
.hfb .hf-se11-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; } .hfb .hf-se11-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); display:flex; align-items:center; }
.hfb .hf-se11-tb > span.h{ font:800 13px/1.25 var(--body); background:var(--hf-line); color:var(--paper); } .hfb .hf-se11-tb > span.k{ background:var(--hf-grey); font-weight:600; } .hf-ar .hf-se11-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; } .hfb .hf-se11-tb.n > span:not(.k){ justify-content:center; } .hfb .hf-se11-tb.n{ direction:ltr; } .hfb .hf-se11-tb.sm > span{ font-size:13px; line-height:1.3; padding:3px 7px; }
.hfb .hf-se11-ol{ display:grid; gap:4px; margin:0; padding:0; list-style:none; } .hfb .hf-se11-ol li{ position:relative; padding-left:27px; font-size:14px; line-height:1.36; color:var(--ink); }
.hfb .hf-se11-ol li > i{ position:absolute; left:0; top:0; width:20px; height:20px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/20px var(--body); text-align:center; }
.hf-ar .hf-se11-ol li{ padding-left:0; padding-right:27px; line-height:1.55; font-family:"IBM Plex Sans Arabic", var(--body); } .hf-ar .hf-se11-ol li > i{ left:auto; right:0; top:1px; }
.hfb .hf-se11-rp{ display:grid; gap:6px; direction:ltr; } .hfb .hf-se11-rp .q{ margin:0; font:600 13.8px/1.33 var(--body); color:var(--ink); } .hfb .hf-se11-rp .q small{ font:600 12.5px/1 var(--body); color:var(--graphite); }
.hfb .hf-se11-rp .os{ display:grid; gap:4px; margin-top:3px; } .hfb .hf-se11-rp .tf{ display:grid; grid-template-columns:minmax(0,1fr) 112px; gap:8px; align-items:center; } .hfb .hf-se11-rp .tf .os{ margin:0; }
.hfb .hf-se11-rp .os button{ font:600 13.3px/1.18 var(--body); min-height:32px; padding:3px 4px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:center; }
.hfb .hf-se11-rp .os button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); } .hfb .hf-se11-rp .os button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 11%, var(--paper)); }
.hfb .hf-se11-rp .w{ margin:0; min-height:50px; border-left:3px solid var(--hf-k); padding-left:9px; font-size:13.5px; line-height:1.34; color:var(--ink); } .hf-ar .hf-se11-rp .w[dir=rtl]{ border-left:0; padding-left:0; border-right:3px solid var(--hf-k); padding-right:9px; font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.52; }
.hfb .hf-se11-qt{ margin:0 0 6px; direction:ltr; text-align:left; font:600 13.5px/1.34 var(--body); color:var(--ink); }
.hfb .hf-se11-wk{ display:grid; gap:4px; } .hfb .hf-se11-wk .dn{ direction:ltr; display:flex; flex-wrap:wrap; gap:0 8px; justify-content:space-between; font:600 13.3px/1.35 var(--body); color:var(--ink); padding:3px 8px; border-radius:6px; background:color-mix(in srgb, var(--ok) 12%, var(--paper)); } .hfb .hf-se11-wk .dn b{ margin-left:auto; font-weight:800; white-space:nowrap; }
.hfb .hf-se11-wk .nw{ border:1.6px dashed var(--hf-k); border-radius:8px; padding:6px 8px; } .hfb .hf-se11-wk .nw > p{ margin:0 0 5px; font-size:13.8px; line-height:1.36; color:var(--ink); } .hf-ar .hf-se11-wk .nw > p{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-se11-wk .rw{ display:flex; gap:6px; align-items:center; } .hfb .hf-se11-wk .rw input{ flex:1 1 60px; min-width:0; width:60px; height:34px; box-sizing:border-box; direction:ltr; text-align:center; font:700 15px/1 var(--mono); border:1.5px solid var(--hf-line); border-radius:6px; background:var(--paper); color:var(--ink); } .hfb .hf-se11-wk .rw .hf-btn{ padding:8px 9px; }
.hfb .hf-se11-wk .nw > p.m{ margin:5px 0 0; color:var(--hf-red); font-weight:600; } .hfb .hf-se11-wk .left{ margin:0; font-size:13px; color:var(--graphite); }
.hfb .hf-se11-bt{ direction:ltr; display:grid; grid-template-columns:repeat(20, 1fr); gap:4px; text-align:center; font:700 13px/1.25 var(--body); color:var(--ink); } .hfb .hf-se11-bt > div{ border:1.6px solid var(--hf-line); border-radius:7px; padding:6px 2px; background:var(--paper); } .hfb .hf-se11-bt > div.k{ background:color-mix(in srgb, var(--hf-k) 24%, var(--paper)); } .hfb .hf-se11-bt small{ display:block; font:600 12.5px/1.2 var(--body); }
`;
    document.head.appendChild(s);
  }

  /* ── the arithmetic of the lecture ── */
  const f2 = v => v.toFixed(2), rd = (v, d = 2) => String(Math.round(v * 10 ** d) / 10 ** d), up = s => '<sup>' + s + '</sup>';
  const CO = { o: ['Organic', '2.4', '1.05', '0.38'], s: ['Semi-detached', '3.0', '1.12', '0.35'], e: ['Embedded', '3.6', '1.20', '0.32'] };
  const coco = (m, k) => { const [, a, b, d] = CO[m], E = +a * k ** +b, D = 2.5 * E ** +d; return { a, b, d, E, D, P: E / D, R: k * 1000 / E }; };
  const SW = { sel: ['SEL', 1.4, .93, 4.6, .26], wf: ['Walston-Felix', 5.2, .91, 4.1, .36] };
  const PRJ = [['aaa-01', 24, 168, 12.1, 365, 29, 3], ['ccc-04', 62, 440, 27.2, 1224, 86, 5], ['fff-03', 43, 314, 20.2, 1050, 64, 6]];
  const FPW = [['User inputs', 3, 4, 6], ['User outputs', 4, 5, 7], ['User inquiries', 3, 4, 6], ['Files', 7, 10, 15], ['External interfaces', 5, 7, 10]];

  const strip = s => String(s).replace(/<[^>]+>/g, '');
  const noref = s => String(s).replace(/\s*\(L\d[^()]*\)/g, '');
  const Ln = ({ l }) => html`<div className="hf-se11-ln hf-in">${l.map((x, i) => html`<div key=${i} dangerouslySetInnerHTML=${{ __html: x }}></div>`)}</div>`;
  const Ex = ({ t, k, children }) => html`<div className=${'hf-se11-ex hf-in' + (k ? ' k' : '')}>${t && html`<b className="t">${T(t)}</b>`}${[].concat(children).filter(Boolean).map((x, i) => typeof x === 'string' ? html`<p key=${i}>${T(x)}</p>` : html`<div key=${i}>${x}</div>`)}</div>`;
  const TB = ({ cols, rows, head = true, num, sm }) => html`<div className=${'hf-se11-tb hf-in' + (num ? ' n' : '') + (sm ? ' sm' : '')} style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
  const OL = ({ items, from = 1 }) => html`<ol className="hf-se11-ol hf-in">${items.map((x, i) => html`<li key=${i}><i>${from + i}</i>${T(x)}</li>`)}</ol>`;

  // several short questions of the doctors on one page: every one is answered on its own, and the reason of the last tap is shown below
  function Rapid({ id, qs, cols }) {
    const ar = useAr(), [p, setP] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null);
    const why = last == null ? null : ar && qs[last][1] ? qs[last][1][p[last]] : qs[last][0].o[p[last]][1];
    return html`<div className="hf-se11-rp hf-in">${qs.map(([q], i) => html`<div key=${i} className=${q.o.length === 2 ? 'tf' : ''}><p className="q">${T((i + 1) + '. ' + q.q)} <small>${q.src ? strip(q.src).replace(/Exam /g, '').replace('Sheet: exercises', 'Sheet') : ''}</small></p>
        <div className="os" style=${{ gridTemplateColumns: `repeat(${q.o.length === 2 ? 2 : cols[i]}, minmax(0,1fr))` }}>${q.o.map((o, j) => html`<button key=${j} className=${p[i] == null ? '' : j === q.a ? 'ok' : j === p[i] ? 'no' : ''} aria-pressed=${String(p[i] === j)} onClick=${() => { if (p[i] == null) setP(Object.assign({}, p, { [i]: j })); setLast(i); }}>${T(o[0])}</button>`)}</div></div>`)}
      <p className="w" dir=${ar ? 'rtl' : 'ltr'}>${why ? T((ar ? 'سؤال ' : 'Question ') + (last + 1) + ': ' + noref(why)) : ar ? 'اختار إجابة، والسبب هيظهر هنا.' : 'Pick an answer and the reason appears here.'}</p></div>`;
  }

  // a problem solved with the reader: type the next number (1% off is fine, because people round) or ask for it; solved lines stay on the page
  // step: { ask: [en, ar], l: the line as written in the exam, v: its value, u: unit, d: decimals, tol }
  function Work({ id, steps, done }) {
    const ar = useAr(), [st, set] = H.K.useSlot(id, { n: 0, v: '', m: 0 }), s = steps[st.n], out = q => (q.d != null ? q.v.toFixed(q.d) : f2(q.v)) + (q.u ? ' ' + q.u : '');
    const next = () => set({ n: st.n + 1, v: '', m: 0 });
    const check = () => { const x = String(st.v).replace(/[,\s$]/g, ''), ok = /^\d+(\.\d+)?$/.test(x) && Math.abs(+x - s.v) <= (s.tol || Math.max(Math.abs(s.v) * .01, .006)); if (ok) next(); else set({ n: st.n, v: st.v, m: 1 }); };
    return html`<div className="hf-se11-wk hf-in">${steps.slice(0, st.n).map((q, i) => html`<div key=${i} className="dn"><span dangerouslySetInnerHTML=${{ __html: q.l }}></span><b>= ${out(q)}</b></div>`)}
      ${s ? html`<div className="nw"><p>${T(s.ask[ar ? 1 : 0])}</p><div className="rw"><input type="text" inputMode="decimal" value=${st.v} aria-label=${ar ? 'إجابتك' : 'Your answer'} onInput=${e => set({ n: st.n, v: e.target.value, m: 0 })} onChange=${() => {}} onKeyDown=${e => { if (e.key === 'Enter') check(); }} />
          <button className="hf-btn solid" disabled=${!st.v} onClick=${check}>${ar ? 'صحّح' : 'Check'}</button><button className="hf-btn" onClick=${next}>${ar ? 'ورّيني' : 'Show me'}</button></div>
          ${st.m ? html`<p className="m">${ar ? 'لسه. راجع الأقواس والثوابت.' : 'Not yet. Check the brackets and the constants.'}</p>` : null}</div>
        <p className="left">${ar ? T(`خطوة ${st.n + 1} من ${steps.length}`) : `Step ${st.n + 1} of ${steps.length}`}</p>`
      : html`<div className="hf-row"><span className="hf-score">${T(done)}</span><button className="hf-btn" onClick=${() => set({ n: 0, v: '', m: 0 })}>${ar ? 'من الأول' : 'Again'}</button></div>`}</div>`;
  }
  // the three lines of a COCOMO answer; 4 = productivity too, 0 = start from LOC
  const coSteps = (m, k, { loc, prod, tag = '' } = {}) => { const r = coco(m, k), nm = CO[m][0];
    return [loc && { ask: [`Lines to KLOC: ${loc.toLocaleString('en-US')} / 1000 = ?`, `حوّل السطور لـ KLOC: اقسم ${loc} على 1000.`], l: `KLOC = ${loc} / 1000`, v: k, d: String(k).includes('.') ? 1 : 0 },
      { ask: [`<b>Effort</b>, ${nm.toLowerCase()}: a = ${r.a}, b = ${r.b}.`, `الـ <b>effort</b> بثوابت الـ ${nm.toLowerCase()}: <bdi dir="ltr">a = ${r.a}, b = ${r.b}</bdi>`], l: `E = ${r.a} × (${k})${up(r.b)}`, v: r.E, u: 'PM' },
      { ask: [`<b>Time</b>: 2.5 × (E)${up(r.d)}, with E = ${f2(r.E)}.`, `الـ <b>time</b>: <bdi dir="ltr">2.5 × (E)${up(r.d)}</bdi> والـ E هي ${f2(r.E)}.`], l: `T = 2.5 × (${f2(r.E)})${up(r.d)}`, v: r.D, u: 'months' },
      { ask: [`<b>Persons</b> = E / T.`, `عدد <b>الأشخاص</b>: الـ E على الـ T.`], l: `P = ${f2(r.E)} / ${f2(r.D)}`, v: r.P, u: 'persons' },
      prod && { ask: [`<b>Productivity</b> = LOC / E.`, `الـ <b>productivity</b>: السطور على الـ effort (هنا LOC مش KLOC).`], l: `LOC / E = ${Math.round(k * 1000)} / ${f2(r.E)}`, v: r.R, d: 1, u: 'LOC/PM' }].filter(Boolean); };

  H.chapters.se[11] = {
    title: 'Metrics, Estimation and COCOMO', kicker: 'Chapter 11', run: 'how big, how long, how many',
    ar: { title: 'المقاييس والتقدير و COCOMO', kicker: 'الفصل 11', run: 'قد إيه، في كام شهر، بكام شخص' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Fig, Sort, Match, MCQ, Grow, Gap, Go } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 11), arQ = ((window.AR && window.AR.se && window.AR.se.lectures && window.AR.se.lectures[11]) || {}).quiz || [];
      const norm = s => strip(s).replace(/\s+/g, ' ');
      const get = re => { const i = lec.quiz.findIndex(x => x.src && re.test(norm(x.q))), q = lec.quiz[i]; return q ? [Object.assign({}, q, { o: q.o.map(o => [o[0], noref(o[1])]) }), arQ[i] && arQ[i].map(noref)] : null; };   // only questions the doctors asked (they have a source)
      const mq = (id, re) => { const g = get(re); return g && html`<${MCQ} id=${id} q=${g[0]} why=${g[1]} />`; };
      const rq = (id, cols, ...res) => html`<${Rapid} id=${id} cols=${cols} qs=${res.map(r => get(r)).filter(Boolean)} />`;
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<p className="hf-p small">${X(en, ar)}</p>`;
      const ex = (tt, lines, k) => html`<${Ex} t=${tt} k=${k}>${lines}</${Ex}>`;
      const ln = (...l) => html`<${Ln} l=${l} />`;
      const exam = (el, title) => html`<${Box} kind="exam" title=${title}>${el}</${Box}>`;
      const qt = s => html`<p className="hf-se11-qt" lang="en">${T(s)}</p>`;
      const work = (id, steps, done) => html`<${Work} id=${id} steps=${steps} done=${done} />`;
      const b = s => '<bdi dir="ltr">' + s + '</bdi>';
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('A customer describes a program and asks: "How long, and how many people?" You have not written one line yet. What would you need to know before you answer?', 'عميل بيوصفلك برنامج ويسألك: "هياخد قد إيه وكام واحد؟" وإنت لسه ماكتبتش ولا سطر. محتاج تعرف إيه قبل ما ترد؟')}</${Box}>
          <${P} small=${true}>${X('Two things: <b>how big</b> it is, and <b>how fast you worked in the past</b>. This chapter turns those two into months and people.', 'حاجتين: <b>حجمه قد إيه</b>، وإنت <b>كنت بتشتغل بسرعة إيه قبل كده</b>. الفصل ده بيحولهم لشهور وأشخاص.')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Solve with us:</b> type each number. 1% off is accepted, because you may round.', '<b>حل معانا:</b> اكتب كل رقم بنفسك. فرق 1% مقبول عشان التقريب.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('A slip in the source, corrected, or a small addition of ours.', 'غلطة في المصدر واتصلّحت، أو إضافة صغيرة من عندنا.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('Get a calculator with a power key.', 'هات آلة حاسبة فيها زرار الأُس.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">11</span><span className="t">${A ? html`الفصل الحداشر<br/>المقاييس والتقدير` : html`Chapter eleven<br/>Metrics and estimation`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('How big, how long, how many?', 'قد إيه؟ وفي كام شهر؟ وبكام شخص؟')}</${H1}></div>
          <${Talk} who="cust">${X('I need a price today.', 'عايز السعر النهارده.')}</${Talk}>
          <${Talk} who="mgr" flip=${true}>${X('Give me the size in KLOC and I will give you the effort, the months and the team.', 'اديني الحجم بالـ KLOC وأنا أديك الجهد والشهور وعدد الفريق.')}</${Talk}>
          <${P}>${X('First we <b>measure</b> (metrics, function points). Then we <b>estimate</b> (LOC, FP, Putnam, <b>COCOMO</b>, SEL, Walston-Felix). Then we <b>plan</b>.', 'الأول <b>نقيس</b> (المقاييس والـ function points). وبعدين <b>نقدّر</b> (بالـ LOC والـ FP و Putnam و <b>COCOMO</b> و SEL). وبعدين <b>نخطط</b>.')}</${P}>
          <${Hand} arrow="right">${t('COCOMO is in each of the last 4 papers we have!', 'مسألة COCOMO في كل واحد من آخر 4 امتحانات معانا!')}</${Hand}>`),

        page(html`
          <${H1}>${t('The first layer', 'أول layer')}</${H1}>
          <${Def}>${X('<b>Software project management is the first layer of the software engineering process.</b> A layer, not a step: it <b>overlays the entire development from beginning to end</b>.', 'إدارة المشروع هي <b>أول layer</b> في الـ software engineering process. وسميناها layer مش خطوة لأنها <b>مغطية التطوير كله من أوله لآخره</b>.')}</${Def}>
          <${P} small=${true}>${X('It <b>begins</b> before technical work starts, <b>continues</b> as the software evolves from concept to reality, and <b>culminates</b> only when the software is retired. For a successful project we must understand:', 'بتبدأ <b>قبل الشغل التقني</b>، وتكمل والفكرة بتبقى حقيقة، وماتخلصش غير لما السوفتوير <b>يتقاعد</b>. وعشان المشروع ينجح لازم نفهم:')}</${P}>
          <${OL} items=${A ? ['الـ <b>scope</b>: الشغل المطلوب', 'الـ <b>risks</b>: المخاطر', 'الـ <b>resources</b>: الموارد', 'الـ <b>tasks</b>: المهام', 'الـ <b>milestones</b>: نقط المتابعة', 'الـ <b>effort (cost)</b>: الجهد', 'الـ <b>schedule</b>: الجدول الزمني'] : ['the <b>scope</b> of work to be done', 'the <b>risks</b> to be incurred', 'the <b>resources</b> to be required', 'the <b>tasks</b> to be accomplished', 'the <b>milestones</b> to be tracked', 'the <b>effort (cost)</b> to be expended', 'the <b>schedule</b> to be followed']} />
          <${Hand}>${t('"Describe a successful software project": these seven, 5 marks.', 'سؤال "Describe a successful software project" هو السبعة دول، بـ 5 درجات.')}</${Hand}>`, t('Project management', 'إدارة المشروع')),

        page(html`${exam(rq('r-layer', [1, 1], /^Software project management is the second layer/, /^In order to conduct a successful software project/), t('From past exams and the revision sheet', 'من الامتحانات وشيت المراجعة'))}
          <${Hand}>${t('The papers change one word: first becomes second.', 'الامتحان بيغير كلمة واحدة: first تبقى second.')}</${Hand}>`),

        page(html`
          <${H1}>${t('Why look at old projects?', 'ليه نبص على المشاريع القديمة؟')}</${H1}>
          <${Def}>${X('<b>Software metrics</b>: a <b>broad range of measures for computer software</b>. (The slide prints "board range" ‡.) Measurement is fundamental to any engineering discipline.', 'الـ <b>software metrics</b>: مجموعة <b>واسعة</b> من المقاييس للسوفتوير (السلايد كاتبة board والصح broad ‡). والقياس أساس أي هندسة.')}</${Def}>
          <${TB} head=${false} cols="auto 1fr" rows=${[['productivity', t('development <b>output</b> as a function of the <b>effort</b> applied', 'طلعنا قد إيه <b>مقابل الجهد</b>')], ['quality', t('the <b>fitness for use</b> of that output', 'اللي طلع <b>صالح للاستخدام</b> قد إيه')]]} />
          <${P} small=${true}>${X('For planning and estimating, <b>our interest is historical</b>. Four questions:', 'وإحنا بنخطط ونقدّر، اللي يهمنا هو <b>التاريخ</b>. أربع أسئلة:')}</${P}>
          <${OL} items=${A ? ['الـ productivity كانت قد إيه في المشاريع اللي فاتت؟', 'والـ quality كانت عاملة إزاي؟', 'إزاي ننقل البيانات القديمة لدلوقتي؟', 'إزاي ده يخلي التخطيط والتقدير أدق؟'] : ['What was the productivity on past projects?', 'What was the quality of the software produced?', 'How can past data be extrapolated to the present?', 'How can it help us plan and estimate more accurately?']} />`, t('Software metrics', 'الـ metrics')),

        page(html`
          <${H2}>${t('Five reasons to measure', 'خمس أسباب للقياس')}</${H2}>
          <${OL} items=${A ? ['نعرف <b>جودة</b> المنتج.', 'نقيّم <b>إنتاجية الناس</b> اللي بتنتجه.', 'نقيّم <b>فايدة</b> الطرق والأدوات الجديدة.', 'نعمل <b>baseline</b> نقدّر على أساسه.', 'نبرر طلب <b>أدوات جديدة أو تدريب</b>.'] : ['To <b>indicate the quality</b> of the product.', 'To <b>assess the productivity of the people</b> who produce.', 'To <b>assess the benefits</b> of new methods and tools.', 'To <b>form a baseline for estimation</b>.', 'To <b>help justify requests</b> for new tools or training.']} />
          <${H2}>${t('Two ways to know a number', 'طريقتين تعرف بيهم الرقم')}</${H2}>
          <${Talk} who="dev">${X('Lines of code? I just count them.', 'عدد السطور؟ بعدّها وخلاص.')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('That is a <b>direct</b> measure. Now count "maintainability" for me.', 'ده مقياس <b>direct</b>. طب عدّلي الـ maintainability كده.')}</${Talk}>
          <${P} small=${true}>${X('You cannot. An <b>indirect</b> measure is <b>worked out from other measures</b>.', 'مش هتعرف. الـ <b>indirect</b> <b>بنستنتجه من مقاييس تانية</b>.')}</${P}>`),

        page(html`
          <${H1}>${t('Direct or indirect?', 'مباشر ولا غير مباشر؟')}</${H1}>
          <${TB} cols="70px 1fr 1fr" rows=${[['', 'Direct', 'Indirect'], [t('process', 'process'), '<b>cost</b> and <b>effort</b> applied', t('no list on the slide', 'السلايد مش كاتبة قايمة')], ['product', 'LOC produced<br>execution speed<br>memory size<br>defects reported over some set period of time', 'functionality<br>quality<br>complexity<br>efficiency<br>maintainability<br>many other "abilities"']]} />
          <${Box} kind="watch">${S('The exam loves the pair <b>cost, effort</b>: both are <b>direct</b> measures of the process. <b>Reliability</b> is not printed on the slide, but it is one of the "abilities" ‡: indirect.', 'الامتحان بيحب <b>الـ cost والـ effort</b>: الاتنين <b>direct</b> للـ process. والـ <b>reliability</b> مش مكتوبة في السلايد، بس هي من الـ "abilities" ‡ يعني indirect.')}</${Box}>
          <${Hand}>${t('Can you count it today? Direct.', 'تقدر تعدّه النهارده؟ يبقى direct.')}</${Hand}>`, t('Direct and indirect measures', 'الـ direct والـ indirect')),

        page(html`
          <${Box} kind="pencil">${S('<b>DP</b> = direct, of the process. <b>DR</b> = direct, of the product. <b>IN</b> = indirect.', 'الـ <b>DP</b> يعني direct للـ process، والـ <b>DR</b> يعني direct للـ product، والـ <b>IN</b> يعني indirect.')}
          <${Gap} h=${6} /><${Sort} id="s-dir" bins=${[['DP', 'direct, process'], ['DR', 'direct, product'], ['IN', 'indirect']]} items=${[['execution speed', 1], ['effort applied', 0], ['complexity', 2], ['memory size', 1], ['efficiency', 2], ['cost', 0], ['defects in one year', 1], ['maintainability', 2]]} /></${Box}>`),

        page(html`${exam(rq('r-ind', [2, 2], /is an indirect measure of software development process$/, /^Which of the following is an indirect measure of product$/))}`),

        page(html`
          <${H1}>${t('Sort the metrics, twice', 'قسّم المقاييس مرتين')}</${H1}>
          <${TB} cols="96px 1fr" rows=${[[t('focus on', 'بتركز على'), t('first categorization', 'التقسيمة الأولى')], ['Productivity', t('the <b>output</b> of the process', '<b>ناتج</b> الـ process')], ['Quality', t('how closely software conforms to implicit and explicit <b>customer requirements</b>', 'ماشي مع <b>متطلبات العميل</b> الصريحة والضمنية قد إيه')], ['Technical', t('the <b>character</b> of the software (logical complexity, modularity), not the process', '<b>طبيعة</b> السوفتوير نفسه (complexity و modularity) مش طريقة تطويره')]]} />
          <${TB} cols="96px 1fr" rows=${[[t('collected', 'بتتجمع'), t('second categorization', 'التقسيمة التانية')], ['Size-oriented', t('<b>direct</b> measures of output and quality', 'مقاييس <b>direct</b>')], ['Function-oriented', t('<b>indirect</b> measures', 'مقاييس <b>indirect</b>')], ['Human-oriented', t('how <b>people</b> develop software and how they see the tools and methods', '<b>الناس</b> بتطور إزاي ورأيهم في الأدوات والطرق')]]} />`, t('Metric categories', 'أنواع الـ metrics')),

        page(html`<${Fig} name="se-11-cube" head=${t('Figure 5: tap a face', 'رسمة Figure 5: دوس على أي وش')} />`),

        page(html`${exam(rq('r-tf', [2, 2], /^The Direct measures of the software engineering process/, /^Function-oriented software metrics are direct measures/))}
          <${Dumb} qa=${[[t('Why are function points indirect?', 'ليه الـ function points تعتبر indirect؟'), t('Nobody counts "functionality". We count inputs, outputs, files, and <b>derive</b> it.', 'محدش بيعدّ الـ functionality. بنعدّ inputs و outputs و files و<b>نستنتجها</b>.')]]} />`),

        page(html`
          <${H1}>${t('The project diary', 'دفتر المشاريع')}</${H1}>
          <${P} small=${true}>${X('<b>Size-oriented metrics</b> are direct measures. Keep one row for every finished project (Fig. 6):', 'الـ <b>size-oriented metrics</b> مقاييس direct. اكتب صف لكل مشروع خلص (رسمة 6):')}</${P}>
          <${TB} num=${true} cols="1.25fr .7fr .8fr .9fr .9fr .8fr .75fr" rows=${[['', 'pm', '$K', 'KLOC', 'doc.', 'err.', 'ppl'], ...PRJ.map(r => r.map(String))]} />
          <${P} small=${true}>${X('<b>Read aaa-01:</b> 12.1 KLOC in 24 person-months for $168,000. 365 pages of documentation, 29 errors after release within the first year, 3 people.', '<b>اقرا aaa-01:</b> 12100 سطر في 24 شخص-شهر بـ 168 ألف دولار. ومعاهم 365 صفحة توثيق، و29 خطأ بعد التسليم في أول سنة، و3 أشخاص.')}</${P}>
          <${Box} kind="watch">${S('Effort and cost here cover <b>all</b> the activities: analysis, design, code and test. <b>Not just coding.</b>', 'الـ effort والـ cost هنا لـ <b>كل</b> الأنشطة: تحليل وتصميم وكود واختبار. <b>مش الكود بس.</b>')}</${Box}>
          <${Hand}>${t('aaa-01 wins on productivity, defects and cost.', 'الأول أحسنهم: إنتاجية وأخطاء وتكلفة.')}</${Hand}>`, t('Size-oriented metrics', 'الـ size-oriented')),

        page(html`
          <${H2}>${t('Four divisions', 'أربع قسمات')}</${H2}>
          ${(() => { const [, pm, k, kl, d, e] = PRJ[0]; return html`<${TB} cols="1.05fr 1.25fr .8fr" rows=${[['', t('formula', 'المعادلة'), 'aaa-01'], ['Productivity', 'KLOC / pm', rd(kl / pm, 3)], ['Quality', 'defects / KLOC', f2(e / kl)], ['Cost', '$ / LOC', '$' + f2(k / kl)], ['Documentation', 'pages / KLOC', f2(d / kl)]]} />`; })()}
          <${P} small=${true}>${X('"Quality" counts defects: <b>smaller is better</b>. Now you do <b>ccc-04</b>:', 'رقم الـ quality بيعدّ الأخطاء: <b>الأصغر أحسن</b>. ودلوقتي إنت احسب <b>ccc-04</b>:')}</${P}>
          ${(() => { const [, pm, k, kl, d, e] = PRJ[1]; return work('w-ccc', [
            { ask: ['Productivity: 27.2 KLOC in 62 pm.', 'الـ productivity: ' + b('27.2 KLOC') + ' في 62 شخص-شهر.'], l: `${kl} / ${pm}`, v: kl / pm, d: 3, u: 'KLOC/pm' },
            { ask: ['Quality: 86 errors.', 'الـ quality: عندنا 86 خطأ.'], l: `${e} / ${kl}`, v: e / kl, u: 'defects/KLOC' },
            { ask: ['Cost per LOC: $440,000 for 27,200 lines.', 'تكلفة السطر: 440 ألف دولار على 27200 سطر.'], l: `${k * 1000} / ${kl * 1000}`, v: k / kl, u: '$ per LOC' },
            { ask: ['Documentation: 1224 pages.', 'الـ documentation: عندنا 1224 صفحة.'], l: `${d} / ${kl}`, v: d / kl, u: 'pages/KLOC' }], t('Done!', 'خلصت!')); })()}
          ${(() => { const av = [r => r[3] / r[1], r => r[5] / r[3], r => r[2] / r[3], r => r[4] / r[3]].map(f => PRJ.map(f)), m = a => a.reduce((x, y) => x + y) / 3; return S(`fff-03: ${rd(av[0][2], 3).padEnd(5, '0')}, ${f2(av[1][2])}, $${f2(av[2][2])}, ${f2(av[3][2])}. <b>Averages</b> of the three: ${m(av[0]).toFixed(3)}, ${f2(m(av[1]))}, $${f2(m(av[2]))}, ${f2(m(av[3]))}: the baseline for the next estimate.`, `المشروع التالت: ${b(rd(av[0][2], 3).padEnd(5, '0') + ', ' + f2(av[1][2]) + ', $' + f2(av[2][2]) + ', ' + f2(av[3][2]))}. و<b>متوسط</b> التلاتة ${b(m(av[0]).toFixed(3) + ', ' + f2(m(av[1])) + ', $' + f2(m(av[2])) + ', ' + f2(m(av[3])))} هو الـ baseline.`); })()}`),

        page(html`
          <${H1}>${t('Count what it does', 'عدّ البرنامج بيعمل إيه')}</${H1}>
          <${P} small=${true}>${X('<b>Function-oriented metrics</b> are <b>indirect</b>: not LOC, but "functionality" or "utility". <b>Function points</b> come from an <b>empirical relationship</b>: countable measures of the <b>information domain</b> plus assessments of <b>complexity</b>.', 'الـ <b>function-oriented</b> مقاييس <b>indirect</b>: مش بنعد سطور، بنعد "functionality". والـ <b>function points</b> من علاقة <b>تجريبية</b>: حاجات بتتعد من الـ <b>information domain</b> وتقييم للـ <b>complexity</b>.')}</${P}>
          <${TB} head=${false} cols="82px 1fr" rows=${[['User inputs', t('each input that gives <b>distinct</b> application data', 'كل إدخال بيدي بيانات <b>مختلفة</b>')], ['User outputs', t('reports, screens, error messages. Items <b>inside</b> a report are not counted', 'تقارير وشاشات ورسايل خطأ. البنود <b>جوه</b> التقرير مش بتتعد')], ['User inquiries', t('an on-line input with an <b>immediate</b> on-line response', 'إدخال on-line وراه رد <b>فوري</b>')], ['Files', t('each <b>logical master file</b>: part of a database or a separate file', 'كل <b>logical master file</b>: جزء من database أو ملف لوحده')], ['External interfaces', t('<b>machine-readable</b> interfaces that send information to another system', 'حاجة <b>machine-readable</b> بتنقل بيانات لنظام تاني')]]} />`, t('Function points', 'الـ function points')),

        page(html`
          <${Box} kind="pencil">${S('A library system (our example). What do we count each one as?', 'سيستم مكتبة (مثال من عندنا). كل حاجة فيهم بتتعد إيه؟')}
          <${Gap} h=${6} /><${Match} id="m-fp" left=${[t('add a new book', 'إضافة كتاب جديد'), t('monthly report', 'تقرير الشهر'), t('search by title', 'اكتب العنوان يظهر موجود ولا لأ'), t('members file', 'ملف الأعضاء'), t('tape for the bank', 'شريط بيانات للبنك')]} right=${['Files', 'User inquiries', 'External interfaces', 'User inputs', 'User outputs']} answer=${[3, 4, 1, 0, 2]} /></${Box}>
          <${Box} kind="watch">${S('Do <b>not</b> count an inquiry again as an input. They are separate.', 'الـ inquiry <b>ماتتعدش</b> تاني كـ input: كل نوع بيتعد لوحده.')}</${Box}>`),

        page(html`
          <${H2}>${t('Every count has a weight (Fig. 7)', 'كل عدد وليه وزن (رسمة 7)')}</${H2}>
          <${TB} num=${true} cols="1.7fr 1fr 1fr 1fr" rows=${[['', 'Simple', 'Average', 'Complex'], ...FPW.map(r => [r[0], '× ' + r[1], '× ' + r[2], '× ' + r[3]])]} />
          <${P} small=${true}>${X('Multiply, add the five: that is the <b>count-total</b>. Each organization sets its criteria, yet the choice is <b>somewhat subjective</b>.', 'اضرب واجمع الخمسة، يطلع الـ <b>count-total</b>. كل شركة ليها معاييرها، بس الاختيار فيه <b>رأي شخصي</b>.')}</${P}>
          ${(() => { const n = [20, 12, 10, 4, 2], p = n.map((x, i) => x * FPW[i][2]); return ex(t('Ours, all average: 20, 12, 10, 4, 2', 'مثال من عندنا وكله average: ' + b('20, 12, 10, 4, 2')), [ln(n.map((x, i) => x + '×' + FPW[i][2]).join(' + '), '= ' + p.join(' + '), 'count-total = ' + p.reduce((x, y) => x + y))], true); })()}
          <${Hand}>${t('Files are the expensive ones: 7, 10, 15.', 'أغلى حاجة هي الـ files: 7 و10 و15.')}</${Hand}>`),

        page(html`<${Fig} name="se-11-fpcount" head=${t('Your turn: change counts and weights', 'دورك: غيّر الأعداد والأوزان')} />`),

        page(html`
          <${H1}>${t('From count-total to FP', 'من الـ count-total للـ FP')}</${H1}>
          <${Def}>${ln('FP = count-total', '&nbsp;&nbsp; × (0.65 + 0.01 × SUM(F<sub>i</sub>)) ‡')}${X('F<sub>i</sub>, i = 1 to 14, are the <b>complexity adjustment values</b>: the answers to 14 questions, each from 0 (no influence) to 5 (essential) ‡.', 'الـ F<sub>i</sub> من 1 لـ 14 اسمها <b>complexity adjustment values</b>: إجابات 14 سؤال، وكل إجابة من 0 (ملوش تأثير) لـ 5 (أساسي) ‡.')}</${Def}>
          <${Box} kind="watch">${S('The slide prints <b>0.6</b>; the standard constant is <b>0.65</b> ‡. If the question writes a formula, use <b>its</b> constant. If not, write your formula first, then substitute.', 'السلايد كاتبة <b>0.6</b> والأصل <b>0.65</b> ‡. لو السؤال كاتب المعادلة، خد <b>الرقم اللي فيها</b>. ولو مش كاتبها، اكتب معادلتك الأول وبعدين عوّض.')}</${Box}>
          ${ex(t('Ours: count-total 234, all 14 answers = 3', 'مثال من عندنا: 234 وكل الإجابات بـ 3'), [ln('SUM(F<sub>i</sub>) = 14 × 3 = ' + 14 * 3, 'FP = 234 × (0.65 + 0.42) = ' + rd(234 * (.65 + .42)), 'with 0.6: 234 × 1.02 = ' + rd(234 * 1.02))], true)}
          <${P} small=${true}>${X('The bracket runs from 0.65 to 1.35 ‡. All the constants and weights are <b>determined empirically</b>.', 'القوس بيمشي من 0.65 لـ 1.35 ‡. وكل الثوابت والأوزان <b>جاية من التجربة</b>.')}</${P}>`, t('The FP formula', 'معادلة الـ FP')),

        page(html`
          <${H2}>${t('The 14 questions: 1 to 7', 'الـ 14 سؤال: من 1 لـ 7')}</${H2}>
          <${OL} items=${A ? ['محتاج <b>backup و recovery</b> موثوق؟', 'محتاج <b>data communications</b>؟', 'فيه <b>distributed processing</b>؟', 'الـ <b>performance</b> حرج؟', 'هيشتغل في بيئة موجودة <b>وعليها ضغط عالي</b>؟', 'محتاج <b>إدخال بيانات on-line</b>؟', 'الإدخال ده بيتم على <b>كذا شاشة</b> أو كذا عملية؟'] : ['Does the system require reliable <b>backup and recovery</b>?', 'Are <b>data communications</b> required?', 'Are there <b>distributed processing</b> functions?', 'Is <b>performance</b> critical?', 'Will the system run in an existing, <b>heavily utilized</b> operational environment?', 'Will the system require <b>on-line data entry</b>?', 'Does the on-line data entry require the input transaction to build over <b>multiple screens</b> or operations?']} />
          <${Talk} who="dev">${X('So a file of the same size costs more in a bank than in my homework?', 'يعني نفس البرنامج في بنك أغلى منه في الواجب بتاعي؟')}</${Talk}>
          <${Talk} who="mgr" flip=${true}>${X('Yes. Backup 5, performance 5. Your homework gets 0 and 0.', 'أيوه. الـ backup بـ 5 والـ performance بـ 5. وواجبك صفر وصفر.')}</${Talk}>`),

        page(html`
          <${H2}>${t('Questions 8 to 14', 'من 8 لـ 14')}</${H2}>
          <${OL} from=${8} items=${A ? ['الـ <b>master files</b> بتتحدث on-line؟', 'الـ <b>inputs أو files أو inquiries</b> معقدة؟', '<b>المعالجة الداخلية</b> معقدة؟', 'الكود معمول <b>يتعاد استخدامه</b>؟', 'الـ <b>conversion والـ installation</b> في التصميم؟ (السلايد كاتبة convention ‡)', 'معمول يتركب في <b>كذا مؤسسة</b>؟', 'سهل <b>التغيير والاستخدام</b>؟'] : ['Are the <b>master files</b> updated on-line?', 'Are the <b>inputs, files, or inquiries</b> complex?', 'Is the <b>internal processing</b> complex?', 'Is the code designed to be <b>reusable</b>?', 'Are <b>conversion and installation</b> included in the design? (slide: "convention" ‡)', 'Is it designed for <b>multiple installations</b> in different organizations?', 'Is it designed to <b>facilitate change</b> and ease of use?']} />
          <${P} small=${true}>${X('Then use FP <b>exactly like LOC</b>:', 'وبعدها استخدم الـ FP <b>زي الـ LOC بالظبط</b>:')}</${P}>
          <${Ln} l=${['Productivity  = FP / person-month', 'Quality       = defects / FP', 'Cost          = $ / FP', 'Documentation = pages / FP'].map(s => s.replace(/ {2,}/g, m => '&nbsp;'.repeat(m.length)))} />`),

        page(html`<${Fig} name="se-11-fpadjust" head=${t('Answer the 14 questions, get FP', 'جاوب الـ 14 سؤال وخد الـ FP')} />`),

        page(html`
          <${Box} kind="pencil" title=${t('Solve with us (our numbers)', 'حل معانا (أرقام من عندنا)')}>${S('10 inputs, 8 outputs, 5 inquiries, 3 files, 2 interfaces, all average. Every one of the 14 answers is 4. The team needed 12 person-months.', 'عندنا 10 inputs و8 outputs و5 inquiries و3 files و2 interfaces، وكله average. وكل إجابة من الـ 14 بـ 4. والفريق اشتغل 12 شخص-شهر.')}
          <${Gap} h=${6} />${(() => { const n = [10, 8, 5, 3, 2], c = n.reduce((s, x, i) => s + x * FPW[i][2], 0), sm = 56, fp = c * (.65 + sm / 100); return work('w-fp', [
            { ask: ['The count-total. Average weights: 4, 5, 4, 10, 7.', 'الـ count-total. أوزان الـ average: ' + b('4, 5, 4, 10, 7')], l: n.map((x, i) => x + '×' + FPW[i][2]).join(' + '), v: c, d: 0 },
            { ask: ['SUM(F<sub>i</sub>): 14 answers of 4.', 'مجموع الـ F<sub>i</sub>: عندنا 14 إجابة بـ 4.'], l: 'SUM = 14 × 4', v: sm, d: 0 },
            { ask: ['The bracket: 0.65 + 0.01 × SUM.', 'القوس: ' + b('0.65 + 0.01 × SUM')], l: '0.65 + 0.01 × ' + sm, v: .65 + sm / 100 },
            { ask: ['FP = count-total × bracket.', 'الـ FP: اضرب الـ count-total في القوس.'], l: `FP = ${c} × ${f2(.65 + sm / 100)}`, v: fp },
            { ask: ['Productivity in FP per person-month.', 'الـ productivity: الـ FP على شهور الشغل.'], l: `${f2(fp)} / 12`, v: fp / 12, u: 'FP/pm' }], t('Five steps, one answer!', 'خمس خطوات والحل خلص!')); })()}</${Box}>`),

        page(html`
          <${Fireside} sub=${t('Tonight: LOC meets Function Points', 'الليلة: الـ LOC قصاد الـ Function Points')} />
          <${Chat} names=${['LOC', 'FP']} lines=${A ? [[0, 'أنا بتعد على طول. مفيش كلام.'], [1, 'بس بتتعد <b>بعد</b> ما الكود يتكتب. أنا بعدّ اللي المستخدم شايفه.'], [0, 'إنت indirect! محدش شافك أصلًا.'], [1, 'صح، بطلع من خمس أعداد وأوزان. وبعبّر عن الـ functionality.'], [0, 'وأوزانك فيها رأي شخصي.'], [1, 'السلايد نفسها قالت كده. بس في التقدير بيستخدمونا إحنا الاتنين <b>بنفس الخطوات</b>.'], [0, 'تمام: مرة نقدّر الحجم ومرة baseline من القديم.']] : [[0, 'You just count me. No arguments.'], [1, 'After the code is <b>written</b>. I count what the user sees.'], [0, 'You are indirect! Nobody has ever seen you.'], [1, 'True. I am derived from five counts and their weights. I stand for functionality.'], [0, 'And your weights are subjective.'], [1, 'Somewhat, the slide says so. Still, estimators use us both, <b>with the same steps</b>.'], [0, 'Fair: once to size the new job, once as a baseline from old ones.']]} />
          <${P} small=${true}>${X('(The chat is ours; the facts are the lecture’s.)', '(الحوار من عندنا والمعلومات من المحاضرة.)')}</${P}>`),

        page(html`
          <${H1}>${t('Never an exact science', 'عمره ما هيبقى علم دقيق')}</${H1}>
          <${P} small=${true}>${X('Too many variables change the cost: <b>human, technical, environmental, political</b>. But estimation can go <b>from a black art to a series of systematic steps that provide estimates with acceptable risk</b>.', 'فيه متغيرات كتير بتأثر على التكلفة: <b>بشرية وتقنية وبيئية وسياسية</b>. بس نقدر نحول التقدير من تخمين لـ <b>خطوات منظمة بمخاطرة مقبولة</b>.')}</${P}>
          <${OL} items=${A ? ['<b>أجّل التقدير</b> لآخر المشروع.', 'استخدم <b>decomposition techniques</b> بسيطة.', 'اعمل <b>empirical model</b> للتكلفة والجهد.', 'هات <b>أدوات تقدير</b> على الكمبيوتر.'] : ['<b>Delay estimation</b> until late in the project.', 'Use relatively simple <b>decomposition techniques</b>.', 'Develop an <b>empirical model</b> for cost and effort.', 'Acquire one or more <b>computerized estimation tools</b>.']} />
          <${Talk} who="dev">${X('Option 1! After the project it is 100 percent accurate.', 'أنا مع الأول! التقدير بعد ما المشروع يخلص صح 100%.')}</${Talk}>
          <${Talk} who="cust" flip=${true}>${X('And what do I sign today? Estimates must be provided <b>up front</b>.', 'وأنا أمضي على إيه النهارده؟ التكلفة لازم تتقال <b>من الأول</b>.')}</${Talk}>
          <${Hand}>${t('1 is not practical. 2, 3 and 4 are viable.', 'الأول شكله حلو بس مش عملي. التلاتة التانيين ينفعوا.')}</${Hand}>`, t('Project estimation', 'التقدير')),

        page(html`
          <${H2}>${t('The three that work', 'التلاتة اللي ينفعوا')}</${H2}>
          ${ex(t('Decomposition: divide and conquer', 'الـ decomposition: فرّق تسد'), [t('Split the project into major <b>functions</b> and related <b>tasks</b>, and estimate <b>stepwise</b>. The whole problem is too complex in one piece, so solve smaller, more manageable ones.', 'قسّم المشروع لـ <b>functions</b> كبيرة و<b>مهام</b>، وقدّر <b>خطوة خطوة</b>. المشكلة كلها مرة واحدة صعبة، فحل مشاكل أصغر.')])}
          ${ex(t('Empirical model: experience as a formula', 'الـ empirical model: الخبرة في معادلة'), [ln('d = f(v<sub>i</sub>)'), t('<b>d</b>: the estimated value (effort, cost, duration). <b>v<sub>i</sub></b>: chosen independent parameters (estimated LOC or FP). Based on <b>historical data</b>. Used alone or to complement decomposition.', 'الـ <b>d</b> هي القيمة اللي بنقدّرها (جهد أو تكلفة أو مدة)، والـ <b>v<sub>i</sub></b> هي المدخلات (LOC أو FP). مبني على <b>بيانات قديمة</b>، ولوحده أو مع الـ decomposition.')], true)}
          ${ex(t('Automated tools', 'الأدوات الـ automated'), [t('Programs that implement decomposition techniques or empirical models.', 'برامج بتنفذ الـ decomposition techniques أو الـ empirical models.')])}
          <${P} small=${true}>${X('Putnam, COCOMO, SEL and Walston-Felix are all empirical models ‡.', 'كل من Putnam و COCOMO و SEL و Walston-Felix موديلات empirical ‡.')}</${P}>`),

        page(html`
          <${H2}>${t('LOC and FP work twice', 'الـ LOC والـ FP بيشتغلوا مرتين')}</${H2}>
          <${P} small=${true}>${X('(1) As <b>estimation variables</b>, to "size" each element. (2) As <b>baseline metrics</b> from past projects, to turn size into cost and effort.', 'مرة كـ <b>estimation variables</b> نقدّر بيها حجم كل جزء، ومرة كـ <b>baseline metrics</b> من القديم تحول الحجم لتكلفة وجهد.')}</${P}>
          <${H2}>${t('Six steps', 'ست خطوات')}</${H2}>
          <${OL} items=${A ? ['ابدأ بـ <b>scope محدد</b>.', '<b>قسّم</b> لـ sub-functions صغيرة.', 'قدّر كل واحدة كـ <b>مدى</b>: متفائل والأرجح ومتشائم، من بيانات قديمة، ولو مفيش يبقى بالإحساس.', 'احسب الـ <b>expected value</b>.', 'طبق الـ <b>productivity</b> القديمة وهات الجهد أو التكلفة.', '<b>اجمع</b> كل الأجزاء.'] : ['Begin with a <b>bounded statement of scope</b>.', '<b>Decompose</b> into small sub-functions.', 'Estimate each as a <b>range</b>: optimistic, most likely, pessimistic (historical data, or, when all else fails, intuition).', 'Compute the <b>expected value E</b>.', 'Apply the baseline <b>productivity</b>: cost or effort.', '<b>Combine</b> the sub-function estimates.']} />
          <${Hand}>${t('Same steps, but LOC and FP are still two distinct techniques.', 'نفس الخطوات، بس الـ LOC والـ FP طريقتين مختلفتين.')}</${Hand}>`, t('LOC and FP estimation', 'التقدير بالـ LOC والـ FP')),

        page(html`
          <${P} small=${true}>${X('<b>E = (a + 4m + b) / 6</b>: a weighted average with the <b>heaviest credence to the most likely</b> value. It follows a <b>beta probability distribution</b>.', 'المعادلة ' + b('E = (a + 4m + b) / 6') + ': متوسط <b>وزنه الأكبر للـ most likely</b>، وبيمشي على <b>beta distribution</b>.')}</${P}>
          <${Fig} name="se-11-expected" head=${t('Three guesses, one number', 'تلات تقديرات ورقم واحد')} />`),

        page(html`
          <${H2}>${t('Approach 1: one average', 'الطريقة الأولى: متوسط واحد')}</${H2}>
          <${Def}>${ln('Effort = total FP / average FP per pm')}${X('Units check: FP divided by FP/pm gives <b>pm</b>.', 'راجع الوحدات: الـ FP على FP/pm بيدي <b>pm</b>.')}</${Def}>
          ${exam(html`${qt('... 310 FP are estimated in total and that average FP productivity based on past projects is 5.5 FP/pm, calculate the overall effort for the project. <small>(5 marks; the total changes every year)</small>')}
            ${work('w-55', [[310, '2022/2023'], [550, '2023/2024'], [330, '2021/2022']].map(([n, y]) => ({ ask: [`Exam ${y}: ${n} FP in total.`, `امتحان ${b(y)}: الإجمالي ${n} FP.`], l: `Effort = ${n} / 5.5`, v: n / 5.5, u: 'pm', d: n === 310 ? 2 : 0 })), t('5 easy marks!', '5 درجات سهلة!'))}`)}
          <${P} small=${true}>${X('The slide rounds 56.36 to about 56 person-months.', 'السلايد مقربة 56.36 لحوالي 56 شخص-شهر.')}</${P}>`),

        page(html`
          <${H2}>${t('Approach 2: adjust each part', 'الطريقة التانية: عدّل كل جزء')}</${H2}>
          <${P} small=${true}>${X('Not every sub-function goes at the average speed. Adjust the productivity up or down, <b>somewhat subjectively</b>, by the perceived complexity:', 'مش كل جزء بيمشي بنفس السرعة. زوّد أو قلل الـ productivity حسب التعقيد، والتعديل فيه <b>رأي شخصي</b>:')}</${P}>
          <${TB} cols="1.2fr 1fr 1fr 1fr" rows=${[[t('ours', 'من عندنا'), 'LOC', 'LOC/pm', 'pm'], ...[['average', 4900, 490], ['complex', 1500, 300], ['simple', 1300, 650]].map(r => [r[0], String(r[1]), String(r[2]), String(r[1] / r[2])]), [t('total', 'المجموع'), '', '', '<b>' + (4900 / 490 + 1500 / 300 + 1300 / 650) + '</b>']]} />
          <${Box} kind="pencil" title=${t('You do it (ours)', 'دورك (من عندنا)')}>${S('6000 LOC average at 500 LOC/pm, 1200 complex at 300, 2600 simple at 650.', 'عندنا 6000 سطر average بسرعة 500، و1200 معقد بسرعة 300، و2600 بسيط بسرعة 650.')}<${Gap} h=${5} />
          ${work('w-adj', [{ ask: ['The average part, then the complex, then the simple: what is the total?', 'اقسم كل جزء على سرعته واجمع التلاتة. الإجمالي كام؟'], l: '6000/500 + 1200/300 + 2600/650', v: 6000 / 500 + 1200 / 300 + 2600 / 650, d: 0, u: 'pm' }], '12 + 4 + 4')}</${Box}>
`),

        page(html`
          <${H2}>${t('Putnam: time is expensive', 'موديل Putnam: الوقت غالي')}</${H2}>
          <${P} small=${true}>${X('A <b>dynamic multivariable model</b>. It assumes a <b>specific distribution of effort over the life of the project</b>, derived from <b>large</b> projects (30 person-years or more); extrapolation to smaller ones is possible.', 'موديل <b>dynamic multivariable</b> بيفترض <b>توزيع معين للجهد على عمر المشروع</b>. اتعمل من مشاريع <b>كبيرة</b> (30 person-years أو أكتر)، وممكن نطبقه على الأصغر.')}</${P}>
          <${Def}>${ln('L = C<sub>k</sub> × K<sup>1/3</sup> × t<sub>d</sub><sup>4/3</sup>', 'K = L<sup>3</sup> / (C<sub>k</sub><sup>3</sup> × t<sub>d</sub><sup>4</sup>)')}${X('L: plain LOC. K: effort in person-<b>years</b>, development <b>and maintenance</b>. t<sub>d</sub>: <b>years</b>.', 'الـ L سطور عادية، والـ K شخص-<b>سنة</b> للتطوير <b>والصيانة</b>، والـ t<sub>d</sub> <b>بالسنين</b>.')}</${Def}>
          <${TB} cols="58px 74px 1fr" rows=${[['C<sub>k</sub>', '', t('environment', 'البيئة')], ['2000', 'poor', t('no methodology, poor documentation and reviews, batch mode', 'من غير methodology، وتوثيق ومراجعة ضعاف، و batch')], ['8000', 'good', t('methodology, adequate documentation and reviews, interactive', 'فيها methodology وتوثيق ومراجعة كفاية، و interactive')], ['11,000', 'excellent', t('automated tools and techniques', 'أدوات وطرق automated')]]} />
          <${P} small=${true}>${X('C<sub>k</sub> is the <b>state</b>-of-technology constant (slide: "start" ‡), from your own past data.', 'الـ C<sub>k</sub> ثابت <b>مستوى التكنولوجيا</b> (السلايد كاتبة start ‡)، وبتحسبه من بياناتك القديمة.')}</${P}>`, t('The Putnam model', 'موديل Putnam')),

        page(html`
          <${P} small=${true}>${X(`<b>Cost</b> = effort × <b>burdened labor rate</b> ($/person-year). Ours: ${80000 ** 3 / (8000 ** 3 * 16)} × $50,000 = $${(62.5 * 50000).toLocaleString('en-US')}.`, `<b>التكلفة</b>: الجهد في الـ <b>burdened labor rate</b> (تكلفة الشخص في السنة). من عندنا: ${b('62.5 × 50,000 = $' + (62.5 * 50000).toLocaleString('en-US'))}`)}</${P}>
          <${Fig} name="se-11-putnam" head=${t('80,000 lines (ours): move the deadline', 'مثال 80,000 سطر (من عندنا): حرّك الميعاد')} />`),

        page(html`
          <${H2}>${t('COCOMO: pick your class', 'موديل COCOMO: اختار النوع')}</${H2}>
          <${P} small=${true}>${X('<b>COnstructive COst MOdel</b> (Boehm, 1981) ‡: an empirical model. Only the size in KLOC goes in; effort comes out, then time.', 'اسمه <b>COnstructive COst MOdel</b> ‡ وهو empirical. بيدخله الحجم بس بالـ KLOC، ويطلع الجهد وبعده الوقت.')}</${P}>
          <${TB} cols="88px 1fr" rows=${[[t('model ‡', 'الموديل ‡'), t('team and project', 'الفريق والمشروع')], ['Organic', t('small, <b>experienced</b> team; well-understood application, familiar environment', 'فريق صغير <b>وخبرة</b>، وتطبيق مفهوم وبيئة عارفينها')], ['Semi-detached', t('<b>between</b> the two: medium project, mixed experience', '<b>في النص</b>: مشروع متوسط وفريق خليط')], ['Embedded', t('tightly tied to <b>hardware</b>, regulations or operating rules; strict constraints', 'مربوط جامد بـ <b>hardware</b> أو قوانين تشغيل، وقيود صارمة')]]} />
          <${TB} cols="88px 74px 1fr" rows=${[[t('model', 'الموديل'), t('program', 'البرنامج'), t('examples ‡', 'أمثلة ‡')], ['Organic', '<b>application</b>', 'payroll, student grades, Moodle, inventory'], ['Semi-detached', '<b>utility</b>', 'text editor, compiler, linker'], ['Embedded', '<b>system</b>', 'operating system, real-time systems']]} />>`, t('Basic COCOMO', 'موديل COCOMO')),

        page(html`${exam(rq('r-type', [2, 2], /^An example of Application software according to COCOMO/, /^An example of Utility software according to COCOMO/))}
          <${Hand} red=${true}>${t('"An application project" means: organic.', 'لو قال application project يبقى organic.')}</${Hand}`),

        page(html`
          <${H1}>${t('Twelve constants, four lines', 'الثوابت وأربع سطور')}</${H1}>
          <${TB} num=${true} cols="1.6fr 1fr 1fr 1fr 1fr" rows=${[['', 'a', 'b', 'c', 'd'], ...['o', 's', 'e'].map(k => [CO[k][0], CO[k][1], CO[k][2], '2.5', CO[k][3]])]} />
          <${Def}><${Ln} l=${['KLOC = LOC / 1000', 'E = a × (KLOC)<sup>b</sup> &nbsp;&nbsp; PM', 'TDEV = 2.5 × (E)<sup>d</sup> &nbsp; months', 'P = E / TDEV &nbsp;&nbsp;&nbsp;&nbsp; persons', 'Productivity = LOC / E ‡']} /></${Def}>
          <${P} small=${true}>${X('In the sheets TDEV is called "Time", and average staffing P is called "Person Required".', 'في الشيتات الـ TDEV اسمه "Time"، والـ average staffing اسمه "Person Required".')}</${P}>
          <${Box} kind="relax">${S('<b>Remember:</b> a adds 0.6 (2.4, 3.0, 3.6). d drops 0.03 (0.38, 0.35, 0.32). b is 1.05, 1.12, 1.20. c is always 2.5.', '<b>للحفظ:</b> الـ a بتزيد 0.6 كل مرة، والـ d بتقل 0.03، والـ b هي ' + b('1.05, 1.12, 1.20') + '، والـ c ثابتة 2.5.')}</${Box}>`),

        page(html`${exam(mq('q-1k', /^Assume the embedded software has 1 KLOC/))}
          ${ex(t('How marks are lost', 'الدرجات بتضيع فين'), [t('• LOC in the bracket instead of <b>KLOC</b>.', '• تعوض بالـ LOC بدل <b>الـ KLOC</b>.'), t('• KLOC instead of <b>E</b> in the time formula.', '• تحط الـ KLOC مكان <b>الـ E</b> في معادلة الوقت.'), t('• The d of one model with the a and b of another.', '• تاخد d من موديل والباقي من موديل تاني.'), t('• T / E instead of <b>E / T</b>.', '• تقسم الوقت على الجهد بدل <b>العكس</b>.')])}`),

        page(html`<${Fig} name="se-11-cocomo" head=${t('COCOMO calculator: tap a step', 'حاسبة COCOMO: دوس على أي خطوة')} />`),

        page(html`${exam(html`${qt('Calculate COCOMO effort, TDEV, average staffing, and productivity for an application project that is estimated to be 39,800 lines of code.')}
            ${work('w-39', coSteps('o', 39.8, { loc: 39800, prod: true }), t('Full marks!', 'الدرجة كاملة!'))}`, t('Exam 2025/2026', 'امتحان 2025/2026'))}
          ${(() => { const o = coco('o', 10); return html`<${P} small=${true}>${X(`Rounding every step moves the answer a little (10 KLOC organic: 27, 9, 3 instead of ${f2(o.E)}, ${f2(o.D)}, ${f2(o.P)}). Normal, but keep decimals and round only the persons, at the end: about 8.`, `لو قرّبت كل خطوة الناتج بيتحرك شوية (مثلًا ${b('27, 9, 3')} بدل ${b(f2(o.E) + ', ' + f2(o.D) + ', ' + f2(o.P))}). ده عادي، بس سيب الكسور للآخر وقرّب الأشخاص بس: حوالي 8.`)}</${P}>`; })()}`, t('COCOMO exam problems', 'مسايل COCOMO')),

        page(html`${exam(html`${qt('Analyze a project was estimated to be 4000 LOC, then Calculate for organic model of development: Effort, Time, Person Required. <small>(5 marks)</small>')}
            ${work('w-4o', coSteps('o', 4, { loc: 4000 }), t('About 2 persons.', 'حوالي شخصين.'))}`, t('Exam 2023/2024, first term', 'امتحان 2023/2024 first term'))}
          ${(() => { const r = coco('o', 2); return ex(t('Same question on the sheet, 2000 LOC', 'نفس السؤال في الشيت بـ 2000 سطر'), [ln(`E = 2.4 × (2)${up('1.05')} = ${f2(r.E)} PM`, `T = 2.5 × (${f2(r.E)})${up('0.38')} = ${f2(r.D)} months`, `P = ${f2(r.E)} / ${f2(r.D)} = ${f2(r.P)}`)]); })()}`),

        page(html`${exam(html`${qt('Analyze a project was estimated to be 4000 LOC Calculate for embedded model of development: Effort, Time, Person Required. <small>(10 marks)</small>')}
            ${work('w-4e', coSteps('e', 4), t('About 3 persons.', 'حوالي 3 أشخاص.'))}`, t('Exam 2023/2024, spring term', 'امتحان 2023/2024 spring term'))}
          <${Box} kind="watch">${S('The solved sheet first writes the <b>organic</b> formulas and an old division, then substitutes the embedded constants ‡. Its results 19, 6.414 and 2.96 are right. Copy the results, not the slips.', 'الشيت المحلول كاتب في الأول معادلات <b>الـ organic</b> وقسمة مسألة قديمة، وبعدين عوّض صح بالـ embedded ‡. النواتج ' + b('19, 6.414, 2.96') + ' صح.')}</${Box}>`),

        page(html`
          <${H2}>${t('Three models: the 15-mark question', 'التلات موديلات: سؤال الـ 15 درجة')}</${H2}>
          ${(() => { const r = coco('s', 10); return html`${ex(t('Warm-up from the sheet: 10 KLOC, semi-detached', 'تسخين من الشيت: ' + b('10 KLOC') + ' semi-detached'), [ln(`E = 3.0 × (10)${up('1.12')} = ${f2(r.E)} PM`, `T = 2.5 × (${f2(r.E)})${up('0.35')} = ${f2(r.D)} months`, `P = ${f2(r.E)} / ${f2(r.D)} = ${f2(r.P)}`)])}`; })()}
          ${exam(html`${qt('... a project was estimated to be 400 KLOC, then Calculate for each three models Organic, Semi-detached, Embedded: Effort, Time, Person Required. <small>(15 marks)</small>')}
            ${work('w-400o', coSteps('o', 400), t('One of three done.', 'خلصنا أول موديل.'))}`, t('Exam 2024/2025: organic first', 'امتحان 2024/2025: الـ organic الأول'))}`),

        page(html`${exam(html`${qt('400 KLOC, semi-detached, then embedded.')}
            ${work('w-400se', coSteps('s', 400).concat(coSteps('e', 400)), t('15 marks!', '15 درجة!'))}`, t('Exam 2024/2025, continued', 'تكملة امتحان 2024/2025'))}
          <${Box} kind="watch">${S('The size is <b>already in KLOC</b>. Do not divide by 1000 again.', 'الحجم متدي <b>بالـ KLOC أصلًا</b>. ماتقسمش على 1000 تاني.')}</${Box}>`),

        page(html`<${Fig} name="se-11-three" head=${t('Where does the difference go?', 'الفرق بيروح فين؟')} />`),

        page(html`${exam(rq('r-sheet', [4, 4, 4], /^A project was estimated to be 2000 LOC\./, /^A project was estimated to be 4000 LOC\. For the organic/, /^A project was estimated to be 4000 LOC\. For the embedded/), t('From the exercise sheets', 'من شيتات التمارين'))}`),

        page(html`
          <${H1}>${t('Two more models, one shape', 'موديلين كمان بنفس الشكل')}</${H1}>
          <${Def}>${ln('C = a L<sup>b</sup> &nbsp; so &nbsp; L = (C / a)<sup>(1/b)</sup>')}${X('C is the effort E (PM) <b>or</b> the duration D (months). L is in <b>KLOC</b>.', 'الـ C يا إما الجهد E يا إما المدة D بالشهور. والـ L <b>بالـ KLOC</b>.')}</${Def}>
          <${TB} num=${true} cols="1.1fr 1fr 1fr" rows=${[['', 'SEL', 'Walston-Felix'], ['Effort E', '1.4 L<sup>0.93</sup>', '5.2 L<sup>0.91</sup>'], ['Duration D', '4.6 L<sup>0.26</sup>', '4.1 L<sup>0.36</sup>']]} />
          <${OL} items=${A ? ['شوف المعطى: "50 efforts" يعني E، و "50 months duration" يعني D.', '<b>هات الـ L</b> بعكس المعادلة بتاعته.', 'عوّض بالـ L في المعادلة <b>التانية</b>.'] : ['What is given? "50 efforts" is E; "50 months duration" is D.', '<b>Invert</b> its formula to get <b>L</b>.', 'Put L in the <b>other</b> formula.']} />
          <${Box} kind="watch">${S('The exam does <b>not</b> print these formulas. And type the power in brackets: <code>(50/1.4)^(1/0.93)</code>.', 'الامتحان <b>مش بيكتب</b> المعادلات دي، فاحفظها. وحط الأُس جوه أقواس: <code>(50/1.4)^(1/0.93)</code>')}</${Box}>`, t('SEL and Walston-Felix', 'موديل SEL و Walston-Felix')),

        page(html`<${Fig} name="se-11-sel" head=${t('Sheet 1: 50 efforts. Sheet 3: 100', 'مسألة الشيت: الجهد 50، وبعدها 100')} />`),

        page(html`${exam(html`${qt('Use both the Walston-Felix Model and the SEL model for calculating the effort of software development expected to take 50 months duration. <small>(5 marks)</small>')}
            ${(() => { const st = k => { const [n, a, bb, c, d] = SW[k], L = (50 / c) ** (1 / d), E = a * L ** bb; return [
              { ask: [`<b>${n}</b>: L from D = ${c} L${up(d)}.`, `موديل <b>${n}</b>: هات الـ L من ${b(`D = ${c} L${up(d)}`)}`], l: `L = (50 / ${c})${up(`(1/${d})`)}`, v: L, u: 'KLOC' },
              { ask: [`Now E = ${a} L${up(bb)}, with L = ${f2(L)}.`, `دلوقتي ${b(`E = ${a} L${up(bb)}`)} والـ L هي ${f2(L)}.`], l: `E = ${a} × (${f2(L)})${up(bb)}`, v: E, u: 'PM' }]; }; return work('w-50', st('sel').concat(st('wf')), t('Now compare them!', 'وبعدين قارن!')); })()}`, t('Exams 2024/2025 and 2023/2024 spring', 'امتحان 2024/2025 و 2023/2024 spring'))}
          <${P} small=${true}>${X('<b>Write the comparison:</b> for the same duration SEL gives the larger size and the larger effort.', '<b>اكتب المقارنة:</b> لنفس المدة، الـ SEL بيدي حجم أكبر وجهد أكبر.')}</${P}>`),

        page(html`
          ${(() => { const L = k => (100 / SW[k][1]) ** (1 / SW[k][2]); return html`<${P} small=${true}>${X(`<b>Same effort (100 PM):</b> SEL predicts more code (${f2(L('sel'))} against ${f2(L('wf'))} KLOC) and a longer duration. It is <b>more optimistic</b>: ${Math.round(L('sel') * 10)} LOC/PM against ${Math.round(L('wf') * 10)}.`, `<b>لنفس الجهد (100):</b> الـ SEL بيتوقع كود أكتر (${f2(L('sel'))} قصاد ${f2(L('wf'))} بالـ KLOC) ومدة أطول. يعني <b>متفائل أكتر</b>: ${Math.round(L('sel') * 10)} سطر في الشهر قصاد ${Math.round(L('wf') * 10)}.`)}</${P}>
          <${P} small=${true}>${X('Sheet slip ‡: one line prints 96 / 5.2, but its answers 25.8 and 13.2 belong to 100 / 5.2.', 'غلطة في الشيت ‡: كاتب 96 على 5.2، بس نواتجه ' + b('25.8, 13.2') + ' بتاعة الـ 100.')}</${P}>`; })()}
          ${exam(rq('r-sw', [4, 2], /^By the SEL model, a software development expected to take 50 efforts/, /^By the Walston-Felix model, the duration of a development expected to involve 100 efforts/), t('From the exercise sheets', 'من شيتات التمارين'))}`),

        page(html`
          <${H1}>${t('How tangled is the program?', 'البرنامج متشابك قد إيه؟')}</${H1}>
          <${TB} head=${false} cols="82px 1fr" rows=${[['structural', t('<b>W</b>: McCabe number V(G) plus the number of loops P ‡', 'الـ <b>W</b>: رقم McCabe زائد عدد الـ loops ‡')], ['text', t('<b>E</b>, by Halstead (the sheet prints "Halted" ‡), from operators and operands', 'الـ <b>E</b> بتاع Halstead (الشيت كاتبه Halted ‡)، من الـ operators والـ operands')]]} />
          <${Def}><${Ln} l=${['W = V(G) + P', 'N1 = n1 log<sub>2</sub> n1', 'N2 = n2 log<sub>2</sub> n2', 'E = n1 N2 (N1+N2) log<sub>2</sub>(n1+n2)', '&nbsp;&nbsp;&nbsp;&nbsp;/ (2 n2)', 'N0 = (E<sup>2/3</sup> / 3000) × (a W<sup>b</sup>)']} /></${Def}>
          <${P} small=${true}>${X('<b>n1</b>: distinct operators (+ = if). <b>n2</b>: distinct operands (variables, constants) ‡. <b>N0</b>: the <b>theoretical number of initial errors</b>. a = 0.559 and b = 1.177 come from linear regression.', 'الـ <b>n1</b>: الـ operators المختلفة. والـ <b>n2</b>: الـ operands المختلفة (متغيرات وثوابت) ‡. والـ <b>N0</b>: <b>العدد النظري للأخطاء الأولية</b>. والثوابت ' + b('a = 0.559, b = 1.177') + ' من linear regression.')}</${P}>
          <${Hand}>${t('log2(x) = log(x) / log(2) on your calculator.', 'على الآلة: اقسم log الرقم على log(2)‎.')}</${Hand}>`, t('Program complexity', 'تعقيد البرنامج')),

        page(html`${exam(html`${qt('... Calculate W, E, the theoretical number of initial errors N0. n1 = 16, n2 = 24, V(G) = 16, P = 94, a = 0.559, b = 1.177. <small>(5 marks, formulas printed)</small>')}
            ${(() => { const n1 = 16, n = 24, W = 16 + 94, N1 = n1 * Math.log2(n1), N2 = n * Math.log2(n), E = n1 * N2 * (N1 + N2) * Math.log2(n1 + n) / (2 * n), e = E ** (2 / 3), w = .559 * W ** 1.177; return work('w-hal', [
              { ask: ['W = V(G) + P.', 'الـ W: اجمع V(G)‎ والـ P.'], l: 'W = 16 + 94', v: W, d: 0 },
              { ask: ['N1 = 16 × log<sub>2</sub>(16).', 'الـ N1: ' + b('16 × log<sub>2</sub>(16)')], l: 'N1 = 16 × 4', v: N1, d: 0 },
              { ask: ['N2 = 24 × log<sub>2</sub>(24).', 'الـ N2: ' + b('24 × log<sub>2</sub>(24)')], l: 'N2 = 24 × 4.585', v: N2 },
              { ask: [`E: N1 + N2 = ${f2(N1 + N2)}, log<sub>2</sub>(40) = 5.3219, divide by 48.`, `الـ E: مجموع N1 و N2 بـ ${f2(N1 + N2)}، والـ log<sub>2</sub> للـ 40 بـ 5.3219، واقسم على 48.`], l: `E = 16×${f2(N2)}×${f2(N1 + N2)}×5.3219 / 48`, v: E, d: 1 },
              { ask: ['E<sup>2/3</sup> (brackets round 2/3).', 'الـ E أُس ' + b('(2/3)') + '، والأُس جوه أقواس.'], l: `E${up('2/3')}`, v: e },
              { ask: ['a W<sup>b</sup> = 0.559 × 110<sup>1.177</sup>.', 'الجزء التاني: ' + b('0.559 × 110<sup>1.177</sup>')], l: `0.559 × 110${up('1.177')}`, v: w },
              { ask: ['N0: divide by 3000 and multiply.', 'الـ N0: اقسم على 3000 واضرب.'], l: `N0 = (${f2(e)} / 3000) × ${f2(w)}`, v: e / 3000 * w, d: 1 }], t('About 49 errors.', 'حوالي 49 خطأ.')); })()}`, t('Exams 2022/2023 and 2021/2022', 'امتحان 2022/2023 و 2021/2022'))}`),

        page(html`<${Fig} name="se-11-complexity" head=${t('Any numbers. Try "our example" too', 'أي أرقام. وجرّب كمان مثالنا')} />`),

        page(html`
          ${(() => { const n1 = 8, n = 16, W = 5 + 7, N1 = n1 * Math.log2(n1), N2 = n * Math.log2(n), E = n1 * N2 * (N1 + N2) * Math.log2(n1 + n) / (2 * n), e = E ** (2 / 3), w = .559 * W ** 1.177; return ex(t('Once more (ours): n1 = 8, n2 = 16, V(G) = 5, P = 7', 'مرة كمان (من عندنا): ' + b('n1 = 8, n2 = 16, V(G) = 5, P = 7')), [ln(`W = ${W}, &nbsp;N1 = ${N1}, &nbsp;N2 = ${N2}`, `E = 8×${N2}×${N1 + N2}×${Math.log2(n1 + n).toFixed(3)} / 32 = ${E.toFixed(1)}`, `E${up('2/3')} = ${f2(e)}`, `0.559 × 12${up('1.177')} = ${f2(w)}`, `N0 = (${f2(e)} / 3000) × ${f2(w)} = ${(e / 3000 * w).toFixed(1)}`), t('About 1 error.', 'حوالي خطأ واحد.')], true); })()}
          ${exam(mq('q-w', /the measure W is:$/))}`),

        page(html`
          <${H1}>${t('Now make the plan', 'دلوقتي اعمل الخطة')}</${H1}>
          <${Def}>${X('<b>Planning</b> combines the <b>measurement techniques</b> and <b>estimation methods</b> <b>with</b> risk analysis, scheduling, and other decision-making activities.', 'الـ <b>planning</b> بيجمع الـ <b>measurement techniques</b> والـ <b>estimation methods</b> <b>مع</b> الـ risk analysis والـ scheduling وقرارات تانية.')}</${Def}>
          ${ex(t('Risk: an inherent part of every project', 'الـ risk: جزء من أي مشروع'), [t('Analysis: <b>identification</b>, then <b>projection</b> and <b>assessment</b>. Each risk gets a <b>likelihood of occurrence</b> and a <b>projected impact</b>. Then management and monitoring control the risks that do occur.', 'التحليل: <b>identification</b> الأول، وبعدها <b>projection</b> و <b>assessment</b>. كل خطر ليه <b>احتمال حدوث</b> و<b>تأثير متوقع</b>. وبعدين إدارة ومتابعة للي بيحصل فعلًا.')])}
          ${ex(t('Schedule: starts with a network', 'الـ schedule: بيبدأ بـ network'), [t('Each task, its <b>dependency</b> on others and its <b>projected duration</b>, using the estimated effort. From it: the <b>critical project path</b>, a <b>time-line chart</b> and more. The manager then <b>tracks and controls</b> each step. Every step should leave a <b>deliverable that can be reviewed</b>.', 'كل مهمة، و<b>معتمدة على إيه</b>، و<b>مدتها المتوقعة</b>، من الجهد اللي قدّرناه. ومنها بيطلع الـ <b>critical path</b> والـ <b>time-line chart</b>. وبيها المدير <b>يتابع ويتحكم</b>. وكل خطوة بتسلم <b>حاجة تتراجع</b>.')], true)}`, t('Planning', 'التخطيط')),

        page(html`${exam(rq('r-plan', [2, 2], /estimation methods without risk analysis/, /estimation methods with risk analysis, scheduling/), undefined)}
          <${Hand}>${t('One word again: "with" is true, "without" is false.', 'كلمة واحدة تاني: with صح و without غلط.')}</${Hand}>`),

        page(html`
          <${H2}>${t('The software project plan', 'خطة المشروع')}</${H2}>
          <${P} small=${true}>${X('Produced <b>at the culmination of planning</b>. It gives <b>baseline cost and scheduling information</b>.', 'بتطلع <b>في آخر الـ planning</b>، وفيها <b>baseline للتكلفة والوقت</b>.')}</${P}>
          <${TB} sm=${true} head=${false} cols="104px 1fr" rows=${[['I. Introduction', 'scope and purpose; project objectives: objectives, major functions, performance issues, constraints'], ['II. Project estimates', 'historical data, estimation techniques, estimates'], ['III. Project risks', 'analysis: identification, estimation, evaluation; management: identification, monitoring'], ['IV. Schedule', 'work breakdown structure, task network, Gantt chart, resource table'], ['V. Project resources', 'people; hardware and software'], ['VI. Staff organization', 'team structure, management reporting'], ['VII. Tracking', 'and control mechanisms'], ['VIII.', 'Appendices']].map(r => r.map(c => c && b(c)))} />`),

        page(html`
          <${H2}>${t('Where the money goes', 'الفلوس بتروح فين')}</${H2}>
          <div className="hf-se11-bt hf-in" role="img" aria-label="Budget: hardware 20 percent, software 80 percent; the software part is 75 percent development cycle and 25 percent maintenance">
            <div style=${{ gridColumn: 'span 20' }}>Budget</div><div className="k" style=${{ gridColumn: 'span 15' }}>Software <small>80%</small></div><div style=${{ gridColumn: 'span 5' }}>HW <small>20%</small></div>
            <div className="k" style=${{ gridColumn: 'span 10' }}>SDC <small>75% of software</small></div><div style=${{ gridColumn: 'span 5' }}>Maint. <small>25%</small></div></div>
          <${P} small=${true}>${X('<b>SDC</b> = software development cycle: requirements and design, implementation, test. The older lab 2 gives hardware / software splits of <b>20% / 80%</b> or <b>40% / 60%</b>.', 'الـ <b>SDC</b> هي دورة التطوير: requirements و design و implementation و test. والمعمل الأقدم بيقسم الـ hardware والـ software: ' + b('20% / 80%') + ' أو ' + b('40% / 60%'))}</${P}>
          <${Box} kind="pencil" title=${t('A budget of $100,000 (ours)', 'ميزانية 100 ألف دولار (من عندنا)')}>${work('w-bud', [
            { ask: ['Hardware takes 20%, that is $20,000. The software part: 80%.', 'الـ hardware بياخد 20% يعني 20 ألف. جزء الـ software: نسبته 80%.'], l: '0.80 × 100000', v: 80000, d: 0, u: '$' },
            { ask: ['SDC: 75% <b>of the software part</b>.', 'الـ SDC: نسبتها 75% <b>من جزء الـ software</b>.'], l: '0.75 × 80000', v: 60000, d: 0, u: '$' },
            { ask: ['Maintenance: 25% of the software part.', 'الـ maintenance: نسبتها 25% من جزء الـ software.'], l: '0.25 × 80000', v: 20000, d: 0, u: '$' }], t('Not 75% of everything!', 'مش 75% من الكل!'))}</${Box}>`, t('The budget', 'الميزانية')),

        page(html`
          <${Bullets} items=${A ? [
            'إدارة المشروع هي <b>أول</b> layer. والسبعة: scope و risks و resources و tasks و milestones و effort و schedule.', 'الـ cost والـ effort مقاييس <b>direct</b>. والـ size-oriented direct، والـ function-oriented <b>indirect</b>.', 'الـ FP: أعداد في أوزان، وبعدين القوس ' + b('(0.65 + 0.01 × SUM)') + ' ‡.', 'الـ expected value: ' + b('(a + 4m + b) / 6'), 'موديل Putnam: الوقت أُس 4، والوحدات بالسنين.', 'موديل COCOMO: حوّل لـ <b>KLOC</b>، وبعدين E، وبعدين T من <b>الـ E</b>، وبعدين ' + b('P = E / T'), 'كلمة application يعني organic، و utility يعني semi-detached، و system يعني embedded ‡.', 'الـ SEL والـ Walston-Felix: <b>هات الـ L الأول</b>. واحفظ المعادلات.', 'الـ planning <b>فيه</b> risk analysis.'
          ] : [
            'Management is the <b>first</b> layer. The seven: scope, risks, resources, tasks, milestones, effort, schedule.', 'Cost and effort are <b>direct</b>. Size-oriented is direct, function-oriented is <b>indirect</b>.', 'FP: counts × weights, then × (0.65 + 0.01 × SUM(F<sub>i</sub>)) ‡.', 'Expected value: (a + 4m + b) / 6.', 'Putnam: time has the power 4; units are years.', 'COCOMO: convert to <b>KLOC</b>, then E, then T from <b>E</b>, then P = E / T.', 'Application: organic. Utility: semi-detached. System: embedded ‡.', 'SEL and Walston-Felix: <b>find L first</b>. The formulas are not printed.', 'Planning comes <b>with</b> risk analysis.'
          ]} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('You can price a program', 'دلوقتي تعرف تسعّر برنامج')}</${H1}>
            <${P}>${t('Size in, effort, months and people out. Now test yourself.', 'الحجم يدخل، والجهد والشهور والأشخاص يطلعوا. جرّب نفسك بقى.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [11], t: Date.now() } }}>${t('Take the Lecture 11 quiz', 'حل كويز المحاضرة 11')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 11, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 11, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
