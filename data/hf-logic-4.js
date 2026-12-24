// Head First chapter for Logic Design Lecture 4 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Boolean algebra and simplification: variables, literals, sum and product terms, the laws, the 12 rules and their proofs, DeMorgan, the lecture's and the exams' simplifications,
// duals, consensus, the chapter's exercises. Facts and examples come from the lecture's notes (‡ = not on the slides, or put right); analogies and drills marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.logic = H.chapters.logic || {};
  const { html, T } = H.K; const { useState, useEffect } = React;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-logic4')) {
    const s = document.createElement('style'); s.id = 'hf-css-logic4';
    s.textContent = `
.hfb .hf-logic4-ex{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 10px 7px; background:var(--paper); }
.hfb .hf-logic4-ex.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 26%, transparent); }
.hfb .hf-logic4-ex > b.t{ display:block; font:800 14px/1.3 var(--body); color:var(--hf-k); margin-bottom:3px; }
.hfb .hf-logic4-ex > p{ margin:0; font-size:14.2px; line-height:1.42; color:var(--ink); } .hf-ar .hf-logic4-ex > p, .hf-ar .hf-logic4-ex > b.t{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-logic4-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; direction:ltr; }
.hfb .hf-logic4-tb > span{ padding:3px 7px; font-size:13.8px; line-height:1.35; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; display:flex; align-items:center; }
.hfb .hf-logic4-tb > span.h{ font:800 13.2px/1.25 var(--body); background:var(--hf-line); color:var(--paper); border-top:0; }
.hfb .hf-logic4-tb > span.k{ background:var(--hf-grey); font-weight:700; } .hfb .hf-logic4-tb.m > span:not(.h){ font-family:var(--mono); font-size:13px; justify-content:center; padding:2px 3px; } .hfb .hf-logic4-tb.m > span.h{ justify-content:center; text-align:center; padding:3px 3px; }
.hf-ar .hf-logic4-tb:not(.m) > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-logic4-ol{ display:grid; gap:4px; margin:0; padding:0; list-style:none; counter-reset:c4; }
.hfb .hf-logic4-ol li{ position:relative; padding-left:27px; font-size:14.2px; line-height:1.38; color:var(--ink); counter-increment:c4; }
.hfb .hf-logic4-ol li::before{ content:counter(c4); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-logic4-ol li{ padding-left:0; padding-right:27px; line-height:1.55; font-family:"IBM Plex Sans Arabic", var(--body); font-size:14px; } .hf-ar .hf-logic4-ol li::before{ left:auto; right:0; top:2px; }
.hfb .hf-logic4-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-logic4-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); min-width:0; }
.hfb .hf-logic4-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--hf-k); } .hfb .hf-logic4-two p{ margin:0; font-size:14px; line-height:1.36; color:var(--ink); } .hf-ar .hf-logic4-two p{ font-size:13.6px; line-height:1.55; }
.hfb .hf-logic4-big{ margin:0; text-align:center; direction:ltr; font:700 16.5px/1.5 var(--mono); color:var(--ink); background:var(--hf-grey); border-radius:7px; padding:6px 6px; }
.hfb .hf-logic4-der{ display:grid; grid-template-columns:minmax(0,max-content) minmax(0,1fr); gap:3px 10px; align-items:baseline; direction:ltr; margin:2px 0 0; } .hfb .hf-logic4-der code{ background:none; padding:0; font:600 13.4px/1.4 var(--mono); color:var(--ink); white-space:pre; } .hfb .hf-logic4-der span{ font:500 13px/1.3 var(--body); color:var(--hf-hand); text-align:right; }
.hf-ar .hf-logic4-der span{ font-family:"IBM Plex Sans Arabic", var(--body); } .hfb .hf-logic4-der code.z{ font-weight:800; color:var(--hf-k); }
.hfb .hf-logic4-dr{ border:2px solid var(--hf-line); border-radius:8px; padding:9px; display:grid; gap:8px; background:var(--paper); }
.hfb .hf-logic4-tabs{ display:flex; gap:4px; direction:ltr; } .hfb .hf-logic4-tabs button{ flex:1 1 0; font:700 13.5px/1 var(--body); min-width:0; padding:0; min-height:30px; border-radius:5px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-logic4-tabs button.ok{ border-color:var(--ok); color:var(--ok); } .hfb .hf-logic4-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-logic4-dr p{ margin:0; font:600 14.5px/1.4 var(--body); color:var(--ink); } .hf-ar .hf-logic4-dr p{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; } .hfb .hf-logic4-dr p.f{ font-weight:500; padding:0 9px; border-inline-start:3px solid var(--hf-k); min-height:62px; } .hfb .hf-logic4-dr p.e{ direction:ltr; text-align:center; font:700 16px/1.4 var(--mono); }
.hfb .hf-logic4-dr input{ width:100%; box-sizing:border-box; font:700 17px/1.2 var(--mono); padding:8px 9px; border:1.6px solid var(--hf-line); border-radius:6px; background:var(--paper); color:var(--ink); direction:ltr; text-align:left; }
.hfb .hf-logic4-os{ display:grid; gap:5px; direction:ltr; } .hfb .hf-logic4-os button{ font:600 13.8px/1.25 var(--body); min-height:34px; padding:4px 6px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; } .hfb .hf-logic4-os button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); } .hfb .hf-logic4-os button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 11%, var(--paper)); }
.hfb .hf-logic4-lk{ min-height:60px; direction:ltr; }
`;
    document.head.appendChild(s);
  }

  const L = s => `<bdi dir="ltr" style="white-space:nowrap">${s}</bdi>`;
  const TB = ({ cols, rows, head = true, m }) => html`<div className=${'hf-logic4-tb hf-in' + (m ? ' m' : '')} style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(String(c))}</span>`))}</div>`;
  const OL = ({ items }) => html`<ol className="hf-logic4-ol hf-in">${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
  const Ex = ({ t, k, children }) => html`<div className=${'hf-logic4-ex hf-in' + (k ? ' k' : '')}>${t && html`<b className="t">${T(t)}</b>`}${children}</div>`;
  const Two = ({ a, b }) => html`<div className="hf-logic4-two hf-in">${[a, b].map((x, i) => html`<div key=${i}><b className="t">${T(x[0])}</b><p>${T(x[1])}</p></div>`)}</div>`;
  const Big = ({ children }) => html`<p className="hf-logic4-big hf-in">${children}</p>`;
  // a worked simplification: [line, reason]; the last line is the answer
  const Der = ({ s }) => html`<div className="hf-logic4-der">${s.map(([e, n], i) => html`<${React.Fragment} key=${i}><code className=${i && i === s.length - 1 ? 'z' : ''}>${i ? '= ' : ''}${e}</code><span dir="auto">${n || ''}</span></${React.Fragment}>`)}</div>`;

  // the drawing kit (window.LOKIT) comes with the notes' visuals: if no visual has been opened yet, a hidden one fetches it
  function Lok({ draw }) {
    const kit = H.K.useKit(), [n, setN] = useState(0);
    useEffect(() => { if (window.LOKIT) return; const id = setInterval(() => { if (window.LOKIT) { clearInterval(id); setN(1); } }, 150); return () => clearInterval(id); }, []);
    return html`<div className="hf-logic4-lk hf-in">${window.LOKIT ? draw(window.LOKIT) : html`<div style=${{ display: 'none' }}><${kit.FigBlock} name="lo-gates" nosave=${true} /></div>`}</div>`;
  }

  // short questions on one page, one at a time. items: { q:[en, ar], e: expression line, o: options, a: right, w:[en, ar] }
  function Quick({ id, items, cols = 2 }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id + ':k', 0), [p, setP] = H.K.useSlot(id, {}), it = items[k], g = p[k], n = items.filter((x, j) => p[j] === x.a).length;
    return html`<div className="hf-logic4-dr hf-in"><div className="hf-logic4-tabs" role="group" aria-label="Questions">${items.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${p[j] === x.a ? 'ok' : ''} onClick=${() => setK(j)}>${j + 1}</button>`)}</div>
      <p>${T(it.q[ar ? 1 : 0])}</p>${it.e && html`<p className="e">${it.e}</p>`}
      <div className="hf-logic4-os" style=${{ gridTemplateColumns: `repeat(${it.c || cols}, minmax(0,1fr))` }}>${it.o.map((o, j) => html`<button key=${j} className=${g === undefined ? '' : j === it.a ? 'ok' : j === g ? 'no' : ''} aria-pressed=${String(g === j)} onClick=${() => { if (g === undefined) setP(Object.assign({}, p, { [k]: j })); }}>${T(Array.isArray(o) ? o[ar ? 1 : 0] : o)}</button>`)}</div>
      <p className="f">${g === undefined ? (ar ? 'اختار إجابة، والسبب هيظهر هنا.' : 'Choose, and the reason appears here.') : it.ws ? T(ar && it.wa ? it.wa[g] : it.ws[g]) : html`${g === it.a ? (ar ? 'صح! ' : 'Right! ') : (ar ? 'لأ. ' : 'No. ')}${T(it.w[ar ? 1 : 0])}`}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setK((k + 1) % items.length)}>${ar ? 'اللي بعده' : 'Next'}</button><span className="hf-score">${n} / ${items.length}</span></div></div>`;
  }

  // write the answer yourself: it is compared with the question for every combination of the inputs. items: { q: expression, a: answer }
  const lits = s => (s.match(/[A-Z]/g) || []).length;
  function check(q, a, me, ar) {
    const K = window.LOKIT; if (!K) return [0, ''];
    let f, g; const my = me.toUpperCase().replace(/[‘’′`]/g, "'").replace(/\[/g, '(').replace(/\]/g, ')');
    try { f = K.parse(q.replace(/\[/g, '(').replace(/\]/g, ')')); g = K.parse(my); } catch (e) { return [0, ar ? 'مش عارف أقراها. اكتب الشرطة بعلامة ' + L("'") + ' والجمع بـ ' + L('+') + '.' : "I cannot read that. Type the bar as ' and OR as +."]; }
    const v = [...new Set([...f.vars, ...g.vars])].sort();
    for (let k = 0; k < 1 << v.length; k++) { const e = K.envOf(v, k), x = +f.ev(e), y = +g.ev(e); if (x !== y) { const at = v.map(n => n + '=' + e[n]).join(' '); return [0, ar ? `لأ. عند ${L(at)} الأصلية ${x} وإجابتك ${y}.` : `Not equal. At ${at} the question gives ${x} and yours gives ${y}.`]; } }
    if (/\)'/.test(my)) return [0, ar ? 'القيمة صح، بس لسه فيه شرطة فوق قوس كامل.' : 'The value is right, but a bar still covers a whole bracket.'];
    if (lits(my) > lits(a)) return [0, ar ? `صح، بس ممكن أقصر: ${L(lits(a))} حروف بس.` : `Correct value, but it can be shorter: ${lits(a)} letters are enough.`];
    return [1, ar ? 'صح! متساويين في كل الاحتمالات.' : 'Right! Equal for every combination of the inputs.'];
  }
  function Write({ id, items, ask }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id + ':k', 0), [st, setSt] = H.K.useSlot(id, {}), it = items[k], cur = st[k] || { v: '', c: 0 }, r = cur.c ? check(it.q, it.a, cur.v, ar) : null, kit = H.K.useKit();
    const put = o => setSt(Object.assign({}, st, { [k]: Object.assign({}, cur, o) }));
    return html`<div className="hf-logic4-dr hf-in">${!window.LOKIT && html`<div style=${{ display: 'none' }}><${kit.FigBlock} name="lo-gates" nosave=${true} /></div>`}<div className="hf-logic4-tabs" role="group" aria-label="Questions">${items.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${st[j] && st[j].ok ? 'ok' : ''} onClick=${() => setK(j)}>${j + 1}</button>`)}</div>
      <p>${T(ask[ar ? 1 : 0])}</p><p className="e">${it.q}</p>
      <input value=${cur.v} aria-label="Your answer" placeholder="A'B + C" spellCheck="false" autoComplete="off" autoCapitalize="characters" onInput=${e => put({ v: e.target.value, c: 0, ok: 0 })} onChange=${() => {}} />
      <div className="hf-row"><button className="hf-btn solid" disabled=${!cur.v.trim()} onClick=${() => put({ c: 1, ok: check(it.q, it.a, cur.v, ar)[0] })}>${ar ? 'صحّح' : 'Check'}</button><button className="hf-btn" onClick=${() => put({ v: it.a, c: 1, ok: 1 })}>${ar ? 'ورّيني' : 'Show me'}</button><button className="hf-btn" onClick=${() => setK((k + 1) % items.length)}>${ar ? 'اللي بعده' : 'Next'}</button></div>
      <p className="f">${r ? T(r[1]) : ar ? html`الشرطة بتتكتب <bdi>'</bdi> بعد الحرف أو القوس.` : "Type the bar as ' after the letter or the bracket."}${r && r[0] && it.w ? html` ${T(it.w[ar ? 1 : 0])}` : ''}</p></div>`;
  }

  // the dual of a theorem is made by the page: every . becomes +, every + becomes ., 0 and 1 change places
  const DUAL = [['T1 Identity', 'B . 1 = B'], ['T2 Null element', 'B . 0 = 0'], ['T3 Idempotency', 'B . B = B'], ['T5 Complements', "B . B' = 0"], ['T8 Distributivity', '(B . C) + (B . D) = B . (C + D)'], ['T9 Covering', 'B . (B + C) = B'], ['T10 Combining', "(B . C) + (B . C') = B"], ['T11 Consensus', "(B . C) + (B' . D) + (C . D) = (B . C) + (B' . D)"]];
  const dual = s => s.replace(/[.+01]/g, c => ({ '.': '+', '+': '.', 0: '1', 1: '0' })[c]);
  function Dual({ id }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id + ':k', 0), [on, setOn] = H.K.useSlot(id, {}), [n, e] = DUAL[k], d = !!on[k], s = d ? dual(e) : e;
    return html`<div className="hf-logic4-dr hf-in"><div className="hf-logic4-tabs" role="group" aria-label="Theorems">${DUAL.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${on[j] ? 'ok' : ''} onClick=${() => setK(j)}>${x[0].split(' ')[0]}</button>`)}</div>
      <p><bdi dir="ltr">${n}${d ? "'" : ''}</bdi>${d ? (ar ? ' (الـ dual)' : ' (the dual)') : ''}</p>
      <p className="e" style=${{ minHeight: '48px', fontSize: s.length > 34 ? '13.5px' : '16px' }}>${s.split(/([.+01=])/).map((c, i) => /^[.+01]$/.test(c) ? html`<b key=${i} style=${{ color: d ? 'var(--hf-red)' : 'var(--hf-k)' }}>${c}</b>` : c === '=' && s.length > 34 ? html`<${React.Fragment} key=${i}><br />= </${React.Fragment}>` : c)}</p>
      <div className="hf-row"><button className="hf-btn solid" onClick=${() => setOn(Object.assign({}, on, { [k]: !d }))}>${ar ? (d ? 'ارجع للأصل' : 'اقلبها') : d ? 'Back to the theorem' : 'Swap'}</button><button className="hf-btn" onClick=${() => setK((k + 1) % DUAL.length)}>${ar ? 'اللي بعده' : 'Next'}</button></div></div>`;
  }

  H.chapters.logic[4] = {
    title: 'Boolean Algebra and Simplification', kicker: 'Chapter 4', run: 'break the bar',
    ar: { title: 'الـ Boolean Algebra والتبسيط', kicker: 'الفصل 4', run: 'اكسر الشرطة' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Interview, Fireside, Chat, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 4), arL = (window.AR && window.AR.logic && window.AR.logic.lectures && window.AR.logic.lectures[4]) || {}, arQ = arL.quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      const mq = (id, re) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      // our own practice questions of the lecture, one at a time, with the reason of the chosen option
      const pq = re => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !x.src), q = lec.quiz[i]; return { q: [q.q, q.q], o: q.o.map(o => o[0]), a: q.a, ws: q.o.map(o => o[1]), wa: arQ[i], c: q.o.some(o => strip(o[0]).length > 18) ? 1 : 2 }; };
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const box = (q, title) => html`<${Box} kind="exam" title=${title}>${q.map((x, i) => html`<${React.Fragment} key=${i}>${i > 0 && html`<${Gap} h=${10} />`}${x}</${React.Fragment}>`)}</${Box}>`;
      const exam = (...q) => page(box(q.map(x => mq(...x))));
      const practice = (id, ...q) => page(html`<${H2}>${t('Practice questions (ours)', 'أسئلة تدريب من عندنا')}</${H2}><${Quick} id=${id} items=${q.map(pq)} />`);
      const fig = (name, en, ar, sec) => page(html`<${Fig} name=${name} head=${t(en, ar)} />`, sec);
      const ex = (tt, el, k) => html`<${Ex} t=${tt} k=${k}>${el}</${Ex}>`;
      const r = n => t('rule ' + n, 'قاعدة ' + n), dm = 'DeMorgan', dist = t('distributive', 'توزيع'), fact = t('factoring', 'عامل مشترك');
      const src = s => html`<p className="hf-p small"><b>${t('Exam: ', 'امتحان: ')}</b><bdi dir="ltr">${s}</bdi></p>`;
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S(`A factory builds a million copies of a circuit with <b>five gates</b>. You find one with <b>two gates</b> that always gives the same output. How would you <b>prove</b> that it is the same?`, 'مصنع بيعمل مليون نسخة من دايرة فيها <b>5 بوابات</b>. وإنت لقيت واحدة <b>ببوابتين</b> بتطلع نفس الخرج دايمًا. <b>تثبت</b> إزاي إنها هي هي؟')}</${Box}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('True, but not on the slides (or put right by us).', 'معلومة صح بس مش في السلايدات، أو متصلحة.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('A simplification question is in almost every final. Take a pencil!', 'سؤال التبسيط بييجي تقريبًا في كل فاينال. هات قلم!')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">4</span><span className="t">${A ? html`الفصل الرابع<br/>جبر Boolean` : html`Chapter four<br/>Boolean algebra`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Same Output, Fewer Gates', 'نفس الخرج ببوابات أقل')}</${H1}></div>
          <${Talk} who="dev">${X('In normal algebra A + A = 2A. Easy.', 'في الجبر العادي A زائد A يبقى 2A. سهلة.')}</${Talk}>
          <${Talk} who="cpu" flip=${true}>${X('Two? I only have <b>0 and 1</b>. In here A + A is just <b>A</b>.', 'اتنين؟ أنا معنديش غير <b>0 و 1</b>. عندي هنا A زائد A هي <b>A</b> وبس.')}</${Talk}>
          <${P}>${X('<b>Boolean algebra is the mathematics of digital logic.</b> Its variables are TRUE or FALSE, so it describes digital circuits perfectly. Learn a few laws and you can shrink a circuit on paper before you buy a single gate.', '<b>الـ Boolean algebra هي رياضيات الدوائر الرقمية.</b> المتغير فيها يا TRUE يا FALSE، فهي لايقة على الدوائر بالظبط. هتتعلم كام قانون، وتصغّر الدايرة على الورق قبل ما تشتري بوابة واحدة.')}</${P}>`, t('Variables and literals', 'المتغيرات والـ literals')),

        page(html`
          <${H2}>${t('A Boolean equation', 'معادلة Boolean')}</${H2}>
          <${Def}>${X('It is the <b>functional specification of outputs in terms of inputs</b>, using = and operations such as AND, OR, NOT.', 'هي <b>وصف الخرج بدلالة المداخل</b> (functional specification)، بعلامة = وعمليات زي AND و OR و NOT.')}</${Def}>
          ${S('Any logic function can be written this way if you have its truth table. Chapter 5 shows how.', 'أي logic function معاك الـ truth table بتاعها تتكتب معادلة. والطريقة في الفصل 5.')}
          <${UL} items=${[t('<b>Variable:</b> a symbol for an action, a condition, or data. Its value is only 1 or 0.', 'الـ <b>variable</b>: رمز لـ action أو condition أو data، وقيمته 1 أو 0 بس.'), t(`<b>Complement:</b> the inverse of a variable, shown by a bar (overbar): ` + "<math><mrow><mover accent=\"true\" class=\"tml-overline\"><mi>A</mi><mo stretchy=\"true\">‾</mo></mover></mrow></math>" + '. If A = 1 it is 0, if A = 0 it is 1.', 'الـ <b>complement</b>: عكس المتغير، بشرطة فوقه: ' + "<math><mrow><mover accent=\"true\" class=\"tml-overline\"><mi>A</mi><mo stretchy=\"true\">‾</mo></mover></mrow></math>" + '. لو الـ A بـ 1 يبقى هو 0، والعكس.')]} />
          <${Box} kind="watch">${S(`We type the bar as a prime: A' is ` + "<math><mrow><mover accent=\"true\" class=\"tml-overline\"><mi>A</mi><mo stretchy=\"true\">‾</mo></mover></mrow></math>" + ` and (A + B)' is ` + "<math><mrow><mover accent=\"true\" class=\"tml-overline\"><mrow><mi>A</mi><mo>+</mo><mi>B</mi></mrow><mo stretchy=\"true\">‾</mo></mover></mrow></math>" + ', <b>one long bar</b> over all of it. In the exam draw the bar.', `إحنا هنا بنكتب الشرطة كده ${L("A'")} يعني ` + "<math><mrow><mover accent=\"true\" class=\"tml-overline\"><mi>A</mi><mo stretchy=\"true\">‾</mo></mover></mrow></math>" + `، و ${L("(A + B)'")} يعني ` + "<math><mrow><mover accent=\"true\" class=\"tml-overline\"><mrow><mi>A</mi><mo>+</mo><mi>B</mi></mrow><mo stretchy=\"true\">‾</mo></mover></mrow></math>" + '، <b>شرطة واحدة طويلة</b> فوق الكل. في الامتحان ارسم الشرطة.')}</${Box}>`),

        page(html`
          <${H2}>${t('Literals and the domain', 'الـ literals والـ domain')}</${H2}>
          <${Def}>${X(`<b>Literal:</b> a variable or the complement of a variable. AB'C has three: A, B' and C.`, `الـ <b>literal</b>: المتغير نفسه أو مقلوبه. في ${L("AB'C")} فيه تلاتة: الـ A والـ ${L("B'")} والـ C.`)}</${Def}>
          ${S('<b>Domain</b> (book): the set of variables in an expression, with or without a bar. Count each letter once.', 'الـ <b>domain</b> (من الكتاب): كل المتغيرات اللي ظهرت في الـ expression، بشرطة أو من غيرها. كل حرف يتعد مرة واحدة.')}
          ${box([mq('q5', /domain of the expression/)])}`),

        page(html`
          <${H1}>${t('Boolean addition is OR', 'الجمع هنا يعني OR')}</${H1}>
          <${Big}>0+0=0   0+1=1<br/>1+0=1   1+1=1</${Big}>
          <${Def}>${X('<b>Sum term:</b> a sum of literals. It is made by an <b>OR operation with no AND</b> operations involved.', 'الـ <b>sum term</b>: جمع literals. بيطلع من <b>OR من غير أي AND</b>.')}</${Def}>
          <p className="hf-p small"><bdi dir="ltr">A + B    A + B'    A + B + C'    A' + B + C + D'</bdi></p>
          <${Box} kind="bullets"><${P} small=${true}>${X('A sum term is equal to <b>1 when one or more</b> of the literals in the term are 1. It is equal to <b>0 only if each</b> of the literals is 0.', 'الـ sum term بيساوي <b>1 لو literal واحد أو أكتر</b> بـ 1. وبيساوي <b>0 بس لما كل</b> الـ literals تبقى أصفار.')}</${P}></${Box}>`, t('Sum terms and product terms', 'الـ sum term والـ product term')),

        page(html`
          <${H2}>${t('Make a sum term 0', 'خلي الـ sum term بصفر')}</${H2}>
          ${ex(t('Lecture example', 'مثال المحاضرة'), html`<${Big}>A + B' + C + D' = 0</${Big}>${S('Every literal must be 0:', 'كل literal لازم يبقى 0:')}
            <${TB} head=${false} cols="1fr 1.4fr 1fr" rows=${[['A = 0', '', 'A = <b>0</b>'], ["B' = 0", t('bar: take 1', 'عليه شرطة: 1'), 'B = <b>1</b>'], ['C = 0', '', 'C = <b>0</b>'], ["D' = 0", t('bar: take 1', 'عليه شرطة: 1'), 'D = <b>1</b>']]} />
            <p className="hf-p small"><bdi dir="ltr">0 + 1' + 0 + 1' = 0 + 0 + 0 + 0 = 0 ✓</bdi></p>`, true)}
          ${ex(t('Book problem', 'مسألة الكتاب'), S(`A' + B = 0 when A = 1 and B = 0.`, `الـ ${L("A' + B")} بتبقى 0 لما ${L('A = 1')} و ${L('B = 0')}.`))}
          <${Hand}>${t('Sum = 0: no bar gives 0, bar gives 1.', 'جمع بصفر: من غير شرطة 0، وبشرطة 1.')}</${Hand}>`),

        page(html`
          <${H1}>${t('Boolean multiplication is AND', 'الضرب هنا يعني AND')}</${H1}>
          <${Big}>0.0=0   0.1=0<br/>1.0=0   1.1=1</${Big}>
          <${Def}>${X('<b>Product term:</b> the product of literals. It is made by an <b>AND operation with no OR</b> operations involved.', 'الـ <b>product term</b>: ضرب literals. بيطلع من <b>AND من غير أي OR</b>.')}</${Def}>
          <p className="hf-p small"><bdi dir="ltr">AB    AB'    ABC    AB'CD'</bdi></p>
          <${Box} kind="bullets"><${P} small=${true}>${X('A product term is equal to <b>1 only if each</b> of the literals in the term is 1. It is equal to <b>0 when one or more</b> of the literals are 0.', 'الـ product term بيساوي <b>1 بس لما كل</b> الـ literals تبقى 1. وبيساوي <b>0 لو literal واحد أو أكتر</b> بصفر.')}</${P}></${Box}>`),

        page(html`
          <${H2}>${t('Make a product term 1', 'خلي الـ product term بـ 1')}</${H2}>
          ${ex(t('Lecture example', 'مثال المحاضرة'), html`<${Big}>AB'CD' = 1</${Big}>${S(`Every literal must be 1: A = <b>1</b>; B = <b>0</b>, so B' = 1; C = <b>1</b>; D = <b>0</b>, so D' = 1.`, 'كل literal لازم يبقى 1، فاللي عليه شرطة ياخد 0:')}<p className="hf-p small"><bdi dir="ltr">1 . 0' . 1 . 0' = 1 . 1 . 1 . 1 = 1 ✓</bdi></p>`, true)}
          ${S(`Book problem: A'B' = 1 when A = 0 and B = 0.`, `مسألة الكتاب: ${L("A'B'")} بتبقى 1 لما ${L('A = 0')} و ${L('B = 0')}.`)}
          <${TB} cols="1.5fr 1fr 1fr" rows=${[[t('Goal', 'المطلوب'), t('no bar', 'من غير شرطة'), t('bar', 'بشرطة')], [t('product = 1', 'ضرب = 1'), '1', '0'], [t('sum = 0', 'جمع = 0'), '0', '1']]} />
          <${Hand} red=${true}>${t('Exactly the opposite of each other!', 'عكس بعض بالظبط!')}</${Hand}>`),

        exam(['q4', /expression A \+ B \+ C is/], ['q0', /product term AB'CD' equal/]),

        fig('lo-term', 'Set the switches', 'ظبط المفاتيح بنفسك'),

        exam(['q21', /sum term A \+ B' \+ C \+ D' equal/], ['q22', /A' \. B \. C' \. D/]),
        page(html`
          <${Box} kind="watch">${S('One paper wrote "the <b>sum term</b>" and then printed <b>dots</b>. Trust the sign, not the word: dots mean product. Solve it as a product equal to 1.', 'ورقة امتحان كتبت "<b>sum term</b>" وبعدين حطت <b>نقط</b>. صدق العلامة مش الكلمة: النقط يعني ضرب. حلها على إنها product بيساوي 1.')}</${Box}>
          ${box([mq('q27', /A \. B' \. C \. D'/)])}`),
        exam(['q2a', /equivalent to the NOR function/], ['q3', /complement of 0 is 0/]),

        page(html`
          <${H1}>${t('Laws you already know', 'قوانين إنت عارفها')}</${H1}>
          ${S('These laws are <b>the same as in ordinary algebra</b>, for any number of variables.', 'القوانين دي <b>زي الجبر العادي بالظبط</b>، ولأي عدد متغيرات.')}
          ${ex(t('Commutative: the order', 'الـ commutative: الترتيب'), html`<${Big}>A + B = B + A<br/>AB = BA</${Big}>${S('The <b>order</b> of the variables makes no difference. The figure swaps A and B on one gate.', '<b>ترتيب</b> المتغيرات مش فارق. في الرسمة بدلوا A و B على نفس البوابة.')}`)}
          ${ex(t('Associative: the grouping', 'الـ associative: التجميع'), html`<${Big}>A + (B + C) = (A + B) + C<br/>A(BC) = (AB)C</${Big}>${S('More than two variables, all OR or all AND: the <b>grouping</b> makes no difference. The figure: two 2-input gates in two groupings.', 'أكتر من متغيرين، وكله OR أو كله AND: <b>التجميع</b> مش فارق. في الرسمة بوابتين بدخلين، بتجميعين مختلفين.')}`)}`, t('The laws', 'القوانين')),

        page(html`
          <${H2}>${t('Distributive, and factoring', 'الـ distributive والعامل المشترك')}</${H2}>
          <${Big}>A(B + C) = AB + AC</${Big}>
          ${S('OR two variables, then AND the result with A: the same as ANDing A with <b>each</b> of them, then ORing the products. The left side needs <b>2 gates</b>, the right side <b>3</b>.', 'اجمع B و C وبعدين اضرب في A، أو اضرب A في <b>كل واحد</b> وبعدين اجمع: نفس الناتج. الشمال محتاج <b>بوابتين</b> واليمين <b>3</b>.')}
          ${S('Read it <b>backwards</b> and it is <b>factoring</b>: AB + AC = A(B + C). The first move in most simplifications.', `اقراه <b>بالعكس</b> يبقى <b>factoring</b> (عامل مشترك)، وده أول خطوة في أغلب المسائل: ${L('AB + AC = A(B + C)')}`)}
          <${Box} kind="relax">${S('MCQ in three seconds:<br/>letters change places: <b>commutative</b><br/>brackets move: <b>associative</b><br/>a bracket opens, or a factor comes out: <b>distributive</b>', 'حل الـ MCQ في 3 ثواني:<br/>الحروف بدلت أماكنها: <b>commutative</b><br/>الأقواس اتنقلت: <b>associative</b><br/>قوس اتفك أو عامل مشترك طلع: <b>distributive</b>')}</${Box}>`),

        fig('lo-laws', 'Two circuits, one law', 'دايرتين وقانون واحد'),
        exam(['q6', /commutative law of mult/], ['q28', /associative law of add/]),
        exam(['q7', /According to the distributive/], ['q26', /X= \(A\+B\)/]),

        page(html`
          <${H1}>${t('The 12 rules', 'الـ 12 قاعدة')}</${H1}>
          <${TB} cols="28px 1.2fr 28px 1.75fr" rows=${[['', t('Rule', 'القاعدة'), '', t('Rule', 'القاعدة')], ['1', 'A + 0 = A', '7', 'A . A = A'], ['2', 'A + 1 = 1', '8', "A . A' = 0"], ['3', 'A . 0 = 0', '9', "(A')' = A"], ['4', 'A . 1 = A', '10', 'A + AB = A'], ['5', 'A + A = A', '11', "A + A'B = A + B"], ['6', "A + A' = 1", '12', '(A+B)(A+C) = A+BC']]} />
          ${S('<b>A, B or C can be one variable or a whole combination.</b> So rule 10 also gives XY + XYZ = XY.', `الـ <b>A أو B أو C ممكن يبقى متغير أو تركيبة كاملة</b>. يعني قاعدة 10 بتدي كمان ${L('XY + XYZ = XY')}`)}
          ${S('Rules 1 to 9 come straight from the gates: fix one input at 0 or 1, tie both inputs together, or feed a variable with its complement. Rule 9: two inverters in a row change nothing.', 'القواعد من 1 لـ 9 جاية من البوابات: ثبت دخل على 0 أو 1، أو وصل الدخلين ببعض، أو المتغير مع مقلوبه. وقاعدة 9: اتنين inverter ورا بعض مبيغيروش حاجة.')}
          <${Hand} arrow="down">${t('Do not memorize yet. Play first.', 'متحفظش لسه. العب الأول.')}</${Hand}>`, t('The 12 rules', 'الـ 12 قاعدة')),

        fig('lo-nine', 'Guess the output', 'خمن الخرج'),

        page(html`
          <${Box} kind="watch">${S('The two pairs that students mix up:', 'أكتر حاجتين بيتلخبطوا:')}
            <${TB} cols="1fr 1fr" rows=${[['OR', 'AND'], ['A + 1 = <b>1</b>', '<b>A . 1 = A</b>'], [t('A + A = A, not 2A', `${L('A + A = A')} مش 2A`), t('A . A = A, not A²', `${L('A . A = A')} مش تربيع`)]]} /></${Box}>
          ${box([mq('q8', /one input of an AND gate is always 1/)])}`),

        exam(['q24', /not a valid rule/], ['q23', /multiplied by its complement/]),

        page(html`
          <${H2}>${t('Rule 10: the short one eats the long one', 'قاعدة 10: القصير بياكل الطويل')}</${H2}>
          ${ex('A + AB = A', html`<${Der} s=${[['A + AB', ''], ['A . 1 + AB', r(4)], ['A(1 + B)', fact], ['A . 1', r(2)], ['A', r(4)]]} />`, true)}
          ${S('In gates: an AND and an OR become <b>a straight wire</b> from A.', 'بالبوابات: AND و OR اتحولوا لـ <b>سلك</b> جاي من A.')}
          ${box([mq('q18', /A\+AB simplifies/)])}`, t('Proofs of rules 10, 11 and 12', 'إثبات القواعد 10 و 11 و 12')),

        page(html`
          <${H2}>${t('Rule 11: drop the bar', 'قاعدة 11: ارمي اللي عليه شرطة')}</${H2}>
          ${ex("A + A'B = A + B", html`<${Der} s=${[["A + A'B", ''], ["(A + AB) + A'B", r(10)], ["(AA + AB) + A'B", r(7)], ["AA + AB + AA' + A'B", r(8)], ["(A + A')(A + B)", fact], ['1 . (A + B)', r(6)], ['A + B', r(4)]]} />`, true)}
          ${S(`The trick: AA' is 0, so we may <b>add it for free</b>. Then the four terms factor.`, `الحيلة: الـ ${L("AA'")} بصفر، فنقدر <b>نزودها ببلاش</b>، وبعدها الأربع حدود يتجمعوا.`)}
          <${Talk} who="dev">${X(`In words: if A is 1 we are done. If A is 0 then A' is 1, so only B is left.`, 'بالكلام: لو A بـ 1 خلصنا. ولو A بصفر يبقى مقلوبها 1، ومبيفضلش غير B.')}</${Talk}>`),

        page(html`
          <${H2}>${t('Rule 12: the strange one', 'قاعدة 12: الغريبة')}</${H2}>
          ${ex('(A + B)(A + C) = A + BC', html`<${Der} s=${[['(A + B)(A + C)', ''], ['AA + AC + AB + BC', dist], ['A + AC + AB + BC', r(7)], ['A(1 + C) + AB + BC', fact], ['A . 1 + AB + BC', r(2)], ['A(1 + B) + BC', fact], ['A . 1 + BC', r(2)], ['A + BC', r(4)]]} />`, true)}
          <${Box} kind="watch">${S('Ordinary algebra has nothing like this. Here <b>OR distributes over AND</b>: A + BC = (A + B)(A + C). You will use it in Chapter 5 to build POS forms.', `مفيش حاجة زي دي في الجبر العادي. هنا <b>الـ OR بيتوزع على الـ AND</b>، وهنستخدمها في الفصل 5 عشان نعمل POS: ${L('A + BC = (A + B)(A + C)')}`)}</${Box}>`),

        page(html`
          <${H2}>${t('Second way to prove: the truth table', 'طريقة تانية للإثبات: الجدول')}</${H2}>
          ${S('Two inputs have only four combinations. If the two columns are <b>equal in every row</b>, the two sides are equal.', 'مدخلين ليهم 4 احتمالات بس. لو العمودين <b>متساويين في كل الصفوف</b> يبقى الطرفين متساويين.')}
          <${Lok} draw=${L => html`<${L.TruthTable} small=${true} vars=${['A', 'B']} cols=${['AB', 'A + AB', "A'B", "A + A'B", 'A + B'].map(s => ({ h: s, f: s }))} />`} />
          <${UL} items=${[t('Rule 10: the column A + AB is the same as A.', `قاعدة 10: عمود ${L('A + AB')} هو نفسه A.`), t(`Rule 11: A + A'B and A + B both read <b>0, 1, 1, 1</b>.`, `قاعدة 11: العمودين الأخيرين الاتنين <b>${L('0, 1, 1, 1')}</b>`)]} />
          <${Box} kind="brain">${S('To <b>reject</b> a wrong rule, how many rows do you need?', 'عشان <b>ترفض</b> قاعدة غلط، محتاج كام صف؟')}<${Reveal} id="pr1">${S('One. A single row that differs is enough.', 'صف واحد بس. لو اختلف يبقى خلاص غلط.')}</${Reveal}></${Box}>`),

        fig('lo-proof', 'Prove it, row by row', 'اثبتها صف صف'),

        page(html`
          <${Fireside} sub=${t('Tonight: AND and OR argue about who eats whom.', 'الليلة: الـ AND والـ OR بيتخانقوا مين بياكل مين.')} />
          <${Chat} names=${['AND', 'OR']} lines=${A ? [[0, 'أنا صارم: صفر واحد وبقفل كل حاجة.'], [1, 'وأنا طيب: مدخل واحد بـ 1 كفاية عندي.'], [0, 'لو دخلي 1 مبعملش حاجة، بعدّي A زي ما هي.'], [1, 'وأنا كده لما دخلي يبقى 0.'], [0, 'المتغير ومقلوبه عندي بيطلعوا 0.'], [1, 'وعندي بيطلعوا 1. بنقول نفس الكلام بس معكوس.'], [0, 'يعني كل قاعدة عندي ليها أخت عندك؟'], [1, 'بالظبط، واسمها <b>الـ dual</b>. استناها في آخر الفصل.']] : [[0, 'I am strict: one 0 and I shut everything.'], [1, 'I am kind: a single 1 is enough for me.'], [0, 'Give me a 1 and I do nothing. A passes as it is.'], [1, 'I do that when you give me a 0.'], [0, 'A variable with its complement gives me 0.'], [1, 'It gives me 1. We say the same thing, mirrored.'], [0, 'So every rule of mine has a twin of yours?'], [1, 'Yes. It is called <b>the dual</b>. Wait for the end of the chapter.']]} />`),

        page(html`
          <${H1}>${t(`DeMorgan's two theorems`, 'نظريتين DeMorgan')}</${H1}>
          ${S('A mathematician who knew Boole proposed two theorems that are an important part of Boolean algebra.', 'العالم DeMorgan كان يعرف Boole، واقترح نظريتين من أهم حاجات الـ Boolean algebra.')}
          <${Def}>${X('<b>First:</b> the complement of a <b>product</b> of variables is equal to the <b>sum</b> of the complements of the variables.' + "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mrow><mover accent=\"true\" class=\"tml-overline\"><mrow><mi>X</mi><mi>Y</mi></mrow><mo stretchy=\"true\">‾</mo></mover></mrow><mo>=</mo><mrow><mover accent=\"true\" class=\"tml-overline\"><mi>X</mi><mo stretchy=\"true\">‾</mo></mover></mrow><mo>+</mo><mrow><mover accent=\"true\" class=\"tml-overline\"><mi>Y</mi><mo stretchy=\"true\">‾</mo></mover></mrow></mrow></math>", '<b>الأولى:</b> مقلوب <b>الضرب</b> بيساوي <b>جمع</b> المقلوبات.' + "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mrow><mover accent=\"true\" class=\"tml-overline\"><mrow><mi>X</mi><mi>Y</mi></mrow><mo stretchy=\"true\">‾</mo></mover></mrow><mo>=</mo><mrow><mover accent=\"true\" class=\"tml-overline\"><mi>X</mi><mo stretchy=\"true\">‾</mo></mover></mrow><mo>+</mo><mrow><mover accent=\"true\" class=\"tml-overline\"><mi>Y</mi><mo stretchy=\"true\">‾</mo></mover></mrow></mrow></math>")}</${Def}>
          <${Def}>${X('<b>Second:</b> the complement of a <b>sum</b> of variables is equal to the <b>product</b> of the complements of the variables.' + "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mrow><mover accent=\"true\" class=\"tml-overline\"><mrow><mi>X</mi><mo>+</mo><mi>Y</mi></mrow><mo stretchy=\"true\">‾</mo></mover></mrow><mo>=</mo><mrow><mover accent=\"true\" class=\"tml-overline\"><mi>X</mi><mo stretchy=\"true\">‾</mo></mover></mrow><mspace width=\"0.2778em\"></mspace><mrow><mover accent=\"true\" class=\"tml-overline\"><mi>Y</mi><mo stretchy=\"true\">‾</mo></mover></mrow></mrow></math>", '<b>التانية:</b> مقلوب <b>الجمع</b> بيساوي <b>ضرب</b> المقلوبات.' + "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mrow><mover accent=\"true\" class=\"tml-overline\"><mrow><mi>X</mi><mo>+</mo><mi>Y</mi></mrow><mo stretchy=\"true\">‾</mo></mover></mrow><mo>=</mo><mrow><mover accent=\"true\" class=\"tml-overline\"><mi>X</mi><mo stretchy=\"true\">‾</mo></mover></mrow><mspace width=\"0.2778em\"></mspace><mrow><mover accent=\"true\" class=\"tml-overline\"><mi>Y</mi><mo stretchy=\"true\">‾</mo></mover></mrow></mrow></math>")}</${Def}>
          <${Hand} big=${true} red=${true}>${t('Break the bar, change the sign!', 'اكسر الشرطة وغيّر العلامة!')}</${Hand}>
`, t('DeMorgan', 'DeMorgan')),

        page(html`
          <${H2}>${t('More than two variables', 'أكتر من متغيرين')}</${H2}>
          ${S('They work the same way:', 'القاعدة ماشية بنفس الشكل:')}
          <${Big}>(XYZ)' = X' + Y' + Z'<br/>(X + Y + Z)' = X'Y'Z'<br/>(WXYZ)' = W' + X' + Y' + Z'<br/>(W + X + Y + Z)' = W'X'Y'Z'</${Big}>`),

        page(html`
          <${H2}>${t('What they say about gates', 'معناهم إيه في البوابات')}</${H2}>
          <${Lok} draw=${L => html`<${L.Svg} w=${310} h=${137} label="NAND equals negative-OR, NOR equals negative-AND"><${L.Gate} type="NAND" x=${40} y=${12} /><text x="150" y="37" textAnchor="middle">=</text><${L.Gate} type="OR" neg=${true} x=${204} y=${12} stub=${22} /><text x="68" y="68" textAnchor="middle" className="lok-sm">NAND</text><text x="226" y="68" textAnchor="middle" className="lok-sm">negative-OR</text>
            <${L.Gate} type="NOR" x=${40} y=${76} /><text x="150" y="101" textAnchor="middle">=</text><${L.Gate} type="AND" neg=${true} x=${204} y=${76} stub=${22} /><text x="68" y="131" textAnchor="middle" className="lok-sm">NOR</text><text x="226" y="131" textAnchor="middle" className="lok-sm">negative-AND</text></${L.Svg}>`} />
          ${S('In practical terms the theorems are the <b>mathematical verification</b> of these two equivalencies.', 'عمليًا النظريتين هما <b>الإثبات الرياضي</b> إن كل اتنين فوق زي بعض.')}`),

        page(html`
          <${Box} kind="watch">${S(`(AB)' is <b>not</b> A'B'. You must change the sign too. At A = 0, B = 1 the first is 1 and the second is 0.`, `الـ ${L("(AB)'")} <b>مش</b> ${L("A'B'")}، لازم العلامة تتغير كمان. جرب ${L('A = 0, B = 1')} هتلاقي الأولى 1 والتانية 0.`)}</${Box}>
          <${Lok} draw=${L => html`<${L.TruthTable} small=${true} vars=${['X', 'Y']} cols=${["(XY)'", "X' + Y'", "(X + Y)'", "X'Y'"].map(s => ({ h: s, f: s }))} />`} />
          ${S(`Columns 1 and 2 agree, and 3 and 4 agree. X'Y' agrees with (X + Y)', not with (XY)'.`, `أول عمودين زي بعض، وآخر عمودين زي بعض. يعني ${L("X'Y'")} تبع ${L("(X + Y)'")} مش تبع ${L("(XY)'")}.`)}`),

        exam(['q9', /complement of a product of variables is equal to\s*$/], ['q19', /complement of the Boolean expression A \+ B/]),
        exam(['q20', /first theorem is stated/], ['q2', /equivalent to the AND function/]),
        page(html`${box([mq('q25', /each variable. is a statement/)])}
          <${Box} kind="watch">${S('The <b>second</b> theorem came the same way (Second term 2022/23): "The complement of a <b>sum</b> of variables is equal to the <b>product</b> of the complements of the variables." Also True. If both words are the same (product ... product), it is False.', 'النظرية <b>التانية</b> جت بنفس الشكل (الترم التاني 2022/23)، وبرضه True:<span class="ltr">"The complement of a sum of variables is equal to the product of the complements of the variables."</span>لو الكلمتين زي بعض <bdi dir="ltr">(product ... product)</bdi> تبقى False.')}</${Box}>`),

        page(html`
          <${H2}>${t('The method for long bars', 'طريقة الشرط الطويلة')}</${H2}>
          <${OL} items=${A ? ['اعتبر كل جزء كبير متغير واحد (X أو Y أو Z).', 'اكسر الشرطة <b>اللي بره الأول</b>، وبعدين ادخل لجوه.', 'أي شرطتين فوق بعض يروحوا (قاعدة 9).', 'أي جمع جديد حطه <b>بين قوسين</b>.'] : ['Think of each big part as one variable (X, Y, Z).', 'Break the <b>outer</b> bar first, then work inwards.', 'Cancel every double bar (rule 9).', 'Keep <b>brackets</b> around every new sum.']} />
          ${ex(t('Lecture (a): (A + B + C) is X, D is Y', 'المحاضرة (a): القوس هو X والـ D هي Y'), html`<${Der} s=${[["((A + B + C)D)'", ''], ["(A + B + C)' + D'", t('first', 'الأولى')], ["A'B'C' + D'", t('second', 'التانية')]]} />`, true)}
          ${ex(t('Lecture (b): ABC is X, DEF is Y', 'المحاضرة (b): الـ ABC هي X والـ DEF هي Y'), html`<${Der} s=${[["(ABC + DEF)'", ''], ["(ABC)'(DEF)'", t('second', 'التانية')], ["(A'+B'+C')(D'+E'+F')", t('first', 'الأولى')]]} />`, true)}`, t('Applying DeMorgan', 'تطبيق DeMorgan')),

        fig('lo-breakbar', 'Break the bar', 'اكسر الشرطة'),

        page(html`
          ${ex(t('Lecture (c): three parts', 'المحاضرة (c): تلات أجزاء'), html`<${Der} s=${[["(AB' + C'D + EF)'", ''], ["(AB')'(C'D)'(EF)'", t('second', 'التانية')], ["(A'+B)(C+D')(E'+F')", t('first', 'الأولى')]]} />${S(`B' becomes B and C' becomes C: a double bar cancels (rule 9).`, `الـ ${L("B'")} بقت B والـ ${L("C'")} بقت C عشان شرطتين راحوا (قاعدة 9).`)}`, true)}
          ${box([mq('q10', /Applying DeMorgan/)])}`),

        page(html`
          <${H2}>${t('Book: two levels, then double bars', 'الكتاب: مستويين، وبعدين شرطتين')}</${H2}>
          ${ex('((AB + C)(A + BC))\'', html`<${Der} s=${[["((AB + C)(A + BC))'", ''], ["(AB + C)' + (A + BC)'", ''], ["(AB)'C' + A'(BC)'", ''], ["(A' + B')C' + A'(B' + C')", '']]} />${S('DeMorgan can do no more here (the rules can still shorten it).', 'كده DeMorgan خلص (بس القواعد لسه تقدر تقصرها).')}`)}
          ${ex("((A + BC')' + D(E + F')')'", html`<${Der} s=${[["((A + BC')' + D(E + F')')'", ''], ["((A + BC')')'.(D(E + F')')'", ''], ["(A + BC').(D' + (E + F')'')", ''], ["(A + BC')(D' + E + F')", '']]} />${S('The first bracket already had a bar, so a second bar brings it back unchanged.', 'القوس الأول كان عليه شرطة، فالتانية رجعته زي ما كان.')}`)}`),

        page(html`
          ${ex(t('Book Example 3-6', 'مثال الكتاب ⁦3-6⁩'), html`<${Big}>((A + B)' + C')' = (A + B)C<br/>((A' + B) + CD)' = AB'(C' + D')</${Big}><${Gap} h=${4} /><${Der} s=${[["((A + B)C'D' + E + F')'", ''], ["(A'B' + C + D)E'F", '']]} />`)}
          ${ex(t('Book Example 3-7: XOR becomes XNOR', 'مثال ⁦3-7⁩: من XOR لـ XNOR'), html`<${Der} s=${[["(AB' + A'B)'", t('XOR with a bar', 'XOR بشرطة')], ["(AB')'(A'B)'", dm], ["(A' + B)(A + B')", dm], ["A'A + A'B' + AB + BB'", dist], ["A'B' + AB", r(8)]]} />${S(`So <b>XNOR = AB + A'B'</b>: 1 when both inputs are 0 or both are 1.`, `يبقى الـ <b>XNOR</b> هي ${L("AB + A'B'")}، وبتطلع 1 لما الدخلين زي بعض.`)}`, true)}`),

        page(html`
          <${H2}>${t('Your turn: no long bars allowed', 'دورك: ممنوع الشرط الطويلة')}</${H2}>
          <${Write} id="dm1" ask=${["Apply DeMorgan and type the answer (book problems 9 and 10):", 'طبق DeMorgan واكتب الناتج (مسائل 9 و 10 من الكتاب):']} items=${[{ q: "(A + B')'", a: "A'B" }, { q: "(A'B)'", a: "A + B'" }, { q: "(A + B + C)'", a: "A'B'C'" }, { q: "(ABC)'", a: "A' + B' + C'" }, { q: "(A(B + C))'", a: "A' + B'C'" }, { q: "(AB)' + (CD)'", a: "A' + B' + C' + D'" }, { q: "(AB + CD)'", a: "(A' + B')(C' + D')" }, { q: "((A + B')(C' + D))'", a: "A'B + CD'" }, { q: "(AB'(C + D'))'", a: "A' + B + C'D" }, { q: "(AB(CD + EF))'", a: "A' + B' + (C' + D')(E' + F')" }]} />
          <${Hand}>${t('The page checks every combination of the inputs for you.', 'الصفحة بتراجع لك كل احتمالات المداخل.')}</${Hand}>`),

        page(html`
          <${H1}>${t('Now shrink a circuit', 'يلا نصغّر دايرة')}</${H1}>
          ${S('A simplified expression uses <b>the fewest gates possible</b> to implement the expression.', 'الـ expression المبسط بيستخدم <b>أقل عدد بوابات ممكن</b>.')}
          ${ex(t('Lecture example 1', 'مثال المحاضرة 1'), html`<${Der} s=${[['AB + A(B + C) + B(B + C)', ''], ['AB + AB + AC + BB + BC', dist], ['AB + AB + AC + B + BC', 'BB = B'], ['AB + AC + B + BC', r(5)], ['AB + AC + B', 'B + BC = B'], ['B + AC', 'AB + B = B']]} />${S('Rules used: distributive, 7, 5, 10, 10. It is not the only way: any correct road ends here.', 'القواعد بالترتيب: توزيع، 7، 5، 10، 10. ومش دي الطريقة الوحيدة، أي طريق صح بيوصل لنفس الناتج.')}`, true)}
          <${Talk} who="lens">${X('In the exam write the <b>rule beside each step</b>.', 'في الامتحان اكتب <b>القاعدة جنب كل خطوة</b>.')}</${Talk}>`, t('Simplification', 'التبسيط')),

        fig('lo-fivetwo', 'Five gates against two', 'خمس بوابات قصاد اتنين'),

        page(html`
          ${S('(a) needs <b>five gates</b>: one OR for B + C, three ANDs and one 3-input OR. (b) needs <b>two</b>: one AND, one OR. They are <b>equivalent</b>: for any levels on A, B and C both give the same output.', 'الدايرة (a) فيها <b>5 بوابات</b>: OR لـ B و C، و 3 AND، و OR بتلات دخول. والدايرة (b) فيها <b>بوابتين</b>: AND و OR. والاتنين <b>equivalent</b>: نفس الخرج لأي قيم.')}
          ${box([mq('q11', /simplest form of AB/)])}
          ${ex(t('Book, related problem', 'مسألة الكتاب الشبيهة'), html`<${Der} s=${[["AB' + A(B + C)' + B(B + C)'", ''], ["AB' + AB'C' + BB'C'", dm], ["AB' + AB'C' + 0", r(8)], ["AB'", r(10)]]} />`)}`),

        page(html`
          <${H2}>${t('Nine steps, and it came in a final', 'تسع خطوات، وجه في الفاينال')}</${H2}>
          ${src('First term 2022/23')}
          ${ex(t('Lecture example 2', 'مثال المحاضرة 2'), html`<${Der} s=${[["[AB'(C + BD) + A'B']C", ''], ["(AB'C + AB'BD + A'B')C", dist], ["(AB'C + A.0.D + A'B')C", r(8)], ["(AB'C + 0 + A'B')C", r(3)], ["(AB'C + A'B')C", r(1)], ["AB'CC + A'B'C", dist], ["AB'C + A'B'C", r(7)], ["B'C(A + A')", fact], ["B'C . 1", r(6)], ["B'C", r(4)]]} />`, true)}
          ${S(`Key moves: open the inner bracket, kill B'B, open the outer bracket, take B'C out. Six gates and two inverters become one AND and one inverter ‡.`, `أهم الخطوات: فك القوس اللي جوه، موّت ${L("B'B")}، فك اللي بره، وخد ${L("B'C")} عامل مشترك. من 6 بوابات و 2 inverter لـ AND واحدة و inverter ‡.`)}`),

        fig('lo-picklaw', 'Which rule makes the next line?', 'أنهي قاعدة بتطلع السطر اللي بعده؟'),

        page(html`
          ${ex(t('Book, related problem', 'مسألة الكتاب الشبيهة'), html`<${Der} s=${[["[AB(C + (BD)') + (AB)']CD", ''], ["ABC.CD + AB(BD)'CD + (AB)'CD", ''], ["ABCD + AB(B' + D')CD + (AB)'CD", ''], ["ABCD + 0 + (AB)'CD", ''], ["CD(AB + (AB)')", ''], ['CD', '']]} />${S(`The middle term is 0: it holds BB' and DD'. And X + X' = 1 works with X = AB.`, `الحد اللي في النص بصفر لأن فيه ${L("BB'")} و ${L("DD'")}. وقاعدة 6 اشتغلت على ${L('AB')} كأنها متغير واحد.`)}`, true)}
          <${Box} kind="brain">${S(`Which "one variable" of rule 6 is really two letters here?`, 'أنهي متغير في قاعدة 6 هو أصلًا حرفين هنا؟')}<${Reveal} id="b1">${S(`AB. The rules work with any combination: AB + (AB)' = 1.`, `الـ AB. القواعد بتمشي على أي تركيبة: ${L("AB + (AB)' = 1")}`)}</${Reveal}></${Box}>`),

        page(html`
          <${H2}>${t('Book Example 3-10: five terms', 'مثال الكتاب ⁦3-10⁩: خمس حدود')}</${H2}>
          ${S(`A'BC + AB'C' + A'B'C' + AB'C + ABC`, `<span class="ltr">A'BC + AB'C' + A'B'C' + AB'C + ABC</span>`)}
          ${ex('', html`<${Der} s=${[["BC(A' + A) + AB'(C' + C) + A'B'C'", ''], ["BC + AB' + A'B'C'", r(6)], ["BC + B'(A + A'C')", fact], ["BC + B'(A + C')", r(11)], ["BC + AB' + B'C'", dist]]} />`, true)}
          <${Box} kind="watch">${S(`<b>BC + AC + B'C'</b> is an equally short answer ‡. Two correct answers can look different: compare them with a truth table.`, `الـ ${L("<b>BC + AC + B'C'</b>")} إجابة صح وبنفس الطول ‡. قارنهم بالـ truth table.`)}</${Box}>
          <${Lok} draw=${L => html`<${L.TruthTable} small=${true} vars=${['A', 'B', 'C']} rows=${[0, 1, 4, 5]} cols=${[{ h: "BC+AB'+B'C'", f: "BC + AB' + B'C'" }, { h: "BC+AC+B'C'", f: "BC + AC + B'C'" }]} />`} />
          ${S('Rows with B = 1: both are simply C.', `الصفوف اللي فيها ${L('B = 1')} الاتنين بيساووا C.`)}`),

        page(html`
          <${H2}>${t('Book Example 3-11: bars first', 'مثال ⁦3-11⁩: الشرط الأول')}</${H2}>
          ${ex('', html`<${Der} s=${[["(AB + AC)' + A'B'C", ''], ["(AB)'(AC)' + A'B'C", dm], ["(A'+B')(A'+C') + A'B'C", dm], ["A'A'+A'C'+A'B'+B'C'+A'B'C", dist], ["A'+A'C'+A'B'+B'C'+A'B'C", r(7)], ["A' + B'C'", r(10)]]} />${S(`A' alone absorbs every term that contains A'.`, `الـ ${L("A'")} لوحدها بتبلع أي حد فيه ${L("A'")}.`)}`, true)}
          ${ex(t('Related problems of the book', 'مسائل الكتاب الشبيهة'), html`<${Der} s=${[["ABC' + A'B'C + A'BC + A'B'C'", ''], ["ABC' + A'C + A'B'", '']]} /><${Gap} h=${5} /><${Der} s=${[["(AB)' + (AC)' + A'B'C'", ''], ["A' + B' + C'", '']]} />`)}`),

        page(html`
          <${H1}>${t('Every rule has a twin', 'كل قاعدة ليها توأم')}</${H1}>
          ${S('The <b>dual</b> of a statement: change every AND to OR and every OR to AND, every 0 to 1 and every 1 to 0 ‡. If the theorem is true, its dual is true.', 'الـ <b>dual</b>: بدل كل AND بـ OR والعكس، وكل 0 بـ 1 والعكس ‡. ولو النظرية صح يبقى الـ dual صح.')}
          <${Dual} id="du" />
          ${S('The first slides of Lecture 5 list these theorems with the variable called B. T4 (involution) is its own dual.', 'أول سلايدات محاضرة 5 كاتبة النظريات دي والمتغير اسمه B. و T4 (involution) هي نفسها الـ dual بتاعها.')}`, t('Axioms, theorems, duals', 'الـ axioms والـ duals')),

        page(html`
          <${H2}>${t('The formal names', 'الأسماء الرسمية')}</${H2}>
          <${TB} cols="1.2fr 1.5fr" rows=${[[t('Name', 'الاسم'), t('Rule you know', 'القاعدة اللي تعرفها')], ['T1 Identity', "B.1 = B, B + 0 = B"], ['T2 Null element', 'B.0 = 0, B + 1 = 1'], ['T3 Idempotency', 'B.B = B, B + B = B'], ['T4 Involution', "(B')' = B"], ['T5 Complements', "B.B' = 0, B + B' = 1"], ['T6 Commutativity', 'B.C = C.B'], ['T7 Associativity', '(B.C).D = B.(C.D)'], ['T8 Distributivity', "B.C + B.D = B.(C + D)"], ['T9 Covering', 'B.(B + C) = B, B + BC = B'], ['T10 Combining', "BC + BC' = B"], ['T11 Consensus', "BC + B'D + CD = BC + B'D"], ['T12 De Morgan', "(B0.B1.B2)' = B0' + B1' + B2'"]]} />
          ${S(`<b>T8'</b>, the dual of T8, differs from traditional algebra: OR distributes over AND, (B + C)(B + D) = B + CD. That is rule 12.`, `الـ <b>${L("T8'")}</b> (الـ dual) مش زي الجبر العادي: الـ OR بيتوزع على الـ AND. ودي قاعدة 12.`)}`),

        page(html`
          <${H2}>${t('The five axioms, and two stars', 'الـ 5 axioms، ونجمتين')}</${H2}>
          <${TB} cols="34px 1fr 1fr" rows=${[['', t('Axiom', 'الـ axiom'), 'Dual'], ['A1', t('B = 0 if B ≠ 1', 'B = 0 if B ≠ 1'), 'B = 1 if B ≠ 0'], ['A2', "0' = 1", "1' = 0"], ['A3', '0 . 0 = 0', '1 + 1 = 1'], ['A4', '1 . 1 = 1', '0 + 0 = 0'], ['A5', '0 . 1 = 1 . 0 = 0', '1 + 0 = 0 + 1 = 1']]} />
          ${S('A1 is the <b>binary field</b>, A2 is NOT, A3 to A5 are AND/OR.', 'الأول اسمه <b>binary field</b>، والتاني NOT، والباقي AND/OR.')}
          ${ex(t('Star 1: combining (T10)', 'النجمة 1: combining (T10)'), S(`BC + BC' = B. Two terms that differ in <b>one</b> variable join, and that variable disappears. This is the whole idea of the K-map.`, `<span class="ltr">BC + BC' = B</span>حدين الفرق بينهم متغير <b>واحد</b> بيتجمعوا، والمتغير ده بيختفي. دي فكرة الـ K-map كلها.`), true)}
          ${ex(t('Star 2: consensus (T11)', 'النجمة 2: consensus (T11)'), S(`In BC + B'D + CD, the term CD is <b>redundant</b>. If C = D = 1, then B = 1 makes BC 1, or B = 0 makes B'D 1: the output is already 1.`, `في ${L("BC + B'D + CD")} الحد CD <b>زيادة</b>. لأن لو C و D بـ 1، يبقى يا B بـ 1 فالأول بـ 1، يا B بصفر فالتاني بـ 1.`), true)}`),

        page(html`
          <${H1}>${t('The exam plan', 'خطة الامتحان')}</${H1}>
          <${OL} items=${A ? ['اكسر كل شرطة طويلة بـ DeMorgan.', 'فك الأقواس.', `شيل الأصفار ${L("(XX' = 0)")} والمكرر ${L('(XX = X, X + X = X)')}.`, 'خلي الحد القصير يبلع الطويل (قاعدة 10).', `خد عامل مشترك ودور على ${L("X + X' = 1")} أو ${L('1 + X = 1')}.`, 'جرب قاعدة 11.'] : ['Break every long bar with DeMorgan.', 'Open the brackets.', "Remove the zeros (XX' = 0) and the repeats (XX = X, X + X = X).", 'Let short terms absorb longer ones (rule 10).', "Take out a common factor and look for X + X' = 1 or 1 + X = 1.", 'Try rule 11.']} />
          <${Box} kind="pencil" title=${t('Try it before you look', 'جرب قبل ما تبص')}>${src('First term 2023/24')}<${Big}>F = (X + Y)'(X' + Y)</${Big}><${Gap} h=${6} />
            <${Reveal} id="x1"><${Der} s=${[["(X + Y)'(X' + Y)", ''], ["X'Y'(X' + Y)", dm], ["X'X'Y' + X'Y'Y", dist], ["X'Y' + 0", r('7, 8')], ["X'Y'", r(1)]]} /></${Reveal}></${Box}>`, t('Exam questions, solved', 'أسئلة الامتحان محلولة')),

        page(html`
          <${Box} kind="pencil" title=${t('Two more from the exams', 'اتنين كمان من الامتحانات')}>
            ${src('First term 2023/24')}<${Big}>A + AB + AB'C</${Big}><${Gap} h=${6} /><${Reveal} id="x2"><${Der} s=${[["A + AB + AB'C", ''], ["A(1 + B + B'C)", fact], ['A . 1', r(2)], ['A', r(4)]]} /></${Reveal}><${Gap} h=${12} />
            ${src('Summer 2022/23')}<${Big}>F = AB + BC + B'C</${Big}><${Gap} h=${6} /><${Reveal} id="x3"><${Der} s=${[["AB + BC + B'C", ''], ["AB + C(B + B')", fact], ['AB + C . 1', r(6)], ['AB + C', r(4)]]} />${S('"To a minimum number of literals": three literals.', 'المطلوب أقل عدد literals، والناتج 3.')}</${Reveal}></${Box}>`),

        page(html`
          <${Box} kind="pencil" title=${t('And two more', 'واتنين كمان')}>
            ${src('Second term 2022/23')}<${Big}>F = A'B'C + A'BC + AB'</${Big}><${Gap} h=${6} /><${Reveal} id="x4"><${Der} s=${[["A'B'C + A'BC + AB'", ''], ["A'C(B' + B) + AB'", fact], ["A'C + AB'", r('6, 4')]]} /></${Reveal}><${Gap} h=${12} />
            ${src('First term 2022/23, English program')}<${Big}>F = X'Y'Z + YZ + XZ</${Big}><${Gap} h=${6} /><${Reveal} id="x5"><${Der} s=${[["X'Y'Z + YZ + XZ", ''], ["Z(X'Y' + Y + X)", fact], ["Z(X' + Y + X)", r(11)], ['Z(1 + Y)', r(6)], ['Z', r('2, 4')]]} /></${Reveal}></${Box}>
          ${S('<b>Check in one minute:</b> put 0s and 1s in the first and the last line. One row that differs means a mistake. AB + C at 1, 1, 0 gives 1, and AB + BC + B\'C gives 1 + 0 + 0 = 1.', `<b>راجع في دقيقة:</b> عوض بـ 0 و 1 في أول سطر وآخر سطر. لو صف واحد اختلف يبقى فيه غلطة. مثلًا ${L('AB + C')} عند ${L('1, 1, 0')} بـ 1، والأصلية ${L('1 + 0 + 0 = 1')}`)}`),

        fig('lo-exlaw', 'The same five: name the rules', 'نفس الخمسة: سمّي القواعد'),

        page(html`
          <${H2}>${t('Book problems 19 and 20', 'مسائل الكتاب 19 و 20')}</${H2}>
          <${Write} id="sim1" ask=${['Simplify and type the shortest form:', 'بسّط واكتب أقصر شكل:']} items=${[{ q: 'A(A + B)', a: 'A' }, { q: "A(A' + AB)", a: 'AB' }, { q: "BC + B'C", a: 'C' }, { q: "A(A + A'B)", a: 'A' }, { q: "AB'C + A'BC + A'B'C", a: "A'C + B'C" }, { q: "(A' + B)(A + C)", a: "A'C + AB", w: ['BC is dropped by consensus.', 'الـ BC اتشالت بالـ consensus.'] }, { q: "AB' + AB'C + AB'CD + AB'CDE", a: "AB'" }, { q: "BC + (BCD)' + B", a: '1' }, { q: "(B + B')(BC + BCD')", a: 'BC' }, { q: "BC + (B' + C')D + BC", a: 'BC + D' }]} />
          <${Hand}>${t('Number 8 surprises everybody.', 'رقم 8 بتفاجئ الكل.')}</${Hand}>`, t('Book exercises', 'تمارين الكتاب')),

        page(html`
          <${H2}>${t('Book problem 21, and the values', 'مسألة 21، وقيم مسألة 5')}</${H2}>
          <${Write} id="sim2" ask=${['Simplify and type the shortest form:', 'بسّط واكتب أقصر شكل:']} items=${[{ q: "CE + C(E + F) + E'(E + G)", a: "CE + CF + E'G" }, { q: "B'C'D + (B + C + D)' + B'C'D'E", a: "B'C'" }, { q: "(C + CD)(C + C'D)(C + E)", a: 'C' }, { q: "BCDE + BC(DE)' + (BC)'DE", a: 'BC + DE' }, { q: "BCD[BC + D'(CD + BD)]", a: 'BCD' }]} />
          <${TB} cols="1.35fr .8fr 1.35fr .8fr" rows=${[[t('Term', 'الـ term'), 'A B C', t('Term', 'الـ term'), 'A B C'], ['ABC = 1', '1 1 1', "A'+B'+C = 0", '1 1 0'], ['A+B+C = 0', '0 0 0', "A+B'+C' = 0", '0 1 1'], ["A'B'C = 1", '0 0 1', "A'+B'+C' = 0", '1 1 1']]} />`),

        page(html`
          <${H2}>${t('Name the rule (book problems 7, 8)', 'سمّي القاعدة (مسائل 7 و 8)')}</${H2}>
          <${Quick} id="nm" items=${[
            { q: ['Which rule?', 'أنهي قاعدة؟'], e: "((AB + CD)')' = AB + CD", o: ['rule 9', 'rule 5', 'rule 1', 'rule 7'], a: 0, w: ['Double complement, with a whole expression as the variable.', 'شرطتين فوق بعض، والمتغير هنا تركيبة كاملة.'] },
            { q: ['Which rule?', 'أنهي قاعدة؟'], e: "AA'B + ABC' + ABB' = ABC'", o: ['rule 6', 'rule 10', 'rule 8', 'rule 3'], a: 2, w: ["AA' = 0 and BB' = 0, so two terms vanish.", `الـ ${L("AA'")} والـ ${L("BB'")} بأصفار، فحدين اختفوا.`] },
            { q: ['Which rule?', 'أنهي قاعدة؟'], e: 'A(BC + BC) = A(BC)', o: ['rule 7', 'rule 5', 'rule 10', 'rule 4'], a: 1, w: ['X + X = X with X = BC.', 'حاجة زائد نفسها تبقى هي، والحاجة هنا BC.'] },
            { q: ['Which rule?', 'أنهي قاعدة؟'], e: "AB(C + C') = AB", o: ['rule 8', 'rule 2', 'rule 11', 'rule 6'], a: 3, w: ["C + C' = 1, then AB . 1 = AB.", `الـ ${L("C + C' = 1")} وبعدها الضرب في 1.`] },
            { q: ['Which rule?', 'أنهي قاعدة؟'], e: "AB' + AB'C = AB'", o: ['rule 10', 'rule 11', 'rule 5', 'rule 12'], a: 0, w: ["The short term AB' absorbs the longer one.", 'الحد القصير بلع الطويل.'] },
            { q: ['Which rule?', 'أنهي قاعدة؟'], e: "ABC + (AB)' + (ABC)'D = ABC + (AB)' + D", o: ['rule 10', 'rule 11', 'rule 9', 'rule 12'], a: 1, w: ["X + X'D = X + D with X = ABC.", `الـ X هنا هي ABC، فالـ ${L("(ABC)'")} اتشالت من جنب D.`] },
            { q: ['Only the order of the terms or letters changed. Which law?', 'ترتيب الحدود أو الحروف بس اتغير. أنهي قانون؟'], o: ['associative', 'distributive', 'commutative', 'DeMorgan'], a: 2, w: ['Problem 7, parts (a) and (b).', 'دي مسألة 7، الجزء (a) والجزء (b).'] },
            { q: ['AB is multiplied into every term of the bracket. Which law?', 'الـ AB اتضربت في كل حد جوه القوس. أنهي قانون؟'], e: "AB(CD + (CD)' + EF + (EF)')", o: ['distributive', 'associative', 'commutative', 'consensus'], a: 0, w: ['Problem 7, part (c).', 'دي مسألة 7، الجزء (c).'] }]} />`),

        page(html`
          <${H2}>${t('Words to expression', 'من الكلام للمعادلة')}</${H2}>
          <${TB} cols="1.5fr 1.3fr" rows=${[[t('The book says (1 to 3, 16)', 'الكتاب بيقول (1 لـ 3 و 16)'), t('Write', 'اكتب')], [t('0 only when A, B, C, D are all 0s', 'بـ 0 بس لما الأربعة أصفار'), 'A + B + C + D'], [t('1 when one or more of A to E are 0s', 'بـ 1 لو واحد أو أكتر من A لـ E بصفر'), "A'+B'+C'+D'+E' = (ABCDE)'"], [t('0 when one or more of A, B, C are 0s', 'بـ 0 لو واحد أو أكتر بصفر'), 'ABC'], [t('ENABLE is HIGH only if ASSERT and READY are both LOW', 'الـ ENABLE بـ HIGH بس لما ASSERT و READY الاتنين LOW'), "ASSERT' . READY'"], [t('HOLD is HIGH only if LOAD is LOW and READY is HIGH', 'الـ HOLD بـ HIGH بس لما LOAD تبقى LOW و READY تبقى HIGH'), "LOAD' . READY"]]} />
          ${ex(t('Problem 4: multiply first, then OR', 'مسألة 4: اضرب الأول وبعدين اجمع'), html`<p><bdi dir="ltr">0 + 0 + 0 + 1 = <b>1</b><br/>1 + 1 + 1 + 1 = <b>1</b><br/>1.1 + 0.0 + 1 = <b>1</b><br/>1.0.1.0 = <b>0</b><br/>1.0 + 1.0 + 0.1 + 0.1 = <b>0</b></bdi></p>`)}`),

        fig('lo-readc', 'Circuit, expression, table', 'دايرة، معادلة، جدول'),

        page(html`
          <${H2}>${t('Which circuits are twins? (problem 22)', 'أنهي دايرتين توأم؟ (مسألة 22)')}</${H2}>
          <${TB} cols="30px 1.4fr 1fr" rows=${[['', t('Expression', 'المعادلة'), t('Rows with 1', 'صفوف الـ 1')], ['a', "A(CD' + B') + A'B'C", '2, 3, 8, 9, 10, 11, 14'], ['b', "AB' + ACD' + AB'C", '8, 9, 10, 11, 14'], ['c', "B'CD' + AB'", '2, 8, 9, 10, 11'], ['d', "AB' + ACD'", '8, 9, 10, 11, 14']]} />
          ${S(`In (b) the term AB'C is absorbed by AB' (rule 10). So <b>(b) and (d) are equivalent</b>; (a) and (c) differ.`, `في (b) الحد ${L("AB'C")} اتبلع جوه ${L("AB'")} (قاعدة 10). يبقى <b>(b) و (d) متكافئتين</b>، و (a) و (c) لأ.`)}
          ${ex(t('Circuits of problem 13', 'دواير مسألة 13'), html`<p><bdi dir="ltr">(a) ABCD<br/>(b) AB + C<br/>(c) (A'B)' = A + B'<br/>(d) (A + B)C</bdi></p>`)}`),

        practice('own', /equivalent to a NOR gate/, /Simplify F = XY'/, /Simplify \(A \+ B\)\(A \+ B'\)/, /complement of F = A'B \+ C/, /make A' \+ B \+ C' equal/, /consensus theorem/),

        page(html`
          <${Dumb} qa=${A ? [['ليه 1 زائد 1 بـ 1؟', 'لأن الجمع هنا OR: "فيه واحد على الأقل؟" أيوه. ومفيش رقم 2 أصلًا.'], ['أبدأ بفك الأقواس ولا بالعامل المشترك؟', 'لو فيه شرطة طويلة ابدأ بيها. لو فيه أقواس فكها. لو كله حدود مفكوكة خد عامل مشترك.'], ['إجابتي شكلها مختلف عن زميلي. مين الغلط؟', 'ممكن محدش. قارنوا بالـ truth table: لو كل الصفوف زي بعض يبقى الاتنين صح.'], ['أعرف منين إني وصلت لأقصر شكل؟', 'بالجبر مفيش ضمان. الـ <b>K-map</b> في الفصل 5 هي اللي بتضمن.']] : [['Why is 1 + 1 = 1?', 'Because + is OR: "is there at least one?" Yes. There is no 2 here at all.'], ['Do I open brackets first, or factor first?', 'A long bar? Break it first. Brackets? Open them. Only loose terms? Factor.'], ['My answer looks different from my friend\'s. Who is wrong?', 'Maybe nobody. Compare the truth tables: if all rows agree, both are right.'], ['How do I know I reached the shortest form?', 'With algebra there is no guarantee. The <b>K-map</b> of Chapter 5 gives you one.']]} />`, t('Dumb questions and bullet points', 'أسئلة والخلاصة')),

        page(html`
          <${Bullets} items=${A ? ['الـ literal: متغير أو مقلوبه. والـ domain: كل الحروف.', 'الـ sum term بـ 0 بس لما كله أصفار. والـ product term بـ 1 بس لما كله وحايد.', 'الترتيب commutative، والتجميع associative، والقوس اللي بيتفك distributive.', `<bdi dir="ltr">A + 1 = 1</bdi> لكن <bdi dir="ltr">A . 1 = A</bdi>`, `المتغير في مقلوبه بصفر، وزائد مقلوبه بـ 1.`, `قاعدة 10: ${L('A + AB = A')}`, `قاعدة 11: ${L("A + A'B = A + B")}`, `قاعدة 12: ${L('(A + B)(A + C) = A + BC')}`, 'مع DeMorgan: اكسر الشرطة وغيّر العلامة، وابدأ من بره.', 'الـ NAND هي negative-OR، والـ NOR هي negative-AND.', 'الـ consensus: الحد التالت زيادة.', 'اكتب القاعدة جنب كل خطوة، وراجع بصف من الجدول.'] : ['Literal: a variable or its complement. Domain: all the letters.', 'A sum term is 0 only if all literals are 0. A product term is 1 only if all are 1.', 'Order: commutative. Grouping: associative. A bracket opens: distributive.', 'A + 1 = 1, but A . 1 = A.', "A . A' = 0 and A + A' = 1.", 'Rule 10: A + AB = A.', "Rule 11: A + A'B = A + B.", 'Rule 12: (A + B)(A + C) = A + BC.', 'DeMorgan: break the bar, change the sign, outer bar first.', 'NAND = negative-OR. NOR = negative-AND.', "Consensus: in BC + B'D + CD the term CD is redundant.", 'Write the rule beside each step and test one row.']} />`),

        page(html`
          <div className="hf-end">
            <${H1}>${t('You can shrink a circuit with a pencil', 'بقيت تصغّر دايرة بقلم رصاص')}</${H1}>
            <${P}>${t('Next: a map that finds the shortest answer for you.', 'اللي جاي: خريطة بتجيب لك أقصر إجابة.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [4], t: Date.now() } }}>${t('Take the Lecture 4 quiz', 'حل كويز المحاضرة 4')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 4, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 4, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
