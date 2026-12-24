// Visuals for the English Language notes (names 'en-…'), built on figs.js (window.FIGKIT).
// Every label and caption comes from the course material and the site's notes. build.mjs copies this file to data/; app.js loads it on demand.
(function(){ if (!document.getElementById('fen-accent')) { const s = document.createElement('style'); s.id = 'fen-accent'; s.textContent = '[data-fig^="en-"]{ --fig-k: var(--k-fp); --fig-s: var(--s-fp); }'; document.head.appendChild(s); } })();
/* ── part L1 ── */
/* ── part L1 ── */
// English Language visuals, Lecture 1 (parts of speech and the present simple): colour the parts of speech, arrows from the describing word to the described one,
// one word in several jobs, the word-family ladder, the verb-form machine, and the uses of the present simple on a time line. Sentences are the lecture's; our own examples say so.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar, calm } = window.FIGKIT;
  const CSS = `
.env1-w{ max-width:460px; margin:0 auto; color:var(--ink); font-size:.88rem; line-height:1.35; }
.env1-w p{ margin:0; }
.env1-tabs{ display:grid; gap:6px; margin-bottom:9px; }
.env1-tabs button{ font:700 .84rem/1.2 var(--body); min-height:36px; padding:4px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; min-width:0; }
.env1-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.env1-say{ display:flex; flex-wrap:wrap; gap:4px; justify-content:center; margin:2px 0 8px; min-height:92px; align-content:center; }
.env1-say button{ font:700 1rem/1.15 var(--body); min-width:40px; min-height:42px; padding:3px 5px; border-radius:9px; border:2px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; text-align:center; }
.env1-say button small{ display:block; font:600 .73rem/1.15 var(--body); color:var(--ink); }
.env1-say button.env1-sel{ border-color:var(--ink); box-shadow:0 0 0 2px var(--ink); }
.env1-say button.env1-done{ border-color:var(--c); background:color-mix(in srgb, var(--c) 24%, var(--paper)); }
.env1-key{ display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:5px; }
.env1-key button{ font:700 .78rem/1.15 var(--body); min-height:31px; padding:3px 2px; border-radius:7px; border:1.5px solid var(--c); border-bottom-width:4px; background:var(--paper); color:var(--ink); cursor:pointer; min-width:0; }
.env1-svg{ display:block; width:100%; height:auto; max-width:460px !important; margin:0 auto; }
.env1-svg text{ fill:var(--ink); font-family:var(--body); }
.env1-svg text.env1-k{ fill:var(--fig-k); font-weight:700; } .env1-svg text.env1-mu{ fill:var(--graphite); }
.env1-bx{ fill:var(--paper); stroke:var(--line); stroke-width:1.6; }
.env1-bx.env1-from{ fill:color-mix(in srgb, var(--fig-k) 24%, var(--paper)); stroke:var(--fig-k); stroke-width:2.4; } .env1-bx.env1-to{ stroke:var(--ink); stroke-width:2.4; }
.env1-ar{ fill:none; stroke:var(--fig-k); stroke-width:3; stroke-linecap:round; stroke-linejoin:round; }
.env1-card{ display:block; width:100%; box-sizing:border-box; text-align:left; font:500 .95rem/1.35 var(--body); color:var(--ink); border:1.5px solid var(--line); border-radius:9px; background:var(--paper); padding:8px 11px; margin-top:7px; cursor:pointer; min-height:58px; }
.env1-card b{ color:var(--fig-k); } .env1-card span{ display:block; font-weight:700; font-size:.82rem; color:var(--graphite); margin-top:2px; }
.env1-card.env1-open{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 10%, var(--paper)); } .env1-card.env1-open span{ color:var(--ink); }
.env1-lad{ display:grid; gap:0; }
.env1-lad > div{ display:grid; grid-template-columns:82px minmax(0,1fr); align-items:center; gap:8px; border:1.5px solid var(--line); border-radius:9px; background:var(--paper); padding:6px 9px; min-height:44px; }
.env1-lad > div.env1-on{ border-color:var(--fig-k); box-shadow:0 0 0 1px var(--fig-k); } .env1-lad > div.env1-off{ opacity:.4; }
.env1-lad > div > span{ font-weight:700; font-size:.8rem; color:var(--graphite); } .env1-lad > div > p{ font-weight:700; font-size:1.05rem; }
.env1-lad > div > p small{ display:block; font-weight:500; font-size:.8rem; }
.env1-lad > div > p b, .env1-out b{ color:var(--fig-k); }
.env1-lad > i{ font-style:normal; text-align:center; font-size:.82rem; font-weight:700; line-height:1; padding:4px 0; color:var(--fig-k); }
.env1-lbl{ font-weight:700; font-size:.78rem; color:var(--graphite); margin:0 0 3px !important; }
.env1-g{ margin-bottom:7px !important; } .env1-g button{ min-height:32px; }
.env1-out{ border:2px solid var(--fig-k); border-radius:10px; background:var(--paper); text-align:center; font-weight:700; font-size:1.12rem; line-height:1.3; padding:9px 6px; min-height:28px; }
.env1-use{ border:1.5px solid var(--fig-k); border-radius:9px; background:var(--paper); padding:8px 10px; text-align:center; min-height:62px; }
.env1-use b{ display:block; color:var(--fig-k); }
`;
  if (!document.getElementById('env1-css')) { const s = document.createElement('style'); s.id = 'env1-css'; s.textContent = CSS; document.head.appendChild(s); }
  const T = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;
  const L = s => '<bdi dir="ltr">' + s + '</bdi>';
  const Tabs = ({ n, items, v, set, cls }) => html`<div className=${'env1-tabs' + (cls || '')} style=${{ gridTemplateColumns: `repeat(${n}, minmax(0,1fr))` }}>${items.map((x, j) => html`<button key=${j} aria-pressed=${String(v === j)} onClick=${() => set(j)}>${x}</button>`)}</div>`;

  /* ── section 6: colour the parts of speech. Tap a word, then its part ── */
  const PART = [['verb', '#dc2626'], ['noun', '#2563eb'], ['adjective', '#d97706'], ['determiner', '#0891b2'], ['adverb', '#7c3aed'], ['pronoun', '#16a34a'], ['preposition', '#db2777'], ['conjunction', '#65a30d'], ['interjection', '#64748b']];
  const [V, N, ADJ, DET, ADV, PRO, PRE, CON, INT] = [0, 1, 2, 3, 4, 5, 6, 7, 8];
  const SAY = [
    [['Well!', INT, 'a short exclamation before the sentence', 'صرخة قصيرة قبل الجملة'], ['She', PRO, 'replaces the name of a girl or a woman', 'بدل اسم بنت أو ست'], ['likes', V, 'expresses a state', 'بيعبر عن حالة'], ['big', ADJ, 'describes the noun snakes', 'بتوصف الاسم snakes'], ['snakes,', N, 'names a thing (an animal)', 'اسم حاجة (حيوان)'], ['but', CON, 'joins the two clauses', 'بتوصل الجملتين'], ['I', PRO, 'replaces the name of the speaker', 'بدل اسم اللي بيتكلم'], ['hate', V, 'expresses a state', 'بيعبر عن حالة'], ['them.', PRO, 'replaces "big snakes"', 'بدل التعابين الكبيرة']],
    [['When', CON, 'joins a clause with its own verb', 'بتوصل جملة فيها فعل'], ['he', PRO, 'replaces a man\'s name', 'بدل اسم راجل'], ['is', V, 'be expresses a state', 'فعل be بيعبر عن حالة'], ['very', ADV, 'describes the adjective hungry', 'بتوصف الصفة hungry'], ['hungry,', ADJ, 'describes he, after the verb be', 'صفة جت بعد is'], ['he', PRO, 'replaces a man\'s name', 'بدل اسم راجل'], ['eats', V, 'expresses an action', 'بيعبر عن حدث'], ['quickly.', ADV, 'describes the verb eats', 'بتوصف الفعل eats']],
    [['We', PRO, 'replaces our names', 'بدل أسامينا'], ['went', V, 'expresses an action', 'بيعبر عن حدث'], ['to', PRE, 'links went to the noun school (direction)', 'بتربط الفعل بالاسم school (اتجاه)'], ['school', N, 'names a place, a thing', 'اسم مكان'], ['on', PRE, 'links to the noun Monday (time)', 'بتربط بالاسم Monday (وقت)'], ['Monday.', N, 'the name of a day', 'اسم يوم']],
    [['He', PRO, 'replaces a man\'s name', 'بدل اسم راجل'], ['is', V, 'be expresses a state', 'فعل be بيعبر عن حالة'], ['a', DET, 'tells how many: one player only', 'بتقول كام: لاعب واحد بس'], ['good', ADJ, 'describes the noun player', 'بتوصف الاسم player'], ['player.', N, 'names a person', 'اسم شخص']]];
  function Colour({ ar }) {
    const [s, setS] = useState(0), [done, setDone] = useState({}), [sel, setSel] = useState(0), [msg, setMsg] = useState(null);
    const W = SAY[s], go = j => { setS(j); setDone({}); setSel(0); setMsg(null); }, all = Object.keys(done).length === W.length;
    const clean = w => w.replace(/[!,.]/g, '');
    const pick = p => { const w = W[sel]; if (done[sel]) return;
      if (w[1] !== p) { setMsg([0, `Not ${/^[aeiou]/.test(PART[p][0]) ? 'an' : 'a'} ${PART[p][0]}. Ask what <b>${clean(w[0])}</b> does here, then try again.`, `مش ${L(PART[p][0])}. اسأل نفسك الكلمة دي بتعمل إيه هنا، وجرّب تاني.`]); return; }
      const d = { ...done, [sel]: 1 }; setDone(d); setMsg([1, `<b>${clean(w[0])}</b> = ${PART[p][0]}: ${w[2]}.`, `صح، ${L(PART[p][0])}: ${w[3]}.`]);
      for (let k = 1; k < W.length; k++) { const n = (sel + k) % W.length; if (!d[n]) { setSel(n); break; } } };
    const show = () => { const d = {}; W.forEach((_, j) => { d[j] = 1; }); setDone(d); setMsg(null); };
    const kinds = new Set(W.map(w => w[1])).size;
    return html`<figure className="fig"><div className="fig-stage"><div className="env1-w" dir="ltr">
      <${Tabs} n=${4} items=${['Slide', 'Hungry', 'School', 'Player']} v=${s} set=${go} />
      <div className="env1-say">${W.map((w, j) => html`<button key=${s + '-' + j} aria-pressed=${String(sel === j)} style=${{ '--c': PART[w[1]][1] }} className=${(done[j] ? 'env1-done' : '') + (sel === j && !all ? ' env1-sel' : '')} onClick=${() => { setSel(j); setMsg(done[j] ? [1, `<b>${clean(w[0])}</b> = ${PART[w[1]][0]}: ${w[2]}.`, `الكلمة دي ${L(PART[w[1]][0])}: ${w[3]}.`] : null); }}>${w[0]}${done[j] && html`<small>${PART[w[1]][0]}</small>`}</button>`)}</div>
      ${!all && html`<div className="env1-key">${PART.map((p, j) => html`<button key=${j} style=${{ '--c': p[1] }} onClick=${() => pick(j)}>${p[0]}</button>`)}</div>`}</div></div>
      <${Cap} en=${msg ? msg[1] : all ? `Finished: ${W.length} words, <b>${kinds} parts of speech</b>. Tap a word to read why.` : `What is the job of <b>${clean(W[sel][0])}</b>? Tap its part of speech.`} ar=${msg ? msg[2] : all ? `خلصت: ${L(W.length + ' words')} فيهم <b>${L(kinds + ' parts')}</b>. دوس على كلمة تعرف السبب.` : `وظيفة الكلمة اللي عليها إطار إيه؟ دوس على اسم القسم بتاعها.`} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${show} disabled=${all}>Show all</button><button className="fig-btn" onClick=${() => go(s)}>↻ Reset</button></div></figure>`;
  }

  /* ── section 4: which word describes which ── */
  const DESC = [
    [['a', 'good', 'player'], 1, 2, 'An <b>adjective</b> describes a <b>noun</b>. Here it stands before the noun.', 'الـ <b>adjective</b> بتوصف <b>اسم</b>. هنا جت قبل الاسم.', 'adjective', 'noun'],
    [['The', 'food', 'is', 'delicious'], 3, 1, 'The adjective can also come <b>after be</b>. It still describes the noun <i>food</i>.', 'الصفة ممكن تيجي <b>بعد is</b> كمان، وبرضه بتوصف الاسم.', 'adjective', 'noun'],
    [['he', 'eats', 'quickly'], 2, 1, 'An <b>adverb</b> describes the <b>verb</b>: how does he eat?', 'الـ <b>adverb</b> بيوصف <b>الفعل</b>: بياكل إزاي؟ بسرعة.', 'adverb', 'verb'],
    [['he', 'is', 'very', 'hungry'], 2, 3, 'An adverb can describe an <b>adjective</b>. This is the answer of Exam 2024/25.', 'الـ adverb ممكن يوصف <b>صفة</b>. ودي إجابة سؤال Exam 2024/25.', 'adverb', 'adjective'],
    [['He', 'eats', 'very', 'quickly'], 2, 3, 'An adverb can describe <b>another adverb</b>: how quickly? Very.', 'الـ adverb ممكن يوصف <b>adverb تاني</b>: بسرعة قد إيه؟ جدًا.', 'adverb', 'adverb'],
    [['a', 'quick', 'reader'], 1, 2, 'Compare: <b>quick</b> describes the noun <i>reader</i>, so it is an adjective without -ly.', 'قارن: هنا الكلمة بتوصف الاسم <i>reader</i>، يبقى صفة من غير ' + L('-ly') + '.', 'adjective', 'noun'],
    [['She', 'reads', 'quickly'], 2, 1, '<b>quickly</b> describes the verb <i>reads</i>, so it is an adverb.', 'هنا الكلمة بتوصف الفعل <i>reads</i>، يبقى adverb.', 'adverb', 'verb']];
  function Arrows({ ar }) {
    const steps = DESC.map(d => ({ en: d[3], ar: d[4] })), [i, ctl] = useSteps(DESC.length, 3800), [W, f, t, , , a, b] = DESC[i];
    const w = W.map(x => x.length * 9.4 + 18), tot = w.reduce((p, x) => p + x, 0) + 8 * (W.length - 1); let x = (320 - tot) / 2;
    const pos = w.map(q => { const r = x; x += q + 8; return r; }), mid = j => pos[j] + w[j] / 2, top = 28;
    return html`<figure className="fig"><div className="fig-stage"><svg className="env1-svg" viewBox="0 0 320 142" role="img" aria-label=${W.join(' ') + ': ' + W[f] + ' describes ' + W[t]}>
      <path d=${`M${mid(f)} 64V${top}H${mid(t)}V58`} className="env1-ar" /><path d=${`M${mid(t) - 6} 53L${mid(t)} 61L${mid(t) + 6} 53`} className="env1-ar" />
      <text x=${(mid(f) + mid(t)) / 2} y="18" textAnchor="middle" fontSize="15" className="env1-k">describes</text>
      ${W.map((s, j) => html`<g key=${i + '-' + j}><rect x=${pos[j]} y="66" width=${w[j]} height="36" rx="8" className=${'env1-bx' + (j === f ? ' env1-from' : j === t ? ' env1-to' : '')} /><text x=${mid(j)} y="90" textAnchor="middle" fontSize="17" fontWeight=${j === f || j === t ? 700 : 500}>${s}</text></g>`)}
      <text x="160" y="129" textAnchor="middle" fontSize="16" className="env1-k">${a + ' → ' + b}</text></svg></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 7: one word, several jobs. Guess, then tap ── */
  const JOB = [
    ['work', [['My <b>work</b> is easy.', 'noun', 'It comes after <i>my</i>: it is a thing.', 'جت بعد my، يبقى حاجة، يعني اسم.'], ['I <b>work</b> in London.', 'verb', 'It comes after the subject <i>I</i>: it is what I do.', 'جت بعد الفاعل، يبقى فعل.']]],
    ['but', [['John came <b>but</b> Mary didn\'t come.', 'conjunction', 'It joins two clauses. Each one has its own verb.', 'بتوصل جملتين، وكل واحدة فيها فعل.'], ['Everyone came <b>but</b> Mary.', 'preposition', 'It means <i>except</i>, and only a noun follows.', 'معناها "ما عدا"، وبعدها اسم بس.']]],
    ['well', [['Are you <b>well</b>?', 'adjective', 'It is about health and describes <i>you</i>.', 'بتتكلم عن الصحة، يبقى صفة.'], ['She speaks <b>well</b>.', 'adverb', 'How does she speak? It describes the verb.', 'بتتكلم إزاي؟ كويس. يبقى بتوصف الفعل.'], ['<b>Well</b>! That\'s expensive!', 'interjection', 'A short exclamation, with its own exclamation mark.', 'صرخة قصيرة وبعدها علامة تعجب.']]],
    ['afternoon', [['We ate in the <b>afternoon</b>.', 'noun', 'It comes after <i>the</i>, and nothing follows it.', 'جت بعد the ومفيش بعدها حاجة، يبقى اسم.'], ['We had <b>afternoon</b> tea.', 'noun acting as adjective', 'It stands before another noun and describes it.', 'جت قبل اسم تاني ووصفته.']]]];
  function Jobs({ ar }) {
    const [w, setW] = useState(0), [open, setOpen] = useState({}), [last, setLast] = useState(null);
    const C = JOB[w][1], go = j => { setW(j); setOpen({}); setLast(null); };
    return html`<figure className="fig"><div className="fig-stage"><div className="env1-w" dir="ltr">
      <${Tabs} n=${4} items=${JOB.map(x => x[0])} v=${w} set=${go} />
      ${C.map((c, j) => html`<button key=${w + '-' + j} className=${'env1-card' + (open[j] ? ' env1-open' : '')} onClick=${() => { setOpen({ ...open, [j]: 1 }); setLast(j); }}>${T(c[0])}<span>${open[j] ? '= ' + c[1] : 'Which part of speech? Tap.'}</span></button>`)}</div></div>
      <${Cap} en=${last == null ? 'Same spelling, different jobs. <b>Decide first</b>, then tap the sentence.' : `<b>${C[last][1]}.</b> ${C[last][2]}`} ar=${last == null ? 'نفس الكلمة بوظايف مختلفة. <b>قرر الأول</b>، وبعدها دوس على الجملة.' : C[last][3]} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => { const o = {}; C.forEach((_, j) => { o[j] = 1; }); setOpen(o); setLast(null); }}>Show all</button><button className="fig-btn" onClick=${() => go(w)}>↻ Reset</button></div></figure>`;
  }

  /* ── section 8: noun, adjective, adverb ── */
  const FAM = [['power', 'ful', 'a powerful engine', 'It works powerfully.'], ['success', 'ful', 'a successful project', 'We finished successfully.'], ['danger', 'ous', 'a dangerous road', 'He drives dangerously.'], [null, 'quick', 'a quick reader', 'She reads quickly.'], [null, 'silent', 'a silent room', 'He works silently.'], [null, 'good', 'a good player', 'He plays well.']];
  const adj = f => f[0] ? f[0] + f[1] : f[1], adv = f => f[1] === 'good' ? 'well' : adj(f) + 'ly';
  function Family({ ar }) {
    const [f, setF] = useState(0), F = FAM[f], g = F[1] === 'good', from = F[0] ? 0 : 1;
    const all = [
      { en: `<b>${F[0]}</b> is a thing, so it is a <b>noun</b>. Never add -ly to it.`, ar: 'دي حاجة، يعني <b>اسم</b>. ما تزودش عليها ' + L('-ly') + ' على طول.' },
      { en: F[0] ? `Add <b>-${F[1]}</b>: now it describes a noun. Do not stop here if the exam asks for the adverb.` : `Start from the <b>adjective</b>. It describes a noun.`, ar: F[0] ? 'زوّد ' + L('-' + F[1]) + ' تبقى <b>صفة</b> بتوصف اسم. لو السؤال عايز الـ adverb ماتقفش هنا.' : 'ابدأ من <b>الصفة</b>. دي بتوصف اسم.' },
      { en: g ? 'The adverb of <b>good</b> is <b>well</b>. There is no "goodly".' : `Add <b>-ly</b> to the adjective: now it says <b>how</b>, so it is an adverb.`, ar: g ? 'الـ adverb بتاع good هو <b>well</b>. مفيش goodly.' : 'زوّد ' + L('-ly') + ' على الصفة: بقت بتقول <b>إزاي</b>، يعني adverb.' }];
    const steps = all.slice(from), [i, ctl] = useSteps(3, 3400), k = Math.min(i, steps.length - 1), at = k + from;
    const go = j => { setF(j); ctl.go(0); };
    const row = (j, l, body) => html`<div className=${at === j ? 'env1-on' : at < j ? 'env1-off' : ''}><span>${l}</span><p>${at < j ? '?' : body}</p></div>`;
    return html`<figure className="fig"><div className="fig-stage"><div className="env1-w" dir="ltr">
      <${Tabs} n=${3} items=${FAM.map(x => x[0] || x[1])} v=${f} set=${go} />
      <div className="env1-lad">${F[0] && row(0, 'noun', F[0])}${F[0] && html`<i>${'↓ add -' + F[1]}</i>`}
        ${row(1, 'adjective', html`${F[0] ? html`${F[0]}<b>${F[1]}</b>` : F[1]}<small>${F[2]}</small>`)}<i>${g ? '↓ irregular' : '↓ add -ly'}</i>
        ${row(2, 'adverb', html`${g ? html`<b>well</b>` : html`${adj(F)}<b>ly</b>`}<small>${F[3]}</small>`)}</div></div></div>
      <${Cap} ...${steps[k]} showAr=${ar} /><${Bar} steps=${steps} i=${k} ctl=${ctl} /></figure>`;
  }

  /* ── section 11: the verb machine. Everything is computed from the rules of the lecture ── */
  const SUB = [['I', 'I'], ['You', 'you'], ['He', 'he'], ['They', 'they'], ['Sally', 'Sally'], ['Teenagers', 'teenagers']], VB = [['work', 'in London'], ['play', 'football'], ['study', 'English'], ['watch', 'TV'], ['go', 'to school'], ['have', 'a car'], ['be', 'late']];
  const sing = s => s === 'He' || s === 'Sally';
  const third = v => v === 'have' ? ['ha', 's'] : /[^aeiou]y$/.test(v) ? [v.slice(0, -1), 'ies'] : /(s|sh|ch|x|o)$/.test(v) ? [v, 'es'] : [v, 's'];
  function make(s, v, m) { // m: 0 positive, 1 negative, 2 question
    const [S, low] = SUB.find(x => x[0] === s), o = VB.find(x => x[0] === v)[1], h = sing(s);
    if (v === 'be') { const b = s === 'I' ? 'am' : h ? 'is' : 'are'; return m === 0 ? `${S} <b>${b}</b> ${o}.` : m === 1 ? `${S} <b>${b} not</b> ${o}.` : `<b>${b[0].toUpperCase() + b.slice(1)}</b> ${low} ${o}?`; }
    if (m === 0) return h ? `${S} ${third(v)[0]}<b>${third(v)[1]}</b> ${o}.` : `${S} ${v} ${o}.`;
    return m === 1 ? `${S} <b>${h ? "doesn't" : "don't"}</b> ${v} ${o}.` : `<b>${h ? 'Does' : 'Do'}</b> ${low} ${v} ${o}?`;
  }
  window.ENVERB = { make, third, SUB, VB };
  function Machine({ ar }) {
    const [s, setS] = useState(4), [v, setV] = useState(0), [m, setM] = useState(0), S = SUB[s][0], b = VB[v][0], h = sing(S), t = third(b);
    const who = S === 'Sally' ? 'Sally = she' : S === 'Teenagers' ? 'Teenagers = they' : S;
    const en = b === 'be' ? `<b>be is special</b> ‡: ${who} goes with <b>${S === 'I' ? 'am' : h ? 'is' : 'are'}</b>, and it needs no do or does.` : m === 0 ? (h ? `${who}: third person singular, so the verb takes <b>-s</b>.` + (b === 'have' ? ' <b>have</b> becomes <b>has</b> ‡.' : t[1] === 'ies' ? ' Consonant + y becomes <b>-ies</b> ‡.' : t[1] === 'es' ? ' This ending takes <b>-es</b> ‡.' : b === 'play' ? ' Vowel + y keeps the y ‡.' : '') : `${who}: not he, she or it, so the verb is the <b>base form</b>.`) : `${who} takes <b>${m === 1 ? (h ? "doesn't" : "don't") : h ? 'does' : 'do'}</b>, and the main verb goes back to the <b>base form</b>.`;
    const w = S === 'Sally' ? 'الاسم ده يعني she' : S === 'Teenagers' ? 'كلمة جمع يعني they' : 'الفاعل ' + L(S);
    const a = b === 'be' ? `فعل be شاذ ‡: ${w}، ومعاه <b>${S === 'I' ? 'am' : h ? 'is' : 'are'}</b> من غير do ولا does.` : m === 0 ? (h ? `${w}، مفرد غايب، فالفعل بياخد <b>s</b>.` + (b === 'have' ? ' وهنا بتبقى <b>has</b> ‡.' : t[1] === 'ies' ? ' وآخره y قبلها حرف ساكن، فتبقى <b>ies</b> ‡.' : t[1] === 'es' ? ' والنهاية دي بتاخد <b>es</b> ‡.' : b === 'play' ? ' وقبل الـ y حرف متحرك فمابتتغيرش ‡.' : '') : `${w}، مش مفرد غايب، فالفعل <b>زي ما هو</b>.`) : `${w}، فبناخد <b>${m === 1 ? (h ? "doesn't" : "don't") : h ? 'does' : 'do'}</b>، والفعل بيرجع <b>من غير s</b>.`;
    return html`<figure className="fig"><div className="fig-stage"><div className="env1-w" dir="ltr">
      <p className="env1-lbl">1. Subject</p><${Tabs} n=${3} cls=" env1-g" items=${SUB.map(x => x[0])} v=${s} set=${setS} />
      <p className="env1-lbl">2. Verb</p><${Tabs} n=${4} cls=" env1-g" items=${VB.map(x => x[0])} v=${v} set=${setV} />
      <p className="env1-lbl">3. Sentence</p><${Tabs} n=${3} cls=" env1-g" items=${['Positive', 'Negative', 'Question']} v=${m} set=${setM} />
      <div className="env1-out" aria-live="polite">${T(make(S, b, m))}</div></div></div>
      <${Cap} en=${en} ar=${a} showAr=${ar} /></figure>`;
  }

  /* ── section 13: the seven uses on a time line ── */
  const USE = [
    [1, 'True in the present', 'He lives in London.', 'حاجة <b>صحيحة دلوقتي</b>.', [[160]]], [1, 'Happens regularly', 'I play football every weekend.', 'حاجة <b>بتتكرر</b>: كل نقطة ويك إند.', [[70, 115, 160, 205, 250]]], [1, 'Always true', 'The human body contains 206 bones.', '<b>حقيقة ثابتة</b> في كل وقت، فالخط كله ملون.', 'line'],
    [2, 'Fixed in the future', 'The train leaves at 19.45 this evening.', '<b>ميعاد ثابت</b> في المستقبل، زي جدول القطر.', [[262]]], [2, 'After when, after, before, if, unless', "If it rains we'll get wet.", 'بعد <b>if وأخواتها</b>: معنى مستقبل بس الفعل مضارع. و will في النص التاني بس.', [[235, 282]]],
    [0, 'Telling a story', 'Suddenly this man comes up to me.', '<b>بتحكي حكاية</b> حصلت، فبتحكيها بالمضارع عشان تبقى حية.', [[58]]], [0, 'Summarising a book, film or play', "One night he sees his father's ghost.", '<b>بتلخص</b> كتاب أو فيلم أو مسرحية، زي هاملت.', 'book']];
  function Line({ ar }) {
    const steps = USE.map(u => ({ en: `<b>${['Past', 'Present', 'Future'][u[0]]}:</b> ${u[1].toLowerCase()}. The tense is the present simple every time.`, ar: u[3] }));
    const [i, ctl] = useSteps(USE.length, 3600), u = USE[i], X = [58, 160, 262];
    return html`<figure className="fig"><div className="fig-stage"><div className="env1-w" dir="ltr"><svg className="env1-svg" viewBox="0 0 320 116" role="img" aria-label=${'Time line: ' + u[1]}>
      <rect x=${[8, 109, 212][u[0]]} y="6" width="100" height="104" rx="10" style=${{ fill: 'color-mix(in srgb, var(--fig-k) 13%, var(--paper))' }} />
      ${['Past', 'Present', 'Future'].map((s, j) => html`<text key=${j} x=${X[j]} y="28" textAnchor="middle" fontSize="16" className=${j === u[0] ? 'env1-k' : 'env1-mu'}>${s}</text>`)}
      <path d="M12 68H306" stroke=${u[4] === 'line' ? 'var(--fig-k)' : 'var(--graphite)'} strokeWidth=${u[4] === 'line' ? 9 : 2.5} strokeLinecap="round" /><path d="M300 61L308 68L300 75" fill="none" stroke="var(--graphite)" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M160 54V82" stroke="var(--ink)" strokeWidth="2" /><text x="160" y="102" textAnchor="middle" fontSize="15" className="env1-mu">now</text>
      ${Array.isArray(u[4]) && u[4][0].map(x => html`<circle key=${x} cx=${x} cy="68" r="8" fill="var(--fig-k)" stroke="var(--paper)" strokeWidth="2" />`)}
      ${u[4] === 'book' && html`<path d="M58 56C50 50 40 50 33 53V84C40 81 50 81 58 87C66 81 76 81 83 84V53C76 50 66 50 58 56ZM58 56V87" fill="var(--paper)" stroke="var(--fig-k)" strokeWidth="2.6" strokeLinejoin="round" />`}
      ${i === 4 && html`<g><text x="232" y="97" textAnchor="middle" fontSize="15" className="env1-k">rains</text><text x="284" y="97" textAnchor="middle" fontSize="15" className="env1-k">get wet</text></g>`}</svg>
      <div className="env1-use" style=${{ marginTop: '6px' }}><b>${(i + 1) + '. ' + u[1]}</b>${u[2]}</div></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'en-colour-parts': Colour, 'en-describes': Arrows, 'en-word-jobs': Jobs, 'en-word-family': Family, 'en-verb-machine': Machine, 'en-present-uses': Line });
})();

/* ── part L2 ── */
/* ── part L2 ── */
// English Language visuals, Lecture 2 (pronouns): fill the five forms of one person, choose the form by the place of the gap, cross out the other person,
// my or mine, and the "remove it" test for reflexive and intensive pronouns. Every form comes from the slide's table (P below); sentences are the lecture's.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar, calm } = window.FIGKIT;
  const CSS = `
.env2-w{ max-width:460px; margin:0 auto; color:var(--ink); font-size:.88rem; line-height:1.35; }
.env2-w p{ margin:0; }
.env2-tabs{ display:grid; gap:5px; margin-bottom:8px; }
.env2-tabs button{ font:700 .82rem/1.15 var(--body); min-height:34px; padding:3px 2px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; min-width:0; }
.env2-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.env2-tabs button.env2-ok{ border-color:var(--ok); } .env2-tabs button.env2-ok[aria-pressed="true"]{ background:var(--ok); }
.env2-row{ display:grid; grid-template-columns:minmax(0,1fr) 104px; align-items:center; gap:8px; width:100%; box-sizing:border-box; text-align:left; border:1.5px solid var(--line); border-radius:8px; background:var(--paper); color:var(--ink); padding:4px 5px 4px 9px; margin-bottom:4px; min-height:38px; cursor:pointer; font:700 .84rem/1.15 var(--body); }
.env2-row small{ display:block; font:500 .74rem/1.2 var(--body); color:var(--graphite); }
.env2-row > span:last-child{ display:grid; place-items:center; min-height:28px; border-radius:6px; border:1.5px dashed var(--graphite); font-weight:700; font-size:.92rem; }
.env2-row.env2-on{ border-color:var(--fig-k); box-shadow:0 0 0 1px var(--fig-k); }
.env2-row.env2-full > span:last-child{ border:1.5px solid var(--ok); background:color-mix(in srgb, var(--ok) 16%, var(--paper)); }
.env2-bank{ display:flex; flex-wrap:wrap; gap:5px; justify-content:center; margin-top:8px; min-height:36px; }
.env2-bank button, .env2-pl button{ font:700 .88rem/1.15 var(--body); min-height:36px; padding:4px 11px; border-radius:8px; border:1.5px solid var(--fig-k); background:var(--paper); color:var(--ink); cursor:pointer; }
.env2-say{ border:1.5px solid var(--line); border-radius:9px; background:var(--paper); text-align:center; font-weight:600; font-size:1.05rem; line-height:1.4; padding:10px 8px; min-height:48px; display:grid; place-items:center; margin-bottom:8px; }
.env2-say b{ color:var(--fig-k); } .env2-say s{ color:var(--graphite); font-weight:500; text-decoration-color:var(--warn); text-decoration-thickness:2px; }
.env2-say.env2-good{ border-color:var(--ok); box-shadow:0 0 0 1px var(--ok); } .env2-say.env2-bad{ border-color:var(--warn); box-shadow:0 0 0 1px var(--warn); }
.env2-pl{ display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:5px; }
.env2-pl button{ font-size:.8rem; padding:4px 4px; min-height:38px; } .env2-pl button.env2-hit{ background:color-mix(in srgb, var(--ok) 18%, var(--paper)); border-color:var(--ok); } .env2-pl button.env2-miss{ border-color:var(--warn); border-style:dashed; }
.env2-lbl{ font-weight:700; font-size:.8rem; color:var(--graphite); margin:0 0 4px !important; text-align:center; }
.env2-ver{ text-align:center; font-weight:700; font-size:.95rem; min-height:24px; }
`;
  if (!document.getElementById('env2-css')) { const s = document.createElement('style'); s.id = 'env2-css'; s.textContent = CSS; document.head.appendChild(s); }
  const T = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;
  const L = s => '<bdi dir="ltr">' + s + '</bdi>';
  // the slide's table: subject, object, possessive adjective, possessive pronoun, reflexive
  const P = { I: ['I', 'me', 'my', 'mine', 'myself'], you1: ['you', 'you', 'your', 'yours', 'yourself'], he: ['he', 'him', 'his', 'his', 'himself'], she: ['she', 'her', 'her', 'hers', 'herself'], it: ['it', 'it', 'its', null, 'itself'], we: ['we', 'us', 'our', 'ours', 'ourselves'], you2: ['you', 'you', 'your', 'yours', 'yourselves'], they: ['they', 'them', 'their', 'theirs', 'themselves'] };
  window.ENPRON = P;
  const Tabs = ({ n, items, v, set, ok }) => html`<div className="env2-tabs" style=${{ gridTemplateColumns: `repeat(${n}, minmax(0,1fr))` }}>${items.map((x, j) => html`<button key=${j} aria-pressed=${String(v === j)} className=${ok && ok(j) ? 'env2-ok' : ''} onClick=${() => set(j)}>${x}</button>`)}</div>`;

  /* ── section 1: fill the row of one person ── */
  const WHO = ['I', 'he', 'she', 'it', 'we', 'they', 'you1', 'you2'], WL = ['I', 'he', 'she', 'it', 'we', 'they', 'you (1)', 'you (2+)'];
  const COL = [['Subject', 'before the verb', 'ضمير الفاعل: قبل الفعل'], ['Object', 'after a verb or preposition', 'ضمير المفعول: بعد الفعل أو حرف الجر'], ['Possessive adjective', 'before a noun', 'صفة الملكية: قبل الاسم'], ['Possessive pronoun', 'alone, no noun after it', 'ضمير الملكية: لوحده من غير اسم بعده'], ['Reflexive or intensive', 'ends in -self or -selves', 'الأخير: آخره self أو selves']];
  const TRAP = { he: ['hisself'], they: ['theirselves'], it: ["it's", '(none)'], you1: ['yourselves'], you2: ['yourself'], we: ['ourself'], I: ['mines'], she: ["her's"] };
  const bank = w => [...new Set(P[w].filter(Boolean).concat(TRAP[w]))].map(x => [x, [...x].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 97, 7)]).sort((a, b) => a[1] - b[1]).map(x => x[0]);
  function Fill({ ar }) {
    const [w, setW] = useState(0), [n, setN] = useState(0), [miss, setMiss] = useState(null), key = WHO[w], row = P[key], val = j => row[j] || '(none)';
    const go = j => { setW(j); setN(0); setMiss(null); };
    const pick = x => { if (x === val(n)) { setN(n + 1); setMiss(null); } else setMiss(x); };
    const same = row[0] === row[1] ? ['Subject and object are the <b>same</b> here.', 'هنا الفاعل والمفعول <b>زي بعض</b>.'] : row[1] === row[2] ? ['<b>her</b> does two jobs: object and possessive adjective.', 'كلمة <b>her</b> بتشتغل شغلانتين: مفعول وصفة ملكية.'] : row[2] === row[3] ? ['<b>his</b> does two jobs: before a noun and alone.', 'كلمة <b>his</b> بتنفع قبل الاسم ولوحدها.'] : ['Five places, five <b>different</b> forms.', 'خمس أماكن بخمس أشكال <b>مختلفة</b>.'];
    const extra = key === 'it' ? [' And <b>it</b> has no possessive pronoun in the table.', ' و it <b>مالهاش</b> possessive pronoun في الجدول.'] : ['', ''];
    const en = miss ? `Not <b>${miss}</b>. This box: ${COL[n][1]}.` : n > 4 ? same[0] + extra[0] : `Tap the form for <b>${COL[n][0]}</b>: ${COL[n][1]}.`;
    const a = miss ? `مش ${L(miss)}. الخانة دي ${COL[n][2]}.` : n > 4 ? same[1] + extra[1] : `دوس على ${COL[n][2]}.`;
    return html`<figure className="fig"><div className="fig-stage"><div className="env2-w" dir="ltr">
      <${Tabs} n=${4} items=${WL} v=${w} set=${go} />
      ${COL.map((c, j) => html`<div key=${j} className=${'env2-row' + (j < n ? ' env2-full' : j === n ? ' env2-on' : '')} style=${{ cursor: 'default' }}><span>${c[0]}<small>${c[1]}</small></span><span>${j < n ? val(j) : ''}</span></div>`)}
      ${n < 5 && html`<div className="env2-bank">${bank(key).map(x => html`<button key=${x} onClick=${() => pick(x)}>${x}</button>`)}</div>`}</div></div>
      <${Cap} en=${en} ar=${a} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" disabled=${n > 4} onClick=${() => { setN(5); setMiss(null); }}>Show the row</button><button className="fig-btn" onClick=${() => go(w)}>↻ Reset</button></div></figure>`;
  }

  /* ── section 4: the place decides the column, the person decides the row ── */
  const PLC = [['before the verb', 0, 'subject pronoun'], ['after a verb', 1, 'object pronoun'], ['after a preposition', 1, 'object pronoun'], ['before a noun', 2, 'possessive adjective'], ['alone', 3, 'possessive pronoun'], ['same person as the subject', 4, 'reflexive pronoun']];
  const PAR = ['قبل الفعل', 'بعد الفعل', 'بعد حرف الجر', 'قبل الاسم', 'لوحده من غير اسم', 'نفس الفاعل'];
  const GAP = [['____ come from London.', 'they', 0], ['Between you and ____, he is a liar.', 'I', 2], ['Who is she? Do you know ____ name?', 'she', 3], ['My car is better than ____.', 'you1', 4], ['I can see ____.', 'you1', 1], ['He hurt ____ on the stairs.', 'he', 5], ['Your new friends are here, let ____ enter.', 'they', 1], ['This is my bedroom. That is ____.', 'she', 4]];
  // a second place that is true but not the point
  const ALT = { 3: [2, 'True, it comes after than. But we compare a car with a car: it means "your car", alone.', 'صح إنها بعد than، بس بنقارن عربية بعربية: المعنى "عربيتك" ولوحدها.'], 5: [1, 'True, it comes after a verb. But who got hurt? The same man.', 'صح إنها بعد فعل، بس مين اللي اتعور؟ نفس الراجل.'], 7: [1, 'True, it comes after is. But it means "her bedroom", with no noun after it.', 'صح إنها بعد is، بس المعنى "أوضتها" ومفيش اسم بعدها.'] };
  function Place({ ar }) {
    const [k, setK] = useState(0), [hit, setHit] = useState({}), [miss, setMiss] = useState(null), [q, who, pl] = GAP[k], ok = !!hit[k], word = P[who][PLC[pl][1]];
    const alt = miss != null && ALT[k] && ALT[k][0] === miss ? ALT[k] : null;
    const W = q.startsWith('____') ? word[0].toUpperCase() + word.slice(1) : word, wl = WL[WHO.indexOf(who)].replace(/ \(.*/, '');
    return html`<figure className="fig"><div className="fig-stage"><div className="env2-w" dir="ltr">
      <${Tabs} n=${8} items=${GAP.map((_, j) => j + 1)} v=${k} set=${j => { setK(j); setMiss(null); }} ok=${j => hit[j]} />
      <p className="env2-lbl">Person: ${wl}</p>
      <div className=${'env2-say' + (ok ? ' env2-good' : '')}>${T(ok ? q.replace('____', '<b>' + W + '</b>') : q)}</div>
      <div className="env2-pl">${PLC.map((p, j) => html`<button key=${j} className=${ok && j === pl ? 'env2-hit' : miss === j ? 'env2-miss' : ''} onClick=${() => { if (ok) return; if (j === pl) { setHit({ ...hit, [k]: 1 }); setMiss(null); } else setMiss(j); }}>${p[0]}</button>`)}</div></div></div>
      <${Cap} en=${ok ? `${PLC[pl][0][0].toUpperCase() + PLC[pl][0].slice(1)} = <b>${PLC[pl][2]}</b>. For <b>${wl}</b> that is <b>${word}</b>.` : alt ? alt[1] : miss != null ? `Not "${PLC[miss][0]}". Read the words just before and just after the gap.` : 'Do not think of the word yet. <b>Where is the gap?</b>'}
        ar=${ok ? `المكان ${PAR[pl]}، يبقى ${L('<b>' + PLC[pl][2] + '</b>')}، والكلمة <b>${L(word)}</b>.` : alt ? alt[2] : miss != null ? `مش "${PAR[miss]}". اقرا الكلمة اللي قبل المكان الفاضي واللي بعده.` : 'ماتفكرش في الكلمة لسه. <b>المكان الفاضي فين؟</b>'} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" disabled=${k === 7} onClick=${() => { setK(k + 1); setMiss(null); }}>Next sentence</button><button className="fig-btn" onClick=${() => { setK(0); setHit({}); setMiss(null); }}>↻ Reset</button></div></figure>`;
  }

  /* ── section 4: two people joined by and ── */
  const TWO = [['', 'My brother and', 'I', 'live together.', 'me live', 'I live'], ['The teacher helped', 'my sister and', 'me', '.', 'helped I', 'helped me'], ['Between', 'you and', 'me', ', he is a liar.', 'between I', 'between me']];
  function Cross({ ar }) {
    const steps = TWO.flatMap((x, j) => [
      { en: `Two people joined by <b>and</b>. I or me?`, ar: 'اتنين بينهم <b>and</b>. نختار I ولا me؟' },
      { en: `Remove the other person and read again: we say "<b>${x[5]}</b>", never "${x[4]}". So the answer is <b>${x[2]}</b>.` + (j === 2 ? ' <i>between</i> is a preposition.' : ''), ar: `شيل الشخص التاني واقرا: بنقول <b>${L(x[5])}</b> مش ${L(x[4])}. يبقى الإجابة <b>${L(x[2])}</b>.` + (j === 2 ? ' وكلمة between حرف جر.' : '') }]);
    const [i, ctl] = useSteps(6, 3600), x = TWO[i >> 1], on = i % 2 === 1, glue = /^[.,]/.test(x[3]) ? '' : ' ';
    return html`<figure className="fig"><div className="fig-stage"><div className="env2-w" dir="ltr">
      <${Tabs} n=${3} items=${['brother', 'sister', 'between']} v=${i >> 1} set=${j => ctl.go(j * 2)} />
      <div className=${'env2-say' + (on ? ' env2-good' : '')} style=${{ minHeight: '58px' }}>${T(`${x[0]} ${on ? '<s>' + x[1] + '</s>' : x[1]} ${on ? '<b>' + x[2] + '</b>' : '<b>____</b>'}${glue}${x[3]}`)}</div>
      <p className="env2-ver">${on ? '"' + x[5] + '" ✓' : 'I or me?'}</p></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 6: is there a noun right after the gap? ── */
  const OWN = [['I', 'bag', 0], ['you1', 'pen', 0], ['he', 'bag', 0], ['she', 'shoes', 1], ['we', 'car', 0], ['they', 'house', 0]];
  function Mine({ ar }) {
    const [o, setO] = useState(0), [m, setM] = useState(0), [who, n, pl] = OWN[o], [, , adj, pro] = P[who], be = pl ? 'are' : 'is';
    const s = m ? `${pl ? 'These' : 'This'} ${n} ${be} <b>${pro}</b>.` : `${pl ? 'These' : 'This'} ${be} <b>${adj}</b> ${n}.`;
    return html`<figure className="fig"><div className="fig-stage"><div className="env2-w" dir="ltr">
      <${Tabs} n=${6} items=${OWN.map(x => WL[WHO.indexOf(x[0])].replace(/ \(.*/, ''))} v=${o} set=${setO} />
      <div className="env2-say" style=${{ fontSize: '1.25rem', minHeight: '58px' }}>${T(s)}</div>
      <p className="env2-lbl">Is there a noun right after the gap?</p>
      <${Tabs} n=${2} items=${['Yes, a noun', 'No, alone']} v=${m} set=${setM} />
      <p className="env2-ver">${m ? 'possessive pronoun' : 'possessive adjective'}</p></div></div>
      <${Cap} en=${(m ? `Nothing comes after it, so <b>${pro}</b> stands alone.` : `The noun <b>${n}</b> follows, so we need <b>${adj}</b>.`) + (who === 'he' ? ' <b>his</b> is the only one that does not change.' : '')}
        ar=${(m ? `مفيش اسم بعدها، يبقى <b>${L(pro)}</b> لوحدها.` : `بعدها الاسم ${L(n)}، يبقى <b>${L(adj)}</b>.`) + (who === 'he' ? ' وكلمة <b>his</b> هي الوحيدة اللي مابتتغيرش.' : '')} showAr=${ar} /></figure>`;
  }

  /* ── section 8: cross the -self word out. Is the sentence still complete? ── */
  const SELF = [['I made these cookies', 'myself', '.', 1, 'end of the clause'], ['He hurt', 'himself', 'on the stairs.', 0], ['The test', 'itself', "wasn't scary.", 1, 'after the subject'], ['We blame', 'ourselves', 'for the fire.', 0], ['You', 'yourself', 'asked Jake to come.', 1, 'after the subject'], ['I told', 'myself', 'to calm down.', 0]];
  function Remove({ ar }) {
    const [k, setK] = useState(0), [cut, setCut] = useState(false), [a, w, b, int, at] = SELF[k], g = b === '.' ? '' : ' ';
    const go = j => { setK(j); setCut(false); };
    return html`<figure className="fig"><div className="fig-stage"><div className="env2-w" dir="ltr">
      <${Tabs} n=${6} items=${SELF.map((_, j) => j + 1)} v=${k} set=${go} />
      <div className=${'env2-say' + (cut ? int ? ' env2-good' : ' env2-bad' : '')} style=${{ minHeight: '58px' }}>${T(cut ? `${a} <s>${w}</s>${g}${b}` : `${a} <b>${w}</b>${g}${b}`)}</div>
      <p className="env2-ver">${cut ? int ? 'Still complete: intensive ✓' : 'Broken sentence: reflexive ✗' : 'Reflexive or intensive?'}</p></div></div>
      <${Cap} en=${!cut ? 'Guess first, then remove the word.' : int ? `Only the <b>emphasis</b> is lost, so it is <b>intensive</b>. Place: ${at}.` : `The verb lost its <b>object</b>, so the word is <b>reflexive</b>: you cannot remove it.`}
        ar=${!cut ? 'خمّن الأول، وبعدها شيل الكلمة.' : int ? `راح <b>التأكيد</b> بس والجملة لسه كاملة، يبقى <b>intensive</b>. ${at === 'after the subject' ? 'مكانها بعد الفاعل.' : 'مكانها آخر الجملة.'}` : 'الفعل ضاع منه <b>المفعول</b> والجملة اتكسرت، يبقى <b>reflexive</b>: ماينفعش تتشال.'} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className=${'fig-btn' + (cut ? '' : ' solid')} onClick=${() => setCut(!cut)}>${cut ? 'Put it back' : 'Remove it'}</button><button className="fig-btn" disabled=${k === 5} onClick=${() => go(k + 1)}>Next sentence</button></div></figure>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'en-pronoun-row': Fill, 'en-gap-place': Place, 'en-and-test': Cross, 'en-my-mine': Mine, 'en-remove-self': Remove });
})();

/* ── part L3 ── */
/* ── part L3 ── */
// English Language visuals, Lecture 3 (subject-verb agreement I): the -s of the verb, the plural machine, crossing out the description, the nearest subject, "and" as one or two things,
// the form after the gap. Verbs and plurals are worked out by the code. Everything comes from the lecture's notes (‡ = not in the course files).
(function () {
  const { useState } = React;
  const { html, Cap } = window.FIGKIT;
  const CSS = `
.env3-w{ max-width:460px; margin:0 auto; color:var(--ink); font-size:.88rem; line-height:1.35; }
.env3-w p{ margin:0; }
.env3-svg{ display:block; width:100%; height:auto; max-width:380px !important; margin:0 auto; } .env3-svg text{ fill:var(--ink); font-family:var(--body); }
.env3-tabs{ display:grid; gap:5px; margin-bottom:8px; }
.env3-tabs button{ font:700 .82rem/1.15 var(--body); min-height:36px; padding:4px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; min-width:0; }
.env3-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.env3-tabs button.env3-ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); } .env3-tabs button.env3-no{ border-color:var(--pen); color:var(--pen); text-decoration:line-through; }
.env3-sent{ display:flex; flex-wrap:wrap; gap:5px 6px; align-items:center; justify-content:center; font-size:1.02rem; line-height:1.3; border:1.5px solid var(--line); border-radius:10px; background:var(--paper); padding:10px 8px; min-height:92px; align-content:center; }
.env3-sent > button{ font:700 1.02rem/1.2 var(--body); min-height:34px; padding:3px 8px; border-radius:8px; border:1.8px dashed var(--fig-k); background:var(--paper); color:var(--ink); cursor:pointer; }
.env3-sent > .env3-x, .env3-sent > button.env3-x{ color:var(--graphite); text-decoration:line-through; text-decoration-color:var(--pen); text-decoration-thickness:2px; border-color:transparent; opacity:.75; }
.env3-sent > button.env3-s, .env3-hit{ border:2px solid var(--fig-k) !important; background:color-mix(in srgb, var(--fig-k) 18%, var(--paper)) !important; }
.env3-gap{ display:inline-block; min-width:46px; text-align:center; border-bottom:2.5px solid var(--ink); font-weight:800; color:var(--fig-k); }
.env3-big{ text-align:center; font-size:1.3rem; font-weight:700; line-height:1.3; padding:11px 6px; border:1.5px solid var(--line); border-radius:10px; background:var(--paper); }
.env3-big b{ color:var(--fig-k); font-weight:800; } .env3-big i{ font-style:normal; color:#fff; background:var(--fig-s); border-radius:5px; padding:0 5px; margin-left:1px; }
.env3-rows{ display:grid; gap:5px; }
.env3-rows > div{ display:grid; grid-template-columns:minmax(0,1fr) auto; gap:8px; align-items:center; border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:5px 9px; min-height:22px; color:var(--graphite); transition:background .3s, border-color .3s; }
.env3-rows > div.env3-on{ border-color:var(--fig-k); box-shadow:0 0 0 1px var(--fig-k); color:var(--ink); font-weight:700; background:color-mix(in srgb, var(--fig-k) 14%, var(--paper)); }
.env3-rows > div.env3-off{ opacity:.5; } .env3-rows > div > span + span{ font-weight:800; }
.env3-g{ display:grid; grid-template-columns:62px minmax(0,1fr); gap:6px 8px; align-items:center; }
.env3-g > b{ text-align:right; color:var(--graphite); font-weight:700; }
.env3-bx{ border:1.5px solid var(--line); border-radius:9px; background:var(--paper); padding:7px 10px; font-weight:700; display:flex; flex-wrap:wrap; gap:2px 8px; justify-content:space-between; align-items:center; font-size:1rem; }
.env3-bx small{ font:600 .78rem/1.2 var(--body); color:var(--graphite); } .env3-hit small{ color:var(--ink); }
.env3-two{ display:flex; gap:8px; align-items:center; justify-content:center; padding:12px 6px; border:2px dashed transparent; border-radius:14px; }
.env3-two > span{ border:2px solid var(--fig-k); border-radius:10px; background:var(--paper); padding:9px 10px; font-weight:800; font-size:.98rem; text-align:center; min-width:0; }
.env3-two.env3-one{ border:3px solid var(--fig-k); background:color-mix(in srgb, var(--fig-k) 14%, var(--paper)); } .env3-two.env3-one > span{ border-color:transparent; background:none; padding:9px 2px; }
.env3-mid{ text-align:center; margin-top:8px !important; }
@media (prefers-reduced-motion: reduce){ .env3-w *{ transition:none !important; } }
`;
  if (!document.getElementById('env3-css')) { const s = document.createElement('style'); s.id = 'env3-css'; s.textContent = CSS; document.head.appendChild(s); }
  const cx = (...a) => a.filter(Boolean).join(' ');
  const cap = s => s[0].toUpperCase() + s.slice(1);
  const Tabs = ({ n, items, v, set, cls, label }) => html`<div className="env3-tabs" role="group" aria-label=${label} style=${{ gridTemplateColumns: `repeat(${n}, minmax(0,1fr))` }}>${items.map((x, j) => html`<button key=${j} className=${cls ? cls(j) : ''} aria-pressed=${String(v === j)} onClick=${() => set(j)}>${x}</button>`)}</div>`;
  const Fig = ({ children, en, a, ar, bar }) => html`<figure className="fig"><div className="fig-stage"><div className="env3-w" dir="ltr">${children}</div></div><${Cap} en=${en} ar=${a} showAr=${ar} />${bar && html`<div className="fig-bar"><span className="grow"></span>${bar}</div>`}</figure>`;

  /* ── section 1: the -s sits on the noun or on the verb, never on both ── */
  const SUB = [['The car', 's'], ['The cars', 'p'], ['I', 'i'], ['You', 'y']];
  const VERB = [['shine', 'shines', 'shone'], ['go', 'goes', 'went'], ['have', 'has', 'had'], ['do', 'does', 'did'], ['be']];
  const form = (v, p, past) => VERB[v][0] === 'be' ? (past ? (p === 's' || p === 'i' ? 'was' : 'were') : ({ s: 'is', i: 'am' })[p] || 'are') : past ? VERB[v][2] : p === 's' ? VERB[v][1] : VERB[v][0];
  function SSwap({ ar }) {
    const [s, setS] = useState(0), [v, setV] = useState(0), [past, setPast] = useState(false);
    const [subj, p] = SUB[s], f = form(v, p, past), sEnd = !past && p === 's', be = VERB[v][0] === 'be';
    const mark = (w, on) => on ? html`${w.slice(0, -1)}<i>s</i>` : w;
    const en = past ? (be ? 'Past: only <b>be</b> has two forms. <b>was</b> for one (and I ‡), <b>were</b> for many (and you ‡).' : `Past: <b>${f}</b> is the same for every subject ‡.`)
      : p === 's' ? 'One car: the -s is on the <b>verb</b>. This is the <b>singular</b> verb.' : p === 'p' ? 'Many cars: the -s is on the <b>noun</b>, and the verb has none. This is the <b>plural</b> verb.' : `<b>"${subj}"</b> is special: it never takes the -s form in the present.`;
    const a = past ? (be ? 'في الماضي فعل be بس له شكلين: <b>was</b> للمفرد ومع I ‡، و <b>were</b> للجمع ومع you ‡.' : `في الماضي الشكل <b>${f}</b> واحد مع الكل ‡.`)
      : p === 's' ? 'عربية واحدة: الـ s على <b>الفعل</b>. ده الفعل <b>المفرد</b>.' : p === 'p' ? 'عربيات كتير: الـ s على <b>الاسم</b>، والفعل من غيرها. ده الفعل <b>الجمع</b>.' : `الضمير <b>${subj}</b> حالة خاصة: في المضارع مبياخدش الفعل اللي فيه s.`;
    return html`<${Fig} ar=${ar} en=${en} a=${a} bar=${html`<button className="fig-btn" onClick=${() => setPast(!past)}>${past ? 'Go to present' : 'Go to past'}</button>`}>
      <${Tabs} label="Subject" n=${4} items=${SUB.map(x => x[0])} v=${s} set=${setS} />
      <${Tabs} label="Verb" n=${5} items=${VERB.map(x => x[0])} v=${v} set=${setV} />
      <p className="env3-big">${p === 'p' ? mark(subj, true) : subj} <b>${mark(f, sEnd)}</b></p>
      <div className="env3-rows" style=${{ marginTop: '8px' }}><div className=${p === 'p' ? 'env3-on' : ''}><span>-s on the noun?</span><span>${p === 'p' ? 'yes' : 'no'}</span></div><div className=${sEnd ? 'env3-on' : ''}><span>-s on the present verb?</span><span>${past ? 'past tense' : sEnd ? 'yes' : 'no'}</span></div></div></${Fig}>`;
  }

  /* ── sections 2 and 3: the plural machine; the plural is worked out by the four questions ── */
  const IRR = { man: 'men', child: 'children', tooth: 'teeth', foot: 'feet', person: 'people', leaf: 'leaves', mouse: 'mice', sheep: 'sheep', fish: 'fish', deer: 'deer' };
  const plural = w => IRR[w] ? [0, IRR[w]] : /(s|x|z|ch|sh)$/.test(w) ? [1, w + 'es'] : /[^aeiou]y$/.test(w) ? [2, w.slice(0, -1) + 'ies'] : [3, w + 's'];
  const SETS = [['boat', 'river', 'bus', 'box', 'spy', 'baby', 'key', 'boy'], ['man', 'child', 'tooth', 'foot', 'person', 'leaf', 'mouse', 'sheep', 'fish', 'deer']];
  function PluralMachine({ ar }) {
    const [g, setG] = useState(0), [k, setK] = useState(0), w = SETS[g][k], [st, out] = plural(w), same = out === w, vy = /[aeiou]y$/.test(w);
    const Q = ['1. A word you must memorise?', '2. Ends in s, x, z, ch, sh?', '3. Consonant + y?', '4. Any other noun'], D = [same ? 'no change' : 'new form', 'add -es', 'y becomes -ies', 'add -s'];
    const en = [same ? `<b>${w}</b> has the same form for one and for many. The verb shows the number.` : `<b>${w}</b> is irregular: memorise <b>${out}</b>. It is plural, so it takes a plural verb.`, `It ends in <b>${(w.match(/(ch|sh|s|x|z)$/) || [''])[0]}</b>, so add <b>-es</b>.`, 'A consonant stands before the y: drop the y and add <b>-ies</b>.', vy ? 'A <b>vowel</b> stands before the y, so only <b>-s</b> is added ‡.' : 'No special ending: just add <b>-s</b>.'][st];
    const a = [same ? `كلمة <b>${w}</b> شكلها واحد في المفرد والجمع. الفعل هو اللي بيبيّن العدد.` : `كلمة <b>${w}</b> جمعها شاذ، احفظ <b>${out}</b>. وهي جمع، ففعلها جمع.`, 'آخر الكلمة من الحروف دي، فبنزوّد <b>es</b>.', 'قبل الـ y حرف ساكن: نشيل الـ y ونحط <b>ies</b>.', vy ? 'قبل الـ y حرف متحرك، فبنزوّد <b>s</b> بس ‡.' : 'مفيش نهاية خاصة: بنزوّد <b>s</b> وخلاص.'][st];
    return html`<${Fig} ar=${ar} en=${en} a=${a} bar=${html`<button className="fig-btn" onClick=${() => { setG(1 - g); setK(0); }}>${g ? 'Regular nouns' : 'Special nouns'}</button>`}>
      <${Tabs} label="Noun" n=${g ? 5 : 4} items=${SETS[g]} v=${k} set=${setK} />
      <div className="env3-rows">${Q.map((q, j) => html`<div key=${j} className=${j === st ? 'env3-on' : j > st ? 'env3-off' : ''}><span>${q}</span><span>${j < st ? 'no' : j === st ? D[j] : ''}</span></div>`)}</div>
      <p className="env3-big" style=${{ marginTop: '8px' }}>one ${w} → two <b>${out}</b></p></${Fig}>`;
  }

  /* ── section 6: cross out the description; tap the subject, then the verb ── */
  // 0 plain, 1 plain and crossed out, 'S' the subject, 'X' a noun inside the crossed-out part
  const SENT = [
    { w: [['The', 0], ['list', 'S'], ['of', 1], ['items', 'X']], tail: 'on the desk.', n: 0, v: ['is', 'are'] },
    { w: [['That', 0], ['ladybug', 'S'], ['with black', 1], ['spots', 'X'], ['on its red', 1], ['wings', 'X']], tail: 'harmless.', n: 0, v: ['is', 'are'] },
    { w: [['The', 0], ['books', 'S'], ['borrowed from the', 1], ['library', 'X']], tail: 'on my desk.', n: 1, v: ['is', 'are'] },
    { w: [['A', 0], ['lady', 'S'], ['with 10', 1], ['cats', 'X']], tail: 'in that big house.', n: 0, v: ['lives', 'live'] },
    { w: [['A', 0], ['bouquet', 'S'], ['of yellow', 1], ['roses', 'X']], tail: 'color and fragrance to the room.', n: 0, v: ['lends', 'lend'] },
    { w: [['The', 0], ['price', 'S'], ['of these', 1], ['jeans', 'X']], tail: 'reasonable.', n: 0, v: ['is', 'are'] },
    { w: [['The', 0], ['causes', 'S'], ['of the', 1], ['problem', 'X']], tail: 'clear.', n: 1, v: ['is', 'are'] }];
  function CrossOut({ ar }) {
    const [k, setK] = useState(0), [st, setSt] = useState(0), [bad, setBad] = useState(null), s = SENT[k];
    const go = j => { setK(j); setSt(0); setBad(null); }, sub = s.w.find(x => x[1] === 'S')[0], num = s.n ? 'plural' : 'singular', right = s.v[s.n];
    const en = st === 0 ? (bad ? `<b>"${bad}"</b> only describes the subject. Who or what does the verb speak about?` : 'Step 1: tap the <b>subject</b>. Who or what does the verb speak about?')
      : st === 1 ? (bad ? `<b>"${bad}"</b> is not right: <b>"${sub}"</b> is ${num}. Try again.` : `Right. The description is crossed out. <b>"${sub}"</b> is ${num}. Step 2: choose the verb.`) : `<b>${cap(sub)} ${right}</b>. The noun beside the gap was a trap.`;
    const a = st === 0 ? (bad ? `دي بس بتوصف الفاعل. الفعل بيتكلم عن مين أو إيه؟` : 'الخطوة 1: دوس على <b>الفاعل</b>. الفعل بيتكلم عن مين أو إيه؟')
      : st === 1 ? (bad ? `مش ده. الفاعل <b>${sub}</b> ${s.n ? 'جمع' : 'مفرد'}. جرّب تاني.` : `صح. شطبنا الوصف. الفاعل <b>${sub}</b> ${s.n ? 'جمع' : 'مفرد'}. الخطوة 2: اختار الفعل.`) : 'كده تمام. والاسم اللي جنب الفراغ كان فخ.';
    const tap = x => { if (st) return; if (x[1] === 'S') { setSt(1); setBad(null); } else setBad(x[0]); };
    return html`<${Fig} ar=${ar} en=${en} a=${a} bar=${html`<button className="fig-btn" onClick=${() => go(k)}>↻ Reset</button><button className="fig-btn solid" onClick=${() => go((k + 1) % SENT.length)}>Next sentence ›</button>`}>
      <${Tabs} label="Sentence" n=${7} items=${SENT.map((_, j) => j + 1)} v=${k} set=${go} />
      <div className="env3-sent">${s.w.map((x, j) => typeof x[1] === 'string' ? html`<button key=${k + '-' + j} className=${st ? (x[1] === 'S' ? 'env3-s' : 'env3-x') : ''} onClick=${() => tap(x)}>${x[0]}</button>` : html`<span key=${k + '-' + j} className=${st && x[1] ? 'env3-x' : ''}>${x[0]}</span>`)}<span className="env3-gap">${st === 2 ? right : ' '}</span><span>${s.tail}</span></div>
      <div style=${{ marginTop: '8px', visibility: st ? 'visible' : 'hidden' }}><${Tabs} label="Verb" n=${2} items=${s.v} v=${st === 2 ? s.n : null} set=${j => { if (st !== 1) return; if (j === s.n) { setSt(2); setBad(null); } else setBad(s.v[j]); }} /></div></${Fig}>`;
  }

  /* ── sections 9 to 11: choose the joining word, swap the two subjects, and watch the verb ── */
  const SCN = [
    { t: 'Plates', x: [['the serving bowl', 's'], ['the plates', 'p']], v: { s: 'goes', p: 'go' }, tail: 'on that shelf.' },
    { t: 'Lunch', x: [['she', 's'], ['I', 'i']], v: { s: 'is', p: 'are', i: 'am' }, tail: 'getting the lunch special.' },
    { t: 'Closet', x: [['the coat', 's'], ['the hats', 'p']], v: { s: 'is', p: 'are' }, tail: 'in that closet.' },
    { t: 'Train', x: [['my aunt', 's'], ['my uncle', 's']], v: { s: 'is', p: 'are' }, tail: 'arriving by train today.' }];
  const JOIN = [['neither / nor', 'Neither', 'nor'], ['either / or', 'Either', 'or'], ['or', '', 'or'], ['and', '', 'and']];
  function Nearest({ ar }) {
    const [k, setK] = useState(0), [j, setJ] = useState(0), [sw, setSw] = useState(false), s = SCN[k], J = JOIN[j], and = j === 3;
    let o = sw ? [s.x[1], s.x[0]] : s.x; if (and && o[0][0] === 'I') o = s.x;   // "She and I", never "I and she"
    const both = o[0][1] === 's' && o[1][1] === 's', num = and ? 'p' : o[1][1], verb = s.v[num], near = o[1][0];
    const nm = { s: 'singular', p: 'plural', i: 'I' }, na = { s: 'مفرد', p: 'جمع', i: 'الضمير I' };
    const en = and ? '<b>Rule 4:</b> "and" adds the two subjects, so the verb is plural. Swapping changes nothing.' : both ? '<b>Rule 2:</b> two singular subjects. The word chooses one of them, so the verb is singular.' : `<b>Rule 3:</b> the closest subject is <b>${near}</b>${num === 'i' ? '' : ' (' + nm[num] + ')'}, so: <b>${verb}</b>.`;
    const a = and ? 'القاعدة 4: كلمة and بتجمع الاتنين، فالفعل جمع. وتبديل الترتيب مش بيفرق.' : both ? 'القاعدة 2: الاتنين مفرد، وبنختار واحد منهم، فالفعل مفرد.' : `القاعدة 3: الأقرب للفعل <b>${near}</b>${num === 'i' ? '' : ' وهو ' + na[num]}، يبقى الفعل <b>${verb}</b>.`;
    const first = J[1] ? o[0][0] : cap(o[0][0]);
    return html`<${Fig} ar=${ar} en=${en} a=${a} bar=${html`<button className="fig-btn solid" onClick=${() => setSw(!sw)}>⇅ Swap the subjects</button>`}>
      <${Tabs} label="Sentence" n=${4} items=${SCN.map(x => x.t)} v=${k} set=${x => { setK(x); setSw(false); }} />
      <${Tabs} label="Joining word" n=${4} items=${JOIN.map(x => x[0])} v=${j} set=${setJ} />
      <div className="env3-g"><b>${J[1]}</b><div className=${cx('env3-bx', and && 'env3-hit')}><span>${first}</span><small>${nm[o[0][1]] === 'I' ? 'pronoun' : nm[o[0][1]]}</small></div>
        <b>${J[2]}</b><div className="env3-bx env3-hit"><span>${near}</span><small>${and ? (nm[o[1][1]] === 'I' ? 'pronoun' : nm[o[1][1]]) : 'closest ↓'}</small></div>
        <b>verb</b><div className="env3-bx"><span><span className="env3-gap">${verb}</span> ${s.tail}</span></div></div></${Fig}>`;
  }

  /* ── section 11: "and" joins two things, or it is inside the name of one thing ── */
  const ANDS = [
    ['Travel', 'a car', 'a bike', 2, ['is', 'are'], 'my means of transportation.', 'Two things, so <b>Rule 4</b>: plural.', 'حاجتين اتنين، يبقى القاعدة 4: جمع.'],
    ['Crime', 'breaking', 'entering', 1, ['is', 'are'], 'against the law.', 'A <b>compound noun</b>: the name of one crime. Singular.', 'اسم مركب: جريمة واحدة اسمها كده، يبقى مفرد.'],
    ['Hotel', 'the bed', 'breakfast', 1, ['was', 'were'], 'charming.', 'A <b>compound noun</b>: one small hotel that serves breakfast. Singular.', 'اسم مركب: فندق صغير واحد بفطار، يبقى مفرد.'],
    ['Food', 'bread', 'butter', 1, ['is', 'are'], 'our daily food.', '<b>One food</b> here, so singular (midterm A).', 'أكلة واحدة هنا، يبقى مفرد. جت في ميدتيرم A.'],
    ['One the', 'the singer', 'composer', 1, ['has', 'have'], 'arrived.', 'One "the": <b>one person</b> with two jobs ‡. Singular.', 'كلمة the مرة واحدة: شخص واحد بوظيفتين ‡، يبقى مفرد.'],
    ['Two the', 'the singer', 'the composer', 2, ['has', 'have'], 'arrived.', '"the" twice: <b>two people</b> ‡. Plural.', 'كلمة the مرتين: شخصين ‡، يبقى جمع.']];
  function AndOne({ ar }) {
    const [k, setK] = useState(0), d = ANDS[k], one = d[3] === 1;
    return html`<${Fig} ar=${ar} en=${d[6]} a=${d[7]} bar=${html`<button className="fig-btn" disabled=${k === 0} onClick=${() => setK(k - 1)} aria-label="Previous step">‹ Back</button><button className="fig-btn" disabled=${k === ANDS.length - 1} onClick=${() => setK(k + 1)} aria-label="Next step">Next ›</button>`}>
      <${Tabs} label="Example" n=${3} items=${ANDS.map(x => x[0])} v=${k} set=${setK} />
      <div className=${'env3-two' + (one ? ' env3-one' : '')}><span>${cap(d[1])}</span>and<span>${d[2]}</span></div>
      <p className="env3-mid">Count the things: <b>${d[3]}</b></p>
      <p className="env3-big" style=${{ marginTop: '6px', fontSize: '1.08rem' }}>${cap(d[1])} and ${d[2]} <b>${d[4][d[3] - 1]}</b> ${d[5]}</p></${Fig}>`;
  }

  /* ── section 12: two checks for the gap: the number, then the form ── */
  const BE = ['is', 'are'], HV = ['has', 'have'];
  const FORMS = [
    ['adjective, noun, place', BE, [['Your heartbeat', 'not normal.'], ['The books', 'on my desk.']], 'an adjective, a noun or a place', 'صفة أو اسم أو مكان'],
    ['-ing', BE, [['Either Kiana or Casey', 'helping today.'], ['Few students', 'coming.']], 'a verb with -ing', 'فعل آخره ing'],
    ['been', HV, [['One of the books', 'been missing.'], ['The employees', 'been robbed.']], '"been"', 'كلمة been'],
    ['participle, active', HV, [['Somebody', 'left the lights on.'], ['People', 'lived there.']], 'a past participle with an active meaning', 'تصريف تالت والفاعل هو اللي عمل'],
    ['participle, passive', BE, [['Billiards', 'played all over the world.'], ['The Olympics ‡', 'held every four years.']], 'a past participle with a passive meaning', 'تصريف تالت والفعل اتعمل فيه'],
    ['object', ['plays', 'play'], [['Neither his father nor his mother', 'chess.'], ['My brothers', 'chess.']], 'an object, so the gap needs a main verb', 'مفعول، يبقى الفراغ عايز فعل أساسي']];
  function GapForm({ ar }) {
    const [k, setK] = useState(0), [n, setN] = useState(0), [p, setP] = useState(null), d = FORMS[k], opts = k === 5 ? ['is', 'has', 'plays', 'play'] : ['is', 'are', 'has', 'have'];
    const right = d[1][n], x = d[2][n], go = (a, b) => { setK(a); setN(b); setP(null); }, v = p == null ? null : opts[p];
    const numOk = v && (['is', 'has', 'plays'].includes(v) ? 0 : 1) === n, formOk = v && d[1].includes(v);
    const en = !v ? `After the gap: ${d[3]}. The subject is <b>${n ? 'plural' : 'singular'}</b>. Choose.` : v === right ? '<b>Right:</b> the number and the form both fit.' : numOk ? 'The <b>number</b> is right, but the <b>form</b> does not fit the word after the gap.' : formOk ? 'The <b>form</b> is right, but the <b>number</b> is wrong.' : 'Both checks fail: the number and the form.';
    const a = !v ? `بعد الفراغ: ${d[4]}. والفاعل <b>${n ? 'جمع' : 'مفرد'}</b>. اختار.` : v === right ? '<b>صح:</b> العدد مظبوط والشكل مظبوط.' : numOk ? 'العدد صح، بس <b>الشكل</b> مش راكب على اللي بعد الفراغ.' : formOk ? 'الشكل صح، بس <b>العدد</b> غلط.' : 'الاتنين غلط: العدد والشكل.';
    return html`<${Fig} ar=${ar} en=${en} a=${a} bar=${html`<button className="fig-btn" onClick=${() => go(k, 1 - n)}>${n ? 'Singular subject' : 'Plural subject'}</button>`}>
      <${Tabs} label="Word after the gap" n=${3} items=${FORMS.map(f => f[0])} v=${k} set=${j => go(j, n)} />
      <div className="env3-sent" style=${{ minHeight: '72px' }}><b>${x[0]}</b><span className="env3-gap">${v === right ? v : ' '}</span><span>${x[1]}</span></div>
      <div style=${{ marginTop: '8px' }}><${Tabs} label="Verb" n=${4} items=${opts} v=${null} set=${setP} cls=${j => p !== j ? '' : opts[j] === right ? 'env3-ok' : 'env3-no'} /></div></${Fig}>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'en-s-swap': SSwap, 'en-plural-machine': PluralMachine, 'en-cross-out': CrossOut, 'en-nearest': Nearest, 'en-and-one': AndOne, 'en-gap-form': GapForm });
})();

/* ── part L4 ── */
/* ── part L4 ── */
// English Language visuals, Lecture 4 (subject-verb agreement II): the map of the ten rules, the which-rule path, words that are not part of the subject, one unit or separate pieces,
// portions and things before "of", collective nouns and consistency. The rule and the verb are worked out by the code. Everything comes from the lecture's notes (‡ = not in the course files).
(function () {
  const { useState } = React;
  const { html, Cap } = window.FIGKIT;
  const CSS = `
.env4-w{ max-width:460px; margin:0 auto; color:var(--ink); font-size:.88rem; line-height:1.35; }
.env4-w p{ margin:0; }
.env4-svg{ display:block; width:100%; height:auto; max-width:380px !important; margin:0 auto; } .env4-svg text{ fill:var(--ink); font-family:var(--body); }
.env4-tabs{ display:grid; gap:5px; margin-bottom:8px; }
.env4-tabs button{ font:700 .82rem/1.15 var(--body); min-height:36px; padding:4px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; min-width:0; }
.env4-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.env4-tabs button.env4-ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); } .env4-tabs button.env4-no{ border-color:var(--pen); color:var(--pen); text-decoration:line-through; }
.env4-sent{ display:flex; flex-wrap:wrap; gap:5px 6px; align-items:center; justify-content:center; font-size:1.02rem; line-height:1.3; border:1.5px solid var(--line); border-radius:10px; background:var(--paper); padding:10px 8px; min-height:92px; align-content:center; }
.env4-sent > button{ font:700 1.02rem/1.2 var(--body); min-height:34px; padding:3px 8px; border-radius:8px; border:1.8px dashed var(--fig-k); background:var(--paper); color:var(--ink); cursor:pointer; }
.env4-sent > .env4-x, .env4-sent > button.env4-x{ color:var(--graphite); text-decoration:line-through; text-decoration-color:var(--pen); text-decoration-thickness:2px; border-color:transparent; opacity:.75; }
.env4-sent > button.env4-s, .env4-hit{ border:2px solid var(--fig-k) !important; background:color-mix(in srgb, var(--fig-k) 18%, var(--paper)) !important; }
.env4-gap{ display:inline-block; min-width:46px; text-align:center; border-bottom:2.5px solid var(--ink); font-weight:800; color:var(--fig-k); }
.env4-big{ text-align:center; font-size:1.3rem; font-weight:700; line-height:1.3; padding:11px 6px; border:1.5px solid var(--line); border-radius:10px; background:var(--paper); }
.env4-big b{ color:var(--fig-k); font-weight:800; } .env4-big i{ font-style:normal; color:#fff; background:var(--fig-s); border-radius:5px; padding:0 5px; margin-left:1px; }
.env4-rows{ display:grid; gap:5px; }
.env4-rows > div{ display:grid; grid-template-columns:minmax(0,1fr) auto; gap:8px; align-items:center; border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:5px 9px; min-height:22px; color:var(--graphite); transition:background .3s, border-color .3s; }
.env4-rows > div.env4-on{ border-color:var(--fig-k); box-shadow:0 0 0 1px var(--fig-k); color:var(--ink); font-weight:700; background:color-mix(in srgb, var(--fig-k) 14%, var(--paper)); }
.env4-rows > div.env4-off{ opacity:.5; } .env4-rows > div > span + span{ font-weight:800; }
.env4-g{ display:grid; grid-template-columns:62px minmax(0,1fr); gap:6px 8px; align-items:center; }
.env4-g > b{ text-align:right; color:var(--graphite); font-weight:700; }
.env4-bx{ border:1.5px solid var(--line); border-radius:9px; background:var(--paper); padding:7px 10px; font-weight:700; display:flex; flex-wrap:wrap; gap:2px 8px; justify-content:space-between; align-items:center; font-size:1rem; }
.env4-bx small{ font:600 .78rem/1.2 var(--body); color:var(--graphite); } .env4-hit small{ color:var(--ink); }
.env4-two{ display:flex; gap:8px; align-items:center; justify-content:center; padding:12px 6px; border:2px dashed transparent; border-radius:14px; }
.env4-two > span{ border:2px solid var(--fig-k); border-radius:10px; background:var(--paper); padding:9px 10px; font-weight:800; font-size:.98rem; text-align:center; min-width:0; }
.env4-two.env4-one{ border:3px solid var(--fig-k); background:color-mix(in srgb, var(--fig-k) 14%, var(--paper)); } .env4-two.env4-one > span{ border-color:transparent; background:none; padding:9px 2px; }
.env4-mid{ text-align:center; margin-top:8px !important; }
.env4-map{ display:grid; gap:4px; }
.env4-map > div{ display:grid; grid-template-columns:minmax(0,1fr) auto; gap:8px; align-items:center; border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:2px 4px 2px 9px; font-weight:700; }
.env4-map > div.env4-on{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 14%, var(--paper)); }
.env4-map > div > span + span{ display:flex; gap:4px; }
.env4-map button{ font:800 .84rem/1 var(--body); min-width:36px; height:30px; border-radius:7px; border:1.5px solid var(--fig-k); background:var(--paper); color:var(--ink); cursor:pointer; }
.env4-map button[aria-pressed="true"]{ background:var(--fig-s); color:#fff; border-color:transparent; }
.env4-trail{ display:flex; gap:4px; justify-content:center; margin:8px 0; }
.env4-trail i{ font:700 .78rem/22px var(--body); width:22px; height:22px; border-radius:50%; text-align:center; border:1.5px solid var(--line); color:var(--graphite); }
.env4-trail i.env4-now{ border-color:var(--fig-k); color:var(--fig-k); border-width:2px; } .env4-trail i.env4-y{ background:var(--ok); border-color:var(--ok); color:#fff; }
.env4-ask{ text-align:center; font-weight:700; font-size:.98rem; min-height:44px; display:grid; place-items:center; }
.env4-tag{ border:2px solid var(--fig-k); border-radius:8px; padding:2px 7px; background:color-mix(in srgb, var(--fig-k) 18%, var(--paper)); }
@media (prefers-reduced-motion: reduce){ .env4-w *{ transition:none !important; } }
`;
  if (!document.getElementById('env4-css')) { const s = document.createElement('style'); s.id = 'env4-css'; s.textContent = CSS; document.head.appendChild(s); }
  const cx = (...a) => a.filter(Boolean).join(' ');
  const cap = s => s[0].toUpperCase() + s.slice(1);
  const Tabs = ({ n, items, v, set, cls, label }) => html`<div className="env4-tabs" role="group" aria-label=${label} style=${{ gridTemplateColumns: `repeat(${n}, minmax(0,1fr))` }}>${items.map((x, j) => html`<button key=${j} className=${cls ? cls(j) : ''} aria-pressed=${String(v === j)} onClick=${() => set(j)}>${x}</button>`)}</div>`;
  const Fig = ({ children, en, a, ar, bar }) => html`<figure className="fig"><div className="fig-stage"><div className="env4-w" dir="ltr">${children}</div></div><${Cap} en=${en} ar=${a} showAr=${ar} />${bar && html`<div className="fig-bar"><span className="grow"></span>${bar}</div>`}</figure>`;

  /* ── section 0: the map of all ten rules, grouped by where you look for the number ── */
  const MAP = [
    ['Look BEFORE it', [
      ['1', '"of"', 'A <b>bouquet</b> of yellow roses <b>lends</b> color.', 'الفاعل قبل كلمة of.'],
      ['5a', 'along with, as well as, besides, not, together with', '<b>Silver</b> as well as gold <b>is</b> a precious metal.', 'تجاهل العبارة وارجع للاسم اللي قبلها.'],
      ['5b', 'words between parentheses', '<b>Joe</b> (and his trusty mutt) <b>was</b> always welcome.', 'اللي بين القوسين مش محسوب.']]],
    ['Look AFTER it', [
      ['6', 'here, there', 'There <b>are</b> four <b>hurdles</b> to jump.', 'الفاعل الحقيقي بعد الفعل.'],
      ['8', 'a portion + "of": a lot, some, all, a third', 'A lot of the <b>pies have</b> disappeared.', 'مع الأجزاء بص على الاسم اللي بعد of.']]],
    ['The closest one', [['3', 'or, either/or, neither/nor', 'Neither the serving bowl nor the <b>plates go</b> on that shelf.', 'الفعل مع أقرب فاعل ليه.']]],
    ['Singular verb', [
      ['2', 'two singular subjects with or, either/or, neither/nor', 'Neither Juan nor Carmen <b>is</b> available.', 'اتنين مفرد وبنختار واحد، يبقى مفرد.'],
      ['7', 'a distance, a time or a sum of money as one unit', 'Three miles <b>is</b> too far to walk.', 'الكمية وحدة واحدة، يبقى مفرد.']]],
    ['Plural verb', [['4', '"and"', 'A car and a bike <b>are</b> my means of transportation.', 'كلمة and بتجمع، يبقى جمع (إلا الاسم المركب).']]],
    ['The meaning', [['9', 'group, jury, family, audience, population', 'All of my family <b>has</b> arrived OR <b>have</b> arrived.', 'حسب قصد الكاتب: وحدة واحدة ولا أفراد.']]],
    ['Always "were"', [['10', 'a wish, or contrary to fact', 'If Joe <b>were</b> here, you\'d be sorry.', 'أمنية أو عكس الواقع، يبقى were.']]]];
  function RuleMap({ ar }) {
    const [r, setR] = useState(null), hit = r && MAP.flatMap(g => g[1]).find(x => x[0] === r);
    return html`<${Fig} ar=${ar} en=${hit ? `<b>Rule ${hit[0]}</b>, signal: ${hit[1]}. ${hit[2]}` : 'Tap a rule. The row tells you <b>where to look</b> for the number.'} a=${hit ? 'القاعدة <bdi dir="ltr">' + hit[0] + '</bdi>: ' + hit[3] : 'دوس على رقم قاعدة. السطر بيقولك <b>تبص فين</b> عشان تعرف العدد.'}
      bar=${html`<button className="fig-btn" onClick=${() => setR(null)}>↻ Reset</button>`}>
      <div className="env4-map">${MAP.map(([l, rs]) => { const on = rs.some(x => x[0] === r); return html`<div key=${l} className=${on ? 'env4-on' : ''}><span>${l}</span><span>${rs.map(x => html`<button key=${x[0]} aria-pressed=${String(x[0] === r)} aria-label=${'Rule ' + x[0]} onClick=${() => setR(x[0])}>${x[0]}</button>`)}</span></div>`; })}</div></${Fig}>`;
  }

  /* ── section 7: which rule? Each question is tested on the words before the gap ── */
  const QS = [
    ['Is it a wish or an unreal idea?', s => /^(If|I wish)\b/.test(s), 'Rule 10', 'always <b>were</b>', 'دايمًا were'],
    ['Does it begin with here or there?', s => /^(Here|There)\b/.test(s), 'Rule 6', 'look <b>after</b> the verb', 'بص بعد الفعل'],
    ['Is there a phrase to ignore: "as well as", ( )?', s => /\b(as well as|along with|together with|besides)\b|, not |\(/.test(s), 'Rule 5', 'look <b>before</b> the phrase', 'بص قبل العبارة'],
    ['Are the subjects joined by or / nor?', s => /\b(or|nor)\b/.test(s), 'Rules 2, 3', 'the <b>closest</b> subject', 'أقرب فاعل للفعل'],
    ['Are the subjects joined by "and"?', s => /\band\b/.test(s), 'Rule 4', '<b>plural</b>, unless it is one thing', 'جمع، إلا لو حاجة واحدة'],
    ['Is there a portion before "of"?', s => /\b(lot|some|all|third|half|majority) of\b/i.test(s), 'Rule 8', 'look <b>after</b> "of"', 'بص بعد of'],
    ['Is there another word before "of"?', s => /\bof\b/.test(s), 'Rule 1', 'look <b>before</b> "of"', 'بص قبل of'],
    ['Is it a distance, a time or money?', s => /\b(miles|years|dollars|tons)\b/.test(s), 'Rule 7', 'one unit: <b>singular</b>', 'وحدة واحدة: مفرد'],
    ['Is it a collective noun?', s => /\b(team|family|jury|group|staff)\b/.test(s), 'Rule 9', 'the <b>meaning</b> decides', 'المعنى هو اللي بيحدد']];
  const PS = [['Silver as well as gold', 'is', 'a precious metal.'], ['A lot of the pies', 'have', 'disappeared.'], ['Here', 'are', 'your keys.'], ['A bouquet of yellow roses', 'lends', 'color to the room.'], ['If Joe', 'were', 'here, you\'d be sorry.'],
    ['Three miles', 'is', 'too far to walk.'], ['Neither my radio nor my television', 'is', 'working.'], ['Joe (and his trusty mutt)', 'was', 'always welcome.'], ['A car and a bike', 'are', 'my means of transportation.'], ['The water polo team', 'has', 'won the state championship.']];
  const ruleOf = s => QS.findIndex(q => q[1](s));
  function Path({ ar }) {
    const [k, setK] = useState(0), [q, setQ] = useState(0), [bad, setBad] = useState(false), [done, setDone] = useState(false), s = PS[k], end = ruleOf(s[0]), Q = QS[q];
    const go = j => { setK(j); setQ(0); setBad(false); setDone(false); };
    const ans = yes => { if (done) return; if (yes !== (q === end)) { setBad(true); return; } setBad(false); if (yes) setDone(true); else setQ(q + 1); };
    const en = done ? `<b>${Q[2]}:</b> ${Q[3]}. Verb: <b>${s[1]}</b>.` : bad ? `Look again at the words before the gap: the answer here is <b>${q === end ? 'yes' : 'no'}</b>.` : 'Read the words before the gap and answer. The first <b>yes</b> names the rule.';
    const a = done ? `القاعدة هي <bdi dir="ltr"><b>${Q[2]}</b></bdi>، يعني ${Q[4]}. والفعل <b>${s[1]}</b>.` : bad ? `بص تاني على الكلام اللي قبل الفراغ: الإجابة هنا <b>${q === end ? 'أيوه' : 'لأ'}</b>.` : 'اقرا اللي قبل الفراغ وجاوب. أول <b>Yes</b> بتقولك القاعدة.';
    return html`<${Fig} ar=${ar} en=${en} a=${a} bar=${html`<button className="fig-btn" onClick=${() => go(k)}>↻ Reset</button><button className="fig-btn solid" onClick=${() => go((k + 1) % PS.length)}>Next sentence ›</button>`}>
      <${Tabs} label="Sentence" n=${5} items=${PS.map((_, j) => j + 1)} v=${k} set=${go} />
      <div className="env4-sent" style=${{ minHeight: '64px' }}><b>${s[0]}</b><span className="env4-gap">${done ? s[1] : ' '}</span><span>${s[2]}</span></div>
      <div className="env4-trail" aria-hidden="true">${QS.map((_, j) => html`<i key=${j} className=${j < q ? 'env4-n' : j === q ? (done ? 'env4-y' : 'env4-now') : ''}>${j < q ? '✗' : j === q && done ? '✓' : j + 1}</i>`)}</div>
      <p className="env4-ask">${done ? html`<b>${Q[2]}</b>` : Q[0]}</p>
      <div style=${{ visibility: done ? 'hidden' : 'visible' }}><${Tabs} label="Answer" n=${2} items=${['Yes', 'No']} v=${null} set=${j => ans(j === 0)} /></div></${Fig}>`;
  }

  /* ── sections 1 to 3: "and" adds, the other phrases do not ── */
  const PAIR = [['The boss', 'his colleagues', 0, ['has', 'have'], 'been robbed.'], ['The employees', 'their colleagues', 1, ['has', 'have'], 'been robbed.'], ['The captain', 'his players', 0, ['is', 'are'], 'responsible.'], ['Joe', 'his trusty mutt', 0, ['was', 'were'], 'always welcome.']];
  const LINK = ['and', 'as well as', 'along with', 'together with', 'besides', 'not', '(and ...)'];
  function Ignore({ ar }) {
    const [k, setK] = useState(0), [j, setJ] = useState(1), p = PAIR[k], L = LINK[j], and = j === 0, par = j === 6, n = and ? 1 : p[2], v = p[3][n];
    const en = and ? '<b>Rule 4:</b> "and" adds. Two subjects, so the verb is plural.' : `<b>Rule ${par ? '5b' : '5a'}:</b> the crossed-out words are not part of the subject. <b>"${p[0]}"</b> is ${n ? 'plural' : 'singular'}, so: <b>${v}</b>.`;
    const a = and ? 'القاعدة 4: كلمة and بتجمع. فاعلين، يبقى الفعل جمع.' : `القاعدة <bdi dir="ltr">${par ? '5b' : '5a'}</bdi>: الكلام المشطوب مش من الفاعل. الفاعل <b>${p[0]}</b> ${n ? 'جمع' : 'مفرد'}، يبقى <b>${v}</b>.`;
    return html`<${Fig} ar=${ar} en=${en} a=${a} bar=${html`<button className="fig-btn solid" onClick=${() => setK((k + 1) % PAIR.length)}>Next subject ›</button>`}>
      <${Tabs} label="Joining words" n=${4} items=${LINK} v=${j} set=${setJ} />
      <div className="env4-sent"><b className="env4-tag">${p[0]}</b>${and ? html`<span>and</span><b className="env4-tag">${p[1]}</b>` : html`<span className="env4-x" style=${par ? null : { marginLeft: '-5px' }}>${par ? '(and ' + p[1] + ')' : ', ' + L + ' ' + p[1] + ','}</span>`}<span className="env4-gap">${v}</span><span>${p[4]}</span></div>
      <p className="env4-mid">What counts: <b>${p[0]}${and ? ' + ' + p[1] : ''}</b></p></${Fig}>`;
  }

  /* ── section 5: the amount as one unit, or as separate pieces ── */
  const AMT = [['Miles', 'Three miles', 3, 1, 'too far to walk.', 'one distance', 'مسافة واحدة'], ['Years', 'Five years', 5, 1, 'the maximum sentence for that offense.', 'one period of time', 'مدة واحدة'], ['Tons', 'Ten tons', 10, 1, 'a heavy load.', 'one load', 'حمل واحد'],
    ['Price', 'Ten dollars', 10, 1, 'a high price to pay.', 'one sum of money', 'مبلغ واحد'], ['Bills', 'Ten dollars', 10, 0, 'scattered on the floor.', 'ten separate dollar bills', '10 ورقات منفصلة']];
  const SPOT = [[24, 22, -18], [78, 70, 24], [118, 20, 8], [160, 74, -30], [206, 24, 16], [250, 66, -10], [292, 26, 28], [30, 80, 12], [120, 82, -14], [292, 84, -22]];
  function Unit({ ar }) {
    const [k, setK] = useState(0), d = AMT[k], one = d[3] === 1, w = 270 / d[2];
    return html`<${Fig} ar=${ar} en=${one ? `Here it is <b>${d[5]}</b>, considered as a unit: singular.` : 'Here we mean <b>ten separate dollar bills</b>: plural. This is the "BUT" of Rule 7.'} a=${one ? `هنا <b>${d[6]}</b>، يعني وحدة واحدة (unit)، يبقى الفعل مفرد.` : 'هنا بنتكلم عن <b>10 ورقات منفصلة</b>، يبقى الفعل جمع. ده استثناء القاعدة 7.'}
      bar=${html`<button className="fig-btn" disabled=${k === 0} onClick=${() => setK(k - 1)} aria-label="Previous step">‹ Back</button><button className="fig-btn" disabled=${k === AMT.length - 1} onClick=${() => setK(k + 1)} aria-label="Next step">Next ›</button>`}>
      <${Tabs} label="Amount" n=${5} items=${AMT.map(x => x[0])} v=${k} set=${setK} />
      <svg className="env4-svg" viewBox="0 0 320 108" role="img" aria-label=${one ? d[1] + ' drawn as one bar' : 'Ten bills lying apart'}>
        ${one && html`<rect x="17" y="27" width="286" height="46" rx="9" fill="none" stroke="var(--fig-k)" strokeWidth="3" />`}
        ${Array.from({ length: d[2] }, (_, j) => one ? html`<rect key=${j} x=${25 + j * w + 1} y="34" width=${w - 2} height="32" rx="3" fill="var(--fig-k)" opacity=".55" />` : html`<g key=${j} transform=${`translate(${SPOT[j][0]} ${SPOT[j][1]}) rotate(${SPOT[j][2]})`}><rect x="-19" y="-11" width="38" height="22" rx="3" fill="var(--paper)" stroke="var(--fig-k)" strokeWidth="2" /><text x="0" y="5" textAnchor="middle" fontSize="15" fontWeight="700">$</text></g>`)}
        ${one && html`<text x="160" y="97" textAnchor="middle" fontSize="16" fontWeight="700">${d[5]}</text>`}</svg>
      <p className="env4-big" style=${{ marginTop: '8px', fontSize: '1.08rem' }}>${d[1]} <b>${one ? 'is' : 'were'}</b> ${d[4]}</p></${Fig}>`;
  }

  /* ── section 6: a portion looks after "of", a thing looks before it ── */
  // [words, portion?, part of one pie, pies out of six, end of the sentence]
  const WORD = [['A lot of', 1, 5 / 6, 5, 'gone.'], ['A third of', 1, 1 / 3, 2, 'gone.'], ['All of', 1, 1, 6, 'gone.'], ['Some of', 1, 1 / 4, 3, 'gone.'], ['One of', 0, 0, 1, 'gone.'], ['The price of', 0, 0, 0, 'high.']];
  const wedge = (x, y, r, f) => { const t = f * 2 * Math.PI; return `M${x} ${y}L${x} ${y - r}A${r} ${r} 0 ${f > .5 ? 1 : 0} 1 ${(x + r * Math.sin(t)).toFixed(1)} ${(y - r * Math.cos(t)).toFixed(1)}Z`; };
  function Portion({ ar }) {
    const [k, setK] = useState(0), [m, setM] = useState(false), d = WORD[k], por = d[1] === 1, many = m || k === 4, v = (por ? many : false) ? 'are' : 'is', noun = many ? 'pies' : 'pie';
    const en = por ? `<b>Rule 8:</b> "${d[0].toLowerCase()}" is a portion. Look <b>after</b> "of": <b>${noun}</b>, ${many ? 'plural' : 'singular'}.` : `<b>Rule 1:</b> "${d[0].toLowerCase()}" is not a portion. Look <b>before</b> "of": <b>${k === 4 ? 'one' : 'price'}</b>, singular.`;
    const a = por ? `القاعدة 8: دي كلمة جزء، فبص <b>بعد</b> of. الاسم <b>${noun}</b> ${many ? 'جمع' : 'مفرد'}.` : `القاعدة 1: دي مش كلمة جزء، فبص <b>قبل</b> of. الفاعل <b>${k === 4 ? 'one' : 'price'}</b> مفرد.`;
    return html`<${Fig} ar=${ar} en=${en} a=${a} bar=${html`<button className="fig-btn solid" disabled=${k === 4} onClick=${() => setM(!m)}>${many ? 'Change to one pie' : 'Change to many pies'}</button>`}>
      <${Tabs} label="Words before the noun" n=${3} items=${WORD.map(x => x[0])} v=${k} set=${setK} />
      <svg className="env4-svg" viewBox="0 0 320 84" role="img" aria-label=${many ? 'Six pies; the ones that are gone are dashed' : 'One pie; the part that is gone is dashed'}>
        ${many ? [0, 1, 2, 3, 4, 5].map(j => html`<circle key=${j} cx=${35 + j * 50} cy="42" r="20" fill=${j < d[3] ? 'none' : 'var(--fig-k)'} stroke="var(--fig-k)" strokeWidth="2.5" strokeDasharray=${j < d[3] ? '5 4' : null} />`)
          : html`<circle cx="160" cy="42" r="37" fill=${d[2] === 1 ? 'none' : 'var(--fig-k)'} stroke="var(--fig-k)" strokeWidth="2.5" strokeDasharray=${d[2] === 1 ? '5 4' : null} />${d[2] > 0 && d[2] < 1 && html`<path d=${wedge(160, 42, 37, d[2])} fill="var(--paper)" stroke="var(--fig-k)" strokeWidth="2" strokeDasharray="5 4" />`}`}</svg>
      <div className="env4-sent" style=${{ minHeight: '60px', marginTop: '6px' }}><b className=${por ? '' : 'env4-tag'}>${d[0].replace(/ of$/, '')}</b><span>of the</span><b className=${por ? 'env4-tag' : ''}>${noun}</b><span className="env4-gap">${v}</span><span>${d[4]}</span></div></${Fig}>`;
  }

  /* ── sections 8 and 9: one unit or the members, and staying consistent ── */
  function Staff({ ar }) {
    const [v, setV] = useState(0), [p, setP] = useState(1), [mem, setMem] = useState(false), ok = mem ? v === 1 && p === 1 : v === p;
    const en = mem ? (ok ? '<b>Even better:</b> "staff members" is clearly plural, so are and they fit.' : '"staff members" is plural: it needs <b>are</b> and <b>they</b>.') : ok ? (v ? '<b>Consistent:</b> are + they. The writer thinks of the members.' : '<b>Consistent:</b> is + it ‡. The writer thinks of one unit.') : `<b>Flawed:</b> ${v ? 'plural "are" with singular "it"' : 'singular "is" with plural "they"'} for the same staff.`;
    const a = mem ? (ok ? 'الأحسن كمان: تعبير staff members جمع صريح، فبيمشي مع are و they.' : 'تعبير staff members جمع، محتاج <b>are</b> و <b>they</b>.') : ok ? (v ? 'ثابت: كلمة are مع they. الكاتب بيفكر في الأفراد.' : 'ثابت: كلمة is مع it ‡. الكاتب بيفكر في وحدة واحدة.') : 'غلط: نفس الكلمة مرة مفرد ومرة جمع في جملة واحدة.';
    const man = x => html`<g key=${x} transform=${`translate(${x} 0)`}><circle cx="0" cy="24" r="8" fill="var(--fig-k)" /><path d="M-13 52C-13 30 13 30 13 52Z" fill="var(--fig-k)" />${v === 1 && html`<rect x="-19" y="8" width="38" height="52" rx="8" fill="none" stroke="var(--graphite)" strokeWidth="2" strokeDasharray="5 4" />`}</g>`;
    return html`<${Fig} ar=${ar} en=${en} a=${a} bar=${html`<button className="fig-btn solid" onClick=${() => setMem(!mem)}>${mem ? 'Say "staff"' : 'Say "staff members"'}</button>`}>
      <svg className="env4-svg" viewBox="0 0 320 70" role="img" aria-label=${v ? 'Five people, each in a separate frame' : 'Five people in one frame'}>${[60, 110, 160, 210, 260].map(man)}${v === 0 && html`<rect x="34" y="5" width="252" height="58" rx="12" fill="none" stroke="var(--fig-k)" strokeWidth="3" />`}</svg>
      <div className="env4-g" style=${{ margin: '8px 0 0' }}><b>verb</b><div><${Tabs} label="Verb" n=${2} items=${['is', 'are']} v=${v} set=${setV} /></div><b>pronoun</b><div><${Tabs} label="Pronoun" n=${2} items=${['it wants', 'they want']} v=${p} set=${setP} /></div></div>
      <p className="env4-big" style=${{ fontSize: '1.05rem' }}>The staff${mem ? ' members' : ''} <b>${v ? 'are' : 'is'}</b> deciding how <b>${p ? 'they want' : 'it wants'}</b> to vote. <span style=${{ color: ok ? 'var(--ok)' : 'var(--pen)' }}>${ok ? '✓' : '✗'}</span></p></${Fig}>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'en-rule-map': RuleMap, 'en-which-rule': Path, 'en-ignore': Ignore, 'en-unit': Unit, 'en-portion': Portion, 'en-staff': Staff });
})();

/* ── part L5 ── */
/* ── part L5 ── */
// English visuals, Lecture 5 (confusing words, American versus British English): the article by its sound, "he cached his cash in a cache", compare to / with,
// e.g. and i.e. in the family, how the language crossed the sea, and an American / British switch. Everything comes from the lecture's notes; our own examples say so.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar } = window.FIGKIT;
  const CSS = `
.env5-w{ max-width:460px; margin:0 auto; color:var(--ink); font-size:.88rem; line-height:1.35; }
.env5-w p{ margin:0; }
.env5-svg{ display:block; width:100%; height:auto; max-width:460px !important; margin:0 auto; }
.env5-svg text{ fill:var(--ink); font-family:var(--body); }
.env5-svg text.env5-mu{ fill:var(--graphite); } .env5-svg text.env5-k{ fill:var(--fig-k); font-weight:700; } .env5-svg text.env5-wh{ fill:#fff; font-weight:700; }
.env5-bx{ fill:var(--paper); stroke:var(--graphite); stroke-width:1.6; transition:fill .4s, stroke .4s; }
.env5-bx.env5-on{ fill:color-mix(in srgb, var(--fig-k) 22%, var(--paper)); stroke:var(--fig-k); stroke-width:2.6; }
.env5-ln{ fill:none; stroke:var(--graphite); stroke-width:2; } .env5-ln.env5-on{ stroke:var(--fig-k); stroke-width:3; }
.env5-mv{ transition:transform 1s ease-in-out; }
.env5-sen{ text-align:center; font:700 1.02rem/1.45 var(--body); margin:0 0 8px !important; }
.env5-sen mark{ background:color-mix(in srgb, var(--fig-k) 28%, var(--paper)); color:var(--ink); border-radius:5px; padding:1px 4px; }
.env5-big{ text-align:center; font:800 1.35rem/1.3 var(--body); border:2px solid var(--fig-k); border-radius:10px; background:var(--paper); padding:9px 6px; }
.env5-big i{ font-style:normal; color:var(--fig-k); }
.env5-two{ display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:7px; margin-top:8px; }
.env5-card{ border:1.5px solid var(--line); border-radius:9px; background:var(--paper); padding:7px 8px; text-align:center; min-width:0; }
.env5-card.env5-on{ border-color:var(--fig-k); box-shadow:0 0 0 1px var(--fig-k); }
.env5-card small{ display:block; font-size:.8rem; color:var(--graphite); }
.env5-card b{ display:block; font-size:1.05rem; line-height:1.3; overflow-wrap:anywhere; } .env5-card b i{ font-style:normal; color:var(--fig-k); text-decoration:underline; text-underline-offset:3px; }
.env5-bins{ display:grid; grid-template-columns:1fr 1fr 1.35fr; gap:6px; margin-top:8px; }
.env5-bins div{ border:1.5px dashed var(--line); border-radius:9px; background:var(--paper); text-align:center; padding:7px 2px; font-weight:700; color:var(--graphite); }
.env5-bins div.env5-on{ border:2px solid var(--ok); background:color-mix(in srgb, var(--ok) 16%, var(--paper)); color:var(--ink); }
.env5-tabs{ display:grid; gap:6px; margin-bottom:9px; }
.env5-tabs button{ font:700 .84rem/1.2 var(--body); min-height:36px; padding:5px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.env5-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.env5-meter{ display:grid; grid-template-columns:62px minmax(0,1fr) 42px; gap:6px; align-items:center; margin-top:8px; font-weight:600; }
.env5-meter > i{ display:block; height:20px; border-radius:5px; background:var(--fig-k); transition:width .3s; } .env5-meter > i.env5-g{ background:var(--graphite); }
.env5-rg{ display:block; width:100%; margin:9px 0 0; accent-color:var(--fig-k); }
.env5-ver{ text-align:center; font-weight:700; margin-top:9px !important; border-top:1.5px dashed var(--line); padding-top:7px; }
@media (prefers-reduced-motion: reduce){ .env5-mv, .env5-bx, .env5-meter > i{ transition:none; } }
`;
  if (!document.getElementById('env5-css')) { const s = document.createElement('style'); s.id = 'env5-css'; s.textContent = CSS; document.head.appendChild(s); }
  const T = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;
  const on = b => b ? ' env5-on' : '';
  const Tabs = ({ n, items, v, set, label }) => html`<div className="env5-tabs" style=${{ gridTemplateColumns: `repeat(${n}, minmax(0,1fr))` }}>${items.map((x, j) => html`<button key=${j} aria-pressed=${String(v === j)} aria-label=${label ? label + ' ' + x : null} onClick=${() => set(j)}>${x}</button>`)}</div>`;
  const Person = ({ x, y, c, s = 1 }) => html`<g transform=${`translate(${x} ${y}) scale(${s})`} fill=${c}><circle cx="0" cy="-15" r="9" /><path d="M-15 15C-15 -7 15 -7 15 15Z" /></g>`;

  /* ── section 0: the sound decides. The article is worked out from what you hear, not typed ── */
  const WORDS = [
    ['hotel', 'h', 'h', 'The h is pronounced.', 'حرف الـ h هنا بيتنطق.'],
    ['honor', 'h', 'o', 'The h is silent.', 'حرف الـ h هنا ساكت.'],
    ['usual day', 'u', 'yoo', 'This u says "yoo", and y is a consonant sound.', 'حرف الـ u هنا بيتنطق «يو»، وده صوت ساكن.'],
    ['unusual day', 'u', 'u', 'One small "un" changes everything.', 'مجرد un في الأول غيّرت الصوت.'],
    ['U-turn', 'U', 'yoo', 'The name of the letter U starts with "y".', 'اسم حرف الـ U بيبدأ بصوت «ي».'],
    ['HMO plan', 'H', 'aitch', 'We say the name of the letter: "aitch".', 'في الاختصار بننطق اسم الحرف: «إيتش».'],
    ['NAACP convention', 'N', 'en', 'N is a consonant letter, but its name is "en".', 'حرف N ساكن، بس اسمه «إن».'],
    ['nice apple', 'n', 'n', 'Look at the word directly after the blank ‡: nice, not apple.', 'بص على الكلمة اللي بعد الفراغ على طول ‡: هي nice مش apple.'],
    ['engineers', 'e', 'e', 'Stop! It is plural, and a / an mean one.', 'استنى! دي جمع، و a و an معناهم واحد.', true]];
  function ArticleEar({ ar }) {
    const S = WORDS.map(([w, see, hear, e, a, pl]) => { const v = /^[aeiou]/.test(hear), b = pl ? 2 : v ? 1 : 0;
      return { w, see, hear, v, b, en: `${e} ${pl ? 'So: <b>no article</b>.' : `${v ? 'Vowel' : 'Consonant'} sound → <b>${v ? 'an' : 'a'}</b>.`}`, ar: `${a} ${pl ? 'يبقى <b>من غير أداة</b>.' : `الصوت ${v ? 'متحرك' : 'ساكن'}، يبقى <b>${v ? 'an' : 'a'}</b>.`}` }; });
    const [i, ctl] = useSteps(S.length, 3400), s = S[i];
    return html`<figure className="fig"><div className="fig-stage"><div className="env5-w" dir="ltr">
      <p className="env5-big">${s.b === 2 ? '' : html`<i>${s.b ? 'an' : 'a'}</i> `}${s.w}</p>
      <div className="env5-two"><div className="env5-card"><small>You see the letter</small><b>${s.see}</b></div><div className="env5-card env5-on"><small>You hear</small><b>"${s.hear}"</b></div></div>
      <div className="env5-bins">${['a', 'an', 'no article'].map((x, j) => html`<div key=${j} className=${j === s.b ? 'env5-on' : ''}>${x}</div>`)}</div></div></div>
      <${Cap} en=${s.en} ar=${s.ar} showAr=${ar} /><${Bar} steps=${S} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 3: the book's sentence, one word at a time ── */
  function CachedCash({ ar }) {
    const steps = [
      { en: '<b>cash</b> (noun): money in coins or notes.', ar: 'كلمة <b>cash</b> هنا اسم: فلوس، ورق أو معدن.' },
      { en: '<b>cached</b> (verb): hid treasure in a secret place.', ar: 'كلمة <b>cached</b> هنا فعل: خبّى حاجة قيّمة في مكان سري.' },
      { en: '<b>cache</b> (noun): the hiding place. The hidden supply itself is also called a cache.', ar: 'كلمة <b>cache</b> هنا اسم: المخبأ. والحاجات المتخبية نفسها اسمها cache برضه.' },
      { en: '<b>cachet</b> is not in the sentence. It means <b>prestige, distinction</b>: the cachet of Paris.', ar: 'كلمة <b>cachet</b> مش في الجملة، ومعناها <b>هيبة ومكانة</b>، زي مكانة باريس.' }];
    const [i, ctl] = useSteps(4, 3600), m = (j, w) => i === j ? html`<mark>${w}</mark>` : w;
    const note = (x, y) => html`<g transform=${`translate(${x} ${y})`}><rect x="-27" y="-14" width="54" height="28" rx="4" fill="var(--paper)" stroke="var(--ok)" strokeWidth="2.2" /><circle r="8" fill="none" stroke="var(--ok)" strokeWidth="2.2" /></g>`;
    return html`<figure className="fig"><div className="fig-stage"><div className="env5-w" dir="ltr">
      <p className="env5-sen">${i === 3 ? html`Few cities can match the <mark>cachet</mark> of Paris.` : html`He ${m(1, 'cached')} all of his ${m(0, 'cash')} in a ${m(2, 'cache')}.`}</p>
      ${i === 3 ? html`<svg className="env5-svg" viewBox="0 0 320 140" role="img" aria-label="A tower with a star above it, for prestige">
        <path d="M160 26L138 122H152L160 92L168 122H182Z" className="env5-bx env5-on" strokeLinejoin="round" /><path d="M147 82H173" className="env5-ln env5-on" />
        <path d="M160 2l3.6 7.4 8.2 1-6 5.6 1.5 8-7.3-4-7.3 4 1.5-8-6-5.6 8.2-1z" fill="var(--warn)" /><text x="70" y="76" textAnchor="middle" fontSize="16" className="env5-k">prestige</text><text x="250" y="76" textAnchor="middle" fontSize="16" className="env5-k">distinction</text><path d="M20 123H300" className="env5-ln" /></svg>`
        : html`<svg className="env5-svg" viewBox="0 0 320 140" role="img" aria-label="Money moves from a man to a secret box under the ground">
        <path d="M4 82H196V132H304V82H316" className="env5-ln" /><${Person} x=${46} y=${66} c="var(--graphite)" />
        <rect x="206" y="90" width="88" height="36" rx="5" className=${'env5-bx' + on(i === 2)} />
        <g className="env5-mv" style=${{ transform: `translate(${i === 0 ? 112 : 250}px, ${i === 0 ? 48 : 108}px)` }}>${note(-4, -4)}${note(4, 4)}</g>
        ${i === 1 && html`<path d="M148 44C200 20 240 34 250 74M250 78l-8 -9M250 78l6 -10" className="env5-ln env5-on" />`}
        <text x=${i === 0 ? 114 : 250} y=${i === 0 ? 20 : 22} textAnchor="middle" fontSize="16" className="env5-k">${['cash = money', 'he hides it', 'hiding place'][i]}</text>
        <text x="96" y="110" textAnchor="middle" fontSize="15" className="env5-mu">under the ground →</text></svg>`}</div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 4: an opinion you choose, or a measurement you can check (both laptops are our own example) ── */
  function CompareTwo({ ar }) {
    const [m, setM] = useState(0), [o, setO] = useState(0), [b, setB] = useState(35), a = 20, d = Math.abs(b - a);
    const OP = ['a turtle', 'a heater', 'an old friend'];
    const cap = m === 0 ? { en: '<b>compare to</b>: an opinion or an observation. Change it: every choice is fine, because nobody can measure it.', ar: 'التعبير <b>compare to</b> رأي أو ملاحظة. غيّر التشبيه براحتك: كله ماشي، لأن محدش يقدر يقيسه.' }
      : { en: '<b>compare with</b>: side by side, similarities and differences, fair and impartial. Another person can <b>verify</b> it.', ar: 'التعبير <b>compare with</b> بيحط الاتنين جنب بعض بحياد، وأي حد يقدر <b>يتأكد</b> من النتيجة.' };
    return html`<figure className="fig"><div className="fig-stage"><div className="env5-w" dir="ltr">
      <${Tabs} n=${2} items=${['compare ... to', 'compare ... with']} v=${m} set=${setM} />
      ${m === 0 ? html`<div><p className="env5-sen">He compared his old laptop <mark>to</mark> ${OP[o]}.</p>
        <${Tabs} n=${3} items=${OP} v=${o} set=${setO} label="Compare to" />
        <p className="env5-ver">Can we verify it? No, it is personal.</p></div>`
      : html`<div><p className="env5-sen">We compared the speed of laptop A <mark>with</mark> the speed of laptop B.</p>
        <p style=${{ textAlign: 'center' }}>Seconds to open the same file (our numbers)</p>
        <div className="env5-meter"><span>Laptop A</span><i style=${{ width: a * 2 + '%' }}></i><span>${a} s</span></div>
        <div className="env5-meter"><span>Laptop B</span><i className="env5-g" style=${{ width: b * 2 + '%' }}></i><span>${b} s</span></div>
        <input className="env5-rg" type="range" min="5" max="50" step="5" value=${b} aria-label="Seconds of laptop B" onInput=${e => setB(+e.target.value)} onChange=${e => setB(+e.target.value)} />
        <p className="env5-ver">${d ? `${b > a ? 'A' : 'B'} is faster by ${d} seconds.` : 'They are the same.'} Verify it? Yes.</p></div>`}</div></div>
      <${Cap} ...${cap} showAr=${ar} /></figure>`;
  }

  /* ── section 6: one sentence, two abbreviations, two different families ── */
  function EgIe({ ar }) {
    const steps = [
      { en: 'The book\'s sentence. Who is vegetarian in this family? The two small letters decide.', ar: 'دي جملة الكتاب. مين النباتي في العيلة دي؟ الاختصار الصغير هو اللي بيحدد.' },
      { en: '<b>i.e.</b> = "that is". Mom and Uncle Jake are the <b>only</b> ones who don\'t eat meat.', ar: 'الاختصار <bdi dir="ltr"><b>i.e.</b></bdi> معناه «يعني». هما الاتنين <b>بس</b> اللي مش بياكلوا لحمة.' },
      { en: '<b>e.g.</b> = "for example". Mom and Uncle Jake are two examples. There are <b>other</b> vegetarians <b>besides</b> them.', ar: 'الاختصار <bdi dir="ltr"><b>e.g.</b></bdi> معناه «مثلًا». الاتنين دول مجرد مثال، وفيه نباتيين <b>تانيين</b> غيرهم.' }];
    const [i, ctl] = useSteps(3, 4600), P = ['Mom', 'Jake', '', '', '', ''];
    // i.e.: the two named are all of them; e.g.: the two named and some of the others (which others, the sentence does not say)
    const veg = j => i === 1 ? j < 2 : i === 2 ? j < 4 : false;
    return html`<figure className="fig"><div className="fig-stage"><div className="env5-w" dir="ltr">
      <p className="env5-sen">Certain members of my family (<mark>${['____', 'i.e.', 'e.g.'][i]}</mark>, Mom and Uncle Jake) are vegetarians.</p>
      <svg className="env5-svg" viewBox="0 0 320 112" role="img" aria-label="Six members of a family; the vegetarians are coloured">
        ${P.map((n, j) => { const x = 32 + j * 51; return html`<g key=${j}>${veg(j) && html`<rect x=${x - 23} y="6" width="46" height="56" rx="8" className="env5-bx env5-on" />`}<${Person} x=${x} y=${42} c=${veg(j) ? 'var(--ok)' : 'var(--graphite)'} /><text x=${x} y="80" textAnchor="middle" fontSize="15" fontWeight="700">${n || (i === 2 && veg(j) ? '?' : '')}</text></g>`; })}
        <text x="160" y="104" textAnchor="middle" fontSize="15.5" className="env5-k">${['Who is vegetarian?', 'only these two: the full meaning', 'these two and others: some examples'][i]}</text></svg></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 9: how one language became two ── */
  function SeaStory({ ar }) {
    const steps = [
      { y: '16th century', l: '', r: '', en: 'Colonization efforts begin. England\'s first attempts at permanent colonies <b>fail</b>.', ar: 'محاولات الاستعمار بدأت، وأول محاولات إنجلترا <b>فشلت</b>.' },
      { y: '1607', l: 'Jamestown', r: '', en: 'The first <b>permanent British colony</b>: Jamestown, Virginia.', ar: 'أول مستعمرة بريطانية <b>دايمة</b> كانت Jamestown في Virginia.' },
      { y: '16th to 17th century', l: 'English', r: 'English', en: 'The language arrives by sea. Spelling is <b>not standardized</b> yet.', ar: 'اللغة وصلت بالبحر، ولسه الـ spelling <b>مالوش قواعد ثابتة</b>.' },
      { y: 'The first dictionaries', l: 'Webster', r: 'London', en: 'London-based scholars fix British spelling. <b>Noah Webster</b> fixes American spelling, allegedly to show cultural independence.', ar: 'علماء لندن ثبّتوا الـ spelling البريطاني، و <b>Noah Webster</b> ثبّت الأمريكي، وبيتقال عشان يبيّن الاستقلال الثقافي.' },
      { y: 'The sound of r', l: 'haRd, faR', r: 'soft r', en: 'The settlers keep the r: <b>rhotic speech</b>. In the UK the higher classes soften it, people copy them, and it spreads in the <b>south of England</b>.', ar: 'المستوطنين فضلوا ينطقوا الـ r، وده اسمه <b>rhotic</b>. وفي بريطانيا الطبقة العليا خففتها، والناس قلدتهم في <b>جنوب إنجلترا</b>.' }];
    const [i, ctl] = useSteps(5, 4600), s = steps[i];
    return html`<figure className="fig"><div className="fig-stage"><svg className="env5-svg" viewBox="0 0 320 170" role="img" aria-label="America on the left, the UK on the right and a ship on the ocean between them">
      <rect x="0" y="34" width="320" height="136" rx="10" fill="color-mix(in srgb, var(--fig-k) 9%, var(--paper))" />
      <text x="160" y="20" textAnchor="middle" fontSize="17" className="env5-k">${s.y}</text>
      <path d="M0 44H88L108 72L94 104L104 134L84 170H0Z" className=${'env5-bx' + on(i > 0)} /><path d="M236 58L262 44H320V170H250L234 130L244 96Z" className=${'env5-bx' + on(i !== 1)} />
      <text x="46" y="68" textAnchor="middle" fontSize="15" fontWeight="700">America</text><text x="283" y="68" textAnchor="middle" fontSize="15" fontWeight="700">UK</text>
      ${s.l && html`<text x="49" y="104" textAnchor="middle" fontSize="15" className="env5-k">${s.l}</text>`}${s.r && html`<text x="281" y="104" textAnchor="middle" fontSize="15" className="env5-k">${s.r}</text>`}
      ${i === 1 && html`<circle cx="82" cy="122" r="6" fill="var(--pen)" />`}
      ${i === 3 && [47, 281].map(x => html`<path key=${x} d=${`M${x} 122C${x - 8} 115 ${x - 18} 115 ${x - 24} 118V144C${x - 18} 141 ${x - 8} 141 ${x} 148C${x + 8} 141 ${x + 18} 141 ${x + 24} 144V118C${x + 18} 115 ${x + 8} 115 ${x} 122V148`} fill="var(--paper)" stroke="var(--fig-k)" strokeWidth="2" strokeLinejoin="round" />`)}
      <g className="env5-mv" style=${{ transform: `translate(${[190, 132, 132, 170, 170][i]}px, 122px)`, opacity: i > 2 ? .35 : 1 }}><path d="M-22 6H22L14 18H-14Z" fill="var(--graphite)" /><path d="M0 4V-26L18 -2H0M-3 -20L-16 -2H-3" fill="var(--paper)" stroke="var(--graphite)" strokeWidth="2" strokeLinejoin="round" /></g>
      ${i === 0 && html`<path d="M140 98l22 22M162 98l-22 22" stroke="var(--pen)" strokeWidth="4" strokeLinecap="round" />`}</svg></div>
      <${Cap} en=${s.en} ar=${s.ar} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── sections 10 to 12: the switch. The letters that differ are found by comparing the two words ── */
  const SP = [['encyclopedia', 'encyclopaedia', '-e-', '-ae- / -oe-'], ['burned', 'burnt', '-ed', '-t'], ['defense', 'defence', '-ense', '-ence'], ['canceled', 'cancelled', '-el-', '-ell-'], ['organize', 'organise', '-ize', '-ise'], ['enroll', 'enrol', '-ll-', '-l-'], ['catalog', 'catalogue', '-og', '-ogue']];
  const VO = [['pants', 'trousers', 'بنطلون'], ['apartment', 'flat', 'شقة'], ['truck', 'lorry', 'عربية نقل'], ['French fries', 'chips', 'بطاطس محمرة'], ['chips', 'crisps', 'شيبسي'], ['vacation', 'holiday', 'إجازة'], ['cookie', 'biscuit', 'بسكويت'], ['store', 'shop', 'محل']];
  const GR = [['The band is playing.', 'The band are playing.', 'Collective noun: singular in American; British is singular or plural, and the plural is most often used.', 'الاسم الجمعي: الأمريكي بيعامله مفرد، والبريطاني مفرد أو جمع، والأغلب جمع.'],
    ['will / should', 'shall', 'Formal speech: the British are more likely to use shall.', 'في الكلام الرسمي البريطاني بيميل لـ shall.'], ['gotten', 'got', 'The past participle of get.', 'التصريف التالت من get.'], ["don't need to", "needn't", 'It is not necessary.', 'معناها مش لازم.'],
    ['on (time)', 'at (time)', 'Our example ‡: on the weekend / at the weekend.', 'مثال من عندنا ‡ على الوقت، وهو كلمة weekend: الأمريكي on والبريطاني at.'], ['in (place)', 'at (place)', 'Our example ‡: in school / at school.', 'مثال من عندنا ‡ على المكان، وهو كلمة school: الأمريكي in والبريطاني at.']];
  const diff = (x, y) => { let p = 0; while (p < x.length && p < y.length && x[p] === y[p]) p++; let q = 0; while (q < x.length - p && q < y.length - p && x[x.length - 1 - q] === y[y.length - 1 - q]) q++;
    const f = w => w.slice(0, p) + (w.length - q > p ? '<i>' + w.slice(p, w.length - q) + '</i>' : '') + w.slice(w.length - q); return [f(x), f(y)]; };
  function UsUk({ ar }) {
    const [m, setM] = useState(0), [k, setK] = useState(0), R = [SP, VO, GR][m], r = R[k], [a, b] = m === 0 ? diff(r[0], r[1]) : [r[0], r[1]];
    const cap = m === 0 ? { en: `Pattern ${k + 1}: American <b>${r[2]}</b>, British <b>${r[3]}</b>. The letters that differ are underlined.`, ar: `النمط رقم ${k + 1}، والحروف المختلفة تحتها خط.` }
      : m === 1 ? { en: r[0] === 'chips' || r[1] === 'chips' ? 'The trap: <b>chips</b> is in both countries, with two different meanings.' : 'One thing, two names.', ar: (r[0] === 'chips' || r[1] === 'chips' ? 'الفخ: كلمة <b>chips</b> موجودة في البلدين بمعنيين مختلفين. هنا المقصود ' : 'نفس الحاجة باسمين: ') + '<b>' + r[2] + '</b>.' }
      : { en: r[2], ar: r[3] };
    return html`<figure className="fig"><div className="fig-stage"><div className="env5-w" dir="ltr">
      <${Tabs} n=${3} items=${['Spelling', 'Words', 'Grammar']} v=${m} set=${j => { setM(j); setK(0); }} />
      <${Tabs} n=${R.length} items=${R.map((_, j) => String(j + 1))} v=${k} set=${setK} label="Pair" />
      <div className="env5-two"><div className="env5-card env5-on"><small>American</small><b>${T(a)}</b></div><div className="env5-card env5-on"><small>British</small><b>${T(b)}</b></div></div></div></div>
      <${Cap} ...${cap} showAr=${ar} /></figure>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'en-article-ear': ArticleEar, 'en-cached-cash': CachedCash, 'en-compare-two': CompareTwo, 'en-eg-ie': EgIe, 'en-sea-story': SeaStory, 'en-us-uk': UsUk });
})();

/* ── part L6 ── */
/* ── part L6 ── */
// English Language visuals, Lecture 6 (Reading Unit 1: What Is a Computer?): switches and cores, accept / perform / supply, the input and output figure, the three decisions,
// the synonym and antonym exercise as a game, spot the false word. Everything comes from the text and its exercises as the notes give them.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar, pop, calm } = window.FIGKIT;
  const CSS = `
.env6-w{ max-width:440px; margin:0 auto; color:var(--ink); font-size:.88rem; line-height:1.35; }
.env6-w p{ margin:0; }
.env6-svg{ display:block; width:100% !important; height:auto; max-width:420px !important; margin:0 auto; }
.env6-svg text{ fill:var(--ink); font-family:var(--body); }
.env6-svg text.env6-mu{ fill:var(--graphite); } .env6-svg text.env6-k{ fill:var(--fig-k); font-weight:700; }
.env6-tabs{ display:grid; gap:6px; margin-bottom:9px; }
.env6-tabs button{ font:700 .82rem/1.2 var(--body); min-height:34px; min-width:0; padding:4px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.env6-tabs button.env6-ok{ border-color:var(--ok); } .env6-tabs button.env6-no{ border-color:var(--warn); }
.env6-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.env6-card{ border:1.5px solid var(--line); border-radius:9px; background:var(--paper); padding:7px 9px; min-width:0; transition:border-color .4s, background .4s; }
.env6-card b{ display:block; } .env6-card small{ display:block; font-size:.78rem; color:var(--graphite); }
.env6-card.env6-on{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 14%, var(--paper)); }
.env6-two{ display:grid; grid-template-columns:1fr 1fr; gap:7px; } .env6-three{ display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:6px; }
.env6-dn{ text-align:center; color:var(--fig-k); font-weight:800; line-height:1.2; padding:2px 0; }
.env6-sent{ border:1.5px solid var(--line); border-radius:9px; background:var(--paper); padding:9px 8px; min-height:118px; display:flex; flex-wrap:wrap; gap:5px 3px; align-content:flex-start; }
.env6-sent button{ font:600 .95rem/1.2 var(--body); min-height:30px; padding:3px 6px; border-radius:6px; border:1.5px dashed var(--line); background:transparent; color:var(--ink); cursor:pointer; }
.env6-sent button.env6-ok{ border:2px solid var(--ok); background:color-mix(in srgb, var(--ok) 18%, var(--paper)); }
.env6-sent button.env6-no{ border:2px solid var(--warn); text-decoration:line-through; }
.env6-word{ text-align:center; border:1.5px solid var(--line); border-radius:9px; background:var(--paper); padding:8px; margin-bottom:8px; }
.env6-word b{ display:block; font-size:1.2rem; color:var(--fig-k); }
@media (prefers-reduced-motion: reduce){ .env6-card{ transition:none; } }
.env6-four{ display:grid; grid-template-columns:repeat(4, minmax(0,1fr)); gap:6px; margin-top:4px; }
.env6-unit{ font:700 .84rem/1.2 var(--body); border:1.5px solid var(--line); border-radius:9px; background:var(--paper); color:var(--ink); padding:5px 2px; cursor:pointer; min-height:62px; }
.env6-unit.env6-lit{ border-color:var(--fig-k); } .env6-unit span{ display:block; }
.env6-ic{ width:46px !important; height:33px !important; margin:0 auto 2px !important; }
.env6-stg{ margin-bottom:8px; } .env6-stg span{ text-align:center; font-weight:700; font-size:.82rem; padding:5px 2px; border-radius:99px; border:1.5px solid var(--line); background:var(--paper); }
.env6-stg span.env6-lit{ background:var(--fig-s); color:#fff; border-color:transparent; }
.env6-comp{ border:2px solid var(--graphite); border-radius:11px; padding:6px 8px; background:var(--paper); }
.env6-mem{ border:1.5px dashed var(--fig-k); border-radius:9px; padding:5px 6px; min-height:98px; } .env6-mem > small{ font-size:.8rem; font-weight:700; color:var(--fig-k); }
.env6-op{ text-align:center; font-weight:700; padding-top:5px !important; }
.env6-ans{ display:flex; justify-content:space-between; gap:8px; margin-top:6px; } .env6-ans b{ display:inline; }
.env6-askb{ display:block; width:100%; text-align:left; font:600 .92rem/1.35 var(--body); color:var(--ink); cursor:pointer; margin-top:7px; }
`;
  if (!document.getElementById('env6-css')) { const s = document.createElement('style'); s.id = 'env6-css'; s.textContent = CSS; document.head.appendChild(s); }
  const cx = (...a) => a.filter(Boolean).map(x => 'env6-' + x).join(' ');
  const Tabs = ({ n, items, v, set, mark, name }) => html`<div className="env6-tabs" dir="ltr" style=${{ gridTemplateColumns: `repeat(${n}, minmax(0,1fr))` }}>${items.map((x, j) => html`<button key=${j} className=${mark && mark[j] != null ? cx(mark[j] ? 'ok' : 'no') : ''} aria-pressed=${String(v === j)} aria-label=${name ? name + ' ' + (j + 1) : null} onClick=${() => set(j)}>${x}</button>`)}</div>`;

  /* spot the false word: tap the word that breaks the sentence, or say that the sentence is true ("_" joins the words of one button) */
  function falseWord(data) {
    return function FalseWord({ ar }) {
      const [k, setK] = useState(0), [pick, setPick] = useState({}), d = data[k], w = d.s.split(' '), p = pick[k], done = p != null;
      const okAt = x => { const q = x.s.split(' '); return x.bad == null ? [-1] : [x.bad].concat(x.alt || []).map(y => q.indexOf(y)); }, bad = okAt(d)[0];
      const mark = data.map((x, j) => pick[j] == null ? null : okAt(x).includes(pick[j]));
      const choose = j => { if (!done) setPick(Object.assign({}, pick, { [k]: j })); }, good = okAt(d).includes(p);
      const en = !done ? 'Is one word wrong? <b>Tap it.</b> If the text agrees with every word, press <b>It is true</b>.' : (good ? '<b>Right.</b> ' : '<b>Look again.</b> ') + d.en;
      const a = !done ? 'فيه كلمة غلط؟ <b>دوس عليها.</b> ولو الجملة كلها ماشية مع النص، دوس على الزرار اللي تحت.' : (good ? '<b>صح.</b> ' : '<b>بص تاني.</b> ') + d.ar;
      return html`<figure className="fig"><div className="fig-stage"><div className="env6-w" dir="ltr">
        <${Tabs} n=${data.length} items=${data.map((x, j) => j + 1)} v=${k} set=${setK} mark=${mark} name="Sentence" />
        <div className="env6-sent">${w.map((x, j) => html`<button key=${k + '-' + j} className=${done ? cx(j === bad ? 'ok' : j === p ? (good ? 'ok' : 'no') : '') : ''} aria-pressed=${String(p === j)} onClick=${() => choose(j)}>${x.replace(/_/g, ' ')}</button>`)}</div></div></div>
        <${Cap} en=${en} ar=${a} showAr=${ar} />
        <div className="fig-bar"><button className="fig-btn solid" disabled=${done} onClick=${() => choose(-1)}>It is true</button><span className="grow"></span><button className="fig-btn" onClick=${() => { const n = Object.assign({}, pick); delete n[k]; setPick(n); }} disabled=${!done}>↻ Again</button><button className="fig-btn" disabled=${k === data.length - 1} onClick=${() => setK(k + 1)}>Next ›</button></div></figure>`;
    };
  }
  /* synonym or antonym: choose the word of the text */
  function wordGame(data, who) {
    return function WordGame({ ar }) {
      const [k, setK] = useState(0), [pick, setPick] = useState({}), d = data[k], p = pick[k], done = p != null, good = p === d.a;
      const mark = data.map((x, j) => pick[j] == null ? null : pick[j] === x.a), n = mark.filter(x => x).length;
      const ans = d.o[d.a];
      const en = !done ? (who ? 'Read the clue and choose the person.' : `Find the <b>${d.k}</b> from the text.`) : `${good ? '<b>Right.</b>' : `<b>Not this one.</b> The answer is <b>${ans}</b>.`} ${who ? d.t : `In the text: "${d.t}".`}`;
      const a = !done ? (who ? 'اقرا الوصف واختار الشخص.' : d.k === 'synonym' ? 'دوّر على كلمة من النص بنفس المعنى (<b>synonym</b>).' : 'دوّر على كلمة من النص عكسها (<b>antonym</b>).') : `${good ? '<b>صح.</b>' : (who ? '<b>مش هو.</b>' : '<b>مش دي.</b>') + ' الإجابة هي الخضرا.'} ${d.ar}`;
      return html`<figure className="fig"><div className="fig-stage"><div className="env6-w" dir="ltr">
        <${Tabs} n=${who ? 4 : 5} items=${data.map((x, j) => j + 1)} v=${k} set=${setK} mark=${mark} name=${who ? 'Clue' : 'Word'} />
        <div className="env6-word">${who ? 'Who is it?' : d.k + ' of'}<b style=${who ? { fontSize: '1rem' } : null}>${d.w}</b></div>
        <div className="env6-two">${d.o.map((x, j) => html`<button key=${k + '-' + j} className="fig-btn" style=${done && j === d.a ? { borderColor: 'var(--ok)', boxShadow: '0 0 0 1.5px var(--ok)', fontWeight: 700 } : done && j === p ? { textDecoration: 'line-through' } : null} aria-pressed=${String(p === j)} onClick=${() => !done && setPick(Object.assign({}, pick, { [k]: j }))}>${x}</button>`)}</div></div></div>
        <${Cap} en=${en} ar=${a} showAr=${ar} />
        <div className="fig-bar"><b>${n} / ${data.length}</b><span className="grow"></span><button className="fig-btn" disabled=${!Object.keys(pick).length} onClick=${() => { setPick({}); setK(0); }}>↻ Reset</button><button className="fig-btn" disabled=${k === data.length - 1} onClick=${() => setK(k + 1)}>Next ›</button></div></figure>`;
    };
  }

  /* ── section 1: signals change switches and cores; each has two states only ── */
  function SwitchCore({ ar }) {
    const [b, setB] = useState([1, 0, 1, 0, 0, 1, 0, 1]), [last, setLast] = useState(null);
    const flip = j => { setB(b.map((x, q) => q === j ? 1 - x : x)); setLast(j); };
    const j = last, sw = j != null && j < 4, v = j == null ? 0 : b[j];
    const en = j == null ? 'Tap a switch or a core to send it a <b>signal</b>. Try to find a <b>third</b> state.' : j === 'all' ? 'New signals went in: <b>certain switches are on and others are off</b>; some cores are magnetized and some are not.' : sw ? `The signal turned this switch <b>${v ? 'on' : 'off'}</b>. A switch is on or off. There is no third state.` : `This core is now <b>${v ? 'magnetized' : 'demagnetized'}</b>. A core is magnetized or demagnetized. There is no third state.`;
    const a = j == null ? 'دوس على مفتاح أو core عشان تبعتله <b>إشارة</b>. حاول تلاقي حالة <b>تالتة</b>.' : j === 'all' ? 'إشارات جديدة دخلت: <b>مفاتيح اتفتحت ومفاتيح اتقفلت</b>، و cores اتمغنطت وغيرها لأ.' : sw ? `الإشارة خلّت المفتاح <b>${v ? 'شغال' : 'مطفي'}</b>. حالتين بس، مفيش تالتة.` : `الـ core دي بقت <b>${v ? 'ممغنطة' : 'مش ممغنطة'}</b>. حالتين بس، مفيش تالتة.`;
    const Sw = on => html`<svg viewBox="0 0 50 36" className="env6-ic" aria-hidden="true"><rect x="3" y="6" width="44" height="24" rx="12" fill=${on ? 'var(--fig-k)' : 'var(--paper-2)'} stroke="var(--graphite)" strokeWidth="2" /><circle cx=${on ? 35 : 15} cy="18" r="8.5" fill="var(--paper)" stroke="var(--graphite)" strokeWidth="2" /></svg>`;
    const Co = on => html`<svg viewBox="0 0 50 36" className="env6-ic" aria-hidden="true">${on ? html`<path d="M8 6C1 12 1 24 8 30M42 6C49 12 49 24 42 30" fill="none" stroke="var(--fig-k)" strokeWidth="2.4" />` : null}<circle cx="25" cy="18" r="10.5" fill="none" stroke=${on ? 'var(--fig-k)' : 'var(--graphite)'} strokeWidth="6" /></svg>`;
    const Row = (from, ic, yes, no, nm) => html`<div className="env6-four">${[0, 1, 2, 3].map(q => html`<button key=${q} className=${cx('unit', b[from + q] && 'lit')} aria-label=${nm + ' ' + (q + 1)} onClick=${() => flip(from + q)}>${ic(b[from + q])}<span>${b[from + q] ? yes : no}</span></button>`)}</div>`;
    return html`<figure className="fig"><div className="fig-stage"><div className="env6-w" dir="ltr">
      <p><b>Switches:</b> on or off</p>${Row(0, Sw, 'on', 'off', 'Switch')}
      <p style=${{ marginTop: '9px' }}><b>Tiny metal cores:</b> magnetized (M) or demagnetized (D)</p>${Row(4, Co, 'M', 'D', 'Core')}</div></div>
      <${Cap} en=${en} ar=${a} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn solid" onClick=${() => { const P = [[0, 1, 1, 0, 1, 0, 0, 1], [1, 0, 0, 1, 0, 1, 1, 0], [1, 0, 1, 0, 0, 0, 1, 1]], q = P.findIndex(x => x.join() === b.join()); setB(P[(q + 1) % 3]); setLast('all'); }}>Input new signals</button></div></figure>`;
  }

  /* ── section 2: accept, perform, supply: the notes' own example, 5 and 7 ── */
  function Machine({ ar }) {
    const A = 5, B = 7, R = A + B;
    const steps = [
      { en: 'The basic job of computers is the <b>processing of information</b>. Outside: a <b>program</b> (instructions) and <b>data</b> (characters).', ar: 'الشغلانة الأساسية هي <b>معالجة المعلومات</b>. برّه عندنا program يعني تعليمات، و data يعني حروف وأرقام.' },
      { en: '<b>Step 1, accept:</b> the program and the data go in. Both are kept in a place called <b>memory</b>.', ar: 'الخطوة الأولى <b>الاستقبال</b>: البرنامج والبيانات دخلوا، والاتنين اتحفظوا في الـ <b>memory</b>.' },
      { en: '<b>Step 2, perform:</b> mathematical and/or logical <b>operations</b> on the information.', ar: 'الخطوة التانية <b>التنفيذ</b>: عمليات حسابية أو منطقية أو الاتنين على المعلومات.' },
      { en: '<b>Step 3, supply results</b> of these operations.', ar: 'الخطوة التالتة <b>إعطاء النتايج</b> بتاعة العمليات دي.' }];
    const [i, ctl] = useSteps(4, 4200);
    const P = html`<div className=${cx('card', i < 2 && 'on')}><small>Program: what to do</small>Add the two numbers and print the answer.</div>`, D = html`<div className=${cx('card', i < 2 && 'on')}><small>Data: what is needed</small><b style=${{ fontSize: '1.15rem' }}>${A} and ${B}</b></div>`;
    return html`<figure className="fig"><div className="fig-stage"><div className="env6-w" dir="ltr">
      <div className="env6-three env6-stg">${['1. Accept', '2. Perform', '3. Supply'].map((x, j) => html`<span key=${j} className=${i === j + 1 ? 'env6-lit' : ''}>${x}</span>`)}</div>
      <div style=${{ minHeight: '40px' }}>${i === 0 ? html`<div className="env6-two">${P}${D}</div>` : html`<p className="env6-dn" style=${{ paddingTop: '9px' }}>${i === 1 ? '↓ both went inside ↓' : 'both are inside the memory'}</p>`}</div>
      <div className="env6-comp"><p><b>Computer</b></p>
        <div className="env6-mem"><small>Memory</small>${i === 0 ? html`<p style=${{ padding: '14px 0', textAlign: 'center' }}>empty</p>` : html`<div className="env6-two">${P}${D}</div>`}</div>
        <p className="env6-op">${i < 2 ? 'Operation: waiting' : `Operation: ${A} + ${B}`}</p></div>
      <p className="env6-dn">${i === 3 ? `↓ Result: ${R}` : '↓ Result: not yet'}</p></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 4: the book's figure as a choice: medium, input device, computer, output device ── */
  const INP = [['Punched card', 'card reader', 'الكارت المخرّم بيقراه قارئ الكروت'], ['Magnetic tape', 'tape drive', 'الشريط بيقراه مشغّل الشرايط'], ['Magnetic disk', 'disk drive', 'الديسك بيقراه مشغّل الديسكات'], ['Terminal', 'terminal', 'المستخدم بيكتب على الـ terminal نفسها ‡']];
  function InOut({ ar }) {
    const [m, setM] = useState(0), [o, setO] = useState(0), d = INP[m];
    const med = [
      html`<g><path d="M8 34H54L64 44V86H8Z" fill="var(--paper)" stroke="var(--fig-k)" strokeWidth="2.4" strokeLinejoin="round" />${[[18, 50], [30, 50], [48, 50], [18, 62], [42, 62], [54, 62], [30, 74], [48, 74]].map(([x, y], j) => html`<rect key=${j} x=${x - 2} y=${y - 4} width="4.5" height="8" fill="var(--fig-k)" />`)}</g>`,
      html`<g><circle cx="36" cy="60" r="27" fill="var(--paper)" stroke="var(--fig-k)" strokeWidth="2.4" /><circle cx="36" cy="60" r="18" fill="none" stroke="var(--fig-k)" strokeWidth="6" opacity=".45" /><circle cx="36" cy="60" r="7" fill="var(--fig-k)" /><path d="M36 87H68" stroke="var(--fig-k)" strokeWidth="3" /></g>`,
      html`<g>${[38, 52, 66].map(y => html`<ellipse key=${y} cx="36" cy=${y} rx="28" ry="10" fill="var(--paper)" stroke="var(--fig-k)" strokeWidth="2.4" />`)}<ellipse cx="36" cy="38" rx="6" ry="2.5" fill="var(--fig-k)" /></g>`,
      html`<g><rect x="12" y="32" width="48" height="34" rx="4" fill="var(--paper)" stroke="var(--fig-k)" strokeWidth="2.4" /><path d="M20 44H44M20 53H36" stroke="var(--fig-k)" strokeWidth="2.4" /><path d="M10 74H62L68 88H4Z" fill="var(--paper)" stroke="var(--fig-k)" strokeWidth="2.4" strokeLinejoin="round" /></g>`][m];
    const out = o === 0 ? html`<g><path d="M262 34H302V56H262Z" fill="var(--paper)" stroke="var(--fig-k)" strokeWidth="2.4" /><rect x="252" y="54" width="60" height="24" rx="4" fill="var(--fig-k)" /><path d="M262 70H302V94H262Z" fill="var(--paper)" stroke="var(--fig-k)" strokeWidth="2.4" /><path d="M268 80H296M268 87H288" stroke="var(--graphite)" strokeWidth="2" /></g>`
      : html`<g><rect x="252" y="34" width="60" height="46" rx="7" fill="var(--paper)" stroke="var(--fig-k)" strokeWidth="2.4" /><rect x="259" y="41" width="46" height="32" rx="6" fill="none" stroke="var(--graphite)" strokeWidth="1.6" /><path d="M266 52H292M266 61H284" stroke="var(--fig-k)" strokeWidth="2.4" /><path d="M272 80L268 92H296L292 80" fill="none" stroke="var(--fig-k)" strokeWidth="2.4" /></g>`;
    const Ar = x => html`<path d=${`M${x} 60H${x + 34}M${x + 26} 53L${x + 35} 60L${x + 26} 67`} fill="none" stroke="var(--graphite)" strokeWidth="2.6" strokeLinejoin="round" />`;
    const en = m === 3 ? `The user types at the <b>terminal</b> ‡. The results come back on the <b>${o ? 'CRT display screen' : 'printer'}</b>, ${o ? 'a TV-like screen' : 'on paper'}.` : `The <b>${d[0].toLowerCase()}</b> is the <b>medium</b>: it holds the information. The <b>${d[1]}</b> is the <b>input device</b>: it reads it in. The results come back on the <b>${o ? 'CRT display screen' : 'printer'}</b>.`;
    const a = `${m === 3 ? '' : 'الـ medium شايل المعلومات، والـ device بيقراها. '}${d[2]}، والنتيجة بترجع على ${o ? 'شاشة شبه التليفزيون' : 'ورق من الطابعة'}.`;
    return html`<figure className="fig"><div className="fig-stage"><div className="env6-w" dir="ltr">
      <p style=${{ marginBottom: '4px' }}><b>Information in</b></p><${Tabs} n=${2} items=${INP.map(x => x[0])} v=${m} set=${setM} />
      <svg className="env6-svg" viewBox="0 0 320 104" role="img" aria-label=${d[0] + ', then the computer, then the ' + (o ? 'CRT display screen' : 'printer')}>${med}${Ar(74)}<rect x="114" y="28" width="92" height="64" rx="9" fill="var(--paper)" stroke="var(--graphite)" strokeWidth="2.4" /><text x="160" y="65" textAnchor="middle" fontSize="16" fontWeight="700">Computer</text>${Ar(212)}${out}<text x="4" y="17" fontSize="15" className="env6-k">Input: ${d[1]}</text><text x="316" y="17" textAnchor="end" fontSize="15" className="env6-k">Output: ${o ? 'CRT' : 'printer'}</text></svg>
      <p style=${{ margin: '6px 0 4px' }}><b>Results back</b></p><${Tabs} n=${2} items=${['Printer', 'CRT display screen']} v=${o} set=${setO} /></div></div>
      <${Cap} en=${en} ar=${a} showAr=${ar} /></figure>`;
  }

  /* ── section 5: the three things a computer can decide, worked out from two numbers ── */
  function Decide({ ar }) {
    const [m, setM] = useState(0), [a, setA] = useState(72), [b, setB] = useState(50), [q, setQ] = useState(0);
    const Q = [['Is A less than B?', a < b], ['Are A and B equal?', a === b], ['Is A greater than B?', a > b]], W = [['Who would win a war between two countries?', 'الحرب'], ['Who is the richest person in the world?', 'أغنى شخص']];
    const N = (l, v, set) => html`<div className="env6-card" style=${{ textAlign: 'center' }}><small>Number ${l}</small><b style=${{ fontSize: '1.3rem' }}>${v}</b><div className="env6-two" style=${{ marginTop: '4px' }}><button className="fig-btn" aria-label=${'Decrease ' + l} onClick=${() => set(Math.max(0, v - 11))}>−</button><button className="fig-btn" aria-label=${'Increase ' + l} onClick=${() => set(Math.min(99, v + 11))}>+</button></div></div>`;
    const yes = Q.findIndex(x => x[1]);
    const en = m === 0 ? `Always exactly one Yes. Here ${a} is <b>${['less than', 'equal to', 'greater than'][yes]}</b> ${b}. These are the <b>only three things</b> a computer can decide.` : 'This is not a comparison of two numbers, so the computer <b>cannot decide</b> it. "Any type of decision" is <b>False</b>.';
    const arx = m === 0 ? `دايمًا إجابة واحدة بس Yes، وهنا الرقم الأول <b>${['أصغر', 'قد التاني', 'أكبر'][yes]}</b>. دول <b>التلات حاجات الوحيدة</b> اللي الكمبيوتر بيقررها.` : `سؤال ${W[q][1]} مش مقارنة بين رقمين، فالكمبيوتر <b>مبيقدرش يقرره</b>. وأي جملة فيها any type of decision تبقى <b>False</b>.`;
    return html`<figure className="fig"><div className="fig-stage"><div className="env6-w" dir="ltr">
      <${Tabs} n=${2} items=${['Two numbers', 'Other questions']} v=${m} set=${setM} />
      ${m === 0 ? html`<div><div className="env6-two">${N('A', a, setA)}${N('B', b, setB)}</div>${Q.map(([t, y], j) => html`<div key=${j} className=${cx('card', 'ans', y && 'on')}><span>${j + 1}. ${t}</span><b>${y ? 'Yes' : 'No'}</b></div>`)}</div>`
        : html`<div style=${{ minHeight: '190px' }}>${W.map(([t], j) => html`<button key=${j} className=${cx('card', 'askb', q === j && 'on')} aria-pressed=${String(q === j)} onClick=${() => setQ(j)}>${t}</button>`)}<div className="env6-word" style=${{ marginTop: '12px' }}>Computer says<b>I cannot decide this.</b></div></div>`}</div></div>
      <${Cap} en=${en} ar=${arx} showAr=${ar} /></figure>`;
  }

  /* ── section 11: exercise 2 as a game ── */
  const Words = wordGame([
    { w: 'complex', k: 'synonym', o: ['intricate', 'tiny', 'routine', 'dull'], a: 0, t: 'an intricate network of electronic circuits', ar: 'كلمة intricate معناها معقد ومتشابك.' },
    { w: 'fundamental', k: 'synonym', o: ['certain', 'basic', 'vast', 'equal'], a: 1, t: 'the basic job of computers', ar: 'كلمة basic معناها أساسي.' },
    { w: 'a way', k: 'synonym', o: ['a medium', 'a state', 'a means', 'a task'], a: 2, t: 'a means of communicating with the user', ar: 'كلمة a means معناها وسيلة، وهي مفرد رغم الـ s.' },
    { w: 'uninterested', k: 'synonym', o: ['tired', 'dull', 'limited', 'bored'], a: 3, t: 'without becoming tired or bored', ar: 'كلمة bored صفة للشخص الزهقان. أما dull فللحاجة المملة نفسها.' },
    { w: 'accomplishments', k: 'synonym', o: ['achievements', 'judgments', 'minds', 'signals'], a: 0, t: 'its achievements are limited', ar: 'كلمة achievements معناها إنجازات، والاتنين جمع.' },
    { w: 'large', k: 'antonym', o: ['vast', 'small', 'common', 'remarkable'], a: 1, t: 'whether large or small', ar: 'كلمة small، وتنفع كمان tiny من tiny metal cores.' },
    { w: 'receiving', k: 'antonym', o: ['accepting', 'storing', 'supplying', 'solving'], a: 2, t: 'supply results of these operations', ar: 'كلمة supplying معناها إعطاء، وتنفع كمان giving.' },
    { w: 'reject', k: 'antonym', o: ['replace', 'operate', 'store', 'accept'], a: 3, t: 'devices which accept information', ar: 'كلمة accept معناها يقبل، عكس يرفض.' },
    { w: 'unusual', k: 'antonym', o: ['common', 'remarkable', 'appropriate', 'mechanical'], a: 0, t: 'the most common methods', ar: 'كلمة common معناها شائع.' },
    { w: 'small', k: 'antonym', o: ['tiny', 'large', 'basic', 'equal'], a: 1, t: 'whether large or small', ar: 'كلمة large، وتنفع كمان vast من vast numbers.' }]);

  /* ── section 13: the exam's one changed word; sentences of the exams and of exercise 1 ── */
  const False6 = falseWord([
    { s: 'A computer cannot replace people in dull, routine tasks.', bad: 'cannot', en: 'The text: "A computer <b>can</b> replace people in dull, routine tasks".', ar: 'النص كاتب <b>can</b> مش cannot.' },
    { s: 'Not_all computers can perform arithmetic operations.', bad: 'Not_all', en: 'Arithmetic is a <b>basic capability</b>: every computer has circuits for it.', ar: 'الحساب <b>قدرة أساسية</b>، يعني كل الأجهزة عندها دواير ليه.' },
    { s: 'Computers can work endlessly, unless there is a breakdown.', bad: null, en: 'It is <b>true</b>. Unless = if not: only a breakdown stops them.', ar: 'الجملة <b>True</b>. كلمة unless معناها إلا لو، يعني العطل بس اللي يوقفه.' },
    { s: 'Computers can make any_type_of decision they are asked to.', bad: 'any_type_of', alt: ['can'], en: 'It "can <b>only decide three things</b>": less than, equal, greater than.', ar: 'الكمبيوتر بيقرر <b>تلات حاجات بس</b>: أصغر ويساوي وأكبر.' },
    { s: "A computer can store or handle any data even_if it hasn't received information to do so.", bad: 'even_if', en: 'It cannot do anything <b>unless</b> a person gives it instructions and information.', ar: 'الكمبيوتر مبيعملش حاجة <b>إلا لو</b> حد إداله تعليمات ومعلومات.' },
    { s: "Computers can still be useful machines even_if they can't communicate with the user.", bad: 'still', alt: ['even_if'], en: 'Without communication they "<b>wouldn\'t be of much use</b>".', ar: 'من غير تواصل مش هيبقى ليها <b>فايدة كبيرة</b>.' }]);

  window.FIGS = Object.assign(window.FIGS || {}, { 'en-switch-core': SwitchCore, 'en-machine': Machine, 'en-in-out': InOut, 'en-decide': Decide, 'en-words-6': Words, 'en-false-6': False6 });
})();

/* ── part L7 ── */
/* ── part L7 ── */
// English Language visuals, Lecture 7 (Reading Unit 2: History of Computers): the timeline as the book prints it, the abacus counting in tens, the four generations with their speeds worked out,
// how a chip is made, who did it, spot the false word. Everything comes from the text and its exercises as the notes give them; ‡ = not in the text.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar, pop, calm } = window.FIGKIT;
  const CSS = `
.env7-w{ max-width:440px; margin:0 auto; color:var(--ink); font-size:.88rem; line-height:1.35; }
.env7-w p{ margin:0; }
.env7-svg{ display:block; width:100% !important; height:auto; max-width:420px !important; margin:0 auto; }
.env7-svg text{ fill:var(--ink); font-family:var(--body); }
.env7-svg text.env7-mu{ fill:var(--graphite); } .env7-svg text.env7-k{ fill:var(--fig-k); font-weight:700; }
.env7-tabs{ display:grid; gap:6px; margin-bottom:9px; }
.env7-tabs button{ font:700 .82rem/1.2 var(--body); min-height:34px; min-width:0; padding:4px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.env7-tabs button.env7-ok{ border-color:var(--ok); } .env7-tabs button.env7-no{ border-color:var(--warn); }
.env7-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.env7-card{ border:1.5px solid var(--line); border-radius:9px; background:var(--paper); padding:7px 9px; min-width:0; transition:border-color .4s, background .4s; }
.env7-card b{ display:block; } .env7-card small{ display:block; font-size:.78rem; color:var(--graphite); }
.env7-card.env7-on{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 14%, var(--paper)); }
.env7-two{ display:grid; grid-template-columns:1fr 1fr; gap:7px; } .env7-three{ display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:6px; }
.env7-dn{ text-align:center; color:var(--fig-k); font-weight:800; line-height:1.2; padding:2px 0; }
.env7-sent{ border:1.5px solid var(--line); border-radius:9px; background:var(--paper); padding:9px 8px; min-height:118px; display:flex; flex-wrap:wrap; gap:5px 3px; align-content:flex-start; }
.env7-sent button{ font:600 .95rem/1.2 var(--body); min-height:30px; padding:3px 6px; border-radius:6px; border:1.5px dashed var(--line); background:transparent; color:var(--ink); cursor:pointer; }
.env7-sent button.env7-ok{ border:2px solid var(--ok); background:color-mix(in srgb, var(--ok) 18%, var(--paper)); }
.env7-sent button.env7-no{ border:2px solid var(--warn); text-decoration:line-through; }
.env7-word{ text-align:center; border:1.5px solid var(--line); border-radius:9px; background:var(--paper); padding:8px; margin-bottom:8px; }
.env7-word b{ display:block; font-size:1.2rem; color:var(--fig-k); }
@media (prefers-reduced-motion: reduce){ .env7-card{ transition:none; } }
.env7-hit{ display:grid; grid-template-columns:repeat(4, minmax(0,1fr)); gap:5px; margin-bottom:8px; }
.env7-hit button{ font:700 .8rem/1.15 var(--body); min-height:32px; min-width:0; padding:3px 1px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.env7-hit button.env7-past{ border-color:var(--fig-k); } .env7-hit button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.env7-mv{ transition:transform .5s ease; }
.env7-gen{ display:grid; grid-template-columns:104px minmax(0,1fr); gap:9px; align-items:center; margin-bottom:8px; }
.env7-gen svg{ width:104px !important; height:104px !important; margin:0 !important; }
.env7-row{ display:grid; grid-template-columns:34px minmax(0,1fr) 88px; gap:6px; align-items:center; font-size:.8rem; margin-top:4px; }
.env7-row i{ display:block; height:12px; border-radius:6px; background:var(--line); overflow:hidden; } .env7-row i span{ display:block; height:100%; background:var(--fig-k); transition:width .6s ease; }
.env7-row b{ text-align:right; font-variant-numeric:tabular-nums; }
@media (prefers-reduced-motion: reduce){ .env7-mv, .env7-row i span{ transition:none; } }
`;
  if (!document.getElementById('env7-css')) { const s = document.createElement('style'); s.id = 'env7-css'; s.textContent = CSS; document.head.appendChild(s); }
  const cx = (...a) => a.filter(Boolean).map(x => 'env7-' + x).join(' ');
  const Tabs = ({ n, items, v, set, mark, name }) => html`<div className="env7-tabs" dir="ltr" style=${{ gridTemplateColumns: `repeat(${n}, minmax(0,1fr))` }}>${items.map((x, j) => html`<button key=${j} className=${mark && mark[j] != null ? cx(mark[j] ? 'ok' : 'no') : ''} aria-pressed=${String(v === j)} aria-label=${name ? name + ' ' + (j + 1) : null} onClick=${() => set(j)}>${x}</button>`)}</div>`;

  /* spot the false word: tap the word that breaks the sentence, or say that the sentence is true ("_" joins the words of one button) */
  function falseWord(data) {
    return function FalseWord({ ar }) {
      const [k, setK] = useState(0), [pick, setPick] = useState({}), d = data[k], w = d.s.split(' '), p = pick[k], done = p != null;
      const okAt = x => { const q = x.s.split(' '); return x.bad == null ? [-1] : [x.bad].concat(x.alt || []).map(y => q.indexOf(y)); }, bad = okAt(d)[0];
      const mark = data.map((x, j) => pick[j] == null ? null : okAt(x).includes(pick[j]));
      const choose = j => { if (!done) setPick(Object.assign({}, pick, { [k]: j })); }, good = okAt(d).includes(p);
      const en = !done ? 'Is one word wrong? <b>Tap it.</b> If the text agrees with every word, press <b>It is true</b>.' : (good ? '<b>Right.</b> ' : '<b>Look again.</b> ') + d.en;
      const a = !done ? 'فيه كلمة غلط؟ <b>دوس عليها.</b> ولو الجملة كلها ماشية مع النص، دوس على الزرار اللي تحت.' : (good ? '<b>صح.</b> ' : '<b>بص تاني.</b> ') + d.ar;
      return html`<figure className="fig"><div className="fig-stage"><div className="env7-w" dir="ltr">
        <${Tabs} n=${data.length} items=${data.map((x, j) => j + 1)} v=${k} set=${setK} mark=${mark} name="Sentence" />
        <div className="env7-sent">${w.map((x, j) => html`<button key=${k + '-' + j} className=${done ? cx(j === bad ? 'ok' : j === p ? (good ? 'ok' : 'no') : '') : ''} aria-pressed=${String(p === j)} onClick=${() => choose(j)}>${x.replace(/_/g, ' ')}</button>`)}</div></div></div>
        <${Cap} en=${en} ar=${a} showAr=${ar} />
        <div className="fig-bar"><button className="fig-btn solid" disabled=${done} onClick=${() => choose(-1)}>It is true</button><span className="grow"></span><button className="fig-btn" onClick=${() => { const n = Object.assign({}, pick); delete n[k]; setPick(n); }} disabled=${!done}>↻ Again</button><button className="fig-btn" disabled=${k === data.length - 1} onClick=${() => setK(k + 1)}>Next ›</button></div></figure>`;
    };
  }
  /* synonym or antonym: choose the word of the text */
  function wordGame(data, who) {
    return function WordGame({ ar }) {
      const [k, setK] = useState(0), [pick, setPick] = useState({}), d = data[k], p = pick[k], done = p != null, good = p === d.a;
      const mark = data.map((x, j) => pick[j] == null ? null : pick[j] === x.a), n = mark.filter(x => x).length;
      const ans = d.o[d.a];
      const en = !done ? (who ? 'Read the clue and choose the person.' : `Find the <b>${d.k}</b> from the text.`) : `${good ? '<b>Right.</b>' : `<b>Not this one.</b> The answer is <b>${ans}</b>.`} ${who ? d.t : `In the text: "${d.t}".`}`;
      const a = !done ? (who ? 'اقرا الوصف واختار الشخص.' : d.k === 'synonym' ? 'دوّر على كلمة من النص بنفس المعنى (<b>synonym</b>).' : 'دوّر على كلمة من النص عكسها (<b>antonym</b>).') : `${good ? '<b>صح.</b>' : (who ? '<b>مش هو.</b>' : '<b>مش دي.</b>') + ' الإجابة هي الخضرا.'} ${d.ar}`;
      return html`<figure className="fig"><div className="fig-stage"><div className="env7-w" dir="ltr">
        <${Tabs} n=${who ? 4 : 5} items=${data.map((x, j) => j + 1)} v=${k} set=${setK} mark=${mark} name=${who ? 'Clue' : 'Word'} />
        <div className="env7-word">${who ? 'Who is it?' : d.k + ' of'}<b style=${who ? { fontSize: '1rem' } : null}>${d.w}</b></div>
        <div className="env7-two">${d.o.map((x, j) => html`<button key=${k + '-' + j} className="fig-btn" style=${done && j === d.a ? { borderColor: 'var(--ok)', boxShadow: '0 0 0 1.5px var(--ok)', fontWeight: 700 } : done && j === p ? { textDecoration: 'line-through' } : null} aria-pressed=${String(p === j)} onClick=${() => !done && setPick(Object.assign({}, pick, { [k]: j }))}>${x}</button>`)}</div></div></div>
        <${Cap} en=${en} ar=${a} showAr=${ar} />
        <div className="fig-bar"><b>${n} / ${data.length}</b><span className="grow"></span><button className="fig-btn" disabled=${!Object.keys(pick).length} onClick=${() => { setPick({}); setK(0); }}>↻ Reset</button><button className="fig-btn" disabled=${k === data.length - 1} onClick=${() => setK(k + 1)}>Next ›</button></div></figure>`;
    };
  }

  /* ── section 0: the whole story, one step at a time: what, who, when, why it matters ── */
  const HIST = [
    ['Fingers', 'First of all', 'Ten fingers, then the abacus', 'people everywhere', 'We still count in <b>tens and multiples of tens</b>.', 'أول أداة حساب هي <b>الصوابع العشرة</b>، وبعدها الـ abacus. عشان كده بنعد بالعشرات.'],
    ['17th-18th', '17th and 18th centuries', 'A mechanical way of multiplying and dividing; logarithm tables; calculus', 'Napier; Briggs; Newton and Leibnitz', 'Many people tried to find <b>easy ways of calculating</b>.', 'ناس كتير حاولت تلاقي <b>طرق سهلة للحساب</b>: Napier وبعده Briggs، و Newton و Leibnitz.'],
    ['1820', '1820', 'The first real calculating machine', 'several people', 'It <b>saves time</b> and <b>reduces mistakes</b>. It has ten-toothed gear wheels.', 'أول آلة حساب حقيقية، من <b>تجارب كذا شخص</b>. بتوفر وقت وبتقلل الغلط.'],
    ['1830', '1830', 'The Analytical Engine', 'Charles Babbage', 'Never finished, but his ideas were <b>the basis for today\'s computers</b>. Shown in Paris in 1855.', 'آلة Babbage عمرها ما خلصت، بس أفكاره <b>أساس الكمبيوتر الحالي</b>. اتعرضت في باريس بعدها بسنين.'],
    ['1930', '1930', 'The first analog computer', 'Vannevar Bush', 'Used in World War II <b>to help aim guns</b>.', 'أول كمبيوتر <b>analog</b>، ساعد في توجيه المدافع في الحرب العالمية التانية.'],
    ['1944', '1944', 'Mark I, the first digital computer', 'Howard Aiken and people from IBM', 'It could figure out <b>long lists of problems</b> at a very fast rate.', 'أول كمبيوتر <b>digital</b>، بيحل قوايم طويلة من المسايل بسرعة كبيرة.'],
    ['1946', '1946', 'ENIAC, the first digital computer with vacuum tubes', 'J. Eckert and J. Mauchly', 'Built at the <b>University of Pennsylvania</b>.', 'أول كمبيوتر digital <b>بالصمامات المفرغة</b>، في جامعة بنسلفانيا.'],
    ['1947', '1947', 'Instructions kept inside the memory', 'John von Neumann', 'Before 1947 the instructions <b>were not kept there</b>.', 'فكرة <b>حفظ التعليمات جوه الذاكرة</b>. قبل كده مكانتش بتتحفظ فيها.'],
    ['1950', '1950', 'First generation', 'example: Univac I', '<b>Vacuum tubes</b>; thousands of calculations per second.', 'الجيل الأول: <b>صمامات مفرغة</b>، وآلاف العمليات في الثانية.'],
    ['1960', '1960', 'Second generation', 'no name in the text', '<b>Transistors</b>: ten times faster than their predecessors.', 'الجيل التاني: <b>transistors</b>، وأسرع عشر مرات من اللي قبله.'],
    ['1965', '1965', 'Third generation', 'no name in the text', '<b>Integrated circuits</b>: a million calculations a second.', 'الجيل التالت: <b>دواير متكاملة</b>، ومليون عملية في الثانية.'],
    ['Now', '"now" (in the text)', 'Fourth generation', 'no name in the text', '<b>Microminiaturization</b>: up to 1000 circuits on one chip.', 'الجيل الرابع: <b>التصغير الدقيق</b>، ولحد ألف دايرة على chip واحدة.']];
  function Timeline({ ar }) {
    const steps = HIST.map(h => ({ en: h[4], ar: h[5] })), [i, ctl] = useSteps(HIST.length, 3600), h = HIST[i];
    return html`<figure className="fig"><div className="fig-stage"><div className="env7-w" dir="ltr">
      <div className="env7-hit">${HIST.map((x, j) => html`<button key=${j} className=${j < i ? 'env7-past' : ''} aria-pressed=${String(i === j)} onClick=${() => ctl.go(j)}>${x[0]}</button>`)}</div>
      <div className="env7-card env7-on" style=${{ minHeight: '112px' }}><small>${h[1]}</small><b style=${{ fontSize: '1.05rem', margin: '2px 0 6px' }}>${h[2]}</b><small>Who</small>${h[3]}</div></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><div className="fig-bar"><span>${i + 1} / ${HIST.length}</span><span className="grow"></span><button className="fig-btn" aria-label="Previous step" disabled=${i === 0} onClick=${() => ctl.go(i - 1)}>‹ Back</button><button className="fig-btn" aria-label="Next step" disabled=${i === HIST.length - 1} onClick=${() => ctl.go(i + 1)}>Next ›</button></div></figure>`;
  }

  /* ── section 1: the bead frame; beads that count sit on the right (our own two-rod frame) ── */
  function Abacus({ ar }) {
    const [v, setV] = useState(23), T = Math.floor(v / 10), U = v % 10;
    const rod = (y, n, l) => html`<g><path d=${`M52 ${y}H300`} stroke="var(--graphite)" strokeWidth="3" /><text x="24" y=${y + 5} textAnchor="middle" fontSize="15" className="env7-mu">${l}</text>
      ${Array.from({ length: 9 }, (_, j) => { const right = j >= 9 - n; return html`<g key=${j} className="env7-mv" style=${{ transform: `translate(${(right ? 128 : 62) + j * 19}px, ${y}px)` }}><ellipse rx="8.5" ry="15" fill=${right ? 'var(--fig-k)' : 'var(--paper)'} stroke="var(--graphite)" strokeWidth="1.8" /></g>`; })}</g>`;
    return html`<figure className="fig"><div className="fig-stage"><div className="env7-w" dir="ltr">
      <svg className="env7-svg" viewBox="0 0 320 126" role="img" aria-label=${'A bead frame that shows ' + v}><rect x="48" y="6" width="256" height="114" rx="8" fill="none" stroke="var(--fig-k)" strokeWidth="5" />${rod(38, T, 'tens')}${rod(88, U, 'ones')}</svg>
      <p style=${{ textAlign: 'center', marginTop: '6px' }}>${T} tens and ${U} ones = <b style=${{ fontSize: '1.2rem' }}>${v}</b></p></div></div>
      <${Cap} en=${v === 0 ? 'All the beads are on the left: nothing is counted yet.' : 'Beads are moved <b>from left to right</b>. The beads on the right are counted. No reading needed: you just look (our own small frame).'} ar=${v === 0 ? 'كل الخرز على الشمال، يعني لسه معدّيناش حاجة.' : 'الخرز بيتحرك <b>من الشمال لليمين</b>، واللي على اليمين هو المعدود. مش محتاج تعرف تقرا (الإطار الصغير ده من عندنا).'} showAr=${ar} />
      <div className="fig-bar"><button className="fig-btn" disabled=${v < 1} onClick=${() => setV(v - 1)}>− 1</button><button className="fig-btn solid" disabled=${v > 98} onClick=${() => setV(v + 1)}>+ 1</button><button className="fig-btn solid" disabled=${v > 89} onClick=${() => setV(v + 10)}>+ 10</button><span className="grow"></span><button className="fig-btn" onClick=${() => setV(0)}>↻ Clear</button></div></figure>`;
  }

  /* ── section 5: the four generations; every speed is worked out from the first one with the ratios of the text ── */
  const BASE = 1000, SPEED = [BASE, BASE * 10, BASE * 1000, BASE * 1000 * 50], num = n => String(n).replace(/\B(?=(\d{3})+$)/g, ',');
  function Generations({ ar }) {
    const G = [['First generation', '1950', 'vacuum tubes', 'thousands of calculations per second'], ['Second generation', '1960', 'transistors', '10 times faster than the 1st'], ['Third generation', '1965', 'tiny integrated circuits', '1000 times as many as the 1st'], ['Fourth generation', '"now"', 'microminiaturized circuits on a chip', '50 times faster than the 3rd']];
    const steps = [
      { en: 'Example: <b>Univac I</b>. We take 1,000 as "thousands" to make the bars (our choice).', ar: 'مثاله <b>Univac I</b>. اخترنا إحنا ألف عملية عشان نرسم الأعمدة، والنص قال "آلاف" بس.' },
      { en: '<b>Transistors instead of vacuum tubes</b>: that was the reason for the extra speed. Smaller, faster, more dependable.', ar: 'السبب في السرعة هو <b>transistors بدل الصمامات</b>. أصغر وأسرع ومعتمد عليه أكتر.' },
      { en: 'A million calculations a second = 1000 times the <b>first</b> generation, not the second.', ar: 'مليون عملية في الثانية، يعني ألف ضعف <b>الجيل الأول</b> مش التاني.' },
      { en: '50 × a million = 50 million, but the text prints "<b>approximately 1,000,000 instructions per second</b>" ‡. Learn both as printed.', ar: 'الحساب بيدّي خمسين مليون، بس النص كاتب <b>حوالي مليون تعليمة في الثانية</b> ‡. احفظ الرقمين زي ما هما.' }];
    const [i, ctl] = useSteps(4, 4600), g = G[i];
    const pic = [
      html`<g><path d="M32 74V38C32 14 72 14 72 38V74Z" fill="var(--paper)" stroke="var(--fig-k)" strokeWidth="3" /><path d="M42 68V44H62V68M52 44V32" fill="none" stroke="var(--graphite)" strokeWidth="2.4" /><rect x="29" y="74" width="46" height="11" fill="var(--fig-k)" /><path d="M38 85V97M52 85V97M66 85V97" stroke="var(--graphite)" strokeWidth="3" /></g>`,
      html`<g><path d="M36 58V44C36 24 68 24 68 44V58Z" fill="var(--fig-k)" stroke="var(--graphite)" strokeWidth="2" /><path d="M43 58V88M52 58V88M61 58V88" stroke="var(--graphite)" strokeWidth="2.6" /></g>`,
      html`<g><rect x="34" y="36" width="36" height="32" rx="3" fill="var(--fig-k)" stroke="var(--graphite)" strokeWidth="2" />${[42, 52, 62].map(x => html`<path key=${x} d=${`M${x} 36V27M${x} 68V77`} stroke="var(--graphite)" strokeWidth="2.6" />`)}</g>`,
      html`<g><rect x="42" y="42" width="20" height="20" rx="2" fill="var(--fig-k)" stroke="var(--graphite)" strokeWidth="1.6" /><path d="M46 48H58M46 52H58M46 56H58M49 45V59M55 45V59" stroke="var(--paper)" strokeWidth="1" /></g>`][i];
    return html`<figure className="fig"><div className="fig-stage"><div className="env7-w" dir="ltr">
      <div className="env7-gen"><svg viewBox="0 0 104 104" role="img" aria-label=${g[2]}><rect x="1" y="1" width="102" height="102" rx="10" fill="var(--paper)" stroke="var(--line)" strokeWidth="1.5" />${pic}</svg><div><b style=${{ fontSize: '1.02rem' }}>${g[0]}</b> (${g[1]})<br/><b style=${{ color: 'var(--fig-k)' }}>${g[2]}</b><br/>${g[3]}</div></div>
      ${SPEED.map((v, j) => html`<div key=${j} className="env7-row" style=${j > i ? { opacity: .35 } : null}><span>${['1st', '2nd', '3rd', '4th'][j]}</span><i><span style=${{ width: j > i ? '0%' : (Math.log10(v) / Math.log10(SPEED[3]) * 100).toFixed(1) + '%' }}></span></i><b>${j > i ? '?' : num(v)}</b></div>`)}
      <p style=${{ fontSize: '.78rem', color: 'var(--graphite)', marginTop: '6px' }}>The bars are squeezed to fit; the real gaps are much bigger.</p></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 6: how a chip is made ── */
  function Chip({ ar }) {
    const steps = [
      { en: 'Start with a <b>square or rectangular piece of silicon</b>, usually from <b>1/10 to 1/4 inch</b>.', ar: 'البداية حتة <b>سيليكون</b> مربعة أو مستطيلة، ومقاسها من عُشر بوصة لربع بوصة.' },
      { en: '<b>Several layers</b> of an integrated circuit are <b>etched or imprinted</b> on it.', ar: 'بعد كده <b>كذا طبقة</b> من الدايرة المتكاملة <b>بتتحفر أو تتطبع</b> عليها.' },
      { en: 'Then the circuit is <b>encapsulated</b> (closed inside) in <b>plastic, ceramic or metal</b>.', ar: 'بعدها الدايرة <b>بتتغلف</b> ببلاستيك أو سيراميك أو معدن.' },
      { en: '<b>As many as 1000</b> tiny circuits now fit onto a single chip, so today\'s computers have <b>more circuits</b>.', ar: 'دلوقتي <b>لحد ألف</b> دايرة بتدخل على chip واحدة، يعني أجهزة النهارده فيها <b>دواير أكتر</b>.' }];
    const [i, ctl] = useSteps(4, 4000);
    const plate = (y, f, k) => html`<path key=${k} d=${`M160 ${y - 30}L236 ${y}L160 ${y + 30}L84 ${y}Z`} fill=${f} stroke="var(--fig-k)" strokeWidth="2" strokeLinejoin="round" />`;
    return html`<figure className="fig"><div className="fig-stage"><div className="env7-w" dir="ltr">
      ${i < 3 ? html`<svg className="env7-svg" viewBox="0 0 320 164" role="img" aria-label=${['A piece of silicon', 'Layers on the silicon', 'The circuit closed inside its cover'][i]}>
        ${i === 2 ? html`<path d="M160 8L276 56V96L160 144L44 96V56Z" fill="var(--paper)" stroke="var(--graphite)" strokeWidth="2.4" strokeDasharray="7 5" strokeLinejoin="round" />` : null}
        ${plate(98, 'var(--paper)', 'b')}${i > 0 ? [0, 1, 2].map(j => plate(84 - j * 14, `color-mix(in srgb, var(--fig-k) ${20 + j * 18}%, var(--paper))`, j)) : null}
        ${i > 0 ? html`<path d="M130 56H160V46M160 66V56H190M146 62V50" fill="none" stroke="var(--ink)" strokeWidth="2" />` : null}
        <text x="160" y=${i === 2 ? 158 : 150} textAnchor="middle" fontSize="15" className="env7-k">${['silicon', 'layers of the circuit', 'plastic, ceramic or metal'][i]}</text></svg>`
        : html`<div style=${{ textAlign: 'center' }}><svg className="env7-svg" viewBox="0 0 320 136" role="img" aria-label="One chip with 1000 small squares, 50 across and 20 down"><rect x="6" y="6" width="308" height="124" rx="6" fill="var(--paper)" stroke="var(--fig-k)" strokeWidth="2.4" /><path d=${Array.from({ length: 1000 }, (_, q) => `M${11 + (q % 50) * 6} ${11 + Math.floor(q / 50) * 5.8}h4v3.8h-4z`).join('')} fill="var(--fig-k)" /></svg><p style=${{ marginTop: '6px' }}><b>1000 squares</b> = 1000 circuits, one chip</p></div>`}</div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 12: who is it? the clues are the text's facts ── */
  const Who = wordGame([
    { w: 'A Scotsman who devised a mechanical way of multiplying and dividing', o: ['J. Napier', 'Henry Briggs', 'Charles Babbage', 'Vannevar Bush'], a: 0, t: 'The modern slide rule works in the same way.', ar: 'هو Napier الاسكتلندي، ودي نفس فكرة الـ slide rule.' },
    { w: 'He used Napier\'s ideas to produce logarithm tables', o: ['Sir Isaac Newton', 'Howard Aiken', 'Henry Briggs', 'Leibnitz'], a: 2, t: 'All mathematicians use these tables today.', ar: 'هو Briggs، والجداول دي بيستخدمها علماء الرياضة.' },
    { w: 'Two men who independently invented calculus', o: ['Eckert and Mauchly', 'Newton and Leibnitz', 'Napier and Briggs', 'Aiken and Bush'], a: 1, t: 'Newton was an Englishman, Leibnitz a German.', ar: 'هما Newton الإنجليزي و Leibnitz الألماني، وكل واحد لوحده.' },
    { w: 'He designed The Analytical Engine but never finished it', o: ['John von Neumann', 'J. Napier', 'Howard Aiken', 'Charles Babbage'], a: 3, t: 'He could well be called the father of computers.', ar: 'هو Babbage، وينفع نسميه أبو الكمبيوتر.' },
    { w: 'He built the first analog computer in 1930', o: ['Vannevar Bush', 'Howard Aiken', 'John von Neumann', 'Henry Briggs'], a: 0, t: 'It helped aim guns in World War II.', ar: 'هو Bush الأمريكي، والجهاز ساعد في توجيه المدافع.' },
    { w: 'With people from IBM, he completed Mark I in 1944', o: ['J. Mauchly', 'Charles Babbage', 'Howard Aiken', 'Vannevar Bush'], a: 2, t: 'Mark I was the first digital computer.', ar: 'هو Aiken، و Mark I أول كمبيوتر digital.' },
    { w: 'Two engineers who built ENIAC in 1946', o: ['Newton and Leibnitz', 'Eckert and Mauchly', 'Bush and Aiken', 'Napier and Briggs'], a: 1, t: 'It was the first digital computer using vacuum tubes.', ar: 'هما Eckert و Mauchly، والجهاز كان بالصمامات المفرغة.' },
    { w: 'He had the idea of keeping instructions inside the memory', o: ['Henry Briggs', 'J. Eckert', 'Howard Aiken', 'John von Neumann'], a: 3, t: 'That was in 1947.', ar: 'هو von Neumann، وكان ده بعد ENIAC بسنة.' }], true);

  /* ── section 9: exercise 1 as a game ── */
  const False7 = falseWord([
    { s: "Instructions used by computers have always been kept inside the computer's memory.", bad: 'always', en: 'The idea came only in <b>1947</b>, with John von Neumann.', ar: 'الفكرة جت بس بعد ENIAC بسنة، مع <b>von Neumann</b>.' },
    { s: 'As computers evolved, their size decreased and their dependability increased.', bad: null, en: 'It is <b>true</b>. Each generation was smaller and more dependable.', ar: 'الجملة <b>True</b>. كل جيل كان أصغر ومعتمد عليه أكتر.' },
    { s: 'Using transistors instead of vacuum tubes did_nothing_to increase the speed at which calculations were done.', bad: 'did_nothing_to', en: 'Transistors were <b>the reason for the extra speed</b>.', ar: 'الـ transistors هي <b>سبب السرعة الزيادة</b>.' },
    { s: "Today's computers have more circuits than previous computers.", bad: null, en: 'It is <b>true</b>. As many as 1000 circuits fit onto a single chip.', ar: 'الجملة <b>True</b>. لحد ألف دايرة بتدخل على chip واحدة.' },
    { s: 'The slide rule was invented hundreds_of years ago.', bad: null, en: 'It is <b>true</b>. It goes back to Napier, in the 17th and 18th centuries.', ar: 'الجملة <b>True</b>. الفكرة راجعة لأيام Napier من مئات السنين.' },
    { s: 'Computer technology has developed to a point from which new developments in the field will take a_long_time to come.', bad: 'a_long_time', en: 'It grows so fast that today\'s computers "<b>might be obsolete by 1988</b>".', ar: 'التطور سريع جدًا، لدرجة إن أجهزة النهارده <b>هتبقى قديمة</b> في كام سنة.' }]);

  window.FIGS = Object.assign(window.FIGS || {}, { 'en-timeline': Timeline, 'en-abacus': Abacus, 'en-generations': Generations, 'en-chip': Chip, 'en-who-7': Who, 'en-false-7': False7 });
})();

/* ── part L8 ── */
/* ── part L8 ── */
// English visuals, Lecture 8 (Reading Unit 3). Everything comes from the lecture's notes; our own examples say so (‡).
(function () {
  const { useState, useEffect } = React;
  const { html, useSteps, Cap, Bar, calm } = window.FIGKIT;
  const CSS = `
.env8-w{ max-width:460px; margin:0 auto; color:var(--ink); font-size:.88rem; line-height:1.36; }
.env8-w p{ margin:0; }
.env8-svg{ display:block; width:100%; height:auto; max-width:440px !important; margin:0 auto; }
.env8-svg text{ fill:var(--ink); font-family:var(--body); font-weight:700; }
.env8-svg text.env8-wh{ fill:#fff; } .env8-svg text.env8-mu{ fill:var(--graphite); font-weight:600; }
.env8-bx{ fill:var(--paper); stroke:var(--graphite); stroke-width:1.6; transition:fill .35s, stroke .35s; }
.env8-bx.env8-on{ fill:color-mix(in srgb, var(--fig-k) 24%, var(--paper)); stroke:var(--fig-k); stroke-width:2.8; }
.env8-ln{ fill:none; stroke:var(--graphite); stroke-width:2.2; } .env8-ln.env8-on{ stroke:var(--fig-k); stroke-width:3.4; }
.env8-tabs{ display:grid; gap:6px; margin-bottom:8px; }
.env8-tabs button, .env8-pick button, .env8-sent button{ font:700 .84rem/1.2 var(--body); min-height:36px; padding:5px 4px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.env8-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.env8-card{ border:1.5px solid var(--line); border-radius:9px; background:var(--paper); padding:7px 10px; margin-top:7px; }
.env8-card.env8-on{ border-color:var(--fig-k); box-shadow:0 0 0 1px var(--fig-k); }
.env8-card b.env8-t{ display:block; color:var(--fig-k); }
.env8-q{ min-height:78px; border-left:4px solid var(--fig-k); background:var(--paper-2); padding:8px 11px; font-size:.97rem; line-height:1.5; border-radius:0 8px 8px 0; box-sizing:border-box; }
.env8-q mark{ background:none; color:inherit; } .env8-q mark.env8-sig{ box-shadow:inset 0 -3px 0 var(--warn); font-weight:700; }
.env8-gap{ display:inline-block; min-width:64px; text-align:center; border-bottom:2px solid var(--graphite); font-weight:800; line-height:1.25; color:var(--fig-k); }
.env8-pick{ display:grid; grid-template-columns:1fr 1fr; gap:6px; margin-top:9px; }
.env8-pick button{ min-height:46px; } .env8-pick button small{ display:block; font-weight:500; font-size:.76rem; color:var(--graphite); }
.env8-pick button.env8-ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 15%, var(--paper)); box-shadow:0 0 0 1px var(--ok); }
.env8-pick button.env8-no{ border-color:var(--warn); border-style:dashed; }
.env8-sent{ display:flex; flex-wrap:wrap; gap:5px; min-height:150px; align-content:flex-start; }
.env8-sent button{ font-weight:600; font-size:.9rem; min-height:34px; padding:4px 8px; }
.env8-sent button.env8-ok{ border-color:var(--warn); background:color-mix(in srgb, var(--warn) 20%, var(--paper)); box-shadow:0 0 0 1px var(--warn); font-weight:800; }
.env8-sent button.env8-no{ border-style:dashed; color:var(--graphite); }
.env8-true{ display:block; width:100%; margin-top:8px; font:700 .86rem/1.2 var(--body); min-height:36px; border-radius:8px; border:1.5px solid var(--ok); background:var(--paper); color:var(--ink); cursor:pointer; }
.env8-true.env8-ok{ background:color-mix(in srgb, var(--ok) 20%, var(--paper)); box-shadow:0 0 0 1px var(--ok); } .env8-true.env8-no{ border-color:var(--line); border-style:dashed; color:var(--graphite); }
.env8-src{ font-size:.78rem; font-weight:700; color:var(--graphite); margin:0 0 6px !important; }
.env8-row{ display:flex; align-items:center; gap:10px; border:1.5px solid var(--line); border-radius:9px; background:var(--paper); padding:6px 10px; min-height:44px; transition:background .3s; }
.env8-row svg{ width:36px !important; height:34px !important; flex:none; margin:0 !important; color:var(--graphite); } .env8-row b{ display:block; }
.env8-row.env8-on{ border-color:var(--fig-k); box-shadow:0 0 0 1px var(--fig-k); background:color-mix(in srgb, var(--fig-k) 16%, var(--paper)); } .env8-row.env8-on svg{ color:var(--fig-k); }
.env8-dn{ text-align:center; line-height:1; padding:3px 0; color:var(--graphite); font-weight:800; } .env8-dn.env8-on{ color:var(--fig-k); }
.env8-ops{ display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:6px; margin-top:5px; } .env8-ops span{ border-radius:8px; padding:6px 3px; text-align:center; font-size:.82rem; border:1.5px solid; }
.env8-seq{ display:flex; gap:4px; margin-top:5px; } .env8-seq i{ font-style:normal; font-weight:800; width:27px; height:27px; line-height:25px; text-align:center; border-radius:6px; border:1.5px solid; box-sizing:border-box; }
.env8-c0{ border-color:var(--fig-k) !important; background:color-mix(in srgb, var(--fig-k) 20%, var(--paper)); } .env8-c1{ border-color:var(--warn) !important; background:color-mix(in srgb, var(--warn) 20%, var(--paper)); } .env8-c2{ border-color:var(--graphite) !important; background:var(--paper-2); }
.env8-big{ text-align:center; font-size:1.05rem; margin-top:10px !important; } .env8-big b{ font-size:1.35rem; color:var(--fig-k); }
.env8-kv{ display:grid; grid-template-columns:62px 1fr; gap:8px; padding:6px 2px; border-top:1px solid var(--line); min-height:38px; align-items:center; }
@media (prefers-reduced-motion: reduce){ .env8-w *, .env8-svg *{ transition:none !important; animation:none !important; } }
`;
  if (!document.getElementById('env8-css')) { const s = document.createElement('style'); s.id = 'env8-css'; s.textContent = CSS; document.head.appendChild(s); }
  const on = b => b ? ' env8-on' : '';
  const Tabs = ({ items, v, set }) => html`<div className="env8-tabs" style=${{ gridTemplateColumns: `repeat(${items.length}, minmax(0,1fr))` }}>${items.map((x, j) => html`<button key=${j} aria-pressed=${String(v === j)} onClick=${() => set(j)}>${x}</button>`)}</div>`;
  // Back / Next through a list of exercise items
  const Nav = ({ i, n, set, extra }) => html`<div className="fig-bar"><button className="fig-btn" aria-label="Previous step" disabled=${i === 0} onClick=${() => set(i - 1)}>←</button><span className="grow" style=${{ textAlign: 'center' }}>${i + 1} / ${n}</span>${extra}<button className="fig-btn solid" aria-label="Next step" disabled=${i === n - 1} onClick=${() => set(i + 1)}>Next →</button></div>`;

  /* ── a sentence with a blank: pick the form from the word family; the words around the blank decide ── */
  // item: [number, before, after, family, right word, signal words, why en, why ar]
  function Forms({ ar }) {
    const [i, setI] = useState(0), [pick, setPick] = useState({});
    const [no, pre, post, fam, right, sig, en, a] = FORMS[i], p = pick[i], done = p != null;
    const mk = s => done && sig ? s.split(sig).flatMap((x, j) => j ? [html`<mark key=${j} className="env8-sig">${sig}</mark>`, x] : [x]) : s;
    const pos = w => FAM[fam].find(x => x[0] === w)[1];
    const capE = !done ? 'Look at the words <b>around</b> the blank. Which form fits?' : (p === right ? '<b>Right.</b> ' : `<b>${p}</b> is: ${pos(p)}. It does not fit here. `) + en;
    const capA = !done ? 'بص على الكلام <b>اللي حوالين الفراغ</b>. أنهي شكل ينفع؟' : (p === right ? '<b>صح.</b> ' : 'مش دي. ') + a;
    return html`<figure className="fig"><div className="fig-stage"><div className="env8-w" dir="ltr">
      <p className="env8-src">Book exercise, sentence ${no}</p>
      <p className="env8-q">${mk(pre)}<span className="env8-gap">${done ? right : '?'}</span>${mk(post)}</p>
      <div className="env8-pick">${FAM[fam].map(([w, k]) => html`<button key=${w} className=${!done ? '' : w === right ? 'env8-ok' : w === p ? 'env8-no' : ''} aria-pressed=${String(p === w)} onClick=${() => !done && setPick({ ...pick, [i]: w })}>${w}<small>${done ? k : ' '}</small></button>`)}</div></div></div>
      <${Cap} en=${capE} ar=${capA} showAr=${ar} /><${Nav} i=${i} n=${FORMS.length} set=${setI} /></figure>`;
  }

  /* ── tap the word that makes the sentence false, or say that it is true ── */
  // item: [source, sentence, indexes of the false words (empty = true), why en, why ar]
  function FalseWord({ ar }) {
    const [i, setI] = useState(0), [pick, setPick] = useState({});
    const [src, s, bad, en, a] = SPOT[i], p = pick[i], done = p != null, hit = done && (bad.length ? bad.includes(p) : p === -1);
    const set = v => !done && setPick({ ...pick, [i]: v });
    return html`<figure className="fig"><div className="fig-stage"><div className="env8-w" dir="ltr">
      <p className="env8-src">${src}</p>
      <div className="env8-sent">${s.split(' ').map((w, j) => html`<button key=${i + '-' + j} className=${!done ? '' : bad.includes(j) ? 'env8-ok' : j === p ? 'env8-no' : ''} onClick=${() => set(j)}>${w}</button>`)}</div>
      <button className=${'env8-true' + (!done ? '' : !bad.length ? ' env8-ok' : p === -1 ? ' env8-no' : '')} onClick=${() => set(-1)}>Nothing is wrong: it is True</button></div></div>
      <${Cap} en=${!done ? 'Tap the word that makes the sentence <b>false</b>. If there is none, press the button.' : (hit ? '<b>Right.</b> ' : '<b>Look again.</b> ') + en} ar=${!done ? 'دوس على الكلمة اللي بتخلي الجملة <b>غلط</b>. ولو مفيش، دوس على الزرار.' : (hit ? '<b>صح.</b> ' : '<b>بص تاني.</b> ') + a} showAr=${ar} />
      <${Nav} i=${i} n=${SPOT.length} set=${setI} /></figure>`;
  }
  const FAM = {
    add: [['added', 'past participle'], ['addition', 'noun'], ['additional', 'adjective'], ['additionally', 'adverb']],
    com: [['complicate', 'verb'], ['complications', 'plural noun'], ['complicated', 'adjective'], ['complicatedly', 'adverb']],
    dif: [['differ', 'verb'], ['differentiate', 'verb'], ['difference', 'noun'], ['different', 'adjective']],
    rel: [['rely on', 'verb'], ['reliability', 'noun'], ['reliable', 'adjective'], ['reliably', 'adverb']]
  };
  const FORMS = [
    ['1a', 'Many terminals can be ', ' to a basic system if the need arises.', 'add', 'added', 'can be', 'After "can be" we need the <b>past participle</b>: somebody adds them.', 'بعد can be محتاجين <b>تصريف تالت</b>، لأن فيه حد بيضيفها.'],
    ['1b', '', ' and subtraction are two basic mathematical operations.', 'add', 'addition', 'subtraction', '"subtraction" is a noun, so its partner is a <b>noun</b>. In the exam write it with a capital A.', 'كلمة subtraction اسم، فاللي معاها <b>اسم</b> برضه. وفي الامتحان ابدأها بحرف كبير.'],
    ['1c', 'When buying a system there is often no ', ' charge for the programs.', 'add', 'additional', 'charge', 'Before the noun "charge" we need an <b>adjective</b>.', 'قبل الاسم charge محتاجين <b>صفة</b>.'],
    ['2a', 'There can be many ', ' involved in setting up a computer in an old building.', 'com', 'complications', 'many', 'After "many" comes a <b>plural noun</b>.', 'بعد many ييجي <b>اسم جمع</b>.'],
    ['2b', 'It is sometimes a very ', ' process getting into a computer installation for security reasons.', 'com', 'complicated', 'process', 'Before the noun "process" we need an <b>adjective</b>.', 'قبل الاسم process محتاجين <b>صفة</b>.'],
    ['2c', 'It is sometimes very ', ' to explain computer concepts.', 'com', 'complicated', 'is sometimes very', 'After "is very" comes an <b>adjective</b>.', 'بعد is very تيجي <b>صفة</b>.'],
    ['3a', 'There isn\'t a very big ', ' in flowcharting for a program to be written in Cobol or Fortran.', 'dif', 'difference', 'a very big', 'After "a very big" we need a <b>noun</b>.', 'بعد a very big محتاجين <b>اسم</b>.'],
    ['3b, first blank', 'There are many ', ' computer manufacturers today ...', 'dif', 'different', 'computer manufacturers', 'Before "computer manufacturers" we need an <b>adjective</b>.', 'قبل computer manufacturers محتاجين <b>صفة</b>.'],
    ['3b, second blank', '... a buyer must be able to ', ' between the advantages and disadvantages of each.', 'dif', 'differentiate', 'able to', 'After "able to" comes a <b>base verb</b>. "differentiate between" = see the difference.', 'بعد able to ييجي <b>فعل في المصدر</b>. ومعناه هنا يفرّق بين حاجتين.'],
    ['3c', 'The opinions of programmers as to the best way of solving a problem often ', ' greatly.', 'dif', 'differ', 'opinions', 'The sentence has no verb yet. "opinions" is plural, so <b>differ</b> without -s.', 'الجملة ناقصها <b>فعل</b>، و opinions جمع، فالفعل من غير s.'],
    ['4a', 'Computers are ', ' machines.', 'rel', 'reliable', 'machines', 'Before the noun "machines" we need an <b>adjective</b>.', 'قبل الاسم machines محتاجين <b>صفة</b>.'],
    ['4b', 'If you don\'t know the meaning of a computer term, you cannot always ', ' an all-purpose dictionary for the answer.', 'rel', 'rely on', 'cannot', 'After "cannot" comes a <b>base verb</b>. "rely" always takes "on".', 'بعد cannot ييجي <b>فعل في المصدر</b>. والفعل ده دايمًا معاه on.'],
    ['4c', 'Computers can do mathematical operations quickly and ', '.', 'rel', 'reliably', 'quickly and', '"and" joins equals: "quickly" is an adverb, so we need an <b>adverb</b>.', 'كلمة and بتربط متشابهين، و quickly ظرف، فمحتاجين <b>ظرف</b>.']
  ];
  const SPOT = [
    ['Exam 2022/23', 'Because of the complex electronic circuitry of a computer, data can be either stored or moved about at low speeds.', [18], 'The text says "at <b>enormous</b> speeds". The book has "high"; the exam changed one word.', 'النص بيقول enormous speeds. الكتاب كاتب high والامتحان غيّر كلمة واحدة.'],
    ['Book exercise, sentence 3', 'Not all computers can process data given to them and produce results.', [0, 1], '<b>All</b> computers take information, act on it and return a result.', 'كل أجهزة الكمبيوتر بتاخد معلومات وتشتغل عليها وترجّع نتيجة. المشكلة في Not all.'],
    ['Book exercise, sentence 4', 'The basic concepts of data processing are restricted to computers alone.', [7, 10], 'They "occur in almost <b>every aspect of human life</b>", for example in making clothes.', 'الأفكار دي موجودة في كل جوانب الحياة تقريبًا، زي صناعة الهدوم.'],
    ['Book exercise, sentence 6', 'All other devices used in a computer system are attached to the CPU.', [], '"<b>Attached to the CPU</b> are the various peripheral devices."', 'النص بيقول إن الأجهزة الطرفية متوصلة بالـ CPU، فالجملة سليمة.'],
    ['Book exercise, sentence 8', 'Computers are very much restricted in what they can do.', [4], 'A computer "has <b>no known limit</b> on the kinds of things it can do".', 'النص بيقول no known limit، يعني مفيش حد معروف.'],
    ['Book exercise, sentence 10', 'Computers haven\'t changed our working conditions very much.', [1], 'They "<b>have greatly changed</b> the way in which many kinds of work are performed".', 'النص بيقول العكس: الكمبيوتر غيّر الشغل بشكل كبير.'],
    ['Exam 2022/23 and 2023/24', 'Computers today cost less, are smaller, and need fewer people to operate them than in the past.', [], 'All three are in the text: "portable, more compact, and cheaper", and no large support staff.', 'التلات نقط في النص: أرخص وأصغر ومش محتاجة ناس كتير.']
  ];

  /* ── section 2: the three basic concepts, in a computer and in a clothing factory ── */
  const ICO = {
    in0: 'M5 6h30v24H5zM10 13h14M10 19h20M10 25h9', pr0: 'M10 9h20v20H10zM15 14h10v10H15zM14 9V4M20 9V4M26 9V4M14 34v-5M20 34v-5M26 34v-5', out0: 'M4 6h32v22H4zM14 34h12M20 28v6M11 18l5 5 11-11',
    in1: 'M5 5h13v13H5zM22 9l12-4 1 13-11 2zM9 23l12 1-2 11-12-2zM25 25h10v9H25z', pr1: 'M30 4L10 28l-3 7 6-4L34 8zM10 28c8 8 16-4 24 4', out1: 'M13 5L4 11l4 8 4-2v18h16V17l4 2 4-8-9-6c-3 5-11 5-14 0z'
  };
  function Ipo({ ar }) {
    const [m, setM] = useState(0);
    const steps = m === 0 ? [
      { en: '<b>Input:</b> the information <b>presented to the machine</b>, in the form of instructions and data.', ar: 'الـ <b>input</b> هو المعلومات اللي <b>بتدخل للجهاز</b> في شكل تعليمات وبيانات.' },
      { en: '<b>Processing:</b> the machine <b>acts on</b> the information, inside.', ar: 'الـ <b>processing</b> هو <b>الشغل اللي بيحصل جوه</b> الجهاز على المعلومات.' },
      { en: '<b>Output:</b> a <b>result</b> is returned.', ar: 'الـ <b>output</b> هو <b>النتيجة</b> اللي بترجع لك.' }] : [
      { en: '<b>Input</b> outside computers: the <b>pieces of cut cloth</b>.', ar: 'الـ <b>input</b> هنا هو <b>قطع القماش المقصوصة</b>.' },
      { en: '<b>Processing:</b> the <b>sewing together</b> of these pieces.', ar: 'الـ <b>processing</b> هو <b>خياطة القطع</b> مع بعض.' },
      { en: '<b>Output:</b> the <b>finished garment</b>. So these concepts are not for computers alone.', ar: 'الـ <b>output</b> هو <b>قطعة الهدوم الجاهزة</b>. يعني الفكرة مش للكمبيوتر بس.' }];
    const [i, ctl] = useSteps(3, 3400);
    const D = [['Input', 'Instructions and data', 'The pieces of cut cloth'], ['Processing', 'The internal manipulative operations', 'The sewing together of these pieces'], ['Output', 'The result', 'The finished garment']];
    return html`<figure className="fig"><div className="fig-stage"><div className="env8-w" dir="ltr">
      <${Tabs} items=${['Computer', 'Clothing factory']} v=${m} set=${setM} />
      ${D.map((d, j) => html`<div key=${j}>${j > 0 && html`<p className=${'env8-dn' + on(i >= j)}>↓</p>`}<div className=${'env8-row' + on(i === j)}><svg viewBox="0 0 40 38" aria-hidden="true"><path d=${ICO[['in', 'pr', 'out'][j] + m]} fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" /></svg><span><b>${d[0]}</b>${d[m + 1]}</span></div></div>`)}</div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 3: Figure 3.1, one part at a time ── */
  function Hw({ ar }) {
    const steps = [
      { en: '<b>Figure 3.1:</b> four boxes. Everything is joined to the one in the middle.', ar: 'رسمة 3.1 فيها <b>أربع مربعات</b>، وكله متوصل باللي في النص.' },
      { en: '<b>Input devices</b> send information in. The text names <b>card readers</b> and <b>keyboards</b>.', ar: 'أجهزة الإدخال بتدخّل المعلومات. النص ذكر <b>قارئ الكروت</b> و <b>الكيبورد</b>.' },
      { en: 'The <b>centerpiece</b> has three names: the <b>computer</b>, the <b>processor</b> or the <b>CPU</b>. It holds two things.', ar: 'الجزء المركزي له <b>تلات أسماء</b>: الـ computer أو الـ processor أو الـ CPU. وجواه حاجتين.' },
      { en: 'The result goes <b>out</b>. This arrow has one head.', ar: 'النتيجة بتطلع <b>لبره</b>. السهم ده براس واحدة.' },
      { en: '<b>Secondary storage</b> keeps data or programs for <b>long periods of time</b>. The arrow has <b>two heads</b> ‡.', ar: 'الـ <b>secondary storage</b> بيحفظ البيانات أو البرامج <b>لمدة طويلة</b>. السهم هنا <b>براسين</b> ‡.' }];
    const C = [['All around the CPU', 'input, output, secondary storage'], ['Peripheral devices', 'card readers, keyboards'], ['Inside the "computer"', '1. parts that do calculations and other data manipulations  2. high-speed internal memory, used during execution'], ['Output', 'the result comes out'], ['Secondary memory devices', 'magnetic tapes, magnetic disks']];
    const [i, ctl] = useSteps(5, 3800);
    const H = (x, y, r, k) => html`<path d="M-6 -9L0 0L6 -9" transform=${`translate(${x} ${y}) rotate(${r})`} className=${'env8-ln' + on(k)} />`;
    return html`<figure className="fig"><div className="fig-stage"><div className="env8-w" dir="ltr"><svg className="env8-svg" viewBox="0 0 320 182" role="img" aria-label="Figure 3.1: input to computer to output, and secondary storage under the computer with a two-headed arrow">
      <rect x="3" y="34" width="72" height="44" rx="7" className=${'env8-bx' + on(i === 1)} /><text x="39" y="61" textAnchor="middle" fontSize="15">INPUT</text>
      <rect x="106" y="14" width="108" height="84" rx="9" className=${'env8-bx' + on(i === 2 || i === 0)} /><text x="160" y="51" textAnchor="middle" fontSize="16">COMPUTER</text><text x="160" y="73" textAnchor="middle" fontSize="15" className="env8-mu">(CPU)</text>
      <rect x="243" y="34" width="74" height="44" rx="7" className=${'env8-bx' + on(i === 3)} /><text x="280" y="61" textAnchor="middle" fontSize="15">OUTPUT</text>
      <rect x="92" y="136" width="136" height="42" rx="7" className=${'env8-bx' + on(i === 4)} /><text x="160" y="162" textAnchor="middle" fontSize="15">SEC. STORAGE</text>
      <path d="M77 56H103" className=${'env8-ln' + on(i === 1)} />${H(104, 56, -90, i === 1)}<path d="M216 56H240" className=${'env8-ln' + on(i === 3)} />${H(241, 56, -90, i === 3)}
      <path d="M160 101V133" className=${'env8-ln' + on(i === 4)} />${H(160, 134, 0, i === 4)}${H(160, 100, 180, i === 4)}</svg>
      <div className="env8-card env8-on" style=${{ minHeight: '74px' }}><b className="env8-t">${C[i][0]}</b>${i === 2 ? html`<span>(1) the parts that perform calculations and other data manipulations<br/>(2) the high-speed internal memory</span>` : C[i][1]}</div></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 4: few instructions, no end of sequences (our own three-instruction machine; the count is computed) ── */
  function Seq({ ar }) {
    const OPS = ['Add', 'Move', 'Compare'], [n, setN] = useState(1), N = OPS.length;
    const count = Math.pow(N, n), seq = k => Array.from({ length: n }, (_, j) => Math.floor(k / Math.pow(N, j)) % N);
    const show = Array.from({ length: 3 }, (_, k) => seq(Math.floor(count * [0.21, 0.55, 0.87][k])));
    return html`<figure className="fig"><div className="fig-stage"><div className="env8-w" dir="ltr">
      <p><b>Limited:</b> this machine knows only ${N} instructions</p>
      <div className="env8-ops">${OPS.map((o, j) => html`<span key=${j} className=${'env8-c' + j}><b>${o[0]}</b> ${o}</span>`)}</div>
      <p style=${{ marginTop: '9px' }}><b>Three programs</b> of ${n} step${n > 1 ? 's' : ''}:</p>
      ${show.map((s, k) => html`<div key=${k} className="env8-seq">${s.map((o, j) => html`<i key=${j} className=${'env8-c' + o}>${OPS[o][0]}</i>`)}</div>`)}
      <p className="env8-big">${Array(Math.min(n, 4)).fill(N).join(' × ')}${n > 4 ? ' × ...' : ''} = <b>${count.toLocaleString('en-US')}</b></p><p style=${{ textAlign: 'center' }}>different sequence${count > 1 ? 's' : ''}</p></div></div>
      <${Cap} en=${n < 8 ? 'Our own small machine ‡. Add a step and count the <b>sequences</b> again.' : 'Eight steps only, and there is <b>always room for one more step</b>. That is "an <b>infinite number of sequences</b>".'} ar=${n < 8 ? 'مكنة صغيرة من عندنا ‡. زوّد خطوة وشوف عدد <b>الترتيبات</b> بقى كام.' : 'دول تمن خطوات بس، و <b>دايمًا تقدر تزوّد خطوة</b>. عشان كده النص قال إن العدد لا نهائي.'} showAr=${ar} />
      <div className="fig-bar"><button className="fig-btn" aria-label="Previous step" disabled=${n === 1} onClick=${() => setN(n - 1)}>− step</button><span className="grow"></span><button className="fig-btn solid" aria-label="Next step" disabled=${n === 8} onClick=${() => setN(n + 1)}>+ step</button></div></figure>`;
  }

  /* ── section 5: then and now (the drawing is ours; the three lines are the text's) ── */
  function ThenNow({ ar }) {
    const [m, setM] = useState(0);
    const P = (x, y) => html`<g key=${x} transform=${`translate(${x} ${y})`}><circle cx="0" cy="-15" r="7" fill="var(--fig-k)" /><path d="M-11 12C-11 -8 11 -8 11 12Z" fill="var(--fig-k)" /></g>`;
    const R = [['Cost', 'Very expensive to own and run', 'Cheaper'], ['Size', 'Large ‡', 'Portable and more compact'], ['People', 'A large number of support personnel', 'Fewer people']];
    return html`<figure className="fig"><div className="fig-stage"><div className="env8-w" dir="ltr">
      <${Tabs} items=${['Late 1950s, early 1960s', 'Now']} v=${m} set=${setM} />
      <svg className="env8-svg" viewBox="0 0 320 124" role="img" aria-label=${m ? 'One person with a laptop' : 'A row of large cabinets and seven support people'}>
        ${m === 0 ? html`<g>${[0, 1, 2, 3].map(k => html`<g key=${k}><rect x=${8 + k * 77} y="6" width="72" height="72" rx="4" className="env8-bx" /><circle cx=${30 + k * 77} cy="26" r="11" className="env8-ln" /><circle cx=${58 + k * 77} cy="26" r="11" className="env8-ln" /><path d=${`M${18 + k * 77} 50h52M${18 + k * 77} 60h52M${18 + k * 77} 69h30`} className="env8-ln" /></g>`)}${[30, 73, 116, 160, 204, 247, 290].map(x => P(x, 110))}</g>`
        : html`<g><rect x="156" y="44" width="70" height="46" rx="4" className="env8-bx env8-on" /><path d="M146 96H236L228 90H154Z" className="env8-bx" /><path d="M120 97H262M132 97v22M250 97v22" className="env8-ln" />${P(94, 104)}</g>`}</svg>
      ${R.map((r, j) => html`<div key=${j} className="env8-kv"><b>${r[0]}</b><span>${r[m + 1]}</span></div>`)}</div></div>
      <${Cap} en=${m ? '"This has all changed now that computing power has become <b>portable, more compact, and cheaper</b>."' : 'Because of their <b>size and reliability</b>, many people were needed to keep the equipment operating.'} ar=${m ? 'دلوقتي الكمبيوتر بقى <b>سهل تشيله، وأصغر، وأرخص</b>.' : 'بسبب <b>الحجم ومستوى الاعتماد عليها</b> كانت محتاجة ناس كتير عشان تفضل شغالة.'} showAr=${ar} /></figure>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'en-u3-ipo': Ipo, 'en-u3-hardware': Hw, 'en-u3-sequences': Seq, 'en-u3-then-now': ThenNow, 'en-u3-false-word': FalseWord, 'en-u3-word-forms': Forms });
})();

/* ── part L9 ── */
/* ── part L9 ── */
// English visuals, Lecture 9 (Reading Unit 4). Everything comes from the lecture's notes; our own examples say so (‡).
(function () {
  const { useState, useEffect } = React;
  const { html, useSteps, Cap, Bar, calm } = window.FIGKIT;
  const CSS = `
.env9-w{ max-width:460px; margin:0 auto; color:var(--ink); font-size:.88rem; line-height:1.36; }
.env9-w p{ margin:0; }
.env9-svg{ display:block; width:100%; height:auto; max-width:440px !important; margin:0 auto; }
.env9-svg text{ fill:var(--ink); font-family:var(--body); font-weight:700; }
.env9-svg text.env9-wh{ fill:#fff; } .env9-svg text.env9-mu{ fill:var(--graphite); font-weight:600; }
.env9-bx{ fill:var(--paper); stroke:var(--graphite); stroke-width:1.6; transition:fill .35s, stroke .35s; }
.env9-bx.env9-on{ fill:color-mix(in srgb, var(--fig-k) 24%, var(--paper)); stroke:var(--fig-k); stroke-width:2.8; }
.env9-ln{ fill:none; stroke:var(--graphite); stroke-width:2.2; } .env9-ln.env9-on{ stroke:var(--fig-k); stroke-width:3.4; }
.env9-tabs{ display:grid; gap:6px; margin-bottom:8px; }
.env9-tabs button, .env9-pick button, .env9-sent button{ font:700 .84rem/1.2 var(--body); min-height:36px; padding:5px 4px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.env9-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.env9-card{ border:1.5px solid var(--line); border-radius:9px; background:var(--paper); padding:7px 10px; margin-top:7px; }
.env9-card.env9-on{ border-color:var(--fig-k); box-shadow:0 0 0 1px var(--fig-k); }
.env9-card b.env9-t{ display:block; color:var(--fig-k); }
.env9-q{ min-height:78px; border-left:4px solid var(--fig-k); background:var(--paper-2); padding:8px 11px; font-size:.97rem; line-height:1.5; border-radius:0 8px 8px 0; box-sizing:border-box; }
.env9-q mark{ background:none; color:inherit; } .env9-q mark.env9-sig{ box-shadow:inset 0 -3px 0 var(--warn); font-weight:700; }
.env9-gap{ display:inline-block; min-width:64px; text-align:center; border-bottom:2px solid var(--graphite); font-weight:800; line-height:1.25; color:var(--fig-k); }
.env9-pick{ display:grid; grid-template-columns:1fr 1fr; gap:6px; margin-top:9px; }
.env9-pick button{ min-height:46px; } .env9-pick button small{ display:block; font-weight:500; font-size:.76rem; color:var(--graphite); }
.env9-pick button.env9-ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 15%, var(--paper)); box-shadow:0 0 0 1px var(--ok); }
.env9-pick button.env9-no{ border-color:var(--warn); border-style:dashed; }
.env9-sent{ display:flex; flex-wrap:wrap; gap:5px; min-height:150px; align-content:flex-start; }
.env9-sent button{ font-weight:600; font-size:.9rem; min-height:34px; padding:4px 8px; }
.env9-sent button.env9-ok{ border-color:var(--warn); background:color-mix(in srgb, var(--warn) 20%, var(--paper)); box-shadow:0 0 0 1px var(--warn); font-weight:800; }
.env9-sent button.env9-no{ border-style:dashed; color:var(--graphite); }
.env9-true{ display:block; width:100%; margin-top:8px; font:700 .86rem/1.2 var(--body); min-height:36px; border-radius:8px; border:1.5px solid var(--ok); background:var(--paper); color:var(--ink); cursor:pointer; }
.env9-true.env9-ok{ background:color-mix(in srgb, var(--ok) 20%, var(--paper)); box-shadow:0 0 0 1px var(--ok); } .env9-true.env9-no{ border-color:var(--line); border-style:dashed; color:var(--graphite); }
.env9-src{ font-size:.78rem; font-weight:700; color:var(--graphite); margin:0 0 6px !important; }
.env9-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.env9-slot{ border:1.5px dashed var(--line); border-radius:9px; padding:6px; min-height:116px; background:var(--paper); text-align:center; box-sizing:border-box; } .env9-slot.env9-on{ border:1.5px solid var(--fig-k); }
.env9-slot > p{ font-weight:700; font-size:.8rem; margin-bottom:5px !important; } .env9-slot em{ display:block; margin-top:22px; color:var(--graphite); font-style:normal; font-size:.82rem; }
.env9-prog{ border-radius:7px; background:color-mix(in srgb, var(--fig-k) 18%, var(--paper)); padding:5px 4px; font-size:.77rem; line-height:1.35; } .env9-prog b, .env9-prog span{ display:block; } .env9-prog b{ color:var(--fig-k); }
.env9-data{ display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-top:8px; } .env9-data div{ border:1.5px solid var(--line); border-radius:9px; background:var(--paper); padding:5px; text-align:center; } .env9-data b, .env9-data span{ display:block; } .env9-data b{ font-size:1.05rem; }
.env9-data .env9-yes{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 15%, var(--paper)); } .env9-data .env9-rej{ border-color:var(--warn); background:color-mix(in srgb, var(--warn) 15%, var(--paper)); }
.env9-lane{ margin-bottom:8px; } .env9-lane p{ display:flex; justify-content:space-between; gap:8px; margin-bottom:3px !important; } .env9-lane p span{ color:var(--graphite); font-size:.8rem; }
.env9-lane > div{ height:14px; border-radius:7px; background:var(--paper-2); border:1px solid var(--line); overflow:hidden; } .env9-lane i{ display:block; height:100%; background:var(--fig-k); } .env9-lane i.env9-slow{ background:var(--warn); }
.env9-pm{ display:flex; justify-content:center; align-items:center; gap:12px; margin:5px 0; } .env9-pm button{ width:38px; height:34px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); font:800 1.1rem/1 var(--body); cursor:pointer; } .env9-pm button:disabled{ opacity:.4; }
.env9-five{ display:grid; grid-template-columns:repeat(5, minmax(0,1fr)); gap:6px; } .env9-five button{ min-height:42px; border-radius:8px; border:2px solid; font:800 1.05rem/1 var(--body); color:var(--ink); background:var(--paper); cursor:pointer; }
.env9-five .env9-cap{ border-color:var(--ok); } .env9-five .env9-lim{ border-color:var(--warn); } .env9-five .env9-cap.env9-on{ background:color-mix(in srgb, var(--ok) 28%, var(--paper)); } .env9-five .env9-lim.env9-on{ background:color-mix(in srgb, var(--warn) 28%, var(--paper)); }
.env9-link{ font-weight:800; font-size:1.02rem; }
.env9-kind{ text-align:center; font-weight:700; border-radius:8px; padding:7px; margin-top:8px !important; border:1.5px solid; } .env9-kind.env9-cap{ border-color:var(--ok); } .env9-kind.env9-lim{ border-color:var(--warn); }
.env9-emp{ display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:5px; } .env9-emp span{ text-align:center; font-size:.76rem; font-weight:700; padding:5px 1px; border-radius:7px; border:1.5px solid var(--line); background:var(--paper); } .env9-emp span.env9-on{ border-color:var(--fig-k); color:var(--fig-k); }
.env9-in{ display:grid; grid-template-columns:1fr auto; gap:0 10px; line-height:1.4; }
@media (prefers-reduced-motion: reduce){ .env9-w *, .env9-svg *{ transition:none !important; animation:none !important; } }
`;
  if (!document.getElementById('env9-css')) { const s = document.createElement('style'); s.id = 'env9-css'; s.textContent = CSS; document.head.appendChild(s); }
  const on = b => b ? ' env9-on' : '';
  const Tabs = ({ items, v, set }) => html`<div className="env9-tabs" style=${{ gridTemplateColumns: `repeat(${items.length}, minmax(0,1fr))` }}>${items.map((x, j) => html`<button key=${j} aria-pressed=${String(v === j)} onClick=${() => set(j)}>${x}</button>`)}</div>`;
  // Back / Next through a list of exercise items
  const Nav = ({ i, n, set, extra }) => html`<div className="fig-bar"><button className="fig-btn" aria-label="Previous step" disabled=${i === 0} onClick=${() => set(i - 1)}>←</button><span className="grow" style=${{ textAlign: 'center' }}>${i + 1} / ${n}</span>${extra}<button className="fig-btn solid" aria-label="Next step" disabled=${i === n - 1} onClick=${() => set(i + 1)}>Next →</button></div>`;

  /* ── a sentence with a blank: pick the form from the word family; the words around the blank decide ── */
  // item: [number, before, after, family, right word, signal words, why en, why ar]
  function Forms({ ar }) {
    const [i, setI] = useState(0), [pick, setPick] = useState({});
    const [no, pre, post, fam, right, sig, en, a] = FORMS[i], p = pick[i], done = p != null;
    const mk = s => done && sig ? s.split(sig).flatMap((x, j) => j ? [html`<mark key=${j} className="env9-sig">${sig}</mark>`, x] : [x]) : s;
    const pos = w => FAM[fam].find(x => x[0] === w)[1];
    const capE = !done ? 'Look at the words <b>around</b> the blank. Which form fits?' : (p === right ? '<b>Right.</b> ' : `<b>${p}</b> is: ${pos(p)}. It does not fit here. `) + en;
    const capA = !done ? 'بص على الكلام <b>اللي حوالين الفراغ</b>. أنهي شكل ينفع؟' : (p === right ? '<b>صح.</b> ' : 'مش دي. ') + a;
    return html`<figure className="fig"><div className="fig-stage"><div className="env9-w" dir="ltr">
      <p className="env9-src">Book exercise, sentence ${no}</p>
      <p className="env9-q">${mk(pre)}<span className="env9-gap">${done ? right : '?'}</span>${mk(post)}</p>
      <div className="env9-pick">${FAM[fam].map(([w, k]) => html`<button key=${w} className=${!done ? '' : w === right ? 'env9-ok' : w === p ? 'env9-no' : ''} aria-pressed=${String(p === w)} onClick=${() => !done && setPick({ ...pick, [i]: w })}>${w}<small>${done ? k : ' '}</small></button>`)}</div></div></div>
      <${Cap} en=${capE} ar=${capA} showAr=${ar} /><${Nav} i=${i} n=${FORMS.length} set=${setI} /></figure>`;
  }

  /* ── tap the word that makes the sentence false, or say that it is true ── */
  // item: [source, sentence, indexes of the false words (empty = true), why en, why ar]
  function FalseWord({ ar }) {
    const [i, setI] = useState(0), [pick, setPick] = useState({});
    const [src, s, bad, en, a] = SPOT[i], p = pick[i], done = p != null, hit = done && (bad.length ? bad.includes(p) : p === -1);
    const set = v => !done && setPick({ ...pick, [i]: v });
    return html`<figure className="fig"><div className="fig-stage"><div className="env9-w" dir="ltr">
      <p className="env9-src">${src}</p>
      <div className="env9-sent">${s.split(' ').map((w, j) => html`<button key=${i + '-' + j} className=${!done ? '' : bad.includes(j) ? 'env9-ok' : j === p ? 'env9-no' : ''} onClick=${() => set(j)}>${w}</button>`)}</div>
      <button className=${'env9-true' + (!done ? '' : !bad.length ? ' env9-ok' : p === -1 ? ' env9-no' : '')} onClick=${() => set(-1)}>Nothing is wrong: it is True</button></div></div>
      <${Cap} en=${!done ? 'Tap the word that makes the sentence <b>false</b>. If there is none, press the button.' : (hit ? '<b>Right.</b> ' : '<b>Look again.</b> ') + en} ar=${!done ? 'دوس على الكلمة اللي بتخلي الجملة <b>غلط</b>. ولو مفيش، دوس على الزرار.' : (hit ? '<b>صح.</b> ' : '<b>بص تاني.</b> ') + a} showAr=${ar} />
      <${Nav} i=${i} n=${SPOT.length} set=${setI} /></figure>`;
  }
  const FAM = {
    rep: [['repeat', 'verb'], ['repetition', 'noun'], ['repetitive', 'adjective'], ['repeatedly', 'adverb']],
    com: [['compare', 'verb'], ['comparison', 'noun'], ['comparable', 'adjective'], ['comparatively', 'adverb']],
    fix: [['repair', 'verb (also a singular noun)'], ['repairs', 'plural noun'], ['repaired', 'past participle'], ['repairable', 'adjective']],
    acc: [['accuracy', 'noun'], ['accurate', 'adjective'], ['accurately', 'adverb']]
  };
  const FORMS = [
    ['1a', 'There are some people who ', ' arrive late to class whenever they\'re working on a program because they forget the time.', 'rep', 'repeatedly', 'arrive', 'Before the verb "arrive", telling how often: an <b>adverb</b>.', 'قبل الفعل arrive وبيقول قد إيه بيحصل، يبقى <b>ظرف</b>.'],
    ['1b', 'A computer can do ', ' operations without getting tired or bored.', 'rep', 'repetitive', 'operations', 'Before the noun "operations" we need an <b>adjective</b>.', 'قبل الاسم operations محتاجين <b>صفة</b>.'],
    ['1c', '', ' which can be a boring and unproductive task has been eliminated with the use of computers.', 'rep', 'repetition', 'has been eliminated', 'It is the subject of "has been eliminated": a <b>noun</b>. Start it with a capital letter.', 'ده فاعل has been eliminated، يبقى <b>اسم</b>. وابدأه بحرف كبير.'],
    ['1d', 'A computer can ', ' the same operation over and over again accurately without becoming bored or tired.', 'rep', 'repeat', 'can', 'After "can" comes a <b>base verb</b>.', 'بعد can ييجي <b>فعل في المصدر</b>.'],
    ['2a', 'Renting a computer isn\'t ', ' to owning one.', 'com', 'comparable', 'isn\'t', 'After "is not", with "to" after it: the <b>adjective</b> comparable (to).', 'بعد is not وبعدها to، يبقى <b>الصفة</b> comparable.'],
    ['2b', 'Computers can ', ' numbers.', 'com', 'compare', 'can', 'After "can" comes a <b>base verb</b>.', 'بعد can ييجي <b>فعل في المصدر</b>.'],
    ['2c', 'There is sometimes very little ', ' to be made between two different brand-name microcomputers.', 'com', 'comparison', 'very little', 'After "very little" we need a <b>noun</b>.', 'بعد very little محتاجين <b>اسم</b>.'],
    ['2d', 'The difference in price of microcomputers from different manufacturers can be ', ' small.', 'com', 'comparatively', 'small', '"small" is an adjective. Only an <b>adverb</b> can describe an adjective.', 'كلمة small صفة، والصفة بيوصفها <b>ظرف</b>.'],
    ['3a', 'When the computer is down it needs to be ', '.', 'fix', 'repaired', 'to be', 'After "to be", and somebody does it to the computer: <b>past participle</b>.', 'بعد to be وحد بيعملها للجهاز، يبقى <b>تصريف تالت</b>.'],
    ['3b', 'Electronic equipment often takes a long time to ', '.', 'fix', 'repair', 'time to', 'After "to" comes a <b>base verb</b>.', 'بعد to ييجي <b>فعل في المصدر</b>.'],
    ['3c', '', ' to a computer system are often done by the same company who manufactured the system.', 'fix', 'repairs', 'are', 'The verb is "are", so the subject is a <b>plural noun</b>. Start it with a capital letter.', 'الفعل are يبقى الفاعل <b>اسم جمع</b>. وابدأه بحرف كبير.'],
    ['4a', 'A computer is always ', ' in its results if well prepared.', 'acc', 'accurate', 'is always', 'After "is" we need an <b>adjective</b>.', 'بعد is محتاجين <b>صفة</b>.'],
    ['4b', '', ' is one of the advantages of using computers in research or in statistical analysis.', 'acc', 'accuracy', 'is one', 'It is the subject of "is": a <b>noun</b>. Start it with a capital letter.', 'ده فاعل is، يبقى <b>اسم</b>. وابدأه بحرف كبير.'],
    ['4c', 'Computers can produce results quickly and ', '.', 'acc', 'accurately', 'quickly and', '"and" joins equals: "quickly" is an adverb, so we need an <b>adverb</b>.', 'كلمة and بتربط متشابهين، و quickly ظرف، فمحتاجين <b>ظرف</b>.']
  ];
  const SPOT = [
    ['Exam 2022/23', 'A computer can think and solve problems by itself.', [3, 7, 8], 'It has <b>no intuition</b> and "can only proceed as it has been programmed to". The wrong words: "think" and "by itself".', 'الكمبيوتر معندوش حدس وبيمشي على البرنامج بس. الغلط في think وفي by itself.'],
    ['Exam 2022/23', 'A computer is a single-purpose machine in that it cannot be programmed to solve various types of problems.', [4, 9], 'The text: "general-purpose computers <b>can</b> be programmed to solve various types of problems".', 'النص بيقول إن الأجهزة <b>general-purpose</b> وتقدر تحل أنواع كتير من المسائل.'],
    ['Exam 2022/23', 'A computer can repeat the same operation over and over again forever if permitted.', [], '"<b>thousands of times</b>, without becoming bored, tired, or even careless".', 'النص بيقول إنه بيكرر آلاف المرات من غير زهق ولا تعب، فالجملة سليمة.'],
    ['Book exercise, sentence 5', 'Computers do not usually make mistakes unless they break down.', [], '"these machines are very <b>accurate and reliable</b>", but they sometimes break down.', 'النص بيقول إنها دقيقة ويُعتمد عليها، بس ساعات بتعطل. الجملة سليمة.'],
    ['Book exercise, sentence 4', 'The speed at which different computer components function is considered to be one of the limitations of a computer.', [15], 'The text puts speed among the <b>capabilities</b>. (This one can be argued: see the notes.)', 'النص حاطط السرعة مع <b>القدرات</b>. الجملة دي عليها كلام، والتفاصيل في الشرح.'],
    ['Book exercise, sentence 2', 'A computer is a useless machine if its capabilities and limitations are unknown.', [4], 'Only "its usefulness cannot be <b>thoroughly understood</b>". (This one can be argued: see the notes.)', 'النص قال إن فايدته مش هتتفهم كويس، مش إنه ملوش فايدة. الجملة دي عليها كلام برضه.'],
    ['Our practice sentence ‡', 'When a computer fails, it is always due to human error.', [6], 'The text says "in <b>most</b> instances". Sometimes the machine itself malfunctions.', 'النص بيقول <b>في أغلب الحالات</b> مش دايمًا. ساعات الجهاز نفسه بيعطل.']
  ];

  /* ── section 1: no program, no work (12 and "abc" are our own data) ── */
  function First({ ar }) {
    const steps = [
      { en: 'The memory is <b>empty</b> and data arrives. The computer "knows absolutely nothing, not even how to <b>accept or reject data</b>".', ar: 'الـ memory <b>فاضية</b> والبيانات وصلت. الكمبيوتر ميعرفش أي حاجة، ولا حتى <b>يقبل البيانات أو يرفضها</b>.' },
      { en: 'First, a person <b>prepares</b> the program.', ar: 'أول حاجة: الإنسان <b>بيجهّز</b> البرنامج.' },
      { en: 'Second, the program is <b>stored in the memory</b>.', ar: 'تاني حاجة: البرنامج <b>بيتخزن في الـ memory</b>.' },
      { en: 'Now the same computer accepts 12 and rejects "abc", because the program <b>told it how</b>.', ar: 'دلوقتي نفس الجهاز قبل 12 ورفض abc، لأن البرنامج <b>قاله إزاي</b>.' },
      { en: '"Even the most sophisticated computer ... <b>must be told what to do</b>."', ar: 'حتى أكتر كمبيوتر متطور <b>لازم حد يقوله يعمل إيه</b>.' }];
    const [i, ctl] = useSteps(5, 3900);
    const PROG = ['If it is a number,', 'accept it.', 'If not, reject it.'];
    const prog = html`<div className="env9-prog"><b>Program</b>${PROG.map((l, j) => html`<span key=${j}>${l}</span>`)}</div>`;
    return html`<figure className="fig"><div className="fig-stage"><div className="env9-w" dir="ltr">
      <div className="env9-two"><div className=${'env9-slot' + on(i === 1)}><p>Programmer</p>${i === 1 ? prog : html`<em>${i === 0 ? 'nothing written yet' : 'done'}</em>`}</div>
        <div className=${'env9-slot' + on(i >= 2)}><p>Computer's memory</p>${i >= 2 ? prog : html`<em>empty</em>`}</div></div>
      <div className="env9-data">${[['12', 1], ['abc', 0]].map(([d, ok]) => html`<div key=${d} className=${i >= 3 ? (ok ? 'env9-yes' : 'env9-rej') : ''}><b>${d}</b><span>${i >= 3 ? (ok ? 'accepted ✓' : 'rejected ✗') : '?'}</span></div>`)}</div>
      <div className=${'env9-card' + on(i >= 3)} style=${{ textAlign: 'center', fontWeight: 700 }}>${i < 3 ? 'The computer knows nothing' : 'The computer follows the program'}</div></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 2: three kinds of operations, and the text's 1000 cards a minute (the bars are our drawing, not to scale) ── */
  function Speed({ ar }) {
    const [run, setRun] = useState(0), [go, setGo] = useState(false), [n, setN] = useState(3000), RATE = 1000;
    useEffect(() => { if (!run) return; setGo(false); const t = setTimeout(() => setGo(true), 60); return () => clearTimeout(t); }, [run]);
    const L = [['Arithmetic', 'electronic ‡', .25], ['Decision-making', 'electronic ‡', .25], ['Input-output', 'mechanical motion', 4.5]], min = n / RATE;
    return html`<figure className="fig"><div className="fig-stage"><div className="env9-w" dir="ltr">
      ${L.map(([a, b, s], j) => html`<div key=${j} className="env9-lane"><p><b>${a}</b><span>${b}</span></p><div><i className=${j === 2 ? 'env9-slow' : ''} style=${{ width: go ? '100%' : '0%', transition: go && !calm() ? `width ${s}s linear` : 'none' }}></i></div></div>`)}
      <button className="env9-true" style=${{ borderColor: 'var(--fig-k)' }} onClick=${() => setRun(run + 1)}>${run ? 'Run again' : 'Run the three operations'}</button>
      <div className="env9-card env9-on" style=${{ textAlign: 'center' }}><b className="env9-t">${RATE} cards read per minute</b><div className="env9-pm"><button aria-label="Fewer cards" disabled=${n <= 1000} onClick=${() => setN(n - 1000)}>−</button><b>${n.toLocaleString('en-US')} cards</b><button aria-label="More cards" disabled=${n >= 9000} onClick=${() => setN(n + 1000)}>+</button></div>${n} ÷ ${RATE} = <b>${min} minute${min === 1 ? '' : 's'}</b></div></div></div>
      <${Cap} en=${'Decision-making speeds are <b>comparable to</b> arithmetic speeds. <b>Input-output</b> needs more time: a part must really move. (Bars not to scale ‡.)'} ar=${'سرعة اتخاذ القرار <b>قريبة من</b> سرعة الحساب. أما <b>الإدخال والإخراج</b> فأبطأ، لأن فيه جزء بيتحرك فعلًا. والرسم مش بمقياس حقيقي ‡.'} showAr=${ar} /></figure>`;
  }

  /* ── section 5: the five points in order, with their linking words ── */
  function Five({ ar }) {
    const D = [
      ['In the first place', 'Repetitive operations', 'thousands of times, without becoming bored, tired, or even careless', 1],
      ['Secondly', 'Speed', 'can process information at extremely rapid rates', 1],
      ['Thirdly', 'Accuracy and reliability', 'whatever level of accuracy is specified by the programmer', 1],
      ['In the fourth place', 'Flexibility', 'can be programmed to solve various types of problems', 1],
      ['Finally', 'No intuition', 'can only proceed as it has been programmed to', 0]];
    const steps = [
      { en: '<b>Point 1</b> is a capability: it repeats and never gets tired.', ar: 'النقطة الأولى <b>قدرة</b>: بيكرر ومبيتعبش.' },
      { en: '<b>Point 2</b> is a capability. Only input-output is slower.', ar: 'النقطة التانية <b>قدرة</b>. الإدخال والإخراج بس هو الأبطأ.' },
      { en: '<b>Point 3</b> is a capability. In most instances a failure is due to human error.', ar: 'النقطة التالتة <b>قدرة</b>. وفي أغلب الحالات العطل سببه غلطة إنسان.' },
      { en: '<b>Point 4</b> is a capability: a big problem = many little problems, one after another.', ar: 'النقطة الرابعة <b>قدرة</b>: المشكلة الكبيرة بتتقسم لمشاكل صغيرة.' },
      { en: '<b>Point 5</b> is the clear <b>limitation</b>.', ar: 'النقطة الخامسة هي <b>العيب الواضح</b>.' }];
    const [i, ctl] = useSteps(5, 3600), d = D[i];
    return html`<figure className="fig"><div className="fig-stage"><div className="env9-w" dir="ltr">
      <div className="env9-five">${D.map((x, j) => html`<button key=${j} className=${(x[3] ? 'env9-cap' : 'env9-lim') + on(i === j)} aria-label=${'Point ' + (j + 1)} onClick=${() => ctl.go(j)}>${j + 1}</button>`)}</div>
      <div className="env9-card" style=${{ minHeight: '122px' }}><p className="env9-link">${d[0]},</p><b className="env9-t" style=${{ fontSize: '1.08rem', margin: '4px 0' }}>${d[1]}</b>"${d[2]}"</div>
      <p className=${'env9-kind ' + (d[3] ? 'env9-cap' : 'env9-lim')}>${d[3] ? 'Capability: what it can do' : 'Limitation: what it cannot do'}</p></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 6: the payroll loop (names and numbers are ours; the first employee is the one of the notes) ── */
  const OUR = { over: 40, extra: 1.5, ins: 60, pen: 100 };
  const pay = ([rate, hours, tax]) => { const h = Math.min(hours, OUR.over), x = Math.max(0, hours - OUR.over), gross = h * rate + x * rate * OUR.extra, t = gross * tax / 100; return { h, x, gross, t, net: gross - t - OUR.ins - OUR.pen }; };
  function Payroll({ ar }) {
    const E = [[50, 40, 10], [40, 30, 10], [50, 44, 10]];
    const steps = E.flatMap((e, k) => { const r = pay(e); return [
      { en: `<b>Employee ${k + 1}, first: input.</b> Five pieces of information.`, ar: `الموظف رقم ${k + 1}، أول خطوة: <b>إدخال</b> خمس معلومات.` },
      { en: `<b>Second: arithmetic and decision making.</b> Are the hours more than ${OUR.over}? ${r.x ? 'Yes, so ' + r.x + ' hours are paid one and a half times (our rule ‡).' : 'No, so there is no overtime pay.'}`, ar: `تاني خطوة: <b>حساب واتخاذ قرار</b>. الساعات أكتر من ${OUR.over}؟ ${r.x ? 'أيوه، يبقى ' + r.x + ' ساعات بأجر مرة ونص (قاعدة من عندنا ‡).' : 'لأ، يبقى مفيش أجر إضافي.'}` },
      { en: '<b>Third: output.</b> ' + (k < 2 ? 'A few printed lines on a cheque. Then <b>repeat</b> for the next employee.' : 'The last cheque. The payroll is <b>completed</b>.'), ar: 'تالت خطوة: <b>إخراج</b>. ' + (k < 2 ? 'كام سطر على الشيك، وبعدها <b>نكرر</b> للموظف اللي بعده.' : 'ده آخر شيك، وكشف المرتبات <b>خلص</b>.') }]; });
    const [i, ctl] = useSteps(9, 3800), k = Math.floor(i / 3), s = i % 3, e = E[k], r = pay(e);
    return html`<figure className="fig"><div className="fig-stage"><div className="env9-w" dir="ltr">
      <div className="env9-emp">${E.map((_, j) => html`<span key=${j} className=${on(j === k)}>${j < k || (j === k && s === 2) ? '✓ ' : ''}Employee ${j + 1}</span>`)}</div>
      <div className=${'env9-card' + on(s === 0)}><b className="env9-t">1. Input</b><div className="env9-in"><span>Wage rate</span><b>${e[0]}</b><span>Hours worked</span><b>${e[1]}</b><span>Tax rate</span><b>${e[2]}%</b><span>Unemployment insurance</span><b>${OUR.ins}</b><span>Pension deduction</span><b>${OUR.pen}</b></div></div>
      <div className=${'env9-card' + on(s === 1)} style=${{ minHeight: '66px' }}><b className="env9-t">2. Operations</b>${s >= 1 ? html`<span>${e[0]} × ${r.h}${r.x ? ` + ${e[0]} × ${OUR.extra} × ${r.x}` : ''} = ${r.gross}<br/>${r.gross} − ${r.t} − ${OUR.ins} − ${OUR.pen} = <b style=${{ display: 'inline' }}>${r.net}</b></span>` : '...'}</div>
      <div className=${'env9-card' + on(s === 2)} style=${{ minHeight: '46px' }}><b className="env9-t">3. Output: the cheque</b>${s === 2 ? html`<span>Pay employee ${k + 1}: <b style=${{ display: 'inline' }}>${r.net} pounds</b></span>` : '...'}</div></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'en-u4-program-first': First, 'en-u4-speed': Speed, 'en-u4-five-points': Five, 'en-u4-payroll': Payroll, 'en-u4-false-word': FalseWord, 'en-u4-word-forms': Forms });
})();

/* ── part L10 ── */
/* ── part L10 ── */
// English visuals, Lecture 10 (glossary and translation): where the finals' words came from, the flash drill (pick or type, both directions, asked words first),
// words built from parts, close words, and sums read aloud. Every word is read from the lecture's own tables at run time, so a correction there shows here too.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar } = window.FIGKIT;
  const CSS = `
.env10-w{ max-width:460px; margin:0 auto; color:var(--ink); font-size:.88rem; line-height:1.35; }
.env10-w p{ margin:0; }
.env10-ar{ direction:rtl; unicode-bidi:isolate; font-family:"IBM Plex Sans Arabic", var(--body); }
.env10-seg{ display:grid; grid-template-columns:1fr 1fr; gap:6px; margin-bottom:7px; }
.env10-seg button, .env10-sel{ font:700 .82rem/1.2 var(--body); min-height:36px; padding:5px 6px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; min-width:0; }
.env10-sel{ width:100%; margin-bottom:7px; }
.env10-seg button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.env10-card{ border:2px solid var(--fig-k); border-radius:12px; background:var(--paper); text-align:center; padding:9px 8px; min-height:62px; display:grid; align-content:center; justify-items:center; gap:3px; }
.env10-card b{ font-size:1.18rem; line-height:1.3; }
.env10-card small{ color:var(--graphite); font-size:.76rem; }
.env10-opts{ display:grid; grid-template-columns:1fr 1fr; gap:6px; margin-top:7px; }
.env10-opts button{ font:600 .88rem/1.3 var(--body); min-height:44px; padding:5px 6px; border-radius:9px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; min-width:0; overflow-wrap:anywhere; }
.env10-opts button.env10-ok, .env10-fb.env10-ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 15%, var(--paper)); }
.env10-opts button.env10-no, .env10-fb.env10-no{ border-color:var(--warn); background:color-mix(in srgb, var(--warn) 15%, var(--paper)); }
.env10-type{ display:grid; grid-template-columns:1fr auto; gap:6px; margin-top:7px; }
.env10-type input{ font:600 1rem/1.2 var(--body); min-height:42px; min-width:0; padding:4px 10px; border-radius:9px; border:1.5px solid var(--graphite); background:var(--paper); color:var(--ink); }
.env10-fb{ border:1.5px solid var(--line); border-radius:9px; background:var(--paper); padding:6px 9px; margin-top:7px !important; min-height:32px; }
.env10-row{ display:flex; gap:7px; align-items:center; margin-top:7px; } .env10-row span{ flex:1; font-weight:700; }
.env10-pg{ display:grid; grid-template-columns:repeat(5, minmax(0,1fr)); gap:6px; }
.env10-pg > div{ border:1.5px solid var(--line); border-radius:9px; background:var(--paper); text-align:center; padding:5px 2px; }
.env10-pg > div.env10-on{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 20%, var(--paper)); }
.env10-pg b{ display:block; font-size:1.15rem; line-height:1.2; } .env10-pg small{ font-size:.74rem; color:var(--graphite); }
.env10-chips{ display:flex; flex-wrap:wrap; gap:5px; margin-top:9px; justify-content:center; }
.env10-chips span{ border:1.5px solid var(--fig-k); border-radius:99px; background:var(--paper); padding:3px 9px; font-weight:600; font-size:.8rem; }
.env10-tabs{ display:grid; grid-template-columns:repeat(4, minmax(0,1fr)); gap:5px; margin-bottom:9px; }
.env10-tabs button{ font:700 .8rem/1.15 var(--body); min-height:36px; padding:4px 1px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; min-width:0; }
.env10-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.env10-parts{ display:flex; justify-content:center; align-items:stretch; gap:5px; margin:4px 0 9px; flex-wrap:wrap; }
.env10-parts > div{ border:2px solid var(--fig-k); border-radius:9px; background:var(--paper); padding:5px 9px; text-align:center; }
.env10-parts > div.env10-end{ background:color-mix(in srgb, var(--fig-k) 20%, var(--paper)); }
.env10-parts b{ display:block; font-size:1.1rem; } .env10-parts small{ font-size:.77rem; }
.env10-duo{ display:grid; grid-template-columns:1fr 1fr; gap:7px; }
.env10-duo > button{ font:inherit; color:var(--ink); border:1.5px solid var(--line); border-radius:10px; background:var(--paper); padding:9px 6px; min-height:58px; cursor:pointer; min-width:0; text-align:center; }
.env10-duo > button b{ display:block; font-size:1rem; line-height:1.25; }
.env10-duo > button.env10-ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 15%, var(--paper)); } .env10-duo > button.env10-no{ border-color:var(--warn); background:color-mix(in srgb, var(--warn) 15%, var(--paper)); }
.env10-num{ display:grid; grid-template-columns:auto 1fr auto; gap:7px; align-items:center; margin-bottom:7px; }
.env10-num button{ font:800 1.1rem/1 var(--body); width:42px; height:38px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; } .env10-num button:disabled{ opacity:.4; }
.env10-num span{ text-align:center; font-weight:700; }
.env10-say{ border:1.5px solid var(--line); border-radius:10px; background:var(--paper); padding:8px 10px; text-align:center; margin-top:7px !important; font-size:1rem; font-weight:600; }
.env10-say b{ color:var(--fig-k); }
`;
  if (!document.getElementById('env10-css')) { const s = document.createElement('style'); s.id = 'env10-css'; s.textContent = CSS; document.head.appendChild(s); }

  /* ── the glossary, read from the lecture's tables ── */
  const strip = s => String(s).replace(/<[^>]+>/g, '');
  // what is shown: without the correction mark and the remark about what the book printed
  const show = s => strip(s).replace(/\s*\((?:الكتاب|book):.*$/, '').replace(/\s*‡/g, '').replace(/\s+/g, ' ').trim();
  const nEn = s => s.toLowerCase().replace(/[^a-z\s]/g, ' ').replace(/\s+/g, ' ').trim().replace(/^(to|the|an?) /, '');
  const nAr = s => s.replace(/[\u064b-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/ء/g, '').replace(/[^\u0621-\u064a\s]/g, ' ').replace(/\s+/g, ' ').trim().split(' ').map(w => w.length > 3 ? w.replace(/^ال/, '') : w).join(' ');
  // rows whose cell shortens a phrase ("قاعدة (ج) قواعد البيانات"): the whole forms
  const FULL = { 'Database': ['قاعدة البيانات', 'قواعد البيانات'], 'Operating system': ['نظام التشغيل', 'أنظمة التشغيل'], 'Website': ['موقع إنترنت', 'مواقع الإنترنت', 'موقع'], 'Search engine': ['محرك البحث', 'محركات البحث'], 'Password': ['كلمة السر', 'كلمة المرور'], 'Frequently asked questions': ['أسئلة شائعة', 'أسئلة متكررة'], 'Cell phone': ['هاتف محمول', 'هاتف خلوي'], 'to search': ['بحث', 'يبحث', 'بحث عن', 'يبحث عن'] };
  const MORE = { 'to subtract (a number) from (another)': ['to subtract'], 'to multiply (a number) by (another)': ['to multiply'], 'to divide (a number) by (another)': ['to divide'], 'to make s.t. up (ex. missed homework)': ['to make up', 'to make something up'], 'to graduate from': ['to graduate'], 'to attend, be present': ['to be present'], 'to specialize or major in (a field of study)': ['to specialize', 'to major', 'to specialize in', 'to major in'], 'BA (bachelor of arts)': ['bachelor of arts'], 'BS (bachelor of science)': ['bachelor of science'], 'CPU': ['central processing unit'], 'RAM': ['random access memory'], 'diploma, degree (or certificate)': ['certificate'], 'homework (or duty)': ['duty'], 'to deduce (an inference)': ['inference'], 'e-mail': ['email'], "Master's": ['masters', 'master'], 'CD': ['compact disc'], 'to post (a new topic)': ['to post a new topic'], 'to get a good grade on an exam': ['to pass', 'to pass an exam'], 'SMS/text message': ['text message', 'sms'] };
  const wordsEn = e => { const out = [e], base = e.replace(/\([^)]*\)/g, ' '); out.push(base, ...base.split(/,|\/| or /)); return [...new Set(out.concat(MORE[e] || []).map(nEn).filter(x => x.length > 1))]; };
  const wordsAr = (e, a) => { if (FULL[e]) return FULL[e].map(nAr); const out = [a, a.replace(/\([^)]*\)/g, ' ')]; a.split('|').forEach(p => p.split('(ج)').forEach(q => q.split(/ [-–] /).forEach(r => { const m = /\(([^)]*)\)/.exec(r); if (m) out.push(m[1]); out.push(r.replace(/\([^)]*\)/g, ' ')); }))); return [...new Set(out.map(nAr).filter(x => x.length > 1))]; };
  // the first form, for the question side
  const headAr = (e, a) => FULL[e] ? FULL[e][0] : a.split('|')[0].split('(ج)')[0].trim();
  let CACHE = null;
  function gloss() {
    if (CACHE) return CACHE;
    const L = window.COURSES && window.COURSES.eng && window.COURSES.eng.lectures.find(l => l.n === 10); if (!L) return { rows: [], groups: [] };
    const asked = {}; // normal form -> finals
    L.notes[1].table.slice(1).forEach(r => { asked[nEn(show(r[0]))] = [].concat(asked[nEn(show(r[0]))] || [], show(r[2]).split(', ')); });
    L.notes[2].table.slice(1).forEach(r => { const w = nEn(show(r[1]).split(/,|\(/)[0]); asked[w] = [].concat(asked[w] || [], show(r[2]).split(', ')); });
    const rows = [], groups = [];
    L.notes.forEach((s, i) => { if (i < 3 || i > 19) return; groups.push({ i, h: strip(s.h) });
      s.table.slice(1).forEach(r => { const en = show(r[0]), ar = show(r[1]), we = wordsEn(en), b = /<b>/.test(r[0]);
        rows.push({ g: i, en, ar, we, wa: wordsAr(en, ar), q: headAr(en, ar), fin: b ? [...new Set([].concat(...we.map(w => asked[w] || [])))].sort().reverse() : null }); }); });
    return CACHE = { rows, groups };
  }
  const mix = (list, seed) => { const a = list.slice(); let x = seed * 7919 + 17; for (let i = a.length - 1; i > 0; i--) { x = (x * 1103515245 + 12345) % 2147483648; const j = x % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const dist = (a, b) => { const d = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { let p = d[0]; d[0] = i; for (let j = 1; j <= b.length; j++) { const t = d[j]; d[j] = Math.min(d[j] + 1, d[j - 1] + 1, p + (a[i - 1] === b[j - 1] ? 0 : 1)); p = t; } } return d[b.length]; };
  const Arab = ({ children }) => html`<span className="env10-ar" lang="ar">${children}</span>`;
  const near = (r, all) => mix(all.filter(x => !/__/.test(x.en) && x.g === r.g && x !== r && !x.wa.some(w => r.wa.includes(w)) && !x.we.some(w => r.we.includes(w))), r.en.length + r.g).slice(0, 3);

  /* ── section 0: the pages of the book, and the words each final took from them ── */
  const PAGE = { 124: ['Database', 'Memory card', 'Programming language', 'Processor', 'CPU', 'RAM', 'Operating system'], 125: ['Internet Service Provider', 'Artificial intelligence', 'Link', 'Privacy policy', 'Network', 'Code', 'File', 'Username', 'Forum', 'Design', 'Account', 'Browser'], 126: ['Register'], 127: ['Curriculum'], 128: ['Inference', 'Discussion', 'Specialization'], 129: ['Scholarship', 'Tuition', 'Funding'], 130: [], 131: [], 132: [], 133: [] };
  function ExamMap({ ar }) {
    const { rows } = gloss(), fin = w => { const r = rows.find(x => x.fin && x.we.includes(nEn(w))); return r ? r.fin : []; };
    const F = [null, '2024/25', '2023/24', '2022/23'], [i, ctl] = useSteps(4, 3600);
    const on = w => !F[i] || fin(w).includes(F[i]), all = Object.values(PAGE).flat(), sel = all.filter(on), tech = PAGE[124].concat(PAGE[125]).filter(on).length;
    const steps = [
      { en: `<b>All three finals:</b> ${sel.length} different words, and ${tech} of them are on pages 124 and 125. Pages 130 to 133: not asked yet.`, ar: `التلات امتحانات مع بعض: <b>${sel.length} كلمة مختلفة</b>، منهم ${tech} من صفحتين 124 و125. ومن 130 لـ 133 لسه مفيش.` },
      ...['5 + 5 words, 10 marks', '5 + 5 words, 10 marks', '10 + 5 words, 15 marks'].map((m, j) => ({ en: `<b>Final ${F[j + 1]}:</b> ${m}. ${tech} of its words are from the two technology pages.`, ar: `فاينال <bdi dir="ltr">${F[j + 1]}</bdi>: عليه <b>${j === 2 ? 15 : 10} درجة</b>، و${tech} من كلماته من صفحتين التكنولوجيا.` }))];
    return html`<figure className="fig"><div className="fig-stage"><div className="env10-w" dir="ltr">
      <div className="env10-pg">${Object.keys(PAGE).map(p => { const n = PAGE[p].filter(on).length; return html`<div key=${p} className=${n ? 'env10-on' : ''}><small>p. ${p}</small><b>${n}</b></div>`; })}</div>
      <div className="env10-chips">${(F[i] ? sel : all.filter(w => fin(w).length > 1)).map(w => html`<span key=${w}>${w}${F[i] ? '' : ' ×' + fin(w).length}</span>`)}</div></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 2: the flash drill ── */
  function Drill({ ar }) {
    const { rows, groups } = gloss();
    const [set, setSet] = useState('asked'), [toAr, setToAr] = useState(true), [typing, setTyping] = useState(false), [seed, setSeed] = useState(1);
    const deck = (s, sd) => { const ok = rows.filter(r => !/__/.test(r.en)), a = mix(ok.filter(r => r.fin), sd), b = mix(ok.filter(r => !r.fin), sd); const all = a.concat(b); return s === 'asked' ? a : s === 'all' ? all : all.filter(r => r.g === +s); };
    const [q, setQ] = useState(() => deck('asked', 1)), [k, setK] = useState(0), [ans, setAns] = useState(null), [txt, setTxt] = useState(''), [score, setScore] = useState([0, 0]);
    const start = (s, sd) => { setQ(deck(s, sd)); setK(0); setAns(null); setTxt(''); setScore([0, 0]); };
    const r = q[k]; if (!rows.length) return null;
    const done = !r, opts = r ? mix([r, ...near(r, rows)], k + r.en.length) : [];
    const mark = (ok, v) => { setAns({ ok, v }); setScore([score[0] + (ok ? 1 : 0), score[1] + 1]); if (!ok) setQ(q.concat(r)); }; // a missed word comes back at the end
    const check = () => { if (ans || !txt.trim()) return; const v = toAr ? nAr(txt) : nEn(txt), list = toAr ? r.wa : r.we, ok = list.includes(v); mark(ok, ok ? 0 : Math.min(...list.map(w => dist(v, w)))); };
    const next = () => { setK(k + 1); setAns(null); setTxt(''); };
    const flip = (a, t) => { setToAr(a); setTyping(t); setAns(null); setTxt(''); };
    const L = (e, a) => ar ? html`<span className="env10-ar">${a}</span>` : e;
    const full = r && html`<b>${r.en}</b> = <${Arab}>${r.ar}</${Arab}>`;
    return html`<figure className="fig"><div className="fig-stage"><div className="env10-w" dir="ltr">
      <select className="env10-sel" aria-label="Which words" value=${set} onChange=${e => { setSet(e.target.value); start(e.target.value, seed); }}>
        <option value="asked">Asked in the finals (${rows.filter(x => x.fin).length} words)</option><option value="all">All the words, asked ones first</option>${groups.map(g => html`<option key=${g.i} value=${g.i}>${g.h}</option>`)}</select>
      <div className="env10-seg"><button aria-pressed=${String(toAr)} onClick=${() => flip(true, typing)}>English → <${Arab}>عربي</${Arab}></button><button aria-pressed=${String(!toAr)} onClick=${() => flip(false, typing)}><${Arab}>عربي</${Arab}> → English</button>
        <button aria-pressed=${String(!typing)} onClick=${() => flip(toAr, false)}>${L('Pick it', 'اختار')}</button><button aria-pressed=${String(typing)} onClick=${() => flip(toAr, true)}>${L('Type it', 'اكتب')}</button></div>
      ${done ? html`<div className="env10-card"><b>${score[0]} / ${score[1]}</b><small>${L('This pile is finished.', 'الكومة دي خلصت.')}</small></div>
        <div className="env10-row"><span></span><button className="fig-btn solid" onClick=${() => { setSeed(seed + 1); start(set, seed + 1); }}>${L('Shuffle and repeat', 'لخبطهم وعيد')}</button></div>`
      : html`<div className="env10-card"><b>${toAr ? r.en : html`<${Arab}>${r.q}</${Arab}>`}</b><small>${r.fin ? 'Final ' + r.fin.join(', ') : (groups.find(g => g.i === r.g) || {}).h}</small></div>
        ${typing ? html`<div className="env10-type"><input value=${txt} dir=${toAr ? 'rtl' : 'ltr'} aria-label="Your translation" autoComplete="off" autoCorrect="off" autoCapitalize="off" spellCheck=${false} placeholder=${toAr ? 'اكتب بالعربي' : 'Type in English'} onChange=${e => !ans && setTxt(e.target.value)} onKeyDown=${e => { if (e.key === 'Enter') { ans ? next() : check(); } }} /><button className="fig-btn solid" onClick=${check} disabled=${!!ans}>${L('Check', 'صحّح')}</button></div>`
        : html`<div className="env10-opts">${opts.map((o, j) => html`<button key=${j} className=${!ans ? '' : o === r ? 'env10-ok' : ans.v === o ? 'env10-no' : ''} onClick=${() => !ans && mark(o === r, o)}>${toAr ? html`<${Arab}>${o.ar}</${Arab}>` : o.en}</button>`)}</div>`}
        ${ans && html`<p className=${'env10-fb ' + (ans.ok ? 'env10-ok' : 'env10-no')} aria-live="polite">${!ans.ok && typing && ans.v <= 2 ? L('Almost, check the letters: ', 'قرّبت، راجع الحروف: ') : ''}${full}</p>`}
        <div className="env10-row"><span>${score[0]} / ${score[1]}</span><small>${k + 1} / ${q.length}</small><button className="fig-btn" onClick=${next}>${ans ? L('Next word', 'اللي بعدها') : L('Skip', 'عدّيها')}</button></div>`}</div></div>
      <${Cap} en="A word you miss comes back at the end of the pile." ar="الكلمة اللي تغلط فيها بترجع لك في آخر الكومة." showAr=${ar} /></figure>`;
  }

  /* ── section 17: long words cut into parts (the meanings of the parts are ours, marked ‡) ── */
  const PT = { micro: ['very small', 'دقيق'], bio: ['life', 'حياة'], logy: ['study of', 'علم'], chemistry: ['chemistry', 'كيمياء'], geo: ['earth', 'أرض'], graphy: ['describing', 'وصف'], anthropo: ['human being', 'إنسان'], archaeo: ['very old', 'قديم'], psycho: ['mind', 'نفس'], socio: ['society', 'مجتمع'] };
  const FAM = [['Biology', 'bio', 'logy'], ['Microbiology', 'micro', 'bio', 'logy'], ['Biochemistry', 'bio', 'chemistry'], ['Geology', 'geo', 'logy'], ['Geography', 'geo', 'graphy'], ['Psychology', 'psycho', 'logy'], ['Sociology', 'socio', 'logy'], ['Anthropology', 'anthropo', 'logy'], ['Archaeology', 'archaeo', 'logy']];
  function Parts({ ar }) {
    const { rows } = gloss(), steps = FAM.map(([w, ...p]) => { const r = rows.find(x => x.en === w) || { ar: '' };
      return { en: `<b>${w}</b> = ${p.map(x => x + ' (' + PT[x][0] + ')').join(' + ')} ‡`, ar: `الكلمة دي في الكتاب ترجمتها <b>${r.ar}</b>.`, r, p }; });
    const [i, ctl] = useSteps(steps.length, 3000), s = steps[i];
    return html`<figure className="fig"><div className="fig-stage"><div className="env10-w" dir="ltr">
      <div className="env10-parts">${s.p.map((x, j) => html`<div key=${j} className=${j === s.p.length - 1 ? 'env10-end' : ''}><b>${x}</b><small>${PT[x][0]}</small><br/><small><${Arab}>${PT[x][1]}</${Arab}></small></div>`)}</div>
      <div className="env10-card"><b>${FAM[i][0]}</b><b><${Arab}>${s.r.ar}</${Arab}></b></div></div></div>
      <${Cap} en=${s.en} ar=${s.ar} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 20: two close words, one Arabic word ── */
  const TW = [
    ['CPU', 'Processor', 0, 'CPU is the full name, three words. Processor is one word.', 'الـ CPU هي الاسم الكامل. أما processor فكلمة واحدة: معالج.'],
    ['Hard disk', 'Hard drive', 1, 'Disk is قرص, drive is محرك.', 'كلمة disk قرص، وكلمة drive محرك.'],
    ['Browser', 'Search engine', 0, 'The browser opens pages. The search engine finds them ‡.', 'المتصفح بيفتح الصفحات، ومحرك البحث بيدوّر عليها ‡.'],
    ['Host', 'Server', 1, 'Host is مضيف. Add خدمة الإنترنت after مزود and it is the provider.', 'كلمة host مضيف. ولو زوّدت خدمة الإنترنت بعد مزود تبقى الشركة.'],
    ['File', 'Folder', 1, 'The folder holds the files.', 'المجلد هو اللي جواه الملفات.'],
    ['to download', 'to upload', 1, 'Download: to your device. Upload: from your device.', 'التحميل لجهازك، والرفع من جهازك.'],
    ['exam', 'test', 1, 'Two rows in the book: do not swap them.', 'سطرين مختلفين في الكتاب، ماتبدّلهمش.'],
    ['class', 'class period', 1, 'Class is فصل. The period is the time of one lesson.', 'كلمة class فصل، والـ period هي وقت الدرس الواحد.'],
    ['tuition', 'cost, fee', 0, 'Tuition was asked in two finals.', 'كلمة tuition جت في امتحانين.'],
    ['BA (bachelor of arts)', 'BS (bachelor of science)', 0, 'A for arts, S for science.', 'حرف A للآداب، وحرف S للعلوم.'],
    ['Account', 'Accounting', 1, 'Accounting is the subject.', 'كلمة accounting هي المادة نفسها.'],
    ['Psychology', 'psychiatry', 1, 'Psychiatry is a branch of medicine.', 'كلمة psychiatry فرع من الطب.'],
    ['spelling', 'pronunciation', 0, 'Spelling is how you write the letters. Pronunciation is how you say the word.', 'الـ spelling كتابة الحروف، والـ pronunciation نطق الكلمة.']];
  function Twins({ ar }) {
    const { rows } = gloss(), [k, setK] = useState(0), [p, setP] = useState({}), t = TW[k], R = [0, 1].map(j => rows.find(x => x.en === t[j]) || { en: t[j], ar: '', q: '' }), v = p[k];
    const good = TW.filter((x, j) => p[j] === x[2]).length;
    return html`<figure className="fig"><div className="fig-stage"><div className="env10-w" dir="ltr">
      <div className="env10-card"><small>${k + 1} / ${TW.length}</small><b><${Arab}>${R[t[2]].q}</${Arab}></b></div>
      <div className="env10-duo" style=${{ marginTop: '8px' }}>${R.map((r, j) => html`<button key=${j} className=${v == null ? '' : j === t[2] ? 'env10-ok' : v === j ? 'env10-no' : ''} onClick=${() => v == null && setP(Object.assign({}, p, { [k]: j }))}><b>${r.en}</b>${v != null && html`<${Arab}>${r.ar}</${Arab}>`}</button>`)}</div>
      <div className="env10-row"><span>${good} / ${TW.length}</span><button className="fig-btn" disabled=${!k} onClick=${() => setK(k - 1)} aria-label="Previous step">‹ Back</button><button className="fig-btn" disabled=${k === TW.length - 1} onClick=${() => setK(k + 1)} aria-label="Next step">Next ›</button></div></div></div>
      <${Cap} en=${v == null ? 'Which English word is it?' : t[3]} ar=${v == null ? 'أنهي كلمة إنجليزي هي الصح؟' : t[4]} showAr=${ar} /></figure>`;
  }

  /* ── section 14: a sum read aloud, in both languages, from the table's own patterns ── */
  const ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'], TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  const say = n => n < 20 ? ONES[n] : n < 100 ? TENS[Math.floor(n / 10)] + (n % 10 ? '-' + ONES[n % 10] : '') : 'one hundred' + (n % 100 ? ' and ' + say(n % 100) : '');
  function Sums({ ar }) {
    const { rows } = gloss(), [op, setOp] = useState(3), [x, setX] = useState(4), [y, setY] = useState(2);
    const O = [['+', 'plus', x, x + y], ['-', 'minus', x + y, x], ['×', 'times', x, x * y], ['÷', 'by', x * y, x]], [sg, w, a, res] = O[op];
    const row = rows.find(r => /^__/.test(r.en) && new RegExp('\\b' + w + '\\b').test(r.en)) || { en: '', ar: '' };
    const fill = (s, f) => { const v = [a, y, res]; let j = 0; return s.split('__').map((t, i, all) => html`<${React.Fragment} key=${i}>${t}${i < all.length - 1 ? html`<b>${f(v[j++])}</b>` : ''}</${React.Fragment}>`); };
    const Num = ({ v, set, label, shown }) => html`<div className="env10-num"><button disabled=${v <= 1} onClick=${() => set(v - 1)} aria-label=${label + ' smaller'}>-</button><span>${label}: ${shown}</span><button disabled=${v >= 12} onClick=${() => set(v + 1)} aria-label=${label + ' bigger'}>+</button></div>`;
    return html`<figure className="fig"><div className="fig-stage"><div className="env10-w" dir="ltr">
      <div className="env10-tabs">${O.map((o, j) => html`<button key=${j} aria-pressed=${String(op === j)} onClick=${() => setOp(j)}>${o[0]} ${j === 3 ? 'divided by' : o[1]}</button>`)}</div>
      ${Num({ v: x, set: setX, label: 'First number', shown: a })}${Num({ v: y, set: setY, label: 'Second number', shown: y })}
      <div className="env10-card"><b>${a} ${sg} ${y} = ${res}</b></div>
      <p className="env10-say">${fill(row.en, say)}</p><p className="env10-say"><${Arab}>${fill(row.ar, String)}</${Arab}></p></div></div>
      <${Cap} en="The word <b>is</b> does the job of the equals sign." ar="كلمة <b>is</b> هنا معناها يساوي." showAr=${ar} /></figure>`;
  }

  window.FIGS = window.FIGS || {};
  Object.assign(window.FIGS, { 'en-gl-map': ExamMap, 'en-gl-drill': Drill, 'en-gl-parts': Parts, 'en-gl-twins': Twins, 'en-gl-sums': Sums });
})();

/* ── part L11 ── */
/* ── part L11 ── */
// English visuals, Lecture 11 (punctuation and writing a paragraph): the text without marks repaired mark by mark, comma placing, one comma that changes the meaning,
// the worked paragraph built piece by piece with its word count, and the linking word that fits. Sentences are the book's or the notes' own.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar } = window.FIGKIT;
  const CSS = `
.env11-w{ max-width:460px; margin:0 auto; color:var(--ink); font-size:.92rem; line-height:1.5; }
.env11-w p{ margin:0; }
.env11-ar{ direction:rtl; unicode-bidi:isolate; font-family:"IBM Plex Sans Arabic", var(--body); }
.env11-paper{ border:1.5px solid var(--line); border-radius:10px; background:var(--paper); padding:9px 11px; min-height:60px; }
.env11-mk{ font-weight:800; color:var(--fig-k); }
.env11-mk.env11-now{ background:var(--fig-s); color:#fff; border-radius:4px; padding:0 3px; }
.env11-words{ display:flex; flex-wrap:wrap; gap:5px 3px; border:1.5px solid var(--line); border-radius:10px; background:var(--paper); padding:9px 8px; }
.env11-words button{ position:relative; font:600 1rem/1.2 var(--body); min-height:32px; padding:3px 4px; border:0; border-bottom:2px dotted var(--graphite); background:none; color:var(--ink); cursor:pointer; }
.env11-words button i{ font-style:normal; font-weight:900; font-size:1.3rem; line-height:0; color:var(--fig-k); }
.env11-words button.env11-ok i{ color:var(--ok); } .env11-words button.env11-no{ border-bottom:3px solid var(--warn); } .env11-words button.env11-no i{ color:var(--warn); }
.env11-row{ display:flex; gap:7px; align-items:center; margin-top:8px; flex-wrap:wrap; } .env11-row > span{ flex:1; font-weight:700; }
.env11-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-top:9px; }
.env11-two > div{ border:1.5px solid var(--line); border-radius:10px; background:var(--paper); padding:7px 6px; text-align:center; }
.env11-two small{ display:block; font-size:.78rem; color:var(--graphite); font-weight:700; margin-bottom:4px; }
.env11-who{ display:inline-block; border:1.5px solid var(--graphite); border-radius:99px; padding:4px 12px; margin:2px; font-weight:700; background:var(--paper); }
.env11-who.env11-on{ border-color:transparent; background:var(--fig-s); color:#fff; }
.env11-bars{ display:grid; gap:4px; grid-auto-flow:column; grid-auto-columns:minmax(0,1fr); margin-bottom:9px; }
.env11-bars i{ height:13px; border-radius:4px; border:1.5px dashed var(--line); } .env11-bars i.env11-on{ border:0; background:color-mix(in srgb, var(--fig-k) 45%, var(--paper)); } .env11-bars i.env11-now{ border:0; background:var(--fig-s); }
.env11-tag{ font-weight:800; color:var(--fig-k); font-size:.86rem; }
.env11-cnt{ display:flex; justify-content:space-between; gap:8px; font-weight:700; margin-top:8px; font-size:.85rem; }
.env11-opts{ display:grid; grid-template-columns:1fr 1fr; gap:6px; margin-top:8px; }
.env11-opts button{ font:700 .9rem/1.2 var(--body); min-height:38px; border-radius:9px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; padding:4px; }
.env11-opts button.env11-ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 15%, var(--paper)); } .env11-opts button.env11-no{ border-color:var(--warn); background:color-mix(in srgb, var(--warn) 15%, var(--paper)); }
.env11-gap{ display:inline-block; min-width:88px; border-bottom:2px solid var(--fig-k); text-align:center; font-weight:800; color:var(--fig-k); }
`;
  if (!document.getElementById('env11-css')) { const s = document.createElement('style'); s.id = 'env11-css'; s.textContent = CSS; document.head.appendChild(s); }

  /* ── section 0: part of the book's text, one kind of mark at a time ── */
  const TEXT = 'When I am in a hurry, tired, cold, lazy, or angry I sometimes leave out punctuation marks. "Grammar is stupid! I can write without it and don\'t need it," my uncle Harry once said. He was not very clever, and I never understood a word he wrote to me.';
  const KIND = { '.': 1, ',': 2, '"': 3, '!': 4, "'": 5 };
  function Rescue({ ar }) {
    const steps = [
      { en: 'Part of the book\'s text with <b>no marks</b>. Where does a sentence end? Who is speaking?', ar: 'جزء من نص الكتاب <b>من غير علامات</b>. الجملة بتخلص فين؟ ومين اللي بيتكلم؟' },
      { en: '<b>Periods</b> end the statements. Each sentence and the word "I" take a <b>capital letter</b> ‡.', ar: '<b>النقط</b> بتقفل الجمل الخبرية، وأول الجملة وكلمة I <b>حرف كبير</b> ‡.' },
      { en: '<b>Commas</b> separate the list, and stand before "and I never understood".', ar: '<b>الفواصل</b> بتفصل القايمة، وواحدة قبل الجملة التانية اللي بعد and.' },
      { en: '<b>Quotation marks</b> show the words of Uncle Harry.', ar: '<b>علامات التنصيص</b> حوالين كلام العم Harry.' },
      { en: 'An <b>exclamation point</b> shows strong feeling. It replaces the period.', ar: '<b>علامة التعجب</b> للإحساس القوي، وبتيجي مكان النقطة.' },
      { en: 'An <b>apostrophe</b> marks the missing letter: do not, don\'t.', ar: 'الـ <b>apostrophe</b> مكان الحرف الناقص في كلمة <bdi dir="ltr">don\'t</bdi>.' }];
    const [i, ctl] = useSteps(6, 3800), out = [];
    [...TEXT].forEach((c, k) => { const w = KIND[c];
      if (w) { if (i >= w) out.push(html`<b key=${k} className=${'env11-mk' + (i === w ? ' env11-now' : '')}>${c}</b>`); }
      else if (/[A-Z]/.test(c) && TEXT.slice(k, k + 5) !== 'Harry') out.push(i >= 1 ? html`<b key=${k} className=${i === 1 ? 'env11-mk' : ''} style=${i === 1 ? null : { fontWeight: 'inherit' }}>${c}</b>` : c.toLowerCase());
      else out.push(c); });
    return html`<figure className="fig"><div className="fig-stage"><div className="env11-w" dir="ltr"><p className="env11-paper">${out}</p></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 3: put the commas in ── */
  const SENT = [
    ['My estate goes to my husband, son, daughter-in-law, and nephew.', 'Rule 1: list items, and a comma before the last "and".', 'قاعدة 1: قايمة، وفاصلة قبل آخر and.'],
    ['He is a strong, healthy man.', 'Rule 2: "a strong and healthy man" makes sense, so add the comma.', 'قاعدة 2: ينفع نحط and بين الصفتين، يبقى فيه فاصلة.'],
    ['We stayed at an expensive summer resort.', 'Rule 2: "summer expensive resort" is impossible, so no comma.', 'قاعدة 2: مينفعش نبدّل الصفتين، يبقى مفيش فاصلة.'],
    ['He walked all the way home, and he shut the door.', 'Rule 3: two independent clauses. The comma ends the first one.', 'قاعدة 3: جملتين كاملتين، والفاصلة في آخر الأولى.'],
    ['He walked home and shut the door.', 'No second subject after "and", so no comma ‡.', 'مفيش فاعل جديد بعد and، يبقى مفيش فاصلة ‡.'],
    ['Cats, unlike dogs, do not respect their masters.', 'Rule 4: an extra detail takes a comma on either side.', 'قاعدة 4: التفصيلة الزيادة بين فاصلتين.'],
    ['China, one of the most powerful nations on Earth, has a huge population.', 'Rule 4: remove the detail and the sentence still stands.', 'قاعدة 4: لو شلت التفصيلة الجملة تفضل سليمة.'],
    ['I met Harry, we went for a swim together, and afterwards Harry went home.', 'Rule 1: here the list items are short sentences.', 'قاعدة 1: القايمة هنا جمل صغيرة.'],
    ['Computers made our life easier, faster, and safer.', 'Rule 1, in the exam statement: three items, two commas ‡.', 'قاعدة 1 في عبارة الامتحان: تلات عناصر، فاصلتين ‡.']];
  function Commas({ ar }) {
    const [k, setK] = useState(0), [all, setAll] = useState({}), [seen, setSeen] = useState({}), [s, en, a] = SENT[k];
    const words = s.split(' '), good = words.map((w, i) => /,$/.test(w) ? i : -1).filter(i => i >= 0), mine = all[k] || [], chk = seen[k];
    const hit = mine.length === good.length && good.every(i => mine.includes(i)), L = (e, x) => ar ? html`<span className="env11-ar">${x}</span>` : e;
    const go = j => setK(j);
    return html`<figure className="fig"><div className="fig-stage"><div className="env11-w" dir="ltr">
      <div className="env11-words" role="group" aria-label="Words: tap one to put a comma after it">${words.map((w, i) => { const on = mine.includes(i), g = good.includes(i);
        return html`<button key=${k + '-' + i} aria-pressed=${String(on)} className=${!chk ? '' : on === g ? (g ? 'env11-ok' : '') : 'env11-no'} onClick=${() => { if (i === words.length - 1) return; setAll(Object.assign({}, all, { [k]: on ? mine.filter(x => x !== i) : mine.concat(i) })); setSeen(Object.assign({}, seen, { [k]: false })); }}>${w.replace(/,$/, '')}${on ? html`<i>,</i>` : ''}</button>`; })}</div>
      <div className="env11-row"><button className="fig-btn solid" onClick=${() => setSeen(Object.assign({}, seen, { [k]: true }))}>${L('Check', 'صحّح')}</button><button className="fig-btn" onClick=${() => { setAll(Object.assign({}, all, { [k]: good })); setSeen(Object.assign({}, seen, { [k]: true })); }}>${L('Show me', 'ورّيني')}</button><span>${chk ? (hit ? L('Right!', 'صح!') : L('Not yet', 'لسه')) : ''}</span></div>
      <div className="env11-row"><span>${k + 1} / ${SENT.length}</span><button className="fig-btn" disabled=${!k} onClick=${() => go(k - 1)} aria-label="Previous step">‹ Back</button><button className="fig-btn" disabled=${k === SENT.length - 1} onClick=${() => go(k + 1)} aria-label="Next step">Next ›</button></div></div></div>
      <${Cap} en=${chk && hit ? en : 'Tap a word to put a comma after it. Some sentences need none.'} ar=${chk && hit ? a : 'دوس على كلمة عشان تحط فاصلة بعدها. فيه جمل مش محتاجة.'} showAr=${ar} /></figure>`;
  }

  /* ── section 4: the liars ── */
  function Liars({ ar }) {
    const steps = [
      { en: '<b>No comma.</b> "liars like you" is one piece: <b>you are a liar</b>.', ar: '<b>من غير فاصلة</b>: بكره الكدابين اللي زيك، يعني <b>إنت كداب</b>.' },
      { en: '<b>With a comma.</b> "like you" is an extra comment about me: <b>both of us</b> detest liars.', ar: '<b>بالفاصلة</b>: بكره الكدابين، زيك بالظبط، يعني <b>إحنا الاتنين</b> بنكرههم.' }];
    const [i, ctl] = useSteps(2, 4200), c = i === 1;
    const Who = ({ on, children }) => html`<span className=${'env11-who' + (on ? ' env11-on' : '')}>${children}</span>`;
    return html`<figure className="fig"><div className="fig-stage"><div className="env11-w" dir="ltr">
      <p className="env11-paper" style=${{ textAlign: 'center', fontWeight: 600, fontSize: '1.08rem' }}>I detest liars${c ? html`<b className="env11-mk env11-now">,</b>` : ''} like you; I believe that honesty is the best policy.</p>
      <div className="env11-two"><div><small>Detest liars</small><${Who}>I</${Who}>${c ? html`<${Who} on=${true}>you</${Who}>` : ''}</div><div><small>Liars</small>${c ? '' : html`<${Who} on=${true}>you</${Who}>`}<${Who}>other people</${Who}></div></div></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 9: the worked paragraph, piece by piece ── */
  const PIECE = [
    ['Topic sentence', 'الجملة الافتتاحية', 'Computers can do many dull, routine tasks for us, but they cannot create new ideas.', 'The statement in your own words.', 'العبارة نفسها بس بأسلوبك.'],
    ['First + point', 'أول نقطة', 'First, a computer can repeat the same operation thousands of times without becoming bored, tired, or careless.', 'Key word 1: routine tasks.', 'أول كلمة مهمة: الشغل الروتيني.'],
    ['Example', 'مثالها', 'For example, it can prepare the salaries of a big university every month.', 'Every point takes an example.', 'كل نقطة معاها مثال.'],
    ['Second + point', 'تاني نقطة', 'Second, it works very fast. It can solve some arithmetic problems millions of times faster than a skilled mathematician. This speed leaves people with more time for interesting, creative work.', 'Point, example, result.', 'نقطة، ومثال، ونتيجة.'],
    ['However + limit', 'العيب', 'However, a computer has no originality. It only follows the instructions that a person gives to it, and it cannot exercise any value judgments.', 'Key word 2: no originality.', 'تاني كلمة مهمة: مفيش ابتكار.'],
    ['Example', 'مثال العيب', 'For example, it can store ten thousand poems, but it does not know which poem is beautiful.', 'The limit takes an example too.', 'العيب كمان محتاج مثال.'],
    ['Moreover + limit', 'عيب كمان', 'Moreover, if the instructions are wrong, the results will be wrong too.', 'One more idea of the same kind.', 'فكرة زيادة من نفس النوع.'],
    ['Conclusion + opinion', 'الختام ورأيك', 'In conclusion, computers are excellent workers, but people are the thinkers. I believe that the best results come when both work together.', 'The idea again, then your opinion.', 'الفكرة تاني، وبعدها رأيك.']];
  const count = s => s.split(/\s+/).filter(Boolean).length;
  function Build({ ar }) {
    const [i, ctl] = useSteps(PIECE.length, 4200), p = PIECE[i], n = count(PIECE.slice(0, i + 1).map(x => x[2]).join(' '));
    const steps = PIECE.map(x => ({ en: `<b>${x[0]}.</b> ${x[3]}`, ar: `<b>${x[1]}:</b> ${x[4]}` }));
    return html`<figure className="fig"><div className="fig-stage"><div className="env11-w" dir="ltr">
      <div className="env11-bars" aria-hidden="true">${PIECE.map((x, j) => html`<i key=${j} className=${j === i ? 'env11-now' : j < i ? 'env11-on' : ''}></i>`)}</div>
      <div className="env11-paper"><p className="env11-tag">${p[0]}</p><p>${p[2]}</p></div>
      <p className="env11-cnt"><span>${n} words so far</span><span>about ${Math.round(n / 11)} ${n < 17 ? 'line' : 'lines'} ‡</span></p></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 7: which linking word fits ── */
  const LK = ['First', 'For example', 'Moreover', 'However', 'Therefore', 'In conclusion'];
  const LQ = [
    ['Computers can do many dull, routine tasks for us.', ' a computer has no originality.', 3, 'The second sentence is the <b>opposite</b> idea.', 'الجملة التانية <b>عكس</b> الأولى.'],
    ['A computer can repeat the same operation thousands of times.', ' it can prepare the salaries of a big university every month.', 1, 'The salaries are an <b>example</b> of the point.', 'المرتبات <b>مثال</b> على النقطة.'],
    ['A computer cannot exercise any value judgments.', ' if the instructions are wrong, the results will be wrong too.', 2, 'One more limit: the <b>same kind</b> of idea.', 'عيب كمان: فكرة <b>من نفس النوع</b>.'],
    ['Thieves steal passwords.', ' we should use strong passwords.', 4, 'The second sentence is the <b>result</b>.', 'الجملة التانية <b>نتيجة</b> للأولى.'],
    ['The Internet has changed our life.', ' it makes learning easier. Second, it helps people in their work.', 0, 'After it comes Second: this is the <b>order</b>.', 'بعدها Second، يبقى ده <b>ترتيب</b>.'],
    ['(The last lines of the paragraph.)', ' computers are excellent workers, but people are the thinkers.', 5, 'It <b>ends</b> the paragraph with the main idea.', 'بتقفل الفقرة <b>بالفكرة الأساسية</b>.']];
  function Link({ ar }) {
    const [k, setK] = useState(0), [p, setP] = useState({}), q = LQ[k], v = p[k], right = LQ.filter((x, j) => p[j] === x[2]).length;
    return html`<figure className="fig"><div className="fig-stage"><div className="env11-w" dir="ltr">
      <p className="env11-paper">${q[0]} <span className="env11-gap">${v == null ? '?' : LK[q[2]]}</span>,${q[1]}</p>
      <div className="env11-opts">${LK.map((w, j) => html`<button key=${j} className=${v == null ? '' : j === q[2] ? 'env11-ok' : j === v ? 'env11-no' : ''} onClick=${() => v == null && setP(Object.assign({}, p, { [k]: j }))}>${w}</button>`)}</div>
      <div className="env11-row"><span>${right} / ${LQ.length}</span><button className="fig-btn" disabled=${!k} onClick=${() => setK(k - 1)} aria-label="Previous step">‹ Back</button><button className="fig-btn" disabled=${k === LQ.length - 1} onClick=${() => setK(k + 1)} aria-label="Next step">Next ›</button></div></div></div>
      <${Cap} en=${v == null ? 'Which linking word opens the second sentence?' : q[3]} ar=${v == null ? 'أنهي كلمة ربط تنفع هنا؟' : q[4]} showAr=${ar} /></figure>`;
  }

  window.FIGS = window.FIGS || {};
  Object.assign(window.FIGS, { 'en-pu-rescue': Rescue, 'en-pu-commas': Commas, 'en-pu-liars': Liars, 'en-pu-build': Build, 'en-pu-link': Link });
})();
