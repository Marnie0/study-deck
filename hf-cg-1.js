// Head First chapter for Computer Graphics Lecture 1 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Every fact comes from the lecture's notes (‡ = not written like this on the slides); analogies and scenes marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.cg = H.chapters.cg || {};
  const { html } = H.K; const { useState, useEffect } = React; const calm = H.K.calm;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-cg1')) {
    const s = document.createElement('style'); s.id = 'hf-css-cg1';
    s.textContent = `
.hfb .hf-cg1-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-cg1-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); overflow-wrap:break-word; }
.hfb .hf-cg1-tb > span.h{ font:800 13px/1.25 var(--body); background:var(--hf-line); color:var(--paper); border-top:0; }
.hfb .hf-cg1-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-cg1-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-cg1-tn{ font:800 13.5px/1.1 var(--body); color:var(--ink); margin:0 0 3px; text-align:left; }
.hfb .hf-cg1-data{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-cg1-data > span{ padding:2px 6px; font:500 13px/1.4 var(--body); border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; }
.hfb .hf-cg1-data > span.h{ font-weight:800; background:var(--hf-grey); border-top:0; }
.hfb .hf-cg1-data > span.m{ background:color-mix(in srgb, var(--hf-k) 22%, var(--paper)); font-weight:700; }
.hfb .hf-cg1-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-cg1-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); }
.hfb .hf-cg1-two > div.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 30%, transparent); }
.hfb .hf-cg1-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--ink); }
.hfb .hf-cg1-two p{ margin:0; font-size:13.5px; line-height:1.34; color:var(--ink); } .hf-ar .hf-cg1-two p{ line-height:1.55; }
.hfb .hf-cg1-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; counter-reset:cgx; }
.hfb .hf-cg1-ol li{ position:relative; padding-left:27px; font-size:14px; line-height:1.36; color:var(--ink); counter-increment:cgx; }
.hfb .hf-cg1-ol li::before{ content:counter(cgx); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-cg1-ol[dir="rtl"] li{ padding-left:0; padding-right:27px; line-height:1.55; } .hf-ar .hf-cg1-ol[dir="rtl"] li::before{ left:auto; right:0; top:2px; }
.hfb .hf-cg1-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:6px; background:var(--paper); }
.hfb .hf-cg1-tabs{ display:flex; gap:4px; }
.hfb .hf-cg1-tabs button{ flex:1 1 0; min-width:0; font:800 13.5px/1 var(--body); min-height:32px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-cg1-tabs button.ok{ border-color:var(--ok); color:var(--ok); } .hfb .hf-cg1-tabs button.no{ border-color:var(--hf-red); color:var(--hf-red); }
.hfb .hf-cg1-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-cg1-scn{ margin:0; min-height:58px; font:600 14.5px/1.38 var(--body); color:var(--ink); padding:7px 10px; background:var(--hf-grey); border-left:4px solid var(--hf-k); }
.hf-ar .hf-cg1-scn{ border-left:0; border-right:4px solid var(--hf-k); font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-cg1-pick{ display:grid; gap:3px; }
.hfb .hf-cg1-pick button{ font:600 13.5px/1.2 var(--body); min-height:30px; padding:3px 10px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:left; }
.hfb .hf-cg1-pick button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); background:color-mix(in srgb, var(--ok) 12%, var(--paper)); }
.hfb .hf-cg1-pick button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-cg1-fb{ margin:0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:38px; } .hf-ar .hf-cg1-fb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-cg1-pre{ margin:0; font:600 13px/1.45 var(--mono); white-space:pre; color:var(--ink); background:var(--hf-grey); padding:7px 9px; border-radius:6px; overflow:hidden; text-align:left; direction:ltr; }
.hfb .hf-cg1-ord{ display:grid; gap:4px; }
.hfb .hf-cg1-ord button{ display:grid; grid-template-columns:24px 1fr; gap:8px; align-items:center; text-align:left; font:600 14px/1.2 var(--body); min-height:34px; padding:3px 8px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-cg1-ord i{ width:22px; height:22px; border-radius:50%; background:var(--hf-grey2); font:800 13px/22px var(--body); text-align:center; }
.hfb .hf-cg1-ord button.in i{ background:var(--hf-hand); color:var(--paper); } .hfb .hf-cg1-ord button.ok{ border-color:var(--ok); } .hfb .hf-cg1-ord button.no{ border-color:var(--hf-red); }
.hfb .hf-cg1-big{ margin:0; font:700 18px/1.35 var(--mono); text-align:center; color:var(--ink); direction:ltr; }
.hfb .hf-cg1-svg{ display:block; width:100%; height:auto; } .hfb .hf-cg1-svg text{ font:600 14px var(--body); fill:var(--ink); }
.hfb .hf-cg1-game input[type="range"]{ width:100%; min-height:28px; margin:0; accent-color:var(--hf-k); }
`;
    document.head.appendChild(s);
  }

  // a short game: read a scene, pick the right name; every answer explains itself
  function Game({ id, choices, scenes, ask }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id + ':k', 0), [pick, setPick] = H.K.useSlot(id, {});
    const s = scenes[k], p = pick[k], right = scenes.filter((x, j) => pick[j] === x.a).length;
    return html`<div className="hf-cg1-game hf-in">
      <div className="hf-cg1-tabs" dir="ltr" role="group" aria-label="Scenes">${scenes.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${pick[j] == null ? '' : pick[j] === x.a ? 'ok' : 'no'} onClick=${() => setK(j)} aria-label=${'Scene ' + (j + 1)}>${j + 1}</button>`)}</div>
      <p className="hf-cg1-scn">${H.K.T(ar ? s.ar : s.en)}</p>
      <div className="hf-cg1-pick" dir="ltr">${choices.map((f, j) => html`<button key=${j} className=${p == null ? '' : j === s.a ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p == null && setPick(Object.assign({}, pick, { [k]: j }))}>${f}</button>`)}</div>
      <p className="hf-cg1-fb">${H.K.T(p == null ? ask[ar ? 1 : 0] : ar ? (p === s.a ? 'صح! ' : 'مش ده. بص على الأخضر: ') + s.wa : (p === s.a ? 'Right: ' : 'Not that one. The green one: ') + s.w)}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setK((k + 1) % scenes.length)}>${ar ? 'اللي بعده' : 'Next one'}</button>
        <button className="hf-btn" onClick=${() => { const n = {}; scenes.forEach((x, j) => { n[j] = x.a; }); setPick(n); }}>${ar ? 'ورّيني الحل' : 'Show answers'}</button>
        ${Object.keys(pick).length > 0 && html`<span className="hf-score"><bdi dir="ltr">${right} / ${scenes.length}</bdi></span>`}</div></div>`;
  }

  // the page helpers: every text is a pair, English then Egyptian Arabic
  function tools(K, kit, N) {
    const { Box, Reveal, MCQ, T } = K, A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
    const lec = kit.course.lectures.find(l => l.n === N), arL = (window.AR && window.AR.cg && window.AR.cg.lectures && window.AR.cg.lectures[N]) || {}, arQ = arL.quiz || [];
    const strip = s => String(s).replace(/<[^>]+>/g, '');
    const ask = (id, re, src) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
    const small = (en, ar) => html`<${K.P} small=${true}>${X(en, ar)}</${K.P}>`;
    const box = (kind, en, ar, title) => html`<${Box} kind=${kind} title=${title}>${small(en, ar)}</${Box}>`;
    const OL = ({ items, ltr }) => html`<ol className="hf-cg1-ol hf-in" dir=${A && !ltr ? 'rtl' : 'ltr'}>${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
    return {
      A, t, X, small,
      pg: (sec, ...el) => ({ el: React.createElement(React.Fragment, null, ...el), sec }),
      h1: (en, ar) => html`<${K.H1}>${t(en, ar)}</${K.H1}>`, h2: (en, ar) => html`<${K.H2}>${t(en, ar)}</${K.H2}>`,
      p: (en, ar) => html`<${K.P}>${X(en, ar)}</${K.P}>`, def: (en, ar) => html`<${K.Def}>${X(en, ar)}</${K.Def}>`,
      hand: (en, ar, red) => html`<${K.Hand} red=${red}>${t(en, ar)}</${K.Hand}>`, grow: () => html`<${K.Grow} />`, gap: h => html`<${K.Gap} h=${h} />`,
      brain: (en, ar) => box('brain', en, ar), watch: (en, ar) => box('watch', en, ar), relax: (en, ar) => box('relax', en, ar), pencil: (title, en, ar) => box('pencil', en, ar, title),
      say: (who, en, ar, flip) => html`<${K.Talk} who=${who} flip=${!!flip}>${X(en, ar)}</${K.Talk}>`,
      ol: (en, ar) => html`<${OL} items=${A && ar ? ar : en} ltr=${!ar} />`, ul: (en, ar) => html`<${K.UL} items=${A ? ar : en} />`,
      tb: (cols, rows, o = {}) => html`<div className="hf-cg1-tb hf-in" dir=${o.ltr ? 'ltr' : null} style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${!o.nohead && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(Array.isArray(c) ? t(c[0], c[1]) : c)}</span>`))}</div>`,
      data: (name, cols, rows, mark) => html`<div dir="ltr" className="hf-in">${name && html`<p className="hf-cg1-tn">${name}</p>`}<div className="hf-cg1-data" style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${i === 0 ? 'h' : mark && mark(r, j, i) ? 'm' : ''}>${c}</span>`))}</div></div>`,
      two: (a, b) => html`<div className="hf-cg1-two hf-in"><div className="k"><b className="t">${T(a[0])}</b><p>${X(a[1], a[2])}</p></div><div><b className="t">${T(b[0])}</b><p>${X(b[1], b[2])}</p></div></div>`,
      fig: (name, en, ar) => html`<${K.Fig} name=${name} head=${t(en, ar)} />`, pre: lines => html`<pre className="hf-cg1-pre hf-in" dir="ltr">${lines.join('\n')}</pre>`,
      mq: (id, re) => html`<${Box} kind="exam">${ask(id, re, true)}</${Box}>`, pq: (id, re) => html`<${Box} kind="exam" title=${t('Practice question', 'سؤال تدريب')}>${ask(id, re, false)}</${Box}>`,
      // a written exam question: papers, the question, then a model answer to compare with (English, as in the exam)
      wq: (id, src, q, ans, hintAr) => html`<${Box} kind="exam"><div className="hf-mcq"><p className="src" dir="ltr">${src}</p><p className="q" dir="ltr">${T(q)}</p></div>
        <${Reveal} id=${id} label=${t('I wrote mine. Show a model answer', 'كتبت إجابتي. ورّيني إجابة نموذجية')}><${OL} items=${ans} ltr=${true} />${A && hintAr ? html`<${K.Gap} h=${5} />` : null}${A && hintAr ? html`<${K.P} small=${true}>${T(hintAr)}</${K.P}>` : null}</${Reveal}></${Box}>`,
      check: (id, q, en, ar) => html`<div><p className="hf-p small" dir="ltr"><b>${q}</b></p><${Reveal} id=${id}>${small(en, ar)}</${Reveal}></div>`,
      D: s => '<bdi dir="ltr">' + s + '</bdi>'
    };
  }

  // put the steps in order: tap them one after the other; the right order is the order of the list, the page shows them mixed
  function Order({ id, sets }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id + ':k', 0), [got, setGot] = H.K.useSlot(id, {}), S = sets[k], mine = got[k] || [], full = mine.length === S.items.length, n = S.items.length;
    const put = v => setGot(Object.assign({}, got, { [k]: v })), show = S.items.map((x, i) => (i * S.jump + S.from) % n), right = mine.filter((x, i) => x === i).length;
    return html`<div className="hf-cg1-game hf-in"><div className="hf-cg1-tabs" dir="ltr">${sets.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${x.name}</button>`)}</div>
      <div className="hf-cg1-ord" dir="ltr">${show.map(j => { const at = mine.indexOf(j); return html`<button key=${j} className=${(at >= 0 ? 'in' : '') + (full ? at === j ? ' ok' : ' no' : '')} onClick=${() => put(at >= 0 ? mine.filter(x => x !== j) : mine.concat(j))}><i>${at >= 0 ? at + 1 : ''}</i><span>${S.items[j]}</span></button>`; })}</div>
      <div className="hf-row"><button className="hf-btn" onClick=${() => put([])}>${ar ? 'من الأول' : 'Start again'}</button><button className="hf-btn" onClick=${() => put(S.items.map((x, i) => i))}>${ar ? 'ورّيني الترتيب' : 'Show the order'}</button>${full && html`<span className="hf-score"><bdi dir="ltr">${right} / ${n}</bdi></span>`}</div></div>`;
  }

  // the size of a frame buffer: one element for each pixel
  const SCREENS = [[512, 512], [640, 480], [1920, 1080]];
  function Elements() {
    const ar = useAr(), [k, setK] = H.K.useSlot('el', 0), [w, h] = SCREENS[k], f = v => v.toLocaleString('en-US'), s = 96 / 1920;
    return html`<div className="hf-cg1-game hf-in"><div className="hf-cg1-tabs" dir="ltr">${SCREENS.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${x[0]} x ${x[1]}</button>`)}</div>
      <svg className="hf-cg1-svg" viewBox="0 0 300 62" role="img" aria-label="The three screens at the same scale">${SCREENS.map(([a, b], j) => html`<rect key=${j} x=${[40, 100, 170][j]} y=${58 - b * s} width=${a * s} height=${b * s} fill=${j === k ? 'var(--hf-k)' : 'var(--hf-grey2)'} stroke="var(--hf-line)" strokeWidth="1.5" />`)}</svg>
      <p className="hf-cg1-big">${w} x ${h} = ${f(w * h)}</p><p className="hf-cg1-fb" style=${{ minHeight: '20px', textAlign: 'center' }}>${H.K.T(ar ? 'عنصر في الـ frame buffer، واحد لكل pixel' : 'elements in the frame buffer, one for each pixel')}</p></div>`;
  }

  // the same moving ball in both modes: it moves by itself, or by the reader's own input
  function Modes() {
    const ar = useAr(), [k, setK] = H.K.useSlot('md', 0), [v, setV] = useState(20), [t, setT] = useState(0), auto = k === 0;
    useEffect(() => { if (!auto || calm()) return; const id = setInterval(() => setT(x => x + 1), 60); return () => clearInterval(id); }, [auto]);
    const p = auto ? 50 + 50 * Math.sin(t / 16) : v, x = Math.round(24 + p * 2.52);
    return html`<div className="hf-cg1-game hf-in"><div className="hf-cg1-tabs" dir="ltr">${['Passive', 'Interactive'].map((s, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${s}</button>`)}</div>
      <svg className="hf-cg1-svg" viewBox="0 0 300 64" role="img" aria-label="A ball on a screen"><rect x="1" y="1" width="298" height="62" rx="5" fill="var(--hf-grey)" stroke="var(--hf-line)" strokeWidth="2" /><circle cx=${x} cy=${32} r="15" fill="var(--hf-k)" /></svg>
      <input type="range" dir="ltr" min="0" max="100" value=${v} disabled=${auto} aria-label="Move the ball" onInput=${e => setV(+e.target.value)} onChange=${() => {}} />
      <p className="hf-cg1-fb">${H.K.T(auto ? (ar ? 'زي الـ screen saver: الكورة ماشية لوحدها، وإنت بتتفرج بس. الـ slider مقفول.' : 'Like a screen saver: the ball moves alone. You only watch, the slider is off.') : (ar ? 'دلوقتي الـ slider شغال: إنت اللي بتحرّك الصورة بجهاز إدخال.' : 'Now the slider works: you change the image through an input device.'))}</p></div>`;
  }

  // level of detail: a ball with fewer triangles when it is far away (n slices, n/2 stacks: 2 n (n/2 - 1) triangles)
  const LODS = [['Near', 24, 1], ['Middle', 12, 2.5], ['Far', 6, 6]];
  function Lod() {
    const ar = useAr(), [k, setK] = H.K.useSlot('lod', 0), tri = n => 2 * n * (n / 2 - 1), [, n, d] = LODS[k], P = (r, i, j) => { const a = Math.PI * i / (n / 2), b = 2 * Math.PI * j / n; return (r * Math.sin(a) * Math.cos(b)).toFixed(1) + ' ' + (-r * Math.cos(a)).toFixed(1); };
    const ball = r => { let s = ''; for (let j = 0; j <= n / 2; j++) for (let i = 0; i < n / 2; i++) s += 'M' + P(r, i, j) + 'L' + P(r, i + 1, j); for (let i = 1; i < n / 2; i++) s += 'M' + P(r, i, 0) + 'L' + P(r, i, n / 2); return s; };
    return html`<div className="hf-cg1-game hf-in"><div className="hf-cg1-tabs" dir="ltr">${LODS.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${x[0]}</button>`)}</div>
      <svg className="hf-cg1-svg" viewBox="0 0 300 132" role="img" aria-label="The model and its size on the screen"><path d=${ball(50)} transform="translate(76 56)" stroke="var(--hf-k)" strokeWidth="1.3" fill="none" /><rect x="162" y="4" width="130" height="104" rx="4" fill="var(--hf-grey)" stroke="var(--hf-line)" strokeWidth="2" /><path d=${ball(46 / d)} transform="translate(227 56)" stroke="var(--hf-k)" strokeWidth=${k === 2 ? .8 : 1.1} fill="none" /><text x="76" y="127" textAnchor="middle">the model</text><text x="227" y="127" textAnchor="middle">on the screen</text></svg>
      <p className="hf-cg1-big">${tri(n)} triangles</p><p className="hf-cg1-fb" style=${{ minHeight: '38px' }}>${H.K.T(k === 0 ? (ar ? 'الكورة قريبة: محتاجة تفاصيل كتير.' : 'The ball is close: it needs the detail.') : ar ? 'على الشاشة لسه باينة كورة، وبدل ' + tri(24) + ' مثلث رسمنا ' + tri(n) + ' بس.' : 'On the screen it still looks like a ball, with ' + tri(n) + ' triangles instead of ' + tri(24) + '.')}</p></div>`;
  }

  H.chapters.cg[1] = {
    title: 'Introduction to Computer Graphics', kicker: 'Chapter 1', run: 'introduction',
    ar: { title: 'مقدمة في الـ Computer Graphics', kicker: 'الفصل 1', run: 'مقدمة' },
    pages(K, kit) {
      const { A, t, X, small, pg, h1, h2, p, def, hand, grow, gap, brain, watch, relax, pencil, say, ol, ul, tb, two, fig, pre, mq, pq, wq, check, D } = tools(K, kit, 1);
      const { Gap, H1, Sort, Match, Dumb, Bullets, Fireside, Chat, Go, P, Reveal } = K;
      return [
        pg(t('Before we start', 'قبل ما نبدأ'),
          h2('What this course is', 'المادة دي عبارة عن إيه؟'),
          small('Seven parts, in this order:', 'سبع أجزاء بالترتيب ده:'),
          ol(['Introduction (this chapter)', 'Display technologies', 'Output primitives (scan conversion)', '2D transformation', '2D viewing', '3D transformation', 'Colour models'], ['المقدمة، يعني الفصل ده', 'الشاشات وتقنيات العرض', 'رسم الخطوط، واسمه scan conversion', 'التحويلات الـ 2D', 'الـ 2D viewing', 'التحويلات الـ 3D', 'الـ colour models']),
          tb('1fr 1fr 1fr 1fr', [['Final', 'Midterm', 'Year', 'Lab'], ['60', '20', '10', '10']], { ltr: true }),
          small('<b>Text books:</b> Hearn and Baker; Shirley; the OpenGL Programming Guide.', '<b>الكتب</b>: كتاب Hearn and Baker، وكتاب Shirley، ودليل الـ OpenGL.'),
          grow(), hand('"Ours" = our example. ‡ = not written like this on the slides.', 'كلمة "من عندنا" يعني مثال بتاعنا، وعلامة ‡ يعني السلايد مقالتش كده بالنص.')),

        pg(t('What is computer graphics?', 'يعني إيه computer graphics؟'),
          html`<div className="hf-open hf-in"><div className="hf-chap"><span className="n">1</span><span className="t">${A ? html`الفصل الأول<br/>المقدمة` : html`Chapter one<br/>Introduction`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('From Numbers to Pictures', 'من أرقام لصورة')}</${H1}></div>`,
          say('mem', 'I have eight points with x, y and z. That is all I know.', 'عندي تمن نقط، كل نقطة x و y و z. ده كل اللي أعرفه.'),
          say('dev', 'Strange. On my screen I see a box, with light on it!', 'غريبة. أنا شايف على الشاشة صندوق وعليه ضوء كمان!', true),
          p('What happened between the two? A <b>pipeline</b>. It is the heart of this chapter, and the question that came in the final.', 'إيه اللي حصل بين الاتنين؟ <b>الـ pipeline</b>. وده قلب الفصل، والسؤال اللي جه في الفاينل.'),
          grow(), hand('Remember the direction: 3D in, 2D out.', 'افتكر الاتجاه: بيدخل 3D ويطلع 2D.')),

        pg(null,
          h1('The definition', 'التعريف'),
          def('<b>Computer graphics</b> describes <b>any use of computers to create and manipulate images</b>.', 'الـ <b>computer graphics</b>: <b>أي استخدام للكمبيوتر عشان نعمل صور أو نعدّل فيها</b>.<span class="ltr">any use of computers to create and manipulate images</span>'),
          small('<b>Scope</b> (the slide list): Industry, Art, Entertainment, Education, Medicine.', '<b>المجالات</b> في السلايد خمسة: الصناعة، والفن، والترفيه، والتعليم، والطب.'),
          small('<b>The book adds:</b> graphics can be <b>2D or 3D</b>, and images can be <b>completely synthetic</b> or made by <b>manipulating photographs</b>.', '<b>الكتاب بيزوّد</b>: الجرافيكس ممكن تبقى <b>2D أو 3D</b>، والصورة ممكن تبقى <b>متولدة بالكامل</b> أو <b>صورة فوتوغرافية اتعدلت</b>.'),
          brain('You put a filter on a photo of your friend. No 3D, no game. Is it computer graphics?', 'حطيت filter على صورة صاحبك. لا 3D ولا لعبة. دي computer graphics؟'),
          html`<${Reveal} id="r-def">${small('Yes: you <b>manipulate</b> an image with a computer.', 'أيوه، لأنك <b>عدّلت</b> في صورة بالكمبيوتر، والتعريف فيه كلمة manipulate.')}</${Reveal}>`),

        pg(null, mq('q-what', /^What is computer graphics/), grow(), hand('The key words are "creating images".', 'الكلمة المهمة هي عمل الصور.')),
        pg(null, mq('q-goal', /primary goal/)),

        pg(t('Applications', 'التطبيقات'),
          h1('Six applications', 'ست تطبيقات'),
          small('The slides number them. Learn the order too. First three:', 'السلايدات مرقماهم، فاحفظهم بالترتيب. أول تلاتة:'),
          tb('116px 1fr', [['1. Entertainment', ['<b>Animation (movies)</b> and <b>computer games</b>. Video games use sophisticated 3D models and rendering algorithms.', '<b>الأفلام الأنيميشن</b> و<b>ألعاب الكمبيوتر</b>. الألعاب فيها models 3D و rendering متقدم.']],
            ['2. Medical imaging', ['Meaningful images of <b>scanned patient data</b>: X-ray, CT, MRI. Finding patterns in them can help physicians to give <b>quicker and more accurate diagnoses</b>.', 'صور ليها معنى من <b>أشعة المريض</b>: <bdi dir="ltr">X-ray, CT, MRI</bdi>. والأنماط اللي فيها بتساعد الدكتور يشخّص <b>أسرع وأدق</b>.']],
            ['3. Computer Aided Design', ['<b>CAD</b>, or CADD (Computer Aided <b>Drafting</b> and Design): buildings, automobiles, aircraft, watercraft, spacecraft, computers, textile, home appliances and many others.', 'اسمه <b>CAD</b> أو CADD، وفيه كلمة Drafting زيادة. بيصمم مباني وعربيات وطيارات ومراكب ومركبات فضا وكمبيوترات ونسيج وأجهزة منزلية.']]], { nohead: true })),

        pg(null,
          h2('The other three', 'التلاتة التانيين'),
          tb('116px 1fr', [['4. Scientific visualisation', ['<b>Pictures of scientific data</b>. The slide shows a large molecule, a head with its vessels, and heat-map images.', '<b>رسم بيانات علمية</b>. السلايد فيها جزيء كبير، وراس بالأوعية الدموية، وصور heat map.']],
            ['5. Simulation', ['Like accurate video gaming. A <b>flight simulator</b> gives the experience of flying. Useful for training in situations that are <b>costly or dangerous</b>.', 'زي لعبة بس دقيقة جدًا. الـ <b>flight simulator</b> بيخليك تجرب الطيران. مفيد للتدريب على المواقف <b>الغالية أو الخطيرة</b>.']],
            ['6. Virtual reality', ['The user can <b>interact with the objects in a 3D scene</b>. A head-mounted display and data gloves give a three-dimensional view and let him "pick up" objects.', 'المستخدم <b>بيتعامل مع الأجسام جوه مشهد 3D</b>. بيلبس head-mounted display و data gloves، فيشوف 3D ويقدر "يمسك" الحاجات.']]], { nohead: true }),
          grow(), hand('Memory line (ours): Every Movie Can Show Some Vision.', 'جملة للحفظ من عندنا: ترفيه، طب، تصميم، علم، محاكاة، واقع افتراضي.')),

        pg(null,
          h2('Wire frames, CAM and the book\'s list', 'الـ wire-frame والـ CAM وإضافات الكتاب'),
          def('<b>Wire-frame outline:</b> the shape is suggested by <b>a grid of connected lines</b>. It shows the <b>overall shape</b> and the <b>internal features</b> of the object.', 'الـ <b>wire-frame</b>: الشكل بيبان من <b>شبكة خطوط متوصلة</b>، فبتشوف <b>الشكل العام</b> و<b>التفاصيل اللي جوه</b>.'),
          small('<b>CAD/CAM (book):</b> parts are <b>designed</b> on the computer, then the virtual design <b>guides the manufacturing</b>, for example on a computer-controlled milling device.', 'الـ <b>CAD/CAM</b> من الكتاب: بنصمم القطعة على الكمبيوتر، وبعدها <b>التصميم نفسه بيوجّه التصنيع</b>، زي ماكينة milling بيتحكم فيها الكمبيوتر.'),
          ul(['<b>Cartoons:</b> often rendered directly from 3D models', '<b>Visual effects:</b> digital compositing puts backgrounds behind separately filmed foregrounds', '<b>Animated films</b>', '<b>Information visualisation:</b> data with <b>no natural visual form</b>, such as the prices of ten stocks over time'],
            ['الـ <b>cartoons</b>: كتير منها بيطلع على طول من models 3D', 'الـ <b>visual effects</b>: بنركب خلفية ورا ممثلين اتصوروا لوحدهم', 'أفلام الـ <b>animation</b>', 'الـ <b>information visualisation</b>: بيانات <b>ملهاش شكل طبيعي</b>، زي أسعار عشر أسهم مع الوقت'])),

        pg(null, h2('Which application is it?', 'ده أنهي تطبيق؟'),
          html`<${Game} id="g-app" ask=${['Our scenes. Pick the application.', 'المواقف من عندنا. اختار التطبيق.']} choices=${['Medical imaging', 'Computer aided design', 'Scientific visualisation', 'Simulation', 'Virtual reality']} scenes=${[
            { en: 'A new pilot trains for an engine fire, without a real airplane.', ar: 'طيار جديد بيتدرب على حريق في الموتور من غير طيارة حقيقية.', a: 3, w: 'training for a costly or dangerous situation.', wa: 'تدريب على موقف غالي أو خطير.' },
            { en: 'An engineer looks at a car as a grid of connected lines.', ar: 'مهندس بيبص على عربية مرسومة كشبكة خطوط متوصلة.', a: 1, w: 'the wire-frame outline is the first view in CAD.', wa: 'الـ wire-frame هو أول عرض في الـ CAD.' },
            { en: 'CT data of a patient becomes a clear picture.', ar: 'بيانات CT لمريض اتحولت لصورة واضحة.', a: 0, w: 'an image from scanned patient data.', wa: 'صورة من بيانات أشعة المريض.' },
            { en: 'With gloves and a head-mounted display you pick up a cup that is not there.', ar: 'لابس جوانتي ونضارة، ومسكت كوباية مش موجودة أصلًا.', a: 4, w: 'you interact with objects in a 3D scene.', wa: 'بتتعامل مع أجسام جوه مشهد 3D.' },
            { en: 'A chemist looks at a drawing of a large molecule.', ar: 'كيميائي بيبص على رسمة جزيء كبير.', a: 2, w: 'a picture of scientific data.', wa: 'رسم لبيانات علمية.' }]} />`),

        pg(null, wq('w-app', 'Sheet 1', 'Mention some applications of computer graphics.', ['<b>Entertainment:</b> animation (movies) and computer games.', '<b>Medical imaging:</b> images from X-ray, CT and MRI data.', '<b>Computer Aided Design:</b> buildings, automobiles, aircraft and many other products.', '<b>Scientific visualisation:</b> pictures of scientific data.', '<b>Simulation:</b> such as a flight simulator.', '<b>Virtual reality:</b> interact with the objects of a 3D scene.'], 'اكتب الستة بالترتيب، ومع كل واحد مثال صغير.'),
          small('<b>Assignment 1</b> surveys: CAD, CAM (manufacture), CAE (engineering), art and animation, medical, simulators, virtual reality, <b>augmented reality</b> (virtual objects drawn over the real world ‡).', '<b>الـ Assignment الأول</b> بحث عن تمن تطبيقات: الـ CAD والـ CAM والـ CAE، والفن والأنيميشن، والطب، والمحاكاة، والـ virtual reality، والـ <b>augmented reality</b> (أجسام افتراضية فوق العالم الحقيقي ‡).')),

        pg(t('Computer graphics tasks', 'مهام الـ CG'),
          h1('Four tasks', 'أربع مهام'),
          tb('88px 1fr', [['Imaging', ['representing a <b>2D image</b>', 'تمثيل <b>صورة 2D</b>']], ['Modeling', ['representing a <b>3D object</b>', 'تمثيل <b>جسم 3D</b>']], ['Rendering', ['constructing <b>2D images from 3D models</b>', 'عمل <b>صور 2D من models 3D</b>']], ['Animation', ['<b>simulating changes of objects over time</b>', '<b>محاكاة تغير الأجسام مع الوقت</b>']]], { nohead: true }),
          small('<b>Modeling in the book:</b> the mathematical specification of shape and appearance properties in a way that can be stored on the computer. A coffee mug = 3D points + a rule to connect them + a reflection model.', 'الـ <b>modeling في الكتاب</b>: وصف رياضي للشكل والمظهر ينفع يتخزن على الكمبيوتر. مج القهوة عبارة عن نقط 3D، وقاعدة توصلهم، ووصف لانعكاس الضوء.'),
          small('<b>Animation in the book:</b> an <b>illusion of motion</b> made with sequences of images.', 'الـ <b>animation في الكتاب</b>: <b>إيحاء بالحركة</b> من صور ورا بعض.'),
          grow(), hand('2D, 3D, 3D to 2D, and time.', 'الأولى 2D، والتانية 3D، والتالتة من 3D لـ 2D، والرابعة الوقت.')),

        pg(null, fig('cg-1-tasks', 'Tap the four tasks', 'دوس على المهام الأربعة')),

        pg(null, pencil(t('Which task?', 'أنهي مهمة؟'), 'I = imaging, M = modeling, R = rendering, A = animation. Our examples.', 'اختار I للـ imaging و M للـ modeling و R للـ rendering و A للـ animation. الأمثلة من عندنا.'),
          html`<${Sort} id="s-task" bins=${[['I', 'Imaging'], ['M', 'Modeling'], ['R', 'Rendering'], ['A', 'Animation']]} items=${[[t('Store the points of a chair', 'تخزن نقط كرسي'), 1], [t('Store a flat 2D icon', 'تخزن أيقونة 2D'), 0], [t('Chair in, picture out', 'كرسي داخل وصورة طالعة'), 2], [t('The chair falls, second by second', 'الكرسي بيقع ثانية بثانية'), 3]]} />`,
          grow(), hand('Look for the word: 2D, 3D, picture out, or time.', 'دوّر على الكلمة: 2D ولا 3D ولا صورة طالعة ولا وقت.')),

        pg(null, 
          small('<b>Related areas (book)</b>, next to virtual reality and visualisation:', '<b>مجالات قريبة (الكتاب)</b>، مع الـ virtual reality والـ visualisation:'),
          tb('112px 1fr', [['User interaction', ['input devices, application, feedback', 'أجهزة إدخال وبرنامج ورد فعل']], ['Image processing', ['manipulating 2D images', 'التعديل في صور 2D']], ['3D scanning', ['range-finding makes measured 3D models', 'قياس جسم حقيقي لـ model 3D']], ['Computational photography', ['new ways of capturing objects and scenes', 'طرق جديدة لتصوير الأجسام والمشاهد']]], { nohead: true }),
          pq('p-task', /Which CG task means/)),

        pg(null, wq('w-task', 'Sheet 1', 'Define: Imaging, Modeling, Rendering, Animation. (Also asked as: What are the Computer Graphics tasks?)', ['<b>Imaging:</b> representing a 2D image.', '<b>Modeling:</b> representing a 3D object.', '<b>Rendering:</b> constructing 2D images from 3D models.', '<b>Animation:</b> simulating changes of objects over time.'], 'أربع سطور بالنص. السؤالين في الشيت ليهم نفس الإجابة.'),
          check('y-cg', 'Sheet 1: What is Computer Graphics?', '<b>Any use of computers to create and manipulate images.</b> Then add the scope: industry, art, entertainment, education, medicine.', '<b>أي استخدام للكمبيوتر لعمل الصور والتعديل فيها</b>. وبعدها زوّد المجالات الخمسة.')),

        pg(t('The rendering pipeline', 'الـ rendering pipeline'),
          h1('The pipeline', 'الـ pipeline'),
          def('<b>Rendering</b> is the conversion of a <b>scene into an image</b>. The <b>graphics pipeline</b> is <b>a sequence of stages that process 3D models to produce a 2D image</b>.', 'الـ <b>rendering</b>: تحويل <b>مشهد لصورة</b>. والـ <b>graphics pipeline</b>: <b>سلسلة مراحل بتاخد models 3D وتطلع صورة 2D</b>.<span class="ltr">a sequence of stages that process 3D models to produce a 2D image</span>'),
          ol(['<b>Application</b> stage', '<b>Geometry</b> stage', '<b>Rasterization</b> stage'], ['مرحلة الـ <b>application</b>', 'مرحلة الـ <b>geometry</b>', 'مرحلة الـ <b>rasterization</b>']),
          small('<b>Why a pipeline?</b> Graphics processes generally execute <b>sequentially</b>. Pipelining means <b>dividing the process into stages</b>. Especially in real-time rendering, <b>different hardware resources are assigned for each stage</b>.', '<b>ليه pipeline؟</b> عمليات الجرافيكس بتمشي <b>ورا بعض</b>. والـ pipelining معناه <b>نقسم الشغل مراحل</b>. وخصوصًا في الـ real time <b>كل مرحلة ليها hardware لوحدها</b>.'),
          grow(), hand('Our analogy: a car factory. Three workshops, three cars at once.', 'تشبيه من عندنا: مصنع عربيات، تلات ورش شغالين على تلات عربيات في نفس الوقت.')),

        pg(null,
          h2('Draw it: the slide', 'ارسمها زي السلايد'),
          pre(['User input', '   ↓', 'APPLICATION   CPU 1 ... CPU n', '   ↓  FIFO buffer', 'GEOMETRY      GE 1 ... GE n', '   ↓  FIFO buffer', 'RASTERIZER    RU 1 ... RU n', '   ↓  output buffer', 'Video controller']),
          small('Between two stages there is a <b>FIFO buffer</b>. After the last one there is an <b>output buffer</b>, and it leads to the <b>video controller</b>.', 'بين كل مرحلتين فيه <b>FIFO buffer</b>. وبعد آخر مرحلة فيه <b>output buffer</b> بيطلع على الـ <b>video controller</b>.'),
          grow(), watch('Sheet 1 says "<b>Show</b> the stages": draw the three boxes <b>and the buffers</b>.', 'شيت 1 كاتب "Show" يعني <b>ارسم</b> التلات مربعات <b>ومعاهم الـ buffers</b>.')),

        pg(null, fig('cg-1-pipeline', 'Follow one cube', 'امشي ورا مكعب واحد')),

        pg(null, mq('q-pipe', /^What is the graphics pipeline/), grow(), hand('Look at the direction first: 3D to 2D.', 'بص على الاتجاه الأول: من 3D لـ 2D.')),
        pg(null, mq('q-pipe2', /purpose of a graphics pipeline/)),

        pg(t('Application stage', 'مرحلة الـ application'),
          h1('Stage 1: application', 'المرحلة الأولى: الـ application'),
          say('cpu', 'This one is all mine. Software only!', 'المرحلة دي كلها بتاعتي. Software بس!'),
          p('It is <b>entirely done in software by the CPU</b>. It reads:', 'المرحلة دي <b>كلها software على الـ CPU</b>. وبتقرا حاجتين:'),
          ol(['the <b>world geometry database</b>', 'the <b>user\'s input</b> by mice, trackballs, trackers or sensing gloves'], ['الـ <b>world geometry database</b>، يعني بيانات أشكال العالم', '<b>دخل المستخدم</b> من ماوس أو trackball أو tracker أو sensing gloves']),
          def('In response to the user\'s input, the application stage <b>changes the view or the scene</b>.', 'لما المستخدم يعمل حاجة، المرحلة دي <b>بتغير زاوية النظر أو المشهد</b>.'),
          small('<b>The slide picture:</b> lists of numbers (vertices) become the wire-frame <b>teapot</b>, and a mouse gives the input.', '<b>صورة السلايد</b>: أرقام (vertices) بقت <b>براد شاي</b> wire-frame، والماوس هو الدخل.')),


        pg(t('Geometry stage', 'مرحلة الـ geometry'),
          h1('Stage 2: geometry', 'المرحلة التانية: الـ geometry'),
          ol(['Loaded 3D models', 'Model transformation', 'Transformation: viewing', 'Hidden surface elimination', 'Shading: reflection and lighting']),
          small('Then the result goes on to <b>imaging</b>.', 'وبعدها الناتج بيروح للـ <b>imaging</b>.'),
          small('<b>Preparing shape models:</b> designed by <b>polygons, parametric curves/surfaces, implicit surfaces</b>, and so on. Each model is <b>defined in its own coordinate system</b>.', '<b>تجهيز الأشكال</b>: بتتعمل بـ <b>polygons أو parametric curves/surfaces أو implicit surfaces</b>. وكل model <b>ليه نظام إحداثيات بتاعه</b>.'),
          small('<b>Model transformation:</b> objects are put into the scene by <b>translation, scaling and rotation</b>. The linear transformation used is called the <b>homogeneous transformation</b>, and it <b>updates the locations of all the vertices</b>.', 'الـ <b>model transformation</b>: بنحط الأجسام في المشهد بـ <b>نقل وتكبير ولف</b>. التحويل اسمه <b>homogeneous transformation</b>، و<b>بيحدّث أماكن كل الـ vertices</b>.')),

        pg(null,
          h2('From the camera to the screen', 'من الكاميرا للشاشة'),
          small('<b>Perspective projection (viewing):</b> we want the scene <b>as seen from the camera</b>. It converts <b>3D coordinates to 2D coordinates of the screen</b>.', 'الـ <b>perspective projection</b>: عايزين المشهد <b>زي ما الكاميرا شايفاه</b>. بيحوّل <b>الإحداثيات من 3D لـ 2D على الشاشة</b>.'),
          def('<b>Far objects appear smaller, closer objects appear bigger.</b>', '<b>البعيد بيبان أصغر، والقريب بيبان أكبر.</b>'),
          small('<b>Hidden surface removal:</b> objects <b>occluded by other objects must not be drawn</b>.', 'الـ <b>hidden surface removal</b>: أي جسم <b>مستخبي ورا جسم تاني مينفعش يترسم</b>.'),
          small('<b>Book:</b> the order problem is almost always solved with the <b>z-buffer</b>, a special memory that solves it in a brute-force manner: it keeps the depth of the nearest surface at each pixel ‡.', '<b>الكتاب</b>: الحل المشهور هو الـ <b>z-buffer</b>، ذاكرة خاصة بتحلها بالـ brute force: بتخزن عمق أقرب سطح عند كل pixel ‡.'),
          small('<b>Book:</b> the work uses a <b>4D space</b>: x, y, z and a <b>fourth homogeneous coordinate</b>, with <b>4 x 4 matrices</b> (Lecture 6).', '<b>الكتاب</b>: الحسابات بأربع إحداثيات: التلاتة العاديين و<b>واحدة homogeneous</b>، بمصفوفات <bdi dir="ltr">4 x 4</bdi> (محاضرة 6).'),
          grow(), hand('Not drawn, but still in the model!', 'مش بيترسم، بس لسه موجود في الـ model!')),

        pg(null, fig('cg-1-geometry', 'Two equal cubes, five steps', 'مكعبين متساويين وخمس خطوات')),

        pg(t('Shading', 'الـ shading'),
          h1('What colour is this pixel?', 'الـ pixel ده لونه إيه؟'),
          def('<b>Shading decides the colour of each pixel</b>, taking into account <b>the object\'s colour, the lighting condition and the camera position</b>.', 'الـ <b>shading بيحدد لون كل pixel</b>، حسب <b>لون الجسم والإضاءة ومكان الكاميرا</b>.'),
          small('<b>The slide drawing:</b> light leaves a <b>point light source</b>, hits the <b>object</b>, and is reflected towards the <b>camera</b>.', '<b>رسمة السلايد</b>: الضوء بيطلع من <b>point light source</b>، ويخبط في <b>الجسم</b>، وينعكس على <b>الكاميرا</b>.'),
          tb('84px 1fr 1fr', [['Shading', ['Uses', 'بيستخدم'], ['Result', 'الناتج']], ['Constant (ambient)', ['the object\'s own colour only', 'لون الجسم بس'], ['one colour for the whole object: it looks flat, no light and dark sides', 'لون واحد للجسم كله، والصورة مسطحة']], ['Flat', ['own colour <b>and the lighting condition</b>', 'لون الجسم <b>والإضاءة</b>'], ['<b>one colour for one face</b>: the faces of the cube and cone appear', '<b>لون واحد لكل وش</b>، فوشوش المكعب والمخروط بتبان']]])),

        pg(null, fig('cg-1-shading', 'Move the light in both modes', 'حرّك الضوء في الطريقتين')),

        pg(null,
          html`<${Fireside} sub=${t('Tonight: Constant and Flat', 'الليلة: الـ Constant والـ Flat')} />`,
          html`<${Chat} names=${['Constant', 'Flat']} lines=${A ? [[0, 'أنا سهل: لون الجسم وخلاص.'], [1, 'والمكعب عندك شكله إيه؟'], [0, 'بقعة لون واحدة.'], [1, 'عندي <b>كل وش بلونه</b>، لأني ببص على <b>الإضاءة</b>.'], [0, 'بس الوش كله عندك لون واحد!'], [1, 'صح، ومبحسبش الضوء اللي بيرتد كمان.']] : [[0, 'I am easy: the object\'s own colour, done.'], [1, 'And what does your cube look like?'], [0, 'One spot of colour.'], [1, 'In mine <b>every face has its colour</b>. I look at the <b>lighting</b>.'], [0, 'But a whole face is one colour!'], [1, 'True. And I do not count light that bounces.']]} />`,
          grow(), watch('The word "flat" is a trap: the picture that looks flat is the <b>constant</b> one.', 'كلمة flat بتلخبط: الصورة اللي شكلها مسطح هي الـ <b>constant</b>.')),

        pg(null, h2('One step further', 'خطوة كمان'),
          def('<b>Global illumination:</b> light that <b>bounces from other surfaces</b> is counted too, so reflections, soft shadows and light through glass appear ‡. The slide shows two pictures only: a room with a mirror ball and a glass ball, and a statue.', 'الـ <b>global illumination</b>: بنحسب كمان الضوء اللي <b>بيرتد من الأسطح التانية</b>، فتظهر انعكاسات وظلال ناعمة وضوء بيعدي من الإزاز ‡. السلايد فيها صورتين بس: أوضة فيها كورة مراية وكورة إزاز، وتمثال.'),
          pq('p-flat', /With flat shading/)),

        pg(t('Rasterization stage', 'مرحلة الـ rasterization'),
          h1('Stage 3: rasterization', 'المرحلة التالتة: الـ rasterization'),
          def('<b>Rasterization</b> converts the <b>vertex information</b> output by the geometry pipeline into <b>pixel information</b> needed by the video display.', 'الـ <b>rasterization</b>: بتحوّل <b>معلومات الـ vertices</b> اللي طالعة من الـ geometry لـ <b>معلومات pixels</b> محتاجاها الشاشة.'),
          ol(['Rasterization and sampling', 'Texture mapping', 'Image composition', 'Intensity and colour quantization', 'Framebuffer / display']),
          small('<b>Texture mapping:</b> a 2D picture is put on the surface of a 3D model. Slides: stars on a cone; a tank <b>without textures</b> (plain colours) and <b>with textures</b> (realistic).', 'الـ <b>texture mapping</b>: بنلبّس صورة 2D على سطح model 3D. في السلايدات: نجوم على مخروط، ودبابة <b>من غير textures</b> وبعدها <b>بـ textures</b> فبقت واقعية.'),
          small('<b>Quantization:</b> intensities and colours are rounded to the limited number of levels the frame buffer can store ‡.', 'الـ <b>quantization</b>: بنقرّب الشدة والألوان لعدد المستويات اللي الـ frame buffer يقدر يخزنه ‡.')),

        pg(null,
          h2('Jagged edges', 'الحواف المسننة'),
          def('<b>Aliasing:</b> distortion artifacts produced when representing a <b>high-resolution signal at a lower resolution</b>.', 'الـ <b>aliasing</b>: تشوه بيظهر لما نمثل <b>إشارة دقتها عالية بدقة أقل</b>.'),
          def('<b>Anti-aliasing:</b> a technique to <b>remove aliasing</b>.', 'الـ <b>anti-aliasing</b>: أسلوب <b>بيشيل الـ aliasing</b>.'),
          small('On polygons aliasing shows as <b>jagged edges</b>. The slide has the same chessboard floor twice: first with jagged edges, then with smooth ones.', 'على الـ polygons بيبان كـ <b>حواف مسننة</b>. السلايد فيها نفس أرضية الشطرنج مرتين: مسننة وبعدها ناعمة.'),
          grow(),
          say('dice', 'A slanted line on square pixels? I must make steps.', 'خط مايل على pixels مربعة؟ لازم أعمل سلالم.'),
          say('lens', 'I soften the border pixels, and your eye forgives you.', 'وأنا بنعّم الـ pixels اللي على الحافة، فالعين بتسامحك.', true)),

        pg(null, fig('cg-1-raster', 'Three vertices become pixels', 'تلات vertices بقوا pixels')),

        pg(null, pencil(t('Put them in order', 'رتّبهم'), 'Tap the steps from first to last. Two stages, two tabs.', 'دوس على الخطوات من الأولى للأخيرة. مرحلتين في تابين.'),
          html`<${Order} id="o-st" sets=${[{ name: 'Geometry', jump: 2, from: 3, items: ['Loaded 3D models', 'Model transformation', 'Transformation: viewing', 'Hidden surface elimination', 'Shading'] }, { name: 'Rasterization', jump: 3, from: 2, items: ['Rasterization and sampling', 'Texture mapping', 'Image composition', 'Intensity and colour quantization', 'Framebuffer / display'] }]} />`,
          grow(), hand('Hidden surfaces: geometry. Textures: rasterization.', 'المستخبي في الـ geometry، والـ textures في الـ rasterization.')),

        pg(null, mq('q-rast', /purpose of the rasterizer/)),

        pg(null, wq('w-pipe', 'Sheet 1', 'Show the graphics rendering pipeline stages and show what is meant by rasterization.', ['<b>Application stage:</b> software on the CPU; reads the world geometry database and the user input; changes the view or scene.', '<b>Geometry stage:</b> model transformation, viewing, hidden surface elimination, shading.', '<b>Rasterization stage:</b> rasterization and sampling, texture mapping, image composition, quantization, framebuffer / display.', '<b>Rasterization</b> converts the vertex information output by the geometry pipeline into pixel information needed by the video display.'], 'ارسم التلات مربعات والـ buffers، وتحت كل واحد خطواته، وبعدها التعريف بالنص.')),

        pg(t('Frame buffer and pixels', 'الـ frame buffer والـ pixels'),
          h1('Where the picture lives', 'الصورة ساكنة فين؟'),
          def('<b>Frame buffer:</b> an <b>array of computer memory used to store an image to be displayed</b>.', 'الـ <b>frame buffer</b>: <b>مصفوفة في ذاكرة الكمبيوتر بتخزن الصورة اللي هتتعرض</b>.<span class="ltr">an array of computer memory used to store an image to be displayed</span>'),
          html`<${Elements} />`,
          small('The slide example is 512 pixels wide by 512 tall. The other screens are ours.', 'مثال السلايد هو <bdi dir="ltr">512 x 512</bdi>، والشاشتين التانيين من عندنا.')),


        pg(null,
          h2('Pixel, rows and a second definition', 'الـ pixel والصفوف وتعريف تاني'),
          def('<b>Pixel:</b> the <b>smallest unit in a digital display</b>. Its subpixels emit red, green and blue (RGB) at different intensities.', 'الـ <b>pixel</b>: <b>أصغر وحدة في الشاشة الرقمية</b>. وجواه أجزاء بتطلع أحمر وأخضر وأزرق بشدة مختلفة.'),
          small('The slide writes "a subpixel"; there are <b>three</b>, one for each colour ‡.', 'السلايد كاتبة subpixel واحد، والصح <b>تلاتة</b>، واحد لكل لون ‡.'),
          small('<b>Pixel (3, 5)</b> in a 12-by-8 grid = column 3, row 5. Rows counted <b>from the top</b>: lower half. <b>From the bottom</b>: upper half. New row = 7 - old row.', 'النقطة <bdi dir="ltr">(3, 5)</bdi> في شبكة <bdi dir="ltr">12 x 8</bdi> يعني عمود 3 وصف 5. لو العد <b>من فوق</b> تبقى في النص اللي تحت، ولو <b>من تحت</b> تبقى فوق. والصف الجديد:<span class="ltr">new row = 7 - old row</span>'),
          grow(), watch('The definitions slide also calls the framebuffer "<b>a video output device that drives a video display from a memory</b> containing the color for every pixel". Every exam question wants <b>the memory that stores the image</b>.', 'سلايد التعريفات بتقول كمان إنه <b>جهاز خرج بيشغّل الشاشة من ذاكرة</b> فيها لون كل pixel. بس كل أسئلة الامتحانات عايزة <b>الذاكرة اللي بتخزن الصورة</b>.')),

        pg(null, fig('cg-1-buffer', 'Move the pixel, then turn the rows over', 'حرّك الـ pixel وبعدها اقلب ترقيم الصفوف')),

        pg(null, mq('q-fb', /purpose of a framebuffer/), grow(), small('"Pixel data" is the near trap: say <b>the image</b>. The frame buffer was also asked in three midterms (2022/23, 2023/24, Summer 2023/24).', 'اختيار الـ pixel data هو الفخ: قول <b>الصورة</b>. والـ frame buffer جه كمان في تلات ميدترمات: <bdi dir="ltr">2022/23</bdi> و <bdi dir="ltr">2023/24</bdi> و <bdi dir="ltr">Summer 2023/24</bdi>.')),

        pg(t('From model to image', 'من الـ model للصورة'),
          h1('Five spaces', 'خمس محطات'),
          pre(['Model → World → View → NDC → Display']),
          tb('116px 1fr', [['Model to World', ['every model has its own <b>modeling transformation</b> M1 ... Mn, which places it in the one 3D world scene', 'كل model ليه <b>modeling transformation</b> بتاعته (M1 لحد Mn) بتحطه في المشهد المشترك']], ['World to View', ['<b>one viewing transformation</b> V: the world as the camera sees it', '<b>viewing transformation واحدة</b> اسمها V: العالم زي ما الكاميرا شايفاه']], ['Projection', ['the 3D view scene becomes a 2D scene', 'المشهد الـ 3D بيبقى مشهد 2D']], ['Rasterization', ['the 2D scene becomes the 2D image', 'المشهد الـ 2D بيبقى صورة pixels']]], { nohead: true }),
          def('<b>NDC</b> = normalized device coordinates: a standard range that <b>does not depend on the screen</b>.', 'الـ <b>NDC</b> يعني normalized device coordinates: مدى ثابت <b>مش مرتبط بشاشة معينة</b>.'),
          grow(), small('The viewing lecture uses -1 to 1; one other slide and the book text say 0 to 1.', 'محاضرة الـ viewing بتستخدم من <bdi dir="ltr">-1</bdi> لـ <bdi dir="ltr">1</bdi>. وسلايد تانية والكتاب بيقولوا من <bdi dir="ltr">0</bdi> لـ <bdi dir="ltr">1</bdi>.'),
          hand('Many M, but only one V.', 'الـ M كتير، بس V واحدة.')),

        pg(null, fig('cg-1-spaces', 'Follow the top of the roof', 'امشي ورا راس السقف')),

        pg(t('Passive and interactive', 'الـ passive والـ interactive'),
          h1('Watch or touch?', 'بتتفرج ولا بتلمس؟'),
          small('In <b>both</b> modes application data is <b>mapped onto the display surface</b> of the graphic device.', 'في <b>الاتنين</b> بيانات البرنامج <b>بتتعرض على الشاشة</b>.'),
          two(['Passive', 'The user only watches. Example: a <b>screen saver</b>.', 'المستخدم بيتفرج بس. مثال: الـ <b>screen saver</b>.'], ['Interactive', 'The user <b>interacts with the image</b> by a graphic <b>input device</b> (e.g. a mouse).', 'المستخدم <b>بيتعامل مع الصورة</b> بـ <b>جهاز إدخال</b> زي الماوس.']),
          html`<${Modes} />`,
          grow(), small('The input device <b>eases the dialog</b> between the user and the application programs. Examples: a game, a CAD program.', 'جهاز الإدخال <b>بيسهّل الحوار</b> بين المستخدم والبرنامج. أمثلة: لعبة، أو برنامج CAD.')),

        pg(null, wq('w-pass', 'Sheet 1', 'Compare between passive graphics and interactive graphics.', ['<b>Both:</b> application data is mapped onto the display surface of the graphic device.', '<b>Passive:</b> the user only watches and cannot change the picture. Example: a screen saver.', '<b>Interactive:</b> the user can interact with the image by way of a graphic input device such as a mouse, which eases the dialog between the user and the application programs. Example: a computer game.'], 'اعملها جدول، وآخر صف فيه المثال.'),
          small('<b>"Real or CG?"</b> The slides end with four pictures (nails, pins, glasses, a wine glass) and print no answers. The point: a good rendering is hard to tell from a photo.', 'سلايدات <bdi dir="ltr">"Real or CG?"</bdi> فيها أربع صور (مسامير، ودبابيس، ونضارة، وكاس) ومن غير إجابات. المقصود إن الـ rendering الكويس صعب تفرقه عن الصورة الحقيقية.')),

        pg(t('Graphics definitions', 'تعريفات الجرافيكس'),
          h1('Each one is built from the last', 'كل واحد مبني على اللي قبله'),
          tb('84px 1fr', [['Point', ['a <b>location in space</b>, 2D or 3D. Sometimes denotes one pixel', '<b>مكان في الفراغ</b>، 2D أو 3D. وساعات بيعبر عن pixel']], ['Line', ['<b>straight path connecting two points</b>. Infinitesimal width, consistent density, begins and ends on points', '<b>مسار مستقيم بين نقطتين</b>. عرضه متناهي الصغر وكثافته ثابتة، وبيبدأ وينتهي بنقطة']], ['Vertex', ['<b>point in 3D</b>', '<b>نقطة في الـ 3D</b>']], ['Edge', ['<b>line in 3D connecting two vertices</b>', '<b>خط في الـ 3D بين اتنين vertices</b>']], ['Polygon / Face / Facet', ['arbitrary shape formed by <b>connected vertices</b>. <b>Fundamental unit</b> of 3D computer graphics', 'أي شكل من <b>vertices متوصلة</b>. وهو <b>الوحدة الأساسية</b> في الـ 3D']], ['Mesh', ['<b>set of connected polygons</b> forming a surface or object', '<b>مجموعة polygons متوصلة</b> بتعمل سطح أو جسم']], ['Rendering', ['process of <b>generating an image from the model</b>', '<b>توليد صورة من الـ model</b>']]], { nohead: true }),
          grow(), hand('Polygon, face and facet: three names, one thing.', 'تلات أسامي لنفس الحاجة: polygon و face و facet.')),

        pg(null, fig('cg-1-mesh', 'Count while it grows', 'عدّ وهو بيكبر')),

        pg(null, pencil(t('Who is who?', 'مين فيهم مين؟'), 'Match each word with its definition.', 'وصّل كل كلمة بتعريفها.'),
          html`<${Match} id="m-def" left=${['Vertex', 'Edge', 'Polygon', 'Mesh', 'Line'].map(D)} right=${A ? ['مجموعة polygons متوصلة', 'خط في الـ 3D بين اتنين vertices', 'مسار مستقيم بين نقطتين', 'نقطة في الـ 3D', 'شكل من vertices متوصلة'] : ['Set of connected polygons', 'Line in 3D between two vertices', 'Straight path between two points', 'Point in 3D', 'Shape of connected vertices']} answer=${[3, 1, 4, 0, 2]} />`),

        pg(null, mq('q-pt', /2D point and a 3D point/)),

        pg(t('Raster and vector', 'الـ raster والـ vector'),
          h1('Two ways to keep a picture', 'طريقتين تخزن بيهم صورة'),
          two(['Raster', '<b>Pixels:</b> a 2D array with a value for each pixel. A photo.', 'فيها <b>pixels</b>: مصفوفة 2D فيها قيمة لكل pixel. زي صورة فوتوغرافية.'], ['Vector', '<b>Lines and curves:</b> descriptions of shapes. A mechanical drawing.', 'فيها <b>خطوط ومنحنيات</b>: وصف للأشكال. زي رسم هندسي.']),
          small('<b>The book about vector images:</b>', '<b>الكتاب عن الـ vector</b>:'),
          ul(['They are <b>resolution independent</b>.', 'They <b>must be rasterized</b> before they can be displayed on a raster screen.', 'They fit <b>text, diagrams and mechanical drawings</b>, not photographs.'], ['<b>مش مرتبطة بدقة معينة</b>.', '<b>لازم تتعملها rasterization</b> قبل ما تظهر على شاشة raster.', 'مناسبة <b>للنصوص والرسومات الهندسية</b>، مش للصور الفوتوغرافية.']),
          grow(), brain('The logo of a shop goes on a pen and on a wall. Raster or vector?', 'لوجو محل هيتطبع على قلم وعلى حيطة. تختار raster ولا vector؟'),
          html`<${Reveal} id="r-logo">${small('Vector: one description, sharp at every size.', 'تختار vector: وصف واحد، وواضح في أي مقاس.')}</${Reveal}>`),

        pg(null, fig('cg-1-vector', 'Zoom into the edge', 'قرّب على الحافة')),
        pg(null, mq('q-rv', /raster graphics and vector graphics/)),

        pg(t('Graphics APIs', 'الـ graphics APIs'),
          h1('Two APIs, two approaches', 'اتنين APIs وطريقتين'),
          def('<b>API:</b> a standard collection of functions to perform a set of related operations. A <b>graphics API</b> draws images and 3D surfaces into windows on the screen (book).', 'الـ <b>API</b>: مجموعة functions جاهزة لعمليات مرتبطة ببعض. والـ <b>graphics API</b> بترسم صور وأسطح 3D في نافذة على الشاشة (من الكتاب).'),
          small('<b>Every graphics program needs two:</b> a <b>graphics API</b> for the visual output, and a <b>user-interface API</b> for the input.', '<b>أي برنامج جرافيكس محتاج اتنين</b>: <b>graphics API</b> للرسم، و <b>user-interface API</b> للدخل.'),
          tb('92px 1fr 1fr', [['', ['Integrated', 'متكاملة'], ['Software library', 'مكتبة منفصلة']], [['Example', 'مثال'], 'Java', 'OpenGL, Direct3D'], [['Graphics', 'الرسم'], ['a portable part of the language', 'جزء من اللغة وبيشتغل على أي نظام'], ['a library tied to a language such as C++', 'مكتبة مع لغة زي <bdi dir="ltr">C++</bdi>']], [['User interface', 'الواجهة'], ['also a portable part of the language', 'برضه جزء من اللغة'], ['<b>separate</b>, and may differ from system to system', '<b>منفصلة</b>، وممكن تختلف من نظام لنظام']]])),


        pg(null,
          h2('Level of detail (LOD)', 'الـ level of detail'),
          small('Speed depends strongly on the <b>number of triangles</b>. A model that is far away needs <b>fewer triangles</b> than a close one, so it is useful to keep a <b>varying level of detail</b>.', 'السرعة معتمدة على <b>عدد المثلثات</b>. والجسم البعيد محتاج <b>مثلثات أقل</b> من القريب، فبنحتفظ بـ <b>كذا مستوى تفاصيل</b>.'),
          html`<${Lod} />`,
          grow(), small('The ball and its three levels are ours. Each four-sided patch counts as two triangles.', 'الكورة والتلات مستويات من عندنا. وكل مربع فيها محسوب بمثلثين.')),

        pg(null,
          html`<${Dumb} qa=${A ? [['الـ rendering والـ rasterization نفس الحاجة؟', 'لأ. الـ <b>rendering</b> العملية كلها من 3D لـ 2D، والـ <b>rasterization</b> آخر مرحلة فيها: من vertices لـ pixels.'], ['مين بيحوّل النقط لإحداثيات الشاشة؟', 'الـ <b>projection</b> في مرحلة الـ geometry، مش الـ rasterizer.'], ['الـ frame buffer هو الـ z-buffer؟', 'لأ. الأول بيخزن <b>الصورة</b>، والتاني بيخزن <b>العمق</b> عشان المستخبي ‡.'], ['ينفع الـ hidden surface قبل الـ viewing؟', 'لأ. المستخبي بيتحدد حسب <b>مكان الكاميرا</b>.']] : [['Is rendering the same as rasterization?', 'No. <b>Rendering</b> is the whole way from 3D to 2D. <b>Rasterization</b> is its last stage: vertices to pixels.'], ['Who turns vertices into screen coordinates?', 'The <b>projection</b> in the geometry stage, not the rasterizer.'], ['Is the frame buffer the z-buffer?', 'No. The first stores the <b>image</b>, the second the <b>depth</b>, for hidden surfaces ‡.'], ['Can hidden surfaces go before viewing?', 'No. What is hidden depends on <b>where the camera is</b>.']]} />`),

        pg(t('Exam corner', 'ركن الامتحان'),
          h2('Quick checks', 'أسئلة سريعة'),
          K.html`${[['y1', 'Which stage is only software on the CPU?', '<b>Application.</b> The other two have their own units: GE and RU.', 'الـ <b>application</b>. والتانيين ليهم وحدات خاصة: GE و RU.'], ['y2', 'High-resolution signal, lower resolution: result?', '<b>Aliasing</b> (jagged edges). Anti-aliasing removes it.', 'الـ <b>aliasing</b>، يعني حواف مسننة. والـ anti-aliasing بيشيله.'], ['y3', 'Shading takes into account three things:', 'the object\'s colour, the lighting condition, the camera position.', 'لون الجسم، والإضاءة، ومكان الكاميرا.'], ['y4', 'Elements for a screen of 640 x 480?', '640 x 480 = <b>307,200</b>, one for each pixel.', 'الناتج <bdi dir="ltr">640 x 480 = 307,200</bdi>، عنصر لكل pixel.'], ['y5', 'What stands between two pipeline stages?', 'A <b>FIFO buffer</b>. After the last stage: the output buffer.', 'فيه <b>FIFO buffer</b>. وبعد آخر مرحلة الـ output buffer.']].map(([id, q, e, a]) => html`<div key=${id}>${check(id, q, e, a)}</div>`)}`),

        pg(t('Bullet points', 'الخلاصة'), html`<${Bullets} items=${A ? ['الـ <b>computer graphics</b>: أي استخدام للكمبيوتر لعمل الصور والتعديل فيها.', 'التطبيقات <b>ستة</b>، والمهام <b>أربعة</b>: imaging و modeling و rendering و animation.', 'الـ <b>pipeline</b>: سلسلة مراحل من models 3D لصورة 2D: application وبعدها geometry وبعدها rasterization (من vertices لـ pixels).', 'الـ <b>geometry</b>: تحميل، ومكان، وكاميرا، وشيل المستخبي، و shading.', 'الـ <b>constant</b> لون الجسم بس، والـ <b>flat</b> معاه الإضاءة ولون لكل وش.', 'الـ <b>frame buffer</b>: ذاكرة الصورة، عنصر لكل pixel.', 'المحطات خمسة: Model و World و View و NDC و Display.', 'الـ <b>raster</b> فيها pixels، والـ <b>vector</b> خطوط ومنحنيات.'] : ['<b>Computer graphics</b>: any use of computers to create and manipulate images.', '<b>Six</b> applications, <b>four</b> tasks: imaging, modeling, rendering, animation.', '<b>Pipeline</b>: a sequence of stages from 3D models to a 2D image: application, geometry, rasterization (vertices to pixels).', '<b>Geometry</b>: load, place, view, remove hidden, shade.', '<b>Constant</b>: own colour. <b>Flat</b>: with the lighting, one colour for one face.', '<b>Frame buffer</b>: the memory of the image, one element for each pixel.', 'Five spaces: Model, World, View, NDC, Display.', '<b>Raster</b>: pixels. <b>Vector</b>: lines and curves.']} />`),

        pg(null, html`<div className="hf-end">
            <${H1}>${t('Image displayed. Well done.', 'الصورة ظهرت. برافو عليك.')}</${H1}>
            <${P}>${t('Now put it in your own frame buffer.', 'دلوقتي خزّنها في الـ frame buffer بتاعك.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [1], t: Date.now() } }}>${t('Take the Lecture 1 quiz', 'حل كويز المحاضرة 1')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 1, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 1, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}></div>`)
      ].map((x, i, all) => i === all.length - 1 ? Object.assign(x, { center: true }) : x);
    }
  };
})();
