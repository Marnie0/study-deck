// Head First chapter for Logic Design Lecture 6 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Adders and comparators: combinational or sequential, the rules of composition, half-adder, full-adder, parallel adder, adder-subtractor, equality and magnitude comparators, ripple and look-ahead carry.
// Every fact and example comes from the lecture's notes (‡ = not on the slides, or a misprint corrected). Sums, carries and tables are computed here from the bits.
(function () {
  const H = window.HF; H.chapters.logic = H.chapters.logic || {};
  const { html, T, useState, useEffect } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-logic6')) {
    const s = document.createElement('style'); s.id = 'hf-css-logic6';
    s.textContent = `
.hfb .hf-logic6-ex{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 10px 7px; background:var(--paper); }
.hfb .hf-logic6-ex.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 26%, transparent); }
.hfb .hf-logic6-ex > b.t{ display:block; font:800 14px/1.3 var(--body); color:var(--hf-k); margin-bottom:3px; }
.hfb .hf-logic6-ex > p{ margin:0; font-size:14.2px; line-height:1.42; color:var(--ink); } .hf-ar .hf-logic6-ex > p, .hf-ar .hf-logic6-ex > b.t{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-logic6-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; direction:ltr; }
.hfb .hf-logic6-tb > span{ padding:3px 8px; font-size:13.8px; line-height:1.35; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; display:flex; align-items:center; }
.hfb .hf-logic6-tb > span.h{ font:800 13.2px/1.25 var(--body); background:var(--hf-line); color:var(--paper); border-top:0; }
.hfb .hf-logic6-tb > span.k{ background:var(--hf-grey); font-weight:700; } .hfb .hf-logic6-tb.m > span:not(.h){ font-family:var(--mono); justify-content:center; padding:2px 4px; } .hfb .hf-logic6-tb.m > span.h{ justify-content:center; text-align:center; padding:3px 3px; }
.hf-ar .hf-logic6-tb:not(.m) > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-logic6-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; counter-reset:c6; }
.hfb .hf-logic6-ol li{ position:relative; padding-left:27px; font-size:14.4px; line-height:1.4; color:var(--ink); counter-increment:c6; }
.hfb .hf-logic6-ol li::before{ content:counter(c6); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-logic6-ol li{ padding-left:0; padding-right:27px; line-height:1.58; font-family:"IBM Plex Sans Arabic", var(--body); } .hf-ar .hf-logic6-ol li::before{ left:auto; right:0; top:2px; }
.hfb .hf-logic6-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-logic6-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); min-width:0; }
.hfb .hf-logic6-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--hf-k); } .hfb .hf-logic6-two p{ margin:0; font-size:14px; line-height:1.36; color:var(--ink); } .hf-ar .hf-logic6-two p{ font-size:13.6px; line-height:1.55; }
.hfb .hf-logic6-big{ margin:0; text-align:center; direction:ltr; font:700 17px/1.45 var(--mono); color:var(--ink); background:var(--hf-grey); border-radius:7px; padding:6px 6px; } .hfb .hf-logic6-big small{ font:500 13px var(--body); color:var(--graphite); }
.hfb .hf-logic6-dr{ border:2px solid var(--hf-line); border-radius:8px; padding:9px; display:grid; gap:9px; background:var(--paper); }
.hfb .hf-logic6-tabs{ display:flex; gap:4px; direction:ltr; } .hfb .hf-logic6-tabs button{ flex:1 1 0; font:700 13.5px/1 var(--body); min-width:0; padding:0; min-height:30px; border-radius:5px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-logic6-tabs button.ok{ border-color:var(--ok); color:var(--ok); } .hfb .hf-logic6-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-logic6-dr p{ margin:0; font:600 14.5px/1.4 var(--body); color:var(--ink); min-height:40px; } .hf-ar .hf-logic6-dr p{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; min-height:45px; } .hfb .hf-logic6-dr p.f{ font-weight:500; padding:0 9px; border-inline-start:3px solid var(--hf-k); }
.hfb .hf-logic6-bits{ display:grid; justify-content:center; gap:5px; direction:ltr; } .hfb .hf-logic6-bits button{ height:38px; padding:0; font:700 18px/1 var(--mono); border-radius:6px; border:1.6px solid var(--hf-line); background:var(--paper); color:var(--ink); cursor:pointer; } .hfb .hf-logic6-bits button.on{ background:color-mix(in srgb, var(--hf-k) 22%, var(--paper)); border-color:var(--hf-k); }
.hfb .hf-logic6-dw{ direction:ltr; } .hfb .hf-logic6-dw .lok-svg{ --lok-k:var(--hf-k); }
.hfb .hf-logic6-dw .lok-svg.half{ max-width:none; } .hfb .hf-logic6-row{ display:grid; grid-template-columns:1fr 1fr; gap:8px; align-items:start; direction:ltr; }
.hfb .hf-logic6-ch{ display:grid; gap:5px; direction:ltr; } .hfb .hf-logic6-ch button{ min-width:0; font:700 13.5px/1.15 var(--body); min-height:34px; padding:3px 4px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-logic6-ch button.on{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); } .hfb .hf-logic6-ch button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); } .hfb .hf-logic6-ch button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 11%, var(--paper)); }
.hfb .hf-logic6-rp{ display:grid; gap:8px; direction:ltr; } .hfb .hf-logic6-rp .q{ margin:0 0 3px; font:600 13.8px/1.35 var(--body); color:var(--ink); } .hfb .hf-logic6-rp .q small{ font:600 12.5px/1 var(--body); color:var(--graphite); }
.hfb .hf-logic6-rp .w{ margin:0; min-height:52px; border-left:3px solid var(--hf-k); padding-left:9px; font-size:13.5px; line-height:1.36; color:var(--ink); }
.hf-ar .hf-logic6-rp .w[dir=rtl]{ border-left:0; padding-left:0; border-right:3px solid var(--hf-k); padding-right:9px; font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-logic6-an{ margin:0; font-size:14px; line-height:1.42; color:var(--ink); } .hf-ar .hf-logic6-an{ font-family:"IBM Plex Sans Arabic", var(--body); font-size:13.8px; line-height:1.58; }
.hf-ar .hf-logic6-tb:not(.m) > span{ direction:rtl; }`;
    document.head.appendChild(s);
  }

  // small helpers: every bit pattern in this chapter is made from its number
  const L = s => `<bdi dir="ltr" style="white-space:nowrap">${s}</bdi>`;
  const B = (v, n) => (n ? ((v % 2 ** n) + 2 ** n) % 2 ** n : v).toString(2).padStart(n || 1, '0');
  const g4 = s => s.replace(/(.)(?=(.{4})+$)/g, '$1 ');

  const TB = ({ cols, rows, head = true, m }) => html`<div className=${'hf-logic6-tb hf-in' + (m ? ' m' : '')} style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(String(c))}</span>`))}</div>`;
  const OL = ({ items }) => html`<ol className="hf-logic6-ol hf-in">${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
  const Ex = ({ t, k, children }) => html`<div className=${'hf-logic6-ex hf-in' + (k ? ' k' : '')}>${t && html`<b className="t">${T(t)}</b>`}${children}</div>`;
  const Two = ({ a, b }) => html`<div className="hf-logic6-two hf-in">${[a, b].map((x, i) => html`<div key=${i}><b className="t">${T(x[0])}</b><p>${T(x[1])}</p></div>`)}</div>`;
  const Big = ({ children }) => html`<p className="hf-logic6-big hf-in">${children}</p>`;
  const An = ({ children }) => html`<p className="hf-logic6-an">${T(children)}</p>`;
  const arr = x => Array.isArray(x) ? x : [x];
  // the drawing kit (LOKIT) comes with the visuals: wait for it, and ask for it when no visual was opened yet
  function Draw({ f }) { const kit = H.K.useKit(), [, tick] = useState(0);
    useEffect(() => { if (window.LOKIT) return; const id = setInterval(() => { if (window.LOKIT) { clearInterval(id); tick(1); } }, 120); return () => clearInterval(id); }, []);
    return html`<div className="hf-logic6-dw hf-in">${window.LOKIT ? f(window.LOKIT) : html`<div style=${{ display: 'none' }}><${kit.FigBlock} name="lo-halfadd" nosave=${true} /></div>`}</div>`; }
  // numbered little questions: a picture or a sentence, a row of choices, and the reason. items: { show, a, w:[en, ar] }
  function Game({ id, items, choices, cols, ask }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id + ':k', 0), [pick, setPick] = H.K.useSlot(id, {}), s = items[k], p = pick[k], right = items.filter((x, j) => pick[j] === x.a).length, C = s.c || choices, some = Object.keys(pick).length > 0;
    return html`<div className="hf-logic6-dr hf-in"><div className="hf-logic6-tabs" role="group" aria-label="Questions">${items.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${pick[j] === undefined ? '' : pick[j] === x.a ? 'ok' : 'no'} onClick=${() => setK(j)}>${j + 1}</button>`)}</div>
      ${typeof s.show === 'function' ? s.show(p !== undefined) : html`<p>${T(arr(s.show)[ar && arr(s.show).length > 1 ? 1 : 0])}</p>`}
      <div className="hf-logic6-ch" style=${{ gridTemplateColumns: `repeat(${cols || C.length}, minmax(0,1fr))` }}>${C.map((c, j) => html`<button key=${j} className=${p === undefined ? '' : j === s.a ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p === undefined && setPick(Object.assign({}, pick, { [k]: j }))}>${T(Array.isArray(c) ? c[ar ? 1 : 0] : c)}</button>`)}</div>
      <p className="f">${p === undefined ? (ask ? T(ask[ar ? 1 : 0]) : ar ? 'اختار إجابة.' : 'Pick an answer.') : html`${p === s.a ? (ar ? 'صح! ' : 'Right! ') : (ar ? 'مش دي. ' : 'Not that one. ')}${T(s.w[ar ? 1 : 0])}`}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setK((k + 1) % items.length)}>${ar ? 'اللي بعده' : 'Next'}</button>${some && html`<span className="hf-score"><bdi dir="ltr">${right} / ${items.length}</bdi></span>`}${some && html`<button className="hf-btn" onClick=${() => { setPick({}); setK(0); }}>${ar ? 'امسح' : 'Clear'}</button>`}</div></div>`;
  }

  // set the bits yourself. items: { q:[en, ar], n: bits, a: right pattern, why:[en, ar] }
  function Drill({ id, items }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id + ':k', 0), [st, setSt] = H.K.useSlot(id, {}), it = items[k], n = it.a.length, cur = st[k] || { b: '0'.repeat(n), c: 0 }, ok = cur.b === it.a;
    const put = o => setSt(Object.assign({}, st, { [k]: Object.assign({}, cur, o) })), per = n > 8 ? n / 2 : n;
    return html`<div className="hf-logic6-dr hf-in"><div className="hf-logic6-tabs" role="group" aria-label="Questions">${items.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${st[j] && st[j].c && st[j].b === x.a ? 'ok' : ''} onClick=${() => setK(j)}>${j + 1}</button>`)}</div>
      <p>${T(it.q[ar ? 1 : 0])}</p>
      <div className="hf-logic6-bits" style=${{ gridTemplateColumns: `repeat(${per}, ${per > 6 ? 31 : 38}px)` }}>${[...cur.b].map((x, j) => html`<button key=${j} className=${x === '1' ? 'on' : ''} aria-label=${'Bit ' + (j + 1) + ': ' + x} onClick=${() => put({ b: cur.b.slice(0, j) + (1 - x) + cur.b.slice(j + 1), c: 0 })}>${x}</button>`)}</div>
      <div className="hf-row"><button className="hf-btn solid" onClick=${() => put({ c: 1 })}>${ar ? 'صحّح' : 'Check'}</button><button className="hf-btn" onClick=${() => put({ b: it.a, c: 1 })}>${ar ? 'ورّيني' : 'Show me'}</button><button className="hf-btn" onClick=${() => setK((k + 1) % items.length)}>${ar ? 'اللي بعده' : 'Next'}</button></div>
      <p className="f">${cur.c ? html`${ok ? (ar ? 'صح! ' : 'Right! ') : (ar ? 'لسه. جرب تاني، أو دوس ورّيني.' : 'Not yet. Try again, or tap Show me.')}${ok && T(it.why[ar ? 1 : 0])}` : ar ? 'دوس على كل bit عشان تغيّره.' : 'Tap a bit to change it.'}</p></div>`;
  }

  // several short questions of the doctors on one page: each is answered alone, the reason of the last tap is below
  const srcOf = s => String(s).replace(/<[^>]+>/g, '').replace(/Exam /g, '').replace(/(Summer )?Summer course/g, 'Summer').replace(/First term, first level/g, 'T1 (level 1)').replace(/First term, second level/g, 'T1 (level 2)').replace(/First term, English program/g, 'T1 English').replace(/First term/g, 'T1').replace(/Second term/g, 'T2').replace(/, 20/g, ' · 20');
  function Rapid({ id, qs, cols = 2 }) {
    const ar = useAr(), [p, setP] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null), why = last == null ? null : ar && qs[last][1] ? qs[last][1][p[last]] : qs[last][0].o[p[last]][1];
    return html`<div className="hf-logic6-rp hf-in">${qs.map(([q], i) => html`<div key=${i}><p className="q">${T((i + 1) + '. ' + q.q)} ${q.src && html`<small>${srcOf(q.src)}</small>`}</p>
        <div className="hf-logic6-ch" style=${{ gridTemplateColumns: `repeat(${q.o.length === 2 ? 2 : arr(cols)[i] || arr(cols)[0]}, minmax(0,1fr))` }}>${q.o.map((o, j) => html`<button key=${j} className=${p[i] == null ? '' : j === q.a ? 'ok' : j === p[i] ? 'no' : ''} aria-pressed=${String(p[i] === j)} onClick=${() => { if (p[i] == null) setP(Object.assign({}, p, { [i]: j })); setLast(i); }}>${T(o[0])}</button>`)}</div></div>`)}
      <p className="w" dir=${ar ? 'rtl' : 'ltr'}>${why ? T((ar ? 'سؤال ' : 'Question ') + (last + 1) + ': ' + why) : ar ? 'اختار إجابة، والسبب هيظهر هنا.' : 'Pick an answer and the reason appears here.'}</p></div>`;
  }

  // adding: one full-adder, and a whole row of them from the right. a, b are strings, the first character is the MSB
  const FA = (a, b, c) => [(a + b + c) & 1, (a + b + c) >> 1];
  const add = (a, b, c0 = 0) => { const n = a.length, r = []; let c = c0; for (let i = 0; i < n; i++) { const x = +a[n - 1 - i], y = +b[n - 1 - i], [s, o] = FA(x, y, c); r.push([i, x, y, c, s, o]); c = o; } return { r, c, s: r.map(q => q[4]).reverse().join('') }; };
  const inv = b => [...b].map(x => 1 - x).join('');
  const RowsT = ({ a, b, c0 }) => html`<${TB} m=${true} cols="1fr 1fr 1fr 1fr 1fr 1fr" rows=${[['bit', 'A', 'B', 'Cin', 'S', 'Cout']].concat(add(a, b, c0).r)} />`;
  // four full-adder boxes with the bits of one sum, drawn from right to left
  const Boxes = ({ n = 4 }) => html`<${Draw} f=${K => { const D = n < 4 ? 92 : 72, X = i => 155 + ((n - 1) / 2 - i) * D - 20; return html`<${K.Svg} w=${310} h=${128} label=${n + ' full-adders in a row; every carry goes to the next box on the left'}>
      ${Array.from({ length: n }, (_, i) => html`<g key=${i}><${K.Block} x=${X(i)} y=${40} w=${42} h=${42} title="FA" stub=${14} top=${[{ o: '' }, { o: '' }]} bottom=${[{ o: '' }]} /><${K.Txt} x=${X(i) + 8} y=${20} s=${14}>A${i}</${K.Txt}><${K.Txt} x=${X(i) + 34} y=${20} s=${14}>B${i}</${K.Txt}><${K.Txt} x=${X(i) + 21} y=${113} s=${14}>S${i}</${K.Txt}>
        <${K.Wire} pts=${[[X(i) + 42, 61], [i ? X(i - 1) : X(i) + 66, 61]]} /><${K.Txt} x=${X(i) + 42 + (i ? (D - 42) / 2 : 13)} y=${55} s=${14}>C${i}</${K.Txt}></g>`)}
      <${K.Wire} pts=${[[Math.max(2, X(n - 1) - 24), 61], [X(n - 1), 61]]} /><${K.Txt} x=${X(n - 1) - 13} y=${55} s=${14}>C${n}</${K.Txt}></${K.Svg}>`; }} />`;
  H.chapters.logic[6] = {
    title: 'Adders and Comparators', kicker: 'Chapter 6', run: 'adders and comparators',
    ar: { title: 'الـ adders والـ comparators', kicker: 'الفصل 6', run: 'الجمع والمقارنة' },
    pages(K, kit) {
      const { H1, H2, H3, P, Hand, Def, Box, Dumb, Bullets, Talk, Interview, Fireside, Chat, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 6), arL = (window.AR && window.AR.logic && window.AR.logic.lectures && window.AR.logic.lectures[6]) || {};
      const strip = s => String(s).replace(/<[^>]+>/g, ''), noref = s => s && String(s).replace(/\s*\(L\d[^()]*(?:\([^()]*\)[^()]*)*\)/g, '');
      // the doctors' questions have a source; own = our practice questions
      const get = (re, own) => { for (const k of own ? ['quiz', 'extra'] : ['quiz']) { const i = (lec[k] || []).findIndex(x => !!x.src === !own && re.test(strip(x.q))), q = i >= 0 && lec[k][i], w = q && (arL[k] || [])[i]; if (q) return [Object.assign({}, q, { o: q.o.map(o => [o[0], noref(o[1])]) }), w && w.map(noref)]; } return null; };
      const mq = (id, re) => { const g = get(re); return g && html`<${MCQ} id=${id} q=${g[0]} why=${g[1]} />`; };
      const rq = (id, cols, ...res) => html`<${Rapid} id=${id} cols=${cols} qs=${res.map(r => get(r)).filter(Boolean)} />`;
      const own = (id, cols, ...res) => html`<${Rapid} id=${id} cols=${cols} qs=${res.map(r => get(r, true)).filter(Boolean)} />`;
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const exam = (el, title) => html`<${Box} kind="exam" title=${title}>${el}</${Box}>`;
      const fig = (name, en, ar, sec) => page(html`<${Fig} name=${name} head=${t(en, ar)} />`, sec);
      const HOW = html`<div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('True, but not on the slides, or a slide or book misprint that we corrected.', 'معلومة صح بس مش في السلايدات، أو غلطة مطبوعة واتصلّحت.')}</span></div>
          </div>`;
      const END = (h, p) => page(html`
          <div className="hf-end">
            <${H1}>${h}</${H1}>
            <${P}>${p}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [6], t: Date.now() } }}>${t('Take the Lecture 6 quiz', 'حل كويز المحاضرة 6')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 6, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 6, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`);
      const fromSrc = t('Lectures and book', 'من المحاضرة والكتاب'), PRAC = t('Practice questions', 'أسئلة تدريب');
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('Add 7 and 5 on paper. You write 2 and you keep a 1 for the next column. A gate has no paper. Where does it put the 1?', 'اجمع 7 و 5 على ورقة. هتكتب 2 وتشيل 1 للخانة اللي بعدها. طب البوابة معندهاش ورقة. هتشيل الواحد فين؟')}</${Box}>
          ${S('On a <b>wire</b>. A second output carries the 1 to the next column. That wire is called the <b>carry</b>, and it is the hero of this chapter.', 'على <b>سلك</b>. خرج تاني بيودي الواحد للخانة اللي بعدها. السلك ده اسمه الـ <b>carry</b>، وهو بطل الفصل ده.')}
          ${HOW}
          <${Grow} />
          <${Hand}>${t('You need XOR, AND, OR, XNOR and the K-map.', 'محتاج معاك: الـ XOR والـ AND والـ OR والـ XNOR والـ K-map.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">6</span><span className="t">${A ? html`الفصل السادس<br/>الجمع والمقارنة` : html`Chapter six<br/>Adders, comparators`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Gates That Do Arithmetic', 'بوابات بتعرف تحسب')}</${H1}></div>
          <${Talk} who="dev">${X('XOR, AND, OR ... fine. But when do they do something <b>useful</b>?', 'الـ XOR والـ AND والـ OR فهمتهم. بس إمتى هيعملوا حاجة <b>مفيدة</b>؟')}</${Talk}>
          <${Talk} who="cpu" flip=${true}>${X('Today. Two gates add two bits. A few more add two whole numbers. That is me, on the inside!', 'النهارده. بوابتين يجمعوا اتنين bits، وشوية كمان يجمعوا رقمين كاملين. ده أنا من جوه!')}</${Talk}>
          <${P}>${X('We build <b>adders</b>, a <b>subtractor</b> for free, and <b>comparators</b>. First: which family do they belong to?', 'هنبني <b>adders</b>، ومعاهم <b>subtractor</b> ببلاش، وبعدين <b>comparators</b>. بس الأول: دول من أنهي عيلة؟')}</${P}>`, t('Two families', 'العيلتين')),

        page(html`
          <${H1}>${t('Two families of circuits', 'عيلتين من الدواير')}</${H1}>
          <${TB} cols="92px 1fr 1fr" rows=${A ? [['', 'Combinational', 'Sequential'], ['متكونة من', 'بوابات بس', 'بوابات و memory element'], ['الـ memory', 'مالهاش (memoryless)', 'ليها memory'], ['الخرج بيعتمد على', 'المدخلات الحالية', 'الخرج السابق والمدخلات الحالية'], ['أمثلة', 'الـ half و full adder والـ MUX والـ decoder والـ encoder', 'الـ flip-flop والـ register والـ counter']]
            : [['', 'Combinational', 'Sequential'], ['Built from', 'logic gates only', 'logic gates and memory element'], ['Memory', 'memoryless', 'has memory'], ['Outputs depend on', 'current values of the inputs', 'previous output and current inputs'], ['Examples', 'half adder, full adder, MUX, decoder, encoder', 'flip-flop, register, counter']]} />
          ${S('The slide list of combinational circuits: <b>adder</b> (half and full), <b>comparator</b>, <b>multiplexer and demultiplexer</b>, <b>encoder and decoder</b>, <b>parity generator / checkers</b>.', 'قايمة السلايد للـ combinational: الـ <b>adder</b> بنوعيه، والـ <b>comparator</b>، والـ <b>MUX</b> والـ <b>DEMUX</b>، والـ <b>encoder</b> والـ <b>decoder</b>، والـ <b>parity generator / checker</b>.')}
          <${Hand}>${t('Sequential: learn the three. Flip-flop, register, counter.', 'الـ sequential تلاتة بس احفظهم: flip-flop و register و counter.')}</${Hand}>`),

        page(html`
          <${Box} kind="pencil">${S('C = combinational, S = sequential. Sort them.', 'حرف C يعني combinational، وحرف S يعني sequential. وزّعهم.')}
          <${Gap} h=${6} /><${Sort} id="s-fam" bins=${[['C', 'combinational'], ['S', 'sequential']]} items=${[['Full adder', 0], ['Counter', 1], ['Decoder', 0], ['Register', 1], ['Comparator', 0], ['Flip-flop', 1], ['Parity checker', 0]]} /></${Box}>
          <${Hand} red=${true}>${t('Exam: look for the intruder. One flip-flop, register or counter spoils the whole choice.', 'في الامتحان دوّر على الدخيل: flip-flop أو register أو counter واحد يبوّظ الاختيار كله.')}</${Hand}>`),

        page(exam(mq('q-ex1', /^Examples of combinational logic circuit/))),
        page(exam(mq('q-ex2', /^Examples of Combinational logic circuit/))),
        page(exam(rq('r-fam', 2, /has memory elements/, /depends on previous inputs/, /^Adder, decoder and Mux/, /^Adder, Subtractor and Mux/))),

        page(html`
          <${H1}>${t('Four rules for building', 'أربع قواعد للتركيب')}</${H1}>
          ${S('You join small parts into a big circuit. It is combinational when <b>all four</b> hold:', 'بتركّب حتت صغيرة وتعمل دايرة كبيرة. الدايرة دي combinational لو <b>الأربعة</b> دول اتحققوا:')}
          <${OL} items=${A ? ['كل <b>عنصر</b> فيها combinational.', 'كل <b>node</b> يا إما input، يا إما متوصل <b>بخرج واحد بالظبط</b>.', 'فيه وصف وظيفي للخرج <b>بدلالة المدخلات</b> (functional specification).', 'مفيش <b>cyclic paths</b>، يعني مفيش سلك راجع لورا.'] : ['<b>Every element</b> is combinational.', '<b>Every node</b> is either an input or connects to <b>exactly one output</b>.', 'There is a <b>functional specification</b> of the outputs in terms of the inputs.', 'The circuit contains <b>no cyclic paths</b>.']} />
          <${Box} kind="watch">${S('Rule 2 in practice: never tie two gate outputs to one wire. One could say 1 while the other says 0 ‡.', 'القاعدة التانية عمليًا: ممنوع توصل خرج بوابتين على سلك واحد. ممكن واحدة تقول 1 والتانية تقول 0 ‡.')}</${Box}>
          <${Hand}>${t('The slide draws the same gates twice. Only one is allowed. See the next page.', 'السلايد راسم نفس البوابات مرتين، وواحدة بس مسموحة. شوف الصفحة الجاية.')}</${Hand}>`, t('Rules of composition', 'قواعد التركيب')),

        fig('lo-combi', 'You are the inspector: allowed or not?', 'إنت المفتش: مسموح ولا لأ؟'),
        page(html`
          <${Talk} who="lens">${X('Circuit 2 is on the slide: the OR output goes back to the first AND gate. Rejected!', 'الدايرة 2 موجودة في السلايد: خرج الـ OR راجع لأول AND. مرفوضة!')}</${Talk}>
          <${Talk} who="mem" flip=${true}>${X('Rejected <b>here</b>. In Lecture 8 that same feedback is how a latch <b>remembers</b>. That is why I am sequential.', 'مرفوضة <b>هنا</b> بس. في المحاضرة 8 نفس الـ feedback ده هو اللي بيخلي الـ latch <b>يفتكر</b>. عشان كده أنا sequential.')}</${Talk}>
          <${Dumb} qa=${A ? [['يعني إيه node؟', 'أي سلك أو نقطة توصيل في الدايرة.'], ['ممكن خرج واحد يروح لكذا بوابة؟', 'أيوه عادي. الممنوع هو العكس: كذا خرج على نفس السلك.'], ['طب الـ feedback غلط؟', 'مش غلط، بس الدايرة ساعتها متبقاش combinational.']] : [['What is a node?', 'A wire, or a point where wires meet.'], ['Can one output go to many gates?', 'Yes. The other way is forbidden: many outputs on one wire.'], ['So is feedback a mistake?', 'No. But with it the circuit is no longer combinational.']]} />`),

        page(html`
          <${H1}>${t('The whole addition table', 'جدول الجمع كله')}</${H1}>
          ${S('The most basic arithmetic operation is adding two binary digits. Only four cases:', 'أبسط عملية حسابية هي جمع خانتين binary، وليها أربع حالات بس:')}
          <${Big}>0 + 0 = 0<br/>0 + 1 = 1<br/>1 + 0 = 1<br/><b>1 + 1 = 10</b></${Big}>
          ${S('The first three sums have one digit. The fourth has <b>two</b>. Its higher significant bit is called a <b>carry</b>, and it may be added to the next higher bit addition.', 'أول تلاتة ناتجهم خانة واحدة. الرابعة ناتجها <b>خانتين</b>، والخانة الأعلى اسمها الـ <b>carry</b>، وممكن تتجمع مع الخانة الأعلى اللي بعدها.')}
          <${Def}>${X('<b>Half-adder:</b> a combinational circuit that adds <b>two</b> 1-bit numbers.<br/><b>Full-adder:</b> it adds <b>three</b> 1-bit numbers.', 'الـ <b>half-adder</b>: دايرة combinational بتجمع <b>رقمين</b> كل واحد 1 bit.<br/>الـ <b>full-adder</b>: بتجمع <b>تلات</b> أرقام كل واحد 1 bit.')}</${Def}>`, t('Half-adder', 'الـ half-adder')),

        page(html`
          <${H2}>${t('Meet the half-adder', 'اتعرف على الـ half-adder')}</${H2}>
          <${Draw} f=${K => html`<${K.Svg} w=${300} h=${92} label="Half-adder block: inputs A and B, outputs sum and Cout"><${K.Block} x=${100} y=${8} w=${96} h=${74} title="Σ" stub=${26} left=${[{ t: 'A', o: '' }, { t: 'B', o: '' }]} right=${[{ t: 'Σ', o: '' }, { t: 'Cout', o: '' }]} /><${K.Txt} x=${70} y=${31} a="end" s=${14}>input bit</${K.Txt}><${K.Txt} x=${70} y=${68} a="end" s=${14}>input bit</${K.Txt}><${K.Txt} x=${227} y=${31} a="start" s=${14}>sum</${K.Txt}><${K.Txt} x=${227} y=${68} a="start" s=${14}>carry</${K.Txt}></${K.Svg}>`} />
          <${TB} m=${true} cols="1fr 1fr 1.4fr 1.4fr" rows=${[['A', 'B', 'Sum (S)', 'Carry (C)']].concat([0, 1, 2, 3].map(k => [k >> 1, k & 1, ...FA(k >> 1, k & 1, 0)]))} />
          ${S('Two binary digits in, <b>two</b> out: a sum bit <b>and</b> a carry bit. Read the table by counting ones: none gives 00; one 1 gives sum 1; two ones give carry 1 and sum 0.', 'داخله خانتين وطالع منه <b>اتنين</b>: sum bit <b>و</b> carry bit. اقرا الجدول بعدد الوحايد: مفيش يبقى الاتنين بصفر، واحد يبقى الـ sum بواحد، واتنين يبقى الـ carry بواحد والـ sum بصفر.')}
          <${Hand} red=${true}>${t('"Carry output only" is an exam trap. It has two outputs.', 'جملة إن ليه carry بس فخ امتحان. ليه خرجين.')}</${Hand}>`),
        page(html`
          <${H2}>${t('From the table to the gates', 'من الجدول للبوابات')}</${H2}>
          <div className="hf-logic6-row">${[['S', 'A ⊕ B', []], ['C', 'AB', [[3]]]].map(([n, f, g]) => html`<div key=${n}><p className="hf-logic6-an" style=${{ textAlign: 'center', fontWeight: 700 }}>${n}</p><${Draw} f=${K => html`<${K.KMap} side="A" top="B" f=${f} groups=${g} label=${'K-map of ' + n} />`} /></div>`)}</div>
          ${S('<b>Sum:</b> the 1s are in cells 01 and 10. They are <b>diagonal</b>, not adjacent, so no group is possible:', 'الـ <b>sum</b>: الوحايد في الخانتين 01 و 10. دول <b>على القطر</b>، فمفيش تجميع:')}
          ${X("<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>S</mi><mo>=</mo><mrow><mover accent=\"true\" class=\"tml-overline\"><mi>A</mi><mo stretchy=\"true\">‾</mo></mover></mrow><mi>B</mi><mo>+</mo><mi>A</mi><mrow><mover accent=\"true\" class=\"tml-overline\"><mi>B</mi><mo stretchy=\"true\">‾</mo></mover></mrow><mo>=</mo><mi>A</mi><mo>⊕︎</mo><mi>B</mi></mrow></math>", "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>S</mi><mo>=</mo><mrow><mover accent=\"true\" class=\"tml-overline\"><mi>A</mi><mo stretchy=\"true\">‾</mo></mover></mrow><mi>B</mi><mo>+</mo><mi>A</mi><mrow><mover accent=\"true\" class=\"tml-overline\"><mi>B</mi><mo stretchy=\"true\">‾</mo></mover></mrow><mo>=</mo><mi>A</mi><mo>⊕︎</mo><mi>B</mi></mrow></math>")}
          ${S('<b>Carry:</b> a single 1, where A = 1 and B = 1: ' + "<math><mrow><mi>C</mi><mo>=</mo><mi>A</mi><mi>B</mi></mrow></math>", 'الـ <b>carry</b>: واحد بس، لما الاتنين بواحد: ' + "<math><mrow><mi>C</mi><mo>=</mo><mi>A</mi><mi>B</mi></mrow></math>")}
          <${Hand}>${t('No K-map? "Not equal" is XOR, "both" is AND.', 'من غير K-map؟ «مختلفين» يعني XOR، و «الاتنين» يعني AND.')}</${Hand}>
          ${S('(Book.) The XOR itself can be made with AND gates, an OR gate and inverters.', '(من الكتاب.) الـ XOR نفسه ممكن يتعمل من بوابات AND و OR و inverters.')}`),
        fig('lo-halfadd', 'Two gates, and they can add', 'بوابتين بس، وبيعرفوا يجمعوا'),
        page(exam(rq('r-half', [2, 2, 2], /^A half-adder adds two binary bits/, /^A half-adder has a carry output only/, /^A half-adder is characterized by/))),

        page(html`
          <${H1}>${t('The next column has three bits', 'الخانة اللي بعدها فيها تلاتة')}</${H1}>
          <${Talk} who="bug">${X('Half-adder, add 11 and 01. Column two is 1 + 0, plus the carry ...', 'يا half-adder، الخانة التانية فيها 1 و 0 ومعاهم الـ carry ...')}</${Talk}>
          <${Talk} who="cpu" flip=${true}>${X('It has two inputs! There is no place for the carry.', 'ده ليه مدخلين بس! مفيش مكان للـ carry.')}</${Talk}>
          <${Def}>${X('The <b>full-adder</b> accepts <b>two input bits and an input carry</b> and generates <b>a sum output and an output carry</b>.', 'الـ <b>full-adder</b> بياخد <b>اتنين bits ومعاهم input carry</b>، وبيطلع <b>sum و output carry</b>.')}</${Def}>
          <${Draw} f=${K => html`<${K.Svg} w=${300} h=${104} label="Full-adder block: A, B, Cin in; sum and Cout out"><${K.Block} x=${122} y=${6} w=${96} h=${92} title="Σ" stub=${26} left=${[{ t: 'A', o: '' }, { t: 'B', o: '' }, { t: 'Cin', o: '' }]} right=${[{ t: 'Σ', o: '' }, { t: 'Cout', o: '' }]} /><${K.Txt} x=${92} y=${41} a="end" s=${14}>two bits</${K.Txt}><${K.Txt} x=${92} y=${87} a="end" s=${14}>input carry</${K.Txt}></${K.Svg}>`} />
          ${S('<b>The basic difference</b> between the two: the full-adder <b>accepts an input carry</b>.', '<b>الفرق الأساسي</b> بين الاتنين: الـ full-adder <b>بيقبل input carry</b>.')}`, t('Full-adder', 'الـ full-adder')),

        page(html`
          <${H2}>${t('Count the ones', 'عِد الوحايد')}</${H2}>
          <${TB} m=${true} cols="1fr 1fr 1fr 1.2fr 1.5fr" rows=${[['A', 'B', 'Cin', 'S', 'Cout']].concat([0, 1, 2, 3, 4, 5, 6, 7].map(k => [k >> 2, (k >> 1) & 1, k & 1, ...FA(k >> 2, (k >> 1) & 1, k & 1)]))} />
          <${Two} a=${A ? ['الـ S بواحد', 'لما عدد الوحايد <b>فردي</b>: 1 أو 3.'] : ['S = 1', 'when the number of ones is <b>odd</b>: 1 or 3.']} b=${A ? ['الـ Cout بواحد', 'لما فيه <b>اتنين أو أكتر</b>.'] : ['Cout = 1', 'when there are <b>two or more</b> ones.']} />
          ${S('Three ones: 1 + 1 + 1 = 11. Three is odd <b>and</b> more than two, so <b>both</b> outputs are 1.', 'تلات وحايد: ' + L('1 + 1 + 1 = 11') + '. التلاتة فردي <b>و</b>أكتر من اتنين، فالخرجين <b>الاتنين</b> بواحد.')}`),

        page(html`
          <${Box} kind="pencil">${S('Book example 4-1 and its related problem. Set the two output bits: <b>Cout</b> on the left, <b>S</b> on the right.', 'مثال الكتاب ⁦4-1⁩ ومعاه الـ related problem. ظبط الخرجين: <b>Cout</b> على الشمال و <b>S</b> على اليمين.')}
          <${Gap} h=${6} /><${Drill} id="d-fa" items=${[[1, 0, 0], [1, 1, 0], [1, 0, 1], [1, 1, 1]].map(([a, b, c]) => { const [s, o] = FA(a, b, c), n = a + b + c; return { q: [`A = ${a}, B = ${b}, C<sub>in</sub> = ${c}. Cout and S?`, `المدخلات: ${L(`A = ${a}, B = ${b}, C<sub>in</sub> = ${c}`)}. الـ Cout والـ S كام؟`], a: `${o}${s}`, why: [`${a} + ${b} + ${c} = ${B(n, 2)}, so Cout = ${o} and S = ${s}.`, `المجموع ${L(`${a} + ${b} + ${c} = ${B(n, 2)}`)}.`] }; })} /></${Box}>
          <${Hand}>${t('The two bits together are simply how many ones there are, in binary!', 'الخانتين مع بعض هما عدد الوحايد نفسه بالـ binary!')}</${Hand}>`),
        page(exam(rq('r-fa1', 2, /^When the input bits are both “1”/, /^When the input bits are both 0/, /^The inputs to a full adder are A = 1/))),
        page(exam(rq('r-fa2', 2, /^A full adder adds three bits/, /^A full adder adds two bits/, /^A full-adder is characterized by/))),

        page(html`
          <${H2}>${t('K-map of the sum: a chessboard', 'خريطة الـ sum: رقعة شطرنج')}</${H2}>
          <${Draw} f=${K => html`<${K.KMap} side="C" top="AB" f="A ⊕ B ⊕ C" label="K-map of S: a chessboard of ones" max=${250} />`} />
          ${S('(C here is C<sub>in</sub>.) No two 1s are adjacent, so <b>four</b> separate terms remain:', 'حرف C هنا هو ' + L('C<sub>in</sub>') + '. مفيش اتنين جنب بعض، فبيفضل <b>أربع</b> حدود كاملين:')}
          ${X("<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>S</mi><mo>=</mo><mrow><mover accent=\"true\" class=\"tml-overline\"><mi>A</mi><mo stretchy=\"true\">‾</mo></mover></mrow><mspace width=\"0.1667em\"></mspace><mrow><mover accent=\"true\" class=\"tml-overline\"><mi>B</mi><mo stretchy=\"true\">‾</mo></mover></mrow><msub><mi>C</mi><mrow><mi>i</mi><mi>n</mi></mrow></msub><mo>+</mo><mrow><mover accent=\"true\" class=\"tml-overline\"><mi>A</mi><mo stretchy=\"true\">‾</mo></mover></mrow><mi>B</mi><mrow><mover accent=\"true\" class=\"tml-overline\"><msub><mi>C</mi><mrow><mi>i</mi><mi>n</mi></mrow></msub><mo stretchy=\"true\">‾</mo></mover></mrow></mrow></math>" + "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mspace width=\"1em\"></mspace><mo>+</mo><mi>A</mi><mi>B</mi><msub><mi>C</mi><mrow><mi>i</mi><mi>n</mi></mrow></msub><mo>+</mo><mi>A</mi><mrow><mover accent=\"true\" class=\"tml-overline\"><mi>B</mi><mo stretchy=\"true\">‾</mo></mover></mrow><mspace width=\"0.1667em\"></mspace><mrow><mover accent=\"true\" class=\"tml-overline\"><msub><mi>C</mi><mrow><mi>i</mi><mi>n</mi></mrow></msub><mo stretchy=\"true\">‾</mo></mover></mrow></mrow></math>", "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>S</mi><mo>=</mo><mrow><mover accent=\"true\" class=\"tml-overline\"><mi>A</mi><mo stretchy=\"true\">‾</mo></mover></mrow><mspace width=\"0.1667em\"></mspace><mrow><mover accent=\"true\" class=\"tml-overline\"><mi>B</mi><mo stretchy=\"true\">‾</mo></mover></mrow><msub><mi>C</mi><mrow><mi>i</mi><mi>n</mi></mrow></msub><mo>+</mo><mrow><mover accent=\"true\" class=\"tml-overline\"><mi>A</mi><mo stretchy=\"true\">‾</mo></mover></mrow><mi>B</mi><mrow><mover accent=\"true\" class=\"tml-overline\"><msub><mi>C</mi><mrow><mi>i</mi><mi>n</mi></mrow></msub><mo stretchy=\"true\">‾</mo></mover></mrow></mrow></math>" + "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mspace width=\"1em\"></mspace><mo>+</mo><mi>A</mi><mi>B</mi><msub><mi>C</mi><mrow><mi>i</mi><mi>n</mi></mrow></msub><mo>+</mo><mi>A</mi><mrow><mover accent=\"true\" class=\"tml-overline\"><mi>B</mi><mo stretchy=\"true\">‾</mo></mover></mrow><mspace width=\"0.1667em\"></mspace><mrow><mover accent=\"true\" class=\"tml-overline\"><msub><mi>C</mi><mrow><mi>i</mi><mi>n</mi></mrow></msub><mo stretchy=\"true\">‾</mo></mover></mrow></mrow></math>")}
          ${S('Together they are the exclusive-OR of the three inputs:', 'والأربعة مع بعض هما الـ XOR بتاع التلات مدخلات:')}
          ${X("<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>S</mi><mo>=</mo><mi>A</mi><mo>⊕︎</mo><mi>B</mi><mo>⊕︎</mo><msub><mi>C</mi><mrow><mi>i</mi><mi>n</mi></mrow></msub></mrow></math>", "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>S</mi><mo>=</mo><mi>A</mi><mo>⊕︎</mo><mi>B</mi><mo>⊕︎</mo><msub><mi>C</mi><mrow><mi>i</mi><mi>n</mi></mrow></msub></mrow></math>")}
          <${Hand}>${t('See a chessboard? Write XOR.', 'شفت رقعة شطرنج؟ اكتب XOR.')}</${Hand}>`),
        page(html`
          <${H2}>${t('K-map of the carry: three pairs', 'خريطة الـ carry: تلات أزواج')}</${H2}>
          <${Draw} f=${K => html`<${K.KMap} side="C" top="AB" f="AB + AC + BC" groups=${[[6, 7], [5, 7], [3, 7]]} label="K-map of Cout with three pairs" max=${250} />`} />
          ${S('Three pairs cover the four 1s. <b>All of them use the cell 111.</b>', 'تلات أزواج بيغطوا الأربع وحايد، و<b>كلهم مشتركين في الخانة 111</b>.')}
          ${X("<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><msub><mi>C</mi><mrow><mi>o</mi><mi>u</mi><mi>t</mi></mrow></msub><mo>=</mo><mi>A</mi><mi>B</mi><mo>+</mo><mi>A</mi><msub><mi>C</mi><mrow><mi>i</mi><mi>n</mi></mrow></msub><mo>+</mo><mi>B</mi><msub><mi>C</mi><mrow><mi>i</mi><mi>n</mi></mrow></msub></mrow></math>", "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><msub><mi>C</mi><mrow><mi>o</mi><mi>u</mi><mi>t</mi></mrow></msub><mo>=</mo><mi>A</mi><mi>B</mi><mo>+</mo><mi>A</mi><msub><mi>C</mi><mrow><mi>i</mi><mi>n</mi></mrow></msub><mo>+</mo><mi>B</mi><msub><mi>C</mi><mrow><mi>i</mi><mi>n</mi></mrow></msub></mrow></math>")}
          <${Match} id="m-fa" left=${['AB', 'AC<sub>in</sub>', 'BC<sub>in</sub>']} right=${A ? ['الخانتين 101 و 111', 'الخانتين 011 و 111', 'الخانتين 110 و 111'] : ['cells 101 and 111', 'cells 011 and 111', 'cells 110 and 111']} answer=${[2, 0, 1]} />
          <${Hand}>${t('Cells are written A B Cin.', 'الخانات مكتوبة بترتيب A B Cin.')}</${Hand}>`),
        page(html`
          <${H2}>${t('The circuit', 'الدايرة')}</${H2}>
          <${UL} items=${A ? ['بوابة <b>XOR بتلات مدخلات</b> بتطلع S.', '<b>تلات بوابات AND</b> بيطلعوا AB و ' + L('AC<sub>in</sub>') + ' و ' + L('BC<sub>in</sub>') + '.', 'بوابة <b>OR بتلات مدخلات</b> بتجمعهم في الـ Cout.'] : ['A <b>3-input XOR</b> gives S.', '<b>Three AND gates</b> give AB, AC<sub>in</sub> and BC<sub>in</sub>.', 'A <b>3-input OR</b> joins them into C<sub>out</sub>.']} />
          <${Box} kind="watch">${S('‡ In the slide the three AND gates are wired only to the lines A and B, although the labels say AC<sub>in</sub> and BC<sub>in</sub>. When you draw it, take the second input of those two gates <b>from the C<sub>in</sub> line</b>.', '‡ في رسمة السلايد التلات بوابات AND واخدين من خطين A و B بس، مع إن المكتوب عليهم ' + L('AC<sub>in</sub>') + ' و ' + L('BC<sub>in</sub>') + '. وإنت بترسم خد المدخل التاني للبوابتين دول <b>من خط Cin</b>.')}</${Box}>
          ${exam(rq('r-xor', 2, /realized only by using 2-input XOR/), fromSrc)}`),
        page(html`
          <${H1}>${t('Two halves make a whole', 'نصّين يعملوا واحد كامل')}</${H1}>
          <${OL} items=${A ? ['أول half-adder بيجمع A و B. الـ sum بتاعه ' + L('A ⊕ B') + ' والـ carry بتاعه AB.', 'التاني بيجمع ' + L('A ⊕ B') + ' مع الـ Cin. الـ sum بتاعه هو <b>الناتج النهائي</b>، والـ carry بتاعه ' + L('(A ⊕ B)C<sub>in</sub>') + '.', 'بوابة <b>OR</b> بتجمع الاتنين carry.'] : ['The first half-adder adds A and B: sum A ⊕ B, carry AB.', 'The second adds A ⊕ B and C<sub>in</sub>. Its sum is the <b>final sum</b>; its carry is (A ⊕ B)C<sub>in</sub>.', 'An <b>OR gate</b> joins the two carries.']} />
          ${X("<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>S</mi><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>A</mi><mo>⊕︎</mo><mi>B</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>⊕︎</mo><msub><mi>C</mi><mrow><mi>i</mi><mi>n</mi></mrow></msub></mrow></math>" + "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><msub><mi>C</mi><mrow><mi>o</mi><mi>u</mi><mi>t</mi></mrow></msub><mo>=</mo><mi>A</mi><mi>B</mi><mo>+</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>A</mi><mo>⊕︎</mo><mi>B</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><msub><mi>C</mi><mrow><mi>i</mi><mi>n</mi></mrow></msub></mrow></math>", "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>S</mi><mo>=</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>A</mi><mo>⊕︎</mo><mi>B</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><mo>⊕︎</mo><msub><mi>C</mi><mrow><mi>i</mi><mi>n</mi></mrow></msub></mrow></math>" + "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><msub><mi>C</mi><mrow><mi>o</mi><mi>u</mi><mi>t</mi></mrow></msub><mo>=</mo><mi>A</mi><mi>B</mi><mo>+</mo><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><mi>A</mi><mo>⊕︎</mo><mi>B</mi><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow><msub><mi>C</mi><mrow><mi>i</mi><mi>n</mi></mrow></msub></mrow></math>")}
          <${Def}>${X('<b>Two half-adders + one OR gate = one full-adder.</b>', '<b>اتنين half-adder ومعاهم OR واحدة يساووا full-adder.</b>')}</${Def}>
          ${S('This C<sub>out</sub> and the K-map one give the same value in all 8 rows. They look different only when A = B = 1, and there AB is already 1.', 'معادلة الـ Cout دي ومعادلة الـ K-map بيدوا نفس القيمة في الـ 8 صفوف. الاختلاف بس لما A و B بواحد، وساعتها AB أصلًا بواحد.')}`, t('From two half-adders', 'من اتنين half-adder')),
        fig('lo-fulladd', 'Same inputs, two circuits, same outputs', 'نفس المدخلات، دايرتين، ونفس الخرج'),
        page(html`
          <${H2}>${X('Trace it: A = 1, B = 0, Cin = 1', 'تتبع مثال: ' + L('A=1, B=0, Cin=1'))}</${H2}>
          <${TB} cols="1.2fr 1fr .8fr .8fr" rows=${[A ? ['الجزء', 'بيجمع', 'sum', 'carry'] : ['part', 'adds', 'sum', 'carry'], ['half-adder 1', '1 + 0', ...FA(1, 0, 0)], ['half-adder 2', '1 + 1', ...FA(1, 1, 0)], ['OR', '0 + 1', '', 1]]} />
          ${S('Result: S = 0, C<sub>out</sub> = 1. Check: 1 + 0 + 1 = 10.', 'الناتج: ' + L('S = 0, C<sub>out</sub> = 1') + '. والمراجعة: ' + L('1 + 0 + 1 = 10') + '.')}
          <${Interview} title=${t('Full-adder, tonight’s guest', 'ضيف الليلة: الـ full-adder')} sub=${t('A short interview', 'لقاء قصير')} lines=${A ? [['المذيع', 'الناس بتقول عليك اتنين half-adder لازقين في بعض.'], ['الضيف', 'ومعاهم OR، لو سمحت. من غيرها الـ carry يضيع.'], ['المذيع', 'والاتنين carry ممكن يبقوا بواحد مع بعض؟'], ['الضيف', 'مستحيل. لو AB بواحد يبقى الـ sum الأول بصفر، فالـ carry التاني بصفر.']] : [['HF', 'People say you are just two half-adders glued together.'], ['FA', 'And an OR gate, please. Without it a carry gets lost.'], ['HF', 'Can both carries be 1 together?'], ['FA', 'Never. If AB is 1, the first sum is 0, so the second carry is 0.']]} />`),

        page(html`
          <${H1}>${t('Now add real numbers', 'نجمع أرقام بجد')}</${H1}>
          <${Def}>${X('Two or more <b>full-adders</b> are connected to form <b>parallel binary adders</b>. One full-adder for <b>each bit position</b>.', 'اتنين <b>full-adder</b> أو أكتر بيتوصلوا ببعض ويعملوا <b>parallel binary adder</b>. كل <b>خانة</b> ليها full-adder.')}</${Def}>
          <${TB} cols="1fr 1fr 1.3fr" rows=${[A ? ['الـ adder', 'كام FA', 'بيجمع إيه'] : ['adder', 'full-adders', 'it adds']].concat([2, 3, 4, 6].map(n => [n + '-bit', n, A ? `رقمين كل واحد ${n} bits` : `two ${n}-bit numbers`]))} />
          <${Box} kind="watch">${S('The exam sentence: an <b>n-bit</b> parallel adder adds <b>two n-bit numbers</b>. Not n numbers, and not "n bits in sequence".', 'جملة الامتحان: الـ parallel adder اللي ' + L('<b>n-bit</b>') + ' بيجمع <b>رقمين كل واحد n bits</b>. مش n أرقام.')}</${Box}>`, t('Parallel adders', 'الـ parallel adders')),
        page(exam(rq('r-par1', 1, /^A 3-bit parallel adder can add/, /^A 4-bit parallel adder can add/))),
        page(exam(rq('r-par2', 1, /^A 6-bit parallel adder can add/, /full adder is not needed in the construction/))),
        page(html`
          <${H2}>${t('Two boxes, one wire between them', 'صندوقين وسلك بينهم')}</${H2}>
          <${Boxes} n=${2} />
          <${UL} items=${A ? ['الـ FA اللي على <b>اليمين</b> للخانة الأصغر (LSB)، والـ Cin بتاعه <b>على الأرض</b> يعني 0.', '<b>قاعدة التوصيل:</b> الـ carry output بتاع كل adder يدخل على الـ carry input بتاع الـ adder الأعلى اللي بعده.', 'آخر carry هو <b>أعلى خانة</b> (MSB) في الناتج.', 'أول خانة مفيش carry داخل عليها: ممكن <b>half-adder</b>، أو full-adder والـ Cin بتاعه 0.'] : ['The box on the <b>right</b> is for the LSB. Its carry input is <b>grounded</b>: 0.', '<b>The rule:</b> the carry output of each adder is connected to the carry input of the <b>next higher-order</b> adder.', 'The last carry is the <b>MSB</b> of the result.', 'No carry comes into the first position: use a <b>half-adder</b> there, or a full-adder with C<sub>in</sub> = 0.']} />
          <${Hand}>${t('The slide counts from 1: A1, B1, Σ1, Σ2, and the last carry is Σ3.', 'السلايد بيعد من 1: يعني A1 و B1 و Σ1 و Σ2، وآخر carry هو Σ3.')}</${Hand}>`),
        page(html`
          <${H2}>${X('Slide example: 101 + 011', 'مثال السلايد: ' + L('101 + 011'))}</${H2}>
          ${S('Determine the sum of the 3-bit parallel adder and show the intermediate carries.', 'هات ناتج الـ ' + L('3-bit') + ' parallel adder، وبيّن الـ carries اللي في النص.')}
          <${RowsT} a="101" b="011" />
          ${S('Every column gives 0 and sends a 1. The intermediate carries are <b>1</b> and <b>1</b>, and the last carry is the MSB:', 'كل خانة بتطلع 0 وبتبعت 1. الـ carries اللي في النص <b>1</b> و <b>1</b>، وآخر carry هو أعلى خانة:')}
          <${Big}>101 + 011 = <b>${add('101', '011').c}${add('101', '011').s}</b> <small>(5 + 3 = 8)</small></${Big}>
          <${Hand} red=${true}>${t('Forget the last carry and 5 + 3 becomes 0!', 'انسى آخر carry، و 5 زائد 3 هتبقى صفر!')}</${Hand}>`),
        page(html`
          <${H1}>${X('The 4-bit adder', 'الـ ' + L('4-bit') + ' adder')}</${H1}>
          <${Boxes} n=${4} />
          <${UL} items=${A ? ['بيجمع رقمين كل واحد 4 bits. في كل خانة بنجمع اتنين bits <b>ومعاهم أي carry سابق</b>، عشان كده <b>full adders</b>.', '<b>الـ initial carry C0 دايمًا 0</b> (في الجمع).', 'الصندوق i بياخد Ai و Bi و Ci، ويطلع Si والـ carry اللي بعده.', '<b>ارسمها من اليمين للشمال.</b> الـ C4 بيخرج من آخر صندوق على الشمال.'] : ['It adds two 4-bit numbers. At each point we add the two bits <b>in addition to any previous carry</b>, so <b>full adders</b> are used.', '<b>The initial carry C0 is always 0</b> (for addition).', 'Box i takes Ai, Bi and Ci. It gives Si and C(i+1).', '<b>Draw it from right to left.</b> C4 leaves the left box.']} />
`, t('The 4-bit adder', 'الـ 4-bit adder')),
        fig('lo-ripple', 'Watch the carry walk', 'اتفرج على الـ carry وهو ماشي'),
        page(html`
          <${H2}>${X('Slide example: 1011 + 0011', 'مثال السلايد: ' + L('1011 + 0011'))}</${H2}>
          ${S('The slide shows only the inputs. Here is the result:', 'السلايد كاتب المدخلات بس. وده الحل:')}
          <${RowsT} a="1011" b="0011" />
          <${Big}><b>${add('1011', '0011').s}</b>, C4 = ${add('1011', '0011').c} <small>(11 + 3 = 14)</small></${Big}>
          <${Hand}>${t('Bit 1 has three ones: write 1 and carry 1.', 'الخانة 1 فيها تلات وحايد: اكتب 1 وشيل 1.')}</${Hand}>
          <${Box} kind="brain">${S('Cut all the wires between the boxes, so every carry in is 0. What does the circuit give now?', 'اقطع كل الأسلاك اللي بين الصناديق، يعني كل carry داخل بصفر. الدايرة هتطلع إيه؟')}<${Gap} h=${4} /><${Reveal} id="b-cut">${S(`Only A ⊕ B: ${[...'1011'].map((x, i) => x ^ +'0011'[i]).join('')}, which is 8 and not 14. The carries are half of the work.`, `هتطلع الـ XOR بس: ${L([...'1011'].map((x, i) => x ^ +'0011'[i]).join(''))} يعني 8 مش 14. الـ carries نص الشغل.`)}</${Reveal}></${Box}>`),
        page(html`
          <${H2}>${X('Book example 4-3: 1100 + 1100', 'مثال الكتاب ⁦4-3⁩: ' + L('1100 + 1100'))}</${H2}>
          <${RowsT} a="1100" b="1100" />
          <${Big}><b>${add('1100', '1100').c}${add('1100', '1100').s}</b> <small>(12 + 12 = 24)</small></${Big}>
          ${S('Book words: four bits are a <b>nibble</b>. C1, C2, C3 are <b>internal carries</b>; C0 is the input carry and C4 the output carry.', 'كلام الكتاب: الأربع bits اسمهم <b>nibble</b>. و C1 و C2 و C3 اسمهم <b>internal carries</b>، و C0 هو الـ input carry، و C4 هو الـ output carry.')}
          <${Hand}>${t('Here C4 is 1: the sum has five bits.', 'هنا C4 بواحد: الناتج خمس خانات.')}</${Hand}>`),
        page(exam(rq('r-lec', [4, 2], /^The 3-bit parallel adder adds 101 and 011/, /^In the 4-bit adder, 1011 and 0011/), fromSrc)),
        page(html`
          <${H2}>${t('How to write the exam answer', 'تكتب إجابة الامتحان إزاي')}</${H2}>
          ${S('"Design the 4-bit parallel adder, then determine the sum generated and show the intermediate carries ..."', 'السؤال: صمم الـ ' + L('4-bit') + ' parallel adder، وهات الناتج، وبيّن الـ intermediate carries.')}
          <${OL} items=${A ? ['<b>ارسم</b> الأربع صناديق FA متوصلين، و ' + L('C0 = 0') + '.', '<b>اكتب</b> المعادلتين: ' + L('S = A ⊕ B ⊕ C<sub>in</sub>') + ' و ' + L('C<sub>out</sub> = AB + AC<sub>in</sub> + BC<sub>in</sub>') + '.', '<b>اعمل الجدول</b> خانة خانة من اليمين.', '<b>اكتب</b> C1 و C2 و C3 و C4 لوحدهم.', '<b>اكتب الناتج</b> بالترتيب ' + L('C4 S3 S2 S1 S0') + ' وراجعه بالعشري.'] : ['<b>Draw</b> the four FA boxes, joined, with C0 = 0.', '<b>Write</b> S = A ⊕ B ⊕ C<sub>in</sub> and C<sub>out</sub> = AB + AC<sub>in</sub> + BC<sub>in</sub>.', '<b>Make the table,</b> bit by bit, from the right.', '<b>List</b> C1, C2, C3 and C4.', '<b>Write the sum</b> as C4 S3 S2 S1 S0 and check it in decimal.']} />
          <${Box} kind="watch">${S('"Show the intermediate carries" is part of the question. A correct sum without them loses marks.', 'إظهار الـ intermediate carries جزء من السؤال. الناتج الصح من غيرهم إجابة ناقصة.')}</${Box}>
          <${Hand}>${t('Five steps. Now try the real one.', 'خمس خطوات. جرب بقى السؤال الحقيقي.')}</${Hand}>`),
        page(html`
          <${Box} kind="exam"><div className="hf-mcq"><p className="src">${t('Final 2023/2024, first term, level 1', 'فاينل 2023/2024، الترم الأول، المستوى الأول')}</p><p className="q" dir="ltr">Design the 4-bit parallel adder then determine the sum generated and show the intermediate carries when the binary numbers 1010 and 1011 are being added.</p></div>
          <${Reveal} id="e-1010" label=${t('I solved it. Show the answer', 'حلّيته. ورّيني الإجابة')}>
            ${S('Design: four full-adders as on the last pages, C0 = 0, the two equations. Then:', 'التصميم: أربع full-adders زي الصفحات اللي فاتت، و ' + L('C0 = 0') + '، والمعادلتين. وبعدين:')}
            <${Gap} h=${5} /><${RowsT} a="1010" b="1011" /><${Gap} h=${5} />
            ${S('Intermediate carries: C1 = 0, C2 = 1, C3 = 0. Output carry C4 = 1.', 'الـ intermediate carries: ' + L('C1 = 0, C2 = 1, C3 = 0') + '، والـ output carry هو ' + L('C4 = 1') + '.')}
            <${Gap} h=${5} /><${Big}>${add('1010', '1011').c}${add('1010', '1011').s} <small>(10 + 11 = 21)</small></${Big}>
          </${Reveal}></${Box}>`),
        page(html`
          <${Box} kind="pencil">${S('You are the adder. Set the bits.', 'إنت الـ adder. ظبط الـ bits.')}
          <${Gap} h=${6} /><${Drill} id="d-add" items=${[['0110', '0111'], ['1101', '0110'], ['1001', '0101'], ['1111', '0001']].flatMap(([a, b], i) => { const r = add(a, b), va = parseInt(a, 2), vb = parseInt(b, 2), C = r.r.map(q => q[5]); return [i % 2 ? { q: [`${a} + ${b}, C0 = 0. Write the four carries <b>C4 C3 C2 C1</b>.`, `اجمع ${L(a + ' + ' + b)}. اكتب الأربع carries بالترتيب ${L('<b>C4 C3 C2 C1</b>')}.`], a: [...C].reverse().join(''), why: [`From the right: ${C.map((c, j) => `C${j + 1} = ${c}`).join(', ')}.`, `من اليمين: ${L(C.map((c, j) => `C${j + 1} = ${c}`).join(', '))}.`] } : { q: [`${a} + ${b}, C0 = 0. Write <b>C4 S3 S2 S1 S0</b>.`, `اجمع ${L(a + ' + ' + b)}. اكتب ${L('<b>C4 S3 S2 S1 S0</b>')}.`], a: r.c + r.s, why: [`${va} + ${vb} = ${va + vb}.`, `المراجعة: ${L(`${va} + ${vb} = ${va + vb}`)}.`] }]; })} /></${Box}>
          ${S('Bigger numbers? To make a 4-bit adder from <b>two 2-bit adders</b>, connect the carry output of one to the carry input of the other.', 'أرقام أكبر؟ عشان تعمل ' + L('4-bit') + ' adder من <b>اتنين ' + L('2-bit') + '</b>، وصّل الـ carry output بتاع الأول بالـ carry input بتاع التاني.')}`),
        page(exam(mq('q-exp', /^To expand a 2-bit parallel adder/))),

        page(html`
          <${H1}>${t('Subtract with an adder', 'اطرح بالـ adder')}</${H1}>
          <${Big}>A − B = A + (−B)</${Big}>
          ${S('In 2’s complement, −B is made by <b>inverting all the bits of B and adding 1</b>. The adder can already do both!', 'في الـ ' + L('2’s complement') + ' السالب بيتعمل كده: <b>اقلب كل الـ bits بتاعة B وزود 1</b>. والـ adder يقدر يعمل الاتنين!')}
          <${TB} cols="1fr 1.35fr" rows=${A ? [['محتاجين', 'بنعمل إيه'], ['نقلب B', 'نحط <b>inverter</b> على كل مدخل B (ده الـ ' + L('1’s complement') + ')'], ['نزود 1', 'نخلي الـ <b>initial carry بواحد</b>']] : [['We need', 'We do'], ['invert B', 'an <b>inverter</b> on every B input (the 1’s complement)'], ['add 1', 'set the <b>initial carry to 1</b>']]} />
          <${Talk} who="dev">${X('So the carry input that was always 0 finally gets a job!', 'يعني الـ carry input اللي كان دايمًا صفر بقى ليه شغلانة!')}</${Talk}>
          <${Talk} who="cpu" flip=${true}>${X('Exactly. Same adder, no new subtracting machine.', 'بالظبط. نفس الـ adder، ومن غير دايرة طرح جديدة.')}</${Talk}>`, t('Subtractor', 'الـ subtractor')),
        page(html`
          <${H2}>${t('One circuit, one switch', 'دايرة واحدة ومفتاح واحد')}</${H2}>
          ${S('Replace each inverter by an <b>XOR gate</b>. Its inputs are the bit of B and a control line <b>M</b>. The same M is also the <b>initial carry C0</b>.', 'بدل كل inverter حط <b>XOR</b>. داخلها الـ bit بتاعة B وخط تحكم اسمه <b>M</b>. ونفس الـ M هو الـ <b>initial carry</b>.')}
          <${TB} cols="44px 1.1fr 44px 1.5fr" rows=${[A ? ['M', 'خرج الـ XOR', 'C0', 'العملية'] : ['M', 'XOR output', 'C0', 'operation'], [0, A ? 'الـ B زي ماهي' : 'B (unchanged)', 0, '<b>A + B</b>'], [1, A ? 'الـ B مقلوبة' : 'B′ (inverted)', 1, 'A + B′ + 1 = <b>A − B</b>']]} />
          <${Two} a=${['B ⊕ 0 = B', A ? 'الـ XOR بتعدّيها زي ماهي.' : 'XOR lets it pass.']} b=${['B ⊕ 1 = B′', A ? 'الـ XOR بتقلبها.' : 'XOR turns it over.']} />
          <${Box} kind="brain">${S('An OR or an AND gate instead of XOR: would it work?', 'لو حطينا OR أو AND بدل الـ XOR، هتنفع؟')}<${Gap} h=${4} /><${Reveal} id="b-xor">${S('No. B OR 1 is always 1 and B AND 1 is just B. Only XOR can choose between B and B′.', 'لأ. الـ OR مع الواحد بتطلع 1 دايمًا، والـ AND مع الواحد بتطلع B. الـ XOR بس اللي بتختار بين B و مقلوبها.')}</${Reveal}></${Box}>`),
        fig('lo-addsub', 'Flip M and the same circuit subtracts', 'اقلب M ونفس الدايرة هتطرح'),
        page(html`
          <${H2}>${t('Two subtractions, slowly', 'عمليتين طرح على مهلنا')}</${H2}>
          ${[['0111', '0011'], ['0011', '0101']].map(([a, b], i) => { const r = add(a, inv(b), 1), d = parseInt(a, 2) - parseInt(b, 2); return html`<${Ex} key=${i} k=${true} t=${L(`${a} − ${b} (${parseInt(a, 2)} − ${parseInt(b, 2)})`)}><${An}>${t(`M = 1, so B′ = ${inv(b)}.`, `هنا ${L('M = 1')} والـ B بعد القلب ${L(inv(b))}.`)}</${An}><${Gap} h=${4} /><${Big}>${a} + ${inv(b)} + 1 = ${r.c} <b>${r.s}</b></${Big}><${Gap} h=${4} /><${An}>${d >= 0 ? t(`S = <b>${r.s}</b> = ${d}. C4 = ${r.c} is not part of the answer ‡.`, `الناتج ${L(`<b>${r.s}</b> = ${d}`)}. والـ C4 اللي بواحد مش من الإجابة ‡.`) : t(`C4 = ${r.c}, and S = <b>${r.s}</b> is the 2’s complement form of −${-d} ‡.`, `الـ C4 بصفر، والناتج ${L('<b>' + r.s + '</b>')} هو ${L('−' + -d)} بالـ ${L('2’s complement')} ‡.`)}</${An}></${Ex}>`; })}
          <${Hand}>${t('C4 = 1: not negative. C4 = 0: negative ‡.', 'لو C4 بواحد الناتج مش سالب، ولو بصفر الناتج سالب ‡.')}</${Hand}>`),
        page(html`
          <${H2}>${X('Your turn: 1010 − 0110', 'دورك: ' + L('1010 − 0110'))}</${H2}>
          ${S('Explain how one circuit can add and subtract, then use it for 10 − 6.', 'اشرح إزاي دايرة واحدة تجمع وتطرح، واستخدمها في ' + L('10 − 6') + '.')}
          <${Reveal} id="b-10-6">${S(`M = 1 inverts B: ${inv('0110')}, and C0 = 1:`, `الـ M بواحد قلبت B وبقت ${L(inv('0110'))}، و ${L('C0 = 1')}:`)}<${Gap} h=${5} /><${RowsT} a="1010" b=${inv('0110')} c0=${1} /><${Gap} h=${5} /><${Big}>S = <b>${add('1010', inv('0110'), 1).s}</b> <small>(10 − 6 = 4)</small></${Big}></${Reveal}>
          <${Box} kind="watch">${S('‡ The slide’s drawing has loose wires from C3 and C4 that end nowhere. In the usual drawing they enter <b>one more XOR gate</b>. Its output 1 signals an <b>overflow</b> of signed numbers.', '‡ في رسمة السلايد سلكين طالعين من C3 و C4 ومش واصلين لحاجة. في الرسمة المعروفة بيدخلوا على <b>XOR زيادة</b>، ولو خرجها 1 يبقى حصل <b>overflow</b> في الأرقام اللي بإشارة.')}</${Box}>`),
        page(exam(mq('q-sub', /^In Adder-Subtractor, to subtract/))),

        page(html`
          <${H1}>${t('Equal or not equal?', 'متساويين ولا لأ؟')}</${H1}>
          <${Def}>${X('The basic function of a <b>comparator</b> is to compare the magnitudes of two binary quantities to determine the relationship of those quantities.', 'وظيفة الـ <b>comparator</b> الأساسية إنه يقارن قيمة رقمين binary عشان يحدد العلاقة بينهم.')}</${Def}>
          ${S('In its simplest form it tells whether two numbers are <b>equal</b>. For one bit, one gate is enough: the <b>exclusive-NOR</b>.', 'أبسط شكل ليه بيقول الرقمين <b>متساويين</b> ولا لأ. ولـ bit واحدة تكفي بوابة واحدة: الـ <b>XNOR</b>.')}
          <${TB} cols="50px 50px 1fr 1.2fr" rows=${[['A', 'B', 'A XNOR B', A ? 'المعنى' : 'meaning']].concat([0, 1, 2, 3].map(k => { const e = (k >> 1) === (k & 1); return [k >> 1, k & 1, e ? 1 : 0, e ? t('equal', 'متساويين') : t('not equal', 'مختلفين')]; }))} />
          <${Box} kind="watch">${S('<b>XOR</b> gives 1 for <i>different</i> bits. <b>XNOR</b> gives 1 for <i>equal</i> bits. Mixing them up turns the whole answer over.', 'الـ <b>XOR</b> بتطلع 1 لما يكونوا <b>مختلفين</b>، والـ <b>XNOR</b> بتطلع 1 لما يكونوا <b>متساويين</b>. لو لخبطت بينهم الإجابة كلها تتقلب.')}</${Box}>`, t('Comparators', 'الـ comparators')),
        page(html`
          <${H2}>${t('Two bits: ask twice, then AND', 'رقمين 2 bits: اسأل مرتين وبعدين AND')}</${H2}>
          <${Draw} f=${K => html`<${K.Circuit} w=${310} h=${116} label="2-bit equality comparator for 11 and 10" inputs=${{ A0: [44, 16], B0: [44, 41], A1: [44, 74], B1: [44, 99] }} env=${{ A0: 1, B0: 0, A1: 1, B1: 1 }} gates=${[{ id: 'G1', type: 'XNOR', x: 104, y: 9.5, in: [['A0', 78], ['B0', 78]] }, { id: 'G2', type: 'XNOR', x: 104, y: 67.5, in: [['A1', 78], ['B1', 78]] }, { id: 'E', type: 'AND', x: 200, y: 38, in: ['G1', 'G2'] }]} outs=${['E']} lab=${{ G1: [12, -7], G2: [12, -7] }} />`} />
          ${S('G1 compares the <b>LSBs</b> A0, B0. G2 compares the <b>MSBs</b> A1, B1. The <b>AND gate</b> joins them: 1 means equality, 0 inequality.', 'الـ G1 بتقارن الـ <b>LSBs</b>، والـ G2 بتقارن الـ <b>MSBs</b>، والـ <b>AND</b> بتجمعهم: 1 يعني متساويين و 0 يعني لأ.')}
          <${TB} m=${true} cols="1.5fr 1fr 1fr 1fr" rows=${[['slide', 'G1', 'G2', 'AND']].concat([['10', '10'], ['11', '10']].map(([a, b]) => { const g1 = +(a[1] === b[1]), g2 = +(a[0] === b[0]); return [`${a}, ${b}`, g1, g2, g1 & g2]; }))} />
          ${S('(a) 10 and 10: equal. (b) 11 and 10, the drawing above: not equal.', 'المثال الأول متساويين، والتاني (الرسمة اللي فوق) مش متساويين.')}`),
        page(exam(rq('r-1110', [4, 2], /^The numbers 11 and 10 are applied/, /^The output of a comparator is 0 when/), fromSrc)),
        page(html`
          <${H2}>${t('Any number of bits', 'أي عدد bits')}</${H2}>
          ${S('One XNOR for each pair of bits, and one AND gate with that many inputs. For 4 bits:', 'واحدة XNOR لكل زوج، و AND واحدة ليها نفس العدد من المدخلات. لو 4 bits:')}
          ${X("<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>E</mi><mo>=</mo><msub><mi>z</mi><mn>3</mn></msub><msub><mi>z</mi><mn>2</mn></msub><msub><mi>z</mi><mn>1</mn></msub><msub><mi>z</mi><mn>0</mn></msub></mrow></math>" + "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><msub><mi>z</mi><mi>i</mi></msub><mo>=</mo><mrow><mover accent=\"true\" class=\"tml-overline\"><mrow><msub><mi>x</mi><mi>i</mi></msub><mo>⊕︎</mo><msub><mi>y</mi><mi>i</mi></msub></mrow><mo stretchy=\"true\">‾</mo></mover></mrow></mrow></math>", "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>E</mi><mo>=</mo><msub><mi>z</mi><mn>3</mn></msub><msub><mi>z</mi><mn>2</mn></msub><msub><mi>z</mi><mn>1</mn></msub><msub><mi>z</mi><mn>0</mn></msub></mrow></math>" + "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><msub><mi>z</mi><mi>i</mi></msub><mo>=</mo><mrow><mover accent=\"true\" class=\"tml-overline\"><mrow><msub><mi>x</mi><mi>i</mi></msub><mo>⊕︎</mo><msub><mi>y</mi><mi>i</mi></msub></mrow><mo stretchy=\"true\">‾</mo></mover></mrow></mrow></math>")}
          <${Box} kind="exam"><div className="hf-mcq"><p className="src">${t('Final 2022/2023, second term', 'فاينل 2022/2023، الترم التاني')}</p><p className="q" dir="ltr">Design a combinational circuit that compares two 4-bit numbers to check if they are equal. The circuit output is equal to 1 if the two numbers are equal and 0 otherwise.</p></div>
          <${Reveal} id="e-cmp">${S('(1) Table of one pair: XNOR gives 1 when the bits are equal. (2) Four gates, z<sub>i</sub> = x<sub>i</sub> XNOR y<sub>i</sub> for i = 0 to 3. (3) One 4-input AND: <b>E = z3·z2·z1·z0</b>. (4) Example: 1011 and 1011 give E = 1; 1011 and 1001 give z1 = 0, so E = 0.', 'الأول جدول زوج واحد: الـ XNOR بواحد لما يتساووا. بعده أربع بوابات: ' + L('z<sub>i</sub> = x<sub>i</sub> XNOR y<sub>i</sub>') + '. بعدهم AND بأربع مدخلات: ' + L('<b>E = z3·z2·z1·z0</b>') + '. والمثال: ' + L('1011, 1011') + ' يدوا 1، و ' + L('1011, 1001') + ' فيهم ' + L('z1 = 0') + ' فالخرج 0.')}</${Reveal}></${Box}>
          <${Hand} red=${true}>${t('No truth table! 8 inputs make 256 rows.', 'أوعى تعمل truth table! 8 مدخلات يعني 256 صف.')}</${Hand}>`),
        fig('lo-equal', 'Make E light up', 'خلّي E تنور'),
        page(html`
          <${Box} kind="pencil">${S('E is the output of the equality comparator. Is E 1 or 0?', 'الـ E هو خرج دايرة المساواة. هو 1 ولا 0؟')}
          <${Gap} h=${6} /><${Game} id="g-eq" choices=${['E = 0', 'E = 1']} items=${[['110', '110'], ['110', '100'], ['0101', '1010'], ['1001', '1001']].map(([x, y]) => { const e = +(x === y), n = x.length, bad = [...x].map((c, j) => c !== y[j] ? n - 1 - j : -1).filter(j => j >= 0); return { show: [`X = ${x}, Y = ${y}`, `الرقمين: ${L(`X = ${x}, Y = ${y}`)}`], a: e, w: e ? [`All ${n} XNOR gates give 1.`, `كل الـ ${n} بوابات XNOR بواحد.`] : [`Different at bit ${bad.join(', ')}. The AND gate sees a 0.`, `فيه اختلاف في الخانة ${L(bad.join(', '))}. الـ AND شافت صفر.`] }; })} /></${Box}>
          <${Hand}>${t('Two 3-bit numbers? Three XNOR gates and a 3-input AND.', 'رقمين 3 bits؟ تلات XNOR و AND بتلات مدخلات.')}</${Hand}>`),
        page(html`
          <${H1}>${t('Not equal? Then who is larger?', 'مش متساويين؟ طب مين الأكبر؟')}</${H1}>
          ${S('(From the book.) Fixed-function comparators have <b>three outputs</b>: A &gt; B, A = B and A &lt; B. The symbol is a box marked COMP with inputs A0 to A3 and B0 to B3.', '(من الكتاب.) الـ comparator الجاهز ليه <b>تلات مخارج</b>: ' + L('A &gt; B') + ' و ' + L('A = B') + ' و ' + L('A &lt; B') + '. رمزه صندوق عليه COMP، وداخله ' + L('A0..A3') + ' و ' + L('B0..B3') + '.')}
          <${H3}>${t('Start with the highest-order bits', 'ابدأ من أعلى خانة')}</${H3}>
          <${OL} items=${A ? ['لو ' + L('A3 = 1, B3 = 0') + ' يبقى <b>A أكبر</b>.', 'لو ' + L('A3 = 0, B3 = 1') + ' يبقى <b>A أصغر</b>.', 'لو ' + L('A3 = B3') + ' انزل للخانة الأقل اللي بعدها.'] : ['If A3 = 1 and B3 = 0, then <b>A &gt; B</b>.', 'If A3 = 0 and B3 = 1, then <b>A &lt; B</b>.', 'If A3 = B3, examine the next lower bit position.']} />
          <${Box} kind="watch">${S('Once you find an inequality, <b>ignore</b> all the lower positions. The highest-order indication takes precedence.', 'أول ما تلاقي اختلاف <b>انسى</b> كل الخانات اللي تحت. الخانة الأعلى هي اللي كلامها يمشي.')}</${Box}>
          ${S('<b>Book example:</b> A = 0110, B = 0011. A3 = B3 = 0. A2 = 1, B2 = 0: A &gt; B is HIGH, the other outputs are LOW (6 &gt; 3).', '<b>مثال الكتاب:</b> ' + L('A = 0110, B = 0011') + '. أعلى خانة زي بعض، واللي بعدها A بواحد و B بصفر: خرج ' + L('A &gt; B') + ' يبقى HIGH والباقي LOW.')}`, t('Who is larger?', 'مين الأكبر؟')),
        fig('lo-mag', 'Stop at the first difference', 'وقف عند أول فرق'),
        page(html`
          <${Box} kind="pencil">${S('Which output is HIGH?', 'أنهي خرج HIGH؟')}
          <${Gap} h=${6} /><${Game} id="g-mag" choices=${['A &gt; B', 'A = B', 'A &lt; B']} items=${[['0111', '1000'], ['1100', '1010'], ['0101', '0101'], ['0010', '0011'], ['1001', '0111']].map(([a, b]) => { const k = [...a].findIndex((c, j) => c !== b[j]), v = k < 0 ? 1 : a[k] === '1' ? 0 : 2; return { show: [`A = ${a}, B = ${b}`, `الرقمين: ${L(`A = ${a}, B = ${b}`)}`], a: v, w: k < 0 ? ['No bit is different.', 'مفيش ولا خانة مختلفة.'] : [`First difference at bit ${3 - k}: A has ${a[k]}, B has ${b[k]} (${parseInt(a, 2)} and ${parseInt(b, 2)}).`, `أول اختلاف في الخانة ${3 - k}: ${L(`A${3 - k} = ${a[k]}, B${3 - k} = ${b[k]}`)}.`] }; })} /></${Box}>
          <${Hand}>${t('0111 has more ones, and still loses to 1000!', 'الرقم 0111 فيه وحايد أكتر، وبرضه خسر قدام 1000!')}</${Hand}>`),
        page(exam(mq('q-85', /^If a 74HC85 magnitude comparator/), fromSrc)),

        page(html`
          <${H1}>${t('The queue problem', 'مشكلة الطابور')}</${H1}>
          ${S('(From the book.) By the way they handle the internal carries, parallel adders are of <b>two types</b>: <b>ripple carry</b> and <b>look-ahead carry</b>. Outside, both have the same inputs and outputs. The difference is the <b>speed</b>.', '(من الكتاب.) الـ parallel adder <b>نوعين</b> حسب التعامل مع الـ internal carries: <b>ripple carry</b> و <b>look-ahead carry</b>. من بره نفس المدخلات والمخارج، والفرق في <b>السرعة</b>.')}
          <${Def}>${X('<b>Ripple carry adder:</b> the carry output of each full-adder is connected to the carry input of the next higher-order <b>stage</b> (a stage is one full-adder).', 'الـ <b>ripple carry adder</b>: الـ carry output بتاع كل full-adder داخل على الـ carry input بتاع الـ <b>stage</b> الأعلى اللي بعده (الـ stage هو full-adder واحد).')}</${Def}>
          <${UL} items=${A ? ['مفيش stage يقدر يخلص قبل ما الـ carry بتاعه يوصل، فبيحصل تأخير.', 'الـ <b>carry propagation delay</b>: الوقت من دخول الـ input carry لحد ما يطلع الـ output carry (والـ A والـ B موجودين).', '<b>أسوأ وقت</b> هو مجموع كل الـ stages. في رسمة الكتاب: ' + L('4 × 8 ns = <b>32 ns</b>') + '.'] : ['No stage can finish until its input carry arrives. That is a delay.', '<b>Carry propagation delay:</b> the time from the application of the input carry until the output carry occurs (A and B already present).', '<b>Worst case:</b> the total through all stages. In the book figure 4 × 8 ns = <b>32 ns</b>.']} />
          <${Hand}>${t('Like a queue: the last one waits for everybody (our picture).', 'زي الطابور: آخر واحد مستني كله (تشبيه من عندنا).')}</${Hand}>`, t('Ripple and look-ahead', 'الـ ripple والـ look-ahead')),
        page(html`
          <${H2}>${t('Look ahead: don’t wait, work it out', 'الـ look-ahead: متستناش، احسبها')}</${H2}>
          ${S('The <b>look-ahead carry adder</b> anticipates the output carry of each stage <b>from the inputs</b>. A stage has a carry for one of two reasons:', 'الـ <b>look-ahead carry adder</b> بيتوقع الـ carry بتاع كل stage <b>من المدخلات</b> على طول. والـ carry بيطلع لسبب من اتنين:')}
          <${Two} a=${A ? ['الـ generation', 'الـ stage عملته بنفسها: لما <b>الاتنين</b> بواحد.' + "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><msub><mi>C</mi><mi>g</mi></msub><mo>=</mo><mi>A</mi><mi>B</mi></mrow></math>"] : ['Generation', 'The stage makes it by itself: only when <b>both</b> bits are 1.' + "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><msub><mi>C</mi><mi>g</mi></msub><mo>=</mo><mi>A</mi><mi>B</mi></mrow></math>"]} b=${A ? ['الـ propagation', 'بتعدّي اللي جايلها: لما <b>واحد أو الاتنين</b> بواحد.' + "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><msub><mi>C</mi><mi>p</mi></msub><mo>=</mo><mi>A</mi><mo>+</mo><mi>B</mi></mrow></math>"] : ['Propagation', 'It passes the input carry on: when <b>either or both</b> are 1.' + "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><msub><mi>C</mi><mi>p</mi></msub><mo>=</mo><mi>A</mi><mo>+</mo><mi>B</mi></mrow></math>"]} />
          ${X("<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><msub><mi>C</mi><mrow><mi>o</mi><mi>u</mi><mi>t</mi></mrow></msub><mo>=</mo><msub><mi>C</mi><mi>g</mi></msub><mo>+</mo><msub><mi>C</mi><mi>p</mi></msub><msub><mi>C</mi><mrow><mi>i</mi><mi>n</mi></mrow></msub></mrow></math>", "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><msub><mi>C</mi><mrow><mi>o</mi><mi>u</mi><mi>t</mi></mrow></msub><mo>=</mo><msub><mi>C</mi><mi>g</mi></msub><mo>+</mo><msub><mi>C</mi><mi>p</mi></msub><msub><mi>C</mi><mrow><mi>i</mi><mi>n</mi></mrow></msub></mrow></math>")}
          <${Box} kind="watch">${S('‡ The book prints a <b>minus</b> here. It is a misprint: its own words say "OR", and its next page shows the plus.', '‡ الكتاب طابع علامة <b>ناقص</b> هنا، ودي غلطة مطبعية: كلامه نفسه بيقول OR، والصفحة اللي بعدها فيها زائد.')}</${Box}>`),
        page(html`
          <${H2}>${t('Open it, stage by stage', 'افتحها stage ورا stage')}</${H2}>
          ${S('Put each carry into the next equation. In the end only the inputs and C<sub>in1</sub> are left:', 'عوّض بكل carry في المعادلة اللي بعدها. في الآخر مبيفضلش غير المدخلات و ' + L('C<sub>in1</sub>') + ':')}
          ${X("<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><msub><mi>C</mi><mrow><mi>o</mi><mi>u</mi><mi>t</mi><mn>1</mn></mrow></msub><mo>=</mo><msub><mi>C</mi><mrow><mi>g</mi><mn>1</mn></mrow></msub><mo>+</mo><msub><mi>C</mi><mrow><mi>p</mi><mn>1</mn></mrow></msub><msub><mi>C</mi><mrow><mi>i</mi><mi>n</mi><mn>1</mn></mrow></msub></mrow></math>" + "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><msub><mi>C</mi><mrow><mi>o</mi><mi>u</mi><mi>t</mi><mn>2</mn></mrow></msub><mo>=</mo><msub><mi>C</mi><mrow><mi>g</mi><mn>2</mn></mrow></msub><mo>+</mo><msub><mi>C</mi><mrow><mi>p</mi><mn>2</mn></mrow></msub><msub><mi>C</mi><mrow><mi>g</mi><mn>1</mn></mrow></msub></mrow></math>" + "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mspace width=\"1em\"></mspace><mo>+</mo><msub><mi>C</mi><mrow><mi>p</mi><mn>2</mn></mrow></msub><msub><mi>C</mi><mrow><mi>p</mi><mn>1</mn></mrow></msub><msub><mi>C</mi><mrow><mi>i</mi><mi>n</mi><mn>1</mn></mrow></msub></mrow></math>" + "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><msub><mi>C</mi><mrow><mi>o</mi><mi>u</mi><mi>t</mi><mn>3</mn></mrow></msub><mo>=</mo><msub><mi>C</mi><mrow><mi>g</mi><mn>3</mn></mrow></msub><mo>+</mo><msub><mi>C</mi><mrow><mi>p</mi><mn>3</mn></mrow></msub><msub><mi>C</mi><mrow><mi>g</mi><mn>2</mn></mrow></msub></mrow></math>" + "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mspace width=\"1em\"></mspace><mo>+</mo><msub><mi>C</mi><mrow><mi>p</mi><mn>3</mn></mrow></msub><msub><mi>C</mi><mrow><mi>p</mi><mn>2</mn></mrow></msub><msub><mi>C</mi><mrow><mi>g</mi><mn>1</mn></mrow></msub><mo>+</mo><msub><mi>C</mi><mrow><mi>p</mi><mn>3</mn></mrow></msub><msub><mi>C</mi><mrow><mi>p</mi><mn>2</mn></mrow></msub><msub><mi>C</mi><mrow><mi>p</mi><mn>1</mn></mrow></msub><msub><mi>C</mi><mrow><mi>i</mi><mi>n</mi><mn>1</mn></mrow></msub></mrow></math>", "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><msub><mi>C</mi><mrow><mi>o</mi><mi>u</mi><mi>t</mi><mn>1</mn></mrow></msub><mo>=</mo><msub><mi>C</mi><mrow><mi>g</mi><mn>1</mn></mrow></msub><mo>+</mo><msub><mi>C</mi><mrow><mi>p</mi><mn>1</mn></mrow></msub><msub><mi>C</mi><mrow><mi>i</mi><mi>n</mi><mn>1</mn></mrow></msub></mrow></math>" + "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><msub><mi>C</mi><mrow><mi>o</mi><mi>u</mi><mi>t</mi><mn>2</mn></mrow></msub><mo>=</mo><msub><mi>C</mi><mrow><mi>g</mi><mn>2</mn></mrow></msub><mo>+</mo><msub><mi>C</mi><mrow><mi>p</mi><mn>2</mn></mrow></msub><msub><mi>C</mi><mrow><mi>g</mi><mn>1</mn></mrow></msub></mrow></math>" + "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mspace width=\"1em\"></mspace><mo>+</mo><msub><mi>C</mi><mrow><mi>p</mi><mn>2</mn></mrow></msub><msub><mi>C</mi><mrow><mi>p</mi><mn>1</mn></mrow></msub><msub><mi>C</mi><mrow><mi>i</mi><mi>n</mi><mn>1</mn></mrow></msub></mrow></math>" + "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><msub><mi>C</mi><mrow><mi>o</mi><mi>u</mi><mi>t</mi><mn>3</mn></mrow></msub><mo>=</mo><msub><mi>C</mi><mrow><mi>g</mi><mn>3</mn></mrow></msub><mo>+</mo><msub><mi>C</mi><mrow><mi>p</mi><mn>3</mn></mrow></msub><msub><mi>C</mi><mrow><mi>g</mi><mn>2</mn></mrow></msub></mrow></math>" + "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mspace width=\"1em\"></mspace><mo>+</mo><msub><mi>C</mi><mrow><mi>p</mi><mn>3</mn></mrow></msub><msub><mi>C</mi><mrow><mi>p</mi><mn>2</mn></mrow></msub><msub><mi>C</mi><mrow><mi>g</mi><mn>1</mn></mrow></msub><mo>+</mo><msub><mi>C</mi><mrow><mi>p</mi><mn>3</mn></mrow></msub><msub><mi>C</mi><mrow><mi>p</mi><mn>2</mn></mrow></msub><msub><mi>C</mi><mrow><mi>p</mi><mn>1</mn></mrow></msub><msub><mi>C</mi><mrow><mi>i</mi><mi>n</mi><mn>1</mn></mrow></msub></mrow></math>")}
          ${S('The fourth is C<sub>g4</sub> + C<sub>p4</sub>·C<sub>out3</sub>, opened the same way:', 'والرابعة ' + L('C<sub>g4</sub> + C<sub>p4</sub>·C<sub>out3</sub>') + ' بنفس الطريقة:')}
          ${X("<span class=\"mw mw-d\"><math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><msub><mi>C</mi><mrow><mi>o</mi><mi>u</mi><mi>t</mi><mn>4</mn></mrow></msub></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><msub><mi>C</mi><mrow><mi>g</mi><mn>4</mn></mrow></msub><mo>+</mo><msub><mi>C</mi><mrow><mi>p</mi><mn>4</mn></mrow></msub><msub><mi>C</mi><mrow><mi>g</mi><mn>3</mn></mrow></msub><mo>+</mo><msub><mi>C</mi><mrow><mi>p</mi><mn>4</mn></mrow></msub><msub><mi>C</mi><mrow><mi>p</mi><mn>3</mn></mrow></msub><msub><mi>C</mi><mrow><mi>g</mi><mn>2</mn></mrow></msub></mstyle></math></span>" + "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mspace width=\"1em\"></mspace><mo>+</mo><msub><mi>C</mi><mrow><mi>p</mi><mn>4</mn></mrow></msub><msub><mi>C</mi><mrow><mi>p</mi><mn>3</mn></mrow></msub><msub><mi>C</mi><mrow><mi>p</mi><mn>2</mn></mrow></msub><msub><mi>C</mi><mrow><mi>g</mi><mn>1</mn></mrow></msub></mrow></math>" + "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mspace width=\"1em\"></mspace><mo>+</mo><msub><mi>C</mi><mrow><mi>p</mi><mn>4</mn></mrow></msub><msub><mi>C</mi><mrow><mi>p</mi><mn>3</mn></mrow></msub><msub><mi>C</mi><mrow><mi>p</mi><mn>2</mn></mrow></msub><msub><mi>C</mi><mrow><mi>p</mi><mn>1</mn></mrow></msub><msub><mi>C</mi><mrow><mi>i</mi><mi>n</mi><mn>1</mn></mrow></msub></mrow></math>", "<span class=\"mw mw-d\"><math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><msub><mi>C</mi><mrow><mi>o</mi><mi>u</mi><mi>t</mi><mn>4</mn></mrow></msub></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><msub><mi>C</mi><mrow><mi>g</mi><mn>4</mn></mrow></msub><mo>+</mo><msub><mi>C</mi><mrow><mi>p</mi><mn>4</mn></mrow></msub><msub><mi>C</mi><mrow><mi>g</mi><mn>3</mn></mrow></msub><mo>+</mo><msub><mi>C</mi><mrow><mi>p</mi><mn>4</mn></mrow></msub><msub><mi>C</mi><mrow><mi>p</mi><mn>3</mn></mrow></msub><msub><mi>C</mi><mrow><mi>g</mi><mn>2</mn></mrow></msub></mstyle></math></span>" + "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mspace width=\"1em\"></mspace><mo>+</mo><msub><mi>C</mi><mrow><mi>p</mi><mn>4</mn></mrow></msub><msub><mi>C</mi><mrow><mi>p</mi><mn>3</mn></mrow></msub><msub><mi>C</mi><mrow><mi>p</mi><mn>2</mn></mrow></msub><msub><mi>C</mi><mrow><mi>g</mi><mn>1</mn></mrow></msub></mrow></math>" + "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mspace width=\"1em\"></mspace><mo>+</mo><msub><mi>C</mi><mrow><mi>p</mi><mn>4</mn></mrow></msub><msub><mi>C</mi><mrow><mi>p</mi><mn>3</mn></mrow></msub><msub><mi>C</mi><mrow><mi>p</mi><mn>2</mn></mrow></msub><msub><mi>C</mi><mrow><mi>p</mi><mn>1</mn></mrow></msub><msub><mi>C</mi><mrow><mi>i</mi><mi>n</mi><mn>1</mn></mrow></msub></mrow></math>")}
          <${Hand}>${t('Read it: made here, or made below and passed up.', 'اقراها كده: اتعمل هنا، أو اتعمل تحت واتعدّى لفوق.')}</${Hand}>`),
        fig('lo-lookahead', 'The queue against the calculator', 'الطابور قصاد الآلة الحاسبة'),
        page(html`
          <${Fireside} sub=${t('Ripple Carry and Look-Ahead Carry', 'الـ Ripple Carry والـ Look-Ahead Carry')} />
          <${Chat} names=${['Ripple', 'Look-ahead']} lines=${A ? [[0, 'أنا بسيط: كل FA بيسلّم اللي بعده.'], [1, 'والأخير مستني 32 ns.'], [0, 'بس نفس الناتج!'], [1, 'أيوه، بس أنا بحسب من المدخلات، فأسرع بكتير.'], [0, 'ومعادلاتك بتطول.'], [1, 'الـ ' + L('74HC283') + ' بيستخدمني في الأربع bits بتوعه.'], [0, 'ولما كذا واحدة ورا بعض؟'], [1, 'الـ carry بينهم ripple: <b>خليط</b> مننا.']] : [[0, 'I am simple: each FA hands over to the next.'], [1, 'And the last one waits 32 ns.'], [0, 'The answer is the same!'], [1, 'Yes. But I get the carry from the inputs, so I am much faster.'], [0, 'Your equations grow at every stage.'], [1, 'A 74HC283 uses me for its 4 bits.'], [0, 'And when several are cascaded?'], [1, 'Between the chips the carry ripples. A <b>combination</b> of us both.']]} />`),

        page(html`<${Box} kind="pencil" title=${PRAC}>${own('o-1', [2, 2], /^In the ripple carry adder each/, /^A look-ahead stage has/)}</${Box}>`),
        page(html`<${Box} kind="pencil" title=${PRAC}>${own('o-2', [2, 2], /^A full-adder has S = 0 and Cout = 1/, /^Two half-adders form a full-adder/)}</${Box}>`),
        page(html`<${Box} kind="pencil" title=${PRAC}>${own('o-3', [2, 1], /^In the adder-subtractor, 0100/, /^How many XNOR gates/)}</${Box}>`),

        page(html`
          <${Bullets} items=${A ? ['الـ combinational: بوابات بس ومن غير memory. والـ sequential: flip-flop و register و counter.', 'أهم قاعدة: <b>مفيش cyclic path</b>، وخرج واحد لكل node.', 'الـ half-adder: ' + L('S = A ⊕ B, C = AB') + '، وليه <b>خرجين</b>.', 'الـ full-adder بياخد <b>input carry</b>: ' + L('S = A ⊕ B ⊕ C<sub>in</sub>') + '.', 'والـ carry: ' + L('C<sub>out</sub> = AB + AC<sub>in</sub> + BC<sub>in</sub>') + '.', 'اتنين half-adder و OR يساووا full-adder.', 'الـ n-bit adder بيجمع <b>رقمين</b>.', 'الطرح: اقلب B و ' + L('C0 = 1') + '. والـ XOR مع M بيعملوا الاتنين.', 'المساواة: XNOR لكل زوج و AND واحدة.', 'الأكبر: من أعلى خانة، ووقف عند أول فرق.', 'الـ ripple بيستنى، والـ look-ahead بيحسب: ' + L('C<sub>g</sub> = AB, C<sub>p</sub> = A + B') + '.'] : ['Combinational: gates only, no memory. Sequential: flip-flop, register, counter.', 'Main rules: one output per node and <b>no cyclic path</b>.', 'Half-adder: S = A ⊕ B, C = AB. <b>Two</b> outputs.', 'The full-adder accepts an <b>input carry</b>: S = A ⊕ B ⊕ C<sub>in</sub>.', 'C<sub>out</sub> = AB + AC<sub>in</sub> + BC<sub>in</sub>.', 'Two half-adders + one OR = one full-adder.', 'An n-bit parallel adder adds <b>two n-bit numbers</b>.', 'Subtract: invert B and set C0 = 1. XOR with M does both jobs.', 'Equality: one XNOR per pair and one AND.', 'Larger: from the highest bit, stop at the first difference.', 'Ripple waits; look-ahead works it out: C<sub>g</sub> = AB, C<sub>p</sub> = A + B.']} />`, t('Bullet points', 'الخلاصة')),
        END(t('You built a calculator', 'إنت بنيت آلة حاسبة'), t('It adds, subtracts and compares, and it is made of gates only. In Lecture 8 the circuits start to remember.', 'بتجمع وتطرح وتقارن، ومتكونة من بوابات بس. وفي المحاضرة 8 الدواير هتبدأ تفتكر.'))
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
