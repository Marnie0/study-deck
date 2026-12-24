// Head First chapter for English Lecture 5 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Confusing words: the book's 20 groups, each with meaning, Arabic, a memory trick (ours) and practice; then American versus British English: history, the sound of r, spelling,
// vocabulary, grammar; and the three lists of the last slides (phone expressions, "form", "at").
// Every fact comes from the lecture's notes (‡ = not on the slides); tricks, scenes and practice sentences marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.eng = H.chapters.eng || {};
  const { html, T } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-eng5')) {
    const s = document.createElement('style'); s.id = 'hf-css-eng5';
    s.textContent = `
.hfb .hf-eng5-w{ border:1.6px solid var(--hf-line); border-radius:8px; padding:6px 9px 7px; background:var(--paper); direction:ltr; text-align:left; }
.hfb .hf-eng5-w.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 30%, transparent); }
.hfb .hf-eng5-hd{ display:flex; align-items:baseline; gap:7px; }
.hfb .hf-eng5-hd b{ font:800 18px/1.2 var(--body); color:var(--ink); } .hfb .hf-eng5-hd b i{ font-style:normal; color:var(--hf-k); text-decoration:underline; text-underline-offset:3px; }
.hfb .hf-eng5-hd small{ font:500 13px/1.2 var(--body); color:var(--graphite); }
.hfb .hf-eng5-hd span{ margin-left:auto; direction:rtl; text-align:right; font:600 14px/1.45 "IBM Plex Sans Arabic", var(--body); color:var(--hf-k); }
.hfb .hf-eng5-w p{ margin:1px 0 0; font-size:14px; line-height:1.32; color:var(--ink); font-family:"Newsreader", Georgia, serif; } .hfb .hf-eng5-w p.x{ font-style:italic; color:var(--graphite); }
.hfb .hf-eng5-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-eng5-tb > span{ padding:4px 7px; font-size:14px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; }
.hfb .hf-eng5-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-eng5-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hfb .hf-eng5-tb > span.a{ direction:rtl; text-align:right; font-family:"IBM Plex Sans Arabic", var(--body); }
.hfb .hf-eng5-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-eng5-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); }
.hfb .hf-eng5-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--hf-k); }
.hfb .hf-eng5-two p{ margin:0; font-size:14px; line-height:1.34; color:var(--ink); } .hf-ar .hf-eng5-two p{ font-size:13.5px; line-height:1.55; }
.hfb .hf-eng5-fl{ display:grid; gap:7px; }
.hfb .hf-eng5-fl .r{ border-bottom:1px dotted var(--faint); padding-bottom:6px; direction:ltr; text-align:left; }
.hfb .hf-eng5-fl .r p{ margin:0 0 4px; font:500 14px/1.32 var(--body); color:var(--ink); } .hfb .hf-eng5-fl .r p b{ font-weight:800; color:var(--hf-k); }
.hfb .hf-eng5-op{ display:flex; gap:5px; flex-wrap:wrap; direction:ltr; }
.hfb .hf-eng5-op button{ font:700 13.5px/1 var(--body); min-height:30px; padding:4px 11px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-eng5-op button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 14%, var(--paper)); } .hfb .hf-eng5-op button.no{ border-color:var(--hf-red); color:var(--hf-red); }
.hfb .hf-eng5-fb{ margin:0; font-size:14px; line-height:1.35; color:var(--ink); min-height:40px; padding-left:9px; border-left:3px solid var(--hf-k); }
.hf-ar .hf-eng5-fb{ font-family:"IBM Plex Sans Arabic", var(--body); font-size:13.5px; line-height:1.55; padding-left:0; border-left:0; padding-right:9px; border-right:3px solid var(--hf-k); }
.hfb .hf-eng5-game{ border:2px solid var(--hf-line); border-radius:8px; padding:9px; display:grid; gap:8px; background:var(--paper); }
.hfb .hf-eng5-tabs{ display:grid; grid-template-columns:repeat(10, 1fr); gap:3px; direction:ltr; }
.hfb .hf-eng5-tabs button{ font:700 13px/1 var(--body); min-width:0; padding:0; min-height:30px; border-radius:5px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-eng5-tabs button.ok{ border-color:var(--ok); color:var(--ok); } .hfb .hf-eng5-tabs button.no{ border-color:var(--hf-red); color:var(--hf-red); }
.hfb .hf-eng5-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-eng5-clue{ margin:0; min-height:62px; font:600 16px/1.4 var(--body); color:var(--ink); padding:9px 11px; background:var(--hf-grey); border-left:4px solid var(--hf-k); direction:ltr; text-align:left; box-sizing:border-box; }
.hfb .hf-eng5-ch{ display:flex; flex-wrap:wrap; gap:5px; direction:ltr; }
.hfb .hf-eng5-ch span{ font:600 13.5px/1.2 var(--body); border:1.5px solid var(--hf-line); border-radius:6px; padding:4px 7px; background:var(--paper); color:var(--ink); }
.hfb .hf-eng5-s{ direction:ltr; text-align:left; margin:0; padding:6px 10px; font:500 14.5px/1.4 var(--body); background:var(--hf-grey); border-left:3px solid var(--hf-k); color:var(--ink); }
`;
    document.head.appendChild(s);
  }

  // the words of the 20 groups: [with the tell-tale letters marked, kind, Arabic kind, meaning (the book's), Arabic, example]
  const W = {
    a: ['a', '', '', 'before the sound of a consonant', 'قبل صوت ساكن', 'a yearning, a hotel, a U-turn'],
    an: ['an', '', '', 'before the sound of a vowel', 'قبل صوت متحرك', 'an unfair charge, an honor, an HMO plan'],
    accept: ['<i>ac</i>cept', 'verb', 'فعل', 'to acknowledge; to agree to', 'يقبل، يوافق على', 'I accept your invitation.'],
    except: ['<i>ex</i>cept', 'preposition', 'حرف جر', 'what is not included (= but)', 'ما عدا', 'I like all fruits except apples.'],
    adapt: ['ad<i>a</i>pt', 'verb', 'فعل', 'to take something and change it for a special purpose', 'يعدّل، يتكيف', 'A screenwriter adapts a book to make it work as a movie.'],
    adopt: ['ad<i>o</i>pt', 'verb', 'فعل', 'to take something and use it or make it your own', 'يتبنى', 'A family adopts an orphan.'],
    bare: ['b<i>are</i>', 'adjective, verb', 'صفة وفعل', 'unconcealed (not covered); to expose', 'مكشوف، يكشف', 'bare arms; to bare one\'s feelings'],
    bear: ['b<i>ear</i>', 'noun, verb', 'اسم وفعل', 'a wild animal; to carry, to tolerate, to steer', 'دب، يشيل، يستحمل، يتجه', 'bear arms; I can\'t bear it; bear right at the corner'],
    burglary: ['<i>b</i>urglary', 'noun', 'اسم', 'illegal entry of a structure or dwelling with the intent to commit a crime, usually theft', 'اقتحام مكان لجريمة', ''],
    robbery: ['<i>rob</i>bery', 'noun', 'اسم', 'taking someone else\'s property by force or the threat of force', 'سرقة بالقوة أو التهديد', ''],
    cache: ['cac<i>he</i>', 'noun, verb', 'اسم وفعل', 'a hidden supply of valuables, or the hiding place; to hide treasure in a secret place', 'مخبأ، يخبّي', 'food, jewels and cash in a cache'],
    cachet: ['cache<i>t</i>', 'noun', 'اسم', 'prestige; distinction', 'هيبة ومكانة', 'Few cities can match the cachet of Paris.'],
    cash: ['ca<i>sh</i>', 'noun, verb', 'اسم وفعل', 'money in coins or notes; to exchange a check for it', 'فلوس، يصرف شيك', 'Will you pay by credit card or in cash?'],
    cite: ['<i>c</i>ite', 'verb', 'فعل', 'to quote; to praise; to mention; to order to appear in court', 'يقتبس، يمدح، يذكر، يستدعي', 'You must cite your sources. ‡'],
    sight: ['si<i>gh</i>t', 'noun', 'اسم', 'the ability to see; a scene or view', 'البصر، منظر', ''],
    site: ['<i>sit</i>e', 'noun', 'اسم', 'a location or position', 'موقع', 'the site of the new school ‡'],
    'compare to': ['compare <i>to</i>', '', '', 'an opinion or observation: a likeness that we see', 'يشبّه (رأي)', ''],
    'compare with': ['compare <i>with</i>', '', '', 'side by side: similarities and differences that can be verified', 'يقارن (حقايق)', ''],
    complement: ['compl<i>e</i>ment', 'noun, verb', 'اسم وفعل', 'an added element that enhances, rounds out, or puts a final touch on something', 'حاجة بتكمّل', ''],
    compliment: ['compl<i>i</i>ment', 'noun, verb', 'اسم وفعل', 'nice words or gestures: a polite expression of praise or admiration', 'مجاملة، كلام حلو', ''],
    discreet: ['discr<i>ee</i>t', 'adjective', 'صفة', 'careful not to attract attention; tactful', 'كتوم، لبق', 'I took the phone, and she went discreetly into the living room.'],
    discrete: ['discr<i>ete</i>', 'adjective', 'صفة', 'separate; detached', 'منفصل', 'Digital data has discrete values, 0 and 1. ‡'],
    'e.g.': ['e.g.', '', '', 'for example (some of the items)', 'مثلًا', ''],
    'i.e.': ['i.e.', '', '', 'that is; by which I mean; in other words (the full meaning)', 'يعني، أقصد', ''],
    imply: ['i<i>m</i>ply', 'verb', 'فعل', 'a speaker or writer suggests something without saying it directly', 'يلمّح', 'She implied that I\'m a fool.'],
    infer: ['<i>in</i>fer', 'verb', 'فعل', 'a listener or reader catches the meaning and concludes it', 'يستنتج', 'I infer that you think I\'m a fool.'],
    heal: ['h<i>ea</i>l', 'verb', 'فعل', 'to repair; to restore to health', 'يشفى، يخف', 'It was six months before it all healed.'],
    heel: ['h<i>ee</i>l', 'noun', 'اسم', 'the back part of the foot; a scoundrel (a bad person)', 'كعب، شخص ندل', 'Achilles heel; in high heels'],
    lessen: ['less<i>en</i>', 'verb', 'فعل', 'to decrease', 'يقلل', 'They tried to lessen the noise. ‡'],
    lesson: ['less<i>on</i>', 'noun', 'اسم', 'something learned or studied', 'درس', ''],
    manner: ['ma<i>nne</i>r', 'noun', 'اسم', 'a method; a behavior', 'أسلوب، سلوك', 'convincing manner, common manners, friendly manner'],
    manor: ['ma<i>no</i>r', 'noun', 'اسم', 'a palatial residence (a house like a palace)', 'بيت زي القصر', 'manor house'],
    morning: ['m<i>o</i>rning', 'noun', 'اسم', 'the start of the day, between night and afternoon', 'الصبح', ''],
    mourning: ['mo<i>u</i>rning', 'noun', 'اسم', 'sorrow over a tragedy', 'حداد', ''],
    raise: ['ra<i>is</i>e', 'verb', 'فعل', 'to lift up', 'يرفع', 'Raise your hand. ‡'],
    raze: ['ra<i>z</i>e', 'verb', 'فعل', 'to take down', 'يهدّ', 'They razed the old building. ‡'],
    reign: ['rei<i>g</i>n', 'noun, verb', 'اسم وفعل', 'period in power; to be in power', 'فترة حكم، يحكم', 'the queen\'s reign ‡'],
    rein: ['rei<i>n</i>', 'noun, verb', 'اسم وفعل', 'a strap to control horses; to control or guide', 'لجام، يتحكم', 'He pulled the reins to stop the horse. ‡'],
    review: ['rev<i>iew</i>', 'noun, verb', 'اسم وفعل', 'an examination or criticism; to assess, to analyze', 'تقييم، يقيّم', 'You write a review of a movie.'],
    revue: ['rev<i>ue</i>', 'noun', 'اسم', 'a variety show: a stage entertainment with music and dance', 'عرض منوّع', 'You watch a revue.'],
    stair: ['st<i>air</i>', 'noun', 'اسم', 'a step', 'سلمة', 'He sat on the stair ... ‡'],
    stare: ['st<i>are</i>', 'verb', 'فعل', 'to gaze intently (to look for a long time)', 'يبحلق', '... and stared at the painting. ‡']
  };
  // the 20 groups in the book's order
  const G = [['a', 'an'], ['accept', 'except'], ['adapt', 'adopt'], ['bare', 'bear'], ['burglary', 'robbery'], ['cache', 'cachet', 'cash'], ['cite', 'sight', 'site'], ['compare to', 'compare with'], ['complement', 'compliment'], ['discreet', 'discrete'],
    ['e.g.', 'i.e.'], ['imply', 'infer'], ['heal', 'heel'], ['lessen', 'lesson'], ['manner', 'manor'], ['morning', 'mourning'], ['raise', 'raze'], ['reign', 'rein'], ['review', 'revue'], ['stair', 'stare']];

  // one word: spelling, kind, Arabic, the book's meaning, an example
  const Word = ({ w, k }) => { const ar = useAr(), d = W[w], kind = ar ? d[2] : d[1];
    return html`<div className=${'hf-eng5-w hf-in' + (k ? ' k' : '')}><div className="hf-eng5-hd"><b dangerouslySetInnerHTML=${{ __html: d[0] }}></b>${kind && html`<small>${kind}</small>`}<span lang="ar">${d[4]}</span></div>
      <p>${d[3]}</p>${d[5] && html`<p className="x">${d[5]}</p>`}</div>`; };
  const Words = ({ of }) => html`<${React.Fragment}>${of.map((w, i) => html`<${Word} key=${w} w=${w} k=${i % 2 === 0} />`)}</${React.Fragment}>`;

  // fill the blank: tap a word, see at once; the reason of the last one is under the list. items: [sentence, choices, right word, why, Arabic why]
  function Fill({ id, items }) {
    const ar = useAr(), [pick, setPick] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null), n = Object.keys(pick).length;
    const right = items.filter((x, i) => pick[i] === x[2]).length, x = last == null ? null : items[last];
    return html`<div className="hf-eng5-fl hf-in">
      ${items.map((it, i) => { const p = pick[i], [a, b] = it[0].split('____'); return html`<div key=${i} className="r"><p>${i + 1}. ${a}<b>${p != null ? it[2] : '____'}</b>${b}</p>
        <div className="hf-eng5-op">${it[1].map(o => html`<button key=${o} aria-pressed=${String(p === o)} className=${p == null ? '' : o === it[2] ? 'ok' : o === p ? 'no' : ''} onClick=${() => { if (p == null) setPick(Object.assign({}, pick, { [i]: o })); setLast(i); }}>${o}</button>`)}</div></div>`; })}
      <p className="hf-eng5-fb">${x ? html`${pick[last] === x[2] ? (ar ? 'صح! ' : 'Right! ') : (ar ? 'مش دي. ' : 'Not that one. ')}${T(ar ? x[4] : x[3])}` : ar ? 'دوس على كلمة، والسبب يظهر هنا.' : 'Tap a word. The reason appears here.'}</p>
      ${n > 0 && html`<div className="hf-row"><span className="hf-score"><bdi dir="ltr">${right} / ${items.length}</bdi></span><button className="hf-btn" onClick=${() => { setPick({}); setLast(null); }}>${ar ? 'من الأول' : 'Start again'}</button></div>`}</div>`;
  }

  // all 20 groups: the book's meaning is the clue, the group's words are the choices. Round 2 asks for the partner word
  const ROUND = [G.map((g, i) => g[i % 2]), G.map((g, i) => g[(i + 1) % 2])];
  function Twenty() {
    const ar = useAr(), [r, setR] = H.K.useSlot('tw:r', 0), [k, setK] = H.K.useSlot('tw:k', 0), [pick, setPick] = H.K.useSlot('tw', {});
    const key = r + '-' + k, w = ROUND[r][k], p = pick[key], right = G.filter((g, j) => pick[r + '-' + j] === ROUND[r][j]).length;
    return html`<div className="hf-eng5-game hf-in">
      <div className="hf-row">${[0, 1].map(j => html`<button key=${j} className=${'hf-btn' + (r === j ? ' solid' : '')} aria-pressed=${String(r === j)} onClick=${() => { setR(j); setK(0); }}>${ar ? 'الجولة ' + (j ? 'التانية' : 'الأولى') : 'Round ' + (j + 1)}</button>`)}<span className="hf-score"><bdi dir="ltr">${right} / 20</bdi></span></div>
      <div className="hf-eng5-tabs" role="group" aria-label="Groups">${G.map((g, j) => { const q = pick[r + '-' + j]; return html`<button key=${j} aria-pressed=${String(j === k)} className=${q == null ? '' : q === ROUND[r][j] ? 'ok' : 'no'} aria-label=${'Group ' + (j + 1)} onClick=${() => setK(j)}>${j + 1}</button>`; })}</div>
      <p className="hf-eng5-clue">${W[w][3]}</p>
      <div className="hf-eng5-op">${G[k].map(o => html`<button key=${o} aria-pressed=${String(p === o)} className=${p == null ? '' : o === w ? 'ok' : o === p ? 'no' : ''} onClick=${() => p == null && setPick(Object.assign({}, pick, { [key]: o }))}>${o}</button>`)}</div>
      <p className="hf-eng5-fb">${p == null ? (ar ? 'أنهي كلمة ليها المعنى ده؟' : 'Which word has this meaning?') : html`${p === w ? (ar ? 'صح! ' : 'Right! ') : (ar ? 'مش دي. ' : 'Not that one. ')}${ar ? 'المعنى: ' : ''}${G[k].map((o, j) => html`<${React.Fragment} key=${o}>${j ? ' / ' : ''}<bdi dir="ltr"><b>${o}</b></bdi> <bdi lang="ar" dir="rtl">${W[o][4]}</bdi></${React.Fragment}>`)}`}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setK((k + 1) % 20)}>${ar ? 'اللي بعدها' : 'Next group'}</button>
        <button className="hf-btn" onClick=${() => { const n = Object.assign({}, pick); G.forEach((g, j) => { delete n[r + '-' + j]; }); setPick(n); setK(0); }}>${ar ? 'امسح الجولة' : 'Clear the round'}</button></div></div>`;
  }

  // American / British pairs of the slides: the sorting games look the answer up here
  const SP = [['anemia', 'anaemia'], ['diarrhea', 'diarrhoea'], ['encyclopedia', 'encyclopaedia'], ['burned', 'burnt'], ['dreamed', 'dreamt'], ['leaped', 'leapt'], ['defense', 'defence'], ['offense', 'offence'], ['license', 'licence'], ['canceled', 'cancelled'], ['jeweler', 'jeweller'], ['marvelous', 'marvellous'],
    ['appetizer', 'appetiser'], ['familiarize', 'familiarise'], ['organize', 'organise'], ['enroll', 'enrol'], ['fulfill', 'fulfil'], ['skillful', 'skilful'], ['analog', 'analogue'], ['monolog', 'monologue'], ['catalog', 'catalogue']];
  const VO = [['pants', 'trousers', 'بنطلون'], ['apartment', 'flat', 'شقة'], ['truck', 'lorry', 'عربية نقل'], ['French fries', 'chips', 'بطاطس محمرة'], ['chips', 'crisps', 'شيبسي'], ['vacation', 'holiday', 'إجازة'], ['cookie', 'biscuit', 'بسكويت'], ['store', 'shop', 'محل']];
  const GR = [['The band is playing.', 'The band are playing.'], ['will', 'shall'], ['gotten', 'got'], ["don't need to", "needn't"]];
  const PR = [['on the weekend ‡', 'at the weekend ‡'], ['in school ‡', 'at school ‡']];
  const BIN = [['US', 'American'], ['UK', 'British']];
  const side = (tb, w) => { const hit = tb.flatMap(r => [0, 1].filter(j => r[j] === w)); if (hit.length !== 1) throw new Error('not in one country only: ' + w); return hit[0]; };
  const sorted = (tb, ws) => ws.map(w => [w, side(tb, w)]);

  H.chapters.eng[5] = {
    title: 'Confusing Words, and American versus British English', kicker: 'Chapter 5', run: 'confusing words',
    ar: { title: 'الكلمات المتشابهة، والأمريكي والبريطاني', kicker: 'الفصل 5', run: 'الكلمات المتشابهة' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 5), arL = (window.AR && window.AR.eng && window.AR.eng.lectures && window.AR.eng.lectures[5]) || {}, arQ = arL.quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      const mq = (id, re) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const Sen = ({ children }) => html`<p className="hf-eng5-s hf-in">${children}</p>`;
      const Trick = ({ en, ar }) => html`<${Hand}>${X('Our trick: ' + en, 'حيلة من عندنا: ' + ar)}</${Hand}>`;
      const TB = ({ cols, rows, head = true, arCol }) => html`<div className="hf-eng5-tb hf-in" dir="ltr" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === arCol ? 'a' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-eng5-two hf-in"><div><b className="t">${T(a[0])}</b><p>${T(a[1])}</p></div><div><b className="t">${T(b[0])}</b><p>${T(b[1])}</p></div></div>`;
      const exam2 = (a, b, sec) => page(html`<${Box} kind="exam">${mq(...a)}<${Gap} h=${10} />${mq(...b)}</${Box}>`, sec);
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('A friend sends you this message. The spelling checker is happy: every word is a real word. How many words are wrong?', 'صاحبك بعتلك الرسالة دي. الـ spelling checker مبسوط، لأن كل كلمة فيها موجودة فعلًا. كام كلمة غلط؟')}<${Sen}>"I except your kind invitation. It was a honor to here such a nice complement."</${Sen}></${Box}>
          <${Reveal} id="b0">${S('Four: <b>accept</b>, <b>an</b> honor, <b>hear</b> ‡, <b>compliment</b>. You will know why before the end of this chapter.', 'أربعة، والصح: <b>accept</b> و <b>an</b> قبل honor و <b>hear</b> ‡ و <b>compliment</b>. قبل آخر الفصل هتعرف ليه.')}</${Reveal}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('True, but not in the book or on the slides.', 'معلومة صح، بس مش في الكتاب ولا السلايدات.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('"Our trick" = a memory help from us, not from the doctors.', 'لما نكتب "حيلة من عندنا" تبقى طريقة حفظ مننا إحنا.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">5</span><span className="t">${A ? html`الفصل الخامس<br/>كلمات بتلخبط` : html`Chapter five<br/>Confusing words`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('The Twins Who Are Not Related', 'توأم ومش قرايب')}</${H1}></div>
          <${Talk} who="dev">${X('Raise and raze sound the same. So they mean the same?', 'كلمة raise وكلمة raze نفس الصوت. يبقى نفس المعنى؟')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('One lifts a building up. The other takes it down. Good luck!', 'واحدة بترفع المبنى، والتانية بتهدّه. ربنا معاك!')}</${Talk}>
          <${P}>${X('Many English words <b>sound or look alike</b>. The book lists <b>20 groups</b>. Exams give a meaning, or a sentence, and put the look-alike words as the choices.', 'كلمات كتير في الإنجليزي <b>شكلها أو صوتها زي بعض</b>. الكتاب جايب <b>20 مجموعة</b>. والامتحان بيديك معنى أو جملة، والاختيارات كلمات شبه بعض.')}</${P}>
          <${Grow} />
          <${Hand}>${t('So learn each group together, never one word alone.', 'عشان كده احفظ المجموعة كلها مع بعض، مش كلمة لوحدها.')}</${Hand}>`, t('Confusing words', 'الكلمات المتشابهة')),

        page(html`
          <${H1}>${t('Group 1: a or an?', 'المجموعة 1: الأداة a ولا an؟')}</${H1}>
          <${Words} of=${['a', 'an']} />
          ${S('In <b>honor</b> the h is silent. In a short form say the <b>names</b> of the letters: H is "aitch" and N is "en".', 'في <b>honor</b> الـ h ساكتة. وفي الاختصار بتنطق <b>اسم</b> الحرف: «إيتش» و «إن».')}
          <${Sen}><b>an</b> HMO plan, <b>an</b> NAACP convention</${Sen}>
          <${Trick} en="close your eyes. The ear decides, not the letter." ar="غمّض عينك. الودن هي اللي بتحكم، مش الحرف." />
          <${Grow} />
          <${Talk} who="mic">${X('I only hear. So I am always right.', 'أنا بسمع بس، فعمري ما بغلط.')}</${Talk}>`, t('A and an', 'الأداة a والأداة an')),

        page(html`<${Fig} name="en-article-ear" head=${t('What you see, and what you hear', 'اللي بتشوفه واللي بتسمعه')} />`),

        page(html`
          <${H2}>${t('Three traps of a / an', 'تلات فخاخ في a و an')}</${H2}>
          ${S('<b>1. h and u change sides.</b> They are consonants in <b>home, usual</b>, and vowels in <b>honest, unusual</b>.', '<b>أولًا:</b> حرف h وحرف u بيغيّروا مكانهم. في home و usual ساكنين، وفي honest و unusual متحركين.')}
          <${Sen}><b>a</b> usual day, but <b>an</b> unusual day</${Sen}>
          ${S('<b>2. Look at the word directly after the blank</b>, not at the noun ‡.', '<b>ثانيًا:</b> بص على الكلمة اللي بعد الفراغ على طول، مش على الاسم ‡.')}
          <${Sen}><b>a</b> nice apple, <b>an</b> old car</${Sen}>
          ${S('<b>3. A plural takes no article.</b> a and an mean <b>one</b>.', '<b>ثالثًا:</b> الجمع مبياخدش أداة، لأن a و an معناهم <b>واحد</b>.')}
          <${Sen}>He is <b>an</b> engineer. They are engineers.</${Sen}>
          <${Sen}><b>a</b> university, <b>a</b> useful tool, <b>a</b> European city, <b>a</b> one-way street, <b>a</b> USB cable<br/><b>an</b> hour, <b>an</b> engineer, <b>an</b> IP address, <b>an</b> HTML page ‡</${Sen}>`),

        page(html`
          <${Box} kind="pencil">${S('Say the word aloud, then choose. The last button (–) means no article.', 'قول الكلمة بصوت عالي وبعدين اختار. آخر زرار (–) معناه من غير أداة.')}</${Box}>
          <${Sort} id="s-art" bins=${[['a', 'a'], ['an', 'an'], ['–', t('no article', 'من غير أداة')]]} items=${[['____ hotel', 0], ['____ honest man', 1], ['____ unusual day', 1], ['____ usual day', 0], ['____ old car', 1], ['____ one-way street', 0], ['____ HTML page', 1], ['They are ____ engineers', 2]]} />`),

        exam2(['q-hon', /^He is \.+honest man/], ['q-cat', /nice cat next to my house/]),
        exam2(['q-eng', /^They are -+ engineers/], ['q-arc', /architect; quite/]),

        page(html`
          <${H2}>${t('Group 2: accept and except', 'المجموعة 2: الفرق بين accept و except')}</${H2}>
          <${Words} of=${['accept', 'except']} />
          <${Trick} en="EXcept = EXclude. It goes out of the group." ar="كلمة except فيها ex زي exclude، يعني بره المجموعة." />
          <${Box} kind="watch">${S('A word with the same meaning as <b>except</b> is <b>but</b>. The final 2022/2023 asked exactly this.', 'الكلمة اللي بنفس معنى <b>except</b> هي <b>but</b>. السؤال ده جه بالنص في فاينال 2022/2023.')}</${Box}>
          <${Grow} />
          <${Talk} who="cust">${X('I accept all of you... except Omar.', 'أنا موافق عليكم كلكم... ما عدا عمر.')}</${Talk}>`, t('Accept to robbery', 'من accept لحد robbery')),

        page(html`
          <${H2}>${t('Group 3: adapt and adopt', 'المجموعة 3: الفرق بين adapt و adopt')}</${H2}>
          <${Words} of=${['adapt', 'adopt']} />
          ${S('Also: an organism <b>adapts</b> (itself) to a new environment. A government <b>adopts</b> a different policy.', 'كمان: الكائن الحي <b>بيتكيف</b> مع بيئة جديدة، ودي adapt. والحكومة <b>بتتبنى</b> سياسة مختلفة، ودي adopt.')}
          <${Trick} en="adApt = Alter (change). adOpt = make it your Own." ar="حرف a في adapt زي alter يعني يغيّر، وحرف o في adopt زي own يعني بقت بتاعتي." />
          <${Grow} />
`),

        page(html`
          <${H2}>${t('Group 4: bare and bear', 'المجموعة 4: الفرق بين bare و bear')}</${H2}>
          <${Words} of=${['bare', 'bear']} />
          <${Box} kind="watch"><div className="hf-eng5-s"><b>bare</b> arms = arms without sleeves<br/><b>bear</b> arms = carry weapons</div></${Box}>
          <${Trick} en="the animal bEAR has an EAR." ar="الدب bear عنده ودن، يعني ear." />
          <${Grow} />
          ${S('The three verbs in <b>bear</b>: <b>carry</b> (bear arms), <b>tolerate</b> (I can\'t bear it), <b>steer</b> (bear right).', 'الفعل <b>bear</b> ليه تلات معاني: <b>يشيل</b>، و <b>يستحمل</b>، و <b>يتجه</b>.')}`),

        page(html`
          <${H2}>${t('Group 5: burglary and robbery', 'المجموعة 5: الفرق بين burglary و robbery')}</${H2}>
          <${Words} of=${['burglary', 'robbery']} />
          ${S('<b>They are not synonyms.</b> Key words in a question ‡:', '<b>الكلمتين مش مترادفات.</b> والكلمات المفتاح ‡:')}
          <${TB} cols="1fr 1fr" rows=${[['burglary', 'robbery'], ['"entry", "broke into the house"', '"by force", "with a gun", "threatened him"']]} />
          <${Trick} en="B = Building. In a robbery somebody robs a person." ar="حرف b في burglary زي building يعني مبنى، وفي robbery حد بيتسرق قدامك." />`),

        exam2(['q-exc', /Except refers to/], ['q-bur', /illegal entry of a place/]),

        page(html`
          <${H2}>${t('Group 6: cache, cachet, cash', 'المجموعة 6: كلمات cache و cachet و cash')}</${H2}>
          <${Words} of=${['cache', 'cachet', 'cash']} />
          ${S('Sound ‡: cache and cash are both "kash". Cachet is "ka-SHAY".', 'النطق ‡: كلمة cache زي cash بالظبط «كاش»، وكلمة cachet «كاشيه».')}
          <${Trick} en="a caCHE is a treasure CHEst. A cacheT is Top class." ar="كلمة cache فيها che زي chest يعني صندوق الكنز، وكلمة cachet آخرها t زي top." />`, t('Cache to site', 'من cache لحد site')),

        page(html`<${Fig} name="en-cached-cash" head=${t('Three words in one sentence', 'جملة الكتاب كلمة كلمة')} />`),

        page(html`
          <${H2}>${t('Group 7: cite, sight, site', 'المجموعة 7: كلمات cite و sight و site')}</${H2}>
          <${Words} of=${['cite', 'sight', 'site']} />
          ${S('One sound, three words. A web<b>site</b> is a place on the Internet.', 'نفس الصوت وتلات كلمات. افتكر web<b>site</b>: مكان على الإنترنت.')}
          <${Trick} en="Cite = Copy a quote. siGHt needs liGHt. A building SITs on a SITe." ar="حرف c في cite زي copy، وكلمة sight فيها gh زي light، وكلمة site فيها sit لأن المبنى قاعد عليها." />
`),

        exam2(['q-si1', /refers to the ability to see/], ['q-si2', /^Sight refers to the ability/]),

        page(html`
          <${H2}>${t('Practice (ours): groups 2 to 7', 'تدريب من عندنا: المجموعات من 2 لحد 7')}</${H2}>
          <${Fill} id="f1" items=${[
            ['A screenwriter wants to ____ this story for the cinema.', ['adapt', 'adopt', 'accept'], 'adapt', 'He changes the story for a special purpose, so <b>adapt</b>.', 'هيغيّر القصة لغرض معين، يبقى <b>adapt</b>.'],
            ['I can\'t ____ this noise any more.', ['bare', 'bear'], 'bear', 'To tolerate is <b>bear</b>. Bare means uncovered or to expose.', 'معنى «يستحمل» هو <b>bear</b>، أما bare فمعناها مكشوف أو يكشف.'],
            ['He took my phone and threatened me with a knife. It was a ____.', ['burglary', 'robbery'], 'robbery', 'The threat of force against a person: <b>robbery</b>.', 'فيه تهديد لشخص، يبقى <b>robbery</b>.'],
            ['Please ____ the book in your report.', ['cite', 'sight', 'site'], 'cite', 'To quote or mention a source is to <b>cite</b> it.', 'تذكر المصدر أو تقتبس منه، يبقى <b>cite</b>.']]} />`),

        page(html`
          <${H2}>${t('Group 8: compare to, compare with', 'المجموعة 8: الفرق بين compare to و compare with')}</${H2}>
          <${TB} cols="78px 1fr 1fr" rows=${[['', 'compare to', 'compare with'], ['We', 'show a likeness we see', 'put side by side, note similarities and differences'], ['Kind', 'opinion or observation', 'fair, impartial facts'], ['Verified?', 'no, it is personal', 'yes']]} />
          ${S('With <b>to</b>, two things (sometimes very different) go in the <b>same category</b>, and we comment on the connection.', 'مع <b>to</b> بنحط حاجتين، حتى لو مختلفين خالص، في <b>نفس الخانة</b>، ونعلّق على الشبه بينهم.')}
          <${Sen}>Ruben compared Giorgio's spaghetti <b>to</b> dog food.<br/>I'd compare the view from your living room <b>to</b> a painting by Bierstadt.</${Sen}>`, t('Compare to discrete', 'من compare لحد discrete')),

        page(html`
          <${H2}>${t('compare with: the fair one', 'التعبير compare with: المحايد')}</${H2}>
          ${S('With <b>with</b>, we note <b>empirical</b> similarities and differences.', 'مع <b>with</b> بنطلّع التشابه والاختلاف <b>الحقيقي</b> من غير رأي شخصي.')}
          <${Sen}>Any writer can compare himself <b>with</b> Shakespeare and discover how far he falls short.</${Sen}>
          <${Trick} en="With = Weigh. Put both on the scales." ar="حرف w في with زي weigh يعني يوزن: حط الاتنين على الميزان." />
          ${S('Its purpose is to be <b>fair and impartial</b>. The accuracy or inaccuracy of our findings <b>can be verified</b>.', 'الهدف إنك تبقى <b>عادل ومحايد</b>، والنتيجة صح ولا غلط <b>ممكن حد يتأكد منها</b>.')}
          <${Grow} />
          <${Talk} who="scales">${X('Do not tell me what it looks like. Give me both, and I will tell you the difference.', 'متقوليش شبه إيه. هات الاتنين، وأنا أقولك الفرق كام.')}</${Talk}>`),

        page(html`<${Fig} name="en-compare-two" head=${t('Try both: change the opinion, move the slider', 'جرّب الاتنين: غيّر الرأي وحرّك المؤشر')} />`),

        page(html`
          <${H2}>${t('Group 9: complement, compliment', 'المجموعة 9: الفرق بين complement و compliment')}</${H2}>
          <${Words} of=${['complement', 'compliment']} />
          ${S('The book puts both in one sentence:', 'الكتاب حط الاتنين في جملة واحدة:')}
          <${Sen}>Try this perfect <b>complement</b> to your order, with our <b>compliments</b>.</${Sen}>
          <${Trick} en="complEment complEtes. complIment: I like nice words." ar="حرف e في complement زي complete يعني يكمّل، وحرف i في compliment زي I like." />
          <${Grow} />
`),

        page(html`
          <${H2}>${t('Group 10: discreet, discrete', 'المجموعة 10: الفرق بين discreet و discrete')}</${H2}>
          <${Words} of=${['discreet', 'discrete']} />
          <${Trick} en="in discreTe the T separates the two e's. In discreet the two e's whisper together." ar="في discrete حرف الـ t فاصل بين الحرفين e، يعني منفصل. وفي discreet الاتنين جنب بعض بيتهامسوا." />
          <${Grow} />
          <${Dumb} qa=${A ? [['الكلمة دي هتقابلني في الكمبيوتر؟', 'آه، <b>discrete</b>. الداتا الرقمية قيمها منفصلة: يا صفر يا واحد ‡.']] : [['Will I meet one of them in computing?', 'Yes, <b>discrete</b>. Digital data has separate values, 0 and 1 ‡.']]} />`),

        page(html`
          <${H2}>${t('Group 11: e.g. and i.e.', 'المجموعة 11: الفرق بين <e.g.> و <i.e.>').split(/[<>]/).map((x, i) => i % 2 ? html`<bdi key=${i} dir="ltr">${x}</bdi>` : x)}</${H2}>
          <${Words} of=${['e.g.', 'i.e.']} />
          ${S('People often use them interchangeably. The book calls this "a sorry mistake that impoverishes the language".', 'ناس كتير بتبدّل بينهم، والكتاب بيقول إن دي غلطة بتفقّر اللغة.')}
          <${Trick} en="e.g. = Example Given. i.e. = In other words." ar="الأول e زي example، والتاني i زي in other words." />
          <${Grow} />
          <${Hand}>${t('Which one means that there are more? Turn the page.', 'أنهي اختصار معناه إن فيه غيرهم؟ اقلب الصفحة.')}</${Hand}>`, t('e.g. to infer', 'من e.g. لحد infer')),

        page(html`<${Fig} name="en-eg-ie" head=${t('The same family, two abbreviations', 'نفس العيلة باختصارين')} />`),

        page(html`
          <${H2}>${t('Group 12: imply and infer', 'المجموعة 12: الفرق بين imply و infer')}</${H2}>
          <${Words} of=${['imply', 'infer']} />
          <${TB} cols="52px 1fr 1fr" rows=${[['', 'imply', 'infer'], ['Akin to', 'suggest, insinuate', 'deduce, conclude'], ['Also', 'implied condition, implied powers', 'logical inference, inference programming']]} />
          <${Trick} en="iMply comes from the Mouth. INfer takes the meaning IN." ar="حرف m في imply زي mouth يعني البُق، وكلمة infer أولها in: المعنى داخل ودنك." />`),

        page(html`
          <${Interview} title=${t('An interview with a hint', 'حوار مع تلميحة')} sub=${t('Our scene, the book\'s meanings', 'المشهد من عندنا، والمعاني من الكتاب')} lines=${A ? [
            ['المذيع', 'المدير قال إيه بالظبط؟'], ['التلميحة', 'مقالش حاجة. بص في الساعة وسكت.'], ['المذيع', 'يعني مقالش إن الموظف متأخر؟'], ['التلميحة', 'لأ، بس <b>لمّح</b>. دي <b>imply</b>، وبيعملها اللي بيتكلم.'], ['المذيع', 'والموظف؟'], ['التلميحة', 'الموظف <b>استنتج</b> إنه متأخر. دي <b>infer</b>، وبيعملها اللي بيسمع.'], ['المذيع', 'ينفع أقول إن المدير infer؟'], ['التلميحة', 'لأ! ده هو اللي بعت التلميحة، مش اللي استقبلها.']
          ] : [
            ['Host', 'What did the manager say exactly?'], ['Hint', 'Nothing. He looked at his watch.'], ['Host', 'So he did not say "you are late"?'], ['Hint', 'No. He <b>implied</b> it. The speaker or writer implies.'], ['Host', 'And the employee?'], ['Hint', 'He <b>inferred</b> that he was late. The listener or reader infers.'], ['Host', 'Can I say that the manager inferred it?'], ['Hint', 'No! He sent me. He did not receive me.']
          ]} />
          <${Grow} />
          <${Hand}>${t('The speaker implies. The listener infers. They are not synonyms.', 'المتكلم بيلمّح، والسامع بيستنتج. الكلمتين مش مترادفات.')}</${Hand}>`),

        exam2(['q-com', /polite expression to praise/], ['q-eg', /^The term e\.g\. means/]),

        page(html`
          <${H2}>${t('Practice (ours): groups 8 to 12', 'تدريب من عندنا: المجموعات من 8 لحد 12')}</${H2}>
          <${Fill} id="f2" items=${[
            ['We compared the price of this phone ____ the price of that one.', ['to', 'with'], 'with', 'Two prices, side by side, can be verified: <b>with</b>.', 'سعرين جنب بعض وأي حد يقدر يتأكد، يبقى <b>with</b>.'],
            ['Thank you for the nice ____ about my work.', ['complement', 'compliment'], 'compliment', 'Nice words are a <b>compliment</b>, with i.', 'الكلام الحلو هو <b>compliment</b> بحرف i.'],
            ['The course has four ____ parts. Each one stands alone.', ['discreet', 'discrete'], 'discrete', 'Separate, detached: <b>discrete</b>.', 'الأجزاء منفصلة عن بعض، يبقى <b>discrete</b>.'],
            ['From your tired face I ____ that you did not sleep.', ['imply', 'infer'], 'infer', 'I read the signs and conclude: <b>infer</b>.', 'أنا اللي قريت العلامات واستنتجت، يبقى <b>infer</b>.']]} />`),

        page(html`
          <${H2}>${t('Groups 13 and 14', 'المجموعة 13 والمجموعة 14')}</${H2}>
          <${Words} of=${['heal', 'heel', 'lessen', 'lesson']} />
          <${Trick} en="HEALth has heal. hEEl and fEEt share ee. LESSen = less." ar="كلمة health جواها heal، وكلمة heel فيها ee زي feet، وكلمة lessen جواها less يعني أقل." />`, t('Heal to stare', 'من heal لحد stare')),

        page(html`
          <${H2}>${t('Groups 15 and 16', 'المجموعة 15 والمجموعة 16')}</${H2}>
          <${Words} of=${['manner', 'manor', 'morning', 'mourning']} />
          <${Trick} en="maNor: one big house, one n. moUrning has the u of fUneral." ar="كلمة manor بيت واحد وحرف n واحد، وكلمة mourning فيها u زي funeral يعني جنازة." />`),

        page(html`
          <${H2}>${t('Groups 17 and 18', 'المجموعة 17 والمجموعة 18')}</${H2}>
          <${Words} of=${['raise', 'raze', 'reign', 'rein']} />
          <${Trick} en="raZe leaves Zero floors. reiGn has the g of kinG." ar="حرف z في raze زي zero يعني مفيش مبنى، وحرف g في reign زي king." />`),

        page(html`
          <${H2}>${t('Groups 19 and 20', 'المجموعة 19 والمجموعة 20')}</${H2}>
          <${Words} of=${['review', 'revue', 'stair', 'stare']} />
          <${Trick} en="reVIEW gives your view. A stAIR goes up in the air." ar="كلمة review جواها view يعني رأيك، وكلمة stair جواها air لأن السلمة بتطلع لفوق." />`),

        exam2(['q-rev', /if you watched that movie/], ['q-rvu', /theatrical entertainment/]),

        page(html`
          <${H2}>${t('Practice (ours): groups 13 to 20', 'تدريب من عندنا: المجموعات من 13 لحد 20')}</${H2}>
          <${Fill} id="f3" items=${[
            ['Rest, and your foot will ____ soon.', ['heal', 'heel'], 'heal', 'After "will" we need a verb: to restore to health = <b>heal</b>.', 'بعد will محتاجين فعل معناه يخف، يبقى <b>heal</b>.'],
            ['The family is in ____ after the accident.', ['morning', 'mourning'], 'mourning', 'Sorrow over a tragedy: <b>mourning</b>, with u.', 'حزن على مصيبة، يبقى <b>mourning</b> بحرف u.'],
            ['The city will ____ the old bridge and build a new one.', ['raise', 'raze'], 'raze', 'To take down: <b>raze</b>.', 'هيهدّوه، يبقى <b>raze</b>.'],
            ['Do not ____ at people on the bus.', ['stair', 'stare'], 'stare', 'To gaze intently: <b>stare</b>.', 'يبص بتركيز لمدة طويلة، يبقى <b>stare</b>.']]} />`),

        page(html`
          <${H2}>${t('All 20 groups in one game', 'المجموعات العشرين في لعبة واحدة')}</${H2}>
          ${S('The clue is the book\'s meaning. Tap the word. Round 2 asks for another word of each group.', 'اقرا المعنى ودوس على الكلمة. الجولة التانية بكلمات تانية.')}
          <${Twenty} />`, t('All 20 groups', 'المجموعات العشرين')),

        page(html`
          <${H1}>${t('One language, two countries', 'لغة واحدة وبلدين')}</${H1}>
          <${UL} items=${A ? [
            'محاولات الاستعمار بدأت في القرن الـ <b>16</b>، وأول محاولات إنجلترا <b>فشلت</b>.', 'أول مستعمرة بريطانية <b>دايمة</b> كانت في Jamestown في Virginia سنة <b>1607</b>.', 'بعدها اتعملت مستعمرات في أمريكا الشمالية والوسطى والجنوبية والكاريبي.', 'معظمها <b>استقل</b>، وشوية اختاروا يفضلوا تبع بريطانيا باسم <span class="ltr">British Overseas Territories</span>', 'اللغة وصلت <b>بالبحر</b> بين القرن الـ 16 والـ 17، ووقتها الـ spelling <b>ماكانش ليه قواعد ثابتة</b>.'
          ] : [
            'Colonization efforts began in the <b>16th century</b>. England\'s first attempts <b>failed</b>.', 'The first <b>permanent British colony</b>: <b>Jamestown, Virginia, 1607</b>.', 'More colonies followed in North America, Central America, South America and the Caribbean.', 'Most gained <b>independence</b>. Some stayed under Britain as <b>British Overseas Territories</b>.', 'The language came <b>by sea between the 16th and 17th centuries</b>. Spelling <b>had not yet been standardized</b>.'
          ]} />
          <${H2}>${t('Then came the dictionaries', 'وبعدين جت القواميس')}</${H2}>
          ${S('The first dictionaries fixed the spelling. In the UK: <b>London-based scholars</b>. In the US: <b>Noah Webster</b>. <b>Allegedly</b> (people say, not proved) he changed spellings to show <b>cultural independence</b> from the mother country.', 'أول قواميس ثبّتت شكل الكلمات. في بريطانيا عملها <b>علماء في لندن</b>، وفي أمريكا <b>Noah Webster</b>. <b>وبيتقال</b> (يعني مش مؤكد) إنه غيّر الـ spelling عشان يبيّن <b>الاستقلال الثقافي</b> عن بريطانيا.')}`, t('American and British', 'الأمريكي والبريطاني')),

        page(html`<${Fig} name="en-sea-story" head=${t('From the ship to the dictionary', 'من المركب لحد القاموس')} />`),

        page(html`
          <${H2}>${t('The story of the letter r', 'حكاية حرف الـ r')}</${H2}>
          <${Def}>${X('<b>Rhotic speech:</b> a variety of English in which r is pronounced <b>before a consonant</b> (hard) and <b>at the ends of words</b> (far). Most of the US and southwestern England.', 'الـ <b>rhotic speech</b>: لهجة بينطقوا فيها الـ r <b>قبل حرف ساكن</b> زي hard، و <b>في آخر الكلمة</b> زي far. موجودة في معظم أمريكا وجنوب غرب إنجلترا.')}</${Def}>
          <${UL} items=${A ? [
            'فرق النطق حصل <b>بعد</b> ما أول مستوطنين وصلوا أمريكا، وكلامهم كان rhotic.', 'في بريطانيا <b>الطبقة العليا</b> حبّت تتميز عن عامة الناس، <b>فخففت</b> الـ r.', 'الناس شافتهم موضة <b>وقلدتهم</b>، فبقت الطريقة العادية في <b>جنوب إنجلترا</b>.'
          ] : [
            'The differences in speech came <b>after</b> the first settlers arrived. They used rhotic speech.', 'In the UK the <b>higher classes</b> wanted to sound different from the common masses, so they <b>softened</b> the r.', 'They were the standard of fashion, so people <b>copied</b> them. It became common in the <b>south of England</b>.'
          ]} />
          <${Grow} />
          <${Talk} who="mic">${X('Say "hard" and "far". Do I hear the r? Then you are rhotic.', 'قول hard وقول far. سامع الـ r؟ يبقى كلامك rhotic.')}</${Talk}>`),

        page(html`
          <${H2}>${t('Spelling: seven patterns', 'الـ spelling: سبع أنماط')}</${H2}>
          <${TB} cols="24px 1fr 1fr" rows=${[['', 'American', 'British'], ['1', '<b>-e-</b> anemia, diarrhea, encyclopedia', '<b>-oe- / -ae-</b> anaemia, diarrhoea, encyclopaedia'], ['2', '<b>-ed</b> burned, dreamed, leaped', '<b>-t</b> burnt, dreamt, leapt'], ['3', '<b>-ense</b> defense, offense, license', '<b>-ence</b> defence, offence, licence'], ['4', '<b>-el-</b> canceled, jeweler, marvelous', '<b>-ell-</b> cancelled, jeweller, marvellous'], ['5', '<b>-ize</b> appetizer, familiarize, organize', '<b>-ise</b> appetiser, familiarise, organise'], ['6', '<b>-ll-</b> enroll, fulfill, skillful', '<b>-l-</b> enrol, fulfil, skilful'], ['7', '<b>-og</b> analog, monolog, catalog', '<b>-ogue</b> analogue, monologue, catalogue']]} />
          <${Hand}>${t('Learn one example of each. Then you can write the others.', 'احفظ مثال من كل نمط، والباقي هييجي لوحده.')}</${Hand}>`, t('Spelling', 'الـ spelling')),

        page(html`
          <${Box} kind="watch">${S('Rows 4 and 6 go in <b>opposite directions</b>. American has <b>one l</b> in canceled, but <b>two</b> in enroll.', 'صف 4 وصف 6 <b>عكس بعض</b>. الأمريكي بيكتب l <b>واحدة</b> في canceled، لكن <b>اتنين</b> في enroll.')}</${Box}>
          <${UL} items=${A ? [
            'الأمريكي <b>بيقبل كمان</b> الكلمات اللي آخرها ogue (ملحوظة السلايد).', 'غلطة في السلايد ‡: مكتوب skillfull للأمريكي. الصح <b>skillful</b>، والبريطاني <b>skilful</b>.', 'البريطاني ‡ بيكتب <b>licence</b> للاسم، وبيكتب <b>license</b> للفعل. الأمريكي بيستخدم license في الاتنين.', 'مثالين مشهورين مش في السلايد ‡: الأمريكي color و center، والبريطاني colour و centre.'
          ] : [
            'American English <b>also recognizes</b> words with -ogue (note on the slide).', 'Slide slip ‡: it writes the American form "skillfull". The correct one is <b>skillful</b>; British <b>skilful</b>.', 'In British ‡ <b>licence</b> is the noun and <b>license</b> is the verb. American uses license for both.', 'Two famous pairs, not on the slide ‡: American color, center; British colour, centre.'
          ]} />
          <${Grow} />
          <${Trick} en="American spelling likes to save ink: catalog, anemia, canceled. Only row 6 breaks the rule." ar="الأمريكي بيوفّر حبر، زي catalog و anemia و canceled. الصف 6 بس هو اللي بيكسر القاعدة." />`),

        page(html`<${Fig} name="en-us-uk" head=${t('Flip through every pair', 'لف على كل الأزواج')} />`),

        page(html`
          <${Box} kind="pencil">${S('Which country wrote it? US = American, UK = British.', 'مين اللي كتبها؟ زرار US للأمريكي، وزرار UK للبريطاني.')}</${Box}>
          <${Sort} id="s-sp" bins=${BIN} items=${sorted(SP, ['encyclopaedia', 'burned', 'offence', 'jeweler', 'familiarise', 'fulfil', 'enroll', 'monologue'])} />`),

        page(html`
          <${H2}>${t('Words: eight pairs', 'الكلمات: تمن أزواج')}</${H2}>
          <${TB} cols="1fr 1fr 1fr" arCol=${2} rows=${[['American', 'British', 'بالعربي'], ...VO]} />
          <${Box} kind="watch">${S('<b>"Chips" is in both columns!</b> In America: thin and cold, from a bag (British <b>crisps</b>). In Britain: hot fried potatoes (American <b>French fries</b>).', '<b>كلمة chips في العمودين!</b> في أمريكا هي الشيبسي بتاع الكيس، واسمه في بريطانيا <b>crisps</b>. وفي بريطانيا هي البطاطس المحمرة، واسمها في أمريكا <b>French fries</b>.')}</${Box}>`, t('Vocabulary', 'الكلمات')),

        page(html`
          <${Box} kind="pencil">${S('Who says it, the American or the British?', 'مين اللي بيقولها، الأمريكي ولا البريطاني؟')}</${Box}>
          <${Sort} id="s-vo" bins=${BIN} items=${sorted(VO, ['lorry', 'apartment', 'crisps', 'vacation', 'trousers', 'cookie', 'store', 'flat'])} />
          <${Grow} />
          <${Hand}>${t('"Chips" is not in the game. Do you see why?', 'كلمة chips مش في اللعبة. عرفت ليه؟')}</${Hand}>`),

        page(html`
          <${H2}>${t('Grammar: the differences', 'الفروق في الـ grammar')}</${H2}>
          <${TB} cols="94px 1fr 1fr" rows=${[['', 'American', 'British'], ['Collective noun', 'The band <b>is</b> playing.', 'The band <b>are</b> playing. (or is)'], ['Formal speech', 'will, should', 'shall'], ['Past participle of get', 'gotten', 'got'], ['No necessity', 'don\'t need to', 'needn\'t'], ['Time', 'on', 'at'], ['Place', 'in', 'at']]} />
          ${S('In British English a collective noun can be singular or plural, but the <b>plural is most often used</b>. Lecture 4, Rule 9, accepts both verbs with group, jury, family.', 'في البريطاني الاسم الجمعي ينفع مفرد أو جمع، بس <b>الجمع هو الأكتر</b>. وفي محاضرة 4، قاعدة 9 بتقبل الاتنين مع group و jury و family.')}
          ${S('Americans still say <b>gotten</b>; the British dropped it long ago. <b>Needn\'t</b> is rare in American.', 'الأمريكان لسه بيقولوا <b>gotten</b>، والبريطانيين بطلوها من زمان. وكلمة <b>needn\'t</b> نادرة في الأمريكي.')}`, t('Grammar', 'الـ grammar')),

        page(html`
          <${Box} kind="pencil">${S('Where do you hear it more?', 'بتسمعها فين أكتر؟')}</${Box}>
          <${Sort} id="s-gr" bins=${BIN} items=${[...sorted(GR, ['The band are playing.', 'gotten', 'needn\'t', 'don\'t need to', 'shall']), ...sorted(PR, ['on the weekend ‡', 'at the weekend ‡', 'in school ‡'])]} />`),

        page(html`
          <${H2}>${t('Turn it into British English', 'حوّلها لبريطاني')}</${H2}>
          <${Box} kind="pencil" title=${t('Our practice', 'تدريب من عندنا')}><${Sen}>"The band is playing near my apartment. You don't need to come by truck. I organized everything for the vacation."</${Sen}></${Box}>
          <${Reveal} id="r-uk"><${Sen}>"The band <b>are</b> playing near my <b>flat</b>. You <b>needn't</b> come by <b>lorry</b>. I <b>organised</b> everything for the <b>holiday</b>."</${Sen}></${Reveal}>
          ${S('And this one into American:', 'ودي حوّلها لأمريكي:')}
          <${Sen}>"I dreamt that the lorry was cancelled."</${Sen}>
          <${Reveal} id="r-us"><${Sen}>"I <b>dreamed</b> that the <b>truck</b> was <b>canceled</b>."</${Sen}></${Reveal}>
          <${Grow} />
          <${Hand}>${t('American versus British did not come in any paper we have, but it is in the slides.', 'الموضوع ده ماجاش في أي امتحان معانا، بس موجود في السلايدات.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Your phone speaks English', 'موبايلك بيتكلم إنجليزي')}</${H2}>
          <${TB} head=${false} cols="1.2fr 1fr" arCol=${1} rows=${[['My battery\'s about to run out.', 'بطاريتي قربت تخلص.'], ['I need to charge up my phone.', 'محتاج أشحن الموبايل.'], ['I\'m about to run out of credit.', 'رصيدي قرب يخلص.'], ['I\'ve got a very weak signal.', 'الشبكة عندي ضعيفة قوي.'], ['I\'ll text you later.', 'هبعتلك رسالة بعدين.']]} />
          <${Two} a=${[t('about to ‡', '<bdi dir="ltr">about to</bdi> ‡'), t('very soon', 'على وشك')]} b=${[t('run out (of) ‡', '<bdi dir="ltr">run out (of)</bdi> ‡'), t('to finish, to have no more', 'يخلص من عنده')]} />
          <${Grow} />
          <${Talk} who="cust">${X('My battery\'s about to... hello? Hello?', 'بطاريتي قربت... ألو؟ ألو؟')}</${Talk}>`, t('Useful lists', 'قوايم مفيدة')),

        page(html`
          <${H2}>${t('One small word, "form", and its family', 'كلمة form وعيلتها')}</${H2}>
          <${TB} head=${false} cols="1fr 1fr" arCol=${1} rows=${[['form', 'شكل'], ['former', 'سابق'], ['formerly', 'سابقًا'], ['formal', 'رسمي'], ['informal', 'غير رسمي'], ['inform', 'يخبر'], ['perform', 'يؤدي'], ['uniform', 'زي موحد'], ['platform', 'منصة'], ['reform', 'إصلاح']]} />
          <${Box} kind="watch">${S('<b>formerly</b> = in the past. <b>formally</b> = in a formal way ‡. They sound almost the same.', 'كلمة <b>formerly</b> يعني سابقًا، وكلمة <b>formally</b> يعني بشكل رسمي ‡. والصوت قريب جدًا.')}</${Box}>`),

        page(html`
          <${H2}>${t('Twelve phrases with "at"', 'اتناشر تعبير بحرف at')}</${H2}>
          <${TB} head=${false} cols="1fr 1fr" arCol=${1} rows=${[['at first', 'في البداية'], ['at last', 'أخيرًا'], ['at work', 'في العمل'], ['at school', 'في المدرسة'], ['at college', 'في الكلية'], ['at once', 'حالًا، فورًا'], ['at a distance', 'على بُعد'], ['at the bottom', 'في الأسفل'], ['at university', 'في الجامعة'], ['at home', 'في المنزل'], ['at the top', 'على قمة'], ['at least', 'على الأقل']]} />
          <${Hand}>${t('at first = the beginning. at last = finally. at least = not less than.', 'متلخبطش بين التلاتة: at first البداية، و at last أخيرًا، و at least على الأقل.')}</${Hand}>`),

        page(html`
          <${Bullets} items=${A ? [
            'الصوت بيحكم: صوت ساكن ياخد a، وصوت متحرك ياخد an، والجمع من غير أداة.', 'كلمة except يعني ما عدا، زي but. وكلمة adapt يعدّل، و adopt يتبنى.', 'الـ burglary <b>دخول</b> مكان، والـ robbery <b>بالقوة</b> أو التهديد.', 'كلمة cite يقتبس، و sight البصر، و site موقع.', 'تعبير compare to <b>رأي</b>، و compare with <b>حقايق</b> تتراجع.', 'كلمة complement بتكمّل، و compliment مجاملة.', 'الاختصار <bdi dir="ltr">e.g.</bdi> مثلًا، و <bdi dir="ltr">i.e.</bdi> يعني. المتكلم imply والسامع infer.', 'بتكتب review، وبتتفرج على revue.', 'كلمة chips في أمريكا شيبسي، وفي بريطانيا بطاطس محمرة.'
          ] : [
            'The <b>sound</b> decides: a + consonant sound, an + vowel sound. Plural: no article.', '<b>except</b> = but, not included. <b>adapt</b> = change; <b>adopt</b> = make your own.', '<b>burglary</b> = illegal entry; <b>robbery</b> = by force or threat.', '<b>cite</b> = quote; <b>sight</b> = ability to see; <b>site</b> = location.', '<b>compare to</b> = opinion; <b>compare with</b> = facts that can be verified.', '<b>complement</b> completes; <b>compliment</b> praises.', '<b>e.g.</b> = for example; <b>i.e.</b> = that is.', 'The speaker <b>implies</b>; the listener <b>infers</b>.', 'You write a <b>review</b>; you watch a <b>revue</b>.', '<b>chips</b>: crisps to a British person, or French fries to an American.'
          ]} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('No more twins.', 'خلاص، مفيش لخبطة.')}</${H1}>
            <${P}>${t('Now let the exam try to confuse you.', 'دلوقتي خلي الامتحان هو اللي يحاول يلخبطك.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [5], t: Date.now() } }}>${t('Take the Lecture 5 quiz', 'حل كويز المحاضرة 5')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 5, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 5, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
