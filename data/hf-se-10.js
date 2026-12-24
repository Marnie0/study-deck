// Head First chapter for Software Engineering Lecture 10 (built on hf.js), English + Egyptian Arabic, same pages in both.
// The seven steps, WBS, ES/EF/LS/LF and slack, the MIS network, critical path and Gantt chart, exercise A to L with its slip, both homeworks, and Microsoft Project.
// Every number in a drawing or an exercise is computed from the task tables by window.SE10 (figs-10.js).
(function () {
  const H = window.HF; H.chapters.se = H.chapters.se || {};
  const { html, T, useState, useEffect } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-se10')) {
    const s = document.createElement('style'); s.id = 'hf-css-se10';
    s.textContent = `
.hfb .hf-se10-kit{ --fig-k:var(--hf-k); --fig-s:var(--hf-k); }
.hfb .hf-se10-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:7px; overflow:hidden; }
.hfb .hf-se10-tb > span{ padding:3px 7px; font:500 13.5px/1.3 var(--body); border-top:1px solid var(--hf-grey2); color:var(--ink); overflow-wrap:break-word; }
.hfb .hf-se10-tb > span.h{ font-weight:800; background:var(--hf-line); color:var(--paper); border-top:0; } .hfb .hf-se10-tb > span.k{ font-weight:700; background:var(--hf-grey); }
.hf-ar .hf-se10-tb:not([dir="ltr"]) > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-se10-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-se10-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); min-width:0; } .hfb .hf-se10-two > div:first-child{ border-color:var(--hf-k); }
.hfb .hf-se10-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:3px; color:var(--ink); } .hfb .hf-se10-two p{ margin:0; font-size:13.5px; line-height:1.32; color:var(--ink); } .hf-ar .hf-se10-two p{ line-height:1.52; }
.hfb .hf-se10-u{ margin:0; direction:ltr; text-align:left; font:700 13.5px/1.5 var(--mono); color:var(--ink); padding:6px 10px; background:var(--hf-grey); border-left:3px solid var(--hf-k); } .hfb .hf-se10-u b{ color:var(--hf-k); }
.hfb .hf-se10-ans{ margin:0 0 4px; font-size:13.5px; line-height:1.34; color:var(--ink); direction:ltr; text-align:left; }
.hfb .hf-se10-fill{ width:100%; border-collapse:collapse; direction:ltr; font:600 13.5px/1.1 var(--body); color:var(--ink); } .hfb .hf-se10-fill th{ font:800 13px/1.2 var(--body); text-align:center; padding:2px; border-bottom:2px solid var(--hf-line); } .hfb .hf-se10-fill td{ text-align:center; padding:1px 2px; border-bottom:1px solid var(--hf-grey2); } .hfb .hf-se10-fill th:first-child, .hfb .hf-se10-fill td:first-child{ text-align:left; }
.hfb .hf-se10-fill input{ width:46px; height:27px; padding:0 2px; text-align:center; font:700 14px/1 var(--mono); border:1.5px solid var(--faint); border-radius:6px; background:var(--paper); color:var(--ink); } .hfb .hf-se10-fill input.ok{ border-color:var(--ok); box-shadow:0 0 0 1px var(--ok); } .hfb .hf-se10-fill input.no{ border-color:var(--hf-red); box-shadow:0 0 0 1px var(--hf-red); }
.hfb .hf-se10-ord{ display:grid; gap:5px; } .hfb .hf-se10-ord button{ display:grid; grid-template-columns:26px 1fr; gap:8px; align-items:center; text-align:start; min-height:36px; padding:4px 8px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); font:500 13.5px/1.25 var(--body); cursor:pointer; } .hf-ar .hf-se10-ord button{ font-family:"IBM Plex Sans Arabic", var(--body); }
.hfb .hf-se10-ord button b{ display:grid; place-items:center; width:24px; height:24px; border-radius:50%; background:var(--hf-grey2); font:800 13px/1 var(--body); } .hfb .hf-se10-ord button.ok{ border-color:var(--ok); } .hfb .hf-se10-ord button.no{ border-color:var(--hf-red); }
.hfb .hf-se10-bars{ display:grid; gap:5px; direction:ltr; } .hfb .hf-se10-bars > div{ display:grid; grid-template-columns:16px 32px minmax(0,1fr) 32px; gap:6px; align-items:center; font:800 14px/1 var(--body); color:var(--ink); } .hfb .hf-se10-bars button{ height:32px; padding:0; border-radius:6px; border:1.5px solid var(--hf-line); background:var(--paper); color:var(--ink); font:800 15px/1 var(--body); cursor:pointer; } .hfb .hf-se10-bars button:disabled{ opacity:.35; }
.hfb .hf-se10-trk{ position:relative; height:28px; background:repeating-linear-gradient(90deg, var(--hf-grey2) 0 1px, transparent 1px calc(100% / 15)); border:1px solid var(--hf-grey2); } .hfb .hf-se10-trk i{ position:absolute; top:3px; bottom:3px; border-radius:3px; background:var(--graphite); } .hfb .hf-se10-trk i.ok{ background:var(--ok); } .hfb .hf-se10-trk i.no{ background:var(--hf-red); }
.hfb .hf-se10-ax{ position:relative; height:16px; margin:0 38px 0 60px; direction:ltr; font:600 13px/1 var(--mono); color:var(--graphite); } .hfb .hf-se10-ax span{ position:absolute; transform:translateX(-50%); }
.hfb .hf-se10-tree{ direction:ltr; display:grid; gap:4px; } .hfb .hf-se10-tree > div{ font:600 14px/1.2 var(--body); color:var(--ink); border:1.5px solid var(--hf-line); border-radius:6px; padding:5px 8px; background:var(--paper); } .hfb .hf-se10-tree > div.l0{ background:var(--hf-line); color:var(--paper); } .hfb .hf-se10-tree > div.l1{ margin-left:22px; border-left:5px solid var(--hf-k); } .hfb .hf-se10-tree > div.l2{ margin-left:52px; border-style:dashed; font-weight:500; }
`;
    document.head.appendChild(s);
  }

  // the solver and the drawings come with the visuals (figs-10.js): wait for them, and ask for them when no visual has been opened yet
  function Kit({ draw }) { const kit = H.K.useKit(), [, tick] = useState(0);
    useEffect(() => { if (window.SE10) return; const id = setInterval(() => { if (window.SE10) { clearInterval(id); tick(1); } }, 120); return () => clearInterval(id); }, []);
    return html`<div className="hf-se10-kit hf-in">${window.SE10 ? draw(window.SE10) : html`<div style=${{ display: 'none' }}><${kit.FigBlock} name="se-10-net" nosave=${true} /></div>`}</div>`; }

  // our small practice project (the one in the practice questions): P 3; Q 5 after P; R 2 after P; S 4 after Q, R; T 6 after R; U 1 after S, T
  const PQ = { unit: ['days', 'يوم'], w: 214, bw: 74, lab: 20, step: 5, t: [['P', 3, []], ['Q', 5, ['P']], ['R', 2, ['P']], ['S', 4, ['Q', 'R']], ['T', 6, ['R']], ['U', 1, ['S', 'T']]], pos: { P: [107, 0], Q: [50, 1], R: [164, 1], S: [50, 2], T: [164, 2], U: [107, 3] } };
  // k: 'mis' | 'al' | 'slip' | 'hw1' | 'hw2' | 'pq'
  const proj = (S, k) => k === 'pq' ? { P: PQ, sol: S.solve(PQ.t) } : k === 'slip' ? { P: S.DATA.al, sol: S.SOL.slip } : { P: S.DATA[k], sol: S.SOL[k] };

  // fill in the table: show = given columns, ask = columns the reader types; the answers are computed
  const HD = { d: 'Dur', p: 'After', es: 'ES', ef: 'EF', ls: 'LS', lf: 'LF', sl: 'Slack' };
  function FillIn({ S, id, k, show, ask }) {
    const ar = useAr(), { P, sol } = proj(S, k), [v, setV] = H.K.useSlot(id, {}), [chk, setChk] = H.K.useSlot(id + ':c', false), ids = P.t.map(x => x[0]);
    const cell = (i, c) => i + ':' + c, good = (i, c) => String(v[cell(i, c)] == null ? '' : v[cell(i, c)]).trim() === String(sol.by[i][c]), all = ids.length * ask.length, n = ids.reduce((a, i) => a + ask.filter(c => good(i, c)).length, 0);
    const showAll = () => { const o = {}; ids.forEach(i => ask.forEach(c => { o[cell(i, c)] = String(sol.by[i][c]); })); setV(o); setChk(true); };
    return html`<div><table className="hf-se10-fill"><thead><tr><th></th>${[...show, ...ask].map(c => html`<th key=${c}>${HD[c]}</th>`)}</tr></thead><tbody>${ids.map(i => html`<tr key=${i}><td>${S.short(P, i)}</td>
      ${show.map(c => html`<td key=${c}>${c === 'p' ? sol.by[i].p.map(q => S.short(P, q)).join(', ') || '-' : sol.by[i][c]}</td>`)}
      ${ask.map(c => html`<td key=${c}><input inputMode="numeric" autoComplete="off" maxLength="3" aria-label=${HD[c] + ' of ' + S.full(P, i)} className=${chk && v[cell(i, c)] ? (good(i, c) ? 'ok' : 'no') : ''} value=${v[cell(i, c)] || ''} onChange=${e => { setChk(false); setV(Object.assign({}, v, { [cell(i, c)]: e.target.value.replace(/[^0-9]/g, '') })); }} /></td>`)}</tr>`)}</tbody></table>
      <div className="hf-row" style=${{ marginTop: '7px' }}><button className="hf-btn solid" onClick=${() => setChk(true)}>${ar ? 'صحّح' : 'Check'}</button><button className="hf-btn" onClick=${showAll}>${ar ? 'ورّيني' : 'Show me'}</button>${chk && html`<span className="hf-score"><bdi dir="ltr">${n} / ${all}</bdi></span>`}${Object.keys(v).length > 0 && html`<button className="hf-btn" onClick=${() => { setV({}); setChk(false); }}>${ar ? 'امسح' : 'Clear'}</button>`}</div></div>`;
  }
  const Fill = p => html`<${Kit} draw=${S => html`<${FillIn} S=${S} ...${p} />`} />`;

  // tap the boxes of the critical path
  function PathIn({ S, id, k }) {
    const ar = useAr(), { P, sol } = proj(S, k), [pk, setPk] = H.K.useSlot(id, []), [chk, setChk] = H.K.useSlot(id + ':c', false);
    const want = sol.crit[0], ok = want.length === pk.length && want.every(q => pk.includes(q)), sum = sol.order.filter(q => pk.includes(q)).map(q => sol.by[q].d);
    const say = !pk.length ? (ar ? 'دوس على المربعات.' : 'Tap the boxes.') : !chk ? '' : ok ? (ar ? 'صح! ده أطول مسار.' : 'Right! The longest path.') : pk.some(q => !sol.by[q].crit) ? (ar ? 'فيه task مش critical.' : 'One of them is not critical.') : (ar ? 'لسه ناقص task.' : 'A task is still missing.');
    return html`<div><${S.Net} P=${P} sol=${sol} picked=${pk} seen=${() => chk && ok} onTap=${q => { setChk(false); setPk(pk.includes(q) ? pk.filter(x => x !== q) : pk.concat(q)); }} />
      <div className="hf-row" style=${{ marginTop: '6px' }}><button className="hf-btn solid" disabled=${!pk.length} onClick=${() => setChk(true)}>${ar ? 'صحّح' : 'Check'}</button><button className="hf-btn" onClick=${() => { setPk(want.slice()); setChk(true); }}>${ar ? 'ورّيني' : 'Show me'}</button><b dir="ltr" style=${{ font: '700 13.5px/1.2 var(--mono)', color: 'var(--ink)' }}>${sum.length ? sum.join('+') + ' = ' + sum.reduce((a, b) => a + b, 0) : ''}</b></div><p className="hf-hand" style=${{ minHeight: '22px', marginTop: '4px' }}>${say}</p></div>`;
  }
  const Path = p => html`<${Kit} draw=${S => html`<${PathIn} S=${S} ...${p} />`} />`;
  const Net = ({ k, ...o }) => html`<${Kit} draw=${S => { const { P, sol } = proj(S, k); return html`<${S.Net} P=${P} sol=${sol} ...${o} />`; }} />`;
  const Gantt = ({ k, ...o }) => html`<${Kit} draw=${S => { const { P, sol } = proj(S, k); return html`<${S.Gantt} P=${P} sol=${sol} ...${o} />`; }} />`;
  const Tab = ({ k, ...o }) => html`<${Kit} draw=${S => { const { P, sol } = proj(S, k); return html`<${S.Table} P=${P} sol=${sol} ...${o} />`; }} />`;

  // draw the Gantt chart yourself: move each bar to its ES
  function BarsIn({ S }) {
    const ar = useAr(), sol = S.solve(PQ.t), [b, setB] = H.K.useSlot('bars', {}), [chk, setChk] = H.K.useSlot('bars:c', false), ids = PQ.t.map(x => x[0]), n = ids.filter(i => (b[i] || 0) === sol.by[i].es).length, mv = (i, x) => { setChk(false); setB(Object.assign({}, b, { [i]: (b[i] || 0) + x })); };
    return html`<div><div className="hf-se10-bars">${ids.map(i => { const s = b[i] || 0, d = sol.by[i].d; return html`<div key=${i}><span>${i}</span><button aria-label=${i + ' one day earlier'} disabled=${s === 0} onClick=${() => mv(i, -1)}>‹</button><span className="hf-se10-trk" role="img" aria-label=${`${i} from ${s} to ${s + d}`}><i className=${chk ? (s === sol.by[i].es ? 'ok' : 'no') : ''} style=${{ left: s / 15 * 100 + '%', width: d / 15 * 100 + '%' }}></i></span><button aria-label=${i + ' one day later'} disabled=${s + d >= 15} onClick=${() => mv(i, 1)}>›</button></div>`; })}</div>
      <div className="hf-se10-ax">${[0, 5, 10, 15].map(x => html`<span key=${x} style=${{ left: x / 15 * 100 + '%' }}>${x}</span>`)}</div>
      <div className="hf-row" style=${{ marginTop: '6px' }}><button className="hf-btn solid" onClick=${() => setChk(true)}>${ar ? 'صحّح' : 'Check'}</button><button className="hf-btn" onClick=${() => { setB(Object.fromEntries(ids.map(i => [i, sol.by[i].es]))); setChk(true); }}>${ar ? 'ورّيني' : 'Show me'}</button>${chk && html`<span className="hf-score"><bdi dir="ltr">${n} / ${ids.length}</bdi></span>`}</div></div>`;
  }
  const Bars = () => html`<${Kit} draw=${S => html`<${BarsIn} S=${S} />`} />`;

  // tap the items in the right order; items = [text, right place]
  function Order({ id, items }) {
    const ar = useAr(), [o, setO] = H.K.useSlot(id, []), done = o.length === items.length, right = o.filter((x, i) => items[x][1] === i + 1).length;
    return html`<div className="hf-in"><div className="hf-se10-ord">${items.map((x, j) => { const at = o.indexOf(j); return html`<button key=${j} className=${done ? (x[1] === at + 1 ? 'ok' : 'no') : ''} aria-pressed=${String(at >= 0)} onClick=${() => { if (!done) setO(at >= 0 ? o.filter(q => q !== j) : o.concat(j)); }}><b>${at >= 0 ? at + 1 : '?'}</b><span>${T(x[0])}</span></button>`; })}</div>
      <div className="hf-row" style=${{ marginTop: '7px' }}>${done && html`<span className="hf-score"><bdi dir="ltr">${right} / ${items.length}</bdi></span>`}<button className="hf-btn" onClick=${() => setO(items.map((x, j) => [x[1], j]).sort((a, b) => a[0] - b[0]).map(x => x[1]))}>${ar ? 'ورّيني' : 'Show me'}</button>${o.length > 0 && html`<button className="hf-btn" onClick=${() => setO([])}>${ar ? 'من الأول' : 'Start again'}</button>`}</div></div>`;
  }

  H.chapters.se[10] = {
    title: 'Project Scheduling', kicker: 'Chapter 10', run: 'project scheduling',
    ar: { title: 'الـ Project Scheduling', kicker: 'الفصل 10', run: 'جدولة المشروع' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Interview, Fig, Sort, MCQ, Reveal, Grow, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(t(en, ar));
      const lec = kit.course.lectures.find(l => l.n === 10), arL = (window.AR && window.AR.se && window.AR.se.lectures && window.AR.se.lectures[10]) || {};
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the lecture's own questions (with src), our practice questions (without), and the extra practice set
      const ask = (id, re, list, why, src) => { const i = list.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<${MCQ} id=${id} q=${list[i]} why=${(why || [])[i]} />`; };
      const mq = (id, re) => ask(id, re, lec.quiz, arL.quiz, true), pq = (id, re) => ask(id, re, lec.quiz, arL.quiz, false), xq = (id, re) => ask(id, re, lec.extra, arL.extra, false);
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<p className="hf-p small hf-in">${X(en, ar)}</p>`;
      const L2 = s => `<bdi dir="ltr">${s}</bdi>`;
      const TB = ({ cols, rows, head, ltr }) => html`<div className="hf-se10-tb hf-in" dir=${ltr ? 'ltr' : null} style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-se10-two hf-in">${[a, b].map((x, i) => html`<div key=${i}><b className="t">${T(x[0])}</b><p>${T(x[1])}</p></div>`)}</div>`;
      const U = (...s) => html`<p className="hf-se10-u hf-in">${T(s.join('<br>'))}</p>`;
      const Ans = ({ lines }) => html`<div>${lines.map((l, i) => html`<p key=${i} className="hf-se10-ans">${T(l)}</p>`)}</div>`;
      const fig = (name, en, ar) => html`<${Fig} name=${name} head=${t(en, ar)} />`;
      const PT = t('Practice questions', 'أسئلة تدريب');
      const Q = x => html`<${Box} kind="exam">${x}</${Box}>`, PQs = x => html`<${Box} kind="exam" title=${PT}>${x}</${Box}>`;
      const Pen = (en, ar, x) => html`<${Box} kind="pencil" title=${t(en, ar)}>${x}</${Box}>`;
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('Tea needs 5 minutes of boiling water. Toast needs 2 minutes. You do both at once. When is breakfast ready: after 7 minutes, 5 or 2?', 'الشاي محتاج 5 دقايق ميّه بتغلي. والتوست دقيقتين. وبتعملهم مع بعض. الفطار يجهز بعد 7 دقايق ولا 5 ولا 2؟')}</${Box}>
          ${S('Five. Two jobs ran together and the <b>longer</b> one decided. That is the whole idea of this chapter. (Our example, not the slides\'.)', 'بعد 5. الاتنين شغالين مع بعض، و<b>الأطول</b> هو اللي حكم. دي فكرة الفصل كله. (المثال من عندنا مش من السلايدات.)')}
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Type and tap.</b> You fill the tables and find the paths yourself.', '<b>اكتب ودوس.</b> إنت اللي هتملا الجداول وتطلّع المسارات.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="mk">‡</span><span>${X('is not on the slides, or corrects them.', 'معناها إن الكلام مش في السلايدات، أو تصحيح ليها.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('one exam question is waiting inside', 'جوه الفصل سؤال امتحان كامل')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">10</span><span className="t">${A ? html`الفصل العاشر<br/>جدولة المشروع` : html`Chapter ten<br/>Scheduling`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('When Will It Be Done?', 'هيخلص إمتى؟')}</${H1}></div>
          <${Talk} who="cust">${X('Simple question. When do I get my MIS application?', 'سؤال بسيط. هستلم الـ MIS application إمتى؟')}</${Talk}>
          <${Talk} who="mgr" flip=${true}>${X('If I add up all the tasks: 420 days!', 'لو جمعت كل الـ tasks: 420 يوم!')}</${Talk}>
          <${Talk} who="clock">${X('Wrong. Some of them run together. The answer is <b>285</b>, and I can prove it.', 'غلط. فيه حاجات شغالة مع بعض. الإجابة <b>285</b>، وهثبتهالك.')}</${Talk}>
          <${Grow} />
          ${S('You will draw the network, find the critical path, draw the Gantt chart, and survive delays.', 'هترسم الشبكة، وتطلّع الـ critical path، وترسم الـ Gantt chart، وتتصرف مع التأخير.')}`),

        page(html`
          <${H1}>${t('Seven steps, in this order', 'سبع خطوات بالترتيب ده')}</${H1}>
          ${S('<b>Project-task scheduling</b> is an important <b>project planning activity</b>. The software project manager:', 'الـ <b>project-task scheduling</b> نشاط مهم من أنشطة <b>التخطيط</b>. والـ project manager بيعمل:')}
          <${TB} cols="auto 1fr" rows=${A ? [['1', '<b>يحدد كل الـ tasks</b> المطلوبة للمشروع'], ['2', '<b>يكسر</b> الكبيرة لأنشطة صغيرة'], ['3', 'يحدد الـ <b>dependency</b> بين الأنشطة'], ['4', 'يقدّر <b>المدة</b> الأقرب للحقيقة لكل نشاط'], ['5', 'يوزع الـ <b>resources</b> على الأنشطة'], ['6', 'يخطط <b>تاريخ البداية والنهاية</b>'], ['7', 'يحدد الـ <b>critical path</b>']] : [['1', '<b>Identify all the tasks</b> needed to complete the project'], ['2', '<b>Break down</b> large tasks into small activities'], ['3', 'Determine the <b>dependency</b> among different activities'], ['4', 'Establish the most likely <b>estimates for the time durations</b>'], ['5', '<b>Allocate resources</b> to activities'], ['6', 'Plan the <b>starting and ending dates</b>'], ['7', 'Determine the <b>critical path</b>']]} />
          <${Grow} />
          <${Hand}>${t('list, break, link, estimate, staff, date, path', 'حدد، كسّر، اربط، قدّر، وزّع، أرّخ، وطلّع المسار')}</${Hand}>`, t('The seven steps', 'السبع خطوات')),

        page(html`
          ${Pen('Put them in order', 'رتبهم', S('Tap the steps from 1 to 7.', 'دوس على الخطوات من 1 لـ 7.'))}
          <${Order} id="ord" items=${A ? [['يقدّر المدد', 4], ['يحدد الـ critical path', 7], ['يكسر الـ tasks الكبيرة', 2], ['يوزع الـ resources', 5], ['يحدد كل الـ tasks', 1], ['يخطط تواريخ البداية والنهاية', 6], ['يحدد الـ dependency', 3]] : [['Estimate the time durations', 4], ['Determine the critical path', 7], ['Break down large tasks', 2], ['Allocate resources', 5], ['Identify all the tasks', 1], ['Plan starting and ending dates', 6], ['Determine the dependency', 3]]} />`),


        page(html`
          <${H2}>${t('Step 7 has a definition', 'الخطوة السابعة ليها تعريف')}</${H2}>
          <${Def}>${X('A <b>critical path</b> is the <b>chain of activities that determines the duration of the project</b>.', 'الـ <b>critical path</b> هو <b>سلسلة الأنشطة اللي بتحدد مدة المشروع</b>.')}</${Def}>
          ${PQs(pq('p-cp', /^A critical path is/))}`, t('What a critical path is', 'يعني إيه critical path')),

        page(html`
          <${H1}>${t('Break it into boxes: the WBS', 'كسّره لمربعات: الـ WBS')}</${H1}>
          ${S('The <b>work breakdown structure</b> is a <b>tree</b>. The project is the root and each level breaks it into smaller tasks (steps 1 and 2). The slide example:', 'الـ <b>work breakdown structure</b> عبارة عن <b>شجرة</b>. المشروع هو الجذر، وكل مستوى بيكسره لحاجات أصغر (خطوة 1 و 2). ومثال السلايد:')}
          <div className="hf-se10-tree hf-in">${[[0, 'MIS Application'], [1, 'Requirements specification'], [1, 'Design'], [2, 'Database part'], [2, 'Graphical user interface part'], [1, 'Code'], [1, 'Test'], [2, 'Database part'], [2, 'Graphical user interface part'], [1, 'Document']].map(([l, s], i) => html`<div key=${i} className=${'l' + l}>${s}</div>`)}</div>`, t('Work breakdown structure', 'الـ WBS')),

        page(html`
          <${H2}>${t('What the tree does not say', 'الشجرة مش بتقول إيه')}</${H2}>
          <${Two} a=${[t('It shows', 'بتقول'), t('<b>what</b> has to be done.', '<b>إيه</b> المطلوب.')]} b=${[t('It does not', 'مش بتقول'), t('the <b>order</b> or the <b>time</b>.', '<b>الترتيب</b> ولا <b>الوقت</b>.')]} />
          ${S('The order comes from the <b>activity network</b>. The time comes from the <b>Gantt chart</b>.', 'الترتيب بييجي من الـ <b>activity network</b>. والوقت من الـ <b>Gantt chart</b>.')}
          <${Box} kind="watch">${S('‡ In the drawing, <b>Test</b> has the database and GUI parts. But in the task table it is <b>Code</b> that has two parts, and testing is one task, "Integrate and test". The two arrows fit Code better. If you are asked to copy the slide, draw it as printed.', '‡ في الرسمة، الـ <b>Test</b> هو اللي متقسم database و GUI. لكن في جدول الـ tasks، الـ <b>Code</b> هو اللي متقسم، والاختبار task واحدة. فالسهمين مكانهم الأنسب تحت الـ Code. ولو السؤال عن رسمة السلايد، ارسمها زي ما هي.')}</${Box}>
          <${Grow} />
          <${Hand}>${t('a shopping list. Now, who waits for whom?', 'دي قايمة الطلبات. طب مين مستني مين؟')}</${Hand}>`),

        page(html`
          ${Pen('Which drawing says it?', 'أنهي رسمة بتقولها؟', S('W = WBS, N = activity network, G = Gantt chart.', 'الـ W يعني WBS، والـ N يعني activity network، والـ G يعني Gantt chart.'))}
          <${Sort} id="draws" bins=${[['W', 'WBS'], ['N', 'Network'], ['G', 'Gantt']]} items=${A ? [['شجرة بالمطلوب، من غير ترتيب ولا وقت', 0], ['مربعات فيها المدد وأسهم للـ dependencies', 1], ['خطوط على محور الزمن', 2], ['منها بنطلّع المسارات والـ critical path', 1], ['بتبيّن إيه شغال مع إيه يوم 50', 2], ['المشروع فوق، وتحته أجزاء أصغر', 0]] : [['A tree of what must be done, no order, no time', 0], ['Boxes with durations, arrows for dependencies', 1], ['Bars on a time scale', 2], ['Used to find the paths and the critical path', 1], ['Shows what runs in parallel on day 50', 2], ['The project on top, smaller tasks below', 0]]} />`, t('Three drawings', 'التلات رسومات')),

        page(html`
          <${H1}>${t('Two numbers going forward', 'رقمين وإحنا رايحين')}</${H1}>
          <${Def}>${X('<b>ES</b> (earliest start): the earliest time a task can begin, when all the tasks it depends on are finished.', 'الـ <b>ES</b> (earliest start): أقرب وقت الـ task تقدر تبدأ فيه، لما كل اللي معتمدة عليهم يخلصوا.')}</${Def}>
          ${U('ES = max(EF of all predecessors)', 'EF = ES + duration')}
          <${UL} items=${A ? ['خد <b>أكبر</b> EF في اللي قبلها. ولو مفيش حاجة قبلها، يبقى 0.', 'الـ <b>EF</b> (earliest finish) هو الـ ES زائد المدة.', 'لو معاك ES و EF، تطلّع المدة بالطرح:'] : ['Take the <b>largest</b> EF of the predecessors. No predecessor: 0.', '<b>EF</b> (earliest finish) = ES + duration.', 'If the table gives ES and EF, go the other way:']} />
          ${U('<b>duration = EF - ES</b>')}
          <${Grow} />
          <${Talk} who="dev">${X('Why the largest? Because I cannot start until the <b>last</b> one is done.', 'ليه الأكبر؟ عشان مش هقدر أبدأ غير لما <b>آخر واحد</b> يخلص.')}</${Talk}>`, t('ES and EF', 'الـ ES والـ EF')),

        page(html`
          <${H1}>${t('Three more coming back', 'وتلاتة وإحنا راجعين')}</${H1}>
          <${UL} items=${A ? ['الـ <b>LF</b> (latest finish): آخر وقت الـ task تخلص فيه من غير ما تأخر المشروع.', 'الـ <b>LS</b> (latest start): آخر وقت تبدأ فيه.', 'الـ <b>slack</b> أو float: قد إيه تقدر تتأخر من غير ما المشروع يتأخر.'] : ['<b>LF</b> (latest finish): the latest time a task may end without delaying the project.', '<b>LS</b> (latest start): the latest time it may begin.', '<b>Slack</b> (float): how long the task can be late without delaying the project.']} />
          ${U('LF = min(LS of all successors)', 'LS = LF - duration', 'Slack = LS - ES = LF - EF')}
          ${S('For a last task, LF is the project duration.', 'آخر task الـ LF بتاعها هو مدة المشروع كله.')}
          <${Def}>${X('Tasks with <b>slack 0 are critical</b>.', 'أي task الـ <b>slack بتاعها 0 تبقى critical</b>.')}</${Def}>
          ${S('‡ The slides print only ES and EF, and find the critical path as the longest path. LS, LF and slack are the standard check, and they give the same path.', '‡ السلايدات كاتبة ES و EF بس، وبتطلّع الـ critical path بأطول مسار. الـ LS والـ LF والـ slack مراجعة معروفة، وبتطلّع نفس المسار.')}`, t('LS, LF and slack', 'الـ LS والـ LF والـ slack')),

        page(html`<${Hand}>${t('forward: max. backward: min.', 'رايح: الأكبر. راجع: الأصغر.')}</${Hand}>${PQs([xq('x-12', /^A task has ES = 12/), pq('p-105', /^In the MIS problem the table gives Code database/)])}`),
        page(html`
          <${H1}>${t('The exam question', 'سؤال الامتحان')}</${H1}>
          <${Box} kind="exam" title=${t('Final 2025/26, Question 3', 'فاينل 2025/26، السؤال التالت')}><p className="hf-se10-ans">Assume you are the project manager of a software project requiring the following activities. <b>Draw the activity network and Gantt chart for the next project, and show the critical path.</b></p></${Box}>
          <${TB} ltr=${true} head=${true} cols="1.8fr 1fr 1fr" rows=${[['Task', 'ES', 'EF'], ['Specification', '0', '15'], ['Design database', '15', '60'], ['Design GUI part', '15', '45'], ['Code database', '60', '165'], ['Code GUI part', '45', '90'], ['Integrate and test', '165', '285'], ['Write user manual', '15', '75']]} />
          ${S('It is the MIS problem of the slides, word for word. No durations, no arrows: <b>you find both</b>.', 'دي مسألة الـ MIS بتاعة السلايدات بالنص. مفيش مدد ولا أسهم: <b>إنت اللي تطلّعهم</b>.')}`, t('The MIS problem', 'مسألة الـ MIS')),

        page(html`
          ${Pen('Step 1: the durations', 'الخطوة 1: المدد', S('Duration = EF - ES. Fill the column.', 'المدة هي الـ EF ناقص الـ ES. املا العمود.'))}
          <${Fill} id="f-dur" k="mis" show=${['es', 'ef']} ask=${['d']} />
          <${Grow} />
          <${Hand}>${t('without these there is no network', 'من غيرهم مفيش شبكة')}</${Hand}>`),

        page(html`
          <${H2}>${t('Step 2: who waits for whom?', 'الخطوة 2: مين مستني مين؟')}</${H2}>
          <${Def}>${X('A task depends on the task whose <b>EF equals its ES</b>.', 'الـ task معتمدة على اللي الـ <b>EF بتاعها بيساوي الـ ES بتاعتها</b>.')}</${Def}>
          <${TB} cols="1.1fr 1.4fr" rows=${A ? [['تبدأ عند 15', 'الـ Design database والـ Design GUI والـ user manual: بعد الـ Specification'], ['تبدأ عند 60', 'الـ Code database: بعد Design database'], ['تبدأ عند 45', 'الـ Code GUI: بعد Design GUI'], ['تبدأ عند 165', 'الـ Integrate and test: محتاجة <b>الكودين</b>']] : [['Starts at 15', 'Design database, Design GUI, user manual: after Specification'], ['Starts at 60', 'Code database: after Design database'], ['Starts at 45', 'Code GUI: after Design GUI'], ['Starts at 165', 'Integrate and test: needs <b>both</b> codes']]} />
          ${U('ES = max(165, 90) = <b>165</b>')}
          <${Grow} />
          <${Talk} who="bug">${X('Forget the arrow from Code GUI. Please.', 'انسى سهم الـ Code GUI. عشان خاطري.')}</${Talk}>`),

        page(html`
          <${H2}>${t('Step 3: draw the network', 'الخطوة 3: ارسم الشبكة')}</${H2}>
          ${S('Each box holds a task and its <b>duration</b>. Arrows show the dependencies. The last box is <b>Finish</b>, with duration 0.', 'كل مربع فيه الـ task و<b>مدتها</b>. والأسهم بتقول مين قبل مين. وآخر مربع اسمه <b>Finish</b> ومدته 0.')}
          <${Net} k="mis" crit=${false} seen=${() => false} />
          <${Hand}>${t('two arrows reach Finish: Integrate and Manual', 'سهمين بيوصلوا للـ Finish: الـ Integrate والـ Manual')}</${Hand}>`, t('The activity network', 'الـ activity network')),
        page(fig('se-10-net', 'Fill the boxes: ES, duration, EF', 'املا المربعات: ES والمدة و EF')),

        page(html`
          ${Pen('Your turn, a new project', 'دورك، مشروع جديد', S('Forward pass: fill ES and EF.', 'وإنت رايح: املا الـ ES والـ EF.'))}
          <${Fill} id="f-pq" k="pq" show=${['d', 'p']} ask=${['es', 'ef']} />
          <${Grow} />
          <${Hand}>${t('S waits for two tasks. So does U.', 'الـ S مستنية اتنين. والـ U كمان.')}</${Hand}>`),

        page(html`
          <${H1}>${t('The Critical Path Method', 'الـ Critical Path Method')}</${H1}>
          <${Def}>${X('The <b>minimum time (MT) to complete the project is the maximum of all paths from start to finish</b>.', '<b>أقل وقت (MT) لإنهاء المشروع هو أكبر مسار من البداية للنهاية</b>.')}</${Def}>
          ${U('Database: 15+45+105+120 = <b>285</b>', 'GUI:      15+30+45+120 = 210', 'Manual:   15+60 = 75', 'MT = max(285, 210, 75) = <b>285</b>')}
          <${Box} kind="brain">${S('<b>Minimum</b> time, <b>maximum</b> path. Is that a mistake?', 'أقل وقت و<b>أكبر</b> مسار. هي دي غلطة؟')}</${Box}>
          ${S('No. The paths run at the same time, but the project ends only when the <b>longest</b> one ends. So it cannot take less than the longest path.', 'لأ. المسارات شغالة مع بعض، بس المشروع مش بيخلص غير لما <b>الأطول</b> يخلص. فمينفعش ياخد أقل منه.')}`, t('Critical Path Method', 'الـ CPM')),
        page(fig('se-10-paths', 'Three paths, one winner', 'تلات مسارات، وواحد بيحكم')),
        page(html`
          <${Dumb} qa=${A ? [
            ['الـ critical path هو أكتر مسار فيه tasks؟', 'لأ. هو الأطول في <b>الوقت</b>، مش في العدد.'],
            ['لو جمعت مدد كل الـ tasks؟', 'تطلع 420. وده صح بس لو مفيش حاجتين شغالين مع بعض.'],
            ['ينفع يبقى فيه اتنين critical paths؟', 'أيوه، لو مسارين ليهم نفس أكبر مجموع. هتشوفها في تمرين A لـ L.']
          ] : [
            ['Is the critical path the one with the most tasks?', 'No. It is the longest in <b>time</b>, not in number of tasks.'],
            ['What if I add the durations of all tasks?', 'You get 420. That is right only if no two tasks ran in parallel.'],
            ['Can there be two critical paths?', 'Yes, when two paths have the same maximum. You will meet that in exercise A to L.']
          ]} />
          <${Grow} />
          <${Talk} who="lens">${X('Write the name of every task on the path, then the sum.', 'اكتب اسم كل task على المسار، وبعدها المجموع.')}</${Talk}>`),

        page(html`
          <${H1}>${t('Now walk backwards', 'دلوقتي ارجع لورا')}</${H1}>
          ${S('Start from 285, the end of the project.', 'ابدأ من 285، آخر المشروع.')}
          ${U('Integrate: LF 285, LS 165', 'Code DB:   LS = 165-105 = 60', 'Code GUI:  LS = 165-45 = 120', 'Design GUI: LF 120, LS 90')}
          ${S('Specification has <b>three</b> successors, with LS 15, 90 and 225. Take the <b>smallest</b>:', 'الـ Specification بعدها <b>تلاتة</b>، والـ LS بتاعتهم 15 و 90 و 225. خد <b>الأصغر</b>:')}
          ${U('LF = min(15, 90, 225) = <b>15</b>', 'LS = 15 - 15 = 0')}
          <${Grow} />
          <${Hand}>${t('forward takes max, backward takes min', 'رايح الأكبر، راجع الأصغر')}</${Hand}>`, t('The backward pass', 'الرجوع لورا')),
        page(fig('se-10-back', 'LS, slack, LF', 'الـ LS والـ slack والـ LF')),
        page(html`
          <${H2}>${t('The full MIS table', 'جدول الـ MIS كامل')}</${H2}>
          <${Tab} k="mis" pred=${false} />
          ${S('Slack 0: Specification, Design database, Code database, Integrate and test. Exactly the critical path.', 'اللي الـ slack بتاعهم 0 أربعة: <span class="ltr">Spec, Design DB, Code DB, Integrate</span>وهم الـ critical path بالظبط.')}
          <${Box} kind="watch">${S('The 75 days of the two GUI tasks are <b>shared</b>. If Design GUI uses them all, none is left for Code GUI.', 'الـ 75 يوم بتوع الاتنين GUI <b>مشتركين</b>. لو Design GUI خلصتهم، مش هيفضل حاجة لـ Code GUI.')}</${Box}>`, t('Slack in the MIS problem', 'الـ slack في الـ MIS')),
        page(html`
          <${Interview} title=${t('Slack speaks', 'الـ slack بيتكلم')} sub=${t('Tonight\'s guest is never in a hurry', 'ضيفنا الليلة عمره ما كان مستعجل')} lines=${A ? [
            ['إحنا', 'إنت مين بالظبط؟'], ['الـ Slack', 'أنا الوقت اللي تقدر تضيّعه من غير ما المشروع يتأخر.'],
            ['إحنا', 'والـ user manual؟'], ['الـ Slack', 'مديها 210 يوم. مدلعة.'],
            ['إحنا', 'والـ Code database؟'], ['الـ Slack', 'صفر. لو اتأخرت يوم، المشروع كله يتأخر يوم.'],
            ['إحنا', 'يعني لو task ليها slack مفيش خوف؟'], ['الـ Slack', 'لحد ما أخلص. بعدي بيبدأ التأخير بجد.']
          ] : [
            ['HF', 'What are you, exactly?'], ['Slack', 'The time you may waste without delaying the project.'],
            ['HF', 'And the user manual?'], ['Slack', 'I gave it 210 days. Spoiled.'],
            ['HF', 'Code database?'], ['Slack', 'Zero. One day late there is one day late for everybody.'],
            ['HF', 'So a task with slack is safe?'], ['Slack', 'Until I run out. After me the real delay starts.']
          ]} />
          <${Grow} />
          ${U('one task slips:', 'slip &gt; slack:  delay = slip - slack', 'slip &lt;= slack: no delay')}`),
        page(html`${PQs([pq('p-tf', /^A task on the critical path is delayed by 3 days/), xq('x-145', /Code GUI part takes 145 days/)])}`),
        page(html`
          <${H1}>${t('Bars on a time axis', 'خطوط على محور الزمن')}</${H1}>
          <${Def}>${X('A <b>Gantt chart</b> has time on the horizontal axis and one bar for each task. The bar <b>starts at ES</b> and its length is the <b>duration</b>.', 'الـ <b>Gantt chart</b>: الوقت بالعرض، ولكل task خط. الخط <b>بيبدأ عند الـ ES</b> وطوله هو <b>المدة</b>.')}</${Def}>
          <${Gantt} k="mis" rh=${24} />
          <${UL} items=${A ? ['الملون هو الشغل، والمتقطع هو الـ <b>slack</b> (في السلايد لونه أبيض).', 'الـ tasks الـ critical <b>مفيهاش slack</b>.'] : ['Filled = the work. Dashed = the <b>slack</b> (white on the slide).', 'Critical tasks have <b>no slack part</b>.']} />
          <${Grow} />
          <${Hand}>${t('step 5 of the exam answer', 'الخطوة الخامسة في إجابة الامتحان')}</${Hand}>`, t('The Gantt chart', 'الـ Gantt chart')),
        page(fig('se-10-gantt', 'Who is working today?', 'مين شغال النهارده؟')),
        page(html`
          <${H2}>${t('Trust the table, not the drawing', 'صدّق الجدول مش الرسمة')}</${H2}>
          ${S('‡ The slide chart prints calendar dates that do not match its own table. With 30-day months:', '‡ رسمة السلايد كاتبة تواريخ مش ماشية مع الجدول بتاعها. لو الشهر 30 يوم:')}
          ${U('day 15 = Jan 15, day 45 = Feb 15', 'day 60 = March 1, day 165 = June 15', '<b>day 285 = Oct 15</b>')}
          ${S('The slide writes Jan 1, Jan 15, March 15, April 1, July 15, Nov 15: after January it is one month late.', 'السلايد كاتبة: <span class="ltr">Jan 1, Jan 15, March 15, April 1, July 15, Nov 15</span>يعني بعد يناير كله متأخر شهر.')}
          ${S('‡ It also leaves Design GUI only up to day 60 (its slack is 75) and ends the work of the manual at day 45 (its EF is 75).', '‡ وكمان مدية الـ Design GUI لحد يوم 60 بس (والـ slack بتاعه 75)، ومخلصة شغل الـ manual يوم 45 (والـ EF بتاعه 75).')}
          <${Box} kind="watch">${S('In the exam number the axis with the days of the table: 0, 15, 45, 60, 75, 90, 165, 285. This is always right.', 'في الامتحان رقّم المحور بأيام الجدول: <span class="ltr">0, 15, 45, 60, 75, 90, 165, 285</span>دي صح دايمًا.')}</${Box}>`),
        page(html`
          ${Pen('Draw one yourself', 'ارسم واحد بنفسك', S('Project P to U: P 3; Q 5 after P; R 2 after P; S 4 after Q and R; T 6 after R; U 1 after S and T. Move every bar to its ES.', 'مشروع P لـ U: <span class="ltr">P 3 | Q 5 (P) | R 2 (P)<br>S 4 (Q, R) | T 6 (R) | U 1 (S, T)</span>حرّك كل خط للـ ES بتاعه. اللي بين القوسين هو اللي قبلها.'))}
          <${Bars} />`),
        page(html`
          <${H2}>${t('The exam answer, all of it', 'إجابة الامتحان كاملة')}</${H2}>
          <${Reveal} id="x-mis"><${Ans} lines=${['<b>1. Durations</b> = EF - ES: 15, 45, 30, 105, 45, 120, 60.', '<b>2. Network:</b> Spec to Design DB, Design GUI and User manual. Design DB to Code DB. Design GUI to Code GUI. Both codes to Integrate and test. Integrate and the manual to Finish (0).', '<b>3. Paths:</b> 15+45+105+120 = <b>285</b>; 15+30+45+120 = 210; 15+60 = 75.', '<b>Critical path:</b> Specification, Design database, Code database, Integrate and test. Minimum time = 285 days.', '<b>4. Slack:</b> 0 on the critical path, 75 for the two GUI tasks, 210 for the manual.', '<b>5. Gantt chart:</b> one bar per task from ES to EF, axis 0, 15, 45, 60, 75, 90, 165, 285.']} /></${Reveal}>
          <${Grow} />
          <${Talk} who="lens">${X('Draw both: the network <b>and</b> the Gantt chart. Then mark the critical path.', 'ارسم الاتنين: الشبكة <b>و</b> الـ Gantt chart. وبعدين علّم الـ critical path.')}</${Talk}>
          <${Hand}>${t('try on paper first, then open it', 'جرّب على ورقة الأول، وبعدين افتحها')}</${Hand}>`, t('The exam answer', 'إجابة الامتحان')),
        page(html`
          <${H1}>${t('Twelve tasks, A to L', 'اتناشر task من A لـ L')}</${H1}>
          <${TB} ltr=${true} head=${true} cols="auto 1.9fr auto auto auto" rows=${[['', 'Description', 'Who', 'Days', 'After'], ['A', 'User interface design', 'Jo', '2', '-'], ['B', 'UI prototype', 'Jo', '3', 'A'], ['C', 'Evaluate / repair UI', 'Jo', '4', 'B'], ['D', 'Implement UI', 'Jo', '4', 'C, F'], ['E', 'System design', 'Ann', '3', '-'], ['F', 'Class design', 'Ann, Li', '4', 'E'], ['G', 'Base logic', 'Li', '4', 'F'], ['H', 'Encryption', 'Ann', '6', 'F'], ['I', 'Communication', 'Ravi', '5', 'F'], ['J', 'Directory crawler', 'Li', '4', 'F ‡'], ['K', 'Integration testing', 'all', '2', 'D,G,H,I,J'], ['L', 'System test', 'David', '3', 'K']]} />
          ${S('<b>Draw the Gantt chart, write the critical path, and calculate the completion time if H, E and K slip 2 days each.</b>', '<b>ارسم الـ Gantt chart، واكتب الـ critical path، واحسب وقت الانتهاء لو H و E و K اتأخروا يومين يومين.</b>')}`, t('Exercise A to L', 'تمرين A لـ L')),
        page(html`
          <${H2}>${t('The mystery of task J', 'لغز الـ task اللي اسمها J')}</${H2}>
          <${Talk} who="table">${X('My row says: J depends only on <b>F</b>. It could start at day 7.', 'الصف بتاعي بيقول: J معتمدة على <b>F</b> بس. يعني تبدأ يوم 7.')}</${Talk}>
          <${Talk} who="clock" flip=${true}>${X('But the slide\'s Gantt chart starts J at day <b>11</b>, when G ends!', 'بس الـ Gantt بتاع السلايد بيبدأ J يوم <b>11</b>، لما G تخلص!')}</${Talk}>
          <${Talk} who="dev">${X('I am Li. I do <b>both G and J</b>. I have two hands, not four.', 'أنا Li. أنا اللي بعمل <b>G و J</b>. وعندي إيدين اتنين بس.')}</${Talk}>
          <${Box} kind="watch">${S('‡ The slide is not consistent. Its answer (20 days) is right only with <b>J after G</b>, so we use that. In an exam write the dependency you used.', '‡ السلايد متناقضة. إجابتها (20 يوم) مش بتطلع غير لو <b>J بعد G</b>، فإحنا ماشيين عليها. وفي الامتحان اكتب إنت معتبر J بعد مين.')}</${Box}>`, t('J after G or F?', 'الـ J بعد مين؟')),
        page(html`
          ${Pen('Forward pass, J after G', 'رايح، والـ J بعد G', null)}
          <${Fill} id="f-al" k="al" show=${['d', 'p']} ask=${['es', 'ef']} />`),
        page(html`
          <${H2}>${t('Tap the critical path', 'دوس على الـ critical path')}</${H2}>
          <${Path} id="cp-al" k="al" />`),
        page(html`
          <${H2}>${t('All the paths', 'كل المسارات')}</${H2}>
          ${U('<b>E F G J K L = 3+4+4+4+2+3 = 20</b>', 'A B C D K L = 2+3+4+4+2+3 = 18', 'E F H K L = 3+4+6+2+3 = 18', 'E F I K L = 3+4+5+2+3 = 17', 'E F D K L = 3+4+4+2+3 = 16', 'E F G K L = 3+4+4+2+3 = 16')}
          <${Def}>${X('<b>Critical path: E, F, G, J, K, L. The project takes 20 days.</b> This is the slide answer.', 'الـ <b>critical path</b> هو <span class="ltr"><b>E, F, G, J, K, L</b></span>والمشروع <b>20 يوم</b>. ودي إجابة السلايد.')}</${Def}>
          ${S('‡ With the printed table only (J after F): J runs from 7 to 11, K starts at 13, and it takes <b>18 days</b> with two critical paths:', '‡ لو مشيت على الجدول المطبوع بس (J بعد F): الـ J من 7 لـ 11، والـ K تبدأ 13، والمشروع <b>18 يوم</b> وفيه مسارين critical:')}
          ${U('A B C D K L', 'E F H K L')}`, t('Paths and answer', 'المسارات والإجابة')),
        page(html`${Q(mq('l-al', /which tasks construct the critical path\?/))}
          <${Grow} />
          ${S('Watch K: it waits for <b>five</b> tasks.', 'خد بالك من K: مستنية <b>خمس</b> tasks.')}
          ${U('ES(K) = max(13,11,13,12,15) = <b>15</b>')}`),
        page(fig('se-10-al', 'Tap a task, see its reason', 'دوس على task وشوف السبب')),
        page(html`
          <${H1}>${t('Three tasks slip', 'تلاتة اتأخروا')}</${H1}>
          ${U('H = 6 + 2 = 8', 'E = 3 + 2 = 5', 'K = 2 + 2 = 4')}
          <${Box} kind="brain">${S('Three slips of 2 days. So the project is 6 days late, right?', 'تلات تأخيرات كل واحد يومين. يبقى المشروع اتأخر 6 أيام، صح؟')}</${Box}>
          ${S('Do not just add. <b>Calculate ES and EF again</b>:', 'متجمعش وخلاص. <b>احسب الـ ES والـ EF من الأول</b>:')}
          ${U('E ends 5, F 9, G 13, J 17', 'H = 9 + 8 = 17', 'K: 17 to 21', 'L: 21 to <b>24</b>')}
          <${Def}>${X('<b>The completion time is 24 days</b>, 4 days late.', '<b>المشروع بيخلص في 24 يوم</b>، يعني متأخر 4 أيام.')}</${Def}>`, t('H, E and K slip', 'لما H و E و K يتأخروا')),
        page(fig('se-10-slip', 'Make them late', 'أخّرهم بإيدك')),
        page(html`
          <${H2}>${t('Why 4 and not 6?', 'ليه 4 مش 6؟')}</${H2}>
          <${UL} items=${A ? ['الـ E والـ K على الـ critical path: كل واحدة زودت <b>يومين</b>.', 'الـ H كان عندها <b>slack يومين</b>، فالتأخير بتاعها اتبلع.'] : ['E and K are critical: each adds <b>2 days</b>.', 'H has a <b>slack of 2</b>, so its slip is absorbed.']} />
          ${S('After the slip there are <b>two critical paths</b>, both 24 days. H has no slack left.', 'بعد التأخير بقى فيه <b>مسارين critical</b>، كل واحد 24 يوم. والـ H مبقاش عندها slack.')}
          ${U('E F G J K L = 5+4+4+4+4+3 = 24', 'E F H K L   = 5+4+8+4+3   = 24')}
          ${S('‡ With J after F it is also 24 days, but the only critical path is E, F, H, K, L.', '‡ لو J بعد F برضه 24 يوم، بس الـ critical path الوحيد <bdi dir="ltr">E, F, H, K, L</bdi>.')}`),
        page(html`${Q(mq('l-slip', /the tasks H, E and K slip 2 days each/))}
          <${Grow} />
          <${Talk} who="mgr">${X('A slip eats the slack first. Only what is left delays the project.', 'التأخير بياكل من الـ slack الأول. واللي يفضل هو اللي بيأخر المشروع.')}</${Talk}>`),
        page(html`
          <${H1}>${t('Homework 1: T1 to T8', 'الواجب الأول: T1 لـ T8')}</${H1}>
          <${TB} ltr=${true} head=${true} cols="auto 1fr auto" rows=${[['', 'Task', 'p-months'], ['T1', 'Requirements', '1'], ['T2', 'Design', '2'], ['T3', 'Code actuator', '2'], ['T4', 'Code sensor', '5'], ['T5', 'Code user interface', '3'], ['T6', 'Code control', '1'], ['T7', 'Integrate and test', '6'], ['T8', 'User manual', '3']]} />
          ${U('T1 &lt;= T2 &lt;= {T3,T4,T5,T6} &lt;= T7')}
          ${S('T2 after T1, the four coding tasks after T2, and T7 after all four.', 'الـ T2 بعد T1، والأربعة بتوع الكود بعد T2، والـ T7 بعد الأربعة كلهم.')}
          ${S('‡ Assumption: <b>one person works on each task</b>, so 1 person-month = 1 month. Write it in your answer.', '‡ فرض: <b>شخص واحد على كل task</b>، فالـ person-month بشهر. اكتبه في إجابتك.')}`, t('Homework 1', 'الواجب الأول')),
        page(fig('se-10-hw1', 'Network, table, chart', 'شبكة وجدول و chart')),
        page(html`
          <${H2}>${t('Our solution', 'الحل بتاعنا')}</${H2}>
          ${S('The slides leave it unsolved; this is ours.', 'السلايدات سايباه من غير حل، وده الحل من عندنا.')}
          ${U('<b>through T4: 1+2+5+6 = 14</b>', 'through T5: 1+2+3+6 = 12', 'through T3: 1+2+2+6 = 11', 'through T6: 1+2+1+6 = 10', 'T8 alone:   3')}
          <${Def}>${X('<b>Critical path: T1, T2, T4, T7. Duration 14 months.</b>', 'الـ critical path هو <b><bdi dir="ltr">T1, T2, T4, T7</bdi></b> والمدة <b>14 شهر</b>.')}</${Def}>
          ${S('Slack: T3 has 3, T5 has 2, T6 has 4, T8 has 11.', 'الـ slack: عند T3 تلاتة، و T5 اتنين، و T6 أربعة، و T8 حداشر.')}
          <${Grow} />
          ${S('T7 and T8 both lead to Finish. If you draw T8 after T1, as the manual in the MIS problem, it runs from 1 to 4 and nothing else changes.', 'الـ T7 والـ T8 الاتنين بيروحوا للـ Finish. ولو رسمت T8 بعد T1، زي الـ manual في الـ MIS، هتبقى من 1 لـ 4 ومفيش حاجة تانية هتتغير.')}`),
        page(html`${Q(mq('l-hw1', /^HW1 of the lecture/))}
          <${Grow} />
          <${Talk} who="lens">${X('T3 to T6 run together. Only the longest of them counts.', 'من T3 لـ T6 شغالين مع بعض. اللي بيتحسب هو الأطول فيهم بس.')}</${Talk}>`),

        page(html`
          <${H1}>${t('Homework 2: in weeks', 'الواجب التاني: بالأسابيع')}</${H1}>
          <${TB} ltr=${true} head=${true} cols="1fr auto auto" rows=${[['Activity', 'Weeks', 'After'], ['1. Obtain requirements', '4', '-'], ['2. Analyze operations', '4', '-'], ['3. Define subsystems', '2', '1'], ['4. Develop database', '4', '1'], ['5. Make decision analysis', '3', '2'], ['6. Identify constraints', '2', '5'], ['7. Build module 1', '8', '3, 4, 6'], ['8. Build module 2', '12', '3, 4, 6'], ['9. Build module 3', '18', '3, 4, 6'], ['10. Write report', '10', '6'], ['11. Integration and test', '8', '7, 8, 9'], ['12. Implementation', '2', '10, 11']]} />
          <${Hand}>${t('two starting activities: 1 and 2', 'عنده بدايتين: 1 و 2')}</${Hand}>`, t('Homework 2', 'الواجب التاني')),
        page(html`${Q(mq('l-hw2', /^HW2 of the lecture: activities 3, 4 and 6/))}
          <${Grow} />
          <${UL} items=${A ? ['من 1 لـ 3 و 4. ومن 2 لـ 5 وبعدها 6.', 'من 3 و 4 و 6 لكل واحد من 7 و 8 و 9.', 'من 6 كمان لـ 10. ومن 7 و 8 و 9 لـ 11. ومن 10 و 11 لـ 12.'] : ['1 goes to 3 and 4. 2 goes to 5, then 6.', '3, 4 and 6 all go to 7, 8 and 9.', '6 also goes to 10. 7, 8, 9 go to 11. 10 and 11 go to 12.']} />`),
        page(fig('se-10-hw2', 'Check every number', 'راجع كل رقم')),
        page(html`
          <${H2}>${t('Our solution', 'الحل بتاعنا')}</${H2}>
          ${S('Unsolved on the slides too. The key starts:', 'ده كمان من غير حل في السلايدات. وأهم البدايات:')}
          ${U('7, 8, 9: max(6, 8, 9) = <b>9</b>', '11: max(17, 21, 27) = <b>27</b>', '12: max(19, 35) = <b>35</b>')}
          <${Def}>${X('<b>Critical path: 2, 5, 6, 9, 11, 12</b><br>4+3+2+18+8+2 = <b>37 weeks</b>', 'الـ critical path هو <span class="ltr"><b>2, 5, 6, 9, 11, 12</b><br>4+3+2+18+8+2 = <b>37 weeks</b></span>')}</${Def}>
          <${Box} kind="watch">${S('The next path is 1, 4, 9, 11, 12 = 36 weeks. Activities 1 and 4 have a slack of only <b>1 week</b>. Watch them.', 'المسار اللي بعده <bdi dir="ltr">1, 4, 9, 11, 12</bdi> وده 36 أسبوع. يعني 1 و 4 عندهم slack <b>أسبوع واحد</b> بس. عينك عليهم.')}</${Box}>
          <${Grow} />
          <${Hand}>${t('almost critical is still dangerous', 'شبه critical برضه خطر')}</${Hand}>`),

        page(html`
          <${H1}>${t('Let a program draw it', 'خلّي برنامج يرسمها')}</${H1}>
          ${S('Lab part: the older lab 3 and the <b>Microsoft Project 2007</b> handout.', 'جزء الـ lab: من الـ lab 3 الأقدم و handout الـ <b>Microsoft Project 2007</b>.')}
          <${Def}>${X('A <b>project</b> is a well-defined sequence of events with an identifiable <b>beginning and ending</b>.', 'الـ <b>project</b> سلسلة أحداث محددة ليها <b>بداية ونهاية</b> معروفين.')}</${Def}>
          ${S('A <b>process</b> is different: a project always has a point when it is complete.', 'وده الفرق بينه وبين الـ <b>process</b>: الـ project دايمًا ليه نقطة بيبقى خلص عندها.')}
          <${Def}>${X('<b>Project management</b> is the planning, organising and managing of tasks and resources to accomplish a defined objective, usually with constraints of <b>time and cost</b>.', 'الـ <b>project management</b>: تخطيط وتنظيم وإدارة الـ tasks والـ resources عشان هدف محدد، غالبًا في حدود <b>وقت وتكلفة</b>.')}</${Def}>
          ${S('Three phases: <b>creating the project plan, managing the project, progress reporting</b>.', 'تلات مراحل: <b>عمل الخطة، وإدارة المشروع، وتقارير التقدم</b>.')}`, t('Microsoft Project', 'الـ Microsoft Project')),
        page(html`
          <${H2}>${t('Six steps to set up a project', 'ست خطوات لتجهيز المشروع')}</${H2}>
          <${TB} cols="auto 1fr" rows=${A ? [['1', 'تحدد الـ schedule: أيام الشغل والأجازات'], ['2', 'تحدد الأهداف والمطلوب: مراحل و tasks و milestones ومدد'], ['3', 'تحدد ترتيب الـ tasks'], ['4', 'توزع الـ resources'], ['5', 'تراجع الخطة'], ['6', 'حاجات تخطيط زيادة: الميزانية، ومين محتاج يعرف الحالة']] : [['1', 'Set a schedule: work days and holidays'], ['2', 'Define the goals and what needs to be done: phases, tasks, milestones, durations'], ['3', 'Determine the sequence of tasks'], ['4', 'Assign resources'], ['5', 'Review the plan'], ['6', 'Additional planning issues: budget, who needs status information']]} />
          <${Grow} />
          <${Talk} who="lens">${X('These six are the <b>handout\'s</b> steps. The seven at the start are the <b>slide\'s</b>. Do not mix them.', 'الستة دول بتوع الـ <b>handout</b>. والسبعة اللي في الأول بتوع <b>السلايد</b>. متلخبطش بينهم.')}</${Talk}>`),
        page(html`
          <${H2}>${t('CPM, PERT, Gantt in the handout', 'الـ CPM والـ PERT والـ Gantt')}</${H2}>
          <${TB} cols="auto 1fr" rows=${A ? [['CPM', '<b>موديل رياضي</b> بيشوف العلاقات بين الـ tasks ومددها وقيود الـ resources، عشان يعرف مين <b>critical</b>: اللي تأخيرها ممكن يأثر على <b>تاريخ النهاية</b>.'], ['PERT', 'اختصار <span class="ltr">Program Evaluation Review Technique</span>رسمة <b>شبكة</b> بتوضح الـ tasks <b>مربوطة</b> إزاي. للعلاقات أكتر من المواعيد.'], ['Gantt', 'رسمة عملها <b>Henry L. Gantt</b> بتبين الأنشطة على <b>محور زمن</b>. هي الـ <b>default view</b>: الجدول شمال والرسمة يمين.']] : [['CPM', 'A <b>mathematical model</b> that takes into account the relationships between tasks, their duration and resource constraints, to identify the <b>critical</b> tasks: those whose delay could affect the <b>end date</b>.'], ['PERT', '<b>Program Evaluation Review Technique</b>: a <b>network chart</b> of how tasks are <b>linked</b>. Use it when relationships matter more than the time schedule.'], ['Gantt', 'A charting system by <b>Henry L. Gantt</b>: activities across a <b>time scale</b>. The <b>default view</b>: entry table on the left, chart on the right.']]} />`, t('CPM, PERT and Gantt', 'الـ CPM والـ PERT والـ Gantt')),
        page(html`
          <${H1}>${t('The lab, steps 1 to 3', 'الـ lab، خطوات 1 لـ 3')}</${H1}>
          ${S('<b>1. Task names</b> go in the <b>Task Name</b> column. The lab project has 13 tasks for buying from a vendor: Draft RFP, Research Requirements, RFP Approval, Send RFPs to Vendors, Vendor 1, 2, 3...', '<b>أول خطوة:</b> أسماء الـ tasks في عمود الـ <b>Task Name</b>. مشروع الـ lab فيه 13 task للشراء من vendor: <span class="ltr">Draft RFP, Research Requirements, RFP Approval, Send RFPs to Vendors...</span>')}
          ${S('<b>2. Duration, start and finish.</b> The units:', '<b>تاني خطوة:</b> المدة والبداية والنهاية. والوحدات:')}
          ${U('m minutes  h hours  d days', 'w weeks    mo months  ? estimate')}
          ${S('Draft RFP takes 8 days, Tue 11/1/16 to Thu 11/10/16: ten calendar days, because the weekend is not worked.', 'الـ Draft RFP مدتها 8 أيام، من <bdi dir="ltr">Tue 11/1/16</bdi> لحد <bdi dir="ltr">Thu 11/10/16</bdi>: يعني 10 أيام في النتيجة، عشان الـ weekend مش محسوب.')}
          ${S('<b>3. Gantt chart.</b> A bar for each task. Duration <b>0</b> = a <b>milestone</b>, a <b>diamond</b>. Critical tasks are <b>red</b>.', '<b>تالت خطوة:</b> الـ Gantt chart، خط لكل task. اللي مدتها <b>0</b> اسمها <b>milestone</b> وشكلها <b>diamond</b>. والـ critical لونها <b>أحمر</b>.')}`, t('The lab steps', 'خطوات الـ lab')),
        page(html`
          <${H2}>${t('Step 4: links', 'الخطوة 4: الربط')}</${H2}>
          ${S('The task that must start or finish first is the <b>predecessor</b>. The other is the <b>successor</b>.', 'اللي لازم تبدأ أو تخلص الأول هي الـ <b>predecessor</b>. والتانية هي الـ <b>successor</b>.')}
          <${TB} cols="auto 1fr" rows=${A ? [['FS', 'من finish لـ start: العادي، زرار Link Tasks'], ['SS', 'من start لـ start'], ['FF', 'من finish لـ finish']] : [['FS', 'finish to start: the normal Link Tasks button'], ['SS', 'start to start'], ['FF', 'finish to finish']]} />
          <${Two} a=${['Lead', t('An <b>overlap</b> between linked tasks. A <b>negative</b> number: -1d.', '<b>تداخل</b> بين الـ tasks. رقم <b>بالسالب</b>: <bdi dir="ltr">-1d</bdi>.')]} b=${['Lag', t('A <b>gap</b> between them. A positive number: 1d.', '<b>فاصل</b> بينهم. رقم بالموجب: <bdi dir="ltr">1d</bdi>.')]} />
          <${Grow} />
          <${Hand}>${t('lead = less, lag = later', 'الـ lead بيقرّب، والـ lag بيبعّد')}</${Hand}>`, t('Links, lead and lag', 'الربط والـ lead والـ lag')),
        page(fig('se-10-links', 'Link A to B', 'اربط A بـ B')),
        page(html`${PQs([pq('p-mile', /^In Microsoft Project, a task with duration zero/), xq('x-lead', /^Two linked tasks should overlap by one day/)])}`),
        page(html`
          <${H2}>${t('Steps 5 and 6', 'الخطوة 5 و 6')}</${H2}>
          ${S('<b>5. Change schedule</b> (Options, Schedule): week starts on, default start and end time (8:00 AM, 5:00 PM).', '<b>خامس خطوة:</b> تغيير الـ schedule من Options وبعدها Schedule: بداية الأسبوع، ومواعيد الشغل من <bdi dir="ltr">8:00 AM</bdi> لـ <bdi dir="ltr">5:00 PM</bdi>.')}
          ${U('8 hours per day, 40 per week', '20 days per month')}
          ${S('<b>6. Baseline</b> (Tools, Tracking, Set Baseline). Save it <b>before the first task begins</b>. The <b>Tracking Gantt</b> view shows the plan and the baseline.', '<b>سادس خطوة:</b> الـ baseline، من <bdi dir="ltr">Tools, Tracking, Set Baseline</bdi>. احفظها <b>قبل ما أول task تبدأ</b>. والـ view اللي اسمه <b>Tracking Gantt</b> بيوريك الاتنين.')}
          <${Def}>${X('A <b>baseline</b> is a copy of the planned schedule, used to compare the plan with later versions.', 'الـ <b>baseline</b> نسخة من الـ schedule المخطط، بنقارن بيها الخطة باللي حصل بعد كده.')}</${Def}>
          <${H2}>${t('Summary tasks', 'الـ summary tasks')}</${H2}>
          ${S('The phases. The tasks under them are <b>subtasks</b>; <b>Indent</b> puts a task one level lower. A summary task is complete only when all its subtasks are. This outline is the <b>WBS</b> inside the program.', 'هي المراحل. واللي تحتها <b>subtasks</b>، والـ <b>Indent</b> بينزل الـ task مستوى. والـ summary مش بتخلص غير لما كل اللي تحتها يخلصوا. الشكل ده هو الـ <b>WBS</b> جوه البرنامج.')}`, t('Schedule, baseline, summary tasks', 'الـ schedule والـ baseline')),
        page(html`
          <${H2}>${t('What the doctors ask', 'الدكاترة بيسألوا في إيه')}</${H2}>
          <${UL} items=${A ? ['مسألة الـ <b>MIS</b> جت بالنص في فاينل 2025/26: شبكة و Gantt و critical path. الجدول فيه ES و EF بس، <b>فابدأ بالمدد</b>.', 'الامتحانات الأقدم (2021 لـ 2025) مفيهاش سؤال من المحاضرة دي.', 'المتوقع بعد كده: تمرين A لـ L بالتأخير، والواجب الأول والتاني. هم باقي مسائل نفس السلايدات.'] : ['The <b>MIS problem</b> came word for word in the final 2025/26: network, Gantt chart, critical path. The table has only ES and EF, <b>so find the durations first</b>.', 'The older papers (2021 to 2025) have no question from this lecture.', 'Likely next: exercise A to L with the slip, HW1 and HW2. They are the other problems in the same slides.']} />
          <${Grow} />
          <${Talk} who="cust">${X('So, 285 days?', 'يعني 285 يوم؟')}</${Talk}>
          <${Talk} who="mgr" flip=${true}>${X('285. And now I know which four tasks to guard.', 'أيوه 285. وبقيت عارف أنهي أربع tasks أحرسهم.')}</${Talk}>`, t('What the doctors ask', 'الدكاترة بيسألوا في إيه')),
        page(html`
          <${Bullets} items=${A ? ['الخطوات: حدد، كسّر، dependency، قدّر، resources، تواريخ، critical path.', 'الـ WBS إيه المطلوب، والشبكة الترتيب، والـ Gantt المواعيد.', 'المدة هي الـ EF ناقص الـ ES.', 'رايح: الـ ES أكبر EF قبلها. راجع: الـ LF أصغر LS بعدها.', 'أقل وقت هو أكبر مسار، والـ slack عليه 0.', 'مسألة الـ MIS بـ 285. و A لـ L بـ 20، وبعد التأخير 24.', 'الواجب الأول 14 شهر، والتاني 37 أسبوع.', 'الـ milestone مدتها 0 وشكلها diamond. والـ baseline قبل أول task.'] : ['Steps: identify, break down, dependency, estimate, resources, dates, critical path.', 'WBS = what. Network = order. Gantt = when.', 'Duration = EF - ES.', 'Forward: ES = max EF before it. Back: LF = min LS after it.', 'Minimum time = the maximum of all paths. Slack there is 0.', 'MIS 285. A to L 20 days, 24 after the slip.', 'HW1 14 months, HW2 37 weeks.', 'Milestone: duration 0, a diamond. Baseline: before the first task.']} />`, t('Bullet points', 'الخلاصة')),
        page(html`
          <div className="hf-end">
            <${H1}>${t('Finish, duration 0', 'الـ Finish، ومدته 0')}</${H1}>
            <${P}>${t('No slack left in this chapter. Now test it.', 'الفصل خلص ومفيش slack. جرّب نفسك بقى.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [10], t: Date.now() } }}>${t('Take the Lecture 10 quiz', 'حل كويز المحاضرة 10')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 10, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 10, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
